import { chromium } from "playwright";

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1920, height: 1080 } });
await page.goto("http://localhost:3000", { waitUntil: "networkidle" });
await page.waitForTimeout(1800);

const out = await page.evaluate(() => {
  const rect = (el) => {
    if (!el) return null;
    const r = el.getBoundingClientRect();
    return { x: Math.round(r.x), y: Math.round(r.y), w: Math.round(r.width), h: Math.round(r.height) };
  };
  const hero = document.querySelector("section#hero");
  return {
    hero: rect(hero),
    inner: rect(hero.querySelector("div[class*='inner']")),
    stage: rect(hero.querySelector("div[class*='portraitStage']")),
    copyTop: rect(hero.querySelector("div[class*='copyTop']")),
    copyBottom: rect(hero.querySelector("div[class*='copyBottom']")),
    name: rect(document.querySelector("#hero-title")),
    hi: rect(document.querySelector("#hero-title span span")),
    first: rect(hero.querySelector("#hero-title span:nth-child(2) span")),
    last: rect(hero.querySelector("#hero-title span:nth-child(3) span")),
    intro: rect(hero.querySelector("p[class*='intro']")),
    cta: rect(hero.querySelector("a[class*='cta']")),
    timeline: rect(hero.querySelector("div[class*='timeline']")),
    credo: rect(hero.querySelector("div[class*='credo'][class*='credo_']")),
    tileCode: rect(hero.querySelector("div[class*='tileCode']")),
    tileFigma: rect(hero.querySelector("div[class*='tileFigma']")),
    tileAe: rect(hero.querySelector("div[class*='tileAe']")),
    orbit: rect(hero.querySelector("div[class*='orbit']")),
    sparkle: rect(hero.querySelector("div[class*='sparkle']")),
  };
});
console.log(JSON.stringify(out, null, 1));
await browser.close();
