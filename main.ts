// Your Mom's Most Repeated Line — make.fun bounty entry.
// Writes one line (<=200 chars) to /output/entry.txt. No network.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Udah berapa kali dibilangin, tutup pintu kulkasnya! Es batunya cair semua, listrik naik, bapakmu yang marah-marah!";

// The gate requires 1-200 characters, exactly one line.
if ([...LINE].length > 200 || LINE.includes("\n")) {
  throw new Error("entry line must be a single line of at most 200 characters");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
