// supabase/functions/delete-painter-location/index.ts
//
// Supabase Edge Function: a painter deletes ONE of their locations without deleting the account (deleting the account removes them all: delete-account).
//
// POST { painterId }
//
// Refused while the location has a job in progress (accepted or confirmed), and for the last location (that is deleting the account).
// Like an account deletion, the row is not erased: past jobs and reviews point at it. It is anonymized, closed, and taken off the map, out of
// results and out of the location switcher; its portfolio photos are removed. Deleting the login's FIRST location promotes the oldest
// remaining one to be the first (the application, credentials and account-level pages follow it).
//
// Deployed WITH JWT verification on.
//
// Deploy:
//   supabase functions deploy delete-painter-location

import { serve } from 'https://deno.land/std@0.168.0/http/server.ts'
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2.38.4'
import { notify } from '../_shared/notify.ts'
import { ownedPainters } from '../_shared/painterAccount.ts'

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
}

function json(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), { status, headers: { ...corsHeaders, 'Content-Type': 'application/json' } })
}

serve(async (req: Request) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: corsHeaders })
  if (req.method !== 'POST') return json({ error: 'Method not allowed' }, 405)

  try {
    const supabaseUrl = Deno.env.get('SUPABASE_URL')
    const serviceRoleKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')
    const anonKey = Deno.env.get('SUPABASE_ANON_KEY')
    if (!supabaseUrl || !serviceRoleKey || !anonKey) return json({ error: 'Server is not configured' }, 500)

    const authHeader = req.headers.get('Authorization')
    if (!authHeader) return json({ error: 'Missing Authorization header' }, 401)
    const authClient = createClient(supabaseUrl, anonKey, { global: { headers: { Authorization: authHeader } } })
    const { data: userData, error: userError } = await authClient.auth.getUser(authHeader.replace('Bearer ', ''))
    if (userError || !userData.user) return json({ error: 'Not authenticated' }, 401)

    const { painterId } = await req.json().catch(() => ({})) as { painterId?: string }
    if (!painterId) return json({ error: 'Missing painterId' }, 400)

    const supabase = createClient(supabaseUrl, serviceRoleKey, { auth: { autoRefreshToken: false, persistSession: false } })
    const owned = await ownedPainters(supabase, userData.user.id, 'company_name, location_name, street_address, city')
    const target = owned.find((l) => l.id === painterId)
    if (!target) return json({ error: 'We could not find that location.' }, 404)
    if (owned.length < 2) return json({ error: 'This is your only location. To close everything, delete your account in Settings.', code: 'last_location' }, 409)

    const { count: active } = await supabase.from('quote_selections').select('id', { count: 'exact', head: true })
      .eq('accepted_by', target.id).in('status', ['painter_accepted', 'confirmed'])
    if ((active ?? 0) > 0) return json({ error: 'This location has jobs in progress. Finish them or hand them off before deleting it.', code: 'jobs_in_progress' }, 409)

    // the first location is being deleted: the oldest remaining one becomes the first
    const rest = owned.filter((l) => l.id !== target.id)
    if (target.parent_painter_id === null) {
      const next = rest[0]
      // order matters: the unique "one first row per login" index
      await supabase.from('painters').update({ parent_painter_id: next.id }).eq('id', target.id)
      await supabase.from('painters').update({ parent_painter_id: null }).eq('id', next.id)
      const others = rest.slice(1).map((l) => l.id)
      if (others.length) await supabase.from('painters').update({ parent_painter_id: next.id }).in('id', others)
    }

    const { data: photos } = await supabase.from('painter_portfolio').select('storage_path').eq('painter_id', target.id)
    await supabase.from('painter_portfolio').delete().eq('painter_id', target.id)
    const paths = ((photos ?? []) as { storage_path: string | null }[]).map((p) => p.storage_path).filter((p): p is string => !!p)
    if (paths.length) await supabase.storage.from('painter-portfolio').remove(paths)

    const { error } = await supabase.from('painters').update({
      company_name: 'Former location',
      location_name: null,
      street_address: '',
      city: '',
      state: '',
      zip_code: '',
      phone: '',
      website: null,
      bio: null,
      license_number: null,
      policy_number: null,
      email: `deleted-${target.id}@invalid.example`,
      status: 'closed',
      verified: false,
      application_tasks: [],
      admin_message: null,
      leads_paused: true,
    }).eq('id', target.id)
    if (error) throw error

    await notify(supabase, {
      userId: target.user_id, type: 'location_deleted', title: 'Location deleted',
      body: 'That location was removed from your account. Your other locations are not affected.', link: '/painter/dashboard/profile',
    })
    return json({ success: true, nextId: rest[0].id })
  } catch (error) {
    console.error('Error in delete-painter-location:', error)
    return json({ error: 'Something went wrong. Please try again.' }, 500)
  }
})
