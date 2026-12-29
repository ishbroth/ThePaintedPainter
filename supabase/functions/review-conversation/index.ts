// supabase/functions/review-conversation/index.ts
//
// Supabase Edge Function: a last look at a customer's whole conversation before a price goes out.
//
// A price leads to a deposit and to painters being contacted, so it should only come from a conversation about a real painting
// job. The browser already checks word lists (profanity, "I don't need anything painted") and that something is actually being
// priced; this adds the AI's reading of the whole thing, to catch conversations that make no sense or have nothing to do with
// painting. If this can't be reached the browser's own checks still apply.
//
// It also compares what was recorded from the chat (bathrooms, square feet, what is left out...) with what the customer actually said, so
// the chat can ask about just those before pricing. It only reports them: the browser asks, and applies the customer's answer.
//
// POST { messages: string[],                     // the customer's replies, in order
//        transcript?: {role, text}[], recorded?: Record<string, string> }   // both, to check the details
//   -> { ok: true, mismatches: {field, value}[] } | { ok: false, reason: 'abusive' | 'dismissive' | 'nonsense' | 'no_project' | 'absurd' }
//
// Deploy:
//   supabase functions deploy review-conversation --no-verify-jwt

import { serve } from 'https://deno.land/std@0.168.0/http/server.ts'
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2'

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
}

const MODEL = 'claude-haiku-5-5'
const RATE_LIMIT_WINDOW_SECONDS = 600
const RATE_LIMIT_MAX_REQUESTS = 20

const SYSTEM_PROMPT = `You review a customer's replies in a chat that prices a house-painting job. The assistant has asked things like what needs painting, the size, the condition, the ZIP code and the timing. You only see the customer's replies, in order.

Decide whether this is a genuine conversation about a real painting job that is worth sending to painters.

Mark it NOT ok if any of these is true:
- "abusive": cursing, insults, sexual or hateful remarks, or harassing the assistant.
- "dismissive": the customer says they don't need anything painted, need nothing, the place doesn't exist, or they are just testing or messing around.
- "nonsense": most replies are unrelated to painting, random, contradictory in a way that makes no sense, or keyboard mashing.
- "no_project": the replies never describe anything that could be painted (no rooms, surfaces, building or items). A very small job is a real job: one window, one door, a railing, a mailbox, a single wall or one piece of furniture is fine, even though it will be priced at a small minimum charge.

- "absurd": the job described could not be real: impossible sizes or counts (a house with 90 bedrooms, a 2 million square foot home, 5,000 doors), impossible places or objects (painting the moon, a dragon's lair), or plainly made-up details meant to produce a fake quote. A large but believable job (a big house, an apartment complex, a warehouse) is real, and so is an unusual request.

A normal customer can be terse, vague, unsure, mildly frustrated ("ugh, fine") or make typos, and that is OK. Only reject when it is clear this is not a real request. When in doubt, mark it ok.

Always answer by calling the verdict tool.`

const CHECK_PROMPT = `

You are also given the full chat and what was recorded from it for pricing. In "mismatches", list each recorded item that clearly contradicts what the customer said. Give the field and the value the customer meant.

Only list a mismatch when the customer's own words plainly show it. When in doubt, leave it out: an empty list is the normal answer.
- A later statement replaces an earlier one. A yes or no from the customer answers the assistant's question just before it.
- An item the customer never mentioned or was never asked about is not a mismatch: it is a normal default.
- A half bath counts as one more bathroom to price, so "one and a half" recorded as 1½ or 2 is correct.
- A rough size ("about 1,800") recorded as that number is correct.
- Values: a number for counts and square feet, 5 digits for zip, one of standard, nine_foot, ten_plus, twelve_plus, vaulted_mixed for ceilingHeight, and yes or no (is it part of the job) for surfaces and rooms.
- Work the customer asked to have painted that appears nowhere in the record (a fence, a deck, furniture, a fireplace...): field "addedWork", value their own short name for it, such as "the back fence". Not work they only mentioned, ruled out or declined.
- List every clear one, up to 12.`

const FIELDS = ['addedWork', 'bathrooms', 'bedrooms', 'squareFeet', 'stories', 'doorCount', 'windowCount', 'zip', 'ceilingHeight', 'walls', 'ceilings', 'trim', 'doors', 'cabinets', 'closets',
  'room_living_room', 'room_kitchen', 'room_dining_room', 'room_hallway', 'room_laundry', 'room_office', 'room_bonus_room']

