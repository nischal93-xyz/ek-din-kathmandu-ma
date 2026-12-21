// Phase 1+: the world loads, the player walks, collides with walls, and the camera stays out of walls.
import { test, expect } from '@playwright/test';
import { guard, boot, frames, noProblems, hold } from './helpers.js';

test('world loads, player walks, collision and camera work', async ({ page }) => {
  const problems = guard(page);
  await page.setViewportSize({ width: 960, height: 540 });
  await boot(page, 'quality=low');
  const info = await page.evaluate(() => ({ houses: window.__game.houses.length, boxes: window.__game.collision.boxes.length }));
  expect(info.houses).toBeGreaterThan(150);

  // walk forward along the east lane
  await page.evaluate(() => { const g = window.__game; g.debug.teleport(60, 0, -Math.PI / 2); g.cam.yaw = Math.PI / 2; });
  await frames(page, 2);
  const a = await page.evaluate(() => window.__game.debug.stats());
  await hold(page, 'KeyW', 2);
  const b = await page.evaluate(() => window.__game.debug.stats());
  expect(Math.hypot(b.x - a.x, b.z - a.z)).toBeGreaterThan(0.8);

  // run (Shift) is faster than walking
  await hold(page, ['ShiftLeft', 'KeyW'], 2);
  const c = await page.evaluate(() => window.__game.debug.stats());
  expect(Math.hypot(c.x - b.x, c.z - b.z)).toBeGreaterThan(Math.hypot(b.x - a.x, b.z - a.z));

  // walk straight into the house wall north of the lane: must not get inside
  await page.evaluate(() => { const g = window.__game; g.debug.teleport(30, -1.5, Math.PI); g.cam.yaw = 0; });
  await hold(page, 'KeyW', 3);
  const inside = await page.evaluate(() => {
    const g = window.__game, p = g.player.pos;
    return g.collision.boxes.some((b) => b.tag === 'house' && p.x > b.x0 + 0.05 && p.x < b.x1 - 0.05 && p.z > b.z0 + 0.05 && p.z < b.z1 - 0.05 && p.y < b.y1 - 1);
  });
  expect(inside).toBe(false);

  // camera never inside a building, even when backed up against a wall
  for (const [x, z, yaw] of [[30, -2.4, 0], [0, -30, Math.PI / 2], [-3, -40, 0.8], [39, 20, 1.57]]) {
    await page.evaluate(([x, z, yaw]) => { const g = window.__game; g.debug.teleport(x, z, yaw); g.cam.yaw = yaw + Math.PI; g.cam.wantDist = 8; }, [x, z, yaw]);
    await frames(page, 4);
    const camInside = await page.evaluate(() => {
      const g = window.__game, c = g.camera.position;
      return g.collision.boxes.some((b) => b.tag !== 'bound' && c.x > b.x0 && c.x < b.x1 && c.z > b.z0 && c.z < b.z1 && c.y > b.y0 && c.y < b.y1);
    });
    expect(camInside).toBe(false);
  }

  // climb the temple plinth steps
  await page.evaluate(() => { const g = window.__game; g.debug.teleport(-10, 8, Math.PI); g.cam.yaw = 0; });
  await hold(page, 'KeyW', 4);
  const y = await page.evaluate(() => window.__game.player.pos.y);
  expect(y).toBeGreaterThan(1.0);
  noProblems(problems);
});
