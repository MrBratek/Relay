import Link from "next/link";

export function Wordmark() {
  return (
    <Link
      href="/"
      className="text-base font-semibold tracking-tight text-foreground transition-opacity duration-300 hover:opacity-75"
    >
      relay
      <span className="text-accent">/</span>
    </Link>
  );
}