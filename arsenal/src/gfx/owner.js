/* Three.js lets a renderer listen at every material, texture and geometry it has drawn, to be told when it is thrown away. The materials all weapons and maps share are never thrown away, so each of them kept every renderer that had ever drawn it, and with it the canvas, its listeners and the whole match. owned(R) notes where R listens and takes all of it back when R is disposed of. */
import { EventDispatcher } from 'three';
let cur = null; const P = EventDispatcher.prototype, add = P.addEventListener;
P.addEventListener = function (t, f) { if (cur && t === 'dispose' && !(this.hasEventListener && this.hasEventListener(t, f))) cur.note(this, f); return add.call(this, t, f); };
export function owned(R) {
  let L = [], cap = 4096; const me = { note(o, f) { if (L.length > cap) { L = L.filter((q) => { const x = q[0].deref(); return x && x.hasEventListener('dispose', q[1]); }); cap = Math.max(4096, L.length * 2); } L.push([new WeakRef(o), f]); } };
  for (const k of ['render', 'compile', 'initTexture', 'initRenderTarget', 'setRenderTarget', 'copyTextureToTexture', 'copyFramebufferToTexture']) { const f = R[k]; if (typeof f !== 'function') continue; R[k] = function (...a) { const was = cur; cur = me; try { return f.apply(R, a); } finally { cur = was; } }; }
  const off = R.dispose; R.dispose = function () { off.call(R); for (const [w, f] of L) { const o = w.deref(); if (o) o.removeEventListener('dispose', f); } L = []; };
  return R;
}
