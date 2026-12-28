"use client";
import { useState } from "react";
import { C, Facts, Pick, Stepper, sub } from "./kit";

const ELEMENTS = "H Hydrogen,He Helium,Li Lithium,Be Beryllium,B Boron,C Carbon,N Nitrogen,O Oxygen,F Fluorine,Ne Neon,Na Sodium,Mg Magnesium,Al Aluminium,Si Silicon,P Phosphorus,S Sulfur,Cl Chlorine,Ar Argon,K Potassium,Ca Calcium".split(",").map((x) => x.split(" "));
const SUP: Record<string, string> = Object.fromEntries([..."0123456789"].map((d, i) => [d, "⁰¹²³⁴⁵⁶⁷⁸⁹"[i]]));
const sup = (s: string | number) => [...String(s)].map((d) => SUP[d]).join("");
export const shells = (e: number) => [2, 8, 8, 2].map((max) => { const n = Math.min(max, e); e -= n; return n; }).filter(Boolean);
const charge = (q: number) => (q ? `${Math.abs(q) > 1 ? sup(Math.abs(q)) : ""}${q > 0 ? "⁺" : "⁻"}` : "");

export function Atom() {
  const [p, setP] = useState(6);
  const [n, setN] = useState(6);
  const [e, setE] = useState(6);
  const [symbol, name] = ELEMENTS[p - 1];
  const config = shells(e);
  const q = p - e;
  return (
    <>
      <Stepper label="Protons (+)" value={p} min={1} max={20} onChange={setP} />
      <Stepper label="Neutrons" value={n} max={24} onChange={setN} />
      <Stepper label="Electrons (−)" value={e} max={20} onChange={setE} />
      <svg className="sim-svg" viewBox="0 0 600 300" role="img" aria-label={`${name}: ${p} protons, ${n} neutrons and electrons arranged ${config.join(", ") || "none"}`}>
        {config.map((count, s) => {
          const r = 56 + s * 28;
          return (
            <g key={s}>
              <circle cx="300" cy="150" r={r} fill="none" stroke={C.grey} strokeWidth="1.5" />
              {Array.from({ length: count }, (_, i) => {
                const a = (i / count) * 2 * Math.PI - Math.PI / 2;
                return <circle key={i} cx={(300 + r * Math.cos(a)).toFixed(1)} cy={(150 + r * Math.sin(a)).toFixed(1)} r="6" fill={C.blue} />;
              })}
            </g>
          );
        })}
        <circle cx="300" cy="150" r="36" fill="#f6c9a4" stroke={C.orange} strokeWidth="2" />
        <text x="300" y="146" textAnchor="middle" fontSize="15" fontWeight="800" fill={C.ink}>{p} p</text>
        <text x="300" y="165" textAnchor="middle" fontSize="15" fontWeight="800" fill={C.ink}>{n} n</text>
      </svg>
      <Facts
        rows={[
          ["Particle", <b key="p">{sup(p + n)}{symbol}{charge(q)}</b>],
          ["Element", name],
          ["Proton number", p],
          ["Nucleon number", `${p} + ${n} = ${p + n}`],
          ["Electrons", config.join(",") || "none"],
          ["Overall charge", q ? `${p} − ${e} = ${q > 0 ? "+" : "−"}${Math.abs(q)}, so it is ${q > 0 ? "a positive" : "a negative"} ion` : "0, so it is a neutral atom"],
        ]}
      />
    </>
  );
}

// symbol, outer electrons, ion charge size
const METALS = [["Na", 1], ["K", 1], ["Mg", 2], ["Ca", 2], ["Al", 3]] as const;
const NONMETALS = [["F", 7], ["Cl", 7], ["O", 6], ["S", 6]] as const;
const gcd = (a: number, b: number): number => (b ? gcd(b, a % b) : a);
const ION_NAME: Record<string, string> = { Na: "sodium", K: "potassium", Mg: "magnesium", Ca: "calcium", Al: "aluminium", F: "fluoride", Cl: "chloride", O: "oxide", S: "sulfide" };

