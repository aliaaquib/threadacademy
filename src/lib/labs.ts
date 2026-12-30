import { COURSES } from "@/lib/courses";

// Hands-on labs at /labs/<subject>/<slug>. The lab itself is a component in components/labs, picked by slug in app/labs/[subject]/[slug]/page.tsx.
// A `framed` lab is a whole page in public/labs/<slug>/, shown in a frame, and needs no component.
// `lessons` are lesson addresses the lab goes with, linked under the lab. `fullScreen` puts a Full screen button beside the title.
export type Lab = { subject: string; slug: string; title: string; text: string; lessons: string[]; fullScreen?: boolean; framed?: boolean };

// The subjects on the Labs page, in order; `name` matches lib/subjects.ts for its icon and colour. A subject with no labs yet says so.
export const LAB_SUBJECTS = [
  { slug: "mathematics", name: "Mathematics" },
  { slug: "computer-science", name: "Computer Science" },
  { slug: "computing", name: "Computing" },
];
export type LabSubject = (typeof LAB_SUBJECTS)[number];
export const labSubjectHref = (s: LabSubject) => `/labs/${s.slug}`;
export const labsOf = (s: LabSubject) => LABS.filter((l) => l.subject === s.slug);

export const LABS: Lab[] = [
  {
    subject: "mathematics",
    slug: "standard-and-ordinary-form",
    title: "Standard and ordinary form",
    text: "Seven classroom games for switching between ordinary numbers and A × 10ⁿ: hop the decimal point, match cards, race round a loop and more. Ready to use in a lesson.",
    lessons: [],
    fullScreen: true,
  },
  {
    subject: "computer-science",
    slug: "binary-switches",
    title: "Binary switches",
    text: "Turn bits on and off and watch the denary number change. Then try to make a target number.",
    lessons: ["/learn/cambridge-lower-secondary/computing/binary-and-denary", "/learn/cambridge-igcse/computer-science/number-systems"],
  },
  {
    subject: "computer-science",
    slug: "logic-gates",
    title: "Logic gates",
    text: "Pick a gate, flip its inputs and see when the light comes on. The truth table fills in as you go.",
    lessons: [
      "/learn/cambridge-lower-secondary/computing/logic-gates",
      "/learn/cambridge-lower-secondary/computing/logic-gates-and-truth-tables",
      "/learn/cambridge-igcse/computer-science/boolean-logic",
    ],
  },
  {
    subject: "computer-science",
    slug: "bubble-sort",
    title: "Bubble sort",
    text: "Compare two numbers at a time and swap them when they are the wrong way round, until the list is sorted.",
    lessons: ["/learn/cambridge-igcse/computer-science/algorithm-design-and-problem-solving"],
  },
  {
    subject: "computing",
    slug: "database-builders",
    title: "Database Builders",
    text: "Turn paper record cards into a digital database. Then search it with filters, keywords and phrases.",
    lessons: ["/learn/cambridge-lower-secondary/computing/databases"],
    framed: true,
  },
  {
    subject: "computing",
    slug: "data-rescue-team",
    title: "Data Rescue Team",
    text: "Use data to help a shop, a hospital and a factory. Find the trend, give advice and prove it.",
    lessons: ["/learn/cambridge-lower-secondary/computing/modelling"],
    framed: true,
  },
  {
    subject: "computing",
    slug: "network-rush",
    title: "Network Rush",
    text: "See what servers store, how data travels in packets and why networks slow down. Then rescue a busy home network.",
    lessons: ["/learn/cambridge-lower-secondary/computing/types-of-network", "/learn/cambridge-lower-secondary/computing/data-transmission"],
    framed: true,
  },
  {
    subject: "computing",
    slug: "data-under-attack",
    title: "Data Under Attack",
    text: "Crack a cipher, decide which data must be protected and find the clues in phishing messages.",
    lessons: ["/learn/cambridge-lower-secondary/computing/accessing-websites", "/learn/cambridge-lower-secondary/computing/data-transmission"],
    framed: true,
  },
  {
    subject: "computing",
    slug: "lock-it-down",
    title: "Lock It Down",
    text: "Build strong passwords, match fingerprints like a scanner and choose the best way to prove who a user is.",
    lessons: [],
    framed: true,
  },
  {
    subject: "computing",
    slug: "school-shop-mission",
    title: "School Shop Mission",
    text: "Review databases, networks and data security in teams. Then plan a safe network for a new school shop and present it.",
    lessons: ["/learn/cambridge-lower-secondary/computing/databases", "/learn/cambridge-lower-secondary/computing/types-of-network", "/learn/cambridge-lower-secondary/computing/data-transmission"],
    framed: true,
  },
];

export const labHref = (l: Lab) => `/labs/${l.subject}/${l.slug}`;

// Every lesson's address, title and course. A lab pointing to a lesson that doesn't exist stops the build.
const LESSONS = new Map(
  COURSES.flatMap((c) =>
    c.papers.flatMap((p) => p.topics).flatMap((t) => t.subtopics).flatMap((s) => {
      const href = s.lessons?.find((l) => l.href)?.href;
      return href ? [[href, { href, title: `${s.no ?? s.code} ${s.title}`, course: c }] as const] : [];
    }),
  ),
);

export function labLessons(l: Lab) {
  return l.lessons.map((href) => {
    const lesson = LESSONS.get(href);
    if (!lesson) throw new Error(`Lab "${l.slug}" goes with ${href}, which is not a lesson`);
    return lesson;
  });
}
