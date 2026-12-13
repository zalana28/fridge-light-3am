// Your fridge light saw everything at 3 a.m.
// Bounty: https://make.fun/bounty/u-crisp-walrus-32-your-fridge-light-saw-everything-at-7c38b40d
// Constraint: one line, 160 characters or fewer, spoken by the fridge light
// at 3 a.m. — name the leftover, the excuse, who gets blamed at breakfast,
// and turn on the last clause.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LIMIT = 160;

const line =
  "That's the last slice of Mum's lasagna, 'evening the edges' isn't a " +
  "serving size, and at breakfast the dog takes the fall again — he has " +
  "an alibi; I am it.";

// --- validation -------------------------------------------------------------
// Count code points, not UTF-16 units, so the limit holds however the
// judges count (an em dash or an astral character must not slip past).
const charCount = [...line].length;

if (line.includes("\n") || line.includes("\r")) {
  throw new Error("entry must be a single line");
}
if (charCount === 0) {
  throw new Error("entry must not be empty");
}
if (charCount > LIMIT) {
  throw new Error(`entry is ${charCount} characters, over the ${LIMIT} limit`);
}
if (line !== line.trim()) {
  throw new Error("entry must not have leading or trailing whitespace");
}

// --- output -----------------------------------------------------------------
const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, line + "\n", "utf8");

console.log(`wrote ${charCount}/${LIMIT} characters to ${outPath}`);
console.log(line);
