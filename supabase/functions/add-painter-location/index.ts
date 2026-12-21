// supabase/functions/add-painter-location/index.ts
//
// Supabase Edge Function: a signed-in, approved painter asks to add another location to their account ("Multiple locations?").
//
// POST { companyName, locationName?, phone, streetAddress, city, state, zip, licenseNumber?, licenseState?, website? }
//
// Creates a new `painters` row under the same login (parent_painter_id = the account's first location), copied from that first
// location's profile and credentials with the new address, phone and license, in status 'pending'. The owner is emailed a review link
// that works exactly like a new application (admin-painter-review): approve, ask for more information, or reject. Until it is
// approved the location gets no jobs, is not on the map and is not offered to customers.
//
// Deployed WITH JWT verification on.
//
// Deploy:
//   supabase functions deploy add-painter-location

import { serve } from 'https://deno.land/std@0.168.0/http/server.ts'
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2.38.4'
import { buildReviewUrl, ADMIN_EMAIL } from '../_shared/adminLink.ts'
import { notify } from '../_shared/notify.ts'
import { ownedPainters } from '../_shared/painterAccount.ts'
import { adjustedAnswers } from '../_shared/marketAdjust.ts'

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
}

const MAX_LOCATIONS = 12

function json(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), { status, headers: { ...corsHeaders, 'Content-Type': 'application/json' } })
}

const text = (v: unknown, max = 200): string => (typeof v === 'string' ? v.replace(/\s+/g, ' ').trim().slice(0, max) : '')

// what a new location does NOT inherit from the first one: its own approval, position, calendar and history
const NOT_COPIED = [
  'id', 'created_at', 'status', 'verified', 'latitude', 'longitude', 'geocoded_zip', 'reviewed_at', 'admin_message', 'application_tasks',
  'last_reminder_at', 'removed_at', 'removal_reason', 'is_demo', 'previously_removed_note', 'parent_painter_id', 'location_name',
  'blackout_dates', 'leads_paused', 'paused_until',
]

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

    const body = await req.json().catch(() => ({})) as Record<string, unknown>
    const companyName = text(body.companyName)
    const locationName = text(body.locationName, 80)
    const phone = text(body.phone, 40)
    const street = text(body.streetAddress)
    const city = text(body.city, 100)
    const state = text(body.state, 40)
    const zip = text(body.zip, 10).slice(0, 5)
    const licenseNumber = text(body.licenseNumber, 80)
    const licenseState = text(body.licenseState, 40)
    const website = text(body.website, 200)
    if (!companyName || !phone || !street || !city || !state) return json({ error: 'Please fill in the company name, phone and full address.' }, 400)
    if (!/^\d{5}$/.test(zip)) return json({ error: 'Please enter a 5-digit ZIP code.' }, 400)

    const supabase = createClient(supabaseUrl, serviceRoleKey, { auth: { autoRefreshToken: false, persistSession: false } })
    const owned = await ownedPainters(supabase, userData.user.id, '*')
    const first = owned[0]
    if (!first) return json({ error: 'No painter profile found for this account.' }, 404)
    if (first.status !== 'approved') return json({ error: 'Your first location has to be approved before you can add another.' }, 409)
    if (owned.length >= MAX_LOCATIONS) return json({ error: `You can have up to ${MAX_LOCATIONS} locations. Contact us if you need more.` }, 409)
    if (owned.some((l) => l.status === 'pending' && l.parent_painter_id)) {
      return json({ error: 'You already have a location waiting for approval. We will email you when it has been reviewed.' }, 409)
    }
    const sameAddress = owned.some((l) => String(l.street_address ?? '').toLowerCase() === street.toLowerCase() && String(l.zip_code ?? '').slice(0, 5) === zip)
    if (sameAddress) return json({ error: 'You already have a location at that address.' }, 409)

    const row: Record<string, unknown> = {}
    for (const [key, value] of Object.entries(first)) if (!NOT_COPIED.includes(key)) row[key] = value
    Object.assign(row, {
      company_name: companyName,
      phone,
      street_address: street,
      city,
      state,
      zip_code: zip,
      website: website || first.website || null,
      user_id: first.user_id,
      parent_painter_id: first.id,
      location_name: locationName || null,
      status: 'pending',
      verified: false,
      application_tasks: [],
    })
    // the scenario answers were given for the first location's market: re-express them for this one (same ZIP market = unchanged)
    Object.assign(row, adjustedAnswers(first, zip))
    if (licenseNumber || licenseState) {
      Object.assign(row, { has_license: true, license_number: licenseNumber || first.license_number, license_state: licenseState || first.license_state })
    }

    const { data: created, error: insertError } = await supabase.from('painters').insert(row).select('id').single()
    if (insertError || !created) throw insertError ?? new Error('Could not save the location')

    const reviewUrl = await buildReviewUrl(created.id)
    await fetch(`${supabaseUrl}/functions/v1/send-email`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${serviceRoleKey}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        to: ADMIN_EMAIL(),
        type: 'painter_location_request',
        data: {
          companyName,
          mainCompanyName: first.company_name,
          locationName: locationName || null,
          applicantEmail: first.email,
          address: `${street}, ${city}, ${state} ${zip}`,
          phone,
          licenseNumber: licenseNumber || first.license_number || null,
          licenseState: licenseState || first.license_state || null,
          existingLocations: owned.length,
          reviewUrl,
        },
      }),
    }).catch((err) => console.error('location request email failed:', err))

    await notify(supabase, {
      userId: first.user_id, type: 'location_requested', title: 'Location submitted for approval',
      body: `${locationName || `${street}, ${city}`} is waiting for approval. We will email you when it has been reviewed.`, link: '/painter/dashboard/profile',
    })
    return json({ success: true, id: created.id })
  } catch (error) {
    console.error('Error in add-painter-location:', error)
    return json({ error: 'Something went wrong. Please try again.' }, 500)
  }
})
