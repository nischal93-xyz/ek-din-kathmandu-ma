import './ui/style.css';
// Boot: build the world, create systems, run the loop.
import * as THREE from 'three';
import { Engine } from './core/engine.js';
import { QUALITY, detectDefaultQuality } from './core/quality.js';
import { Input } from './core/input.js';
import { Events } from './core/events.js';
import { GameState } from './core/state.js';
import { loadSettings, saveSettings } from './core/save.js';
import { setLang } from './core/i18n.js';
import { buildWorld } from './world/world.js';
import { DayCycle } from './world/daycycle.js';
import { Crowd } from './npc/crowd.js';
import { Player } from './player/player.js';
import { FollowCamera } from './camera/followCamera.js';
import { POI } from './world/layout.js';
import { Festival } from './world/festival.js';
import { People } from './npc/npcs.js';
import { Animals } from './npc/animals.js';
import { Traffic } from './vehicles/vehicles.js';
import { Audio } from './audio/audio.js';
import { Hud } from './ui/hud.js';
import { Interior } from './world/interior.js';
import { Family } from './npc/family.js';
import { MissionRunner } from './missions/runner.js';
import { t } from './core/i18n.js';
import { Minimap } from './ui/minimap.js';
import { TouchControls, PauseMenu, showTitle } from './ui/menus.js';

const params = new URLSearchParams(location.search);
const settings = Object.assign({ quality: detectDefaultQuality(), volume: 0.8, muted: false, lang: 'en', sens: 1 }, loadSettings() || {});
if (params.get('quality') && QUALITY[params.get('quality')]) settings.quality = params.get('quality');
if (params.get('lang') === 'ne' || params.get('lang') === 'en') settings.lang = params.get('lang');

const game = {
  params, settings, systems: [], paused: false, time: 0,
  uniforms: { uNight: { value: 0 }, uPower: { value: 1 }, uTime: { value: 0 }, uWind: { value: 0.5 } },
  saveSettings: () => saveSettings(game.settings),
  t,
  autoplay: params.get('auto') === '1',
  tickers: [],
  // run fn(dt) every frame until it returns false
  addTicker(fn) { game.tickers.push(fn); },
  // wait in game time (pauses with the game)
  wait(sec) { return new Promise((res) => { let left = sec; game.addTicker((dt) => { left -= dt; if (left <= 0) { res(); return false; } return true; }); }); },
};
window.__game = game;

function setLoad(text, frac) {
  const f = document.getElementById('load-fill'), t = document.getElementById('load-text');
  if (f) f.style.width = Math.round(frac * 100) + '%';
  if (t && text) t.textContent = text;
}

async function boot() {
  setLang(settings.lang);
  const canvas = document.getElementById('game');
  game.quality = QUALITY[settings.quality];
  game.engine = new Engine(canvas, game.quality);
  game.renderer = game.engine.renderer; game.scene = game.engine.scene; game.camera = game.engine.camera;
  game.events = new Events();
  game.input = new Input(canvas);
  game.state = new GameState(game.events);
  await buildWorld(game, setLoad);
  setLoad('Waking up the city…', 0.9);
  game.day = new DayCycle(game);
  game.day.setShadowQuality(game.quality);
  game.crowd = new Crowd(game.scene, 180);
  game.player = new Player(game);
  game.cam = new FollowCamera(game);
  setLoad('Hanging marigolds and lighting diyos…', 0.94);
  await new Promise((r) => setTimeout(r, 0));
  game.festival = new Festival(game);
  game.systems.push(game.festival);
  setLoad('Filling the streets…', 0.97);
  await new Promise((r) => setTimeout(r, 0));
  game.people = new People(game);
  game.animals = new Animals(game);
  game.traffic = new Traffic(game);
  game.audio = new Audio(game);
  game.systems.push(game.people, game.animals, game.traffic, game.audio);
  game.interior = new Interior(game);
  game.family = new Family(game);
  game.hud = new Hud(game);
  game.missions = new MissionRunner(game);
  game.systems.push({ update: (dt) => game.interior.tick(dt) }, game.missions, { update: () => game.hud.update() });
  game.minimap = new Minimap(game, game.hud.minimap);
  game.touch = new TouchControls(game);
  game.pause = new PauseMenu(game);
  game.cam.sens = settings.sens ?? 1;
  game.systems.push({ update: () => { game.touch.update(); if (game.hud.visible) game.minimap.draw(); } });
  if (params.get('new') === '1') game.state.reset();
  else game.state.load();
  // dev/test shortcut: ?jump=3.1 starts at mission 3, step 1
  if (params.get('jump')) {
    const [m, st] = params.get('jump').split('.').map(Number);
    Object.assign(game.state.s, { mission: m, step: st || 0, player: null });
    // the clock as it would be at that point of the day
    let h = 6; game.missions.missions.forEach((ms, i) => ms.steps.forEach((x, j) => { if ((i < m || (i === m && j < (st || 0))) && x.hourAfter) h = x.hourAfter; }));
    game.state.s.hour = h;
  }
  game.player.teleport(POI.playerStart.x, POI.playerStart.z, Math.PI);
  if (params.get('hour')) game.state.setHour(Number(params.get('hour')));
  game.hud.refresh();
  // compile shaders before the first frame to avoid a hitch
  game.day.update(game.state.hour, game.player.pos, 0);
  game.cam.update(0.016, true);
  game.crowd.update(0.016, game.camera);
  game.renderer.compile(game.scene, game.camera);
  // also compile the indoor lighting variant now, so walking into the house never stutters
  game.interior.setActive(true); game.renderer.compile(game.scene, game.camera); game.interior.setActive(false);
  setLoad('Ready', 1);
  document.getElementById('loading').classList.add('done');
  game.ready = true;
  requestAnimationFrame(loop);
  if (params.get('missions') !== '0') {
    if (!game.autoplay && !params.get('jump') && params.get('new') !== '1' && params.get('title') !== '0') await showTitle(game);
    game.missions.start();
  }
}

