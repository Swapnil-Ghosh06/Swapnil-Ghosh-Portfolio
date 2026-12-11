import { CASE_STUDIES, PROFILE, RECOGNITIONS, SKILLS } from "./portfolio";

/**
 * Bip's verified answers to the questions visitors ask most. The route answers a close match instantly (no model
 * call), sends all of them to the model as reference answers, and falls back to them when the model is unreachable.
 * Everything here is public. Add a phrasing to `ask` when a real question slips past; keep answers short and true.
 */
export type Faq = { ask: string[]; answer: string; actions?: { type: string; target: string }[] };

const skill = (k: string) => SKILLS.find(([name]) => name === k)?.[1] ?? "";
const crowd = CASE_STUDIES.find((s) => s.slug === "crowdshield")!;

export const FAQ: Faq[] = [
  {
    ask: ["hi", "hello", "hey", "hi bip", "hello bip", "hey bip", "hey there", "hi there", "yo", "good morning", "good evening", "namaste", "sup"],
    answer: "Hey! I'm Bip, Swapnil's desk fox. Ask me what he's building, where he studies, his best project, or how to reach him.",
  },
  {
    ask: ["thanks", "thank you", "thanks bip", "thank you bip", "thx", "ty", "cool thanks", "great thanks", "nice", "awesome", "cool"],
    answer: "Anytime! My tail's wagging. Ask me something else, or tell me where to take you.",
  },
  {
    ask: ["who made you", "who built you", "who created you", "who built this site", "how was this site made", "what is this site built with", "how did he build this website", "tech behind this site"],
    answer: "Swapnil built this desk and me: Next.js, React and TypeScript, with three.js for my 3D self. My answers come from his verified facts, with Gemini for the trickier questions.",
  },
  {
    ask: ["his github", "what is his github", "whats his github", "github profile", "github link", "show me his github", "open his github", "where is his code"],
    answer: "Opening his GitHub in a new tab. Fair warning: the commit graph is a little intense.",
    actions: [{ type: "open", target: "github" }],
  },
  {
    ask: ["his linkedin", "what is his linkedin", "whats his linkedin", "linkedin", "linkedin profile", "open his linkedin", "show me his linkedin"],
    answer: "Opening his LinkedIn in a new tab.",
    actions: [{ type: "open", target: "linkedin" }],
  },
  {
    ask: ["how old is he", "his age", "what is his age", "when is his birthday", "his birthday", "is he single", "his family"],
    answer: "That's his to share, not mine. I stick to his work: projects, skills, wins, or how to reach him.",
  },
  {
    ask: ["who are you", "what are you", "what is bip", "who is bip", "your name", "are you a bot", "are you an ai", "are you a fox"],
    answer: "I'm Bip, Swapnil's desk fox. I live on this cutting mat, guard his project folders and know a suspicious amount about him. Ask me anything about his work, or tell me where to take you.",
  },
  {
    ask: ["who is swapnil", "who is he", "tell me about swapnil", "tell me about him", "introduce swapnil", "about swapnil", "give me a summary of swapnil", "quick intro"],
    answer: `Swapnil is a first-year ${PROFILE.degree.split(",")[0]} student at Jain University in Bengaluru, with a ${PROFILE.gpa} GPA. He builds a lot and ships fast, mostly at hackathons, and his rule is simple: the model proposes, plain code decides. I just make sure his folders stay tidy.`,
  },
  {
    ask: ["where does he study", "which college", "which university", "what college does he go to", "what is he studying", "what is his degree", "what year is he in", "what is his gpa", "what is his cgpa", "his grades", "his education", "is he a fresher", "is he a first year", "is he a student", "what college", "is he in college"],
    answer: `He's doing a ${PROFILE.degree.replace(", ", " (")}) at ${PROFILE.university}, and holds a ${PROFILE.gpa} GPA. Before that: Maharishi Vidya Mandir, with 95% in Class 10.`,
  },
  {
    ask: ["what is he building right now", "what is he building", "what is he working on", "what is he working on right now", "his current project", "what is he doing now", "what is he up to", "what is he currently doing"],
    answer: "Right now he leads GDG on Campus at FET Jain as President, contributes to open source in Social Winter of Code Season 7, and keeps pushing Zigard, his cloned-voice detector for Hindi phone audio, as a research preview. He's also planning the Agent Colosseum with the Turing Club. My ears can barely keep up.",
  },
  {
    ask: ["why should i hire swapnil", "why should i hire him", "why hire him", "what makes him different", "why him", "is he a good fit", "what are his strengths", "why should we hire him"],
    answer: `Three reasons. He ships: ${RECOGNITIONS[0].result.toLowerCase()} at TechNova 2026 with CrowdShield, national-level finalist at Odoo Hackathon 2K26, and 4 deployed projects in 24 hours at Vibeathon. He builds AI you can trust: the model suggests, deterministic code decides. And he leads: President of GDG on Campus at FET Jain. Ask me for his résumé and I'll open it.`,
  },
  {
    ask: ["what is his best project", "his best project", "his top project", "his strongest project", "his most impressive project", "which project should i look at", "his favourite project", "his favorite project", "his flagship project"],
    answer: `If I had to pick one: ${crowd.shortTitle}. ${crowd.summary.split(". ")[0]}. It uses a transparent risk formula instead of a black-box score, and it took 3rd place at TechNova 2026. Ask me to open it and I will.`,
  },
  {
    ask: ["is he open to internships", "is he looking for an internship", "is he looking for internships", "is he available", "is he available for an internship", "is he looking for a job", "is he open to work", "can he do a remote internship", "is he available for hire", "is he hiring ready"],
    answer: `Yes! He's open to AI/ML and software engineering internships, in Bengaluru or remote. The quickest way in is email: ${PROFILE.email}. I've copied it for you.`,
    actions: [{ type: "copy_email", target: "" }],
  },
  {
    ask: ["what are his skills", "his skills", "his tech stack", "what tech does he use", "what technologies does he know", "what programming languages does he know", "what can he do", "what tools does he use"],
    answer: `Languages: ${skill("Languages")}. AI/ML: ${skill("AI / ML").split(", ").slice(0, 5).join(", ")}. Backend: ${skill("Backend").split(", ").slice(0, 4).join(", ")}. Frontend: ${skill("Frontend").split(", ").slice(0, 3).join(", ")}. He picks things up fast too; it's mostly hackathon fuel.`,
  },
  {
    ask: ["what hackathons has he won", "his achievements", "his awards", "his hackathon wins", "how many hackathons has he done", "what has he won", "his recognitions", "hackathon results"],
    answer: `Highlights: ${RECOGNITIONS.slice(0, 4)
      .map((r) => `${r.result} at ${r.event.split(" · ")[0]} (${r.project.split(" · ")[0]})`)
      .join("; ")}. I keep the trophy shelf dusted with my tail.`,
  },
  {
    ask: ["what has he built", "what projects has he done", "his projects", "list his projects", "what are his projects", "what kind of projects does he build"],
    answer: `His case studies: ${CASE_STUDIES.map((s) => s.shortTitle).join(", ")}, plus smaller builds like Zenkai OS, RepoLens and THERMA. Ask about any of them by name and I'll read you its notes.`,
  },
  {
    ask: ["how do i contact him", "how can i contact swapnil", "his email", "what is his email", "how do i reach him", "how to get in touch", "can i email him", "his contact"],
    answer: `Email is best: ${PROFILE.email}. I've copied it for you. He's also on LinkedIn if you prefer.`,
    actions: [{ type: "copy_email", target: "" }],
  },
  {
    ask: ["where is he based", "where does he live", "where is he from", "which city is he in", "his location", "is he in bengaluru", "is he in bangalore"],
    answer: `He's based in ${PROFILE.location}, and happy to work remote too.`,
  },
  {
    ask: ["what languages does he speak", "does he speak hindi", "does he speak english", "does he speak bengali", "which languages can he speak"],
    answer: "Bengali is his first language. He also speaks English and Hindi, some Tamil, and he's a beginner in Japanese.",
  },
  {
    ask: ["what clubs is he in", "his leadership roles", "his roles", "his experience", "is he part of gdg", "what is his role in gdg", "what does he do at the turing club", "his positions"],
    answer: "He's President of GDG on Campus at FET Jain, Social Media Lead and a technical member at the Turing Club, and an open-source contributor in Social Winter of Code Season 7. Before that he was a marketing research intern at LISTARIA.",
  },
  {
    ask: ["what are his goals", "his career goal", "where does he see himself", "what does he want to do", "his dream job", "his ambition"],
    answer: "He wants to be an ML engineer at a top AI lab or tech company by 2030. Until then: build, ship, learn, repeat.",
  },
  {
    ask: ["what music does he like", "his favourite song", "his favorite song", "what is he listening to", "his music taste"],
    answer: "His favourite song is Teenage Vertigo by Sticky Fingers, and the playlist on this desk is his on-repeat list. Ask me to put some music on.",
  },
  {
    ask: ["what does he do for fun", "his hobbies", "his interests", "what does he do outside coding", "what are his hobbies"],
    answer: "Off the keyboard: football, public speaking, yoga, and the look of 1970s film photography. He games too: Dragon Ball Legends, Resident Evil and Modern Warships.",
  },
  {
    ask: ["his resume", "his cv", "can i see his resume", "show me his resume", "download his resume"],
    answer: "Pulling up his résumé. One page, and he's very proud of that.",
    actions: [{ type: "go", target: "/resume" }],
  },
];
