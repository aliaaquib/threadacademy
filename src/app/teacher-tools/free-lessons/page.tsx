import type { Metadata } from "next";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import FeatureList from "@/components/FeatureList";
import { FREE_LESSONS, LESSON_SUBJECTS } from "@/lib/freeLessons";
import { pageMeta } from "@/lib/site";

export const metadata: Metadata = pageMeta("Free lessons for teachers · Thread Academy", "Free interactive lessons for teachers, by subject. Open one on your board and teach from it. No account needed.", "/teacher-tools/free-lessons");

export default function FreeLessonsPage() {
  return (
    <>
      <SiteHeader />
      <main id="main" className="pg labs">
        <header className="contact-intro">
          <a className="lab-back" href="/teacher-tools">
            Teacher tools
          </a>
          <h1>Free lessons</h1>
          <p>Interactive lessons to teach from your board, by subject.</p>
        </header>
        <FeatureList groups={LESSON_SUBJECTS.map((s) => ({ title: s.name, items: FREE_LESSONS.filter((l) => l.subject === s.name) }))} />
      </main>
      <SiteFooter />
    </>
  );
}
