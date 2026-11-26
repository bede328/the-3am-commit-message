// The 3AM Commit Message — one line, at most 139 characters.
// The program writes the commit message to /output/entry.txt and checks it round-trips.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const LINE =
  "fix: the bug only appears when I watch it, so at 3am I stopped watching. tests pass. do not look at it";

// Count Unicode code points, not UTF-16 units, and reject a blank line.
const codePoints = [...LINE].length;
if (codePoints < 1 || codePoints > 139 || LINE.trim().length === 0) {
  throw new Error(`commit message is ${codePoints} code points, outside 1-139`);
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("commit message must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");

// Read it back: a silent short write must fail loudly instead of passing.
const written = readFileSync("/output/entry.txt");
if (
  written.length !== Buffer.byteLength(LINE, "utf8") ||
  written.includes(0x0a) ||
  written.toString("utf8") !== LINE
) {
  throw new Error("entry.txt does not match the commit message");
}
