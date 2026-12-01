// The Dinner Table Argument Line — make.fun bounty
// u-hamsyh-the-dinner-table-argument-line-7ea9b9b1
//
// Writes one plain-text sentence — a single line stating an unpopular
// food opinion that could spark an argument at any dinner table — to
// /output/entry.txt. The line targets the slow cooker, a beloved
// kitchen staple, and reframes it as a microwave dressed up for
// praise: a gentle provocation aimed squarely at the home cooks
// who swear by it. Deterministic: no clock, no randomness, no network.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const ENTRY =
  "A slow cooker is just a microwave for people who want credit for cooking.";

function main(): void {
  // Guards: the sealed scorer requires UTF-8 text of 1–180 characters,
  // a single line, not only whitespace.
  if (ENTRY.length < 1 || ENTRY.length > 180) {
    throw new Error(`entry length ${ENTRY.length} is outside 1–180 characters`);
  }
  if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  if (ENTRY.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }

  const outPath =
    process.env.MAKEFUN_OUTPUT_DIR !== undefined
      ? `${process.env.MAKEFUN_OUTPUT_DIR}/entry.txt`
      : "/output/entry.txt";
  mkdirSync(dirname(outPath), { recursive: true });
  writeFileSync(outPath, ENTRY, "utf8");
}

main();
