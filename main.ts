import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

// One Line, No Deadline Met — a single-line joke excusing a missed deadline.
// The entry: exactly one line, 113 characters, written byte-for-byte to
// /output/entry.txt with no trailing newline, per the kit contract
// (gate: UTF-8 text of 1 to 200 characters, not only white space).

const OUTPUT_DIR = "/output";
const OUTPUT_FILE = "entry.txt";
const MIN_CHARS = 1;
const MAX_CHARS = 200;

function buildLine(): string {
  const parts = [
    "I treated the deadline like a gym membership:",
    "paid in full, showed up never,",
    "and acted surprised when it expired.",
  ];
  return parts.join(" ");
}

function resolveOutputPath(): string {
  return join(OUTPUT_DIR, OUTPUT_FILE);
}

function checkLength(line: string): void {
  if (line.length < MIN_CHARS || line.length > MAX_CHARS) {
    throw new Error(
      `Entry must be ${MIN_CHARS}-${MAX_CHARS} characters, got ${line.length}`,
    );
  }
  if (line.trim().length === 0) {
    throw new Error("Entry must not be only white space");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("Entry must be exactly one line");
  }
}

function writeEntry(line: string, outputPath: string): void {
  mkdirSync(dirname(outputPath), { recursive: true });
  writeFileSync(outputPath, line, "utf8");
}

function verifyEntry(line: string, outputPath: string): void {
  const written = readFileSync(outputPath, "utf8");
  if (written !== line) {
    throw new Error("Written output does not match the entry line");
  }
}

function main(): void {
  const line = buildLine();
  checkLength(line);
  const outputPath = resolveOutputPath();
  writeEntry(line, outputPath);
  verifyEntry(line, outputPath);
  process.stdout.write(line);
}

main();
