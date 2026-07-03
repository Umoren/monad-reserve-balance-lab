import { notFound } from "next/navigation";

import { FindingCard } from "@/components/cards/FindingCard";
import { ExperimentCard } from "@/components/cards/ExperimentCard";
import { PageShell } from "@/components/layout/PageShell";
import { FAQAccordion } from "@/components/research/FAQAccordion";
import { MetadataPanel } from "@/components/research/MetadataPanel";
import {
  getSourceTypeLabel,
  getStatusLabel,
  StatusBadge,
  SourceTypeBadge
} from "@/components/research/status";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  getFindingsByIds,
  getExperimentsByIds,
  getResourceBySlug,
  getResources
} from "@/lib/content";

export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return getResources().map((resource) => ({ slug: resource.slug }));
}

export default async function ResourcePage({
  params
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const resource = getResourceBySlug(slug);

  if (!resource) {
    notFound();
  }
  const findings = getFindingsByIds(resource.findingsSupported);
  const experiments = getExperimentsByIds(resource.relatedExperiments);

  return (
    <PageShell
      eyebrow="Source"
      summary={resource.summary}
      title={resource.title}
    >
      <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_320px]">
        <section className="grid gap-7">
          <div className="flex flex-wrap gap-2">
            <SourceTypeBadge sourceType={resource.sourceType} />
            <StatusBadge status={resource.status} />
          </div>
          <section>
            <h2 className="text-2xl font-semibold tracking-tight">Why this matters</h2>
            <p className="mt-3 leading-7 text-muted-foreground">{resource.whyItMatters}</p>
          </section>
          <section>
            <h2 className="text-2xl font-semibold tracking-tight">
              What this source says
            </h2>
            <p className="mt-3 leading-7 text-muted-foreground">{resource.summary}</p>
          </section>
          {resource.referencedSection ? (
            <Card className="border-primary/35 bg-primary/10">
              <CardContent className="p-5">
                <p className="font-mono-ui text-xs font-semibold uppercase text-primary">
                  Referenced section
                </p>
                <p className="mt-2 text-sm leading-6">{resource.referencedSection}</p>
              </CardContent>
            </Card>
          ) : null}
          <section>
            <h2 className="text-2xl font-semibold tracking-tight">
              Findings this supports
            </h2>
            <div className="mt-4 grid gap-4">
              {findings.map((finding) => (
                <FindingCard finding={finding} key={finding.id} />
              ))}
            </div>
          </section>
          <section>
            <h2 className="text-2xl font-semibold tracking-tight">
              What this does not prove
            </h2>
            <ul className="mt-3 grid gap-2 text-sm text-muted-foreground">
              {resource.findingsNotProven.length > 0 ? (
                resource.findingsNotProven.map((finding) => <li key={finding}>{finding}</li>)
              ) : (
                <li>No limits have been added for this source yet.</li>
              )}
            </ul>
          </section>
          <section>
            <h2 className="text-2xl font-semibold tracking-tight">Related tests</h2>
            <div className="mt-4 grid gap-4">
              {experiments.map((experiment) => (
                <ExperimentCard experiment={experiment} key={experiment.id} />
              ))}
            </div>
          </section>
          <FAQAccordion faq={resource.faq} />
        </section>
        <aside className="grid content-start gap-4">
          <MetadataPanel
            rows={[
              { label: "Source type", value: getSourceTypeLabel(resource.sourceType) },
              { label: "Status", value: getStatusLabel(resource.status) },
              { label: "Topics", value: resource.tags.map(readableTag) }
            ]}
          />
          <Button asChild className="w-full">
            <a href={resource.url} rel="noreferrer" target="_blank">
              Original source
            </a>
          </Button>
        </aside>
      </div>
    </PageShell>
  );
}

function readableTag(tag: string) {
  return tag
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}
