/**
 * The words Bip says for a recorded answer: the same line rewritten to be performed (a short "Ooh!", livelier
 * punctuation), so the voice has more to act with. Only for clips recorded ahead of time; the text on screen stays the
 * answer itself. Every rewrite is checked: same facts, names and numbers, nothing that could be read out as a direction.
 */

export const PERFORM_PROMPT = `You write the exact words Bip says out loud. Bip is a small, excitable cartoon fox who adores Swapnil.
Bip is talking to a visitor ABOUT Swapnil: Swapnil is "he", never "you". Never address the listener by name, and don't add the name "Swapnil" anywhere it isn't already.
Bip's own words stay Bip's: keep "Ask me", "I'll" and "Taking you" exactly as Bip saying them. Only Swapnil is "he"; never turn what Bip does into something Swapnil does.
Rewrite the line below so it sounds lively and warm when spoken:
- Add at most one short natural reaction, and only the one suggested with the line (or none if it doesn't fit).
- Use exclamation marks, question marks, commas and "..." for rhythm and feeling.
- Keep every fact, name, number and link exactly as written. Add no new facts and drop none.
- No stage directions, no brackets, no asterisks, no emojis, no labels, no quotes around the line.
Output only the rewritten line.`;

const facts = (s: string) => [
  ...(s.match(/\d[\d.,/%]*/g) ?? []).map((n) => n.replace(/[.,]+$/, "")),
  ...(s.match(/\b[A-Z][\w-]*[A-Z0-9][\w-]*\b|\b[A-Z][a-z]{2,}\b/g) ?? []), // CrowdShield, GDG, Python, Bengaluru
  ...(s.match(/\S+@\S+\.\w+/g) ?? []),
];
// Sentence openers aren't facts: "His", "Right", "Yes" may be reworded.
const OPENERS = new Set(["His", "He", "Hes", "Right", "Yes", "Yep", "Three", "Ask", "Name", "Opening", "Pulling", "Easiest", "Fair", "That", "Thats", "Here", "Heres", "Off", "Before", "Email", "Anytime", "Hey", "Highlights", "Languages", "Lights", "Busy", "Between", "Spinning", "Taking", "From", "Much", "Fresh", "Usually", "Swapnil", "Bip", "Bips"]);

/** True when `out` is a faithful performance of `line`: every fact kept, nothing that would be read as a direction. */
export function faithful(line: string, out: string): boolean {
  if (!out || out.length > line.length * 1.5 + 60) return false;
  if (/[\[\]*{}#_~`|\\]|[\u{1F000}-\u{1FFFF}\u{2600}-\u{27BF}]/u.test(out)) return false;
  if (/\(/.test(out) && !/\(/.test(line)) return false;
  const named = (s: string) => (s.match(/swapnil/gi) ?? []).length;
  if (named(out) > named(line)) return false; // "fresh graph paper for you, Swapnil!" talks to the visitor as Swapnil
  const said = out.toLowerCase().replace(/[’']/g, "'");
  const orig = line.toLowerCase().replace(/[’']/g, "'");
  // Bip's own offers stay Bip's: "Ask me… I'll dig" must not become "ask him… he'll dig", nor "Taking you" "he's taking you".
  for (const own of ["ask me", "i'll", "taking you"]) if (orig.includes(own) && !said.includes(own)) return false;
  if (/\b(ask him|he'll dig|he will dig|he's taking you|he is taking you)\b/.test(said) && !/\b(ask him|he'll|he will|he's taking|he is taking)\b/.test(orig)) return false;
  return facts(line)
    .filter((f) => !OPENERS.has(f.replace(/[’']/g, "")))
    .every((f) => said.includes(f.toLowerCase().replace(/[’']/g, "'")));
}
