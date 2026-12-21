// Plays what voices.js works out. Places each sound left to right where it happens, in one small room.
import { bank } from './voices.js';
const R = Math.random; let ac, G, hush = false, awake = false; const VOL = .57; // about -20 LUFS over a whole walk: sounds of things, not a soundtrack
export function rig(ctx, B) { // the same desk is used by the page and by the test that renders it to a file
  const wrap = v => { const ch = Array.isArray(v) ? v : [v], b = ctx.createBuffer(ch.length, ch[0].length, ctx.sampleRate); ch.forEach((c, i) => b.copyToChannel(c, i)); return b; }, lib = {}; for (const k in B) lib[k] = B[k].map(wrap);
  const out = ctx.createGain(), comp = ctx.createDynamicsCompressor(), bus = ctx.createGain(), room = ctx.createConvolver(), wet = ctx.createGain(); out.gain.value = VOL; comp.threshold.value = -9; comp.ratio.value = 8; comp.knee.value = 6; comp.attack.value = .002; comp.release.value = .12; room.normalize = false; room.buffer = lib.room[0]; wet.gain.value = .26; bus.connect(out); bus.connect(room).connect(wet).connect(out); out.connect(comp).connect(ctx.destination);
  const beds = {}; for (const k of ['motor', 'slide', 'lava', 'scratch', 'flame', 'sizzle']) { const s = ctx.createBufferSource(), g = ctx.createGain(), p = ctx.createStereoPanner(); s.buffer = lib[k][0]; s.loop = true; g.gain.value = 0; s.connect(g).connect(p).connect(bus); s.start(); beds[k] = { s, g, p }; }
  let last = {};
  return { out, hit(name, { gain = 1, rate = 1, pan = 0, at = 0, pick } = {}, now = ctx.currentTime) { const set = lib[name]; let i = pick ?? (R() * set.length | 0); if (pick === undefined && set.length > 1 && i === last[name]) i = (i + 1) % set.length; last[name] = i; const s = ctx.createBufferSource(), g = ctx.createGain(), p = ctx.createStereoPanner(); s.buffer = set[i]; s.playbackRate.value = rate; g.gain.value = gain; p.pan.value = Math.max(-1, Math.min(1, pan)); s.connect(g).connect(p).connect(bus); s.start(now + at); },
    bed(name, level, rate = 1, pan = 0, now = ctx.currentTime) { const b = beds[name]; b.g.gain.setTargetAtTime(level, now, .028); b.s.playbackRate.setTargetAtTime(rate, now, .04); b.p.pan.setTargetAtTime(pan, now, .04); } };
}
const side = x => (x ?? 0) / 420; // stage units from the middle to left and right
export const sound = {
  get on() { return !hush; }, toggle() { hush = !hush; G?.out.gain.setTargetAtTime(hush ? 0 : VOL, ac.currentTime, .02); return !hush; },
  start() { awake = true; if (ac?.state === 'suspended') ac.resume(); },
  boot() { if (ac) return; try { ac = new AudioContext(); } catch { return; } const ready = B => { G = rig(ac, B); G.out.gain.value = hush ? 0 : VOL; }; try { const w = new Worker(new URL('./voices.js', import.meta.url), { type: 'module' }); w.onmessage = e => { ready(e.data); w.terminate(); }; w.onerror = () => ready(bank(ac.sampleRate)); w.postMessage(ac.sampleRate); } catch { ready(bank(ac.sampleRate)); } },
  play(name, o = {}) { const q = { ...o, pan: side(o.x) * .8, rate: (o.rate ?? 1) * (o.true ? 1 : .97 + .06 * R()) }; globalThis.__tape?.push([performance.now(), 'hit', name, q]); if (G && awake && ac.state === 'running') G.hit(name, q); },
  bed(name, level, rate = 1, x = 0) { const was = this.level[name] ?? 0; if (level < .002) level = 0; if (!level && !was) return; this.level[name] = level; globalThis.__tape?.push([performance.now(), 'bed', name, level, rate, side(x) * .8]); if (G && awake) G.bed(name, level, rate, side(x) * .8); }, level: {},
  quiet() { for (const k of ['motor', 'slide', 'lava', 'scratch', 'flame', 'sizzle']) this.bed(k, 0); },
};
