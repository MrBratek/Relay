import Link from "next/link";
import { RouteFade } from "@/components/motion/route-fade";
import { ScrollReveal } from "@/components/motion/scroll-reveal";
import { SiteHeader } from "@/components/site-header";

export default function DiscoverPage() {
  return (
    <>
      <SiteHeader />
      <main className="mx-auto flex w-full max-w-[1440px] flex-1 flex-col justify-center px-5 py-20 sm:px-6 sm:py-24 md:px-10">
        <RouteFade>
          <ScrollReveal variant="up">
            <p className="text-sm uppercase tracking-widest text-secondary">
              Discover
            </p>
          </ScrollReveal>
          <ScrollReveal variant="up" delay={60}>
            <h1 className="mt-4 max-w-3xl text-3xl font-semibold leading-tight tracking-tight sm:text-4xl md:text-6xl">
              Browsing arrives{" "}
              <em className="font-serif font-normal italic">later.</em>
            </h1>
          </ScrollReveal>
          <ScrollReveal variant="up" delay={120}>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-secondary">
              Relay maps repositories on demand today. Browse by topic or
              technology once the contribution scoring is in.
            </p>
          </ScrollReveal>
          <ScrollReveal variant="up" delay={180}>
            <Link
              href="/"
              className="group mt-10 inline-flex w-fit items-baseline gap-2 text-sm font-medium text-foreground transition-colors duration-300 hover:text-accent"
            >
              Map a repository
              <span
                aria-hidden
                className="text-accent transition-transform duration-300 group-hover:translate-x-1"
              >
                →
              </span>
            </Link>
          </ScrollReveal>
        </RouteFade>
      </main>
    </>
  );
}