"use client";

import { useEffect, useRef, useState } from "react";
import { NextUp } from "./Blocks";
import { NotesFeedback } from "./Interactive";
import { NotesBar, NotesList, type NoteInfo, type SubTopicLink } from "./NotesChrome";
import { LessonProgress } from "./Progress";
import { Lucide } from "../icons";
import { LessonLd } from "../StructuredData";

// A sub-topic quiz: every question on one page, each marked as it is answered, with a running total at the end.
// shortcut: scores live only until the page is left (no accounts); keep them in localStorage if students ask.
export type QuizQuestion =
  | { kind: "match"; q: string; pairs: [string, string][] }
  // A string[] in `text` is a gap and lists the answers accepted for it. With `q`, the gaps sit under the question.
  | { kind: "gaps"; q?: string; text: (string | string[])[]; bank: string[] }
  | { kind: "choice"; q: string; options: string[]; answer: number[] }
  | { kind: "written"; q: string; scheme: string[] };

const marksFor = (q: QuizQuestion) =>
  q.kind === "match" ? q.pairs.length : q.kind === "gaps" ? q.text.filter((t) => typeof t !== "string").length : q.kind === "choice" ? q.answer.length : q.scheme.length;

type Done = (got: number) => void;

export function Quiz({ id, title, backHref, current, topic, questions, next, notes }: {
  id: string;
  title: string;
  backHref: string;
  current: SubTopicLink;
  topic: { n: number; title: string; subtopics: SubTopicLink[] };
  questions: QuizQuestion[];
  next: { title: string; href?: string };
  // The sub-topic's notes, opened in a pop-up from the book button so students can check without leaving.
  notes?: NotesPopup;
}) {
  const [scores, setScores] = useState<Record<number, number>>({});
  const [at, setAt] = useState(0);
  const [round, setRound] = useState(0);
  const total = questions.reduce((n, q) => n + marksFor(q), 0);
  const got = Object.values(scores).reduce((a, b) => a + b, 0);
  const answered = Object.keys(scores).length;
  const finished = at >= questions.length;
  const restart = () => {
    setScores({});
    setAt(0);
    setRound((r) => r + 1);
    scrollTo({ top: 0 });
  };

  const q = questions[at];
  const max = q ? marksFor(q) : 0;
  const mark = scores[at];
  const done: Done = (n) => setScores((s) => ({ ...s, [at]: n }));
  const foot: FootProps = { got: mark, max, onNext: () => {
      setAt((a) => a + 1);
      scrollTo({ top: 0 });
    } };

  return (
    <>
      <LessonLd kind="quiz" code={current.code} title={current.title} notesHref={current.href} />
      <NotesBar backHref={backHref} backLabel="Back to the notes" current={current} topic={topic} progress={answered / questions.length} progressLabel="Questions answered" />
      <main id="main" className="quiz">
        <h1 className="sr-only">{title} quiz</h1>
        <NotesButton backHref={backHref} current={current} notes={notes} />
        {q ? (
          <section key={`${round}-${at}`} className="quiz-card" aria-labelledby="quiz-n">
            <p className="quiz-n" id="quiz-n">
              {at + 1} of {questions.length}
            </p>
            {q.kind === "match" ? (
              <Match q={q} done={done} foot={foot} />
            ) : q.kind === "gaps" ? (
              <Gaps q={q} done={done} foot={foot} />
            ) : q.kind === "choice" ? (
              <Choice q={q} done={done} foot={foot} />
            ) : (
              <Written q={q} done={done} foot={foot} />
            )}
          </section>
        ) : null}

        {finished && (
          <>
            <p className="quiz-endline">End of quiz</p>
            <section className="quiz-end" aria-labelledby="quiz-end-h">
              <div className="quiz-progress">
                <h2 id="quiz-end-h">Your progress</h2>
                <p>
                  <b>
                    {got} / {total}
                  </b>{" "}
                  marks
                </p>
                <span className="quiz-bar" aria-hidden="true">
                  <i style={{ width: `${total ? (got / total) * 100 : 0}%` }} />
                </span>
                <NotesFeedback id={`${id}-quiz`} title={`${title} quiz`} prompt="Is this quiz helpful?" />
              </div>
              <div className="quiz-next">
                <button type="button" className="quiz-restart" onClick={restart}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
                    <path d="M3 3v5h5" />
                  </svg>
                  Restart quiz
                </button>
                <NextUp title={next.title} href={next.href} label="Next quiz" />
              </div>
            </section>
          </>
        )}
      </main>
    </>
  );
}

