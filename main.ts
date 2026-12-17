// Kitchen perfumery: an original Libre-inspired blend for one 10 g bottle.
// The recipe card is rendered from ingredient tables so the gram amounts
// in the text always add up to the bottle size printed in the header.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

type Drop = { name: string; grams: number };

const topNotes: Drop[] = [
  { name: "lavender oil", grams: 0.3 },
  { name: "mandarin oil", grams: 0.2 },
  { name: "blackcurrant bud absolute", grams: 0.05 },
  { name: "petitgrain oil", grams: 0.1 },
];

const heartNotes: Drop[] = [
  { name: "lavender absolute", grams: 0.2 },
  { name: "orange blossom absolute", grams: 0.15 },
  { name: "jasmine absolute", grams: 0.1 },
];

const baseNotes: Drop[] = [
  { name: "synthetic musk", grams: 0.2 },
  { name: "vanilla absolute", grams: 0.15 },
  { name: "cedarwood oil", grams: 0.1 },
  { name: "ambergris accord", grams: 0.05 },
];

const alcoholGrams = 8.4;
const bottleGrams = 10;

function layerLine(label: string, drops: Drop[]): string {
  const parts = drops.map((d) => `${d.name} ${d.grams.toFixed(2)} g`);
  return `${label}: ${parts.join(", ")}.`;
}

function totalGrams(): number {
  const oils = [...topNotes, ...heartNotes, ...baseNotes].reduce(
    (sum, d) => sum + d.grams,
    0,
  );
  return oils + alcoholGrams;
}

function renderCard(): string {
  const lines = [
    `LIBRE-INSPIRED KITCHEN PERFUME (${bottleGrams} g bottle, original blend)`,
    layerLine("Top", topNotes),
    layerLine("Heart", heartNotes),
    layerLine("Base", baseNotes),
    `Perfumer's alcohol ${alcoholGrams.toFixed(2)} g.`,
    "1. Weigh oils into a glass vial on a kitchen scale, base first, then heart, then top; swirl 30 seconds.",
    "2. Add the alcohol, cap, shake gently. Macerate 2 weeks in a dark cupboard, shaking daily, until smooth and lavender-led.",
    "3. Pour through a coffee filter into a spray bottle; label with the mixing date.",
    "Safety: patch-test a drop on your inner elbow; wait 24 hours before wearing, skip if skin stings or reddens.",
  ];
  return lines.join("\n");
}

const card = renderCard();

if (Math.abs(totalGrams() - bottleGrams) > 0.001) {
  throw new Error(`gram total ${totalGrams()} does not fill the bottle`);
}
if (card.length > 800) {
  throw new Error(`recipe card is ${card.length} characters, over the 800 cap`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), card + "\n", "utf8");
console.log(`wrote ${card.length} characters`);
