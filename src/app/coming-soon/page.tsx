import type { Metadata } from "next";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import { Silky } from "@/components/Silky";
import { ArrowRight } from "@/components/icons";
import SoonTitle from "./SoonTitle";

export const metadata: Metadata = {
  title: "Coming soon · Thread Academy",
  robots: { index: false },
};

// Where every link without a page yet lands (see components/ComingSoon.tsx); same look as the 404 page.
export default function ComingSoonPage() {
  return (
    <>
      <SiteHeader />
      <main id="main" className="not-found">
        <div className="not-found-art">
          <span className="not-found-code" aria-hidden="true">Soon</span>
          <Silky width={220} />
        </div>
        <SoonTitle />
        <p>We&rsquo;re building it right now. Silky is still writing this chapter, so check back soon.</p>
        <div className="not-found-actions">
          <a className="btn btn-lime" href="/subjects">
            Find your subject
            <ArrowRight />
          </a>
          <a className="btn" href="/">Go to the home page</a>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
