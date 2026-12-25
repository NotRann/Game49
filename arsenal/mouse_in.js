/* mouse_in.js — mouse reports of a match. A gaming mouse sends 1,000 to 8,000 of them a second, and a browser may hand over every single one: if each does work, there is no time left to draw and frames are skipped.
   So a report is only added up here, and what came together is used once: right before the next picture, or at once when a button goes down (the shot must leave where the player aims now).
   While the pointer is held by the game nothing else on the page hears the reports either: the menus behind it have listeners of their own. */
export function mouseIn(x) { /* x: on() → is the mouse steering now · fix(dx, dy) → one report, false ones taken out · use(dx, dy) → turn the view */
  let sx = 0, sy = 0, n = 0, most = 0, all = 0;
  const got = (e) => { if (!x.on()) return; e.stopImmediatePropagation(); if (e.type !== 'mousemove') return; const q = x.fix(e.movementX || 0, e.movementY || 0); sx += q[0]; sy += q[1]; n++; all++; };
  const T = ['mousemove', 'pointermove', 'pointerrawupdate']; for (const t of T.slice(0, 2)) window.addEventListener(t, got, { capture: true, passive: true });
  return { flush() { if (!n) return; const a = sx, b = sy; if (n > most) most = n; sx = sy = n = 0; if (a || b) x.use(a, b); }, drop() { sx = sy = n = 0; }, close() { for (const t of T.slice(0, 2)) window.removeEventListener(t, got, { capture: true }); }, stat: () => ({ wait: n, most, all }) };
}
