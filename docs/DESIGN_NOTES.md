# Design Notes

The visual system is intentionally not implemented in the first scaffold.

## Stitch Source

Use the organized in-repo Stitch export as visual reference:

`design/stitch/`

Available references include:

- `finding_detail_dark_mode/screen.png`
- `documentation_dark_mode/code.html`
- `documentation_light_mode/code.html`
- `experiment_detail_light_mode/screen.png`
- `home_learning_path_dark_mode/screen.png`
- `home_learning_path_light_mode/screen.png`
- `module_overview_light_mode/screen.png`
- `open_questions_board_light_mode/screen.png`
- `product_landing_dark_mode/code.html`
- `product_landing_light_mode/code.html`
- `resource_detail_dark_mode/screen.png`
- `resource_library_dark_mode/screen.png`
- `obsidian_precision/DESIGN.md`
- `scholarly_modernist/DESIGN.md`

## Direction

- Use the Scholarly Modernist and Obsidian Precision references for theme mood,
  contrast, spacing, and typography.
- Keep the first experience simple: teach the reserve balance idea, then point
  readers to sources, findings, experiments, and open questions.
- Favor readable lesson pages and clear source cards over dashboard panels,
  abstract evidence maps, or product-marketing sections.
- It should not feel like Docusaurus, a generic docs site, a SaaS landing page,
  an AI infrastructure product, or a crypto marketing page.

## Implementation Rule

Stitch screenshots are visual references only. Do not copy fake sample content
or invent protocol facts. Use layouts, spacing, cards, theme direction, and
component patterns, but all real page content must come from structured YAML.

See `design/DESIGN.md` before implementing templates.
