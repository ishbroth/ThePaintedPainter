// Why a customer walks away from a job before paying the deposit. The browser shows the same list (src/lib/cancelReasons.ts); keep them identical.

export const CANCEL_REASONS: Record<string, string> = {
  found_another: 'Found another painter or company',
  price: 'The price is more than I can spend right now',
  dates: 'The dates no longer work for me',
  changed_mind: 'I changed my mind or decided to wait',
  scope_changed: 'The job or scope changed',
  other: 'Something else',
}

export function cleanCancelReason(input: unknown): string | null {
  return typeof input === 'string' && input in CANCEL_REASONS ? input : null
}

export function cleanRemarks(input: unknown): string | null {
  if (typeof input !== 'string') return null
  const text = input.replace(/\s+/g, ' ').trim().slice(0, 600)
  return text || null
}
