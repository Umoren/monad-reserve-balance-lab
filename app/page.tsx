import Link from "next/link";
import { BookOpen, FlaskConical, HelpCircle, Library, Network } from "lucide-react";

import { PageShell } from "@/components/layout/PageShell";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  getFindings,
  getExperiments,
  getModules,
  getOpenQuestions,
  getResources
} from "@/lib/content";

export default function HomePage() {
  const modules = getModules();
  const resources = getResources();
  const findings = getFindings();
  const experiments = getExperiments();
  const openQuestions = getOpenQuestions();
  const firstModule = modules[0];

  return (
    <PageShell
      eyebrow="Educational lab"
      summary="A guided catch-up on reserve balance: the rule, the source evidence, the tests, and the questions that still need answers."
      title="Catch up on Monad Reserve Balance"
    >
      <section className="grid gap-6">
        <Card>
          <CardContent className="grid gap-5 p-6">
            <div className="max-w-3xl">
              <h2 className="text-2xl font-semibold tracking-tight">
                Start with the research question
              </h2>
              <p className="mt-3 text-base leading-7 text-muted-foreground">
                Monad reserve balance is a protocol rule about when accounts keep
                enough MON available while transactions execute. Start with the
                background, then follow the sources, tests, and open questions at a
                comfortable pace.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              {firstModule ? (
                <Button asChild>
                  <Link href={`/modules/${firstModule.slug}/`}>Begin lesson</Link>
                </Button>
              ) : null}
              <Button asChild variant="outline">
                <Link href="/library/">View sources</Link>
              </Button>
            </div>
          </CardContent>
        </Card>

        <div className="grid gap-x-8 gap-y-3 border-y border-border py-5 md:grid-cols-2 xl:grid-cols-3">
          {[
            "What problem are we studying?",
            "Why does Monad have reserve balance?",
            "Why does EIP-7702 make this more interesting?",
            "What does MIP-4 expose?",
            "What have we verified?",
            "What remains unknown?"
          ].map((question) => (
            <div className="border-l-2 border-primary/45 pl-3" key={question}>
              <p className="text-sm font-medium leading-6 text-muted-foreground">
                {question}
              </p>
            </div>
          ))}
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          <StepCard
            description="Follow modules in order so the protocol context comes before the edge cases."
            href={firstModule ? `/modules/${firstModule.slug}/` : "/"}
            icon={<BookOpen size={20} />}
            label="View 1"
            title="Guided path"
          />
          <StepCard
            description="Read what the lab has observed, where the evidence comes from, and what each result does not prove."
            href="/findings/"
            icon={<Network size={20} />}
            label="View 2"
            title="Findings"
          />
          <StepCard
            description="Find official docs, specs, notes, issues, and scripts when you already know what you need."
            href="/library/"
            icon={<Library size={20} />}
            label="View 3"
            title="Resource library"
          />
        </div>

        <section className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_320px]">
          <Card>
            <CardContent className="p-6">
              <h2 className="text-2xl font-semibold tracking-tight">Learning path</h2>
              <div className="mt-4 grid gap-3">
                {modules.map((learningModule) => (
                  <Link
                    className="rounded-lg border border-border bg-muted/20 p-4 transition hover:border-primary/60"
                    href={`/modules/${learningModule.slug}/`}
                    key={learningModule.id}
                  >
                    <div className="flex flex-wrap items-center gap-2">
                      <Badge variant="muted">
                        {learningModule.resources.length > 0
                          ? `${learningModule.resources.length} source${learningModule.resources.length === 1 ? "" : "s"}`
                          : "Coming soon"}
                      </Badge>
                    </div>
                    <h3 className="mt-3 text-lg font-semibold">{learningModule.title}</h3>
                    <p className="mt-2 text-sm leading-6 text-muted-foreground">
                      {learningModule.summary}
                    </p>
                  </Link>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="grid gap-5 p-6">
              <div>
                <h2 className="text-xl font-semibold tracking-tight">What is here now?</h2>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">
                  The first version starts with the learning path and the first
                  reserve-balance source. More readings, tests, and explanations can
                  be added as the research is reviewed.
                </p>
              </div>
              <div className="grid gap-3 text-sm">
                <CountRow href="/library/" label="Sources" value={resources.length} />
                <CountRow href="/findings/" label="Findings" value={findings.length} />
                <CountRow href="/experiments/" label="Tests" value={experiments.length} />
                <CountRow
                  href="/open-questions/"
                  label="Open questions"
                  value={openQuestions.length}
                />
              </div>
              <Link
                className="flex items-center gap-2 rounded-lg border border-border bg-warning/10 p-4 text-sm leading-6 text-warning"
                href="/experiments/"
              >
                <FlaskConical size={18} />
                Review the test trail
              </Link>
              <Link
                className="flex items-center gap-2 rounded-lg border border-border bg-muted/20 p-4 text-sm leading-6 text-muted-foreground transition hover:border-primary/60"
                href="/open-questions/"
              >
                <HelpCircle size={18} />
                See what still needs evidence
              </Link>
            </CardContent>
          </Card>
        </section>
      </section>
    </PageShell>
  );
}

function StepCard({
  icon,
  label,
  title,
  description,
  href
}: {
  icon: React.ReactNode;
  label: string;
  title: string;
  description: string;
  href: string;
}) {
  return (
    <Link
      className="rounded-lg border border-border bg-card p-5 transition hover:border-primary/60"
      href={href}
    >
      <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-md bg-primary/10 text-primary">
        {icon}
      </div>
      <Badge variant="outline">{label}</Badge>
      <h2 className="mt-3 text-xl font-semibold tracking-tight">{title}</h2>
      <p className="mt-2 text-sm leading-6 text-muted-foreground">{description}</p>
    </Link>
  );
}

function CountRow({
  href,
  label,
  value
}: {
  href: string;
  label: string;
  value: number;
}) {
  return (
    <Link
      className="flex items-center justify-between rounded-md border border-border px-3 py-2 transition hover:border-primary/60"
      href={href}
    >
      <span className="text-muted-foreground">{label}</span>
      <span className="font-mono-ui font-semibold">{value}</span>
    </Link>
  );
}
