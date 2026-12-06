// What You'd Do With Your Last $100 — make.fun bounty entry
// Single-line entry (max 280 chars, no newline), written to entry.txt.

import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

export const ENTRY =
  "I'd spend my last $100 on rice, eggs, and cooking oil to fill my family's kitchen, because a full table tonight is worth more than a hundred dollars of hope for tomorrow.";

if (ENTRY.length > 280) {
  throw new Error(`ENTRY too long: ${ENTRY.length} chars (max 280)`);
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  throw new Error("ENTRY must be a single line (no newline characters)");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8"); // no trailing newline
console.log(`Wrote ${ENTRY.length} chars to ${join(outDir, "entry.txt")}`);
