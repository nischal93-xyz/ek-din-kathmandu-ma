// Title screen with a camera fly-over, pause menu with settings, and on-screen phone controls.
import * as THREE from 'three';
import { el } from '../core/util.js';
import { t, setLang, getLang } from '../core/i18n.js';
import { QUALITY } from '../core/quality.js';
import { loadGame } from '../core/save.js';
import { POI } from '../world/layout.js';

// ---------- phone controls: joystick, interact, run ----------
export class TouchControls {
  constructor(game) {
    this.game = game;
    const inp = game.input;
    this.root = el('div', 'touch');
    this.joy = el('div', 'joy', '<div class="joy-knob"></div>');
    this.knob = this.joy.firstChild;
    this.act = el('button', 'tbtn act', 'E'); this.act.setAttribute('aria-label', 'Interact');
    this.run = el('button', 'tbtn run', t('run_btn')); this.run.setAttribute('aria-label', 'Run');
    this.root.append(this.joy, this.act, this.run);
    document.getElementById('ui').appendChild(this.root);
    let id = null, cx = 0, cy = 0;
    const R = 50;
    const move = (x, y) => {
      let dx = x - cx, dy = y - cy; const d = Math.hypot(dx, dy);
      if (d > R) { dx *= R / d; dy *= R / d; }
      this.knob.style.transform = `translate(${dx}px, ${dy}px)`;
      inp.joy.x = dx / R; inp.joy.y = -dy / R; inp.joy.active = true;
    };
    this.joy.addEventListener('pointerdown', (e) => { id = e.pointerId; const r = this.joy.getBoundingClientRect(); cx = r.left + r.width / 2; cy = r.top + r.height / 2; try { this.joy.setPointerCapture(id); } catch { /* some browsers refuse capture for an already-released pointer */ } move(e.clientX, e.clientY); e.preventDefault(); });
    this.joy.addEventListener('pointermove', (e) => { if (e.pointerId === id) move(e.clientX, e.clientY); });
    const end = (e) => { if (e.pointerId !== id) return; id = null; inp.joy.x = inp.joy.y = 0; inp.joy.active = false; this.knob.style.transform = ''; };
    this.joy.addEventListener('pointerup', end); this.joy.addEventListener('pointercancel', end);
    this.act.addEventListener('pointerdown', (e) => { e.preventDefault(); inp.press('KeyE'); game.events.emit('dialogue-advance'); });
    this.run.addEventListener('pointerdown', (e) => { e.preventDefault(); inp.touchRun = !inp.touchRun; this.run.classList.toggle('on', inp.touchRun); });
    this.show(inp.isTouch);
  }
  show(v) { this.root.style.display = v ? '' : 'none'; }
  update() {
    // hide the stick and buttons in scenes and mini-games
    const g = this.game, free = g.input.isTouch && !g.player.scripted && !g.player.riding && !g.paused && !g.titleOpen && !document.querySelector('.mg');
    this.root.style.display = free ? '' : 'none';
  }
}

// ---------- settings panel (used by pause menu and title screen) ----------
export function settingsPanel(game, onClose) {
  const s = game.settings;
  const ov = el('div', 'overlay');
  const p = el('div', 'panel');
  const seg = (name, opts, cur, set) => {
    const row = el('div', 'row', `<label>${t(name)}</label>`);
    const box = el('div', 'seg');
    for (const [v, label] of opts) {
      const b = el('button', v === cur ? 'on' : '', label);
      b.onclick = () => { set(v); box.querySelectorAll('button').forEach((x) => x.classList.remove('on')); b.classList.add('on'); game.audio?.play('click'); };
      box.appendChild(b);
    }
    row.appendChild(box);
    return row;
  };
  const slider = (name, val, set) => {
    const row = el('div', 'row', `<label>${t(name)}</label>`);
    const r = el('input'); r.type = 'range'; r.min = 0; r.max = 1; r.step = 0.05; r.value = val;
    r.oninput = () => set(+r.value);
    row.appendChild(r);
    return row;
  };
  // (re)builds the panel; called again when the language changes so every label switches at once
  const build = () => {
    p.innerHTML = '';
    p.appendChild(el('h2', '', t('settings')));
    p.appendChild(seg('set_quality', [['low', t('q_low')], ['medium', t('q_medium')], ['high', t('q_high')]], s.quality, (v) => {
      s.quality = v; game.quality = QUALITY[v]; game.engine.applyQuality(game.quality); game.day.setShadowQuality(game.quality); game.saveSettings();
    }));
    p.appendChild(el('p', 'small', t('set_quality_note')));
    p.appendChild(slider('set_volume', s.volume ?? 0.8, (v) => { game.audio.ensure(); game.audio.setVolume(v); game.saveSettings(); }));
    p.appendChild(seg('set_sound', [[false, t('on')], [true, t('off')]], !!s.muted, (v) => { game.audio.ensure(); game.audio.setMuted(v); game.hud.refresh(); game.saveSettings(); }));
    p.appendChild(seg('set_lang', [['en', 'English'], ['ne', 'नेपाली']], getLang(), (v) => { s.lang = v; setLang(v); game.saveSettings(); build(); }));
    p.appendChild(slider('set_sens', (s.sens ?? 1) / 2, (v) => { s.sens = Math.max(0.2, v * 2); game.cam.sens = s.sens; game.saveSettings(); }));
    const close = el('button', 'btn', t('back'));
    close.onclick = () => { game.audio?.play('click'); ov.remove(); onClose?.(); };
    p.appendChild(el('div', 'menu-row')).appendChild(close);
  };
  build();
  ov.appendChild(p);
  document.getElementById('ui').appendChild(ov);
  return ov;
}

