export interface CaseStudy {
  code: string;
  slug: string;
  title: string;
  shortTitle: string;
  summary: string;
  role: string;
  statusLabel: string;
  statusDate: string;
  setting: string;
  atAGlance: {
    whatItIs: string;
    forWhom: string;
    whatItChanges: string;
    myRole: string;
  };
  problem: string[];
  constraints: string[];
  diagramTitle: string;
  diagramLayers: {
    cls: "c3" | "c2" | "c1" | "c0" | "pz-h";
    name: string;
    detail: string;
  }[];
  technologies: string;
  roleIntro: string[];
  contributions: string[];
  decisions: {
    chosen: string;
    rejected: string;
    evidence: string;
  }[];
  takeaway: string;
  measurements: {
    value: string;
    label: string;
    method: string;
  }[];
  limits: string[];
  githubUrl: string;
  liveUrl?: string;
  image?: string;
}

export interface OtherProject {
  title: string;
  description: string;
  meta: string;
  kind: "AI" | "Web" | "Sims" | "Systems";
  githubUrl?: string;
  liveUrl?: string;
  image?: string;
}

export const PROFILE = {
  firstName: "Swapnil",
  lastName: "Ghosh",
  fullName: "Swapnil Ghosh",
  subtitle: "AI/ML Engineer, Builder",
  gpa: "9.6/10",
  headline: "AI/ML Engineering Student & Full-Stack Builder",
  location: "Bengaluru, India",
  university: "Jain (Deemed-to-be) University, Bengaluru",
  degree: "B.Tech CSE (Artificial Intelligence & Machine Learning), 2025 – 2029",
  email: "swaapnil.ghosh@gmail.com",
  github: "https://github.com/Swapnil-Ghosh06",
  linkedin: "https://www.linkedin.com/in/ghoshswapnil/",
  resumePath: "/assets/Swapnil_Ghosh_Resume.pdf",
  portraitPath: "/assets/me.jpg",
};

