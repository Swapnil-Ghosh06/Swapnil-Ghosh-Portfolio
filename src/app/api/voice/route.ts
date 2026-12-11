import { after } from "next/server";
import made from "@/data/voice-index.json";
import { createLimiter, geminiKeys, sameOrigin } from "../ask/guard";
import { createPool } from "../ask/pool";
import { clipUrl, cloud, stored, upload } from "./store";
import { TTS_MODELS, tts, verify, voiceId } from "./tts";

// Speech has a smaller free quota than text, so its caps are tighter. Stored recordings don't count.
const limit = createLimiter({ perMinute: 4, perDay: 40, globalPerDay: 300 });
const pool = createPool();
const MADE = new Set<string>(made); // fixed answers recorded ahead of time (scripts/build-voice.mjs)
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
  if (MADE.has(id)) return link(c ? clipUrl(c, id) : `/voice/${id}.mp3`);
  if (c && (inCloud.has(id) || (await stored(c, id)))) return inCloud.add(id), link(clipUrl(c, id));
  const audio = (a: { audio: ArrayBuffer; type: string }) => new Response(a.audio, { headers: { "Content-Type": a.type, "Cache-Control": "no-store" } });
  const hit = recent.get(id);
  if (hit) return audio(hit);

  const ip = (h.get("x-real-ip") ?? h.get("x-forwarded-for")?.split(",")[0] ?? "unknown").trim();
  const slow = limit(ip);
  if (slow) return resting(slow);

  const tried = new Set<string>();
  let quota = 0;
  // Up to 4 keys, alternating models: the speech quota per key is small, so a refusal usually means "try another key".
  for (let i = 0; i < 4; i++) {
    const model = TTS_MODELS[i % TTS_MODELS.length];
    const k = pool.pick(keys, tried);
    if (!k) break;
    tried.add(k);
    const t0 = Date.now();
    const r = await tts(text, k, model, AbortSignal.any([req.signal, AbortSignal.timeout(20_000)]));
    if (typeof r === "number") {
      console.error(`voice: ${model} failed (${r || "timeout"}) after ${Date.now() - t0} ms`);
      if (r === 429) quota++;
      pool.fail(k, r);
      continue;
    }
    pool.ok(k, Date.now() - t0);
    if (recent.size >= 20) recent.delete(recent.keys().next().value!);
    recent.set(id, r);
    // Stored after the visitor already has the audio, so saving never slows the answer down.
    if (c) after(async () => void ((await upload(c, id, r.audio, r.type)) && inCloud.add(id)));
    return audio(r);
  }
  return quota || !tried.size ? resting() : no(503);
}
