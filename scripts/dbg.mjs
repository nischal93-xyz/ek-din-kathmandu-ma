import { chromium } from '@playwright/test';
const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const p = await b.newPage({ viewport: { width: 960, height: 540 } });
p.on('console', (m) => { if (!/ReadPixels/.test(m.text())) console.log(m.type(), m.text().slice(0, 400)); });
p.on('pageerror', (e) => console.log('PAGEERROR', e.message, e.stack?.slice(0, 600)));
await p.goto('http://localhost:4173/?test=1&quality=low&missions=1&new=1&auto=1');
await p.waitForFunction(() => window.__game && window.__game.ready, null, { timeout: 180000 });
for (let i = 0; i < 40; i++) {
  const m = await p.evaluate(() => window.__game.debug.mission());
  console.log(i, m.mission, m.step, m.id, m.busy);
  if (m.mission >= 2) break;
  if (!m.busy && m.target) { await p.evaluate(() => window.__game.debug.toTarget()); await p.waitForTimeout(500); await p.keyboard.press('KeyE'); }
  await p.waitForTimeout(3000);
}
await b.close();
