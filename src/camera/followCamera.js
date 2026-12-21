// Third-person follow camera: drag to orbit, wheel to zoom, auto-recentres behind the player,
// and ray-casts against the collision boxes so it never ends up inside a wall.
import * as THREE from 'three';
import { clamp, damp, dampAngle, lerp } from '../core/util.js';

export class FollowCamera {
  constructor(game) {
    this.game = game;
    this.cam = game.camera;
    this.yaw = Math.PI;      // camera sits behind the player (player faces -yaw direction)
    this.pitch = 0.32;
    this.dist = 4.6;
    this.wantDist = 4.6;
    this.curDist = 4.6;
    this.target = new THREE.Vector3();
    this.idle = 0;
    this.mode = 'follow';     // 'follow' | 'shot' | 'free'
    this.shot = null;
    this.sens = 1;
    this._p = new THREE.Vector3(); this._look = new THREE.Vector3();
  }
  snap() { const p = this.game.player; this.target.set(p.pos.x, p.pos.y + 1.55, p.pos.z); this.yaw = p.yaw + Math.PI; this.curDist = this.wantDist; this.update(0.001, true); }
  // Cinematic shot: fixed position looking at a point, blends in over `blend` seconds
  setShot(pos, look, blend = 1.0, fov) { this.mode = 'shot'; this.shot = { pos: pos.clone(), look: look.clone(), t: 0, blend, fov }; this._from = this.cam.position.clone(); this._fromLook = this._lastLook ? this._lastLook.clone() : look.clone(); }
  baseFov() { return this.cam.aspect < 0.8 ? 72 : 58; }
  // cut-scenes are framed for a wide screen; on a tall phone screen widen the view so the
  // same people stay in frame side to side
  shotFov(f) {
    const a = this.cam.aspect;
    if (a >= 1) return f;
    const v = 2 * Math.atan(Math.tan((f * Math.PI) / 360) * 0.95 / a) * (180 / Math.PI);
    return Math.min(90, Math.max(f, v));
  }
  follow() { this.mode = 'follow'; this.shot = null; this.cam.fov = this.baseFov(); this.cam.updateProjectionMatrix(); }
  update(dt, force = false) {
    const g = this.game, inp = g.input, cam = this.cam;
    const look = inp.consumeLook();
    const zoom = inp.consumeZoom();
    if (this.mode === 'shot') {
      const s = this.shot; s.t += dt;
      const k = s.blend <= 0 ? 1 : clamp(s.t / s.blend, 0, 1);
      const e = k * k * (3 - 2 * k);
      cam.position.lerpVectors(this._from, s.pos, e);
      this._look.lerpVectors(this._fromLook, s.look, e);
      cam.lookAt(this._look); this._lastLook = this._look.clone();
      if (s.fov) { cam.fov = lerp(cam.fov, this.shotFov(s.fov), e); cam.updateProjectionMatrix(); }
      return;
    }
    if (g.paused && !force) return;
    if (Math.abs(cam.fov - this.baseFov()) > 0.1) { cam.fov = this.baseFov(); cam.updateProjectionMatrix(); }
    const p = g.player;
    if (Math.abs(look.x) + Math.abs(look.y) > 0) {
      this.yaw -= look.x * 0.0055 * this.sens;
      this.pitch = clamp(this.pitch + look.y * 0.004 * this.sens, -0.35, 1.25);
      this.idle = 0;
    } else this.idle += dt;
    if (zoom) this.wantDist = clamp(this.wantDist + zoom * 0.6, 2.2, 9);
    // gently swing behind the player when walking and the mouse is idle
    if (this.idle > 1.4 && p.speed > 0.5) this.yaw = dampAngle(this.yaw, p.yaw + Math.PI, 1.6, dt);
    const ty = p.pos.y + 1.55;
    this.target.x = damp(this.target.x, p.pos.x, 14, dt); this.target.z = damp(this.target.z, p.pos.z, 14, dt);
    this.target.y = damp(this.target.y, ty, 10, dt);
    if (force) this.target.set(p.pos.x, ty, p.pos.z);
    const cp = Math.cos(this.pitch), sp = Math.sin(this.pitch);
    const dx = Math.sin(this.yaw) * cp, dy = sp, dz = Math.cos(this.yaw) * cp;
    // ray-cast from the head toward the camera
    const t = this.target;
    let hit = g.collision.raycast(t.x, t.y, t.z, dx, dy, dz, this.wantDist + 0.4);
    hit = Math.max(0.6, hit - 0.35);
    const want = Math.min(this.wantDist, hit);
    this.curDist = want < this.curDist ? damp(this.curDist, want, 30, dt) : damp(this.curDist, want, 3, dt);
    if (force) this.curDist = want;
    cam.position.set(t.x + dx * this.curDist, t.y + dy * this.curDist, t.z + dz * this.curDist);
    // never under the ground
    const gy = g.collision.groundAt(cam.position.x, cam.position.z, cam.position.y, 0) + 0.25;
    if (cam.position.y < gy) cam.position.y = gy;
    this._look.set(t.x, t.y - 0.1 + Math.max(0, 0.35 - this.pitch) * 0.6, t.z);
    cam.lookAt(this._look);
    this._lastLook = this._look.clone();
  }
}
