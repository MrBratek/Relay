"use client";

import { useEffect, useState } from "react";

const STAGES = [
  "Reading repository",
  "Mapping structure",
  "Finding contribution paths",
  "Connecting issues",
];

export default function RepoLoading() {
  const [stage, setStage] = useState(0);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setStage((current) => Math.min(current + 1, STAGES.length - 1));
    }, 260);
    return () => window.clearInterval(interval);
  }, []);

  return (
    <>
      <header className="border-b border-line">
        <div className="mx-auto flex w-full max-w-[1440px] items-center justify-between gap-4 px-4 py-4 sm:px-6 sm:py-6 md:px-10">
          <div className="h-5 w-14 bg-foreground/10" />
          <div className="h-4 w-24 bg-foreground/10" />
        </div>
      </header>
      <main className="mx-auto w-full max-w-[1440px] px-5 py-10 sm:px-6 sm:py-12 md:px-10">
        <div className="pb-16 pt-8">
          <div className="h-3 w-24 bg-foreground/10" />
          <div className="mt-4 h-12 w-48 max-w-full bg-foreground/10 sm:w-72" />
          <div className="mt-5 h-4 w-64 max-w-full bg-foreground/10 sm:w-96" />
        </div>
        <div className="grid gap-8 border-t border-line py-12 sm:gap-12 sm:py-16 md:grid-cols-2">
          <div>
            <p className="font-serif text-2xl italic uppercase tracking-tight text-foreground md:text-3xl">
              Relay Map
            </p>
            <ol className="mt-10 space-y-5">
              {STAGES.map((label, index) => (
                <li
                  key={label}
                  className={`flex items-baseline gap-3 text-sm transition-colors duration-300 ${
                    index < stage
                      ? "text-secondary"
                      : index === stage
                        ? "text-foreground"
                        : "text-secondary/45"
                  }`}
                >
                  <span
                    aria-hidden
                    className="h-1.5 w-1.5 shrink-0 rounded-full transition-colors duration-300"
                    style={{
                      backgroundColor:
                        index <= stage ? "var(--accent)" : "var(--line)",
                    }}
                  />
                  {label}
                </li>
              ))}
            </ol>
          </div>
          <div className="relative aspect-[960/540] w-full" aria-hidden="true">
            <svg
              viewBox="0 0 960 540"
              className="h-full w-full"
              fill="none"
            >
              <path
                d="M 260 180 L 520 120 L 760 300"
                stroke="var(--foreground)"
                strokeOpacity="0.3"
                strokeWidth="1"
                strokeDasharray="5 9"
              />
              <path
                d="M 260 180 L 520 400 L 760 300"
                stroke="var(--foreground)"
                strokeOpacity="0.18"
                strokeWidth="1"
                strokeDasharray="5 9"
              />
              {[
                [260, 180],
                [520, 120],
                [520, 400],
                [760, 300],
              ].map(([x, y], index) => (
                <g key={index}>
                  <circle cx={x} cy={y} r="4" fill="var(--foreground)" opacity="0.5" />
                  <circle
                    cx={x}
                    cy={y}
                    r="12"
                    stroke="var(--accent)"
                    strokeOpacity="0.35"
                    fill="none"
                  />
                </g>
              ))}
            </svg>
          </div>
        </div>
        <div className="border-t border-line py-16">
          <div className="h-6 w-32 bg-foreground/10" />
          <div className="mt-8 h-4 w-full max-w-2xl bg-foreground/10" />
          <div className="mt-3 h-4 w-full max-w-xl bg-foreground/10" />
        </div>
      </main>
    </>
  );
}