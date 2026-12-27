/* gunsmith.js — Gunsmith rules, stat sheets and saved builds. One source for the 3D workshop (arsenal/gunsmith.js), the Operations loadout screen and Realism.
   Weapons, parts and their effects come from OPX_DATA; the equipped configuration lives where it always did (g49ops → ld[fighter].att / .satt).
   New here: ld[fighter].wa = parts remembered per weapon, and localStorage g49gs = named builds. Nothing existing is renamed or removed. */
/* while a page of its own is being fetched nobody should see what lies underneath (the old character screen). A plain dark plate with the name of what is coming; it goes as soon as that page stands, or when opening failed. sel: the page that is waited for */
window.PCMCover = function (name, sel) {
  const e = document.createElement('div'); e.className = 'pcm-cover'; e.setAttribute('role', 'status'); e.style.cssText = 'position:fixed;inset:0;z-index:2147469500;background:radial-gradient(90% 80% at 50% 42%,#1c2228 0%,#0d1013 60%,#08090b 100%);color:#eef1f4;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;font-family:"Oswald","Kanit",system-ui,sans-serif;transition:opacity .18s'; e.innerHTML = '<b style="font-size:24px;font-weight:600;letter-spacing:.14em"></b><span style="width:180px;height:2px;background:#ffffff1f;overflow:hidden"><i style="display:block;width:40%;height:100%;background:#f2a93b"></i></span><small style="font-family:Kanit,system-ui,sans-serif;font-size:13px;color:#9da7b0">กำลังเปิด</small>'; e.querySelector('b').textContent = name;
  try { if (!matchMedia('(prefers-reduced-motion:reduce)').matches) e.querySelector('i').animate([{ transform: 'translateX(-100%)' }, { transform: 'translateX(250%)' }], { duration: 1100, iterations: Infinity }); } catch (_) {}
  document.body.appendChild(e); let gone = false; const off = () => { if (gone) return; gone = true; ob.disconnect(); clearTimeout(t); e.style.opacity = 0; e.style.pointerEvents = 'none'; setTimeout(() => e.remove(), 200); }, look = () => { if (sel && document.querySelector(sel)) requestAnimationFrame(() => requestAnimationFrame(off)); }, ob = new MutationObserver(look), t = setTimeout(off, 25000); ob.observe(document.body, { childList: true }); return off;
};
(function () {
'use strict';
const D = window.OPX_DATA, O = window.OPS, X = O && O._gs, G = window.GSM_DATA; if (!D || !X || !G) return;
const KEY = 'g49gs', { ld, prof, mods, wOf, save, isRanged, roster, fmOf } = X, NO = ['me', 'ln'];
const pick = (id) => G.p[(G.w[id] || [0, -1])[1]] || {};
/* '' = fits; otherwise the reason in Thai. A part can be sold for a slot and still not fit this gun. */
function why(id, slot, i) { const w = wOf(id); if (!w || NO.includes(w[2])) return G.why.none; if ((w[2] === 'hg') !== D.PSLOTS.includes(slot)) return G.why.none; if (slot === 'trg') return /^BURST×[3-9]/.test(fmOf(w)) ? '' : 'ใช้ได้กับปืนยิงชุดเท่านั้น'; const n = pick(id)[slot]; if (!n) return ''; if (typeof n === 'string') return G.why[n]; for (const k in n) if (n[k].includes(+i)) return G.why[k]; return ''; }
const slots = (id) => { const w = wOf(id); return !w || NO.includes(w[2]) ? [] : w[2] === 'hg' ? D.PSLOTS.slice() : Object.keys(D.SLOTN).filter((s) => s !== 'trg' || /^BURST×[3-9]/.test(fmOf(w))); };
const slotN = (s) => D.SLOTN[s] || (D.PSLOTN || {})[s] || s, max = (id) => ((wOf(id) || [])[2] === 'hg' ? D.PMAX : D.MAXATT);
const pid = (s, i) => (D.A[s] && D.A[s][i] ? D.A[s][i][0] : null), pix = (s, n) => (D.A[s] || []).findIndex((a) => a[0] === n);
/* attachment set by stable names ↔ by index */
const out = (att) => { const o = {}; for (const s in att || {}) { const n = pid(s, att[s]); if (n) o[s] = n; } return o; };
function into(id, names, most) { const att = {}, skip = []; for (const s in names || {}) { const i = pix(s, names[s]); if (i < 0) skip.push([s, names[s], 'ไม่มีชิ้นส่วนนี้แล้ว']); else { const y = why(id, s, i); if (y) skip.push([s, names[s], y]); else if (Object.keys(att).length >= (most || max(id))) skip.push([s, names[s], 'เกินจำนวนที่ใส่ได้']); else att[s] = i; } } return { att, skip }; }
/* where a weapon sits in this fighter's loadout: p, s, m or '' when that fighter cannot carry it */
const place = (p, id) => { const w = wOf(id); if (!w || !p) return ''; const c = w[2]; if (c === 'me') return isRanged(p) ? 'm' : 'p'; if (c === 'hg') return 's'; if (c === 'ln') return isRanged(p) ? 's' : ''; return isRanged(p) ? 'p' : ''; };
const eq = (p, id) => { const k = place(p, id); return !!k && ld(p)[k] === id; };
function cfg(p, id) { if (!p) return {}; const L = ld(p), k = place(p, id); if (k && L[k] === id && !NO.includes(wOf(id)[2])) return k === 's' ? L.satt : L.att; return (L.wa || {})[id] || {}; }
function put(p, id, att) { const L = ld(p), k = place(p, id), a = Object.assign({}, att); if (k && L[k] === id) { if (k === 's') L.satt = a; else L.att = a; } else { L.wa = L.wa || {}; if (Object.keys(a).length) L.wa[id] = a; else delete L.wa[id]; } save(); }
/* returns '' or the reason it was refused; never stores a part that does not fit */
function set(p, id, slot, i) { const c = Object.assign({}, cfg(p, id)); if (i == null || +i < 0) { delete c[slot]; put(p, id, c); return ''; } const y = why(id, slot, i); if (y) return y; const a = D.A[slot][i]; if (O.wlv(p.name) < a[4]) return 'ปลดที่เลเวลอาวุธ ' + a[4]; if (c[slot] == null && Object.keys(c).length >= max(id)) return `ใส่ได้สูงสุด ${max(id)} ชิ้น ถอดบางชิ้นก่อน`; c[slot] = +i; put(p, id, c); return ''; }
/* weapon change keeps each gun's own parts instead of wiping them */
function swap(p, id, k) { const L = ld(p), f = k === 's' ? 'satt' : 'att', old = L[k], o = wOf(old); if (old === id) return; L.wa = L.wa || {}; if (o && !NO.includes(o[2])) { if (Object.keys(L[f] || {}).length) L.wa[old] = L[f]; else delete L.wa[old]; } L[f] = (L.wa[id] && Object.assign({}, L.wa[id])) || {}; delete L.wa[id]; L[k] = id; }
function equip(p, id) { if ((D.FI || {})[id]) return 'อาวุธสมมติใช้ได้ใน ARENA FPS และศูนย์ทดสอบเท่านั้น'; const w = wOf(id), k = place(p, id); if (!k) return w && w[2] !== 'me' ? 'ตัวละครนี้เป็นสายประชิด ใช้ปืนหลักไม่ได้' : 'ตัวละครนี้ใช้อาวุธนี้ไม่ได้'; const lv = O.wlv(p.name); if (w[9] > lv) return `ปลดที่เลเวลอาวุธ ${w[9]} (ตอนนี้ ${lv})`; if (k === 'm' || (k === 'p' && w[2] === 'me')) ld(p)[k] = id; else swap(p, id, k); save(); return ''; }
/* ---------- platform: other configurations of the same base weapon. No attachment slot is used. Each configuration keeps its own parts, so going back restores exactly what was there ---------- */
const CV = D.CV || {}, baseOf = (id) => (CV[id] ? CV[id].base : id), convs = (id) => { const b = baseOf(id), L = Object.keys(CV).filter((k) => CV[k].base === b); return L.length ? [b].concat(L) : []; };
function platform(id) { const b = baseOf(id), P0 = (D.PLAT || []).find((x) => x[1] === b || x[2].A.includes(b)), L = convs(id); return { base: b, name: P0 ? P0[0] : '', list: L, kin: P0 ? [P0[1], ...P0[2].A].filter((k) => k !== b && wOf(k)) : [], related: P0 ? P0[2].B.filter((k) => wOf(k)) : [], apart: P0 ? P0[2].C.filter((k) => wOf(k)) : [] }; }
/* returns {to, skip}: parts that do not fit the other configuration stay stored with the one they were fitted to */
function convert(p, from, to) { if (from === to || !convs(from).includes(to)) return { to: from, skip: [] }; const L = ld(p), a = Object.assign({}, cfg(p, from)), was = eq(p, from), k = place(p, to), had = (L.wa || {})[to]; let skip = []; L.wa = L.wa || {}; if (!had) { const r = into(to, out(a)); skip = r.skip; if (Object.keys(r.att).length) L.wa[to] = r.att; } if (L.wc && L.wc[from] && !L.wc[to] && !setCamo(p, to, L.wc[from])) void 0; if (was && k) swap(p, to, k); save(); return { to, skip }; }
/* parts already fitted that this gun does not physically take (from before the rules): they keep working until removed */
const odd = (id, att) => Object.keys(att || {}).filter((s) => why(id, s, att[s]));
/* ---------- numbers: the same prof() Operations fights with, scaled back to the weapon's own units; Realism's mkSpec uses the same percentages ---------- */
const REC = { ar: 12, br: 30, smg: 9, lmg: 13, mk: 40, sn: 70, sg: 80, hg: 20 }, cl = (v, a, b) => Math.max(a, Math.min(b, v));
function sheet(id, att) {
  const w = wOf(id); if (!w || w[2] === 'me') return null; const hg = { sp: .05, mv: 1.02 }, C = Object.assign({}, D.CL2[w[2]].sp == null ? hg : {}, D.CL2[w[2]]), X0 = ((D.SUBS[w[2]] || {})[w[3]] || [])[2] || {}, A = {}; for (const s in att || {}) if (D.A[s] && D.A[s][att[s]]) A[s] = att[s]; const m = mods(null, { att: A }), b = prof(w, {}), n = prof(w, m), k = Object.keys(A).length;
  const spr = (a) => C.sp * cl(1 - ((X0.acc || 0) + (a || 0)) / 40, .25, 1.8), acc = (a) => Math.round(100 * cl(1 - spr(a) / (w[2] === 'sg' ? .4 : .2), 0, 1)), mv = (a) => C.mv * (1 + ((X0.sp || 0) + (a || 0)) / 100), dm = 1 + (X0.dmg || 0) / 100, r1 = (v) => Math.round(v * 10) / 10;
  const row = (key, n2, v0, v1, hi, u, inv) => ({ k: key, n: n2, a: v0, b: v1, max: hi, u: u || '', inv: !!inv });
  return { flags: Object.keys(m).filter((f) => ['sil', 'th', 'pen', 'fl', 'nade', 'auto', 'loud'].includes(f)), rows: [
    row('dmg', 'ดาเมจ', w[4], r1(w[4] * (dm + (m.dmg || 0) / 100) / dm), 150), row('rpm', 'อัตรายิง', w[5], Math.round(w[5] * b.cd / n.cd), 1100, 'นัด/นาที'), row('acc', 'ความแม่นยำ', acc(0), acc(m.acc), 100),
    row('rng', 'ระยะ', w[7], r1(w[7] * n.rng / b.rng), 110, 'ม.'), row('rec', 'แรงถีบ', REC[w[2]] || 20, REC[w[2]] || 20, 80, '', 1), row('mv', 'ความคล่องตัว', Math.round(mv(0) * 100), r1(mv(m.sp) * 100), 115, '%'),
    row('hnd', 'การควบคุม', 100, r1(100 * Math.max(.85, 1 - .012 * k - ((m.mag || 0) > 30 ? .02 : 0))), 100, '%'), row('mag', 'แม็กกาซีน', w[6], AMMO.cap(id, att), 150, 'นัด'), row('rl', 'รีโหลด', w[8], Math.round(w[8] * n.rl / b.rl * 100) / 100, 8, 'วิ', 1)] };
}
/* how this exact configuration fires, for the first-person range (same fire modes as Realism) */
function fire(id, att) { const w = wOf(id); if (w && w[2] === 'me') return { id, name: w[0], cls: 'me', att: {}, mag: 0, modes: ['semi'] }; const z = sheet(id, att), q = {}; z.rows.forEach((r) => { q[r.k] = r.b; }); const m = mods(null, { att: att || {} }), X = ((D.SUBS[w[2]] || {})[w[3]] || [])[2] || {}, b = X.burst || 0, au = w[2] === 'br' || ['ar', 'smg', 'lmg'].includes(w[2]) || (w[2] === 'hg' && w[3] === 'au'); const R = AMMO.row(id), T = AMMO.act(id); return { id, name: w[0], cls: w[2], att: Object.assign({}, att), rpm: q.rpm, mag: q.mag, spare: R.spare, hand: R.hand, chamber: R.chamber, feed: R.feed, keep: ['break', 'cyl', 'single', 'cell'].includes(R.feed), act: T ? T.act : '', ej: !!(T && T.ej), rl: q.rl, spr: (100 - q.acc) / 100 * (w[2] === 'sg' ? .4 : .2), burst: b, hyper: !!X.hyper, modes: D.FI && D.FI[id] && D.FI[id].modes ? D.FI[id].modes.slice() : T ? T.modes.slice() : X.hyper ? ['hb', 'auto', 'semi'] : b && m.auto ? ['auto', 'semi'] : b ? ['burst', 'semi'] : au ? ['auto', 'semi'] : ['semi'], sil: !!(X.sil || m.sil || (pick(id).muz === 'sup')) }; }
/* ---------- camouflage: ld[fighter].wc = { weapon: { b: whole weapon, m: magazine ('-' = factory), a: 1 = attachments too } }. Looks only, no slot and no numbers ---------- */
const CM = G.camo || { l: [], g: {}, k: {} }, CI = Object.fromEntries(CM.l.map((c) => [c.id, c])), st0 = () => (O.state().ws || {}), kin = (id) => { const c = (wOf(id) || [])[2]; return D.WP.filter((w) => w[2] === c && !NO.includes(c)).map((w) => w[2] + '|' + w[0]); };
/* [done, now, needed, what] · the counts come from REALISM matches: kills by that very weapon, head hits that killed, matches and wins with it as the main weapon */
function camoAt(c, id) {
  const u = c && c.un; if (!u) return [true, 1, 1, '']; const q = st0()[id] || {}, own = { k: 'K.O. ด้วยปืนนี้', h: 'ยิงหัว K.O. ด้วยปืนนี้', m: 'จบแมตช์ด้วยปืนนี้', w: 'ชนะด้วยปืนนี้เป็นปืนหลัก' };
  if (own[u[0]]) return [(q[u[0]] || 0) >= u[1], Math.min(u[1], q[u[0]] || 0), u[1], `${own[u[0]]} ${u[1]} ครั้ง`];
  if (u[0] === 'mas') { const n = u.slice(1).filter((k) => camoAt(CI[k], id)[0]).length; return [n >= u.length - 1, n, u.length - 1, 'ปลด ' + u.slice(1).map((k) => '“' + CI[k].n + '”').join(' และ ') + ' บนปืนนี้']; }
  const L = u[0] === 'cls' ? kin(id) : Object.keys(st0()).filter((k) => wOf(k)), n = L.filter((k) => st0()[k] && camoAt(CI[u[1]], k)[0]).length; return [n >= u[2], Math.min(n, u[2]), u[2], `ปลด “${CI[u[1]].n}” ${u[2]} กระบอก${u[0] === 'cls' ? 'ในประเภทเดียวกัน' : ''}`];
}
const camoOk = (id, c) => X.devAll() || camoAt(CI[c], id)[0], tidy = (u) => { const o = {}; if (u && CI[u.b]) o.b = u.b; if (u && (u.m === '-' || CI[u.m])) o.m = u.m; if (u && u.a) o.a = 1; return o.b || o.m && o.m !== '-' ? o : null; };
const camos = (p) => { const L = (p && ld(p).wc) || {}, o = {}; for (const k in L) { const u = tidy(L[k]); if (u) o[k] = u; } return o; }, camo = (p, id) => (p && tidy((ld(p).wc || {})[id])) || null;
function setCamo(p, id, u) { const L = ld(p), t = tidy(u); for (const k of t ? [t.b, t.m] : []) if (k && k !== '-' && !camoOk(id, k)) return camoAt(CI[k], id)[3]; L.wc = L.wc || {}; if (t) L.wc[id] = t; else delete L.wc[id]; save(); return ''; }
const camoTint = (p, ids) => { const o = {}; for (const id of ids) { const u = id && camo(p, id); if (u && CI[u.b]) o[id] = CI[u.b].t; } return Object.keys(o).length ? o : undefined; };
const FAV = 'pcmGsCamoFav', favs = () => { try { const a = JSON.parse(localStorage.getItem(FAV) || '[]'); return Array.isArray(a) ? a.filter((k) => CI[k]) : []; } catch (e) { return []; } }, fav = (k) => { const a = favs(), i = a.indexOf(k); if (i < 0) a.push(k); else a.splice(i, 1); try { localStorage.setItem(FAV, JSON.stringify(a)); } catch (e) {} return i < 0; };
/* ---------- named builds ---------- */
let B = null; const load = () => { if (B) return B; try { B = JSON.parse(localStorage.getItem(KEY) || 'null'); } catch (e) { try { localStorage.setItem(KEY + '_bad', localStorage.getItem(KEY)); } catch (_) {} } if (!B || typeof B !== 'object' || !B.w || typeof B.w !== 'object') B = { v: 1, w: {} }; return B; };
const keep = () => { try { localStorage.setItem(KEY, JSON.stringify(B)); return true; } catch (e) { return false; } };
const list = (id) => { const l = load().w[id]; return Array.isArray(l) ? l.filter((b) => b && b.id && b.att) : []; }, LIM = 10;
const clean = (n, d) => String(n || '').replace(/[\u0000-\u001f<>]/g, '').trim().slice(0, 28) || d, get = (id, b) => list(id).find((x) => x.id === b);
const builds = {
  list, get, limit: LIM,
  save(id, name, att, cam, ex) { const l = list(id); if (l.length >= LIM) return null; const { att: ok } = into(id, out(att)), t = Date.now(), b = { id: 'b' + t.toString(36) + Math.floor(Math.random() * 1296).toString(36), w: id, name: clean(name, 'แบบที่ ' + (l.length + 1)), att: out(ok), tune: {}, at: t, mt: t }, cm = tidy(cam); if (cm) b.cam = cm; if (ex && Object.keys(ex).length) b.x = { ...ex }; load().w[id] = l.concat(b); return keep() ? b : null; },
  update(id, b, att, cam, ex) { const x = get(id, b); if (!x) return false; const cm = tidy(cam); if (cm) x.cam = cm; else delete x.cam; if (ex) { if (Object.keys(ex).length) x.x = { ...ex }; else delete x.x; } x.att = out(into(id, out(att)).att); x.mt = Date.now(); return keep(); },
  rename(id, b, name) { const x = get(id, b); if (!x) return false; x.name = clean(name, x.name); x.mt = Date.now(); return keep(); },
  dup(id, b) { const x = get(id, b); return x ? builds.save(id, x.name.slice(0, 21) + ' (สำเนา)', into(id, x.att).att, x.cam, x.x) : null; },
  del(id, b) { load().w[id] = list(id).filter((x) => x.id !== b); if (!B.w[id].length) delete B.w[id]; return keep(); },
  read: (id, b) => { const x = get(id, b); return x ? into(id, x.att) : null; },
  /* apply to a fighter: parts above this fighter's weapon level are left out and reported */
  apply(p, id, b) { const r = builds.read(id, b); if (!r) return null; const lv = O.wlv(p.name), att = {}; for (const s in r.att) { const a = D.A[s][r.att[s]]; if (a[4] > lv) r.skip.push([s, a[0], 'ปลดที่เลเวลอาวุธ ' + a[4]]); else att[s] = r.att[s]; } put(p, id, att); { const x = get(id, b); if (x.cam) { const y = setCamo(p, id, x.cam); if (y) r.skip.push(['cam', 'ลาย ' + (CI[x.cam.b] || CI[x.cam.m]).n, y]); } } return { att, skip: r.skip }; },
  match(id, att) { const k = (o) => Object.keys(o).sort().map((s) => s + o[s]).join('|'), me = k(out(att)); return Object.keys(att || {}).length ? list(id).find((b) => k(b.att) === me) || null : null; }
};
const status = (id) => { const w = G.w[id]; return w ? { k: ['own', 'same', 'temp', 'insp', 'orig'][w[0]], ref: w[2] || null, note: w[3] || '', conf: w[4] || '' } : { k: 'none' }; };
window.GSM = { camo, camos, setCamo, camoAt: (c, id) => camoAt(CI[c], id), camoOk, camoTint, camoList: CM, favs, fav, platform, convert, baseOf, why, slots, slotN, max, set, swap, equip, place, eq, cfg, put, odd, sheet, fire, builds, status, pid, pix, out, into, roster, chips: X.chips, fxTxt: X.fxTxt,
  /* open the 3D workshop on a weapon for a fighter (roster index); done() runs after it closes */
open(id, fi, done) { const off = window.PCMCover('GUNSMITH', '#pcmArs'); return import(new URL('arsenal/arsenal.js?v=89', document.baseURI).href).then((m) => { if (window.PCM) window.PCM.arsenal = m; return m.open({ gs: id, fi, done }); }).finally(off); } };
})();
