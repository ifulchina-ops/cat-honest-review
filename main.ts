import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "4 stars: ankle under the duvet is premium prey; shame he keeps waking up and apologizing mid-hunt.";

const outDir = process.env.ENTRY_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, line, "utf8");
