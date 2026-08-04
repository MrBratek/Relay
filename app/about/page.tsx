import type { Metadata } from "next";
import { RouteFade } from "@/components/motion/route-fade";
import { ScrollReveal } from "@/components/motion/scroll-reveal";
import { SiteHeader } from "@/components/site-header";
import { SITE_GITHUB_URL, SITE_NAME } from "@/constants/site";

export const metadata: Metadata = {
  title: "About",
};

export default function AboutPage() {
  return (
    <>
      <SiteHeader />
      <main className="mx-auto w-full max-w-[1440px] px-5 py-20 sm:px-6 sm:py-24 md:px-10">
        <RouteFade>
          <ScrollReveal variant="up">
            <p className="text-sm uppercase tracking-widest text-secondary">
              About
            </p>
          </ScrollReveal>
          <ScrollReveal variant="up" delay={60}>
            <h1 className="mt-4 max-w-3xl text-3xl font-semibold leading-tight tracking-tight sm:text-4xl md:text-6xl">
              {SITE_NAME} is a reading tool for{" "}
              <em className="font-serif font-normal italic">
                open-source projects.
              </em>
            </h1>
          </ScrollReveal>
          <ScrollReveal variant="up" delay={120}>
            <div className="mt-12 max-w-2xl space-y-6 text-base leading-relaxed text-secondary">
              <p>
                Every repository contains an unwritten map: which work is
                ready for a newcomer, which files a change would touch, how
                fast the maintainers respond. {SITE_NAME} turns that map into
                something legible.
              </p>
              <p>
                Give it a public repository and it reads the metadata, the
                issue queue, the labels, and the commit history — then lays
                the work out as routes in. There is nothing to install and
                nothing to sign up for.
              </p>
              <p>
                It only reads what GitHub makes public. If a repository or
                issue does not exist, {SITE_NAME} says so plainly.
              </p>
            </div>
          </ScrollReveal>
          <ScrollReveal variant="up" delay={180}>
            <p className="mt-12">
              <a
                href={SITE_GITHUB_URL}
                className="group inline-flex items-baseline gap-2 text-sm font-medium text-foreground transition-colors duration-300 hover:text-accent"
              >
                The {SITE_NAME} source on GitHub
                <span
                  aria-hidden
                  className="text-accent transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                >
                  ↗
                </span>
              </a>
            </p>
          </ScrollReveal>
        </RouteFade>
      </main>
    </>
  );
}