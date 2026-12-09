import { chromium } from "playwright";
import { pathToFileURL } from "node:url";

const browser = await chromium.launch({
  headless: true,
  args: ["--no-sandbox", "--disable-dev-shm-usage"],
});
const page = await browser.newPage({
  viewport: { width: 1200, height: 630 },
  deviceScaleFactor: 1,
});
await page.goto(pathToFileURL("/workspace/.grok/og-stage/card.html").href);
await page.evaluate(async () => {
  await document.fonts.ready;
});
const faces = await page.evaluate(() =>
  [...document.fonts].map((f) => `${f.family} ${f.weight} ${f.status}`),
);
console.log(faces.join("\n"));
await page.screenshot({
  path: "/workspace/.grok/og-stage/card.png",
  type: "png",
  clip: { x: 0, y: 0, width: 1200, height: 630 },
});
await browser.close();
