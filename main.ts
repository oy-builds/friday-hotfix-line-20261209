import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// Friday 5 PM hotfix: checkout started returning 500s right as the
// week was ending. The fix is a one-line commit subject in commit
// voice — what broke, that it is fixed, and the hour doing the joking.

// Final line — "shipped" beats "deployed" by a syllable, and "gone
// until Monday" is the sharper sign-off: it admits the whole team was
// already mentally out the door when the 500s hit.
const entry =
  "hotfix: checkout 500s at 5pm Friday — patched, shipped, gone until Monday";

if (entry.length < 1 || entry.length > 100 || entry.trim().length === 0) {
  throw new Error(`entry length ${entry.length} is outside the 1-100 gate`);
}
if (entry.includes("\n")) {
  throw new Error("entry must be a single line");
}

const outPath = "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, entry, "utf8");
console.log(`wrote ${entry.length} chars to ${outPath}`);
