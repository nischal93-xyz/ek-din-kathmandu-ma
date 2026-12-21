// Screenshot matrix: morning / noon / sunset / night × player camera / aerial × desktop / phone.
// Also logs frame rate, CPU time per frame, draw calls and triangles to tests/screenshots/fps.json.
import { test } from '@playwright/test';
import { guard, boot, frames, noProblems, appendJson, ensureDir, SHOT_DIR } from './helpers.js';

// [name, hour, camera yaw for the player shot]: look east at sunrise, west at sunset
const TIMES = [['morning', 7.1, -0.6], ['noon', 12.5, -2.2], ['sunset', 17.45, 1.75], ['night', 20.5, -2.2]];
const VIEWPORTS = [['desktop', 1280, 720], ['phone', 390, 844]];
const PHASE = process.env.PHASE || 'dev';

for (const [vpName, w, h] of VIEWPORTS) {
  test(`screenshots ${vpName}`, async ({ page }) => {
    const problems = guard(page);
    ensureDir();
    await page.setViewportSize({ width: w, height: h });
    await boot(page, 'quality=medium');
    for (const [tName, hour, yaw] of TIMES) {
      // player camera in the square, looking at the pagoda
      await page.evaluate(([hour, yaw]) => window.__game.debug.shot({ hour, x: 8, z: 12, yaw, pitch: 0.18, dist: 5 }), [hour, yaw]);
      await frames(page, 4);
      await page.screenshot({ path: `${SHOT_DIR}/${vpName}-${tName}-player.png` });
      const st = await page.evaluate(() => window.__game.debug.stats());
      appendJson('fps.json', { phase: PHASE, viewport: vpName, time: tName, view: 'player', quality: 'medium', fps: +st.fps.toFixed(1), cpuMs: +(st.cpuMs || 0).toFixed(2), drawCalls: st.drawCalls, triangles: st.triangles, date: new Date().toISOString() });
      // from above
      await page.evaluate((hour) => window.__game.debug.shot({ hour, view: 'top', tx: -5, tz: -20, h: 120 }), hour);
      await frames(page, 4);
      await page.screenshot({ path: `${SHOT_DIR}/${vpName}-${tName}-above.png` });
      await page.evaluate(() => window.__game.debug.follow());
    }
    noProblems(problems);
  });
}