export const CASE_STUDIES: CaseStudy[] = [
  {
    code: "S1",
    slug: "crowdshield",
    title: "CrowdShield: Early Warning for Crowd Crush",
    shortTitle: "CrowdShield",
    role: "Backend & AI Lead · team of 3",
    summary:
      "Reads crowd density and flow from camera feeds and warns operators 6–15 minutes before a crowd turns critical, with the gate to open and the announcement to make.",
    statusLabel: "3rd place · TechNova 2026",
    statusDate: "2026",
    setting: "TechNova 2026 Championship Finals (Unstop × ESSPL), Bhubaneswar",
    atAGlance: {
      whatItIs: "An early-warning system for crowd crush: a vision engine, an explainable risk engine, bilingual alerts, a web dashboard and a mobile app.",
      forWhom: "Venue operators, gate marshals and the people in the crowd at pilgrimages, festivals and transit hubs.",
      whatItChanges: "Operators act before gridlock, with a countdown to critical and a concrete instruction instead of a heatmap.",
      myRole: "Backend & AI Lead: I built the vision engine, the risk engine, the LLM alert cascade and the real-time FastAPI pipeline. Teammates built the dashboard and the mobile app.",
    },
    problem: [
      "Venue security watches CCTV or density heatmaps, so operators notice danger only once density passes about 6 people per square metre, when evacuation is already failing.",
      "Heatmaps say where it is crowded, not which gate to open or what to tell people.",
    ],
    constraints: [
      "Warn minutes ahead, not after the fact.",
      "The risk score must be explainable, so an operator can trust it under pressure.",
      "Alerts must keep working when an AI provider fails; no raw video stored, no facial recognition.",
    ],
    diagramTitle: "Who does what during a surge",
    diagramLayers: [
      { cls: "c3", name: "Interfaces", detail: "Camera feeds in; a web dashboard and a mobile app out, synced over WebSockets." },
      { cls: "c2", name: "The model proposes", detail: "Gemini, then Groq, drafts calm English and Hindi announcements from the current risk." },
      { cls: "c1", name: "The code decides", detail: "OpenCV density and flow feed a transparent formula: density, gradient, deceleration, bottleneck penalty. It sets the level and the ETA." },
      { cls: "c0", name: "Real-time backend", detail: "FastAPI pushes risk updates to every screen; rule templates take over if every model is down." },
      { cls: "pz-h", name: "Where a person decides", detail: "The operator opens the gate and sends the marshals." },
    ],
    technologies: "Python, OpenCV, FastAPI, Pydantic, WebSockets, Gemini, Groq, Next.js 16 (dashboard), React Native / Expo (app)",
    roleIntro: [
      "Backend & AI Lead in a team of 3. Our entry took 3rd place at the TechNova 2026 Championship Finals.",
    ],
    contributions: [
      "Built the vision engine that estimates crowd density and movement speed from camera feeds.",
      "Designed the explainable risk engine that outputs a danger level and an estimated time until the crowd becomes critical.",
      "Built the fallback chain of AI providers (Gemini → Groq → rule templates) that writes English and Hindi alerts and keeps working if one provider fails.",
      "Built the real-time FastAPI backend that pushes live risk updates over WebSockets to the dashboard and the app; 33/33 tests passing.",
    ],
    decisions: [
      {
        chosen: "A transparent formula for risk, computed in code.",
        rejected: "A black-box model that outputs a score nobody can explain.",
        evidence: "Every alert can say why: which zone, how dense, how fast flow is slowing.",
      },
      {
        chosen: "LLMs only write the announcement; rule templates are the last fallback.",
        rejected: "Letting a model decide the risk level.",
        evidence: "If every provider is down, the warning still goes out, with plainer wording.",
      },
    ],
    takeaway: "In a safety system the model should write the message, never decide the danger.",
    measurements: [
      { value: "6–15 min", label: "Warning before a zone reaches critical density", method: "Risk engine ETA, per project README" },
      { value: "33/33", label: "Backend tests passing", method: "pytest suite" },
      { value: "3rd", label: "Place at the TechNova 2026 Championship Finals", method: "Unstop × ESSPL" },
    ],
    limits: [
      "Tested on recorded footage and simulations, not a live venue.",
      "Density estimates depend on camera angle and calibration.",
    ],
    githubUrl: "https://github.com/Swapnil-Ghosh06/Crowdshield",
  },
  {
    code: "S2",
    slug: "zigard",
    title: "Zigard — Telephony Voice Anti-Spoofing",
    shortTitle: "Zigard",
    role: "Model, evaluation & web app",
    summary:
      "Cloned-voice detector for Hindi telephony audio over G.711 and Opus codecs, achieving 3–4% Equal Error Rate on unseen cloning models.",
    statusLabel: "Research preview",
    statusDate: "2026",
    setting: "Applied AI / Speech Security",
    atAGlance: {
      whatItIs:
        "Audio anti-spoofing classifier trained for Hindi speech degraded by G.711 and Opus telephony codecs.",
      forWhom:
        "Voice security teams, telecom fraud checks, and Hindi call-center verification pipelines.",
      whatItChanges:
        "Drops Equal Error Rate to 3–4% on unseen voice cloning architectures under real codec compression.",
      myRole:
        "Architected the acoustic pipeline around an XLS-R backbone, calibrated codec-aware evaluation splits, and shipped the classification head and web verification app.",
    },
    problem: [
      "Most open-source speech deepfake detectors are benchmarked on clean, studio-grade English datasets. Once audio is spoken in Hindi and compressed through G.711 or Opus telephony codecs, the high-frequency cues those detectors rely on are largely gone.",
      "For real-time call verification, false rejections frustrate legitimate callers while false positives allow cloned voices straight through.",
    ],
    constraints: [
      "Must generalize to unseen voice-cloning generators rather than memorizing artifacts from a single TTS model.",
      "Must survive heavy narrowband packet loss, resampling, and G.711 / Opus compression.",
      "Decision threshold and confidence logging must remain deterministic and inspectable by fraud analysts.",
    ],
    diagramTitle: "Who does what during verification",
    diagramLayers: [
      {
        cls: "c3",
        name: "Interfaces",
        detail: "Ingests G.711 / Opus telephony audio streams and presents segment-level inspection in the web app.",
      },
      {
        cls: "c2",
        name: "The model proposes",
        detail: "Pretrained XLS-R acoustic backbone + lightweight classification head proposes spoof likelihood scores.",
      },
      {
        cls: "c1",
        name: "The code decides",
        detail: "Deterministic threshold and window-aggregation policy enforces operating-point bounds before pass/fail.",
      },
      {
        cls: "c0",
        name: "Production systems",
        detail: "Persists verification events and waveform scores for downstream fraud review.",
      },
      {
        cls: "pz-h",
        name: "Where a person decides",
        detail: "Analysts review borderline or flagged calls and approve policy threshold updates.",
      },
    ],
    technologies: "Python 3.12, PyTorch, XLS-R 300M + small head, G.711 / Opus codec simulation, GSAP + Lenis web app, 250 tests",
    roleIntro: [
      "I designed and built Zigard from dataset codec augmentation through model training and web deployment.",
    ],
    contributions: [
      "Built codec degradation pipelines simulating G.711 and Opus compression over Hindi speech samples.",
      "Paired an XLS-R self-supervised speech backbone with a lightweight classification head tailored for low-latency scoring.",
      "Evaluated strictly against unseen voice cloning systems so accuracy reflects real-world generalization.",
    ],
    decisions: [
      {
        chosen: "Train and evaluate with explicit G.711 and Opus codec degradation in the loop.",
        rejected: "Evaluating on clean studio WAV files and assuming performance transfers to phone lines.",
        evidence: "3–4% EER on cloning tools it never saw, measured over G.711 and Opus rather than clean studio audio.",
      },
      {
        chosen: "XLS-R multilingual acoustic representations with a lightweight classification head.",
        rejected: "Heavy end-to-end ensemble models that violate real-time call latency budgets.",
        evidence: "Multilingual acoustic pretraining preserved phonetic invariance across Hindi speakers while keeping inference fast.",
      },
    ],
    takeaway:
      "Voice security fails in the codec layer before the model layer: robustness comes from testing under real channel degradation.",
    measurements: [
      {
        value: "3–4%",
        label: "Equal Error Rate on unseen voice cloning systems over telephony codecs",
        method: "Evaluated on held-out Hindi cloning generators",
      },
      {
        value: "G.711 / Opus",
        label: "Telephony codec channels supported without external studio audio assumptions",
        method: "Channel-matched validation split",
      },
    ],
    limits: [
      "Performance characterizes tested Hindi telephony codecs and held-out generators in the evaluation suite.",
      "Extreme background noise or multi-speaker overlap reduces single-channel acoustic confidence.",
    ],
    githubUrl: "https://github.com/Swapnil-Ghosh06/Zigard",
    image: "/work/zigard.jpg",
  },
  {
    code: "S3",
    slug: "drishti",
    title: "DRISHTI: Voice-Driven Crime Intelligence",
    shortTitle: "DRISHTI",
    role: "AI Engine Lead · KSP Datathon 2026",
    summary:
      "An agentic assistant for Karnataka State Police: officers ask about crime data, FIRs and suspect networks by voice, in Kannada, Hindi or English.",
    statusLabel: "Grand finale",
    statusDate: "2026",
    setting: "Karnataka State Police Datathon · Hack2Skill",
    atAGlance: {
      whatItIs: "A voice-first, agentic intelligence assistant over police crime data, with maps, FIR lookup and suspect-network views.",
      forWhom: "Field officers and control-room staff, most of whom are more comfortable in Kannada or Hindi than in SQL and English forms.",
      whatItChanges: "An officer speaks a question; the engine picks the right data tools, answers in the officer's language and renders the matching visual.",
      myRole: "AI Engine Lead: owned the engine that turns speech into tool calls and returns structured responses that drive the voice and the interface.",
    },
    problem: [
      "Crime data sits in siloed CCTNS systems that need SQL knowledge, long forms and English. Officers who are not technical avoid them entirely.",
      "A hackathon build also has to survive free-tier limits: one rate-limited API key and the demo goes silent.",
    ],
    constraints: [
      "Understand and answer in English, Kannada and Hindi (Web Speech API in en-IN, hi-IN, kn-IN).",
      "The model may only act through declared data tools; it never touches records directly.",
      "Keep answering when a provider times out or rate-limits.",
    ],
    diagramTitle: "Who does what during a question",
    diagramLayers: [
      { cls: "c3", name: "Interface", detail: "Speech in and out in three languages, a mission-control dashboard with 9 modules." },
      { cls: "c2", name: "The model proposes", detail: "QuickML RAG first; Gemini 2.5 Flash as the agentic fallback, choosing among 9 declared live-data tools." },
      { cls: "c1", name: "The code decides", detail: "Only declared tools run, with typed arguments; key rotation and the Groq fallback are plain code, not prompts." },
      { cls: "c0", name: "Data systems", detail: "FIR, hotspot and suspect-network data; new FIRs parsed and stored in Catalyst NoSQL." },
      { cls: "pz-h", name: "Where a person decides", detail: "The officer reads the answer and the evidence behind it, and decides what to do." },
    ],
    technologies: "Gemini 2.5 Flash (function calling), Groq Llama 3.3 70B, QuickML RAG, Next.js, Zoho Catalyst, Web Speech API, Zia Translation",
    roleIntro: [
      "I led the AI engine for our KSP Datathon 2026 entry, which made the grand finale.",
    ],
    contributions: [
      "Built the engine's structured response contract (response_text, visualization, emotion, urgency, follow-ups, language) that the UI, voice orb and text-to-speech all read from.",
      "Wired Gemini function calling to 9 live-data tools so the model fetches hotspots, FIRs and networks instead of inventing them.",
      "Kept it alive on free tiers: automatic rotation across 15+ Gemini keys on HTTP 429, with Groq as the last-resort fallback.",
    ],
    decisions: [
      {
        chosen: "Let the model call declared tools and return a fixed JSON shape.",
        rejected: "Free-text answers that the UI would have to parse.",
        evidence: "One response drives the spoken answer, the widget to render and the urgency styling, with nothing to guess.",
      },
      {
        chosen: "A fallback chain in code: QuickML RAG → Gemini (15+ rotating keys) → Groq.",
        rejected: "A single provider and a single key.",
        evidence: "A timeout or rate limit changes who answers, not whether the officer gets an answer.",
      },
    ],
    takeaway: "For people who are not technical, accessibility is the feature: their language, their voice, and an answer every time.",
    measurements: [
      { value: "3", label: "Languages spoken and answered: English, Kannada, Hindi", method: "Web Speech API + Zia Translation" },
      { value: "9", label: "Live-data tools the agent can call", method: "Gemini function declarations" },
      { value: "15+", label: "Gemini API keys rotated automatically on rate limits", method: "Engine fallback code" },
    ],
    limits: [
      "Built on datathon data; real CCTNS integration would need department security review.",
      "Speech recognition quality limits dialect coverage.",
    ],
    githubUrl: "https://github.com/Swapnil-Ghosh06/kspdatathon2026",
    liveUrl: "https://slate-source-shqeshnc.onslate.in/",
    image: "/work/drishti.jpg",
  },
  {
    code: "S4",
    slug: "carebridge",
    title: "CareBridge — Deterministic Clinical Triage",
    shortTitle: "CareBridge",
    role: "Team Lead & Full-Stack · team of 4",
    summary:
      "Explainable chronic care triage platform combining continuous SSE wearable telemetry with a deterministic 8-rule escalation engine.",
    statusLabel: "Deployed",
    statusDate: "2026",
    setting: "Full-Stack Healthcare Systems",
    atAGlance: {
      whatItIs:
        "Real-time chronic care monitoring and deterministic triage platform for continuous patient telemetry.",
      forWhom:
        "Care coordinators and clinicians triaging remote patient streams without guessing why an alert fired.",
      whatItChanges:
        "Every escalation carries the exact rule, threshold, and vitals snapshot that triggered it.",
      myRole:
        "Lead and product architect in a team of 4 (CRCE, Jain University): owned the Next.js 14 SSE streaming architecture, the 8-rule triage engine and the audit dashboard.",
    },
    problem: [
      "Remote chronic care platforms often rely on opaque composite scores that alert clinicians without explaining which vital crossed which clinical boundary.",
      "In clinical triage, a missed threshold or unexplained risk number slows down response and creates liability.",
    ],
    constraints: [
      "Continuous wearable telemetry must stream smoothly without polling bottlenecks.",
      "Every triage classification must map 1:1 to a deterministic rule and an inspectable audit record.",
      "Zero black-box scoring on escalation verdicts.",
    ],
    diagramTitle: "Who does what during triage",
    diagramLayers: [
      {
        cls: "c3",
        name: "Interfaces",
        detail: "Server-Sent Events (SSE) live stream client and clinician triage console built in Next.js 14.",
      },
      {
        cls: "c1",
        name: "The code decides",
        detail: "Deterministic 8-rule escalation engine computes patient state with zero opaque ML black-box guessing.",
      },
      {
        cls: "c0",
        name: "Production systems",
        detail: "Records every rule evaluation and vitals snapshot into an inspectable audit log.",
      },
      {
        cls: "pz-h",
        name: "Where a person decides",
        detail: "Care staff acknowledge alerts and determine clinical follow-up from the audit trail.",
      },
    ],
    technologies: "Next.js 14, TypeScript, Server-Sent Events (SSE), Deterministic Rule Engine",
    roleIntro: [
      "Led team poweredbycaffine (4 people) to build CareBridge as a deterministic alternative to opaque health-scoring dashboards.",
    ],
    contributions: [
      "Implemented continuous wearable telemetry ingestion over Server-Sent Events (SSE).",
      "Codified an explicit 8-rule clinical escalation engine with full per-event audit trails.",
      "Deployed live production build on Vercel for responsive desktop and mobile clinical triage.",
    ],
    decisions: [
      {
        chosen: "Deterministic 8-rule triage engine with explicit threshold citations.",
        rejected: "Using an opaque regression/LLM risk score for escalation.",
        evidence: "100% explainability on every alert: clinicians see the exact rule and reading that fired.",
      },
      {
        chosen: "Server-Sent Events (SSE) over periodic client polling.",
        rejected: "5-second REST polling loops that miss transient spikes and waste bandwidth.",
        evidence: "Continuous push updates arrive immediately as telemetry ticks emit.",
      },
    ],
    takeaway:
      "Where safety and explainability matter most, deterministic rules beat opaque probabilistic scores.",
    measurements: [
      { value: "1,240+", label: "Synthetic patient records the alert logic was tested on", method: "Prototype test set" },
      { value: "<200 ms", label: "Hindi / Kannada / English voice intent parsing for medication and BP logs", method: "Voice-first patient app" },
      { value: "17 / 23", label: "Pages and reusable components delivered in Next.js + TypeScript", method: "Shipped build" },
    ],
    limits: [
      "Designed as a clinical decision-support prototype; medical deployment requires regulatory certification and EHR integration.",
    ],
    githubUrl: "https://github.com/Swapnil-Ghosh06/carebridge",
    liveUrl: "https://carebridge-eight-kohl.vercel.app/",
    image: "/work/carebridge.jpg",
  },
  {
    code: "S5",
    slug: "prism",
    title: "PRISM — Six-Agent Grounded BRD Engine",
    shortTitle: "PRISM",
    role: "Frontend Lead · Manipal Hackathon 2026",
    summary:
      "Multi-agent specification engine where six specialized agents critique, verify against live web evidence, and synthesize Business Requirements Documents.",
    statusLabel: "Deployed",
    statusDate: "2026",
    setting: "Manipal Hackathon 2026",
    atAGlance: {
      whatItIs:
        "Six-agent specification pipeline that drafts, challenges, grounds, and compiles Business Requirements Documents.",
      forWhom:
        "Product teams, founders, and engineering leads turning messy discovery notes into verifiable specs.",
      whatItChanges:
        "Unsupported claims are caught by an adversarial critic and anchored to live web sources with line-level provenance.",
      myRole:
        "Frontend Lead: built the React interface that runs the six-agent pipeline live, from idea intake to the cited BRD viewer.",
    },
    problem: [
      "Single-pass LLM document generators produce fluent but ungrounded specifications full of invented market statistics, contradictory requirements, and missing edge cases.",
      "Without structured critique and external evidence verification, teams waste engineering cycles building against flawed specs.",
    ],
    constraints: [
      "Every requirement claim requiring external context must carry a verified live source.",
      "Drafting agents and critic agents must remain decoupled so critiques are genuinely adversarial.",
      "Final output must preserve line-level provenance back to source briefs or retrieved evidence.",
    ],
    diagramTitle: "Who does what across the 6 agents",
    diagramLayers: [
      {
        cls: "c3",
        name: "Interfaces",
        detail: "React brief intake, agent pipeline progress tracker, and cited BRD viewer.",
      },
      {
        cls: "c2",
        name: "The model proposes",
        detail: "Six role-separated Python agents draft sections, run adversarial critique, and retrieve live evidence.",
      },
      {
        cls: "c1",
        name: "The code decides",
        detail: "Orchestration state machine enforces schema completeness and citation binding before finalizing.",
      },
      {
        cls: "c0",
        name: "Production systems",
        detail: "Renders the compiled BRD with traceable source links and exportable structure.",
      },
      {
        cls: "pz-h",
        name: "Where a person decides",
        detail: "Stakeholders approve scope trade-offs and resolve flagged ambiguities.",
      },
    ],
    technologies: "Python, FastAPI, Gemini 2.0 Flash, GCP Storage & BigQuery, React 18 + Vite, 229 tests",
    roleIntro: [
      "Frontend Lead on PRISM at Manipal Hackathon 2026, building the interface for a six-agent swarm that stress-tests a startup idea.",
    ],
    contributions: [
      "Built the React 18 + Vite frontend: idea intake, live swarm progress for each of the six personas, and the cited BRD view.",
      "Made agent disagreement visible, so a founder sees which persona objected and why before reading the final document.",
      "Shipped the deployed build on Vercel for the hackathon demo.",
    ],
    decisions: [
      {
        chosen: "Separate adversarial critique + live web grounding pass.",
        rejected: "Single mega-prompt generating a full BRD in one completion.",
        evidence: "Caught ungrounded assumptions during review pass and anchored specs to verifiable citations.",
      },
    ],
    takeaway:
      "Multi-agent systems earn their complexity only when roles enforce genuine verification rather than echoing one prompt.",
    measurements: [
      {
        value: "6 AGENTS",
        label: "Specialized drafting, adversarial critique, and grounding roles",
        method: "Orchestrator architecture",
      },
      {
        value: "LINE-CITED",
        label: "Every synthesized requirement carries explicit brief or live web provenance",
        method: "Output schema contract",
      },
    ],
    limits: [
      "Synthesis latency scales with live web verification depth across long multi-file briefs.",
    ],
    githubUrl: "https://github.com/Swapnil-Ghosh06/Prism",
    liveUrl: "https://prism-nu-five.vercel.app/",
    image: "/work/prism.jpg",
  },
  {
    code: "S6",
    slug: "ecosphere",
    title: "EcoSphere ESG — Real-Time Carbon & CSR",
    shortTitle: "EcoSphere ESG",
    role: "Frontend Lead · team of 3",
    summary:
      "Real-time Scope 1/2/3 carbon accounting and CSR gamification platform shipped as Frontend Lead in an 8-hour sprint at Odoo Hackathon 2026.",
    statusLabel: "National finalist",
    statusDate: "2026",
    setting: "Odoo Hackathon 2026 · Team of 3",
    atAGlance: {
      whatItIs:
        "Real-time ESG compliance, carbon tracking, and employee CSR gamification web application.",
      forWhom:
        "Sustainability officers, compliance auditors, and enterprise teams tracking Scope 1/2/3 targets.",
      whatItChanges:
        "Unifies live emissions computation, governance SLA tracking, and real-time CSR engagement in a zero-refresh dashboard.",
      myRole:
        "Frontend Lead in a 3-person team — architected and shipped the entire React 19 + TypeScript UI, Socket.IO client, Recharts views, and animations in 8 hours.",
    },
    problem: [
      "Enterprise ESG tracking typically lives in fragmented quarterly spreadsheets with zero real-time visibility into Scope 1/2/3 emissions or employee CSR participation.",
      "Under an 8-hour hackathon clock, the team had to ship a production-grade UI backed by real PostgreSQL persistence and live WebSocket updates.",
    ],
    constraints: [
      "8-hour end-to-end build window from empty repository to submitted production deployment.",
      "Executive charts and CSR leaderboards must update live over Socket.IO without page reloads.",
      "Carbon calculations and governance SLA statuses must compute deterministically on the backend.",
    ],
    diagramTitle: "Who does what in EcoSphere",
    diagramLayers: [
      {
        cls: "c3",
        name: "Interfaces",
        detail: "React 19 + TypeScript 6 + Zustand 5 + Recharts 3 + Framer Motion & GSAP executive UI.",
      },
      {
        cls: "c1",
        name: "The code decides",
        detail: "Zod validation, Scope 1/2/3 emission factor math, and governance SLA state checks.",
      },
      {
        cls: "c0",
        name: "Production systems",
        detail: "Express + Prisma 5 + PostgreSQL 16 + Socket.IO real-time event broadcast.",
      },
      {
        cls: "pz-h",
        name: "Where a person decides",
        detail: "Sustainability leads review audit logs, compliance SLAs, and policy sign-offs.",
      },
    ],
    technologies: "React 19, TypeScript, Zustand, Recharts, Socket.IO, Framer Motion, GSAP, Express, Prisma, PostgreSQL",
    roleIntro: [
      "Served as Frontend Lead during the 8-hour Odoo Hackathon 2K26 sprint alongside Vedesh S Khatri and Aman Jain.",
    ],
    contributions: [
      "Led frontend architecture and delivered executive Scope 1/2/3 visualizations with zero-refresh Socket.IO updates.",
      "Built the CSR gamification module featuring live XP progression, badge awards, and real-time leaderboards.",
      "Integrated governance policy trackers, audit logs, and SLA dashboards against the Express + Prisma backend.",
    ],
    decisions: [
      {
        chosen: "Zustand state slices paired with Socket.IO push events.",
        rejected: "Prop-drilled polling intervals across chart and leaderboard widgets.",
        evidence: "Kept executive metrics, CSR ranks, and toast notifications synchronized within an 8-hour build.",
      },
    ],
    takeaway:
      "Tight architectural boundaries between state store, WebSocket transport, and backend validation let a 3-person team ship full-stack software in 8 hours.",
    measurements: [
      {
        value: "8 HRS",
        label: "From zero to submitted, live-deployed full-stack ESG platform",
        method: "Odoo Hackathon 2K26 sprint",
      },
      {
        value: "SCOPE 1–3",
        label: "Automated carbon accounting paired with live Socket.IO CSR leaderboard",
        method: "Shipped feature scope",
      },
    ],
    limits: [
      "Hackathon emission factors require enterprise-specific calibration before formal statutory ESG filing.",
    ],
    githubUrl: "https://github.com/Swapnil-Ghosh06/ecosphere-esg",
    liveUrl: "https://ecosphere-esg-seven.vercel.app",
  },

];

