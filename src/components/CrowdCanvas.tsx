"use client";

import { useEffect, useRef } from "react";

/** Illustrative crowd sim for CrowdShield: people stream to a gate, density cells heat up as flow slows. */
export function CrowdCanvas() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext("2d")!;
    const dpr = Math.min(2, devicePixelRatio || 1);
    const CELL = 22, N = 340;
    let W = 0, H = 0, cols = 0, rows = 0, raf = 0, visible = false;
    let grid = new Float32Array(0);
    const ps = Array.from({ length: N }, () => ({ x: 0, y: 0, v: 0 }));

    const size = () => {
      const r = canvas.getBoundingClientRect();
      W = r.width;
      H = r.height;
      canvas.width = W * dpr;
      canvas.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      cols = Math.ceil(W / CELL);
      rows = Math.ceil(H / CELL);
      grid = new Float32Array(cols * rows);
      ps.forEach((p) => Object.assign(p, { x: W * (0.25 + Math.random() * 0.55), y: H * (0.15 + Math.random() * 0.7), v: 0.7 + Math.random() * 0.9 }));
    };

    const step = () => {
      const wall = W * 0.82, gy = H / 2, gap = H * 0.11;
      const next = new Float32Array(cols * rows);
      for (const p of ps) {
        const c = Math.min(cols - 1, Math.max(0, (p.x / CELL) | 0));
        const r = Math.min(rows - 1, Math.max(0, (p.y / CELL) | 0));
        const crowd = grid[r * cols + c] || 0;
        const slow = 1 / (1 + crowd * 0.45); // flow decelerates with local density
        const tx = p.x < wall ? wall + 8 : W + 20;
        const ty = p.x < wall ? gy + (Math.random() - 0.5) * gap : p.y;
        const dx = tx - p.x, dy = ty - p.y, d = Math.hypot(dx, dy) || 1;
        p.x += (dx / d) * p.v * slow * 1.4 + (Math.random() - 0.5) * 0.6;
        p.y += (dy / d) * p.v * slow * 1.4 + (Math.random() - 0.5) * 0.6;
        if (p.x >= wall - 2 && p.x < wall + 6 && Math.abs(p.y - gy) > gap) p.x = wall - 2; // the wall
        if (p.x > W) Object.assign(p, { x: -10, y: Math.random() * H });
        const nc = Math.min(cols - 1, Math.max(0, (p.x / CELL) | 0));
        const nr = Math.min(rows - 1, Math.max(0, (p.y / CELL) | 0));
        next[nr * cols + nc]++;
      }
      grid = next;

      ctx.fillStyle = "#1c1b18";
      ctx.fillRect(0, 0, W, H);
      for (let r = 0; r < rows; r++)
        for (let c = 0; c < cols; c++) {
          const n = grid[r * cols + c];
          if (!n) continue;
          ctx.fillStyle = `rgba(228,87,46,${Math.min(0.9, n * 0.16)})`;
          ctx.fillRect(c * CELL + 1, r * CELL + 1, CELL - 2, CELL - 2);
        }
      ctx.fillStyle = "rgba(236,235,228,.85)";
      for (const p of ps) ctx.fillRect(p.x, p.y, 1.6, 1.6);
      ctx.fillStyle = "rgba(236,235,228,.35)";
      ctx.fillRect(wall, 0, 2, gy - gap);
      ctx.fillRect(wall, gy + gap, 2, H - gy - gap);
    };

    const loop = () => {
      step();
      raf = visible ? requestAnimationFrame(loop) : 0;
    };
    size();
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) for (let i = 0; i < 240; i++) step();
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting && !reduce;
      if (visible && !raf) raf = requestAnimationFrame(loop);
    });
    io.observe(canvas);
    addEventListener("resize", size);
    return () => {
      io.disconnect();
      removeEventListener("resize", size);
      cancelAnimationFrame(raf);
    };
  }, []);

  return <canvas ref={ref} className="crowd" aria-label="Illustrative simulation: a crowd flowing toward a gate, with dense areas glowing orange" role="img" />;
}
