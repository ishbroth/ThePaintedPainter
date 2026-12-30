// supabase/functions/painter-results/index.ts
//
// Supabase Edge Function: the painters shown to a customer for their project
//
// Replaces the browser reading the painters table directly (which exposed every
// painter's email, phone, license/policy numbers and pricing answers to anyone).
// Everything sensitive stays on the server. This returns ONLY what a customer
// browsing results should see — a hotel-listing style card:
//   company name, city, how far, price, rating on The Painted Painter, ratings the
//   painter reports from Google/Yelp/Facebook (with links), portfolio photos,
//   and "available from <date>" for painters who are booked until later.
// Painters who are paused, or booked through the customer's dates, are left out
// (see _shared/availability.ts). Each price comes back signed and with an expiry,
// and a claim is only accepted for a price we signed (see submit-quote-claim).
// Fuller detail (credentials, crew, reviews…) comes from painter-detail on demand.
//
// POST { ctx: <estimator context incl. timing, and preferredPainterId for "Work with again">, transcript: string, resumeToken?: string }
// The price is worked out here from ctx (priceEngine.js); a price sent by the browser is ignored.
//   resumeToken: from a "your painter declined" email — reloads the same search with
//   the declined painter removed, and the hold lasts until that email's 72 hours end.
//
// Deploy:
//   supabase functions deploy painter-results --no-verify-jwt

import { serve } from 'https://deno.land/std@0.168.0/http/server.ts'
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2.38.4'
import { rankPainters } from '../_shared/painterRanking.ts'
import { jobDigest } from '../_shared/priceToken.ts'
import { priceJob } from '../_shared/priceEngine.js'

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
    if (!supabaseUrl || !serviceRoleKey) return json({ error: 'Server is not configured' }, 500)

    const { ctx, transcript, resumeToken } = await req.json() as { ctx?: Record<string, unknown>; transcript?: unknown; resumeToken?: string }
    const zip = String(ctx?.zipCode ?? '')
    if (!ctx || !/^\d{5}$/.test(zip)) return json({ error: 'A 5-digit ZIP code is required' }, 400)
    if (JSON.stringify(ctx).length > 100_000) return json({ error: 'Invalid job' }, 400)

    const supabase = createClient(supabaseUrl, serviceRoleKey, { auth: { autoRefreshToken: false, persistSession: false } })

    let exclude: string[] = []
    let holdUntilMs: number | undefined
    let discount = 0
    if (resumeToken) {
      const { data: job } = await supabase
        .from('quote_selections')
        .select('declined_painters, fallback_expires_at, status, resume_state')
        .eq('fallback_token', resumeToken)
        .maybeSingle()
      if (!job || !job.fallback_expires_at || new Date(job.fallback_expires_at).getTime() < Date.now() || job.status !== 'needs_new_painter') {
        return json({ error: 'This link has expired. Please start a new search.' }, 410)
      }
      exclude = job.declined_painters ?? []
      holdUntilMs = new Date(job.fallback_expires_at).getTime()
      // the reopened search keeps the discount the job was first priced with
      discount = Number((job.resume_state as { loyaltyDiscountPercent?: unknown } | null)?.loyaltyDiscountPercent) || 0
    }

    // The loyalty discount is read for the signed-in caller, never taken from the request.
    const authHeader = req.headers.get('Authorization')
    const anonKey = Deno.env.get('SUPABASE_ANON_KEY')
    let authClient: ReturnType<typeof createClient> | undefined
    let user: { id: string; email?: string } | null = null
    if (authHeader && anonKey && authHeader.replace('Bearer ', '') !== anonKey) {
      authClient = createClient(supabaseUrl, anonKey, { global: { headers: { Authorization: authHeader } } })
      user = (await authClient.auth.getUser(authHeader.replace('Bearer ', ''))).data?.user ?? null
    }
    if (user && authClient && !resumeToken) {
      const { data: loyalty } = await authClient.rpc('sync_loyalty_decay', { p_customer_id: user.id })
      discount = Number((loyalty as { discount_percent?: number }[] | null)?.[0]?.discount_percent) || 0
    }

    let baseTotal: number
    try {
      baseTotal = priceJob(ctx, typeof transcript === 'string' ? transcript.slice(0, 50_000) : '', discount).estimate.total
    } catch (err) {
      console.error('could not price the job:', err)
      return json({ error: 'Invalid job' }, 400)
    }
    if (!isFinite(baseTotal) || baseTotal < 100 || baseTotal > 250000) return json({ error: 'Invalid price' }, 400)

    // "Work with again": only honored when the signed-in caller really finished a job with that painter.
    let preferredId: string | undefined
    const wantedId = typeof ctx.preferredPainterId === 'string' ? ctx.preferredPainterId : ''
    if (wantedId && user) {
        const orFilter = user.email ? `customer_id.eq.${user.id},customer_email.eq.${user.email}` : `customer_id.eq.${user.id}`
        const { data: past } = await supabase
          .from('quote_selections')
          .select('id')
          .eq('accepted_by', wantedId)
          .eq('status', 'completed')
          .or(orFilter)
          .limit(1)
        if (past && past.length > 0) preferredId = wantedId
    }

    const result = await rankPainters(supabase, supabaseUrl, ctx, baseTotal, {
      exclude, holdUntilMs, preferredId, lock: { base: Math.round(baseTotal), discount, digest: await jobDigest(ctx) },
    })
    return json({
      painters: result.painters,
      mystery: result.mystery,
      holdUntil: result.holdUntil,
      duration: result.duration,
      preferred: result.preferred,
    })
  } catch (error) {
    console.error('Error in painter-results:', error)
    return json({ error: 'Could not load painters' }, 500)
  }
})
