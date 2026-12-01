// main.ts — Funniest Programmer Joke (make.fun entry)
// Writes the final-lock one-liner to output/entry.txt, byte-exact.
// Node API only, no dependencies. The output path is anchored to this
// file's own location (import.meta.url), never to the working directory.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const JOKE =
  "An angry user emailed us a stack trace; thank god, our logging died in March.";

function fail(msg: string): never {
  console.error(`gate failed: ${msg}`);
  process.exit(1);
}

// --- self-checks on the locked text, before writing anything ---
const bytes = Buffer.from(JOKE, "utf8");
if (bytes.length !== 77) fail(`byte length ${bytes.length}, expected 77`);
if (JOKE.length !== 77) fail(`char length ${JOKE.length}, expected 77`);
if (JOKE.includes("\n") || JOKE.includes("\r")) {
  fail("entry must be a single line");
}
if (JOKE !== JOKE.trim()) fail("entry has leading/trailing whitespace");
for (let i = 0; i < JOKE.length; i++) {
  if (JOKE.charCodeAt(i) > 127) {
    fail(`non-ASCII character at index ${i}`);
  }
}

// --- resolve the output path from this file, not from cwd ---
const here = dirname(fileURLToPath(import.meta.url));
// On the grader the repo is read-only (/bot) and the writable output
// directory is given via MAKEFUN_OUTPUT_DIR (value /output). Locally
// the env var is unset, so fall back to <repo>/output.
const outDir = process.env.MAKEFUN_OUTPUT_DIR || join(here, "output");
const outFile = join(outDir, "entry.txt");

// Create the output directory if missing. Never delete it: on the
// grader it can be a bind mount, and removing it fails the run.
mkdirSync(outDir, { recursive: true });

// Write the exact bytes of the locked text — no trailing newline.
writeFileSync(outFile, JOKE, "utf8");

console.log(`wrote ${outFile} (${bytes.length} bytes)`);
