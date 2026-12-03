// Thin wrapper around the browser's built-in Web Speech API
// (window.speechSynthesis) — no backend/paid TTS service needed. Support
// varies (works in Chrome/Safari/Edge; not in some older/embedded webviews),
// so every caller must check isTTSSupported() first and degrade gracefully.
//
// Two problems with reading the chat's raw text verbatim:
//   1. Units/symbols get sounded out letter-by-letter or spoken oddly —
//      "2,000 sq ft" comes out as "sq" and "ft" as if they were words, "$45"
//      as a dollar SIGN rather than "45 dollars", "12×14" reads the × glyph
//      literally instead of "by". naturalizeForSpeech() rewrites these to
//      how a person would actually say them before handing text to the
//      synthesizer.
//   2. The "[[photo:id|label]]" markers ChatPanel renders as clickable
//      "Provide a picture of ___" links have no business being read aloud
//      at all — naturalizeForSpeech() drops them entirely rather than
//      speaking the link text, so only the surrounding sentence is heard.

import { splitPrompt } from './promptHints';
import { spokenCore } from './promptParts';
import { neuralVoiceAvailable, speakNeural, stopNeural, unlockNeuralAudio, isNeuralBusy, prefetchNeural, seedNeural, neuralJustStalled } from './neuralVoice';
import { GREETING_TEXT } from './greeting';

export function isTTSSupported(): boolean {
  return typeof window !== 'undefined' && 'speechSynthesis' in window;
}

/** Rewrites chat text into something closer to how a person would actually say it out loud. */
export function naturalizeForSpeech(text: string): string {
  let s = text;

  // Markdown bold markers — not spoken, just emphasis in the transcript.
  s = s.replace(/\*\*([^*]+)\*\*/g, '$1');

  // "Provide a picture of ___" link markers — rendered visually by
  // ChatPanel, but not meant to be read aloud at all; drop entirely rather
  // than speaking the label, then collapse the double space this leaves
  // behind between the surrounding sentences.
  s = s.replace(/\[\[photos?[:|][^\]]*\]\]/g, '').replace(/ {2,}/g, ' ').trim();

  // Any stray middle dots (shouldn't normally happen, but a literal "·"
  // glyph read aloud is worse than a dropped one) — treat as a soft "or"
  // list separator.
  s = s.replace(/\s*·\s*/g, ', or ');

  // ZIP codes are said digit by digit ("9 1 9 4 1"), never as a number ("ninety-one thousand...").
  s = s.replace(/\b(zip(?:\s*code)?(?:\s+is)?\s*)(\d{5})(?:-(\d{4}))?\b/gi, (_m, lead: string, five: string, four?: string) => `${lead}${five.split('').join(' ')}${four ? `, ${four.split('').join(' ')}` : ''}`);

  // Dollar ranges before single amounts, so "$1,500 – $2,000" becomes
  // "1,500 to 2,000 dollars" rather than "1,500 dollars to 2,000 dollars".
  s = s.replace(/\$\s?([\d,]+)\s*[–—-]\s*\$\s?([\d,]+)/g, '$1 to $2 dollars');
  s = s.replace(/\$\s?([\d,]+)/g, '$1 dollars');

  // Units — longest/most specific patterns first so "sq ft" isn't left
  // half-converted by a bare "ft" rule running first.
  s = s
    .replace(/\blin(?:ear)?\s*\.?\s*ft\.?\b/gi, 'linear feet')
    .replace(/\bsq\.?\s*ft\.?\b/gi, 'square feet')
    .replace(/\bsqft\b/gi, 'square feet')
    .replace(/\bsf\b/gi, 'square feet')
    .replace(/(\d)\s*ft\b/gi, '$1 feet')
    .replace(/\bhoa\b/gi, 'H O A')
    .replace(/\bepa\b/gi, 'E P A');

  // "12×14" / "12x14" (room dimensions) → "12 by 14".
  s = s.replace(/(\d+)\s*[×x]\s*(\d+)/gi, '$1 by $2');

  // "%" and "+"/"/" used as compact scope shorthand ("walls + ceiling",
  // "walls/ceiling/trim") rather than math.
  s = s.replace(/(\d)\s*%/g, '$1 percent');
  s = s.replace(/(\w)\s*\+\s*(\w)/g, '$1 plus $2');
  s = s.replace(/(\w)\/(\w)/g, '$1 or $2');

  // "E.g., " read-aloud reads better as a full phrase.
  s = s.replace(/\be\.g\.,?\s*/gi, 'for example, ');

  // Em/en dash used as a clause break ("Got it —", "Noted —") — a comma
  // gives every engine a consistent brief pause; relying on the dash glyph
  // itself is inconsistent across voices/platforms.
  s = s.replace(/\s+[–—]\s+/g, ', ');

  return s;
}

