// I Chose the Fall
//
// Entry for the make.fun bounty "Phone at 1%: The Funniest Excuse":
// one funny line in English, in the dying phone's own voice, at most
// 140 characters, written to /output/entry.txt.
//
// The excuse is a visible cause-and-effect scene, not a stock plea:
// thirty-one spam calls vibrate the phone inch by inch across the
// table until it reaches the edge at 1% battery -- and there, instead
// of begging for a charger, it looks down and chooses the fall. The
// drama is enacted, and the punch word lands last.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Thirty-one spam calls vibrated me inch by inch across the table. " +
  "I reached the edge at 1%, looked down, and chose the fall.";

// Gate: UTF-8 text of 1 to 140 characters, not only white space.
if (LINE.length < 1 || LINE.length > 140) {
  throw new Error(`line must be 1-140 characters, got ${LINE.length}`);
}
if (LINE.trim().length === 0) {
  throw new Error("line must not be only white space");
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("line must be a single line");
}
// Revision: hold the line to trimmed printable ASCII so the byte count
// the leaderboard shows equals the character count the gate checks.
if (LINE !== LINE.trim() || !/^[\x20-\x7e]+$/.test(LINE)) {
  throw new Error("line must be trimmed printable ASCII");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
console.log(`wrote ${LINE.length} characters to ${join(outDir, "entry.txt")}`);
