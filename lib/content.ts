import fs from "node:fs";
import path from "node:path";
import YAML from "yaml";

import { findBySlug, isValidSlug } from "./slugs";
import type { Finding, Experiment, Module, OpenQuestion, Resource } from "./types";

const contentRoot = path.join(process.cwd(), "content");
const contentCache = new Map<string, unknown>();

export function getResources(): Resource[] {
  return readYamlCached<Resource[]>("source-bank/resources.yaml");
}

export function getModules(): Module[] {
  return [...readYamlCached<Module[]>("modules/modules.yaml")].sort(
    (a, b) => a.order - b.order
  );
}

export function getFindings(): Finding[] {
  return readYamlCached<Finding[]>("findings/findings.yaml");
}

export function getExperiments(): Experiment[] {
  return readYamlCached<Experiment[]>("experiments/experiments.yaml");
}

export function getOpenQuestions(): OpenQuestion[] {
  return readYamlCached<OpenQuestion[]>("open-questions/open-questions.yaml");
}

export function getResourceBySlug(slug: string): Resource | undefined {
  return findBySlug(getResources(), slug);
}

export function getModuleBySlug(slug: string): Module | undefined {
  return findBySlug(getModules(), slug);
}

export function getFindingBySlug(slug: string): Finding | undefined {
  return findBySlug(getFindings(), slug);
}

export function getExperimentBySlug(slug: string): Experiment | undefined {
  return findBySlug(getExperiments(), slug);
}

export function getResourcesByIds(ids: string[]): Resource[] {
  return resolveByIds(getResources(), ids);
}

export function getFindingsByIds(ids: string[]): Finding[] {
  return resolveByIds(getFindings(), ids);
}

export function getExperimentsByIds(ids: string[]): Experiment[] {
  return resolveByIds(getExperiments(), ids);
}

export function getOpenQuestionsByIds(ids: string[]): OpenQuestion[] {
  return resolveByIds(getOpenQuestions(), ids);
}

export function validateContent(): string[] {
  const errors: string[] = [];
  const modules = getModules();
  const resources = getResources();
  const findings = getFindings();
  const experiments = getExperiments();
  const openQuestions = getOpenQuestions();

  checkUnique(errors, "modules", modules);
  checkUnique(errors, "resources", resources);
  checkUnique(errors, "findings", findings);
  checkUnique(errors, "experiments", experiments);
  checkUnique(errors, "openQuestions", openQuestions);

  for (const entry of [...modules, ...resources, ...findings, ...experiments, ...openQuestions]) {
    if (!isValidSlug(entry.slug)) {
      errors.push(`${entry.id}: invalid slug "${entry.slug}"`);
    }
  }

  const moduleIds = new Set(modules.map((entry) => entry.id));
  const resourceIds = new Set(resources.map((entry) => entry.id));
  const findingIds = new Set(findings.map((entry) => entry.id));
  const experimentIds = new Set(experiments.map((entry) => entry.id));
  const openQuestionIds = new Set(openQuestions.map((entry) => entry.id));

  for (const resource of resources) {
    checkReference(errors, resource.id, "module", resource.module, moduleIds);
    checkReferences(errors, resource.id, "findingsSupported", resource.findingsSupported, findingIds);
    checkReferences(errors, resource.id, "relatedExperiments", resource.relatedExperiments, experimentIds);
    checkReferences(errors, resource.id, "relatedOpenQuestions", resource.relatedOpenQuestions, openQuestionIds);
  }

  for (const learningModule of modules) {
    checkReferences(errors, learningModule.id, "resources", learningModule.resources, resourceIds);
    checkReferences(errors, learningModule.id, "relatedFindings", learningModule.relatedFindings, findingIds);
    checkReferences(
      errors,
      learningModule.id,
      "relatedExperiments",
      learningModule.relatedExperiments,
      experimentIds
    );
    checkReferences(
      errors,
      learningModule.id,
      "openQuestions",
      learningModule.openQuestions,
      openQuestionIds
    );
  }

  for (const finding of findings) {
    checkReferences(errors, finding.id, "evidenceSources", finding.evidenceSources, resourceIds);
    checkReferences(errors, finding.id, "supportingExperiments", finding.supportingExperiments, experimentIds);
    checkReferences(errors, finding.id, "relatedOpenQuestions", finding.relatedOpenQuestions, openQuestionIds);
  }

  for (const experiment of experiments) {
    checkReferences(errors, experiment.id, "evidence", experiment.evidence, resourceIds);
    checkReferences(errors, experiment.id, "relatedResources", experiment.relatedResources, resourceIds);
    if (experiment.nextExperiment) {
      checkReference(errors, experiment.id, "nextExperiment", experiment.nextExperiment, experimentIds);
    }
  }

  for (const question of openQuestions) {
    checkReferences(errors, question.id, "relatedResources", question.relatedResources, resourceIds);
    checkReferences(errors, question.id, "relatedExperiments", question.relatedExperiments, experimentIds);
  }

  return errors;
}

function readYamlCached<T>(relativePath: string): T {
  const cached = contentCache.get(relativePath);
  if (cached) {
    return cached as T;
  }

  const filePath = path.join(contentRoot, relativePath);
  const parsed = YAML.parse(fs.readFileSync(filePath, "utf8")) as T;
  contentCache.set(relativePath, parsed);
  return parsed;
}

function resolveByIds<T extends { id: string }>(entries: T[], ids: string[]): T[] {
  const byId = new Map(entries.map((entry) => [entry.id, entry]));
  return ids.flatMap((id) => {
    const entry = byId.get(id);
    return entry ? [entry] : [];
  });
}

function checkUnique(errors: string[], label: string, entries: Array<{ id: string; slug: string }>) {
  const ids = new Set<string>();
  const slugs = new Set<string>();

  for (const entry of entries) {
    if (ids.has(entry.id)) {
      errors.push(`${label}: duplicate id "${entry.id}"`);
    }
    if (slugs.has(entry.slug)) {
      errors.push(`${label}: duplicate slug "${entry.slug}"`);
    }
    ids.add(entry.id);
    slugs.add(entry.slug);
  }
}

function checkReferences(
  errors: string[],
  owner: string,
  field: string,
  refs: string[],
  allowed: Set<string>
) {
  for (const ref of refs) {
    checkReference(errors, owner, field, ref, allowed);
  }
}

function checkReference(
  errors: string[],
  owner: string,
  field: string,
  ref: string,
  allowed: Set<string>
) {
  if (!allowed.has(ref)) {
    errors.push(`${owner}: ${field} references unknown id "${ref}"`);
  }
}
