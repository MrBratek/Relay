import { Markdown } from "@/components/markdown";
import { Section } from "@/components/section";

const README_EXPAND_THRESHOLD = 2200;
const EXCERPT_MAX_CHARS = 420;

function readmeExcerpt(markdown: string): string {
  const firstBlock =
    markdown
      .split(/\n\s*\n/)
      .find((block) => block.trim().length > 0) ?? "";
  return firstBlock
    .replace(/^#{1,6}\s+/gm, "")
    .replace(/[*_`~>]/g, "")
    .trim();
}

interface RepoReadmeProps {
  readme: string;
  owner: string;
  repo: string;
  branch?: string;
}

export function RepoReadme({ readme, owner, repo, branch = "main" }: RepoReadmeProps) {
  const isLong = readme.length > README_EXPAND_THRESHOLD;
  const excerpt = isLong ? readmeExcerpt(readme) : "";

  return (
    <Section
      title="Readme"
      action={
        <a
          href={`https://github.com/${owner}/${repo}#readme`}
          className="group inline-flex items-baseline gap-2 text-foreground transition-colors duration-300 hover:text-accent"
        >
          View on GitHub
          <span
            aria-hidden
            className="text-accent transition-transform duration-300 group-hover:translate-x-1"
          >
            →
          </span>
        </a>
      }
    >
      {isLong && excerpt ? (
        <p className="max-w-3xl text-sm leading-relaxed text-secondary">
          {excerpt.slice(0, EXCERPT_MAX_CHARS)}
          {excerpt.length > EXCERPT_MAX_CHARS ? "…" : ""}
        </p>
      ) : null}
      {isLong ? (
        <details className="mt-5">
          <summary className="group cursor-pointer text-sm text-foreground transition-colors duration-300 select-none hover:text-accent">
            Expand the full README
          </summary>
          <div className="mt-5">
            <Markdown owner={owner} repo={repo} branch={branch}>
              {readme}
            </Markdown>
          </div>
        </details>
      ) : (
        <Markdown owner={owner} repo={repo} branch={branch}>
          {readme}
        </Markdown>
      )}
    </Section>
  );
}