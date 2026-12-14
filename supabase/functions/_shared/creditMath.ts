// The money rules for deposit refunds and Painter Credit. Pure arithmetic, no database or network, so it is easy to test
// (`npm run check:credits`) and the same numbers can be quoted at checkout, in emails and on the options page.
//
//   * Cash refund: 90% of what was paid by card (Stripe keeps its processing fee on refunds).
//   * Painter Credit: 110% of the deposit, to be used on the deposit of a later job.
//   * Re-book: the deposit stays with the customer as 100% credit, and the same job goes out to new painters for 3 months.
//
// A deposit can have been paid partly with credit from an earlier refund. Credit cannot become cash, so the credit part of a deposit always
// comes back as credit at its full value, and the percentages above apply to the part that went through the card.

export const REFUND_PERCENT = 90
export const CREDIT_PERCENT = 110
export const REBOOK_PERCENT = 100
export const REBOOK_MONTHS = 3
/** Stripe will not charge less than this, so a deposit is never reduced below it by credit (unless credit covers all of it). */
export const MIN_CHARGE_CENTS = 50

export interface DepositPaid {
  /** The whole deposit, in cents. */
  depositCents: number
  /** The part that went through the card. */
  cashCents: number
  /** The part that was Painter Credit. */
  creditUsedCents: number
}

export interface Resolution {
  /** What the owner approved (the whole deposit unless he lowered it). */
  baseCents: number
  /** Cash back to the card, plus the credit part of the deposit returned as credit. Not offered when nothing went through the card. */
  refund: { available: boolean; cardCents: number; creditBackCents: number }
  credit: { creditCents: number }
  rebook: { creditCents: number }
}

const pct = (cents: number, percent: number): number => Math.round((cents * percent) / 100)

/** What credit does to a deposit that is about to be paid: how much credit is used and what is left to charge the card. */
export function applyCreditToDeposit(depositCents: number, availableCents: number): { creditCents: number; payCents: number } {
  const deposit = Math.max(0, Math.round(depositCents))
  const available = Math.max(0, Math.round(availableCents))
  if (deposit === 0 || available === 0) return { creditCents: 0, payCents: deposit }
  if (available >= deposit) return { creditCents: deposit, payCents: 0 } // credit covers it all: no card needed
  let credit = available
  // the card cannot be charged a few cents: keep enough on the card to be a real charge
  if (deposit - credit < MIN_CHARGE_CENTS) credit = Math.max(0, deposit - MIN_CHARGE_CENTS)
  return { creditCents: credit, payCents: deposit - credit }
}

/** The three choices a customer is offered, from what they paid and what the owner approved. */
export function resolutionAmounts(paid: DepositPaid, approvedCents?: number | null): Resolution {
  const deposit = Math.max(0, Math.round(paid.depositCents))
  const base = Math.min(deposit, Math.max(0, Math.round(approvedCents ?? deposit)))
  const cashShare = deposit > 0 ? Math.min(base, Math.round((base * Math.max(0, paid.cashCents)) / deposit)) : 0
  const creditShare = base - cashShare
  const cardCents = pct(cashShare, REFUND_PERCENT)
  return {
    baseCents: base,
    refund: { available: cardCents > 0, cardCents, creditBackCents: creditShare },
    credit: { creditCents: pct(base, CREDIT_PERCENT) },
    rebook: { creditCents: pct(base, REBOOK_PERCENT) },
  }
}

/** Three calendar months on: how long a re-booked job keeps its price. */
export function rebookExpiry(from: Date = new Date()): Date {
  const d = new Date(from.getTime())
  const day = d.getUTCDate()
  d.setUTCMonth(d.getUTCMonth() + REBOOK_MONTHS)
  // 31 May + 3 months must not roll into September: clamp to the end of the shorter month
  if (d.getUTCDate() !== day) d.setUTCDate(0)
  return d
}

export const centsToDollars = (cents: number): number => Math.round(cents) / 100
export const dollarsToCents = (dollars: number): number => Math.round(Number(dollars) * 100)
