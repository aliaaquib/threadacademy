import type { Metadata } from "next";
import { pageMeta } from "@/lib/site";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import CourseNotes from "@/components/CourseNotes";

export const metadata: Metadata = pageMeta(
  "IGCSE Computer Science (0478) key terms · Thread Academy",
  "Every key term in Cambridge IGCSE Computer Science 0478 with a short definition, searchable A to Z or by topic. Free, no sign-up.",
  "/learn/cambridge-igcse/computer-science/key-terms",
);

export default function ComputerScienceKeyTerms() {
  return (
    <>
      <SiteHeader />
      <main id="main" className="course">
        <CourseNotes mode="key-terms" />
      </main>
      <SiteFooter />
    </>
  );
}
