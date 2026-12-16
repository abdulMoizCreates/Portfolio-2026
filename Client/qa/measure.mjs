import { chromium } from "playwright";
import http from "node:http";
import fs from "node:fs";
import path from "node:path";

const ROOT = path.resolve("..", "Docs", "UI-images");
const PORT = 4173;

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

const REGIONS = JSON.parse(process.env.REGIONS);

const out = await page.evaluate(async ({ src, regions }) => {
  const img = new Image();
  img.src = src;
  await img.decode();
  const c = document.createElement("canvas");
  c.width = img.naturalWidth;
  c.height = img.naturalHeight;
  const ctx = c.getContext("2d");
  ctx.drawImage(img, 0, 0);
  const { data, width, height } = ctx.getImageData(0, 0, c.width, c.height);
  const lum = (i) => 0.2126 * data[i] + 0.7152 * data[i + 1] + 0.0722 * data[i + 2];

  const results = { size: [width, height] };
  for (const [name, region] of Object.entries(regions)) {
    const [x0, y0, x1, y1, thr] = region;
    const limit = thr ?? 150;
    let minX = 1e9, minY = 1e9, maxX = -1, maxY = -1, count = 0;
    for (let y = y0; y < Math.min(y1, height); y++) {
      for (let x = x0; x < Math.min(x1, width); x++) {
        const i = (y * width + x) * 4;
        if (lum(i) < limit) {
          count++;
          if (x < minX) minX = x;
          if (y < minY) minY = y;
          if (x > maxX) maxX = x;
          if (y > maxY) maxY = y;
        }
      }
    }
    results[name] = count
      ? { x: minX, y: minY, w: maxX - minX + 1, h: maxY - minY + 1, pct: {
          x: +(minX / width * 100).toFixed(2),
          y: +(minY / height * 100).toFixed(2),
          w: +( (maxX - minX + 1) / width * 100).toFixed(2),
          h: +((maxY - minY + 1) / height * 100).toFixed(2),
        } }
      : null;
  }
  return results;
}, { src: `http://localhost:${PORT}/${process.env.IMAGE}`, regions: REGIONS });

console.log(JSON.stringify(out, null, 1));

await browser.close();
server.close();
