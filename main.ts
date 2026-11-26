import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "It's future you. Stop buying plants — I'm watering 47 of them, and one of them just asked for a lawyer.";

const outDir = "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
