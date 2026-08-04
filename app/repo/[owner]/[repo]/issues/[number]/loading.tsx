export default function IssueLoading() {
  return (
    <>
      <header className="border-b border-line">
        <div className="mx-auto flex w-full max-w-[1440px] items-center justify-between gap-4 px-4 py-4 sm:px-6 sm:py-6 md:px-10">
          <div className="h-5 w-14 bg-foreground/10" />
          <div className="h-4 w-24 bg-foreground/10" />
        </div>
      </header>
      <main className="mx-auto w-full max-w-[1440px] px-5 py-10 sm:px-6 sm:py-12 md:px-10">
        <div className="h-4 w-44 bg-foreground/10" />
        <div className="mt-8 h-10 w-3/4 max-w-2xl bg-foreground/10" />
        <div className="mt-6 h-4 w-48 max-w-full bg-foreground/10 sm:w-72" />
        <div className="mt-10 flex items-baseline gap-3 text-sm text-secondary">
          <span
            aria-hidden
            className="h-1.5 w-1.5 shrink-0 rounded-full"
            style={{ backgroundColor: "var(--accent)" }}
          />
          Reading issue
        </div>
        <div className="mt-10 border-t border-line py-16">
          <div className="h-6 w-32 bg-foreground/10" />
          <div className="mt-8 h-4 w-full max-w-2xl bg-foreground/10" />
          <div className="mt-3 h-4 w-full max-w-xl bg-foreground/10" />
        </div>
      </main>
    </>
  );
}