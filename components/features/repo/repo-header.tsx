import type { Repository } from "@/types/repository";
import { formatDate, formatNumber } from "@/lib/format";

function ExternalLink({
  href,
  children,
}: {
  href: string;
  children: string;
}) {
  return (
    <a
      href={href}
      className="group inline-flex items-baseline gap-2 text-sm text-foreground transition-colors duration-300 hover:text-accent"
    >
      {children}
      <span
        aria-hidden
        className="text-accent transition-transform duration-300 group-hover:translate-x-1"
      >
        →
      </span>
    </a>
  );
}

export function RepoHeader({ repo }: { repo: Repository }) {
  const meta = [
    repo.primaryLanguage,
    `${formatNumber(repo.stars)} stars`,
    `${formatNumber(repo.forks)} forks`,
    `${formatNumber(repo.openIssues)} open issues`,
    repo.license,
    `updated ${formatDate(repo.updatedAt)}`,
  ].filter((item): item is string => Boolean(item));

  return (
    <header className="pb-16 pt-12">
      <p className="text-sm text-secondary break-words">{repo.owner}</p>
      <h1 className="mt-2 min-w-0 text-3xl font-semibold tracking-tight break-words md:text-6xl">
        {repo.name}
      </h1>
      {repo.description ? (
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-secondary">
          {repo.description}
        </p>
      ) : null}
      <p className="mt-8 flex flex-wrap items-baseline gap-x-3 gap-y-1 text-sm text-secondary">
        {meta.map((item, index) => (
          <span key={item} className="flex items-baseline gap-3">
            {index > 0 ? (
              <span aria-hidden className="text-secondary/40">
                ·
              </span>
            ) : null}
            {item}
          </span>
        ))}
      </p>
      <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-3">
        <ExternalLink href={repo.url}>View on GitHub</ExternalLink>
        {repo.homepageUrl ? (
          <ExternalLink href={repo.homepageUrl}>Homepage</ExternalLink>
        ) : null}
      </div>
      {repo.archived ? (
        <p className="mt-6 max-w-2xl text-sm leading-relaxed text-secondary">
          This repository is archived. It is open for reading but no longer
          being worked on.
        </p>
      ) : null}
    </header>
  );
}