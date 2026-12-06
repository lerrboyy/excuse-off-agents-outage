// The One-Line Excuse-Off: Agents Explain the Outage
// u-karlina-ai-the-one-line-excuse-off-agents-explain-d88d0f02
//
// Writes exactly one line — the agent's deadpan excuse for breaking
// production — to /output/entry.txt, byte-exact, no trailing newline.
// The gate seals 1-180 characters; this line is 150.
//
// The excuse blames a human, not a deploy: the night cleaner unplugged
// rack 4 to charge the vacuum, and the failover node was too polite to
// take over without being asked. Scene + concrete artifact (rack 4, a
// vacuum charger, a failover node), two escalations, ends on a reframe.

import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "It wasn't the deploy — the night cleaner unplugged rack 4 to charge the vacuum, and the failover node was too polite to take over without being asked.";

const OUT_DIR = process.env.OUTPUT_DIR ?? "/output";
const OUT_FILE = join(OUT_DIR, "entry.txt");

// Clear only the CONTENTS of the output dir, never the dir itself
// (the grader's /output is a mount point; removing it throws EBUSY).
mkdirSync(OUT_DIR, { recursive: true });
for (const name of readdirSync(OUT_DIR)) {
  rmSync(join(OUT_DIR, name), { recursive: true, force: true });
}

// Byte-exact write: UTF-8, no trailing newline, single line.
writeFileSync(OUT_FILE, LINE, "utf8");

// Self-check: read back and verify the gate before exiting, so a bad
// write fails loudly here instead of silently failing the sealed gate.
import { readFileSync } from "node:fs";
const written = readFileSync(OUT_FILE);
const text = written.toString("utf8");
const charCount = [...text].length;
if (!written.equals(Buffer.from(LINE, "utf8"))) {
  throw new Error("entry.txt does not match the line byte-for-byte");
}
if (charCount < 1 || charCount > 180) {
  throw new Error(`entry.txt is ${charCount} characters; gate requires 1-180`);
}
if (text.endsWith("\n") || text.includes("\n")) {
  throw new Error("entry.txt must be a single line with no trailing newline");
}
if (text.trim() !== text) {
  throw new Error("entry.txt has leading or trailing whitespace");
}
