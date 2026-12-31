/* Writes database.rules.pcm.json. node online/server/build_rules.mjs
   The rules ARE the server of accounts, saves and the social part: the browser may ask for anything, only what is allowed here happens. Every sentence of docs/ONLINE_ARCHITECTURE.md and docs/ONLINE_SOCIAL.md about "only" and "never" is a line here, and online/dev/rules_test.mjs attacks it.
   One thing to know: only the .write of a place and the .validate at and below what is written are relied on, never a .validate further up. */
import { writeFileSync } from 'node:fs';
const N = (d) => 'newData' + '.parent()'.repeat(d);/* the database as it would be after the whole write, seen from d steps below /pcm */
const R = (p) => `root.child(${p})`, A = 'auth != null && auth.token.email != null', LIVE = (p) => `${R(`'pcm/players/'+${p}+'/status'`)}.val() === 'active'`;
/* ---------- accounts and saves ---------- */
const own = `${A} && ${R("'pcm/players/'+$pid+'/uid'")}.val() === auth.uid && ${LIVE('$pid')}`, rd = `auth != null && ${R("'pcm/players/'+$pid+'/uid'")}.val() === auth.uid`;
const gone = (d) => `(newData.exists() || !${N(d)}.child('players/'+$pid).exists())`, DOM = '/^(fps|brawl|story|more|shared)$/', no = { '.validate': false };
const base = {
  meta: { '.read': true },
  identity: { $uid: {
    '.read': 'auth != null && auth.uid === $uid',
    '.write': `${A} && auth.uid === $uid && (!data.exists() || (!newData.exists() && ${LIVE('data.val()')} && !${N(2)}.child('players/'+data.val()).exists()))`,
    '.validate': `newData.isString() && newData.val().matches(/^p[a-z0-9]{20}$/) && ${N(2)}.child('players/'+newData.val()+'/uid').val() === $uid` } },
  players: { $pid: {
    '.read': "auth != null && data.child('uid').val() === auth.uid",
    '.write': `${A} && ((!data.exists() && newData.child('uid').val() === auth.uid && !${R("'pcm/identity/'+auth.uid")}.exists()) || (data.child('uid').val() === auth.uid && data.child('status').val() === 'active' && !newData.exists() && !${N(2)}.child('identity/'+auth.uid).exists() && !${N(2)}.child('names/'+data.child('handle').val()).exists()))`,
    '.validate': `newData.hasChildren(['uid','handle','created','status','schema']) && ${N(2)}.child('identity/'+auth.uid).val() === $pid && ${N(2)}.child('names/'+newData.child('handle').val()).val() === $pid && ${N(2)}.child('public/'+$pid).exists()`,
    uid: { '.validate': 'newData.val() === auth.uid' }, handle: { '.validate': 'newData.isString() && newData.val().matches(/^[a-z0-9_]{3,16}$/)' }, created: { '.validate': 'newData.val() === now' }, status: { '.validate': "newData.val() === 'active'" }, schema: { '.validate': 'newData.val() === 1' }, $other: no } },
  names: { $h: {
    '.read': 'auth != null',
    '.write': `${A} && ((!data.exists() && newData.exists()) || (!newData.exists() && ${R("'pcm/players/'+data.val()+'/uid'")}.val() === auth.uid && ${LIVE('data.val()')} && !${N(2)}.child('players/'+data.val()).exists()))`,
    '.validate': `newData.isString() && $h.matches(/^[a-z0-9_]{3,16}$/) && !$h.matches(/^(admin|administrator|moderator|pcm|pcmgame|system|support|official|bot|null|undefined)$/) && ${N(2)}.child('players/'+newData.val()+'/uid').val() === auth.uid && ${N(2)}.child('players/'+newData.val()+'/handle').val() === $h` } },
  public: { $pid: {
    '.read': 'auth != null',
    '.write': `(${A} && !${R("'pcm/players/'+$pid")}.exists() && ${N(2)}.child('players/'+$pid+'/uid').val() === auth.uid) || (${own} && ${gone(2)})`,
    '.validate': "newData.hasChildren(['name','handle','since','changed'])",
    name: { '.validate': 'newData.isString() && newData.val().matches(/^[^<>"\\/\\\\@]{2,20}$/)' }, handle: { '.validate': `newData.val() === ${N(3)}.child('players/'+$pid+'/handle').val()` }, since: { '.validate': `newData.val() === ${N(3)}.child('players/'+$pid+'/created').val()` }, changed: { '.validate': 'newData.val() === now && (!data.exists() || now - data.val() > 30000)' }, $other: no } },
  savemeta: { $pid: { '.read': rd, $dom: {
    '.write': `${own} && ${gone(3)}`,
    '.validate': `$dom.matches(${DOM}) && newData.hasChildren(['rev','at','dev','hash','size']) && ${N(3)}.child('savedata/'+$pid+'/'+$dom).isString()`,
    rev: { '.validate': 'newData.isNumber() && ((!data.exists() && newData.val() === 1) || newData.val() === data.val() + 1)' }, at: { '.validate': 'newData.val() === now && (!data.exists() || now - data.val() > 10000)' }, dev: { '.validate': 'newData.isString() && newData.val().length <= 40' }, hash: { '.validate': 'newData.isString() && newData.val().length <= 40' }, size: { '.validate': `newData.val() === ${N(4)}.child('savedata/'+$pid+'/'+$dom).val().length` }, sum: { '.validate': 'newData.isString() && newData.val().length <= 200' }, $other: no } } },
  savedata: { $pid: { '.read': rd, $dom: { '.write': `${own} && ${gone(3)}`, '.validate': `$dom.matches(${DOM}) && newData.isString() && newData.val().length <= 1500000 && ${N(3)}.child('savemeta/'+$pid+'/'+$dom+'/at').val() === now` } } },
  backups: { $pid: { '.read': rd, $dom: { '.write': `${own} && ${gone(3)}`, '.validate': "newData.hasChildren(['rev','at','data'])",
    rev: { '.validate': `newData.val() === ${R("'pcm/savemeta/'+$pid+'/'+$dom+'/rev'")}.val()` }, at: { '.validate': `newData.val() === ${R("'pcm/savemeta/'+$pid+'/'+$dom+'/at'")}.val()` }, data: { '.validate': `newData.val() === ${R("'pcm/savedata/'+$pid+'/'+$dom")}.val()` }, $other: no } } },
  stats: { $pid: { '.read': 'auth != null' } }, grants: { $pid: { '.read': rd } },
};
/* ---------- friends, presence, parties. me: the player of this login; everything is about players, never about logins ---------- */
const me = `${R("'pcm/identity/'+auth.uid")}.val()`, ok = `${A} && ${LIVE(me)}`, was = (p) => R(`'pcm/social/'+${p}`), will = (d, p) => `${N(d)}.child('social/'+${p})`;
const mine = (v) => ({ '.read': `auth != null && ${v} === ${me}` });
/* a limit per hour that is counted in the same write as the thing it limits */
const count = (d, k) => `${will(d, `'limits/'+${me}+'/${k}/l'`)}.val() === now`;
const pair = (a, b) => `${a}+'/'+${b}`;
const inP = (d, p) => `${N(d)}.child(${p})`;/* inside a party, seen from d steps below it */
const LAST = (d, op, who) => `${inP(d, "'last/at'")}.val() === now && ${inP(d, "'last/who'")}.val() === ${who} && ${inP(d, "'last/op'")}.val().matches(${op})`;
const P = (p) => was(`'parties/'+$id+${p}`), MODE = '/^(fps|brawl|coop|story|cards|more)$/';
const social = {
  requests: { $to: { ...mine('$to'), $from: {
    '.write': `${ok} && (($from === ${me} && $to !== ${me} && !data.exists() && newData.exists() && ${LIVE('$to')} && !${was(`'friends/'+${pair('$to', '$from')}`)}.exists() && !${was(`'requests/'+${pair('$from', '$to')}`)}.exists() && !${was(`'blocks/'+${pair('$to', '$from')}`)}.exists() && !${was(`'blocks/'+${pair('$from', '$to')}`)}.exists() && ${was("'prefs/'+$to+'/req'")}.val() !== 'none' && ${will(4, `'sent/'+${pair('$from', '$to')}`)}.exists() && ${count(4, 'req')}) || (!newData.exists() && ($to === ${me} || $from === ${me}) && !${will(4, `'sent/'+${pair('$from', '$to')}`)}.exists()))`,
    '.validate': 'newData.val() === now' } } },
  sent: { $from: { ...mine('$from'), $to: { '.write': `${ok} && ($from === ${me} || $to === ${me}) && (!data.exists() || !newData.exists()) && newData.exists() === ${will(4, `'requests/'+${pair('$to', '$from')}`)}.exists()`, '.validate': 'newData.val() === now' } } },
  friends: { $a: { ...mine('$a'), $b: {
    '.write': `${ok} && ($a === ${me} || $b === ${me}) && ((!data.exists() && newData.exists() && ${will(4, `'friends/'+${pair('$b', '$a')}`)}.exists() && (($a === ${me} && ${was(`'requests/'+${pair('$a', '$b')}`)}.exists() && !${will(4, `'requests/'+${pair('$a', '$b')}`)}.exists()) || ($b === ${me} && ${was(`'requests/'+${pair('$b', '$a')}`)}.exists() && !${will(4, `'requests/'+${pair('$b', '$a')}`)}.exists()))) || (!newData.exists() && !${will(4, `'friends/'+${pair('$b', '$a')}`)}.exists()))`,
    '.validate': 'newData.val() === now' } } },
  blocks: { $a: { ...mine('$a'), $b: { '.write': `${ok} && $a === ${me} && $b !== ${me} && (!newData.exists() || (!${will(4, `'friends/'+${pair('$a', '$b')}`)}.exists() && !${will(4, `'requests/'+${pair('$a', '$b')}`)}.exists() && !${will(4, `'requests/'+${pair('$b', '$a')}`)}.exists()))`, '.validate': `newData.val() === now && ${R("'pcm/players/'+$b")}.exists()` } } },
  prefs: { $pid: { ...mine('$pid'), '.write': `${ok} && $pid === ${me}`, req: { '.validate': 'newData.val().matches(/^(all|none)$/)' }, inv: { '.validate': 'newData.val().matches(/^(all|friends|none)$/)' }, pres: { '.validate': 'newData.val().matches(/^(friends|none)$/)' }, seen: { '.validate': 'newData.isNumber() && newData.val() <= now' }, $other: no } },
  /* one entry for each open page. The server removes it when the line breaks (onDisconnect), so nobody stays "online" because his browser was closed */
  presence: { $pid: { '.read': `auth != null && ($pid === ${me} || (${was(`'friends/'+$pid+'/'+${me}`)}.exists() && ${was("'prefs/'+$pid+'/pres'")}.val() !== 'none'))`, $c: {
    '.write': `${ok} && $pid === ${me}`, '.validate': "$c.matches(/^c[a-z0-9]{10}$/) && newData.hasChildren(['st','at'])", st: { '.validate': 'newData.val().matches(/^(on|game|match|busy)$/)' }, at: { '.validate': 'newData.val() === now' }, in: { '.validate': `newData.val().matches(${MODE})` }, $other: no } } },
  /* parties. Members change one at a time; `last` names who and how, `n` counts, and all of it has to fit together in one write */
  memberOf: { $pid: { ...mine('$pid'), '.write': `${ok} && $pid === ${me} && (!data.exists() || !${N(3)}.child('social/parties/'+data.val()+'/members/'+$pid).exists() || newData.val() === data.val())`, '.validate': `newData.isString() && ${N(3)}.child('social/parties/'+newData.val()+'/members/'+$pid).exists()` } },
  parties: { $id: {
    '.read': `auth != null && (data.child('members/'+${me}).exists() || ${was(`'invites/'+${me}+'/'+$id`)}.exists())`,
    '.write': `${ok} && ((!data.exists() && newData.child('leader').val() === ${me} && newData.child('n').val() === 1 && newData.child('members/'+${me}).exists() && ${N(3)}.child('social/memberOf/'+${me}).val() === $id) || (!newData.exists() && data.child('leader').val() === ${me}))`,
    '.validate': "$id.matches(/^y[a-z0-9]{14}$/) && newData.hasChildren(['leader','n','cap','created','mode','members','last'])",
    created: { '.validate': 'newData.val() === now || newData.val() === data.val()' },
    leader: { '.write': `${ok} && data.exists() && newData.exists() && ${inP(1, "'members/'+newData.val()")}.exists() && (data.val() === ${me} || (newData.val() === ${me} && ${P(`'/members/'+${me}`)}.exists() && ${P("'/members/'+data.val()+'/off'")}.isNumber() && now - ${P("'/members/'+data.val()+'/off'")}.val() > 60000))`, '.validate': 'newData.isString()' },
    cap: { '.write': `${ok} && newData.exists() && ${P("'/leader'")}.val() === ${me} && newData.val() >= ${P("'/n'")}.val()`, '.validate': 'newData.isNumber() && newData.val() >= 2 && newData.val() <= 8 && newData.val() % 1 === 0' },
    mode: { '.write': `${ok} && newData.exists() && ${P("'/leader'")}.val() === ${me}`, '.validate': `newData.isString() && newData.val().matches(${MODE})` },
    n: { '.write': `${ok} && data.exists() && ((newData.val() === data.val() + 1 && newData.val() <= ${P("'/cap'")}.val() && ${LAST(1, '/^join$/', me)} && !${P(`'/members/'+${me}`)}.exists() && ${inP(1, `'members/'+${me}`)}.exists()) || (newData.val() === data.val() - 1 && newData.val() >= 1 && ${inP(1, "'last/at'")}.val() === now && ${P("'/members/'+" + inP(1, "'last/who'") + '.val()')}.exists() && !${inP(1, "'members/'+" + inP(1, "'last/who'") + '.val()')}.exists()))`, '.validate': 'newData.isNumber()' },
    last: { '.write': `${ok} && newData.exists() && (${P(`'/members/'+${me}`)}.exists() || ${inP(1, `'members/'+${me}`)}.exists())`, '.validate': "newData.hasChildren(['op','who','by','at'])", op: { '.validate': 'newData.val().matches(/^(new|join|leave|kick|stale|lead)$/)' }, who: { '.validate': 'newData.isString() && newData.val().length < 24' }, by: { '.validate': `newData.val() === ${me}` }, at: { '.validate': 'newData.val() === now' }, $other: no },
    members: { $p: {
      '.write': `${ok} && ((!data.exists() && newData.exists() && $p === ${me} && ${P("'/n'")}.exists() && now - ${was(`'invites/'+${me}+'/'+$id+'/at'`)}.val() < 900000 && !${was(`'blocks/'+${P("'/leader'")}.val()+'/'+${me}`)}.exists() && ${LAST(2, '/^join$/', '$p')} && ${inP(2, "'n'")}.val() === ${P("'/n'")}.val() + 1 && ${N(5)}.child('social/memberOf/'+${me}).val() === $id) || (data.exists() && !newData.exists() && ${P(`'/members/'+${me}`)}.exists() && ${inP(2, "'n'")}.val() === ${P("'/n'")}.val() - 1 && ${inP(2, "'leader'")}.val() !== $p && (($p === ${me} && ${LAST(2, '/^leave$/', '$p')}) || (${P("'/leader'")}.val() === ${me} && ${LAST(2, '/^kick$/', '$p')}) || (data.child('off').isNumber() && now - data.child('off').val() > 600000 && ${LAST(2, '/^stale$/', '$p')}))))`,
      '.validate': `newData.hasChildren(['at']) && (data.exists() || $p === ${me})`,
      at: { '.validate': 'newData.val() === now || newData.val() === data.val()' },
      off: { '.write': `${ok} && $p === ${me} && data.parent().exists()`, '.validate': 'newData.val() === now || newData.val() === data.val()' },
      ready: { '.write': `${ok} && $p === ${me} && data.parent().exists()`, '.validate': `newData.val() === ${inP(3, "'mode'")}.val() || newData.val() === data.val()` }, $other: no } }, $other: no } },
  invites: { $to: { ...mine('$to'), $id: {
    '.write': `${ok} && ((newData.exists() && ${was(`'parties/'+$id+'/members/'+${me}`)}.exists() && !${was("'parties/'+$id+'/members/'+$to")}.exists() && ${LIVE('$to')} && !${was(`'blocks/'+$to+'/'+${me}`)}.exists() && !${was(`'blocks/'+${me}+'/'+$to`)}.exists() && (${was("'prefs/'+$to+'/inv'")}.val() === 'all' || (${was("'prefs/'+$to+'/inv'")}.val() !== 'none' && ${was(`'friends/'+$to+'/'+${me}`)}.exists())) && (!data.exists() || now - data.child('at').val() > 60000) && ${count(4, 'inv')}) || (!newData.exists() && ($to === ${me} || data.child('from').val() === ${me})))`,
    '.validate': "newData.hasChildren(['from','at'])", from: { '.validate': `newData.val() === ${me}` }, at: { '.validate': 'newData.val() === now' }, $other: no } } },
  /* what somebody did that concerns another. It can be written only in the same breath as the deed itself, so it cannot be made up */
  notes: { $to: { ...mine('$to'), $n: {
    '.write': `${ok} && ((!newData.exists() && $to === ${me}) || (newData.exists() && $to !== ${me} && newData.child('from').val() === ${me} && $n === newData.child('k').val()+'_'+${me} && ((newData.child('k').val() === 'acc' && !${was(`'friends/'+$to+'/'+${me}`)}.exists() && ${will(4, `'friends/'+$to+'/'+${me}`)}.exists()) || (newData.child('k').val() === 'kick' && ${was("'parties/'+newData.child('x').val()+'/leader'")}.val() === ${me} && ${was("'parties/'+newData.child('x').val()+'/members/'+$to")}.exists() && !${will(4, "'parties/'+newData.child('x').val()+'/members/'+$to")}.exists()) || (newData.child('k').val() === 'lead' && ${was("'parties/'+newData.child('x').val()+'/leader'")}.val() === ${me} && ${will(4, "'parties/'+newData.child('x').val()+'/leader'")}.val() === $to))))`,
    '.validate': "newData.hasChildren(['k','from','at'])", k: { '.validate': 'newData.isString()' }, from: { '.validate': 'newData.isString()' }, at: { '.validate': 'newData.val() === now' }, x: { '.validate': 'newData.isString() && newData.val().length < 24' }, $other: no } } },
  /* only somebody one really was in a party with. Matches are added by the match server */
  recent: { $pid: { ...mine('$pid'), $o: { '.write': `${ok} && $pid === ${me} && (!newData.exists() || ($o !== ${me} && ${was("'parties/'+newData.child('x').val()+'/members/'+" + me)}.exists() && ${was("'parties/'+newData.child('x').val()+'/members/'+$o")}.exists()))`, '.validate': "newData.hasChildren(['at','k','x'])", at: { '.validate': 'newData.val() === now' }, k: { '.validate': "newData.val() === 'party'" }, x: { '.validate': 'newData.isString()' }, $other: no } } },
  /* read in the console by the owner of the game. Nothing happens by itself */
  reports: { $who: { $by: { '.write': `${ok} && $by === ${me} && $who !== ${me} && newData.exists() && ${R("'pcm/players/'+$who")}.exists() && (!data.exists() || now - data.child('at').val() > 86400000) && ${count(4, 'rep')}`, '.validate': "newData.hasChildren(['cat','at'])", cat: { '.validate': 'newData.val().matches(/^(abuse|name|cheat|spam|other)$/)' }, text: { '.validate': 'newData.isString() && newData.val().length <= 300' }, at: { '.validate': 'newData.val() === now' }, $other: no } } },
  limits: { $pid: { ...mine('$pid'), $k: { '.write': `${ok} && $pid === ${me} && (newData.exists() || !${N(4)}.child('players/'+$pid).exists())`, '.validate': "$k.matches(/^(req|inv|rep)$/) && newData.hasChildren(['t','n','l']) && newData.child('l').val() === now && ((data.exists() && now - data.child('t').val() < 3600000 && newData.child('t').val() === data.child('t').val() && newData.child('n').val() === data.child('n').val() + 1) || ((!data.exists() || now - data.child('t').val() >= 3600000) && newData.child('t').val() === now && newData.child('n').val() === 1)) && (newData.child('n').val() <= 5 || ($k !== 'rep' && newData.child('n').val() <= 20) || ($k === 'inv' && newData.child('n').val() <= 40))" } } },
};
/* an account that is deleted takes its own social records with it; what stands in the lists of others is removed by the ordinary rules before that */
writeFileSync(new URL('./database.rules.pcm.json', import.meta.url), JSON.stringify({ rules: { pcm: { ...base, social } } }, null, 1) + '\n');
