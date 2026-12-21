// Ground surfaces, Basantapur platforms, the stone water spout, trees, electric poles and tangled wires.
import * as THREE from 'three';
import { MeshBuilder } from './meshBuilder.js';
import { L } from './textures.js';
import { WALKABLE, PITS, POI } from './layout.js';
import { trs } from './batching.js';

const SURFACE = {
  northRoad: L.asphalt, southRoad: L.asphalt, westRoad: L.asphalt, eastRoad: L.asphalt,
  square: L.brickPave, mainStreet: L.stonePave, asan: L.brickPave, asanNorth: L.stonePave, southStreet: L.stonePave,
  eastLane: L.stonePave, busLane: L.stonePave, westLane: L.stonePave, stupaPlaza: L.brickPave, galliWest: L.stonePave, galliEast: L.stonePave,
};
const PRIORITY = { square: 0.02, asan: 0.02, stupaPlaza: 0.02 };

export function buildGround(ctx) {
  const b = new MeshBuilder();
  // countryside fields (a ring, so nothing covers the sunken water spout pit)
  const far = 900;
  b.lathe(0, -0.07, -20, [[far, 0], [150, 0.001]], 48, L.grass, '#b8c890', { tile: 9 });
  // the dense valley floor around the city (dusty ground, not fields)
  b.lathe(0, -0.05, -20, [[340, 0], [140, 0.001]], 48, L.ground, '#c8b8a0', { tile: 7 });
  // city base under the houses, with the pit cut out
  const P = PITS[0], bx0 = -160, bx1 = 160, bz0 = -175, bz1 = 140;
  for (const [a, c, d, e] of [[bx0, bz0, bx1, P.z0], [bx0, P.z1, bx1, bz1], [bx0, P.z0, P.x0, P.z1], [P.x1, P.z0, bx1, P.z1]]) {
    b.quad([a, -0.03, e], [d - a, 0, 0], [0, 0, -(e - c)], L.ground, '#d0c4b0', { normal: [0, 1, 0] });
  }
  for (const r of WALKABLE) {
    const [x0, z0, x1, z1, name] = r;
    const layer = SURFACE[name] ?? L.stonePave;
    const y = PRIORITY[name] ?? (layer === L.asphalt ? 0.0 : 0.01);
    const col = layer === L.asphalt ? '#ffffff' : '#f4ece2';
    // cut the water-spout pit out of the square
    const pit = PITS.find((p) => p.x0 >= x0 && p.x1 <= x1 && p.z0 >= z0 && p.z1 <= z1);
    if (pit) {
      const rects = [[x0, z0, x1, pit.z0], [x0, pit.z1, x1, z1], [x0, pit.z0, pit.x0, pit.z1], [pit.x1, pit.z0, x1, pit.z1]];
      for (const [a, c, d, e] of rects) if (d - a > 0 && e - c > 0) b.quad([a, y, e], [d - a, 0, 0], [0, 0, -(e - c)], layer, col, { normal: [0, 1, 0], uo: a / 1.8, vo: e / 1.8 });
    } else {
      b.quad([x0, y, z1], [x1 - x0, 0, 0], [0, 0, -(z1 - z0)], layer, col, { normal: [0, 1, 0], uo: x0 / 5, vo: z1 / 5 });
    }
  }
  // sidewalk kerbs along the ring road edges
  const kerb = (x0, z0, x1, z1) => b.box((x0 + x1) / 2, 0, (z0 + z1) / 2, Math.abs(x1 - x0), 0.14, Math.abs(z1 - z0), { layer: L.stoneBlock, color: '#d8d2c8' });
  kerb(-67.5, 43.3, 67.5, 43.6);
  // dark centre line, faded
  b.quad([-72, 0.012, 48.08], [144, 0, 0], [0, 0, -0.16], L.concrete, '#f2e9c8', { normal: [0, 1, 0] });
  b.quad([-72, 0.012, -96.92], [144, 0, 0], [0, 0, -0.16], L.concrete, '#f2e9c8', { normal: [0, 1, 0] });

  buildPit(b, ctx);
  buildDabali(b, ctx, POI.dabali.x, POI.dabali.z);
  buildDabali(b, ctx, 15, -13.5, 6, 3.2, 1);
  buildDabali(b, ctx, -4, 13.5, 5, 3, 1);
  buildBusShelter(b, ctx);

  const mesh = new THREE.Mesh(b.build(), ctx.mat.world);
  mesh.receiveShadow = true; mesh.castShadow = true; mesh.name = 'ground';
  ctx.scene.add(mesh);
}

