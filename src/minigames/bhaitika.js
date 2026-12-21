// Mission 6: Bhai Tika. Didi puts the seven-colour tika (saptarangi) on her brother's forehead,
// one colour at a time. She shows the order once; hand her the colours in the same order.
import { MiniGame, stars } from './base.js';
import { t, num } from '../core/i18n.js';
import { font, roundRect } from './kitchen.js';

export const TIKA = [
  { id: 'rato', c: '#e01818' }, { id: 'pahelo', c: '#f2c018' }, { id: 'hariyo', c: '#1a8a3a' }, { id: 'nilo', c: '#1a4ac8' },
  { id: 'seto', c: '#f2f2f2' }, { id: 'gulabi', c: '#d8308a' }, { id: 'suntala', c: '#f07818' },
];
const ORDER = [4, 0, 1, 2, 3, 5, 6];

export class BhaiTikaGame extends MiniGame {
  constructor(game) { super(game, 'mg_bhai'); }
  play() {
    return this.run(() => {
      this.open({ canvas: true });
      this.phase = 'show'; this.showI = -1; this.showT = 0.6; this.k = 0; this.mistakes = 0; this.flash = null;
      this.onPointer = (x, y, kind) => { if (kind === 'down') this.tap(x, y); };
      this.keys = (e) => { const n = +e.key; if (n >= 1 && n <= 7) this.pick(n - 1); };
      addEventListener('keydown', this.keys);
      this.autoT = 0.5;
    });
  }
  pos() {
    const W = innerWidth, H = innerHeight, R = Math.min(W * 0.34, H * 0.3);
    // a fan of bowls on the upper half of the plate, ends lifted so they stay on the brass
    return TIKA.map((c, i) => { const a = Math.PI + 0.14 + (i / 6) * (Math.PI - 0.28); return { i, x: W / 2 + Math.cos(a) * R, y: H * 0.62 + Math.sin(a) * R * 0.75, r: Math.max(24, R * 0.13) }; });
  }
  tap(x, y) { const p = this.pos().find((q) => Math.hypot(q.x - x, q.y - y) < q.r + 8); if (p) this.pick(p.i); }
  pick(i) {
    if (this.phase !== 'play') return;
    if (i === ORDER[this.k]) {
      this.k++; this.flash = { i, ok: true, t: 0.4 }; this.game.audio?.play('pop');
      if (this.k >= ORDER.length) { this.phase = 'done'; this.endT = 1.2; this.game.audio?.play('success'); }
    } else {
      this.mistakes++; this.flash = { i, ok: false, t: 0.5 }; this.game.audio?.play('soft-fail');
      // Didi laughs and shows the rest again
      this.phase = 'show'; this.showI = this.k - 1; this.showT = 0.9;
    }
  }
  tick(dt) {
    if (this.flash) { this.flash.t -= dt; if (this.flash.t <= 0) this.flash = null; }
    if (this.phase === 'show') {
      this.showT -= dt;
      if (this.showT <= 0) { this.showI++; this.showT = 0.65; if (this.showI < ORDER.length) this.game.audio?.play('tick'); else { this.phase = 'play'; this.showI = -1; } }
    } else if (this.phase === 'play' && this.auto) {
      this.autoT -= dt; if (this.autoT <= 0) { this.pick(ORDER[this.k]); this.autoT = 0.35; }
    } else if (this.phase === 'done') {
      this.endT -= dt;
      if (this.endT <= 0) { const score = Math.max(0, 1 - this.mistakes * 0.15); return this.finish({ score, stars: stars(score), mistakes: this.mistakes }); }
    }
    this.setInfo(`${num(this.k)}/${num(ORDER.length)}`);
    this.draw();
  }
  draw() {
    const c = this.begin(), W = innerWidth, H = innerHeight;
    c.fillStyle = 'rgba(20,10,8,0.3)'; c.fillRect(0, 0, W, H);
    // brass plate
    const ps = this.pos();
    const R = Math.min(W * 0.34, H * 0.3);
    const gr = c.createRadialGradient(W / 2, H * 0.62, 10, W / 2, H * 0.62, R * 1.3);
    gr.addColorStop(0, '#f0c860'); gr.addColorStop(1, '#a8741c');
    c.fillStyle = gr; c.beginPath(); c.ellipse(W / 2, H * 0.62, R * 1.25, R * 0.95, 0, Math.PI, 0); c.lineTo(W / 2 + R * 1.25, H * 0.62 + 30); c.lineTo(W / 2 - R * 1.25, H * 0.62 + 30); c.fill();
    const active = this.phase === 'show' && this.showI >= 0 && this.showI < ORDER.length ? ORDER[this.showI] : -1;
    for (const p of ps) {
      const col = TIKA[p.i].c;
      const lit = active === p.i || (this.flash && this.flash.i === p.i);
      c.shadowColor = lit ? '#fff4e0' : 'transparent'; c.shadowBlur = lit ? 24 : 0;
      c.fillStyle = col; c.beginPath(); c.arc(p.x, p.y, p.r * (lit ? 1.2 : 1), 0, 7); c.fill();
      c.shadowBlur = 0;
      if (this.flash && this.flash.i === p.i && !this.flash.ok) { c.strokeStyle = '#ff6060'; c.lineWidth = 4; c.stroke(); }
      c.fillStyle = '#fff4e0'; c.textAlign = 'center'; c.font = `700 12px ${font()}`; c.shadowColor = '#000'; c.shadowBlur = 4;
      c.fillText((this.game.input.isTouch ? '' : p.i + 1 + ' · ') + t('tk_' + TIKA[p.i].id), p.x, p.y + p.r + 16); c.shadowBlur = 0;
    }
    // forehead strip showing the colours placed so far
    const sx = W / 2 - 3.5 * 26;
    c.fillStyle = 'rgba(30,16,24,0.8)'; roundRect(c, sx - 16, H * 0.17 - 26, 7 * 26 + 32, 52, 14); c.fill();
    for (let i = 0; i < ORDER.length; i++) { c.fillStyle = i < this.k ? TIKA[ORDER[i]].c : 'rgba(255,255,255,0.12)'; c.beginPath(); c.ellipse(sx + i * 26 + 13, H * 0.17, 8, 16, 0, 0, 7); c.fill(); }
    c.fillStyle = '#fff4e0'; c.font = `700 16px ${font()}`; c.textAlign = 'center';
    c.fillText(this.phase === 'show' ? t('bt_watch') : this.phase === 'play' ? t('bt_your_turn') : t('bt_done'), W / 2, H * 0.17 + 48);
  }
  close() { removeEventListener('keydown', this.keys); super.close(); }
}
