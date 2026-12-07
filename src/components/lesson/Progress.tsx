"use client";

import { createContext, useCallback, useContext, useEffect, useState } from "react";

// Lesson progress lives on this device only (the site has no accounts): a set of done ids per lesson in localStorage.
type Ctx = { done: Set<string>; mark: (id: string, on?: boolean) => void };
const ProgressCtx = createContext<Ctx>({ done: new Set(), mark: () => {} });

export function LessonProgress({ lesson, children }: { lesson: string; children: React.ReactNode }) {
  const key = `ta:lesson:${lesson}`;
  const [done, setDone] = useState<Set<string>>(new Set());

  // Read after mount so the server HTML and the first client render match.
  useEffect(() => {
    try {
      setDone(new Set(JSON.parse(localStorage.getItem(key) ?? "[]")));
    } catch {
      // storage blocked or corrupt: start fresh
    }
  }, [key]);

  const mark = useCallback(
    (id: string, on = true) =>
      setDone((prev) => {
        if (prev.has(id) === on) return prev;
        const next = new Set(prev);
        if (on) next.add(id);
        else next.delete(id);
        try {
          localStorage.setItem(key, JSON.stringify([...next]));
        } catch {
          // storage blocked: progress just isn't kept
        }
        return next;
      }),
    [key],
  );

  return <ProgressCtx.Provider value={{ done, mark }}>{children}</ProgressCtx.Provider>;
}

export const useProgress = () => useContext(ProgressCtx);

// The step a check sits in, so a correct answer can stitch that step's knot on the lesson thread.
export const StepCtx = createContext<string | null>(null);
