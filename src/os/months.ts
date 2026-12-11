const NAMES = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

const index = (ym: string) => {
  const [y, m] = ym.split("-").map(Number);
  return y * 12 + m - 1;
};

/** "2026-09" → "Sep 2026". */
export const monthLabel = (ym: string) => `${NAMES[index(ym) % 12]} ${Math.floor(index(ym) / 12)}`;

/** LinkedIn-style length, counting both end months: "2025-11" to "2026-12" → "1 yr 2 mos". */
export function span(from: string, to: string) {
  const n = index(to) - index(from) + 1;
  const y = Math.floor(n / 12);
  const m = n % 12;
  return [y && `${y} yr${y > 1 ? "s" : ""}`, m && `${m} mo${m > 1 ? "s" : ""}`].filter(Boolean).join(" ");
}

/** This month as "YYYY-MM", the end of a role that is still going. */
export const thisMonth = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
