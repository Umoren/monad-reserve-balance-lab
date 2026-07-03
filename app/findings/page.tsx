import { FindingsCollection } from "@/components/collections/FindingsCollection";
import { PageShell } from "@/components/layout/PageShell";
import { getFindings } from "@/lib/content";

export default function FindingsPage() {
  const findings = getFindings();

  return (
    <PageShell
      eyebrow="Findings"
      summary="What the lab has observed so far, where the evidence comes from, and what each result does not prove."
      title="Findings"
    >
      <FindingsCollection findings={findings} />
    </PageShell>
  );
}
