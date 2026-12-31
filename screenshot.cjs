const { chromium } = require("playwright");

(async () => {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage({ viewport: { width: 800, height: 600 } });

  await page.goto('http://localhost:5276/notes');
  await page.waitForTimeout(3000);

  const url = page.url();
  console.log('Current URL:', url);

  await page.screenshot({ path: '/tmp/notes-page.png', fullPage: false });
  console.log('Screenshot saved to /tmp/notes-page.png');

  // Also extract the gutter DOM info
  const gutterInfo = await page.evaluate(() => {
    const gutterElements = document.querySelectorAll('.cm-gutterElement');
    const lineElements = document.querySelectorAll('.cm-line');
    const result = {
      gutters: [],
      lines: [],
    };
    gutterElements.forEach(el => {
      result.gutters.push({
        text: el.textContent,
        top: el.getBoundingClientRect().top,
        height: el.getBoundingClientRect().height,
        marginTop: el.style.marginTop,
      });
    });
    lineElements.forEach(el => {
      result.lines.push({
        text: el.textContent?.substring(0, 40),
        top: el.getBoundingClientRect().top,
        height: el.getBoundingClientRect().height,
      });
    });
    return result;
  });
  console.log('\nGutter elements:', JSON.stringify(gutterInfo.gutters, null, 2));
  console.log('\nLine elements:', JSON.stringify(gutterInfo.lines, null, 2));

  await browser.close();
})();
