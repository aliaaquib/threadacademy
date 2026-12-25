import type { Metadata } from "next";
import { pageMeta } from "@/lib/site";
import { inBrackets, type CourseInfo } from "./types";

// Search titles and descriptions for the course pages, using the words students search for ("revision notes", the syllabus code).
// Google cuts titles near 60 characters and descriptions near 160, so each takes the longest wording that fits, or the last one.
const fit = (max: number, ...options: string[]) => options.find((o) => o.length <= max) ?? options[options.length - 1];

/** "IGCSE Economics 0455": the first code when a course has two. */
const withCode = (c: CourseInfo) => [c.level, c.title, c.code.split(" / ")[0]].filter(Boolean).join(" ");

type Lesson = { slug: string; title: string; description: string; stage?: string; exam?: boolean };

export function lessonMeta(c: CourseInfo, kind: "notes" | "quiz" | "flashcards", { slug, title, description, stage, exam }: Lesson): Metadata {
  // The stage stays in every version: Stages 7 and 9 share some lesson titles.
  const end = stage ? ` ${stage}` : "";
  const long = ` · ${withCode(c)}${end}`;
  const short = ` · ${c.level} ${c.title}${end}`;
  const href = `${c.href}/${slug}`;
  if (kind === "notes") {
    return pageMeta(
      fit(60, `${title} revision notes${long}`, `${title} notes${long}`, `${title} notes${short}`, `${title}${short}`),
      fit(160, `${description} Free ${c.level} ${c.title}${inBrackets(c)} revision notes with ${exam ? "exam-style questions" : "a quiz and flashcards"}.`, `${description} Free ${c.level} ${c.title} revision notes.`, description),
      href,
    );
  }
  const what = `${title} ${kind} for ${c.board} ${c.title}${end}`;
  const [use, brief] = kind === "quiz" ? ["Free practice questions, marked as you go, so you know what to revise next.", "Free practice questions, marked as you go."] : ["Free to use: flip through the key facts and mark what you're still learning.", "Flip through the key facts, free."];
  return pageMeta(fit(60, `${title} ${kind}${long}`, `${title} ${kind}${short}`), fit(160, `${what}${inBrackets(c)}. ${use}`, `${what}. ${use}`, `${what}. ${brief}`), `${href}/${kind}`);
}

const COURSE_PAGES = {
  "": ["revision notes and quizzes", "revision notes for every topic, with instant checks, quizzes and flashcards"],
  "/quiz": ["quizzes by topic", "quizzes for every topic, marked as you go, so you know what to revise next"],
  "/flashcards": ["flashcards by topic", "flashcards for the key facts in every topic"],
  "/key-terms": ["key terms and definitions", "key terms with short definitions, searchable A to Z or by topic"],
} as const;

export function courseMeta(c: CourseInfo, page: keyof typeof COURSE_PAGES): Metadata {
  const [title, text] = COURSE_PAGES[page];
  return pageMeta(`${withCode(c)} ${title}`, `Free ${c.board} ${c.title}${inBrackets(c)} ${text}. No sign-up.`, `${c.href}${page}`);
}
