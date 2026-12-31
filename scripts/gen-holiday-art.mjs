// Writes the holiday SVG/CSS art to public/holiday/ from src/lib/holiday-art.ts and src/lib/christmas-art.ts (Node 24 strips the TS types).
import { mkdirSync, writeFileSync } from "node:fs";
import { holidayArtFiles } from "../src/lib/holiday-art.ts";
import { christmasCss, christmasGarlandTile, christmasSceneSvg } from "../src/lib/christmas-art.ts";
const dir = new URL("../public/holiday/", import.meta.url);
mkdirSync(dir, { recursive: true });
const files = holidayArtFiles();
files["christmas-garland.svg"] = christmasGarlandTile();
files["christmas-scene-dark.svg"] = christmasSceneSvg("dark");
files["christmas-scene-light.svg"] = christmasSceneSvg("light");
files["christmas.css"] = christmasCss();
for (const [name, body] of Object.entries(files)) writeFileSync(new URL(name, dir), body);
console.log("holiday art:", Object.keys(files).length, "files");
