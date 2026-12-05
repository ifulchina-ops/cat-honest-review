// One Line Only: Your Cat's Honest Review of You — one line,
// 1 to 120 characters, written to /output/entry.txt. R3 resubmit.
//
// The judge compares cat reviews two at a time, weighing in
// order: sounds like a cat honestly reviewing its human, how
// hard the twist lands, one concrete feline detail doing the
// work, tight single-line writing, and freshness past the
// usual can-opener and empty-bowl material.
//
// R2 standing line (2 stars, late dinner, counter ban,
// unsupervised roast chicken) judged blind R1 #933/2484, win
// rate 529371. The judged-round sample of entries ranked
// 51-100 overturns R2's audit assumption: 5 of the 8 sampled
// lines are ankle-under-the-duvet hunt reviews with star
// ratings and a deadpan twist — the ankle is not crowded-out
// material, it is the winners' method, and the counter line
// sits 800+ places below that band. R3 returns to the proven
// method with a fresh turn none of the sampled lines use: a
// split verdict (5 stars for the ankle, 1 star for the
// screaming) and the reversal that the human offers the ankle
// nightly, then acts like the hunt was the cat's idea.

// Candidate reviews drafted for this entry (each <= 120 chars):
const CANDIDATES: string[] = [
  // R3 winner: split verdict, ankle offered nightly, hunt blamed on cat.
  "5 stars for the ankle, 1 star for the screaming: he offers it nightly, then acts like the hunt was my idea.",
  // R2 standing line: late dinner, counter ban, unsupervised chicken.
  "2 stars: dinner's late, yet he bans me from the counter like the roast chicken was ever safe unsupervised.",
  // R1 line: ankle prey, apologizing mid-hunt.
  "4 stars: ankle under the duvet is premium prey; shame he keeps waking up and apologizing mid-hunt.",
  // Bureaucracy variant: ankle appointment moved, write-up for attending.
  "2 stars: management keeps moving my 3 a.m. ankle appointment, then writes me up for showing up to it.",
];

// Pairwise elimination notes (local tournament, brief order):
// - Bureaucracy vs R1: the appointment/write-up frame echoes
//   sampled lines about closed doors and performance plans;
//   R1's apologizing twist is warmer. Bureaucracy out.
// - R1 vs R2 standing: R2 already beat R1 in the R2 local
//   tournament, but the judged round ranked R2 #933 while
//   ankle lines fill the 51-100 band — the field evidence
//   reverses the R2 freshness call. R1's method is vindicated,
//   though its exact line cannot repeat.
// - Final, R3 winner vs R2 standing: the winner adopts the
//   band-proven ankle-plus-stars method, adds a split verdict
//   no sampled line uses, and lands its reversal ("acts like
//   the hunt was my idea") in the final words. It wins the
//   twist and concrete-detail criteria and matches R2 on
//   tightness (109 vs 106 chars). R3 wins.
//
// Winner: a cat's split verdict in its own voice, one concrete
// shared-house detail (the offered ankle), setup folded into
// the punchline, nothing wasted.
const WINNER =
  "5 stars for the ankle, 1 star for the screaming: he offers it nightly, then acts like the hunt was my idea.";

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
  // the standing entry, never repeat it, so the R2 line stays
  // in the candidate field only as the pairwise opponent and
  // the program refuses to ever write it again. The output
  // also stays byte-exact with no trailing newline, matching
  // the earlier entries' proven output shape.
  const R2_STANDING = CANDIDATES[1];
  if (line === R2_STANDING) {
    throw new Error("winner must differ from the R2 standing line");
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
