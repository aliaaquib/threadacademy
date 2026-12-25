import type { Metadata } from "next";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import FeatureList from "@/components/FeatureList";
import { FEATURE_GROUPS } from "@/lib/features";
import { pageMeta } from "@/lib/site";

export const metadata: Metadata = pageMeta("All features · Thread Academy", "Everything on Thread Academy for learning and practising: revision notes, flashcards, quizzes, labs and more on the way.", "/features");

export default function FeaturesPage() {
  return (
    <>
      <SiteHeader />
      <main id="main" className="pg labs">
        <header className="contact-intro">
          <h1>All features</h1>
          <p>Everything for learning and practising. The ones marked Soon are still being built.</p>
        </header>
        <FeatureList groups={FEATURE_GROUPS.map((g) => ({ ...g, items: g.items.filter((f) => f.href !== "/features") }))} />
      </main>
      <SiteFooter />
    </>
  );
}
