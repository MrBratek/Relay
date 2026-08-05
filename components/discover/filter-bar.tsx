"use client";

import type { DiscoverFilters } from "@/lib/github/discover";

interface FilterBarProps {
  filters: DiscoverFilters;
  onChange: (filters: DiscoverFilters) => void;
  onSearch: () => void;
}

const LANGUAGES = [
  { value: "", label: "Any language" },
  { value: "TypeScript", label: "TypeScript" },
  { value: "JavaScript", label: "JavaScript" },
  { value: "Python", label: "Python" },
  { value: "Rust", label: "Rust" },
  { value: "Go", label: "Go" },
  { value: "Java", label: "Java" },
  { value: "C++", label: "C++" },
  { value: "C#", label: "C#" },
  { value: "Ruby", label: "Ruby" },
  { value: "Swift", label: "Swift" },
  { value: "Kotlin", label: "Kotlin" },
  { value: "PHP", label: "PHP" },
  { value: "Scala", label: "Scala" },
  { value: "Elixir", label: "Elixir" },
  { value: "Haskell", label: "Haskell" },
  { value: "Zig", label: "Zig" },
  { value: "Dart", label: "Dart" },
];

const TOPICS = [
  { value: "", label: "Any topic" },
  { value: "react", label: "React" },
  { value: "nextjs", label: "Next.js" },
  { value: "machine-learning", label: "Machine Learning" },
  { value: "web-development", label: "Web Development" },
  { value: "cli", label: "CLI" },
  { value: "devops", label: "DevOps" },
  { value: "security", label: "Security" },
  { value: "database", label: "Database" },
  { value: "api", label: "API" },
  { value: "testing", label: "Testing" },
  { value: "documentation", label: "Documentation" },
  { value: "beginner-friendly", label: "Beginner Friendly" },
  { value: "first-timers-only", label: "First Timers" },
];

const SORT_OPTIONS = [
  { value: "stars", label: "Most stars" },
  { value: "help-wanted-issues", label: "Help wanted" },
  { value: "updated", label: "Recently updated" },
  { value: "forks", label: "Most forks" },
];

export function FilterBar({ filters, onChange, onSearch }: FilterBarProps) {
  function update(key: keyof DiscoverFilters, value: string | boolean | number | undefined) {
    onChange({ ...filters, [key]: value });
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end">
        <div className="flex-1">
          <label
            htmlFor="discover-query"
            className="mb-1.5 block text-xs uppercase tracking-widest text-secondary"
          >
            Search
          </label>
          <input
            id="discover-query"
            type="text"
            value={filters.query ?? ""}
            onChange={(e) => update("query", e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") onSearch();
            }}
            placeholder="Search repositories..."
            className="h-10 w-full rounded-none border-0 border-b border-foreground/20 bg-transparent px-0 text-sm text-foreground placeholder:text-secondary/60 focus:border-accent focus:outline-none"
          />
        </div>
        <button
          type="button"
          onClick={onSearch}
          className="group h-10 shrink-0 inline-flex items-center gap-2 border-b border-foreground/20 px-0 pb-0.5 text-sm font-medium text-foreground transition-colors duration-300 hover:border-accent hover:text-accent"
        >
          Search
          <span
            aria-hidden
            className="text-accent transition-transform duration-300 group-hover:translate-x-1"
          >
            →
          </span>
        </button>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <label
            htmlFor="discover-language"
            className="mb-1.5 block text-xs uppercase tracking-widest text-secondary"
          >
            Language
          </label>
          <select
            id="discover-language"
            value={filters.language ?? ""}
            onChange={(e) => update("language", e.target.value || undefined)}
            className="h-10 w-full appearance-none rounded-none border-0 border-b border-foreground/20 bg-transparent px-0 text-sm text-foreground focus:border-accent focus:outline-none"
          >
            {LANGUAGES.map((lang) => (
              <option key={lang.value} value={lang.value}>
                {lang.label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="discover-topic"
            className="mb-1.5 block text-xs uppercase tracking-widest text-secondary"
          >
            Topic
          </label>
          <select
            id="discover-topic"
            value={filters.topic ?? ""}
            onChange={(e) => update("topic", e.target.value || undefined)}
            className="h-10 w-full appearance-none rounded-none border-0 border-b border-foreground/20 bg-transparent px-0 text-sm text-foreground focus:border-accent focus:outline-none"
          >
            {TOPICS.map((topic) => (
              <option key={topic.value} value={topic.value}>
                {topic.label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="discover-sort"
            className="mb-1.5 block text-xs uppercase tracking-widest text-secondary"
          >
            Sort by
          </label>
          <select
            id="discover-sort"
            value={filters.sort ?? "stars"}
            onChange={(e) =>
              update("sort", e.target.value as DiscoverFilters["sort"])
            }
            className="h-10 w-full appearance-none rounded-none border-0 border-b border-foreground/20 bg-transparent px-0 text-sm text-foreground focus:border-accent focus:outline-none"
          >
            {SORT_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>

        <div className="flex flex-col justify-end">
          <label className="mb-1.5 block text-xs uppercase tracking-widest text-secondary">
            Contribution signals
          </label>
          <div className="flex h-10 items-center gap-4">
            <label className="flex cursor-pointer items-center gap-2 text-sm text-foreground">
              <input
                type="checkbox"
                checked={filters.goodFirstIssues ?? false}
                onChange={(e) => update("goodFirstIssues", e.target.checked)}
                className="h-4 w-4 accent-[var(--accent)]"
              />
              Good first issues
            </label>
          </div>
        </div>
      </div>
    </div>
  );
}
