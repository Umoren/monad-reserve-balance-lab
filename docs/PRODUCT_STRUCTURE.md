# Product Structure

Monad Reserve Balance Lab is an educational protocol research trail.

The site is not a bookmark dump and not a generic docs site. It should help a
developer catch up on the reserve-balance work by moving from the basic idea to
sources, findings, experiments, open questions, and contribution.

## Core Model

Use this hierarchy:

1. Learning path
2. Modules
3. Resource pages
4. Experiment pages
5. Q&A
6. Contribution pipeline

Resource pages are the atoms. Modules are the story.

## Home Page

The home page should be the "20-minute catch-up" distilled into a guided path.
It should not start by listing every source.

It should answer:

- What problem are we studying?
- Why does Monad have reserve balance?
- Why does EIP-7702 make this more interesting?
- What does MIP-4 expose?
- What have we verified?
- What remains unknown?

## Modules

Modules group the research into a course-like path:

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

Each module page should include:

- what you need to understand first
- resources in this module
- key terms
- findings observed so far
- experiments attached
- open questions
- next module

## Resource Pages

Every resource in `content/source-bank/resources.yaml` should have a generated
static page.

Resource pages should include:

- title
- source type
- original link
- module
- why this matters
- what this resource says
- relevant excerpt or section
- findings it supports
- findings it does not prove
- related experiments
- related open questions
- FAQ

The "findings it does not prove" section is required for evidence hygiene. It
prevents one source from being stretched into a broader protocol conclusion.

## Experiment Pages

Experiment pages are first-class, not just resource details.

Each experiment should include:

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

## Q&A

Resource and experiment pages can include local FAQ entries. A later site-wide
Q&A layer may answer cross-cutting questions, but every answer must cite the
exact resource pages, experiment pages, or findings it uses.

Do not publish uncited answers.

## Presentation Views

Use three views:

- Guided path: for newcomers who need the story.
- Findings: for readers who need the observed results and their evidence.
- Resource library: for readers who already know what they want.

## Pipeline

The source of truth is the YAML registry.

Use this flow for automation:

1. Edit or import `resources.yaml`.
2. Fetch source metadata or linked sections.
3. Draft summary and FAQ content.
4. Validate structured content.
5. Open a pull request.
6. Human review.
7. Static build and publish.

Do not auto-publish generated protocol findings. Generation may draft copy, but a
reviewed Git change is the publication boundary.
