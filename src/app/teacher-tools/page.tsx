import type { Metadata } from "next";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import FeatureList from "@/components/FeatureList";
import { TOOL_CATEGORIES, TOOL_COUNT } from "@/lib/teacherTools";
import { pageMeta } from "@/lib/site";

export const metadata: Metadata = pageMeta("Teacher tools · Thread Academy", "The free teacher tools we are building: quizzes, reports, classroom tools, planning, resources and marking.", "/teacher-tools");

export default function TeacherToolsPage() {
  return (
    <>
      <SiteHeader />
      <main id="main" className="pg labs">
        <header className="contact-intro">
          <h1>Teacher tools</h1>
          <p>The {TOOL_COUNT} free tools we&rsquo;re building for teachers, by category.</p>
        </header>
        <FeatureList groups={TOOL_CATEGORIES.map((c) => ({ title: c.name, items: c.tools }))} />
      </main>
      <SiteFooter />
    </>
  );
}
