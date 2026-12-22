// Grid world: solidity, doors, line of sight, wall-attenuated sound, BFS path-finding. No Phaser dependency (testable).
export class World {
  constructor(w, h, tile = 16) { this.w = w; this.h = h; this.t = tile; this.solid = new Uint8Array(w * h); this.doors = new Map(); }
  setSolid(x, y, v = 1) { if (x >= 0 && y >= 0 && x < this.w && y < this.h) this.solid[y * this.w + x] = v; }
  isSolidTile(x, y) {
    if (x < 0 || y < 0 || x >= this.w || y >= this.h) return true;
    const d = this.doors.get(y * this.w + x); if (d) return !d.open;
    return this.solid[y * this.w + x] === 1;
  }
  blocked(px, py, r) {
    const t = this.t, x0 = Math.floor((px - r) / t), x1 = Math.floor((px + r) / t), y0 = Math.floor((py - r) / t), y1 = Math.floor((py + r) / t);
    for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) if (this.isSolidTile(x, y)) return true; return false;
  }
  // an actor that overlaps furniture or a wall can never move again: put it on the nearest free spot (only ever happens at a bad spawn point)
  free(a, r = 5) {
    if (!this.blocked(a.x, a.y, r)) return false;
    for (let d = 2; d <= this.t * 4; d += 2) for (let i = 0; i < 16; i++) { const x = a.x + Math.cos(i * Math.PI / 8) * d, y = a.y + Math.sin(i * Math.PI / 8) * d; if (!this.blocked(x, y, r)) { a.x = x; a.y = y; return true; } }
    return false;
  }
  // slide movement: try x then y so actors glide along walls
  move(a, dx, dy, r = 5) { this.free(a, r); if (!this.blocked(a.x + dx, a.y, r)) a.x += dx; if (!this.blocked(a.x, a.y + dy, r)) a.y += dy; }
  // number of distinct solid tiles crossed by the segment (0 = clear line of sight)
  wallsBetween(x0, y0, x1, y1) {
    const t = this.t, d = Math.hypot(x1 - x0, y1 - y0), n = Math.max(1, Math.ceil(d / 5)); let last = -1, c = 0;
    for (let i = 1; i < n; i++) { const k = i / n, tx = Math.floor((x0 + (x1 - x0) * k) / t), ty = Math.floor((y0 + (y1 - y0) * k) / t); if (this.isSolidTile(tx, ty)) { const id = ty * this.w + tx; if (id !== last) { c++; last = id; } } }
    return c;
  }
  los(x0, y0, x1, y1) { return this.wallsBetween(x0, y0, x1, y1) === 0; }
  // effective hearing distance: every wall crossed muffles sound (distance * (1 + 0.9 * walls))
  hears(sx, sy, radius, lx, ly) { const d = Math.hypot(lx - sx, ly - sy); if (d > radius) return false; return d * (1 + 0.9 * this.wallsBetween(sx, sy, lx, ly)) <= radius; }
  // BFS over tiles -> array of pixel waypoints (tile centres); null when unreachable
  path(x0, y0, x1, y1, maxN = 4000) {
    const t = this.t, w = this.w, sx = Math.floor(x0 / t), sy = Math.floor(y0 / t); let gx = Math.floor(x1 / t), gy = Math.floor(y1 / t);
    if (this.isSolidTile(gx, gy)) return null;
    const prev = new Int32Array(w * this.h).fill(-2), q = [sy * w + sx]; prev[sy * w + sx] = -1; let qi = 0, goal = gy * w + gx;
    while (qi < q.length && qi < maxN) {
      const c = q[qi++]; if (c === goal) break; const cx = c % w, cy = (c / w) | 0;
      for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const nx = cx + dx, ny = cy + dy, ni = ny * w + nx; if (nx < 0 || ny < 0 || nx >= w || ny >= this.h || prev[ni] !== -2) continue; if (this.isSolidTile(nx, ny)) { const d = this.doors.get(ni); if (!(d && !d.locked)) continue; } prev[ni] = c; q.push(ni); }
    }
    if (prev[goal] === -2) return null; const out = []; for (let c = goal; c !== -1; c = prev[c]) out.push({ x: (c % w) * t + t / 2, y: ((c / w) | 0) * t + t / 2 }); return out.reverse().slice(1);
  }
}
