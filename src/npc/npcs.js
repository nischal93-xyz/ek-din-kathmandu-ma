// People of the city: walkers that wander the streets and square, pilgrims circling the stupa,
// shopkeepers, elders chatting on the platforms, kids playing. All drawn by the instanced Crowd.
import * as THREE from 'three';
import { WALKABLE, POI, inRect } from '../world/layout.js';
import { randomColors } from './rig.js';
import { makeRng } from '../core/rng.js';
import { dampAngle } from '../core/util.js';

const OUTFIT_MIX = [['daura', 0.16], ['kurtaW', 0.2], ['saree', 0.18], ['jacketM', 0.26], ['kurtaM', 0.12], ['schoolkid', 0.08]];

export class People {
  constructor(game) {
    this.game = game;
    this.rng = makeRng(777);
    this.walkers = [];
    this.statics = [];
    this.pilgrims = [];
    // pedestrian areas: every walkable rect except the ring road (vehicles)
    this.areas = WALKABLE.filter((r) => !r[4].endsWith('Road')).map((r) => ({ r, links: [] }));
    for (const a of this.areas) for (const b of this.areas) {
      if (a === b) continue;
      const x0 = Math.max(a.r[0], b.r[0]) - 0.6, x1 = Math.min(a.r[2], b.r[2]) + 0.6;
      const z0 = Math.max(a.r[1], b.r[1]) - 0.6, z1 = Math.min(a.r[3], b.r[3]) + 0.6;
      if (x1 > x0 && z1 > z0) a.links.push({ to: b, box: [Math.max(x0, Math.max(a.r[0], b.r[0]) + 1), Math.max(z0, Math.max(a.r[1], b.r[1]) + 1), Math.min(x1, Math.min(a.r[2], b.r[2]) - 1), Math.min(z1, Math.min(a.r[3], b.r[3]) - 1)] });
    }
    const n = game.quality.npcCount;
    for (let i = 0; i < n; i++) this.spawnWalker();
    this.spawnPilgrims(Math.round(n * 0.2));
    this.spawnStatics();
  }
  person(outfit, opts = {}) {
    const rng = this.rng;
    outfit = outfit || this.pickOutfit();
    const kid = outfit === 'schoolkid';
    const female = outfit === 'saree' || outfit === 'kurtaW';
    const colors = randomColors(outfit, rng, opts.colors || {});
    const scale = opts.scale ?? (kid ? rng.range(0.66, 0.78) : female ? rng.range(0.92, 0.98) : rng.range(0.97, 1.05));
    const props = opts.props || (rng.chance(0.15) && !kid ? ['bag'] : []);
    const c = this.game.crowd.add({ outfit, colors, scale, width: opts.width ?? rng.range(0.95, 1.1), props, name: opts.name || outfit });
    // festival day: many already wear tika, some a garland
    c.flags.tika = opts.tika ?? rng.chance(0.55);
    c.flags.garland = opts.garland ?? rng.chance(0.08);
    return c;
  }
  pickOutfit() {
    let x = this.rng(), acc = 0;
    for (const [o, p] of OUTFIT_MIX) { acc += p; if (x < acc) return o; }
    return 'jacketM';
  }
  randomPoint(area, pad = 1.3) {
    const r = area.r, rng = this.rng, c = this.game.collision;
    for (let k = 0; k < 20; k++) {
      const x = rng.range(r[0] + pad, r[2] - pad), z = rng.range(r[1] + pad, r[3] - pad);
      const p = { x, z };
      if (c.resolve(p, 0.4, c.baseGround(x, z), 1.7, 0.6)) continue;
      if (c.baseGround(x, z) < -0.1) continue; // not into the water spout pit
      return { x, z };
    }
    return { x: (r[0] + r[2]) / 2, z: (r[1] + r[3]) / 2 };
  }
  spawnWalker() {
    const rng = this.rng;
    // weight areas by size so the square and Asan are busier
    const areas = this.areas;
    const tot = areas.reduce((s, a) => s + (a.r[2] - a.r[0]) * (a.r[3] - a.r[1]), 0);
    let x = rng() * tot, area = areas[0];
    for (const a of areas) { x -= (a.r[2] - a.r[0]) * (a.r[3] - a.r[1]); if (x <= 0) { area = a; break; } }
    const c = this.person();
    const p = this.randomPoint(area);
    c.pos.set(p.x, 0, p.z);
    const w = { c, area, target: this.randomPoint(area), speed: c.scale < 0.8 ? rng.range(1.2, 1.6) : rng.range(0.95, 1.4), wait: rng.range(0, 4), stuck: 0, lastD: 1e9, yaw: rng() * 6.28 };
    c.yaw = w.yaw;
    this.walkers.push(w);
  }
  spawnPilgrims(n) {
    const S = POI.stupa;
    for (let i = 0; i < n; i++) {
      const c = this.person(this.rng.pick(['daura', 'saree', 'kurtaW', 'saree', 'jacketM']));
      if (this.rng.chance(0.25)) c.flags.topi = c.outfit === 'daura';
      this.pilgrims.push({ c, a: (i / n) * Math.PI * 2 + this.rng.range(-0.2, 0.2), r: this.rng.range(9.6, 11.2), speed: this.rng.range(0.9, 1.15) });
    }
    this.stupa = S;
  }
  place(c, x, z, yaw, action, y) {
    c.pos.set(x, y ?? this.game.collision.groundAt(x, z, 5, 0.6), z);
    c.yaw = yaw; c.state.action = action; c.state.speed = 0;
    this.statics.push(c);
    return c;
  }
  spawnStatics() {
    const g = this.game, rng = this.rng;
    // shopkeepers in open shops close to the square and in Asan
    const shops = (g.anchors?.shops || []).filter((s) => s.open && (inRect([-14, -76, 14, -50], s.x, s.z) || inRect([-26, -20, 26, 20], s.x, s.z) || inRect([-5, -56, 5, -16], s.x, s.z)));
    shops.sort((a, b) => a.x * 0.37 + a.z - (b.x * 0.37 + b.z));
    // the three Asan shops used by the bargaining mission always get a keeper
    const asanShops = shops.filter((s) => inRect([-12, -74, 12, -54], s.x, s.z) && s.w > 1.6);
    const market = [asanShops[0], asanShops[Math.floor(asanShops.length / 2)], asanShops[asanShops.length - 1]].filter((s, i, a) => s && a.indexOf(s) === i);
    const others = shops.filter((s) => !market.includes(s));
    const want = Math.min(others.length, g.quality.npcCount > 40 ? 11 : 5);
    const chosen = market.concat(Array.from({ length: want }, (_, i) => others[Math.floor((i / want) * others.length)]));
    this.market = [];
    for (let i = 0; i < chosen.length; i++) {
      const s = chosen[i];
      const fx = Math.sin(s.ry), fz = Math.cos(s.ry);
      const pickOutfit = rng.pick(['daura', 'jacketM', 'kurtaW', 'saree', 'kurtaM']);
      // the three Asan sellers in the story are named Didi, Dai and Saahuji, so they are dressed to match
      const c = this.person(i < market.length ? ['saree', 'jacketM', 'daura'][i] : pickOutfit, { props: [] });
      const act = rng.pick(['squat', 'chair', 'sell']);
      const inset = act === 'sell' ? -0.55 : -0.75;
      this.place(c, s.x + fx * inset, s.z + fz * inset, s.ry, act, act === 'chair' ? 0.5 : 0);
      c.role = 'shopkeeper'; s.keeper = c;
      if (i < market.length) { c.state.action = 'sell'; c.pos.y = 0; this.market.push({ shop: s, keeper: c, x: s.x + fx * 1.4, z: s.z + fz * 1.4, yaw: s.ry }); }
    }
    // elders chatting on the platform (dabali)
    const D = POI.dabali;
    const elders = [[-2.2, -0.9, 0.3], [-1.0, -1.1, -0.2], [1.6, -0.9, 0.5], [2.6, 0.2, 1.6]];
    for (const [dx, dz, yaw] of elders) {
      const c = this.person(rng.pick(['daura', 'daura', 'saree']), { colors: { hair: '#d8d8d8' }, tika: true });
      this.place(c, D.x + dx, D.z + dz, yaw + Math.PI, rng.pick(['sitTalk', 'sit', 'sitDrink']), 0.96);
    }
    // people resting on the temple plinth
    const T = POI.temple;
    [[-3, 7.0, 1.0, 0], [2.5, 6.4, 1.5, 0.2], [-7.0, -2, 1.0, -1.57]].forEach(([dx, dz, y, yaw]) => {
      const c = this.person();
      this.place(c, T.x + dx, T.z + dz, yaw, rng.pick(['sit', 'sitTalk']), y);
    });
    // kids playing near the ping
    const P = POI.ping;
    for (let i = 0; i < 3; i++) {
      const c = this.person('schoolkid', { tika: true });
      this.place(c, P.x + 3.5 + i * 1.1, P.z + 3 + (i % 2) * 0.9, -2.4 + i * 0.6, i === 1 ? 'wave' : 'dance');
    }
    // women filling water at the stone spouts
    for (const sp of (g.spouts || []).slice(0, 2)) {
      const c = this.person(rng.pick(['saree', 'kurtaW']));
      this.place(c, sp.x, sp.z + 1.3, Math.PI, 'feed');
    }
    // a few people chatting in pairs on the main street and in Asan
    [[1.6, -30], [-6, -62], [7, -68], [-1.6, -44], [20, 1.5], [-30, 0.5]].forEach(([x, z], i) => {
      const a = this.person(), b = this.person();
      this.place(a, x, z, Math.PI / 2, 'talk');
      this.place(b, x + 1.0, z + 0.2, -Math.PI / 2, i % 2 ? 'talk' : 'auto');
    });
  }
  // is the circle blocked by the player? keep a polite distance
  update(dt) {
    const g = this.game, c = g.collision, rng = this.rng, P = g.player.pos;
    const busy = g.state.hour > 22.3 ? 0.4 : 1; // late at night fewer people stay out
    for (let i = 0; i < this.walkers.length; i++) {
      const w = this.walkers[i], ch = w.c;
      ch.visible = i < this.walkers.length * busy;
      if (!ch.visible) continue;
      const far = ch.pos.distanceToSquared(g.camera.position) > 110 * 110;
      if (w.wait > 0) {
        w.wait -= dt;
        ch.state.speed = 0; ch.state.action = w.talk ? 'talk' : 'auto';
        continue;
      }
      const dx = w.target.x - ch.pos.x, dz = w.target.z - ch.pos.z, d = Math.hypot(dx, dz);
      if (d < 0.5) {
        // arrived: pause a little, then pick the next destination (sometimes in a linked area)
        w.wait = rng.chance(0.4) ? rng.range(1.5, 7) : 0;
        w.talk = rng.chance(0.3);
        if (w.via) { w.area = w.via; w.via = null; w.target = this.randomPoint(w.area); }
        else if (w.area.links.length && rng.chance(0.45)) {
          const l = rng.pick(w.area.links);
          w.via = l.to;
          w.target = { x: rng.range(l.box[0], Math.max(l.box[0], l.box[2])), z: rng.range(l.box[1], Math.max(l.box[1], l.box[3])) };
        } else w.target = this.randomPoint(w.area);
        w.stuck = 0; w.lastD = 1e9;
        continue;
      }
      const want = Math.atan2(dx, dz);
      w.yaw = dampAngle(w.yaw, want, 5, dt);
      let sp = w.speed;
      // slow down and step aside for the player
      const pdx = ch.pos.x - P.x, pdz = ch.pos.z - P.z, pd = Math.hypot(pdx, pdz);
      if (pd < 1.4) sp *= 0.4;
      const step = sp * dt;
      const p = { x: ch.pos.x + Math.sin(w.yaw) * step, z: ch.pos.z + Math.cos(w.yaw) * step };
      if (pd < 0.75 && pd > 1e-3) { p.x += (pdx / pd) * (0.75 - pd) * 0.5; p.z += (pdz / pd) * (0.75 - pd) * 0.5; }
      if (!far) c.resolve(p, 0.3, ch.pos.y, 1.7, 0.6);
      ch.pos.x = p.x; ch.pos.z = p.z;
      if (!far) ch.pos.y = c.groundAt(p.x, p.z, ch.pos.y, 0.6);
      ch.yaw = w.yaw;
      ch.state.speed = sp; ch.state.action = 'auto';
      ch.state.phase += (sp / 1.45) * Math.PI * 2 * dt;
      // stuck against something? choose somewhere else
      w.stuck += dt;
      if (w.stuck > 1.5) { if (d > w.lastD - 0.6) { w.target = this.randomPoint(w.area); w.via = null; } w.lastD = d; w.stuck = 0; }
    }
    // pilgrims walk clockwise around the stupa (kora)
    for (const pl of this.pilgrims) {
      pl.a += (pl.speed / pl.r) * dt;
      const ch = pl.c;
      ch.pos.set(this.stupa.x + Math.cos(pl.a) * pl.r, 0, this.stupa.z + Math.sin(pl.a) * pl.r);
      ch.yaw = Math.atan2(-Math.sin(pl.a), Math.cos(pl.a));
      ch.state.speed = pl.speed; ch.state.action = 'auto';
      ch.state.phase += (pl.speed / 1.45) * Math.PI * 2 * dt;
    }
  }
}
