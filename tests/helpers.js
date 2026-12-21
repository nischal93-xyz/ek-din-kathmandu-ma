// Shared Playwright helpers: error guards, boot, screenshots, fps logging.
import { expect } from '@playwright/test';
import fs from 'node:fs';

// Headless Chrome renders WebGL in software (SwiftShader) and composites by reading the canvas back,
// which makes Chrome itself print this driver performance note. It is not produced by the game.
const HARNESS_NOISE = [/GL Driver Message \(OpenGL, Performance, GL_CLOSE_PATH_NV, High\): GPU stall due to ReadPixels/];

export function guard(page) {
  const problems = [];
  page.on('console', (m) => {
    if (m.type() !== 'error' && m.type() !== 'warning') return;
    const text = m.text();
    if (HARNESS_NOISE.some((r) => r.test(text))) return;
    problems.push(`${m.type()}: ${text}`);
  });
  page.on('pageerror', (e) => problems.push(`uncaught: ${e.message}`));
  page.on('requestfailed', (r) => problems.push(`request failed: ${r.url()} ${r.failure()?.errorText}`));
  page.on('response', (r) => { if (r.status() >= 400) problems.push(`HTTP ${r.status()}: ${r.url()}`); });
  return problems;
}

export async function boot(page, query = '') {
  // by default the story does not start, so tests can walk freely; mission tests pass missions=1
  if (!/missions=/.test(query)) query = (query ? query + '&' : '') + 'missions=0';
  await page.goto('/?test=1&' + query);
  await page.waitForFunction(() => window.__game && window.__game.ready, null, { timeout: 180_000 });
}

export async function frames(page, n = 3) {
  // wait until n more frames have actually been rendered
  await page.evaluate((n) => new Promise((res) => { let k = 0; const f = () => (++k >= n ? res() : requestAnimationFrame(f)); requestAnimationFrame(f); }), n);
}

export function noProblems(problems) {
  expect(problems, problems.join('\n')).toEqual([]);
}

export const SHOT_DIR = 'tests/screenshots';
export function ensureDir() { fs.mkdirSync(SHOT_DIR, { recursive: true }); }
export function appendJson(file, entry) {
  ensureDir();
  const p = `${SHOT_DIR}/${file}`;
  let arr = [];
  try { arr = JSON.parse(fs.readFileSync(p, 'utf8')); } catch { arr = []; }
  arr.push(entry);
  fs.writeFileSync(p, JSON.stringify(arr, null, 2));
}

// Hold keys down until the game clock has advanced by `seconds` of simulated time
// (headless software rendering runs at a low frame rate, so wall-clock waits are unreliable).
export async function hold(page, keys, seconds) {
  keys = Array.isArray(keys) ? keys : [keys];
  for (const k of keys) await page.keyboard.down(k);
  await simWait(page, seconds);
  for (const k of keys.slice().reverse()) await page.keyboard.up(k);
}
export async function simWait(page, seconds) {
  const t0 = await page.evaluate(() => window.__game.time);
  await page.waitForFunction((t) => window.__game.time >= t, t0 + seconds, { timeout: 300_000, polling: 100 });
}
