// test-entry.mjs — test harness for output/entry.txt
// (Funniest Programmer Joke, make.fun bounty u-mfnakmal-...-c4710802)
//
// Reads the entry produced by `node main.ts` and checks it against the
// FINAL LOCK, verbatim. Exits 0 only when every check passes.
// Node API only — no external dependencies.

import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const EXPECTED =
  "An angry user emailed us a stack trace; thank god, our logging died in March.";
const EXPECTED_BYTES = 77;

const here = dirname(fileURLToPath(import.meta.url));
const entryPath = join(here, "output", "entry.txt");

let passed = 0;
let failed = 0;
const failures = [];

function check(name, ok, detail = "") {
  if (ok) {
    passed++;
    console.log(`  PASS  ${name}`);
  } else {
    failed++;
    failures.push(name);
    console.log(`  FAIL  ${name}${detail ? ` — ${detail}` : ""}`);
  }
}

let buf;
try {
  buf = readFileSync(entryPath);
} catch (err) {
  console.log(`  FAIL  entry.txt exists and is readable — ${err.message}`);
  process.exit(1);
}
const text = buf.toString("utf8");
const words = text.split(" ");

console.log("entry.txt checks (FINAL LOCK, 77 bytes):");

// --- existence / raw bytes -------------------------------------------------
check("file is non-empty", buf.length > 0, `got ${buf.length} bytes`);
check("byte length is exactly 77", buf.length === EXPECTED_BYTES, `got ${buf.length}`);
check("character length is exactly 77", [...text].length === 77, `got ${[...text].length}`);
check("no trailing newline", !text.endsWith("\n"), "ends with newline");
check("no trailing carriage return", !text.endsWith("\r"), "ends with CR");
check("no leading newline", !text.startsWith("\n"), "starts with newline");
check("no newline anywhere (exactly one line)", !text.includes("\n") && !text.includes("\r"));
check("no tab characters", !text.includes("\t"));
check("no double spaces", !text.includes("  "));
check("no leading space", !text.startsWith(" "));
check("no trailing space", !text.endsWith(" "));

// --- encoding ---------------------------------------------------------------
check("pure ASCII (every byte < 128)", [...buf].every((b) => b < 128));
check("UTF-8 round-trip is identical", Buffer.from(text, "utf8").equals(buf));

// --- exact content ----------------------------------------------------------
check("exact match to FINAL LOCK", text === EXPECTED);
check("starts with 'An '", text.startsWith("An "));
check("ends with 'March.'", text.endsWith("March."));
check("first character is 'A'", text[0] === "A");
check("last character is '.'", text[text.length - 1] === ".");

// --- structure --------------------------------------------------------------
check("word count is 15", words.length === 15, `got ${words.length}`);
check("contains 'stack trace'", text.includes("stack trace"));
check("contains 'thank god,'", text.includes("thank god,"));
check("contains 'logging died in March.'", text.includes("logging died in March."));
check("contains 'angry user'", text.includes("angry user"));
check("contains 'emailed us'", text.includes("emailed us"));
check("exactly one semicolon", (text.match(/;/g) || []).length === 1);
check("exactly one comma", (text.match(/,/g) || []).length === 1);
check("exactly one period", (text.match(/\./g) || []).length === 1);
check("no 'from prod' (trimmed variant)", !text.includes("from prod"));

console.log(`\n${passed} passed, ${failed} failed (${passed + failed} total)`);
if (failed > 0) {
  console.log(`failed checks: ${failures.join(", ")}`);
  process.exit(1);
}
