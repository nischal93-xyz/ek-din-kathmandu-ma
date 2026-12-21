// All world textures are painted here with code, at startup. Nothing is downloaded.
// Each layer is RGBA: rgb = albedo, a = height (used for bump shading in worldMaterial).
// Layers are packed into one THREE.DataArrayTexture so the whole city uses one material.
import * as THREE from 'three';
import { tileFbm, hash2, makeRng } from '../core/rng.js';

export const LAYERS = [
  'brick', 'brickOld', 'plaster', 'woodCarved', 'woodPlank', 'stonePave', 'brickPave', 'stoneBlock',
  'tin', 'tiles', 'shutter', 'asphalt', 'concrete', 'ground', 'whitewash', 'gold', 'signs', 'flagPrint',
  'cloth', 'domeArcs', 'grass',
];
export const L = Object.fromEntries(LAYERS.map((n, i) => [n, i]));

// Physical response per layer: [roughness, metalness, bumpStrength]
export const LAYER_PBR = {
  brick: [0.88, 0, 1.6], brickOld: [0.92, 0, 1.8], plaster: [0.9, 0, 0.8], woodCarved: [0.7, 0, 2.6],
  woodPlank: [0.78, 0, 1.2], stonePave: [0.82, 0, 1.4], brickPave: [0.86, 0, 1.4], stoneBlock: [0.8, 0, 1.4],
  tin: [0.55, 0.45, 1.4], tiles: [0.8, 0, 1.6], shutter: [0.6, 0.35, 1.0], asphalt: [0.92, 0, 0.6],
  concrete: [0.9, 0, 0.7], ground: [0.95, 0, 1.0], whitewash: [0.85, 0, 0.5], gold: [0.42, 0.85, 0.8],
  signs: [0.65, 0, 0.2], flagPrint: [0.9, 0, 0.1], cloth: [0.95, 0, 0.3], domeArcs: [0.85, 0, 0.4], grass: [0.95, 0, 1.0],
};

const FIELD = 256;
function makeField(seed, period = 8, oct = 5) {
  const f = new Float32Array(FIELD * FIELD);
  for (let y = 0; y < FIELD; y++) for (let x = 0; x < FIELD; x++) {
    f[y * FIELD + x] = tileFbm((x / FIELD) * period, (y / FIELD) * period, period, oct, seed);
  }
  // normalise to 0..1
  let mn = 1, mx = 0;
  for (const v of f) { if (v < mn) mn = v; if (v > mx) mx = v; }
  for (let i = 0; i < f.length; i++) f[i] = (f[i] - mn) / (mx - mn);
  return f;
}
let FA, FB, FC;
// Sample a tileable field. u,v in texture space [0,1), freq must be an integer for seamless tiling.
function nz(field, u, v, freq = 1) {
  const x = u * FIELD * freq, y = v * FIELD * freq;
  const xi = Math.floor(x), yi = Math.floor(y);
  const xf = x - xi, yf = y - yi;
  const x0 = xi & 255, y0 = yi & 255, x1 = (xi + 1) & 255, y1 = (yi + 1) & 255;
  const a = field[y0 * FIELD + x0], b = field[y0 * FIELD + x1], c = field[y1 * FIELD + x0], d = field[y1 * FIELD + x1];
  return a + (b - a) * xf + (c - a) * yf + (a - b - c + d) * xf * yf;
}
const cl = (v) => (v < 0 ? 0 : v > 255 ? 255 : v);
const sat = (v) => (v < 0 ? 0 : v > 1 ? 1 : v);
const mix = (a, b, t) => a + (b - a) * t;

