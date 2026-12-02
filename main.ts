import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const recipe =
  "BURNT-SUGAR BRÛLÉE TOAST — one thick slice of white bread, a tablespoon of " +
  "salted butter, a tablespoon of soft brown sugar, a teaspoon of runny honey. " +
  "Toast it pale-gold, then, while still hot, spread the butter deep into the " +
  "crumb so it melts, pat the brown sugar in an even layer, and drizzle the " +
  "honey over the top. Slide it under a hot broiler for a minute or two until the " +
  "sugar bubbles, darkens and crackles into a glassy shell. Your spoon cracks " +
  "through to a soft, butter-soaked middle — smoky caramel, tender crumb, a " +
  "whisper of salt. About 5 minutes total, one slice, no special kit.";

const out = "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, recipe, "utf8");