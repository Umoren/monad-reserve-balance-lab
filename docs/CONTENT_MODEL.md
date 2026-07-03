# Content Model

Structured YAML content is the source of truth for the site.

The product model is:

Learning path -> modules -> resource pages -> experiments -> Q&A ->
contribution pipeline.

Resource pages are the atoms. Modules are the story.

## Source Bank

`content/source-bank/resources.yaml` is the canonical resource registry. Other
content files should reference resources by `id`.

Every resource should become a static page. Resource entries include:

- `id`, `slug`, `title`
- `sourceType`
- `module`, `status`
- `url`, optional `referencedSection`
- `summary`, `whyItMatters`
- `findingsSupported`
- `findingsNotProven`
- `relatedExperiments`
- `relatedOpenQuestions`
- `tags`
- `faq`

`findingsNotProven` is required for evidence hygiene. A source can support a
specific finding without proving every nearby protocol behavior.

## Modules

Modules live in `content/modules/modules.yaml`. They group source-bank resources
into a guided learning path.

Each module is a short lesson. It should include:

- `summary` for the page introduction
- `lesson` paragraphs that teach the idea
- `learn` bullets that preview what the reader should understand
- `termDefinitions` with plain-language definitions
- related `resources`, findings, tests, and open questions

The intended module sequence is:

1. Monad async execution
2. Reserve balance
3. EIP-7702 delegated EOAs
4. MIP-4 introspection
5. Lab setup and probes
6. Boundary experiments
7. Below-reserve initial state
8. Sender vs sponsor
9. Foundry vs Testnet divergence
10. ERC-4337 and wallet relevance
11. Formal specs and proofs
12. Open questions

Each module should hide empty evidence sections. If there are no findings,
tests, or open questions connected to the lesson, the reader should simply move
through the lesson and continue to the next module.

## Findings

Findings live in `content/findings/findings.yaml`.

A finding should preserve:

- statement
- status
- evidence sources
- supporting experiments
- reasoning
- conclusion
- limitations
- what it does not prove
- related open questions

Do not mark a finding as observed unless source and experiment evidence supports
the change. Use `partial` only when the reader should treat the item as needing
follow-up.

## Experiments

Experiments live in `content/experiments/experiments.yaml`.

An experiment should preserve:

- question
- hypothesis
- setup
- inputs
- expected result
- observed result
- transaction hashes
- script
- evidence
- reasoning
- conclusion
- limitations
- next experiment

Experiment pages are first-class pages, not just source-bank entries.

## Open Questions

Open questions live in `content/open-questions/open-questions.yaml`.

They should make missing evidence visible and link to the resources or
experiments that explain why the question remains unresolved.

## Q&A

Resource-level FAQ entries live on resource records. Site-wide Q&A can be added
later, but every answer must cite exact resources, experiments, or findings.

## Pipeline

Automation may draft metadata, summaries, and FAQ entries, but generated
protocol findings must not be auto-published.

Use this flow:

1. Update YAML.
2. Fetch source metadata or linked sections offline.
3. Draft summary and FAQ.
4. Validate content.
5. Open a pull request.
6. Human review.
7. Static build.

Run `npm run content:validate` after editing content.
