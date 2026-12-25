"use client";

import { useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import { getLang, onLang, plain } from "@/lib/i18n";
import { inBrackets, type Course, type Topic } from "@/lib/courses/types";
import { Chevron, SearchIcon } from "./icons";

// Every key term in the course, gathered from the sub-topics, with a link to where each one is taught.
type Where = { topic: number; code: string; title: string; href?: string };
type Term = { term: string; def: string; where: Where[] };

function collect(TOPICS: Topic[]): Term[] {
  const byName = new Map<string, Term>();
  for (const { t, s } of TOPICS.flatMap((t) => t.subtopics.map((s) => ({ t, s })))) {
    const where = { topic: t.n, code: t.stage ? `${t.stage} · ${s.no}` : s.code, title: s.title, href: s.lessons?.find((l) => l.href)?.href };
    for (const [term, def] of s.terms ?? []) {
      const key = term.toLowerCase();
      const found = byName.get(key);
      if (found) found.where.push(where);
      else byName.set(key, { term, def, where: [where] });
    }
  }
  return [...byName.values()];
}
const inTopic = (t: Term, n: string) => t.where.some((w) => String(w.topic) === n);
const slug = (h: string) => `kt-${h.replace(/[^\p{L}\p{N}]+/gu, "-").toLowerCase()}`;
// The term as the reader sees it, so A-Z follows their language.
const shownAs = (t: Term) => plain(t.term) ?? t.term;

export default function KeyTermsList({ course }: { course: Course }) {
  const topics = useMemo(() => course.papers.flatMap((p) => p.topics), [course]);
  const lang = useSyncExternalStore(onLang, getLang, () => "en" as const);
  const TERMS = useMemo(() => collect(topics).sort((a, b) => shownAs(a).localeCompare(shownAs(b), lang)), [topics, lang]);
  // Only topics that have terms go in the filter.
  const TERM_TOPICS = topics.filter((t) => TERMS.some((x) => inTopic(x, String(t.n))));
  const [query, setQuery] = useState("");
  const [topic, setTopic] = useState("");
  const [group, setGroup] = useState<"az" | "topic">("az");
  const [testing, setTesting] = useState(false);
  const [revealed, setRevealed] = useState<Set<string>>(new Set());
  const [active, setActive] = useState("");
  const [taught, setTaught] = useState(""); // the term whose "Taught in" pop-up is open
  const lettersRef = useRef<HTMLElement>(null);
  // While a clicked letter smooth-scrolls, keep it lit instead of flicking through the letters passed on the way.
  const lockUntil = useRef(0);

  const q = query.trim().toLowerCase();
  const shown = TERMS.filter((t) => (!q || `${t.term} ${t.def} ${plain(t.term) ?? ""} ${plain(t.def) ?? ""}`.toLowerCase().includes(q)) && (!topic || inTopic(t, topic)));

  // A-Z groups by first letter; By topic groups by the sub-topic that teaches the term.
  const groups = new Map<string, Term[]>();
  for (const t of shown) {
    const keys = group === "az" ? [shownAs(t)[0].toUpperCase()] : t.where.map((w) => `${w.code} - ${w.title}`);
    for (const k of keys) groups.set(k, [...(groups.get(k) ?? []), t]);
  }
  const heads = [...groups.keys()].sort((a, b) => a.localeCompare(b, lang, { numeric: true }));
  const headKey = heads.join();

  // The lit letter is the last section whose top has scrolled up to the sticky letter bar.
  useEffect(() => {
    if (group !== "az") return;
    const list = headKey.split(",");
    const onScroll = () => {
      if (Date.now() < lockUntil.current) return;
      const line = (lettersRef.current?.getBoundingClientRect().bottom ?? 0) + 24;
      let current = list[0];
      for (const h of list) {
        const el = document.getElementById(slug(h));
        if (el && el.getBoundingClientRect().top <= line) current = h;
      }
      setActive(current);
    };
    onScroll();
    const onEnd = () => {
      lockUntil.current = 0;
      onScroll();
    };
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("scrollend", onEnd);
    return () => {
      removeEventListener("scroll", onScroll);
      removeEventListener("scrollend", onEnd);
    };
  }, [group, headKey]);

  // The "Taught in" pop-up closes on a tap outside it or on Escape.
  useEffect(() => {
    if (!taught) return;
    const onDown = (e: PointerEvent) => !(e.target as HTMLElement).closest(".kt-where") && setTaught("");
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setTaught("");
    addEventListener("pointerdown", onDown);
    addEventListener("keydown", onKey);
    return () => {
      removeEventListener("pointerdown", onDown);
      removeEventListener("keydown", onKey);
    };
  }, [taught]);

  const reveal = (term: string) =>
    setRevealed((s) => {
      const next = new Set(s);
      if (next.has(term)) next.delete(term);
      else next.add(term);
      return next;
    });

  return (
    <div className="kt">
      <div className="kt-bar">
        <label className="kt-search">
          <SearchIcon />
          <input type="text" inputMode="search" placeholder={`Search ${TERMS.length} key terms`} value={query} onChange={(e) => setQuery(e.target.value)} aria-label="Search key terms" />
        </label>
        <label className="kt-btn kt-topics">
          <select value={topic} onChange={(e) => setTopic(e.target.value)} aria-label="Topic">
            <option value="">All topics</option>
            {TERM_TOPICS.map((t) => (
              <option key={t.n} value={t.n}>
                {t.stage && `${t.stage} · `}{course.topicWord ?? "Topic"} {t.no ?? t.n} - {t.title}
              </option>
            ))}
          </select>
          <Chevron />
        </label>
        <div className="kt-group" role="group" aria-label="Group key terms by">
          <button type="button" aria-pressed={group === "az"} onClick={() => setGroup("az")}>A-Z</button>
          <button type="button" aria-pressed={group === "topic"} onClick={() => setGroup("topic")}>By topic</button>
        </div>
        <button
          type="button"
          className="kt-btn"
          aria-pressed={testing}
          onClick={() => {
            setTesting(!testing);
            setRevealed(new Set());
          }}
        >
          {testing ? "Show all" : "Test me"}
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            {testing ? (
              <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12ZM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z" />
            ) : (
              <path d="M9.9 4.2A9.6 9.6 0 0 1 12 4c6.5 0 10 8 10 8a17 17 0 0 1-2.2 3.2M6.6 6.6A16.6 16.6 0 0 0 2 12s3.5 8 10 8a9.7 9.7 0 0 0 5.4-1.6M2 2l20 20M14.1 14.1a3 3 0 0 1-4.2-4.2" />
            )}
          </svg>
        </button>
        {/* The browser's print dialog has "Save as PDF"; print styles hide everything but the list. */}
        <button type="button" className="kt-btn" onClick={() => print()}>
          Download PDF
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M12 15V3M7 10l5 5 5-5M5 21h14" />
          </svg>
        </button>
      </div>

      {group === "az" && heads.length > 0 && (
        <nav className="kt-letters" aria-label="Jump to letter" ref={lettersRef}>
          {heads.map((h) => (
            <a
              key={h}
              href={`#${slug(h)}`}
              aria-current={h === active ? "true" : undefined}
              onClick={() => {
                setActive(h);
                lockUntil.current = Date.now() + 1000;
              }}
            >
              {h}
            </a>
          ))}
        </nav>
      )}

      <h2 className="kt-print-title">
        {course.board} {course.title}{inBrackets(course)} key terms
      </h2>
      {testing && heads.length > 0 && <p className="kt-test-hint">Try to recall each definition, then tap it to check.</p>}
      {heads.length > 0 && (
        <div className="kt-list">
          {heads.map((h) => (
            <section key={h} className="kt-section" id={slug(h)} aria-labelledby={`${slug(h)}-h`}>
              <h2 id={`${slug(h)}-h`} className={group === "az" ? "kt-letter" : "kt-topic"}>{h}</h2>
              <dl>
                {groups.get(h)!.map((t) => {
                  const hidden = testing && !revealed.has(t.term);
                  return (
                    <div className="kt-row" key={t.term}>
                      <dt>{t.term}</dt>
                      {testing ? (
                        <dd>
                          <button type="button" className={`kt-reveal${hidden ? " is-hidden" : ""}`} aria-pressed={!hidden} onClick={() => reveal(t.term)}>
                            <span aria-hidden={hidden}>{t.def}</span>
                            {hidden && <span className="sr-only">Tap to show the definition of {t.term}</span>}
                          </button>
                        </dd>
                      ) : (
                        <dd>{t.def}</dd>
                      )}
                      {group === "az" && (
                        <dd className="kt-where">
                          <button
                            type="button"
                            className="kt-where-btn"
                            aria-expanded={taught === t.term}
                            aria-controls={`${slug(t.term)}-where`}
                            aria-label={`Where ${t.term} is taught: ${t.where.length} sub-topic${t.where.length > 1 ? "s" : ""}`}
                            onClick={() => setTaught(taught === t.term ? "" : t.term)}
                          >
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                              <path d="M12 7v14M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z" />
                            </svg>
                            {t.where.length}
                            <Chevron />
                          </button>
                          {taught === t.term && (
                            <div className="kt-where-pop" id={`${slug(t.term)}-where`}>
                              <p>Taught in</p>
                              <ul>
                                {t.where.map((w) => (
                                  <li key={w.code}>
                                    {w.href ? (
                                      <a href={w.href}>
                                        <span>{w.code}</span> {w.title}
                                      </a>
                                    ) : (
                                      <span className="is-soon">
                                        <span>{w.code}</span> {w.title}
                                      </span>
                                    )}
                                  </li>
                                ))}
                              </ul>
                            </div>
                          )}
                        </dd>
                      )}
                    </div>
                  );
                })}
              </dl>
            </section>
          ))}
        </div>
      )}
      {!heads.length && <p className="finder-empty">No key terms match &ldquo;{query.trim()}&rdquo;.</p>}
    </div>
  );
}
