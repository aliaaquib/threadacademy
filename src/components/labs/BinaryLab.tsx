"use client";
import { useState } from "react";

const PLACES = [128, 64, 32, 16, 8, 4, 2, 1];

export default function BinaryLab() {
  const [bits, setBits] = useState<boolean[]>(PLACES.map(() => false));
  const [target, setTarget] = useState<number | null>(null);
  const on = PLACES.filter((_, i) => bits[i]);
  const total = on.reduce((a, b) => a + b, 0);
  const flip = (i: number) => setBits(bits.map((b, j) => (j === i ? !b : b)));

  return (
    <div className="lab">
      <div className="lab-bits" role="group" aria-label="Bits, from 128 down to 1">
        {PLACES.map((p, i) => (
          <button key={p} type="button" className="lab-bit" aria-pressed={bits[i]} aria-label={`${p} place, ${bits[i] ? "1" : "0"}`} onClick={() => flip(i)}>
            <small>{p}</small>
            <b>{bits[i] ? 1 : 0}</b>
          </button>
        ))}
      </div>
      <p className="lab-result" aria-live="polite">
        <b>{bits.map((b) => (b ? 1 : 0)).join("")}</b> in binary is <b>{total}</b> in denary
        <span>{on.length ? `${on.join(" + ")} = ${total}` : "Every bit is 0, so the number is 0."}</span>
      </p>
      <div className="lab-actions">
        <button type="button" className="btn btn-lime" onClick={() => setTarget(1 + Math.floor(Math.random() * 255))}>
          {target === null ? "Give me a number to make" : "New number"}
        </button>
        <button type="button" className="btn" onClick={() => setBits(PLACES.map(() => false))}>
          Turn all off
        </button>
      </div>
      {target !== null && (
        <p className={`lab-goal${total === target ? " is-done" : ""}`} aria-live="polite">
          {total === target ? `Well done! ${target} is ${target.toString(2).padStart(8, "0")} in binary.` : `Make ${target}. Start with the biggest place value that fits.`}
        </p>
      )}
    </div>
  );
}
