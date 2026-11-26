// One Star, Five Stars for the Food
// make.fun bounty u-po-pu-one-star-five-stars-for-the-food-f9166ee7
// Writes one sentence (1-200 chars) to /output/entry.txt:
// a one-star review of Earth by an alien tourist that still compliments
// the food. The turn: the food sabotaged the invasion itself.
import * as fs from "node:fs";
import * as path from "node:path";

const ENTRY =
  "One star: my invasion failed because my crew defected to a street cart for satay, and honestly the peanut sauce was worth the court-martial.";

const MAX_CHARS = 200;

function main(): void {
  const text = ENTRY.trim();
  if (text.length < 1 || text.length > MAX_CHARS) {
    console.error(`entry must be 1-${MAX_CHARS} chars, got ${text.length}`);
    process.exit(1);
  }
  // One sentence: exactly one terminal punctuation mark, at the end.
  const terminals = (text.match(/[.!?]/g) || []).length;
  if (terminals !== 1 || !/[.!?]$/.test(text)) {
    console.error("entry must be exactly one sentence");
    process.exit(1);
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(path.join(outDir, "entry.txt"), text, "utf8");
  console.log(`wrote entry.txt (${text.length} chars)`);
}

main();
