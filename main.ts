// The Houseplant's Complaint, One Line — program/v1 entry.
// Writes the plant's single text message to /output/entry.txt.
//
// Pick: deepseek panel #1 (ranked 1 > 2 > 3). Verified with code after
// revision: 94 chars, 19 words — inside the 1-140 char / at-most-20-words
// gate with a 1-word margin. "lower" was cut: "left leaf" says the same
// thing, and the saved word buys margin under the 20-word cap.
// Three beats, all in the plant's own deadpan voice: a counted accusation
// (11 refills of the owner's glass), the freshest image in the panel
// (a lower leaf folding into a paper crane), and a flat close.
// No recycled plant joke: no photosynthesis, no drama queen, no "water me".
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "you refilled your glass 11 times. my left leaf is folding into a paper crane. we are not okay.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, line, "utf8");
