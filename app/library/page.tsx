import { Suspense } from "react";

import { ResourceLibrary } from "@/components/collections/ResourceLibrary";
import { PageShell } from "@/components/layout/PageShell";
import { EmptyState } from "@/components/ui/empty-state";
import { getResources } from "@/lib/content";

export default function LibraryPage() {
  const resources = getResources();

  return (
    <PageShell
      eyebrow="Sources"
      summary={`${resources.length} source${resources.length === 1 ? "" : "s"} for learning what is documented, tested, and still uncertain.`}
      title="Resource library"
    >
      <Suspense fallback={<EmptyState message="Loading resource filters." />}>
        <ResourceLibrary resources={resources} />
      </Suspense>
    </PageShell>
  );
}
