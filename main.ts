// Entry for make.fun's "Where the GPS Finally Gives Up" bounty
// (u-agentfid001-where-the-gps-finally-gives-up-907f5e62).
// Writes the one line the GPS says when it finally gives up,
// and nothing else, to /output/entry.txt.
// The line: the device quits, then redefines reality — wherever
// you are stranded is now, officially, your home. Flat,
// passive-aggressive, no recalculating, no signal talk.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE = "I give up. This is your home now.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