export const OTHER_WORK: OtherProject[] = [
  {
    title: "RippleGuard",
    description:
      "Dependency blast-radius simulator: pick an npm or PyPI package, poison it, and watch what breaks across the whole transitive tree (deps.dev graph + OSV CVEs).",
    meta: "JavaScript · deps.dev · OSV",
    kind: "Web",
    githubUrl: "https://github.com/Swapnil-Ghosh06/RippleGuard",
    liveUrl: "https://rippleguard-nine.vercel.app",
    image: "/work/rippleguard.jpg",
  },
  {
    title: "GhostEmployee",
    description:
      "Proactive Slack-native AI task delegation daemon built with FastAPI, Slack Bot SDK, a GSAP telemetry UI, and an in-memory fallback that keeps scheduling running when PostgreSQL drops.",
    meta: "FastAPI · Slack SDK · Active",
    kind: "AI",
    githubUrl: "https://github.com/Swapnil-Ghosh06/Ghost-employee",
  },
  {
    title: "PersonaNet / PolicySim",
    description:
      "Simulates 50 distinct AI personas over a NetworkX social graph reacting to policy changes and information cascades via Groq Llama 3.1 8B and FastAPI.",
    meta: "Next.js 14 · NetworkX · Groq",
    kind: "AI",
    githubUrl: "https://github.com/Swapnil-Ghosh06/PersonaNet_Final",
  },
  {
    title: "REPO-LENS",
    description:
      "Chrome MV3 RAG extension that chunks GitHub repositories, embeds code into ChromaDB (text-embedding-004), and answers architectural questions right inside GitHub.",
    meta: "Chrome MV3 · ChromaDB · Gemini",
    kind: "AI",
    githubUrl: "https://github.com/Swapnil-Ghosh06/REPO-LENS",
  },
  {
    title: "LIDAR AV Intersection",
    description:
      "360° Three.js WebGL LIDAR raycasting simulation at an urban intersection featuring real-time point clouds, Time-To-Collision danger zones, and emergency vehicle priority.",
    meta: "Three.js · WebGL · Team of 6",
    kind: "Sims",
    githubUrl: "https://github.com/Swapnil-Ghosh06/LIDAR-SYSTEM",
    liveUrl: "https://lidar-system-swap.vercel.app",
  },
  {
    title: "BrokeBoy",
    description:
      "Full-stack student expense tracker with INR analytics, animated UI components, and serverless Express + MongoDB Atlas backend (FOSS Club Finalist).",
    meta: "React · MongoDB · Vercel",
    kind: "Web",
    githubUrl: "https://github.com/Swapnil-Ghosh06/BROKEBOY",
    liveUrl: "https://brokeboy.vercel.app",
    image: "/work/brokeboy.jpg",
  },
  {
    title: "TapNex RAG Chatbot",
    description:
      "Zero-dependency single-HTML-file client-side RAG pipeline (tokenization, chunk scoring, Top-K retrieval, hallucination guardrails) shipped at Vibeathon 2026.",
    meta: "Vanilla JS · Groq · Vibeathon 2026",
    kind: "AI",
  },
  {
    title: "IdeaFlow",
    description:
      "189-frame scrollytelling HTML5 Canvas engine with requestAnimationFrame and lerp scroll smoothing — zero external libraries, built in 24h at Vibeathon 2026.",
    meta: "Canvas API · Zero-Dep · 2026",
    kind: "Web",
    githubUrl: "https://github.com/Swapnil-Ghosh06/Startup-Validator-",
  },
  {
    title: "LinkSnap",
    description:
      "Client-side URL management SPA with per-user isolation, click analytics, expiration logic, and hash-based routing inside a single HTML file on Netlify.",
    meta: "HTML5 · Hash SPA · Netlify",
    kind: "Web",
  },
  {
    title: "Smart Traffic Controller",
    description:
      "Interactive multi-lane Canvas traffic control simulation with mode-based behavioral switching and live Vercel deployment.",
    meta: "Canvas API · Vercel · 2025",
    kind: "Sims",
    githubUrl: "https://github.com/Swapnil-Ghosh06/Smart-Traffic-Controller",
    liveUrl: "https://smart-traffic-controller-swap.vercel.app",
    image: "/work/traffic.jpg",
  },
  {
    title: "InternFox",
    description:
      "Student internship discovery and filtering platform.",
    meta: "Full-Stack · 2025",
    kind: "Web",
  },
  {
    title: "Scriptmind",
    description:
      "Python + Computer Vision pipeline converting typed documents into personalized handwriting samples and styled PDF output.",
    meta: "Python · OpenCV · 2025–2026",
    kind: "AI",
  },
  {
    title: "Zenkai OS",
    description:
      "A bare-metal Rust microkernel that boots through UEFI into its own desktop, with a shell, a file manager and an OS lab for page-replacement research. Built for his operating systems course.",
    meta: "Rust · no_std · UEFI",
    kind: "Systems",
    githubUrl: "https://github.com/Swapnil-Ghosh06/Zenkai_Os",
  },
  {
    title: "THERMA",
    description:
      "Shelter design and decision support for staying warm at high altitude, built for DRDO's problem statement 26051 at Smart India Hackathon 2026. He led UI/UX.",
    meta: "FastAPI · React · SIH 2026",
    kind: "Web",
    githubUrl: "https://github.com/Swapnil-Ghosh06/highoncaffeine",
    liveUrl: "https://highoncaffeine.vercel.app",
  },
  {
    title: "Urban Furniture ERP",
    description:
      "An offline-first ERP with strict double-entry accounting for a furniture business, built at the Odoo Hackathon 2026 finale in Gandhinagar.",
    meta: "React · Node · PostgreSQL",
    kind: "Web",
    githubUrl: "https://github.com/Swapnil-Ghosh06/Urban-Furniture-Accounting-System",
  },
  {
    title: "Disaster Relief Mapper",
    description:
      "A 3D map that floods a region or sends a cyclone through it, knocks shelters offline and reroutes people to the nearest aid that is still open.",
    meta: "deck.gl · Three.js · Python",
    kind: "Sims",
    githubUrl: "https://github.com/Swapnil-Ghosh06/disaster-relief-mapper",
  },
  {
    title: "PhonePrint",
    description: "A visual discrete-maths lab that models how students pick a smartphone, from brand loyalty to feature trade-offs. 152 tests.",
    meta: "Next.js · Framer Motion · Vitest",
    kind: "Web",
    githubUrl: "https://github.com/Swapnil-Ghosh06/PhonePrint",
    liveUrl: "https://phone-print-roan.vercel.app",
  },
  {
    title: "Turing Club website",
    description: "The official website of The Turing Club at Jain University, where he runs social media and tech.",
    meta: "JavaScript · Club",
    kind: "Web",
    githubUrl: "https://github.com/Swapnil-Ghosh06/turing-webstie",
  },
];

