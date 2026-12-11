import type { BlogPost } from "@/data/blog";
import { cloud } from "../voice/store";
import { readFeed } from "../posts/feed";

/** Blog posts Swapnil publishes from the site, kept on Cloudinary as posts/blog.json (photos under posts/blog-*). */
export const BLOG_FILE = "posts/blog.json";
export type StoredBlog = BlogPost & { at: number; cloud: string[] };

// shortcut: one cached copy per server instance for 30 s, so a new post can take up to 30 s to show elsewhere.
let cache: { at: number; posts: StoredBlog[] } | null = null;
export async function ownerBlogs(fresh = false): Promise<StoredBlog[]> {
  const c = cloud(process.env);
  if (!c) return [];
  if (!fresh && cache && Date.now() - cache.at < 30_000) return cache.posts;
  try {
    const posts = await readFeed<StoredBlog>(c, BLOG_FILE);
    cache = { at: Date.now(), posts };
    return posts;
  } catch {
    return cache?.posts ?? [];
  }
}
export const remember = (posts: StoredBlog[]) => void (cache = { at: Date.now(), posts });
export const pub = ({ cloud: _ids, at: _at, ...p }: StoredBlog): BlogPost => p;
