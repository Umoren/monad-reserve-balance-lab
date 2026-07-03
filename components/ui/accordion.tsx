import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

export function AccordionItem({
  title,
  children,
  className
}: {
  title: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <details className={cn("group border-b border-border py-3", className)}>
      <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-medium">
        {title}
        <span className="text-muted-foreground transition-transform group-open:rotate-45">+</span>
      </summary>
      <div className="pt-3 text-sm leading-6 text-muted-foreground">{children}</div>
    </details>
  );
}
