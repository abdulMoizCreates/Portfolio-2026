import { chromium } from "playwright";

const OUT = "C:/Users/Dsolutionp/AppData/Local/Temp/opencode/audit";
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1920, height: 1080 } });
await page.goto("http://localhost:3000", { waitUntil: "networkidle" });
await page.waitForTimeout(2500);

const sections = ["hero", "about", "skills", "work", "contact"];
await page.screenshot({ path: `${OUT}/00-hero.png` });

for (const id of sections.slice(1)) {
  await page.evaluate((id) => {
    const el = document.getElementById(id);
    if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY, behavior: "instant" });
  }, id);
  await page.waitForTimeout(1800);
  await page.screenshot({ path: `${OUT}/01-${id}.png` });
}

// scroll through each skills scene
const scenes = await page.evaluate(() => {
  const nodes = Array.from(document.querySelectorAll('[data-section="skills"] > *'));
  return nodes.map((n, i) => ({ i, top: n.getBoundingClientRect().top + window.scrollY }));
});
for (const s of scenes) {
  await page.evaluate((top) => window.scrollTo({ top, behavior: "instant" }), s.top);
  await page.waitForTimeout(900);
  await page.screenshot({ path: `${OUT}/02-skill-${s.i}.png` });
}

const metrics = await page.evaluate(() => {
  const pick = (sel) => {
    const el = document.querySelector(sel);
    if (!el) return null;
    const r = el.getBoundingClientRect();
    return { sel, x: Math.round(r.x), y: Math.round(r.y + scrollY), w: Math.round(r.width), h: Math.round(r.height) };
  };
  const doc = document.documentElement;
  return {
    scrollWidth: doc.scrollWidth,
    clientWidth: doc.clientWidth,
    scrollHeight: doc.scrollHeight,
    hero: pick("#hero"),
    about: pick("#about"),
    skills: pick("#skills"),
    work: pick("#work"),
    contact: pick("#contact"),
  };
});

console.log(JSON.stringify(metrics, null, 2));
await browser.close();
