"use client";

import Link from "next/link";
import { ViewTransition, useEffect, useRef, useState, useSyncExternalStore } from "react";
import {
  CASE_STUDIES,
  EXPERIENCE,
  OTHER_WORK,
  POSTS,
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
import { monthLabel } from "./months";
import { BLOG, readMinutes, type BlogPost } from "@/data/blog";
import type { MediumItem } from "@/app/api/blog/medium";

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
            <h2 className="h2">The 2026 run</h2>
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

        <section className="hl">
          <div className="hl__head">
            <h2 className="h2">Highlights of 2026</h2>
            <Go href="/updates" className="hl__all">
              Every update, with photos
            </Go>
          </div>
          <ul className="hl__row">
            {POSTS.filter((p) => p.tag && p.pics.length).slice(0, 6).map((p, i) => (
              <li key={p.id} style={{ "--r": `${[-2, 1.5, -1, 2, -1.5, 1][i]}deg` } as React.CSSProperties}>
                <Go href="/updates" className="hl__card">
                  <span className="hl__pic">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={p.pics[0]} alt="" loading="lazy" />
                    <span className="ribbon">{p.tag}</span>
                  </span>
                  <strong>{p.title}</strong>
                  <small>{monthLabel(p.on)}</small>
                </Go>
              </li>
            ))}
          </ul>
        </section>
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

const TILT = [-1.6, 1.2, -0.8, 1.8, -1.2, 0.9, -2, 1.4];
type AnyPost = (typeof POSTS)[number];
const postLink = (p: AnyPost) => p.url ?? (/^\d+$/.test(p.id) ? `https://www.linkedin.com/feed/update/urn:li:activity:${p.id}/` : undefined);

/** One post pinned to the mat: tap the photo for the next one. */
function PostCard({ p, i, onDelete }: { p: AnyPost; i: number; onDelete?: () => void }) {
  const [n, setN] = useState(0);
  const many = p.pics.length > 1;
  const link = postLink(p);
  return (
    <li className={`pin${p.tag ? " pin--win" : ""}`} style={{ "--r": `${TILT[i % TILT.length]}deg` } as React.CSSProperties}>
      {p.pics.length ? (
        <button
          type="button"
          className="pin__pic"
          onClick={() => setN((n + 1) % p.pics.length)}
          disabled={!many}
          aria-label={many ? `Photo ${n + 1} of ${p.pics.length}. Show the next photo` : undefined}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img key={p.pics[n]} src={p.pics[n]} alt={`From the post: ${p.title}`} loading={i < 3 ? "eager" : "lazy"} />
          {p.tag && <span className="ribbon">{p.tag}</span>}
          {many && (
            <span className="pin__count" aria-hidden="true">
              {n + 1}/{p.pics.length}
            </span>
          )}
        </button>
      ) : (
        <div className="pin__poster" aria-hidden="true">
          {p.title}
        </div>
      )}
      <div className="pin__text">
        <time dateTime={p.on}>{monthLabel(p.on)}</time>
        <strong>{p.title}</strong>
        {p.what && <p>{p.what}</p>}
        <span className="pin__links">
          {link && (
            <a href={link} target="_blank" rel="noopener noreferrer">
              Read the post
            </a>
          )}
          {p.github && (
            <a href={p.github} target="_blank" rel="noopener noreferrer">
              See the code
            </a>
          )}
          {onDelete && (
            <button type="button" className="pin__del" onClick={onDelete}>
              Delete
            </button>
          )}
        </span>
      </div>
    </li>
  );
}

const SCORE = [
  { big: "1st", small: "CRCE Pitch: Zero to One" },
  { big: "2nd", small: "LOLgorithm" },
  { big: "3rd", small: "TechNova Championship Finals" },
  { big: "Top 1%", small: "of 20,000+ at Odoo Hackathon" },
  { big: "3", small: "national finals in one year" },
];

/** Shrinks a photo to 1600 px on its longest side as a JPEG: small enough to upload, and the location data is gone. */
async function shrink(file: File): Promise<Blob> {
  const bmp = await createImageBitmap(file);
  const s = Math.min(1, 1600 / Math.max(bmp.width, bmp.height));
  const cv = document.createElement("canvas");
  cv.width = Math.round(bmp.width * s);
  cv.height = Math.round(bmp.height * s);
  cv.getContext("2d")!.drawImage(bmp, 0, 0, cv.width, cv.height);
  return new Promise((ok, no) => cv.toBlob((b) => (b ? ok(b) : no(new Error("shrink"))), "image/jpeg", 0.85));
}

/** The owner's "new post" form: photos, a title, a line about it, an optional result, and LinkedIn / GitHub links. */
function Composer({ onClose, onPosted }: { onClose: () => void; onPosted: (p: AnyPost) => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  const [files, setFiles] = useState<{ blob: Blob; url: string }[]>([]);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  useEffect(() => {
    ref.current?.showModal();
  }, []);
  useEffect(() => () => files.forEach((f) => URL.revokeObjectURL(f.url)), [files]);

  const pick = async (list: FileList | null) => {
    setErr("");
    try {
      const picked = await Promise.all([...(list ?? [])].slice(0, 4 - files.length).map(shrink));
      setFiles([...files, ...picked.map((blob) => ({ blob, url: URL.createObjectURL(blob) }))]);
    } catch {
      setErr("That photo couldn't be read. Try a JPEG or PNG.");
    }
  };
  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setBusy(true);
    setErr("");
    const form = new FormData(e.currentTarget);
    form.delete("pick");
    files.forEach((f, i) => form.append("photo", f.blob, `photo-${i}.jpg`));
    const res = await fetch("/api/posts", { method: "POST", body: form }).catch(() => null);
    const body = await res?.json().catch(() => null);
    setBusy(false);
    if (res?.ok && body?.post) onPosted(body.post);
    else setErr(body?.error ?? "Couldn't post. Check your connection.");
  };

  return (
    <dialog ref={ref} className="compose" onClose={onClose} aria-labelledby="compose-title">
      <form onSubmit={submit}>
        <h2 id="compose-title">New post</h2>
        <div className="compose__pics">
          {files.map((f, i) => (
            <span key={f.url} className="compose__thumb">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={f.url} alt={`Photo ${i + 1}`} />
              <button type="button" onClick={() => setFiles(files.filter((x) => x !== f))} aria-label={`Remove photo ${i + 1}`}>
                ×
              </button>
            </span>
          ))}
          {files.length < 4 && (
            <label className="compose__add">
              <input name="pick" type="file" accept="image/jpeg,image/png,image/webp" multiple onChange={(e) => pick(e.target.files)} />
              <span>+ Photos</span>
            </label>
          )}
        </div>
        <label>
          Title
          <input name="title" required maxLength={90} placeholder="1st place at …" />
        </label>
        <label>
          What happened
          <textarea name="what" maxLength={320} rows={3} placeholder="One or two lines about it" />
        </label>
        <label>
          Result ribbon <small>optional</small>
          <input name="tag" maxLength={24} placeholder="Finalist, 1st place …" />
        </label>
        <label>
          LinkedIn post link <small>optional</small>
          <input name="url" type="url" placeholder="https://www.linkedin.com/posts/…" />
        </label>
        <label>
          GitHub link <small>optional</small>
          <input name="github" type="url" placeholder="https://github.com/…" />
        </label>
        {err && (
          <p className="compose__err" role="alert">
            {err}
          </p>
        )}
        <div className="row">
          <button type="button" className="btn btn--ghost" onClick={() => ref.current?.close()}>
            Cancel
          </button>
          <button className="btn" disabled={busy}>
            {busy ? "Posting…" : "Post"}
          </button>
        </div>
      </form>
    </dialog>
  );
}

export function UpdatesPage() {
  const { toast } = useOS();
  const [mine, setMine] = useState<AnyPost[]>([]);
  const [owner, setOwner] = useState(false);
  const [composing, setComposing] = useState(false);
  useEffect(() => {
    fetch("/api/posts", { cache: "no-store" })
      .then((r) => r.json())
      .then((b) => {
        if (Array.isArray(b?.posts)) setMine(b.posts);
        setOwner(b?.owner === true);
      })
      .catch(() => {});
  }, []);
  // Newest month first; within a month, the posts added from the site come first.
  const all = [...mine, ...POSTS].sort((a, b) => b.on.localeCompare(a.on));
  const remove = async (id: string) => {
    if (!confirm("Delete this post?")) return;
    const res = await fetch("/api/posts", { method: "DELETE", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id }) }).catch(() => null);
    if (res?.ok) setMine((m) => m.filter((p) => p.id !== id)), toast("Post deleted.");
    else toast("Couldn't delete it. Try again.");
  };
  const signOut = async () => {
    await fetch("/api/owner", { method: "DELETE" }).catch(() => null);
    setOwner(false);
  };
  return (
    <Sheet title="Updates">
      <div className="upd">
        <header className="upd__top">
          <h1 className="about__name">One room after another.</h1>
          <p className="lede">
            2026 so far: three national finals, a podium in every colour, and something new shipped almost every month.
            Straight from my LinkedIn, newest first. There&rsquo;s more on the way.
          </p>
          <ul className="score" aria-label="2026 results">
            {SCORE.map((s) => (
              <li key={s.small}>
                <strong>{s.big}</strong>
                <span>{s.small}</span>
              </li>
            ))}
          </ul>
        </header>
        <ol className="wall">
          {all.map((p, i) => (
            <PostCard key={p.id} p={p} i={i} onDelete={owner && mine.includes(p) ? () => remove(p.id) : undefined} />
          ))}
        </ol>
        <p className="upd__more">
          <a className="btn btn--ghost" href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer">
            Follow along on LinkedIn
          </a>
          {owner && (
            <button type="button" className="btn btn--ghost" onClick={signOut}>
              Sign out
            </button>
          )}
        </p>
      </div>
      {owner && (
        <button type="button" className="upd__add" onClick={() => setComposing(true)} aria-label="Add a post">
          +
        </button>
      )}
      {composing && (
        <Composer
          onClose={() => setComposing(false)}
          onPosted={(p) => {
            setMine((m) => [p, ...m]);
            setComposing(false);
            toast("Posted!");
          }}
        />
      )}
    </Sheet>
  );
}

