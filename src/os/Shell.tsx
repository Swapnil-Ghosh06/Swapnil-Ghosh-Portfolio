"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { CASE_STUDIES, PROFILE } from "@/data/portfolio";
import { useMusic } from "./apps";
import { OSContext, kindFor, useOS, type OS } from "./context";
import { AppIcon, Icon } from "./icons";
import * as music from "./music";
import { THEMES, isTheme, type ThemeId } from "./themes";

const KONAMI = ["ArrowUp", "ArrowUp", "ArrowDown", "ArrowDown", "ArrowLeft", "ArrowRight", "ArrowLeft", "ArrowRight", "b", "a"];

export const PAGES = [
  { href: "/", label: "Desk", icon: "desk" },
  { href: "/work", label: "Work", icon: "projects" },
  { href: "/about", label: "About", icon: "about" },
  { href: "/updates", label: "Updates", icon: "updates" },
  { href: "/blog", label: "Blog", icon: "blog" },
  { href: "/resume", label: "Résumé", icon: "resume" },
  { href: "/terminal", label: "Terminal", icon: "terminal" },
  { href: "/hi", label: "Say hi", icon: "contact" },
];

/** A link that zooms the way the move deserves (into an app, out to the desk, or across). */
export function Go({ href, className, children, label, current }: { href: string; className?: string; children: React.ReactNode; label?: string; current?: boolean }) {
  const path = usePathname();
  return (
    <Link href={href} className={className} aria-label={label} aria-current={current ? "page" : undefined} transitionTypes={[kindFor(path, href)]}>
      {children}
    </Link>
  );
}

export function Shell({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const path = usePathname();
  const [theme, setThemeS] = useState<ThemeId>("mat");
  const [search, setSearch] = useState(false);
  const [toasts, setToasts] = useState<{ id: number; text: string }[]>([]);
  const [saver, setSaver] = useState(false);
  const [vertigo, setVertigo] = useState(false);
  const [confetti, setConfetti] = useState(0);

  // the pre-paint script in layout.tsx already put the saved theme on <html>; adopt it
  useEffect(() => {
    const t = document.documentElement.dataset.theme;
    if (isTheme(t)) setThemeS(t);
  }, []);

  const setTheme = useCallback((t: ThemeId) => {
    document.documentElement.dataset.theme = t;
    try {
      localStorage.setItem("sg-theme", t);
    } catch {}
    setThemeS(t);
  }, []);
  const toast = useCallback((text: string) => {
    const id = Date.now() + Math.random();
    setToasts((t) => [...t, { id, text }]);
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 2800);
  }, []);
  const surprise = useCallback<OS["surprise"]>(
    (what) => {
      if (what === "confetti") setConfetti((c) => c + 1);
      if (what === "screensaver") setSaver(true);
      if (what === "vertigo") {
        setVertigo(true);
        toast("Vertigo mode. It wears off in a few seconds.");
        setTimeout(() => setVertigo(false), 9000);
      }
    },
    [toast],
  );
  const go = useCallback((href: string) => router.push(href, { transitionTypes: [kindFor(location.pathname, href)] }), [router]);
  const os = useMemo<OS>(() => ({ theme, setTheme, toast, surprise, go }), [theme, setTheme, toast, surprise, go]);

  // keyboard: ⌘K search, Esc leaves an app for the desk, and the Konami code
  useEffect(() => {
    let seq: string[] = [];
    const typing = (t: EventTarget | null) => t instanceof HTMLInputElement || t instanceof HTMLTextAreaElement;
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearch((s) => !s);
        return;
      }
      if (e.key === "Escape" && !search && !typing(e.target) && location.pathname !== "/") go("/");
      seq = [...seq, e.key.length === 1 ? e.key.toLowerCase() : e.key].slice(-KONAMI.length);
      if (seq.join() === KONAMI.join()) surprise("vertigo");
    };
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, [search, go, surprise]);

  // idle for 75s: screensaver
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let last = Date.now();
    const bump = () => (last = Date.now());
    const evs = ["pointermove", "keydown", "wheel", "touchstart"] as const;
    evs.forEach((e) => addEventListener(e, bump, { passive: true }));
    const iv = setInterval(() => Date.now() - last > 75000 && !document.hidden && setSaver(true), 5000);
    return () => {
      evs.forEach((e) => removeEventListener(e, bump));
      clearInterval(iv);
    };
  }, []);

  return (
    <OSContext.Provider value={os}>
      <div className={`os ${vertigo ? "os--vertigo" : ""}`}>
        <Rulers />
        <MenuBar onSearch={() => setSearch(true)} path={path} />
        {children}
        <Dock path={path} />
        <Player />
        {search && <Search onClose={() => setSearch(false)} />}
        {saver && <Screensaver onExit={() => setSaver(false)} />}
        <Confetti shot={confetti} />
        <ol className="toasts" aria-live="polite">
          {toasts.map((x) => (
            <li key={x.id}>{x.text}</li>
          ))}
        </ol>
      </div>
    </OSContext.Provider>
  );
}

