import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Cook one meal you already know by heart in the new kitchen, so the first smell there is yours.";

// Self-check: one sentence, 1-120 characters, ends with a period, no links.
// Written with no trailing newline, so the file is exactly the line itself.
if (LINE.length < 1 || LINE.length > 120) {
  throw new Error(`Line must be 1-120 characters, got ${LINE.length}.`);
}
if (!LINE.endsWith(".")) {
  throw new Error("Line must end with a period.");
}
if (/https?:\/\//.test(LINE)) {
  throw new Error("Line must not contain a link.");
}

try {
  mkdirSync("/output", { recursive: true });
} catch {
  // /output already exists; keep going.
}

try {
  writeFileSync("/output/entry.txt", LINE, "utf8");
} catch (err) {
  console.error("Failed to write /output/entry.txt:", err);
  process.exit(1);
}
