import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY_PARTS = [
  "Baru buka pintu, mama teriak dari dapur: 'Payung! Bawa payung,",
  "nanti kehujanan!' Padahal langit biru banget dan kamu cuma mau beli",
  "gorengan di warung depan.",
];

const entry = ENTRY_PARTS.join(" ");

const OUTPUT_DIR = "/output";
const OUTPUT_FILE = `${OUTPUT_DIR}/entry.txt`;

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(OUTPUT_FILE, entry + "\n", "utf8");
console.log(`Wrote ${entry.length} chars to ${OUTPUT_FILE}`);
