"use client";
import { useEffect, useRef, useState } from "react";
import { C, Facts, Pick, Slider, Stage, W, balls, deg, dot, move, sub, text, type Ball } from "./kit";

export function Energy() {
  const [dh, setDh] = useState(-60);
  const [ea, setEa] = useState(70);
  const [cat, setCat] = useState(false);
  const real = Math.max(ea, dh + 10);
  // The catalysed route is lower, but can never be below the products.
  const low = Math.max(dh + 5, Math.round(real * 0.55));
  const y = (e: number) => 175 - e;
  const route = (top: number) => `M70 ${y(0)}H170C230 ${y(0)} 230 ${y(top)} 290 ${y(top)}S350 ${y(dh)} 410 ${y(dh)}H530`;
  return (
    <>
      <Slider label="Enthalpy change, ΔH" value={dh} min={-90} max={80} step={5} show={`${dh > 0 ? "+" : dh < 0 ? "−" : ""}${Math.abs(dh)} kJ/mol`} onChange={setDh} />
      <Slider label="Activation energy, Eₐ" value={ea} min={20} max={140} step={5} show={`${real} kJ/mol`} onChange={setEa} />
      <Pick label="Catalyst" value={cat ? 1 : 0} options={[{ value: 0, text: "Without" }, { value: 1, text: "With" }]} onChange={(v) => setCat(!!v)} />
      <svg className="sim-svg" viewBox="0 0 600 290" role="img" aria-label={`Reaction pathway diagram. Products are ${dh < 0 ? "lower than" : dh > 0 ? "higher than" : "level with"} reactants.`}>
        <path d="M40 278V14m-6 10 6-10 6 10M40 278H585m-10-6 10 6-10 6" fill="none" stroke={C.ink} strokeWidth="2" />
        <text x="50" y="22" fontSize="14" fontWeight="700" fill={C.ink}>Energy</text>
        <text x="575" y="270" textAnchor="end" fontSize="14" fontWeight="700" fill={C.ink}>Progress of reaction</text>
        <path d={route(real)} fill="none" stroke={C.blue} strokeWidth="4" />
        {cat && <path d={route(low)} fill="none" stroke={C.green} strokeWidth="3" strokeDasharray="8 5" />}
        <text x="72" y={y(0) + 20} fontSize="15" fontWeight="800" fill={C.ink}>Reactants</text>
        <text x="530" y={y(dh) - 10} textAnchor="end" fontSize="15" fontWeight="800" fill={C.ink}>Products</text>
        <path d={`M290 ${y(0)}V${y(cat ? low : real)}`} stroke={C.orange} strokeWidth="3" />
        <text x="298" y={y((cat ? low : real) / 2) + 5} fontSize="15" fontWeight="800" fill={C.orange}>Eₐ</text>
        <path d={`M170 ${y(0)}H500`} stroke={C.grey} strokeDasharray="4 5" />
        {dh !== 0 && <path d={`M430 ${y(0)}V${y(dh)}`} stroke={C.red} strokeWidth="3" />}
        {dh !== 0 && <text x="423" y={y(dh / 2) + 5} textAnchor="end" fontSize="15" fontWeight="800" fill={C.red}>ΔH</text>}
      </svg>
      <Facts rows={[["Type", <b key="t">{dh < 0 ? "Exothermic: heat is given out" : dh > 0 ? "Endothermic: heat is taken in" : "No overall energy change"}</b>], ["Surroundings", dh < 0 ? "get warmer" : dh > 0 ? "get colder" : "stay the same"], ["Eₐ now", `${cat ? low : real} kJ/mol${cat ? " (lower with the catalyst)" : ""}`], ["ΔH", cat ? "not changed by the catalyst" : "products minus reactants"]]} />
    </>
  );
}

const SIZES = [{ value: 0.5, text: "Lumps" }, { value: 1, text: "Small chips" }, { value: 3, text: "Powder" }];
// Marble in excess acid: a simple model where the rate doubles for every 10 °C.
export const gasAt = (t: number, r: { c: number; temp: number; size: number; mass: number }) => 240 * r.mass * (1 - Math.exp(-0.01 * r.c * r.size * 2 ** ((r.temp - 20) / 10) * t));
type Run = { c: number; temp: number; size: number; mass: number };
const RUN_COLOURS = [C.blue, C.orange, C.green];

