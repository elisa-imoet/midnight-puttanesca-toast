// Fresh replacement entry, approved 2026-12-18: yesterday's cold rice
// pressed into a crisp cake, a jammy egg, chili-soy sizzle at the end.
// The old chickpea toast ranked near the bottom, so the angle changed
// completely: one pan, exact grams and seconds, no shopping trip.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const recipeCard = `Crispy Rice, Jammy Egg, Chili Soy (serves 1, 12 minutes)
You need: 200g cold cooked rice, 1 egg, 1 tbsp neutral oil, 1 tsp sesame oil, 2 tsp soy sauce, 1 tsp chili crisp, 1 tsp rice vinegar or lemon juice, 1/2 tsp sugar, 1 spring onion, pinch of salt.
1. Boil the egg 6 minutes 30 seconds; cool in cold water, peel last so it stays warm.
2. Heat the neutral oil in a nonstick pan on medium-high. Press the rice into one flat cake, 1cm thick. Do not stir: crisp 4-5 minutes until deep gold underneath and releasing easily.
3. Flip in big pieces; crisp 2 more minutes.
4. Off the heat, drizzle sesame oil, soy, vinegar and sugar around the pan edge so they sizzle, not steam. Toss once.
5. Slide onto a warm plate, halve the egg on top, spoon chili crisp over the yolk, finish with sliced spring onion and salt.
Pro tip: cold, dry rice crisps; warm fresh rice steams. Fresh rice? Spread it on a plate and chill 10 minutes while the egg boils.`;

// Gate guard: the card must stay inside the brief's 600-950 window
// (hard cap 1000 including the trailing newline written below).
if (recipeCard.length < 600 || recipeCard.length > 950) {
  throw new Error(`recipe card is ${recipeCard.length} chars, outside 600-950`);
}

const destination = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(destination, { recursive: true });
writeFileSync(join(destination, "entry.txt"), recipeCard + "\n", "utf8");
console.log(recipeCard);
