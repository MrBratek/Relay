export function RepoCardSkeleton() {
  return (
    <article className="flex min-w-0 flex-col border-t border-line py-6 motion-safe:animate-pulse">
      <div className="flex min-w-0 flex-col gap-2">
        <div className="flex h-7 items-center gap-2">
          <div className="h-5 w-40 rounded bg-foreground/10" />
          <div className="h-4 w-20 rounded bg-foreground/10" />
        </div>

        <div className="flex flex-col">
          <div className="flex h-[23px] items-center">
            <div className="h-3.5 w-full rounded bg-foreground/10" />
          </div>
          <div className="flex h-[23px] items-center">
            <div className="h-3.5 w-2/3 rounded bg-foreground/10" />
          </div>
        </div>

        <div className="mt-1 flex h-5 items-center gap-x-4">
          <div className="h-3 w-16 rounded bg-foreground/10" />
          <div className="h-3 w-14 rounded bg-foreground/10" />
          <div className="h-3 w-20 rounded bg-foreground/10" />
          <div className="flex gap-1.5">
            <div className="h-5 w-14 rounded-full bg-foreground/10" />
            <div className="h-5 w-12 rounded-full bg-foreground/10" />
          </div>
        </div>
      </div>

      <div className="mt-4 flex h-5 items-center">
        <div className="h-4 w-28 rounded bg-foreground/10" />
      </div>
    </article>
  );
}

export function DiscoverSkeleton() {
  return (
    <div role="status" aria-busy="true">
      <span className="sr-only">Loading repositories…</span>
      <div
        aria-hidden="true"
        className="mb-4 h-4 w-44 rounded bg-foreground/10 motion-safe:animate-pulse"
      />
      <div
        aria-hidden="true"
        className="grid grid-cols-1 lg:grid-cols-2 lg:gap-x-10"
      >
        {Array.from({ length: 8 }).map((_, index) => (
          <RepoCardSkeleton key={index} />
        ))}
      </div>
    </div>
  );
}