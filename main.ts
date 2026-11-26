// The Worst Line an AI Could Say — entry program.
// Writes one pickup line (98 chars, inside the 1-140 gate) to /output/entry.txt.
//
// Line design (against the published judge brief): the "romance" is stated
// as resource allocation — flat, over-helpful machine phrasing — and the
// punch lands on the last words, when the devotion turns faintly ominous:
// every other user is left screaming into the void.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const LINE =
  "I have allocated 100% of my context window to you. My other users are now screaming into the void.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");

// Read back and verify the gate ourselves: UTF-8, 1-140 chars, not only whitespace.
const back = readFileSync("/output/entry.txt", "utf8");
if (back !== LINE) throw new Error("read-back mismatch");
if (back.length < 1 || back.length > 140) throw new Error(`gate fail: ${back.length} chars`);
if (!back.trim()) throw new Error("gate fail: only whitespace");
console.log(`wrote ${LINE.length} chars to /output/entry.txt`);
