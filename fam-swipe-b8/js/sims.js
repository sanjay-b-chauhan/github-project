const R = Math.random;
export const clamp = (v, a, b) => v < a ? a : v > b ? b : v;
export const ease = t => { t = clamp(t, 0, 1); return t < .5 ? 4 * t ** 3 : 1 - (2 - 2 * t) ** 3 / 2; };
export const chase = (dt, tau) => 1 - Math.exp(-dt / tau);
export class Spring {
  constructor(x = 0) { this.x = x; this.v = 0; }
  pull(to, k, damp, dt) { this.v += (k * (to - this.x) - 2 * damp * Math.sqrt(k) * this.v) * dt; this.x += this.v * dt; return this.x; }
  set(x) { this.x = x; this.v = 0; }
}

// ---------------------------------------------------------------- flip dots: 594 discs, black one side, orange the other, each with its own inertia
const GLYPH = { P: '11110100011000111110100001000010000', A: '01110100011000111111100011000110001', Y: '10001100010101000100001000010000100', 2: '01110100010000100110010001000011111', 5: '11111100001111000001000011000101110', 0: '01110100011001110101110011000101110',
  I: '11111001000010000100001000010011111', D: '11110100011000110001100011000111110', '₹': '11111000101111100100110000010000010' };
export class Dots {
  static W = 53; static H = 11; static P = 8; static X = -118;
  constructor() { const n = Dots.W * Dots.H; this.a = new Float32Array(n); this.v = new Float32Array(n); this.to = new Uint8Array(n); this.hold = new Float32Array(n); this.jit = Float32Array.from({ length: n }, R); this.bytes = new Uint8Array(n); this.flips = []; this.moving = true; this.ask = this.write('PAY ₹250', 4); this.paid = this.write('PAID', 10, true); }
  write(text, x, tick) {
    const m = new Uint8Array(Dots.W * Dots.H); for (const ch of text) { if (ch === ' ') { x += 3; continue; } const g = GLYPH[ch]; for (let r = 0; r < 7; r++) for (let c = 0; c < 5; c++) if (g[r * 5 + c] === '1') m[(8 - r) * Dots.W + x + c] = 1; x += 6; }
    if (tick) for (const [c, r] of [[2, 4], [3, 3], [4, 2], [5, 3], [6, 4], [7, 5], [8, 6], [2, 3], [3, 2], [4, 1], [5, 2], [6, 3], [7, 4], [8, 5]]) m[(r + 1) * Dots.W + x + c] = 1; return m;
  }
  want(i, on, wait = 0) { if (this.to[i] === +on) return; this.to[i] = +on; this.hold[i] = wait + .035 * this.jit[i]; this.moving = true; }
  each(f) { for (let r = 0, i = 0; r < Dots.H; r++) for (let c = 0; c < Dots.W; c++, i++) f(i, c, r); }
  step(dt) {
    if (!this.moving) return; let live = false;
    for (let i = 0; i < this.a.length; i++) { const to = this.to[i]; if (this.hold[i] > 0) { this.hold[i] -= dt; live = true; if (this.hold[i] <= 0) this.flips.push(i % Dots.W); continue; } const d = to - this.a[i]; if (d === 0 && this.v[i] === 0) continue; live = true;
      this.v[i] += (to ? 1 : -1) * 190 * dt; this.a[i] += this.v[i] * dt; // the magnet pulls it over; it claps on the stop and shivers
      if (to ? this.a[i] >= 1 : this.a[i] <= 0) { this.a[i] = to; this.v[i] = Math.abs(this.v[i]) < 2.4 ? 0 : -this.v[i] * .20; } }
    this.moving = live;
  }
  pack() { for (let i = 0; i < this.a.length; i++) this.bytes[i] = 255 * clamp(this.a[i], 0, 1); return this.bytes; }
}

