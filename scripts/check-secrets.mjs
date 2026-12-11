// Runs after `next build`. Fails the build if an API key, a key's env name, or the assistant's knowledge text
// ended up in anything a browser can download: the static JS/CSS and the prerendered pages.
import { readFileSync, readdirSync, existsSync } from "node:fs";
import { join } from "node:path";

const env = { ...process.env };
if (existsSync(".env.local"))
  for (const line of readFileSync(".env.local", "utf8").split("\n")) {
    const m = /^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/.exec(line);
    if (m) env[m[1]] ??= m[2].replace(/^["']|["']$/g, "");
  }

const needles = [
  ...Object.entries(env)
    // Host-set vars (Vercel, Turbo) hold public values like "NEXT_PUBLIC_VERCEL_", not secrets.
    .filter(([k, v]) => /KEY|SECRET|TOKEN/.test(k) && !/^(VERCEL|TURBO|NX)_/.test(k) && v && v.length >= 16)
    .map(([k, v]) => [v, `the value of ${k}`]),
  // The Cloudinary setting holds its API secret between ":" and "@"; check the whole line and the secret alone.
  ...(env.CLOUDINARY_URL ? [[env.CLOUDINARY_URL, "the value of CLOUDINARY_URL"], [/:([^:@]+)@/.exec(env.CLOUDINARY_URL)?.[1] ?? env.CLOUDINARY_URL, "the Cloudinary API secret"]] : []),
  ["GEMINI_API_KEY", "a Gemini key name"],
  ["generativelanguage.googleapis.com", "the Gemini endpoint"],
  ["[only if asked]", "the assistant's knowledge text"],
  ["Kathiyawadi", "the assistant's knowledge text"],
];

const files = [];
const walk = (dir, keep) => {
  if (!existsSync(dir)) return;
  for (const e of readdirSync(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory()) walk(p, keep);
    else if (keep(p)) files.push(p);
  }
};
walk(".next/static", () => true);
walk(".next/server/app", (p) => /\.(html|rsc|body|meta)$/.test(p));
if (!files.length) {
  console.error("check-secrets: no build output found. Run `next build` first.");
  process.exit(1);
}

let bad = 0;
for (const f of files) {
  const text = readFileSync(f, "latin1");
  for (const [needle, what] of needles)
    if (text.includes(needle)) {
      console.error(`check-secrets: ${what} is in ${f}`);
      bad++;
    }
}
if (bad) process.exit(1);
console.log(`check-secrets: ${files.length} browser files clean (${needles.length} checks).`);
