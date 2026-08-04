"use client";

import { createContext, useContext, useMemo, useState } from "react";
import type { ReactNode } from "react";
import type { RelayMapData, RelayMapNode } from "@/lib/map/relay-map";

interface MapContextValue {
  map: RelayMapData | null;
  nodesById: Map<string, RelayMapNode>;
  selected: string | null;
  hovered: string | null;
  select: (id: string | null) => void;
  clear: () => void;
  setHovered: (id: string | null) => void;
}

const MapContext = createContext<MapContextValue | null>(null);

export function MapProvider({
  map,
  children,
}: {
  map: RelayMapData | null;
  children: ReactNode;
}) {
  const [selected, setSelected] = useState<string | null>(null);
  const [hovered, setHovered] = useState<string | null>(null);

  const value = useMemo<MapContextValue>(() => {
    const nodesById = new Map(
      (map?.nodes ?? []).map((node) => [node.id, node]),
    );
    return {
      map,
      nodesById,
      selected,
      hovered,
      select: (id) => setSelected((current) => (current === id ? null : id)),
      clear: () => setSelected(null),
      setHovered,
    };
  }, [map, selected, hovered]);

  return <MapContext.Provider value={value}>{children}</MapContext.Provider>;
}

export function useMap(): MapContextValue {
  const context = useContext(MapContext);
  if (!context) {
    throw new Error("useMap must be used within a MapProvider");
  }
  return context;
}