"use client";
import { useState } from "react";
import { C, Facts, Pick, Slider, Stepper, sub } from "./kit";

const EQUATIONS: { name: string; left: string[]; right: string[] }[] = [
  { name: "Water", left: ["H2", "O2"], right: ["H2O"] },
  { name: "Ammonia", left: ["N2", "H2"], right: ["NH3"] },
  { name: "Magnesium and acid", left: ["Mg", "HCl"], right: ["MgCl2", "H2"] },
  { name: "Burning methane", left: ["CH4", "O2"], right: ["CO2", "H2O"] },
  { name: "Aluminium oxide", left: ["Al", "O2"], right: ["Al2O3"] },
  { name: "Blast furnace", left: ["Fe2O3", "CO"], right: ["Fe", "CO2"] },
  { name: "Burning propane", left: ["C3H8", "O2"], right: ["CO2", "H2O"] },
];
export function countAtoms(formulas: string[], n: number[]) {
  const out: Record<string, number> = {};
  formulas.forEach((f, i) => { for (const [, el, k] of f.matchAll(/([A-Z][a-z]?)(\d*)/g)) out[el] = (out[el] ?? 0) + n[i] * (+k || 1); });
  return out;
}
const gcd = (a: number, b: number): number => (b ? gcd(b, a % b) : a);

export function Balance() {
  const [at, setAt] = useState(0);
  const [n, setN] = useState([1, 1, 1]);
  const { left, right } = EQUATIONS[at];
  const L = countAtoms(left, n);
  const R = countAtoms(right, n.slice(left.length));
  const even = Object.keys(L).every((e) => L[e] === R[e]);
  const lowest = n.reduce(gcd) === 1;
  return (
    <>
      <Pick label="Reaction" value={at} options={EQUATIONS.map((e, value) => ({ value, text: e.name }))} onChange={(v) => { setAt(v); setN([...EQUATIONS[v].left, ...EQUATIONS[v].right].map(() => 1)); }} />
      <p className="sim-equation">{[left, right].map((side, s) => side.map((f, i) => { const k = n[i + s * left.length]; return `${k > 1 ? k : ""}${sub(f)}`; }).join(" + ")).join(" → ")}</p>
      {[...left, ...right].map((f, i) => <Stepper key={`${at}${i}`} label={`${sub(f)} (${i < left.length ? "reactant" : "product"})`} value={n[i]} min={1} max={9} onChange={(v) => setN(n.map((x, j) => (j === i ? v : x)))} />)}
      <Facts rows={[...Object.keys(L).map((e): [string, React.ReactNode] => [`${e} atoms`, <span key={e} className={L[e] === R[e] ? "sim-ok" : "sim-no"}>{L[e]} left, {R[e]} right {L[e] === R[e] ? "✓" : "✗"}</span>]), ["Result", <b key="r">{!even ? "Not balanced yet" : lowest ? "Balanced!" : "Balanced, but divide to get the smallest whole numbers"}</b>]]} />
    </>
  );
}

const MOLAR = [
  { f: "H2O", name: "Water", m: 18 },
  { f: "CO2", name: "Carbon dioxide", m: 44, gas: true },
  { f: "O2", name: "Oxygen", m: 32, gas: true },
  { f: "NH3", name: "Ammonia", m: 17, gas: true },
  { f: "Mg", name: "Magnesium", m: 24 },
  { f: "NaCl", name: "Sodium chloride", m: 58.5 },
  { f: "CaCO3", name: "Calcium carbonate", m: 100 },
];
const num = (x: number) => String(+x.toPrecision(3));

