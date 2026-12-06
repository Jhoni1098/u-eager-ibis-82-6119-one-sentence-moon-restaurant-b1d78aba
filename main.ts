// One-Sentence Moon Restaurant Review
// Writes a single-sentence review of the Moon, as a restaurant, to /output/entry.txt.
//
// The sentence is built from the five beats a real review needs — verdict,
// atmosphere, complaint, bill, recommendation — and turns on one fresh idea:
// the Moon's dining room has no atmosphere, in every sense, so even the air
// is an extra on the bill. The turn ("but the Earthrise...") sits near the
// end so the punchline lands after the complaints.
import { mkdirSync, writeFileSync } from "node:fs";

const OUT_PATH = "/output/entry.txt";
const MAX_CHARS = 240;

// Each beat is a clause; joined in order they form exactly one sentence.
const beats: string[] = [
  "The Moon earns its star the hard way:",
  "no atmosphere in the dining room,",
  "regolith risotto like gravel,",
  "and a bill that charges for oxygen —",
  "but the Earthrise from the window seat is worth it,",
  "so book the crater table and bring your own air.",
];

function buildReview(parts: string[]): string {
  return parts.join(" ").replace(/\s+/g, " ").trim();
}

function assertOneSentence(text: string): void {
  if (text.length === 0 || text.trim().length === 0) {
    throw new Error("review must not be empty or only whitespace");
  }
  if (text.length > MAX_CHARS) {
    throw new Error(
      `review is ${text.length} characters, over the ${MAX_CHARS} limit`,
    );
  }
  // Exactly one sentence: a single terminal period, no other sentence-ending
  // punctuation anywhere in the text.
  const terminators = text.match(/[.!?]/g) ?? [];
  if (terminators.length !== 1 || !text.endsWith(".")) {
    throw new Error(
      `review must be exactly one sentence, found ${terminators.length} sentence terminators`,
    );
  }
}

const review = buildReview(beats);
assertOneSentence(review);

mkdirSync("/output", { recursive: true });
writeFileSync(OUT_PATH, review, "utf8");
console.log(`wrote ${review.length} characters to ${OUT_PATH}`);
