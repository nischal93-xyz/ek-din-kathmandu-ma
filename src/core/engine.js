// Renderer, scene, camera and post-processing (bloom on Medium/High, ambient occlusion on High).
import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import { GTAOPass } from 'three/examples/jsm/postprocessing/GTAOPass.js';

export class Engine {
  constructor(canvas, quality) {
    this.canvas = canvas;
    this.q = quality;
    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance', stencil: false, preserveDrawingBuffer: false });
    const r = this.renderer;
    r.outputColorSpace = THREE.SRGBColorSpace;
    r.toneMapping = THREE.ACESFilmicToneMapping;
    r.toneMappingExposure = 1.0;
    r.shadowMap.enabled = true;
    r.shadowMap.type = THREE.PCFShadowMap;
    r.info.autoReset = false;
    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(58, innerWidth / innerHeight, 0.15, 3600);
    this.timer = new THREE.Timer();
    this.timer.connect(document);
    this.bloomStrength = 0.55;
    this.stats = { fps: 60, frames: 0, acc: 0, drawCalls: 0, triangles: 0 };
    this.applyQuality(quality);
    addEventListener('resize', () => this.resize());
  }
  applyQuality(q) {
    this.q = q;
    const r = this.renderer;
    r.setPixelRatio(Math.min(2, (devicePixelRatio || 1) * q.pixelRatio));
    r.shadowMap.enabled = q.shadows;
    this.buildComposer();
    this.resize();
  }
  buildComposer() {
    const q = this.q, r = this.renderer;
    if (this.composer) { this.composer.renderTarget1.dispose(); this.composer.renderTarget2.dispose(); }
    this.composer = null;
    if (!q.bloom && !q.ssao && !q.antialias) return;
    const size = r.getDrawingBufferSize(new THREE.Vector2());
    const rt = new THREE.WebGLRenderTarget(size.x, size.y, { type: THREE.HalfFloatType, samples: q.antialias ? 4 : 0 });
    const c = new EffectComposer(r, rt);
    c.addPass(new RenderPass(this.scene, this.camera));
    if (q.ssao) {
      const ao = new GTAOPass(this.scene, this.camera, size.x, size.y);
      ao.output = GTAOPass.OUTPUT.Default;
      ao.blendIntensity = 0.85;
      ao.updateGtaoMaterial({ radius: 0.6, distanceExponent: 1.5, thickness: 1.2, scale: 1.0, samples: 12 });
      ao.updatePdMaterial({ lumaPhi: 10, depthPhi: 2, normalPhi: 3, radius: 6, rings: 2, samples: 12 });
      c.addPass(ao); this.ao = ao;
    } else this.ao = null;
    if (q.bloom) {
      this.bloom = new UnrealBloomPass(new THREE.Vector2(size.x / 2, size.y / 2), this.bloomStrength, 0.55, 0.82);
      c.addPass(this.bloom);
    } else this.bloom = null;
    c.addPass(new OutputPass());
    this.composer = c;
  }
  resize() {
    const w = innerWidth, h = innerHeight;
    this.camera.aspect = w / h; this.camera.updateProjectionMatrix();
    this.renderer.setSize(w, h, false);
    this.canvas.style.width = w + 'px'; this.canvas.style.height = h + 'px';
    if (this.composer) {
      this.composer.setPixelRatio(this.renderer.getPixelRatio());
      this.composer.setSize(w, h);
    }
  }
  render() {
    this.renderer.info.reset();
    if (this.bloom) this.bloom.strength = this.bloomStrength;
    if (this.composer) this.composer.render();
    else this.renderer.render(this.scene, this.camera);
    const info = this.renderer.info.render;
    this.stats.drawCalls = info.calls; this.stats.triangles = info.triangles;
  }
  tick(now) {
    this.timer.update(now);
    const dt = Math.min(this.timer.getDelta(), 0.1);
    const s = this.stats;
    s.frames++; s.acc += dt;
    if (s.acc >= 1) { s.fps = s.frames / s.acc; s.frames = 0; s.acc = 0; }
    return dt;
  }
}
