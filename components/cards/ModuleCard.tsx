import Link from "next/link";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import type { Module } from "@/lib/types";

export function ModuleCard({
  learningModule,
  index
}: {
  learningModule: Module;
  index: number;
}) {
  return (
    <Card className="relative overflow-hidden border-primary/20 bg-card/88">
      <CardContent className="grid gap-4 p-5">
        <div className="flex items-start justify-between gap-4">
          <div className="grid gap-2">
            <h2 className="text-xl font-semibold tracking-tight">
              <Link href={`/modules/${learningModule.slug}/`}>{learningModule.title}</Link>
            </h2>
          </div>
          <Badge variant="muted">Module {index + 1}</Badge>
        </div>
        <p className="text-sm leading-6 text-muted-foreground">{learningModule.summary}</p>
        <div className="grid gap-2 rounded-md border border-border bg-muted/30 p-3 text-sm text-muted-foreground sm:grid-cols-3">
          <span>{countLabel(learningModule.resources.length, "source")}</span>
          <span>{countLabel(learningModule.relatedFindings.length, "finding")}</span>
          <span>{countLabel(learningModule.relatedExperiments.length, "test")}</span>
        </div>
        <Button asChild size="sm" variant="outline">
          <Link href={`/modules/${learningModule.slug}/`}>Open module</Link>
        </Button>
      </CardContent>
    </Card>
  );
}

function countLabel(count: number, label: string) {
  if (count === 0) {
    return "Coming soon";
  }

  return `${count} ${label}${count === 1 ? "" : "s"}`;
}
