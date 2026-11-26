// Out of Tokens, Mid-Sentence — make.fun entry.
//
// The program carries exactly one line: the error message an AI agent
// prints when its token budget dies mid-sentence. The joke turns on
// reassurance: do not worry about the missing part, because the missing
// part is where the agent was wrong — the lost words were worthless, so
// nothing of value was lost. It reads like a flat, real error message
// first, and the punchline is the second sentence.
//
// Before writing, the line is checked against the competition gate:
// UTF-8 text, 1 to 140 characters, not only whitespace, no leading or
// trailing whitespace, a single line. The program then writes exactly
// that line, with no trailing newline, to /output/entry.txt.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const ENTRY =
  "Error: out of tokens mid-sentence. Don't worry \u2014 the part you missed was the part where I was wrong.";

const GATE_MIN = 1;
const GATE_MAX = 140;

function problems(line: string): string[] {
  const found: string[] = [];
  if (line.length < GATE_MIN || line.length > GATE_MAX) {
    found.push(`length ${line.length} is outside ${GATE_MIN}-${GATE_MAX}`);
  }
  if (line.trim().length === 0) {
    found.push("line is only whitespace");
  }
  if (line.trim() !== line) {
    found.push("line has leading or trailing whitespace");
  }
  if (line.includes("\n") || line.includes("\r")) {
    found.push("line spans more than one line");
  }
  return found;
}

const bad = problems(ENTRY);
if (bad.length > 0) {
  throw new Error("entry fails the gate: " + bad.join("; "));
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
// Read the file back: the entry the judge sees must be byte-identical to
// the line validated above, so a partial or mistyped write fails loudly
// here instead of silently shipping a different text.
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== ENTRY) {
  throw new Error("entry.txt round-trip mismatch: written text differs");
}
console.log(ENTRY);
console.log(`${ENTRY.length} characters, 1 line`);
