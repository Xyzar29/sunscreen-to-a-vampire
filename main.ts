// Sell Sunscreen to a Vampire — make.fun entry
// (competition u-azazex-sell-sunscreen-to-a-vampire-77171bae)
// Writes the one-line pitch to <MAKEFUN_OUTPUT_DIR>/entry.txt
// (default /output/entry.txt when the variable is unset).

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "SPF 100, $9.99, and one bottle buys back every sunrise you've dodged since 1642 — brunch on a patio, in July, without turning to ash before the check arrives.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// The gate requires 1 to 199 characters of non-whitespace text, so refuse
// to write anything that would fail it instead of shipping a bad entry.
if (LINE.length < 1 || LINE.length > 199 || LINE.trim().length === 0) {
  throw new Error(`entry line is ${LINE.length} characters, must be 1-199`);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
