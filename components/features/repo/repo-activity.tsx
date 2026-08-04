import type { RepositoryActivity } from "@/types/repository";
import { Section } from "@/components/section";
import { formatDate } from "@/lib/format";

function commitMessage(message: string): string {
  const firstLine = message.split("\n")[0] ?? "";
  return firstLine.length > 90 ? `${firstLine.slice(0, 87)}…` : firstLine;
}

export function RepoActivity({ activity }: { activity: RepositoryActivity }) {
  const latest = activity.latestCommitDate;

  return (
    <Section title="Activity">
      {latest ? (
        <p className="text-sm leading-relaxed text-secondary">
          Latest commit {formatDate(latest)}
          {activity.active
            ? " · the project is actively developed"
            : " · no recent commits"}
        </p>
      ) : (
        <p className="text-sm leading-relaxed text-secondary">
          No recent commit activity available.
        </p>
      )}
      {activity.recentCommits.length > 0 ? (
        <ol className="mt-8 divide-y divide-line border-y border-line">
          {activity.recentCommits.map((commit) => (
            <li key={commit.sha} className="py-4">
              <a
                href={commit.url}
                className="group grid gap-2 min-w-0 sm:grid-cols-[1fr_auto] sm:items-baseline"
              >
                <span className="min-w-0 text-sm text-foreground transition-colors duration-300 group-hover:text-accent break-words">
                  {commitMessage(commit.message)}
                </span>
                <span className="shrink-0 font-mono text-xs tabular-nums text-secondary">
                  {commit.sha.slice(0, 7)} · {commit.author} ·{" "}
                  {formatDate(commit.date)}
                </span>
              </a>
            </li>
          ))}
        </ol>
      ) : null}
    </Section>
  );
}