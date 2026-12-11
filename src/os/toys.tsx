"use client";

import { useEffect, useRef } from "react";

const reducedMotion = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));

/**
 * The name as springy letters. They drop in on load and bounce into place, lean away from the cursor, and can be
 * grabbed and thrown; a tap makes one jump. The loop only runs while something is still moving.
 */
export function JellyName({ lines }: { lines: string[] }) {
  const ref = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const spans = [...ref.current!.querySelectorAll<HTMLElement>(".jl")];
    const still = reducedMotion();
    const L = spans.map((el, i) => ({ el, x: 0, y: still ? 0 : -innerHeight - i * 30, vx: 0, vy: 0, hx: 0, hy: 0, held: false, at: i * 0.05 }));
    const ptr = { x: -1e4, y: -1e4 };
    let raf = 0, running = false, prev = 0;
    const t0 = performance.now();

    const measure = () =>
      L.forEach((l) => {
        const r = l.el.getBoundingClientRect();
        l.hx = r.left + r.width / 2 - l.x;
        l.hy = r.top + r.height / 2 - l.y;
      });

    const tick = (now: number) => {
      const dt = Math.min(1 / 30, (now - prev) / 1000 || 1 / 60);
      prev = now;
      const t = (now - t0) / 1000;
      let busy = false;
      for (const l of L) {
        if (!l.held && t >= l.at) {
          let ax = -170 * l.x - 11 * l.vx;
          let ay = -170 * l.y - 11 * l.vy;
          const dx = l.hx + l.x - ptr.x, dy = l.hy + l.y - ptr.y, d = Math.hypot(dx, dy);
          if (d < 110 && d > 0.1) {
            const f = (1 - d / 110) ** 2 * 2600;
            ax += (dx / d) * f;
            ay += (dy / d) * f;
          }
          l.vx += ax * dt;
          l.vy += ay * dt;
          l.x += l.vx * dt;
          l.y += l.vy * dt;
        }
        const sp = Math.hypot(l.vx, l.vy);
        if (l.held || sp > 2 || Math.abs(l.x) > 0.3 || Math.abs(l.y) > 0.3 || t < l.at) busy = true;
        const sq = clamp(sp / 4000, 0, 0.22);
        const stretchY = Math.abs(l.vy) > Math.abs(l.vx);
        l.el.style.transform = `translate3d(${l.x.toFixed(1)}px,${l.y.toFixed(1)}px,0) rotate(${clamp(l.vx * 0.012, -25, 25).toFixed(2)}deg) scale(${(1 + (stretchY ? -sq : sq)).toFixed(3)},${(1 + (stretchY ? sq : -sq)).toFixed(3)})`;
      }
      if (busy || ptr.x > -1e3) raf = requestAnimationFrame(tick);
      else running = false;
    };
    const wake = () => {
      if (running) return;
      running = true;
      prev = performance.now();
      raf = requestAnimationFrame(tick);
    };

    const host = ref.current!;
    const near = (e: PointerEvent) => {
      const r = host.getBoundingClientRect();
      return e.clientX > r.left - 120 && e.clientX < r.right + 120 && e.clientY > r.top - 120 && e.clientY < r.bottom + 120;
    };
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || !near(e)) {
        ptr.x = ptr.y = -1e4;
        return;
      }
      ptr.x = e.clientX;
      ptr.y = e.clientY;
      wake();
    };
    const grabs = spans.map((el, i) => {
      const l = L[i];
      const down = (e: PointerEvent) => {
        if (e.button !== 0) return;
        e.preventDefault();
        el.setPointerCapture(e.pointerId);
        l.held = true;
        const ox = e.clientX - (l.hx + l.x), oy = e.clientY - (l.hy + l.y);
        const sx = e.clientX, sy = e.clientY;
        let lx = e.clientX, ly = e.clientY, lt = performance.now();
        el.classList.add("jl--held");
        wake();
        const move = (ev: PointerEvent) => {
          const now = performance.now(), dt = Math.max(8, now - lt) / 1000;
          l.vx = (ev.clientX - lx) / dt;
          l.vy = (ev.clientY - ly) / dt;
          lx = ev.clientX;
          ly = ev.clientY;
          lt = now;
          l.x = ev.clientX - ox - l.hx;
          l.y = ev.clientY - oy - l.hy;
        };
        const up = (ev: PointerEvent) => {
          el.removeEventListener("pointermove", move);
          el.classList.remove("jl--held");
          l.held = false;
          if (Math.hypot(ev.clientX - sx, ev.clientY - sy) < 5) l.vy = -900; // a tap: hop
          if (performance.now() - lt > 80) l.vx = l.vy = 0; // held still before letting go
        };
        el.addEventListener("pointermove", move);
        el.addEventListener("pointerup", up, { once: true });
        el.addEventListener("pointercancel", up, { once: true });
      };
      el.addEventListener("pointerdown", down);
      return () => el.removeEventListener("pointerdown", down);
    });

    measure();
    // fonts swap in after first paint and move the letters: re-measure once they're ready
    document.fonts?.ready.then(measure);
    addEventListener("resize", measure);
    addEventListener("pointermove", onMove, { passive: true });
    wake();
    return () => {
      cancelAnimationFrame(raf);
      grabs.forEach((g) => g());
      removeEventListener("resize", measure);
      removeEventListener("pointermove", onMove);
    };
  }, []);

  return (
    <h1 ref={ref} className="jelly" aria-label={lines.join(" ")} data-trail-ignore="">
      {lines.map((w, j) => (
        <span key={j} className="jelly__line" aria-hidden="true">
          {[...w].map((ch, i) => (
            <span key={i} className="jl">
              {ch}
            </span>
          ))}
        </span>
      ))}
    </h1>
  );
}

