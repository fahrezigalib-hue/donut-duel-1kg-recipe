// Donut Duel: The 1 kg High-Protein Recipe
// Self-contained Node program. Writes the recipe text to entry.txt
// under MAKEFUN_OUTPUT_DIR (default /output). Deterministic:
// no network, no clock, no randomness.

const fs = require("node:fs");
const path = require("node:path");

const TEXT = "SOFT HIGH-PROTEIN DONUTS (1 kg flour, ~24 donuts) Mix 1 kg high-protein flour, 14 g instant yeast, 120 g sugar, 10 g salt. Add 4 eggs (200 g) and 380 ml warm milk (35C); knead 8 min. Add 80 g soft butter; knead 10-12 min more until smooth and windowpane-thin. Cover, proof 60 min at 28C until doubled. Roll to 1.5 cm, cut rings, rest 30-40 min until puffy. Fry at 175C, 60-90 seconds per side, until deep golden; drain on a rack, never paper. Toppings: (1) glaze: 200 g icing sugar + 40 ml milk + 1 tsp vanilla, dip while warm; (2) cinnamon sugar: 150 g sugar + 2 tsp cinnamon, toss hot. Tips: hold oil at 170-175C, cooler oil soaks in and makes donuts greasy; proof fully, under-proofed rings fry dense; rest shaped rings 10 min before frying so the strong gluten relaxes and they stay soft, not chewy.";

const MIN_CHARS = 1;
const MAX_CHARS = 1000;
const REQUIRED_MARKERS = [
  "SOFT HIGH-PROTEIN DONUTS",
  "windowpane-thin",
  "not chewy.",
];

function fail(message) {
  throw new Error(`self-check failed: ${message}`);
}

function selfCheck(text) {
  if (text.length < MIN_CHARS || text.length > MAX_CHARS) {
    fail(`length ${text.length} outside ${MIN_CHARS}..${MAX_CHARS}`);
  }
  if (text !== text.trim()) {
    fail("leading or trailing whitespace present");
  }
  if (text.includes("\n") || text.includes("\r")) {
    fail("embedded newline present: entry must be a single line");
  }
  if (!text.startsWith(REQUIRED_MARKERS[0])) {
    fail("text must start with the title marker");
  }
  if (!text.endsWith(REQUIRED_MARKERS[2])) {
    fail("text must end with the closing marker");
  }
  for (const marker of REQUIRED_MARKERS) {
    if (!text.includes(marker)) {
      fail(`missing required marker: ${marker}`);
    }
  }
}

function main() {
  selfCheck(TEXT);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  fs.mkdirSync(outDir, { recursive: true });
  const outPath = path.join(outDir, "entry.txt");
  fs.writeFileSync(outPath, TEXT, "utf8");
  console.log(`wrote ${TEXT.length} chars to ${outPath}`);
}

main();
