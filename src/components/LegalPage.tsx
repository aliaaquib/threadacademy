import SiteHeader from "./SiteHeader";
import SiteFooter from "./SiteFooter";
import { CONTACT_EMAIL } from "@/lib/site";

// Have the terms and privacy text checked by someone qualified before launch.
export const OWNER = "Aaquib Ali";
export const CONTACT = <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>;
export const COUNTRY = "India";
export const UPDATED = "6 December 2026";

export default function LegalPage({ title, intro, sections, updated = UPDATED }: { title: string; intro: React.ReactNode; updated?: string; sections: { id: string; title: string; body: React.ReactNode }[] }) {
  return (
    <>
      <SiteHeader />
      <main id="main" className="legal">
        <header className="legal-head">
          <h1>{title}</h1>
          <p className="legal-date">Last updated {updated}</p>
          <div className="legal-intro">{intro}</div>
        </header>
        <nav className="legal-toc" aria-label="On this page">
          <b>On this page</b>
          <ol>
            {sections.map((s) => (
              <li key={s.id}>
                <a href={`#${s.id}`}>{s.title}</a>
              </li>
            ))}
          </ol>
        </nav>
        <div className="legal-body">
          {sections.map((s, i) => (
            <section id={s.id} key={s.id} aria-labelledby={`${s.id}-h`}>
              <h2 id={`${s.id}-h`}>
                {i + 1}. {s.title}
              </h2>
              {s.body}
            </section>
          ))}
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
