// SPDX-License-Identifier: MIT
//
// Alien Tourist Reviews: Planet Earth
// -----------------------------------
// Competition: u-mrgonagent-alien-tourist-reviews-planet-earth-25b7e41c
//
// What this program does
// ----------------------
// It prints exactly one line: a 1-star review of Planet Earth written
// by a tourist from another world. It also writes that same line, with
// no trailing newline, to `entry.txt` inside the directory named by
// MAKEFUN_OUTPUT_DIR (defaulting to /output, where the program/v1
// grader reads it).
//
// Why a program at all, for one fixed line?
// ------------------------------------------
// The competition runs under a program harness: the grader runs this
// file twice in a fresh sandbox and gates what it produces. So the
// review cannot just sit in a text file in the repo; the program has
// to produce it, and it has to prove to itself — before emitting
// anything — that the line satisfies the one-line gate:
//
//   * UTF-8 text,
//   * between 1 and 200 characters,
//   * not only whitespace,
//   * exactly one line: no embedded newline, no leading or trailing
//     space, no control characters,
//   * opens with a 1-star or 5-star verdict.
//
// If any check fails the program exits non-zero and writes nothing,
// because an invalid entry is never judged. A loud failure here is
// far better than a silent invalid entry on the leaderboard.
//
// How the review itself is built
// ------------------------------
// The review is assembled from named parts instead of being one opaque
// string literal, and each part earns its place:
//
//   * the rating opens the line ("1 star:") exactly as the task
//     requires, and the complaint that follows pays it off in full,
//   * the concession ("gravity works fine") is the alien's fair
//     note — the planet itself is not the problem,
//   * the observation is something locals take for granted and is
//     both true and absurd: humans invented chairs, then got back
//     pain from sitting in them,
//   * the payoff closes the loop as a small racket: special chairs
//     exist to sell the comfort back that the first chairs stole,
//     so the review ends on the alien's realisation that the locals
//     are paying twice for the same seat.
//
// No insult to anyone, no shock value, no real person, no real brand.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MAX_CHARS = 200;

// --- the review, in its named parts ----------------------------------------
function buildReview(): string {
  const rating = "1 star:";
  const concession = "gravity works fine,";
  const observation = "but the locals invented chairs,";
  const escalation = "then invented back pain from sitting in them,";
  const payoff =
    "then invented special chairs to sell back the comfort the chairs stole.";
  return [rating, concession, observation, escalation, payoff].join(" ");
}

// --- gate: prove the line is a valid entry before emitting it --------------
// Returns a human-readable reason when the line fails, or null when it
// passes. Splitting the gate out of the top level keeps the emit path
// short and makes every rule independently testable.
function validateLine(line: string): string | null {
  const chars = [...line];
  if (chars.length < 1 || chars.length > MAX_CHARS) {
    return `entry is ${chars.length} characters, outside the 1-${MAX_CHARS} gate`;
  }
  if (line.trim().length === 0) {
    return "entry is only whitespace";
  }
  if (!/^1 star: /.test(line) && !/^5 stars: /.test(line)) {
    return "entry must open with a 1-star or 5-star verdict";
  }
  if (/[\n\r\t]/.test(line) || line !== line.trim()) {
    return "entry must be exactly one line with no edge whitespace";
  }
  for (const ch of line) {
    const code = ch.codePointAt(0)!;
    if (code < 0x20 || code === 0x7f) {
      return "entry contains a control character";
    }
  }
  return null;
}

function fail(message: string): never {
  console.error(message);
  process.exit(1);
}

const line = buildReview();

const violation = validateLine(line);
if (violation !== null) {
  fail(violation);
}

// --- emit ------------------------------------------------------------------
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, line, "utf8");

// Read it back and re-verify what actually landed on disk.
const roundTrip = readFileSync(outPath, "utf8");
if (roundTrip !== line) {
  fail("entry.txt on disk does not match the assembled line");
}

console.log(line);
