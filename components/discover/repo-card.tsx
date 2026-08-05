import Link from "next/link";
import type { Repository } from "@/types/repository";
import { formatNumber } from "@/lib/format";

interface RepoCardProps {
  repo: Repository;
}

export function RepoCard({ repo }: RepoCardProps) {
  return (
    <article className="group flex min-w-0 flex-col border-t border-line py-6">
      <div className="flex min-w-0 flex-col gap-2">
        <div className="flex min-w-0 items-baseline gap-2">
          <Link
            href={`/repo/${repo.owner}/${repo.name}`}
            className="min-w-0 truncate text-lg font-medium tracking-tight text-foreground transition-colors duration-300 hover:text-accent"
          >
            {repo.name}
          </Link>
          <span className="shrink-0 text-sm text-secondary">
            by {repo.owner}
          </span>
        </div>

        {repo.description ? (
          <p className="min-w-0 text-sm leading-relaxed text-secondary">
            {repo.description}
          </p>
        ) : null}

        <div className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-secondary">
          {repo.primaryLanguage ? (
            <span className="shrink-0">{repo.primaryLanguage}</span>
          ) : null}
          {repo.stars > 0 ? (
            <span className="shrink-0">{formatNumber(repo.stars)} stars</span>
          ) : null}
          {repo.openIssues > 0 ? (
            <span className="shrink-0">
              {formatNumber(repo.openIssues)} open issues
            </span>
          ) : null}
          {repo.topics.length > 0 ? (
            <span className="flex min-w-0 flex-wrap gap-1.5">
              {repo.topics.slice(0, 4).map((topic) => (
                <span
                  key={topic}
                  className="shrink-0 rounded-full bg-foreground/5 px-2 py-0.5 text-xs text-secondary"
                >
                  {topic}
                </span>
              ))}
            </span>
          ) : null}
        </div>
      </div>

      <div className="mt-4">
        <Link
          href={`/repo/${repo.owner}/${repo.name}`}
          className="group/map inline-flex items-baseline gap-2 text-sm font-medium text-foreground transition-colors duration-300 hover:text-accent"
        >
          Map with Relay
          <span
            aria-hidden
            className="text-accent transition-transform duration-300 group-hover/map:translate-x-1"
          >
            →
          </span>
        </Link>
      </div>
    </article>
  );
}
