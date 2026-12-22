// Panel registry + the investigation / archive panels. Every panel: opens a DOM overlay, returns a Promise of a plain result object,
// and registers window.__q6.auto (used only by the automated test bot).
import { h, esc, shell } from './ui.js';
import { openLab, openTuner } from './lab.js';
const open = new Set();
const reg = (p) => { open.add(p); return p; };
const fin = (S, done, val) => { S.ov.remove(); done(val); };
const evidenceList = (sc, parent, title = 'EVIDENCE ON FILE') => {
  const col = h('div', 'q6col', `<h3>${title}</h3>`, parent); if (!sc.run.docs.length) col.innerHTML += '<p style="color:#6b6652">Nothing collected yet.</p>';
  for (const d of sc.run.docs) { const e = h('div', 'q6ev', `<b>${esc(d.title)}</b><p>${esc(String(d.body).replace(/<[^>]+>/g, ' '))}</p>`, col); e.onclick = () => e.classList.toggle('open'); } return col;
};
// RECONSTRUCT: facts vs interpretations vs unknowns; every option shows how much of it the player's evidence supports. Wrong conclusions are allowed.
function reconstruct(sc, def, done) {
  const S = shell(def.title, def.sub || 'FACT · INTERPRETATION · UNKNOWN'); const B = S.body; const left = evidenceList(sc, B);
  const right = h('div', 'q6col', `<h3>${def.mode === 'aftermath' ? 'RECONSTRUCTION' : 'CASE RECONSTRUCTION'}</h3>${def.intro ? `<p style="color:#aab6c4;margin:0 0 6px">${esc(def.intro)}</p>` : ''}`, B);
  const have = (id) => sc.run.docs.some(d => d.id === id), sup = (o) => { const n = (o.needs || []); return n.length ? n.filter(have).length / n.length : (o.kind === 'unknown' ? 0 : 1); }; const ans = {};
  const conf = h('div', '', '', right); conf.style.cssText = 'font:700 11px monospace;letter-spacing:.14em;color:#8fa3b8;margin:6px 0';
  const upd = () => { const a = Object.values(ans).filter(Boolean); const good = a.filter(id => id.ok).length; conf.innerHTML = `CONFIDENCE ${a.length ? Math.round(good / a.length * 100) : 0}% · answered ${a.length}/${def.slots.length} · unresolved ${def.slots.length - a.length}`; };
  for (const s of def.slots) {
    const box = h('div', 'q6slot', `<q>${esc(s.q)}</q>`, right); const opts = [...s.opts, { id: '_none', t: 'LEAVE UNRESOLVED', kind: 'unknown', none: true }];
    for (const o of opts) { const p = sup(o), full = p >= 1 && !o.none; const l = h('label', 'q6opt', `<input type="radio" name="${s.id}" style="margin-right:8px">${esc(o.t)}<small>${o.none ? '<span class="uns">UNKNOWN</span>' : `<span class="${o.kind === 'fact' ? 'fact' : 'inf'}">${o.kind === 'fact' ? 'OBSERVED FACT' : 'INTERPRETATION'}</span> · <span class="${full ? 'sup' : 'uns'}">${full ? 'SUPPORTED BY YOUR EVIDENCE' : 'UNSUPPORTED — evidence missing'}</span>`}</small>`, box); l.dataset.opt = o.id;
      l.querySelector('input').onchange = () => { ans[s.id] = o.none ? null : { id: o.id, ok: full, kind: o.kind, o }; box.querySelectorAll('.q6opt').forEach(x => x.classList.toggle('sel', x === l)); upd(); }; }
  }
  upd(); const row = h('div', 'q6row', '', right); const go = h('button', 'go', 'SUBMIT RECONSTRUCTION', row); go.dataset.submit = '1'; const un = h('button', '', 'LEAVE ALL UNRESOLVED', row);
  const out = (unres) => { const a = unres ? {} : ans, r = { answers: Object.fromEntries(Object.entries(a).map(([k, v]) => [k, v ? v.id : null])), supported: Object.values(a).filter(v => v && v.ok).length, answered: Object.values(a).filter(Boolean).length, total: def.slots.length, unresolved: unres }; r.confidence = r.answered ? r.supported / r.answered : 0; fin(S, done, r); };
  go.onclick = () => out(false); un.onclick = () => out(true); S.close.onclick = () => out(true);
  window.__q6.auto = () => { for (const s of def.slots) { const best = [...s.opts].sort((a, b) => sup(b) - sup(a))[0]; ans[s.id] = { id: best.id, ok: sup(best) >= 1 }; } out(false); };
  return { ov: S.ov, close: () => S.ov.remove() };
}
// INTERVIEW: topics, presenting evidence, trust. A contradiction is only recognised when the right document is presented.
function interview(sc, def, done) {
  const S = shell(def.who, 'INTERVIEW · TRUST · EVIDENCE'); const B = S.body; const left = h('div', 'q6col', '<h3>WITNESS</h3>', B), right = h('div', 'q6col', '<h3>STATEMENT</h3>', B);
  const st = { trust: def.trust ?? 2, asked: [], presented: [], contradictions: 0 };
  const meter = h('div', 'q6meter', '<i></i>', left); const tl = h('div', '', '', left); const pres = h('div', '', '', left); const log = h('div', 'q6log', '', right);
  const say = (lines) => { for (const l of lines) log.innerHTML += `<p><b>${esc(l.who || def.who)}</b><br>${esc(l.text)}</p>`; log.scrollTop = 1e6; };
  const upd = () => { meter.firstChild.style.width = Math.max(0, Math.min(100, st.trust / 5 * 100)) + '%'; };
  const topics = () => { tl.innerHTML = '<h3 style="margin:8px 0 4px;font:800 11px monospace;letter-spacing:.2em;color:#ffb43a">ASK ABOUT</h3>'; for (const t of def.topics) { if (t.needs && !sc.haveDoc(t.needs)) continue; const b = h('button', '', esc(t.q), tl); b.dataset.topic = t.id; b.style.cssText = 'display:block;width:100%;margin:4px 0;text-align:left'; b.disabled = st.asked.includes(t.id); b.onclick = () => { st.asked.push(t.id); say([{ who: 'INSPECTOR', text: t.q }, ...t.lines]); st.trust += t.trust || 0; if (t.flag) sc.flag(t.flag); upd(); topics(); }; } };
  const presents = () => { pres.innerHTML = '<h3 style="margin:8px 0 4px;font:800 11px monospace;letter-spacing:.2em;color:#ffb43a">PRESENT EVIDENCE</h3>'; if (!sc.run.docs.length) pres.innerHTML += '<small style="color:#6b6652">Nothing to present.</small>'; for (const d of sc.run.docs) { const b = h('button', '', esc(d.title), pres); b.dataset.present = d.id; b.style.cssText = 'display:block;width:100%;margin:3px 0;text-align:left;font-size:12px'; b.disabled = st.presented.includes(d.id); b.onclick = () => { st.presented.push(d.id); const r = def.present?.[d.id]; say([{ who: 'INSPECTOR', text: `(shows) ${d.title}` }, ...(r ? r.lines : [{ text: '…' }])]); if (r) { st.trust += r.trust || 0; if (r.contradiction) st.contradictions++; if (r.flag) sc.flag(r.flag); } upd(); presents(); }; } };
  for (const l of def.open || []) log.innerHTML += `<p><b>${esc(l.who || def.who)}</b><br>${esc(l.text)}</p>`;
  upd(); topics(); presents(); const end = h('button', 'go', 'END INTERVIEW', left); end.dataset.submit = '1'; end.style.marginTop = '10px';
  const out = () => fin(S, done, { ...st, trustLevel: st.trust >= 4 ? 'high' : st.trust >= 2 ? 'mid' : 'low' }); end.onclick = out; S.close.onclick = out;
  window.__q6.auto = () => { for (const t of def.topics) if (!t.needs || sc.haveDoc(t.needs)) { st.asked.push(t.id); st.trust += t.trust || 0; if (t.flag) sc.flag(t.flag); } for (const d of sc.run.docs) { const r = def.present?.[d.id]; if (r) { st.presented.push(d.id); st.trust += r.trust || 0; if (r.contradiction) st.contradictions++; if (r.flag) sc.flag(r.flag); } } out(); };
  return { ov: S.ov, close: () => S.ov.remove() };
}
// CCTV: cameras with keyframed people-markers, transport, frame step, timestamp compare, mark suspicious, save clip.
function cctv(sc, def, done) {
  const S = shell(def.title || 'SECURITY MONITORS', 'PLAY · STEP · COMPARE · MARK · SAVE CLIP'); const B = S.body; const left = h('div', 'q6col', '<h3>CAMERAS</h3>', B), right = h('div', 'q6col', '', B);
  const st = { cam: def.cams[0], t: 0, play: false, marks: new Set(), clips: new Set(), cmp: null, seen: new Set() };
  const cv = h('canvas', '', '', right); cv.width = 240; cv.height = 135; const ctx = cv.getContext('2d'); const cv2 = h('canvas', '', '', right); cv2.width = 240; cv2.height = 135; cv2.style.display = 'none'; const g2 = cv2.getContext('2d'); const stat = h('div', '', '', right); stat.style.cssText = 'font:700 11px monospace;letter-spacing:.12em;color:#ffb43a;margin:6px 0;min-height:34px'; const tr = h('div', 'q6row', '', right);
  const frameAt = (cam, t) => { let f = cam.frames[0]; for (const x of cam.frames) if (x.t <= t) f = x; return f; };
  const drawCam = (g, cam, t) => { g.fillStyle = '#04100a'; g.fillRect(0, 0, 240, 135); g.strokeStyle = '#1d4a2f'; g.strokeRect(8, 8, 224, 119); if (cam.audioOnly) { g.fillStyle = '#5fe08a'; g.font = '12px monospace'; g.fillText('NO VIDEO — AUDIO ONLY', 50, 70); } else { const f = frameAt(cam, t); g.fillStyle = '#9fe8b8'; for (const [x, y] of f.people) g.fillRect(x * 2.2 + 10, y * 1.1 + 10, 6, 9); g.fillStyle = '#1d4a2f'; for (const [x, y, w, hh] of cam.fixed || []) g.fillRect(x, y, w, hh); } g.fillStyle = '#5fe08a'; g.font = '10px monospace'; g.fillText(`${cam.label}  ${String(Math.floor(t / 60)).padStart(2, '0')}:${String(Math.floor(t % 60)).padStart(2, '0')}`, 12, 20); for (let y = 0; y < 135; y += 3) { g.fillStyle = 'rgba(0,0,0,.25)'; g.fillRect(0, y, 240, 1); } };
  const draw = () => { drawCam(ctx, st.cam, st.t); if (st.cmp) { cv2.style.display = 'block'; drawCam(g2, st.cmp, st.t); } else cv2.style.display = 'none'; const an = def.anomalies.filter(a => a.cam === st.cam.id && st.t >= a.t0 && st.t <= a.t1); an.forEach(a => st.seen.add(a.id)); stat.innerHTML = `${esc(st.cam.label)} · ${st.t.toFixed(0)}s / ${st.cam.dur}s · marks ${st.marks.size} · clips ${st.clips.size}<br>${an.length ? '<span style="color:#ff2e9a">⚠ something is wrong in this frame</span>' : ''}`; };
  def.cams.forEach(c => { const b = h('button', c === st.cam ? 'on' : '', esc(c.label), left); b.dataset.cam = c.id; b.style.cssText = 'display:block;width:100%;margin:4px 0;text-align:left'; b.onclick = () => { st.cam = c; [...left.querySelectorAll('button')].forEach(x => x.classList.toggle('on', x === b)); draw(); }; });
  const cb = h('button', '', 'COMPARE CAMERA', left); cb.style.marginTop = '8px'; cb.onclick = () => { const i = def.cams.indexOf(st.cmp || st.cam); st.cmp = st.cmp ? null : def.cams[(def.cams.indexOf(st.cam) + 1) % def.cams.length]; draw(); };
  const bt = (t, f, c) => { const b = h('button', c || '', t, tr); b.onclick = f; return b; }; let timer = null; const stop = () => { st.play = false; clearInterval(timer); pb.textContent = '▶'; }; const pb = bt('▶', () => { if (st.play) { stop(); return; } st.play = true; pb.textContent = '⏸'; timer = setInterval(() => { st.t = Math.min(st.cam.dur, st.t + .5); if (st.t >= st.cam.dur) stop(); draw(); }, 100); });
  bt('◀◀', () => { st.t = Math.max(0, st.t - 5); draw(); }); bt('◀ FRAME', () => { st.t = Math.max(0, st.t - 1); draw(); }); bt('FRAME ▶', () => { st.t = Math.min(st.cam.dur, st.t + 1); draw(); }); bt('▶▶', () => { st.t = Math.min(st.cam.dur, st.t + 5); draw(); });
  bt('◉ MARK SUSPICIOUS', () => { const hit = def.anomalies.filter(a => a.cam === st.cam.id && st.t >= a.t0 - 1 && st.t <= a.t1 + 1); if (hit.length) hit.forEach(a => st.marks.add(a.id)); else st.marks.add('x:' + st.cam.id + ':' + Math.round(st.t)); sc.hud.toast(hit.length ? 'Marked: ' + hit[0].text : 'Marked (nothing wrong here)', 2000); draw(); }, 'go');
  bt('SAVE CLIP', () => { st.clips.add(st.cam.id + ':' + Math.round(st.t)); sc.hud.toast('Clip saved as evidence', 1400); draw(); });
  const out = () => { stop(); const found = def.anomalies.filter(a => st.marks.has(a.id)).map(a => a.id); fin(S, done, { marked: found, falseMarks: [...st.marks].filter(m => m.startsWith('x:')).length, clips: [...st.clips], seen: [...st.seen] }); }; S.close.onclick = out; draw();
  window.__q6.auto = () => { def.anomalies.forEach(a => st.marks.add(a.id)); st.clips.add('auto'); out(); };
  return { ov: S.ov, close: () => { stop(); S.ov.remove(); } };
}
// RECORDS: compare two linked records, inspect their histories, then choose exactly one correction with its consequence previewed.
function records(sc, def, done) {
  const S = shell(def.title, 'INSPECT · COMPARE · DECIDE'); const B = S.body; const st = { seen: new Set() };
  const mkRec = (r) => { const c = h('div', 'q6col', `<h3>${esc(r.tag)}</h3><b style="font:800 17px monospace;color:#efe6c0">${esc(r.name)}</b>`, B); for (const [k, v] of r.fields) c.innerHTML += `<div style="margin-top:4px"><small style="font:700 10px monospace;letter-spacing:.14em;color:#8fa3b8">${esc(k)}</small><br>${esc(v)}</div>`; const hist = h('div', '', '', c); hist.style.cssText = 'margin-top:8px;font-size:12px;color:#aab6c4'; const b = h('button', '', 'INSPECT HISTORY', c); b.dataset.inspect = r.id; b.style.marginTop = '8px'; b.onclick = () => { st.seen.add(r.id); hist.innerHTML = r.history.map(x => '· ' + esc(x)).join('<br>'); b.disabled = true; upd(); }; return c; };
  mkRec(def.A); mkRec(def.B); if (def.note) h('div', 'q6col', `<h3>LINK</h3>${esc(def.note)}`, B);
  const dec = h('div', 'q6col', '<h3>CORRECTION (ONE ALLOWED)</h3>', B); dec.style.gridColumn = '1/-1'; let pick = null; const btns = [], res = h('div', '', '', dec); res.style.cssText = 'margin-top:8px;color:#ffb43a;font-size:13px';
  const go = h('button', 'go', 'CONFIRM', dec); go.dataset.submit = '1'; go.disabled = true; go.style.marginTop = '8px';
  for (const c of def.choices) { const b = h('button', '', `${esc(c.t)}<small style="display:block;font:500 11px system-ui;color:#aab6c4;margin-top:3px">${esc(c.pre)}</small>`, dec); b.dataset.choice = c.id; b.style.cssText = 'display:block;width:100%;margin:5px 0;text-align:left'; b.disabled = true; b.onclick = () => { pick = c; btns.forEach(x => x.classList.toggle('on', x === b)); res.textContent = 'On confirm: ' + c.post; go.disabled = false; }; btns.push(b); }
  function upd() { const ok = st.seen.size >= 2; btns.forEach(b => b.disabled = !ok); }
  const out = () => { if (pick) fin(S, done, { choice: pick.id }); }; go.onclick = out; S.close.remove(); upd();
  window.__q6.auto = () => { pick = def.choices.find(c => c.id === (def.auto || def.choices[0].id)); out(); };
  return { ov: S.ov, close: () => S.ov.remove() };
}
// PATCH: route lines to destinations (power breakers, telephone routing). The mission judges the mapping.
function patch(sc, def, done) {
  const S = shell(def.title, def.sub || 'ROUTING'); const B = S.body; const left = h('div', 'q6col', `<h3>${esc(def.left || 'LINES')}</h3>`, B), right = h('div', 'q6col', '<h3>NOTES</h3>', B); right.innerHTML += (def.notes || []).map(n => `<p style="font-size:12px;color:#aab6c4">${esc(n)}</p>`).join('');
  const map = {}; for (const l of def.lines) { const row = h('div', 'q6row', `<span style="min-width:150px;font:700 12px monospace">${esc(l.label)}</span>`, left); const sel = h('select', '', `<option value="">— unconnected —</option>${def.dests.map(d => `<option value="${d.id}">${esc(d.label)}</option>`).join('')}`, row); sel.dataset.line = l.id; sel.onchange = () => { map[l.id] = sel.value || null; }; }
  const row = h('div', 'q6row', '', left); const go = h('button', 'go', def.commit || 'COMMIT', row); go.dataset.submit = '1'; const pp = def.postpone ? h('button', '', def.postpone, row) : null;
  go.onclick = () => fin(S, done, { map: { ...map }, postponed: false }); if (pp) pp.onclick = () => fin(S, done, { map: {}, postponed: true }); S.close.remove();
  window.__q6.auto = () => fin(S, done, { map: { ...(def.autoMap || {}) }, postponed: false });
  return { ov: S.ov, close: () => S.ov.remove() };
}
function notebook(sc, def, done) {
  const S = shell('NOTEBOOK', 'EVIDENCE COLLECTED THIS MISSION'); evidenceList(sc, S.body, 'ITEMS'); S.close.onclick = () => fin(S, done, {}); window.__q6.auto = () => fin(S, done, {}); return { ov: S.ov, close: () => S.ov.remove() };
}
const KINDS = { reconstruct, interview, cctv, records, patch, notebook, lab: (sc, d, done) => openLab(sc, d, done), tuner: (sc, d, done) => openTuner(sc, d, done) };
export const Panels = {
  open(kind, sc, def) { return new Promise((res) => { window.__q6 = window.__q6 || {}; const p = reg(KINDS[kind](sc, def, (v) => { open.delete(p); window.__q6.auto = null; res(v); })); }); },
  closeAll() { for (const p of open) { try { p.close(); } catch (e) { /* ignore */ } } open.clear(); }
};
