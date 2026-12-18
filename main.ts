import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "At midnight I open the fridge hoping yesterday's me left dinner; he only bought condiments and optimism.";

const outputDir =
  process.env.MAKEFUN_OUTPUT_DIR || join(process.cwd(), "output");

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");
