import { chromium } from "playwright";
import { tmpdir } from "node:os";

const OUT = process.env.OUT_DIR ?? tmpdir();
const widths = (process.env.VIEWPORTS ?? "1920x1080,1440x900,390x844")
  .split(",")
  .map((pair) => pair.split("x").map(Number));

const browser = await chromium.launch();

for (const [width, height] of widths) {
  const page = await browser.newPage({ viewport: { width, height } });
  await page.goto("http://localhost:3000", { waitUntil: "networkidle" });
  await page.waitForTimeout(2200);
  await page.screenshot({ path: `${OUT}/fold-${width}x${height}.png` });

  const metrics = await page.evaluate(() => {
    const pick = (sel) => {
      const el = document.querySelector(sel);
      if (!el) return null;
      const r = el.getBoundingClientRect();
      return {
        x: Math.round(r.x),
        y: Math.round(r.y),
        w: Math.round(r.width),
        h: Math.round(r.height),
      };
    };
    return {
      docWidth: document.documentElement.scrollWidth,
      viewport: { w: window.innerWidth, h: window.innerHeight },
      header: pick("header"),
      portrait: pick("[data-hero-portrait]"),
      name: pick("#hero-title"),
      first: pick("#hero-title span span"),
      intro: pick("[data-hero-fade]"),
    };
  });
  console.log(width + "x" + height, JSON.stringify(metrics));
  await page.close();
}

await browser.close();
