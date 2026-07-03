import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

export function PageShell({
  eyebrow,
  title,
  summary,
  children,
  className
}: {
  eyebrow?: string;
  title: string;
  summary?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <main className={cn("flex-1 bg-radial-research", className)}>
      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-4 py-10 sm:px-6 lg:py-12">
        <header className="max-w-3xl">
          {eyebrow ? (
            <p className="font-mono-ui mb-3 text-xs font-medium uppercase tracking-[0.12em] text-primary">
              {eyebrow}
            </p>
          ) : null}
          <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">{title}</h1>
          {summary ? (
            <p className="mt-4 max-w-2xl text-base leading-7 text-muted-foreground">
              {summary}
            </p>
          ) : null}
        </header>
        {children}
      </div>
    </main>
  );
}
