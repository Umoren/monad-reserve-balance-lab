import Link from "next/link";

import { SourceTypeBadge, StatusBadge } from "@/components/research/status";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import type { Resource } from "@/lib/types";

export function ResourceCard({ resource }: { resource: Resource }) {
  return (
    <Card>
      <CardContent className="grid gap-4 p-5">
        <div className="flex flex-wrap gap-2">
          <SourceTypeBadge sourceType={resource.sourceType} />
          <StatusBadge status={resource.status} />
        </div>
        <div>
          <h2 className="text-lg font-semibold tracking-tight">
            <Link href={`/resources/${resource.slug}/`}>{resource.title}</Link>
          </h2>
          <p className="mt-2 text-sm leading-6 text-muted-foreground">{resource.summary}</p>
        </div>
        <Button asChild size="sm" variant="outline">
          <Link href={`/resources/${resource.slug}/`}>Read source</Link>
        </Button>
      </CardContent>
    </Card>
  );
}
