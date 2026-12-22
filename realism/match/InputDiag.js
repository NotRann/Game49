/* Input diagnostics (developers only: ?diag=1 on play.html, or open the game with ?rlmdiag=1). Never loaded otherwise.
 * The verdict line names the first broken link: 1 touch not detected · 2 touch layer not running · 3 no pointer events · 4 input state not updated · 5 simulation not consuming. */
const S = window.RLM_SIM, el = document.createElement('pre'); el.id = 'rlmDiag';
el.style.cssText = 'position:fixed;left:50%;top:calc(52px + env(safe-area-inset-top,0px));transform:translateX(-50%);z-index:60;margin:0;padding:6px 9px;background:#000c;color:#9fe8b0;font:11px/1.35 ui-monospace,Menlo,monospace;pointer-events:none;white-space:pre;border:1px solid #4a6'; document.body.appendChild(el);
let raw = 0, top = '', lastN = 0, simHz = 0, t0 = performance.now(); addEventListener('touchstart', (e) => { raw++; const t = e.changedTouches[0], x = document.elementFromPoint(t.clientX, t.clientY); top = x ? (x.id || x.tagName).toString().slice(0, 14) : '-'; }, { capture: true, passive: true });
const f = (n) => (n || 0).toFixed(2), yes = (b) => (b ? 'yes' : 'NO');
export const read = () => {
  const T = S.TOUCH, H = window.__rlmTouch, C = H ? [...H.claims.values()].map((c) => c.k) : [], G = S.G, on = !!(H && H.scene.isActive()), play = !!(G && S.play());
  const moved = C.includes('stick') && H && [...H.claims.values()].some((c) => c.k === 'stick' && (c.dx || c.dy)), fire = C.includes('fire'), wrote = (!moved || T.mx || T.my) && (!fire || T.fire), used = simHz > 0 && (!moved || Math.abs((T.sx || 0) - T.mx) + Math.abs((T.sy || 0) - T.my) < .02) && (!fire || T.sf);
  const v = !S.touch ? '1 TOUCH NOT DETECTED' : !on ? '2 TOUCH LAYER NOT RUNNING' : raw && !H.stat.down ? '3 POINTER EVENTS NOT RECEIVED (over: ' + top + ')' : !wrote ? '4 INPUT STATE NOT UPDATED' : play && !used && !(G.p && G.p.dead) ? '5 SIMULATION NOT CONSUMING' : raw ? 'OK' : 'waiting for a touch'; return { v, C, T, H, on, play };
};
const draw = () => {
  const n = performance.now(); if (n - t0 > 500) { const T = S.TOUCH; simHz = Math.round(((T.sn || 0) - lastN) * 1000 / (n - t0)); lastN = T.sn || 0; t0 = n; } const { v, C, T, H, on, play } = read();
  el.textContent = `${v}\ntouch ${yes(S.touch)} pts ${navigator.maxTouchPoints || 0}  runtime phaser ${Phaser.VERSION}  layer ${yes(on)}  play ${yes(play)}\nraw ${raw} down ${H ? H.stat.down : 0} up ${H ? H.stat.up : 0} lost ${H ? H.stat.lost : 0} resets ${T.resets || 0}  fingers ${C.length} [${C.join(' ')}]\nmove ${f(T.mx)},${f(T.my)}  aim ${T.drag ? f(T.ax) + ',' + f(T.ay) : '-'}  fire ${T.fire}  last ${H ? H.stat.last : ''} on ${top}\nsim  ${f(T.sx)},${f(T.sy)}  fire ${T.sf || 0}  ${simHz}/s`; el.style.color = v === 'OK' || v[0] === 'w' ? '#9fe8b0' : '#ff9d8f'; setTimeout(draw, 100);
}; draw(); window.__rlmDiag = read;
