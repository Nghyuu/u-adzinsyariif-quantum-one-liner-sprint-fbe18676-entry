import { writeFileSync, mkdirSync, chmodSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

const line =
  "Until you open the box, I am both asleep on your laptop and knocking your coffee off the desk — and both are your problem.";

if (line.length > 280) {
  throw new Error(`Line is ${line.length} characters, over the 280 limit`);
}

mkdirSync(outDir, { recursive: true });
const target = join(outDir, "entry.txt");
writeFileSync(target, line, "utf8");
try {
  chmodSync(target, 0o644);
} catch {
  // The file is already written; a chmod failure must not fail the run.
}
