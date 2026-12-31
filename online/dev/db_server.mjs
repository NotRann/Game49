/* A small stand-in for the Realtime Database, for development and tests only. It answers the same REST calls and decides with the REAL rules file (online/server/database.rules.pcm.json),
   read by targaryen, an independent interpreter of Firebase rules. It keeps everything in memory and believes the unsigned tokens of the Auth emulator, so it must never be reachable from outside.
   With an open network the official emulator can be used instead: npx firebase emulators:start --only auth,database
   Port 9000. Extra doors for tests: POST /__reset · POST /__set {path,value} (as the console would) · POST /__down {on} (the service is away) · GET /__dump */
import { createServer } from 'node:http';
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
const targaryen = createRequire(import.meta.url)('targaryen');
const rules = JSON.parse(readFileSync(new URL('../server/database.rules.pcm.json', import.meta.url)));
const fresh = () => targaryen.database(rules, { pcm: { meta: { open: true } } }, Date.now());
let db = fresh(), down = false, log = [];
const tok = (t) => { if (!t) return null; try { const p = JSON.parse(Buffer.from(t.split('.')[1], 'base64url')); return p.exp * 1000 < Date.now() ? 'old' : { uid: p.sub, token: p }; } catch (e) { return 'bad'; } };
const at = (o, p) => p.split('/').filter(Boolean).reduce((x, k) => (x == null ? null : x[k] ?? null), o);
createServer((q, r) => {
  const u = new URL(q.url, 'http://x'), send = (c, o) => { r.writeHead(c, { 'content-type': 'application/json', 'access-control-allow-origin': '*', 'access-control-allow-headers': '*', 'access-control-allow-methods': '*' }); r.end(JSON.stringify(o)); };
  if (q.method === 'OPTIONS') return send(200, {});
  let b = ''; q.on('data', (d) => (b += d)); q.on('end', () => { try {
    const p = decodeURIComponent(u.pathname);
    if (p === '/__reset') { db = fresh(); down = false; log = []; return send(200, true); }
    if (p === '/__down') { down = JSON.parse(b).on; return send(200, down); }
    if (p === '/__dump') return send(200, { data: db.root.$value(), log });
    if (p === '/__set') { const { path, value } = JSON.parse(b), o = db.root.$value() || {}; const ks = path.split('/').filter(Boolean), l = ks.pop(); let x = o; for (const k of ks) x = x[k] ??= {}; if (value === null) delete x[l]; else x[l] = value; db = targaryen.database(rules, o, Date.now()); return send(200, true); }
    if (down) return q.socket.destroy();
    const path = p.replace(/\.json$/, '') || '/', auth = tok(u.searchParams.get('auth')); if (auth === 'old') return send(401, { error: 'Auth token is expired' }); if (auth === 'bad') return send(401, { error: 'Could not parse auth token.' });
    const d = db.as(auth), now = Date.now(); log.push(q.method + ' ' + path + ' ' + b.length); let x;
    if (q.method === 'GET') { x = d.read(path, { now }); return x.allowed ? send(200, at(db.root.$value(), path)) : send(401, { error: 'Permission denied' }); }
    if (q.method === 'PATCH') x = d.update(path, JSON.parse(b), now); else if (q.method === 'PUT') x = d.write(path, JSON.parse(b), undefined, now); else if (q.method === 'DELETE') x = d.write(path, null, undefined, now); else return send(405, {});
    if (!x.allowed) { if (process.env.WHY) console.log(x.info); return send(401, { error: 'Permission denied' }); }
    /* without the person who wrote: as(null) would keep him */ db = targaryen.database(rules, x.newDatabase.root.$value(), now); send(200, q.method === 'DELETE' ? null : {});
  } catch (e) { send(400, { error: String(e && e.message || e) }); } });
}).listen(9000, '127.0.0.1', () => console.log('dev database on http://127.0.0.1:9000'));
