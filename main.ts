import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "I left at 8:04; my GPS promised 9 minutes, then rerouted me through a wedding where I signed as witness number three.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