let cachedVoices: SpeechSynthesisVoice[] | null = null;
let voicesPromise: Promise<SpeechSynthesisVoice[]> | null = null;

/** Voice list loads asynchronously in most browsers — the first call right after page load often returns []. */
function loadVoices(): Promise<SpeechSynthesisVoice[]> {
  if (cachedVoices) return Promise.resolve(cachedVoices);
  if (voicesPromise) return voicesPromise;
  voicesPromise = new Promise((resolve) => {
    const existing = window.speechSynthesis.getVoices();
    if (existing.length > 0) {
      cachedVoices = existing;
      resolve(existing);
      return;
    }
    window.speechSynthesis.addEventListener(
      'voiceschanged',
      () => {
        cachedVoices = window.speechSynthesis.getVoices();
        resolve(cachedVoices);
      },
      { once: true },
    );
    // Some browsers never fire voiceschanged if voices were already
    // available synchronously — fall back after a short wait either way.
    setTimeout(() => resolve(window.speechSynthesis.getVoices()), 500);
  });
  return voicesPromise;
}

/** Ranks available voices for how natural/human they sound, best first. */
function pickBestVoice(voices: SpeechSynthesisVoice[]): SpeechSynthesisVoice | null {
  // Every English voice competes. A male voice beats a female one whatever the accent; among male voices American comes first,
  // then British, then the other English accents.
  const english = voices.filter((v) => v.lang?.toLowerCase().replace('_', '-').startsWith('en'));
  if (english.length === 0) return null;
  const accentBonus = (v: SpeechSynthesisVoice): number => {
    const lang = v.lang.toLowerCase().replace('_', '-');
    return lang === 'en-us' ? 60 : lang === 'en-gb' ? 35 : 0;
  };

  // Browsers don't say which voices are male, so known male voice names (Edge, Google, Apple, Windows) get a big lead and known
  // female ones a penalty.
  // Real male voices: Edge/Windows (Guy, Davis, Christopher, Eric, Roger, Steffan, Brian, Andrew, Ryan, David, Mark), iPhone/Mac
  // (Aaron, Evan, Nathan, Tom, Alex), plus the British ones as a last resort. The old robotic Apple voices (Fred, Ralph, Junior,
  // Albert) and the novelty ones are deliberately NOT here, and are pushed down below.
  const MALE = /\b(guy|davis|christopher|eric|roger|steffan|brian|andrew|ryan|tony|jason|david|mark|james|aaron|alex|tom|evan|nathan|daniel|arthur|oliver|rishi|lee|gordon|martin|thomas|malcolm|gerard|male)\b/;
  // iPhone and Mac ship joke and robot voices; they must never be picked.
  const NOVELTY = /\b(fred|ralph|junior|albert|sandy|shelley|flo|grandma|grandpa|bad news|good news|whisper|zarvox|trinoids|bubbles|bells|boing|cellos|organ|wobble|jester|superstar|bahh|kathy|princess|agnes|bruce|victoria)\b/;
  // Apple's other American male voices (a step below Aaron, Evan, Nathan and Tom) and Android's male voice codes: still male, so they beat any female default
  const MALE_FALLBACK = /\b(eddy|reed|rocko)\b/;
  const ANDROID_MALE = /en-us-x-(?:iol|iom|tpd)/;
  const FEMALE = /\b(aria|jenny|sara|jane|ana|michelle|emma|ava|allison|susan|karen|moira|tessa|zoe|nicky|samantha|victoria|kathy|fiona|zira|hazel|catherine|female|siri)\b/;
  const score = (v: SpeechSynthesisVoice): number => {
    const name = v.name.toLowerCase();
    // the best-sounding iPhone male voices first (Enhanced and Premium downloads, then Evan, Nathan, Tom, Aaron)
    const iosPreferred = /\b(evan|nathan|tom|aaron)\b/.test(name) ? 40 : 0;
    return baseScore(v, name) + (MALE.test(name) || ANDROID_MALE.test(name) ? 200 : MALE_FALLBACK.test(name) ? 120 : 0) + accentBonus(v) + iosPreferred - (FEMALE.test(name) ? 50 : 0) - (NOVELTY.test(name) ? 1000 : 0);
  };
  const baseScore = (v: SpeechSynthesisVoice, name: string): number => {
    // Modern neural/cloud voices (Edge's "Online (Natural)" voices, Google's
    // WaveNet-backed voices, iOS/Android's higher-quality downloaded voices)
    // sound dramatically more human than the classic compact/default
    // system voices ("Microsoft David/Zira Desktop", plain "Samantha",
    // generic "eSpeak"). Different platforms label their better voices
    // differently, so check for any of the quality markers rather than a
    // fixed name list tuned to one platform — a hardcoded desktop-voice
    // list is exactly why this picked a worse default voice on iPhone.
    if (name.includes('natural')) return 100;
    if (name.includes('online')) return 95;
    if (name.includes('premium')) return 92; // iOS's higher-quality downloadable voices
    if (name.includes('enhanced')) return 90; // iOS's mid-tier downloadable voices
    if (name.includes('neural')) return 88;
    if (/\b(aria|jenny|guy|ana|davis|jane|sara)\b/.test(name)) return 85; // Edge neural voice names
    if (name.includes('google')) return 80;
    // Apple's named system voices, on both macOS and iOS — Siri-family
    // voices generally sound better than the truly generic default.
    if (/\b(samantha|ava|allison|susan|karen|moira|tessa|zoe|nicky|siri)\b/.test(name)) return 70;
    // A voice not backed by a local/offline engine is usually a cloud
    // voice, which tends to sound better than a compact on-device one,
    // even under a name this list doesn't otherwise recognize.
    if (v.localService === false) return 60;
    if (v.lang.toLowerCase() === 'en-us') return 40;
    if (v.lang.toLowerCase().startsWith('en')) return 30;
    return 10;
  };

  return [...english].sort((a, b) => score(b) - score(a))[0];
}

