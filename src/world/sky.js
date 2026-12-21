// Sky dome: gradient, sun disc + glow, drifting clouds, stars and moon.
import * as THREE from 'three';

const vert = /* glsl */`
varying vec3 vDir;
void main() {
  vDir = normalize( position );
  vec4 p = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
  gl_Position = p.xyww; // always at the far plane
}`;

const frag = /* glsl */`
uniform vec3 uZenith; uniform vec3 uHorizon; uniform vec3 uGroundCol;
uniform vec3 uSunDir; uniform vec3 uSunCol; uniform vec3 uMoonDir;
uniform float uStars; uniform float uTime; uniform float uCloud; uniform vec3 uCloudCol; uniform float uSunVis;
varying vec3 vDir;
float h21( vec2 p ) { p = fract( p * vec2( 123.34, 456.21 ) ); p += dot( p, p + 45.32 ); return fract( p.x * p.y ); }
float vnoise( vec2 p ) { vec2 i = floor( p ), f = fract( p ); f = f * f * ( 3.0 - 2.0 * f );
  return mix( mix( h21( i ), h21( i + vec2( 1, 0 ) ), f.x ), mix( h21( i + vec2( 0, 1 ) ), h21( i + vec2( 1, 1 ) ), f.x ), f.y ); }
float fbm( vec2 p ) { float s = 0.0, a = 0.5; for ( int i = 0; i < 5; i++ ) { s += a * vnoise( p ); p *= 2.03; a *= 0.5; } return s; }
void main() {
  vec3 d = normalize( vDir );
  float h = d.y;
  vec3 col = mix( uHorizon, uZenith, pow( clamp( h, 0.0, 1.0 ), 0.55 ) );
  // warm band near the horizon toward the sun
  float sunAmt = max( dot( d, uSunDir ), 0.0 );
  col += uSunCol * pow( sunAmt, 6.0 ) * 0.35 * smoothstep( -0.1, 0.25, uSunDir.y + 0.15 );
  col = mix( col, uGroundCol, smoothstep( 0.0, -0.25, h ) );
  // sun disc + bloom halo
  col += uSunCol * ( pow( sunAmt, 1400.0 ) * 18.0 + pow( sunAmt, 90.0 ) * 0.6 ) * uSunVis;
  // stars
  if ( uStars > 0.01 && h > 0.0 ) {
    vec2 sp = d.xz / ( d.y + 0.35 ) * 160.0;
    vec2 cell = floor( sp );
    float r = h21( cell );
    float tw = 0.6 + 0.4 * sin( uTime * ( 1.0 + r * 3.0 ) + r * 40.0 );
    float star = step( 0.985, r ) * smoothstep( 0.35, 0.0, length( fract( sp ) - 0.5 ) ) * tw;
    col += vec3( 0.9, 0.95, 1.0 ) * star * uStars * smoothstep( 0.0, 0.3, h );
  }
  // moon
  float m = max( dot( d, uMoonDir ), 0.0 );
  col += vec3( 0.95, 0.95, 1.0 ) * ( smoothstep( 0.99965, 0.9998, m ) * 1.6 + pow( m, 200.0 ) * 0.15 ) * uStars;
  // clouds on a virtual plane
  if ( h > 0.0 ) {
    vec2 cp = d.xz / ( d.y + 0.12 ) * 1.6 + vec2( uTime * 0.006, uTime * 0.002 );
    float c = fbm( cp );
    float cov = smoothstep( 0.62 - uCloud * 0.25, 0.95, c );
    float lit = 0.75 + 0.5 * pow( sunAmt, 3.0 );
    vec3 cc = uCloudCol * lit;
    col = mix( col, cc, cov * smoothstep( 0.0, 0.18, h ) * 0.85 );
  }
  gl_FragColor = vec4( col, 1.0 );
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;

export function createSky() {
  const uniforms = {
    uZenith: { value: new THREE.Color(0.25, 0.5, 0.9) }, uHorizon: { value: new THREE.Color(0.8, 0.85, 0.95) },
    uGroundCol: { value: new THREE.Color(0.5, 0.5, 0.5) }, uSunDir: { value: new THREE.Vector3(0, 1, 0) },
    uSunCol: { value: new THREE.Color(1, 1, 1) }, uMoonDir: { value: new THREE.Vector3(0, -1, 0) },
    uStars: { value: 0 }, uTime: { value: 0 }, uCloud: { value: 0.5 }, uCloudCol: { value: new THREE.Color(1, 1, 1) }, uSunVis: { value: 1 },
  };
  const mat = new THREE.ShaderMaterial({ uniforms, vertexShader: vert, fragmentShader: frag, side: THREE.BackSide, depthWrite: false, fog: false });
  const mesh = new THREE.Mesh(new THREE.SphereGeometry(3000, 32, 16), mat);
  mesh.frustumCulled = false; mesh.renderOrder = -10; mesh.name = 'sky';
  return { mesh, uniforms };
}
