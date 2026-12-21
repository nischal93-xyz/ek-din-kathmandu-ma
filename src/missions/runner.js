// Mission runner: walks through MISSIONS step by step, shows the objective and marker, waits for the
// player to reach the target and press E, runs the step's script, advances the clock and saves.
import * as THREE from 'three';
import { Marker } from './marker.js';
import { MISSIONS } from './missions.js';
import { t } from '../core/i18n.js';

export class MissionRunner {
  constructor(game) {
    this.game = game;
    this.marker = new Marker(game);
    this.busy = false;
    this.missions = MISSIONS;
    this.v = new THREE.Vector3();
    this.v2 = new THREE.Vector3();
  }
  get mission() { return this.missions[this.game.state.s.mission]; }
  get step() { return this.mission?.steps[this.game.state.s.step]; }
  // start or resume from the saved mission/step
  async start() {
    const g = this.game, s = g.state.s;
    const st = this.step;
    if (!st) return this.enter();
    if (s.player && st.target && !st.noResumePos) g.player.teleport(s.player.x, s.player.z, s.player.yaw);
    else if (st.resumeAt) { const r = st.resumeAt(g); g.player.teleport(r.x, r.z, r.yaw ?? 0); }
    this.enter();
  }
  enter() {
    const g = this.game, st = this.step;
    if (!st) {
      // the end of the day: free roam at night (the summary was shown by the last step)
      g.hud.setObjective(g.state.s.finished ? 'obj_free' : null); this.marker.set(null);
      return;
    }
    if (st.onEnter) st.onEnter(g, this);
    g.hud.setObjective(st.obj || null);
    const tg = this.target();
    this.marker.set(tg && !tg.hideMarker ? tg : null);
    g.events.emit('objective', { mission: g.state.s.mission, step: g.state.s.step, target: tg });
    if (!tg) this.runStep();
  }
  target() {
    const st = this.step;
    if (!st || !st.target) return null;
    return typeof st.target === 'function' ? st.target(this.game) : st.target;
  }
  async runStep() {
    const g = this.game, st = this.step;
    if (this.busy || !st) return;
    this.busy = true;
    this.marker.set(null);
    g.hud.setPrompt(null);
    try {
      await st.run(g, this);
    } catch (e) {
      console.error(e);
    }
    this.busy = false;
    this.advance(st);
  }
  advance(st) {
    const g = this.game, s = g.state.s;
    if (st.hourAfter) g.state.setHour(Math.max(s.hour, st.hourAfter));
    s.step++;
    if (s.step >= this.mission.steps.length) {
      s.mission++; s.step = 0;
    }
    if (s.mission >= this.missions.length) s.finished = true;
    this.save();
    g.input.pressed.clear();
    this.enter();
  }
  save() {
    const g = this.game, p = g.player;
    const st = this.step;
    // only remember the position when the player is free in the city
    const free = !p.scripted && !p.riding && p.pos.y > -10;
    g.state.save({ player: free && st?.target ? { x: p.pos.x, z: p.pos.z, yaw: p.yaw } : null });
  }
  update(dt) {
    const g = this.game, st = this.step;
    this.marker.update(dt);
    if (this.busy || !st || g.paused) return;
    // the clock runs while you walk around, but never past the next scene
    if (st.hourMax && g.state.s.hour < st.hourMax) g.state.setHour(Math.min(st.hourMax, g.state.s.hour + dt / 80));
    const tg = this.target();
    if (!tg) return;
    const p = g.player.pos;
    const d = Math.hypot(p.x - tg.x, p.z - tg.z);
    const near = d < (tg.r ?? 2.2) && Math.abs(p.y - (tg.y ?? p.y)) < 2;
    g.hud.setPrompt(near ? t(st.prompt || 'prompt_go') : null);
    if (near && (g.input.hit('KeyE', 'Enter') || st.auto)) this.runStep();
    // occasional autosave of the position
    this._saveT = (this._saveT || 0) + dt;
    if (this._saveT > 5) { this._saveT = 0; this.save(); }
  }

  // ---------- helpers used by the mission scripts ----------
  async scene(fn) {
    // fade out, set up, fade in
    const g = this.game;
    await g.hud.fade(true);
    await fn();
    await g.wait(0.15);
    await g.hud.fade(false);
  }
  freePlayer(x, z, yaw) {
    const g = this.game, p = g.player;
    p.scripted = false; p.riding = false; p.char.visible = true; p.char.state.action = 'auto';
    g.interior.setActive(false);
    p.teleport(x, z, yaw);
    g.cam.follow(); g.cam.snap();
    g.hud.letterbox(false);
  }
  posePlayer(pos, yaw, action) {
    const p = this.game.player;
    p.scripted = true; p.char.visible = true;
    p.pos.copy(pos); p.yaw = yaw; p.char.yaw = yaw; p.char.state.action = action; p.char.state.speed = 0;
  }
  shot(pos, look, fov) { this.game.cam.setShot(pos, look, 0, fov); this.game.cam.update(0.016, true); }
  moment(id) {
    const g = this.game;
    if (g.state.addMoment(id)) { g.hud.toast(t('moment_new'), t('mo_' + id), 3400); g.audio?.play('moment'); }
  }
  reward(khusi, msgKey) {
    const g = this.game;
    if (khusi) g.state.addKhusi(khusi);
    if (msgKey) g.hud.toast('', t(msgKey));
  }
}
