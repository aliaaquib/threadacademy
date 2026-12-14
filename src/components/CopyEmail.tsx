"use client";

import { useState } from "react";
import { CONTACT_EMAIL } from "@/lib/site";

export default function CopyEmail() {
  const [state, setState] = useState("Copy address");
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setState("Copied");
    } catch {
      setState("Select and copy the address above");
    }
    setTimeout(() => setState("Copy address"), 2500);
  };
  return (
    <button type="button" className="btn" onClick={copy}>
      <span aria-live="polite">{state}</span>
    </button>
  );
}
