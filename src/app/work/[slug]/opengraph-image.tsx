import { CASE_STUDIES, PROFILE } from "@/data/portfolio";
import { OG_SIZE, ogCard } from "../../og-card";

export const alt = "A case study by Swapnil Ghosh";
export const size = OG_SIZE;
export const contentType = "image/png";

export function generateStaticParams() {
  return CASE_STUDIES.map((s) => ({ slug: s.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const s = CASE_STUDIES.find((c) => c.slug === slug) ?? CASE_STUDIES[0];
  return ogCard({
    title: s.shortTitle,
    kicker: s.statusLabel,
    line: s.summary.length > 110 ? `${s.summary.slice(0, s.summary.lastIndexOf(" ", 107))}…` : s.summary,
    foot: `A case study by ${PROFILE.fullName}`,
  });
}