class Layer {
  constructor(S) {
    this.S = S;
    this.rgb = new Float32Array(S * S * 3);
    this.h = new Float32Array(S * S);
  }
  set(x, y, r, g, b, h) {
    const i = y * this.S + x;
    this.rgb[i * 3] = r; this.rgb[i * 3 + 1] = g; this.rgb[i * 3 + 2] = b; this.h[i] = h;
  }
  // Bake soft directional relief from the height field into the colour (gives carved depth).
  relief(strength = 0.6, ao = 0.4) {
    const S = this.S, h = this.h, out = new Float32Array(S * S);
    for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
      const i = y * S + x;
      const hl = h[y * S + ((x - 2 + S) % S)], hu = h[((y - 2 + S) % S) * S + x];
      const slope = (h[i] - hl) + (h[i] - hu);
      out[i] = 1 + slope * strength - (1 - h[i]) * ao;
    }
    for (let i = 0; i < S * S; i++) { const k = out[i]; this.rgb[i * 3] *= k; this.rgb[i * 3 + 1] *= k; this.rgb[i * 3 + 2] *= k; }
  }
  toBytes(target, offset) {
    const S = this.S;
    for (let i = 0; i < S * S; i++) {
      target[offset + i * 4] = cl(this.rgb[i * 3]);
      target[offset + i * 4 + 1] = cl(this.rgb[i * 3 + 1]);
      target[offset + i * 4 + 2] = cl(this.rgb[i * 3 + 2]);
      target[offset + i * 4 + 3] = cl(this.h[i] * 255);
    }
  }
  // Overlay a canvas (for text / strokes) onto rgb using its alpha.
  overlayCanvas(cv, heightFromAlpha = 0) {
    const S = this.S, d = cv.getContext('2d', { willReadFrequently: true }).getImageData(0, 0, S, S).data;
    for (let i = 0; i < S * S; i++) {
      const a = d[i * 4 + 3] / 255; if (a <= 0) continue;
      this.rgb[i * 3] = mix(this.rgb[i * 3], d[i * 4], a);
      this.rgb[i * 3 + 1] = mix(this.rgb[i * 3 + 1], d[i * 4 + 1], a);
      this.rgb[i * 3 + 2] = mix(this.rgb[i * 3 + 2], d[i * 4 + 2], a);
      if (heightFromAlpha) this.h[i] = mix(this.h[i], this.h[i] + heightFromAlpha, a);
    }
  }
}
function canvas(S) { const c = document.createElement('canvas'); c.width = c.height = S; return c; }

// ---------- painters ----------
function paintBrick(S, old) {
  const ly = new Layer(S);
  const courses = 16, perRow = 4, bh = S / courses, bw = S / perRow, mortar = Math.max(1.5, S / 200);
  for (let y = 0; y < S; y++) {
    const course = Math.floor(y / bh), off = (course % 2) * bw * 0.5, lyy = y - course * bh;
    for (let x = 0; x < S; x++) {
      const u = x / S, v = y / S;
      const xx = (x + off) % S, col = Math.floor(xx / bw), lx = xx - col * bw;
      const r1 = hash2(col, course, old ? 7 : 3), r2 = hash2(col, course, 11), r3 = hash2(col, course, 19);
      const grain = nz(FA, u, v, 4) * 0.6 + nz(FB, u, v, 8) * 0.4;
      const chip = nz(FC, u, v, 6);
      const d = Math.min(lx, bw - lx, lyy, bh - lyy);
      const inMortar = d < mortar + chip * 1.6;
      let r, g, b, h;
      if (inMortar) {
        const m = 0.8 + 0.35 * grain;
        r = 168 * m; g = 150 * m; b = 132 * m; h = 0.25 + 0.1 * grain;
        if (old) { r *= 0.8; g *= 0.78; b *= 0.75; }
      } else {
        // Newari "dachi appa" bricks: fine red-orange with per-brick variation
        let br = mix(168, 142, r1), bg = mix(78, 60, r1), bb = mix(52, 42, r1);
        if (r2 > 0.95) { br *= 0.72; bg *= 0.7; bb *= 0.72; } // burnt brick
        else if (r2 < 0.12) { br *= 1.12; bg *= 1.18; bb *= 1.1; } // pale brick
        const k = 0.88 + 0.2 * grain + (r3 - 0.5) * 0.1;
        r = br * k; g = bg * k; b = bb * k;
        const edge = sat((d - mortar) / 3);
        h = 0.62 + 0.3 * edge + 0.12 * grain;
        r *= 0.9 + 0.1 * edge; g *= 0.9 + 0.1 * edge; b *= 0.9 + 0.1 * edge;
      }
      if (old) {
        const streak = nz(FB, u * 1, v * 0.125 + u * 0.0, 1) * 0.5 + nz(FA, u, v, 2) * 0.5;
        const soot = sat((streak - 0.45) * 2.2);
        r *= 1 - soot * 0.45; g *= 1 - soot * 0.42; b *= 1 - soot * 0.38;
        const lime = sat((nz(FC, u, v, 2) - 0.72) * 4);
        r = mix(r, 205, lime * 0.6); g = mix(g, 195, lime * 0.6); b = mix(b, 180, lime * 0.6);
        const moss = sat((nz(FA, u + 0.3, v, 3) - 0.7) * 4);
        r = mix(r, 70, moss * 0.5); g = mix(g, 80, moss * 0.5); b = mix(b, 45, moss * 0.5);
      }
      ly.set(x, y, r, g, b, h);
    }
  }
  ly.relief(0.9, 0.25);
  return ly;
}

