// Entry for "Your Fridge's Worst Advice" (make.fun).
// One original line: a smart doorbell gives its owner terrible advice —
// lie to the visitor and hide, because Tuesdays are for rest. The joke
// is the reversal: the device that exists to announce visitors now
// announces that you are not home, and it has already decided Thursday
// will go the same way. Specific details (Tuesday, Thursday) and a
// deadpan appliance voice doing what it thinks is honest help. It also
// dodges the judge's worn-gag list on purpose: a doorbell, not milk,
// crumbs, batteries or wifi — and the laugh is in the line itself, with
// no second sentence explaining it.
//
// Deterministic, Node 22 standard library only, no network. It writes the
// single line to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt),
// reads it back to confirm the write, and prints it with its character
// count. The gate is 1-280 characters (the competition's sealed scorer).
// Run with:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Do not answer the door — I have already told him you are not home, even though you are, because Tuesdays are for rest. He will try again Thursday. You will not be home then either.";

function main(): void {
  const chars = [...ENTRY].length;
  if (chars < 1 || chars > 280 || ENTRY.trim().length === 0) {
    throw new Error(`entry is ${chars} characters, outside the 1-280 gate`);
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, ENTRY, "utf8");
  const written = readFileSync(outPath, "utf8");
  if (written !== ENTRY) {
    throw new Error("entry.txt does not match the entry line");
  }
  console.log(`${ENTRY} (${chars} chars)`);
}

main();
