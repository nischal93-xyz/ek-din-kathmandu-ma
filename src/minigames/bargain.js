// Mission 3: friendly bargaining at an Asan shop. Choose an offer, ask nicely or pretend to walk away;
// the shopkeeper's mood decides how far the price comes down. Nobody leaves angry: there is always a deal.
import { MiniGame, stars } from './base.js';
import { el } from '../core/util.js';
import { t, num } from '../core/i18n.js';

export class BargainGame extends MiniGame {
  // item: { id, ask, floor, keeper }
  constructor(game, item) { super(game, 'mg_bargain'); this.item = item; }
  play() {
    return this.run(() => {
      const it = this.item;
      this.open({});
      this.titleEl.textContent = t('mg_bargain_title') + ' · ' + t('item_' + it.id);
      this.counter = it.ask; this.mood = 0.75; this.roundN = 0; this.final = false;
      this.offer = roundTo(it.floor * 0.8, 10);
      this.panel = el('div', 'panel bargain');
      document.getElementById('ui').appendChild(this.panel);
      this.render(t('bg_open', { item: t('item_' + it.id), p: num(it.ask) }));
      this.autoT = 0.6;
    });
  }
  render(line) {
    const it = this.item, s = this.game.state.s;
    const face = this.mood > 0.6 ? '😊' : this.mood > 0.35 ? '🙂' : '😐';
    this.panel.innerHTML = `
      <div class="bg-top"><div class="bg-face">${face}</div><div><div class="who">${t('name_' + it.keeper)}</div><div class="line">${line}</div></div></div>
      <div class="bg-prices"><span>${t('bg_asking')}</span><b>Rs ${num(this.counter)}</b><span>${t('bg_wallet')}</span><b>Rs ${num(s.rupees)}</b></div>
      <div class="bg-offer">${this.final ? '' : `<button class="btn secondary" data-a="minus">−50</button><div class="bg-offer-val">${t('bg_your_offer')}<b>Rs ${num(this.offer)}</b></div><button class="btn secondary" data-a="plus">+50</button>`}</div>
      <div class="bg-actions">${this.final
        ? `<button class="btn" data-a="accept">${t('bg_pay', { p: num(Math.min(this.counter, s.rupees)) })}</button>`
        : `<button class="btn" data-a="ask">🙏 ${t('bg_ask')}</button><button class="btn secondary" data-a="walk">🚶 ${t('bg_walk')}</button><button class="btn secondary" data-a="accept">${t('bg_accept', { p: num(this.counter) })}</button>`}</div>`;
    this.panel.querySelectorAll('button').forEach((b) => (b.onclick = () => this.act(b.dataset.a)));
  }
  act(a) {
    const it = this.item, g = this.game;
    g.audio?.play('click');
    if (a === 'minus') { this.offer = Math.max(10, this.offer - 50); return this.render(this.lastLine || ''); }
    if (a === 'plus') { this.offer = Math.min(this.counter, this.offer + 50); return this.render(this.lastLine || ''); }
    if (a === 'accept') return this.deal(Math.min(this.counter, g.state.s.rupees));
    this.roundN++;
    let line;
    if (a === 'ask') {
      if (this.offer >= this.counter) return this.deal(this.offer);
      if (this.offer < it.floor * 0.75) { this.mood -= 0.2; line = t('bg_too_low'); g.audio?.play('soft-fail'); }
      else if (this.offer >= it.floor && this.mood > 0.45 && Math.random() < 0.35 + this.mood * 0.4) return this.deal(this.offer, t('bg_ok_offer'));
      else {
        this.counter = Math.max(it.floor, roundTo(this.counter - (this.counter - this.offer) * (0.25 + 0.35 * this.mood), 10));
        this.mood -= 0.08; line = t('bg_counter', { p: num(this.counter) });
      }
    } else if (a === 'walk') {
      if (Math.random() < 0.3 + this.mood * 0.5) { this.counter = Math.max(it.floor, roundTo(this.counter * 0.88, 10)); line = t('bg_callback', { p: num(this.counter) }); this.mood -= 0.1; }
      else { this.mood -= 0.2; line = t('bg_callback_same', { p: num(this.counter) }); }
    }
    if (this.mood < 0.25 || this.roundN >= 5) { this.final = true; line += ' ' + t('bg_final'); }
    this.offer = Math.min(this.offer, this.counter);
    this.lastLine = line;
    this.render(line);
  }
  async deal(price, line) {
    const it = this.item, g = this.game;
    price = Math.min(price, g.state.s.rupees);
    const note = price < this.counter && price === g.state.s.rupees && price < it.floor ? t('bg_festival_discount') : '';
    this.panel.innerHTML = `<div class="bg-top"><div class="bg-face">😄</div><div><div class="who">${t('name_' + it.keeper)}</div><div class="line">${line || t('bg_deal', { p: num(price) })} ${note}</div></div></div>`;
    g.state.addRupees(-price, it.id);
    g.audio?.play('coin');
    this.paid = price;
    await g.wait(this.auto ? 0.3 : 1.6);
    const score = Math.max(0, Math.min(1, (it.ask - price) / (it.ask - it.floor)));
    this.panel.remove();
    this.finish({ score, stars: stars(score), paid: price, saved: it.ask - price });
  }
  tick(dt) {
    if (!this.auto || this.panel.querySelector('.bg-face')?.textContent === '😄') return;
    this.autoT -= dt;
    if (this.autoT > 0) return;
    this.autoT = 0.5;
    // a sensible bargainer: polite offers just above the floor, then accept
    if (this.final) return this.act('accept');
    if (this.roundN >= 3) return this.act('accept');
    this.offer = roundTo(this.item.floor * 1.02, 10);
    this.act('ask');
  }
  close() { this.panel?.remove(); super.close(); }
}
const roundTo = (v, s) => Math.round(v / s) * s;
