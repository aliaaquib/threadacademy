"use client";
import { useState } from "react";
import { C, Facts, Pick, Slider, Stepper } from "./kit";

// Simulators for Computer Science topics 1 and 2: how data is stored, checked, sent and locked.

export const size = (bits: number) => {
  const units = ["bytes", "KiB", "MiB", "GiB", "TiB"];
  if (bits < 8) return `${bits} bits`;
  let n = bits / 8;
  let u = 0;
  while (n >= 1024 && u < units.length - 1) (n /= 1024), u++;
  return `${(+n.toFixed(2)).toLocaleString("en-GB")} ${units[u]}`;
};

const wave = (t: number) => 0.5 + 0.32 * Math.sin(t * Math.PI * 3) + 0.14 * Math.sin(t * Math.PI * 8 + 1);

export function Sampling() {
  const [rate, setRate] = useState(12);
  const [bits, setBits] = useState(3);
  const top = 2 ** bits - 1;
  const x = (t: number) => 20 + t * 560;
  const y = (v: number) => 180 - v * 160;
  const kept = Array.from({ length: rate }, (_, i) => Math.round(wave(i / rate) * top));
  return (
    <>
      <Slider label="Sample rate" value={rate} min={4} max={60} show={`${rate} samples a second`} onChange={setRate} />
      <Slider label="Sample resolution" value={bits} min={1} max={8} show={`${bits} bit${bits > 1 ? "s" : ""}: ${2 ** bits} levels`} onChange={setBits} />
      <svg className="sim-svg" viewBox="0 0 600 200" role="img" aria-label={`A sound wave in blue, and the copy stored with ${rate} samples of ${bits} bits in orange`}>
        <path d={`M${Array.from({ length: 141 }, (_, i) => `${x(i / 140)},${y(wave(i / 140))}`).join(" L")}`} fill="none" stroke={C.blue} strokeWidth="3" />
        <path d={`M${kept.flatMap((v, i) => [`${x(i / rate)},${y(v / top)}`, `${x((i + 1) / rate)},${y(v / top)}`]).join(" L")}`} fill="none" stroke={C.orange} strokeWidth="2.5" />
      </svg>
      <p className="sim-key">Blue: the real sound. Orange: what the computer stores.</p>
      <Facts
        rows={[
          ["First 4 samples in binary", <code key="b">{kept.slice(0, 4).map((v) => v.toString(2).padStart(bits, "0")).join(" ")}</code>],
          ["Size of 1 second", `${rate} × ${bits} = ${rate * bits} bits`],
        ]}
      />
    </>
  );
}

// A sunset over a hill, for any point of the picture (0 to 1), as a brightness from 0 to 1.
const scene = (x: number, y: number) => {
  if (Math.hypot(x - 0.68, y - 0.32) < 0.17) return 1;
  if (y > 0.62 + 0.14 * Math.sin(x * 5)) return 0.12 + 0.2 * (1 - y);
  return 0.35 + 0.5 * y;
};

export function Pixels() {
  const [side, setSide] = useState(8);
  const [bits, setBits] = useState(1);
  const top = 2 ** bits - 1;
  const w = 240 / side;
  return (
    <>
      <Pick label="Resolution" value={side} options={[8, 16, 32, 48].map((value) => ({ value, text: `${value} × ${value}` }))} onChange={setSide} />
      <Pick label="Colour depth" value={bits} options={[1, 2, 3, 4, 8].map((value) => ({ value, text: `${value} bit${value > 1 ? "s" : ""}` }))} onChange={setBits} />
      <svg className="sim-svg" viewBox="0 0 600 260" role="img" aria-label={`A picture of the sun over a hill, drawn with ${side} by ${side} pixels and ${2 ** bits} shades`}>
        {Array.from({ length: side * side }, (_, i) => {
          const v = Math.round((Math.round(scene(((i % side) + 0.5) / side, (Math.floor(i / side) + 0.5) / side) * top) / top) * 255);
          return <rect key={i} x={180 + (i % side) * w} y={10 + Math.floor(i / side) * w} width={w + 0.3} height={w + 0.3} fill={`rgb(${v},${v},${v})`} />;
        })}
      </svg>
      <Facts
        rows={[
          ["Shades each pixel can be", `2${"⁰¹²³⁴⁵⁶⁷⁸"[bits]} = ${2 ** bits}`],
          ["File size", <b key="s">{side} × {side} × {bits} = {(side * side * bits).toLocaleString("en-GB")} bits ({size(side * side * bits)})</b>],
        ]}
      />
    </>
  );
}

