"use client";

import { useContext, useEffect, useId, useRef, useState } from "react";
import { CONTACT_EMAIL } from "@/lib/site";
import { Lucide } from "../icons";
import { StepCtx, useProgress } from "./Progress";

// One teaching step. Its knot on the lesson thread is stitched once the step's check is answered correctly.
// One note card on a sub-topic page; answering its check correctly marks it done.
export function Note({ id, n, of, title, children }: { id: string; n: number; of: number; title: string; children: React.ReactNode }) {
  const { done } = useProgress();
  const finished = done.has(id);
  return (
    <section id={id} className={`note-card${finished ? " is-done" : ""}`} aria-labelledby={`${id}-h`}>
      <p className="card-tag">
        Note {n} of {of}
        {finished && <span className="note-done"> · ✓ Done</span>}
      </p>
      <h2 id={`${id}-h`}>{title}</h2>
      <StepCtx.Provider value={id}>{children}</StepCtx.Provider>
    </section>
  );
}

function useSolve(id: string) {
  const { done, mark } = useProgress();
  const step = useContext(StepCtx);
  const solve = () => {
    mark(id);
    if (step) mark(step);
  };
  return { solved: done.has(id), solve };
}

// Multiple-choice check with instant feedback. A wrong pick is greyed out and the learner tries again.
// save={false} (quick recall warm-ups): the answer is not kept, so it resets on refresh.
export function Check({ id, question, options, answer, explain, save = true }: { id: string; question: string; options: string[]; answer: number; explain: React.ReactNode; save?: boolean }) {
  const kept = useSolve(id);
  const [fresh, setFresh] = useState(false);
  const { solved, solve } = save ? kept : { solved: fresh, solve: () => setFresh(true) };
  const [wrong, setWrong] = useState<number[]>([]);
  const pick = (i: number) => (i === answer ? solve() : setWrong((w) => [...w, i]));
  const qid = useId();
  return (
    <div className="check" role="group" aria-labelledby={qid}>
      <p className="check-label">Check</p>
      <p className="check-q" id={qid}>{question}</p>
      <div className="check-options">
        {options.map((o, i) => {
          const state = solved && i === answer ? " is-right" : wrong.includes(i) && !solved ? " is-wrong" : solved ? " is-dim" : "";
          return (
            <button key={o} type="button" className={`check-opt${state}`} disabled={solved || wrong.includes(i)} aria-pressed={solved && i === answer} onClick={() => pick(i)}>
              {o}
            </button>
          );
        })}
      </div>
      <div className="check-feedback" aria-live="polite">
        {solved ? (
          <p className="is-right">
            <b>Correct.</b> {explain}
          </p>
        ) : wrong.length ? (
          <p className="is-wrong">
            <b>Not quite.</b> Have another go.
          </p>
        ) : null}
      </div>
    </div>
  );
}

// A worked example or chain of reasoning shown one step at a time, so students think about each step before seeing it.
export function StepByStep({ chain, title, steps, result }: { chain: boolean; title: string; steps: React.ReactNode[]; result: React.ReactNode }) {
  const [shown, setShown] = useState(1);
  const done = shown > steps.length;
  return (
    <div className={`worked${chain ? " chain" : ""}`}>
      <p className="worked-label">
        <Lucide name={chain ? "share" : "pen-line"} size={16} /> {chain ? "Chain of reasoning" : "Worked example"}
      </p>
      <p className="worked-title">{title}</p>
      <ol aria-live="polite">
        {steps.slice(0, shown).map((s, i) => (
          <li key={i}>{s}</li>
        ))}
      </ol>
      {done ? (
        <p className="worked-result">{result}</p>
      ) : (
        <div className="reveal-row">
          <button type="button" className="check-opt" onClick={() => setShown(shown + 1)}>
            {shown === steps.length ? (chain ? "Show the conclusion" : "Show the answer") : "Next step"}
          </button>
          <button type="button" className="reveal-all" onClick={() => setShown(steps.length + 1)}>
            Show all
          </button>
          <span className="reveal-count">
            Step {shown} of {steps.length}
          </span>
        </div>
      )}
    </div>
  );
}