/** Rulers along the top and left of the mat, with a marker that follows the pointer, like a design tool. */
function Rulers() {
  const ref = useRef<HTMLDivElement>(null);
  const [n, setN] = useState({ x: 0, y: 0 });
  useEffect(() => {
    const el = ref.current!;
    const size = () => setN({ x: Math.ceil(innerWidth / 100), y: Math.ceil(innerHeight / 100) });
    const [mx, my] = el.querySelectorAll("i");
    const move = (e: PointerEvent) => {
      el.style.setProperty("--px", `${e.clientX}px`);
      el.style.setProperty("--py", `${e.clientY}px`);
      mx.dataset.v = String(Math.round(e.clientX));
      my.dataset.v = String(Math.round(e.clientY));
    };
    size();
    addEventListener("resize", size);
    addEventListener("pointermove", move, { passive: true });
    return () => {
      removeEventListener("resize", size);
      removeEventListener("pointermove", move);
    };
  }, []);
  return (
    <div ref={ref} className="rulers" aria-hidden="true">
      <div className="ruler ruler--x">
        {Array.from({ length: n.x }, (_, i) => (
          <span key={i} style={{ left: i * 100 }}>
            {i}
          </span>
        ))}
        <i />
      </div>
      <div className="ruler ruler--y">
        {Array.from({ length: n.y }, (_, i) => (
          <span key={i} style={{ top: i * 100 }}>
            {i}
          </span>
        ))}
        <i />
      </div>
    </div>
  );
}

function MenuBar({ onSearch, path }: { onSearch: () => void; path: string }) {
  const { theme, setTheme } = useOS();
  const m = useMusic();
  const [time, setTime] = useState("");
  useEffect(() => {
    const f = () => setTime(new Date().toLocaleTimeString("en-IN", { timeZone: "Asia/Kolkata", hour: "numeric", minute: "2-digit" }));
    f();
    const iv = setInterval(f, 15000);
    return () => clearInterval(iv);
  }, []);
  const nextTheme = THEMES[(THEMES.findIndex((x) => x.id === theme) + 1) % THEMES.length];
  const here = (href: string) => (href === "/" ? path === "/" : path.startsWith(href));
  return (
    <header className="bar" style={{ viewTransitionName: "menubar" }}>
      <Go href="/" className="bar__me" current={path === "/"}>
        Swapnil Ghosh
      </Go>
      <nav className="bar__menu" aria-label="Main">
        {PAGES.filter((p) => ["/work", "/about", "/updates", "/blog", "/hi"].includes(p.href)).map((p) => (
          <Go key={p.href} href={p.href} current={here(p.href)}>
            {p.label}
          </Go>
        ))}
      </nav>
      <div className="bar__right">
        <button className="bar__fm" onClick={() => music.toggle()} aria-label={m.playing ? "Pause the music" : `Play ${music.STATIONS[m.station].name}`}>
          <Icon name={m.playing ? "pause" : "play"} size={14} />
          <span className="hide-sm">{music.STATIONS[m.station].name}</span>
        </button>
        <button onClick={onSearch} aria-label="Search">
          <Icon name="search" size={15} />
          <kbd className="hide-sm">⌘K</kbd>
        </button>
        <button onClick={() => setTheme(nextTheme.id)} aria-label={`Switch to the ${nextTheme.name} theme`} title={`Theme: ${nextTheme.name}`}>
          <Icon name="appearance" size={15} />
        </button>
        <span className="bar__time" title="My time, in Bengaluru">
          {time}
        </span>
      </div>
    </header>
  );
}

