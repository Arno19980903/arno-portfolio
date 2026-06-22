import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const { chromium } = require("playwright");

const browser = await chromium.launch({
  headless: true,
  executablePath: "C:/Program Files/Google/Chrome/Application/chrome.exe",
});

const page = await browser.newPage({ viewport: { width: 1512, height: 900 } });

await page.goto("https://www.aixc4d.com/", {
  waitUntil: "domcontentloaded",
  timeout: 45000,
});
await page.waitForTimeout(5000);

const marks = [0, 850, 1500, 2200, 3000];
for (const y of marks) {
  await page.evaluate((scrollY) => window.scrollTo(0, scrollY), y);
  await page.waitForTimeout(1200);
  await page.screenshot({ path: `artifacts/reference/aixc4d-${y}.png`, fullPage: false });
}

const texts = await page.evaluate(() =>
  [...document.querySelectorAll("h1,h2,h3,p,a,span,div")]
    .map((el) => (el.textContent || "").trim())
    .filter(Boolean)
    .filter((text) =>
      ["作品", "Works", "Case", "AI漫剧", "TVC", "三维产品", "Agent"].some((keyword) =>
        text.includes(keyword),
      ),
    )
    .slice(0, 80),
);

const bodyHeight = await page.evaluate(() => document.documentElement.scrollHeight);
console.log(JSON.stringify({ bodyHeight, texts }, null, 2));

await browser.close();
