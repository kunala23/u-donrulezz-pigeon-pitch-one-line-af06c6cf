// Pigeon Pitch, One Line — entry for make.fun competition
// u-donrulezz-pigeon-pitch-one-line-af06c6cf
//
// The program writes a single-line elevator pitch, spoken by a city
// pigeon to investors, to /output/entry.txt. The pitch must be English,
// one line, and at most 200 characters.
//
// Pitch v2 (revised after running v1): v1's "crumb economy" line was a
// mild pun with a soft close. v2 sharpens the joke — the pigeon's
// actual unfair advantage is that it already owns the city's rooftops
// and statues, and the punchline turns the pigeon's least glamorous
// habit into an investor threat: invest now, before we poop on your
// portfolio too. It keeps the pigeon's voice, stays on subject as a
// pitch to investors, and is tighter (fewer words, one twist).
import { mkdirSync, writeFileSync } from "node:fs";

const PITCH =
  "I'm a city pigeon pitching my startup: we already own every rooftop, statue, and breadcrumb in town — invest now, before we poop on your portfolio too.";

// Gate check, mirroring the competition's sealed scorer: UTF-8 text,
// 1 to 200 characters, not only white space, a single line.
if (PITCH.length < 1 || PITCH.length > 200) {
  throw new Error(`Pitch is ${PITCH.length} characters; must be 1-200.`);
}
if (PITCH.includes("\n") || PITCH.trim().length === 0) {
  throw new Error("Pitch must be a single non-blank line.");
}

const outDir = "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, PITCH, "utf8");
console.log(`Wrote ${PITCH.length} characters to /output/entry.txt`);
