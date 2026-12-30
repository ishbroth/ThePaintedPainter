// Signed prices.
//
// painter-results works the price out on the server (priceEngine.js) and signs each painter's price (and the Mystery Painter baseline) with a
// secret the browser never sees; submit-quote-claim refuses anything unsigned, altered or past its hold time. The signature also covers the
// job details the price was worked out from, so a price can't be moved onto a different job.

const enc = new TextEncoder()

async function hmacHex(message: string): Promise<string> {
  const secret = Deno.env.get('PRICE_TOKEN_SECRET')
  if (!secret) throw new Error('PRICE_TOKEN_SECRET is not set')
  const key = await crypto.subtle.importKey('raw', enc.encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign'])
  const sig = await crypto.subtle.sign('HMAC', key, enc.encode(message))
  return Array.from(new Uint8Array(sig)).map((b) => b.toString(16).padStart(2, '0')).join('')
}

/** What a price was worked out from: the estimate before painters' own adjustments, the loyalty discount in it, and the job details' digest. */
export interface PriceLock { base: number; discount: number; digest: string }

/** A fingerprint of the job details, the same whatever order their keys arrive in. */
export async function jobDigest(job: unknown): Promise<string> {
  const stable = (v: unknown): string => {
    if (Array.isArray(v)) return `[${v.map(stable).join(',')}]`
    if (v && typeof v === 'object') {
      const o = v as Record<string, unknown>
      return `{${Object.keys(o).filter((k) => o[k] !== undefined).sort().map((k) => `${JSON.stringify(k)}:${stable(o[k])}`).join(',')}}`
    }
    return JSON.stringify(v) ?? 'null'
  }
  const hash = await crypto.subtle.digest('SHA-256', enc.encode(stable(job)))
  return Array.from(new Uint8Array(hash)).map((b) => b.toString(16).padStart(2, '0')).join('')
}

const priceMessage = (subject: string, price: number, zip: string, expiresAtMs: number, lock: PriceLock) =>
  `${subject}|${Math.round(price)}|${zip}|${expiresAtMs}|${lock.base}|${lock.discount}|${lock.digest}`

/** subject is a painter id, or 'mystery' for the baseline price. */
export async function signPrice(subject: string, price: number, zip: string, expiresAtMs: number, lock: PriceLock): Promise<string> {
  return `${expiresAtMs}.${lock.base}.${lock.discount}.${await hmacHex(priceMessage(subject, price, zip, expiresAtMs, lock))}`
}

export async function verifyPrice(subject: string, price: number, zip: string, token: unknown, digest: string): Promise<{ status: 'ok'; base: number; discount: number } | { status: 'expired' | 'invalid' }> {
  if (typeof token !== 'string') return { status: 'invalid' }
  const parts = token.split('.')
  // a price signed before the job details were part of the signature: the results just need refreshing
  if (parts.length === 2) return { status: 'expired' }
  const [exp, base, discount] = parts.slice(0, 3).map(Number)
  const sig = parts[3]
  if (parts.length !== 4 || !exp || !base || !isFinite(discount) || !sig) return { status: 'invalid' }
  const expected = await hmacHex(priceMessage(subject, price, zip, exp, { base, discount, digest }))
  if (expected.length !== sig.length) return { status: 'invalid' }
  let diff = 0
  for (let i = 0; i < expected.length; i++) diff |= expected.charCodeAt(i) ^ sig.charCodeAt(i)
  if (diff !== 0) return { status: 'invalid' }
  return Date.now() > exp ? { status: 'expired' } : { status: 'ok', base, discount }
}

// ---- cancel links ----
// The "Cancel request" button in the customer's confirmation email carries a token signed from the job's id, so it needs no stored token
// (and a painter, who holds only the accept token, can never cancel a job).

/** A token for cancelling one job: "<job id>.<signature>". */
export async function signCancel(jobId: string): Promise<string> {
  return `${jobId}.${await hmacHex(`cancel|${jobId}`)}`
}

/** The job id inside a cancel token, or null when the token is not genuine. */
export async function verifyCancel(token: unknown): Promise<string | null> {
  if (typeof token !== 'string') return null
  const at = token.indexOf('.')
  if (at < 1) return null
  const jobId = token.slice(0, at)
  const sig = token.slice(at + 1)
  const expected = await hmacHex(`cancel|${jobId}`)
  if (expected.length !== sig.length) return null
  let diff = 0
  for (let i = 0; i < expected.length; i++) diff |= expected.charCodeAt(i) ^ sig.charCodeAt(i)
  return diff === 0 ? jobId : null
}
