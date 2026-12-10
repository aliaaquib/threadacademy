import CMS from "@/content/cms.json";
import type { QuizQuestion } from "@/components/lesson/Quiz";
import { PAPERS } from "@/lib/courses/igcseComputerScience";

// Content written by teachers in the CMS repo, copied in and checked by scripts/sync-content.mjs before every build.
// Only import this from server pages: it holds every sub-topic's notes.
export type CmsCheck = { question: string; options: string[]; answer: number; explain: string };
export type CmsBlock =
  | { type: "text"; text: string }
  | { type: "list"; items: string[] }
  | { type: "table"; caption?: string; head: string[]; rows: string[][] }
  | { type: "callout"; kind: "tip" | "mistake"; text: string }
  | { type: "worked"; title: string; steps: string[]; result: string }
  | ({ type: "check" } & CmsCheck);
export type CmsNote = { id: string; title: string; summary: string; blocks: CmsBlock[] };
export type CmsSubtopic = {
  course: string;
  code: string;
  slug: string;
  title: string;
  minutes: number;
  description: string;
  notes: { recall?: CmsCheck[]; notes: CmsNote[]; exam?: { question: string; marks: number; scheme: string[]; note?: string }[]; summary: string[] };
  quiz: QuizQuestion[];
  cards: { front: string; back: string }[];
  terms: [string, string][];
};

const ALL = CMS as unknown as CmsSubtopic[];
export const CS_COURSE = "cambridge-igcse/computer-science";

// Reading time of a course's CMS lessons, in minutes.
export const cmsMinutes = (course: string) => ALL.filter((s) => s.course === course).reduce((t, s) => t + s.minutes, 0);

export const cmsSlugs = (course: string) => ALL.filter((s) => s.course === course).map((s) => ({ slug: s.slug }));

// The sub-topic, where it sits in the course, and what comes after it.
export function cmsSubtopic(course: string, slug: string) {
  const data = ALL.find((s) => s.course === course && s.slug === slug);
  if (!data) throw new Error(`No CMS sub-topic "${slug}" in ${course}`);
  const topic = PAPERS.flatMap((p) => p.topics).find((t) => t.subtopics.some((s) => s.code === data.code))!;
  const link = (s: (typeof topic.subtopics)[number]) => ({ code: s.code, title: s.title, href: s.lessons?.find((l) => l.href)?.href });
  const subtopics = topic.subtopics.map(link);
  const all = PAPERS.flatMap((p) => p.topics).flatMap((t) => t.subtopics).map(link);
  const next = all[all.findIndex((s) => s.code === data.code) + 1];
  return { data, topic: { n: topic.n, title: topic.title, subtopics }, current: subtopics.find((s) => s.code === data.code)!, next };
}