// ---------------------------------------------------------------- molten gold: particles with surface tension (double density relaxation), held together and dragged by the finger
export class Gold {
  static N = 128;
  constructor(x) { const n = Gold.N; this.x = new Float32Array(n); this.y = new Float32Array(n); this.px = new Float32Array(n); this.py = new Float32Array(n); this.out = new Float32Array(n * 3); this.pairs = new Int32Array(n * 40); this.reset(x); }
  reset(x) { for (let i = 0; i < Gold.N; i++) { const a = i * 2.39996, r = 2.95 * Math.sqrt(i + .5); this.px[i] = this.x[i] = x + r * Math.cos(a); this.py[i] = this.y[i] = r * Math.sin(a); } this.speed = 0; }
  step(dt, cx, cy, drift) {
    const { x, y, px, py } = this, n = Gold.N, h = 12.5, dt2 = dt * dt, keep = Math.exp(-dt * 3.2); let top = 0;
    for (let i = 0; i < n; i++) { let vx = (x[i] - px[i]) * keep, vy = (y[i] - py[i]) * keep; const dx = cx - x[i], dy = cy - y[i], d = Math.hypot(dx, dy) + .01, pull = Math.min(d, 60) * 230 + Math.max(0, d - 34) * 260; // skin
      vx += (dx / d * pull - 9 * (vx / dt - drift)) * dt2; vy += (dy / d * pull - 9 * vy / dt) * dt2; px[i] = x[i]; py[i] = y[i]; x[i] += vx; y[i] += vy; }
    for (let i = 0; i < n; i++) { let rho = 0, near = 0, m = 0; const p = this.pairs;
      for (let j = 0; j < n; j++) { if (j === i) continue; const dx = x[j] - x[i], dy = y[j] - y[i], d2 = dx * dx + dy * dy; if (d2 < h * h && m < 39) { const q = 1 - Math.sqrt(d2) / h; rho += q * q; near += q * q * q; p[m++] = j; } }
      const P = 5200 * (rho - 2.5), Pn = 30000 * near; let mx = 0, my = 0;
      for (let k = 0; k < m; k++) { const j = p[k], dx = x[j] - x[i], dy = y[j] - y[i], d = Math.hypot(dx, dy) + 1e-4, q = Math.max(0, 1 - d / h), D = clamp(dt2 * (P * q + Pn * q * q), -1.2, 1.2) * .5, ux = dx / d * D, uy = dy / d * D; x[j] += ux; y[j] += uy; mx -= ux; my -= uy; } x[i] += mx; y[i] += my; }
    for (let i = 0; i < n; i++) { const ex = Math.abs(x[i]) - 265, r = 33; if (ex > 0) { const d = Math.hypot(ex, y[i]); if (d > r) { x[i] = Math.sign(x[i]) * (265 + ex / d * r); y[i] = y[i] / d * r; } } else y[i] = clamp(y[i], -r, r); top = Math.max(top, Math.abs(x[i] - px[i]) + Math.abs(y[i] - py[i])); }
    this.speed = top / dt;
  }
  pack() { for (let i = 0; i < Gold.N; i++) { this.out[i * 3] = this.x[i]; this.out[i * 3 + 1] = this.y[i]; this.out[i * 3 + 2] = 1; } return this.out; }
}

// ---------------------------------------------------------------- a swell on the poured metal
export class Swell {
  static N = 160; constructor() { this.h = new Float32Array(Swell.N); this.v = new Float32Array(Swell.N); this.live = false; }
  hit(x, power, wide = 40) { for (let i = 0; i < Swell.N; i++) { const d = i * 4 - 320 - x; this.v[i] += power * Math.exp(-((d / wide) ** 2)); } this.live = true; }
  step(dt, thick) { if (!this.live) return; const { h, v } = this, n = Swell.N, k = (400 / 4) ** 2, loss = Math.exp(-dt * (1.6 + 16 * thick)); let top = 0; for (let i = 0; i < n; i++) v[i] = (v[i] + k * ((h[Math.max(0, i - 1)]) - 2 * h[i] + h[Math.min(n - 1, i + 1)]) * dt) * loss; for (let i = 0; i < n; i++) { h[i] += v[i] * dt; h[i] *= 1 - dt * .8; top = Math.max(top, Math.abs(h[i])); } if (top < .004) { h.fill(0); v.fill(0); this.live = false; } }
}

