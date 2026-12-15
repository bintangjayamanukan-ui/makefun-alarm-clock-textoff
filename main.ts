// The 5 A.M. Alarm Clock Text-Off
// Writes one funny text from a cheerful, faintly smug alarm clock.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The joke: the clock treats its 5 a.m. beep as a rehearsed performance
// and politely expects applause from someone still under the blanket.
const entry =
  "It's 5 a.m. and I rehearsed this beep all night, so a standing ovation from under the blanket would be polite.";

function validate(text: string): void {
  if (text.length < 1 || text.length > 140) {
    throw new Error(`entry must be 1-140 characters, got ${text.length}`);
  }
  if (!text.endsWith(".")) {
    throw new Error("entry must end with a period");
  }
  if (text.includes("\n")) {
    throw new Error("entry must be a single line");
  }
}

validate(entry);

const outputPath = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";

mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, entry, "utf8");
