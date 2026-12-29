// The server's own look at a job before painters hear of it. The estimator checks in the browser, but a claim can be sent without
// the browser, so what matters is checked again here: there is a conversation, the sizes are possible, and the job reads as real.

export interface JobAnswer { question: string; answer: string }

/** Far past any job priced online, businesses included (the browser is stricter for homes: chatEstimator/plausibility.ts). */
const LIMITS: Record<string, number> = {
  'Square feet': 50000, 'Bedrooms': 200, 'Bathrooms': 200, 'Doors to paint': 500, 'Windows to paint': 500,
  'Cabinet doors and drawer fronts': 500, 'Chairs to paint': 500, 'Deck area (sq ft)': 5000,
}

/** The first answer that is too big to be real, or null. */
export function oversized(qa: unknown): string | null {
  for (const item of Array.isArray(qa) ? qa as JobAnswer[] : []) {
    const max = LIMITS[item?.question]
    const n = max ? parseFloat(String(item.answer).replace(/,/g, '')) : NaN
    if (max && n > max) return `${item.question}: ${item.answer}`
  }
  return null
}

const PROMPT = `You are the last check before a painting job is sent to real painters, who will spend their own time on it. You see what the customer typed in the pricing chat, the job summary built from it, and the price.

Mark it NOT ok only when it is clearly not a real job:
- the job could not exist (impossible sizes, counts, places or objects), or is plainly made up or a prank
- the replies are abusive, gibberish, or have nothing to do with painting
- the summary describes a very different job from what the customer said

A normal customer can be terse, vague or make typos. Small jobs (one door), large ones (an apartment complex) and unusual ones are real. When in doubt, mark it ok.

Answer by calling the verdict tool.`

/**
 * False only when the AI is sure the job is not real. If it can't be reached the claim goes through (a real customer is never
 * blocked by an outage); the other checks still apply.
 */
export async function looksReal(replies: string[], qa: unknown, price: number): Promise<boolean> {
  const apiKey = Deno.env.get('ANTHROPIC_API_KEY')
  if (!apiKey) return true
  const summary = (Array.isArray(qa) ? qa as JobAnswer[] : []).slice(0, 60).map((i) => `${i?.question}: ${i?.answer}`).join('\n').slice(0, 3000)
  const chat = replies.slice(-40).map((m, i) => `${i + 1}. ${m.slice(0, 300)}`).join('\n')
  try {
    const res = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: { 'content-type': 'application/json', 'x-api-key': apiKey, 'anthropic-version': '2023-06-01' },
      body: JSON.stringify({
        model: 'claude-haiku-5-5',
        max_tokens: 2000,
        output_config: { effort: 'low' },
        system: PROMPT,
        messages: [{ role: 'user', content: `Customer replies:\n${chat}\n\nJob summary:\n${summary}\n\nPrice: $${price}` }],
        tools: [{ name: 'verdict', description: 'Whether this is a real painting job.', input_schema: { type: 'object', properties: { ok: { type: 'boolean' } }, required: ['ok'] } }],
        tool_choice: { type: 'tool', name: 'verdict' },
      }),
      signal: AbortSignal.timeout(8000),
    })
    if (!res.ok) { console.error('job check:', res.status, await res.text()); return true }
    const data = await res.json()
    return data.content?.find((b: { type: string }) => b.type === 'tool_use')?.input?.ok !== false
  } catch (error) {
    console.error('job check failed:', error)
    return true
  }
}
