import type { Metadata } from "next";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import ContributeForm from "@/components/ContributeForm";
import { Lucide } from "@/components/icons";
import { BENEFITS } from "@/lib/contribute";
import { pageMeta } from "@/lib/site";

export const metadata: Metadata = pageMeta(
  "Become a contributor · Thread Academy",
  "Help write free revision lessons for IGCSE and A Level students. Tell us about yourself and the subject you'd like to write, and we'll get back to you by email.",
  "/contribute",
);

export default function ContributePage() {
  return (
    <>
      <SiteHeader />
      <main id="main" className="contribute-page">
        <div className="contribute-intro">
          <p className="card-tag">Contribute</p>
          <h1>Help write free lessons</h1>
          <p>
            Thread Academy is free for every student. Contributors make that possible, one lesson at a time. Tell us a little about yourself and we&rsquo;ll reply by
            email, usually within a week.
          </p>
          <ul className="contribute-perks">
            {BENEFITS.map((b) => (
              <li key={b.text}>
                <i aria-hidden="true" style={{ background: b.tint, color: b.ink }}>
                  <Lucide name={b.icon} size={16} />
                </i>
                {b.text}
              </li>
            ))}
          </ul>
        </div>
        <div className="contribute-card">
          <ContributeForm />
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
