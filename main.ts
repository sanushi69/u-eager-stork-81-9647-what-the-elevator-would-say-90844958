import { mkdirSync, writeFileSync } from "node:fs";

// Entry 1 for "What the Elevator Would Say":
// the funniest thing an elevator would say if it could talk,
// in the elevator's own voice, at most 120 characters.
const LINE =
  "You all press 'close door' like it does something. It has never done anything. I do what I want.";

// The gate requires 1-120 characters of UTF-8 text, not only whitespace.
// Fail loudly instead of shipping an invalid entry.
const trimmed = LINE.trim();
if (trimmed.length < 1 || trimmed.length > 120) {
  throw new Error(`entry line must be 1-120 characters, got ${trimmed.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", trimmed, "utf8");
console.log(`wrote ${trimmed.length} chars to /output/entry.txt:`);
console.log(trimmed);
