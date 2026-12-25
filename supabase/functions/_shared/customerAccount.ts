// Whether a job's customer still has to confirm their account before paying (they chose a password when they claimed the price).

// deno-lint-ignore no-explicit-any
type Supabase = any

export async function needsAccount(supabase: Supabase, job: { customer_account_required?: boolean | null; customer_email?: string | null }): Promise<boolean> {
  if (!job.customer_account_required || !job.customer_email) return false
  const { data: exists, error } = await supabase.rpc('auth_email_exists', { p_email: job.customer_email.trim() })
  if (error) throw error
  return !exists
}
