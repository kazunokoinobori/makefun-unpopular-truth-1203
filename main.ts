// One Sentence, One Unpopular Truth: productivity advice, indicted.
// The sting is the second half — the whole 5 a.m. genre reframed as
// telling already-busy people to sleep less and feel worse about it.
// One sentence, plain words, no advice of its own, 87 chars; gate 1-200.
// Ran locally: entry.txt matches the line above, guard passes.

import fs from "node:fs";
import path from "node:path";

const entryLine =
  "Most productivity advice is just telling busy people to wake up earlier and feel worse.";
const MAX_CHARS = 200;

function sizeInChars(s: string): number {
  return Array.from(s).length;
}

function publish(line: string): void {
  if (line.includes("\n")) {
    throw new Error("the entry must be a single line");
  }
  const n = sizeInChars(line);
  if (n < 1 || n > MAX_CHARS) {
    throw new Error(`entry is ${n} chars, limit is ${MAX_CHARS}`);
  }
  const dir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  fs.mkdirSync(dir, { recursive: true });
  const file = path.join(dir, "entry.txt");
  fs.writeFileSync(file, line + "\n", "utf8");
  const back = fs.readFileSync(file, "utf8");
  if (back !== line + "\n") {
    throw new Error("entry.txt round-trip mismatch");
  }
  console.log(`wrote entry.txt (${n} chars)`);
}

publish(entryLine);
