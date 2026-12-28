"use client";
import { useEffect, useId, useRef, useState } from "react";

// Parts every simulator shares. Colours match the lesson diagrams.
export const C = { ink: "#1b1a16", blue: "#2c5a96", sky: "#cfe0f3", orange: "#d9772b", red: "#b5432a", green: "#5f7f00", lime: "#d8ff3e", grey: "#9a958a", pale: "#efe9db", brown: "#a5521f" };

export const sub = (f: string) => f.replace(/\d/g, (d) => "₀₁₂₃₄₅₆₇₈₉"[+d]);

// Degrees with a true minus sign.
export const deg = (t: number) => `${t < 0 ? "−" : ""}${Math.abs(t)} °C`;

export function Slider({ label, value, min, max, step = 1, show, onChange }: { label: string; value: number; min: number; max: number; step?: number; show: string; onChange: (v: number) => void }) {
  const id = useId();
  return (
    <div className="sim-slider">
      <label htmlFor={id}>{label}</label>
      <output htmlFor={id}>{show}</output>
      <input id={id} type="range" min={min} max={max} step={step} value={value} aria-valuetext={show} onChange={(e) => onChange(+e.target.value)} />
    </div>
  );
}

export function Pick<T extends string | number>({ label, value, options, onChange }: { label: string; value: T; options: { value: T; text: string; off?: boolean }[]; onChange: (v: T) => void }) {
  return (
    <div className="sim-pick" role="group" aria-label={label}>
      <span>{label}</span>
      <div>
        {options.map((o) => (
          <button key={o.value} type="button" aria-pressed={o.value === value} disabled={o.off} onClick={() => onChange(o.value)}>
            {o.text}
          </button>
        ))}
      </div>
    </div>
  );
}

export function Stepper({ label, value, min = 0, max, onChange }: { label: string; value: number; min?: number; max: number; onChange: (v: number) => void }) {
  return (
    <div className="sim-stepper">
      <span>{label}</span>
      <button type="button" aria-label={`Remove one: ${label}`} disabled={value <= min} onClick={() => onChange(value - 1)}>−</button>
      <b>{value}</b>
      <button type="button" aria-label={`Add one: ${label}`} disabled={value >= max} onClick={() => onChange(value + 1)}>+</button>
    </div>
  );
}

// The results, read out politely when they change.
export function Facts({ rows }: { rows: [string, React.ReactNode][] }) {
  return (
    <dl className="sim-facts" aria-live="polite">
      {rows.map(([k, v]) => (
        <div key={k}>
          <dt>{k}</dt>
          <dd>{v}</dd>
        </div>
      ))}
    </dl>
  );
}

export type Draw = (g: CanvasRenderingContext2D, dt: number) => void;
export const W = 600;

// An animated picture. draw() gets the seconds since the last frame, or 0 when it only has to repaint.
// It runs only while on screen, can be paused, and starts paused for people who ask for less motion.
export function Stage({ label, height = 240, draw }: { label: string; height?: number; draw: Draw }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const latest = useRef(draw);
  const [play, setPlay] = useState(true);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) setPlay(false);
  }, []);
  const paint = (dt: number) => {
    const c = canvas.current;
    const g = c?.getContext("2d");
    if (!c || !g) return;
    g.setTransform(c.width / W, 0, 0, c.height / height, 0, 0);
    g.clearRect(0, 0, W, height);
    latest.current(g, dt);
  };
  useEffect(() => {
    latest.current = draw;
    paint(0);
  });
  useEffect(() => {
    if (!play) return;
    let frame = 0;
    let last = 0;
    const tick = (t: number) => {
      paint(last ? Math.min(0.05, (t - last) / 1000) : 0);
      last = t;
      frame = requestAnimationFrame(tick);
    };
    const seen = new IntersectionObserver(([e]) => {
      cancelAnimationFrame(frame);
      last = 0;
      if (e.isIntersecting) frame = requestAnimationFrame(tick);
    });
    seen.observe(canvas.current!);
    return () => {
      seen.disconnect();
      cancelAnimationFrame(frame);
    };
    // paint reads everything through refs
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [play]);
  return (
    <div className="sim-stage">
      <canvas ref={canvas} width={W * 2} height={height * 2} role="img" aria-label={label} />
      <button type="button" className="sim-pause" onClick={() => setPlay(!play)}>
        {play ? "Pause" : "Play"}
      </button>
    </div>
  );
}

export type Ball = { x: number; y: number; vx: number; vy: number };
export const balls = (n: number, w: number, h: number): Ball[] =>
  Array.from({ length: n }, () => {
    const a = Math.random() * 2 * Math.PI;
    return { x: 12 + Math.random() * (w - 24), y: 12 + Math.random() * (h - 24), vx: Math.cos(a), vy: Math.sin(a) };
  });
export const dot = (g: CanvasRenderingContext2D, x: number, y: number, r: number, fill: string, line = C.ink) => {
  g.beginPath();
  g.arc(x, y, r, 0, 2 * Math.PI);
  g.fillStyle = fill;
  g.fill();
  g.lineWidth = 1.5;
  g.strokeStyle = line;
  g.stroke();
};
// Moves a ball (its velocity is a direction times speed) and bounces it off the walls.
export const move = (b: Ball, d: number, r: number, x0: number, y0: number, x1: number, y1: number) => {
  b.x += b.vx * d;
  b.y += b.vy * d;
  if (b.x < x0 + r) (b.x = x0 + r), (b.vx = Math.abs(b.vx));
  if (b.x > x1 - r) (b.x = x1 - r), (b.vx = -Math.abs(b.vx));
  if (b.y < y0 + r) (b.y = y0 + r), (b.vy = Math.abs(b.vy));
  if (b.y > y1 - r) (b.y = y1 - r), (b.vy = -Math.abs(b.vy));
};
export const text = (g: CanvasRenderingContext2D, s: string, x: number, y: number, size = 15, align: CanvasTextAlign = "center", fill = C.ink) => {
  // On a phone the picture shrinks to about half size, so its words are drawn bigger.
  g.font = `700 ${g.canvas.clientWidth < 400 ? size * 1.2 : size}px Nunito, system-ui, sans-serif`;
  g.textAlign = align;
  g.fillStyle = fill;
  g.fillText(s, x, y);
};
