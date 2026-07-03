import { FlaskConical, Lightbulb, Search } from "lucide-react";

import { StatusBadge } from "@/components/research/status";
import { Card, CardContent } from "@/components/ui/card";
import type { OpenQuestion } from "@/lib/types";

export function OpenQuestionCard({
  question,
  compact = false
}: {
  question: OpenQuestion;
  compact?: boolean;
}) {
  if (compact) {
    return (
      <Card>
        <CardContent className="grid gap-4 p-4">
          <StatusBadge status={question.status} />
          <h2 className="text-lg font-semibold leading-7 tracking-tight">
            {question.question}
          </h2>
          <div className="grid gap-3 text-sm">
            <CompactRow icon={<Lightbulb size={16} />} label="Why it matters">
              {question.whyItMatters}
            </CompactRow>
            <CompactRow icon={<Search size={16} />} label="Missing evidence">
              {question.missingEvidence.join(" ")}
            </CompactRow>
            <CompactRow icon={<FlaskConical size={16} />} label="Next test">
              {question.relatedExperiments[0] ?? "Needs a test plan"}
            </CompactRow>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardContent className="grid gap-5 p-5">
        <StatusBadge status={question.status} />
        <h2 className="text-xl font-semibold tracking-tight">{question.question}</h2>
        <div className="grid gap-4 text-sm sm:grid-cols-3">
          <InfoCell icon={<Lightbulb size={18} />} label="Why it matters">
            {question.whyItMatters}
          </InfoCell>
          <InfoCell icon={<Search size={18} />} label="Missing evidence">
            {question.missingEvidence.join(" ")}
          </InfoCell>
          <InfoCell icon={<FlaskConical size={18} />} label="Suggested next test">
            {question.relatedExperiments[0] ?? "Needs a test plan"}
          </InfoCell>
        </div>
      </CardContent>
    </Card>
  );
}

function CompactRow({
  icon,
  label,
  children
}: {
  icon: React.ReactNode;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="grid grid-cols-[18px_minmax(0,1fr)] gap-3">
      <div className="pt-0.5 text-muted-foreground">{icon}</div>
      <div>
        <p className="font-mono-ui text-[11px] font-semibold uppercase text-foreground">
          {label}
        </p>
        <p className="mt-1 leading-6 text-muted-foreground">{children}</p>
      </div>
    </div>
  );
}

function InfoCell({
  icon,
  label,
  children
}: {
  icon: React.ReactNode;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="grid gap-2">
      <div className="text-foreground">{icon}</div>
      <p className="font-mono-ui text-xs font-semibold uppercase">{label}</p>
      <p className="leading-6 text-muted-foreground">{children}</p>
    </div>
  );
}
