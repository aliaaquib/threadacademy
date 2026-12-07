import type { Metadata } from "next";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import { Silky } from "@/components/Silky";
import { ArrowRight } from "@/components/icons";

export const metadata: Metadata = {
  title: "Page not found · Thread Academy",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <>
      <SiteHeader />
      <main id="main" className="not-found">
        <div className="not-found-art">
          <span className="not-found-code" aria-hidden="true">404</span>
          <Silky width={220} />
        </div>
        <h1>This page has wandered off.</h1>
        <p>The link may be old, or the address may have a typo. Silky checked every chapter and couldn&rsquo;t find it.</p>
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
