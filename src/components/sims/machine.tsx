"use client";
import { useState } from "react";
import { C, Facts, Pick, Slider } from "./kit";

// Simulators for Computer Science topics 3 to 6: the CPU, memory, software, security and automated systems.

// Memory for the tiny program: four instructions, then the data they use.
const PROGRAM: (string | number)[] = ["LOAD 5", "ADD 6", "STORE 7", "STOP", "", 12, 30, 0];
type Cpu = { ram: (string | number)[]; pc: number; mar: string; mdr: string; cir: string; acc: string; at: number; stage: string; said: string; on: string[]; done: boolean };
export const START: Cpu = { ram: PROGRAM, pc: 0, mar: "", mdr: "", cir: "", acc: "", at: 0, stage: "Ready", said: "The program is in RAM. The PC holds 0, the address of the first instruction.", on: [], done: false };

export function tick(s: Cpu): Cpu {
  if (s.done) return s;
  const next = { ...s, at: s.at + 1 };
  const [op, arg] = s.cir.split(" ");
  switch (s.at) {
    case 0:
      return { ...next, stage: "Fetch", mar: String(s.pc), on: ["PC", "MAR"], said: `The address ${s.pc} is copied from the PC to the MAR.` };
    case 1:
      return { ...next, pc: s.pc + 1, on: ["PC"], said: `The PC goes up by one, to ${s.pc + 1}, ready for next time.` };
    case 2:
      return { ...next, mdr: String(s.ram[+s.mar]), on: ["MAR", "MDR", `r${s.mar}`], said: `The address bus carries ${s.mar} to RAM. The data bus brings the instruction back to the MDR.` };
    case 3:
      return { ...next, cir: s.mdr, on: ["MDR", "CIR"], said: "The instruction is copied from the MDR to the CIR." };
    case 4: {
      const means = { LOAD: `put the number at address ${arg} in the ACC`, ADD: `add the number at address ${arg} to the ACC`, STORE: `save the ACC at address ${arg}`, STOP: "end the program" }[op];
      return { ...next, stage: "Decode", on: ["CIR"], said: `The control unit decodes ${s.cir}: ${means}.` };
    }
    case 5:
      if (op === "STOP") return { ...next, stage: "Execute", on: [], done: true, said: `The program has finished. 12 + 30 = ${s.ram[7]} is stored at address 7.` };
      return { ...next, stage: "Execute", mar: arg, on: ["CIR", "MAR"], said: `The address ${arg} goes to the MAR.` };
    case 6:
      return op === "STORE"
        ? { ...next, mdr: s.acc, on: ["ACC", "MDR"], said: `The ${s.acc} in the ACC is copied to the MDR.` }
        : { ...next, mdr: String(s.ram[+arg]), on: ["MDR", `r${arg}`], said: `The number ${s.ram[+arg]} comes back along the data bus to the MDR.` };
    default: {
      const back = { ...next, at: 0 };
      if (op === "LOAD") return { ...back, acc: s.mdr, on: ["MDR", "ACC"], said: `${s.mdr} is copied to the ACC. This instruction is done.` };
      if (op === "ADD") return { ...back, acc: String(+s.acc + +s.mdr), on: ["MDR", "ACC"], said: `The ALU adds: ${s.acc} + ${s.mdr} = ${+s.acc + +s.mdr}. The answer goes in the ACC.` };
      return { ...back, ram: s.ram.map((v, i) => (i === +arg ? +s.mdr : v)), on: ["MDR", `r${arg}`], said: `${s.mdr} travels along the data bus and is written to address ${arg}.` };
    }
  }
}

export function Fde() {
  const [s, setS] = useState(START);
  const regs: [string, string][] = [["PC", String(s.pc)], ["MAR", s.mar], ["MDR", s.mdr], ["CIR", s.cir], ["ACC", s.acc]];
  return (
    <>
      <div className="sim-pair">
        <dl className="sim-slots" aria-label="Registers in the CPU">
          {regs.map(([k, v]) => <div key={k} className={s.on.includes(k) ? "is-now" : undefined}><dt>{k}</dt><dd>{v || "–"}</dd></div>)}
        </dl>
        <dl className="sim-slots" aria-label="RAM: address, then contents">
          {s.ram.map((v, i) => <div key={i} className={s.on.includes(`r${i}`) ? "is-now" : undefined}><dt>{i}</dt><dd>{v === "" ? "–" : v}</dd></div>)}
        </dl>
      </div>
      <p className="sim-key">Left: the registers in the CPU. Right: RAM, with each address and what it holds.</p>
      <Facts rows={[["Stage", <b key="s">{s.stage}</b>], ["What happened", s.said]]} />
      <div className="lab-actions">
        <button type="button" className="btn btn-lime" disabled={s.done} onClick={() => setS(tick(s))}>Next step</button>
        <button type="button" className="btn" onClick={() => setS(START)}>Start again</button>
      </div>
    </>
  );
}