export function Ionic() {
  const [m, setM] = useState("Na");
  const [x, setX] = useState("Cl");
  const [moved, setMoved] = useState(false);
  const lose = METALS.find(([s]) => s === m)![1];
  const outer = NONMETALS.find(([s]) => s === x)![1];
  const gain = 8 - outer;
  const d = gcd(lose, gain);
  const nm = gain / d;
  const nx = lose / d;
  const atoms = nm + nx;
  const at = (i: number) => (600 / atoms) * (i + 0.5);
  const r = 40;
  // Eight places round an atom, in pairs, so gained electrons land in the gaps.
  const place = (cx: number, k: number) => {
    const a = (Math.floor((k % 8) / 2) * Math.PI) / 2 - Math.PI / 2 + (k % 2 ? 0.2 : -0.2);
    return [cx + r * Math.cos(a), 90 + r * Math.sin(a)];
  };
  const reset = (set: (v: string) => void) => (v: string) => { setMoved(false); set(v); };
  return (
    <>
      <Pick label="Metal" value={m} options={METALS.map(([s]) => ({ value: s as string, text: s, off: s === "Al" && (x === "Cl" || x === "S") }))} onChange={reset(setM)} />
      <Pick label="Non-metal" value={x} options={NONMETALS.map(([s]) => ({ value: s as string, text: s, off: m === "Al" && (s === "Cl" || s === "S") }))} onChange={reset(setX)} />
      <svg className="sim-svg" viewBox="0 0 600 180" role="img" aria-label={`${nm} ${m} and ${nx} ${x} ${moved ? "ions after" : "atoms before"} electron transfer`}>
        {Array.from({ length: atoms }, (_, i) => {
          const metal = i < nm;
          return (
            <g key={i}>
              <circle cx={at(i)} cy="90" r={r} fill={metal ? "#fdf1e6" : "#eef4fb"} stroke={C.grey} strokeWidth="1.5" />
              <text x={at(i)} y="96" textAnchor="middle" fontSize="18" fontWeight="800" fill={C.ink}>{metal ? m : x}{moved && charge(metal ? lose : -gain)}</text>
              {!metal && Array.from({ length: outer }, (_, k) => { const [px, py] = place(at(i), k); return <circle key={k} cx={px.toFixed(1)} cy={py.toFixed(1)} r="5" fill={C.blue} />; })}
            </g>
          );
        })}
        {Array.from({ length: nm * lose }, (_, k) => {
          const [hx, hy] = place(at(Math.floor(k / lose)), (k % lose) * 2);
          const [tx, ty] = place(at(nm + Math.floor(k / gain)), outer + (k % gain));
          return <circle key={`${m}${x}${k}`} className="sim-glide" r="5.5" fill={C.orange} style={{ transform: `translate(${(moved ? tx : hx).toFixed(1)}px, ${(moved ? ty : hy).toFixed(1)}px)` }} />;
        })}
      </svg>
      <button type="button" className="btn btn-lime" onClick={() => setMoved(!moved)}>{moved ? "Go back to atoms" : "Transfer the electrons"}</button>
      <Facts rows={[["Each metal atom", `loses ${lose} electron${lose > 1 ? "s" : ""}`], ["Each non-metal atom", `gains ${gain} electron${gain > 1 ? "s" : ""}`], ["Atoms needed", `${nm} ${m} and ${nx} ${x}`], ["Compound", <b key="c">{ION_NAME[m]} {ION_NAME[x]}, {sub(`${m}${nm > 1 ? nm : ""}${x}${nx > 1 ? nx : ""}`)}</b>]]} />
      <p className="sim-key">Only outer shells are drawn. Orange dots start in the metal.</p>
    </>
  );
}

