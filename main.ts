// One Line, No Deadline Met — entry program (program/v1, node22).
//
// Writes a single-line joke excuse for a missed deadline to
// /output/entry.txt (or $OUTPUT_DIR/entry.txt when set for local tests).
// The line is deterministic: one chosen joke, written with no trailing
// newline, so the file is exactly the entry and nothing else.
//
// Gate check mirrored here: the file must be UTF-8 text of 1-200
// characters, not only whitespace, and a single line.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry line: "The Rehearsed Apology".
// The excuse is the apology itself — preparing to say sorry for missing
// the deadline is what ate the time. Single sentence, punch at the end.
const ENTRY_LINE =
  "I missed the deadline because I spent the whole morning rehearsing my apology for missing the deadline.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
const outFile = join(outDir, "entry.txt");

const chars = [...ENTRY_LINE];
if (chars.length < 1 || chars.length > 200 || ENTRY_LINE.trim().length === 0) {
  throw new Error("entry line must be 1-200 characters of non-whitespace text");
}
if (ENTRY_LINE.includes("\n")) {
  throw new Error("entry line must be a single line");
}

mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, ENTRY_LINE, "utf8");

// Verify what was actually written, exactly as the gate will see it.
const written = readFileSync(outFile, "utf8");
if (written !== ENTRY_LINE) {
  throw new Error("written entry does not match the chosen line");
}
