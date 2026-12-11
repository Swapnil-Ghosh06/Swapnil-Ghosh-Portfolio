import type { Metadata } from "next";
import { BlogPage } from "@/os/apps";
import { fetchMedium, mediumUser } from "@/app/api/blog/medium";

export const metadata: Metadata = {
  title: "Blog",
  description: "Swapnil Ghosh on hackathon finals, AI systems that explain themselves, and what building in 2026 taught him.",
};

// Medium's feed is re-read at most once an hour.
export const revalidate = 3600;

export default async function Blog() {
  const user = mediumUser();
  return <BlogPage medium={await fetchMedium(user)} mediumUrl={user ? `https://medium.com/@${user}` : undefined} />;
}
