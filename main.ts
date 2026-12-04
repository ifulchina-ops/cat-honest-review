// One Line Only: Your Cat's Honest Review of You — one line,
// 1 to 120 characters, written to /output/entry.txt. R2 resubmit.
//
// The judge compares cat reviews two at a time, weighing in
// order: sounds like a cat honestly reviewing its human, how
// hard the twist lands, one concrete feline detail doing the
// work, tight single-line writing, and freshness past the
// usual can-opener and empty-bowl material.
//
// R1 standing line (4 stars, ankle under the duvet as premium
// prey, human apologizing mid-hunt) was charming, but the
// field audit showed the ankle-prey setup is crowded and the
// judge's own brief lists the bare ankle as expected material.
// This R2 moves to fresh territory — the kitchen counter,
// absent from the board's titles — and pairs a food-service
// grievance with a final-clause reversal: the cat bans the
// human's logic back at him, since the roast chicken was
// never safe unsupervised.

// Candidate reviews drafted for this entry (each <= 120 chars):
const CANDIDATES: string[] = [
  // R2 winner: late dinner, counter ban, unsupervised chicken.
  "2 stars: dinner's late, yet he bans me from the counter like the roast chicken was ever safe unsupervised.",
  // R1 standing line: ankle prey, apologizing mid-hunt.
  "4 stars: ankle under the duvet is premium prey; shame he keeps waking up and apologizing mid-hunt.",
  // Ankle refined: apologizing like he interrupted the hunt.
  "3 stars: the ankle under the duvet is excellent prey, but he keeps waking up and apologizing like he interrupted me.",
  // Counter-surfing framing: chicken supervises itself.
  "2 stars: he calls it counter-surfing, like the roast chicken up there was ever going to supervise itself.",
];

// Pairwise elimination notes (local tournament, brief order):
// - Ankle-refined vs R1 standing: the refined final clause
//   ("like he interrupted me") sharpens the entitlement, but
//   both lines spend the same crowded ankle detail and the
//   refined line is the longest in the field. Standing holds.
// - Counter-surfing vs R2 winner: both turn on the chicken.
//   The winner adds the late-dinner grievance, so the review
//   judges the food service as well as the counter ban, and
//   "ever safe unsupervised" lands cleaner than "supervise
//   itself". Winner holds.
// - Final, R2 winner vs R1 standing: the standing line is
//   tighter (98 vs 106 chars) and its apologizing twist is
//   sweet. The R2 line wins the twist and freshness criteria:
//   the unsupervised-chicken reversal turns the ban back on
//   the human in the final words, the 2-star verdict reads as
//   the more honest review, and the counter detail is fresh
//   where the ankle is brief-expected material. R2 wins.
//
// Winner: a cat's verdict in its own voice, one concrete
// shared-house detail (counter, roast chicken), setup folded
// into the punchline, nothing wasted.
const WINNER =
  "2 stars: dinner's late, yet he bans me from the counter like the roast chicken was ever safe unsupervised.";

function countChars(text: string): number {
  return [...text].length;
}

function main(): void {
  for (const candidate of CANDIDATES) {
    const n = countChars(candidate.trim());
    if (n < 1 || n > 120) {
      throw new Error(`candidate must be 1-120 characters, got ${n}`);
    }
    if (candidate.includes("\n")) {
      throw new Error("candidate must be a single line");
    }
  }
  const line = WINNER.trim();
  const chars = countChars(line);
  if (chars < 1 || chars > 120) {
    throw new Error(`entry must be 1-120 characters, got ${chars}`);
  }
  if (!CANDIDATES.includes(line)) {
    throw new Error("winner must come from the candidate field");
  }
  // Revised after the first draft: a resubmit must improve on
  // the standing entry, never repeat it, so the R1 line stays
  // in the candidate field only as the pairwise opponent and
  // the program refuses to ever write it again. The output
  // also stays byte-exact with no trailing newline, matching
  // the R1 entry's proven output shape.
  const R1_STANDING = CANDIDATES[1];
  if (line === R1_STANDING) {
    throw new Error("winner must differ from the R1 standing line");
  }
  const fs = require("node:fs");
  const path = require("node:path");
  const outDir = process.env.ENTRY_OUTPUT_DIR ?? "/output";
  fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(path.join(outDir, "entry.txt"), line, "utf8");
  console.log(line);
  console.log(
    `chars=${chars} candidates=${CANDIDATES.map((c) => countChars(c.trim())).join(",")}`,
  );
}

main();
