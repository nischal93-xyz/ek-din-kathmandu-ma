// Strings of things hanging on a sagging line: prayer flags, marigold garlands, string lights.
import * as THREE from 'three';
import { MeshBuilder } from './meshBuilder.js';
import { L } from './textures.js';

export const FLAG_COLORS = ['#2a5bd7', '#f4f4f0', '#d62b2b', '#2c9a44', '#f2c31b']; // blue, white, red, green, yellow

export function flagGeometry() {
  const b = new MeshBuilder(); b.uvJitter = false;
  b.quad([-0.14, -0.38, 0], [0.28, 0, 0], [0, 0.38, 0], L.flagPrint, '#ffffff', { normal: [0, 0, 1], fit: [0, 1, 1, 0] });
  return b.build();
}

// points along a sagging string from a to b
export function sagPoints(a, b, sag, spacing) {
  const len = a.distanceTo(b);
  const n = Math.max(2, Math.floor(len / spacing));
  const pts = [];
  for (let i = 1; i < n; i++) {
    const t = i / n;
    pts.push(new THREE.Vector3(a.x + (b.x - a.x) * t, a.y + (b.y - a.y) * t - sag * 4 * t * (1 - t), a.z + (b.z - a.z) * t));
  }
  return pts;
}

export class StringSet {
  constructor() { this.lines = []; }
  addLine(a, b, sag) {
    for (let i = 0; i < 12; i++) {
      const t0 = i / 12, t1 = (i + 1) / 12;
      for (const t of [t0, t1]) this.lines.push(a.x + (b.x - a.x) * t, a.y + (b.y - a.y) * t - sag * 4 * t * (1 - t), a.z + (b.z - a.z) * t);
    }
  }
  build(color = 0x2a2420) {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(this.lines, 3));
    return new THREE.LineSegments(g, new THREE.LineBasicMaterial({ color }));
  }
}

// prayer flags along a string: adds instances to the instancer type 'flag'
export function prayerFlags(inst, strings, a, b, sag, spacing = 0.42) {
  strings.addLine(a, b, sag);
  const pts = sagPoints(a, b, sag, spacing);
  const yaw = Math.atan2(b.x - a.x, b.z - a.z) - Math.PI / 2;
  const m = new THREE.Matrix4(), q = new THREE.Quaternion(), s = new THREE.Vector3(1, 1, 1);
  pts.forEach((p, i) => {
    q.setFromEuler(new THREE.Euler(0, yaw, 0));
    m.compose(p, q, s);
    inst.add('flag', m, FLAG_COLORS[i % 5]);
  });
}
