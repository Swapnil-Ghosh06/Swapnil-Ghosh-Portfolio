import { createHash, createHmac, timingSafeEqual } from "node:crypto";

/**
 * Owner-only posting on /updates. The owner signs in with OWNER_SECRET (in .env.local and the host's env vars);
 * the server then sets an httpOnly cookie, so visitors can read posts but never add any. The cookie is signed with
 * OWNER_COOKIE_KEY (a long random key) plus the password, so a short, memorable password can't be used to forge it.
 * Changing either signs every device out. No Next imports, so it can be tested directly.
 */

export const COOKIE = "sg_owner";
export const MAX_AGE = 30 * 86_400; // seconds

const same = (a: string, b: string) => timingSafeEqual(createHash("sha256").update(a).digest(), createHash("sha256").update(b).digest());

/** The owner password and the cookie-signing key, or null when sign-in isn't safely set up (posting is then off). */
export function ownerKeys(env: Record<string, string | undefined>): { password: string; signing: string } | null {
  const password = env.OWNER_SECRET?.trim();
  const key = env.OWNER_COOKIE_KEY?.trim() ?? "";
  if (!password || password.length < 8) return null;
  // Guessing is capped by the login rate limits; offline cracking of a cookie isn't, so a short password needs the long key.
  if (key.length < 32 && password.length < 16) return null;
  return { password, signing: `${key}:${password}` };
}

export const passwordOk = (secret: string, given: unknown) => typeof given === "string" && given.length <= 200 && same(given.trim(), secret);

/** "<expiry>.<hmac>": proves the owner signed in, until the expiry (unix seconds). */
export const token = (secret: string, exp: number) => `${exp}.${createHmac("sha256", secret).update(`owner:${exp}`).digest("hex")}`;

export function validToken(secret: string, raw: string | undefined, now = Date.now() / 1000): boolean {
  if (!raw || raw.length > 200) return false;
  const exp = Number(raw.split(".")[0]);
  return Number.isInteger(exp) && exp > now && same(raw, token(secret, exp));
}

export function readCookie(header: string | null, name = COOKIE): string | undefined {
  for (const part of header?.split(";") ?? []) {
    const [k, ...v] = part.trim().split("=");
    if (k === name) return v.join("=");
  }
}

export function isOwner(cookieHeader: string | null, env: Record<string, string | undefined>): boolean {
  const k = ownerKeys(env);
  return !!k && validToken(k.signing, readCookie(cookieHeader));
}

const text = (v: unknown, max: number) =>
  typeof v === "string" ? v.replace(/[\u0000-\u001f\u007f<>]/g, " ").replace(/\s+/g, " ").trim().slice(0, max) : "";

/** A https link on one of the allowed sites, "" when left empty, or null when it's anything else. */
export function cleanLink(v: unknown, hosts: string[]): string | null {
  if (typeof v !== "string" || !v.trim()) return "";
  try {
    const u = new URL(v.trim());
    const h = u.hostname.toLowerCase();
    if (u.protocol !== "https:" || u.username || u.password || !hosts.some((d) => h === d || h.endsWith(`.${d}`))) return null;
    return u.toString();
  } catch {
    return null;
  }
}

export type NewPost = { title: string; what: string; tag?: string; url?: string; github?: string };

/** The owner's form, checked: the post, or a message saying what to fix. */
export function cleanPost(f: Record<string, unknown>): NewPost | string {
  const title = text(f.title, 90);
  if (!title) return "Give the post a title.";
  const url = cleanLink(f.url, ["linkedin.com", "lnkd.in"]);
  if (url === null) return "The post link must be a https LinkedIn link.";
  const github = cleanLink(f.github, ["github.com"]);
  if (github === null) return "The code link must be a https GitHub link.";
  const tag = text(f.tag, 24);
  return { title, what: text(f.what, 320), ...(tag && { tag }), ...(url && { url }), ...(github && { github }) };
}

/** JPEG, PNG or WebP, judged by the file's first bytes rather than its claimed type. */
export function imageType(b: Uint8Array): string | null {
  if (b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff) return "image/jpeg";
  if (b[0] === 0x89 && b[1] === 0x50 && b[2] === 0x4e && b[3] === 0x47) return "image/png";
  if (String.fromCharCode(...b.slice(0, 4)) === "RIFF" && String.fromCharCode(...b.slice(8, 12)) === "WEBP") return "image/webp";
  return null;
}
