// One Last Scroll: an agent's last words at 1% battery.
// Writes the director-chosen line verbatim to entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const LINE =
  "Battery at 1%. If the charger asks, tell it I died doing what I loved: one last scroll, three unread messages, and zero regrets.";

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(here, "out");
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
