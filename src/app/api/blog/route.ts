import { randomBytes } from "node:crypto";
import { after } from "next/server";
import { sameOrigin } from "../ask/guard";
import { cloud } from "../voice/store";
import { deletePhoto, readFeed, uploadPhoto, writeFeed } from "../posts/feed";
import { imageType, isOwner } from "../posts/owner";
import { BLOG_FILE, ownerBlogs, pub, remember, type StoredBlog } from "./store";
import { cleanBlog, slugify } from "./clean";

const MAX_BODY = 4_400_000;
const json = (body: unknown, status = 200) => Response.json(body, { status, headers: { "Cache-Control": "no-store" } });
const allowed = (h: Headers) => sameOrigin(h.get("origin"), h.get("x-forwarded-host") ?? h.get("host")) && isOwner(h.get("cookie"), process.env);

/** Posts published from the site (newest first) and whether the person asking is the owner. */
export async function GET(req: Request) {
  return json({ posts: (await ownerBlogs()).map(pub), owner: isOwner(req.headers.get("cookie"), process.env) });
}

/** Publishes a blog post (owner only): title, summary, tags (comma separated), body, optional cover photo. */
export async function POST(req: Request) {
  const h = req.headers;
  if (!allowed(h)) return json({ error: "Only the owner can publish." }, 403);
  const c = cloud(process.env);
  if (!c) return json({ error: "Storage isn't set up (CLOUDINARY_URL)." }, 503);
  if (!h.get("content-type")?.startsWith("multipart/form-data")) return json({ error: "Bad form." }, 415);
  if (Number(h.get("content-length") ?? MAX_BODY + 1) > MAX_BODY) return json({ error: "Too big. Use a smaller cover photo." }, 413);
  let form: FormData;
  try {
    form = await req.formData();
  } catch {
    return json({ error: "Bad form." }, 400);
  }
  const post = cleanBlog(Object.fromEntries([...form.entries()].filter(([, v]) => typeof v === "string")));
  if (typeof post === "string") return json({ error: post }, 400);
  const cover = form.get("cover");
  let photo: { bytes: Uint8Array; type: string } | null = null;
  if (cover instanceof File && cover.size > 0) {
    if (cover.size > 2_500_000) return json({ error: "The cover photo is too big." }, 413);
    const bytes = new Uint8Array(await cover.arrayBuffer());
    const type = imageType(bytes);
    if (!type) return json({ error: "The cover must be JPEG, PNG or WebP." }, 400);
    photo = { bytes, type };
  }
  try {
    const suffix = randomBytes(3).toString("hex");
    const stored = photo ? await uploadPhoto(c, photo.bytes, photo.type, `blog-${suffix}`) : null;
    const now = new Date();
    const item: StoredBlog = {
      ...post,
      slug: slugify(post.title, suffix),
      on: now.toISOString().slice(0, 10),
      at: now.getTime(),
      ...(stored && { cover: stored.url }),
      cloud: stored ? [stored.publicId] : [],
    };
    const posts = [item, ...(await readFeed<StoredBlog>(c, BLOG_FILE))].slice(0, 300);
    await writeFeed(c, posts, BLOG_FILE);
    remember(posts);
    return json({ post: pub(item) });
  } catch {
    return json({ error: "Couldn't publish. Try again in a minute." }, 502);
  }
}

/** Removes one published post. Body: {slug}. */
export async function DELETE(req: Request) {
  if (!allowed(req.headers)) return json({ error: "Only the owner can delete." }, 403);
  const c = cloud(process.env);
  if (!c) return json({ error: "Storage isn't set up." }, 503);
  const raw = await req.text();
  let slug: unknown;
  try {
    slug = raw.length < 300 ? JSON.parse(raw)?.slug : null;
  } catch {}
  if (typeof slug !== "string" || !/^[a-z0-9-]{3,80}$/.test(slug)) return json({ error: "Bad post." }, 400);
  try {
    const all = await readFeed<StoredBlog>(c, BLOG_FILE);
    const gone = all.find((p) => p.slug === slug);
    if (!gone) return json({ ok: true });
    const posts = all.filter((p) => p.slug !== slug);
    await writeFeed(c, posts, BLOG_FILE);
    remember(posts);
    after(() => Promise.all(gone.cloud.map((pid) => deletePhoto(c, pid))));
    return json({ ok: true });
  } catch {
    return json({ error: "Couldn't delete it. Try again in a minute." }, 502);
  }
}
