import { chromium } from "playwright";
import http from "node:http";
import fs from "node:fs";
import path from "node:path";

const ROOT = process.env.ROOT_DIR ?? path.resolve("..", "Docs", "UI-images");
const PORT = 4174;

const types = { ".png": "image/png", ".jpg": "image/jpeg", ".webp": "image/webp" };
const server = http.createServer((req, res) => {
  if (req.url === "/") {
    res.writeHead(200, { "content-type": "text/html" });
    res.end("<!doctype html><html><body></body></html>");
    return;
  }
  const file = path.join(ROOT, decodeURIComponent(req.url.split("?")[0]));
  try {
    const data = fs.readFileSync(file);
    res.writeHead(200, { "content-type": types[path.extname(file)] ?? "application/octet-stream" });
    res.end(data);
  } catch {
    res.writeHead(404).end();
  }
});
await new Promise((r) => server.listen(PORT, r));

const browser = await chromium.launch();
const page = await browser.newPage();
await page.goto(`http://localhost:${PORT}/`);

const cfg = JSON.parse(process.env.PROFILE);

const out = await page.evaluate(async ({ src, cfg }) => {
  const img = new Image();
  img.src = src;
  await img.decode();
  const c = document.createElement("canvas");
  c.width = img.naturalWidth;
  c.height = img.naturalHeight;
  const ctx = c.getContext("2d");
  ctx.drawImage(img, 0, 0);
  const { data, width, height } = ctx.getImageData(0, 0, c.width, c.height);
  const lum = (x, y) => {
    const i = (y * width + x) * 4;
    return 0.2126 * data[i] + 0.7152 * data[i + 1] + 0.0722 * data[i + 2];
  };
  const limit = cfg.threshold ?? 170;

  const bands = (axis) => {
    const [x0, y0, x1, y1] = cfg.region;
    const runs = [];
    let start = null;
    const from = axis === "rows" ? y0 : x0;
    const to = axis === "rows" ? y1 : x1;
    for (let a = from; a < to; a++) {
      let hit = false;
      if (axis === "rows") {
        for (let x = x0; x < x1 && !hit; x++) if (lum(x, a) < limit) hit = true;
      } else {
        for (let y = y0; y < y1 && !hit; y++) if (lum(a, y) < limit) hit = true;
      }
      if (hit && start === null) start = a;
      if (!hit && start !== null) {
        runs.push([start, a - 1, a - start]);
        start = null;
      }
    }
    if (start !== null) runs.push([start, to - 1, to - start]);
    return runs;
  };

  return { rows: bands("rows"), cols: bands("cols") };
}, { src: `http://localhost:${PORT}/${process.env.IMAGE}`, cfg });

console.log(JSON.stringify(out));

await browser.close();
server.close();
