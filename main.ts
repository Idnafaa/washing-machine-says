// The Funniest Thing Your Washing Machine Would Say — entry program.
//
// Writes exactly one line to /output/entry.txt, in the washing machine's
// own first-person voice. The line was picked from ten drafted candidates
// scored against the bounty's judge brief (see CANDIDATES.md): it had to
// be a line only a washing machine could say, land its turn early, hold
// one attitude throughout, and dodge the well-worn sock-thief angle.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUTPUT_PATH = "/output/entry.txt";

// The winning line. 92 characters, comfortably inside the 280-char gate.
const LINE =
  "You call it a spin cycle; I call it the only ten minutes anyone lets me scream at 1,200 rpm.";

function deliver(): void {
  // One line, one newline, nothing else: the gate wants a single
  // standalone line of 1–280 characters and the judge reads it cold.
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, `${LINE}\n`, "utf8");
}

function main(): void {
  deliver();
}

main();
