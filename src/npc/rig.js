// Low-poly character rig: part geometries, outfits and procedural poses (idle, walk, run, sit, ...).
import * as THREE from 'three';

// ---------- geometries (pivot at the joint, limb extends down -y unless noted) ----------
function taper(wTop, wBot, dTop, dBot, h, yUp = false) {
  const g = new THREE.BoxGeometry(1, h, 1, 1, 1, 1);
  const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const y = p.getY(i);
    const t = (y + h / 2) / h; // 0 bottom, 1 top
    const w = wBot + (wTop - wBot) * t, d = dBot + (dTop - dBot) * t;
    p.setXYZ(i, p.getX(i) * w, yUp ? y + h / 2 : y - h / 2, p.getZ(i) * d);
  }
  g.computeVertexNormals();
  return g;
}
function bevelBox(w, h, d, yUp = true) {
  // a box with chamfered vertical edges (8-sided prism): reads less blocky
  const s = new THREE.Shape();
  const cx = w / 2, cz = d / 2, c = Math.min(w, d) * 0.22;
  s.moveTo(-cx + c, -cz); s.lineTo(cx - c, -cz); s.lineTo(cx, -cz + c); s.lineTo(cx, cz - c); s.lineTo(cx - c, cz); s.lineTo(-cx + c, cz); s.lineTo(-cx, cz - c); s.lineTo(-cx, -cz + c);
  const g = new THREE.ExtrudeGeometry(s, { depth: h, bevelEnabled: false });
  g.rotateX(-Math.PI / 2);
  if (!yUp) g.translate(0, -h, 0);
  g.computeVertexNormals();
  return g;
}
function cone(rTop, rBot, h, seg = 8, yUp = false) {
  const g = new THREE.CylinderGeometry(rTop, rBot, h, seg, 1, true);
  g.translate(0, yUp ? h / 2 : -h / 2, 0);
  return g;
}

