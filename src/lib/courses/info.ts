import { AAQUIB_ALI } from "@/lib/authors";
import { BOARDS } from "@/lib/examBoards";
import { CMS_SUBJECTS, styleOf } from "@/lib/subjects";
import CMS from "@/content/cms-subjects.json";
import { inBrackets, type CourseInfo } from "./types";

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

export const PHYSICS_INFO: CourseInfo = {
  id: "cambridge-lower-secondary/physics",
  key: "ls-physics",
  topicWord: "Unit",
  code: "",
  board: "Cambridge Lower Secondary",
  level: "Lower Secondary",
  title: "Physics",
  icon: "λ",
  author: AAQUIB_ALI,
  href: "/learn/cambridge-lower-secondary/physics",
  intro:
    "Study the physics of Cambridge Lower Secondary Science one short lesson at a time, through Stages 7, 8 and 9: energy, forces, sound, light, electricity, magnetism and the Earth in space. Each lesson has worked calculations, labelled diagrams, short questions and instant-marked MCQs.",
};

export const GEOGRAPHY_INFO: CourseInfo = {
  id: "cambridge-igcse/geography",
  key: "igcse-geography",
  code: "0460",
  board: "Cambridge IGCSE",
  level: "IGCSE",
  title: "Geography",
  icon: "◎",
  author: AAQUIB_ALI,
  href: "/learn/cambridge-igcse/geography",
  intro:
    "Study Cambridge IGCSE Geography (0460) one short lesson at a time, across Paper 1 (Physical Geography), Paper 2 (Human Geography) and the geographical skills tested in every paper. Each lesson has clear notes with case studies, instant checks, exam-style questions, a quiz and flashcards.",
  pastPapers: true,
};

export const ECONOMICS_INFO: CourseInfo = {
  id: "cambridge-igcse/economics",
  key: "igcse-economics",
  code: "0455 / 2281",
  board: "Cambridge IGCSE",
  level: "IGCSE",
  title: "Economics",
  icon: "%",
  author: AAQUIB_ALI,
  href: "/learn/cambridge-igcse/economics",
  intro:
    "Study Cambridge IGCSE Economics (0455) and Cambridge O Level Economics (2281) one short lesson at a time. Both follow the same six syllabus sections, from the basic economic problem to international trade. Each lesson has detailed notes, worked examples, instant checks, exam-style questions, a quiz and flashcards.",
  pastPapers: true,
};

export const MATHS_INFO: CourseInfo = {
  id: "cambridge-igcse/mathematics",
  key: "igcse-mathematics",
  code: "0580",
  board: "Cambridge IGCSE",
  level: "IGCSE",
  title: "Mathematics",
  icon: "÷",
  author: AAQUIB_ALI,
  href: "/learn/cambridge-igcse/mathematics",
  intro:
    "Study Cambridge IGCSE Mathematics (0580) one short lesson at a time, across 24 chapters in six units, for both Core and Extended. Extended-only content is clearly marked. Each lesson has detailed notes, step-by-step worked examples, instant checks, exam-style questions, a quiz and flashcards.",
  pastPapers: true,
};

export const BIOLOGY_INFO: CourseInfo = {
  id: "cambridge-igcse/biology",
  key: "igcse-biology",
  code: "0610",
  board: "Cambridge IGCSE",
  level: "IGCSE",
  title: "Biology",
  icon: styleOf("Biology").icon,
  author: AAQUIB_ALI,
  href: "/learn/cambridge-igcse/biology",
  intro:
    "Study Cambridge IGCSE Biology (0610) one short lesson at a time, across 20 chapters in five units, for both Core and Extended. Extended-only content is clearly marked. Each lesson has in-depth revision notes with labelled diagrams, tables, step-by-step explanations, instant checks, exam-style questions, a quiz and flashcards.",
  pastPapers: true,
};

