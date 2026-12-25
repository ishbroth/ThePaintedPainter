// supabase/functions/confirm-customer-account/index.ts
//
// Supabase Edge Function: a customer confirms the account they asked for when claiming a price. This is the moment the account exists.
//
// POST { token }     from the link in the confirmation email (/confirm-account)
// POST { jobToken, email?, password? }  from the booking page (/confirm-job), reached by the link emailed to them when their painter sent dates.
//     They may change either there; a blank password keeps the one they chose.
// Either way they are holding a link that was only sent to their address, so that address is confirmed. A different address typed on the
// booking page is not: it is sent its own link, and the account is created when that is used. POST on purpose: mail scanners open links, and
// only the button on the page creates the account.
//
// Deploy:
//   supabase functions deploy confirm-customer-account --no-verify-jwt

import { serve } from 'https://deno.land/std@0.168.0/http/server.ts'
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2.38.4'
import { sha256Hex } from '../_shared/hash.ts'
import bcrypt from 'https://esm.sh/bcryptjs@2.4.3'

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
    const supabase = createClient(supabaseUrl, serviceRoleKey, { auth: { autoRefreshToken: false, persistSession: false } })

    const { token, jobToken, email, password } = await req.json() as { token?: string; jobToken?: string; email?: string; password?: string }
    const used = () => json({ error: 'This link is invalid or has already been used. If you already confirmed, just sign in.' }, 404)

    const columns = 'id, job_id, email, password_hash, display_name, phone'
    let request: { id: string; job_id: string; email: string; password_hash: string; display_name: string | null; phone: string | null } | null = null
    if (token) {
      if (!/^[0-9a-f]{64}$/.test(token)) return used()
      request = (await supabase.from('customer_signup_requests').select(columns).eq('token_hash', await sha256Hex(token)).maybeSingle()).data
    } else if (jobToken) {
      const { data: job } = await supabase.from('quote_selections').select('id, customer_email').eq('customer_confirm_token', jobToken).maybeSingle()
      // the request made for this very job, never a later one someone else could have made with the same address
      if (job) request = (await supabase.from('customer_signup_requests').select(columns).eq('job_id', job.id).maybeSingle()).data
      if (!request) return used()

      const newEmail = String(email || request.email).trim().toLowerCase()
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(newEmail)) return json({ error: 'Please enter a valid email address.' }, 400)
      if (password && (password.length < 6 || password.length > 72)) return json({ error: 'Your password needs to be 6 to 72 characters.' }, 400)
      if (password) request.password_hash = bcrypt.hashSync(password, 10)
      request.email = newEmail

      // an address other than the one this page's link was sent to has to be proven first
      if (newEmail !== String(job!.customer_email).trim().toLowerCase()) {
        const fresh = Array.from(crypto.getRandomValues(new Uint8Array(32))).map((b) => b.toString(16).padStart(2, '0')).join('')
        const { error: saveError } = await supabase.from('customer_signup_requests')
          .update({ email: newEmail, password_hash: request.password_hash, token_hash: await sha256Hex(fresh) }).eq('id', request.id)
        if (saveError) throw saveError
        const res = await fetch(`${supabaseUrl}/functions/v1/send-email`, {
          method: 'POST',
          headers: { Authorization: `Bearer ${serviceRoleKey}`, 'Content-Type': 'application/json' },
          body: JSON.stringify({
            to: newEmail,
            type: 'customer_account_confirm',
            data: { customerName: String(request.display_name ?? '').trim().split(/\s+/)[0], confirmUrl: `${Deno.env.get('FRONTEND_URL') ?? 'https://thepaintedpainter.com'}/confirm-account?token=${fresh}` },
          }),
        })
        if (!res.ok) return json({ error: 'We couldn\'t email that address. Please check it and try again.' }, 502)
        return json({ success: true, sentTo: newEmail })
      }
    }
    if (!request) return used()

    const { data: exists } = await supabase.rpc('auth_email_exists', { p_email: request.email })
    // the job follows the confirmed address (it differs if they changed it on the booking page)
    const { error: moveError } = await supabase.from('quote_selections').update({ customer_email: request.email }).eq('id', request.job_id)
    if (moveError) throw moveError
    if (!exists) {
      // a never-confirmed sign-up for this address must not block it
      await supabase.rpc('drop_unconfirmed_auth_user', { p_email: request.email })
      // raw admin API call so the bcrypt hash can be passed directly
      const res = await fetch(`${supabaseUrl}/auth/v1/admin/users`, {
        method: 'POST',
        headers: { Authorization: `Bearer ${serviceRoleKey}`, apikey: serviceRoleKey, 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: request.email,
          password_hash: request.password_hash,
          email_confirm: true,
          user_metadata: { role: 'customer', display_name: request.display_name },
        }),
      })
      const created = await res.json()
      if (!res.ok || !created?.id) {
        console.error('customer account creation failed:', created)
        return json({ error: 'We couldn\'t create your account. Please try again in a moment.' }, 500)
      }
      if (request.phone) await supabase.from('profiles').update({ phone: request.phone }).eq('id', created.id)
      // their earlier requests with this address now belong to the account (ilike with the wildcards escaped: exact, ignoring case)
      const { error: linkError } = await supabase.from('quote_selections').update({ customer_id: created.id })
        .ilike('customer_email', request.email.replace(/[\\%_]/g, '\\$&')).is('customer_id', null)
      if (linkError) console.error('linking jobs to the new account failed:', linkError)
    }
    await supabase.from('customer_signup_requests').delete().eq('email', request.email)
    await supabase.from('customer_signup_requests').delete().eq('job_id', request.job_id)
    return json({ success: true, email: request.email, alreadyHadAccount: !!exists })
  } catch (error) {
    console.error('confirm-customer-account failed:', error)
    return json({ error: 'Something went wrong. Please try again.' }, 500)
  }
})