export function Rates() {
  const [r, setR] = useState<Run>({ c: 1, temp: 20, size: 1, mass: 0.3 });
  const [runs, setRuns] = useState<Run[]>([]);
  const [t, setT] = useState(300);
  useEffect(() => {
    if (t >= 300) return;
    const id = setTimeout(() => setT(Math.min(300, t + 5)), 50);
    return () => clearTimeout(id);
  }, [t]);
  const X = (s: number) => 60 + s * 1.7;
  const Y = (v: number) => 225 - v * 2;
  const last = runs.at(-1);
  const line = (run: Run, end: number) => Array.from({ length: Math.floor(end / 5) + 1 }, (_, i) => `${i ? "L" : "M"}${X(i * 5)} ${Y(gasAt(i * 5, run)).toFixed(1)}`).join("");
  const describe = (x: Run) => `${x.c} mol/dm³, ${x.temp} °C, ${SIZES.find((s) => s.value === x.size)!.text.toLowerCase()}, ${x.mass} g`;
  return (
    <>
      <Slider label="Acid concentration" value={r.c} min={0.5} max={2} step={0.5} show={`${r.c} mol/dm³`} onChange={(c) => setR({ ...r, c })} />
      <Slider label="Temperature" value={r.temp} min={20} max={50} step={5} show={`${r.temp} °C`} onChange={(temp) => setR({ ...r, temp })} />
      <Slider label="Mass of marble" value={r.mass} min={0.1} max={0.4} step={0.1} show={`${r.mass} g`} onChange={(mass) => setR({ ...r, mass })} />
      <Pick label="Size of the marble pieces" value={r.size} options={SIZES} onChange={(size) => setR({ ...r, size })} />
      <button type="button" className="btn btn-lime" onClick={() => { setRuns([...runs, r].slice(-3)); setT(matchMedia("(prefers-reduced-motion: reduce)").matches ? 300 : 0); }}>Run the experiment</button>{" "}
      {runs.length > 0 && <button type="button" className="btn" onClick={() => setRuns([])}>Clear the graph</button>}
      <svg className="sim-svg" viewBox="0 0 600 270" role="img" aria-label="Graph of the volume of carbon dioxide against time">
        {[0, 20, 40, 60, 80, 100].map((v) => <g key={v}><path d={`M60 ${Y(v)}H570`} stroke={C.pale} strokeWidth="1.5" /><text x="52" y={Y(v) + 5} textAnchor="end" fontSize="13" fill={C.ink}>{v}</text></g>)}
        {[0, 60, 120, 180, 240, 300].map((s) => <text key={s} x={X(s)} y="244" textAnchor="middle" fontSize="13" fill={C.ink}>{s}</text>)}
        <path d="M60 20V225H575" fill="none" stroke={C.ink} strokeWidth="2" />
        <text x="66" y="18" fontSize="13" fontWeight="700" fill={C.ink}>Volume of CO₂ / cm³</text>
        <text x="570" y="263" textAnchor="end" fontSize="13" fontWeight="700" fill={C.ink}>Time / s</text>
        {runs.map((run, i) => <path key={i} d={line(run, i === runs.length - 1 ? t : 300)} fill="none" stroke={RUN_COLOURS[i]} strokeWidth="4" />)}
      </svg>
      {last ? (
        <Facts rows={[...runs.map((x, i): [string, React.ReactNode] => [`Run ${i + 1}`, <span key={i} style={{ color: RUN_COLOURS[i] }}><b style={{ color: "inherit" }}>{describe(x)}</b></span>]), ["Latest run, final volume", `${(240 * last.mass).toFixed(0)} cm³ when all the marble has reacted`]]} />
      ) : <p className="sim-key">Set the conditions, then run the experiment. The graph keeps your last three runs.</p>}
      <p className="sim-key">The acid is in excess, so the marble decides the final volume. This is a simple model, not real data.</p>
    </>
  );
}