function paintPlaster(S, rng) {
  const ly = new Layer(S);
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
    const u = x / S, v = y / S;
    const big = nz(FA, u, v, 1), mid = nz(FB, u, v, 3), fine = nz(FC, u, v, 12);
    // vertical rain streaks
    const streak = sat((nz(FB, u, v * 0.0625, 6) - 0.55) * 3) * (0.5 + 0.5 * big);
    let r = 226, g = 218, b = 200;
    const stain = sat((big - 0.55) * 2.0) * 0.7;
    r = mix(r, 200, stain); g = mix(g, 188, stain); b = mix(b, 160, stain);
    const k = 0.92 + 0.12 * mid + 0.06 * fine - streak * 0.22;
    r *= k; g *= k; b *= k;
    let h = 0.55 + 0.15 * mid + 0.1 * fine;
    // peeled patch reveals brick
    const peel = sat((nz(FC, u, v, 2) - 0.88) * 12);
    if (peel > 0) {
      const bx = (x * 4) % 64, by = (y * 4) % 16;
      const mortar = bx < 4 || by < 3;
      const br = mortar ? 150 : 140, bg = mortar ? 135 : 60, bb = mortar ? 120 : 42;
      r = mix(r, br, peel); g = mix(g, bg, peel); b = mix(b, bb, peel); h = mix(h, 0.3, peel);
    }
    ly.set(x, y, r, g, b, h);
  }
  // hairline cracks
  const cv = canvas(S), c = cv.getContext('2d', { willReadFrequently: true });
  c.strokeStyle = 'rgba(70,60,50,0.55)'; c.lineWidth = Math.max(1, S / 400);
  for (let n = 0; n < 7; n++) {
    let px = rng.range(S * 0.1, S * 0.9), py = rng.range(S * 0.1, S * 0.9), a = rng.range(0, Math.PI * 2);
    c.beginPath(); c.moveTo(px, py);
    for (let s = 0; s < 20; s++) { a += rng.range(-0.6, 0.6); px += Math.cos(a) * S / 60; py += Math.sin(a) * S / 60; px = Math.min(S - 4, Math.max(4, px)); py = Math.min(S - 4, Math.max(4, py)); c.lineTo(px, py); }
    c.stroke();
  }
  ly.overlayCanvas(cv, -0.2);
  ly.relief(0.5, 0.15);
  return ly;
}

function woodGrain(u, v, base) {
  const g = nz(FA, u * 1, v * 0.125, 8);
  const ring = Math.sin((u * 40 + g * 6) * Math.PI) * 0.5 + 0.5;
  return base * (0.78 + 0.18 * ring + 0.1 * nz(FC, u, v, 16));
}

function paintWoodCarved(S) {
  const ly = new Layer(S);
  const cells = 4, cs = S / cells;
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
    const u = x / S, v = y / S;
    const cx = Math.floor(x / cs), cy = Math.floor(y / cs);
    const lx = (x - cx * cs) / cs - 0.5, ly2 = (y - cy * cs) / cs - 0.5;
    const r = Math.hypot(lx, ly2), th = Math.atan2(ly2, lx);
    let h;
    const border = Math.max(Math.abs(lx), Math.abs(ly2));
    if (border > 0.44) h = 0.95;                      // raised frame strip
    else if (border > 0.4) h = 0.2;                   // groove
    else if ((cx + cy) % 2 === 0) {
      // lotus rosette: petals + center
      const petals = 0.5 + 0.5 * Math.cos(th * 8);
      const pr = 0.13 + 0.2 * petals;
      h = r < 0.07 ? 0.95 : r < 0.09 ? 0.35 : r < pr ? 0.55 + 0.4 * (1 - r / pr) : r < 0.36 ? 0.25 + 0.1 * Math.cos(th * 16) : 0.3;
    } else {
      // lattice diamond with crossing bars
      const dd = Math.abs(lx) + Math.abs(ly2);
      const bar = Math.min(Math.abs(lx - ly2), Math.abs(lx + ly2));
      h = bar < 0.05 ? 0.9 : dd < 0.12 ? 0.85 : dd > 0.32 && dd < 0.36 ? 0.8 : 0.15;
    }
    const base = woodGrain(u, v, 1);
    const k = (0.55 + 0.6 * h) * base;
    ly.set(x, y, 70 * k, 42 * k, 26 * k, h);
  }
  ly.relief(2.2, 0.35);
  return ly;
}

