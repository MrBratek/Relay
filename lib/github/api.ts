import type {
  Repository,
  RepositoryActivity,
  RepositoryIssue,
  RepositoryLabel,
  RepositoryLanguage,
} from "@/types/repository";
import {
  GitHubApiError,
  GitHubNotFoundError,
  GitHubRateLimitError,
} from "./errors";
import {
  normalizeActivity,
  normalizeCommit,
  normalizeIssue,
  normalizeLabel,
  normalizeLanguages,
  normalizeRepository,
  type RawGitHubCommit,
  type RawGitHubIssue,
  type RawGitHubLabel,
  type RawGitHubRepository,
} from "./normalize";

const GITHUB_API_BASE = "https://api.github.com";
const GITHUB_API_VERSION = "2022-11-28";
const REVALIDATION_SECONDS = 900; // 15 minutes

function authHeaders(): Record<string, string> {
  const token = process.env.GITHUB_TOKEN;
  return token ? { Authorization: `Bearer ${token}` } : {};
}

async function githubFetch(path: string, init?: RequestInit): Promise<Response> {
  const response = await fetch(`${GITHUB_API_BASE}${path}`, {
    ...init,
    headers: {
      Accept: "application/vnd.github+json",
      "User-Agent": "relay",
      "X-GitHub-Api-Version": GITHUB_API_VERSION,
      ...authHeaders(),
      ...init?.headers,
    },
    next: { revalidate: REVALIDATION_SECONDS },
  });

  if (response.status === 404) {
    throw new GitHubNotFoundError(path);
  }

  if (response.status === 403 || response.status === 429) {
    const remaining = response.headers.get("x-ratelimit-remaining");
    const reset = response.headers.get("x-ratelimit-reset");
    if (response.status === 429 || remaining === "0") {
      const resetAt = reset ? Number(reset) * 1000 : null;
      throw new GitHubRateLimitError(Number.isFinite(resetAt) ? resetAt : null);
    }
  }

  if (!response.ok) {
    throw new GitHubApiError(path, response.status);
  }

  return response;
}

async function json<T>(path: string, init?: RequestInit): Promise<T> {
  const response = await githubFetch(path, init);
  return (await response.json()) as T;
}

export async function fetchRepository(
  owner: string,
  repo: string,
): Promise<Repository> {
  const raw = await json<RawGitHubRepository>(`/repos/${owner}/${repo}`);
  return normalizeRepository(raw);
}

export async function fetchRepositoryLanguages(
  owner: string,
  repo: string,
): Promise<RepositoryLanguage[]> {
  const raw = await json<Record<string, number>>(`/repos/${owner}/${repo}/languages`);
  return normalizeLanguages(raw);
}

export async function fetchRepositoryReadme(
  owner: string,
  repo: string,
): Promise<string | null> {
  try {
    const response = await githubFetch(`/repos/${owner}/${repo}/readme`, {
      headers: { Accept: "application/vnd.github.raw" },
    });
    return await response.text();
  } catch (error) {
    if (error instanceof GitHubNotFoundError) return null;
    throw error;
  }
}

export async function fetchRepositoryIssues(
  owner: string,
  repo: string,
  limit = 50,
): Promise<RepositoryIssue[]> {
  // Fetch a wider window and drop pull requests so the filtered result still
  // lands in a useful range for busy repositories.
  const raw = await json<RawGitHubIssue[]>(
    `/repos/${owner}/${repo}/issues?state=open&sort=created&direction=desc&per_page=100`,
  );
  return raw.map(normalizeIssue).filter((issue) => !issue.isPullRequest).slice(0, limit);
}

export async function fetchRepositoryIssue(
  owner: string,
  repo: string,
  number: number,
): Promise<RepositoryIssue | null> {
  try {
    const raw = await json<RawGitHubIssue>(
      `/repos/${owner}/${repo}/issues/${number}`,
    );
    return normalizeIssue(raw);
  } catch (error) {
    if (error instanceof GitHubNotFoundError) return null;
    throw error;
  }
}

export async function fetchRepositoryLabels(
  owner: string,
  repo: string,
): Promise<RepositoryLabel[]> {
  const raw = await json<RawGitHubLabel[]>(
    `/repos/${owner}/${repo}/labels?per_page=100`,
  );
  return raw.map(normalizeLabel);
}

export async function fetchRepositoryActivity(
  owner: string,
  repo: string,
): Promise<RepositoryActivity> {
  const raw = await json<RawGitHubCommit[]>(
    `/repos/${owner}/${repo}/commits?per_page=10`,
  );
  return normalizeActivity(raw.map(normalizeCommit));
}

/**
 * Resolves a non-essential request; returns null on any failure that is
 * not a rate-limit error (so rate limits still surface to the user).
 */
export async function fetchOptional<T>(request: Promise<T>): Promise<T | null> {
  try {
    return await request;
  } catch (error) {
    if (error instanceof GitHubRateLimitError) throw error;
    return null;
  }
}