let topZ = 1;

/**
 * Something on the desk you can pick up and throw. It slides to a stop, bounces off the screen edges and tilts as
 * it flies. A press that doesn't move is a normal click, so whatever is inside still works.
 */
export function Fling({ className = "", tilt = 0, children, label }: { className?: string; tilt?: number; children: React.ReactNode; label?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current!;
    const s = { x: 0, y: 0, vx: 0, vy: 0, r: tilt };
    let raf = 0, prev = 0;
    const paint = () => (el.style.transform = `translate3d(${s.x.toFixed(1)}px,${s.y.toFixed(1)}px,0) rotate(${s.r.toFixed(2)}deg)`);
    paint();

    const glide = (now: number) => {
      const dt = Math.min(1 / 30, (now - prev) / 1000);
      prev = now;
      const f = Math.exp(-dt * 3.2);
      s.vx *= f;
      s.vy *= f;
      s.x += s.vx * dt;
      s.y += s.vy * dt;
      // bounce off the screen edges, using where the element sits without our offset
      const r = el.getBoundingClientRect();
      if (r.left < 0 && s.vx < 0) (s.vx *= -0.6), (s.x -= r.left);
      if (r.right > innerWidth && s.vx > 0) (s.vx *= -0.6), (s.x -= r.right - innerWidth);
      if (r.top < 40 && s.vy < 0) (s.vy *= -0.6), (s.y += 40 - r.top);
      if (r.bottom > innerHeight && s.vy > 0) (s.vy *= -0.6), (s.y -= r.bottom - innerHeight);
      s.r += (tilt + clamp(s.vx * 0.02, -18, 18) - s.r) * 0.12;
      paint();
      if (Math.hypot(s.vx, s.vy) > 8 || Math.abs(s.r - tilt) > 0.1) raf = requestAnimationFrame(glide);
    };

    const down = (e: PointerEvent) => {
      if (e.button !== 0 || e.pointerType === "touch") return;
      e.preventDefault(); // no text selection while something is being dragged across the page
      cancelAnimationFrame(raf);
      const sx = e.clientX, sy = e.clientY, bx = s.x, by = s.y;
      let lx = sx, ly = sy, lt = performance.now(), dragging = false;
      const move = (ev: PointerEvent) => {
        if (!dragging && Math.hypot(ev.clientX - sx, ev.clientY - sy) < 6) return;
        if (!dragging) {
          dragging = true;
          el.classList.add("fling--held");
          el.style.zIndex = String(++topZ);
        }
        const now = performance.now(), dt = Math.max(8, now - lt) / 1000;
        s.vx = s.vx * 0.3 + ((ev.clientX - lx) / dt) * 0.7;
        s.vy = s.vy * 0.3 + ((ev.clientY - ly) / dt) * 0.7;
        lx = ev.clientX;
        ly = ev.clientY;
        lt = now;
        s.x = bx + ev.clientX - sx;
        s.y = by + ev.clientY - sy;
        s.r += (tilt + clamp(s.vx * 0.015, -14, 14) - s.r) * 0.25;
        paint();
      };
      const up = () => {
        removeEventListener("pointermove", move);
        if (!dragging) return;
        el.classList.remove("fling--held");
        // the click that ends a drag must not open whatever was under the pointer
        const eat = (c: Event) => (c.stopPropagation(), c.preventDefault());
        el.addEventListener("click", eat, { capture: true, once: true });
        setTimeout(() => el.removeEventListener("click", eat, { capture: true }), 60);
        if (performance.now() - lt > 90) s.vx = s.vy = 0;
        prev = performance.now();
        raf = requestAnimationFrame(glide);
      };
      addEventListener("pointermove", move);
      addEventListener("pointerup", up, { once: true });
    };
    el.addEventListener("pointerdown", down);
    return () => {
      cancelAnimationFrame(raf);
      el.removeEventListener("pointerdown", down);
    };
  }, [tilt]);

  return (
    <div ref={ref} className={`fling ${className}`} aria-label={label} role={label ? "group" : undefined} data-trail-ignore="">
      {children}
    </div>
  );
}
