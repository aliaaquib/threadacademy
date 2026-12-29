"use client";
import { useState } from "react";
import BubbleSortLab from "../labs/BubbleSortLab";
import LogicGateLab from "../labs/LogicGateLab";
import { Facts, Pick } from "./kit";

// Simulators for Computer Science topics 7 to 10: algorithms, arrays, databases and logic.

export const Bubble = BubbleSortLab;
export const Gates = LogicGateLab;

const LIST = [14, 3, 27, 8, 19, 42, 11, 35, 6, 23];

export function LinearSearch() {
  const [target, setTarget] = useState(19);
  const [i, setI] = useState(-1);
  const found = i >= 0 && LIST[i] === target;
  const over = found || i === LIST.length - 1;
  return (
    <>
      <Pick label="Search for" value={target} options={[14, 19, 23, 50].map((value) => ({ value, text: String(value) }))} onChange={(v) => { setTarget(v); setI(-1); }} />
      <ol className="sim-row" aria-label="The list">
        {LIST.map((v, k) => <li key={v} className={k === i ? (found ? "is-hit" : "is-now") : k < i ? "is-done" : undefined}><small>{k + 1}</small>{v}</li>)}
      </ol>
      <Facts
        rows={[
          ["This step", i < 0 ? "Start at index 1" : `Is List[${i + 1}] = ${target}? ${LIST[i]} = ${target} is ${found ? "TRUE" : "FALSE"}`],
          ["Comparisons", String(i + 1)],
          ["Result", <b key="r">{found ? `Found at index ${i + 1}` : over ? "Not found: every item has been checked" : "Still looking"}</b>],
        ]}
      />
      <div className="lab-actions">
        <button type="button" className="btn btn-lime" disabled={over} onClick={() => setI(i + 1)}>Check the next item</button>
        <button type="button" className="btn" onClick={() => setI(-1)}>Start again</button>
      </div>
    </>
  );
}

type Row = { line: number; vars: Record<string, string | number>; out?: string };
type Prog = { name: string; code: string[]; cols: string[]; run: () => Row[] };
// Each program is run for real, noting the line reached and the variables after it.
export const PROGRAMS: Prog[] = [
  {
    name: "FOR: total",
    code: ["Total ← 0", "FOR X ← 1 TO 3", "    Total ← Total + X", "NEXT X", "OUTPUT Total"],
    cols: ["Total", "X"],
    run() {
      const r: Row[] = [];
      let Total = 0;
      r.push({ line: 0, vars: { Total } });
      for (let X = 1; X <= 3; X++) {
        r.push({ line: 1, vars: { Total, X } });
        Total += X;
        r.push({ line: 2, vars: { Total, X } });
      }
      r.push({ line: 4, vars: { Total, X: 3 }, out: String(Total) });
      return r;
    },
  },
  {
    name: "WHILE: halving",
    code: ["N ← 20", "Count ← 0", "WHILE N > 3 DO", "    N ← DIV(N, 2)", "    Count ← Count + 1", "ENDWHILE", "OUTPUT Count"],
    cols: ["N", "Count", "N > 3"],
    run() {
      const r: Row[] = [];
      let N = 20;
      r.push({ line: 0, vars: { N } });
      let Count = 0;
      r.push({ line: 1, vars: { N, Count } });
      for (;;) {
        const go = N > 3;
        r.push({ line: 2, vars: { N, Count, "N > 3": go ? "TRUE" : "FALSE" } });
        if (!go) break;
        N = Math.floor(N / 2);
        r.push({ line: 3, vars: { N, Count } });
        Count++;
        r.push({ line: 4, vars: { N, Count } });
      }
      r.push({ line: 6, vars: { N, Count }, out: String(Count) });
      return r;
    },
  },
  {
    name: "REPEAT: count down",
    code: ["N ← 3", "REPEAT", "    OUTPUT N", "    N ← N - 1", "UNTIL N = 0", 'OUTPUT "Go"'],
    cols: ["N", "N = 0"],
    run() {
      const r: Row[] = [];
      let N = 3;
      r.push({ line: 0, vars: { N } });
      do {
        r.push({ line: 2, vars: { N }, out: String(N) });
        N--;
        r.push({ line: 3, vars: { N } });
        r.push({ line: 4, vars: { N, "N = 0": N === 0 ? "TRUE" : "FALSE" } });
      } while (N !== 0);
      r.push({ line: 5, vars: { N }, out: "Go" });
      return r;
    },
  },
  {
    name: "IF: highest mark",
    code: ["Marks ← 6, 9, 4", "Max ← Marks[1]", "FOR I ← 2 TO 3", "    IF Marks[I] > Max", "      THEN", "        Max ← Marks[I]", "    ENDIF", "NEXT I", "OUTPUT Max"],
    cols: ["Max", "I", "Marks[I] > Max"],
    run() {
      const r: Row[] = [{ line: 0, vars: {} }];
      const m = [6, 9, 4];
      let Max = m[0];
      r.push({ line: 1, vars: { Max } });
      for (let I = 2; I <= 3; I++) {
        r.push({ line: 2, vars: { Max, I } });
        const big = m[I - 1] > Max;
        r.push({ line: 3, vars: { Max, I, "Marks[I] > Max": big ? "TRUE" : "FALSE" } });
        if (big) {
          Max = m[I - 1];
          r.push({ line: 5, vars: { Max, I } });
        }
      }
      r.push({ line: 8, vars: { Max, I: 3 }, out: String(Max) });
      return r;
    },
  },
];

