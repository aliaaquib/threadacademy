import type { Metadata } from "next";
import { pageMeta } from "@/lib/site";
import { ExamCorner, ExamQuestion, NextUp, Recall } from "@/components/lesson/Blocks";
import { CmsNotesBody, rich } from "@/components/lesson/CmsNotes";
import { Check, KeyTerms, NotesFeedback, Summary } from "@/components/lesson/Interactive";
import { NextRow, NotesPage } from "@/components/lesson/NotesPage";
import { COURSE } from "@/lib/courses/igcseComputerScience";
import { CS_COURSE, cmsSlugs, cmsSubtopic } from "@/lib/cms";

// Notes for any sub-topic written in the CMS; 1.1 Number systems is written in code in its own folder.
type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => cmsSlugs(CS_COURSE);

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { data } = cmsSubtopic(CS_COURSE, (await params).slug);
  // Short CMS descriptions get the course context added, so search snippets aren't thin.
  const description = data.description.length < 110 ? `${data.description} Free IGCSE Computer Science (0478) notes with instant checks and exam-style questions.` : data.description;
  return pageMeta(`${data.code} ${data.title} · IGCSE Computer Science`, description, `${COURSE.href}/${data.slug}`);
}

export default async function CmsNotesPage({ params }: Props) {
  const { data, topic, current, next } = cmsSubtopic(CS_COURSE, (await params).slug);
  const { recall, notes, exam, summary } = data.notes;
  const title = `IGCSE Computer Science ${data.code} ${data.title}`;
  return (
    <NotesPage
      id={`igcse-cs-${data.slug}`}
      subject="Computer Science"
      backHref={COURSE.href}
      current={current}
      topic={topic}
      minutes={data.minutes}
      notes={notes}
      quizHref={`${COURSE.href}/${data.slug}/quiz`}
      flashcardsHref={`${COURSE.href}/${data.slug}/flashcards`}
      end={
        <>
          <KeyTerms terms={data.terms} />
          <Summary id="key-points" points={summary}>
            <NextRow quizHref={`${COURSE.href}/${data.slug}/quiz`} flashcardsHref={`${COURSE.href}/${data.slug}/flashcards`}>
              {next && <NextUp title={`${next.code} - ${next.title}`} href={next.href} />}
            </NextRow>
            <NotesFeedback id={`igcse-cs-${data.code}`} title={title} />
          </Summary>
        </>
      }
    >
      {recall?.length ? (
        <Recall>
          {recall.map((c, i) => (
            <Check key={i} id={`recall-${i + 1}`} question={c.question} options={c.options} answer={c.answer} explain={rich(c.explain)} />
          ))}
        </Recall>
      ) : null}

      <CmsNotesBody notes={notes} />

      {exam?.length ? (
        <ExamCorner>
          {exam.map((e, i) => (
            <ExamQuestion key={i} question={rich(e.question)} marks={e.marks} scheme={e.scheme.map(rich)} note={e.note && rich(e.note)} />
          ))}
        </ExamCorner>
      ) : null}
    </NotesPage>
  );
}