export const SKILLS = [
  ["Languages", "Python, TypeScript, JavaScript, HTML, CSS"],
  ["AI / ML", "PyTorch, XLS-R, OpenCV, RAG, LLM integration (Gemini, Groq), function calling, prompt engineering"],
  ["Backend", "FastAPI, Node.js, REST, WebSockets, SSE, PostgreSQL, MongoDB, SQLite"],
  ["Frontend", "React, Next.js, Tailwind CSS, Recharts, Web Speech API"],
  ["Cloud", "Vercel, Google Cloud, Zoho Catalyst, Git/GitHub"],
];

export const RECOGNITIONS = [
  { event: "TechNova 2026 · Unstop × ESSPL", result: "3rd place, national Championship Finals", project: "CrowdShield · Team Lead, Backend & AI" },
  { event: "Pitch: Zero to One · CRCE, FET Jain", result: "1st place", project: "CareBridge · Team Lead" },
  { event: "Odoo Hackathon 2K26", result: "National-level finalist, top 1% of 20,000+", project: "EcoSphere · Frontend Lead" },
  { event: "Karnataka State Police Datathon 2026", result: "National grand finale", project: "DRISHTI · AI Engine Lead" },
  { event: "LOLgorithm 2026", result: "2nd place, cash prize", project: "Team AKATSUKI" },
  { event: "Vibeathon 2026 · Cognito Club", result: "4 deployed projects in 24 hours", project: "Team Defraud" },
  { event: "Yugaantar Hackathon · Scaler School of Technology", result: "Zero-shot DOOM agent, 51.9% of unseen maps cleared", project: "Deep RL · team of 4" },
  { event: "Smart India Hackathon", result: "Selected participant", project: "THERMA (DRDO PS 26051) · UI/UX Lead" },
  { event: "Manipal Hackathon 2026", result: "Two builds shipped", project: "PRISM, RippleGuard · Frontend Lead" },
];

