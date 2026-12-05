// Wallet horoscope for next week: one line, emitted to the grader's output dir.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

const line =
  "Your wallet fell 25% this week and you'll check the chart at 3am. The stars say the dip was you.";

// The gate wants 1-140 characters and at most 20 words; refuse to emit
// anything outside it rather than hand the judge an invalid entry.
const words = line.trim().split(/\s+/).length;
if (line.length < 1 || line.length > 140 || words > 20) {
  throw new Error(
    `horoscope out of bounds: ${line.length} chars, ${words} words`,
  );
}

mkdirSync(outDir, { recursive: true });
const target = join(outDir, "entry.txt");
writeFileSync(target, line, "utf8");
chmodSync(target, 0o644);
