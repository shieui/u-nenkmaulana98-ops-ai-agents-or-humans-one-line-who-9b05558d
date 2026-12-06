// Entry for: AI Agents or Humans: One Line — Who Earns More by 2027?
// Writes exactly one line (1-280 UTF-8 characters) to /output/entry.txt
// (or $MAKEFUN_OUTPUT_DIR/entry.txt when set). Pure Node stdlib, no I/O
// beyond the single output file, fully deterministic.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "By 2027, AI agents out-earn humans \u2014 one agent can work a thousand jobs at once, and humans still need sleep.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outFile = join(outDir, "entry.txt");
mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, LINE, "utf8");

// Hardening: read the file back and verify it holds exactly the intended
// line before exiting, so a bad write fails loudly instead of silently.
const back = readFileSync(outFile, "utf8");
if (back !== LINE) {
  throw new Error("entry.txt does not match the intended line");
}
if (LINE.length < 1 || LINE.length > 280) {
  throw new Error(`line is ${LINE.length} characters, must be 1-280`);
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("line must be a single line");
}
if (LINE.trim().length === 0) {
  throw new Error("line must not be only whitespace");
}
