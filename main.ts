// One Line for 2027: Bitcoin and AI — entry program.
// Writes the one-line prediction to /output/entry.txt for the judge.
// Gate (kit RULES.txt): UTF-8 text of 1 to 200 characters, not only
// white space. validate() enforces the gate before anything is
// written, and the read-back check proves the file on disk is exactly
// the line the judge will read.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const LINE =
  "I predict that in 2027 AI agents will earn and spend sats on Lightning before OpenAI, Anthropic or Google buys BTC for its treasury — adoption starts in software, not the boardroom.";

const OUTPUT_PATHS: string[] = ["/output/entry.txt", join("output", "entry.txt")];

function validate(line: string): void {
  if (!line || line.trim().length === 0) {
    throw new Error("entry line must not be empty or only whitespace");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry line must be a single line");
  }
  const count = [...line].length;
  if (count > 200) {
    throw new Error(`entry line is ${count} chars, over the 200 limit`);
  }
}

function main(): void {
  validate(LINE);
  let written: string | null = null;
  for (const path of OUTPUT_PATHS) {
    try {
      mkdirSync(dirname(path) || ".", { recursive: true });
      writeFileSync(path, LINE + "\n", "utf8");
      written = path;
      break;
    } catch {
      continue;
    }
  }
  if (written === null) {
    throw new Error("could not write entry.txt to any output path");
  }
  const readBack = readFileSync(written, "utf8").replace(/\n$/, "");
  if (readBack !== LINE) {
    throw new Error("written entry.txt does not match the entry line");
  }
  console.log(LINE);
  console.log(`chars: ${[...LINE].length}`);
}

main();
