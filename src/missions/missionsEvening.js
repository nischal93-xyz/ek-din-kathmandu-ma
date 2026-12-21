// Missions 5-7: Dashain afternoon (kites, ping, tika), Tihar evening (diyos, rangoli, crow/dog/cow,
// Bhai Tika, Deusi-Bhailo) and night (cards, power cut, sleep, end-of-day summary).
import * as THREE from 'three';
import { POI } from '../world/layout.js';
import { ROOM } from '../world/interior.js';
import { KiteGame } from '../minigames/kite.js';
import { PingGame } from '../minigames/ping.js';
import { DiyoGame } from '../minigames/diyo.js';
import { RangoliGame } from '../minigames/rangoli.js';
import { BhaiTikaGame } from '../minigames/bhaitika.js';
import { DeusiGame } from '../minigames/deusi.js';
import { CardsGame } from '../minigames/cards.js';
import { showSummary } from '../ui/summary.js';

const V = (x, y, z) => new THREE.Vector3(x, y, z);
const R = (dx, dz, dy = 0) => V(ROOM.x + dx, ROOM.y + dy, ROOM.z + dz);
const home = (g) => g.houses.find((h) => h.isHome);
const DOOR = { x: 46, z: -2.0 };
const OUT = { x: 45.0, z: 0.9, yaw: -Math.PI / 2 };

async function inside(g, r, hour) { g.interior.setActive(true); if (hour) g.state.setHour(Math.max(g.state.s.hour, hour)); g.hud.letterbox(true); }
async function outside(g, r, at = OUT) { g.family.hide(); g.interior.setProps(null); r.freePlayer(at.x, at.z, at.yaw); }
const say = (g, who, key, o) => g.hud.say(who, key, o);

// doors of the neighbours along the lane, for Deusi-Bhailo
function neighbourDoors(g) {
  const ds = (g.anchors?.doors || []).filter((d) => !d.house.isHome && Math.abs(d.z) < 4.5 && d.x > 26 && d.x < 64);
  ds.sort((a, b) => Math.abs(a.x - 46) - Math.abs(b.x - 46));
  return ds.slice(0, 2);
}
const doorFront = (d, k = 1.6) => ({ x: d.x + Math.sin(d.ry) * k, z: d.z + Math.cos(d.ry) * k });

