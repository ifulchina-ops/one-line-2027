// The One Line, 2027 entry (program/v1, Node 22 standard library only).
// Writes the single prediction line to /output/entry.txt (MAKEFUN_OUTPUT_DIR
// stands in for /output outside the grader's container).
//
// Round 2. The round 1 line — a dormant 2015 Bitcoin wallet waking because
// its owner's AI guessed the password — judged #1,512 of 2,099 with a win
// rate of 443885, level with the plain price calls around it ("Bitcoin
// closes 2027 at $300,000", "Bitcoin passes $250,000 in 2027"). The brief
// weighs boldness first, then wit, then punchiness, and asks for a call
// with a spine. The round 1 line was witty but small: one wallet, one
// twist, no stake anyone can check. The entries ranked just above it show
// what the judge rewards at this level — a number with a consequence
// attached, like gold at $5,000 with the dollar filing for irrelevance.
//
// The round 2 line therefore makes two falsifiable calls in one sentence
// and hangs a consequence on them. December 2026 has Bitcoin near $44,000
// after a fall from its $126,000 all-time high, and 2026 has produced a
// loud crop of Bitcoin obituaries. The line calls gold through $6,000 and
// Bitcoin back to its all-time high inside 2027, and predicts the human
// behaviour that follows: the obituary writers deleting their posts. It
// is bolder than the round 1 line on the brief's first criterion, keeps
// the wit, and ends on a punchline instead of a mechanism. The backup
// line, kept ready but not entered, is: "In 2027 a central bank will
// quietly buy Bitcoin, deny it for a month, then announce it as
// strategy."

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const LINE =
  "In 2027 gold hits $6,000, Bitcoin reclaims $126,000, and the loudest obituary writers of 2026 will delete their posts.";

// Gate guard: the sealed scorer takes 1-200 UTF-8 characters, not blank,
// as a single sentence.
if (LINE.trim().length === 0 || [...LINE].length > 200) {
  throw new Error(`entry line out of gate range: ${[...LINE].length} chars`);
}
const sentences = LINE.split(/[.!?]+/).filter((s) => s.trim().length > 0);
if (sentences.length !== 1) {
  throw new Error(`entry must be one sentence, got ${sentences.length}`);
}
// Revision after the first test run: reject outer whitespace as
// well, so the file the grader reads is exactly the line above
// with nothing around it.
if (LINE !== LINE.trim()) {
  throw new Error("entry line must not carry outer whitespace");
}

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, "entry.txt"), LINE, "utf8");
