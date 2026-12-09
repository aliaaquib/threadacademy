import type { Metadata } from "next";
import { pageMeta } from "@/lib/site";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import CourseNotes from "@/components/CourseNotes";
import { CourseLd } from "@/components/StructuredData";

export const metadata: Metadata = pageMeta(
  "IGCSE Computer Science (0478) · Thread Academy",
  "Every topic of Cambridge IGCSE Computer Science 0478, with short lessons, instant checks and exam-style questions. Free, no sign-up.",
  "/learn/cambridge-igcse/computer-science",
);

export default function ComputerScienceCourse() {
  return (
    <>
      <CourseLd />
      <SiteHeader />
      <main id="main" className="course">
        <CourseNotes />
      </main>
      <SiteFooter />
    </>
  );
}
