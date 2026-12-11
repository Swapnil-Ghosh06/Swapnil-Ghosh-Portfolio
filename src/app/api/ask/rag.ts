// Bip's search over src/data/rag-index.json (built by scripts/build-rag.mjs): the visitor's question is embedded once,
// then compared with every verified-answer phrasing and every README passage. Vectors are unit length, stored as
// 8-bit numbers, so similarity is a dot product scaled back by 127².

import index from "@/data/rag-index.json" with { type: "json" };

const decode = (b64: string) => new Int8Array(Buffer.from(b64, "base64"));
const ASKS = index.asks.map((a) => ({ f: a.f, v: decode(a.v) }));
const DOCS = index.docs.map((d) => ({ t: d.t, v: decode(d.v) }));

function dot(a: Int8Array, b: Int8Array) {
  let s = 0;
  for (let i = 0; i < a.length; i++) s += a[i] * b[i];
  return s / (127 * 127);
}

/** Embeds the question the way the index embedded its questions. Null on any failure: search is optional. */
export async function embedQuery(q: string, key: string, signal: AbortSignal): Promise<Int8Array | number> {
  const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${index.model}:embedContent`, {
    method: "POST",
    headers: { "Content-Type": "application/json", "x-goog-api-key": key },
    body: JSON.stringify({ content: { parts: [{ text: q }] }, taskType: "QUESTION_ANSWERING", outputDimensionality: index.dims }),
    signal,
    cache: "no-store",
  }).catch(() => null);
  if (!res?.ok) return res?.status ?? 0;
  const values: number[] | undefined = (await res.json().catch(() => null))?.embedding?.values;
  if (!values?.length) return 0;
  const n = Math.hypot(...values) || 1;
  return Int8Array.from(values, (x) => Math.round((x / n) * 127));
}

/** The verified answer whose phrasing is closest in meaning, and the README passages most related to the question. */
export function search(qv: Int8Array, docs = 5) {
  let best = { f: -1, score: 0 };
  for (const a of ASKS) {
    const s = dot(qv, a.v);
    if (s > best.score) best = { f: a.f, score: s };
  }
  const passages = DOCS.map((d) => ({ t: d.t, score: dot(qv, d.v) }))
    .sort((a, b) => b.score - a.score)
    .slice(0, docs);
  return { faq: best, passages };
}
