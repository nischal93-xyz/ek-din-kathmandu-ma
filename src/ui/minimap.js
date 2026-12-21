// Round minimap in the corner: streets, houses and landmarks painted once into an offscreen canvas,
// then drawn rotated with the camera around the player, plus the objective (or an arrow to it).
import { WALKABLE, POI, CITY } from '../world/layout.js';

const S = 4; // pixels per metre in the offscreen map
export class Minimap {
  constructor(game, canvas) {
    this.game = game; this.canvas = canvas; this.ctx = canvas.getContext('2d');
    const w = (CITY.x1 - CITY.x0 + 80) * S, h = (CITY.z1 - CITY.z0 + 80) * S;
    this.ox = CITY.x0 - 40; this.oz = CITY.z0 - 40;
    const m = document.createElement('canvas'); m.width = w; m.height = h;
    const c = m.getContext('2d');
    c.fillStyle = '#5a4a38'; c.fillRect(0, 0, w, h);
    const X = (x) => (x - this.ox) * S, Z = (z) => (z - this.oz) * S;
    // streets
    for (const [x0, z0, x1, z1, name] of WALKABLE) {
      c.fillStyle = name.endsWith('Road') ? '#3a3a40' : name === 'square' || name === 'stupaPlaza' || name === 'asan' ? '#c8a878' : '#b09070';
      c.fillRect(X(x0), Z(z0), (x1 - x0) * S, (z1 - z0) * S);
    }
    // houses
    for (const hs of game.houses || []) {
      c.save(); c.translate(X(hs.cx), Z(hs.cz)); c.rotate(-hs.ry);
      c.fillStyle = hs.isHome ? '#f2b53a' : '#8a4a32';
      c.fillRect(-hs.W / 2 * S, -hs.D / 2 * S, hs.W * S, hs.D * S);
      c.strokeStyle = 'rgba(0,0,0,0.35)'; c.lineWidth = 2; c.strokeRect(-hs.W / 2 * S, -hs.D / 2 * S, hs.W * S, hs.D * S);
      c.restore();
    }
    // landmarks
    const T = POI.temple; c.fillStyle = '#a5262e'; c.fillRect(X(T.x - 7.5), Z(T.z - 7.5), 15 * S, 15 * S);
    c.fillStyle = '#f2b53a'; c.fillRect(X(T.x - 3), Z(T.z - 3), 6 * S, 6 * S);
    const st = POI.stupa; c.fillStyle = '#f4f0e6'; c.beginPath(); c.arc(X(st.x), Z(st.z), 8 * S, 0, 7); c.fill();
    c.fillStyle = '#f2b53a'; c.beginPath(); c.arc(X(st.x), Z(st.z), 2 * S, 0, 7); c.fill();
    c.fillStyle = '#3a7a9a'; c.fillRect(X(-21), Z(7.5), 10 * S, 8 * S);
    this.map = m;
  }
  draw() {
    const g = this.game, c = this.ctx, W = this.canvas.width, H = this.canvas.height;
    const p = g.player.pos, yaw = g.cam.yaw;
    const zoom = 1.35; // canvas pixels per map pixel
    c.clearRect(0, 0, W, H);
    c.save();
    c.beginPath(); c.arc(W / 2, H / 2, W / 2, 0, 7); c.clip();
    c.fillStyle = '#4a3a2a'; c.fillRect(0, 0, W, H);
    c.translate(W / 2, H / 2);
    // rotate so the camera's forward points up
    c.rotate(yaw);
    c.scale(zoom, zoom);
    c.drawImage(this.map, -(p.x - this.ox) * S, -(p.z - this.oz) * S);
    c.restore();
    // objective
    const tg = g.missions?.target?.();
    if (tg && !g.player.scripted) {
      const dx = tg.x - p.x, dz = tg.z - p.z;
      const ca = Math.cos(yaw), sa = Math.sin(yaw);
      let sx = (dx * ca - dz * sa) * S * zoom, sy = (dx * sa + dz * ca) * S * zoom;
      const R = W / 2 - 16, d = Math.hypot(sx, sy);
      const t = g.time;
      if (d > R) {
        sx *= R / d; sy *= R / d;
        c.save(); c.translate(W / 2 + sx, H / 2 + sy); c.rotate(Math.atan2(sy, sx));
        c.fillStyle = '#ffd23f'; c.beginPath(); c.moveTo(14, 0); c.lineTo(-8, -10); c.lineTo(-8, 10); c.closePath(); c.fill();
        c.restore();
      } else {
        c.fillStyle = '#ffd23f'; c.beginPath(); c.arc(W / 2 + sx, H / 2 + sy, 9 + Math.sin(t * 4) * 2, 0, 7); c.fill();
        c.strokeStyle = '#5a1621'; c.lineWidth = 3; c.stroke();
      }
    }
    // the player arrow (heading relative to the camera)
    c.save(); c.translate(W / 2, H / 2); c.rotate(-(g.player.yaw - yaw) + Math.PI);
    c.fillStyle = '#fff4e0'; c.strokeStyle = '#a5262e'; c.lineWidth = 3;
    c.beginPath(); c.moveTo(0, -14); c.lineTo(10, 10); c.lineTo(0, 5); c.lineTo(-10, 10); c.closePath(); c.fill(); c.stroke();
    c.restore();
    // north marker
    c.save(); c.translate(W / 2, H / 2); c.rotate(yaw);
    c.fillStyle = '#fff4e0'; c.font = '700 22px sans-serif'; c.textAlign = 'center'; c.fillText('N', 0, -H / 2 + 26);
    c.restore();
  }
}
