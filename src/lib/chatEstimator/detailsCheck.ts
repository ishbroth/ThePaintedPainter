// ============================================================================
// Checking the recorded details against the conversation, before the price
// ============================================================================
// The review that runs before a price (conversationReview.ts) also gets the whole conversation and what was recorded from it. It only
// says WHICH recorded value looks wrong and what the customer seems to have said. The question is written here, and nothing changes until
// the customer answers it, so the AI never alters a price on its own.
// ============================================================================

import type { EstimatorContext } from '../types';
import { getStateFromZip } from '../zipCodeData';
import { bathroomLabel, halfBathsSaid, readBathroomAnswer, extractBathroomCount, extractZip, extractAll } from './extractors';
import { extractDetails } from './details';
import { readItemAnswers } from './itemInterviews';

export interface Mismatch {
  field: string;
  /** What the customer seems to have said: a number, a ZIP, a ceiling height, or yes/no (is it part of the job). */
  value: string;
}

/** More mismatches than this and the chat can't be trusted: no price, start over. */
export const MAX_MISMATCHES = 8;

const NUMBERS: Record<string, { label: string; key: 'bedroomCount' | 'squareFeet' | 'stories' | 'doorCount' | 'windowCount'; min: number; max: number }> = {
  bedrooms: { label: 'bedrooms', key: 'bedroomCount', min: 0, max: 20 },
  squareFeet: { label: 'square feet', key: 'squareFeet', min: 100, max: 50000 },
  stories: { label: 'stories', key: 'stories', min: 1, max: 3 },
  doorCount: { label: 'doors', key: 'doorCount', min: 1, max: 80 },
  windowCount: { label: 'windows', key: 'windowCount', min: 1, max: 80 },
};

const SURFACES: Record<string, string> = { walls: 'the walls', ceilings: 'the ceilings', trim: 'the trim and baseboards', doors: 'the doors', cabinets: 'the cabinets', closets: 'the closets' };

const ROOMS: Record<string, string> = {
  room_living_room: 'the living room', room_kitchen: 'the kitchen', room_dining_room: 'the dining room', room_hallway: 'the hallway',
  room_laundry: 'the laundry room', room_office: 'the office', room_bonus_room: 'the bonus room',
};

const CEILINGS: Record<string, string> = { standard: '8 ft', nine_foot: '9 ft', ten_plus: '10 to 11 ft', twelve_plus: '12 ft or more', vaulted_mixed: 'vaulted' };

const inside = (ctx: EstimatorContext) => ctx.projectType === 'interior' || ctx.projectType === 'both';

function surfaceIncluded(ctx: EstimatorContext, field: string): boolean {
  switch (field) {
    case 'walls': return ctx.interiorWalls !== 'no';
    case 'ceilings': return ctx.interiorCeilings === 'yes';
    case 'trim': return ctx.interiorTrim === 'yes';
    case 'doors': return ctx.interiorDoors !== 'none';
    case 'cabinets': return ctx.cabinets !== 'none';
    default: return ctx.closets !== 'none';
  }
}

