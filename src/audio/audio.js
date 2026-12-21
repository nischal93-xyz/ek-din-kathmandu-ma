// Every sound in the game is synthesised with the Web Audio API: city murmur, horns, birds,
// temple bells, footsteps, wind, a soft bansuri-and-drone tune, madal drums and mini-game effects.
// The AudioContext is only created after the first click/key/touch (browser autoplay rules).

const PENTA = [0, 2, 4, 7, 9]; // Bhupali-like: Sa Re Ga Pa Dha
const midi = (m) => 440 * Math.pow(2, (m - 69) / 12);

export class Audio {
  constructor(game) {
    this.game = game;
    this.ctx = null;
    this.volume = game.settings.volume ?? 0.8;
    this.muted = !!game.settings.muted;
    this.musicOn = true;
    this.listenerPos = { x: 0, z: 0, yaw: 0 };
    const start = () => this.ensure();
    for (const ev of ['pointerdown', 'keydown', 'touchstart']) window.addEventListener(ev, start, { passive: true });
    game.events.on('footstep', (e) => this.footstep(e));
    game.events.on('honk', (e) => this.honk(e));
    game.events.on('pigeons', (e) => this.flutter(e));
    this.nextBird = 2; this.nextBell = 4; this.nextChatter = 0;
  }
  ensure() {
    if (this.ctx) { if (this.ctx.state === 'suspended') this.ctx.resume().catch(() => {}); return this.ctx; }
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    try { this.ctx = new AC(); } catch { return null; }
    const c = this.ctx;
    this.master = c.createGain();
    this.comp = c.createDynamicsCompressor();
    this.master.connect(this.comp).connect(c.destination);
    this.music = c.createGain(); this.music.gain.value = 0.32; this.music.connect(this.master);
    this.amb = c.createGain(); this.amb.gain.value = 0.9; this.amb.connect(this.master);
    this.sfx = c.createGain(); this.sfx.gain.value = 1; this.sfx.connect(this.master);
    // a soft reverb for bells and flute
    this.verb = c.createConvolver(); this.verb.buffer = this.impulse(2.4); const vg = c.createGain(); vg.gain.value = 0.35; this.verb.connect(vg).connect(this.master);
    this.noiseBuf = this.makeNoise(3);
    this.brownBuf = this.makeNoise(4, true);
    this.applyVolume();
    this.startBeds();
    this.musicT = c.currentTime + 1;
    this.musicStep = 0;
    return c;
  }
  applyVolume() { if (this.master) this.master.gain.setTargetAtTime(this.muted ? 0 : this.volume * 0.9, this.ctx.currentTime, 0.05); }
  setVolume(v) { this.volume = v; this.game.settings.volume = v; this.applyVolume(); }
  setMuted(m) { this.muted = m; this.game.settings.muted = m; this.applyVolume(); }
  makeNoise(sec, brown = false) {
    const c = this.ctx, b = c.createBuffer(1, c.sampleRate * sec, c.sampleRate), d = b.getChannelData(0);
    let last = 0;
    for (let i = 0; i < d.length; i++) { const w = Math.random() * 2 - 1; if (brown) { last = (last + 0.02 * w) / 1.02; d[i] = last * 3.5; } else d[i] = w; }
    return b;
  }
  impulse(sec) {
    const c = this.ctx, n = c.sampleRate * sec, b = c.createBuffer(2, n, c.sampleRate);
    for (let ch = 0; ch < 2; ch++) { const d = b.getChannelData(ch); for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / n, 3); }
    return b;
  }
  noiseSrc(buf = this.noiseBuf, loop = true) { const s = this.ctx.createBufferSource(); s.buffer = buf; s.loop = loop; return s; }
  // continuous beds: crowd murmur, traffic rumble, wind
  startBeds() {
    const c = this.ctx;
    const bed = (buf, type, freq, q, gain) => {
      const s = this.noiseSrc(buf), f = c.createBiquadFilter(); f.type = type; f.frequency.value = freq; f.Q.value = q;
      const g = c.createGain(); g.gain.value = 0; s.connect(f).connect(g).connect(this.amb); s.start(c.currentTime + Math.random());
      return { g, f, base: gain };
    };
    this.murmur = bed(this.brownBuf, 'bandpass', 520, 0.9, 0.5);
    this.murmur2 = bed(this.noiseBuf, 'bandpass', 1300, 2.5, 0.05);
    this.traffic = bed(this.brownBuf, 'lowpass', 180, 0.7, 0.6);
    this.wind = bed(this.noiseBuf, 'bandpass', 420, 0.6, 0.05);
  }
  // positional helper: gain + stereo pan for a world-space source
  spatial(x, z, ref = 12) {
    const c = this.ctx, L = this.listenerPos;
    const dx = x - L.x, dz = z - L.z, d = Math.hypot(dx, dz);
    const g = c.createGain(); g.gain.value = Math.min(1, ref / Math.max(ref, d));
    let out = g;
    if (c.createStereoPanner) {
      const p = c.createStereoPanner();
      // camera right vector from yaw
      const rx = Math.cos(L.yaw), rz = -Math.sin(L.yaw);
      p.pan.value = Math.max(-0.85, Math.min(0.85, d > 0.01 ? (dx * rx + dz * rz) / d : 0));
      g.connect(p); out = p;
    }
    return { input: g, output: out, dist: d };
  }
  // ---------- one-shot voices ----------
  tone({ f = 440, f2, type = 'sine', t = 0, dur = 0.2, a = 0.005, vol = 0.3, dest = this.sfx, q }) {
    const c = this.ctx; if (!c) return;
    const t0 = c.currentTime + t;
    const o = c.createOscillator(), g = c.createGain();
    o.type = type; o.frequency.setValueAtTime(f, t0);
    if (f2) o.frequency.exponentialRampToValueAtTime(f2, t0 + dur);
    g.gain.setValueAtTime(0, t0); g.gain.linearRampToValueAtTime(vol, t0 + a); g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    let n = o.connect(g);
    if (q) { const fl = c.createBiquadFilter(); fl.type = 'lowpass'; fl.frequency.value = q; n = g.connect(fl); n.connect(dest); } else g.connect(dest);
    o.start(t0); o.stop(t0 + dur + 0.05);
  }
  noise({ t = 0, dur = 0.1, vol = 0.3, type = 'bandpass', f = 1000, f2, q = 1, dest = this.sfx, a = 0.003 }) {
    const c = this.ctx; if (!c) return;
    const t0 = c.currentTime + t;
    const s = this.noiseSrc(this.noiseBuf, false), fl = c.createBiquadFilter(), g = c.createGain();
    fl.type = type; fl.frequency.setValueAtTime(f, t0); if (f2) fl.frequency.exponentialRampToValueAtTime(f2, t0 + dur); fl.Q.value = q;
    g.gain.setValueAtTime(0, t0); g.gain.linearRampToValueAtTime(vol, t0 + a); g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    s.connect(fl).connect(g).connect(dest);
    s.start(t0, Math.random() * 2); s.stop(t0 + dur + 0.05);
  }
  bell(x, z, big = true) {
    const c = this.ctx; if (!c) return;
    const sp = x === undefined ? null : this.spatial(x, z, 25);
    const out = c.createGain(); out.gain.value = 1;
    if (sp) { out.connect(sp.input); sp.output.connect(this.amb); sp.output.connect(this.verb); } else { out.connect(this.sfx); out.connect(this.verb); }
    const base = big ? 392 : 784 + Math.random() * 200;
    [[1, 0.35, 3.5], [2.76, 0.18, 2.2], [5.4, 0.1, 1.4], [8.93, 0.05, 0.8], [0.5, 0.12, 4]].forEach(([r, v, d]) => this.tone({ f: base * r, vol: v * (big ? 0.6 : 0.35), dur: d, a: 0.002, dest: out }));
  }
  footstep(e) {
    if (!this.ctx) return;
    const v = e.run ? 0.16 : 0.09;
    if (e.surface === 'roof') this.noise({ dur: 0.06, vol: v, f: 900, q: 1.5 });
    else if (e.surface === 'road') this.noise({ dur: 0.05, vol: v * 0.9, f: 1500, q: 0.8 });
    else { this.noise({ dur: 0.07, vol: v, f: 600 + Math.random() * 300, q: 1.2 }); this.tone({ f: 90, dur: 0.06, vol: v * 0.5 }); }
  }
  honk(e) {
    const c = this.ctx; if (!c) return;
    const sp = this.spatial(e.x, e.z, 14);
    if (sp.dist > 140) return;
    sp.output.connect(this.amb);
    const f = e.kind === 'bike' ? 520 : e.kind === 'microbus' ? 330 : e.kind === 'tempo' ? 620 : 410;
    const n = e.kind === 'bike' ? 2 : 1 + (Math.random() < 0.4 ? 1 : 0);
    for (let i = 0; i < n; i++) {
      for (const det of [1, 1.26]) this.tone({ f: f * det, type: 'square', t: i * 0.28, dur: 0.22 + Math.random() * 0.12, a: 0.01, vol: 0.05, dest: sp.input, q: 1800 });
    }
  }
  flutter() { for (let i = 0; i < 10; i++) this.noise({ t: i * 0.05 + Math.random() * 0.03, dur: 0.05, vol: 0.12, f: 2500, q: 0.7 }); }
  bird(x, z) {
    if (!this.ctx) return;
    const sp = this.spatial(x, z, 10); sp.output.connect(this.amb);
    const base = 2200 + Math.random() * 1800, n = 2 + Math.floor(Math.random() * 4);
    for (let i = 0; i < n; i++) this.tone({ f: base, f2: base * (0.7 + Math.random() * 0.8), t: i * 0.11, dur: 0.08, vol: 0.05, dest: sp.input });
  }
  crow(x, z) {
    if (!this.ctx) return;
    const sp = this.spatial(x, z, 12); sp.output.connect(this.amb);
    for (let i = 0; i < 2; i++) this.tone({ f: 520, f2: 380, type: 'sawtooth', t: i * 0.35, dur: 0.22, vol: 0.05, dest: sp.input, q: 1400 });
  }
  // ---------- game sfx ----------
  play(name) {
    if (!this.ensure()) return;
    const T = (o) => this.tone(o), N = (o) => this.noise(o);
    switch (name) {
      case 'click': T({ f: 900, dur: 0.05, vol: 0.1 }); break;
      case 'coin': T({ f: 1320, dur: 0.08, vol: 0.15 }); T({ f: 1760, t: 0.07, dur: 0.18, vol: 0.15 }); break;
      case 'success': [0, 4, 7, 12].forEach((s, i) => T({ f: midi(72 + s), t: i * 0.09, dur: 0.35, vol: 0.14, type: 'triangle' })); break;
      case 'moment': [0, 7, 12, 16, 19].forEach((s, i) => T({ f: midi(76 + s), t: i * 0.07, dur: 0.6, vol: 0.09, type: 'sine' })); this.bell(undefined, undefined, false); break;
      case 'fail': T({ f: 300, f2: 180, dur: 0.4, vol: 0.12, type: 'triangle' }); break;
      case 'soft-fail': T({ f: 420, f2: 330, dur: 0.25, vol: 0.08, type: 'triangle' }); break;
      case 'pop': T({ f: 600, f2: 1200, dur: 0.08, vol: 0.12 }); break;
      case 'whoosh': N({ dur: 0.35, vol: 0.18, f: 400, f2: 2400, q: 0.8 }); break;
      case 'wind': N({ dur: 1.2, vol: 0.18, f: 300, f2: 900, q: 0.5, a: 0.3 }); break;
      case 'puff': N({ dur: 0.25, vol: 0.18, f: 900, f2: 300, q: 0.6 }); break;
      case 'match': N({ dur: 0.3, vol: 0.2, f: 3000, q: 0.5 }); T({ f: 160, dur: 0.3, vol: 0.05 }); break;
      case 'sizzle': N({ dur: 0.8, vol: 0.06, f: 5000, q: 0.4, a: 0.1 }); break;
      case 'pour': N({ dur: 0.9, vol: 0.08, f: 1100, f2: 700, q: 3, a: 0.1 }); break;
      case 'bump': T({ f: 90, f2: 45, dur: 0.25, vol: 0.35 }); N({ dur: 0.15, vol: 0.2, f: 300, q: 0.7 }); break;
      case 'brake': N({ dur: 0.5, vol: 0.08, f: 2800, q: 8 }); break;
      case 'cut': N({ dur: 0.18, vol: 0.2, f: 5000, q: 2 }); T({ f: 1800, f2: 900, dur: 0.15, vol: 0.06 }); break;
      case 'cheer': for (let i = 0; i < 16; i++) N({ t: Math.random() * 0.6, dur: 0.25, vol: 0.06, f: 700 + Math.random() * 900, q: 4 }); break;
      case 'bell': this.bell(); break;
      case 'smallbell': this.bell(undefined, undefined, false); break;
      case 'dhin': this.madal('dhin'); break;
      case 'ta': this.madal('ta'); break;
      case 'tick': T({ f: 1500, dur: 0.03, vol: 0.06 }); break;
      case 'cards': N({ dur: 0.08, vol: 0.12, f: 3500, q: 0.8 }); break;
      case 'powercut': T({ f: 120, f2: 40, dur: 0.6, vol: 0.2, type: 'sawtooth', q: 600 }); break;
      case 'cow': T({ f: 140, f2: 110, dur: 1.1, vol: 0.12, type: 'sawtooth', a: 0.1, q: 700 }); break;
      case 'dog': T({ f: 500, f2: 380, dur: 0.12, vol: 0.12, type: 'sawtooth', q: 1500 }); T({ f: 500, f2: 360, t: 0.2, dur: 0.12, vol: 0.1, type: 'sawtooth', q: 1500 }); break;
      case 'crow': this.crow(this.listenerPos.x, this.listenerPos.z); break;
      default: break;
    }
  }
  madal(kind, t = 0, vol = 1) {
    if (!this.ensure()) return;
    if (kind === 'dhin') { this.tone({ f: 150, f2: 70, t, dur: 0.38, vol: 0.45 * vol }); this.noise({ t, dur: 0.03, vol: 0.08 * vol, f: 1200 }); }
    else { this.tone({ f: 420, f2: 360, t, dur: 0.12, vol: 0.18 * vol, type: 'triangle' }); this.noise({ t, dur: 0.05, vol: 0.12 * vol, f: 3000, q: 1.5 }); }
  }
  // ---------- generative music: drone + bansuri phrases + soft madal ----------
  scheduleMusic() {
    const c = this.ctx;
    if (!this.musicOn) return;
    while (this.musicT < c.currentTime + 0.6) {
      const step = this.musicStep++, beat = 0.42, t = this.musicT - c.currentTime;
      // tanpura-like drone every 4 beats (Pa, Sa, Sa, Sa low)
      if (step % 4 === 0) [43, 50, 55, 55].forEach((m, i) => this.tone({ f: midi(m), t: t + i * beat, dur: beat * 3.5, a: 0.2, vol: 0.05, type: 'sawtooth', dest: this.music, q: 900 }));
      // flute: a phrase every 2 bars, then rest
      const bar = Math.floor(step / 8) % 4;
      if (bar < 3 && step % 2 === 0 && Math.random() < 0.75) {
        const deg = PENTA[Math.floor(Math.abs(Math.sin(step * 1.7 + bar)) * 5)] + (Math.random() < 0.3 ? 12 : 0);
        const f = midi(67 + deg);
        this.flute(f, t, beat * (Math.random() < 0.3 ? 3 : 1.8));
      }
      // soft madal groove under it in the daytime
      const night = this.game.uniforms.uNight.value;
      const pat = ['dhin', null, 'ta', 'ta', 'dhin', null, 'ta', null];
      if (pat[step % 8] && night < 0.8) this.madalTo(pat[step % 8], t, 0.25);
      this.musicT += beat;
    }
  }
  madalTo(kind, t, vol) {
    if (kind === 'dhin') this.tone({ f: 140, f2: 70, t, dur: 0.3, vol: 0.4 * vol, dest: this.music });
    else this.tone({ f: 420, f2: 360, t, dur: 0.1, vol: 0.2 * vol, type: 'triangle', dest: this.music });
  }
  flute(f, t, dur) {
    const c = this.ctx, t0 = c.currentTime + t;
    const o = c.createOscillator(), g = c.createGain(), vib = c.createOscillator(), vg = c.createGain();
    o.type = 'sine'; o.frequency.value = f;
    vib.frequency.value = 5.2; vg.gain.value = f * 0.008; vib.connect(vg).connect(o.frequency);
    g.gain.setValueAtTime(0, t0); g.gain.linearRampToValueAtTime(0.09, t0 + 0.08); g.gain.setValueAtTime(0.08, t0 + dur * 0.7); g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    o.connect(g); g.connect(this.music); g.connect(this.verb);
    o.start(t0); vib.start(t0); o.stop(t0 + dur + 0.1); vib.stop(t0 + dur + 0.1);
    // breath
    this.noise({ t, dur: dur * 0.8, vol: 0.012, f: f * 2, q: 6, dest: this.music, a: 0.05 });
  }
  // ---------- per-frame: ambience levels follow where you are and the time of day ----------
  update(dt) {
    const g = this.game;
    const cam = g.camera.position;
    this.listenerPos.x = cam.x; this.listenerPos.z = cam.z; this.listenerPos.yaw = g.cam?.yaw ?? 0;
    if (!this.ctx || this.ctx.state !== 'running') return;
    const c = this.ctx, now = c.currentTime;
    const h = g.state.hour, night = g.uniforms.uNight.value;
    const P = g.player.pos;
    const indoor = !!g.indoor;
    // busy places are louder
    const nearSq = Math.max(0, 1 - Math.hypot(P.x, P.z) / 45), nearAsan = Math.max(0, 1 - Math.hypot(P.x, P.z + 64) / 30);
    const crowd = (indoor ? 0.15 : 0.35 + 0.65 * Math.max(nearSq, nearAsan)) * (h > 22 ? 0.4 : 1);
    const distRoad = Math.min(Math.abs(P.z - 46.5), Math.abs(P.z + 97), Math.abs(P.x - 72), Math.abs(P.x + 72));
    const traffic = (indoor ? 0.1 : 1) * Math.max(0.15, 1 - distRoad / 40) * (h > 21.5 ? 0.5 : 1);
    const wind = 0.15 + (P.y > 3 ? 0.6 : 0) + (g.windBoost || 0);
    this.murmur.g.gain.setTargetAtTime(this.murmur.base * crowd, now, 0.5);
    this.murmur2.g.gain.setTargetAtTime(this.murmur2.base * crowd * (0.6 + 0.4 * Math.sin(now * 2.7) * Math.sin(now * 1.3)), now, 0.15);
    this.traffic.g.gain.setTargetAtTime(this.traffic.base * traffic, now, 0.5);
    this.wind.g.gain.setTargetAtTime(this.wind.base * wind * (0.7 + 0.3 * Math.sin(now * 0.5)), now, 0.4);
    this.wind.f.frequency.setTargetAtTime(350 + 200 * Math.sin(now * 0.37), now, 0.5);
    if (!indoor) {
      // birds in the morning and day, crows now and then, temple bells near the pagoda
      this.nextBird -= dt;
      if (this.nextBird <= 0) {
        const morning = h < 10 ? 1 : h < 17 ? 0.5 : 0.05;
        if (Math.random() < morning) this.bird(P.x + (Math.random() - 0.5) * 30, P.z + (Math.random() - 0.5) * 30);
        else if (Math.random() < 0.15 && night < 0.5) this.crow(P.x + (Math.random() - 0.5) * 30, P.z + (Math.random() - 0.5) * 30);
        this.nextBird = 1 + Math.random() * 4;
      }
      this.nextBell -= dt;
      if (this.nextBell <= 0) {
        const T = { x: -10, z: -3 };
        if (Math.hypot(P.x - T.x, P.z - T.z) < 70 && h < 22) this.bell(T.x + (Math.random() - 0.5) * 6, T.z + (Math.random() - 0.5) * 6, Math.random() < 0.6);
        this.nextBell = 6 + Math.random() * 14;
      }
    }
    this.scheduleMusic();
  }
}