const APPS = ["Browser", "Music", "Essay", "Game", "Email"];
type Mem = { ram: string[]; disk: string[]; swaps: number; said: string };
// ram is kept oldest-used first, so the first page is the one to move out.
export function openApp(m: Mem, app: string, room = 3): Mem {
  const rest = m.ram.filter((x) => x !== app);
  if (rest.length < m.ram.length) return { ...m, ram: [...rest, app], said: `${app} is already in RAM, so it opens at once.` };
  const back = m.disk.includes(app);
  const disk = m.disk.filter((x) => x !== app);
  if (rest.length < room) return { ...m, ram: [...rest, app], disk, said: `There is room in RAM, so ${app} is loaded.` };
  const [out, ...stay] = rest;
  return { ram: [...stay, app], disk: [...disk, out], swaps: m.swaps + 1, said: `RAM is full. ${out} hasn't been used for longest, so it moves to virtual memory. ${app} is ${back ? "swapped back" : "loaded"} into RAM.` };
}

export function Vmem() {
  const empty: Mem = { ram: [], disk: [], swaps: 0, said: "RAM is empty. Open a program." };
  const [m, setM] = useState(empty);
  const box = (x: number, name: string, room: number, list: string[], fill: string) => (
    <g>
      <text x={x + 125} y="24" textAnchor="middle" fontSize="24" fontWeight="800" fill={C.ink}>{name}</text>
      {Array.from({ length: room }, (_, i) => (
        <g key={i}>
          <rect x={x} y={36 + i * 46} width="250" height="40" rx="8" fill={list[i] ? fill : "#fff"} stroke={C.grey} strokeWidth="2" strokeDasharray={list[i] ? undefined : "5 5"} />
          <text x={x + 125} y={64 + i * 46} textAnchor="middle" fontSize="23" fontWeight="700" fill={C.ink}>{list[i] ?? "free"}</text>
        </g>
      ))}
    </g>
  );
  return (
    <>
      <div className="sim-pick" role="group" aria-label="Open or switch to a program">
        <span>Open or switch to</span>
        <div>{APPS.map((a) => <button key={a} type="button" aria-pressed={m.ram[m.ram.length - 1] === a} onClick={() => setM(openApp(m, a))}>{a}</button>)}</div>
      </div>
      <svg className="sim-svg" viewBox="0 0 600 185" role="img" aria-label={`In RAM: ${m.ram.join(", ") || "nothing"}. In virtual memory: ${m.disk.join(", ") || "nothing"}`}>
        {box(25, "RAM: 3 pages", 3, m.ram, "#cfe29a")}
        {box(325, "Virtual memory", 3, m.disk, "#f6c9a4")}
      </svg>
      <Facts rows={[["What happened", m.said], ["Slow swaps so far", <b key="s">{m.swaps}</b>]]} />
      <button type="button" className="btn" onClick={() => setM(empty)}>Restart the computer</button>
    </>
  );
}

const SIGNALS = [
  { name: "Key press", level: 2, does: "reads which key was pressed" },
  { name: "Printer out of paper", level: 1, does: "shows a message about the paper" },
  { name: "Hardware failure", level: 3, does: "saves what it can and warns the user" },
];
type Job = { line: number; saved: number | null; queue: number[]; now: number | null; said: string };
export function cycle(j: Job): Job {
  if (j.now !== null) {
    if (!j.queue.length) return { ...j, now: null, line: j.saved!, saved: null, said: `The ISR has finished. The saved state is restored, and the program carries on from line ${j.saved}.` };
  } else if (!j.queue.length) return { ...j, line: j.line + 1, said: `No interrupt is waiting, so the program goes on to line ${j.line + 1}.` };
  const top = j.queue.reduce((a, b) => (SIGNALS[b].level > SIGNALS[a].level ? b : a));
  const i = j.queue.indexOf(top);
  return {
    line: j.line,
    saved: j.saved ?? j.line,
    now: top,
    queue: j.queue.filter((_, k) => k !== i),
    said: `${j.saved === null ? `The current instruction is finished and the state at line ${j.line} is saved. ` : "The next interrupt is dealt with. "}The ISR for "${SIGNALS[top].name}" ${SIGNALS[top].does}.`,
  };
}

