/**
 * Swapnil's Medium posts, read from Medium's public RSS feed (no login, no key). Only titles, dates, a plain-text
 * summary and the link are kept: Medium's HTML is never put on the page. Set MEDIUM_USERNAME to turn it on.
 */

export type MediumItem = { title: string; url: string; on: string; summary: string };

const ENT: Record<string, string> = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " " };
const decode = (s: string) =>
  s.replace(/&(#x[0-9a-f]+|#\d+|\w+);/gi, (m, e: string) =>
    e[0] === "#" ? String.fromCodePoint(Number(e[1] === "x" || e[1] === "X" ? `0${e.slice(1)}` : e.slice(1)) || 32) : (ENT[e.toLowerCase()] ?? m),
  );
const unwrap = (s: string) => s.replace(/^\s*<!\[CDATA\[([\s\S]*?)\]\]>\s*$/, "$1");
/** Plain text only: tags dropped, entities decoded, then any "<" or ">" that decoding produced removed too. */
const plain = (s: string) => decode(unwrap(s).replace(/<[^>]*>/g, " ")).replace(/[<>\u0000-\u001f]/g, " ").replace(/\s+/g, " ").trim();

function mediumLink(raw: string): string | null {
  try {
    const u = new URL(plain(raw));
    const h = u.hostname.toLowerCase();
    if (u.protocol !== "https:" || !(h === "medium.com" || h.endsWith(".medium.com"))) return null;
    return `${u.origin}${u.pathname}`; // drops Medium's tracking query
  } catch {
    return null;
  }
}

export function parseMedium(xml: string): MediumItem[] {
  const out: MediumItem[] = [];
  for (const it of xml.split("<item>").slice(1, 21)) {
    const get = (tag: string) => new RegExp(`<${tag}>([\\s\\S]*?)</${tag}>`).exec(it)?.[1] ?? "";
    const title = plain(get("title")).slice(0, 160);
    const url = mediumLink(get("link"));
    const d = new Date(plain(get("pubDate")));
    const body = plain(get("content:encoded") || get("description"));
    if (title && url) out.push({ title, url, on: isNaN(+d) ? "" : d.toISOString().slice(0, 10), summary: body.length > 220 ? `${body.slice(0, 217).replace(/\s+\S*$/, "")}…` : body });
  }
  return out;
}

/** The Medium handle from MEDIUM_USERNAME (with or without "@"), or undefined when unset or malformed. */
export function mediumUser(raw = process.env.MEDIUM_USERNAME): string | undefined {
  const user = raw?.trim().replace(/^@/, "");
  return user && /^[A-Za-z0-9_.-]{1,40}$/.test(user) ? user : undefined;
}

/** Fetches and parses the feed; cached by Next for an hour. Empty when unset or unreachable. */
export async function fetchMedium(user = mediumUser()): Promise<MediumItem[]> {
  if (!user) return [];
  try {
    const res = await fetch(`https://medium.com/feed/@${user}`, { next: { revalidate: 3600 }, signal: AbortSignal.timeout(6000) });
    if (!res.ok) return [];
    const xml = await res.text();
    return xml.length < 3_000_000 ? parseMedium(xml) : [];
  } catch {
    return [];
  }
}
