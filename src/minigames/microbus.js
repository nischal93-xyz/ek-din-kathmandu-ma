// Mission 2: standing in a crowded microbus. Keep your balance through turns, potholes and sudden
// stops (A/D, arrows, or the on-screen buttons) while the bus drives round the ring road to Asan.
import * as THREE from 'three';
import { MiniGame, stars } from './base.js';
import { el } from '../core/util.js';
import { t, num } from '../core/i18n.js';

export class MicrobusGame extends MiniGame {
  constructor(game, bus, stopS) { super(game, 'mg_bus'); this.bus = bus; this.stopS = stopS; }
  play() {
    return this.run(() => {
      const g = this.game;
      this.open({ buttons: [
        { label: 'mb_left', down: () => (this.push = -1), up: () => this.push === -1 && (this.push = 0) },
        { label: 'mb_right', down: () => (this.push = 1), up: () => this.push === 1 && (this.push = 0) },
      ] });
      // balance bar with a little standing person
      this.bar = el('div', 'mb-bar', '<div class="mb-zone"></div><div class="mb-man">🧍</div>');
      this.root.appendChild(this.bar);
      this.man = this.bar.querySelector('.mb-man');
      this.caption = el('div', 'mb-caption', '');
      this.root.appendChild(this.caption);
      this.lean = 0; this.vel = 0; this.push = 0; this.stumbles = 0; this.time = 0; this.lastYaw = this.bus.yaw;
      this.nextBump = 3; this.nextBrake = 9; this.nextShout = 1.5; this.shoutI = 0; this.brakeT = 0;
      this.bus.claimed = true; this.bus.hold = false; this.bus.v0 = 11; this.bus.stopAt = this.stopS;
      this.started = false;
      this.camPos = new THREE.Vector3(); this.camLook = new THREE.Vector3();
    });
  }
  tick(dt) {
    const g = this.game, bus = this.bus, inp = g.input;
    this.time += dt;
    // forces: centrifugal from turning, random potholes, sudden brakes
    let yr = bus.yaw - this.lastYaw; yr = Math.atan2(Math.sin(yr), Math.cos(yr)); this.lastYaw = bus.yaw;
    const turn = dt > 0 ? (yr / dt) * bus.v : 0;
    let f = -turn * 0.16;
    this.nextBump -= dt;
    if (this.nextBump <= 0 && bus.v > 3) { this.vel += (Math.random() < 0.5 ? -1 : 1) * (1.6 + Math.random()); this.nextBump = 2.2 + Math.random() * 2.5; g.audio?.play('bump'); this.flashCaption(t('mb_pothole')); }
    this.nextBrake -= dt;
    if (this.nextBrake <= 0 && bus.v > 6 && this.time > 6) { this.brakeT = 1.1; this.nextBrake = 8 + Math.random() * 5; g.audio?.play('brake'); this.flashCaption(t('mb_brake')); this.vel += (Math.random() < 0.5 ? -1 : 1) * 2.4; }
    if (this.brakeT > 0) { this.brakeT -= dt; bus.hold = this.brakeT > 0.3; if (this.brakeT <= 0) bus.hold = false; }
    this.nextShout -= dt;
    if (this.nextShout <= 0) { this.flashCaption(t('mb_shout_' + (this.shoutI++ % 4)), 2.2); this.nextShout = 7 + Math.random() * 4; }
    // player correction
    let push = this.push;
    if (inp.down('KeyA', 'ArrowLeft')) push = -1;
    if (inp.down('KeyD', 'ArrowRight')) push = 1;
    if (this.auto) push = Math.abs(this.lean) > 0.15 || Math.abs(this.vel) > 0.4 ? -Math.sign(this.lean + this.vel * 0.3) : 0;
    // a wobbly pendulum: the lean grows on its own unless you correct it
    this.vel += (f + this.lean * 1.2 + push * 2.6) * dt;
    this.vel *= Math.exp(-1.6 * dt);
    this.lean += this.vel * dt;
    if (Math.abs(this.lean) > 1) {
      this.stumbles++; this.lean = 0; this.vel = 0;
      g.audio?.play('soft-fail');
      this.flashCaption(t('mb_stumble'), 1.6);
    }
    this.man.style.left = 50 + this.lean * 45 + '%';
    this.man.style.transform = `translateX(-50%) rotate(${this.lean * 35}deg)`;
    this.setInfo(`${t('mb_stumbles')} ${num(this.stumbles)}`);
    // chase camera behind the bus
    const fx = Math.sin(bus.yaw), fz = Math.cos(bus.yaw);
    this.camPos.set(bus.pos.x - fx * 9 + fz * 1.5, 4.2, bus.pos.z - fz * 9 - fx * 1.5);
    this.camLook.set(bus.pos.x + fx * 6, 1.3, bus.pos.z + fz * 6);
    g.cam.setShot(this.camPos, this.camLook, 0.12, 60);
    // keep the player (hidden) with the bus so the world streams around it
    g.player.pos.set(bus.pos.x, 0, bus.pos.z);
    if (bus.v > 1) this.started = true;
    const L = this.game.traffic.lanes[bus.lane].len, d = (((this.stopS - bus.s) % L) + L) % L;
    const arrived = this.started && bus.v < 0.05 && (d < 1.2 || d > L - 1.2);
    if (arrived || this.time > 120) {
      const score = Math.max(0, 1 - this.stumbles * 0.2);
      this.finish({ score, stars: stars(score), stumbles: this.stumbles });
    }
  }
  flashCaption(text, s = 1.2) { this.caption.textContent = text; this.caption.style.opacity = 1; clearTimeout(this._ct); this._ct = setTimeout(() => (this.caption.style.opacity = 0), s * 1000); }
  close() { clearTimeout(this._ct); super.close(); }
}
