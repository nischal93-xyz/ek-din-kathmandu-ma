// Time of day -> sun, sky, fog, ambient and exposure. Keyframes are hand-tuned for warm, cinematic light.
import * as THREE from 'three';
import { clamp, smoothstep } from '../core/util.js';

// hour, sunElev(deg), sunColor, sunI, zenith, horizon, hemiSky, hemiGround, hemiI, fogColor, fogDensity, exposure, night, clouds
const K = [
  { h: 5.5, el: -4, sun: [1.0, 0.45, 0.3], si: 0.4, zen: [0.1, 0.14, 0.3], hor: [0.6, 0.42, 0.45], hs: [0.45, 0.5, 0.7], hg: [0.3, 0.25, 0.25], hi: 0.7, fog: [0.55, 0.45, 0.5], fd: 0.0058, exp: 1.0, night: 0.6, cl: 0.45 },
  { h: 6.2, el: 3, sun: [1.0, 0.58, 0.34], si: 1.6, zen: [0.28, 0.38, 0.62], hor: [1.0, 0.7, 0.52], hs: [0.6, 0.62, 0.78], hg: [0.5, 0.38, 0.3], hi: 0.8, fog: [0.94, 0.74, 0.6], fd: 0.0062, exp: 1.0, night: 0.1, cl: 0.45 },
  { h: 7.5, el: 16, sun: [1.0, 0.8, 0.56], si: 2.9, zen: [0.22, 0.45, 0.88], hor: [1.0, 0.86, 0.7], hs: [0.62, 0.7, 0.85], hg: [0.55, 0.45, 0.35], hi: 0.85, fog: [0.95, 0.85, 0.74], fd: 0.0052, exp: 1.0, night: 0, cl: 0.4 },
  { h: 10, el: 42, sun: [1.0, 0.95, 0.86], si: 3.3, zen: [0.16, 0.42, 0.9], hor: [0.72, 0.84, 0.96], hs: [0.62, 0.72, 0.9], hg: [0.55, 0.48, 0.4], hi: 0.85, fog: [0.8, 0.86, 0.93], fd: 0.0042, exp: 0.95, night: 0, cl: 0.5 },
  { h: 12.5, el: 58, sun: [1.0, 0.97, 0.92], si: 3.4, zen: [0.14, 0.38, 0.86], hor: [0.7, 0.82, 0.95], hs: [0.62, 0.72, 0.9], hg: [0.56, 0.5, 0.42], hi: 0.85, fog: [0.78, 0.85, 0.93], fd: 0.004, exp: 0.92, night: 0, cl: 0.55 },
  { h: 15, el: 38, sun: [1.0, 0.92, 0.78], si: 3.2, zen: [0.16, 0.4, 0.84], hor: [0.8, 0.85, 0.92], hs: [0.62, 0.7, 0.86], hg: [0.56, 0.48, 0.4], hi: 0.85, fog: [0.85, 0.85, 0.88], fd: 0.0044, exp: 0.95, night: 0, cl: 0.5 },
  { h: 16.6, el: 16, sun: [1.0, 0.74, 0.46], si: 2.8, zen: [0.32, 0.46, 0.78], hor: [1.0, 0.76, 0.54], hs: [0.6, 0.62, 0.78], hg: [0.56, 0.42, 0.32], hi: 0.8, fog: [0.96, 0.76, 0.6], fd: 0.005, exp: 1.0, night: 0, cl: 0.45 },
  { h: 17.5, el: 4, sun: [1.0, 0.46, 0.18], si: 2.6, zen: [0.3, 0.32, 0.6], hor: [1.0, 0.55, 0.32], hs: [0.55, 0.5, 0.7], hg: [0.5, 0.34, 0.28], hi: 0.75, fog: [0.95, 0.6, 0.45], fd: 0.0058, exp: 1.05, night: 0.15, cl: 0.4 },
  { h: 18.2, el: -3, sun: [0.95, 0.38, 0.3], si: 0.5, zen: [0.16, 0.18, 0.42], hor: [0.75, 0.4, 0.42], hs: [0.4, 0.42, 0.65], hg: [0.3, 0.24, 0.26], hi: 0.7, fog: [0.55, 0.38, 0.45], fd: 0.006, exp: 1.1, night: 0.55, cl: 0.35 },
  { h: 19.0, el: -10, sun: [0.5, 0.6, 1.0], si: 0.28, zen: [0.04, 0.07, 0.2], hor: [0.16, 0.18, 0.36], hs: [0.3, 0.36, 0.62], hg: [0.16, 0.14, 0.2], hi: 0.7, fog: [0.12, 0.14, 0.28], fd: 0.0058, exp: 1.2, night: 0.92, cl: 0.25 },
  { h: 20.0, el: -20, sun: [0.5, 0.6, 1.0], si: 0.26, zen: [0.025, 0.045, 0.14], hor: [0.1, 0.12, 0.27], hs: [0.26, 0.32, 0.58], hg: [0.14, 0.12, 0.18], hi: 0.7, fog: [0.08, 0.1, 0.22], fd: 0.0055, exp: 1.25, night: 1, cl: 0.2 },
  { h: 23.5, el: -30, sun: [0.5, 0.6, 1.0], si: 0.24, zen: [0.02, 0.035, 0.11], hor: [0.08, 0.1, 0.22], hs: [0.24, 0.3, 0.54], hg: [0.12, 0.1, 0.16], hi: 0.65, fog: [0.07, 0.08, 0.19], fd: 0.0055, exp: 1.25, night: 1, cl: 0.2 },
];

