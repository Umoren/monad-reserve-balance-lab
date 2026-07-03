import {
  getExperiments,
  getFindings,
  getModules,
  getOpenQuestions,
  getResources
} from "./content";

export type SearchEntryType = "lesson" | "source" | "finding" | "test" | "question";

export interface SearchEntry {
  id: string;
  type: SearchEntryType;
  title: string;
  href: string;
  summary: string;
  body: string;
  tags: string[];
  status?: string;
}

export function getSearchEntries(): SearchEntry[] {
  const modules = getModules().map((entry) => ({
    id: entry.id,
    type: "lesson" as const,
    title: entry.title,
    href: `/modules/${entry.slug}/`,
    summary: entry.summary,
    body: [
      entry.summary,
      ...entry.lesson,
      ...entry.learn,
      ...entry.keyTerms,
      ...entry.termDefinitions.flatMap((term) => [term.term, term.definition])
    ].join(" "),
    tags: ["lesson", "module", ...entry.keyTerms],
    status: `Module ${entry.order}`
  }));

  const resources = getResources().map((entry) => ({
    id: entry.id,
    type: "source" as const,
    title: entry.title,
    href: `/resources/${entry.slug}/`,
    summary: entry.summary,
    body: [
      entry.summary,
      entry.whyItMatters,
      entry.referencedSection ?? "",
      entry.sourceType,
      entry.status,
      ...entry.tags,
      ...entry.findingsNotProven,
      ...entry.faq.flatMap((item) => [item.question, item.answer])
    ].join(" "),
    tags: [entry.sourceType, entry.status, ...entry.tags],
    status: entry.sourceType
  }));

  const findings = getFindings().map((entry) => ({
    id: entry.id,
    type: "finding" as const,
    title: entry.statement,
    href: `/findings/${entry.slug}/`,
    summary: entry.summary,
    body: [
      entry.summary,
      entry.reasoning,
      entry.conclusion,
      entry.status,
      ...entry.limitations,
      ...entry.doesNotProve
    ].join(" "),
    tags: ["finding", entry.status],
    status: entry.status
  }));

  const experiments = getExperiments().map((entry) => ({
    id: entry.id,
    type: "test" as const,
    title: entry.title,
    href: `/experiments/${entry.slug}/`,
    summary: entry.question,
    body: [
      entry.question,
      entry.hypothesis,
      entry.setup,
      entry.expectedResult,
      entry.observedResult,
      entry.reasoning,
      entry.conclusion,
      entry.status,
      ...entry.inputs,
      ...entry.limitations,
      ...entry.transactionHashes.flatMap((item) => [item.label, item.hash])
    ].join(" "),
    tags: ["test", "experiment", entry.status],
    status: entry.status
  }));

  const questions = getOpenQuestions().map((entry) => ({
    id: entry.id,
    type: "question" as const,
    title: entry.question,
    href: `/open-questions/`,
    summary: entry.whyItMatters,
    body: [
      entry.whyItMatters,
      entry.currentStatus,
      entry.status,
      ...entry.missingEvidence
    ].join(" "),
    tags: ["question", "open question", entry.status],
    status: entry.status
  }));

  return [...modules, ...resources, ...findings, ...experiments, ...questions];
}
