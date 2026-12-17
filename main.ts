// Midnight Pantry Rescue: smoky chickpea puttanesca toast from
// cans + bread only. Chosen from 320 screened concepts, 50 checks;
// vague ramen/tuna-pasta angles killed for exact ratios + a real tip.
// Gate: /output/entry.txt, 1-1000 chars; measured 926 with newline.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const card = `SMOKY CHICKPEA PUTTANESCA TOAST (1 hungry cook, 15 min)
Need: 1x400g can chickpeas (240g drained), 200g canned chopped tomatoes, 2 tbsp olive oil, 2 garlic cloves sliced, 1 tsp smoked paprika, 1/2 tsp chili flakes, 60g pitted olives halved, 1 tbsp capers, 1 tsp sugar, 1/2 tsp salt, 2 thick bread slices, 1 tsp lemon juice.
Ratio: 240g chickpeas : 200g tomato : 60g olives.
1. Drain chickpeas; pat very dry. Heat oil in a wide pan, medium-high, 1 min.
2. Fry chickpeas undisturbed 4 min until golden spots form; stir once, 2 min more.
3. Medium heat: garlic, paprika, chili, stir 30 sec until fragrant, not brown.
4. Add tomatoes, olives, capers, sugar, salt. Simmer 5 min, mashing 1/4 of chickpeas to thicken.
5. Toast bread hard, spoon chickpeas over, finish with lemon juice.
Pro tip: dry chickpeas + an undisturbed first fry is the whole crunch; 1 tsp olive brine at the end beats extra salt for a brighter, deeper sauce.`;

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), card + "\n", "utf8");
console.log(card);
