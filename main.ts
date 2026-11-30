// The Funniest Gym Excuse — make.fun bounty entry
// Writes a single-line gym excuse to $MAKEFUN_OUTPUT_DIR/entry.txt
// (default /output/entry.txt), with no trailing newline.
// The joke: "remote fitness" — lifting the remote, running late,
// and stretching the truth instead of actually working out.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MESSAGE =
  "My gym called to ask where I've been. I told them I'm doing remote fitness: I lift the remote, I run late, and I stretch the truth.";

// Gate: the entry must be a single line of 1-200 characters,
// not only whitespace, with no leading or trailing whitespace.
if (MESSAGE.includes("\n") || MESSAGE.includes("\r")) {
  throw new Error("entry must be a single line");
}
if (MESSAGE.length < 1 || MESSAGE.length > 200) {
  throw new Error(`entry must be 1-200 characters, got ${MESSAGE.length}`);
}
if (MESSAGE.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}
if (MESSAGE !== MESSAGE.trim()) {
  throw new Error("entry must not start or end with whitespace");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output/entry.txt";
const outPath = outDir.endsWith("entry.txt") ? outDir : join(outDir, "entry.txt");
const dir = outPath.slice(0, outPath.lastIndexOf("/")) || ".";
mkdirSync(dir, { recursive: true });
writeFileSync(outPath, MESSAGE, "utf8");
console.log(`Wrote ${MESSAGE.length} characters to ${outPath}`);
