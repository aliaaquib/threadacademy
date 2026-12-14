import type { Metadata } from "next";
import { pageMeta } from "@/lib/site";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import CourseNotes from "@/components/CourseNotes";
import { cmsMinutes } from "@/lib/cms";
import { CS, courseOf, courseParams, type CourseParams } from "@/lib/courses";
import { inBrackets } from "@/lib/courses/types";
import { CourseLd } from "@/components/StructuredData";

type Props = { params: Promise<CourseParams> };
export const dynamicParams = false;
export const generateStaticParams = courseParams;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const c = courseOf(await params);
  return pageMeta(`${c.level} ${c.title}${inBrackets(c)} · Thread Academy`, `Every topic of ${c.board} ${c.title}${c.code && ` ${c.code}`}, with short lessons, instant checks${c === CS ? " and exam-style questions" : ", quizzes and flashcards"}. Free, no sign-up.`, c.href);
}

export default async function CoursePage({ params }: Props) {
  const course = courseOf(await params);
  return (
    <>
      <CourseLd course={course} minutes={cmsMinutes(course.id) + (course === CS ? 12 : 0)} /> {/* + IGCSE CS 1.1, written in code */}
      <SiteHeader />
      <main id="main" className="course">
        <CourseNotes course={course} />
      </main>
      <SiteFooter />
    </>
  );
}
