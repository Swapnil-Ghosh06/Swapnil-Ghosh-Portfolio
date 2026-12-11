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
const { createPool } = await at("src/app/api/ask/pool.ts");
const { PERFORM_PROMPT, faithful } = await at("src/app/api/voice/perform.ts");
const DRY = process.argv.includes("--dry"); // print the performed lines, record nothing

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
const ids = []; // clips in Cloudinary
const local = []; // clips in public/voice // voiced but not uploaded: kept locally so the next run uploads it without voicing again
// Every model+key pair has its own daily quota; a pair that runs out rests until the reset and isn't asked again.
const pool = createPool();
const pairs = TTS_MODELS.flatMap((m) => keys.map((key) => `${m} ${key}`));
let voiced = 0;

// The line as Bip performs it (see perform.ts). Up to 3 tries for a rewrite that keeps every fact; else the line itself.
const textPool = createPool();
const REACTIONS = ["none", "Ooh", "Oh!", "Hehe", "none", "Ta-da", "Psst", "Wow", "none", "Aha"];
let nth = 0;
async function perform(line) {
  const hint = REACTIONS[nth++ % REACTIONS.length];
  for (const tried = new Set(); tried.size < 3; ) {
    const key = textPool.pick(keys, tried);
    if (!key) break;
    tried.add(key);
    const res = await fetch("https://generativelanguage.googleapis.com/v1beta/models/gemini-3.1-flash-lite:generateContent", {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-goog-api-key": key },
      body: JSON.stringify({ systemInstruction: { parts: [{ text: PERFORM_PROMPT }] }, contents: [{ parts: [{ text: `Suggested reaction: ${hint}\nLine: ${line}` }] }], generationConfig: { temperature: 0.9, maxOutputTokens: 400, thinkingConfig: { thinkingLevel: "minimal" } } }),
      signal: AbortSignal.timeout(15_000),
    }).catch(() => null);
    if (!res?.ok) {
      textPool.fail(key, res?.status ?? 0);
      continue;
    }
    textPool.ok(key, 1);
    const out = (await res.json()).candidates?.[0]?.content?.parts?.map((p) => p.text ?? "").join("").trim().replace(/^"|"$/g, "");
    if (faithful(line, out)) return out;
  }
  return line;
}
for (const text of answers) {
  const id = voiceId(text);
  const file = new URL(`${id}.mp3`, dir);
  if (c && !existsSync(file) && (await stored(c, id))) {
    ids.push(id);
    continue;
  }
  if (!existsSync(file)) {
    const said = await perform(text);
    if (DRY) {
      console.log(`${said === text ? "SAME" : "LIVELY"}  ${said}`);
      continue;
    }
    for (const tried = new Set(); !existsSync(file); ) {
      const pair = pool.pick(pairs, tried);
      if (!pair) break; // every pair is resting: no quota left today
      tried.add(pair);
      const [model, key] = pair.split(" ");
      const r = await tts(said, key, model, AbortSignal.timeout(40_000));
      if ("status" in r) {
        pool.fail(pair, r.status, r.wait);
        continue;
      }
      pool.ok(pair, 1);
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
  if (c && (await upload(c, id, readFileSync(file), "audio/mpeg"))) {
    rmSync(file);
    ids.push(id);
  } else {
    if (c) console.log(`upload FAILED ${id}, kept in public/voice (the next run retries)`);
    local.push(id);
  }
}
// Old clips of answers that changed or went away.
const keep = new Set(local.map((id) => `${id}.mp3`));
for (const f of readdirSync(dir)) if (f.endsWith(".mp3") && !keep.has(f)) rmSync(new URL(f, dir));
if (DRY) process.exit(0);
writeFileSync(new URL("src/data/voice-index.json", root), JSON.stringify({ cloud: ids, local }) + "\n");
console.log(`${ids.length + local.length}/${answers.size} answers have a voice (${voiced} newly voiced): ${ids.length} in Cloudinary, ${local.length} in public/voice`);
