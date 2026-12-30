"use client";

import { useEffect, useRef, useState } from "react";
import { SilkyIcon } from "./Silky";
import SearchDialog, { type SearchItem } from "./SearchDialog";
import { Chevron, FeatureIcon, SearchIcon, Sparkle } from "./icons";
import { FEATURE_GROUPS } from "@/lib/features";
import { FREE_LESSONS } from "@/lib/freeLessons";
import { TOOLS, TOOL_CATEGORIES, TOOL_COUNT, toolsHref } from "@/lib/teacherTools";
import { LIVE_SUBJECTS, POPULAR, SUBJECTS, subjectHref } from "@/lib/subjects";
import { WRITING_SUBJECTS } from "@/lib/writing";
import ContributeDialog from "./ContributeDialog";
import LanguageToggle from "./LanguageToggle";
import { soonHref } from "@/lib/site";

type MenuId = "course" | "features" | "tools" | null;

const LINKS = [["Play & Learn", "/play"], ["Blog", "/blog"]];

// Same icon + tint as each item's row in the menus, so search rows look identical.
const SEARCH_ITEMS: SearchItem[] = [
  ...SUBJECTS.map((x) => ({ name: x.name, kind: "Subject", href: subjectHref(x.name), tint: x.tint, icon: x.icon })),
  ...FEATURE_GROUPS.flatMap((g) => g.items).map((f) => ({ name: f.name, kind: "Feature", href: f.href ?? soonHref(f.name), tint: f.tint, icon: <FeatureIcon name={f.icon} /> })),
  ...FREE_LESSONS.map((l) => ({ name: l.name, kind: "Free lesson", href: l.href, tint: l.tint, icon: l.icon })),
  ...TOOLS.flatMap((c) => c.tools).map((t) => ({ name: t.name, kind: "Teacher tool", href: t.href ?? soonHref(t.name), tint: t.tint, icon: <FeatureIcon name={t.icon} />, ai: t.ai })),
];
// Empty search shows the same Popular list as the Subjects menu.
const SEARCH_POPULAR = POPULAR.map((n) => SEARCH_ITEMS.find((i) => i.kind === "Subject" && i.name === n)!);