/** What was recorded, as sent to the check. Only the things it may question; an empty value is left out. */
export function recordedDetails(ctx: EstimatorContext): Record<string, string> {
  const out: Record<string, string> = {};
  if (ctx.projectType) out.project = ctx.projectType;
  if (ctx.zipCode) out.zip = ctx.zipCode;
  if (ctx.bathroomCount != null) out.bathrooms = bathroomLabel(ctx.bathroomCount, ctx.bathroomsSaid);
  for (const [field, n] of Object.entries(NUMBERS)) if (ctx[n.key]) out[field] = String(ctx[n.key]);
  if (inside(ctx)) {
    for (const field of Object.keys(SURFACES)) out[field] = surfaceIncluded(ctx, field) ? 'yes' : 'no';
    if (ctx.ceilingHeightKnown) out.ceilingHeight = ctx.ceilingHeight;
    if (ctx.interiorScope) out.scope = ctx.interiorScope;
    if (ctx.selectedRooms.length > 0) out.roomsNamed = ctx.selectedRooms.join(', ');
    if (ctx.excludedRooms.length > 0) out.roomsLeftOut = ctx.excludedRooms.join(', ');
  }
  // the other work already in the job, so it is not reported as missed
  const other = Object.entries({
    fence: ctx.fence, deck: ctx.deck, 'garage door': ctx.garageDoor, stairs: ctx.stairways, 'accent walls': ctx.accentWalls,
    'inside windows': ctx.interiorWindows, 'inside shutters': ctx.interiorShutters, 'front door': ctx.entryDoor, 'chair rail': ctx.chairRail,
    'exterior body': ctx.exteriorBody, 'exterior trim': ctx.exteriorTrim,
  }).filter(([, v]) => v && v !== 'no' && v !== 'none').map(([name]) => name);
  other.push(...ctx.furnitureItems, ...ctx.specialtyServices);
  if (other.length > 0) out.alsoInJob = other.join(', ');
  return out;
}

/** Work the customer named that isn't in the job, read by the same readers as any other message. Empty: they can't read it. */
function readAddedWork(ctx: EstimatorContext, words: string): Partial<EstimatorContext> {
  const said = `also paint ${words}`;
  return { ...extractAll(said, ctx, null).patch, ...extractDetails(said, ctx, null).patch, ...readItemAnswers(said, ctx, null).patch };
}

/** The context changes that make the value the recorded one, or null when the value makes no sense or changes nothing. */
export function changeFor(ctx: EstimatorContext, field: string, value: string): Partial<EstimatorContext> | null {
  const v = value.trim().toLowerCase();
  const num = Number(v.replace(/,/g, '').replace('½', '.5'));

  if (field === 'addedWork') {
    if (!v || v.length > 60) return null;
    const read = readAddedWork(ctx, v);
    const current = ctx as unknown as Record<string, unknown>;
    const fresh = Object.entries(read).filter(([k, x]) => JSON.stringify(current[k]) !== JSON.stringify(x));
    if (fresh.length > 0) return Object.fromEntries(fresh) as Partial<EstimatorContext>;
    // already in the job: nothing to ask. Not readable: keep it as a note for the painter.
    if (Object.keys(read).length > 0 || ctx.additionalDetails.toLowerCase().includes(v)) return null;
    return { additionalDetails: [ctx.additionalDetails, `customer note: also ${v}`].filter(Boolean).join('; ') };
  }

  if (field === 'bathrooms') {
    if (!(num >= 0.5 && num <= 10)) return null;
    const count = Math.ceil(num);
    return count === ctx.bathroomCount ? null : { bathroomCount: count, bathroomsSaid: num % 1 ? num : null };
  }
  if (field in NUMBERS) {
    const n = NUMBERS[field];
    return Number.isInteger(num) && num >= n.min && num <= n.max && num !== ctx[n.key] ? { [n.key]: num } : null;
  }
  if (field === 'zip') {
    if (!/^\d{5}$/.test(v) || v === ctx.zipCode) return null;
    return { zipCode: v, state: getStateFromZip(v) || ctx.state, zipCity: '', zipFromHistory: false };
  }
  if (field === 'ceilingHeight') {
    return inside(ctx) && v in CEILINGS && v !== ctx.ceilingHeight ? { ceilingHeight: v, ceilingHeightKnown: true, tallCeilingShare: null } : null;
  }
  if (v !== 'yes' && v !== 'no') return null;
  const want = v === 'yes';
  if (field in SURFACES) {
    if (!inside(ctx) || want === surfaceIncluded(ctx, field)) return null;
    const excluded = (ctx.excludedSurfaces ?? []).filter((s) => s !== field);
    const patch: Partial<EstimatorContext> = { excludedSurfaces: want ? excluded : [...excluded, field] };
    if (field === 'walls') patch.interiorWalls = v;
    if (field === 'ceilings') patch.interiorCeilings = v;
    if (field === 'trim') patch.interiorTrim = v;
    if (field === 'doors') { patch.interiorDoors = want ? 'all' : 'none'; patch.doorsIncluded = want; }
    if (field === 'cabinets') patch.cabinets = want ? 'kitchen' : 'none';
    if (field === 'closets') patch.closets = want ? 'standard' : 'none';
    return patch;
  }
  if (field in ROOMS) {
    if (!inside(ctx)) return null;
    const room = field.slice('room_'.length);
    const specific = ctx.interiorScope === 'specific_rooms';
    const has = specific ? ctx.selectedRooms.includes(room) : !ctx.excludedRooms.includes(room);
    // a whole-house price only lists the extra rooms (office, bonus room) when they were confirmed
    const extra = room === 'office' || room === 'bonus_room';
    const listed = specific || !extra ? has : has && ctx.includedExtraRooms.includes(room);
    if (want === listed) return null;
    const without = (list: string[]) => list.filter((r) => r !== room);
    const patch: Partial<EstimatorContext> = { excludedRooms: want ? without(ctx.excludedRooms) : [...without(ctx.excludedRooms), room] };
    if (specific) patch.selectedRooms = want ? [...without(ctx.selectedRooms), room] : without(ctx.selectedRooms);
    if (extra) patch.includedExtraRooms = want ? [...without(ctx.includedExtraRooms), room] : without(ctx.includedExtraRooms);
    return patch;
  }
  return null;
}

