import type {
  Repository,
  RepositoryActivity,
  RepositoryLanguage,
} from "@/types/repository";
import { Section } from "@/components/section";
import { formatDate, formatNumber } from "@/lib/format";

interface RepoBriefProps {
  repo: Repository;
  activity: RepositoryActivity | null;
  languages: RepositoryLanguage[];
}

function Fact({ label, value }: { label: string; value: string }) {
  return (
    <li className="border-t border-line pt-3 min-w-0">
      <p className="text-xs uppercase tracking-widest text-secondary">
        {label}
      </p>
      <p className="mt-2 min-w-0 text-sm break-words text-foreground">{value}</p>
    </li>
  );
}

export function RepoBrief({ repo, activity, languages }: RepoBriefProps) {
  const writtenIn = languages
    .filter((language) => language.percentage >= 1)
    .map((language) => `${language.name} ${language.percentage}%`)
    .join(" · ");

  return (
    <Section title="Project Brief">
      <p className="max-w-3xl text-lg leading-relaxed text-foreground sm:text-xl md:text-2xl">
        {repo.description ??
          `${repo.owner} maintains ${repo.name} as a public repository.`}
      </p>
      <ul className="mt-10 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
        <Fact
          label="Language"
          value={repo.primaryLanguage ?? "—"}
        />
        <Fact
          label="Community"
          value={`${formatNumber(repo.stars)} stars`}
        />
        <Fact
          label="Pulse"
          value={
            activity
              ? activity.active
                ? "Actively developed"
                : "Quiet recently"
              : "Unknown"
          }
        />
        <Fact
          label="Last commit"
          value={formatDate(activity?.latestCommitDate ?? repo.pushedAt)}
        />
      </ul>
      {writtenIn ? (
        <p className="mt-10 max-w-3xl text-sm leading-relaxed text-secondary break-words">
          Written in {writtenIn}.
        </p>
      ) : null}
    </Section>
  );
}