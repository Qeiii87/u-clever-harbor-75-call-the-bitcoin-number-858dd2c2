// Call the Bitcoin number — one price, one reason.
// Writes the entry text to <outputDir>/entry.txt and validates the gate
// (1-280 characters, single line, not only whitespace) before writing.
// Grounded 6 Dec 2026 ~00:55 UTC: BTC ~$43,200, down ~28% on the week
// from the $59,640 high (3 Dec) to the $42,000 low (4 Dec), with the low
// tested again in the 00:00 UTC hour on 6 Dec ($41,988) and every bounce
// since stalling below $45,900.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

function buildEntry(): string {
  const priceCall =
    "Bitcoin is $41,850 at 00:00 UTC on 8 December 2026.";
  const reasoning =
    "After the 28% weekly slide from $59,640 to the twice-tested $42,000 low, " +
    "sellers press the low again as each bounce stalls below $45,900, " +
    "and the double bottom gives way.";
  return [priceCall, reasoning].join(" ");
}

const ENTRY = buildEntry();

const MIN_LENGTH = 1;
const MAX_LENGTH = 280;

function validateGate(text: string): void {
  if (text.length < MIN_LENGTH || text.length > MAX_LENGTH) {
    throw new Error(
      `Gate violation: entry must be ${MIN_LENGTH}-${MAX_LENGTH} characters, got ${text.length}.`,
    );
  }
  if (text.trim().length === 0) {
    throw new Error("Gate violation: entry must not be only whitespace.");
  }
  if (text !== text.trim()) {
    throw new Error("Gate violation: entry must not have leading or trailing whitespace.");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("Gate violation: entry must be a single line.");
  }
}

function main(): void {
  validateGate(ENTRY);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, ENTRY, "utf8");
  // Read-back self-check: the file on disk must be byte-identical to ENTRY.
  const written = readFileSync(outPath, "utf8");
  if (written !== ENTRY) {
    throw new Error("Verification failed: entry.txt content does not match ENTRY.");
  }
  console.log(`Wrote ${ENTRY.length} characters to ${outPath}`);
}

main();
