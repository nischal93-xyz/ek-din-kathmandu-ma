// Dashain + Tihar decorations: marigold garlands, diyos, string lights, rangoli, kites, the ping swing,
// glowing light pools and the twinkling valley at night.
import * as THREE from 'three';
import { MeshBuilder } from './meshBuilder.js';
import { L, makeGlowTexture } from './textures.js';
import { trs } from './batching.js';
import { sagPoints } from './flags.js';
import { makeRng } from '../core/rng.js';
import { POI, WALKABLE } from './layout.js';

// Unlit glowing material: colour from instanceColor, brightness = base + night * k, optional twinkle.
export function glowMaterial(uniforms, { day = 0.2, night = 3.5, twinkle = 0, flicker = 0, nightOnly = false } = {}) {
  const m = new THREE.MeshBasicMaterial({ color: 0xffffff });
  m.onBeforeCompile = (s) => {
    s.uniforms.uNight = uniforms.uNight; s.uniforms.uTime = uniforms.uTime; s.uniforms.uPower = uniforms.uPower;
    s.vertexShader = s.vertexShader
      .replace('#include <common>', '#include <common>\nuniform float uNight; uniform float uTime; uniform float uPower; varying float vGlow;')
      .replace('#include <begin_vertex>', `#include <begin_vertex>
  float id = float( gl_InstanceID );
  float tw = 1.0;
  ${twinkle ? `tw = 0.55 + 0.45 * step( 0.0, sin( uTime * 2.6 - id * 0.9 ) ) + 0.25 * sin( uTime * 7.0 + id );` : ''}
  ${flicker ? `float fl = 0.85 + 0.15 * sin( uTime * 13.0 + id * 3.7 ) * sin( uTime * 7.3 + id );
  transformed.y *= fl; tw *= fl;` : ''}
  float on = ${nightOnly ? 'smoothstep( 0.25, 0.7, uNight )' : '1.0'};
  ${nightOnly ? 'transformed *= on;' : ''}
  vGlow = ( ${day.toFixed(3)} + uNight * ${night.toFixed(3)} * uPower ) * tw;`);
    s.fragmentShader = s.fragmentShader
      .replace('#include <common>', '#include <common>\nvarying float vGlow;')
      .replace('#include <color_fragment>', '#include <color_fragment>\n diffuseColor.rgb *= vGlow;');
  };
  m.customProgramCacheKey = () => `glow-${day}-${night}-${twinkle}-${flicker}-${nightOnly}`;
  return m;
}

// Soft additive light pools on the ground / walls (fake light from diyos and string lights).
function poolMaterial(uniforms) {
  const m = new THREE.MeshBasicMaterial({ map: makeGlowTexture('rgba(255,190,110,1)', 'rgba(255,120,30,0)'), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, color: 0xffffff, fog: true });
  m.onBeforeCompile = (s) => {
    s.uniforms.uNight = uniforms.uNight; s.uniforms.uPower = uniforms.uPower;
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform float uNight; uniform float uPower;')
      .replace('#include <map_fragment>', '#include <map_fragment>\n diffuseColor.rgb *= smoothstep( 0.3, 0.9, uNight ) * uPower * 0.55;');
  };
  m.customProgramCacheKey = () => 'pool';
  return m;
}

function geoMarigold() { return new THREE.OctahedronGeometry(0.068, 0); } // 8 triangles: there are ~14k of these
function geoLeaf() { const g = new THREE.PlaneGeometry(0.06, 0.14); g.translate(0, -0.07, 0); return g; }
function geoDiyo() {
  const b = new MeshBuilder();
  b.lathe(0, 0, 0, [[0.055, 0.0], [0.075, 0.04], [0.048, 0.034], [0, 0.034]], 6, L.brickPave, '#c2703f');
  return b.build();
}
function geoFlame() { const g = new THREE.ConeGeometry(0.018, 0.07, 5, 1, true); g.translate(0, 0.07, 0); return g; }
function geoBulb() { return new THREE.TetrahedronGeometry(0.06, 0); } // tiny and glowing: 4 triangles is plenty
function geoKite() {
  const g = new THREE.BufferGeometry();
  // diamond changa with a little tail tab
  const v = [0, 0.55, 0, -0.38, 0.05, 0, 0, -0.45, 0, 0.38, 0.05, 0, 0, -0.45, 0, -0.08, -0.62, 0, 0.08, -0.62, 0];
  g.setAttribute('position', new THREE.Float32BufferAttribute(v, 3));
  g.setIndex([0, 1, 2, 0, 2, 3, 4, 5, 6]);
  g.computeVertexNormals();
  return g;
}

