"use client";

import { useEffect, useState } from "react";

const WORDS = ["understand", "navigate", "contribute"] as const;
const TYPE_MS = 90;
const DELETE_MS = 45;
const PAUSE_MS = 1200;
const WORD_GAP_MS = 350;

type Phase = "typing" | "pausing" | "deleting";

/**
 * A restrained editorial typewriter for the homepage hero. Types each word,
 * holds, deletes it like Backspace, then moves on and loops. The changing
 * glyphs are hidden from assistive tech; the container exposes one stable
 * label. Under prefers-reduced-motion the JS loop stands down and CSS swaps
 * in a static phrase instead.
 */
export function Typewriter() {
  const [wordIndex, setWordIndex] = useState(0);
  const [text, setText] = useState("");
  const [phase, setPhase] = useState<Phase>("typing");

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }
    const word = WORDS[wordIndex];
    let delay = 0;
    let next: (() => void) | null = null;

    if (phase === "typing") {
      if (text.length < word.length) {
        delay = TYPE_MS;
        next = () => setText(word.slice(0, text.length + 1));
      } else {
        next = () => setPhase("pausing");
      }
    } else if (phase === "pausing") {
      delay = PAUSE_MS;
      next = () => setPhase("deleting");
    } else if (text.length > 0) {
      delay = DELETE_MS;
      next = () => setText(text.slice(0, -1));
    } else {
      delay = WORD_GAP_MS;
      next = () => {
        setPhase("typing");
        setWordIndex((current) => (current + 1) % WORDS.length);
      };
    }

    const timer = window.setTimeout(() => next?.(), delay);
    return () => window.clearTimeout(timer);
  }, [phase, text, wordIndex]);

  return (
    <div className="tw">
      <span className="sr-only">Understand, navigate, contribute</span>
      <span className="tw-visual" aria-hidden="true">
        <span className="tw-word">{text}</span>
        <span className="tw-caret" aria-hidden="true" />
      </span>
      <span className="tw-static" aria-hidden="true">
        understand · navigate · contribute
      </span>
    </div>
  );
}