export interface ParsedGitHubUrl {
  owner: string;
  repo: string;
}

const GITHUB_URL_PATTERN =
  /^(?:https?:\/\/)?(?:www\.)?github\.com\/([a-zA-Z0-9][a-zA-Z0-9-]*)\/([a-zA-Z0-9_.-]+)\/?$/;

const OWNER_SLUG_PATTERN = /^[a-zA-Z0-9][a-zA-Z0-9-]*$/;
const REPO_SLUG_PATTERN = /^[a-zA-Z0-9_.-]+$/;

export function parseGitHubUrl(input: string): ParsedGitHubUrl | null {
  const match = input.trim().match(GITHUB_URL_PATTERN);
  if (!match) return null;

  const owner = match[1];
  const repo = match[2];
  if (repo === "." || repo === "..") return null;

  return { owner, repo };
}

export function isValidGitHubUrl(input: string): boolean {
  return parseGitHubUrl(input) !== null;
}

/** Validates owner/repo segments coming from URL params (not from a full URL). */
export function isValidRepoSlug(owner: string, repo: string): boolean {
  return OWNER_SLUG_PATTERN.test(owner) && REPO_SLUG_PATTERN.test(repo);
}
