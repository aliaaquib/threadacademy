"use client";

import { useEffect, useState } from "react";
import { Silky, SilkyIcon } from "./Silky";
import { Lucide } from "./icons";
import { sendRequest } from "@/lib/contribute";
import { CMS_URL } from "@/lib/site";
import LanguageToggle from "./LanguageToggle";

// Teacher accounts only: students need none. Signing in posts straight to the CMS, which opens it or sends them back here with ?error=1.
// Asking for an account sends a request the admin sees in the CMS; the admin picks the subjects and the CMS emails a one-time password.
// Cognito's layout: logo only at the top, one centred card with Silky peeking over its corner, and a link to the other page under the form.
export default function AuthForm({ mode }: { mode: "signin" | "signup" }) {
  const signup = mode === "signup";
  const [show, setShow] = useState(false);
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");

  // The page is static, so read the address in the browser.
  useEffect(() => {
    if (!signup && new URLSearchParams(window.location.search).has("error")) setError("That email and password don't match a teacher account.");
  }, [signup]);

  const ask = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const { first, last, ...data } = Object.fromEntries(new FormData(e.currentTarget));
    setSending(true);
    // Sending the form is the agreement: the terms are linked right under the button.
    const problem = await sendRequest({ ...data, kind: "account", name: `${first} ${last}`, consent: true });
    setSending(false);
    setError(problem ?? "");
    setSent(!problem);
  };

  return (
    <div className="auth-page">
      <a href="/" className="brand auth-brand" aria-label="Thread Academy home">
        <SilkyIcon plain size={38} />
        <span className="wordmark">Thread <b>Academy</b></span>
      </a>
      <LanguageToggle />

      <main id="main" className="auth-main">
        <div className="auth-card">
          <span className="auth-silky" aria-hidden="true">
            <Silky width={92} />
          </span>
          {sent ? (
            <div role="status">
              <h1>Thanks, we&rsquo;ve got your request</h1>
              <p className="auth-lede">We&rsquo;ll choose your subjects and email you a password to sign in with. Keep an eye on your inbox (and spam folder).</p>
            </div>
          ) : (
          <>
          <h1>{signup ? "Create your free teacher account" : "Welcome back, teacher"}</h1>
          <p className="auth-lede">
            {signup ? "Write lessons for students everywhere. Tell us your subject and we'll set up your account." : "Sign in to write your lessons, quizzes and flashcards."}
          </p>

          <form
            className="auth-form"
            {...(signup ? { onSubmit: ask } : { method: "post", action: `${CMS_URL}/api/login` })}
          >
            {signup && (
              <div className="auth-row">
                <label>
                  <span>First name</span>
                  <input name="first" autoComplete="given-name" maxLength={50} required />
                </label>
                <label>
                  <span>Surname</span>
                  <input name="last" autoComplete="family-name" maxLength={49} required />
                </label>
              </div>
            )}
            <label>
              <span>Email</span>
              <input type="email" name="email" autoComplete="email" inputMode="email" spellCheck={false} maxLength={200} required />
            </label>
            {signup ? (
              <>
                <label>
                  <span>Subject you want to write</span>
                  <input name="subject" maxLength={80} placeholder="e.g. Arabic" aria-describedby="subject-hint" required />
                  <small id="subject-hint" className="auth-hint">Writing more than one? Separate them with commas.</small>
                </label>
                {/* Hidden from people; bots fill it in and their requests are dropped. */}
                <input className="contribute-trap" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />
              </>
            ) : (
            <label>
              <span className="auth-label-row">
                Password
                <a href={`${CMS_URL}/forgot`} className="auth-small-link">Forgot password?</a>
              </span>
              <span className="auth-password">
                <input
                  type={show ? "text" : "password"}
                  name="password"
                  autoComplete="current-password"
                  required
                />
                <button type="button" className="auth-eye" aria-label={show ? "Hide password" : "Show password"} aria-pressed={show} onClick={() => setShow((v) => !v)}>
                  <Lucide name={show ? "eye-off" : "eye"} size={18} />
                </button>
              </span>
            </label>
            )}

            {error && <p className="contribute-error" role="alert">{error}</p>}
            <button type="submit" className="btn btn-lime auth-submit" disabled={sending}>
              {signup ? (sending ? "Sending…" : "Create account") : "Sign in"}
            </button>

            {signup && (
              <p className="auth-terms">
                By asking for an account you agree to our <a href="/terms">Terms</a> and <a href="/privacy">Privacy Policy</a>.
              </p>
            )}
          </form>

          </>
          )}

          <p className="auth-switch">
            {signup ? "Already have an account?" : "New teacher?"}{" "}
            <a href={signup ? "/signin" : "/signup"}>{signup ? "Sign in" : "Create a free account"}</a>
          </p>
          <p className="auth-terms">Students don&rsquo;t need an account. <a href="/subjects">Every lesson is free to read</a>.</p>
        </div>
      </main>
    </div>
  );
}
