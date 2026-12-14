// Ending a booked job with its deposit paid: the three ways a customer can come out of it (cash refund, Painter Credit, re-book).
// Used by refund-options. The money rules are in creditMath.ts; this file does the database and Stripe work.

import Stripe from 'https://esm.sh/stripe@13.10.0?target=deno'
import { notify } from './notify.ts'
import { rankPainters } from './painterRanking.ts'
import { rebookExpiry, resolutionAmounts, centsToDollars } from './creditMath.ts'

// deno-lint-ignore no-explicit-any
type Supabase = any

export const REASON_LABELS: Record<string, string> = {
  no_work_no_payment: 'No work was begun, no money was paid to the painter',
  painter_did_not_complete: 'The painter did not complete the job',
  customer_relieved_painter: 'The customer relieved the painter before the job was completed',
  unsatisfied: "The customer is unsatisfied with the painter's product",
}

/** The four choices in the customer's popup, in the customer's own words (REASON_LABELS above is how they read to the owner). */
export const CUSTOMER_REASONS: { id: string; label: string }[] = [
  { id: 'no_work_no_payment', label: 'No work was begun, no money was paid to the painter' },
  { id: 'painter_did_not_complete', label: 'The painter did not complete the job' },
  { id: 'customer_relieved_painter', label: 'I relieved the painter before the job was completed' },
  { id: 'unsatisfied', label: "I am unsatisfied with the painter's product" },
]

const FRONTEND = () => Deno.env.get('FRONTEND_URL') ?? 'https://thepaintedpainter.com'
const first = (name: unknown) => String(name ?? '').trim().split(/\s+/)[0] || 'there'

async function sendEmail(supabaseUrl: string, serviceRoleKey: string, to: string | null | undefined, type: string, data: Record<string, unknown>) {
  if (!to) return
  await fetch(`${supabaseUrl}/functions/v1/send-email`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${serviceRoleKey}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ to, type, data }),
  }).catch((err) => console.error(`${type} email failed:`, err))
}

export interface Env { supabaseUrl: string; serviceRoleKey: string }

export interface RequestRow {
  id: string
  job_id: string
  customer_id: string | null
  painter_id: string | null
  reason: string
  status: string
  deposit_cents: number
  cash_cents: number
  credit_used_cents: number
  offer_base_cents: number | null
}

/** The three choices for a request, as the customer sees them. */
export function offerFor(r: Pick<RequestRow, 'deposit_cents' | 'cash_cents' | 'credit_used_cents' | 'offer_base_cents'>) {
  return resolutionAmounts({ depositCents: r.deposit_cents, cashCents: r.cash_cents, creditUsedCents: r.credit_used_cents }, r.offer_base_cents)
}

/**
 * The contract is over: it can no longer be accepted, the job's own row is closed (cancelled), and the painter is told. A re-book opens a
 * fresh copy of the job (see rebookJob) and leaves this row as the record of the first painter, so that painter can still be reviewed.
 */
// deno-lint-ignore no-explicit-any
async function closeContractAndNotifyPainter(supabase: Supabase, env: Env, job: Record<string, any>, depositStatus: string, reason: string) {
  const now = new Date().toISOString()
  await supabase.from('job_contracts').update({ status: 'superseded', updated_at: now }).eq('job_id', job.id).in('status', ['draft', 'sent', 'accepted'])
  await supabase.from('quote_selections').update({
    status: 'cancelled', deposit_status: depositStatus, cancel_reason: reason, fallback_token: null, fallback_expires_at: null, fallback_suggestions: null,
  }).eq('id', job.id)

  if (!job.accepted_by) return
  const { data: painter } = await supabase.from('painters').select('email, owner_name, user_id').eq('id', job.accepted_by).maybeSingle()
  if (!painter) return
  await sendEmail(env.supabaseUrl, env.serviceRoleKey, painter.email, 'contract_cancelled_painter', {
    ownerName: painter.owner_name,
    customerFirstName: first(job.customer_name),
    projectLabel: job.phase_label || 'painting project',
    zipCode: job.quote_zip,
    dashboardUrl: `${FRONTEND()}/painter/dashboard`,
  })
  await notify(supabase, {
    userId: painter.user_id, type: 'contract_cancelled', title: 'A contract was cancelled',
    body: 'The customer cancelled this job. It is off your schedule.', link: '/painter/dashboard',
  })
}

