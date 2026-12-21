// In-game HUD: clock, rupees, khusi meter, objective, interaction prompt, toasts, fades, letterbox,
// and an async dialogue box used by every mission.
import { el, formatClock } from '../core/util.js';
import { t, num, onLangChange, getLang } from '../core/i18n.js';

export class Hud {
  constructor(game) {
    this.game = game;
    const ui = (this.ui = document.getElementById('ui'));
    this.root = el('div', 'hud');
    ui.appendChild(this.root);
    this.top = el('div', 'hud-top');
    this.left = el('div', 'hud-left');
    this.clock = el('div', 'hud-chip hud-clock');
    this.stats = el('div', 'hud-chip hud-stats');
    this.obj = el('div', 'hud-chip hud-obj');
    this.obj.style.display = 'none';
    this.left.append(this.clock, this.stats, this.obj);
    this.right = el('div', 'hud-right');
    this.btnRow = el('div', 'hud-btns');
    this.pauseBtn = el('button', 'icon-btn', '⏸'); this.pauseBtn.title = 'Pause (Esc)'; this.pauseBtn.setAttribute('aria-label', 'Pause');
    this.muteBtn = el('button', 'icon-btn', '🔊'); this.muteBtn.title = 'Sound'; this.muteBtn.setAttribute('aria-label', 'Sound on/off');
    this.btnRow.append(this.muteBtn, this.pauseBtn);
    this.minimap = el('canvas'); this.minimap.id = 'minimap'; this.minimap.width = 340; this.minimap.height = 340;
    this.right.append(this.btnRow, this.minimap);
    this.top.append(this.left, this.right);
    this.prompt = el('div', 'prompt'); this.prompt.style.opacity = 0;
    this.toasts = el('div', 'toast-wrap');
    this.fadeEl = el('div', 'fade');
    this.root.append(this.top, this.prompt, this.toasts);
    ui.appendChild(this.fadeEl);
    this.muteBtn.onclick = () => { const a = game.audio; a.ensure(); a.setMuted(!a.muted); game.saveSettings(); this.refresh(); };
    this.pauseBtn.onclick = () => game.events.emit('pause-toggle');
    game.events.on('rupees', (e) => { this.refresh(); if (e.delta) this.floatText((e.delta > 0 ? '+' : '−') + 'Rs ' + num(Math.abs(e.delta)), this.stats); });
    game.events.on('khusi', (e) => { this.refresh(); if (e.delta > 0) this.floatText('+' + num(e.delta) + ' ' + t('khusi'), this.stats, '#ffd23f'); });
    game.events.on('state', () => this.refresh());
    onLangChange(() => { this.refresh(); if (this._objKey) this.setObjective(this._objKey, this._objVars); });
    this.visible = true;
    this._lastMin = -1;
    this.refresh();
  }
  show(v) { this.visible = v; this.root.style.display = v ? '' : 'none'; }
  refresh() {
    const s = this.game.state.s;
    this.stats.innerHTML = `<span class="rs">Rs ${num(s.rupees)}</span><span class="khusi">😊 <span class="khusi-bar"><span class="khusi-fill" style="width:${s.khusi}%"></span></span></span><span title="${t('moments')}">✨ ${num(s.moments.length)}</span>`;
    this.muteBtn.textContent = this.game.audio?.muted ? '🔇' : '🔊';
    this._lastMin = -1;
  }
  update() {
    const h = this.game.state.s.hour;
    const m = Math.floor(h * 60);
    if (m !== this._lastMin) {
      this._lastMin = m;
      const label = h < 11 ? t('morning') : h < 16 ? t('afternoon') : h < 18.5 ? t('evening') : t('night');
      this.clock.innerHTML = `${num(formatClock(h))} <small>${label}</small>`;
    }
  }
  setObjective(key, vars) {
    this._objKey = key; this._objVars = vars;
    if (!key) { this.obj.style.display = 'none'; return; }
    this.obj.style.display = '';
    this.obj.innerHTML = `<b>${t('objective')}</b>${t(key, vars)}`;
  }
  setPrompt(text) {
    if (text === this._prompt) return;
    this._prompt = text;
    if (!text) { this.prompt.style.opacity = 0; return; }
    const key = this.game.input.isTouch ? '' : '<kbd>E</kbd>';
    this.prompt.innerHTML = key + text;
    this.prompt.style.opacity = 1;
  }
  toast(big, small = '', ms = 3200) {
    const d = el('div', 'toast', `${big ? `<span class="big">${big}</span>` : ''}${small}`);
    this.toasts.appendChild(d);
    setTimeout(() => d.remove(), ms + 200);
  }
  floatText(text, anchor, color) {
    const r = anchor.getBoundingClientRect();
    const d = el('div', 'float-num', text);
    d.style.left = r.left + 10 + 'px'; d.style.top = r.bottom + 4 + 'px';
    if (color) d.style.color = color;
    document.getElementById('ui').appendChild(d);
    setTimeout(() => d.remove(), 1500);
  }
  async fade(on, ms = 450) {
    this.fadeEl.style.transitionDuration = ms + 'ms';
    this.fadeEl.classList.toggle('on', on);
    await this.game.wait(ms / 1000 + 0.05);
  }
  letterbox(on) { document.body.classList.toggle('letterbox', on); this.top.style.visibility = on ? 'hidden' : ''; }

