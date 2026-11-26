import { mkdirSync, writeFileSync } from "node:fs";

const entry: string =
  "1 star. Only ever shows me the same side, takes a month to change its mind, and still messes with my tides.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
