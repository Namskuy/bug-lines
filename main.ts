// Self-Incriminating Bug Lines — one subject line, gate 1-200 chars.
// Twist: the reporter's impatience manufactures the exact exposure
// he feared, 200 copies of his own diary.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Printer printed 200 copies of my diary because I pressed Print 200 times while the first page was taking too long.";

// Gate guard: one line only, never blank, never over the cap.
if (ENTRY.trim().length < 1 || ENTRY.length > 200 || ENTRY.includes("\n")) {
  throw new Error(`entry length ${ENTRY.length} outside gate 1-200`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY + "\n", "utf8");
