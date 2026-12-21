// Dev helper: node scripts/shot.mjs '<json list of shots>' -> tests/screenshots/dev-*.png
import { chromium } from '@playwright/test';
const shots = JSON.parse(process.argv[2] || '[{"name":"a","hour":8}]');
const vp = JSON.parse(process.argv[3] || '{"width":1280,"height":720}');
const q = process.argv[4] || 'medium';
const browser = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const page = await browser.newPage({ viewport: vp });
const logs = [];
page.on('console', (m) => { if (['error', 'warning'].includes(m.type())) logs.push(m.type() + ': ' + m.text()); });
page.on('pageerror', (e) => logs.push('pageerror: ' + e.message));
const t0 = Date.now();
await page.goto(`http://localhost:4173/?quality=${q}&test=1&${process.argv[5] || "missions=0"}`);
await page.waitForFunction(() => window.__game && window.__game.ready, null, { timeout: 180000 });
console.log('ready in', (Date.now() - t0) / 1000, 's');
for (const s of shots) {
  await page.evaluate((s) => window.__game.debug.shot(s), s);
  await page.waitForTimeout(s.wait ?? 1500);
  await page.screenshot({ path: `tests/screenshots/dev-${s.name}.png` });
  const st = await page.evaluate(() => window.__game.debug.stats());
  console.log(s.name, JSON.stringify(st));
}
console.log(logs.join('\n'));
await browser.close();
