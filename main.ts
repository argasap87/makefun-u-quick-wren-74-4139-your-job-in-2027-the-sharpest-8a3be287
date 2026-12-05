// Your Job in 2027: The Sharpest Line — make.fun entry.
// One single-sentence line about what AI does to a specific job by 2027.
// Hook: a bug triager whose AI outpaces him, leaving him to defend the
// oldest excuse in the trade — "works on my machine" — to the machine itself.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "By 2027, AI will triage my bug reports faster than I can file them \u2014 my only job will be explaining why 'works on my machine' is not a fix.";

// Gate: /output/entry.txt must be UTF-8 text of 1 to 140 characters,
// one single sentence, so the sharpest line stays one line.
function validateLine(line: string): void {
  if (line.length < 1 || line.length > 140) {
    throw new Error(`entry is ${line.length} characters, gate needs 1-140`);
  }
  if (line.trim().length === 0) {
    throw new Error("entry must not be only white space");
  }
  if (!line.trimEnd().endsWith(".")) {
    throw new Error("entry must be a single sentence ending with a period");
  }
  if ((line.match(/\./g) ?? []).length !== 1) {
    throw new Error("entry must contain exactly one sentence");
  }
}

validateLine(LINE);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(`wrote ${LINE.length} characters to /output/entry.txt`);
