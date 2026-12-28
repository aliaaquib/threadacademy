"use client";
import { useRef, useState } from "react";
import { C, Facts, Pick, Slider, Stage, W, balls, deg, dot, move, text } from "./kit";

// mp and bp in °C; lo–hi is the slider's range.
const SUBSTANCES = {
  water: { name: "Water", mp: 0, bp: 100, lo: -50, hi: 150 },
  ethanol: { name: "Ethanol", mp: -114, bp: 78, lo: -160, hi: 130 },
  oxygen: { name: "Oxygen", mp: -219, bp: -183, lo: -240, hi: -150 },
  lead: { name: "Lead", mp: 327, bp: 1749, lo: 0, hi: 2000 },
};
const STATE = {
  solid: ["touching", "a regular pattern", "vibrating in fixed positions"],
  liquid: ["touching, almost as close as in the solid", "random", "sliding past each other"],
  gas: ["far apart", "random", "moving quickly in all directions"],
};
const COLS = 10;
export const stateAt = (t: number, s: { mp: number; bp: number }) => (t < s.mp ? "solid" : t < s.bp ? "liquid" : "gas");

export function States() {
  const [key, setKey] = useState<keyof typeof SUBSTANCES>("water");
  const [t, setT] = useState(-20);
  const s = SUBSTANCES[key];
  const state = stateAt(t, s);
  const ps = useRef<ReturnType<typeof balls>>([]);
  const heat = (t - s.lo) / (s.hi - s.lo);
  return (
    <>
      <Pick label="Substance" value={key} options={Object.entries(SUBSTANCES).map(([value, x]) => ({ value: value as typeof key, text: x.name }))} onChange={(k) => { setKey(k); setT(SUBSTANCES[k].lo); }} />
      <Slider label="Temperature" value={t} min={s.lo} max={s.hi} show={deg(t)} onChange={setT} />
      <Stage
        label={`Particles of ${s.name.toLowerCase()} as a ${state}`}
        draw={(g, dt) => {
          if (!ps.current.length) ps.current = balls(50, W, 240);
          ps.current.forEach((b, i) => {
            const homeX = 192 + (i % COLS) * 24;
            const homeY = 228 - Math.floor(i / COLS) * 24;
            if (state === "gas") move(b, dt * (150 + 130 * heat), 11, 0, 0, W, 240);
            else {
              // Solid: pulled to its place in the pattern. Liquid: wanders, but stays packed at the bottom.
              const jump = state === "solid" ? 1 + 4 * heat : 26;
              const wide = state === "solid" ? homeX : 40 + ((i * 2) % 25) * 21.5 + (i % 2) * 6;
              const deep = state === "solid" ? homeY : 228 - Math.floor((i * 2) / 25) * 21;
              const k = dt ? Math.min(1, dt * 6) : state === "solid" ? 1 : 0.6;
              b.x += (wide + (Math.random() - 0.5) * jump * 2 - b.x) * k;
              b.y += (deep + (Math.random() - 0.5) * jump * (state === "solid" ? 2 : 0.7) - b.y) * k;
              b.x = Math.max(11, Math.min(W - 11, b.x));
              b.y = Math.min(229, b.y);
            }
            dot(g, b.x, b.y, 11, C.sky, C.blue);
          });
        }}
      />
      <Facts rows={[["State", <b key="s">{state}</b>], ["Separation", STATE[state][0]], ["Arrangement", STATE[state][1]], ["Motion", STATE[state][2]], ["Melts at", deg(s.mp)], ["Boils at", deg(s.bp)]]} />
    </>
  );
}

export function Gas() {
  const [v, setV] = useState(60);
  const [t, setT] = useState(27);
  const ps = useRef<ReturnType<typeof balls>>([]);
  const kelvin = t + 273;
  const p = Math.round(100 * (kelvin / 300) * (60 / v));
  return (
    <>
      <Slider label="Volume" value={v} min={20} max={100} step={5} show={`${v} cm³`} onChange={setV} />
      <Slider label="Temperature" value={t} min={-73} max={327} step={10} show={deg(t)} onChange={setT} />
      <Stage
        label={`Gas particles in a container of ${v} cubic centimetres at ${t} degrees Celsius`}
        height={200}
        draw={(g, dt) => {
          if (!ps.current.length) ps.current = balls(30, 300, 200);
          const wall = 80 + v * 5;
          g.fillStyle = "#f4f8fc";
          g.fillRect(0, 0, wall, 200);
          g.fillStyle = C.grey;
          g.fillRect(wall, 4, 14, 192);
          g.fillRect(wall + 14, 92, W, 16);
          for (const b of ps.current) {
            move(b, dt * 150 * Math.sqrt(kelvin / 300), 7, 0, 0, wall, 200);
            dot(g, b.x, b.y, 7, C.sky, C.blue);
          }
        }}
      />
      <div className="sim-meter" aria-hidden="true"><i style={{ width: `${Math.min(100, p / 6)}%` }} /></div>
      <Facts rows={[["Pressure", <b key="p">{p} kPa</b>], ["Particle speed", t < 0 ? "slower" : t > 60 ? "faster" : "medium"], ["Hits on the walls", p > 130 ? "more often or harder" : p < 80 ? "less often or more gently" : "as at the start"]]} />
    </>
  );
}

