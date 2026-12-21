// Traffic on the ring road: microbuses, Safa tempos, taxis and motorbikes driving on the left,
// keeping their distance, stopping for the player and honking (of course).
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { makeRng } from '../core/rng.js';
import { randomColors } from '../npc/rig.js';

function part(geo, shade, [x, y, z] = [0, 0, 0], [rx, ry, rz] = [0, 0, 0]) {
  geo = geo.index ? geo.toNonIndexed() : geo;
  geo.rotateX(rx); geo.rotateY(ry); geo.rotateZ(rz);
  geo.translate(x, y, z);
  const n = geo.attributes.position.count, col = new Float32Array(n * 3), c = new THREE.Color(shade);
  for (let i = 0; i < n; i++) { col[i * 3] = c.r; col[i * 3 + 1] = c.g; col[i * 3 + 2] = c.b; }
  geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
  if (geo.attributes.uv) geo.deleteAttribute('uv');
  return geo;
}
const box = (w, h, d) => new THREE.BoxGeometry(w, h, d);
const GLASS = '#1c2430', TYRE = '#18181a', RIM = '#8a8a8a', TRIM = '#2a2a2a', CHROME = '#c8c8c8';
function wheels(list, r, w, pts) {
  for (const [x, z] of pts) {
    list.push(part(new THREE.CylinderGeometry(r, r, w, 10), TYRE, [x, r, z], [0, 0, Math.PI / 2]));
    list.push(part(new THREE.CylinderGeometry(r * 0.55, r * 0.55, w + 0.02, 8), RIM, [x, r, z], [0, 0, Math.PI / 2]));
  }
}
// boxy Hiace-style microbus, body colour from the instance, with a contrasting stripe
function microbusGeometry() {
  const L = [];
  L.push(part(box(1.78, 1.55, 4.7), '#ffffff', [0, 1.13, 0]));
  L.push(part(box(1.74, 0.5, 0.5), '#ffffff', [0, 0.62, 2.48])); // nose
  L.push(part(box(1.8, 0.16, 4.72), '#2a5aa8', [0, 0.95, 0])); // stripe
  L.push(part(box(1.8, 0.5, 3.4), GLASS, [0, 1.55, -0.45])); // side windows
  L.push(part(box(1.6, 0.62, 0.06), GLASS, [0, 1.52, 2.36], [-0.12, 0, 0])); // windscreen
  L.push(part(box(1.6, 0.5, 0.06), GLASS, [0, 1.55, -2.36])); // rear window
  L.push(part(box(1.82, 0.18, 0.2), TRIM, [0, 0.48, 2.7])); L.push(part(box(1.82, 0.18, 0.2), TRIM, [0, 0.48, -2.36]));
  L.push(part(box(1.5, 0.12, 1.8), '#3a3a3a', [0, 1.96, -0.4])); // roof rack
  L.push(part(box(0.6, 0.25, 0.08), '#f2f2f2', [0, 0.7, 2.74])); // plate
  wheels(L, 0.34, 0.24, [[-0.82, 1.55], [0.82, 1.55], [-0.82, -1.5], [0.82, -1.5]]);
  return mergeGeometries(L);
}
// three-wheeled electric Safa tempo
function tempoGeometry() {
  const L = [];
  L.push(part(box(1.3, 1.25, 2.3), '#ffffff', [0, 1.0, -0.4])); // passenger box
  L.push(part(new THREE.CylinderGeometry(0.62, 0.62, 1.2, 10, 1, false, 0, Math.PI), '#ffffff', [0, 1.0, 0.75], [Math.PI / 2, Math.PI / 2, 0])); // rounded nose
  L.push(part(box(1.24, 0.5, 0.06), GLASS, [0, 1.35, 1.28], [-0.25, 0, 0]));
  L.push(part(box(1.34, 0.42, 1.6), GLASS, [0, 1.4, -0.6]));
  L.push(part(box(1.36, 0.12, 2.6), '#f2f2f2', [0, 1.7, -0.3])); // roof
  L.push(part(box(1.32, 0.14, 2.32), '#f0d020', [0, 0.72, -0.4])); // stripe
  wheels(L, 0.26, 0.18, [[0, 1.15], [-0.58, -1.15], [0.58, -1.15]]);
  return mergeGeometries(L);
}
// small hatchback taxi
function taxiGeometry() {
  const L = [];
  L.push(part(box(1.6, 0.62, 3.7), '#ffffff', [0, 0.62, 0]));
  L.push(part(box(1.44, 0.5, 2.0), '#ffffff', [0, 1.17, -0.3]));
  L.push(part(box(1.48, 0.38, 1.6), GLASS, [0, 1.17, -0.3]));
  L.push(part(box(1.38, 0.42, 0.06), GLASS, [0, 1.12, 0.74], [-0.5, 0, 0]));
  L.push(part(box(0.5, 0.16, 0.24), '#f6d23a', [0, 1.5, -0.3])); // taxi sign
  L.push(part(box(1.62, 0.16, 0.16), TRIM, [0, 0.38, 1.86])); L.push(part(box(1.62, 0.16, 0.16), TRIM, [0, 0.38, -1.86]));
  wheels(L, 0.3, 0.2, [[-0.74, 1.2], [0.74, 1.2], [-0.74, -1.2], [0.74, -1.2]]);
  return mergeGeometries(L);
}
function bikeGeometry() {
  const L = [];
  L.push(part(box(0.3, 0.35, 1.1), '#ffffff', [0, 0.62, -0.05])); // tank + body
  L.push(part(box(0.3, 0.12, 0.7), '#1c1c1c', [0, 0.84, -0.25])); // seat
  L.push(part(box(0.7, 0.04, 0.04), CHROME, [0, 1.05, 0.55])); // handlebar
  L.push(part(new THREE.CylinderGeometry(0.025, 0.025, 0.6, 5), CHROME, [0, 0.75, 0.6], [0.35, 0, 0]));
  L.push(part(box(0.2, 0.2, 0.12), '#ffffff', [0, 0.92, 0.66])); // headlight housing
  wheels(L, 0.3, 0.1, [[0, 0.72], [0, -0.68]]);
  return mergeGeometries(L);
}
const KINDS = {
  microbus: { geo: microbusGeometry, len: 4.9, half: 0.95, speed: [8, 10], lights: [[0.62, 0.95, 2.74], [-0.62, 0.95, 2.74]], tail: [[0.75, 0.9, -2.36], [-0.75, 0.9, -2.36]], cols: ['#f4f4f0', '#e8e8e2', '#f0f0ea', '#d8e0e8'] },
  tempo: { geo: tempoGeometry, len: 3.2, half: 0.7, speed: [6, 7.5], lights: [[0.3, 1.0, 1.36], [-0.3, 1.0, 1.36]], tail: [[0.55, 0.9, -1.56], [-0.55, 0.9, -1.56]], cols: ['#2f8f4e', '#3a9a5a', '#278046'] },
  taxi: { geo: taxiGeometry, len: 3.8, half: 0.82, speed: [9, 11], lights: [[0.55, 0.62, 1.88], [-0.55, 0.62, 1.88]], tail: [[0.6, 0.66, -1.86], [-0.6, 0.66, -1.86]], cols: ['#f2f2f2', '#e8e8e8', '#202020'] },
  bike: { geo: bikeGeometry, len: 1.9, half: 0.35, speed: [9, 12], lights: [[0, 0.92, 0.74]], tail: [[0, 0.8, -0.8]], cols: ['#b02020', '#1a1a1a', '#2050a0', '#202020', '#c0c0c0'] },
};

