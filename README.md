<a id="top"></a>

<div align="center">

<a href="#visual-tour">
  <img src="./docs/header-banner.svg" alt="Swapnil Ghosh — SwapOS 5 Interactive AI/ML Portfolio Header" width="100%" />
</a>

<br /><br />

<p>
  <a href="https://nextjs.org"><img src="https://img.shields.io/badge/Next.js-16-1f4d3c?style=for-the-badge&logo=nextdotjs&logoColor=f4f1ea" alt="Next.js 16" /></a>
  <a href="https://react.dev"><img src="https://img.shields.io/badge/React-19-16372b?style=for-the-badge&logo=react&logoColor=ffd54a" alt="React 19" /></a>
  <a href="https://threejs.org"><img src="https://img.shields.io/badge/Three.js-WebGL-1f4d3c?style=for-the-badge&logo=threedotjs&logoColor=ffd54a" alt="Three.js WebGL" /></a>
  <a href="https://www.typescriptlang.org"><img src="https://img.shields.io/badge/TypeScript-5.8-16372b?style=for-the-badge&logo=typescript&logoColor=f4f1ea" alt="TypeScript 5.8" /></a>
  <a href="https://tailwindcss.com"><img src="https://img.shields.io/badge/Tailwind_CSS-4-1f4d3c?style=for-the-badge&logo=tailwindcss&logoColor=4fc58a" alt="Tailwind CSS 4" /></a>
  <a href="#architecture--verification"><img src="https://img.shields.io/badge/Tests-25%2F25_Passing-ff5b36?style=for-the-badge" alt="25/25 Tests Passing" /></a>
</p>

<h3>
  <em>A tactile desktop OS on the web — built around one engineering rule:<br />
  <mark>the model proposes, and the code decides.</mark></em>
</h3>

<p>
  <a href="#visual-tour"><strong>Visual Tour</strong></a>
  &nbsp;·&nbsp;
  <a href="#three-mat-themes"><strong>Themes</strong></a>
  &nbsp;·&nbsp;
  <a href="#inside-swapos-5"><strong>SwapOS Features</strong></a>
  &nbsp;·&nbsp;
  <a href="#case-studies"><strong>Case Studies (6)</strong></a>
  &nbsp;·&nbsp;
  <a href="#workbench-builds"><strong>Workbench (18)</strong></a>
  &nbsp;·&nbsp;
  <a href="#architecture--verification"><strong>Architecture & Security</strong></a>
  &nbsp;·&nbsp;
  <a href="#quick-start"><strong>Run Locally</strong></a>
</p>

</div>

---

<br />

<div align="center">

> **Swapnil Ghosh** · B.Tech CSE (AI & ML), Jain University, Bengaluru (`9.6/10` GPA)  
> President, **GDG on Campus FET Jain** · Technical Member & Social Media Lead, **The Turing Club** · Contributor, **Social Winter of Code S7**

</div>

Instead of a static scroll of cards, this portfolio is **SwapOS 5** — an interactive cutting-mat desktop inspired by architectural drafting surfaces and classic desktop operating systems. Visitors can throw the hero typography across the mat, peel and fling stickers, orbit a live 3D GitHub contribution skyline, play tracks from **Swapnil FM**, explore case studies tucked inside frosted marbled glass folders, run shell commands in a built-in terminal, and interrogate **Bip** — a code-rigged 3D Three.js desk fox backed by Gemini and project README retrieval.

<br />

## Visual Tour

