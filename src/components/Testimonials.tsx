"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowDown } from "./icons";

// shortcut: sample reviews written as stand-ins, not from real people; swap in real ones (with permission) before launch.
const REVIEWS = [
  { tint: "#eef7cf", name: "Aisha", role: "Student", title: "Finally understood it", text: "I was stuck on simultaneous equations for weeks. The worked examples showed every step, so I could see exactly where I was going wrong." },
  { tint: "#e3efe6", name: "Daniel", role: "Student", title: "Revision without the panic", text: "Before my mocks I went through the chapters one by one and did the practice questions at the end of each. Everything is broken into small pieces, so it never felt like too much at once." },
  { tint: "#f6efe2", name: "Mira", role: "Student", title: "Short and clear", text: "Clear lessons, no clutter. Exactly what I needed." },
  { tint: "#e6edf5", name: "Mr Hassan", role: "Teacher", title: "Easy to use in class", text: "I put a lesson on the board and we work through the examples together. Students can open the same page at home without making an account." },
  { tint: "#eeeaf7", name: "Leo", role: "Student", title: "Physics clicked", text: "Forces and motion never made sense in class. Reading it step by step at my own pace made a huge difference." },
  { tint: "#eef7cf", name: "Sofia", role: "Student", title: "Great for checking myself", text: "I like that the practice questions show the answer after I try them. I can check my working straight away instead of waiting for my teacher to mark it, and I know which topics I need to go back to." },
  { tint: "#f6efe2", name: "Priya", role: "Parent", title: "My son uses it every week", text: "Free, simple and well explained." },
  { tint: "#e3efe6", name: "Omar", role: "Student", title: "Good before exams", text: "The revision notes are short enough to read the night before, but they still cover what you need." },
  { tint: "#e6edf5", name: "Hannah", role: "Student", title: "Chemistry made sense", text: "The diagrams helped me picture what was going on." },
  { tint: "#eeeaf7", name: "Ethan", role: "Student", title: "Worth trying", text: "I used it alongside my textbook. The explanations are clearer and the examples are closer to the questions we actually get." },
  { tint: "#eef7cf", name: "Ms Clarke", role: "Teacher", title: "Saves me time", text: "I set a lesson as homework and the practice questions do the checking for me." },
  { tint: "#f6efe2", name: "Yusuf", role: "Student", title: "One step at a time", text: "Nothing is skipped." },
];

export default function Testimonials() {
  const [expanded, setExpanded] = useState(false);
  const wall = useRef<HTMLDivElement>(null);

  // On phones the wall is a sideways carousel: start on the second review so one peeks in on each side (as on Cognito).
  useEffect(() => {
    const w = wall.current;
    const card = w?.children[1] as HTMLElement | undefined;
    if (w && card && w.scrollWidth > w.clientWidth) w.scrollLeft = card.offsetLeft - (w.clientWidth - card.offsetWidth) / 2;
  }, []);

  return (
    <section className="reviews" aria-labelledby="reviews-title">
      <h2 id="reviews-title">What students say</h2>
      <p className="reviews-sub">Reviews from Thread Academy students and teachers.</p>
      <div className="reviews-clip" id="reviews-wall" data-expanded={expanded}>
        {/* tabIndex: on phones this is a sideways scroller, so keyboard users can focus it and use the arrow keys */}
        <div className="reviews-wall" ref={wall} tabIndex={0} role="region" aria-label="Reviews">
          {REVIEWS.map((r, i) => (
            <figure className="review" style={{ background: r.tint }} key={i}>
              <h3>{r.title}</h3>
              <blockquote>{r.text}</blockquote>
              <figcaption>
                <span>
                  <b>{r.name}</b>
                  <small>{r.role}</small>
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
      <div className="reviews-more">
        <button type="button" className="btn btn-raised" aria-expanded={expanded} aria-controls="reviews-wall" onClick={() => setExpanded((e) => !e)}>
          <ArrowDown />
          {expanded ? "Show fewer testimonials" : "Show more testimonials"}
        </button>
      </div>
    </section>
  );
}
