// Silky the silkworm, Thread Academy's mascot. Colours are fixed brand colours, not theme tokens.
const LIME = "#d8ff3e";
const LIME_2 = "#c6ec2e";
const OUTLINE = "#273300";
const INK = "#1b1a16";
const CHEEK = "#ff9e8a";

// Head-only mark. On a dark rounded square by default (footer, app icon); `plain` drops the square
// and outlines the head so it reads on the cream header.
export function SilkyIcon({ size = 34, plain = false }: { size?: number; plain?: boolean }) {
  const line = plain ? OUTLINE : LIME;
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true">
      {!plain && <rect width="64" height="64" rx="16" fill={INK} />}
      <path d="M23 19c-2-6-6-8-10-7M41 19c2-6 6-8 10-7" fill="none" stroke={line} strokeWidth="3" strokeLinecap="round" />
      <circle cx="12.5" cy="12" r="3" fill={line} />
      <circle cx="51.5" cy="12" r="3" fill={line} />
      <circle cx="32" cy="37" r="20" fill={LIME} stroke={plain ? OUTLINE : "none"} strokeWidth="3" />
      <circle cx="24.5" cy="35" r="6.5" fill="#fff" stroke={INK} strokeWidth="2.5" />
      <circle cx="39.5" cy="35" r="6.5" fill="#fff" stroke={INK} strokeWidth="2.5" />
      <path d="M31 35h2" stroke={INK} strokeWidth="2.5" />
      <circle cx="25.5" cy="36" r="2.6" fill={INK} />
      <circle cx="40.5" cy="36" r="2.6" fill={INK} />
      <circle cx="26.4" cy="35" r=".9" fill="#fff" />
      <circle cx="41.4" cy="35" r=".9" fill="#fff" />
      <ellipse cx="19.5" cy="45" rx="3.2" ry="2.2" fill={CHEEK} opacity=".75" />
      <ellipse cx="44.5" cy="45" rx="3.2" ry="2.2" fill={CHEEK} opacity=".75" />
      <path d="M28 46c2.4 2.6 5.6 2.6 8 0" fill="none" stroke={INK} strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
}

// Full-body Silky reading a book, for larger moments (hero, empty states, 404).
export function Silky({ width = 200 }: { width?: number }) {
  return (
    <svg width={width} viewBox="0 0 200 170" role="img" aria-label="Silky the silkworm reading a book">
      <path d="M8 150c14-10 22 6 34-4s18 4 26-2" fill="none" stroke="#5a7a00" strokeWidth="3" strokeLinecap="round" />
      <g stroke={OUTLINE} strokeWidth="3">
        <circle cx="52" cy="128" r="17" fill={LIME_2} />
        <circle cx="80" cy="122" r="21" fill={LIME} />
        <circle cx="110" cy="114" r="24" fill={LIME_2} />
        <path d="M50 145v6M78 143v6M106 138v7" strokeLinecap="round" />
        <circle cx="140" cy="78" r="38" fill={LIME} />
        <path d="M122 44c-4-14-14-18-20-16M154 42c4-14 14-18 20-15" fill="none" strokeLinecap="round" />
      </g>
      <circle cx="101" cy="28" r="6" fill={OUTLINE} />
      <circle cx="175" cy="27" r="6" fill={OUTLINE} />
      <circle cx="126" cy="76" r="11" fill="#fff" stroke={INK} strokeWidth="3" />
      <circle cx="156" cy="76" r="11" fill="#fff" stroke={INK} strokeWidth="3" />
      <path d="M137 76h8" stroke={INK} strokeWidth="3" />
      <circle cx="128" cy="78" r="4.5" fill={INK} />
      <circle cx="158" cy="78" r="4.5" fill={INK} />
      <circle cx="129.5" cy="76.5" r="1.5" fill="#fff" />
      <circle cx="159.5" cy="76.5" r="1.5" fill="#fff" />
      <ellipse cx="118" cy="94" rx="6" ry="4" fill={CHEEK} opacity=".7" />
      <ellipse cx="164" cy="94" rx="6" ry="4" fill={CHEEK} opacity=".7" />
      <path d="M134 96c4 5 10 5 14 0" fill="none" stroke={INK} strokeWidth="3" strokeLinecap="round" />
      <path d="M118 124l22-8 22 8v20l-22-7-22 7z" fill="#fff" stroke={INK} strokeWidth="3" strokeLinejoin="round" />
      <path d="M140 116v21" stroke={INK} strokeWidth="2.5" />
    </svg>
  );
}
