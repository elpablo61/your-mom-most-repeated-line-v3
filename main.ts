import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY_PARTS = [
  "Baru buka pintu, mama teriak dari dapur: 'Payung! Bawa payung,",
  "nanti kehujanan!' Padahal langit biru banget dan kamu cuma mau beli",
  "gorengan di warung depan.",
];

const entry = ENTRY_PARTS.join(" ");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n", "utf8");
console.log(`Wrote ${entry.length} chars to /output/entry.txt`);