export function Interrupts() {
  const [j, setJ] = useState<Job>({ line: 1, saved: null, queue: [], now: null, said: "A program is running at line 1." });
  return (
    <>
      <div className="sim-pick" role="group" aria-label="Send an interrupt">
        <span>Send an interrupt</span>
        <div>{SIGNALS.map((s, i) => <button key={s.name} type="button" disabled={j.queue.includes(i)} onClick={() => setJ({ ...j, queue: [...j.queue, i], said: `"${s.name}" sends an interrupt. The CPU will see it after the current instruction.` })}>{s.name} (priority {s.level})</button>)}</div>
      </div>
      <Facts
        rows={[
          ["The CPU is running", <b key="r">{j.now === null ? `The program, line ${j.line}` : `ISR: ${SIGNALS[j.now].name}`}</b>],
          ["Saved state", j.saved === null ? "Nothing saved" : `Program at line ${j.saved}`],
          ["Interrupts waiting", j.queue.map((i) => SIGNALS[i].name).join(", ") || "None"],
          ["What happened", j.said],
        ]}
      />
      <button type="button" className="btn btn-lime" onClick={() => setJ(cycle(j))}>Next CPU cycle</button>
    </>
  );
}

const LINES = ['print("Hello")', "total = 5 + 3", "pritn(total)", 'print("Bye")'];
const FIXED = "print(total)";

export function Translator() {
  const [fixed, setFixed] = useState(false);
  const [how, setHow] = useState<"" | "interpreter" | "compiler">("");
  const code = LINES.map((l, i) => (fixed && i === 2 ? FIXED : l));
  const out = !how ? [] : fixed ? ["Hello", "8", "Bye"] : how === "interpreter" ? ["Hello", "Error on line 3: pritn is not known. Program stopped."] : ["Error report: line 3, pritn is not known. No executable file was made."];
  const ran = how && !fixed && how === "interpreter" ? 2 : how && fixed ? 4 : 0;
  return (
    <>
      <ol className="sim-code" aria-label="The program">
        {code.map((l, i) => <li key={i} className={how && !fixed && i === 2 ? "is-bad" : i < ran ? "is-done" : undefined}><code>{l}</code></li>)}
      </ol>
      <div className="lab-actions">
        <button type="button" className="btn btn-lime" onClick={() => setHow("interpreter")}>Run with an interpreter</button>
        <button type="button" className="btn btn-lime" onClick={() => setHow("compiler")}>Compile and run</button>
        <button type="button" className="btn" onClick={() => { setFixed(!fixed); setHow(""); }}>{fixed ? "Put the mistake back" : "Fix line 3"}</button>
      </div>
      {how && (
        <Facts
          rows={[
            ["Output", <span key="o">{out.map((l, i) => <code key={i} style={{ display: "block" }}>{l}</code>)}</span>],
            ["Lines that ran", `${ran} of 4`],
            ["What to notice", how === "interpreter" ? (fixed ? "Each line was translated and run in turn. Next time, every line is translated again." : "Lines 1 and 2 ran before the error was found.") : fixed ? "The whole program was translated once. The executable file can run again without the compiler." : "Nothing ran at all, not even line 1."],
          ]}
        />
      )}
    </>
  );
}

// A short made-up hash, only to show that any change to the contents changes the code.
export const hash = (s: string) => {
  let h = 2166136261;
  for (const c of s) h = Math.imul(h ^ c.charCodeAt(0), 16777619) >>> 0;
  return ((h ^ (h >>> 16)) & 0xffff).toString(16).toUpperCase().padStart(4, "0");
};
const PAY = [{ who: "Ann pays Ben", time: "10:02" }, { who: "Ben pays Cy", time: "10:14" }, { who: "Cy pays Dee", time: "10:29" }];
const blockHash = (i: number, n: number, prev: string) => hash(`${PAY[i].who} ${n} ${PAY[i].time} ${prev}`);
const chain = (amounts: number[]) => amounts.reduce<string[]>((a, n, i) => [...a, blockHash(i, n, a[i - 1] ?? "0000")], []);
const FIRST = [5, 2, 1];

