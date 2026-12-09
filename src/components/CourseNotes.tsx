"use client";

import { useEffect, useState } from "react";
import { COURSE, FAQS, LIVE_LESSONS, PAPERS, type Topic } from "@/lib/courses/igcseComputerScience";
import { ArrowRight, Chevron, SearchIcon } from "./icons";
import KeyTermsList from "./KeyTermsList";

export type CourseMode = "notes" | "quiz" | "flashcards" | "key-terms";

// The study-mode tabs; each one lists the same topics, but a sub-topic opens its notes, quiz or flashcards.
// shortcut: assumes every sub-topic with notes also has a quiz and flashcards (true for 1.1); add per-sub-topic flags when one doesn't.
const MODES: { mode: CourseMode; label: string; path: string; cta: string; intro: string }[] = [
  { mode: "notes", label: "Notes", path: "", cta: "Start learning", intro: COURSE.intro },
  {
    mode: "quiz",
    label: "Quiz",
    path: "/quiz",
    cta: "Start a quiz",
    intro: `Test yourself on any sub-topic of ${COURSE.board} ${COURSE.title} (${COURSE.code}) with quick self-marking quizzes. They cover the key facts so you can be sure you know everything.`,
  },
  {
    mode: "flashcards",
    label: "Flashcards",
    path: "/flashcards",
    cta: "Start flashcards",
    intro: `Use active recall to memorise the key facts for any sub-topic of ${COURSE.board} ${COURSE.title} (${COURSE.code}) with flashcards.`,
  },
  // Key terms is a glossary, not a sub-topic list, so its button resumes the notes like the Notes tab.
  { mode: "key-terms", label: "Key terms", path: "/key-terms", cta: "Start learning", intro: "" },
];

// Steps done per lesson, read from the progress the lesson page saves on this device.
function readDone(): Record<string, string[]> {
  const out: Record<string, string[]> = {};
  for (const l of LIVE_LESSONS) {
    try {
      out[l.id!] = JSON.parse(localStorage.getItem(`ta:lesson:${l.id}`) ?? "[]");
    } catch {
      out[l.id!] = [];
    }
  }
  return out;
}

// Where "Start learning" goes: the first step not yet done, in the first lesson not yet finished.
function resumeHref(done: Record<string, string[]>) {
  for (const l of LIVE_LESSONS) {
    const d = done[l.id!] ?? [];
    const step = l.steps!.find((s) => !d.includes(s));
    if (!step) continue;
    return d.length ? `${l.href}#${step}` : l.href!;
  }
  return LIVE_LESSONS[0].href!;
}

