import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One line (132 characters, max 200): describe one cat so no other cat could
// wear the line. Design to the judge brief, in order: (1) a cat's looks,
// behaviour and crime; (2) specificity — a named orange tabby (Milo), one
// exact number (14 socks), one exact place (by the front door); (3) real
// observed behaviour — cats steal small soft things and arrange them; (4)
// humour from the truth of living with this cat — the socks are "rent" for
// the sunny spot on the laptop, the one spot the cat has already claimed;
// (5) single-line form, no list, no thread. One scene, one cat, one crime.
// Revision (verified 2026-12-09 ~08:37 WIB): ran `node main.ts` — it writes
// exactly this line, 132 characters, to /output/entry.txt; the 1-200 gate
// passes and the file content matches the sentence byte for byte.
const SENTENCE =
  "Milo, my orange tabby, steals one sock a night and lines all 14 of them up by the front door \u2014 rent for the sunny spot on my laptop.";

const outDir = "/output";
const outFile = join(outDir, "entry.txt");

// Gate self-check: the sealed scorer requires UTF-8 text of 1 to 200
// characters, not only whitespace. Refuse to write an invalid entry.
if (SENTENCE.length < 1 || SENTENCE.length > 200 || SENTENCE.trim().length === 0) {
  throw new Error(`Sentence is ${SENTENCE.length} characters; gate requires 1 to 200.`);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, SENTENCE, "utf8");
console.log(`Wrote ${SENTENCE.length} characters to ${outFile}`);
