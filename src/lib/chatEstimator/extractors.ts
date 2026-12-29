// ============================================================================
// Free-text extractors
// ============================================================================
// Parse natural-language messages for facts that fill the EstimatorContext.
// Every extractor is forgiving — if it can't find the signal, it returns
// `null` and the chat engine will ask a follow-up question.
// ============================================================================

import { isMultiUnitText } from './details';
import type { EstimatorContext } from '../types';

export interface ExtractResult {
  /** Fields to merge into the context. */
  patch: Partial<EstimatorContext>;
  /** Human-readable summary of what we picked up, for the bot's acknowledgement line. */
  acknowledgements: string[];
}

const NUMBER_WORDS: Record<string, number> = {
  one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9, ten: 10,
  eleven: 11, twelve: 12, dozen: 12, couple: 2, 'a couple': 2, several: 3, 'a few': 3, few: 3,
};

function parseIntLoose(s: string): number | null {
  const cleaned = s.replace(/,/g, '').trim().toLowerCase();
  if (/^\d+$/.test(cleaned)) return parseInt(cleaned, 10);
  if (NUMBER_WORDS[cleaned] !== undefined) return NUMBER_WORDS[cleaned];
  return null;
}

export function extractZip(text: string): string | null {
  // ("nine one nine four one" and "9 1 9 4 1" are what a speech engine often returns for a ZIP)
  const m = spokenDigitsToNumbers(text, 5).match(/\b(\d{5})(?:-\d{4})?\b/);
  return m ? m[1] : null;
}

export function extractSquareFeet(text: string): number | null {
  // "1500 sqft", "2,000 sq ft", "about 1800 square feet"
  const m = text.match(/(\d{1,2}[,.]?\d{3}|\d{2,4})\s*(?:sq\s*ft|square\s*f(?:ee|oo)t|sqft|sf)\b/i);
  if (!m) return null;
  const n = parseInt(m[1].replace(/[,.]/g, ''), 10);
  return isFinite(n) && n > 100 && n < 50000 ? n : null;
}

/**
 * "I have two bedrooms and five doors" names two ROOMS to paint, not a two-bedroom home. A count of bedrooms (plural, no home word, no bath count, no "bd/br")
 * is the rooms; "a 2 bedroom house", "2 bed 1 bath" and "2 bedrooms, 900 sq ft apartment" describe the place.
 */
export function bedroomsAsRooms(text: string): number | null {
  const t = text.toLowerCase();
  const m = /\b(\d{1,2}|one|two|three|four|five)\s+bedrooms\b/.exec(t);
  if (!m) return null;
  if (/\b(?:house|home|apartment|apt|condo|townhouse|townhome|duplex|unit|cottage|bungalow|flat|studio)\b/.test(t)) return null;
  if (/\b(?:\d+(?:\.\d)?|one|two|three|four|five)\s*(?:-|\s)?\s*(?:full\s+)?(?:bath(?:room)?s?|ba)\b/.test(t)) return null;
  if (/\b\d+\s*(?:bed|bd|br)\b/.test(t)) return null;
  const n = parseIntLoose(m[1]);
  return n && n >= 1 && n <= 5 ? n : null;
}

export function extractBedroomCount(text: string): number | null {
  const m = text.match(/(\d+|one|two|three|four|five|six|seven)\s*(?:-|\s)?\s*(?:bed(?:room)?s?|br)\b/i);
  if (!m) return null;
  return parseIntLoose(m[1]);
}

const COUNT = '(?:[1-9]|one|two|three|four|five|six)';

/** A half bath said on top of a count ("1 and a half", "one in a half", "1 1/2", "1½", "one full and one half"), rewritten as "1.5". */
function joinHalfBaths(text: string): string {
  const num = (s: string) => parseIntLoose(s) ?? 1;
  return text
    .replace(/\b(?:a|one)\s+bath(?:room)?\s+and\s+a\s+half\b/gi, '1.5 bath')
    // "one full and one half", "2 full baths 1 half bath": two or more half baths are each a room of their own
    .replace(new RegExp(`\\b(${COUNT})\\s*full\\s*(?:bath(?:room)?s?\\s*)?(?:,\\s*|and\\s+|plus\\s+|&\\s*)?(${COUNT}|an?)\\s+half(?:[\\s-]*bath(?:room)?s?)?\\b`, 'gi'), (all, full: string, half: string) =>
      `${num(half) > 1 ? num(full) + num(half) : `${num(full)}.5`}${/bath(?:room)?s?$/i.test(all) ? ' bath' : ''}`)
    .replace(new RegExp(`\\b(${COUNT})(?:\\s*(?:and|in|&)\\s*(?:(?:a|an|one)\\s+)?(?:half\\b|1/2|½)|\\s*(?:1/2|½)|\\s+point\\s+five\\b)`, 'gi'), (_all, n: string) => `${num(n)}.5`);
}

/** The reply to "how many bathrooms?" when it is just the number: "2", "1 and a half", "there's two and a half", "just a half bath". */
export function readBathroomAnswer(text: string): number | null {
  const said = bathAnswer(text);
  return said === null ? null : Math.ceil(said);
}

