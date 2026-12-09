import type { Metadata } from "next";
import { pageMeta } from "@/lib/site";
import SiteFooter from "@/components/SiteFooter";
import { CmsNotesBody } from "@/components/lesson/CmsNotes";
import { Flashcards } from "@/components/lesson/Flashcards";
import { COURSE } from "@/lib/courses/igcseComputerScience";
import { CS_COURSE, cmsSlugs, cmsSubtopic } from "@/lib/cms";

// Flashcards for any sub-topic written in the CMS.
type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => cmsSlugs(CS_COURSE);

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { data } = cmsSubtopic(CS_COURSE, (await params).slug);
  return pageMeta(
    `${data.title} flashcards · IGCSE Computer Science`,
    `Free ${data.title.toLowerCase()} flashcards for Cambridge IGCSE Computer Science (0478). Flip through the key facts and mark what you're still learning.`,
    `${COURSE.href}/${data.slug}/flashcards`,
  );
}

export default async function CmsFlashcardsPage({ params }: Props) {
  const { data, topic, current, next } = cmsSubtopic(CS_COURSE, (await params).slug);
  return (
    <>
      <Flashcards
        id={`igcse-cs-${data.code}`}
        title={`IGCSE Computer Science ${data.code} ${data.title}`}
        backHref={current.href ?? COURSE.href}
        current={current}
        topic={topic}
        cards={data.cards}
        next={{ title: next ? `${next.code} - ${next.title}` : "More flashcards soon", href: next?.href && `${next.href}/flashcards` }}
        notes={{ lesson: `igcse-cs-${data.slug}`, subject: "Computer Science", minutes: data.minutes, list: data.notes.notes, body: <CmsNotesBody notes={data.notes.notes} /> }}
      />
      <SiteFooter />
    </>
  );
}
