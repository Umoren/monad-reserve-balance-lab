# Monad Reserve Balance Lab

Educational protocol research website for catching up on Monad reserve balance
research.

This repository is a static-first Next.js App Router project. Structured YAML
content is the source of truth for the learning path, source-bank resources,
claims, experiments, open questions, and reviewed Q&A.

The product shape is:

1. Learning path
2. Modules
3. Resource pages
4. Experiment pages
5. Q&A
6. Contribution pipeline

Resource pages are the atoms. Modules are the story. Experiments are first-class
research objects. Generated drafts must be reviewed before publication.

## Local Development

```bash
npm install
npm run dev
```

## Checks

```bash
npm run content:validate
npm run typecheck
npm run lint
npm run build
```

## Design Source

Stitch exports are visual references only. The implementation should remain a
simple educational research site, not a dashboard or docs clone. See
`docs/DESIGN_NOTES.md` and `design/DESIGN.md`.

## Product Structure

See `docs/PRODUCT_STRUCTURE.md` for the canonical structure:

- the home page should answer the core reserve-balance questions first
- modules should group resources into a guided course
- every source-bank resource should get a static detail page
- every experiment should preserve question, hypothesis, evidence, reasoning,
  conclusion, limitations, and next experiment
- Q&A must cite the exact resource pages it relies on
- extraction and summary generation must happen offline with human review

## Project Shape

- `app/` contains Next.js App Router routes.
- `content/` contains editable YAML content and schema notes.
- `lib/` contains typed content-loading utilities.
- `scripts/` contains validation and documentation helpers.
- `docs/` contains maintainer-facing project notes.

## License

MIT
