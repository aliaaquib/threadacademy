import { ArrowRight } from "./icons";

export default function ClosingCta() {
  return (
    <section className="closing">
      <div className="closing-card">
        <h2>Your next lesson is two clicks away.</h2>
        <p>Pick your subject and start reading.</p>
        <div className="closing-actions">
          <a className="btn btn-lime" href="/subjects">
            Start learning - it&rsquo;s FREE!
            <ArrowRight />
          </a>
        </div>
      </div>
    </section>
  );
}
