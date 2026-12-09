"use client";

import { useEffect, useState } from "react";
import { Lucide } from "./icons";
import { CMS_URL } from "@/lib/site";
import { SUBJECTS } from "@/lib/subjects";

// Must match the lists in the CMS (lib/requests.ts), which checks every answer again.
const ROLES = ["Secondary school student", "Sixth form / A Level student", "University student", "Teacher or tutor", "Other"];
const LEVELS = ["IGCSE / GCSE", "A Level", "Both"];
const HOURS = ["1–2 hours a week", "3–5 hours a week", "More than 5 hours a week"];

// The "Become a contributor" form on /contribute. Requests go to the CMS, which saves them and emails the admins.
export default function ContributeForm() {
  const [subject, setSubject] = useState("");
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");

  // /contribute?subject=Physics picks the subject the visitor came from (the page is static, so read it in the browser).
  useEffect(() => {
    const s = new URLSearchParams(window.location.search).get("subject");
    if (s && SUBJECTS.some((x) => x.name === s)) setSubject(s);
  }, []);

  const send = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget));
    setSending(true);
    setError("");
    try {
      const res = await fetch(`${CMS_URL}/api/contribute`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, consent: data.consent === "on" }),
      });
      const out = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string };
      if (res.ok && out.ok) {
        setSent(true);
        window.scrollTo(0, 0);
      } else setError(out.error ?? "We couldn't send your request. Please try again.");
    } catch {
      setError("We couldn't reach Thread Academy. Check your connection and try again.");
    }
    setSending(false);
  };

  if (sent)
    return (
      <div className="contribute-sent" role="status">
        <i className="contribute-done" aria-hidden="true">
          <Lucide name="circle-check" size={30} />
        </i>
        <h2>Thanks, we&rsquo;ve got your request</h2>
        <p>We&rsquo;ll read it and email you, usually within a week. Keep an eye on your inbox (and spam folder).</p>
        <a className="btn" href="/subjects">
          Back to subjects
        </a>
      </div>
    );

  return (
    <form className="auth-form contribute-form" onSubmit={send}>
    <div className="auth-row">
      <label>
        <span>Full name</span>
        <input name="name" autoComplete="name" maxLength={100} required />
      </label>
      <label>
        <span>Email</span>
        <input type="email" name="email" autoComplete="email" inputMode="email" spellCheck={false} maxLength={200} required />
      </label>
    </div>
    <div className="auth-row">
      <label>
        <span>Which best describes you?</span>
        <select name="role" required defaultValue="">
          <option value="" disabled>Choose one</option>
          {ROLES.map((r) => <option key={r}>{r}</option>)}
        </select>
      </label>
      <label>
        <span>Country</span>
        <input name="country" autoComplete="country-name" maxLength={80} required />
      </label>
    </div>
    <div className="auth-row">
      <label>
        <span>Subject you&rsquo;d like to write</span>
        <select name="subject" required value={subject} onChange={(e) => setSubject(e.target.value)}>
          <option value="" disabled>Choose a subject</option>
          {SUBJECTS.map((x) => <option key={x.name}>{x.name}</option>)}
        </select>
      </label>
      <label>
        <span>Level</span>
        <select name="level" required defaultValue="">
          <option value="" disabled>Choose a level</option>
          {LEVELS.map((l) => <option key={l}>{l}</option>)}
        </select>
      </label>
    </div>
    <label>
      <span>Your grade or experience in this subject</span>
      <input name="grade" placeholder="e.g. A* at IGCSE, or I teach it at A Level" maxLength={200} required />
    </label>
    <label>
      <span>Why would you like to help?</span>
      <textarea name="why" rows={4} minLength={20} maxLength={2000} placeholder="What you enjoy about the subject, and which topics you'd most like to write." required />
    </label>
    <div className="auth-row">
      <label>
        <span>Time you could give</span>
        <select name="hours" required defaultValue="">
          <option value="" disabled>Choose one</option>
          {HOURS.map((h) => <option key={h}>{h}</option>)}
        </select>
      </label>
      <label>
        <span>
          Example of your notes <em className="contribute-optional">optional</em>
        </span>
        <input type="url" name="sample" inputMode="url" placeholder="https://" maxLength={300} />
      </label>
    </div>
    {/* Hidden from people; bots fill it in and their requests are dropped. */}
    <input className="contribute-trap" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />
    <label className="contribute-consent">
      <input type="checkbox" name="consent" required />
      <span>
        Thread Academy can keep these details and email me about contributing. See our <a href="/privacy">privacy policy</a>.
      </span>
    </label>
    {error && <p className="contribute-error" role="alert">{error}</p>}
    <div className="contribute-foot">
      <a href="/subjects" className="report-cancel">
        Back to subjects
      </a>
      <button type="submit" className="btn btn-lime" disabled={sending}>
        {sending ? "Sending…" : "Send request"}
      </button>
    </div>
  </form>
  );
}
