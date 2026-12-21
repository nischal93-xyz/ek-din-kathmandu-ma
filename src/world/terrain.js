// Kathmandu valley rim: green terraced hills all around, snowy Himalaya to the north.
import * as THREE from 'three';
import { fbm, makeRng } from '../core/rng.js';

const vert = /* glsl */`
attribute vec3 color;
varying vec3 vCol; varying vec3 vN; varying vec3 vW;
void main() {
  vCol = color; vN = normalize( mat3( modelMatrix ) * normal );
  vec4 w = modelMatrix * vec4( position, 1.0 ); vW = w.xyz;
  gl_Position = projectionMatrix * viewMatrix * w;
}`;
const frag = /* glsl */`
uniform vec3 uSunDir; uniform vec3 uSunCol; uniform float uSunI; uniform vec3 uAmb; uniform vec3 uHaze; uniform float uHazeAmt; uniform float uHazeNear; uniform float uHazeFar;
uniform float uSnowGlow; uniform float uNight;
varying vec3 vCol; varying vec3 vN; varying vec3 vW;
void main() {
  float ndl = max( dot( normalize( vN ), uSunDir ), 0.0 );
  vec3 c = vCol * ( uAmb * 1.35 + uSunCol * uSunI * ndl * 0.42 );
  float snow = smoothstep( 0.8, 0.95, vCol.b );
  c += vec3( 1.0, 0.55, 0.45 ) * snow * uSnowGlow * ndl * 0.6; // alpenglow
  c *= 1.0 - uNight * 0.45;
  float dist = length( vW.xz - cameraPosition.xz );
  float hz = clamp( ( dist - uHazeNear ) / ( uHazeFar - uHazeNear ), 0.0, 1.0 );
  float low = 1.0 - smoothstep( 0.0, 520.0, vW.y );
  c = mix( c, uHaze, clamp( hz * uHazeAmt + low * 0.25 * uHazeAmt, 0.0, 0.95 ) );
  gl_FragColor = vec4( c, 1.0 );
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;

function ringMesh({ a0, a1, r0, r1, segA, segR, height, seed, colorFn, floorY = -4, sharp = 1.0, freq = 6 }) {
  const pos = [], col = [];
  const P = (ai, ri) => {
    const a = a0 + (a1 - a0) * (ai / segA);
    const t = ri / segR;
    const r = r0 + (r1 - r0) * t;
    const prof = Math.sin(Math.PI * Math.min(1, t * 1.15)) ** 0.8;
    const n = fbm(a * freq, t * 2.5, 5, seed);
    const ridge = 1 - Math.abs(fbm(a * freq * 0.55 + 10, t * 1.5, 4, seed + 5) * 2 - 1);
    const h = Math.max(0, (n * 0.55 + Math.pow(ridge, sharp) * 0.6) * height * prof - height * 0.08);
    return [Math.cos(a) * r, floorY + h, Math.sin(a) * r, h / height, t, a];
  };
  const grid = [];
  for (let i = 0; i <= segA; i++) { grid.push([]); for (let j = 0; j <= segR; j++) grid[i].push(P(i, j)); }
  for (let i = 0; i < segA; i++) for (let j = 0; j < segR; j++) {
    const q = [grid[i][j], grid[i + 1][j], grid[i + 1][j + 1], grid[i][j + 1]];
    for (const tri of [[0, 2, 1], [0, 3, 2]]) for (const k of tri) {
      const v = q[k]; pos.push(v[0], v[1], v[2]);
      const c = colorFn(v[3], v[4], v[5], v[1]); col.push(c.r, c.g, c.b);
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  g.computeVertexNormals();
  return g;
}

export function createTerrain(scene) {
  const rng = makeRng(77);
  const uniforms = {
    uSunDir: { value: new THREE.Vector3(0, 1, 0) }, uSunCol: { value: new THREE.Color(1, 1, 1) }, uSunI: { value: 3 },
    uAmb: { value: new THREE.Color(0.5, 0.55, 0.6) }, uHaze: { value: new THREE.Color(0.8, 0.85, 0.9) },
    uHazeAmt: { value: 0.75 }, uHazeNear: { value: 200 }, uHazeFar: { value: 2600 }, uSnowGlow: { value: 0 }, uNight: { value: 0 },
  };
  const mk = (own = {}) => new THREE.ShaderMaterial({ uniforms: { ...uniforms, ...own }, vertexShader: vert, fragmentShader: frag, fog: false });
  const tmp = new THREE.Color();
  // hills: forest green with terraced fields and little villages lower down
  const hills = ringMesh({
    a0: 0, a1: Math.PI * 2, r0: 340, r1: 950, segA: 300, segR: 22, height: 250, seed: 3, sharp: 1.3,
    colorFn: (h, t, a) => {
      const terr = h < 0.4 && fbm(a * 60, t * 20, 2, 7) > 0.55;
      const village = h < 0.3 && fbm(a * 40, t * 8, 2, 9) > 0.62;
      if (village) return tmp.setRGB(0.78 + rng() * 0.15, 0.66, 0.56);
      if (terr) return tmp.setRGB(0.46 + rng() * 0.1, 0.54 + rng() * 0.08, 0.26);
      const forest = fbm(a * 30, t * 6, 3, 4);
      return tmp.setRGB(0.12 + forest * 0.1 + rng() * 0.03, 0.26 + forest * 0.12 + rng() * 0.04, 0.12 + forest * 0.04);
    },
  });
  const hillMesh = new THREE.Mesh(hills, mk({ uHazeAmt: { value: 0.5 }, uHazeNear: { value: 250 }, uHazeFar: { value: 1400 } })); hillMesh.name = 'hills';
  // Himalaya: a long jagged range across the northern horizon
  const himal = ringMesh({
    a0: -Math.PI * 0.9, a1: -Math.PI * 0.1, r0: 1800, r1: 2900, segA: 320, segR: 14, height: 1150, seed: 11, sharp: 1.6, floorY: -60, freq: 4.5,
    colorFn: (h) => {
      const snow = h > 0.3 + rng() * 0.05;
      if (snow) return tmp.setRGB(0.96, 0.97, 1.0);
      return tmp.setRGB(0.36 + h * 0.2, 0.4 + h * 0.2, 0.5 + h * 0.2);
    },
  });
  const himalMesh = new THREE.Mesh(himal, mk({ uHazeAmt: { value: 0.3 }, uHazeNear: { value: 1200 }, uHazeFar: { value: 3400 } })); himalMesh.name = 'himalaya';
  scene.add(hillMesh, himalMesh);
  hillMesh.frustumCulled = himalMesh.frustumCulled = false;
  return { uniforms, meshes: [hillMesh, himalMesh] };
}