export function Blockchain() {
  const [amounts, setAmounts] = useState(FIRST);
  // prev[i] is the previous hash written in block i when it was made.
  const [prev, setPrev] = useState(["0000", ...chain(FIRST).slice(0, 2)]);
  const now = amounts.map((n, i) => blockHash(i, n, prev[i]));
  const ok = prev.map((p, i) => i === 0 || p === now[i - 1]);
  const broken = ok.indexOf(false);
  return (
    <>
      <div className="sim-blocks">
        {PAY.map((p, i) => (
          <div key={i} className={ok[i] ? undefined : "is-bad"}>
            <b>Block {i + 1}</b>
            <span>{p.time}</span>
            <label>{p.who} <input type="number" min={0} max={99} value={amounts[i]} onChange={(e) => setAmounts(amounts.map((a, k) => (k === i ? Math.min(99, Math.max(0, +e.target.value)) : a)))} /></label>
            <span>Previous hash <code>{prev[i]}</code></span>
            <span>This hash <code>{now[i]}</code></span>
            <b className={ok[i] ? "sim-ok" : "sim-no"}>{ok[i] ? "Matches ✓" : "Does not match ✗"}</b>
          </div>
        ))}
      </div>
      <Facts rows={[["The chain", <b key="c" className={broken < 0 ? "sim-ok" : "sim-no"}>{broken < 0 ? (amounts.every((a, i) => a === FIRST[i]) ? "Unbroken" : "Matches here, but it is different from every other copy on the network, so it is rejected") : `Broken between block ${broken} and block ${broken + 1}`}</b>]]} />
      <div className="lab-actions">
        {broken > 0 && <button type="button" className="btn btn-lime" onClick={() => setPrev(prev.map((p, i) => (i === broken ? now[broken - 1] : p)))}>Repair block {broken + 1}</button>}
        <button type="button" className="btn" onClick={() => { setAmounts(FIRST); setPrev(["0000", ...chain(FIRST).slice(0, 2)]); }}>Start again</button>
      </div>
    </>
  );
}

const SETS = [{ value: "digits", text: "Digits 0–9", n: 10 }, { value: "lower", text: "Lower-case letters", n: 26 }, { value: "upper", text: "Capitals", n: 26 }, { value: "symbols", text: "Symbols", n: 32 }];
const BILLION = 1e9;
export const long = (s: number) => {
  if (s < 1) return "less than a second";
  for (const [n, u] of [[60, "second"], [60, "minute"], [24, "hour"], [365, "day"], [1000, "year"], [1000, "thousand year"], [1000, "million year"]] as [number, string][]) {
    if (s < n) return `about ${Math.round(s)} ${u}${Math.round(s) === 1 && !u.includes(" ") ? "" : "s"}`;
    s /= n;
  }
  return "billions of years or more";
};

export function Password() {
  const [use, setUse] = useState(["digits"]);
  const [len, setLen] = useState(6);
  const chars = SETS.filter((s) => use.includes(s.value)).reduce((a, s) => a + s.n, 0);
  const all = chars ** len;
  return (
    <>
      <div className="sim-pick" role="group" aria-label="Characters allowed">
        <span>Characters allowed</span>
        <div>{SETS.map((s) => <button key={s.value} type="button" aria-pressed={use.includes(s.value)} onClick={() => setUse(use.includes(s.value) ? (use.length > 1 ? use.filter((u) => u !== s.value) : use) : [...use, s.value])}>{s.text}</button>)}</div>
      </div>
      <Slider label="Length" value={len} min={3} max={16} show={`${len} characters`} onChange={setLen} />
      <Facts
        rows={[
          ["Different characters", String(chars)],
          ["Possible passwords", all < 1e15 ? `${chars} multiplied ${len} times = ${all.toLocaleString("en-GB")}` : `about 1 followed by ${Math.floor(Math.log10(all))} zeros`],
          ["Time to try them all at 1 billion a second", <b key="t">{long(all / BILLION)}</b>],
        ]}
      />
      <p className="sim-key">Real sites also lock an account after a few wrong tries. And a common word or a name is guessed first, however long it is.</p>
    </>
  );
}

