// White stupa with painted eyes, 13-step golden spire and prayer flags.
import * as THREE from 'three';
import { MeshBuilder } from './meshBuilder.js';
import { L } from './textures.js';
import { trs } from './batching.js';
import { prayerFlags } from './flags.js';

function eyesTexture() {
  const S = 512, cv = document.createElement('canvas'); cv.width = cv.height = S;
  const c = cv.getContext('2d', { willReadFrequently: true });
  c.fillStyle = '#f4efe2'; c.fillRect(0, 0, S, S);
  // gold border
  c.fillStyle = '#d4a548'; c.fillRect(0, 0, S, 26); c.fillRect(0, S - 26, S, 26);
  // eyes: gently curved, half-open, looking down with compassion
  const eye = (x) => {
    c.save(); c.translate(x, S * 0.42);
    c.beginPath(); c.moveTo(-95, 0); c.quadraticCurveTo(0, -62, 95, 0); c.quadraticCurveTo(0, 38, -95, 0); c.closePath();
    c.fillStyle = '#ffffff'; c.fill();
    c.lineWidth = 10; c.strokeStyle = '#1a1a1a'; c.stroke();
    c.beginPath(); c.arc(0, -6, 24, 0, Math.PI * 2); c.fillStyle = '#1a1a1a'; c.fill();
    c.beginPath(); c.arc(0, -6, 10, 0, Math.PI * 2); c.fillStyle = '#2a4a8a'; c.fill();
    // brow
    c.beginPath(); c.moveTo(-100, -48); c.quadraticCurveTo(0, -105, 105, -42); c.lineWidth = 12; c.strokeStyle = '#1a1a1a'; c.stroke();
    c.restore();
  };
  eye(S * 0.27); eye(S * 0.73);
  // third eye
  c.save(); c.translate(S / 2, S * 0.2);
  c.beginPath(); c.moveTo(-26, 0); c.quadraticCurveTo(0, -20, 26, 0); c.quadraticCurveTo(0, 14, -26, 0); c.fillStyle = '#1a1a1a'; c.fill();
  c.restore();
  // nose: the Nepali numeral one (unity)
  c.strokeStyle = '#1a1a1a'; c.lineWidth = 14; c.lineCap = 'round';
  c.beginPath(); c.moveTo(S / 2 - 30, S * 0.58); c.bezierCurveTo(S / 2 - 34, S * 0.5, S / 2 + 34, S * 0.5, S / 2 + 18, S * 0.62);
  c.bezierCurveTo(S / 2 + 6, S * 0.7, S / 2 - 10, S * 0.74, S / 2 + 6, S * 0.86); c.stroke();
  const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
  return t;
}

