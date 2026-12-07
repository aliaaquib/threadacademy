// A short looping "explainer video" drawn with SVG/HTML and CSS keyframes (no video file).
// Every animated element uses class "t" plus a timing class (in-15, draw-5, out-50, ...) defined in globals.css,
// all on one 10s timeline.
// Reduced motion: the global rule zeroes durations, so each scene shows its final, complete frame.
export default function ConceptVideo({ description, children }: {
  description: string;
  children: React.ReactNode;
}) {
  return (
    <figure className="video">
      <div className="video-screen">
        <div className="video-scene" aria-hidden="true">{children}</div>
        <p className="sr-only">{description}</p>
      </div>
    </figure>
  );
}

// ---- The four concepts ----

export function VariablesVideo() {
  return (
    <ConceptVideo
      description="Animation: a box labelled score holds 10, then 5 is added and it holds 15."
    >
      <svg viewBox="0 0 320 200">
        <rect className="t in-15" x="110" y="58" width="100" height="70" rx="10" fill="#eef7cf" />
        <rect className="t draw-5" x="110" y="58" width="100" height="70" rx="10" pathLength={1} fill="none" stroke="#3d5200" strokeWidth="3" />
        <text className="t in-15" x="160" y="48" textAnchor="middle" fontSize="15" fontWeight="800" fill="#3d5200">score</text>
        <text className="t out-50" x="160" y="104" textAnchor="middle" fontSize="30" fontWeight="800" fill="#1b1a16">10</text>
        <text className="t merge" x="262" y="102" textAnchor="middle" fontSize="22" fontWeight="800" fill="#c2410c">+ 5</text>
        <text className="t pop-55" x="160" y="104" textAnchor="middle" fontSize="30" fontWeight="800" fill="#1b1a16">15</text>
        <text className="t in-15" x="20" y="160" fontSize="13" fontFamily="ui-monospace, Menlo, monospace" fill="#4c4a42">score = 10</text>
        <text className="t in-35" x="20" y="180" fontSize="13" fontFamily="ui-monospace, Menlo, monospace" fill="#4c4a42">score = score + 5</text>
      </svg>
    </ConceptVideo>
  );
}

export function EquationVideo() {
  return (
    <ConceptVideo
      description="Animation: 2x + 3 = 11 becomes 2x = 8, then x = 4, with a tick."
    >
      <svg viewBox="0 0 320 200">
        <text className="t in-5" x="40" y="52" fontSize="22" fontWeight="700" fill="#1b1a16">2x + 3 = 11</text>
        <text className="t in-15" x="180" y="74" fontSize="12" fontWeight="700" fill="#2f7a52">− 3 from both sides</text>
        <text className="t in-35" x="40" y="104" fontSize="22" fontWeight="700" fill="#1b1a16">2x = 8</text>
        <text className="t in-45" x="180" y="126" fontSize="12" fontWeight="700" fill="#2f7a52">÷ 2 on both sides</text>
        <rect className="t in-58" x="34" y="134" width="92" height="36" rx="8" fill="#e3efe6" />
        <text className="t in-58" x="40" y="160" fontSize="26" fontWeight="800" fill="#1b1a16">x = 4</text>
        <g className="t pop-70">
          <circle cx="240" cy="152" r="22" fill="#2f7a52" />
          <path d="M229 152l7 7 14-15" fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      </svg>
    </ConceptVideo>
  );
}

export function CellVideo() {
  return (
    <ConceptVideo
      description="Animation: an animal cell is drawn, then the nucleus, cytoplasm and cell membrane are labelled."
    >
      <svg viewBox="0 0 320 200">
        <ellipse className="t in-15" cx="140" cy="104" rx="92" ry="62" fill="#fdf3d6" />
        <ellipse className="t draw-5" cx="140" cy="104" rx="92" ry="62" pathLength={1} fill="none" stroke="#b7791f" strokeWidth="3" />
        <g className="t in-25" fill="#e0b85c">
          <circle cx="90" cy="80" r="3" /><circle cx="178" cy="78" r="3" /><circle cx="196" cy="122" r="3" />
          <circle cx="98" cy="136" r="3" /><circle cx="150" cy="146" r="3" /><circle cx="70" cy="108" r="3" />
        </g>
        <g className="t pop-35">
          <circle cx="132" cy="100" r="24" fill="#f6c77a" stroke="#8a5a00" strokeWidth="3" />
          <circle cx="138" cy="96" r="7" fill="#8a5a00" />
        </g>
        <path className="t draw-40" d="M154 88L238 52" pathLength={1} fill="none" stroke="#8a5a00" strokeWidth="1.5" />
        <text className="t in-40" x="242" y="56" fontSize="13" fontWeight="800" fill="#8a5a00">Nucleus</text>
        <path className="t draw-48" d="M196 122L238 128" pathLength={1} fill="none" stroke="#8a5a00" strokeWidth="1.5" />
        <text className="t in-48" x="242" y="132" fontSize="13" fontWeight="800" fill="#8a5a00">Cytoplasm</text>
        <path className="t draw-60" d="M78 152L60 182" pathLength={1} fill="none" stroke="#8a5a00" strokeWidth="1.5" />
        <text className="t in-60" x="12" y="194" fontSize="13" fontWeight="800" fill="#8a5a00">Cell membrane</text>
      </svg>
    </ConceptVideo>
  );
}

export function IceVideo() {
  return (
    <ConceptVideo
      description="Animation: a student asks why ice floats; the tutor explains ice is less dense than water, shown as two bars: ice 0.92 and water 1.00 grams per cubic centimetre."
    >
      <div className="ice-scene">
        <p className="t in-5 bubble me">Why does ice float on water?</p>
        <div className="stack">
          <p className="t typing win-15-30 bubble ai"><i /><i /><i /></p>
          <p className="t in-30 bubble ai">Ice is less dense than water. Its molecules lock into an open pattern, so it takes up more space.</p>
        </div>
        <div className="t in-55 density">
          <span>Ice</span><b><i className="t grow-60" style={{ width: "92%" }} /></b><small>0.92 g/cm³</small>
          <span>Water</span><b><i className="t grow-65" style={{ width: "100%" }} /></b><small>1.00 g/cm³</small>
        </div>
      </div>
    </ConceptVideo>
  );
}
