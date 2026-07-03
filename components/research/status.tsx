import { Badge } from "@/components/ui/badge";
import type {
  FindingStatus,
  EvidenceStatus,
  ExperimentStatus,
  OpenQuestionStatus,
  SourceType
} from "@/lib/types";
import { cn } from "@/lib/utils";

export function StatusBadge({
  status,
  className
}: {
  status: FindingStatus | ExperimentStatus | EvidenceStatus | OpenQuestionStatus;
  className?: string;
}) {
  const variant =
    status === "verified" || status === "resolved"
      ? "success"
      : status === "partial"
        ? "warning"
        : status === "reference"
          ? "muted"
          : "outline";

  return (
    <Badge className={cn("w-fit justify-self-start", className)} variant={variant}>
      {getStatusLabel(status)}
    </Badge>
  );
}

export function SourceTypeBadge({ sourceType }: { sourceType: SourceType }) {
  return (
    <Badge className="w-fit justify-self-start" variant="muted">
      {getSourceTypeLabel(sourceType)}
    </Badge>
  );
}

export function getStatusLabel(
  status: FindingStatus | ExperimentStatus | EvidenceStatus | OpenQuestionStatus
) {
  return statusLabels[status];
}

export function getSourceTypeLabel(sourceType: SourceType) {
  return sourceTypeLabels[sourceType];
}


const statusLabels: Record<
  FindingStatus | ExperimentStatus | EvidenceStatus | OpenQuestionStatus,
  string
> = {
  verified: "Observed",
  partial: "Needs follow-up",
  open: "Open",
  reference: "Source",
  resolved: "Resolved"
};

const sourceTypeLabels: Record<SourceType, string> = {
  "official-doc": "Official docs",
  specification: "Specification",
  "formal-proof": "Formal proof",
  "repo-doc": "Repository notes",
  "source-code": "Source code",
  test: "Test",
  script: "Script",
  "github-issue": "GitHub issue",
  "external-issue": "External issue",
  "chat-context": "Research notes"
};
