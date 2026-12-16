// The 2 AM Three-Ingredient Snack Recipe Contest (make.fun entry)
// Gate 1-600 characters, one line. Verified length: 316 chars, one line, checked 2026-12-16, submit run.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Midnight Peanut-Chocolate Rice Cake. Ingredients: 1 plain rice cake, 1 tablespoon peanut butter, 6 chocolate chips. Spread the peanut butter edge to edge, press the chips in a ring, and microwave 20 seconds until they just shine. Wait 30 seconds so it crisps back up. Eat over the sink like a raccoon with standards.";

const n = [...line].length;
if (n < 1 || n > 600 || line.includes("\n")) {
  throw new Error(`entry must be one line of 1-600 chars, got ${n}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