// the ring road loop: rounded rectangle, sampled every 0.5 m per lane
const LOOP = { x0: -72, x1: 72, z0: -97, z1: 46.5, r: 6 };
function buildLane(off) {
  const x0 = LOOP.x0 - off, x1 = LOOP.x1 + off, z0 = LOOP.z0 - off, z1 = LOOP.z1 + off, r = LOOP.r + off;
  const pts = [];
  const seg = (ax, az, bx, bz) => { const n = Math.ceil(Math.hypot(bx - ax, bz - az) / 0.5); for (let i = 0; i < n; i++) pts.push([ax + (bx - ax) * (i / n), az + (bz - az) * (i / n)]); };
  const arc = (cx, cz, a0) => { const n = Math.ceil((Math.PI / 2) * r / 0.5); for (let i = 0; i < n; i++) { const a = a0 + (i / n) * Math.PI / 2; pts.push([cx + Math.cos(a) * r, cz + Math.sin(a) * r]); } };
  // clockwise seen from above (north up): east along the north road, south down the east road...
  seg(x0 + r, z0, x1 - r, z0); arc(x1 - r, z0 + r, -Math.PI / 2);
  seg(x1, z0 + r, x1, z1 - r); arc(x1 - r, z1 - r, 0);
  seg(x1 - r, z1, x0 + r, z1); arc(x0 + r, z1 - r, Math.PI / 2);
  seg(x0, z1 - r, x0, z0 + r); arc(x0 + r, z0 + r, Math.PI);
  return { pts, len: pts.length * 0.5 };
}

const M = new THREE.Matrix4(), M2 = new THREE.Matrix4(), Q = new THREE.Quaternion(), E = new THREE.Euler(0, 0, 0, 'YXZ'), V = new THREE.Vector3(), S1 = new THREE.Vector3(1, 1, 1);

