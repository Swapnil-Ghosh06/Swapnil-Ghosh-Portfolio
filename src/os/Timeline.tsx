"use client";

import { useEffect, useRef, useState } from "react";
import type { Org, Role } from "@/data/portfolio";
import { Icon } from "./icons";
import { monthLabel, span, thisMonth } from "./months";

const HOLD_MS = 4200; // how long each organisation stays on screen while playing

// Roles are listed newest first, so the last one holds the start.
const start = (o: Org) => o.roles.at(-1)!.from ?? o.roles.at(-1)!.period!.split(" ")[0];
const startLabel = (o: Org) => (o.roles.at(-1)!.from ? monthLabel(start(o)) : start(o));

function when(r: Role, now: string) {
  if (!r.from) return r.period!;
  const end = r.to ?? now;
  return `${monthLabel(r.from)} – ${r.to ? monthLabel(r.to) : "Present"} · ${span(r.from, end)}`;
}

function total(o: Org, now: string) {
  if (o.roles.length < 2 || !o.roles.every((r) => r.from)) return null;
  const end = o.roles.some((r) => !r.to) ? now : o.roles.map((r) => r.to!).sort().at(-1)!;
  return span(start(o), end);
}

/**
 * His LinkedIn Experience and Education, played like a short film along a ruler: when it scrolls into view, a tag
 * travels from one organisation to the next and each gets the stage for a few seconds, with every role he has held
 * there. It stops on the newest. Hover or focus pauses it; any stop can be picked by hand. Reduced motion: no autoplay.
 */
export function Timeline({ orgs }: { orgs: Org[] }) {
  const ref = useRef<HTMLElement>(null);
  const [at, setAt] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [seen, setSeen] = useState(false);
  const [held, setHeld] = useState(false);
  const last = orgs.length - 1;
  const running = seen && playing && !held && at < last;
  // The server may render in an earlier month than the visitor's clock; the durations then differ by one.
  const now = thisMonth();

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) setPlaying(false);
    const io = new IntersectionObserver(([e]) => setSeen(e.isIntersecting), { threshold: 0.45 });
    io.observe(ref.current!);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!running) return;
    const t = setTimeout(() => setAt((a) => Math.min(a + 1, last)), HOLD_MS);
    return () => clearTimeout(t);
  }, [running, at, last]);

  const pick = (i: number) => (setAt(Math.max(0, Math.min(i, last))), setPlaying(false));
  const replay = () => (setAt(0), setPlaying(true));
  const o = orgs[at];
  const sum = total(o, now);

  return (
    <section
      ref={ref}
      className={`tl ${running ? "" : "tl--paused"}`}
      aria-label="Experience"
      style={{ "--p": at / last, "--hold": `${HOLD_MS}ms` } as React.CSSProperties}
      onPointerEnter={() => setHeld(true)}
      onPointerLeave={() => setHeld(false)}
      onFocus={() => setHeld(true)}
      onBlur={() => setHeld(false)}
    >
      <div className="tl__head">
        <h2 className="h2">Experience</h2>
        <div className="tl__ctrl">
          <button className="round" onClick={() => pick(at - 1)} disabled={at === 0} aria-label="Previous">
            <Icon name="back" size={16} />
          </button>
          {at === last ? (
            <button className="round" onClick={replay} aria-label="Play again">
              <Icon name="replay" size={16} />
            </button>
          ) : (
            <button className="round" onClick={() => setPlaying((p) => !p)} aria-label={playing ? "Pause" : "Play"}>
              <Icon name={playing ? "pause" : "play"} size={16} />
            </button>
          )}
          <button className="round" onClick={() => pick(at + 1)} disabled={at === last} aria-label="Next">
            <Icon name="next" size={16} />
          </button>
        </div>
      </div>

      <div className="tl__rail">
        <i className="tl__track" />
        <i className="tl__fill" />
        <span className="tl__tag" aria-hidden="true">
          {String(at + 1).padStart(2, "0")}/{String(orgs.length).padStart(2, "0")}
        </span>
        <ol className="tl__stops">
          {orgs.map((o, i) => (
            <li key={o.name} className={i <= at ? "tl__stop tl__stop--done" : "tl__stop"}>
              <button onClick={() => pick(i)} aria-current={i === at ? "step" : undefined} aria-label={o.name}>
                <img className="tl__dot" src={o.logo} alt="" width={30} height={30} />
                <span className="tl__lab">{startLabel(o)}</span>
              </button>
            </li>
          ))}
        </ol>
      </div>
      <div className="tl__stage" aria-live="polite">
        <span key={`g${at}`} className="tl__ghost" aria-hidden="true">
          {start(o).slice(0, 4)}
        </span>
        <article key={at} className="tl__card">
          <header className="tl__org">
            <img className="tl__logo" src={o.logo} alt="" width={60} height={60} />
            <div>
              <h3 className="tl__where">{o.name}</h3>
              <p className="tl__meta" suppressHydrationWarning>
                {o.kind} · {o.meta}
                {sum && ` · ${sum}`}
              </p>
            </div>
          </header>
          <ol className={o.roles.length > 1 ? "tl__roles tl__roles--many" : "tl__roles"}>
            {o.roles.map((r) => (
              <li key={r.title} className="tl__role">
                <strong className="tl__title">
                  {r.title}
                  {r.from && !r.to && <span className="tl__now">Present</span>}
                </strong>
                <span className="tl__when" suppressHydrationWarning>
                  {when(r, now)}
                  {r.detail && ` · ${r.detail}`}
                </span>
                <p className="tl__what">{r.what}</p>
              </li>
            ))}
          </ol>
          <i className="tl__timer" aria-hidden="true" />
        </article>
      </div>
    </section>
  );
}
