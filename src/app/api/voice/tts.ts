import { createHash, createHmac, timingSafeEqual } from "node:crypto";
import { quotaWait } from "../ask/pool.ts";

/**
 * Bip's voice: Gemini text-to-speech (the Puck voice).
 * The browser plays it a little fast with the pitch unlocked, which gives the small-fox (chipmunk) sound for free.
 * No Next imports, so scripts/build-voice.mjs uses the same text and ids.
 */

// Each model has its own daily quota per key, so both are used; both speak as Puck.
export const TTS_MODELS = ["gemini-3.8-flash-lite-tts", "gemini-3.8-flash-tts"];
// Bip's voice. Never change it: every stored clip and every live answer must sound like the same fox.
const VOICE = "Puck";

/** The part of an answer Bip says aloud: whole sentences up to about 700 characters, so long answers stay short to hear. */
export function spoken(text: string): string {
  const t = text.replace(/\s+/g, " ").trim();
  if (t.length <= 700) return t;
  const cut = t.slice(0, 700);
  const end = Math.max(cut.lastIndexOf(". "), cut.lastIndexOf("! "), cut.lastIndexOf("? "));
  return end > 200 ? cut.slice(0, end + 1) : cut.replace(/\s\S*$/, "") + "…";
}

/** File name of an answer's pre-made recording in public/voice. */
export const voiceId = (text: string) => createHash("sha256").update(spoken(text)).digest("hex").slice(0, 16);

/**
 * Signs an answer the ask route gave, so the voice route speaks only Bip's own answers and can't be used as a free
 * text-to-speech service on these keys. Empty secret: voice is off.
 */
export function sign(text: string, secret: string): string {
  return secret ? createHmac("sha256", secret).update(text).digest("base64url") : "";
}

export function verify(text: string, sig: unknown, secret: string): boolean {
  if (!secret || typeof sig !== "string") return false;
  const a = Buffer.from(sign(text, secret));
  const b = Buffer.from(sig);
  return a.length === b.length && timingSafeEqual(a, b);
}

/**
 * One speech call. Returns the audio bytes and their type, or the HTTP status that failed (0: timeout or network) with
 * how long Google said to wait.
 */
export async function tts(text: string, key: string, model: string, signal: AbortSignal): Promise<{ audio: ArrayBuffer; type: string } | { status: number; wait: number }> {
  const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`, {
    method: "POST",
    headers: { "Content-Type": "application/json", "x-goog-api-key": key },
    body: JSON.stringify({
      // Plain text only. Transcribing the audio showed every extra word gets read aloud on some calls: a written direction
      // ("Read this as Bip..."), and feeling tags like [cheerful] (in 29 of 206 clips). Puck takes the feeling from the
      // words and punctuation, and Bip's lines are written to be played.
      contents: [{ parts: [{ text: spoken(text) }] }],
      generationConfig: { responseModalities: ["AUDIO"], speechConfig: { voiceConfig: { prebuiltVoiceConfig: { voiceName: VOICE } } } },
    }),
    signal,
    cache: "no-store",
  }).catch(() => null);
  if (!res?.ok) return { status: res?.status ?? 0, wait: res?.status === 429 ? quotaWait(await res.json().catch(() => null)) : 0 };
  const part = (await res.json().catch(() => null))?.candidates?.[0]?.content?.parts?.find((p: { inlineData?: unknown }) => p.inlineData)?.inlineData;
  if (typeof part?.data !== "string") return { status: 0, wait: 0 };
  const bytes = Buffer.from(part.data, "base64");
  // Older models send bare 24 kHz 16-bit PCM; give it a WAV header so browsers can play it.
  if (!String(part.mimeType).includes("wav")) return { audio: wav(bytes).buffer as ArrayBuffer, type: "audio/wav" };
  return { audio: bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.length) as ArrayBuffer, type: "audio/wav" };
}

function wav(pcm: Buffer, rate = 24000) {
  const h = Buffer.alloc(44);
  h.write("RIFF", 0);
  h.writeUInt32LE(36 + pcm.length, 4);
  h.write("WAVEfmt ", 8);
  h.writeUInt32LE(16, 16);
  h.writeUInt16LE(1, 20);
  h.writeUInt16LE(1, 22);
  h.writeUInt32LE(rate, 24);
  h.writeUInt32LE(rate * 2, 28);
  h.writeUInt16LE(2, 32);
  h.writeUInt16LE(16, 34);
  h.write("data", 36);
  h.writeUInt32LE(pcm.length, 40);
  return Buffer.concat([h, pcm]);
}
