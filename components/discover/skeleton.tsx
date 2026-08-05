export function RepoCardSkeleton() {
  return (
    <article className="flex animate-pulse flex-col gap-3 border-t border-line py-6">
      <div className="flex items-baseline gap-3">
        <div className="h-5 w-40 rounded bg-foreground/10" />
        <div className="h-4 w-20 rounded bg-foreground/10" />
      </div>
      <div className="h-4 w-full max-w-lg rounded bg-foreground/10" />
      <div className="mt-1 flex items-center gap-4">
        <div className="h-3 w-16 rounded bg-foreground/10" />
        <div className="h-3 w-14 rounded bg-foreground/10" />
        <div className="h-3 w-20 rounded bg-foreground/10" />
      </div>
      <div className="mt-4 h-4 w-28 rounded bg-foreground/10" />
    </article>
  );
}

export function DiscoverSkeleton() {
  return (
    <div className="mt-10">
      {Array.from({ length: 6 }).map((_, index) => (
        <RepoCardSkeleton key={index} />
      ))}
    </div>
  );
}