function paintWoodPlank(S, rng) {
  const ly = new Layer(S);
  const planks = 6, ph = S / planks;
  for (let y = 0; y < S; y++) {
    const p = Math.floor(y / ph), lyy = y - p * ph;
    const tint = 0.85 + hash2(p, 1, 5) * 0.3;
    for (let x = 0; x < S; x++) {
      const u = x / S, v = y / S;
      const gap = lyy < 2 || lyy > ph - 2;
      const k = woodGrain(u + hash2(p, 2, 9), v, tint);
      const hh = gap ? 0.1 : 0.7 + 0.2 * nz(FA, u, v, 8);
      ly.set(x, y, gap ? 35 : 118 * k, gap ? 24 : 78 * k, gap ? 16 : 48 * k, hh);
    }
  }
  // nails
  for (let p = 0; p < planks; p++) for (const nx of [0.1, 0.9]) {
    const cx = Math.floor(nx * S + rng.range(-3, 3)), cy = Math.floor(p * ph + ph / 2);
    for (let dy = -2; dy <= 2; dy++) for (let dx = -2; dx <= 2; dx++) if (dx * dx + dy * dy <= 4) ly.set((cx + dx + S) % S, (cy + dy + S) % S, 50, 45, 42, 0.8);
  }
  ly.relief(0.8, 0.2);
  return ly;
}

// cyclic random breakpoints across [0,S)
function cyclicCuts(rng, S, n, jitter) {
  const cuts = []; const w = S / n;
  for (let i = 0; i < n; i++) cuts.push(i * w + rng.range(-jitter, jitter) * w);
  return cuts;
}
function cellIn(cuts, x, S) {
  for (let i = 0; i < cuts.length; i++) {
    const a = cuts[i], b = i + 1 < cuts.length ? cuts[i + 1] : cuts[0] + S;
    let xx = x; if (xx < cuts[0]) xx += S;
    if (xx >= a && xx < b) return { i, d: Math.min(xx - a, b - xx), w: b - a };
  }
  return { i: 0, d: 0, w: 1 };
}

function paintStonePave(S, rng) {
  const ly = new Layer(S);
  const rows = 5, rh = S / rows;
  const rowCuts = []; for (let r = 0; r < rows; r++) rowCuts.push(cyclicCuts(rng, S, rng.int(2, 4), 0.12));
  for (let y = 0; y < S; y++) {
    const r = Math.floor(y / rh), lyy = y - r * rh;
    for (let x = 0; x < S; x++) {
      const u = x / S, v = y / S;
      const c = cellIn(rowCuts[r], x, S);
      const d = Math.min(c.d, lyy, rh - lyy);
      const id = hash2(c.i, r, 41);
      const wear = nz(FA, u, v, 2), fine = nz(FC, u, v, 10);
      const gapW = 2.5 + nz(FB, u, v, 6) * 3;
      let cr, cg, cb, h;
      if (d < gapW) { cr = 96; cg = 88; cb = 76; h = 0.15; }
      else {
        const base = mix(148, 174, id), warm = 10 + hash2(c.i, r, 3) * 18;
        const k = 0.88 + 0.16 * wear + 0.06 * fine;
        cr = (base + warm) * k; cg = (base - 2 + warm * 0.55) * k; cb = (base - 16) * k;
        const edge = sat((d - gapW) / 10);
        h = 0.45 + 0.4 * edge + 0.1 * wear;
        const polish = sat((wear - 0.6) * 3); cr += polish * 14; cg += polish * 12; cb += polish * 10; // foot-polished
      }
      ly.set(x, y, cr, cg, cb, h);
    }
  }
  ly.relief(0.7, 0.3);
  return ly;
}

function paintBrickPave(S) {
  const ly = new Layer(S);
  const blocks = 8, bs = S / blocks; // 2 bricks per block, basket weave
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
    const u = x / S, v = y / S;
    const bx = Math.floor(x / bs), by = Math.floor(y / bs);
    const lx = x - bx * bs, lyy = y - by * bs;
    const horiz = (bx + by) % 2 === 0;
    const a = horiz ? lyy : lx, b = horiz ? lx : lyy;
    const half = a < bs / 2 ? 0 : 1;
    const la = a - half * bs / 2;
    const d = Math.min(la, bs / 2 - la, b, bs - b);
    const id = hash2(bx * 2 + half, by, 77);
    const grain = nz(FA, u, v, 6), wear = nz(FB, u, v, 2);
    let r, g, bb, h;
    if (d < 1.6 + nz(FC, u, v, 8) * 1.5) { r = 120; g = 104; bb = 88; h = 0.15; }
    else {
      const k = (0.86 + 0.18 * grain) * (0.86 + 0.24 * id);
      r = 150 * k; g = 96 * k; bb = 74 * k;
      const dust = sat((wear - 0.25) * 1.5); r = mix(r, 158, dust * 0.55); g = mix(g, 136, dust * 0.55); bb = mix(bb, 114, dust * 0.55);
      h = 0.6 + 0.3 * sat(d / 4);
    }
    ly.set(x, y, r, g, bb, h);
  }
  ly.relief(0.8, 0.25);
  return ly;
}