function buildPit(b, ctx) {
  for (const p of PITS) {
    const cx = (p.x0 + p.x1) / 2, cz = (p.z0 + p.z1) / 2;
    for (let k = 0; k < p.steps; k++) {
      const x0 = p.x0 + k * p.stepW, x1 = p.x1 - k * p.stepW, z0 = p.z0 + k * p.stepW, z1 = p.z1 - k * p.stepW;
      const yTop = -k * p.stepH, yBot = -(k + 1) * p.stepH;
      // the step tread ring (top of step k+1 level) drawn as a quad covering the inner rect (inner ones overdraw)
      // tread ring between this step and the next one down (the last one is the basin floor)
      const tc = k % 2 ? '#d8d0c4' : '#ece6dc';
      const tq = (a, c, d, e) => { if (d - a > 0.001 && e - c > 0.001) b.quad([a, yBot, e], [d - a, 0, 0], [0, 0, -(e - c)], L.stonePave, tc, { normal: [0, 1, 0] }); };
      if (k === p.steps - 1) tq(x0, z0, x1, z1);
      else {
        const w = p.stepW;
        tq(x0, z0, x1, z0 + w); tq(x0, z1 - w, x1, z1); tq(x0, z0 + w, x0 + w, z1 - w); tq(x1 - w, z0 + w, x1, z1 - w);
      }
      // risers (inward facing walls)
      const h = p.stepH, c = '#a8a090';
      b.quad([x0, yBot, z0], [x1 - x0, 0, 0], [0, h, 0], L.stoneBlock, c, { normal: [0, 0, 1] });
      b.quad([x1, yBot, z1], [-(x1 - x0), 0, 0], [0, h, 0], L.stoneBlock, c, { normal: [0, 0, -1] });
      b.quad([x0, yBot, z1], [0, 0, -(z1 - z0)], [0, h, 0], L.stoneBlock, c, { normal: [1, 0, 0] });
      b.quad([x1, yBot, z0], [0, 0, z1 - z0], [0, h, 0], L.stoneBlock, c, { normal: [-1, 0, 0] });
      void yTop;
    }
    // back wall with three carved spouts (north side) facing south into the basin
    const by = -p.steps * p.stepH;
    const ix0 = p.x0 + p.steps * p.stepW, ix1 = p.x1 - p.steps * p.stepW, iz0 = p.z0 + p.steps * p.stepW, iz1 = p.z1 - p.steps * p.stepW;
    b.box((ix0 + ix1) / 2, by, iz0 + 0.3, ix1 - ix0, 2.0, 0.6, { layer: L.stoneBlock, color: '#c8c0b2', ao: 0.25 });
    b.box((ix0 + ix1) / 2, by + 2.0, iz0 + 0.3, ix1 - ix0 + 0.2, 0.15, 0.75, { layer: L.stoneBlock, color: '#b8b0a2' });
    for (const sx of [-1.8, 0, 1.8]) {
      const x = cx + sx;
      b.box(x, by + 0.75, iz0 + 0.65, 0.55, 0.55, 0.2, { layer: L.stoneBlock, color: '#9a9284' }); // carved plaque
      b.push(new THREE.Matrix4().makeTranslation(x, by + 0.95, iz0 + 0.7).multiply(new THREE.Matrix4().makeRotationX(1.25)));
      b.box(0, 0, 0, 0.18, 0.62, 0.16, { layer: L.gold, color: '#b88a48' }); // makara spout
      b.box(0, 0.6, 0.02, 0.24, 0.12, 0.22, { layer: L.gold, color: '#a07838' });
      b.pop();
      b.box(x, by + 1.35, iz0 + 0.62, 0.55, 0.5, 0.12, { layer: L.woodCarved, color: '#c09080' }); // small shrine niche
      b.box(x, by + 1.38, iz0 + 0.7, 0.2, 0.3, 0.04, { layer: L.stoneBlock, color: '#c03020' }); // deity with sindoor
      ctx.spouts.push(new THREE.Vector3(x, by + 1.0, iz0 + 1.3));
    }
    void ix1; void iz1;
    ctx.collision.add(ix0, iz0, ix1, iz0 + 0.65, by + 2.1, by - 1, 'dharaWall');
    // stone kerb around the pit
    b.box(cx, 0, p.z0 - 0.15, p.x1 - p.x0 + 0.6, 0.3, 0.3, { layer: L.stoneBlock, color: '#d8d0c4' });
    b.box(p.x0 - 0.15, 0, cz + 0.2, 0.3, 0.3, p.z1 - p.z0 - 0.3, { layer: L.stoneBlock, color: '#d8d0c4' });
    b.box(p.x1 + 0.15, 0, cz + 0.2, 0.3, 0.3, p.z1 - p.z0 - 0.3, { layer: L.stoneBlock, color: '#d8d0c4' });
    ctx.water = { x0: ix0, x1: ix1, z0: iz0 + 0.6, z1: iz0 + 2.2, y: by + 0.12 };
  }
}

