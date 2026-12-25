"use client";

import { useEffect, useSyncExternalStore } from "react";
import { LANGS, getLang, onLang, restoreLang, setLang, type Lang } from "@/lib/i18n";

// Drawn here because Windows has no flag emoji. All are 24 by 16.
const FLAGS: Record<Lang, React.ReactNode> = {
  en: (
    <>
      <path fill="#012169" d="M0 0h24v16H0z" />
      <path stroke="#fff" strokeWidth="3.2" d="m0 0 24 16M24 0 0 16" />
      <path stroke="#c8102e" strokeWidth="1.2" d="m0 0 24 16M24 0 0 16" />
      <path stroke="#fff" strokeWidth="5.2" d="M12 0v16M0 8h24" />
      <path stroke="#c8102e" strokeWidth="3" d="M12 0v16M0 8h24" />
    </>
  ),
  ru: (
    <>
      <path fill="#fff" d="M0 0h24v16H0z" />
      <path fill="#0039a6" d="M0 5.33h24V16H0z" />
      <path fill="#d52b1e" d="M0 10.67h24V16H0z" />
    </>
  ),
  ky: (
    <>
      <path fill="#e8112d" d="M0 0h24v16H0z" />
      <circle cx="12" cy="8" r="4.3" fill="none" stroke="#ffef00" strokeWidth="1.6" strokeDasharray=".8 .55" />
      <circle cx="12" cy="8" r="3" fill="#ffef00" />
      <path stroke="#e8112d" strokeWidth=".6" fill="none" d="M10.2 6.6q2.4 1 3.6 3M13.8 6.6q-2.4 1-3.6 3" />
    </>
  ),
  tr: (
    <>
      <path fill="#e30a17" d="M0 0h24v16H0z" />
      <circle cx="9" cy="8" r="4" fill="#fff" />
      <circle cx="10" cy="8" r="3.2" fill="#e30a17" />
      <path fill="#fff" d="m12.3 8 3.26 1.06-2.01-2.77v3.42l2.01-2.77z" />
    </>
  ),
  hi: (
    <>
      <path fill="#fff" d="M0 0h24v16H0z" />
      <path fill="#ff9933" d="M0 0h24v5.33H0z" />
      <path fill="#138808" d="M0 10.67h24V16H0z" />
      <circle cx="12" cy="8" r="1.9" fill="none" stroke="#000080" strokeWidth=".5" />
      <path stroke="#000080" strokeWidth=".3" d="M12 6.1v3.8M10.1 8h3.8M10.66 6.66l2.68 2.68M13.34 6.66l-2.68 2.68" />
    </>
  ),
};
const EMOJI: Record<Lang, string> = { en: "🇬🇧", ru: "🇷🇺", ky: "🇰🇬", tr: "🇹🇷", hi: "🇮🇳" };

// A native list under the flag box, so it works the same with touch, keyboard and screen readers.
export default function LanguageToggle() {
  const lang = useSyncExternalStore(onLang, getLang, () => "en" as Lang);
  useEffect(restoreLang, []);
  return (
    <span className="lang">
      <svg width="24" height="16" viewBox="0 0 24 16" fill="none" aria-hidden="true">{FLAGS[lang]}</svg>
      <b aria-hidden="true">{lang.toUpperCase()}</b>
      <select aria-label="Language" value={lang} onChange={(e) => setLang(e.target.value as Lang).catch(() => {})}>
        {LANGS.map(([code, name]) => (
          <option key={code} value={code} lang={code}>{EMOJI[code]} {name}</option>
        ))}
      </select>
    </span>
  );
}
