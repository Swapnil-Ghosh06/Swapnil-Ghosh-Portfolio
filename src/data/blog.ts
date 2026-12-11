/**
 * Blog posts written for the site, in Swapnil's voice. Facts come from his case studies, READMEs and LinkedIn posts;
 * nothing here may claim a result those don't state. A block starting "## " is a heading, "- " lines are a list,
 * anything else is a paragraph. Posts he publishes from the site (owner only) are stored on Cloudinary instead.
 */

export type BlogPost = {
  slug: string;
  title: string;
  summary: string;
  /** "YYYY-MM-DD" */
  on: string;
  tags: string[];
  body: string[];
  cover?: string;
};

export const BLOG: BlogPost[] = [
  {
    slug: "one-room-after-another",
    title: "2026: one room after another",
    summary: "Three national finals, a podium in every colour, and what a year of hackathons actually taught me.",
    on: "2026-12-11",
    tags: ["Hackathons", "Year in review"],
    body: [
      "A year ago I was a first-semester student presenting my team's idea at Smart India Hackathon, nervous and over-rehearsed. This year I lost count of the all-nighters, but not of the rooms.",
      "## The results",
      "- 1st place at CRCE's Pitch: Zero to One, leading CareBridge.\n- 2nd place at LOLgorithm, Anova Club's logic contest.\n- 3rd place at the TechNova 2026 Championship Finals in Bhubaneswar with CrowdShield.\n- National finalist at the Odoo Hackathon, after our 8-hour qualifier put us in the top 1% of 20,000+ registrations.\n- The grand finale of the Karnataka State Police Datathon with DRISHTI.",
      "## What I'd tell myself in January",
      "Ship the boring parts first. Every final I reached, we got there because the demo worked end to end, not because the idea was the cleverest in the room. Logins, error states and the fallback when an API dies are what judges actually click on.",
      "Let the model propose and the code decide. In CrowdShield the risk level comes from a formula you can read, and the language model only writes the announcement. That one rule made every system I built this year easier to defend in front of a jury.",
      "Pick teammates you'd travel 36 hours with. The Odoo finale meant 36 hours of travel before 24 hours of building. The people mattered more than the stack.",
      "## What's next",
      "Leading GDG on Campus at FET Jain, open source with Social Winter of Code, and taking Zigard from research preview to something people can rely on. More rooms, hopefully.",
    ],
  },
  {
    slug: "the-model-proposes-the-code-decides",
    title: "The model proposes, the code decides",
    summary: "Why every AI system I build keeps the important decision in plain code, and how that played out in CrowdShield, CareBridge and Zigard.",
    on: "2026-12-04",
    tags: ["AI engineering", "Design"],
    body: [
      "The fastest way to lose a jury, or a user, is an AI that can't explain itself. So I build around one rule: language models draft, rank and phrase; deterministic code makes the calls that have to be right.",
      "## CrowdShield: the formula decides the danger",
      "CrowdShield warns venue operators 6 to 15 minutes before a crowd turns critical. The risk level comes from a transparent formula over density, its gradient, how fast the flow is slowing and a bottleneck penalty, all computed from camera feeds with OpenCV. Gemini, then Groq, only writes the English and Hindi announcement. If every provider is down, rule templates still send the warning, just in plainer words.",
      "## CareBridge: eight rules you can read",
      "CareBridge triages chronic-care patients from wearable telemetry. Instead of a black-box health score, a deterministic 8-rule escalation engine decides when to raise an alert. AI helps summarise, but a doctor can always see exactly which rule fired and why.",
      "## Zigard: the threshold is policy, not vibes",
      "Zigard's XLS-R model proposes a spoof likelihood for each audio segment. Whether a call passes is decided by a fixed threshold and a window-aggregation policy that fraud analysts can inspect and tune.",
      "## Why it works",
      "- You can test it: rules have unit tests, prompts mostly have hope.\n- You can explain it: every alert says which zone, which rule, which segment.\n- It degrades gracefully: when a model fails, the decision still happens.",
      "Models are brilliant at language and pattern. They're a terrible place to hide a decision someone's safety depends on.",
    ],
  },
  {
    slug: "catching-cloned-voices-on-phone-calls",
    title: "Catching cloned voices on phone calls",
    summary: "Notes from building Zigard: why deepfake detectors that ace clean English audio fall apart on a Hindi phone line.",
    on: "2026-12-06",
    tags: ["Speech", "Security", "Zigard"],
    cover: "/work/zigard.jpg",
    body: [
      "What if the voice on the call isn't human? Cloned voices are good enough now to fool family members, and most of those calls happen over ordinary phone lines.",
      "## The problem with clean benchmarks",
      "Most open-source speech deepfake detectors are trained and tested on studio-quality English. A phone call is nothing like that: G.711 and Opus codecs throw away exactly the high-frequency detail those detectors lean on. Add Hindi speech, and accuracy that looked great on paper quietly disappears.",
      "## What I built",
      "- A codec degradation pipeline that pushes Hindi speech through simulated G.711 and Opus compression, so training sees what a real call sounds like.\n- An XLS-R 300M self-supervised speech backbone with a small detection head, light enough for low-latency scoring.\n- Segment-level analysis: the audio is scored in short windows, then a deterministic policy decides the verdict.",
      "## Testing on voices it has never heard",
      "The honest test is generalisation. Zigard is evaluated only on voice-cloning systems it never saw during training, over telephony codecs, and reaches a 3–4% equal error rate there.",
      "## What's still hard",
      "Unseen cloning models keep arriving, noisy rooms and overlapping speakers reduce confidence, and language coverage beyond Hindi is still ahead. Zigard is a research preview, and I'll keep sharing what I learn.",
    ],
  },
  {
    slug: "teaching-an-agent-to-play-doom",
    title: "Teaching an agent to play DOOM on maps it's never seen",
    summary: "How our team built a deep-RL agent at Yugaantar that navigates, fights and unlocks doors zero-shot.",
    on: "2026-11-27",
    tags: ["Reinforcement learning", "Hackathons"],
    body: [
      "Yugaantar's \"Can It Play DOOM?\" track asked for something harder than it sounds: an agent that plays maps it has never seen, with no global coordinates, no hardcoded pathfinding and no aimbot.",
      "## Seeing like a player",
      "Our agent only gets what a player gets. It fuses a compact RGB and depth CNN, a 360° ring of 64 rays, attention over visible entities, and a 32×32 egocentric map it builds as it moves. A 256-dimensional GRU with objective memory slots remembers which keycards it has and where the doors were.",
      "## A curriculum that grows with it",
      "We wrote a procedural map generator with four difficulty tiers that checks every map is solvable. Training used Prioritized Level Replay to keep the agent on maps it was just about able to solve, and moved from a privileged teacher through DAgger to recurrent PPO with curiosity-driven exploration.",
      "## The numbers",
      "- 51.9% zero-shot exit rate across 27 evaluation maps it had never seen.\n- About 2–3 ms per step on a single CPU thread, far inside the 40 ms budget.\n- Within 2 GB of VRAM and 8 GB of RAM.",
      "Built with Vedesh, Aman and Aryan. The biggest lesson: generalisation is a data problem before it's a model problem. The map generator mattered as much as the network.",
    ],
  },
];

export const readMinutes = (body: string[]) => Math.max(1, Math.round(body.join(" ").split(/\s+/).length / 200));
