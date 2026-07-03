import { notFound } from "next/navigation";
import Link from "next/link";

import { FindingCard } from "@/components/cards/FindingCard";
import { ExperimentCard } from "@/components/cards/ExperimentCard";
import { OpenQuestionCard } from "@/components/cards/OpenQuestionCard";
import { PageShell } from "@/components/layout/PageShell";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  getFindingsByIds,
  getExperimentsByIds,
  getModuleBySlug,
  getModules,
  getOpenQuestionsByIds,
  getResourcesByIds
} from "@/lib/content";
import type { Resource } from "@/lib/types";

export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return getModules().map((module) => ({ slug: module.slug }));
}

export default async function ModulePage({
  params
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const learningModule = getModuleBySlug(slug);

  if (!learningModule) {
    notFound();
  }
  const resources = getResourcesByIds(learningModule.resources);
  const findings = getFindingsByIds(learningModule.relatedFindings);
  const experiments = getExperimentsByIds(learningModule.relatedExperiments);
  const openQuestions = getOpenQuestionsByIds(learningModule.openQuestions);
  const modules = getModules();
  const moduleIndex = modules.findIndex((module) => module.id === learningModule.id);
  const previousModule = moduleIndex > 0 ? modules[moduleIndex - 1] : undefined;
  const nextModule =
    moduleIndex >= 0 && moduleIndex < modules.length - 1 ? modules[moduleIndex + 1] : undefined;

  return (
    <PageShell
      eyebrow={`Module ${learningModule.order}`}
      summary={learningModule.summary}
      title={learningModule.title}
    >
      <section className="grid max-w-5xl gap-10">
        <section className="grid gap-4 text-base leading-8 text-muted-foreground">
          {learningModule.lesson.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </section>

        <section className="grid gap-4 border-y border-border py-6">
          <h2 className="text-2xl font-semibold tracking-tight">What you will learn</h2>
          <ul className="grid gap-3 text-sm leading-6 text-muted-foreground md:grid-cols-3">
            {learningModule.learn.map((item) => (
              <li className="border-l-2 border-primary/45 pl-3" key={item}>
                {item}
              </li>
            ))}
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-semibold tracking-tight">Key terms</h2>
          <dl className="mt-4 grid gap-4 md:grid-cols-2">
            {learningModule.termDefinitions.map((item) => (
              <div className="border-l border-border pl-4" key={item.term}>
                <dt className="font-semibold">{item.term}</dt>
                <dd className="mt-1 text-sm leading-6 text-muted-foreground">
                  {item.definition}
                </dd>
              </div>
            ))}
          </dl>
        </section>

        <section>
          <h2 className="text-2xl font-semibold tracking-tight">Read next</h2>
          <SourceReadingList resources={resources} />
        </section>

        {findings.length > 0 || experiments.length > 0 || openQuestions.length > 0 ? (
          <section className="grid gap-6">
            <h2 className="text-2xl font-semibold tracking-tight">
              Evidence connected to this lesson
            </h2>
            {findings.length > 0 ? (
              <div className="grid gap-3">
                <h3 className="text-lg font-semibold">Findings</h3>
                <div className="grid gap-3 md:grid-cols-2">
                  {findings.map((finding) => (
                    <FindingCard finding={finding} key={finding.id} />
                  ))}
                </div>
              </div>
            ) : null}
            {experiments.length > 0 ? (
              <div className="grid gap-3">
                <h3 className="text-lg font-semibold">Tests</h3>
                <div className="grid gap-3 md:grid-cols-2">
                  {experiments.map((experiment) => (
                    <ExperimentCard experiment={experiment} key={experiment.id} />
                  ))}
                </div>
              </div>
            ) : null}
            {openQuestions.length > 0 ? (
              <div className="grid gap-3">
                <h3 className="text-lg font-semibold">Open questions</h3>
                <div className="grid gap-3 md:grid-cols-2">
                  {openQuestions.map((question) => (
                    <OpenQuestionCard compact key={question.id} question={question} />
                  ))}
                </div>
              </div>
            ) : null}
          </section>
        ) : null}

        <div className="grid gap-3 sm:grid-cols-2">
          {previousModule ? (
            <Button asChild variant="outline">
              <Link href={`/modules/${previousModule.slug}/`}>Previous lesson</Link>
            </Button>
          ) : (
            <Button disabled variant="outline">
              First lesson
            </Button>
          )}
          {nextModule ? (
            <Button asChild variant="secondary">
              <Link href={`/modules/${nextModule.slug}/`}>Next lesson</Link>
            </Button>
          ) : (
            <Button disabled variant="secondary">
              Last lesson
            </Button>
          )}
        </div>
      </section>
    </PageShell>
  );
}

function SourceReadingList({ resources }: { resources: Resource[] }) {
  return (
    <ol className="mt-4 grid gap-4">
      {resources.map((resource, index) => (
        <li
          className="grid gap-2 border-l border-border pl-4"
          key={resource.id}
        >
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="muted">{index + 1}</Badge>
            <Link
              className="font-semibold underline-offset-4 hover:underline"
              href={`/resources/${resource.slug}/`}
            >
              {resource.title}
            </Link>
          </div>
          <p className="text-sm leading-6 text-muted-foreground">
            {resource.summary}
          </p>
        </li>
      ))}
    </ol>
  );
}
