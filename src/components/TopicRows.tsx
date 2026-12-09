"use client";

import { useState } from "react";
import { LIVE_SUBJECTS, SUBJECTS, subjectHref } from "@/lib/subjects";
import { ArrowRight } from "./icons";
import ContributeDialog from "./ContributeDialog";
import AccountPrompt, { type AccountAsk } from "./AccountPrompt";
import { WRITING_SUBJECTS, writingNote } from "@/lib/writing";

export default function TopicRows() {
  const [contribute, setContribute] = useState<string | null>(null);
  const [note, setNote] = useState<AccountAsk>(null);
  return (
    <section className="topics" aria-labelledby="topics-title">
      <h2 id="topics-title">Every grade, every chapter, one clear path.</h2>
      <ul className="pill-grid">
        {SUBJECTS.map((s) => (
          <li key={s.name}>
            {LIVE_SUBJECTS.includes(s.name) ? (
              <a className="topic-pill" style={{ background: s.tint }} href={subjectHref(s.name)}>
                <i aria-hidden="true">{s.icon}</i>
                {s.name}
              </a>
            ) : WRITING_SUBJECTS.includes(s.name) ? (
              <button type="button" className="topic-pill is-soon" style={{ background: s.tint }} aria-haspopup="dialog" onClick={() => setNote(writingNote(s.name))}>
                <i aria-hidden="true">{s.icon}</i>
                {s.name}
              </button>
            ) : (
              // Subjects without lessons yet ask for contributors, like on /subjects.
              <button type="button" className="topic-pill is-soon" style={{ background: s.tint }} aria-haspopup="dialog" onClick={() => setContribute(s.name)}>
                <i aria-hidden="true">{s.icon}</i>
                {s.name}
              </button>
            )}
          </li>
        ))}
      </ul>
      {/* Phones show only the first 5 pills (3 + 2), so the button says "Show all". */}
      <a className="btn topics-all" href="/subjects">
        <span className="desk-only">Explore all subjects</span>
        <span className="phone-only">Show all subjects</span>
        <ArrowRight />
      </a>
      <ContributeDialog subject={contribute} onClose={() => setContribute(null)} />
      <AccountPrompt ask={note} onClose={() => setNote(null)} />
    </section>
  );
}
