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
  return pageMeta(`${c.level} ${c.title}${inBrackets(c)} key terms · Thread Academy`, `Every key term in ${c.board} ${c.title}${c.code && ` ${c.code}`} with a short definition, searchable A to Z or by topic. Free, no sign-up.`, `${c.href}/key-terms`);
}

export default async function CourseKeyTermsPage({ params }: Props) {
  const course = courseOf(await params);
  return (
    <>
      <SiteHeader />
      <main id="main" className="course">
        <CourseNotes course={course} mode="key-terms" />
      </main>
      <SiteFooter />
    </>
  );
}
