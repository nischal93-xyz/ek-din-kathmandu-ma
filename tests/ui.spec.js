// Phase 7+: title screen, starting the day, HUD + minimap, pause menu, settings (language switch),
// and phone controls on a small touch screen.
import { test, expect } from '@playwright/test';
import { guard, noProblems, simWait, SHOT_DIR, ensureDir } from './helpers.js';

async function open(page, q) {
  await page.goto('/?test=1&' + q);
  await page.waitForFunction(() => window.__game && window.__game.ready, null, { timeout: 180_000 });
}
async function advanceTo(page, id) {
  for (let i = 0; i < 120; i++) {
    const m = await page.evaluate(() => window.__game.debug.mission());
    if (m.id === id && !m.busy) return;
    await page.keyboard.press('KeyE');
    await simWait(page, 0.6);
  }
  throw new Error('did not reach ' + id);
}

test('title, HUD, minimap, pause and settings on desktop', async ({ page }) => {
  test.setTimeout(900_000);
  ensureDir();
  const problems = guard(page);
  await page.setViewportSize({ width: 1280, height: 720 });
  await open(page, 'quality=medium');
  await expect(page.locator('.title-screen')).toBeVisible();
  await simWait(page, 2);
  await page.screenshot({ path: `${SHOT_DIR}/ui-desktop-title.png` });
  await page.locator('.title-screen .btn').first().click();
  await advanceTo(page, 'roof');
  await simWait(page, 1);
  await page.screenshot({ path: `${SHOT_DIR}/ui-desktop-hud.png` });
  await expect(page.locator('#minimap')).toBeVisible();
  // pause + settings + Nepali
  await page.keyboard.press('Escape');
  await expect(page.locator('.overlay .panel h2')).toBeVisible();
  expect(await page.evaluate(() => window.__game.paused)).toBe(true);
  await page.screenshot({ path: `${SHOT_DIR}/ui-desktop-pause.png` });
  await page.locator('.menu-col .btn.secondary').click();
  await page.locator('.seg button', { hasText: 'नेपाली' }).click();
  await page.screenshot({ path: `${SHOT_DIR}/ui-desktop-settings-ne.png` });
  await page.locator('.overlay .btn', { hasText: 'फर्कनुस्' }).click();
  await page.locator('.menu-col .btn').first().click();
  expect(await page.evaluate(() => window.__game.paused)).toBe(false);
  await simWait(page, 1);
  await page.screenshot({ path: `${SHOT_DIR}/ui-desktop-hud-ne.png` });
  // the setting is remembered
  expect(await page.evaluate(() => JSON.parse(localStorage.getItem('ekdin-ktm-settings-v1')).lang)).toBe('ne');
  noProblems(problems);
});

test('phone: touch controls and walking with the joystick', async ({ browser }) => {
  test.setTimeout(900_000);
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true, deviceScaleFactor: 2 });
  const page = await ctx.newPage();
  const problems = guard(page);
  await open(page, 'quality=low');
  await simWait(page, 1);
  await page.screenshot({ path: `${SHOT_DIR}/ui-phone-title.png` });
  await page.locator('.title-screen .btn').first().tap();
  // advance the wake-up scene with the on-screen E / taps on the dialogue
  for (let i = 0; i < 120; i++) {
    const m = await page.evaluate(() => window.__game.debug.mission());
    if (m.id === 'roof' && !m.busy) break;
    const d = page.locator('.dialogue');
    if (await d.count()) await d.first().tap({ force: true }).catch(() => {});
    await simWait(page, 0.6);
  }
  await expect(page.locator('.joy')).toBeVisible();
  await expect(page.locator('.tbtn.act')).toBeVisible();
  const a = await page.evaluate(() => window.__game.debug.stats());
  // push the joystick up for a while
  const box = await page.locator('.joy').boundingBox();
  await page.evaluate(({ x, y }) => {
    const j = document.querySelector('.joy');
    const ev = (type, yy) => j.dispatchEvent(new PointerEvent(type, { pointerId: 7, clientX: x, clientY: yy, bubbles: true, pointerType: 'touch' }));
    ev('pointerdown', y); ev('pointermove', y - 60);
  }, { x: box.x + box.width / 2, y: box.y + box.height / 2 });
  await simWait(page, 2);
  const b = await page.evaluate(() => window.__game.debug.stats());
  expect(Math.hypot(b.x - a.x, b.z - a.z)).toBeGreaterThan(0.8);
  await page.screenshot({ path: `${SHOT_DIR}/ui-phone-hud.png` });
  noProblems(problems);
  await ctx.close();
});
