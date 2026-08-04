import type { RepositoryIssue } from "@/types/repository";

export interface RelayMapNode {
  id: string;
  name: string;
  domain: string;
  count: number;
  issueNumbers: number[];
  /** Representative label names that defined this category. */
  labels: string[];
  /** Position in pixels inside the map viewBox (960 x 540). */
  x: number;
  y: number;
}

export interface RelayMapEdge {
  from: string;
  to: string;
  /** Number of open issues shared between the two categories. */
  weight: number;
  /** True when the link is structural (same domain) rather than issue-shared. */
  structural: boolean;
  x1: number;
  y1: number;
  x2: number;
  y2: number;
}

export interface RelayMapData {
  width: number;
  height: number;
  nodes: RelayMapNode[];
  edges: RelayMapEdge[];
}

interface CategoryDef {
  key: string;
  name: string;
  domain: string;
  matchers: RegExp[];
}

const MAP_WIDTH = 960;
const MAP_HEIGHT = 540;

function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

/** Matches the keyword as a whole token, not as a substring of another word. */
function tokenMatcher(keyword: string): RegExp {
  return new RegExp(`(^|[^a-z0-9])${escapeRegExp(keyword)}(?![a-z0-9])`);
}

function defineCategory(
  key: string,
  name: string,
  domain: string,
  keywords: string[],
): CategoryDef {
  return { key, name, domain, matchers: keywords.map(tokenMatcher) };
}

const CATEGORIES: CategoryDef[] = [
  defineCategory("documentation", "Documentation", "docs", [
    "document",
    "documentation",
    "docs",
    "readme",
    "doc",
  ]),
  defineCategory("bugs", "Bugs", "reliability", [
    "bug",
    "defect",
    "regression",
    "broken",
  ]),
  defineCategory("tests", "Tests", "reliability", [
    "test",
    "testing",
    "spec",
    "e2e",
    "coverage",
    "fixtures",
  ]),
  defineCategory("ui", "UI / Frontend", "frontend", [
    "ui",
    "frontend",
    "front-end",
    "component",
    "stylesheet",
    "styling",
    "css",
    "visual",
    "design",
  ]),
  defineCategory("accessibility", "Accessibility", "frontend", [
    "a11y",
    "accessibil",
    "screen reader",
    "keyboard",
  ]),
  defineCategory("internals", "Internals", "core", [
    "internals",
    "internal",
    "core",
    "refactor",
    "plumbing",
    "architecture",
    "state",
  ]),
  defineCategory("features", "Enhancements", "core", [
    "feature",
    "enhancement",
    "new-feature",
    "feature-request",
  ]),
  defineCategory("compiler", "Compiler", "core", [
    "compiler",
    "codegen",
    "runtime",
    "ast",
    "babel",
    "bundler",
    "transform",
    "parse",
  ]),
  defineCategory("performance", "Performance", "reliability", [
    "performance",
    "perf",
    "speed",
    "memory",
    "latency",
  ]),
  defineCategory("tooling", "Tooling", "infra", [
    "tooling",
    "tool",
    "cli",
    "build",
    "ci",
    "dev-experience",
  ]),
  defineCategory("devtools", "Devtools", "infra", [
    "devtools",
    "dev-tools",
    "developer tools",
    "debug",
    "inspector",
    "profiler",
  ]),
  defineCategory("discussion", "Discussion", "docs", [
    "discussion",
    "question",
    "support",
    "usage",
    "feedback",
  ]),
  defineCategory("infrastructure", "Infrastructure", "infra", [
    "infra",
    "infrastructure",
    "deploy",
    "release",
    "packaging",
    "caching",
    "server",
    "network",
  ]),
  defineCategory("dependencies", "Dependencies", "infra", [
    "dependenc",
    "deps",
    "upgrade",
    "bump",
  ]),
  defineCategory("security", "Security", "infra", [
    "security",
    "vuln",
    "auth",
    "xss",
    "sandbox",
  ]),
  defineCategory("onboarding", "Good First Issues", "docs", [
    "good-first-issue",
    "good first",
    "first-timers",
    "beginner",
    "mentor",
    "help-wanted",
    "starter",
  ]),
  defineCategory("maintenance", "Maintenance", "infra", [
    "cleanup",
    "chore",
    "housekeeping",
    "maintenance",
  ]),
];

