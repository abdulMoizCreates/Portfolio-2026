import { chromium } from "playwright";

const files = [
  "/assets/portrait/abdul-moiz-portrait-cutout.png",
  "/assets/portrait/abdul-moiz-portrait.webp",
  "/assets/portrait/abdul-moiz-portrait-source.png",
];

const browser = await chromium.launch();
const page = await browser.newPage();
await page.goto("http://localhost:3000");

for (const file of files) {
  const abs = "http://localhost:3000" + file;
  const info = await page.evaluate(async (src) => {
    const img = new Image();
    img.src = src;
    await img.decode();
    const c = document.createElement("canvas");
    c.width = img.naturalWidth;
    c.height = img.naturalHeight;
    const ctx = c.getContext("2d");
    ctx.drawImage(img, 0, 0);
    const { data, width, height } = ctx.getImageData(0, 0, c.width, c.height);
    const px = (x, y) => {
      const i = (y * width + x) * 4;
      return [data[i], data[i + 1], data[i + 2], data[i + 3]];
    };
    let transparent = 0;
    for (let i = 3; i < data.length; i += 4) if (data[i] < 250) transparent++;
    return {
      size: [width, height],
      corners: {
        tl: px(0, 0),
        tr: px(width - 1, 0),
        bl: px(0, height - 1),
        br: px(width - 1, height - 1),
        centerTop: px(width >> 1, 4),
      },
      alphaCoverage: +(transparent / (width * height)).toFixed(3),
    };
  }, abs);
  console.log(file, JSON.stringify(info));
}

await browser.close();
