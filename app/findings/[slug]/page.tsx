import { notFound } from "next/navigation";

import { ExperimentCard } from "@/components/cards/ExperimentCard";
import { ResourceCard } from "@/components/cards/ResourceCard";
import { PageShell } from "@/components/layout/PageShell";
import { CERCBlock } from "@/components/research/CERCBlock";
import { ConclusionBlock } from "@/components/research/ConclusionBlock";
import { LimitationBlock } from "@/components/research/LimitationBlock";
import { StatusBadge } from "@/components/research/status";
import { Card, CardContent } from "@/components/ui/card";
import {
  getFindingBySlug,
  getFindings,
  getExperimentsByIds,
  getResourcesByIds
} from "@/lib/content";

export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return getFindings().map((finding) => ({ slug: finding.slug }));
}

export default async function FindingPage({
  params
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const finding = getFindingBySlug(slug);

  if (!finding) {
    notFound();
  }
  const resources = getResourcesByIds(finding.evidenceSources);
  const experiments = getExperimentsByIds(finding.supportingExperiments);

  return (
    <PageShell eyebrow="Finding" summary={finding.summary} title={finding.statement}>
      <div className="mb-2 flex items-center gap-3">
        <span className="text-sm text-muted-foreground">Evidence status</span>
        <StatusBadge status={finding.status} />
      </div>
      <div className="grid gap-6 xl:grid-cols-[minmax(0,0.9fr)_minmax(320px,1fr)_minmax(280px,0.8fr)]">
        <section className="grid content-start gap-4">
          <h2 className="text-2xl font-semibold tracking-tight">
            Supporting sources and tests
          </h2>
          {resources.map((resource) => (
            <ResourceCard key={resource.id} resource={resource} />
          ))}
          {experiments.map((experiment) => (
            <ExperimentCard experiment={experiment} key={experiment.id} />
          ))}
        </section>
        <section className="grid content-start gap-4">
          <h2 className="text-2xl font-semibold tracking-tight">Why it follows</h2>
          <CERCBlock
            finding={finding.statement}
            conclusion={finding.conclusion}
            evidence={resources.map((resource) => resource.title).join(", ")}
            reasoning={finding.reasoning}
          />
        </section>
        <section className="grid content-start gap-4">
          <ConclusionBlock>{finding.conclusion}</ConclusionBlock>
          <LimitationBlock limitations={finding.limitations} />
          <Card>
            <CardContent className="p-5">
              <h2 className="font-semibold">What this finding does not prove</h2>
              <ul className="mt-3 grid gap-2 text-sm leading-6 text-muted-foreground">
                {finding.doesNotProve.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </section>
      </div>
    </PageShell>
  );
}
