// SPDX-License-Identifier: MIT
// Pitch a Game in One Line — make.fun bounty u-shino-pitch-a-game-in-one-line-a0014c57
// The program writes one pitch line (1-140 characters) to <output>/entry.txt.
// Deterministic: the same bytes on every run, no network, no input, no secrets.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The pitch. Why this line:
// - It names the game (Tidekeeper) and its hook in one breath.
// - Original premise: the tide itself is the antagonist, and the kingdom is
//   made of sand, so every night's erasure is the game, not a fail state.
// - Clear on a first read: build by day, lose it by night, rebuild by dawn.
// - It conjures a moment of play: sifting shells, driftwood and sea-glass
//   at first light to raise the walls again before the next tide.
export const PITCH =
  "Tidekeeper: each night the tide erases your sandcastle kingdom, and by dawn you rebuild it from shells, driftwood, and sea-glass.";

// The sealed gate: /output/entry.txt must be UTF-8 text of 1 to 140
// characters, not only white space.
export const GATE_MIN_CHARS = 1;
export const GATE_MAX_CHARS = 140;

export function validatePitch(line: string): void {
  if (line.length < GATE_MIN_CHARS || line.length > GATE_MAX_CHARS) {
    throw new Error(
      `pitch must be ${GATE_MIN_CHARS}-${GATE_MAX_CHARS} characters, got ${line.length}`,
    );
  }
  if (line.trim().length === 0) {
    throw new Error("pitch must not be only white space");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("pitch must be a single line");
  }
}

// The grading sandbox writes to /output; a local run can point elsewhere
// with MAKEFUN_OUTPUT_DIR so the repository stays clean.
export function resolveOutputDir(): string {
  return process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
}

export function main(): string {
  validatePitch(PITCH);
  const dir = resolveOutputDir();
  mkdirSync(dir, { recursive: true });
  const path = join(dir, "entry.txt");
  // No trailing newline: the gate counts characters, so the file holds
  // exactly the pitch, nothing more.
  writeFileSync(path, PITCH, "utf8");
  // verifyWritten: read the file back and prove it is byte-for-byte the
  // pitch, so a partial write or stray newline can never slip through.
  const written = readFileSync(path, "utf8");
  if (written !== PITCH) {
    throw new Error(
      `entry.txt mismatch: wrote ${PITCH.length} chars, read back ${written.length}`,
    );
  }
  validatePitch(written);
  return path;
}

const out = main();
console.log(`wrote ${PITCH.length} chars to ${out}`);
console.log(PITCH);
