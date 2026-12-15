"use client";
import { useEffect, useRef, useState } from "react";

// The seven standard form classroom games live in one self-contained page (public/labs), shown here in a frame
// that grows to fit it. The page reports its height; "Open on its own" gives teachers a clean tab for the board.
// Vercel serves public .html files only without the extension (".html" is a 404 there); the dev server needs it.
const SRC = process.env.NODE_ENV === "development" ? "/labs/standard-form-games.html" : "/labs/standard-form-games";

export default function StandardFormLab() {
  const frame = useRef<HTMLIFrameElement>(null);
  const [height, setHeight] = useState(900);

  useEffect(() => {
    const onMessage = (e: MessageEvent) => {
      if (e.source === frame.current?.contentWindow && typeof e.data?.sfHeight === "number") setHeight(e.data.sfHeight);
    };
    addEventListener("message", onMessage);
    frame.current?.contentWindow?.postMessage("sf-size", "*"); // in case the games reported their height before we were listening
    return () => removeEventListener("message", onMessage);
  }, []);

  return (
    <div className="lab lab-games">
      {/* only shows in full screen, where the title's button is out of sight */}
      <div className="lab-fs-bar">
        <p>
          Press <kbd>Esc</kbd> to leave full screen. Pick a game from the numbered tabs, and scroll down for the rest of it.
        </p>
        <button type="button" className="btn" onClick={() => document.exitFullscreen().catch(() => {})}>
          Exit full screen
        </button>
      </div>
      <iframe ref={frame} src={SRC} title="Standard form games" style={{ height }} allow="fullscreen" />
      <p className="lab-open">
        This lab was made by <mark className="lab-teacher">Zia</mark> for <a href="/">Thread Academy</a>. Brought to the site by <a href="/authors/aaquib-ali">Aaquib Ali</a>.
      </p>
    </div>
  );
}

// Sits beside the lab's title; fills the screen with the games box above and says "Exit full screen" while it does.
export function FullScreenButton() {
  const [on, setOn] = useState(false);
  useEffect(() => {
    const sync = () => setOn(!!document.fullscreenElement);
    document.addEventListener("fullscreenchange", sync);
    return () => document.removeEventListener("fullscreenchange", sync);
  }, []);
  const toggle = () => {
    if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
    else document.querySelector(".lab-games")?.requestFullscreen().catch(() => {});
  };
  return (
    <button type="button" className="btn lab-fs" onClick={toggle}>
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d={on ? "M9 4v5H4M20 9h-5V4M15 20v-5h5M4 15h5v5" : "M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5"} />
      </svg>
      {on ? "Exit full screen" : "Full screen"}
    </button>
  );
}