const M5 = {
  id: 'dashain', title: 'm5_title',
  steps: [
    { id: 'kites', obj: 'm5_obj_kites', prompt: 'prompt_climb', target: DOOR, hourMax: 14.3, hourAfter: 15.0,
      async run(g, r) {
        const h = home(g);
        const roof = V(h.cx - 0.5, h.H, h.cz - 1.5);
        await r.scene(async () => {
          g.state.setHour(Math.max(g.state.s.hour, 14.3));
          r.posePlayer(roof, 0, 'kite');
          g.family.place('didi', V(h.cx + 1.2, h.H, h.cz - 0.6), -2.6, 'wave');
          r.shot(V(h.cx + 3, h.H + 2, h.cz + 2.5), V(h.cx - 20, h.H + 14, h.cz - 30), 60);
          g.hud.letterbox(true);
        });
        await say(g, 'didi', 'm5_kite_1');
        await say(g, 'player', 'm5_kite_2');
        g.hud.letterbox(false);
        g.festival.kiteMesh.visible = false;
        const facing = V(-0.55, 0, -1).normalize();
        const res = await new KiteGame(g, roof, facing).play();
        g.state.setScore('kites', res.score);
        g.hud.letterbox(true);
        r.shot(V(h.cx + 3, h.H + 2, h.cz + 2.5), V(h.cx - 20, h.H + 14, h.cz - 30), 60);
        await say(g, 'didi', res.cuts >= 3 ? 'm5_kite_win' : 'm5_kite_ok');
        if (res.cuts >= 3) r.moment('changa_chet');
        g.state.addKhusi(res.cuts >= 3 ? 9 : 5);
        await say(g, 'didi', 'm5_to_ping');
        await r.scene(async () => { await outside(g, r); });
      } },
    { id: 'ping', obj: 'm5_obj_ping', prompt: 'prompt_ping', target: { x: POI.ping.x + 3.2, z: POI.ping.z + 0.5, r: 2.4 }, hourMax: 15.5, hourAfter: 15.9,
      async run(g, r) {
        g.player.scripted = true;
        await say(g, 'player', 'm5_ping_1');
        const res = await new PingGame(g).play();
        g.state.setScore('ping', res.score);
        await r.scene(async () => { r.freePlayer(POI.ping.x + 3.2, POI.ping.z + 0.5, -Math.PI / 2); });
        await say(g, 'player', res.touched ? 'm5_ping_win' : 'm5_ping_ok');
        if (res.touched) r.moment('ping_high');
        g.state.addKhusi(res.touched ? 8 : 4);
      } },
    { id: 'tika', obj: 'm5_obj_tika', prompt: 'prompt_tika', target: DOOR, hourMax: 16.4, hourAfter: 17.1,
      async run(g, r) {
        await r.scene(async () => {
          await inside(g, r, 16.5);
          g.interior.setProps('tika');
          g.family.place('hajurba', R(0.7, 0.05, -0.18), Math.PI, 'sit');
          g.family.place('hajurama', R(1.4, 0.05, -0.18), Math.PI, 'sit');
          g.family.place('aama', R(-0.2, 0.3), Math.PI - 0.6, 'auto');
          g.family.place('buwa', R(2.4, 0.2), Math.PI + 0.6, 'auto');
          r.posePlayer(R(1.0, -0.75), 0, 'kneel');
          r.shot(R(-1.5, -2.2, 1.5), R(1.0, -0.2, 0.55), 50);
        });
        await say(g, 'hajurba', 'm5_tika_1');
        g.family.get('hajurba').state.action = 'bless';
        g.audio?.play('smallbell');
        await g.wait(1.2);
        g.player.char.flags.tika = true;
        await say(g, 'hajurba', 'm5_tika_2');
        g.family.get('hajurama').state.action = 'bless';
        await say(g, 'hajurama', 'm5_tika_3');
        g.family.get('hajurama').state.action = 'sit'; g.family.get('hajurba').state.action = 'sit';
        r.posePlayer(R(1.0, -0.75), 0, 'bow');
        const c = await say(g, 'hajurama', 'm5_tika_4', { choices: ['m5_tika_c1', 'm5_tika_c2'] });
        await say(g, 'hajurba', c === 0 ? 'm5_tika_5a' : 'm5_tika_5b');
        g.state.addRupees(1001, 'dakshina');
        await say(g, 'buwa', 'm5_tika_6');
        for (const k of ['aama', 'buwa', 'didi', 'hajurba', 'hajurama']) g.family.get(k).flags.tika = true;
        r.moment('dashain_tika');
        g.state.addKhusi(10);
        await r.scene(async () => { await outside(g, r); });
      } },
  ],
};

