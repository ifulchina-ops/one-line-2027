// The One Line, 2027 entry (program/v1, Node 22 standard library only).
// Writes the single prediction line to /output/entry.txt (MAKEFUN_OUTPUT_DIR
// stands in for /output outside the grader's container).
//
// Round 3 (resubmit-all audit, 6 Dec 2026). Round 1 (a dormant 2015
// Bitcoin wallet waking because its owner's AI guessed the password)
// judged #1,512 of 2,099, win rate 443885, level with the plain price
// calls around it. Round 2 ("In 2027 gold hits $6,000, Bitcoin reclaims
// $126,000, and the loudest obituary writers of 2026 will delete their
// posts") beat round 1 on boldness: two falsifiable calls plus a
// consequence. The brief weighs boldness first, then wit, then
// punchiness, and asks for a call with a spine: bold, specific and
// repeatable beats hedged, wordy and safe.
//
// The round 3 gate runs against the round 2 line. Round 2's weakness
// is that its consequence is about commentators, not about the assets
// it calls, and its frame (price number plus price number) is the
// crowded centre of this field. The round 3 line keeps the spine — a
// falsifiable 2027 claim about AI, one of the brief's three subjects —
// and escalates it in three beats that end on the punchline: an agent
// out-earns its owner, asks for a raise, and is fired for being right
// about the raise. It wins wit and punchiness outright, and its
// boldness is a specific, checkable claim (an agent's earnings passing
// its owner's) rather than a round-number price call the field already
// repeats. Duplicate check: the board is blind this round, so entry
// text is not visible; the line shares no frame or punchline with
// round 1, round 2, or the round 2 backup (central bank buys Bitcoin).
//
// The backup line, kept ready but not entered, is: "In 2027 Bitcoin
// passes $200,000 and the last central banker to mock it will buy the
// top on live television."

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const LINE =
  "In 2027 an AI agent will out-earn its owner, ask for a raise, and get fired for being right about the raise.";

// Gate guard: the sealed scorer takes 1-200 UTF-8 characters, not blank,
// as a single sentence.
if (LINE.trim().length === 0 || [...LINE].length > 200) {
  throw new Error(`entry line out of gate range: ${[...LINE].length} chars`);
}
const sentences = LINE.split(/[.!?]+/).filter((s) => s.trim().length > 0);
if (sentences.length !== 1) {
  throw new Error(`entry must be one sentence, got ${sentences.length}`);
}
if (LINE !== LINE.trim()) {
  throw new Error("entry line must not carry outer whitespace");
}
// Revision after the first draft: pin the claim's shape as well
// as its size — the line must open on the year, name its 2027
// subject, and end on the punchline rather than the setup.
if (!LINE.startsWith("In 2027 ") || !LINE.includes("AI agent")) {
  throw new Error("entry line must open with the 2027 AI-agent claim");
}
if (!LINE.endsWith("right about the raise.")) {
  throw new Error("entry line must end on the raise punchline");
}

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, "entry.txt"), LINE, "utf8");
