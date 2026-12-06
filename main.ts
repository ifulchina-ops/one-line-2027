// The One Line, 2027 entry (program/v1, Node 22 standard library only).
// Writes the single prediction line to /output/entry.txt (MAKEFUN_OUTPUT_DIR
// stands in for /output outside the grader's container).

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// One sentence, one call: a dormant 2015 wallet wakes in 2027, and the
// twist is that nobody stole it — his own AI cracked the password he was
// too proud to write down. "Untouched" beats "silent" (a wallet nobody
// dared touch reads stronger), and "his own AI" sharpens the betrayal:
// the machine he trusted out-guessed the memory he trusted more. Bold,
// specific, falsifiable — a call with a spine, not a forecast memo.
const LINE =
  "In 2027 a Bitcoin wallet untouched since 2015 will move — not hacked, just his own AI finally guessing the password he swore he never wrote down.";

// Gate guard: the sealed scorer takes 1-200 UTF-8 characters, not blank.
if (LINE.trim().length === 0 || [...LINE].length > 200) {
  throw new Error(`entry line out of gate range: ${[...LINE].length} chars`);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, "entry.txt"), LINE, "utf8");