export function Collisions() {
  const [temp, setTemp] = useState(20);
  const [n, setN] = useState(12);
  const [cat, setCat] = useState(false);
  const ps = useRef<(Ball & { b: boolean; flash: number; good: boolean })[]>([]);
  const tally = useRef({ hits: 0, good: 0, time: 0, shown: 0 });
  const [score, setScore] = useState({ hits: 0, good: 0, time: 0 });
  const clear = () => { tally.current = { hits: 0, good: 0, time: 0, shown: 0 }; setScore({ hits: 0, good: 0, time: 0 }); };
  const v0 = 110 * Math.sqrt((temp + 273) / 293);
  const need = (cat ? 1.25 : 1.95) * 110; // least closing speed for a reaction
  const R = 9;
  return (
    <>
      <Slider label="Temperature" value={temp} min={20} max={220} step={20} show={`${temp} °C`} onChange={(v) => { ps.current.forEach((p) => { const k = Math.sqrt((v + 273) / (temp + 273)); p.vx *= k; p.vy *= k; }); clear(); setTemp(v); }} />
      <Slider label="Particles of each kind (concentration)" value={n} min={4} max={28} step={4} show={`${n}`} onChange={(v) => { ps.current = []; clear(); setN(v); }} />
      <Pick label="Catalyst" value={cat ? 1 : 0} options={[{ value: 0, text: "Without" }, { value: 1, text: "With" }]} onChange={(v) => { clear(); setCat(!!v); }} />
      <Stage
        label="Two kinds of particles colliding. Successful collisions flash."
        height={250}
        draw={(g, dt) => {
          if (!ps.current.length) ps.current = balls(2 * n, W, 250).map((b, i) => ({ ...b, vx: b.vx * v0, vy: b.vy * v0, b: i % 2 === 0, flash: 0, good: false }));
          const all = ps.current;
          for (const p of all) { move(p, dt, R, 0, 0, W, 250); p.flash = Math.max(0, p.flash - dt); }
          if (dt)
            for (let i = 0; i < all.length; i++)
              for (let j = i + 1; j < all.length; j++) {
                const [a, b] = [all[i], all[j]];
                const dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy);
                if (d >= 2 * R || !d) continue;
                const nx = dx / d, ny = dy / d;
                const closing = (a.vx - b.vx) * nx + (a.vy - b.vy) * ny;
                if (closing <= 0) continue;
                a.vx -= closing * nx; a.vy -= closing * ny;
                b.vx += closing * nx; b.vy += closing * ny;
                if (a.b === b.b) continue;
                const good = closing > need;
                tally.current.hits++;
                if (good) tally.current.good++;
                a.flash = b.flash = 0.3;
                a.good = b.good = good;
              }
          for (const p of all) {
            if (p.flash) dot(g, p.x, p.y, R + 6, p.good ? C.lime : "#ddd8cc", p.good ? C.green : C.grey);
            dot(g, p.x, p.y, R, p.b ? C.sky : "#f6c9a4", p.b ? C.blue : C.orange);
          }
          const c = tally.current;
          c.time += dt;
          if (c.time - c.shown > 0.5) { c.shown = c.time; setScore({ hits: c.hits, good: c.good, time: c.time }); }
        }}
      />
      <dl className="sim-facts">
        <div><dt>Collisions each second</dt><dd>{score.time ? (score.hits / score.time).toFixed(1) : "…"}</dd></div>
        <div><dt>Successful each second</dt><dd><b>{score.time ? (score.good / score.time).toFixed(1) : "…"}</b></dd></div>
        <div><dt>Share that succeed</dt><dd>{score.hits ? `${Math.round((100 * score.good) / score.hits)}%` : "…"}</dd></div>
      </dl>
      <p className="sim-key">Green flash: enough energy to react. Grey flash: they only bounce. Wait about 10 seconds for steady numbers.</p>
      <button type="button" className="btn" onClick={clear}>Count again</button>
    </>
  );
}

// Share of the particles that are NO₂, from the equilibrium constant (ΔH = +57 kJ/mol for N₂O₄ → 2NO₂; Kp = 0.15 at 25 °C).
export const shareNO2 = (tC: number, atm: number) => {
  const T = tC + 273.15;
  const K = 0.15 * Math.exp((-57200 / 8.314) * (1 / T - 1 / 298.15));
  const a = Math.sqrt(K / (K + 4 * atm));
  return (2 * a) / (1 + a);
};
export function Equilibrium() {
  const [t, setT] = useState(25);
  const [p, setP] = useState(1);
  const share = shareNO2(t, p);
  const base = shareNO2(25, 1);
  const ps = useRef<ReturnType<typeof balls>>([]);
  const pairs = Math.round((40 * (1 - share)) / (2 - share)); // of 40 NO₂ units, how many are joined in twos
  const shift = share > base + 0.01 ? "to the left, making more NO₂" : share < base - 0.01 ? "to the right, making more N₂O₄" : "no shift";
  return (
    <>
      <p className="sim-equation">2NO₂(g) ⇌ N₂O₄(g)&nbsp;&nbsp; forward reaction exothermic</p>
      <p className="sim-key">NO₂ is brown. N₂O₄ is colourless.</p>
      <Slider label="Temperature" value={t} min={0} max={100} step={5} show={`${t} °C`} onChange={setT} />
      <Slider label="Pressure" value={p} min={1} max={10} show={`${p} atm`} onChange={setP} />
      <Stage
        label={`${40 - 2 * pairs} brown NO2 molecules and ${pairs} colourless N2O4 molecules`}
        height={190}
        draw={(g, dt) => {
          if (!ps.current.length) ps.current = balls(40, W, 190);
          const wall = 200 + 380 / Math.sqrt(p);
          g.fillStyle = "#fbf6ec";
          g.fillRect(0, 0, wall, 190);
          g.fillStyle = C.grey;
          g.fillRect(wall, 0, 10, 190);
          ps.current.forEach((b, i) => {
            const joined = i < 2 * pairs;
            if (joined && i % 2) return;
            move(b, dt * 110, joined ? 15 : 8, 0, 0, wall, 190);
            if (joined) { dot(g, b.x - 7, b.y, 8, "#fff", C.grey); dot(g, b.x + 7, b.y, 8, "#fff", C.grey); }
            else dot(g, b.x, b.y, 8, C.brown);
          });
        }}
      />
      <Facts rows={[["Molecules that are NO₂", <b key="s">{Math.round(share * 100)}%</b>], ["Molecules that are N₂O₄", `${Math.round((1 - share) * 100)}%`], ["Compared with 25 °C and 1 atm", `The position has moved ${shift}`.replace("moved no shift", "not moved")]]} />
    </>
  );
}

