/* Realism AudioSystem: the only sound of the Phaser build. native/index.js passes every 'sound' event here.
 *  - ONE AudioContext, created lazily on first sound/gesture, suspended while the tab is hidden.
 *  - Buses (gun / world / ui) read the EXISTING settings opt.vg / opt.vw / opt.vu and opt.snd (no new save keys).
 *  - Voice manager: max concurrent voices (fewer on touch), priorities (player damage/UI never dropped, ricochets/steps first to go),
 *    per-kind rate limits, quietest-voice stealing with a short fade, nodes disconnected when finished.
 *  - Positional: distance attenuation, stereo pan, distance low-pass, occlusion low-pass when a wall is between listener and source (sim ray()).
 *  - Surface-specific impacts: kind 'imp' with cls = cover material (w wood, c concrete, m metal, b barrel, t/x solid), plus the legacy 'ric'.
 *  - Player stun / blind muffles the master (low-pass) and recovers.
 *  - Private PRNG: never consumes Math.random, so the seeded sim stream is unaffected.
 *  - Recipes are pure functions of (ctx, t, out, rng) so they can be rendered offline for level / clipping checks (RLM_AUDIO.render). */
const S = window.RLM_SIM;
const SH = { ar: [2500, .05, 900, .11, 140, 50, .1, 600, .35, .25], smg: [3200, .04, 1300, .08, 190, 80, .08, 900, .22, .2], lmg: [2200, .05, 700, .13, 110, 45, .12, 500, .4, .28], br: [2300, .06, 600, .17, 100, 40, .15, 450, .5, .3], mk: [2600, .06, 700, .15, 95, 38, .14, 420, .55, .32], sn: [3000, .06, 450, .24, 80, 30, .24, 380, 1, .4], sg: [1800, .09, 500, .22, 90, 35, .2, 420, .55, .3], hg: [3500, .04, 1400, .07, 220, 90, .06, 800, .25, .18], ln: [1200, .1, 400, .3, 70, 28, .3, 300, 1, .35] };
const PF = { hg: 1.3, smg: 1.15, ar: 1, br: .92, mk: .9, lmg: .72, sn: .85, sg: .8 };
/* kind -> [priority 0..3, bus, min gap ms]. Higher priority = kept when voices run out. */
const META = {
  hurt: [3, 'u', 0], hb: [3, 'u', 0], kill: [3, 'u', 0], hit: [3, 'u', 30], head: [3, 'u', 30], buy: [3, 'u', 0], click: [3, 'u', 30], ring: [3, 'u', 0], wink: [3, 'u', 0], dark: [3, 'u', 0],
  boom: [2, 'w', 0], flashb: [2, 'w', 0], shot: [2, 'g', 8], sil: [2, 'g', 8], whiz: [2, 'w', 40], heli: [2, 'w', 0], crash: [2, 'w', 60], hollow: [2, 'w', 120], smoke: [2, 'w', 0], pin: [2, 'w', 0],
  rlout: [1, 'g', 0], rlin: [1, 'g', 0], bolt: [1, 'g', 0], pump: [1, 'g', 0], swap: [1, 'g', 0], rl1: [1, 'g', 0], rl2: [1, 'g', 0], shell: [1, 'g', 25],
  glass: [1, 'w', 30], lamp: [1, 'w', 40], pwr: [2, 'w', 0], alarm: [1, 'w', 0], ric: [0, 'w', 70], imp: [0, 'w', 45], step: [0, 'w', 55],
};
export function mkRng(seed) { let s = seed >>> 0 || 1; return () => { s ^= s << 13; s >>>= 0; s ^= s >>> 17; s ^= s << 5; s >>>= 0; return s / 4294967296; }; }
function noiseBuf(c, rng) { const b = c.createBuffer(1, c.sampleRate * 2, c.sampleRate), d = b.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = rng() * 2 - 1; return b; }
/* synthesis helpers bound to a context */
function kit(c, NB, rng) {
  const nz = (t, d, type, f, q, vol, out, rate, dl) => { const s = c.createBufferSource(); s.buffer = NB; s.playbackRate.value = rate || 1; const fl = c.createBiquadFilter(); fl.type = type; fl.frequency.value = f; fl.Q.value = q || .7; const g = c.createGain(); t += dl || 0; g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(vol, t + .003); g.gain.exponentialRampToValueAtTime(.0001, t + d); s.connect(fl); fl.connect(g); g.connect(out); s.start(t, rng() * .9, d + .05); };
  const tn = (t, f0, f1, d, vol, out, type, dl) => { const o = c.createOscillator(), g = c.createGain(); t += dl || 0; o.type = type || 'sine'; o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(Math.max(20, f1), t + d); g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(vol, t + .004); g.gain.exponentialRampToValueAtTime(.0001, t + d); o.connect(g); g.connect(out); o.start(t); o.stop(t + d + .05); };
  return { nz, tn };
}
/* Returns the approximate duration (s) so the voice manager knows when it ends. */
export function recipe(k, kind, cls, t, o, lite) {
  const { nz, tn } = k, pf = PF[cls] || 1;
  switch (kind) {
    case 'shot': { const p = SH[cls] || SH.ar; nz(t, p[1], 'highpass', p[0], .7, .9, o); nz(t, p[3], 'lowpass', p[2], .8, 1, o); tn(t, p[4], p[5], p[6], .9, o); if (!lite) { nz(t, p[8], 'bandpass', p[7], .6, p[9], o, .8, .035); if (cls === 'sn' || cls === 'sg') nz(t, .5, 'bandpass', 300, .5, .14, o, .6, .16); } return p[8] + .1; }
    case 'sil': nz(t, .09, 'bandpass', 1700, 1, .35, o); nz(t, .05, 'highpass', 4200, .7, .12, o); tn(t, 160, 70, .06, .25, o); return .15;
    case 'rlout': nz(t, .03, 'bandpass', 2400 * pf, 3, .7, o); nz(t, .09, 'lowpass', 1300 * pf, 1, .35, o, 1, .03); tn(t, 260 * pf, 120 * pf, .07, .3, o, 'triangle', .02); return .15;
    case 'rlin': tn(t, 200 * pf, 80 * pf, .08, .55, o, 'triangle'); nz(t, .03, 'bandpass', 1900 * pf, 3, .7, o, 1, .05); nz(t, .05, 'lowpass', 700, 1, .3, o, 1, .01); return .15;
    case 'bolt': nz(t, .05, 'highpass', 2600 * pf, 2, .7, o); tn(t, 950 * pf, 380 * pf, .09, .22, o, 'square', .01); nz(t, .04, 'bandpass', 1500 * pf, 4, .8, o, 1, .1); tn(t, 520 * pf, 260 * pf, .07, .25, o, 'square', .1); return .2;
    case 'pump': nz(t, .06, 'bandpass', 1300, 3, .75, o); tn(t, 420, 200, .09, .28, o, 'square', .01); nz(t, .07, 'bandpass', 900, 3, .8, o, 1, .13); tn(t, 300, 150, .1, .3, o, 'square', .13); return .3;
    case 'shell': tn(t, 1500, 900, .035, .28, o, 'triangle'); nz(t, .025, 'bandpass', 2200, 3, .35, o); return .08;
    case 'swap': nz(t, .07, 'lowpass', 900, 1, .35, o); nz(t, .03, 'bandpass', 2000, 3, .6, o, 1, .05); tn(t, 380, 200, .05, .2, o, 'triangle', .05); return .15;
    case 'pin': tn(t, 2700, 2100, .14, .2, o, 'sine'); nz(t, .02, 'bandpass', 3200, 4, .5, o); return .2;
    case 'flashb': nz(t, .1, 'highpass', 2000, .7, 1.2, o); tn(t, 3900, 3700, 1.1, .22, o, 'sine', .02); nz(t, .35, 'lowpass', 700, .7, .8, o); tn(t, 110, 40, .3, .8, o); return 1.2;
    case 'smoke': nz(t, .9, 'bandpass', 3300, .8, .3, o, .6); nz(t, .5, 'lowpass', 500, .7, .35, o); return 1;
    case 'kill': tn(t, 1300, 1500, .08, .28, o, 'triangle'); tn(t, 1900, 2300, .12, .26, o, 'triangle', .07); return .25;
    case 'buy': tn(t, 1500, 1900, .07, .3, o, 'triangle'); tn(t, 2300, 2300, .14, .3, o, 'triangle', .07); nz(t, .02, 'highpass', 5000, 1, .3, o); return .25;
    case 'wink': tn(t, 300, 1700, .9, .3, o, 'sine'); nz(t, .9, 'bandpass', 1400, 6, .25, o, 1.2); tn(t, 150, 900, .9, .12, o, 'triangle'); return 1;
    case 'dark': tn(t, 70, 38, 2.4, .6, o, 'sine'); nz(t, 2.2, 'lowpass', 220, .8, .3, o, .5); tn(t, 1800, 600, 1.4, .06, o, 'sine', .1); return 2.5;
    case 'heli': for (let i = 0; i < 14; i++) nz(t, .07, 'lowpass', 260, 1, .5, o, .7, i * .12); tn(t, 120, 110, 1.8, .14, o, 'sawtooth'); return 1.9;
    case 'ric': tn(t, 2600, 1100, .14, .18, o, 'sine'); nz(t, .05, 'highpass', 3500, 1, .45, o); return .2;
    case 'click': nz(t, .035, 'bandpass', 2600, 3, .7, o); tn(t, 1100, 600, .03, .12, o, 'square'); return .06;
    case 'rl1': nz(t, .05, 'bandpass', 1800, 3, .8, o); tn(t, 700, 300, .06, .15, o, 'square'); return .1;
    case 'rl2': nz(t, .04, 'bandpass', 2400, 3, .9, o); nz(t, .06, 'lowpass', 900, 1, .5, o, 1, .05); tn(t, 500, 220, .08, .2, o, 'square', .05); return .15;
    case 'hollow': tn(t, 150, 92, .2, .8, o, 'sine'); tn(t, 236, 150, .13, .4, o, 'triangle', .012); nz(t, .1, 'bandpass', 420, 4, .55, o); return .25;
    case 'crash': nz(t, .35, 'lowpass', 900, .7, .9, o); nz(t, .18, 'bandpass', 2400, .8, .35, o, 1.3, .04); tn(t, 120, 45, .25, .5, o); return .4;
    case 'boom': nz(t, .6, 'lowpass', 500, .7, 1.1, o); nz(t, .25, 'highpass', 1500, .7, .5, o); tn(t, 90, 28, .6, 1, o); if (!lite) nz(t, 1.2, 'bandpass', 250, .5, .25, o, .7, .1); return 1.3;
    case 'step': nz(t, .07, 'lowpass', 420, 1, .5, o, .8 + (k.rng ? k.rng() : .5) * .4); nz(t, .03, 'bandpass', 1600, 2, .12, o); return .1;
    case 'hit': nz(t, .03, 'highpass', 3000, 1, .9, o); tn(t, 1800, 1200, .05, .25, o); return .08;
    case 'hurt': nz(t, .12, 'lowpass', 500, 1, 1.2, o); tn(t, 120, 50, .15, .7, o); return .2;
    case 'whiz': nz(t, .22, 'bandpass', 2600, 4, .6, o, 1); return .25;
    case 'hb': tn(t, 70, 45, .12, .9, o); tn(t, 65, 40, .14, .7, o, 'sine', .2); return .4;
    case 'ring': tn(t, 3400, 3300, 1.8, .2, o, 'sine'); return 1.9;
    case 'glass': nz(t, .05, 'highpass', 5200, 1, .8, o); tn(t, 4200, 2600, .12, .18, o, 'sine', .01); tn(t, 5600, 3300, .1, .14, o, 'sine', .04); nz(t, .18, 'highpass', 3800, .8, .35, o, 1.3, .03); return .3;
    case 'lamp': nz(t, .03, 'highpass', 4000, 1, .8, o); tn(t, 2200, 500, .08, .3, o, 'square'); nz(t, .12, 'bandpass', 3000, 2, .3, o, 1, .03); return .2;
    case 'pwr': tn(t, 260, 28, 1.1, .7, o, 'sawtooth'); nz(t, .9, 'lowpass', 400, .8, .6, o, .6); nz(t, .04, 'highpass', 3000, 1, .9, o); return 1.2;
    case 'alarm': tn(t, 880, 880, .22, .3, o, 'square'); tn(t, 660, 660, .22, .3, o, 'square', .26); return .5;
    case 'head': nz(t, .04, 'highpass', 2400, 1, .8, o); tn(t, 900, 500, .12, .3, o, 'triangle'); return .15;
    /* surface impacts: cls = cover material */
    case 'imp': switch (cls) {
      case 'w': nz(t, .05, 'lowpass', 900, 1, .8, o); tn(t, 220, 110, .08, .45, o, 'triangle'); nz(t, .03, 'bandpass', 1800, 2, .3, o, 1, .01); return .12;           // wood: dull thunk + splinter tick
      case 'c': nz(t, .04, 'highpass', 2200, 1, .8, o); nz(t, .12, 'lowpass', 1500, .8, .45, o, 1.2, .01); tn(t, 150, 70, .06, .3, o); return .18;                      // concrete: sharp crack + dust hiss
      case 'm': tn(t, 2400, 1900, .22, .3, o, 'sine'); tn(t, 3600, 3100, .16, .12, o, 'sine'); nz(t, .03, 'highpass', 3500, 1, .5, o); return .3;                     // metal: ping with ring
      case 'b': tn(t, 140, 70, .18, .55, o, 'sine'); nz(t, .1, 'lowpass', 600, 1, .4, o); nz(t, .02, 'bandpass', 1200, 3, .3, o); return .25;                          // barrel: hollow thud
      default: nz(t, .03, 'highpass', 2800, 1, .5, o); return .06;
    }
  }
  return .1;
}
class AudioSystem {
  constructor() { this.c = null; this.voices = []; this.last = {}; this.log = []; this.stat = { played: 0, dropped: 0, stolen: 0, limited: 0, culled: 0, occluded: 0 }; this.rng = mkRng(0x9e3779b9); this.mut = 0; }
  init() {
    if (this.c) return this.c; const C = window.AudioContext || window.webkitAudioContext; if (!C) return null; const c = this.c = new C();
    this.NB = noiseBuf(c, this.rng); this.k = kit(c, this.NB, this.rng); this.k.rng = this.rng;
    this.comp = c.createDynamicsCompressor(); this.comp.threshold.value = -14; this.comp.ratio.value = 6;
    this.mf = c.createBiquadFilter(); this.mf.type = 'lowpass'; this.mf.frequency.value = 20000;        // stun / flash muffle
    this.master = c.createGain(); this.master.gain.value = .9; this.comp.connect(this.mf); this.mf.connect(this.master); this.master.connect(c.destination);
    this.bus = {}; for (const b of ['g', 'w', 'u']) { const g = c.createGain(); g.connect(this.comp); this.bus[b] = g; }
    document.addEventListener('visibilitychange', () => { try { document.hidden ? c.suspend() : c.resume(); } catch (e) { } });
    return c;
  }
  /* browsers start sound only after a tap or key: called when the player deploys */
  unlock() { const c = this.init(); if (c && c.state === 'suspended') c.resume(); }
  get max() { return S && S.touch ? 14 : 28; }
  vol(b) { const o = S.opt; return (b === 'g' ? o.vg : b === 'u' ? o.vu : o.vw) ?? 1; }
  play(kind, vol = 1, x, y, cls) {
    const m = META[kind]; if (!m) return; const c = this.init(); if (!c) return; if (c.state === 'suspended') c.resume();
    const now = performance.now(), key = kind + (kind === 'imp' ? cls : ''); if (m[2] && now - (this.last[key] || 0) < m[2]) { this.stat.limited++; return; }
    let att = 1, pan = 0, lp = 18000, occ = 0; const G = S.G;
    if (x != null && G && G.p) {
      const p = G.p, dx = x - p.x, dy = y - p.y, d = S.hyp(dx, dy); att = Math.pow(S.clamp(1 - d / 1600, 0, 1), 1.4); if (att < .015) { this.stat.culled++; return; }
      pan = S.clamp(dx / 450, -1, 1); lp = S.clamp(16000 - d * 9, 1800, 16000);
      if (d > 60 && d < 1100 && !S.ray(p.x, p.y, x, y, false)) { occ = 1; att *= .6; lp = Math.min(lp, 1400); this.stat.occluded++; }
    }
    const level = .5 * vol * this.vol(m[1]) * att, pri = m[0] + (att > .5 ? .5 : 0);
    this.cull(c.currentTime);
    if (this.voices.length >= this.max) {                      // steal the quietest lowest-priority voice if the newcomer outranks it
      let w = 0; for (let i = 1; i < this.voices.length; i++) { const a = this.voices[i], b = this.voices[w]; if (a.pri < b.pri || (a.pri === b.pri && a.lvl < b.lvl)) w = i; }
      const v = this.voices[w]; if (pri < v.pri || (pri === v.pri && level <= v.lvl)) { this.stat.dropped++; return; }
      try { v.g.gain.cancelScheduledValues(c.currentTime); v.g.gain.setTargetAtTime(0, c.currentTime, .015); } catch (e) { } this.voices.splice(w, 1); this.stat.stolen++;
    }
    this.last[key] = now; const t = c.currentTime;
    const g = c.createGain(); g.gain.value = level; const f = c.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = lp; g.connect(f); let n = f;
    if (pan && c.createStereoPanner) { const sp = c.createStereoPanner(); sp.pan.value = pan; n.connect(sp); n = sp; }
    n.connect(this.bus[m[1]]);
    let dur = .3; try { dur = recipe(this.k, kind, cls, t, g, !!(S.touch)); } catch (e) { (window.__errs = window.__errs || []).push('audio ' + kind + ': ' + e.message); }
    this.voices.push({ end: t + dur + .08, pri, lvl: level, g }); this.stat.played++;
    if (this.log.length > 60) this.log.shift(); this.log.push({ kind, cls, pri, lvl: +level.toFixed(3), occ, lp: Math.round(lp) });
    setTimeout(() => { try { g.disconnect(); f.disconnect(); n.disconnect(); } catch (e) { } }, (dur + .3) * 1000);
  }
  cull(t) { this.voices = this.voices.filter((v) => v.end > t); }
  /* called every frame by the Phaser scene: stun/blind muffle */
  update(dt) {
    if (!this.c || !S.G || !S.G.p) return; const p = S.G.p, tgt = Math.log((p.stun > 0 || p.blind > 0) ? 700 : 20000);
    if (this.fc == null) this.fc = Math.log(20000); this.fc += (tgt - this.fc) * Math.min(1, dt * 6); this.mf.frequency.value = Math.max(300, Math.min(20000, Math.exp(this.fc)));
  }
  /* offline render for tests: returns {peak, rms, samples} */
  static async render(kind, cls, lite) {
    const oc = new OfflineAudioContext(1, 44100 * 3, 44100), rng = mkRng(12345), k = kit(oc, noiseBuf(oc, rng), rng); k.rng = rng; const g = oc.createGain(); g.gain.value = .5; g.connect(oc.destination);
    const dur = recipe(k, kind, cls, 0, g, lite), buf = await oc.startRendering(), d = buf.getChannelData(0); let pk = 0, ss = 0, last = 0; for (let i = 0; i < d.length; i++) { const a = Math.abs(d[i]); if (a > pk) pk = a; ss += d[i] * d[i]; if (a > .001) last = i; }
    return { kind, cls, dur, peak: +pk.toFixed(3), rms: +Math.sqrt(ss / d.length).toFixed(4), tail: +(last / 44100).toFixed(2) };
  }
}
export const META_TABLE = META;
window.RLM_AUDIO = new AudioSystem(); window.RLM_AUDIO.render = AudioSystem.render;
