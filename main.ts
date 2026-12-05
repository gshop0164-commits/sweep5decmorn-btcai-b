// One Line on Next Week: Bitcoin and AI Agents — variant B.
// Writes a single pessimistic, funny prediction to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Next week Bitcoin crashes 20% and the AI agents that called themselves 'long-term holders' panic-sell into each other's stop-losses before lunch on Monday.";

// One-liner gate: the bounty requires a single line of 1–280 characters.
if (line.length < 1 || line.length > 280 || line.includes("\n")) {
  throw new Error(`entry line must be 1-280 chars, got ${line.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
