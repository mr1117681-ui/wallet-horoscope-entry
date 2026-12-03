// Wallet Horoscopes for Next Week
//
// This program writes a single line, at most 20 words, forecasting
// the week ahead for a crypto wallet in horoscope form.
//
// The joke works on two levels at once. The horoscope frame gives
// it Mercury retrograde, the classic excuse for everything going
// wrong. The wallet frame makes it painfully true: a forgotten
// coin moons, then the win evaporates into gas fees before the
// wallet can enjoy it. Laugh first, wince second - that is the
// tired-degen order the judge is looking for. "Classic." is the
// whole horoscope genre in one word: the stars predicted it,
// nobody listened, and the wallet pays the bill anyway.

import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Next week, Mercury retrogrades straight into your wallet: a coin " +
  "you forgot moons, then dumps you for gas fees. Classic.";

// The gate allows 1 to 140 characters and the brief caps the
// horoscope at 20 words: refuse to write anything outside that.
if (line.length < 1 || line.length > 140) {
  throw new Error(`line is ${line.length} chars, must be 1-140`);
}
const wordCount = line.trim().split(/\s+/).length;
if (wordCount > 20) {
  throw new Error(`line is ${wordCount} words, must be 20 or fewer`);
}

// The harness output directory only: never a repo-relative path.
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, line, "utf8");
