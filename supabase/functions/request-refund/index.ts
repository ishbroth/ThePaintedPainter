// supabase/functions/request-refund/index.ts
//
// Supabase Edge Function: a customer says their contract fell through and asks for their deposit back
//
// POST { token, preview: true }                       -> what the popup needs to show (painter, deposit, whether a request can be made)
// POST { token, reason, remarks }                     -> records the request and emails the owner (with Decline / Offer buttons)
//
// `token` is the job's customer_confirm_token, the one already in the customer's emails and used by the booking page.
// Only a job whose deposit was paid can be refunded. One request is open per job at a time; once it is answered the job is finished with.
// Nothing here moves money: the owner decides (refund-review), then the customer chooses (refund-options).
//
// Deploy:
//   supabase functions deploy request-refund --no-verify-jwt

import { serve } from 'https://deno.land/std@0.168.0/http/server.ts'
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2.38.4'
import { buildRefundReviewUrl, ADMIN_EMAIL } from '../_shared/adminLink.ts'
import { REASON_LABELS, CUSTOMER_REASONS } from '../_shared/refundActions.ts'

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

    const { token, preview, reason, remarks } = await req.json() as { token?: string; preview?: boolean; reason?: string; remarks?: string }
    if (!token) return json({ error: 'This link is not valid.' }, 400)

    const supabase = createClient(supabaseUrl, serviceRoleKey, { auth: { autoRefreshToken: false, persistSession: false } })
    const { data: job } = await supabase
      .from('quote_selections')
      .select('id, status, deposit_status, deposit_amount, deposit_cash_cents, credit_applied_cents, customer_id, customer_name, customer_email, phase_label, guaranteed_price, quote_zip, accepted_by, scheduled_date, completed_at')
      .eq('customer_confirm_token', token)
      .maybeSingle()
    if (!job) return json({ error: 'This link is not valid.' }, 404)

    const { data: painter } = job.accepted_by
      ? await supabase.from('painters').select('company_name, owner_name, email, phone').eq('id', job.accepted_by).maybeSingle()
      : { data: null }
    const { data: existing } = await supabase.from('refund_requests').select('id, status').eq('job_id', job.id).order('created_at', { ascending: false }).limit(1).maybeSingle()

    // can a request be made right now?
    let blocked: { code: string; message: string } | null = null
    if (job.deposit_status !== 'paid' || !['confirmed', 'completed'].includes(job.status)) {
      blocked = { code: 'not_eligible', message: job.status === 'cancelled'
        ? 'This job has already been cancelled, so there is nothing more to request here.'
        : 'A deposit has not been paid for this job, so there is nothing to refund.' }
    } else if (existing) {
      const done = ['refunded', 'credited', 'rebooked'].includes(existing.status)
      blocked = {
        code: done ? 'already_resolved' : existing.status === 'declined' ? 'declined' : 'already_requested',
        message: done ? 'This request has already been settled.'
          : existing.status === 'declined' ? 'Your request was reviewed and could not be approved. If you think that is a mistake, just reply to our email and we will take another look.'
          : 'We already have your request and are looking at it. You will get an email as soon as we have an answer.',
      }
    }

    const depositCents = Math.round(Number(job.deposit_amount ?? 0) * 100)
    if (preview) {
      return json({
        canRequest: !blocked, blocked,
        companyName: painter?.company_name ?? null,
        depositCents,
        reasons: CUSTOMER_REASONS,
      })
    }

    if (blocked) return json({ error: blocked.message, code: blocked.code }, 409)
    if (!reason || !(reason in REASON_LABELS)) return json({ error: 'Please choose what happened.' }, 400)
    const notes = String(remarks ?? '').trim().slice(0, 2000)
    if (notes.length < 5) return json({ error: 'Please tell us a little about what happened.' }, 400)
    if (depositCents < 50) return json({ error: 'This job has no deposit to refund.' }, 409)

    const credit = Math.min(Math.max(0, Number(job.credit_applied_cents) || 0), depositCents)
    const cash = job.deposit_cash_cents == null ? depositCents - credit : Math.min(Math.max(0, Number(job.deposit_cash_cents)), depositCents)

    const { data: created, error } = await supabase.from('refund_requests').insert({
      job_id: job.id, customer_id: job.customer_id, painter_id: job.accepted_by, reason, remarks: notes,
      deposit_cents: depositCents, cash_cents: cash, credit_used_cents: credit,
    }).select('id').single()
    if (error) {
      // the unique "one open request per job" index: someone double-clicked
      if (error.code === '23505') return json({ error: 'We already have your request and are looking at it.', code: 'already_requested' }, 409)
      throw error
    }

    // the owner gets everything needed to decide, with the buttons on a page (nothing happens from merely opening the email)
    const reviewUrl = await buildRefundReviewUrl(created.id)
    await fetch(`${supabaseUrl}/functions/v1/send-email`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${serviceRoleKey}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        to: ADMIN_EMAIL(),
        type: 'refund_request_admin',
        data: {
          customerName: job.customer_name, customerEmail: job.customer_email,
          painterName: painter?.company_name ?? '', painterOwner: painter?.owner_name ?? '', painterEmail: painter?.email ?? '', painterPhone: painter?.phone ?? '',
          projectLabel: job.phase_label || 'painting project', zipCode: job.quote_zip, guaranteedPrice: job.guaranteed_price,
          depositAmount: depositCents / 100, cashAmount: cash / 100, creditAmount: credit / 100,
          scheduledDate: job.scheduled_date, completed: job.status === 'completed',
          reason: REASON_LABELS[reason], remarks: notes, reviewUrl,
        },
      }),
    }).catch((err) => console.error('refund request email failed:', err))

    // the customer's own copy, so they know it arrived
    if (job.customer_email) {
      await fetch(`${supabaseUrl}/functions/v1/send-email`, {
        method: 'POST',
        headers: { Authorization: `Bearer ${serviceRoleKey}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({
          to: job.customer_email, type: 'refund_request_received',
          data: { customerName: String(job.customer_name ?? '').trim().split(/\s+/)[0] || 'there', painterName: painter?.company_name ?? 'your painter' },
        }),
      }).catch((err) => console.error('refund received email failed:', err))
    }

    return json({ success: true })
  } catch (error) {
    console.error('Error in request-refund:', error)
    return json({ error: 'Something went wrong. Please try again.' }, 500)
  }
})