// Share of ammonia at equilibrium from nitrogen and hydrogen in a 1:3 ratio (published equation for the constant, ideal gases).
export const ammonia = (tC: number, atm: number) => {
  const T = tC + 273.15;
  const K = 10 ** (2250.322 / T - 0.8534 - 1.51049 * Math.log10(T) - 2.58987e-4 * T + 1.48961e-7 * T * T);
  let lo = 0, hi = 1;
  for (let i = 0; i < 50; i++) { const y = (lo + hi) / 2; if (y / (0.5 * 0.75 ** 1.5 * (1 - y) ** 2 * atm) < K) lo = y; else hi = y; }
  return lo;
};
export function Haber() {
  const [t, setT] = useState(450);
  const [p, setP] = useState(200);
  const y = ammonia(t, p);
  const rate = Math.exp((-100000 / 8.314) * (1 / (t + 273) - 1 / 723)) * (p / 200);
  const speed = rate < 0.2 ? "very slow" : rate < 0.7 ? "slow" : rate < 2 ? "fairly fast" : "fast";
  const bar = (label: string, share: number, row: number, fill: string, say: string) => (
    <g>
      <text x="10" y={row + 20} fontSize="16" fontWeight="800" fill={C.ink}>{label}</text>
      <rect x="150" y={row} width="330" height="28" rx="8" fill={C.pale} />
      <rect x="150" y={row} width={Math.max(4, 330 * Math.min(1, share))} height="28" rx="8" fill={fill} />
      <text x="490" y={row + 20} fontSize="15" fontWeight="800" fill={C.ink}>{say}</text>
    </g>
  );
  return (
    <>
      <p className="sim-equation">N₂(g) + 3H₂(g) ⇌ 2NH₃(g)</p>
      <Slider label="Temperature" value={t} min={300} max={600} step={25} show={`${t} °C`} onChange={setT} />
      <Slider label="Pressure" value={p} min={25} max={400} step={25} show={`${p} atm (${(p * 100).toLocaleString("en-GB")} kPa)`} onChange={setP} />
      <svg className="sim-svg" viewBox="0 0 600 130" role="img" aria-label={`Ammonia at equilibrium ${Math.round(y * 100)} percent, rate ${speed}, pressure ${p} atmospheres`}>
        {bar("Ammonia", y, 6, C.green, `${Math.round(y * 100)}%`)}
        {bar("Rate", (Math.log10(rate) + 2.5) / 3.7, 48, C.orange, speed)}
        {bar("Pressure cost", p / 400, 90, C.blue, p > 250 ? "very high" : p > 125 ? "high" : "lower")}
      </svg>
      <Facts rows={[["Ammonia at equilibrium", <b key="y">about {Math.round(y * 100)}%</b>], ["Reaching equilibrium", speed], ["Verdict", t === 450 && p === 200 ? "These are the conditions used in industry: a compromise." : y < 0.1 ? "Too little ammonia." : rate < 0.7 ? "A good share of ammonia, but it takes too long." : p > 250 ? "Good, but such a high pressure is expensive and dangerous." : "Possible. Now compare it with 450 °C and 200 atm."]]} />
      <p className="sim-key">The ammonia share is a calculated estimate at equilibrium. The factory does not wait that long, so it gets less in each pass.</p>
    </>
  );
}

