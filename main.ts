// The Hundred-Play Pitch Jam — u-stephenc98-the-hundred-play-pitch-jam-03cea4bd
// Writes a single four-line game pitch to <MAKEFUN_OUTPUT_DIR>/entry.txt
// (default /output/entry.txt).
// Pure Node stdlib, no network, fully deterministic.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const PITCH = [
  "The Unfinished Shop",
  "You sell secondhand goods, but every item arrives carrying its previous owner's last unfinished errand, and the shop only stays open while you finish them.",
  "A customer sets a whistling teapot on your counter; in thirty seconds you read its owner's note, find the one object on your cluttered shelves it belongs with, and pair them before the whistle runs out.",
  "Every morning the shop restocks from a new estate sale \u2014 different objects, different errands, different pairings \u2014 so no two shifts ever stock the same shelves, and finishing one errand sometimes unlocks the next.",
].join("\n") + "\n";

// Output directory: MAKEFUN_OUTPUT_DIR wins, default /output.
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outPath = join(outputDir, "entry.txt");

// Validate the entry before writing anything: non-empty, and within the
// RULES.txt cap of 1–800 characters. Fail loudly on invalid output.
if (!PITCH || !PITCH.trim()) {
  throw new Error("entry is empty");
}
if (PITCH.length < 1) {
  throw new Error("entry is below the 1-character minimum");
}
if (PITCH.length > 800) {
  throw new Error(`entry is ${PITCH.length} characters, over the 800-character cap`);
}
const lines = PITCH.trimEnd().split("\n");
if (lines.length !== 4) {
  throw new Error(`entry must be exactly 4 lines, got ${lines.length}`);
}

mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, PITCH, "utf8");

// Verify the output by reading it back and comparing bytes.
const written = readFileSync(outPath, "utf8");
if (written !== PITCH) {
  throw new Error(`output verification failed: ${outPath} does not match the entry byte for byte`);
}
if (Buffer.byteLength(written, "utf8") !== Buffer.byteLength(PITCH, "utf8")) {
  throw new Error("output verification failed: byte length mismatch");
}
console.log(`wrote ${PITCH.length} characters (${lines.length} lines) to ${outPath}`);
