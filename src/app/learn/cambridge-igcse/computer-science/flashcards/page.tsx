import type { Metadata } from "next";
import { pageMeta } from "@/lib/site";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import CourseNotes from "@/components/CourseNotes";

export const metadata: Metadata = pageMeta(
  "IGCSE Computer Science (0478) flashcards · Thread Academy",
  "Flashcards for the key facts in every sub-topic of Cambridge IGCSE Computer Science 0478. Free, no sign-up.",
  "/learn/cambridge-igcse/computer-science/flashcards",
);

export default function ComputerScienceFlashcards() {
  return (
    <>
      <SiteHeader />
      <main id="main" className="course">
        <CourseNotes mode="flashcards" />
      </main>
      <SiteFooter />
    </>
  );
}