function bathAnswer(text: string): number | null {
  const t = joinHalfBaths(text.toLowerCase())
    .replace(/\b(?:um+|uh+|ok(?:ay)?|so|well|yes|yeah|just|only|about|we have|we've got|i have|there(?:'s| is| are)|it(?:'s| is| has)|that'?s|i think|probably|in total|total|of them|full|bath(?:room)?s?)\b/g, ' ')
    .replace(/[,!?]|\.(?!\d)/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  if (/^(?:(?:a|one|1) )?half$/.test(t)) return 0.5;
  const m = new RegExp(`^(${COUNT}(?:\\.5)?)$`).exec(t);
  if (!m) return null;
  return parseIntLoose(m[1]) ?? parseFloat(m[1]);
}

/** "2 bed 1 bath", "a 2 bedroom, 2.5 bath house" — a half bath counts as a whole bathroom to paint, not half of one. */
export function extractBathroomCount(text: string): number | null {
  const said = bathSentence(text);
  return said === null ? null : Math.ceil(said);
}

function bathSentence(text: string): number | null {
  const m = joinHalfBaths(text).match(/(\d+(?:\.5)?|one|two|three|four|five|six)\s*(?:-|\s)?\s*(?:full\s+)?(?:bath(?:room)?s?|ba)\b/i);
  if (!m) return null;
  return parseIntLoose(m[1]) ?? (m[1].includes('.5') ? parseFloat(m[1]) : null);
}

/** The customer's own figure when it has a half in it (1.5 for "one and a half"), else null. `asked`: the reply to "how many bathrooms?". */
export function halfBathsSaid(text: string, asked = false): number | null {
  const said = (asked ? bathAnswer(text) : null) ?? bathSentence(text);
  return said !== null && said % 1 !== 0 ? said : null;
}

/** How a bathroom count is read back: "1½" when that is what was said, though it is priced as 2 rooms. */
export function bathroomLabel(count: number, said?: number | null): string {
  return said && Math.ceil(said) === count ? `${Math.floor(said) || ''}½` : String(count);
}

const STORY_WORDS: Record<string, number> = { single: 1, one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9, ten: 10, eleven: 11, twelve: 12 };

/** How many stories a building has: "two story", "4 story apartment complex", "a 12-storey tower", "5 floors" (only of a building). */
export function extractStories(text: string): number | null {
  const t = text.toLowerCase();
  const m = t.match(/\b(\d{1,2}|single|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve)[\s-]*stor(?:y|ey|ies)\b/)
    || t.match(/\b(\d{1,2}|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve)[\s-]*floors?[\s-]*(?:building|complex|apartment|tower|house|home|property)\b/)
    // "one level", "two levels", "single floor": what a customer says to "one story or two?"
    || t.match(/\b(\d|single|one|two|three)[\s-]*(?:levels?|floors?)\b(?![\s-]*(?:of|above|below|up|down))/);
  if (!m) return null;
  const n = /^\d/.test(m[1]) ? parseInt(m[1], 10) : STORY_WORDS[m[1]];
  return n >= 1 && n <= 40 ? n : null;
}

export function extractProjectType(text: string): 'interior' | 'exterior' | 'both' | null {
  const lower = text.toLowerCase();
  // what the customer rules out ("no exterior", "not the outside", "not talking about the siding") is not what they want
  const NEG = /\b(?:no|not|without|skip|nothing|never|don'?t (?:need|want|do)|isn'?t|aren'?t)\b(?: (?:talking|doing|painting|asking) about)?\s+(?:the\s+|any\s+)?/;
  const outsideWords = '(?:exteriors?|outside|outdoors?|siding|stucco)';
  const insideWords = '(?:interiors?|inside|indoors?)';
  const negatedExterior = new RegExp(NEG.source + outsideWords + '\\b').test(lower);
  const negatedInterior = new RegExp(NEG.source + insideWords + '\\b').test(lower);
  const t = lower.replace(new RegExp(NEG.source + outsideWords + '\\b', 'g'), ' ').replace(new RegExp(NEG.source + insideWords + '\\b', 'g'), ' ');
  const hasIn = /\b(interior|inside|indoors?|inside the house|inside the home)\b/.test(t);
  const hasEx = /\b(exterior|outside|outdoors?|outside the house|siding|stucco)\b/.test(t);
  if (negatedExterior && !hasEx && !hasIn) return 'interior';
  if (negatedInterior && !hasIn && !hasEx) return 'exterior';
  if (hasIn && hasEx) return 'both';
  if (/\b(?:inside and out|in and out|inside & out|inside\/outside)\b/.test(t)) return 'both';
  if (/\b(both\s+(?:interior|inside)\s+and\s+(?:exterior|outside))\b/.test(t)) return 'both';
  if (hasEx) return 'exterior';
  if (hasIn) return 'interior';
  // "Rental unit", "apartment", "condo", etc. — landlords/property managers
  // repainting a single dwelling unit overwhelmingly mean the interior.
  if (extractUnitContext(text).impliesInterior && !isMultiUnitText(text)) return 'interior';
  // Implicit: "paint my house" without qualifier usually means interior in DIY contexts, but don't assume.
  return null;
}

export function extractProjectCondition(
  text: string,
): 'repaint' | 'new_construction' | 'renovation' | null {
  const t = text.toLowerCase();
  if (/\b(new construction|newly built|just built|new build|new home)\b/.test(t)) return 'new_construction';
  if (/\b(renovat|remodel|just finished|we're redoing|gutted|new drywall|drywall just went up|contractor just)\b/.test(t)) return 'renovation';
  if (/\b(repaint|previously painted|re-?paint|refresh|already painted)\b/.test(t)) return 'repaint';
  return null;
}

/**
 * Strip quantified bed/bath counts ("2 bed", "1 bath", "3 bedrooms", "2.5 ba")
 * out of the text before room detection runs. Without this, a plain count
 * like "2 bed 1 bath" gets misread by the bathroom pattern below as a
 * specific single-bathroom callout, which wrongly locks the scope to "one
 * room" instead of "the whole place."  Named/qualified mentions like "master
 * bath" or "the bathroom" are untouched since they have no leading count.
 */
function stripQuantifiedBedBath(original: string): string {
  // "one and a half bath" is one count: it is stripped whole, never read as naming the half bath as a room
  const joined = joinHalfBaths(original);
  const text = /\d\.5[\s-]*(?:full\s+)?(?:bath|ba\b)/i.test(joined) ? joined : original;
  const NUM = '(?:\\d+(?:\\.\\d)?|one|two|three|four|five|six|seven|eight|nine|ten)';
  const BED = '(?:bed(?:room)?s?|br|bd)';
  const BATH = '(?:bath(?:room)?s?|ba)';
  const hasBedCount = new RegExp('\\b' + NUM + '\\s*(?:-|\\s)?\\s*' + BED + '\\b', 'i').test(text);
  const homeWords = /\b(house|home|apartment|condo|townhouse|townhome|unit|place|sq\.?\s?ft|square f)/i.test(text);
  // "Two bathrooms (one 5x8, one 8x10)" is two rooms, not a size description; likewise "one bedroom 12x14" is one room.
  const keepBaths = !hasBedCount && !homeWords;
  const oneRoomWithDims = new RegExp('\\b(?:one|1)\\s*(?:-|\\s)?\\s*bed(?:room)?\\s+\\d{1,2}\\s*(?:x|by|×)\\s*\\d{1,2}\\b', 'i').test(text) && !homeWords;
  const parts: string[] = [];
  if (!oneRoomWithDims && !bedroomsAsRooms(text)) parts.push(BED);
  if (!keepBaths) parts.push(BATH);
  if (parts.length === 0) return text;
  return text.replace(new RegExp('\\b' + NUM + '\\s*(?:-|\\s)?\\s*(?:' + parts.join('|') + ')\\b', 'gi'), ' ');
}

export function extractRooms(text: string): string[] {
  const t = text.toLowerCase();
  const found: string[] = [];
  const map: Array<[RegExp, string]> = [
    [/\bmaster\s+bed(?:room)?\b/, 'master_bedroom'],
    [/\b(?:second|2nd|guest|kids?)\s+bed(?:room)?\b/, 'bedroom_2'],
    [/\b(?:third|3rd)\s+bed(?:room)?\b/, 'bedroom_3'],
    [/\bliving\s+(?:room|area)\b/, 'living_room'],
    [/\b(?:two|2|both|three|3)\s+(?:full\s+)?bath(?:room)?s\b/, 'bathroom_master'],
    [/\b(?:two|2|both|three|3)\s+(?:full\s+)?bath(?:room)?s\b/, 'bathroom_2'],
    [/\bnursery\b|\bbaby(?:'s)?\s+room\b|\bkid'?s?\s+room\b|\bplay\s*room\b/, 'bedroom_3'],
    [/\bguest\s+room\b/, 'bedroom_2'],
    [/\bsun\s*room\b|\bfour[\s-]season\b|\bscreened[\s-]in\b|\brec(?:reation)?\s+room\b|\bbasement\b|\battic\b|\bloft\b|\bman\s*cave\b|\bgame\s+room\b|\bhome\s+theat(?:er|re)\b/, 'bonus_room'],
    [/\bfamily\s+room\b/, 'bonus_room'],
    [/\bbonus\s+room\b/, 'bonus_room'],
    [/\bdining\s+room\b/, 'dining_room'],
    [/\bkitchen\b/, 'kitchen'],
    [/\bmaster\s+bath(?:room)?\b/, 'bathroom_master'],
    [/\bhalf\s+bath(?:room)?\b|\bpowder\s+room\b/, 'bathroom_3'],
    [/\bbath(?:room)?\b/, 'bathroom_2'],
    [/\boffice\b(?!\s*(?:building|complex|tower|park|space|suite))|\bden\b|\bstudy\b/, 'office'],
    [/\blaundry\b|\bmud(?:room| room)\b/, 'laundry'],
    [/\bhall(?:way)?\b|\bcorridor\b/, 'hallway'],
    [/\bentry(?:way)?\b|\bfoyer\b/, 'entryway'],
    [/\bgarage\b(?!\s+doors?)/, 'garage'],
  ];
  for (const [re, key] of map) {
    if (re.test(t) && !found.includes(key)) found.push(key);
  }
  // Bare "bedroom"/"bed" with no qualifier (no master/second/third/guest/kids
  // prefix) isn't caught by any pattern above — checked last, and only added
  // if no bedroom was already found, so "master bedroom" doesn't also get
  // counted as a second, unqualified bedroom.
  const asRooms = bedroomsAsRooms(text);
  if (asRooms && !found.some((r) => r === 'master_bedroom' || r.startsWith('bedroom'))) {
    for (const r of ['master_bedroom', 'bedroom_2', 'bedroom_3', 'bedroom_4', 'bedroom_5'].slice(0, asRooms)) found.push(r);
  } else if (/\bbed(?:room)?s?\b/.test(t) && !found.some((r) => r === 'master_bedroom' || r.startsWith('bedroom'))) {
    found.push('bedroom_3');
  }
  return found;
}

/**
 * What the cabinets are finished with now, from what the customer says about them (null = nothing said). `answering` is true when the reply is the answer to the
 * "already painted? bare, stained or primed?" question, where a plain "yes" means painted and a plain "no" or "not sure" is priced as stained wood (the likelier of
 * the unpainted finishes, and the dearer to prep).
 */
export function extractCabinetFinish(text: string, answering: boolean): string | null {
  const whole = text.toLowerCase();
  const about = answering || /\bcabinet|\bcabinetry|\bvanit(?:y|ies)/.test(whole);
  if (!about) return null;
  // "painted doors but stained cabinets": only the part about the cabinets counts
  const parts = whole.split(/[,;.]|\bbut\b|\bwhile\b|\bwhereas\b/);
  const cabinetWord = /\bcabinet|\bcabinetry|\bvanit(?:y|ies)/;
  const otherSurface = /\b(?:doors?|trim|base ?boards?|walls?|ceilings?|windows?)\b/;
  // the clause about the cabinets, and the one right after it when that one is not about something else ("kitchen cabinets painted, they are stained oak")
  const t = answering ? whole : parts.filter((c, k) => cabinetWord.test(c) || (k > 0 && cabinetWord.test(parts[k - 1]) && !otherSurface.test(c))).join(' ');
  if (/\b(?:laminate|melamine|thermofoil|formica|rta|ikea)\b/.test(t)) return 'laminate';
  if (/\b(?:pre-?primed|already primed|factory[- ]primed|primed already|primed but)\b/.test(t)) return 'primed';
  if (/\b(?:bare|raw|unfinished|unpainted|never (?:been )?(?:painted|finished)|new wood|just the wood)\b/.test(t)) return 'bare_wood';
  if (/\b(?:stained|varnish(?:ed)?|lacquer(?:ed)?|poly(?:urethane)?d?|natural wood|wood grain|honey oak|oak|cherry|maple|mahogany|walnut|hickory|dark wood|wood finish)\b/.test(t)) return 'stained';
  if (/\b(?:previously painted|already (?:been )?painted|painted (?:before|already|white|in the past)|were painted|are painted|painted cabinets|currently painted|repaint(?:ing)? (?:the |my )?(?:cabinets|vanit)|(?:has|have|had) been painted)\b/.test(t)) return 'painted';
  if (answering) {
    if (/^\s*(?:yes|yeah|yep|yup|they are|they were|painted|it is|it was)\b/.test(t)) return 'painted';
    if (/^\s*(?:no|nope|nah|not painted|not sure|i don'?t know|dont know|unsure|no idea|not really)\b/.test(t)) return 'stained';
  }
  return null;
}

/** The current finish of one kind of wood trim or door, from a bit of text about it (null = nothing said). */
function woodFinishOf(t: string): string | null {
  if (/\b(?:pre-?primed|already primed|factory[- ]primed|primed already)\b/.test(t)) return 'primed';
  if (/\b(?:bare|raw|unfinished|unpainted|never (?:been )?(?:painted|finished)|new wood)\b/.test(t)) return 'bare_wood';
  if (/\b(?:stained|varnish(?:ed)?|lacquer(?:ed)?|poly(?:urethane)?d?|natural wood|wood grain|honey oak|oak|cherry|maple|mahogany|walnut|hickory|dark wood|wood finish)\b/.test(t)) return 'stained';
  if (/\b(?:previously painted|already (?:been )?painted|painted (?:before|already|white|in the past)|were painted|are painted|currently painted|(?:has|have|had) been painted|painted)\b/.test(t)) return 'painted';
  return null;
}

/**
 * What the baseboards/trim and the interior doors are finished with now. Said about one of them ("stained oak doors, painted baseboards") it applies to that one; in
 * answer to the question about them (`answering`), an answer that names neither applies to both ("all painted", "bare wood", a plain "yes", and a plain "no" or
 * "not sure" is priced as stained wood).
 */
export function extractTrimDoorFinish(text: string, answering: boolean): { trim: string | null; door: string | null } {
  const out: { trim: string | null; door: string | null } = { trim: null, door: null };
  const clauses = text.toLowerCase().split(/[,;.]|\bbut\b|\bwhile\b|\bwhereas\b|\band the\b/);
  let general: string | null = null;
  // "the trim and the doors are already painted": the clause naming the trim has no finish of its own, the next one does, and it covers both
  let named: { trim: boolean; door: boolean } | null = null;
  for (const c of clauses) {
    const f = woodFinishOf(c);
    const trim = /\b(?:base ?boards?|trim|molding|moulding|casings?|crown)\b/.test(c);
    const door = /\bdoors?\b/.test(c);
    if (!f) { named = trim || door ? { trim, door } : null; continue; }
    // (only when the words are about how things ARE: "trim, doors and closets painted" is what they want done, not what they have)
    const aboutNow = f !== 'painted' || /\b(?:already|currently|are|were|is|was|been|before)\b/.test(c);
    if (named && aboutNow) {
      if (named.trim && !out.trim) out.trim = f;
      if (named.door && !out.door) out.door = f;
      named = null;
    }
    if (trim) out.trim = f;
    if (door) out.door = f;
    if (!trim && !door && answering) general = f;
  }
  if (answering && !out.trim && !out.door && !general) {
    const t = text.toLowerCase();
    if (/^\s*(?:yes|yeah|yep|yup|they are|they were|it is|it was)\b/.test(t)) general = 'painted';
    else if (/^\s*(?:no|nope|nah|not painted|not sure|i don'?t know|dont know|unsure|no idea|not really)\b/.test(t)) general = 'stained';
  }
  if (general) { out.trim = out.trim ?? general; out.door = out.door ?? general; }
  // "yes all the trim is painted": the doors are part of the trim in this job, so "all" covers them too
  if (answering && out.trim && !out.door && /\b(?:all|every|everything|whole|all of it)\b/.test(text.toLowerCase())) out.door = out.trim;
  return out;
}

export function extractCabinets(text: string): { yes: boolean; locations: string[] } {
  const t = text.toLowerCase();
  // "no cabinets", "not the cabinets", "without the vanity" rule them out
  const negated = /\b(?:no|not|without|except|excluding|skip|don'?t (?:paint|do|need)(?: the)?)\s+(?:the\s+|any\s+|our\s+)?(?:\w+\s+)?(?:cabinets?|cabinetry|vanit(?:y|ies))\b/.test(t);
  const mentioned = /\bcabinet|\bvanit(?:y|ies)/.test(t) && !negated;
  if (!mentioned) return { yes: false, locations: [] };
  const locations: string[] = [];
  if (/\bkitchen\b/.test(t)) locations.push('kitchen');
  if (/\bbath(?:room)?\s+(?:vanit|cabinet)/.test(t) || /\bvanit(?:y|ies)\b/.test(t)) locations.push('bathroom');
  if (/\blaundry\b.*\bcabinet/.test(t)) locations.push('laundry');
  if (locations.length === 0) locations.push(/\bbath/.test(t) ? 'bathroom' : 'kitchen'); // default assumption when cabinets mentioned
  return { yes: true, locations };
}

export function extractColorChange(text: string): 'same' | 'different' | 'dramatic' | null {
  const t = text.toLowerCase();
  // "walls same color, ceiling dark to light": the dramatic change belongs to the ceiling, not the walls
  if (/\bceilings?\b[^.;\n]{0,45}?(dark(?:er)?\s+to\s+(?:light|white)|light(?:er)?\s+to\s+dark|dramatic)/.test(t) && /\bwalls?\b[^.;\n]{0,30}?(same\s+(?:\w+\s+)?colou?r|staying|keep|no\s+change)/.test(t)) return 'same';
  if (/\b(dark\s+to\s+light|light\s+to\s+dark|black\s+to\s+white|white\s+to\s+black|dramatic(?:ally)?\s+(?:change|different))\b/.test(t)) return 'dramatic';
  if (/\b(different\s+color|new\s+color|change\s+the\s+color|changing\s+color|different\s+one|something\s+(?:new|different)|a\s+(?:new|different)\s+(?:shade|one|paint)|going\s+(?:from\s+[\w\s-]{2,30}\s+)?to\s+(?:a\s+|an\s+)?(?:\w+\s+)?(?:white|grey|gray|beige|tan|blue|green|navy|black|red|yellow|cream|color|shade|dark|light|darker|lighter|bold|brighter)|changing\s+(?:it\s+)?(?:from\s+[\w\s-]{2,30}\s+)?to|switching\s+to|painting\s+it\s+(?:a\s+)?(?:new|different)|repainting\s+(?:it\s+)?(?:a\s+)?(?:new|different))\b/.test(t)) return 'different';
  if (/\b(same\s+(?:\w+\s+)?colou?r|same\s+(?:white|beige|grey|gray|tan|cream)|match(?:ing)?\s+(?:the\s+)?(?:existing|current)|keep(?:ing)?\s+(?:the\s+)?(?:same|current|existing)|no\s+colou?r\s+change|not\s+changing\s+(?:the\s+)?colou?r|staying\s+(?:the\s+)?same|just\s+(?:a\s+)?(?:fresh coat|refresh|touch[\s-]?up))\b/.test(t)) return 'same';
  return null;
}

/** Natural phrase describing the DEFAULT assumption behind a "different
 * color" answer, so the acknowledgement invites correction if the reality is
 * more nuanced ("OK, one different color for the whole house" rather than a
 * silent, unstated assumption). Adapts to whatever the property's been
 * described as so far. */
function colorScopeAckPhrase(ctx: EstimatorContext): string {
  if (ctx.interiorScope === 'specific_rooms') return 'for those rooms';
  if (ctx.propertyType === 'rental' || ctx.propertyType === 'multi_unit') return 'for the whole unit';
  if (ctx.propertyType === 'residential') return 'for the whole house';
  return 'for the whole place';
}

/**
 * Refines the default "different color = one new color, whole space"
 * assumption once a customer volunteers more detail unprompted — e.g. "most
 * of the house, but 2 bedrooms are staying the same", "several different
 * colors", "one main color with accent walls". Deliberately NOT a standing
 * question: most jobs really are one color for the whole space, so this only
 * reacts to free text the customer offers on their own. When what they said
 * is itself ambiguous (a color count or "accent wall" mention with no further
 * detail), `needsClarification` drives a one-off reactive follow-up — see
 * topics.ts `color_scope_clarify` — rather than a mandatory question that
 * would trigger on every conversation.
 */
export function extractColorScope(text: string): {
  scope?: 'whole_house' | 'most_of_house' | 'some_rooms' | 'accent_only' | 'multiple_colors';
  excludedRoomCount?: number;
  colorCount?: number;
  accentWalls?: boolean;
  needsClarification?: 'color_count' | 'color_locations';
} {
  const t = text.toLowerCase();
  const out: ReturnType<typeof extractColorScope> = {};

  // "2 bedrooms are staying the same/original color" / "except 2 rooms"
  const excludeStaying = t.match(
    /\b(\d+|one|two|three|four|five|six)\s+(?:bed)?rooms?\s+(?:is|are)?\s*(?:staying|stay|keeping|remaining)\s+(?:the\s+)?(?:same|original)/,
  );
  // ("except 2 bedrooms" in an answer about ceiling height is about the ceilings, not the color)
  const excludeExcept = /\bceilings?\b|\bheight\b|\bhigher\b|\btaller?\b|\bvaul?ted\b/.test(t) && !/\bcolou?rs?\b|\bpaint(?:ed)?\b/.test(t) ? null : t.match(/\bexcept\s+(\d+|one|two|three|four|five|six)\s+(?:bed)?rooms?\b/);
  const excludeMatch = excludeStaying ?? excludeExcept;
  if (excludeMatch) {
    const n = parseIntLoose(excludeMatch[1]);
    if (n) {
      out.excludedRoomCount = n;
      out.scope = 'most_of_house';
    }
  }

  if (/\b(most of the house|most rooms|most of the place|most of the unit)\b/.test(t)) {
    out.scope = out.scope ?? 'most_of_house';
  }
  if (
    /\b(the whole house|entire house|every room|whole place|whole unit|everywhere)\b.{0,25}\b(different|new)\s+colors?\b/.test(t) ||
    /\b(different|new)\s+colors?\b.{0,25}\b(the whole house|entire house|every room|whole place|whole unit|everywhere)\b/.test(t)
  ) {
    out.scope = 'whole_house';
  }

  // A specific count ("3 different colors", "four colors total") resolves
  // any ambiguity outright. A vague count ("several", "multiple", "a few")
  // does not — that's exactly the case worth a quick follow-up for.
  const countedColors = t.match(/\b(\d+|two|three|four|five|six|seven|eight)\s+(?:different\s+)?colors?\b/);
  if (countedColors) {
    const n = parseIntLoose(countedColors[1]);
    if (n) {
      out.colorCount = n;
      out.scope = 'multiple_colors';
    }
  } else if (/\b(several|multiple|a few|many)\s+(?:different\s+)?colors?\b/.test(t)) {
    out.scope = 'multiple_colors';
    out.needsClarification = 'color_count';
  }

  // "one main color with accent walls" / "main color plus an accent wall" —
  // the bulk of the space is a single (possibly unchanged) color, and only
  // the accent wall(s) actually differ, which is priced as its own line item
  // elsewhere rather than the blanket "different color" surcharge.
  if (
    /\b(one|a|single)\s+main\s+colou?r\b.{0,25}\baccent\s+walls?\b/.test(t) ||
    /\bmain\s+colou?r\b.{0,15}(?:plus|with|and)\b.{0,10}\baccent\s+walls?\b/.test(t)
  ) {
    out.scope = 'accent_only';
    out.accentWalls = true;
    if (!/\b(bedroom|living room|kitchen|dining|bathroom|hallway|office|entryway)\b/.test(t)) {
      out.needsClarification = 'color_locations';
    }
  }

  return out;
}

export function extractSidingType(
  text: string,
  answeringSiding = false,
): 'stucco' | 'wood' | 'vinyl' | 'hardie' | 'brick' | 'stone' | 'aluminum' | null {
  const t = text.toLowerCase();
  if (/\bstucco\b/.test(t)) return 'stucco';
  if (/\bhardi(?:e)?\s*board\b|\bhardiplank\b|\bfiber\s+cement\b/.test(t)) return 'hardie';
  if (/\baluminum\s+siding\b/.test(t)) return 'aluminum';
  if (/\bconcrete\s+block\b|\bcinder\s*block\b|\bcmu\b|\bconcrete\s+masonry\b/.test(t)) return 'stucco';
  if (/\bwood\s+siding\b|\bclapboard\b|\bshingle|\bshiplap\b|\bboard\s+and\s+batten\b/.test(t)) return 'wood';
  if (/\bvinyl\s+siding\b/.test(t)) return 'vinyl';
  if (/\bbrick\b/.test(t)) return 'brick';
  if (/\bstone\b/.test(t)) return 'stone';
  // right after "what's it made of?" a bare material is the answer
  if (answeringSiding) {
    if (/\bwood(?:en)?\b/.test(t)) return 'wood';
    if (/\bvinyl\b/.test(t)) return 'vinyl';
    if (/\b(?:aluminum|aluminium|metal)\b/.test(t)) return 'aluminum';
  }
  return null;
}

/** The trim is almost never the same material as the siding (a stucco or brick house still usually has wood trim), so it's asked and read separately. */
export function extractTrimMaterial(
  text: string,
  answeringTrimMaterial = false,
): 'wood' | 'aluminum' | 'vinyl' | 'stucco' | null {
  const t = text.toLowerCase();
  if (/\b(?:stucco|cement)\s*(?:pop[\s-]?outs?|trim|surrounds?)\b|\bpop[\s-]?outs?\b/.test(t)) return 'stucco';
  if (/\bwood(?:en)?\s*trim\b/.test(t)) return 'wood';
  if (/\b(?:aluminum|aluminium)\s*trim\b/.test(t)) return 'aluminum';
  if (/\bvinyl\s*trim\b/.test(t)) return 'vinyl';
  // right after "what's the trim made of?" a bare material is the answer
  if (answeringTrimMaterial) {
    if (/\bwood(?:en)?\b/.test(t)) return 'wood';
    if (/\bvinyl\b/.test(t)) return 'vinyl';
    if (/\b(?:aluminum|aluminium|metal)\b/.test(t)) return 'aluminum';
    if (/\bstucco\b/.test(t)) return 'stucco';
  }
  return null;
}

export function extractCeilingType(text: string): 'flat' | 'popcorn' | 'vaulted' | null {
  const t = text.toLowerCase();
  if (/\bpopcorn\s+ceiling/.test(t)) return 'popcorn';
  // (height — "high ceilings" — is a separate setting; only a vaulted/cathedral shape changes the ceiling type)
  if (/\bvaulted\s+ceiling|\bcathedral\s+ceiling/.test(t)) return 'vaulted';
  if (/\bflat\s+ceiling|\bsmooth\s+ceiling/.test(t)) return 'flat';
  return null;
}

export function extractDamageSignals(text: string): {
  wallpaper: boolean;
  holes: boolean;
  rot: boolean;
  damage: boolean;
  heavyPrep: boolean;
  popcornRemoval: boolean;
} {
  const t = text.toLowerCase();
  return {
    wallpaper: /\bwallpaper\b/.test(t),
    // \s* (not a literal space) so compound phrasing like "nailholes" or
    // "nailhole" — very common in casual typing — matches just as well as
    // "nail holes".
    holes: /\b(holes?|nail\s*holes?|patch|dent)\b/.test(t),
    rot: /\b(wood rot|dry rot|rotting|rotten)\b/.test(t),
    // "needs repairs"/"needs fixing"/"needs work" are the most natural way
    // to answer "what's the condition, does it need repairs?" — none of
    // these were previously matched anywhere, so that answer silently fell
    // through and the condition topic kept re-asking.
    damage: /\b(damage|damaged|cracks?|peeling|chipping|failing paint|repairs?|needs (?:fixing|work)|fixer[\s-]?upper)\b/.test(t),
    heavyPrep: /\b(needs a lot of prep|extensive prep|tons of prep|lots of repairs?)\b/.test(t),
    // Distinct from just "popcorn ceiling" (extractCeilingType) existing —
    // this is specifically about SCRAPING IT OFF, real prep labor with its
    // own line item (see estimateEngine.ts's prepWork.includes('popcorn_removal')).
    // Previously nothing ever set this — not this regex path, and not the
    // LLM schema either (no enum value existed for it) — so "popcorn
    // ceilings removed" was either silently dropped or, worse, sometimes
    // mis-tagged by the LLM as the closest-sounding wrong option in its
    // prepWork enum ("wallpaper_removal"), charging for prep work that was
    // never requested while never charging for the real removal labor.
    popcornRemoval: /\bpopcorn\b[^.?!]{0,30}\b(remov(?:e|ed|ing|al)|scrap(?:e|ed|ing))\b|\b(remov(?:e|ed|ing|al)|scrap(?:e|ed|ing))\b[^.?!]{0,30}\bpopcorn\b/.test(t),
  };
}

export function extractAccessSignals(text: string): {
  occupied: boolean;
  furnished: boolean;
  vacant: boolean;
  asap: boolean;
} {
  const t = text.toLowerCase();
  // "it's not vacant, we live here": a negated "vacant" or "empty" means someone is there
  const notVacant = /\b(?:not|isn'?t|is not|no longer|wasn'?t)\s+(?:vacant|empty)\b/.test(t);
  return {
    // Bare "occupied" matters here, not just descriptive phrasing — it's
    // literally one of this topic's own suggested chip labels ("Vacant" /
    // "Furnished" / "Occupied"), so a customer just answering with that
    // exact word must register, not just longer phrases like "we live here".
    occupied: notVacant || /\b(occupied|we live|i live|living here|lived[\s-]?in|live in it|we'?re still (?:here|in)|kids at home|pets at home|people living)\b/.test(t),
    furnished: /\b(furnished|furniture in|moved in|all our stuff)\b/.test(t),
    vacant: !notVacant && /\b(vacant|empty|no one lives|not moved in|before we move)\b/.test(t),
    asap: /\b(asap|urgent|as soon as possible|this week|by (?:next )?weekend|rush)\b/.test(t),
  };
}

/**
 * Ownership/property type — rentals and multi-unit buildings price
 * differently from an owner-occupied home (rentals don't need showroom-
 * perfect finish; multi-unit work gets a volume discount; commercial has
 * different insurance/scheduling overhead).
 */
export function extractPropertyType(text: string): 'residential' | 'rental' | 'multi_unit' | 'commercial' | null {
  const t = text.toLowerCase();
  if (/\b(multi[\s-]?unit|apartment (?:complex|building)|\d+[\s-]?unit building|several units|multiple units|(?:[2-9]|\d{2,3})\s+(?:(?!bed)\w+[\s-]+){0,3}units?\b|property manager)\b/.test(t)) {
    return 'multi_unit';
  }
  if (isMultiUnitText(t)) return 'multi_unit';
  if (/\b(restaurant|cafe|coffee shop|bakery|salon|barber ?shop|spa|gym|fitness|church|chapel|clinic|dental|dentist|medical (?:office|practice)|warehouse|retail|storefront|boutique|showroom|brewery|daycare|day care|our business|my business|our store|my store|our shop|my shop|our office|my office suite|(?:own|run|manage|operate) (?:a |an |our |my |the )?(?:small |little |new |busy |medical |dental |law )?(?:office|shop|store)s?\b(?! (?:room|at home))|(?:the|our) (?:small |new )?(?:office|shop|store)\b)\b/.test(t) && !/\bhome office\b|\boffice room\b|\bguest\b/.test(t)) {
    return 'commercial';
  }
  if (/\b(commercial (?:space|property|building)|office (?:space|building|park|tower|suite|complex)|retail (?:store|space)|warehouse|storefront)\b/.test(t)) {
    return 'commercial';
  }
  if (
    /\b(rental|tenants?|landlord|renting it out|investment propert(?:y|ies)|airbnb|between tenants|turnover unit)\b/.test(t) ||
    // Selling/listing a home means a quick, standard turnover finish for
    // showings — not a showroom-perfect job for a family that'll live with
    // it for years — so it prices the same way a rental turnover does. Bare
    // "selling"/"selling it" (e.g. the chip-list quick reply) counts too,
    // not just the longer descriptive phrasings.
    /\b(selling( it)?|putting (?:it |the house |the place )?(?:up )?for sale|listing (?:it|the house|the place)|put(?:ting)? (?:it |the place )?on the market|getting (?:it |the house )?ready to sell|prepping (?:it |the house )?to sell|house is going on the market|flip(?:ping)? (?:it|the house|this house))\b/.test(t)
  ) {
    return 'rental';
  }
  if (/\b(my home|our house|my house|my condo|my townhome|my townhouse|my place|we live (?:here|there|in it)|i live (?:here|there|in it)|owner[\s-]?occupied|primary residence|our (?:forever )?home|i own (?:it|the (?:house|home|condo|place))|we own (?:it|the (?:house|home|condo|place)))\b/.test(t)) {
    return 'residential';
  }
  return null;
}

import { extractTiming, timelineFromStart, friendlyDate } from './dateParsing';
import { spokenDigitsToNumbers } from './spokenDigits';
import { hasScopeLimiter } from './scopeWords';

/** Timeline urgency — rush jobs command a scheduling premium. */
export function extractTimeline(text: string): 'asap' | 'this_month' | 'no_rush' | null {
  const t = text.toLowerCase();
  if (/\b(no rush|not (?:in )?a rush|whenever|not urgent|flexible timeline|no hurry|nothing urgent|no deadline|take your time|any ?time)\b/.test(t)) {
    return 'no_rush';
  }
  if (/\b(asap|urgent|as soon as possible|this week|next week|(?:this|next) weekend|by (?:next )?weekend|rush|need(?:s|ed)? (?:it |this )?done (?:now|immediately|next week)|right away)\b/.test(t)) {
    return 'asap';
  }
  if (/\b(?:a\s+)?(?:few|couple(?: of)?|several)\s+months?\b|\bnext\s+(?:two|three|2|3|few)\s+months\b/.test(t)) {
    return 'no_rush';
  }
  if (/\b(this month|within a month|next few weeks|couple weeks|next month|mid[\s-]?(?:month|\w+)|end of the month|before (?:the )?holidays?|before (?:thanksgiving|christmas))\b/.test(t)) {
    return 'this_month';
  }
  // a named month with no day (like sometime in March) is a loose window, not a rush
  if (/\b(?:in|during|sometime in|early|late|around)\s+(?:jan(?:uary)?|feb(?:ruary)?|mar(?:ch)?|apr(?:il)?|may|june?|july?|aug(?:ust)?|sept?(?:ember)?|oct(?:ober)?|nov(?:ember)?|dec(?:ember)?)\b/.test(t)) {
    return 'no_rush';
  }
  if (/\b(?:spring|summer|fall|autumn|winter)\b/.test(t)) return 'no_rush';
  return null;
}

/** Commercial jobs needing night/weekend scheduling to avoid disrupting business — a real scheduling premium. */
export function extractAfterHoursRequired(text: string): 'yes' | 'no' | null {
  const t = text.toLowerCase();
  if (/\b(after[\s-]?hours|nights?\s+(?:and|or)?\s*weekends?|weekends? only|can'?t (?:be )?disrupt|while (?:we'?re )?closed|outside business hours)\b/.test(t)) {
    return 'yes';
  }
  if (/\b(daytime is fine|during the day is fine|normal hours (?:are )?fine|business hours (?:are )?fine)\b/.test(t)) {
    return 'no';
  }
  return null;
}

const DECADE_MIDPOINTS: Record<string, number> = {
  '1940s': 1945, '40s': 1945, '1950s': 1955, '50s': 1955, '1960s': 1965, '60s': 1965,
  '1970s': 1975, '70s': 1975, '1980s': 1985, '80s': 1985, '1990s': 1995, '90s': 1995,
};

/** Year built — relevant mainly for the pre-1978 federal lead-paint rule. */
export function extractYearBuilt(text: string): number | null {
  const t = text.toLowerCase();
  const exact = t.match(/\b(?:built|constructed|from)\s+(?:in\s+)?(\d{4})\b/) || t.match(/\bbuilt\s+(\d{4})\b/);
  if (exact) {
    const year = parseInt(exact[1], 10);
    if (year > 1800 && year <= 2030) return year;
  }
  const decade = t.match(/\bbuilt\s+in\s+the\s+(\d{4}s|\d0s)\b/) || t.match(/\bfrom\s+the\s+(\d{4}s|\d0s)\b/);
  if (decade && DECADE_MIDPOINTS[decade[1]]) return DECADE_MIDPOINTS[decade[1]];
  if (/\b(older home|pre[\s-]?1978|before 1978|historic home|century[\s-]?old|100[\s-]?year[\s-]?old)\b/.test(t)) {
    return 1965; // conservative placeholder — triggers lead-safe handling without a false-precise year
  }
  return null;
}

/** Access difficulty — steep roofs, no ladder clearance, gated/no-elevator access all add labor time. */
export function extractAccessDifficulty(text: string): 'some' | 'significant' | null {
  const t = text.toLowerCase();
  if (/\b(no ladder access|can'?t get a ladder|no truck access|very (?:difficult|hard) access|steep (?:roof|driveway|hill|slope)|no elevator)\b/.test(t)) {
    return 'significant';
  }
  if (/\b(tight (?:side\s?yard|access|space)|limited access|narrow (?:driveway|access)|hard to (?:reach|access)|gated community)\b/.test(t)) {
    return 'some';
  }
  return null;
}

/** HOA-managed property — often means exterior color must be board-approved. */
export function extractHOA(text: string): boolean {
  return /\bhoa\b|\bhomeowners?\s+association\b|\barchitectural (?:committee|review)\b/.test(text.toLowerCase());
}

/**
 * Interior surface/finish details that already have dedicated pricing logic
 * in estimateEngine.ts (wall texture, trim condition, crown molding,
 * wainscoting, accent walls, stained wood, closets) but previously had no
 * way to be extracted from free text at all.
 */
export function extractInteriorSurfaceDetails(text: string): {
  wallTexture?: 'smooth' | 'textured' | 'heavy_texture';
  trimCondition?: 'new' | 'existing_fair';
  crownMolding?: boolean;
  wainscoting?: boolean;
  accentWalls?: boolean;
  hasStainedWood?: boolean;
  closets?: 'standard' | 'walkin';
  closetShelving?: 'wire' | 'built_in';
  woodRotExtent?: 'moderate' | 'major';
} {
  const t = text.toLowerCase();
  const out: ReturnType<typeof extractInteriorSurfaceDetails> = {};

  if (/\b(heavy(?:ly)? textured|thick texture|heavy knockdown)\b/.test(t)) out.wallTexture = 'heavy_texture';
  else if (/\b(textured walls?|orange peel|knockdown texture|light texture)\b/.test(t)) out.wallTexture = 'textured';
  else if (/\b(smooth walls?|flat walls?, no texture)\b/.test(t)) out.wallTexture = 'smooth';

  if (/\b(brand[\s-]?new trim|trim (?:was |is )?just installed|new trim work)\b/.test(t)) out.trimCondition = 'new';
  else if (/\b(trim (?:is |in )?(?:pretty |really |very )?(?:rough|beat[\s-]?up|bad|poor|damaged) shape|trim.{0,15}(?:chipped|damaged|rough))\b/.test(t)) out.trimCondition = 'existing_fair';

  if (/\bcrown molding\b/.test(t)) out.crownMolding = true;
  if (/\bwainscoting\b|\bbeadboard\b|\bwall paneling\b/.test(t)) out.wainscoting = true;
  if (/\baccent wall\b|\bfeature wall\b/.test(t)) out.accentWalls = true;
  if (/\bstained (?:wood|trim|doors?|cabinets?)\b.{0,20}\b(paint|painted|painting)\b|\bpaint(?:ing)? over (?:the )?stained\b/.test(t)) {
    out.hasStainedWood = true;
  }

  if (/\bwalk[\s-]?in closet\b/.test(t)) out.closets = 'walkin';
  else if (/\bcloset (?:interiors?|insides?)\b|\binside (?:the |my )?closets?\b/.test(t)) out.closets = 'standard';
  if (/\bwire shelving\b/.test(t)) out.closetShelving = 'wire';
  else if (/\bbuilt[\s-]?in shelving\b|\bbuilt[\s-]?in shelves\b/.test(t)) out.closetShelving = 'built_in';

  if (/\b(extensive|severe|major|significant) (?:wood )?rot\b/.test(t)) out.woodRotExtent = 'major';
  else if (/\b(some|moderate|a bit of) (?:wood )?rot\b/.test(t)) out.woodRotExtent = 'moderate';

  return out;
}

/** Ceiling height — a real multiplier on wall/ceiling square footage, independent of ceiling TYPE (flat/popcorn/vaulted). */
export function extractCeilingHeight(text: string, asked = false): 'nine_foot' | 'ten_plus' | 'twelve_plus' | 'vaulted_mixed' | null {
  const t = text.toLowerCase();
  const WORDS: Record<string, number> = { nine: 9, ten: 10, eleven: 11, twelve: 12, thirteen: 13, fourteen: 14, fifteen: 15, sixteen: 16, eighteen: 18, twenty: 20 };
  const num = (s: string) => (WORDS[s] ?? parseInt(s, 10));
  const fromFeet = (n: number): 'nine_foot' | 'ten_plus' | 'twelve_plus' | 'vaulted_mixed' | null =>
    n >= 16 && n <= 40 ? 'vaulted_mixed' : n >= 12 && n < 16 ? 'twelve_plus' : n >= 10 && n < 12 ? 'ten_plus' : n === 9 ? 'nine_foot' : null;
  if (/\b(vaulted|cathedral|double[\s-]height|two[\s-]stor(?:y|ey)\s+(?:foyer|entry|entryway|living room|great room|ceiling)|soaring|loft(?:ed)? ceilings?|beamed vaulted)\b/.test(t)) return 'vaulted_mixed';
  // "12 foot ceilings", "twelve-foot ceilings", "10' ceilings", "ceilings are 10 feet", "ceilings about 9 ft"
  const NUM = '(\\d{1,2}|nine|ten|eleven|twelve|thirteen|fourteen|fifteen|sixteen|eighteen|twenty)';
  const a = t.match(new RegExp(NUM + "\\s*(?:-|\\s)?(?:f(?:oo|ee)?t|')\\s*(?:tall\\s+|high\\s+)?ceilings?\\b"));
  const b = t.match(new RegExp("\\bceilings?\\s*(?:are|is|run|go|measure|about|around|at|of|:)?\\s*(?:about\\s+|around\\s+|roughly\\s+)?" + NUM + "\\s*(?:-|\\s)?(?:f(?:oo|ee)?t|')"));
  // "ceiling height is 10 feet", "the height of the ceilings is about 12 ft", "ceilings: 20'"
  const c = t.match(new RegExp("\\bceilings?\\s+height\\s*(?:is|are|of|:)?\\s*(?:about\\s+|around\\s+|roughly\\s+|approximately\\s+)?" + NUM + "\\s*(?:-|\\s)?(?:f(?:oo|ee)?t|')?"))
    ?? t.match(new RegExp("\\bheight\\s+of\\s+(?:the\\s+|our\\s+)?ceilings?\\s*(?:is|are|:)?\\s*(?:about\\s+|around\\s+|roughly\\s+|approximately\\s+)?" + NUM + "\\s*(?:-|\\s)?(?:f(?:oo|ee)?t|')?"));
  // "20 feet tall", "about 12 ft high" (just the height, in answer to the ceiling question or anywhere ceilings are mentioned)
  const d = /\bceilings?\b/.test(t) || (asked && !/\b(?:fence|deck|gate|shed|tree|porch|railing|garage|ladder|driveway|yard|pergola)\b/.test(t)) ? t.match(new RegExp("(?:^|[^\\d.])" + NUM + "\\s*(?:-|\\s)?(?:f(?:oo|ee)?t|')\\s*(?:tall|high|up)?\\b")) : null;
  // a bare number in answer to the question: "12", "about 20"
  const bare = asked ? t.match(new RegExp("^\\s*(?:about\\s+|around\\s+|roughly\\s+|probably\\s+|like\\s+)?" + NUM + "\\s*(?:-|\\s)?(?:f(?:oo|ee)?t|'|ft\\.?|feet)?\\s*[.!]?\\s*$")) : null;
  const feet = a ? num(a[1]) : b ? num(b[1]) : c ? num(c[1]) : d ? num(d[1]) : bare ? num(bare[1]) : NaN;
  if (isFinite(feet)) {
    const h = fromFeet(feet);
    if (h) return h;
  }
  // "high ceilings", "tall ceilings", "ceilings are really high", "extra tall walls", "10+ foot", "need a tall ladder for the ceilings"
  if (/\b(?:high|tall|extra[\s-]tall|lofty|really high|very high|super high|nine[\s-]foot|9[\s-]foot)\s+ceilings?\b|\bceilings?\s+(?:are|is)\s+(?:really\s+|very\s+|pretty\s+|kind of\s+|fairly\s+|quite\s+)?(?:high|tall)\b|\b(?:tall|high)\s+walls\b|\bhigher than (?:normal|standard|usual)\b/.test(t)) {
    return /\b(?:9[\s-]foot|nine[\s-]foot)\b/.test(t) ? 'nine_foot' : 'ten_plus';
  }
  if (/\b(10|ten)[\s-]?(?:\+|plus)\s*f(?:oo|ee)?t\b/.test(t)) return 'ten_plus';
  return null;
}

/**
 * Exterior surface/finish details mirroring the interior ones above —
 * exterior color change, overall condition, stucco condition, fascia/trim,
 * and railing material all already have pricing logic but no extraction.
 */
export function extractExteriorSurfaceDetails(text: string): {
  exteriorColorChange?: 'same' | 'different';
  exteriorCondition?: 'fair' | 'poor';
  stuccoCondition?: 'new_stucco' | 'needs_repair';
  exteriorTrim?: boolean;
  exteriorRailingMaterial?: 'metal' | 'composite' | 'cable';
} {
  const t = text.toLowerCase();
  const out: ReturnType<typeof extractExteriorSurfaceDetails> = {};

  if (/\bsame color (?:on the outside|outside|for the exterior)\b|\bexterior.{0,15}same color\b/.test(t)) out.exteriorColorChange = 'same';
  else if (/\bdifferent color (?:on the outside|outside|for the exterior)\b|\bexterior.{0,15}different color\b|\bchanging the exterior color\b/.test(t)) out.exteriorColorChange = 'different';

  if (/\b(exterior|outside|siding).{0,20}\b(peeling|failing paint|really rough|in bad shape|falling apart)\b/.test(t)) out.exteriorCondition = 'poor';
  else if (/\b(exterior|outside|siding).{0,20}\b(some fading|a bit worn|minor (?:issues|wear))\b/.test(t)) out.exteriorCondition = 'fair';

  if (/\bnew stucco\b|\bstucco (?:was |is )?just (?:installed|applied|done)\b/.test(t)) out.stuccoCondition = 'new_stucco';
  else if (/\bstucco (?:needs repair|is cracked|has cracks|needs patching)\b|\bcracked stucco\b/.test(t)) out.stuccoCondition = 'needs_repair';

  if (/\b(fascia|exterior trim)\b/.test(t)) out.exteriorTrim = true;

  if (/\bmetal railings?\b/.test(t) && /\b(deck|porch|balcony|exterior|outside)\b/.test(t)) out.exteriorRailingMaterial = 'metal';
  else if (/\bcomposite railings?\b/.test(t)) out.exteriorRailingMaterial = 'composite';
  else if (/\bcable railings?\b/.test(t)) out.exteriorRailingMaterial = 'cable';

  return out;
}

/**
 * Specialty services — fireplace, exposed beams, built-ins, garage epoxy
 * floor, furniture painting. All five already have dedicated pricing in
 * estimateEngine.ts (see ctx.specialtyServices) but previously had zero
 * extraction — a fireplace or exposed-beam mention would just be silently
 * dropped on the floor.
 */
export function extractSpecialtyServices(text: string): {
  fireplace?: boolean;
  fireplaceType?: 'brick_paint' | 'brick_whitewash' | 'stone' | 'mantel_only';
  beams?: boolean;
  beamLocation?: 'vaulted';
  builtIns?: boolean;
  epoxy?: boolean;
  furniture?: boolean;
} {
  const t = text.toLowerCase();
  const out: ReturnType<typeof extractSpecialtyServices> = {};

  if (/\bfireplace\b|\bmantel\b/.test(t)) {
    out.fireplace = true;
    if (/\bwhitewash/.test(t)) out.fireplaceType = 'brick_whitewash';
    else if (/\bstone fireplace\b/.test(t)) out.fireplaceType = 'stone';
    else if (/\bmantel only\b|\bjust the mantel\b/.test(t)) out.fireplaceType = 'mantel_only';
    else if (/\bbrick fireplace\b/.test(t)) out.fireplaceType = 'brick_paint';
  }

  if (/\bexposed beams?\b|\bwood beams?\b|\bceiling beams?\b/.test(t)) {
    out.beams = true;
    if (/\bvaulted\b/.test(t)) out.beamLocation = 'vaulted';
  }

  // "no built-ins" / "without the built-ins" is the opposite of asking for them
  if (/\bbuilt[\s-]?ins?\b|\bbuilt[\s-]?in (?:bookshelf|bookshelves|shelving|cabinetry)\b/.test(t) && !/\b(?:no|not|without|except|excluding|skip|don'?t need|not including)\s+(?:the\s+|any\s+|our\s+)?built[\s-]?ins?\b/.test(t)) out.builtIns = true;

  if (/\bepoxy\b.{0,20}\bgarage\b|\bgarage floor\b.{0,20}\bepoxy\b|\bepoxy (?:the )?(?:garage )?floor\b/.test(t)) out.epoxy = true;

  if (/\bpaint (?:this|my|the|a) (?:dresser|table|chair|cabinet piece|bookshelf|nightstand|desk)\b/.test(t)) out.furniture = true;
  // "Patio furniture" / "outdoor furniture" etc. names a category rather than
  // a specific item, and shows up without the "paint the X" verb phrasing
  // the pattern above expects ("I've also got patio furniture").
  if (/\b(?:patio|outdoor|lawn|deck)\s+furniture\b/.test(t)) out.furniture = true;

  return out;
}

/**
 * Photo-request triggers — some scope details are genuinely hard to price
 * from a text description alone (how extensive is "some repairs"? one
 * closet shelf or a whole built-in system? which specific antique door?),
 * so these keywords prompt the customer for a picture instead of guessing.
 * Each trigger fires at most once per key per conversation — the caller
 * (chatEngine) is responsible for de-duplicating against ctx.photoRequests.
 */
export interface PhotoTrigger {
  key: string;
  label: string;
}

const PHOTO_TRIGGER_RULES: { key: string; label: string; test: RegExp }[] = [
  {
    key: 'extensive_repair',
    label: 'the repair work',
    test: /\b(extensive (?:repairs?|damage|prep)|a lot of (?:damage|repairs?)|major (?:damage|repairs?)|significant damage|large (?:holes?|repair)|big holes?|structural damage)\b/i,
  },
  {
    key: 'closet_shelving',
    label: 'the closet shelving',
    test: /\bcloset shelving\b|\bshelving in the closet\b|\bbuilt[\s-]?in (?:shelving|shelves)\b/i,
  },
  {
    key: 'furniture',
    label: 'the furniture piece',
    test: /\bfurniture\b|\bdresser\b|\bnightstand\b/i,
  },
  {
    key: 'ornate_trim',
    label: 'the trim detail',
    test: /\b(corbels?|victorian spindles?|flying buttress(?:es)?|coffered ceilings?|ceiling medallions?|balustrades?|gingerbread trim|scrollwork|ornate (?:molding|trim|woodwork)|custom millwork|fretwork|hand[\s-]?carved)\b/i,
  },
  {
    key: 'wood_rot',
    label: 'the wood rot',
    test: /\b(wood rot|dry rot|rotting|rotten)\b/i,
  },
  {
    key: 'water_damage',
    label: 'the water damage',
    test: /\bwater damage\b|\bwater stains?\b|\bwater spots?\b/i,
  },
  {
    key: 'wallpaper',
    label: 'the wallpaper',
    test: /\bwallpaper\b/i,
  },
  {
    key: 'exposed_beams',
    label: 'the exposed beams',
    test: /\bexposed beams?\b|\bwood beams?\b|\bceiling beams?\b/i,
  },
  {
    key: 'stone_brick_veneer',
    label: 'the stone/brick',
    test: /\b(stone veneer|brick veneer|natural stone|stacked stone)\b/i,
  },
  {
    key: 'specialty_door',
    label: 'the door',
    test: /\b(antique door|stained[\s-]?glass door|carved door|vintage door)\b/i,
  },
  {
    key: 'custom_cabinetry',
    label: 'the cabinetry',
    test: /\bcustom cabinetry\b|\bbuilt[\s-]?in cabinet(?:s|ry)?\b|\brefinish(?:ing)? (?:the )?cabinets?\b/i,
  },
  {
    key: 'deck_condition',
    label: 'the deck condition',
    test: /\bweathered deck\b|\bdeck\b.{0,20}\b(?:rot|damage|warp(?:ed|ing)?|split(?:ting)?|graying)\b/i,
  },
  {
    key: 'stucco_damage',
    label: 'the stucco',
    test: /\bstucco crack(?:s|ing)?\b|\bcracked stucco\b|\bstucco (?:needs? repair|damage)\b/i,
  },
  {
    key: 'garage_floor',
    label: 'the garage floor',
    test: /\bepoxy\b.{0,20}\bgarage\b|\bgarage floor\b.{0,20}\bepoxy\b|\bepoxy (?:the )?(?:garage )?floor\b/i,
  },
  {
    key: 'mold',
    label: 'the mold area',
    test: /\bmold\b/i,
  },
];

export function extractPhotoTriggers(text: string): PhotoTrigger[] {
  return PHOTO_TRIGGER_RULES.filter((rule) => rule.test.test(text)).map((rule) => ({ key: rule.key, label: rule.label }));
}

/**
 * Sequenced or cure-time-dependent work that requires a second visit:
 * "paint the baseboards before install, touch up after", "window glazing
 * needs to set before painting", "prime now, finish coat after the other
 * trades", "spray the cabinet doors off-site then reinstall", etc.
 */
export function extractMultiTrip(text: string): boolean {
  const t = text.toLowerCase();
  return (
    /\b(before it'?s? installed|before installation|then (?:come back|touch up|return)|touch[\s-]?ups? after|come back (?:and|to) (?:paint|finish|touch)|after (?:the )?install(?:ation)?)\b/.test(t) ||
    /\b(needs? (?:time|a day|\d+ hours?|\d+ days?) to (?:set|cure|dry)|needs? to (?:cure|set) before|has to (?:cure|set|dry) (?:first|before)|window glazing)\b/.test(t) ||
    /\b(prime (?:now|first)[,.]? (?:and )?(?:finish|topcoat|final coat) (?:coat )?after|second (?:trip|visit) (?:to|for) (?:paint|finish)|off[\s-]?site (?:and|then) reinstall)\b/.test(t)
  );
}

/** Specialty access equipment — a real rental cost, not just extra labor time. */
export function extractSpecialEquipment(text: string): 'extended_ladder' | 'scaffolding' | 'lift' | null {
  const t = text.toLowerCase();
  if (/\b(boom lift|scissor lift|cherry picker|man[\s-]?lift|aerial lift)\b/.test(t)) return 'lift';
  if (/\b(scaffold(?:ing)?|swing stage)\b/.test(t)) return 'scaffolding';
  if (/\b(extension ladder|\d{2}[\s-]?f(?:oo|ee)?t ladder|fall protection|really high (?:peak|roof|gable))\b/.test(t)) return 'extended_ladder';
  return null;
}

/**
 * Hardware/fixture removal & reinstall around the work area — towel bars,
 * curtain rods, switch plates, outlet covers, vent covers, mirrors, light
 * fixtures, thermostats, smoke detectors, blinds.
 */
export function extractFixtureRemoval(text: string): 'minor' | 'extensive' | null {
  const t = text.toLowerCase();
  const mentioned = /\b(towel bar|curtain rod|switch plates?|outlet covers?|vent covers?|register covers?|mirror|light fixtures?|ceiling fan|thermostat|smoke detectors?|blinds|shelf brackets?|house numbers?|mailbox)\b.*\b(remove|removed|removal|take down|taken down|off)\b|\b(remove|removed|removal|take down|taken down)\b.*\b(towel bar|curtain rod|switch plates?|outlet covers?|vent covers?|register covers?|mirror|light fixtures?|ceiling fan|thermostat|smoke detectors?|blinds|shelf brackets?)\b/.test(t);
  if (!mentioned) return null;
  if (/\b(all|every|whole house|each room|throughout)\b/.test(t)) return 'extensive';
  return 'minor';
}

/** New hardware installation (cabinet hinges/knobs/pulls, switch plates) — handyman-adjacent add-on. */
export function extractHardwareReplacement(text: string): boolean {
  const t = text.toLowerCase();
  return /\b(replace|swap out|install new|put (?:up|on) new)\b.{0,20}\b(hinges?|knobs?|pulls?|handles?|switch plates?|house numbers?)\b/.test(t);
}

/** Low-odor/eco-friendly paint request — premium material line, often driven by allergies/asthma/pregnancy. */
export function extractLowVOC(text: string): boolean {
  const t = text.toLowerCase();
  return /\b(low[\s-]?voc|zero[\s-]?voc|no[\s-]?voc|low[\s-]?odor|no[\s-]?odor|eco[\s-]?friendly paint|non[\s-]?toxic paint)\b/.test(t) ||
    (/\b(allerg(?:y|ies)|asthma|pregnant|sensitive to (?:fumes|smell))\b/.test(t) && /\bpaint\b/.test(t));
}

/** Mold/mildew present — needs treatment before painting. */
export function extractMoldTreatment(text: string): boolean {
  return /\b(mold|mildew|musty smell)\b/.test(text.toLowerCase());
}

/**
 * Exterior architectural features — garage doors, decks, fences, railings,
 * shutters, gutters, foundation, balconies, overhangs/patio covers, soffits &
 * eaves, and exterior window trim (including French-pane windows).
 */
export function extractExteriorFeatures(text: string): {
  garageDoor?: 'single' | 'double';
  entryDoor?: boolean;
  deck?: boolean;
  deckSize?: 'small' | 'medium' | 'large';
  fence?: boolean;
  fenceType?: 'picket_4ft' | 'privacy_6ft' | 'chain_link';
  fenceLinearFeet?: number;
  railings?: boolean;
  railingType?: 'simple' | 'spindles';
  balconies?: boolean;
  gutters?: boolean;
  foundation?: boolean;
  overhangs?: boolean;
  soffitsEaves?: boolean;
  exteriorShutters?: boolean;
  exteriorWindows?: boolean;
} {
  const t = text.toLowerCase();
  const out: ReturnType<typeof extractExteriorFeatures> = {};

  if (/\bgarage\s+doors?\b/.test(t)) {
    if (/\b(two|2|double|two[-\s]?car)\s+(?:garage\s+)?doors?\b|\bdouble\s+garage\b/.test(t)) {
      out.garageDoor = 'double';
    } else {
      out.garageDoor = 'single';
    }
  }

  if (/\b(front|entry)\s+door\b/.test(t)) out.entryDoor = true;

  if (/\bdecks?\b/.test(t) && !/\bdeck(?:ed)?\s+out\b/.test(t)) {
    out.deck = true;
    if (/\bsmall\s+deck\b/.test(t)) out.deckSize = 'small';
    else if (/\blarge\s+deck\b|\bbig\s+deck\b/.test(t)) out.deckSize = 'large';
    else if (/\bmedium\s+deck\b/.test(t)) out.deckSize = 'medium';
  }

  if (/\b(outside|outdoor|exterior)\s+(?:stair(?:case|way)?s?|steps)\b/.test(t)) {
    out.railings = true;
  }

  if (/\bfences?\b/.test(t)) {
    out.fence = true;
    if (/\bpicket\s+fence\b/.test(t)) out.fenceType = 'picket_4ft';
    else if (/\bprivacy\s+fence\b/.test(t)) out.fenceType = 'privacy_6ft';
    else if (/\bchain[\s-]?link\b/.test(t)) out.fenceType = 'chain_link';
    const fenceIdx = t.search(/\bfences?\b/);
    if (fenceIdx >= 0) {
      const window = t.slice(Math.max(0, fenceIdx - 20), fenceIdx + 30);
      const m = window.match(/\b(\d{2,4})\s*(?:linear\s*)?(?:ft\.?|feet|'|lin\.?\s*ft)\b/);
      if (m) {
        const n = parseInt(m[1], 10);
        if (isFinite(n) && n > 0 && n < 3000) out.fenceLinearFeet = n;
      }
    }
  }

  // Bannister/railing wording without any "stair(s)" mention nearby means a
  // deck, porch, or balcony railing (exterior). Staircase railings/bannisters
  // are handled separately by extractInteriorDetails as an interior detail.
  if (/\b(railings?|hand\s*rails?|bannisters?|banisters?|balustrades?)\b/.test(t) && !/\bstair|\bstari\b|\bsteps?\b|\bflights?\b/.test(t)) {
    out.railings = true;
    if (/\bspindles?\b/.test(t)) out.railingType = 'spindles';
  }

  if (/\bbalcon(?:y|ies)\b/.test(t)) out.balconies = true;

  if (/\bgutters?\b|\bdownspouts?\b/.test(t)) out.gutters = true;

  if (/\bfoundation\b/.test(t)) out.foundation = true;

  if (/\boverhangs?\b|\bpatio\s*cover\b|\bporch\s*roof\b|\bpatios?\b(?!\s*(?:furniture|set|table|chairs?|umbrella|cushions?|loungers?))/.test(t)) out.overhangs = true;

  if (/\bsoffits?\b|\beaves\b/.test(t)) out.soffitsEaves = true;

  if (/\bshutters?\b/.test(t) && /\bexterior|\boutside|\bwindow shutters|\bhouse\b/.test(t)) {
    out.exteriorShutters = true;
  }

  // window frames and sills are the outside's unless the message is clearly about a room inside ("bedroom walls and the window frames")
  const insideWords = /\b(inside|interior|indoors?|bedrooms?|bathrooms?|kitchen|living room|dining room|hallway|office|nursery|closets?|basement|apartment|condo)\b/.test(t) && !/\b(exterior|outside|outdoors?|siding|stucco|house exterior)\b/.test(t);
  if (/\bwindow\s*frames?\b|\bwindow\s*trim\b|\bwindowsills?\b|\bwindow\s+sills?\b/.test(t) && !insideWords) {
    out.exteriorWindows = true;
  }

  return out;
}

/**
 * Interior architectural details — door frames/jambs, cabinet interiors,
 * closet shelving, interior stairway bannisters, interior brick, and
 * baseboard mentions.
 */
export function extractInteriorDetails(text: string): {
  doorFrames?: boolean;
  cabinetInsides?: boolean;
  interiorShutters?: boolean;
  stairway?: boolean;
  stairwayWithRailings?: boolean;
  interiorBrick?: boolean;
  baseboardsMentioned?: boolean;
} {
  const t = text.toLowerCase();
  const out: ReturnType<typeof extractInteriorDetails> = {};

  if (/\bdoor\s*frames?\b|\bdoor\s*jambs?\b|\bjambs?\b|\bcasings?\b/.test(t)) out.doorFrames = true;

  if (/\b(inside|interior)\s+(?:of\s+)?(?:the\s+)?cabinets?\b|\bcabinet\s+interiors?\b/.test(t)) {
    out.cabinetInsides = true;
  }

  if (/\bshutters?\b/.test(t) && !/\bexterior|\boutside|\bhouse\b/.test(t)) {
    out.interiorShutters = true;
  }

  if (/\b(staircase|stairway|stairs|stari)\b/.test(t)) {
    out.stairway = true;
    if (/\b(railings?|bannisters?|banisters?|balustrades?|hand\s*rails?)\b/.test(t)) {
      out.stairwayWithRailings = true;
    }
  }

  if (/\bbrick\b/.test(t) && /\bfireplace|\baccent\s+wall|\binterior\b/.test(t)) {
    out.interiorBrick = true;
  }

  if (/\bbaseboards?\b/.test(t)) out.baseboardsMentioned = true;

  return out;
}

/** French-pane windows/doors — distinct labor from standard flat panes. */
export function extractFrenchPane(text: string): { window?: boolean; door?: boolean } {
  const t = text.toLowerCase();
  const out: ReturnType<typeof extractFrenchPane> = {};
  if (/\bfrench[\s-]?pane[d]?\s+windows?\b|\bfrench\s+windows?\b/.test(t)) out.window = true;
  if (/\bfrench[\s-]?pane[d]?\s+doors?\b|\bfrench\s+doors?\b/.test(t)) out.door = true;
  return out;
}

/**
 * Rental/apartment/unit phrasing — this almost always means the interior of
 * a single dwelling unit, not the whole exterior of a multi-unit building,
 * and it means the WHOLE unit rather than one room.
 */
export function extractUnitContext(text: string): { impliesInterior: boolean; impliesWholeUnit: boolean } {
  const t = text.toLowerCase();
  const isUnit = /\b(rental\s+unit|the\s+unit|my\s+unit|apartment|apt\.?|condo(?:minium)?|duplex|studio)\b/.test(t);
  return { impliesInterior: isUnit, impliesWholeUnit: isUnit };
}

/**
 * Extract surface-scope limiters ("just walls", "no trim", "everything", etc.)
 * Returns individual yes/no/unspecified signals for each interior surface.
 */
export function extractSurfaceScope(text: string): {
  walls?: 'yes' | 'no';
  ceilings?: 'yes' | 'no';
  trim?: 'yes' | 'no';
  doors?: 'yes' | 'no';
  closets?: 'yes' | 'no';
  everything?: boolean;
  nothing?: boolean;
} {
  const t = text.toLowerCase();
  const out: ReturnType<typeof extractSurfaceScope> = {};

  // "everything" / "the whole room" → all yes
  if (/\b(everything|the whole room|whole thing|full (?:scope|package)|all of it|paint it all)\b/.test(t)) {
    out.everything = true;
    out.walls = 'yes';
    out.ceilings = 'yes';
    out.trim = 'yes';
    out.doors = 'yes';
    return out;
  }

  // "walls only" (trailing) or "just walls" / "only walls" (leading) — both
  // equally common in normal speech, and this used to only recognize the
  // leading form, which left interiorCeilings/interiorTrim/interiorDoors
  // stuck at their 'yes' defaults and the "surfaces" topic endlessly
  // re-asked despite the customer having already answered it. Try the
  // trailing form FIRST: the leading regex's "only" branch is too eager —
  // in "trim only please" it reads "only" as the trigger word and captures
  // "please" as the object (finding no surface keyword there), which would
  // shadow the correct trailing-form match if tried second.
  const justOnly =
    /(?:^|[.,;]\s*)([\w\s]+?)\s+only\b/i.exec(t) ??
    /\b(?:just|only)\s+(?:the\s+)?([\w\s,]+?)(?:$|[.,;])/i.exec(t);
  if (justOnly) {
    const limited = justOnly[1];
    const hasWalls = /\bwalls?\b/.test(limited);
    const hasCeiling = /\bceiling/.test(limited);
    const hasTrim = /\btrim\b/.test(limited);
    const hasDoors = /\bdoors?\b/.test(limited);

    // Only treat this as a surface-scope statement if the "just/only" clause
    // actually names a paintable surface. "just some minor nail holes to
    // patch" names none — treating that as "scope: nothing" would silently
    // zero out walls/ceilings/trim/doors a prior message already set.
    if (hasWalls || hasCeiling || hasTrim || hasDoors) {
      // If they said "just walls" — walls yes, default others no
      if (hasWalls && !hasCeiling && !hasTrim && !hasDoors) {
        out.walls = 'yes';
        out.ceilings = 'no';
        out.trim = 'no';
        out.doors = 'no';
        return out;
      }
      // "just walls and ceiling" — include listed, default exclude rest
      if (hasWalls) out.walls = 'yes';
      if (hasCeiling) out.ceilings = 'yes';
      if (hasTrim) out.trim = 'yes';
      if (hasDoors) out.doors = 'yes';
      if (!hasWalls) out.walls = 'no';
      if (!hasCeiling) out.ceilings = 'no';
      if (!hasTrim) out.trim = 'no';
      if (!hasDoors) out.doors = 'no';
      return out;
    }
  }

  // Targeted negations — "no trim", "not the ceiling", "skip the doors"
  if (/\b(?:no|not|without|skip|except)\s+(?:the\s+)?trim\b/.test(t)) out.trim = 'no';
  if (/\b(?:no|not|without|skip|except)\s+(?:the\s+)?ceiling/.test(t)) out.ceilings = 'no';
  if (/\b(?:no|not|without|skip|except)\s+(?:the\s+)?doors?\b/.test(t)) out.doors = 'no';
  if (/\b(?:no|not|without|skip|except)\s+(?:the\s+)?closet/.test(t)) out.closets = 'no';

  // Targeted inclusions — "paint the trim too", "include the ceilings"
  if (/\b(?:include|with|and|plus|paint)\s+(?:the\s+)?trim\b/.test(t)) out.trim = 'yes';
  if (/\b(?:include|with|and|plus|paint)\s+(?:the\s+)?ceiling/.test(t)) out.ceilings = 'yes';
  if (/\b(?:include|with|and|plus|paint)\s+(?:the\s+)?doors?\b/.test(t)) out.doors = 'yes';

  return out;
}

/** Room size (qualitative or dimensions in feet). */
export function extractRoomSize(text: string): {
  size?: 'small' | 'medium' | 'large';
  widthFt?: number;
  lengthFt?: number;
  sqft?: number;
} {
  const t = text.toLowerCase();
  const out: ReturnType<typeof extractRoomSize> = {};

  // "10x12" or "10 by 12" or "10'x12'"
  const dim = t.match(/(\d{1,3})\s*(?:x|×|by)\s*(\d{1,3})/);
  if (dim) {
    out.widthFt = parseInt(dim[1], 10);
    out.lengthFt = parseInt(dim[2], 10);
    out.sqft = out.widthFt * out.lengthFt;
    return out;
  }

  // Explicit sqft
  const sq = extractSquareFeet(text);
  if (sq) {
    out.sqft = sq;
    return out;
  }

  if (/\b(?:small|tiny|little|compact)\b/.test(t)) out.size = 'small';
  else if (/\b(?:medium|average|normal|standard)\b/.test(t)) out.size = 'medium';
  else if (/\b(?:large|big|huge|massive|oversized|spacious)\b/.test(t)) out.size = 'large';

  return out;
}

/** Sheen / finish preference. */
export function extractSheen(text: string): string | null {
  const t = text.toLowerCase();
  if (/\bflat\b|\bmatte\b/.test(t)) return 'flat';
  if (/\beggshell\b/.test(t)) return 'eggshell';
  if (/\bsatin\b/.test(t)) return 'satin';
  if (/\bsemi[-\s]?gloss\b/.test(t)) return 'semi-gloss';
  if (/\bgloss\b|\bhigh[-\s]?gloss\b/.test(t)) return 'gloss';
  return null;
}

/** Budget mentions — "around $3000", "my budget is 5k". */
export function extractBudget(text: string): number | null {
  const t = text.toLowerCase();
  const m = t.match(/\$\s*(\d{1,2}(?:[,.]\d{3})?|\d{3,6})\s*k?\b/);
  if (!m) {
    const k = t.match(/\b(\d{1,3})\s*k\b/);
    if (k) return parseInt(k[1], 10) * 1000;
    return null;
  }
  let n = parseInt(m[1].replace(/[,.]/g, ''), 10);
  if (/k\b/.test(m[0])) n *= 1000;
  return isFinite(n) && n > 100 && n < 500000 ? n : null;
}

// ===== Master extractor =====

/** "I want the bedrooms now but the exterior later", a property manager
 * staggering several units, etc. — the customer wants the work split into
 * separately-scheduled phases rather than done all at once. */
export function extractMultiPhaseRequest(text: string): boolean {
  const t = text.toLowerCase();
  return /\b(space(?:d)? out|spread out|staggered?|different dates|separate dates|in phases|in stages|different times|not all at once|one (?:room|section|part) at a time)\b/.test(t);
}

export function extractAll(text: string, prev: EstimatorContext, lastBotTopicId: string | null = null): ExtractResult {
  text = text.replace(/\bstari\b/gi, 'stair'); // a common typo
  const patch: Partial<EstimatorContext> = {};
  const acks: string[] = [];

  if (extractMultiPhaseRequest(text) && prev.multiPhaseRequested !== 'yes') {
    patch.multiPhaseRequested = 'yes';
    acks.push('spaced out on separate dates');
  }

  const zip = extractZip(text);
  if (zip && !prev.zipCode) {
    patch.zipCode = zip;
    acks.push(`ZIP ${zip}`);
  }

  const sqft = extractSquareFeet(text);
  if (sqft && !prev.squareFeet) {
    patch.squareFeet = sqft;
    acks.push(`${sqft.toLocaleString()} sqft`);
  } else if (
    !prev.squareFeet &&
    (lastBotTopicId === 'room_size' || lastBotTopicId === 'house_size' || lastBotTopicId === 'ext_size')
  ) {
    // extractSquareFeet requires a unit ("600 sqft") — but the question that
    // was JUST asked ("about how big is the place?") makes a bare number
    // unambiguous, and requiring the unit anyway is exactly what made a
    // plain "600" reply invisible, so the topic looped asking for it again.
    const bare = text.trim().match(/^(?:about|around|roughly)?\s*(\d{2,5})\s*$/i);
    const n = bare ? parseInt(bare[1], 10) : null;
    if (n && n > 100 && n < 50000) {
      patch.squareFeet = n;
      acks.push(`${n.toLocaleString()} sqft`);
    }
  }

  if (!prev.popcornCeilingRooms && lastBotTopicId === 'popcorn_extent') {
    const bare = text.trim().match(/^(?:about|around|roughly)?\s*(\d{1,2})\s*(?:rooms?)?\s*$/i);
    const n = bare ? parseInt(bare[1], 10) : null;
    if (n && n > 0 && n < 30) {
      patch.popcornCeilingRooms = n;
      acks.push(`${n} room${n === 1 ? '' : 's'} of popcorn removal`);
    } else if (/\b(throughout|most(?: of)?(?: the| them| rooms)?|all (?:over|of)|all (?:the )?rooms|everywhere|entire|whole house|every room)\b/i.test(text)) {
      const bedroomEstimate = patch.bedroomCount ?? prev.bedroomCount;
      patch.popcornCeilingRooms = (bedroomEstimate ?? 3) + 3;
      acks.push('most of the house');
    }
  }

  // Any reply to "how are the walls / what shape is it in?" is an answer ("it's fine", "good", "a few cracks"); the
  // damage extractors below pick out specifics, but a plain "fine" must still close the question.
  if (lastBotTopicId === 'condition' && !prev.conditionAddressed && text.trim().length > 0 && !text.trim().endsWith('?')) {
    patch.conditionAddressed = true;
  }
  if (lastBotTopicId === 'trim_scope' && !prev.trimScopeAddressed && text.trim().length > 0 && !text.trim().endsWith('?')) {
    patch.trimScopeAddressed = true;
  }

  // Short replies are answers to the question just asked: "two" to "how many stories?", "nights" to "after hours?",
  // "commercial" to "is this your home?". The sentence-style extractors below need the full phrasing.
  if (lastBotTopicId === 'stories' && !prev.stories) {
    const low = text.toLowerCase().trim();
    const n = /^(?:about |around )?(?:one|1|single|ground level|ranch)\b/.test(low) ? 1 : /^(?:about |around )?(?:two|2|double)\b/.test(low) ? 2 : /^(?:about |around )?(?:three|3|triple)\b/.test(low) ? 3 : null;
    if (n) {
      patch.stories = n;
      acks.push(n + '-story');
    }
  }
  if (lastBotTopicId === 'commercial_access' && !prev.afterHoursRequired) {
    const low = text.toLowerCase();
    if (/\b(nights?|overnight|evenings?|after[\s-]?hours|weekends?|early (?:morning|mornings)|before (?:we )?open|mondays?|closed (?:on|mondays?)|outside (?:of )?business hours)\b/.test(low)) {
      patch.afterHoursRequired = 'yes';
      acks.push('after-hours scheduling');
    } else if (/\b(weekdays?|daytime|during the day|any ?time|anytime|business hours|doesn'?t matter|no preference|we can close|closed (?:for|during)|closed is fine|closed)\b/.test(low)) {
      patch.afterHoursRequired = 'no';
    }
  }
  if (lastBotTopicId === 'property_ownership' && !prev.propertyType && !patch.propertyType) {
    const low = text.toLowerCase();
    // "renting" / "rental" with no more detail: a customer who lives there would say so, so this is a landlord's rental unit
    if (/\b(rent|renting|rental|rented|landlord|tenants?)\b/.test(low) && !/\b(live|living)\b/.test(low)) {
      patch.propertyType = 'rental';
      acks.push('rental property');
    }
    if (/\b(commercial|business|company|store|shop|restaurant|office|church|clinic|warehouse|salon|cafe|gym)\b/.test(low)) {
      patch.propertyType = 'commercial';
      acks.push('commercial');
    }
  }

  const beds = bedroomsAsRooms(text) || (prev.interiorScope === 'specific_rooms' && prev.selectedRooms.length > 0) ? null : extractBedroomCount(text);
  if (beds && !prev.bedroomCount) {
    patch.bedroomCount = beds;
    acks.push(`${beds}-bedroom`);
  }

  const baths = (lastBotTopicId === 'bathroom_count' ? readBathroomAnswer(text) : null) ?? extractBathroomCount(text);
  if (baths && !prev.bathroomCount) {
    patch.bathroomCount = baths;
    const said = halfBathsSaid(text, lastBotTopicId === 'bathroom_count');
    if (said) patch.bathroomsSaid = said;
    acks.push(`${bathroomLabel(baths, said)}-bath`);
  }

  const stories = extractStories(text);
  if (stories && !prev.stories) {
    patch.stories = stories;
    acks.push(`${stories}-story`);
  }

  const proj = extractProjectType(text);
  if (proj && !prev.projectType) {
    patch.projectType = proj;
    acks.push(proj === 'both' ? 'interior + exterior' : proj);
  }

  const cond = extractProjectCondition(text);
  if (cond && !prev.projectCondition) {
    patch.projectCondition = cond;
    if (cond === 'new_construction') acks.push('new construction');
    else if (cond === 'renovation') acks.push('renovation');
    else acks.push('repaint');
  }

  const roomsSourceText = stripQuantifiedBedBath(text);
  const quantifiedBedBathMention = roomsSourceText !== text;
  const rooms = extractRooms(roomsSourceText);
  // "4 bedroom house, 2,400 sq ft ... kitchen cabinets too" describes the whole home; one room named along the way
  // (the kitchen the cabinets are in) must not shrink the job to that room.
  const describesWholeHome =
    (quantifiedBedBathMention || (!!sqft && /\b(house|home|apartment|condo|townhouse|townhome|unit|whole)\b/i.test(text))) &&
    !hasScopeLimiter(text);
  if (rooms.length > 0 && describesWholeHome && prev.selectedRooms.length === 0 && !prev.interiorScope && !patch.interiorScope) {
    patch.interiorScope = 'whole_house';
  } else if (rooms.length > 0 && prev.selectedRooms.length === 0 && prev.interiorScope !== 'whole_house') {
    // A room mentioned in passing ("the kitchen has some grease stains")
    // must never narrow an already-established whole-house scope down to
    // just that room — that silently collapses the whole quote.
    patch.selectedRooms = rooms;
    patch.interiorScope = 'specific_rooms';
    acks.push(rooms.length === 1 ? '1 room' : `${rooms.length} rooms`);
  } else if (
    quantifiedBedBathMention &&
    prev.selectedRooms.length === 0 &&
    !prev.interiorScope &&
    !patch.interiorScope
  ) {
    // "2 bed 1 bath", "4 bed 3 bath" etc. describe the whole place, not one room.
    patch.interiorScope = 'whole_house';
  }

  if (
    lastBotTopicId === 'which_rooms' &&
    rooms.length === 0 &&
    !prev.interiorScope &&
    !patch.interiorScope &&
    prev.selectedRooms.length === 0 &&
    text.trim().length > 0 &&
    !/\b(whole|entire|all|every(?:thing)?|throughout)\b/i.test(text) &&
    !sqft && !/\d[\d,]*\s*(?:sq|square)/i.test(text) && // a size is not the name of a room
    !text.trim().endsWith('?')
  ) {
    // a room we don't have a template for ("the studio", "sewing room"): price it as one ordinary room and say so
    patch.selectedRooms = ['bedroom_2'];
    patch.interiorScope = 'specific_rooms';
    acks.push('1 room');
  }

  // "all of it", "everything", "the whole place" to "which rooms?" means every room (the whole inside), not the surfaces
  if (
    lastBotTopicId === 'which_rooms' && !prev.interiorScope && !patch.interiorScope && prev.selectedRooms.length === 0 &&
    /\b(?:all of it|everything|the whole (?:house|place|thing|inside|interior)|whole (?:house|place|inside|interior)|entire (?:house|place|inside|interior)|all (?:of )?the rooms|every room|all rooms|throughout|the works)\b/i.test(text)
  ) {
    patch.interiorScope = 'whole_house';
    acks.push('the whole inside');
  }

  const cab = extractCabinets(text);
  if (cab.yes && prev.cabinets === 'none') {
    patch.cabinets = cab.locations.length > 1 ? 'multiple' : cab.locations[0] || 'kitchen';
    patch.cabinetLocations = cab.locations;
    acks.push('cabinets');
  }
  // what the baseboards/trim and the doors are finished with now
  {
    const wantsTrim = (prev.interiorTrim === 'yes' || patch.interiorTrim === 'yes');
    const wantsDoors = ((prev.interiorDoors !== 'none') || (patch.interiorDoors !== undefined && patch.interiorDoors !== 'none'));
    if (wantsTrim || wantsDoors || lastBotTopicId === 'trim_door_finish') {
      const f = extractTrimDoorFinish(text, lastBotTopicId === 'trim_door_finish');
      if (f.trim && !prev.trimFinish && wantsTrim) { patch.trimFinish = f.trim; acks.push(`${f.trim === 'painted' ? 'painted' : f.trim === 'bare_wood' ? 'bare wood' : f.trim === 'stained' ? 'stained' : 'pre-primed'} trim`); }
      if (f.door && !prev.doorFinish && wantsDoors) { patch.doorFinish = f.door; acks.push(`${f.door === 'painted' ? 'painted' : f.door === 'bare_wood' ? 'bare wood' : f.door === 'stained' ? 'stained' : 'pre-primed'} doors`); }
    }
  }
  // what the cabinets are finished with now: said on the way ("stained oak cabinets") or in answer to the question about it
  if (!prev.cabinetFinish && (prev.cabinets !== 'none' || patch.cabinets)) {
    const finish = extractCabinetFinish(text, lastBotTopicId === 'cabinet_finish');
    if (finish) {
      patch.cabinetFinish = finish;
      acks.push(finish === 'painted' ? 'painted cabinets' : finish === 'bare_wood' ? 'bare wood cabinets' : finish === 'stained' ? 'stained cabinets' : finish === 'primed' ? 'pre-primed cabinets' : 'laminate cabinets');
    }
  }

  let color = extractColorChange(text);
  if (!color && lastBotTopicId === 'color_change') {
    // A terse reply to "same color or a different one?" ("different, light", "keep it", "going grey") is an answer to that question.
    const lower = text.toLowerCase();
    if (/\b(same|keep|keeping|existing|current|match|no change|unchanged|stay)\b/.test(lower)) color = 'same';
    else if (/\b(dark|black|navy|charcoal)\b/.test(lower) && /\b(light|white|cream)\b/.test(lower)) color = 'dramatic';
    else if (/\b(different|new|change|changing|switch|go(?:ing)?|lighter|darker|light|dark|grey|gray|white|blue|green|red|navy|beige|black|bold|bright|color|colour)\b/.test(lower)) color = 'different';
  }
  if (color && !prev.interiorColorChange) {
    patch.interiorColorChange = color;
    if (color === 'dramatic') acks.push(`dramatic color change ${colorScopeAckPhrase(prev)}`);
    else if (color === 'different') acks.push(`one different color ${colorScopeAckPhrase(prev)}`);
  }

  // Color-change scope refinement — see extractColorScope's doc comment for
  // why this only reacts to volunteered detail rather than being a standing
  // question.
  const colorScope = extractColorScope(text);
  if (colorScope.scope) {
    patch.colorChangeScope = colorScope.scope;
    // Scoping language like "several different colors" or "most of the
    // house" unambiguously implies a real color change even when it doesn't
    // literally say "different color" (extractColorChange's pattern is
    // singular-only) — without this, the base color-change surcharge never
    // fires and only the incremental multi-color/scope adjustment applies.
    // "accent_only" is excluded: that phrasing explicitly means the MAIN
    // color may be unchanged, only the accent wall differs.
    if (!prev.interiorColorChange && !patch.interiorColorChange && colorScope.scope !== 'accent_only') {
      patch.interiorColorChange = 'different';
      acks.push(`different color ${colorScopeAckPhrase(prev)}`);
    }
    if (colorScope.scope === 'most_of_house' && colorScope.excludedRoomCount) {
      acks.push(`${colorScope.excludedRoomCount} room${colorScope.excludedRoomCount === 1 ? '' : 's'} staying original color`);
    } else if (colorScope.scope === 'multiple_colors' && colorScope.colorCount) {
      acks.push(`${colorScope.colorCount} colors total`);
    } else if (colorScope.scope === 'accent_only') {
      acks.push('accent wall(s), main color unchanged');
    }
  }
  if (colorScope.excludedRoomCount !== undefined) patch.colorChangeExcludedRoomCount = colorScope.excludedRoomCount;
  if (colorScope.colorCount !== undefined) patch.colorCount = colorScope.colorCount;
  if (colorScope.accentWalls) patch.accentWalls = 'yes';

  if (colorScope.needsClarification) {
    patch.colorClarificationNeeded = colorScope.needsClarification;
  } else if (prev.colorClarificationNeeded === 'color_count') {
    // A terse reply to "how many colors total?" ("three", "4") won't match
    // the "N colors" phrasing extractColorScope looks for elsewhere — accept
    // a bare leading number here since we know exactly what question this is
    // answering.
    const bare = text.trim().match(/^(\d+|one|two|three|four|five|six|seven|eight)\b/i);
    const n = bare ? parseIntLoose(bare[1]) : null;
    if (n) {
      patch.colorCount = n;
      patch.colorChangeScope = 'multiple_colors';
      patch.colorClarificationNeeded = '';
      acks.push(`${n} colors total`);
    }
  } else if (
    prev.colorClarificationNeeded === 'color_locations' &&
    /\b(bedroom|living room|kitchen|dining|bathroom|hallway|office|entryway|closet|wall|walls)\b/.test(text.toLowerCase())
  ) {
    patch.colorClarificationNeeded = '';
    acks.push('noted where the color change goes');
  }

  const siding = extractSidingType(text, lastBotTopicId === 'siding');
  if (siding && !prev.sidingType) {
    patch.sidingType = siding;
    acks.push(siding);
  }

  const trimMat = extractTrimMaterial(text, lastBotTopicId === 'ext_trim_material');
  if (trimMat && !prev.trimMaterial) {
    patch.trimMaterial = trimMat;
    acks.push(`${trimMat} trim`);
  }

  const ceiling = extractCeilingType(text);
  if (ceiling && !prev.ceilingType) {
    patch.ceilingType = ceiling;
    if (ceiling === 'popcorn') acks.push('popcorn ceilings');
    else if (ceiling === 'vaulted') acks.push('vaulted ceilings');
  }

  const damage = extractDamageSignals(text);
  // drywallRepairExtent defaults to 'minor', so setting it to 'minor' again
  // here is indistinguishable from never having discussed condition at all
  // — track that it was actually addressed separately (see EstimatorContext
  // doc comment) so the "condition" topic doesn't loop.
  if (
    damage.wallpaper || damage.rot || damage.heavyPrep || damage.holes || damage.damage || damage.popcornRemoval ||
    /\b(good shape|great shape|in good condition|looks good|no (?:damage|issues|problems)|clean|pristine|move[-\s]?in ready)\b/.test(text.toLowerCase())
  ) {
    patch.conditionAddressed = true;
  }
  if (
    /\b(drywall|contractor|primer|other trades|taped and textured|ready for paint|(?:still|not yet) (?:being )?installed|still in progress|(?:everything|all) (?:installed|finished|done))\b/.test(text.toLowerCase())
  ) {
    patch.renoStageAddressed = true;
  }
  const addPrep = (key: string) => {
    const existing = patch.prepWork ?? prev.prepWork ?? [];
    if (!existing.includes(key)) patch.prepWork = [...existing, key];
  };
  if (damage.wallpaper) {
    addPrep('wallpaper_removal');
    acks.push('wallpaper removal');
  }
  if (damage.popcornRemoval) {
    addPrep('popcorn_removal');
    acks.push('popcorn ceiling removal');
    if (!prev.popcornCeilingRooms) {
      const wide = /\b(throughout|most of|all (?:over|of)|entire|whole house|every room)\b/i.test(text);
      if (wide) {
        // "Throughout"/"most of"/"entire house" is a real scope signal —
        // better to estimate generously (bedrooms + common areas) than
        // silently fall back to the pricing engine's own bare default of 1
        // room, which would badly undercharge a whole-house removal job.
        // Refined further if the customer gives an exact count later (see
        // the 'popcorn_extent' topic for when no such scope language is
        // given at all).
        const bedroomEstimate = patch.bedroomCount ?? prev.bedroomCount;
        patch.popcornCeilingRooms = (bedroomEstimate ?? 3) + 3;
      }
    }
  }
  if (damage.rot) {
    addPrep('wood_rot');
    acks.push('wood rot');
  }
  if (damage.heavyPrep) {
    patch.drywallRepairExtent = 'major';
    acks.push('heavy prep');
  } else if (damage.holes && !damage.heavyPrep) {
    patch.drywallRepairExtent = patch.drywallRepairExtent || prev.drywallRepairExtent || 'minor';
  }

  const access = extractAccessSignals(text);
  if (access.vacant) {
    patch.occupancy = 'vacant';
  } else if (access.furnished || access.occupied) {
    patch.occupancy = 'furnished';
  }

  const propType = extractPropertyType(text);
  if (propType && !prev.propertyType) {
    patch.propertyType = propType;
    if (propType === 'rental') acks.push('rental property');
    else if (propType === 'multi_unit') acks.push('multi-unit');
    else if (propType === 'commercial') acks.push('commercial');
  }

  const timeline = extractTimeline(text);
  if (timeline && !prev.timeline) {
    patch.timeline = timeline;
    if (timeline === 'asap') acks.push('ASAP');
  }

  // Specific dates and "my dates are flexible" — kept as real dates so they can be matched to painters' availability.
  const timing = extractTiming(text);
  if (timing.flexible && !prev.datesFlexible) {
    patch.datesFlexible = true;
    acks.push('flexible dates');
    if (!prev.timeline && !patch.timeline) patch.timeline = 'no_rush';
  }
  if (timing.startDate && !prev.startDate) {
    patch.startDate = timing.startDate;
    if (timing.endDate) patch.endDate = timing.endDate;
    acks.push(timing.endDate ? `dates ${friendlyDate(timing.startDate)} to ${friendlyDate(timing.endDate)}` : `start around ${friendlyDate(timing.startDate)}`);
    // A concrete date also answers the old "how urgent?" question.
    if (!prev.timeline && !patch.timeline) patch.timeline = timelineFromStart(timing.startDate);
  } else if (timing.endDate && !prev.endDate) {
    patch.endDate = timing.endDate; // a deadline ("done by Dec 15"); the customer is otherwise flexible
    if (!prev.timeline && !patch.timeline) patch.timeline = 'this_month';
  }

  const afterHours = extractAfterHoursRequired(text);
  if (afterHours && !prev.afterHoursRequired) {
    patch.afterHoursRequired = afterHours;
    if (afterHours === 'yes') acks.push('after-hours scheduling');
  }

  const yearBuilt = extractYearBuilt(text);
  if (yearBuilt && !prev.yearBuilt) {
    patch.yearBuilt = yearBuilt;
    if (yearBuilt < 1978) acks.push('pre-1978 construction');
  }

  const accessDifficulty = extractAccessDifficulty(text);
  if (accessDifficulty && prev.accessRestrictions === 'none') {
    patch.accessRestrictions = accessDifficulty;
    acks.push('tough access');
  }

  if (extractHOA(text) && prev.hoa !== 'yes') {
    patch.hoa = 'yes';
    acks.push('HOA');
  }

  if (extractMultiTrip(text) && prev.multiTripRequired !== 'yes') {
    patch.multiTripRequired = 'yes';
    acks.push('return trip needed');
  }

  const equipment = extractSpecialEquipment(text);
  if (equipment && prev.specialEquipment === 'none') {
    patch.specialEquipment = equipment;
    acks.push(equipment === 'lift' ? 'lift needed' : equipment === 'scaffolding' ? 'scaffolding needed' : 'tall ladder needed');
  }

  const fixtureRemoval = extractFixtureRemoval(text);
  if (fixtureRemoval && prev.fixtureRemoval === 'none') {
    patch.fixtureRemoval = fixtureRemoval;
    acks.push('fixture removal');
  }

  if (extractHardwareReplacement(text) && prev.hardwareReplacement !== 'yes') {
    patch.hardwareReplacement = 'yes';
    acks.push('new hardware');
  }

  if (extractLowVOC(text) && prev.lowVocRequested !== 'yes') {
    patch.lowVocRequested = 'yes';
    acks.push('low-VOC paint');
  }

  if (extractMoldTreatment(text)) {
    addPrep('mold_treatment');
    acks.push('mold treatment');
  }

  const interiorSurface = extractInteriorSurfaceDetails(text);
  if (interiorSurface.wallTexture && !prev.wallTexture) {
    patch.wallTexture = interiorSurface.wallTexture;
    acks.push(interiorSurface.wallTexture.replace('_', ' '));
  }
  if (interiorSurface.trimCondition && prev.trimCondition === 'existing_good') {
    patch.trimCondition = interiorSurface.trimCondition;
    acks.push(interiorSurface.trimCondition === 'new' ? 'new trim' : 'trim needs work');
  }
  if (interiorSurface.crownMolding && prev.crownMolding !== 'yes') {
    patch.crownMolding = 'yes';
    acks.push('crown molding');
  }
  if (interiorSurface.wainscoting && prev.wainscoting !== 'yes') {
    patch.wainscoting = 'yes';
    acks.push('wainscoting');
  }
  if (interiorSurface.accentWalls && prev.accentWalls !== 'yes') {
    patch.accentWalls = 'yes';
    acks.push('accent wall');
  }
  if (interiorSurface.hasStainedWood && prev.hasStainedWood !== 'yes') {
    patch.hasStainedWood = 'yes';
    acks.push('stained wood prep');
  }
  if (interiorSurface.closets && prev.closets === 'none') {
    patch.closets = interiorSurface.closets;
    acks.push(interiorSurface.closets === 'walkin' ? 'walk-in closet' : 'closet interiors');
  }
  if (interiorSurface.closetShelving && prev.closetShelving === 'none') {
    patch.closetShelving = interiorSurface.closetShelving;
  }
  if (interiorSurface.woodRotExtent && prev.woodRotExtent === 'minor') {
    patch.woodRotExtent = interiorSurface.woodRotExtent;
    addPrep('wood_rot');
  }

  const ceilingHeight = extractCeilingHeight(text);
  if (ceilingHeight && (!prev.ceilingHeight || prev.ceilingHeight === 'standard')) {
    patch.ceilingHeight = ceilingHeight;
    acks.push(ceilingHeight === 'vaulted_mixed' ? 'tall or vaulted ceilings' : `${ceilingHeight === 'twelve_plus' ? '12+' : ceilingHeight === 'ten_plus' ? '10' : '9'} ft ceilings`);
  }

  const exteriorSurface = extractExteriorSurfaceDetails(text);
  if (exteriorSurface.exteriorColorChange && !prev.exteriorColorChange) {
    patch.exteriorColorChange = exteriorSurface.exteriorColorChange;
  }
  if (exteriorSurface.exteriorCondition && prev.exteriorCondition === 'good') {
    patch.exteriorCondition = exteriorSurface.exteriorCondition;
    acks.push(`exterior in ${exteriorSurface.exteriorCondition} condition`);
  }
  if (exteriorSurface.stuccoCondition && prev.stuccoCondition === 'good') {
    patch.stuccoCondition = exteriorSurface.stuccoCondition;
    acks.push(exteriorSurface.stuccoCondition === 'new_stucco' ? 'new stucco' : 'stucco repair needed');
  }
  if (exteriorSurface.exteriorTrim && prev.exteriorTrim !== 'yes') {
    patch.exteriorTrim = 'yes';
    acks.push('exterior trim/fascia');
  }
  if (exteriorSurface.exteriorRailingMaterial && prev.exteriorRailingMaterial === 'wood') {
    patch.exteriorRailingMaterial = exteriorSurface.exteriorRailingMaterial;
  }

  const specialty = extractSpecialtyServices(text);
  const addSpecialty = (key: string) => {
    const existing = patch.specialtyServices ?? prev.specialtyServices ?? [];
    if (!existing.includes(key)) patch.specialtyServices = [...existing, key];
  };
  if (specialty.fireplace) {
    addSpecialty('fireplace');
    if (specialty.fireplaceType) patch.fireplaceType = specialty.fireplaceType;
    acks.push('fireplace');
  }
  if (specialty.beams) {
    addSpecialty('beams');
    if (specialty.beamLocation) patch.beamLocation = specialty.beamLocation;
    acks.push('exposed beams');
  }
  if (specialty.builtIns) {
    addSpecialty('built_ins');
    acks.push('built-ins');
  }
  if (specialty.epoxy) {
    addSpecialty('epoxy');
    acks.push('garage epoxy floor');
  }
  if (specialty.furniture) {
    addSpecialty('furniture');
    acks.push('furniture piece');
  }

  // Rental unit / apartment / condo — whole-unit scope, not a single room
  const unitCtx = extractUnitContext(text);
  if (unitCtx.impliesWholeUnit && !prev.interiorScope && prev.selectedRooms.length === 0) {
    patch.interiorScope = 'whole_house';
    acks.push('whole unit');
  }


  // Exterior architectural features
  const ext = extractExteriorFeatures(text);
  if (ext.garageDoor && prev.garageDoor === 'none') {
    patch.garageDoor = ext.garageDoor;
    acks.push(`${ext.garageDoor} garage door`);
  }
  if (ext.entryDoor && prev.entryDoor === 'no') {
    patch.entryDoor = 'yes';
    acks.push('entry door');
  }
  if (ext.deck && prev.deck === 'none') {
    patch.deck = 'yes';
    if (ext.deckSize) patch.deckSize = ext.deckSize;
    acks.push('deck');
  }
  if (ext.fence && prev.fence === 'none') {
    patch.fence = 'yes';
    if (ext.fenceType) patch.fenceType = ext.fenceType;
    if (ext.fenceLinearFeet) patch.fenceLinearFeet = ext.fenceLinearFeet;
    acks.push(ext.fenceType === 'picket_4ft' ? 'picket fence' : 'fence');
  }
  if (ext.railings && prev.railings === 'none') {
    patch.railings = 'yes';
    if (ext.railingType) patch.railingType = ext.railingType;
    acks.push('railings');
  }
  if (ext.balconies && prev.balconies === 'none') {
    patch.balconies = 'yes';
    acks.push('balconies');
  }
  if (ext.gutters && prev.gutters === 'no') {
    patch.gutters = 'yes';
    acks.push('gutters');
  }
  if (ext.foundation && prev.foundation === 'no') {
    patch.foundation = 'yes';
    acks.push('foundation');
  }
  if (ext.overhangs && prev.overhangs === 'no') {
    patch.overhangs = 'yes';
    acks.push('overhangs/patio cover');
  }
  if (ext.soffitsEaves && prev.soffitsEaves !== 'yes') {
    patch.soffitsEaves = 'yes';
    acks.push('soffits & eaves');
  }
  if (ext.exteriorShutters && prev.exteriorShutters === 'no') {
    patch.exteriorShutters = 'yes';
    acks.push('exterior shutters');
  }
  if (ext.exteriorWindows && prev.exteriorWindows === 'none') {
    patch.exteriorWindows = 'trim_only';
    acks.push('exterior window trim');
  }

  // Interior architectural details
  const interiorDetails = extractInteriorDetails(text);
  if (interiorDetails.doorFrames && prev.doorFrames === 'no') {
    patch.doorFrames = 'yes';
    acks.push('door frames');
  }
  if (interiorDetails.cabinetInsides && prev.cabinetScope !== 'inside_too') {
    patch.cabinetScope = 'inside_too';
    acks.push('cabinet interiors');
  }
  // "shutters" on an outside job are the outside ones; only an inside job reads them as interior shutters
  if (interiorDetails.interiorShutters && ((patch.projectType ?? prev.projectType) === 'exterior')) {
    if (prev.exteriorShutters === 'no') {
      patch.exteriorShutters = 'yes';
      acks.push('shutters');
    }
  } else if (interiorDetails.interiorShutters && prev.interiorShutters === 'no') {
    patch.interiorShutters = 'yes';
    acks.push('interior shutters');
  }
  if (interiorDetails.stairway && prev.stairways === 'none') {
    patch.stairways = 'yes';
    patch.stairwayDetails = interiorDetails.stairwayWithRailings ? 'walls_and_railings' : 'walls_only';
    acks.push('staircase');
  } else if (interiorDetails.stairwayWithRailings && prev.stairways === 'yes' && prev.stairwayDetails !== 'walls_and_railings') {
    patch.stairwayDetails = 'walls_and_railings';
    acks.push('bannister/railings');
  }
  if (interiorDetails.interiorBrick && !prev.specialtyServices.includes('brick')) {
    patch.specialtyServices = [...(patch.specialtyServices ?? prev.specialtyServices), 'brick'];
    acks.push('interior brick');
  }
  if (interiorDetails.baseboardsMentioned && prev.baseboards !== 'yes') {
    patch.baseboards = 'yes';
  }

  // French-pane windows/doors
  const frenchPane = extractFrenchPane(text);
  if (frenchPane.window && !prev.windowTypes.includes('french_pane')) {
    patch.windowTypes = [...(patch.windowTypes ?? prev.windowTypes), 'french_pane'];
    acks.push('French-pane windows');
  }
  if (frenchPane.door && !prev.doorTypes.includes('french')) {
    patch.doorTypes = [...(patch.doorTypes ?? prev.doorTypes), 'french'];
    acks.push('French doors');
  }

  // Surface scope limiters. Skipped when the reply is answering a different question: "just regular trim" to the trim
  // question means baseboards, not "paint only the trim".
  // Narrow follow-ups (a specific surface's finish, condition, a yes/no upsell offer...) are never the broad "which surfaces?"
  // question, so a reply naming one thing in passing ("just doors and door casings", answering the baseboards upsell) must not
  // be read as the customer re-declaring the whole job's scope — that would silently drop surfaces already established earlier
  // (the same class of bug as a backyard fence silently erasing an already-established whole-house exterior job).
  const scopeBlockedBy = ['which_rooms', 'trim_door_finish', 'cabinet_finish', 'trim_scope', 'condition', 'property_ownership', 'color_change', 'location', 'timeline_and_access', 'commercial_access', 'siding', 'stories', 'house_size', 'room_size', 'reno_context', 'popcorn_extent', 'upsell_ceilings', 'upsell_trim', 'upsell_doors', 'upsell_cabinets'];
  const surf = lastBotTopicId && (scopeBlockedBy.includes(lastBotTopicId) || lastBotTopicId.startsWith('ext_')) ? ({} as ReturnType<typeof extractSurfaceScope>) : extractSurfaceScope(text);
  // A plain list as the answer to "which surfaces?" ("walls", "walls and ceilings", "walls ceilings trim") means exactly those.
  const onlySurfaceWords = /^\s*(?:(?:just|only|and|the|with|plus|also|,|&|\+)\s*)*(?:(?:walls?|ceilings?|trim|baseboards?|doors?)\s*(?:,|and|&|\+|\/)?\s*)+[.!]?\s*$/i.test(text);
  let listParsed = false;
  if ((lastBotTopicId === 'surfaces' || onlySurfaceWords) && !surf.everything) {
    const low = text.toLowerCase();
    // earlier the customer already ruled something out ("no trim"): this reply only adds to that, it doesn't restate the whole scope
    const partialMode = lastBotTopicId === 'surfaces' && !prev.surfacesAddressed && (prev.interiorTrim === 'no' || prev.interiorCeilings === 'no' || prev.interiorDoors === 'none');
    const negatedPartial = (word: string) =>
      new RegExp('\\b(?:no|not|without|skip|except|leave|keep)\\s+(?:the\\s+|any\\s+|our\\s+)?' + word + '\\b').test(low) ||
      new RegExp('\\b' + word + '\\s+(?:can\\s+)?(?:stay|stays|remain|as[\\s-]is|untouched|skipped|are\\s+fine|is\\s+fine|not\\s+included)\\b').test(low);
    if (partialMode) {
      const pw = /\bceilings?\b/.test(low), pd = /\bdoors?\b/.test(low), ptr = /\b(trim|baseboards?|casings?)\b/.test(low);
      const refusal = /^\s*(?:no|nope|nah|neither|none|skip (?:them|those|it)|leave (?:them|it|those)|as[\s-]is|not needed|just the walls|walls only)\b/.test(low);
      if (refusal) {
        surf.ceilings = 'no'; surf.doors = 'no'; surf.trim = 'no';
      } else {
        if (pw && !negatedPartial('ceilings?')) surf.ceilings = 'yes';
        if (pd && !negatedPartial('doors?')) surf.doors = 'yes';
        if (ptr && !negatedPartial('(?:trim|baseboards?|casings?)')) surf.trim = 'yes';
        if (pw && negatedPartial('ceilings?')) surf.ceilings = 'no';
        if (pd && negatedPartial('doors?')) surf.doors = 'no';
        if (/\b(both|all|everything|yes|yeah|yep|sure)\b/.test(low) && !pw && !pd) { surf.ceilings = 'yes'; surf.doors = 'yes'; }
        if (/\bno\s+(?:the\s+)?ceilings?\b|\bwithout\s+(?:the\s+)?ceilings?\b/.test(low)) surf.ceilings = 'no';
        if (/\bno\s+(?:the\s+)?doors?\b|\bwithout\s+(?:the\s+)?doors?\b/.test(low)) surf.doors = 'no';
      }
      listParsed = true;
    } else {
    const NEG = "(?:no|not|without|skip|except|excluding|don'?t (?:paint|do|need)(?: the)?)\\s+(?:the\\s+|any\\s+|our\\s+)?(?:\\w+\\s+)?";
    const named = (word: string) => new RegExp('\\b' + word + '\\b').test(low);
    const negated = (word: string) =>
      new RegExp('\\b' + NEG + word + '\\b').test(low) ||
      new RegExp('\\b(?:leave|skip|keep|ignore)\\s+(?:the\\s+|our\\s+)?' + word + '\\b').test(low) ||
      new RegExp('\\b' + word + '\\s+(?:can\\s+)?(?:stay|stays|remain|as[\\s-]is|untouched|skipped|are\\s+fine|is\\s+fine|not\\s+included)\\b').test(low);
    const mentionW = named('walls?'), mentionC = named('ceilings?'), mentionTr = named('(?:trim|baseboards?|casings?|molding|moulding)'), mentionD = named('doors?');
    const w = mentionW && !negated('walls?'), c = mentionC && !negated('ceilings?'), tr = mentionTr && !negated('(?:trim|baseboards?|casings?|molding|moulding)'), d = mentionD && !negated('doors?');
    if (!w && !c && !tr && !d && (mentionW || mentionC || mentionTr || mentionD)) {
      // only negations ("no trim"): rule those out and leave the rest of the scope open
      if (mentionW) surf.walls = 'no';
      if (mentionC) surf.ceilings = 'no';
      if (mentionTr) surf.trim = 'no';
      if (mentionD) surf.doors = 'no';
    }
    if (/\b(everything|all of it|the works|full (?:package|scope)|(?:the )?whole (?:thing|room|place|apartment|house|home|unit|space)|the usual|standard)\b/.test(low)) {
      surf.everything = true;
      surf.walls = 'yes'; surf.ceilings = 'yes'; surf.trim = 'yes'; surf.doors = 'yes';
    } else if (w || c || tr || d) {
      // "yes the ceilings too, but not the trim": "too" adds to what the room already has (the walls), so only what is named or
      // refused changes; a plain list ("ceilings and trim") still means exactly those.
      const additive = /\b(?:too|also|as well|plus|in addition|along with)\b/.test(low) && !/\b(?:only|just)\b/.test(low);
      const decide = (on: boolean, mentioned: boolean): 'yes' | 'no' | undefined => (on ? 'yes' : additive && !mentioned ? undefined : 'no');
      surf.walls = decide(w, mentionW);
      surf.ceilings = decide(c, mentionC);
      surf.trim = decide(tr, mentionTr);
      surf.doors = decide(d, mentionD);
      listParsed = true;
    }
    }
  }
  if (surf.walls !== undefined) patch.interiorWalls = surf.walls;
  if (surf.ceilings !== undefined) patch.interiorCeilings = surf.ceilings;
  if (surf.trim !== undefined) patch.interiorTrim = surf.trim;
  if (surf.doors !== undefined) patch.interiorDoors = surf.doors === 'yes' ? 'some' : 'none';
  if (surf.closets !== undefined) patch.closets = surf.closets === 'yes' ? 'standard' : 'none';
  if (surf.everything) {
    acks.push('whole room');
    // "the whole room" is the full package, trim and doors included, which the estimator reads back to the customer; no separate trim question
    patch.trimScopeAddressed = true;
  }
  if (surf.walls === 'yes' && surf.trim === 'no') {
    const named = [surf.walls === 'yes' ? 'walls' : '', surf.ceilings === 'yes' ? 'ceilings' : '', surf.doors === 'yes' ? 'doors' : ''].filter(Boolean);
    acks.push(named.length === 1 ? 'walls only' : named.join(' and ') + ', no trim');
  }
  const decidedWalls = surf.walls !== undefined || surf.everything;
  const partialOnly = !listParsed && !decidedWalls && (surf.ceilings !== undefined || surf.trim !== undefined || surf.doors !== undefined);
  if (listParsed || decidedWalls || (surf.ceilings !== undefined && surf.trim !== undefined)) {
    patch.surfacesAddressed = true;
  } else if (partialOnly) {
    // "no trim" alone doesn't say what happens to the ceilings and doors, so the surfaces question stays open
  } else if (!prev.surfacesAddressed) {
    // A plain narrative listing — e.g. "ceilings painted, walls painted,
    // trim and doors painted" — describes the full package just as clearly
    // as the word "everything" does, but extractSurfaceScope only
    // recognizes explicit "just"/"only"/"everything" framing. Since the
    // default field values already ARE "everything" (interiorWalls/
    // Ceilings/Trim default 'yes', interiorDoors defaults 'some'), no
    // field needs to change here — this only needs to mark the topic
    // addressed so it stops being re-asked. Require 3+ of the 4 surface
    // words together so a passing single mention ("watch the trim on the
    // stairs") doesn't get misread as a full scope statement.
    const tLower = text.toLowerCase();
    const mentionCount = [/\bwalls?\b/, /\bceilings?\b/, /\btrim\b/, /\bdoors?\b/]
      .filter((re) => re.test(tLower)).length;
    if (mentionCount >= 3) patch.surfacesAddressed = true;
  }

  // Trim/woodwork scope — "trim" alone is ambiguous (it prices baseboards
  // only; door frames/casings, closet shelving, and built-ins each price
  // separately), so once trim is in scope, track whether that ambiguity
  // was ever actually resolved. interiorDetails (line frames/jambs/casings)
  // and specialty (built-ins) were already extracted above and handle the
  // specific mentions; this only needs the broad "all the woodwork" catch-
  // all and the "not sure" case.
  const trimNowInScope = (patch.interiorTrim ?? prev.interiorTrim) === 'yes';
  if (trimNowInScope && !prev.trimScopeAddressed) {
    const tLower = text.toLowerCase();
    const allWoodwork = /\ball (?:the )?wood\s*work\b|\beverything wood\b|\ball\s+the\s+woodwork\b|\bevery(?:thing)?\b.{0,20}\bwood\b/.test(tLower);
    if (allWoodwork) {
      if (prev.doorFrames !== 'yes') { patch.doorFrames = 'yes'; acks.push('door frames'); }
      if (!prev.specialtyServices.includes('built_ins')) addSpecialty('built_ins');
    }
    if (
      interiorDetails.doorFrames ||
      specialty.builtIns ||
      allWoodwork ||
      /\b(just|only)\b.{0,15}\bbaseboards?\b|\bbaseboards?\b.{0,10}\bonly\b/.test(tLower) ||
      /\bnot sure\b|\bno idea\b|\bdon'?t know\b/.test(tLower)
    ) {
      patch.trimScopeAddressed = true;
    }
  }

  // Room size (qualitative or dimensions)
  if (!prev.squareFeet) {
    const rs = extractRoomSize(text);
    if (rs.sqft) {
      // sqft here refers to FLOOR sqft; store on squareFeet only if this seems whole-project
      // For single-room contexts, mark the room's floor sqft in a note.
      patch.additionalDetails = `${prev.additionalDetails ? prev.additionalDetails + '; ' : ''}room ${rs.widthFt && rs.lengthFt ? `${rs.widthFt}x${rs.lengthFt}` : `${rs.sqft}sqft`}`;
      acks.push(`${rs.widthFt && rs.lengthFt ? `${rs.widthFt}×${rs.lengthFt}` : `${rs.sqft} sqft`}`);
    } else if (rs.size) {
      patch.additionalDetails = `${prev.additionalDetails ? prev.additionalDetails + '; ' : ''}${rs.size} room`;
      acks.push(`${rs.size} room`);
    }
  }

  // Sheen
  const sheen = extractSheen(text);
  if (sheen) {
    patch.additionalDetails = `${prev.additionalDetails ? prev.additionalDetails + '; ' : ''}${sheen} sheen`;
  }

  // Retaining walls — always exterior (handled by derive()'s projectType
  // inference), but there's no dedicated pricing field for them like there
  // is for fences/decks/gutters, so surface it as a note rather than
  // silently dropping it. Flags it for manual follow-up instead of guessing
  // at masonry-paint pricing.
  if (/\bretaining wall/.test(text.toLowerCase()) && !prev.additionalDetails.toLowerCase().includes('retaining wall')) {
    const base = patch.additionalDetails ?? prev.additionalDetails;
    patch.additionalDetails = `${base ? base + '; ' : ''}retaining wall mentioned — needs manual follow-up`;
    acks.push('retaining wall (noted)');
  }

  return { patch, acknowledgements: acks };
}
