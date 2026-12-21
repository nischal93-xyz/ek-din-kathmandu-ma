// The day, as a list of missions made of steps. A step either has a target (walk there, press E)
// or runs straight away. run(g, r) is an async script; r is the MissionRunner (helpers).
import * as THREE from 'three';
import { POI } from '../world/layout.js';
import { ROOM } from '../world/interior.js';
import { KitchenGame } from '../minigames/kitchen.js';
import { MicrobusGame } from '../minigames/microbus.js';
import { BargainGame } from '../minigames/bargain.js';
import { MomoGame } from '../minigames/momo.js';
import { MISSIONS_EVENING } from './missionsEvening.js';

const V = (x, y, z) => new THREE.Vector3(x, y, z);
export const R = (dx, dz, dy = 0) => V(ROOM.x + dx, ROOM.y + dy, ROOM.z + dz);
export const home = (g) => g.houses.find((h) => h.isHome);
export const DOOR_OUT = { x: 45.0, z: 0.9, yaw: -Math.PI / 2 };

// sit the family around the low table for a meal or a game
export function familyAtTable(g, r, action = 'sit') {
  const f = g.family;
  f.place('aama', R(1.0, 1.55, -0.18), Math.PI, action);
  f.place('buwa', R(2.05, 0.8, -0.18), -Math.PI / 2, action);
  f.place('didi', R(-0.05, 0.8, -0.18), Math.PI / 2, action);
  f.place('hajurba', R(2.15, -0.2, -0.18), -0.85, action);
  f.place('hajurama', R(-0.1, -0.15, -0.18), 0.85, action);
  r.posePlayer(R(1.0, 0.05, -0.18), 0, action);
}
export async function goInside(g, r, hour) {
  g.interior.setActive(true);
  if (hour) g.state.setHour(hour);
  g.hud.letterbox(true);
}
export async function goOutside(g, r, at = DOOR_OUT) {
  g.family.hide();
  g.interior.setProps(null);
  r.freePlayer(at.x, at.z, at.yaw);
}

const M1 = {
  id: 'morning', title: 'm1_title',
  steps: [
    { id: 'wake', hourAfter: 6.25,
      async run(g, r) {
        const S = (k) => g.hud.say(...k);
        await g.hud.fade(true, 10);
        await goInside(g, r, 6.0);
        r.posePlayer(R(3.45, 1.55, 0.62), Math.PI, 'lie');
        g.family.place('aama', R(1.6, -1.6), 0.9, 'auto');
        r.shot(R(1.2, 0.4, 1.9), R(3.45, 1.55, 0.6), 55);
        await g.hud.fade(false, 1200);
        g.audio?.play('bell');
        await g.wait(1.0);
        g.hud.toast(g.t('title'), g.t('day_intro'), 4200);
        await g.wait(2.6);
        g.audio?.play('smallbell');
        await S(['aama', 'm1_wake_1']);
        r.posePlayer(R(2.4, 0.9), -1.9, 'auto');
        r.shot(R(0.4, 2.2, 1.6), R(2.6, 1.1, 0.4), 55);
        await S(['player', 'm1_wake_2']);
        await S(['aama', 'm1_wake_3']);
        await r.scene(async () => { await goOutside(g, r); });
        g.hud.toast('', g.t('controls_hint'), 5000);
      } },
    { id: 'roof', obj: 'm1_obj_roof', prompt: 'prompt_climb', target: { x: 46, z: -2.0, r: 2.2 }, hourMax: 6.6, hourAfter: 6.9,
      async run(g, r) {
        const h = home(g);
        await r.scene(async () => {
          g.state.setHour(Math.max(g.state.s.hour, 6.5));
          r.posePlayer(V(h.cx - 1.2, h.H, h.cz + 0.5), -Math.PI / 2 + 0.3, 'sitDrink');
          g.player.char.flags.cup = true;
          g.family.place('aama', V(h.cx - 1.2, h.H, h.cz - 0.5), -Math.PI / 2 - 0.2, 'sitDrink').flags.cup = true;
          r.shot(V(h.cx + 3.2, h.H + 2.0, h.cz + 1.2), V(h.cx - 22, h.H - 3, h.cz - 6), 58);
          g.hud.letterbox(true);
        });
        await g.wait(1.2);
        await g.hud.say('aama', 'm1_roof_1');
        await g.hud.say('player', 'm1_roof_2');
        await g.hud.say('aama', 'm1_roof_3');
        const c = await g.hud.say('aama', 'm1_roof_4', { choices: ['m1_roof_c1', 'm1_roof_c2'] });
        await g.hud.say('aama', c === 0 ? 'm1_roof_5a' : 'm1_roof_5b');
        r.moment('chiya');
        g.state.addKhusi(6);
        g.player.char.flags.cup = false; g.family.get('aama').flags.cup = false;
      } },
    { id: 'kitchen', hourAfter: 7.4,
      async run(g, r) {
        await r.scene(async () => {
          await goInside(g, r, Math.max(g.state.s.hour, 6.9));
          g.family.hide();
          g.family.place('aama', R(-3.2, -1.7), Math.PI, 'auto');
          r.posePlayer(R(-1.6, -1.0), -2.2, 'auto');
          r.shot(R(0.6, 0.3, 1.7), R(-2.6, -1.6, 0.9), 55);
        });
        await g.hud.say('aama', 'm1_kit_1');
        g.family.get('aama').state.action = 'talk';
        const res = await new KitchenGame(g).play();
        g.state.setScore('kitchen', res.score);
        g.family.get('aama').state.action = 'auto';
        await g.hud.say('aama', res.score > 0.7 ? 'm1_kit_good' : 'm1_kit_ok');
        if (res.score > 0.85) r.moment('little_chef');
        g.state.addKhusi(Math.round(4 + res.score * 6));
        await g.hud.say('aama', 'm1_kit_money');
        g.state.addRupees(2000, 'aama');
        g.audio?.play('coin');
        await g.hud.say('aama', 'm1_kit_list');
        await r.scene(async () => { await goOutside(g, r); });
      } },
  ],
};

