import "server-only";

/**
 * A project's README from GitHub, cleaned to plain text for the assistant. Cached by Next for a day, so a repo is
 * fetched at most once a day however many people ask. Null when there is no README or GitHub is slow.
 */
export async function readme(githubUrl: string, max = 3500): Promise<string | null> {
  const m = githubUrl.match(/^https:\/\/github\.com\/([\w.-]+)\/([\w.-]+?)\/?$/);
  if (!m) return null;
  for (const file of ["README.md", "readme.md", "Readme.md"]) {
    const res = await fetch(`https://raw.githubusercontent.com/${m[1]}/${m[2]}/HEAD/${file}`, {
      next: { revalidate: 24 * 60 * 60 },
      signal: AbortSignal.timeout(4000),
    }).catch(() => null);
    if (!res?.ok) continue;
    const text = (await res.text())
      .replace(/<!--[\s\S]*?-->/g, "")
      .replace(/!\[[^\]]*\]\([^)]*\)/g, "") // images and badges
      .replace(/<[^>]+>/g, "") // inline HTML
      .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1") // links: keep the text
      .replace(/```[\s\S]*?```/g, "[code]")
      .replace(/\n{3,}/g, "\n\n")
      .trim();
    return text.slice(0, max);
  }
  return null;
}
