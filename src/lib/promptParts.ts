// The first idea of what the estimator says, and the rest.
//
// A question on screen is often a lead-in, the question, and a sentence or two of extra ("Gotcha — doors included. Are the kitchen cabinets part of
// this too? They're a big job on their own, so I'd like to price them in if so."). Out loud only the question is wanted: it is quick, and the extra
// is there for the eyes while the voice finishes, so a person can read it, and think, before it is their turn. This pulls the question out.

import { splitPrompt } from './promptHints';

export interface PromptParts {
  /** The first idea: the question (or, for a statement, its first paragraph). This is what is spoken. */
  core: string;
  /** Whatever follows it (the extra sentences). Not spoken. */
  rest: string;
}

/** Sentences, split where . ! or ? is followed by a space and a capital letter or an opening quote (so "1.5" and "sq. ft." stay whole). */
function sentencesOf(text: string): string[] {
  const out: string[] = [];
  const re = /[.!?]+["')\]]*\s+(?=[A-Z"'(\[])/g;
  let last = 0;
  let m: RegExpExecArray | null;
  while ((m = re.exec(text)) !== null) {
    out.push(text.slice(last, m.index + m[0].length).trim());
    last = m.index + m[0].length;
  }
  const tail = text.slice(last).trim();
  if (tail) out.push(tail);
  return out;
}

/** "Circling back — I don't think I got this one: are the baseboards...": the question after that first colon is what is asked. */
const RE_ASK_LEAD = /^((?:[^:?]*?)\b(?:circling back|didn'?t (?:quite )?catch|may have missed|missed it|get this right|got this one|one more thing)[^:?]*):\s+(.+)$/i;

/** Spaces a removed "(hint)" leaves behind: "height , or higher ?" */
const tidy = (s: string): string => s.replace(/\s+([?,.!;:])/g, '$1').replace(/\s{2,}/g, ' ').trim();

export function promptParts(text: string): PromptParts {
  const cleaned = text.replace(/\[\[photos?[:|][^\]]*\]\]/g, ' ').replace(/[ \t]{2,}/g, ' ').trim();

  // A statement (no question): its first paragraph. A long one keeps its first sentence, and the "just say 'run it'" instruction if it has one.
  if (!cleaned.includes('?')) {
    const paragraphs = cleaned.split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean);
    const first = paragraphs[0] ?? cleaned;
    const sentences = sentencesOf(first);
    if (sentences.length > 2) {
      const instruction = sentences.slice(1).find((s) => /\b(?:just )?say\b.*\brun it\b/i.test(s));
      const core = [sentences[0], instruction].filter(Boolean).join(' ');
      return { core: tidy(core), rest: tidy(sentences.filter((s) => !core.includes(s)).concat(paragraphs.slice(1)).join(' ')) };
    }
    return { core: tidy(first), rest: tidy(paragraphs.slice(1).join(' ')) };
  }

  const base = splitPrompt(cleaned).spoken; // (the "(options)" and a trailing list of choices go to the typing box, not to the voice)
  const sentences = sentencesOf(base);
  const at = sentences.findIndex((s) => s.includes('?'));
  if (at < 0) return { core: tidy(base), rest: '' };
  let core = sentences[at];
  const lead = core.match(RE_ASK_LEAD);
  if (lead && lead[2].includes('?')) core = lead[2].charAt(0).toUpperCase() + lead[2].slice(1);
  return { core: tidy(core), rest: tidy(sentences.slice(at + 1).join(' ')) };
}

/** What is said aloud. */
export function spokenCore(text: string): string {
  return promptParts(text).core;
}
