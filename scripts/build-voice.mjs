// Records Bip's voice for every fixed answer (the verified answers in faq.ts, the instant answers in quick.ts, the
// skill and project lines), so those play instantly and spend no speech quota. Re-run after changing any of them:
//   node scripts/build-voice.mjs        (needs ffmpeg; keys from .env.local, never printed)
//
// With CLOUDINARY_URL in .env.local, every clip is uploaded to Cloudinary and the local copy deleted, so the
// recordings never live on this machine or in the repo. Without it, they stay in public/voice as 32 kbps mp3s.
// Either way src/data/voice-index.json lists the ids /api/voice may link to. Existing clips are reused, never re-voiced.

import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { register } from "node:module";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const root = new URL("..", import.meta.url);
// The app's files import "@/..." and extensionless siblings ("./portfolio"); resolve both to .ts files.
register(
  "data:text/javascript," +
    encodeURIComponent(`const src = ${JSON.stringify(new URL("src/", root).href)};
export async function resolve(s, c, next) {
  if (s.startsWith("@/")) s = src + s.slice(2);
  try { return await next(s, c); } catch (e) { if (/^(\\.|file:)/.test(s) && !/\\.\\w+$/.test(s)) return next(s + ".ts", c); throw e; }
}`),
);
const at = (p) => import(new URL(p, root));
const { FAQ } = await at("src/data/faq.ts");
const { SKILLS } = await at("src/data/portfolio.ts");
const { PROJECTS, QUICK, BLOCKED, OFFLINE, summaryLine, shortVersion } = await at("src/app/api/ask/lines.ts");
const { quick, knows } = await at("src/app/api/ask/quick.ts");
const { TTS_MODELS, tts, voiceId } = await at("src/app/api/voice/tts.ts");
const { cloud, stored, upload } = await at("src/app/api/voice/store.ts");

const env = Object.fromEntries(
  readFileSync(new URL(".env.local", root), "utf8")
    .split("\n")
    .map((l) => /^([A-Z0-9_]+)=(.+)$/.exec(l.trim()))
    .filter(Boolean)
    .map((m) => [m[1], m[2].trim()]),
);
const keys = Object.entries(env)
  .filter(([k]) => /^GEMINI_API_KEY_\d+$/.test(k))
  .map(([, v]) => v);
if (!keys.length) throw new Error("No GEMINI_API_KEY_n in .env.local");
const c = cloud(env);

// Every answer Bip can give without the model. quick() picks one of two greetings at random, so ask it a few times.
const probes = [
  ...Array(12).fill("hi"),
  ...["who are you", "how do i contact him", "resume", "github", "linkedin", "play music", "dark mode", "light mode"],
  ...["experience", "internship", "college", "hackathons", "skills", "where is he based", "projects"],
  ...QUICK.cases.map((s) => s.slug),
];
const answers = new Set([
  ...FAQ.map((f) => f.answer),
  ...probes.map((q) => quick(q, QUICK)?.answer).filter(Boolean),
  ...SKILLS.flatMap(([, names]) => names.replace(/\s*\([^)]*\)/g, "").split(", ").map((n) => knows(`does he know ${n}`, SKILLS))).filter(Boolean),
  ...PROJECTS.flatMap((p) => [summaryLine(p), shortVersion(p)]),
  BLOCKED,
  OFFLINE,
]);

const dir = new URL("public/voice/", root);
mkdirSync(dir, { recursive: true });
const mp3 = (wav, out) => execFileSync("ffmpeg", ["-loglevel", "error", "-y", "-i", wav, "-ac", "1", "-b:a", "32k", fileURLToPath(out)]);
const ids = [];
const retry = []; // voiced but not uploaded: kept locally so the next run uploads it without voicing again
let k = 0;
let voiced = 0;
for (const text of answers) {
  const id = voiceId(text);
  const file = new URL(`${id}.mp3`, dir);
  if (c && !existsSync(file) && (await stored(c, id))) {
    ids.push(id);
    continue;
  }
  if (!existsSync(file)) {
    // Each key gets a turn; a refusal (quota, bad key) moves to the next one.
    for (let tries = 0; tries < keys.length * TTS_MODELS.length && !existsSync(file); tries++, k++) {
      const model = TTS_MODELS[tries % TTS_MODELS.length];
      const r = await tts(text, keys[k % keys.length], model, AbortSignal.timeout(40_000));
      if (typeof r === "number") continue;
      const wav = join(tmpdir(), `bip-${id}.wav`);
      writeFileSync(wav, Buffer.from(r.audio));
      mp3(wav, file);
      rmSync(wav);
      voiced++;
    }
    if (!existsSync(file)) {
      console.log(`FAILED (no quota left?) ${text.slice(0, 50)}…`);
      continue;
    }
  }
  if (c) {
    if (!(await upload(c, id, readFileSync(file), "audio/mpeg"))) {
      console.log(`upload FAILED ${id}, kept locally for the next run`);
      retry.push(id);
      continue;
    }
    rmSync(file);
  }
  ids.push(id);
}
// Old clips of answers that changed or went away.
const keep = new Set([...ids, ...retry].map((id) => `${id}.mp3`));
for (const f of readdirSync(dir)) if (f.endsWith(".mp3") && !keep.has(f)) rmSync(new URL(f, dir));
writeFileSync(new URL("src/data/voice-index.json", root), JSON.stringify(ids) + "\n");
console.log(`${ids.length}/${answers.size} answers have a voice (${voiced} newly voiced) ${c ? "in Cloudinary" : "in public/voice"}`);
