"use client";

import { useEffect, useState } from "react";
import { NextUp } from "./Blocks";
import { NotesFeedback } from "./Interactive";
import { NotesBar, type SubTopicLink } from "./NotesChrome";
import { NotesButton, type NotesPopup } from "./Quiz";
import { LessonLd } from "../StructuredData";

// Flashcards for a sub-topic: one card at a time, tap to flip, then say how well you knew it.
// shortcut: ratings live only until the page is left (no accounts); keep them in localStorage if students ask.
export type Flashcard = { front: string; back: string };
type Rating = "learning" | "confident";

export function Flashcards({ id, title, backHref, current, topic, cards, next, notes }: {
  id: string;
  title: string;
  backHref: string;
  current: SubTopicLink;
  topic: { n: number; title: string; subtopics: SubTopicLink[] };
  cards: Flashcard[];
  next: { title: string; href?: string };
  notes?: NotesPopup;
}) {
  const all = cards.map((_, i) => i);
  const [deck, setDeck] = useState(all);
  const [at, setAt] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [rated, setRated] = useState<Record<number, Rating>>({});
  const card = deck[at];
  const finished = at >= deck.length;
  const confident = all.filter((i) => rated[i] === "confident").length;
  const learning = all.filter((i) => rated[i] === "learning");

  const rate = (r: Rating) => {
    if (finished) return;
    setRated((s) => ({ ...s, [card]: r }));
    setFlipped(false);
    setAt((a) => a + 1);
  };
  const start = (d: number[]) => {
    setDeck(d);
    setAt(0);
    setFlipped(false);
    scrollTo({ top: 0 });
  };

  // Space flips, left arrow is "Still learning", right arrow is "Confident". Typing in a field is left alone.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement;
      if (finished || e.metaKey || e.ctrlKey || e.altKey || t.closest("input, textarea, dialog")) return;
      if (e.key === " " && !t.closest("button, a")) {
        e.preventDefault();
        setFlipped((f) => !f);
      } else if (e.key === "ArrowLeft") rate("learning");
      else if (e.key === "ArrowRight") rate("confident");
    };
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  });

  const face = (side: "Front" | "Back", text: string, shown: boolean) => (
    <span className={`fc-face fc-${side.toLowerCase()}`} aria-hidden={!shown}>
      <span className="fc-n">
        {at + 1} of {deck.length}
      </span>
      <span className="fc-side">{side}</span>
      <span className="fc-text" lang="en">{text}</span>
      <em className="fc-hint">{side === "Front" ? "Tap card to flip" : "Tap card to flip back"}</em>
    </span>
  );

  return (
    <>
      <LessonLd kind="flashcards" code={current.code} title={current.title} notesHref={current.href} />
      <NotesBar backHref={backHref} backLabel="Back to the notes" current={current} topic={topic} progress={at / deck.length} progressLabel="Cards done" />
      <main id="main" className="quiz fc-page">
        <h1 className="sr-only">{title} flashcards</h1>
        <NotesButton backHref={backHref} current={current} notes={notes} />

        {!finished ? (
          <>
            <div className="fc" key={`${deck.length}-${at}`}>
              <button
                type="button"
                className={`fc-card${flipped ? " is-flipped" : ""}`}
                aria-label={flipped ? `Answer: ${cards[card].back}. Tap to show the question.` : `Question: ${cards[card].front}. Tap to show the answer.`}
                onClick={() => setFlipped(!flipped)}
              >
                {face("Front", cards[card].front, !flipped)}
                {face("Back", cards[card].back, flipped)}
              </button>
              <div className="fc-feedback">
                <NotesFeedback id={`${id}-card-${card + 1}`} title={`${title} flashcard ${card + 1}`} prompt={null} />
              </div>
            </div>
            <div className="fc-bar" role="group" aria-label="How well did you know it?">
              <button type="button" className="fc-rate is-learning" onClick={() => rate("learning")} aria-keyshortcuts="ArrowLeft">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <circle cx="12" cy="12" r="10" />
                  <path d="M16 16s-1.5-2-4-2-4 2-4 2M9 9h.01M15 9h.01" />
                </svg>
                Still learning
              </button>
              <button type="button" className="fc-flip" aria-label={flipped ? "Show the question" : "Show the answer"} aria-keyshortcuts="Space" onClick={() => setFlipped(!flipped)}>
                <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8M3 3v5h5M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16M16 16h5v5" />
                </svg>
              </button>
              <button type="button" className="fc-rate is-confident" onClick={() => rate("confident")} aria-keyshortcuts="ArrowRight">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <circle cx="12" cy="12" r="10" />
                  <path d="M8 14s1.5 2 4 2 4-2 4-2M9 9h.01M15 9h.01" />
                </svg>
                Confident
              </button>
            </div>
          </>
        ) : (
          <>
            <p className="quiz-endline">End of flashcards</p>
            <section className="quiz-end" aria-labelledby="fc-end-h">
              <div className="quiz-progress">
                <h2 id="fc-end-h">Your progress</h2>
                <p>
                  <b>
                    {confident} / {cards.length}
                  </b>{" "}
                  confident{learning.length > 0 && ` · ${learning.length} still learning`}
                </p>
                <span className="quiz-bar" aria-hidden="true">
                  <i style={{ width: `${(confident / cards.length) * 100}%` }} />
                </span>
                <NotesFeedback id={`${id}-flashcards`} title={`${title} flashcards`} prompt="Are these flashcards helpful?" />
              </div>
              <div className="quiz-next">
                {learning.length > 0 && (
                  <button type="button" className="quiz-restart" onClick={() => start(learning)}>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <circle cx="12" cy="12" r="10" />
                      <path d="M16 16s-1.5-2-4-2-4 2-4 2M9 9h.01M15 9h.01" />
                    </svg>
                    Review the {learning.length} still learning
                  </button>
                )}
                <button
                  type="button"
                  className="quiz-restart"
                  onClick={() => {
                    setRated({});
                    start(all);
                  }}
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
                    <path d="M3 3v5h5" />
                  </svg>
                  Restart all cards
                </button>
                <NextUp title={next.title} href={next.href} label="Next flashcards" />
              </div>
            </section>
          </>
        )}
      </main>
    </>
  );
}
