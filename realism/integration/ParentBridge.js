/* ParentBridge — the postMessage contract between PCM Game (brx.js) and Realism. Names/payloads are IDENTICAL to the legacy realism.html:
 *   child -> parent : {rlm:'ready'} · {rlm:'end',res:{win,draw,k,d,dmg,heads,A,B,wep}} · {rlm:'loadout'} · {rlm:'exit'}
 *   parent -> child : {rlm:'start',cfg} · {rlm:'kit',kit} · {rlm:'cfgmode'} · {rlmDev:cmd,arg}
 * Hardening vs. legacy: inbound messages are accepted only from the parent window AND the same origin. */
export class ParentBridge {
  constructor(handlers = {}) {
    this.h = handlers; this.embedded = window.parent !== window;
    this._on = (e) => {
      if (this.embedded && e.source !== window.parent) return;
      if (e.origin !== location.origin && location.protocol !== 'file:') return;
      const d = e.data; if (!d || typeof d !== 'object') return;
      if (d.rlm === 'start' && d.cfg) this.h.start && this.h.start(d.cfg);
      else if (d.rlm === 'kit' && d.kit) this.h.kit && this.h.kit(d.kit);
      else if (d.rlm === 'cfgmode') { /* legacy no-op */ }
      else if (d.rlmDev) this.h.dev && this.h.dev(d.rlmDev, d.arg);
    };
    window.addEventListener('message', this._on);
  }
  _send(m) { try { window.parent.postMessage(m, location.protocol === 'file:' ? '*' : location.origin); } catch (_) {} }
  ready() { this._send({ rlm: 'ready' }); }
  end(res) { this._send({ rlm: 'end', res }); }
  loadout() { if (!this.embedded) return false; this._send({ rlm: 'loadout' }); return true; }
  exit() { this._send({ rlm: 'exit' }); if (!this.embedded) location.reload(); }
  destroy() { window.removeEventListener('message', this._on); }
}
