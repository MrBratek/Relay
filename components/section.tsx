import type { ReactNode } from "react";

interface SectionProps {
  title: string;
  action?: ReactNode;
  children?: ReactNode;
}

export function Section({ title, action, children }: SectionProps) {
  return (
    <section className="border-t border-line py-16 md:py-20">
      <div className="grid gap-8 md:grid-cols-12 md:gap-10">
        <div className="md:col-span-4 lg:col-span-3 min-w-0">
          <h2 className="font-serif text-2xl italic uppercase tracking-tight text-foreground md:text-3xl">
            {title}
          </h2>
          {action ? (
            <div className="mt-4 text-sm text-secondary">{action}</div>
          ) : null}
        </div>
        <div className="md:col-span-8 lg:col-span-9 min-w-0">
          {children}
        </div>
      </div>
    </section>
  );
}