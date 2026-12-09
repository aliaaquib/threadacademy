import type { Metadata } from "next";
import { pageMeta } from "@/lib/site";
import LegalPage, { CONTACT, COUNTRY, OWNER } from "@/components/LegalPage";

export const metadata: Metadata = pageMeta("Terms of Use · Thread Academy", "The rules for using Thread Academy's free online lessons, practice questions, flashcards and accounts, and what you can share.", "/terms");

const SECTIONS = [
  {
    id: "about",
    title: "Who we are",
    body: (
      <p>
        Thread Academy is run by {OWNER}. In these terms, &ldquo;we&rdquo; and &ldquo;us&rdquo; mean Thread Academy, and &ldquo;you&rdquo; means anyone using the site.
      </p>
    ),
  },
  {
    id: "using",
    title: "Using Thread Academy",
    body: (
      <>
        <p>Every lesson is free to read, and you don&rsquo;t need an account to use them. You may use the site for your own learning and teaching.</p>
        <p>Please don&rsquo;t:</p>
        <ul>
          <li>copy large parts of the site to publish or sell somewhere else;</li>
          <li>try to break, overload or get around the security of the site;</li>
          <li>use automated tools to scrape the site in bulk;</li>
          <li>use the site to harass anyone or to break the law.</li>
        </ul>
      </>
    ),
  },
  {
    id: "accounts",
    title: "Accounts",
    body: (
      <>
        <p>
          Accounts are optional. When they open, an account will let you save your progress, vote for new subjects and get told when they&rsquo;re ready. Please give accurate
          details, keep your password to yourself, and tell us at {CONTACT} if you think someone else has used your account.
        </p>
        <p>
          If you are under 18, a parent or guardian must agree before you create an account, as our <a href="/privacy#children">Privacy Policy</a> explains. We may close
          an account that breaks these terms, and you can ask us to delete yours at any time.
        </p>
      </>
    ),
  },
  {
    id: "content",
    title: "Our content",
    body: (
      <>
        <p>
          The lessons, worked examples, questions, illustrations and characters on Thread Academy belong to us or to the people who wrote them. Teachers may show lessons in
          class and share links to them with students. For anything else, such as reprinting lessons, please ask us first.
        </p>
        <p>
          Exam board names, such as Cambridge, Pearson Edexcel, AQA, IB, College Board and CBSE, are used only to say which course a lesson matches. Thread Academy is not
          linked to or endorsed by any exam board.
        </p>
      </>
    ),
  },
  {
    id: "contributions",
    title: "Contributions",
    body: (
      <p>
        If you help write or review a lesson, you confirm the work is your own and doesn&rsquo;t copy anyone else&rsquo;s. You keep the rights to your work, and you give us
        permission to publish, edit and keep it on Thread Academy for free, with credit to you.
      </p>
    ),
  },
  {
    id: "accuracy",
    title: "Accuracy and exam results",
    body: (
      <p>
        We work hard to keep lessons correct and up to date, but mistakes can happen and syllabuses change. Always check important details against your exam board&rsquo;s own
        specification and your teacher. Any answers from the AI tutor can be wrong, so treat them as help, not as the final word. We can&rsquo;t promise any particular grade.
      </p>
    ),
  },
  {
    id: "links",
    title: "Links to other sites",
    body: <p>Some pages link to other websites. We don&rsquo;t control them and aren&rsquo;t responsible for what they contain.</p>,
  },
  {
    id: "liability",
    title: "Our responsibility to you",
    body: (
      <p>
        Thread Academy is provided free and &ldquo;as is&rdquo;. As far as the law allows, we aren&rsquo;t responsible for losses caused by using or being unable to use the
        site. Nothing in these terms limits any rights you have by law that can&rsquo;t be taken away.
      </p>
    ),
  },
  {
    id: "changes",
    title: "Changes to these terms",
    body: <p>We may update these terms as the site grows. When we do, we&rsquo;ll change the date at the top of this page. If the changes are important, we&rsquo;ll also tell account holders.</p>,
  },
  {
    id: "law",
    title: "Law",
    body: <p>These terms are governed by the law of {COUNTRY}.</p>,
  },
  {
    id: "contact",
    title: "Contact us",
    body: <p>Questions about these terms? Email us at {CONTACT}.</p>,
  },
];

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms of Use"
      intro={
        <p>
          These terms explain the rules for using Thread Academy. By using the site you agree to them. Our <a href="/privacy">Privacy Policy</a> explains how we handle your
          information.
        </p>
      }
      sections={SECTIONS}
    />
  );
}