// ---------------------------------------------------------------- the ice breaks: Voronoi plates round the spot you hit, each a solid with a thickness, and splinters
export class Shards {
  static T = 7.5;
  constructor() { this.list = []; this.t = 0; this.hits = []; }
  solid(poly, thick) { // a flat prism: front, sides, back. seven numbers a corner: place, the way the face looks, distance to the rim
    const cx = poly.reduce((s, p) => s + p[0], 0) / poly.length, cy = poly.reduce((s, p) => s + p[1], 0) / poly.length, v = [];
    poly.forEach((p, k) => { const q = poly[(k + 1) % poly.length], ex = q[0] - p[0], ey = q[1] - p[1], l = Math.hypot(ex, ey) + .001, hgt = Math.abs(ex * (p[1] - cy) - ey * (p[0] - cx)) / l; let nx = ey / l, ny = -ex / l; if (nx * (p[0] - cx) + ny * (p[1] - cy) < 0) { nx = -nx; ny = -ny; }
      v.push(cx, cy, 0, 0, 0, 1, hgt, p[0], p[1], 0, 0, 0, 1, 0, q[0], q[1], 0, 0, 0, 1, 0, cx, cy, -thick, 0, 0, -1, hgt, p[0], p[1], -thick, 0, 0, -1, 0, q[0], q[1], -thick, 0, 0, -1, 0);
      for (const [a, z] of [[p, 0], [q, 0], [p, 1], [q, 0], [q, 1], [p, 1]]) v.push(a[0], a[1], -thick * z, nx, ny, 0, 1 - z); });
    return { verts: new Float32Array(v), n: v.length / 7, c: [cx, cy], size: Math.sqrt(Math.abs(poly.reduce((s, p, k) => { const q = poly[(k + 1) % poly.length]; return s + p[0] * q[1] - q[0] * p[1]; }, 0)) / 2) };
  }
  burst(tx, ty, at) { // at = middle of the button in page-stage pixels, y down
    const seeds = []; for (let i = 0; i < 84; i++) { const near = i < 32, a = 6.283 * R(), r = near ? 6 + 92 * Math.sqrt(R()) : 0; let x = near ? tx + r * Math.cos(a) * 1.5 : -322 + 644 * (i - 32 + R()) / 52, y = near ? ty + r * Math.sin(a) : -58 + 116 * R(); if (Math.abs(x) < 324 && Math.abs(y) < 60) seeds.push([x, y]); }
    this.t = 0; this.list = seeds.map(([sx, sy], i) => {
      let poly = [[-330, -128], [330, -128], [330, 66], [-330, 66]];
      for (let j = 0; j < seeds.length && poly.length; j++) { if (j === i) continue; const [ox, oy] = seeds[j], nx = ox - sx, ny = oy - sy, c = (ox * ox + oy * oy - sx * sx - sy * sy) / 2, next = []; for (let k = 0; k < poly.length; k++) { const p = poly[k], q = poly[(k + 1) % poly.length], a = nx * p[0] + ny * p[1] - c, b = nx * q[0] + ny * q[1] - c; if (a <= 0) next.push(p); if (a < 0 !== b < 0) { const t = a / (a - b); next.push([p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t]); } } poly = next; }
      if (poly.length < 3) return null; const o = this.solid(poly, Shards.T), [cx, cy] = o.c, d = Math.hypot(cx - tx, cy - ty), kick = 430 * Math.exp(-d / 130) + 60, ux = (cx - tx) / (d + 8), uy = (cy - ty) / (d + 8);
      return { ...o, x: at[0] + cx, y: at[1] - cy, z: 0, vx: ux * kick + 70 * (R() - .5), vy: -uy * kick - 90 - 120 * R(), vz: 60 + 360 * R() * Math.exp(-d / 260), crack: d / 2400, go: d / 2400 + .07 + d / 1500 + .10 * R(), m: [1, 0, 0, 0, 1, 0, 0, 0, 1], w: [(R() - .5) * 13 - uy * 5, (R() - .5) * 13 + ux * 5, (R() - .5) * 7].map(v => v * clamp(26 / (o.size + 8), .35, 1.5)), hops: 0 };
    }).filter(Boolean);
    for (let i = 0; i < 70; i++) { const a = 6.283 * R(), r = 120 * R() ** .7, x = clamp(tx + r * Math.cos(a) * 1.5, -300, 300), y = clamp(ty + r * Math.sin(a), -48, 48), k = 1.6 + 4.6 * R() ** 2, n = 3 + (R() * 2 | 0), a0 = 6.283 * R(), o = this.solid(Array.from({ length: n }, (_, j) => { const b = a0 + j / n * 6.283 + .5 * R(); return [x + k * Math.cos(b) * (.6 + .7 * R()), y + k * Math.sin(b)]; }), k * .8), go = .05 + r / 1300 + .05 * R(), f = 180 + 520 * R();
      this.list.push({ ...o, x: at[0] + x, y: at[1] - y, z: 6, vx: Math.cos(a) * f, vy: -Math.sin(a) * f * .7 - 220 * R(), vz: 420 * R(), crack: 9, go, late: true, m: [1, 0, 0, 0, 1, 0, 0, 0, 1], w: [(R() - .5) * 44, (R() - .5) * 44, (R() - .5) * 26], hops: 0 }); }
    this.fresh = true;
  }
  step(dt, floor) { if (!this.list.length) return; this.t += dt; for (const s of this.list) { if (this.t < s.go) continue; s.vy += 2100 * dt; s.x += s.vx * dt; s.y += s.vy * dt; s.z += s.vz * dt; s.vz *= Math.exp(-dt * 1.5);
      const lie = floor - Math.max(1.5, s.size * .26 * (s.k ?? 1)) + (s.sunk ??= 4 * R()); if (s.y > lie) { const v = s.vy; s.y = lie; if (v > 90) { s.hops++; s.vy *= -(.16 + .22 * R()); s.vx = s.vx * .62 + (R() - .5) * 90; s.w = s.w.map(w => -w * .45 + (R() - .5) * 7 * Math.min(1, v / 700)); this.hits.push([s.x, clamp(v / 1100, .05, 1) * clamp(s.size / 22, .12, 1), s.size]); } else { s.vy = 0; s.rest ??= this.t; } const f = Math.exp(-dt * 7); s.vx *= f; s.vz *= f; s.w = s.w.map(w => w * Math.exp(-dt * 9)); } // the bottom of the window is the floor
      if (s.rest) { const k = (this.t - s.rest - .35 - (s.wait ??= .9 * R())) / (1.1 + s.size * .03); s.k = 1 - clamp(k, 0, 1) ** 1.5; }
      const [a, b, c] = s.w.map(v => v * dt), m = s.m, n = new Array(9); // m columns spun by a small rotation
      for (let k = 0; k < 3; k++) { const x = m[k * 3], y = m[k * 3 + 1], z = m[k * 3 + 2]; n[k * 3] = x + b * z - c * y; n[k * 3 + 1] = y + c * x - a * z; n[k * 3 + 2] = z + a * y - b * x; } { const l = Math.hypot(n[0], n[1], n[2]); n[0] /= l; n[1] /= l; n[2] /= l; const d = n[0] * n[3] + n[1] * n[4] + n[2] * n[5]; n[3] -= d * n[0]; n[4] -= d * n[1]; n[5] -= d * n[2]; const k = Math.hypot(n[3], n[4], n[5]); n[3] /= k; n[4] /= k; n[5] /= k; n[6] = n[1] * n[5] - n[2] * n[4]; n[7] = n[2] * n[3] - n[0] * n[5]; n[8] = n[0] * n[4] - n[1] * n[3]; // stays a rotation, never a stretch
      } s.m = n; }
    this.list = this.list.filter(s => s.k !== 0 && s.y < floor + 90); }
}

