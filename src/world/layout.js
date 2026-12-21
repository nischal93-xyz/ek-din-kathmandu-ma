// The map. Units are metres, +x east, +z south, y up.
// Walkable rectangles are streets, the square and plazas. Everything else inside the city
// footprint is filled with houses facing the nearest street.

export const CITY = { x0: -104, x1: 104, z0: -130, z1: 82 };

// [x0, z0, x1, z1, name]
export const WALKABLE = [
  // ring road (vehicles loop) + sidewalks
  [-76.5, -101.5, 76.5, -92.5, 'northRoad'],
  [-76.5, 40.5, 76.5, 52.5, 'southRoad'],
  [-76.5, -101.5, -67.5, 52.5, 'westRoad'],
  [67.5, -101.5, 76.5, 52.5, 'eastRoad'],
  // Basantapur-style square
  [-24, -18, 24, 18, 'square'],
  // main street from the square up to Asan, and on to the north road
  [-3.5, -54, 3.5, -18, 'mainStreet'],
  [-12, -74, 12, -54, 'asan'],
  [-3.5, -92.5, 3.5, -74, 'asanNorth'],
  // south street to the ring road
  [-3.5, 18, 3.5, 40.5, 'southStreet'],
  // east lane to home, lane down to the bus stop
  [24, -3, 67.5, 3, 'eastLane'],
  [36, 3, 41, 40.5, 'busLane'],
  // west lane to the stupa
  [-67.5, -3, -24, 3, 'westLane'],
  [-57, -13, -33, 13, 'stupaPlaza'],
  // narrow galli with wires across the north blocks
  [-67.5, -38.5, -3.5, -35.5, 'galliWest'],
  [3.5, -38.5, 67.5, -35.5, 'galliEast'],
];

export const POI = {
  home: { x: 46, z: -3.2, door: { x: 46, z: -2.2 }, lot: [41.5, -13, 50.5, -3] },
  homeRoof: { x: 46, z: -8 },
  busStop: { x: 31, z: 42.2 },
  busStopRoad: { x: 31, z: 46 },
  asanDrop: { x: 0, z: -94.5 },
  asan: { x: 0, z: -64 },
  temple: { x: -10, z: -3 },
  stupa: { x: -45, z: 0 },
  ping: { x: 13, z: -9 },
  dabali: { x: 14, z: 9 },
  dhara: { x: -16, z: 11.5 },
  square: { x: 0, z: 0 },
  playerStart: { x: 46, z: -1 },
};

// sunken stone water spout pit: rectangle + step size
export const PITS = [{ x0: -22, z0: 6.5, x1: -10, z1: 16.5, steps: 3, stepH: 0.45, stepW: 0.9 }];

export function inRect(r, x, z, pad = 0) { return x >= r[0] - pad && x <= r[2] + pad && z >= r[1] - pad && z <= r[3] + pad; }

// Occupancy grid (1 m) over the city footprint.
export class Grid {
  constructor() {
    this.x0 = CITY.x0; this.z0 = CITY.z0;
    this.w = CITY.x1 - CITY.x0; this.h = CITY.z1 - CITY.z0;
    this.walk = new Uint8Array(this.w * this.h);
    this.occ = new Uint8Array(this.w * this.h);
    for (const r of WALKABLE) this.fill(this.walk, r[0], r[1], r[2], r[3], 1);
  }
  idx(x, z) { const i = Math.floor(x - this.x0), j = Math.floor(z - this.z0); if (i < 0 || j < 0 || i >= this.w || j >= this.h) return -1; return j * this.w + i; }
  // cells whose centre lies inside the rect (inclusive)
  fill(arr, x0, z0, x1, z1, v) {
    for (let z = Math.floor(z0 - 0.5); z <= Math.ceil(z1); z++) for (let x = Math.floor(x0 - 0.5); x <= Math.ceil(x1); x++) {
      const cx = x + 0.5, cz = z + 0.5;
      if (cx < x0 - 1e-6 || cx > x1 + 1e-6 || cz < z0 - 1e-6 || cz > z1 + 1e-6) continue;
      const k = this.idx(cx, cz); if (k >= 0) arr[k] = v;
    }
  }
  isWalk(x, z) { const k = this.idx(x, z); return k < 0 ? false : this.walk[k] === 1; }
  // true if every cell whose centre is inside the rect (with a small margin) is free and inside the city
  free(x0, z0, x1, z1) {
    const m = 0.25;
    for (let z = Math.floor(z0); z <= Math.ceil(z1); z++) for (let x = Math.floor(x0); x <= Math.ceil(x1); x++) {
      const cx = x + 0.5, cz = z + 0.5;
      if (cx < x0 + m || cx > x1 - m || cz < z0 + m || cz > z1 - m) continue;
      const k = this.idx(cx, cz); if (k < 0) return false;
      if (this.walk[k] || this.occ[k]) return false;
    }
    return true;
  }
  occupy(x0, z0, x1, z1) { this.fill(this.occ, x0, z0, x1, z1, 1); }
}
