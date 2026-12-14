// supabase/functions/refund-review/index.ts
//
// Supabase Edge Function: the owner answers a refund request from the link in his email (no login; the link is signed, see adminLink.ts)
//
// POST { id, exp, sig }                                              -> the request, for the review page
// POST { id, exp, sig, action: 'decline', message? }                 -> declines; the customer is told, with the message
// POST { id, exp, sig, action: 'offer', amount?, message? }          -> offers: the customer is emailed the choice of a 90% cash refund,
//                                                                       110% Painter Credit, or re-booking. `amount` (dollars) lowers
//                                                                       what is approved; the default is the whole deposit.
//
// Opening the link changes nothing; only a button on the page does, so email scanners that prefetch links cannot answer a request.
//
// Deploy:
//   supabase functions deploy refund-review --no-verify-jwt

import { serve } from 'https://deno.land/std@0.168.0/http/server.ts'
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2.38.4'
import { verifyRefundLink } from '../_shared/adminLink.ts'
import { REASON_LABELS, offerFor } from '../_shared/refundActions.ts'
import { rebookExpiry } from '../_shared/creditMath.ts'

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
    const frontendUrl = Deno.env.get('FRONTEND_URL') ?? 'https://thepaintedpainter.com'

    const body = await req.json() as { id?: string; exp?: number | string; sig?: string; action?: string; message?: string; amount?: number | string }
    if (!(await verifyRefundLink(String(body.id ?? ''), Number(body.exp), String(body.sig ?? '')))) {
      return json({ error: 'This link is not valid or has expired.' }, 403)
    }

    const supabase = createClient(supabaseUrl, serviceRoleKey, { auth: { autoRefreshToken: false, persistSession: false } })
    const { data: request } = await supabase.from('refund_requests').select('*').eq('id', body.id).maybeSingle()
    if (!request) return json({ error: 'This request was not found.' }, 404)

    const { data: job } = await supabase
      .from('quote_selections')
      .select('id, customer_name, customer_email, phase_label, guaranteed_price, quote_zip, scheduled_date, status, accepted_by')
      .eq('id', request.job_id).maybeSingle()
    const { data: painter } = job?.accepted_by
      ? await supabase.from('painters').select('company_name, owner_name, email, phone').eq('id', job.accepted_by).maybeSingle()
      : { data: null }

    const customerFirst = String(job?.customer_name ?? '').trim().split(/\s+/)[0] || 'there'
    const amounts = offerFor(request)

    if (!body.action) {
      return json({
        request: {
          id: request.id, status: request.status, reason: REASON_LABELS[request.reason] ?? request.reason, remarks: request.remarks,
          createdAt: request.created_at, depositCents: request.deposit_cents, cashCents: request.cash_cents, creditUsedCents: request.credit_used_cents,
          offerBaseCents: request.offer_base_cents, ownerMessage: request.owner_message,
        },
        job: job ? { customerName: job.customer_name, customerEmail: job.customer_email, projectLabel: job.phase_label, guaranteedPrice: job.guaranteed_price, zipCode: job.quote_zip, scheduledDate: job.scheduled_date, status: job.status } : null,
        painter: painter ? { companyName: painter.company_name, ownerName: painter.owner_name, email: painter.email, phone: painter.phone } : null,
        amounts: { refundCents: amounts.refund.cardCents, creditBackCents: amounts.refund.creditBackCents, creditCents: amounts.credit.creditCents, rebookCents: amounts.rebook.creditCents },
      })
    }

    const message = String(body.message ?? '').trim().slice(0, 1000)

    if (body.action === 'decline') {
      const { data: done } = await supabase.from('refund_requests')
        .update({ status: 'declined', owner_message: message || null, resolved_at: new Date().toISOString() })
        .eq('id', request.id).eq('status', 'requested').select('id').maybeSingle()
      if (!done) return json({ error: `This request was already ${request.status}.`, code: 'already_answered' }, 409)
      if (job?.customer_email) {
        await fetch(`${supabaseUrl}/functions/v1/send-email`, {
          method: 'POST',
          headers: { Authorization: `Bearer ${serviceRoleKey}`, 'Content-Type': 'application/json' },
          body: JSON.stringify({ to: job.customer_email, type: 'refund_declined', data: { customerName: customerFirst, painterName: painter?.company_name ?? 'your painter', message } }),
        }).catch((err) => console.error('declined email failed:', err))
      }
      return json({ success: true, status: 'declined' })
    }

    if (body.action === 'offer') {
      // the owner may approve less than the whole deposit
      let approved: number | null = null
      if (body.amount !== undefined && body.amount !== null && String(body.amount).trim() !== '') {
        const dollars = Number(body.amount)
        if (!isFinite(dollars) || dollars <= 0) return json({ error: 'Enter an amount greater than zero.' }, 400)
        approved = Math.min(request.deposit_cents, Math.round(dollars * 100))
      }
      const expiresAt = rebookExpiry()
      const { data: done } = await supabase.from('refund_requests')
        .update({ status: 'offered', offer_base_cents: approved ?? request.deposit_cents, owner_message: message || null, offered_at: new Date().toISOString(), expires_at: expiresAt.toISOString() })
        .eq('id', request.id).eq('status', 'requested').select('*').maybeSingle()
      if (!done) return json({ error: `This request was already ${request.status}.`, code: 'already_answered' }, 409)

      const offered = offerFor(done)
      const optionUrl = (choice: string) => `${frontendUrl}/refund-options?token=${done.offer_token}&choice=${choice}`
      if (job?.customer_email) {
        await fetch(`${supabaseUrl}/functions/v1/send-email`, {
          method: 'POST',
          headers: { Authorization: `Bearer ${serviceRoleKey}`, 'Content-Type': 'application/json' },
          body: JSON.stringify({
            to: job.customer_email, type: 'refund_offer',
            data: {
              customerName: customerFirst, painterName: painter?.company_name ?? 'your painter', message,
              approvedAmount: offered.baseCents / 100,
              // credit and re-booking are held on the customer's account, so a job with no account is offered the card refund only
              accountOptions: !!request.customer_id,
              refundAvailable: offered.refund.available, refundAmount: offered.refund.cardCents / 100, creditBackAmount: offered.refund.creditBackCents / 100,
              creditAmount: offered.credit.creditCents / 100, rebookAmount: offered.rebook.creditCents / 100,
              expiresAt: expiresAt.toISOString(),
              refundUrl: optionUrl('refund'), creditUrl: optionUrl('credit'), rebookUrl: optionUrl('rebook'),
            },
          }),
        }).catch((err) => console.error('offer email failed:', err))
      }
      return json({ success: true, status: 'offered' })
    }

    return json({ error: 'Unknown action.' }, 400)
  } catch (error) {
    console.error('Error in refund-review:', error)
    return json({ error: 'Something went wrong. Please try again.' }, 500)
  }
})