const SIDES = [256, 512, 1024, 2048, 4096].map((value) => ({ value, text: String(value) }));

export function FileSize() {
  const [kind, setKind] = useState<"image" | "sound">("image");
  const [w, setW] = useState(2048);
  const [h, setH] = useState(1024);
  const [depth, setDepth] = useState(16);
  const [rate, setRate] = useState(32768);
  const [res, setRes] = useState(16);
  const [secs, setSecs] = useState(128);
  const parts = kind === "image" ? [w, h, depth] : [rate, res, secs];
  const bits = parts[0] * parts[1] * parts[2];
  const n = (v: number) => (+v.toFixed(3)).toLocaleString("en-GB");
  return (
    <>
      <Pick label="File" value={kind} options={[{ value: "image", text: "Image" }, { value: "sound", text: "Sound" }]} onChange={setKind} />
      {kind === "image" ? (
        <>
          <Pick label="Width in pixels" value={w} options={SIDES} onChange={setW} />
          <Pick label="Height in pixels" value={h} options={SIDES} onChange={setH} />
          <Pick label="Colour depth in bits" value={depth} options={[1, 8, 16, 24].map((value) => ({ value, text: String(value) }))} onChange={setDepth} />
        </>
      ) : (
        <>
          <Pick label="Sample rate in Hz" value={rate} options={[8192, 16384, 32768, 44100].map((value) => ({ value, text: value.toLocaleString("en-GB") }))} onChange={setRate} />
          <Pick label="Sample resolution in bits" value={res} options={[8, 16, 24].map((value) => ({ value, text: String(value) }))} onChange={setRes} />
          <Pick label="Length in seconds" value={secs} options={[16, 32, 64, 128, 256].map((value) => ({ value, text: String(value) }))} onChange={setSecs} />
        </>
      )}
      <Facts
        rows={[
          ["Bits", `${parts.map((p) => p.toLocaleString("en-GB")).join(" × ")} = ${n(bits)}`],
          ["Bytes", `÷ 8 = ${n(bits / 8)}`],
          ["KiB", `÷ 1024 = ${n(bits / 8 / 1024)}`],
          ["MiB", <b key="m">÷ 1024 = {n(bits / 8 / 1024 / 1024)}</b>],
        ]}
      />
    </>
  );
}

export function runs(row: string) {
  return [...row.matchAll(/(.)\1*/g)].map(([r, v]) => `${r.length}${v}`);
}
const INKS = { W: "#fff", B: C.ink, G: "#7cb342" };
type Ink = keyof typeof INKS;
const NAMES = { W: "White", B: "Black", G: "Green" };

export function Rle() {
  const [row, setRow] = useState("WWWWWWBBBWWWGGGG");
  const [ink, setInk] = useState<Ink>("B");
  const code = runs(row);
  // Counts here never pass 16, so one byte holds each count.
  const after = code.length * 2;
  return (
    <>
      <Pick label="Paint with" value={ink} options={(Object.keys(INKS) as Ink[]).map((value) => ({ value, text: NAMES[value] }))} onChange={setInk} />
      <div className="sim-cells" style={{ gridTemplateColumns: "repeat(8, 1fr)" }} role="group" aria-label="The row of 16 pixels">
        {[...row].map((v, i) => (
          <button key={i} type="button" aria-label={`Pixel ${i + 1}, ${NAMES[v as Ink]}`} style={{ background: INKS[v as Ink], color: v === "W" ? C.ink : "#fff" }} onClick={() => setRow(row.slice(0, i) + ink + row.slice(i + 1))}>
            {v}
          </button>
        ))}
      </div>
      <p className="sim-key">The second line of squares carries straight on from the first.</p>
      <Facts
        rows={[
          ["RLE stores", <code key="c">{code.join(" ")}</code>],
          ["Before", "16 pixels = 16 bytes"],
          ["After", `${code.length} pairs × 2 = ${after} bytes`],
          ["Result", <b key="r" className={after < 16 ? "sim-ok" : "sim-no"}>{after < 16 ? `Smaller by ${16 - after} bytes` : after === 16 ? "No smaller" : `Bigger by ${after - 16} bytes`}</b>],
        ]}
      />
    </>
  );
}

