import sharp from "sharp";
import fs from "node:fs";
import path from "node:path";

// Usage: SFILE=name.png SCAN='{"region":[x0,y0,x1,y1],"axis":"rows","threshold":200}' node qa/scan.mjs
const ROOT = process.env.ROOT_DIR ?? path.resolve("..", "Docs", "UI-images");
const file = path.join(ROOT, process.env.SFILE);
const cfg = JSON.parse(process.env.SCAN);
const { data, info } = await sharp(fs.readFileSync(file))
  .raw()
  .toBuffer({ resolveWithObject: true });
const { width, channels } = info;
const [x0, y0, x1, y1] = cfg.region;
const lum = (x, y) => {
  const i = (y * width + x) * channels;
  return 0.2126 * data[i] + 0.7152 * data[i + 1] + 0.0722 * data[i + 2];
};
const limit = cfg.threshold ?? 200;
const runs = [];
let start = null;
let minAll = 999;
const values = [];
const from = cfg.axis === "cols" ? x0 : y0;
const to = cfg.axis === "cols" ? x1 : y1;
for (let a = from; a < to; a++) {
  let min = 999;
  if (cfg.axis === "cols") {
    for (let y = y0; y < y1; y++) min = Math.min(min, lum(a, y));
  } else {
    for (let x = x0; x < x1; x++) min = Math.min(min, lum(x, a));
  }
  values.push(Math.round(min));
  minAll = Math.min(minAll, min);
  const hit = min < limit;
  if (hit && start === null) start = a;
  if (!hit && start !== null) {
    runs.push([start, a - 1, a - start]);
    start = null;
  }
}
if (start !== null) runs.push([start, to - 1, to - start]);
console.log(JSON.stringify({ runs, minAll: Math.round(minAll) }));
if (process.env.DUMP) console.log(values.join(" "));
