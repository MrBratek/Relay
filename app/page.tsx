import type { CSSProperties } from "react";
import Link from "next/link";
import { HeroReveal } from "@/components/motion/hero-reveal";
import { ScrollReveal } from "@/components/motion/scroll-reveal";
import { Typewriter } from "@/components/motion/typewriter";
import { RepoForm } from "@/components/repo-form";
import { SiteHeader } from "@/components/site-header";
import {
  EXAMPLE_REPOSITORIES,
  REFERENCE_REPOSITORIES,
} from "@/constants/example-repos";
import { SITE_DESCRIPTION } from "@/constants/site";

const step = (ms: number): CSSProperties => ({ ["--d" as string]: `${ms}ms` });

export default function HomePage() {
  return (
    <>
      <SiteHeader />
      <main className="mx-auto flex w-full max-w-[1440px] flex-1 flex-col justify-center px-5 sm:px-6 md:px-10">
        <HeroReveal>
          <section className="relative flex flex-col justify-center pb-20 pt-16 sm:pb-24 sm:pt-20 md:pt-28">
            <h1
              className="reveal max-w-4xl text-4xl font-semibold leading-[1.05] tracking-tight sm:text-5xl md:text-7xl"
              style={step(40)}
            >
              Find somewhere{" "}
              <em
                className="hero-phrase font-serif font-normal italic"
                style={step(160)}
              >
                worth contributing to.
              </em>
            </h1>
            <p
              className="reveal mt-8 max-w-xl text-lg leading-relaxed text-secondary"
              style={step(220)}
            >
              {SITE_DESCRIPTION}
            </p>
            <div className="reveal mt-10 max-w-3xl min-w-0 sm:mt-12" style={step(320)}>
              <RepoForm />
            </div>
            <div
              className="reveal mt-12 flex flex-wrap items-baseline gap-x-3 gap-y-3 text-sm text-secondary"
              style={step(440)}
            >
              <span>Try an example</span>
              <ul className="flex flex-wrap items-baseline gap-x-4 gap-y-2 sm:gap-x-6">
                {EXAMPLE_REPOSITORIES.map((example) => (
                  <li key={example.name}>
                    <Link
                      href={`/repo/${example.owner}/${example.repo}`}
                      className="group relative transition-colors duration-300 hover:text-foreground"
                    >
                      {example.name}
                      <span
                        aria-hidden
                        className="absolute -bottom-0.5 left-0 h-px w-full origin-left scale-x-0 bg-current transition-transform duration-300 ease-out group-hover:scale-x-100"
                      />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <Typewriter />
          </section>
        </HeroReveal>
        <ScrollReveal variant="up">
          <aside className="border-t border-line py-8 sm:py-10">
            <div className="flex flex-col gap-4 sm:gap-6 md:flex-row md:items-baseline md:gap-16">
              <h2 className="font-serif text-2xl italic tracking-tight text-foreground">
                Reads
              </h2>
              <div className="flex-1">
                <p className="text-sm leading-relaxed text-secondary">
                  Three repositories Relay keeps on the desk while it learns
                  what good contribution maps look like.
                </p>
                <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2 sm:gap-x-8">
                  {REFERENCE_REPOSITORIES.map((reference) => (
                    <li key={reference.name}>
                      <Link
                        href={`/repo/${reference.owner}/${reference.repo}`}
                        className="group relative text-sm text-secondary transition-colors duration-300 hover:text-foreground"
                      >
                        {reference.name}
                        <span
                          aria-hidden
                          className="absolute -bottom-0.5 left-0 h-px w-full origin-left scale-x-0 bg-current transition-transform duration-300 ease-out group-hover:scale-x-100"
                        />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </aside>
        </ScrollReveal>
      </main>
    </>
  );
}