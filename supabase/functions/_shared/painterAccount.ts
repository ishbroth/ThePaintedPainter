// A painter login can own several locations (each one a `painters` row; the first has parent_painter_id NULL, see migration 20261220010000).
// The browser says which location it is looking at ("painter_id" = a location's id, or "all"); the server checks that it belongs to the login.

// deno-lint-ignore no-explicit-any
type Supabase = any

export interface OwnedPainter {
  id: string
  user_id: string
  parent_painter_id: string | null
  status: string
  [key: string]: unknown
}

/** Every painters row of this login, the first location first. */
export async function ownedPainters(supabase: Supabase, userId: string, columns: string): Promise<OwnedPainter[]> {
  const cols = `${columns}, id, user_id, parent_painter_id, status`
  const { data } = await supabase.from('painters').select(cols).eq('user_id', userId).neq('status', 'closed').order('created_at', { ascending: true })
  const rows = (data ?? []) as OwnedPainter[]
  return rows.sort((a, b) => Number(a.parent_painter_id !== null) - Number(b.parent_painter_id !== null))
}

/**
 * The locations a request is about: one location by id, "all" (every approved location), or, when nothing valid is asked for, the first.
 * Returns an empty list when the login owns no painter row.
 */
export function chooseLocations<T extends OwnedPainter>(rows: T[], requested: string | null | undefined): T[] {
  if (rows.length === 0) return []
  if (requested === 'all') {
    const approved = rows.filter((r) => r.status === 'approved')
    return approved.length > 0 ? approved : [rows[0]]
  }
  const one = requested ? rows.find((r) => r.id === requested) : undefined
  return [one ?? rows[0]]
}

/** The login's first painter row (used by anything that is about the account itself, such as the application). */
export async function firstPainter(supabase: Supabase, userId: string, columns: string): Promise<OwnedPainter | null> {
  const rows = await ownedPainters(supabase, userId, columns)
  return rows[0] ?? null
}
