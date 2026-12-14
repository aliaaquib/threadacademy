import type { Metadata } from "next";
import { pageMeta } from "@/lib/site";
import SiteFooter from "@/components/SiteFooter";
import { CmsNotesBody } from "@/components/lesson/CmsNotes";
import { Quiz } from "@/components/lesson/Quiz";
import { courseOf, courseParams, type CourseParams } from "@/lib/courses";
import { inBrackets } from "@/lib/courses/types";
import { cmsSlugs, cmsSubtopic } from "@/lib/cms";

// Quiz for any sub-topic written in the CMS.
type Props = { params: Promise<CourseParams & { slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => courseParams().flatMap((p) => cmsSlugs(`${p.board}/${p.subject}`).map((s) => ({ ...p, ...s })));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = await params;
  const course = courseOf(p);
  const { data, topic } = cmsSubtopic(course, p.slug);
  return pageMeta(
    `${data.title} quiz · ${course.level} ${course.title}${topic.stage ? ` ${topic.stage}` : ""}`,
    `Free ${data.title.toLowerCase()} quiz for ${course.board} ${course.title}${inBrackets(course)}. Quick practice questions, marked as you go, so you know what to revise next.`,
    `${course.href}/${data.slug}/quiz`,
  );
}

export default async function CmsQuizPage({ params }: Props) {
  const p = await params;
  const course = courseOf(p);
  const { data, topic, current, next } = cmsSubtopic(course, p.slug);
  return (
    <>
      <Quiz
        id={`${course.key}-${data.code}`}
        title={`${course.level} ${course.title} ${topic.stage ? `${topic.stage} ` : ""}${current.code} ${data.title}`}
        backHref={current.href ?? course.href}
        current={current}
        topic={topic}
        questions={data.quiz}
        next={{ title: next ? `${next.code} - ${next.title}` : "More quizzes soon", href: next?.href && `${next.href}/quiz` }}
        notes={{ lesson: `${course.key}-${data.slug}`, subject: course.title, minutes: data.minutes, list: data.notes.notes, body: <CmsNotesBody notes={data.notes.notes} /> }}
      />
      <SiteFooter />
    </>
  );
}
