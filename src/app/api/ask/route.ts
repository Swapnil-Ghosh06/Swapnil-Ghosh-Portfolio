import { FAQ } from "@/data/faq";
import { LINKS, ROUTES, SYSTEM } from "@/data/knowledge";
import { SKILLS } from "@/data/portfolio";
import { readme } from "@/data/readmes";
import { STATIONS } from "@/os/music";
import { BLOCKED, OFFLINE, PROJECTS, QUICK, shortVersion, summaryLine } from "./lines";
import { cleanActions, cleanHistory, cleanQuestion, geminiKeys, sameOrigin } from "./guard";
import { createSharedLimiter } from "./shared-limit";
import { closest, mentioned } from "./match";
import { createPool, quotaWait } from "./pool";
import { embedQuery, search } from "./rag";
import { knows, quick } from "./quick";
import { answerSoFar, sseEvents } from "./stream";
import { sign } from "../voice/tts";
import { isOwner } from "../posts/owner";

// Free-tier Gemini keys: the caps protect their daily quota, not money. Cached answers don't count.
const limit = createSharedLimiter("ask", { perMinute: 6, perDay: 60, globalPerDay: 800 });

// Flash-Lite with low thinking (room to reason, still quick); 3.5 Flash took 19-27 s on the free tier, so it is only the
// last try. Answers stream, so what the visitor waits for is the first words, not the whole reply.
// One call at a time, plus one hedge if it stalls: the free tier answers bursts of parallel calls with empty 404s.
const FAST = "gemini-3.1-flash-lite";
const MODEL = "gemini-3.5-flash";
const TRIES = 4;
const FIRST_MS = 12_000; // per call: time allowed until its first words
const HEDGE_MS = 4_000; // no words yet: start one backup call on the next healthiest key
const DEADLINE_MS = 16_000; // no words from any call by then: the visitor gets the verified fallback
const STREAM_MS = 30_000; // a started answer may take this long to finish
const MAX_CHARS = 1500;
const pool = createPool();
const SAME_MEANING = 0.85; // a verified phrasing this close in meaning is answered without the model (calibrated)
const CLOSE_ENOUGH = 0.75; // when the model is unreachable, a looser match still beats a shrug
const RELEVANT = 0.55; // README passages below this similarity aren't worth the model's attention

const SCHEMA = {
  type: "OBJECT",
  properties: {
    answer: { type: "STRING" },
    actions: {
      type: "ARRAY",
      items: {
        type: "OBJECT",
        properties: {
          type: { type: "STRING", enum: ["go", "open", "theme", "music", "copy_email", "confetti"] },
          target: { type: "STRING" },
        },
        required: ["type", "target"],
      },
    },
  },
  required: ["answer", "actions"],
  propertyOrdering: ["answer", "actions"], // answer first, so it can stream before the actions arrive
};

const NAMES = PROJECTS.map((p) => [p.name, p.title.split(":")[0], p.githubUrl?.split("/").pop() ?? ""]);

const ASKS = FAQ.map((f) => f.ask);
const NAV = /\b(show|take|open|go|navigate|bring|play|switch|turn|put|change|launch|visit)\b/i;

// Answers by question, so repeats (and the preset questions) come back instantly and spare the quota.
const cache = new Map<string, { answer: string; actions: unknown; at: number }>();
const CACHE_MS = 6 * 60 * 60 * 1000;

// The signature lets /api/voice speak this exact answer (and nothing else) on these keys.
const voiceSig = (answer: string) => sign(answer, geminiKeys(process.env).join());
const reply = (status: number, answer: string, headers: Record<string, string> = {}, actions: unknown[] = []) =>
  Response.json({ answer, actions, sig: status === 200 ? voiceSig(answer) : "" }, { status, headers: { "Cache-Control": "no-store", ...headers } });
const allowed = (actions: unknown) => cleanActions(actions, { routes: ROUTES, links: LINKS, songs: STATIONS.length });

/** A model answer being streamed: the raw JSON so far, the answer text so far, and a way to read further. */
type Live = { raw: string; text: string; blocked: boolean; more: () => Promise<boolean>; stop: () => void };

