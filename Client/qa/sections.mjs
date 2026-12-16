import { chromium } from "playwright";
import { tmpdir } from "node:os";

const OUT = process.env.OUT_DIR ?? tmpdir();
const width = Number(process.env.W ?? 1920);
const height = Number(process.env.H ?? 1080);
const target = process.env.SECTION;

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width, height } });
await page.goto("http://localhost:3000", { waitUntil: "networkidle" });
await page.waitForTimeout(1500);

// trigger reveals
await page.evaluate(async () => {
  const step = window.innerHeight * 0.6;
  for (let y = 0; y < document.body.scrollHeight; y += step) {
    window.scrollTo(0, y);
    await new Promise((r) => setTimeout(r, 90));
  }
  window.scrollTo(0, 0);
});
await page.waitForTimeout(1200);

const sections = await page.evaluate(() =>
  Array.from(document.querySelectorAll("main > section, body > footer")).map((el) => ({
    id: el.id || el.tagName.toLowerCase(),
    top: el.getBoundingClientRect().top + window.scrollY,
    height: el.getBoundingClientRect().height,
  })),
);

const list = target ? sections.filter((s) => s.id === target) : sections;
for (const s of list) {
  await page.evaluate((top) => window.scrollTo(0, top), s.top);
  await page.waitForTimeout(700);
  await page.screenshot({ path: `${OUT}/sec-${s.id}-${width}.png` });
  console.log(s.id, Math.round(s.height));
}

await browser.close();
