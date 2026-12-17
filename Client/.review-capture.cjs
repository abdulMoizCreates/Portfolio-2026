/* eslint-disable @typescript-eslint/no-require-imports */
const { chromium } = require('playwright');
const path = require('node:path');

(async () => {
  const browser = await chromium.launch();
  const base = 'http://localhost:3000';
  const desktopTargets = [
    ['hero', '#hero'], ['about', '#about'], ['development', '#development'],
    ['visual-design', '#visual-design'], ['video-editing', '#video-editing'],
    ['ai-filmmaking', '#ai-filmmaking'], ['work', '#work'], ['contact', '#contact'],
  ];
  const viewports = [
    { name: '1920', width: 1920, height: 1080, targets: desktopTargets },
    { name: '1024', width: 1024, height: 768, targets: [['hero', '#hero'], ['work', '#work']] },
    { name: '390', width: 390, height: 844, targets: [['hero', '#hero'], ['about', '#about'], ['development', '#development'], ['work', '#work'], ['contact', '#contact']] },
  ];
  for (const viewport of viewports) {
    const context = await browser.newContext({ viewport: { width: viewport.width, height: viewport.height }, reducedMotion: 'reduce' });
    const page = await context.newPage();
    await page.goto(base, { waitUntil: 'networkidle' });
    await page.evaluate(() => document.fonts.ready);
    for (const [name, selector] of viewport.targets) {
      await page.evaluate((target) => {
        const element = document.querySelector(target);
        if (element) window.scrollTo(0, element.getBoundingClientRect().top + window.scrollY);
      }, selector);
      await page.waitForTimeout(120);
      await page.screenshot({ path: path.join(process.cwd(), `review-${name}-${viewport.name}.png`) });
    }
    await context.close();
  }
  await browser.close();
})().catch((error) => { console.error(error); process.exit(1); });