const STEMS = ["meth", "eth", "prop", "but", "pent", "hex"];
const FAMILIES = { alkane: "Alkane", alkene: "Alkene", alcohol: "Alcohol", acid: "Carboxylic acid" };
export function molecule(f: keyof typeof FAMILIES, n: number) {
  const s = STEMS[n - 1];
  const c = (k: number) => (k > 1 ? k : "");
  if (f === "alkane") return { name: `${s}ane`, formula: `C${c(n)}H${2 * n + 2}`, general: "CₙH₂ₙ₊₂", mr: 14 * n + 2 };
  if (f === "alkene") return { name: n > 3 ? `${s}-1-ene` : `${s}ene`, formula: `C${c(n)}H${2 * n}`, general: "CₙH₂ₙ", mr: 14 * n };
  if (f === "alcohol") return { name: n > 2 ? `${s}an-1-ol` : `${s}anol`, formula: `C${c(n)}H${2 * n + 1}OH`, general: "CₙH₂ₙ₊₁OH", mr: 14 * n + 18 };
  return { name: `${s}anoic acid`, formula: n === 1 ? "HCOOH" : `C${c(n - 1)}H${2 * n - 1}COOH`, general: "CₙH₂ₙ₊₁COOH", mr: 14 * n + 32 };
}

export function Molecule() {
  const [f, setF] = useState<keyof typeof FAMILIES>("alkane");
  const [n, setN] = useState(2);
  const min = f === "alkene" ? 2 : 1;
  const info = molecule(f, n);
  const step = 66;
  const x0 = 300 - ((n - 1) * step) / 2 - (f === "alcohol" || f === "acid" ? 35 : 0);
  const bonds: [number, number, number, number, boolean?][] = [];
  const atoms: [string, number, number][] = [];
  const add = (sym: string, x: number, y: number, fx: number, fy: number, double = false) => { bonds.push([fx, fy, x, y, double]); atoms.push([sym, x, y]); };
  for (let i = 0; i < n; i++) {
    const x = x0 + i * step;
    const last = i === n - 1;
    atoms.push(["C", x, 100]);
    if (i) bonds.push([x - step, 100, x, 100, f === "alkene" && i === 1]);
    if (i === 0 && f !== "alkene") add("H", x - 56, 100, x, 100);
    if (last && f === "acid") {
      add("O", x + 40, 52, x, 100, true);
      add("O", x + 46, 142, x, 100);
      add("H", x + 100, 142, x + 46, 142);
      continue;
    }
    add("H", x, 46, x, 100);
    if (!(f === "alkene" && i === 1 && !last)) add("H", x, 154, x, 100);
    if (last && f === "alcohol") { add("O", x + 60, 100, x, 100); add("H", x + 112, 100, x + 60, 100); }
    else if (last && !(f === "alkene" && n === 2)) add("H", x + 56, 100, x, 100);
  }
  return (
    <>
      <Pick label="Family" value={f} options={Object.entries(FAMILIES).map(([value, text]) => ({ value: value as typeof f, text }))} onChange={(v) => { setF(v); if (v === "alkene" && n < 2) setN(2); }} />
      <Stepper label="Carbon atoms" value={n} min={min} max={6} onChange={setN} />
      <svg className="sim-svg" viewBox="0 0 600 200" role="img" aria-label={`Displayed formula of ${info.name}`}>
        {bonds.map(([ax, ay, bx, by, double], i) => {
          const len = Math.hypot(bx - ax, by - ay);
          const ox = double ? (-(by - ay) / len) * 4 : 0;
          const oy = double ? ((bx - ax) / len) * 4 : 0;
          return (double ? [1, -1] : [0]).map((s) => <line key={`${i}${s}`} x1={ax + ox * s} y1={ay + oy * s} x2={bx + ox * s} y2={by + oy * s} stroke={double ? C.red : C.ink} strokeWidth="2.5" />);
        })}
        {atoms.map(([sym, x, y], i) => (
          <g key={i}>
            <circle cx={x} cy={y} r="13" fill="#fff" />
            <text x={x} y={y + 7} textAnchor="middle" fontSize="20" fontWeight="800" fill={sym === "O" ? C.red : sym === "C" ? C.ink : C.blue}>{sym}</text>
          </g>
        ))}
      </svg>
      <Facts rows={[["Name", <b key="n">{info.name}</b>], ["Formula", sub(info.formula)], ["General formula", info.general], ["Mᵣ", info.mr]]} />
    </>
  );
}
