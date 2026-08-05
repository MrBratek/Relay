export interface Repository {
  owner: string;
  name: string;
  fullName: string;
  description: string | null;
  url: string;
  homepageUrl: string | null;
  defaultBranch: string;
  primaryLanguage: string | null;
  license: string | null;
  stars: number;
  forks: number;
  openIssues: number;
  updatedAt: string;
  pushedAt: string | null;
  archived: boolean;
  hasIssues: boolean;
  topics: string[];
}

export interface RepositoryLanguage {
  name: string;
  percentage: number;
}

export interface RepositoryLabel {
  name: string;
  /** GitHub label color as hex without the leading "#". */
  color: string;
}

export interface RepositoryIssue {
  number: number;
  title: string;
  url: string;
  body: string;
  state: "open" | "closed";
  labels: RepositoryLabel[];
  author: string;
  createdAt: string;
  updatedAt: string;
  commentsCount: number;
  isPullRequest: boolean;
}

export interface RepositoryCommit {
  sha: string;
  message: string;
  author: string;
  date: string;
  url: string;
}

export interface RepositoryActivity {
  latestCommitDate: string | null;
  recentCommits: RepositoryCommit[];
  /** Rough indication that the project had commits in the last 90 days. */
  active: boolean;
}

export type Difficulty = "entry" | "moderate" | "advanced";

export interface ContributionPath {
  id: string;
  name: string;
  description: string;
  difficulty: Difficulty;
  issueNumbers: number[];
}

export interface IssueAssessment {
  issueNumber: number;
  summary: string;
  difficulty: Difficulty;
  requiredSkills: string[];
  relevantAreas: string[];
  suggestedFirstStep: string | null;
}
