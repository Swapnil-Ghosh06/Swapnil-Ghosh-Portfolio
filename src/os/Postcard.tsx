"use client";

import { useRef, useState } from "react";
import { PROFILE } from "@/data/portfolio";

type Stage = "write" | "stamped" | "posted";

/**
 * A postcard to Swapnil. Write on it, then drag the Bip stamp into the corner (or tap it).
 * The postmark lands and the visitor's own mail app opens with the note filled in: no server, nothing to abuse.
 */
export function Postcard() {
  const [msg, setMsg] = useState("");
  const [name, setName] = useState("");
  const [stage, setStage] = useState<Stage>("write");
  const [nudge, setNudge] = useState(0);
  const [at, setAt] = useState({ x: 0, y: 0, drag: false });
  const card = useRef<HTMLDivElement>(null);
  const stamp = useRef<HTMLButtonElement>(null);
  const box = useRef<HTMLSpanElement>(null);
  const note = useRef<HTMLTextAreaElement>(null);
  const grab = useRef<{ x: number; y: number; moved: boolean } | null>(null);
  const today = new Date()
    .toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    })
    .toUpperCase();

  // Offset that puts the stamp exactly on the box, from where it rests now.
  const toBox = () => {
    const s = stamp.current!.getBoundingClientRect(),
      b = box.current!.getBoundingClientRect();
    return {
      x: at.x + b.left - s.left + (b.width - s.width) / 2,
      y: at.y + b.top - s.top + (b.height - s.height) / 2,
    };
  };

  const post = () => {
    if (!msg.trim()) {
      setAt({ x: 0, y: 0, drag: false });
      setNudge((n) => n + 1);
      card.current?.animate(
        [
          { translate: "0" },
          { translate: "-7px" },
          { translate: "6px" },
          { translate: "-3px" },
          { translate: "0" },
        ],
        { duration: 360 },
      );
      note.current?.focus();
      return;
    }
    setAt({ ...toBox(), drag: false });
    setStage("stamped");
    const from = name.trim() || "a visitor";
    const href = `mailto:${PROFILE.email}?subject=${encodeURIComponent(`A postcard from ${from}`)}&body=${encodeURIComponent(`${msg.trim()}\n\n${name.trim() ? `- ${name.trim()}` : ""}`)}`;
    // Still inside the click's user activation, so the browser lets the mail app open.
    setTimeout(() => {
      location.href = href;
      setStage("posted");
    }, 900);
  };

  const down = (e: React.PointerEvent) => {
    if (stage !== "write") return;
    e.currentTarget.setPointerCapture(e.pointerId);
    grab.current = { x: e.clientX - at.x, y: e.clientY - at.y, moved: false };
  };
  const move = (e: React.PointerEvent) => {
    const g = grab.current;
    if (!g) return;
    const x = e.clientX - g.x,
      y = e.clientY - g.y;
    if (Math.hypot(x - at.x, y - at.y) > 4) g.moved = true;
    if (g.moved) setAt({ x, y, drag: true });
  };
  const up = () => {
    const g = grab.current;
    grab.current = null;
    if (!g) return;
    if (!g.moved) return post(); // a tap or click sends it straight to the corner
    const s = stamp.current!.getBoundingClientRect(),
      b = box.current!.getBoundingClientRect();
    const cx = s.left + s.width / 2,
      cy = s.top + s.height / 2;
    if (
      cx > b.left - 40 &&
      cx < b.right + 40 &&
      cy > b.top - 40 &&
      cy < b.bottom + 40
    )
      post();
    else setAt({ x: 0, y: 0, drag: false });
  };

  const again = () => {
    setMsg("");
    setStage("write");
    setAt({ x: 0, y: 0, drag: false });
  };

  return (
    <div className={`pc pc--${stage}`} data-trail-ignore="">
      <div ref={card} className="pc__card">
        <div className="pc__write">
          <textarea
            ref={note}
            value={msg}
            onChange={(e) => setMsg(e.target.value)}
            maxLength={600}
            placeholder="Hi Swapnil, …"
            aria-label="Your message to Swapnil"
            disabled={stage !== "write"}
          />
          <label className="pc__from">
            <span>From</span>
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              maxLength={60}
              placeholder="your name"
              disabled={stage !== "write"}
            />
          </label>
        </div>
        <div className="pc__addr">
          <span ref={box} className="pc__box">
            Stamp
            <br />
            here
          </span>
          <p>
            Swapnil Ghosh
            <br />
            {PROFILE.location}
            <br />
            {PROFILE.email}
          </p>
        </div>
        <svg className="pc__mark" viewBox="0 0 240 120" aria-hidden="true">
          <defs>
            <path
              id="pc-ring"
              d="M 168 60 m -34 0 a 34 34 0 1 1 68 0 a 34 34 0 1 1 -68 0"
            />
          </defs>
          {[34, 48, 62, 76, 90].map((y) => (
            <path key={y} d={`M 6 ${y} q 15 -7 30 0 t 30 0 t 30 0 t 30 0`} />
          ))}
          <circle cx="168" cy="60" r="46" />
          <circle cx="168" cy="60" r="27" />
          <text>
            <textPath href="#pc-ring" startOffset="2%">
              SAY HI · BENGALURU · SAY HI ·
            </textPath>
          </text>
          <text x="168" y="64" textAnchor="middle" className="pc__date">
            {today}
          </text>
        </svg>
      </div>
      <button
        ref={stamp}
        type="button"
        className={`pc__stamp ${at.drag ? "pc__stamp--drag" : ""}`}
        style={{ translate: `${at.x}px ${at.y}px` }}
        onPointerDown={down}
        onPointerMove={move}
        onPointerUp={up}
        onPointerCancel={() => (
          (grab.current = null),
          setAt({ x: 0, y: 0, drag: false })
        )}
        onKeyDown={(e) =>
          (e.key === "Enter" || e.key === " ") && (e.preventDefault(), post())
        }
        aria-label="Stamp and send the postcard"
      >
        <img src="/bip-face.png" alt="" draggable={false} />
        <small>₹5</small>
      </button>
      <p className="pc__hint" aria-live="polite">
        {stage === "posted" ? (
          <>
            Posted. Your mail app has it, ready to send.{" "}
            <button type="button" onClick={again}>
              Write another
            </button>
          </>
        ) : nudge && !msg.trim() ? (
          "Write something first, then stamp it."
        ) : (
          "Write a note, then drag the stamp into the corner."
        )}
      </p>
    </div>
  );
}
