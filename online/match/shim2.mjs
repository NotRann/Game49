/* js/gunsmith.js asks the page of the operations for a few words about a weapon. The same words, without a page */
const D = globalThis.window.OPX_DATA, by = new Map(D.WP.map((w) => [w[2] + '|' + w[0], w])), wOf = (id) => by.get(id);
const fmOf = (w) => { if (!w || w[2] === 'me') return ''; const X = ((D.SUBS[w[2]] || {})[w[3]] || [0, 0, {}])[2] || {}, b = X.burst || 0; if (X.hyper) return 'HYPERBURST×' + b; if (b) return 'BURST×' + b; return ''; };
globalThis.window.OPS = { plv: () => 55, state: () => null, rankOf: () => ({ r: 1 }), _gs: { ld: () => ({}), prof: () => ({}), mods: () => ({}), wOf, save() {}, isRanged: () => true, roster: () => [], fmOf } };
