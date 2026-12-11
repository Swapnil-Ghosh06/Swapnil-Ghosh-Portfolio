import { createHash } from "node:crypto";

/**
 * Where Bip's recordings live: Cloudinary (free plan), so they never sit on the site's own server or in the repo.
 * Set CLOUDINARY_URL=cloudinary://<api key>:<api secret>@<cloud name> (from the Cloudinary dashboard) to turn it on;
 * without it, recordings fall back to public/voice and the server's memory. Cloudinary also shrinks every clip to a
 * 32 kbps mp3 when it is first played. No Next imports, so scripts/build-voice.mjs uses it too.
 */

export type Cloud = { name: string; key: string; secret: string };

export function cloud(env: Record<string, string | undefined>): Cloud | null {
  const m = /^cloudinary:\/\/([^:]+):([^@]+)@([\w-]+)$/.exec(env.CLOUDINARY_URL?.trim() ?? "");
  // A template that still has its placeholder ("PASTE_SECRET_HERE", "<your_api_secret>") isn't a setting yet.
  return m && !/PASTE|[<>]/.test(m[2]) ? { key: m[1], secret: m[2], name: m[3] } : null;
}

/** Cloudinary's upload signature: the signed fields sorted by name as a=1&b=2, the API secret appended, SHA-1. */
export function cldSign(params: Record<string, string>, secret: string): string {
  const s = Object.keys(params)
    .sort()
    .map((k) => `${k}=${params[k]}`)
    .join("&");
  return createHash("sha1").update(s + secret).digest("hex");
}

/** The public link a visitor's browser plays: 32 kbps mp3, cached by Cloudinary's CDN. */
export const clipUrl = (c: Cloud, id: string) => `https://res.cloudinary.com/${c.name}/video/upload/br_32k/bip/${id}.mp3`;

/** Stores one clip as bip/<id>. Audio goes under Cloudinary's "video" type. Returns true when stored. */
export async function upload(c: Cloud, id: string, audio: ArrayBuffer | Uint8Array, type: string): Promise<boolean> {
  const params = { public_id: `bip/${id}`, timestamp: String(Math.floor(Date.now() / 1000)) };
  const form = new FormData();
  form.append("file", new Blob([audio as BlobPart], { type }));
  form.append("api_key", c.key);
  for (const [k, v] of Object.entries(params)) form.append(k, v);
  form.append("signature", cldSign(params, c.secret));
  const res = await fetch(`https://api.cloudinary.com/v1_1/${c.name}/video/upload`, { method: "POST", body: form, signal: AbortSignal.timeout(30_000) }).catch(() => null);
  return !!res?.ok;
}

/** True when the clip is already stored (a HEAD on its public link). */
export async function stored(c: Cloud, id: string): Promise<boolean> {
  const res = await fetch(clipUrl(c, id), { method: "HEAD", signal: AbortSignal.timeout(3000), cache: "no-store" }).catch(() => null);
  return !!res?.ok;
}
