import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One Word Monday: the weekend hits pause; Monday presses play again.
const WORD = "unpaused";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), WORD, "utf8");
