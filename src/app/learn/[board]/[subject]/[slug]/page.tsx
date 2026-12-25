import type { Metadata } from "next";
import { ExamCorner, ExamQuestion, NextUp, Recall } from "@/components/lesson/Blocks";
import { CmsNotesBody, rich } from "@/components/lesson/CmsNotes";
import { Check, KeyTerms, NotesFeedback, Summary } from "@/components/lesson/Interactive";
import { NextRow, NotesPage } from "@/components/lesson/NotesPage";
import { courseOf, courseParams, type CourseParams } from "@/lib/courses";
import { lessonMeta } from "@/lib/courses/meta";
import { cmsSlugs, cmsSubtopic } from "@/lib/cms";

// Notes for any sub-topic written in the CMS; IGCSE CS 1.1 Number systems is written in code in its own folder.
type Props = { params: Promise<CourseParams & { slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => courseParams().flatMap((p) => cmsSlugs(`${p.board}/${p.subject}`).map((s) => ({ ...p, ...s })));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = await params;
  const course = courseOf(p);
  const { data, topic } = cmsSubtopic(course, p.slug);
  return lessonMeta(course, "notes", { ...data, stage: topic.stage, exam: !!data.notes.exam?.length });
}

export default async function CmsNotesPage({ params }: Props) {
  const p = await params;
  const course = courseOf(p);
  const { data, topic, current, next } = cmsSubtopic(course, p.slug);
  const { recall, notes, exam, summary } = data.notes;
  const title = `${course.level} ${course.title} ${topic.stage ? `${topic.stage} ` : ""}${current.code} ${data.title}`;
  return (
    <NotesPage
      id={`${course.key}-${data.slug}`}
      subject={course.title}
      backHref={course.href}
      current={current}
      topic={topic}
      minutes={data.minutes}
      notes={notes}
      quizHref={`${course.href}/${data.slug}/quiz`}
      flashcardsHref={`${course.href}/${data.slug}/flashcards`}
      end={
        <>
          <KeyTerms terms={data.terms} />
          <Summary id="key-points" points={summary}>
            <NextRow quizHref={`${course.href}/${data.slug}/quiz`} flashcardsHref={`${course.href}/${data.slug}/flashcards`}>
              {next && <NextUp title={`${next.code} - ${next.title}`} href={next.href} />}
            </NextRow>
            <NotesFeedback id={`${course.key}-${data.code}`} title={title} />
          </Summary>
        </>
      }
    >
      {recall?.length ? (
        <Recall>
          {recall.map((c, i) => (
            <Check key={i} id={`recall-${i + 1}`} save={false} question={c.question} options={c.options} answer={c.answer} explain={rich(c.explain)} />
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
