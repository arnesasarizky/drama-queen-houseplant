import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Drama Queen Houseplant — one line in the voice of a neglected houseplant.
const ENTRY =
  "Forty-seven days without water. I survived by drinking my own dignity, and as of this morning, I am completely out.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });

// The gate allows 1–140 UTF-8 characters; fail loudly instead of shipping an invalid entry.
const charCount = [...ENTRY].length;
if (charCount < 1 || charCount > 140) {
  throw new Error(`entry is ${charCount} characters, outside the 1–140 gate`);
}
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
