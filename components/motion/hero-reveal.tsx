"use client";

import { useEffect, useRef } from "react";
import type { ReactNode } from "react";

interface HeroRevealProps {
  children: ReactNode;
}

/**
 * Orchestrates the homepage entrance. Children carry `reveal` classes and an
 * inline `--d` delay; the Instrument Serif phrase uses `hero-phrase` so it
 * settles a beat later than the first line. Runs once on mount and is skipped
 * entirely under prefers-reduced-motion.
 */
export function HeroReveal({ children }: HeroRevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;
    const el = ref.current;
    if (!el) return;
    let frame = requestAnimationFrame(() => {
      el.classList.add("hero-init");
      frame = requestAnimationFrame(() => el.classList.add("hero-on"));
    });
    return () => cancelAnimationFrame(frame);
  }, []);

  return (
    <div ref={ref} className="hero">
      {children}
    </div>
  );
}