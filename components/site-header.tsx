import Link from "next/link";
import type { ReactNode } from "react";
import { Wordmark } from "./wordmark";
import { SITE_GITHUB_URL } from "@/constants/site";

interface NavLinkProps {
  href: string;
  external?: boolean;
  children: ReactNode;
}

function NavLink({ href, external, children }: NavLinkProps) {
  return (
    <Link
      href={href}
      {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
      className="group relative text-sm text-secondary transition-colors duration-300 hover:text-foreground"
    >
      {children}
      {external ? (
        <span
          aria-hidden
          className="ml-0.5 inline-block align-baseline transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
        >
          ↗
        </span>
      ) : null}
      <span
        aria-hidden
        className="absolute -bottom-1 left-0 h-px w-full origin-left scale-x-0 bg-current transition-transform duration-300 ease-out group-hover:scale-x-100"
      />
    </Link>
  );
}

export function SiteHeader() {
  return (
    <header className="border-b border-line">
      <div className="mx-auto flex w-full max-w-[1440px] items-center justify-between gap-4 px-4 py-4 sm:px-6 sm:py-6 md:px-10">
        <Wordmark />
        <nav className="flex shrink-0 items-center gap-4 sm:gap-6 md:gap-8" aria-label="Site">
          <NavLink href="/discover">Discover</NavLink>
          <NavLink href="/about">About</NavLink>
          <NavLink href={SITE_GITHUB_URL} external>
            GitHub
          </NavLink>
        </nav>
      </div>
    </header>
  );
}