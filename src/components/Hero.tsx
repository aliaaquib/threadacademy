import { ArrowRight } from "./icons";

export default function Hero() {
  return (
    <section className="hero">
      <p className="hero-badge">
        <svg width="15" height="15" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true">
          <circle cx="8" cy="5" r="2.75" />
          <path d="M2.75 14c.6-2.9 2.75-4.5 5.25-4.5s4.65 1.6 5.25 4.5" />
        </svg>
        No account needed
      </p>
      <h1>School subjects, explained step by step.</h1>
      <p className="hero-lede">
        Explore structured lessons, clear explanations and meaningful practice
        that make learning simpler, one concept at a time.
      </p>
      <a className="btn btn-lime btn-lg" href="/subjects">
        Start learning - it&rsquo;s FREE!
        <ArrowRight />
      </a>
    </section>
  );
}
