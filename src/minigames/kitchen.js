// Mission 1 kitchen help: Aama calls out ingredients by their Nepali names, you hand her the right one
// from the masala dani before the pot boils over. Teaches a few kitchen words.
import { MiniGame, stars } from './base.js';
import { t, getLang, num } from '../core/i18n.js';

export const SPICES = [
  { id: 'besar', col: '#e8b020', shape: 'powder' },
  { id: 'jeera', col: '#8a6a3a', shape: 'seeds' },
  { id: 'lasun', col: '#f2ead8', shape: 'cloves' },
  { id: 'aduwa', col: '#d8b070', shape: 'root' },
  { id: 'khursani', col: '#c82010', shape: 'chili' },
  { id: 'nun', col: '#f8f8f8', shape: 'powder' },
  { id: 'dhaniya', col: '#4a8a2a', shape: 'leaves' },
  { id: 'methi', col: '#c89030', shape: 'seeds' },
  { id: 'tejpat', col: '#6a7a3a', shape: 'leaf' },
];

export class KitchenGame extends MiniGame {
  constructor(game) { super(game, 'mg_kitchen'); }
  play() {
    return this.run(() => {
      this.open({ canvas: true, meter: true });
      this.rounds = 8; this.round = 0; this.correct = 0; this.time = 0;
      this.order = [];
      const pool = SPICES.slice();
      for (let i = 0; i < this.rounds; i++) this.order.push(pool[(i * 4 + 1) % pool.length]);
      this.layout();
      this.next();
      this.onPointer = (x, y, kind) => { if (kind !== 'down') return; const s = this.hitTest(x, y); if (s) this.pick(s); };
      this.keys = (e) => { const n = +e.key; if (n >= 1 && n <= this.slots.length) this.pick(this.slots[n - 1]); };
      addEventListener('keydown', this.keys);
    });
  }
  layout() {
    // nine bowls in a ring like a real masala dani
    const W = innerWidth, H = innerHeight;
    const cx = W / 2, cy = H * 0.52, R = Math.min(W * 0.36, H * 0.27);
    this.R = R; this.cx = cx; this.cy = cy;
    this.slots = SPICES.map((s, i) => {
      const a = -Math.PI / 2 + (i / SPICES.length) * Math.PI * 2;
      return { ...s, x: cx + Math.cos(a) * R, y: cy + Math.sin(a) * R * 0.78, r: Math.max(30, R * 0.24), flash: 0 };
    });
  }
  next() {
    if (this.round >= this.rounds) {
      const score = this.correct / this.rounds;
      this.finish({ score, stars: stars(score), correct: this.correct });
      return;
    }
    this.want = this.order[this.round];
    this.limit = 6; this.left = this.limit;
    this.game.audio?.play('pop');
    this.autoT = 0.9 + (this.round % 3) * 0.3;
  }
  pick(s) {
    if (this.wait > 0) return;
    if (s.id === this.want.id) { this.correct++; s.flash = 1; this.game.audio?.play('coin'); this.say = t('kitchen_good'); }
    else { s.flash = -1; this.game.audio?.play('soft-fail'); this.say = t('kitchen_wrong', { x: this.label(this.want) }); }
    this.round++; this.wait = 0.8;
  }
  label(s) { return t('sp_' + s.id); }
  tick(dt) {
    this.time += dt;
    if (this.wait > 0) { this.wait -= dt; if (this.wait <= 0) { this.say = ''; this.next(); } }
    else {
      this.left -= dt;
      if (this.auto) { this.autoT -= dt; if (this.autoT <= 0) this.pick(this.slots.find((s) => s.id === this.want.id)); }
      if (this.left <= 0) { this.game.audio?.play('soft-fail'); this.say = t('kitchen_slow', { x: this.label(this.want) }); this.round++; this.wait = 1.0; }
    }
    this.setInfo(`${num(Math.min(this.round + 1, this.rounds))}/${num(this.rounds)}`);
    this.setMeter(this.wait > 0 ? 0 : this.left / this.limit);
    this.draw();
  }
  hitTest(x, y) { return this.slots.find((s) => Math.hypot(s.x - x, s.y - y) < s.r * 1.1); }
  draw() {
    const c = this.begin(), W = innerWidth, H = innerHeight;
    // warm vignette so the kitchen behind stays visible
    const gr = c.createRadialGradient(this.cx, this.cy, this.R * 0.3, this.cx, this.cy, this.R * 1.6);
    gr.addColorStop(0, 'rgba(30,14,8,0.55)'); gr.addColorStop(1, 'rgba(30,14,8,0)');
    c.fillStyle = gr; c.fillRect(0, 0, W, H);
    // steel tray
    c.fillStyle = '#9a9a9a'; c.beginPath(); c.ellipse(this.cx, this.cy, this.R * 1.32, this.R * 1.05, 0, 0, 7); c.fill();
    c.fillStyle = '#c8c8c8'; c.beginPath(); c.ellipse(this.cx, this.cy - 4, this.R * 1.28, this.R * 1.0, 0, 0, 7); c.fill();
    // Aama's request bubble in the centre
    if (this.want && this.wait <= 0) {
      c.fillStyle = 'rgba(255,244,224,0.95)'; roundRect(c, this.cx - 150, this.cy - 46, 300, 92, 18); c.fill();
      c.fillStyle = '#5a1621'; c.textAlign = 'center'; c.font = `700 15px ${font()}`;
      c.fillText(t('kitchen_ask'), this.cx, this.cy - 18);
      c.font = `800 26px ${font()}`; c.fillStyle = '#a5262e';
      c.fillText(t('spn_' + this.want.id), this.cx, this.cy + 14);
      if (getLang() === 'en') { c.font = `500 13px ${font()}`; c.fillStyle = '#5a4030'; c.fillText(t('spe_' + this.want.id), this.cx, this.cy + 34); }
    } else if (this.say) {
      c.fillStyle = 'rgba(255,244,224,0.95)'; roundRect(c, this.cx - 160, this.cy - 30, 320, 60, 18); c.fill();
      c.fillStyle = '#5a1621'; c.textAlign = 'center'; c.font = `700 17px ${font()}`; c.fillText(this.say, this.cx, this.cy + 6);
    }
    // bowls
    this.slots.forEach((s, i) => {
      s.flash *= 0.92;
      c.fillStyle = '#b8b8b8'; c.beginPath(); c.arc(s.x, s.y + 4, s.r, 0, 7); c.fill();
      c.fillStyle = '#e4e4e4'; c.beginPath(); c.arc(s.x, s.y, s.r, 0, 7); c.fill();
      drawSpice(c, s);
      if (Math.abs(s.flash) > 0.05) { c.strokeStyle = s.flash > 0 ? `rgba(90,220,90,${s.flash})` : `rgba(240,60,60,${-s.flash})`; c.lineWidth = 6; c.beginPath(); c.arc(s.x, s.y, s.r + 4, 0, 7); c.stroke(); }
      c.fillStyle = '#fff4e0'; c.textAlign = 'center'; c.font = `700 13px ${font()}`;
      c.shadowColor = '#000'; c.shadowBlur = 4;
      c.fillText((this.game.input.isTouch ? '' : `${i + 1} · `) + t('spn_' + s.id), s.x, s.y + s.r + 18);
      c.shadowBlur = 0;
    });
  }
  close() { removeEventListener('keydown', this.keys); super.close(); }
}