function buildDabali(b, ctx, cx, cz, w = 8, d = 5, levels = 2) {
  for (let k = 0; k < levels; k++) {
    const ww = w - k * 1.4, dd = d - k * 1.4;
    b.box(cx, k * 0.45, cz, ww, 0.45, dd, { layers: { side: L.brickOld, top: L.stonePave }, color: '#f0e4d8', ao: 0.15, skip: 'u' });
    b.box(cx, (k + 1) * 0.45, cz, ww + 0.06, 0.06, dd + 0.06, { layer: L.stoneBlock, color: '#d0c8bc', skip: 'u' });
    ctx.collision.add(cx - ww / 2, cz - dd / 2, cx + ww / 2, cz + dd / 2, (k + 1) * 0.45 + 0.06, -1, 'dabali');
  }
}

function buildBusShelter(b, ctx) {
  const { x, z } = POI.busStop;
  const c = '#3c6e9a';
  for (const sx of [-1.6, 1.6]) b.box(x + sx, 0, z - 0.6, 0.12, 2.5, 0.12, { layer: L.shutter, color: c });
  b.box(x, 2.5, z - 0.3, 4.0, 0.1, 1.6, { layer: L.tin, color: '#ffffff' });
  b.box(x, 0, z - 1.05, 3.4, 2.2, 0.06, { layer: L.shutter, color: '#5a86aa' });
  b.box(x, 0.45, z - 0.75, 3.0, 0.08, 0.45, { layer: L.woodPlank, color: '#ffffff' });
  // sign board
  b.box(x + 1.9, 0, z + 0.4, 0.08, 2.8, 0.08, { layer: L.shutter, color: '#777' });
  b.quad([x + 1.6, 2.4, z + 0.45], [0.6, 0, 0], [0, 0.6, 0], L.signs, '#ffffff', { normal: [0, 0, 1], fit: [0, 0.74, 1, 0.51] });
  ctx.collision.add(x - 1.7, z - 1.1, x + 1.7, z - 1.0, 2.2, -1, 'shelter');
}

