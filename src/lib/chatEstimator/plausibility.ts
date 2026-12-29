// ============================================================================
// Hard limits on what can be priced online
// ============================================================================
// No AI involved, so this holds even when the review can't be reached or is rate limited. The limits are far above any ordinary job: past
// them it is a typo, a prank, or a job that needs a person to look at it. Painters must never be sent one.
// ============================================================================

import type { EstimatorContext } from '../types';

/** What is too big to be real, in the customer's words, or null. */
export function implausible(ctx: EstimatorContext): string | null {
  const business = ctx.propertyType === 'commercial' || ctx.propertyType === 'multi_unit';
  const limits: [number | null | undefined, number, string][] = [
    [ctx.squareFeet, business ? 50000 : 20000, 'square feet'],
    [ctx.bedroomCount, business ? 200 : 12, 'bedrooms'],
    [ctx.bathroomCount, business ? 200 : 12, 'bathrooms'],
    [ctx.doorCount, business ? 500 : 80, 'doors'],
    [ctx.windowCount, business ? 500 : 100, 'windows'],
    [ctx.exteriorWindowCount, business ? 500 : 100, 'outside windows'],
    [ctx.closetCount, business ? 200 : 30, 'closets'],
    [ctx.cabinetDoorCount, business ? 500 : 150, 'cabinet doors and drawers'],
    [ctx.chairCount, business ? 500 : 60, 'chairs'],
    [ctx.fenceLinearFeet, 3000, 'feet of fence'],
    [ctx.deckSqft, 5000, 'square feet of deck'],
  ];
  const over = limits.find(([value, max]) => typeof value === 'number' && value > max);
  if (over) return `${over[0]!.toLocaleString('en-US')} ${over[2]}`;
  // a home can't hold that many bedrooms in that little space
  if (!business && ctx.squareFeet && ctx.bedroomCount && ctx.bedroomCount * 70 > ctx.squareFeet) {
    return `${ctx.bedroomCount} bedrooms in ${ctx.squareFeet.toLocaleString('en-US')} square feet`;
  }
  return null;
}
