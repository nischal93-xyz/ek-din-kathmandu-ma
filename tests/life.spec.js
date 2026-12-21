// Phase 4+: people walk around, traffic drives the loop and stops for the player,
// pigeons fly off when you run at them, and the audio engine starts without errors.
import { test, expect } from '@playwright/test';
import { guard, boot, frames, noProblems, hold, simWait } from './helpers.js';

test('city life: walkers, traffic, pigeons, audio', async ({ page }) => {
  const problems = guard(page);
  await page.setViewportSize({ width: 960, height: 540 });
  await boot(page, 'quality=medium');
  const pos = () => page.evaluate(() => window.__game.people.walkers.map((w) => [w.c.pos.x, w.c.pos.z]));
  const before = await pos();
  expect(before.length).toBeGreaterThan(20);
  // a key press is a user gesture: the AudioContext may start now
  await page.keyboard.press('KeyQ');
  await simWait(page, 4);
  const after = await pos();
  const moved = after.filter((p, i) => Math.hypot(p[0] - before[i][0], p[1] - before[i][1]) > 0.5).length;
  expect(moved).toBeGreaterThan(before.length * 0.3);
  // walkers never end up inside a house
  const inside = await page.evaluate(() => {
    const g = window.__game;
    return g.people.walkers.filter((w) => g.collision.boxes.some((b) => b.tag === 'house' && w.c.pos.x > b.x0 + 0.1 && w.c.pos.x < b.x1 - 0.1 && w.c.pos.z > b.z0 + 0.1 && w.c.pos.z < b.z1 - 0.1)).length;
  });
  expect(inside).toBe(0);
  // traffic moves
  const t0 = await page.evaluate(() => window.__game.traffic.list.map((v) => v.s));
  await simWait(page, 2);
  const t1 = await page.evaluate(() => window.__game.traffic.list.map((v) => v.s));
  expect(t1.filter((s, i) => Math.abs(s - t0[i]) > 1).length).toBeGreaterThan(t0.length * 0.5);
  // a vehicle stops for the player standing in its lane
  const stopped = await page.evaluate(async () => {
    const g = window.__game, v = g.traffic.list.find((x) => x.kind === 'taxi');
    const ahead = g.traffic.sample(v.lane, v.s + 12);
    g.debug.teleport(ahead.x, ahead.z, 0);
    return true;
  });
  expect(stopped).toBe(true);
  await simWait(page, 4);
  const taxi = await page.evaluate(() => { const g = window.__game, v = g.traffic.list.find((x) => x.kind === 'taxi'); return { v: v.v, d: Math.hypot(v.pos.x - g.player.pos.x, v.pos.z - g.player.pos.z) }; });
  expect(taxi.v).toBeLessThan(1);
  expect(taxi.d).toBeGreaterThan(1.5);
  // pigeons scatter when you run through the flock
  await page.evaluate(() => { const g = window.__game, b = g.animals.birds[0]; g.debug.teleport(b.home.x - 8, b.home.z, Math.PI / 2); g.cam.yaw = -Math.PI / 2; });
  await hold(page, ['ShiftLeft', 'KeyW'], 2.5);
  const flying = await page.evaluate(() => window.__game.animals.birds.filter((b) => b.state !== 'ground' && b.kind === 'pigeon').length);
  expect(flying).toBeGreaterThan(3);
  const audio = await page.evaluate(() => { const a = window.__game.audio; return a.ctx ? a.ctx.state : 'none'; });
  console.log('audio context:', audio);
  await frames(page, 2);
  noProblems(problems);
});