function loop(now) {
  requestAnimationFrame(loop);
  const dt = game.engine.tick(now);
  const c0 = performance.now();
  game.time += dt;
  game.uniforms.uTime.value = game.time;
  if (!game.paused) game.player.update(dt);
  if (game.tickers.length && !game.paused) { const list = game.tickers; game.tickers = []; for (const f of list) if (f(dt) !== false) game.tickers.push(f); }
  for (const s of game.systems) s.update?.(dt);
  game.cam.update(dt);
  game.crowd.update(dt, game.camera);
  game.day.update(game.state.hour, game.player.pos, dt);
  game.sky.mesh.position.copy(game.camera.position);
  const c1 = performance.now();
  game.engine.render();
  const st = game.engine.stats;
  st.cpuMs = st.cpuMs ? st.cpuMs * 0.9 + (c1 - c0) * 0.1 : c1 - c0;
  game.input.endFrame();
}

// Test / debug API (used by Playwright)
game.debug = {
  setHour: (h) => game.state.setHour(h),
  teleport: (x, z, yaw) => game.player.teleport(x, z, yaw),
  mission: () => { const r = game.missions, s = game.state.s; return { mission: s.mission, step: s.step, id: r.step?.id || null, busy: r.busy, target: r.target(), hour: s.hour, rupees: s.rupees, khusi: s.khusi, moments: s.moments.slice(), finished: s.finished }; },
  // walk-free shortcut for tests: stand right at the current objective
  toTarget: () => { const tg = game.missions.target(); if (tg) game.player.teleport(tg.x + 0.6, tg.z + 0.6, game.player.yaw); return !!tg; },
  stats: () => ({ ...game.engine.stats, x: game.player.pos.x, y: game.player.pos.y, z: game.player.pos.z }),
  topView: (x = 0, z = -10, h = 170) => { game.cam.setShot(new THREE.Vector3(x + 60, h, z + 90), new THREE.Vector3(x, 0, z), 0); },
  follow: () => game.cam.follow(),
  // one call to set up a screenshot: {hour, x, z, yaw, view: 'player'|'top'|'shot', cam:[x,y,z], look:[x,y,z], pitch, dist}
  shot: (s) => {
    if (s.hour !== undefined) game.state.setHour(s.hour);
    if (s.x !== undefined) game.player.teleport(s.x, s.z, s.yaw ?? game.player.yaw);
    if (s.view === 'top') game.debug.topView(s.tx ?? game.player.pos.x, s.tz ?? game.player.pos.z, s.h ?? 150);
    else if (s.view === 'shot') game.cam.setShot(new THREE.Vector3(...s.cam), new THREE.Vector3(...s.look), 0, s.fov);
    else { game.cam.follow(); if (s.camYaw !== undefined) game.cam.yaw = s.camYaw; else game.cam.yaw = game.player.yaw + Math.PI; if (s.pitch !== undefined) game.cam.pitch = s.pitch; if (s.dist) game.cam.wantDist = s.dist; game.cam.update(0.016, true); }
  },
};

boot().catch((e) => { console.error(e); setLoad('Something went wrong: ' + e.message, 1); });
