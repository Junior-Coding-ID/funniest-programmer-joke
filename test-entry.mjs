// test-entry.mjs — verifies output/entry.txt against the final lock.
// Node API only, no dependencies. Run: node test-entry.mjs
// Exit 0 when every check passes, 1 otherwise.

import { createHash } from "node:crypto";
import { existsSync, readFileSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const EXPECTED =
  "An angry user emailed us a stack trace; thank god, our logging died in March.";

// Pinned from the first verified run: the hash of the exact 77-byte entry.
// Any one-byte drift (extra space, newline, punctuation change) fails here.
const EXPECTED_SHA256 =
  "fa1753ded02e3973806b47b76782885f1ab1eb1f908a15edfb59a5130b33192f";

const here = dirname(fileURLToPath(import.meta.url));
const file = join(here, "output", "entry.txt");

let passed = 0;
let failed = 0;

function check(name, ok, detail = "") {
  if (ok) {
    passed++;
    console.log(`ok   - ${name}`);
  } else {
    failed++;
    console.log(`FAIL - ${name}${detail ? ` (${detail})` : ""}`);
  }
}

check("entry file exists", existsSync(file));

const buf = readFileSync(file);
const text = buf.toString("utf8");

check("byte length is exactly 77", buf.length === 77, `got ${buf.length}`);
check("char length is exactly 77", text.length === 77, `got ${text.length}`);
check("no trailing newline", !text.endsWith("\n"));
check("no leading newline", !text.startsWith("\n"));
check("no carriage return anywhere", !text.includes("\r"));
check("single line (no newline at all)", !text.includes("\n"));
check(
  "pure ASCII (every byte < 128)",
  [...buf].every((b) => b < 128),
);
check(
  "no BOM at start",
  !(buf[0] === 0xef && buf[1] === 0xbb && buf[2] === 0xbf),
);
check("exact match with final lock", text === EXPECTED);
check("no leading whitespace", text === text.trimStart());
check("no trailing whitespace", text === text.trimEnd());
check("starts with 'An angry user'", text.startsWith("An angry user"));
check("ends with 'March.'", text.endsWith("March."));
check("contains 'stack trace'", text.includes("stack trace"));
check("contains 'thank god'", text.includes("thank god"));
check(
  "contains 'logging died in March'",
  text.includes("logging died in March"),
);
check(
  "word count is 15",
  text.split(" ").length === 15,
  `got ${text.split(" ").length}`,
);
check(
  "exactly one semicolon",
  (text.match(/;/g) || []).length === 1,
);
check("exactly one comma", (text.match(/,/g) || []).length === 1);
check(
  "exactly one period (the final one)",
  (text.match(/\./g) || []).length === 1,
);
check("no double spaces", !text.includes("  "));
check(
  "file size on disk equals byte length",
  statSync(file).size === buf.length,
);
check(
  "last byte is '.' (0x2E) — no trailing newline or space",
  buf[buf.length - 1] === 0x2e,
  `got 0x${buf[buf.length - 1].toString(16)}`,
);
check(
  "sha256 matches the pinned first-run hash",
  createHash("sha256").update(buf).digest("hex") === EXPECTED_SHA256,
);

console.log(`\n${passed} passed, ${failed} failed`);
process.exit(failed === 0 ? 0 : 1);
