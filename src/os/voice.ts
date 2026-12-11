/**
 * Bip's voice in the browser. Off until the visitor turns it on (remembered in localStorage). Plays the server's
 * recording (a stored clip's link, or fresh audio) a little fast with the pitch unlocked: that is the small-fox sound.
 * While it plays, `voiceLevel()` gives its loudness so Bip's mouth can follow the words.
 */

const KEY = "bip-voice";
const RATE = 1.18;
let on = false;
let player: HTMLAudioElement | null = null;
let url = "";
let ask: AbortController | null = null;
let ctx: AudioContext | null = null;
let meter: AnalyserNode | null = null;
const samples = new Uint8Array(256);
const subs = new Set<() => void>();

export const voiceOn = () => on;
export function subscribeVoice(f: () => void) {
  if (!subs.size) on = localStorage.getItem(KEY) === "1";
  subs.add(f);
  return () => void subs.delete(f);
}
export function setVoice(v: boolean) {
  on = v;
  localStorage.setItem(KEY, v ? "1" : "0");
  if (v) wake();
  else hush();
  subs.forEach((f) => f());
}

// The loudness meter needs an AudioContext, which browsers only start from a click: the speaker button is one.
function wake() {
  try {
    ctx ??= new AudioContext();
    void ctx.resume();
  } catch {
    ctx = null;
  }
}

/** How loud Bip is right now, 0 (silent or not speaking) to about 1. */
export function voiceLevel(): number {
  if (!meter || !player || player.paused) return 0;
  meter.getByteTimeDomainData(samples);
  let sum = 0;
  for (const s of samples) sum += (s - 128) ** 2;
  return Math.min(1, Math.sqrt(sum / samples.length) / 40);
}

/** Stops whatever Bip is saying. */
export function hush() {
  ask?.abort();
  ask = null;
  player?.pause();
  player = null;
  meter?.disconnect();
  meter = null;
  if (url) URL.revokeObjectURL(url);
  url = "";
}

/**
 * Says one of Bip's signed answers. Resolves when he stops talking: "rest" when his voice is out of quota for now,
 * "done" otherwise (also when voice is off or anything fails: the answer is on screen anyway).
 */
export async function speak(text: string, sig: string): Promise<"done" | "rest"> {
  hush();
  if (!on || !sig || !text) return "done";
  const ctl = (ask = new AbortController());
  try {
    const res = await fetch("/api/voice", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ text, sig }), signal: ctl.signal });
    if (res.status === 503 || res.status === 429) return (await res.json().catch(() => null))?.rest ? "rest" : "done";
    if (!res.ok || ctl.signal.aborted) return "done";
    let src: string;
    if (res.headers.get("content-type")?.includes("json")) {
      const j = await res.json();
      if (typeof j?.url !== "string" || !/^(\/voice\/|https:\/\/res\.cloudinary\.com\/)/.test(j.url)) return "done";
      src = j.url;
    } else src = url = URL.createObjectURL(await res.blob());
    if (ctl.signal.aborted) return "done";
    const a = (player = new Audio());
    a.crossOrigin = "anonymous"; // the stored clips send CORS headers, so the meter may read them
    a.src = src;
    a.preservesPitch = false;
    a.playbackRate = RATE;
    // Through the meter only while the context runs: a suspended context would play nothing at all.
    if (ctx?.state === "running") {
      meter = ctx.createAnalyser();
      meter.fftSize = 256;
      ctx.createMediaElementSource(a).connect(meter).connect(ctx.destination);
    }
    await new Promise<void>((done) => {
      a.onended = a.onerror = a.onpause = () => done();
      a.play().catch(() => done());
    });
  } catch {
    // no voice this time
  }
  return "done";
}
