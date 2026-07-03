export type EvidenceStatus = "verified" | "partial" | "open" | "reference";
export type FindingStatus = "verified" | "partial" | "open";
export type ExperimentStatus = "verified" | "partial" | "open";
export type OpenQuestionStatus = "open" | "partial" | "resolved";

export type SourceType =
  | "official-doc"
  | "specification"
  | "formal-proof"
  | "repo-doc"
  | "source-code"
  | "test"
  | "script"
  | "github-issue"
  | "external-issue"
  | "chat-context";

export interface Resource {
  id: string;
  slug: string;
  title: string;
  sourceType: SourceType;
  module: string;
  status: EvidenceStatus;
  url: string;
  referencedSection?: string;
  summary: string;
  whyItMatters: string;
  findingsSupported: string[];
  findingsNotProven: string[];
  relatedExperiments: string[];
  relatedOpenQuestions: string[];
  tags: string[];
  faq: Array<{ question: string; answer: string }>;
}

export interface Module {
  id: string;
  slug: string;
  title: string;
  summary: string;
  order: number;
  lesson: string[];
  learn: string[];
  termDefinitions: Array<{ term: string; definition: string }>;
  resources: string[];
  keyTerms: string[];
  relatedFindings: string[];
  relatedExperiments: string[];
  openQuestions: string[];
}

export interface Finding {
  id: string;
  slug: string;
  statement: string;
  status: FindingStatus;
  summary: string;
  evidenceSources: string[];
  supportingExperiments: string[];
  reasoning: string;
  conclusion: string;
  limitations: string[];
  doesNotProve: string[];
  relatedOpenQuestions: string[];
}

export interface Experiment {
  id: string;
  slug: string;
  title: string;
  status: ExperimentStatus;
  question: string;
  hypothesis: string;
  setup: string;
  inputs: string[];
  expectedResult: string;
  observedResult: string;
  evidence: string[];
  reasoning: string;
  conclusion: string;
  limitations: string[];
  transactionHashes: Array<{ label: string; hash: string }>;
  script?: string;
  relatedResources: string[];
  nextExperiment?: string;
}

export interface OpenQuestion {
  id: string;
  slug: string;
  question: string;
  status: OpenQuestionStatus;
  whyItMatters: string;
  currentStatus: string;
  missingEvidence: string[];
  relatedResources: string[];
  relatedExperiments: string[];
}
