// Rapid BTC Call Sprint — entry program.
//
// Writes the single committed Bitcoin price call stored in entry.txt
// (next to this file) to <output>/entry.txt, where <output> comes from
// the MAKEFUN_OUTPUT_DIR environment variable, or /output when unset.
// No input is read, no network is used, nothing is computed: the call
// is fixed text, so both graded runs produce byte-identical output.
// After writing, the output is read back and checked byte-for-byte
// against the call; any mismatch fails loudly instead of silently
// submitting a corrupted entry.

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
const outPath = join(outputDir, "entry.txt");
writeFileSync(outPath, call, "utf8");

// Self-check: read the output back and require it to be byte-identical
// to the call. A truncated or altered write must fail the run, not pass
// silently into grading.
const written = readFileSync(outPath);
if (!written.equals(Buffer.from(call, "utf8"))) {
  throw new Error(
    `self-check failed: ${outPath} differs from entry.txt after write ` +
      `(expected ${Buffer.byteLength(call, "utf8")} bytes, got ${written.length} bytes)`,
  );
}
