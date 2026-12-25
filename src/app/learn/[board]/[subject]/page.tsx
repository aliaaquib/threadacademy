import type { Metadata } from "next";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import CourseNotes from "@/components/CourseNotes";
import { cmsMinutes } from "@/lib/cms";
import { CS, courseOf, courseParams, type CourseParams } from "@/lib/courses";
import { courseMeta } from "@/lib/courses/meta";
import { CourseLd } from "@/components/StructuredData";

type Props = { params: Promise<CourseParams> };
export const dynamicParams = false;
export const generateStaticParams = courseParams;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return courseMeta(courseOf(await params), "");
}

export default async function CoursePage({ params }: Props) {
  const course = courseOf(await params);
  return (
    <>
      <CourseLd course={course} minutes={cmsMinutes(course.id) + (course === CS ? 35 : 0)} /> {/* + IGCSE CS 1.1, written in code */}
      <SiteHeader />
      <main id="main" className="course">
        <CourseNotes course={course} />
      </main>
      <SiteFooter />
    </>
  );
}
