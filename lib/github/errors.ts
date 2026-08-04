export class GitHubRateLimitError extends Error {
  readonly code = "GITHUB_RATE_LIMITED";

  constructor(resetAt: number | null) {
    super(
      resetAt
        ? `GitHub rate limit exceeded. Resets at ${new Date(resetAt).toISOString()}.`
        : "GitHub rate limit exceeded.",
    );
    this.name = "GitHubRateLimitError";
  }
}

export class GitHubNotFoundError extends Error {
  readonly code = "GITHUB_NOT_FOUND";

  constructor(resource: string) {
    super(`GitHub resource not found: ${resource}`);
    this.name = "GitHubNotFoundError";
  }
}

export class GitHubApiError extends Error {
  readonly code = "GITHUB_API_ERROR";
  readonly status: number;

  constructor(resource: string, status: number) {
    super(`GitHub API request failed (${status}) for ${resource}`);
    this.name = "GitHubApiError";
    this.status = status;
  }
}

const isNamedError = (
  error: unknown,
  name: string,
): error is { name: string } & Error =>
  error instanceof Error && error.name === name;

export function isGitHubRateLimitError(error: unknown): boolean {
  return (
    error instanceof GitHubRateLimitError ||
    isNamedError(error, "GitHubRateLimitError")
  );
}

export function isGitHubNotFoundError(error: unknown): boolean {
  return (
    error instanceof GitHubNotFoundError ||
    isNamedError(error, "GitHubNotFoundError")
  );
}