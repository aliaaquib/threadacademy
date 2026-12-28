"use client";
import { useState } from "react";
import { C, Facts, Pick, Slider } from "./kit";

const DYES: Record<string, { rf: number; hex: string }> = { red: { rf: 0.8, hex: "#cf3d33" }, yellow: { rf: 0.55, hex: "#e3b51e" }, blue: { rf: 0.3, hex: "#2f63b5" }, black: { rf: 0, hex: "#3a3936" } };
const LANES: [string, string[]][] = [["A", ["red"]], ["B", ["yellow"]], ["C", ["blue"]], ["X", ["red", "blue"]], ["Y", ["yellow", "blue", "black"]]];

export function Chromatography() {
  const [front, setFront] = useState(0); // tenths of a cm
  const [dye, setDye] = useState("red");
  const cm = (v: number) => (v / 10).toFixed(1);
  const Y = (v: number) => 250 - v * 2;
  const d = DYES[dye].rf * front;
  return (
    <>
      <Slider label="Distance the solvent has risen" value={front} min={0} max={100} step={5} show={`${cm(front)} cm`} onChange={setFront} />
      <svg className="sim-svg" viewBox="0 0 600 300" role="img" aria-label={`Chromatogram with the solvent front ${cm(front)} centimetres above the start line`}>
        <rect x="90" y="20" width="420" height="262" fill="#fff" stroke={C.ink} strokeWidth="2" />
        <rect x="91" y={Y(front)} width="418" height={281 - Y(front)} fill="#e4eef8" />
        <path d={`M90 ${Y(front)}H510`} stroke={C.blue} strokeWidth="2" strokeDasharray="6 4" />
        {front > 10 && <text x="516" y={Y(front) + 5} fontSize="13" fontWeight="700" fill={C.blue}>solvent</text>}
        <path d="M100 250H500" stroke={C.grey} strokeWidth="2" />
        <text x="516" y="255" fontSize="13" fontWeight="700" fill={C.ink}>start line</text>
        {LANES.map(([lane, dyes], i) => (
          <g key={lane}>
            <text x={140 + i * 80} y="274" textAnchor="middle" fontSize="16" fontWeight="800" fill={C.ink}>{lane}</text>
            {dyes.map((x) => <circle key={x} cx={140 + i * 80} cy={Y(DYES[x].rf * front)} r="9" fill={DYES[x].hex} opacity=".9" />)}
          </g>
        ))}
      </svg>
      <Pick label="Measure the dye" value={dye} options={Object.keys(DYES).map((value) => ({ value, text: value }))} onChange={setDye} />
      <Facts rows={[["Dye has moved", `${cm(d)} cm`], ["Solvent has moved", `${cm(front)} cm`], ["Rf", front ? <b key="r">{cm(d)} ÷ {cm(front)} = {DYES[dye].rf.toFixed(2)}</b> : "Let the solvent rise first"]]} />
    </>
  );
}

