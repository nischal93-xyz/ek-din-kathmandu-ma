// The shared world material: MeshStandardMaterial that samples the canvas texture array.
// Geometry carries: position, normal, color (tint + baked AO), tuv (uv in texture tiles), tlayer (layer index).
import * as THREE from 'three';
import { LAYERS, LAYER_PBR } from './textures.js';

const PERTURB = /* glsl */`
vec3 edkPerturb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDir ) {
  vec3 dpx = dFdx( surf_pos.xyz ), dpy = dFdy( surf_pos.xyz );
  if ( dot( dpx, dpx ) < 1e-14 || dot( dpy, dpy ) < 1e-14 ) return surf_norm;
  vec3 vSigmaX = normalize( dpx );
  vec3 vSigmaY = normalize( dpy );
  vec3 R1 = cross( vSigmaY, surf_norm );
  vec3 R2 = cross( surf_norm, vSigmaX );
  float fDet = dot( vSigmaX, R1 ) * faceDir;
  vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
  vec3 r = abs( fDet ) * surf_norm - vGrad;
  float l = length( r );
  return l > 1e-5 ? r / l : surf_norm;
}`;

export function createWorldMaterial(texArray, { bump = true, extra = {} } = {}) {
  const mat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 1, metalness: 1, ...extra });
  const pbr = LAYERS.map((n) => new THREE.Vector3(...LAYER_PBR[n]));
  const uniforms = { tArr: { value: texArray }, uPbr: { value: pbr }, uBump: { value: 1.0 } };
  mat.userData.uniforms = uniforms;
  mat.onBeforeCompile = (shader) => {
    Object.assign(shader.uniforms, uniforms);
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', `#include <common>
attribute vec2 tuv;
attribute float tlayer;
varying vec2 vTuv;
varying vec3 vWp;
flat varying int vTlayer;`)
      .replace('#include <uv_vertex>', `#include <uv_vertex>
vTuv = tuv; vTlayer = int(tlayer + 0.5);
#ifdef USE_INSTANCING
vWp = ( modelMatrix * instanceMatrix * vec4( position, 1.0 ) ).xyz;
#else
vWp = ( modelMatrix * vec4( position, 1.0 ) ).xyz;
#endif`);
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', `#include <common>
precision highp sampler2DArray;
uniform sampler2DArray tArr;
uniform vec3 uPbr[${LAYERS.length}];
uniform float uBump;
varying vec2 vTuv;
varying vec3 vWp;
flat varying int vTlayer;
${PERTURB}`)
      .replace('#include <map_fragment>', `
vec4 tS = texture( tArr, vec3( vTuv, float( vTlayer ) ) );
// macro variation: the same texture sampled very large breaks up visible repetition
float macro = texture( tArr, vec3( ( vWp.xz + vWp.y * 0.3 ) * 0.021, 13.0 ) ).r;
diffuseColor.rgb *= tS.rgb * ( 0.84 + 0.42 * macro );
vec3 lPbr = uPbr[ vTlayer ];`)
      .replace('#include <roughnessmap_fragment>', 'float roughnessFactor = roughness * lPbr.x;')
      .replace('#include <metalnessmap_fragment>', 'float metalnessFactor = metalness * lPbr.y;')
      .replace('#include <normal_fragment_maps>', bump ? `#include <normal_fragment_maps>
{
  vec2 dSx = dFdx( vTuv ), dSy = dFdy( vTuv );
  float h0 = tS.a;
  float hx = texture( tArr, vec3( vTuv + dSx, float( vTlayer ) ) ).a;
  float hy = texture( tArr, vec3( vTuv + dSy, float( vTlayer ) ) ).a;
  normal = edkPerturb( - vViewPosition, normal, vec2( hx - h0, hy - h0 ) * lPbr.z * uBump, faceDirection );
}` : '#include <normal_fragment_maps>');
  };
  mat.customProgramCacheKey = () => 'edk-world-' + (bump ? 'b' : 'n');
  return mat;
}
