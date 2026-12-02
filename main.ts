// Sell Sunscreen to a Vampire — make.fun program/v1 entry.
// Writes exactly one line (<= 199 chars) to /output/entry.txt.
// Deterministic: no input, no network, no randomness, no time.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Angle: immortal is not invincible — one bottle buys the vampire his first beach day.
const LINE =
  "You're immortal, vampire, not invincible \u2014 one bottle of sunscreen and eternity finally gets a beach day.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
