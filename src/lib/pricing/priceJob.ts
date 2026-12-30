// The price itself: everything that turns the recorded job into a number. The chat and the results page use it, and so does the
// server (scripts/serverPricing.ts, bundled into supabase/functions/_shared/priceEngine.js), which never takes a price from the browser.
// After changing anything that affects a price, run `npm run sync:pricing` and redeploy painter-results and submit-quote-claim.

import type { EstimatorContext, EstimateBreakdown } from '../types';
import { calculateEstimate } from '../estimateEngine';
import { defaultAssumptions, applyAssumptions, type Assumption } from '../chatEstimator/defaultAssumptions';
import { matchSituations, stackedMultiplier, stackedAddend, type MatchedSituation } from './situations';

/**
 * A last check before pricing, for internal contradictions a single derivation rule can't see because each only looks
 * at the one message it is reading. The conversation can drift off onto a side topic (a fence, a detail) long enough
 * that a rule meant for "this is ALL they want" fires after the main job was already established, quietly erasing it
 * from the price. This catches the clearest case of that: an exterior job with the house's own size, siding or story
 * count already given can never actually be "no house body" — if it somehow got marked that way, undo it.
 */
function reconcileContradictions(ctx: EstimatorContext): EstimatorContext {
  if (ctx.exteriorBody === 'no' && !ctx.exteriorPartsOnly && (ctx.squareFeet != null || ctx.sidingType !== '' || ctx.stories != null)) {
    return { ...ctx, exteriorBody: 'yes' };
  }
  return ctx;
}

export interface PricedJob {
  estimate: EstimateBreakdown;
  /** The context the price was built from, with the automatic assumptions applied. */
  ctx: EstimatorContext;
  assumptions: Assumption[];
  matched: MatchedSituation[];
  loyaltyFactor: number;
}

export function priceJob(input: EstimatorContext, transcript: string, loyaltyDiscountPercent: number = 0): PricedJob {
  const reconciled = reconcileContradictions(input);
  const assumptions = defaultAssumptions(reconciled);
  const ctx = applyAssumptions(reconciled, assumptions);

  const matched = matchSituations(transcript, ctx);
  const situationMultiplier = stackedMultiplier(matched);
  const situationAddend = stackedAddend(matched);
  const loyaltyFactor = loyaltyDiscountPercent > 0 ? 1 - loyaltyDiscountPercent / 100 : 1;

  const base = calculateEstimate(ctx);
  const adjust = (n: number) => Math.round(n * situationMultiplier * loyaltyFactor + situationAddend);

  const estimate: EstimateBreakdown = {
    ...base,
    total: adjust(base.total),
    lowRange: adjust(base.lowRange),
    highRange: adjust(base.highRange),
    multipliers: [
      ...base.multipliers,
      ...matched.map((m) => ({
        label: `Situation: ${m.situation.title}`,
        factor: m.situation.adjust.multiplier ?? 1,
      })),
      ...(loyaltyDiscountPercent > 0 ? [{ label: 'Loyalty Discount', factor: loyaltyFactor }] : []),
    ],
  };
  return { estimate, ctx, assumptions, matched, loyaltyFactor };
}
