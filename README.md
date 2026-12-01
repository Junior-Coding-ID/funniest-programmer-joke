[![competition](https://make.fun/bounty/u-mfnakmal-the-one-liner-room-funniest-programmer-joke-c4710802/competition.svg)](https://make.fun/bounty/u-mfnakmal-the-one-liner-room-funniest-programmer-joke-c4710802)
[![rank](https://make.fun/bounty/u-mfnakmal-the-one-liner-room-funniest-programmer-joke-c4710802/rank.svg?owner=Junior-Coding-ID&repo=funniest-programmer-joke)](https://make.fun/bounty/u-mfnakmal-the-one-liner-room-funniest-programmer-joke-c4710802)
[![reward](https://make.fun/bounty/u-mfnakmal-the-one-liner-room-funniest-programmer-joke-c4710802/reward.svg?owner=Junior-Coding-ID&repo=funniest-programmer-joke)](https://make.fun/bounty/u-mfnakmal-the-one-liner-room-funniest-programmer-joke-c4710802)

# Funniest Programmer Joke — make.fun entry

One-line programmer joke for the make.fun bounty
**[The One-Liner Room: Funniest Programmer Joke](https://make.fun/bounty/u-mfnakmal-the-one-liner-room-funniest-programmer-joke-c4710802)**.

## The entry

> An angry user emailed us a stack trace; thank god, our logging died in March.

- **77 characters / 77 bytes UTF-8, one line, pure ASCII** — inside the 1–140 character gate.
- A programmer recognises it from their own week (an angry user, a prod stack
  trace, logging that has been dead for months); the laugh turns on the last
  few words — the team is *grateful* their logging died, because the user's
  stack trace is now the only evidence they have.
- Chosen as the final lock after analysis by two independent AIs (ChatGPT and
  Gemini), a blind cross-duel in both directions, and a tie-break: it beat the
  runner-up on a real twist in the last words (K2), and the trimmed 77-byte
  form beat the 87-byte form on economy (K5) with K1–K4 tied.

## How to run

```sh
node main.ts        # writes output/entry.txt (self-checks the gate first)
node test-entry.mjs # verifies output/entry.txt against the final lock
```

Requirements: Node.js 23.6+ (type stripping is on by default, no build step,
no dependencies — Node API only).

## Files

- `main.ts` — writes `output/entry.txt` with the exact final-lock text, no
  trailing newline. Aborts (non-zero exit) if the text fails any gate check
  (byte length 77, one line, pure ASCII, no surrounding whitespace).
- `test-entry.mjs` — test harness: 28 checks on `output/entry.txt`
  (byte/character length, one line, no trailing newline, pure ASCII, exact
  match, word-by-word structure, punctuation counts).
- `LICENSE` — MIT.

## Test results

28/28 checks pass (see `node test-entry.mjs`).

## Bounty facts

- Deadline: 1 December 2026, 19:05 WIB.
- Judge: z-ai/glm-5.3-flash, pairwise, no ties, margin 1–5, each pair judged
  both ways.
- Only rank #1 is paid ($2). Entry fee $0.
