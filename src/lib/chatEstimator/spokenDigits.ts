// Numbers as people say them to a phone: "nine one nine four one", "9 1 9 4 1", "nine-one-nine-four-one", "oh" for zero.
//
// A speech engine returns digits one of three ways: the number ("91941"), the digits spaced ("9 1 9 4 1") or the digits spelled out
// ("nine one nine four one"). The ZIP reader only knew the first. This turns a run of spoken digits into one number so all three read the same.

const WORDS: Record<string, string> = {
  zero: '0', oh: '0', one: '1', two: '2', three: '3', four: '4', five: '5', six: '6', seven: '7', eight: '8', nine: '9',
};

const isDigitToken = (t: string): boolean => /^\d$/.test(t) || t in WORDS;
const digitOf = (t: string): string => (t in WORDS ? WORDS[t] : t);

/**
 * Joins every run of at least `minRun` single spoken digits into one number: "my zip is nine one nine four one" becomes "my zip is 91941".
 * Longer numbers already written as digits ("91941", "1,800") and ordinary words are left alone.
 */
export function spokenDigitsToNumbers(text: string, minRun = 2): string {
  const parts = text.split(/(\s+|-|,)/); // keeps the separators
  const out: string[] = [];
  let i = 0;
  while (i < parts.length) {
    const tok = parts[i].toLowerCase().replace(/[.!?]+$/, '');
    if (parts[i] && isDigitToken(tok)) {
      // collect a run: digit, separator, digit, separator, ...
      let j = i;
      const digits: string[] = [];
      while (j < parts.length) {
        const t = parts[j].toLowerCase().replace(/[.!?]+$/, '');
        if (parts[j] && isDigitToken(t)) {
          digits.push(digitOf(t));
          j++;
          if (j < parts.length && /^(\s+|-|,)$/.test(parts[j]) && j + 1 < parts.length && isDigitToken(parts[j + 1].toLowerCase().replace(/[.!?]+$/, ''))) j++;
          else break;
        } else break;
      }
      if (digits.length >= minRun) {
        out.push(digits.join(''));
        i = j;
        continue;
      }
    }
    out.push(parts[i]);
    i++;
  }
  return out.join('');
}
