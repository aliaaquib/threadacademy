"use client";

import { useState } from "react";
import { inBrackets, type Course, type Topic } from "@/lib/courses/types";
import { Chevron, SearchIcon } from "./icons";
import { authorHref } from "@/lib/authors";
import { matches as nameMatches } from "@/lib/i18n";
import KeyTermsList from "./KeyTermsList";

export type CourseMode = "notes" | "quiz" | "flashcards" | "key-terms";

// The study-mode tabs; each one lists the same topics, but a sub-topic opens its notes, quiz or flashcards.
// shortcut: assumes every sub-topic with notes also has a quiz and flashcards (true for 1.1); add per-sub-topic flags when one doesn't.
const modes = (course: Course): { mode: CourseMode; label: string; path: string; intro: string }[] => [
  { mode: "notes", label: "Notes", path: "", intro: course.intro },
  {
    mode: "quiz",
    label: "Quiz",
    path: "/quiz",
    intro: `Test yourself on any sub-topic of ${course.board} ${course.title}${inBrackets(course)} with quick self-marking quizzes. They cover the key facts so you can be sure you know everything.`,
  },
  {
    mode: "flashcards",
    label: "Flashcards",
    path: "/flashcards",
    intro: `Use active recall to memorise the key facts for any sub-topic of ${course.board} ${course.title}${inBrackets(course)} with flashcards.`,
  },
  { mode: "key-terms", label: "Key terms", path: "/key-terms", intro: "" },
];

export default function CourseNotes({ course, mode = "notes" }: { course: Course; mode?: CourseMode }) {
  const MODES = modes(course);
  const m = MODES.find((x) => x.mode === mode)!;
  const [open, setOpen] = useState<Set<number>>(new Set([1]));
  const [searching, setSearching] = useState(false);
  const [query, setQuery] = useState("");

  const q = query.trim().toLowerCase();
  const matches = (t: Topic) =>
    !q || [t.title, ...t.subtopics.map((s) => s.title)].some((x) => nameMatches(x, q)) || `${course.topicWord ?? "topic"} ${t.no ?? t.n} ${t.title}`.toLowerCase().includes(q) || t.subtopics.some((s) => `${s.no ?? s.code} ${s.title} ${(s.lessons ?? []).map((l) => l.title).join(" ")}`.toLowerCase().includes(q));
  const allTopics = course.papers.flatMap((p) => p.topics);
  const allOpen = allTopics.every((t) => open.has(t.n));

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
          {course.board}{course.code && ` · ${course.code}`}
        </p>
        <span className="course-icon" aria-hidden="true">{course.icon}</span>
        {/* The visible heading is short; the hidden words make each tab's H1 unique for search engines. */}
        <h1><span className="sr-only">{course.board} </span>{course.title}<span className="sr-only">{inBrackets(course)} {({ notes: "notes", quiz: "quizzes", flashcards: "flashcards", "key-terms": "key terms" } as const)[mode]}</span></h1>
        {course.author && (
          <a className="course-teacher" href={authorHref(course.author)} rel="author">
            <small>Written by</small>
            <b>{course.author.name}</b>
          </a>
        )}
      </header>

      <nav className="course-tabs" aria-label="Study modes">
        {MODES.map((t) => (
          <a key={t.mode} className="course-tab" href={course.href + t.path} aria-current={t.mode === mode ? "page" : undefined}>
            {t.label}
          </a>
        ))}
        {course.pastPapers && (
          <span className="course-tab is-soon" aria-disabled="true">
            Past papers <em>Soon</em>
          </span>
        )}
      </nav>

      {mode === "key-terms" ? <KeyTermsList course={course} /> : <>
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

      {course.papers.map((paper) => {
        const topics = paper.topics.filter(matches);
        if (!paper.topics.length && !q)
          return (
            <section className="paper" key={paper.title} aria-label={paper.title}>
              <p className="paper-tag">{paper.title}</p>
              <p className="paper-soon">Coming soon</p>
            </section>
          );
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
                        <b>{course.topicWord ?? "Topic"} {t.no ?? t.n}</b> - {t.title}
                      </span>
                    </button>
                    <ul className="subtopics" id={`topic-${t.n}`} hidden={!expanded} style={{ "--cols": t.subtopics.length > 4 ? 2 : t.subtopics.length } as React.CSSProperties}>
                      {t.subtopics.map((s) => {
                        const first = s.lessons?.find((l) => l.href);
                        const name = `${s.no ?? s.code} - ${s.title}`;
                        return (
                          <li key={s.code}>
                            {first ? (
                              <a href={first.href + m.path} className="sub-link">
                                <span className="sub-name" title={name}>{name}</span>
                                {s.tag && <em className="sub-tag">{s.tag}</em>}
                              </a>
                            ) : (
                              <span className="sub-link is-soon">
                                <span className="sub-name" title={name}>{name}</span>
                                <span className="sub-tags">
                                  {s.tag && <em className="sub-tag">{s.tag}</em>}
                                  <em className="sub-tag">Being written</em>
                                </span>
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
      {course.papers.every((p) => !p.topics.some(matches)) && <p className="finder-empty">No topics match &ldquo;{query.trim()}&rdquo;.</p>}
      </>}

      {course.faqs.length > 0 && <section className="paper course-faq" aria-labelledby="course-faq-h">
        <h2 className="paper-tag" id="course-faq-h">FAQs</h2>
        {course.faqs.map(([q, a]) => (
          // name groups the items so opening one closes the others
          <details name="course-faq" key={q}>
            <summary>
              {q}
              <Chevron />
            </summary>
            <p>{a}</p>
          </details>
        ))}
      </section>}
    </>
  );
}
