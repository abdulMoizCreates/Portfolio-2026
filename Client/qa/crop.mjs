import { chromium } from "playwright";
import { tmpdir } from "node:os";

const OUT = process.env.OUT_DIR ?? tmpdir();
const src = process.env.IMAGE_URL;
const [x, y, w, h] = (process.env.CLIP ?? "0,0,800,400").split(",").map(Number);
const scale = Number(process.env.SCALE ?? 2);
const imgW = Number(process.env.IMG_W ?? 1672);
const name = process.env.NAME ?? "crop";

const browser = await chromium.launch();
const page = await browser.newPage({
  viewport: { width: Math.round(w * scale), height: Math.round(h * scale) },
});
await page.setContent(
  `<body style="margin:0;overflow:hidden">
     <div style="width:${Math.round(w * scale)}px;height:${Math.round(h * scale)}px;
       background-image:url('${src}');
       background-size:${imgW * scale}px auto;
       background-position:${-x * scale}px ${-y * scale}px;
       background-repeat:no-repeat"></div>
   </body>`,
);
await page.waitForTimeout(600);
await page.screenshot({ path: `${OUT}/${name}.png` });
await browser.close();
console.log(`${OUT}/${name}.png`);
