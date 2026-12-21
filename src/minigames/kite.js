// Mission 5: rooftop kite fight (changa chet!). Steer your kite in the sky with A/D (or ◀ ▶),
// pull the string (W / hold PULL) to climb and to cut: when your string crosses a rival's string,
// pulling hard saws through it. Cut three kites before the time runs out.
import * as THREE from 'three';
import { MiniGame, stars } from './base.js';
import { el } from '../core/util.js';
import { t, num } from '../core/i18n.js';

function kiteGeo() {
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute([0, 1, 0, -0.8, 0, 0, 0, -1.1, 0, 0.8, 0, 0, -0.15, -1.1, 0.01, 0.15, -1.1, 0.01, 0, -1.75, 0.01], 3));
  g.setIndex([0, 1, 2, 0, 2, 3, 4, 5, 6]);
  g.computeVertexNormals();
  return g;
}
function segCross(a, b, c, d) {
  // 2D segment intersection in the x-y plane; returns parameter along a-b or -1
  const r = { x: b.x - a.x, y: b.y - a.y }, s = { x: d.x - c.x, y: d.y - c.y };
  const den = r.x * s.y - r.y * s.x;
  if (Math.abs(den) < 1e-6) return -1;
  const u = ((c.x - a.x) * s.y - (c.y - a.y) * s.x) / den, v = ((c.x - a.x) * r.y - (c.y - a.y) * r.x) / den;
  return u > 0 && u < 1 && v > 0 && v < 1 ? u : -1;
}