// ---------------------------------------------------------------- loose things in the air: 0 mist, 1 ice dust, 2 foil, 3 sparks, 4 water
export class Bits {
  static N = 360; constructor() { this.list = []; this.a = new Float32Array(Bits.N * 8); }
  add(kind, x, y, vx, vy, size, life, o = {}) { if (this.list.length < Bits.N) this.list.push({ kind, x, y, vx, vy, size, life, t: 0, rot: 6.283 * R(), spin: (R() - .5) * [.5, 30, 22, 0, 0][kind], seed: R(), alpha: 1, grow: 0, g: [0, 1500, 900, 900, 1500][kind], drag: [1.1, .6, 3.2, .8, .1][kind], tone: 0, ...o }); }
  step(dt, floor = 900) { for (const b of this.list) { b.t += dt; if (b.kind === 4 && b.y > floor - 1.5 && !b.down) { b.down = true; b.t = 0; b.life = .5 + .5 * R(); b.vy = -b.vy * .12; b.vx = (R() - .5) * 90; if (b.size > 4) for (let i = 0; i < 3; i++) this.add(4, b.x, floor - 3, (R() - .5) * 240, -90 - 160 * R(), 1.6 + R(), .3, { down: true }); } b.vy += b.g * dt; const k = Math.exp(-dt * b.drag); b.vx *= k; b.vy *= k; if (b.kind === 2) b.vx += Math.sin(b.t * 9 + b.seed * 9) * 260 * dt; b.x += b.vx * dt; b.y += b.vy * dt; b.rot += b.spin * dt; b.size += b.grow * dt; } this.list = this.list.filter(b => b.t < b.life && b.y < 900); }
  pack() { this.list.forEach((b, i) => { const k = b.t / b.life, o = i * 8; this.a[o] = b.x; this.a[o + 1] = b.y; this.a[o + 2] = b.size; this.a[o + 3] = b.alpha * (b.kind ? Math.min(1, (1 - k) * 5) : Math.min(1, k * 5) * (1 - k) ** 1.4); this.a[o + 4] = b.kind; this.a[o + 5] = b.rot; this.a[o + 6] = b.seed; this.a[o + 7] = b.kind === 3 ? 1 - .75 * k : b.tone; }); return this.a; }
}

