// supabase/functions/get-job-by-token/index.ts
//
// Supabase Edge Function: what the customer's "confirm your dates and pay" page shows
//
// GET ?token=<customer_confirm_token>
//
// Returns the job, the painter's offered dates, and where the dates conversation
// stands. The painter's name is shown, but their email, phone and owner's name are
// withheld until the deposit has been paid (they're released in the confirmation
// email and on the confirmed job).
//
// Deploy:
//   supabase functions deploy get-job-by-token --no-verify-jwt

import { serve } from 'https://deno.land/std@0.168.0/http/server.ts'
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2.38.4'
import { availableCredit } from '../_shared/credits.ts'
import { applyCreditToDeposit } from '../_shared/creditMath.ts'
import { describeTiming } from '../_shared/offers.ts'
import { expireStaleJobs } from '../_shared/expiry.ts'
import { contractGate } from '../_shared/contractStore.ts'
import { needsAccount } from '../_shared/customerAccount.ts'

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'GET, OPTIONS',
}

function json(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), { status, headers: { ...corsHeaders, 'Content-Type': 'application/json' } })
}

serve(async (req: Request) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: corsHeaders })
  if (req.method !== 'GET') return json({ error: 'Method not allowed' }, 405)

  try {
    const token = new URL(req.url).searchParams.get('token')
    if (!token) return json({ error: 'Missing token' }, 400)

    const supabaseUrl = Deno.env.get('SUPABASE_URL')
    const serviceRoleKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')
    if (!supabaseUrl || !serviceRoleKey) throw new Error('Missing Supabase environment variables')
    const supabase = createClient(supabaseUrl, serviceRoleKey, { auth: { autoRefreshToken: false, persistSession: false } })

    const { data: job, error } = await supabase
      .from('quote_selections')
      .select('id, status, guaranteed_price, deposit_amount, deposit_status, accepted_by, confirmed_at, scheduled_date, scheduled_end_date, phase_label, date_state, painter_availability, customer_counter, estimated_days, customer_start_date, customer_end_date, dates_flexible, timeline, customer_preferred_date, customer_email, customer_account_required')
      .eq('customer_confirm_token', token)
      .maybeSingle()

    if (error || !job) return json({ error: 'Job not found' }, 404)
    if (job.status === 'painter_accepted') {
      await expireStaleJobs(supabase, { supabaseUrl, serviceRoleKey }, { jobId: job.id }).catch((e) => console.error('expiry failed:', e))
      const { data: now } = await supabase.from('quote_selections').select('status').eq('id', job.id).maybeSingle()
      if (now) job.status = now.status
    }
    if (job.status === 'expired' || job.status === 'cancelled') {
      return json({ error: job.status === 'expired' ? 'This booking expired because the agreed start date passed before the deposit was paid. You are welcome to get a new price any time.' : 'This job was cancelled.', code: job.status }, 410)
    }
    if (!job.accepted_by) return json({ error: 'No painter has accepted this job yet' }, 409)

    const paid = job.deposit_status === 'paid'

    // Painter Credit (from an earlier settled refund) comes off the deposit first; the card pays what is left
    const { data: owner } = await supabase.from('quote_selections').select('customer_id').eq('id', job.id).maybeSingle()
    const depositCents = Math.round(Number(job.deposit_amount ?? 0) * 100)
    const credit = paid ? { creditCents: 0, payCents: depositCents } : applyCreditToDeposit(depositCents, await availableCredit(supabase, owner?.customer_id ?? null, job.id))
    const { data: painter } = await supabase
      .from('painters')
      .select('company_name, owner_name, email, phone')
      .eq('id', job.accepted_by)
      .maybeSingle()

    const { data: pending } = await supabase.from('customer_signup_requests').select('email').eq('job_id', job.id).maybeSingle()

    return json({
      jobId: job.id,
      // they chose a password when claiming and haven't confirmed yet: the page asks them to before the deposit
      needsAccount: !paid && await needsAccount(supabase, job),
      // false if the password they chose was never stored: the page sends them to the ordinary sign-up
      accountReady: !!pending,
      accountEmail: pending?.email ?? null,
      status: job.status,
      guaranteedPrice: job.guaranteed_price,
      depositAmount: job.deposit_amount,
      depositStatus: job.deposit_status,
      creditCents: credit.creditCents,
      payCents: credit.payCents,
      confirmedAt: job.confirmed_at,
      scheduledDate: job.scheduled_date,
      scheduledEndDate: job.scheduled_end_date,
      phaseLabel: job.phase_label,
      dateState: job.date_state,
      availability: job.painter_availability,
      counter: job.customer_counter,
      estimatedDays: job.estimated_days,
      customerTiming: describeTiming(job),
      contract: await contractGate(supabase, job.id),
      // Contact details only once the deposit is paid.
      painter: painter
        ? paid
          ? { companyName: painter.company_name, ownerName: painter.owner_name, email: painter.email, phone: painter.phone }
          : { companyName: painter.company_name }
        : null,
    })
  } catch (error) {
    console.error('Error fetching job by token:', error)
    return json({ error: 'Internal server error' }, 500)
  }
})
