// Mission 7: a friendly game of cards with Buwa and Didi on the mat. Five tricks: they lay down
// a card each, you answer with one of yours; the highest card takes the trick.
import { MiniGame, stars } from './base.js';
import { t, num } from '../core/i18n.js';
import { font, roundRect } from './kitchen.js';
import { makeRng } from '../core/rng.js';

const RANKS = ['2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K', 'A'];
const SUITS = ['♠', '♥', '♦', '♣'];

export class CardsGame extends MiniGame {
  constructor(game) { super(game, 'mg_cards'); }
  play() {
    return this.run(() => {
      this.open({ canvas: true });
      const rng = makeRng(Math.floor(Math.random() * 1e6));
      const deck = [];
      for (let s = 0; s < 4; s++) for (let r = 0; r < 13; r++) deck.push({ r, s });
      for (let i = deck.length - 1; i > 0; i--) { const j = Math.floor(rng() * (i + 1)); [deck[i], deck[j]] = [deck[j], deck[i]]; }
      this.hand = deck.splice(0, 5).sort((a, b) => a.r - b.r);
      this.buwa = deck.splice(0, 5); this.didi = deck.splice(0, 5);
      this.trick = 0; this.won = 0; this.table = null; this.msg = ''; this.wait = 0.6;
      this.onPointer = (x, y, kind) => { if (kind === 'down') this.tap(x, y); };
      this.keys = (e) => { const n = +e.key; if (n >= 1 && n <= this.hand.length) this.play_(n - 1); };
      addEventListener('keydown', this.keys);
      this.deal();
    });
  }
  deal() {
    // Buwa and Didi lead with a random card each
    const pick = (h) => h.splice(Math.floor(Math.random() * h.length), 1)[0];
    this.table = { buwa: pick(this.buwa), didi: pick(this.didi), me: null };
    this.game.audio?.play('cards');
    this.msg = t('cd_your_turn');
  }
  cardRects() {
    const W = innerWidth, H = innerHeight, cw = Math.min(86, W / 6.5), ch = cw * 1.45;
    return this.hand.map((c, i) => ({ i, x: W / 2 + (i - (this.hand.length - 1) / 2) * (cw + 10) - cw / 2, y: H - ch - 110, w: cw, h: ch }));
  }
  tap(x, y) { const r = this.cardRects().find((q) => x > q.x && x < q.x + q.w && y > q.y && y < q.y + q.h); if (r) this.play_(r.i); }
  play_(i) {
    if (!this.table || this.table.me || this.wait > 0 || this.trick >= 5) return;
    const card = this.hand.splice(i, 1)[0];
    this.table.me = card;
    this.game.audio?.play('cards');
    const top = Math.max(this.table.buwa.r, this.table.didi.r);
    if (card.r >= top) { this.won++; this.msg = t('cd_win'); this.game.audio?.play('coin'); }
    else { this.msg = this.table.buwa.r >= this.table.didi.r ? t('cd_buwa_wins') : t('cd_didi_wins'); }
    this.trick++; this.wait = 1.4;
  }
  tick(dt) {
    if (this.wait > 0) {
      this.wait -= dt;
      if (this.wait <= 0 && this.table?.me) {
        if (this.trick >= 5) { const score = this.won / 5; return this.finish({ score: Math.min(1, score + 0.2), stars: stars(Math.min(1, score + 0.2)), won: this.won }); }
        this.deal();
      }
    } else if (this.auto && this.table && !this.table.me) {
      // play the lowest card that wins, otherwise the lowest card
      const top = Math.max(this.table.buwa.r, this.table.didi.r);
      let i = this.hand.findIndex((c) => c.r >= top); if (i < 0) i = 0;
      this.play_(i);
    }
    this.setInfo(`${t('cd_tricks')} ${num(this.won)}/${num(this.trick)}`);
    this.draw();
  }
  drawCard(c, x, y, w, h, card, face = true) {
    c.save();
    c.shadowColor = 'rgba(0,0,0,0.4)'; c.shadowBlur = 8; c.shadowOffsetY = 3;
    c.fillStyle = face ? '#fbf7ee' : '#a5262e'; roundRect(c, x, y, w, h, 8); c.fill();
    c.restore();
    if (!face) { c.strokeStyle = '#f2b53a'; c.lineWidth = 2; roundRect(c, x + 5, y + 5, w - 10, h - 10, 6); c.stroke(); return; }
    const red = card.s === 1 || card.s === 2;
    c.fillStyle = red ? '#c8202a' : '#1a1a1a'; c.textAlign = 'left';
    c.font = `800 ${Math.round(w * 0.24)}px ${font()}`; c.fillText(RANKS[card.r], x + 7, y + w * 0.3);
    c.font = `${Math.round(w * 0.2)}px ${font()}`; c.fillText(SUITS[card.s], x + 7, y + w * 0.52);
    c.textAlign = 'center'; c.font = `${Math.round(w * 0.55)}px ${font()}`; c.fillText(SUITS[card.s], x + w / 2, y + h * 0.68);
  }
  draw() {
    const c = this.begin(), W = innerWidth, H = innerHeight;
    c.fillStyle = 'rgba(20,10,8,0.3)'; c.fillRect(0, 0, W, H);
    const cw = Math.min(86, W / 6.5), chh = cw * 1.45;
    if (this.table) {
      const y = H * 0.3;
      [['buwa', W / 2 - cw * 1.7], ['didi', W / 2 + cw * 0.7]].forEach(([k, x]) => {
        this.drawCard(c, x, y, cw, chh, this.table[k]);
        c.fillStyle = '#fff4e0'; c.font = `700 14px ${font()}`; c.textAlign = 'center'; c.fillText(t('name_' + k), x + cw / 2, y - 10);
      });
      if (this.table.me) this.drawCard(c, W / 2 - cw / 2, y + chh * 0.55, cw, chh, this.table.me);
    }
    for (const r of this.cardRects()) this.drawCard(c, r.x, r.y, r.w, r.h, this.hand[r.i]);
    c.fillStyle = '#ffe2a6'; c.font = `800 20px ${font()}`; c.textAlign = 'center'; c.shadowColor = '#000'; c.shadowBlur = 6;
    c.fillText(this.msg, W / 2, H * 0.22); c.shadowBlur = 0;
  }
  close() { removeEventListener('keydown', this.keys); super.close(); }
}
