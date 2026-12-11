import { CASE_STUDIES, EXPERIENCE, OTHER_WORK, PROFILE, RECOGNITIONS, SKILLS } from "@/data/portfolio";
import { STATIONS } from "@/os/music";
import type { QuickData } from "./quick";

/**
 * Bip's fixed lines: answers built from the portfolio data without the model. Shared by the ask route and
 * scripts/build-voice.mjs, so every one of them can be voiced once ahead of time.
 */

export const PROJECTS = [...CASE_STUDIES.map((s) => ({ ...s, name: s.shortTitle })), ...OTHER_WORK.map((p) => ({ ...p, name: p.title.split(":")[0] }))];
type Project = (typeof PROJECTS)[number];
const about = (p: Project) => ("summary" in p ? p.summary : p.description);

export const summaryLine = (p: Project) => `${p.name}: ${about(p)} Ask me how it works and I'll dig into its notes.`;
export const shortVersion = (p: Project) => `Here's the short version: ${p.name}. ${about(p)}`;
export const BLOCKED = "That's not something I can help with. Ask me about Swapnil's work, his skills or how to reach him!";
export const OFFLINE = `I can't reach my cloud brain for that one, so here's who he is: ${PROFILE.headline}, based in ${PROFILE.location}. I can tell you about his projects, skills, wins, or how to reach him.`;

// Used only when the model can't be reached, so the visitor still gets something true.
export const QUICK: QuickData = {
  email: PROFILE.email,
  gpa: PROFILE.gpa,
  cases: CASE_STUDIES,
  skills: SKILLS,
  recognitions: RECOGNITIONS,
  roles: EXPERIENCE.flatMap((o) => o.roles.filter((r) => r.from && !r.to).map((r) => `${r.title} at ${o.name}`)).sort(
    (a, b) => Number(/President|Lead/.test(b)) - Number(/President|Lead/.test(a)),
  ),
  firstSong: STATIONS[0].name,
};
