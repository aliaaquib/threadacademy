import type { Metadata } from "next";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import { ArrowRight } from "@/components/icons";
import { PLAY_APPS } from "@/lib/play";
import { pageMeta } from "@/lib/site";

export const metadata: Metadata = pageMeta(
  "Play & Learn · Thread Academy",
  "Learn by playing. Start with Terrapin, a free world geography quiz on countries, capitals, flags, rivers and mountains.",
  "/play",
);

// One card per app in lib/play.ts; the hands-on labs are at /labs.
export default function PlayPage() {
  return (
    <>
      <SiteHeader />
      <main id="main" className="pg labs">
        <header className="contact-intro">
          <h1>Play &amp; Learn</h1>
          <p>Explore maps and puzzles for every subject. Free, no account needed.</p>
        </header>
        <ul className="game-cards">
          {PLAY_APPS.map((a) => (
            <li key={a.href}>
              {/* a plain link: the app is its own page outside Next.js */}
              <a href={a.href} className="game-card">
                <img src={`${a.href}.webp`} alt="" width={1000} height={1200} />
                <b>{a.name}</b>
                <span>{a.text}</span>
                <span className="game-card-go">
                  Play now
                  <ArrowRight />
                </span>
              </a>
            </li>
          ))}
        </ul>
      </main>
      <SiteFooter />
    </>
  );
}
