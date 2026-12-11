import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BLOG, type BlogPost } from "@/data/blog";
import { BlogArticle } from "@/os/apps";
import { ownerBlogs, pub } from "@/app/api/blog/store";

type Props = { params: Promise<{ slug: string }> };

// Rendered per request: posts the owner publishes from the site must open right away, not after a rebuild.
export const dynamic = "force-dynamic";

async function find(slug: string): Promise<BlogPost | undefined> {
  if (!/^[a-z0-9-]{1,80}$/.test(slug)) return undefined;
  const built = BLOG.find((p) => p.slug === slug);
  if (built) return built;
  const mine = (await ownerBlogs()).find((p) => p.slug === slug);
  return mine && pub(mine);
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = await find((await params).slug);
  return p ? { title: p.title, description: p.summary } : { title: "Not found" };
}

export default async function BlogPostPage({ params }: Props) {
  const p = await find((await params).slug);
  if (!p) notFound();
  return <BlogArticle post={p} />;
}
