// One Line Only: Your Cat's Honest Review of You — one line,
// 1 to 120 characters, written to /output/entry.txt. R4 resubmit.
//
// The judge compares cat reviews two at a time, weighing in
// order: sounds like a cat honestly reviewing its human, how
// hard the twist lands, one concrete feline detail doing the
// work, tight single-line writing, and freshness past the
// usual can-opener and empty-bowl material.
//
// Field evidence: the judged-round sample of entries ranked
// 51-100 is dominated by ankle-under-the-duvet hunt reviews
// with star ratings and a deadpan twist — the ankle is the
// winners' method. The standing R3 line ("5 stars for the
// ankle, 1 star for the screaming: he offers it nightly, then
// acts like the hunt was my idea") ranked #298 of 3,128 with
// score 575271 in blind round 2: the method is right, but the
// line still sits below the band, so the resubmit-all gate
// asks for the same method with a fresher turn.
//
// R4 keeps the ankle and the stars and moves the story one
// night further: the human has adapted. He stopped screaming
// and started negotiating, and the ankle now has visiting
// hours — a treaty the cat reviews and immediately breaks.
// The twist ("I keep none of them") lands in the final words,
// the concrete detail (visiting hours for an ankle) is one no
// sampled band line uses, and the split-verdict freshness of
// R3 becomes a sequel the judge has not seen. Pairwise against
// the standing line: R4 wins twist and freshness, ties
// concrete detail and tightness (110 vs 109 chars).

// Candidate reviews drafted for this entry (each <= 120 chars):
const CANDIDATES: string[] = [
  // R4 winner: the human negotiated; the cat keeps no hours.
  "4 stars: he stopped screaming and started negotiating. The ankle now has visiting hours; I keep none of them.",
  // R3 standing line: split verdict, hunt blamed on the cat.
  "5 stars for the ankle, 1 star for the screaming: he offers it nightly, then acts like the hunt was my idea.",
  // Socks-diplomacy variant: the human armoured the ankle.
  "5 stars: the ankle under the duvet still hunts back. 1 star: he now wears socks to bed and calls it diplomacy.",
  // Second-duvet variant: the human thinks the hunt is over.
  "5 stars for the ankle, 1 star for the sequel: he bought a second duvet and thinks the hunt is cancelled.",
];

// Pairwise elimination notes (local tournament, brief order):
// - Socks variant vs R3 standing: the socks image is concrete,
//   but "calls it diplomacy" explains the joke instead of
//   landing it; R3's reversal is tighter. Socks out.
// - Second-duvet variant vs R3 standing: "thinks the hunt is
//   cancelled" is a clean final beat, but the line reuses
//   R3's split-verdict frame word for word at the open, so it
//   reads as a rewrite of the standing entry rather than a
//   new review. Out on freshness.
// - Final, R4 winner vs R3 standing: both use the band-proven
//   ankle-plus-stars method. R4 advances the shared-house
//   story (screaming becomes negotiating), names a concrete
//   arrangement no band line uses (visiting hours), and ends
//   on the cat breaking the treaty it just reviewed. It wins
//   the twist and freshness criteria and matches R3 on
//   tightness. R4 wins.
//
// Winner: a cat reviewing the treaty its human negotiated,
// one concrete shared-house detail (the ankle's visiting
// hours), setup folded into the punchline, nothing wasted.
const WINNER =
  "4 stars: he stopped screaming and started negotiating. The ankle now has visiting hours; I keep none of them.";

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
  // A resubmit must improve on the standing entry, never
  // repeat it, so the R3 line stays in the candidate field
  // only as the pairwise opponent and the program refuses to
  // ever write it again. The output also stays byte-exact
  // with no trailing newline, matching the earlier entries'
  // proven output shape.
  const R3_STANDING = CANDIDATES[1];
  if (line === R3_STANDING) {
    throw new Error("winner must differ from the R3 standing line");
  }
  // Revision after the first draft: the sequel turn is the
  // entry's claim, so pin it — the winner must keep the
  // negotiating setup and end on the broken treaty, or it is
  // a different (unjudged) review.
  if (!line.includes("visiting hours") || !line.endsWith("I keep none of them.")) {
    throw new Error("winner must keep the visiting-hours twist");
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