const GASES = [["H₂", 2], ["NH₃", 17], ["O₂", 32], ["HCl", 36.5], ["CO₂", 44], ["SO₂", 64], ["Cl₂", 71]] as const;
export function Diffusion() {
  const [a, setA] = useState(17);
  const [b, setB] = useState(36.5);
  const time = useRef(0);
  const speed = (m: number) => 60 * Math.sqrt(17 / m);
  const pick = (set: (v: number) => void) => (v: number) => { time.current = 0; set(v); };
  const name = (m: number) => GASES.find((x) => x[1] === m)![0];
  const options = GASES.map(([t, value]) => ({ value, text: t }));
  const ratio = Math.max(speed(a), speed(b)) / Math.min(speed(a), speed(b));
  return (
    <>
      <Pick<number> label="Gas in tube 1" value={a} options={options} onChange={pick(setA)} />
      <Pick<number> label="Gas in tube 2" value={b} options={options} onChange={pick(setB)} />
      <Stage
        label={`${name(a)} and ${name(b)} spreading along two tubes`}
        height={190}
        draw={(g, dt) => {
          time.current += dt;
          const far = Math.max(speed(a), speed(b)) * time.current;
          if (far > 700) time.current = 0;
          [a, b].forEach((m, row) => {
            const y = 34 + row * 92;
            const front = Math.min(W - 24, 20 + speed(m) * time.current);
            g.strokeStyle = C.ink;
            g.lineWidth = 2;
            g.strokeRect(12, y, W - 24, 46);
            for (let i = 0; i < 60; i++) {
              // Crowded near the start, thin at the front: a fixed scatter stretched as the gas spreads.
              const u = ((i * 37) % 60) / 60;
              dot(g, 20 + (front - 20) * u * u, y + 7 + ((i * 17) % 33), 4, row ? "#f6c9a4" : C.sky, row ? C.orange : C.blue);
            }
            text(g, `${name(m)}   Mᵣ = ${m}`, 14, y - 9, 15, "left");
          });
        }}
      />
      <Facts rows={[["Lighter gas", a === b ? "They are the same" : name(Math.min(a, b))], ["Faster", a === b ? "Neither: same Mᵣ, same speed" : <b key="r">{name(Math.min(a, b))}, about {ratio.toFixed(1)} times as fast</b>]]} />
      <button type="button" className="btn" onClick={() => (time.current = 0)}>Start again</button>
    </>
  );
}

// A force on the top rows: layers of a pure metal slide; the bigger atom in an alloy locks them.
export function Alloy() {
  const [kind, setKind] = useState<"pure" | "alloy">("pure");
  const [force, setForce] = useState(0);
  const slip = kind === "pure" ? force * 0.6 : Math.max(0, force - 80) * 0.3;
  return (
    <>
      <Pick label="Metal" value={kind} options={[{ value: "pure", text: "Pure metal" }, { value: "alloy", text: "Alloy" }]} onChange={setKind} />
      <Slider label="Pushing force" value={force} min={0} max={100} step={5} show={`${force}%`} onChange={setForce} />
      <svg className="sim-svg" viewBox="0 0 600 220" role="img" aria-label={`Layers of atoms in ${kind === "pure" ? "a pure metal" : "an alloy"}, pushed with ${force}% force`}>
        {[0, 1, 2, 3].map((r) =>
          Array.from({ length: 10 }, (_, i) => {
            const big = kind === "alloy" && (i * 3 + r * 5) % 7 === 0;
            const push = kind === "alloy" ? Math.sin(i * 2.1 + r * 1.7) * 4 : 0;
            return <circle key={`${r}-${i}`} cx={90 + i * 40 + (r % 2) * 20 + (r < 2 ? slip : 0)} cy={40 + r * 42 + push} r={big ? 24 : 19} fill={big ? "#f6c9a4" : C.sky} stroke={big ? C.orange : C.blue} strokeWidth="2" />;
          }),
        )}
        {force > 0 && <path d={`M10 60h${20 + force / 4}m-9 -8 9 8-9 8`} fill="none" stroke={C.red} strokeWidth="5" />}
      </svg>
      <Facts rows={[["Top layers moved", <b key="m">{slip < 1 ? "not at all" : slip < 15 ? "a little" : "a lot"}</b>], ["Why", kind === "pure" ? "All the atoms are the same size, so the layers slide over each other easily." : "Atoms of different sizes break up the regular layers, so they cannot slide easily."]]} />
    </>
  );
}
