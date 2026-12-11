import { createHash } from "node:crypto";
import { createLimiter } from "./guard.ts";

type Limits = { perMinute: number; perDay: number; globalPerDay: number };

/** Upstash's REST endpoint and token (names from the Upstash console, or the Vercel marketplace's KV_* names). */
export function redisConfig(env: Record<string, string | undefined> = process.env) {
  const url = env.UPSTASH_REDIS_REST_URL ?? env.KV_REST_API_URL;
  const token = env.UPSTASH_REDIS_REST_TOKEN ?? env.KV_REST_API_TOKEN;
  return url?.startsWith("https://") && token ? { url, token } : null;
}

// One round trip, atomic: per-visitor minute and day counters first; the site-wide counter only moves when the
// visitor is within their own limits, so one blocked attacker can't use up everyone else's daily budget.
const SCRIPT = `
local function hit(k, ttl) local n = redis.call('INCR', k) if n == 1 then redis.call('EXPIRE', k, ttl) end return n end
if hit(KEYS[1], 60) > tonumber(ARGV[1]) then return redis.call('TTL', KEYS[1]) end
if hit(KEYS[2], 86400) > tonumber(ARGV[2]) then return redis.call('TTL', KEYS[2]) end
if hit(KEYS[3], 86400) > tonumber(ARGV[3]) then return redis.call('TTL', KEYS[3]) end
return 0`;

/**
 * A rate limiter shared by every server instance (Upstash Redis), so limits hold however many copies Vercel runs.
 * Visitor IPs are stored only as a short hash. Without Redis configured, or if Redis is unreachable, it falls back
 * to the per-instance in-memory limiter. Returns seconds to wait when over a limit, or 0 when allowed.
 */
export function createSharedLimiter(name: string, o: Limits, env = process.env, fetcher: typeof fetch = fetch) {
  const local = createLimiter(o);
  return async function check(ip: string): Promise<number> {
    const r = redisConfig(env);
    if (!r) return local(ip);
    const who = createHash("sha256").update(`${name}:${ip}`).digest("hex").slice(0, 20);
    try {
      const res = await fetcher(r.url, {
        method: "POST",
        headers: { Authorization: `Bearer ${r.token}` },
        body: JSON.stringify(["EVAL", SCRIPT, 3, `rl:${name}:m:${who}`, `rl:${name}:d:${who}`, `rl:${name}:g`, o.perMinute, o.perDay, o.globalPerDay]),
        signal: AbortSignal.timeout(1500),
        cache: "no-store",
      });
      const { result } = (await res.json()) as { result?: unknown };
      if (!res.ok || typeof result !== "number") return local(ip);
      return result > 0 ? result : result < 0 ? 60 : 0; // TTL -1 (no expiry set) can't happen in the script; be safe anyway
    } catch {
      return local(ip);
    }
  };
}
