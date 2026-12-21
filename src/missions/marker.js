// Floating objective marker: a slowly spinning golden diamond above the target with a soft beam of
// light under it, visible from far away so the player always knows where to go.
import * as THREE from 'three';

export class Marker {
  constructor(game) {
    this.game = game;
    this.group = new THREE.Group();
    const gem = new THREE.Mesh(new THREE.OctahedronGeometry(0.42, 0), new THREE.MeshBasicMaterial({ color: new THREE.Color(2.2, 1.5, 0.35), toneMapped: true }));
    gem.scale.set(0.8, 1.25, 0.8);
    const beamMat = new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide,
      uniforms: { uTime: game.uniforms.uTime, uNight: game.uniforms.uNight },
      vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }',
      fragmentShader: `varying vec2 vUv; uniform float uTime; uniform float uNight;
        void main(){ float a = (1.0 - vUv.y) * (1.0 - vUv.y) * 0.5; a *= 0.75 + 0.25 * sin(uTime * 2.0 + vUv.y * 10.0);
          gl_FragColor = vec4(vec3(1.0, 0.75, 0.25) * a * (0.6 + uNight * 0.6), 1.0); }`,
    });
    const beam = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.6, 14, 12, 1, true), beamMat);
    beam.position.y = 7;
    const ring = new THREE.Mesh(new THREE.RingGeometry(0.7, 0.95, 32), new THREE.MeshBasicMaterial({ color: new THREE.Color(1.6, 1.1, 0.3), transparent: true, opacity: 0.8, depthWrite: false, side: THREE.DoubleSide }));
    ring.rotation.x = -Math.PI / 2; ring.position.y = 0.05;
    this.gem = gem; this.beam = beam; this.ring = ring;
    this.group.add(gem, beam, ring);
    this.group.visible = false;
    for (const m of [gem, beam, ring]) { m.castShadow = false; m.renderOrder = 5; }
    game.scene.add(this.group);
    this.target = null;
  }
  set(target) {
    this.target = target;
    this.group.visible = !!target;
    if (target) this.group.position.set(target.x, target.y ?? this.game.collision.groundAt(target.x, target.z, 50, 0), target.z);
  }
  update(dt) {
    if (!this.target) return;
    const t = this.game.time;
    this.gem.position.y = 2.6 + Math.sin(t * 2.2) * 0.18;
    this.gem.rotation.y += dt * 1.6;
    const s = 1 + Math.sin(t * 3) * 0.08;
    this.ring.scale.set(s, s, s);
    // hide the beam when the player is standing in it
    const d = Math.hypot(this.game.player.pos.x - this.target.x, this.game.player.pos.z - this.target.z);
    const c = this.game.camera.position, dc = Math.hypot(c.x - this.target.x, c.z - this.target.z);
    this.beam.visible = d > 3 && dc > 3;
    this.gem.visible = dc > 1.5;
  }
}
