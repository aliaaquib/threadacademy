"use client";

import { useEffect, useRef, useState } from "react";
import { Lucide } from "./icons";
import { BENEFITS } from "@/lib/contribute";
import { SUBJECTS } from "@/lib/subjects";

export default function ContributeDialog({ subject, onClose }: { subject: string | null; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (subject && !d.open) {
      setCopied(false);
      d.showModal();
    } else if (!subject && d.open) d.close();
  }, [subject]);

  const share = async () => {
    const url = `${window.location.origin}/subjects`;
    const text = `Thread Academy is looking for people to help write ${subject} lessons.`;
    if (navigator.share) {
      try {
        await navigator.share({ title: "Help write free lessons", text, url });
      } catch {
        // user closed the share sheet
      }
      return;
    }
    await navigator.clipboard.writeText(`${text} ${url}`);
    setCopied(true);
  };

  // The header button passes "Thread Academy": no subject to pick on the form.
  const formHref = subject && SUBJECTS.some((x) => x.name === subject) ? `/contribute?subject=${encodeURIComponent(subject)}` : "/contribute";

  return (
    <dialog
      ref={ref}
      className="account-dialog contribute-dialog"
      aria-labelledby="contribute-title"
      onClose={onClose}
      onClick={(e) => e.target === ref.current && onClose()}
    >
      {subject && (
        <div className="account-body">
          <button type="button" className="account-close" aria-label="Close" onClick={onClose}>
            ×
          </button>
          <h2 id="contribute-title">Help write {subject}</h2>
          <p>Thread Academy is free for every student. Contributors make that possible, one lesson at a time.</p>
          <ul className="benefits">
            {BENEFITS.map((b) => (
              <li key={b.text}>
                <i aria-hidden="true" style={{ background: b.tint, color: b.ink }}>
                  <Lucide name={b.icon} size={16} />
                </i>
                {b.text}
              </li>
            ))}
          </ul>
          <div className="contribute-actions">
            <button type="button" className="btn" onClick={share}>
              <Lucide name="share" size={16} />
              {copied ? "Link copied" : "Share with a friend"}
            </button>
            <a className="btn btn-lime" href={formHref}>
              Become a contributor
            </a>
          </div>
          <p className="sr-only" aria-live="polite">{copied ? "Link copied to clipboard" : ""}</p>
        </div>
      )}
    </dialog>
  );
}
