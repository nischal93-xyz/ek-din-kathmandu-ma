// Mission 6: make a rangoli at the doorway. Pick a coloured powder, then tap a part of the pattern;
// the design is symmetrical so the colour pours into every matching petal. Copy Didi's design.
import { MiniGame, stars } from './base.js';
import { t, num } from '../core/i18n.js';
import { font, roundRect } from './kitchen.js';

const COLORS = ['#e8202a', '#f2b51a', '#1f9a4a', '#2a5ad8', '#f6f2ea', '#d8308a'];
// groups: ring index 0 = centre; rings 1..4 each split into two alternating petal sets
const GROUPS = [[0, 0], [1, 0], [1, 1], [2, 0], [2, 1], [3, 0], [3, 1], [4, 0], [4, 1]];
const DESIGN = [1, 0, 4, 5, 1, 2, 3, 0, 1];

export class RangoliGame extends MiniGame {
  constructor(game) { super(game, 'mg_rangoli'); }
  play() {
    return this.run(() => {
      this.open({ canvas: true });
      this.fill = GROUPS.map(() => -1);
      this.sel = 0; this.time = 0; this.pour = [];
      this.onPointer = (x, y, kind) => { if (kind === 'down') this.tap(x, y); };
      this.keys = (e) => { const n = +e.key; if (n >= 1 && n <= COLORS.length) this.sel = n - 1; };
      addEventListener('keydown', this.keys);
      this.autoT = 0.5;
    });
  }
  geom() {
    const W = innerWidth, H = innerHeight, small = W < 700;
    const cx = small ? W / 2 : W * 0.46, cy = small ? H * 0.44 : H * 0.52, R = Math.min(W * (small ? 0.42 : 0.3), H * 0.34);
    return { W, H, cx, cy, R, small };
  }
  // which group is under the pointer?
  groupAt(x, y) {
    const { cx, cy, R } = this.geom();
    const dx = x - cx, dy = y - cy, d = Math.hypot(dx, dy) / R;
    if (d > 1.02) return -1;
    if (d < 0.18) return 0;
    const ring = Math.min(4, 1 + Math.floor((d - 0.18) / 0.21));
    const sec = Math.floor(((Math.atan2(dy, dx) + Math.PI * 2 + Math.PI / 8) % (Math.PI * 2)) / (Math.PI / 4));
    return GROUPS.findIndex((gr) => gr[0] === ring && gr[1] === sec % 2);
  }
  tap(x, y) {
    const { cx, cy, R, small, W, H } = this.geom();
    // palette
    const pal = this.palette();
    const p = pal.find((q) => Math.hypot(q.x - x, q.y - y) < q.r + 6);
    if (p) { this.sel = p.i; this.game.audio?.play('click'); return; }
    const gi = this.groupAt(x, y);
    if (gi < 0) return;
    this.fill[gi] = this.sel;
    this.pour.push({ gi, t: 0.4 });
    this.game.audio?.play('pour');
    void cx; void cy; void R; void small; void W; void H;
    if (this.fill.every((f) => f >= 0) && !this.ending) this.ending = 1.4;
  }
  palette() {
    const { W, H, small, cx, R } = this.geom();
    return COLORS.map((c, i) => small
      ? { i, c, x: W / 2 + (i - 2.5) * 54, y: H - 150, r: 22 }
      : { i, c, x: cx + R * 1.35 + 40, y: H * 0.26 + i * 62, r: 24 });
  }
  tick(dt) {
    this.time += dt;
    if (this.auto) {
      this.autoT -= dt;
      if (this.autoT <= 0 && !this.ending) {
        const gi = this.fill.findIndex((f, i) => f !== DESIGN[i]);
        if (gi >= 0) { this.sel = DESIGN[gi]; this.fill[gi] = this.sel; this.game.audio?.play('pour'); if (this.fill.every((f) => f >= 0)) this.ending = 1.4; }
        this.autoT = 0.4;
      }
    }
    for (const p of this.pour) p.t -= dt;
    this.pour = this.pour.filter((p) => p.t > 0);
    const match = this.fill.filter((f, i) => f === DESIGN[i]).length;
    this.setInfo(`${t('rg_match')} ${num(match)}/${num(GROUPS.length)}`);
    this.draw();
    if (this.ending) {
      this.ending -= dt;
      if (this.ending <= 0) { const score = match / GROUPS.length; this.finish({ score, stars: stars(score), match }); }
    }
  }
  drawMandala(c, cx, cy, R, fills, ghost) {
    // floor-like base
    c.save();
    c.fillStyle = ghost ? 'rgba(60,40,30,0.85)' : 'rgba(70,46,34,0.92)';
    c.beginPath(); c.arc(cx, cy, R * 1.06, 0, 7); c.fill();
    for (let gi = GROUPS.length - 1; gi >= 0; gi--) {
      const [ring, par] = GROUPS[gi];
      const col = fills[gi] >= 0 ? COLORS[fills[gi]] : null;
      c.fillStyle = col || 'rgba(255,255,255,0.06)';
      c.strokeStyle = col ? 'rgba(0,0,0,0.25)' : 'rgba(255,244,224,0.45)';
      c.lineWidth = ghost ? 1 : 2;
      if (ring === 0) { c.beginPath(); c.arc(cx, cy, R * 0.18, 0, 7); c.fill(); c.stroke(); continue; }
      const r0 = R * (0.18 + (ring - 1) * 0.21), r1 = r0 + R * 0.21;
      for (let s = 0; s < 8; s++) {
        if (s % 2 !== par) continue;
        const a = (s / 8) * Math.PI * 2, w = Math.PI / 8;
        c.beginPath();
        // petal: pointed outer edge, rounded inner edge
        c.moveTo(cx + Math.cos(a - w) * r0, cy + Math.sin(a - w) * r0);
        c.quadraticCurveTo(cx + Math.cos(a - w) * r1, cy + Math.sin(a - w) * r1, cx + Math.cos(a) * (r1 + R * 0.02), cy + Math.sin(a) * (r1 + R * 0.02));
        c.quadraticCurveTo(cx + Math.cos(a + w) * r1, cy + Math.sin(a + w) * r1, cx + Math.cos(a + w) * r0, cy + Math.sin(a + w) * r0);
        c.arc(cx, cy, r0, a + w, a - w, true);
        c.fill(); c.stroke();
      }
    }
    // dotted outline like a real chalk guide
    if (!ghost) { c.fillStyle = 'rgba(255,244,224,0.6)'; for (let i = 0; i < 48; i++) { const a = (i / 48) * Math.PI * 2; c.beginPath(); c.arc(cx + Math.cos(a) * R * 1.03, cy + Math.sin(a) * R * 1.03, 2, 0, 7); c.fill(); } }
    c.restore();
  }
  draw() {
    const c = this.begin();
    const { W, H, cx, cy, R, small } = this.geom();
    c.fillStyle = 'rgba(20,10,8,0.35)'; c.fillRect(0, 0, W, H);
    this.drawMandala(c, cx, cy, R, this.fill, false);
    // pour sparkle
    for (const p of this.pour) { c.fillStyle = `rgba(255,240,200,${p.t})`; c.beginPath(); c.arc(cx, cy, R * (1.1 - p.t), 0, 7); c.fill(); }
    // Didi's design (the guide)
    const gx = small ? 70 : cx - R * 1.35 - 70, gy = small ? 120 : H * 0.3, gr = small ? 50 : 70;
    c.fillStyle = 'rgba(30,16,24,0.8)'; roundRect(c, gx - gr - 12, gy - gr - 34, gr * 2 + 24, gr * 2 + 46, 14); c.fill();
    c.fillStyle = '#f2b53a'; c.font = `700 13px ${font()}`; c.textAlign = 'center'; c.fillText(t('rg_design'), gx, gy - gr - 14);
    this.drawMandala(c, gx, gy, gr, DESIGN, true);
    // palette
    for (const p of this.palette()) {
      c.fillStyle = p.c; c.beginPath(); c.arc(p.x, p.y, p.r, 0, 7); c.fill();
      c.lineWidth = p.i === this.sel ? 5 : 2; c.strokeStyle = p.i === this.sel ? '#fff4e0' : 'rgba(0,0,0,0.4)'; c.stroke();
      if (!small && !this.game.input.isTouch) { c.fillStyle = '#fff4e0'; c.font = `700 12px ${font()}`; c.fillText(String(p.i + 1), p.x + p.r + 12, p.y + 4); }
    }
  }
  close() { removeEventListener('keydown', this.keys); super.close(); }
}
