import type { Metadata } from "next";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import { AuthorLd } from "@/components/StructuredData";
import { AAQUIB_ALI as A, authorHref } from "@/lib/authors";
import { COURSE } from "@/lib/courses/igcseComputerScience";
import { pageMeta } from "@/lib/site";

export const metadata: Metadata = pageMeta(`${A.name} · Thread Academy`, `${A.name}, ${A.role}. ${A.bio[0]}`, authorHref(A));

export default function AuthorPage() {
  return (
    <>
      <AuthorLd author={A} />
      <SiteHeader />
      <main id="main" className="author-page">
        <p className="card-tag">Author</p>
        <h1>{A.name}</h1>
        <p className="author-role">{A.role}</p>
        {A.bio.map((p) => (
          <p key={p}>{p}</p>
        ))}
        <h2>Courses</h2>
        <a className="author-course" href={COURSE.href}>
          <small>
            {COURSE.board} · {COURSE.code}
          </small>
          <b>{COURSE.title}</b>
        </a>
      </main>
      <SiteFooter />
    </>
  );
}