// 25.0 cm³ of 0.100 mol/dm³ NaOH; HCl of the same concentration from the burette.
export const phAt = (added: number) => {
  const left = (25 - added) * 0.1;
  if (Math.abs(left) < 1e-6) return 7;
  return left > 0 ? 14 + Math.log10(left / (25 + added)) : -Math.log10(-left / (25 + added));
};
const INDICATORS = {
  methyl: { name: "Methyl orange", at: (ph: number) => (ph < 3.1 ? ["red", "#d8432f"] : ph < 4.4 ? ["orange", "#ee9134"] : ["yellow", "#f3d23b"]) },
  thymol: { name: "Thymolphthalein", at: (ph: number) => (ph < 9.3 ? ["colourless", "#f7fafc"] : ph < 10.5 ? ["pale blue", "#a9c9ec"] : ["blue", "#3568b8"]) },
  litmus: { name: "Litmus", at: (ph: number) => (ph < 5 ? ["red", "#d4524a"] : ph < 8 ? ["purple", "#8d63a8"] : ["blue", "#4468b3"]) },
};
export function Titration() {
  const [v, setV] = useState(0);
  const [ind, setInd] = useState<keyof typeof INDICATORS>("methyl");
  const ph = phAt(v);
  const [colour, fill] = INDICATORS[ind].at(ph);
  const add = (d: number) => setV(Math.min(50, Math.round((v + d) * 10) / 10));
  const X = (x: number) => 270 + x * 6;
  const Y = (p: number) => 220 - p * 14;
  const pts = Array.from({ length: Math.round(v * 5) + 1 }, (_, i) => i / 5);
  return (
    <>
      <Pick label="Indicator" value={ind} options={Object.entries(INDICATORS).map(([value, x]) => ({ value: value as typeof ind, text: x.name }))} onChange={setInd} />
      <svg className="sim-svg" viewBox="0 0 600 260" role="img" aria-label={`Burette above a flask of ${colour} solution, and a graph of pH against volume of acid`}>
        <rect x="100" y="8" width="20" height="128" fill="#fff" stroke={C.ink} strokeWidth="2" />
        <rect x="101" y={9 + v * 2.4} width="18" height={126 - v * 2.4} fill={C.sky} />
        <path d="M107 136v14h6v-14M96 143h28" fill="none" stroke={C.ink} strokeWidth="2.5" />
        <path d={`M${84 - v / 5} ${218 - v / 3}h${52 + (v / 5) * 2}L158 245H62z`} fill={fill} />
        <path d="M98 160v30L56 246h108L122 190v-30" fill="none" stroke={C.ink} strokeWidth="2.5" strokeLinejoin="round" />
        <path d={`M${X(0)} ${Y(7)}H${X(50)}`} stroke={C.grey} strokeDasharray="4 5" />
        {[0, 7, 14].map((p) => <text key={p} x="262" y={Y(p) + 5} textAnchor="end" fontSize="13" fill={C.ink}>{p}</text>)}
        {[0, 25, 50].map((x) => <text key={x} x={X(x)} y="237" textAnchor="middle" fontSize="13" fill={C.ink}>{x}</text>)}
        <path d={`M${X(0)} ${Y(14)}V${Y(0)}H${X(51)}`} fill="none" stroke={C.ink} strokeWidth="2" />
        <text x={X(0) + 8} y={Y(14) + 4} fontSize="13" fontWeight="700" fill={C.ink}>pH</text>
        <text x={X(50)} y="254" textAnchor="end" fontSize="13" fontWeight="700" fill={C.ink}>Acid added / cm³</text>
        <path d={pts.map((x, i) => `${i ? "L" : "M"}${X(x).toFixed(1)} ${Y(phAt(x)).toFixed(1)}`).join("")} fill="none" stroke={C.blue} strokeWidth="3.5" />
        <circle cx={X(v)} cy={Y(ph)} r="6" fill={C.orange} />
      </svg>
      <div className="lab-actions">
        <button type="button" className="btn btn-lime" onClick={() => add(5)}>Add 5 cm³</button>
        <button type="button" className="btn" onClick={() => add(1)}>Add 1 cm³</button>
        <button type="button" className="btn" onClick={() => add(0.1)}>Add 0.1 cm³</button>
        <button type="button" className="btn" onClick={() => setV(0)}>Start again</button>
      </div>
      <Facts rows={[["Acid added", `${v.toFixed(1)} cm³`], ["pH", <b key="p">{ph.toFixed(1)}</b>], ["Colour", colour], ["In the flask", v < 25 ? "alkali is in excess" : v === 25 ? "exactly neutral: only salt and water" : "acid is in excess"]]} />
      <p className="sim-key">The flask starts with 25.0 cm³ of 0.100 mol/dm³ sodium hydroxide. The acid is 0.100 mol/dm³ hydrochloric acid.</p>
    </>
  );
}

const POWER = { metals: ["Mg", "Zn", "Fe", "Cu", "Ag"], halogens: ["Cl", "Br", "I"] };
const LOOK: Record<string, { name: string; solid?: string; salt: string; colour: string; hex: string; ion?: string; charge?: number }> = {
  Mg: { name: "magnesium", salt: "magnesium sulfate", colour: "colourless", hex: "#eef4f8", ion: "Mg²⁺", charge: 2 },
  Zn: { name: "zinc", solid: "grey zinc", salt: "zinc sulfate", colour: "colourless", hex: "#eef4f8", ion: "Zn²⁺", charge: 2 },
  Fe: { name: "iron", solid: "dark grey iron", salt: "iron(II) sulfate", colour: "pale green", hex: "#cfe6c0", ion: "Fe²⁺", charge: 2 },
  Cu: { name: "copper", solid: "red-brown copper", salt: "copper(II) sulfate", colour: "blue", hex: "#6fb0e6", ion: "Cu²⁺", charge: 2 },
  Ag: { name: "silver", solid: "silvery-grey silver", salt: "silver nitrate", colour: "colourless", hex: "#eef4f8", ion: "Ag⁺", charge: 1 },
  Cl: { name: "chlorine", salt: "potassium chloride", colour: "very pale green", hex: "#edf5da" },
  Br: { name: "bromine", salt: "potassium bromide", colour: "orange", hex: "#f0a04b" },
  I: { name: "iodine", salt: "potassium iodide", colour: "brown", hex: "#a8683a" },
};
const METAL_FILL: Record<string, string> = { Mg: "#c9ced4", Zn: "#aab2ba", Fe: "#7d8288", Cu: "#b5653a", Ag: "#d5d9dd" };

