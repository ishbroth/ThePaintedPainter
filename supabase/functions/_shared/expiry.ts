// A job a painter accepted, whose dates were agreed, but whose deposit was never paid, expires when the agreed start date passes.
//
// The customer's dashboard then shows it as "Expired" and the booking page refuses payment; the painter is told (inbox notification and email)
// that the date passed and the offer/contract expired. It runs daily (send-reminders) and also on the spot whenever a customer or the booking
// page asks about a job (get-my-projects, get-job-by-token, create-checkout-session), so nobody waits for the daily run to see the truth.

import { notify } from './notify.ts'

// deno-lint-ignore no-explicit-any
type Supabase = any

/** Today's date (YYYY-MM-DD) on the US Pacific clock, so a job does not expire in the evening of its own start date elsewhere in the country. */
export function todayPacific(now: Date = new Date()): string {
  return now.toLocaleDateString('en-CA', { timeZone: 'America/Los_Angeles' })
}

export interface ExpiryScope {
  /** Only this job. */
  jobId?: string
}

/** Marks every job that is past due as expired and tells the painter and the customer. Returns how many it expired. */
export async function expireStaleJobs(
  supabase: Supabase,
  env: { supabaseUrl: string; serviceRoleKey: string },
  scope: ExpiryScope = {},
): Promise<number> {
  const today = todayPacific()
  let query = supabase
    .from('quote_selections')
    .select('id, accepted_by, customer_id, customer_name, phase_label, quote_zip, scheduled_date')
    .eq('status', 'painter_accepted')
    .neq('deposit_status', 'paid')
    .not('scheduled_date', 'is', null)
    .lt('scheduled_date', today)
  if (scope.jobId) query = query.eq('id', scope.jobId)
  const { data: stale } = await query
  if (!stale || stale.length === 0) return 0

  const frontendUrl = Deno.env.get('FRONTEND_URL') ?? 'https://thepaintedpainter.com'
  let expired = 0
  for (const job of stale) {
    // the status is checked again in the update itself, so a deposit paid at this very moment is never overwritten
    const { data: updated } = await supabase
      .from('quote_selections')
      .update({ status: 'expired', cancel_reason: 'expired', fallback_token: null, fallback_expires_at: null, fallback_suggestions: null })
      .eq('id', job.id)
      .eq('status', 'painter_accepted')
      .neq('deposit_status', 'paid')
      .select('id')
    if (!updated || updated.length === 0) continue
    expired++

    // a contract version still waiting for an answer can no longer be answered; an accepted one stays on record
    const now = new Date().toISOString()
    await supabase.from('job_contracts').update({ status: 'superseded', updated_at: now }).eq('job_id', job.id).in('status', ['draft', 'sent'])

    const { data: painter } = job.accepted_by
      ? await supabase.from('painters').select('email, owner_name, user_id').eq('id', job.accepted_by).maybeSingle()
      : { data: null }
    if (painter) {
      await notify(supabase, {
        userId: painter.user_id, type: 'contract_expired', title: 'A job expired: the date passed',
        body: 'The customer did not pay the deposit before the agreed start date, so the offer and contract expired. The dates are free again.', link: '/painter/dashboard',
      })
      if (painter.email) {
        await fetch(`${env.supabaseUrl}/functions/v1/send-email`, {
          method: 'POST',
          headers: { Authorization: `Bearer ${env.serviceRoleKey}`, 'Content-Type': 'application/json' },
          body: JSON.stringify({
            to: painter.email,
            type: 'contract_expired_painter',
            data: {
              ownerName: painter.owner_name,
              customerFirstName: String(job.customer_name ?? '').trim().split(/\s+/)[0] || 'The customer',
              projectLabel: job.phase_label || 'painting project',
              zipCode: job.quote_zip,
              startDate: job.scheduled_date,
              dashboardUrl: `${frontendUrl}/painter/dashboard`,
            },
          }),
        }).catch((err) => console.error('expiry email failed:', err))
      }
    }
    await notify(supabase, {
      userId: job.customer_id, type: 'contract_expired', title: 'Your booking expired',
      body: 'The agreed start date passed before the deposit was paid. You are welcome to get a new price any time.', link: '/customer/dashboard',
    })
  }
  return expired
}
