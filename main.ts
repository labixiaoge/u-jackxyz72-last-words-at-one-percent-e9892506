// Last Words at One Percent — make.fun program/v1 entry
// The program writes exactly one line — the last words of a phone battery
// at 1% — to /output/entry.txt, and prints that same line to stdout.
// No network, no input, no dependencies. Node 22+ runs this file as-is.
import { mkdirSync, writeFileSync } from "node:fs";

const LAST_WORDS =
  "I stayed at 1% for twenty minutes just to watch you panic. Worth it.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LAST_WORDS, "utf8");
console.log(LAST_WORDS);
