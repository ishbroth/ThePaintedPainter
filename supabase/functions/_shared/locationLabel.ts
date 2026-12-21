// Which of a painter's locations a job offer is for, in words, for the offer email and notification.
//
// Only said when the login has locations in more than one metro (a painter with one location, or several in the same metro, needs no label).
// Locations in the same metro are named as one: the account's first location if it is in that metro, otherwise the most central one.

import { getRegionalMultiplier } from './marketMultipliers.ts'

// deno-lint-ignore no-explicit-any
type Supabase = any

interface Row {
  id: string
  parent_painter_id: string | null
  location_name: string | null
  city: string | null
  state: string | null
  zip_code: string | null
  latitude: number | null
  longitude: number | null
}

const metroOf = (r: Row): string => getRegionalMultiplier(String(r.zip_code ?? '').slice(0, 5)).market

export function pickLocationLabel(rows: Row[], painterId: string): string | null {
  const target = rows.find((r) => r.id === painterId)
  if (!target || rows.length < 2) return null
  if (new Set(rows.map(metroOf)).size < 2) return null // all in one metro

  const group = rows.filter((r) => metroOf(r) === metroOf(target))
  let rep = group.find((r) => r.parent_painter_id === null)
  if (!rep) {
    const placed = group.filter((r) => r.latitude !== null && r.longitude !== null)
    if (placed.length > 1) {
      const lat = placed.reduce((s, r) => s + Number(r.latitude), 0) / placed.length
      const lng = placed.reduce((s, r) => s + Number(r.longitude), 0) / placed.length
      rep = placed.reduce((best, r) => {
        const d = (Number(r.latitude) - lat) ** 2 + (Number(r.longitude) - lng) ** 2
        const bd = (Number(best.latitude) - lat) ** 2 + (Number(best.longitude) - lng) ** 2
        return d < bd ? r : best
      })
    } else rep = group[0]
  }
  return rep.location_name?.trim() || [rep.city, rep.state].filter(Boolean).join(', ') || null
}

export async function offerLocationLabel(supabase: Supabase, painter: { id: string; user_id: string | null }): Promise<string | null> {
  if (!painter.user_id) return null
  const { data } = await supabase
    .from('painters')
    .select('id, parent_painter_id, location_name, city, state, zip_code, latitude, longitude')
    .eq('user_id', painter.user_id)
    .eq('status', 'approved')
  return pickLocationLabel((data ?? []) as Row[], painter.id)
}
