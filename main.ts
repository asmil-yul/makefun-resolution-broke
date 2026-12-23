// One funny line of at most 160 characters: the New Year's
// resolution already broken, and how it was broken.
//
// Variants weighed: saving money broken by a celebratory gym
// membership (clever, slightly convoluted), no sugar broken by
// birthday cake on January 2nd (relatable, well worn), and this
// one. The resolution and the breach are both plain, the date
// makes the failure instant, and ordering noodles to celebrate
// surviving December gives the self-deception a concrete shape
// most readers have personally performed.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "My resolution was no takeout in January; I broke it on the 1st ordering celebratory noodles for surviving December.";

// The gate: exactly one line, 1 to 160 characters.
function validate(entry: string): void {
  if (entry.includes("\n") || entry.trim().length === 0) {
    throw new Error("entry must be one non-empty line");
  }
  if (entry.length > 160) {
    throw new Error(`entry is ${entry.length} chars; the limit is 160`);
  }
}

validate(ENTRY);

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), ENTRY + "\n", "utf8");

console.log(ENTRY);
console.log(`(${ENTRY.length} chars, resolution lasted exactly one day)`);