export default function SiteHeader() {
  const [open, setOpen] = useState<MenuId>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [contribute, setContribute] = useState<string | null>(null);
  // null until mounted, so the static HTML doesn't guess the platform and then flicker.
  const [isMac, setIsMac] = useState<boolean | null>(null);

  useEffect(() => {
    setIsMac(/mac|iphone|ipad/i.test(navigator.platform || navigator.userAgent));
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault(); // stops the browser's own Ctrl+K address-bar search
        setOpen(null);
        setMobileOpen(false);
        setSearchOpen((o) => !o);
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);
  const [toolCat, setToolCat] = useState(TOOL_CATEGORIES[0].name);
  const activeTools = TOOL_CATEGORIES.find((c) => c.name === toolCat)!;
  const navRef = useRef<HTMLElement>(null);
  const pointerRef = useRef("");

  useEffect(() => {
    if (!open) return;
    const onClick = (e: MouseEvent) => {
      if (!navRef.current?.contains(e.target as Node)) setOpen(null);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
    };
    document.addEventListener("click", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("click", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const toggle = (id: Exclude<MenuId, null>) => setOpen((cur) => (cur === id ? null : id));
  // Hover opens the Subjects menu for mouse users only; on touch, a tap fires the same events and would fight the click toggle.
  const hover = (id: Exclude<MenuId, null>) => ({
    onPointerEnter: (e: React.PointerEvent) => e.pointerType === "mouse" && setOpen(id),
    onPointerLeave: (e: React.PointerEvent) => e.pointerType === "mouse" && setOpen((cur) => (cur === id ? null : cur)),
  });
  const clickMenu = (id: Exclude<MenuId, null>) => {
    // A mouse has already opened it by hovering, so a click shouldn't close it again.
    if (pointerRef.current === "mouse") setOpen(id);
    else toggle(id);
    pointerRef.current = "";
  };
  const subjectRow = (name: string) => {
    const sub = SUBJECTS.find((x) => x.name === name)!;
    if (!LIVE_SUBJECTS.includes(name))
      return (
        <span className="mega-subject is-soon" aria-disabled="true" key={name} style={{ "--tint": sub.tint } as React.CSSProperties}>
          <i aria-hidden="true">{sub.icon}</i>
          <span>{name}</span>
          <em className="soon">{WRITING_SUBJECTS.includes(name) ? "Being written" : "Soon"}</em>
        </span>
      );
    return (
      <a href={subjectHref(name)} className="mega-subject" key={name} style={{ "--tint": sub.tint } as React.CSSProperties}>
        <i aria-hidden="true">{sub.icon}</i>
        <span>{name}</span>
        <Chevron />
      </a>
    );
  };

  return (
    <header className="site-header">
      <div className="header-bar">
        <a href="/" className="brand" aria-label="Thread Academy home">
          <SilkyIcon plain size={38} />
          <span className="wordmark">Thread <b>Academy</b></span>
        </a>

        <nav ref={navRef} aria-label="Main menu" className="primary-nav">
          <div className="dropdown" {...hover("course")}>
            <button type="button" className="nav-item" aria-expanded={open === "course"} aria-controls="menu-course"
              onPointerDown={(e) => (pointerRef.current = e.pointerType)}
              onClick={() => clickMenu("course")}
            >
              Subjects
              <Chevron />
            </button>
            <div className="menu-panel menu-mega" id="menu-course" hidden={open !== "course"}>
              <div className="mega-subjects">
                <small>Popular</small>
                <div className="mega-grid">{POPULAR.map(subjectRow)}</div>
                <small>All subjects</small>
                <div className="mega-grid">{SUBJECTS.map((x) => subjectRow(x.name))}</div>
              </div>
            </div>
          </div>

          <div className="dropdown" {...hover("features")}>
            <button
              type="button"
              className="nav-item"
              aria-expanded={open === "features"}
              aria-controls="menu-features"
              onPointerDown={(e) => (pointerRef.current = e.pointerType)}
              onClick={() => clickMenu("features")}
            >
              Features
              <Chevron />
            </button>
            <div className="menu-panel menu-features" id="menu-features" hidden={open !== "features"}>
              {FEATURE_GROUPS.map((g) => (
                <div className="mega-subjects" key={g.title}>
                  <small>{g.title}</small>
                  {g.items.map((f) => (
                    <a href={f.href ?? soonHref(f.name)} className="mega-subject" key={f.name} style={{ "--tint": f.tint } as React.CSSProperties}>
                      <i aria-hidden="true"><FeatureIcon name={f.icon} /></i>
                      <span>{f.name}</span>
                      <Chevron />
                    </a>
                  ))}
                </div>
              ))}
            </div>
          </div>

          <div className="dropdown" {...hover("tools")}>
            <button
              type="button"
              className="nav-item"
              aria-expanded={open === "tools"}
              aria-controls="menu-tools"
              onPointerDown={(e) => (pointerRef.current = e.pointerType)}
              onClick={() => clickMenu("tools")}
            >
              Teacher Tool
              <Chevron />
            </button>
            <div className="menu-panel menu-mega menu-tools" id="menu-tools" hidden={open !== "tools"}>
              <p className="tools-head">Free teacher tools</p>
              <div className="mega-subjects tools-cats">
                <small>Categories</small>
                {TOOL_CATEGORIES.map((c) => (
                  <button
                    type="button"
                    key={c.name}
                    className="mega-cat"
                    aria-pressed={toolCat === c.name}
                    onClick={() => setToolCat(c.name)}
                    onPointerEnter={(e) => e.pointerType === "mouse" && setToolCat(c.name)}
                  >
                    <span>{c.name}</span>
                    <Chevron />
                  </button>
                ))}
                <a href="/teacher-tools" className="tools-all">All {TOOL_COUNT} tools →</a>
              </div>
              <div className="mega-subjects">
                <small>{activeTools.name}</small>
                <div className="tools-grid">
                  {activeTools.tools.map((t) => (
                    <a href={t.href ?? soonHref(t.name)} className="mega-subject" key={t.name} style={{ "--tint": t.tint } as React.CSSProperties}>
                      <i aria-hidden="true"><FeatureIcon name={t.icon} /></i>
                      <span>
                        {t.name}
                        {t.ai && <Sparkle />}
                      </span>
                      <Chevron />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {LINKS.map(([name, href]) => (
            <a href={href} className="nav-item" key={href}>{name}</a>
          ))}

        </nav>

        <div className="header-actions">
          <button
            type="button"
            className="search-box"
            aria-label="Search"
            aria-keyshortcuts={isMac === false ? "Control+K" : "Meta+K"}
            onClick={() => setSearchOpen(true)}
          >
            <SearchIcon />
            <span>Search</span>
            {isMac !== null && (
              <span className="keys" aria-hidden="true">
                <kbd>{isMac ? "⌘" : "Ctrl"}</kbd>
                <kbd>K</kbd>
              </span>
            )}
          </button>
          <LanguageToggle />
          <button
            type="button"
            className="hbtn ghost menu-toggle"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
            onClick={() => setMobileOpen((o) => !o)}
          >
            {mobileOpen ? "✕" : "☰"}
          </button>
        </div>
      </div>

      <div className="mobile-menu" id="mobile-menu" hidden={!mobileOpen}>
        <button
          type="button"
          className="hbtn mobile-search"
          onClick={() => {
            setMobileOpen(false);
            setSearchOpen(true);
          }}
        >
          <SearchIcon />
          <span>Search</span>
        </button>
        <details>
          <summary>Subjects</summary>
          {POPULAR.slice(0, 5).map((name) =>
            LIVE_SUBJECTS.includes(name) ? (
              <a href={subjectHref(name)} key={name}>{name}</a>
            ) : (
              <span className="mobile-soon" aria-disabled="true" key={name}>
                {name} <em className="soon">{WRITING_SUBJECTS.includes(name) ? "Being written" : "Soon"}</em>
              </span>
            ),
          )}
          <a href="/browse/subjects" className="mobile-all">See all subjects →</a>
        </details>
        <details>
          <summary>Features</summary>
          {FEATURE_GROUPS.flatMap((g) => g.items).filter((f) => f.name !== "All features").slice(0, 5).map((f) => (
            <a href={f.href ?? soonHref(f.name)} key={f.name}>{f.name}</a>
          ))}
          <a href="/features" className="mobile-all">See all features →</a>
        </details>
        <details>
          <summary>Teacher Tools</summary>
          {TOOL_CATEGORIES.map((c) => (
            <a href={toolsHref(c.name)} onClick={() => setMobileOpen(false)} key={c.name}>{c.name}</a>
          ))}
          <a href="/teacher-tools" className="mobile-all">See all {TOOL_COUNT} tools →</a>
        </details>
        {LINKS.map(([name, href]) => (
          <a href={href} className="mobile-link" key={href}>{name}</a>
        ))}
        <button type="button" className="hbtn dark mobile-contribute" aria-haspopup="dialog" onClick={() => { setMobileOpen(false); setContribute("Thread Academy"); }}>Become a contributor</button>
      </div>
      <ContributeDialog subject={contribute} onClose={() => setContribute(null)} />
      <SearchDialog open={searchOpen} onClose={() => setSearchOpen(false)} items={SEARCH_ITEMS} popular={SEARCH_POPULAR} />
    </header>
  );
}
