import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// One complete donut recipe for 1 kg of high-protein flour, written
// for this entry. Baker's percentages (all against 1000 g flour):
// milk 42%, eggs ~10%, sugar 8%, butter 8%, salt 1.8%, yeast 1.1% —
// hydration ~55% with eggs and butter, right for a strong flour that
// needs a rest before kneading and a full windowpane test.
const RECIPE = [
  "1kg High-Protein Donuts (24)",
  "Flour 1000g bread flour; milk 420g warm (35C); eggs 2 (~100g); sugar 80g; salt 18g; instant yeast 11g; butter 80g soft.",
  "Mix flour, yeast, sugar, salt; add milk and eggs; rest 20 min — strong flour needs it. Knead 10-12 min to windowpane; work in butter until smooth.",
  "Bulk proof 60-90 min at 27C until doubled. Roll 1.5cm, cut 8cm rings; proof 30-40 min until puffy (poke test: springs back slowly).",
  "Fry at 175C, 60-75s a side, until golden; drain on a rack.",
  "Toppings: 1) Vanilla glaze: 150g icing sugar, 3 tbsp milk, 1 tsp vanilla — dip warm donuts. 2) Cinnamon sugar: 100g caster sugar + 2 tsp cinnamon — toss warm donuts.",
  "Tips: 1) Keep oil at 175C — cooler oil soaks in and turns donuts greasy. 2) Never over-proof; the poke test beats the clock. 3) Fry 3-4 at a time so the oil stays hot, and cover finished donuts so they stay soft.",
].join("\n");

const OUT_DIR = "/output";
const OUT_PATH = `${OUT_DIR}/entry.txt`;

// The gate: /output/entry.txt must be UTF-8 text of 1-1000 characters,
// not only whitespace. Fail loudly instead of writing a bad entry.
const text = RECIPE.trim();
if (text.length < 1 || text.length > 1000 || text.trim().length === 0) {
  throw new Error(
    `entry failed the gate: ${text.length} characters (must be 1-1000, non-blank)`,
  );
}

mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(OUT_PATH, text, "utf8");

// Read-back self-check (revision): prove the file on disk is byte-for-byte
// the gated text, so a silent write failure can never ship a wrong entry.
if (readFileSync(OUT_PATH, "utf8") !== text) {
  throw new Error("entry failed the gate: /output/entry.txt does not match");
}
