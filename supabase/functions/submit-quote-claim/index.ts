// supabase/functions/submit-quote-claim/index.ts
//
// Supabase Edge Function: Submit a "claim your price" request
//
// Called when a customer finishes the AI quote and picks a specific painter
// or "mystery painter" (fan out to every eligible painter in the area).
// Creates the quote_selections row, determines which painter(s) to notify,
// and emails each of them a masked job offer with an Accept link.
//
// Environment variables required:
//   SUPABASE_URL              - auto-injected
//   SUPABASE_SERVICE_ROLE_KEY - auto-injected
//   SUPABASE_ANON_KEY         - auto-injected (used for the internal send-email call)
//
// Deploy:
//   supabase functions deploy submit-quote-claim --no-verify-jwt

import { serve } from 'https://deno.land/std@0.168.0/http/server.ts'
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2.38.4'
import { notify } from '../_shared/notify.ts'
import { getZipCoords, milesBetweenZips } from '../_shared/geo.ts'
import { verifyPrice, signCancel, jobDigest } from '../_shared/priceToken.ts'
import { priceJob, buildResponseSummary } from '../_shared/priceEngine.js'
import { evaluateAvailability, isIsoDate, overbookTier } from '../_shared/availability.ts'
import { estimateWorkingDays } from '../_shared/duration.ts'
import { describeTiming } from '../_shared/offers.ts'
import { jobSubject } from '../_shared/jobDocs.ts'
import { placeNameForZip } from '../_shared/placeName.ts'
import { scrubAll } from '../_shared/contactScrub.ts'
import { sha256Hex } from '../_shared/hash.ts'
import bcrypt from 'https://esm.sh/bcryptjs@2.4.3'
import { cleanConversation, conversationRejected, conversationNote } from '../_shared/conversationLog.ts'
import { oversized, looksReal } from '../_shared/jobCheck.ts'
import { painterBreakdown } from '../_shared/priceBreakdown.ts'
import { cleanScope } from '../_shared/scopeSummary.ts'
import { ADMIN_EMAIL } from '../_shared/adminLink.ts'
import { offerLocationLabel } from '../_shared/locationLabel.ts'
import { marketNeedsPainters } from '../_shared/networkTarget.ts'

const formatUsd = (n: number) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(n)

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
}

const SERVICE_RADIUS_MILES = 50
const MYSTERY_BROADCAST_CAP = 25
const COMMISSION_RATE = 0.10
const MAX_GUARANTEED_PRICE = 250000

interface ResponseQA {
  question: string
  answer: string
}

interface QuotePhoto {
  url: string
  description: string
  label: string
}

interface ClaimRequest {
  selectionType: 'specific_painter' | 'guaranteed'
  selectedPainterId?: string
  guaranteedPrice: number
  quoteZip: string
  customer: {
    name: string
    email: string
    phone: string
    streetAddress: string
    city: string
    state: string
  }
  timeline: string
  timelineLabel: string
  qa: ResponseQA[]
  /** Sent by a signed-out customer: the password for the account they confirm later. */
  accountPassword?: string
  /** Everything the customer typed in the chat, in order, so painters can read it. */
  conversation?: string[]
  /** The itemized price the customer saw: [{ description, amount, removed? }] (removed = the customer took it off). Shown to the painter scaled to their payout. */
  breakdown?: { description: string; amount: number; removed?: boolean }[]
  /** Optional — a request, not a commitment. The painter sets the actual scheduled_date when accepting. */
  preferredDate?: string
  /** Set when the customer was logged in at claim time, so My Projects can find this row without relying on email matching. */
  customerId?: string
  /** When a customer splits one estimate into multiple independently-scheduled
   * phases (see the chat estimator's phase detection), each phase is submitted
   * as its own claim sharing a parentQuoteId, with its own phaseLabel. */
  parentQuoteId?: string
  phaseLabel?: string
  /** Photos the customer uploaded during the chat estimate — forwarded to the painter. */
  photos?: QuotePhoto[]
  /** Signed proof the price came from painter-results (painter id, or 'mystery'). Required. */
  priceToken?: string
  /** What the customer said about timing in the chat. */
  timing?: { startDate?: string | null; endDate?: string | null; flexible?: boolean; timeline?: string | null }
  /** Set when this claim is made from a reloaded search after a painter declined; the old request is closed. */
  resumeToken?: string
  /** The estimate + context behind this search, kept so the results can be reloaded if the painter declines. */
  resumeState?: unknown
}

