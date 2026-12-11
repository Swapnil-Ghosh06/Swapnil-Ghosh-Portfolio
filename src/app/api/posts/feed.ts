import type { Post } from "@/data/portfolio";
import { cldSign, type Cloud } from "../voice/store";

/**
 * Posts the owner adds from the site live on Cloudinary (the same account as Bip's voice): photos under posts/,
 * and the list itself as one JSON file, posts/feed.json. Nothing is stored on the site's own server.
 */

export type FeedPost = Post & { at: number; cloud: string[] }; // cloud: the photos' public ids, to delete them later
const FEED = "posts/feed.json";
const auth = (c: Cloud) => `Basic ${Buffer.from(`${c.key}:${c.secret}`).toString("base64")}`;

async function signedUpload(c: Cloud, kind: "image" | "raw", file: Blob, params: Record<string, string>) {
  const p = { ...params, timestamp: String(Math.floor(Date.now() / 1000)) };
  const form = new FormData();
  form.append("file", file);
  form.append("api_key", c.key);
  for (const [k, v] of Object.entries(p)) form.append(k, v);
  form.append("signature", cldSign(p, c.secret));
  const res = await fetch(`https://api.cloudinary.com/v1_1/${c.name}/${kind}/upload`, { method: "POST", body: form, signal: AbortSignal.timeout(30_000) });
  if (!res.ok) throw new Error(`cloudinary ${kind} upload ${res.status}`);
  return (await res.json()) as { public_id: string; version: number };
}

/** The current list, newest first. Asks the Admin API for the latest version, so a just-saved list is never stale. */
export async function readFeed<T = FeedPost>(c: Cloud, file = FEED): Promise<T[]> {
  const meta = await fetch(`https://api.cloudinary.com/v1_1/${c.name}/resources/raw/upload/${file}`, {
    headers: { Authorization: auth(c) },
    cache: "no-store",
    signal: AbortSignal.timeout(8000),
  });
  if (meta.status === 404) return [];
  if (!meta.ok) throw new Error(`feed lookup ${meta.status}`);
  const { secure_url } = (await meta.json()) as { secure_url: string };
  const res = await fetch(secure_url, { cache: "no-store", signal: AbortSignal.timeout(8000) });
  if (!res.ok) throw new Error(`feed read ${res.status}`);
  const list = await res.json();
  return Array.isArray(list) ? list : [];
}

export async function writeFeed(c: Cloud, posts: unknown[], file = FEED) {
  const blob = new Blob([JSON.stringify(posts)], { type: "application/json" });
  await signedUpload(c, "raw", blob, { public_id: file, overwrite: "true", invalidate: "true" });
}

/** Stores one photo; returns its public id and a link that serves it at most 1200 px wide, in the best format. */
export async function uploadPhoto(c: Cloud, bytes: Uint8Array, type: string, id: string) {
  const r = await signedUpload(c, "image", new Blob([bytes as BlobPart], { type }), { public_id: `posts/${id}` });
  return { publicId: r.public_id, url: `https://res.cloudinary.com/${c.name}/image/upload/c_limit,w_1200,q_auto,f_auto/v${r.version}/${r.public_id}` };
}

export async function deletePhoto(c: Cloud, publicId: string) {
  const p = { public_id: publicId, timestamp: String(Math.floor(Date.now() / 1000)) };
  const form = new FormData();
  for (const [k, v] of Object.entries(p)) form.append(k, v);
  form.append("api_key", c.key);
  form.append("signature", cldSign(p, c.secret));
  await fetch(`https://api.cloudinary.com/v1_1/${c.name}/image/destroy`, { method: "POST", body: form, signal: AbortSignal.timeout(10_000) }).catch(() => null);
}
