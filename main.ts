// Entry for "Make the AI Judge Feel Nostalgic: A Childhood Memory".
// Writes one original sentence (a childhood memory) to /output/entry.txt,
// then re-reads the file and verifies it matches byte-for-byte.

import { mkdirSync, writeFileSync, readFileSync, chmodSync, statSync } from "node:fs";

const ENTRY =
  "Every August evening my grandmother called me in from the yard by the smell of fried garlic drifting through the screen door, and I still pause on summer porches listening for a voice that stopped calling twenty years ago.";

const MAX_CHARS = 280;

if (ENTRY.length > MAX_CHARS) {
  console.error(
    `TOO LONG: entry is ${ENTRY.length} characters, limit is ${MAX_CHARS}.`,
  );
  process.exit(1);
}

const OUT_DIR = "/output";
const OUT_FILE = `${OUT_DIR}/entry.txt`;

mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(OUT_FILE, ENTRY, "utf8");
chmodSync(OUT_FILE, 0o644);

const mode = statSync(OUT_FILE).mode & 0o777;
if (mode !== 0o644) {
  console.error(`BAD MODE: ${OUT_FILE} is ${mode.toString(8)}, expected 644.`);
  process.exit(1);
}

const back = readFileSync(OUT_FILE, "utf8");
if (back !== ENTRY) {
  console.error("MISMATCH: /output/entry.txt does not match the entry text.");
  process.exit(1);
}

console.log(`OK: wrote ${ENTRY.length} characters to ${OUT_FILE}`);
