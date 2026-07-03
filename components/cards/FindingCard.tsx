import Link from "next/link";

import { StatusBadge } from "@/components/research/status";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import type { Finding } from "@/lib/types";

export function FindingCard({ finding }: { finding: Finding }) {
  return (
    <Card>
      <CardContent className="grid gap-3 p-4">
        <StatusBadge status={finding.status} />
        <h3 className="text-sm font-semibold leading-6">
          <Link href={`/findings/${finding.slug}/`}>{finding.statement}</Link>
        </h3>
        <p className="line-clamp-3 text-sm text-muted-foreground">{finding.summary}</p>
        <Button asChild size="sm" variant="outline">
          <Link href={`/findings/${finding.slug}/`}>Read finding</Link>
        </Button>
      </CardContent>
    </Card>
  );
}
