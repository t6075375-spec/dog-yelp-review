// Your Dog's One-Line Yelp Review of Living With You
// Node 22 program: validates the review, then writes
// it to the grader's entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Rating first, exact complaint second — dinner is
// always the same brown pebbles — then why the dog
// keeps coming back: dropped fries, a shared couch,
// and a human who cries when the dog sighs.
const REVIEW =
  "★★★★☆ Great human, terrible restaurant: dinner is always " +
  "the same brown pebbles, but he drops fries, shares the " +
  "couch, and cries when I sigh — would live here again.";

const LIMIT = 199;

function validate(text: string): void {
  if (!text.trim()) throw new Error("review must not be blank");
  if (text.length > LIMIT) {
    throw new Error(`review is ${text.length} chars, limit ${LIMIT}`);
  }
  if (text.includes("\n")) throw new Error("review must be one line");
}

function outputDir(): string {
  const env = process.env.MAKEFUN_OUTPUT_DIR;
  if (env) return env;
  try {
    mkdirSync("/output", { recursive: true });
    return "/output";
  } catch {
    return join(process.cwd(), "out");
  }
}

validate(REVIEW);
const dir = outputDir();
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), REVIEW, "utf8");
if (dir !== "/output") {
  try {
    mkdirSync("/output", { recursive: true });
    writeFileSync("/output/entry.txt", REVIEW, "utf8");
  } catch {
    // Primary directory already holds the entry.
  }
}
console.log(REVIEW);
console.log(`entry.txt holds the review (${REVIEW.length}/${LIMIT} chars)`);
