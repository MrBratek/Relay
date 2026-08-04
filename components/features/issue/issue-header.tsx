import type { RepositoryIssue } from "@/types/repository";
import { IssueLabel } from "@/components/issue-label";
import { formatDate, formatNumber } from "@/lib/format";

interface IssueHeaderProps {
  owner: string;
  repo: string;
  issue: RepositoryIssue;
}

export function IssueHeader({ owner, repo, issue }: IssueHeaderProps) {
  return (
    <header className="pb-16 pt-12">
      <p className="text-sm text-secondary break-words">
        {owner} / {repo} · Issue No. {issue.number}
      </p>
      <h1 className="mt-3 min-w-0 max-w-3xl text-2xl font-semibold leading-tight tracking-tight break-words md:text-5xl">
        {issue.title}
      </h1>
      <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-secondary">
        <span className="inline-flex items-center gap-2">
          <span
            aria-hidden
            className={`h-2 w-2 shrink-0 rounded-full ${
              issue.state === "open" ? "bg-accent" : "bg-secondary"
            }`}
          />
          {issue.state === "open" ? "Open" : "Closed"}
        </span>
        <span>by {issue.author}</span>
        <span>opened {formatDate(issue.createdAt)}</span>
        <span>updated {formatDate(issue.updatedAt)}</span>
        <span>{formatNumber(issue.commentsCount)} comments</span>
      </div>
      {issue.labels.length > 0 ? (
        <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2">
          {issue.labels.map((label) => (
            <IssueLabel key={label.name} label={label} />
          ))}
        </div>
      ) : null}
      {issue.isPullRequest ? (
        <p className="mt-5 text-sm text-secondary">
          This is a pull request, not an issue.
        </p>
      ) : null}
    </header>
  );
}