import type { Metadata } from "next";
import { getContributions } from "@/data/github";
import { PROFILE } from "@/data/portfolio";
import { AboutPage } from "@/os/apps";

export const metadata: Metadata = { title: "About", description: "Who Swapnil is, where he has been, what he uses, and a year of his GitHub as a 3D city." };

export default async function About() {
  return <AboutPage contributions={await getContributions(PROFILE.github.split("/").pop()!)} />;
}
