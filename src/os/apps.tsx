"use client";

import Link from "next/link";
import { ViewTransition, useState, useSyncExternalStore } from "react";
import {
  CASE_STUDIES,
  EXPERIENCE,
  OTHER_WORK,
  PROFILE,
  RECOGNITIONS,
  SKILLS,
} from "@/data/portfolio";
import { WorkMedia } from "@/components/WorkMedia";
import GlassFolder, {
  type ArtRecipe,
} from "@/components/ui/glass-folder-cards";
import ContributionSkyline, {
  type ContributionDay,
  type PaletteInput,
} from "@/components/ui/contribution-skyline";
import { StickerTrail } from "@/components/ui/sticker-trail";
import { useOS } from "./context";
import { Icon } from "./icons";
import * as music from "./music";
import { Go } from "./Shell";
import { Terminal } from "./Terminal";
import { Timeline } from "./Timeline";
import { Postcard } from "./Postcard";
import { FACES } from "./faces";

export const useMusic = () =>
  useSyncExternalStore(music.subscribe, music.getState, music.getState);

// Every page enters and leaves with the zoom its navigation asked for (see kindFor in context.ts).
const VT = {
  "app-open": "app-open",
  "app-close": "app-close",
  "app-switch": "app-switch",
  "nav-forward": "nav-forward",
  "nav-back": "nav-back",
  default: "none",
};

/** An app, opened full screen over the desk: a sheet of paper with a way back. */
export function Sheet({
  title,
  children,
  tone = "",
}: {
  title: string;
  children: React.ReactNode;
  tone?: string;
}) {
  return (
    <ViewTransition enter={VT} exit={VT} default="none">
      <main className={`sheet ${tone}`} id="main">
        <header className="sheet__bar">
          <Go href="/" className="sheet__back" label="Back to the desk">
            <Icon name="back" size={16} />
            <span>Desk</span>
          </Go>
          <p className="sheet__title">{title}</p>
        </header>
        <div className="sheet__body">{children}</div>
      </main>
    </ViewTransition>
  );
}

const SKY: Record<string, PaletteInput> = {
  mat: {
    light: ["#c9e7c7", "#7cc48a", "#2f8a57", "#1f4d3c"],
    dark: ["#2c4a3c", "#4f8a5f", "#ffd54a", "#ff5b36"],
  },
  graphite: "ember",
  paper: "ocean",
};

// Update this card by hand when things change; the date keeps it honest.
const NOW_UPDATED = "December 2026";

/** What I'm up to this month, plus whatever's playing on the site right now. */
function NowCard() {
  const m = useMusic();
  const song = music.STATIONS[m.station];
  return (
    <section className="now" aria-label="What Swapnil is doing now">
      <p className="now__head">
        <strong>Now</strong> <span>updated {NOW_UPDATED}</span>
      </p>
      <div className="now__grid">
        <Go href="/work/zigard" className="now__item">
          <span>Building</span>
          <strong>Zigard</strong>
          <small>Catching cloned voices on Hindi phone calls</small>
        </Go>
        <div className="now__item">
          <span>Leading</span>
          <strong>GDG on Campus</strong>
          <small>President at FET Jain University</small>
        </div>
        <div className="now__item">
          <span>Contributing</span>
          <strong>Social Winter of Code</strong>
          <small>Season 7, open source</small>
        </div>
        <button
          className="now__item now__item--song"
          onClick={music.toggle}
          aria-label={m.playing ? "Pause the music" : `Play ${song.name}`}
        >
          <span>On repeat</span>
          <strong>{song.name}</strong>
          <small>
            {song.artist} · {m.playing ? "playing" : "tap to play"}
          </small>
        </button>
      </div>
    </section>
  );
}

