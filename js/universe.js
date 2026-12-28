/* universe.js — which of the two universes of PCM a piece of content belongs to. Internal: nothing of this is shown to players and nothing in the game depends on it.
   PCM_ORIGINAL        Brawl and the campaign: class 49, its people, its cards of fate, its stories.
   PCM_REALISM_ARENA   REALISM and ARENA FPS: soldiers, firearms, operations.
   There is no third one. A record that cannot be placed from what is written in the game is not guessed: it is listed under OPEN with the question that has to be answered by the makers.
   A record exists once. Somebody who can be met in both is one record with the universe he comes from and a note where else he appears, never two.
   Rule for every update: say in the patch note which universe it is for — PN_LIST entries take u:'O', 'R' or 'both' (only for the shell round the game). See PCM_UNIVERSES.md; checked by frontend/tests/universe_test.py. */
(function () { 'use strict';
  const G = (n) => { try { return (0, eval)(n); } catch (e) { return undefined; } }, keys = (o) => (o ? Array.isArray(o) ? o.map((x, i) => (x && (x.id || x.k || x.name)) || String(i)) : Object.keys(o) : []), O = 'PCM_ORIGINAL', R = 'PCM_REALISM_ARENA';
  /* kind: [universe, what it is, ids(), where it is written] */
  const KIND = {
    'story': [O, 'the stories Q1 to Q5 and Q6', () => ['q1', 'q2', 'q3', 'q4', 'q5', 'q6'], 'js/core.js, v27.js, q6-src'],
    'person': [O, 'the people of class 49 and their other selves', () => keys(G('BR_K')), 'js/core.js BR_K'],
    'brawl-map': [O, 'arenas of Brawl', () => keys(G('BR_MAPS')), 'js/core.js, js/brarenas*.js, js/brclassics.js'],
    'brawl-skill': [O, 'support skills', () => keys(G('SUP')), 'js/core.js, js/classes.js'],
    'brawl-weapon': [O, 'kinds of Brawl weapons', () => keys(G('BR_WK')), 'js/core.js'],
    'firearm': [R, 'firearms, launchers and melee weapons of the Gunsmith', () => ((G('OPX_DATA') || {}).WP || []).map((w) => w[2] + '|' + w[0]), 'arsenal data'],
    'soldier': [R, 'the soldiers of REALISM, one for each place of the roster', () => (window.RLMID ? RLMID.all().map((q) => q.no + ' ' + q.call + ' ' + q.kit) : []), 'js/rlm_ident.js'],
    'attachment': [R, 'groups of attachments', () => keys((G('OPX_DATA') || {}).A), 'arsenal data'],
    'realism-map': [R, 'maps of REALISM, legacy view from above', () => (G('RLM_MAPLIST') || []).slice(), 'realism_maps.js'],
    'operation': [R, 'operations and their missions, with place and time', () => (window.RLMOPS ? RLMOPS.ids() : []), 'js/rlm_ops.js'],
    'arena-map': [R, 'maps of ARENA FPS', () => (U.arena ? U.arena.maps : []), 'arsenal/src/arena/maps*.js'],
    'arena-gear': [R, 'equipment of ARENA FPS', () => (U.arena ? U.arena.gear : []), 'arsenal/src/arena/gear.js'],
    'arena-streak': [R, 'streak rewards of ARENA FPS', () => (U.arena ? U.arena.streaks : []), 'arsenal/src/arena/streaks*.js'],
  };
  /* what can be started, by engine|action of the launcher */
  const PLAY = { 'realism|qm': R, 'realism|legacy': R, 'realism|cp': R, 'realism|archive': R, 'realism|arsenal': R, 'realism|breach': R, 'arenafps|play': R, 'brawl|hub': O, 'brawl|smash': O, 'brawl|tact': O, 'campaign|story': O, 'campaign|q6': O, 'more|modes': O, 'more|mini': O };
  /* answered by the makers on 26 December 2026 */
  const DECIDED = {
    people: ['The people of class 49 belong to PCM_ORIGINAL, not to REALISM.', O],
    breach: ['Realism: Breach belongs to PCM_REALISM_ARENA.', R],
    cards: ['Card battles, Tower, Roguelite, Commander 49, Attack on Thos belong to PCM_ORIGINAL.', O],
    mini: ['The mini games belong to PCM_ORIGINAL.', O],
    operators: ['REALISM has soldiers of its own names and pictures (js/rlm_ident.js). Class 49 is not in it, not even as guests. ARENA FPS shows plain soldiers with call signs.', R],
    realism: ['REALISM belongs to the timeline of PCM since 28 December 2026: another window into the same world, told through its soldiers and units. It never follows class 49 or the player, retells no event of Brawl or the campaign, and its people stay its own. The two registers below stay, to keep content apart.', R],
    q6: ['Q6 THE DEAD FREQUENCY is canon to the timeline of PCM_ORIGINAL.', O],
  };
  const OPEN = {
    shell: ['Main hub, profile, pass, card collection', 'The frame round both. It belongs to neither and is no universe of its own.', null],
  };
  const U = window.PCM_UNIVERSE = { IDS: [O, R], KIND, PLAY, DECIDED, OPEN, arena: null,
    /* → universe, or '' when it is not known or still open */ of(kind, id) { if (kind === 'play') { const v = PLAY[id]; return !v || v[0] === '?' ? '' : v; } const k = KIND[kind]; return k && (id == null || k[2]().includes(id)) ? k[0] : ''; },
    appears: (kind) => (KIND[kind] ? [KIND[kind][0]] : []),
    /* everything counted; missing: things that can be started and stand nowhere here; twice: the same id twice in one kind */
    audit() { const n = {}, twice = []; for (const k in KIND) { const L = KIND[k][2](); n[k] = { u: KIND[k][0], n: L.length }; const s = new Set(); for (const i of L) { if (s.has(i)) twice.push(k + ':' + i); s.add(i); } } const missing = [], E = window.PCM && PCM.engines; if (E) for (const id of ['realism', 'arenafps', 'brawl', 'campaign', 'more', ...E.list().map((x) => x.id)]) { const e = E.get(id); if (e) for (const a of e.actions || []) if (!(e.id + '|' + a.id in PLAY)) missing.push(e.id + '|' + a.id); } return { n, twice, missing: [...new Set(missing)], open: Object.keys(OPEN) }; } };
})();
