// phone-size check of the end-of-day summary
import { chromium } from '@playwright/test';
const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const p = await b.newPage({ viewport: { width: 390, height: 844 } });
p.on('pageerror', (e) => console.log('PAGEERROR', e.message));
await p.goto('http://localhost:4173/?test=1&quality=low&missions=1&new=1&auto=1&jump=6.2');
await p.waitForFunction(() => window.__game && window.__game.ready, null, { timeout: 180000 });
await p.evaluate(() => window.__game.debug.toTarget()); await p.waitForTimeout(800); await p.keyboard.press('KeyE');
await p.waitForTimeout(3000); await p.screenshot({ path: 'tests/screenshots/dev-phone-sleep.png' });
await p.waitForSelector('.summary', { timeout: 120000 });
await p.evaluate(() => { window.__game.paused = true; });
await p.waitForTimeout(1500);
await p.screenshot({ path: 'tests/screenshots/dev-phone-summary.png' });
await b.close();
