// ============================================================================
// Chat Estimator Engine (v2)
// ============================================================================
// Flow per user message:
//   1. Classify intent (is this a question back to me? uncertainty? info?)
//   2. Extract explicit facts
//   3. Derive implicit facts from the full transcript
//   4. Route:
//        - meta_* intent → answer from metaBank
//        - ask_clarification → re-ask last topic's clarify
//        - ask_example → last topic's example
//        - express_uncertainty → sympathetic + skip-forward
//        - frustration → reset prompt
//        - greeting → warm acknowledgement + ask what they need
//        - ready_to_finish → jump to finalize
//        - provide_info / scope_limiter / negation / confirmation → advance topic
//   5. If no topics left, finalize with the full estimate.
// ============================================================================

import type { EstimatorContext, EstimateBreakdown, EstimateLineItem, UserResponseStyle } from '../types';
import { calculateEstimate } from '../estimateEngine';
import { supabase } from '../supabase';
import { extractAll, extractExteriorFeatures, extractCeilingHeight, extractPhotoTriggers, extractTimeline, extractPropertyType, extractAccessSignals, extractZip, extractSquareFeet, extractBedroomCount, extractBathroomCount, extractStories, readBathroomAnswer, halfBathsSaid, bathroomLabel } from './extractors';
import { getStateFromZip } from '../zipCodeData';
import { hasScopeLimiter } from './scopeWords';
import { lookupZipCity } from '../zipLookup';
import { reviewLocally, reviewWithAI, hasPaintingScope, keepMessage, isFlaggedMessage, profanityScan, type ReviewResult } from './conversationReview';
import { saysItemsOnly } from './items';
import { isDenial, denialIsAboutScope, recentRecognized, recapSentence } from './clarify';
import { readRetraction, RETRACT_CUE } from './retractions';
import { holdConflicts, settleConflicts } from './conflicts';
import { extractTiming, timelineFromStart } from './dateParsing';
import { defaultAssumptions, applyAssumptions, type Assumption } from './defaultAssumptions';
import {
  matchSituations,
  stackedMultiplier,
  stackedAddend,
  type MatchedSituation,
} from '../pricing/situations';
import { classifyIntent, hasIntent, type Intent, type IntentResult } from './intents';
import { derive, applyDerivations } from './derivation';
import { pickNextTopic, pickRetryTopic, findTopic, metaBank, isStandaloneOnlyJob, wrapupQuestion, type Topic } from './topics';
import { extractWithLLM } from './llmClient';
import { highestPriceAssumption, sanitizeLlmPatch } from './dismissive';
import { makeInitialContext } from './defaultContext';
import { extractDetails, DETAIL_TOPIC_IDS } from './details';
import { GREETING_TEXT } from '../greeting';
import { detectExtras } from './extras';
import { faqAnswer } from './faq';
import { extractTreatments, isTouchUpOnly } from './treatments';
import { reconcileJobParts } from './jobParts';
import { answeredEarlier } from './transcriptCheck';
import { isPushback, narrowingPatch, scopeRecap } from './pushback';
import { readRoomTraits } from './roomTraits';
import { friendlyDate } from './dateParsing';
import { spokenDigitsToNumbers } from './spokenDigits';
import { readDeckDetails, isDeckTalk } from './deckDetails';
import { readItemAnswers, itemAnswerKey } from './itemInterviews';
import { detectFriction, type FrictionEvent } from './selfCheck';
import { recordedDetails, usableMismatches, questionFor, exampleFor, keptNote, readCheckAnswer, changeFor, MAX_MISMATCHES, type Mismatch } from './detailsCheck';
import { scrub } from './selfReview';
import { implausible } from './plausibility';
import { reportConversation } from './selfReview';

// ===== Message / state =====

// Rotates so an acknowledgment lead-in doesn't say the exact same
// "Got it —" verbatim every single turn of a long conversation.
const ACK_LEAD_INS = ['Got it —', 'Noted —', 'Okay —', 'Understood —', 'Gotcha —', 'No problem —'];

export type ChatRole = 'bot' | 'user';

export interface ChatMessage {
  role: ChatRole;
  text: string;
  timestamp: number;
  ackChips?: string[];
  /** What this bot message is asking, when it isn't the topic in `lastBotTopic` (the closing 'anything else?' and the photos step), so the answer box can show the right hint. */
  topicId?: string;
  /** A message the review set aside (abuse): it stays on screen but is never priced from or sent on to painters. */
  setAside?: boolean;
}

/** A restorable snapshot of everything EXCEPT the visible chat history, so
 * "back up" can undo the last exchange's effect on state without erasing
 * what was actually said. Deliberately plain/JSON-safe (lastBotTopicId, not
 * the Topic object) — see the lastBotTopic serialization note below. */
export interface ChatSnapshot {
  ctx: EstimatorContext;
  transcript: string;
  askedIds: string[];
  retriedIds: string[];
  lastBotTopicId: string | null;
  wrapupAsked: boolean;
  photosAsked?: boolean;
}

export interface ChatState {
  ctx: EstimatorContext;
  history: ChatMessage[];
  transcript: string;
  askedIds: string[];
  /** Topics that were asked but the user answered something else instead —
   * circled back to once, before giving up and falling to the generic
   * wrap-up "what's missing" prompt instead of asking forever. */
  retriedIds: string[];
  /** Topics where the customer's reply didn't fit and the bot asked what they meant (done once per topic, then it moves on). */
  clarifiedIds?: string[];
  /** The last topic the bot asked about, for clarification replies. */
  lastBotTopic: Topic | null;
  /** Has the bot asked its "anything else I should know?" question? */
  wrapupAsked: boolean;
  /** Has the bot asked for photos and said it has enough to price it (the last step before the number)? */
  photosAsked?: boolean;
  /** Signs the conversation went badly ("I already said that", "that's not what I meant"): kept for the live correction and the review after the quote. */
  friction?: FrictionEvent[];
  finalEstimate: ChatResult | null;
  /** Mismatch questions still to be answered before the price (detailsCheck.ts); the first one is the question on screen. */
  pendingChecks?: { items: Mismatch[]; opened: string[]; reasked?: boolean };
  /** The check turned up work with questions of its own: they are being asked, and the price follows the last one. */
  checkFollowUp?: boolean;
  /** The recorded details as last checked: the check runs again only if they change. */
  checkedDetails?: string;
  /** State from immediately before the last processed message, restorable
   * via "back up". Single-level undo only (no redo/multi-step). */
  undoSnapshot: ChatSnapshot | null;
}

export interface ChatResult {
  estimate: EstimateBreakdown;
  ctx: EstimatorContext;
  assumptions: Assumption[];
  matchedSituations: MatchedSituation[];
  summary: string;
  /** Kept so the price can be recalculated when the customer takes items or rooms off it. */
  transcript?: string;
  loyaltyDiscountPercent?: number;
}

// ===== Initial state =====

export { makeInitialContext };

/**
 * "Work with again": a fresh conversation for a painter the customer has used before. Their ZIP from that job is known from
 * the start (so the location question is skipped and the right group of painters is searched), and the chosen painter is
 * remembered so they come first in the results, priced for that painter.
 */
export function makeWorkWithAgainState(painter: { id: string; companyName: string; zip: string }): ChatState {
  const state = makeInitialState();
  const ctx: EstimatorContext = {
    ...state.ctx,
    zipCode: /^\d{5}$/.test(painter.zip) ? painter.zip : '',
    state: /^\d{5}$/.test(painter.zip) ? getStateFromZip(painter.zip) : '',
    zipFromHistory: /^\d{5}$/.test(painter.zip),
    preferredPainterId: painter.id,
    preferredPainterName: painter.companyName,
  };
  const where = ctx.zipCode ? ` I'll use ZIP ${ctx.zipCode} from your last job with them (tell me if this one is somewhere else).` : '';
  return {
    ...state,
    ctx,
    history: [
      {
        role: 'bot',
        text: `Welcome back! You're working with ${painter.companyName} again.${where} What do you need painted?`,
        timestamp: Date.now(),
      },
    ],
  };
}

export function makeInitialState(): ChatState {
  return {
    ctx: makeInitialContext(),
    history: [
      {
        role: 'bot',
        text: GREETING_TEXT,
        timestamp: Date.now(),
      },
    ],
    transcript: '',
    askedIds: [],
    retriedIds: [],
    lastBotTopic: null,
    wrapupAsked: false,
    finalEstimate: null,
    undoSnapshot: null,
  };
}

/**
 * Records a photo the customer just uploaded in response to a
 * `[[photo:id|label]]` link (or the generic end-of-chat property-photo
 * ask), marks that request fulfilled, and has the bot briefly acknowledge
 * it. Called directly by the UI's upload handler — no LLM/extraction
 * involved, since the "which request does this fulfill" mapping is already
 * known (the user clicked a specific link).
 */
export function applyUploadedPhoto(
  state: ChatState,
  requestId: string,
  photo: { url: string; description: string; label: string },
): ChatState {
  const photoRequests = state.ctx.photoRequests.map((r) =>
    r.id === requestId ? { ...r, fulfilled: true } : r,
  );
  const photos = [...state.ctx.photos, { id: `${requestId}-${Date.now()}`, ...photo }];
  return {
    ...state,
    ctx: { ...state.ctx, photoRequests, photos },
    history: [
      ...state.history,
      botMessage(`Got the photo of ${photo.label} — thanks, that helps a lot.`),
    ],
  };
}

/** Several photos attached at once from the popup (they count as the pictures of the property). */
export function applyUploadedPhotos(
  state: ChatState,
  photos: { url: string; description: string }[],
): ChatState {
  const photoRequests = state.ctx.photoRequests.map((r) => (r.id === 'property' ? { ...r, fulfilled: true } : r));
  const stamp = Date.now();
  const added = photos.map((p, i) => ({ id: `property-${stamp}-${i}`, url: p.url, description: p.description, label: 'the property' }));
  return {
    ...state,
    ctx: { ...state.ctx, photoRequests, photos: [...state.ctx.photos, ...added] },
    history: [
      ...state.history,
      botMessage(photos.length === 1 ? 'Got the photo, thanks, that helps a lot.' : `Got ${photos.length} photos, thanks, that helps a lot.`),
    ],
  };
}

export interface PhotoAssessment {
  severity: 'minor' | 'moderate' | 'extensive' | null;
  matchesDescription: boolean;
  note: string;
}

// Which pricing field a photo's visual severity read feeds, and how the
// generic minor/moderate/extensive scale maps onto that field's own
// vocabulary. Only requests with a clear existing pricing lever are listed
// here — everything else's photo is still attached/forwarded, just without
// an automatic pricing adjustment.
const SEVERITY_TARGETS: Record<string, { field: 'drywallRepairExtent' | 'closetShelving'; map: Record<string, string> }> = {
  extensive_repair: { field: 'drywallRepairExtent', map: { minor: 'minor', moderate: 'moderate', extensive: 'major' } },
  closet_shelving: { field: 'closetShelving', map: { minor: 'wire', moderate: 'built_in', extensive: 'extensive' } },
};

/**
 * Folds a vision assessment of an uploaded photo into the estimate — for
 * the two trigger types with a clear existing pricing lever (repair
 * extent, closet shelving scope), and always as a brief bot note either
 * way. Called once analyze-quote-photo resolves, which happens after the
 * photo is already attached — this only refines pricing, it never blocks
 * or delays showing the photo as attached.
 */
export function applyPhotoAssessment(state: ChatState, requestId: string, assessment: PhotoAssessment): ChatState {
  let ctx = state.ctx;
  const target = assessment.severity ? SEVERITY_TARGETS[requestId] : undefined;
  if (target) {
    const mapped = target.map[assessment.severity!];
    if (mapped) {
      ctx = { ...ctx, [target.field]: mapped, conditionAddressed: true };
    }
  }
  if (!assessment.note.trim()) {
    return ctx === state.ctx ? state : { ...state, ctx };
  }
  return {
    ...state,
    ctx,
    history: [...state.history, botMessage(assessment.note.trim())],
  };
}

// ===== Persistence (sessionStorage) =====
//
// Bump this whenever ChatState or EstimatorContext's shape changes in a way
// that could break loading an older saved conversation. Without a version
// check, a schema change (a field added/removed/repurposed) could silently
// load a subtly-incompatible object and misbehave in ways that are hard to
// trace back to "the browser had stale storage."
//
// Also bump for a content-only change worth forcing everyone to see fresh
// (e.g. the greeting text) — sessionStorage survives a hard refresh, so a
// restored conversation keeps whatever greeting was baked into history[0]
// at the time it was saved, and (separately) ChatPanel's scroll-triggered
// read-aloud only fires for a still-fresh conversation, so a restored
// mid-conversation session silently never autoplays either.
const CHAT_STATE_SCHEMA_VERSION = 6;

/**
 * `lastBotTopic` is a `Topic` object with live function properties (ask,
 * clarify, example). JSON.stringify silently drops functions, so a
 * naive persist/restore round-trip leaves `lastBotTopic` a hollow object
 * that throws the moment anything calls `.ask()` on it — every message
 * after a restore would fail. Store just the topic id and re-resolve the
 * real Topic (with its functions intact) via findTopic() on load instead.
 */
export function serializeChatState(state: ChatState): string {
  return JSON.stringify(chatStateToPortable(state));
}

/** Returns null (caller should fall back to makeInitialState()) if the saved data is missing, corrupt, or from an incompatible schema version. */
export function deserializeChatState(json: string): ChatState | null {
  try {
    return chatStateFromPortable(JSON.parse(json));
  } catch {
    return null;
  }
}

/**
 * Same shape as serializeChatState()/deserializeChatState() but as a plain
 * object rather than a JSON string, for storing directly in a JSONB
 * column (account-level persistence for signed-in users — see
 * chatEstimator/accountPersistence.ts) instead of round-tripping through
 * an extra layer of string encoding.
 */
export function chatStateToPortable(state: ChatState): unknown {
  return {
    version: CHAT_STATE_SCHEMA_VERSION,
    state: { ...state, lastBotTopic: state.lastBotTopic?.id ?? null },
  };
}

/** Returns null if the data is missing, corrupt, or from an incompatible schema version. */
export function chatStateFromPortable(parsed: unknown): ChatState | null {
  const p = parsed as { version?: number; state?: unknown } | null;
  if (!p || p.version !== CHAT_STATE_SCHEMA_VERSION || !p.state) return null;
  const raw = p.state as ChatState & { lastBotTopic: string | null };
  return {
    ...raw,
    lastBotTopic: raw.lastBotTopic ? findTopic(raw.lastBotTopic) : null,
  };
}

// ===== Core turn handler =====
/** Step one of the wrap-up: "anything else I should know?". Its answer is read (fences, notes for the painters...) and kept with the job. Ceiling height is its own question (ceiling_height), not asked here. */
function notesStep(s: ChatState, ctxNext: EstimatorContext, acknowledgements: string[]): TurnResult {
  const lead = acknowledgements.length > 0 ? `${ACK_LEAD_INS[s.askedIds.length % ACK_LEAD_INS.length]} ${acknowledgements.join(', ')}. ` : '';
  return {
    state: {
      ...s,
      wrapupAsked: true,
      lastBotTopic: null, // the question on the table is now the closing one, not whatever was asked before it
      askedIds: [...s.askedIds, 'wrapup'],
      history: [...s.history, { ...botMessage(`${lead}Almost there. ${wrapupQuestion(ctxNext)} If not, just say "no".`), topicId: 'wrapup' }],
    },
    done: null,
  };
}

/** Step two: photos, and the offer to price it. Anything said here is still counted. */
function photosStep(s: ChatState, ctxNext: EstimatorContext, acknowledgements: string[]): TurnResult {
  // One more photo ask at the very end regardless of whether anything else triggered one: actual property photos help painters
  // respond faster and with more confidence.
  const alreadyAskedForProperty = ctxNext.photoRequests.some((r) => r.id === 'property');
  const propertyMarker = alreadyAskedForProperty ? '' : '[[photos|attach photo]] ';
  // Anything raised earlier in the conversation that never got a photo attached is mentioned here, the last natural chance.
  const unfulfilled = ctxNext.photoRequests.filter((r) => !r.fulfilled && r.id !== 'property');
  const reminderMarkers = unfulfilled.map((r) => `[[photo:${r.id}|${r.label}]]`).join(' ');
  const reminderLeadIn = unfulfilled.length > 0 ? `While we're at it, I still don't have a picture for ${unfulfilled.length === 1 ? 'this' : 'these'}: ` : '';
  const noted = acknowledgements.length > 0 ? `Noted: ${acknowledgements.join(', ')}. ` : '';
  return {
    state: {
      ...s,
      ctx: alreadyAskedForProperty ? s.ctx : { ...s.ctx, photoRequests: [...s.ctx.photoRequests, { id: 'property', label: 'the property', fulfilled: false }] },
      photosAsked: true,
      lastBotTopic: null,
      history: [
        ...s.history,
        {
          ...botMessage(
          `${noted}I think I've got enough to put a number together. ${reminderLeadIn}${reminderMarkers}${reminderMarkers ? ' ' : ''}A couple of photos of the property help painters respond faster and with more confidence, please attach some here. ${propertyMarker}` +
            "When you're ready, just say 'run it' and I'll price it out.",
          ),
          topicId: 'photos',
        },
      ],
    },
    done: null,
  };
}


export interface TurnResult {
  state: ChatState;
  done: ChatResult | null;
}

function botMessage(text: string): ChatMessage {
  return { role: 'bot', text, timestamp: Date.now() };
}

function classifyResponseStyle(avgLen: number): UserResponseStyle {
  if (avgLen < 15) return 'terse';
  if (avgLen > 120) return 'detailed';
  return 'normal';
}

/**
 * Understand the user's message: try the LLM-backed extractor first (better
 * language understanding, same output shape), and fall back to the local
 * regex rules engine if the LLM call fails, times out, or is unreachable.
 */
// A real conversation finalizes well within this many exchanges — going far
// beyond it looks like a runaway/abusive session, so stop spending on LLM
// calls for it and quietly drop to the free local engine instead.
const MAX_LLM_TURNS = 40;

/** True while a correction is being read against an earlier question: those readings use the free local rules only (several are tried in a row). */
let correctionPass = false;

async function understand(
  trimmed: string,
  state: ChatState,
): Promise<{ intent: IntentResult; patch: Partial<EstimatorContext>; acknowledgements: string[] }> {
  const llm = correctionPass || state.history.length > MAX_LLM_TURNS ? null : await extractWithLLM(
    trimmed,
    state.ctx,
    state.history.map((m) => ({ role: m.role, text: m.text })),
    state.lastBotTopic ? state.lastBotTopic.ask(state.ctx) : null,
  );
  if (llm) {
    // Anything the reader concluded that the customer didn't say (inside/outside from a bare "house with trim") is dropped.
    const patch = sanitizeLlmPatch(trimmed, state.ctx, state.lastBotTopic?.id ?? null, llm.patch);
    // a bare count to "how many bathrooms?" ("1 and a half") is read the same way whether or not the AI reader caught it
    const baths = state.lastBotTopic?.id === 'bathroom_count' ? readBathroomAnswer(trimmed) : null;
    if (baths) patch.bathroomCount = baths;
    let acknowledgements = llm.acknowledgements;
    if (patch.bathroomCount !== undefined && patch.bathroomCount !== null) {
      // "1 and a half" is priced as 2 rooms but read back the way the customer said it (the AI reader only has the rounded number)
      const said = halfBathsSaid(trimmed, state.lastBotTopic?.id === 'bathroom_count');
      patch.bathroomsSaid = said;
      if (said) acknowledgements = [...acknowledgements.filter((a) => !/\bbath/i.test(a)), `${bathroomLabel(patch.bathroomCount, said)}-bath`];
    }
    // "Doesn't matter, just want it done" has been tagged as a deflection or plain info: our own check says what it is.
    const dismissive = classifyIntent(trimmed).intents.includes('dismissive');
    const intents: Intent[] = dismissive ? ['dismissive', ...llm.intents.filter((i) => i !== 'deflection' && i !== 'off_topic' && i !== 'provide_info' && i !== 'dismissive')] : llm.intents;
    return {
      intent: { intents, normalized: trimmed.toLowerCase(), isQuestion: trimmed.trim().endsWith('?') },
      patch,
      acknowledgements,
    };
  }
  const intent = classifyIntent(trimmed);
  const extracted = extractAll(trimmed, state.ctx, state.lastBotTopic?.id ?? null);
  return { intent, patch: extracted.patch, acknowledgements: extracted.acknowledgements };
}

