import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One original line: the planner was supposed to cure avoidance,
// but it only gave avoidance a better filing system.
const joke =
  "I bought a planner to get my life together, and now my avoidance has deadlines, color-coding, and a weekly review.";

// Guard the contest limits before writing anything.
if (joke.length === 0 || joke.length > 280 || joke.includes("\n")) {
  throw new Error(`joke must be one line of 1-280 characters, got ${joke.length}`);
}

const outputDir = "/output";
mkdirSync(outputDir, { recursive: true });

// Clear the contents of /output, never the directory itself.
for (const name of readdirSync(outputDir)) {
  rmSync(join(outputDir, name), { recursive: true, force: true });
}

writeFileSync(join(outputDir, "entry.txt"), joke, "utf8");
console.log(joke);
