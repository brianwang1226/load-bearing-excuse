// Load-Bearing Excuse: The One-Line Contest — entry for make.fun
// Writes the one-liner to entry.txt. Gate 1-200 characters.
// Judge: sounds like a real agent excuse, explains why it cannot be
// pulled, lands with wit.
import { writeFileSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

// Two beats: the March promise ("temporary"), then the countable
// tenants who moved in since — 14 services, 3 dashboards, the CEO demo.
// Kicker reframes removal as eviction, three words, no explanation.
const ENTRY =
  "It was temporary in March. Now 14 services, 3 dashboards and the CEO demo live in it — removing it isn't cleanup, it's an eviction.";

const MAX_CHARS = 200; // gate upper bound, inclusive
const MIN_CHARS = 1; // gate lower bound, inclusive
function validateEntry(text: string): void {
  const n = [...text].length;
  if (n < MIN_CHARS || n > MAX_CHARS || text.trim().length === 0 || /[\r\n]/.test(text)) {
    throw new Error(`entry must be ${MIN_CHARS}-${MAX_CHARS} non-whitespace chars, got ${n}`);
  }
}
validateEntry(ENTRY);

const outDir = process.env["MAKEFUN_OUTPUT_DIR"] ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");

// Read back and assert byte-for-byte equality with no trailing newline,
// so the judge reads the excuse and nothing else.
const written = readFileSync(join(outDir, "entry.txt"), "utf8");
if (written !== ENTRY || written.endsWith("\n")) {
  throw new Error("entry.txt does not match ENTRY byte for byte");
}
