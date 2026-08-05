import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { MapProvider } from "@/components/features/repo/map-context";
import { RepoActivity } from "@/components/features/repo/repo-activity";
import { RepoBrief } from "@/components/features/repo/repo-brief";
import { RepoHeader } from "@/components/features/repo/repo-header";
import { RepoIssues } from "@/components/features/repo/repo-issues";
import { RepoMap } from "@/components/features/repo/repo-map";
import { RepoPaths } from "@/components/features/repo/repo-paths";
import { RepoReadme } from "@/components/features/repo/repo-readme";
import { RouteFade } from "@/components/motion/route-fade";
import { ScrollReveal } from "@/components/motion/scroll-reveal";
import { SiteHeader } from "@/components/site-header";
import {
  fetchOptional,
  fetchRepository,
  fetchRepositoryActivity,
  fetchRepositoryIssues,
  fetchRepositoryLanguages,
  fetchRepositoryReadme,
} from "@/lib/github/api";
import { isGitHubNotFoundError } from "@/lib/github/errors";
import { isValidRepoSlug } from "@/lib/github/parse";
import { buildRelayMap } from "@/lib/map/relay-map";

interface RepoPageProps {
  params: Promise<{ owner: string; repo: string }>;
}

export async function generateMetadata({
  params,
}: RepoPageProps): Promise<Metadata> {
  const { owner, repo } = await params;
  return { title: `${owner}/${repo}` };
}

export default async function RepoPage({ params }: RepoPageProps) {
  const { owner, repo } = await params;

  if (!isValidRepoSlug(owner, repo)) {
    notFound();
  }

  let repository;
  try {
    repository = await fetchRepository(owner, repo);
  } catch (error) {
    if (isGitHubNotFoundError(error)) notFound();
    throw error;
  }

  const [languages, readme, issues, activity] = await Promise.all([
    fetchOptional(fetchRepositoryLanguages(owner, repo)),
    fetchOptional(fetchRepositoryReadme(owner, repo)),
    fetchOptional(
      repository.hasIssues
        ? fetchRepositoryIssues(owner, repo)
        : Promise.resolve(null),
    ),
    fetchOptional(fetchRepositoryActivity(owner, repo)),
  ]);

  const relayMap = buildRelayMap(issues);

  return (
    <>
      <SiteHeader />
      <main className="mx-auto w-full max-w-[1440px] px-5 py-10 sm:px-6 sm:py-12 md:px-10">
        <RouteFade>
          <RepoHeader repo={repository} />
          <ScrollReveal variant="up" delay={40}>
            <RepoBrief
              repo={repository}
              languages={languages ?? []}
              activity={activity}
            />
          </ScrollReveal>
          <MapProvider map={relayMap}>
            <RepoPaths repo={repository} map={relayMap} />
            <RepoMap repo={repository} map={relayMap} />
            <RepoIssues owner={owner} repo={repo} issues={issues ?? []} />
          </MapProvider>
          {activity ? (
            <ScrollReveal variant="up" delay={40}>
              <RepoActivity activity={activity} />
            </ScrollReveal>
          ) : null}
          {readme ? (
            <ScrollReveal variant="up" delay={40}>
              <RepoReadme
                readme={readme}
                owner={owner}
                repo={repo}
                branch={repository.defaultBranch}
              />
            </ScrollReveal>
          ) : null}
        </RouteFade>
      </main>
    </>
  );
}