const OTHER = { key: "other", name: "Other areas", domain: "other" };

function labelCandidates(raw: string): string[] {
  const cleaned = raw
    .toLowerCase()
    .replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}\u{FE0F}]/gu, "")
    .replace(/\s+/g, " ")
    .trim();
  if (!cleaned) return [];
  const candidates = new Set<string>([cleaned]);
  const parts = cleaned.split(/[:/]/).map((part) => part.trim());
  if (parts.length > 1) {
    candidates.add(parts.join(" "));
    const last = parts[parts.length - 1];
    if (last) candidates.add(last);
  }
  return [...candidates];
}

function categoriesForIssue(issue: RepositoryIssue): string[] {
  const matched = new Set<string>();
  const labels = issue.labels.map((label) => label.name);
  for (const label of labels) {
    for (const candidate of labelCandidates(label)) {
      for (const def of CATEGORIES) {
        if (def.matchers.some((matcher) => matcher.test(candidate))) {
          matched.add(def.key);
        }
      }
    }
  }
  if (matched.size === 0) matched.add(OTHER.key);
  return [...matched];
}

function hashString(value: string): number {
  let hash = 5381;
  for (let i = 0; i < value.length; i++) {
    hash = ((hash << 5) + hash + value.charCodeAt(i)) >>> 0;
  }
  return hash;
}

function definitionName(id: string): string {
  const def = CATEGORIES.find((category) => category.key === id);
  return def ? def.name : id === OTHER.key ? OTHER.name : id;
}

function definitionDomain(id: string): string {
  const def = CATEGORIES.find((category) => category.key === id);
  return def ? def.domain : OTHER.domain;
}

const MAX_NODES = 12;
const MAX_EDGES = 16;

/**
 * Builds the Relay Map from the repository's real open issues.
 * Categories are derived from the labels maintainers actually use;
 * connections come from issues that span two categories and from
 * structural links between categories of the same domain.
 *
 * Returns null when there is not enough structured data to draw a
 * meaningful map, so pages can render an honest empty state.
 */
