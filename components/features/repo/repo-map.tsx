"use client";

import type { Repository } from "@/types/repository";
import type { RelayMapData } from "@/lib/map/relay-map";
import { Section } from "@/components/section";
import { RelayMapGraph } from "./relay-map-graph";

interface RepoMapProps {
  repo: Repository;
  map: RelayMapData | null;
}

export function RepoMap({ repo, map }: RepoMapProps) {
  return (
    <Section title="Relay Map">
      {map ? (
        <RelayMapGraph map={map} />
      ) : (
        <div>
          <p className="max-w-2xl text-lg leading-relaxed text-foreground">
            Not enough public issue data to build a meaningful contribution
            map.
          </p>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-secondary">
            {repo.owner}/{repo.name} has few or no labeled open issues right
            now, so there is nothing structurally sound to draw. The issue
            list below and the repository on GitHub stay the most reliable
            routes in.
          </p>
        </div>
      )}
    </Section>
  );
}