import Link from "next/link";
import { RouteFade } from "@/components/motion/route-fade";
import { SiteHeader } from "@/components/site-header";

export default function RepoNotFound() {
  return (
    <>
      <SiteHeader />
      <main className="mx-auto w-full max-w-[1440px] px-5 py-20 sm:px-6 sm:py-24 md:px-10">
        <RouteFade>
          <p className="text-sm uppercase tracking-widest text-secondary">
            Not found
          </p>
          <h1 className="mt-4 max-w-3xl text-2xl font-semibold leading-tight tracking-tight sm:text-3xl md:text-5xl">
            Repository or issue{" "}
            <em className="font-serif font-normal italic">not found.</em>
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-secondary">
            Relay can only show public GitHub repositories and their issues.
            Check the owner and repository name, or try a different link.
          </p>
          <Link
            href="/"
            className="group mt-10 inline-flex w-fit items-baseline gap-2 text-sm font-medium text-foreground transition-colors duration-300 hover:text-accent"
          >
            Back to home
            <span
              aria-hidden
              className="text-accent transition-transform duration-300 group-hover:translate-x-1"
            >
              →
            </span>
          </Link>
        </RouteFade>
      </main>
    </>
  );
}