export class KiteGame extends MiniGame {
  // roof: {x, y, z} where the player stands; facing: direction (unit vec) towards the sky in front
  constructor(game, roof, facing) { super(game, 'mg_kite'); this.roof = roof; this.facing = facing; }
  play() {
    return this.run(() => {
      const g = this.game;
      this.open({ buttons: [
        { label: 'kt_left', down: () => (this.steer = -1), up: () => this.steer === -1 && (this.steer = 0) },
        { label: 'kt_pull', cls: 'red', down: () => (this.pulling = true), up: () => (this.pulling = false) },
        { label: 'kt_right', down: () => (this.steer = 1), up: () => this.steer === 1 && (this.steer = 0) },
      ] });
      this.shout = el('div', 'mb-caption', ''); this.root.appendChild(this.shout);
      this.steer = 0; this.pulling = false; this.time = 45; this.cuts = 0; this.lost = 0;
      // a frame in the sky: u = right, v = up, origin 40 m in front of the roof
      const f = this.facing.clone().setY(0).normalize();
      this.right = new THREE.Vector3(-f.z, 0, f.x);
      this.origin = new THREE.Vector3(this.roof.x + f.x * 42, 0, this.roof.z + f.z * 42);
      const mat = new THREE.MeshStandardMaterial({ side: THREE.DoubleSide, roughness: 0.6, vertexColors: false });
      this.group = new THREE.Group(); g.scene.add(this.group);
      const mk = (col, size) => { const m = new THREE.Mesh(kiteGeo(), mat.clone()); m.material.color.set(col); m.scale.setScalar(size); this.group.add(m); return m; };
      this.me = { u: 0, v: 26, vu: 0, vv: 0, mesh: mk('#ffd23f', 1.4), anchor: new THREE.Vector3(this.roof.x, this.roof.y + 1.4, this.roof.z) };
      const cols = ['#e63946', '#3a86ff', '#2a9d8f', '#ff006e', '#8ac926'];
      this.rivals = [];
      for (let i = 0; i < 5; i++) {
        const side = i % 2 ? 1 : -1;
        const a = new THREE.Vector3(this.origin.x + this.right.x * side * (18 + i * 4) - f.x * 30, this.roof.y + 2 + i, this.origin.z + this.right.z * side * (18 + i * 4) - f.z * 30);
        this.rivals.push({ mesh: mk(cols[i], 1.3), anchor: a, ph: i * 1.7, cu: side * (6 + i * 3), cv: 24 + (i % 3) * 7, u: side * (6 + i * 3), v: 24 + (i % 3) * 7, alive: i < 3, cut: 0, fall: null, saw: 0 });
      }
      this.reserve = this.rivals.slice(3);
      const lg = new THREE.BufferGeometry();
      lg.setAttribute('position', new THREE.Float32BufferAttribute(new Float32Array(6 * 2 * 3 * 10), 3));
      this.lines = new THREE.LineSegments(lg, new THREE.LineBasicMaterial({ color: 0xf8f0e0 }));
      this.lines.frustumCulled = false; this.group.add(this.lines);
      this.camPos = new THREE.Vector3(this.roof.x - f.x * 3.5 + this.right.x * 1.2, this.roof.y + 2.2, this.roof.z - f.z * 3.5 + this.right.z * 1.2);
      this.wp = new THREE.Vector3();
    });
  }
  world(u, v, out = new THREE.Vector3()) { return out.set(this.origin.x + this.right.x * u, this.roof.y + v, this.origin.z + this.right.z * u); }
  tick(dt) {
    const g = this.game, inp = g.input, me = this.me;
    this.time -= dt;
    let steer = this.steer, pull = this.pulling;
    if (inp.down('KeyA', 'ArrowLeft')) steer = -1;
    if (inp.down('KeyD', 'ArrowRight')) steer = 1;
    if (inp.down('KeyW', 'ArrowUp', 'Space')) pull = true;
    // autoplay: chase the nearest live rival and pull when strings cross
    if (this.auto) {
      const r = this.rivals.find((k) => k.alive);
      if (r) { steer = Math.sign(r.u - me.u + 4) * (Math.abs(r.u - me.u + 4) > 1 ? 1 : 0); pull = me.v < r.v + 4 || r.saw > 0; }
    }
    const wind = Math.sin(g.time * 0.7) * 2 + Math.sin(g.time * 1.9) * 0.8;
    me.vu += (steer * 14 + wind - me.vu * 1.5) * dt;
    me.vv += ((pull ? 9 : -5) - me.vv * 1.2) * dt;
    me.u = Math.max(-30, Math.min(30, me.u + me.vu * dt));
    if (!Number.isFinite(me.u + me.v + me.vu + me.vv)) { me.u = 0; me.v = 26; me.vu = me.vv = 0; }
    me.v = Math.max(10, Math.min(52, me.v + me.vv * dt));
    // rivals swoop around
    for (const k of this.rivals) {
      if (k.fall) { k.fall.v -= dt * 3; k.u += dt * 4; k.v += k.fall.v * dt; if (k.v < -5) k.fall = null; continue; }
      if (!k.alive) continue;
      const tt = g.time * 0.6 + k.ph;
      k.u = k.cu + Math.sin(tt) * 9 + Math.sin(tt * 2.3) * 3;
      k.v = k.cv + Math.cos(tt * 0.8) * 7;
    }
    // string crossing: saw through while pulling
    const a = this.me.anchor, kp = this.world(me.u, me.v);
    const A = { x: 0, y: a.y }, B = { x: me.u, y: kp.y };
    // project anchors into the u-v plane: our anchor is at u = 0 (under the camera); rivals' anchors to the sides
    let crossing = false;
    for (const k of this.rivals) {
      if (!k.alive) continue;
      const au = (k.anchor.x - this.origin.x) * this.right.x + (k.anchor.z - this.origin.z) * this.right.z;
      const C = { x: au, y: k.anchor.y }, D = { x: k.u, y: this.roof.y + k.v };
      const u = segCross(A, B, C, D);
      if (u > 0.35) {
        crossing = true;
        k.saw += dt * (pull ? 1.2 : 0.15);
        if (!pull) this.tangle = (this.tangle || 0) + dt;
        if (k.saw > 0.9) {
          k.alive = false; k.fall = { v: 2 }; this.cuts++;
          g.audio?.play('cut'); g.audio?.play('cheer');
          this.say(t('kt_cut'));
          const next = this.reserve.shift(); if (next) next.alive = true;
        }
      } else k.saw = Math.max(0, k.saw - dt * 0.5);
    }
    if ((this.tangle || 0) > 2.5) { this.tangle = 0; this.lost++; this.say(t('kt_lost')); g.audio?.play('soft-fail'); me.v = 18; me.u = 0; }
    if (crossing && pull && Math.random() < dt * 8) g.audio?.play('tick');
    // draw
    const tmp = this.wp;
    const place = (k, mesh) => {
      this.world(k.u, k.v, tmp); mesh.position.copy(tmp);
      mesh.lookAt(this.camPos); mesh.rotateZ(Math.sin(g.time * 3 + (k.ph || 0)) * 0.15);
      mesh.visible = k === me || k.alive || !!k.fall;
    };
    place(me, me.mesh);
    for (const k of this.rivals) place(k, k.mesh);
    const P = this.lines.geometry.attributes.position.array;
    let i = 0;
    const line = (from, to, sag, show) => {
      for (let s = 0; s < 10; s++) for (const q of [s / 10, (s + 1) / 10]) {
        P[i++] = show ? from.x + (to.x - from.x) * q : 0; P[i++] = show ? from.y + (to.y - from.y) * q - sag * 4 * q * (1 - q) : -999; P[i++] = show ? from.z + (to.z - from.z) * q : 0;
      }
    };
    line(me.anchor, me.mesh.position, 3, true);
    for (const k of this.rivals) line(k.anchor, k.mesh.position, 4, k.alive);
    this.lines.geometry.attributes.position.needsUpdate = true;
    g.cam.setShot(this.camPos, this.world(me.u * 0.6, me.v * 0.8, new THREE.Vector3()), 0.25, 62);
    g.player.char.state.action = 'kite';
    g.player.yaw = Math.atan2(this.facing.x, this.facing.z);
    this.setInfo(`✂ ${num(this.cuts)} · ⏱ ${num(Math.max(0, Math.ceil(this.time)))}`);
    if (this.cuts >= 3 || this.time <= 0) {
      const score = Math.min(1, this.cuts / 3) * (1 - Math.min(0.4, this.lost * 0.15));
      this.finish({ score, stars: stars(score), cuts: this.cuts });
    }
  }
  say(text) { this.shout.textContent = text; this.shout.style.opacity = 1; clearTimeout(this._st); this._st = setTimeout(() => (this.shout.style.opacity = 0), 1500); }
  close() { clearTimeout(this._st); this.group?.removeFromParent(); super.close(); }
}
