// The painters shown to a customer for a project, ranked, priced, and signed.
//
// Shared by painter-results (the results page) and the decline fallback (the
// "next best 3" email), so both always agree on who qualifies and in what order.
//
// Everything sensitive stays here: a painter's pricing answers, email, phone and
// license/policy numbers never leave the server. See painter-results for the
// full description of the hotel-style card this feeds.

import { getZipCoords, milesBetweenZips } from './geo.ts'
import { estimatePainterPrice } from './painterPricing.ts'
import { cleanExternalReviews, type ExternalReview } from './externalReviews.ts'
import { evaluateAvailability, overbookTier, todayIso, type CustomerTiming } from './availability.ts'
import { estimateDayRange } from './duration.ts'
import { signPrice, type PriceLock } from './priceToken.ts'

// deno-lint-ignore no-explicit-any
type Supabase = any

export const SERVICE_RADIUS_MILES = 50
const MAX_PHOTOS_PER_CARD = 8
/** Cheapest nearby painter is shown at baseline*(1-this), priciest at baseline*(1+this); the rest spread evenly between. */
export const MAX_PRICE_SPREAD = 0.07
/** How long a displayed price can be claimed (the "price locked" countdown, now enforced server-side). */
export const DEFAULT_HOLD_MS = 45 * 60 * 1000

export interface RankedPainter {
  id: string
  companyName: string
  city: string
  state: string
  distanceMiles: number
  price: number
  /** Signed proof this price came from us — required to claim it. */
  priceToken: string
  rating: { average: number | null; count: number }
  external: ExternalReview[]
  photos: string[]
  reasons: string[]
  /** Set when the painter is booked until later than today (only shown for flexible customers / dates that fit). */
  availableFrom: string | null
  /** The customer chose "Work with again" for this painter: shown first, priced like any other painter. */
  workedWithBefore?: boolean
}

/** What happened to the painter the customer asked to work with again. */
export interface PreferredOutcome {
  id: string
  companyName: string
  status: 'listed' | 'unavailable'
  /** When unavailable: a short reason shown to the customer, e.g. "is booked through your dates". */
  reason?: string
}

export interface RankResult {
  painters: RankedPainter[]
  mystery: { price: number; priceToken: string }
  holdUntil: number
  duration: { days: number; low: number; high: number }
  preferred?: PreferredOutcome
}

function jobSpecialties(ctx: Record<string, unknown>): string[] {
  const s: string[] = []
  if (ctx.projectType === 'interior' || ctx.projectType === 'both') s.push('interior')
  if (ctx.projectType === 'exterior' || ctx.projectType === 'both') s.push('exterior')
  if (ctx.cabinets && ctx.cabinets !== 'none') s.push('cabinet')
  if (ctx.deck && ctx.deck !== 'none') s.push('deck')
  if (ctx.propertyType === 'commercial') s.push('commercial')
  return s
}

/**
 * Each painter's own projected price for this job becomes a small deviation from
 * the baseline by RANK among the painters competing for it: lowest gets
 * -MAX_PRICE_SPREAD, highest +MAX_PRICE_SPREAD, the rest evenly between (the
 * median lands on the baseline for an odd count). Painters with no pricing, or a
 * lone painter, get no deviation. Ties share a rank.
 */
export function priceDeviations(projected: (number | null)[]): number[] {
  const priced = projected
    .map((p, i) => ({ p, i }))
    .filter((x): x is { p: number; i: number } => x.p !== null)
    .sort((a, b) => a.p - b.p)
  const out = projected.map(() => 0)
  const n = priced.length
  if (n < 2) return out
  let k = 0
  while (k < n) {
    let j = k
    while (j + 1 < n && priced[j + 1].p === priced[k].p) j++
    const position = (k + j) / 2 / (n - 1)
    const deviation = (position - 0.5) * 2 * MAX_PRICE_SPREAD
    for (let t = k; t <= j; t++) out[priced[t].i] = deviation
    k = j + 1
  }
  return out
}

