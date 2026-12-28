import CMS from "@/content/cms.json";
import type { QuizQuestion } from "@/components/lesson/Quiz";
import type { Course } from "@/lib/courses/types";

// Content written by teachers in the CMS repo, copied in and checked by scripts/sync-content.mjs before every build.
// Only import this from server pages: it holds every sub-topic's notes.
export type CmsCheck = { question: string; options: string[]; answer: number; explain: string };
export type CmsBlock =
  | { type: "text"; text: string }
  | { type: "list"; items: string[] }
  | { type: "table"; caption?: string; head: string[]; rows: string[][] }
  | { type: "callout"; kind: "tip" | "mistake"; text: string }
  | { type: "worked"; title: string; steps: string[]; result: string; reveal?: boolean; kind?: "chain" } // reveal or chain: shown one step at a time
  | ({ type: "check" } & CmsCheck)
  | { type: "image"; src: string; alt: string; caption?: string } // src: its address on the site, set by sync-content
  | { type: "audio"; src: string; title: string; transcript: string[] } // src: its address on the site, set by sync-content
  | { type: "simulator"; sim: string; task: string } // sim: a name from components/sims; task: what to try
  | { type: "question"; question: string; answer: string }; // a short question; students reveal the answer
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

// Reading time of a course's CMS lessons, in minutes.
export const cmsMinutes = (course: string) => ALL.filter((s) => s.course === course).reduce((t, s) => t + s.minutes, 0);

export const cmsSlugs = (course: string) => ALL.filter((s) => s.course === course).map((s) => ({ slug: s.slug }));

// The sub-topic, where it sits in the course, and what comes after it.
export function cmsSubtopic(course: Course, slug: string) {
  const data = ALL.find((s) => s.course === course.id && s.slug === slug);
  if (!data) throw new Error(`No CMS sub-topic "${slug}" in ${course.id}`);
  const topics = course.papers.flatMap((p) => p.topics);
  const topic = topics.find((t) => t.subtopics.some((s) => s.code === data.code))!;
  const link = (s: (typeof topic.subtopics)[number]) => ({ code: s.no ?? s.code, title: s.title, href: s.lessons?.find((l) => l.href)?.href });
  const all = topics.flatMap((t) => t.subtopics);
  const at = all.findIndex((s) => s.code === data.code);
  const next = all[at + 1] && link(all[at + 1]);
  return { data, topic: { n: topic.no ?? topic.n, stage: topic.stage, title: topic.title, subtopics: topic.subtopics.map(link) }, current: link(all[at]), next };
}
