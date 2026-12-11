import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

/** The link-preview card (1200×630): the cutting mat, a ruler along the top, a big title and a sticky-note kicker. */
export const OG_SIZE = { width: 1200, height: 630 };

const fonts = Promise.all([
  readFile(join(process.cwd(), "assets/fonts/sora-800.ttf")),
  readFile(join(process.cwd(), "assets/fonts/dm-sans-500.ttf")),
]);

export async function ogCard({ title, kicker, line, foot }: { title: string; kicker: string; line: string; foot: string }) {
  const [sora, dm] = await fonts;
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          padding: "86px 80px 64px",
          background: "#1f4d3c",
          backgroundImage: "linear-gradient(rgba(255,255,255,.07) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.07) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
          color: "#f2eee6",
          fontFamily: "DM Sans",
          position: "relative",
        }}
      >
        <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 34, display: "flex", background: "#143528", borderBottom: "1px solid rgba(255,255,255,.18)" }}>
          {Array.from({ length: 61 }, (_, i) => (
            <div key={i} style={{ width: 20, height: i % 5 ? 9 : 18, borderLeft: "1.5px solid rgba(242,238,230,.55)" }} />
          ))}
        </div>
        <div style={{ display: "flex" }}>
          <div style={{ display: "flex", padding: "10px 18px", background: "#ffd54a", color: "#1b1a17", fontSize: 28, transform: "rotate(-2deg)", boxShadow: "0 8px 20px rgba(0,0,0,.25)" }}>
            {kicker}
          </div>
        </div>
        <div style={{ display: "flex", marginTop: 36, fontFamily: "Sora", fontSize: title.length > 18 ? 92 : 124, lineHeight: 0.95, letterSpacing: "-0.05em" }}>{title}</div>
        <div style={{ display: "flex", marginTop: 28, maxWidth: 900, fontSize: 32, lineHeight: 1.35, color: "rgba(242,238,230,.82)" }}>{line}</div>
        <div style={{ display: "flex", marginTop: "auto", justifyContent: "space-between", alignItems: "center", fontSize: 26, color: "rgba(242,238,230,.7)" }}>
          <span>{foot}</span>
          <div style={{ display: "flex", width: 18, height: 18, borderRadius: 9, background: "#ff5b36" }} />
        </div>
      </div>
    ),
    {
      ...OG_SIZE,
      fonts: [
        { name: "Sora", data: sora, weight: 800, style: "normal" },
        { name: "DM Sans", data: dm, weight: 500, style: "normal" },
      ],
    },
  );
}
