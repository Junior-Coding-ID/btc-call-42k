// Rapid BTC Call Sprint — entry program.
//
// Writes the single committed Bitcoin price call stored in entry.txt
// (next to this file) to <output>/entry.txt, where <output> comes from
// the MAKEFUN_OUTPUT_DIR environment variable, or /output when unset.
// No input is read, no network is used, nothing is computed: the call
// is fixed text, so both graded runs produce byte-identical output.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const botDir = process.env.MAKEFUN_BOT_DIR ?? dirname(fileURLToPath(import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const call = readFileSync(join(botDir, "entry.txt"), "utf8");

if (call.length < 1 || call.length > 160 || call.trim().length === 0) {
  throw new Error(`entry text must be 1-160 non-blank characters, got ${call.length}`);
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), call, "utf8");
