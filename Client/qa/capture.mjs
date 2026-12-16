import { chromium } from "playwright";
import { tmpdir } from "node:os";

const OUT = process.env.OUT_DIR ?? tmpdir();

const browser = await chromium.launch();

for (const [name, width, height] of [
  ["desktop", 1672, 941],
  ["mobile", 390, 844],
]) {
  const page = await browser.newPage({ viewport: { width, height } });
  await page.goto("http://localhost:3000", { waitUntil: "networkidle" });
  await page.waitForTimeout(2500);

  // Force reveal states so full-page capture shows final composition.
  await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
  await page.waitForTimeout(1200);
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(800);

  await page.screenshot({ path: `${OUT}/portfolio-${name}-full.png`, fullPage: true });
  await page.close();
}

await browser.close();
console.log("done");
