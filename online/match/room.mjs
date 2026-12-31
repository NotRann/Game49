/* room.mjs — one match: who may come in, waiting until everybody has loaded, the clock, lost lines and coming back, the end. The rules of play are Host (arsenal/src/arena/net_host.js). Knows nothing of the machine it runs on: node.mjs and worker.mjs give it lines and a clock.
   Everybody who is meant to be here got a key from the desk (desk.mjs), over a line on which he had shown who he is. Without a key nobody gets in, and one key is one seat, however often the page is opened again. */
import { W, ammo, base, glOf, look } from './kit.mjs'; import { Host } from '../../arsenal/src/arena/net_host.js'; import { VER } from '../../arsenal/src/arena/net_wire.js';
export const T = { load: 50, back: 75, afk: 75, alone: 25, end: 25, tick: 1000 / 30 };
const round = (k, v) => (typeof v === 'number' && !Number.isInteger(v) ? Math.round(v * 1e3) / 1e3 : v), str = (o) => JSON.stringify(o, round);
export class Room {
  /* spec: { map, vary, rules, size, ban, kind, who: [{ pid, name, key, seat }] }; x: { now() in ms, log(row), report(state), close() } */
  constructor(id, spec, x) { this.id = id; this.x = x; this.spec = spec; this.S = new Map(); this.st = 'load'; this.t0 = this.last = x.now(); this.host = null; this.odd = 0; this.aloneT = 0; for (const w of spec.who) this.expect(w); this.build(); }
  build() { const s = this.spec; this.host = new Host({ map: s.map, vary: s.vary, rules: { ...s.rules, ban: s.ban || [] }, size: s.size, seed: (Math.random() * 4294967296) >>> 0, W, ammo, base, glOf, log: (seat, what, more, n) => this.strange(seat, what, more, n) }); }
  expect(w) { this.S.set(w.key, { ...w, conn: null, in: 0, was: 0, lost: this.x.now(), ping: 0, n: 0, nt: 0, by: 0 }); }
  /* suspicious things, for somebody who looks later. The first few of a kind and then every fiftieth. A bad line makes a few of them too: one row proves nothing */
  strange(seat, what, more, n) { if (n > 3 && n % 50) return; const s = [...this.S.values()].find((q) => q.seat === seat); this.odd++; this.x.log({ at: this.x.now(), match: this.id, pid: s ? s.pid : '', what, n, more: more == null ? '' : typeof more === 'string' ? more : str(more), ping: s ? s.ping : 0 }); }
  /* room for more people: on which side how many */
  free() { const L = [...this.S.values()].map((s) => s.seat), o = [0, 0]; for (let i = 0; i < this.spec.size * 2; i++) if (!L.includes(i)) o[i % 2]++; return o; }
  state() { const M = this.host && this.host.M; return { id: this.id, st: this.st, free: this.spec.kind === 'public' && (this.st === 'load' || this.st === 'live' && M.t < M.tl - 150 && Math.max(M.A, M.B) < M.lim * .7) ? this.free() : [0, 0], n: [...this.S.values()].filter((s) => s.in).length, map: this.spec.map, who: [...this.S.values()].map((s) => s.pid) }; }
  tell() { this.x.report(this.state()); }
  /* people get seats in a match that is on. L: [{ pid, name, key, side }]. false: no room any more */ add(L) { if (this.st !== 'load' && this.st !== 'live') return false; const used = new Set([...this.S.values()].map((s) => s.seat)), o = []; for (const w of L) { let i = w.side | 0; while (i < this.spec.size * 2 && used.has(i)) i += 2; if (i >= this.spec.size * 2) return false; used.add(i); o.push({ pid: w.pid, name: w.name, key: w.key, seat: i }); } for (const w of o) this.expect(w); this.tell(); return true; }
  /* a line opens. conn: { send(text), close(code, why) } → what is to be called with every message, and when it breaks */
  open(conn) { const c = { conn, s: null, t: this.x.now() }; return { hear: (m) => this.hear(c, m), gone: () => this.gone(c) }; }
  hear(c, text) {
    const now = this.x.now(); if (typeof text !== 'string' || text.length > 60000) return c.conn.close(4009, 'size'); let m; try { m = JSON.parse(text); } catch (e) { return c.conn.close(4009, 'words'); } const s = c.s;
    if (!s) { if (!m || m.k !== 'join') return c.conn.close(4001, 'key'); if (m.ver !== VER) { c.conn.send(str({ k: 'no', why: 'old' })); return c.conn.close(4002, 'old'); } const q = this.S.get(String(m.key || '')); if (!q || this.st === 'end') { c.conn.send(str({ k: 'no', why: q ? 'over' : 'key' })); return c.conn.close(4001, 'key'); } /* the same player on a second page or after a break: the old line goes, the seat is the same */ if (q.conn && q.conn !== c.conn) { const o = q.conn; q.conn = null; try { o.send(str({ k: 'no', why: 'else' })); o.close(4003, 'else'); } catch (e) {} } c.s = q; q.conn = c.conn; q.lost = 0; this.dressed(q, m.kit, true); this.join(q); return; }
    /* too much talk */ if (now - s.nt > 1000) { s.nt = now; s.n = 0; s.by = 0; } s.by += text.length; if (++s.n > 120 || s.by > 9e4) { this.strange(s.seat, 'flood', { n: s.n, by: s.by }, 1); return c.conn.close(4008, 'flood'); }
    if (Array.isArray(m)) { if (s.in && this.st === 'live') this.host.hear(s.seat, m.filter((q) => { if (Array.isArray(q) && q[0] === 'k') { this.dressed(s, q[1]); return false; } return true; })); return; }
    if (m.k === 'ping') return c.conn.send(`{"k":"pong","t":${+m.t || 0},"s":${now}}`); if (m.k === 'rtt') { s.ping = Math.max(0, Math.min(9999, m.v | 0)); return; }
    if (m.k === 'ready') { if (!s.ready) { s.ready = 1; s.t0 = now; if (this.st === 'live') this.sit(s); this.people(); } return; } if (m.k === 'anew') { if (this.st === 'live' && s.in) this.host.M.anew(this.host.M.P[s.seat]); return; } if (m.k === 'leave') { this.S.delete(s.key); this.out(s, 'left'); c.s = null; c.conn.close(1000, 'bye'); return; }
  }
  /* what he wants to carry is looked at; what is wrong is taken off and he is told */
  dressed(s, k, now) { const q = look(k, this.spec.map, this.spec.ban || []); if (k && q.bad.length) { this.strange(s.seat, 'kit', q.bad.slice(0, 6).join(' · '), 1); this.to(s, { k: 'kit', kit: q.kit }); } s.kit = q.kit; const b = this.host.M.P[s.seat]; if (!now && s.in && !b.off9) this.host.hear(s.seat, [['k', q.kit]]); }
  join(s) { this.to(s, { k: 'hi', id: this.id, kind: this.spec.kind, st: this.st, ...this.host.whole(s.seat) }); if (s.in) { /* he was here before: he starts again from a safe place, with what he had scored */ s.ready = 0; } this.people(); this.tell(); }
  sit(s) { this.to(s, { k: 'now', ...this.host.whole(s.seat) }); const first = !s.was; s.in = 1; s.was = 1; this.host.sit(s.seat, { name: s.name, kit: s.kit, keep: !first }); }
  out(s, why) { if (s.in) { s.in = 0; this.host.rise(s.seat); } this.all({ k: 'bye', name: s.name, seat: s.seat, why }); this.people(); this.tell(); }
  gone(c) { const s = c.s; if (!s || s.conn !== c.conn) return; s.conn = null; s.ready = 0; s.lost = this.x.now(); this.people(); }
  to(s, o) { if (s.conn) try { s.conn.send(typeof o === 'string' ? o : str(o)); } catch (e) {} } all(o) { const t = str(o); for (const s of this.S.values()) this.to(s, t); }
  people() { this.all({ k: 'people', st: this.st, L: [...this.S.values()].map((s) => ({ seat: s.seat, name: s.name, on: s.conn ? 1 : 0, ready: s.ready ? 1 : 0, in: s.in, ping: s.ping })) }); }
  tick() {
    const now = this.x.now(), dt = (now - this.last) / 1000; this.last = now; if (this.st === 'done') return; const L = [...this.S.values()], H = this.host, M = H.M;
    if (this.st === 'load') { const here = L.filter((s) => s.ready), side = (t) => here.filter((s) => s.seat % 2 === t).length, late = now - this.t0 > T.load * 1000; if (here.length === L.length && L.length && side(0) && side(1) || late && side(0) && side(1)) { this.st = 'live'; for (const s of here) this.sit(s); H.go(5); this.people(); this.tell(); } else if (late) { this.all({ k: 'no', why: 'few' }); return this.shut(); } return; }
    if (this.st === 'live') {
      for (const s of L) { const b = M.P[s.seat]; if (!s.conn) { const g = (now - s.lost) / 1000; if (s.in && g > 4) { s.in = 0; H.rise(s.seat); this.people(); } if (g > T.back) { this.S.delete(s.key); this.all({ k: 'bye', name: s.name, seat: s.seat, why: 'lost' }); this.tell(); } } else if (s.in && !b.off9 && b.idle > T.afk) { this.to(s, { k: 'no', why: 'idle' }); this.S.delete(s.key); const c = s.conn; this.out(s, 'idle'); s.conn = null; c.close(4004, 'idle'); } }
      H.step(dt); const w = str(H.snap()); for (const s of L) if (s.conn && s.ready) { const o = s.in && !M.P[s.seat].off9 ? H.own(M.P[s.seat]) : null; this.to(s, `{"w":${w}${o ? ',"o":' + str(o) : ''}}`); } if (++this.k % 90 === 0) this.people();
      /* nobody left on one side */ const live = [...this.S.values()], n = [0, 1].map((t) => live.filter((s) => s.seat % 2 === t).length); if (M.over) return this.end(''); if (!n[0] || !n[1]) { if (!this.aloneT) { this.aloneT = now; this.all({ k: 'alone', s: T.alone }); } if (!live.length) return this.shut(); if (now - this.aloneT > T.alone * 1000) return this.end('left', n[0] ? 0 : 1); } else if (this.aloneT) { this.aloneT = 0; this.all({ k: 'alone', s: 0 }); }
    }
    if (this.st === 'end' && now - this.tE > T.end * 1000) this.shut();
  }
  k = 0;
  end(why, w) { const r = this.host.result(); if (w != null) r.w = w; r.why = why; this.st = 'end'; this.tE = this.x.now(); this.all({ k: 'over', r }); this.x.log({ at: this.tE, match: this.id, what: 'result', more: str({ map: this.spec.map, kind: this.spec.kind, w: r.w, A: r.A, B: r.B, t: r.t, why, P: [...this.S.values()].map((s) => { const q = r.P[s.seat] || {}; return [s.pid, q.k, q.d, q.score]; }) }) }); this.tell(); }
  shut() { this.st = 'done'; for (const s of this.S.values()) if (s.conn) try { s.conn.close(1000, 'end'); } catch (e) {} this.tell(); this.x.close(); }
}
