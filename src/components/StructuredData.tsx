import { SITE_NAME, SITE_URL, SOCIAL_LINKS } from "@/lib/site";
import { courseInfoAt } from "@/lib/courses/info";
import { inBrackets, type Course, type CourseInfo } from "@/lib/courses/types";
import { postHref, type Post } from "@/lib/posts";
import { authorHref, plainName, type Author } from "@/lib/authors";

// schema.org data for search engines; "<" is escaped so lesson text can't close the script tag.
export function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}

const abs = (path: string) => (path === "/" ? SITE_URL : SITE_URL + path);
const courseName = (c: CourseInfo) => `${c.board} ${c.title}`;
const PROVIDER = { "@type": "Organization", name: SITE_NAME, url: SITE_URL };
const person = (a: Author) => ({ "@type": "Person", name: plainName(a), url: abs(authorHref(a)), jobTitle: a.role, ...(a.photo && { image: abs(a.photo) }), sameAs: [a.linkedin, a.website].filter(Boolean) });
const writer = (c: CourseInfo) => (c.author ? person(c.author) : PROVIDER);

export const AuthorLd = ({ author }: { author: Author }) => (
  <JsonLd
    data={[
      { "@context": "https://schema.org", "@type": "ProfilePage", url: abs(authorHref(author)), mainEntity: { ...person(author), description: author.summary, worksFor: [PROVIDER, { "@type": "EducationalOrganization", name: author.school }] } },
      breadcrumbs([["Home", "/"], [plainName(author), authorHref(author)]]),
    ]}
  />
);

export const PostLd = ({ post }: { post: Post }) => (
  <JsonLd
    data={[
      { "@context": "https://schema.org", "@type": "BlogPosting", headline: post.title, description: post.summary, datePublished: post.date, url: abs(postHref(post)), image: abs("/og-image.png"), inLanguage: "en-GB", author: person(post.author), publisher: PROVIDER },
      breadcrumbs([["Home", "/"], ["Blog", "/blog"], [post.title, postHref(post)]]),
    ]}
  />
);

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

export const CourseLd = ({ course, minutes }: { course: Course; minutes: number }) => (
  <JsonLd
    data={[
      {
        "@context": "https://schema.org",
        "@type": "Course",
        name: `${courseName(course)}${inBrackets(course)}`,
        ...(course.code && { courseCode: course.code }),
        description: course.intro,
        url: abs(course.href),
        provider: PROVIDER,
        author: writer(course),
        educationalLevel: course.level,
        inLanguage: "en-GB",
        isAccessibleForFree: true,
        // Google's Course rich result needs at least one offer and course instance.
        offers: { "@type": "Offer", category: "Free", price: 0, priceCurrency: "GBP" },
        hasCourseInstance: { "@type": "CourseInstance", courseMode: "Online", courseWorkload: `PT${minutes}M`, instructor: writer(course) },
      },
      ...(course.faqs.length
        ? [{ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: course.faqs.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) }]
        : []),
      breadcrumbs([["Home", "/"], ["Subjects", "/subjects"], [courseName(course), course.href]]),
    ]}
  />
);

/** Notes, quiz or flashcards for one sub-topic, e.g. "1.1 Number systems". */
export function LessonLd({ kind, code, title, notesHref }: { kind: "notes" | "quiz" | "flashcards"; code: string; title: string; notesHref?: string }) {
  if (!notesHref) return null;
  const course = courseInfoAt(notesHref);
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
          educationalLevel: course.level,
          inLanguage: "en-GB",
          isAccessibleForFree: true,
          about: title,
          isPartOf: { "@type": "Course", name: `${courseName(course)}${inBrackets(course)}`, url: abs(course.href) },
          provider: PROVIDER,
          author: writer(course),
        },
        breadcrumbs([
          ["Home", "/"],
          ["Subjects", "/subjects"],
          [courseName(course), course.href],
          [name, notesHref],
          ...(kind === "notes" ? [] : ([[label, path]] as [string, string][])),
        ]),
      ]}
    />
  );
}
