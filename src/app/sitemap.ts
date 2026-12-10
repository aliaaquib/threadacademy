import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";
import { COURSE } from "@/lib/courses/igcseComputerScience";
import { CS_COURSE, cmsSlugs } from "@/lib/cms";

export const dynamic = "force-static";

// Every page that should be in search results; noindex pages (sign in, coming soon, moved) are left out.
export default function sitemap(): MetadataRoute.Sitemap {
  const lessons = [...new Set(["number-systems", ...cmsSlugs(CS_COURSE).map((s) => s.slug)])].flatMap((slug) => [
    `${COURSE.href}/${slug}`,
    `${COURSE.href}/${slug}/quiz`,
    `${COURSE.href}/${slug}/flashcards`,
  ]);
  const paths = ["/", "/subjects", COURSE.href, `${COURSE.href}/key-terms`, `${COURSE.href}/quiz`, `${COURSE.href}/flashcards`, ...lessons, "/contribute", "/authors/aaquib-ali", "/privacy", "/terms"];
  return paths.map((p) => ({ url: p === "/" ? SITE_URL : `${SITE_URL}${p}` }));
}
