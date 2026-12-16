import type { Metadata } from "next";
import { pageMeta } from "@/lib/site";
import { BY_CURRICULUM } from "@/lib/browse";
import SiteHeader from "@/components/SiteHeader";
import BrowseTree from "@/components/BrowseTree";
import SiteFooter from "@/components/SiteFooter";

export const metadata: Metadata = pageMeta("Browse by curriculum · Thread Academy", "Every curriculum on Thread Academy, from programme and subject down to each stage, unit and topic.", "/browse");

export default function BrowsePage() {
  return (
    <>
      <SiteHeader />
      <main id="main">
        <BrowseTree view="By curriculum" title="Browse by curriculum" path="Curriculum → Programme → Subject → Stage → Unit → Topic" tree={BY_CURRICULUM} />
      </main>
      <SiteFooter />
    </>
  );
}
