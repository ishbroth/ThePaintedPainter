// supabase/functions/get-painter-projects/index.ts
//
// Supabase Edge Function: the painter-side "My Projects" dashboard
//
// Backs the painter dashboard's "My Projects" page — the painter-side
// mirror of get-my-projects. Deployed WITH JWT verification on; the
// calling painter is resolved from their verified JWT, then matched to
// their `painters` row via user_id.
//
// Returns everything the page needs in one call:
//   - offers:    incoming job offers not yet accepted by anyone
//   - confirmed: accepted jobs with a paid deposit, awaiting completion
//   - completed: jobs this painter has marked done
//   - totalEarnings: sum of payouts across completed jobs
//   - rating: { avgRating, reviewCount } from the reviews table
//
// Deploy:
//   supabase functions deploy get-painter-projects

import { serve } from 'https://deno.land/std@0.168.0/http/server.ts'
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2.38.4'
import { describeTiming } from '../_shared/offers.ts'
import { ownedPainters, chooseLocations } from '../_shared/painterAccount.ts'
import { pickLocationLabel } from '../_shared/locationLabel.ts'

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'GET, OPTIONS',
}

function jsonError(message: string, status: number) {
  return new Response(JSON.stringify({ error: message }), {
    status, headers: { ...corsHeaders, 'Content-Type': 'application/json' },
  })
}

const JOB_COLUMNS = `
  id, status, quote_zip, accepted_by, notified_painters, selected_painter_id, guaranteed_price, selected_painter_price, painter_payout_amount,
  customer_name, customer_email, customer_phone,
  customer_street_address, customer_city, customer_state,
  scheduled_date, customer_preferred_date, phase_label, parent_quote_id,
  completed_at, confirmed_at, accepted_at, offer_sent_at, project_summary, photos, claim_token,
  scheduled_end_date, date_state, painter_availability, customer_counter, estimated_days,
  customer_start_date, customer_end_date, dates_flexible, timeline
`

