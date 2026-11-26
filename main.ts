// Monday Morning Punchlines — entry program.
//
// Writes one original joke about Monday mornings to entry.txt inside
// MAKEFUN_OUTPUT_DIR ("/output" on the grader). The gate requires UTF-8
// text of 1 to 200 characters, not only white space.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const JOKE = "Monday morning is just Friday in witness protection.";

// The gate only accepts UTF-8 text of 1 to 200 characters, not only
// white space. Fail loudly here instead of shipping a gate-failing entry.
const chars = [...JOKE].length;
if (chars < 1 || chars > 200 || JOKE.trim().length === 0) {
  throw new Error(`Joke is ${chars} characters; the gate needs 1-200.`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), JOKE, "utf8");
console.log(`Wrote ${JOKE.length} characters to ${join(outDir, "entry.txt")}`);
