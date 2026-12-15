"use client";
import { useState } from "react";

const GATES: Record<string, { rule: string; out: (a: boolean, b: boolean) => boolean }> = {
  AND: { rule: "The output is 1 only when A and B are both 1.", out: (a, b) => a && b },
  OR: { rule: "The output is 1 when A or B (or both) is 1.", out: (a, b) => a || b },
  NOT: { rule: "The output is the opposite of the input.", out: (a) => !a },
  NAND: { rule: "NOT AND: the output is 0 only when A and B are both 1.", out: (a, b) => !(a && b) },
  NOR: { rule: "NOT OR: the output is 1 only when A and B are both 0.", out: (a, b) => !(a || b) },
  XOR: { rule: "The output is 1 when A and B are different.", out: (a, b) => a !== b },
};
const n = (x: boolean) => (x ? 1 : 0);

export default function LogicGateLab() {
  const [gate, setGate] = useState("AND");
  const [a, setA] = useState(false);
  const [b, setB] = useState(false);
  const [seen, setSeen] = useState<Set<string>>(new Set());
  const g = GATES[gate];
  const one = gate === "NOT";
  const out = g.out(a, b);
  const rows: [boolean, boolean][] = one ? [[false, false], [true, false]] : [[false, false], [false, true], [true, false], [true, true]];
  const key = (x: boolean, y: boolean) => `${gate}${n(x)}${one ? "" : n(y)}`;
  const set = (x: boolean, y: boolean) => {
    setA(x);
    setB(y);
    setSeen(new Set(seen).add(key(x, y)));
  };

  return (
    <div className="lab">
      <div className="lab-tabs" role="group" aria-label="Gate">
        {Object.keys(GATES).map((name) => (
          <button key={name} type="button" className="check-opt" aria-pressed={gate === name} onClick={() => setGate(name)}>
            {name}
          </button>
        ))}
      </div>
      <div className="lab-circuit">
        <div className="lab-inputs">
          <button type="button" className="lab-bit" aria-pressed={a} onClick={() => set(!a, b)}>
            <small>Input A</small>
            <b>{n(a)}</b>
          </button>
          {!one && (
            <button type="button" className="lab-bit" aria-pressed={b} onClick={() => set(a, !b)}>
              <small>Input B</small>
              <b>{n(b)}</b>
            </button>
          )}
        </div>
        <span className="lab-wire" aria-hidden="true" />
        <div className="lab-gate">{gate}</div>
        <span className="lab-wire" aria-hidden="true" />
        <div className={`lab-lamp${out ? " is-on" : ""}`} aria-live="polite">
          <span aria-hidden="true" />
          Output {n(out)}
        </div>
      </div>
      <p className="lab-rule">{g.rule}</p>
      <table className="lab-table">
        <caption>{gate} truth table. Flip the inputs to fill it in, or press a row.</caption>
        <thead>
          <tr>
            <th scope="col">A</th>
            {!one && <th scope="col">B</th>}
            <th scope="col">Output</th>
          </tr>
        </thead>
        <tbody>
          {rows.map(([x, y]) => {
            const now = a === x && (one || b === y);
            return (
            <tr key={key(x, y)} className={now ? "is-now" : undefined} onClick={() => set(x, y)}>
              <td>{n(x)}</td>
              {!one && <td>{n(y)}</td>}
              <td>{now || seen.has(key(x, y)) ? n(g.out(x, y)) : "?"}</td>
            </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