export class Festival {
  constructor(game) {
    this.game = game;
    const { scene, uniforms } = game;
    const rng = makeRng(108);
    this.rng = rng;
    const q = game.quality;
    const A = game.anchors;
    const mats = {
      flower: new THREE.MeshStandardMaterial({ roughness: 0.7, emissive: 0x3a1400, emissiveIntensity: 0.5 }),
      leaf: new THREE.MeshStandardMaterial({ roughness: 0.8, side: THREE.DoubleSide }),
      diyo: game.mat.world,
      flame: glowMaterial(uniforms, { day: 1.2, night: 4.5, flicker: 1, nightOnly: true }),
      bulb: glowMaterial(uniforms, { day: 0.25, night: 6.0, twinkle: 1 }),
      kite: new THREE.MeshStandardMaterial({ roughness: 0.8, side: THREE.DoubleSide }),
      pool: poolMaterial(uniforms),
    };
    this.mats = mats;
    const flowers = [], leaves = [], diyos = [], flames = [], bulbs = [], pools = [];
    const fpg = q.flowersPerGarland;
    const flowerCol = () => new THREE.Color(rng.pick(['#ff8c00', '#ffa500', '#ff7a00', '#ffc21a', '#ff9500', '#e8590c']));
    // ---- marigold garlands over doors and shop fronts (toran) ----
    const garland = (a, b, sag, n) => {
      const pts = sagPoints(a, b, sag, a.distanceTo(b) / n);
      pts.forEach((p, i) => { flowers.push([p, flowerCol()]); if (i % 3 === 1) leaves.push([p.clone().add(new THREE.Vector3(0, -0.05, 0)), rng.range(0, 6)]); });
      // hanging strands at both ends
      for (const e of [a, b]) for (let k = 1; k < 6; k++) flowers.push([new THREE.Vector3(e.x, e.y - k * 0.11, e.z), flowerCol()]);
    };
    for (const d of A.doors) {
      const ox = Math.cos(d.ry) * (d.w / 2 + 0.05), oz = -Math.sin(d.ry) * (d.w / 2 + 0.05);
      const fx = Math.sin(d.ry) * 0.12, fz = Math.cos(d.ry) * 0.12;
      const y = d.h + 0.08;
      garland(new THREE.Vector3(d.x - ox + fx, y, d.z - oz + fz), new THREE.Vector3(d.x + ox + fx, y, d.z + oz + fz), 0.22, fpg);
    }
    for (const s of A.shops) {
      if (!rng.chance(0.65)) continue;
      const ox = Math.cos(s.ry) * (s.w / 2), oz = -Math.sin(s.ry) * (s.w / 2);
      const fx = Math.sin(s.ry) * 0.18, fz = Math.cos(s.ry) * 0.18;
      garland(new THREE.Vector3(s.x - ox + fx, 2.32, s.z - oz + fz), new THREE.Vector3(s.x + ox + fx, 2.32, s.z + oz + fz), 0.3, Math.round(fpg * 1.4));
    }
    // ---- diyos on window sills, door steps and the temple / stupa steps ----
    const addDiyo = (x, y, z) => { diyos.push(trs(x, y, z, rng() * 6)); flames.push(trs(x, y + 0.02, z, 0)); };
    for (const s of A.sills) {
      if (!rng.chance(0.55) || s.y > 9) continue;
      const n = Math.max(2, Math.round(s.w / 0.26));
      for (let i = 0; i < n; i++) {
        const t = (i + 0.5) / n - 0.5;
        addDiyo(s.x + Math.cos(s.ry) * t * s.w, s.y + 0.01, s.z - Math.sin(s.ry) * t * s.w);
      }
    }
    for (const d of A.doors) {
      if (d.house.isHome) continue;
      for (let i = 0; i < 4; i++) {
        const t = (i + 0.5) / 4 - 0.5;
        const fx = Math.sin(d.ry) * 0.35, fz = Math.cos(d.ry) * 0.35;
        addDiyo(d.x + Math.cos(d.ry) * t * 1.2 + fx, 0.15, d.z - Math.sin(d.ry) * t * 1.2 + fz);
      }
      if (rng.chance(0.7)) pools.push([d.x + Math.sin(d.ry) * 0.9, 0.03, d.z + Math.cos(d.ry) * 0.9, 2.4, 0]);
    }
    // temple plinth edges
    const T = POI.temple;
    for (let st = 0; st < 7; st++) {
      const half = 7.5 - st * 0.6 - 0.15;
      for (let k = 0; k < 4; k++) for (let i = -6; i <= 6; i += 2) {
        if (st % 2) continue;
        const u = (i / 6) * (half - 0.3);
        const a = k * Math.PI / 2;
        addDiyo(T.x + Math.cos(a) * u - Math.sin(a) * half, (st + 1) * 0.55 + 0.005, T.z + Math.sin(a) * u + Math.cos(a) * half);
      }
    }
    pools.push([T.x, 0.04, T.z + 8.5, 6, 0], [T.x, 0.04, T.z - 8.5, 6, 0], [T.x + 8.5, 0.04, T.z, 6, 0], [T.x - 8.5, 0.04, T.z, 6, 0]);
    // stupa terraces
    const S = POI.stupa;
    for (let k = 0; k < 64; k++) { const a = (k / 64) * Math.PI * 2; const r = 7.85; addDiyo(S.x + Math.cos(a) * r * (Math.abs(Math.cos(a)) > 0.7 ? 1 / Math.abs(Math.cos(a)) * 0.98 : 1), 0.505, S.z + Math.sin(a) * r); }
    // dabali platform edges and warm pools across the square
    const D = POI.dabali;
    for (let lv = 0; lv < 2; lv++) {
      const ww = 8 - lv * 1.6, dd = 5 - lv * 1.6, y = (lv + 1) * 0.45 + 0.065;
      for (let i = 0; i <= 10; i++) {
        const u = (i / 10 - 0.5) * (ww - 0.3);
        addDiyo(D.x + u, y, D.z - dd / 2 + 0.15); addDiyo(D.x + u, y, D.z + dd / 2 - 0.15);
      }
    }
    pools.push([D.x, 0.04, D.z, 9, 0]);
    for (let gx = -18; gx <= 18; gx += 9) for (let gz = -13; gz <= 13; gz += 8.5) {
      if (Math.hypot(gx - T.x, gz - T.z) < 9) continue;
      pools.push([gx + rng.range(-1, 1), 0.035, gz + rng.range(-1, 1), rng.range(8.5, 10.5), 0]);
    }
    // ---- string lights cascading down house fronts + across streets ----
    const bulbCols = ['#ff3b3b', '#3bff6a', '#3b8bff', '#ffd23b', '#ff7ad9', '#fff2c0'];
    for (const r of A.roofLines) {
      const h = r.house;
      if (!rng.chance(h.isHome ? 1 : 0.55)) continue;
      const warm = rng.chance(0.35);
      const strands = Math.max(3, Math.round(h.W / 1.1));
      const drop = Math.min(r.facadeTop - 2.4, 8);
      for (let k = 0; k <= strands; k++) {
        const t = k / strands;
        const p = new THREE.Vector3().lerpVectors(r.a, r.b, t);
        const out = new THREE.Vector3(Math.sin(h.ry) * 0.12, 0, Math.cos(h.ry) * 0.12);
        const len = drop * (0.6 + 0.4 * Math.abs(Math.sin(k * 1.7)));
        for (let y = 0; y < len; y += 0.32) bulbs.push([p.x + out.x, r.facadeTop - y, p.z + out.z, warm ? '#ffd9a0' : bulbCols[(k + Math.floor(y / 0.32)) % bulbCols.length]]);
      }
      // along the roof edge
      const n = Math.round(r.a.distanceTo(r.b) / 0.3);
      for (let i = 0; i <= n; i++) { const p = new THREE.Vector3().lerpVectors(r.a, r.b, i / n); bulbs.push([p.x + Math.sin(h.ry) * 0.12, r.facadeTop + 0.05, p.z + Math.cos(h.ry) * 0.12, warm ? '#ffd9a0' : bulbCols[i % 6]]); }
      pools.push([(r.a.x + r.b.x) / 2 + Math.sin(h.ry) * 1.5, 0.035, (r.a.z + r.b.z) / 2 + Math.cos(h.ry) * 1.5, Math.min(7, h.W * 1.2), 0]);
    }
    // ---- strings of lights from the pagoda to the houses around the square ----
    const cords = [];
    const bulbLine = (a, b, sag, warm) => {
      cords.push([a, b, sag]);
      sagPoints(a, b, sag, 0.38).forEach((p, i) => bulbs.push([p.x, p.y - 0.06, p.z, warm ? '#ffd9a0' : bulbCols[i % 6]]));
    };
    const flowerLine = (a, b, sag) => {
      cords.push([a, b, sag]);
      sagPoints(a, b, sag, 0.13).forEach((p) => flowers.push([p, flowerCol()]));
    };
    const top = new THREE.Vector3(T.x, (g => g.temple.height - 2.5)(game), T.z);
    const around = game.houses.filter((h) => Math.abs(h.cx - T.x) < 40 && Math.abs(h.cz - T.z) < 32 && h.H > 7).sort((a, b) => Math.atan2(a.cz - T.z, a.cx - T.x) - Math.atan2(b.cz - T.z, b.cx - T.x));
    for (let i = 0; i < around.length; i += Math.max(1, Math.floor(around.length / 12))) {
      const h = around[i];
      const end = new THREE.Vector3(h.cx + Math.sin(h.ry) * (h.D / 2), h.H - 0.3, h.cz + Math.cos(h.ry) * (h.D / 2));
      bulbLine(top, end, 2.2, i % 3 === 0);
    }
    // criss-cross strings over the open part of the square
    [[0, -17.5, 6, 17.5], [6, -17.5, 20, 17.5], [20, -17.5, 4, 17.5], [-2, -17.5, 23.5, 2], [-3, 17.5, 23.5, -4]].forEach(([ax, az, bx, bz], i) => {
      bulbLine(new THREE.Vector3(ax, 7.4, az), new THREE.Vector3(bx, 7.1, bz), 1.6, i % 2 === 1);
    });
    // ---- across the streets: alternating light strings and marigold strings ----
    let alt = 0;
    for (const r of WALKABLE) {
      const [x0, z0, x1, z1, name] = r;
      if (name.endsWith('Road') || name === 'square' || name === 'stupaPlaza' || name === 'asan') continue;
      const alongX = x1 - x0 > z1 - z0;
      const len = alongX ? x1 - x0 : z1 - z0;
      for (let d = 5; d < len - 3; d += 9) {
        const y = rng.range(5.5, 7.5);
        const a = alongX ? new THREE.Vector3(x0 + d, y, z0) : new THREE.Vector3(x0, y, z0 + d);
        const b2 = alongX ? new THREE.Vector3(x0 + d + rng.range(-2, 2), y + rng.range(-0.6, 0.6), z1) : new THREE.Vector3(x1, y + rng.range(-0.6, 0.6), z0 + d + rng.range(-2, 2));
        if (alt++ % 2) bulbLine(a, b2, 0.7, rng.chance(0.3)); else flowerLine(a, b2, 0.8);
      }
    }
    // asan: a canopy of lines from the little temple
    const AS = POI.asan;
    for (let k = 0; k < 10; k++) {
      const a = (k / 10) * Math.PI * 2;
      const end = new THREE.Vector3(AS.x + Math.cos(a) * 13, 7.5, AS.z + Math.sin(a) * 11);
      if (k % 2) bulbLine(new THREE.Vector3(AS.x, 8.2, AS.z), end, 1.2, false); else flowerLine(new THREE.Vector3(AS.x, 8.2, AS.z), end, 1.2);
    }
    const cg = new THREE.BufferGeometry(), cp = [];
    for (const [a, b2, sag] of cords) for (let i = 0; i < 12; i++) for (const t of [i / 12, (i + 1) / 12]) cp.push(a.x + (b2.x - a.x) * t, a.y + (b2.y - a.y) * t - sag * 4 * t * (1 - t), a.z + (b2.z - a.z) * t);
    cg.setAttribute('position', new THREE.Float32BufferAttribute(cp, 3));
    scene.add(new THREE.LineSegments(cg, new THREE.LineBasicMaterial({ color: 0x241c14 })));
    // ---- build instanced meshes ----
    const mk = (geo, mat, list, setter, shadow = false) => {
      const im = new THREE.InstancedMesh(geo, mat, Math.max(1, list.length));
      list.forEach((it, i) => setter(im, it, i));
      im.count = list.length;
      im.instanceMatrix.needsUpdate = true; if (im.instanceColor) im.instanceColor.needsUpdate = true;
      im.castShadow = shadow; im.receiveShadow = false; im.computeBoundingSphere();
      scene.add(im); return im;
    };
    const m4 = new THREE.Matrix4();
    this.flowers = mk(geoMarigold(), mats.flower, flowers, (im, [p, c], i) => { im.setMatrixAt(i, m4.makeTranslation(p.x, p.y, p.z)); im.setColorAt(i, c); });
    this.leaves = mk(geoLeaf(), mats.leaf, leaves, (im, [p, r], i) => { im.setMatrixAt(i, trs(p.x, p.y, p.z, r)); im.setColorAt(i, new THREE.Color('#3d8a2a')); });
    this.diyos = mk(geoDiyo(), mats.diyo, diyos, (im, m, i) => im.setMatrixAt(i, m));
    this.flames = mk(geoFlame(), mats.flame, flames, (im, m, i) => { im.setMatrixAt(i, m); im.setColorAt(i, new THREE.Color(1.0, 0.62, 0.22)); });
    this.bulbs = mk(geoBulb(), mats.bulb, bulbs, (im, [x, y, z, c], i) => { im.setMatrixAt(i, m4.makeTranslation(x, y, z)); im.setColorAt(i, new THREE.Color(c)); });
    const pg = new THREE.PlaneGeometry(1, 1); pg.rotateX(-Math.PI / 2);
    this.pools = mk(pg, mats.pool, pools, (im, [x, y, z, s], i) => im.setMatrixAt(i, trs(x, y, z, 0, s, 1, s)));
    this.pools.renderOrder = 2;
    this.counts = { flowers: flowers.length, diyos: diyos.length, bulbs: bulbs.length, pools: pools.length };

    this.buildRangoli();
    this.buildKites();
    this.buildPing();
    this.buildValleyLights();
  }

