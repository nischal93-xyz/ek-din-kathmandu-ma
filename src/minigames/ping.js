// Mission 5: the bamboo ping swing. Pump (Space / tap) as the swing passes the bottom moving
// forward, to swing higher. Reach the marigold garland tied high up to win.
import * as THREE from 'three';
import { MiniGame, stars } from './base.js';
import { el } from '../core/util.js';
import { t, num } from '../core/i18n.js';

export class PingGame extends MiniGame {
  constructor(game) { super(game, 'mg_ping'); }
  play() {
    return this.run(() => {
      const g = this.game, p = g.festival.ping;
      this.open({ buttons: [{ label: 'pg_pump', down: () => this.pump() }], meter: true });
      this.p = p; p.driven = true; p.angle = 0.05; p.vel = 0;
      this.time = 40; this.best = 0; this.good = 0; this.pumps = 0;
      this.goal = 1.05; // radians of swing amplitude to touch the garland
      this.keys = (e) => { if (e.code === 'Space' || e.code === 'KeyE') { e.preventDefault(); this.pump(); } };
      addEventListener('keydown', this.keys);
      this.fb = el('div', 'mb-caption', ''); this.root.appendChild(this.fb);
      const side = new THREE.Vector3(Math.cos(0), 0, -Math.sin(0));
      this.camPos = new THREE.Vector3(p.x + side.z * 0 + 0, p.H * 0.45, p.z + 11);
      this.look = new THREE.Vector3(p.x, p.H * 0.5, p.z);
      this.autoCd = 0;
    });
  }
  pump() {
    const p = this.p;
    if (this.cd > 0) return;
    this.cd = 0.35; this.pumps++;
    // good timing: near the bottom of the arc (fast), pushing along the motion
    const bottom = Math.abs(p.angle) < 0.22;
    if (bottom) { p.vel += Math.sign(p.vel || 1) * 0.55; this.good++; this.game.audio?.play('whoosh'); this.say(t('good')); }
    else { p.vel *= 0.92; this.game.audio?.play('soft-fail'); this.say(t('pg_bad')); }
  }
  tick(dt) {
    const g = this.game, p = this.p;
    this.time -= dt; this.cd = (this.cd || 0) - dt;
    // pendulum
    const L = p.ropeL || 6;
    p.vel += (-9.8 / L) * Math.sin(p.angle) * dt;
    p.vel *= Math.exp(-0.08 * dt);
    p.angle += p.vel * dt;
    const amp = Math.abs(p.angle);
    this.best = Math.max(this.best, amp);
    if (this.auto) { this.autoCd -= dt; if (this.autoCd <= 0 && Math.abs(p.angle) < 0.15) { this.pump(); this.autoCd = 0.5; } }
    // the player rides the seat
    const ch = g.player.char;
    const seatY = p.H - L * Math.cos(p.angle), seatX = p.x + L * Math.sin(p.angle);
    ch.pos.set(seatX, seatY - 0.05, p.z);
    ch.yaw = Math.PI / 2; ch.pitch = 0; ch.roll = 0;
    ch.state.action = 'stand-swing'; ch.swingK = Math.max(0, Math.cos(p.angle * 3));
    g.player.yaw = Math.PI / 2;
    this.look.set(p.x, p.H * 0.45, p.z);
    g.cam.setShot(this.camPos, this.look, 0.3, 60);
    this.setMeter(this.best / this.goal);
    this.setInfo(`⏱ ${num(Math.max(0, Math.ceil(this.time)))}`);
    if (this.best >= this.goal || this.time <= 0) {
      p.driven = false; ch.roll = 0;
      const score = Math.min(1, this.best / this.goal);
      if (this.best >= this.goal) { g.audio?.play('smallbell'); g.audio?.play('cheer'); }
      this.finish({ score, stars: stars(score), touched: this.best >= this.goal });
    }
  }
  say(s) { this.fb.textContent = s; this.fb.style.opacity = 1; clearTimeout(this._st); this._st = setTimeout(() => (this.fb.style.opacity = 0), 600); }
  close() { removeEventListener('keydown', this.keys); clearTimeout(this._st); super.close(); }
}
