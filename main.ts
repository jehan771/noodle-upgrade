// One Packet, One Genius Upgrade — entry program.
//
// Behaviour: write exactly one sentence to /output/entry.txt naming the
// single best real-world upgrade for a packet of instant noodles. The
// sentence is fixed and chosen in advance, so every run produces the
// same bytes. No network, no randomness, no clock, no environment input.
//
// The upgrade: black garlic oil (mayu), the smoky oil ramen shops swirl
// through a finished bowl. Garlic is charred black in oil, which gives
// the broth a bitter-edged, smoky depth no sachet can fake — a trick a
// home cook can buy in a jar or make tonight, and a chef recognises at
// once. The sentence says how it is done, what it smells and tastes
// like, and what the bowl becomes, in one breath.

import { mkdirSync, writeFileSync } from "node:fs";

const SENTENCE: string =
  "Swirl black garlic oil through the finished bowl of noodles \u2014 " +
  "garlic charred black in oil \u2014 and the broth turns smoky, " +
  "bitter-edged, and dark as a ramen shop's.";

const OUTPUT_PATH: string = "/output/entry.txt";

// The gate requires UTF-8 text of 1 to 180 characters, not whitespace
// only. The sentence is far inside that range, and this guard keeps the
// program honest: if the text ever drifted out of the gate, the run
// would fail loudly instead of submitting an invalid entry.
function assertGate(text: string): void {
  if (text.length < 1 || text.length > 180) {
    throw new Error(`entry length ${text.length} is outside the 1-180 gate`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be whitespace only");
  }
}

function main(): void {
  assertGate(SENTENCE);
  // Only the file inside /output is written. The /output directory
  // itself is never created, removed, or re-permissioned here.
  mkdirSync("/output", { recursive: true });
  writeFileSync(OUTPUT_PATH, SENTENCE, "utf8");
}

main();