const VERDICT_TOOL = {
  name: 'verdict',
  description: 'Whether this conversation is a genuine painting request.',
  input_schema: {
    type: 'object',
    properties: {
      ok: { type: 'boolean' },
      reason: { type: 'string', enum: ['abusive', 'dismissive', 'nonsense', 'no_project', 'absurd', 'none'] },
      mismatches: {
        type: 'array',
        items: { type: 'object', properties: { field: { type: 'string', enum: FIELDS }, value: { type: 'string' } }, required: ['field', 'value'] },
      },
    },
    required: ['ok', 'reason'],
  },
}

function json(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), { status, headers: { ...corsHeaders, 'Content-Type': 'application/json' } })
}

serve(async (req: Request) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: corsHeaders })
  if (req.method !== 'POST') return json({ error: 'Method not allowed' }, 405)

  try {
    const apiKey = Deno.env.get('ANTHROPIC_API_KEY')
    if (!apiKey) return json({ error: 'Not configured' }, 500)

    // Same anti-abuse limit idea as the chat extractor, in its own bucket.
    const supabaseUrl = Deno.env.get('SUPABASE_URL')
    const serviceRoleKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')
    if (supabaseUrl && serviceRoleKey) {
      const ip = req.headers.get('cf-connecting-ip') ?? req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ?? 'unknown'
      const admin = createClient(supabaseUrl, serviceRoleKey)
      const { data: allowed, error } = await admin.rpc('check_chat_rate_limit', {
        p_client_key: `review:${ip}`,
        p_window_seconds: RATE_LIMIT_WINDOW_SECONDS,
        p_max_requests: RATE_LIMIT_MAX_REQUESTS,
      })
      if (!error && allowed === false) return json({ error: 'Rate limit exceeded' }, 429)
    }

    const { messages, transcript, recorded } = await req.json() as { messages?: unknown; transcript?: unknown; recorded?: unknown }
    if (!Array.isArray(messages) || messages.length === 0) return json({ error: 'Missing messages' }, 400)
    const replies = messages.filter((m): m is string => typeof m === 'string').slice(-40).map((m) => m.slice(0, 400))
    if (replies.length === 0) return json({ error: 'Missing messages' }, 400)

    // capped, so one request can't run up the bill
    const chat = (Array.isArray(transcript) ? transcript : [])
      .filter((m): m is { role: string; text: string } => !!m && typeof m.text === 'string')
      .slice(-60)
      .map((m) => `${m.role === 'user' ? 'Customer' : 'Assistant'}: ${m.text.slice(0, 400)}`)
    const checking = chat.length > 0 && !!recorded && typeof recorded === 'object'
    const content = `Customer replies, in order:\n${replies.map((m, i) => `${i + 1}. ${m}`).join('\n')}` +
      (checking ? `\n\nFull chat:\n${chat.join('\n')}\n\nRecorded for pricing:\n${JSON.stringify(recorded).slice(0, 2000)}` : '')

    const controller = new AbortController()
    const timeout = setTimeout(() => controller.abort(), 8000)
    let res: Response
    try {
      res = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: { 'content-type': 'application/json', 'x-api-key': apiKey, 'anthropic-version': '2023-06-01' },
        body: JSON.stringify({
          model: MODEL,
          // (thinking counts toward max_tokens; this model takes no temperature)
          max_tokens: 2000,
          output_config: { effort: 'low' },
          system: checking ? SYSTEM_PROMPT + CHECK_PROMPT : SYSTEM_PROMPT,
          messages: [{ role: 'user', content }],
          tools: [VERDICT_TOOL],
          // comparing details is worth a moment's thought, which a forced tool call would skip
          tool_choice: checking ? { type: 'auto' } : { type: 'tool', name: 'verdict' },
        }),
        signal: controller.signal,
      })
    } finally {
      clearTimeout(timeout)
    }
    if (!res.ok) {
      console.error('Anthropic error:', res.status, await res.text())
      return json({ error: 'Upstream error' }, 502)
    }
    const data = await res.json()
    const tool = data.content?.find((b: { type: string }) => b.type === 'tool_use')
    const verdict = tool?.input as { ok?: boolean; reason?: string; mismatches?: unknown } | undefined
    if (!verdict || typeof verdict.ok !== 'boolean') return json({ error: 'No verdict' }, 502)
    return json(verdict.ok ? { ok: true, mismatches: checking && Array.isArray(verdict.mismatches) ? verdict.mismatches.slice(0, 12) : [] } : { ok: false, reason: verdict.reason && verdict.reason !== 'none' ? verdict.reason : 'nonsense' })
  } catch (error) {
    console.error('review-conversation failed:', error)
    return json({ error: 'Review failed' }, 500)
  }
})
