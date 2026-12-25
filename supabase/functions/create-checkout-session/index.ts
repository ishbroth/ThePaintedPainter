// supabase/functions/create-checkout-session/index.ts
//
// Supabase Edge Function: start the Stripe Checkout for a job's deposit
//
// POST { confirmToken, embedded? }
//   embedded: true  -> Stripe's embedded checkout, drawn inside the app's own slide-up sheet. Answers { clientSecret, publishableKey }.
//                      It needs the secret STRIPE_PUBLISHABLE_KEY; without it the answer is the hosted page (below), so nothing breaks.
//   otherwise       -> Stripe's hosted checkout page. Answers { url }.
//
// The browser used to send the amount, and this accepted any amount for any job,
// so a customer could pay $1 and still confirm the job. Now the browser sends only
// the customer's confirm token; everything else is decided here from the database:
//   * the job must be waiting on its deposit (painter accepted, dates agreed,
//     not yet paid);
//   * the amount is the job's stored deposit (10% of the guaranteed price);
//   * the return URLs are built from our own site address.
// The webhook then re-checks the amount actually paid before confirming anything.
//
// Required secrets: STRIPE_SECRET_KEY. Optional: FRONTEND_URL, STRIPE_PUBLISHABLE_KEY (turns on the in-app sheet).
//
// Deploy:
//   supabase functions deploy create-checkout-session --no-verify-jwt