let selectedVoice: SpeechSynthesisVoice | null | undefined;

async function getPreferredVoice(): Promise<SpeechSynthesisVoice | null> {
  if (selectedVoice !== undefined) return selectedVoice;
  const voices = await loadVoices();
  const best = pickBestVoice(voices);
  if (best) selectedVoice = best;
  else voicesPromise = null; // none yet (iPhone loads them late): ask again next time instead of settling for the default
  return best;
}

/** Every voice this device offers and the one that would be used (for the ?voices check page). */
export function describeVoices(): { all: string[]; chosen: string } {
  if (!isTTSSupported()) return { all: [], chosen: '(speech not supported)' };
  const voices = window.speechSynthesis.getVoices();
  const best = pickBestVoice(voices);
  return { all: voices.map((v) => `${v.name} [${v.lang}]${v.localService ? '' : ' (online)'}`), chosen: best ? `${best.name} [${best.lang}]` : '(none found: the default voice is used)' };
}

/** Starts loading and choosing the voice ahead of time, so the first spoken words can start inside a tap. */
export function prepareVoice(): void {
  if (!isTTSSupported()) return;
  void getPreferredVoice();
}

/**
 * Cancels whatever is currently speaking (if anything) and speaks new text.
 *
 * It starts speaking right away, in the same moment it is called. Phones (iPhone especially) only play speech that starts from a
 * real touch; waiting for the voice list first (an await) made the greeting silent when it came from a tap. The voice is chosen
 * ahead of time (prepareVoice) so it is normally already known here.
 */