export function makePartGeometries() {
  const G = {};
  G.pelvis = bevelBox(0.34, 0.2, 0.2, false);
  G.torso = (() => { const g = bevelBox(0.38, 0.5, 0.22, true); const p = g.attributes.position; for (let i = 0; i < p.count; i++) { const y = p.getY(i); const k = 0.82 + 0.18 * Math.min(1, y / 0.38); p.setX(i, p.getX(i) * k); } g.computeVertexNormals(); return g; })();
  G.neck = taper(0.1, 0.11, 0.1, 0.11, 0.1, true);
  G.head = (() => {
    const g = new THREE.SphereGeometry(0.135, 14, 10); g.scale(0.9, 1.1, 1.0);
    // a slightly narrower jaw and chin
    const p = g.attributes.position;
    for (let i = 0; i < p.count; i++) { const y = p.getY(i); if (y < 0) { const k = 1 + y * 1.6; p.setX(i, p.getX(i) * k); p.setZ(i, p.getZ(i) * (1 + y * 0.8)); } }
    g.computeVertexNormals(); g.translate(0, 0.14, 0.01);
    const earL = new THREE.SphereGeometry(0.03, 6, 5); earL.scale(0.5, 1, 0.8); earL.translate(-0.122, 0.14, 0.0);
    const earR = earL.clone(); earR.translate(0.244, 0, 0);
    return mergeSimple([g, earL, earR]);
  })();
  G.nose = (() => { const g = new THREE.ConeGeometry(0.025, 0.06, 4); g.rotateX(Math.PI / 2); g.translate(0, 0.12, 0.135); return g; })();
  G.eyes = (() => { const a = new THREE.BoxGeometry(0.04, 0.022, 0.01); a.translate(-0.048, 0.165, 0.128); const b = a.clone(); b.translate(0.096, 0, 0); return mergeSimple([a, b]); })();
  G.brows = (() => { const a = new THREE.BoxGeometry(0.055, 0.012, 0.012); a.translate(-0.05, 0.2, 0.126); const b = a.clone(); b.translate(0.1, 0, 0); return mergeSimple([a, b]); })();
  G.mouth = (() => { const a = new THREE.BoxGeometry(0.06, 0.012, 0.01); a.translate(0, 0.075, 0.122); return a; })();
  G.tika = (() => { const a = new THREE.BoxGeometry(0.04, 0.05, 0.01); a.translate(0, 0.215, 0.124); return a; })();
  // hair caps are tilted back so they cover the back of the head and leave the forehead free
  G.hairShort = (() => { const g = new THREE.SphereGeometry(0.146, 12, 8, 0, Math.PI * 2, 0, Math.PI * 0.56); g.scale(0.96, 1.0, 1.08); g.rotateX(-0.26); g.translate(0, 0.168, -0.008); return g; })();
  G.hairLong = (() => {
    const a = new THREE.SphereGeometry(0.149, 12, 8, 0, Math.PI * 2, 0, Math.PI * 0.6); a.scale(0.98, 1.05, 1.08); a.rotateX(-0.5); a.translate(0, 0.16, -0.012);
    const braid = taper(0.06, 0.04, 0.05, 0.035, 0.42); braid.translate(0, 0.12, -0.12);
    return mergeSimple([a, braid]);
  })();
  G.hairBun = (() => { const a = new THREE.SphereGeometry(0.148, 12, 8, 0, Math.PI * 2, 0, Math.PI * 0.58); a.scale(0.96, 1, 1.06); a.rotateX(-0.45); a.translate(0, 0.16, -0.01); const b = new THREE.SphereGeometry(0.07, 6, 5); b.translate(0, 0.2, -0.14); return mergeSimple([a, b]); })();
  G.topi = (() => {
    // dhaka topi: a soft cap, higher on one side, with a slight dent
    const g = new THREE.CylinderGeometry(0.128, 0.146, 0.085, 10, 1);
    const p = g.attributes.position;
    for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i); if (y > 0) p.setY(i, y + x * 0.18 + 0.01); }
    g.computeVertexNormals(); g.translate(0, 0.27, -0.005); g.rotateX(-0.08);
    return g;
  })();
  G.upperArm = taper(0.1, 0.085, 0.1, 0.085, 0.3);
  G.foreArm = taper(0.085, 0.07, 0.085, 0.07, 0.27);
  G.hand = (() => { const g = new THREE.BoxGeometry(0.075, 0.1, 0.045); g.translate(0, -0.05, 0); return g; })();
  G.thigh = taper(0.15, 0.12, 0.15, 0.12, 0.44);
  G.shin = taper(0.12, 0.09, 0.12, 0.09, 0.42);
  G.foot = (() => { const g = new THREE.BoxGeometry(0.1, 0.07, 0.24); g.translate(0, -0.035, 0.05); return g; })();
  G.daura = cone(0.21, 0.29, 0.62, 8);          // tunic skirt hanging from the waist to the knee
  G.kurta = cone(0.21, 0.3, 0.68, 8);
  G.saree = cone(0.2, 0.3, 0.92, 10);           // wrapped saree, waist to ankle
  G.pallu = (() => { const g = new THREE.BoxGeometry(0.1, 0.62, 0.25); g.rotateZ(0.55); g.translate(0.02, 0.28, 0.0); return g; })();
  G.vest = bevelBox(0.41, 0.4, 0.25, true);
  G.jacket = bevelBox(0.43, 0.48, 0.26, true);
  G.shawl = (() => { const g = new THREE.TorusGeometry(0.17, 0.05, 5, 10, Math.PI * 1.4); g.rotateX(Math.PI / 2); g.rotateZ(Math.PI); g.translate(0, 0.45, 0.02); return g; })();
  G.garland = (() => { const g = new THREE.TorusGeometry(0.17, 0.035, 5, 14); g.rotateX(Math.PI / 2 + 0.35); g.translate(0, 0.36, 0.05); return g; })();
  G.cup = (() => { const g = new THREE.CylinderGeometry(0.035, 0.028, 0.08, 7); g.translate(0, -0.1, 0.04); return g; })();
  G.bag = (() => { const g = new THREE.BoxGeometry(0.22, 0.25, 0.1); g.translate(0, -0.25, 0); return g; })();
  G.madal = (() => { const g = new THREE.CylinderGeometry(0.11, 0.11, 0.5, 10); g.rotateZ(Math.PI / 2); const p = g.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i); const k = 1 + 0.25 * (1 - (x / 0.25) ** 2); p.setY(i, p.getY(i) * k); p.setZ(i, p.getZ(i) * k); } g.computeVertexNormals(); g.translate(0, 0.02, 0.2); return g; })();
  return G;
}
function mergeSimple(list) {
  const pos = [], nrm = [], idx = []; let off = 0;
  for (const g of list) {
    const gi = g.index ? g : g;
    const P = gi.attributes.position, N = gi.attributes.normal;
    for (let i = 0; i < P.count; i++) { pos.push(P.getX(i), P.getY(i), P.getZ(i)); nrm.push(N.getX(i), N.getY(i), N.getZ(i)); }
    if (gi.index) for (let i = 0; i < gi.index.count; i++) idx.push(gi.index.getX(i) + off);
    else for (let i = 0; i < P.count; i++) idx.push(i + off);
    off += P.count;
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('normal', new THREE.Float32BufferAttribute(nrm, 3));
  g.setIndex(idx);
  return g;
}

// ---------- skeleton ----------
// joints: [name, parent, offset]
export const JOINTS = [
  ['root', null, [0, 0, 0]],
  ['hips', 'root', [0, 0.94, 0]],
  ['spine', 'hips', [0, 0.0, 0]],
  ['neck', 'spine', [0, 0.5, 0]],
  ['head', 'neck', [0, 0.08, 0]],
  ['shL', 'spine', [-0.215, 0.46, 0]], ['elL', 'shL', [0, -0.3, 0]], ['haL', 'elL', [0, -0.27, 0]],
  ['shR', 'spine', [0.215, 0.46, 0]], ['elR', 'shR', [0, -0.3, 0]], ['haR', 'elR', [0, -0.27, 0]],
  ['hipL', 'hips', [-0.095, -0.06, 0]], ['knL', 'hipL', [0, -0.44, 0]], ['anL', 'knL', [0, -0.42, 0]],
  ['hipR', 'hips', [0.095, -0.06, 0]], ['knR', 'hipR', [0, -0.44, 0]], ['anR', 'knR', [0, -0.42, 0]],
];
export const JI = Object.fromEntries(JOINTS.map((j, i) => [j[0], i]));

// ---------- outfits ----------
// part list: [geometryKey, joint, colourSlot]
const BODY = [
  ['pelvis', 'hips', 'legs'], ['torso', 'spine', 'top'], ['neck', 'neck', 'skin'], ['head', 'head', 'skin'],
  ['nose', 'head', 'skin'], ['eyes', 'head', 'dark'], ['brows', 'head', 'hair'], ['mouth', 'head', 'lip'],
  ['upperArm', 'shL', 'sleeve'], ['foreArm', 'elL', 'arm'], ['hand', 'haL', 'skin'],
  ['upperArm', 'shR', 'sleeve'], ['foreArm', 'elR', 'arm'], ['hand', 'haR', 'skin'],
  ['thigh', 'hipL', 'legs'], ['shin', 'knL', 'legs'], ['foot', 'anL', 'shoes'],
  ['thigh', 'hipR', 'legs'], ['shin', 'knR', 'legs'], ['foot', 'anR', 'shoes'],
  ['tika', 'head', 'tika'], ['garland', 'spine', 'garland'],
];
export const OUTFITS = {
  // the player: jeans, maroon jacket over a white tee, sneakers
  player: { extra: [['jacket', 'spine', 'jacket'], ['hairShort', 'head', 'hair']], colors: { top: '#f2f0ea', sleeve: '#7a2430', arm: '#7a2430', legs: '#2f4466', shoes: '#e8e8e8', jacket: '#7a2430' } },
  daura: { extra: [['daura', 'hips', 'top'], ['vest', 'spine', 'vest'], ['topi', 'head', 'topi'], ['hairShort', 'head', 'hair']], colors: { top: '#efe6d2', sleeve: '#efe6d2', arm: '#efe6d2', legs: '#e9e0cc', shoes: '#2a2018', vest: '#2b2b33', topi: '#ffffff' } },
  kurtaW: { extra: [['kurta', 'hips', 'top'], ['shawl', 'spine', 'shawl'], ['hairLong', 'head', 'hair']], colors: { shoes: '#6a3a2a' } },
  saree: { extra: [['saree', 'hips', 'top'], ['pallu', 'spine', 'top'], ['hairBun', 'head', 'hair']], colors: { shoes: '#7a4a30' } },
  jacketM: { extra: [['jacket', 'spine', 'jacket'], ['hairShort', 'head', 'hair']], colors: {} },
  kurtaM: { extra: [['kurta', 'hips', 'top'], ['hairShort', 'head', 'hair']], colors: {} },
  schoolkid: { extra: [['hairShort', 'head', 'hair']], colors: { top: '#e8eef8', sleeve: '#e8eef8', arm: '#e8eef8', legs: '#24345a', shoes: '#222' } },
};
export const SKIN = ['#b98360', '#a8724f', '#c89070', '#8f5f42', '#b07a58', '#9c6a4c', '#c4886a'];
const HAIR = ['#141110', '#1c1714', '#241c18', '#3a3a3a', '#d8d8d8'];

export function outfitParts(outfitKey, props = []) {
  const o = OUTFITS[outfitKey];
  const parts = BODY.slice();
  // skirts replace visible thighs partially; we keep legs (they show below the hem)
  for (const e of o.extra) parts.push(e);
  for (const p of props) parts.push(p);
  return parts;
}

export function randomColors(outfitKey, rng, overrides = {}) {
  const o = OUTFITS[outfitKey];
  const vivid = ['#c0392b', '#d35400', '#8e44ad', '#16a085', '#27ae60', '#2471a3', '#b03a6a', '#d4ac0d', '#a93226', '#1f618d', '#7d3c98', '#e67e22'];
  const muted = ['#4a4a52', '#5a4a3a', '#2e3a4a', '#6a5a4a', '#3a4a3a', '#505a6a', '#7a6a5a', '#334455'];
  const c = {
    skin: rng.pick(SKIN), hair: rng.chance(0.08) ? HAIR[3 + rng.int(0, 1)] : rng.pick(HAIR.slice(0, 3)), dark: '#1a1210', lip: '#6a3a32',
    top: rng.pick(vivid), sleeve: null, arm: null, legs: rng.pick(muted), shoes: rng.pick(['#222', '#3a2a1a', '#555', '#6a4a2a']),
    jacket: rng.pick(muted), vest: rng.pick(['#2b2b33', '#3a2a22', '#22303a']), shawl: rng.pick(vivid), topi: '#ffffff',
    tika: '#d01818', garland: '#ff8a10', prop: '#c8a050',
  };
  Object.assign(c, o.colors, overrides);
  if (outfitKey === 'saree' || outfitKey === 'kurtaW') { c.legs = c.legs || c.top; c.sleeve = c.sleeve || c.top; c.arm = c.arm || c.skin; }
  if (outfitKey === 'kurtaW') c.legs = rng.pick(['#f0e8d8', '#2a2a3a', c.top]);
  if (outfitKey === 'saree') c.legs = c.top;
  if (outfitKey === 'jacketM') { c.top = rng.pick(['#e8e8e8', '#335', '#a33', '#2a5']); c.sleeve = c.jacket; c.arm = c.jacket; }
  c.sleeve = c.sleeve || c.top; c.arm = c.arm || c.sleeve;
  return c;
}

// ---------- poses ----------
// returns Euler-ish rotations per joint: array of [rx, ry, rz] plus root offset y
export function newPose() { return { rot: JOINTS.map(() => [0, 0, 0]), lift: 0, lean: 0 }; }

const S = Math.sin, C = Math.cos;
export function computePose(pose, st, time) {
  const r = pose.rot;
  for (const a of r) { a[0] = 0; a[1] = 0; a[2] = 0; }
  pose.lift = 0;
  const ph = st.phase || 0;
  const sp = st.speed || 0; // 0 idle, ~1.4 walk, ~4.5 run
  const act = st.action || 'auto';
  const t = time + (st.seed || 0) * 10;
  const breathe = S(t * 1.6) * 0.02;
  // arms rest slightly away from the body
  r[JI.shL][2] = -0.08; r[JI.shR][2] = 0.08;
  r[JI.elL][0] = -0.12; r[JI.elR][0] = -0.12;
  if (act === 'auto' || act === 'walk' || act === 'carry') {
    const w = Math.min(1, sp / 1.4), run = Math.max(0, Math.min(1, (sp - 2.2) / 2.3));
    const amp = 0.38 * w + 0.32 * run;
    const s1 = S(ph), s2 = S(ph + Math.PI);
    r[JI.hipL][0] = -s1 * amp; r[JI.hipR][0] = -s2 * amp;
    r[JI.knL][0] = Math.max(0, S(ph - 1.2)) * (0.7 * w + 0.6 * run) + 0.05;
    r[JI.knR][0] = Math.max(0, S(ph + Math.PI - 1.2)) * (0.7 * w + 0.6 * run) + 0.05;
    r[JI.anL][0] = -r[JI.hipL][0] * 0.3; r[JI.anR][0] = -r[JI.hipR][0] * 0.3;
    if (act !== 'carry') {
      r[JI.shL][0] = s1 * amp * 0.9; r[JI.shR][0] = s2 * amp * 0.9;
      r[JI.elL][0] = -0.2 - run * 0.9 - Math.max(0, s1) * 0.2; r[JI.elR][0] = -0.2 - run * 0.9 - Math.max(0, s2) * 0.2;
    } else { r[JI.shR][0] = -0.35; r[JI.elR][0] = -0.3; r[JI.shL][0] = s1 * amp * 0.8; }
    r[JI.spine][0] = 0.05 * w + 0.22 * run; r[JI.spine][1] = S(ph) * 0.08 * w;
    r[JI.hips][1] = -S(ph) * 0.1 * w; r[JI.hips][2] = S(ph) * 0.03 * w;
    r[JI.head][0] = -0.05 * w - 0.1 * run;
    pose.lift = Math.abs(C(ph)) * (0.035 * w + 0.06 * run) - 0.02 * w - run * 0.05;
    if (sp < 0.05) {
      // idle: breathing, weight shift, look around
      r[JI.spine][0] = breathe; r[JI.hips][2] = S(t * 0.5) * 0.02;
      r[JI.head][1] = S(t * 0.37) * 0.35 * (S(t * 0.13) > 0.3 ? 1 : 0.2); r[JI.head][0] = S(t * 0.23) * 0.06;
      r[JI.shL][0] = S(t * 1.1) * 0.03; r[JI.shR][0] = -S(t * 1.1) * 0.03;
      r[JI.knL][0] = 0.04 + Math.max(0, S(t * 0.5)) * 0.08; r[JI.knR][0] = 0.04 + Math.max(0, -S(t * 0.5)) * 0.08;
    }
  } else if (act === 'sit' || act === 'sitDrink' || act === 'sitEat' || act === 'sitCards' || act === 'sitTalk') {
    // cross-legged on the floor / low stool
    pose.lift = -0.52;
    r[JI.hipL][0] = -1.45; r[JI.hipR][0] = -1.45; r[JI.hipL][1] = 0.55; r[JI.hipR][1] = -0.55;
    r[JI.hipL][2] = 0.6; r[JI.hipR][2] = -0.6;
    r[JI.knL][0] = 2.4; r[JI.knR][0] = 2.4;
    r[JI.spine][0] = 0.08 + breathe;
    r[JI.shL][0] = -0.35; r[JI.shR][0] = -0.35; r[JI.elL][0] = -0.9; r[JI.elR][0] = -0.9;
    r[JI.head][1] = S(t * 0.3) * 0.25;
    if (act === 'sitDrink') { const k = Math.max(0, S(t * 0.7)) ** 3; r[JI.shR][0] = -0.6 - k * 0.6; r[JI.elR][0] = -1.4 - k * 0.5; r[JI.shR][2] = -0.1; r[JI.head][0] = -0.12 * k; }
    if (act === 'sitEat') { const k = Math.max(0, S(t * 2.2)); r[JI.shR][0] = -0.6 - k * 0.5; r[JI.elR][0] = -1.3 - k * 0.6; r[JI.head][0] = 0.15; }
    if (act === 'sitCards') { r[JI.shL][0] = -0.75; r[JI.elL][0] = -1.1; r[JI.shR][0] = -0.7 - Math.max(0, S(t * 1.3)) * 0.3; r[JI.elR][0] = -0.8; r[JI.head][0] = 0.25; }
    if (act === 'sitTalk') { r[JI.shR][0] = -0.6 + S(t * 2.1) * 0.25; r[JI.elR][0] = -1.0 + S(t * 3.1) * 0.3; r[JI.head][1] = S(t * 0.9) * 0.3; }
  } else if (act === 'chair') {
    pose.lift = -0.45;
    r[JI.hipL][0] = -1.5; r[JI.hipR][0] = -1.5; r[JI.knL][0] = 1.5; r[JI.knR][0] = 1.5;
    r[JI.shL][0] = -0.3; r[JI.shR][0] = -0.3; r[JI.elL][0] = -0.7; r[JI.elR][0] = -0.7;
    r[JI.spine][0] = breathe - 0.05; r[JI.head][1] = S(t * 0.4) * 0.3;
  } else if (act === 'ride' || act === 'ride2') { // on a motorbike: knees up, hands on the bars (or on the rider)
    pose.lift = -0.45;
    r[JI.hipL][0] = -1.35; r[JI.hipR][0] = -1.35; r[JI.hipL][2] = 0.18; r[JI.hipR][2] = -0.18; r[JI.knL][0] = 1.7; r[JI.knR][0] = 1.7;
    r[JI.spine][0] = act === 'ride' ? 0.22 : 0.08;
    r[JI.shL][0] = -1.1; r[JI.shR][0] = -1.1; r[JI.elL][0] = -0.35; r[JI.elR][0] = -0.35; r[JI.shL][2] = 0.2; r[JI.shR][2] = -0.2;
    if (act === 'ride2') { r[JI.shL][0] = -0.6; r[JI.shR][0] = -0.6; r[JI.elL][0] = -1.0; r[JI.elR][0] = -1.0; r[JI.head][1] = 0.4; }
  } else if (act === 'squat') { // shopkeepers sitting on their heels behind goods
    pose.lift = -0.5; r[JI.hipL][0] = -1.9; r[JI.hipR][0] = -1.9; r[JI.knL][0] = 2.5; r[JI.knR][0] = 2.5; r[JI.anL][0] = -0.5; r[JI.anR][0] = -0.5;
    r[JI.spine][0] = 0.4; r[JI.head][0] = -0.3; r[JI.shL][0] = -0.6; r[JI.shR][0] = -0.6 + S(t * 1.5) * 0.2; r[JI.elL][0] = -0.5; r[JI.elR][0] = -0.6;
  } else if (act === 'wave' || act === 'talk' || act === 'sell') {
    r[JI.spine][0] = breathe;
    if (act === 'wave') { r[JI.shR][2] = 2.5; r[JI.elR][2] = 0.3 + S(t * 8) * 0.4; r[JI.shR][0] = -0.2; }
    else { r[JI.shR][0] = -0.5 + S(t * 2.3) * 0.25; r[JI.elR][0] = -0.9 + S(t * 3.3) * 0.25; r[JI.shL][0] = -0.3 + S(t * 1.7) * 0.15; r[JI.elL][0] = -0.6; r[JI.head][1] = S(t * 0.8) * 0.25; r[JI.head][0] = S(t * 2.7) * 0.05; }
  } else if (act === 'dance') {
    const b = t * 4.2;
    r[JI.spine][2] = S(b) * 0.12; r[JI.hips][1] = S(b) * 0.2;
    r[JI.shL][2] = -1.3 + S(b) * 0.4; r[JI.shR][2] = 1.3 + S(b) * 0.4; r[JI.elL][2] = -0.8; r[JI.elR][2] = 0.8;
    r[JI.hipL][0] = -Math.max(0, S(b)) * 0.4; r[JI.knL][0] = Math.max(0, S(b)) * 0.8; r[JI.hipR][0] = -Math.max(0, -S(b)) * 0.4; r[JI.knR][0] = Math.max(0, -S(b)) * 0.8;
    pose.lift = Math.abs(S(b)) * 0.05; r[JI.head][2] = S(b) * 0.1;
  } else if (act === 'madal') {
    const b = t * 4.2;
    r[JI.shL][0] = -0.5; r[JI.elL][0] = -1.0 + Math.max(0, S(b * 2)) * 0.4; r[JI.shL][1] = 0.3;
    r[JI.shR][0] = -0.5; r[JI.elR][0] = -1.0 + Math.max(0, S(b * 2 + 1.5)) * 0.4; r[JI.shR][1] = -0.3;
    r[JI.spine][2] = S(b) * 0.05; pose.lift = Math.abs(S(b)) * 0.02;
  } else if (act === 'kite') {
    r[JI.shL][0] = -1.9; r[JI.shR][0] = -1.6 - Math.max(0, S(t * 3)) * 0.3; r[JI.elL][0] = -0.3; r[JI.elR][0] = -0.6;
    r[JI.head][0] = -0.55; r[JI.spine][0] = -0.12;
  } else if (act === 'swing') {
    pose.lift = -0.45; r[JI.hipL][0] = -1.4; r[JI.hipR][0] = -1.4; r[JI.knL][0] = 1.2 + (st.swingK || 0) * 0.4; r[JI.knR][0] = 1.2 + (st.swingK || 0) * 0.4;
    r[JI.shL][0] = -2.7; r[JI.shR][0] = -2.7; r[JI.elL][0] = -0.2; r[JI.elR][0] = -0.2; r[JI.shL][2] = 0.15; r[JI.shR][2] = -0.15;
  } else if (act === 'stand-swing') {
    r[JI.shL][0] = -2.8; r[JI.shR][0] = -2.8; r[JI.shL][2] = 0.2; r[JI.shR][2] = -0.2; r[JI.knL][0] = 0.2 + (st.swingK || 0) * 0.5; r[JI.knR][0] = 0.2 + (st.swingK || 0) * 0.5; pose.lift = -(st.swingK || 0) * 0.1;
  } else if (act === 'bless') { // elder placing tika
    r[JI.shR][0] = -1.3; r[JI.elR][0] = -0.4 + S(t * 1.5) * 0.1; r[JI.spine][0] = 0.15; r[JI.head][0] = 0.2;
  } else if (act === 'bow') {
    r[JI.spine][0] = 0.45; r[JI.head][0] = 0.3; r[JI.shL][0] = -0.5; r[JI.shR][0] = -0.5; r[JI.elL][0] = -1.6; r[JI.elR][0] = -1.6; r[JI.shL][2] = 0.25; r[JI.shR][2] = -0.25;
  } else if (act === 'kneel') {
    pose.lift = -0.48; r[JI.hipL][0] = -0.1; r[JI.hipR][0] = -0.1; r[JI.knL][0] = 2.6; r[JI.knR][0] = 2.6; r[JI.spine][0] = 0.15 + breathe;
    r[JI.shL][0] = -0.5; r[JI.shR][0] = -0.5; r[JI.elL][0] = -1.4; r[JI.elR][0] = -1.4; r[JI.head][0] = 0.15;
  } else if (act === 'lie') {
    pose.lift = -0.8; r[JI.root][0] = -1.5;
  } else if (act === 'balance') {
    const k = st.tilt || 0;
    r[JI.spine][2] = -k * 0.5; r[JI.shL][2] = -1.2 + k; r[JI.shR][2] = 1.2 + k; r[JI.hips][2] = k * 0.2;
    r[JI.knL][0] = 0.3; r[JI.knR][0] = 0.3; pose.lift = -0.05;
  } else if (act === 'feed') {
    r[JI.spine][0] = 0.5; r[JI.shR][0] = -1.1; r[JI.elR][0] = -0.2; r[JI.knL][0] = 0.4; r[JI.knR][0] = 0.4; r[JI.hipL][0] = -0.3; r[JI.hipR][0] = -0.3; r[JI.head][0] = 0.3;
  }
  return pose;
}
