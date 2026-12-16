// snack-2am: one-line entry for the 2 AM three-ingredient snack contest.
// Validates the recipe line, then writes it to entry.txt in the output dir.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Midnight Peanut-Chocolate Rice Cake. Ingredients: 1 plain rice cake, 1 tablespoon peanut butter, 6 chocolate chips. Spread the peanut butter edge to edge, press the chips in a ring, and microwave 20 seconds until they just shine. Wait 30 seconds so it crisps back up. Eat over the sink like a raccoon with standards.";

// Gate: the entry must be 1-600 characters on a single line.
const length = [...line].length;
if (length < 1 || length > 600) {
  throw new Error(`entry length ${length} is outside 1-600`);
}
if (line.includes("\n") || line.includes("\r")) {
  throw new Error("entry must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