const M6 = {
  id: 'tihar', title: 'm6_title',
  steps: [
    { id: 'diyos', obj: 'm6_obj_diyos', prompt: 'prompt_diyo', target: { x: 46, z: -0.6, r: 2.4 }, hourMax: 17.6, hourAfter: 18.2,
      async run(g, r) {
        g.state.setHour(Math.max(g.state.s.hour, 17.8));
        r.posePlayer(V(46, 0, 0.4), Math.PI, 'kneel');
        g.family.place('aama', V(47.6, 0, -1.0), -2.4, 'auto');
        await say(g, 'aama', 'm6_diyo_1');
        const spots = [];
        for (let i = 0; i < 6; i++) spots.push(V(44.2 + i * 0.72, 0.02, -2.6));
        for (let i = 0; i < 6; i++) spots.push(V(44.2 + i * 0.72, 0.02, -1.6));
        const res = await new DiyoGame(g, spots, { pos: V(46, 2.1, 1.6), look: V(46, 0.1, -2.0) }).play();
        g.state.setScore('diyos', res.score);
        await say(g, 'aama', res.score > 0.95 ? 'm6_diyo_win' : 'm6_diyo_ok');
        if (res.score > 0.95) r.moment('diyos');
        g.state.addKhusi(6);
      } },
    { id: 'rangoli', hourAfter: 18.6,
      async run(g, r) {
        g.family.place('didi', V(44.6, 0, -0.2), 1.2, 'kneel');
        r.posePlayer(V(46.6, 0, 0.6), -2.6, 'kneel');
        r.shot(V(46.0, 3.6, 2.6), V(45.9, 0, -0.3), 55);
        await say(g, 'didi', 'm6_rangoli_1');
        const res = await new RangoliGame(g).play();
        g.state.setScore('rangoli', res.score);
        await say(g, 'didi', res.score > 0.85 ? 'm6_rangoli_win' : 'm6_rangoli_ok');
        if (res.score > 0.85) r.moment('rangoli');
        g.state.addKhusi(6);
        await say(g, 'aama', 'm6_feed_intro');
        g.family.hide();
        r.freePlayer(46.8, 1.2, Math.PI / 2);
      } },
    { id: 'crow', obj: 'm6_obj_crow', prompt: 'prompt_feed', target: { x: 50.5, z: 1.2, r: 2.2 }, hourMax: 18.9,
      async run(g, r) {
        g.player.scripted = true; g.player.char.state.action = 'feed'; g.player.yaw = -Math.PI / 2 + 0.3;
        const crow = g.animals.callCrow(52.2, 0.4);
        r.shot(V(48.2, 1.9, 2.3), V(52.2, 0.4, 0.4), 55);
        await g.wait(2.5);
        g.audio?.play('crow');
        await say(g, null, 'm6_crow_1');
        void crow;
        g.state.addKhusi(3);
        g.player.scripted = false; g.cam.follow(); g.cam.snap();
      } },
    { id: 'dog', obj: 'm6_obj_dog', prompt: 'prompt_feed',
      target: (g) => { const d = nearestDog(g); return { x: d.x + Math.sin(d.yaw) * 1.1, z: d.z + Math.cos(d.yaw) * 1.1, r: 2.2 }; }, hourMax: 19.2,
      async run(g, r) {
        const d = nearestDog(g), i = g.animals.dogs.indexOf(d);
        g.player.scripted = true; g.player.char.state.action = 'feed';
        g.player.yaw = Math.atan2(d.x - g.player.pos.x, d.z - g.player.pos.z);
        behindShot(g, r, d.x, d.z, 0.3);
        await g.wait(0.6);
        g.animals.honour('dog', i);
        g.audio?.play('dog');
        await say(g, null, 'm6_dog_1');
        g.state.addKhusi(4);
        g.player.scripted = false; g.cam.follow(); g.cam.snap();
      } },
    { id: 'cow', obj: 'm6_obj_cow', prompt: 'prompt_feed',
      target: (g) => { const c = g.animals.cows[2]; return { x: c.x + Math.sin(c.yaw) * 2.0 + 0.6, z: c.z + Math.cos(c.yaw) * 2.0 + 1.0, r: 2.4 }; }, hourMax: 19.4, hourAfter: 19.5,
      async run(g, r) {
        const c = g.animals.cows[2];
        g.player.scripted = true; g.player.char.state.action = 'feed';
        g.player.yaw = Math.atan2(c.x - g.player.pos.x, c.z - g.player.pos.z);
        behindShot(g, r, c.x, c.z, 0.6);
        await g.wait(0.6);
        g.animals.honour('cow', 2);
        g.audio?.play('cow');
        await say(g, null, 'm6_cow_1');
        r.moment('tihar_animals');
        g.state.addKhusi(4);
        g.player.scripted = false; g.cam.follow(); g.cam.snap();
      } },
    { id: 'bhaitika', obj: 'm6_obj_bhai', prompt: 'prompt_home_in', target: DOOR, hourMax: 19.7, hourAfter: 20.2,
      async run(g, r) {
        await r.scene(async () => {
          await inside(g, r, 19.7);
          g.interior.setProps('bhai');
          g.family.place('didi', R(1.0, 1.4, -0.18), Math.PI, 'sit');
          g.family.place('aama', R(-0.5, 1.9), 2.4, 'auto');
          g.family.place('hajurama', R(2.4, 1.0, -0.18), -2.0, 'sit');
          r.posePlayer(R(1.0, 0.3, -0.18), 0, 'sit');
          r.shot(R(-1.0, -1.3, 1.4), R(1.0, 1.0, 0.6), 50);
        });
        await say(g, 'didi', 'm6_bhai_1');
        await say(g, 'didi', 'm6_bhai_2');
        g.family.get('didi').state.action = 'bless';
        const res = await new BhaiTikaGame(g).play();
        g.state.setScore('bhaitika', res.score);
        g.family.get('didi').state.action = 'sit';
        g.player.char.flags.tika = true; g.player.char.flags.garland = true;
        await say(g, 'didi', 'm6_bhai_3');
        const c = await say(g, 'didi', 'm6_bhai_4', { choices: ['m6_bhai_c1', 'm6_bhai_c2'] });
        if (c === 0) { const give = Math.min(500, g.state.s.rupees); g.state.addRupees(-give, 'gift'); g.state.flag('gift', 'money'); }
        else g.state.flag('gift', 'bangles');
        await say(g, 'didi', c === 0 ? 'm6_bhai_5a' : 'm6_bhai_5b');
        r.moment('bhai_tika');
        g.state.addKhusi(10);
        await r.scene(async () => { await outside(g, r); });
      } },
    { id: 'deusi1', obj: 'm6_obj_deusi', prompt: 'prompt_deusi', target: (g) => { const d = neighbourDoors(g)[0]; return { ...doorFront(d), r: 2.4 }; }, hourMax: 20.5, hourAfter: 20.7,
      async run(g, r) { await deusiAt(g, r, 0); } },
    { id: 'deusi2', obj: 'm6_obj_deusi2', prompt: 'prompt_deusi', target: (g) => { const d = neighbourDoors(g)[1]; return { ...doorFront(d), r: 2.4 }; }, hourMax: 20.9, hourAfter: 21.2,
      async run(g, r) { await deusiAt(g, r, 1); r.moment('deusi'); } },
  ],
};
// camera over the player's shoulder looking at an animal, kept inside the lane
function behindShot(g, r, ax, az, ay) {
  const p = g.player.pos, dx = ax - p.x, dz = az - p.z, d = Math.hypot(dx, dz) || 1;
  const fx = dx / d, fz = dz / d;
  let sx = fz, sz = -fx;
  if (Math.abs(p.z + sz) > Math.abs(p.z - sz)) { sx = -sx; sz = -sz; } // lean towards the middle of the lane
  r.shot(V(p.x - fx * 2.0 + sx * 1.2, 1.7, Math.max(-2.4, Math.min(2.4, p.z - fz * 2.0 + sz * 1.2))), V(ax, ay, az), 55);
}
function nearestDog(g) { return g.animals.dogs.slice().sort((a, b) => Math.hypot(a.x - 46, a.z) - Math.hypot(b.x - 46, b.z))[0]; }
async function deusiAt(g, r, i) {
  const d = neighbourDoors(g)[i];
  const f = doorFront(d, 2.0), fx = Math.sin(d.ry), fz = Math.cos(d.ry), sx = Math.cos(d.ry), sz = -Math.sin(d.ry);
  const yawIn = Math.atan2(-fx, -fz);
  g.family.place('kid1', V(f.x + sx * 0.9, 0, f.z + sz * 0.9), yawIn, 'madal');
  g.family.place('kid2', V(f.x - sx * 0.9, 0, f.z - sz * 0.9), yawIn, 'dance');
  g.family.place('kid3', V(f.x - fx * 0.6 + sx * 1.8, 0, f.z - fz * 0.6 + sz * 1.8), yawIn, 'dance');
  g.family.place('neighbour', V(d.x + fx * 0.5, 0, d.z + fz * 0.5), Math.atan2(fx, fz), 'auto');
  r.posePlayer(V(f.x, 0, f.z), yawIn, 'dance');
  r.shot(V(f.x + fx * 2.0 + sx * 1.4, 1.65, f.z + fz * 2.0 + sz * 1.4), V(d.x - sx * 0.3, 1.0, d.z - sz * 0.3), 62);
  g.hud.letterbox(true);
  await say(g, 'neighbour', i === 0 ? 'm6_deusi_1' : 'm6_deusi_b1');
  g.hud.letterbox(false);
  const res = await new DeusiGame(g, i).play();
  g.state.setScore('deusi' + i, res.score);
  g.hud.letterbox(true);
  g.family.get('neighbour').state.action = 'bless';
  const money = Math.round(101 + res.score * 200);
  await say(g, 'neighbour', res.score > 0.7 ? 'm6_deusi_good' : 'm6_deusi_ok', { vars: { n: money } });
  g.state.addRupees(money, 'deusi');
  g.state.flag('selroti', (g.state.s.flags.selroti || 0) + 2);
  g.state.addKhusi(res.score > 0.7 ? 7 : 4);
  g.family.hide('kid1', 'kid2', 'kid3', 'neighbour');
  g.hud.letterbox(false);
  r.freePlayer(f.x, f.z, yawIn + Math.PI);
}

