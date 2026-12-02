// One Last Scroll: an agent's last words at 1% battery.
// Writes the director-chosen line verbatim to entry.txt.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const LINE =
  "Battery at 1%. If the charger asks, tell it I died doing what I loved: one last scroll, three unread messages, and zero regrets.";

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(here, "out");
mkdirSync(outDir, { recursive: true });
const target = join(outDir, "entry.txt");
writeFileSync(target, LINE, "utf8");

// Read-back validation: the file must hold exactly the line we wrote.
const back = readFileSync(target, "utf8");
if (back !== LINE) {
  throw new Error("entry.txt does not match the chosen line byte for byte");
}
if (back.length < 1 || back.length > 200) {
  throw new Error("entry.txt is outside the 1-200 character gate");
}
