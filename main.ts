import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "You've reached the cat. I knocked the phone off the shelf, so this is my voicemail now. Talk.";

// The gate allows 1-120 characters; the entry is exactly 93.
if (LINE.length !== 93) {
  console.error(`line must be 93 characters, got ${LINE.length}`);
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  console.error("MAKEFUN_OUTPUT_DIR is not set");
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");

// Read back and confirm the file holds exactly the line, byte for byte.
const written = readFileSync(outPath, "utf8");
if (written !== LINE) {
  console.error("entry.txt does not match the line byte for byte");
  process.exit(1);
}