export function buildStupa(ctx, cx, cz) {
  const b = new MeshBuilder();
  b.pushTRS(cx, 0, cz, 0);
  // three square terraces (walkable)
  const terr = [[16, 0.5], [13, 0.5], [10.4, 0.45]];
  let y = 0;
  terr.forEach(([s, h], i) => {
    b.box(0, y, 0, s, h, s, { layers: { side: L.whitewash, top: L.brickPave }, color: i === 0 ? '#f2ede4' : '#ffffff', ao: 0.2, skip: 'u' });
    b.box(0, y + h, 0, s + 0.1, 0.08, s + 0.1, { layer: L.brick, color: '#c06048', skip: 'tu' }); // red band
    ctx.collision.add(cx - s / 2, cz - s / 2, cx + s / 2, cz + s / 2, y + h, -1, 'stupaTerrace');
    y += h;
  });
  // round drum + dome
  const dy = y;
  b.cylinder(0, dy, 0, 4.9, 0.7, 40, L.whitewash, '#ffffff');
  b.lathe(0, dy + 0.7, 0, [[4.9, 0], [4.85, 0.6], [4.6, 1.5], [4.1, 2.4], [3.3, 3.2], [2.2, 3.85], [1.2, 4.15], [0, 4.25]], 40, L.domeArcs, '#ffffff', { fitU: 4, fitV: true });
  const hy = dy + 0.7 + 4.15;
  // harmika (eyes go on its sides, as a separate textured mesh)
  b.box(0, hy, 0, 2.5, 0.25, 2.5, { layer: L.gold, color: '#e8c070' });
  b.box(0, hy + 0.25, 0, 2.2, 1.7, 2.2, { layer: L.whitewash, color: '#ffffff' });
  b.box(0, hy + 1.95, 0, 2.6, 0.22, 2.6, { layer: L.gold, color: '#e8c070' });
  // 13 golden steps of the spire, clearly stepped
  let sy = hy + 2.17;
  for (let i = 0; i < 13; i++) {
    const s = 2.05 - i * 0.115;
    b.frustum(0, sy, 0, s, s, s - 0.08, s - 0.08, 0.2, L.gold, i % 2 ? '#f0c868' : '#e4b458', { cap: true });
    b.box(0, sy + 0.2, 0, s - 0.3, 0.09, s - 0.3, { layer: L.gold, color: '#a07838' });
    sy += 0.29;
  }
  // umbrella + pinnacle
  b.lathe(0, sy, 0, [[0.3, 0], [1.25, 0.25], [1.2, 0.4], [0.25, 0.55]], 16, L.gold, '#f6d27a');
  b.lathe(0, sy + 0.55, 0, [[0.25, 0], [0.32, 0.25], [0.16, 0.6], [0.24, 0.8], [0.04, 1.4], [0, 1.45]], 12, L.gold, '#ffe39a');
  const topY = sy + 1.8;
  // prayer wheels in a row around the lowest terrace
  for (let side = 0; side < 4; side++) for (let k = -5; k <= 5; k++) {
    if (Math.abs(k) < 2) continue;
    const a = side * Math.PI / 2, u = k * 0.65, d = 8.15;
    ctx.inst.add('wheel', trs(cx + Math.cos(a) * u - Math.sin(a) * d, 0.18, cz + Math.sin(a) * u + Math.cos(a) * d, 0), null);
  }
  b.pop();
  const mesh = new THREE.Mesh(b.build(), ctx.mat.world);
  mesh.castShadow = mesh.receiveShadow = true; mesh.name = 'stupa';
  ctx.scene.add(mesh);
  // painted eyes on all four sides of the harmika
  const eyeMat = new THREE.MeshStandardMaterial({ map: eyesTexture(), roughness: 0.85 });
  const eg = new THREE.PlaneGeometry(2.2, 1.7);
  const eyes = new THREE.InstancedMesh(eg, eyeMat, 4);
  for (let i = 0; i < 4; i++) {
    const a = i * Math.PI / 2;
    eyes.setMatrixAt(i, trs(cx + Math.sin(a) * 1.111, hy + 0.25 + 0.85, cz + Math.cos(a) * 1.111, a));
  }
  eyes.receiveShadow = true; ctx.scene.add(eyes);
  ctx.collision.addCircle(cx, cz, 5.0, 40, 'stupaDome');
  // prayer flags from the spire out to the rooftops around the plaza
  const top = new THREE.Vector3(cx, sy + 0.3, cz);
  const n = 14;
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2 + 0.11;
    const r = 15.5;
    const end = new THREE.Vector3(cx + Math.cos(a) * r * 1.1, 9.2 + Math.sin(i * 2.3) * 1.2, cz + Math.sin(a) * r);
    prayerFlags(ctx.inst, ctx.strings, top, end, 1.6);
  }
  return { topY, center: new THREE.Vector3(cx, topY - 1.0, cz), domeY: dy };
}

export function wheelGeometry() {
  const b = new MeshBuilder();
  b.cylinder(0, 0, 0, 0.17, 0.5, 10, L.gold, '#e0b050', { cap: true });
  b.box(0, 0.5, 0, 0.03, 0.15, 0.03, { layer: L.gold, color: '#a08040' });
  return b.build();
}
