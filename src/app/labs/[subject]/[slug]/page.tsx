import type { Metadata } from "next";
import { notFound } from "next/navigation";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import BinaryLab from "@/components/labs/BinaryLab";
import BubbleSortLab from "@/components/labs/BubbleSortLab";
import FramedLab, { framedSrc } from "@/components/labs/FramedLab";
import LogicGateLab from "@/components/labs/LogicGateLab";
import StandardFormLab, { FullScreenButton } from "@/components/labs/StandardFormLab";
import { LABS, LAB_SUBJECTS, labHref, labLessons, labSubjectHref } from "@/lib/labs";
import { unitOf } from "@/lib/freeLessons";
import { pageMeta } from "@/lib/site";

const LAB_PARTS: Record<string, React.ComponentType> = {
  "binary-switches": BinaryLab,
  "logic-gates": LogicGateLab,
  "bubble-sort": BubbleSortLab,
  "standard-and-ordinary-form": StandardFormLab,
};

export const dynamicParams = false;
export const generateStaticParams = () => LABS.map((l) => ({ subject: l.subject, slug: l.slug }));

type Props = { params: Promise<{ subject: string; slug: string }> };
const find = async ({ params }: Props) => {
  const { subject, slug } = await params;
  return LABS.find((l) => l.subject === subject && l.slug === slug);
};

export async function generateMetadata(props: Props): Promise<Metadata> {
  const l = await find(props);
  return l ? pageMeta(`${l.title} lab · Thread Academy`, l.text, labHref(l)) : {};
}

export default async function LabPage(props: Props) {
  const l = await find(props);
  const Part = l && LAB_PARTS[l.slug];
  const s = LAB_SUBJECTS.find((x) => x.slug === l?.subject);
  if (!l || !s || !(Part || l.framed)) notFound();
  return (
    <>
      <SiteHeader />
      <main id="main" className="pg labs">
        <header className="contact-intro">
          <a className="lab-back" href={labSubjectHref(s)}>
            {s.name} labs
          </a>
          <div className="lab-title">
            <h1>{l.title}</h1>
            {l.fullScreen && <FullScreenButton />}
            {l.framed && (
              <a className="btn lab-fs" href={framedSrc(l.slug)} target="_blank" rel="noopener">
                Open full screen
              </a>
            )}
          </div>
          {unitOf(labHref(l)) && <p className="lab-unit">{unitOf(labHref(l))}</p>}
          <p>{l.text}</p>
        </header>
        {Part ? <Part /> : <FramedLab slug={l.slug} title={l.title} />}
        {l.lessons.length > 0 && (
        <section className="lab-lessons">
          <h2>Read the lesson</h2>
          <ul>
            {labLessons(l).map((x) => (
              <li key={x.href}>
                <a href={x.href}>{x.title}</a> <small>{x.course.board} {x.course.title}</small>
              </li>
            ))}
          </ul>
        </section>
        )}
      </main>
      <SiteFooter />
    </>
  );
}
