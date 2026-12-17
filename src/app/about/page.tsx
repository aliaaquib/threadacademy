import type { Metadata } from "next";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import { Silky } from "@/components/Silky";
import { ArrowRight } from "@/components/icons";
import { AAQUIB_ALI as A, authorHref, plainName } from "@/lib/authors";
import { COURSES } from "@/lib/courses";
import { pageMeta } from "@/lib/site";

export const metadata: Metadata = pageMeta(
  "About · Thread Academy",
  "Thread Academy gives every student free, clear lessons that follow the exam syllabus. Find out who writes them, how a lesson works and how you can help.",
  "/about",
);

const lessonCount = (c: (typeof COURSES)[number]) => c.papers.flatMap((p) => p.topics).flatMap((t) => t.subtopics).filter((s) => s.lessons?.some((l) => l.href)).length;

// The four parts of every lesson, shown with one running example.
const STEPS = [
  ["Quick recall", "How many bits are in one byte?", "A short warm-up on what you already know."],
  ["Notes", "Each binary column is worth double the one on its right.", "Small sections that cover one idea each, with worked examples."],
  ["Checks", "So what is 0101 in denary?", "Questions as you read, so you find a gap straight away."],
  ["Quiz and flashcards", "Now try 1100\u00a00011 on your own.", "Practice for later, to see what stayed in your memory."],
];

export default function AboutPage() {
  return (
    <>
      <SiteHeader />
      <main id="main" className="pg">
        <header className="pg-hero about-hero">
          <div>
            <h1>School subjects, explained so they make sense</h1>
            <p>Thread Academy is a free place to learn, one short lesson at a time. You don&rsquo;t need an account, and you don&rsquo;t need to pay.</p>
            <a className="btn btn-lime btn-lg" href="/subjects">
              Choose a subject
              <ArrowRight />
            </a>
          </div>
          <Silky width={360} />
        </header>

        <section className="about-why">
          <div>
            <h2>Why it exists</h2>
            <p>Good revision material often costs money, or it&rsquo;s spread across ten different websites. Some of it explains a hard idea with even harder words.</p>
            <p>We want any student, in any country, to be able to open one page and understand the topic. So every lesson starts with plain language and adds the technical words when the idea makes sense.</p>
          </div>
          <figure>
            <blockquote>&ldquo;I started Thread Academy to give every student free, clear lessons that follow the syllabus closely.&rdquo;</blockquote>
            <figcaption>
              <img src={A.photo} alt="" width={56} height={56} />
              <span>
                <a href={authorHref(A)}>{plainName(A)}</a>
                Teaches Cambridge Computer Science in Manas, Kyrgyzstan. Writes both computing courses and builds this website.
              </span>
            </figcaption>
          </figure>
        </section>

        <section className="about-lesson">
          <h2>One thread runs through every lesson</h2>
          <p>Each part leads to the next. Here it is with binary numbers.</p>
          <ol>
            <svg className="about-thread" viewBox="0 0 1000 60" preserveAspectRatio="none" aria-hidden="true">
              <path pathLength="1" d="M7 30C72 -8 200 -8 265 30S458 68 523 30S716 -8 781 30S920 62 996 26" />
            </svg>
            {STEPS.map(([name, example, text]) => (
              <li key={name}>
                <h3>{name}</h3>
                <p className="about-example">{example}</p>
                <p>{text}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="about-courses">
          <h2>What you can study now</h2>
          <div>
            {COURSES.filter(lessonCount).map((c) => (
              <a href={c.href} key={c.id}>
                <span>{c.board}</span>
                <b>{c.title}</b>
                <small>
                  {lessonCount(c)} lesson{lessonCount(c) === 1 ? "" : "s"}{c.code && ` · syllabus ${c.code}`}
                </small>
                <ArrowRight />
              </a>
            ))}
          </div>
          <p>
            More subjects are on the way. See them all on the <a className="text-link" href="/subjects">subjects page</a>.
          </p>
        </section>

        <section className="about-promises">
          <h2>What we promise</h2>
          <ul>
            <li>
              <b>Free to read.</b> Every lesson is open, with no sign-up.
            </li>
            <li>
              <b>No advertising trackers.</b> We don&rsquo;t sell your information. Our <a href="/privacy">privacy policy</a> has the details.
            </li>
            <li>
              <b>Mistakes get fixed.</b> If you find one and tell us, we&rsquo;ll check it and correct it.
            </li>
            <li>
              <b>Independent.</b> Thread Academy isn&rsquo;t run or approved by Cambridge or any other exam board.
            </li>
          </ul>
        </section>

        <section className="about-help">
          <h2>Help us write the next lesson</h2>
          <p>Do you know a subject well? Write with us. Found a mistake, or have an idea? Tell us.</p>
          <div className="closing-actions">
            <a className="btn btn-lime" href="/contribute">
              Become a contributor
            </a>
            <a className="btn" href="/contact">
              Contact us
            </a>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
