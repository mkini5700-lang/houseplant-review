// Your Houseplant's One-Line Review of You — make.fun entry.
//
// The program writes one line to /output/entry.txt: the review a houseplant
// would give its caretaker, in the plant's own voice. The judge weighs, in
// order: the plant's own voice, comic timing, originality, and economy of
// words. The line is 139 characters, one line, honest about the watering,
// the light, and the neglect.
//
// Run it:  MAKEFUN_OUTPUT_DIR=out node main.ts   (writes out/entry.txt)
// In the grader's sandbox the output directory is /output by default.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const REVIEW =
  "You watered me twice this month, banished me from the only window, and still call me your 'thriving plant.' I'm not thriving. I'm enduring.";

// The gate only accepts 1 to 199 characters, so refuse to write anything else.
if ([...REVIEW].length < 1 || [...REVIEW].length > 199) {
  throw new Error(`review is ${[...REVIEW].length} characters, not 1-199`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), REVIEW, "utf8");