export function Moles() {
  const [i, setI] = useState(0);
  const [tenths, setTenths] = useState(10);
  const s = MOLAR[i];
  const n = tenths / 10;
  return (
    <>
      <Pick label="Substance" value={i} options={MOLAR.map((x, value) => ({ value, text: sub(x.f) }))} onChange={setI} />
      <Slider label="Mass" value={tenths} min={0} max={30} show={`${num(n * s.m)} g`} onChange={setTenths} />
      <svg className="sim-svg" viewBox="0 0 600 120" role="img" aria-label={`${num(n)} moles, drawn as ${num(n)} boxes`}>
        {[0, 1, 2].map((k) => (
          <g key={k}>
            <rect x={60 + k * 170} y="15" width="140" height="80" rx="10" fill="#fff" stroke={C.grey} strokeWidth="2" />
            <rect x={60 + k * 170} y="15" width={140 * Math.max(0, Math.min(1, n - k))} height="80" rx="10" fill={C.sky} />
            <text x={130 + k * 170} y="61" textAnchor="middle" fontSize="16" fontWeight="800" fill={C.ink}>{s.m} g = 1 mol</text>
          </g>
        ))}
      </svg>
      <Facts
        rows={[
          ["Substance", s.name],
          ["Moles", <b key="m">{num(n * s.m)} ÷ {s.m} = {num(n)} mol</b>],
          ["Particles", n ? `${num(n)} × 6.02 × 10²³ = ${num(n * 6.02)} × 10²³` : "none"],
          ["Gas volume at r.t.p.", s.gas ? `${num(n)} × 24 = ${num(n * 24)} dm³` : "not a gas at r.t.p."],
        ]}
      />
    </>
  );
}

const MIXES = [
  { name: "Water", a: "H2", b: "O2", p: "H2O", na: 2, nb: 1, np: 2 },
  { name: "Ammonia", a: "N2", b: "H2", p: "NH3", na: 1, nb: 3, np: 2 },
];
export const yieldOf = (a: number, b: number, r: { na: number; nb: number; np: number }) => {
  const runs = Math.min(a / r.na, b / r.nb);
  return { made: runs * r.np, leftA: a - runs * r.na, leftB: b - runs * r.nb };
};

export function Limiting() {
  const [k, setK] = useState(0);
  const [a, setA] = useState(2);
  const [b, setB] = useState(2);
  const r = MIXES[k];
  const out = yieldOf(a, b, r);
  const limit = !a || !b ? "Nothing reacts" : out.leftA > 1e-9 ? `${sub(r.b)} runs out first` : out.leftB > 1e-9 ? `${sub(r.a)} runs out first` : "Neither: exactly the right amounts";
  const row = (label: string, v: number, y: number, fill: string) => (
    <g key={label}>
      <text x="92" y={y + 19} textAnchor="end" fontSize="17" fontWeight="800" fill={C.ink}>{label}</text>
      <rect x="105" y={y} width={v * 38} height="26" rx="6" fill={fill} />
      <text x={113 + v * 38} y={y + 19} fontSize="16" fontWeight="700" fill={C.ink}>{num(v)} mol</text>
    </g>
  );
  return (
    <>
      <Pick label="Reaction" value={k} options={MIXES.map((x, value) => ({ value, text: x.name }))} onChange={setK} />
      <p className="sim-equation">{r.na > 1 && r.na}{sub(r.a)} + {r.nb > 1 && r.nb}{sub(r.b)} → {r.np}{sub(r.p)}</p>
      <Slider label={`${sub(r.a)} at the start`} value={a} min={0} max={9} show={`${a} mol`} onChange={setA} />
      <Slider label={`${sub(r.b)} at the start`} value={b} min={0} max={9} show={`${b} mol`} onChange={setB} />
      <svg className="sim-svg" viewBox="0 0 600 130" role="img" aria-label={`After the reaction: ${num(out.leftA)} mol ${r.a}, ${num(out.leftB)} mol ${r.b} and ${num(out.made)} mol ${r.p}`}>
        {row(`${sub(r.a)} left`, out.leftA, 10, "#f6c9a4")}
        {row(`${sub(r.b)} left`, out.leftB, 50, C.sky)}
        {row(sub(r.p), out.made, 90, "#cfe29a")}
      </svg>
      <Facts rows={[["Limiting reactant", <b key="l">{limit}</b>], ["Product made", `${num(out.made)} mol of ${sub(r.p)}`]]} />
    </>
  );
}
