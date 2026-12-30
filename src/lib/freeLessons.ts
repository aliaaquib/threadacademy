import { styleOf, SUBJECTS } from "./subjects";

// Interactive lessons for teachers to teach from the board, at /teacher-tools/free-lessons. Add one line per lesson;
// `subject` is a name in subjects.ts. A subject shows in the menu and on the page once it has a lesson.
const LESSONS: { subject: string; name: string; href: string }[] = [
  { subject: "Mathematics", name: "Standard and ordinary form", href: "/labs/mathematics/standard-and-ordinary-form" },
];

export const FREE_LESSONS = LESSONS.map((l) => {
  const s = styleOf(l.subject);
  if (!s) throw new Error(`Free lesson "${l.name}": "${l.subject}" is not a subject in subjects.ts`);
  return { ...l, icon: s.icon, tint: s.tint };
});

export const LESSON_SUBJECTS = SUBJECTS.filter((s) => LESSONS.some((l) => l.subject === s.name));
