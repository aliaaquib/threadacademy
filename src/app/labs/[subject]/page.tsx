import type { Metadata } from "next";
import { notFound } from "next/navigation";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import { ArrowRight } from "@/components/icons";
import { LAB_SUBJECTS, labHref, labSubjectHref, labsOf } from "@/lib/labs";
import { unitOf } from "@/lib/freeLessons";
import { pageMeta } from "@/lib/site";
import { styleOf } from "@/lib/subjects";

export const dynamicParams = false;
export const generateStaticParams = () => LAB_SUBJECTS.map((s) => ({ subject: s.slug }));

type Props = { params: Promise<{ subject: string }> };
const find = async ({ params }: Props) => {
  const { subject } = await params;
  return LAB_SUBJECTS.find((s) => s.slug === subject);
};

export async function generateMetadata(props: Props): Promise<Metadata> {
  const s = await find(props);
  return s ? pageMeta(`${s.name} labs · Thread Academy`, `Free hands-on ${s.name} labs: try each idea for yourself until it makes sense.`, labSubjectHref(s)) : {};
}

export default async function LabSubjectPage(props: Props) {
  const s = await find(props);
  if (!s) notFound();
  const labs = labsOf(s);
  const st = styleOf(s.name);
  return (
    <>
      <SiteHeader />
      <main id="main" className="pg labs">
        <header className="contact-intro">
          <a className="lab-back" href="/labs">
            All labs
          </a>
          <h1>{s.name} labs</h1>
          <p>{labs.length ? "Pick a lab and try it for yourself." : `We're building the first ${s.name} labs now. Check back soon.`}</p>
        </header>
        {labs.length > 0 && (
          <ul className="lab-cards">
            {labs.map((l) => (
              <li key={l.slug}>
                <a href={labHref(l)} className="lab-card" style={{ "--tint": st.tint } as React.CSSProperties}>
                  <i aria-hidden="true">{st.icon}</i>
                  <span>
                    <b>{l.title}</b>
                    {unitOf(labHref(l)) && <small>{unitOf(labHref(l))}</small>}
                  </span>
                  <ArrowRight />
                </a>
              </li>
            ))}
          </ul>
        )}
      </main>
      <SiteFooter />
    </>
  );
}
