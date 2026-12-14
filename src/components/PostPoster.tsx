import { Children, isValidElement } from "react";
import { Caveat, Inter } from "next/font/google";
import type { Post } from "@/lib/posts";

// Draws a blog post's poster from the post itself, so a new post gets one with no extra work:
// the title with one red key phrase on the left, and a drawing of something in the post on the right (see pickArt).
const inter = Inter({ subsets: ["latin"], weight: ["700", "800"], preload: false });
const hand = Caveat({ subsets: ["latin"], weight: "700", preload: false });

const INK = "#111";
const RED = "#c9302c";
const PAPER = "#f6f5f2";

/* ---------- reading the post ---------- */

type Found = { headings: string[]; tables: { head: string[]; rows: string[][] }[]; code: string[] };

function text(node: React.ReactNode): string {
  if (typeof node === "string" || typeof node === "number") return String(node);
  return Children.toArray(node)
    .map((c) => (isValidElement<{ children?: React.ReactNode }>(c) ? text(c.props.children) : String(c)))
    .join("");
}

function find(node: React.ReactNode, tag: string): React.ReactElement<{ children?: React.ReactNode }>[] {
  return Children.toArray(node).flatMap((c) => {
    if (!isValidElement<{ children?: React.ReactNode }>(c)) return [];
    return c.type === tag ? [c] : find(c.props.children, tag);
  });
}

function read(body: React.ReactNode): Found {
  const cells = (row: React.ReactElement<{ children?: React.ReactNode }>) => Children.toArray(row.props.children).map((c) => (isValidElement<{ children?: React.ReactNode }>(c) ? text(c.props.children).trim() : ""));
  return {
    headings: find(body, "h2").map((h) => text(h.props.children)),
    code: find(body, "pre").map((p) => text(p.props.children)),
    tables: find(body, "table").map((t) => {
      const [head = [], ...rows] = find(t.props.children, "tr").map(cells);
      return { head, rows };
    }),
  };
}

/* ---------- fitting text ---------- */

