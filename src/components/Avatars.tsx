// Silky's friends from the sewing box, drawn in the same style as SilkyIcon (64px grid, 3px dark outline,
// round glasses-style eyes, pink cheeks). One per feature band.
import { SilkyIcon } from "./Silky";

const OUTLINE = "#273300";
const INK = "#1b1a16";
const CHEEK = "#ff9e8a";

function Eyes({ y = 35, gap = 15, r = 6.5 }: { y?: number; gap?: number; r?: number }) {
  const l = 32 - gap / 2;
  const rr = 32 + gap / 2;
  return (
    <>
      <circle cx={l} cy={y} r={r} fill="#fff" stroke={INK} strokeWidth="2.5" />
      <circle cx={rr} cy={y} r={r} fill="#fff" stroke={INK} strokeWidth="2.5" />
      <circle cx={l + 1} cy={y + 1} r={r * 0.4} fill={INK} />
      <circle cx={rr + 1} cy={y + 1} r={r * 0.4} fill={INK} />
      <circle cx={l + 1.9} cy={y} r=".9" fill="#fff" />
      <circle cx={rr + 1.9} cy={y} r=".9" fill="#fff" />
    </>
  );
}

function Smile({ y = 46 }: { y?: number }) {
  return <path d={`M28 ${y}c2.4 2.6 5.6 2.6 8 0`} fill="none" stroke={INK} strokeWidth="2.5" strokeLinecap="round" />;
}

function Cheeks({ y = 45, spread = 25 }: { y?: number; spread?: number }) {
  return (
    <>
      <ellipse cx={32 - spread / 2} cy={y} rx="3.2" ry="2.2" fill={CHEEK} opacity=".75" />
      <ellipse cx={32 + spread / 2} cy={y} rx="3.2" ry="2.2" fill={CHEEK} opacity=".75" />
    </>
  );
}

// Bobbin, a cotton spool with a loose thread.
export function Bobbin({ size = 64 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true">
      <path d="M50 42c8 2 10 9 6 13" fill="none" stroke="#2f7a52" strokeWidth="2.5" strokeLinecap="round" />
      <rect x="16" y="15" width="32" height="36" rx="4" fill="#8fdcb0" stroke={OUTLINE} strokeWidth="3" />
      <path d="M17 22l30 6M17 30l30 6M17 38l30 6" stroke="#5fbf8b" strokeWidth="2" />
      <rect x="10" y="8" width="44" height="9" rx="4.5" fill="#e9c48f" stroke={OUTLINE} strokeWidth="3" />
      <rect x="10" y="49" width="44" height="9" rx="4.5" fill="#e9c48f" stroke={OUTLINE} strokeWidth="3" />
      <Eyes y={31} gap={13} r={5.5} />
      <Cheeks y={40} spread={22} />
      <Smile y={40} />
    </svg>
  );
}

// Mo, a silk moth (what Silky grows into).
export function Mo({ size = 64 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true">
      <path d="M27 16c-3-6-8-9-13-8M37 16c3-6 8-9 13-8" fill="none" stroke={OUTLINE} strokeWidth="2.5" strokeLinecap="round" />
      <path d="M19 9.5l-1-3.5M23 11l.5-3.5M45 9.5l1-3.5M41 11l-.5-3.5" stroke={OUTLINE} strokeWidth="2" strokeLinecap="round" />
      <ellipse cx="11" cy="36" rx="10" ry="15" fill="#f6e7c3" stroke={OUTLINE} strokeWidth="3" />
      <ellipse cx="53" cy="36" rx="10" ry="15" fill="#f6e7c3" stroke={OUTLINE} strokeWidth="3" />
      <circle cx="10" cy="33" r="3" fill="#e0b85c" />
      <circle cx="54" cy="33" r="3" fill="#e0b85c" />
      <circle cx="32" cy="37" r="19" fill="#fbe3a6" stroke={OUTLINE} strokeWidth="3" />
      <path d="M22 24c3-2 6-3 10-3s7 1 10 3" fill="none" stroke="#e0b85c" strokeWidth="2.5" strokeLinecap="round" />
      <Eyes y={36} />
      <Cheeks y={46} />
      <Smile y={47} />
    </svg>
  );
}

// Pin, a pincushion with pins for hair.
export function Pin({ size = 64 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true">
      <path d="M22 22l-6-13M32 19V5M42 22l6-13" stroke="#8b877b" strokeWidth="2" strokeLinecap="round" />
      <circle cx="16" cy="8" r="3.5" fill="#ff6b6b" stroke={OUTLINE} strokeWidth="2" />
      <circle cx="32" cy="5" r="3.5" fill="#d8ff3e" stroke={OUTLINE} strokeWidth="2" />
      <circle cx="48" cy="8" r="3.5" fill="#a78bfa" stroke={OUTLINE} strokeWidth="2" />
      <ellipse cx="32" cy="38" rx="25" ry="20" fill="#9cc2f2" stroke={OUTLINE} strokeWidth="3" />
      <path d="M32 18.5v39M16 23c4 10 4 20 0 30M48 23c-4 10-4 20 0 30" fill="none" stroke="#6f9bd6" strokeWidth="2" />
      <Eyes y={36} />
      <Cheeks y={46} spread={28} />
      <Smile y={47} />
    </svg>
  );
}

export const AVATARS = {
  silky: (size: number) => <SilkyIcon plain size={size} />,
  bobbin: (size: number) => <Bobbin size={size} />,
  mo: (size: number) => <Mo size={size} />,
  pin: (size: number) => <Pin size={size} />,
};