serve(async (req: Request) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders })
  }

  if (req.method !== 'POST') {
    return new Response(
      JSON.stringify({ error: 'Method not allowed' }),
      { status: 405, headers: { ...corsHeaders, 'Content-Type': 'application/json' } },
    )
  }

  try {
    const body = await req.json() as ClaimRequest
    const {
      selectionType, selectedPainterId, guaranteedPrice, quoteZip, customer, timeline, timelineLabel,
      preferredDate, parentQuoteId, phaseLabel, photos, priceToken, timing, resumeState, resumeToken, accountPassword,
    } = body

    const conversation = cleanConversation(body.conversation)
    // every job comes out of the estimator chat: no conversation means it didn't
    if (conversation.length === 0 || conversationRejected(conversation)) {
      return new Response(
        JSON.stringify({ error: "Hmm… we can't send this one to painters. Please start over and tell us about your painting project.", code: 'conversation_rejected' }),
        { status: 422, headers: { ...corsHeaders, 'Content-Type': 'application/json' } },
      )
    }

    if (!selectionType || !guaranteedPrice || !customer?.name || !customer?.email || !customer?.phone || !customer?.streetAddress) {
      return new Response(
        JSON.stringify({ error: 'Missing required fields' }),
        { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } },
      )
    }

    if (selectionType === 'specific_painter' && !selectedPainterId) {
      return new Response(
        JSON.stringify({ error: 'selectedPainterId is required for selectionType "specific_painter"' }),
        { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } },
      )
    }

    const supabaseUrl = Deno.env.get('SUPABASE_URL')
    const serviceRoleKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')
    const anonKey = Deno.env.get('SUPABASE_ANON_KEY')

    if (!supabaseUrl || !serviceRoleKey || !anonKey) {
      throw new Error('Missing Supabase environment variables')
    }

    const supabase = createClient(supabaseUrl, serviceRoleKey, {
      auth: { autoRefreshToken: false, persistSession: false },
    })

    if (typeof guaranteedPrice !== 'number' || !isFinite(guaranteedPrice) || guaranteedPrice < 100 || guaranteedPrice > MAX_GUARANTEED_PRICE) {
      return new Response(
        JSON.stringify({ error: 'Invalid price' }),
        { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } },
      )
    }

    // The price must be one painter-results produced, for this painter (or the Mystery baseline) and ZIP,
    // and still within its hold time. Prices can't be edited, swapped between painters, or used late.
    // The signature also covers the job details the server priced, so the job sent with the claim has to be that one.
    const jobCtx = (resumeState as { ctx?: Record<string, unknown> } | null | undefined)?.ctx
    const priceCheck = await verifyPrice(selectionType === 'specific_painter' ? String(selectedPainterId) : 'mystery', guaranteedPrice, String(quoteZip ?? ''), priceToken, jobCtx ? await jobDigest(jobCtx) : '')
    if (priceCheck.status === 'expired') {
      return new Response(
        JSON.stringify({ error: 'This price has expired. Please refresh your results to see current prices.', code: 'price_expired' }),
        { status: 410, headers: { ...corsHeaders, 'Content-Type': 'application/json' } },
      )
    }
    if (priceCheck.status !== 'ok' || !jobCtx) {
      return new Response(
        JSON.stringify({ error: 'We couldn\'t verify that price. Please refresh your results and try again.', code: 'price_invalid' }),
        { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } },
      )
    }

    // Each claim emails painters, so one address can only send so many (several phases and retries fit well inside this)
    const ip = req.headers.get('cf-connecting-ip') ?? req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ?? 'unknown'
    const { data: allowed, error: limitError } = await supabase.rpc('check_chat_rate_limit', { p_client_key: `claim:${ip}`, p_window_seconds: 600, p_max_requests: 15 })
    if (!limitError && allowed === false) {
      return new Response(
        JSON.stringify({ error: 'Too many requests just now. Please wait a few minutes and try again.', code: 'rate_limited' }),
        { status: 429, headers: { ...corsHeaders, 'Content-Type': 'application/json' } },
      )
    }

    // What painters are shown (the answers and the price lines) is built here from the priced job, not taken from the browser.
    // Items the customer took off the price are only a suggestion for the painter, so those lines are passed along as sent.
    const priced = priceJob(jobCtx, '', 0)
    const priceLines = [
      ...(priced.estimate.lineItems as { description: string; amount: number }[]).map((l) => ({ description: l.description, amount: l.amount })),
      ...(Array.isArray(body.breakdown) ? body.breakdown.filter((l) => l?.removed === true) : []),
    ]
    const qa = buildResponseSummary(jobCtx, { conversation, breakdown: priceLines })

    if (oversized(qa) || !(await looksReal(conversation, qa, guaranteedPrice))) {
      return new Response(
        JSON.stringify({ error: "Hmm… we can't send this one to painters. Please start over and tell us about your painting project.", code: 'conversation_rejected' }),
        { status: 422, headers: { ...corsHeaders, 'Content-Type': 'application/json' } },
      )
    }

    // One request per customer and ZIP at a time: sending it again (reopening the popup, another painter) would email the painters twice.
    // Cancelling the first one (the button in the confirmation email) frees them to send a new one. Phases of one estimate and a request
    // reopened after a painter declined are separate by design.
    if (!parentQuoteId && !resumeToken) {
      const { data: already } = await supabase
        .from('quote_selections')
        .select('id')
        .ilike('customer_email', String(customer.email).trim())
        .eq('quote_zip', quoteZip)
        .gte('offer_sent_at', new Date(Date.now() - 72 * 3600 * 1000).toISOString())
        .not('status', 'in', '(cancelled,declined,expired,completed,needs_new_painter,superseded)')
        .limit(1)
      if (already && already.length > 0) {
        return new Response(
          JSON.stringify({
            error: 'You have already sent this request, and the painters have it. To change it, use the "Cancel request" button in the email we sent you, then start again.',
            code: 'already_claimed',
          }),
          { status: 409, headers: { ...corsHeaders, 'Content-Type': 'application/json' } },
        )
      }
    }

    // Link the job to an account only if the caller is actually logged in as
    // that user. Never trust a customerId from the request body: it drives
    // loyalty points, so a spoofed id would credit someone else's account.
    let verifiedCustomerId: string | null = null
    const bearer = (req.headers.get('Authorization') ?? '').replace(/^Bearer\s+/i, '')
    if (bearer && bearer !== anonKey) {
      const { data: userData } = await supabase.auth.getUser(bearer)
      verifiedCustomerId = userData?.user?.id ?? null
    }

    // A signed-out customer chooses a password here; the account is created when they confirm their email (confirm-customer-account).
    // Copies of the app from before this don't send one, and carry on as before.
    const accountEmail = String(customer.email).trim().toLowerCase()
    const wantsAccount = !verifiedCustomerId && typeof accountPassword === 'string'
    if (wantsAccount) {
      if (accountPassword.length < 6 || accountPassword.length > 72) {
        return new Response(JSON.stringify({ error: 'Your password needs to be 6 to 72 characters.' }), { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } })
      }
      const { data: exists, error: existsError } = await supabase.rpc('auth_email_exists', { p_email: accountEmail })
      if (existsError) throw existsError
      if (exists) {
        return new Response(
          JSON.stringify({ error: 'You already have an account with this email. Enter that password to continue, or use "Forgot password" on the sign-in page.', code: 'account_exists' }),
          { status: 409, headers: { ...corsHeaders, 'Content-Type': 'application/json' } },
        )
      }
    }

    // --------------------------------------------------------------------
    // Determine which painter(s) to notify
    // --------------------------------------------------------------------
    const claimTiming = {
      startDate: isIsoDate(timing?.startDate) ? timing!.startDate : null,
      endDate: isIsoDate(timing?.endDate) ? timing!.endDate : null,
      flexible: timing?.flexible === true,
      timeline: typeof timing?.timeline === 'string' ? timing!.timeline : (typeof timeline === 'string' ? timeline : null),
    }
    const durationDays = estimateWorkingDays(guaranteedPrice)
    // kept for reloading the results if the painter declines: the price in it is the server's
    const savedState = {
      ...(resumeState as Record<string, unknown>),
      estimate: { ...priced.estimate, total: priceCheck.base },
      assumptions: priced.assumptions,
      loyaltyDiscountPercent: priceCheck.discount,
    }
    const resumeJson = JSON.stringify(savedState).length < 200_000 ? savedState : null

    type PainterRow = { id: string; user_id: string | null; email: string; company_name: string; owner_name: string; phone: string; zip_code: string; leads_paused: boolean | null; paused_until: string | null; blackout_dates: unknown }

    let notifiedPainters: PainterRow[] = []
    // a thin market (fewer approved painters than MARKET_NETWORK_TARGET): a Mystery job also goes to outside companies, to grow the network
    let growMarket = false

    if (selectionType === 'specific_painter') {
      const { data: painter, error: painterError } = await supabase
        .from('painters')
        .select('*')
        .eq('id', selectedPainterId)
        .eq('verified', true)
        .eq('status', 'approved')
        .eq('is_demo', false)
        .maybeSingle()

      if (painterError || !painter) {
        return new Response(
          JSON.stringify({ error: 'Selected painter is not available' }),
          { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } },
        )
      }
      // booked on those dates is fine for a painter who keeps accepting jobs while booked (the customer was only shown them when everyone was booked)
      if (!evaluateAvailability(painter, claimTiming, durationDays).show && !overbookTier(painter, durationDays)) {
        return new Response(
          JSON.stringify({ error: 'That painter isn\'t available for your dates. Please pick another painter or adjust your dates.' }),
          { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } },
        )
      }
      notifiedPainters = [painter]
    } else {
      const { data: painters, error: paintersError } = await supabase
        .from('painters')
        .select('*')
        .eq('verified', true)
        .eq('status', 'approved')
        .eq('is_demo', false) // demonstration painters never get real jobs

      if (paintersError) throw paintersError

      const coords = await getZipCoords(supabase, [quoteZip ?? '', ...(painters ?? []).map((p) => p.zip_code)])
      const inRange = (painters ?? [])
        .map((p) => ({ ...p, distance: quoteZip ? milesBetweenZips(coords, quoteZip, p.zip_code) : null }))
        .filter((p) => p.distance !== null && p.distance <= SERVICE_RADIUS_MILES)
      growMarket = inRange.length > 0 && marketNeedsPainters(inRange.length)
      const free = inRange.filter((p) => evaluateAvailability(p, claimTiming, durationDays).show)
      // everyone booked on those dates: painters who keep accepting jobs while booked, crews of three or more first, small crews only for small jobs
      const overbooked = free.length > 0 ? [] : inRange
        .map((p) => ({ p, tier: overbookTier(p, durationDays) }))
        .filter((x) => x.tier !== null)
        .sort((a, b) => (a.tier === 'large' ? 0 : 1) - (b.tier === 'large' ? 0 : 1) || (a.p.distance ?? Infinity) - (b.p.distance ?? Infinity))
        .map((x) => x.p)
      notifiedPainters = (free.length > 0 ? free.sort((a, b) => (a.distance ?? Infinity) - (b.distance ?? Infinity)) : overbooked)
        .slice(0, MYSTERY_BROADCAST_CAP)
    }

    // Nobody in range yet (only the first-available choice can get here): the job is kept and a painter is found for it
    const searching = notifiedPainters.length === 0

    // --------------------------------------------------------------------
    // Create the job record
    // --------------------------------------------------------------------
    const painterPayoutAmount = Math.round(guaranteedPrice * (1 - COMMISSION_RATE) * 100) / 100
    const breakdown = painterBreakdown(priceLines, painterPayoutAmount)
    const depositAmount = Math.round(guaranteedPrice * 0.10 * 100) / 100

    const { data: inserted, error: insertError } = await supabase
      .from('quote_selections')
      .insert({
        quote_zip: quoteZip,
        customer_name: customer.name,
        customer_email: customer.email,
        customer_phone: customer.phone,
        customer_street_address: customer.streetAddress,
        customer_city: customer.city,
        customer_state: customer.state,
        selection_type: selectionType,
        guaranteed_price: guaranteedPrice,
        selected_painter_id: selectionType === 'specific_painter' ? selectedPainterId : null,
        selected_painter_price: guaranteedPrice,
        project_summary: { qa: cleanScope(qa, { conversation, breakdown }), timeline, timelineLabel, conversation, breakdown },
        photos: photos ?? [],
        notified_painters: notifiedPainters.map((p) => p.id),
        status: searching ? 'searching_painter' : 'offer_sent',
        outreach_alongside: growMarket && !searching,
        offer_sent_at: new Date().toISOString(),
        // nobody in range: the job closes if no painter has accepted it in 48 hours (send-reminders)
        no_painter_deadline: searching ? new Date(Date.now() + 48 * 3600 * 1000).toISOString() : null,
        commission_rate: COMMISSION_RATE,
        painter_payout_amount: painterPayoutAmount,
        deposit_amount: depositAmount,
        customer_preferred_date: preferredDate || claimTiming.startDate || null,
        customer_start_date: claimTiming.startDate,
        customer_end_date: claimTiming.endDate,
        dates_flexible: claimTiming.flexible,
        timeline: claimTiming.timeline,
        estimated_days: durationDays,
        resume_state: resumeJson,
        customer_id: verifiedCustomerId,
        customer_account_required: wantsAccount,
        parent_quote_id: parentQuoteId || null,
        phase_label: phaseLabel || null,
      })
      .select('id, claim_token')
      .single()

    if (insertError || !inserted) throw insertError ?? new Error('Failed to create job record')

    if (wantsAccount) {
      // never blocks the job: without this the booking page sends them to the ordinary sign-up instead
      try {
        const token = Array.from(crypto.getRandomValues(new Uint8Array(32))).map((b) => b.toString(16).padStart(2, '0')).join('')
        const { error: requestError } = await supabase.from('customer_signup_requests').insert({
          job_id: inserted.id, email: accountEmail, token_hash: await sha256Hex(token), password_hash: bcrypt.hashSync(accountPassword as string, 10),
          display_name: customer.name.trim(), phone: customer.phone.trim(),
        })
        if (requestError) throw requestError
        const res = await fetch(`${supabaseUrl}/functions/v1/send-email`, {
          method: 'POST',
          headers: { 'Authorization': `Bearer ${serviceRoleKey}`, 'Content-Type': 'application/json' },
          body: JSON.stringify({
            to: accountEmail,
            type: 'customer_account_confirm',
            data: { customerName: customer.name.trim().split(/\s+/)[0], confirmUrl: `${Deno.env.get('FRONTEND_URL') ?? 'https://thepaintedpainter.com'}/confirm-account?token=${token}` },
          }),
        })
        if (!res.ok) console.error('account confirmation email failed:', await res.text())
      } catch (err) {
        console.error('account request failed:', err)
      }
    }

    // A claim made from a reloaded search replaces the request the declined painter left open.
    if (resumeToken) {
      await supabase
        .from('quote_selections')
        .update({ status: 'cancelled', fallback_token: null, fallback_expires_at: null, fallback_suggestions: null })
        .eq('fallback_token', resumeToken)
        .eq('status', 'needs_new_painter')
    }

    // No approved painter within range (only the "first available painter" choice gets here): keep the job, tell the customer we're
    // finding one, tell the owner everything about it, and start inviting local painting companies to claim it.
    if (searching) {
      const frontendUrl = Deno.env.get('FRONTEND_URL') ?? 'https://thepaintedpainter.com'
      const sendMail = (to: string, type: string, data: Record<string, unknown>) =>
        fetch(`${supabaseUrl}/functions/v1/send-email`, {
          method: 'POST',
          headers: { 'Authorization': `Bearer ${serviceRoleKey}`, 'Content-Type': 'application/json' },
          body: JSON.stringify({ to, type, data }),
        }).catch((err) => console.error(`${type} email failed:`, err))
      const ownerBreakdown = priceLines.slice(0, 60).filter((l) => l && typeof l.description === 'string' && typeof l.amount === 'number')
      const cancelUrl = `${frontendUrl}/cancel-claim?token=${encodeURIComponent(await signCancel(inserted.id))}`
      await Promise.allSettled([
        sendMail(ADMIN_EMAIL(), 'no_painter_alert', {
          subject: `No painter in ZIP ${quoteZip}: ${formatUsd(guaranteedPrice)} job needs one`,
          jobId: inserted.id,
          zipCode: quoteZip,
          customerName: customer.name,
          customerEmail: customer.email,
          customerPhone: customer.phone,
          customerAddress: [customer.streetAddress, customer.city, customer.state].filter(Boolean).join(', '),
          guaranteedPrice,
          payoutAmount: painterPayoutAmount,
          timelineLabel,
          datesText: describeTiming({ customer_start_date: claimTiming.startDate, customer_end_date: claimTiming.endDate, dates_flexible: claimTiming.flexible, timeline: claimTiming.timeline, customer_preferred_date: preferredDate || null }),
          preferredDate: preferredDate || null,
          qa,
          breakdown: ownerBreakdown,
          conversation,
          photos: photos ?? [],
        }),
        sendMail(customer.email, 'claim_searching', {
          customerName: customer.name.trim().split(/\s+/)[0],
          guaranteedPrice,
          zipCode: quoteZip,
          preferredDate: preferredDate || null,
          cancelUrl,
          accountPending: wantsAccount,
        }),
        // Invite local painting companies (best effort: this does nothing until the discovery keys are set up)
        fetch(`${supabaseUrl}/functions/v1/outreach-painters`, {
          method: 'POST',
          headers: { 'Authorization': `Bearer ${serviceRoleKey}`, 'Content-Type': 'application/json' },
          body: JSON.stringify({ jobId: inserted.id }),
        }).catch((err) => console.error('outreach failed:', err)),
      ])
      return new Response(
        JSON.stringify({ success: true, noPainters: true, quoteSelectionId: inserted.id, notifiedCount: 0, accountPending: wantsAccount }),
        { status: 200, headers: { ...corsHeaders, 'Content-Type': 'application/json' } },
      )
    }

    // --------------------------------------------------------------------
    // Email each notified painter the masked job offer
    // --------------------------------------------------------------------
    const customerFirstName = customer.name.trim().split(/\s+/)[0] || 'A customer'

    const placeName = await placeNameForZip(quoteZip, customer.city ?? null)
    const offerQa = cleanScope(qa, { conversation, breakdown })

    const emailResults = await Promise.allSettled(
      notifiedPainters.map(async (painter) => {
        const locationLabel = await offerLocationLabel(supabase, painter)
        await notify(supabase, {
          userId: painter.user_id, type: 'new_offer', title: locationLabel ? `New job offer for your ${locationLabel} location` : 'New job offer in your area',
          body: `Payout ${new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(painterPayoutAmount)} · ZIP ${quoteZip}`,
          link: '/painter/projects',
        })
        const frontendUrl = Deno.env.get('FRONTEND_URL') ?? 'https://thepaintedpainter.com'
        // The app page (not the function) so merely opening the link in an email scanner can't accept the job.
        const acceptUrl = `${frontendUrl}/painter/accept-job?token=${inserted.claim_token}&painter_id=${painter.id}`
        return fetch(`${supabaseUrl}/functions/v1/send-email`, {
          method: 'POST',
          headers: { 'Authorization': `Bearer ${serviceRoleKey}`, 'Content-Type': 'application/json' },
          body: JSON.stringify({
            to: painter.email,
            type: 'job_offer_available',
            data: {
              subject: jobSubject({ qa: offerQa, breakdown, placeName, zip: quoteZip, payout: painterPayoutAmount, timing: { customer_start_date: claimTiming.startDate, customer_end_date: claimTiming.endDate, customer_preferred_date: preferredDate || null, dates_flexible: claimTiming.flexible, timeline: claimTiming.timeline } }),
              placeName,
              companyName: painter.company_name,
              guaranteedPrice,
              customerFirstName,
              locationLabel,
              zipCode: quoteZip,
              timelineLabel,
              datesText: describeTiming({ customer_start_date: claimTiming.startDate, customer_end_date: claimTiming.endDate, dates_flexible: claimTiming.flexible, timeline: claimTiming.timeline, customer_preferred_date: preferredDate || null }),
              estimatedDays: durationDays,
              customerPreferredDate: preferredDate || null,
              payoutAmount: painterPayoutAmount,
              acceptUrl,
              qa: offerQa,
              conversation: scrubAll(conversation ?? []),
              conversationNote: conversationNote(conversation),
              breakdown,
              photos: photos ?? [],
            },
          }),
        })
      }),
    )

    // Confirm to the customer what they requested, the price, and what happens next.
    await fetch(`${supabaseUrl}/functions/v1/send-email`, {
      method: 'POST',
      headers: { 'Authorization': `Bearer ${serviceRoleKey}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        to: customer.email,
        type: 'claim_received',
        data: {
          customerName: customer.name.trim().split(/\s+/)[0],
          guaranteedPrice,
          depositAmount,
          accountPending: wantsAccount,
          painterName: selectionType === 'specific_painter' ? notifiedPainters[0]?.company_name : null,
          preferredDate: preferredDate || null,
          cancelUrl: `${Deno.env.get('FRONTEND_URL') ?? 'https://thepaintedpainter.com'}/cancel-claim?token=${encodeURIComponent(await signCancel(inserted.id))}`,
          projectsUrl: verifiedCustomerId ? `${Deno.env.get('FRONTEND_URL') ?? 'https://thepaintedpainter.com'}/customer/dashboard/projects` : null,
        },
      }),
    }).catch((err) => console.error('claim_received email failed:', err))

    // thin market: invite outside painting companies for this same job while the network painters consider it
    if (growMarket) {
      await fetch(`${supabaseUrl}/functions/v1/outreach-painters`, {
        method: 'POST',
        headers: { 'Authorization': `Bearer ${serviceRoleKey}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({ jobId: inserted.id }),
      }).catch((err) => console.error('outreach failed:', err))
    }

    const notifiedCount = emailResults.filter((r) => r.status === 'fulfilled').length

    return new Response(
      JSON.stringify({ success: true, quoteSelectionId: inserted.id, notifiedCount, accountPending: wantsAccount }),
      { status: 200, headers: { ...corsHeaders, 'Content-Type': 'application/json' } },
    )
  } catch (error) {
    console.error('Error submitting quote claim:', error)
    const message = error instanceof Error ? error.message : 'Internal server error'
    return new Response(
      JSON.stringify({ error: message }),
      { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } },
    )
  }
})