const M2 = {
  id: 'microbus', title: 'm2_title',
  steps: [
    { id: 'busstop', obj: 'm2_obj_stop', prompt: 'prompt_wait_bus', target: { x: POI.busStop.x, z: POI.busStop.z, r: 2.6 }, hourMax: 8.2, hourAfter: 8.3,
      async run(g, r) {
        const tr = g.traffic;
        const stopS = tr.laneS(1, POI.busStop.x, 44.7);
        // bring a microbus to the stop
        const bus = tr.list.filter((v) => v.kind === 'microbus')[0];
        bus.lane = 1; bus.claimed = true; bus.s = (stopS - 45 + tr.lanes[1].len) % tr.lanes[1].len; bus.v = 7; bus.v0 = 9; bus.stopAt = stopS;
        g.player.scripted = true; g.player.char.state.action = 'auto';
        r.shot(V(POI.busStop.x + 6, 2.3, 49.5), V(POI.busStop.x - 6, 1.3, 43.2), 58);
        g.hud.letterbox(true);
        await g.hud.say(null, 'm2_wait');
        let tWait = 0;
        while (!(bus.v < 0.05 && Math.abs(bus.s - stopS) < 1.5) && tWait < 25) { await g.wait(0.2); tWait += 0.2; }
        bus.s = stopS; bus.v = 0;
        await g.hud.say('kanchha', 'm2_conductor');
        await g.hud.say('player', 'm2_board');
        await r.scene(async () => { g.player.char.visible = false; g.player.riding = true; g.hud.letterbox(false); });
        const asanS = tr.laneS(1, POI.asanDrop.x, -95.2);
        const res = await new MicrobusGame(g, bus, asanS).play();
        g.state.setScore('microbus', res.score);
        g.state.setHour(Math.max(g.state.s.hour, 8.9));
        await r.scene(async () => {
          bus.claimed = false; bus.stopAt = undefined; bus.hold = false; bus.v0 = 9;
          r.freePlayer(0, -90.5, Math.PI);
          g.player.riding = false;
        });
        await g.hud.say('player', res.stumbles === 0 ? 'm2_arrive_perfect' : 'm2_arrive');
        if (res.stumbles === 0) r.moment('balance');
        r.moment('microbus');
        g.state.addKhusi(res.stumbles === 0 ? 8 : 5);
      } },
  ],
};

