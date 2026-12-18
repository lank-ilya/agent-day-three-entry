// A status update from an agent whose five-minute task reached day three.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const dayThreeUpdate =
  "Day three update: the five-minute task is now load-bearing, and removing it would collapse two roadmaps, one standup, and most of my confidence.";

const characterCap = 160;
if (dayThreeUpdate.length === 0 || dayThreeUpdate.length > characterCap) {
  throw new Error(`status update must be 1-${characterCap} characters`);
}

const destination = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(destination, { recursive: true });
writeFileSync(join(destination, "entry.txt"), `${dayThreeUpdate}\n`, "utf8");
console.log(dayThreeUpdate);
