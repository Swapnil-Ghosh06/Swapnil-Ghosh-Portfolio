"use client";

import { ViewTransition, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import GlassFolder, { type ArtPreset } from "@/components/ui/glass-folder-cards";
import MorphOrb from "@/components/ui/ai-thiking-orb-and-input";
import { StickerTrail } from "@/components/ui/sticker-trail";
import type { ContributionDay } from "@/components/ui/contribution-skyline";
import { CASE_STUDIES, POSTS, PROFILE, type Post } from "@/data/portfolio";
import { BLOG, type BlogPost } from "@/data/blog";
import { useOS } from "./context";
import { Bip, type BipMood } from "./Bip";
import { FACES } from "./faces";
import { AppIcon, Icon } from "./icons";
import { monthLabel } from "./months";
import * as music from "./music";
import { hush, setVoice, speak, subscribeVoice, voiceOn } from "./voice";
import { isTheme, type ThemeId } from "./themes";
import { Fling, JellyName } from "./toys";
import { GitHubWidget, NowPlaying } from "./widgets";

type Action = { type: string; target: string };

/**
 * Asks the server. Instant answers come back as one JSON object; model answers stream as newline-separated JSON
 * ({"d": text} pieces, then {"done": true, "actions": [...]}). `onText` gets the full text so far as it grows.
 */
type Answer = { answer: string; actions: Action[]; sig: string };
type Turn = { q: string; a: string };
async function askServer(q: string, history: Turn[], onText: (full: string) => void): Promise<Answer> {
  const res = await fetch("/api/ask", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ q, history }) });
  if (!res.headers.get("content-type")?.includes("ndjson") || !res.body) {
    const j = await res.json().catch(() => null);
    const answer = typeof j?.answer === "string" ? j.answer : "";
    if (answer) onText(answer);
    return { answer, actions: Array.isArray(j?.actions) ? j.actions : [], sig: typeof j?.sig === "string" ? j.sig : "" };
  }
  const reader = res.body.getReader();
  const dec = new TextDecoder();
  let buf = "";
  let answer = "";
  let actions: Action[] = [];
  let sig = "";
  for (;;) {
    const { done, value } = await reader.read();
    buf += done ? "" : dec.decode(value, { stream: true });
    const lines = buf.split("\n");
    buf = done ? "" : lines.pop()!;
    for (const line of lines) {
      let m;
      try {
        m = JSON.parse(line);
      } catch {
        continue;
      }
      if (typeof m.d === "string") onText((answer += m.d));
      if (Array.isArray(m.actions)) actions = m.actions;
      if (typeof m.sig === "string") sig = m.sig;
    }
    if (done) return { answer: answer.trim(), actions, sig }; // trimmed, as the server signed it
  }
}

const noop = () => () => {};
// One tap for the questions recruiters ask most; Bip answers them like any other.
const PRESETS = ["What's he building right now?", "Why should I hire Swapnil?", "What's his best project?", "Is he open to internships?"];
const FOLDER_CASES = CASE_STUDIES.filter((s) => s.image).slice(0, 4);
const FOLDER_ART: Record<ThemeId, ArtPreset> = { mat: "verdant", graphite: "ember", paper: "glacier" };
const FILES = [
  ["/resume", "resume", "Résumé.pdf"],
  ["/terminal", "terminal", "Terminal"],
];

/** The newest update that has a photo, and the newest blog post. Lists come newest-first within a date, owner posts first. */
const newestPost = (posts: Post[]) => [...posts].sort((a, b) => b.on.localeCompare(a.on)).find((p) => p.pics.length > 0 && !p.pics[0].startsWith("/work/")) ?? POSTS[0]; // a real photo, not a project screenshot
const newestBlog = (posts: BlogPost[]) => [...posts].sort((a, b) => b.on.localeCompare(a.on))[0] ?? BLOG[0];
const asList = <T,>(b: unknown): T[] => (Array.isArray((b as { posts?: unknown })?.posts) ? (b as { posts: T[] }).posts : []);

/** What's new, pinned to the desk: the built-in newest at once, then anything published from the site since. */
function useLatest() {
  const [latest, setLatest] = useState(() => ({ post: newestPost(POSTS), blog: newestBlog(BLOG) }));
  useEffect(() => {
    const get = (url: string) => fetch(url).then((r) => r.json()).catch(() => null);
    void Promise.all([get("/api/posts"), get("/api/blog")]).then(([p, b]) =>
      setLatest({ post: newestPost([...asList<Post>(p), ...POSTS]), blog: newestBlog([...asList<BlogPost>(b), ...BLOG]) }),
    );
  }, []);
  return latest;
}

