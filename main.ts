// Call the Bitcoin number — entry program (Node 22, no dependencies).
// Writes one Bitcoin price call for 00:00 UTC on 8 December 2026
// to <MAKEFUN_OUTPUT_DIR>/entry.txt.
import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// The call: a definite number for 00:00 UTC on 8 December 2026,
// plus one sentence of causal reasoning.
const ENTRY =
  "Bitcoin prints $41,850 at 00:00 UTC on 8 December 2026 " +
  "as year-end profit-taking meets thin December liquidity, " +
  "and the break below $45,000 triggers stop-loss cascades " +
  "that carry price to the $41,850 support shelf.";

function main(): void {
  mkdirSync(OUTPUT_DIR, { recursive: true });
  const target = join(OUTPUT_DIR, "entry.txt");
  writeFileSync(target, ENTRY, "utf8");
}

main();
