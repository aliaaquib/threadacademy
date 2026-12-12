import type { Author } from "@/lib/authors";

// A lesson with an href is live; `steps` are its Step ids, used to show progress saved on this device.
export type CourseLesson = { title: string; href?: string; id?: string; steps?: string[] };
// `terms` are the sub-topic's key terms: [term, definition], shown on its notes and on the course key-terms page.
export type SubTopic = { code: string; title: string; lessons?: CourseLesson[]; terms?: [string, string][] };
export type Topic = { n: number; title: string; subtopics: SubTopic[] };
export type Paper = { title: string; topics: Topic[] };

export type CourseInfo = {
  id: string; // its folder in the CMS, and its address after /learn/
  key: string; // starts the ids progress is saved under on students' devices: never change it
  code: string;
  board: string;
  level: string;
  title: string;
  icon: string;
  author: Author;
  href: string;
  intro: string;
  pastPapers?: boolean; // shows the Past papers tab (Soon); leave out for courses without an exam
};
export type Course = CourseInfo & { papers: Paper[]; faqs: [string, string][] };