const M7 = {
  id: 'night', title: 'm7_title',
  steps: [
    { id: 'cards', obj: 'm7_obj_home', prompt: 'prompt_home_in', target: DOOR, hourMax: 21.4, hourAfter: 21.8,
      async run(g, r) {
        await r.scene(async () => {
          await inside(g, r, 21.3);
          g.interior.setProps('cards');
          g.family.place('buwa', R(2.05, 0.8, -0.18), -Math.PI / 2, 'sitCards');
          g.family.place('didi', R(-0.05, 0.8, -0.18), Math.PI / 2, 'sitCards');
          g.family.place('hajurba', R(1.0, 1.55, -0.18), Math.PI, 'sitTalk');
          g.family.place('aama', R(3.3, 1.4, 0.32), -1.6, 'sitDrink');
          g.family.place('hajurama', R(3.3, 2.1, 0.32), -1.6, 'sit');
          r.posePlayer(R(1.0, 0.05, -0.18), 0, 'sitCards');
          r.shot(R(-0.8, -1.6, 1.6), R(1.0, 0.8, 0.3), 55);
        });
        await say(g, 'buwa', 'm7_cards_1');
        const res = await new CardsGame(g).play();
        g.state.setScore('cards', res.score);
        await say(g, res.won >= 3 ? 'didi' : 'buwa', res.won >= 3 ? 'm7_cards_win' : 'm7_cards_ok');
        g.state.addKhusi(5);
      } },
    { id: 'powercut', hourAfter: 22.4,
      async run(g, r) {
        g.audio?.play('powercut');
        g.interior.setPower(false);
        g.uniforms.uPower.value = 0.15;
        await g.wait(1.0);
        await say(g, 'didi', 'm7_cut_1');
        await say(g, 'aama', 'm7_cut_2');
        await lightCandles(g, r);
        await say(g, 'hajurba', 'm7_cut_3');
        await say(g, 'hajurba', 'm7_cut_4');
        await say(g, 'player', 'm7_cut_5');
        r.moment('loadshedding');
        g.state.addKhusi(6);
        await g.wait(0.6);
        g.interior.setPower(true);
        g.uniforms.uPower.value = 1;
        for (let i = 0; i < 4; i++) g.interior.lightCandle(i, false);
        g.audio?.play('cheer');
        await say(g, 'didi', 'm7_cut_6');
      } },
    { id: 'sleep', hourAfter: 23,
      async run(g, r) {
        await r.scene(async () => {
          g.state.setHour(22.9); g.hud.letterbox(true);
          g.family.hide(); g.interior.setProps(null);
          r.posePlayer(R(3.45, 1.55, 0.62), Math.PI, 'lie');
          r.shot(R(1.4, 0.6, 1.7), R(3.45, 1.55, 0.6), 55);
        });
        await say(g, 'player', 'm7_sleep');
        await g.hud.fade(true, 1500);
        g.state.s.finished = true;
        g.state.save();
        await showSummary(g);
        await r.scene(async () => { await outside(g, r); g.state.setHour(22.95); });
      } },
  ],
};

