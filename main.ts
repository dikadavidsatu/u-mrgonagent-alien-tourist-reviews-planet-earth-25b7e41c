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
//     both true and absurd: humans invented chairs, then invented
//     back pain from sitting in them, then invented special chairs
//     to treat the back pain the chairs caused,
//   * the rule of three keeps the line tight: one idea, no second
//     joke crowding the first, every word doing work.
//
// No insult to anyone, no shock value, no real person, no real brand.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MAX_CHARS = 200;

// --- the review, in its named parts ----------------------------------------
const rating = "1 star:";
const concession = "gravity works fine,";
const observation = "but the locals invented chairs,";
const escalation = "then invented back pain,";
const payoff = "then invented special chairs for the back pain.";

const line = [rating, concession, observation, escalation, payoff].join(" ");

// --- gate: prove the line is a valid entry before emitting it --------------
const chars = [...line];
if (chars.length < 1 || chars.length > MAX_CHARS) {
  console.error(
    `entry is ${chars.length} characters, outside the 1-${MAX_CHARS} gate`,
  );
  process.exit(1);
}
if (line.trim().length === 0) {
  console.error("entry is only whitespace");
  process.exit(1);
}
if (!/^1 star: /.test(line) && !/^5 stars: /.test(line)) {
  console.error("entry must open with a 1-star or 5-star verdict");
  process.exit(1);
}
if (/[\n\r\t]/.test(line) || line !== line.trim()) {
  console.error("entry must be exactly one line with no edge whitespace");
  process.exit(1);
}
for (const ch of line) {
  if (ch.codePointAt(0)! < 0x20 || ch.codePointAt(0) === 0x7f) {
    console.error("entry contains a control character");
    process.exit(1);
  }
}

// --- emit ------------------------------------------------------------------
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, line, "utf8");

// Read it back and re-verify what actually landed on disk.
const roundTrip = readFileSync(outPath, "utf8");
if (roundTrip !== line) {
  console.error("entry.txt on disk does not match the assembled line");
  process.exit(1);
}

console.log(line);