/**
 * Opens one streaming model call and reads until the first words of the answer arrive. Returns the live answer, or the
 * HTTP status that failed the call (0: timeout, network or no answer) with how long Google said to wait.
 */
type Fail = { status: number; wait: number };
async function open(model: string, key: string, body: string, signal: AbortSignal): Promise<Live | Fail> {
  const ctl = new AbortController();
  const first = setTimeout(() => ctl.abort(), FIRST_MS);
  const all = setTimeout(() => ctl.abort(), STREAM_MS);
  signal.addEventListener("abort", () => ctl.abort(), { once: true });
  const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:streamGenerateContent?alt=sse`, {
    method: "POST",
    headers: { "Content-Type": "application/json", "x-goog-api-key": key },
    body,
    signal: ctl.signal,
    cache: "no-store",
  }).catch(() => null);
  if (!res?.ok || !res.body) {
    clearTimeout(first);
    clearTimeout(all);
    return { status: res?.status ?? 0, wait: res?.status === 429 ? quotaWait(await res.json().catch(() => null)) : 0 };
  }
  const reader = res.body.getReader();
  const dec = new TextDecoder();
  let buf = "";
  const live: Live = {
    raw: "",
    text: "",
    blocked: false,
    stop: () => (clearTimeout(all), ctl.abort()),
    async more() {
      const { done, value } = await reader.read();
      if (done) return clearTimeout(all), false;
      const { events, rest } = sseEvents(buf + dec.decode(value, { stream: true }));
      buf = rest;
      for (const e of events) {
        let j;
        try {
          j = JSON.parse(e);
        } catch {
          continue;
        }
        if (j?.promptFeedback?.blockReason) live.blocked = true;
        for (const p of j?.candidates?.[0]?.content?.parts ?? []) if (!p.thought && typeof p.text === "string") live.raw += p.text;
      }
      live.text = answerSoFar(live.raw);
      return true;
    },
  };
  try {
    while (!live.text.trim() && !live.blocked && (await live.more()));
  } catch {
    return clearTimeout(first), clearTimeout(all), { status: 0, wait: 0 };
  }
  clearTimeout(first);
  return live.text.trim() || live.blocked ? live : (live.stop(), { status: 0, wait: 0 });
}

/**
 * Ask the model through the key pool: the healthiest key first, one backup call if it stalls, a new key after each
 * failure, and a hard deadline. The first call to start answering wins; the other is cancelled.
 */
function race(keys: string[], body: (model: string) => string): Promise<Live | null> {
  return new Promise((resolve) => {
    const tried = new Set<string>();
    const calls = new Set<AbortController>();
    let done = false;
    let launched = 0;
    const finish = (v: Live | null) => {
      if (done) return v?.stop();
      done = true;
      clearTimeout(hedge);
      clearTimeout(stop);
      for (const c of calls) c.abort();
      resolve(v);
    };
    const launch = () => {
      if (done) return;
      const k = launched < TRIES ? pool.pick(keys, tried) : undefined;
      if (!k) return calls.size || finish(null);
      tried.add(k);
      const model = ++launched === TRIES ? MODEL : FAST;
      const c = new AbortController();
      calls.add(c);
      const t0 = Date.now();
      open(model, k, body(model), c.signal).then((r) => {
        calls.delete(c);
        if (done) {
          if (!("status" in r)) r.stop();
          return pool.drop(k);
        }
        if ("status" in r) {
          console.error(`ask: ${model} failed (${r.status || "timeout/no answer"}) after ${Date.now() - t0} ms`); // the kind of failure only
          pool.fail(k, r.status, r.wait);
          return launch();
        }
        pool.ok(k, Date.now() - t0);
        finish(r);
      });
    };
    const hedge = setTimeout(launch, HEDGE_MS);
    const stop = setTimeout(() => finish(null), DEADLINE_MS);
    launch();
  });
}

/**
 * Streams a live answer to the browser as newline-separated JSON: {"d": "more text"} as it is written, then
 * {"done": true, "actions": [...]} once the model finishes (actions are allowlisted first).
 */
function streamed(live: Live, cacheKey: string, q: string) {
  const enc = new TextEncoder();
  return new Response(
    new ReadableStream({
      async start(out) {
        const send = (o: object) => out.enqueue(enc.encode(JSON.stringify(o) + "\n"));
        let sent = 0;
        const push = () => {
          const text = live.text.slice(0, MAX_CHARS);
          if (text.length > sent) send({ d: text.slice(sent) });
          sent = text.length;
        };
        push();
        try {
          while (sent < MAX_CHARS && (await live.more())) push();
        } catch {
          // cut off mid-answer: keep what arrived
        }
        live.stop();
        push();
        let actions: unknown = [];
        try {
          actions = JSON.parse(live.raw).actions;
        } catch {}
        const answer = live.text.slice(0, MAX_CHARS).trim();
        if (cache.size > 300) cache.delete(cache.keys().next().value!);
        if (answer && cacheKey) cache.set(cacheKey, { answer, actions, at: Date.now() });
        // The page moves only when the visitor asked it to, whatever the model decided.
        const acts = (allowed(actions) as { type: string }[]).filter((a) => NAV.test(q) || (a.type !== "go" && a.type !== "open"));
        send({ done: true, actions: acts, sig: answer ? voiceSig(answer) : "" });
        out.close();
      },
      cancel: () => live.stop(),
    }),
    { headers: { "Content-Type": "application/x-ndjson; charset=utf-8", "Cache-Control": "no-store", "X-Accel-Buffering": "no" } },
  );
}

/** Embeds the question (healthiest key, one retry) and searches the index. Null if embedding fails: search is optional. */
async function lookup(q: string, keys: string[]) {
  const tried = new Set<string>();
  for (let i = 0; i < 2; i++) {
    const k = pool.pick(keys, tried);
    if (!k) return null;
    tried.add(k);
    const t0 = Date.now();
    const v = await embedQuery(q, k, AbortSignal.timeout(2500));
    if (typeof v === "number") {
      pool.fail(k, v);
      continue;
    }
    pool.ok(k, Date.now() - t0);
    return search(v, 40);
  }
  return null;
}

export async function POST(req: Request) {
  const h = req.headers;
  if (!sameOrigin(h.get("origin"), h.get("x-forwarded-host") ?? h.get("host"))) return reply(403, "Ask from the site itself.");
  if (!h.get("content-type")?.startsWith("application/json")) return reply(415, "Send JSON.");
  // A question plus up to 3 earlier turns (cleanHistory caps them) fits well inside 6 KB.
  if (Number(h.get("content-length") ?? 0) > 6144) return reply(413, "That question is too long.");

  const raw = await req.text();
  if (raw.length > 6144) return reply(413, "That question is too long.");
  let body: unknown;
  try {
    body = JSON.parse(raw);
  } catch {
    return reply(400, "Send a question.");
  }
  const q = cleanQuestion(body);
  if (!q) return reply(400, "Ask a question between 2 and 300 characters.");

  const history = cleanHistory(body);
  // A follow-up ("how does it work?") means something different in every conversation, so only fresh questions are cached.
  const key = history.length ? "" : q.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
  const hit = key ? cache.get(key) : undefined;
  if (hit && Date.now() - hit.at < CACHE_MS) return reply(200, hit.answer, {}, allowed(hit.actions));

  // A verified answer that covers the whole question comes back instantly, without spending the quota. Questions that
  // name a project skip it (they get the project's README), and so do requests to go somewhere the answer doesn't.
  const picked = mentioned(q, NAMES).slice(0, 2).map((i) => PROJECTS[i]);
  const known = closest(q, ASKS);
  if (known.exact && !picked.length && (!NAV.test(q) || FAQ[known.i].actions?.length))
    return reply(200, FAQ[known.i].answer, {}, allowed(FAQ[known.i].actions ?? []));
  const skill = !picked.length && knows(q, SKILLS);
  if (skill) return reply(200, skill);
  // "What is CrowdShield?" gets the project's one-line summary at once; "how does it work" style questions still go to
  // the model with the README.
  if (picked.length === 1 && q.split(/\s+/).length <= 6 && /^(what('?s| is| are)|tell me about|about)\b/i.test(q)) {
    return reply(200, summaryLine(picked[0]));
  }

  // The platform sets these on Vercel; the first X-Forwarded-For entry is the client.
  const ip = (h.get("x-real-ip") ?? h.get("x-forwarded-for")?.split(",")[0] ?? "unknown").trim();
  // The signed-in owner is never slowed down on his own site.
  const slow = isOwner(h.get("cookie"), process.env) ? 0 : await limit(ip);
  if (slow) return reply(429, "Whoa, my ears are ringing! Give me a minute, or email Swapnil directly.", { "Retry-After": String(slow) });

  // One embedding call: a paraphrase of a verified question gets its answer at once; otherwise the README passages that
  // match the question (and any project it names) go to the model with it.
  const keys = geminiKeys(process.env);
  // A follow-up is searched together with the question before it, so "how does it work?" finds the right project.
  const last = history.at(-1);
  const found = await lookup(last ? `${last.q} ${q}` : q, keys);
  if (found && !last && found.faq.score >= SAME_MEANING && !picked.length && (!NAV.test(q) || FAQ[found.faq.f].actions?.length))
    return reply(200, FAQ[found.faq.f].answer, {}, allowed(FAQ[found.faq.f].actions ?? []));
  let passages = found?.passages.filter((p) => p.score >= RELEVANT || picked.some((n) => p.t.startsWith(n.name + " "))).slice(0, 6) ?? [];
  // No search (embedding failed) but a named project: read its README live instead.
  if (!found && picked.length) {
    const live = await Promise.all(picked.map(async (p) => (p.githubUrl ? `${p.name} (from its README): ${await readme(p.githubUrl)}` : "")));
    passages = live.filter((t) => !t.endsWith("null") && t).map((t) => ({ t, score: 1 }));
  }
  const context = passages.length ? `<notes>\n${passages.map((p) => p.t).join("\n\n")}\n</notes>` : "";

  const live = await race(keys, (model) =>
    JSON.stringify({
      systemInstruction: { parts: [{ text: SYSTEM }] },
      contents: [
        // Earlier turns as the browser sent them (cleaned, capped): context only, the rules above still apply.
        ...history.flatMap((t) => [
          { role: "user", parts: [{ text: `<question>${t.q}</question>` }] },
          { role: "model", parts: [{ text: JSON.stringify({ answer: t.a, actions: [] }) }] },
        ]),
        { role: "user", parts: [{ text: `${context}\n<question>${q}</question>` }] },
      ],
      generationConfig: {
        responseMimeType: "application/json",
        responseSchema: SCHEMA,
        maxOutputTokens: 1200, // thinking counts toward this too
        thinkingConfig: { thinkingLevel: "low" },
      },
    }),
  );
  if (live?.blocked) return live.stop(), reply(200, BLOCKED);
  if (live) return streamed(live, key, q);

  // The model is unreachable: still answer something true, without nagging. A named project gets its summary, a request
  // to do something gets the quick action, then the closest verified answer, then the best README passage.
  if (picked.length) {
    return reply(200, shortVersion(picked[0]));
  }
  const quickly = quick(q, QUICK);
  if (quickly && (NAV.test(q) || known.score < 0.6)) return reply(200, quickly.answer, {}, allowed(quickly.actions));
  if (found && found.faq.score >= CLOSE_ENOUGH) return reply(200, FAQ[found.faq.f].answer, {}, allowed(FAQ[found.faq.f].actions ?? []));
  if (known.score >= 0.6) return reply(200, FAQ[known.i].answer, {}, allowed(FAQ[known.i].actions ?? []));
  const note = passages[0];
  if (note && note.score >= 0.62) {
    const [name, text] = note.t.split(" (from its README): ");
    return reply(200, `From his notes on ${name}: ${text.replace(/\s+/g, " ").slice(0, 320).replace(/\s\S*$/, "")}…`);
  }
  return reply(200, OFFLINE);
}