/** A fresh copy of the job, looking for a new painter for three months at the same price, with the first painter left out. */
// deno-lint-ignore no-explicit-any
async function rebookJob(supabase: Supabase, env: Env, job: Record<string, any>, expiresAt: Date): Promise<string | null> {
  const declined: string[] = [...(job.declined_painters ?? [])]
  if (job.accepted_by && !declined.includes(job.accepted_by)) declined.push(job.accepted_by)

  const state = (job.resume_state ?? {}) as { ctx?: Record<string, unknown>; estimate?: { total?: number } }
  const baseTotal = Number(state.estimate?.total)
  let suggestions: Record<string, unknown>[] = []
  if (state.ctx && isFinite(baseTotal) && baseTotal > 0) {
    try {
      const ranked = await rankPainters(supabase, env.supabaseUrl, state.ctx, baseTotal, {
        exclude: [...declined, ...(job.notified_painters ?? [])], holdUntilMs: expiresAt.getTime(), limit: 3,
      })
      suggestions = ranked.painters.map((p) => ({
        painterId: p.id, companyName: p.companyName, city: p.city, state: p.state, distanceMiles: p.distanceMiles,
        price: p.price, rating: p.rating, photo: p.photos[0] ?? null, availableFrom: p.availableFrom,
      }))
    } catch (err) {
      console.error('rebook: ranking failed, the search page will rank them:', err)
    }
  }

  const fallbackToken = crypto.randomUUID()
  const { data: created, error } = await supabase.from('quote_selections').insert({
    quote_zip: job.quote_zip, customer_id: job.customer_id, customer_name: job.customer_name, customer_email: job.customer_email, customer_phone: job.customer_phone,
    customer_street_address: job.customer_street_address, customer_city: job.customer_city, customer_state: job.customer_state,
    selection_type: job.selection_type, guaranteed_price: job.guaranteed_price, selected_painter_id: job.selected_painter_id, selected_painter_price: job.selected_painter_price,
    painter_payout_amount: job.painter_payout_amount, commission_rate: job.commission_rate, deposit_amount: job.deposit_amount, estimated_days: job.estimated_days,
    project_summary: job.project_summary, photos: job.photos, resume_state: job.resume_state, phase_label: job.phase_label,
    timeline: job.timeline, dates_flexible: job.dates_flexible, customer_preferred_date: job.customer_preferred_date,
    customer_start_date: job.customer_start_date, customer_end_date: job.customer_end_date,
    notified_painters: job.notified_painters ?? [], declined_painters: declined,
    status: 'needs_new_painter', offer_sent_at: new Date().toISOString(),
    claim_token: crypto.randomUUID(), fallback_token: fallbackToken, fallback_expires_at: expiresAt.toISOString(), fallback_suggestions: suggestions,
  }).select('id').single()
  if (error) throw error

  // A Mystery job also goes out again to painting companies outside the network (the same round a job gets when every offered painter declines);
  // a painter who is approved later can still take it (_shared/openJobs.ts). The first painter is in declined_painters and is never offered it.
  if (job.selection_type !== 'specific_painter') {
    await fetch(`${env.supabaseUrl}/functions/v1/outreach-painters`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${env.serviceRoleKey}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ jobId: created.id }),
    }).catch((err) => console.error('rebook outreach failed:', err))
  }
  return fallbackToken
}

export type Choice = 'refund' | 'credit' | 'rebook'

/**
 * Carries out the customer's choice, once. The request is claimed first (offered -> processing) so a double click or a replayed request
 * cannot do it twice; if Stripe refuses the refund the request goes back to "offered" so they can choose again.
 */
