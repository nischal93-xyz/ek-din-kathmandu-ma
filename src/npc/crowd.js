// Instanced crowd renderer: every body part type is ONE InstancedMesh shared by all characters
// (player, family, pedestrians). ~25 draw calls for everybody, however many people there are.
import * as THREE from 'three';
import { makePartGeometries, JOINTS, outfitParts, newPose, computePose } from './rig.js';
import { makeDhakaTexture } from '../world/textures.js';

const _q = new THREE.Quaternion(), _e = new THREE.Euler(0, 0, 0, 'YXZ'), _v = new THREE.Vector3(), _s = new THREE.Vector3(1, 1, 1);
const _m = new THREE.Matrix4(), ZERO = new THREE.Matrix4().makeScale(0, 0, 0);
const OPTIONAL = { tika: 'tika', garland: 'garland', topi: 'topi', cup: 'cup', bag: 'bag', madal: 'madal' };

export class Crowd {
  constructor(scene, maxChars = 120) {
    this.scene = scene;
    this.G = makePartGeometries();
    this.max = maxChars;
    this.chars = [];
    this.meshes = {};
    this.cap = {};
    this.used = {};
    const base = new THREE.MeshStandardMaterial({ roughness: 0.82, metalness: 0 });
    const topi = new THREE.MeshStandardMaterial({ roughness: 0.9, map: makeDhakaTexture() });
    const gar = new THREE.MeshStandardMaterial({ roughness: 0.7, emissive: 0x401000, emissiveIntensity: 0.4 });
    const perChar = { upperArm: 2, foreArm: 2, hand: 2, thigh: 2, shin: 2, foot: 2 };
    for (const key in this.G) {
      const cap = maxChars * (perChar[key] || 1);
      const mat = key === 'topi' ? topi : key === 'garland' ? gar : base;
      const im = new THREE.InstancedMesh(this.G[key], mat, cap);
      im.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
      im.castShadow = !['eyes', 'brows', 'mouth', 'tika', 'nose'].includes(key);
      im.receiveShadow = true;
      im.frustumCulled = false;
      im.count = 0;
      im.name = 'crowd-' + key;
      for (let i = 0; i < cap; i++) im.setMatrixAt(i, ZERO);
      im.setColorAt(0, new THREE.Color(1, 1, 1));
      scene.add(im);
      this.meshes[key] = im; this.cap[key] = cap; this.used[key] = 0;
    }
    this.jw = JOINTS.map(() => new THREE.Matrix4());
    this.time = 0;
    this.cullDist = 95;
    this.camPos = new THREE.Vector3();
  }
  add({ outfit = 'jacketM', colors, scale = 1, width = 1, props = [], name = '' }) {
    const parts = outfitParts(outfit, props.map((p) => [p, p === 'madal' ? 'spine' : 'haR', 'prop']));
    const c = {
      name, outfit, colors, scale, width, pos: new THREE.Vector3(), yaw: 0, visible: true, alwaysDraw: false,
      state: { phase: 0, speed: 0, action: 'auto', seed: Math.random() * 10 },
      pose: newPose(), slots: [], flags: { tika: false, garland: false, cup: props.includes('cup'), bag: props.includes('bag'), madal: props.includes('madal'), topi: outfit === 'daura' },
      tilt: 0, pitch: 0, roll: 0,
    };
    for (const [key, joint, slot] of parts) {
      if (this.used[key] >= this.cap[key]) continue;
      const idx = this.used[key]++;
      const mesh = this.meshes[key];
      mesh.count = Math.max(mesh.count, idx + 1);
      const col = new THREE.Color(colors[slot] || '#ff00ff');
      mesh.setColorAt(idx, col);
      if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
      c.slots.push({ key, joint: JOINTS.findIndex((j) => j[0] === joint), idx, opt: OPTIONAL[key] });
    }
    this.chars.push(c);
    return c;
  }
  update(dt, camera) {
    this.time += dt;
    this.camPos.copy(camera.position);
    const jw = this.jw;
    for (const c of this.chars) {
      const far = !c.alwaysDraw && c.pos.distanceToSquared(this.camPos) > this.cullDist * this.cullDist;
      // a body right in front of the lens (camera squeezed by a wall, or a passer-by walking through a
      // cut-scene shot) fills the screen with one flat colour, so it is hidden, as most games do
      const dx = c.pos.x - this.camPos.x, dz = c.pos.z - this.camPos.z, dy = this.camPos.y - c.pos.y;
      const inLens = dx * dx + dz * dz < 1.05 * 1.05 && dy > -0.3 && dy < 2.1 * (c.scale || 1);
      if (!c.visible || far || inLens) {
        if (!c._hidden) { for (const s of c.slots) this.meshes[s.key].setMatrixAt(s.idx, ZERO); c._hidden = true; }
        continue;
      }
      c._hidden = false;
      c.state.swingK = c.swingK; c.state.tilt = c.tilt;
      const pose = computePose(c.pose, c.state, this.time);
      for (let i = 0; i < JOINTS.length; i++) {
        const off = JOINTS[i][2];
        const r = pose.rot[i];
        if (i === 0) {
          _e.set(r[0] + c.pitch, c.yaw + r[1], r[2] + c.roll);
          _q.setFromEuler(_e);
          _s.set(c.scale * c.width, c.scale, c.scale * c.width);
          jw[0].compose(c.pos, _q, _s);
          continue;
        }
        _e.set(r[0], r[1], r[2]);
        _q.setFromEuler(_e);
        _v.set(off[0], off[1] + (i === 1 ? pose.lift : 0), off[2]);
        _s.set(1, 1, 1);
        _m.compose(_v, _q, _s);
        jw[i].multiplyMatrices(jw[JOINTS[i][3]], _m);
      }
      for (const s of c.slots) {
        const m = this.meshes[s.key];
        if (s.opt && !c.flags[s.opt]) m.setMatrixAt(s.idx, ZERO);
        else m.setMatrixAt(s.idx, jw[s.joint]);
      }
    }
    for (const k in this.meshes) this.meshes[k].instanceMatrix.needsUpdate = true;
  }
}
// parent index cache
for (const j of JOINTS) j.push(JOINTS.findIndex((q) => q[0] === j[1]));
