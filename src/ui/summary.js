// End-of-day summary: money, khusi, moments collected and how each mini-game went.
import { el } from '../core/util.js';
import { t, num } from '../core/i18n.js';
import { stars } from '../minigames/base.js';

export const ALL_MOMENTS = ['chiya', 'little_chef', 'microbus', 'balance', 'asan', 'bargain_master', 'dalbhat', 'momo_master', 'changa_chet', 'ping_high', 'dashain_tika', 'diyos', 'rangoli', 'tihar_animals', 'bhai_tika', 'deusi', 'loadshedding'];
const GAMES = ['kitchen', 'microbus', 'bargain_veg', 'bargain_tika', 'bargain_clothes', 'momo', 'kites', 'ping', 'diyos', 'rangoli', 'bhaitika', 'deusi0', 'deusi1', 'cards'];

export function showSummary(game) {
  return new Promise((resolve) => {
    const s = game.state.s;
    const spent = (s.purchases || []).reduce((a, p) => a + p.paid, 0);
    const khusi = s.khusi;
    const mood = khusi > 85 ? t('sum_mood_4') : khusi > 70 ? t('sum_mood_3') : khusi > 55 ? t('sum_mood_2') : t('sum_mood_1');
    const ov = el('div', 'overlay summary');
    const games = GAMES.filter((k) => s.scores[k] !== undefined).map((k) => `<span>${t('sg_' + k)}</span><span>${stars(s.scores[k])}</span>`).join('');
    const order = [...ALL_MOMENTS.filter((m) => s.moments.includes(m)), ...ALL_MOMENTS.filter((m) => !s.moments.includes(m))];
    const pills = order.map((m) => `<span class="moment-pill ${s.moments.includes(m) ? '' : 'missing'}">${s.moments.includes(m) ? '✨ ' + t('mo_' + m) : '· · ·'}</span>`).join('');
    const p = el('div', 'panel', `
      <h2>${t('sum_title')}</h2>
      <p>${mood}</p>
      <div class="summary-list">
        <span>${t('sum_khusi')}</span><span>${num(khusi)} / ${num(100)}</span>
        <span>${t('sum_spent')}</span><span>Rs ${num(spent)}</span>
        <span>${t('sum_left')}</span><span>Rs ${num(s.rupees)}</span>
        <span>${t('sum_selroti')}</span><span>${num(s.flags.selroti || 0)}</span>
        <span>${t('sum_moments')}</span><span>${num(s.moments.length)} / ${num(ALL_MOMENTS.length)}</span>
      </div>
      <h3>${t('sum_games')}</h3>
      <div class="summary-list games">${games}</div>
      <h3>${t('moments')}</h3>
      <div class="moments">${pills}</div>
      <p class="sum-thanks">${t('sum_thanks')}</p>
    `);
    const row = el('div', 'menu-row');
    const again = el('button', 'btn', t('sum_again'));
    const roam = el('button', 'btn secondary', t('sum_roam'));
    row.append(roam, again); p.appendChild(row);
    ov.appendChild(p);
    document.getElementById('ui').appendChild(ov);
    game.audio?.play('moment');
    game.hud.letterbox(false);
    game.hud.fade(false, 600);
    again.onclick = () => { game.state.reset(); location.href = location.pathname; };
    roam.onclick = () => { ov.remove(); resolve(); };
    if (game.autoplay) game.wait(1.5).then(() => { if (ov.isConnected) roam.onclick(); });
  });
}