export function font() { return getComputedStyle(document.documentElement).getPropertyValue('--font') || 'sans-serif'; }
export function roundRect(c, x, y, w, h, r) { c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); }

function drawSpice(c, s) {
  const r = s.r * 0.78;
  const seed = s.id.length * 13;
  const rnd = (i) => { const v = Math.sin(seed * 9.1 + i * 12.9898) * 43758.5; return v - Math.floor(v); };
  c.save(); c.beginPath(); c.arc(s.x, s.y, r, 0, 7); c.clip();
  if (s.shape === 'powder') {
    const g = c.createRadialGradient(s.x - r * 0.3, s.y - r * 0.3, 2, s.x, s.y, r);
    g.addColorStop(0, lighten(s.col, 0.25)); g.addColorStop(1, s.col);
    c.fillStyle = g; c.fillRect(s.x - r, s.y - r, r * 2, r * 2);
    for (let i = 0; i < 40; i++) { c.fillStyle = `rgba(0,0,0,${0.06 * rnd(i)})`; c.fillRect(s.x - r + rnd(i + 1) * r * 2, s.y - r + rnd(i + 2) * r * 2, 2, 2); }
  } else {
    c.fillStyle = s.shape === 'leaves' || s.shape === 'leaf' ? '#3a2a1a' : '#2a1a10'; c.fillRect(s.x - r, s.y - r, r * 2, r * 2);
    const n = s.shape === 'seeds' ? 70 : s.shape === 'cloves' ? 9 : s.shape === 'chili' ? 7 : s.shape === 'root' ? 4 : 10;
    for (let i = 0; i < n; i++) {
      const x = s.x - r + rnd(i) * r * 2, y = s.y - r + rnd(i + 50) * r * 2, a = rnd(i + 99) * 6.28;
      c.save(); c.translate(x, y); c.rotate(a); c.fillStyle = i % 3 ? s.col : lighten(s.col, 0.15);
      c.beginPath();
      if (s.shape === 'seeds') c.ellipse(0, 0, r * 0.08, r * 0.035, 0, 0, 7);
      else if (s.shape === 'cloves') c.ellipse(0, 0, r * 0.22, r * 0.14, 0, 0, 7);
      else if (s.shape === 'chili') { c.ellipse(0, 0, r * 0.45, r * 0.09, 0, 0, 7); }
      else if (s.shape === 'root') c.ellipse(0, 0, r * 0.5, r * 0.2, 0, 0, 7);
      else c.ellipse(0, 0, r * 0.35, r * 0.16, 0, 0, 7);
      c.fill(); c.restore();
    }
  }
  c.restore();
}
function lighten(hex, k) {
  const n = parseInt(hex.slice(1), 16), r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255;
  const f = (v) => Math.round(v + (255 - v) * k);
  return `rgb(${f(r)},${f(g)},${f(b)})`;
}