function paintStoneBlock(S, rng) {
  const ly = new Layer(S);
  const rows = 4, rh = S / rows;
  const rowCuts = []; for (let r = 0; r < rows; r++) rowCuts.push(cyclicCuts(rng, S, 2, 0.15).map((c) => c + (r % 2) * S / 4));
  for (let y = 0; y < S; y++) {
    const r = Math.floor(y / rh), lyy = y - r * rh;
    for (let x = 0; x < S; x++) {
      const u = x / S, v = y / S;
      const c = cellIn(rowCuts[r].map((q) => q % S).sort((a, b) => a - b), x, S);
      const d = Math.min(c.d, lyy, rh - lyy);
      const id = hash2(c.i, r, 13);
      const g1 = nz(FA, u, v, 3), g2 = nz(FC, u, v, 16);
      let cr, cg, cb, h;
      if (d < 2.5) { cr = 60; cg = 58; cb = 52; h = 0.1; }
      else {
        const k = (0.78 + 0.25 * g1 + 0.1 * g2) * (0.9 + id * 0.2);
        cr = 128 * k; cg = 124 * k; cb = 112 * k;
        const lichen = sat((nz(FB, u, v, 4) - 0.72) * 5); cr = mix(cr, 110, lichen * 0.6); cg = mix(cg, 118, lichen * 0.6); cb = mix(cb, 80, lichen * 0.6);
        const chisel = Math.sin((x + y * 0.3) * 0.9) * 0.03;
        h = 0.55 + 0.35 * sat((d - 2.5) / 6) + chisel + g2 * 0.05;
      }
      ly.set(x, y, cr, cg, cb, h);
    }
  }
  ly.relief(0.8, 0.3);
  return ly;
}

function paintTin(S) {
  const ly = new Layer(S);
  const ridges = 24;
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
    const u = x / S, v = y / S;
    const ph = (u * ridges) % 1;
    const wave = Math.sin(ph * Math.PI * 2);
    const shade = 0.78 + 0.28 * Math.cos(ph * Math.PI * 2 - 0.8);
    let r = 150, g = 154, b = 158;
    const rustMask = sat((nz(FA, u, v, 2) * 0.7 + nz(FC, u, v, 8) * 0.3 - 0.42) * 3.2);
    const streak = sat((nz(FB, u * 1, v * 0.0625, 8) - 0.5) * 3) * 0.7;
    const rust = sat(rustMask + streak * (1 - ph) * 0.5);
    const rr = mix(150, 96, nz(FB, u, v, 6)), rg = mix(78, 46, nz(FB, u, v, 6)), rb = mix(40, 28, nz(FA, u, v, 6));
    r = mix(r, rr, rust); g = mix(g, rg, rust); b = mix(b, rb, rust);
    r *= shade; g *= shade; b *= shade;
    // sheet overlap seam
    const seam = Math.abs(((v * 2) % 1) - 0.0) < 0.012 ? 0.6 : 1;
    ly.set(x, y, r * seam, g * seam, b * seam, 0.5 + 0.45 * wave);
  }
  return ly;
}

function paintTiles(S) {
  const ly = new Layer(S);
  const rows = 10, cols = 12, rh = S / rows, cw = S / cols;
  for (let y = 0; y < S; y++) {
    const r = Math.floor(y / rh), lyy = (y - r * rh) / rh;
    const off = (r % 2) * cw / 2;
    for (let x = 0; x < S; x++) {
      const u = x / S, v = y / S;
      const xx = (x + off) % S, c = Math.floor(xx / cw), lx = (xx - c * cw) / cw - 0.5;
      const id = hash2(c, r, 23);
      const edgeY = 0.82 + 0.16 * Math.sqrt(Math.max(0, 1 - (lx * 2) ** 2));
      const inTile = lyy < edgeY;
      const curve = Math.cos(lx * Math.PI);
      let k = (0.7 + 0.35 * curve) * (0.86 + id * 0.28) * (0.85 + 0.2 * nz(FA, u, v, 6));
      if (!inTile) k *= 0.35;
      k *= 0.7 + 0.3 * lyy;
      let cr = 150 * k, cg = 72 * k, cb = 48 * k;
      const moss = sat((nz(FB, u, v, 3) - 0.68) * 4);
      cr = mix(cr, 72, moss * 0.7); cg = mix(cg, 82, moss * 0.7); cb = mix(cb, 44, moss * 0.7);
      ly.set(x, y, cr, cg, cb, inTile ? 0.4 + 0.5 * curve * lyy : 0.1);
    }
  }
  ly.relief(0.6, 0.2);
  return ly;
}