// ---------- trees ----------
export function buildTrees(ctx, spots) {
  const b = new MeshBuilder();
  const { rng } = ctx;
  for (const s of spots) {
    const { x, z, r = 4.5, chautara = true } = s;
    if (chautara) {
      b.box(x, 0, z, 4.2, 0.5, 4.2, { layers: { side: L.stoneBlock, top: L.stonePave }, color: '#f0e8dc', ao: 0.2, skip: 'u' });
      ctx.collision.add(x - 2.1, z - 2.1, x + 2.1, z + 2.1, 0.5, -1, 'chautara');
    }
    // trunk with buttress roots
    b.lathe(x, 0, z, [[0.95, 0], [0.6, 0.6], [0.45, 2.0], [0.5, 3.4], [0.75, 4.2]], 9, L.woodPlank, '#8a7a6a', { tile: 2 });
    ctx.collision.addCircle(x, z, 0.7, 10, 'tree');
    // branches
    for (let k = 0; k < 5; k++) {
      const a = k * 1.3 + rng(), l = rng.range(1.8, 2.8);
      b.push(new THREE.Matrix4().makeTranslation(x, 3.8, z).multiply(new THREE.Matrix4().makeRotationY(a)).multiply(new THREE.Matrix4().makeRotationZ(0.9)));
      b.cylinder(0, 0, 0, 0.25, l, 6, L.woodPlank, '#7a6a5a', { rTop: 0.1 });
      b.pop();
    }
    // canopy: many small leafy clusters with colour variation
    for (let k = 0; k < 26; k++) {
      const a = rng() * Math.PI * 2, d = Math.sqrt(rng()) * r * 0.85;
      const cy = 5.6 + rng.range(-0.6, 2.6) * (1 - d / (r * 1.2)) + (r - d) * 0.25;
      const sz = rng.range(1.0, 1.7) * (r / 4.5);
      const g = new THREE.IcosahedronGeometry(sz, 1);
      const pa = g.attributes.position;
      for (let i = 0; i < pa.count; i++) { const f = 0.78 + rng() * 0.36; pa.setXYZ(i, pa.getX(i) * f, pa.getY(i) * f * 0.7, pa.getZ(i) * f); }
      g.computeVertexNormals();
      const col = new THREE.Color().setHSL(0.22 + rng() * 0.07, 0.5 + rng() * 0.15, 0.3 + rng() * 0.12);
      b.addGeometry(g, L.grass, col, new THREE.Matrix4().makeTranslation(x + Math.cos(a) * d, cy, z + Math.sin(a) * d), 0.5);
    }
  }
  const mesh = new THREE.Mesh(b.build(), ctx.mat.world);
  mesh.castShadow = mesh.receiveShadow = true; mesh.name = 'trees';
  ctx.scene.add(mesh);
}

// ---------- poles + wires ----------
function catenary(a, b, sag, n, out) {
  for (let i = 0; i < n; i++) {
    const t0 = i / n, t1 = (i + 1) / n;
    for (const t of [t0, t1]) {
      out.push(a.x + (b.x - a.x) * t, a.y + (b.y - a.y) * t - sag * 4 * t * (1 - t), a.z + (b.z - a.z) * t);
    }
  }
}

