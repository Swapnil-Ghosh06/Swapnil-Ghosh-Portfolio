"use client";

import { useEffect, useRef, useState } from "react";
import { CASE_STUDIES, OTHER_WORK, PROFILE, RECOGNITIONS, SKILLS } from "@/data/portfolio";
import { useOS } from "./context";
import * as music from "./music";
import { THEMES } from "./themes";

const HELP = `whoami            who runs this desktop
ls                list projects
open <name>       open a page or a project (try: open crowdshield, open about)
skills, wins      what I use, where I've competed
theme <name>      ${THEMES.map((t) => t.id).join(", ")}
play, pause, next control Swapnil FM
email             how to reach me
fetch             system info
clear, exit       tidy up, leave
...and a few commands I'm not telling you about.`;

const COMMANDS = ["help", "whoami", "ls", "open", "skills", "wins", "theme", "play", "pause", "next", "email", "fetch", "clear", "exit", "date", "echo", "sudo"];

const FETCH = (theme: string) => `swapnil@desktop
os: SwapOS 5 (Next.js 16)
theme: ${theme}
fonts: Sora, DM Sans, Montserrat
location: ${PROFILE.location}
study: B.Tech AI & ML, GPA ${PROFILE.gpa}
uptime: since 2025, mostly at hackathons
status: open to internships`;

type Line = { k: "in" | "out"; s: string };

export function Terminal() {
  const os = useOS();
  const [lines, setLines] = useState<Line[]>([{ k: "out", s: "SwapOS terminal. Type help, then press Enter." }]);
  const [val, setVal] = useState("");
  const hist = useRef<string[]>([]);
  const hi = useRef(0);
  const input = useRef<HTMLInputElement>(null);
  const end = useRef<HTMLDivElement>(null);

  useEffect(() => {
    end.current?.scrollIntoView({ block: "end" });
  }, [lines]);

  const run = (raw: string): string | null => {
    const [cmd = "", ...rest] = raw.trim().split(/\s+/);
    const arg = rest.join(" ").toLowerCase();
    switch (cmd.toLowerCase()) {
      case "":
        return null;
      case "help":
        return HELP;
      case "whoami":
        return `${PROFILE.fullName}. AI/ML engineer in training, ${PROFILE.location}. The model proposes, the code decides.`;
      case "ls":
        return `case studies/\n${CASE_STUDIES.map((c) => `  ${c.slug.padEnd(14)}${c.statusLabel}`).join("\n")}\nworkbench/\n  ${OTHER_WORK.length} smaller builds (open projects)`;
      case "open": {
        const hit = CASE_STUDIES.find((c) => c.slug === arg || c.shortTitle.toLowerCase() === arg);
        if (hit) return os.go(`/work/${hit.slug}`), `opening ${hit.shortTitle}`;
        const route = ({ desk: "/", about: "/about", work: "/work", projects: "/work", resume: "/resume", hi: "/hi", contact: "/hi" } as Record<string, string>)[arg];
        if (route) return os.go(route), `opening ${arg}`;
        return `open: nothing called "${arg}". try ls`;
      }
      case "skills":
        return SKILLS.map(([k, v]) => `${k.padEnd(10)}${v}`).join("\n");
      case "wins":
        return RECOGNITIONS.map((r) => `${r.result}  (${r.event})`).join("\n");
      case "theme": {
        const t = THEMES.find((x) => x.id === arg);
        if (t) return os.setTheme(t.id), `theme set to ${t.name}`;
        return `themes: ${THEMES.map((x) => x.id).join(", ")}`;
      }
      case "play": {
        const i = music.find(arg);
        if (arg && i < 0) return `not on my playlist. try: ${music.STATIONS.map((s) => s.name.toLowerCase()).join(", ")}`;
        music.play(i >= 0 ? i : undefined);
        const st = music.STATIONS[i >= 0 ? i : music.getState().station];
        return `now playing: ${st.name} by ${st.artist}`;
      }
      case "pause":
        return music.pause(), "paused";
      case "next":
        return music.next(), `next up: ${music.STATIONS[music.getState().station].name}`;
      case "email":
      case "contact":
        return os.go("/hi"), PROFILE.email;
      case "fetch":
      case "neofetch":
        return FETCH(os.theme);
      case "date":
        return new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata", dateStyle: "full", timeStyle: "short" }) + " in Bengaluru";
      case "echo":
        return rest.join(" ");
      case "clear":
        return setLines([]), null;
      case "exit":
        return os.go("/"), null;
      case "sudo":
        if (/^hire[- ]?(me|swapnil)?$/.test(arg)) return os.surprise("confetti"), os.go("/hi"), "permission granted. opening a line to Swapnil...";
        return "nice try. you're not root on my desktop.";
      case "rm":
        return "rm: this desktop is load-bearing.";
      case "vertigo":
        return os.surprise("vertigo"), "hold on to something.";
      case "sleep":
      case "screensaver":
        return os.surprise("screensaver"), "zzz";
      case "coffee":
        return "error 418: I'm a teapot. try chai.";
      case "chai":
        return "brewing a cutting chai... done. good choice.";
      case "hello":
      case "hi":
        return "hi! type help if you're lost, or email if you're hiring.";
      default:
        return `${cmd}: command not found. type help`;
    }
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const out = run(val);
    if (val.trim()) hist.current.push(val);
    hi.current = hist.current.length;
    if (val.trim().toLowerCase() !== "clear")
      setLines((l) => [...l, { k: "in", s: val }, ...(out == null ? [] : [{ k: "out" as const, s: out }])]);
    setVal("");
  };

  const keys = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowUp" || e.key === "ArrowDown") {
      e.preventDefault();
      hi.current = Math.max(0, Math.min(hist.current.length, hi.current + (e.key === "ArrowUp" ? -1 : 1)));
      setVal(hist.current[hi.current] ?? "");
    } else if (e.key === "Tab") {
      e.preventDefault();
      const m = COMMANDS.filter((c) => c.startsWith(val.trim()));
      if (m.length === 1) setVal(m[0] + " ");
    }
  };

  return (
    <div className="term" onClick={() => input.current?.focus()}>
      <div role="log" aria-live="polite">
        {lines.map((l, i) => (
          <pre key={i} className={l.k === "in" ? "term__in" : undefined}>
            {l.k === "in" ? `swapnil@desktop ~ % ${l.s}` : l.s}
          </pre>
        ))}
      </div>
      <form onSubmit={submit} className="term__row">
        <label htmlFor="term-in">swapnil@desktop ~ %</label>
        <input id="term-in" ref={input} value={val} onChange={(e) => setVal(e.target.value)} onKeyDown={keys} autoFocus autoComplete="off" spellCheck={false} />
      </form>
      <div ref={end} />
    </div>
  );
}
