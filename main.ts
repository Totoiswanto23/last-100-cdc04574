// What You'd Do With Your Last $100 — make.fun bounty entry
// Single-line entry (max 280 chars, no newline), written to entry.txt.

import { writeFileSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

export const ENTRY =
  "I'd spend my last $100 on rice, eggs, and cooking oil to fill my family's kitchen, because a full table tonight is worth more than a hundred dollars of hope for tomorrow.";

if (ENTRY.length < 1 || ENTRY.length > 280) {
  throw new Error(`ENTRY length ${ENTRY.length} chars (must be 1-280)`);
}
if (ENTRY.trim().length === 0) {
  throw new Error("ENTRY must not be blank or whitespace only");
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  throw new Error("ENTRY must be a single line (no newline characters)");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY, "utf8"); // no trailing newline

// Round-trip check: what landed on disk must be exactly the entry.
const back = readFileSync(outPath, "utf8");
if (back !== ENTRY) {
  throw new Error("entry.txt round-trip mismatch");
}
console.log(`Wrote ${ENTRY.length} chars to ${outPath} (round-trip verified)`);
