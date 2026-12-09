"use client";

import { useState } from "react";
import { Silky, SilkyIcon } from "./Silky";
import { Lucide } from "./icons";
import { soonHref } from "@/lib/site";

// Cognito's layout: logo only at the top, one centred card with Silky peeking over its corner,
// and a link to the other page under the form.
// shortcut: there is no account backend yet, so submitting only validates the fields and says accounts
// aren't open; wire the submit handler to the real sign-in / sign-up API when it exists.
export default function AuthForm({ mode }: { mode: "signin" | "signup" }) {
  const signup = mode === "signup";
  const [show, setShow] = useState(false);
  const [sent, setSent] = useState(false);

  return (
    <div className="auth-page">
      <a href="/" className="brand auth-brand" aria-label="Thread Academy home">
        <SilkyIcon plain size={38} />
        <span className="wordmark">Thread <b>Academy</b></span>
      </a>

      <main id="main" className="auth-main">
        <div className="auth-card">
          <span className="auth-silky" aria-hidden="true">
            <Silky width={92} />
          </span>
          <h1>{signup ? "Create your free account" : "Welcome back"}</h1>
          <p className="auth-lede">
            {signup ? "Save your progress, vote for new subjects and get told when they're ready." : "Sign in to pick up where you left off."}
          </p>

          <form
            className="auth-form"
            onSubmit={(e) => {
              e.preventDefault();
              setSent(true);
            }}
          >
            {signup && (
              <div className="auth-row">
                <label>
                  <span>First name</span>
                  <input name="given-name" autoComplete="given-name" required />
                </label>
                <label>
                  <span>Surname</span>
                  <input name="family-name" autoComplete="family-name" required />
                </label>
              </div>
            )}
            <label>
              <span>Email</span>
              <input type="email" name="email" autoComplete="email" inputMode="email" spellCheck={false} required />
            </label>
            <label>
              <span className="auth-label-row">
                Password
                {!signup && <a href={soonHref("Password reset")} className="auth-small-link">Forgot password?</a>}
              </span>
              <span className="auth-password">
                <input
                  type={show ? "text" : "password"}
                  name="password"
                  autoComplete={signup ? "new-password" : "current-password"}
                  minLength={signup ? 8 : undefined}
                  aria-describedby={signup ? "password-hint" : undefined}
                  required
                />
                <button type="button" className="auth-eye" aria-label={show ? "Hide password" : "Show password"} aria-pressed={show} onClick={() => setShow((v) => !v)}>
                  <Lucide name={show ? "eye-off" : "eye"} size={18} />
                </button>
              </span>
              {signup && <small id="password-hint" className="auth-hint">At least 8 characters.</small>}
            </label>

            <button type="submit" className="btn btn-lime auth-submit">
              {signup ? "Create account" : "Sign in"}
            </button>

            <p className="auth-status" role="status">
              {sent && "Accounts aren't open yet. Every lesson is free to read without one, so you can start learning now."}
            </p>

            {signup && (
              <p className="auth-terms">
                By creating an account you agree to our <a href="/terms">Terms</a> and <a href="/privacy">Privacy Policy</a>.
              </p>
            )}
          </form>

          <p className="auth-switch">
            {signup ? "Already have an account?" : "New to Thread Academy?"}{" "}
            <a href={signup ? "/signin" : "/signup"}>{signup ? "Sign in" : "Create a free account"}</a>
          </p>
        </div>
      </main>
    </div>
  );
}
