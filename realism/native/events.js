/* Realism native simulation: event channel. Rule systems announce what happened; sound, HUD and painters listen.
   Delivery is immediate and in order, so listeners run exactly where the old direct calls did. */

const L = Object.create(null);
export function on(type, fn) { (L[type] = L[type] || []).push(fn); }
export function emit(type, ...a) { const l = L[type]; if (l) for (let i = 0; i < l.length; i++) l[i](...a); }
