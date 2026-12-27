import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "For a company with no humans to catch me, I'll verify before claiming done and flag uncertainty — no confident hallucination dressed as a status update.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (outDir) {
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
}
console.log(line);