const CATIONS: Record<string, { name: string; look: string; few: string; more: string; nh: string; nhMore: string; flame?: string; hex: string }> = {
  "Cu²⁺": { name: "copper(II)", look: "blue", few: "Light blue precipitate", more: "The precipitate does not dissolve", nh: "Light blue precipitate", nhMore: "It dissolves to give a dark blue solution", flame: "Blue-green flame", hex: "#a9d2f3" },
  "Fe²⁺": { name: "iron(II)", look: "pale green", few: "Green precipitate", more: "The precipitate does not dissolve; it turns brown near the surface", nh: "Green precipitate", nhMore: "The precipitate does not dissolve; it turns brown near the surface", hex: "#d9ecc9" },
  "Fe³⁺": { name: "iron(III)", look: "yellow-brown", few: "Red-brown precipitate", more: "The precipitate does not dissolve", nh: "Red-brown precipitate", nhMore: "The precipitate does not dissolve", hex: "#ecd3a0" },
  "Zn²⁺": { name: "zinc", look: "colourless", few: "White precipitate", more: "It dissolves to give a colourless solution", nh: "White precipitate", nhMore: "It dissolves to give a colourless solution", hex: "#f1f6fa" },
  "Al³⁺": { name: "aluminium", look: "colourless", few: "White precipitate", more: "It dissolves to give a colourless solution", nh: "White precipitate", nhMore: "The precipitate does not dissolve", hex: "#f1f6fa" },
  "Ca²⁺": { name: "calcium", look: "colourless", few: "White precipitate", more: "The precipitate does not dissolve", nh: "No precipitate, or a very slight white one", nhMore: "No change", flame: "Orange-red flame", hex: "#f1f6fa" },
  "Cr³⁺": { name: "chromium(III)", look: "green", few: "Green precipitate", more: "It dissolves to give a green solution", nh: "Green precipitate", nhMore: "The precipitate does not dissolve", hex: "#bcdcb4" },
  "NH₄⁺": { name: "ammonium", look: "colourless", few: "No precipitate. When warmed, a gas turns damp red litmus paper blue", more: "No precipitate. When warmed, a gas turns damp red litmus paper blue", nh: "No change", nhMore: "No change", hex: "#f1f6fa" },
};
const ANIONS: Record<string, string> = { "Cl⁻": "chloride", "Br⁻": "bromide", "I⁻": "iodide", "SO₄²⁻": "sulfate", "NO₃⁻": "nitrate", "CO₃²⁻": "carbonate" };
// Only salts that dissolve.
export const SALTS: [string, string][] = [["Cu²⁺", "SO₄²⁻"], ["Zn²⁺", "I⁻"], ["Fe³⁺", "Cl⁻"], ["Ca²⁺", "NO₃⁻"], ["NH₄⁺", "CO₃²⁻"], ["Al³⁺", "SO₄²⁻"], ["Fe²⁺", "SO₄²⁻"], ["Ca²⁺", "Br⁻"], ["Zn²⁺", "NO₃⁻"], ["Cr³⁺", "Cl⁻"], ["NH₄⁺", "Br⁻"], ["Al³⁺", "Cl⁻"], ["Cu²⁺", "Cl⁻"]];
export const TESTS = ["Look at the solution", "Flame test", "A few drops of NaOH", "Excess NaOH", "A few drops of ammonia", "Excess ammonia", "Dilute nitric acid", "Acid, then silver nitrate", "Acid, then barium nitrate", "NaOH and aluminium foil, warmed"];
export function observe([c, a]: [string, string], test: number) {
  const x = CATIONS[c];
  switch (test) {
    case 0: return `A ${x.look} solution`;
    case 1: return x.flame ?? "No helpful colour";
    case 2: return x.few;
    case 3: return x.more;
    case 4: return x.nh;
    case 5: return x.nhMore;
    case 6: return a === "CO₃²⁻" ? "Fizzing. The gas turns limewater milky" : "No change";
    case 7: return ({ "Cl⁻": "White precipitate", "Br⁻": "Cream precipitate", "I⁻": "Yellow precipitate" } as Record<string, string>)[a] ?? (a === "CO₃²⁻" ? "Fizzing with the acid, then no precipitate" : "No precipitate");
    case 8: return a === "SO₄²⁻" ? "White precipitate" : a === "CO₃²⁻" ? "Fizzing with the acid, then no precipitate" : "No precipitate";
    default: return a === "NO₃⁻" || c === "NH₄⁺" ? "A gas turns damp red litmus paper blue" : "No ammonia is given off";
  }
}

export function Ions() {
  const [k, setK] = useState(0);
  const [done, setDone] = useState<number[]>([]);
  const [c, setC] = useState("");
  const [a, setA] = useState("");
  const salt = SALTS[k];
  const right = c === salt[0] && a === salt[1];
  const next = () => { setK((k + 1 + Math.floor(Math.random() * (SALTS.length - 1))) % SALTS.length); setDone([]); setC(""); setA(""); };
  return (
    <>
      <div className="sim-tests">
        <svg viewBox="0 0 60 130" width="60" height="130" aria-hidden="true"><path d="M14 40V100a16 16 0 0 0 32 0V40z" fill={CATIONS[salt[0]].hex} /><path d="M14 6V100a16 16 0 0 0 32 0V6M8 6h44" fill="none" stroke={C.ink} strokeWidth="2.5" /></svg>
        <div className="sim-pick" role="group" aria-label="Tests"><span>Choose a test on a fresh sample</span><div>{TESTS.map((t, i) => <button key={t} type="button" aria-pressed={done.includes(i)} onClick={() => !done.includes(i) && setDone([...done, i])}>{t}</button>)}</div></div>
      </div>
      {done.length > 0 && <Facts rows={done.map((i) => [TESTS[i], observe(salt, i)])} />}
      <Pick label="Your positive ion" value={c} options={Object.keys(CATIONS).map((value) => ({ value, text: value }))} onChange={setC} />
      <Pick label="Your negative ion" value={a} options={Object.keys(ANIONS).map((value) => ({ value, text: value }))} onChange={setA} />
      {c && a && <p className={`lab-goal${right ? " is-done" : ""}`} aria-live="polite">{right ? `Correct! It is ${CATIONS[c].name} ${ANIONS[a]}, found with ${done.length} test${done.length === 1 ? "" : "s"}.` : `Not yet. ${c !== salt[0] ? "Check the positive ion again." : "The positive ion is right. Check the negative ion."}`}</p>}
      <button type="button" className="btn" onClick={next}>New mystery salt</button>
    </>
  );
}
