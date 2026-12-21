// Street animals: sleeping dogs, cows resting in the road, a flock of pigeons in the square that
// takes off when you run through it, and crows on the rooftops. Each kind is one or two InstancedMeshes.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { POI } from '../world/layout.js';
import { makeRng } from '../core/rng.js';

// part helper: geometry with a flat vertex colour multiplier (white = takes the instance colour)
function part(geo, shade, [x, y, z] = [0, 0, 0], [rx, ry, rz] = [0, 0, 0], [sx, sy, sz] = [1, 1, 1]) {
  geo = geo.toNonIndexed ? geo.toNonIndexed() : geo;
  geo.scale(sx, sy, sz);
  geo.rotateX(rx); geo.rotateY(ry); geo.rotateZ(rz);
  geo.translate(x, y, z);
  const n = geo.attributes.position.count, col = new Float32Array(n * 3);
  const c = new THREE.Color(shade);
  for (let i = 0; i < n; i++) { col[i * 3] = c.r; col[i * 3 + 1] = c.g; col[i * 3 + 2] = c.b; }
  geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
  if (geo.attributes.uv) geo.deleteAttribute('uv');
  return geo;
}
const sph = (s = 6) => new THREE.SphereGeometry(1, s, Math.max(4, s - 2));
const cyl = (rt, rb, h, s = 6) => new THREE.CylinderGeometry(rt, rb, h, s);
const cone = (r, h, s = 5) => new THREE.ConeGeometry(r, h, s);

// a curled-up sleeping dog, nose tucked to its tail
function dogGeometry() {
  return mergeGeometries([
    part(sph(8), '#ffffff', [0, 0.17, 0], [0, 0, 0], [0.32, 0.17, 0.22]),
    part(sph(7), '#f2f2f2', [0.26, 0.15, 0.12], [0, 0, 0], [0.14, 0.11, 0.12]), // head resting
    part(sph(5), '#d8d0c8', [0.36, 0.12, 0.2], [0, 0, 0], [0.08, 0.05, 0.05]), // muzzle
    part(sph(4), '#222222', [0.43, 0.13, 0.22], [0, 0, 0], [0.018, 0.018, 0.018]), // nose
    part(cone(0.04, 0.09, 4), '#e8e0d8', [0.2, 0.25, 0.08], [0.3, 0, -0.5]), // ear
    part(cone(0.04, 0.09, 4), '#e8e0d8', [0.22, 0.24, 0.18], [0.5, 0, -0.4]),
    part(cyl(0.035, 0.02, 0.4, 5), '#ffffff', [0.05, 0.08, 0.24], [Math.PI / 2, 0, 1.4]), // tail around
    part(cyl(0.035, 0.03, 0.2, 5), '#f0f0f0', [0.2, 0.06, 0.22], [Math.PI / 2, 0, 1.2]), // front paws
  ]);
}
// a cow lying down, legs folded, chewing
function cowBody() {
  return mergeGeometries([
    part(sph(10), '#ffffff', [0, 0.46, 0], [0, 0, 0], [0.42, 0.36, 0.85]),
    part(sph(6), '#ffffff', [0, 0.78, 0.45], [0, 0, 0], [0.2, 0.16, 0.22]), // hump
    part(new THREE.BoxGeometry(1, 1, 1), '#f4f4f4', [0.38, 0.12, 0.35], [0, 0, 0], [0.22, 0.14, 0.5]), // folded legs
    part(new THREE.BoxGeometry(1, 1, 1), '#f4f4f4', [-0.38, 0.12, -0.25], [0, 0, 0], [0.22, 0.14, 0.55]),
    part(cyl(0.03, 0.015, 0.6, 4), '#e0e0e0', [-0.2, 0.25, -0.95], [0.4, 0, 0.4]), // tail
    part(sph(5), '#333333', [-0.32, 0.06, -1.1], [0, 0, 0], [0.05, 0.08, 0.05]),
  ]);
}
function cowHead() {
  return mergeGeometries([
    part(sph(7), '#ffffff', [0, 0, 0.1], [0, 0, 0], [0.17, 0.2, 0.26]),
    part(sph(6), '#d9b8a8', [0, -0.08, 0.32], [0, 0, 0], [0.12, 0.1, 0.1]),
    part(cone(0.04, 0.32, 5), '#d8cfb0', [-0.15, 0.22, 0.0], [0.2, 0, 0.7]),
    part(cone(0.04, 0.32, 5), '#d8cfb0', [0.15, 0.22, 0.0], [0.2, 0, -0.7]),
    part(sph(4), '#ffffff', [-0.2, 0.06, 0.02], [0, 0, 0], [0.1, 0.04, 0.06]),
    part(sph(4), '#ffffff', [0.2, 0.06, 0.02], [0, 0, 0], [0.1, 0.04, 0.06]),
    part(sph(4), '#d01818', [0, 0.1, 0.27], [0, 0, 0], [0.04, 0.05, 0.02]), // tika on the forehead
  ]);
}
// small bird body; wings are a separate mesh so they can flap
function birdBody() {
  return mergeGeometries([
    part(sph(6), '#ffffff', [0, 0.1, 0], [0, 0, 0], [0.07, 0.065, 0.12]),
    part(sph(5), '#ffffff', [0, 0.18, 0.09], [0, 0, 0], [0.045, 0.045, 0.05]),
    part(cone(0.015, 0.05, 4), '#d9a04a', [0, 0.17, 0.155], [Math.PI / 2, 0, 0]),
    part(new THREE.BoxGeometry(1, 1, 1), '#cccccc', [0, 0.1, -0.14], [0.2, 0, 0], [0.08, 0.015, 0.09]),
    part(cyl(0.006, 0.006, 0.07, 3), '#c05050', [0.025, 0.035, 0], [0, 0, 0]),
    part(cyl(0.006, 0.006, 0.07, 3), '#c05050', [-0.025, 0.035, 0], [0, 0, 0]),
  ]);
}
function wingGeometry() {
  const g = new THREE.BufferGeometry();
  // two triangles per side, pivot at the body centre line
  const p = [0, 0, 0.06, 0.2, 0, 0.02, 0, 0, -0.07];
  g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3));
  g.setAttribute('color', new THREE.Float32BufferAttribute(new Array(9).fill(0.85), 3));
  g.computeVertexNormals();
  return g;
}

