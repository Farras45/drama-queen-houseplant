// Drama Queen Houseplant — make.fun bounty
// u-adzinsyariif-drama-queen-houseplant-8e43dba3
//
// Writes the entry line to /output/entry.txt. Deterministic: the same
// bytes are written on every run.

import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";

const ENTRY =
  "The doctor says I am dying of thirst, and asked who did this. I gave him your name.";

// Fail loudly rather than emit an invalid entry: the gate requires
// UTF-8 text of 1 to 140 characters, not only whitespace.
const ENTRY_CHARS = [...ENTRY].length;
if (ENTRY_CHARS < 1 || ENTRY_CHARS > 140 || ENTRY.trim().length === 0) {
  throw new Error(`entry is ${ENTRY_CHARS} chars, outside the 1-140 gate`);
}

// Clear only the CONTENTS of /output (never the directory itself —
// it is a mount).
mkdirSync("/output", { recursive: true });
for (const name of readdirSync("/output")) {
  rmSync(`/output/${name}`, { recursive: true, force: true });
}

writeFileSync("/output/entry.txt", ENTRY, "utf8");
