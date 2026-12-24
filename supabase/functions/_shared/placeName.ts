// The neighborhood or city a ZIP is in ("La Mesa"), so job emails to painters sound local. Uses the same Google key as geo.ts.
// Returns the fallback (the city the customer typed) when Google can't say.

export async function placeNameForZip(zip: string | null, fallback: string | null = null): Promise<string | null> {
  const key = Deno.env.get('GOOGLE_GEOCODING_API_KEY') ?? Deno.env.get('GOOGLE_PLACES_API_KEY')
  const zip5 = String(zip ?? '').slice(0, 5)
  if (!key || !/^\d{5}$/.test(zip5)) return fallback
  try {
    const url = `https://maps.googleapis.com/maps/api/geocode/json?components=${encodeURIComponent(`postal_code:${zip5}|country:US`)}&key=${encodeURIComponent(key)}`
    const res = await fetch(url, { signal: AbortSignal.timeout(5000) })
    if (!res.ok) return fallback
    const parts = ((await res.json())?.results?.[0]?.address_components ?? []) as { long_name: string; types: string[] }[]
    const named = (type: string) => parts.find((p) => p.types.includes(type))?.long_name
    return named('neighborhood') ?? named('locality') ?? fallback
  } catch (err) {
    console.error('place name lookup failed:', err)
    return fallback
  }
}
