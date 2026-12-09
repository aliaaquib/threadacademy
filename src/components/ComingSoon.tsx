"use client";

import { useEffect } from "react";

// Any link on the site whose page isn't built yet (href="#") opens the Coming soon page, named after the link.
export default function ComingSoon() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element).closest?.("a");
      if (!a || a.getAttribute("href") !== "#") return;
      e.preventDefault();
      const name = (a.dataset.soon ?? a.textContent ?? "").replace(/[→›]/g, "").trim();
      location.href = name ? `/coming-soon?name=${encodeURIComponent(name)}` : "/coming-soon";
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);
  return null;
}
