// Shared mini-game scaffolding: an overlay with a title chip, a help line, an optional full-screen
// canvas and buttons; a per-frame tick; an intro card ("How to play") and a result card.
// Every mini-game also has an autoplay brain so the automated tests can play it start to finish.
import { el } from '../core/util.js';
import { t } from '../core/i18n.js';

export class MiniGame {
  constructor(game, id) {
    this.game = game;
    this.id = id;
    this.done = false;
  }
  get auto() { return !!this.game.autoplay; }
  // build the overlay; call from play()
  open({ canvas = false, buttons = [], meter = false } = {}) {
    const g = this.game;
    this.root = el('div', 'mg');
    this.hud = el('div', 'mg-hud hud-chip');
    this.titleEl = el('span', 'mg-title', t(this.id + '_title'));
    this.info = el('span', 'mg-info', '');
    this.hud.append(this.titleEl, this.info);
    if (meter) { this.meter = el('div', 'meter', '<div style="width:0%"></div>'); this.hud.appendChild(this.meter); }
    this.help = el('div', 'mg-help', t(this.id + '_help' + (g.input.isTouch ? '_touch' : '')) );
    this.root.append(this.hud, this.help);
    if (canvas) {
      this.canvas = el('canvas', 'mg-canvas');
      this.ctx = this.canvas.getContext('2d');
      this.root.appendChild(this.canvas);
      this.resize = () => { const r = Math.min(2, devicePixelRatio || 1); this.canvas.width = innerWidth * r; this.canvas.height = innerHeight * r; this.dpr = r; };
      this.resize(); addEventListener('resize', this.resize);
      this.canvas.addEventListener('pointerdown', (e) => this.onPointer?.(e.clientX, e.clientY, 'down', e));
      this.canvas.addEventListener('pointermove', (e) => this.onPointer?.(e.clientX, e.clientY, 'move', e));
      addEventListener('pointerup', this._pu = (e) => this.onPointer?.(e.clientX, e.clientY, 'up', e));
    }
    if (buttons.length) {
      this.btns = el('div', 'mg-btns');
      this.buttons = buttons.map((b) => {
        const e = el('button', 'btn' + (b.cls ? ' ' + b.cls : ''), t(b.label));
        e.addEventListener('pointerdown', (ev) => { ev.preventDefault(); b.down?.(); });
        e.addEventListener('pointerup', (ev) => { ev.preventDefault(); b.up?.(); });
        e.addEventListener('pointerleave', () => b.up?.());
        e.addEventListener('click', (ev) => { ev.preventDefault(); b.click?.(); });
        this.btns.appendChild(e);
        return e;
      });
      this.root.appendChild(this.btns);
    }
    document.getElementById('ui').appendChild(this.root);
    g.hud.show(false);
  }
  setInfo(html) { this.info.innerHTML = html; }
  setMeter(f) { if (this.meter) this.meter.firstChild.style.width = Math.round(Math.max(0, Math.min(1, f)) * 100) + '%'; }
  close() {
    this.root?.remove();
    if (this.resize) removeEventListener('resize', this.resize);
    if (this._pu) removeEventListener('pointerup', this._pu);
    this.game.hud.show(true);
  }
  // "how to play" card, then the game runs; resolves when the game calls finish()
  async run(setup) {
    await this.card(t(this.id + '_title'), t(this.id + '_intro'), t('mg_start'));
    return new Promise((resolve) => {
      this._resolve = resolve;
      setup();
      this.game.addTicker((dt) => { if (this.done) return false; if (!this.game.paused) this.tick(dt); return !this.done; });
    });
  }
  finish(result) {
    if (this.done) return;
    this.done = true;
    this.close();
    this._resolve(result);
  }
  // a centred card with a title, some text and one button (auto-clicked in autoplay)
  card(title, html, button) {
    const g = this.game;
    return new Promise((resolve) => {
      const ov = el('div', 'overlay');
      const p = el('div', 'panel mg-card', `<h2>${title}</h2><p>${html}</p>`);
      const b = el('button', 'btn', button);
      const go = () => { ov.remove(); removeEventListener('keydown', k); g.audio?.play('click'); resolve(); };
      const k = (e) => { if (['Enter', 'Space', 'KeyE'].includes(e.code)) { e.preventDefault(); go(); } };
      b.onclick = go; addEventListener('keydown', k);
      p.appendChild(b); ov.appendChild(p);
      document.getElementById('ui').appendChild(ov);
      if (g.autoplay) g.wait(0.4).then(() => { if (ov.isConnected) go(); });
    });
  }
  // helpers for canvas drawing in CSS pixels
  begin() { const c = this.ctx; c.setTransform(this.dpr, 0, 0, this.dpr, 0, 0); c.clearRect(0, 0, innerWidth, innerHeight); return c; }
}

// result text: 3 stars from a 0..1 score
export function stars(score) { const n = score > 0.85 ? 3 : score > 0.55 ? 2 : 1; return '★'.repeat(n) + '☆'.repeat(3 - n); }
