/* worker.mjs — the match server on Cloudflare (docs/ONLINE_MATCH.md). Two kinds of objects: one Desk for everybody, and one Match for every match, each with a processor of its own, so that a match that is just being built does not make another one stutter. */
import { Desk } from './desk.mjs'; import { Room } from './room.mjs'; import { who, party } from './who.mjs';
const json = (o, s = 200) => new Response(JSON.stringify(o), { status: s, headers: { 'content-type': 'application/json' } }), line = (ws) => ({ send: (t) => { try { ws.send(t); } catch (e) {} }, close: (c, w) => { try { ws.close(c, w); } catch (e) {} } }), post = (stub, p, o) => stub.fetch('https://in' + p, { method: 'POST', body: JSON.stringify(o) }), pair = () => { const [a, b] = Object.values(new WebSocketPair()); b.accept(); return [a, b]; }, HINT = { locationHint: 'apac' };
export class DeskObject {
  constructor(ctx, env) { this.ctx = ctx; this.env = env; const log = (r) => this.log(r); this.desk = new Desk({ now: Date.now, log, party: (q) => party(q.pid, q.tok, env), make: async (id, spec) => { const r = await post(this.match(id), '/make', { id, spec }); if (!r.ok) throw new Error(await r.text()); }, add: async (id, L) => (await (await post(this.match(id), '/add', { L })).json()).ok }); }
  match(id) { return this.env.MATCH.get(this.env.MATCH.idFromName(id), HINT); }
  /* the clock runs only while somebody is here */ wake() { if (!this.timer) this.timer = setInterval(() => { this.desk.run(); if (!this.desk.P.size) { clearInterval(this.timer); this.timer = null; } }, 1000); }
  async log(r) { console.log(JSON.stringify(r)); try { const n = ((await this.ctx.storage.get('n')) || 0) + 1; await this.ctx.storage.put({ n, ['r' + String(n % 1000).padStart(3, '0')]: r }); } catch (e) {} }
  async fetch(q) {
    const u = new URL(q.url); if (u.hostname === 'in') { const o = await q.json(); if (u.pathname === '/report') this.desk.report(o); else await this.log(o); return json({}); } if (u.pathname === '/log') return json([...(await this.ctx.storage.list({ prefix: 'r' })).values()].sort((a, b) => a.at - b.at));
    const [a, b] = pair(), conn = line(b); let me = null, busy = null, shut = false; this.wake(); const late = setTimeout(() => { if (!me) conn.close(4001, 'late'); }, 12000), end = () => { shut = true; clearTimeout(late); if (me) this.desk.bye(me); me = null; }; /* the closing word has to be answered, or the browser waits for it */ b.addEventListener('close', () => { conn.close(1000, ''); end(); }); b.addEventListener('error', end);
    b.addEventListener('message', async (e) => { let m; try { m = JSON.parse(e.data); } catch (x) { return conn.close(4009, 'words'); } if (!me) { if (busy || !m || m.k !== 'hello') return; busy = 1; try { const w = await who(m.tok, this.env); if (shut) return; me = await this.desk.hello({ ...w, tok: m.tok }, conn); if (shut) end(); } catch (x) { conn.send(JSON.stringify({ k: 'no', why: x.k || 'server' })); if (!x.k) console.error(x.stack); conn.close(4001, 'who'); } return; } if (m && m.k === 'tok') { try { const w = await who(m.tok, this.env); if (w.pid === me.pid) me.tok = m.tok; } catch (x) {} return; } this.desk.hear(me, m).catch((x) => console.error(x.stack)); });
    return new Response(null, { status: 101, webSocket: a });
  }
}
export class MatchObject {
  constructor(ctx, env) { this.env = env; this.room = null; } desk() { return this.env.DESK.get(this.env.DESK.idFromName('desk'), HINT); }
  async fetch(q) {
    const u = new URL(q.url); if (u.hostname === 'in') { const o = await q.json(); if (u.pathname === '/add') return json({ ok: !!this.room && this.room.add(o.L) }); if (this.room) return json({}, 409); const x = { now: Date.now, log: (r) => { post(this.desk(), '/row', r).catch(() => {}); }, report: (s) => { post(this.desk(), '/report', s).catch(() => {}); }, close: () => { clearInterval(this.timer); this.room = null; } }; const r = this.room = new Room(o.id, o.spec, x); this.timer = setInterval(() => { try { r.tick(); } catch (e) { console.error(e.stack); x.log({ at: Date.now(), match: o.id, what: 'crash', more: String(e.stack).slice(0, 900) }); r.shut(); } }, 1000 / 30); return json({}); }
    const [a, b] = pair(), conn = line(b); if (!this.room) { conn.send('{"k":"no","why":"over"}'); conn.close(4004, 'over'); } else { const h = this.room.open(conn); b.addEventListener('message', (e) => h.hear(e.data)); b.addEventListener('close', () => { conn.close(1000, ''); h.gone(); }); b.addEventListener('error', h.gone); } return new Response(null, { status: 101, webSocket: a });
  }
}
export default {
  async fetch(q, env) {
    const u = new URL(q.url), p = u.pathname.split('/'), D = () => env.DESK.get(env.DESK.idFromName('desk'), HINT); if (p[1] === 'log') return env.ADMIN && u.searchParams.get('key') === env.ADMIN ? D().fetch(new Request('https://log/log')) : new Response('', { status: 404 }); if (q.headers.get('upgrade') !== 'websocket') return new Response('PCM GAME match server'); const ok = (env.ORIGIN || '').split(',').filter(Boolean); if (ok.length && !ok.includes(q.headers.get('origin') || '')) return new Response('', { status: 403 });
    if (p[1] === 'desk') return D().fetch(new Request('https://out/desk', q)); if (p[1] === 'match' && /^[A-Za-z0-9]{20}$/.test(p[2] || '')) return env.MATCH.get(env.MATCH.idFromName(p[2]), HINT).fetch(new Request('https://out/match', q)); return new Response('', { status: 404 });
  }
};
