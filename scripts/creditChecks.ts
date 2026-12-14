// Checks for the money rules behind refunds and Painter Credit (supabase/functions/_shared/creditMath.ts).
//
//   npm run check:credits

import {
  MIN_CHARGE_CENTS, applyCreditToDeposit, rebookExpiry, resolutionAmounts,
} from '../supabase/functions/_shared/creditMath.ts';

let failures = 0;
let passed = 0;
function check(name: string, ok: boolean, detail = '') {
  if (ok) passed++;
  else { failures++; console.error(`FAIL: ${name}${detail ? ` (${detail})` : ''}`); }
}

// ---- the three choices on a deposit paid fully by card ----
const full = resolutionAmounts({ depositCents: 50000, cashCents: 50000, creditUsedCents: 0 });
check('refund is 90% of the deposit', full.refund.cardCents === 45000 && full.refund.available, JSON.stringify(full.refund));
check('painter credit is 110% of the deposit', full.credit.creditCents === 55000, String(full.credit.creditCents));
check('re-book keeps 100% of the deposit', full.rebook.creditCents === 50000, String(full.rebook.creditCents));
check('a card-paid deposit has no credit part to give back', full.refund.creditBackCents === 0);

// ---- cents are rounded, never fractional ----
const odd = resolutionAmounts({ depositCents: 12345, cashCents: 12345, creditUsedCents: 0 });
check('odd amounts round to whole cents', Number.isInteger(odd.refund.cardCents) && Number.isInteger(odd.credit.creditCents), JSON.stringify(odd));
check('90% of 123.45 is 111.11', odd.refund.cardCents === 11111, String(odd.refund.cardCents));
check('110% of 123.45 is 135.80 (135.795 rounds up)', odd.credit.creditCents === 13580, String(odd.credit.creditCents));

// ---- the owner can approve less than the whole deposit ----
const partial = resolutionAmounts({ depositCents: 50000, cashCents: 50000, creditUsedCents: 0 }, 20000);
check('approving $200 of a $500 deposit: refund $180, credit $220, re-book $200', partial.refund.cardCents === 18000 && partial.credit.creditCents === 22000 && partial.rebook.creditCents === 20000, JSON.stringify(partial));
const over = resolutionAmounts({ depositCents: 50000, cashCents: 50000, creditUsedCents: 0 }, 90000);
check('approving more than was paid is capped at the deposit', over.baseCents === 50000);
const zero = resolutionAmounts({ depositCents: 50000, cashCents: 50000, creditUsedCents: 0 }, -5);
check('a negative approval is treated as nothing, not as money', zero.baseCents === 0 && zero.refund.cardCents === 0 && zero.credit.creditCents === 0);

// ---- a deposit that was partly Painter Credit: credit comes back as credit, the card part is refunded at 90% ----
const mixed = resolutionAmounts({ depositCents: 50000, cashCents: 30000, creditUsedCents: 20000 });
check('mixed deposit: card part refunds 90% of $300', mixed.refund.cardCents === 27000, String(mixed.refund.cardCents));
check('mixed deposit: the $200 that was credit comes back as credit', mixed.refund.creditBackCents === 20000, String(mixed.refund.creditBackCents));
check('mixed deposit: the credit choice is still 110% of the whole deposit', mixed.credit.creditCents === 55000);
check('the refund can never exceed what went through the card', mixed.refund.cardCents <= 30000);
const allCredit = resolutionAmounts({ depositCents: 50000, cashCents: 0, creditUsedCents: 50000 });
check('a deposit paid wholly with credit has no cash refund to offer', !allCredit.refund.available && allCredit.refund.cardCents === 0);
check('...but still offers credit and re-book', allCredit.credit.creditCents === 55000 && allCredit.rebook.creditCents === 50000);

// ---- using credit on a new deposit ----
let c = applyCreditToDeposit(50000, 0);
check('no credit: the whole deposit is charged', c.creditCents === 0 && c.payCents === 50000);
c = applyCreditToDeposit(50000, 20000);
check('$200 credit on a $500 deposit charges $300', c.creditCents === 20000 && c.payCents === 30000, JSON.stringify(c));
c = applyCreditToDeposit(50000, 55000);
check('credit larger than the deposit covers all of it (no card charge), the rest stays', c.creditCents === 50000 && c.payCents === 0, JSON.stringify(c));
c = applyCreditToDeposit(50000, 50000);
check('credit exactly equal to the deposit covers it', c.creditCents === 50000 && c.payCents === 0);
c = applyCreditToDeposit(50000, 49990);
check('a few cents left on the card is raised to the minimum charge', c.payCents === MIN_CHARGE_CENTS && c.creditCents === 50000 - MIN_CHARGE_CENTS, JSON.stringify(c));
check('credit plus charge always equals the deposit', [0, 1, 49, 50, 51, 20000, 49950, 49951, 49999, 50000, 50001, 99999].every((a) => { const r = applyCreditToDeposit(50000, a); return r.creditCents + r.payCents === 50000 && r.creditCents <= a && (r.payCents === 0 || r.payCents >= MIN_CHARGE_CENTS); }));
c = applyCreditToDeposit(0, 5000);
check('nothing to pay, nothing used', c.creditCents === 0 && c.payCents === 0);

// ---- the re-book window is three calendar months ----
const d = rebookExpiry(new Date('2026-12-14T10:00:00Z'));
check('three months from 14 December is 14 March', d.toISOString().slice(0, 10) === '2027-03-14', d.toISOString());
const eom = rebookExpiry(new Date('2026-11-30T10:00:00Z'));
check('three months from 30 November is the end of February, not March', eom.toISOString().slice(0, 10) === '2027-02-28', eom.toISOString());
const may = rebookExpiry(new Date('2026-05-31T10:00:00Z'));
check('three months from 31 May is 31 August', may.toISOString().slice(0, 10) === '2026-08-31', may.toISOString());

console.log(failures === 0 ? `\nall ${passed} credit checks passed` : `\n${failures} credit check(s) FAILED (${passed} passed)`);
process.exit(failures === 0 ? 0 : 1);
