/* A small stand-in for the Realtime Database, for development and tests only. It answers the same REST calls and decides with the REAL rules file (online/server/database.rules.pcm.json),
   read by targaryen, an independent interpreter of Firebase rules. It keeps everything in memory and believes the unsigned tokens of the Auth emulator, so it must never be reachable from outside.
   With an open network the official emulator can be used instead: npx firebase emulators:start --only auth,database
   Port 9000. Extra doors for tests: POST /__reset · POST /__set {path,value} (as the console would) · POST /__down {on} (the service is away) · GET /__dump */
import { createServer } from 'node:http';
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
const need = createRequire(import.meta.url), targaryen = need('targaryen'), { WebSocketServer } = need('ws');
const rules = JSON.parse(readFileSync(new URL('../server/database.rules.pcm.json', import.meta.url)));
const fresh = () => targaryen.database(rules, { pcm: { meta: { open: true } } }, Date.now());
let db = fresh(), down = false, log = [];
const tok = (t) => { if (!t) return null; try { const p = JSON.parse(Buffer.from(t.split('.')[1], 'base64url')); return p.exp * 1000 < Date.now() ? 'old' : { uid: p.sub, token: p }; } catch (e) { return 'bad'; } };
const at = (o, p) => p.split('/').filter(Boolean).reduce((x, k) => (x == null ? null : x[k] ?? null), o);
const took = (v, now) => { db = targaryen.database(rules, v, now); tell(); };
const http = createServer((q, r) => {
  const u = new URL(q.url, 'http://x'), send = (c, o) => { r.writeHead(c, { 'content-type': 'application/json', 'access-control-allow-origin': '*', 'access-control-allow-headers': '*', 'access-control-allow-methods': '*' }); r.end(JSON.stringify(o)); };
  if (q.method === 'OPTIONS') return send(200, {});
  let b = ''; q.on('data', (d) => (b += d)); q.on('end', () => { try {
    const p = decodeURIComponent(u.pathname);
    if (p === '/__cut') { /* every held line breaks */ for (const c of wss.clients) c.terminate(); return send(200, true); }
    if (p === '/__reset') { db = fresh(); tell(); down = false; log = []; return send(200, true); }
    if (p === '/__down') { down = JSON.parse(b).on; if (down) for (const c of wss.clients) c.terminate(); return send(200, down); }
    if (p === '/__dump') return send(200, { data: db.root.$value(), log });
    if (p === '/__set') { const { path, value } = JSON.parse(b), o = db.root.$value() || {}; const ks = path.split('/').filter(Boolean), l = ks.pop(); let x = o; for (const k of ks) x = x[k] ??= {}; if (value === null) delete x[l]; else x[l] = value; took(o, Date.now()); return send(200, true); }
    if (down) return q.socket.destroy();
    const path = p.replace(/\.json$/, '') || '/', auth = tok(u.searchParams.get('auth')); if (auth === 'old') return send(401, { error: 'Auth token is expired' }); if (auth === 'bad') return send(401, { error: 'Could not parse auth token.' });
    const d = db.as(auth), now = Date.now(); log.push(q.method + ' ' + path + ' ' + b.length); let x;
    if (q.method === 'GET') { x = d.read(path, { now }); return x.allowed ? send(200, at(db.root.$value(), path)) : send(401, { error: 'Permission denied' }); }
    if (q.method === 'PATCH') x = d.update(path, JSON.parse(b), now); else if (q.method === 'PUT') x = d.write(path, JSON.parse(b), undefined, now); else if (q.method === 'DELETE') x = d.write(path, null, undefined, now); else return send(405, {});
    if (!x.allowed) { if (process.env.WHY) console.log("REFUSED", b.slice(0, 900), "\n", x.info.split("\n").filter((l) => /=> false|=> null|denied|rror/.test(l)).join("\n")); return send(401, { error: 'Permission denied' }); }
    /* without the person who wrote: as(null) would keep him */ took(x.newDatabase.root.$value(), now); send(200, q.method === 'DELETE' ? null : {});
  } catch (e) { send(400, { error: String(e && e.message || e) }); } });
});
http.listen(9000, '127.0.0.1', () => console.log('dev database on http://127.0.0.1:9000'));

