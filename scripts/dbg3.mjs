import { chromium } from '@playwright/test';
const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const p = await b.newPage({ viewport: { width: 960, height: 540 } });
p.on('console', (m) => { if (!/ReadPixels/.test(m.text())) console.log(m.type(), m.text().slice(0, 300)); });
p.on('pageerror', (e) => console.log('PAGEERROR', e.message));
await p.goto('http://localhost:4173/?test=1&quality=low');
await p.waitForFunction(() => window.__game && window.__game.ready, null, { timeout: 180000 });
console.log('ready');
await p.locator('.title-screen .btn').first().click();
for (let i = 0; i < 15; i++) {
  await p.waitForTimeout(3000);
  const r = await p.evaluate(() => ({ t: window.__game.time, paused: window.__game.paused, m: window.__game.debug.mission(), dlg: !!document.querySelector('.dialogue'), title: !!document.querySelector('.title-screen'), ov: [...document.querySelectorAll('.overlay')].map(e=>e.className) }));
  console.log(JSON.stringify(r));
  await p.keyboard.press('KeyE');
}
await p.screenshot({ path: 'tests/screenshots/dev-ui.png' });
await b.close();
