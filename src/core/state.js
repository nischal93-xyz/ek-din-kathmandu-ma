import { saveGame, loadGame, clearGame } from './save.js';
import { clamp } from './util.js';

export const START_HOUR = 6;
export const END_HOUR = 23;

export function freshState() {
  return {
    version: 1,
    hour: START_HOUR,          // 6.0 .. 23.0
    rupees: 500,               // pocket money at the start of the day
    khusi: 40,                 // happiness 0..100
    moments: [],               // ids of collected moments
    mission: 0,                // index into MISSIONS
    step: 0,                   // step inside the mission
    flags: {},                 // misc progress flags
    scores: {},                // mini-game results
    purchases: [],
    player: null,              // {x,y,z,yaw}
    finished: false,
  };
}

export class GameState {
  constructor(events) {
    this.events = events;
    this.s = freshState();
  }
  load() {
    const d = loadGame();
    if (d && d.version === 1) { this.s = Object.assign(freshState(), d); return true; }
    return false;
  }
  save(extra) {
    if (extra) Object.assign(this.s, extra);
    saveGame(this.s);
    this.events.emit('saved');
  }
  reset() { clearGame(); this.s = freshState(); this.events.emit('state'); }
  get hour() { return this.s.hour; }
  setHour(h) { this.s.hour = clamp(h, START_HOUR, END_HOUR); this.events.emit('time', this.s.hour); }
  addRupees(n, reason) { this.s.rupees = Math.max(0, Math.round(this.s.rupees + n)); this.events.emit('rupees', { value: this.s.rupees, delta: n, reason }); }
  addKhusi(n) { this.s.khusi = clamp(Math.round(this.s.khusi + n), 0, 100); this.events.emit('khusi', { value: this.s.khusi, delta: n }); }
  addMoment(id) {
    if (this.s.moments.includes(id)) return false;
    this.s.moments.push(id);
    this.events.emit('moment', id);
    return true;
  }
  setScore(key, v) { this.s.scores[key] = v; }
  flag(k, v = true) { this.s.flags[k] = v; }
}
