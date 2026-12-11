import type { BlogPost } from "@/data/blog";

const line = (v: unknown, max: number) =>
  typeof v === "string" ? v.replace(/[\u0000-\u001f\u007f<>]/g, " ").replace(/\s+/g, " ").trim().slice(0, max) : "";

/** The owner's blog form, checked: the post's text fields, or a message saying what to fix. */
export function cleanBlog(f: Record<string, unknown>): Omit<BlogPost, "slug" | "on"> | string {
  const title = line(f.title, 120);
  if (!title) return "Give the post a title.";
  const raw = typeof f.body === "string" ? f.body : "";
  // Keep line breaks (they separate paragraphs); drop other control characters. The page renders it as text, never HTML.
  const body = raw
    .replace(/\r\n?/g, "\n")
    .replace(/[\u0000-\u0009\u000b-\u001f\u007f]/g, "")
    .slice(0, 20_000)
    .split(/\n{2,}/)
    .map((b) => b.trim())
    .filter(Boolean);
  if (!body.length) return "Write something in the post.";
  const tags = line(f.tags, 120)
    .split(",")
    .map((t) => t.trim().slice(0, 24))
    .filter(Boolean)
    .slice(0, 5);
  return { title, summary: line(f.summary, 300) || body[0].replace(/^## /, "").slice(0, 200), tags, body };
}

export const slugify = (title: string, suffix: string) =>
  `${title.toLowerCase().normalize("NFKD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 60) || "post"}-${suffix}`;
