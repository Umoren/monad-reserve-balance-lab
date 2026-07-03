import { ExperimentsCollection } from "@/components/collections/ExperimentsCollection";
import { PageShell } from "@/components/layout/PageShell";
import { getExperiments } from "@/lib/content";

export default function ExperimentsPage() {
  const experiments = getExperiments();

  return (
    <PageShell
      eyebrow="Tests"
      summary="Follow the questions, expected behavior, observed behavior, limits, and transaction evidence."
      title="Reserve balance tests"
    >
      <ExperimentsCollection experiments={experiments} />
    </PageShell>
  );
}
