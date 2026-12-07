import CMS from "@/content/cms-index.json";

// Cambridge IGCSE Computer Science 0478 (exams 2026–2028): topic and sub-topic titles from the syllabus.
// A lesson with an href is live; `steps` are its Step ids, used to show progress saved on this device.
export type CourseLesson = { title: string; href?: string; id?: string; steps?: string[] };
// `terms` are the sub-topic's key terms: [term, definition], shown on its notes and on the course key-terms page.
export type SubTopic = { code: string; title: string; lessons?: CourseLesson[]; terms?: [string, string][] };
export type Topic = { n: number; title: string; subtopics: SubTopic[] };
export type Paper = { title: string; topics: Topic[] };

const BASE = "/learn/cambridge-igcse/computer-science";

export const COURSE = {
  code: "0478",
  board: "Cambridge IGCSE",
  title: "Computer Science",
  href: BASE,
  intro:
    "Study any part of Cambridge IGCSE Computer Science (0478) with short lessons, instant checks, worked examples and exam-style questions. Everything follows the 2026–2028 syllabus, so you only learn what you need to know.",
};

export const PAPERS: Paper[] = [
  {
    title: "Paper 1 – Computer systems",
    topics: [
      {
        n: 1,
        title: "Data representation",
        subtopics: [
          {
            code: "1.1",
            title: "Number systems",
            lessons: [
              { title: "Binary and denary", href: `${BASE}/number-systems`, id: "igcse-cs-binary-and-denary", steps: ["why-binary", "denary", "binary", "bin-to-den", "den-to-bin"] },
              { title: "Hexadecimal" },
              { title: "Binary addition and overflow" },
              { title: "Logical shifts and two’s complement" },
            ],
            terms: [
              ["Binary", "A base 2 number system that uses only the digits 0 and 1."],
              ["Denary", "A base 10 number system that uses the digits 0 to 9; the numbers we use every day."],
              ["Bit", "One binary digit: a single 0 or 1."],
              ["Place value", "What a digit is worth because of the column it is in. In binary, each column is double the one to its right."],
              ["Register", "A tiny, very fast store inside the processor that holds binary data while it is being used."],
              ["Logic gate", "An electronic circuit that takes binary inputs and gives a binary output; computers process data with them."],
            ],
          },
          { code: "1.2", title: "Text, sound and images" },
          { code: "1.3", title: "Data storage and compression" },
        ],
      },
      {
        n: 2,
        title: "Data transmission",
        subtopics: [
          { code: "2.1", title: "Types and methods of data transmission" },
          { code: "2.2", title: "Methods of error detection" },
          { code: "2.3", title: "Encryption" },
        ],
      },
      {
        n: 3,
        title: "Hardware",
        subtopics: [
          { code: "3.1", title: "Computer architecture" },
          { code: "3.2", title: "Input and output devices" },
          { code: "3.3", title: "Data storage" },
          { code: "3.4", title: "Network hardware" },
        ],
      },
      {
        n: 4,
        title: "Software",
        subtopics: [
          { code: "4.1", title: "Types of software and interrupts" },
          { code: "4.2", title: "Types of programming language, translators and IDEs" },
        ],
      },
      {
        n: 5,
        title: "The internet and its uses",
        subtopics: [
          { code: "5.1", title: "The internet and the world wide web" },
          { code: "5.2", title: "Digital currency" },
          { code: "5.3", title: "Cyber security" },
        ],
      },
      {
        n: 6,
        title: "Automated and emerging technologies",
        subtopics: [
          { code: "6.1", title: "Automated systems" },
          { code: "6.2", title: "Robotics" },
          { code: "6.3", title: "Artificial intelligence" },
        ],
      },
    ],
  },
  {
    title: "Paper 2 – Algorithms, programming and logic",
    topics: [
      { n: 7, title: "Algorithm design and problem-solving", subtopics: [{ code: "7", title: "Algorithm design and problem-solving" }] },
      {
        n: 8,
        title: "Programming",
        subtopics: [
          { code: "8.1", title: "Programming concepts" },
          { code: "8.2", title: "Arrays" },
          { code: "8.3", title: "File handling" },
        ],
      },
      { n: 9, title: "Databases", subtopics: [{ code: "9", title: "Databases" }] },
      { n: 10, title: "Boolean logic", subtopics: [{ code: "10", title: "Boolean logic" }] },
    ],
  },
];

// Sub-topics written in the CMS get their lesson and key terms from it; the ones written in code (1.1) keep theirs.
for (const c of CMS.filter((c) => c.course === "cambridge-igcse/computer-science")) {
  const sub = PAPERS.flatMap((p) => p.topics).flatMap((t) => t.subtopics).find((s) => s.code === c.code);
  if (!sub) throw new Error(`CMS sub-topic ${c.code} is not in the 0478 syllabus list`);
  sub.lessons = [{ title: c.title, href: `${BASE}/${c.slug}`, id: `igcse-cs-${c.slug}`, steps: c.steps }];
  sub.terms = c.terms as [string, string][];
}

// Answers state only syllabus facts (0478, 2026–2028) and what the site does today; update them when either changes.
export const FAQS: [string, string][] = [
  [
    "What does Cambridge IGCSE Computer Science (0478) cover?",
    "Ten topics split across two papers. Paper 1, Computer systems, covers data representation, data transmission, hardware, software, the internet and its uses, and automated and emerging technologies. Paper 2, Algorithms, programming and logic, covers algorithm design and problem-solving, programming, databases and Boolean logic.",
  ],
  [
    "How is IGCSE Computer Science examined?",
    "You sit two written papers. Each lasts 1 hour 45 minutes, is out of 75 marks and is worth 50% of your grade.",
  ],
  [
    "Which programming language do I need for the exam?",
    "Paper 2 asks you to write your answers in pseudocode. The longer scenario question at the end also lets you answer in Python, Visual Basic or Java, so it helps to know one of them as well.",
  ],
  [
    "Where should I start with IGCSE Computer Science revision?",
    "Start with Topic 1, Data representation, and work through the lessons in order, because later topics build on earlier ones. Tap Start learning at the top of this page and it will take you back to where you left off each time.",
  ],
  [
    "Can I use these notes as my IGCSE Computer Science textbook?",
    "The lessons follow the 2026–2028 syllabus, so everything in them is on your course. Many lessons are still being written, so for now use them alongside your teacher and textbook.",
  ],
  [
    "How do I get a top grade in IGCSE Computer Science?",
    "Learn each topic properly, then practise exam-style questions and check them against the mark scheme. Each lesson ends with an Exam corner for this. Practise writing pseudocode by hand too, because that is how you answer in Paper 2.",
  ],
];

export const LIVE_LESSONS = PAPERS.flatMap((p) => p.topics.flatMap((t) => t.subtopics.flatMap((s) => s.lessons ?? []))).filter((l) => l.href);
