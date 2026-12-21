// Newari brick houses and painted concrete houses, generated along every street edge.
import * as THREE from 'three';
import { MeshBuilder } from './meshBuilder.js';
import { L } from './textures.js';
import { WALKABLE, POI, Grid } from './layout.js';
import { trs } from './batching.js';

const PLASTER = ['#e8dcc0', '#e9b9a8', '#e3a582', '#a9c7d8', '#b7d4b2', '#e2c078', '#f0ece2', '#cbb9d8', '#cf8d6e', '#f1d9a6', '#9fc0b7'];
const SHUTTER = ['#3d6e9e', '#4e8a5a', '#8a8f94', '#b8462e', '#d1a23a', '#5b5f8f', '#6c7a80', '#2f5d7c'];
const WOOD = new THREE.Color(0.95, 0.85, 0.8);

// ---------- instanced window geometries ----------
function geoNewariWindow() {
  const b = new MeshBuilder(); b.uvJitter = false;
  const w = 1.0, h = 1.3, c = WOOD, dark = new THREE.Color(0.55, 0.45, 0.4);
  b.box(-(w / 2 + 0.07), -h / 2 - 0.08, 0.08, 0.14, h + 0.16, 0.16, { layer: L.woodCarved, color: c });
  b.box(w / 2 + 0.07, -h / 2 - 0.08, 0.08, 0.14, h + 0.16, 0.16, { layer: L.woodCarved, color: c });
  b.box(0, h / 2, 0.11, w + 0.95, 0.18, 0.22, { layer: L.woodCarved, color: c });
  b.box(0, h / 2 + 0.18, 0.13, w + 1.05, 0.07, 0.26, { layer: L.woodPlank, color: dark });
  b.box(0, -h / 2 - 0.26, 0.11, w + 0.8, 0.18, 0.24, { layer: L.woodCarved, color: c });
  // lattice (fine grid)
  for (let i = 1; i < 6; i++) b.box(-w / 2 + (i * w) / 6, -h / 2, 0.06, 0.035, h, 0.04, { layer: L.woodPlank, color: dark });
  for (let j = 1; j < 7; j++) b.box(0, -h / 2 + (j * h) / 7 - 0.0175, 0.06, w, 0.035, 0.04, { layer: L.woodPlank, color: dark });
  // central eye-shaped panel (aankhi jhyal hint)
  b.box(0, -0.12, 0.085, 0.42, 0.24, 0.03, { layer: L.woodCarved, color: c });
  return b.build();
}
function geoWideWindow() {
  const b = new MeshBuilder(); b.uvJitter = false;
  const w = 2.6, h = 1.15, p = 0.45, c = WOOD, dark = new THREE.Color(0.55, 0.45, 0.4);
  b.box(0, -h / 2 - 0.3, p / 2, w + 0.25, 0.3, p + 0.06, { layer: L.woodCarved, color: c });
  b.box(0, h / 2, p / 2, w + 0.3, 0.24, p + 0.1, { layer: L.woodCarved, color: c });
  b.box(0, h / 2 + 0.24, p / 2 + 0.03, w + 0.45, 0.06, p + 0.2, { layer: L.woodPlank, color: dark });
  for (let i = 0; i <= 3; i++) b.box(-w / 2 + (i * w) / 3, -h / 2, p, 0.1, h, 0.1, { layer: L.woodCarved, color: c });
  for (const sx of [-1, 1]) b.box(sx * (w / 2 + 0.06), -h / 2, p / 2, 0.08, h, p, { layer: L.woodCarved, color: c });
  for (let bay = 0; bay < 3; bay++) {
    const x0 = -w / 2 + (bay * w) / 3;
    for (let i = 1; i < 5; i++) b.box(x0 + (i * w) / 15, -h / 2, p - 0.04, 0.03, h, 0.03, { layer: L.woodPlank, color: dark });
    for (let j = 1; j < 6; j++) b.box(x0 + w / 6, -h / 2 + (j * h) / 6, p - 0.04, w / 3, 0.03, 0.03, { layer: L.woodPlank, color: dark });
  }
  // tiny struts under the bay
  for (const sx of [-0.9, 0, 0.9]) b.box(sx, -h / 2 - 0.62, 0.14, 0.08, 0.34, 0.22, { layer: L.woodCarved, color: c });
  return b.build();
}
function geoModernWindow() {
  const b = new MeshBuilder(); b.uvJitter = false;
  const w = 1.2, h = 1.3, c = new THREE.Color(1, 1, 1);
  const t = 0.07;
  b.box(-w / 2 - t / 2, -h / 2 - t, 0.04, t, h + 2 * t, 0.08, { layer: L.concrete, color: c });
  b.box(w / 2 + t / 2, -h / 2 - t, 0.04, t, h + 2 * t, 0.08, { layer: L.concrete, color: c });
  b.box(0, h / 2, 0.04, w, t, 0.08, { layer: L.concrete, color: c });
  b.box(0, -h / 2 - t, 0.06, w + 0.2, t, 0.14, { layer: L.concrete, color: c });
  b.box(0, -0.02, 0.05, w, 0.04, 0.04, { layer: L.concrete, color: c });
  b.box(0, -h / 2, 0.05, 0.04, h, 0.04, { layer: L.concrete, color: c });
  // grill
  for (let i = 1; i < 6; i++) b.box(-w / 2 + (i * w) / 6, -h / 2, 0.11, 0.02, h, 0.02, { layer: L.shutter, color: new THREE.Color(0.35, 0.35, 0.38) });
  // sunshade (chajja)
  b.box(0, h / 2 + 0.12, 0.28, w + 0.5, 0.08, 0.56, { layer: L.concrete, color: new THREE.Color(0.85, 0.85, 0.85) });
  return b.build();
}
function geoTank() {
  const b = new MeshBuilder();
  const black = new THREE.Color(0.16, 0.16, 0.17);
  b.cylinder(0, 0.6, 0, 0.55, 1.2, 12, L.concrete, black, { cap: true });
  b.lathe(0, 1.8, 0, [[0.55, 0], [0.4, 0.12], [0.15, 0.18], [0.15, 0.25], [0, 0.26]], 12, L.concrete, black);
  for (let i = 0; i < 4; i++) { const a = i * Math.PI / 2 + 0.78; b.box(Math.cos(a) * 0.45, 0, Math.sin(a) * 0.45, 0.07, 0.6, 0.07, { layer: L.shutter, color: new THREE.Color(0.4, 0.38, 0.36) }); }
  b.box(0, 0.55, 0, 1.15, 0.06, 1.15, { layer: L.shutter, color: new THREE.Color(0.4, 0.38, 0.36) });
  return b.build();
}
function geoDish() {
  const b = new MeshBuilder();
  const w = new THREE.Color(0.92, 0.92, 0.92);
  b.push(new THREE.Matrix4().makeRotationX(-1.1));
  b.lathe(0, 0, 0, [[0.0, 0.0], [0.25, 0.04], [0.42, 0.13]], 12, L.concrete, w);
  b.lathe(0, 0.0005, 0, [[0.42, 0.13], [0.25, 0.04], [0.0, 0.0]], 12, L.concrete, w.clone().multiplyScalar(0.7));
  b.box(0, 0.05, 0.25, 0.03, 0.03, 0.5, { layer: L.shutter, color: w });
  b.pop();
  b.box(0, -0.6, 0, 0.05, 0.7, 0.05, { layer: L.shutter, color: new THREE.Color(0.5, 0.5, 0.5) });
  return b.build();
}
function geoPot() {
  const b = new MeshBuilder();
  b.lathe(0, 0, 0, [[0.14, 0], [0.2, 0.28], [0.22, 0.3]], 8, L.brickPave, new THREE.Color(0.9, 0.55, 0.4));
  // marigold/tulsi bush
  const g = new THREE.IcosahedronGeometry(0.26, 0);
  b.addGeometry(g, L.grass, new THREE.Color(0.45, 0.75, 0.35), new THREE.Matrix4().makeTranslation(0, 0.45, 0), 0.3);
  return b.build();
}

