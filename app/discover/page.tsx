"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { SiteHeader } from "@/components/site-header";
import { RepoCard } from "@/components/discover/repo-card";
import { DiscoverSkeleton } from "@/components/discover/skeleton";
import { FilterBar } from "@/components/discover/filter-bar";
import {
  searchRepositoriesAction,
  type DiscoverFilters,
  type DiscoverActionState,
} from "@/lib/github/discover";

const DEFAULT_FILTERS: DiscoverFilters = {
  sort: "stars",
  order: "desc",
  perPage: 24,
  page: 1,
};

export default function DiscoverPage() {
  const [filters, setFilters] = useState<DiscoverFilters>(DEFAULT_FILTERS);
  const [state, setState] = useState<DiscoverActionState>({ status: "loading" });
  const filtersRef = useRef(filters);

  useEffect(() => {
    filtersRef.current = filters;
  }, [filters]);

  const search = useCallback(async () => {
    setState({ status: "loading" });
    const result = await searchRepositoriesAction(filtersRef.current);
    setState(result);
  }, []);

  useEffect(() => {
    // Initial search on mount. Subsequent searches are triggered by the
    // filter bar's search button.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    void search();
  }, [search]);

  return (
    <>
      <SiteHeader />
      <main className="mx-auto w-full max-w-[1440px] px-5 py-16 sm:px-6 sm:py-20 md:px-10">
        <div>
          <p className="text-sm uppercase tracking-widest text-secondary">
            Discover
          </p>
          <h1 className="mt-4 max-w-3xl text-3xl font-semibold leading-tight tracking-tight sm:text-4xl md:text-6xl">
            Find somewhere{" "}
            <em className="font-serif font-normal italic">
              worth contributing to.
            </em>
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-secondary md:text-lg">
            Browse public repositories by language, topic, and contribution
            signals. Pick one to map with Relay.
          </p>
        </div>

        <div className="mt-10 border-t border-line pt-8">
          <FilterBar
            filters={filters}
            onChange={setFilters}
            onSearch={() => void search()}
          />
        </div>

        <div className="mt-8">
          {state.status === "loading" ? (
            <DiscoverSkeleton />
          ) : state.status === "success" ? (
            <>
              <p className="mb-4 text-sm text-secondary">
                {state.totalCount.toLocaleString()} repositories found
              </p>
              {state.repositories.length === 0 ? (
                <p className="py-12 text-center text-secondary">
                  No repositories match your filters. Try broadening your search.
                </p>
              ) : (
                <div className="grid grid-cols-1 lg:grid-cols-2 lg:gap-x-10">
                  {state.repositories.map((repo) => (
                    <RepoCard key={repo.fullName} repo={repo} />
                  ))}
                </div>
              )}
            </>
          ) : state.status === "rate_limited" ? (
            <div className="py-12 text-center">
              <p className="text-lg font-medium text-foreground">
                GitHub is rate limiting us right now.
              </p>
              <p className="mt-2 text-sm text-secondary">
                Wait a few minutes and try again, or configure a GITHUB_TOKEN in
                the environment to raise the limit.
              </p>
            </div>
          ) : state.status === "error" ? (
            <div className="py-12 text-center">
              <p className="text-lg font-medium text-foreground">
                Something went wrong.
              </p>
              <p className="mt-2 text-sm text-secondary">
                &quot;{state.message}&quot; Wait a moment and try again.
              </p>
            </div>
          ) : null}
        </div>

        <div className="mt-12 border-t border-line pt-8">
          <p className="text-sm text-secondary">
            Prefer to analyze a specific repository?{" "}
            <Link
              href="/"
              className="font-medium text-foreground transition-colors duration-300 hover:text-accent"
            >
              Enter a repository URL
            </Link>
          </p>
        </div>
      </main>
    </>
  );
}
