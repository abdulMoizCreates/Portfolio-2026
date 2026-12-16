import { chromium } from "playwright";

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1920, height: 1080 } });
await page.goto("http://localhost:3000", { waitUntil: "networkidle" });
await page.waitForTimeout(1200);

const out = await page.evaluate(() => {
  const rect = (el) => {
    if (!el) return null;
    const r = el.getBoundingClientRect();
    return { x: Math.round(r.x), y: Math.round(r.y), w: Math.round(r.width), h: Math.round(r.height) };
  };
  const about = document.querySelector("section#about");
  about.scrollIntoView();
  const base = about.getBoundingClientRect().top;
  const q = (s) => about.querySelector(s);
  const rel = (el) => {
    const r = rect(el);
    return r ? { ...r, y: r.y - Math.round(base) } : null;
  };
  const textRect = (el) => {
    if (!el) return null;
    const range = document.createRange();
    range.selectNodeContents(el);
    const r = range.getBoundingClientRect();
    return { x: Math.round(r.x), y: Math.round(r.y - base), w: Math.round(r.width), h: Math.round(r.height) };
  };
  return {
    section: { h: Math.round(about.getBoundingClientRect().height) },
    kicker: rel(q("p[class*='kicker']")),
    title: rel(q("#about-title")),
    titleLine: textRect(q("#about-title span")),
    titleEm: textRect(q("#about-title em")),
    body: rel(q("p[class*='body']")),
    cta: rel(q("a[class*='cta']")),
    pager: rel(q("div[class*='pager']")),
    rail: rel(q("aside")),
    railTitle: rel(q("h2[class*='railTitle']")),
    stats: rel(q("div[class*='stats']")),
    visual: rel(q("div[class*='visual']")),
    monoliths: rel(q("div[class*='monoliths']")),
    codeWindow: rel(q("div[class*='codeWindow']")),
    tree: rel(q("figure[class*='treeCard']")),
    orbit: rel(q("svg[class*='orbit']")),
    sparkle: rel(q("div[class*='sparkle']")),
  };
});
console.log(JSON.stringify(out, null, 1));
await browser.close();
