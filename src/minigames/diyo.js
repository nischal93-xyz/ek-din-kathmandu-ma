// Mission 6: light the diyos on the doorstep before the evening wind blows them out.
// Click / tap a diyo to light it. When a gust is coming, hold SHIELD (Space) to cup your hands.
// Get all of them burning at once.
import * as THREE from 'three';
import { MiniGame, stars } from './base.js';
import { el } from '../core/util.js';
import { t, num } from '../core/i18n.js';
import { makeGlowTexture } from '../world/textures.js';

export class DiyoGame extends MiniGame {
  // spots: array of THREE.Vector3; cam: {pos, look}
  constructor(game, spots, cam) { super(game, 'mg_diyo'); this.spots = spots; this.camDef = cam; }
  play() {
    return this.run(() => {
      const g = this.game;
      this.open({ buttons: [{ label: 'dy_shield', down: () => (this.shieldBtn = true), up: () => (this.shieldBtn = false) }], meter: true });
      this.warn = el('div', 'mb-caption', ''); this.root.appendChild(this.warn);
      this.group = new THREE.Group(); g.scene.add(this.group);
      const clay = new THREE.MeshStandardMaterial({ color: 0x9a4a28, roughness: 0.9 });
      const cup = new THREE.CylinderGeometry(0.075, 0.045, 0.05, 10);
      const flameMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(4, 2.2, 0.6) });
      const glowMat = new THREE.SpriteMaterial({ map: makeGlowTexture(), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, color: 0xffb060 });
      this.diyos = this.spots.map((p) => {
        const d = new THREE.Mesh(cup, clay); d.position.copy(p).add(new THREE.Vector3(0, 0.025, 0)); d.castShadow = true;
        const f = new THREE.Mesh(new THREE.SphereGeometry(0.022, 6, 5), flameMat); f.scale.set(1, 2, 1); f.position.set(0, 0.06, 0); d.add(f);
        const s = new THREE.Sprite(glowMat); s.scale.set(0.7, 0.7, 0.7); s.position.set(0, 0.08, 0); d.add(s);
        // a bigger invisible hit area for clicking
        const hit = new THREE.Mesh(new THREE.SphereGeometry(0.22, 6, 4), new THREE.MeshBasicMaterial({ visible: false })); d.add(hit);
        this.group.add(d);
        const o = { mesh: d, flame: f, glow: s, hit, lit: false };
        hit.userData.diyo = o;
        return o;
      });
      this.time = 50; this.bestLit = 0; this.nextGust = 5; this.gustIn = -1; this.blown = 0;
      this.ray = new THREE.Raycaster();
      this.onClick = (e) => this.click(e.clientX, e.clientY);
      g.renderer.domElement.addEventListener('pointerdown', this.onClick);
      this.root.addEventListener('pointerdown', (e) => { if (e.target === this.root) this.onClick(e); });
      this.keys = (e) => { if (e.code === 'KeyE') this.lightNext(); };
      addEventListener('keydown', this.keys);
      g.cam.setShot(this.camDef.pos, this.camDef.look, 0, 55);
      this.autoT = 0.6;
      this.update();
    });
  }
  click(x, y) {
    const g = this.game;
    this.ray.setFromCamera(new THREE.Vector2((x / innerWidth) * 2 - 1, -(y / innerHeight) * 2 + 1), g.camera);
    const hits = this.ray.intersectObjects(this.diyos.map((d) => d.hit), false);
    if (hits.length) this.light(hits[0].object.userData.diyo);
  }
  lightNext() { const d = this.diyos.find((x) => !x.lit); if (d) this.light(d); }
  light(d) {
    if (d.lit) return;
    d.lit = true; this.game.audio?.play('match');
    this.update();
  }
  update() { for (const d of this.diyos) { d.flame.visible = d.glow.visible = d.lit; } }
  tick(dt) {
    const g = this.game, inp = g.input;
    this.time -= dt;
    const shield = this.shieldBtn || inp.down('Space') || (this.auto && this.gustIn > 0);
    // gusts: a warning first, then the wind
    this.nextGust -= dt;
    if (this.nextGust <= 0 && this.gustIn < 0) { this.gustIn = 1.2; this.say(t('dy_wind_coming')); }
    if (this.gustIn > 0) {
      this.gustIn -= dt;
      if (this.gustIn <= 0) {
        g.audio?.play('wind');
        g.uniforms.uWind.value = 2.5;
        for (const d of this.diyos) if (d.lit && Math.random() < (shield ? 0.06 : 0.4)) { d.lit = false; this.blown++; g.audio?.play('puff'); }
        this.say(shield ? t('dy_saved') : t('dy_blown'));
        this.update();
        this.gustIn = -1; this.nextGust = 3.5 + Math.random() * 3;
      }
    }
    g.uniforms.uWind.value += (0.5 - g.uniforms.uWind.value) * dt;
    if (this.auto) { this.autoT -= dt; if (this.autoT <= 0 && this.gustIn < 0) { this.lightNext(); this.autoT = 0.35; } }
    const lit = this.diyos.filter((d) => d.lit).length;
    this.bestLit = Math.max(this.bestLit, lit);
    // flicker
    for (const d of this.diyos) if (d.lit) { const k = 1 + Math.sin(g.time * 17 + d.mesh.position.x * 9) * 0.12; d.flame.scale.set(1, 2 * k, 1); d.glow.scale.setScalar(0.7 * k); }
    this.setMeter(lit / this.diyos.length);
    this.setInfo(`🪔 ${num(lit)}/${num(this.diyos.length)} · ⏱ ${num(Math.max(0, Math.ceil(this.time)))}`);
    if (lit === this.diyos.length || this.time <= 0) {
      const score = this.bestLit / this.diyos.length;
      for (const d of this.diyos) d.lit = true;
      this.update();
      g.audio?.play('success');
      this.finish({ score, stars: stars(score) });
    }
  }
  say(s) { this.warn.textContent = s; this.warn.style.opacity = 1; clearTimeout(this._st); this._st = setTimeout(() => (this.warn.style.opacity = 0), 1100); }
  // the lit diyos stay on the doorstep for the rest of the evening
  close() {
    this.game.renderer.domElement.removeEventListener('pointerdown', this.onClick);
    removeEventListener('keydown', this.keys); clearTimeout(this._st);
    super.close();
  }
}