const BASES = { binary: 2, denary: 10, hex: 16 };
const DIGITS = { binary: /^[01]+$/, denary: /^\d+$/, hex: /^[\da-f]+$/i };

// Type-in check for conversions. A binary answer with the right value but missing leading zeros isn't accepted, as in the exam.
export function NumberCheck({ id, question, answer, kind, bits = 8, explain }: { id: string; question: React.ReactNode; answer: string; kind: keyof typeof BASES; bits?: number; explain: React.ReactNode }) {
  const { solved, solve } = useSolve(id);
  const [value, setValue] = useState("");
  const [msg, setMsg] = useState<"wrong" | "invalid" | "short" | null>(null);
  const inputId = useId();

  const check = (e: React.FormEvent) => {
    e.preventDefault();
    const v = value.replace(/\s/g, "");
    if (!DIGITS[kind].test(v)) return setMsg("invalid");
    const n = parseInt(v, BASES[kind]);
    const target = parseInt(answer, BASES[kind]);
    if (n !== target) return setMsg("wrong");
    if (kind === "binary" && v.length < bits) return setMsg("short");
    setMsg(null);
    solve();
  };

  return (
    <form className="check" onSubmit={check}>
      <p className="check-label">Your turn</p>
      <label className="check-q" htmlFor={inputId}>{question}</label>
      <div className="check-row">
        <input
          id={inputId}
          className="check-input"
          inputMode={kind === "hex" ? "text" : "numeric"}
          autoComplete="off"
          spellCheck={false}
          placeholder={{ binary: "e.g. 00000000", denary: "e.g. 42", hex: "e.g. 3F" }[kind]}
          value={solved ? answer : value}
          readOnly={solved}
          onChange={(e) => {
            setValue(e.target.value);
            setMsg(null);
          }}
        />
        {!solved && <button type="submit" className="btn btn-lime">Check</button>}
      </div>
      <div className="check-feedback" aria-live="polite">
        {solved ? (
          <p className="is-right">
            <b>Correct.</b> {explain}
          </p>
        ) : msg === "invalid" ? (
          <p className="is-wrong">{{ binary: "Use only 0s and 1s.", denary: "Type a whole number, like 42.", hex: "Use only 0 to 9 and A to F." }[kind]}</p>
        ) : msg === "short" ? (
          <p className="is-wrong">
            <b>Right value, but write all {bits} bits.</b> Add zeros on the left until there are {bits} digits.
          </p>
        ) : msg === "wrong" ? (
          <p className="is-wrong">
            <b>Not quite.</b> Check each place value and try again.
          </p>
        ) : null}
      </div>
    </form>
  );
}

// "Key points" checklist; ticks are kept on this device.
// The last card on a notes page: key points to tick off (saved on this device), then what to read next.
export function Summary({ id, points, children }: { id: string; points: string[]; children?: React.ReactNode }) {
  const { done, mark } = useProgress();
  const keys = points.map((_, i) => `${id}:${i}`);
  const ticked = keys.filter((k) => done.has(k)).length;
  return (
    <section className="lesson-summary" aria-labelledby={`${id}-h`}>
      <p className="card-tag">End of notes</p>
      <h2 id={`${id}-h`}>
        <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="3" y="4" width="6" height="6" rx="1" />
          <path d="m3 17 2 2 4-4M13 6h8M13 12h8M13 18h8" />
        </svg>
        Key points to remember
      </h2>
      <ul>
        {points.map((p, i) => (
          <li key={keys[i]}>
            <label>
              <input type="checkbox" checked={done.has(keys[i])} onChange={(e) => mark(keys[i], e.target.checked)} />
              <span>{p}</span>
            </label>
          </li>
        ))}
      </ul>
      <div className="summary-tools">
        <button type="button" disabled={ticked === points.length} onClick={() => keys.forEach((k) => mark(k))}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="m3 7 2 2 4-4M3 17l2 2 4-4M13 6h8M13 12h8M13 18h8" />
          </svg>
          Tick all
        </button>
        <button type="button" disabled={ticked === 0} onClick={() => keys.forEach((k) => mark(k, false))}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
            <path d="M3 3v5h5" />
          </svg>
          Reset
        </button>
        <span className="sr-only" aria-live="polite">{ticked} of {points.length} ticked</span>
      </div>
      {children && <div className="summary-next">{children}</div>}
    </section>
  );
}

