// Fuzzy lookups for the assistant: which projects a question is about, and which verified answer it matches.
// Typos allowed in both. Pure functions, no I/O.

const norm = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();

/** Edit distance where swapping two neighbouring letters counts as one edit; anything past `max` returns max + 1. */
function distance(a: string, b: string, max: number) {
  if (Math.abs(a.length - b.length) > max) return max + 1;
  let before: number[] = [];
  let prev = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const row = [i];
    for (let j = 1; j <= b.length; j++) {
      row[j] = Math.min(prev[j] + 1, row[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) row[j] = Math.min(row[j], before[j - 2] + 1);
    }
    if (Math.min(...row) > max) return max + 1;
    [before, prev] = [prev, row];
  }
  return prev[b.length];
}

/**
 * Indexes of the projects a question names, best first, allowing small typos ("crowdsheild", "zigrad") and split
 * names ("crowd shield"). Each project is given as its names, e.g. ["CrowdShield", "Crowdshield"].
 */
export function mentioned(q: string, projects: string[][]) {
  const tokens = norm(q).split(" ").filter(Boolean);
  const grams = [...tokens, ...tokens.slice(1).map((t, i) => tokens[i] + t), ...tokens.slice(2).map((t, i) => tokens[i] + tokens[i + 1] + t)];
  const hits: { i: number; d: number }[] = [];
  projects.forEach((names, i) => {
    let best = Infinity;
    for (const n of names.map((x) => norm(x).replace(/ /g, "")).filter((x) => x.length >= 4)) {
      const max = n.length >= 8 ? 2 : n.length >= 5 ? 1 : 0;
      for (const g of grams) {
        const d = distance(g, n, max);
        if (d <= max) best = Math.min(best, d);
      }
    }
    if (best < Infinity) hits.push({ i, d: best });
  });
  return hits.sort((a, b) => a.d - b.d).map((h) => h.i);
}

// Question words stay: "where does he study" and "why does he study" want different answers.
const FILLER = new Set(
  "a an and are at be can could did do does for from has have he her him his i in is it its me my of on or that the this to was will with swapnil swapnils ghosh please pls".split(" "),
);
const terms = (s: string) =>
  norm(s.replace(/[’']s\b/g, ""))
    .split(" ")
    .filter((w) => w.length > 1 && !FILLER.has(w))
    .map((w) => (w.length > 4 && w.endsWith("s") && !w.endsWith("ss") ? w.slice(0, -1) : w));
const same = (x: string, y: string) => x === y || (x.length >= 5 && y.length >= 5 && distance(x, y, 1) <= 1);

/**
 * The entry whose phrasings best match the question (typos allowed). `score` is the share of words the two have in
 * common, 0 to 1. `exact` means every word of the question is covered and the phrasing is mostly covered too:
 * safe to answer without the model.
 */
export function closest(q: string, entries: string[][]) {
  const qt = terms(q);
  let best = { i: -1, score: 0, exact: false };
  if (!qt.length) return best;
  entries.forEach((asks, i) => {
    for (const a of asks) {
      const at = terms(a);
      if (!at.length) continue;
      const qHit = qt.filter((w) => at.some((v) => same(w, v))).length;
      const aHit = at.filter((v) => qt.some((w) => same(w, v))).length;
      const score = (qHit + aHit) / (qt.length + at.length);
      if (score > best.score) best = { i, score, exact: qHit === qt.length && aHit >= 0.75 * at.length };
    }
  });
  return best;
}
