// main.ts — Funniest Programmer Joke (make.fun bounty u-mfnakmal-...-c4710802)
//
// Writes the final-lock one-liner to output/entry.txt, exactly as locked:
//   "An angry user emailed us a stack trace; thank god, our logging died in March."
// 77 characters / 77 bytes UTF-8, one line, pure ASCII, no trailing newline.
//
// Node API only — no external dependencies. Erasable TypeScript only,
// so it runs directly with `node main.ts` (Node >= 23.6).

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// ---------------------------------------------------------------------------
// The entry — FINAL LOCK, verbatim. Do not edit a single character.
// ---------------------------------------------------------------------------
const JOKE: string =
  "An angry user emailed us a stack trace; thank god, our logging died in March.";

const EXPECTED_BYTES: number = 77;
const EXPECTED_CHARS: number = 77;

// ---------------------------------------------------------------------------
// Self-check: the gate the bounty enforces (entry.txt UTF-8, 1-140 chars,
// one line, a programming joke, not whitespace-only).
// Any failure aborts with a non-zero exit before anything is written.
// ---------------------------------------------------------------------------
function fail(message: string): never {
  console.error(`SELF-CHECK FAILED: ${message}`);
  process.exit(1);
}

const encoded: Buffer = Buffer.from(JOKE, "utf8");

if (encoded.length !== EXPECTED_BYTES) {
  fail(`byte length is ${encoded.length}, expected ${EXPECTED_BYTES}`);
}
if ([...JOKE].length !== EXPECTED_CHARS) {
  fail(`character length is ${[...JOKE].length}, expected ${EXPECTED_CHARS}`);
}
if (JOKE.includes("\n") || JOKE.includes("\r")) {
  fail("entry must be exactly one line");
}
if (JOKE.trim() !== JOKE) {
  fail("entry must not have leading or trailing whitespace");
}
if (JOKE.length === 0) {
  fail("entry must not be empty or whitespace-only");
}
for (let i = 0; i < encoded.length; i++) {
  if (encoded[i] >= 128) {
    fail(`non-ASCII byte ${encoded[i]} at offset ${i}`);
  }
}

// ---------------------------------------------------------------------------
// Write output/entry.txt next to this script, byte-exact, no trailing newline.
// ---------------------------------------------------------------------------
const here: string = dirname(fileURLToPath(import.meta.url));
const outDir: string = join(here, "output");
const outFile: string = join(outDir, "entry.txt");

mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, encoded);

console.log(`wrote ${outFile} (${encoded.length} bytes, 1 line, ASCII)`);
