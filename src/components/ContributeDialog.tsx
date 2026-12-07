"use client";

import { useEffect, useRef, useState } from "react";
import { Lucide, type LucideName } from "./icons";

// shortcut: these benefits are promises; make sure each one is real (contributors page, references) before launch.
const BENEFITS: { icon: LucideName; text: string; tint: string; ink: string }[] = [
  { icon: "award", text: "Credit on our contributors page", tint: "#fdf3d6", ink: "#8a5a00" },
  { icon: "graduation-cap", text: "A boost for uni applications", tint: "#e7f0fb", ink: "#2c5a96" },
  { icon: "pen-line", text: "Sharpen your own understanding", tint: "#efebfb", ink: "#5b4bb0" },
  { icon: "heart", text: "Keep learning free", tint: "#fbe9e2", ink: "#a5432a" },
  { icon: "globe", text: "Help students worldwide", tint: "#e4f4ec", ink: "#2f7a52" },
  { icon: "users", text: "Work with other students", tint: "#eef7cf", ink: "#3d5200" },
];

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
            <a href="#" className="btn btn-lime">Become a contributor</a>
          </div>
          <p className="sr-only" aria-live="polite">{copied ? "Link copied to clipboard" : ""}</p>
        </div>
      )}
    </dialog>
  );
}