const PLACE: Record<string, [number, number]> = { S: [50, 130], A: [180, 50], B: [180, 210], D: [300, 130], E: [420, 50], F: [420, 210], R: [550, 130] };
const LINKS = ["SA", "SB", "AD", "BD", "AE", "BF", "DE", "DF", "ER", "FR"];
const COLOURS = [C.blue, C.orange, C.green, C.red];

// Every way from the sender to the receiver that uses only working links and never visits a router twice.
export function routes(off: string[]) {
  const out: string[] = [];
  const go = (path: string) => {
    const at = path[path.length - 1];
    if (at === "R") return void out.push(path);
    for (const l of LINKS) {
      if (off.includes(l) || !l.includes(at)) continue;
      const next = l[0] === at ? l[1] : l[0];
      if (!path.includes(next)) go(path + next);
    }
  };
  go("S");
  return out.sort((a, b) => a.length - b.length);
}

export function Packets() {
  const [off, setOff] = useState<string[]>([]);
  const [sent, setSent] = useState<{ route: string; time: number }[] | null>(null);
  const send = () => {
    const ways = routes(off).slice(0, 4);
    // Longer routes take longer, and a busy router adds a random wait.
    setSent(ways.length ? COLOURS.map((_, i) => { const route = ways[i % ways.length]; return { route, time: route.length + Math.random() * 3 }; }) : []);
  };
  const order = (sent ?? []).map((p, i) => ({ ...p, n: i + 1 })).sort((a, b) => a.time - b.time).map((p) => p.n);
  return (
    <>
      <div className="sim-pick" role="group" aria-label="Links between routers">
        <span>Links (press one to break or mend it)</span>
        <div>
          {["AD", "BD", "AE", "BF", "ER", "FR"].map((l) => (
            <button key={l} type="button" aria-pressed={!off.includes(l)} onClick={() => { setOff(off.includes(l) ? off.filter((x) => x !== l) : [...off, l]); setSent(null); }}>
              {l.replace("R", "–Receiver").replace(/^([A-F])([A-F])$/, "$1–$2")}{off.includes(l) && " broken"}
            </button>
          ))}
        </div>
      </div>
      <svg className="sim-svg" viewBox="0 0 600 260" role="img" aria-label={sent ? `Routes used: ${sent.map((p, i) => `packet ${i + 1} by ${p.route.slice(1, -1).split("").join(", ")}`).join("; ")}` : "A sender and a receiver joined by five routers"}>
        {LINKS.map((l) => (
          <line key={l} x1={PLACE[l[0]][0]} y1={PLACE[l[0]][1]} x2={PLACE[l[1]][0]} y2={PLACE[l[1]][1]} stroke={off.includes(l) ? C.red : "#b9b4a6"} strokeWidth="3" strokeDasharray={off.includes(l) ? "4 8" : undefined} />
        ))}
        {sent?.map((p, i) => (
          <polyline key={i} points={[...p.route].map((k) => `${PLACE[k][0]},${PLACE[k][1] + (i - 1.5) * 6}`).join(" ")} fill="none" stroke={COLOURS[i]} strokeWidth="4" />
        ))}
        {Object.entries(PLACE).map(([k, [x, y]]) => (
          <g key={k}>
            <circle cx={x} cy={y} r="24" fill={k === "S" || k === "R" ? C.lime : "#fff"} stroke={C.ink} strokeWidth="2.5" />
            <text x={x} y={y + 8} textAnchor="middle" fontSize="23" fontWeight="800" fill={C.ink}>{k}</text>
          </g>
        ))}
      </svg>
      <p className="sim-key">S is the sender and R is the receiver. A, B, D, E and F are routers.</p>
      <button type="button" className="btn btn-lime" onClick={send}>Send 4 packets</button>
      {sent && (
        <Facts
          rows={
            sent.length
              ? [
                  ...sent.map((p, i): [string, React.ReactNode] => [`Packet ${i + 1}`, <span key={i} style={{ color: COLOURS[i], fontWeight: 700 }}>{[...p.route].join(" → ")}</span>]),
                  ["Order they arrive", order.join(", ")],
                  ["After reordering", <b key="o">1, 2, 3, 4</b>],
                ]
              : [["Result", <b key="n" className="sim-no">No route is left, so nothing can arrive</b>]]
          }
        />
      )}
    </>
  );
}

