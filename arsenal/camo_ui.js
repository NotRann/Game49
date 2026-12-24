/* Camouflage panel of the Gunsmith workshop. Rules, unlocks and saving are in js/gunsmith.js; the patterns are painted by arsenal/src/camo.js.
   A finish costs no attachment slot and changes no number. Locked finishes can be looked at on the weapon, only unlocked ones are kept. */
const E = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
export const CAMO_CSS = `
.cm-bar{display:flex;flex-wrap:wrap;gap:6px;padding:10px 14px;border-bottom:1px solid var(--ln)}#pcmArs .cm-bar button{min-height:40px;padding:0 11px;border:1px solid var(--ln);font-size:13px}#pcmArs .cm-bar button.on{border-color:var(--ac);color:var(--ac)}.cm-bar input,.cm-bar select{min-height:42px;flex:1 1 120px;min-width:0;background:#14181d;color:var(--ink);border:1px solid var(--ln);border-radius:0;font:inherit;font-size:16px;padding:0 9px}.cm-bar select{font-size:14px}
.cm-g{display:grid;grid-template-columns:repeat(auto-fill,minmax(98px,1fr));gap:12px 8px;padding:12px 14px 24px}.cm-t{position:relative;min-width:0}#pcmArs .cm-t>button:first-child{width:100%;text-align:left;display:block}.cm-t i{display:block;aspect-ratio:4/3;background:#1b2027 center/cover;border:2px solid transparent}.cm-t.on i{border-color:var(--ac)}.cm-t.pv i{border-color:#d5dbe0}.cm-t b{display:block;font-weight:500;font-size:13px;line-height:1.3;margin-top:5px}.cm-t small{display:block;font-size:11.5px;line-height:1.35;color:var(--mut)}.cm-t.lk i{filter:saturate(.45) brightness(.6)}#pcmArs .cm-f{position:absolute;right:2px;top:2px;width:40px;height:40px;font-size:18px;color:#fff;text-shadow:0 0 4px #000,0 0 2px #000;text-align:center;padding:0}#pcmArs .cm-f[aria-pressed=true]{color:var(--ac)}.cm-t u{display:block;height:3px;background:#ffffff22;margin-top:4px;text-decoration:none}.cm-t u s{display:block;height:3px;background:var(--ac)}`;
/* X: { R, H, M, id(), person(), att(), say(t), strip() } */
export function createCamo(X) {
  const { R, H, M, id, say } = X, P = X.person, CL = M.camoList, by = (k) => CL.l.find((c) => c.id === k), SW = new Map(), $ = (q) => R.querySelector(q);
  let cf = 'all', cg = '', cq = '', mag = false, pv = '', job = 0;
  const worn = () => M.camo(P(), id()), wear = (u) => { const v = H.view(); if (v) v.setCamo(id(), u, X.att()); }, sync = () => { pv = ''; const v = H.view(); if (v) v.camoUser(M.camos(P())); };
  const name = () => { const u = worn(), c = u && by(u.b || u.m); return c ? c.n : ''; }, unpreview = () => { if (pv) { pv = ''; wear(worn()); } };
  function cell(c, I, now, F) { const [ok, a, n, txt] = M.camoAt(c.id, I), un = M.camoOk(I, c.id); return `<div class="cm-t${now === c.id ? ' on' : ''}${pv === c.id ? ' pv' : ''}${un ? '' : ' lk'}"><button data-cm="${c.id}" aria-pressed="${now === c.id}" aria-label="${E(c.n)}${un ? '' : ' ยังไม่ปลด ' + E(txt)}"><i data-cw="${c.id}"${SW.has(c.id) ? ` style="background-image:url(${SW.get(c.id)})"` : ''}></i><b>${E(c.n)}</b><small>${now === c.id ? 'ใช้อยู่' : un ? (c.an ? 'ลายเคลื่อนไหว' : E(CL.k[c.k])) : E(txt)}</small>${ok || un ? '' : `<u><s style="width:${a / n * 100}%"></s></u>`}</button><button class="cm-f" data-cfav="${c.id}" aria-pressed="${F.includes(c.id)}" aria-label="ลายที่ชอบ ${E(c.n)}">${F.includes(c.id) ? '★' : '☆'}</button></div>`; }
  function draw(keep) {
    const I = id(), h = $('.gs-parts .gs-h'), el = $('.gs-parts .ars-l'), y = keep ? el.scrollTop : 0, u = worn() || {}, F = M.favs(), now = mag ? u.m || '' : u.b || '', t = cq.trim().toLowerCase(), n = ++job;
    const L = CL.l.filter((c) => (cf === 'all' || (cf === 'fav' ? F.includes(c.id) : cf === 'ok' ? M.camoOk(I, c.id) : c.k === cf)) && (!cg || c.g === cg) && (!t || `${c.n} ${c.id} ${CL.k[c.k]} ${CL.g[c.g]}`.toLowerCase().includes(t)));
    h.innerHTML = `<b>ลายปืน</b>${u.b || u.m ? '<button data-cx="cmp">เทียบสีเดิม</button><button data-cx="off">ถอดลาย</button>' : ''}<button data-g="all">ทุกช่อง</button>`;
    if (!keep || !el.querySelector('.cm-g')) el.innerHTML = `<div class="cm-bar"><button data-cz="0">ทั้งกระบอก</button><button data-cz="1">เฉพาะแม็ก</button><button data-cx="att">อุปกรณ์เสริมด้วย</button></div><div class="cm-bar"><input type="search" placeholder="ค้นหาลาย" aria-label="ค้นหาลาย" data-cq="1" value="${E(cq)}"><select data-cg="1" aria-label="แนวของลาย"><option value="">ทุกแนว</option>${Object.keys(CL.g).map((k) => `<option value="${k}"${k === cg ? ' selected' : ''}>${E(CL.g[k])}</option>`).join('')}</select></div><div class="cm-bar">${[['all', 'ทั้งหมด'], ['fav', '★ ที่ชอบ'], ['ok', 'ใช้ได้แล้ว'], ...Object.entries(CL.k)].map(([k, x]) => `<button data-cf="${k}">${E(x)}</button>`).join('')}</div><div class="cm-g"></div>`;
    const mark = (b, on) => { b.classList.toggle('on', on); b.setAttribute('aria-pressed', String(on)); }; el.querySelectorAll('[data-cz]').forEach((b) => mark(b, (b.dataset.cz === '1') === mag)); el.querySelectorAll('[data-cf]').forEach((b) => mark(b, b.dataset.cf === cf)); { const b = el.querySelector('[data-cx=att]'); mark(b, !!u.a); b.style.display = mag ? 'none' : ''; }
    el.querySelector('.cm-g').innerHTML = (mag && !t && cf === 'all' && !cg ? `<div class="cm-t${u.m === '-' ? ' on' : ''}"><button data-cm="-" aria-pressed="${u.m === '-'}"><i></i><b>แม็กสีเดิม</b><small>ไม่ลงลายที่แม็ก</small></button></div>` : '') + (L.map((c) => cell(c, I, now, F)).join('') || `<p class="gs-none" style="grid-column:1/-1">${cf === 'fav' ? 'ยังไม่มีลายที่ชอบ แตะดาวที่ลายเพื่อเก็บไว้' : 'ไม่พบลายที่ค้นหา'}</p>`);
    el.scrollTop = y; const W = L.filter((c) => !SW.has(c.id)).map((c) => c.id), next = () => { if (n !== job || !R.isConnected || !W.length) return; const v = H.view(); if (!v) return void setTimeout(next, 300); const k = W.shift(); SW.set(k, v.swatch(k)); const e = el.querySelector(`[data-cw="${k}"]`); if (e) e.style.backgroundImage = `url(${SW.get(k)})`; requestAnimationFrame(next); }; requestAnimationFrame(next);
  }
  function click(b) {
    const I = id(), d = b.dataset, u = { ...(worn() || {}) }; if (!b.closest('.gs-parts')) return false;
    if (d.cf) { cf = d.cf; H.sfx('tap'); draw(true); return true; } if (d.cz) { mag = d.cz === '1'; H.sfx('tap'); unpreview(); draw(true); return true; } if (d.cfav) { M.fav(d.cfav); H.sfx('tap'); draw(true); return true; }
    if (d.cx === 'off') { M.setCamo(P(), I, null); pv = ''; wear(null); H.sfx('ok'); say('ถอดลายแล้ว กลับเป็นสีเดิมของปืน'); X.strip(); draw(true); return true; }
    if (d.cx === 'cmp') { const on = b.classList.toggle('on'); b.textContent = on ? 'ดูลายที่ใส่' : 'เทียบสีเดิม'; wear(on ? null : worn()); return true; }
    if (d.cx === 'att') { if (!u.b) { say('เลือกลายของตัวปืนก่อน'); return true; } u.a = u.a ? 0 : 1; M.setCamo(P(), I, u); wear(worn()); H.sfx('tap'); draw(true); return true; }
    if (d.cm) {
      const k = d.cm; if (mag) u.m = u.m === k ? '' : k; else u.b = k; const y = k === '-' || M.camoOk(I, k) ? M.setCamo(P(), I, u) : M.camoAt(k, I)[3];
      if (y) { pv = k; wear(u); H.sfx('back'); say(`ตัวอย่าง “${by(k).n}” ยังไม่ปลด: ${y}`); } else { pv = ''; wear(worn()); H.sfx('ok'); } X.strip(); draw(true); return true;
    }
    return false;
  }
  R.addEventListener('input', (e) => { if (e.target.dataset.cq) { cq = e.target.value; draw(true); } });
  R.addEventListener('change', (e) => { if (e.target.dataset.cg) { cg = e.target.value; draw(true); } });
  return { draw, click, sync, name, unpreview, count: CL.l.length, of: (u) => (u && by(u.b || u.m) ? by(u.b || u.m).n : ''), state: () => ({ cf, cg, cq, mag, pv, swatches: SW.size }) };
}
