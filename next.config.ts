import type { NextConfig } from "next";

const dev = process.env.NODE_ENV !== "production";

// Next inlines its own bootstrap scripts, so scripts need 'unsafe-inline' (a nonce would make every page dynamic).
// The page renders no user-supplied HTML, and everything else is locked to this origin.
const csp = [
  "default-src 'self'",
  // Vercel Web Analytics serves its script from this site's own /_vercel path; only dev mode pulls a debug copy from its CDN.
  `script-src 'self' 'unsafe-inline'${dev ? " 'unsafe-eval' https://va.vercel-scripts.com" : ""}`,
  // Spotify's official embed player (src/os/music.ts), framed on first play only. No Spotify script runs on the page.
  "frame-src 'self' https://open.spotify.com",
  "style-src 'self' 'unsafe-inline'",
  // Photos for posts and blog covers the owner adds are stored on Cloudinary (src/app/api/posts/feed.ts).
  "img-src 'self' data: blob: https://res.cloudinary.com",
  "font-src 'self'",
  // blob: lets three.js read the texture packed inside Bip's model (public/bip.glb); blob URLs only hold this page's own data.
  "connect-src 'self' blob:",
  // Bip's recorded voice clips are stored on Cloudinary (src/app/api/voice/store.ts).
  "media-src 'self' blob: https://res.cloudinary.com",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'self'", // 'self' so the Résumé page can embed our own PDF; other sites still can't frame us
].join("; ");

const nextConfig: NextConfig = {
  poweredByHeader: false,
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "Content-Security-Policy", value: csp },
          { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=(), usb=()" },
          { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
        ],
      },
    ];
  },
};

export default nextConfig;
