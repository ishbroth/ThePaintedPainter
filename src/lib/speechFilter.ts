// What counts as someone actually talking, as opposed to the room.
//
// A speech engine listening in a noisy room (a TV, a fan, a truck outside, a dog) often "hears" a stray word or two: "the", "uh", "a",
// "hmm". Those used to count as an answer and end the turn. This keeps them out: a heard text only counts when it holds at least one
// real word. Short real answers still count ("no", "yes", "two", "3", "run it").

const FILLER = new Set([
  'uh', 'uhh', 'um', 'umm', 'er', 'erm', 'ah', 'oh', 'eh', 'huh', 'hmm', 'hm', 'mm', 'mmm', 'mhm', 'mm-hmm',
  'the', 'a', 'an', 'and', 'but', 'or', 'of', 'to', 'so', 'i', 'it', 'is', "it's", 'in', 'on', 'at', 'that', 'this',
]);

/** The words of a heard text, lowercase, without punctuation. */
export function heardWords(text: string): string[] {
  return text.toLowerCase().replace(/[^a-z0-9'\s-]/g, ' ').split(/\s+/).filter(Boolean);
}

/** True when the text holds at least one word that is not just a filler or sound ("the", "uh", "hmm"). */
export function isRealSpeech(text: string): boolean {
  const words = heardWords(text);
  if (words.length === 0) return false;
  return words.some((w) => !FILLER.has(w));
}
