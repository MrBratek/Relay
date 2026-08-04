"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { CSSProperties, PointerEvent } from "react";
import type { RelayMapData, RelayMapEdge } from "@/lib/map/relay-map";
import { relayMapSummary } from "@/lib/map/relay-map";
import { useMap } from "./map-context";

interface RelayMapGraphProps {
  map: RelayMapData;
}

function distanceToSegment(
  px: number,
  py: number,
  x1: number,
  y1: number,
  x2: number,
  y2: number,
): number {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const lengthSq = dx * dx + dy * dy;
  if (lengthSq === 0) return Math.hypot(px - x1, py - y1);
  let t = ((px - x1) * dx + (py - y1) * dy) / lengthSq;
  t = Math.max(0, Math.min(1, t));
  return Math.hypot(px - (x1 + t * dx), py - (y1 + t * dy));
}

function baseOpacity(
  edge: RelayMapEdge,
  focus: string | null,
): string {
  if (focus) {
    if (edge.from === focus || edge.to === focus) return "0.55";
    return "0.1";
  }
  if (edge.structural) return "0.16";
  return edge.weight >= 2 ? "0.34" : "0.24";
}

const NEAR_DISTANCE = 90;
const NEAR_BOOST = 0.16;

export function RelayMapGraph({ map }: RelayMapGraphProps) {
  const { nodesById, selected, hovered, select, setHovered } = useMap();
  const viewportRef = useRef<HTMLDivElement>(null);
  const pathRefs = useRef<Array<SVGPathElement | null>>([]);
  const rectRef = useRef<DOMRect | null>(null);
  const visibleRef = useRef(false);
  const [running, setRunning] = useState(false);

  const focus = selected ?? hovered;
  const totalIssues = useMemo(
    () => map.nodes.reduce((sum, node) => sum + node.count, 0),
    [map],
  );

  const applyBase = useCallback(() => {
    pathRefs.current.forEach((path, index) => {
      if (path) {
        path.style.strokeOpacity = baseOpacity(map.edges[index], focus);
      }
    });
  }, [map, focus]);

  // Entrance choreography: once, when the map first scrolls into view.
  // Reduced-motion users get the settled map — the CSS choreography is
  // scoped behind a no-preference media query, so the class is harmless.
  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") {
      visibleRef.current = true;
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          visibleRef.current = true;
          setRunning(true);
          io.disconnect();
        }
      },
      { threshold: 0.1, rootMargin: "0px 0px -5% 0px" },
    );
    if (viewportRef.current) io.observe(viewportRef.current);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    applyBase();
  }, [applyBase]);

  const finePointer =
    typeof window !== "undefined" &&
    (window.matchMedia?.("(pointer: fine)").matches ?? false);

  // Cursor proximity: barely-noticeable brightening of edges near the
  // pointer, only on fine pointers while the map is on screen.
  const handlePointerEnter = () => {
    if (!finePointer) return;
    rectRef.current = viewportRef.current?.getBoundingClientRect() ?? null;
  };

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (!finePointer || !visibleRef.current) return;
    let rect = rectRef.current;
    if (!rect) {
      rect = viewportRef.current?.getBoundingClientRect() ?? null;
      rectRef.current = rect;
    }
    if (!rect || rect.width === 0 || rect.height === 0) return;
    const px = ((event.clientX - rect.left) / rect.width) * map.width;
    const py = ((event.clientY - rect.top) / rect.height) * map.height;
    map.edges.forEach((edge, index) => {
      const path = pathRefs.current[index];
      if (!path) return;
      const dist = distanceToSegment(
        px,
        py,
        edge.x1,
        edge.y1,
        edge.x2,
        edge.y2,
      );
      if (dist < NEAR_DISTANCE) {
        path.style.strokeOpacity = String(
          Math.min(0.7, Number(baseOpacity(edge, focus)) + NEAR_BOOST),
        );
      }
    });
  };

  const handlePointerLeave = () => {
    if (!finePointer) return;
    rectRef.current = null;
    applyBase();
  };

  const edgeKey = (edge: RelayMapEdge) =>
    [edge.from, edge.to].sort().join("_");

  return (
    <div>
      <div
        className="map-scroll relative w-full overflow-x-auto"
        onPointerEnter={handlePointerEnter}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
      >
        <div
          ref={viewportRef}
          className={`map-viewport relative aspect-[960/540] w-full min-w-[560px] select-none ${
            running ? "map-running" : ""
          }`}
        >
          <svg
            className="absolute inset-0 h-full w-full"
            viewBox={`0 0 ${map.width} ${map.height}`}
            aria-hidden="true"
            preserveAspectRatio="xMidYMid meet"
          >
            {map.edges.map((edge, index) => (
              <path
                key={edgeKey(edge)}
                ref={(node) => {
                  pathRefs.current[index] = node;
                }}
                d={`M ${edge.x1} ${edge.y1} L ${edge.x2} ${edge.y2}`}
                fill="none"
                strokeOpacity={baseOpacity(edge, focus)}
                className="map-edge"
                style={
                  {
                    "--ed": Math.hypot(
                      edge.x2 - edge.x1,
                      edge.y2 - edge.y1,
                    ).toFixed(1),
                    "--edelay": `${Math.min(index * 35, 560)}ms`,
                  } as CSSProperties
                }
              />
            ))}
          </svg>
          {map.nodes.map((node, index) => {
            const isSelected = selected === node.id;
            const isDimmed = selected !== null && !isSelected;
            const flip = node.x > map.width * 0.68;
            return (
              <button
                key={node.id}
                type="button"
                aria-pressed={isSelected}
                aria-label={`${node.name}, ${node.count} open ${
                  node.count === 1 ? "issue" : "issues"
                }`}
                title={`${isSelected ? "Clear filter" : `Show ${node.name} issues`}`}
                onPointerEnter={() => setHovered(node.id)}
                onPointerLeave={() => setHovered(null)}
                onFocus={() => setHovered(node.id)}
                onBlur={() => setHovered(null)}
                onClick={() => select(node.id)}
                className={`map-node ${flip ? "map-node-flip" : ""} ${
                  isSelected ? "map-node-sel" : ""
                } ${isDimmed ? "map-node-dim" : ""}`}
                style={
                  {
                    left: `${(node.x / map.width) * 100}%`,
                    top: `${(node.y / map.height) * 100}%`,
                    "--ndelay": `${Math.min(index * 50, 600)}ms`,
                    "--ldelay": `${Math.min(index * 50, 600) + 70}ms`,
                  } as CSSProperties
                }
              >
                <span className="map-dot" aria-hidden="true" />
                <span className="map-nodelabel">
                  <span className="map-name">{node.name}</span>
                  <span className="map-count">
                    {node.count} {node.count === 1 ? "issue" : "issues"}
                  </span>
                </span>
              </button>
            );
          })}
        </div>
      </div>
      <p className="mt-4 max-w-3xl text-sm leading-relaxed text-secondary">
        {map.nodes.length} contribution areas drawn from {totalIssues} open{" "}
        {totalIssues === 1 ? "issue" : "issues"} and their labels.
        {selected ? (
          <>
            {" "}
            Showing{" "}
            <span className="text-foreground">
              {nodesById.get(selected)?.name}
            </span>
            . Select the node again to clear the filter.
          </>
        ) : (
          " Select a node to focus the issue list below."
        )}
      </p>
      <ul className="sr-only" aria-label="Relay map contents">
        {relayMapSummary(map).map((line, index) => (
          <li key={index}>{line}</li>
        ))}
      </ul>
    </div>
  );
}