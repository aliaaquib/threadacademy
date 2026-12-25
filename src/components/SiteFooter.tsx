"use client";

import { useState } from "react";
import { Chevron } from "./icons";
import { Silky, SilkyIcon } from "./Silky";
import { TOOL_CATEGORIES } from "@/lib/teacherTools";
import { subjectHref } from "@/lib/subjects";
import { AAQUIB_ALI, plainName } from "@/lib/authors";
import { SOCIAL_LINKS, soonHref } from "@/lib/site";

type Column = { title: string; links: string[]; more?: string };

// Cognito's layout: brand on the left, link columns on the right in two rows split by a line.
const TOP: Column[] = [
  { title: "Resources", links: ["Features", "Blog", "Help Centre"] },
  { title: "Teacher tools", links: [...TOOL_CATEGORIES[0].tools.slice(0, 7).map((t) => t.name), "All teacher tools"] },
  { title: "Company", links: ["About", "Contact", "Terms", "Privacy", "Cookies"] },
];

const SUBJECT_GROUPS: Column[] = [
  { title: "Sciences", links: ["Biology", "Chemistry", "Physics", "Psychology"], more: "science subjects" },
  { title: "Maths and computing", links: ["Mathematics", "Computer Science", "Computing", "ICT", "Design and Technology"], more: "maths and computing subjects" },
  { title: "Business and humanities", links: ["Economics", "Business Studies", "Accounting", "Geography", "History", "English Language", "Sociology"], more: "business and humanities subjects" },
];

// Links that have a page so far; the rest go to the Coming soon page (soonHref).
const PAGES: Record<string, string> = { Features: "/features", "All teacher tools": "/teacher-tools", About: "/about", Blog: "/blog", Contact: "/contact", Terms: "/terms", Privacy: "/privacy", Cookies: "/privacy#cookies" };
const SUBJECT_NAMES = new Set(SUBJECT_GROUPS.flatMap((g) => g.links));

// Desktop and tablet show every column open with a plain heading; phones show the button and fold each column (Cognito's footer).
function LinkColumn({ c }: { c: Column }) {
  const [open, setOpen] = useState(false);
  const id = `footer-${c.title.toLowerCase().replace(/\W+/g, "-")}`;
  return (
    <nav aria-label={c.title} data-open={open || undefined}>
      <b className="footer-head">{c.title}</b>
      <button type="button" className="footer-toggle" aria-expanded={open} aria-controls={id} onClick={() => setOpen((o) => !o)}>
        {c.title}
        <Chevron />
      </button>
      <div className="footer-col" id={id}>
        {c.links.map((l) => (
          <a href={PAGES[l] ?? (SUBJECT_NAMES.has(l) ? subjectHref(l) : soonHref(l))} key={l}>{l}</a>
        ))}
        {c.more && (
          <a href="/subjects" aria-label={`See all ${c.more}`}>See all ›</a>
        )}
      </div>
    </nav>
  );
}

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-card">
        <div className="footer-brand">
          <a href="/" className="footer-logo" aria-label="Thread Academy home">
            <SilkyIcon size={32} />
            <span className="wordmark">Thread <b>Academy</b></span>
          </a>
          <p>Free, structured lessons for school subjects, with worked examples, practice questions and revision.</p>
          {SOCIAL_LINKS.length > 0 && (
            <nav className="footer-social" aria-label="Thread Academy on social media">
              {SOCIAL_LINKS.map((s) => (
                <a key={s.name} href={s.url} rel="me noopener" target="_blank">{s.name}</a>
              ))}
            </nav>
          )}
          <small>© 2026 Thread Academy. All rights reserved.</small>
          <small>
            Developed by{" "}
            <a href={AAQUIB_ALI.website} target="_blank" rel="noopener">
              {plainName(AAQUIB_ALI)}
            </a>
          </small>
          <div className="footer-silky" aria-hidden="true">
            <Silky width={150} />
          </div>
        </div>
        <div className="footer-links">
          <div className="footer-row">
            {TOP.map((c) => <LinkColumn c={c} key={c.title} />)}
          </div>
          <div className="footer-row">
            {SUBJECT_GROUPS.map((c) => <LinkColumn c={c} key={c.title} />)}
          </div>
        </div>
      </div>
    </footer>
  );
}
