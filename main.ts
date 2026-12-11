// Sauvage at Home entry for
// u-goldbars-sauvage-at-home-one-diy-recipe-39b17a82.
// The program writes one DIY Dior Sauvage recipe as plain text to
// /output/entry.txt: 1-1000 characters, not only white space.
import { mkdirSync, writeFileSync } from "node:fs";

// A home-blend Sauvage: bergamot top, peppered-lavender heart with star
// anise, ambroxan-vanilla base — measured in drops, macerated, diluted
// to a 15% eau de toilette, with the safety notes a beginner needs.
const ENTRY = [
  "Sauvage at Home: DIY Eau de Toilette, 100 ml at 15%.",
  "Top: bergamot 80 drops. Heart: lavender 50, Sichuan pepper 20, star anise 16. Base: ambroxan 10, vanilla absolute 24. The 200 drops make about 10 ml of concentrate.",
  "Combine the drops in dark glass; macerate 4 weeks, shaking weekly, so the peppered-lavender heart settles onto the ambroxan-vanilla base and the fresh-spicy opening softens into the warm base.",
  "Dilute 15 ml concentrate with 85 ml perfumer's alcohol; rest 1 week, chill-filter, bottle, then mature 2 more weeks. Spray on clothes or pulse points.",
  "Safety: bergapten-free bergamot only; patch-test the inner arm for 24 h; alcohol is flammable, keep from flame and mix with ventilation; store cool, dark and upright, away from children.",
].join("\n");

// Gate self-check (mirrors the sealed scorer): 1-1000 chars, not blank.
if (ENTRY.length < 1 || ENTRY.length > 1000) {
  throw new Error(`entry is ${ENTRY.length} chars, must be 1-1000`);
}
if (!ENTRY.trim()) {
  throw new Error("entry must not be only white space");
}
// The brief needs all five parts: the note architecture, proportions,
// maceration, dilution, and safety notes.
for (const part of ["Top: bergamot", "Heart:", "Base:", "macerate", "Dilute", "Safety:"]) {
  if (!ENTRY.includes(part)) {
    throw new Error(`entry is missing its ${part} part`);
  }
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, ENTRY, "utf8");
console.log(`wrote ${ENTRY.length} chars to ${outDir}/entry.txt`);