export default function CourseNotes({ mode = "notes" }: { mode?: CourseMode }) {
  const m = MODES.find((x) => x.mode === mode)!;
  const [done, setDone] = useState<Record<string, string[]>>({});
  const [open, setOpen] = useState<Set<number>>(new Set([1]));
  const [searching, setSearching] = useState(false);
  const [query, setQuery] = useState("");

  useEffect(() => setDone(readDone()), []);

  const q = query.trim().toLowerCase();
  const matches = (t: Topic) =>
    !q || `topic ${t.n} ${t.title}`.toLowerCase().includes(q) || t.subtopics.some((s) => `${s.code} ${s.title} ${(s.lessons ?? []).map((l) => l.title).join(" ")}`.toLowerCase().includes(q));
  const allTopics = PAPERS.flatMap((p) => p.topics);
  const allOpen = allTopics.every((t) => open.has(t.n));
  const started = Object.values(done).some((d) => d.length > 0);

  const toggle = (n: number) =>
    setOpen((o) => {
      const s = new Set(o);
      if (s.has(n)) s.delete(n);
      else s.add(n);
      return s;
    });

  return (
    <>
      <header className="course-card">
        <p className="course-tag">
          {COURSE.board} · {COURSE.code}
        </p>
        <span className="course-icon" aria-hidden="true">›_</span>
        {/* The visible heading is short; the hidden words make each tab's H1 unique for search engines. */}
        <h1><span className="sr-only">{COURSE.board} </span>{COURSE.title}<span className="sr-only"> ({COURSE.code}) {({ notes: "notes", quiz: "quizzes", flashcards: "flashcards", "key-terms": "key terms" } as const)[mode]}</span></h1>
        <a className="btn btn-raised course-cta" href={mode === "notes" || mode === "key-terms" ? resumeHref(done) : LIVE_LESSONS[0].href + m.path}>
          {(mode === "notes" || mode === "key-terms") && started ? "Continue learning" : m.cta}
          <ArrowRight />
        </a>
      </header>

      <nav className="course-tabs" aria-label="Study modes">
        {MODES.map((t) => (
          <a key={t.mode} className="course-tab" href={COURSE.href + t.path} aria-current={t.mode === mode ? "page" : undefined}>
            {t.label}
          </a>
        ))}
        <span className="course-tab is-soon" aria-disabled="true">
          Past papers <em>Soon</em>
        </span>
      </nav>

      {mode === "key-terms" ? <KeyTermsList /> : <>
      <div className="course-bar">
        <div className="course-tools">
          {searching ? (
            <label className="course-search">
              <SearchIcon />
              <input autoFocus type="text" inputMode="search" placeholder="Search topics" value={query} onChange={(e) => setQuery(e.target.value)} aria-label="Search topics" />
              <button type="button" aria-label="Close search" onClick={() => { setSearching(false); setQuery(""); }}>×</button>
            </label>
          ) : (
            <button type="button" className="course-tool" aria-label="Search topics" onClick={() => setSearching(true)}>
              <SearchIcon />
            </button>
          )}
          <button type="button" className="course-tool" onClick={() => setOpen(allOpen ? new Set() : new Set(allTopics.map((t) => t.n)))}>
            {allOpen ? "Collapse all" : "Expand all"}
            <span className={`cn-double${allOpen ? " is-up" : ""}`} aria-hidden="true"><Chevron /><Chevron /></span>
          </button>
        </div>
      </div>

      <p className="course-intro">{m.intro}</p>

      {PAPERS.map((paper) => {
        const topics = paper.topics.filter(matches);
        if (!topics.length) return null;
        return (
          <section className="paper" key={paper.title} aria-label={paper.title}>
            <p className="paper-tag">{paper.title}</p>
            <ul>
              {topics.map((t) => {
                const expanded = open.has(t.n) || !!q;
                return (
                  <li key={t.n} className={`topic${expanded ? " is-open" : ""}`}>
                    <button type="button" className="topic-row" aria-expanded={expanded} aria-controls={`topic-${t.n}`} onClick={() => toggle(t.n)}>
                      <Chevron />
                      <span>
                        <b>Topic {t.n}</b> - {t.title}
                      </span>
                    </button>
                    <ul className="subtopics" id={`topic-${t.n}`} hidden={!expanded} style={{ "--cols": t.subtopics.length } as React.CSSProperties}>
                      {t.subtopics.map((s) => {
                        const first = s.lessons?.find((l) => l.href);
                        const name = `${s.code} - ${s.title}`;
                        return (
                          <li key={s.code}>
                            {first ? (
                              <a href={first.href + m.path} className="sub-link">
                                <span className="sub-name" title={name}>{name}</span>
                                <em className="sub-tag is-live">Start</em>
                              </a>
                            ) : (
                              <span className="sub-link is-soon">
                                <span className="sub-name" title={name}>{name}</span>
                                <em className="sub-tag">Being written</em>
                              </span>
                            )}
                          </li>
                        );
                      })}
                    </ul>
                  </li>
                );
              })}
            </ul>
          </section>
        );
      })}
      {PAPERS.every((p) => !p.topics.some(matches)) && <p className="finder-empty">No topics match &ldquo;{query.trim()}&rdquo;.</p>}
      </>}

      <section className="paper course-faq" aria-labelledby="course-faq-h">
        <h2 className="paper-tag" id="course-faq-h">FAQs</h2>
        {FAQS.map(([q, a]) => (
          // name groups the items so opening one closes the others
          <details name="course-faq" key={q}>
            <summary>
              {q}
              <Chevron />
            </summary>
            <p>{a}</p>
          </details>
        ))}
      </section>
    </>
  );
}
