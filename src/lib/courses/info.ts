import { AAQUIB_ALI } from "@/lib/authors";
import type { CourseInfo } from "./types";

// The short facts about each live course, kept apart from its topics so lesson pages don't load every course's contents.
export const CS_INFO: CourseInfo = {
  id: "cambridge-igcse/computer-science",
  key: "igcse-cs",
  code: "0478",
  board: "Cambridge IGCSE",
  level: "IGCSE",
  title: "Computer Science",
  icon: "›_",
  // Shown on the course card and lessons, linking to their author page.
  author: AAQUIB_ALI,
  href: "/learn/cambridge-igcse/computer-science",
  intro:
    "Study any part of Cambridge IGCSE Computer Science (0478) with short lessons, instant checks, worked examples and exam-style questions. Everything follows the 2026–2028 syllabus, so you only learn what you need to know.",
  pastPapers: true,
};

export const COMPUTING_INFO: CourseInfo = {
  id: "cambridge-lower-secondary/computing",
  key: "ls-computing",
  topicWord: "Unit",
  code: "0860",
  board: "Cambridge Lower Secondary",
  level: "Lower Secondary",
  title: "Computing",
  icon: "</>",
  author: AAQUIB_ALI,
  href: "/learn/cambridge-lower-secondary/computing",
  intro:
    "Study Cambridge Lower Secondary Computing (0860) one short lesson at a time, from Stage 7 to Stage 9. Each lesson has instant checks, worked examples, a quiz and flashcards, and the programming examples use Python.",
};

export const COURSE_INFO = [CS_INFO, COMPUTING_INFO];
/** The course a page belongs to, from any address inside it. */
export const courseInfoAt = (href: string) => COURSE_INFO.find((c) => href === c.href || href.startsWith(`${c.href}/`))!;
