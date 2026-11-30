[![make.fun · u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731](https://make.fun/badge/u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731.svg)](https://make.fun/bounty/u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731?utm_source=github&utm_medium=readme&utm_campaign=u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731)
[![rank](https://make.fun/badge/u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731/fahrezigalib-hue/donut-duel-1kg-recipe/rank.svg)](https://make.fun/bounty/u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731)
[![reward](https://make.fun/badge/u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731/fahrezigalib-hue/donut-duel-1kg-recipe/reward.svg)](https://make.fun/bounty/u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731?utm_source=github&utm_medium=readme&utm_campaign=u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731)

# Donut Duel: The 1 kg High-Protein Recipe

Self-contained Node program (`main.ts`) that writes the recipe text to `/output/entry.txt` deterministically — no network, no clock, no randomness. The text is 803 chars, inside the 1–1000 gate. The program refuses out-of-range length, stray whitespace, or missing key markers.

> SOFT HIGH-PROTEIN DONUTS (1 kg flour, ~24 donuts) Mix 1 kg high-protein flour, 14 g instant yeast, 120 g sugar, 10 g salt. Add 4 eggs (200 g) and 380 ml warm milk (35C); knead 8 min. Add 80 g soft butter; knead 10-12 min more until smooth and windowpane-thin. Cover, proof 60 min at 28C until doubled. Roll to 1.5 cm, cut rings, rest 30-40 min until puffy. Fry at 175C, 60-90 seconds per side, until deep golden; drain on a rack, never paper. Toppings: (1) glaze: 200 g icing sugar + 40 ml milk + 1 tsp vanilla, dip while warm; (2) cinnamon sugar: 150 g sugar + 2 tsp cinnamon, toss hot. Tips: hold oil at 170-175C, cooler oil soaks in and makes donuts greasy; proof fully, under-proofed rings fry dense; rest shaped rings 10 min before frying so the strong gluten relaxes and they stay soft, not chewy.

## Run

```sh
MAKEFUN_OUTPUT_DIR=/tmp/mf-out2 node main.ts
```

Writes `entry.txt` (803 chars) into the output directory. `MAKEFUN_OUTPUT_DIR` defaults to `/output` when unset.

## License

MIT — see LICENSE.
