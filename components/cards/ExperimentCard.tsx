import Link from "next/link";

import { StatusBadge } from "@/components/research/status";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import type { Experiment } from "@/lib/types";

export function ExperimentCard({ experiment }: { experiment: Experiment }) {
  return (
    <Card>
      <CardContent className="grid gap-3 p-4">
        <StatusBadge status={experiment.status} />
        <h3 className="font-semibold tracking-tight">
          <Link href={`/experiments/${experiment.slug}/`}>{experiment.title}</Link>
        </h3>
        <p className="text-sm leading-6 text-muted-foreground">{experiment.question}</p>
        <Button asChild size="sm" variant="outline">
          <Link href={`/experiments/${experiment.slug}/`}>View test</Link>
        </Button>
      </CardContent>
    </Card>
  );
}
