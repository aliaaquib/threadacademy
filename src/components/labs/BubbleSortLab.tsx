"use client";
import { useState } from "react";

const START = [5, 2, 8, 1, 9, 4];
const fresh = (list: number[]) => ({ list, i: 0, end: list.length - 1, swapped: false, pass: 1, steps: 0, done: false, said: "Press Next step to compare the first two numbers." });
type State = ReturnType<typeof fresh>;

// One comparison of bubble sort. Each pass moves the biggest number left to its place at the end.
export function step(s: State): State {
  if (s.done) return s;
  const list = [...s.list];
  const [x, y] = [list[s.i], list[s.i + 1]];
  const swap = x > y;
  if (swap) [list[s.i], list[s.i + 1]] = [y, x];
  let said = swap ? `${x} is bigger than ${y}, so they swap.` : `${x} is not bigger than ${y}, so they stay.`;
  const next = { ...s, list, i: s.i + 1, swapped: s.swapped || swap, steps: s.steps + 1 };
  if (next.i < next.end) return { ...next, said };
  if (!next.swapped || next.end === 1) return { ...next, done: true, said: `${said} No swaps are left to make, so the list is sorted after ${next.pass} passes.` };
  said += ` Pass ${next.pass} is over: ${list[next.end]} is now in its place.`;
  return { ...next, i: 0, end: next.end - 1, swapped: false, pass: next.pass + 1, said };
}

export default function BubbleSortLab() {
  const [s, setS] = useState(() => fresh(START));
  const top = Math.max(...s.list);

  return (
    <div className="lab">
      <ol className="lab-bars" aria-label="The list">
        {s.list.map((v, k) => (
          <li key={k} className={!s.done && (k === s.i || k === s.i + 1) ? "is-now" : k > s.end || s.done ? "is-sorted" : undefined}>
            <span style={{ height: `${(v / top) * 100}%` }} />
            <b>{v}</b>
          </li>
        ))}
      </ol>
      <p className="lab-result" aria-live="polite">
        {s.said}
        <span>
          Pass {s.pass} · {s.steps} comparisons
        </span>
      </p>
      <div className="lab-actions">
        <button type="button" className="btn btn-lime" disabled={s.done} onClick={() => setS(step(s))}>
          Next step
        </button>
        <button type="button" className="btn" onClick={() => setS(fresh(Array.from({ length: 6 }, () => 1 + Math.floor(Math.random() * 20))))}>
          New list
        </button>
      </div>
    </div>
  );
}
