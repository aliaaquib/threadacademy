import type { Metadata } from "next";
import { pageMeta } from "@/lib/site";
import LegalPage, { CONTACT, OWNER } from "@/components/LegalPage";

export const metadata: Metadata = pageMeta("Privacy Policy · Thread Academy", "What information Thread Academy collects when you use our free lessons, why we collect it, and the choices and rights you have.", "/privacy");

// Keep this in step with the code: the only cookie keeps teachers signed in to the CMS; lesson progress and the cookie choice are kept in the browser; Vercel Web Analytics (cookieless) counts visits.
const SECTIONS = [
  {
    id: "summary",
    title: "The short version",
    body: (
      <ul>
        <li>You can read every lesson without an account and without giving us any personal details.</li>
        <li>We don&rsquo;t use advertising or tracking cookies, and we don&rsquo;t sell your information.</li>
        <li>If you create an account, we only keep what we need to run it, and you can ask us to delete it.</li>
      </ul>
    ),
  },
  {
    id: "who",
    title: "Who we are",
    body: (
      <p>
        Thread Academy is run by {OWNER}, who is responsible for your information. You can contact us at {CONTACT}.
      </p>
    ),
  },
  {
    id: "collect",
    title: "What we collect",
    body: (
      <>
        <p>
          <b>When you read lessons.</b> We don&rsquo;t ask for anything. Like every website, the server that hosts Thread Academy records basic technical details for each
          visit, such as your IP address, browser type and the page you asked for. These logs are used to keep the site running and secure.
        </p>
        <p>
          <b>When you create an account.</b> Your first name, surname, email address and password. We never store your password itself, only a scrambled version that
          can&rsquo;t be turned back into it.
        </p>
        <p>
          <b>When you use your account.</b> The lessons you&rsquo;ve finished, the subjects you&rsquo;ve voted for and the subjects you&rsquo;ve asked to hear about.
        </p>
        <p>
          <b>When you ask for a teacher account, contribute or contact us.</b> Your name, email, the subject you want to write and anything else you send us.
        </p>
      </>
    ),
  },
  {
    id: "use",
    title: "How we use it",
    body: (
      <ul>
        <li>to run the site and your account;</li>
        <li>to email you about your account, or when a subject you asked about is ready;</li>
        <li>to credit you for lessons you helped write;</li>
        <li>to keep the site secure and fix problems.</li>
      </ul>
    ),
  },
  {
    id: "cookies",
    title: "Cookies",
    body: (
      <p>
        Thread Academy doesn&rsquo;t set any cookies when you read lessons, and it doesn&rsquo;t use advertising trackers. We count visits with Vercel Web Analytics, which
        doesn&rsquo;t use cookies and doesn&rsquo;t identify you; it tells us things like which pages are read, roughly which country visits come from and what kind
        of device is used. Your browser keeps your lesson progress, your language and your cookie choice on your own device; they aren&rsquo;t sent to us. When you first visit,
        we ask whether you accept non-essential cookies. We won&rsquo;t load anything non-essential unless you accept, and you can change your mind by clearing this
        site&rsquo;s data in your browser. Teachers who sign in to write lessons get one essential cookie, which keeps them signed in for a week.
      </p>
    ),
  },
  {
    id: "sharing",
    title: "Who we share it with",
    body: (
      <p>
        We don&rsquo;t sell your information or share it for advertising. We only share it with the services that help us run the site, such as our hosting and email
        providers. They may only use it to provide that service to us. We&rsquo;ll also share information if the law requires it.
      </p>
    ),
  },
  {
    id: "keep",
    title: "How long we keep it",
    body: (
      <p>
        We keep account details for as long as your account is open. When you delete your account, we delete your details within 30 days, apart from anything we must
        keep by law. Server logs are kept only for as long as they&rsquo;re needed to keep the site secure.
      </p>
    ),
  },
  {
    id: "children",
    title: "Children",
    body: (
      <>
        {/* India's Digital Personal Data Protection Act 2023: a child is anyone under 18. */}
        <p>
          Thread Academy is made for school students. Anyone can read the lessons without an account, so no consent is needed just to learn.
        </p>
        <p>
          If you&rsquo;re under 18, a parent or guardian must agree before you create an account, and we&rsquo;ll ask them to confirm it before the account is
          used. We don&rsquo;t track children&rsquo;s behaviour, show them targeted advertising, or use their information in any way that could harm them.
        </p>
        <p>
          A parent or guardian can ask to see, correct or delete their child&rsquo;s information, or withdraw consent and close the account, at any time by emailing{" "}
          {CONTACT}. If you think a child has given us information without permission, tell us and we&rsquo;ll delete it.
        </p>
      </>
    ),
  },
  {
    id: "rights",
    title: "Your choices and rights",
    body: (
      <p>
        You can ask us for a copy of the information we hold about you, ask us to correct it, or ask us to delete it. Email {CONTACT} and we&rsquo;ll reply within 30
        days. Depending on where you live, you may also be able to complain to your local data protection authority.
      </p>
    ),
  },
  {
    id: "security",
    title: "Keeping it safe",
    body: <p>The site is served over an encrypted connection (HTTPS), and only the people who need it to run Thread Academy can see account information.</p>,
  },
  {
    id: "changes",
    title: "Changes to this policy",
    body: <p>If we change how we handle your information, we&rsquo;ll update this page and the date at the top. If the change is important, we&rsquo;ll also tell account holders.</p>,
  },
];

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      updated="14 December 2026"
      intro={
        <p>
          This policy explains what information Thread Academy collects, why, and the choices you have. It should be read with our <a href="/terms">Terms of Use</a>.
        </p>
      }
      sections={SECTIONS}
    />
  );
}
