import { SITE_NAME, SITE_URL, SOCIAL_LINKS } from "@/lib/site";
import { COURSE } from "@/lib/courses/igcseComputerScience";

// schema.org data for search engines; "<" is escaped so lesson text can't close the script tag.
export function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}

const abs = (path: string) => (path === "/" ? SITE_URL : SITE_URL + path);
const COURSE_NAME = `${COURSE.board} ${COURSE.title}`;
const PROVIDER = { "@type": "Organization", name: SITE_NAME, url: SITE_URL };

const breadcrumbs = (items: [string, string][]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: items.map(([name, path], i) => ({ "@type": "ListItem", position: i + 1, name, item: abs(path) })),
});

export const HomeLd = () => (
  <JsonLd
    data={[
      { "@context": "https://schema.org", "@type": "WebSite", name: SITE_NAME, url: SITE_URL, inLanguage: "en-GB" },
      { "@context": "https://schema.org", ...PROVIDER, ...(SOCIAL_LINKS.length && { sameAs: SOCIAL_LINKS.map((s) => s.url) }), description: "Free, structured lessons for school subjects, with worked examples, practice questions and revision." },
    ]}
  />
);

export const CourseLd = () => (
  <JsonLd
    data={[
      {
        "@context": "https://schema.org",
        "@type": "Course",
        name: `${COURSE_NAME} (${COURSE.code})`,
        courseCode: COURSE.code,
        description: COURSE.intro,
        url: abs(COURSE.href),
        provider: PROVIDER,
        educationalLevel: "IGCSE",
        inLanguage: "en-GB",
        isAccessibleForFree: true,
      },
      breadcrumbs([["Home", "/"], ["Subjects", "/subjects"], [COURSE_NAME, COURSE.href]]),
    ]}
  />
);

/** Notes, quiz or flashcards for one sub-topic, e.g. "1.1 Number systems". */
export function LessonLd({ kind, code, title, notesHref }: { kind: "notes" | "quiz" | "flashcards"; code: string; title: string; notesHref?: string }) {
  if (!notesHref) return null;
  const name = `${code} ${title}`;
  const path = kind === "notes" ? notesHref : `${notesHref}/${kind}`;
  const label = { notes: "Revision notes", quiz: "Quiz", flashcards: "Flashcards" }[kind];
  return (
    <JsonLd
      data={[
        {
          "@context": "https://schema.org",
          "@type": kind === "quiz" ? "Quiz" : "LearningResource",
          name: kind === "notes" ? name : `${name} ${kind}`,
          url: abs(path),
          learningResourceType: label,
          educationalLevel: "IGCSE",
          inLanguage: "en-GB",
          isAccessibleForFree: true,
          about: title,
          isPartOf: { "@type": "Course", name: `${COURSE_NAME} (${COURSE.code})`, url: abs(COURSE.href) },
          provider: PROVIDER,
        },
        breadcrumbs([
          ["Home", "/"],
          ["Subjects", "/subjects"],
          [COURSE_NAME, COURSE.href],
          [name, notesHref],
          ...(kind === "notes" ? [] : ([[label, path]] as [string, string][])),
        ]),
      ]}
    />
  );
}