  // ---- rangoli: colourful mandalas painted in front of doors (+ little red footprints for Laxmi) ----
  buildRangoli() {
    const g = this.game, rng = this.rng;
    const S = 256, cv = document.createElement('canvas'); cv.width = S * 2; cv.height = S * 2;
    const c = cv.getContext('2d');
    const palettes = [['#e63946', '#ffb703', '#2a9d8f', '#ffffff', '#8338ec'], ['#ff006e', '#fb5607', '#ffbe0b', '#3a86ff', '#ffffff'], ['#d00000', '#ffba08', '#3f88c5', '#136f63', '#ffffff'], ['#9d4edd', '#ff9e00', '#e5383b', '#38b000', '#ffffff']];
    for (let v = 0; v < 4; v++) {
      const ox = (v % 2) * S, oy = Math.floor(v / 2) * S, cx = ox + S / 2, cy = oy + S / 2, pal = palettes[v];
      const ring = (r, n, col, size, shape) => {
        c.fillStyle = col;
        for (let i = 0; i < n; i++) {
          const a = (i / n) * Math.PI * 2;
          c.save(); c.translate(cx + Math.cos(a) * r, cy + Math.sin(a) * r); c.rotate(a);
          c.beginPath();
          if (shape === 0) c.ellipse(0, 0, size, size * 0.45, 0, 0, Math.PI * 2);
          else if (shape === 1) { c.moveTo(-size, 0); c.lineTo(0, -size * 0.6); c.lineTo(size, 0); c.lineTo(0, size * 0.6); }
          else c.arc(0, 0, size * 0.5, 0, Math.PI * 2);
          c.fill(); c.restore();
        }
      };
      c.beginPath(); c.arc(cx, cy, S * 0.47, 0, Math.PI * 2); c.fillStyle = pal[0]; c.fill();
      c.beginPath(); c.arc(cx, cy, S * 0.4, 0, Math.PI * 2); c.fillStyle = pal[2]; c.fill();
      ring(S * 0.43, 24, pal[1], S * 0.05, 1);
      ring(S * 0.3, 12, pal[3], S * 0.09, 0);
      ring(S * 0.3, 12, pal[4], S * 0.04, 2);
      c.beginPath(); c.arc(cx, cy, S * 0.17, 0, Math.PI * 2); c.fillStyle = pal[1]; c.fill();
      ring(S * 0.12, 8, pal[0], S * 0.05, 0);
      c.beginPath(); c.arc(cx, cy, S * 0.05, 0, Math.PI * 2); c.fillStyle = pal[3]; c.fill();
      // dotted outline of rice-flour white
      ring(S * 0.475, 48, '#fffaf0', S * 0.012, 2);
    }
    const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 4;
    const mat = new THREE.MeshStandardMaterial({ map: tex, transparent: true, roughness: 0.95, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 });
    const geos = [0, 1, 2, 3].map((v) => {
      const pg = new THREE.PlaneGeometry(1, 1); pg.rotateX(-Math.PI / 2);
      const uv = pg.attributes.uv;
      for (let i = 0; i < uv.count; i++) uv.setXY(i, (v % 2) * 0.5 + uv.getX(i) * 0.5, (1 - Math.floor(v / 2)) * 0.5 - 0.5 + uv.getY(i) * 0.5 + 0.5 - 0.0);
      return pg;
    });
    const spots = g.anchors.doors.filter((d) => !d.house.isHome && rng.chance(0.4));
    this.rangoli = [];
    for (let v = 0; v < 4; v++) {
      const list = spots.filter((_, i) => i % 4 === v);
      const im = new THREE.InstancedMesh(geos[v], mat, Math.max(1, list.length));
      list.forEach((d, i) => { const s = rng.range(0.9, 1.3); im.setMatrixAt(i, trs(d.x + Math.sin(d.ry) * 1.1, 0.025, d.z + Math.cos(d.ry) * 1.1, d.ry, s)); });
      im.count = list.length; im.receiveShadow = true; im.renderOrder = 1;
      g.scene.add(im); this.rangoli.push(im);
    }
    this.rangoliMat = mat; this.rangoliTex = tex; this.rangoliCanvas = cv;
  }