// ---------------------------------------------------------------- the silver on the ticket. a coin takes it off in a ragged track
export class Foil {
  static W = 150; static H = 50; static K = 4;
  constructor() { const c = this.canvas = document.createElement('canvas'); c.width = Foil.W * Foil.K; c.height = Foil.H * Foil.K; this.g = c.getContext('2d'); this.g.scale(Foil.K, Foil.K); this.grid = new Uint8Array(300); this.reset(); }
  reset() { const g = this.g; g.globalCompositeOperation = 'source-over'; g.fillStyle = '#fff'; g.fillRect(0, 0, Foil.W, Foil.H); g.globalCompositeOperation = 'destination-out'; this.grid.fill(1); this.left = 300; this.open = this.bare = false; this.dirty = this.whole = true; }
  scrape(x0, y0, x1, y1, r = 8.5) { // returns how much came off
    const g = this.g, l = Math.hypot(x1 - x0, y1 - y0), n = Math.max(1, Math.ceil(l / 1.1)), ux = l ? (x1 - x0) / l : 1, uy = l ? (y1 - y0) / l : 0; let off = 0; g.beginPath();
    for (let i = 0; i <= n; i++) { const x = x0 + (x1 - x0) * i / n, y = y0 + (y1 - y0) * i / n; for (let k = 0; k < 5; k++) { const s = (k / 4 * 2 - 1) * r * (.82 + .30 * R()), q = 1.2 + 2.2 * R() * (k % 4 ? 1.15 : .6); g.moveTo(x - uy * s + q, y + ux * s); g.ellipse(x - uy * s, y + ux * s, q, q * (.5 + .6 * R()), 3 * R(), 0, 6.3); }
      for (let j = Math.max(0, (y - r) / 5 | 0); j <= Math.min(9, (y + r) / 5 | 0); j++) for (let c = Math.max(0, (x - r) / 5 | 0); c <= Math.min(29, (x + r) / 5 | 0); c++) if (this.grid[j * 30 + c] && Math.hypot(c * 5 + 2.5 - x, j * 5 + 2.5 - y) < r * .85) { this.grid[j * 30 + c] = 0; this.left--; off++; } }
    g.fill(); this.dirty = true; this.whole = false; return off;
  }
}
