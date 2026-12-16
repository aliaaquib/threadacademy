import type { Metadata } from "next";
import { pageMeta } from "@/lib/site";
import { BY_SUBJECT } from "@/lib/browse";
import SiteHeader from "@/components/SiteHeader";
import BrowseTree from "@/components/BrowseTree";
import SiteFooter from "@/components/SiteFooter";

export const metadata: Metadata = pageMeta("Browse by subject · Thread Academy", "Every subject on Thread Academy, then its curriculum, programme, stages, units and topics.", "/browse/subjects");

export default function BrowseSubjectsPage() {
  return (
    <>
      <SiteHeader />
      <main id="main">
        <BrowseTree view="By subject" title="Browse by subject" path="Subject → Curriculum → Programme → Stage → Unit → Topic" tree={BY_SUBJECT} />
      </main>
      <SiteFooter />
    </>
  );
}