export function Trace() {
  const [p, setP] = useState(0);
  const [n, setN] = useState(0);
  const prog = PROGRAMS[p];
  const rows = prog.run();
  const seen = rows.slice(0, n);
  return (
    <>
      <Pick label="Program" value={p} options={PROGRAMS.map((x, value) => ({ value, text: x.name }))} onChange={(v) => { setP(v); setN(0); }} />
      <ol className="sim-code" aria-label="The program">
        {prog.code.map((l, i) => <li key={i} className={n && rows[n - 1].line === i ? "is-now" : undefined}><code>{l}</code></li>)}
      </ol>
      <div className="cms-table">
        <table>
          <caption>Trace table. A value is written only when it changes.</caption>
          <thead><tr><th scope="col">Line</th>{prog.cols.map((c) => <th key={c} scope="col">{c}</th>)}<th scope="col">OUTPUT</th></tr></thead>
          <tbody>
            {seen.length === 0 && <tr><td colSpan={prog.cols.length + 2}>Press Run the next line</td></tr>}
            {seen.map((r, i) => (
              <tr key={i}>
                <th scope="row">{r.line + 1}</th>
                {prog.cols.map((c) => <td key={c}>{i > 0 && seen[i - 1].vars[c] === r.vars[c] ? "" : r.vars[c] ?? ""}</td>)}
                <td>{r.out ?? ""}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="lab-actions">
        <button type="button" className="btn btn-lime" disabled={n === rows.length} onClick={() => setN(n + 1)}>Run the next line</button>
        <button type="button" className="btn" onClick={() => setN(0)}>Start again</button>
      </div>
    </>
  );
}

const GRID = [[72, 58, 81, 90], [49, 77, 65, 70], [88, 93, 54, 62]];

export function Array2d() {
  const [outer, setOuter] = useState<"Row" | "Col">("Row");
  const [n, setN] = useState(0);
  const byRow = outer === "Row";
  const at = (k: number): [number, number] => (byRow ? [Math.floor(k / 4), k % 4] : [k % 3, Math.floor(k / 3)]);
  const now = n ? at(n - 1) : null;
  const seen = Array.from({ length: n }, (_, k) => at(k));
  const code = byRow
    ? ["FOR Row ← 1 TO 3", "    FOR Col ← 1 TO 4", "        OUTPUT Marks[Row, Col]", "    NEXT Col", "NEXT Row"]
    : ["FOR Col ← 1 TO 4", "    FOR Row ← 1 TO 3", "        OUTPUT Marks[Row, Col]", "    NEXT Row", "NEXT Col"];
  return (
    <>
      <Pick label="Outer loop" value={outer} options={[{ value: "Row", text: "Row" }, { value: "Col", text: "Col" }]} onChange={(v) => { setOuter(v); setN(0); }} />
      <ol className="sim-code" aria-label="The program">{code.map((l, i) => <li key={i} className={n && i === 2 ? "is-now" : undefined}><code>{l}</code></li>)}</ol>
      <div className="cms-table">
        <table>
          <caption>Marks[1:3, 1:4]</caption>
          <thead><tr><th scope="col">Row</th>{[1, 2, 3, 4].map((c) => <th key={c} scope="col">Col {c}</th>)}</tr></thead>
          <tbody>
            {GRID.map((r, i) => (
              <tr key={i}>
                <th scope="row">{i + 1}</th>
                {r.map((v, j) => <td key={j} className={now && now[0] === i && now[1] === j ? "sim-here" : seen.some(([a, b]) => a === i && b === j) ? "sim-seen" : undefined}>{v}</td>)}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <Facts
        rows={[
          ["Counters", now ? `Row = ${now[0] + 1}, Col = ${now[1] + 1}` : "Not started"],
          ["Output so far", seen.map(([a, b]) => GRID[a][b]).join(", ") || "Nothing"],
        ]}
      />
      <div className="lab-actions">
        <button type="button" className="btn btn-lime" disabled={n === 12} onClick={() => setN(n + 1)}>Next element</button>
        <button type="button" className="btn" onClick={() => setN(0)}>Start again</button>
      </div>
    </>
  );
}

type Student = { StudentID: string; FirstName: string; Age: number; Form: string; Paid: boolean };
export const STUDENTS: Student[] = [
  { StudentID: "S001", FirstName: "Amina", Age: 15, Form: "10A", Paid: true },
  { StudentID: "S002", FirstName: "Leo", Age: 16, Form: "10B", Paid: false },
  { StudentID: "S003", FirstName: "Priya", Age: 15, Form: "10A", Paid: true },
  { StudentID: "S004", FirstName: "Omar", Age: 16, Form: "10A", Paid: false },
  { StudentID: "S005", FirstName: "Chloe", Age: 14, Form: "10B", Paid: true },
  { StudentID: "S006", FirstName: "Ben", Age: 14, Form: "10A", Paid: false },
];
const SHOW = { names: "FirstName, Age", all: "StudentID, FirstName, Age, Form, Paid", count: "COUNT(StudentID)", sum: "SUM(Age)" };
const WHERE: Record<string, (s: Student) => boolean> = {
  "": () => true,
  "Form = '10A'": (s) => s.Form === "10A",
  "Age >= 15": (s) => s.Age >= 15,
  "Paid = TRUE": (s) => s.Paid,
  "Form = '10A' AND Paid = TRUE": (s) => s.Form === "10A" && s.Paid,
  "Form = '10B' OR Age = 14": (s) => s.Form === "10B" || s.Age === 14,
};
const ORDER = ["", "FirstName ASC", "Age DESC"];
export function query(show: keyof typeof SHOW, where: string, order: string): { head: string[]; rows: string[][] } {
  const hit = STUDENTS.filter(WHERE[where]);
  if (show === "count") return { head: [SHOW.count], rows: [[String(hit.length)]] };
  if (show === "sum") return { head: [SHOW.sum], rows: [[String(hit.reduce((a, s) => a + s.Age, 0))]] };
  const head = SHOW[show].split(", ") as (keyof Student)[];
  if (order === "FirstName ASC") hit.sort((a, b) => a.FirstName.localeCompare(b.FirstName));
  if (order === "Age DESC") hit.sort((a, b) => b.Age - a.Age);
  return { head, rows: hit.map((s) => head.map((h) => (typeof s[h] === "boolean" ? String(s[h]).toUpperCase() : String(s[h])))) };
}

function Table({ caption, head, rows }: { caption: string; head: string[]; rows: string[][] }) {
  return (
    <div className="cms-table">
      <table>
        <caption>{caption}</caption>
        <thead><tr>{head.map((h) => <th key={h} scope="col">{h}</th>)}</tr></thead>
        <tbody>{rows.map((r, i) => <tr key={i}>{r.map((c, j) => <td key={j}>{c}</td>)}</tr>)}</tbody>
      </table>
    </div>
  );
}

export function Sql() {
  const [show, setShow] = useState<keyof typeof SHOW>("names");
  const [where, setWhere] = useState("");
  const [order, setOrder] = useState("");
  const single = show === "count" || show === "sum";
  const out = query(show, where, order);
  return (
    <>
      <Table caption="The Students table" {...query("all", "", "")} />
      <Pick label="SELECT" value={show} options={(Object.keys(SHOW) as (keyof typeof SHOW)[]).map((value) => ({ value, text: SHOW[value] }))} onChange={setShow} />
      <Pick label="WHERE" value={where} options={Object.keys(WHERE).map((value) => ({ value, text: value || "No condition" }))} onChange={setWhere} />
      <Pick label="ORDER BY" value={single ? "" : order} options={ORDER.map((value) => ({ value, text: value || "No order", off: single && value !== "" }))} onChange={setOrder} />
      <pre className="code-block" tabIndex={0} aria-label="Your query"><code>{[`SELECT ${SHOW[show]}`, "FROM Students", where && `WHERE ${where}`, !single && order && `ORDER BY ${order}`].filter(Boolean).join("\n")};</code></pre>
      <div aria-live="polite"><Table caption={`Output: ${out.rows.length} ${out.rows.length === 1 ? "row" : "rows"}`} {...out} /></div>
    </>
  );
}

export const CIRCUITS: { text: string; parts: [string, (a: number, b: number, c: number) => boolean][] }[] = [
  { text: "(A AND B) OR (NOT C)", parts: [["A AND B", (a, b) => !!(a & b)], ["NOT C", (_a, _b, c) => !c], ["X", (a, b, c) => !!(a & b) || !c]] },
  { text: "(A OR B) AND (NOT C)", parts: [["A OR B", (a, b) => !!(a | b)], ["NOT C", (_a, _b, c) => !c], ["X", (a, b, c) => !!(a | b) && !c]] },
  { text: "(A XOR B) AND C", parts: [["A XOR B", (a, b) => a !== b], ["X", (a, b, c) => a !== b && !!c]] },
  { text: "(A NAND B) XOR (B NOR C)", parts: [["A NAND B", (a, b) => !(a & b)], ["B NOR C", (_a, b, c) => !(b | c)], ["X", (a, b, c) => !(a & b) !== !(b | c)]] },
];

export function Circuit() {
  const [k, setK] = useState(0);
  const [on, setOn] = useState([0, 0, 0]);
  const { text, parts } = CIRCUITS[k];
  const x = parts[parts.length - 1][1](on[0], on[1], on[2]);
  return (
    <>
      <Pick label="Expression: X =" value={k} options={CIRCUITS.map((c, value) => ({ value, text: c.text }))} onChange={setK} />
      <div className="lab-circuit">
        <div className="lab-inputs is-row">
          {["A", "B", "C"].map((n, i) => (
            <button key={n} type="button" className="lab-bit" aria-pressed={!!on[i]} onClick={() => setOn(on.map((v, j) => (j === i ? 1 - v : v)))}>
              <small>Input {n}</small>
              <b>{on[i]}</b>
            </button>
          ))}
        </div>
        <div className={`lab-lamp${x ? " is-on" : ""}`} aria-live="polite">
          <span aria-hidden="true" />
          X = {+x}
        </div>
      </div>
      <div className="cms-table">
        <table>
          <caption>X = {text}</caption>
          <thead><tr>{["A", "B", "C", ...parts.map((p) => p[0])].map((h) => <th key={h} scope="col">{h}</th>)}</tr></thead>
          <tbody>
            {Array.from({ length: 8 }, (_, i) => {
              const v = [(i >> 2) & 1, (i >> 1) & 1, i & 1];
              return <tr key={i} className={v.every((b, j) => b === on[j]) ? "sim-here" : undefined}>{v.map((b, j) => <td key={j}>{b}</td>)}{parts.map(([n, f]) => <td key={n}>{+f(v[0], v[1], v[2])}</td>)}</tr>;
            })}
          </tbody>
        </table>
      </div>
    </>
  );
}
