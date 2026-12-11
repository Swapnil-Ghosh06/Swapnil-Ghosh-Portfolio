// 24px stroke glyphs, drawn for this site. currentColor, 1.8 stroke.
const P: Record<string, React.ReactNode> = {
  about: (
    <>
      <circle cx="12" cy="8.5" r="3.6" />
      <path d="M4.5 20c1.3-3.6 4.2-5.4 7.5-5.4s6.2 1.8 7.5 5.4" />
    </>
  ),
  projects: <path d="M3.5 7.5a2 2 0 0 1 2-2h4l2 2.2h7a2 2 0 0 1 2 2v7.8a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2z" />,
  github: (
    <>
      <rect x="3.5" y="3.5" width="5" height="5" rx="1" />
      <rect x="10.5" y="3.5" width="5" height="5" rx="1" />
      <rect x="10.5" y="10.5" width="5" height="10" rx="1" />
      <rect x="17.5" y="7.5" width="3" height="13" rx="1" />
      <rect x="3.5" y="13.5" width="5" height="7" rx="1" />
    </>
  ),
  music: (
    <>
      <path d="M9 18V5.5l11-2V16" />
      <circle cx="6.5" cy="18" r="2.5" />
      <circle cx="17.5" cy="16" r="2.5" />
    </>
  ),
  terminal: (
    <>
      <rect x="3" y="4.5" width="18" height="15" rx="2.5" />
      <path d="m7 9.5 3 2.5-3 2.5M12.5 15H17" />
    </>
  ),
  appearance: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 3.5a8.5 8.5 0 0 0 0 17z" fill="currentColor" />
    </>
  ),
  contact: (
    <>
      <rect x="3" y="5.5" width="18" height="13" rx="2.5" />
      <path d="m4 7 8 6 8-6" />
    </>
  ),
  resume: (
    <>
      <path d="M6.5 3.5h7l4 4v13h-11z" />
      <path d="M13.5 3.5v4h4M9 12h6M9 15.5h6" />
    </>
  ),
  photo: (
    <>
      <rect x="3.5" y="4.5" width="17" height="15" rx="2" />
      <path d="m3.5 16 5-5 4 4 2.5-2.5 5.5 5" />
      <circle cx="15.5" cy="9" r="1.5" />
    </>
  ),
  readme: (
    <>
      <path d="M5.5 3.5h13v17h-13z" />
      <path d="M8.5 8h7M8.5 11.5h7M8.5 15h4" />
    </>
  ),
  search: (
    <>
      <circle cx="11" cy="11" r="6.5" />
      <path d="m16 16 4.5 4.5" />
    </>
  ),
  play: <path d="M8 5.5v13l10.5-6.5z" fill="currentColor" />,
  pause: <path d="M8 5.5v13M16 5.5v13" strokeWidth="3" />,
  next: <path d="M6 5.5v13l9-6.5zM18 5.5v13" />,
  close: <path d="m6.5 6.5 11 11m0-11-11 11" />,
  min: <path d="M6 12h12" />,
  max: <rect x="5.5" y="5.5" width="13" height="13" rx="2" />,
  copy: (
    <>
      <rect x="8.5" y="8.5" width="11" height="11" rx="2" />
      <path d="M15.5 8.5v-3a2 2 0 0 0-2-2h-8a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h3" />
    </>
  ),
  desk: (
    <>
      <rect x="3.5" y="5" width="17" height="11" rx="1.5" />
      <path d="M8 20h8M12 16v4M7 9h4M7 12h7" />
    </>
  ),
  replay: <path d="M4.5 12a7.5 7.5 0 1 0 2.2-5.3M4.5 4.5v4h4" />,
  back: <path d="M14.5 6 8.5 12l6 6" />,
  arrow: <path d="M5 12h14m-5-5 5 5-5 5" />,
  link: <path d="M9 15 15 9M10.5 6.5l1.4-1.4a4.2 4.2 0 0 1 6 6l-1.4 1.4M13.5 17.5l-1.4 1.4a4.2 4.2 0 0 1-6-6l1.4-1.4" />,
};

export function Icon({ name, size = 20 }: { name: keyof typeof P | string; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {P[name]}
    </svg>
  );
}