// Rough letter widths for Inter ExtraBold, a little generous so lines never run over.
const width = (s: string, size: number) => [...s].reduce((w, c) => w + (/[iljtfrI.,:;'’!()|\s]/.test(c) ? 0.36 : /[mwMW]/.test(c) ? 0.93 : /[A-Z]/.test(c) ? 0.72 : 0.61), 0) * size;

function wrap(s: string, size: number, max: number) {
  const lines: string[] = [];
  for (const word of s.split(/\s+/).filter(Boolean)) {
    const last = lines.at(-1);
    if (last !== undefined && width(`${last} ${word}`, size) <= max) lines[lines.length - 1] = `${last} ${word}`;
    else lines.push(word);
  }
  return lines;
}

/** Shortens to whole words, and never ends on a joining word like "by". */
function clip(s: string, size: number, max: number) {
  if (width(s, size) <= max) return s;
  const words = s.split(" ");
  while (words.length > 1 && width(`${words.join(" ")}…`, size) > max) words.pop();
  while (words.length > 1 && words.at(-1)!.length < 4) words.pop();
  return `${words.join(" ")}…`;
}

const SMALL_WORDS = /^(what|when|where|which|with|without|your|about|from|that|this|does|should|students|learn|make|into|than|actually|really|every|using)$/i;

/** The title in three parts; the middle one is red. Uses the post's `key`, or else the longest word that matters. */
function splitTitle({ title, key }: Post) {
  const words = title.split(/\s+/);
  const main = key && title.includes(key) ? key : [...words].sort((a, b) => +SMALL_WORDS.test(a) - +SMALL_WORDS.test(b) || b.length - a.length)[0];
  const at = title.indexOf(main);
  // Keep a closing ? or : with the red words, not alone on the next line.
  const tail = title.slice(at + main.length).match(/^\S*/)![0];
  return [title.slice(0, at).trim(), main + tail, title.slice(at + main.length + tail.length).trim()];
}

function Title({ post }: { post: Post }) {
  const MAX = 336;
  const [before, main, after] = splitTitle(post);
  let size = 84;
  while (size > 34 && (wrap(main, size, MAX).length > 3 || wrap(main, size, MAX).some((l) => width(l, size) > MAX) || wrap(main, size, MAX).length * size > 190)) size -= 2;
  const small = before.length + after.length > 48 ? 25 : 30;
  const lines = [
    ...wrap(before, small, MAX).map((t) => ({ t, size: small, fill: INK })),
    ...wrap(main, size, MAX).map((t) => ({ t, size, fill: RED })),
    ...wrap(after, small, MAX).map((t) => ({ t, size: small, fill: INK })),
  ];
  let y = 218 - lines.reduce((h, l) => h + l.size * 1.1, 0) / 2;
  return lines.map((l, i) => {
    y += l.size * 1.1;
    return (
      <text key={i} x="44" y={y - l.size * 0.22} fontSize={l.size} fontWeight="800" letterSpacing={-0.035 * l.size} fill={l.fill}>
        {l.t}
      </text>
    );
  });
}

/* ---------- drawings ---------- */

const DOTS = { fill: "none", stroke: INK, strokeWidth: 2, strokeDasharray: "1 6", strokeLinecap: "round" } as const;
const Label = ({ x, y, anchor = "start", fill = INK, children }: { x: number; y: number; anchor?: "start" | "middle" | "end"; fill?: string; children: string }) => (
  <text x={x} y={y} fontSize="13" fontWeight="800" letterSpacing=".6" textAnchor={anchor} fill={fill}>
    {children.toUpperCase()}
  </text>
);

// A small table with the last answer in red.
function TableArt({ head, rows }: Found["tables"][number]) {
  const W = 316, X = 440, rh = Math.min(50, 290 / (rows.length + 1));
  const cw = W / head.length, Y = 205 - (rh * (rows.length + 1)) / 2;
  let red = [-1, -1];
  rows.forEach((r, y) => r.forEach((v, x) => v && x === head.length - 1 && (red = [x, y])));
  const bottom = Y + rh * (rows.length + 1);
  return (
    <>
      <rect x={X} y={Y} width={W} height={bottom - Y} rx="12" fill="#fff" />
      <path d={`M${X} ${Y + rh}V${Y + 12}a12 12 0 0 1 12 -12H${X + W - 12}a12 12 0 0 1 12 12V${Y + rh}Z`} fill={INK} />
      {red[0] >= 0 && (
        <>
          <path {...DOTS} stroke={RED} d={`M${X + (red[0] + 0.5) * cw} ${Y + (red[1] + 2) * rh}V${bottom + 26}`} />
          <Label x={X + (red[0] + 0.5) * cw} y={bottom + 48} anchor="middle" fill={RED}>the answer</Label>
        </>
      )}
      {rows.slice(1).map((_, i) => <path key={i} d={`M${X} ${Y + rh * (i + 2)}h${W}`} stroke={INK} strokeOpacity=".16" strokeWidth="2" />)}
      {head.slice(1).map((_, i) => <path key={i} d={`M${X + cw * (i + 1)} ${Y + rh}V${bottom}`} stroke={INK} strokeOpacity=".16" strokeWidth="2" />)}
      {red[0] >= 0 && <rect x={X + red[0] * cw + 5} y={Y + (red[1] + 1) * rh + 5} width={cw - 10} height={rh - 10} rx="8" fill={RED} />}
      <rect x={X} y={Y} width={W} height={bottom - Y} rx="12" fill="none" stroke={INK} strokeWidth="5" />
      {[head, ...rows].map((r, y) =>
        r.map((v, x) => (
          <text key={`${x}-${y}`} x={X + (x + 0.5) * cw} y={Y + (y + 0.5) * rh + 6} fontSize={y ? 20 : Math.min(16, (cw - 12) / Math.max(1, width(v, 1)))} fontWeight="800" textAnchor="middle" fill={!y || (x === red[0] && y - 1 === red[1]) ? "#fff" : INK}>
            {v}
          </text>
        )),
      )}
    </>
  );
}

// "Week 1: find your gaps" headings, as a run of labelled pills.
function StepsArt({ steps }: { steps: string[][] }) {
  const gap = Math.min(82, 320 / steps.length), top = 225 - (gap * (steps.length - 1)) / 2;
  return steps.map(([name, what], i) => {
    const y = top + i * gap, last = i === steps.length - 1;
    return (
      <g key={name}>
        {!last && <path {...DOTS} d={`M${642} ${y + 24}V${y + gap - 24}`} />}
        <Label x={428} y={y + 5} fill={last ? RED : INK}>{name}</Label>
        <path {...DOTS} stroke={last ? RED : INK} d={`M${428 + width(name.toUpperCase(), 14) + 8} ${y}H516`} />
        <rect x="522" y={y - 22} width="242" height="44" rx="22" fill={last ? RED : INK} />
        <text x="643" y={y + 6} fontSize="17" fontWeight="700" textAnchor="middle" fill="#fff">{clip(what, 17, 236)}</text>
      </g>
    );
  });
}

// Stage 7, 8, 9: blocks that rise.
function LevelsArt({ names }: { names: string[] }) {
  const gap = 14, w = (330 - gap * (names.length - 1)) / names.length;
  const h = (i: number) => 110 + (i * 170) / (names.length - 1);
  const mid = (i: number) => 434 + i * (w + gap) + w / 2;
  const end = names.length - 1;
  return (
    <>
      <path {...DOTS} d={`M${mid(0)} ${372 - h(0) - 18}Q${mid(0) + 20} ${372 - h(end) - 22} ${mid(end) - 18} ${372 - h(end) - 26}`} />
      <path d={`M${mid(end) - 26} ${372 - h(end) - 34}l12 8l-12 8`} fill="none" stroke={INK} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      {names.map((n, i) => {
        const [, word, num] = n.match(/^(.*?)\s*(\d+)$/)!;
        return (
          <g key={n}>
            <rect x={mid(i) - w / 2} y={372 - h(i)} width={w} height={h(i)} rx="12" fill={i === end ? RED : INK} />
            <text x={mid(i)} y={372 - h(i) + 66} fontSize={Math.min(60, w * 0.6)} fontWeight="800" textAnchor="middle" fill="#fff">{num}</text>
            <Label x={mid(i)} y={398} anchor="middle" fill={i === end ? RED : INK}>{word}</Label>
          </g>
        );
      })}
    </>
  );
}

// The first lines of the post's program.
function CodeArt({ code }: { code: string }) {
  const lines = code.split("\n").filter((l) => l.trim()).slice(0, 9);
  const size = Math.min(19, 270 / (Math.max(...lines.map((l) => l.length)) * 0.6));
  const step = Math.min(31, 250 / lines.length), h = step * lines.length + 66, y = 225 - h / 2;
  const long = lines.reduce((m, l, i) => (l.trim().length > lines[m].trim().length ? i : m), 0);
  return (
    <>
      <rect x="436" y={y} width="324" height={h} rx="16" fill={INK} />
      {[0, 1, 2].map((i) => <circle key={i} cx={460 + i * 18} cy={y + 24} r="5.5" fill={i ? "#555" : RED} />)}
      <rect x="446" y={y + 46 + long * step} width="304" height={step} rx="6" fill={RED} />
      {lines.map((l, i) => (
        <text key={i} x="460" y={y + 46 + i * step + step * 0.68} fontSize={size} fontWeight="700" fontFamily="ui-monospace, Menlo, Consolas, monospace" fill="#fff" xmlSpace="preserve">{l}</text>
      ))}
    </>
  );
}

// Anything else: a notebook with the post's first headings, or its summary if it has none.
function NotebookArt({ headings, summary }: { headings: string[]; summary: string }) {
  const notes = headings.length ? headings.slice(0, 4).map((h, i) => `${i + 1}. ${clip(h, 16.5, 182)}`) : wrap(summary, 16.5, 200).slice(0, 4);
  return (
    <g transform="rotate(-5 600 225)">
      <rect x="470" y="62" width="264" height="326" rx="16" fill={INK} />
      <rect x="494" y="78" width="226" height="294" rx="6" fill="#fff" />
      {Array.from({ length: 9 }, (_, i) => <path key={i} d={`M460 ${86 + i * 34}h28`} stroke={INK} strokeWidth="9" strokeLinecap="round" />)}
      {Array.from({ length: 9 }, (_, i) => <path key={i} d={`M461 ${86 + i * 34}h26`} stroke="#fff" strokeWidth="4" strokeLinecap="round" />)}
      {Array.from({ length: 5 }, (_, i) => <path key={i} d={`M508 ${140 + i * 50}h198`} stroke={INK} strokeOpacity=".14" strokeWidth="2" />)}
      <g className={hand.className} fontWeight="700">
        <text x="510" y="130" fontSize="30" fill={INK}>notes</text>
        {notes.map((n, i) => (
          <text key={n} x="510" y={181 + i * 50} fontSize="24" fill={i === notes.length - 1 ? RED : INK}>{n}</text>
        ))}
      </g>
      <path d="M742 92c3 14 6 17 20 20c-14 3 -17 6 -20 20c-3 -14 -6 -17 -20 -20c14 -3 17 -6 20 -20Z" fill={RED} />
    </g>
  );
}

function pickArt({ body, summary }: Post) {
  const { headings, tables, code } = read(body);
  const short = tables.find((t) => t.head.length <= 5 && t.rows.length <= 6 && [t.head, ...t.rows].flat().every((c) => c.length <= 10));
  if (short) return <TableArt {...short} />;
  const steps = headings.flatMap((h) => { const m = h.match(/^(\w+ \d+)[:.]\s*(.+)$/); return m ? [[m[1], m[2]]] : []; });
  if (steps.length >= 3) return <StepsArt steps={steps.slice(0, 5)} />;
  if (code[0]) return <CodeArt code={code[0]} />;
  const levels = tables.map((t) => t.rows.map((r) => r[0])).find((r) => r.length >= 3 && r.length <= 5 && r.every((n) => /^\D{0,8}\d{1,2}$/.test(n)));
  if (levels) return <LevelsArt names={levels} />;
  return <NotebookArt headings={headings} summary={summary} />;
}

const GRID = [...Array.from({ length: 19 }, (_, i) => `M${(i + 1) * 40} 0V450`), ...Array.from({ length: 11 }, (_, i) => `M0 ${(i + 1) * 40}H800`)].join("");
const PLUSES = [[404, 60], [60, 46], [300, 70], [786, 46], [408, 400], [250, 396], [784, 412]].map(([x, y]) => `M${x - 5} ${y}h10M${x} ${y - 5}v10`).join("");

export default function PostPoster({ post }: { post: Post }) {
  return (
    <svg className={`post-poster ${inter.className}`} viewBox="0 0 800 450" aria-hidden="true">
      <rect width="800" height="450" fill={PAPER} />
      <path d={GRID} stroke={INK} strokeOpacity=".035" />
      <path d={PLUSES} stroke={INK} strokeOpacity=".35" strokeWidth="1.5" />
      <Title post={post} />
      {pickArt(post)}
      <text x="44" y="418" fontSize="14" fontWeight="700" fill={INK}>threadacademy.org</text>
      <path d="M44 427q62 -5 132 -2" fill="none" stroke={RED} strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}
