import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";
import { COURSES } from "@/lib/courses";
import { POSTS, postHref } from "@/lib/posts";
import { PLAY_APPS } from "@/lib/play";
import { LABS, LAB_SUBJECTS, labHref, labSubjectHref } from "@/lib/labs";

export const dynamic = "force-static";

// Every page that should be in search results; noindex pages (sign in, coming soon, moved) are left out.
export default function sitemap(): MetadataRoute.Sitemap {
  const courses = COURSES.flatMap((c) => {
    const lessons = c.papers.flatMap((p) => p.topics).flatMap((t) => t.subtopics).flatMap((x) => x.lessons?.find((l) => l.href)?.href ?? []);
    return [c.href, `${c.href}/key-terms`, `${c.href}/quiz`, `${c.href}/flashcards`, ...lessons.flatMap((h) => [h, `${h}/quiz`, `${h}/flashcards`])];
  });
  const paths = ["/", "/subjects", "/browse", "/browse/subjects", "/features", "/teacher-tools", "/teacher-tools/free-lessons", ...courses, "/play", ...PLAY_APPS.map((a) => a.href), "/labs", ...LAB_SUBJECTS.map(labSubjectHref), ...LABS.map(labHref), "/about", "/blog", ...POSTS.map(postHref), "/contact", "/contribute", "/authors/aaquib-ali", "/privacy", "/terms"];
  return paths.map((p) => ({ url: p === "/" ? SITE_URL : `${SITE_URL}${p}` }));
}
