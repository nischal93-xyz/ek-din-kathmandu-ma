// The family: Aama (mother), Buwa (father), Didi (older sister), Hajurba and Hajurama (grandparents).
// They live in the crowd renderer like everyone else and are placed by the mission scripts.
import { randomColors } from './rig.js';
import { makeRng } from '../core/rng.js';

const MEMBERS = {
  aama: { outfit: 'saree', scale: 0.95, colors: { top: '#a5262e', skin: '#b07a58', hair: '#16110e' } },
  buwa: { outfit: 'daura', scale: 1.02, colors: { skin: '#a8724f', hair: '#241c18', vest: '#2b2b33' } },
  didi: { outfit: 'kurtaW', scale: 0.95, colors: { top: '#d4508a', shawl: '#f2b53a', skin: '#b98360', hair: '#141110' } },
  hajurba: { outfit: 'daura', scale: 0.97, colors: { skin: '#9c6a4c', hair: '#d8d8d8', vest: '#3a2a22' } },
  hajurama: { outfit: 'saree', scale: 0.9, colors: { top: '#2a6a3a', skin: '#a8724f', hair: '#d8d8d8' } },
  // the Deusi-Bhailo group from the lane, and the neighbour aunty who opens her door
  kid1: { outfit: 'schoolkid', scale: 0.78, colors: { top: '#f2b53a', legs: '#2a2a3a' }, props: ['madal'] },
  kid2: { outfit: 'kurtaW', scale: 0.8, colors: { top: '#2a9d8f' } },
  kid3: { outfit: 'jacketM', scale: 0.82, colors: { jacket: '#3a4a8a' } },
  neighbour: { outfit: 'saree', scale: 0.94, colors: { top: '#7d3c98', hair: '#241c18' }, props: ['cup'] },
};

export class Family {
  constructor(game) {
    this.game = game;
    const rng = makeRng(31);
    this.m = {};
    for (const k in MEMBERS) {
      const d = MEMBERS[k];
      const c = game.crowd.add({ outfit: d.outfit, colors: randomColors(d.outfit, rng, d.colors), scale: d.scale, name: k, props: d.props || ['cup'] });
      c.flags.cup = false;
      c.flags.tika = k.startsWith('kid');
      c.visible = false;
      c.alwaysDraw = true;
      this.m[k] = c;
    }
  }
  get(k) { return this.m[k]; }
  // place(k, vec3, yaw, action)
  place(k, p, yaw = 0, action = 'auto') {
    const c = this.m[k];
    c.pos.copy(p); c.yaw = yaw; c.state.action = action; c.state.speed = 0; c.visible = true;
    return c;
  }
  hide(...ks) { for (const k of ks.length ? ks : Object.keys(this.m)) this.m[k].visible = false; }
}
