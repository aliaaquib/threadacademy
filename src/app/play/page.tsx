import type { Metadata } from "next";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import { ArrowRight } from "@/components/icons";
import { pageMeta } from "@/lib/site";

export const metadata: Metadata = pageMeta(
  "Play & Learn · Thread Academy",
  "Learn by playing. Start with Terrapin, a free world geography quiz on countries, capitals, flags, rivers and mountains.",
  "/play",
);

// Games that live on their own sites; the hands-on labs are at /labs.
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
          <li>
            <a href="https://whereabouts-coral.vercel.app" target="_blank" rel="noopener" className="game-card">
              <img src="/play/terrapin.webp" alt="" width={1000} height={1200} />
              <b>Terrapin</b>
              <span>Find countries, capitals, flags, rivers and mountains on the map.</span>
              <span className="game-card-go">
                Play now
                <ArrowRight />
              </span>
            </a>
          </li>
        </ul>
      </main>
      <SiteFooter />
    </>
  );
}
