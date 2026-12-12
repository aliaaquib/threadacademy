// Lesson authors: each has a page at /authors/<slug>, linked from their courses and lessons, and named as the author in search data.
// The long text is on the page itself, so lessons and courses don't load it.
export const AAQUIB_ALI = {
  slug: "aaquib-ali",
  name: "Mr. Aaquib Ali",
  initials: "AA",
  role: "Computer Science teacher and founder of Thread Academy",
  headline: "Computer Science teacher",
  photo: "/authors/aaquib-ali.jpg", // a square picture in public/; the initials show if it is empty
  linkedin: "https://linkedin.com/in/aliaaquib", // full profile address; the icon shows once it is set
  website: "https://aaquibali.com", // personal site
  school: "SAPAT International Educational Institution",
  // For search results and search data. The page itself is written in the teacher's own voice.
  summary: "Teaches at SAPAT in Manas, Kyrgyzstan, and writes the Cambridge IGCSE Computer Science and Lower Secondary Computing courses.",
};
export type Author = typeof AAQUIB_ALI;
/** The name without Mr., for the teacher's own page and search data. */
export const plainName = (a: Author) => a.name.replace(/^Mr\.\s*/, "");
export const authorHref = (a: Author) => `/authors/${a.slug}`;
