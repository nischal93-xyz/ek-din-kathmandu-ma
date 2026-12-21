// Fast static geometry builder. Everything appended here becomes ONE BufferGeometry,
// so whole city chunks render in a single draw call with the texture-array material.
import * as THREE from 'three';
import { L } from './textures.js';

// metres per texture repeat for each layer
export const TILE = {
  [L.brick]: 1.0, [L.brickOld]: 1.0, [L.plaster]: 2.2, [L.woodCarved]: 0.5, [L.woodPlank]: 1.2,
  [L.stonePave]: 1.8, [L.brickPave]: 1.7, [L.stoneBlock]: 1.6, [L.tin]: 1.6, [L.tiles]: 1.4,
  [L.shutter]: 1, [L.asphalt]: 5, [L.concrete]: 2.5, [L.ground]: 5, [L.whitewash]: 3, [L.gold]: 0.8,
  [L.signs]: 1, [L.flagPrint]: 1, [L.cloth]: 1, [L.domeArcs]: 1, [L.grass]: 5,
};

const _v = new THREE.Vector3(), _n = new THREE.Vector3(), _c = new THREE.Color();
const _m3 = new THREE.Matrix3();

export class MeshBuilder {
  constructor() {
    this.pos = []; this.nrm = []; this.col = []; this.uv = []; this.lay = []; this.idx = [];
    this.stack = [new THREE.Matrix4()];
    this.uvJitter = true;
  }
  get count() { return this.pos.length / 3; }
  get m() { return this.stack[this.stack.length - 1]; }
  push(mat) { const n = this.m.clone().multiply(mat); this.stack.push(n); return this; }
  pushTRS(x, y, z, ry = 0, s = 1) {
    const mat = new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), ry), new THREE.Vector3(s, s, s));
    return this.push(mat);
  }
  pop() { if (this.stack.length > 1) this.stack.pop(); return this; }

  vert(x, y, z, nx, ny, nz, color, u, v, layer) {
    _v.set(x, y, z).applyMatrix4(this.m);
    _m3.getNormalMatrix(this.m);
    _n.set(nx, ny, nz).applyMatrix3(_m3).normalize();
    this.pos.push(_v.x, _v.y, _v.z); this.nrm.push(_n.x, _n.y, _n.z);
    this.col.push(color.r, color.g, color.b); this.uv.push(u, v); this.lay.push(layer);
    return this.count - 1;
  }

  // Quad from origin o with edge vectors U and V (arrays [x,y,z]). Normal = U x V direction (or given).
  // uvMode: 'tile' (metres / TILE) or 'fit' (0..1, with optional rect [u0,v0,u1,v1]).
  quad(o, U, V, layer, color, opts = {}) {
    color = toColor(color);
    const n = opts.normal || cross(U, V);
    const tile = opts.tile || TILE[layer] || 1;
    const lu = Math.hypot(...U), lv = Math.hypot(...V);
    let u0, v0, u1, v1;
    if (opts.fit) { [u0, v0, u1, v1] = opts.fit; }
    else {
      const ou = opts.uo ?? 0, ov = opts.vo ?? 0;
      u0 = ou; u1 = ou + lu / tile; v0 = ov; v1 = ov - lv / tile;
    }
    const cb = opts.colorBottom ? toColor(opts.colorBottom) : color, ct = opts.colorTop ? toColor(opts.colorTop) : color;
    const a = this.vert(o[0], o[1], o[2], n[0], n[1], n[2], cb, u0, v0, layer);
    const b = this.vert(o[0] + U[0], o[1] + U[1], o[2] + U[2], n[0], n[1], n[2], cb, u1, v0, layer);
    const c = this.vert(o[0] + U[0] + V[0], o[1] + U[1] + V[1], o[2] + U[2] + V[2], n[0], n[1], n[2], ct, u1, v1, layer);
    const d = this.vert(o[0] + V[0], o[1] + V[1], o[2] + V[2], n[0], n[1], n[2], ct, u0, v1, layer);
    this.idx.push(a, b, c, a, c, d);
    return this;
  }

  // Axis-aligned box centred at (cx, cy-bottom, cz): y is the BOTTOM of the box.
  // opts.layer or opts.layers {top,bottom,side,front,back,left,right}; opts.color; opts.ao (bottom darkening 0..1)
  box(cx, y, cz, w, h, d, opts = {}) {
    const layer = opts.layer ?? L.concrete;
    const ly = opts.layers || {};
    const color = toColor(opts.color ?? 0xffffff);
    const ao = opts.ao ?? 0;
    const bottomCol = ao ? color.clone().multiplyScalar(1 - ao) : color;
    const x0 = cx - w / 2, x1 = cx + w / 2, z0 = cz - d / 2, z1 = cz + d / 2, y0 = y, y1 = y + h;
    const jit = this.uvJitter ? (opts.uo ?? hashf(cx * 1.3 + cz * 0.7 + y)) : 0;
    const jv = this.uvJitter ? (opts.vo ?? hashf(cz * 1.7 - cx * 0.3)) : 0;
    const skip = opts.skip || '';
    const side = (k) => ly[k] ?? ly.side ?? layer;
    const tile = opts.tile;
    const T = (l) => tile || TILE[l] || 1;
    // walls: u along wall in metres from world coords so neighbours line up, v from world y
    if (!skip.includes('f')) { const l = side('front'); this.quad([x0, y0, z1], [w, 0, 0], [0, h, 0], l, color, { normal: [0, 0, 1], uo: x0 / T(l) + jit, vo: -y0 / T(l) + jv, tile, colorBottom: bottomCol, colorTop: color }); }
    if (!skip.includes('b')) { const l = side('back'); this.quad([x1, y0, z0], [-w, 0, 0], [0, h, 0], l, color, { normal: [0, 0, -1], uo: -x1 / T(l) + jit, vo: -y0 / T(l) + jv, tile, colorBottom: bottomCol, colorTop: color }); }
    if (!skip.includes('r')) { const l = side('right'); this.quad([x1, y0, z1], [0, 0, -d], [0, h, 0], l, color, { normal: [1, 0, 0], uo: -z1 / T(l) + jit, vo: -y0 / T(l) + jv, tile, colorBottom: bottomCol, colorTop: color }); }
    if (!skip.includes('l')) { const l = side('left'); this.quad([x0, y0, z0], [0, 0, d], [0, h, 0], l, color, { normal: [-1, 0, 0], uo: z0 / T(l) + jit, vo: -y0 / T(l) + jv, tile, colorBottom: bottomCol, colorTop: color }); }
    if (!skip.includes('t')) { const l = ly.top ?? layer; this.quad([x0, y1, z1], [w, 0, 0], [0, 0, -d], l, opts.topColor ? toColor(opts.topColor) : color, { normal: [0, 1, 0], uo: x0 / T(l), vo: z1 / T(l), tile }); }
    if (!skip.includes('u')) { const l = ly.bottom ?? layer; this.quad([x0, y0, z0], [w, 0, 0], [0, 0, d], l, bottomCol, { normal: [0, -1, 0], tile }); }
    return this;
  }

  // Gable roof along X (ridge parallel to X). Box footprint w x d, base y, ridge height rh, overhang o.
  gableRoof(cx, y, cz, w, d, rh, o, layer, color, gableLayer, gableColor) {
    const c = toColor(color);
    const x0 = cx - w / 2 - o, x1 = cx + w / 2 + o, z0 = cz - d / 2 - o, z1 = cz + d / 2 + o, yr = y + rh;
    const dropY = -o * (rh / (d / 2)); // eaves drop with the overhang
    // south slope (z1 side) and north slope
    this.quad([x0, y + dropY, z1], [x1 - x0, 0, 0], [0, yr - (y + dropY), cz - z1], layer, c);
    this.quad([x1, y + dropY, z0], [x0 - x1, 0, 0], [0, yr - (y + dropY), cz - z0], layer, c);
    // undersides (darker)
    const cu = c.clone().multiplyScalar(0.5);
    this.quad([x1, y + dropY, z1], [x0 - x1, 0, 0], [0, yr - (y + dropY), cz - z1], L.woodPlank, cu);
    this.quad([x0, y + dropY, z0], [x1 - x0, 0, 0], [0, yr - (y + dropY), cz - z0], L.woodPlank, cu);
    // gable triangles at x ends (on the wall line, not overhang)
    const gc = toColor(gableColor ?? color), gl = gableLayer ?? layer;
    for (const sx of [-1, 1]) {
      const xx = cx + sx * w / 2;
      const nx = sx;
      const a = this.vert(xx, y, cz - sx * d / 2, nx, 0, 0, gc, (cz - sx * d / 2) / (TILE[gl] || 1) * -sx, -y / (TILE[gl] || 1), gl);
      const b = this.vert(xx, y, cz + sx * d / 2, nx, 0, 0, gc, (cz + sx * d / 2) / (TILE[gl] || 1) * -sx, -y / (TILE[gl] || 1), gl);
      const t = this.vert(xx, yr, cz, nx, 0, 0, gc, cz / (TILE[gl] || 1) * -sx, -yr / (TILE[gl] || 1), gl);
      this.idx.push(a, t, b);
    }
    return this;
  }

  // Hip / pyramid frustum roof: bottom rectangle (w x d at y) rising to top rectangle (tw x td at y+h). Used for pagoda tiers.
  frustum(cx, y, cz, w, d, tw, td, h, layer, color, opts = {}) {
    const c = toColor(color);
    const b = [[cx - w / 2, cz + d / 2], [cx + w / 2, cz + d / 2], [cx + w / 2, cz - d / 2], [cx - w / 2, cz - d / 2]];
    const t = [[cx - tw / 2, cz + td / 2], [cx + tw / 2, cz + td / 2], [cx + tw / 2, cz - td / 2], [cx - tw / 2, cz - td / 2]];
    const tile = TILE[layer] || 1;
    for (let i = 0; i < 4; i++) {
      const j = (i + 1) % 4;
      const p0 = [b[i][0], y, b[i][1]], p1 = [b[j][0], y, b[j][1]], p2 = [t[j][0], y + h, t[j][1]], p3 = [t[i][0], y + h, t[i][1]];
      const e = sub(p1, p0), f = sub(p3, p0);
      const n = norm(cross(e, f));
      const len = Math.hypot(...e), sl = Math.hypot(...sub(p3, p0));
      const ia = this.vert(...p0, ...n, c, 0, 0, layer);
      const ib = this.vert(...p1, ...n, c, len / tile, 0, layer);
      const ic = this.vert(...p2, ...n, c, len / tile * (tw / w), -sl / tile, layer);
      const id = this.vert(...p3, ...n, c, 0, -sl / tile, layer);
      this.idx.push(ia, ib, ic, ia, ic, id);
      if (opts.underside) {
        const cu = c.clone().multiplyScalar(0.45), nn = n.map((q) => -q);
        const ja = this.vert(...p0, ...nn, cu, 0, 0, opts.underLayer ?? L.woodPlank);
        const jb = this.vert(...p1, ...nn, cu, len / 1.2, 0, opts.underLayer ?? L.woodPlank);
        const jc = this.vert(...p2, ...nn, cu, len / 1.2, -sl / 1.2, opts.underLayer ?? L.woodPlank);
        const jd = this.vert(...p3, ...nn, cu, 0, -sl / 1.2, opts.underLayer ?? L.woodPlank);
        this.idx.push(ja, jc, jb, ja, jd, jc);
      }
    }
    if (opts.cap) this.quad([cx - tw / 2, y + h, cz + td / 2], [tw, 0, 0], [0, 0, -td], layer, c, { normal: [0, 1, 0] });
    return this;
  }

  // Surface of revolution: profile = [[r, y], ...] bottom to top.
  lathe(cx, cy, cz, profile, seg, layer, color, opts = {}) {
    const c = toColor(color);
    const tile = opts.tile || TILE[layer] || 1;
    const start = this.count;
    let vacc = 0; const vs = [0];
    for (let i = 1; i < profile.length; i++) { vacc += Math.hypot(profile[i][0] - profile[i - 1][0], profile[i][1] - profile[i - 1][1]); vs.push(vacc); }
    for (let i = 0; i < profile.length; i++) {
      const [r, y] = profile[i];
      // normal from neighbours
      const pa = profile[Math.max(0, i - 1)], pb = profile[Math.min(profile.length - 1, i + 1)];
      const dr = pb[0] - pa[0], dy = pb[1] - pa[1];
      let nr = dy, ny = -dr; const nl = Math.hypot(nr, ny) || 1; nr /= nl; ny /= nl;
      for (let s = 0; s <= seg; s++) {
        const a = (s / seg) * Math.PI * 2;
        const ca = Math.cos(a), sa = Math.sin(a);
        const u = opts.fitU ? (s / seg) * opts.fitU : (a * Math.max(r, 0.3)) / tile;
        const v = opts.fitV ? 1 - (i / (profile.length - 1)) : -vs[i] / tile;
        const col = opts.colorAt ? toColor(opts.colorAt(i, s)) : c;
        this.vert(cx + ca * r, cy + y, cz + sa * r, ca * nr, ny, sa * nr, col, u, v, layer);
      }
    }
    for (let i = 0; i < profile.length - 1; i++) for (let s = 0; s < seg; s++) {
      const a = start + i * (seg + 1) + s, b = a + 1, c2 = a + seg + 1, d = c2 + 1;
      this.idx.push(a, c2, b, b, c2, d);
    }
    return this;
  }

  cylinder(cx, y, cz, r, h, seg, layer, color, opts = {}) {
    this.lathe(cx, y, cz, [[r, 0], [opts.rTop ?? r, h]], seg, layer, color, opts);
    if (opts.cap) this.lathe(cx, y + h, cz, [[opts.rTop ?? r, 0], [0, 0.0001]], seg, opts.capLayer ?? layer, color);
    return this;
  }

  // Bring any THREE.BufferGeometry in (uses its uv, scaled by uvScale), with a layer and colour.
  addGeometry(geo, layer, color, matrix, uvScale = 1) {
    const g = geo.index ? geo : geo;
    const P = g.attributes.position, N = g.attributes.normal, U = g.attributes.uv;
    const c = toColor(color);
    if (matrix) this.push(matrix);
    const base = this.count;
    for (let i = 0; i < P.count; i++) {
      this.vert(P.getX(i), P.getY(i), P.getZ(i), N.getX(i), N.getY(i), N.getZ(i), c, U ? U.getX(i) * uvScale : 0, U ? -U.getY(i) * uvScale : 0, layer);
    }
    if (g.index) for (let i = 0; i < g.index.count; i++) this.idx.push(base + g.index.getX(i));
    else for (let i = 0; i < P.count; i++) this.idx.push(base + i);
    if (matrix) this.pop();
    return this;
  }

  build() {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(this.pos, 3));
    g.setAttribute('normal', new THREE.Float32BufferAttribute(this.nrm, 3));
    g.setAttribute('color', new THREE.Float32BufferAttribute(this.col, 3));
    g.setAttribute('tuv', new THREE.Float32BufferAttribute(this.uv, 2));
    g.setAttribute('tlayer', new THREE.Float32BufferAttribute(this.lay, 1));
    const n = this.count;
    g.setIndex(n > 65535 ? new THREE.Uint32BufferAttribute(this.idx, 1) : new THREE.Uint16BufferAttribute(this.idx, 1));
    g.computeBoundingSphere(); g.computeBoundingBox();
    return g;
  }
}

export function toColor(c) {
  if (c && c.isColor) return c;
  if (Array.isArray(c)) return new THREE.Color(c[0], c[1], c[2]);
  return _c.set(c).clone();
}
export function hashf(x) { const s = Math.sin(x * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); }
function cross(a, b) { return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]].map((v, i, arr) => v / (Math.hypot(...arr) || 1)); }
function sub(a, b) { return [a[0] - b[0], a[1] - b[1], a[2] - b[2]]; }
function norm(a) { const l = Math.hypot(...a) || 1; return [a[0] / l, a[1] / l, a[2] / l]; }