// Tap the bits to switch them on and off; the denary value adds up live.
export function BinaryExplorer({ bits = 8, start = 0 }: { bits?: number; start?: number }) {
  const places = Array.from({ length: bits }, (_, i) => 2 ** (bits - 1 - i));
  const [on, setOn] = useState(() => places.map((p) => (start & p) !== 0));
  const parts = places.filter((_, i) => on[i]);
  const total = parts.reduce((a, b) => a + b, 0);
  return (
    <figure className="binary-explorer">
      <div className="bx-grid" style={{ gridTemplateColumns: `repeat(${bits}, minmax(0, 1fr))` }}>
        {places.map((p) => (
          <span className="bx-place" key={`p${p}`}>{p}</span>
        ))}
        {places.map((p, i) => (
          <button
            key={`b${p}`}
            type="button"
            className={`bx-bit${on[i] ? " is-on" : ""}`}
            aria-pressed={on[i]}
            aria-label={`${p}s bit`}
            onClick={() => setOn((o) => o.map((v, j) => (j === i ? !v : v)))}
          >
            {on[i] ? 1 : 0}
          </button>
        ))}
      </div>
      <figcaption className="bx-sum" aria-live="polite">
        <span>{parts.length ? parts.join(" + ") : "0"}</span>
        <b>= {total}</b>
      </figcaption>
      <button type="button" className="bx-reset" onClick={() => setOn(places.map(() => false))}>
        Reset
      </button>
    </figure>
  );
}

// Key terms as a table with the definitions blurred: say each one in your head, then tap the row to check.
export function KeyTerms({ terms }: { terms: [string, string][] }) {
  const [shown, setShown] = useState<Set<number>>(new Set());
  const [open, setOpen] = useState(true);
  const all = shown.size === terms.length;
  const toggle = (i: number) =>
    setShown((s) => {
      const next = new Set(s);
      if (next.has(i)) next.delete(i);
      else next.add(i);
      return next;
    });
  return (
    <section className="terms" aria-labelledby="terms-h">
      <h2 id="terms-h" className="card-tag">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="5" y="3" width="14" height="18" rx="2" />
          <path d="M9 8h6M9 12h6M9 16h4" />
        </svg>
        Key terms
      </h2>
      <button type="button" className="terms-fold" aria-expanded={open} aria-controls="terms-body" aria-label={open ? "Hide key terms" : "Show key terms"} onClick={() => setOpen(!open)}>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="m6 15 6-6 6 6" />
        </svg>
      </button>
      <div id="terms-body" hidden={!open}>
        <div className="terms-table" role="table" aria-label="Key terms and their definitions">
          <div className="terms-row terms-headrow" role="row">
            <span role="columnheader">Term</span>
            <span role="columnheader">Definition</span>
          </div>
          {terms.map(([t, d], i) => (
            <button key={t} type="button" role="row" className={`terms-row${shown.has(i) ? " is-shown" : ""}`} aria-pressed={shown.has(i)} onClick={() => toggle(i)}>
              <span role="cell" className="terms-term">{t}</span>
              <span role="cell" className="terms-def">
                {shown.has(i) ? d : <><span aria-hidden="true">{d}</span><span className="sr-only">Tap to show the definition</span></>}
              </span>
            </button>
          ))}
          {shown.size === 0 && <p className="terms-hint" aria-hidden="true">Try to recall each definition, then tap it to check.</p>}
        </div>
        <button type="button" className="terms-all" onClick={() => setShown(all ? new Set() : new Set(terms.map((_, i) => i)))}>
          {all ? "Hide all" : "Show all"}
        </button>
      </div>
    </section>
  );
}

const FEEDBACK = [
  { value: "up", label: "These notes were helpful" },
  { value: "down", label: "These notes were not helpful" },
  { value: "issue", label: "Report a problem with these notes" },
] as const;

