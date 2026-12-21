// Mission 6: Deusi-Bhailo at the neighbours' doors. Play the madal in time: notes fall down two
// lanes, DHIN (low drum, F / ◀) and TA (high drum, J / ▶). The neighbours reward a good song
// with sel roti and money.
import { MiniGame, stars } from './base.js';
import { el } from '../core/util.js';
import { t, num } from '../core/i18n.js';
import { font } from './kitchen.js';

// a lively 8-beat madal pattern (0 = dhin, 1 = ta), in eighth notes; null = rest
const BAR = [0, null, 1, 1, 0, 1, null, 1, 0, 0, 1, null, 0, 1, 1, null];
export class DeusiGame extends MiniGame {
  constructor(game, round = 0) { super(game, 'mg_deusi'); this.round = round; }
  play() {
    return this.run(() => {
      this.open({ canvas: true, buttons: [{ label: 'ds_dhin', down: () => this.hit(0) }, { label: 'ds_ta', down: () => this.hit(1) }] });
      this.lyric = el('div', 'mb-caption', ''); this.root.appendChild(this.lyric);
      const bpm = 96 + this.round * 8, eighth = 60 / bpm / 2;
      this.notes = [];
      const bars = 4;
      for (let b = 0; b < bars; b++) BAR.forEach((n, i) => { if (n !== null) this.notes.push({ t: 2.0 + (b * BAR.length + i) * eighth, lane: n, done: false }); });
      this.len = 2.0 + bars * BAR.length * eighth + 1;
      this.time = 0; this.score = 0; this.hits = 0; this.misses = 0; this.combo = 0; this.fx = [];
      this.keys = (e) => { if (['KeyF', 'ArrowLeft', 'KeyA'].includes(e.code)) this.hit(0); if (['KeyJ', 'ArrowRight', 'KeyD'].includes(e.code)) this.hit(1); };
      addEventListener('keydown', this.keys);
      this.onPointer = (x, y, kind) => { if (kind === 'down') this.hit(x < innerWidth / 2 ? 0 : 1); };
      this.lyricI = 0; this.nextLyric = 0.5;
    });
  }
  hit(lane) {
    const g = this.game;
    g.audio?.madal(lane ? 'ta' : 'dhin');
    // nearest pending note in this lane
    let best = null, bd = 1;
    for (const n of this.notes) { if (n.done || n.lane !== lane) continue; const d = Math.abs(n.t - this.time); if (d < bd) { bd = d; best = n; } }
    if (best && bd < 0.16) {
      best.done = true; this.hits++; this.combo++;
      const q = bd < 0.07 ? 1 : 0.6;
      this.score += q;
      this.fx.push({ lane, txt: q === 1 ? t('perfect') : t('good'), t: 0.5 });
    } else { this.combo = 0; this.fx.push({ lane, txt: '·', t: 0.3 }); }
  }
  tick(dt) {
    this.time += dt;
    for (const n of this.notes) {
      if (!n.done && this.time - n.t > 0.18) { n.done = true; n.miss = true; this.misses++; this.combo = 0; }
      if (this.auto && !n.done && Math.abs(n.t - this.time) < 0.03) this.hit(n.lane);
    }
    for (const f of this.fx) f.t -= dt;
    this.fx = this.fx.filter((f) => f.t > 0);
    this.nextLyric -= dt;
    if (this.nextLyric <= 0) { const k = this.lyricI++ % 4; this.lyric.textContent = t('ds_lyric_' + k); this.lyric.style.opacity = 1; this.nextLyric = 2.2; }
    this.setInfo(`🥁 ${num(this.hits)}/${num(this.notes.length)}${this.combo > 3 ? ' · ×' + num(this.combo) : ''}`);
    this.draw();
    if (this.time > this.len) { const score = this.score / this.notes.length; this.finish({ score, stars: stars(score), hits: this.hits }); }
  }
  draw() {
    const c = this.begin(), W = innerWidth, H = innerHeight;
    const lw = Math.min(110, W * 0.22), x0 = W / 2 - lw - 8, x1 = W / 2 + 8, hitY = H * 0.72, speed = H * 0.42; // px per second
    c.fillStyle = 'rgba(20,10,8,0.45)'; c.fillRect(x0 - 10, 0, lw * 2 + 36, H);
    [[x0, '#a5262e', 'ds_dhin'], [x1, '#f2b53a', 'ds_ta']].forEach(([x, col, key], lane) => {
      c.fillStyle = 'rgba(255,255,255,0.06)'; c.fillRect(x, 0, lw, H);
      c.strokeStyle = col; c.lineWidth = 4; c.beginPath(); c.ellipse(x + lw / 2, hitY, lw * 0.42, 16, 0, 0, 7); c.stroke();
      c.fillStyle = '#fff4e0'; c.font = `800 15px ${font()}`; c.textAlign = 'center';
      c.fillText(t(key) + (this.game.input.isTouch ? '' : lane ? '  (J)' : '  (F)'), x + lw / 2, hitY + 44);
      for (const f of this.fx) if (f.lane === lane) { c.fillStyle = `rgba(255,240,200,${f.t * 2})`; c.font = `800 18px ${font()}`; c.fillText(f.txt, x + lw / 2, hitY - 40 - (0.5 - f.t) * 40); }
    });
    for (const n of this.notes) {
      if (n.done && !n.miss) continue;
      const y = hitY - (n.t - this.time) * speed;
      if (y < -30 || y > H + 30) continue;
      const x = (n.lane ? x1 : x0) + lw / 2;
      c.globalAlpha = n.miss ? 0.25 : 1;
      c.fillStyle = n.lane ? '#f2b53a' : '#d8402e';
      c.beginPath(); c.ellipse(x, y, lw * 0.36, 13, 0, 0, 7); c.fill();
      c.fillStyle = 'rgba(255,255,255,0.5)'; c.beginPath(); c.ellipse(x, y - 4, lw * 0.22, 4, 0, 0, 7); c.fill();
      c.globalAlpha = 1;
    }
  }
  close() { removeEventListener('keydown', this.keys); super.close(); }
}
