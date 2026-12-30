import { Lucide, type LucideName } from "./icons";
import { AVATARS } from "./Avatars";
import BandThread from "./BandThread";
import { AI_ON } from "@/lib/site";
import { CellVideo, EquationVideo, IceVideo, VariablesVideo } from "./ConceptVideo";

// Cognito's band layout: copy on the left (eyebrow, title, text, line, quote), product picture on the right
// over a large faded icon, with a different mascot peeking at each card. The pictures are short animated explainers.
// shortcut: the quotes reuse the sample reviews in Testimonials.tsx; replace them together with real ones.
const BANDS: { tint: string; accent: string; icon: LucideName; ai?: boolean; label: string; title: string; text: string; quote: string; by: string; avatar: keyof typeof AVATARS; Preview: () => React.JSX.Element }[] = [
  {
    tint: "#eef7cf", accent: "#3d5200", icon: "book-open",
    label: "Worked examples in every lesson",
    title: "Learn with clear lessons",
    text: "Short sections, key definitions and worked examples that reveal one step at a time, so you see why, not just what.",
    quote: "The worked examples showed every step, so I could see exactly where I was going wrong.",
    by: "Aisha, Student",
    avatar: "silky",
    Preview: VariablesVideo,
  },
  {
    tint: "#e3efe6", accent: "#2f7a52", icon: "pen-line",
    label: "Questions after every lesson",
    title: "Practise until it sticks",
    text: "Practice questions with answers to reveal, a going-further challenge and a quick check that explains each answer.",
    quote: "I can check my working straight away instead of waiting for my teacher to mark it.",
    by: "Sofia, Student",
    avatar: "bobbin",
    Preview: EquationVideo,
  },
  {
    tint: "#f4ead8", accent: "#8a5a00", icon: "circle-check",
    label: "A checklist for every chapter",
    title: "Revise what matters",
    text: "Printable worksheets, a revision checklist that remembers your ticks, and exam tips on what to write.",
    quote: "Short enough to read the night before, but they still cover what you need.",
    by: "Omar, Student",
    avatar: "mo",
    Preview: CellVideo,
  },
  {
    tint: "#e4ebf4", accent: "#2c5a96", icon: "sparkles", ai: true,
    label: "A tutor beside every lesson",
    title: "Ask AI when you're stuck",
    text: "The tutor answers questions about the lesson you are reading, right beside the text.",
    quote: "Reading it step by step at my own pace made a huge difference.",
    by: "Leo, Student",
    avatar: "pin",
    Preview: IceVideo,
  },
];

export default function FeatureBands() {
  return (
    <section className="bands" aria-label="What you get">
      {BANDS.filter((b) => AI_ON || !b.ai).map(({ tint, accent, icon, label, title, text, quote, by, avatar, Preview }, i) => (
        <article className={`band${i % 2 ? " band-flip" : ""}`} style={{ "--tint": tint, "--accent": accent } as React.CSSProperties} key={title}>
          <div className="band-copy">
            <p className="band-eyebrow">
              <Lucide name={icon} size={18} />
              {label}
            </p>
            <h2>{title}</h2>
            <p className="band-text">{text}</p>
          </div>
          {/* outside band-copy so tablets can run it across the full width under both columns, as Cognito does */}
          <figure className="band-quote">
            <blockquote>&ldquo;{quote}&rdquo;</blockquote>
            <figcaption>{by}</figcaption>
          </figure>
          <div className="band-visual">
            <span className="band-shape" aria-hidden="true">
              <Lucide name={icon} size={440} />
            </span>
            <div className="band-card">
              <span className="band-silky" aria-hidden="true">{AVATARS[avatar](64)}</span>
              <div className="preview-card">
                <Preview />
              </div>
            </div>
          </div>
        </article>
      ))}
      <BandThread />
    </section>
  );
}