function paintShutter(S) {
  const ly = new Layer(S);
  const ribs = 34;
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
    const u = x / S, v = y / S;
    const ph = (v * ribs) % 1;
    const shade = 0.75 + 0.3 * Math.sin(ph * Math.PI);
    let r = 205, g = 205, b = 200;
    const scratch = nz(FC, u * 0.06, v, 16);
    const rust = sat((nz(FA, u, v, 3) - 0.68) * 4) + sat((v - 0.88) * 6) * nz(FB, u, v, 8);
    r = mix(r, 120, rust); g = mix(g, 70, rust); b = mix(b, 40, rust);
    const k = shade * (0.9 + 0.1 * scratch);
    let rr = r * k, gg = g * k, bb = b * k;
    // bottom bar + lock
    if (v > 0.93) { rr *= 0.7; gg *= 0.7; bb *= 0.7; }
    if (v > 0.9 && v < 0.96 && Math.abs(u - 0.5) < 0.03) { rr = 60; gg = 60; bb = 60; }
    // side rails
    if (u < 0.02 || u > 0.98) { rr *= 0.55; gg *= 0.55; bb *= 0.55; }
    ly.set(x, y, rr, gg, bb, 0.4 + 0.5 * Math.sin(ph * Math.PI));
  }
  return ly;
}

function paintAsphalt(S, rng) {
  const ly = new Layer(S);
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
    const u = x / S, v = y / S;
    const sp = hash2(x, y, 99);
    const big = nz(FA, u, v, 1), mid = nz(FB, u, v, 4);
    let k = 0.85 + 0.2 * mid + (sp > 0.93 ? 0.25 : sp < 0.05 ? -0.2 : 0);
    let r = 74 * k, g = 72 * k, b = 70 * k;
    const dust = sat((big - 0.45) * 2);
    r = mix(r, 122, dust * 0.5); g = mix(g, 110, dust * 0.5); b = mix(b, 94, dust * 0.5);
    const patch = sat((nz(FC, u, v, 2) - 0.75) * 8);
    r = mix(r, 52, patch); g = mix(g, 52, patch); b = mix(b, 54, patch);
    ly.set(x, y, r, g, b, 0.5 + 0.2 * mid + (sp > 0.93 ? 0.2 : 0));
  }
  const cv = canvas(S), c = cv.getContext('2d', { willReadFrequently: true });
  c.strokeStyle = 'rgba(30,30,30,0.7)'; c.lineWidth = Math.max(1, S / 300);
  for (let n = 0; n < 5; n++) {
    let px = rng.range(S * 0.15, S * 0.85), py = rng.range(S * 0.15, S * 0.85), a = rng.range(0, 6.3);
    c.beginPath(); c.moveTo(px, py);
    for (let s = 0; s < 14; s++) { a += rng.range(-0.8, 0.8); px = Math.min(S - 5, Math.max(5, px + Math.cos(a) * S / 40)); py = Math.min(S - 5, Math.max(5, py + Math.sin(a) * S / 40)); c.lineTo(px, py); }
    c.stroke();
  }
  ly.overlayCanvas(cv, -0.3);
  return ly;
}

function paintConcrete(S) {
  const ly = new Layer(S);
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
    const u = x / S, v = y / S;
    const a = nz(FA, u, v, 2), b2 = nz(FC, u, v, 12), st = sat((nz(FB, u, v * 0.0625, 4) - 0.55) * 3);
    const k = 0.84 + 0.18 * a + 0.08 * b2 - st * 0.18;
    const line = (v * 4) % 1 < 0.006 ? 0.82 : 1;
    ly.set(x, y, 158 * k * line, 154 * k * line, 146 * k * line, 0.5 + 0.2 * b2);
  }
  return ly;
}

function paintGround(S, grassy) {
  const ly = new Layer(S);
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
    const u = x / S, v = y / S;
    const a = nz(FA, u, v, 2), b2 = nz(FB, u, v, 8), c2 = nz(FC, u, v, 16);
    const peb = hash2(x >> 2, y >> 2, 5) > 0.96 ? 1 : 0;
    let r = 122, g = 100, b = 74;
    const k = 0.82 + 0.22 * a + 0.1 * c2;
    r *= k; g *= k; b *= k;
    const gm = grassy ? sat((a * 0.6 + b2 * 0.4 - 0.25) * 2.5) : sat((a * 0.5 + b2 * 0.5 - 0.68) * 4);
    const gr = mix(70, 104, c2), gg = mix(98, 128, c2), gb = mix(42, 56, c2);
    r = mix(r, gr, gm); g = mix(g, gg, gm); b = mix(b, gb, gm);
    if (peb && gm < 0.5) { r = 150; g = 142; b = 130; }
    ly.set(x, y, r, g, b, 0.4 + 0.3 * b2 + gm * 0.2 * c2 + peb * 0.3);
  }
  ly.relief(0.5, 0.2);
  return ly;
}