/**
 * The Mystery Painter's price: the middle of the prices the listed painters are shown at (the average of the two in the middle when there
 * is an even number: 1000, 1050, 1250, 1300 gives 1150), and never the same as one of them. When the middle lands exactly on a listed price
 * (an odd count, or a tie) it settles halfway down to the next lower listed price. A lone painter is undercut by 2%.
 */
export function mysteryPrice(listed: number[], fallback: number): number {
  const prices = listed.filter((p) => isFinite(p) && p > 0).sort((a, b) => a - b)
  if (prices.length === 0) return Math.round(fallback)
  if (prices.length === 1) return Math.max(1, Math.round(prices[0] * 0.98))
  const mid = prices.length >> 1
  let price = Math.round(prices.length % 2 ? prices[mid] : (prices[mid - 1] + prices[mid]) / 2)
  const taken = new Set(prices)
  if (!taken.has(price)) return price
  const lower = [...prices].reverse().find((p) => p < price)
  price = lower !== undefined ? Math.round((lower + price) / 2) : Math.round(price * 0.99)
  while (taken.has(price) && price > 1) price -= 1 // never one of the listed prices, however they fall
  return price
}

export function timingFromCtx(ctx: Record<string, unknown>): CustomerTiming {
  return {
    startDate: typeof ctx.startDate === 'string' && ctx.startDate ? ctx.startDate : null,
    endDate: typeof ctx.endDate === 'string' && ctx.endDate ? ctx.endDate : null,
    flexible: ctx.datesFlexible === true,
    timeline: typeof ctx.timeline === 'string' ? ctx.timeline : null,
  }
}

