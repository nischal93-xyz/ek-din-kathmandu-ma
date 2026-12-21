// Multi-tier Newari pagoda on a stepped plinth, with carved struts, bells and a golden pinnacle.
import * as THREE from 'three';
import { MeshBuilder } from './meshBuilder.js';
import { L } from './textures.js';
import { trs } from './batching.js';

const WOOD = new THREE.Color(0.9, 0.8, 0.75);

export function bellGeometry() {
  const b = new MeshBuilder();
  b.lathe(0, -0.32, 0, [[0.0, 0.0], [0.13, 0.01], [0.12, 0.08], [0.09, 0.22], [0.05, 0.3], [0.0, 0.32]], 8, L.gold, '#e8c070');
  b.box(0, -0.34, 0, 0.03, 0.12, 0.03, { layer: L.gold, color: '#c49a50' });
  b.box(0, 0, 0, 0.02, 0.06, 0.02, { layer: L.gold, color: '#c49a50' });
  return b.build();
}

function lion(b, x, z, ry, s = 1) {
  b.pushTRS(x, 0, z, ry, s);
  const c = '#c9c2b4';
  b.box(0, 0, 0, 0.7, 0.35, 1.0, { layer: L.stoneBlock, color: c });          // pedestal
  b.box(0, 0.35, -0.1, 0.5, 0.45, 0.6, { layer: L.stoneBlock, color: c });    // haunch
  b.box(0, 0.6, 0.15, 0.45, 0.6, 0.35, { layer: L.stoneBlock, color: c });    // chest
  b.box(0, 1.1, 0.22, 0.5, 0.42, 0.42, { layer: L.stoneBlock, color: c });    // head
  b.box(0, 1.15, 0.45, 0.3, 0.2, 0.12, { layer: L.stoneBlock, color: '#b8b0a2' }); // snout
  b.box(0, 1.45, 0.14, 0.56, 0.12, 0.36, { layer: L.stoneBlock, color: '#b8b0a2' }); // mane curls
  b.box(-0.14, 0.35, 0.3, 0.12, 0.3, 0.14, { layer: L.stoneBlock, color: c });
  b.box(0.14, 0.35, 0.3, 0.12, 0.3, 0.14, { layer: L.stoneBlock, color: c });
  b.pop();
}

// struts around one tier: from wall (half size hw at height y0) out to the roof underside
function struts(b, hw, y0, out, h) {
  const per = Math.max(3, Math.round((hw * 2) / 0.9));
  for (let side = 0; side < 4; side++) {
    const ry = side * Math.PI / 2;
    b.pushTRS(0, 0, 0, ry);
    for (let k = 0; k < per; k++) {
      const x = -hw + 0.35 + (k * (hw * 2 - 0.7)) / (per - 1);
      const ang = Math.atan2(out, h);
      b.push(new THREE.Matrix4().makeTranslation(x, y0, hw).multiply(new THREE.Matrix4().makeRotationX(ang)));
      b.box(0, 0, 0.06, 0.16, Math.hypot(out, h), 0.12, { layer: L.woodCarved, color: k % 2 ? WOOD : new THREE.Color(0.95, 0.7, 0.55) });
      b.pop();
    }
    b.pop();
  }
}