/** Only mismatches that would really change something, one per field. */
export function usableMismatches(ctx: EstimatorContext, found: Mismatch[]): Mismatch[] {
  const seen = new Set<string>();
  return found
    .filter((m) => {
      if (!m || typeof m.field !== 'string' || typeof m.value !== 'string') return false;
      const id = m.field === 'addedWork' ? `${m.field}:${m.value.toLowerCase()}` : m.field;
      if (seen.has(id) || !changeFor(ctx, m.field, m.value)) return false;
      seen.add(id);
      return true;
    });
}

export function questionFor(ctx: EstimatorContext, m: Mismatch): string {
  const have = recordedDetails(ctx)[m.field];
  if (m.field === 'addedWork') return `You mentioned "${m.value}", but I don't have it in the job. Should it be included?`;
  if (m.field in SURFACES || m.field in ROOMS) {
    const what = SURFACES[m.field] ?? ROOMS[m.field];
    return m.value === 'yes' ? `Should ${what} be included? I don't have that in the job.` : `Should ${what} be left out? I have that in the job.`;
  }
  if (m.field === 'ceilingHeight') return `Are the ceilings ${CEILINGS[m.value]}? I have ${CEILINGS[have] ?? 'no height'} written down.`;
  if (m.field === 'zip') return `Is the ZIP code ${m.value}? I have ${have ?? 'none'} written down.`;
  const label = m.field === 'bathrooms' ? 'bathrooms' : NUMBERS[m.field].label;
  const said = m.field === 'bathrooms' ? bathroomLabel(Math.ceil(Number(m.value)), Number(m.value)) : Number(m.value).toLocaleString('en-US');
  return `Did you mean ${said} ${label}? I have ${have ? (m.field === 'bathrooms' ? have : Number(have).toLocaleString('en-US')) : 'nothing'} written down.`;
}

/** Said when a question goes unanswered and is dropped: what the price uses for it. */
export function keptNote(ctx: EstimatorContext, m: Mismatch): string {
  const have = recordedDetails(ctx)[m.field];
  if (m.field === 'addedWork') return `I've left "${m.value}" out of this price.`;
  if (m.field in SURFACES || m.field in ROOMS) {
    return `I've kept ${SURFACES[m.field] ?? ROOMS[m.field]} ${m.value === 'yes' ? 'out of' : 'in'} the job.`;
  }
  if (m.field === 'ceilingHeight') return `I've kept the ceiling height at ${CEILINGS[have] ?? 'the usual 8 ft'}.`;
  if (m.field === 'zip') return have ? `I've kept ZIP code ${have}.` : "I've left the ZIP code off.";
  if (!have) return '';
  const label = m.field === 'bathrooms' ? 'bathrooms' : NUMBERS[m.field].label;
  return `I've kept ${m.field === 'bathrooms' ? have : Number(have).toLocaleString('en-US')} ${label}.`;
}

