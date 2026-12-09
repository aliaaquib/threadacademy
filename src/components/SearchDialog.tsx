"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { SearchIcon, Sparkle } from "./icons";

export type SearchItem = { name: string; kind: string; href: string; tint: string; icon: React.ReactNode; ai?: boolean };

type Props = { open: boolean; onClose: () => void; items: SearchItem[]; popular: SearchItem[] };

// shortcut: searches the menu items in the browser; swap for a real lesson search once lessons exist.
export default function SearchDialog({ open, onClose, items, popular }: Props) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return q ? items.filter((i) => i.name.toLowerCase().includes(q) || i.kind.toLowerCase().includes(q)) : popular;
  }, [query, items, popular]);

  useEffect(() => {
    const d = dialogRef.current;
    if (!d) return;
    if (open && !d.open) {
      setQuery("");
      setActive(0);
      d.showModal();
    } else if (!open && d.open) d.close();
  }, [open]);

  useEffect(() => setActive(0), [query]);

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Escape") {
      e.preventDefault();
      onClose();
    } else if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      if (!results.length) return;
      const step = e.key === "ArrowDown" ? 1 : -1;
      setActive((a) => (a + step + results.length) % results.length);
    } else if (e.key === "Enter" && results[active]) {
      e.preventDefault();
      // A click, so links without a page yet show the Coming soon notice too.
      document.querySelector<HTMLAnchorElement>(`#search-result-${active} a`)?.click();
    }
  };

  return (
    <dialog
      ref={dialogRef}
      className="search-dialog"
      aria-label="Search"
      onClose={onClose}
      onClick={(e) => e.target === dialogRef.current && onClose()}
    >
      <div className="search-field">
        <SearchIcon />
        <input
          autoFocus
          type="text"
          inputMode="search"
          placeholder="Search subjects, features and tools"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={onKeyDown}
          aria-controls="search-results"
          aria-activedescendant={results[active] ? `search-result-${active}` : undefined}
        />
        <kbd>Esc</kbd>
      </div>
      {results.length ? (
        <ul id="search-results" className="search-results" role="listbox">
          {!query.trim() && <li className="search-hint" role="presentation">Popular</li>}
          {results.map((r, i) => (
            <li key={r.kind + r.name} id={`search-result-${i}`} role="option" aria-selected={i === active}>
              <a
                href={r.href}
                data-soon={r.name}
                className={`mega-subject${i === active ? " is-active" : ""}`}
                style={{ "--tint": r.tint } as React.CSSProperties}
                onMouseEnter={() => setActive(i)}
                onClick={onClose}
              >
                <i aria-hidden="true">{r.icon}</i>
                <span>
                  {r.name}
                  {r.ai && <Sparkle />}
                </span>
                <small>{r.kind}</small>
              </a>
            </li>
          ))}
        </ul>
      ) : (
        <p className="search-empty">No results for “{query.trim()}”. Try a subject, like Physics.</p>
      )}
    </dialog>
  );
}