const dayLabel = (on: string) =>
  new Date(`${on}T00:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });

/** A post body as plain React text: "## " blocks are headings, blocks of "- " lines are lists. Never parsed as HTML. */
function Prose({ body }: { body: string[] }) {
  return (
    <>
      {body.map((b, i) =>
        b.startsWith("## ") ? (
          <h2 key={i}>{b.slice(3)}</h2>
        ) : b.split("\n").every((l) => l.startsWith("- ")) ? (
          <ul key={i}>
            {b.split("\n").map((l, j) => (
              <li key={j}>{l.slice(2)}</li>
            ))}
          </ul>
        ) : (
          <p key={i}>{b}</p>
        ),
      )}
    </>
  );
}

/** The owner's "new blog post" form. Paragraphs are separated by a blank line; "## " starts a heading, "- " a list item. */
function BlogComposer({ onClose, onPosted }: { onClose: () => void; onPosted: (p: BlogPost) => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  const [cover, setCover] = useState<{ blob: Blob; url: string } | null>(null);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  useEffect(() => {
    ref.current?.showModal();
  }, []);
  useEffect(() => () => void (cover && URL.revokeObjectURL(cover.url)), [cover]);
  const pick = async (f: File | undefined) => {
    if (!f) return;
    try {
      const blob = await shrink(f);
      setCover({ blob, url: URL.createObjectURL(blob) });
    } catch {
      setErr("That photo couldn't be read. Try a JPEG or PNG.");
    }
  };
  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setBusy(true);
    setErr("");
    const form = new FormData(e.currentTarget);
    form.delete("pick");
    if (cover) form.append("cover", cover.blob, "cover.jpg");
    const res = await fetch("/api/blog", { method: "POST", body: form }).catch(() => null);
    const body = await res?.json().catch(() => null);
    setBusy(false);
    if (res?.ok && body?.post) onPosted(body.post);
    else setErr(body?.error ?? "Couldn't publish. Check your connection.");
  };
  return (
    <dialog ref={ref} className="compose" onClose={onClose} aria-labelledby="blog-compose-title">
      <form onSubmit={submit}>
        <h2 id="blog-compose-title">New blog post</h2>
        <div className="compose__pics">
          {cover ? (
            <span className="compose__thumb">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={cover.url} alt="Cover" />
              <button type="button" onClick={() => setCover(null)} aria-label="Remove cover">
                ×
              </button>
            </span>
          ) : (
            <label className="compose__add">
              <input name="pick" type="file" accept="image/jpeg,image/png,image/webp" onChange={(e) => pick(e.target.files?.[0])} />
              <span>+ Cover</span>
            </label>
          )}
        </div>
        <label>
          Title
          <input name="title" required maxLength={120} />
        </label>
        <label>
          Summary <small>optional, one or two lines</small>
          <input name="summary" maxLength={300} />
        </label>
        <label>
          Tags <small>optional, comma separated</small>
          <input name="tags" maxLength={120} placeholder="Hackathons, AI" />
        </label>
        <label>
          Post <small>blank line between paragraphs, “## ” for a heading, “- ” for a list</small>
          <textarea name="body" required maxLength={20000} rows={12} />
        </label>
        {err && (
          <p className="compose__err" role="alert">
            {err}
          </p>
        )}
        <div className="row">
          <button type="button" className="btn btn--ghost" onClick={() => ref.current?.close()}>
            Cancel
          </button>
          <button className="btn" disabled={busy}>
            {busy ? "Publishing…" : "Publish"}
          </button>
        </div>
      </form>
    </dialog>
  );
}

/** /blog: posts written here (built in, plus ones the owner publishes from the site) and the latest from Medium. */
export function BlogPage({ medium, mediumUrl }: { medium: MediumItem[]; mediumUrl?: string }) {
  const { toast } = useOS();
  const [mine, setMine] = useState<BlogPost[]>([]);
  const [owner, setOwner] = useState(false);
  const [composing, setComposing] = useState(false);
  useEffect(() => {
    fetch("/api/blog", { cache: "no-store" })
      .then((r) => r.json())
      .then((b) => {
        if (Array.isArray(b?.posts)) setMine(b.posts);
        setOwner(b?.owner === true);
      })
      .catch(() => {});
  }, []);
  const all = [...mine, ...BLOG].sort((a, b) => b.on.localeCompare(a.on));
  const remove = async (slug: string) => {
    if (!confirm("Delete this post?")) return;
    const res = await fetch("/api/blog", { method: "DELETE", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ slug }) }).catch(() => null);
    if (res?.ok) setMine((m) => m.filter((p) => p.slug !== slug)), toast("Post deleted.");
    else toast("Couldn't delete it. Try again.");
  };
  return (
    <Sheet title="Blog">
      <div className="blog">
        <header className="blog__top">
          <h1 className="about__name">Notes from the build.</h1>
          <p className="lede">What I learned shipping things in 2026: hackathon finals, AI systems that have to explain themselves, and the bugs in between.</p>
        </header>
        <ol className="blog__list">
          {all.map((p) => (
            <li key={p.slug} className="blog__item">
              <Go href={`/blog/${p.slug}`} className="blog__link">
                <span className="blog__meta">
                  {dayLabel(p.on)} · {readMinutes(p.body)} min read
                </span>
                <strong>{p.title}</strong>
                <span className="blog__sum">{p.summary}</span>
                {p.tags.length > 0 && (
                  <span className="blog__tags">
                    {p.tags.map((t) => (
                      <span key={t}>{t}</span>
                    ))}
                  </span>
                )}
              </Go>
              {owner && mine.includes(p) && (
                <button type="button" className="pin__del" onClick={() => remove(p.slug)}>
                  Delete
                </button>
              )}
            </li>
          ))}
        </ol>
        {medium.length > 0 && (
          <section className="blog__medium" aria-labelledby="medium-h">
            <h2 id="medium-h" className="h2">
              On Medium
            </h2>
            <ol className="blog__list">
              {medium.map((m) => (
                <li key={m.url} className="blog__item">
                  <a className="blog__link" href={m.url} target="_blank" rel="noopener noreferrer">
                    <span className="blog__meta">{m.on ? dayLabel(m.on) : "Medium"} · opens on Medium</span>
                    <strong>{m.title}</strong>
                    {m.summary && <span className="blog__sum">{m.summary}</span>}
                  </a>
                </li>
              ))}
            </ol>
          </section>
        )}
        {mediumUrl && (
          <p className="upd__more">
            <a className="btn btn--ghost" href={mediumUrl} target="_blank" rel="noopener noreferrer">
              Follow on Medium
            </a>
          </p>
        )}
      </div>
      {owner && (
        <button type="button" className="upd__add" onClick={() => setComposing(true)} aria-label="Write a blog post">
          +
        </button>
      )}
      {composing && (
        <BlogComposer
          onClose={() => setComposing(false)}
          onPosted={(p) => {
            setMine((m) => [p, ...m]);
            setComposing(false);
            toast("Published!");
          }}
        />
      )}
    </Sheet>
  );
}

/** One blog post, in a narrow reading column. */
export function BlogArticle({ post }: { post: BlogPost }) {
  return (
    <Sheet title="Blog">
      <article className="read">
        <Go href="/blog" className="read__back">
          All posts
        </Go>
        <p className="blog__meta">
          {dayLabel(post.on)} · {readMinutes(post.body)} min read
        </p>
        <h1 className="read__title">{post.title}</h1>
        <p className="lede">{post.summary}</p>
        {post.cover && (
          // eslint-disable-next-line @next/next/no-img-element
          <img className="read__cover" src={post.cover} alt="" />
        )}
        <Prose body={post.body} />
        {post.tags.length > 0 && (
          <p className="blog__tags">
            {post.tags.map((t) => (
              <span key={t}>{t}</span>
            ))}
          </p>
        )}
      </article>
    </Sheet>
  );
}

/** Owner sign-in (/owner, not linked anywhere). Visitors never see the + button on /updates. */
export function OwnerPage() {
  const { go } = useOS();
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);
  const [show, setShow] = useState(false);
  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setBusy(true);
    const password = new FormData(e.currentTarget).get("password");
    const res = await fetch("/api/owner", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ password }) }).catch(() => null);
    const body = await res?.json().catch(() => null);
    setBusy(false);
    if (res?.ok) go("/updates");
    else setErr(body?.error ?? "Couldn't sign in.");
  };
  return (
    <Sheet title="Owner">
      <form className="owner" onSubmit={submit}>
        <h1 className="h2">Sign in to post</h1>
        <label htmlFor="owner-pw">Password</label>
        <div className="owner__pw">
          <input id="owner-pw" name="password" type={show ? "text" : "password"} autoComplete="current-password" required />
          <button type="button" onClick={() => setShow(!show)} aria-pressed={show} aria-controls="owner-pw">
            {show ? "Hide" : "Show"}
          </button>
        </div>
        {err && (
          <p className="compose__err" role="alert">
            {err}
          </p>
        )}
        <button className="btn" disabled={busy}>
          {busy ? "Checking…" : "Sign in"}
        </button>
      </form>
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
