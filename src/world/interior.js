// The family's top-floor room (kitchen + living corner), built far below the city so it is never seen
// from outside. Scenes cut into it: kitchen help, lunch, Dashain tika, Bhai Tika, cards, power cut, sleep.
import * as THREE from 'three';
import { MeshBuilder } from './meshBuilder.js';
import { L } from './textures.js';

export const ROOM = { x: 0, y: -60, z: 0, w: 8, d: 6, h: 2.8 };

export class Interior {
  constructor(game) {
    this.game = game;
    const b = new MeshBuilder();
    const { x, y, z, w, d, h } = ROOM;
    const x0 = x - w / 2, x1 = x + w / 2, z0 = z - d / 2, z1 = z + d / 2;
    const WOOD = '#6a4a32', DARK = '#3a2618', CLAY = '#b0603e', PLASTER = '#e8d2a8';
    // floor (wooden planks) and mud-red skirting band
    b.box(x, y - 0.1, z, w, 0.1, d, { layer: L.woodPlank, color: '#a07850' });
    // walls: plaster above, red clay dado below
    const wall = (cx, cz, ww, dd) => {
      b.box(cx, y, cz, ww, 0.85, dd, { layer: L.plaster, color: CLAY });
      b.box(cx, y + 0.85, cz, ww, h - 0.85, dd, { layer: L.plaster, color: PLASTER });
    };
    wall(x, z0 - 0.1, w + 0.4, 0.2); // back wall (window here)
    wall(x, z1 + 0.1, w + 0.4, 0.2);
    wall(x0 - 0.1, z, 0.2, d);
    wall(x1 + 0.1, z, 0.2, d);
    // ceiling: planks on dark beams
    b.box(x, y + h, z, w + 0.4, 0.12, d + 0.4, { layer: L.woodPlank, color: '#8a6040' });
    for (let i = -3; i <= 3; i++) b.box(x + i * 1.15, y + h - 0.16, z, 0.16, 0.16, d, { layer: L.woodPlank, color: DARK });
    // the carved window (aankhi jhyal) on the back wall: frame + lattice; the light behind is a separate mesh
    const wx = x + 1.2, wy = y + 1.0, ww = 1.6, wh = 1.2;
    b.box(wx, wy - 0.12, z0 + 0.02, ww + 0.5, 0.14, 0.3, { layer: L.woodCarved, color: WOOD });
    b.box(wx, wy + wh, z0 + 0.02, ww + 0.5, 0.18, 0.3, { layer: L.woodCarved, color: WOOD });
    b.box(wx - ww / 2 - 0.12, wy, z0 + 0.02, 0.16, wh, 0.3, { layer: L.woodCarved, color: WOOD });
    b.box(wx + ww / 2 + 0.12, wy, z0 + 0.02, 0.16, wh, 0.3, { layer: L.woodCarved, color: WOOD });
    for (let i = 1; i < 8; i++) b.box(wx - ww / 2 + (i * ww) / 8, wy, z0 + 0.05, 0.035, wh, 0.04, { layer: L.woodCarved, color: DARK });
    for (let i = 1; i < 6; i++) b.box(wx, wy + (i * wh) / 6, z0 + 0.05, ww, 0.035, 0.04, { layer: L.woodCarved, color: DARK });
    // ---- kitchen corner (left) ----
    // clay stove (chulo) with a black pot
    b.box(x0 + 0.7, y, z0 + 0.6, 1.0, 0.45, 0.8, { layer: L.plaster, color: '#9a5a3a' });
    b.cylinder(x0 + 0.55, y + 0.45, z0 + 0.6, 0.22, 0.26, 10, L.tin, '#2a2420', { cap: true });
    // counter with gas stove, pressure cooker and kettle
    b.box(x0 + 2.2, y, z0 + 0.4, 1.6, 0.85, 0.6, { layer: L.concrete, color: '#c8c0b0' });
    b.box(x0 + 2.2, y + 0.85, z0 + 0.4, 0.8, 0.08, 0.4, { layer: L.tin, color: '#303030' });
    b.cylinder(x0 + 1.95, y + 0.93, z0 + 0.4, 0.14, 0.24, 10, L.tin, '#b8b8b8', { cap: true });
    b.cylinder(x0 + 2.45, y + 0.93, z0 + 0.4, 0.11, 0.16, 10, L.gold, '#d0a060', { cap: true });
    // shelf of brass and copper vessels
    b.box(x0 + 0.2, y + 1.5, z, 0.3, 0.05, 2.2, { layer: L.woodPlank, color: WOOD });
    b.box(x0 + 0.2, y + 1.95, z, 0.3, 0.05, 2.2, { layer: L.woodPlank, color: WOOD });
    for (let i = 0; i < 7; i++) {
      const pz = z - 0.95 + i * 0.32;
      b.cylinder(x0 + 0.2, y + 1.55, pz, 0.1 + (i % 3) * 0.02, 0.2 + (i % 2) * 0.08, 8, L.gold, i % 2 ? '#d09050' : '#e0b060', { cap: true, rTop: 0.07 });
      b.cylinder(x0 + 0.2, y + 2.0, pz, 0.08, 0.14, 8, L.gold, i % 3 ? '#c87a48' : '#e0b060', { cap: true });
    }
    // masala dani (spice tin) and a basket of vegetables on the floor
    b.cylinder(x0 + 1.4, y, z0 + 1.4, 0.22, 0.09, 12, L.tin, '#c8c8c8', { cap: true });
    const spices = ['#e8b020', '#b03010', '#6a3a1a', '#d8c070', '#3a6a20', '#8a2a10', '#f0e0b0'];
    spices.forEach((c, i) => { const a = (i / 7) * Math.PI * 2; b.cylinder(x0 + 1.4 + Math.cos(a) * 0.12, y + 0.09, z0 + 1.4 + Math.sin(a) * 0.12, 0.045, 0.012, 6, L.cloth, c, { cap: true }); });
    // ---- living corner (right): straw mats, cushions, low table, bed, shrine ----
    b.box(x + 1.0, y, z + 0.8, 3.2, 0.03, 2.2, { layer: L.cloth, color: '#c8a060' }); // gundri mat
    b.box(x + 1.0, y + 0.03, z + 0.8, 1.2, 0.3, 0.7, { layer: L.woodPlank, color: '#7a5030' }); // chowki table
    for (const [cx, cz] of [[x + 1.0, z + 0.05], [x + 1.0, z + 1.55], [x - 0.05, z + 0.8], [x + 2.05, z + 0.8]]) b.box(cx, y + 0.03, cz, 0.6, 0.1, 0.6, { layer: L.cloth, color: '#a03030' });
    // bed (khat) with a quilt against the right wall
    b.box(x1 - 0.55, y, z + 1.6, 1.0, 0.42, 2.0, { layer: L.woodPlank, color: '#5a3a24' });
    b.box(x1 - 0.55, y + 0.42, z + 1.6, 0.95, 0.12, 1.95, { layer: L.cloth, color: '#d04848' });
    b.box(x1 - 0.55, y + 0.54, z + 2.35, 0.8, 0.12, 0.35, { layer: L.cloth, color: '#f0e8d0' });
    // shrine shelf (puja) with a small brass diyo stand
    b.box(x1 - 0.2, y + 1.2, z - 1.2, 0.35, 0.06, 0.9, { layer: L.woodCarved, color: WOOD });
    b.box(x1 - 0.2, y + 1.26, z - 1.2, 0.2, 0.3, 0.2, { layer: L.gold, color: '#e0b060' });
    // calendar and family photo on the front wall
    b.box(x - 1.2, y + 1.4, z1 - 0.02, 0.5, 0.7, 0.03, { layer: L.signs, color: '#ffffff' });
    b.box(x + 0.4, y + 1.6, z1 - 0.02, 0.6, 0.45, 0.04, { layer: L.woodCarved, color: '#4a3020' });
    // door (closed) on the front wall
    b.box(x + 2.6, y, z1 - 0.02, 0.9, 1.9, 0.06, { layer: L.woodCarved, color: WOOD });
    const mesh = new THREE.Mesh(b.build(), game.mat.world);
    mesh.receiveShadow = true; mesh.castShadow = true;
    game.scene.add(mesh);
    this.mesh = mesh;
    // daylight behind the window lattice
    this.windowMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
    const wl = new THREE.Mesh(new THREE.PlaneGeometry(ww, wh), this.windowMat);
    wl.position.set(wx, wy + wh / 2, z0 - 0.02);
    game.scene.add(wl);
    // lights: a warm bulb and window light; only switched on when someone is inside
    this.bulb = new THREE.PointLight(0xffc27a, 0, 9, 1.6);
    this.bulb.position.set(x + 0.3, y + h - 0.45, z + 0.3);
    this.daylight = new THREE.PointLight(0xcfe0ff, 0, 7, 1.5);
    this.daylight.position.set(wx, wy + 0.6, z0 + 0.7);
    // a hanging bulb you can see
    this.bulbMesh = new THREE.Mesh(new THREE.SphereGeometry(0.07, 8, 6), new THREE.MeshBasicMaterial({ color: new THREE.Color(3, 2.4, 1.4) }));
    this.bulbMesh.position.copy(this.bulb.position);
    game.scene.add(this.bulb, this.daylight, this.bulbMesh);
    // candles for the power cut
    this.candles = [];
    const cm = new THREE.MeshStandardMaterial({ color: 0xf4ecd8, roughness: 0.6 });
    const fm = new THREE.MeshBasicMaterial({ color: new THREE.Color(4, 2.2, 0.6) });
    [[x + 0.75, z + 0.7], [x + 1.25, z + 0.95], [x0 + 2.0, z0 + 0.45], [x1 - 0.2, z - 1.0]].forEach(([cx, cz], i) => {
      const yy = i === 2 ? y + 0.85 : i === 3 ? y + 1.26 : y + 0.33;
      const c = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.14, 8), cm); c.position.set(cx, yy + 0.07, cz);
      const f = new THREE.Mesh(new THREE.SphereGeometry(0.018, 6, 5), fm); f.scale.set(1, 1.8, 1); f.position.set(cx, yy + 0.17, cz);
      const l = new THREE.PointLight(0xff9a40, 0, 4, 2); l.position.set(cx, yy + 0.25, cz);
      game.scene.add(c, f, l);
      this.candles.push({ c, f, l, lit: false });
    });
    this.props = {};
    this.buildProps();
    this.lightsOn = true;
    this.active = false;
    this.setActive(false);
  }
  // small scene props on the low table: a meal, momos, tika plates, cards
  buildProps() {
    const { x, y, z } = ROOM;
    const tx = x + 1.0, tz = z + 0.8, ty = y + 0.33;
    const M = (c, o = {}) => new THREE.MeshStandardMaterial({ color: c, roughness: o.r ?? 0.7, metalness: o.m ?? 0 });
    const steel = M('#d8d8dc', { r: 0.25, m: 0.8 }), brass = M('#d9a441', { r: 0.3, m: 0.85 });
    const add = (grp, geo, mat, px, py, pz, sy = 1) => { const m = new THREE.Mesh(geo, mat); m.position.set(px, py, pz); m.scale.y = sy; m.castShadow = true; grp.add(m); return m; };
    const plate = new THREE.CylinderGeometry(0.15, 0.13, 0.02, 16), bowl = new THREE.CylinderGeometry(0.05, 0.035, 0.04, 10), dome = new THREE.SphereGeometry(0.07, 10, 6, 0, 6.3, 0, 1.6);
    // dal bhat: a thali for each of the six places
    const meal = new THREE.Group();
    const places = [[0, -0.27], [0, 0.27], [-0.45, 0], [0.45, 0], [0.42, -0.25], [-0.42, -0.25]];
    for (const [dx, dz] of places) {
      add(meal, plate, steel, tx + dx, ty + 0.01, tz + dz);
      add(meal, dome, M('#f6f2e8'), tx + dx - 0.03, ty + 0.02, tz + dz, 0.7);
      add(meal, bowl, steel, tx + dx + 0.08, ty + 0.03, tz + dz - 0.05);
      add(meal, new THREE.CylinderGeometry(0.042, 0.042, 0.005, 10), M('#d8a020'), tx + dx + 0.08, ty + 0.05, tz + dz - 0.05);
      add(meal, new THREE.SphereGeometry(0.03, 6, 4), M('#3a7a2a'), tx + dx + 0.06, ty + 0.03, tz + dz + 0.07, 0.5);
      add(meal, new THREE.SphereGeometry(0.022, 6, 4), M('#b03010'), tx + dx - 0.09, ty + 0.03, tz + dz + 0.06, 0.6);
    }
    add(meal, new THREE.CylinderGeometry(0.13, 0.1, 0.16, 12), brass, tx, ty + 0.08, tz);
    // momos: a big plate of folded momos and a bowl of filling
    const momo = new THREE.Group();
    add(momo, new THREE.CylinderGeometry(0.22, 0.2, 0.02, 18), steel, tx + 0.1, ty + 0.01, tz);
    const mg = new THREE.SphereGeometry(0.035, 8, 6); mg.scale(1, 0.8, 1);
    for (let i = 0; i < 12; i++) { const a = i * 2.4, r = Math.sqrt(i / 12) * 0.16; add(momo, mg, M('#f2ead8'), tx + 0.1 + Math.cos(a) * r, ty + 0.045, tz + Math.sin(a) * r); }
    add(momo, new THREE.CylinderGeometry(0.1, 0.07, 0.08, 12), steel, tx - 0.3, ty + 0.04, tz + 0.1);
    add(momo, new THREE.CylinderGeometry(0.09, 0.09, 0.01, 12), M('#7a5038'), tx - 0.3, ty + 0.08, tz + 0.1);
    // Dashain tika: brass plate with red tika paste, jamara (yellow barley shoots), banana leaf, notes
    const tika = new THREE.Group();
    add(tika, new THREE.CylinderGeometry(0.2, 0.18, 0.02, 18), brass, tx, ty + 0.01, tz);
    add(tika, new THREE.SphereGeometry(0.07, 10, 6), M('#c8101a', { r: 0.9 }), tx - 0.06, ty + 0.02, tz, 0.5);
    for (let i = 0; i < 26; i++) { const a = i * 2.4, r = 0.04 + (i % 5) * 0.012; const b = add(tika, new THREE.CylinderGeometry(0.004, 0.006, 0.22, 3), M('#e8d23a'), tx + 0.08 + Math.cos(a) * r, ty + 0.12, tz + Math.sin(a) * r); b.rotation.z = Math.cos(a) * 0.25; b.rotation.x = Math.sin(a) * 0.25; }
    add(tika, new THREE.BoxGeometry(0.4, 0.005, 0.16), M('#3a7a2a'), tx, ty + 0.002, tz + 0.27);
    add(tika, new THREE.BoxGeometry(0.12, 0.01, 0.06), M('#8ab080'), tx + 0.25, ty + 0.01, tz - 0.2);
    // Bhai Tika: seven-colour tika in little heaps, makhamali garland, walnut, oil lamp
    const bhai = new THREE.Group();
    add(bhai, new THREE.CylinderGeometry(0.2, 0.18, 0.02, 18), brass, tx, ty + 0.01, tz);
    ['#e01818', '#f2c018', '#1a8a3a', '#1a4ac8', '#f2f2f2', '#d8308a', '#f07818'].forEach((c, i) => { const a = (i / 7) * Math.PI * 2; add(bhai, new THREE.SphereGeometry(0.03, 8, 5), M(c, { r: 0.95 }), tx + Math.cos(a) * 0.12, ty + 0.02, tz + Math.sin(a) * 0.12, 0.6); });
    for (let i = 0; i < 18; i++) { const a = (i / 18) * Math.PI * 2; add(bhai, new THREE.SphereGeometry(0.022, 6, 4), M(i % 2 ? '#8a1a6a' : '#b02a8a'), tx + 0.38 + Math.cos(a) * 0.12, ty + 0.02, tz + Math.sin(a) * 0.08); }
    add(bhai, new THREE.SphereGeometry(0.03, 7, 5), M('#7a5a3a'), tx - 0.35, ty + 0.03, tz + 0.15);
    // cards: a spread of cards and a small pile of coins
    const cards = new THREE.Group();
    for (let i = 0; i < 9; i++) { const c = add(cards, new THREE.BoxGeometry(0.06, 0.003, 0.09), M(i % 4 ? '#f4f0e6' : '#a5262e'), tx - 0.2 + (i % 5) * 0.1, ty + 0.002 + i * 0.001, tz - 0.1 + Math.floor(i / 5) * 0.2); c.rotation.y = (i * 0.7) % 1 - 0.5; }
    add(cards, new THREE.CylinderGeometry(0.025, 0.025, 0.03, 10), brass, tx + 0.35, ty + 0.015, tz);
    this.props = { meal, momo, tika, bhai, cards };
    for (const k in this.props) { this.props[k].visible = false; this.game.scene.add(this.props[k]); }
  }
  setProps(name) { for (const k in this.props) this.props[k].visible = k === name; }
  // world point helper for scene placement (local offsets from the room centre)
  p(dx, dz, dy = 0) { return new THREE.Vector3(ROOM.x + dx, ROOM.y + dy, ROOM.z + dz); }
  setActive(on) {
    this.active = on;
    this.game.indoor = on;
    this.update();
  }
  setPower(on) { this.lightsOn = on; this.update(); }
  lightCandle(i, on = true) { this.candles[i].lit = on; this.update(); }
  update() {
    const on = this.active, night = this.game.uniforms.uNight.value;
    this.bulb.visible = this.daylight.visible = on;
    this.bulb.intensity = on && this.lightsOn ? 9 + night * 5 : 0;
    this.bulbMesh.visible = this.lightsOn;
    this.daylight.intensity = on ? 6 * (1 - night) : 0;
    const sky = this.game.day?.skyColor;
    const day = Math.max(0.05, 1 - night);
    if (sky) this.windowMat.color.copy(sky).multiplyScalar(1.6 * day + 0.1);
    else this.windowMat.color.setRGB(1.6 * day, 1.5 * day, 1.3 * day);
    // light count stays fixed while inside (no shader recompiles): unlit candles just have intensity 0
    for (const c of this.candles) { c.c.visible = !this.lightsOn || c.lit; c.f.visible = c.lit; c.l.visible = on; c.l.intensity = c.lit ? 2.5 : 0; }
  }
  // flicker the candles a little
  tick(dt) {
    if (!this.active) return;
    const t = this.game.time;
    this.candles.forEach((c, i) => { if (c.lit) { c.l.intensity = 2.2 + Math.sin(t * 13 + i) * 0.25 + Math.sin(t * 29 + i * 2) * 0.15; c.f.scale.y = 1.8 + Math.sin(t * 17 + i) * 0.2; } });
    if ((this._u = (this._u || 0) + dt) > 0.5) { this._u = 0; this.update(); }
  }
}
