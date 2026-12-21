// Window frost as it really grows: tips race out from the cold spot, curl a little, throw side branches at sixty degrees,
// and stop dead when they run into another crystal. One canvas pixel = half a stage pixel.
const R = Math.random, TURN = Math.PI / 3;
export class Frost {
  constructor(w, h, allowed, fine = 2, big = 1, den = 1, slim = 1) { this.k = fine; this.big = big; this.den = den; this.slim = slim; this.thin = den ** -.75; this.gw = Math.ceil(w * den); this.gh = Math.ceil(h * den); // den: how many crystals fit in a pixel of the stage // allowed(x, y) in stage pixels from the top left: may a crystal stand here
    this.w = w; this.h = h; this.canvas = document.createElement('canvas'); this.canvas.width = w * fine; this.canvas.height = h * fine; this.g = this.canvas.getContext('2d', { willReadFrequently: false }); this.g.lineCap = 'round';
    this.open = new Uint8Array(this.gw * this.gh); this.ban(allowed); this.full = new Uint8Array(this.gw * this.gh); this.tips = []; this.debt = 0; this.dirty = true; this.any = false;
  }
  ban(allowed) { const { gw, gh, den } = this; for (let y = 0; y < gh; y++) for (let x = 0; x < gw; x++) this.open[y * gw + x] = allowed((x + .5) / den, (y + .5) / den) ? 1 : 0; }
  free(x, y) { if (x < 0 || y < 0) return false; const i = x * this.den | 0, j = y * this.den | 0; return i < this.gw && j < this.gh && this.open[j * this.gw + i] && !this.full[j * this.gw + i]; }
  clear() { this.full.fill(0); this.tips.length = 0; this.g.clearRect(0, 0, this.w * this.k, this.h * this.k); this.dirty = true; this.any = false; }
  // the cold thing moved from x0 to x1: start new ferns along the way
  chill(x0, x1, y0 = 0, y1 = this.h, every = 5) {
    const go = x1 - x0, dir = Math.sign(go) || 1; this.debt += Math.abs(go) / every;
    for (; this.debt > 1; this.debt--) for (let t = 0; t < 9; t++) { const x = x0 + go * R(), y = y0 + (y1 - y0) * R(); if (!this.free(x, y)) continue;
      const a = (R() < .72 ? (dir > 0 ? Math.PI : 0) + (R() - .5) * 1.9 : R() * 6.28); this.tips.push({ x, y, a, bend: (R() - .5) * .022, left: (34 + 74 * R() * R()) * this.big, gap: 0, rank: 0, side: 1, fat: 2.5 }); if (R() < .6) this.tips.push({ x, y, a: a + Math.PI * (.6 + .8 * R()), bend: (R() - .5) * .022, left: 16 + 30 * R(), gap: 0, rank: 0, side: 1, fat: 2.1 }); break; }
  }
  // one feather from here, this way
  sow(x, y, a, left, fat = 2.5) { if (this.free(x, y)) this.tips.push({ x, y, a, bend: (R() - .5) * .034 / this.big, left, gap: 0, rank: 0, side: 1, fat }); }
  wipe(x0, y0, x1, y1, r) { if (!this.any) return; const { g, k } = this; g.globalCompositeOperation = 'destination-out'; for (const [w, a] of [[1.25, .35], [.95, .6], [.7, 1]]) { g.lineWidth = r * 2 * w * k; g.strokeStyle = `rgba(0,0,0,${a})`; g.beginPath(); g.moveTo(x0 * k, y0 * k); g.lineTo(x1 * k + .01, y1 * k); g.stroke(); } g.globalCompositeOperation = 'source-over'; this.tips = this.tips.filter(t => Math.hypot(t.x - x1, t.y - y1) > r); this.dirty = true; }
  step(dt) {
    if (!this.tips.length) return; const { g, full, gw: w, k: K, den, slim, thin } = this, unit = 1 / den, next = []; this.dirty = this.any = true;
    for (const t of this.tips) {
      let run = Math.min(t.left, dt * [330, 190, 120][t.rank] * this.big), alive = true; g.strokeStyle = t.rank ? 'rgba(255,255,255,.82)' : '#fff'; g.lineWidth = Math.max(.7, t.fat * (t.rank ? 1 : .55 + .45 * Math.min(1, t.left / 30))) * K / 2 * thin; g.beginPath(); g.moveTo(t.x * K, t.y * K);
      while (run > 0 && alive) {
        const s = Math.min(unit, run); run -= s; t.left -= s; t.a += t.bend * s; const x = t.x + Math.cos(t.a) * s, y = t.y + Math.sin(t.a) * s, ci = (y * den | 0) * w + (x * den | 0), was = (t.y * den | 0) * w + (t.x * den | 0);
        if (ci !== was) { if (!this.free(x, y)) { alive = false; break; } full[ci] = 1; } t.x = x; t.y = y;
        if (t.rank < 2 && (t.gap -= s) <= 0) { t.gap = (t.rank ? 2.7 : 2.3) * unit * (1 + (this.big - 1) * .55); const reach = (t.rank ? 2 + 4 * R() : Math.min(21, 5 + t.left * .32) * (.62 + .5 * R())) * (1 + (this.big - 1) * .7) * (t.rank ? Math.sqrt(unit) : 1) * slim;
          for (const k of [-1, 1]) { const a = t.a + k * TURN, bx = x + Math.cos(a) * 1.45 * unit, by = y + Math.sin(a) * 1.45 * unit; if (reach > 1.2 && this.free(bx, by)) next.push({ x: bx, y: by, a, bend: -k * .012, left: reach, gap: 2.6, rank: t.rank + 1, side: k, fat: t.rank ? 1 : 1.55 }); } }
      }
      g.lineTo(t.x * K, t.y * K); g.stroke(); if (alive && t.left > 0) next.push(t);
    }
    this.tips = next.length > 4200 ? next.slice(-4200) : next;
  }
  // it got warm on one side of x: the crystals there are gone
  thaw(x, dir = 1) { if (!this.any) return; const a = dir > 0 ? Math.max(0, x) : 0, b = dir > 0 ? this.w : Math.min(this.w, x); if (b <= a) return; this.g.clearRect(a * this.k, 0, (b - a) * this.k, this.h * this.k);
    for (let j = 0; j < this.gh; j++) this.full.fill(0, j * this.gw + Math.floor(a * this.den), j * this.gw + Math.floor(b * this.den)); this.tips = this.tips.filter(t => dir > 0 ? t.x < a : t.x > b); this.dirty = true; }
}