// "How were these notes?": thumbs are remembered on this device; the warning sign opens a problem report.
// shortcut: thumbs aren't sent anywhere yet (the site has no server); send them to a feedback service once there is one.
export function NotesFeedback({ id, title, prompt = "How were these notes?" }: { id: string; title: string; prompt?: string | null }) {
  const [reporting, setReporting] = useState(false);
  const key = `ta:feedback:${id}`;
  const [choice, setChoice] = useState<string | null>(null);
  useEffect(() => {
    try {
      setChoice(localStorage.getItem(key));
    } catch {
      // storage blocked: start with nothing chosen
    }
  }, [key]);
  const pick = (v: string) => {
    const next = choice === v ? null : v;
    setChoice(next);
    try {
      if (next) localStorage.setItem(key, next);
      else localStorage.removeItem(key);
    } catch {
      // storage blocked: the choice just isn't kept
    }
  };
  return (
    <div className="notes-feedback">
      {prompt && <p aria-live="polite">{choice ? "Thanks for telling us!" : prompt}</p>}
      <div>
        {FEEDBACK.map((f) => (
          <button
            key={f.value}
            type="button"
            aria-label={f.label}
            title={f.label}
            {...(f.value === "issue" ? { "aria-haspopup": "dialog" as const, onClick: () => setReporting(true) } : { "aria-pressed": choice === f.value, onClick: () => pick(f.value) })}
          >
            {f.value === "issue" ? (
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3" />
                <path d="M12 9v4M12 17h.01" />
              </svg>
            ) : (
              <svg className={f.value === "down" ? "is-down" : undefined} width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M7 10v12" />
                <path d="M15 5.88 14 10h5.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.76a2 2 0 0 0 1.79-1.11L12 2a3.13 3.13 0 0 1 3 3.88Z" />
              </svg>
            )}
          </button>
        ))}
      </div>
      <ReportDialog open={reporting} title={title} onClose={() => setReporting(false)} />
    </div>
  );
}

const PROBLEMS = [
  "Something is incorrect or missing",
  "The explanation is unclear",
  "The content doesn't match my course",
  "There is a spelling error",
  "Other (please give details below)",
];

// "Found a problem with these notes?": sends the report through the student's own email app.
// shortcut: uses email because the site has no server; post it to a form or feedback service once there is one.
function ReportDialog({ open, title, onClose }: { open: boolean; title: string; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  const [picked, setPicked] = useState<Set<string>>(new Set());
  const [details, setDetails] = useState("");

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) {
      setPicked(new Set());
      setDetails("");
      d.showModal();
    } else if (!open && d.open) d.close();
  }, [open]);

  const toggle = (p: string) =>
    setPicked((s) => {
      const next = new Set(s);
      if (next.has(p)) next.delete(p);
      else next.add(p);
      return next;
    });

  const ready = picked.size > 0 || details.trim() !== "";
  const send = () => {
    const body = [`Notes: ${title}`, `Page: ${location.href.split("#")[0]}`, "", ...[...picked].map((p) => `- ${p}`), "", details.trim()].join("\n").trim();
    location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(`Problem with notes: ${title}`)}&body=${encodeURIComponent(body)}`;
    onClose();
  };

  return (
    <dialog ref={ref} className="account-dialog report-dialog" aria-labelledby="report-title" onClose={onClose} onClick={(e) => e.target === ref.current && onClose()}>
      {open && (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (ready) send();
          }}
        >
          <div className="report-body">
            <button type="button" className="account-close" aria-label="Close" onClick={onClose}>
              ×
            </button>
            <h2 id="report-title">Found a problem with these notes?</h2>
            <fieldset>
              <legend className="sr-only">What is wrong?</legend>
              {PROBLEMS.map((p) => (
                <label key={p}>
                  <input type="checkbox" checked={picked.has(p)} onChange={() => toggle(p)} />
                  <span>{p}</span>
                </label>
              ))}
            </fieldset>
            <textarea value={details} onChange={(e) => setDetails(e.target.value)} placeholder="Any additional information?" aria-label="Any additional information?" rows={4} />
          </div>
          <div className="report-foot">
            <button type="button" className="report-cancel" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn btn-raised report-send" disabled={!ready}>
              Send to the team
            </button>
          </div>
        </form>
      )}
    </dialog>
  );
}