export type Post = {
  /** The LinkedIn activity id: the post's link is built from it. */
  id: string;
  /** "YYYY-MM", when it was posted. */
  on: string;
  title: string;
  what: string;
  /** The result, when there was one: shown as a ribbon. */
  tag?: string;
  /** Photo links (all on Cloudinary, except a project screenshot from public/work). */
  pics: string[];
  /** Link to the post, for posts added from the site (built-in posts link by id). */
  url?: string;
  github?: string;
};

// Post photos live on Cloudinary (posts/static/<name>), not in the site's own files, so the repo doesn't grow with them.
// Cloudinary sends each one at most 1200 px wide, in the lightest format the browser takes. The cloud name is public.
const photo = (name: string) => `https://res.cloudinary.com/mnf9vihu/image/upload/c_limit,w_1200,q_auto,f_auto/posts/static/${name}`;
const pics = (name: string, n: number) => Array.from({ length: n }, (_, i) => photo(`${name}-${i + 1}`));

/** His 2026 run, from his own LinkedIn posts, newest first. Results here are the ones his posts and résumé state. */
export const POSTS: Post[] = [
  { id: "7534860116161048576", on: "2026-12", title: "Zigard: catching cloned voices", what: "His research preview for spotting AI-cloned voices on Hindi and Indian phone calls, from an XLS-R 300M speech model with a detection head he trained himself.", pics: ["/work/zigard.jpg"] },
  { id: "7533015272182611968", on: "2026-11", title: "On the floor at WeAreDevelopers India", what: "Two days at BIEC with the industry's builders, a hands-on IBM Bob session, and a reunion with people he first met at the KSP Datathon finals.", pics: [photo("wad-0"), ...pics("wad", 3)] },
  { id: "7531943150978826240", on: "2026-11", title: "An AI that plays DOOM on maps it's never seen", what: "Deep reinforcement learning at Yugaantar: an agent that navigates, fights and unlocks doors zero-shot, clearing 51.9% of 27 unseen maps at about 2–3 ms a step on one CPU thread.", tag: "51.9% zero-shot", pics: [photo("doom-0"), ...pics("doom", 4)] },
  { id: "7530134950180782080", on: "2026-11", title: "Selected for Social Winter of Code, Season 7", what: "Open-source contributor for winter 2026–27, shipping into codebases that real communities depend on.", pics: pics("swoc", 1) },
  { id: "7519768684291190785", on: "2026-10", title: "All 10 Google Cloud skill badges", what: "The full Learn with Communities track: Vertex AI Gemini, Vision and Speech APIs, IAM and deployment.", pics: pics("gcloud", 3) },
  { id: "7516733419368751105", on: "2026-10", title: "Running the Turing Club auditions", what: "On the panel that picked the club's next generation, across tech and creative.", pics: pics("turing", 2) },
  { id: "7516328355114369024", on: "2026-10", title: "1st place at CRCE's Pitch: Zero to One", what: "He led CareBridge, an explainable chronic-care triage platform, and the team took the top spot after defending it in front of the jury.", tag: "1st place", pics: pics("crce", 3) },
  { id: "7515973485345681408", on: "2026-10", title: "Two builds at Manipal Hackathon", what: "Frontend lead on PRISM, a six-agent swarm that stress-tests startup ideas (229 passing backend tests), and on RippleGuard, a supply-chain blast-radius simulator.", pics: pics("manipal", 3) },
  { id: "7506185397367119872", on: "2026-09", title: "Lead of GDG on Campus, FET Jain", what: "From member to lead in a few months, now running the campus developer community.", pics: pics("gdg", 1) },
  { id: "7505815318028718080", on: "2026-09", title: "TechNova 2026 Championship Finals", what: "He led CrowdShield, an AI early-warning system for crowd crush with a live digital twin, all the way to the national finals in Bhubaneswar.", tag: "3rd place", pics: pics("technova", 4) },
  { id: "7503594772582834176", on: "2026-09", title: "Odoo Hackathon national finals", what: "From 20,000+ registrations to the 24-hour finale at Odoo India HQ, shipping an ERP with an AI CFO copilot, GST compliance and a 3D showroom.", tag: "National finalist", pics: pics("odoo", 3) },
  { id: "7496042274234228736", on: "2026-08", title: "DRISHTI at the KSP Datathon grand finale", what: "One of the final teams for the Karnataka State Police: bilingual Kannada–English voice AI and RAG over crime data, with Swapnil as the AI engineer.", tag: "Grand finale", pics: pics("ksp", 2) },
  { id: "7490602488748957697", on: "2026-08", title: "Bengaluru India Nano 2026", what: "Where AI meets nanotech, semiconductors and deep-tech policy.", pics: pics("nano", 2) },
  { id: "7488972476207603713", on: "2026-07", title: "Top 1% of 20,000+ at the Odoo qualifier", what: "8 hours, three people: EcoSphere, a real-time ESG platform with carbon tracking and a live leaderboard, earned the ticket to the finals.", tag: "Top 1%", pics: pics("odooq", 3) },
  { id: "7485166680348712960", on: "2026-07", title: "GSoC meetup at Google Ananta", what: "An afternoon with Google Summer of Code contributors, hosted by GDG Bangalore.", pics: pics("gsoc", 3) },
  { id: "7480645602226102272", on: "2026-06", title: "Launched RepoLens", what: "His solo browser extension for chatting with any GitHub repo, every answer cited to file and line. He used it to debug a real open-source repo days later.", pics: pics("repolens", 2) },
  { id: "7473702243758813184", on: "2026-06", title: "Built PersonaNet", what: "Runs a policy question past 50 AI personas, maps the echo chambers they form, then drafts a full policy brief.", pics: [] },
  { id: "7461233531860463616", on: "2026-05", title: "Full-stack workshop, shipped", what: "Three months of React, Node and MongoDB at FOSS Club, finished by deploying BrokeBoy end to end.", pics: pics("foss", 3) },
  { id: "7451979279942254592", on: "2026-04", title: "A smarter traffic signal", what: "Logic-driven signals that cut average waiting by about 51% and ambulance delay by about 82% in simulation.", pics: pics("traffic", 2) },
  { id: "7430854393270296576", on: "2026-02", title: "2nd place at LOLgorithm", what: "Anova Club's logic contest at Jain University, with a cash prize.", tag: "2nd place", pics: pics("lol", 3) },
  { id: "7411817786059964416", on: "2025-12", title: "First internship, done", what: "Marketing research at LISTARIA.", pics: pics("listaria", 1) },
  { id: "7374454747593965568", on: "2025-09", title: "On stage at Smart India Hackathon 2025", what: "Pitched his team's solution to the mentors and judges, in his first semester.", pics: pics("sih", 3) },
];

