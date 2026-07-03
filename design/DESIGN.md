# Design Handoff

This project uses Stitch as a visual exploration tool and this repository as the
source of truth.

## Workflow

Use this sequence:

1. Explore visual direction in Stitch.
2. Export screenshots and useful HTML into `design/stitch/`.
3. Implement clean Next.js components from the exported references.
4. Keep page content in structured YAML.
5. Validate, review, and statically build the site.

Do not make Stitch the architecture source of truth. Stitch can suggest layout,
spacing, composition, and component mood. The app owns routing, content shape,
accessibility, static generation, and validation.

## Product Intent

Monad Reserve Balance Lab is an educational protocol research trail. It should
help a developer catch up on:

- what Monad reserve balance is
- why the rule exists
- why EIP-7702 delegated EOAs make the behavior worth studying
- what MIP-4 exposes
- what official sources say
- what claims are currently supported
- what experiments have been run
- what remains open

The site should feel simple, educational, and calm. It should not feel like a
SaaS dashboard, crypto marketing page, AI infrastructure product, or Docusaurus
clone.

The core structure is learning path -> modules -> resource pages ->
experiments -> Q&A -> contribution pipeline. Resource pages are the atoms.
Modules are the story.

## Visual Direction

Use the Stitch files in `design/stitch/` as visual references only.

Keep:

- simple educational page structure
- readable cards
- clear source and evidence sections
- calm technical typography
- light/dark theme support
- visible limitations and open questions

Avoid:

- fake Stitch sample content
- fake protocol facts
- dashboard metrics that do not teach the user
- arbitrary progress bars
- dense evidence-graph language on first load
- copying Stitch HTML directly into app components

## Page Templates

The core templates are:

- Home / Start page
- Module lesson page
- Source/resource detail page
- Experiment detail page
- Claim detail page
- Open questions page
- Source library page

Each page must be generated from structured content, not page-specific hardcoded
copy.

## Component Inventory

Expected reusable components:

- navigation and footer
- page shell
- cards for modules, resources, claims, experiments, and open questions
- status badges
- source type and status badges
- metadata panel
- FAQ accordion
- search and filter controls
- conclusion and limitation blocks
- transaction hash block

Use shadcn-style local components for UI primitives.

## Content Boundary

All real educational content belongs in:

- `content/modules/modules.yaml`
- `content/source-bank/resources.yaml`
- `content/claims/claims.yaml`
- `content/experiments/experiments.yaml`
- `content/open-questions/open-questions.yaml`

Stitch screenshots must not define claims, facts, source summaries, experiment
outcomes, or conclusions.

## Automation Boundary

If source extraction is added later, it should be offline:

1. fetch source text or metadata
2. draft structured YAML
3. validate content
4. human review
5. static build

Do not call OpenAI, Stitch, or any external service during page rendering.
