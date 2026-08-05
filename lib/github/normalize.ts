import type {
  Repository,
  RepositoryActivity,
  RepositoryCommit,
  RepositoryIssue,
  RepositoryLabel,
  RepositoryLanguage,
} from "@/types/repository";

export interface RawGitHubUser {
  login: string;
}

interface RawGitHubLicense {
  spdx_id: string | null;
  name: string | null;
}

export interface RawGitHubRepository {
  name: string;
  full_name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  default_branch: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  open_issues_count: number;
  license: RawGitHubLicense | null;
  updated_at: string;
  pushed_at: string | null;
  archived: boolean;
  has_issues: boolean;
  owner: RawGitHubUser;
  topics?: string[];
}

export interface RawGitHubLabel {
  name: string;
  color: string;
}

export interface RawGitHubIssue {
  number: number;
  title: string;
  html_url: string;
  body: string | null;
  state: "open" | "closed";
  labels: RawGitHubLabel[];
  user: RawGitHubUser | null;
  created_at: string;
  updated_at: string;
  comments: number;
  pull_request?: unknown;
}

export interface RawGitHubCommit {
  sha: string;
  html_url: string;
  commit: {
    message: string;
    author: { name: string; date: string };
  };
}

export interface RawGitHubSearchRepository {
  name: string;
  full_name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  default_branch: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  open_issues_count: number;
  license: { spdx_id: string | null; name: string | null } | null;
  updated_at: string;
  pushed_at: string | null;
  archived: boolean;
  has_issues: boolean;
  topics: string[];
  owner: RawGitHubUser;
}

export function normalizeSearchRepository(
  raw: RawGitHubSearchRepository,
): Repository {
  const license =
    raw.license && (raw.license.spdx_id || raw.license.name)
      ? (raw.license.spdx_id ?? raw.license.name)
      : null;

  return {
    owner: raw.owner.login,
    name: raw.name,
    fullName: raw.full_name,
    description: raw.description,
    url: raw.html_url,
    homepageUrl: raw.homepage,
    defaultBranch: raw.default_branch ?? "main",
    primaryLanguage: raw.language,
    license,
    stars: raw.stargazers_count,
    forks: raw.forks_count,
    openIssues: raw.open_issues_count,
    updatedAt: raw.updated_at,
    pushedAt: raw.pushed_at,
    archived: raw.archived,
    hasIssues: raw.has_issues,
    topics: raw.topics ?? [],
  };
}

export function normalizeRepository(raw: RawGitHubRepository): Repository {
  const license =
    raw.license && (raw.license.spdx_id || raw.license.name)
      ? (raw.license.spdx_id ?? raw.license.name)
      : null;

  return {
    owner: raw.owner.login,
    name: raw.name,
    fullName: raw.full_name,
    description: raw.description,
    url: raw.html_url,
    homepageUrl: raw.homepage,
    defaultBranch: raw.default_branch ?? "main",
    primaryLanguage: raw.language,
    license,
    stars: raw.stargazers_count,
    forks: raw.forks_count,
    openIssues: raw.open_issues_count,
    updatedAt: raw.updated_at,
    pushedAt: raw.pushed_at,
    archived: raw.archived,
    hasIssues: raw.has_issues,
    topics: raw.topics ?? [],
  };
}

export function normalizeLanguages(raw: Record<string, number>): RepositoryLanguage[] {
  const entries = Object.entries(raw);
  const total = entries.reduce((sum, [, bytes]) => sum + bytes, 0);
  if (total === 0) return [];

  return entries
    .map(([name, bytes]) => ({
      name,
      percentage: Math.round((bytes / total) * 100),
    }))
    .sort((a, b) => b.percentage - a.percentage);
}

export function normalizeLabel(raw: RawGitHubLabel): RepositoryLabel {
  return { name: raw.name, color: raw.color };
}

export function normalizeIssue(raw: RawGitHubIssue): RepositoryIssue {
  return {
    number: raw.number,
    title: raw.title,
    url: raw.html_url,
    body: raw.body ?? "",
    state: raw.state,
    labels: raw.labels.map(normalizeLabel),
    author: raw.user?.login ?? "unknown",
    createdAt: raw.created_at,
    updatedAt: raw.updated_at,
    commentsCount: raw.comments,
    isPullRequest: raw.pull_request !== undefined,
  };
}

export function normalizeCommit(raw: RawGitHubCommit): RepositoryCommit {
  return {
    sha: raw.sha,
    message: raw.commit.message,
    author: raw.commit.author.name,
    date: raw.commit.author.date,
    url: raw.html_url,
  };
}

const ACTIVE_WINDOW_MS = 90 * 24 * 60 * 60 * 1000;

export function normalizeActivity(commits: RepositoryCommit[]): RepositoryActivity {
  const latestCommitDate = commits[0]?.date ?? null;
  const active =
    latestCommitDate !== null &&
    Date.now() - new Date(latestCommitDate).getTime() < ACTIVE_WINDOW_MS;

  return { latestCommitDate, recentCommits: commits, active };
}