  // ---- kites in the daytime sky, each tethered to a rooftop ----
  buildKites() {
    const g = this.game, rng = this.rng;
    const roofs = g.houses.filter((h) => !h.isHome);
    const n = 34;
    this.kites = [];
    const im = new THREE.InstancedMesh(geoKite(), this.mats.kite, n);
    const cols = ['#e63946', '#ffb703', '#2a9d8f', '#3a86ff', '#ff006e', '#8ac926', '#ffffff', '#6a4c93', '#ff7f11', '#1982c4'];
    for (let i = 0; i < n; i++) {
      const h = rng.pick(roofs);
      const anchor = new THREE.Vector3(h.cx, h.H + 1.3, h.cz);
      const k = { anchor, base: new THREE.Vector3(h.cx + rng.range(-40, 40), rng.range(38, 75), h.cz + rng.range(-60, 10)), ph: rng() * 10, sp: rng.range(0.6, 1.4), pos: new THREE.Vector3() };
      this.kites.push(k);
      im.setColorAt(i, new THREE.Color(cols[i % cols.length]));
    }
    im.castShadow = false; im.frustumCulled = false;
    g.scene.add(im); this.kiteMesh = im;
    const lg = new THREE.BufferGeometry();
    lg.setAttribute('position', new THREE.Float32BufferAttribute(new Float32Array(n * 8 * 2 * 3), 3));
    this.kiteLines = new THREE.LineSegments(lg, new THREE.LineBasicMaterial({ color: 0xf4efe6, transparent: true, opacity: 0.3 }));
    this.kiteLines.frustumCulled = false;
    g.scene.add(this.kiteLines);
  }

