import CMS from "@/content/cms-index.json";
import CMS_TOPICS from "@/content/cms-topics.json";
import { PAPERS as CS_PAPERS, FAQS as CS_FAQS } from "./igcseComputerScience";
import { PAPERS as COMPUTING_PAPERS, FAQS as COMPUTING_FAQS } from "./lowerSecondaryComputing";
import { PAPERS as PHYSICS_PAPERS } from "./lowerSecondaryPhysics";
import { BIOLOGY_INFO, CHEMISTRY_INFO, CMS_INFO, COMPUTING_INFO, CS_INFO, ECONOMICS_INFO, ENGLISH_INFO, GEOGRAPHY_INFO, HISTORY_INFO, MATHS_INFO, PHYSICS_INFO } from "./info";
import type { Course, Topic } from "./types";

// Geography's topics come from the CMS, split into its two exam papers and the skills tested across both.
const geo = (CMS_TOPICS as Record<string, Topic[]>)[GEOGRAPHY_INFO.id] ?? [];
const GEOGRAPHY_PAPERS = [
  { title: "Paper 1 – Physical Geography", topics: geo.filter((t) => t.n <= 5) },
  { title: "Paper 2 – Human Geography", topics: geo.filter((t) => t.n >= 6 && t.n <= 10) },
  { title: "Geographical Skills", topics: geo.filter((t) => t.n >= 11) },
];

// Maths has 24 chapters, grouped into six units of four.
const maths = (CMS_TOPICS as Record<string, Topic[]>)[MATHS_INFO.id] ?? [];
const MATHS_PAPERS = [1, 2, 3, 4, 5, 6].map((u) => ({ title: `Unit ${u}`, topics: maths.filter((t) => Math.ceil(t.n / 4) === u) }));

// Biology has 20 chapters, grouped into five units by theme.
const bio = (CMS_TOPICS as Record<string, Topic[]>)[BIOLOGY_INFO.id] ?? [];
const BIOLOGY_PAPERS = [
  { title: "Unit 1 – Cells and molecules", topics: bio.filter((t) => t.n <= 5) },
  { title: "Unit 2 – Nutrition and transport", topics: bio.filter((t) => t.n >= 6 && t.n <= 9) },
  { title: "Unit 3 – Health, respiration and control", topics: bio.filter((t) => t.n >= 10 && t.n <= 13) },
  { title: "Unit 4 – Reproduction and inheritance", topics: bio.filter((t) => t.n >= 14 && t.n <= 17) },
  { title: "Unit 5 – Ecology and biotechnology", topics: bio.filter((t) => t.n >= 18) },
];

// Chemistry has 22 chapters, grouped into six units by theme.
const chem = (CMS_TOPICS as Record<string, Topic[]>)[CHEMISTRY_INFO.id] ?? [];
const CHEMISTRY_PAPERS = [
  { title: "Unit 1 – Particles, bonding and calculations", topics: chem.filter((t) => t.n <= 5) },
  { title: "Unit 2 – Electricity, energy and reactions", topics: chem.filter((t) => t.n >= 6 && t.n <= 10) },
  { title: "Unit 3 – Acids, salts and the Periodic Table", topics: chem.filter((t) => t.n >= 11 && t.n <= 13) },
  { title: "Unit 4 – Metals and the environment", topics: chem.filter((t) => t.n >= 14 && t.n <= 17) },
  { title: "Unit 5 – Organic chemistry", topics: chem.filter((t) => t.n >= 18 && t.n <= 20) },
  { title: "Unit 6 – Experiments and analysis", topics: chem.filter((t) => t.n >= 21) },
];

// History has six core topics that everyone studies and five depth studies; each school chooses one.
const hist = (CMS_TOPICS as Record<string, Topic[]>)[HISTORY_INFO.id] ?? [];
const HISTORY_PAPERS = [
  { title: "Core content – International relations since 1919", topics: hist.filter((t) => t.n <= 6) },
  { title: "Depth studies – Choose one", topics: hist.filter((t) => t.n >= 7 && t.n <= 11) },
  { title: "Exam skills – All papers", topics: hist.filter((t) => t.n >= 12) },
];

// English as a Second Language is grouped by the skills in its exam.
const esl = (CMS_TOPICS as Record<string, Topic[]>)[ENGLISH_INFO.id] ?? [];
const ENGLISH_PAPERS = [
  { title: "Reading – The exam and reading", topics: esl.filter((t) => t.n <= 3) },
  { title: "Writing – Skills and exam tasks", topics: esl.filter((t) => t.n === 4 || t.n === 5) },
  { title: "Language – Grammar and vocabulary", topics: esl.filter((t) => t.n >= 6 && t.n <= 8) },
  { title: "Listening and speaking", topics: esl.filter((t) => t.n === 9 || t.n === 10) },
  { title: "Practice papers", topics: esl.filter((t) => t.n >= 11) },
];

// Every live course. Subjects added in the CMS open by themselves with its topic list; the first three keep their own topics (and FAQs) here.
export const COURSES: Course[] = [
  { ...CS_INFO, papers: CS_PAPERS, faqs: CS_FAQS },
  { ...COMPUTING_INFO, papers: COMPUTING_PAPERS, faqs: COMPUTING_FAQS },
  { ...PHYSICS_INFO, papers: PHYSICS_PAPERS, faqs: [] },
  { ...GEOGRAPHY_INFO, papers: GEOGRAPHY_PAPERS, faqs: [] },
  { ...ECONOMICS_INFO, papers: [{ title: "Syllabus topics", topics: (CMS_TOPICS as Record<string, Topic[]>)[ECONOMICS_INFO.id] ?? [] }], faqs: [] },
  { ...MATHS_INFO, papers: MATHS_PAPERS, faqs: [] },
  { ...BIOLOGY_INFO, papers: BIOLOGY_PAPERS, faqs: [] },
  { ...CHEMISTRY_INFO, papers: CHEMISTRY_PAPERS, faqs: [] },
  { ...HISTORY_INFO, papers: HISTORY_PAPERS, faqs: [] },
  { ...ENGLISH_INFO, papers: ENGLISH_PAPERS, faqs: [] },
  ...CMS_INFO.map((c) => ({ ...c, papers: [{ title: "All topics", topics: (CMS_TOPICS as Record<string, Topic[]>)[c.id] }], faqs: [] })),
];
export const CS = COURSES[0];

// Sub-topics written in the CMS get their lesson and key terms from it; the ones written in code (IGCSE CS 1.1) keep theirs.
for (const c of COURSES) {
  const subs = c.papers.flatMap((p) => p.topics).flatMap((t) => t.subtopics);
  for (const m of CMS.filter((m) => m.course === c.id)) {
    const sub = subs.find((s) => s.code === m.code);
    if (!sub) throw new Error(`CMS sub-topic ${m.code} is not in the ${c.code} topic list`);
    sub.lessons = [{ title: m.title, href: `${c.href}/${m.slug}`, id: `${c.key}-${m.slug}`, steps: m.steps }];
    sub.terms = m.terms as [string, string][];
  }
}

// The /learn/[board]/[subject] pages: one per course.
export type CourseParams = { board: string; subject: string };
export const courseParams = () => COURSES.map((c) => ({ board: c.id.split("/")[0], subject: c.id.split("/")[1] }));
export const courseOf = ({ board, subject }: CourseParams) => COURSES.find((c) => c.id === `${board}/${subject}`)!;