export async function carryOutChoice(
  supabase: Supabase,
  env: Env,
  request: RequestRow,
  choice: Choice,
): Promise<{ ok: true; summary: Record<string, unknown> } | { ok: false; error: string; code?: string }> {
  const amounts = offerFor(request)
  if (choice === 'refund' && !amounts.refund.available) {
    return { ok: false, error: 'A cash refund is not available for this deposit. Please choose Painter Credit or Re-book.', code: 'refund_unavailable' }
  }

  const { data: claimed } = await supabase.from('refund_requests').update({ status: 'processing' }).eq('id', request.id).eq('status', 'offered').select('id').maybeSingle()
  if (!claimed) return { ok: false, error: 'This offer has already been answered or has expired.', code: 'already_answered' }

  const { data: job } = await supabase.from('quote_selections').select('*').eq('id', request.job_id).maybeSingle()
  if (!job) {
    await supabase.from('refund_requests').update({ status: 'offered' }).eq('id', request.id)
    return { ok: false, error: 'We could not find this job.' }
  }
  const resolvedAt = new Date().toISOString()
  const summary: Record<string, unknown> = {}

  try {
    if (choice === 'refund') {
      let stripeRefundId: string | null = null
      // The card part, 90%, back to the card the deposit was paid with. A deposit that never went through Stripe (the test account) has nothing to refund there.
      if (job.stripe_payment_intent && amounts.refund.cardCents > 0) {
        const key = Deno.env.get('STRIPE_SECRET_KEY')
        if (!key) throw new Error('Stripe is not configured')
        const stripe = new Stripe(key, { apiVersion: '2023-10-16', httpClient: Stripe.createFetchHttpClient() })
        const refund = await stripe.refunds.create(
          { payment_intent: job.stripe_payment_intent, amount: amounts.refund.cardCents, metadata: { refundRequestId: request.id, jobId: job.id } },
          { idempotencyKey: `refund-request-${request.id}` },
        )
        stripeRefundId = refund.id
      }
      // any part of the deposit that was Painter Credit comes back as credit, at full value
      if (amounts.refund.creditBackCents > 0 && request.customer_id) {
        const { error } = await supabase.from('customer_credits').insert({
          customer_id: request.customer_id, amount_cents: amounts.refund.creditBackCents, kind: 'refund_credit_back', job_id: job.id, request_id: request.id,
          note: 'Credit used on a deposit that was refunded',
        })
        if (error && error.code !== '23505') throw error
      }
      await supabase.from('refund_requests').update({ status: 'refunded', resolved_at: resolvedAt, stripe_refund_id: stripeRefundId }).eq('id', request.id)
      await closeContractAndNotifyPainter(supabase, env, job, 'refunded', 'refund')
      summary.refundCents = amounts.refund.cardCents
      summary.creditBackCents = amounts.refund.creditBackCents
    } else if (choice === 'credit') {
      if (!request.customer_id) throw new Error('This job has no customer account to hold credit.')
      const { error } = await supabase.from('customer_credits').insert({
        customer_id: request.customer_id, amount_cents: amounts.credit.creditCents, kind: 'refund_credit', job_id: job.id, request_id: request.id,
        note: 'Painter Credit (110% of the deposit)',
      })
      if (error && error.code !== '23505') throw error
      await supabase.from('refund_requests').update({ status: 'credited', resolved_at: resolvedAt }).eq('id', request.id)
      await closeContractAndNotifyPainter(supabase, env, job, 'credited', 'credit')
      summary.creditCents = amounts.credit.creditCents
    } else {
      if (!request.customer_id) throw new Error('This job has no customer account to hold the deposit.')
      const { error } = await supabase.from('customer_credits').insert({
        customer_id: request.customer_id, amount_cents: amounts.rebook.creditCents, kind: 'rebook', job_id: job.id, request_id: request.id,
        note: 'Deposit kept for a re-booked job',
      })
      if (error && error.code !== '23505') throw error
      const expiresAt = rebookExpiry()
      const fallbackToken = await rebookJob(supabase, env, job, expiresAt)
      await supabase.from('refund_requests').update({ status: 'rebooked', resolved_at: resolvedAt }).eq('id', request.id)
      await closeContractAndNotifyPainter(supabase, env, job, 'rebooked', 'rebook')
      summary.creditCents = amounts.rebook.creditCents
      summary.resumeUrl = `${FRONTEND()}/resume-search?token=${fallbackToken}`
      summary.expiresAt = expiresAt.toISOString()
    }
  } catch (err) {
    console.error(`refund request ${request.id} (${choice}) failed:`, err)
    // nothing was finalised: let them try again (a Stripe refund already made is protected by its idempotency key)
    await supabase.from('refund_requests').update({ status: 'offered' }).eq('id', request.id).eq('status', 'processing')
    return { ok: false, error: 'We could not complete that just now. Nothing has changed; please try again, or reply to our email and we will sort it out.' }
  }

  // ---- tell everyone ----
  const { data: painter } = job.accepted_by ? await supabase.from('painters').select('company_name').eq('id', job.accepted_by).maybeSingle() : { data: null }
  const reviewUrl = `${FRONTEND()}/leave-review?token=${job.review_token}`
  await sendEmail(env.supabaseUrl, env.serviceRoleKey, job.customer_email, 'refund_confirmation', {
    customerName: first(job.customer_name), choice, painterName: painter?.company_name ?? 'your painter',
    refundAmount: centsToDollars(Number(summary.refundCents ?? 0)), creditAmount: centsToDollars(Number(summary.creditCents ?? summary.creditBackCents ?? 0)),
    resumeUrl: summary.resumeUrl ?? null, expiresAt: summary.expiresAt ?? null, dashboardUrl: `${FRONTEND()}/customer/dashboard`,
  })
  // a cancelled contract can still be reviewed: this is separate from the refund
  if (!job.review_submitted_at) {
    await sendEmail(env.supabaseUrl, env.serviceRoleKey, job.customer_email, 'contract_review_invite', {
      customerName: first(job.customer_name), painterName: painter?.company_name ?? 'your painter', reviewUrl,
    })
  }
  const adminTo = Deno.env.get('APPLICATION_NOTIFICATION_EMAIL') ?? 'iw@thepaintedpainter.com'
  await sendEmail(env.supabaseUrl, env.serviceRoleKey, adminTo, 'refund_resolved_admin', {
    customerName: job.customer_name, customerEmail: job.customer_email, painterName: painter?.company_name ?? '', choice,
    refundAmount: centsToDollars(Number(summary.refundCents ?? 0)), creditAmount: centsToDollars(Number(summary.creditCents ?? summary.creditBackCents ?? 0)),
    reason: REASON_LABELS[request.reason] ?? request.reason,
  })
  await notify(supabase, {
    userId: request.customer_id, type: 'refund_resolved',
    title: choice === 'refund' ? 'Your refund is on its way' : choice === 'credit' ? 'Painter Credit added' : 'Your job is open to new painters',
    body: choice === 'rebook' ? 'Pick a new painter at the same price.' : undefined, link: '/customer/dashboard',
  })
  return { ok: true, summary }
}