  // ---- bamboo ping swing in the square ----
  buildPing() {
    const g = this.game;
    const { x, z } = POI.ping;
    const b = new MeshBuilder();
    const H = 9.5, spread = 2.6, half = 1.6;
    const bamboo = '#c8b06a';
    for (const sz of [-half, half]) for (const sx of [-1, 1]) {
      // poles lean in to meet at the top
      const ang = Math.atan2(spread, H);
      b.push(new THREE.Matrix4().makeTranslation(x + sx * spread, 0, z + sz).multiply(new THREE.Matrix4().makeRotationZ(sx * ang)));
      b.cylinder(0, 0, 0, 0.09, Math.hypot(H, spread), 7, L.woodPlank, bamboo, { rTop: 0.06 });
      for (let k = 1; k < 9; k++) b.cylinder(0, k * 1.1, 0, 0.1, 0.05, 7, L.woodPlank, '#9a8048');
      b.pop();
      g.collision.addCircle(x + sx * spread, z + sz, 0.2, 10, 'ping');
    }
    b.cylinder(x, H - 0.1, z - half - 0.3, 0.1, 0.0001, 6, L.woodPlank, bamboo);
    b.push(new THREE.Matrix4().makeTranslation(x, H, z - half - 0.4).multiply(new THREE.Matrix4().makeRotationX(Math.PI / 2)));
    b.cylinder(0, 0, 0, 0.1, half * 2 + 0.8, 7, L.woodPlank, bamboo);
    b.pop();
    // marigold tied at the top
    const mesh = new THREE.Mesh(b.build(), g.mat.world);
    mesh.castShadow = mesh.receiveShadow = true; mesh.name = 'ping';
    g.scene.add(mesh);
    // swinging part: ropes + seat, pivot at the crossbar
    const pivot = new THREE.Group();
    pivot.position.set(x, H, z);
    const rb = new MeshBuilder();
    const ropeL = H - 0.9;
    for (const sz of [-0.32, 0.32]) rb.box(0, -ropeL, sz, 0.035, ropeL, 0.035, { layer: L.cloth, color: '#c8a870' });
    rb.box(0, -ropeL - 0.05, 0, 0.32, 0.06, 0.8, { layer: L.woodPlank, color: '#8a6a4a' });
    // flowers on the ropes
    const seat = new THREE.Mesh(rb.build(), g.mat.world);
    seat.castShadow = true;
    pivot.add(seat);
    g.scene.add(pivot);
    this.ping = { pivot, angle: 0, vel: 0, ropeL, rider: null, x, z, H };
    // the swing plane is the x axis (pivot rotates around z)
  }

