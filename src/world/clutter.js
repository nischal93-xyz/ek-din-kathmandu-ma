// Street clutter that makes the city feel lived in: parked motorbikes, crates, stools,
// gas cylinders, buckets and small stone shrines. All instanced.
import * as THREE from 'three';
import { MeshBuilder } from './meshBuilder.js';
import { L } from './textures.js';
import { trs } from './batching.js';

function geoMoto() {
  const b = new MeshBuilder(); b.uvJitter = false;
  const wheel = (z) => {
    b.push(new THREE.Matrix4().makeTranslation(0, 0.3, z).multiply(new THREE.Matrix4().makeRotationZ(Math.PI / 2)));
    b.cylinder(0, -0.05, 0, 0.3, 0.1, 10, L.shutter, '#1c1c1c', { cap: true });
    b.pop();
  };
  wheel(0.62); wheel(-0.62);
  b.box(0, 0.38, 0, 0.22, 0.32, 0.9, { layer: L.shutter, color: '#ffffff' });          // body (instance tint)
  b.box(0, 0.7, -0.18, 0.26, 0.1, 0.6, { layer: L.cloth, color: '#202020' });           // seat
  b.box(0, 0.72, 0.25, 0.24, 0.18, 0.3, { layer: L.shutter, color: '#ffffff' });        // tank
  b.box(0, 0.45, 0.62, 0.06, 0.55, 0.06, { layer: L.shutter, color: '#888888' });       // fork
  b.box(0, 1.0, 0.58, 0.6, 0.04, 0.04, { layer: L.shutter, color: '#333333' });         // handlebar
  b.box(0, 0.86, 0.66, 0.16, 0.14, 0.1, { layer: L.shutter, color: '#ffffff' });        // headlight cowl
  b.box(0.1, 0.25, -0.35, 0.06, 0.06, 0.5, { layer: L.gold, color: '#bbbbbb' });        // exhaust
  return b.build();
}
function geoCrates() {
  const b = new MeshBuilder();
  for (let i = 0; i < 3; i++) b.box(0, i * 0.3, 0, 0.5, 0.29, 0.38, { layer: L.shutter, color: '#ffffff' });
  return b.build();
}
function geoStool() {
  const b = new MeshBuilder();
  b.cylinder(0, 0, 0, 0.17, 0.42, 8, L.concrete, '#ffffff', { rTop: 0.14 });
  b.cylinder(0, 0.42, 0, 0.16, 0.03, 8, L.concrete, '#ffffff', { cap: true });
  return b.build();
}
function geoGas() {
  const b = new MeshBuilder();
  b.lathe(0, 0, 0, [[0.14, 0], [0.16, 0.05], [0.16, 0.45], [0.1, 0.55], [0.04, 0.58], [0.04, 0.65]], 10, L.shutter, '#c0281e');
  return b.build();
}
function geoShrine() {
  const b = new MeshBuilder();
  b.box(0, 0, 0, 0.9, 0.35, 0.7, { layers: { side: L.stoneBlock, top: L.stoneBlock }, color: '#bdb5a8' });
  b.box(0, 0.35, -0.1, 0.6, 0.7, 0.45, { layer: L.stoneBlock, color: '#aaa294' });
  b.frustum(0, 1.05, -0.1, 0.75, 0.6, 0.1, 0.1, 0.35, L.stoneBlock, '#9a9284');
  // the deity smeared with red sindoor, offerings of flowers and rice
  b.box(0, 0.42, 0.14, 0.3, 0.42, 0.06, { layer: L.stoneBlock, color: '#c03020' });
  b.box(0, 0.36, 0.25, 0.5, 0.04, 0.16, { layer: L.cloth, color: '#f5a020' });
  return b.build();
}
function geoBucket() {
  const b = new MeshBuilder();
  b.lathe(0, 0, 0, [[0.13, 0], [0.17, 0.32], [0.175, 0.33]], 10, L.concrete, '#ffffff');
  return b.build();
}