// The notes in a pop-up: the header card (subject, title, list of notes, reading time) then every note card.
function NotesDialog({ open, onClose, current, notes }: { open: boolean; onClose: () => void; current: SubTopicLink; notes: NotesPopup }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);
  return (
    <dialog ref={ref} className="notes-dialog" aria-label={`${current.code} ${current.title} notes`} onClose={onClose} onClick={(e) => e.target === e.currentTarget && onClose()}>
      <button type="button" className="notes-dialog-close" aria-label="Close the notes" onClick={onClose}>
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
          <path d="M18 6 6 18M6 6l12 12" />
        </svg>
      </button>
      <LessonProgress lesson={notes.lesson}>
        <div className="notes-dialog-body">
          <header className="notes-head">
            <p className="card-tag">{notes.subject}</p>
            <h2 className="notes-dialog-title">
              {current.code} - {current.title}
            </h2>
            <NotesList notes={notes.list} />
            <div className="notes-head-foot">
              <span className="notes-time">
                <Lucide name="timer" size={18} /> {notes.minutes} min
              </span>
            </div>
          </header>
          <hr className="notes-rule" />
          <div className="notes-body lesson-body" lang="en">{notes.body}</div>
        </div>
      </LessonProgress>
    </dialog>
  );
}

export type NotesPopup = { lesson: string; subject: string; minutes: number; list: NoteInfo[]; body: React.ReactNode };

