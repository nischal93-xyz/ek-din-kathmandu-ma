// Mission 4: folding momos with Didi. A ring closes in on each pleat point around the wrapper:
// pinch (click / tap / Space) when it touches the point. Neat pleats make a pretty momo.
import { MiniGame, stars } from './base.js';
import { t, num } from '../core/i18n.js';
import { font, roundRect } from './kitchen.js';

export class MomoGame extends MiniGame {
  constructor(game) { super(game, 'mg_momo'); }
  play() {
    return this.run(() => {
      this.open({ canvas: true });
      this.count = 6; this.made = []; this.pleats = 7;
      this.newMomo();
      this.onPointer = (x, y, kind) => { if (kind === 'down') this.pinch(); };
      this.keys = (e) => { if (e.code === 'Space' || e.code === 'KeyE') { e.preventDefault(); this.pinch(); } };
      addEventListener('keydown', this.keys);
    });
  }
  newMomo() {
    this.cur = { k: 0, acc: [], ring: 1.6, pause: 0.5 };
  }
  pinch() {
    const m = this.cur;
    if (!m || m.pause > 0 || m.k >= this.pleats) return;
    // ring radius 1 = exactly on the point
    const err = Math.abs(m.ring - 1);
    this.advance(Math.max(0, 1 - err / 0.45));
  }
  advance(a) {
    const m = this.cur;
    m.acc.push(a);
    this.game.audio?.play(a > 0.6 ? 'pop' : 'soft-fail');
    this.flash = { a, t: 0.5 };
    m.k++; m.ring = 1.6;
    if (m.k >= this.pleats) {
      const q = m.acc.reduce((s, v) => s + v, 0) / m.acc.length;
      this.made.push(q);
      this.game.audio?.play(q > 0.7 ? 'coin' : 'click');
      this.say = q > 0.8 ? t('momo_great') : q > 0.55 ? t('momo_ok') : t('momo_funny');
      m.pause = 1.1; m.doneQ = q;
    }
  }
  tick(dt) {
    const m = this.cur;
    if (this.flash) { this.flash.t -= dt; if (this.flash.t <= 0) this.flash = null; }
    if (m.pause > 0) {
      m.pause -= dt;
      if (m.pause <= 0 && m.k >= this.pleats) {
        if (this.made.length >= this.count) {
          const score = this.made.reduce((s, v) => s + v, 0) / this.made.length;
          return this.finish({ score, stars: stars(score), made: this.made.length });
        }
        this.say = ''; this.newMomo();
      }
    } else {
      // speed grows a little with each momo
      m.ring -= dt * (0.8 + this.made.length * 0.08);
      if (m.ring < 0.45) this.advance(0);
      if (this.auto && Math.abs(m.ring - 1) < 0.06) this.pinch();
    }
    this.setInfo(`${t('momo_count')} ${num(this.made.length)}/${num(this.count)}`);
    this.draw();
  }
  draw() {
    const c = this.begin(), W = innerWidth, H = innerHeight;
    const m = this.cur;
    const cx = W / 2, cy = H * 0.5, R = Math.min(W, H) * 0.24;
    c.fillStyle = 'rgba(25,12,8,0.45)'; c.fillRect(0, 0, W, H);
    // wooden board
    c.fillStyle = '#8a5a34'; roundRect(c, cx - R * 1.6, cy - R * 1.3, R * 3.2, R * 2.6, 24); c.fill();
    c.strokeStyle = 'rgba(0,0,0,0.12)'; c.lineWidth = 2;
    for (let i = 1; i < 8; i++) { c.beginPath(); c.moveTo(cx - R * 1.6, cy - R * 1.3 + i * R * 0.33); c.lineTo(cx + R * 1.6, cy - R * 1.3 + i * R * 0.33 + 6); c.stroke(); }
    // wrapper + filling
    c.fillStyle = '#f6efe2'; c.beginPath(); c.arc(cx, cy, R, 0, 7); c.fill();
    c.fillStyle = '#e8dcc8'; c.beginPath(); c.arc(cx, cy, R * 0.96, 0, 7); c.fill();
    const fg = c.createRadialGradient(cx - R * 0.1, cy - R * 0.1, 2, cx, cy, R * 0.45);
    fg.addColorStop(0, '#9a6a4a'); fg.addColorStop(0.7, '#7a5038'); fg.addColorStop(1, '#5a7a3a');
    c.fillStyle = fg; c.beginPath(); c.arc(cx, cy, R * 0.42, 0, 7); c.fill();
    for (let i = 0; i < 24; i++) { const a = i * 2.4, r = (i % 7) / 7 * R * 0.38; c.fillStyle = i % 3 ? '#4a8a2a' : '#c8a060'; c.fillRect(cx + Math.cos(a) * r, cy + Math.sin(a) * r, 4, 3); }
    // pleat points around the edge, the folded ones drawn as pinches
    for (let i = 0; i < this.pleats; i++) {
      const a = -Math.PI + 0.25 + (i / (this.pleats - 1)) * (Math.PI * 2 - 0.5);
      const px = cx + Math.cos(a) * R * 0.92, py = cy + Math.sin(a) * R * 0.92;
      if (i < m.k) {
        const q = m.acc[i];
        c.strokeStyle = q > 0.6 ? '#c8b898' : '#d8a090'; c.lineWidth = 5;
        c.beginPath(); c.moveTo(px, py); c.lineTo(cx + Math.cos(a) * R * 0.5, cy + Math.sin(a) * R * 0.5); c.stroke();
      } else if (i === m.k && m.pause <= 0) {
        c.fillStyle = '#f2b53a'; c.beginPath(); c.arc(px, py, 9, 0, 7); c.fill();
        c.strokeStyle = Math.abs(m.ring - 1) < 0.15 ? '#7ae07a' : '#fff4e0'; c.lineWidth = 3;
        c.beginPath(); c.arc(px, py, 9 + (m.ring - 1) * 90 + 12, 0, 7); c.stroke();
      } else { c.fillStyle = 'rgba(160,140,110,0.6)'; c.beginPath(); c.arc(px, py, 6, 0, 7); c.fill(); }
    }
    // finished momos on a steel plate
    const py = H * 0.86;
    this.made.forEach((q, i) => {
      const x = cx + (i - (this.count - 1) / 2) * 56;
      c.fillStyle = '#f4ecdc'; c.beginPath(); c.ellipse(x, py, 22, 17, 0, 0, 7); c.fill();
      c.strokeStyle = q > 0.6 ? '#c8b898' : '#d8a090'; c.lineWidth = 2;
      for (let k = -2; k <= 2; k++) { c.beginPath(); c.moveTo(x, py - 15); c.lineTo(x + k * 7, py + 4); c.stroke(); }
      c.fillStyle = '#e0d4c0'; c.beginPath(); c.arc(x, py - 15, 4, 0, 7); c.fill();
    });
    if (this.say) { c.fillStyle = '#fff4e0'; c.textAlign = 'center'; c.font = `800 22px ${font()}`; c.shadowColor = '#000'; c.shadowBlur = 6; c.fillText(this.say, cx, cy - R * 1.4); c.shadowBlur = 0; }
    if (this.flash) { c.fillStyle = this.flash.a > 0.6 ? 'rgba(120,230,120,0.9)' : 'rgba(255,170,140,0.9)'; c.textAlign = 'center'; c.font = `800 20px ${font()}`; c.fillText(this.flash.a > 0.85 ? t('perfect') : this.flash.a > 0.6 ? t('good') : t('oops'), cx, cy + R * 1.45); }
  }
  close() { removeEventListener('keydown', this.keys); super.close(); }
}