<div align="center">
  <img src="./docs/screenshots/desk-mat.png" alt="SwapOS 5 Home Desk in Cutting Mat theme with Bip 3D fox, interactive Polaroid, marbled project folder, Swapnil FM, and 3D GitHub Skyline" width="100%" />
  <p><em>Home Desk in the default <strong>Cutting Mat</strong> (<code>#1f4d3c</code>) theme — interactive pointer-tracking rulers, throwable <code>JellyName</code> letters, sticker trail, 3D WebGL Bip, frosted glass project folder, Swapnil FM vinyl widget, and live 3D GitHub skyline.</em></p>
</div>

<br />

### Three Mat Themes

Press the appearance toggle in the top menu bar, open `⌘K` Command Search, or run `theme <name>` inside `/terminal` to switch themes persistently via `localStorage` without flash-of-unstyled-content:

<table>
  <tr>
    <td width="33.3%" align="center">
      <img src="./docs/screenshots/desk-mat.png" alt="Cutting mat dark green drafting theme" />
      <br />
      <strong>Cutting Mat</strong> (<code>mat</code>)
      <br />
      <sub>Drafting green <code>#1f4d3c</code> · Canary <code>#ffd54a</code> · Signal <code>#ff5b36</code></sub>
    </td>
    <td width="33.3%" align="center">
      <img src="./docs/screenshots/desk-graphite.png" alt="Graphite charcoal studio theme" />
      <br />
      <strong>Graphite</strong> (<code>graphite</code>)
      <br />
      <sub>Studio charcoal <code>#151719</code> · Amber <code>#ffb02e</code> · Crisp ink</sub>
    </td>
    <td width="33.3%" align="center">
      <img src="./docs/screenshots/desk-paper.png" alt="Graph paper light editorial theme" />
      <br />
      <strong>Graph Paper</strong> (<code>paper</code>)
      <br />
      <sub>Warm paper <code>#f1ede3</code> · Blueprint <code>#2550c8</code> · Vermilion</sub>
    </td>
  </tr>
</table>

<br />

### Interactive Desktop Apps & Tools

Every route behaves like an OS sheet zooming smoothly into place with React 19 `ViewTransition` shared-element morphs (`desk-in` / `desk-out` / `app-open` / `app-close`):

<table>
  <tr>
    <td width="50%" align="center">
      <img src="./docs/screenshots/desk-bip-ask.png" alt="Ask Bip AI assistant answering a preset question on the desk" />
      <br />
      <strong>Ask Bip — Context-Aware AI Desk Guide</strong>
      <br />
      <sub>Bip thinks, hops, and answers recruiter questions using FAQ cache, live GitHub README context, and multi-key Gemini rotation.</sub>
    </td>
    <td width="50%" align="center">
      <img src="./docs/screenshots/command-search.png" alt="Command-K spotlight launcher filtering pages, projects, music, and themes" />
      <br />
      <strong>Spotlight Launcher (<code>⌘K</code> / <code>Ctrl+K</code>)</strong>
      <br />
      <sub>Keyboard-navigable launcher indexing all routes, 6 case studies, 7 Swapnil FM tracks, themes, and clipboard email copy.</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" align="center">
      <img src="./docs/screenshots/terminal.png" alt="SwapOS Terminal executing whoami, fetch, ls, and chai commands" />
      <br />
      <strong>Built-in <code>SwapOS Terminal</code> (<code>/terminal</code>)</strong>
      <br />
      <sub>Tab-autocompleted command shell with history navigation, ASCII fetch specs, theme/music triggers, and hidden easter-egg commands.</sub>
    </td>
    <td width="50%" align="center">
      <img src="./docs/screenshots/say-hi.png" alt="Say Hi contact sheet with draggable Bip postage stamp postcard" />
      <br />
      <strong>Postcard Contact Sheet (<code>/hi</code>)</strong>
      <br />
      <sub>Write a note and drag the Bip <code>₹5</code> postage stamp onto the corner box to stamp, postmark, and compose directly in your mail app — zero backend abuse surface.</sub>
    </td>
  </tr>
</table>

<br />

### Case Studies, Frosted Folders & Flippable Workbench

<table>
  <tr>
    <td width="50%" align="center">
      <img src="./docs/screenshots/work-folders.png" alt="Work shelf displaying 6 marbled glass project folders" />
      <br />
      <strong>Glass Case-Study Shelf (<code>/work</code>)</strong>
      <br />
      <sub>6 flagship builds housed inside bespoke marbled &amp; streaked <code>GlassFolder</code> sleeves with fanned project screenshots, repo links, and live demos.</sub>
    </td>
    <td width="50%" align="center">
      <img src="./docs/screenshots/work-workbench.png" alt="Workbench grid with filter chips and flipped RippleGuard card" />
      <br />
      <strong>The Workbench — 18 Flippable Build Cards</strong>
      <br />
      <sub>Taped poster &amp; screenshot cards filterable across <em>AI</em>, <em>Web apps</em>, <em>Simulations</em>, and <em>Systems</em> — tap any card to flip for engineering notes and links.</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" align="center">
      <img src="./docs/screenshots/case-study-top.png" alt="CrowdShield case study header and summary metrics" />
      <br />
      <strong>Deep Case Study View (<code>/work/[slug]</code>)</strong>
      <br />
      <sub>Editorial breakdown covering context, constraints, interactive previews, trade-off decisions, measurable results, and honest engineering limits.</sub>
    </td>
    <td width="50%" align="center">
      <img src="./docs/screenshots/case-study-layers.png" alt="CrowdShield 5-layer architecture stack separating LLM proposals from deterministic code" />
      <br />
      <strong>Layered Decision Architecture</strong>
      <br />
      <sub>Visualizes the boundary between interface I/O, LLM proposals, deterministic application logic, real-time transport, and human sign-off.</sub>
    </td>
  </tr>
</table>

<br />

### Story, 3D GitHub Skyline & Timeline

<table>
  <tr>
    <td width="33.3%" align="center">
      <img src="./docs/screenshots/about-top.png" alt="About page intro, shared Polaroid morph, and Now status card" />
      <br />
      <strong>About &amp; Live Now Card (<code>/about</code>)</strong>
      <br />
      <sub>Shared-element Polaroid morph + live grid showing current build, GDG leadership, SWOC S7, and Swapnil FM repeat track.</sub>
    </td>
    <td width="33.3%" align="center">
      <img src="./docs/screenshots/about-skyline.png" alt="Interactive 3D isometric GitHub contribution skyline showing 2,955 contributions" />
      <br />
      <strong>3D GitHub Contribution Skyline</strong>
      <br />
      <sub>ISR-fetched every 5 hours from GitHub with snapshot fallback — orbit in 3D or toggle 2D grid with streak &amp; busiest-day telemetry.</sub>
    </td>
    <td width="33.3%" align="center">
      <img src="./docs/screenshots/about-timeline.png" alt="Interactive Experience timeline, hackathon recognitions, and toolkit" />
      <br />
      <strong>Interactive Timeline &amp; Toolkit</strong>
      <br />
      <sub>Chronological milestones across education, internships, Turing Club, GDG on Campus, SWOC, hackathon wins, and engineering stack.</sub>
    </td>
  </tr>
</table>

<br />

### Optimized for Mobile & Touch

<div align="center">
<table>
  <tr>
    <td width="33.3%" align="center">
      <img src="./docs/screenshots/mobile-desk.png" alt="Mobile view of SwapOS 5 Home Desk" width="260" />
      <br />
      <sub><strong>Mobile Desk</strong> (<code>390×844</code>)</sub>
    </td>
    <td width="33.3%" align="center">
      <img src="./docs/screenshots/mobile-work.png" alt="Mobile view of Case Study Glass Folders" width="260" />
      <br />
      <sub><strong>Mobile Work Shelf</strong></sub>
    </td>
    <td width="33.3%" align="center">
      <img src="./docs/screenshots/mobile-about.png" alt="Mobile view of About & Now card" width="260" />
      <br />
      <sub><strong>Mobile Story Sheet</strong></sub>
    </td>
  </tr>
</table>
</div>

<br />

## Inside SwapOS 5

| Subsystem | Implementation Highlights | Source |
| :--- | :--- | :--- |
| **3D Mascot (`Bip`)** | Loads `public/bip.glb` lazily via Three.js (`GLTFLoader` + `RoomEnvironment`), rigs expressive procedural eye overlays, tracks the cursor, hops when poked, dances when music plays, and delivers a first-visit guided bubble tour that avoids overlapping UI elements. | [`src/os/Bip.tsx`](src/os/Bip.tsx) |
| **Ask Bip AI Pipeline** | `POST /api/ask` combines normalized FAQ matching (`match.ts`), vector RAG (`rag.ts` over `rag-index.json`), live cached GitHub project `README.md` injection (`readmes.ts`), SSE token streaming (`stream.ts`), rotating `GEMINI_API_KEY_*` credentials (`pool.ts`), per-IP + global rate limiting (`guard.ts`), allowlisted UI actions, and deterministic fallback (`quick.ts`). | [`src/app/api/ask/`](src/app/api/ask/route.ts) |
| **Bip Voice Synthesis** | `POST /api/voice` voices Bip's signed responses via Gemini TTS (`tts.ts`), serving pre-built `public/voice/` MP3 clips or caching synthesized 32 kbps MP3 clips to Cloudinary (`store.ts`). | [`src/app/api/voice/`](src/app/api/voice/route.ts) |
| **Tactile Mat Physics** | Draggable & throwable `JellyName` typography, spring-physics `Fling` desk toys (Polaroid, glass folder, sticky note, icons), cursor `StickerTrail`, precision edge pixel `Rulers`, and a macOS-inspired cosine-magnified `Dock`. | [`src/os/toys.tsx`](src/os/toys.tsx), [`src/os/Shell.tsx`](src/os/Shell.tsx) |
| **3D GitHub Skyline** | Parses GitHub's live contribution calendar every 5h via Next.js ISR (`revalidate: 18000`) and falls back gracefully to `contributions-snapshot.json` if offline, rendering an interactive orbitable 3D voxel cityscape or 2D heatmap. | [`src/data/github.ts`](src/data/github.ts), [`src/components/ui/contribution-skyline.tsx`](src/components/ui/contribution-skyline.tsx) |
| **Swapnil FM (Spotify)** | Lazy-loads Spotify's official embed only on first user play — zero external scripts on initial load. Communicates directly via `window.postMessage` (`ready`, `playback_update`, `play`, `pause`) so strict CSP needs no `'unsafe-eval'` in production. | [`src/os/music.ts`](src/os/music.ts), [`src/os/widgets.tsx`](src/os/widgets.tsx) |
| **Dynamic Open Graph Cards** | Programmatically generates social preview cards for `/` and every `/work/[slug]` route using `src/app/og-card.tsx` + Next.js ImageResponse routes. | [`src/app/opengraph-image.tsx`](src/app/opengraph-image.tsx) |

<br />

## Case Studies

Six deep-dive systems built around explicit boundaries between probabilistic AI models and deterministic code:

| # | Project | Role | Stack | Outcome / Status | Source |
| :---: | :--- | :--- | :--- | :--- | :---: |
| `S1` | **CrowdShield** — Early Warning for Crowd Crush | Backend & AI Lead | Python · OpenCV · FastAPI · WebSockets · Gemini · Groq · Next.js 16 · Expo | **3rd Place**, TechNova 2026 Finals · `6–15 min` early warning · `33/33` tests | [GitHub](https://github.com/Swapnil-Ghosh06/Crowdshield) |
| `S2` | **Zigard** — Telephony Voice Anti-Spoofing | Model, Evaluation & Web App | PyTorch · XLS-R · G.711 · Opus · Web UI | `3–4%` Equal Error Rate on unseen cloning models · Research preview | [GitHub](https://github.com/Swapnil-Ghosh06/zigard) |
| `S3` | **DRISHTI** — Voice-Driven Crime Intelligence | AI Engine Lead | Agentic AI · Voice NLP · Analytics | **Shortlisted**, Karnataka State Police Datathon 2026 | — |
| `S4` | **CareBridge** — Deterministic Clinical Triage | Team Lead & Full-Stack | Continuous SSE · Deterministic Risk Rules · Full-Stack | **Deployed** · Explainable chronic care triage | — |
| `S5` | **PRISM** — Six-Agent Grounded BRD Engine | Frontend Lead | Multi-Agent LLM · Grounded Citations · Frontend | **Deployed** · Built at Manipal Hackathon 2026 | — |
| `S6` | **EcoSphere ESG** — Real-Time Carbon & CSR | Frontend Lead | ESG Telemetry · React · Next.js | **National Finalist**, Odoo Hackathon 2K26 | — |

<br />

## Workbench Builds

<details>
<summary><strong>Explore all 18 Workbench Projects (5 AI · 9 Web Apps · 3 Simulations · 1 Systems)</strong></summary>

<br />

| Category | Project | Highlights | Stack | Links |
| :--- | :--- | :--- | :--- | :--- |
| **AI** | **GhostEmployee** | Autonomous Slack-native digital coworker workflows | FastAPI · Slack SDK | Active |
| **AI** | **PersonaNet / PolicySim** | Graph-backed synthetic audience & policy simulation | Next.js 14 · NetworkX · Groq | — |
| **AI** | **REPO-LENS** | Chrome Manifest V3 extension for semantic GitHub repo Q&A | Chrome MV3 · ChromaDB · Gemini | — |
| **AI** | **TapNex RAG Chatbot** | Zero-framework retrieval assistant shipped during Vibeathon 2026 | Vanilla JS · Groq · RAG | — |
| **AI** | **Scriptmind** | Converts typed documents into personalized handwriting & styled PDFs | Python · OpenCV | — |
| **Systems** | **Zenkai OS** | Bare-metal Rust microkernel booting via UEFI into its own desktop, shell, file manager & page-replacement lab | `Rust` · `no_std` · UEFI | [GitHub](https://github.com/Swapnil-Ghosh06/Zenkai_Os) |
| **Sims** | **LIDAR AV Intersection** | 3D autonomous-vehicle intersection & sensor simulation | Three.js · WebGL | — |
| **Sims** | **Disaster Relief Mapper** | 3D flood/cyclone impact simulator with live shelter rerouting | deck.gl · Three.js · Python | [GitHub](https://github.com/Swapnil-Ghosh06/disaster-relief-mapper) |
| **Sims** | **Smart Traffic Controller** | Real-time adaptive signal timing visualization | Canvas API · Vercel | — |
| **Web** | **RippleGuard** | Dependency blast-radius simulator using `deps.dev` + OSV CVEs | JavaScript · deps.dev · OSV | — |
| **Web** | **BrokeBoy** | Personal expense & budget tracker | React · MongoDB · Vercel | — |
| **Web** | **IdeaFlow** | Zero-dependency interactive infinite canvas | Canvas API · Zero-Dep | — |
| **Web** | **LinkSnap** | Single-file hash-routed URL shortener & link manager | HTML5 · Hash SPA · Netlify | — |
| **Web** | **InternFox** | Full-stack internship discovery workflow | Full-Stack Web | — |
| **Web** | **THERMA** | High-altitude thermal shelter decision support for DRDO PS 26051 (SIH 2026) | FastAPI · React | [GitHub](https://github.com/Swapnil-Ghosh06/highoncaffeine) · [Live](https://highoncaffeine.vercel.app) |
| **Web** | **Urban Furniture ERP** | Offline-first double-entry accounting ERP built at Odoo Hackathon 2026 Gandhinagar | React · Node · PostgreSQL | [GitHub](https://github.com/Swapnil-Ghosh06/Urban-Furniture-Accounting-System) |
| **Web** | **PhonePrint** | Visual discrete-math lab modeling consumer choices (`152` tests) | Next.js · Framer Motion · Vitest | [GitHub](https://github.com/Swapnil-Ghosh06/PhonePrint) · [Live](https://phone-print-roan.vercel.app) |
| **Web** | **Turing Club Website** | Official web presence for The Turing Club at Jain University | JavaScript | [GitHub](https://github.com/Swapnil-Ghosh06/turing-webstie) |

</details>

<br />

## Recognitions & Leadership

| Area | Highlight |
| :--- | :--- |
| **Competitions** | **3rd Place** TechNova 2026 Finals (Unstop × ESSPL) · **National Finalist** Odoo Hackathon 2K26 · **Shortlisted** Karnataka State Police Datathon 2026 · **2nd Place** LOLgorithm 2026 · **4 deployed apps in 24h** Vibeathon 2026 · **Selected** Smart India Hackathon 2026 (DRDO PS 26051) · Manipal Hackathon 2026 |
| **Leadership & Open Source** | **President**, GDG on Campus FET Jain (`2026–`) · **Technical Member & Social Media Lead**, The Turing Club (`2025–`) · **Contributor**, Social Winter of Code Season 7 (`2026–27`) · **Marketing Research Intern**, LISTARIA (`2025–2026`) |
| **Core Stack** | Python, TypeScript, JavaScript, Rust · PyTorch, XLS-R, OpenCV, RAG, Gemini, Groq · FastAPI, Node.js, WebSockets, SSE, PostgreSQL, MongoDB, SQLite · React, Next.js, Tailwind CSS, Three.js |

<br />

## Architecture & Verification

```text
portfolio/
├── public/
│   ├── bip.glb & bip-face.png       # 3D rigged desk fox model & procedural eye atlas
│   ├── assets/                      # Portrait photo + downloadable Résumé PDF
│   ├── logos/ & work/ & voice/      # Organization badges, project screenshots, and pre-recorded Bip MP3 clips
├── scripts/
│   ├── build-rag.mjs                # Indexes project knowledge + GitHub READMEs into src/data/rag-index.json
│   ├── build-voice.mjs              # Pre-generates MP3 voice clips for fixed Ask Bip answers
│   └── check-secrets.mjs            # Postbuild guard scanning static/SSR outputs for leaked keys or prompts
└── src/
    ├── app/
    │   ├── api/ask/                 # POST /api/ask · SSE stream, RAG, guard, match, pool, quick fallback + .test.mjs
    │   ├── api/voice/               # POST /api/voice · signed TTS playback + Cloudinary clip cache + .test.mjs
    │   ├── (routes)/                # /, /work, /work/[slug], /about, /terminal, /resume, /hi
    │   └── opengraph-image.tsx      # Dynamic OG image generation
    ├── components/
    │   ├── ui/                      # ai-thiking-orb-and-input, contribution-skyline, glass-folder-cards, sticker-trail
    │   └── CrowdCanvas.tsx & WorkMedia.tsx
    ├── data/                        # portfolio.ts, github.ts, knowledge.ts, faq.ts, readmes.ts, snapshot JSON
    └── os/                          # Shell, Desk, Bip, Terminal, Postcard, Timeline, music, themes, toys, widgets
```

### Security & Quality Guardrails
- **Strict Content Security Policy & Security Headers** ([`next.config.ts`](next.config.ts)): Locks `default-src 'self'`, forbids third-party scripts in production, scopes `frame-src` solely to `https://open.spotify.com`, enforces `HSTS`, `X-Content-Type-Options: nosniff`, `X-Frame-Options: SAMEORIGIN`, `COOP: same-origin`, and denies hardware permissions (`camera`, `microphone`, `geolocation`, `payment`, `usb`).
- **Untrusted Model Output Sanitization** ([`guard.ts`](src/app/api/ask/guard.ts)): Restricts visitor questions (`2–300` chars, strips control bytes & `<>`), checks same-origin headers, enforces per-IP (`6/min`, `60/day`) and global daily quotas (`800/day`), and filters LLM actions against explicit route/link/song allowlists before returning to the client.
- **Automated Postbuild Secret Scan** ([`scripts/check-secrets.mjs`](scripts/check-secrets.mjs)): Runs automatically on `npm run build` (`postbuild`) and fails the build if any API key, key variable name (`GEMINI_API_KEY`), Gemini endpoint URL, or private system prompt text appears inside browser-downloadable `.next/static` or `.next/server/app` artifacts.
- **Unit Test Suite (`25/25` passing)**: Executed natively via Node's test runner (`node --test "src/**/*.test.mjs"`) covering rate limits, same-origin checks, conversation history sanitization, allowlisted actions, key rotation pooling, fuzzy FAQ matching, SSE streaming parsers, signed voice TTS validation & Cloudinary store helpers, GitHub calendar HTML parsing, and timeline month arithmetic.

<br />

## Shortcuts & Easter Eggs

| Input / Action | Effect |
| :--- | :--- |
| **`⌘K`** / **`Ctrl + K`** | Toggle Command Search palette from anywhere |
| **`Esc`** | Close Search or zoom back out to the Desk |
| **`↑ ↑ ↓ ↓ ← → ← → B A`** | Trigger temporary **Vertigo** mode (Konami code) |
| **Grab & Throw Hero Name** | Fling individual letters of *"Swapnil Ghosh"* across the mat |
| **Poke Bip** | Makes Bip hop and cycle through desk quips |
| **Idle for `75s`** | Launches the DVD-style bouncing **Swapnil Ghosh** corner-counting screensaver |
| **In `/terminal`** | Try `fetch`, `ls`, `wins`, `open crowdshield`, `theme paper`, `play`, `chai`, `coffee`, `vertigo`, `sleep`, or `sudo hire-swapnil` |

<br />

## Quick Start

### Prerequisites
- **Node.js `20+`** (recommended `22+`) and `npm`
- Optional: One or more Google Gemini API keys for live **Ask Bip** answers (the assistant falls back gracefully to FAQ + deterministic knowledge responses if unset)

### 1. Install Dependencies
```bash
git clone <your-repo-url>
cd portfolio
npm install
```

### 2. Configure Environment (`.env.local`)
Copy `.env.example` to `.env.local` and add numbered Gemini keys (the server rotates across all configured `GEMINI_API_KEY_1`, `GEMINI_API_KEY_2`, `...` entries automatically):

```bash
cp .env.example .env.local
```

```env
GEMINI_API_KEY_1=your_first_gemini_key
GEMINI_API_KEY_2=your_optional_backup_key
```

> **Security note:** `.env.local` is gitignored via `.env*`. Never prefix server keys with `NEXT_PUBLIC_`.

### 3. Run Development Server, Tests & Production Build

```bash
# Start development server at http://localhost:3000
npm run dev

# Run the unit test suite (25 tests)
npm test

# Create a production build + run postbuild secret scan
npm run build
npm start
```

<details>
<summary><strong>Available npm scripts</strong></summary>

| Script | Command | Purpose |
| :--- | :--- | :--- |
| `dev` | `npm run dev` | Starts Next.js `16` dev server on port `3000` with Turbopack (`NODE_EXTRA_CA_CERTS` configured) |
| `build` | `npm run build` | Builds production app and automatically invokes `postbuild` |
| `postbuild` | `node scripts/check-secrets.mjs` | Verifies zero leaked API keys or prompt internals in build output |
| `start` | `npm start` | Runs the production Next.js server on port `3000` |
| `test` | `npm test` | Executes `node --test "src/**/*.test.mjs"` |

</details>

<br />

---

<br />

<div align="center">

<a href="#top">
  <img src="./docs/footer-banner.svg" alt="Swapnil Ghosh — The model proposes. The code decides." width="100%" />
</a>

<br /><br />

<p>
  <a href="mailto:swaapnil.ghosh@gmail.com"><img src="https://img.shields.io/badge/Email-swaapnil.ghosh%40gmail.com-ff5b36?style=for-the-badge&logo=gmail&logoColor=ffffff" alt="Email Swapnil Ghosh" /></a>
  <a href="https://www.linkedin.com/in/ghoshswapnil/"><img src="https://img.shields.io/badge/LinkedIn-ghoshswapnil-1f4d3c?style=for-the-badge&logo=linkedin&logoColor=ffd54a" alt="LinkedIn" /></a>
  <a href="https://github.com/Swapnil-Ghosh06"><img src="https://img.shields.io/badge/GitHub-Swapnil--Ghosh06-151719?style=for-the-badge&logo=github&logoColor=f4f1ea" alt="GitHub" /></a>
  <a href="./public/assets/Swapnil_Ghosh_Resume.pdf"><img src="https://img.shields.io/badge/R%C3%A9sum%C3%A9-PDF-ffd54a?style=for-the-badge&logo=adobeacrobatreader&logoColor=151719" alt="Resume PDF" /></a>
</p>

<sub>Built cleanly with craft and verified end-to-end · <a href="#visual-tour">Back to top ↑</a></sub>

</div>
