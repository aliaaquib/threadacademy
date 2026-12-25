import { authorHref } from "@/lib/authors";
import { courseInfoAt } from "@/lib/courses/info";
import SiteFooter from "../SiteFooter";
import { Lucide } from "../icons";
import { LessonProgress } from "./Progress";
import { CopyLink, NotesBar, NotesContents, NotesList, type NoteInfo, type SubTopicLink } from "./NotesChrome";
import { LessonLd } from "../StructuredData";

// A sub-topic's notes on one page: top bar, contents on the left, a header card, then one card per note.
// shortcut: hand-written pages for now; the new CMS will store the same notes.
export function NotesPage({ id, subject, backHref, current, topic, minutes, notes, quizHref, flashcardsHref, children, end }: {
  id: string;
  subject: string;
  backHref: string;
  current: SubTopicLink;
  topic: { n: number; stage?: string; title: string; subtopics: SubTopicLink[] };
  minutes: number;
  notes: NoteInfo[];
  quizHref?: string;
  flashcardsHref?: string;
  children: React.ReactNode;
  // Shown across the full page width after the notes (key terms, end of notes).
  end?: React.ReactNode;
}) {
  const course = courseInfoAt(backHref);
  return (
    <>
      <LessonLd kind="notes" code={current.code} title={current.title} notesHref={current.href} />
      <NotesBar backHref={backHref} current={current} topic={topic} />
      <LessonProgress lesson={id}>
        <main id="main" className="notes">
          {/* The contents stay on screen only while the notes scroll past, not over the full-width section below. */}
          <div className="notes-cols">
            <aside className="notes-side">
              <NotesContents notes={notes} />
              <ul className="notes-more" aria-label="More ways to revise">
                <RevisionLinks quizHref={quizHref} flashcardsHref={flashcardsHref} />
                <li>
                  <a href={`${backHref}/key-terms`}>
                    <Lucide name="book-open" size={22} /> Key terms
                    <svg className="notes-more-go" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="m9 18 6-6-6-6" />
                    </svg>
                  </a>
                </li>
              </ul>
            </aside>
            <div className="notes-main">
              <header className="notes-head">
                <p className="card-tag"><a href={backHref} className="card-tag-link">{topic.stage ?? course.level} {subject}</a></p>
                <h1>
                  {current.code} - {current.title}
                </h1>
                <NotesList notes={notes} />
                <div className="notes-head-foot">
                  <span className="notes-time">
                    <Lucide name="timer" size={18} /> {minutes} min
                    {course.author && (
                      <>
                        <span aria-hidden="true">·</span>
                        <a href={authorHref(course.author)} rel="author" className="notes-author">By {course.author.name}</a>
                      </>
                    )}
                  </span>
                  <CopyLink />
                </div>
              </header>
              <hr className="notes-rule" />
              <div className="notes-body lesson-body" lang="en">{children}</div>
            </div>
          </div>
          {end && <div className="notes-body notes-end lesson-body" lang="en">{end}</div>}
        </main>
      </LessonProgress>
      <SiteFooter />
    </>
  );
}

// Quiz and flashcards links: in the side contents, and again beside "Next up" at the end of the notes.
function RevisionLinks({ quizHref, flashcardsHref }: { quizHref?: string; flashcardsHref?: string }) {
  return (
    <>
    <li>
      {quizHref ? (
        <a href={quizHref}>
          <QuizIcon /> Take a quiz
          <svg className="notes-more-go" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="m9 18 6-6-6-6" />
          </svg>
        </a>
      ) : (
        <span aria-disabled="true">
          <QuizIcon /> Take a quiz <em className="soon-tag">Soon</em>
        </span>
      )}
    </li>
    <li>
      {flashcardsHref ? (
        <a href={flashcardsHref}>
          <CardsIcon /> View flashcards
          <svg className="notes-more-go" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="m9 18 6-6-6-6" />
          </svg>
        </a>
      ) : (
        <span aria-disabled="true">
          <CardsIcon /> View flashcards <em className="soon-tag">Soon</em>
        </span>
      )}
    </li>
    </>
  );
}

// End of the notes: quiz and flashcards on the left, the next sub-topic on the right.
export function NextRow({ quizHref, flashcardsHref, children }: { quizHref?: string; flashcardsHref?: string; children?: React.ReactNode }) {
  return (
    <div className="next-row">
      <ul className="notes-more" aria-label="Revise this sub-topic">
        <RevisionLinks quizHref={quizHref} flashcardsHref={flashcardsHref} />
      </ul>
      {children}
    </div>
  );
}

function QuizIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5M9 18h6M10 22h4" />
    </svg>
  );
}

function CardsIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="8" y="8" width="14" height="14" rx="2" />
      <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
    </svg>
  );
}
