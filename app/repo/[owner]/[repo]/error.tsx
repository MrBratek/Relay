"use client";

import { RouteFade } from "@/components/motion/route-fade";
import { SiteHeader } from "@/components/site-header";

interface RepoErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function RepoError({ error, reset }: RepoErrorProps) {
  const isRateLimited = error.name === "GitHubRateLimitError";

  return (
    <>
      <SiteHeader />
      <main className="mx-auto w-full max-w-[1440px] px-5 py-20 sm:px-6 sm:py-24 md:px-10">
        <RouteFade>
          <p className="text-sm uppercase tracking-widest text-secondary">
            Something went wrong
          </p>
          <h1 className="mt-4 max-w-3xl text-2xl font-semibold leading-tight tracking-tight sm:text-3xl md:text-5xl">
            {isRateLimited ? (
              <>GitHub is rate limiting us{" "}
              <em className="font-serif font-normal italic">right now.</em></>
            ) : (
              <>We could not load{" "}
              <em className="font-serif font-normal italic">this page.</em></>
            )}
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-secondary">
            {isRateLimited
              ? "GitHub limits how many requests Relay can make without a token. Wait a few minutes and try again, or configure a GITHUB_TOKEN in the environment to raise the limit."
              : "This is usually a temporary network problem. Wait a moment and try again."}
          </p>
          <button
            type="button"
            onClick={reset}
            className="group mt-10 inline-flex items-baseline gap-2 text-sm font-medium text-foreground transition-colors duration-300 hover:text-accent"
          >
            Try again
            <span
              aria-hidden
              className="text-accent transition-transform duration-300 group-hover:translate-x-1"
            >
              →
            </span>
          </button>
        </RouteFade>
      </main>
    </>
  );
}