function Displace({ set }: { set: keyof typeof POWER }) {
  const order = POWER[set];
  const metal = set === "metals";
  const [a, setA] = useState(order[0]);
  const [b, setB] = useState(metal ? "Cu" : "Br");
  const works = order.indexOf(a) < order.indexOf(b);
  const [A, B] = [LOOK[a], LOOK[b]];
  const [tested, setTested] = useState(false);
  const pick = (f: (v: string) => void) => (v: string) => { setTested(false); f(v); };
  const start = metal ? B.hex : "#eef4f8";
  const end = metal ? (works ? A.hex : B.hex) : works ? B.hex : A.hex;
  const equation = metal ? (B.charge === 1 ? `${a} + 2Ag⁺ → ${A.ion} + 2Ag` : `${a} + ${B.ion} → ${A.ion} + ${b}`) : `${a}₂ + 2${b}⁻ → 2${a}⁻ + ${b}₂`;
  return (
    <>
      <Pick label={metal ? "Metal strip" : "Halogen added"} value={a} options={order.map((x) => ({ value: x, text: LOOK[x].name }))} onChange={pick(setA)} />
      <Pick label={metal ? "Salt solution" : "Potassium halide solution"} value={b} options={order.map((x) => ({ value: x, text: LOOK[x].salt }))} onChange={pick(setB)} />
      <svg className="sim-svg" viewBox="0 0 600 200" role="img" aria-label={tested ? (works ? "A reaction has happened" : "No reaction") : "Before mixing"}>
        <rect x="222" y="60" width="156" height="122" rx="6" fill={tested ? end : start} />
        <path d="M218 24V176a10 10 0 0 0 10 10H372a10 10 0 0 0 10-10V24" fill="none" stroke={C.ink} strokeWidth="3" />
        {metal ? (
          <>
            <rect x="280" y={tested ? 20 : -30} width="40" height="136" rx="3" fill={METAL_FILL[a]} stroke={C.ink} strokeWidth="1.5" className="sim-drop" />
            {tested && works && Array.from({ length: 24 }, (_, i) => <circle key={i} cx={278 + ((i * 29) % 45)} cy={70 + i * 3.6} r={4 + (i % 3)} fill={METAL_FILL[b]} stroke={C.ink} strokeWidth=".5" />)}
          </>
        ) : (
          !tested && <path d="M300 12c10 14 10 20 0 24-10-4-10-10 0-24" fill={A.hex} stroke={C.ink} strokeWidth="1.5" />
        )}
      </svg>
      <button type="button" className="btn btn-lime" onClick={() => setTested(!tested)}>{tested ? "Clean the beaker" : "Mix them"}</button>
      <Facts
        rows={
          !tested
            ? [["Predict first", `Is ${A.name} more reactive than ${B.name}?`]]
            : works
              ? [["Result", <b key="r">Reaction: {A.name} displaces {B.name}</b>], ["What you see", metal ? `The strip is coated with ${B.solid}. The solution goes from ${B.colour} to ${A.colour}.`.replace(/The solution goes from colourless to colourless\./, "The solution stays colourless.") : `The solution turns ${B.colour}, because ${B.name} has formed.`], ["Ionic equation", equation]]
              : [["Result", <b key="r">No reaction</b>], ["Why", a === b ? `${A.name[0].toUpperCase()}${A.name.slice(1)} cannot displace itself.` : `${A.name[0].toUpperCase()}${A.name.slice(1)} is less reactive than ${B.name}.`]]
        }
      />
    </>
  );
}
export const DisplaceMetals = () => <Displace set="metals" />;
export const DisplaceHalogens = () => <Displace set="halogens" />;

