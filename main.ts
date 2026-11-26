// Rename the Planet — make.fun entry program.
// Node 22, standard library only, no network, deterministic.
// Writes exactly one line to /output/entry.txt and verifies it by reading
// the file back and comparing it byte-for-byte with the intended text.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Rename Venus 'The Influencer' — hottest planet in the solar system, yet always hiding behind a cloudy filter and never showing its real face.";

const MAX_CHARS = 200;
const OUT_DIR = "/output";
const OUT_PATH = join(OUT_DIR, "entry.txt");

function fail(message: string): never {
  throw new Error(`entry gate failed: ${message}`);
}

function checkEntry(text: string): void {
  const length = [...text].length;
  if (length < 1 || length > MAX_CHARS) {
    fail(`length ${length} is outside 1..${MAX_CHARS} characters`);
  }
  if (text.trim().length === 0) {
    fail("entry is only whitespace");
  }
  if (text.includes("\n") || text.includes("\r")) {
    fail("entry must be a single line");
  }
  if (text !== text.trim()) {
    fail("entry has leading or trailing whitespace");
  }
  // The brief requires a planet of our solar system, renamed with a reason.
  const planets = ["Mercury", "Venus", "Earth", "Mars", "Jupiter", "Saturn", "Uranus", "Neptune"];
  if (!planets.some((p) => text.includes(p))) {
    fail("entry does not name a planet of our solar system");
  }
  if (!text.toLowerCase().includes("rename")) {
    fail("entry does not state the renaming");
  }
}

function main(): void {
  checkEntry(ENTRY);
  mkdirSync(OUT_DIR, { recursive: true });
  writeFileSync(OUT_PATH, ENTRY, "utf8");

  // Read-back verification: content and UTF-8 bytes must match exactly.
  const readBack = readFileSync(OUT_PATH, "utf8");
  if (readBack !== ENTRY) {
    fail("read-back text does not match the intended entry");
  }
  const written = Buffer.from(ENTRY, "utf8");
  const reRead = readFileSync(OUT_PATH);
  if (!written.equals(reRead)) {
    fail("read-back bytes do not match the intended entry");
  }
  console.log(`wrote ${OUT_PATH} (${[...ENTRY].length} chars)`);
}

main();
