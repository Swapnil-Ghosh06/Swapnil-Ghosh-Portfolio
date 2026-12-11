// Instant answers, in Bip's voice, for the questions most visitors ask. No model call, so no wait.
// Everything here comes from the public portfolio data passed in; questions that need nuance go to Gemini.

type Action = { type: string; target: string };
export type Quick = { answer: string; actions: Action[] };
export type QuickData = {
  email: string;
  gpa: string;
  cases: { slug: string; shortTitle: string; summary: string }[];
  skills: string[][];
  recognitions: { event: string; result: string; project: string }[];
  /** "President at GDG on Campus, FET Jain", current roles first. */
  roles: string[];
  firstSong: string;
};

const pick = <T,>(a: T[]) => a[Math.floor(Math.random() * a.length)];
const list = (a: string[]) => (a.length < 2 ? a.join("") : `${a.slice(0, -1).join(", ")} and ${a.at(-1)}`);
const first = (s: string, n: number) => s.split(", ").slice(0, n).join(", ");

export function quick(raw: string, d: QuickData): Quick | null {
  const q = raw.toLowerCase().replace(/[’']/g, "'");
  if (q.split(/\s+/).length > 14) return null; // long questions deserve a real answer
  if (/\b(why|how come|explain|favou?rite|best|compare|difference|opinion|think|feel)\b/.test(q)) return null; // opinions need the model
  const has = (re: RegExp) => re.test(q);
  const say = (answer: string, ...actions: Action[]) => ({ answer, actions });

  if (has(/\b(who|what) are you\b|\byour name\b|\bwho'?s bip\b|\bare you (a|an) (bot|ai|fox)\b/))
    return say("I'm Bip, Swapnil's desk fox. I guard his projects, keep his playlist warm and know way too much about him. Ask away.");
  if (has(/^(hi|hey|hello|heyy+|yo|hola|sup|namaste|hii+)\b/) && q.split(/\s+/).length <= 4)
    return say(pick([
      "Hey there! I'm Bip. Ask me what Swapnil's building, where he studies, or how to reach him.",
      "Hi hi! Bip here, Swapnil's sidekick. Want his best project, his story, or his email?",
    ]));
  if (has(/\b(contact|e-?mail|mail him|reach|hire|get in touch|connect with|talk to him)\b/))
    return say(`Easiest way is email: ${d.email}. I just copied it for you, go say hi!`, { type: "copy_email", target: "" });
  if (has(/\b(resume|résumé|cv)\b/)) return say("Pulling up his résumé. It's one page, he's very proud of that.", { type: "go", target: "/resume" });
  if (has(/\bgithub\b/)) return say("Opening his GitHub. Fair warning: the commit graph is a little intense.", { type: "open", target: "github" });
  if (has(/\blinked ?in\b/)) return say("Opening his LinkedIn in a new tab.", { type: "open", target: "linkedin" });
  if (has(/\b(music|songs?|playlist|play something|listen)\b/))
    return say(`Spinning his playlist. ${d.firstSong} goes first, it's on repeat for a reason.`, { type: "music", target: "play" });
  if (has(/\b(dark (mode|theme)|lights off)\b/)) return say("Lights off. Much cosier.", { type: "theme", target: "graphite" });
  if (has(/\b(light (mode|theme)|lights on)\b/)) return say("Lights on. Fresh graph paper for you.", { type: "theme", target: "paper" });

  const c = d.cases.find((s) => q.includes(s.shortTitle.toLowerCase().split(" ")[0]) || q.includes(s.slug));
  if (c) return say(`${c.shortTitle}: ${c.summary} Taking you to the full story.`, { type: "go", target: `/work/${c.slug}` });

  if (has(/\b(experience|gdg|turing|clubs?|president|roles?|positions?|swoc|listaria|leads?|leading|leadership|where does he work)\b/))
    return say(`Right now he's ${list(d.roles.slice(0, 3))}. Busy fox. I mean, busy human.`);
  if (has(/\b(intern|internships?|available|availability|open to work|looking for|jobs?|hiring)\b/))
    return say("Yep, he's open to AI/ML and software engineering internships, in Bengaluru or remote. Between you and me, he'd be a great pick.");
  if (has(/\b(stud(y|ies|ying)|college|universit(y|ies)|uni|degree|school|education|major|c?gpa|grades?)\b/))
    return say(`As far as I know, Swapnil's doing a B.Tech in AI & ML at Jain University in Bengaluru, class of 2029. He's holding a ${d.gpa} GPA, which makes the rest of us look lazy.`);
  if (has(/\b(hackathons?|won|wins?|awards?|prizes?|achievements?|competitions?)\b/)) {
    const top = [d.recognitions[0], d.recognitions[1], d.recognitions[3]].filter(Boolean);
    return say(`He's a hackathon regular. Highlights: ${list(top.map((r) => `${r.result.split(",")[0]} at ${r.event.split(" · ")[0]}`))}. He collects all-nighters like I collect stickers.`);
  }
  if (has(/\b(skills?|stack|tools|technolog(y|ies)|frameworks?|good at|what languages|programming languages?)\b/)) {
    const s = Object.fromEntries(d.skills);
    return say(`${first(s["Languages"] ?? "", 2)} are home turf. For AI he reaches for ${first(s["AI / ML"] ?? "", 4)}; for the web it's ${first(s["Frontend"] ?? "", 2)} with ${first(s["Backend"] ?? "", 2)} behind them.`);
  }
  if (has(/\b(where (is he|does he live|is he from|is he based)|location|based in|which city)\b/))
    return say("He's based in Bengaluru, India. Open to remote too.");
  if (has(/\b(projects?|built|build|made|portfolio|show me (his )?work|his work)\b/))
    return say(`He builds a lot. The headliners are ${list(d.cases.slice(0, 4).map((s) => s.shortTitle))}. Taking you to his work so you can poke around.`, { type: "go", target: "/work" });
  return null;
}

const ASKS_SKILL = /\b(does he (know|use|code|work|write)|can he (code|use|write|work|build)|is he (good|familiar|experienced|comfortable|skilled)|has he (used|worked)|knows?\b)/;
const esc = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

/**
 * "Does he know Python?" / "is he good at React", answered instantly when the tool is on his public skills list
 * (`[category, "A, B, C"]` pairs). Tools that aren't listed return null and go to the model, which can say so honestly.
 */
export function knows(raw: string, skills: string[][]): string | null {
  const q = raw.toLowerCase();
  if (!ASKS_SKILL.test(q)) return null;
  for (const [category, names] of skills)
    // "LLM integration (Gemini, Groq)" is one skill: drop the bracketed detail before splitting on commas.
    for (const full of names.replace(/\s*\([^)]*\)/g, "").split(", ")) {
      const name = full.trim();
      if (name.length > 1 && new RegExp(`(^|[^a-z0-9+#])${esc(name.toLowerCase())}($|[^a-z0-9+#])`).test(q))
        return `Yes, ${name} is on his ${category} list. Name a project and I'll tell you how he put it to work.`;
    }
  return null;
}