/* ---- the held line of the database SDK: listen, write, "when I am gone". Enough of the wire protocol for this game, no more ---- */
const wss = new WebSocketServer({ noServer: true }), eq = (a, b) => JSON.stringify(a) === JSON.stringify(b);
http.on('upgrade', (q, so, h) => { if (down || !q.url.startsWith('/.ws')) return so.destroy(); wss.handleUpgrade(q, so, h, line); });
const tell = () => { for (const c of wss.clients) c.look && c.look(); };
const norm = (v) => (v && typeof v === 'object' ? (Object.keys(v).length ? v : null) : v ?? null);
function line(c) {
  let who = null, parts = 0, buf = ''; const L = new Map(), G = new Map(), out = (o) => c.readyState === 1 && c.send(JSON.stringify(o)), ans = (r, s, d) => out({ t: 'd', d: { r, b: { s, d: d ?? {} } } });
  const act = (kind, path, v, as) => { const d = db.as(as || undefined), base = as ? d : targaryen.database(rules, db.root.$value(), Date.now()), now = Date.now(), x = kind === 'm' ? base.update(path, v, now) : base.write(path, v, undefined, now); if (!x.allowed) { if (process.env.WHY) console.log(x.info); return false; } took(x.newDatabase.root.$value(), now); return true; };
  const may = (path) => (who ? db.as(who) : targaryen.database(rules, db.root.$value(), Date.now())).read(path, { now: Date.now() }).allowed;
  const push = (k, l) => { if (!may(l.p)) { L.delete(k); return out({ t: 'd', d: { a: 'c', b: { p: l.p } } }); } const v = norm(at(db.root.$value(), l.p)); if (!eq(v, l.v)) { l.v = v; out({ t: 'd', d: { a: 'd', b: { p: l.p.replace(/^\//, ''), d: v, ...(l.t ? { t: l.t } : {}) } } }); } };
  c.look = () => { for (const [k, l] of [...L]) push(k, l); };
  out({ t: 'c', d: { t: 'h', d: { ts: Date.now(), v: '5', h: '127.0.0.1:9000', s: Math.random().toString(36).slice(2) } } });
  c.on('message', (m) => { let s = String(m); if (s === '0') return; if (!parts && /^\d+$/.test(s)) { parts = +s; buf = ''; return; } if (parts) { buf += s; if (--parts) return; s = buf; }
    const o = JSON.parse(s); if (o.t !== 'd') return; const { r, a, b } = o.d, p = b && b.p, key = p + '|' + JSON.stringify(b && b.q || 0);
    if (a === 'auth') { const t = tok(b.cred); if (!t || typeof t === 'string') return ans(r, 'invalid_token', 'bad'); who = t; return ans(r, 'ok', { auth: { uid: t.uid } }); }
    if (a === 'unauth') { who = null; return ans(r, 'ok'); }
    if (a === 'q') { if (!may(p)) return ans(r, 'permission_denied', 'Permission denied'); const l = { p, t: b.t, v: Symbol() }; L.set(key, l); l.v = norm(at(db.root.$value(), p)); out({ t: 'd', d: { a: 'd', b: { p: p.replace(/^\//, ''), d: l.v, ...(b.t ? { t: b.t } : {}) } } }); return ans(r, 'ok'); }
    if (a === 'g') return may(p) ? ans(r, 'ok', norm(at(db.root.$value(), p))) : ans(r, 'permission_denied', 'Permission denied');
    if (a === 'n') { L.delete(key); return ans(r, 'ok'); }
    if (a === 'p' || a === 'm') return act(a, p, b.d, who) ? ans(r, 'ok') : ans(r, 'permission_denied', 'Permission denied');
    if (a === 'o' || a === 'om') { G.set(p, [a === 'om' ? 'm' : 'p', b.d]); return ans(r, 'ok'); }
    if (a === 'oc') { G.delete(p); return ans(r, 'ok'); }
    ans(r, 'ok'); });
  c.on('close', () => { c.look = null; for (const [p, [k, v]] of G) act(k, p, v, who); });
}