// Deliberately a local, zero-cost regex check — not routed through the LLM
// at all — so "back up" always works instantly and for free regardless of
// how the model would classify it.
const BACK_UP_RE = /^(back\s*up|go\s*back|undo(?:\s+that)?|previous\s+question)[\s.!?]*$/i;

/** "Wait a minute", "hold on", "one sec": a pause, not an answer. */
const HOLD_RE = /^\s*(?:wait|hold on|hold up|hang on|one (?:sec|second|moment|minute)|just a (?:sec|second|moment|minute)|give me a (?:sec|second|moment|minute)|let me think)(?:\s+(?:a\s+)?(?:sec|second|moment|minute))?\s*[.!]*\s*$/i;

/** Words that mean "I'm fixing something I said before" (read alongside the facts in the same message, which then replace the old ones). */
const CORRECTION_CUE = /\b(actually|on second thought|second thoughts?|correction|switch (?:it|that|them|the) to|rather|correct (?:that|myself)|let me correct|oh wait|wait,|wait,? no|no,? wait|sorry,|i meant|i mean|make that|change (?:it|that|the|my)|should (?:be|say)|instead|not [\w ]{0,20} but|never ?mind|scratch that|forget that|my bad|that'?s (?:wrong|not right|incorrect)|(?:is|it'?s|are) (?:really|actually)|no,?\s+(?:it'?s|its|the [\w ]{1,18}? (?:is|was)))\b/i;

function snapshotOf(state: ChatState): ChatSnapshot {
  return {
    ctx: state.ctx,
    transcript: state.transcript,
    askedIds: state.askedIds,
    retriedIds: state.retriedIds,
    lastBotTopicId: state.lastBotTopic?.id ?? null,
    wrapupAsked: state.wrapupAsked,
    photosAsked: state.photosAsked,
  };
}

export async function handleUserMessage(state: ChatState, userText: string, customerId?: string): Promise<TurnResult> {
  const trimmed = userText.trim();
  if (!trimmed) return { state, done: null };

  // the reply to a "did you mean...?" asked just before the price
  if (state.pendingChecks) {
    const dropped = state.pendingChecks.items;
    const answered = await answerCheck(state, trimmed, customerId);
    if (answered) return answered;
    // something else was said: hear it as an ordinary message, don't start the check over, and say what the price is going on
    const heard = await handleUserMessage({ ...state, pendingChecks: undefined, checkFollowUp: true }, trimmed, customerId);
    // (not for anything that message itself changed)
    const before = recordedDetails(state.ctx);
    const after = recordedDetails(heard.state.ctx);
    const note = dropped.filter((m) => before[m.field] === after[m.field]).map((m) => keptNote(heard.state.ctx, m)).filter(Boolean).join(' ');
    if (!note) return heard;
    const history = heard.state.history.slice();
    const at = history.map((m) => m.role).lastIndexOf('user');
    history.splice(at + 1, 0, botMessage(note));
    return { ...heard, state: { ...heard.state, history } };
  }

  // Taking something back: "I changed my mind, no common areas" takes that off the list; a bare "never mind" / "wait no" backs up a step
  const retraction = readRetraction(trimmed);
  if (retraction?.patch && state.askedIds.length > 0) {
    const userMsg: ChatMessage = { role: 'user', text: trimmed, timestamp: Date.now() };
    const ctx: EstimatorContext = {
      ...state.ctx,
      ...retraction.patch,
      extAnswered: [...new Set([...(state.ctx.extAnswered ?? []), ...(retraction.answered ?? [])])],
      excludedSurfaces: [...new Set([...(state.ctx.excludedSurfaces ?? []), ...(retraction.excluded ?? [])])],
    };
    // carry on with the question that was open, or the next one
    const open = state.lastBotTopic && !state.lastBotTopic.alreadyAnswered(ctx) ? state.lastBotTopic : pickNextTopic(ctx, state.askedIds);
    const lead = `No problem, I've taken ${retraction.label} off the list.`;
    return {
      state: {
        ...state,
        ctx,
        finalEstimate: null,
        lastBotTopic: open ?? state.lastBotTopic,
        askedIds: open && !state.askedIds.includes(open.id) ? [...state.askedIds, open.id] : state.askedIds,
        history: [...state.history, userMsg, botMessage(open ? `${lead} ${open.ask(ctx)}` : `${lead} Anything else I should know?`)],
      },
      done: null,
    };
  }
  // what comes after the cue ("scratch that, only the bedrooms" -> "only the bedrooms")
  const afterCue = retraction?.generic ? trimmed.replace(RETRACT_CUE, ' ').replace(/^[\s,.;:!?\-]+|[\s,.;:!?\-]+$/g, '').replace(/\s{2,}/g, ' ') : '';
  const cueCarriesFacts = /\d|\b(?:one|two|three|four|five|six|seven|eight|nine|ten)\b/i.test(afterCue);
  if (BACK_UP_RE.test(trimmed) || (retraction?.generic && !cueCarriesFacts)) {
    const userMsg: ChatMessage = { role: 'user', text: trimmed, timestamp: Date.now() };
    // the rest of the message is kept, and read as a message of its own after the back-up
    const carryOn = afterCue.split(/\s+/).filter(Boolean).length >= 2 ? afterCue : '';
    if (!state.undoSnapshot) {
      return {
        state: {
          ...state,
          history: [...state.history, userMsg, botMessage("We're right at the start — nothing to back up to yet.")],
        },
        done: null,
      };
    }
    const snap = state.undoSnapshot;
    const restoredTopic = snap.lastBotTopicId ? findTopic(snap.lastBotTopicId) : null;
    const reask = restoredTopic ? restoredTopic.ask(snap.ctx) : "What do you need painted?";
    const restored: ChatState = {
      ...state,
      ctx: snap.ctx,
      transcript: snap.transcript,
      askedIds: snap.askedIds,
      retriedIds: snap.retriedIds,
      lastBotTopic: restoredTopic,
      wrapupAsked: snap.wrapupAsked,
      photosAsked: snap.photosAsked,
      finalEstimate: null,
      undoSnapshot: null, // single-level undo — no redo, no chained back-ups
      history: [...state.history, userMsg, botMessage("No problem — backing up. " + reask)],
    };
    if (carryOn) {
      // the back-up happened silently, then the rest of the message is heard on its own (the customer's own words stay as they typed them)
      const quiet: ChatState = { ...restored, history: [...state.history] };
      const again = await handleUserMessage(quiet, carryOn, customerId);
      const hist = again.state.history.slice();
      for (let i = hist.length - 1; i >= 0; i--) if (hist[i].role === 'user' && hist[i].text === carryOn) { hist[i] = { ...hist[i], text: trimmed }; break; }
      return { ...again, state: { ...again.state, history: hist } };
    }
    return { state: restored, done: null };
  }

  const preTurnSnapshot = snapshotOf(state);
  // A change to something said earlier ("on second thought, make it 12 doors", "wait, there are 5 closets"): found by the word the customer used
  const changed = await correctEarlierAnswer(state, trimmed, customerId);
  if (changed) return { ...changed, state: { ...changed.state, undoSnapshot: preTurnSnapshot } };
  const result = await processMessage(state, trimmed, customerId);
  let after = result.state;
  // Two versions of a fact still open and the reply did not ask about it (some branches answer a "not sure" and move on): ask again
  const conflictTopic = findTopic('resolve_conflict');
  if (!result.done && conflictTopic && (after.ctx.conflicts?.length ?? 0) > 0 && after.lastBotTopic?.id !== 'resolve_conflict' && !after.finalEstimate) {
    after = {
      ...after,
      lastBotTopic: conflictTopic,
      history: [...after.history, botMessage(conflictTopic.ask(after.ctx))],
    };
  }
  after = tagQuestion(after, state.history.length);
  return { ...result, state: { ...after, undoSnapshot: preTurnSnapshot } };
}

/** The question asked in this turn (the last bot message, if it asks something) is tagged with which question it is, for its helper line on screen. */
function tagQuestion(s: ChatState, from: number): ChatState {
  const topic = s.lastBotTopic;
  if (!topic || s.history.length <= from) return s;
  for (let i = s.history.length - 1; i >= from; i--) {
    const m = s.history[i];
    if (m.role !== 'bot') continue;
    if (m.topicId || !m.text.includes('?')) return s;
    const history = s.history.slice();
    history[i] = { ...m, topicId: topic.id };
    return { ...s, history };
  }
  return s;
}

// ---------------------------------------------------------------------------------------------------------------------------------------
// Correcting something said earlier
// ---------------------------------------------------------------------------------------------------------------------------------------
// At any point the customer can say "on second thought", "wait", "actually", "I meant", "change that" and name something they already covered
// (the doors, the closets, the cabinets, the paint, the color, the ceilings...). The estimator keeps a running record of everything said, so the
// word they used finds the question it belongs to. Their message is then read as the answer to THAT question (the same readers that read the
// original answer), and it replaces the old one. Then the question that was on the table is asked again. If nothing new can be read from the
// message ("let's redo the closets"), that question is asked again so they can give the new answer.

/** Strong cues only: they say the customer is changing something, not just answering. */
const CHANGE_CUE = /\b(?:on second thought|second thoughts?|actually|wait|oh wait|hold on|correction|i meant|i mean|change (?:it|that|them|the|my)|switch (?:it|that|them|the)|make (?:it|that|them|the)|instead|rather|let'?s (?:change|redo|switch|go with)|scratch that|never ?mind|my bad|that'?s (?:wrong|not right)|not [\w ]{0,20} but)\b/i;

/** What the customer might be talking about, most specific first: the words they use, the questions those answer, and the surface that can be ruled out. */
const CORRECTION_TOPICS: { re: RegExp; ids: string[]; excluded?: string }[] = [
  // inside
  { re: /\bshel(?:f|ves|ving)\b/i, ids: ['closet_shelves', 'item_closets_shelves'] },
  { re: /\bclosets?\b/i, ids: ['closet_count', 'closets_included', 'item_closets_contents'], excluded: 'closets' },
  { re: /\bcabinet(?:s|ry)?\b|\bvanit(?:y|ies)\b/i, ids: ['cabinet_count', 'upsell_cabinets', 'cabinet_style', 'cabinet_finish', 'cabinet_condition', 'cabinet_scope', 'cabinet_method'], excluded: 'cabinets' },
  { re: /\b(?:front|entry|entrance)\s+doors?\b/i, ids: ['ext_doors', 'item_entry_door_finish', 'item_entry_door_glass', 'item_entry_door_double', 'item_entry_door_sides', 'item_entry_door_condition'] },
  { re: /\bgarage\s+doors?\b|\bgarage\b(?!\s+floor)/i, ids: ['ext_garage', 'ext_garage_count', 'item_garage_door_material', 'item_garage_door_style', 'item_garage_door_inside', 'item_garage_door_condition'] },
  { re: /\b(?:patio|french)\s+doors?\b/i, ids: [] },
  { re: /\bdoors?\b/i, ids: ['door_count', 'upsell_doors', 'item_int_doors_style', 'item_int_doors_sides'], excluded: 'doors' },
  { re: /\bwindows?\b/i, ids: ['window_count', 'ext_window_count', 'ext_windows', 'item_windows_style', 'item_windows_material', 'item_windows_height'] },
  { re: /\bpopcorn\b/i, ids: ['popcorn_extent', 'ceiling_type'] },
  { re: /\b(?:textured|knockdown|orange peel)\b/i, ids: ['ceiling_type'] },
  { re: /\bceilings?\b[^.?!]*\b(?:\d+\s*(?:ft|feet|foot)|tall|high|height)\b|\b\d+\s*(?:ft|feet|foot)\s+ceilings?\b|ceiling height/i, ids: ['ceiling_height', 'ceiling_height_tall'] },
  { re: /\bceilings?\b/i, ids: ['upsell_ceilings'], excluded: 'ceilings' },
  { re: /\b(?:crown|chair rail|wainscot(?:ing)?)\b/i, ids: ['upsell_special_trim'] },
  { re: /\b(?:baseboards?|trim)\b/i, ids: ['trim_door_finish', 'upsell_trim', 'trim_scope', 'ext_trim', 'ext_trim_material'], excluded: 'trim' },
  { re: /\bfireplace|mantel|hearth\b/i, ids: ['item_fireplace_material', 'item_fireplace_look', 'item_fireplace_height', 'item_fireplace_soot', 'item_fireplace_firebox'] },
  { re: /\bbeams?\b/i, ids: ['item_beams_height', 'item_beams_finish', 'item_beams_type'] },
  { re: /\bbuilt[- ]?ins?\b|\bbookcases?\b/i, ids: ['builtin_count', 'item_built_ins_now', 'item_built_ins_shape', 'item_built_ins_height'] },
  { re: /\bchairs?\b/i, ids: ['chair_count', 'chair_kind'] },
  { re: /\b(?:furniture|dresser|table|desk|nightstand)\b/i, ids: ['furniture_kind', 'furniture_finish', 'item_furniture_material', 'item_furniture_detail', 'item_furniture_where'] },
  // outside
  { re: /\bfenc(?:e|es|ing)\b/i, ids: ['fence_size', 'fence_height', 'item_fence_material', 'item_fence_now', 'item_fence_goal', 'item_fence_sides', 'item_fence_condition', 'item_fence_gates'] },
  { re: /\bdeck\b/i, ids: ['deck_size', 'ext_deck_level', 'ext_deck_underside', 'ext_deck_railings', 'ext_deck_condition', 'item_deck_material', 'item_deck_now', 'item_deck_goal'] },
  { re: /\bgutters?\b|\bdownspouts?\b/i, ids: ['ext_gutters', 'item_gutters_material', 'item_gutters_condition'] },
  { re: /\bshutters?\b/i, ids: ['shutter_count', 'item_ext_shutters_style', 'item_ext_shutters_material', 'item_ext_shutters_now', 'item_ext_shutters_goal', 'item_ext_shutters_height', 'item_ext_shutters_removal'] },
  { re: /\brailings?\b|\bbanisters?\b|\bspindles?\b|\bhandrails?\b/i, ids: ['railing_length', 'item_stair_rail_material', 'item_stair_rail_now', 'item_stair_rail_goal', 'item_stair_rail_style', 'item_stair_rail_condition', 'item_ext_rail_material', 'item_ext_rail_now', 'item_ext_rail_goal', 'item_ext_rail_height', 'item_ext_rail_condition'] },
  { re: /\boverhangs?\b|\bpatio covers?\b|\bpergolas?\b|\bcarports?\b/i, ids: ['overhang_size', 'item_patio_cover_structure', 'item_patio_cover_material', 'item_patio_cover_now', 'item_patio_cover_goal', 'item_patio_cover_height', 'item_patio_cover_posts', 'item_patio_cover_condition'] },
  { re: /\bbalcon(?:y|ies)\b/i, ids: ['balcony_count'] },
  { re: /\b(?:siding|stucco|hardie|brick house|wood siding|vinyl siding)\b/i, ids: ['siding'] },
  { re: /\b(?:fascia|eaves?|soffits?)\b/i, ids: ['ext_trim', 'ext_trim_material'] },
  { re: /\b(?:units?|apartments?|buildings?)\b/i, ids: ['unit_count', 'building_count'] },
  { re: /\b(?:garage floor|epoxy)\b/i, ids: ['item_epoxy_now', 'item_epoxy_condition', 'item_epoxy_finish', 'item_epoxy_moisture'] },
  // everywhere
  { re: /\b(?:colou?rs?|repaint(?:ing)?|same colou?r|different colou?r)\b/i, ids: ['color_change', 'ext_color'] },
  { re: /\b(?:brand|premium|sherwin|benjamin|behr|satin|eggshell|gloss|matte|sheen|paint grade|paint finish)\b/i, ids: ['paint_brand', 'paint_grade', 'paint_finish'] },
  { re: /\b(?:vacant|empty|furnished|occupied|nobody|no one)\b|\blives? (?:here|there)\b/i, ids: ['timeline_and_access'] },
  { re: /\b(?:rental|landlord|tenant|owner[- ]occupied|investment property)\b/i, ids: ['property_ownership'] },
  { re: /\b(?:after[- ]hours|weekends?|nights?)\b/i, ids: ['commercial_access'] },
  { re: /\b(?:repairs?|holes?|cracks?|peeling|water damage|wallpaper|mold|condition)\b/i, ids: ['condition', 'ext_condition', 'ext_repairs'] },
];

/**
 * What makes up the answer to each of those questions. The readers only fill what is empty (so a first answer is never overwritten by something
 * heard in passing); to read a correction they are given the question with its old answer cleared, and the old answer is put back for anything
 * the new message did not say.
 */
const ANSWER_FIELDS: Record<string, string[]> = {
  paint_brand: ['paintBrand', 'paintGrade', 'paintFinish'],
  paint_grade: ['paintGrade'],
  paint_finish: ['paintFinish'],
  closet_count: ['closetCount', 'closetKinds', 'closetMix'],
  closets_included: ['closets', 'closetShelving', 'closetCount', 'closetKinds'],
  closet_shelves: ['closetShelving'],
  door_count: ['doorCount'],
  upsell_doors: ['interiorDoors', 'doorsIncluded'],
  window_count: ['windowCount'],
  ext_window_count: ['exteriorWindowCount'],
  ext_windows: ['exteriorWindows'],
  cabinet_count: ['cabinetDoorCount'],
  upsell_cabinets: ['cabinets', 'cabinetLocations'],
  cabinet_style: ['cabinetStyle'],
  cabinet_finish: ['cabinetFinish'],
  cabinet_condition: ['cabinetCondition'],
  cabinet_scope: ['cabinetScope'],
  cabinet_method: ['cabinetMethod'],
  ceiling_height: ['ceilingHeight', 'tallCeilingShare', 'tallHeightKnown', 'roomTraits'],
  ceiling_height_tall: ['tallHeightKnown', 'ceilingHeight'],
  ceiling_type: ['ceilingType'],
  popcorn_extent: ['popcornCeilingRooms'],
  upsell_ceilings: ['interiorCeilings'],
  upsell_special_trim: ['crownMolding', 'chairRail', 'wainscoting'],
  trim_door_finish: ['trimFinish', 'doorFinish'],
  upsell_trim: ['interiorTrim'],
  ext_trim: ['exteriorTrim', 'soffitsEaves'],
  ext_trim_material: ['trimMaterial'],
  ext_doors: ['entryDoor'],
  ext_garage: ['garageDoor'],
  ext_garage_count: ['garageDoor'],
  ext_gutters: ['gutters'],
  color_change: ['interiorColorChange', 'colorChangeScope', 'colorChangeExcludedRoomCount', 'colorCount'],
  ext_color: ['exteriorColorChange'],
  timeline_and_access: ['occupancy'],
  property_ownership: ['propertyType'],
  commercial_access: ['afterHoursRequired'],
  chair_count: ['chairCount', 'furnitureCountKnown'],
  chair_kind: ['chairKind'],
  furniture_kind: ['furnitureItems'],
  builtin_count: ['builtInCount'],
  fence_size: ['fenceLinearFeet', 'fenceHeightFt'],
  fence_height: ['fenceHeightFt'],
  deck_size: ['deckSqft', 'deckSize'],
  ext_deck_level: ['deckLevel'],
  ext_deck_underside: ['deckUnderside'],
  ext_deck_railings: ['railings'],
  shutter_count: ['exteriorShutterCount', 'interiorShutterCount'],
  railing_length: ['stairRailFeet'],
  overhang_size: ['overhangSqft'],
  balcony_count: ['balconyCount'],
  siding: ['sidingType'],
  unit_count: ['unitCount'],
  building_count: ['buildingCount'],
};

/** The notes that matter for telling whether a message changed anything (not the running bookkeeping). */
const CTX_BOOKKEEPING = new Set(['responseLengths', 'extAnswered', 'additionalDetails', 'conflicts', 'photoRequests', 'photos', 'roomAssumptionAddressed']);
function changedNotes(before: EstimatorContext, after: EstimatorContext): string[] {
  const out: string[] = [];
  const a = before as unknown as Record<string, unknown>;
  const b = after as unknown as Record<string, unknown>;
  for (const key of new Set([...Object.keys(a), ...Object.keys(b)])) {
    if (CTX_BOOKKEEPING.has(key)) continue;
    if (JSON.stringify(a[key]) !== JSON.stringify(b[key])) out.push(key);
  }
  return out;
}

async function correctEarlierAnswer(state: ChatState, trimmed: string, customerId?: string): Promise<TurnResult | null> {
  if (state.askedIds.length === 0 || !CHANGE_CUE.test(trimmed)) return null;
  const pending = state.lastBotTopic;
  const said = trimmed.toLowerCase();
  const wantsBack = /\b(?:include|add|put (?:it|them) back|bring (?:it|them) back|do (?:the|those)|yes|with)\b/.test(said) && !/\b(?:no|not|don'?t|without|skip|leave (?:it|them)? ?out|remove|take (?:it|them) off)\b/.test(said);

  // the questions this message is about: ones that came up already (asked, or answered), other than the one the customer is answering right now
  const targets: { id: string; excluded?: string }[] = [];
  for (const entry of CORRECTION_TOPICS) {
    if (!entry.re.test(trimmed)) continue;
    if (entry.ids.length === 0) break; // the most specific thing named (a garage door) has no question to go back to: the ordinary reading handles it
    for (const id of entry.ids) {
      const topic = findTopic(id);
      if (!topic || id === pending?.id) continue;
      if (!state.askedIds.includes(id) && !topic.alreadyAnswered(state.ctx)) continue;
      if (!targets.some((t) => t.id === id)) targets.push({ id, excluded: entry.excluded });
    }
    break; // the most specific thing named is the one meant (even when it has no question to go back to: the ordinary reading handles it)
  }
  if (targets.length === 0) {
    // "hold on, I want to change something": nothing named yet. Show the running list and ask what.
    if (/\b(?:change|fix|correct|redo|update|go back)\b/i.test(trimmed) && /\b(?:something|a few things|what i said|my answer|an answer|one of (?:them|those)|that)\b/i.test(trimmed) && !/\d/.test(trimmed)) {
      const recap = scopeRecap(state.ctx);
      return {
        state: { ...state, history: [...state.history, { role: 'user', text: trimmed, timestamp: Date.now(), setAside: true }, botMessage(`Of course. Here's what I have so far: ${recap} What would you like to change?`)] },
        done: null,
      };
    }
    return null;
  }
  // only naming it ("let's redo the closets", "wait, change the cabinets"): there is no new answer in the message, so that question is asked again
  const justNamed = /\b(?:redo|re-?do|revisit|change|fix|update|go back to|let me change)\b/i.test(trimmed) && !/\d/.test(trimmed) && !/\b(?:one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|premium|standard|budget|same|different|vacant|furnished|painted|stained|bare|include|add|no|not|without|skip)\b/i.test(trimmed);

  // 1. read the message as the answer to each of those questions, in turn; whatever it changes stays changed
  let ctx = state.ctx;
  const chips: string[] = [];
  let transcript = state.transcript;
  let askedIds = state.askedIds;
  for (const target of justNamed ? [] : targets) {
    const topic = findTopic(target.id)!;
    // putting back something that had been ruled out: it is no longer ruled out
    const initial = makeInitialState().ctx as unknown as Record<string, unknown>;
    const fields = ANSWER_FIELDS[target.id] ?? [];
    const cleared = { ...ctx } as unknown as Record<string, unknown>;
    for (const f of fields) cleared[f] = initial[f];
    // an item question (the fence's material, the railing's finish...) keeps its answer under its own key; and the exterior yes/no questions are
    // remembered as answered: both are cleared for this one question
    const itemKey = itemAnswerKey(target.id);
    if (itemKey) { const { [itemKey]: _old, ...rest } = (ctx.itemAnswers ?? {}) as Record<string, string>; cleared.itemAnswers = rest; }
    cleared.extAnswered = ((ctx.extAnswered ?? []) as string[]).filter((x) => x !== target.id);
    if (wantsBack && target.excluded) {
      cleared.excludedSurfaces = ((ctx.excludedSurfaces ?? []) as string[]).filter((x) => x !== target.excluded);
      cleared.extAnswered = ((ctx.extAnswered ?? []) as string[]).filter((x) => x !== target.id);
    }
    correctionPass = true;
    let trial: TurnResult;
    try {
      trial = await processMessage({ ...state, ctx: cleared as unknown as EstimatorContext, lastBotTopic: topic, transcript, askedIds }, trimmed, customerId);
    } finally {
      correctionPass = false;
    }
    if (trial.done) continue;
    // whatever the message did not say stays as it was
    const merged = { ...trial.state.ctx } as unknown as Record<string, unknown>;
    const before = ctx as unknown as Record<string, unknown>;
    for (const f of fields) if (JSON.stringify(merged[f]) === JSON.stringify(initial[f])) merged[f] = before[f];
    if (wantsBack && target.excluded && !fields.includes('excludedSurfaces') && JSON.stringify(merged.excludedSurfaces) === JSON.stringify(cleared.excludedSurfaces)) {
      // the customer said to put it back but it read no details: it is back in the job all the same
    }
    // it counts as a change when the answer to this question itself is different now (not for bookkeeping)
    if (itemKey && (merged.itemAnswers as Record<string, string> | undefined)?.[itemKey] == null) merged.itemAnswers = before.itemAnswers; // nothing new was read for it: the old answer stays
    const itemChanged = !!itemKey && JSON.stringify(((merged.itemAnswers ?? {}) as Record<string, string>)[itemKey]) !== JSON.stringify(((before.itemAnswers ?? {}) as Record<string, string>)[itemKey]);
    const answerChanged = itemChanged || (fields.length > 0 ? fields.some((f) => JSON.stringify(merged[f]) !== JSON.stringify(before[f])) : !itemKey && changedNotes(ctx, merged as unknown as EstimatorContext).length > 0);
    if (!answerChanged) continue;
    ctx = merged as unknown as EstimatorContext;
    transcript = trial.state.transcript;
    askedIds = [...new Set([...askedIds, ...trial.state.askedIds])];
    const userTurn = trial.state.history[state.history.length];
    for (const c of userTurn?.ackChips ?? []) if (!chips.includes(c)) chips.push(c);
  }

  const userMsg: ChatMessage = { role: 'user', text: trimmed, timestamp: Date.now(), ...(chips.length > 0 ? { ackChips: chips } : {}) };

  // 2. something changed: say so, then carry on with the question that was open (or the next one)
  if (!justNamed && chips.length + changedNotes(state.ctx, ctx).length > 0 && JSON.stringify(ctx) !== JSON.stringify(state.ctx)) {
    const open = pending && !pending.alreadyAnswered(ctx) ? pending : pickNextTopic(ctx, askedIds);
    const what = chips.length > 0 ? chips.slice(0, 3).join(', ') : 'that';
    const lead = `No problem, I've updated ${what}.`;
    return {
      state: {
        ...state,
        ctx,
        transcript,
        askedIds: open && !askedIds.includes(open.id) ? [...askedIds, open.id] : askedIds,
        lastBotTopic: open ?? state.lastBotTopic,
        finalEstimate: null,
        history: [...state.history, userMsg, botMessage(open ? `${lead} ${open.ask(ctx)}` : `${lead} Anything else I should know?`)],
      },
      done: null,
    };
  }

  // 3. nothing new could be read ("let's redo the closets"): that question is asked again, so they can give the new answer
  const topic = findTopic(targets[0].id)!;
  const lifted: EstimatorContext = wantsBack && targets[0].excluded ? { ...state.ctx, excludedSurfaces: (state.ctx.excludedSurfaces ?? []).filter((x) => x !== targets[0].excluded), extAnswered: (state.ctx.extAnswered ?? []).filter((x) => x !== targets[0].id) } : state.ctx;
  return {
    state: {
      ...state,
      ctx: lifted,
      lastBotTopic: topic,
      finalEstimate: null,
      askedIds: state.askedIds.includes(topic.id) ? state.askedIds : [...state.askedIds, topic.id],
      history: [...state.history, userMsg, botMessage(`Sure, let's change that. ${topic.ask(lifted)}`)],
    },
    done: null,
  };
}

async function processMessage(state: ChatState, trimmed: string, customerId?: string): Promise<TurnResult> {
  // The reply to "which one is it?" settles the two versions of a fact (or uses up one more try)
  if ((state.ctx.conflicts?.length ?? 0) > 0 && state.lastBotTopic?.id === 'resolve_conflict') state = { ...state, ctx: settleConflicts(state.ctx, trimmed) };
  // 1. Understand the message (LLM first, local rules engine as fallback),
  //    then apply derivations against the full transcript
  const understood = await understand(trimmed, state);
  // The customer pointing out a mistake ("I already said that", "like I said", "that's not what I asked"): noted, and a repeat complaint is always
  // handled as "I already answered", whether or not the AI reader tagged it.
  const frictionKind = detectFriction(trimmed);
  const intent: IntentResult =
    frictionKind === 'repeat_complaint' && state.lastBotTopic && !hasIntent(understood.intent, 'already_answered')
      ? { ...understood.intent, intents: [...understood.intent.intents, 'already_answered'] }
      : understood.intent;
  const frictionLog: FrictionEvent[] | undefined = frictionKind
    ? [...(state.friction ?? []), {
        kind: frictionKind,
        turn: state.history.filter((m) => m.role === 'user').length + 1,
        user: trimmed.slice(0, 200),
        bot: [...state.history].reverse().find((m) => m.role === 'bot')?.text.slice(0, 200),
      }].slice(-20)
    : state.friction;
  const patch = { ...understood.patch };
  // Ceiling height is read by the plain rules as well as the AI reader, so a bare "20 feet" in answer to the ceiling question (or to
  // "anything else?") is never lost.
  {
    const notesTurn = state.wrapupAsked && !state.photosAsked;
    const askedAboutCeilings = notesTurn || /ceiling height|how (?:tall|high)/i.test(state.lastBotTopic ? state.lastBotTopic.ask(state.ctx) : '');
    const height = extractCeilingHeight(trimmed, askedAboutCeilings);
    if (height && (state.ctx.ceilingHeight === 'standard' || notesTurn)) patch.ceilingHeight = height;
  }
  // the same fact can come back from more than one reader ("450 sqft, 450 sqft"): say each once
  const acknowledgements = understood.acknowledgements.filter((a, i, all) => all.findIndex((b) => b.replace(/,/g, '') === a.replace(/,/g, '')) === i);
  // ---- Ask instead of assuming ---------------------------------------------------------------------------------
  const asBot = (extra: Partial<ChatState>, text: string): TurnResult => ({
    state: {
      ...state,
      ...extra,
      history: [...state.history, { role: 'user', text: trimmed, timestamp: Date.now() }, botMessage(text)],
    },
    done: null,
  });
  const recap = recapSentence(recentRecognized(state.history));

  // "Wait a minute", "hold on", "one sec": the customer is not answering yet. Say so kindly and keep the question open; that message is set aside
  // (it is not an answer, and painters never see it).
  if (state.lastBotTopic && HOLD_RE.test(trimmed)) {
    return {
      state: { ...state, history: [...state.history, { role: 'user', text: trimmed, timestamp: Date.now(), setAside: true }, botMessage(`Sure, take your time. ${state.lastBotTopic.ask(state.ctx)}`)] },
      done: null,
    };
  }
  // The ZIP question answered with only part of a ZIP ("1941": the first digits were missed, or the person started talking before the phone was
  // listening): that is not a ZIP, a house number or a size. Ask again for all five digits, and never read the digits as anything else.
  if (state.lastBotTopic?.id === 'location' && !state.ctx.zipCode) {
    const spoken = spokenDigitsToNumbers(trimmed, 2);
    const words = trimmed.split(/\s+/).filter(Boolean).length;
    if (!extractZip(trimmed) && /\b\d{2,4}\b/.test(spoken) && words <= 6 && !/\b(sq|square|feet|foot|ft|bed|bedrooms?|bath|bathrooms?|stor(?:y|ies)|doors?|windows?|rooms?|years?|units?)\b/i.test(trimmed)) {
      return {
        state: { ...state, history: [...state.history, { role: 'user', text: trimmed, timestamp: Date.now(), setAside: true }, botMessage("I need all five digits of the ZIP code, like 91941. What's the ZIP code?")] },
        done: null,
      };
    }
  }

  // Cursing or insults: say so once, kindly, and ask the question again; nothing in that message is used. (The conversation is
  // also reviewed as a whole before any price goes out, and the customer's words go to painters with the job.)
  {
    const heat = profanityScan(trimmed);
    if (heat.strong > 0 || heat.insult) {
      const again = state.lastBotTopic ? state.lastBotTopic.ask(state.ctx) : 'What do you need painted?';
      // The message is set aside right now (shown, but never priced from or sent on to painters). Without that, the review that runs just before
      // the price comes found it again at the very end and said "let's keep this friendly" a second time, on an unrelated "run it".
      return {
        state: {
          ...state,
          history: [...state.history, { role: 'user', text: trimmed, timestamp: Date.now(), setAside: true }, botMessage(`Let's keep this friendly. I'm here to get you a price for a painting job. ${again}`)],
        },
        done: null,
      };
    }
  }

  // The customer is arguing with the line of questions ("why are we talking about kitchen cabinets?", "I only said two bedrooms", "you're not listening"):
  // stop asking, apply any narrowing in the message ("all I ever wanted was the 2 bedrooms", "no exterior"), say the job as it stands and ask whether that is right.
  if (state.askedIds.length > 0 && isPushback(trimmed)) {
    const narrowed = narrowingPatch(trimmed, state.ctx);
    const ctxBack: EstimatorContext = { ...state.ctx, ...(narrowed ?? {}) };
    const lastBot = [...state.history].reverse().find((m) => m.role === 'bot')?.text ?? '';
    const alreadyBacked = /^You're right, let me back up/.test(lastBot);
    const what = scopeRecap(ctxBack);
    return asBot(
      { ctx: ctxBack, lastBotTopic: null },
      alreadyBacked
        ? "You're right, and I'm sorry. Tell me in your own words what the job is and what it is not, and I'll only ask about that."
        : `You're right, let me back up. Here's the job as I have it: ${what}. Is that right? Tell me what's different, or anything that's missing, and I'll only ask about what's in the job.`,
    );
  }

  // The customer is disputing something the bot did ("I never said trim", "I didn't say walls only"): apologise, say what
  // was actually understood, and ask — never fill in a default. Nothing in the message is applied.
  // (When the same message also gives the right facts, "I never said 4 units, there are 24 units", those are used: the correction is the answer.)
  const detailsHere = extractDetails(trimmed, state.ctx, state.lastBotTopic?.id ?? null);
  const bringsFacts = acknowledgements.length > 0 || Object.keys(patch).length > 0 || detailsHere.acks.length > 0 || Object.keys(detailsHere.patch).length > 0;
  if (state.askedIds.length > 0 && !bringsFacts && (isDenial(trimmed) || frictionKind === 'misunderstood')) {
    if (denialIsAboutScope(trimmed) && state.ctx.projectType !== 'exterior') {
      const reset: EstimatorContext = {
        ...state.ctx,
        interiorWalls: 'yes', interiorCeilings: 'yes', interiorTrim: 'yes', interiorDoors: 'some',
        surfacesAddressed: false, trimScopeAddressed: false,
      };
      const surfacesTopic = findTopic('surfaces');
      const scopeQuestion =
        state.ctx.projectType === 'both'
          ? 'Inside, what all is being painted? And outside, is it just the siding, or more than that?'
          : 'What all is being painted?';
      return asBot(
        {
          ctx: reset,
          askedIds: state.askedIds.filter((id) => id !== 'surfaces' && id !== 'trim_scope'),
          lastBotTopic: surfacesTopic ?? state.lastBotTopic,
        },
        `Sorry about that, I shouldn't have assumed. ${recap} Let's pin down exactly what's being painted first. ${scopeQuestion}`,
      );
    }
    // checked against the notes first: when the question on the table is already answered there, it is not asked again
    if (state.lastBotTopic && state.lastBotTopic.alreadyAnswered(state.ctx)) {
      return asBot({ friction: frictionLog }, `Sorry about that, I got that wrong. ${recap} Tell me what to change and I'll fix it.`.replace(/\s{2,}/g, ' '));
    }
    const again = state.lastBotTopic ? state.lastBotTopic.ask(state.ctx) : 'What would you like me to change?';
    return asBot({ friction: frictionLog }, `Sorry about that, I shouldn't have assumed. ${recap} Tell me what's wrong and I'll fix it, or answer this: ${again.charAt(0).toLowerCase()}${again.slice(1)}`);
  }

  // A deck's height ("second-story deck", "I'd have to do the underside") is about the deck. Read as the house's stories, or as a lift for the
  // house, it turned a deck job into a whole two-story house exterior and priced it that way.
  if (isDeckTalk(trimmed) && state.ctx.squareFeet == null && !state.ctx.sidingType && state.ctx.stories == null && !patch.sidingType) {
    delete patch.stories;
    delete patch.specialEquipment;
    delete patch.squareFeet; // a size given while talking about the deck is the deck's, never the house's
  }
  const ctxWithExplicit: EstimatorContext = { ...state.ctx, ...patch };

  // Counts, lengths and areas (how many doors, how long and tall the fence, "20 x 20" for a deck) and the small trim details named in passing
  // (chair rail, crown moulding, wainscoting, closet shelves): read with plain rules so they count whichever reader handled the rest.
  {
    const askedId = state.lastBotTopic?.id ?? null;
    const det = extractDetails(trimmed, ctxWithExplicit, askedId);
    Object.assign(ctxWithExplicit, det.patch);
    for (const a of det.acks) if (!acknowledgements.includes(a)) acknowledgements.push(a);
    // answered when a number came out of the reply (or it says there is none); anything else leaves the question open to be asked again once
    const saidNone = /^\W*(?:no|none|nope|nah|skip|n\/a|zero|all of them|every one|everything)\b/i.test(trimmed);
    if (askedId && DETAIL_TOPIC_IDS.has(askedId) && !trimmed.endsWith('?') && !hasIntent(intent, 'dismissive') && (det.acks.length > 0 || saidNone)) {
      ctxWithExplicit.extAnswered = [...new Set([...(ctxWithExplicit.extAnswered ?? state.ctx.extAnswered ?? []), askedId])];
    }
  }

  // The answer to "how big is the deck / fence / patio cover?" is the size of that thing: a bare "600 sq ft" is not the size of the house (it was
  // being read as both, and the house body got priced on top of the deck).
  if (state.lastBotTopic && ['deck_size', 'overhang_size', 'fence_size', 'fence_height'].includes(state.lastBotTopic.id)) {
    if (state.ctx.squareFeet == null && ctxWithExplicit.squareFeet != null) ctxWithExplicit.squareFeet = state.ctx.squareFeet;
    if (state.ctx.stories == null && ctxWithExplicit.stories != null) ctxWithExplicit.stories = state.ctx.stories;
  }

  // The deck: how high it is, the underside, railings and what shape it's in, from the answer to that question or volunteered in passing.
  {
    const askedForDeck = state.wrapupAsked ? 'wrapup' : state.lastBotTopic?.id ?? null;
    const deck = readDeckDetails(trimmed, ctxWithExplicit, askedForDeck);
    if (Object.keys(deck.patch).length > 0) {
      Object.assign(ctxWithExplicit, deck.patch);
      for (const a of deck.acks) if (!acknowledgements.includes(a)) acknowledgements.push(a);
    }
  }

  // What a painter asks about each item in the job (railing material, fence sides, door style...): the answer to that question, or volunteered.
  {
    const item = readItemAnswers(trimmed, ctxWithExplicit, state.wrapupAsked ? null : state.lastBotTopic?.id ?? null);
    if (Object.keys(item.patch).length > 0) {
      Object.assign(ctxWithExplicit, item.patch);
      for (const a of item.acks) if (!acknowledgements.includes(a)) acknowledgements.push(a);
    }
  }

  // A reading of the message that isn't supported by anything the customer actually said gets undone, not priced.
  // Surfaces: a surface can only be switched OFF by a message that names it (or limits the scope: "only", "just", "walls only"),
  // and the whole scope only counts as answered when the customer actually covered it. "No trim" says nothing about the ceilings.
  {
    const low = trimmed.toLowerCase();
    const named = {
      walls: /\bwalls?\b/.test(low),
      ceilings: /\bceilings?\b/.test(low),
      trim: /\b(trim|baseboards?|casings?|molding|moulding)\b/.test(low),
      doors: /\bdoors?\b/.test(low),
    };
    const limiter = hasScopeLimiter(trimmed) || /\b(everything|all of it|the works|full package|whole (?:thing|room|house|place))\b/.test(low);
    const answeringSurfaces = state.lastBotTopic?.id === 'surfaces';
    const flips: Array<[keyof EstimatorContext, string, keyof typeof named]> = [
      ['interiorWalls', 'no', 'walls'], ['interiorCeilings', 'no', 'ceilings'], ['interiorTrim', 'no', 'trim'], ['interiorDoors', 'none', 'doors'],
    ];
    for (const [field, off, word] of flips) {
      if (ctxWithExplicit[field] === off && state.ctx[field] !== off && !named[word] && !limiter && !answeringSurfaces) {
        (ctxWithExplicit as unknown as Record<string, unknown>)[field] = state.ctx[field];
      }
    }
    if (!state.ctx.surfacesAddressed && ctxWithExplicit.surfacesAddressed && !answeringSurfaces && !limiter && !(named.walls && named.ceilings)) {
      ctxWithExplicit.surfacesAddressed = false;
    }
    // Mentioning the ceilings as something to paint puts them in scope, whatever else was assumed.
    const negatesCeiling = /\b(?:no|not|without|skip|except|excluding|leave|don'?t (?:paint|do|need))\s+(?:the\s+|any\s+|our\s+)?(?:\w+\s+)?ceilings?\b/.test(low);
    if (named.ceilings && !negatesCeiling && ctxWithExplicit.interiorCeilings === 'no' && !/\bremov|scrape|popcorn\b/.test(low)) {
      ctxWithExplicit.interiorCeilings = 'yes';
    }
  }
  // Surfaces the customer rules out in so many words ("no ceilings", "without the doors") are never suggested back to them.
  {
    const low = trimmed.toLowerCase();
    const ruledOut = new Set(state.ctx.excludedSurfaces ?? []);
    const added = new Set(state.ctx.addedSurfaces ?? []);
    // "no ceilings", and the whole list: "no ceilings, trim or doors", "without the trim and doors"
    const surfaceWord = '(?:the\\s+|any\\s+|our\\s+)?(?:walls?|ceilings?|trim|baseboards?|doors?|closets?|cabinets?|cabinetry)';
    const re = new RegExp("\\b(?:no|not|without|skip|except|excluding|leave out|don'?t (?:paint|do|need|want))\\s+" + surfaceWord + "(?:\\s*(?:,|or|and|&|nor)\\s*" + surfaceWord + ")*", 'g');
    // "just the walls" / "walls only" rules out the rest
    if (/\b(?:just|only)\s+(?:the\s+|our\s+)?(?:\w+\s+)?walls?\b|\bwalls?\s+only\b/.test(low) && !/\b(?:and|plus|also|with)\s+(?:the\s+)?(?:ceilings?|trim|baseboards?|doors?)\b/.test(low)) {
      ruledOut.add('ceilings'); ruledOut.add('trim'); ruledOut.add('doors');
    }
    let m: RegExpExecArray | null;
    const ruledOutNow = new Set<string>();
    while ((m = re.exec(low))) {
      for (const w of m[0].match(/walls?|ceilings?|trim|baseboards?|doors?|closets?|cabinets?|cabinetry/g) ?? []) {
        const key = w.startsWith('wall') ? 'walls' : w.startsWith('ceiling') ? 'ceilings' : w.startsWith('door') ? 'doors' : w.startsWith('closet') ? 'closets' : w.startsWith('cabinet') ? 'cabinets' : 'trim';
        ruledOut.add(key);
        ruledOutNow.add(key);
      }
    }
    // Something ruled out earlier that the customer now asks for ("actually, add the ceilings", "yes the ceilings too") comes back in,
    // unless this same message rules it out again.
    const wordFor: Record<string, [RegExp, () => void]> = {
      walls: [/walls?/, () => { ctxWithExplicit.interiorWalls = 'yes'; }],
      ceilings: [/ceilings?/, () => { ctxWithExplicit.interiorCeilings = 'yes'; }],
      trim: [/(?:trim|baseboards?)/, () => { ctxWithExplicit.interiorTrim = 'yes'; }],
      doors: [/doors?/, () => { ctxWithExplicit.interiorDoors = 'some'; ctxWithExplicit.doorsIncluded = true; }],
      closets: [/closets?/, () => { ctxWithExplicit.closets = 'standard'; }],
      cabinets: [/cabinets?/, () => { ctxWithExplicit.cabinets = ctxWithExplicit.cabinets === 'none' ? 'kitchen' : ctxWithExplicit.cabinets; }],
    };
    for (const key of [...ruledOut]) {
      if (ruledOutNow.has(key) || !(state.ctx.excludedSurfaces ?? []).includes(key)) continue;
      const w = wordFor[key][0].source;
      if (new RegExp('\\b(?:add|include|including|also|plus|and|yes|do|paint|want)\\b[^.,;!?]{0,25}\\b' + w + '\\b|\\b' + w + '\\s+(?:too|as well)\\b').test(low)) {
        ruledOut.delete(key);
        added.add(key);
        wordFor[key][1]();
      }
    }
    // the answer to a suggestion ("Want me to add the ceilings too?"): yes adds it, no leaves it out, whatever else was read into the reply
    const offer: Record<string, { field: 'interiorCeilings' | 'interiorTrim' | 'interiorDoors' | 'cabinets'; on: string; word: RegExp; key: string }> = {
      upsell_ceilings: { field: 'interiorCeilings', on: 'yes', word: /\bceilings?\b/, key: 'ceilings' },
      upsell_trim: { field: 'interiorTrim', on: 'yes', word: /\b(?:baseboards?|trim|molding)\b/, key: 'trim' },
      upsell_doors: { field: 'interiorDoors', on: 'some', word: /\bdoors?\b/, key: 'doors' },
      upsell_cabinets: { field: 'cabinets', on: 'kitchen', word: /\b(?:kitchen )?cabinet(?:s|ry)?\b/, key: 'cabinets' },
    };
    const asked = state.lastBotTopic ? offer[state.lastBotTopic.id] : undefined;
    if (asked) {
      const yes = /^\s*(?:yes|yeah|yep|yup|sure|ok|okay|please|definitely|absolutely|why not|sounds good|do it|add (?:it|them)|go ahead|let'?s do it|that'?d be (?:great|good|nice)|i guess|fine|of course|love to)\b/.test(low);
      const no = /^\s*(?:no|nope|nah|not (?:now|needed|really|this time)|skip|pass|leave (?:it|them)|that'?s (?:ok|okay|fine|alright)|no thanks|no thank you|i'?m good)\b/.test(low);
      const target = ctxWithExplicit as unknown as Record<string, unknown>;
      // An exclusive answer that names other surfaces but not this one ("just doors and door casings" to "add the baseboards?")
      // declines it just as clearly as a plain "no" would — it says what the job is instead of answering yes/no directly.
      const exclusiveWithoutIt = /\b(?:just|only)\b/.test(low) && !asked.word.test(low) && Object.values(offer).some((o) => o !== asked && o.word.test(low));
      if (yes && !no) {
        target[asked.field] = asked.on;
        added.add(asked.key);
        if (asked.field === 'interiorTrim') ctxWithExplicit.trimScopeAddressed = true;
      } else if (no || exclusiveWithoutIt) {
        target[asked.field] = state.ctx[asked.field];
        ruledOut.add(asked.key);
      }
    }
    // "yes, and the doors too": any other surface named as something to add comes along
    if (asked && !/^\s*(?:no|nope|nah)\b/.test(low)) {
      for (const o of Object.values(offer)) {
        if (o.word.test(low) && !ruledOut.has(o.key)) {
          (ctxWithExplicit as unknown as Record<string, unknown>)[o.field] = o.on;
          added.add(o.key);
          if (o.field === 'interiorTrim') ctxWithExplicit.trimScopeAddressed = true;
        }
      }
    }
    if (ruledOut.size > 0 || (state.ctx.excludedSurfaces ?? []).length > 0) ctxWithExplicit.excludedSurfaces = [...ruledOut];
    for (const key of ruledOut) added.delete(key);
    if (added.size > 0) ctxWithExplicit.addedSurfaces = [...added];
  }
  // What the customer says to "anything else I should know?" is kept with the job, word for word, for the painters.
  if (state.wrapupAsked && !state.photosAsked) {
    const plain = /^(?:no|nope|nah|none|nothing|nothing else|not really|that'?s (?:all|it|everything)|all set|i'?m (?:good|done)|run it|go ahead|price it(?: out)?|finish it)\b[\s.!]*$/i.test(trimmed);
    if (!plain && trimmed.length > 1) {
      ctxWithExplicit.additionalDetails = `${ctxWithExplicit.additionalDetails ? ctxWithExplicit.additionalDetails + '; ' : ''}customer note: ${trimmed.replace(/\s+/g, ' ').slice(0, 400)}`;
    }
  }
  // A touch-up-only request ("just touch up the walls") is not something we do: there is no touch-up tier, painters price a full repaint of what gets
  // painted. Said once, then the estimate carries on as a full repaint of what they named. ("Touch up" next to a repaint, a color change or other real
  // work is a normal job, and says nothing.)
  let touchUpNotice = '';
  if (!state.ctx.touchUpNoticed && !(state.ctx.roomTreatments && Object.values(state.ctx.roomTreatments).some((t) => t !== 'touch_up')) && isTouchUpOnly(trimmed)) {
    ctxWithExplicit.touchUpNoticed = true;
    touchUpNotice = "Heads-up: we don't really do touch-up-only jobs, so I'll price a full repaint of what you're painting. Just say so if that isn't what you're after.";
  }
  if (!state.ctx.touchUpOnly && /\b(?:touch[\s-]?ups?|get (?:my|our|the) (?:security )?deposit|deposit back|move[\s-]?out|moving out|before i move)\b/i.test(trimmed) && ctxWithExplicit.projectType !== 'exterior') {
    ctxWithExplicit.touchUpOnly = true;
    const note = 'move-out / touch-up job';
    const current = ctxWithExplicit.additionalDetails ?? state.ctx.additionalDetails ?? '';
    if (!current.includes(note)) ctxWithExplicit.additionalDetails = `${current ? current + '; ' : ''}${note}`;
  }
  // "all I ever wanted was the 2 bedrooms", "we are only doing the bedrooms", "no exterior": the job is those rooms and only the inside
  {
    const narrowed = narrowingPatch(trimmed, { ...state.ctx, ...ctxWithExplicit } as EstimatorContext);
    if (narrowed) Object.assign(ctxWithExplicit, narrowed);
  }
  // the floor area given for the rooms in the job ("the bedrooms together are 600 sq ft", or in answer to how big they are) sizes those rooms
  {
    const roomsNow = ctxWithExplicit.selectedRooms ?? state.ctx.selectedRooms ?? [];
    const sq = ctxWithExplicit.squareFeet;
    if (ctxWithExplicit.interiorScope === 'specific_rooms' && roomsNow.length >= 1 && sq && sq !== state.ctx.squareFeet && !state.ctx.selectedRoomsSqft) {
      const aboutRooms = state.lastBotTopic?.id === 'room_size' || /\b(?:rooms?|bedrooms?|together|combined|total|each|apiece|kitchen|bath|hall|living)\b/i.test(trimmed);
      if (aboutRooms && !/\b(?:whole|entire)\s+(?:house|home)\b|\bthe (?:house|home|place) is\b/i.test(trimmed)) {
        ctxWithExplicit.selectedRoomsSqft = /\b(?:each|apiece|per room)\b/i.test(trimmed) ? sq * roomsNow.length : sq;
      }
    }
  }
  let mixedPatch: Partial<EstimatorContext> | null = null;
  // A request that names several different kinds of work ("a door, a chair and the soffit on one side of my house") gets one consistent scope: only what was
  // named is priced, whatever kind of job each part would be on its own (see jobParts.ts).
  {
    mixedPatch = reconcileJobParts(trimmed, { ...state.ctx, ...ctxWithExplicit } as EstimatorContext, state.askedIds.length === 0);
    if (mixedPatch) Object.assign(ctxWithExplicit, mixedPatch);
  }
  // "walls, ceilings, trim and doors" / "all ceilings, walls, trim and doors": all four named, none ruled out, is the whole scope: nothing to ask about surfaces
  {
    const low = trimmed.toLowerCase();
    const listsAll = /\bwalls?\b/.test(low) && /\bceilings?\b/.test(low) && /\b(?:trim|base ?boards?)\b/.test(low) && /\bdoors?\b/.test(low);
    const ruledOut = /\b(?:no|not|without|except|skip|excluding|don'?t (?:need|want))\b[^.,;]{0,14}\b(?:walls?|ceilings?|trim|base ?boards?|doors?)\b/.test(low);
    if (listsAll && !ruledOut && (ctxWithExplicit.projectType ?? state.ctx.projectType) !== 'exterior' && !state.ctx.surfacesAddressed) {
      Object.assign(ctxWithExplicit, { interiorWalls: 'yes', interiorCeilings: 'yes', interiorTrim: 'yes', interiorDoors: 'some', doorsIncluded: true, surfacesAddressed: true });
    }
  }
  // "no kitchen cabinets" / "without the closets" in the first message (or any message) is an answer, not something to ask about later
  {
    const out = /\b(?:no|not|without|skip|exclud\w+|don'?t (?:need|want|have)|except(?: for)?)\b[^.,;]{0,14}\b(?:kitchen |bathroom |bath )?(?:cabinets?|cabinetry|vanit(?:y|ies))\b/i.test(trimmed);
    if (out && state.ctx.cabinets === 'none') {
      ctxWithExplicit.excludedSurfaces = [...new Set([...(ctxWithExplicit.excludedSurfaces ?? state.ctx.excludedSurfaces ?? []), 'cabinets'])];
      ctxWithExplicit.extAnswered = [...new Set([...(ctxWithExplicit.extAnswered ?? state.ctx.extAnswered ?? []), 'upsell_cabinets', 'cabinet_finish', 'cabinet_count', 'cabinet_scope', 'cabinet_method', 'cabinet_hardware'])];
    }
  }
  // Named rooms are inside the house: "two bedrooms" never needs "inside, outside or both?" asked of it
  if (!(ctxWithExplicit.projectType ?? state.ctx.projectType) && (ctxWithExplicit.selectedRooms ?? state.ctx.selectedRooms ?? []).length > 0 && ctxWithExplicit.interiorScope === 'specific_rooms') ctxWithExplicit.projectType = 'interior';
  // How much work each part needs, said part by part ("living room going gray, bedroom the same color, a few touch ups in the hall", "the
  // railings only need a refresher"): one coat is about 85% of a repaint, touch ups about 70% (see treatments.ts and the engine's coat factors).
  {
    // what is different about one room ("vaulted ceilings in one bedroom, standard in the other") first, since the colors that follow refer to it
    const traits = readRoomTraits(trimmed, { ...state.ctx, ...ctxWithExplicit } as EstimatorContext, state.lastBotTopic?.id ?? null);
    if (traits) Object.assign(ctxWithExplicit, traits);
    const treat = extractTreatments(trimmed, ctxWithExplicit.selectedRooms ?? state.ctx.selectedRooms ?? [], ctxWithExplicit.projectType ?? state.ctx.projectType ?? '', ctxWithExplicit.roomTraits ?? state.ctx.roomTraits);
    if (treat) {
      if (Object.keys(treat.rooms).length > 0) {
        ctxWithExplicit.roomTreatments = { ...(state.ctx.roomTreatments ?? {}), ...treat.rooms };
        if (state.ctx.interiorScope !== 'whole_house') {
          const joined = [...new Set([...(ctxWithExplicit.selectedRooms ?? state.ctx.selectedRooms ?? []), ...treat.namedRooms])];
          ctxWithExplicit.selectedRooms = joined;
          ctxWithExplicit.interiorScope = 'specific_rooms';
        }
        // (only when every room named has its own answer: a room named with no treatment still needs the same-color-or-new question)
        if (treat.colorChange && !state.ctx.interiorColorChange && treat.untreatedRooms.length === 0) ctxWithExplicit.interiorColorChange = treat.colorChange;
      }
      if (Object.keys(treat.parts).length > 0) ctxWithExplicit.areaTreatments = { ...(state.ctx.areaTreatments ?? {}), ...treat.parts };
    }
  }
  // Small items named in passing ("no, but I have one shelf in the kitchen I need painted"): written into the notes the painters see and
  // acknowledged, whatever question is pending. This never changes which question comes next.
  for (const extra of detectExtras(trimmed)) {
    const current = ctxWithExplicit.additionalDetails ?? state.ctx.additionalDetails ?? '';
    if (current.toLowerCase().includes(extra.toLowerCase())) continue;
    ctxWithExplicit.additionalDetails = `${current ? current + '; ' : ''}also to paint: ${extra}`;
    if (!acknowledgements.includes(extra)) acknowledgements.push(extra);
  }
  // The "anything else?" at the end of an outside job (fences, overhangs, chimneys, decks, shutters): on an outside job these words
  // mean the outside ones, even without saying "exterior".
  if (state.wrapupAsked && (state.ctx.projectType === 'exterior' || state.ctx.projectType === 'both')) {
    const low = trimmed.toLowerCase();
    const negated = (word: string) => new RegExp('\\b(?:no|without|skip|not)\\s+(?:the\\s+)?' + word + '\\b').test(low);
    if (/\bshutters?\b/.test(low) && !negated('shutters?')) {
      ctxWithExplicit.exteriorShutters = 'yes';
      if (state.ctx.projectType === 'exterior') ctxWithExplicit.interiorShutters = state.ctx.interiorShutters;
    }
    if (/\b(?:overhangs?|patio covers?|porch ceilings?|pergolas?)\b/.test(low) && !negated('overhangs?')) ctxWithExplicit.overhangs = 'yes';
    if (/\bchimneys?\b/.test(low) && !negated('chimneys?') && !ctxWithExplicit.additionalDetails.toLowerCase().includes('chimney')) {
      ctxWithExplicit.additionalDetails = `${ctxWithExplicit.additionalDetails ? ctxWithExplicit.additionalDetails + '; ' : ''}chimney to paint`;
    }
  }

  // Answers about the paint (brand, grade, finish). Anything said earlier about them is read too ("we want Benjamin Moore").
  {
    const asked = state.lastBotTopic?.id;
    const low = trimmed.toLowerCase();
    const brands: [RegExp, string][] = [
      [/\bsherwin[- ]?williams\b|\bsw\b/, 'Sherwin-Williams'],
      [/\bbenjamin[- ]?moore\b|\bbm\b/, 'Benjamin Moore'],
      [/\bbehr\b/, 'Behr'],
      [/\bdunn[- ]?edwards\b/, 'Dunn-Edwards'],
      [/\bkelly[- ]?moore\b/, 'Kelly-Moore'],
      [/\bfarrow ?(?:and|&) ?ball\b/, 'Farrow & Ball'],
      [/\bvalspar\b/, 'Valspar'],
      [/\bppg\b/, 'PPG'],
      [/\bglidden\b/, 'Glidden'],
      [/\bfrazee\b/, 'Frazee'],
      [/\bvista\b/, 'Vista'],
    ];
    const painterChoice = hasIntent(intent, 'dismissive') || /\b(?:painter'?s? (?:choice|call|picks?|decision)|up to (?:the )?painter|you (?:pick|choose|decide)|their choice|your choice|doesn'?t matter|don'?t care|no preference|no brand|any(?:thing)? (?:is )?(?:fine|works|ok|okay)|whatever (?:they|you)|not picky|let (?:them|him|her|the painter) (?:pick|choose|decide))\b/.test(low);
    // "I will provide the paint", "we're buying the paint ourselves", "I have the paint": no brand, grade or finish to ask about
    if (/\b(?:i|we)(?:'ll|'re| will| am| are| can| plan to| would)?\s*(?:going to\s+)?(?:provide|supply|buy|purchase|bring|furnish|pick up|get)\s+(?:the\s+|my own\s+|our own\s+|all (?:the|of the)\s+)?paint\b|\b(?:i|we)\s+(?:already\s+)?(?:have|got)\s+(?:the\s+|all (?:the\s+)?)?paint\b|\bmy own paint\b|\bour own paint\b|\bowner[- ]supplied\b|\bcustomer[- ](?:supplied|provided)\b|\b(?:paint|materials?)\s+(?:is|are)\s+(?:provided|supplied)\b|\bsupplying (?:the )?paint\b/.test(low)) {
      ctxWithExplicit.paintBrand = 'customer_provided';
      ctxWithExplicit.extAnswered = [...new Set([...(ctxWithExplicit.extAnswered ?? state.ctx.extAnswered ?? []), 'paint_brand', 'paint_grade', 'paint_finish'])];
    }
    if (!state.ctx.paintBrand || state.ctx.paintBrand === 'painter_choice') {
      const named = brands.find(([re]) => re.test(low));
      if (named) ctxWithExplicit.paintBrand = named[1];
      else if (asked === 'paint_brand' && painterChoice) ctxWithExplicit.paintBrand = 'painter_choice';
      else if (asked === 'paint_brand' && /\b(?:no|none|nope)\b/.test(low) && !/\bbrand\b/.test(low)) ctxWithExplicit.paintBrand = 'painter_choice';
    }
    if (!state.ctx.paintGrade) {
      if (/\b(?:premium|deluxe|top[- ]?(?:of[- ]the[- ]line|shelf|tier)|high[- ]?end|luxury|best|highest quality|emerald|aura|regal select|duration|super ?paint|the good stuff|nice paint)\b/.test(low)) ctxWithExplicit.paintGrade = 'premium';
      else if (/\b(?:budget|cheap|cheapest|economy|basic|bargain|lowest cost|inexpensive|builder'?s? grade)\b/.test(low) && (asked === 'paint_grade' || /\bpaint\b/.test(low))) ctxWithExplicit.paintGrade = 'economy';
      else if ((asked === 'paint_grade' || asked === 'paint_brand') && /\b(?:standard|regular|normal|mid|mid-?grade|middle|average|typical|usual|default|good|decent|medium|ok|okay|fine)\b/.test(low)) ctxWithExplicit.paintGrade = 'standard';
      else if (asked === 'paint_grade' && painterChoice) ctxWithExplicit.paintGrade = 'standard';
      else if (/\b(?:benjamin[- ]?moore|farrow ?(?:and|&) ?ball)\b/.test(low) && asked === 'paint_brand') ctxWithExplicit.paintGrade = 'premium'; // these brands are premium lines by default
    }
    if (!state.ctx.paintFinish) {
      const finish = low.match(/\b(flat|matte|eggshell|satin|semi[- ]?gloss|high[- ]?gloss|gloss|velvet)\b/);
      if (finish) ctxWithExplicit.paintFinish = finish[1].replace(/\s+/g, ' ');
      else if (asked === 'paint_finish' && (painterChoice || /\b(?:no|none|nope)\b/.test(low))) ctxWithExplicit.paintFinish = 'painter_choice';
    }
    // "Painter's choice" (or "up to the painter") to ANY paint question settles the whole paint line: brand, grade and finish. Nothing more is
    // asked about the paint, whichever of the three was asked first. Said unprompted ("painter can pick the paint and sheen") it counts too.
    const PAINT_TOPICS = ['paint_brand', 'paint_grade', 'paint_finish'];
    const painterPicksPaint = /\b(?:painter'?s?\s+(?:choice|call|pick|picks|decision|discretion|preference)|(?:up to|left to|leave (?:it|that|the (?:paint|brand|sheen|finish)) (?:up )?to)\s+(?:the\s+)?(?:painters?|you|them|pros?|contractors?)|(?:the\s+)?painters?\s+(?:can |could |may |should |will |to |gets? to )?(?:pick|picks|choose|chooses|decide|decides|select|go with)|you\s+(?:pick|choose|decide)|let\s+(?:them|him|her|the painters?|you)\s+(?:pick|choose|decide)|whatever\s+(?:the\s+painters?|they|you)\s+(?:recommend|suggest|prefer|use|like|think)|(?:their|your)\s+(?:choice|call|pick)|no (?:brand )?preference|don'?t (?:have|got) (?:a |any )?(?:preference|brand)|(?:any|whatever)\s+(?:brand|sheen|finish)\s+(?:is |works|will do)?)/.test(low);
    if (((asked && PAINT_TOPICS.includes(asked) && (painterChoice || painterPicksPaint)) || (painterPicksPaint && /\b(?:paint|brand|sheen|finish|gloss)\b/.test(low)))) {
      if (!state.ctx.paintBrand) ctxWithExplicit.paintBrand = 'painter_choice';
      if (!state.ctx.paintFinish) ctxWithExplicit.paintFinish = 'painter_choice';
      if (!state.ctx.paintGrade) ctxWithExplicit.paintGrade = 'standard';
      ctxWithExplicit.extAnswered = [...new Set([...(ctxWithExplicit.extAnswered ?? state.ctx.extAnswered ?? []), ...PAINT_TOPICS])];
    }
    if (asked && (asked === 'paint_brand' || asked === 'paint_grade' || asked === 'paint_finish') && !trimmed.endsWith('?')) {
      ctxWithExplicit.extAnswered = [...new Set([...(ctxWithExplicit.extAnswered ?? state.ctx.extAnswered ?? []), asked])];
      // answering one of the paint questions with the others in the same breath ("premium Benjamin Moore") covers them
      if (ctxWithExplicit.paintBrand && ctxWithExplicit.paintGrade) {
        ctxWithExplicit.extAnswered = [...new Set([...(ctxWithExplicit.extAnswered ?? []), 'paint_brand', 'paint_grade'])];
      }
    }
  }

  // The "I'm assuming [these rooms]" question: a forgiving confirmation, not a yes/no. Any reply settles it — this isn't
  // asked again regardless of whether something was corrected — and a named room, with or without a negation, adjusts
  // the template (a small place that turns out to have an office gets one priced in; a bigger one without a den drops it).
  if (state.lastBotTopic?.id === 'room_assumption') {
    const low = trimmed.toLowerCase();
    ctxWithExplicit.roomAssumptionAddressed = true;
    const ROOM_WORDS: Array<[RegExp, string]> = [
      [/\boffices?\b/, 'office'],
      [/\b(?:bonus|family|rec(?:reation)?|game)\s*rooms?\b|\bden\b/, 'bonus_room'],
      [/\bdining\s*(?:room|area)?\b/, 'dining_room'],
      [/\blaundry(?:\s*room)?\b/, 'laundry'],
    ];
    const negated = (word: string) => new RegExp(`\\b(?:no|not|n'?t|without|skip|except for|minus)\\b[^.,;]{0,20}${word}|${word}[^.,;]{0,20}\\b(?:isn'?t|aren'?t|is not|are not|not (?:there|included|part)|doesn'?t (?:have|exist))\\b`).test(low);
    for (const [re, room] of ROOM_WORDS) {
      if (!re.test(low)) continue;
      if (negated(re.source)) {
        if (!ctxWithExplicit.excludedRooms.includes(room)) ctxWithExplicit.excludedRooms = [...ctxWithExplicit.excludedRooms, room];
      } else if (!ctxWithExplicit.includedExtraRooms.includes(room)) {
        ctxWithExplicit.includedExtraRooms = [...ctxWithExplicit.includedExtraRooms, room];
      }
    }
    // "just the living room and kitchen/dinette, hallway, beds and baths": the rooms the guess listed that are NOT named are not there
    if (/\b(?:just|only|nothing else|that'?s (?:all|it))\b/.test(low)) {
      const sqftNow = ctxWithExplicit.squareFeet ?? state.ctx.squareFeet ?? 0;
      const guessed = sqftNow >= 2500 ? ['dining_room', 'laundry', 'bonus_room', 'office'] : sqftNow < 1000 ? [] : ['dining_room', 'laundry'];
      const dropped: string[] = [];
      for (const [re, room] of ROOM_WORDS) {
        if (!guessed.includes(room) || re.test(low) || ctxWithExplicit.includedExtraRooms.includes(room) || ctxWithExplicit.excludedRooms.includes(room)) continue;
        ctxWithExplicit.excludedRooms = [...ctxWithExplicit.excludedRooms, room];
        dropped.push(room === 'dining_room' ? 'dining room' : room === 'bonus_room' ? 'bonus room' : room);
      }
      if (dropped.length > 0) acknowledgements.push('no ' + dropped.join(' or no '));
    }
  }

  // The large-home "any crown molding, chair rail or wainscoting?" question: yes defaults to crown molding unless the
  // reply already named a specific one (the full-transcript detail scan elsewhere picks those up); no just closes it out.
  if (state.lastBotTopic?.id === 'upsell_special_trim') {
    const low = trimmed.toLowerCase();
    const yes = /^\s*(?:yes|yeah|yep|yup|sure|ok|okay|it does|there is|there'?s)\b/.test(low);
    const no = /^\s*(?:no|nope|nah|none|just plain|plain trim|no thanks)\b/.test(low);
    if (yes && ctxWithExplicit.crownMolding === 'no' && ctxWithExplicit.chairRail === 'no' && ctxWithExplicit.wainscoting === 'no') {
      ctxWithExplicit.crownMolding = 'yes';
    }
    if (yes || no) ctxWithExplicit.extAnswered = [...new Set([...(ctxWithExplicit.extAnswered ?? state.ctx.extAnswered ?? []), 'upsell_special_trim'])];
  }

  // Answers to the exterior questions (ext_*): yes adds the thing, no leaves it out, and each answer is recorded so the question isn't
  // asked again (or counted as answered when it wasn't).
  {
    const asked = state.lastBotTopic?.id;
    if (asked && asked.startsWith('ext_')) {
      const low = trimmed.toLowerCase();
      const target = ctxWithExplicit as unknown as Record<string, unknown>;
      const yes = /^\s*(?:yes|yeah|yep|yup|sure|ok|okay|please|definitely|absolutely|why not|sounds good|do it|go ahead|of course|that too|them too|it too)\b/.test(low);
      const no = /^\s*(?:no|nope|nah|not (?:needed|really|this time)|skip|pass|leave (?:it|them)|none|that'?s (?:ok|okay|fine)|no thanks|just the siding)\b/.test(low);
      const yesNo: Record<string, { field: string; on: string }> = {
        ext_trim: { field: 'exteriorTrim', on: 'yes' },
        ext_doors: { field: 'entryDoor', on: 'yes' },
        ext_garage: { field: 'garageDoor', on: 'single' },
        ext_gutters: { field: 'gutters', on: 'yes' },
      };
      const offer = yesNo[asked];
      if (offer) {
        const fields = asked === 'ext_trim' ? [offer.field, 'soffitsEaves'] : [offer.field]; // trim, fascia, soffits and eaves go together
        if (yes && !no) for (const field of fields) target[field] = offer.on;
        else if (no) for (const field of fields) target[field] = (state.ctx as unknown as Record<string, unknown>)[field];
        if (asked === 'ext_garage' && /\b(?:two|2|double|both|pair)\b/.test(low) && !no) target.garageDoor = 'double';
      }
      if (asked === 'ext_size' && !ctxWithExplicit.squareFeet) {
        // "10x12" or "10 by 12" for a shed or a small building: length times width
        const dims = low.match(/(\d{1,3})\s*(?:x|by|×)\s*(\d{1,3})/);
        if (dims) ctxWithExplicit.squareFeet = parseInt(dims[1], 10) * parseInt(dims[2], 10);
      }
      if (asked === 'ext_extras' || asked === 'ext_extras_which') {
        // a fence, a deck or a patio cover named in the answer is added; a bare yes only says there is something, so which one is asked next
        const feat = extractExteriorFeatures(trimmed);
        if (feat.fence && state.ctx.fence === 'none') { target.fence = 'yes'; if (feat.fenceType) target.fenceType = feat.fenceType; if (feat.fenceLinearFeet) target.fenceLinearFeet = feat.fenceLinearFeet; }
        if (feat.deck && state.ctx.deck === 'none') { target.deck = 'yes'; if (feat.deckSize) target.deckSize = feat.deckSize; }
        if (feat.overhangs && state.ctx.overhangs === 'no') target.overhangs = 'yes';
        if (/\b(?:patio ?cover|porch (?:roof|ceiling)|pergola|carport|awning)\b/.test(low) && state.ctx.overhangs === 'no') target.overhangs = 'yes';
        const named = target.fence === 'yes' || target.deck === 'yes' || target.overhangs === 'yes';
        if (asked === 'ext_extras' && yes && !no && !named && !trimmed.endsWith('?')) {
          ctxWithExplicit.extAnswered = [...new Set([...(ctxWithExplicit.extAnswered ?? state.ctx.extAnswered ?? []), 'ext_extras_yes'])];
        }
      }
      if (asked === 'ext_garage_count') {
        if (/\b(?:two|2|double|both|pair|2-car|two-car)\b/.test(low)) ctxWithExplicit.garageDoor = 'double';
      }
      if (asked === 'ext_windows') {
        if (/\bvinyl\b/.test(low) && !/\b(?:wood|aluminum|aluminium|french|mix|some)\b/.test(low)) ctxWithExplicit.exteriorWindows = 'none';
        else if (/\b(?:wood|wooden|french|divided|pane|panes|grid|grids|mix|mixed|some)\b/.test(low)) ctxWithExplicit.exteriorWindows = 'full';
        else if (/\b(?:aluminum|aluminium|metal)\b/.test(low)) ctxWithExplicit.exteriorWindows = 'trim_only';
        else if (/\b(?:not sure|don'?t know|no idea|unsure)\b/.test(low)) ctxWithExplicit.exteriorWindows = 'trim_only';
        if (/\b(?:french|divided|panes?|grids?)\b/.test(low) && !ctxWithExplicit.windowTypes.includes('french_pane')) {
          ctxWithExplicit.windowTypes = [...ctxWithExplicit.windowTypes, 'french_pane'];
        }
      }
      if (asked === 'ext_window_count') {
        const words: Record<string, number> = { one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9, ten: 10, twelve: 12, fifteen: 15, twenty: 20 };
        const digits = low.match(/\b(\d{1,3})\b/);
        const word = Object.keys(words).find((w) => new RegExp('\\b' + w + '\\b').test(low));
        const n = digits ? parseInt(digits[1], 10) : word ? words[word] : null;
        if (n && n > 0 && n < 200) ctxWithExplicit.exteriorWindowCount = n;
      }
      if (asked === 'ext_condition') {
        if (/\b(?:peeling|peel|flaking|flake|chipping|chipped|bad|rough|terrible|awful|failing|cracking|blistering|bare|worn out|rundown|run down)\b/.test(low)) ctxWithExplicit.exteriorCondition = 'poor';
        else if (/\b(?:fading|faded|fade|worn|dull|chalky|some|okay|ok|fair|so-so|older|dated|dirty|mildew)\b/.test(low)) ctxWithExplicit.exteriorCondition = 'fair';
        else if (/\b(?:good|great|fine|excellent|decent|new|pristine|solid|nice)\b/.test(low)) ctxWithExplicit.exteriorCondition = 'good';
        if (/\b(?:peeling|flaking|chipping|blistering)\b/.test(low) && !ctxWithExplicit.prepWork.includes('power_washing')) ctxWithExplicit.prepWork = [...ctxWithExplicit.prepWork, 'power_washing'];
      }
      if (asked === 'ext_repairs' && !no) {
        const prep = new Set(ctxWithExplicit.prepWork);
        if (/\b(?:rot|rotted|rotten|rotting|dry rot|soft wood|damaged wood|wood damage)\b/.test(low)) prep.add('wood_rot');
        if (/\b(?:caulk|caulking|gaps?|seams?|cracks?|cracked|stucco|holes?)\b/.test(low)) {
          prep.add('caulking');
          if (ctxWithExplicit.caulkingExtent !== 'extensive') ctxWithExplicit.caulkingExtent = /\b(?:lots|many|extensive|everywhere|all over)\b/.test(low) ? 'extensive' : 'moderate';
        }
        if (/\b(?:mold|mildew|moss|algae)\b/.test(low)) prep.add('mold_treatment');
        if (yes && prep.size === ctxWithExplicit.prepWork.length) prep.add('caulking'); // "yes, some repairs" without detail: priced as typical caulking and patching
        ctxWithExplicit.prepWork = [...prep];
      }
      if (asked === 'ext_color') {
        if (/\b(?:same|keep|keeping|current|existing|match|matching|stay|staying)\b/.test(low) && !/\bdifferent|new color|change\b/.test(low)) ctxWithExplicit.exteriorColorChange = 'same';
        else if (/\b(?:different|new|change|changing|switch|switching|another|dark|light|paint it)\b/.test(low)) ctxWithExplicit.exteriorColorChange = 'different';
      }
      // a question back ("what do you mean?") is not an answer, and neither is a brush-off (the dismissive rule answers it, at the higher price)
      if (!trimmed.endsWith('?') && !hasIntent(intent, 'dismissive')) {
        ctxWithExplicit.extAnswered = [...new Set([...(ctxWithExplicit.extAnswered ?? state.ctx.extAnswered ?? []), asked])];
      }
    }
  }
  if (state.lastBotTopic?.id !== 'ext_color' && state.ctx.exteriorColorChange !== 'different' && ctxWithExplicit.exteriorColorChange === 'different' && !/(exterior|outside|siding|stucco|brick|house color|front|fence|deck|shutter|fascia)/i.test(trimmed)) {
    ctxWithExplicit.exteriorColorChange = state.ctx.exteriorColorChange;
  }

  // Safety backstop (covers both the LLM path and the local fallback):
  // once the user has established a whole-house/whole-unit scope, a later
  // message mentioning a specific room in passing must never silently
  // collapse the quote down to just that room. Only an explicit "just the
  // kitchen"-style scope limiter (handled elsewhere) should narrow it.
  if (state.ctx.interiorScope === 'whole_house' && ctxWithExplicit.interiorScope === 'specific_rooms') {
    ctxWithExplicit.interiorScope = 'whole_house';
    ctxWithExplicit.selectedRooms = state.ctx.selectedRooms;
  }
  const newTranscript = `${state.transcript}\n${trimmed}`.trim();
  // A ZIP carried over from the customer's last job gives way to a different one typed now (a different property).
  if (state.ctx.zipFromHistory) {
    // only when it reads as a ZIP ("zip 90210", "it's in 90210", or just the number), not a square-footage figure
    const typedZip = /\b(zip|postal|located|it'?s in|property is in|moving|different)\b|^\s*\d{5}\s*$/i.test(trimmed) ? extractZip(trimmed) : null;
    if (typedZip) {
      if (typedZip !== state.ctx.zipCode) {
        ctxWithExplicit.zipCode = typedZip;
        const st = getStateFromZip(typedZip);
        if (st) ctxWithExplicit.state = st;
        acknowledgements.push(`ZIP ${typedZip}`);
      }
      ctxWithExplicit.zipFromHistory = false;
    }
  }

  // Corrections ("actually the zip is 98101", "it's closer to 2,400 sq ft", "change my dates to ..."): the extractors only
  // fill empty fields, so without this a later correction would be silently ignored.
  if (CORRECTION_CUE.test(trimmed)) {
    const zipFix = extractZip(trimmed);
    if (zipFix && zipFix !== ctxWithExplicit.zipCode) {
      ctxWithExplicit.zipCode = zipFix;
      const st = getStateFromZip(zipFix);
      if (st) ctxWithExplicit.state = st;
      acknowledgements.push(`updated the ZIP to ${zipFix}`);
    }
    const sqftFix = extractSquareFeet(trimmed);
    if (sqftFix && sqftFix !== ctxWithExplicit.squareFeet) {
      ctxWithExplicit.squareFeet = sqftFix;
      acknowledgements.push(`updated the size to ${sqftFix.toLocaleString()} sqft`);
    }
    // the counts of rooms and floors ("never mind, it's 4 bedrooms", "no, it's two stories")
    const bedFix = extractBedroomCount(trimmed);
    if (bedFix && bedFix !== state.ctx.bedroomCount) {
      ctxWithExplicit.bedroomCount = bedFix;
      acknowledgements.push(`updated the bedrooms to ${bedFix}`);
    }
    const bathFix = extractBathroomCount(trimmed);
    const bathSaid = halfBathsSaid(trimmed);
    if (bathFix && (bathFix !== state.ctx.bathroomCount || bathSaid !== (state.ctx.bathroomsSaid ?? null))) {
      ctxWithExplicit.bathroomCount = bathFix;
      ctxWithExplicit.bathroomsSaid = bathSaid;
      acknowledgements.push(`updated the bathrooms to ${bathroomLabel(bathFix, bathSaid)}`);
    }
    const storiesFix = extractStories(trimmed);
    if (storiesFix && state.ctx.stories && storiesFix !== state.ctx.stories) {
      ctxWithExplicit.stories = storiesFix;
      acknowledgements.push(`updated the floors to ${storiesFix}`);
    }
    const dateFix = extractTiming(trimmed);
    if (dateFix.startDate && dateFix.startDate !== ctxWithExplicit.startDate) {
      ctxWithExplicit.startDate = dateFix.startDate;
      ctxWithExplicit.endDate = dateFix.endDate ?? '';
      ctxWithExplicit.timeline = timelineFromStart(dateFix.startDate);
      acknowledgements.push(`updated your dates to ${friendlyDate(dateFix.startDate)}${dateFix.endDate ? ` – ${friendlyDate(dateFix.endDate)}` : ''}`);
    }
  }

  // Timing safety net (LLM path and local fallback alike): dates, "my dates are flexible", "sometime in March" and
  // "no rush" are also read with plain rules, so a miss by the language model can't leave the question unanswered.
  const timing = extractTiming(trimmed);
  if (timing.flexible && !ctxWithExplicit.datesFlexible) ctxWithExplicit.datesFlexible = true;
  if (timing.startDate && !ctxWithExplicit.startDate) {
    ctxWithExplicit.startDate = timing.startDate;
    if (timing.endDate && !ctxWithExplicit.endDate) ctxWithExplicit.endDate = timing.endDate;
  } else if (timing.endDate && !ctxWithExplicit.endDate) {
    ctxWithExplicit.endDate = timing.endDate;
  }
  if (!ctxWithExplicit.timeline) {
    const urgency =
      extractTimeline(trimmed) ??
      (ctxWithExplicit.startDate ? timelineFromStart(ctxWithExplicit.startDate) : null) ??
      (ctxWithExplicit.datesFlexible ? 'no_rush' : null);
    if (urgency) ctxWithExplicit.timeline = urgency;
  }
  if (!ctxWithExplicit.propertyType) {
    const owner = extractPropertyType(trimmed);
    if (owner) ctxWithExplicit.propertyType = owner;
  }
  if (!ctxWithExplicit.occupancy) {
    const access = extractAccessSignals(trimmed);
    if (access.vacant) ctxWithExplicit.occupancy = 'vacant';
    else if (access.furnished || access.occupied) ctxWithExplicit.occupancy = 'furnished';
  }
  const derivations = derive(ctxWithExplicit, newTranscript);
  const responseLengths = [...state.ctx.responseLengths, trimmed.length];
  const ctxNext = {
    ...applyDerivations(ctxWithExplicit, derivations),
    answeredQuestions: state.ctx.answeredQuestions + 1,
    // Classified from the AVERAGE length across the whole conversation, not
    // just this one message — this used to reclassify on every turn from
    // the latest message alone, which meant finishing with "run it" (6
    // characters, however detailed everything said before it was) always
    // reset responseStyle to 'terse' right before pricing runs. Since
    // that's the near-universal way a conversation ends, it silently
    // applied a 10% "fewer details" padding surcharge — and denied the
    // tighter high-confidence price range — to nearly every completed
    // quote, regardless of how much detail the customer actually gave.
    responseStyle: classifyResponseStyle(responseLengths.reduce((sum, n) => sum + n, 0) / responseLengths.length),
    responseLengths,
  };
  // Whatever the customer ruled out stays out, whatever a reading, a default or a later step put back: the questions that depend on it
  // (painted before? bare or stained? how many?) then drop out by themselves, because the thing is no longer in the job.
  Object.assign(ctxNext, enforceExclusions(ctxNext));
  // doors the customer named as part of the job ("five doors") are not dropped by a later "just the walls" (which is about the rooms' surfaces); only "no doors" removes them
  if (ctxNext.doorsIncluded && ctxNext.doorCount && !/\b(?:no|not|skip|without|exclud\w*|leave out|don'?t)\b[^.]{0,15}\bdoors?\b/i.test(trimmed)) {
    if (ctxNext.interiorDoors === 'none') ctxNext.interiorDoors = 'some';
    ctxNext.excludedSurfaces = (ctxNext.excludedSurfaces ?? []).filter((x) => x !== 'doors');
  }
  // ...and so does the scope of a request that named several different things (the readings above must not widen it again)
  if (mixedPatch) Object.assign(ctxNext, mixedPatch);

  // A two-story whole-house interior job has a stairwell to paint — tall walls, usually a railing — unless the customer
  // says otherwise later. Defaulted in, the same way trim/fascia/eaves default in together on an exterior job.
  if ((ctxNext.projectType === 'interior' || ctxNext.projectType === 'both') && ctxNext.interiorScope === 'whole_house' && ctxNext.stories === 2 && ctxNext.stairways === 'none') {
    ctxNext.stairways = 'yes';
    ctxNext.stairwayDetails = ctxNext.stairwayDetails || 'walls_only';
  }

  // "The whole room" / "the whole place" / "everything" as the answer to what gets painted: read back what that covers, so the
  // customer can correct it, instead of moving on as if only a word had been said.
  const fullScopeAnswer =
    state.lastBotTopic?.id === 'surfaces' &&
    /\b(everything|all of it|the works|full (?:package|scope)|(?:the )?whole (?:thing|room|place|apartment|house|home|unit|space))\b/i.test(trimmed) &&
    ctxNext.surfacesAddressed &&
    ctxNext.interiorWalls !== 'no' && ctxNext.interiorCeilings !== 'no' && ctxNext.interiorTrim !== 'no' && ctxNext.interiorDoors !== 'none';
  // the full package includes the trim and doors, which the read-back covers: no separate trim question afterwards
  if (fullScopeAnswer) ctxNext.trimScopeAddressed = true;

  // A ZIP code that was just given (or changed): look up its city and say it back ("ZIP 91941, La Mesa").
  if (ctxNext.zipCode && (ctxNext.zipCode !== state.ctx.zipCode || !ctxNext.zipCity)) {
    const city = await lookupZipCity(ctxNext.zipCode);
    ctxNext.zipCity = city;
    if (city && ctxNext.zipCode !== state.ctx.zipCode) {
      const zip = ctxNext.zipCode;
      const at = acknowledgements.findIndex((a) => a.includes(zip));
      if (at >= 0) acknowledgements[at] = `${acknowledgements[at]}, ${city}`;
      else acknowledgements.push(`ZIP ${zip}, ${city}`);
    }
  } else if (!ctxNext.zipCode) {
    ctxNext.zipCity = '';
  }

  // "House with trim" said before the inside/outside question: once it turns out to be the outside, the trim was already asked for.
  if ((ctxNext.projectType === 'exterior' || ctxNext.projectType === 'both') && ctxNext.exteriorTrim !== 'yes' && !state.ctx.projectType
    && /\btrim\b/i.test(newTranscript) && !/\b(?:no|not|without|skip|except)\s+(?:the\s+)?trim\b/i.test(newTranscript)) {
    ctxNext.exteriorTrim = 'yes';
  }

  // Inside AND outside: a bare "both" to the inside-or-outside question, or a later message that brings in the other side (an inside job
  // that now mentions siding or eaves, an outside job that now mentions ceilings or baseboards), makes it both. Said-no ("not the inside") doesn't.
  if (ctxNext.projectType === 'interior' || ctxNext.projectType === 'exterior' || !ctxNext.projectType) {
    const msg = trimmed.toLowerCase();
    // (a "both" inside a longer answer counts too: "nope, not 4 units, 24 units. we are painting both")
    const bareBoth = state.lastBotTopic?.id === 'project_type' && (/^\W*(?:both|all of it|everything|the whole (?:thing|house)|inside and out(?:side)?|in and out)\W*$/.test(msg) || (/\b(?:both|inside and out(?:side)?|in and out|interior and exterior)\b/.test(msg) && !/\b(?:not|no|neither)\s+both\b/.test(msg)));
    const otherSide = ctxNext.projectType === 'interior'
      ? /\b(?:siding|stucco|soffits?|fascia|eaves|gutters?|exterior|outside(?! of the (?:closet|room|cabinet))|outdoors?)\b/
      : ctxNext.projectType === 'exterior'
        ? /\b(?:interior|inside|indoors?|ceilings?|baseboards?|bedrooms?|living room|kitchen|bathrooms?|hallways?)\b/
        : null;
    const negated = /\b(?:not|no|except|without|skip|don'?t need|doesn'?t need)\b[^.,;]{0,25}\b(?:siding|soffits?|fascia|eaves|gutters?|exterior|outside|interior|inside|ceilings?|baseboards?|bedrooms?|kitchen|bathrooms?)\b/.test(msg);
    if (bareBoth || (otherSide && otherSide.test(msg) && !negated && !hasIntent(intent, 'ask_clarification'))) ctxNext.projectType = 'both';
  }

  // Trim, fascia, soffits and eaves are one item on an outside job: either one named brings the other.
  if (!ctxNext.exteriorPartsOnly && (ctxNext.projectType === 'exterior' || ctxNext.projectType === 'both') && (ctxNext.exteriorTrim === 'yes' || ctxNext.soffitsEaves === 'yes')) {
    ctxNext.exteriorTrim = 'yes';
    ctxNext.soffitsEaves = 'yes';
  }

  // Surfaces added at the estimator's suggestion stay in, even though the transcript also says "just walls".
  for (const key of ctxNext.addedSurfaces ?? []) {
    if (key === 'ceilings') ctxNext.interiorCeilings = 'yes';
    else if (key === 'trim') {
      ctxNext.interiorTrim = 'yes';
      ctxNext.trimScopeAddressed = true;
    } else if (key === 'doors') ctxNext.interiorDoors = 'some';
  }

  // Photo-request triggers — a bare keyword match, run independently of
  // whichever extraction path (LLM or regex) handled the rest of this
  // message, and deduplicated against requests already raised so the same
  // trigger doesn't fire twice in one conversation.
  const newPhotoTriggers = extractPhotoTriggers(trimmed).filter(
    (t) => !state.ctx.photoRequests.some((r) => r.id === t.key),
  );
  if (newPhotoTriggers.length > 0) {
    ctxNext.photoRequests = [
      ...ctxNext.photoRequests,
      ...newPhotoTriggers.map((t) => ({ id: t.key, label: t.label, fulfilled: false })),
    ];
  }
  // Embedded in the bot's reply text as `[[photo:key|label]]` — ChatPanel
  // renders these as clickable "Provide a picture of ___" links, positioned
  // (by insertion order below) right after the acknowledgment of what the
  // customer just said and before the next question, per spec.
  const photoLinkMarker = newPhotoTriggers.map((t) => `[[photo:${t.key}|${t.label}]]`).join(' ');

  // a fact that now differs from what was said before is held as two versions and asked about, not quietly overwritten
  holdConflicts(state.ctx, ctxNext, trimmed, state.lastBotTopic?.id);
  // the same fact said twice by different readers ("closets included, the closets", "24-unit complex, 24 units") is said once
  {
    const words = (a: string) => new Set(a.toLowerCase().replace(/[^a-z0-9\s-]/g, ' ').replace(/-/g, ' ').split(/\s+/).filter((w) => w && !/^(?:the|a|an|of|included|interior|exterior|painted|being|to|too)$/.test(w)).map((w) => w.replace(/s$/, '')));
    const sets = acknowledgements.map(words);
    const keep = acknowledgements.filter((_, i) => !sets.some((o, j) => j !== i && sets[i].size > 0 && [...sets[i]].every((w) => o.has(w)) && (o.size > sets[i].size || j < i)));
    acknowledgements.splice(0, acknowledgements.length, ...keep);
  }
  const userMsg: ChatMessage = {
    role: 'user',
    text: trimmed,
    timestamp: Date.now(),
    ackChips: acknowledgements.length > 0 ? acknowledgements : undefined,
  };

  let s: ChatState = {
    ...state,
    friction: frictionLog,
    ctx: ctxNext,
    history: [...state.history, userMsg],
    transcript: newTranscript,
  };

  // A dismissive answer ("doesn't matter, just want it done", "whatever") to a question that is still open: don't ask it again and don't
  // guess low. Take the highest-priced answer to that question, say so, and move on. Anything useful in the same message was already read.
  if (hasIntent(intent, 'dismissive') && s.lastBotTopic && !s.lastBotTopic.alreadyAnswered(ctxNext)) {
    const topic = s.lastBotTopic;
    const assumption = highestPriceAssumption(topic.id, ctxNext);
    if (assumption?.reask && (assumption.askUntilClear || !s.retriedIds.includes(topic.id))) {
      // something that can't be assumed (a ZIP code): say why it's needed, once, and ask again in the same breath
      const again = topic.ask(ctxNext);
      return {
        state: {
          ...s,
          retriedIds: [...s.retriedIds, topic.id],
          history: [...s.history, botMessage(`${assumption.say} ${again.charAt(0).toUpperCase()}${again.slice(1)}`)],
        },
        done: null,
      };
    }
    if (!assumption?.reask) {
      s = {
        ...s,
        ctx: { ...ctxNext, ...(assumption?.patch ?? {}) },
        askedIds: s.askedIds.includes(topic.id) ? s.askedIds : [...s.askedIds, topic.id],
        retriedIds: s.retriedIds.includes(topic.id) ? s.retriedIds : [...s.retriedIds, topic.id],
        history: [...s.history, botMessage(assumption?.say ?? "No problem, I'll go with the higher-priced option so the price won't come in short, and keep moving.")],
      };
      return await advanceAfterUncertainty(s, customerId);
    }
  }

  // 2. Ready-to-finish — jump to finalize if we have enough. Checked BEFORE
  // the softer meta-chatter checks below (step 3): terse phrases like "run
  // it" have occasionally also been tagged with something like "deflection"
  // or "ask_clarification" by the model, and since those are checked first
  // they'd otherwise win and produce a reply that has nothing to do with
  // the user clearly signaling they're ready to see a price.
  // The price is only run when the customer clearly asks for it ("run it", "give me the price", "that's all") or after the
  // wrap-up question. A reply that merely sounds finished to the language model ("ready to go" about the walls) isn't a request.
  const explicitRunIt = /\b(run it|run the numbers?|price it(?: out)?|give me (?:the|a) (?:price|number)|show me (?:the )?(?:price|number)|get (?:me )?(?:the )?price|go ahead|that'?s (?:all|it|everything)|i'?m done|nothing else|finish it)\b/i.test(trimmed);
  // "Run it" only works once the standard questions are done and the wrap-up prompt ("anything else to add? ... say 'run it'") has been reached.
  const wantsFinish = hasIntent(intent, 'ready_to_finish') && s.wrapupAsked;
  if (wantsFinish) {
    // Even on an explicit "run it", the standard questions come first (ZIP, timing, occupancy, rental or home) unless the wrap-up was reached.
    const essentialsKnown =
      !!ctxNext.zipCode &&
      !!(ctxNext.timeline || ctxNext.startDate || ctxNext.endDate || ctxNext.datesFlexible) &&
      (ctxNext.projectType === 'exterior' || !!ctxNext.occupancy || isStandaloneOnlyJob(ctxNext)) &&
      (!!ctxNext.propertyType || isStandaloneOnlyJob(ctxNext));
    if (readyToQuote(ctxNext) && (s.wrapupAsked || essentialsKnown)) {
      if (!s.photosAsked) return photosStep(s, ctxNext, acknowledgements);
      return await finalizeTurn(s, customerId);
    }
    {
    // Not ready — acknowledge, then fall through to actually ASK the missing
    // topic below instead of just describing it. Without this, a user who
    // keeps saying "run it"/"that's all" would see this same static line
    // forever instead of being walked to the answer.
    const missing = whatsMissing(ctxNext);
    s = {
      ...s,
      history: [
        ...s.history,
        botMessage(`Before I run the numbers I need one more thing: ${missing}`),
      ],
    };
    }
  } else {
    // (on the very first message "nothing else" just describes the job, it is not a request for the price)
    if (explicitRunIt && !s.wrapupAsked && state.askedIds.length > 0) {
      s = { ...s, history: [...s.history, botMessage("I'll run the numbers as soon as I've asked a few more quick questions.")] };
    }
    // 3. Handle meta questions / clarifications before advancing topics
    const metaReply = faqAnswer(trimmed, s.ctx) ?? metaAnswer(intent.intents, s.lastBotTopic, s, Object.keys(patch).length > 0);
    if (metaReply) {
      s = { ...s, history: [...s.history, botMessage(metaReply)] };
      // After answering a meta question, re-ask the topic we were on (if any)
      // so the user can continue where they left off.
      // (a reply that already ends in its own question is the question: adding the pending one after it made two in a row)
      if (s.lastBotTopic && !metaReply.trim().endsWith('?')) {
        const refocus =
          "Anyway — " + s.lastBotTopic.ask(s.ctx).charAt(0).toLowerCase() +
          s.lastBotTopic.ask(s.ctx).slice(1);
        s = { ...s, history: [...s.history, botMessage(refocus)] };
      }
      return { state: s, done: null };
    }

    // 4. Frustration / greeting / restart
    //
    // Skip the generic "sorry about that" when already_answered is ALSO
    // present — that more specific handler (below) gives its own, more
    // useful reply (either finds the answer or honestly says it can't),
    // and showing both back-to-back as two separate bot bubbles for the
    // same message just reads as a stutter.
    if (hasIntent(intent, 'frustration') && !hasIntent(intent, 'already_answered')) {
      // Acknowledge, but do NOT dead-end here — nothing was actually reset,
      // so falling through to the normal topic-advance logic below keeps the
      // conversation moving instead of risking a repeated "sorry" loop if the
      // next message also reads as frustrated.
      // Say sorry once, not after every complaint: repeating it each turn reads as a canned loop. When it was just said, the correction in the
      // message is applied silently and the conversation moves on.
      const recentBot = s.history.filter((m) => m.role === 'bot').slice(-4);
      if (!recentBot.some((m) => /^Sorry about that/.test(m.text))) s = { ...s, history: [...s.history, botMessage(metaBank.frustration())] };
    } else if (hasIntent(intent, 'greeting') && s.askedIds.length === 0 && Object.keys(patch).length === 0) {
      // Only treat this as a bare "hi" with nothing else in it. A message like
      // "hi, I need a 3 bedroom house painted" also gets tagged with the
      // greeting intent (it does start with "hi"), but it has real job details
      // that must not be thrown away in favor of a canned "what do you need
      // painted?" — that reads as the bot completely ignoring what was just said.
      s = { ...s, history: [...s.history, botMessage(metaBank.greeting())] };
      return { state: s, done: null };
    }
    if (hasIntent(intent, 'restart')) {
      return { state: makeInitialState(), done: null };
    }
  }

  // 5. Handle negation / confirmation in the context of the last topic
  //
  // Only treat "negation" as answering the LAST topic's yes/no question when
  // the message isn't also correcting something more fundamental. A message
  // like "not inside, outside" reads as negation (it does negate something)
  // but is actually correcting projectType/propertyType/scope, not answering
  // whatever the last topic asked — firing the canned "okay, just walls
  // then" reply for that would be a non-sequitur that has nothing to do with
  // what was actually said.
  const isMajorCorrection =
    patch.projectType !== undefined ||
    patch.propertyType !== undefined ||
    patch.interiorScope !== undefined;
  if (hasIntent(intent, 'negation') && s.lastBotTopic && !isMajorCorrection) {
    const reply = metaBank.negation_after_topic(s.lastBotTopic.id);
    // a bare "Got it." after every "no" reads as a stutter: skip it when one of the last bot messages already said it
    const stutter = reply === 'Got it.' && s.history.filter((m) => m.role === 'bot').slice(-3).some((m) => /^Got it\b/.test(m.text));
    if (!stutter) s = { ...s, history: [...s.history, botMessage(reply)] };
    // Fall through to topic advance
  }
  // "I already told you" — the user is pointing at a specific repeated
  // question, not just venting, so look back through the FULL transcript
  // (every message they've sent this whole conversation, not just this
  // one) with the same extractors, told which topic is currently pending
  // so context-only signals (a bare "600" for size, etc.) can resolve too.
  // If that turns up the answer, apply it and move on for real instead of
  // just apologizing and re-asking the same question. If it genuinely
  // isn't anywhere in the transcript, say so honestly and move on with a
  // stated default rather than repeating the loop.
  if (hasIntent(intent, 'already_answered') && s.lastBotTopic) {
    const topic = s.lastBotTopic;
    // The notes first: if what the question asks for is already on record, the bot should not have asked. Say so and move on, without asking again.
    if (topic.alreadyAnswered(s.ctx)) {
      const recapNow = recapSentence(recentRecognized(s.history));
      s = {
        ...s,
        history: [...s.history, botMessage(`You're right, sorry about that, I already have it. ${recapNow}`.replace(/\s{2,}/g, ' ').trim())],
      };
      if (!s.askedIds.includes(topic.id)) s = { ...s, askedIds: [...s.askedIds, topic.id] };
      if (!s.retriedIds.includes(topic.id)) s = { ...s, retriedIds: [...s.retriedIds, topic.id] };
      return await advanceAfterUncertainty(s, customerId);
    }
    const rescanBase = extractAll(s.transcript, s.ctx, topic.id);
    const rescanDetails = extractDetails(s.transcript, s.ctx, null);
    const rescan = { patch: { ...rescanBase.patch, ...rescanDetails.patch }, acknowledgements: [...rescanBase.acknowledgements, ...rescanDetails.acks] };
    const rescannedCtx = { ...s.ctx, ...rescan.patch };
    const resolved = Object.keys(rescan.patch).length > 0 && topic.alreadyAnswered(rescannedCtx);
    if (resolved) {
      s = {
        ...s,
        ctx: rescannedCtx,
        history: [
          ...s.history,
          botMessage(`You're right, sorry about that — found it: ${rescan.acknowledgements.join(', ') || 'got it'}.`),
        ],
      };
    } else {
      const fallback = metaBank.uncertainty(topic.id, s.ctx);
      s = {
        ...s,
        ctx: { ...s.ctx, ...statedUncertaintyDefault(topic.id) },
        history: [
          ...s.history,
          botMessage(`I'm sorry — I don't actually see that anywhere in what you've sent so far. ${fallback}`),
        ],
      };
    }
    if (!s.askedIds.includes(topic.id)) s = { ...s, askedIds: [...s.askedIds, topic.id] };
    if (!s.retriedIds.includes(topic.id)) s = { ...s, retriedIds: [...s.retriedIds, topic.id] };
    return await advanceAfterUncertainty(s, customerId);
  }
  if (hasIntent(intent, 'express_uncertainty')) {
    const reply = metaBank.uncertainty(s.lastBotTopic?.id ?? null, s.ctx);
    s = {
      ...s,
      ctx: { ...s.ctx, ...statedUncertaintyDefault(s.lastBotTopic?.id ?? null) },
      history: [...s.history, botMessage(reply)],
    };
    // Mark the topic as "answered by uncertainty" so we don't re-ask — and
    // also mark it as already retried, since the metaBank.uncertainty()
    // reply already told the user we're moving on with an assumption (e.g.
    // "no worries — I'll assume X"). Without also touching retriedIds, that
    // promise was broken: pickRetryTopic would still circle back to this
    // same topic later with a jarring "I don't think I got this one" once
    // other topics ran out, even though the user was told it was settled.
    if (s.lastBotTopic && !s.askedIds.includes(s.lastBotTopic.id)) {
      s = { ...s, askedIds: [...s.askedIds, s.lastBotTopic.id] };
    }
    if (s.lastBotTopic && !s.retriedIds.includes(s.lastBotTopic.id)) {
      s = { ...s, retriedIds: [...s.retriedIds, s.lastBotTopic.id] };
    }
    return await advanceAfterUncertainty(s, customerId);
  }

  // A partial scope answer ("no trim") leaves the ceilings and doors open: ask about those now, once, instead of assuming.
  if (
    s.lastBotTopic?.id === 'surfaces' &&
    !s.lastBotTopic.alreadyAnswered(ctxNext) &&
    !(s.clarifiedIds ?? []).includes('surfaces') &&
    (ctxNext.interiorTrim === 'no' || ctxNext.interiorCeilings === 'no' || ctxNext.interiorDoors === 'none')
  ) {
    s = {
      ...s,
      clarifiedIds: [...(s.clarifiedIds ?? []), 'surfaces'],
      history: [...s.history, botMessage(s.lastBotTopic.ask(ctxNext))],
    };
    return { state: s, done: null };
  }

  // A reply that matched nothing and doesn't answer the question: ask what they meant (once per topic) with what we
  // understood so far, instead of assuming something or skipping ahead.
  {
    const topic = s.lastBotTopic;
    const clarified = s.clarifiedIds ?? [];
    const ignoredKeys = new Set(['answeredQuestions', 'responseStyle', 'responseLengths', 'photoRequests']);
    const changed = (Object.keys(ctxNext) as Array<keyof EstimatorContext>).some(
      (k) => !ignoredKeys.has(k) && JSON.stringify(ctxNext[k]) !== JSON.stringify(state.ctx[k]),
    );
    const plainReply = /^(yes|yeah|yep|yup|no|nope|nah|ok|okay|sure|fine|maybe|idk|not sure|skip)\b[.!]?$/i.test(trimmed);
    if (
      topic &&
      !topic.alreadyAnswered(ctxNext) &&
      !changed &&
      !clarified.includes(topic.id) &&
      !(ctxNext.itemsOnly && saysItemsOnly(trimmed)) && // "furniture only" repeats the scope, it is not a wrong answer to the pending question
      !s.wrapupAsked &&
      !/\b(run it|price it|go ahead|that'?s (?:all|it)|done)\b/i.test(trimmed) &&
      !trimmed.endsWith('?') &&
      !plainReply &&
      trimmed.split(/\s+/).length >= 2 &&
      !hasIntent(intent, 'ready_to_finish') &&
      !hasIntent(intent, 'express_uncertainty') &&
      !hasIntent(intent, 'negation') &&
      !hasIntent(intent, 'ask_clarification') &&
      !hasIntent(intent, 'ask_example') &&
      !hasIntent(intent, 'greeting')
    ) {
      const q = topic.ask(ctxNext);
      s = {
        ...s,
        clarifiedIds: [...clarified, topic.id],
        history: [
          ...s.history,
          botMessage(
            `${['Sorry, I didn\'t quite catch that one.', 'I want to be sure I get this right.', 'Just checking, I may have missed it.'][s.history.length % 3]} ${q} ${topic.example(ctxNext)}`.replace(/\s{2,}/g, ' '),
          ),
        ],
      };
      return { state: s, done: null };
    }
  }

  // 6. If we're ready to quote and we already asked the wrap-up, finalize, unless what was just said (a deck, a fence, a shed that came up
  // at the very end) opened questions of its own: those are asked first, so a late mention is never priced off a guess.
  const openedNewQuestions = s.wrapupAsked && !!(pickNextTopic(ctxNext, s.askedIds) ?? pickRetryTopic(ctxNext, s.askedIds, s.retriedIds)) && !hasIntent(intent, 'ready_to_finish') && !explicitRunIt;
  if (s.wrapupAsked && readyToQuote(ctxNext) && !openedNewQuestions) {
    if (!s.photosAsked) return photosStep(s, ctxNext, acknowledgements);
    return await finalizeTurn(s, customerId);
  }

  // 7. Pick the next topic; if none, try circling back to anything asked but
  // never satisfactorily answered; if that's also exhausted, invite wrap-up
  // then finalize.
  // Inside or outside is what everything else hangs on: when a reply gave other facts but not this one, it is asked again right away (once),
  // not skipped to the next question.
  if ((ctxNext.conflicts?.length ?? 0) > 0 && s.askedIds.includes('resolve_conflict')) s = { ...s, askedIds: s.askedIds.filter((id) => id !== 'resolve_conflict') };
  const reaskCore = state.lastBotTopic && state.lastBotTopic.id === 'project_type' && !state.lastBotTopic.alreadyAnswered(ctxNext) && s.retriedIds.filter((id) => id === 'project_type').length < 3 ? state.lastBotTopic : null;
  if (reaskCore) s = { ...s, retriedIds: [...s.retriedIds, 'project_type'] };
  // Before anything is asked, everything the customer has said is checked for the answer: a question whose answer was already given (dropped into a
  // reply to something else, readable only now) is skipped, not asked and not circled back to later (see transcriptCheck.ts).
  const skipIfKnown = (pick: () => Topic | null, record: (t: Topic) => void): Topic | null => {
    let t = pick();
    for (let guard = 0; t && guard < 60; guard++) {
      const found = answeredEarlier(t, ctxNext, newTranscript);
      if (!found) return t;
      Object.assign(ctxNext, found);
      record(t);
      t = pick();
    }
    return t;
  };
  // "a mix" and then no breakdown a second time: assume a typical count (a closet per bedroom plus a hall/coat closet) and say so, so it can be corrected
  if (state.lastBotTopic?.id === 'closet_count' && ctxNext.closetMix && ctxNext.closetCount == null && s.retriedIds.includes('closet_count')) {
    const guess = Math.max(2, (ctxNext.bedroomCount ?? 2) + 1);
    Object.assign(ctxNext, { closetCount: guess, closetKinds: { reach: guess } });
    acknowledgements.push(`I'll assume about ${guess} closets (tell me if that's off)`);
  }
  const reaskClosets = state.lastBotTopic?.id === 'closet_count' && ctxNext.closetMix && ctxNext.closetCount == null && !s.retriedIds.includes('closet_count') ? state.lastBotTopic : null;
  if (reaskClosets) s = { ...s, retriedIds: [...s.retriedIds, 'closet_count'] };
  const next = reaskCore ?? reaskClosets ?? skipIfKnown(() => pickNextTopic(ctxNext, s.askedIds), (t) => { s = { ...s, askedIds: [...s.askedIds, t.id] }; });
  if (!next) {
    const retry = skipIfKnown(() => pickRetryTopic(ctxNext, s.askedIds, s.retriedIds), (t) => { s = { ...s, retriedIds: [...s.retriedIds, t.id] }; });
    if (retry) {
      const question = retry.ask(ctxNext);
      const retryPrompt =
        (acknowledgements.length > 0 ? `${ACK_LEAD_INS[s.askedIds.length % ACK_LEAD_INS.length]} ${acknowledgements.join(', ')}. ` : '') +
        (photoLinkMarker ? `${photoLinkMarker} ` : '') +
        // when half of a two-part question was answered, just ask for the missing half instead of claiming it wasn't understood
        (retry.id === 'timeline_and_access' && (ctxNext.occupancy || ctxNext.timeline || ctxNext.startDate || ctxNext.datesFlexible)
          ? `One more thing — ${question.charAt(0).toLowerCase()}${question.slice(1)}`
          : `Circling back — I don't think I got this one: ${question.charAt(0).toLowerCase()}${question.slice(1)} ${retry.example(ctxNext)}`);
      s = {
        ...s,
        retriedIds: [...s.retriedIds, retry.id],
        lastBotTopic: retry,
        history: [...s.history, botMessage(retryPrompt)],
      };
      return { state: s, done: null };
    }
    if (!s.wrapupAsked && !s.checkFollowUp) return notesStep(s, ctxNext, acknowledgements);
    // The notes were asked; the last step is the photos, then the number.
    if (!s.photosAsked) return photosStep(s, ctxNext, acknowledgements);
    // Everything was asked and there's nothing new: finalize.
    return await finalizeTurn(s, customerId);
  }

  // 8. Ask the next topic — lead with a brief acknowledgment of what was
  //    just said so the reply doesn't read as a non-sequitur when the user
  //    volunteers detail beyond what the last question asked for.
  const ackLeadIn = fullScopeAnswer
    ? 'Got it, so the walls, ceilings, trim and doors, correct? '
    : acknowledgements.length > 0
    ? `${ACK_LEAD_INS[s.askedIds.length % ACK_LEAD_INS.length]} ${acknowledgements.join(', ')}. `
    : '';
  // Moving from the inside of a job to the outside (or the other way) is said out loud, especially across several buildings
  const EXTERIOR_IDS = new Set(['siding', 'stories', 'overhang_size', 'fence_size', 'fence_height', 'deck_size', 'balcony_count', 'ext_mu_access']);
  const isExteriorId = (id: string | undefined) => !!id && (id.startsWith('ext_') || EXTERIOR_IDS.has(id));
  const crossingToOutside = ctxNext.projectType === 'both' && isExteriorId(next.id) && !isExteriorId(state.lastBotTopic?.id) && !(ctxNext.extAnswered ?? []).includes('seg_exterior');
  const segue = crossingToOutside
    ? ((ctxNext.buildingCount ?? 1) > 1 || ctxNext.propertyType === 'multi_unit' ? "That covers the inside of the units. Now the outside of the building: " : "That covers the inside. Now the outside: ")
    : '';
  if (crossingToOutside) ctxNext.extAnswered = [...new Set([...(ctxNext.extAnswered ?? []), 'seg_exterior'])];
  const prompt = ackLeadIn + (touchUpNotice ? `${touchUpNotice} ` : '') + segue + (photoLinkMarker ? `${photoLinkMarker} ` : '') + next.ask(ctxNext);
  s = {
    ...s,
    askedIds: [...s.askedIds, next.id],
    lastBotTopic: next,
    history: [...s.history, botMessage(prompt)],
  };
  return { state: s, done: null };
}

// ===== Sub-routines =====

/**
 * metaBank.uncertainty() SAYS a specific default out loud (e.g. "most folks
 * go with walls only, so I'll default to that" for 'surfaces') but that was
 * previously just spoken reassurance — nothing actually changed the
 * context, so interiorCeilings/Trim/Doors stayed at their normal
 * defaults (which mean "everything", not "walls only"). That mismatch
 * meant the bot could tell a customer it was defaulting to walls-only and
 * then, moments later, still ask a trim-scope follow-up that only makes
 * sense if trim were actually in scope. This makes the stated assumption
 * real so what gets priced matches what the customer was told.
 */
function statedUncertaintyDefault(topicId: string | null): Partial<EstimatorContext> {
  if (topicId === 'surfaces') {
    return { interiorCeilings: 'no', interiorTrim: 'no', interiorDoors: 'none', surfacesAddressed: true };
  }
  return {};
}

function metaAnswer(
  intents: Intent[],
  lastTopic: Topic | null,
  state: ChatState,
  hasSubstantiveInfo: boolean,
): string | null {
  if (intents.includes('meta_cost')) return metaBank.cost();
  if (intents.includes('meta_how_it_works')) return metaBank.how_it_works();
  if (intents.includes('meta_bot_check')) return metaBank.bot_check();
  if (intents.includes('meta_real_person')) return metaBank.real_person();
  if (intents.includes('meta_time')) return metaBank.time();
  if (intents.includes('meta_privacy')) return metaBank.privacy();
  if (intents.includes('painter_question')) return metaBank.painter_question();
  if (intents.includes('booking_question')) return metaBank.booking_question();
  if (intents.includes('color_question')) return metaBank.color_question();
  if (intents.includes('recommend_question')) return metaBank.recommend_question();
  // With a question already on the table, the pointer back to it is added by the caller: this line must not ask one of its own
  // (it used to end in "What do you need painted?", so an off-topic remark got two questions in a row).
  if (intents.includes('off_topic')) return state.lastBotTopic ? metaBank.off_topic_brief() : metaBank.off_topic();

  // A message that actually extracted real job facts (e.g. "4000 square
  // feet") is not a confused user asking for clarification or an example,
  // even if the classifier also tagged it that way — skip these two so the
  // reply doesn't ignore the info just given in favor of a tangential
  // "here's what that means" explainer.
  if (!hasSubstantiveInfo) {
    if (intents.includes('ask_clarification')) {
      if (lastTopic) return lastTopic.clarify(state.ctx);
      return "What would you like me to clarify? Say more and I'll help.";
    }
    if (intents.includes('ask_example')) {
      if (lastTopic) return lastTopic.example(state.ctx);
      return "Tell me what part you'd like an example of and I'll walk through it.";
    }
  }

  if (intents.includes('deflection')) {
    if (/email/.test(state.history[state.history.length - 1]?.text ?? '')) {
      return metaBank.deflection_email();
    }
    return metaBank.deflection_ballpark();
  }

  return null;
}

async function advanceAfterUncertainty(state: ChatState, customerId?: string): Promise<TurnResult> {
  const next = pickNextTopic(state.ctx, state.askedIds);
  if (!next) {
    // If nothing left, go to wrap-up/finalize path
    if (readyToQuote(state.ctx)) {
      return await finalizeTurn(state, customerId);
    }
    return { state, done: null };
  }
  const prompt = next.ask(state.ctx);
  return {
    state: {
      ...state,
      askedIds: [...state.askedIds, next.id],
      lastBotTopic: next,
      history: [...state.history, botMessage(prompt)],
    },
    done: null,
  };
}

/** What switching each excluded surface off means on the context. */
export function enforceExclusions(ctx: EstimatorContext): Partial<EstimatorContext> {
  const ex = ctx.excludedSurfaces ?? [];
  const p: Partial<EstimatorContext> = {};
  if (ex.length === 0) return p;
  if (ex.includes('walls') && ctx.interiorWalls !== 'no') p.interiorWalls = 'no';
  if (ex.includes('ceilings') && ctx.interiorCeilings !== 'no') p.interiorCeilings = 'no';
  if (ex.includes('trim') && ctx.interiorTrim !== 'no') p.interiorTrim = 'no';
  if (ex.includes('doors') && ctx.interiorDoors !== 'none') { p.interiorDoors = 'none'; p.doorsIncluded = false; }
  if (ex.includes('closets') && ctx.closets !== 'none') p.closets = 'none';
  if (ex.includes('cabinets') && ctx.cabinets !== 'none') p.cabinets = 'none';
  return p;
}

function readyToQuote(ctx: EstimatorContext): boolean {
  // Must have a project type
  if (!ctx.projectType) return false;
  // Must have location (we allow finalization without ZIP but flag it low-confidence)
  // For interior-only need rooms or sqft
  if (ctx.projectType === 'interior' || ctx.projectType === 'both') {
    const haveScope =
      ctx.squareFeet ||
      ctx.selectedRooms.length > 0 ||
      ctx.bedroomCount ||
      ctx.interiorScope === 'whole_house';
    if (!haveScope) return false;
  }
  if (ctx.projectType === 'exterior' || ctx.projectType === 'both') {
    if (!ctx.sidingType && ctx.exteriorBody !== 'no') return false;
  }
  return true;
}

function whatsMissing(ctx: EstimatorContext): string {
  if (!ctx.projectType) return "are we painting the inside, outside, or both?";
  if ((ctx.projectType === 'interior' || ctx.projectType === 'both') &&
    !ctx.squareFeet && ctx.selectedRooms.length === 0 && !ctx.bedroomCount &&
    ctx.interiorScope !== 'whole_house') {
    return "which rooms or roughly how big?";
  }
  if ((ctx.projectType === 'exterior' || ctx.projectType === 'both') && !ctx.sidingType && ctx.exteriorBody !== 'no') {
    return "what's the exterior siding made of?";
  }
  return "just the ZIP code.";
}

/** Registered customers can carry a loyalty discount into their next
 * estimate; guests (no customerId) never get one. Failure here (RPC down,
 * network hiccup) must never block the estimate itself — worst case the
 * customer just doesn't see a discount they're entitled to this one time. */
async function fetchLoyaltyDiscountPercent(customerId: string): Promise<number> {
  try {
    const { data, error } = await supabase.rpc('sync_loyalty_decay', { p_customer_id: customerId });
    if (error || !data || !data[0]) return 0;
    return data[0].discount_percent ?? 0;
  } catch {
    return 0;
  }
}

/**
 * The review stopped the price, but the conversation stays: what the customer already told the estimator is kept, any message that was
 * abuse is set aside (shown, but never priced from or sent on), and the bot says what happened. No price is made and nothing goes to anyone.
 */
function keepAfterReview(state: ChatState, reason: ReviewResult['reason'], setAsideTexts: string[]): TurnResult {
  const aside = new Set(setAsideTexts);
  const history = state.history.map((m) => (m.role === 'user' && aside.has(m.text) ? { ...m, setAside: true } : m));
  return { state: { ...state, history: [...history, { role: 'bot', text: keepMessage(reason, aside.size > 0), timestamp: Date.now() }], finalEstimate: null }, done: null };
}

/** Nothing recorded is kept and nothing earlier is priced or sent on; the chat stays on screen. */
function startOver(state: ChatState): TurnResult {
  const fresh = makeInitialState();
  return {
    state: {
      ...fresh,
      ctx: { ...fresh.ctx, preferredPainterId: state.ctx.preferredPainterId },
      history: [
        ...state.history.map((m) => (m.role === 'user' ? { ...m, setAside: true } : m)),
        botMessage("Hmm… too much of that doesn't match up for me to give a fair price, so let's start over. What do you need painted?"),
      ],
    },
    done: null,
  };
}

let pricingListener: (() => void) | null = null;

/** The chat window is told when the price is being worked out, so it can show that (the review and check take a few seconds). */
export function setPricingListener(listener: (() => void) | null): void {
  pricingListener = listener;
}

/** Applies the answer to the mismatch question on screen, then asks the next one or makes the price. Null: not an answer to it. */
async function answerCheck(state: ChatState, text: string, customerId?: string): Promise<TurnResult | null> {
  const { items, opened: openedEarlier, reasked } = state.pendingChecks!;
  const [item, ...rest] = items;
  const userMsg: ChatMessage = { role: 'user', text, timestamp: Date.now() };
  const skipAll = /^\s*(?:run it|just (?:run|price) it|give me (?:the|a) price|skip)\b/i.test(text);
  const answer = skipAll ? 'keep' : readCheckAnswer(item, text);
  if (answer === null) {
    if (reasked) return null;
    const again = `Sorry, I didn't catch that. ${questionFor(state.ctx, item)} ${exampleFor(item)}`;
    return { state: { ...state, pendingChecks: { items, opened: openedEarlier, reasked: true }, history: [...state.history, userMsg, botMessage(again)] }, done: null };
  }
  const change = answer === 'keep' ? null : changeFor(state.ctx, item.field, answer.value);
  const ctx: EstimatorContext = change ? { ...state.ctx, ...change } : state.ctx;
  if (change?.zipCode) ctx.zipCity = await lookupZipCity(change.zipCode);
  // only an answer that ADDS work (closets, a fence, a room) can open questions; taking something out or fixing a figure never does
  const adds = !!change && (item.field === 'addedWork' || answer !== 'keep' && answer.value === 'yes');
  const wasOpen = adds ? pendingTopicIds(state.ctx) : [];
  const nowOpened = [...openedEarlier, ...(adds ? pendingTopicIds(ctx).filter((id) => !wasOpen.includes(id)) : [])];
  const next: ChatState = { ...state, ctx, transcript: `${state.transcript}\n${text}`.trim(), history: [...state.history, userMsg], pendingChecks: undefined };
  // work that can't be priced from here is never left looking as if it were in the price
  if (change && item.field === 'addedWork' && Object.keys(change).join() === 'additionalDetails') {
    next.history = [...next.history, botMessage(`I can't price "${item.value}" automatically, so it isn't in this price. I've noted it for your painter.`)];
  }
  const left = skipAll ? [] : usableMismatches(ctx, rest);
  if (left.length > 0) {
    return { state: { ...next, pendingChecks: { items: left, opened: nowOpened }, history: [...next.history, botMessage(questionFor(ctx, left[0]))] }, done: null };
  }
  // Something that came up needs questions of its own (closets, a fence, cabinets...): run that line of questioning, then price.
  // Only the questions those answers opened are asked; everything else stays settled.
  const open = pendingTopicIds(ctx);
  const opened = open.filter((id) => nowOpened.includes(id));
  const settled = open.filter((id) => !opened.includes(id));
  if (opened.length > 0) {
    const askedIds = [...new Set([...next.askedIds.filter((id) => !opened.includes(id)), ...settled])];
    const retriedIds = [...new Set([...next.retriedIds.filter((id) => !opened.includes(id)), ...settled])];
    const topic = pickNextTopic(ctx, askedIds)!;
    return {
      state: {
        ...next, wrapupAsked: false, checkFollowUp: true, askedIds: [...askedIds, topic.id], retriedIds, lastBotTopic: topic,
        history: [...next.history, botMessage(`Got it. A bit more about that: ${topic.ask(ctx)}`)],
      },
      done: null,
    };
  }
  return finalizeTurn({ ...next, checkFollowUp: true }, customerId);
}

/** Every question still open for these details, in the order they would be asked. */
function pendingTopicIds(ctx: EstimatorContext): string[] {
  const ids: string[] = [];
  for (let topic = pickNextTopic(ctx, ids); topic; topic = pickNextTopic(ctx, ids)) ids.push(topic.id);
  return ids;
}

async function finalizeTurn(state: ChatState, customerId?: string): Promise<TurnResult> {
  // Review the whole conversation before any price goes out: profanity, "I don't need anything painted", answers that make no
  // sense, or nothing that adds up to a job all stop here with a "can we try that again?".
  const allUserTurns = state.history.filter((m) => m.role === 'user' && !m.setAside);
  // a message that is abuse on its own is set aside (not priced from, not sent to painters); the rest of the conversation is kept
  const abusive = allUserTurns.filter((m) => isFlaggedMessage(m.text));
  if (abusive.length > 0) return keepAfterReview(state, 'abusive', abusive.map((m) => m.text));
  const userTurns = allUserTurns;
  let verdict = reviewLocally(userTurns.map((m) => ({ text: m.text, recognized: !!(m.ackChips && m.ackChips.length > 0) })));
  let aiApproved = false;
  // sizes no real job has stop here, whether or not the AI review can be reached
  const tooBig = implausible(state.ctx);
  if (tooBig) {
    const text = `I have ${tooBig}, which is more than I can price online. If that came out wrong, tell me the right figure.`;
    return { state: { ...state, history: [...state.history, botMessage(text)], finalEstimate: null }, done: null };
  }
  const recorded = recordedDetails(state.ctx);
  // (checked once: after the mismatch questions and whatever they opened, the price goes out without a second round)
  const needsCheck = !state.checkFollowUp && state.checkedDetails !== JSON.stringify(recorded);
  if (state.checkFollowUp) state = { ...state, checkFollowUp: false, wrapupAsked: true, checkedDetails: JSON.stringify(recorded) };
  let mismatches: Mismatch[] = [];
  if (verdict.ok) {
    pricingListener?.();
    const check = needsCheck ? { transcript: state.history.filter((m) => !m.setAside).slice(-60).map((m) => ({ role: m.role, text: scrub(m.text) })), recorded } : undefined;
    const ai = await reviewWithAI(userTurns.map((m) => m.text), check);
    mismatches = check && ai?.ok ? usableMismatches(state.ctx, ai.mismatches ?? []) : [];
    if (ai && !ai.ok) verdict = ai;
    aiApproved = !!ai?.ok;
  }
  // (a customer who described a real job and then answered a long run of questions with "none", "no" and "doesn't matter" is not "dismissive":
  // those were the right answers to questions that did not apply; only abuse stops a job that was clearly described)
  const c0 = state.ctx;
  const clearJob = !!((c0.projectType || c0.selectedRooms.length > 0) && (c0.selectedRooms.length > 0 || c0.squareFeet || c0.bedroomCount || c0.furnitureItems.length > 0 || c0.doorCount || c0.interiorScope === 'whole_house' || c0.exteriorBody === 'yes' || c0.fence === 'yes' || c0.deck === 'yes' || c0.cabinets !== 'none' || c0.stairways === 'yes'));
  if (!verdict.ok && clearJob && (verdict.reason === 'dismissive' || verdict.reason === 'nonsense' || verdict.reason === 'no_project')) verdict = { ok: true };
  if (!verdict.ok) return keepAfterReview(state, verdict.reason, []);
  // too much doesn't add up to fix one question at a time: no price, and the estimator starts over
  if (mismatches.length > MAX_MISMATCHES) return startOver(state);
  // something recorded doesn't match what was said: ask about just that, before any price
  if (mismatches.length > 0) {
    const ask = `Before I price it, I want to check ${mismatches.length === 1 ? 'one thing' : 'a few things'}. ${questionFor(state.ctx, mismatches[0])}`;
    return { state: { ...state, lastBotTopic: null, pendingChecks: { items: mismatches, opened: [] }, history: [...state.history, botMessage(ask)] }, done: null };
  }

  const loyaltyDiscountPercent = customerId ? await fetchLoyaltyDiscountPercent(customerId) : 0;
  const result = finalize(state.ctx, state.transcript, loyaltyDiscountPercent);
  // After the price is made: the estimator looks back over the conversation for what went wrong (no waiting, never fails the quote)
  reportConversation(state.history.map((m) => ({ role: m.role, text: m.text })), state.friction ?? []);
  // A price that is just the minimum service charge is fine when what was described is painting (one french-pane window, one
  // door): it is only blocked when nothing paintable was described at all. The AI review decides that; if it couldn't be
  // reached, a job type or some rooms/size on record counts as described.
  const PAINTABLE_WORDS = /\b(windows?|doors?|railings?|rails?|fences?|gates?|shutters?|mailbox|walls?|ceilings?|cabinets?|trim|baseboards?|molding|deck|porch|garage|shed|siding|stairs?|stairway|closets?|room|bedroom|bathroom|kitchen|living room|dining|hallway|basement|furniture|chair|table|dresser|desk|bookcase|fireplace|mantel|pantry|house|apartment|condo)\b/i;
  const describedSomething = userTurns.some((m) => PAINTABLE_WORDS.test(m.text)) || !!(state.ctx.projectType || state.ctx.selectedRooms.length > 0 || state.ctx.squareFeet || state.ctx.bedroomCount || state.ctx.furnitureItems.length > 0 || state.ctx.cabinets !== 'none');
  if (!hasPaintingScope(result.estimate.lineItems) && !aiApproved && !describedSomething) return keepAfterReview(state, 'no_project', []);
  const s = {
    ...state,
    history: [...state.history, botMessage(result.summary)],
    finalEstimate: result,
  };
  return { state: s, done: result };
}

// Plain-English reasons behind the pricing multipliers that most benefit
// from being said out loud, keyed by the exact label estimateEngine.ts uses.
const MULTIPLIER_EXPLANATIONS: Record<string, string> = {
  'Standard Turnover Finish (rental/pre-sale)':
    "Since this is a rental or a pre-sale turnover, I knocked a bit off — that kind of job usually doesn't need the same showroom-perfect finish an owner-occupied home does.",
  'Multi-Unit Volume Discount':
    "Since it's multiple units, I applied a volume discount — bulk work like this typically runs cheaper per unit.",
  'Commercial Property':
    "Commercial space runs a bit higher — different insurance and scheduling needs than a residential job.",
  'Rush Scheduling':
    "I added a rush-scheduling premium since you need this done fast — that usually means pulling a crew off another job.",
  'After-Hours/Weekend Scheduling':
    "Since this needs to happen after hours or on weekends to avoid disrupting the business, I've included a scheduling premium for that.",
  'Pre-1978 Lead-Safe Practices':
    "Since the home predates 1978, I've included EPA-required lead-safe prep — that's the law, not optional, and it adds a bit to the cost.",
  'Difficult Access':
    "I added a surcharge for the tough access — that means real extra time getting materials and equipment in and out.",
};

/** Spoken notes for line items that aren't multipliers — flat add-on fees the user should hear about explicitly, not just find in the itemized breakdown. */
function lineItemNotes(ctx: EstimatorContext, lineItems: EstimateLineItem[]): string[] {
  const notes: string[] = [];
  if (lineItems.some((li) => li.description === 'Touch-Up Callback Allowance (high-end market)')) {
    notes.push("I've built in a small allowance for a possible touch-up visit — homes in this market tend to expect a very crisp finish.");
  }
  if (ctx.multiTripRequired === 'yes') {
    notes.push("I've built in a return-trip fee since this needs a second visit — that's normal for sequenced or cure-time work.");
  }
  if (ctx.specialEquipment === 'scaffolding') {
    notes.push("I've included scaffolding rental in the price.");
  } else if (ctx.specialEquipment === 'lift') {
    notes.push("I've included a boom lift rental in the price — that's a real equipment cost, not just extra labor.");
  }
  if (ctx.fixtureRemoval === 'extensive') {
    notes.push("I've added time for removing and reinstalling fixtures and hardware around the work area.");
  }
  if (ctx.hardwareReplacement === 'yes') {
    notes.push("I've included labor for the hardware install — just note the hardware itself is a separate cost.");
  }
  return notes;
}

/**
 * A last check before pricing, for internal contradictions a single derivation rule can't see because each only looks
 * at the one message it is reading. The conversation can drift off onto a side topic (a fence, a detail) long enough
 * that a rule meant for "this is ALL they want" fires after the main job was already established, quietly erasing it
 * from the price. This catches the clearest case of that: an exterior job with the house's own size, siding or story
 * count already given can never actually be "no house body" — if it somehow got marked that way, undo it.
 */
function reconcileContradictions(ctx: EstimatorContext): EstimatorContext {
  if (ctx.exteriorBody === 'no' && !ctx.exteriorPartsOnly && (ctx.squareFeet != null || ctx.sidingType !== '' || ctx.stories != null)) {
    return { ...ctx, exteriorBody: 'yes' };
  }
  return ctx;
}

function finalize(ctx: EstimatorContext, transcript: string, loyaltyDiscountPercent: number = 0): ChatResult {
  ctx = reconcileContradictions(ctx);
  const assumptions = defaultAssumptions(ctx);
  const withAssumptions = applyAssumptions(ctx, assumptions);

  const matched = matchSituations(transcript, withAssumptions);
  const situationMultiplier = stackedMultiplier(matched);
  const situationAddend = stackedAddend(matched);
  const loyaltyFactor = loyaltyDiscountPercent > 0 ? 1 - loyaltyDiscountPercent / 100 : 1;

  const estimate = calculateEstimate(withAssumptions);

  const adjustedTotal = Math.round(estimate.total * situationMultiplier * loyaltyFactor + situationAddend);
  const adjustedLow = Math.round(estimate.lowRange * situationMultiplier * loyaltyFactor + situationAddend);
  const adjustedHigh = Math.round(estimate.highRange * situationMultiplier * loyaltyFactor + situationAddend);

  const finalEstimate: EstimateBreakdown = {
    ...estimate,
    total: adjustedTotal,
    lowRange: adjustedLow,
    highRange: adjustedHigh,
    multipliers: [
      ...estimate.multipliers,
      ...matched.map((m) => ({
        label: `Situation: ${m.situation.title}`,
        factor: m.situation.adjust.multiplier ?? 1,
      })),
      ...(loyaltyDiscountPercent > 0 ? [{ label: 'Loyalty Discount', factor: loyaltyFactor }] : []),
    ],
  };

  const pieces: string[] = [];
  pieces.push(
    `Based on what you told me, I'm at **$${adjustedLow.toLocaleString()} – $${adjustedHigh.toLocaleString()}** with **$${adjustedTotal.toLocaleString()}** as the guaranteed price.`,
  );
  if (assumptions.length > 0) {
    pieces.push(
      `Included automatically: ${assumptions.map((a) => a.label.toLowerCase()).slice(0, 4).join(', ')}.`,
    );
  }
  const priceNotes = [
    ...finalEstimate.multipliers.map((m) => MULTIPLIER_EXPLANATIONS[m.label]).filter((n): n is string => !!n),
    ...lineItemNotes(withAssumptions, finalEstimate.lineItems),
    ...matched
      .filter((m) => m.situation.adjust.explainToUser)
      .map((m) => m.situation.userNote ?? m.situation.narrative),
    ...(loyaltyDiscountPercent > 0
      ? [`I also applied a ${loyaltyDiscountPercent}% loyalty discount for your account.`]
      : []),
  ];
  if (priceNotes.length > 0) {
    pieces.push(priceNotes.join(' '));
  }
  if (withAssumptions.multiPhaseRequested === 'yes') {
    pieces.push(
      `Since you mentioned spacing the work out, this total covers everything — mention the phases you have in mind when you claim your price so we can help coordinate separate dates.`,
    );
  }
  pieces.push(
    `Pulling up painters in your area now — plus a mystery-painter option if you want to lock in that guaranteed number.`,
  );

  return {
    estimate: finalEstimate,
    ctx: withAssumptions,
    assumptions,
    matchedSituations: matched,
    summary: pieces.join('\n\n'),
    transcript,
    loyaltyDiscountPercent,
  };
}

/**
 * Recalculate the price with rooms and main items taken off (or added back), using the same assumptions,
 * situations, surcharges and discounts as the original price, so the customer never has to redo the chat.
 */
export function repriceWithEdits(
  base: { ctx: EstimatorContext; transcript: string; loyaltyDiscountPercent?: number },
  excludedRooms: string[],
  excludedItems: string[],
): ChatResult {
  return finalize({ ...base.ctx, excludedRooms, excludedItems }, base.transcript, base.loyaltyDiscountPercent ?? 0);
}