const SHOP_ITEMS = [
  { id: 'veg', ask: 480, floor: 320, keeper: 'sk_veg' },
  { id: 'tika', ask: 350, floor: 230, keeper: 'sk_tika' },
  { id: 'clothes', ask: 1900, floor: 1250, keeper: 'sk_cloth' },
];
function shopStep(i) {
  return {
    id: 'shop' + i, obj: 'm3_obj_' + SHOP_ITEMS[i].id, prompt: 'prompt_bargain', hourMax: 9.4 + i * 0.6, hourAfter: 9.6 + i * 0.6,
    target: (g) => { const m = g.people.market[i % g.people.market.length]; return { x: m.x, z: m.z, r: 2.2 }; },
    async run(g, r) {
      const m = g.people.market[i % g.people.market.length];
      const it = SHOP_ITEMS[i];
      g.player.scripted = true;
      g.player.yaw = Math.atan2(m.keeper.pos.x - g.player.pos.x, m.keeper.pos.z - g.player.pos.z);
      const fx = Math.sin(m.yaw), fz = Math.cos(m.yaw);
      r.shot(V(m.x + fx * 2.6 + fz * 1.6, 2.1, m.z + fz * 2.6 - fx * 1.6), V(m.keeper.pos.x, 1.2, m.keeper.pos.z), 55);
      m.keeper.state.action = 'talk';
      const res = await new BargainGame(g, it).play();
      g.state.setScore('bargain_' + it.id, res.score);
      g.state.s.purchases.push({ id: it.id, paid: res.paid });
      m.keeper.state.action = 'sell';
      if (res.score > 0.6) g.state.addKhusi(3);
      if (i === 2) {
        const total = SHOP_ITEMS.reduce((s, x) => s + x.ask, 0) - g.state.s.purchases.reduce((s, p) => s + p.paid, 0);
        if (total >= 600) r.moment('bargain_master');
        r.moment('asan');
      }
      g.player.scripted = false; g.cam.follow(); g.cam.snap();
    },
  };
}
const M3 = {
  id: 'asan', title: 'm3_title',
  steps: [
    { id: 'arrive', hourAfter: 9.0, async run(g) { await g.hud.say('player', 'm3_intro'); } },
    shopStep(0), shopStep(1), shopStep(2),
    { id: 'gohome', obj: 'm3_obj_home', prompt: 'prompt_home', target: { x: 46, z: -2.0, r: 2.2 }, hourMax: 12.0, hourAfter: 12.3,
      async run(g, r) { await g.hud.say('player', 'm3_home'); } },
  ],
};

const M4 = {
  id: 'lunch', title: 'm4_title',
  steps: [
    { id: 'dalbhat', hourAfter: 13.0,
      async run(g, r) {
        await r.scene(async () => {
          await goInside(g, r, Math.max(g.state.s.hour, 12.4));
          familyAtTable(g, r, 'sitEat');
          g.interior.setProps('meal');
          r.shot(R(-1.6, 2.4, 1.7), R(1.0, 0.8, 0.3), 55);
        });
        await g.hud.say('aama', 'm4_lunch_1');
        await g.hud.say('hajurba', 'm4_lunch_2');
        await g.hud.say('buwa', 'm4_lunch_3');
        const c = await g.hud.say('aama', 'm4_lunch_4', { choices: ['m4_c1', 'm4_c2'] });
        await g.hud.say('aama', c === 0 ? 'm4_lunch_5a' : 'm4_lunch_5b');
        r.moment('dalbhat');
        g.state.addKhusi(6);
      } },
    { id: 'momo', hourAfter: 14.0,
      async run(g, r) {
        g.family.hide('buwa', 'hajurba');
        g.interior.setProps('momo');
        g.family.place('didi', R(-0.05, 0.8, -0.18), Math.PI / 2, 'sit');
        r.posePlayer(R(1.0, 0.05, -0.18), -0.4, 'sit');
        r.shot(R(-0.6, -1.4, 1.6), R(0.8, 0.8, 0.2), 55);
        await g.hud.say('didi', 'm4_momo_1');
        await g.hud.say('player', 'm4_momo_2');
        const res = await new MomoGame(g).play();
        g.state.setScore('momo', res.score);
        await g.hud.say('didi', res.score > 0.75 ? 'm4_momo_good' : 'm4_momo_ok');
        if (res.score > 0.8) r.moment('momo_master');
        g.state.addKhusi(Math.round(3 + res.score * 6));
        await g.hud.say('buwa', 'm4_to_kites');
        await r.scene(async () => { await goOutside(g, r); });
      } },
  ],
};

export const MISSIONS = [M1, M2, M3, M4, ...MISSIONS_EVENING];