function Dock({ path }: { path: string }) {
  const ref = useRef<HTMLElement>(null);
  const magnify = (x: number | null) =>
    ref.current?.querySelectorAll<HTMLElement>(".dock__app").forEach((el) => {
      const r = el.getBoundingClientRect();
      const d = x == null ? 999 : Math.abs(x - (r.left + r.width / 2));
      el.style.setProperty("--s", String(1 + 0.5 * Math.max(0, 1 - d / 130) ** 2));
    });
  return (
    <nav
      ref={ref}
      className="dock"
      aria-label="Pages"
      style={{ viewTransitionName: "dock" }}
      onPointerMove={(e) => e.pointerType === "mouse" && magnify(e.clientX)}
      onPointerLeave={() => magnify(null)}
    >
      {PAGES.map((p) => {
        const on = p.href === "/" ? path === "/" : path.startsWith(p.href);
        return (
          <Go key={p.href} href={p.href} className="dock__app" label={p.label} current={on}>
            <span className="dock__tile">
              <AppIcon name={p.icon} />
            </span>
            <span className="dock__tip" aria-hidden="true">
              {p.label}
            </span>
            {on && <i className="dock__run" aria-hidden="true" />}
          </Go>
        );
      })}
    </nav>
  );
}

type Cmd = { label: string; kind: string; run: () => void };

function Search({ onClose }: { onClose: () => void }) {
  const os = useOS();
  const m = useMusic();
  const [q, setQ] = useState("");
  const [sel, setSel] = useState(0);
  const all = useMemo<Cmd[]>(
    () => [
      ...PAGES.map((p) => ({ label: p.label, kind: "Page", run: () => os.go(p.href) })),
      ...CASE_STUDIES.map((s) => ({ label: s.title, kind: "Case study", run: () => os.go(`/work/${s.slug}`) })),
      { label: m.playing ? "Pause the music" : "Play the music", kind: "Music", run: () => music.toggle() },
      ...music.STATIONS.map((s, i) => ({ label: `Play ${s.name} by ${s.artist}`, kind: "Music", run: () => music.tune(i) })),
      ...THEMES.map((t) => ({ label: `${t.name} theme`, kind: "Theme", run: () => os.setTheme(t.id) })),
      { label: "Copy my email address", kind: "Contact", run: () => void navigator.clipboard?.writeText(PROFILE.email).then(() => os.toast("Email copied.")) },
    ],
    [os, m.playing],
  );
  const hits = all.filter((c) => `${c.label} ${c.kind}`.toLowerCase().includes(q.toLowerCase()));
  const pick = (c?: Cmd) => {
    if (!c) return;
    onClose();
    c.run();
  };
  return (
    <div className="search" onPointerDown={(e) => e.target === e.currentTarget && onClose()}>
      <div className="search__box" role="dialog" aria-modal="true" aria-label="Search">
        <input
          autoFocus
          role="combobox"
          aria-expanded="true"
          aria-controls="search-list"
          aria-activedescendant={hits[sel] ? `cmd-${sel}` : undefined}
          placeholder="Search pages, projects, themes, music..."
          value={q}
          onChange={(e) => {
            setQ(e.target.value);
            setSel(0);
          }}
          onKeyDown={(e) => {
            if (e.key === "Escape") onClose();
            if (e.key === "ArrowDown") (e.preventDefault(), setSel((s) => Math.min(hits.length - 1, s + 1)));
            if (e.key === "ArrowUp") (e.preventDefault(), setSel((s) => Math.max(0, s - 1)));
            if (e.key === "Enter") pick(hits[sel]);
          }}
        />
        <ul id="search-list" role="listbox" aria-label="Results">
          {hits.map((c, i) => (
            <li key={c.label} id={`cmd-${i}`} role="option" aria-selected={i === sel} onPointerMove={() => setSel(i)} onClick={() => pick(c)}>
              <span>{c.label}</span>
              <span className="muted">{c.kind}</span>
            </li>
          ))}
          {!hits.length && <li className="muted">Nothing matches &ldquo;{q}&rdquo;. Try a project name or a theme.</li>}
        </ul>
      </div>
    </div>
  );
}

