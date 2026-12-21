// Phase 6+: the afternoon and evening missions (5-7) through to the end-of-day summary, with autoplay.
import { test, expect } from '@playwright/test';
import { guard, boot, noProblems, simWait, SHOT_DIR, ensureDir } from './helpers.js';

test('story: Dashain afternoon, Tihar evening and night, to the summary', async ({ page }) => {
  test.setTimeout(3_600_000);
  ensureDir();
  const problems = guard(page);
  await page.setViewportSize({ width: 1280, height: 720 });
  await boot(page, `quality=low&missions=1&new=1&auto=1&jump=${process.env.JUMP || '4.0'}`);
  let last = '', same = 0, summarySeen = false;
  for (let n = 0; n < 600; n++) {
    const m = await page.evaluate(() => window.__game.debug.mission());
    if (m.id === null) { console.log('end', JSON.stringify(m)); break; }
    const key = `${m.mission}.${m.step}`;
    if (key !== last) { last = key; same = 0; await page.screenshot({ path: `${SHOT_DIR}/mission-e-${m.mission}-${m.step}-${m.id}.png` }); }
    if (m.busy && same % 3 === 1 && same < 40) await page.screenshot({ path: `${SHOT_DIR}/mission-e-${m.mission}-${m.step}-${m.id}-${same}.png` });
    if (!summarySeen && (await page.locator('.summary').count())) { summarySeen = true; await page.screenshot({ path: `${SHOT_DIR}/mission-e-summary.png` }); }
    if (!m.busy && m.target) { await page.evaluate(() => window.__game.debug.toTarget()); await simWait(page, 0.3); await page.keyboard.press('KeyE'); }
    await simWait(page, 1.0);
    if (++same > 160) throw new Error('stuck at ' + key + ' ' + JSON.stringify(m));
  }
  const end = await page.evaluate(() => window.__game.debug.mission());
  expect(end.finished).toBe(true);
  expect(summarySeen).toBe(true);
  noProblems(problems);
});