function paintWhitewash(S, arcs) {
  const ly = new Layer(S);
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
    const u = x / S, v = y / S;
    const a = nz(FA, u, v, 2), b2 = nz(FC, u, v, 10);
    const drip = sat((nz(FB, u, v * 0.0625, 10) - 0.62) * 3);
    const k = 0.95 + 0.05 * a - drip * 0.1;
    ly.set(x, y, 214 * k, 210 * k, 200 * k, 0.5 + 0.1 * b2 + 0.1 * a);
  }
  if (arcs) {
    // saffron water arcs thrown onto the dome (repeats around it)
    const cv = canvas(S), c = cv.getContext('2d', { willReadFrequently: true });
    c.lineCap = 'round';
    for (let i = 0; i < 4; i++) {
      const cx = (i + 0.5) * S / 4;
      for (let j = 0; j < 3; j++) {
        c.strokeStyle = `rgba(${225 - j * 10},${150 + j * 10},${40 + j * 8},${0.75 - j * 0.15})`;
        c.lineWidth = S / 60 - j * S / 300;
        c.beginPath(); c.arc(cx, S * 0.15 + j * S * 0.05, S * 0.18, Math.PI * 0.15, Math.PI * 0.85); c.stroke();
      }
    }
    ly.overlayCanvas(cv, 0.05);
  }
  return ly;
}

function paintGold(S) {
  const ly = new Layer(S);
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
    const u = x / S, v = y / S;
    const ham = nz(FC, u, v, 12), a = nz(FA, u, v, 2);
    const k = 0.75 + 0.3 * ham + 0.1 * a;
    const tarn = sat((nz(FB, u, v, 3) - 0.7) * 3);
    ly.set(x, y, mix(200, 110, tarn) * k, mix(150, 92, tarn) * k, mix(62, 46, tarn) * k, 0.5 + 0.3 * ham);
  }
  return ly;
}

const DEV_FONT = "'Noto Sans Devanagari','Nirmala UI','Kohinoor Devanagari','Devanagari Sangam MN','Mangal',sans-serif";
function paintSigns(S, rng) {
  const ly = new Layer(S);
  const cv = canvas(S), c = cv.getContext('2d', { willReadFrequently: true });
  const signs = [
    { bg: '#c8281e', fg: '#fff3c4', ne: 'किराना पसल', en: 'KIRANA PASAL' },
    { bg: '#1d5c8f', fg: '#ffffff', ne: 'मोमो सेन्टर', en: 'MOMO CENTER' },
    { bg: '#f2c230', fg: '#5a1a0a', ne: 'चिया घर', en: 'CHIYA GHAR' },
    { bg: '#2f7a3a', fg: '#ffffff', ne: 'कपडा पसल', en: 'KAPADA PASAL' },
  ];
  const h = S / 4; // 4 signs stacked vertically, each full width (wide boards)
  signs.forEach((s, i) => {
    const y0 = i * h;
    c.fillStyle = s.bg; c.fillRect(0, y0, S, h);
    c.strokeStyle = 'rgba(0,0,0,0.35)'; c.lineWidth = S / 64; c.strokeRect(S / 64, y0 + S / 64, S - S / 32, h - S / 32);
    c.fillStyle = s.fg; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.font = `bold ${Math.floor(h * 0.42)}px ${DEV_FONT}`;
    c.fillText(s.ne, S / 2, y0 + h * 0.4);
    c.font = `bold ${Math.floor(h * 0.18)}px Arial, sans-serif`;
    c.fillText(s.en, S / 2, y0 + h * 0.78);
  });
  // weather it
  const d = c.getImageData(0, 0, S, S).data;
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
    const i = (y * S + x) * 4, u = x / S, v = y / S;
    const k = 0.82 + 0.2 * nz(FA, u, v, 3) - sat((nz(FB, u, v * 0.0625, 8) - 0.6) * 2) * 0.2;
    ly.set(x, y, d[i] * k, d[i + 1] * k, d[i + 2] * k, 0.5);
  }
  return ly;
}

function paintFlagPrint(S) {
  const ly = new Layer(S);
  const cv = canvas(S), c = cv.getContext('2d', { willReadFrequently: true });
  c.fillStyle = '#fff'; c.fillRect(0, 0, S, S);
  c.fillStyle = 'rgba(20,20,20,0.55)';
  // block-printed rows of marks (abstract, not real script) + a central emblem
  for (let r = 0; r < 10; r++) for (let k = 0; k < 18; k++) {
    if (r > 2 && r < 7 && k > 5 && k < 12) continue;
    c.fillRect(S * 0.08 + k * S * 0.047, S * 0.08 + r * S * 0.085, S * 0.03, S * 0.03 * (0.6 + ((r * 7 + k * 3) % 5) / 8));
  }
  c.beginPath(); c.arc(S / 2, S / 2, S * 0.14, 0, Math.PI * 2); c.lineWidth = S / 50; c.strokeStyle = 'rgba(20,20,20,0.6)'; c.stroke();
  c.beginPath(); c.arc(S / 2, S / 2, S * 0.06, 0, Math.PI * 2); c.fill();
  const d = c.getImageData(0, 0, S, S).data;
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
    const i = (y * S + x) * 4, k = 0.9 + 0.1 * nz(FC, x / S, y / S, 8);
    ly.set(x, y, d[i] * k, d[i + 1] * k, d[i + 2] * k, 0.5);
  }
  return ly;
}