const M = new THREE.Matrix4(), Q = new THREE.Quaternion(), E = new THREE.Euler(0, 0, 0, 'YXZ'), V = new THREE.Vector3(), S = new THREE.Vector3();

export class Animals {
  constructor(game) {
    this.game = game;
    const rng = (this.rng = makeRng(4242));
    const mat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.9 });
    const wingMat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.9, side: THREE.DoubleSide });
    const c = game.collision;
    // ---- dogs ----
    const dogSpots = [[20.5, 16.5], [-22.5, -16], [2.6, -40], [-9, -56.5], [39.4, 20], [60, 1.8], [-34, 11], [-2.6, 30], [10.5, -73], [-50, -36.8], [26, -1.8], [-14.5, 4.3]];
    const dogCols = ['#c89a64', '#3a2e26', '#e8dcc8', '#a87040', '#d8b080', '#5a4a3a', '#b8a088'];
    this.dogs = dogSpots.map(([x, z]) => ({ x, z, y: c.groundAt(x, z, 2, 0.6), yaw: rng() * 6.28, ph: rng() * 6 }));
    this.dogMesh = new THREE.InstancedMesh(dogGeometry(), mat, this.dogs.length);
    this.dogs.forEach((d, i) => { this.dogMesh.setColorAt(i, new THREE.Color(rng.pick(dogCols))); c.addCircle(d.x, d.z, 0.35, 0.4, 'dog'); });
    // ---- cows ----
    this.cows = [[1.6, 25], [-1.6, 36.5], [56, -1.2], [-62, 0.6]].map(([x, z], i) => ({ x, z, yaw: [0.15, 3.0, -1.5, 1.62][i], ph: rng() * 6 }));
    this.cowBody = new THREE.InstancedMesh(cowBody(), mat, this.cows.length);
    this.cowHead = new THREE.InstancedMesh(cowHead(), mat, this.cows.length);
    const cowCols = ['#f2efe8', '#e8e0d4', '#b89878', '#f4f0ea'];
    this.cows.forEach((w, i) => {
      const col = new THREE.Color(cowCols[i % cowCols.length]);
      this.cowBody.setColorAt(i, col); this.cowHead.setColorAt(i, col);
      c.addCircle(w.x + Math.sin(w.yaw) * 0.45, w.z + Math.cos(w.yaw) * 0.45, 0.55, 1.0, 'cow');
      c.addCircle(w.x - Math.sin(w.yaw) * 0.45, w.z - Math.cos(w.yaw) * 0.45, 0.55, 1.0, 'cow');
    });
    // ---- pigeons (square) and crows (rooftops) ----
    const np = game.quality.pigeons ?? 40;
    const T = POI.temple;
    this.birds = [];
    for (let i = 0; i < np; i++) {
      const a = rng() * 6.28, r = Math.sqrt(rng()) * 6.5;
      const hx = T.x + 13 + Math.cos(a) * r, hz = T.z + 9 + Math.sin(a) * r * 0.7;
      // perch: a temple roof tier edge
      // perch on the lowest temple roof, along one of its four sloping sides
      const side = rng.int(0, 3), u = rng.range(-3.4, 3.4), hh = rng.range(3.7, 4.3);
      const px = [hh, -hh, u, u][side], pz = [u, u, hh, -hh][side];
      this.birds.push({ kind: 'pigeon', home: new THREE.Vector3(hx, 0, hz), perch: new THREE.Vector3(T.x + px, 7.1 + ((5.3 - hh) / 2.8) * 2 + 0.02, T.z + pz), pos: new THREE.Vector3(hx, 0, hz), vel: new THREE.Vector3(), yaw: rng() * 6.28, state: 'ground', t: rng() * 5, ph: rng() * 6 });
    }
    const roofs = (game.houses || []).filter((h) => !h.isHome && Math.abs(h.cx) < 60 && h.cz > -80 && h.cz < 40);
    for (let i = 0; i < 10; i++) {
      const h = rng.pick(roofs);
      const p = new THREE.Vector3(h.cx + rng.range(-1, 1), h.H + 0.05, h.cz + rng.range(-1, 1));
      this.birds.push({ kind: 'crow', home: p.clone(), perch: p.clone(), pos: p.clone(), vel: new THREE.Vector3(), yaw: rng() * 6.28, state: 'perch', t: rng() * 5, ph: rng() * 6 });
    }
    this.birdMesh = new THREE.InstancedMesh(birdBody(), mat, this.birds.length);
    this.wingMesh = new THREE.InstancedMesh(wingGeometry(), wingMat, this.birds.length * 2);
    const pigeonCols = ['#9aa0aa', '#8a909a', '#b0b4bc', '#7a7f88', '#c8c8c8', '#6a5a50'];
    this.birds.forEach((b, i) => {
      const col = new THREE.Color(b.kind === 'crow' ? '#26262a' : rng.pick(pigeonCols));
      this.birdMesh.setColorAt(i, col); this.wingMesh.setColorAt(i * 2, col); this.wingMesh.setColorAt(i * 2 + 1, col);
    });
    for (const m of [this.dogMesh, this.cowBody, this.cowHead, this.birdMesh, this.wingMesh]) {
      m.castShadow = m !== this.wingMesh; m.receiveShadow = true; m.frustumCulled = false;
      m.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
      game.scene.add(m);
    }
    this.time = 0;
    this.scareCooldown = 0;
    this.update(0);
  }
  // Tihar: a marigold garland and red tika for a dog or a cow (index into this.dogs / this.cows)
  honour(kind, i) {
    const a = kind === 'dog' ? this.dogs[i] : this.cows[i];
    if (!a || a.honoured) return;
    a.honoured = true;
    const g = new THREE.Group();
    const flower = new THREE.MeshStandardMaterial({ color: 0xff8a10, roughness: 0.8, emissive: 0x401000, emissiveIntensity: 0.4 });
    const n = kind === 'dog' ? 12 : 16, R = kind === 'dog' ? 0.12 : 0.24;
    const fg = new THREE.IcosahedronGeometry(kind === 'dog' ? 0.035 : 0.05, 0);
    for (let k = 0; k < n; k++) { const m = new THREE.Mesh(fg, flower); const t = (k / n) * Math.PI * 2; m.position.set(Math.cos(t) * R, Math.sin(t) * R * 0.5, Math.sin(t) * R * 0.3); g.add(m); }
    const tika = new THREE.Mesh(new THREE.SphereGeometry(kind === 'dog' ? 0.02 : 0.035, 6, 4), new THREE.MeshStandardMaterial({ color: 0xd01818 }));
    g.add(tika);
    if (kind === 'dog') { g.position.set(a.x + Math.sin(a.yaw) * 0.24 + Math.cos(a.yaw) * 0.12, a.y + 0.16, a.z + Math.cos(a.yaw) * 0.24 - Math.sin(a.yaw) * 0.12); tika.position.set(0.02, 0.08, 0.05); }
    else { g.position.set(a.x + Math.sin(a.yaw) * 0.85, 0.62, a.z + Math.cos(a.yaw) * 0.85); g.rotation.y = a.yaw; tika.position.set(0, 0.22, 0.25); }
    // food leaf plate in front
    const plate = new THREE.Mesh(new THREE.CircleGeometry(kind === 'dog' ? 0.16 : 0.3, 10), new THREE.MeshStandardMaterial({ color: 0x4a8a2a, side: THREE.DoubleSide }));
    plate.rotation.x = -Math.PI / 2;
    const fx = Math.sin(a.yaw) * (kind === 'dog' ? 0.6 : 1.6), fz = Math.cos(a.yaw) * (kind === 'dog' ? 0.6 : 1.6);
    plate.position.set(a.x + fx, (a.y || 0) + 0.02, a.z + fz);
    this.game.scene.add(g, plate);
  }
  // Kag Tihar: call a crow down to eat at a spot
  callCrow(x, z) {
    const b = this.birds.find((q) => q.kind === 'crow' && q.state === 'perch');
    if (!b) return null;
    b.home = new THREE.Vector3(x, 0, z);
    b.kind = 'crowDown';
    b.state = 'flyDown'; b.t = 0; b.vel.set(0, 0, 0);
    return b;
  }
  // pigeons scatter; called automatically when the player runs close, or by missions
  scatter(from, radius = 7) {
    let n = 0;
    for (const b of this.birds) {
      if (b.kind !== 'pigeon' || b.state !== 'ground') continue;
      if (b.pos.distanceTo(from) > radius) continue;
      b.state = 'flyUp'; b.t = 0; n++;
      V.subVectors(b.pos, from).setY(0).normalize();
      b.vel.set(V.x * 2.5, 4.5 + Math.random() * 2, V.z * 2.5);
    }
    if (n > 3) this.game.events.emit('pigeons', { x: from.x, z: from.z, n });
    return n;
  }
  update(dt) {
    const g = this.game;
    this.time += dt;
    const t = this.time;
    // dogs breathe slowly
    this.dogs.forEach((d, i) => {
      const br = 1 + Math.sin(t * 1.6 + d.ph) * 0.03;
      E.set(0, d.yaw, 0); Q.setFromEuler(E); S.set(1, br, 1); V.set(d.x, d.y, d.z);
      this.dogMesh.setMatrixAt(i, M.compose(V, Q, S));
    });
    // cows: head bob while chewing, occasional ear flick
    this.cows.forEach((w, i) => {
      E.set(0, w.yaw, 0); Q.setFromEuler(E); S.set(1, 1, 1); V.set(w.x, 0, w.z);
      this.cowBody.setMatrixAt(i, M.compose(V, Q, S));
      const chew = Math.sin(t * 3.1 + w.ph) * 0.04, look = Math.sin(t * 0.21 + w.ph) * 0.6;
      const hx = Math.sin(w.yaw) * 0.95, hz = Math.cos(w.yaw) * 0.95;
      E.set(0.15 + chew, w.yaw + look, 0); Q.setFromEuler(E); V.set(w.x + hx, 0.72, w.z + hz);
      this.cowHead.setMatrixAt(i, M.compose(V, Q, S));
    });
    // birds
    const P = g.player.pos;
    this.scareCooldown -= dt;
    if (g.player.speed > 3 && this.scareCooldown <= 0) { if (this.scatter(P, 6.5)) this.scareCooldown = 1; }
    else if (this.scareCooldown <= 0) this.scatter(P, 1.6) && (this.scareCooldown = 1);
    this.birds.forEach((b, i) => {
      b.t += dt;
      let flap = 0;
      if (b.state === 'ground' || b.state === 'perch') {
        // peck and hop about
        const peck = Math.max(0, Math.sin(t * 2.4 + b.ph * 3)) ** 6;
        if (b.state === 'ground' && Math.sin(t * 0.7 + b.ph) > 0.97) { b.yaw += dt * 3; b.pos.x += Math.sin(b.yaw) * dt * 0.4; b.pos.z += Math.cos(b.yaw) * dt * 0.4; }
        if (b.state === 'ground') { b.pos.x += (b.home.x - b.pos.x) * dt * 0.05; b.pos.z += (b.home.z - b.pos.z) * dt * 0.05; }
        b.pitch = peck * 0.7;
        b.wing = 0.05;
        if (b.state === 'perch' && b.kind === 'pigeon' && b.t > 18 + b.ph * 2) { b.state = 'flyDown'; b.t = 0; }
      } else if (b.state === 'flyUp') {
        b.vel.y -= dt * 1.5;
        b.pos.addScaledVector(b.vel, dt);
        // steer to the perch on the temple roof
        V.subVectors(b.perch, b.pos);
        const d = V.length();
        b.vel.lerp(V.normalize().multiplyScalar(Math.min(6, d * 2)), Math.min(1, dt * (b.t > 0.8 ? 2.5 : 0.5)));
        b.yaw = Math.atan2(b.vel.x, b.vel.z); b.pitch = -0.3;
        flap = 1;
        if (d < 0.3 && b.t > 1) { b.state = 'perch'; b.t = 0; b.pos.copy(b.perch); }
      } else if (b.state === 'flyDown') {
        V.subVectors(b.home, b.pos);
        const d = V.length();
        b.vel.lerp(V.normalize().multiplyScalar(Math.min(5, d * 1.5 + 0.5)), Math.min(1, dt * 2));
        b.pos.addScaledVector(b.vel, dt);
        b.yaw = Math.atan2(b.vel.x, b.vel.z); b.pitch = 0.2;
        flap = 0.7;
        if (d < 0.25) { b.state = 'ground'; b.t = 0; b.pos.copy(b.home); }
      }
      const s = b.kind === 'pigeon' ? 1 : 1.35;
      E.set(b.pitch || 0, b.yaw, 0); Q.setFromEuler(E); S.set(s, s, s);
      this.birdMesh.setMatrixAt(i, M.compose(b.pos, Q, S));
      const wa = flap ? Math.sin(t * 22 + b.ph) * 0.9 * flap : -0.1;
      for (let k = 0; k < 2; k++) {
        E.set(b.pitch || 0, b.yaw, (k ? -1 : 1) * wa); Q.setFromEuler(E); S.set(k ? -s : s, s, s);
        V.set(0, 0.13 * s, 0).applyQuaternion(Q).add(b.pos);
        this.wingMesh.setMatrixAt(i * 2 + k, M.compose(V, Q, S));
      }
    });
    for (const m of [this.dogMesh, this.cowBody, this.cowHead, this.birdMesh, this.wingMesh]) m.instanceMatrix.needsUpdate = true;
  }
}
