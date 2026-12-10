import { mkdirSync, writeFileSync } from "node:fs";

// One-line excuse for being late — Funniest One-Line Excuse for Being Late.
// Gate: UTF-8 text, 1–200 characters, not only whitespace.
// This line is 89 characters: safely inside the gate, with no trailing newline,
// so the file content is exactly the line itself.
const ENTRY =
  "A pigeon took my badge at 8:03 and security now treats me as a stranger in my own office.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
