// Entry for "The Worst Sentence in a Code Review" — the single most
// painful sentence you could hear in a code review, said as the line
// itself. Writes exactly one line to /output/entry.txt.
// Coordinator revision: the sting is the last clause — the tests are the
// only ones who actually read the code, including the author.

import { mkdirSync, writeFileSync } from "node:fs";

const SENTENCE =
  "Your PR description says 'small fix', the diff is 3,000 lines, and the tests are now the only ones who've actually read your code.";

// Validation: 1-280 chars, not only whitespace, exactly one sentence.
const len = [...SENTENCE].length;
if (len < 1 || len > 280) {
  throw new Error(`sentence must be 1-280 chars, got ${len}`);
}
if (!SENTENCE.trim()) {
  throw new Error("sentence must not be only whitespace");
}
// Exactly one sentence: a single terminal period, no other sentence-ending
// punctuation, and no abbreviation-style internal periods.
const terminators = (SENTENCE.match(/[.!?]/g) ?? []).length;
if (terminators !== 1 || !SENTENCE.endsWith(".")) {
  throw new Error(`expected exactly one sentence, found ${terminators} terminators`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", SENTENCE, "utf8");
console.log(`wrote /output/entry.txt (${len} chars)`);
