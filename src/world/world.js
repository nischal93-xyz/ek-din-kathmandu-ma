// Builds the whole static world: textures, materials, houses, landmarks, ground, trees, wires, terrain, sky.
import * as THREE from 'three';
import { buildTextures, L } from './textures.js';
import { createWorldMaterial } from './worldMaterial.js';
import { ChunkSet, Instancer } from './batching.js';
import { generateHouses, defineHouseInstances, makeGlassMaterial } from './buildings.js';
import { buildTemple, bellGeometry } from './temple.js';
import { buildStupa, wheelGeometry } from './stupa.js';
import { buildGround, buildTrees, buildPolesAndWires } from './ground.js';
import { createSky } from './sky.js';
import { createTerrain } from './terrain.js';
import { CollisionWorld } from './collision.js';
import { CITY, WALKABLE, POI } from './layout.js';
import { makeRng } from '../core/rng.js';

export async function buildWorld(game, progress) {
  const { scene, renderer, quality } = game;
  const step = async (label, frac) => { progress?.(label, frac); await new Promise((r) => setTimeout(r, 0)); };
  await step('Painting bricks, wood and stone…', 0.05);
  const tex = buildTextures(quality.texSize, renderer);
  game.texArray = tex.tex;
  await step('Laying out the streets…', 0.35);
  const world = createWorldMaterial(tex.tex, { bump: quality.name !== 'low' });
  const flagMat = createWorldMaterial(tex.tex, { bump: false, extra: { side: THREE.DoubleSide } });
  game.uniforms.uTime = game.uniforms.uTime || { value: 0 };
  addWind(flagMat, game.uniforms);
  const glass = makeGlassMaterial(game.uniforms);
  const ctx = {
    scene, rng: makeRng(1977), collision: new CollisionWorld(), chunks: new ChunkSet(40), inst: new Instancer(),
    mat: { world, flag: flagMat, glass }, houses: [], spouts: [],
    anchors: { doors: [], shops: [], sills: [], roofLines: [], roofs: [] },
  };
  game.mat = ctx.mat;
  game.collision = ctx.collision;
  defineHouseInstances(ctx.inst, world, glass);
  ctx.inst.define('bell', bellGeometry(), world, { castShadow: false });
  ctx.inst.define('wheel', wheelGeometry(), world);
  await step('Building Newari houses…', 0.45);
  generateHouses(ctx);
  await step('Raising the pagoda and the stupa…', 0.65);
  game.temple = buildTemple(ctx, POI.temple.x, POI.temple.z);
  // a smaller two-tier temple in Asan
  game.asanTemple = buildTemple(ctx, POI.asan.x, POI.asan.z, {
    steps: 3, base: 6.5, lions: false, scale: 0.62,
    tiers: [{ body: 4.2, h: 3.0, roofW: 8.2, roofTop: 3.4, roofH: 1.8 }, { body: 3.0, h: 1.8, roofW: 5.6, roofTop: 0.8, roofH: 2.0 }],
  });
  game.stupa = buildStupa(ctx, POI.stupa.x, POI.stupa.z);
  buildGround(ctx);
  buildTrees(ctx, [
    { x: 20, z: 14 }, { x: -20, z: -14.5, r: 4 }, { x: -54, z: -10.5, r: 3.8 }, { x: 8, z: -70, r: 3.4, chautara: true },
    { x: 37, z: 1.5, r: 3, chautara: false },
  ]);
  await step('Stringing the wires…', 0.75);
  buildPolesAndWires(ctx);
  game.inst = ctx.inst.finalize(scene);
  game.chunks = ctx.chunks.finalize(scene, { w: world });
  game.anchors = ctx.anchors;
  game.houses = ctx.houses;
  game.home = ctx.home;
  game.spouts = ctx.spouts;
  game.water = ctx.water;
  game.worldCtx = ctx;
  await step('Painting the sky and the Himalaya…', 0.85);
  game.sky = createSky();
  scene.add(game.sky.mesh);
  game.terrain = createTerrain(scene);
  // invisible boundary so you can't walk out of the city through gaps
  const c = ctx.collision;
  c.add(CITY.x0 - 5, CITY.z0 - 5, CITY.x1 + 5, CITY.z0, 50, -5, 'bound');
  c.add(CITY.x0 - 5, CITY.z1, CITY.x1 + 5, CITY.z1 + 5, 50, -5, 'bound');
  c.add(CITY.x0 - 5, CITY.z0, CITY.x0, CITY.z1, 50, -5, 'bound');
  c.add(CITY.x1, CITY.z0, CITY.x1 + 5, CITY.z1, 50, -5, 'bound');
  for (const b of c.boxes) if (b.tag === 'bound') b.cam = false;
  void WALKABLE; void L;
  return ctx;
}

// Flags and cloth flutter in the wind (vertex shader displacement, scaled by distance from the string)
function addWind(mat, uniforms) {
  const prev = mat.onBeforeCompile;
  mat.onBeforeCompile = (s) => {
    prev(s);
    s.uniforms.uTime = uniforms.uTime;
    s.uniforms.uWind = uniforms.uWind;
    s.vertexShader = s.vertexShader
      .replace('#include <common>', '#include <common>\nuniform float uTime; uniform float uWind;')
      .replace('#include <begin_vertex>', `#include <begin_vertex>
{
  #ifdef USE_INSTANCING
  vec3 ip = instanceMatrix[3].xyz;
  #else
  vec3 ip = vec3(0.0);
  #endif
  float hang = clamp( -position.y / 0.32, 0.0, 1.0 );
  float w = sin( uTime * 6.0 + ip.x * 0.7 + ip.z * 0.9 + position.x * 9.0 ) * 0.07 + sin( uTime * 11.0 + ip.x * 1.3 ) * 0.025;
  transformed.z += w * hang * ( 0.6 + uWind );
  transformed.x += cos( uTime * 4.0 + ip.z ) * 0.02 * hang * uWind;
}`);
  };
  mat.customProgramCacheKey = () => 'edk-flag';
}
