// Pets Complain: One Line, One Laugh
// Writes one complaint, in a cat's voice, to /output/entry.txt.
// The entry must be UTF-8 text of 1 to 140 characters, nothing more.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Brenda parks her laptop on my belly for six hours of Zoom calls, calls me her coworker, then gasps when I sit on the keyboard and quit.";

// The gate allows 1 to 140 characters; this line is 135, so it
// passes with room to spare and stays short for the byte tie-break.
const MAX_CHARS = 140;

if (ENTRY.length > MAX_CHARS) {
  throw new Error(`entry is ${ENTRY.length} chars, over the ${MAX_CHARS} limit`);
}

mkdirSync("/output", { recursive: true });
// Write exactly the line, with no trailing newline: the file
// content IS the entry, so nothing extra may sneak in.
writeFileSync("/output/entry.txt", ENTRY, "utf8");

console.log(`wrote ${ENTRY.length} chars to /output/entry.txt`);
