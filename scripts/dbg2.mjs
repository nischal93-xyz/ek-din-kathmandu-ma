import { chromium } from '@playwright/test';
const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const p = await b.newPage({ viewport: { width: 960, height: 540 } });
p.on('console', (m) => { if (!/ReadPixels/.test(m.text())) console.log(m.type(), m.text().slice(0, 300)); });
p.on('pageerror', (e) => console.log('PAGEERROR', e.message));
await p.goto('http://localhost:4173/?test=1&quality=low&missions=1&new=1&auto=1&jump=' + (process.argv[2] || '4.0'));
await p.waitForFunction(() => window.__game && window.__game.ready, null, { timeout: 180000 });
await p.evaluate(() => window.__game.debug.toTarget()); await p.waitForTimeout(800); await p.keyboard.press('KeyE');
for (let i = 0; i < 12; i++) {
  await p.waitForTimeout(4000);
  const r = await p.evaluate(() => { const g = window.__game, c = g.camera; let bad = []; g.scene.traverse((o) => { if (o.isMesh || o.isLineSegments) { const e = o.matrixWorld.elements; if (e.some((v) => !isFinite(v))) bad.push(o.name || o.type); } }); return { cam: c.position.toArray().map((v) => +v.toFixed(2)), q: c.quaternion.toArray().map((v) => +v.toFixed(2)), bad: bad.slice(0, 5), mg: !!document.querySelector('.mg'), m: g.debug.mission().id }; });
  console.log(JSON.stringify(r));
}
await p.screenshot({ path: 'tests/screenshots/dev-kite.png' });
await b.close();