type Cell = { name: string; ions: [string, string]; cathode: string; anode: string; see: string; half: [string, string]; hex: string; minus: string; plus: string };
export const CELLS: Record<string, Cell> = {
  lead: { name: "Molten lead(II) bromide", ions: ["Pb²⁺", "Br⁻"], cathode: "Lead", anode: "Bromine", see: "Silvery-grey liquid metal at the cathode; red-brown vapour at the anode", half: ["Pb²⁺ + 2e⁻ → Pb", "2Br⁻ → Br₂ + 2e⁻"], hex: "#f3e2c4", minus: "#8b9097", plus: "#a5521f" },
  brine: { name: "Concentrated sodium chloride", ions: ["H⁺", "Cl⁻"], cathode: "Hydrogen", anode: "Chlorine", see: "Bubbles of colourless gas at the cathode; pale yellow-green gas at the anode", half: ["2H⁺ + 2e⁻ → H₂", "2Cl⁻ → Cl₂ + 2e⁻"], hex: "#e8f1f8", minus: "#ffffff", plus: "#dceba0" },
  acid: { name: "Dilute sulfuric acid", ions: ["H⁺", "OH⁻"], cathode: "Hydrogen", anode: "Oxygen", see: "Bubbles of colourless gas at both electrodes, with twice the volume at the cathode", half: ["2H⁺ + 2e⁻ → H₂", "4OH⁻ → O₂ + 2H₂O + 4e⁻"], hex: "#e8f1f8", minus: "#ffffff", plus: "#ffffff" },
  copperC: { name: "Copper(II) sulfate, graphite electrodes", ions: ["Cu²⁺", "OH⁻"], cathode: "Copper", anode: "Oxygen", see: "Red-brown solid on the cathode; bubbles at the anode; the blue colour fades", half: ["Cu²⁺ + 2e⁻ → Cu", "4OH⁻ → O₂ + 2H₂O + 4e⁻"], hex: "#a9d2f3", minus: "#b5653a", plus: "#ffffff" },
  copperCu: { name: "Copper(II) sulfate, copper electrodes", ions: ["Cu²⁺", "SO₄²⁻"], cathode: "Copper", anode: "Copper(II) ions (the anode dissolves)", see: "The cathode gains mass, the anode loses mass, and the solution stays blue", half: ["Cu²⁺ + 2e⁻ → Cu", "Cu → Cu²⁺ + 2e⁻"], hex: "#a9d2f3", minus: "#b5653a", plus: "" },
};
export function Electrolysis() {
  const [k, setK] = useState("lead");
  const [on, setOn] = useState(0);
  const c = CELLS[k];
  const ions = useRef<Ball[]>([]);
  const grown = useRef(0);
  const metalOut = c.cathode === "Lead" || c.cathode === "Copper";
  return (
    <>
      <Pick label="Electrolyte" value={k} options={Object.entries(CELLS).map(([value, x]) => ({ value, text: x.name }))} onChange={(v) => { grown.current = 0; setK(v); }} />
      <Pick label="Power supply" value={on} options={[{ value: 0, text: "Off" }, { value: 1, text: "On" }]} onChange={setOn} />
      <Stage
        label={`Electrolysis of ${c.name.toLowerCase()}, power ${on ? "on" : "off"}`}
        height={260}
        draw={(g, dt) => {
          if (!ions.current.length) ions.current = balls(20, 320, 120).map((b) => ({ ...b, x: b.x + 140, y: b.y + 110 }));
          if (on) grown.current = Math.min(1, grown.current + dt / 25);
          g.fillStyle = c.hex;
          g.fillRect(90, 92, 420, 156);
          g.strokeStyle = C.ink;
          g.lineWidth = 3;
          g.strokeRect(90, 60, 420, 190);
          g.fillStyle = "#fff";
          g.fillRect(88, 54, 424, 12);
          // Wires and electrodes: cathode on the left, anode on the right.
          g.beginPath();
          g.moveTo(150, 60); g.lineTo(150, 24); g.lineTo(270, 24); g.moveTo(330, 24); g.lineTo(450, 24); g.lineTo(450, 60);
          g.stroke();
          text(g, on ? "ON" : "OFF", 300, 30, 16);
          text(g, "Cathode −", 44, 80, 14, "center", C.blue);
          text(g, "Anode +", 554, 80, 14, "center", C.red);
          const wear = k === "copperCu" ? 8 * grown.current : 0;
          g.fillStyle = k === "copperCu" ? "#b5653a" : "#55575a";
          g.fillRect(139, 56, 22, 150);
          g.fillRect(439 + wear, 56, 22 - 2 * wear, 150);
          if (metalOut && k !== "lead") { g.fillStyle = c.minus; const w = 9 * grown.current; g.fillRect(139 - w, 96, w, 110); g.fillRect(161, 96, w, 110); }
          if (k === "lead") { g.fillStyle = c.minus; g.fillRect(92, 247 - 14 * grown.current, 120, 14 * grown.current); }
          ions.current.forEach((b, i) => {
            const plus = i % 2 === 0;
            if (on) {
              b.x += (plus ? -1 : 1) * 42 * dt;
              b.y += Math.sin(b.x / 14 + i) * 14 * dt;
              if (plus ? b.x < 176 : b.x > 424) { b.x = plus ? 300 + Math.random() * 115 : 185 + Math.random() * 115; b.y = 112 + Math.random() * 110; if (plus && k === "copperCu") b.x = 420; }
            } else move(b, dt * 20, 14, 176, 98, 424, 244);
            b.y = Math.max(108, Math.min(234, b.y));
            dot(g, b.x, b.y, 14, plus ? "#dbe8f7" : "#fbe3d3", plus ? C.blue : C.red);
            text(g, c.ions[plus ? 0 : 1], b.x, b.y + 4, 10);
          });
          if (on) {
            const bubbles = (x: number, fill: string, count: number) => { for (let i = 0; i < count; i++) { const y = 200 - ((grown.current * 2500 + i * 37) % 110); dot(g, x + (i % 2 ? 19 : -19) + Math.sin(i) * 4, y, 4, fill, C.grey); } };
            if (!metalOut) bubbles(150, c.minus, 12);
            if (c.plus) bubbles(450, c.plus, k === "acid" ? 6 : 9);
          }
        }}
      />
      <Facts rows={on ? [["At the cathode (−)", <b key="c">{c.cathode}</b>], ["At the anode (+)", <b key="a">{c.anode}</b>], ["What you see", c.see], ["Cathode half-equation", c.half[0]], ["Anode half-equation", c.half[1]]] : [["Predict first", "Which product forms at each electrode? Then switch on."]]} />
      <p className="sim-key">{k === "lead" ? "Only the two kinds of ion in the compound are present." : "For clarity, only the ions that react, or that move to that electrode, are drawn. Water supplies the H⁺ and OH⁻ ions in a salt solution."}</p>
    </>
  );
}