// ---------- pause menu ----------
export class PauseMenu {
  constructor(game) {
    this.game = game;
    game.events.on('pause-toggle', () => (this.open ? this.close() : this.show()));
    addEventListener('keydown', (e) => { if (e.code === 'Escape' && !game.titleOpen && !this.sub) { e.preventDefault(); this.open ? this.close() : this.show(); } });
    // pause automatically when the tab is hidden
    document.addEventListener('visibilitychange', () => { if (document.hidden && !game.titleOpen && !this.open) this.show(); });
  }
  show() {
    const g = this.game;
    g.paused = true; this.open = true;
    this.ov = el('div', 'overlay');
    const p = el('div', 'panel', `<h2>${t('paused')}</h2><p>${t('controls_hint')}</p>`);
    const col = el('div', 'menu-col');
    const b = (k, cls, fn) => { const x = el('button', 'btn' + (cls ? ' ' + cls : ''), t(k)); x.onclick = () => { g.audio?.play('click'); fn(); }; col.appendChild(x); return x; };
    b('resume', '', () => this.close());
    b('settings', 'secondary', () => { this.ov.style.display = 'none'; this.sub = settingsPanel(g, () => { this.sub = null; this.ov.remove(); this.show(); }); });
    b('restart_day', 'red', () => { if (this.confirmT) { g.state.reset(); location.href = location.pathname; } else { this.confirmT = true; col.lastChild.textContent = t('restart_confirm'); } });
    p.appendChild(col);
    this.ov.appendChild(p);
    document.getElementById('ui').appendChild(this.ov);
  }
  close() {
    this.ov?.remove(); this.open = false; this.confirmT = false;
    this.game.paused = false;
  }
}

// ---------- title screen with a slow fly-over of the festival city ----------
export function showTitle(game) {
  return new Promise((resolve) => {
    const g = game;
    g.titleOpen = true;
    const saved = loadGame();
    const hasSave = saved && saved.version === 1 && (saved.mission > 0 || saved.step > 0) && !saved.finished;
    const prevHour = g.state.s.hour;
    g.state.setHour(17.6);
    g.hud.show(false);
    const ov = el('div', 'title-screen');
    ov.innerHTML = `<div class="logo"><h1>${t('title')}</h1><div class="ne">एक दिन काठमाडौंमा</div><div class="tag">${t('title_tag')}</div></div>`;
    const menu = el('div', 'menu');
    const go = (fresh) => {
      g.audio?.ensure(); g.audio?.play('bell');
      if (fresh) g.state.reset();
      else g.state.load();
      ov.remove(); g.titleOpen = false; g.hud.show(true);
      if (fresh || !hasSave) g.state.setHour(Math.max(6, fresh ? 6 : prevHour));
      resolve();
    };
    if (hasSave) { const c = el('button', 'btn', t('continue_day')); c.onclick = () => go(false); menu.appendChild(c); }
    const n = el('button', 'btn' + (hasSave ? ' secondary' : ''), t(hasSave ? 'new_day' : 'start_day')); n.onclick = () => go(true); menu.appendChild(n);
    const st = el('button', 'btn secondary', t('settings'));
    const foot = el('div', 'title-foot', t('title_foot'));
    st.onclick = () => {
      menu.style.visibility = 'hidden';
      settingsPanel(g, () => {
        menu.style.visibility = '';
        ov.querySelector('.tag').textContent = t('title_tag'); foot.textContent = t('title_foot'); st.textContent = t('settings');
        n.textContent = t(hasSave ? 'new_day' : 'start_day'); if (hasSave) menu.firstChild.textContent = t('continue_day');
      });
    };
    menu.appendChild(st);
    ov.appendChild(menu);
    ov.appendChild(foot);
    document.getElementById('ui').appendChild(ov);
    // the fly-over: a slow orbit over the square at golden hour
    const T = POI.temple, pos = new THREE.Vector3(), look = new THREE.Vector3();
    let a = 0.6;
    g.addTicker((dt) => {
      if (!g.titleOpen) return false;
      a += dt * 0.05;
      pos.set(T.x + Math.cos(a) * 34, 15 + Math.sin(a * 0.7) * 3, T.z + Math.sin(a) * 30);
      look.set(T.x + 4, 6, T.z);
      g.cam.setShot(pos, look, 0, 55);
      return true;
    });
  });
}
