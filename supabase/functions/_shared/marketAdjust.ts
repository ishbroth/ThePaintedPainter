// A painter's pricing answers (the scenario questions at sign-up) are given for THEIR market. A location in a different market gets the same answers
// scaled by how much more or less painting costs there, using the same regional price levels the estimator uses.

import { getRegionalMultiplier } from './marketMultipliers.ts'

/** The columns on `painters` that hold the scenario answers. */
export const PRICE_COLUMNS = [
  'price_1br_full', 'price_3br_walls', 'price_3br_trim_doors', 'price_3br_ceilings', 'price_5br_full', 'price_5br_cabinets',
  'price_1500_exterior', 'price_25_french_windows',
]

/** How much to scale answers given in `fromZip`'s market for use in `toZip`'s market (1 when either has no market data). */
export function marketRatio(fromZip: string | null | undefined, toZip: string | null | undefined): number {
  const from = String(fromZip ?? '').slice(0, 5)
  const to = String(toZip ?? '').slice(0, 5)
  if (!/^\d{5}$/.test(from) || !/^\d{5}$/.test(to)) return 1
  const a = getRegionalMultiplier(from).multiplier
  const b = getRegionalMultiplier(to).multiplier
  return a > 0 && b > 0 ? b / a : 1
}

/** The scenario answers of `source` re-expressed for a location at `toZip`. Answers that are empty stay empty; results are rounded to whole dollars. */
export function adjustedAnswers(source: Record<string, unknown>, toZip: string): Record<string, number | null> {
  const ratio = marketRatio(source.zip_code as string, toZip)
  const out: Record<string, number | null> = {}
  for (const column of PRICE_COLUMNS) {
    const value = Number(source[column])
    out[column] = Number.isFinite(value) && value > 0 ? Math.round(value * ratio) : null
  }
  return out
}
