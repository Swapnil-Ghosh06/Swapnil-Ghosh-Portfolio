import { PROFILE } from "@/data/portfolio";
import { OG_SIZE, ogCard } from "./og-card";

export const alt = `${PROFILE.fullName}, AI/ML engineer in training`;
export const size = OG_SIZE;
export const contentType = "image/png";

export default function Image() {
  return ogCard({
    title: PROFILE.fullName,
    kicker: "AI/ML engineer in training",
    line: "I build systems where the model proposes and the code decides. Open to internships.",
    foot: `${PROFILE.location} · github.com/Swapnil-Ghosh06`,
  });
}
