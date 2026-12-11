/** Abuse limits and input checks for /api/ask, kept free of Next/SDK imports so they can be tested directly. */

type Count = { n: number; since: number };
const MINUTE = 60_000;
const DAY = 86_400_000;

// shortcut: counts live in this server process only, so each serverless instance keeps its own and a cold start
// resets them. The daily global cap still bounds spend per instance. Used directly only as the fallback for
// createSharedLimiter (shared-limit.ts), which keeps the counts in Upstash Redis when it is configured.
export function createLimiter(o: { perMinute: number; perDay: number; globalPerDay: number }, now = Date.now) {
  const minute = new Map<string, Count>();
  const day = new Map<string, Count>();
  let global: Count = { n: 0, since: now() };

  const bump = (m: Map<string, Count>, key: string, windowMs: number, t: number) => {
    let c = m.get(key);
    if (!c || t - c.since >= windowMs) m.set(key, (c = { n: 0, since: t }));
    return c;
  };

  /** Counts one request. Returns seconds to wait when over a limit, or 0 when allowed. */
  return function check(ip: string): number {
    const t = now();
    if (minute.size > 10_000) minute.clear(); // a flood of fresh IPs can't grow memory without bound
    if (day.size > 10_000) day.clear();
    if (t - global.since >= DAY) global = { n: 0, since: t };
    const m = bump(minute, ip, MINUTE, t);
    const d = bump(day, ip, DAY, t);
    if (global.n >= o.globalPerDay) return Math.ceil((global.since + DAY - t) / 1000);
    if (d.n >= o.perDay) return Math.ceil((d.since + DAY - t) / 1000);
    if (m.n >= o.perMinute) return Math.ceil((m.since + MINUTE - t) / 1000);
    m.n++;
    d.n++;
    global.n++;
    return 0;
  };
}

/** The visitor's question as plain text, or null when it isn't a usable question. */
export function cleanQuestion(body: unknown): string | null {
  if (!body || typeof body !== "object") return null;
  const q = (body as { q?: unknown }).q;
  if (typeof q !== "string") return null;
  // No control characters, and no angle brackets so the text can't close the <question> tag it is wrapped in.
  const s = q.replace(/[\u0000-\u001f\u007f<>]/g, " ").replace(/\s+/g, " ").trim();
  return s.length >= 2 && s.length <= 300 ? s : null;
}

/**
 * The conversation so far, as the browser sent it: at most the last 3 turns, each question cleaned like a new one and
 * each answer cut to 800 characters. It is untrusted context for the model, never instructions.
 */
export function cleanHistory(body: unknown): { q: string; a: string }[] {
  const h = (body as { history?: unknown } | null)?.history;
  if (!Array.isArray(h)) return [];
  const out: { q: string; a: string }[] = [];
  for (const t of h.slice(-3)) {
    const q = cleanQuestion(t);
    const a = typeof t?.a === "string" ? t.a.replace(/[\u0000-\u001f\u007f<>]/g, " ").replace(/\s+/g, " ").trim().slice(0, 800) : "";
    if (q && a) out.push({ q, a });
  }
  return out;
}

/** True only for a browser request from this same site. Non-browser clients can fake it; the rate limit covers them. */
export function sameOrigin(origin: string | null, host: string | null): boolean {
  if (!origin || !host) return false;
  try {
    return new URL(origin).host === host;
  } catch {
    return false;
  }
}

export type Action = { type: "go" | "open" | "theme" | "music" | "copy_email" | "confetti"; target: string };
const THEMES = new Set(["mat", "graphite", "paper"]);

/**
 * Keeps only the site actions the model is allowed to ask for, at most 2. The model's output is untrusted:
 * paths must be known pages, links are looked up by id here (the model never supplies a URL), and anything
 * else is dropped.
 */
export function cleanActions(raw: unknown, o: { routes: Set<string>; links: Record<string, string>; songs: number }): Action[] {
  if (!Array.isArray(raw)) return [];
  const out: Action[] = [];
  for (const a of raw.slice(0, 4)) {
    const type = a?.type;
    const target = typeof a?.target === "string" ? a.target.trim() : "";
    if (type === "go" && o.routes.has(target)) out.push({ type, target });
    else if (type === "open" && Object.hasOwn(o.links, target)) out.push({ type, target: o.links[target] });
    else if (type === "theme" && THEMES.has(target)) out.push({ type, target });
    else if (type === "music" && (["play", "pause", "next"].includes(target) || (/^\d+$/.test(target) && +target < o.songs)))
      out.push({ type, target });
    else if (type === "copy_email" || type === "confetti") out.push({ type, target: "" });
  }
  return out.slice(0, 2);
}

/** Gemini keys from GEMINI_API_KEY_1, _2, ... in number order. Empty values are skipped. */
export function geminiKeys(env: Record<string, string | undefined>): string[] {
  return Object.entries(env)
    .map(([k, v]) => [Number(/^GEMINI_API_KEY_(\d+)$/.exec(k)?.[1]), v?.trim()] as const)
    .filter(([n, v]) => n > 0 && v)
    .sort((a, b) => a[0] - b[0])
    .map(([, v]) => v!);
}