export function defineClutter(inst, mat) {
  inst.define('moto', geoMoto(), mat);
  inst.define('crates', geoCrates(), mat);
  inst.define('stool', geoStool(), mat);
  inst.define('gas', geoGas(), mat);
  inst.define('shrine', geoShrine(), mat);
  inst.define('bucket', geoBucket(), mat);
}

const MOTO_COLS = ['#b01818', '#1a1a1a', '#1d4f9a', '#d9d9d9', '#2a2a2a', '#8a1a3a', '#1a6a3a'];
const PLASTIC = ['#2a7ad0', '#d83a2a', '#2aa050', '#e8c020', '#e87a20'];

export function placeClutter(ctx) {
  const { rng, inst, anchors, collision } = ctx;
  const out = (a, d) => [a.x + Math.sin(a.ry) * d, a.z + Math.cos(a.ry) * d];
  for (const s of anchors.shops) {
    if (s.house.isHome) continue;
    const r = rng();
    const side = rng.chance(0.5) ? 1 : -1;
    const along = (s.w / 2 + 0.3) * side;
    const px = s.x + Math.cos(s.ry) * along, pz = s.z - Math.sin(s.ry) * along;
    const [ox, oz] = [Math.sin(s.ry) * 0.45, Math.cos(s.ry) * 0.45];
    if (r < 0.25) { inst.add('crates', trs(px + ox, 0, pz + oz, s.ry + rng.range(-0.3, 0.3)), rng.pick(PLASTIC)); collision.addCircle(px + ox, pz + oz, 0.35, 0.9, 'clutter'); }
    else if (r < 0.42) { inst.add('stool', trs(px + ox, 0, pz + oz, 0), rng.pick(PLASTIC)); inst.add('stool', trs(px + ox * 1.4 + 0.5, 0, pz + oz * 1.4, 0), rng.pick(PLASTIC)); }
    else if (r < 0.52) { inst.add('gas', trs(px + ox * 0.5, 0, pz + oz * 0.5, 0), null); inst.add('gas', trs(px + ox * 0.5 + 0.35, 0, pz + oz * 0.5, 0), null); }
    else if (r < 0.6) inst.add('bucket', trs(px + ox, 0, pz + oz, 0), rng.pick(PLASTIC));
  }
  // parked motorbikes along the wider streets, nose to the wall
  for (const s of anchors.shops.concat(anchors.doors)) {
    if (s.house.isHome || !rng.chance(0.22)) continue;
    const [x, z] = out(s, 1.3);
    if (!ctx.grid.isWalk(x, z) || !ctx.grid.isWalk(x + Math.sin(s.ry) * 3.5, z + Math.cos(s.ry) * 3.5)) continue;
    if (collision.query(x - 1, z - 1, x + 1, z + 1).some((b) => b.tag !== 'house' && b.tag !== 'filler' && b.tag !== 'bound') || nearCircle(collision, x, z, 1.2)) continue;
    inst.add('moto', trs(x, 0, z, s.ry + Math.PI + rng.range(-0.25, 0.25)), rng.pick(MOTO_COLS));
    collision.addCircle(x, z, 0.55, 1.1, 'moto');
  }
  // little stone shrines at some corners
  let n = 0;
  for (const d of anchors.doors) {
    if (n > 14 || d.house.isHome || !rng.chance(0.12)) continue;
    const along = (d.w / 2 + 0.75);
    const x = d.x + Math.cos(d.ry) * along + Math.sin(d.ry) * 0.4, z = d.z - Math.sin(d.ry) * along + Math.cos(d.ry) * 0.4;
    if (nearCircle(collision, x, z, 1.0)) continue;
    inst.add('shrine', trs(x, 0, z, d.ry), null);
    collision.addCircle(x, z, 0.5, 1.4, 'shrine');
    ctx.shrines.push({ x, z, ry: d.ry });
    n++;
  }
}
function nearCircle(collision, x, z, r) { return collision.circles.some((c) => Math.hypot(c.x - x, c.z - z) < r + c.r); }
