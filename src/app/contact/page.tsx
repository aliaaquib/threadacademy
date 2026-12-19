import type { Metadata } from "next";
import CopyEmail from "@/components/CopyEmail";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import { ArrowRight } from "@/components/icons";
import { AAQUIB_ALI as A, authorHref, plainName } from "@/lib/authors";
import { CONTACT_EMAIL, pageMeta } from "@/lib/site";

export const metadata: Metadata = pageMeta(
  "Contact · Thread Academy",
  "Report a mistake in a lesson, suggest a topic, ask about using Thread Academy in class, or get help with your information. Email us and a person will reply.",
  "/contact",
);

// Opens an email with the subject, and the questions we need answered, already filled in.
const mail = (subject: string, body: string) => `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

const REASONS = [
  {
    title: "I found a mistake in a lesson",
    text: "Tell us the lesson, what it says now and what you think it should say.",
    href: mail("Mistake in a lesson", "Lesson:\r\nWhat it says now:\r\nWhat it should say:\r\n"),
  },
  {
    title: "I want a topic you don’t have",
    text: "Tell us your level and topic. It helps us decide what to write next.",
    href: mail("Topic request", "Level (IGCSE / O Level or A Level):\r\nSubject and topic:\r\n"),
  },
  {
    title: "I’m a teacher",
    text: "Show our lessons in class and share links with your students, free. Ask us anything else here.",
    href: mail("Question from a teacher", "Subject and level I teach:\r\nMy question:\r\n"),
  },
  {
    title: "I’d like to write lessons",
    text: "Use the contributor form. It asks what we need to know, so we can reply faster.",
    href: "/contribute",
  },
  {
    title: "I have a privacy request",
    text: "See, correct or delete your information, or your child’s. We reply within 30 days.",
    href: mail("Privacy request", "What I would like you to do:\r\n"),
  },
];

export default function ContactPage() {
  return (
    <>
      <SiteHeader />
      <main id="main" className="pg contact">
        <header className="contact-intro">
          <h1>Write to us</h1>
          <p>A person reads every message. We usually reply within a week.</p>
          <a className="contact-email" href={`mailto:${CONTACT_EMAIL}`}>
            {CONTACT_EMAIL}
          </a>
          <CopyEmail />
          <div className="contact-person">
            <img src={A.photo} alt="" width={56} height={56} />
            <p>
              Your message goes to <a href={authorHref(A)}>{plainName(A)}</a>, who runs Thread Academy.
            </p>
          </div>
        </header>
        <section className="contact-reasons">
          <h2>What is it about?</h2>
          <ul>
            {REASONS.map((r) => (
              <li key={r.title}>
                <a href={r.href}>
                  <span>
                    <b>{r.title}</b>
                    {r.text}
                  </span>
                  <ArrowRight />
                </a>
              </li>
            ))}
          </ul>
          <p>
            Please don&rsquo;t put passwords in an email. Our <a href="/privacy">privacy policy</a> says what we keep.
          </p>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
