# Contributing

## Setup

```bash
npm install
npm run dev
```

Before opening a pull request, run:

```bash
npm run content:validate
npm run typecheck
npm run lint
npm run format:check
```

## Content Guidelines

- Add reusable sources to `content/source-bank/resources.yaml`.
- Reference source-bank IDs from modules, claims, experiments, and open
  questions.
- Keep official documentation claims separate from local experiment results.
- Use `verified`, `partial`, and `open` conservatively.
- Never commit private keys, seed phrases, RPC credentials, or private logs.

## Design Guidelines

Do not invent the visual system from scratch. Use the Stitch exports documented
in `docs/DESIGN_NOTES.md` as the source of truth.
