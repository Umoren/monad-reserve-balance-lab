import { notFound } from "next/navigation";

import { PageShell } from "@/components/layout/PageShell";
import { ConclusionBlock } from "@/components/research/ConclusionBlock";
import { LimitationBlock } from "@/components/research/LimitationBlock";
import { RelatedResources } from "@/components/research/RelatedResources";
import { ResultTrace } from "@/components/research/ResultTrace";
import { StatusBadge } from "@/components/research/status";
import { TransactionHashCard } from "@/components/research/TransactionHashCard";
import { Card, CardContent } from "@/components/ui/card";
import {
  getExperimentBySlug,
  getExperiments,
  getResourcesByIds
} from "@/lib/content";

export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return getExperiments().map((experiment) => ({ slug: experiment.slug }));
}

export default async function ExperimentPage({
  params
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const experiment = getExperimentBySlug(slug);

  if (!experiment) {
    notFound();
  }
  const resources = getResourcesByIds(experiment.relatedResources);

  return (
    <PageShell eyebrow="Test" summary={experiment.question} title={experiment.title}>
      <Card>
        <CardContent className="grid gap-4 p-5">
          <div className="flex justify-end">
            <StatusBadge status={experiment.status} />
          </div>
          <ExperimentField label="Question">{experiment.question}</ExperimentField>
          <ExperimentField label="Hypothesis">{experiment.hypothesis}</ExperimentField>
          <div className="grid gap-4 md:grid-cols-2">
            <ExperimentField label="Setup">{experiment.setup}</ExperimentField>
            <ExperimentField label="Observed result">
              {experiment.observedResult}
            </ExperimentField>
          </div>
        </CardContent>
      </Card>
      <div className="grid gap-5 lg:grid-cols-2">
        <ResultTrace
          expected={experiment.expectedResult}
          inputs={experiment.inputs}
          observed={experiment.observedResult}
        />
        <Card>
          <CardContent className="p-5">
            <h2 className="font-semibold">How to read the result</h2>
            <p className="mt-3 text-sm leading-6 text-muted-foreground">
              {experiment.reasoning}
            </p>
          </CardContent>
        </Card>
      </div>
      <div className="grid gap-5 lg:grid-cols-2">
        <ConclusionBlock>{experiment.conclusion}</ConclusionBlock>
        <LimitationBlock limitations={experiment.limitations} />
      </div>
      <section>
        <h2 className="text-2xl font-semibold tracking-tight">
          Associated transaction hashes
        </h2>
        <div className="mt-4 grid gap-3">
          {experiment.transactionHashes.length > 0 ? (
            experiment.transactionHashes.map((tx) => (
              <TransactionHashCard key={tx.hash} tx={tx} />
            ))
          ) : (
            <p className="text-sm text-muted-foreground">
              Transaction hashes have not been added yet.
            </p>
          )}
        </div>
      </section>
      <RelatedResources resources={resources} />
    </PageShell>
  );
}

function ExperimentField({
  label,
  children
}: {
  label: string;
  children: string;
}) {
  return (
    <div className="rounded-md border border-border bg-muted/35 p-4">
      <p className="font-mono-ui text-xs font-semibold uppercase text-primary">{label}</p>
      <p className="mt-2 text-sm leading-6 text-muted-foreground">{children}</p>
    </div>
  );
}
