import { Fragment } from "react";
import type { Metadata } from "next";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import { LinkedInIcon, Lucide } from "@/components/icons";
import { AuthorLd } from "@/components/StructuredData";
import { AAQUIB_ALI as A, authorHref, plainName } from "@/lib/authors";
import { COURSE_INFO } from "@/lib/courses/info";
import { pageMeta } from "@/lib/site";

const NAME = plainName(A);

export const metadata: Metadata = pageMeta(`${NAME} · Thread Academy`, `${NAME}, ${A.role}. ${A.summary}`, authorHref(A));

const COURSES = COURSE_INFO.filter((c) => c.author === A);
// From the blog on aaquibali.com, newest first.
const ARTICLES = [
  ["I built a language model out of 40 sentences", "Nov 2026", "a-language-model-in-40-sentences"],
  ["Big-O notation in plain English", "Sep 2026", "big-o-notation-plain-english"],
  ["How AI actually works", "Sep 2026", "how-ai-actually-works"],
];

export default function AuthorPage() {
  return (
    <>
      <AuthorLd author={A} />
      <SiteHeader />
      <main id="main" className="author-page">
        <header className="author-top">
          {A.photo ? (
            <img className="author-photo" src={A.photo} alt={NAME} width={60} height={60} />
          ) : (
            <span className="author-photo" aria-hidden="true">{A.initials}</span>
          )}
          <div>
            <h1>{NAME}</h1>
            <p>{A.headline}</p>
          </div>
          <div className="author-socials">
            {A.website && (
              <a className="author-social is-website" href={A.website} target="_blank" rel="me noopener" aria-label={`${NAME}'s portfolio`} title="Portfolio">
                <Lucide name="globe" />
              </a>
            )}
            {A.linkedin && (
              <a className="author-social is-linkedin" href={A.linkedin} target="_blank" rel="me noopener" aria-label={`${NAME} on LinkedIn`} title="LinkedIn">
                <LinkedInIcon />
              </a>
            )}
          </div>
        </header>
        <p>I teach Cambridge Computer Science in Manas, Kyrgyzstan, and I built Thread Academy. My background is in Computer Science and Mathematics education, and I spend most of my time teaching, building or writing.</p>
        <p>I started Thread Academy to give every student free, clear lessons that follow the syllabus closely.</p>

        <h2>What I write here</h2>
        <p>
          I write the{" "}
          {COURSES.map((c, i) => (
            <Fragment key={c.id}>
              {i > 0 && (i === COURSES.length - 1 ? " and " : ", ")}
              <a className="author-link" href={c.href}>
                {c.board} {c.title}
              </a>
            </Fragment>
          ))}{" "}
          {COURSES.length > 1 ? "courses" : "course"} here. Every lesson comes with instant checks, worked examples, a quiz and flashcards.
        </p>

        <h2>Experience</h2>
        <ul className="author-list">
          <li>
            <span>
              <b>Computer Science teacher</b>
              {A.school}, Manas
            </span>
            <small>2023 to now</small>
          </li>
        </ul>

        <h2>How I teach</h2>
        <p>I start with plain language and leave the technical words until the idea makes sense. When I teach recursion, for example, I skip the long set-up and just say: stand between two mirrors.</p>
        <p>In class I use projects, problem solving and questions that students explore for themselves. I teach Python, web development and computational thinking, and I show students how AI really works, without the hype.</p>

        <h2>What I build</h2>
        <p>I look for real problems that teachers and students have, then build practical tools to solve them. Thread Academy is the biggest so far: I design it, develop it and write for it. I&rsquo;m most interested in AI, web development and making learning clearer and easier to reach.</p>

        <h2>Articles</h2>
        <ul className="author-list">
          {ARTICLES.map(([title, date, slug]) => (
            <li key={slug}>
              <a href={`${A.website}/blog/${slug}`} target="_blank" rel="me noopener">
                {title}
              </a>
              <small>{date}</small>
            </li>
          ))}
        </ul>

        <h2>Get in touch</h2>
        <p>
          You can find my projects and writing on{" "}
          <a className="author-link" href={A.website} target="_blank" rel="me noopener">
            aaquibali.com
          </a>
          , or message me on{" "}
          <a className="author-link" href={A.linkedin} target="_blank" rel="me noopener">
            LinkedIn
          </a>
          .
        </p>
      </main>
      <SiteFooter />
    </>
  );
}
