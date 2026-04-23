// check-dom.js
const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  
  page.on('console', msg => console.log('BROWSER CONSOLE:', msg.text()));
  page.on('pageerror', error => console.error('BROWSER ERROR:', error.message));

  console.log('Navigating to http://localhost:3001 ...');
  try {
    const response = await page.goto('http://localhost:3001', { waitUntil: 'networkidle', timeout: 15000 });
    console.log('Status:', response.status());
    
    const bodyHTML = await page.evaluate(() => document.body.innerHTML);
    const bodyComputedStyles = await page.evaluate(() => {
        const bg = window.getComputedStyle(document.body).backgroundColor;
        const color = window.getComputedStyle(document.body).color;
        return { bg, color };
    });
    console.log('Computed styles:', bodyComputedStyles);
    
    if (bodyHTML.trim() === '<div id="root"></div>' || bodyHTML.includes('<script type="module" src="/src/main.jsx"></script>')) {
        const rootContent = await page.evaluate(() => document.getElementById('root')?.innerHTML || 'NO ROOT');
        console.log('Root content len:', rootContent.length);
        if(rootContent.length < 50) {
            console.log('Root content Snippet:', rootContent);
        }
    } else {
        console.log('Body length:', bodyHTML.length);
    }
  } catch (err) {
    console.log('Navigation failed:', err.message);
  }

  await browser.close();
})();
