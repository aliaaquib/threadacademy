import type { Metadata } from "next";
import { pageMeta } from "@/lib/site";
import SiteFooter from "@/components/SiteFooter";
import { CmsNotesBody } from "@/components/lesson/CmsNotes";
import { Quiz } from "@/components/lesson/Quiz";
import { COURSE } from "@/lib/courses/igcseComputerScience";
import { CS_COURSE, cmsSlugs, cmsSubtopic } from "@/lib/cms";

// Quiz for any sub-topic written in the CMS.
type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => cmsSlugs(CS_COURSE);

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { data } = cmsSubtopic(CS_COURSE, (await params).slug);
  return pageMeta(
    `${data.title} quiz · IGCSE Computer Science`,
    `Free ${data.title.toLowerCase()} quiz for Cambridge IGCSE Computer Science (0478). Quick practice questions, marked as you go, so you know what to revise next.`,
    `${COURSE.href}/${data.slug}/quiz`,
  );
}

export default async function CmsQuizPage({ params }: Props) {
  const { data, topic, current, next } = cmsSubtopic(CS_COURSE, (await params).slug);
  return (
    <>
      <Quiz
        id={`igcse-cs-${data.code}`}
        title={`IGCSE Computer Science ${data.code} ${data.title}`}
        backHref={current.href ?? COURSE.href}
        current={current}
        topic={topic}
        questions={data.quiz}
        next={{ title: next ? `${next.code} - ${next.title}` : "More quizzes soon", href: next?.href && `${next.href}/quiz` }}
        notes={{ lesson: `igcse-cs-${data.slug}`, subject: "Computer Science", minutes: data.minutes, list: data.notes.notes, body: <CmsNotesBody notes={data.notes.notes} /> }}
      />
      <SiteFooter />
    </>
  );
}