  // ---- dialogue: await hud.say('aama', 'line_key') ; choices return the index picked ----
  say(who, key, opts = {}) {
    const g = this.game;
    return new Promise((resolve) => {
      const d = el('div', 'dialogue');
      const name = who ? t('name_' + who) : '';
      const text = typeof key === 'string' ? t(key, opts.vars) : key.map((k) => t(k, opts.vars)).join(' ');
      d.innerHTML = `${name ? `<div class="who">${name}</div>` : ''}<div class="line"></div>`;
      const line = d.querySelector('.line');
      const choices = opts.choices || null;
      let shown = 0, done = false, ready = false;
      const hint = el('div', 'hint', g.input.isTouch ? t('tap_continue') : t('press_continue'));
      const finishType = () => { shown = text.length; line.textContent = text; ready = true; if (choices) showChoices(); else d.appendChild(hint); };
      const close = (v) => {
        if (done) return; done = true;
        d.remove(); g.events.off('dialogue-advance', adv); window.removeEventListener('keydown', onKey);
        g.audio?.play('click');
        resolve(v);
      };
      const showChoices = () => {
        const row = el('div', 'choices');
        choices.forEach((c, i) => {
          const b = el('button', 'btn' + (i ? ' secondary' : ''), t(c, opts.vars));
          b.onclick = (e) => { e.stopPropagation(); close(i); };
          row.appendChild(b);
        });
        d.appendChild(row);
        this._choiceRow = row;
      };
      const adv = () => { if (!ready) finishType(); else if (!choices) close(0); };
      const onKey = (e) => { if (['KeyE', 'Space', 'Enter'].includes(e.code)) { e.preventDefault(); adv(); } else if (choices && /^Digit[1-4]$/.test(e.code)) { const i = +e.code.slice(5) - 1; if (i < choices.length && ready) close(i); } };
      d.addEventListener('click', adv);
      window.addEventListener('keydown', onKey);
      g.events.on('dialogue-advance', adv);
      this.ui.appendChild(d);
      g.audio?.play('tick');
      // typewriter
      const speed = getLang() === 'ne' ? 55 : 70; // chars per second
      let acc = 0;
      const tick = (dt) => {
        if (done) return false;
        if (!ready) { acc += dt * speed; const n = Math.min(text.length, Math.floor(acc)); if (n !== shown) { shown = n; line.textContent = text.slice(0, n); } if (n >= text.length) finishType(); }
        // test autopilot: read for a moment, then continue / pick the first choice
        if (g.autoplay && ready) { this._autoT = (this._autoT || 0) + dt; if (this._autoT > 0.35) { this._autoT = 0; close(opts.autoChoice ?? 0); } }
        return !done;
      };
      g.addTicker(tick);
    });
  }
}