export function AboutPage({
  contributions,
}: {
  contributions: ContributionDay[];
}) {
  const { theme } = useOS();
  return (
    <Sheet title="About me">
      <div className="about">
        <div className="about__top">
          <ViewTransition name="me-photo" share="morph" default="none">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={PROFILE.portraitPath}
              alt="Swapnil leaning on a white pillar on a rooftop, black and white"
              className="about__photo"
            />
          </ViewTransition>
          <div className="about__intro">
            <h1 className="about__name">Hi, I&rsquo;m Swapnil.</h1>
            <p className="lede">
              I&rsquo;m in my second year of B.Tech in AI &amp; ML at Jain
              University, Bengaluru (GPA 9.6/10). I build AI systems where the
              model proposes and the code decides: models draft, rank and
              phrase; plain code makes the calls that have to be right.
            </p>
            <NowCard />
            <div className="row">
              <Go href="/work" className="btn">
                See my work
              </Go>
              <Go href="/hi" className="btn btn--ghost">
                Say hi
              </Go>
              <Go href="/resume" className="btn btn--ghost">
                Résumé
              </Go>
            </div>
          </div>
        </div>

        {contributions.length > 0 && (
          <section className="about__gh">
            <h2 className="h2">A year on GitHub</h2>
            <ContributionSkyline
              data={contributions}
              palette={SKY[theme]}
              defaultView="3d"
            />
          </section>
        )}

        <Timeline orgs={EXPERIENCE} />

        <div className="about__cols">
          <section>
            <h2 className="h2">Rooms I&rsquo;ve competed in</h2>
            <ul className="list">
              {RECOGNITIONS.map((r) => (
                <li key={r.event}>
                  <strong>{r.result}</strong>
                  <span className="muted">
                    {r.event}. {r.project}
                  </span>
                </li>
              ))}
            </ul>
          </section>
          <section>
            <h2 className="h2">Toolkit</h2>
            <dl className="list">
              {SKILLS.map(([k, v]) => (
                <div key={k}>
                  <dt>
                    <strong>{k}</strong>
                  </dt>
                  <dd className="muted">{v}</dd>
                </div>
              ))}
            </dl>
          </section>
        </div>
      </div>
    </Sheet>
  );
}

// Each project's folder in its own colours (no purple): the back panel's marbled art.
const SHELF_ART: Record<string, ArtRecipe> = {
  crowdshield: {
    style: "marble",
    colors: ["#120d0c", "#5a1712", "#ef4a2b", "#ffb08a", "#1d2a30"],
  },
  zigard: {
    style: "streak",
    colors: ["#081316", "#0f4c55", "#38b2a8", "#d9f3ee", "#123038"],
  },
  drishti: {
    style: "marble",
    colors: ["#0b1220", "#1f3a68", "#c9a227", "#f4e3a1", "#14223d"],
  },
  carebridge: {
    style: "streak",
    colors: ["#f3f7f2", "#9fd3b4", "#2f8a5f", "#e9f4ec", "#5bb38a"],
  },
  prism: {
    style: "streak",
    colors: ["#0d0f12", "#ffd54a", "#ff5b36", "#0d0f12", "#4fc7c0", "#2550c8"],
  }, // red never touches blue, so no purple blend
  ecosphere: {
    style: "marble",
    colors: ["#0b140c", "#2f5a2a", "#a7c957", "#e9cf87", "#6b4f2a"],
  },
};

/** One project as a glass folder: its screenshot shows through the back, and inside are the story, code and demo. */
function ProjectFolder({
  s,
  i,
}: {
  s: (typeof CASE_STUDIES)[number];
  i: number;
}) {
  const { go } = useOS();
  const files = [
    // The last file sits at the front of the stack, so the case study goes last.
    ...(s.liveUrl
      ? [
          {
            name: "Live demo",
            meta: new URL(s.liveUrl).hostname,
            href: s.liveUrl,
          },
        ]
      : []),
    { name: "Code", meta: "GitHub", href: s.githubUrl },
    ...(s.image
      ? [{ name: "Screenshot", meta: s.shortTitle, image: s.image }]
      : []),
    { name: "Case study", meta: "The full story" },
  ];
  return (
    <GlassFolder
      label={s.shortTitle}
      meta={s.statusLabel.split(" · ")[0]}
      art={SHELF_ART[s.slug] ?? "verdant"}
      seed={i + 2}
      width={250}
      action="none"
      appearDelay={i * 90}
      files={files}
      onFileSelect={(f) => !f.href && go(`/work/${s.slug}`)} // links open by themselves, in a new tab
    />
  );
}

const KINDS = {
  AI: "AI",
  Web: "Web apps",
  Sims: "Simulations",
  Systems: "Systems",
} as const;
// Poster colours for builds without a screenshot: paper, ink and the mat's own palette.
const POSTERS = [
  ["#ffd54a", "#1b1a17"],
  ["#ff5b36", "#fff6ea"],
  ["#1f4d3c", "#ffd54a"],
  ["#2550c8", "#f2eee6"],
  ["#f2eee6", "#ff5b36"],
  ["#16191c", "#4fc785"],
];

