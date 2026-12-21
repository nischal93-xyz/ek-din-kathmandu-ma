// Third-person player: camera-relative movement, run, step-up, gravity, collision, footstep events.
import * as THREE from 'three';
import { dampAngle, damp } from '../core/util.js';
import { randomColors } from '../npc/rig.js';
import { makeRng } from '../core/rng.js';

const WALK = 2.0, RUN = 5.4, RADIUS = 0.32;

export class Player {
  constructor(game) {
    this.game = game;
    const colors = randomColors('player', makeRng(5), { skin: '#b07a58', hair: '#16110e' });
    this.char = game.crowd.add({ outfit: 'player', colors, scale: 1.0, name: 'player', props: ['cup'] });
    this.char.alwaysDraw = true;
    this.char.flags.cup = false;
    this.pos = this.char.pos;
    this.vel = new THREE.Vector3();
    this.yaw = 0;
    this.speed = 0;
    this.vy = 0;
    this.grounded = true;
    this.locked = false;
    this.stepPhase = 0;
    this.onRoof = false;
    this._dir = new THREE.Vector3();
  }
  teleport(x, z, yaw = this.yaw, y) {
    const c = this.game.collision;
    this.pos.set(x, y ?? c.groundAt(x, z, 100, 0), z);
    if (y === undefined) this.pos.y = c.groundAt(x, z, 50, 0);
    this.yaw = yaw; this.char.yaw = yaw; this.speed = 0; this.vy = 0;
    this.game.cam?.snap();
  }
  update(dt) {
    const g = this.game, inp = g.input, c = g.collision;
    const st = this.char.state;
    // in cutscenes and indoor scenes the mission script places and poses the player
    if (this.scripted) { this.speed = 0; this.char.yaw = this.yaw; return; }
    let mv = { x: 0, y: 0 };
    if (!this.locked && !g.paused) mv = inp.moveVec;
    const running = inp.running;
    const mag = Math.min(1, Math.hypot(mv.x, mv.y));
    const target = mag > 0.05 ? (running ? RUN : WALK) * (mag > 0.6 || running ? 1 : 0.55 + mag * 0.45) : 0;
    this.speed = damp(this.speed, target, target > this.speed ? 8 : 10, dt);
    if (mag > 0.05) {
      const camYaw = g.cam.yaw;
      // camera forward on the ground plane
      const fx = -Math.sin(camYaw), fz = -Math.cos(camYaw);
      const rx = Math.cos(camYaw), rz = -Math.sin(camYaw);
      const dx = fx * mv.y + rx * mv.x, dz = fz * mv.y + rz * mv.x;
      const want = Math.atan2(dx, dz);
      this.yaw = dampAngle(this.yaw, want, 12, dt);
      this._dir.set(dx, 0, dz).normalize();
    }
    if (this.speed > 0.01) {
      const step = this.speed * dt;
      const nx = this.pos.x + Math.sin(this.yaw) * step, nz = this.pos.z + Math.cos(this.yaw) * step;
      const p = { x: nx, z: nz };
      c.resolve(p, RADIUS, this.pos.y, 1.7, 0.6);
      this.pos.x = p.x; this.pos.z = p.z;
    }
    // ground + gravity
    const gy = c.groundAt(this.pos.x, this.pos.z, this.pos.y, 0.6);
    if (gy >= this.pos.y - 0.02) { this.pos.y = damp(this.pos.y, gy, 25, dt); if (Math.abs(this.pos.y - gy) < 0.01) this.pos.y = gy; this.vy = 0; this.grounded = true; }
    else { this.vy -= 22 * dt; this.pos.y = Math.max(gy, this.pos.y + this.vy * dt); this.grounded = this.pos.y <= gy + 0.01; }
    // animation
    const stride = this.speed > 3 ? 2.6 : 1.45;
    const prev = st.phase;
    st.phase += (this.speed / stride) * Math.PI * 2 * dt;
    st.speed = this.speed;
    if (!this.locked) st.action = 'auto';
    if (this.speed > 0.3 && Math.floor(prev / Math.PI) !== Math.floor(st.phase / Math.PI)) g.events.emit('footstep', { run: this.speed > 3, surface: this.surface() });
    this.char.yaw = this.yaw;
  }
  surface() {
    const { x, z } = this.pos;
    if (Math.abs(z - 48) < 5 || Math.abs(z + 97) < 5 || Math.abs(x + 72) < 5 || Math.abs(x - 72) < 5) return 'road';
    if (this.pos.y > 2) return 'roof';
    return 'stone';
  }
}