async function lightCandles(g, r) {
  g.hud.letterbox(false);
  g.hud.setPrompt(null);
  const tip = document.createElement('div'); tip.className = 'mg-help'; tip.textContent = g.t(g.input.isTouch ? 'cn_help_touch' : 'cn_help');
  document.getElementById('ui').appendChild(tip);
  const ray = new THREE.Raycaster();
  const meshes = g.interior.candles.map((c) => c.c);
  await new Promise((resolve) => {
    let autoT = 0.5;
    const tryLight = (i) => { if (i >= 0 && !g.interior.candles[i].lit) { g.interior.lightCandle(i, true); g.audio?.play('match'); } if (g.interior.candles.every((c) => c.lit)) { cleanup(); resolve(); } };
    const onDown = (e) => {
      ray.setFromCamera(new THREE.Vector2((e.clientX / innerWidth) * 2 - 1, -(e.clientY / innerHeight) * 2 + 1), g.camera);
      const h = ray.intersectObjects(meshes, false)[0];
      // generous: a click near a candle (or anywhere, for the last ones) lights the nearest unlit one
      if (h) tryLight(meshes.indexOf(h.object)); else tryLight(g.interior.candles.findIndex((c) => !c.lit));
    };
    const onKey = (e) => { if (e.code === 'KeyE' || e.code === 'Space') tryLight(g.interior.candles.findIndex((c) => !c.lit)); };
    const cleanup = () => { g.renderer.domElement.removeEventListener('pointerdown', onDown); removeEventListener('keydown', onKey); tip.remove(); };
    g.renderer.domElement.addEventListener('pointerdown', onDown);
    addEventListener('keydown', onKey);
    g.addTicker((dt) => { if (!tip.isConnected) return false; if (g.autoplay) { autoT -= dt; if (autoT <= 0) { autoT = 0.4; tryLight(g.interior.candles.findIndex((c) => !c.lit)); } } return true; });
  });
  g.hud.letterbox(true);
}

export const MISSIONS_EVENING = [M5, M6, M7];