export class Traffic {
  constructor(game) {
    this.game = game;
    const rng = (this.rng = makeRng(99));
    // lane 0: clockwise, outer side (left-hand traffic); lane 1: anticlockwise, inner side
    this.lanes = [buildLane(1.8), buildLane(-1.8)];
    this.lanes[1].reverse = true;
    const mix = game.quality.npcCount > 40 ? { microbus: 5, tempo: 4, taxi: 5, bike: 9 } : { microbus: 3, tempo: 3, taxi: 3, bike: 5 };
    this.list = [];
    const mat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.55, metalness: 0.1 });
    this.meshes = {};
    for (const k in mix) {
      const im = new THREE.InstancedMesh(KINDS[k].geo(), mat, mix[k]);
      im.castShadow = true; im.receiveShadow = true; im.frustumCulled = false;
      im.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
      game.scene.add(im);
      this.meshes[k] = im;
      for (let i = 0; i < mix[k]; i++) {
        const col = new THREE.Color(rng.pick(KINDS[k].cols));
        im.setColorAt(i, col);
        this.list.push({ kind: k, idx: i, lane: 0, s: 0, v: 0, v0: rng.range(...KINDS[k].speed), honkT: rng.range(2, 12), stopT: 0, pos: new THREE.Vector3(), yaw: 0, bob: rng() * 6 });
      }
    }
    // spread vehicles along both lanes
    this.list.sort(() => rng() - 0.5);
    this.list.forEach((v, i) => { v.lane = i % 2; const L = this.lanes[v.lane]; v.s = ((Math.floor(i / 2) + rng.range(0, 0.6)) / Math.ceil(this.list.length / 2)) * L.len; v.v = v.v0; });
    // motorbike riders are ordinary crowd people
    for (const v of this.list) if (v.kind === 'bike') {
      const outfit = rng.pick(['jacketM', 'jacketM', 'kurtaM']);
      v.rider = game.crowd.add({ outfit, colors: randomColors(outfit, rng), scale: 1, name: 'rider' });
      v.rider.state.action = 'ride';
      if (rng.chance(0.35)) { v.pillion = game.crowd.add({ outfit: 'kurtaW', colors: randomColors('kurtaW', rng), scale: 0.95, name: 'pillion' }); v.pillion.state.action = 'ride2'; }
    }
    // head and tail lights: one glowing instanced mesh
    let nl = 0; for (const v of this.list) nl += KINDS[v.kind].lights.length + KINDS[v.kind].tail.length;
    this.lightMat = new THREE.MeshBasicMaterial({ toneMapped: true });
    this.lights = new THREE.InstancedMesh(new THREE.SphereGeometry(0.09, 6, 4), this.lightMat, nl);
    this.lights.frustumCulled = false;
    this.lights.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    game.scene.add(this.lights);
    this.update(0);
  }
  sample(lane, s) {
    const L = this.lanes[lane];
    s = ((s % L.len) + L.len) % L.len;
    let f = s / 0.5;
    if (L.reverse) f = L.pts.length - f;
    const i0 = Math.floor(f) % L.pts.length, i1 = (i0 + 1) % L.pts.length, t = f - Math.floor(f);
    const a = L.pts[i0], b = L.pts[i1];
    const x = a[0] + (b[0] - a[0]) * t, z = a[1] + (b[1] - a[1]) * t;
    let dx = b[0] - a[0], dz = b[1] - a[1];
    if (L.reverse) { dx = -dx; dz = -dz; }
    return { x, z, yaw: Math.atan2(dx, dz) };
  }
  // lane position closest to a point
  laneS(lane, x, z) {
    let best = 0, bd = 1e9;
    for (let s = 0; s < this.lanes[lane].len; s += 0.5) { const p = this.sample(lane, s); const d = (p.x - x) ** 2 + (p.z - z) ** 2; if (d < bd) { bd = d; best = s; } }
    return best;
  }
  update(dt) {
    const g = this.game, P = g.player.pos, night = g.uniforms.uNight.value;
    // order per lane for car-following
    for (let ln = 0; ln < 2; ln++) {
      const vs = this.list.filter((v) => v.lane === ln).sort((a, b) => a.s - b.s);
      const L = this.lanes[ln].len;
      for (let i = 0; i < vs.length; i++) {
        const v = vs[i], ahead = vs[(i + 1) % vs.length];
        let gap = ahead === v ? 1e9 : ((ahead.s - v.s + L) % L) - (KINDS[ahead.kind].len + KINDS[v.kind].len) / 2;
        let want = v.v0;
        if (gap < 10) want = Math.min(want, Math.max(0, (gap - 2) * 1.1));
        // stop for the player standing in the lane ahead
        const fx = Math.sin(v.yaw), fz = Math.cos(v.yaw);
        const dx = P.x - v.pos.x, dz = P.z - v.pos.z;
        const along = dx * fx + dz * fz, side = Math.abs(dx * fz - dz * fx);
        let blocked = false;
        if (!g.player.riding && P.y < 1.2 && along > 0 && along < KINDS[v.kind].len / 2 + 7 && side < KINDS[v.kind].half + 0.9) { want = Math.min(want, Math.max(0, (along - KINDS[v.kind].len / 2 - 2) * 1.2)); blocked = true; }
        // microbuses pause at the bus stop
        // a scripted stop (the mission bus): brake smoothly to the given lane position
        if (v.stopAt !== undefined) {
          const d = ((v.stopAt - v.s) + L) % L;
          if (d < 40) want = Math.min(want, Math.max(0, d * 0.7 - 0.05));
          if (d < 0.4 || d > L - 2) { want = 0; v.v = Math.min(v.v, 0.5); if (d < 0.15 || d > L - 2) v.v = 0; }
        }
        if (v.kind === 'microbus' && ln === 1 && !v.claimed) {
          const dStop = Math.abs(v.pos.x - 31) + Math.abs(v.pos.z - 44.7);
          if (dStop < 9 && v.stopT <= 0 && !v.stopped) { want = Math.min(want, Math.max(0, (Math.abs(v.pos.x - 31)) * 0.8)); if (Math.abs(v.pos.x - 31) < 0.6) { v.stopT = 4; v.stopped = true; } }
          if (dStop > 12) v.stopped = false;
        }
        if (v.stopT > 0) { v.stopT -= dt; want = 0; }
        if (v.hold) want = 0;
        v.v += Math.max(-9 * dt, Math.min(3 * dt, want - v.v));
        v.s = (v.s + v.v * dt) % L;
        // honk: when blocked, or now and then just because
        v.honkT -= dt;
        if ((blocked && v.v < 1 && v.honkT < 8) || v.honkT <= 0) {
          g.events.emit('honk', { x: v.pos.x, z: v.pos.z, kind: v.kind });
          v.honkT = blocked ? 2.5 : this.rng.range(8, 26);
        }
        const p = this.sample(ln, v.s);
        v.pos.set(p.x, 0, p.z); v.yaw = p.yaw;
      }
    }
    // push the player out of vehicles (oriented boxes)
    for (const v of this.list) {
      const k = KINDS[v.kind];
      const fx = Math.sin(v.yaw), fz = Math.cos(v.yaw);
      const dx = P.x - v.pos.x, dz = P.z - v.pos.z;
      const a = dx * fx + dz * fz, b = dx * fz - dz * fx;
      const ha = k.len / 2 + 0.3, hb = k.half + 0.3;
      if (!g.player.riding && Math.abs(a) < ha && Math.abs(b) < hb && P.y < 2) {
        const pa = ha - Math.abs(a), pb = hb - Math.abs(b);
        if (pa < pb) { const s = Math.sign(a) * pa; P.x += fx * s; P.z += fz * s; } else { const s = Math.sign(b) * pb; P.x += fz * s; P.z -= fx * s; }
      }
    }
    // write matrices
    let li = 0;
    const lc = new THREE.Color();
    for (const v of this.list) {
      const k = KINDS[v.kind];
      const bob = v.v > 0.5 ? Math.sin(g.time * 9 + v.bob) * 0.012 : 0;
      E.set(0, v.yaw, v.kind === 'bike' ? 0 : bob * 0.5); Q.setFromEuler(E); V.set(v.pos.x, bob, v.pos.z);
      M.compose(V, Q, S1);
      this.meshes[v.kind].setMatrixAt(v.idx, M);
      if (v.rider) {
        v.rider.pos.set(v.pos.x - Math.sin(v.yaw) * 0.18, 0.4, v.pos.z - Math.cos(v.yaw) * 0.18); v.rider.yaw = v.yaw;
        if (v.pillion) { v.pillion.pos.set(v.pos.x - Math.sin(v.yaw) * 0.62, 0.42, v.pos.z - Math.cos(v.yaw) * 0.62); v.pillion.yaw = v.yaw; }
      }
      const on = 0.6 + night * 5;
      for (const [x, y, z] of k.lights) { V.set(x, y, z).applyMatrix4(M); this.lights.setMatrixAt(li, M2.copy(M).setPosition(V)); this.lights.setColorAt(li, lc.setRGB(on, on * 0.92, on * 0.75)); li++; }
      const tail = 0.5 + night * 3 + (v.v < 2 ? 1.5 : 0);
      for (const [x, y, z] of k.tail) { V.set(x, y, z).applyMatrix4(M); this.lights.setMatrixAt(li, M2.copy(M).setPosition(V)); this.lights.setColorAt(li, lc.setRGB(tail, 0.05, 0.03)); li++; }
    }
    for (const k in this.meshes) this.meshes[k].instanceMatrix.needsUpdate = true;
    this.lights.instanceMatrix.needsUpdate = true;
    if (this.lights.instanceColor) this.lights.instanceColor.needsUpdate = true;
  }
}
