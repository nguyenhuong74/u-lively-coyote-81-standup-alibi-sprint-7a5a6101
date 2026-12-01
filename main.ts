// Standup Alibi Sprint — writes one funny one-line excuse for missing
// the morning standup meeting to /output/entry.txt.
//
// The line is a single original sentence: a concrete, twisty excuse that
// lands in one breath. Deterministic: the same bytes every run.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY_LINE =
  "I missed standup because my toddler renamed the meeting \"Daddy's nap time\" in my calendar, and my phone didn't even argue.";

// Gate self-check: the sealed scorer requires 1-180 characters of UTF-8
// text, not only whitespace, and exactly one sentence. Fail loudly instead
// of writing an entry that would score 0.
const codePoints = [...ENTRY_LINE].length;
if (codePoints < 1 || codePoints > 180 || ENTRY_LINE.trim().length === 0) {
  throw new Error(`entry line must be 1-180 characters, got ${codePoints}`);
}
const sentenceCount = ENTRY_LINE.split(/[.!?]+/).filter((s) => s.trim().length > 0).length;
if (sentenceCount !== 1) {
  throw new Error(`entry line must be exactly one sentence, got ${sentenceCount}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY_LINE, "utf8");
