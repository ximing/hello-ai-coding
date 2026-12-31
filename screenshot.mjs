import { chromium } from "playwright";

const browser = await chromium.launch({ headless: true });
const page = await browser.newPage({ viewport: { width: 800, height: 600 } });

await page.goto('http://localhost:5276/notes');
await page.waitForTimeout(3000);

const url = page.url();
console.log('Current URL:', url);

await page.screenshot({ path: '/tmp/notes-page.png', fullPage: false });
console.log('Screenshot saved to /tmp/notes-page.png');

await browser.close();
