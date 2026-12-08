// One Line, Anyone: Advice for a Fresh Start
// A program that writes one line of advice for someone starting over
// to /output/entry.txt. Nothing else is written anywhere.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Keep the one habit that still feels like you, and let the new life grow around it.";

// The gate wants UTF-8 text of 1 to 120 characters; refuse to write anything
// outside that range rather than submitting an invalid entry.
if (LINE.length < 1 || LINE.length > 120) {
  throw new Error(`entry line is ${LINE.length} characters, expected 1-120`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
