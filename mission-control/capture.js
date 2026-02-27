const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.goto('http://localhost:3000/login');
  await page.fill('input[name="password"]', process.env.LOCAL_DASHBOARD_PASSWORD || 'demo123');
  await page.click('button[type="submit"]');
  await page.waitForTimeout(2000);
  await page.screenshot({ path: 'mission_control_dashboard.png', fullPage: true });
  await browser.close();
})();