/** What's new, as a desktop widget above the contributions: the latest update (with its photo) and the newest blog post. */
function NewsWidget() {
  const { go } = useOS();
  const { post, blog } = useLatest();
  const day = new Date(`${blog.on}T00:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "short", timeZone: "UTC" });
  return (
    <div className="widget news">
      <button className="news__row" onClick={() => go("/updates")}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="news__pic" src={post.pics[0]} alt="" />
        <span className="news__txt">
          <small>Latest update · {monthLabel(post.on)}{post.tag ? ` · ${post.tag}` : ""}</small>
          <strong>{post.title}</strong>
        </span>
      </button>
      <button className="news__row" onClick={() => go(`/blog/${blog.slug}`)}>
        <span className="news__pic news__pic--icon">
          <AppIcon name="blog" />
        </span>
        <span className="news__txt">
          <small>New on the blog · {day}</small>
          <strong>{blog.title}</strong>
        </span>
      </button>
    </div>
  );
}

/** The home screen: a cutting mat with my name on it and things to throw around. Apps zoom out of it. */
export function Desk({ contributions }: { contributions: ContributionDay[] }) {
  const { theme, go, toast, surprise, setTheme } = useOS();
  const mounted = useSyncExternalStore(noop, () => true, () => false);
  const sayHi = () =>
    navigator.clipboard?.writeText(PROFILE.email).then(
      () => (toast(`Copied ${PROFILE.email}. Say hi!`), surprise("confetti")),
      () => go("/hi"),
    ) ?? go("/hi");

  // The assistant answers, then works the site. The server already allowlisted these; links are re-checked here.
  // Bip answers: he thinks while the question is out, then talks for about as long as the answer takes to read.
  const [mood, setMood] = useState<BipMood>("idle");
  const [busy, setBusy] = useState(false);
  const [asked, setAsked] = useState<{ text: string } | null>(null);
  const voice = useSyncExternalStore(subscribeVoice, voiceOn, () => false);
  const said = useRef<{ answer: string; sig: string } | null>(null);
  // The last few questions and answers, kept while the page is open (closing the card doesn't forget them), so
  // follow-ups like "how does it work?" make sense.
  const turns = useRef<Turn[]>([]);
  const onPhase = (p: string) => {
    setBusy(p !== "idle");
    if (p === "idle") (setMood("idle"), hush(), (said.current = null));
  };
  // Bip's mouth moves while he speaks; without voice, for about as long as the answer takes to read.
  const [alert, setAlert] = useState(0);
  // Phones: the desk scrolls under the floating chips, so they step aside once the visitor scrolls down.
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const el = document.querySelector<HTMLElement>(".desk");
    if (!el) return;
    const on = () => {
      const away = el.scrollTop > 60;
      setScrolled(away);
      // The chat bar (rendered outside the desk) drops into the chips' spot while they're away.
      document.documentElement.toggleAttribute("data-desk-scrolled", away);
    };
    el.addEventListener("scroll", on, { passive: true });
    return () => (el.removeEventListener("scroll", on), document.documentElement.removeAttribute("data-desk-scrolled"));
  }, []);
  const rested = useRef(0);
  const say = (answer: string, sig: string) => {
    setMood("talk");
    void speak(answer, sig).then((r) => {
      setMood((m) => (m === "talk" ? "happy" : m));
      // Out of voice quota: say so (at most every 5 minutes) instead of going quiet without a word.
      if (r === "rest" && Date.now() - rested.current > 300_000) {
        rested.current = Date.now();
        toast("Bip's voice is resting for now. He'll talk again later, the answers still work!");
      }
    });
  };
  // Resolves with the first words so the card can open; the rest streams in through `more`. Actions run at the end.
  const ask = (q: string, more: (full: string) => void) =>
    new Promise<string>((resolve) => {
      setMood("think");
      let opened = false;
      const onText = (full: string) => {
        if (opened) return more(full);
        opened = true;
        setAlert(Date.now()); // the answer arrived: it catches his attention
        setMood("talk");
        resolve(full);
      };
      void askServer(q, turns.current, onText)
        .catch((): Answer => ({ answer: "", actions: [], sig: "" }))
        .then(({ answer, actions, sig }) => {
          if (!opened) resolve(answer);
          said.current = { answer, sig };
          if (answer) turns.current = [...turns.current, { q, a: answer }].slice(-3);
          finish(answer, actions);
          if (voice) say(answer, sig);
        });
    });
  const finish = (answer: string, actions: Action[]) => {
    setMood("talk");
    const readMs = Math.min(7000, 900 + answer.length * 38);
    if (!voiceOn()) setTimeout(() => setMood((m) => (m === "talk" ? "happy" : m)), readMs);
    for (const a of actions) {
      if (a.type === "open" && a.target.startsWith("https://")) {
        // Opened now, while the click still counts, so pop-up blockers allow it. Blocked anyway: open it here.
        const w = window.open(a.target, "_blank");
        if (w) w.opener = null;
        else location.assign(a.target);
      } else if (a.type === "theme" && isTheme(a.target)) setTheme(a.target);
      else if (a.type === "music") {
        if (a.target === "pause") music.pause();
        else if (a.target === "next") music.next();
        else music.play(a.target === "play" ? undefined : Number(a.target));
      } else if (a.type === "copy_email") sayHi();
      else if (a.type === "confetti") surprise("confetti");
    }
    // Navigation waits a beat so the answer can be read before the page zooms.
    const to = actions.find((a) => a.type === "go");
    if (to) setTimeout(() => go(to.target), Math.max(2500, readMs));
  };

  return (
    <ViewTransition enter={{ "app-close": "desk-in", default: "none" }} exit={{ "app-open": "desk-out", default: "none" }} default="none">
      <div className="deskroot">
        <StickerTrail className="desk" stickers={FACES} size={0.62} life={1.2}>
          <main id="main" className="desk__in">
            <section className="hero" aria-label="Introduction">
              <JellyName lines={["Swapnil", "Ghosh"]} />
              <p className="hero__line">AI/ML engineer in training. I build systems where the model proposes and the code decides.</p>
              <div className="hero__cta">
                <button className="btn" onClick={() => go("/work")}>
                  See my work
                </button>
                <button className="btn btn--ghost" onClick={sayHi}>
                  Copy my email
                </button>
              </div>
              <div className="hero__np" data-trail-ignore="">
                <NowPlaying />
              </div>
            </section>

            <div className="toys">
              <Fling className="toy toy--photo" tilt={-6}>
                <button className="polaroid" onClick={() => go("/about")} aria-label="About me">
                  <ViewTransition name="me-photo" share="morph" default="none">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={PROFILE.portraitPath} alt="" draggable={false} />
                  </ViewTransition>
                  <span>me, on a rooftop</span>
                </button>
              </Fling>
              <Fling className="toy toy--folder" tilt={2}>
                <GlassFolder
                  label="Projects"
                  meta={`${CASE_STUDIES.length} case studies`}
                  art={FOLDER_ART[theme]}
                  seed={4}
                  width={210}
                  action="none"
                  files={FOLDER_CASES.map((s) => ({ name: s.shortTitle, image: s.image }))}
                  onFileSelect={(_, i) => go(`/work/${FOLDER_CASES[i].slug}`)}
                />
              </Fling>
              <Fling className="toy toy--note" tilt={5}>
                <div className="note">
                  <b>Psst.</b> Grab a letter of my name and throw it. Everything on this mat moves. Open the folder for my projects.
                </div>
              </Fling>
              <div className="files">
                {FILES.map(([href, icon, label], i) => (
                  <Fling key={href} className="toy" tilt={[-3, 2][i]}>
                    <button className="icon" onClick={() => go(href)}>
                      <span className="icon__img">
                        <Icon name={icon} size={28} />
                      </span>
                      <span className="icon__label">{label}</span>
                    </button>
                  </Fling>
                ))}
              </div>
            </div>

            <div className="widgets" data-trail-ignore="">
              <NewsWidget />
              <GitHubWidget contributions={contributions} />
            </div>
          </main>
        </StickerTrail>
        {/* On <body>, outside the desk's stacking context, so the dimmed backdrop covers the menu bar, rulers and dock too. */}
        {mounted &&
          createPortal(
            <>
              <MorphOrb
                onSubmit={ask}
                onPhase={onPhase}
                ask={asked}
                minThinkMs={0}
                speed={3.4}
                headerExtra={
                  <button
                    type="button"
                    className="mo-a-x mo-a-voice"
                    aria-pressed={voice}
                    aria-label={voice ? "Mute Bip's voice" : "Hear Bip say it"}
                    onClick={() => {
                      setVoice(!voice);
                      if (!voice && said.current) say(said.current.answer, said.current.sig);
                    }}
                  >
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M11 5 6 9H3v6h3l5 4z" />
                      {voice ? <path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13" /> : <path d="m16 9 5 6m0-6-5 6" />}
                    </svg>
                  </button>
                }
              />
              {!busy && (
                <div className={scrolled ? "asks asks--away" : "asks"} role="group" aria-label="Questions to ask Bip" data-trail-ignore="">
                  <p className="asks__hd" aria-hidden="true">
                    <img src="/bip-face.png" alt="" width={22} height={22} /> Try asking Bip
                  </p>
                  {PRESETS.map((q) => (
                    <button key={q} className="asks__q" onClick={() => setAsked({ text: q })}>
                      {q}
                    </button>
                  ))}
                </div>
              )}
              <Bip mood={mood} busy={busy} alert={alert} avoid=".jl, .hero__line, .hero__cta .btn, .hero__np > *, .toys .fling, .widgets > *, .asks" onPoke={() => document.querySelector<HTMLInputElement>(".mo-input input")?.focus()} />
            </>,
            document.body,
          )}
      </div>
    </ViewTransition>
  );
}
