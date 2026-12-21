// A kitchen-bench perfume inspired by the public Good Girl notes only:
// almond, coffee, tuberose, jasmine sambac, tonka bean, cacao and vanilla.
// Running this file validates the formula, then writes the judged recipe
// text to /output/entry.txt. Node standard library only, no network.
import { mkdirSync, writeFileSync } from "node:fs";

const FORMULA: ReadonlyArray<readonly [string, number]> = [
  // Bright floral heart, the largest share of the scent load.
  ["tuberose", 2.2],
  ["jasmine sambac", 1.8],
  // Warm middle.
  ["coffee", 1.5],
  ["cacao", 1.2],
  // Sweet base.
  ["vanilla", 1.4],
  ["almond", 1.1],
  ["tonka bean", 0.8],
];
const ALCOHOL_G = 40.0;
const BATCH_G = 50.0;

const scentG = FORMULA.reduce((sum, [, grams]) => sum + grams, 0);
if (scentG + ALCOHOL_G !== BATCH_G) {
  throw new Error(`batch adds to ${scentG + ALCOHOL_G} g, expected ${BATCH_G} g`);
}
if (scentG / BATCH_G !== 0.2) {
  throw new Error(`scent share is ${scentG / BATCH_G}, expected 0.2`);
}
for (const [note, grams] of FORMULA) {
  if (Math.round(grams * 10) !== grams * 10) {
    throw new Error(`${note} at ${grams} g is not weighable on a 0.1 g scale`);
  }
}

const accordList = FORMULA.map(([note, grams]) => `${grams.toFixed(1)} g ${note}`).join("; ");

const sections: string[] = [];
sections.push("Good Girl, Inspired (not the original): 50.0 g eau de parfum, 20% scent.");
sections.push(
  "Weigh on a 0.1 g scale into a glass beaker, cosmetic-grade accords: " +
    `${accordList}; plus ${ALCOHOL_G.toFixed(1)} g perfumer's alcohol ` +
    "(cosmetic ethanol). Total 50.0 g.",
);
sections.push(
  "Stay within each supplier's IFRA maximum; if one is lower, cut that accord " +
    "and make up the weight with alcohol.",
);
sections.push(
  "Mix in order: tonka, vanilla, cacao, almond, then coffee, then tuberose " +
    "and jasmine. Stir 1 minute, add alcohol slowly while stirring, funnel " +
    "into a dark glass spray bottle, cap, shake 30 seconds, label date and ingredients.",
);
sections.push(
  "Macerate and cure 14 days in a cool dark cupboard, shaking daily for " +
    "7 days; 21 days is smoother.",
);
sections.push(
  "Patch test: one spray on inner elbow, wait 24 hours; do not use if it " +
    "itches, burns or reddens. Keep from eyes, broken skin, flames and " +
    "children. Florals lead, coffee and cacao warm the heart, almond, tonka " +
    "and vanilla sweeten the base.",
);

const entry = sections.join("\n") + "\n";
const lower = entry.toLowerCase();
for (const note of ["almond", "coffee", "tuberose", "jasmine sambac", "tonka", "cacao", "vanilla"]) {
  if (!lower.includes(note)) throw new Error(`recipe is missing ${note}`);
}
if (!lower.includes("patch test") || !lower.includes("cure 14 days")) {
  throw new Error("recipe is missing its safety or curing step");
}
if (entry.length < 1 || entry.length > 1000) {
  throw new Error(`recipe is ${entry.length} characters; the gate allows 1 to 1000`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
console.log(`entry.txt: ${entry.length} characters, ${BATCH_G.toFixed(1)} g batch`);