function sample(hour) {
  let i = 0; while (i < K.length - 2 && hour > K[i + 1].h) i++;
  const a = K[i], b = K[i + 1];
  const t = smoothstep(0, 1, clamp((hour - a.h) / (b.h - a.h), 0, 1));
  const out = {};
  for (const k in a) {
    if (Array.isArray(a[k])) out[k] = a[k].map((v, j) => v + (b[k][j] - v) * t);
    else out[k] = a[k] + (b[k] - a[k]) * t;
  }
  return out;
}

export class DayCycle {
  constructor(game) {
    this.game = game;
    const { scene } = game;
    this.sun = new THREE.DirectionalLight(0xffffff, 3);
    this.sun.castShadow = true;
    this.sun.shadow.bias = -0.0004; this.sun.shadow.normalBias = 0.035;
    scene.add(this.sun, this.sun.target);
    this.hemi = new THREE.HemisphereLight(0xbcd0ff, 0x806040, 0.8);
    scene.add(this.hemi);
    scene.fog = new THREE.FogExp2(0xc8d4e0, 0.004);
    this.sunDir = new THREE.Vector3();
    this.moonDir = new THREE.Vector3(-0.4, 0.55, 0.35).normalize();
    this.night = 0;
    this.override = null; // interior scenes can override lighting
    this._p = null;
    // environment lighting baked from the sky dome (soft fill light + reflections)
    this.pmrem = new THREE.PMREMGenerator(game.renderer);
    this.envScene = new THREE.Scene();
    const envSky = new THREE.Mesh(new THREE.SphereGeometry(10, 24, 12), game.sky.mesh.material);
    this.envScene.add(envSky);
    this.envHour = -10; this.envRT = null;
  }
  refreshEnv(hour) {
    if (Math.abs(hour - this.envHour) < 0.2 && this.envRT) return;
    this.envHour = hour;
    const old = this.envRT;
    this.envRT = this.pmrem.fromScene(this.envScene, 0, 0.5, 100, { size: 128 });
    this.game.scene.environment = this.envRT.texture;
    if (old) old.dispose();
  }
  setShadowQuality(q) {
    const s = this.sun.shadow;
    s.mapSize.set(q.shadowSize, q.shadowSize);
    s.radius = q.shadowRadius;
    s.blurSamples = 8;
    const r = q.shadowRange;
    Object.assign(s.camera, { left: -r, right: r, top: r, bottom: -r, near: 1, far: 400 });
    s.camera.updateProjectionMatrix();
    this.range = r;
    if (s.map) { s.map.dispose(); s.map = null; }
    this.sun.castShadow = q.shadows;
  }
  update(hour, focus, dt) {
    const p = sample(hour); this._p = p;
    const g = this.game;
    const el = THREE.MathUtils.degToRad(p.el);
    // sun travels east -> south -> west
    const phi = THREE.MathUtils.lerp(0.05, Math.PI - 0.05, clamp((hour - 5.8) / (18.4 - 5.8), 0, 1));
    this.sunDir.set(Math.cos(el) * Math.cos(phi) * 0.9, Math.sin(el), Math.cos(el) * Math.sin(phi) * 0.9 + 0.25).normalize();
    this.night = p.night;
    const lightDir = p.el > -1 ? this.sunDir : this.moonDir;
    const li = p.el > -1 ? p.si : p.si;
    // move the shadow camera with the focus point; snap to texels to avoid shimmering
    const r = this.range || 60;
    const tex = (2 * r) / (this.sun.shadow.mapSize.x || 2048);
    const fx = Math.round(focus.x / tex) * tex, fz = Math.round(focus.z / tex) * tex;
    this.sun.target.position.set(fx, 0, fz);
    this.sun.position.set(fx + lightDir.x * 150, lightDir.y * 150 + 2, fz + lightDir.z * 150);
    this.sun.target.updateMatrixWorld();
    this.sun.color.setRGB(...p.sun);
    this.sun.intensity = li;
    this.hemi.color.setRGB(...p.hs); this.hemi.groundColor.setRGB(...p.hg); this.hemi.intensity = p.hi;
    g.scene.fog.color.setRGB(...p.fog); g.scene.fog.density = p.fd * (g.fogScale ?? 1) / (1 + Math.max(0, g.camera.position.y - 15) / 30);
    g.renderer.toneMappingExposure = p.exp * (g.exposureScale ?? 1);
    const sky = g.sky.uniforms;
    sky.uZenith.value.setRGB(...p.zen); sky.uHorizon.value.setRGB(...p.hor);
    sky.uGroundCol.value.setRGB(...p.fog);
    sky.uSunDir.value.copy(this.sunDir); sky.uSunCol.value.setRGB(...p.sun);
    sky.uSunVis.value = smoothstep(-6, 1, p.el);
    sky.uMoonDir.value.copy(this.moonDir);
    sky.uStars.value = smoothstep(0.4, 1.0, p.night);
    sky.uCloud.value = p.cl;
    sky.uCloudCol.value.setRGB(...p.hor).lerp(new THREE.Color(1, 1, 1), p.night > 0.5 ? 0.1 : 0.55).multiplyScalar(p.night > 0.5 ? 0.45 : 1.0);
    const tu = g.terrain.uniforms;
    tu.uSunDir.value.copy(lightDir); tu.uSunCol.value.setRGB(...p.sun); tu.uSunI.value = li;
    tu.uAmb.value.setRGB(...p.hs).multiplyScalar(p.hi * 0.55);
    tu.uHaze.value.setRGB(...p.hor).lerp(new THREE.Color(...p.fog), 0.5);
    tu.uSnowGlow.value = smoothstep(10, 2, Math.abs(p.el - 4)) * (p.el > -4 ? 1 : 0);
    tu.uNight.value = p.night;
    g.uniforms.uNight.value = p.night;
    g.scene.environmentIntensity = (0.32 + 0.48 * (1 - p.night)) * (g.envScale ?? 1);
    this.refreshEnv(hour);
    // bloom only catches real light sources: high threshold in daylight, low at night
    const bl = g.engine.bloom;
    if (bl) { bl.threshold = 2.6 - 1.9 * p.night; g.engine.bloomStrength = 0.35 + 0.55 * p.night; }
  }
}
