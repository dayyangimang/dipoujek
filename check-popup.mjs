import { chromium } from 'playwright';
import { fileURLToPath } from 'url';
import { dirname, resolve } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const filePath = resolve(__dirname, 'index.html');
const fileUrl = `file:///${filePath.replace(/\\/g, '/')}`;

const browser = await chromium.launch({ headless: false, slowMo: 300 });
const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
const page = await context.newPage();

await page.goto(fileUrl);
await page.waitForLoadState('domcontentloaded');

console.log('Page loaded, clicking menu toggle...');
await page.click('#menuToggle');
await page.waitForTimeout(500);

const dropdown = page.locator('#menuDropdown');
const isOpen = await dropdown.getAttribute('class');
console.log('Dropdown classes:', isOpen);

const bounds = await dropdown.boundingBox();
console.log('Dropdown bounds:', bounds);

const viewport = page.viewportSize();
console.log('Viewport:', viewport);

const container = page.locator('.bento-container');
const containerBounds = await container.boundingBox();
console.log('Container bounds:', containerBounds);

// Screenshot
await page.screenshot({ path: resolve(__dirname, 'popup-check.png'), fullPage: false });
console.log('Screenshot saved to popup-check.png');

await browser.close();