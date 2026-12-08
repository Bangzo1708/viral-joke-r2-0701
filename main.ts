// Viral AI One-Line Jokes — single original line, judged head-to-head.
//
// Angle chosen after scoring three different directions:
//  1. Contrarian structural block (this one): AI is superhuman at the
//     technical half of dentistry and structurally incapable of the
//     social half. Odd paired receipt numbers (38,417 X-rays / 61
//     seconds) set up evidence, then the verdict lands on the one
//     scene everyone recognises: small talk with hands in your mouth.
//  2. Receipt log of a standup bot promoted for saying "no blockers"
//     214 days straight — true, but the AI-takes-my-job trope is the
//     most crowded angle in a field of thousands.
//  3. Second-opinion tally (217 asked, 216 taken, the rejected one
//     agreed with my mother) — a twist, but the mother punchline is
//     generic compared with the dentist scene.
// Variant 1 wins on sharper surprise and a cleaner final image, and
// it avoids the common AI-joke tropes (hallucination, sycophancy,
// CAPTCHA, toaster, robot dating) entirely.

import { writeFileSync } from "node:fs";

// Tightened on revision: "can read" parallels "can't ask", and the
// line now ends on the image itself ("in my mouth") with no trailing
// clause diluting the punchline.
const joke =
  "AI won't replace my dentist: it can read 38,417 X-rays in 61 seconds, " +
  "but it still can't ask how my vacation was with both hands in my mouth.";

// Gate: UTF-8 plain text, a single line, 1 to 280 characters.
if (joke.length < 1 || joke.length > 280) {
  throw new Error(`joke length ${joke.length} outside 1..280`);
}
if (/[\r\n]/.test(joke)) {
  throw new Error("joke must be a single line");
}
if (joke.trim() !== joke || joke.trim().length === 0) {
  throw new Error("joke must not be blank or padded");
}

writeFileSync("/output/entry.txt", joke + "\n", "utf8");
console.log(`wrote ${joke.length} characters to /output/entry.txt`);
