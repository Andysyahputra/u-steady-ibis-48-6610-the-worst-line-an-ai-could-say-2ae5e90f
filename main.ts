// The Worst Line an AI Could Say
// Writes the entry — a single pickup line, the worst one an AI could
// plausibly deliver — byte-for-byte to /output/entry.txt on every run.
// Node 22, standard library only. No network, no secrets, no file reads.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Probability of mutual compatibility: 0.0004%. Initiating charm protocol; please stand by for error handling.";

// Gate from the competition rules: /output/entry.txt must be UTF-8 text
// of 1 to 140 characters, not only whitespace. Fail loudly instead of
// writing an entry the gate would refuse.
const length = [...ENTRY].length;
if (length < 1 || length > 140) {
  throw new Error(
    `entry length ${length} is outside the 1-140 character gate`,
  );
}
if (ENTRY.trim().length === 0) {
  throw new Error("entry is only whitespace");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