// Dock app icons: little flat illustrations of the thing each page is, on its own tile (48px grid, no gradients).
const APP: Record<string, React.ReactNode> = {
  desk: (
    <>
      <rect width="48" height="48" rx="12" fill="#1f4d3c" />
      <path d="M12 0v48M24 0v48M36 0v48M0 12h48M0 24h48M0 36h48" stroke="#fff" strokeOpacity=".14" />
      <g transform="rotate(-18 24 32)">
        <rect x="3" y="27" width="42" height="10" rx="2" fill="#ffd54a" />
        <path d="M8 27v4M13 27v2.5M18 27v4M23 27v2.5M28 27v4M33 27v2.5M38 27v4" stroke="#8a6400" strokeWidth="1.2" />
      </g>
      <circle cx="33" cy="14" r="7.5" fill="#ff5b36" stroke="#fff" strokeWidth="2" />
      <circle cx="30.8" cy="12.8" r="1.1" fill="#fff" />
      <circle cx="35.2" cy="12.8" r="1.1" fill="#fff" />
      <path d="M30.4 15.6q2.6 2.2 5.2 0" stroke="#fff" strokeWidth="1.4" fill="none" strokeLinecap="round" />
    </>
  ),
  projects: (
    <>
      <rect width="48" height="48" rx="12" fill="#2f86d6" />
      <path d="M7 15a3 3 0 0 1 3-3h8.5l3 3H38a3 3 0 0 1 3 3v17a3 3 0 0 1-3 3H10a3 3 0 0 1-3-3z" fill="#e0a92e" />
      <rect x="12" y="10" width="20" height="16" rx="2" fill="#fff" transform="rotate(-7 22 18)" />
      <path d="M15 15.5h12M15 19h9" stroke="#c9c3b6" strokeWidth="1.6" strokeLinecap="round" transform="rotate(-7 22 18)" />
      <rect x="23" y="8" width="14" height="12" rx="1.5" fill="#ff5b36" stroke="#fff" strokeWidth="1.5" transform="rotate(9 30 14)" />
      <path d="M5.5 22a3 3 0 0 1 3-3h31a3 3 0 0 1 3 3l-1.8 13.4a3 3 0 0 1-3 2.6H10.3a3 3 0 0 1-3-2.6z" fill="#ffd54a" />
    </>
  ),
  about: (
    <>
      <rect width="48" height="48" rx="12" fill="#e8693a" />
      <g transform="rotate(-8 24 24)">
        <rect x="11" y="8.5" width="26" height="31" rx="2" fill="#fff" />
        <rect x="14" y="11.5" width="20" height="19" fill="#2b3440" />
        <circle cx="29.5" cy="16.5" r="3" fill="#ffd54a" />
        <circle cx="20.5" cy="21" r="3.2" fill="#f2eee6" />
        <path d="M14.5 30.5c1.2-4 3.4-6 6-6s4.8 2 6 6z" fill="#f2eee6" />
      </g>
    </>
  ),
  resume: (
    <>
      <rect width="48" height="48" rx="12" fill="#e2b12f" />
      <g transform="rotate(5 24 24)">
        <path d="M13 8h16l7 7v24a2 2 0 0 1-2 2H13a2 2 0 0 1-2-2V10a2 2 0 0 1 2-2z" fill="#fff" />
        <path d="M29 8v7h7z" fill="#e6e1d6" />
        <path d="M15.5 19h13M15.5 24h16M15.5 29h11" stroke="#b9b3a6" strokeWidth="2" strokeLinecap="round" />
      </g>
      <path d="m33 30 2.2 4.3 4.7.7-3.4 3.3.8 4.7-4.3-2.2-4.3 2.2.8-4.7-3.4-3.3 4.7-.7z" fill="#ff5b36" stroke="#fff" strokeWidth="1.6" strokeLinejoin="round" />
    </>
  ),
  updates: (
    <>
      <rect width="48" height="48" rx="12" fill="#1f8f86" />
      <g transform="rotate(-6 24 24)">
        <rect x="9" y="11" width="22" height="25" rx="1.5" fill="#fff" />
        <rect x="11.5" y="13.5" width="17" height="14" fill="#2b3440" />
        <path d="M11.5 27.5 17 21l4 4 3-3 4.5 5.5z" fill="#f2eee6" />
      </g>
      <circle cx="33" cy="28" r="7.5" fill="#ffd54a" stroke="#fff" strokeWidth="1.8" />
      <path d="M33 24.2v7.6M30.6 26.2l2.4-2" stroke="#7a5a00" strokeWidth="2" strokeLinecap="round" />
      <path d="m29 34.5-1.8 6 3.2-1.4 1.8 2.8 1.2-6M37 34.5l1.8 6-3.2-1.4-1.8 2.8-1.2-6" fill="#ff5b36" />
    </>
  ),
  blog: (
    <>
      <rect width="48" height="48" rx="12" fill="#3d4a5c" />
      <g transform="rotate(-4 24 24)">
        <rect x="10" y="9" width="24" height="30" rx="2" fill="#f7f3ea" />
        <path d="M14.5 16h15M14.5 21h15M14.5 26h10" stroke="#9aa3ae" strokeWidth="2" strokeLinecap="round" />
      </g>
      <path d="m27 37 11-11 3.5 3.5-11 11L26 41z" fill="#ffd54a" stroke="#fff" strokeWidth="1.6" strokeLinejoin="round" />
      <path d="m26 41 1-4 3 3z" fill="#2b3440" />
    </>
  ),
  terminal: (
    <>
      <rect width="48" height="48" rx="12" fill="#16191c" />
      <rect x="7" y="9" width="34" height="30" rx="4" fill="#262c31" />
      <circle cx="12" cy="13.5" r="1.6" fill="#ff5b36" />
      <circle cx="16.8" cy="13.5" r="1.6" fill="#ffd54a" />
      <circle cx="21.6" cy="13.5" r="1.6" fill="#4fc785" />
      <path d="m12.5 22.5 5 4-5 4" stroke="#4fc785" strokeWidth="2.4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <rect className="appicon__caret" x="20.5" y="29" width="9" height="2.8" rx="1" fill="#f2eee6" />
    </>
  ),
  contact: (
    <>
      <rect width="48" height="48" rx="12" fill="#de4a38" />
      <rect x="7" y="14" width="32" height="23" rx="3" fill="#fff" />
      <path d="m8.5 16.5 14.5 10.5 14.5-10.5" stroke="#e6e1d6" strokeWidth="2.2" fill="none" strokeLinejoin="round" />
      <path d="M35.5 10.2c2.1-2.7 6.3-1.1 6.3 2.1 0 3.6-6.3 7.3-6.3 7.3s-6.3-3.7-6.3-7.3c0-3.2 4.2-4.8 6.3-2.1z" fill="#ffd54a" stroke="#fff" strokeWidth="1.6" strokeLinejoin="round" />
    </>
  ),
};

export function AppIcon({ name }: { name: string }) {
  return (
    <svg className="appicon" viewBox="0 0 48 48" aria-hidden="true">
      {APP[name]}
    </svg>
  );
}
