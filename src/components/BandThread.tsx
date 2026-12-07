"use client";

import { useEffect, useRef, useState } from "react";

type Stitch = { d: string; holes: [number, number][] };

// A real-looking thread sewn between the feature bands: it comes out of a hole near the bottom of one band,
// hangs loose across the gap and goes into a hole near the top of the next. Positions come from the DOM
// and are redrawn when the section resizes.
export default function BandThread() {
  const ref = useRef<SVGSVGElement>(null);
  const [stitches, setStitches] = useState<Stitch[]>([]);

  useEffect(() => {
    const root = ref.current?.parentElement;
    if (!root) return;
    const draw = () => {
      const o = root.getBoundingClientRect();
      const bands = [...root.querySelectorAll(":scope > .band")].map((el) => el.getBoundingClientRect());
      const inset = 22; // how far inside the band edge the hole sits
      const out: Stitch[] = [];
      for (let i = 0; i < bands.length - 1; i++) {
        const a = bands[i], b = bands[i + 1];
        const w = a.width;
        // Alternate sides like the cards do, with the two holes a little apart so the thread hangs loose.
        // On phones the card sits at the top of each band with a mascot in its corner, so sew near the middle instead.
        const narrow = w < 700;
        const side = narrow ? 0.5 : i % 2 ? 0.3 : 0.7;
        const spread = narrow ? 50 : 80;
        const x1 = a.left - o.left + w * side + (i % 2 ? spread : -spread);
        const x2 = b.left - o.left + w * side + (i % 2 ? -spread : spread);
        const y1 = a.bottom - o.top - inset;
        const y2 = b.top - o.top + (narrow ? 14 : inset);
        out.push({
          d: `M${x1} ${y1}C${x1} ${y1 + 55} ${x2} ${y2 - 55} ${x2} ${y2}`,
          holes: [[x1, y1], [x2, y2]],
        });
      }
      setStitches(out);
    };
    draw();
    const ro = new ResizeObserver(draw);
    ro.observe(root);
    return () => ro.disconnect();
  }, []);

  return (
    <svg ref={ref} className="band-thread" aria-hidden="true">
      {stitches.map(({ d, holes }) => (
        <g key={d}>
          <path className="thread" d={d} />
          <path className="twist" d={d} />
          {holes.map(([x, y]) => (
            <circle key={`${x},${y}`} className="hole" cx={x} cy={y} r="4" />
          ))}
        </g>
      ))}
    </svg>
  );
}
