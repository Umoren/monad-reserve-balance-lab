import fs from "node:fs";

import { getResources } from "../lib/content";

const resources = getResources();
const rows = [
  "| ID | Title | Type | Status | URL |",
  "| --- | --- | --- | --- | --- |",
  ...resources.map(
    (resource) =>
      `| ${resource.id} | ${resource.title} | ${resource.sourceType} | ${resource.status} | ${resource.url} |`
  )
];

fs.writeFileSync("docs/SOURCE_BANK.md", `# Source Bank\n\n${rows.join("\n")}\n`);
console.log(`Wrote ${resources.length} resources to docs/SOURCE_BANK.md.`);