export function Greenhouse() {
  const [low, setLow] = useState(18);
  const [out, setOut] = useState(12);
  const [temp, setTemp] = useState(15);
  const [log, setLog] = useState<string[]>([]);
  const high = low + 6;
  const act = temp < low ? "heat" : temp > high ? "open" : "none";
  const step = () => {
    // Each reading the air drifts towards the outside temperature; the heater or the open window changes it more.
    const next = Math.round((temp + (out - temp) * (act === "open" ? 0.4 : 0.15) + (act === "heat" ? 4 : 0)) * 10) / 10;
    setTemp(next);
    setLog([`${temp} °C: ${act === "heat" ? "too cold, heater on" : act === "open" ? "too hot, window open" : "in range, no action"}`, ...log].slice(0, 5));
  };
  return (
    <>
      <Slider label="Stored range" value={low} min={10} max={26} show={`${low} to ${high} °C`} onChange={setLow} />
      <Slider label="Weather outside" value={out} min={-5} max={40} show={`${out} °C`} onChange={setOut} />
      <svg className="sim-svg" viewBox="0 0 600 170" role="img" aria-label={`Inside it is ${temp} degrees. The heater is ${act === "heat" ? "on" : "off"} and the window is ${act === "open" ? "open" : "closed"}`}>
        <path d="M150,150 V80 L300,20 L450,80 V150 Z" fill={act === "heat" ? "#f9dfc8" : act === "open" ? "#cfe0f3" : "#e4efc9"} stroke={C.ink} strokeWidth="3" />
        <line x1="330" y1="32" x2={act === "open" ? 445 : 420} y2={act === "open" ? 20 : 68} stroke={C.blue} strokeWidth="7" strokeLinecap="round" />
        <rect x="175" y="112" width="60" height="30" rx="4" fill={act === "heat" ? C.orange : "#fff"} stroke={C.ink} strokeWidth="2" />
        <text x="205" y="104" textAnchor="middle" fontSize="21" fontWeight="700" fill={C.ink}>Heater</text>
        <text x="345" y="122" textAnchor="middle" fontSize="36" fontWeight="800" fill={C.ink}>{temp} °C</text>
      </svg>
      <Facts
        rows={[
          ["Sensor reads", `${temp} °C`],
          ["Microprocessor", act === "heat" ? `${temp} is below ${low}` : act === "open" ? `${temp} is above ${high}` : `${temp} is between ${low} and ${high}`],
          ["Signal to an actuator", <b key="a">{act === "heat" ? "Switch the heater on" : act === "open" ? "Open the window" : "None: no action"}</b>],
          ["Last readings", <span key="l">{log.length ? log.map((l, i) => <span key={i} style={{ display: "block" }}>{l}</span>) : "None yet"}</span>],
        ]}
      />
      <button type="button" className="btn btn-lime" onClick={step}>Take the next reading</button>
    </>
  );
}

const ASK: Record<string, string> = { flat: "Is a tyre soft when you press it?", noise: "Does it make a grinding noise when you pedal?", rub: "Does the wheel stop quickly when you spin it by hand?" };
const RULES: { if: Record<string, boolean>; then: string; fact: string }[] = [
  { if: { flat: true }, then: "The tyre needs air", fact: "A soft tyre has more contact with the road, so there is more friction." },
  { if: { flat: false, noise: true }, then: "The chain needs cleaning and oil", fact: "A dry or dirty chain grinds as it moves." },
  { if: { flat: false, noise: false, rub: true }, then: "A brake is rubbing on the wheel", fact: "A wheel that turns freely should spin for several seconds." },
  { if: { flat: false, noise: false, rub: false }, then: "No fault found: ask a bike shop", fact: "The knowledge base has no other fault for these answers." },
];
export const infer = (a: Record<string, boolean>) => RULES.find((r) => Object.entries(r.if).every(([k, v]) => a[k] === v));

export function Expert() {
  const [a, setA] = useState<Record<string, boolean>>({});
  const hit = infer(a);
  const next = hit ? null : Object.keys(ASK).find((k) => !(k in a))!;
  const say = (r: Record<string, boolean>) => Object.entries(r).map(([k, v]) => `${{ flat: "tyre soft", noise: "grinding noise", rub: "wheel stops quickly" }[k]} = ${v ? "yes" : "no"}`).join(" AND ");
  return (
    <>
      {next ? (
        <div className="sim-pick" role="group" aria-label={ASK[next]}>
          <span aria-live="polite">Interface asks: {ASK[next]}</span>
          <div>
            <button type="button" onClick={() => setA({ ...a, [next]: true })}>Yes</button>
            <button type="button" onClick={() => setA({ ...a, [next]: false })}>No</button>
          </div>
        </div>
      ) : (
        <button type="button" className="btn" onClick={() => setA({})}>Start again</button>
      )}
      <Facts
        rows={[
          ["Your answers", Object.keys(a).length ? say(a) : "None yet"],
          ["Rule base", hit ? `IF ${say(hit.if)} THEN ${hit.then.toLowerCase()}` : `${RULES.filter((r) => Object.entries(a).every(([k, v]) => !(k in r.if) || r.if[k] === v)).length} rules could still match`],
          ["Knowledge base", hit ? hit.fact : "Facts are looked up when a rule matches"],
          ["Conclusion", <b key="c">{hit ? hit.then : "The inference engine needs another answer"}</b>],
        ]}
      />
    </>
  );
}
