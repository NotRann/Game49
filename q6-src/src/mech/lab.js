// Audio Lab: real Web Audio synthesis. Used for analysis (Ch06, Ch10) and frequency tuning (Ch10, Ch13). No recorded voices exist in this build:
// speech is rendered as syllable-timed formant bursts whose length follows the text, so timing, channels and noise are genuinely audible,
// while the words themselves are shown as subtitles once a fragment is isolated.
import { h, esc, shell } from './ui.js';
const CH = { voice: 'DIALOGUE', bg: 'BACKGROUND VOICE', tel: 'TELEPHONE SIGNAL', mech: 'MECHANICAL NOISE', rf: 'RADIO INTERFERENCE' };
let AC = null; const ctx = () => (AC = AC && AC.state !== 'closed' ? AC : new (window.AudioContext || window.webkitAudioContext)());
function noiseBuf(a, sec) { const b = a.createBuffer(1, Math.max(1, Math.floor(a.sampleRate * sec)), a.sampleRate), d = b.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; return b; }
function sched(a, out, seg, at, len, speed, bitcrush) {   // schedule one segment into node `out`; returns stoppable nodes
  const nodes = [], t0 = at, dur = len / speed;
  if (seg.ch === 'voice' || seg.ch === 'bg') {
    const syl = Math.max(2, Math.round((seg.text || 'xxxxxxxx').length / 2.6)), base = (seg.pitch || (seg.ch === 'voice' ? 150 : 105));
    for (let i = 0; i < syl; i++) {
      const s = t0 + dur * i / syl, e = s + dur / syl * .72, o = a.createOscillator(), f = a.createBiquadFilter(), g = a.createGain();
      o.type = 'sawtooth'; o.frequency.setValueAtTime(base * (1 + .12 * Math.sin(i * 1.7 + (seg.text || '').length)), s); f.type = 'bandpass'; f.frequency.value = 500 + 380 * ((i * 7) % 5) / 4 + (seg.ch === 'bg' ? -120 : 0); f.Q.value = 3.5;
      g.gain.setValueAtTime(0, s); g.gain.linearRampToValueAtTime(seg.ch === 'voice' ? .22 : .1, s + .03); g.gain.linearRampToValueAtTime(0, e); o.connect(f); f.connect(g);
      if (seg.distort || bitcrush) { const w = a.createWaveShaper(), c = new Float32Array(256); for (let k = 0; k < 256; k++) { const x = k / 128 - 1; c[k] = Math.round(x * 4) / 4; } w.curve = c; g.connect(w); w.connect(out); } else g.connect(out);
      o.start(s); o.stop(e + .05); nodes.push(o);
    }
  } else if (seg.ch === 'tel') {
    const rings = Math.max(1, Math.floor(dur / 1.2)); for (let i = 0; i < rings; i++) for (const fr of [440, 480]) { const s = t0 + i * 1.2, o = a.createOscillator(), g = a.createGain(); o.frequency.value = fr; g.gain.setValueAtTime(0, s); g.gain.linearRampToValueAtTime(.12, s + .02); g.gain.setValueAtTime(.12, s + .7); g.gain.linearRampToValueAtTime(0, s + .75); o.connect(g); g.connect(out); o.start(s); o.stop(s + .8); nodes.push(o); }
  } else if (seg.ch === 'mech') {
    const o = a.createOscillator(), g = a.createGain(), lfo = a.createOscillator(), lg = a.createGain(); o.type = 'square'; o.frequency.value = 52; lfo.frequency.value = 5; lg.gain.value = .05; g.gain.value = .06; lfo.connect(lg); lg.connect(g.gain); o.connect(g); g.connect(out); o.start(t0); lfo.start(t0); o.stop(t0 + dur); lfo.stop(t0 + dur); nodes.push(o, lfo);
  } else { const n = a.createBufferSource(); n.buffer = noiseBuf(a, Math.min(dur, 6)); n.loop = true; const f = a.createBiquadFilter(); f.type = 'highpass'; f.frequency.value = 2400; const g = a.createGain(); g.gain.value = .05; n.connect(f); f.connect(g); g.connect(out); n.start(t0); n.stop(t0 + dur); nodes.push(n); }
  return nodes;
}
export function openLab(sc, def, done) {
  const S = shell(def.title || 'AUDIO ANALYSIS', def.sub || 'PLAYBACK · CHANNELS · COMPARE · MARK', true), B = S.body;
  const st = { track: def.tracks[0], pos: 0, play: false, speed: 1, on: { voice: true, bg: true, tel: true, mech: true, rf: true }, marks: [], ident: new Set(), heard: {}, saved: new Set(), compared: new Set(), nodes: [], base: 0, a: null, gains: {}, other: def.tracks[1] || null };
  const left = h('div', 'q6col', '<h3>RECORDINGS</h3>', B), right = h('div', 'q6col', '', B);
  const list = h('div', '', '', left), info = h('div', '', '', left); info.style.cssText = 'margin-top:10px;font-size:12px;color:#aab6c4';
  def.tracks.forEach(t => { const b = h('button', '', esc(t.label), list); b.style.cssText = 'display:block;width:100%;margin:4px 0;text-align:left'; b.dataset.track = t.id; b.onclick = () => { stop(); st.track = t; st.pos = 0; draw(); [...list.children].forEach(x => x.classList.toggle('on', x === b)); }; if (t === st.track) b.classList.add('on'); });
  const tr = h('div', 'q6row', '', right), lanes = h('div', '', '', right), sub = h('div', 'q6log', '', right); sub.style.minHeight = '70px'; const cmp = h('div', '', '', right); cmp.style.cssText = 'margin-top:8px;font-size:12px;color:#aab6c4';
  const bt = (t, f, cls) => { const b = h('button', cls || '', t, tr); b.onclick = f; return b; };
  const bPlay = bt('▶ PLAY', () => (st.play ? pause() : play())); bt('◀◀ −5s', () => seek(st.pos - 5)); bt('+5s ▶▶', () => seek(st.pos + 5)); bt('◉ MARK', () => { st.marks.push({ track: st.track.id, t: +st.pos.toFixed(1) }); sc.hud.toast(`Marked ${st.pos.toFixed(1)}s`, 1200); draw(); });
  const sp = h('select', '', '<option value=".5">0.5×</option><option value=".75">0.75×</option><option value="1" selected>1×</option><option value="1.5">1.5×</option>', tr); sp.onchange = () => { st.speed = +sp.value; if (st.play) { const p = st.pos; stop(); st.pos = p; play(); } };
  const bSave = bt('SAVE CLIP', () => { const seg = visibleIdent(); if (!seg) { sc.hud.toast('Nothing isolated to save', 1400); return; } st.saved.add(seg.id); sc.hud.toast('Saved to evidence archive', 1500); }), bCmp = def.tracks.length > 1 ? bt('COMPARE', () => compare()) : null;
  const scrub = h('input', '', '', right); scrub.type = 'range'; scrub.min = 0; scrub.step = .1; scrub.style.cssText = 'width:100%;margin-top:8px'; scrub.oninput = () => seek(+scrub.value);
  const chRow = h('div', 'q6row', '', right); const chBtn = {}; for (const k of Object.keys(CH)) { const b = h('button', 'on', CH[k], chRow); b.dataset.ch = k; b.style.fontSize = '11px'; b.onclick = () => { st.on[k] = !st.on[k]; b.classList.toggle('on', st.on[k]); applyGains(); }; chBtn[k] = b; }
  const solo = h('button', '', 'ISOLATE…', chRow); solo.style.fontSize = '11px'; solo.onclick = () => { const ks = Object.keys(CH), segs = st.track.segs.filter(s => s.t0 <= st.pos && st.pos <= s.t1), want = segs.length ? segs[0].ch : ks[0]; for (const k of ks) { st.on[k] = k === want; chBtn[k].classList.toggle('on', st.on[k]); } applyGains(); sc.hud.toast(`Isolated: ${CH[want]}`, 1200); };
  const visibleIdent = () => st.track.segs.find(s => s.id && st.ident.has(s.id) && s.t0 <= st.pos + .4 && st.pos <= s.t1 + .4);
  function applyGains() { if (!st.a) return; for (const k of Object.keys(CH)) if (st.gains[k]) st.gains[k].gain.value = st.on[k] ? 1 : 0; }
  function build(from) {
    const a = ctx(); st.a = a; if (a.state === 'suspended') a.resume(); const master = a.createGain(); master.gain.value = .7; master.connect(a.destination); st.master = master; st.gains = {}; for (const k of Object.keys(CH)) { const g = a.createGain(); g.gain.value = st.on[k] ? 1 : 0; g.connect(master); st.gains[k] = g; }
    const now = a.currentTime + .05; st.base = now - from / st.speed; st.nodes = [];
    for (const seg of st.track.segs) { if (seg.t1 <= from) continue; const s0 = Math.max(seg.t0, from); st.nodes.push(...sched(a, st.gains[seg.ch], { ...seg }, now + (s0 - from) / st.speed, seg.t1 - s0, st.speed, st.track.degraded)); }
    // background room tone so silence is audible as silence
    const n = a.createBufferSource(); n.buffer = noiseBuf(a, 2); n.loop = true; const g = a.createGain(); g.gain.value = .012; n.connect(g); g.connect(master); n.start(now); st.nodes.push(n);
  }
  function stop() { st.play = false; st.nodes.forEach(n => { try { n.stop(); } catch (e) { /* done */ } }); st.nodes = []; bPlay.textContent = '▶ PLAY'; clearInterval(st.timer); }
  function play() { if (st.pos >= st.track.dur - .2) st.pos = 0; stop(); st.play = true; bPlay.textContent = '⏸ PAUSE'; build(st.pos); st.last = performance.now(); st.timer = setInterval(tick, 100); }
  function pause() { stop(); }
  function seek(t) { const was = st.play; stop(); st.pos = Math.max(0, Math.min(st.track.dur, t)); scrub.value = st.pos; if (was) play(); draw(); }
  function tick() {
    const now = performance.now(), dt = (now - st.last) / 1000 * st.speed; st.last = now; st.pos += dt; if (st.pos >= st.track.dur) { st.pos = st.track.dur; stop(); }
    const onCount = Object.values(st.on).filter(Boolean).length;
    for (const s of st.track.segs) if (s.id && s.hide && !st.ident.has(s.id) && s.t0 <= st.pos && st.pos <= s.t1 && st.on[s.ch] && onCount <= 2) { st.heard[s.id] = (st.heard[s.id] || 0) + dt; if (st.heard[s.id] >= Math.min(1.2, (s.t1 - s.t0) * .6)) { st.ident.add(s.id); sc.hud.toast('FRAGMENT ISOLATED', 1800); } }
    scrub.value = st.pos; draw();
  }
  function compare() {
    const a = st.track, b = st.other === st.track ? def.tracks[0] : st.other || def.tracks[1]; if (!b) return; const ids = (t) => new Set(t.segs.filter(s => s.id).map(s => s.id)); const A = ids(a), Bs = ids(b), onlyA = [...A].filter(x => !Bs.has(x)), onlyB = [...Bs].filter(x => !A.has(x));
    st.compared.add(a.id + '|' + b.id); st.compared.add(b.id + '|' + a.id); const lenD = Math.abs(a.dur - b.dur).toFixed(1);
    cmp.innerHTML = `<b style="color:#ffb43a;font:700 11px monospace;letter-spacing:.14em">${esc(a.label)} vs ${esc(b.label)}</b><br>Length difference: ${lenD}s · only in first: ${onlyA.length} · only in second: ${onlyB.length}<br>${[...onlyA.map(i => 'A· ' + i), ...onlyB.map(i => 'B· ' + i)].map(esc).join(' · ') || 'No structural differences found.'}`;
    for (const t of [a, b]) for (const s of t.segs) if (s.id && ((t === a && onlyA.includes(s.id)) || (t === b && onlyB.includes(s.id)))) s.diff = true; draw();
  }
  function draw() {
    const T = st.track; info.innerHTML = `<b style="color:#efe6c0">${esc(T.label)}</b><br>${esc(T.note || '')}<br>Length ${T.dur}s · marks ${st.marks.filter(m => m.track === T.id).length} · isolated ${st.ident.size}`; scrub.max = T.dur;
    lanes.innerHTML = ''; for (const k of Object.keys(CH)) { const row = h('div', 'q6lane', `<span>${CH[k]}</span>`, lanes), bar = h('div', '', '', row); bar.style.cssText = 'position:relative;flex:1;height:14px;background:#0c0f14;border:1px solid #2b2744'; for (const s of T.segs.filter(s => s.ch === k)) { const d = h('i', '', '', bar); d.style.cssText = `position:absolute;left:${s.t0 / T.dur * 100}%;width:${(s.t1 - s.t0) / T.dur * 100}%;top:0;bottom:0;background:${s.diff ? '#ffb43a' : s.id && st.ident.has(s.id) ? '#5fe08a' : '#37e6ff55'}`; } if (k === 'voice') for (const m of st.marks.filter(m => m.track === T.id)) { const d = h('i', '', '', bar); d.style.cssText = `position:absolute;left:${m.t / T.dur * 100}%;width:2px;top:-3px;bottom:-3px;background:#ff2e9a`; } const cur = h('i', '', '', bar); cur.style.cssText = `position:absolute;left:${st.pos / T.dur * 100}%;width:1px;top:-2px;bottom:-2px;background:#fff`; }
    const lines = T.segs.filter(s => s.text && s.t0 <= st.pos && st.pos <= s.t1 && st.on[s.ch]).map(s => (!s.hide || st.ident.has(s.id)) ? `<p><b>${CH[s.ch]}</b> ${esc(s.text)}</p>` : `<p><b>${CH[s.ch]}</b> <i style="color:#8a8571">[inaudible — isolate this channel]</i></p>`); sub.innerHTML = lines.join('') || '<p style="color:#6b6652">…</p>';
  }
  const result = () => ({ identified: [...st.ident], marks: st.marks, saved: [...st.saved], compared: [...st.compared], heard: st.heard });
  const end = () => { stop(); try { if (st.a && st.a.state !== 'closed') st.a.suspend(); } catch (e) { /* ignore */ } clearInterval(st.timer); S.ov.remove(); done(result()); };
  S.close.onclick = end; draw();
  window.__q6.auto = () => { for (const t of def.tracks) for (const s of t.segs) if (s.id) st.ident.add(s.id); for (let i = 1; i < def.tracks.length; i++) { st.track = def.tracks[0]; st.other = def.tracks[i]; compare(); } st.marks.push({ track: def.tracks[0].id, t: 1 }); def.tracks.forEach(t => st.saved.add(t.id)); end(); };
  return { close: () => { stop(); S.ov.remove(); }, ov: S.ov };
}
// ---- Frequency tuner (87.0-108.0 MHz): coarse + fine dial, filter, gain, isolate voice. A source is isolated after holding a strong lock.
export function openTuner(sc, def, done) {
  const S = shell(def.title || 'FREQUENCY TUNER', def.sub || '87.0 – 108.0 MHz', true), B = S.body, left = h('div', 'q6col', '<h3>RECEIVER</h3>', B), right = h('div', 'q6col', '<h3>SIGNAL LOG</h3>', B);
  const st = { f: 98, fine: 0, filter: 'MID', gain: .5, iso: false, lock: {}, ident: new Set(), a: null };
  const disp = h('div', '', '', left); disp.style.cssText = 'font:800 40px monospace;color:#37e6ff;letter-spacing:.06em;margin:4px 0'; const meter = h('div', 'q6meter', '<i></i>', left), hold = h('div', 'q6meter', '<i style="background:#5fe08a"></i>', left); const stat = h('div', '', '', left); stat.style.cssText = 'font:700 11px monospace;letter-spacing:.14em;color:#8fa3b8;margin:4px 0 8px';
  const mk = (label, min, max, step, val, f) => { const w = h('div', '', `<small style="font:700 10px monospace;letter-spacing:.14em;color:#8fa3b8">${label}</small>`, left), r = h('input', '', '', w); r.type = 'range'; r.min = min; r.max = max; r.step = step; r.value = val; r.style.cssText = 'width:100%;display:block'; r.oninput = () => { f(+r.value); upd(); }; return r; };
  const rC = mk('TUNE', 87, 108, .1, st.f, v => st.f = v), rF = mk('FINE', -.5, .5, .01, 0, v => st.fine = v), rG = mk('GAIN', 0, 1, .01, st.gain, v => st.gain = v);
  const fr = h('div', 'q6row', '', left); for (const f of ['LOW', 'MID', 'HIGH']) { const b = h('button', f === 'MID' ? 'on' : '', f, fr); b.onclick = () => { st.filter = f; [...fr.children].forEach(x => x.classList.toggle('on', x === b)); upd(); }; }
  const iso = h('button', '', 'ISOLATE VOICE', fr); iso.onclick = () => { st.iso = !st.iso; iso.classList.toggle('on', st.iso); upd(); };
  const log = h('div', 'q6log', '', right); log.style.maxHeight = '50vh'; log.innerHTML = '<p style="color:#6b6652">Sweep the dial. A source answers when frequency, filter and gain agree.</p>';
  const q = (src) => { const f = st.f + st.fine, d = (f - src.mhz) / (src.width || .35), qf = Math.exp(-d * d), qfilt = st.filter === src.filter ? 1 : .55, qg = 1 - Math.min(1, Math.abs(st.gain - (src.gain ?? .5)) * 1.1); return qf * qfilt * qg * (st.iso ? 1 : .8); };
  let best = null, bq = 0, nz, vo, nzg, vog; function audio() { const a = ctx(); st.a = a; if (a.state === 'suspended') a.resume(); nz = a.createBufferSource(); nz.buffer = noiseBuf(a, 2); nz.loop = true; nzg = a.createGain(); nzg.gain.value = .05; nz.connect(nzg); nzg.connect(a.destination); nz.start(); vo = a.createOscillator(); vo.type = 'sawtooth'; vo.frequency.value = 140; const f = a.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = 700; f.Q.value = 4; vog = a.createGain(); vog.gain.value = 0; const lfo = a.createOscillator(), lg = a.createGain(); lfo.frequency.value = 4.5; lg.gain.value = .08; lfo.connect(lg); lg.connect(vog.gain); vo.connect(f); f.connect(vog); vog.connect(a.destination); vo.start(); lfo.start(); st.extra = [lfo]; }
  function upd() { const f = st.f + st.fine; disp.textContent = f.toFixed(2) + ' MHz'; best = null; bq = 0; for (const s of def.sources) { const v = q(s); if (v > bq) { bq = v; best = s; } } meter.firstChild.style.width = Math.round(bq * 100) + '%'; stat.textContent = bq > .75 ? 'LOCK — HOLD STEADY' : bq > .4 ? 'SIGNAL PRESENT' : 'NOISE'; if (nzg) { nzg.gain.value = .05 * (1 - bq * .9); vog.gain.value = .03 + .12 * bq; vo.frequency.value = 110 + (best ? (best.mhz * 3 % 90) : 0); } }
  const tickT = setInterval(() => {
    if (best && bq > .75 && !st.ident.has(best.id)) { st.lock[best.id] = (st.lock[best.id] || 0) + .1; hold.firstChild.style.width = Math.min(100, st.lock[best.id] / 1.5 * 100) + '%'; if (st.lock[best.id] >= 1.5) { st.ident.add(best.id); log.innerHTML += `<p><b>${esc(best.mhz.toFixed(1))} MHz · ${esc(best.label)}</b><br>${(best.frags || []).map(esc).join('<br>')}</p>`; sc.hud.toast('SOURCE IDENTIFIED', 1800); hold.firstChild.style.width = '0'; } } else if (!best || bq <= .75) hold.firstChild.style.width = '0';
  }, 100);
  audio(); upd();
  const end = () => { clearInterval(tickT); try { nz.stop(); vo.stop(); st.extra.forEach(x => x.stop()); } catch (e) { /* ignore */ } S.ov.remove(); done({ identified: [...st.ident] }); };
  S.close.onclick = end; window.__q6.auto = () => { def.sources.forEach(s => st.ident.add(s.id)); end(); };
  return { close: () => { clearInterval(tickT); try { nz.stop(); vo.stop(); } catch (e) { /* ignore */ } S.ov.remove(); }, ov: S.ov };
}