export const CHEMISTRY_INFO: CourseInfo = {
  id: "cambridge-igcse/chemistry",
  key: "igcse-chemistry",
  code: "0620",
  board: "Cambridge IGCSE",
  level: "IGCSE",
  title: "Chemistry",
  icon: styleOf("Chemistry").icon,
  author: AAQUIB_ALI,
  href: "/learn/cambridge-igcse/chemistry",
  intro:
    "Study Cambridge IGCSE Chemistry (0620) one short lesson at a time, across 22 chapters in six units, for both Core and Extended. Extended-only content is clearly marked. Each lesson has in-depth revision notes with labelled diagrams, tables, worked calculations, instant checks, exam-style questions, a quiz and flashcards.",
  pastPapers: true,
};

export const HISTORY_INFO: CourseInfo = {
  id: "cambridge-igcse/history",
  key: "igcse-history",
  code: "0470",
  board: "Cambridge IGCSE",
  level: "IGCSE",
  title: "History",
  icon: styleOf("History").icon,
  author: AAQUIB_ALI,
  href: "/learn/cambridge-igcse/history",
  intro:
    "Study Cambridge IGCSE History (0470) one short lesson at a time: the six topics of the core content, all five depth studies and the exam skills. You need only the depth study that your school chooses. Each lesson has in-depth revision notes with maps, timelines, tables, model answers, instant checks, exam-style questions, a quiz and flashcards.",
  pastPapers: true,
};

export const ENGLISH_INFO: CourseInfo = {
  id: "cambridge-igcse/english-as-a-second-language",
  key: "igcse-esl",
  code: "0510/0511",
  board: "Cambridge IGCSE",
  level: "IGCSE",
  title: "English as a Second Language",
  icon: styleOf("English Language").icon,
  author: AAQUIB_ALI,
  href: "/learn/cambridge-igcse/english-as-a-second-language",
  intro:
    "Study Cambridge IGCSE English as a Second Language (0510/0511) one short lesson at a time: reading, writing, listening and speaking for the exam, with all the grammar and vocabulary you need. Each lesson has in-depth notes with examples, model answers, instant checks, exam-style questions, a quiz and flashcards. The listening and speaking lessons have recordings with transcripts.",
  pastPapers: true,
};

// Subjects an admin added in the CMS open by themselves once they have a published lesson.
export const CMS_INFO: CourseInfo[] = CMS.flatMap((c, i) => {
  if (!c.live || [CS_INFO.id, COMPUTING_INFO.id, PHYSICS_INFO.id, GEOGRAPHY_INFO.id, ECONOMICS_INFO.id, MATHS_INFO.id, BIOLOGY_INFO.id, CHEMISTRY_INFO.id, HISTORY_INFO.id, ENGLISH_INFO.id].includes(c.id)) return [];
  const [boardId, levelId] = c.level.split("/");
  const info = {
    id: c.id,
    key: c.id.replace("/", "-"),
    code: CMS_SUBJECTS[i].code ?? "",
    board: c.board,
    level: boardId.startsWith("cms-") ? c.board : BOARDS.find((b) => b.id === boardId)!.levels.find((l) => l.id === levelId)!.name,
    title: CMS_SUBJECTS[i].name,
    icon: styleOf(CMS_SUBJECTS[i].base).icon,
    href: `/learn/${c.id}`,
    intro: "",
  };
  return [{ ...info, intro: `Study ${info.board} ${info.title}${inBrackets(info)} one short lesson at a time. Each lesson has notes, instant checks, a quiz and flashcards. New lessons are added as our teachers finish them.` }];
});

export const COURSE_INFO = [CS_INFO, COMPUTING_INFO, PHYSICS_INFO, GEOGRAPHY_INFO, ECONOMICS_INFO, MATHS_INFO, BIOLOGY_INFO, CHEMISTRY_INFO, HISTORY_INFO, ENGLISH_INFO, ...CMS_INFO];
/** The course a page belongs to, from any address inside it. */
export const courseInfoAt = (href: string) => COURSE_INFO.find((c) => href === c.href || href.startsWith(`${c.href}/`))!;
