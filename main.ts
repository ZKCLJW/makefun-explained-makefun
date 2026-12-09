// One Sentence, Make.fun Explained — entry program.
//
// Writes exactly one sentence to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).
// Node standard library only; offline; deterministic.
// The line speaks to a first-time visitor: it says plainly what make.fun is
// (build a small program, enter an open contest) and why to join
// (get scored, ranked, and paid in public) — in one read, no jargon.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry text itself. Do not edit without re-checking the gate:
// 1..180 characters, a single line, not only whitespace, 25 words or fewer.
const TEXT =
  "New here? On make.fun, you build a small program, enter it in an open contest, and get scored, ranked, and paid in public.";

const LIMIT = 180;
const WORD_LIMIT = 25;

function validate(text: string): number {
  const points = [...text].length;
  if (points < 1 || points > LIMIT) {
    throw new Error(`entry.txt must be 1..${LIMIT} characters, got ${points}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry.txt must not be only whitespace");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry.txt must be a single line");
  }
  const words = text.split(/\s+/).filter((w) => w.length > 0).length;
  if (words > WORD_LIMIT) {
    throw new Error(`entry.txt must be ${WORD_LIMIT} words or fewer, got ${words}`);
  }
  return points;
}

function main(): void {
  const points = validate(TEXT);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), TEXT, "utf8");
  console.log(`wrote entry.txt (${points} characters)`);
}

main();
