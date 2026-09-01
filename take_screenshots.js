import puppeteer from 'puppeteer-core';
import path from 'path';

const ARTIFACT_DIR = 'C:\\Users\\User\\.gemini\\antigravity-ide\\brain\\a1f627af-ce1a-4cb7-9e2a-bf4db4b67b18';
const CHROME_PATH = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';

const VIEWPORTS = [
  { name: '1440x900_desktop', width: 1440, height: 900, dsf: 1.5 },
  { name: '1280x800_laptop', width: 1280, height: 800, dsf: 1.5 },
  { name: '1024x768_tablet_landscape', width: 1024, height: 768, dsf: 1.5 },
  { name: '834x1194_ipad_pro', width: 834, height: 1194, dsf: 2 },
  { name: '768x1024_ipad_portrait', width: 768, height: 1024, dsf: 2 },
  { name: '430x932_iphone14promax', width: 430, height: 932, dsf: 2 },
  { name: '390x844_iphone14', width: 390, height: 844, dsf: 2 },
  { name: '375x812_iphone13mini', width: 375, height: 812, dsf: 2 },
];

async function capture() {
  console.log('Launching Chrome...');
  const browser = await puppeteer.launch({
    executablePath: CHROME_PATH,
    headless: 'new',
    args: ['--no-sandbox', '--disable-setuid-sandbox', '--enable-webgl', '--ignore-gpu-blocklist', '--use-gl=angle'],
    defaultViewport: { width: 1440, height: 900, deviceScaleFactor: 1.5 },
  });

  const page = await browser.newPage();
  page.on('console', msg => console.log('PAGE LOG:', msg.text()));
  page.on('pageerror', err => console.log('PAGE ERROR:', err.message));
  console.log('Navigating to http://localhost:5173/ ...');
  await page.goto('http://localhost:5173/', { waitUntil: 'networkidle0', timeout: 30000 });

  // 1. Detailed Section Walkthrough on Primary Desktop (1440x900)
  console.log('--- CAPTURING PRIMARY DESKTOP (1440x900) ---');
  await page.setViewport({ width: 1440, height: 900, deviceScaleFactor: 1.5 });
  await page.evaluate(() => window.scrollTo(0, 0));
  await new Promise(r => setTimeout(r, 1000));
  await page.screenshot({ path: path.join(ARTIFACT_DIR, '01_hero_arrival_1440.png') });

  // About Shot
  await page.evaluate(() => {
    const el = document.getElementById('about');
    if (el) el.scrollIntoView({ behavior: 'instant', block: 'center' });
  });
  await new Promise(r => setTimeout(r, 1000));
  await page.screenshot({ path: path.join(ARTIFACT_DIR, '02_about_1440.png') });

  // Featured Work
  await page.evaluate(() => {
    const el = document.getElementById('shot-dunowen');
    if (el) el.scrollIntoView({ behavior: 'instant', block: 'center' });
  });
  await new Promise(r => setTimeout(r, 1000));
  await page.screenshot({ path: path.join(ARTIFACT_DIR, '03_featured_dunowen_1440.png') });

  // In Progress
  await page.evaluate(() => {
    const el = document.getElementById('shot-civilisation');
    if (el) el.scrollIntoView({ behavior: 'instant', block: 'center' });
  });
  await new Promise(r => setTimeout(r, 1000));
  await page.screenshot({ path: path.join(ARTIFACT_DIR, '04_in_progress_civ_1440.png') });

  // Services
  await page.evaluate(() => {
    const el = document.getElementById('services');
    if (el) el.scrollIntoView({ behavior: 'instant', block: 'start' });
  });
  await new Promise(r => setTimeout(r, 1000));
  await page.screenshot({ path: path.join(ARTIFACT_DIR, '05_services_1440.png') });

  // Process
  await page.evaluate(() => {
    const el = document.getElementById('process');
    if (el) el.scrollIntoView({ behavior: 'instant', block: 'center' });
  });
  await new Promise(r => setTimeout(r, 1000));
  await page.screenshot({ path: path.join(ARTIFACT_DIR, '06_process_1440.png') });

  // Contact
  await page.evaluate(() => {
    const el = document.getElementById('contact');
    if (el) el.scrollIntoView({ behavior: 'instant', block: 'center' });
  });
  await new Promise(r => setTimeout(r, 1000));
  await page.screenshot({ path: path.join(ARTIFACT_DIR, '07_contact_1440.png') });

  // 2. Full Multi-Viewport Responsive Matrix Audit
  console.log('--- RUNNING FULL VIEWPORT AUDIT MATRIX ---');
  for (const vp of VIEWPORTS) {
    console.log(`Auditing Viewport: ${vp.name} (${vp.width}x${vp.height})...`);
    await page.setViewport({ width: vp.width, height: vp.height, deviceScaleFactor: vp.dsf });
    
    // Check Hero & overflow
    await page.evaluate(() => window.scrollTo(0, 0));
    await new Promise(r => setTimeout(r, 800));
    
    const overflowX = await page.evaluate(() => {
      return document.documentElement.scrollWidth > document.documentElement.clientWidth;
    });
    console.log(`  -> ${vp.name} horizontal overflow: ${overflowX ? 'FAIL (OVERFLOW)' : 'PASS (0 overflow)'}`);

    await page.screenshot({ path: path.join(ARTIFACT_DIR, `hero_${vp.name}.png`) });

    // Also capture Services on mobile/tablets
    if (vp.width <= 1024) {
      await page.evaluate(() => {
        const el = document.getElementById('services');
        if (el) el.scrollIntoView({ behavior: 'instant', block: 'start' });
      });
      await new Promise(r => setTimeout(r, 800));
      await page.screenshot({ path: path.join(ARTIFACT_DIR, `services_${vp.name}.png`) });
    }
  }

  console.log('All responsive screenshots and overflow checks completed successfully!');
  await browser.close();
}

capture().catch(err => {
  console.error('Error during capture:', err);
  process.exit(1);
});
