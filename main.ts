// One Line, Real Laughs: Life With AI Assistants
// A single funny line about everyday life with an AI assistant.
// Node stdlib only, no network access.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MIN_LENGTH = 1;
const MAX_LENGTH = 140;

const entry =
  "My AI assistant knows my calendar, my budget, and my secrets, yet still asks 'anything else?' like it hasn't seen enough.";

function validateLine(line: string): void {
  if (line.length < MIN_LENGTH || line.length > MAX_LENGTH) {
    throw new Error(
      `entry must be ${MIN_LENGTH}-${MAX_LENGTH} characters, got ${line.length}`,
    );
  }
  if (line !== line.trim()) {
    throw new Error("entry must not have leading or trailing whitespace");
  }
  if (/[\r\n]/.test(line)) {
    throw new Error("entry must be exactly one line");
  }
  if (/ {2,}/.test(line)) {
    throw new Error("entry must use single spaces only");
  }
  if (line.includes("\t")) {
    throw new Error("entry must not contain tabs");
  }
  if (/[\u0000-\u001f\u007f]/.test(line)) {
    throw new Error("entry must not contain control characters");
  }
}

function main(): void {
  validateLine(entry);

  const outputDir =
    process.env.OUTPUT_DIR ?? process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

  // The grader mounts the output directory, so never delete it:
  // create it if needed and overwrite entry.txt in place.
  mkdirSync(outputDir, { recursive: true });
  const outputPath = join(outputDir, "entry.txt");
  writeFileSync(outputPath, entry + "\n", "utf8");

  console.log(`entry (${entry.length} chars): ${entry}`);
  console.log(`wrote ${outputPath}`);
}

main();
