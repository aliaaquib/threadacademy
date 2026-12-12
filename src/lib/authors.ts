// Lesson authors: each has a page at /authors/<slug>, linked from their courses and lessons, and named as the author in search data.
// shortcut: bio says only what the site already states publicly; add teaching experience, qualifications and a photo (Google weighs these for study sites).
export const AAQUIB_ALI = {
  slug: "aaquib-ali",
  name: "Mr. Aaquib Ali",
  role: "Computer Science teacher and founder of Thread Academy",
  bio: [
    "Aaquib Ali writes the Cambridge IGCSE Computer Science (0478) and Lower Secondary Computing (0860) courses on Thread Academy and runs the site.",
    "He started Thread Academy to give every student free, clear lessons that follow the syllabus closely, with checks, worked examples and practice questions in every lesson.",
  ],
};
export type Author = typeof AAQUIB_ALI;
export const authorHref = (a: Author) => `/authors/${a.slug}`;
