/* HudScene — Phaser-native in-match HUD (opt-in: realism/play.html?hud=phaser, desktop only in this build).
 * Reads the simulation (RLM_SIM.G / gun() / PERKS …) and draws: mode+score+timer, HP/conditions, weapon+ammo+pips+status+slots, equipment (G/T/F), meds,
 * perk insignias (PIN vector art, locked/active), kill feed, minimap (the sim's own mini() canvas shown as a Phaser texture).
 * It never writes to the simulation. HUD scale/opacity come from the saved `rlm_hud` preference (read through RLM_SIM.HUDP).
 * Not covered here (still legacy DOM): crosshair, objective indicators (#obj), alerts, pause/end/loadout screens, touch buttons, medical wheel, killstreak tray. */
const S = window.RLM_SIM;
const AMB = '#f2a93b', MUT = '#8d98a3', TXT = '#e8edf2', YEL = '#facc15', RED = '#f87171', PNL = 0x0f1317;
const FONT = 'system-ui,"Segoe UI",sans-serif';
export class HudScene extends Phaser.Scene {
  constructor() { super('Hud'); }
  create() {
    this.g = this.add.graphics().setDepth(1);
    this.tx = new Map(); this.pins = []; this.pinKey = '';
    this.mmTex = this.textures.addCanvas('rlm-mm', document.getElementById('mm')); this.mm = this.add.image(0, 0, 'rlm-mm').setOrigin(0).setDepth(1.5);
    this.mmT = 0; this.cameras.main.setBackgroundColor('rgba(0,0,0,0)');
    this.scale.on('resize', () => this.cameras.main.setSize(this.scale.width, this.scale.height));
    window.__rlmHud = this;
  }
  T(key, x, y, str, size, color, o = {}) {
    let t = this.tx.get(key);
    if (!t) { t = this.add.text(0, 0, '', { fontFamily: FONT }).setDepth(2); this.tx.set(key, t); }
    if (t._s !== size || t._c !== color || t._b !== !!o.bold) { t.setStyle({ fontFamily: FONT, fontSize: size + 'px', color, fontStyle: o.bold ? 'bold' : '' }); t._s = size; t._c = color; t._b = !!o.bold; }
    if (t._str !== str) { t.setText(str); t._str = str; }
    t.setOrigin(o.ox == null ? 0 : o.ox, o.oy == null ? 0 : o.oy).setPosition(x, y).setAlpha(o.a == null ? 1 : o.a).setVisible(true); this.used.add(key); return t;
  }
  panel(x, y, w, h, a) { this.g.fillStyle(PNL, .78 * a).fillRoundedRect(x, y, w, h, 8); this.g.lineStyle(1, 0xffffff, .11 * a).strokeRoundedRect(x, y, w, h, 8); }
  ensurePins(p) {
    const ids = p.pk.map((k) => 'rlm:' + k).join(','); if (ids === this.pinKey || !window.PIN) return; this.pinKey = ids; this.pins.forEach((i) => i.destroy()); this.pins = [];
    const dpr = Math.min(3, window.devicePixelRatio || 1);
    p.pk.forEach((k, i) => { const id = 'rlm:' + k; if (!PIN.has(id)) return; ['locked', 'active'].forEach((st) => { const key = 'hp:' + id + ':' + st; if (!this.textures.exists(key)) this.load.svg(key, PIN.dataUriB64(id, 48, { state: st }), { width: Math.round(48 * dpr) }); }); });
    this.load.once('complete', () => { this.pins = p.pk.map((k, i) => { const id = 'rlm:' + k; const im = this.add.image(0, 0, 'hp:' + id + ':locked').setDepth(2).setVisible(false); im._id = id; return im; }); }); this.load.start();
  }
  update() {
    const G = S.G; this.used = new Set(); this.g.clear();
    if (!G || !G.p) { this.tx.forEach((t) => t.setVisible(false)); this.mm.setVisible(false); this.pins.forEach((i) => i.setVisible(false)); return; }
    const p = G.p, g = S.gun(p), w = g.s, W = this.scale.width, H = this.scale.height, HP = S.HUDP || { s: 1, o: 1 };
    const TCH = !!S.touch, u = Math.max(.75, Math.min(1.5, Math.min(W, H) / 720)) * (TCH ? 1 : (HP.s || 1)), a = HP.o == null ? 1 : HP.o, m = 14 * u;
    /* ---- top: mode / score / timer ---- */
    const t = Math.floor(G.t), tm = String(Math.floor(t / 60)).padStart(2, '0') + ':' + String(t % 60).padStart(2, '0'), cx = W / 2;
    this.panel(cx - 120 * u, m * .6, 240 * u, 50 * u, a);
    this.T('mode', cx, m * .6 + 6 * u, 'OPERATION · ' + (S.MODEN[G.mode] || G.mode), 10 * u, AMB, { ox: .5, bold: 1 });
    this.T('sa', cx - 34 * u, m * .6 + 18 * u, String(G.A), 22 * u, YEL, { ox: 1, bold: 1 }); this.T('sc', cx - 26 * u, m * .6 + 20 * u, ':', 20 * u, MUT, { ox: .5 }); this.T('sb', cx - 18 * u, m * .6 + 18 * u, String(G.B), 22 * u, RED, { ox: 0, bold: 1 });
    this.T('tm', cx + 42 * u, m * .6 + 21 * u, tm, 17 * u, TXT, { ox: 0, bold: 1 });
    const lim = G.mode === 'tdm' ? 'ถึง ' + G.lim + ' คิล' : (G.mode === 'dom' || G.mode === 'hp') ? 'ถึง ' + G.lim + ' แต้ม' : G.mode === 'kc' ? 'ถึง ' + G.lim + ' แท็ก' : '';
    this.T('lim', cx, m * .6 + 46 * u, lim, 9 * u, MUT, { ox: .5, a: lim ? 1 : 0 });
    /* ---- minimap (top-left) ---- */
    const mmw = Math.min(240, W * (TCH ? .24 : .28)) , mk = mmw / 240; this.mmT += this.game.loop.delta; if (this.mmT > 120) { this.mmT = 0; try { S.mini(); this.mmTex.refresh(); } catch (e) { } }
    this.mm.setVisible(true).setPosition(m, m).setDisplaySize(mmw, 150 * mk).setAlpha(a); this.g.lineStyle(1, 0xffffff, .16 * a).strokeRect(m, m, mmw, 150 * mk);
    /* ---- kill feed (top-right) ---- */
    const now = performance.now(), fd = S.FEED.filter((f) => now - f.at < 4200).slice(-4);
    fd.forEach((f, i) => { const al = Math.min(1, (4200 - (now - f.at)) / 600); if (TCH) this.T('fd' + i, cx, m * .6 + 56 * u + i * 16 * u, f.t, 11 * u, TXT, { ox: .5, a: al * a }); else this.T('fd' + i, W - m, m + i * 20 * u, f.t, 12 * u, TXT, { ox: 1, a: al * a }); });
    /* ---- bottom-left: HP, conditions, perks ---- */
    const u0 = u; { const u = TCH ? u0 * .8 : u0;
    const bx = m, bw = 250 * u, hy = TCH ? m + 150 * mk + 6 : H - m - 150 * u;
    this.panel(bx, hy, bw, 150 * u, a);
    const hpf = Math.max(0, Math.min(1, p.hp / p.mhp)), hc = hpf > .5 ? 0x4ade80 : hpf > .25 ? 0xfacc15 : 0xef4444;
    this.T('hpv', bx + 12 * u, hy + 8 * u, String(Math.max(0, Math.ceil(p.hp))), 30 * u, TXT, { bold: 1 }); this.T('hpl', bx + 12 * u + 64 * u, hy + 24 * u, 'HP', 11 * u, MUT);
    this.g.fillStyle(0xffffff, .1 * a).fillRoundedRect(bx + 12 * u, hy + 46 * u, bw - 24 * u, 8 * u, 4); this.g.fillStyle(hc, a).fillRoundedRect(bx + 12 * u, hy + 46 * u, (bw - 24 * u) * hpf, 8 * u, 4);
    if (p.ov > 0) { this.g.lineStyle(2, 0x38bdf8, a).strokeRoundedRect(bx + 12 * u, hy + 46 * u, bw - 24 * u, 8 * u, 4); }
    const cond = []; if (p.st.hb) cond.push('เลือดไหลหนัก'); else if (p.st.lb) cond.push('เลือดไหล'); if (p.st.fx) cond.push('กระดูกหัก'); if (p.st.pn > 0) cond.push('ปวด'); if (p.stim > 0) cond.push('สติม'); if (p.blind > 0) cond.push('ตาบอด'); if (p.stun > 0) cond.push('มึน'); if (p.ov > 0) cond.push('โล่ ' + Math.ceil(p.ov)); if (p.jug > 0) cond.push('Juggernaut'); if (p.rdr > 0) cond.push('เรดาร์');
    this.T('cond', bx + 12 * u, hy + 60 * u, cond.join(' · '), 10 * u, '#fca5a5', { a: cond.length ? 1 : 0 });
    const gr = p.gr, fcd = gr.fu.cd >= 900 ? '—' : gr.fu.cd > 0 ? Math.ceil(gr.fu.cd) + 's' : 'พร้อม';
    [['G', S.LE[gr.le.k] ? gr.le.k : 'frag', gr.le.n, gr.le.n <= 0], ['T', S.TA[gr.ta.k] ? gr.ta.k : 'flash', gr.ta.n, gr.ta.n <= 0], ['F', gr.fu.k, fcd, gr.fu.ch <= 0 || gr.fu.cd > 0]].forEach(([k, nm, v, off], i) => {
      const x = bx + 12 * u + i * 76 * u, y = hy + 78 * u; this.g.fillStyle(0xffffff, off ? .04 : .09).fillRoundedRect(x, y, 70 * u, 24 * u, 5);
      this.T('eq' + i, x + 6 * u, y + 5 * u, k + '  ' + v, 12 * u, off ? MUT : TXT, { bold: 1 }); });
    const meds = Object.keys(S.MEDS).map((k) => S.MEDS[k].k + '×' + p.med[k]).join('   ');
    this.T('meds', bx + 12 * u, hy + 108 * u, meds, 10 * u, MUT);
    this.ensurePins(p);
    p.pk.forEach((k, i) => { const on = G.t >= S.UNL[i], x = bx + 12 * u + i * 76 * u, y = hy + 124 * u, im = this.pins[i];
      if (im) { const key = 'hp:rlm:' + k + ':' + (on ? 'active' : 'locked'); if (this.textures.exists(key) && im.texture.key !== key) im.setTexture(key); im.setVisible(true).setPosition(x + 10 * u, y + 11 * u).setDisplaySize(20 * u, 20 * u).setAlpha(a); }
      const L = S.PERKS[i].find((q) => q[0] === k); this.T('pk' + i, x + 24 * u, y + 4 * u, (L ? L[1] : '—') + (on ? '' : ' ' + Math.ceil(S.UNL[i] - G.t) + 's'), 9.5 * u, on ? TXT : MUT, { a: on ? 1 : .8 }); });
    /* ---- bottom-right: weapon ---- */
    const rw = 290 * u, rx = W - m - rw, ry = TCH ? m + 56 * u0 : H - m - 150 * u; this.panel(rx, ry, rw, 150 * u, a);
    this.T('wn', rx + 12 * u, ry + 8 * u, w.n, 16 * u, TXT, { bold: 1 });
    this.T('wty', rx + 12 * u, ry + 28 * u, String(w.t).toUpperCase() + (w.melee ? '' : ' · ' + (w.burst ? (w.hyper ? 'HYPERBURST×' : 'BURST×') + w.burst : w.auto ? 'AUTO' : 'SEMI') + (w.modes && w.modes.length > 1 ? ' · [B]' : '')), 9.5 * u, AMB);
    const low = !g.melee && g.mag <= Math.ceil(w.mag * .25);
    this.T('a1', rx + 12 * u, ry + 42 * u, g.melee ? '∞' : String(g.mag), 34 * u, low ? '#fca5a5' : TXT, { bold: 1 }); this.T('a2', rx + 12 * u + (g.melee ? 40 : 62) * u, ry + 62 * u, g.melee ? 'ไม่ใช้กระสุน' : '/ ' + g.res, 13 * u, MUT);
    if (!g.melee) { const n = Math.min(w.mag, 40), per = Math.min(10 * u, (rw - 24 * u) / n - 1.5); for (let i = 0; i < n; i++) { this.g.fillStyle(i < g.mag ? 0xf2a93b : 0xffffff, i < g.mag ? a : .12 * a).fillRect(rx + 12 * u + i * (per + 1.5), ry + 92 * u, per, 8 * u); } }
    let stt = 'พร้อม', bp = 0; if (p.use) { stt = S.MEDS[p.use.k].n + ' ' + p.use.t.toFixed(1) + 's'; bp = 1 - p.use.t / p.use.tot; } else if (p.sw > 0) { stt = 'สลับ ' + p.sw.toFixed(2) + 's'; bp = 1 - p.sw / p.swMax; } else if (p.rl > 0) { stt = (w.shell ? 'ใส่กระสุน' : 'รีโหลด ' + p.rl.toFixed(1) + 's'); bp = 1 - p.rl / p.rlMax; } else if (!g.melee && g.mag <= 0 && g.res <= 0) stt = 'กระสุนหมด · สลับอาวุธ'; else if (!g.melee && g.mag <= 0) stt = 'แมกว่าง'; else if (p.st.fx) stt = 'กระดูกหัก · ช้า เล็งแย่';
    this.T('stt', rx + 12 * u, ry + 104 * u, stt, 10 * u, bp > 0 ? AMB : MUT); this.g.fillStyle(0xffffff, .1 * a).fillRect(rx + 12 * u, ry + 118 * u, rw - 24 * u, 3 * u); this.g.fillStyle(0xf2a93b, a).fillRect(rx + 12 * u, ry + 118 * u, (rw - 24 * u) * bp, 3 * u);
    const sl = p.slots.map((q, i) => q ? { i, q } : null).filter(Boolean);
    sl.forEach(({ i, q }, j) => { const on = i === p.cur; this.T('sl' + j, rx + 12 * u + j * ((rw - 24 * u) / 3), ry + 128 * u, (i + 1) + ' ' + (q.melee ? 'ประชิด' : q.mag + '/' + q.res), 10 * u, on ? AMB : MUT, { bold: on }); });
    for (let j = sl.length; j < 3; j++) this.T('sl' + j, 0, 0, '', 10, MUT, { a: 0 });
    }
    this.tx.forEach((tt, k) => { if (!this.used.has(k)) tt.setVisible(false); });
  }
}
