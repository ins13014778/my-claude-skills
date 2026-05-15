const { chromium } = require('playwright');

const TARGET_URL = 'https://www.bing.com/search?q=%E6%9C%B1%E5%85%83%E7%92%8B%20%E7%94%B5%E8%A7%86%E5%89%A7%20%E8%A7%86%E9%A2%91';

(async () => {
  const browser = await chromium.launch({ headless: false, slowMo: 80 });
  const page = await browser.newPage();
  await page.goto(TARGET_URL, { waitUntil: 'domcontentloaded' });
  await page.waitForTimeout(1500);

  // Try to open a video site result (Bilibili/YouTube)
  const videoLink = page.locator('a:has-text("bilibili")').first();
  const ytLink = page.locator('a:has-text("YouTube")').first();
  if (await videoLink.count()) {
    await videoLink.click();
  } else if (await ytLink.count()) {
    await ytLink.click();
  } else {
    const firstResult = page.locator('li.b_algo h2 a').first();
    await firstResult.click();
  }

  await page.waitForLoadState('domcontentloaded');
  await page.waitForTimeout(10 * 60 * 1000);
})();
