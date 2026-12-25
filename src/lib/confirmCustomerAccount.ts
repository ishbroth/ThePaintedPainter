import { supabaseAnonKey, supabaseUrl } from './supabase';

/**
 * Creates the account a customer asked for when claiming a price. `error` says what went wrong; `sentTo` is set when they typed a different
 * email, which gets its own confirmation link before the account is created.
 */
export async function confirmCustomerAccount(body: { token?: string | null; jobToken?: string | null; email?: string; password?: string }): Promise<{ error?: string; sentTo?: string }> {
  const failed = 'Could not confirm your account. Please try again.';
  try {
    const res = await fetch(`${supabaseUrl}/functions/v1/confirm-customer-account`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', apikey: supabaseAnonKey, Authorization: `Bearer ${supabaseAnonKey}` },
      body: JSON.stringify(body),
    });
    const json = await res.json().catch(() => null);
    return res.ok ? { sentTo: json?.sentTo } : { error: json?.error || failed };
  } catch {
    return { error: failed };
  }
}
