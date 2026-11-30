// Cat Hotel Review: One Line, No Mercy
// Writes the cat's one-line hotel review of its human to /output/entry.txt.
//
// The gate requires UTF-8 text of 1 to 159 characters, not only whitespace.
// The line rates the food, the bed and the staff the way a guest rates a
// hotel stay, and carries the joke inside the one line.

import { mkdirSync, writeFileSync } from "node:fs";

// The review, in the cat's voice. 144 characters, one line, no trailing
// newline: the file holds exactly this text, inside the 159-char cap.
//   food  -> "room service on my schedule" (the cat sets the hours)
//   bed   -> the human's own pillow (the best room in the house)
//   staff -> one nervous human, trained by a stare
//   punch -> five stars, and the address stays a secret from other cats
const ENTRY =
  "Food: room service on my schedule. Bed: their pillow. " +
  "Staff: flinches when I stare. Five stars — and I am telling " +
  "no other cat about this place.";

const OUTPUT_DIR = process.env.OUTPUT_DIR ?? "/output";
const OUTPUT_FILE = `${OUTPUT_DIR}/entry.txt`;

// The gate counts characters, so check the string length, not bytes.
const MAX_CHARS = 159;

function main(): void {
  if (ENTRY.length < 1 || ENTRY.length > MAX_CHARS) {
    throw new Error(`entry is ${ENTRY.length} chars, must be 1-${MAX_CHARS}`);
  }
  if (!ENTRY.trim()) {
    throw new Error("entry must not be only whitespace");
  }
  // Create the output directory if needed; never remove it (the grader
  // mounts it and runs as an unprivileged user).
  mkdirSync(OUTPUT_DIR, { recursive: true });
  writeFileSync(OUTPUT_FILE, ENTRY, "utf8");
  console.log(`wrote ${ENTRY.length} chars to ${OUTPUT_FILE}`);
}

main();