serve(async (req: Request) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: corsHeaders })
  if (req.method !== 'GET') return jsonError('Method not allowed', 405)

  try {
    const supabaseUrl = Deno.env.get('SUPABASE_URL')
    const serviceRoleKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')
    const anonKey = Deno.env.get('SUPABASE_ANON_KEY')
    if (!supabaseUrl || !serviceRoleKey || !anonKey) {
      throw new Error('Missing Supabase environment variables')
    }

    const authHeader = req.headers.get('Authorization')
    if (!authHeader) return jsonError('Missing Authorization header', 401)

    const authClient = createClient(supabaseUrl, anonKey, {
      global: { headers: { Authorization: authHeader } },
    })
    const { data: userData, error: userError } = await authClient.auth.getUser(authHeader.replace('Bearer ', ''))
    if (userError || !userData.user) return jsonError('Not authenticated', 401)

    const supabase = createClient(supabaseUrl, serviceRoleKey, {
      auth: { autoRefreshToken: false, persistSession: false },
    })

    // one location (?painter_id=<id>), or all of them (?painter_id=all); the first location when nothing is asked for
    const owned = await ownedPainters(supabase, userData.user.id, 'company_name, verified, location_name, city, state, zip_code, latitude, longitude')
    const locations = chooseLocations(owned, new URL(req.url).searchParams.get('painter_id'))
    if (locations.length === 0) return jsonError('No painter profile found for this account', 403)
    const painter = locations[0] as typeof locations[0] & { company_name: string; verified: boolean }
    const ids = locations.map((l) => l.id)
    const locationOf = (jobPainterIds: string[]) => jobPainterIds.find((id) => ids.includes(id)) ?? painter.id

    const [offersRes, acceptedRes, ratingRes] = await Promise.all([
      supabase
        .from('quote_selections')
        .select(JOB_COLUMNS)
        .eq('status', 'offer_sent')
        .or(`selected_painter_id.in.(${ids.join(',')}),notified_painters.ov.{${ids.join(',')}}`)
        .order('offer_sent_at', { ascending: false }),
      supabase
        .from('quote_selections')
        .select(JOB_COLUMNS)
        .in('accepted_by', ids)
        .in('status', ['painter_accepted', 'confirmed', 'completed'])
        .order('scheduled_date', { ascending: true, nullsFirst: false }),
      supabase
        .from('painter_ratings')
        .select('avg_rating, review_count')
        .in('painter_id', ids),
    ])

    if (offersRes.error) throw offersRes.error
    if (acceptedRes.error) throw acceptedRes.error

    const approvedRows = owned.filter((l) => l.status === 'approved') as unknown as Parameters<typeof pickLocationLabel>[0]
    const shapeOffer = (r: Record<string, unknown>) => ({
      id: r.id,
      locationLabel: pickLocationLabel(approvedRows, locationOf([...(((r.notified_painters as string[] | null) ?? [])), String(r.selected_painter_id ?? '')])),
      zip: r.quote_zip,
      payoutAmount: r.painter_payout_amount,
      timelineLabel: (r.project_summary as { timelineLabel?: string } | null)?.timelineLabel ?? null,
      preferredDate: r.customer_preferred_date,
      customerTiming: describeTiming(r as never),
      estimatedDays: r.estimated_days,
      phaseLabel: r.phase_label,
      offerSentAt: r.offer_sent_at,
      photos: r.photos ?? [],
      // The painter is authenticated and already filtered to offers sent to them,
      // so they can accept straight from the dashboard.
      acceptUrl: `${Deno.env.get('FRONTEND_URL') ?? 'https://thepaintedpainter.com'}/painter/accept-job?token=${r.claim_token}&painter_id=${locationOf([...(((r.notified_painters as string[] | null) ?? [])), String(r.selected_painter_id ?? '')])}`,
    })

    // Customer contact details (and the full address) are released only once the deposit is paid. Until then the painter
    // sees first name and city/ZIP, enough to plan, not enough to go around the platform.
    const shapeJob = (r: Record<string, unknown>) => {
      const revealed = r.status === 'confirmed' || r.status === 'completed'
      const firstName = String(r.customer_name ?? '').trim().split(/\s+/)[0] || null
      return {
      id: r.id,
      status: r.status,
      price: r.guaranteed_price ?? r.selected_painter_price,
      payoutAmount: r.painter_payout_amount,
      customerName: revealed ? r.customer_name : firstName,
      customerEmail: revealed ? r.customer_email : null,
      customerPhone: revealed ? r.customer_phone : null,
      address: revealed
        ? ([r.customer_street_address, r.customer_city, r.customer_state].filter(Boolean).join(', ') || r.quote_zip)
        : ([r.customer_city, r.quote_zip].filter(Boolean).join(' ') || r.quote_zip),
      scheduledDate: r.scheduled_date,
      preferredDate: r.customer_preferred_date,
      phaseLabel: r.phase_label,
      parentQuoteId: r.parent_quote_id,
      completedAt: r.completed_at,
      confirmedAt: r.confirmed_at,
      acceptedAt: r.accepted_at,
      photos: r.photos ?? [],
      setDateUrl: r.status === 'painter_accepted'
        ? `${Deno.env.get('FRONTEND_URL') ?? 'https://thepaintedpainter.com'}/painter/availability?token=${r.claim_token}&painter_id=${r.accepted_by ?? painter.id}`
        : null,
      scheduledEndDate: r.scheduled_end_date,
      dateState: r.date_state,
      estimatedDays: r.estimated_days,
      customerCounter: r.customer_counter,
      availability: r.painter_availability,
    };
    }

    const acceptedIds = (acceptedRes.data ?? []).map((r) => r.id as string)
    const contractStates: Record<string, { draft: boolean; pending: boolean; accepted: boolean; declined: boolean }> = {}
    if (acceptedIds.length > 0) {
      const { data: cs } = await supabase.from('job_contracts').select('job_id, status').in('job_id', acceptedIds).in('status', ['draft', 'sent', 'accepted', 'declined'])
      for (const c of cs ?? []) {
        const s = (contractStates[c.job_id] ??= { draft: false, pending: false, accepted: false, declined: false })
        if (c.status === 'draft') s.draft = true
        if (c.status === 'sent') s.pending = true
        if (c.status === 'accepted') s.accepted = true
        if (c.status === 'declined') s.declined = true
      }
    }

    const accepted = (acceptedRes.data ?? []).map((r) => ({ ...shapeJob(r), contract: contractStates[r.id as string] ?? { draft: false, pending: false, accepted: false, declined: false } }))
    const confirmed = accepted.filter((j) => j.status === 'painter_accepted' || j.status === 'confirmed')
    const completed = accepted.filter((j) => j.status === 'completed')

    const ratingTotals = ((ratingRes.data ?? []) as { avg_rating: number; review_count: number }[]).reduce(
      (t, r) => ({ sum: t.sum + Number(r.avg_rating) * r.review_count, count: t.count + r.review_count }), { sum: 0, count: 0 })

    const totalEarnings = completed.reduce((sum, j) => sum + (Number(j.payoutAmount) || 0), 0)

    return new Response(
      JSON.stringify({
        companyName: painter.company_name,
        locationId: ids.length === 1 ? painter.id : 'all',
        // Paused / unapproved painters see no new offers.
        offers: locations.some((l) => l.status === 'approved' && (l as { verified?: boolean }).verified) ? (offersRes.data ?? []).map(shapeOffer) : [],
        confirmed,
        completed,
        totalEarnings,
        rating: {
          // several locations: the average across all their reviews
          avgRating: ratingTotals.count ? Math.round((ratingTotals.sum / ratingTotals.count) * 10) / 10 : 0,
          reviewCount: ratingTotals.count,
        },
      }),
      { status: 200, headers: { ...corsHeaders, 'Content-Type': 'application/json' } },
    )
  } catch (error) {
    console.error('Error fetching painter projects:', error)
    const message = error instanceof Error ? error.message : 'Internal server error'
    return jsonError(message, 500)
  }
})
