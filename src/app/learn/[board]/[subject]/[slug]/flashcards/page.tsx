import type { Metadata } from "next";
import { pageMeta } from "@/lib/site";
import SiteFooter from "@/components/SiteFooter";
import { CmsNotesBody } from "@/components/lesson/CmsNotes";
import { Flashcards } from "@/components/lesson/Flashcards";
import { courseOf, courseParams, type CourseParams } from "@/lib/courses";
import { inBrackets } from "@/lib/courses/types";
import { cmsSlugs, cmsSubtopic } from "@/lib/cms";

// Flashcards for any sub-topic written in the CMS.
type Props = { params: Promise<CourseParams & { slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => courseParams().flatMap((p) => cmsSlugs(`${p.board}/${p.subject}`).map((s) => ({ ...p, ...s })));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = await params;
  const course = courseOf(p);
  const { data, topic } = cmsSubtopic(course, p.slug);
  return pageMeta(
    `${data.title} flashcards · ${course.level} ${course.title}${topic.stage ? ` ${topic.stage}` : ""}`,
    `Free ${data.title.toLowerCase()} flashcards for ${course.board} ${course.title}${inBrackets(course)}. Flip through the key facts and mark what you're still learning.`,
    `${course.href}/${data.slug}/flashcards`,
  );
}

export default async function CmsFlashcardsPage({ params }: Props) {
  const p = await params;
  const course = courseOf(p);
  const { data, topic, current, next } = cmsSubtopic(course, p.slug);
  return (
    <>
      <Flashcards
        id={`${course.key}-${data.code}`}
        title={`${course.level} ${course.title} ${topic.stage ? `${topic.stage} ` : ""}${current.code} ${data.title}`}
        backHref={current.href ?? course.href}
        current={current}
        topic={topic}
        cards={data.cards}
        next={{ title: next ? `${next.code} - ${next.title}` : "More flashcards soon", href: next?.href && `${next.href}/flashcards` }}
        notes={{ lesson: `${course.key}-${data.slug}`, subject: course.title, minutes: data.minutes, list: data.notes.notes, body: <CmsNotesBody notes={data.notes.notes} /> }}
      />
      <SiteFooter />
    </>
  );
}
