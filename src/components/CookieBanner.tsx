"use client";

import { useEffect, useState } from "react";

// The visitor's choice, kept on this device. Anything non-essential added later (e.g. GA4) must check hasConsent() before loading.
const KEY = "ta:cookies";
export type CookieChoice = "all" | "essential";
export const hasConsent = () => typeof window !== "undefined" && localStorage.getItem(KEY) === "all";

// Shown once, on the first visit, until the visitor picks an option.
export default function CookieBanner() {
  const [show, setShow] = useState(false);
  useEffect(() => setShow(!localStorage.getItem(KEY)), []);

  const choose = (c: CookieChoice) => {
    localStorage.setItem(KEY, c);
    setShow(false);
  };

  if (!show) return null;
  return (
    <section className="cookie-banner" role="region" aria-labelledby="cookie-title">
      <h2 id="cookie-title" className="card-tag">Cookies</h2>
      <p>
        We use cookies to improve your experience. Learn more in our <a href="/privacy#cookies">privacy policy</a>.
      </p>
      <div className="cookie-actions">
        <button type="button" className="btn" onClick={() => choose("essential")}>Reject non-essential</button>
        <button type="button" className="btn btn-dark" onClick={() => choose("all")}>Accept all cookies</button>
      </div>
    </section>
  );
}