import { serve } from 'https://deno.land/std@0.168.0/http/server.ts'
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2.38.4'
import Stripe from 'https://esm.sh/stripe@13.10.0?target=deno'
import { expireStaleJobs } from '../_shared/expiry.ts'
import { contractGate } from '../_shared/contractStore.ts'
import { needsAccount } from '../_shared/customerAccount.ts'
import { skipsPayment } from '../_shared/depositBypass.ts'
import { confirmDepositPaid } from '../_shared/depositPaid.ts'
import { availableCredit } from '../_shared/credits.ts'
import { applyCreditToDeposit } from '../_shared/creditMath.ts'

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
    const stripeSecretKey = Deno.env.get('STRIPE_SECRET_KEY')
    const supabaseUrl = Deno.env.get('SUPABASE_URL')
    const serviceRoleKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')
    if (!stripeSecretKey || !supabaseUrl || !serviceRoleKey) throw new Error('Server is not configured')
    const frontendUrl = Deno.env.get('FRONTEND_URL') ?? 'https://thepaintedpainter.com'

    const { confirmToken, embedded } = await req.json() as { confirmToken?: string; embedded?: boolean }
    if (!confirmToken) return json({ error: 'Missing confirmToken' }, 400)

    const supabase = createClient(supabaseUrl, serviceRoleKey, { auth: { autoRefreshToken: false, persistSession: false } })
    const { data: job } = await supabase
      .from('quote_selections')
      .select('id, status, date_state, deposit_status, deposit_amount, scheduled_date, accepted_by, customer_email, customer_account_required')
      .eq('customer_confirm_token', confirmToken)
      .maybeSingle()

    if (!job) return json({ error: 'This link is invalid.' }, 404)
    if (job.status === 'painter_accepted') {
      await expireStaleJobs(supabase, { supabaseUrl, serviceRoleKey }, { jobId: job.id }).catch((e) => console.error('expiry failed:', e))
      const { data: now } = await supabase.from('quote_selections').select('status').eq('id', job.id).maybeSingle()
      if (now) job.status = now.status
    }
    if (job.status === 'expired') return json({ error: 'This booking expired because the agreed start date passed before the deposit was paid.' }, 410)
    if (job.deposit_status === 'paid' || job.status === 'confirmed') return json({ error: 'This deposit has already been paid.' }, 409)
    if (job.status !== 'painter_accepted' || !job.accepted_by) return json({ error: 'This job isn\'t ready for a deposit.' }, 409)
    if (job.date_state !== 'agreed' || !job.scheduled_date) return json({ error: 'Confirm your dates before paying the deposit.' }, 409)

    const gate = await contractGate(supabase, job.id)
    if (!gate.ok) return json({ error: gate.reason, code: 'contract_required' }, 409)

    if (await needsAccount(supabase, job)) return json({ error: 'Please confirm your account before paying the deposit.', code: 'account_required' }, 409)

    const depositCents = Math.round(Number(job.deposit_amount) * 100)
    if (!Number.isFinite(depositCents) || depositCents < 50) return json({ error: 'This job has no valid deposit amount.' }, 409)

    const { data: owner } = await supabase.from('quote_selections').select('customer_id').eq('id', job.id).maybeSingle()

    // Painter Credit (from an earlier refund) is used first; the card is charged only for what is left. The credit is held on the job
    // now, so it cannot pay another deposit at the same time, and is only spent once the payment really goes through (confirmDepositPaid).
    const credit = applyCreditToDeposit(depositCents, await availableCredit(supabase, owner?.customer_id ?? null, job.id))
    await supabase.from('quote_selections').update({ credit_applied_cents: credit.creditCents }).eq('id', job.id)

    // Credit covers the whole deposit: no card, no Stripe. The one test account also skips Stripe: its deposit is marked paid right here,
    // the same way the webhook does it, with whatever credit it has applied first (so credit can be tried on that account).
    if (credit.payCents === 0 || await skipsPayment(supabase, owner?.customer_id ?? null)) {
      await confirmDepositPaid(job.id, null, supabase)
      return json({ paid: true })
    }

    const { data: painter } = await supabase.from('painters').select('company_name').eq('id', job.accepted_by).maybeSingle()

    const stripe = new Stripe(stripeSecretKey, { apiVersion: '2023-10-16', httpClient: Stripe.createFetchHttpClient() })
    const publishableKey = Deno.env.get('STRIPE_PUBLISHABLE_KEY') ?? ''
    const useEmbedded = embedded === true && publishableKey.startsWith('pk_')
    const base = {
      mode: 'payment',
      payment_method_types: ['card'],
      line_items: [
        {
          price_data: {
            currency: 'usd',
            product_data: {
              name: `10% deposit for painting project with ${painter?.company_name ?? 'your painter'}`,
              description: credit.creditCents > 0
                ? `Project ID: ${job.id}. After $${(credit.creditCents / 100).toFixed(2)} of Painter Credit.`
                : `Project ID: ${job.id}`,
            },
            unit_amount: credit.payCents,
          },
          quantity: 1,
        },
      ],
      metadata: { projectId: job.id, kind: 'quote_selection', depositCents: String(depositCents), creditCents: String(credit.creditCents) },
    }
    // hosted: Stripe's own page, which sends the customer back to the booking page afterwards.
    // embedded: the form is drawn inside the app; when the card is accepted the page itself carries on (no redirect unless the bank asks for one).
    if (useEmbedded) {
      // Link is Stripe's saved-card autofill: someone who has paid through Stripe before verifies with a code and their card fills in.
      // It is offered when it is switched on for the Stripe account; if Stripe refuses it, the form still comes up with the card alone.
      for (const methods of [['card', 'link'], ['card']]) {
        try {
          const embeddedSession = await stripe.checkout.sessions.create({
            ...base,
            payment_method_types: methods,
            ui_mode: 'embedded',
            return_url: `${frontendUrl}/confirm-job?token=${confirmToken}&payment=success`,
            redirect_on_completion: 'if_required',
          } as unknown as Stripe.Checkout.SessionCreateParams)
          if (embeddedSession.client_secret) return json({ clientSecret: embeddedSession.client_secret, publishableKey })
        } catch (embeddedError) {
          // never let the new sheet stop a payment: the next try, and finally Stripe's own page, is the safety net
          console.error(`Embedded checkout (${methods.join('+')}) could not start:`, embeddedError)
        }
      }
    }
    const session = await stripe.checkout.sessions.create({
      ...base,
      success_url: `${frontendUrl}/confirm-job?token=${confirmToken}&payment=success`,
      cancel_url: `${frontendUrl}/confirm-job?token=${confirmToken}&payment=cancelled`,
    } as unknown as Stripe.Checkout.SessionCreateParams)

    return json({ url: session.url })
  } catch (error) {
    console.error('Error creating checkout session:', error)
    return json({ error: 'Could not start checkout. Please try again.' }, 500)
  }
})
