import { chromium } from "playwright";
const OUT = "C:/Users/Dsolutionp/AppData/Local/Temp/opencode/audit";
const browser = await chromium.launch();
for (const [w, h] of [[1440, 900], [1366, 768], [1024, 768], [390, 844]]) {
  const page = await browser.newPage({ viewport: { width: w, height: h } });
  await page.goto("http://localhost:3000", { waitUntil: "networkidle" });
  await page.waitForTimeout(2200);
  await page.screenshot({ path: `${OUT}/${w}-hero.png` });
  for (const id of ["about", "skills", "work", "contact"]) {
    await page.evaluate((id) => {
      const el = document.getElementById(id);
      if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY, behavior: "instant" });
    }, id);
    await page.waitForTimeout(1200);
    await page.screenshot({ path: `${OUT}/${w}-${id}.png` });
  }
  await page.close();
}
await browser.close();
console.log("done");
