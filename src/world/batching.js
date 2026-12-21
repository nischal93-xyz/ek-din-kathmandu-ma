// Chunked static batches + instanced prop collectors.
import * as THREE from 'three';
import { MeshBuilder } from './meshBuilder.js';

export class ChunkSet {
  constructor(size = 40) { this.size = size; this.map = new Map(); }
  get(x, z, kind = 'w') {
    const k = `${kind}:${Math.floor(x / this.size)},${Math.floor(z / this.size)}`;
    if (!this.map.has(k)) this.map.set(k, { kind, b: new MeshBuilder() });
    return this.map.get(k).b;
  }
  finalize(scene, materials, { castShadow = true, receiveShadow = true } = {}) {
    const meshes = [];
    for (const [k, { kind, b }] of this.map) {
      if (b.count === 0) continue;
      const mesh = new THREE.Mesh(b.build(), materials[kind]);
      mesh.name = 'chunk-' + k; mesh.castShadow = castShadow; mesh.receiveShadow = receiveShadow;
      mesh.matrixAutoUpdate = false; mesh.updateMatrix();
      scene.add(mesh); meshes.push(mesh);
    }
    this.map.clear();
    return meshes;
  }
}

// Collects instances of a prop type, then creates one InstancedMesh for each type.
export class Instancer {
  constructor() { this.types = new Map(); }
  define(name, geometry, material, opts = {}) {
    this.types.set(name, { geometry, material, opts, mats: [], cols: [] });
  }
  add(name, matrix, color) {
    const t = this.types.get(name); if (!t) throw new Error('unknown instance type ' + name);
    t.mats.push(matrix.clone()); t.cols.push(color ? new THREE.Color(color) : null);
    return t.mats.length - 1;
  }
  count(name) { return this.types.get(name)?.mats.length ?? 0; }
  finalize(scene) {
    const out = {};
    for (const [name, t] of this.types) {
      if (!t.mats.length) continue;
      const im = new THREE.InstancedMesh(t.geometry, t.material, t.mats.length);
      im.name = 'inst-' + name;
      const hasCol = t.cols.some((c) => c);
      t.mats.forEach((m, i) => { im.setMatrixAt(i, m); if (hasCol) im.setColorAt(i, t.cols[i] || new THREE.Color(1, 1, 1)); });
      im.instanceMatrix.needsUpdate = true;
      if (im.instanceColor) im.instanceColor.needsUpdate = true;
      im.castShadow = t.opts.castShadow ?? true; im.receiveShadow = t.opts.receiveShadow ?? true;
      im.computeBoundingSphere();
      im.frustumCulled = t.opts.frustumCulled ?? true;
      if (t.opts.renderOrder) im.renderOrder = t.opts.renderOrder;
      scene.add(im); out[name] = im;
    }
    return out;
  }
}

export const M4 = () => new THREE.Matrix4();
const _q = new THREE.Quaternion(), _p = new THREE.Vector3(), _s = new THREE.Vector3(), _up = new THREE.Vector3(0, 1, 0);
export function trs(x, y, z, ry = 0, sx = 1, sy = sx, sz = sx) {
  _q.setFromAxisAngle(_up, ry); _p.set(x, y, z); _s.set(sx, sy, sz);
  return new THREE.Matrix4().compose(_p, _q, _s);
}