export async function rankPainters(
  supabase: Supabase,
  supabaseUrl: string,
  ctx: Record<string, unknown>,
  baseTotal: number,
  opts: { exclude?: string[]; holdUntilMs?: number; limit?: number; preferredId?: string; lock?: PriceLock } = {},
): Promise<RankResult> {
  const zip = String(ctx.zipCode ?? '')
  const holdUntil = opts.holdUntilMs ?? Date.now() + DEFAULT_HOLD_MS
  const duration = estimateDayRange(baseTotal)
  // without a lock (the suggestion emails, which don't claim by token) the signed prices match no job and can't be claimed
  const lock = opts.lock ?? { base: Math.round(baseTotal), discount: 0, digest: '' }
  // with nobody listed the Mystery Painter is simply the estimate; otherwise it is set from the listed prices once they are known (below)
  const mysteryAt = async (price: number) => ({ price, priceToken: await signPrice('mystery', price, zip, holdUntil, lock) })
  const mystery = await mysteryAt(Math.round(baseTotal))

  const baseColumns = 'id, user_id, company_name, city, state, zip_code, service_types, external_reviews, leads_paused, paused_until, blackout_dates, crew_size, price_1br_full, price_3br_walls, price_3br_trim_doors, price_3br_ceilings, price_5br_full, price_5br_cabinets'
  const loadRows = (columns: string) => supabase
    .from('painters')
    .select(columns)
    .eq('status', 'approved')
    .eq('verified', true)
    .eq('is_demo', false) // demonstration painters appear on the map, never in a real customer's results
  // accepts_when_booked is a newer column: until it exists in the database, the list simply works without it
  // (the two outside pricing answers are newer still: same thing, the list works without them until the columns exist)
  const exteriorColumns = ', price_1500_exterior, price_25_french_windows'
  let { data: rows, error } = await loadRows(baseColumns + ', accepts_when_booked' + exteriorColumns)
  if (error && /price_1500_exterior|price_25_french_windows/.test(String(error.message))) ({ data: rows, error } = await loadRows(baseColumns + ', accepts_when_booked'))
  if (error && /accepts_when_booked/.test(String(error.message))) ({ data: rows, error } = await loadRows(baseColumns))
  if (error) throw error

  // Exact positions of the customer's ZIP and every painter's ZIP (looked up once, then remembered).
  const coords = await getZipCoords(supabase, [zip, ...(rows ?? []).map((r: { zip_code: string }) => r.zip_code)])
  const zipDistanceMiles = (a: string, b: string) => milesBetweenZips(coords, a, b)

  const excluded = new Set(opts.exclude ?? [])
  const timing = timingFromCtx(ctx)
  const today = todayIso()

  // The painter the customer wants to work with again: find out up front whether they can be listed, and why not if not.
  let preferred: PreferredOutcome | undefined
  if (opts.preferredId) {
    const row = (rows ?? []).find((p: { id: string }) => p.id === opts.preferredId) as Record<string, unknown> | undefined
    if (!row) {
      const { data: gone } = await supabase.from('painters').select('company_name').eq('id', opts.preferredId).maybeSingle()
      preferred = { id: opts.preferredId, companyName: gone?.company_name ?? 'Your painter', status: 'unavailable', reason: "isn't taking new jobs right now" }
    } else {
      const d = zipDistanceMiles(zip, row.zip_code as string)
      const name = row.company_name as string
      if (excluded.has(opts.preferredId)) preferred = { id: opts.preferredId, companyName: name, status: 'unavailable', reason: "can't take this job" }
      else if (d === null || d > SERVICE_RADIUS_MILES) preferred = { id: opts.preferredId, companyName: name, status: 'unavailable', reason: "doesn't cover the area for this job" }
      else if (!evaluateAvailability(row as never, timing, duration.days, today).show) preferred = { id: opts.preferredId, companyName: name, status: 'unavailable', reason: 'is booked through your dates' }
      else preferred = { id: opts.preferredId, companyName: name, status: 'listed' }
    }
  }

  // Nearby and not excluded, with whether each is free for what the customer asked.
  const inRange = (rows ?? [])
    .filter((p: { id: string }) => !excluded.has(p.id))
    .map((p: Record<string, unknown>) => ({ p, distance: zipDistanceMiles(zip, p.zip_code as string) }))
    .filter((x: { distance: number | null }): x is { p: Record<string, unknown>; distance: number } => x.distance !== null && x.distance <= SERVICE_RADIUS_MILES)
    .map((x: { p: Record<string, unknown>; distance: number }) => ({ ...x, avail: evaluateAvailability(x.p as never, timing, duration.days, today) }))

  // Painters free on the customer's dates, nearest first. Only when nobody is, painters who keep accepting jobs while booked are listed:
  // crews of three or more first (any job), then one- and two-person crews (small jobs only).
  let nearby = inRange.filter((x: { avail: { show: boolean } }) => x.avail.show).sort((a: { distance: number }, b: { distance: number }) => a.distance - b.distance)
  let bookedButTakingJobs = false
  if (nearby.length === 0) {
    const tiered = inRange
      .map((x: { p: Record<string, unknown> }) => ({ ...x, tier: overbookTier(x.p as never, duration.days) }))
      .filter((x: { tier: string | null }) => x.tier !== null)
    tiered.sort((a: { tier: string; distance: number }, b: { tier: string; distance: number }) =>
      (a.tier === 'large' ? 0 : 1) - (b.tier === 'large' ? 0 : 1) || a.distance - b.distance)
    nearby = tiered
    bookedButTakingJobs = tiered.length > 0
  }

  if (nearby.length === 0) return { painters: [], mystery, holdUntil, duration, preferred }

  // Private price estimate per painter -> rank-based deviation from the baseline.
  const projected = nearby.map(({ p }: { p: Record<string, unknown> }) => {
    const v = [p.price_1br_full, p.price_3br_walls, p.price_3br_trim_doors, p.price_3br_ceilings, p.price_5br_full, p.price_5br_cabinets]
    if (v.some((x) => x === null || !(Number(x) > 0))) return null
    try {
      const price = estimatePainterPrice(
        {
          baseline: {
            price1BRFull: Number(p.price_1br_full), price3BRWalls: Number(p.price_3br_walls), price3BRTrimDoors: Number(p.price_3br_trim_doors),
            price3BRCeilings: Number(p.price_3br_ceilings), price5BRFull: Number(p.price_5br_full), price5BRCabinets: Number(p.price_5br_cabinets),
            price1500Exterior: Number(p.price_1500_exterior) > 0 ? Number(p.price_1500_exterior) : undefined,
            price25FrenchWindows: Number(p.price_25_french_windows) > 0 ? Number(p.price_25_french_windows) : undefined,
          },
        } as never,
        ctx,
        {},
      )
      return isFinite(price) && price > 0 ? price : null
    } catch {
      return null
    }
  })
  const deviations = priceDeviations(projected)

  // Ratings on The Painted Painter (reviews are keyed by the painter's auth user id).
  const userIds = nearby.map(({ p }: { p: Record<string, unknown> }) => p.id).filter(Boolean) as string[]
  const ratings = new Map<string, { sum: number; count: number }>()
  if (userIds.length > 0) {
    const { data: reviews } = await supabase.from('reviews').select('painter_row_id, rating').in('painter_row_id', userIds)
    for (const r of reviews ?? []) {
      const cur = ratings.get(r.painter_row_id) ?? { sum: 0, count: 0 }
      cur.sum += r.rating
      cur.count += 1
      ratings.set(r.painter_row_id, cur)
    }
  }

  // Portfolio photos, newest first, a handful per painter.
  const photos = new Map<string, string[]>()
  const { data: portfolio } = await supabase
    .from('painter_portfolio')
    .select('painter_id, storage_path')
    .in('painter_id', nearby.map(({ p }: { p: Record<string, unknown> }) => p.id))
    .order('created_at', { ascending: false })
  for (const row of portfolio ?? []) {
    const list = photos.get(row.painter_id) ?? []
    if (list.length < MAX_PHOTOS_PER_CARD) list.push(/^https?:\/\//.test(row.storage_path) ? row.storage_path : `${supabaseUrl}/storage/v1/object/public/painter-portfolio/${row.storage_path}`)
    photos.set(row.painter_id, list)
  }

  const wanted = jobSpecialties(ctx)
  const ranked: RankedPainter[] = []
  for (let i = 0; i < nearby.length; i++) {
    const { p, distance, avail } = nearby[i] as { p: Record<string, unknown>; distance: number; avail: { availableFrom: string | null } }
    const reasons: string[] = [distance < 5 ? 'right in your area' : `~${Math.round(distance)} mi away`]
    if (bookedButTakingJobs) reasons.push('booked on your dates, but takes jobs anyway')
    const overlaps = ((p.service_types as string[]) ?? []).filter((s) => wanted.some((w) => s.toLowerCase().includes(w)))
    if (overlaps.length > 0) reasons.push(`specializes in ${overlaps.slice(0, 2).join(' & ')}`)

    const r = p.id ? ratings.get(p.id as string) : undefined
    const price = Math.round(baseTotal * (1 + deviations[i]))
    ranked.push({
      id: p.id as string,
      companyName: p.company_name as string,
      city: p.city as string,
      state: p.state as string,
      distanceMiles: Math.round(distance),
      price,
      priceToken: await signPrice(p.id as string, price, zip, holdUntil, lock),
      rating: { average: r ? Math.round((r.sum / r.count) * 10) / 10 : null, count: r?.count ?? 0 },
      external: cleanExternalReviews(p.external_reviews),
      photos: photos.get(p.id as string) ?? [],
      reasons,
      availableFrom: avail.availableFrom,
    })
  }

  // "Work with again": that painter goes first, with their own price; everyone else follows in the usual order.
  if (preferred?.status === 'listed') {
    const at = ranked.findIndex((r) => r.id === preferred!.id)
    if (at > 0) ranked.unshift(...ranked.splice(at, 1))
    if (ranked[0]?.id === preferred.id) {
      ranked[0].workedWithBefore = true
      ranked[0].reasons = ["you've worked together before", ...ranked[0].reasons]
    }
  }

  return {
    painters: opts.limit ? ranked.slice(0, opts.limit) : ranked,
    mystery: await mysteryAt(mysteryPrice(ranked.map((r) => r.price), baseTotal)),
    holdUntil,
    duration,
    preferred,
  }
}
