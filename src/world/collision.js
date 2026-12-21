// Box collision world. Every solid thing is an axis-aligned box {x0,z0,x1,z1,y0,y1}.
// The player is a vertical capsule approximated by a circle in XZ plus a height range.
// Boxes whose top is within stepUp of the feet are "ground" (steps, platforms, rooftops).
import { PITS } from './layout.js';

const CELL = 8;

export class CollisionWorld {
  constructor() { this.boxes = []; this.hash = new Map(); this.circles = []; this._q = []; this._stamp = 0; }
  key(i, j) { return i * 73856093 ^ j * 19349663; }
  add(x0, z0, x1, z1, y1, y0 = -5, tag) {
    const b = { x0: Math.min(x0, x1), z0: Math.min(z0, z1), x1: Math.max(x0, x1), z1: Math.max(z0, z1), y0, y1, tag, stamp: 0 };
    this.boxes.push(b);
    for (let i = Math.floor(b.x0 / CELL); i <= Math.floor(b.x1 / CELL); i++) for (let j = Math.floor(b.z0 / CELL); j <= Math.floor(b.z1 / CELL); j++) {
      const k = this.key(i, j); if (!this.hash.has(k)) this.hash.set(k, []); this.hash.get(k).push(b);
    }
    return b;
  }
  // rotated box helper (small props): approximated by its AABB
  addRotated(cx, cz, w, d, ry, y1, y0 = -5, tag) {
    const c = Math.abs(Math.cos(ry)), s = Math.abs(Math.sin(ry));
    const hw = (w * c + d * s) / 2, hd = (w * s + d * c) / 2;
    return this.add(cx - hw, cz - hd, cx + hw, cz + hd, y1, y0, tag);
  }
  query(x0, z0, x1, z1) {
    const out = this._q; out.length = 0; const st = ++this._stamp;
    for (let i = Math.floor(x0 / CELL); i <= Math.floor(x1 / CELL); i++) for (let j = Math.floor(z0 / CELL); j <= Math.floor(z1 / CELL); j++) {
      const arr = this.hash.get(this.key(i, j)); if (!arr) continue;
      for (const b of arr) if (b.stamp !== st) { b.stamp = st; out.push(b); }
    }
    return out;
  }
  // base terrain height (0, or lower inside sunken pits)
  baseGround(x, z) {
    for (const p of PITS) {
      if (x > p.x0 && x < p.x1 && z > p.z0 && z < p.z1) {
        const inside = Math.min(x - p.x0, p.x1 - x, z - p.z0, p.z1 - z);
        const k = Math.min(p.steps, Math.floor(inside / p.stepW) + 1);
        return -k * p.stepH;
      }
    }
    return 0;
  }
  // Highest supporting surface under (x,z) that is not above feetY + stepUp.
  groundAt(x, z, feetY, stepUp = 0.55) {
    let g = this.baseGround(x, z);
    const list = this.query(x, z, x, z);
    for (const b of list) {
      if (x >= b.x0 && x <= b.x1 && z >= b.z0 && z <= b.z1 && b.y1 <= feetY + stepUp && b.y1 > g) g = b.y1;
    }
    return g;
  }
  // Is a circle at (x,z) with feet at y blocked by something too tall to step on?
  // Pushes the position out of blocking boxes. Returns true if any contact.
  resolve(p, r, feetY, height = 1.7, stepUp = 0.55) {
    let hit = false;
    for (let iter = 0; iter < 3; iter++) {
      const list = this.query(p.x - r, p.z - r, p.x + r, p.z + r);
      let moved = false;
      for (const b of list) {
        if (b.y1 <= feetY + stepUp || b.y0 >= feetY + height) continue; // can step on it / passes overhead
        const cx = Math.max(b.x0, Math.min(p.x, b.x1)), cz = Math.max(b.z0, Math.min(p.z, b.z1));
        const dx = p.x - cx, dz = p.z - cz, d2 = dx * dx + dz * dz;
        if (d2 >= r * r) continue;
        if (d2 > 1e-8) {
          const d = Math.sqrt(d2), push = r - d;
          p.x += (dx / d) * push; p.z += (dz / d) * push;
        } else {
          // centre inside box: push out the shortest way
          const l = p.x - b.x0, rr = b.x1 - p.x, f = p.z - b.z0, bk = b.z1 - p.z;
          const m = Math.min(l, rr, f, bk);
          if (m === l) p.x = b.x0 - r; else if (m === rr) p.x = b.x1 + r; else if (m === f) p.z = b.z0 - r; else p.z = b.z1 + r;
        }
        hit = moved = true;
      }
      for (const c of this.circles) {
        if (c.y1 <= feetY + stepUp) continue;
        const dx = p.x - c.x, dz = p.z - c.z, d2 = dx * dx + dz * dz, rr = c.r + r;
        if (d2 < rr * rr && d2 > 1e-8) { const d = Math.sqrt(d2); p.x += (dx / d) * (rr - d); p.z += (dz / d) * (rr - d); hit = moved = true; }
      }
      if (!moved) break;
    }
    return hit;
  }
  addCircle(x, z, r, y1, tag) { const c = { x, z, r, y1, tag }; this.circles.push(c); return c; }
  // Ray vs boxes (slab test). Returns distance to first hit or maxDist.
  raycast(ox, oy, oz, dx, dy, dz, maxDist) {
    const ex = ox + dx * maxDist, ez = oz + dz * maxDist;
    const list = this.query(Math.min(ox, ex), Math.min(oz, ez), Math.max(ox, ex), Math.max(oz, ez));
    let best = maxDist;
    const ix = 1 / (dx || 1e-9), iy = 1 / (dy || 1e-9), iz = 1 / (dz || 1e-9);
    for (const b of list) {
      if (b.cam === false) continue;
      let t1 = (b.x0 - ox) * ix, t2 = (b.x1 - ox) * ix;
      let tmin = Math.min(t1, t2), tmax = Math.max(t1, t2);
      t1 = (b.y0 - oy) * iy; t2 = (b.y1 - oy) * iy;
      tmin = Math.max(tmin, Math.min(t1, t2)); tmax = Math.min(tmax, Math.max(t1, t2));
      t1 = (b.z0 - oz) * iz; t2 = (b.z1 - oz) * iz;
      tmin = Math.max(tmin, Math.min(t1, t2)); tmax = Math.min(tmax, Math.max(t1, t2));
      if (tmax >= Math.max(0, tmin) && tmin < best && tmin > 0) best = tmin;
      else if (tmin <= 0 && tmax > 0) { /* origin inside box: ignore (player standing on it) */ }
    }
    return best;
  }
}
