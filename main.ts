import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "It's future you. Stop buying plants — I'm watering 47 of them, and one of them just asked for a lawyer.";

// The gate only accepts one line of 1–200 characters: fail loudly here
// instead of shipping an entry the scorer would refuse.
if (LINE.length < 1 || LINE.length > 200 || LINE.includes("\n")) {
  throw new Error("entry must be a single line of 1-200 characters");
}

const outDir = "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