export function speak(text: string): Promise<void> {
  lastSpeakAt = Date.now();
  lastSpokenCore = forVoice(text);
  // Phones and tablets get the natural server voice when it is set up (their built-in voices sound robotic); otherwise the built-in one.
  if (isPhoneLike() && neuralVoiceAvailable()) {
    // This runs inside the tap that asked for speech: unlock the audio element right here (a no-op once unlocked), so the
    // server voice is allowed to play even when its audio arrives after the tap is over. Without this the FIRST line (whose
    // audio is the one still being fetched) was refused and handed to the phone's own, much older voice.
    unlockNeuralAudio();
    if (isTTSSupported() && (window.speechSynthesis.speaking || window.speechSynthesis.pending)) window.speechSynthesis.cancel();
    const myRun = ++speakRun;
    const spoken = naturalizeForSpeech(forVoice(text).replace(/\.{3,}|\u2026/g, '. '));
    void (async () => {
      // A failed fetch or refused play is tried again (the audio is fetched fresh) before the phone's own voice is ever used,
      // so one slow or dropped request can't make a single line sound like a different speaker.
      for (let attempt = 0; attempt < 3; attempt++) {
        if (myRun !== speakRun) return; // something newer started, or speech was stopped
        if (await speakNeural(spoken)) return;
        if (!neuralVoiceAvailable()) break; // the server says the voice isn't set up: nothing to retry
        if (neuralJustStalled()) break; // the phone took the audio and made no sound: playing it again won't help, use the fallback voice now
        await new Promise((r) => window.setTimeout(r, 400 * (attempt + 1)));
      }
      if (myRun === speakRun) speakWeb(text); // not set up or not reachable: the phone's own voice
    })();
    return Promise.resolve();
  }
  speakWeb(text);
  return Promise.resolve();
}

/** What is said aloud: just the first idea, the question itself (its options go in the typing box and the extra sentences stay on screen). */
function forVoice(text: string): string {
  // the opening line is a recorded greeting that is played whole
  if (text.trim() === GREETING_TEXT.trim()) return text.includes('?') ? splitPrompt(text).spoken : text;
  // anything else: only the first idea (the question), so it is quick and the extra lines are left for the eyes
  return spokenCore(text);
}

// The opening line is recorded (same server voice) and shipped with the app, so it plays at once inside the tap on a phone.
if (typeof window !== 'undefined') {
  seedNeural(naturalizeForSpeech(forVoice(GREETING_TEXT).replace(/.{3,}|…/g, '. ')), `${import.meta.env.BASE_URL}voice/greeting.mp3`);
}

/** Phones and tablets (a touch screen as the main pointer). */
function isPhoneLike(): boolean {
  return typeof window !== 'undefined' && !!window.matchMedia?.('(pointer: coarse)').matches;
}

/** When the last speak() was called: speech takes a moment to begin, and that moment still counts as "speaking". */
let lastSpeakAt = 0;
/** The words the voice is saying (or last said): what the microphone will hear back, so it can be told apart from a person. */
let lastSpokenCore = '';
export function getSpokenNow(): string {
  return lastSpokenCore;
}

/** True while the voice is speaking, or about to (the moment before the audio starts counts). */
export function isSpeakingNow(): boolean {
  const web = isTTSSupported() && (window.speechSynthesis.speaking || window.speechSynthesis.pending);
  return web || isNeuralBusy() || Date.now() - lastSpeakAt < 1500;
}

/** Starts getting the audio for this text ready (phones with the server voice), so it plays the instant it is needed. */
export function prefetchSpeech(text: string): void {
  if (isPhoneLike() && neuralVoiceAvailable()) {
    void prefetchNeural(naturalizeForSpeech(forVoice(text).replace(/\.{3,}|\u2026/g, '. ')));
  }
}

/** Resolves when nothing is being spoken any more (or after maxMs, so a stuck voice can never hold the page back). */
export async function waitForSpeechEnd(maxMs = 120000): Promise<void> {
  const started = Date.now();
  while (Date.now() - started < maxMs) {
    await new Promise((r) => window.setTimeout(r, 250));
    if (!isSpeakingNow()) return;
  }
}

function speakWeb(text: string): void {
  if (!isTTSSupported()) return;
  const synth = window.speechSynthesis;
  // choose the voice now, from what the phone already knows (the list is often there even before the async lookup finishes)
  if (!selectedVoice) {
    const known = synth.getVoices();
    if (known.length > 0) selectedVoice = pickBestVoice(known) ?? selectedVoice;
    if (!selectedVoice) prepareVoice();
  }
  // Desktop: the voice list often isn't loaded yet when the greeting is spoken, and speaking now would use the browser's default
  // voice for that one line. Nothing there needs the speech to start inside a tap, so wait (briefly) for the real voice first.
  if (!selectedVoice && !isPhoneLike()) {
    const waitingRun = ++speakRun;
    synth.cancel();
    void Promise.race([getPreferredVoice(), new Promise<null>((r) => window.setTimeout(() => r(null), 1500))]).then(() => {
      if (waitingRun !== speakRun) return; // something newer started or speech was stopped meanwhile
      if (!selectedVoice) selectedVoice = pickBestVoice(synth.getVoices()) ?? selectedVoice;
      speakWebNow(text);
    });
    return;
  }
  speakWebNow(text);
}