export function makeGlassMaterial(uniforms) {
  const m = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.25, metalness: 0.0 });
  m.onBeforeCompile = (s) => {
    s.uniforms.uNight = uniforms.uNight; s.uniforms.uPower = uniforms.uPower;
    s.fragmentShader = s.fragmentShader
      .replace('#include <common>', '#include <common>\nuniform float uNight; uniform float uPower;')
      .replace('#include <color_fragment>', `
#if defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
  vec3 litCol = vColor.rgb;
#else
  vec3 litCol = vec3(0.0);
#endif
  diffuseColor.rgb = vec3(0.045, 0.05, 0.06) + litCol * 0.04;`)
      .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
  totalEmissiveRadiance += litCol * uNight * uPower * 1.25;`);
  };
  m.customProgramCacheKey = () => 'edk-glass';
  return m;
}

// ---------- house builder ----------
function recess(b, x, y, w, h, depth, zf, color) {
  const c = new THREE.Color(color);
  const back = zf - depth;
  b.quad([x - w / 2, y, back], [w, 0, 0], [0, h, 0], L.woodPlank, c.clone().multiplyScalar(0.55), { normal: [0, 0, 1] });
  b.quad([x - w / 2, y, zf], [0, 0, -depth], [0, h, 0], L.plaster, c.clone().multiplyScalar(0.45), { normal: [1, 0, 0] });
  b.quad([x + w / 2, y, back], [0, 0, depth], [0, h, 0], L.plaster, c.clone().multiplyScalar(0.45), { normal: [-1, 0, 0] });
  b.quad([x - w / 2, y + h, zf], [w, 0, 0], [0, 0, -depth], L.woodPlank, c.clone().multiplyScalar(0.3), { normal: [0, -1, 0] });
  b.quad([x - w / 2, y + 0.01, back], [w, 0, 0], [0, 0, depth], L.concrete, c.clone().multiplyScalar(0.5), { normal: [0, 1, 0] });
}

function shopGoods(b, x, w, zf, depth, rng) {
  // shelves with colourful goods at the back of an open shop
  const back = zf - depth + 0.25;
  for (let s = 0; s < 3; s++) {
    const y = 0.35 + s * 0.6;
    b.box(x, y, back, w - 0.2, 0.04, 0.4, { layer: L.woodPlank, color: '#8a6a50' });
    for (let k = 0; k < 10; k++) {
      const gw = rng.range(0.08, 0.18), gh = rng.range(0.1, 0.3);
      const col = new THREE.Color().setHSL(rng(), rng.range(0.45, 0.8), rng.range(0.4, 0.6));
      b.box(x - w / 2 + 0.2 + k * (w - 0.35) / 10, y + 0.04, back + rng.range(-0.05, 0.05), gw, gh, 0.16, { layer: L.cloth, color: col.multiplyScalar(0.8) });
    }
  }
  // counter
  b.box(x, 0, zf - 0.5, w * 0.8, 0.85, 0.45, { layer: L.woodPlank, color: '#9a7656' });
}

export function buildHouse(ctx, spec) {
  const { rng, inst } = ctx;
  const { cx, cz, ry, W, D, floors, style, isHome } = spec;
  const b = ctx.chunks.get(cx, cz);
  const fh = spec.fh || rng.range(2.6, 2.85);
  const H = floors * fh;
  const g = fh; // ground floor height
  const houseM = trs(cx, 0, cz, ry);
  const zf = D / 2;
  b.pushTRS(cx, 0, cz, ry);
  const anchors = ctx.anchors;
  const toWorld = (x, y, z) => new THREE.Vector3(x, y, z).applyMatrix4(houseM);

  const brickTint = new THREE.Color(1, 1, 1).multiplyScalar(rng.range(0.88, 1.08));
  brickTint.g *= rng.range(0.95, 1.05);
  const plasterCol = new THREE.Color(rng.pick(PLASTER)).multiplyScalar(rng.range(0.9, 1.0));
  const newari = style === 'newari';
  const mixed = style === 'mixed';
  const frontLayer = newari || mixed ? (rng.chance(0.25) ? L.brickOld : L.brick) : L.plaster;
  const frontCol = frontLayer === L.plaster ? plasterCol : brickTint;
  const sideLayer = newari ? frontLayer : L.brick;

  // body (without front face)
  b.box(0, 0, 0, W, H, D, { layers: { side: sideLayer, front: frontLayer, top: L.concrete }, color: frontLayer === L.plaster && sideLayer === L.plaster ? plasterCol : brickTint, ao: 0.35, skip: 'fu' });

  // ----- ground floor openings -----
  const nOpen = W > 6.4 ? 2 : 1;
  const openings = [];
  const doorW = 1.05;
  const hasDoor = W > 4.6;
  const usable = W - (hasDoor ? doorW + 0.6 : 0.4);
  const ow = Math.min(2.6, (usable - 0.3 * (nOpen + 1)) / nOpen);
  let xcur = -W / 2 + 0.3;
  if (hasDoor && rng.chance(0.5)) { openings.push({ x: xcur + doorW / 2, w: doorW, h: 2.05, door: true }); xcur += doorW + 0.3; }
  for (let i = 0; i < nOpen; i++) { openings.push({ x: xcur + ow / 2, w: ow, h: 2.3, door: false }); xcur += ow + 0.3; }
  if (hasDoor && !openings.some((o) => o.door)) openings.push({ x: Math.min(W / 2 - 0.3 - doorW / 2, xcur + doorW / 2), w: doorW, h: 2.05, door: true });
  openings.sort((a, c) => a.x - c.x);

  // front facade, ground floor panels around openings
  const panel = (x0, x1, y0, y1) => { if (x1 - x0 > 0.01 && y1 - y0 > 0.01) b.quad([x0, y0, zf], [x1 - x0, 0, 0], [0, y1 - y0, 0], frontLayer, frontCol, { normal: [0, 0, 1], uo: x0 / (frontLayer === L.plaster ? 2.2 : 1), vo: -y0, colorBottom: y0 < 0.1 ? frontCol.clone().multiplyScalar(0.65) : frontCol }); };
  let px = -W / 2;
  for (const o of openings) { panel(px, o.x - o.w / 2, 0, g); panel(o.x - o.w / 2, o.x + o.w / 2, o.h, g); px = o.x + o.w / 2; }
  panel(px, W / 2, 0, g);
  panel(-W / 2, W / 2, g, H);

  // plinth strip
  b.box(0, 0, zf + 0.04, W, 0.3, 0.1, { layer: L.stoneBlock, color: '#bdb6aa', skip: 'bu' });

  for (const o of openings) {
    if (o.door) {
      recess(b, o.x, 0, o.w, o.h, 0.35, zf, '#6b4a35');
      // wooden door leaves + carved frame
      b.box(o.x - o.w / 4, 0, zf - 0.33, o.w / 2 - 0.02, o.h, 0.05, { layer: L.woodCarved, color: '#cfb8a8' });
      b.box(o.x + o.w / 4, 0, zf - 0.33, o.w / 2 - 0.02, o.h, 0.05, { layer: L.woodCarved, color: '#cfb8a8' });
      b.box(o.x - o.w / 2 - 0.08, 0, zf + 0.05, 0.16, o.h + 0.15, 0.12, { layer: L.woodCarved, color: WOOD });
      b.box(o.x + o.w / 2 + 0.08, 0, zf + 0.05, 0.16, o.h + 0.15, 0.12, { layer: L.woodCarved, color: WOOD });
      b.box(o.x, o.h, zf + 0.06, o.w + 0.7, 0.18, 0.14, { layer: L.woodCarved, color: WOOD });
      b.box(o.x, 0, zf + 0.25, o.w + 0.4, 0.15, 0.5, { layer: L.stoneBlock, color: '#b0a898' }); // door step
      const wp = toWorld(o.x, 0, zf + 0.1);
      anchors.doors.push({ x: wp.x, z: wp.z, y: 0, ry, w: o.w, h: o.h, house: spec });
    } else {
      const state = isHome ? 'closed' : rng.pick(['open', 'open', 'open', 'half', 'closed']);
      const sc = new THREE.Color(rng.pick(SHUTTER));
      const depth = 1.6;
      recess(b, o.x, 0, o.w, o.h, depth, zf, '#a89070');
      if (state !== 'closed') shopGoods(b, o.x, o.w, zf, depth, rng);
      const shH = state === 'closed' ? o.h : state === 'half' ? o.h * 0.45 : 0.0;
      if (shH > 0) b.quad([o.x - o.w / 2, o.h - shH, zf - 0.05], [o.w, 0, 0], [0, shH, 0], L.shutter, sc, { normal: [0, 0, 1], fit: [0, 1 - shH / o.h, 1, 0] });
      b.box(o.x, o.h - 0.05, zf - 0.12, o.w + 0.08, 0.22, 0.24, { layer: L.shutter, color: sc.clone().multiplyScalar(0.8) }); // shutter roll housing
      // shop sign
      if (!isHome && rng.chance(0.8)) {
        const k = rng.int(0, 3);
        const sw = Math.min(o.w + 0.2, 2.6), sh = Math.min(0.55, g - o.h - 0.08);
        b.quad([o.x - sw / 2, o.h + 0.06, zf + 0.06], [sw, 0, 0], [0, sh, 0], L.signs, '#ffffff', { normal: [0, 0, 1], fit: [0, (k + 1) / 4 - 0.01, 1, k / 4 + 0.01] });
      }
      // awning on some open shops
      if (state === 'open' && rng.chance(0.35)) {
        const ac = new THREE.Color().setHSL(rng.pick([0.0, 0.08, 0.55, 0.33, 0.95]), 0.55, 0.45);
        b.quad([o.x - o.w / 2 - 0.1, o.h + 0.02, zf + 0.9], [o.w + 0.2, 0, 0], [0, 0.4, -0.88], L.cloth, ac, {});
        b.quad([o.x + o.w / 2 + 0.1, o.h + 0.02, zf + 0.9], [-(o.w + 0.2), 0, 0], [0, 0.4, -0.88], L.cloth, ac.clone().multiplyScalar(0.6), {});
      }
      const wp = toWorld(o.x, 0, zf + 0.1);
      anchors.shops.push({ x: wp.x, z: wp.z, ry, w: o.w, open: state === 'open', house: spec });
      if (state === 'open' && !isHome) {
        const glow = toWorld(o.x, o.h * 0.5, zf - depth + 0.05);
        inst.add('glass', trs(glow.x, glow.y, glow.z, ry, o.w * 0.9, o.h * 0.8, 1), new THREE.Color(1.0, 0.82, 0.55).multiplyScalar(0.5 + rng() * 0.4));
      }
    }
  }

  // ----- floor bands and windows -----
  const sills = [];
  for (let f = 1; f < floors; f++) {
    const y = f * fh;
    if (newari || (mixed && f < floors - 1)) {
      b.box(0, y - 0.14, zf + 0.06, W + 0.02, 0.28, 0.14, { layer: L.woodCarved, color: WOOD, skip: 'bu' });
      b.box(0, y + 0.14, zf + 0.04, W, 0.1, 0.08, { layer: L.brickOld, color: '#c8a090', skip: 'b' });
      // beam ends (dhalin)
      for (let k = 0; k < Math.floor(W / 0.8); k++) b.box(-W / 2 + 0.4 + k * 0.8, y - 0.26, zf + 0.12, 0.1, 0.1, 0.12, { layer: L.woodPlank, color: '#7a5a48', skip: 'b' });
    } else {
      b.box(0, y - 0.1, zf + 0.06, W + 0.12, 0.2, 0.12, { layer: L.concrete, color: '#d8d4cc', skip: 'b' });
    }
    // windows on this floor
    const top = f === floors - 1;
    const wy = y + fh * 0.5 + 0.05;
    if (newari && f === Math.max(1, floors - 2) && W >= 5.4 && !top) {
      inst.add('winWide', houseM.clone().multiply(trs(0, wy, zf, 0)), null);
      inst.add('glass', houseM.clone().multiply(trs(0, wy, zf + 0.4, 0, 2.6, 1.15, 1)), litColor(rng, ctx));
      sills.push({ x: 0, y: wy - 0.88, z: zf + 0.5, w: 2.6 });
      for (const sx of [-1, 1]) if (W >= 7.8) { addWin(-0 + sx * (W / 2 - 1.0), wy, 'winNewari'); }
    } else {
      const ww = newari || (mixed && f < floors - 1) ? 1.9 : 2.2;
      const n = Math.max(1, Math.floor((W - 0.6) / ww));
      for (let i = 0; i < n; i++) {
        const x = -W / 2 + (W / n) * (i + 0.5);
        const type = newari || (mixed && f < floors - 1) ? 'winNewari' : 'winModern';
        if (!newari && !mixed && rng.chance(0.1)) continue;
        addWin(x, wy, type);
      }
    }
    // concrete balcony on painted houses
    if (!newari && !mixed && rng.chance(0.3) && W > 5) {
      const bw = W * rng.range(0.45, 0.7), bx = rng.range(-(W - bw) / 2, (W - bw) / 2);
      b.box(bx, y - 0.05, zf + 0.5, bw, 0.15, 1.0, { layer: L.concrete, color: '#d6d2ca', skip: 'b' });
      for (let k = 0; k <= Math.floor(bw / 0.15); k++) b.box(bx - bw / 2 + k * 0.15, y + 0.1, zf + 0.97, 0.025, 0.85, 0.025, { layer: L.shutter, color: '#55585c' });
      b.box(bx, y + 0.92, zf + 0.97, bw, 0.05, 0.06, { layer: L.shutter, color: '#55585c' });
      // laundry over the railing
      laundry(b, bx - bw / 2 + 0.2, bx + bw / 2 - 0.2, y + 0.95, zf + 1.0, rng);
    }
  }
  function addWin(x, wy, type) {
    inst.add(type, houseM.clone().multiply(trs(x, wy, zf, 0)), type === 'winModern' ? new THREE.Color(rng.pick(['#ffffff', '#ffffff', '#cfe3ef', '#e9d8b0', '#d9e8d0'])) : null);
    const gw = type === 'winModern' ? 1.2 : 1.0, gh = 1.3;
    inst.add('glass', houseM.clone().multiply(trs(x, wy, zf + 0.025, 0, gw, gh, 1)), litColor(rng, ctx));
    sills.push({ x, y: wy - (type === 'winModern' ? 0.65 : 0.83), z: zf + (type === 'winModern' ? 0.16 : 0.2), w: gw });
  }
  for (const s of sills) { const p = toWorld(s.x, s.y, s.z); anchors.sills.push({ x: p.x, y: p.y, z: p.z, ry, w: s.w }); }

  // corner columns for concrete houses
  if (!newari) for (const sx of [-1, 1]) b.box(sx * (W / 2 - 0.15), 0, zf - 0.1, 0.32, mixed ? H : H, 0.32, { layer: L.concrete, color: '#cfcac0', skip: 'bu', ao: 0.3 });

  // ----- roof -----
  let roofTop = H;
  const pitched = newari ? rng.chance(0.75) : mixed ? rng.chance(0.2) : false;
  if (pitched) {
    const rl = rng.chance(0.55) ? L.tin : L.tiles;
    const rc = rl === L.tin ? new THREE.Color(rng.pick(['#ffffff', '#d9e0e6', '#e8c9b8', '#b9d2c0'])) : new THREE.Color(1, 1, 1);
    const rh = rng.range(1.2, 1.8);
    b.gableRoof(0, H, 0, W, D, rh, 0.9, rl, rc, frontLayer, frontCol);
    // struts under the front eave
    for (let k = 0; k < Math.max(2, Math.floor(W / 1.6)); k++) {
      const x = -W / 2 + 0.5 + k * ((W - 1) / Math.max(1, Math.floor(W / 1.6) - 1));
      b.push(new THREE.Matrix4().makeTranslation(x, H - 0.7, zf + 0.35).multiply(new THREE.Matrix4().makeRotationX(0.75)));
      b.box(0, 0, 0, 0.1, 0.95, 0.1, { layer: L.woodCarved, color: WOOD });
      b.pop();
    }
    roofTop = H + rh;
    anchors.roofLines.push({ a: toWorld(-W / 2 - 0.9, H - 0.6, zf + 0.9), b: toWorld(W / 2 + 0.9, H - 0.6, zf + 0.9), facadeTop: H - 0.4, house: spec });
  } else {
    // flat roof: parapet, tank, dish, rebar, stair cabin
    const pt = 0.15, ph = isHome ? 1.05 : 0.9;
    b.box(0, H, zf - pt / 2, W, ph, pt, { layer: frontLayer === L.plaster ? L.plaster : L.brick, color: frontCol, skip: 'u' });
    b.box(0, H, -zf + pt / 2, W, ph, pt, { layer: sideLayer, color: brickTint, skip: 'u' });
    b.box(-W / 2 + pt / 2, H, 0, pt, ph, D - 2 * pt, { layer: sideLayer, color: brickTint, skip: 'u' });
    b.box(W / 2 - pt / 2, H, 0, pt, ph, D - 2 * pt, { layer: sideLayer, color: brickTint, skip: 'u' });
    b.box(0, H + ph, zf - pt / 2, W + 0.05, 0.06, pt + 0.06, { layer: L.concrete, color: '#cfcac2', skip: 'u' });
    if (!isHome) {
      const tx = rng.range(-W / 2 + 0.9, W / 2 - 0.9), tz = rng.range(-zf + 1, zf - 1.4);
      const tp = toWorld(tx, H, tz);
      inst.add('tank', trs(tp.x, H, tp.z, rng.range(0, 6)), null);
      if (rng.chance(0.5)) { const dp = toWorld(rng.range(-W / 2 + 0.6, W / 2 - 0.6), H + 0.95, zf - 0.6); inst.add('dish', trs(dp.x, dp.y, dp.z, ry + rng.range(-0.6, 0.6)), null); }
      if (rng.chance(0.55)) for (const sx of [-1, 1]) for (const sz of [-1, 1]) for (let r = 0; r < 4; r++) b.box(sx * (W / 2 - 0.2) + (r % 2) * 0.08, H, sz * (zf - 0.2) + (r > 1 ? 0.08 : 0), 0.02, rng.range(0.6, 1.2), 0.02, { layer: L.shutter, color: '#5a3a2a' });
      if (rng.chance(0.45)) {
        const cw = Math.min(2.6, W - 1.2);
        b.box(-W / 2 + 0.3 + cw / 2, H, -zf + 1.6, cw, 2.3, 2.6, { layer: L.brick, color: brickTint, ao: 0.2 });
        b.box(-W / 2 + 0.3 + cw / 2, H + 2.3, -zf + 1.6, cw + 0.4, 0.08, 3.0, { layer: L.tin, color: '#d8dee0' });
        roofTop = H + 2.4;
      }
      if (rng.chance(0.35)) laundryLine(b, -W / 2 + 0.6, W / 2 - 0.6, H + 1.7, rng.range(-zf + 0.8, zf - 1.2), rng);
      for (let k = 0; k < rng.int(0, 3); k++) { const pp = toWorld(rng.range(-W / 2 + 0.4, W / 2 - 0.4), H, zf - 0.4); inst.add('pot', trs(pp.x, H, pp.z, rng() * 6), null); }
    }
    anchors.roofLines.push({ a: toWorld(-W / 2, H + ph, zf), b: toWorld(W / 2, H + ph, zf), facadeTop: H + ph, house: spec });
    anchors.roofs.push({ house: spec, y: H, cx, cz });
  }
  b.pop();

  // collision (house AABB in world)
  const c = Math.abs(Math.cos(ry)) > 0.5;
  const hw = c ? W / 2 : D / 2, hd = c ? D / 2 : W / 2;
  const box = ctx.collision.add(cx - hw, cz - hd, cx + hw, cz + hd, roofTop, -2, 'house');
  if (isHome) box.y1 = H; // home rooftop is walkable
  spec.H = H; spec.roofTop = roofTop; spec.fh = fh; spec.box = box; spec.facadeCol = frontCol;
  ctx.houses.push(spec);
  return spec;
}

function litColor(rng, ctx) {
  // most windows glow warm at night, some stay dark
  if (rng.chance(0.28)) return new THREE.Color(0, 0, 0);
  const warm = rng.chance(0.8);
  return warm ? new THREE.Color(1.0, rng.range(0.62, 0.78), rng.range(0.32, 0.45)).multiplyScalar(rng.range(0.6, 1.0)) : new THREE.Color(0.75, 0.85, 1.0).multiplyScalar(rng.range(0.5, 0.8));
}

const CLOTH = ['#c0392b', '#2e86c1', '#f4d03f', '#27ae60', '#8e44ad', '#ecf0f1', '#e67e22', '#d35400', '#16a085', '#f5b7b1'];
function laundry(b, x0, x1, y, z, rng) {
  for (let x = x0; x < x1 - 0.3; x += rng.range(0.45, 0.8)) {
    if (rng.chance(0.3)) continue;
    const w = rng.range(0.28, 0.45), h = rng.range(0.3, 0.6);
    const col = new THREE.Color(rng.pick(CLOTH));
    b.quad([x, y - h, z + 0.02], [w, 0, 0], [0, h, 0], L.cloth, col, { normal: [0, 0, 1] });
    b.quad([x + w, y - h, z + 0.01], [-w, 0, 0], [0, h, 0], L.cloth, col.clone().multiplyScalar(0.8), { normal: [0, 0, -1] });
  }
}
function laundryLine(b, x0, x1, y, z, rng) {
  b.box((x0 + x1) / 2, y, z, x1 - x0, 0.015, 0.015, { layer: L.shutter, color: '#333' });
  for (const x of [x0, x1]) b.box(x, y - 1.7, z, 0.04, 1.7, 0.04, { layer: L.shutter, color: '#555' });
  laundry(b, x0 + 0.1, x1 - 0.1, y, z, rng);
}

// ---------- city generation ----------
export function defineHouseInstances(inst, worldMat, glassMat) {
  inst.define('winNewari', geoNewariWindow(), worldMat, { castShadow: false });
  inst.define('winWide', geoWideWindow(), worldMat, { castShadow: false });
  inst.define('winModern', geoModernWindow(), worldMat, { castShadow: false });
  inst.define('glass', new THREE.PlaneGeometry(1, 1), glassMat, { castShadow: false });
  inst.define('tank', geoTank(), worldMat);
  inst.define('dish', geoDish(), worldMat);
  inst.define('pot', geoPot(), worldMat);
}

export function generateHouses(ctx) {
  const { rng } = ctx;
  const grid = new Grid();
  ctx.grid = grid;
  // The family home is fixed.
  const hl = POI.home.lot;
  grid.occupy(hl[0], hl[1], hl[2], hl[3]);
  ctx.home = buildHouse(ctx, { cx: (hl[0] + hl[2]) / 2, cz: (hl[1] + hl[3]) / 2, ry: 0, W: hl[2] - hl[0], D: hl[3] - hl[1], floors: 4, fh: 2.75, style: 'mixed', isHome: true, front: 's' });

  const lots = [];
  for (const r of WALKABLE) {
    const [x0, z0, x1, z1] = r;
    // each edge: [start, end, fixed coordinate, outward direction]
    const edges = [
      { axis: 'x', a: x0, b: x1, at: z0, dir: -1, ry: 0 },   // north edge, houses north of it face south (+z)
      { axis: 'x', a: x0, b: x1, at: z1, dir: 1, ry: Math.PI }, // south edge, houses face north
      { axis: 'z', a: z0, b: z1, at: x0, dir: -1, ry: Math.PI / 2 }, // west edge, houses face east
      { axis: 'z', a: z0, b: z1, at: x1, dir: 1, ry: -Math.PI / 2 }, // east edge, houses face west
    ];
    for (const e of edges) lots.push(e);
  }
  for (const e of lots) {
    let s = e.a;
    while (s < e.b - 3.5) {
      const W = rng.range(4.6, 8.4);
      const D = rng.range(7.5, 10.5);
      const w = Math.min(W, e.b - s);
      if (w < 4) break;
      let placed = false;
      for (const depth of [D, 7, 5.2]) {
        let rx0, rz0, rx1, rz1;
        if (e.axis === 'x') { rx0 = s; rx1 = s + w; rz0 = e.dir < 0 ? e.at - depth : e.at; rz1 = e.dir < 0 ? e.at : e.at + depth; }
        else { rz0 = s; rz1 = s + w; rx0 = e.dir < 0 ? e.at - depth : e.at; rx1 = e.dir < 0 ? e.at : e.at + depth; }
        if (grid.free(rx0 + 0.01, rz0 + 0.01, rx1 - 0.01, rz1 - 0.01)) {
          grid.occupy(rx0, rz0, rx1, rz1);
          const style = rng.chance(0.38) ? 'newari' : rng.chance(0.22) ? 'mixed' : 'plaster';
          const floors = rng.int(3, 5) + (rng.chance(0.12) ? 1 : 0);
          buildHouse(ctx, { cx: (rx0 + rx1) / 2, cz: (rz0 + rz1) / 2, ry: e.ry, W: w, D: depth, floors: Math.min(floors, 6), style, front: e });
          placed = true; break;
        }
      }
      s += placed ? w : 1;
    }
  }
  fillGaps(ctx, grid);
}

// Fill leftover non-street cells with simple back buildings so there are no holes.
function fillGaps(ctx, grid) {
  const { rng } = ctx;
  const W = grid.w, H = grid.h, used = new Uint8Array(W * H);
  for (let k = 0; k < W * H; k++) used[k] = grid.walk[k] || grid.occ[k];
  for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) {
    if (used[j * W + i]) continue;
    // greedy rectangle
    let w = 1; while (i + w < W && !used[j * W + i + w] && w < 9) w++;
    let h = 1; outer: while (j + h < H && h < 9) { for (let q = 0; q < w; q++) if (used[(j + h) * W + i + q]) break outer; h++; }
    for (let jj = j; jj < j + h; jj++) for (let ii = i; ii < i + w; ii++) used[jj * W + ii] = 1;
    const x0 = grid.x0 + i, z0 = grid.z0 + j, x1 = x0 + w, z1 = z0 + h;
    const cx = (x0 + x1) / 2, cz = (z0 + z1) / 2;
    const ht = rng.range(7.5, 12.5);
    const b = ctx.chunks.get(cx, cz);
    const plaster = rng.chance(0.4);
    const col = plaster ? new THREE.Color(rng.pick(PLASTER)).multiplyScalar(0.92) : new THREE.Color(1, 1, 1).multiplyScalar(rng.range(0.85, 1.02));
    b.box(cx, 0, cz, w, ht, h, { layers: { side: plaster ? L.plaster : L.brick, top: L.concrete }, color: col, ao: 0.3, skip: 'u' });
    b.box(cx, ht, cz, w, 0.7, h, { layers: { side: plaster ? L.plaster : L.brick, top: L.concrete }, color: col.clone().multiplyScalar(0.95), skip: 'u' });
    if (rng.chance(0.45) && w > 2 && h > 2) ctx.inst.add('tank', trs(cx + rng.range(-w / 3, w / 3), ht + 0.7, cz + rng.range(-h / 3, h / 3), 0), null);
    if (rng.chance(0.3) && w > 3 && h > 3) { b.box(cx + rng.range(-w / 4, w / 4), ht + 0.7, cz + rng.range(-h / 4, h / 4), Math.min(2.6, w - 1), 2.2, Math.min(2.6, h - 1), { layer: L.brick, color: '#ffffff', ao: 0.2, skip: 'u' }); }
    else if (rng.chance(0.25) && w > 3 && h > 3) b.box(cx, ht + 0.7, cz, w - 0.6, 0.06, h - 0.6, { layer: L.tin, color: rng.pick(['#ffffff', '#d0d8dc', '#c9b8a8']), skip: 'u' });
    ctx.collision.add(x0, z0, x1, z1, ht + 0.7, -2, 'filler');
    // windows on faces that look onto a street
    const faces = [
      { cx, cz: z1, ry: 0, len: w, out: [cx, z1 + 1.2] }, { cx, cz: z0, ry: Math.PI, len: w, out: [cx, z0 - 1.2] },
      { cx: x1, cz, ry: Math.PI / 2, len: h, out: [x1 + 1.2, cz] }, { cx: x0, cz, ry: -Math.PI / 2, len: h, out: [x0 - 1.2, cz] },
    ];
    for (const f of faces) {
      if (!grid.isWalk(f.out[0], f.out[1]) || f.len < 2.5) continue;
      const n = Math.floor(f.len / 2.3), floors = Math.floor(ht / 2.8);
      for (let fl = 1; fl < floors; fl++) for (let i = 0; i < n; i++) {
        if (rng.chance(0.15)) continue;
        const off = -f.len / 2 + (f.len / n) * (i + 0.5);
        const m = trs(f.cx, 0, f.cz, f.ry).multiply(trs(off, fl * 2.8 + 1.45, 0, 0));
        ctx.inst.add('winModern', m, new THREE.Color(rng.pick(['#ffffff', '#e8e0d0', '#cfe3ef'])));
        ctx.inst.add('glass', m.clone().multiply(trs(0, 0, 0.025, 0, 1.2, 1.3, 1)), litColor(rng, ctx));
      }
    }
  }
}

// Low-detail houses filling the valley beyond the playable city (cheap instanced boxes).
export function buildSprawl(scene, worldMat, rng, CITY) {
  const b = new MeshBuilder(); b.uvJitter = false;
  b.box(0, 0, 0, 1, 1, 1, { layers: { side: L.plaster, top: L.concrete }, color: '#ffffff', ao: 0.35, skip: 'u' });
  const geo = b.build();
  const pts = [];
  // dense valley city on a loose grid, thinning out toward the hills
  for (let gx = -330; gx <= 330; gx += 9) for (let gz = -340; gz <= 300; gz += 9) {
    const x = gx + rng.range(-1.5, 1.5), z = gz + rng.range(-1.5, 1.5);
    if (x > CITY.x0 - 6 && x < CITY.x1 + 6 && z > CITY.z0 - 6 && z < CITY.z1 + 6) continue;
    const r = Math.hypot(x, z + 20);
    if (r > 330 || rng() < (r - 140) / 260) continue;
    if (Math.abs(x) < 6 && z > CITY.z1) continue; // a road out to the south
    pts.push([x, z, r]);
  }
  const im = new THREE.InstancedMesh(geo, worldMat, pts.length);
  pts.forEach(([x, z, r], i) => {
    const w = rng.range(6, 8.6), d = rng.range(6, 8.6), h = rng.range(6, 14) * (1 - Math.min(0.55, r / 600));
    im.setMatrixAt(i, trs(x, 0, z, rng.range(-0.04, 0.04), w, h, d));
    const c = rng.chance(0.55) ? new THREE.Color(rng.pick(PLASTER)) : new THREE.Color(0.8, 0.48, 0.38);
    im.setColorAt(i, c.multiplyScalar(rng.range(0.82, 1.0)));
  });
  im.castShadow = false; im.receiveShadow = false; im.name = 'sprawl';
  scene.add(im);
  return im;
}
