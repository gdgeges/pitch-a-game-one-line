// Pitch a Game in One Line — make.fun entry.
//
// The program writes exactly one pitch line to /output/entry.txt.
// The sealed gate accepts UTF-8 text of 1 to 140 characters, so the line
// is kept short, single-line and free of surrounding whitespace.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUTPUT_PATH = "/output/entry.txt";
const MAX_CHARS = 140;

// The pitch: you write the loading-screen tips, and the boss reads them.
const LINE = [
  "You play the loading-screen tip writer for a boss fight",
  "— every tip you write becomes the boss's next attack.",
].join(" ");

function buildEntry(): string {
  if (LINE.length === 0 || LINE.length > MAX_CHARS) {
    throw new Error(`entry must be 1-${MAX_CHARS} characters, got ${LINE.length}`);
  }
  if (LINE.includes("\n")) {
    throw new Error("entry must be a single line");
  }
  return LINE + "\n";
}

function main(): void {
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, buildEntry(), "utf8");
}

main();
