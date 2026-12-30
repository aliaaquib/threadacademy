export function SearchIcon() {
  return (
    <svg className="icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-3.5-3.5" />
    </svg>
  );
}

export function LinkedInIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <circle cx="5" cy="5" r="2.2" />
      <path d="M3.2 9h3.6v12H3.2zM9.2 9h3.4v1.7c.6-1.1 1.9-2 3.8-2 3.4 0 4.6 2.1 4.6 5.5V21h-3.6v-6.2c0-1.8-.5-2.900-2-2.9-1.7 0-2.6 1.2-2.6 3V21H9.2z" />
    </svg>
  );
}

export function Chevron() {
  return (
    <svg className="chev" width="12" height="12" viewBox="0 0 12 12" aria-hidden="true">
      <path d="M3 4.5 6 7.5l3-3" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

// Outline icons for the Features menu, drawn on a 24px grid.
// Parts with an "a-" class are animated on hover (see globals.css, "feature icon animations").
const FEATURE_ICONS: Record<string, React.ReactNode> = {
  video: (
    <>
      <path d="M3 10h18v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
      <g className="a-clap">
        <path d="M3 10 4.2 5.6 19.6 2.2l1 4.2z" />
        <path d="m8.2 4.5 2.1 3.7M13.4 3.4l2.1 3.6" />
      </g>
    </>
  ),
  book: (
    <>
      <path d="M12 6c-2-1.5-5-2-9-2v14c4 0 7 .5 9 2z" />
      <path d="M12 6c2-1.5 5-2 9-2v14c-4 0-7 .5-9 2z" />
      <path className="a-page" d="M12 6c2-1.5 5-2 9-2v14c-4 0-7 .5-9 2z" />
    </>
  ),
  clipboard: (
    <>
      <path d="M9 3h6v3H9zM9 5H6a1 1 0 0 0-1 1v14a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V6a1 1 0 0 0-1-1h-3" />
      <path className="a-tick" pathLength={1} d="m9 14 2 2 4-4" />
    </>
  ),
  cards: (
    <>
      <path d="M7 7V5a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1h-3" />
      <path className="a-card" d="M3 10a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1z" />
    </>
  ),
  grid: (
    <>
      <path className="a-sq" d="M4 4h6v6H4z" />
      <path className="a-sq" d="M14 4h6v6h-6z" />
      <path className="a-sq" d="M14 14h6v6h-6z" />
      <path className="a-sq" d="M4 14h6v6H4z" />
    </>
  ),
  quiz: (
    <>
      <path className="a-bubble" d="M12 21a9 9 0 1 0-8.2-5.3L3 21l5.3-.8A9 9 0 0 0 12 21z" />
      <path className="a-q" d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.6v.6M12 17h.01" />
    </>
  ),
  pencil: (
    <>
      <path d="M12 4H5a1 1 0 0 0-1 1v14a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-7" />
      <path className="a-pen" d="M17.5 3.5a2.1 2.1 0 0 1 3 3L12 15l-4 1 1-4z" />
    </>
  ),
  scroll: (
    <>
      <path d="M8 21h11a2 2 0 0 0 2-2v-2H10v2a2 2 0 0 1-4 0V5a2 2 0 0 0-2-2h12a2 2 0 0 1 2 2v12M4 3a2 2 0 0 0-2 2v2h4" />
      <path className="a-line" pathLength={1} d="M10 8h5" />
      <path className="a-line" pathLength={1} d="M10 12h5" />
    </>
  ),
  wand: (
    <>
      <path className="a-wand" d="M4 20 16 8M14 6l4 4" />
      <path className="a-spark" d="M18 3v4M16 5h4" />
      <path className="a-spark" d="M6 4v3M4.5 5.5h3" />
      <path className="a-spark" d="M20 15v3M18.5 16.5h3" />
    </>
  ),
  bulb: (
    <>
      <path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2V16h5v-.1c0-.8.4-1.5 1-2A6 6 0 0 0 12 3z" />
      <path className="a-ray" d="M3 9H1.5M22.5 9H21M5.2 3.2 4.1 2.1M18.8 3.2l1.1-1.1" />
    </>
  ),
  search: (
    <>
      <path d="M3 6h12M3 12h7M3 18h7" />
      <path className="a-mag" d="M17 18a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM19.2 17.2 21 19" />
    </>
  ),
  link: (
    <>
      <path className="a-line" pathLength={1} d="M6 19C6 11 11 6 18 6" />
      <path d="M6 21a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM18 8a2 2 0 1 0 0-4 2 2 0 0 0 0 4z" />
    </>
  ),
  dice: (
    <path className="a-dice" d="M4 8a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2zM9 10h.01M15 16h.01M12 13h.01" />
  ),
  mail: (
    <>
      <path d="M3 6h18v12H3z" />
      <path className="a-flap" d="m3 7 9 6 9-6" />
    </>
  ),
  chart: (
    <>
      <path d="M3 21h18" />
      <path className="a-bar" d="M6 18v-6" />
      <path className="a-bar" d="M12 18V5" />
      <path className="a-bar" d="M18 18V9" />
    </>
  ),
  timer: (
    <>
      <path d="M12 21a8 8 0 1 0 0-16 8 8 0 0 0 0 16zM10 2h4" />
      <path className="a-hand" d="M12 13V9" />
    </>
  ),
  flask: (
    <>
      <path d="M9 3h6M10 3v6l-5.5 9.5A1.7 1.7 0 0 0 6 21h12a1.7 1.7 0 0 0 1.5-2.5L14 9V3" />
      <path className="a-bar" d="M7.5 15h9" />
    </>
  ),
};

export function Sparkle() {
  return (
    <svg className="ai-mark" width="14" height="14" viewBox="0 0 24 24" fill="currentColor" role="img" aria-label="AI">
      <path d="M10 2c.6 4.6 2.4 6.4 7 7-4.6.6-6.4 2.4-7 7-.6-4.6-2.4-6.4-7-7 4.6-.6 6.4-2.4 7-7zM19 13c.3 2.3 1.2 3.2 3.5 3.5-2.3.3-3.2 1.2-3.5 3.5-.3-2.3-1.2-3.2-3.5-3.5 2.3-.3 3.2-1.2 3.5-3.5z" />
    </svg>
  );
}

export function FeatureIcon({ name }: { name: string }) {
  if (!FEATURE_ICONS[name]) return name; // a subject's own symbol, such as ÷
  return (
    <svg className="ficon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {FEATURE_ICONS[name]}
    </svg>
  );
}

// Lucide "arrow-right" (ISC licence), inlined to avoid a dependency
export function ArrowRight({ size = 18 }: { size?: number }) {
  return (
    <svg className="arrow-right" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.25" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 12h14" />
      <path d="m12 5 7 7-7 7" />
    </svg>
  );
}

// Lucide "arrow-down" (ISC licence)
export function ArrowDown({ size = 18 }: { size?: number }) {
  return (
    <svg className="arrow-down" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.25" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 5v14" />
      <path d="m19 12-7 7-7-7" />
    </svg>
  );
}

// Lucide icons (ISC licence) used on the subjects page.
const LUCIDE: Record<string, React.ReactNode> = {
  timer: (
    <>
      <circle cx="12" cy="12" r="10" />
      <path d="M12 6v6l4 2" />
    </>
  ),
  bulb: (
    <>
      <path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5" />
      <path d="M9 18h6" />
      <path d="M10 22h4" />
    </>
  ),
  calendar: (
    <>
      <path d="M8 2v4M16 2v4M3 10h18" />
      <rect width="18" height="18" x="3" y="4" rx="2" />
    </>
  ),
  hourglass: (
    <>
      <path d="M5 22h14" />
      <path d="M5 2h14" />
      <path d="M17 22v-4.172a2 2 0 0 0-.586-1.414L12 12l-4.414 4.414A2 2 0 0 0 7 17.828V22" />
      <path d="M7 2v4.172a2 2 0 0 0 .586 1.414L12 12l4.414-4.414A2 2 0 0 0 17 6.172V2" />
    </>
  ),
  megaphone: (
    <>
      <path d="m3 11 18-5v12L3 14v-3z" />
      <path d="M11.6 16.8a3 3 0 1 1-5.8-1.6" />
    </>
  ),
  bell: (
    <>
      <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9" />
      <path d="M10.3 21a1.94 1.94 0 0 0 3.4 0" />
    </>
  ),
  award: (
    <>
      <path d="m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526" />
      <circle cx="12" cy="8" r="6" />
    </>
  ),
  "graduation-cap": (
    <>
      <path d="M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z" />
      <path d="M22 10v6" />
      <path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5" />
    </>
  ),
  "pen-line": (
    <>
      <path d="M12 20h9" />
      <path d="M16.376 3.622a1 1 0 0 1 3.002 3.002L7.368 18.635a2 2 0 0 1-.855.506l-2.872.838a.5.5 0 0 1-.62-.62l.838-2.872a2 2 0 0 1 .506-.854z" />
    </>
  ),
  heart: <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />,
  globe: (
    <>
      <circle cx="12" cy="12" r="10" />
      <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" />
      <path d="M2 12h20" />
    </>
  ),
  users: (
    <>
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </>
  ),
  share: (
    <>
      <circle cx="18" cy="5" r="3" />
      <circle cx="6" cy="12" r="3" />
      <circle cx="18" cy="19" r="3" />
      <path d="m8.59 13.51 6.83 3.98M15.41 6.51l-6.82 3.98" />
    </>
  ),
  "book-open": (
    <>
      <path d="M12 7v14" />
      <path d="M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z" />
    </>
  ),
  "circle-check": (
    <>
      <circle cx="12" cy="12" r="10" />
      <path d="m9 12 2 2 4-4" />
    </>
  ),
  sparkles: <path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z" />,
  eye: (
    <>
      <path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0" />
      <circle cx="12" cy="12" r="3" />
    </>
  ),
  "eye-off": (
    <>
      <path d="M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49" />
      <path d="M14.084 14.158a3 3 0 0 1-4.242-4.242" />
      <path d="M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143" />
      <path d="m2 2 20 20" />
    </>
  ),
  "thumbs-up": (
    <>
      <path d="M7 10v12" />
      <path d="M15 5.88 14 10h5.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.76a2 2 0 0 0 1.79-1.11L12 2a3.13 3.13 0 0 1 3 3.88Z" />
    </>
  ),
  flask: (
    <>
      <path d="M14 2v6a2 2 0 0 0 .245.96l5.51 10.08A2 2 0 0 1 18 22H6a2 2 0 0 1-1.755-2.96l5.51-10.08A2 2 0 0 0 10 8V2" />
      <path d="M6.453 15h11.094" />
      <path d="M8.5 2h7" />
    </>
  ),
};

export type LucideName = keyof typeof LUCIDE;

export function Lucide({ name, size = 18 }: { name: LucideName; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {LUCIDE[name]}
    </svg>
  );
}
