// supabase/functions/refund-options/index.ts
//
// Supabase Edge Function: the customer chooses what to do with their deposit, after the owner has offered a refund
//
// POST { token }                       -> the offer, for the options page (amounts for each choice, how long it is good for)
// POST { token, choice }               -> carries out ONE of: 'refund' (90% to the card), 'credit' (110% Painter Credit), 'rebook' (same job,
//                                         same price, 100% of the deposit kept as credit, a new list of painters, the first painter left out)
//
// `token` is the request's own offer_token, sent only in the offer email. The choice can be made once: see carryOutChoice (_shared/refundActions.ts).
//
// Deploy:
//   supabase functions deploy refund-options --no-verify-jwt

import { serve } from 'https://deno.land/std@0.168.0/http/server.ts'
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2.38.4'
import { carryOutChoice, offerFor, type Choice } from '../_shared/refundActions.ts'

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

    const { token, choice } = await req.json() as { token?: string; choice?: string }
    if (!token) return json({ error: 'This link is not valid.' }, 400)

    const supabase = createClient(supabaseUrl, serviceRoleKey, { auth: { autoRefreshToken: false, persistSession: false } })
    const { data: request } = await supabase.from('refund_requests').select('*').eq('offer_token', token).maybeSingle()
    if (!request) return json({ error: 'This link is not valid.' }, 404)

    const answered = ['refunded', 'credited', 'rebooked'].includes(request.status)
    if (request.status === 'requested') return json({ error: 'This request is still being looked at.', code: 'not_offered' }, 409)
    if (request.status === 'declined') return json({ error: 'This request was not approved.', code: 'declined' }, 409)
    const expired = !!request.expires_at && new Date(request.expires_at).getTime() < Date.now()

    const { data: job } = await supabase.from('quote_selections').select('accepted_by, customer_name').eq('id', request.job_id).maybeSingle()
    const { data: painter } = job?.accepted_by ? await supabase.from('painters').select('company_name').eq('id', job.accepted_by).maybeSingle() : { data: null }
    const amounts = offerFor(request)

    if (!choice) {
      return json({
        status: request.status, answered, expired,
        companyName: painter?.company_name ?? null,
        expiresAt: request.expires_at,
        ownerMessage: request.owner_message,
        approvedCents: amounts.baseCents,
        accountOptions: !!request.customer_id,
        refund: amounts.refund, credit: amounts.credit, rebook: amounts.rebook,
      })
    }

    if (answered || request.status === 'processing') return json({ error: 'This offer has already been answered.', code: 'already_answered' }, 409)
    if (expired) return json({ error: 'This offer has expired.', code: 'expired' }, 410)
    if (!['refund', 'credit', 'rebook'].includes(choice)) return json({ error: 'Unknown choice.' }, 400)
    if (choice !== 'refund' && !request.customer_id) return json({ error: 'Painter Credit and re-booking need an account. Please choose the refund.' }, 400)

    const result = await carryOutChoice(supabase, { supabaseUrl, serviceRoleKey }, request, choice as Choice)
    if (!result.ok) return json({ error: result.error, code: result.code }, result.code === 'already_answered' ? 409 : 400)
    return json({ success: true, choice, ...result.summary })
  } catch (error) {
    console.error('Error in refund-options:', error)
    return json({ error: 'Something went wrong. Please try again.' }, 500)
  }
})