function paintCloth(S) {
  const ly = new Layer(S);
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
    const weave = ((x >> 1) + (y >> 1)) % 2 ? 0.94 : 1.0;
    const k = weave * (0.9 + 0.1 * nz(FA, x / S, y / S, 4));
    ly.set(x, y, 235 * k, 232 * k, 225 * k, 0.5 + (weave - 0.97));
  }
  return ly;
}

let cached = null;
export function buildTextures(size = 512, renderer) {
  if (cached && cached.size === size) return cached;
  const t0 = performance.now();
  FA = makeField(1); FB = makeField(2, 8, 4); FC = makeField(3, 16, 3);
  const rng = makeRng(2024);
  const painters = {
    brick: () => paintBrick(size, false), brickOld: () => paintBrick(size, true), plaster: () => paintPlaster(size, rng),
    woodCarved: () => paintWoodCarved(size), woodPlank: () => paintWoodPlank(size, rng), stonePave: () => paintStonePave(size, rng),
    brickPave: () => paintBrickPave(size), stoneBlock: () => paintStoneBlock(size, rng), tin: () => paintTin(size),
    tiles: () => paintTiles(size), shutter: () => paintShutter(size), asphalt: () => paintAsphalt(size, rng),
    concrete: () => paintConcrete(size), ground: () => paintGround(size, false), whitewash: () => paintWhitewash(size, false),
    gold: () => paintGold(size), signs: () => paintSigns(size, rng), flagPrint: () => paintFlagPrint(size), cloth: () => paintCloth(size),
    domeArcs: () => paintWhitewash(size, true), grass: () => paintGround(size, true),
  };
  const data = new Uint8Array(size * size * 4 * LAYERS.length);
  LAYERS.forEach((name, i) => painters[name]().toBytes(data, i * size * size * 4));
  const tex = new THREE.DataArrayTexture(data, size, size, LAYERS.length);
  tex.format = THREE.RGBAFormat;
  tex.type = THREE.UnsignedByteType;
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.minFilter = THREE.LinearMipmapLinearFilter;
  tex.magFilter = THREE.LinearFilter;
  tex.generateMipmaps = true;
  tex.anisotropy = renderer ? Math.min(8, renderer.capabilities.getMaxAnisotropy()) : 4;
  tex.needsUpdate = true;
  cached = { tex, size, ms: performance.now() - t0 };
  return cached;
}

// Small standalone canvas textures used by characters and UI.
export function makeDhakaTexture() {
  const S = 128, cv = canvas(S), c = cv.getContext('2d', { willReadFrequently: true });
  // dhaka cloth: bold diamonds in red, navy, green, saffron and black on cream
  c.fillStyle = '#e8dcc4'; c.fillRect(0, 0, S, S);
  const cols = ['#b5172b', '#1b2f6b', '#0f6b3c', '#d98a1c', '#111111', '#b5172b'];
  for (let y = 0; y < S; y += 16) for (let x = 0; x < S; x += 16) {
    const k = ((x / 16) * 3 + (y / 16) * 5) % 6;
    c.fillStyle = cols[k];
    c.beginPath(); c.moveTo(x + 8, y); c.lineTo(x + 16, y + 8); c.lineTo(x + 8, y + 16); c.lineTo(x, y + 8); c.fill();
    c.fillStyle = cols[(k + 2) % 6]; c.beginPath(); c.moveTo(x + 8, y + 4); c.lineTo(x + 12, y + 8); c.lineTo(x + 8, y + 12); c.lineTo(x + 4, y + 8); c.fill();
  }
  const tex = new THREE.CanvasTexture(cv);
  tex.colorSpace = THREE.SRGBColorSpace; tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  return tex;
}
export function makeGlowTexture(inner = 'rgba(255,220,150,1)', outer = 'rgba(255,140,40,0)') {
  const S = 64, cv = canvas(S), c = cv.getContext('2d', { willReadFrequently: true });
  const g = c.createRadialGradient(S / 2, S / 2, 0, S / 2, S / 2, S / 2);
  g.addColorStop(0, inner); g.addColorStop(0.25, 'rgba(255,180,90,0.55)'); g.addColorStop(1, outer);
  c.fillStyle = g; c.fillRect(0, 0, S, S);
  const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}