const DATA = ["1011000", "0110101", "1100110", "0001111"];
// Four bytes, each with a parity bit in front, then a parity byte. Even parity.
export function parityBlock(data: string[]) {
  const rows = data.map((d) => [[...d].filter((b) => b === "1").length % 2, ...[...d].map(Number)]);
  return [...rows, rows[0].map((_, c) => rows.reduce((a, r) => a + r[c], 0) % 2)];
}
const GOOD = parityBlock(DATA);

export function Parity() {
  const [flips, setFlips] = useState<string[]>([]);
  const at = (r: number, c: number) => GOOD[r][c] ^ +flips.includes(`${r}-${c}`);
  const badRows = GOOD.map((r, i) => r.reduce((a, _, c) => a + at(i, c), 0) % 2);
  const badCols = GOOD[0].map((_, c) => GOOD.reduce((a, _r, r) => a + at(r, c), 0) % 2);
  const rows = badRows.flatMap((b, i) => (b ? [i + 1] : []));
  const cols = badCols.flatMap((b, i) => (b ? [i + 1] : []));
  const said =
    rows.length === 1 && cols.length === 1
      ? `It points to row ${rows[0]}, column ${cols[0]}. ${flips.length === 1 ? "That is the damaged bit, so it can be corrected." : "But more than one bit is wrong, so this is misleading."}`
      : rows.length || cols.length
        ? "There is an error, but the check can't say exactly which bits are wrong."
        : flips.length
          ? "Every count is even, so these errors are missed!"
          : "Every row and column has an even number of 1s. No error found.";
  return (
    <>
      <div className="sim-cells is-tight" style={{ gridTemplateColumns: "repeat(8, 1fr) 1.4fr" }} role="group" aria-label="Parity block, even parity">
        {GOOD.map((r, i) => [
          ...r.map((_, c) => (
            <button key={`${i}-${c}`} type="button" aria-pressed={flips.includes(`${i}-${c}`)} aria-label={`Row ${i + 1}, column ${c + 1}: ${at(i, c)}`} className={badRows[i] && badCols[c] ? "is-hit" : badRows[i] || badCols[c] ? "is-bad" : c === 0 || i === 4 ? "is-extra" : undefined} onClick={() => setFlips(flips.includes(`${i}-${c}`) ? flips.filter((x) => x !== `${i}-${c}`) : [...flips, `${i}-${c}`])}>
              {at(i, c)}
            </button>
          )),
          <span key={i} className={badRows[i] ? "sim-no" : "sim-ok"}>{badRows[i] ? "odd ✗" : "even ✓"}</span>,
        ])}
        {badCols.map((b, c) => <span key={c} className={b ? "sim-no" : "sim-ok"}>{b ? "✗" : "✓"}</span>)}
      </div>
      <p className="sim-key">The first column holds the parity bits, and the bottom row is the parity byte.</p>
      <Facts rows={[["Bits you damaged", String(flips.length)], ["What the check says", <b key="s">{said}</b>]]} />
      <button type="button" className="btn" onClick={() => setFlips([])}>Mend all the bits</button>
    </>
  );
}

export const shift = (s: string, by: number) => s.toUpperCase().replace(/[A-Z]/g, (c) => String.fromCharCode(((c.charCodeAt(0) - 65 + by + 26) % 26) + 65));

export function Cipher() {
  const [plain, setPlain] = useState("MEET AT NOON");
  const [key, setKey] = useState(3);
  const [guess, setGuess] = useState(1);
  const locked = shift(plain, key);
  return (
    <>
      <label className="sim-field">
        Your message
        <input type="text" maxLength={24} value={plain} onChange={(e) => setPlain(e.target.value.toUpperCase())} />
      </label>
      <Stepper label="Key used to encrypt" value={key} min={1} max={25} onChange={setKey} />
      <Stepper label="Key used to decrypt" value={guess} min={1} max={25} onChange={setGuess} />
      <Facts
        rows={[
          ["Plaintext", <code key="p">{plain || "(empty)"}</code>],
          ["Ciphertext that is sent", <code key="c">{locked || "(empty)"}</code>],
          ["What the receiver reads", <code key="r">{shift(locked, -guess) || "(empty)"}</code>],
          ["Result", <b key="k" className={guess === key ? "sim-ok" : "sim-no"}>{guess === key ? "Same key, so the message is readable" : "Wrong key, so it makes no sense"}</b>],
        ]}
      />
    </>
  );
}
