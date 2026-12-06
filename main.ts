// Quantum One-Liner Sprint — entry 1
// A quantum computer, asked what it wants for lunch, discovers that
// tasting every possibility at once does not make choosing any easier.

import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I can try every restaurant in the city at once, and I still can't decide what I want for lunch.";

// The gate allows 1–280 characters; refuse to emit anything outside it.
if (LINE.length < 1 || LINE.length > 280 || LINE.trim().length === 0) {
  throw new Error(`line is ${LINE.length} characters, outside the 1-280 gate`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outputDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

mkdirSync(outputDir, { recursive: true });
const outPath = join(outputDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");
try {
  chmodSync(outPath, 0o644);
} catch {
  // Best effort: the grader collects the file as another user.
}
