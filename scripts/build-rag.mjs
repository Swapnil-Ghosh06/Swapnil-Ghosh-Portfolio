// Builds src/data/rag-index.json: Bip's search index. Run it after changing faq.ts, the projects in portfolio.ts or a
// project README:  node scripts/build-rag.mjs
//
// What goes in, all public: every phrasing of the verified answers (so a paraphrase finds its answer by meaning) and
// every project's GitHub README, cut into passages (so Bip can answer from them without fetching GitHub per question).
// Each text is embedded once with Gemini (the keys come from .env.local and are never printed), shrunk to 256
// dimensions and stored as 8-bit numbers, so the whole index ships with the site and needs nothing local at runtime.

import { readFileSync, writeFileSync } from "node:fs";
import { register } from "node:module";

// The data files import siblings without extensions ("./portfolio"); resolve those to .ts.
register(
  "data:text/javascript," +
    encodeURIComponent(
      `export async function resolve(s, c, next) { try { return await next(s, c); } catch (e) { if (s.startsWith(".") && !/\\.\\w+$/.test(s)) return next(s + ".ts", c); throw e; } }`,
    ),
);
const root = new URL("..", import.meta.url);
const { FAQ } = await import(new URL("src/data/faq.ts", root));
const { CASE_STUDIES, OTHER_WORK } = await import(new URL("src/data/portfolio.ts", root));

export const MODEL = "gemini-embedding-001";
export const DIMS = 256;

const keys = readFileSync(new URL(".env.local", root), "utf8")
  .split("\n")
  .map((l) => /^GEMINI_API_KEY_\d+=(.+)$/.exec(l.trim())?.[1]?.trim())
  .filter(Boolean);
if (!keys.length) throw new Error("No GEMINI_API_KEY_n in .env.local");

async function readme(url) {
  const m = url.match(/^https:\/\/github\.com\/([\w.-]+)\/([\w.-]+?)\/?$/);
  if (!m) return null;
  for (const file of ["README.md", "readme.md", "Readme.md"]) {
    const res = await fetch(`https://raw.githubusercontent.com/${m[1]}/${m[2]}/HEAD/${file}`).catch(() => null);
    if (!res?.ok) continue;
    return (await res.text())
      .replace(/<!--[\s\S]*?-->/g, "")
      .replace(/!\[[^\]]*\]\([^)]*\)/g, "")
      .replace(/<[^>]+>/g, "")
      .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
      .replace(/```[\s\S]*?```/g, "")
      .replace(/^#+\s*/gm, "")
      .replace(/[ \t]+/g, " ")
      .replace(/\n{3,}/g, "\n\n")
      .trim();
  }
  return null;
}

// Passages of about 700 characters, split on paragraph breaks.
function passages(name, text) {
  const out = [];
  let cur = "";
  for (const para of text.split(/\n\s*\n/).map((p) => p.trim()).filter((p) => p.length > 30)) {
    if (cur && cur.length + para.length > 700) out.push(cur), (cur = "");
    cur += (cur ? "\n" : "") + para.slice(0, 900);
  }
  if (cur) out.push(cur);
  return out.map((p) => `${name} (from its README): ${p}`);
}

const asks = FAQ.flatMap((f, i) => f.ask.map((text) => ({ f: i, text })));
const docs = [];
for (const p of [...CASE_STUDIES.map((s) => ({ name: s.shortTitle, url: s.githubUrl })), ...OTHER_WORK.map((p) => ({ name: p.title.split(":")[0], url: p.githubUrl }))]) {
  if (!p.url) continue;
  const text = await readme(p.url);
  if (text) docs.push(...passages(p.name, text).map((t) => ({ t })));
  console.log(`${p.name}: ${text ? "README read" : "no README"}`);
}

let turn = 0;
async function embed(texts, taskType) {
  for (let tries = 0; tries < keys.length * 2; tries++) {
    const key = keys[turn++ % keys.length];
    const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:batchEmbedContents`, {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-goog-api-key": key },
      body: JSON.stringify({ requests: texts.map((text) => ({ model: `models/${MODEL}`, content: { parts: [{ text }] }, taskType, outputDimensionality: DIMS })) }),
    }).catch(() => null);
    if (res?.ok) return (await res.json()).embeddings.map((e) => e.values);
    console.log(`embed: a key failed (${res?.status ?? "network"}), trying the next`);
  }
  throw new Error("Every key failed");
}

// Unit length, then 8-bit: cosine similarity becomes a dot product of small integers.
const pack = (v) => {
  const n = Math.hypot(...v) || 1;
  return Buffer.from(Int8Array.from(v, (x) => Math.round((x / n) * 127)).buffer).toString("base64");
};

async function embedAll(texts, taskType) {
  const out = [];
  for (let i = 0; i < texts.length; i += 100) out.push(...(await embed(texts.slice(i, i + 100), taskType)));
  return out.map(pack);
}

// Questions are embedded as questions (the visitor's question uses the same task), passages as documents.
const askVecs = await embedAll(asks.map((a) => a.text), "QUESTION_ANSWERING");
const docVecs = await embedAll(docs.map((d) => d.t), "RETRIEVAL_DOCUMENT");
const index = {
  model: MODEL,
  dims: DIMS,
  asks: asks.map((a, i) => ({ f: a.f, v: askVecs[i] })),
  docs: docs.map((d, i) => ({ t: d.t, v: docVecs[i] })),
};
writeFileSync(new URL("src/data/rag-index.json", root), JSON.stringify(index));
console.log(`rag-index.json: ${asks.length} phrasings, ${docs.length} README passages`);
