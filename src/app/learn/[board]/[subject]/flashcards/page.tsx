import type { Metadata } from "next";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import CourseNotes from "@/components/CourseNotes";
import { courseOf, courseParams, type CourseParams } from "@/lib/courses";
import { courseMeta } from "@/lib/courses/meta";

type Props = { params: Promise<CourseParams> };
export const dynamicParams = false;
export const generateStaticParams = courseParams;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return courseMeta(courseOf(await params), "/flashcards");
}

export default async function CourseFlashcardsPage({ params }: Props) {
  const course = courseOf(await params);
  return (
    <>
      <SiteHeader />
      <main id="main" className="course">
        <CourseNotes course={course} mode="flashcards" />
      </main>
      <SiteFooter />
    </>
  );
}
