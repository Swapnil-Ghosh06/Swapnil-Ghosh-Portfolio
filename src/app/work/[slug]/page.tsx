import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CASE_STUDIES } from "@/data/portfolio";
import { CasePage } from "@/os/apps";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return CASE_STUDIES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const s = CASE_STUDIES.find((c) => c.slug === slug);
  return s ? { title: `${s.shortTitle}: case study`, description: s.summary } : { title: "Not found" };
}

export default async function CaseStudyPage({ params }: Props) {
  const { slug } = await params;
  if (!CASE_STUDIES.some((c) => c.slug === slug)) notFound();
  return <CasePage slug={slug} />;
}
