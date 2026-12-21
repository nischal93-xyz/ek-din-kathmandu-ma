// jump to a mission step, trigger it, and take a few screenshots of the scene
import { chromium } from '@playwright/test';
const [jump, name, waits = '6,10'] = process.argv.slice(2);
const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const p = await b.newPage({ viewport: { width: 1280, height: 720 } });
p.on('pageerror', (e) => console.log('PAGEERROR', e.message));
await p.goto('http://localhost:4173/?test=1&quality=low&missions=1&new=1&auto=1&jump=' + jump);
await p.waitForFunction(() => window.__game && window.__game.ready, null, { timeout: 180000 });
await p.evaluate(() => window.__game.debug.toTarget()); await p.waitForTimeout(800); await p.keyboard.press('KeyE');
let i = 0;
for (const w of waits.split(',')) { await p.waitForTimeout(+w * 1000); await p.screenshot({ path: `tests/screenshots/dev-${name}-${i++}.png` }); }
await b.close();