  // ---- the whole valley twinkles at night ----
  buildValleyLights() {
    const g = this.game, rng = this.rng;
    const n = 3800, pos = new Float32Array(n * 3), col = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) {
      const a = rng() * Math.PI * 2, r = 120 + Math.pow(rng(), 0.8) * 230;
      const x = Math.cos(a) * r, z = Math.sin(a) * r - 20;
      pos[i * 3] = x; pos[i * 3 + 1] = rng.range(2, 13); pos[i * 3 + 2] = z;
      const c = new THREE.Color().setHSL(rng.chance(0.75) ? rng.range(0.07, 0.12) : rng(), rng.chance(0.7) ? 0.9 : 0.6, 0.6);
      col[i * 3] = c.r; col[i * 3 + 1] = c.g; col[i * 3 + 2] = c.b;
    }
    // villages on the hills
    for (let i = 0; i < 600; i++) {
      const a = rng() * Math.PI * 2, r = rng.range(380, 620);
      const k = (3800 - 600) + i;
      if (k >= n) break;
      pos[k * 3] = Math.cos(a) * r; pos[k * 3 + 1] = rng.range(20, 110); pos[k * 3 + 2] = Math.sin(a) * r;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
    const mat = new THREE.PointsMaterial({ size: 2.2, vertexColors: true, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, sizeAttenuation: true, fog: false });
    mat.onBeforeCompile = (s) => {
      s.uniforms.uNight = g.uniforms.uNight; s.uniforms.uPower = g.uniforms.uPower;
      s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform float uNight; uniform float uPower;')
        .replace('#include <color_fragment>', '#include <color_fragment>\n float dd = length( gl_PointCoord - 0.5 ); diffuseColor.rgb *= smoothstep( 0.5, 0.0, dd ) * smoothstep( 0.5, 0.95, uNight ) * 2.2 * ( 0.4 + 0.6 * uPower );');
    };
    mat.customProgramCacheKey = () => 'valleylights';
    this.valley = new THREE.Points(geo, mat);
    this.valley.frustumCulled = false;
    g.scene.add(this.valley);
  }

