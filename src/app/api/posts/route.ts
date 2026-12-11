import { randomBytes } from "node:crypto";
import { after } from "next/server";
import { sameOrigin } from "../ask/guard";
import { cloud } from "../voice/store";
import { deletePhoto, readFeed, uploadPhoto, writeFeed, type FeedPost } from "./feed";
import { cleanPost, imageType, isOwner } from "./owner";

const MAX_PHOTOS = 4;
const MAX_PHOTO = 2_500_000; // bytes; the page shrinks photos to ~1600 px before sending
const MAX_BODY = 4_400_000; // under Vercel's 4.5 MB request limit
const MAX_POSTS = 200;

// shortcut: one cached copy per server instance for 30 s; another instance may show a new post up to 30 s late.
let cache: { at: number; posts: FeedPost[] } | null = null;
async function feed(c: NonNullable<ReturnType<typeof cloud>>) {
  if (cache && Date.now() - cache.at < 30_000) return cache.posts;
  const posts = await readFeed(c);
  cache = { at: Date.now(), posts };
  return posts;
}

const json = (body: unknown, status = 200) => Response.json(body, { status, headers: { "Cache-Control": "no-store" } });
const fromSite = (h: Headers) => sameOrigin(h.get("origin"), h.get("x-forwarded-host") ?? h.get("host"));
// What visitors get: the post without the storage ids.
const pub = ({ cloud: _ids, ...p }: FeedPost) => p;

/** The owner's posts, newest first, and whether the person asking is the owner (so the page shows the + button). */
export async function GET(req: Request) {
  const owner = isOwner(req.headers.get("cookie"), process.env);
  const c = cloud(process.env);
  if (!c) return json({ posts: [], owner: false });
  try {
    return json({ posts: (await feed(c)).map(pub), owner });
  } catch {
    return json({ posts: [], owner });
  }
}

/** Adds a post (owner only): multipart form with photo[] (up to 4), title, what, tag, url (LinkedIn), github. */
export async function POST(req: Request) {
  const h = req.headers;
  if (!fromSite(h) || !isOwner(h.get("cookie"), process.env)) return json({ error: "Only the owner can post." }, 403);
  const c = cloud(process.env);
  if (!c) return json({ error: "Storage isn't set up (CLOUDINARY_URL)." }, 503);
  if (!h.get("content-type")?.startsWith("multipart/form-data")) return json({ error: "Bad form." }, 415);
  if (Number(h.get("content-length") ?? MAX_BODY + 1) > MAX_BODY) return json({ error: "Photos are too big together. Try fewer." }, 413);

  let form: FormData;
  try {
    form = await req.formData();
  } catch {
    return json({ error: "Bad form." }, 400);
  }
  const post = cleanPost(Object.fromEntries([...form.entries()].filter(([, v]) => typeof v === "string")));
  if (typeof post === "string") return json({ error: post }, 400);

  const files = form.getAll("photo").filter((f): f is File => f instanceof File && f.size > 0);
  if (files.length > MAX_PHOTOS) return json({ error: `Up to ${MAX_PHOTOS} photos.` }, 400);
  const photos: { bytes: Uint8Array; type: string }[] = [];
  for (const f of files) {
    if (f.size > MAX_PHOTO) return json({ error: "One photo is too big." }, 413);
    const bytes = new Uint8Array(await f.arrayBuffer());
    const type = imageType(bytes);
    if (!type) return json({ error: "Photos must be JPEG, PNG or WebP." }, 400);
    photos.push({ bytes, type });
  }

  try {
    const id = randomBytes(8).toString("hex");
    const stored = await Promise.all(photos.map((p, i) => uploadPhoto(c, p.bytes, p.type, `${id}-${i}`)));
    const now = new Date();
    const item: FeedPost = {
      id,
      on: `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}`,
      at: now.getTime(),
      ...post,
      pics: stored.map((s) => s.url),
      cloud: stored.map((s) => s.publicId),
    };
    cache = null;
    const posts = [item, ...(await readFeed(c))].slice(0, MAX_POSTS);
    await writeFeed(c, posts);
    cache = { at: Date.now(), posts };
    return json({ post: pub(item) });
  } catch {
    return json({ error: "Couldn't save the post. Try again in a minute." }, 502);
  }
}

/** Removes one of the owner's posts and its photos. Body: {id}. */
export async function DELETE(req: Request) {
  const h = req.headers;
  if (!fromSite(h) || !isOwner(h.get("cookie"), process.env)) return json({ error: "Only the owner can delete." }, 403);
  const c = cloud(process.env);
  if (!c) return json({ error: "Storage isn't set up." }, 503);
  const raw = await req.text();
  let id: unknown;
  try {
    id = raw.length < 200 ? JSON.parse(raw)?.id : null;
  } catch {}
  if (typeof id !== "string" || !/^[a-f0-9]{16}$/.test(id)) return json({ error: "Bad id." }, 400);
  try {
    const all = await readFeed(c);
    const gone = all.find((p) => p.id === id);
    if (!gone) return json({ ok: true });
    const posts = all.filter((p) => p.id !== id);
    await writeFeed(c, posts);
    cache = { at: Date.now(), posts };
    after(() => Promise.all(gone.cloud.map((pid) => deletePhoto(c, pid))));
    return json({ ok: true });
  } catch {
    return json({ error: "Couldn't delete it. Try again in a minute." }, 502);
  }
}