function Screensaver({ onExit }: { onExit: () => void }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const [corners, setCorners] = useState(0);
  useEffect(() => {
    const el = ref.current!;
    let x = innerWidth * 0.3, y = innerHeight * 0.3, vx = 2.2, vy = 1.7, hue = 20, raf = 0;
    const step = () => {
      raf = requestAnimationFrame(step);
      const w = el.offsetWidth, h = el.offsetHeight;
      x += vx;
      y += vy;
      let hx = false, hy = false;
      if (x <= 0 || x + w >= innerWidth) (vx *= -1), (hx = true), (x = Math.max(0, Math.min(innerWidth - w, x)));
      if (y <= 0 || y + h >= innerHeight) (vy *= -1), (hy = true), (y = Math.max(0, Math.min(innerHeight - h, y)));
      // warm hues only: oranges, yellows, greens, teals
      if (hx || hy) el.style.setProperty("--hue", String((hue = (hue + 47) % 200)));
      if (hx && hy) setCorners((c) => c + 1);
      el.style.transform = `translate(${x}px, ${y}px)`;
    };
    step();
    const t0 = Date.now();
    const exit = () => Date.now() - t0 > 600 && onExit();
    const evs = ["pointermove", "pointerdown", "keydown", "wheel"] as const;
    evs.forEach((e) => addEventListener(e, exit));
    return () => {
      cancelAnimationFrame(raf);
      evs.forEach((e) => removeEventListener(e, exit));
    };
  }, [onExit]);
  return (
    <div className="saver" aria-hidden="true">
      <p ref={ref} className="saver__name">
        Swapnil Ghosh
      </p>
      <p className="saver__count">{corners ? `Hit the corner ${corners} time${corners > 1 ? "s" : ""}!` : "Move to wake me up."}</p>
    </div>
  );
}

const CONFETTI = ["#ffd54a", "#ff5b36", "#4fc58a", "#f4f1e6", "#2550c8"];

function Confetti({ shot }: { shot: number }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    if (!shot || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const cv = ref.current!;
    const ctx = cv.getContext("2d")!;
    cv.width = innerWidth;
    cv.height = innerHeight;
    const ps = Array.from({ length: 160 }, () => ({
      x: innerWidth / 2,
      y: innerHeight * 0.35,
      vx: (Math.random() - 0.5) * 16,
      vy: -Math.random() * 14 - 4,
      r: Math.random() * Math.PI,
      c: CONFETTI[Math.floor(Math.random() * CONFETTI.length)],
    }));
    let raf = 0;
    const t0 = performance.now();
    const step = (now: number) => {
      ctx.clearRect(0, 0, cv.width, cv.height);
      if (now - t0 > 2600) return;
      raf = requestAnimationFrame(step);
      for (const p of ps) {
        p.vy += 0.42;
        p.vx *= 0.99;
        p.x += p.vx;
        p.y += p.vy;
        p.r += 0.2;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.r);
        ctx.fillStyle = p.c;
        ctx.fillRect(-5, -3, 10, 6);
        ctx.restore();
      }
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [shot]);
  return <canvas ref={ref} className="confetti" aria-hidden="true" />;
}

/** The Spotify embed lives here, outside every page, so a song keeps playing while you move around the site. */
function Player() {
  const m = useMusic();
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => music.mount(ref.current), []);
  return (
    <aside className={`player ${m.open ? "player--open" : ""}`} aria-label="Music player" aria-hidden={!m.open} data-trail-ignore="">
      <div ref={ref} className="player__embed" />
      <button className="round player__x" onClick={music.close} aria-label="Close the music player" tabIndex={m.open ? 0 : -1}>
        <Icon name="close" size={14} />
      </button>
    </aside>
  );
}