export function buildRelayMap(
  issues: RepositoryIssue[] | null | undefined,
): RelayMapData | null {
  if (!issues || issues.length === 0) return null;

  const buckets = new Map<
    string,
    { count: number; issueNumbers: number[]; labels: Set<string> }
  >();
  const issueCategories: string[][] = issues.map((issue) => {
    const categories = categoriesForIssue(issue);
    for (const id of categories) {
      const bucket = buckets.get(id) ?? {
        count: 0,
        issueNumbers: [],
        labels: new Set<string>(),
      };
      bucket.count += 1;
      bucket.issueNumbers.push(issue.number);
      issue.labels.forEach((label) => bucket.labels.add(label.name));
      buckets.set(id, bucket);
    }
    return categories;
  });

  const recognized = [...buckets.keys()].filter((id) => id !== OTHER.key);
  if (recognized.length === 0) return null;

  let nodes: RelayMapNode[] = [...buckets.entries()].map(([id, bucket]) => ({
    id,
    name: definitionName(id),
    domain: definitionDomain(id),
    count: bucket.count,
    issueNumbers: bucket.issueNumbers,
    labels: [...bucket.labels].slice(0, 6),
    x: 0,
    y: 0,
  }));

  if (nodes.length > MAX_NODES) {
    nodes.sort((a, b) => b.count - a.count);
    const kept = nodes.slice(0, MAX_NODES);
    const dropped = nodes.slice(MAX_NODES);
    let other = kept.find((node) => node.id === OTHER.key);
    if (!other) {
      other = {
        id: OTHER.key,
        name: OTHER.name,
        domain: OTHER.domain,
        count: 0,
        issueNumbers: [],
        labels: [],
        x: 0,
        y: 0,
      };
      kept.push(other);
    }
    const otherNumbers = new Set(other.issueNumbers);
    for (const node of dropped) {
      for (const number of node.issueNumbers) otherNumbers.add(number);
    }
    other.issueNumbers = [...otherNumbers].sort((a, b) => a - b);
    other.count = other.issueNumbers.length;
    nodes = kept;
  }

  nodes.sort((a, b) => {
    const domainOrder =
      ["docs", "frontend", "reliability", "core", "infra"].indexOf(a.domain) -
      ["docs", "frontend", "reliability", "core", "infra"].indexOf(b.domain);
    if (domainOrder !== 0) return domainOrder;
    return b.count - a.count;
  });

  // Position: calm ellipse grouped by domain, with a small deterministic
  // nudge so the layout reads as a found constellation, not a graph paper.
  const radiusX = MAP_WIDTH * 0.33;
  const radiusY = MAP_HEIGHT * 0.35;
  const centerX = MAP_WIDTH * 0.5;
  const centerY = MAP_HEIGHT * 0.5;
  nodes.forEach((node, index) => {
    const angle = -Math.PI / 2 + (index / nodes.length) * Math.PI * 2;
    const seed = hashString(node.id);
    const jitterX = ((seed % 1000) / 1000 - 0.5) * MAP_WIDTH * 0.05;
    const jitterY = ((Math.floor(seed / 1000) % 1000) / 1000 - 0.5) *
      MAP_HEIGHT * 0.04;
    node.x = Math.min(
      MAP_WIDTH - 80,
      Math.max(80, centerX + Math.cos(angle) * radiusX + jitterX),
    );
    node.y = Math.min(
      MAP_HEIGHT - 70,
      Math.max(70, centerY + Math.sin(angle) * radiusY + jitterY),
    );
  });

  const positionOf = new Map(nodes.map((node) => [node.id, node]));

  // Edge evidence: issues that span two categories.
  const coOccurrence = new Map<string, number>();
  for (const categories of issueCategories) {
    const unique = [...new Set(categories)];
    for (let i = 0; i < unique.length; i++) {
      for (let j = i + 1; j < unique.length; j++) {
        const key = [unique[i], unique[j]].sort().join("|");
        coOccurrence.set(key, (coOccurrence.get(key) ?? 0) + 1);
      }
    }
  }

  const edges = new Map<string, RelayMapEdge>();
  const makeEdge = (from: string, to: string, weight: number) => {
    const key = [from, to].sort().join("|");
    if (edges.has(key)) {
      edges.get(key)!.weight += weight;
      return;
    }
    const a = positionOf.get(from);
    const b = positionOf.get(to);
    if (!a || !b) return;
    edges.set(key, { from, to, weight, structural: false, x1: a.x, y1: a.y, x2: b.x, y2: b.y });
  };

  for (const [key, weight] of coOccurrence) {
    const [from, to] = key.split("|");
    makeEdge(from, to, weight);
  }

  // Structural links: each category connects to the busiest category in its
  // own domain, so related areas hold together as a neighborhood.
  const domainHubs = new Map<string, string>();
  for (const node of nodes) {
    if (node.id === OTHER.key) continue;
    const hub = domainHubs.get(node.domain);
    if (hub === undefined || (positionOf.get(hub)?.count ?? 0) < node.count) {
      domainHubs.set(node.domain, node.id);
    }
  }
  for (const node of nodes) {
    const hub = domainHubs.get(node.domain);
    if (hub && hub !== node.id) makeEdge(node.id, hub, 0);
  }

  let edgeList = [...edges.values()].sort((a, b) => b.weight - a.weight);
  if (edgeList.length > MAX_EDGES) edgeList = edgeList.slice(0, MAX_EDGES);
  edgeList.forEach((edge) => {
    edge.structural = edge.weight === 0;
  });

  return {
    width: MAP_WIDTH,
    height: MAP_HEIGHT,
    nodes,
    edges: edgeList,
  };
}

export function relayMapSummary(map: RelayMapData): string[] {
  const lines = map.nodes.map(
    (node) => `${node.name}, ${node.count} open issue${node.count === 1 ? "" : "s"}`,
  );
  lines.push(
    ...map.edges.map(
      (edge) =>
        `${definitionName(edge.from)} connects to ${definitionName(edge.to)}`,
    ),
  );
  return lines;
}