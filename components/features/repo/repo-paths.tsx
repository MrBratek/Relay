"use client";

import type { Repository } from "@/types/repository";
import type { RelayMapData } from "@/lib/map/relay-map";
import { Section } from "@/components/section";
import { useMap } from "./map-context";

interface RepoPathsProps {
  repo: Repository;
  map: RelayMapData | null;
}

function neighborsOf(map: RelayMapData, id: string): string[] {
  const names = new Set<string>();
  for (const edge of map.edges) {
    if (edge.from === id) names.add(edge.to);
    if (edge.to === id) names.add(edge.from);
  }
  return map.nodes
    .filter((node) => names.has(node.id))
    .map((node) => node.name);
}

export function RepoPaths({ repo, map }: RepoPathsProps) {
  const { selected, hovered, select, setHovered } = useMap();

  const rows = map
    ? [...map.nodes]
        .sort((a, b) => b.count - a.count)
        .slice(0, 3)
        .map((node) => {
          const neighbors = neighborsOf(map, node.id);
          const note =
            neighbors.length > 0
              ? `Adjacent to ${neighbors.slice(0, 3).join(", ")} on the map.`
              : "A self-contained area — start here and let the issue list lead.";
          return { node, note };
        })
    : null;

  return (
    <Section title="Contribution Paths">
      {rows && rows.length > 0 ? (
        <>
          <p className="max-w-3xl text-base leading-relaxed text-secondary">
            The three busiest routes into {repo.owner}/{repo.name}, read from
            the open issue queue. Select one to focus it on the map and in the
            issue list below.
          </p>
          <ol className="mt-10">
            {rows.map((row, index) => {
              const { node } = row;
              const isSelected = selected === node.id;
              const isHovered = hovered === node.id;
              return (
                <li key={node.id} className="border-t border-line">
                  <button
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => select(node.id)}
                    onPointerEnter={() => setHovered(node.id)}
                    onPointerLeave={() => setHovered(null)}
                    onFocus={() => setHovered(node.id)}
                    onBlur={() => setHovered(null)}
                    className="group grid w-full grid-cols-[2.5rem_1fr] items-baseline gap-x-4 py-8 text-left sm:grid-cols-[3rem_1fr] sm:gap-x-6 md:grid-cols-[4rem_1fr_2fr]"
                  >
                    <span
                      className={`font-mono text-sm tabular-nums transition-colors duration-300 ${
                        isSelected || isHovered ? "text-accent" : "text-secondary"
                      }`}
                    >
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="min-w-0">
                      <span
                        className={`inline-block text-lg font-medium tracking-tight decoration-accent decoration-2 underline-offset-[5px] transition-colors duration-300 break-words ${
                          isSelected
                            ? "text-accent underline"
                            : "text-foreground group-hover:underline"
                        }`}
                      >
                        {node.name}
                      </span>
                      <span className="mt-2 block max-w-xl text-sm leading-relaxed text-secondary">
                        {row.note}
                      </span>
                    </span>
                    <span className="col-start-2 mt-1 text-sm text-foreground md:col-start-3 md:mt-0 md:text-right">
                      {node.count} open {node.count === 1 ? "issue" : "issues"}
                    </span>
                  </button>
                </li>
              );
            })}
          </ol>
        </>
      ) : (
        <div>
          <p className="max-w-2xl text-lg leading-relaxed text-foreground">
            No contribution paths to rank yet.
          </p>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-secondary">
            Paths are ranked from labeled open issues. When {repo.owner}/
            {repo.name} has more structured issue data, the busiest routes will
            appear here.
          </p>
        </div>
      )}
    </Section>
  );
}