import { styleOf, SUBJECTS } from "./subjects";

// Interactive lessons for teachers to teach from the board, at /teacher-tools/free-lessons. Add one line per lesson;
// `subject` is a name in subjects.ts. A subject shows in the menu and on the page once it has a lesson.
// `unit` is shown under the name, here and on the lab's own card and page.
const LESSONS: { subject: string; name: string; href: string; unit?: string }[] = [
  { subject: "Mathematics", name: "Standard and ordinary form", href: "/labs/mathematics/standard-and-ordinary-form" },
  { subject: "Computing", name: "Database Builders", href: "/labs/computing/database-builders", unit: "Unit 2 – Managing data" },
  { subject: "Computing", name: "Data Rescue Team", href: "/labs/computing/data-rescue-team", unit: "Unit 2 – Managing data" },
  { subject: "Computing", name: "Network Rush", href: "/labs/computing/network-rush", unit: "Unit 3 – Networks and digital communication" },
  { subject: "Computing", name: "Data Under Attack", href: "/labs/computing/data-under-attack", unit: "Unit 3 – Networks and digital communication" },
  { subject: "Computing", name: "Lock It Down", href: "/labs/computing/lock-it-down", unit: "Unit 3 – Networks and digital communication" },
  { subject: "Computing", name: "School Shop Mission", href: "/labs/computing/school-shop-mission", unit: "Units 2 and 3 – Review" },
];

export const FREE_LESSONS = LESSONS.map((l) => {
  const s = styleOf(l.subject);
  if (!s) throw new Error(`Free lesson "${l.name}": "${l.subject}" is not a subject in subjects.ts`);
  return { ...l, icon: s.icon, tint: s.tint };
});

export const LESSON_SUBJECTS = SUBJECTS.filter((s) => LESSONS.some((l) => l.subject === s.name));

export const unitOf = (href: string) => LESSONS.find((l) => l.href === href)?.unit;
