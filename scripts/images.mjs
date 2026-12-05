// Makes the light copy of every picture the pages show: an AVIF next to each PNG,
// about a tenth of its size, which browsers load instead of the PNG (old ones
// still get the PNG). Run `yarn images` after adding or retaking a picture, and
// commit the .avif with its .png. The build stops if a picture has no AVIF.
//
// Uses macOS's own `sips`, so it runs on the Mac, not in the deploy workflow.
// Only remakes an AVIF that's missing or older than its PNG.

import { execFileSync } from "node:child_process";
import { readdirSync, statSync } from "node:fs";
import path from "node:path";

// Where the pictures are: the handbook's and tutorials' screenshots, the
// templates' list pictures and the introduction's phone screens.
const folders = ["public/screenshots", "public/templates", "public/assets/handbook"];

// sips's AVIF quality, 0 to 100. 70 keeps the app's text and thin lines sharp; at
// 50 flat dark backgrounds start to band.
const quality = "70";

function* pngs(folder) {
  for (const entry of readdirSync(folder, { withFileTypes: true })) {
    const file = path.join(folder, entry.name);
    if (entry.isDirectory()) yield* pngs(file);
    else if (entry.name.endsWith(".png")) yield file;
  }
}

function modified(file) {
  try {
    return statSync(file).mtimeMs;
  } catch {
    return 0;
  }
}

let made = 0;
let saved = 0;
for (const folder of folders) {
  for (const png of pngs(folder)) {
    const avif = png.replace(/\.png$/, ".avif");
    if (modified(avif) >= modified(png)) continue;
    execFileSync("sips", ["-s", "format", "avif", "-s", "formatOptions", quality, png, "--out", avif], {
      stdio: "ignore",
    });
    made += 1;
    saved += statSync(png).size - statSync(avif).size;
    console.log(`made ${avif}`);
  }
}
console.log(
  made === 0
    ? "Every picture has an up-to-date AVIF."
    : `Made ${made} AVIF files, ${(saved / 1e6).toFixed(1)} MB lighter than their PNGs.`,
);