function speakWebNow(text: string): void {
  const synth = window.speechSynthesis;
  // cancelling something that is playing makes some phones drop whatever is spoken right after, so that start waits a moment
  const mustCancel = (synth.speaking || synth.pending) && !unlockInFlight;
  if (mustCancel) synth.cancel();
  synth.resume?.(); // a phone can leave the engine paused
  const myRun = ++speakRun;
  // "Hello, citizen...": a "..." is a real pause, so each side is spoken separately with a beat between.
  const parts = forVoice(text).split(/\.{3,}|\u2026/).map((p) => p.trim()).filter(Boolean);
  const speakPart = (index: number) => {
    if (myRun !== speakRun || index >= parts.length) return;
    const voice = selectedVoice ?? null;
    const utterance = new SpeechSynthesisUtterance(naturalizeForSpeech(parts[index]));
    // A hair slower than the 1.0 default reads as noticeably less rushed/
    // robotic without dragging.
    utterance.rate = 0.9975; // 5% faster than the previous 0.95
    utterance.pitch = 1;
    utterance.lang = voice?.lang || 'en-US'; // never the phone's other-language default
    if (voice) utterance.voice = voice;
    utterance.onend = () => {
      if (index + 1 < parts.length) window.setTimeout(() => speakPart(index + 1), ELLIPSIS_PAUSE_MS);
    };
    synth.speak(utterance);
  };
  if (mustCancel) window.setTimeout(() => speakPart(0), 80);
  else speakPart(0);
}

/** Bumped every time speech starts or stops, so a pending second half of a sentence is dropped. */
let speakRun = 0;
const ELLIPSIS_PAUSE_MS = 250;

export function stopSpeaking(): void {
  speakRun++;
  stopNeural();
  if (!isTTSSupported()) return;
  window.speechSynthesis.cancel();
}

let unlocked = false;

/**
 * iOS/iPadOS Safari (WebKit) only allows the FIRST speechSynthesis.speak()
 * call to actually produce sound if it happens synchronously inside a real
 * user gesture (a tap) — a call from an IntersectionObserver callback (the
 * scroll-into-view autoplay) doesn't count, so it gets silently swallowed
 * until the engine has been "unlocked" once by a real tap. This is why
 * autoplay-on-scroll worked on desktop Chrome but needed a couple of manual
 * mute/unmute taps on iPhone before anything was audible. Chrome and other
 * browsers don't have this restriction, so this is a harmless no-op there.
 * See setupSpeechUnlock() for where this gets wired to the very first touch
 * on the page.
 */
function unlockSpeechSynthesis(): void {
  if (unlocked || !isTTSSupported()) return;
  unlocked = true;
  const utterance = new SpeechSynthesisUtterance(' ');
  utterance.volume = 0;
  unlockInFlight = true;
  utterance.onend = utterance.onerror = () => {
    unlockInFlight = false;
  };
  window.speechSynthesis.speak(utterance);
}

/** True while the silent unlock sound is still playing (a greeting that starts in the same tap queues behind it instead of cancelling it). */
let unlockInFlight = false;

/**
 * Call once, e.g. at the app root. Listens for the very first touch/click
 * ANYWHERE on the page and uses it to unlock speech synthesis — including
 * the touchstart that begins a scroll gesture, so by the time the user
 * finishes scrolling the estimator into view, a moment later, the engine
 * is already unlocked and the autoplay is actually audible.
 */
export function setupSpeechUnlock(): () => void {
  if (!isTTSSupported() || typeof document === 'undefined') return () => {};
  prepareVoice();
  const handler = () => {
    prepareVoice();
    unlockSpeechSynthesis();
    if (isPhoneLike()) unlockNeuralAudio();
  };
  document.addEventListener('touchstart', handler, { once: true, passive: true });
  document.addEventListener('click', handler, { once: true });
  return () => {
    document.removeEventListener('touchstart', handler);
    document.removeEventListener('click', handler);
  };
}
