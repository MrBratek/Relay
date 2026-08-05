"use server";

import { discoverRepositories, type DiscoverFilters } from "@/lib/github/api";
import { isGitHubRateLimitError } from "@/lib/github/errors";

export type DiscoverActionState =
  | { status: "idle" }
  | { status: "loading" }
  | {
      status: "success";
      totalCount: number;
      repositories: Awaited<ReturnType<typeof discoverRepositories>>["repositories"];
    }
  | { status: "rate_limited" }
  | { status: "error"; message: string };

export async function searchRepositoriesAction(
  filters: DiscoverFilters,
): Promise<DiscoverActionState> {
  try {
    const result = await discoverRepositories(filters);
    return {
      status: "success",
      totalCount: result.totalCount,
      repositories: result.repositories,
    };
  } catch (error) {
    if (isGitHubRateLimitError(error)) {
      return { status: "rate_limited" };
    }
    const message =
      error instanceof Error ? error.message : "Something went wrong.";
    return { status: "error", message };
  }
}

export { type DiscoverFilters };