/** The workbench: smaller builds pinned up as cards. A card flips over for the story and the links. */
function Workbench() {
  const [kind, setKind] = useState<keyof typeof KINDS | null>(null);
  const [flipped, setFlipped] = useState<string | null>(null);
  return (
    <>
      <div className="chips" role="group" aria-label="Show only">
        <button
          className="chip"
          aria-pressed={!kind}
          onClick={() => setKind(null)}
        >
          Everything <span>{OTHER_WORK.length}</span>
        </button>
        {(Object.keys(KINDS) as (keyof typeof KINDS)[]).map((k) => (
          <button
            key={k}
            className="chip"
            aria-pressed={kind === k}
            onClick={() => setKind(k)}
          >
            {KINDS[k]}{" "}
            <span>{OTHER_WORK.filter((w) => w.kind === k).length}</span>
          </button>
        ))}
      </div>
      <ul className="bench">
        {OTHER_WORK.map((w, i) => {
          if (kind && w.kind !== kind) return null;
          const on = flipped === w.title;
          const [bg, fg] = POSTERS[i % POSTERS.length];
          return (
            <li
              key={w.title}
              className={`tile ${on ? "tile--flip" : ""}`}
              style={
                {
                  "--r": `${[-2, 1.4, -0.8, 2, -1.5, 0.9][i % 6]}deg`,
                } as React.CSSProperties
              }
            >
              <div className="tile__in">
                <button
                  className="tile__face tile__front"
                  onClick={() => setFlipped(w.title)}
                  aria-label={`${w.title}: flip for details`}
                  inert={on}
                >
                  {w.image ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      className="tile__pic"
                      src={w.image}
                      alt=""
                      loading="lazy"
                    />
                  ) : (
                    <span
                      className="tile__pic tile__poster"
                      style={{ background: bg, color: fg }}
                    >
                      {w.title}
                    </span>
                  )}
                  <span className="tile__label">
                    <strong>{w.title}</strong>
                    <span>{w.meta.split(" · ").slice(0, 2).join(" · ")}</span>
                  </span>
                </button>
                <div className="tile__face tile__back" inert={!on}>
                  <strong>{w.title}</strong>
                  <p>{w.description}</p>
                  <div className="tile__links">
                    {w.liveUrl && (
                      <a href={w.liveUrl} target="_blank" rel="noopener">
                        Live site
                      </a>
                    )}
                    {w.githubUrl && (
                      <a href={w.githubUrl} target="_blank" rel="noopener">
                        Code
                      </a>
                    )}
                    {!w.liveUrl && !w.githubUrl && <span>Private repo</span>}
                    <button
                      onClick={() => setFlipped(null)}
                      aria-label={`Flip ${w.title} back`}
                    >
                      <Icon name="back" size={16} />
                    </button>
                  </div>
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </>
  );
}

export function WorkPage() {
  return (
    <Sheet title="Work">
      <h1 className="display">
        Things I&rsquo;ve built, and what they taught me.
      </h1>
      <p className="muted">
        Every project has its own folder. Open one to see what&rsquo;s inside.
      </p>
      <ul className="shelf">
        {CASE_STUDIES.map((s, i) => (
          <li key={s.slug}>
            <ProjectFolder s={s} i={i} />
            <p className="shelf__sum">{s.summary}</p>
            <Link
              href={`/work/${s.slug}`}
              className="shelf__open"
              transitionTypes={["nav-forward"]}
            >
              Read the case study
            </Link>
          </li>
        ))}
      </ul>

      <h2 className="h2 h2--big">The workbench</h2>
      <p className="muted">
        Smaller builds, experiments and hackathon weekends. Tap a card to flip
        it.
      </p>
      <Workbench />
    </Sheet>
  );
}

export function CasePage({ slug }: { slug: string }) {
  const i = CASE_STUDIES.findIndex((c) => c.slug === slug);
  const s = CASE_STUDIES[i];
  const prev =
    CASE_STUDIES[(i - 1 + CASE_STUDIES.length) % CASE_STUDIES.length];
  const next = CASE_STUDIES[(i + 1) % CASE_STUDIES.length];
  return (
    <Sheet title={s.shortTitle}>
      <article className="cs">
        <nav className="cs__crumbs" aria-label="Case studies">
          <Link href="/work" transitionTypes={["nav-back"]}>
            All work
          </Link>
          <span className="muted">
            {i + 1} of {CASE_STUDIES.length}
          </span>
        </nav>
        <header>
          <p className="muted">
            {s.statusLabel.split(" · ")[0]}. {s.setting}
          </p>
          <h1 className="h1">{s.title}</h1>
          <p className="cs__lede">{s.summary}</p>
          <dl className="cs__facts">
            <div>
              <dt>Role</dt>
              <dd>{s.role}</dd>
            </div>
            <div>
              <dt>Stack</dt>
              <dd>{s.technologies}</dd>
            </div>
          </dl>
        </header>
        <ViewTransition name={`shot-${s.slug}`} share="morph" default="none">
          <div>
            <WorkMedia study={s} />
          </div>
        </ViewTransition>
        <section className="cs__glance">
          {[
            ["What it is", s.atAGlance.whatItIs],
            ["For whom", s.atAGlance.forWhom],
            ["What it changes", s.atAGlance.whatItChanges],
            ["My part", s.atAGlance.myRole],
          ].map(([k, v]) => (
            <div key={k}>
              <h3>{k}</h3>
              <p>{v}</p>
            </div>
          ))}
        </section>
        <section className="cs__two">
          <div>
            <h2 className="h2">The problem</h2>
            {s.problem.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          <div>
            <h2 className="h2">Constraints</h2>
            <ul className="bul">
              {s.constraints.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
          </div>
        </section>
        <section>
          <h2 className="h2">{s.diagramTitle}</h2>
          <ol className="layers">
            {s.diagramLayers.map((l) => (
              <li key={l.name} className={`lay lay--${l.cls}`}>
                <strong>{l.name}</strong>
                <span>{l.detail}</span>
              </li>
            ))}
          </ol>
        </section>
        <section>
          <h2 className="h2">What I did</h2>
          {s.roleIntro.map((p) => (
            <p key={p}>{p}</p>
          ))}
          <ol className="bul bul--num">
            {s.contributions.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ol>
        </section>
        <section>
          <h2 className="h2">Decisions</h2>
          <div className="decs">
            {s.decisions.map((d) => (
              <div key={d.chosen} className="dec">
                <p>
                  <b>Chose</b> {d.chosen}
                </p>
                <p className="muted">
                  <b>Over</b> {d.rejected}
                </p>
                <p>
                  <b>Because</b> {d.evidence}
                </p>
              </div>
            ))}
          </div>
        </section>
        <section>
          <h2 className="h2">By the numbers</h2>
          <div className="nums">
            {s.measurements.map((m) => (
              <div key={m.label}>
                <p className="nums__v">{m.value}</p>
                <p>{m.label}</p>
                <p className="muted small">{m.method}</p>
              </div>
            ))}
          </div>
        </section>
        <section className="cs__two">
          <div>
            <h2 className="h2">Limits</h2>
            <ul className="bul">
              {s.limits.map((l) => (
                <li key={l}>{l}</li>
              ))}
            </ul>
          </div>
          <blockquote className="take">{s.takeaway}</blockquote>
        </section>
        <div className="row">
          <a className="btn" href={s.githubUrl} target="_blank" rel="noopener">
            Code on GitHub
          </a>
          {s.liveUrl && (
            <a
              className="btn btn--ghost"
              href={s.liveUrl}
              target="_blank"
              rel="noopener"
            >
              Live build
            </a>
          )}
        </div>
        <nav className="cs__pager" aria-label="More case studies">
          <Link href={`/work/${prev.slug}`} transitionTypes={["nav-back"]}>
            <span className="muted">Previous</span>
            <strong>{prev.shortTitle}</strong>
          </Link>
          <Link href={`/work/${next.slug}`} transitionTypes={["nav-forward"]}>
            <span className="muted">Next</span>
            <strong>{next.shortTitle}</strong>
          </Link>
        </nav>
      </article>
    </Sheet>
  );
}

export function HiPage() {
  const { toast, surprise } = useOS();
  const copy = () =>
    navigator.clipboard?.writeText(PROFILE.email).then(
      () => (toast("Email copied."), surprise("confetti")),
      () => toast("Couldn't copy. Select the address instead."),
    );
  return (
    <Sheet title="Say hi" tone="sheet--hi">
      <StickerTrail className="hi" stickers={FACES} size={0.8} life={1.4}>
        <div className="hi__grid">
          <div className="hi__in">
            <h1 className="hi__big">Say hi.</h1>
            <p className="lede">
              Internships in AI/ML or software engineering, a hackathon team, a
              GDG event, or just a good idea: I reply to everything.
            </p>
            <div className="hi__mail">
              <a href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a>
              <button
                className="round"
                aria-label="Copy email address"
                onClick={copy}
              >
                <Icon name="copy" />
              </button>
            </div>
            <div className="row">
              <a
                className="btn"
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener"
              >
                LinkedIn
              </a>
              <a
                className="btn btn--ghost"
                href={PROFILE.github}
                target="_blank"
                rel="noopener"
              >
                GitHub
              </a>
              <Go href="/resume" className="btn btn--ghost">
                Résumé
              </Go>
            </div>
            <p className="muted small hide-sm">
              Wave your cursor around. Click anywhere for a handful.
            </p>
            <p className="muted small show-sm">
              Drag a finger around. Tap anywhere for a handful.
            </p>
          </div>
          <Postcard />
        </div>
      </StickerTrail>
    </Sheet>
  );
}

export function ResumePage() {
  return (
    <Sheet title="Résumé.pdf" tone="sheet--flush">
      <div className="pdf">
        <iframe
          src={`${PROFILE.resumePath}#view=FitH`}
          title="Swapnil Ghosh's résumé"
        />
        <a className="btn pdf__dl" href={PROFILE.resumePath} download>
          Download PDF
        </a>
      </div>
    </Sheet>
  );
}

export function TerminalPage() {
  return (
    <Sheet title="Terminal" tone="sheet--flush">
      <Terminal />
    </Sheet>
  );
}
