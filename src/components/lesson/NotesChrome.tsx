"use client";

import { courseInfoAt } from "@/lib/courses/info";
import { useEffect, useRef, useState } from "react";
import { Chevron } from "../icons";
import LanguageToggle from "../LanguageToggle";

export type NoteInfo = { id: string; title: string; summary: string };
export type SubTopicLink = { code: string; title: string; href?: string };

const svg = { width: 20, height: 20, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": true } as const;

// The note nearest the top of the screen: the one the reader is on now.
function useActiveNote(ids: string[]) {
  const [active, setActive] = useState(ids[0]);
  useEffect(() => {
    const onScroll = () => {
      let current = ids[0];
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top < innerHeight * 0.35) current = id;
      }
      setActive(current);
    };
    onScroll();
    addEventListener("scroll", onScroll, { passive: true });
    return () => removeEventListener("scroll", onScroll);
  }, [ids]);
  return active;
}

const goTo = (id: string) => {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  history.replaceState(null, "", `#${id}`);
};

// Top bar: back to the course, switch sub-topic, and how far down the page the reader is.
// `progress` (0 to 1) replaces the scroll position, e.g. questions answered on a quiz.
export function NotesBar({ backHref, backLabel = "Back to the course", current, topic, progress: fixed, progressLabel = "Reading progress" }: {
  backHref: string;
  backLabel?: string;
  current: SubTopicLink;
  topic: { n: number; stage?: string; title: string; subtopics: SubTopicLink[] };
  progress?: number;
  progressLabel?: string;
}) {
  const [scrolled, setProgress] = useState(0);
  const progress = fixed ?? scrolled;
  const [open, setOpen] = useState(false);
  const menu = useRef<HTMLDivElement>(null);

  // "Continue learning" links to a note (#id); jump there once the page is ready, as the browser's own jump can land off.
  useEffect(() => {
    const target = location.hash && document.getElementById(decodeURIComponent(location.hash.slice(1)));
    if (target) requestAnimationFrame(() => target.scrollIntoView({ block: "start" }));
  }, []);

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - innerHeight;
      setProgress(max > 0 ? Math.min(1, scrollY / max) : 0);
    };
    onScroll();
    addEventListener("scroll", onScroll, { passive: true });
    return () => removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const close = (e: Event) => {
      if (e instanceof KeyboardEvent ? e.key === "Escape" : !menu.current?.contains(e.target as Node)) setOpen(false);
    };
    addEventListener("pointerdown", close);
    addEventListener("keydown", close);
    return () => {
      removeEventListener("pointerdown", close);
      removeEventListener("keydown", close);
    };
  }, [open]);

  return (
    <header className="notes-bar">
      <a className="notes-back" href={backHref} aria-label={backLabel}>
        <svg {...svg}>
          <path d="M19 12H5M12 19l-7-7 7-7" />
        </svg>
      </a>
      <div className="notes-switch" ref={menu}>
        <button type="button" aria-expanded={open} aria-haspopup="true" onClick={() => setOpen(!open)}>
          <span>{current.title}</span>
          <svg {...svg} width={16} height={16}>
            <path d="m7 15 5 5 5-5M7 9l5-5 5 5" />
          </svg>
        </button>
        {open && (
          <div className="notes-menu">
            <p className="notes-menu-topic">
              <small>{topic.stage && `${topic.stage} · `}{courseInfoAt(backHref).topicWord ?? "Topic"} {topic.n}</small>
              {topic.title}
            </p>
            <ul>
              {topic.subtopics.map((s) => (
                <li key={s.code}>
                  {s.href ? (
                    <a href={s.href} aria-current={s.code === current.code ? "page" : undefined}>
                      {s.code} - {s.title}
                    </a>
                  ) : (
                    <span>
                      {s.code} - {s.title} <em className="soon-tag">Being written</em>
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
      <span className="notes-progress" role="progressbar" aria-label={progressLabel} aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(progress * 100)}>
        <i style={{ width: `${progress * 100}%` }} />
      </span>
      <LanguageToggle />
    </header>
  );
}

// Left-hand contents: the note being read opens to show what it covers.
export function NotesContents({ notes }: { notes: NoteInfo[] }) {
  const active = useActiveNote(notes.map((n) => n.id));
  return (
    <nav className="notes-contents" aria-label="Contents">
      <p className="card-tag">Contents</p>
      <ol>
        {notes.map((n, i) => (
          <li key={n.id} className={n.id === active ? "is-active" : undefined}>
            <button type="button" onClick={() => goTo(n.id)} aria-current={n.id === active ? "true" : undefined}>
              <span className="note-num">{i + 1}</span>
              <span className="notes-contents-text">
                <b>{n.title}</b>
                {n.id === active && <small>{n.summary}</small>}
              </span>
              {n.id !== active && <Chevron />}
            </button>
          </li>
        ))}
      </ol>
    </nav>
  );
}

// The numbered list in the page header; each one jumps to its note.
export function NotesList({ notes }: { notes: NoteInfo[] }) {
  return (
    <ol className="notes-list">
      {notes.map((n, i) => (
        <li key={n.id}>
          <button type="button" onClick={() => goTo(n.id)}>
            <span className="note-num">{i + 1}</span>
            {n.title}
          </button>
        </li>
      ))}
    </ol>
  );
}

export function CopyLink() {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(location.href.split("#")[0]);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // clipboard blocked: nothing to copy to
    }
  };
  return (
    <button type="button" className="notes-copy" onClick={copy} aria-label={copied ? "Link copied" : "Copy link to these notes"}>
      {copied ? (
        <span>Copied</span>
      ) : (
        <svg {...svg}>
          <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
          <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
        </svg>
      )}
    </button>
  );
}