// The book button on quizzes and flashcards: opens the sub-topic's notes in a pop-up (or goes to the notes page without them).
export function NotesButton({ backHref, current, notes }: { backHref: string; current: SubTopicLink; notes?: NotesPopup }) {
  const [reading, setReading] = useState(false);
  const [mod, setMod] = useState("⌘");
  // Cmd+\ (Ctrl+\ off a Mac) opens and closes the notes, as on the reference site.
  useEffect(() => {
    if (!notes) return;
    if (!/Mac|iPhone|iPad/.test(navigator.platform)) setMod("Ctrl");
    const onKey = (e: KeyboardEvent) => {
      if ((e.key === "\\" || e.code === "Backslash") && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setReading((r) => !r);
      }
    };
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, [notes]);
  return (
    <>
      <a
        className="quiz-notes"
        href={backHref}
        aria-label="Open notes"
        aria-haspopup={notes ? "dialog" : undefined}
        aria-keyshortcuts={notes ? "Meta+Backslash Control+Backslash" : undefined}
        onClick={(e) => {
          if (!notes) return;
          e.preventDefault();
          setReading(true);
        }}
      >
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M12 7v14M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z" />
        </svg>
        <span className="quiz-tip" aria-hidden="true">
          Open notes
          {notes && (
            <>
              <kbd>{mod}</kbd>
              <kbd>\</kbd>
            </>
          )}
        </span>
      </a>
      {notes && <NotesDialog open={reading} onClose={() => setReading(false)} current={current} notes={notes} />}
    </>
  );
}

type FootProps = { got?: number; max: number; onNext: () => void };
type Props<K extends QuizQuestion["kind"]> = { q: Extract<QuizQuestion, { kind: K }>; done: Done; foot: FootProps };

// One circle per mark; marks earned get a tick.
function Marks({ got = 0, max }: { got?: number; max: number }) {
  return (
    <span className="quiz-marks" aria-hidden="true">
      {Array.from({ length: max }, (_, i) => (
        <i key={i} className={i < got ? "is-got" : undefined}>
          {i < got && (
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
              <path d="M20 6 9 17l-5-5" />
            </svg>
          )}
        </i>
      ))}
    </span>
  );
}

// Before answering: the marks on offer and the question's own button. After: how it went, and Continue (Enter works too).
function Foot({ got, max, onNext, action, message }: FootProps & { action?: React.ReactNode; message?: string }) {
  const next = useRef<HTMLButtonElement>(null);
  const marked = got !== undefined;
  useEffect(() => {
    if (marked) next.current?.focus({ preventScroll: true });
  }, [marked]);
  if (!marked)
    return (
      <div className="quiz-foot">
        <p>
          <Marks max={max} /> {max} mark{max > 1 ? "s" : ""}
        </p>
        {action}
      </div>
    );
  const text = message ?? (got === max ? "Excellent work!" : got > 0 ? `Good effort: ${got} of ${max} marks.` : "Not quite this time.");
  const tone = message ? "is-note" : got === max ? "is-full" : got > 0 ? "is-part" : "is-none";
  return (
    <div className={`quiz-foot is-result ${tone}`}>
      <p aria-live="polite">
        <Marks got={got} max={max} /> {text}
      </p>
      <span className="quiz-foot-go">
        <button type="button" className="btn btn-raised quiz-go" ref={next} onClick={onNext}>
          Continue
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M20 4v7a4 4 0 0 1-4 4H4M9 10l-5 5 5 5" />
          </svg>
        </button>
      </span>
    </div>
  );
}

// Pick a term on the left, then its description on the right. A wrong pair flashes red and shakes, and that term
// loses its mark but can still be matched; the question ends once every pair is right.
function Match({ q, done, foot }: Props<"match">) {
  // A fixed shuffle (descriptions shifted by one) so the page renders the same on the server and in the browser.
  const order = q.pairs.map((_, i) => (i + 1) % q.pairs.length);
  const [sel, setSel] = useState<number | null>(null);
  const [solved, setSolved] = useState<number[]>([]);
  const [missed, setMissed] = useState<number[]>([]);
  const [bad, setBad] = useState<{ l: number; r: number } | null>(null);
  const pick = (r: number) => {
    if (sel === null) return;
    setSel(null);
    if (r === sel) {
      const next = [...solved, r];
      setSolved(next);
      if (next.length === q.pairs.length) done(q.pairs.length - missed.length);
      return;
    }
    if (!missed.includes(sel)) setMissed([...missed, sel]);
    setBad({ l: sel, r });
    navigator.vibrate?.(120);
    setTimeout(() => setBad(null), 600);
  };
  return (
    <>
      <p className="quiz-q" lang="en">{q.q}</p>
      <div className="quiz-match">
        {q.pairs.map((p, i) => {
          const r = order[i];
          const left = solved.includes(i) ? " is-right" : bad?.l === i ? " is-wrong is-shake" : sel === i ? " is-picked" : "";
          const right = solved.includes(r) ? " is-right" : bad?.r === r ? " is-wrong is-shake" : "";
          return (
            <div key={p[0]} className="quiz-match-row">
              <button type="button" className={`check-opt${left}`} aria-pressed={sel === i} disabled={solved.includes(i) || !!bad} onClick={() => setSel(sel === i ? null : i)}>
                {p[0]}
              </button>
              <button type="button" className={`check-opt${right}`} disabled={sel === null || solved.includes(r) || !!bad} onClick={() => pick(r)}>
                {q.pairs[r][1]}
              </button>
            </div>
          );
        })}
      </div>
      <p className="sr-only" aria-live="assertive">
        {bad ? "Not a match. Try again." : ""}
      </p>
      <Foot {...foot} />
    </>
  );
}

// Fill the gaps by typing, or tap words in the word bank to fill the next empty gap.
function Gaps({ q, done, foot }: Props<"gaps">) {
  const gaps = q.text.filter((t): t is string[] => typeof t !== "string");
  const [vals, setVals] = useState<string[]>(gaps.map(() => ""));
  const [bank, setBank] = useState(false);
  const [marked, setMarked] = useState<boolean[] | null>(null);
  const set = (g: number, v: string) => setVals((vs) => vs.map((x, j) => (j === g ? v : x)));
  const fill = (w: string) => {
    const g = vals.findIndex((v) => !v.trim());
    if (g >= 0) set(g, w);
  };
  const submit = () => {
    const m = gaps.map((acc, g) => acc.some((a) => a.toLowerCase() === vals[g].trim().toLowerCase()));
    setMarked(m);
    done(m.filter(Boolean).length);
  };
  let g = -1;
  const parts = q.text.map((t, i) => {
    if (typeof t === "string") return <span key={i}>{t}</span>;
    g += 1;
    const k = g;
    const state = marked ? (marked[k] ? " is-right" : " is-wrong") : "";
    return (
      <span key={i} className="quiz-gap-wrap">
        <input
          className={`quiz-gap${state}${q.q ? " is-block" : ""}`}
          value={vals[k]}
          onChange={(e) => set(k, e.target.value)}
          readOnly={!!marked}
          aria-label={`Gap ${k + 1}`}
          size={Math.max(8, ...gaps[k].map((a) => a.length + 2))}
          autoComplete="off"
          spellCheck={false}
        />
        {marked && !marked[k] && <small className="quiz-gap-fix">{gaps[k][0]}</small>}
      </span>
    );
  });
  return (
    <>
      {q.q && <p className="quiz-q" lang="en">{q.q}</p>}
      <p className={q.q ? "quiz-gaps is-block" : "quiz-q quiz-gaps"}>{parts}</p>
      <div className="quiz-bank">
        <label className="quiz-toggle">
          <input type="checkbox" role="switch" checked={bank} onChange={(e) => setBank(e.target.checked)} disabled={!!marked} />
          <span aria-hidden="true" />
          Show word bank
        </label>
        {bank && !marked && (
          <div className="quiz-words">
            {q.bank.map((w) => (
              <button key={w} type="button" disabled={vals.some((v) => v.trim().toLowerCase() === w.toLowerCase())} onClick={() => fill(w)}>
                {w}
              </button>
            ))}
          </div>
        )}
      </div>
      <Foot
        action={
          <button type="button" className="btn btn-raised quiz-go" disabled={!!marked || vals.every((v) => !v.trim())} onClick={submit}>
            Submit
          </button>
        }
        {...foot}
      />
    </>
  );
}

// One or more right answers; the button says how many to pick, then marks them.
function Choice({ q, done, foot }: Props<"choice">) {
  const need = q.answer.length;
  const [picked, setPicked] = useState<number[]>([]);
  const [marked, setMarked] = useState(false);
  const toggle = (i: number) => setPicked((p) => (need === 1 ? [i] : p.includes(i) ? p.filter((x) => x !== i) : [...p, i]));
  const check = () => {
    setMarked(true);
    const right = picked.filter((i) => q.answer.includes(i)).length;
    if (right < need) navigator.vibrate?.(120);
    done(right);
  };
  const ready = picked.length === need;
  return (
    <>
      <p className="quiz-q" lang="en">{q.q}</p>
      <div className={`quiz-options${q.options.length === 2 ? " is-pair" : ""}`} role="group">
        {q.options.map((o, i) => {
          const right = q.answer.includes(i);
          const state = marked ? (right ? " is-right" : picked.includes(i) ? " is-wrong is-shake" : " is-dim") : picked.includes(i) ? " is-picked" : "";
          return (
            <button key={o} type="button" className={`check-opt${state}`} aria-pressed={picked.includes(i)} disabled={marked} onClick={() => toggle(i)}>
              {o}
            </button>
          );
        })}
      </div>
      <Foot
        action={
          <button type="button" className="btn btn-raised quiz-go" disabled={marked || !ready} onClick={check}>
            {marked ? "Marked" : ready ? "Check" : `Select ${need} answer${need > 1 ? "s" : ""}`}
          </button>
        }
        {...foot}
      />
    </>
  );
}

// Long answer: write it, then tick each mark scheme point the answer made.
function Written({ q, done, foot }: Props<"written">) {
  const [text, setText] = useState("");
  const [ticks, setTicks] = useState<boolean[] | null>(null);
  const tick = (i: number) => {
    const next = ticks!.map((t, j) => (j === i ? !t : t));
    setTicks(next);
    done(next.filter(Boolean).length);
  };
  return (
    <>
      <p className="quiz-q" lang="en">{q.q}</p>
      <textarea className="quiz-text" value={text} onChange={(e) => setText(e.target.value)} placeholder="Type your answer here..." aria-label="Your answer" rows={3} readOnly={!!ticks} />
      {ticks && (
        <fieldset className="quiz-scheme">
          <legend>Mark scheme: tick each point your answer made</legend>
          {q.scheme.map((s, i) => (
            <label key={s}>
              <input type="checkbox" checked={ticks[i]} onChange={() => tick(i)} />
              <span>{s} (1 mark)</span>
            </label>
          ))}
        </fieldset>
      )}
      <Foot
        action={
          <button
            type="button"
            className="btn btn-raised quiz-go"
            disabled={!!ticks || !text.trim()}
            onClick={() => {
              setTicks(q.scheme.map(() => false));
              done(0);
            }}
          >
            Mark
          </button>
        }
        message={ticks && !ticks.some(Boolean) ? "Tick each point you made, then continue." : undefined}
        {...foot}
      />
    </>
  );
}