/** Ways to answer a mismatch question, offered when the reply couldn't be read. */
export function exampleFor(m: Mismatch): string {
  if (m.field in SURFACES || m.field in ROOMS || m.field === 'addedWork') return "You can say things like 'yes, include it' or 'no, leave it out'.";
  const own = m.field === 'zip' ? '91941' : m.field === 'ceilingHeight' ? "it's 9 feet" : m.field === 'bathrooms' ? 'one and a half' : m.field === 'squareFeet' ? "it's 1,600" : "it's 4";
  return `You can say things like 'yes', 'no', or '${own}'.`;
}

const WORD_NUMBERS: Record<string, string> = { one: '1', two: '2', three: '3', four: '4', five: '5', six: '6', seven: '7', eight: '8', nine: '9', ten: '10', eleven: '11', twelve: '12' };

/** The customer's own figure in a reply ("no, it's 1,600"), or null. */
function statedValue(field: string, text: string): string | null {
  if (field === 'zip') return extractZip(text);
  if (field === 'bathrooms') {
    const bare = text.replace(/^\s*(?:no+|nope|nah|yes|yeah|yep)\b[\s,.]*/i, '').replace(/\b(?:it'?s|there(?:'s| is| are)|we have|i have|actually)\b/gi, ' ');
    const n = halfBathsSaid(bare, true) ?? readBathroomAnswer(bare) ?? extractBathroomCount(bare);
    return n === null ? null : String(n);
  }
  if (!(field in NUMBERS) && field !== 'ceilingHeight') return null;
  const numbers = text.toLowerCase().replace(/(\d),(\d{3})/g, '$1$2').replace(/\b[a-z]+\b/g, (w) => WORD_NUMBERS[w] ?? w).match(/\d+/g);
  if (field === 'ceilingHeight') {
    if (/vaulted|cathedral/i.test(text)) return 'vaulted_mixed';
    const ft = numbers?.length === 1 ? Number(numbers[0]) : 0;
    return ft === 8 ? 'standard' : ft === 9 ? 'nine_foot' : ft === 10 || ft === 11 ? 'ten_plus' : ft >= 12 ? 'twelve_plus' : null;
  }
  return numbers?.length === 1 ? numbers[0] : null;
}

/** The reply to a mismatch question: the value to use, 'keep' what was recorded, or null when it can't be read. */
export function readCheckAnswer(m: Mismatch, text: string): { value: string } | 'keep' | null {
  const stated = statedValue(m.field, text);
  if (stated !== null) return { value: stated };
  const t = text.trim().toLowerCase();
  const asksYesNo = m.field in SURFACES || m.field in ROOMS || m.field === 'addedWork';
  // "no, leave them in" / "yes include it" answer the job question by what they ask for, not by the first word
  if (asksYesNo && /\b(?:leave (?:it|them) out|skip|don'?t (?:paint|include)|exclude|remove|take (?:it|them) (?:out|off))\b/.test(t)) return { value: 'no' };
  if (asksYesNo && /\b(?:include|keep (?:it|them) in|leave (?:it|them) in|paint (?:it|them))\b/.test(t)) return { value: 'yes' };
  if (/^(?:yes|yeah|yea|yep|yup|correct|right|that'?s (?:right|correct)|sure|exactly|please do|ok(?:ay)?)\b/.test(t)) return { value: m.value };
  if (/^(?:no+|nope|nah|keep|leave it|what you have|you(?:'ve| have) (?:it|got it) right)\b/.test(t)) return 'keep';
  return null;
}
