// Talking over the estimator's voice.
//
// While the voice is speaking, the microphone is open too, so a person can start answering without waiting for the whole question. The phone
// hears the app's own voice as well, so two things are needed:
//   - isBargeIn: is what was heard a person talking, or just the app's own words coming back through the microphone?
//   - stripEcho: when it IS a person, take the app's own words out of the start of what was heard, so the answer is only what they said.
// Phone-side echo cancellation does most of the work; these two are the safety net for what it lets through.

import { heardWords, isRealSpeech } from './speechFilter';

/** Short answers that count as an interruption on their own ("yes", "no", "stop"), even though they are a single word. */
const SHORT_ANSWERS = new Set(['yes', 'yeah', 'yep', 'yup', 'no', 'nope', 'nah', 'stop', 'wait', 'skip', 'sure', 'okay', 'ok', 'correct', 'right', 'both', 'none', 'neither']);

/**
 * True when `heard` is a person speaking over the voice: at least two words that the voice did not just say, or a short answer like "yes" or "no".
 * Words the voice itself said ("do you want the doors done too") coming back through the microphone never count.
 */
export function isBargeIn(heard: string, spoken: string): boolean {
  if (!isRealSpeech(heard)) return false;
  const said = new Set(heardWords(spoken));
  const words = heardWords(heard);
  const fresh = words.filter((w) => !said.has(w));
  if (fresh.length >= 2) return true;
  return fresh.length === 1 && words.length <= 2 && SHORT_ANSWERS.has(fresh[0]);
}

/** The app's own words at the start of what was heard are removed: "do you want the doors done too yes please" becomes "yes please". */
export function stripEcho(heard: string, spoken: string): string {
  const said = new Set(heardWords(spoken));
  const tokens = heard.trim().split(/\s+/).filter(Boolean);
  let i = 0;
  while (i < tokens.length - 1) {
    const w = heardWords(tokens[i]);
    if (w.length === 0 || !w.every((x) => said.has(x))) break;
    i++;
  }
  // never strip everything: if all of it matched, it was not an answer and the caller decides
  return tokens.slice(i).join(' ');
}
