import type { Metadata } from "next";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import { Chevron } from "@/components/icons";
import { LAB_SUBJECTS, labSubjectHref, labsOf } from "@/lib/labs";
import { pageMeta } from "@/lib/site";
import { styleOf } from "@/lib/subjects";

export const metadata: Metadata = pageMeta(
  "Labs · Thread Academy",
  "Free hands-on labs for Mathematics, Computer Science and Computing. Pick a subject, then press, flip and step through each idea until it makes sense.",
  "/labs",
);

// One card per subject (same cards as the Subjects page); each opens that subject's labs.
export default function LabsPage() {
  return (
    <>
      <SiteHeader />
      <main id="main" className="pg labs">
        <header className="contact-intro">
          <h1>Labs</h1>
          <p>Try each idea for yourself. Pick a subject to see its labs.</p>
        </header>
        <ul className="subject-cards lab-subjects">
          {LAB_SUBJECTS.map((s) => {
            const st = styleOf(s.name);
            const n = labsOf(s).length;
            return (
              <li key={s.slug}>
                <a href={labSubjectHref(s)} className="subject-card" style={{ "--tint": st.tint } as React.CSSProperties}>
                  <i aria-hidden="true">{st.icon}</i>
                  <span>
                    <b>{s.name}</b>
                    <small>{n ? `${n} lab${n === 1 ? "" : "s"}` : "Coming soon"}</small>
                  </span>
                  <Chevron />
                </a>
              </li>
            );
          })}
        </ul>
      </main>
      <SiteFooter />
    </>
  );
}