// Straight-chain alkanes: measured values up to C₄, then a standard formula.
export const boiling = (n: number) => (n < 5 ? [-162, -89, -42, -1][n - 1] : Math.round(1070 - Math.exp(6.98291 - 0.02013 * (14 * n + 2) ** (2 / 3)) - 273));
const FRACTIONS: [number, string, string][] = [[4, "Refinery gas", "heating and cooking"], [7, "Gasoline", "fuel for cars"], [10, "Naphtha", "chemical feedstock"], [15, "Kerosene", "jet fuel"], [20, "Diesel oil", "fuel for diesel engines"], [30, "Fuel oil", "fuel for ships and home heating"], [50, "Lubricating oil", "lubricants, waxes and polishes"], [99, "Bitumen", "making roads"]];
export function Column() {
  const [n, setN] = useState(8);
  const at = FRACTIONS.findIndex(([max]) => n <= max);
  const [, name, use] = FRACTIONS[at];
  const bp = boiling(n);
  return (
    <>
      <Slider label="Carbon atoms in the molecule" value={n} min={1} max={60} show={`${n}`} onChange={setN} />
      <svg className="sim-svg" viewBox="0 0 600 330" role="img" aria-label={`A molecule with ${n} carbon atoms leaves the column as ${name}`}>
        <defs><linearGradient id="sim-heat" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#dbe8f7" /><stop offset="1" stopColor="#f3b48c" /></linearGradient></defs>
        <rect x="170" y="8" width="130" height="314" rx="16" fill="url(#sim-heat)" stroke={C.ink} strokeWidth="2.5" />
        <text x="160" y="28" textAnchor="end" fontSize="15" fontWeight="800" fill={C.blue}>Cool</text>
        <text x="160" y="312" textAnchor="end" fontSize="15" fontWeight="800" fill={C.red}>Hot</text>
        {FRACTIONS.map(([, f], i) => (
          <g key={f}>
            <path d={`M300 ${28 + i * 39}h40`} stroke={i === at ? C.orange : C.grey} strokeWidth={i === at ? 7 : 4} />
            <text x="350" y={34 + i * 39} fontSize="16" fontWeight={i === at ? 900 : 600} fill={i === at ? C.ink : C.grey}>{f}</text>
          </g>
        ))}
        <circle className="sim-glide" r="11" fill={C.orange} stroke={C.ink} strokeWidth="2" style={{ transform: `translate(235px, ${28 + at * 39}px)` }} />
      </svg>
      <Facts rows={[["Formula (if an alkane)", sub(`C${n > 1 ? n : ""}H${2 * n + 2}`)], ["Boiling point", n < 5 ? deg(bp) : `about ${Math.round(bp / 10) * 10} °C`], ["Fraction", <b key="f">{name}</b>], ["Used for", use], ["Compared with smaller molecules", n < 11 ? "runny, evaporates easily, easy to light" : n < 31 ? "thicker, evaporates less easily" : "very thick, hardly evaporates, hard to light"]]} />
      <p className="sim-key">The cut-off sizes are approximate. Real fractions overlap, and books give slightly different ranges.</p>
    </>
  );
}
