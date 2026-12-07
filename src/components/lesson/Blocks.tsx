import { Lucide } from "../icons";

// Blocks for a sub-topic's notes page (see NotesPage): quick recall, notes with instant checks, worked examples,
// exam corner, key terms, key points, next up.
export function Recall({ children }: { children: React.ReactNode }) {
  return (
    <section className="recall" aria-labelledby="recall-h">
      <h2 id="recall-h">
        <Lucide name="bulb" size={18} /> Quick recall
      </h2>
      <p className="recall-note">Warm up with what you already know. No notes!</p>
      <div className="recall-items">{children}</div>
    </section>
  );
}

export function Callout({ kind, title, children }: { kind: "tip" | "mistake"; title?: string; children: React.ReactNode }) {
  return (
    <aside className={`callout callout-${kind}`}>
      <p className="callout-title">
        {kind === "mistake" ? (
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
            <circle cx="12" cy="12" r="10" />
            <path d="M12 7v6M12 17h.01" />
          </svg>
        ) : (
          <Lucide name="bulb" size={16} />
        )}
        {title ?? (kind === "tip" ? "Tip" : "Common mistake")}
      </p>
      {children}
    </aside>
  );
}

export function WorkedExample({ title, steps, result }: { title: string; steps: React.ReactNode[]; result: React.ReactNode }) {
  return (
    <div className="worked">
      <p className="worked-label">
        <Lucide name="pen-line" size={16} /> Worked example
      </p>
      <p className="worked-title">{title}</p>
      <ol>
        {steps.map((s, i) => (
          <li key={i}>{s}</li>
        ))}
      </ol>
      <p className="worked-result">{result}</p>
    </div>
  );
}

export function ExamCorner({ children }: { children: React.ReactNode }) {
  return (
    <section className="exam" aria-labelledby="exam-h">
      <h2 id="exam-h">
        <Lucide name="award" size={20} /> Exam corner
      </h2>
      {children}
    </section>
  );
}

// An exam-style question; the mark scheme stays hidden until the learner has had a go.
export function ExamQuestion({ question, marks, scheme, note }: { question: React.ReactNode; marks: number; scheme: React.ReactNode[]; note?: React.ReactNode }) {
  return (
    <div className="exam-q">
      <p>
        {question} <span className="exam-marks">[{marks} mark{marks > 1 ? "s" : ""}]</span>
      </p>
      <details>
        <summary>Show mark scheme</summary>
        <ul>
          {scheme.map((s, i) => (
            <li key={i}>{s}</li>
          ))}
        </ul>
        {note && <p className="exam-note">{note}</p>}
      </details>
    </div>
  );
}

// The next sub-topic, as a raised card at the very end of the notes.
export function NextUp({ title, href, label = "Next up" }: { title: string; href?: string; label?: string }) {
  const body = (
    <>
      <span>
        <b>{title}</b>
        <small>{label}</small>
      </span>
      {href ? (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="m9 18 6-6-6-6" />
        </svg>
      ) : (
        <em className="soon-tag">Being written</em>
      )}
    </>
  );
  return href ? (
    <a className="next-up" href={href}>{body}</a>
  ) : (
    <div className="next-up is-soon">{body}</div>
  );
}