  update(dt) {
    const g = this.game, t = g.time;
    const day = 1 - g.uniforms.uNight.value;
    // kites: bob and swoop; hidden at night
    const im = this.kiteMesh, lines = this.kiteLines.geometry.attributes.position.array;
    const show = day > 0.3;
    this.kiteMesh.visible = this.kiteLines.visible = show;
    if (show) {
      const m = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), s = new THREE.Vector3(1.4, 1.4, 1.4);
      let li = 0;
      this.kites.forEach((k, i) => {
        const tt = t * k.sp + k.ph;
        k.pos.set(k.base.x + Math.sin(tt * 0.7) * 6 + Math.sin(tt * 1.9) * 1.5, k.base.y + Math.sin(tt * 1.1) * 3, k.base.z + Math.cos(tt * 0.5) * 4);
        e.set(0.25 + Math.sin(tt * 2.3) * 0.15, Math.atan2(k.anchor.x - k.pos.x, k.anchor.z - k.pos.z), Math.sin(tt * 1.7) * 0.5);
        q.setFromEuler(e); m.compose(k.pos, q, s); im.setMatrixAt(i, m);
        // string with sag
        for (let j = 0; j < 8; j++) {
          for (const tq of [0.6 + 0.4 * j / 8, 0.6 + 0.4 * (j + 1) / 8]) {
            lines[li++] = k.anchor.x + (k.pos.x - k.anchor.x) * tq;
            lines[li++] = k.anchor.y + (k.pos.y - k.anchor.y) * tq - 6 * tq * (1 - tq);
            lines[li++] = k.anchor.z + (k.pos.z - k.anchor.z) * tq;
          }
        }
      });
      im.instanceMatrix.needsUpdate = true;
      this.kiteLines.geometry.attributes.position.needsUpdate = true;
    }
    // ping: gentle idle sway unless a mini-game drives it
    const p = this.ping;
    if (!p.driven) { p.angle = Math.sin(t * 0.9) * 0.05; }
    p.pivot.rotation.z = p.angle;
    // rangoli fades in as evening comes
    this.rangoliMat.opacity = 0.25 + 0.75 * Math.min(1, g.uniforms.uNight.value * 1.5 + (g.state.hour > 16 ? 0.4 : 0));
  }
}
