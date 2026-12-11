import type { ContributionDay } from "@/components/ui/contribution-skyline";
import snapshot from "./contributions-snapshot.json" with { type: "json" };

/**
 * The last year of public contributions, read from GitHub's own contribution
 * calendar (the same HTML the profile page loads). Refreshed every 5 hours: the first visit after that
 * rebuilds the page in the background (ISR), so new commits show up without a redeploy.
 * On any failure it falls back to a saved snapshot, so the chart never vanishes when GitHub is unreachable.
 * shortcut: the snapshot is from 2026-12-05 and goes stale; refresh src/data/contributions-snapshot.json now and then.
 */
export async function getContributions(user: string): Promise<ContributionDay[]> {
  try {
    const res = await fetch(`https://github.com/users/${user}/contributions`, {
      headers: { Accept: "text/html" },
      next: { revalidate: 5 * 60 * 60 },
    });
    if (!res.ok) return snapshot;
    const days = parseContributions(await res.text());
    return days.length > 300 ? days : snapshot; // a real year is ~365 cells; fewer means GitHub changed the markup
  } catch {
    return snapshot;
  }
}

/** Calendar HTML → one entry per day. Dates sit on each <td>, counts in the <tool-tip for="that td's id">. */
export function parseContributions(html: string): ContributionDay[] {
  const dateById = new Map<string, string>();
  for (const [tag] of html.matchAll(/<td\b[^>]*\bdata-date="[^"]+"[^>]*>/g)) {
    const date = /\bdata-date="(\d{4}-\d{2}-\d{2})"/.exec(tag)?.[1];
    const id = /\bid="([^"]+)"/.exec(tag)?.[1];
    if (date && id) dateById.set(id, date);
  }

  const days: ContributionDay[] = [];
  for (const [, id, text] of html.matchAll(/<tool-tip\b[^>]*\bfor="([^"]+)"[^>]*>([^<]*)<\/tool-tip>/g)) {
    const date = dateById.get(id);
    if (!date) continue;
    const n = /^\s*([\d,]+)\s+contribution/.exec(text)?.[1];
    days.push({ date, count: n ? Number(n.replace(/,/g, "")) : 0 });
  }
  return days;
}
