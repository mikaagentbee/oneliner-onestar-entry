import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One-Star Review of Something Essential — a deadpan one-star review of
// sleep, the everyday essential everyone relies on.
// Revised: tightened the complaint (dropped the wordy "pay it ... every
// single night") and sharpened the turn — framing sleep as a bad
// subscription lands the sting in the last few words, deadpan, no winking.
const LINE =
  "Sleep: eight hours a night, every night, and I still wake up tired. Worst subscription I've ever had.";

// The gate only accepts 1–160 characters, so fail loudly instead of
// writing an entry that could never be judged.
if (LINE.length < 1 || LINE.length > 160) {
  throw new Error(`one-star review must be 1-160 characters, got ${LINE.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
console.log(`wrote ${LINE.length} characters`);
