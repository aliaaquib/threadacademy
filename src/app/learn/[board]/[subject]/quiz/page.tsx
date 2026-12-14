import type { Metadata } from "next";
import { pageMeta } from "@/lib/site";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import CourseNotes from "@/components/CourseNotes";
import { courseOf, courseParams, type CourseParams } from "@/lib/courses";
import { inBrackets } from "@/lib/courses/types";

type Props = { params: Promise<CourseParams> };
export const dynamicParams = false;
export const generateStaticParams = courseParams;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const c = courseOf(await params);
  return pageMeta(`${c.level} ${c.title}${inBrackets(c)} quizzes · Thread Academy`, `Self-marking quizzes for every sub-topic of ${c.board} ${c.title}${c.code && ` ${c.code}`}. Free, no sign-up.`, `${c.href}/quiz`);
}

export default async function CourseQuizzesPage({ params }: Props) {
  const course = courseOf(await params);
  return (
    <>
      <SiteHeader />
      <main id="main" className="course">
        <CourseNotes course={course} mode="quiz" />
      </main>
      <SiteFooter />
    </>
  );
}
