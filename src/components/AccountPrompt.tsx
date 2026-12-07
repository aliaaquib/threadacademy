"use client";

import { useEffect, useRef } from "react";
import { SilkyIcon } from "./Silky";

export type AccountAsk = { title: string; text: string; action: string } | null;

// A small notice pop-up (used for subjects that are still being written).
export default function AccountPrompt({ ask, onClose }: { ask: AccountAsk; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (ask && !d.open) d.showModal();
    else if (!ask && d.open) d.close();
  }, [ask]);

  return (
    <dialog
      ref={ref}
      className="account-dialog"
      aria-labelledby="account-title"
      onClose={onClose}
      onClick={(e) => e.target === ref.current && onClose()}
    >
      {ask && (
        <div className="account-body">
          <button type="button" className="account-close" aria-label="Close" onClick={onClose}>
            ×
          </button>
          <SilkyIcon size={48} />
          <h2 id="account-title">{ask.title}</h2>
          <p>{ask.text}</p>
          <div className="account-actions">
            <button type="button" className="btn btn-lime" onClick={onClose}>{ask.action}</button>
          </div>
        </div>
      )}
    </dialog>
  );
}
