// Painter Credit balances. The ledger (customer_credits) is the truth; a deposit being paid right now holds its credit on the job
// (quote_selections.credit_applied_cents) so the same credit cannot pay two deposits at once.

// deno-lint-ignore no-explicit-any
type Supabase = any

/** Everything issued minus everything used. */
export async function creditBalance(supabase: Supabase, customerId: string | null): Promise<number> {
  if (!customerId) return 0
  const { data } = await supabase.from('customer_credits').select('amount_cents').eq('customer_id', customerId)
  return (data ?? []).reduce((sum: number, r: { amount_cents: number }) => sum + (r.amount_cents ?? 0), 0)
}

/** The balance, less what other deposits waiting to be paid are already holding. */
export async function availableCredit(supabase: Supabase, customerId: string | null, excludeJobId?: string): Promise<number> {
  if (!customerId) return 0
  const balance = await creditBalance(supabase, customerId)
  let query = supabase
    .from('quote_selections')
    .select('id, credit_applied_cents')
    .eq('customer_id', customerId)
    .eq('status', 'painter_accepted')
    .neq('deposit_status', 'paid')
    .gt('credit_applied_cents', 0)
  if (excludeJobId) query = query.neq('id', excludeJobId)
  const { data: held } = await query
  const reserved = (held ?? []).reduce((sum: number, r: { credit_applied_cents: number }) => sum + (r.credit_applied_cents ?? 0), 0)
  return Math.max(0, balance - reserved)
}