export function buildPolesAndWires(ctx) {
  const { rng } = ctx;
  const b = new MeshBuilder();
  const poles = [];
  const addPole = (x, z) => {
    const h = rng.range(7.5, 8.6);
    b.cylinder(x, 0, z, 0.16, h, 6, L.concrete, '#bdb8ae', { rTop: 0.09 });
    b.box(x, h - 0.8, z, 1.4, 0.1, 0.1, { layer: L.shutter, color: '#6a6a6a' });
    // insulators + a cable coil
    for (const sx of [-0.6, 0, 0.6]) b.box(x + sx, h - 0.7, z, 0.06, 0.12, 0.06, { layer: L.concrete, color: '#e8e8e0' });
    b.cylinder(x, h - 2.3, z, 0.32, 0.25, 8, L.shutter, '#222222', { rTop: 0.3 });
    if (rng.chance(0.18)) b.box(x + 0.35, h - 3.4, z, 0.5, 0.8, 0.45, { layer: L.shutter, color: '#8a9090' }); // transformer
    ctx.collision.addCircle(x, z, 0.25, h, 'pole');
    const p = { x, z, h, tops: [] };
    for (let k = 0; k < 5; k++) p.tops.push(new THREE.Vector3(x + rng.range(-0.6, 0.6), h - 0.75 - rng.range(0, 1.8), z + rng.range(-0.15, 0.15)));
    poles.push(p);
    return p;
  };
  // walk along the long axis of each street, poles on alternating sides
  const streets = ['mainStreet', 'asanNorth', 'southStreet', 'eastLane', 'westLane', 'busLane', 'galliWest', 'galliEast', 'northRoad', 'southRoad', 'westRoad', 'eastRoad'];
  const lines = [];
  for (const r of WALKABLE) {
    if (!streets.includes(r[4])) continue;
    const [x0, z0, x1, z1, name] = r;
    const alongX = x1 - x0 > z1 - z0;
    const len = alongX ? x1 - x0 : z1 - z0;
    const n = Math.max(2, Math.floor(len / 17));
    let prev = null;
    for (let i = 0; i <= n; i++) {
      const t = (i + 0.5) / (n + 1);
      const side = name.endsWith('Road') ? 1 : (i % 2 ? 1 : -1);
      const inset = name.endsWith('Road') ? 0.5 : 0.35;
      const x = alongX ? x0 + t * len : (side < 0 ? x0 + inset : x1 - inset);
      const z = alongX ? (side < 0 ? z0 + inset : z1 - inset) : z0 + t * len;
      if (name.endsWith('Road') && Math.abs(z - 43.5) < 1.5) continue;
      const p = addPole(x, z);
      if (prev) for (let k = 0; k < 5; k++) lines.push([prev.tops[k], p.tops[rng.int(0, 4)], rng.range(0.5, 1.4)]);
      prev = p;
    }
  }
  // wires from poles to nearby house fronts, and random crossings
  for (const p of poles) {
    const near = ctx.houses.filter((h) => Math.hypot(h.cx - p.x, h.cz - p.z) < 12);
    for (let k = 0; k < rng.int(1, 4) && near.length; k++) {
      const h = rng.pick(near);
      const y = rng.range(3.0, Math.min(8, h.H - 0.5));
      const dir = new THREE.Vector3(p.x - h.cx, 0, p.z - h.cz).normalize();
      const target = new THREE.Vector3(h.cx + dir.x * (Math.max(h.W, h.D) * 0.5), y, h.cz + dir.z * (Math.max(h.W, h.D) * 0.5));
      lines.push([rng.pick(p.tops), target, rng.range(0.3, 0.9)]);
    }
    for (let k = 0; k < 2; k++) {
      const q = rng.pick(poles);
      const d = Math.hypot(q.x - p.x, q.z - p.z);
      if (q !== p && d < 26 && d > 6) lines.push([rng.pick(p.tops), rng.pick(q.tops), rng.range(0.8, 1.8)]);
    }
  }
  const pts = [];
  for (const [a, c, sag] of lines) catenary(a, c, sag, 8, pts);
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pts, 3));
  const wires = new THREE.LineSegments(g, new THREE.LineBasicMaterial({ color: 0x15130f, transparent: true, opacity: 0.85 }));
  wires.name = 'wires';
  ctx.scene.add(wires);
  const mesh = new THREE.Mesh(b.build(), ctx.mat.world);
  mesh.castShadow = true; mesh.receiveShadow = true; mesh.name = 'poles';
  ctx.scene.add(mesh);
  ctx.poles = poles;
  return { poles, wires };
}

// a short wire with a crow perch etc. can reuse catenary
export { catenary };
export function addInstance(ctx, name, x, y, z, ry, s) { ctx.inst.add(name, trs(x, y, z, ry, s), null); }
