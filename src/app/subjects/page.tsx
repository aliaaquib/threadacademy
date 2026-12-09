import type { Metadata } from "next";
import { pageMeta } from "@/lib/site";
import SiteHeader from "@/components/SiteHeader";
import SubjectFinder from "@/components/SubjectFinder";
import SiteFooter from "@/components/SiteFooter";

export const metadata: Metadata = pageMeta("Choose your subject · Thread Academy", "Choose your exam board, level and subject. Free step-by-step notes, practice questions and revision, starting with Cambridge IGCSE. Edexcel and AQA coming soon.", "/subjects");

export default function SubjectsPage() {
  return (
    <>
      <SiteHeader />
      <main id="main">
        <SubjectFinder />
      </main>
      <SiteFooter />
    </>
  );
}