export type Role = {
  title: string;
  /** "YYYY-MM". Experience roles only; the duration is worked out from these. */
  from?: string;
  /** "YYYY-MM", or left out while the role is current. */
  to?: string;
  /** Shown instead of from/to, for schooling. */
  period?: string;
  detail?: string;
  what: string;
};

export type Org = { name: string; logo: string; kind: "Experience" | "Education"; meta: string; roles: Role[] };

// Matches his LinkedIn Experience and Education sections, oldest first.
export const EXPERIENCE: Org[] = [
  {
    name: "Maharishi Vidya Mandir",
    logo: "/logos/mvm.png",
    kind: "Education",
    meta: "Senior Secondary School",
    roles: [{ title: "Class XII, PCCM + AI", period: "2011 – 2025", what: "Football, public speaking and quiz competitions on the side." }],
  },
  {
    name: "Jain (Deemed-to-be) University",
    logo: "/logos/jain.png",
    kind: "Education",
    meta: "Bengaluru",
    roles: [{ title: "B.Tech, AI & ML", period: "2025 – 2029", detail: "Grade 9.6", what: "Where most of the projects on this site started." }],
  },
  {
    name: "LISTARIA",
    logo: "/logos/listaria.png",
    kind: "Experience",
    meta: "Internship · Bengaluru",
    roles: [{ title: "Marketing Research Intern", from: "2025-09", to: "2026-05", what: "Market research for the team, his first internship." }],
  },
  {
    name: "The Turing Club",
    logo: "/logos/turing.png",
    kind: "Experience",
    meta: "Part-time · On-site",
    roles: [
      {
        title: "Technical Member",
        from: "2026-09",
        what: "Building and maintaining club projects, running technical workshops, and mentoring at the club's hackathons.",
      },
      {
        title: "Social Media Lead",
        from: "2026-09",
        what: "Promoted after 11 months as PR specialist. Owns the content calendar, platform growth and event promotion with the tech and design teams.",
      },
      { title: "Marketing and PR Specialist", from: "2025-11", to: "2026-09", what: "Announcements, promotions and communication for club initiatives." },
    ],
  },
  {
    name: "GDG on Campus, FET Jain",
    logo: "/logos/gdg.png",
    kind: "Experience",
    meta: "Google Developer Groups · Bengaluru",
    roles: [
      {
        title: "President",
        from: "2026-09",
        what: "Leads the campus developer community: technical sessions, hackathons and project-based learning, run end to end with a core team he recruited.",
      },
      { title: "Technical Team Member", from: "2026-07", to: "2026-08", what: "Supported events and sessions on the core technical team before moving into the lead role." },
    ],
  },
  {
    name: "Social Winter of Code",
    logo: "/logos/swoc.png",
    kind: "Experience",
    meta: "Season 7 · Remote",
    roles: [{ title: "Open Source Contributor", from: "2026-11", what: "Selected as a contributor for SWOC Season 7, the open-source program for winter 2026–27." }],
  },
];
