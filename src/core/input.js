// Unified input: keyboard, mouse drag, touch joystick + buttons.
export class Input {
  constructor(dom) {
    this.dom = dom;
    this.keys = new Set();
    this.pressed = new Set();      // edge-triggered this frame
    this.look = { x: 0, y: 0 };    // accumulated look delta (pixels)
    this.zoom = 0;
    this.joy = { x: 0, y: 0, active: false };
    this.touchRun = false;
    this.enabled = true;
    this.isTouch = matchMedia('(pointer: coarse)').matches || 'ontouchstart' in window;
    this.pointer = { x: 0, y: 0, down: false, clicked: false, nx: 0, ny: 0 };
    this._drag = null;

    addEventListener('keydown', (e) => {
      if (e.target && (e.target.tagName === 'INPUT' || e.target.tagName === 'SELECT')) return;
      const k = e.code;
      if (!this.keys.has(k)) this.pressed.add(k);
      this.keys.add(k);
      if (['Space', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Tab'].includes(k)) e.preventDefault();
    });
    addEventListener('keyup', (e) => this.keys.delete(e.code));
    addEventListener('blur', () => this.keys.clear());

    dom.addEventListener('pointerdown', (e) => {
      if (e.pointerType === 'touch') return; // touch handled below
      this._drag = { x: e.clientX, y: e.clientY, moved: 0 };
      this.pointer.down = true;
      this._setPointer(e);
    });
    addEventListener('pointermove', (e) => {
      if (e.pointerType === 'touch') return;
      this._setPointer(e);
      if (this._drag) {
        const dx = e.clientX - this._drag.x, dy = e.clientY - this._drag.y;
        this._drag.x = e.clientX; this._drag.y = e.clientY;
        this._drag.moved += Math.abs(dx) + Math.abs(dy);
        this.look.x += dx; this.look.y += dy;
      }
    });
    addEventListener('pointerup', (e) => {
      if (e.pointerType === 'touch') return;
      if (this._drag && this._drag.moved < 6) this.pointer.clicked = true;
      this._drag = null; this.pointer.down = false;
    });
    dom.addEventListener('wheel', (e) => { this.zoom += Math.sign(e.deltaY); }, { passive: true });
    dom.addEventListener('contextmenu', (e) => e.preventDefault());

    // Touch: anything not on a UI control rotates the camera (or taps).
    this._touches = new Map();
    dom.addEventListener('touchstart', (e) => {
      for (const t of e.changedTouches) this._touches.set(t.identifier, { x: t.clientX, y: t.clientY, sx: t.clientX, sy: t.clientY, t0: performance.now() });
      const t = e.changedTouches[0];
      this._setPointer(t); this.pointer.down = true;
    }, { passive: true });
    dom.addEventListener('touchmove', (e) => {
      for (const t of e.changedTouches) {
        const s = this._touches.get(t.identifier); if (!s) continue;
        this.look.x += (t.clientX - s.x) * 1.3; this.look.y += (t.clientY - s.y) * 1.3;
        s.x = t.clientX; s.y = t.clientY;
        this._setPointer(t);
      }
    }, { passive: true });
    const end = (e) => {
      for (const t of e.changedTouches) {
        const s = this._touches.get(t.identifier);
        if (s && Math.abs(t.clientX - s.sx) + Math.abs(t.clientY - s.sy) < 12 && performance.now() - s.t0 < 400) { this._setPointer(t); this.pointer.clicked = true; }
        this._touches.delete(t.identifier);
      }
      if (this._touches.size === 0) this.pointer.down = false;
    };
    dom.addEventListener('touchend', end, { passive: true });
    dom.addEventListener('touchcancel', end, { passive: true });
  }
  _setPointer(e) {
    this.pointer.x = e.clientX; this.pointer.y = e.clientY;
    this.pointer.nx = (e.clientX / innerWidth) * 2 - 1;
    this.pointer.ny = -(e.clientY / innerHeight) * 2 + 1;
  }
  down(...codes) { return codes.some((c) => this.keys.has(c)); }
  hit(...codes) { return codes.some((c) => this.pressed.has(c)); }
  press(code) { this.pressed.add(code); } // used by on-screen buttons
  get moveVec() {
    let x = 0, y = 0;
    if (this.down('KeyW', 'ArrowUp')) y += 1;
    if (this.down('KeyS', 'ArrowDown')) y -= 1;
    if (this.down('KeyA', 'ArrowLeft')) x -= 1;
    if (this.down('KeyD', 'ArrowRight')) x += 1;
    if (this.joy.active) { x += this.joy.x; y += this.joy.y; }
    const l = Math.hypot(x, y);
    if (l > 1) { x /= l; y /= l; }
    return { x, y };
  }
  get running() { return this.down('ShiftLeft', 'ShiftRight') || this.touchRun || (this.joy.active && Math.hypot(this.joy.x, this.joy.y) > 0.92); }
  consumeLook() { const l = { x: this.look.x, y: this.look.y }; this.look.x = 0; this.look.y = 0; return l; }
  consumeZoom() { const z = this.zoom; this.zoom = 0; return z; }
  consumeClick() { const c = this.pointer.clicked; this.pointer.clicked = false; return c; }
  endFrame() { this.pressed.clear(); this.pointer.clicked = false; }
}
