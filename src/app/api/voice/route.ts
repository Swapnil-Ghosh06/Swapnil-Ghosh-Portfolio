import { after } from "next/server";
import made from "@/data/voice-index.json";
import { geminiKeys, sameOrigin } from "../ask/guard";
import { createSharedLimiter } from "../ask/shared-limit";
import { createPool } from "../ask/pool";
import { isOwner } from "../posts/owner";
import { clipUrl, cloud, stored, upload } from "./store";
import { TTS_MODELS, tts, verify, voiceId } from "./tts";

// Speech has a smaller free quota than text, so its caps are tighter. Stored recordings don't count.
const limit = createSharedLimiter("voice", { perMinute: 4, perDay: 40, globalPerDay: 300 });
const pool = createPool();
// Fixed answers recorded ahead of time (scripts/build-voice.mjs), by where each clip lives.
const IN_CLOUD = new Set<string>(made.cloud);
const LOCAL = new Set<string>(made.local);
const inCloud = new Set<string>(); // live recordings this server already knows are stored
const recent = new Map<string, { audio: ArrayBuffer; type: string }>(); // the last few voiced answers, by id

const no = (status: number) => new Response(null, { status, headers: { "Cache-Control": "no-store" } });
const link = (url: string) => Response.json({ url }, { headers: { "Cache-Control": "no-store" } });
// Out of speech quota (or over the caps): the page says Bip's voice is resting instead of failing silently.
const resting = (retry = 600) => Response.json({ rest: true }, { status: 503, headers: { "Cache-Control": "no-store", "Retry-After": String(retry) } });

/**
 * Speaks one of Bip's own answers: {text, sig} where sig came from /api/ask. Answers with a stored recording get its
 * link ({url}); anything else is voiced now and returned as audio, then stored in the background for next time.
 */
export async function POST(req: Request) {
  const h = req.headers;
  if (!sameOrigin(h.get("origin"), h.get("x-forwarded-host") ?? h.get("host"))) return no(403);
  if (!h.get("content-type")?.startsWith("application/json")) return no(415);
  const raw = await req.text();
  if (raw.length > 4096) return no(413);
  let body: { text?: unknown; sig?: unknown };
  try {
    body = JSON.parse(raw);
  } catch {
    return no(400);
  }
  const keys = geminiKeys(process.env);
  const text = body?.text;
  if (typeof text !== "string" || text.length > 1500 || !verify(text, body.sig, keys.join())) return no(403);

  const id = voiceId(text);
  const c = cloud(process.env);
  if (c && IN_CLOUD.has(id)) return link(clipUrl(c, id));
  if (LOCAL.has(id)) return link(`/voice/${id}.mp3`);
  if (c && (inCloud.has(id) || (await stored(c, id)))) return inCloud.add(id), link(clipUrl(c, id));
  const audio = (a: { audio: ArrayBuffer; type: string }) => new Response(a.audio, { headers: { "Content-Type": a.type, "Cache-Control": "no-store" } });
  const hit = recent.get(id);
  if (hit) return audio(hit);

  const ip = (h.get("x-real-ip") ?? h.get("x-forwarded-for")?.split(",")[0] ?? "unknown").trim();
  // The signed-in owner is never slowed down on his own site.
  const slow = isOwner(h.get("cookie"), process.env) ? 0 : await limit(ip);
  if (slow) return resting(slow);

  // Each model has its own quota on each key, so the pool tracks every model+key pair. A pair out of its daily quota
  // rests until the reset and isn't asked again; the rest are tried in turn (a refusal takes ~0.1 s) until one speaks.
  const pairs = TTS_MODELS.flatMap((m) => keys.map((k) => `${m} ${k}`));
  const tried = new Set<string>();
  let quota = 0;
  for (let i = 0; i < 8; i++) {
    const pair = pool.pick(pairs, tried);
    if (!pair) break;
    tried.add(pair);
    const [model, k] = pair.split(" ");
    const t0 = Date.now();
    const r = await tts(text, k, model, AbortSignal.any([req.signal, AbortSignal.timeout(20_000)]));
    if ("status" in r) {
      console.error(`voice: ${model} failed (${r.status || "timeout"}) after ${Date.now() - t0} ms`);
      if (r.status === 429) quota++;
      pool.fail(pair, r.status, r.wait);
      continue;
    }
    pool.ok(pair, Date.now() - t0);
    if (recent.size >= 20) recent.delete(recent.keys().next().value!);
    recent.set(id, r);
    // Stored after the visitor already has the audio, so saving never slows the answer down.
    if (c) after(async () => void ((await upload(c, id, r.audio, r.type)) && inCloud.add(id)));
    return audio(r);
  }
  // Nothing left to try (every pair resting) or only quota refusals: Bip's voice is resting.
  return quota || !tried.size ? resting() : no(503);
}