export function buildTemple(ctx, cx, cz, opts = {}) {
  const b = new MeshBuilder();
  const steps = opts.steps ?? 7, base = opts.base ?? 15, stepH = 0.55, inset = 0.6;
  const scale = opts.scale ?? 1;
  b.pushTRS(cx, 0, cz, 0, 1);
  // plinth
  for (let i = 0; i < steps; i++) {
    const s = base - i * inset * 2;
    b.box(0, i * stepH, 0, s, stepH, s, { layers: { side: L.brickOld, top: L.brickPave }, color: i % 2 ? '#e6d8cc' : '#ffffff', ao: 0.15, skip: 'u' });
    ctx.collision.add(cx - s / 2, cz - s / 2, cx + s / 2, cz + s / 2, (i + 1) * stepH, -1, 'plinth');
  }
  const top = steps * stepH;
  const lions = opts.lions ?? true;
  if (lions) for (let i = 0; i < Math.min(steps, 5); i += 2) {
    const s = base - i * inset * 2;
    for (const sx of [-1, 1]) {
      b.pushTRS(0, i * stepH + stepH, 0, 0);
      lion(b, sx * 1.9, s / 2 - 0.55, 0, 0.75 * scale);
      b.pop();
      ctx.collision.add(cx + sx * 1.9 - 0.35, cz + s / 2 - 1.05, cx + sx * 1.9 + 0.35, cz + s / 2 - 0.05, i * stepH + stepH + 1.2, -1, 'lion');
    }
  }
  b.pop();

  // tiers
  b.pushTRS(cx, top, cz, 0, scale);
  const tiers = opts.tiers ?? [
    { body: 5.6, h: 3.4, roofW: 10.6, roofTop: 5.0, roofH: 2.0 },
    { body: 4.4, h: 2.1, roofW: 8.4, roofTop: 3.6, roofH: 1.7 },
    { body: 3.2, h: 1.9, roofW: 6.4, roofTop: 0.9, roofH: 2.3 },
  ];
  let y = 0;
  const bells = [];
  tiers.forEach((t, i) => {
    // body: ground tier has a wooden colonnade + carved doors
    b.box(0, y, 0, t.body, t.h, t.body, { layer: i === 0 ? L.brick : L.brickOld, color: i === 0 ? '#ffffff' : '#e8d0c0', ao: 0.25 });
    if (i === 0) {
      for (let side = 0; side < 4; side++) {
        b.pushTRS(0, 0, 0, side * Math.PI / 2);
        // carved doors (3 per side)
        for (let k = -1; k <= 1; k++) {
          b.box(k * 1.5, 0, t.body / 2 + 0.03, 1.0, 2.3, 0.08, { layer: L.woodCarved, color: '#e0c8b8' });
          b.box(k * 1.5, 2.3, t.body / 2 + 0.05, 1.3, 0.25, 0.14, { layer: L.woodCarved, color: WOOD });
        }
        // torana (carved tympanum) over middle door
        b.quad([-0.9, 2.55, t.body / 2 + 0.12], [1.8, 0, 0], [0, 0.75, 0], L.gold, '#f0c060', { normal: [0, 0, 1] });
        // pillars
        for (let k = 0; k < 5; k++) b.box(-t.body / 2 - 0.3 + k * ((t.body + 0.6) / 4), 0, t.body / 2 + 0.55, 0.22, t.h, 0.22, { layer: L.woodCarved, color: WOOD });
        b.box(0, t.h - 0.3, t.body / 2 + 0.55, t.body + 0.9, 0.3, 0.3, { layer: L.woodCarved, color: WOOD });
        b.pop();
      }
      // colonnade floor
      b.box(0, 0, 0, t.body + 1.6, 0.12, t.body + 1.6, { layer: L.stoneBlock, color: '#ffffff' });
    } else {
      for (let side = 0; side < 4; side++) {
        b.pushTRS(0, 0, 0, side * Math.PI / 2);
        b.box(0, y + 0.4, t.body / 2 + 0.03, t.body * 0.6, t.h * 0.55, 0.1, { layer: L.woodCarved, color: WOOD });
        b.pop();
      }
    }
    const ry = y + t.h;
    // carved beam band
    b.box(0, ry - 0.35, 0, t.body + 0.25, 0.35, t.body + 0.25, { layer: L.woodCarved, color: WOOD });
    // roof
    const eave = ry - 0.15;
    b.frustum(0, eave, 0, t.roofW, t.roofW, t.roofTop, t.roofTop, t.roofH, L.tiles, i === tiers.length - 1 ? '#f2d6c0' : '#ffffff', { underside: true, cap: i < tiers.length - 1 });
    // copper/gold edge trim
    b.box(0, eave - 0.12, 0, t.roofW + 0.08, 0.14, t.roofW + 0.08, { layer: L.gold, color: '#d0a050', skip: 'tu' });
    struts(b, t.body / 2 + 0.1, ry - 2.1 * (i === 0 ? 1 : 0.8), (t.roofW - t.body) / 2 - 0.4, 2.0 * (i === 0 ? 1 : 0.8));
    // bells along the eave edges + corner "wings"
    const hw = t.roofW / 2;
    for (let side = 0; side < 4; side++) {
      const a = side * Math.PI / 2;
      const n = Math.max(4, Math.round(t.roofW / 1.0));
      for (let k = 0; k <= n; k++) {
        const u = -hw + (k * 2 * hw) / n;
        const lx = Math.cos(a) * u - Math.sin(a) * hw, lz = Math.sin(a) * u + Math.cos(a) * hw;
        bells.push([lx, eave - 0.18, lz]);
      }
      // corner upturn ornament
      const cxr = Math.cos(a) * hw - Math.sin(a) * hw, czr = Math.sin(a) * hw + Math.cos(a) * hw;
      b.push(new THREE.Matrix4().makeTranslation(cxr, eave, czr).multiply(new THREE.Matrix4().makeRotationY(-a - Math.PI / 4)).multiply(new THREE.Matrix4().makeRotationX(-0.7)));
      b.box(0, 0, 0, 0.14, 0.6, 0.06, { layer: L.gold, color: '#e0b060' });
      b.pop();
    }
    y = eave + t.roofH * (i < tiers.length - 1 ? 0.55 : 1);
    if (i < tiers.length - 1) y = eave + t.roofH - 0.1;
  });
  // golden pinnacle (gajur)
  const gy = y - 0.05;
  b.lathe(0, gy, 0, [[0.6, 0], [0.75, 0.15], [0.55, 0.35], [0.3, 0.5], [0.45, 0.75], [0.25, 1.0], [0.12, 1.4], [0.22, 1.6], [0.05, 2.1], [0, 2.2]], 12, L.gold, '#ffe0a0');
  // pataka: golden ribbon hanging from the top tier to the first roof
  b.quad([-0.25, 3.0, tiers[0].body / 2 + 1.25], [0.5, 0, 0], [0, gy - 3.3, -1.0], L.gold, '#f0c868');
  b.pop();

  const mesh = new THREE.Mesh(b.build(), ctx.mat.world);
  mesh.castShadow = mesh.receiveShadow = true; mesh.name = 'temple';
  ctx.scene.add(mesh);
  for (const p of bells) {
    const m = trs(cx + p[0] * scale, top + p[1] * scale, cz + p[2] * scale, 0, scale);
    ctx.inst.add('bell', m, null);
  }
  const t0 = tiers[0];
  const hw0 = (t0.body + 1.6) / 2 * scale;
  ctx.collision.add(cx - hw0 + 0.6, cz - hw0 + 0.6, cx + hw0 - 0.6, cz + hw0 - 0.6, top + 30, top - 1, 'temple');
  return { top, height: y * scale + top + 2.2, mesh };
}
