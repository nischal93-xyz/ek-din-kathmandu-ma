// Phase 5+: play the story with the autoplay brain driving every mini-game. The test walks
// (teleports) to each objective, presses E, takes a screenshot of every scene, and reloads the
// page halfway to check the save.
import { test, expect } from '@playwright/test';
import { guard, boot, noProblems, simWait, SHOT_DIR, ensureDir } from './helpers.js';

const UNTIL = process.env.UNTIL_MISSION ? Number(process.env.UNTIL_MISSION) : 99;
// vary the full playthroughs: where the reload happens, and extra settings (e.g. lang=ne&quality=medium)
const RELOAD_AT = process.env.RELOAD_AT ? Number(process.env.RELOAD_AT) : 2;
const EXTRA = process.env.EXTRA ? '&' + process.env.EXTRA : '';
const TAG = process.env.TAG || '';

async function playUntil(page, stopAt, shots, tag) {
  let last = '', same = 0;
  for (let guardN = 0; guardN < 400; guardN++) {
    if (!shots.summary && (await page.locator('.summary').count())) { shots.summary = true; await page.screenshot({ path: `${SHOT_DIR}/mission-${tag}-summary.png` }); }
    const m = await page.evaluate(() => window.__game.debug.mission());
    if ((m.finished && !m.busy) || m.id === null) return m;
    if (m.mission >= stopAt && m.target && !m.busy) return m; // stop at a free-roam step
    const key = `${m.mission}.${m.step}`;
    if (key !== last) {
      last = key; same = 0;
      await page.waitForTimeout(200);
      await page.screenshot({ path: `${SHOT_DIR}/mission-${tag}-${m.mission}-${m.step}-${m.id}.png` });
      shots.push(key);
    }
    // a few frames from inside every scene and mini-game
    if (m.busy && same % 3 === 1 && same < 30) await page.screenshot({ path: `${SHOT_DIR}/mission-${tag}-${m.mission}-${m.step}-${m.id}-${same}.png` });
    if (!m.busy && m.target) {
      await page.evaluate(() => window.__game.debug.toTarget());
      await simWait(page, 0.3);
      await page.keyboard.press('KeyE');
    }
    await simWait(page, 1.0);
    if (++same > 140) throw new Error('stuck at ' + key + ' ' + JSON.stringify(m));
  }
  throw new Error('too many iterations');
}

test('story: missions play through with autoplay, saving survives a reload', async ({ page }) => {
  test.setTimeout(3_600_000);
  ensureDir();
  const problems = guard(page);
  await page.setViewportSize(process.env.PHONE ? { width: 390, height: 844 } : { width: 1280, height: 720 });
  await boot(page, 'quality=low&missions=1&new=1&auto=1' + EXTRA);
  const shots = [];
  // first half
  const mid = await playUntil(page, Math.min(RELOAD_AT, UNTIL), shots, 'a' + TAG);
  console.log('before reload', JSON.stringify(mid));
  await simWait(page, 6); // let the autosave run
  await page.goto('/?test=1&quality=low&missions=1&auto=1' + EXTRA);
  await page.waitForFunction(() => window.__game && window.__game.ready, null, { timeout: 180_000 });
  const after = await page.evaluate(() => window.__game.debug.mission());
  console.log('after reload', JSON.stringify(after));
  expect(after.mission).toBe(mid.mission);
  expect(after.step).toBe(mid.step);
  expect(after.rupees).toBe(mid.rupees);
  expect(after.moments).toEqual(mid.moments);
  const end = await playUntil(page, UNTIL, shots, 'b' + TAG);
  console.log('end', JSON.stringify(end));
  expect(end.moments.length).toBeGreaterThan(4);
  if (UNTIL >= 7) {
    // the whole day was played: the summary must be up
    expect(end.finished).toBe(true);
    expect(shots.summary).toBe(true);
  }
  noProblems(problems);
});
