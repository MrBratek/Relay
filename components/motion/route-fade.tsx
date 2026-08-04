"use client";

import type { ReactNode } from "react";

/** Lightweight per-route fade applied once on mount during client navigation. */
export function RouteFade({ children }: { children: ReactNode }) {
  return <div className="route-fade">{children}</div>;
}