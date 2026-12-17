import type { Author } from "@/lib/authors";

// A lesson with an href is live; `steps` are its Step ids, used to show progress saved on this device.
export type CourseLesson = { title: string; href?: string; id?: string; steps?: string[] };
// `terms` are the sub-topic's key terms: [term, definition], shown on its notes and on the course key-terms page.
// `no` is the number shown when each stage starts again at Unit 1; `code` and `n` stay unique in the course.
// `tag` is a short note shown beside it, e.g. "Brief coverage".
export type SubTopic = { code: string; no?: string; title: string; tag?: string; lessons?: CourseLesson[]; terms?: [string, string][] };
export type Topic = { n: number; no?: number; stage?: string; title: string; subtopics: SubTopic[] };
export type Paper = { title: string; topics: Topic[] };

export type CourseInfo = {
  id: string; // its folder in the CMS, and its address after /learn/
  key: string; // starts the ids progress is saved under on students' devices: never change it
  code: string; // "" if it has none
  board: string;
  level: string;
  title: string;
  icon: string;
  author?: Author; // left out for subjects opened from the CMS
  href: string;
  intro: string;
  topicWord?: string; // what its topics are called on the page; "Topic" if left out
  pastPapers?: boolean; // shows the Past papers tab (Soon); leave out for courses without an exam
};
/** " (0478)", or nothing for a course without a syllabus code. */
export const inBrackets = (c: CourseInfo) => (c.code ? ` (${c.code})` : "");
export type Course = CourseInfo & { papers: Paper[]; faqs: [string, string][] };
