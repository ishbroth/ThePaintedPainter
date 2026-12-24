// supabase/functions/request-job-files/index.ts
//
// Supabase Edge Function: a painter asks for a job's breakdown, the customer's chat and the contract preview as email attachments.
//
// The offer and the outreach invitation carry a "email them to me as attachments" link to /painter/job-files in the app, which POSTs here
// when the painter presses the button (a link that sent mail on open would be set off by mail scanners).
//
// POST { token, painterId }  (from a network painter's offer)  or  { invite }  (from an invitation)
// The files only ever go to the address already on file for that painter or invitation, never to one the caller supplies.
//
// Deploy:
//   supabase functions deploy request-job-files --no-verify-jwt

import { serve } from 'https://deno.land/std@0.168.0/http/server.ts'
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2.38.4'
import { describeTiming } from '../_shared/offers.ts'
import { cleanScope } from '../_shared/scopeSummary.ts'
import { scrubAll } from '../_shared/contactScrub.ts'
import { conversationNote } from '../_shared/conversationLog.ts'
import { placeNameForZip } from '../_shared/placeName.ts'

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
}

function json(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), { status, headers: { ...corsHeaders, 'Content-Type': 'application/json' } })
}

const JOB_COLUMNS = 'id, status, claim_token, selection_type, selected_painter_id, notified_painters, accepted_by, customer_name, customer_city, quote_zip, painter_payout_amount, guaranteed_price, estimated_days, customer_preferred_date, customer_start_date, customer_end_date, dates_flexible, timeline, project_summary'
/** A job nobody has yet. */
const OPEN = ['offer_sent', 'searching_painter', 'needs_new_painter']
const UUID = /^[0-9a-f-]{20,40}$/i

serve(async (req: Request) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: corsHeaders })
  if (req.method !== 'POST') return json({ error: 'Method not allowed' }, 405)

  try {
    const supabaseUrl = Deno.env.get('SUPABASE_URL')
    const serviceRoleKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')
    if (!supabaseUrl || !serviceRoleKey) return json({ error: 'Server is not configured' }, 500)
    const supabase = createClient(supabaseUrl, serviceRoleKey, { auth: { autoRefreshToken: false, persistSession: false } })

    const { token, painterId, invite } = await req.json() as { token?: string; painterId?: string; invite?: string }
    const badLink = () => json({ error: 'This link is not valid. Please use the link from your email.' }, 404)

    // deno-lint-ignore no-explicit-any
    let job: any
    let to: string
    let companyName: string
    if (invite) {
      if (!UUID.test(invite)) return badLink()
      const { data: lead } = await supabase.from('outreach_leads').select('job_id, email, company_name').eq('invite_token', invite).maybeSingle()
      if (!lead) return badLink()
      job = (await supabase.from('quote_selections').select(JOB_COLUMNS).eq('id', lead.job_id).maybeSingle()).data
      to = lead.email
      companyName = lead.company_name
    } else {
      if (!token || !painterId || !UUID.test(painterId)) return badLink()
      job = (await supabase.from('quote_selections').select(JOB_COLUMNS).eq('claim_token', token).maybeSingle()).data
      const eligible = job && (job.selection_type === 'specific_painter' ? job.selected_painter_id === painterId : (job.notified_painters ?? []).includes(painterId))
      if (!eligible) return badLink()
      const { data: painter } = await supabase.from('painters').select('email, company_name').eq('id', painterId).maybeSingle()
      if (!painter?.email) return badLink()
      to = painter.email
      companyName = painter.company_name
    }
    if (!job) return badLink()
    if (!OPEN.includes(job.status) && !(painterId && job.accepted_by === painterId)) return json({ error: 'This job is no longer open.' }, 409)

    const summary = (job.project_summary ?? {}) as { qa?: unknown[]; conversation?: string[]; breakdown?: unknown[] }
    const res = await fetch(`${supabaseUrl}/functions/v1/send-email`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${serviceRoleKey}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        to,
        type: 'job_documents',
        data: {
          companyName,
          customerFirstName: String(job.customer_name ?? '').trim().split(/\s+/)[0],
          zipCode: job.quote_zip,
          placeName: await placeNameForZip(job.quote_zip, job.customer_city ?? null),
          payoutAmount: job.painter_payout_amount,
          guaranteedPrice: job.guaranteed_price,
          estimatedDays: job.estimated_days,
          datesText: describeTiming(job),
          qa: cleanScope(summary.qa, summary),
          conversation: scrubAll(summary.conversation ?? []),
          conversationNote: conversationNote(summary.conversation ?? []),
          breakdown: summary.breakdown ?? [],
        },
      }),
    })
    if (!res.ok) return json({ error: 'We could not send the email. Please try again.' }, 502)
    return json({ success: true })
  } catch (error) {
    console.error('request-job-files failed:', error)
    return json({ error: 'Something went wrong. Please try again.' }, 500)
  }
})
