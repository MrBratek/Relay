import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { IssueBody } from "@/components/features/issue/issue-body";
import { IssueHeader } from "@/components/features/issue/issue-header";
import { RouteFade } from "@/components/motion/route-fade";
import { ScrollReveal } from "@/components/motion/scroll-reveal";
import { Section } from "@/components/section";
import { SiteHeader } from "@/components/site-header";
import { fetchRepositoryIssue } from "@/lib/github/api";
import { isGitHubNotFoundError } from "@/lib/github/errors";
import { isValidRepoSlug } from "@/lib/github/parse";

interface IssuePageProps {
  params: Promise<{ owner: string; repo: string; number: string }>;
}

export async function generateMetadata({
  params,
}: IssuePageProps): Promise<Metadata> {
  const { owner, repo, number } = await params;
  return { title: `Issue #${number} · ${owner}/${repo}` };
}

export default async function IssuePage({ params }: IssuePageProps) {
  const { owner, repo, number } = await params;

  if (!isValidRepoSlug(owner, repo) || !/^\d+$/.test(number)) {
    notFound();
  }

  let issue;
  try {
    issue = await fetchRepositoryIssue(owner, repo, Number(number));
  } catch (error) {
    if (isGitHubNotFoundError(error)) notFound();
    throw error;
  }

  if (issue === null) {
    notFound();
  }

  return (
    <>
      <SiteHeader />
      <main className="mx-auto w-full max-w-[1440px] px-5 py-10 sm:px-6 sm:py-12 md:px-10">
        <RouteFade>
          <p className="mb-6 text-sm text-secondary">
            <Link
              href={`/repo/${owner}/${repo}`}
              className="group relative transition-colors duration-300 hover:text-foreground"
            >
              ← Back to {owner}/{repo}
              <span
                aria-hidden
                className="absolute -bottom-0.5 left-0 h-px w-full origin-left scale-x-0 bg-current transition-transform duration-300 ease-out group-hover:scale-x-100"
              />
            </Link>
          </p>
          <ScrollReveal variant="up">
            <IssueHeader owner={owner} repo={repo} issue={issue} />
          </ScrollReveal>
          <ScrollReveal variant="up" delay={60}>
            <IssueBody issue={issue} />
          </ScrollReveal>
          <ScrollReveal variant="up" delay={100}>
            <Section
              title="Relay Analysis"
              action={
                <a
                  href={issue.url}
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
              <p className="max-w-3xl text-lg leading-relaxed text-foreground">
                Relay reads this issue against the repository&apos;s
                contribution signals: the files it is likely to touch, how the
                maintainers triage work this size, and what the first
                contribution would exercise.
              </p>
              <p className="mt-4 max-w-3xl text-sm leading-relaxed text-secondary">
                The full analysis for this issue is still being assembled.
                Until then, the description above and the thread on GitHub are
                the most reliable context.
              </p>
            </Section>
          </ScrollReveal>
        </RouteFade>
      </main>
    </>
  );
}