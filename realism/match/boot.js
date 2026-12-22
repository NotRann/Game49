/* Phaser runtime bootstrap. The simulation (native/index.js) has already run; this creates the one Phaser game that draws it, takes input and plays sound.
 * Flag: ?diag=1 (input diagnostics). */
import { RES } from './UIKit.js';
const Q = new URLSearchParams(location.search), V = new URL(import.meta.url).search, imp = (f) => import('./' + f + V), S = window.RLM_SIM;
const fail = (why) => {                                                                       // never a black screen: say what happened and offer the way back
  console.error('realism phaser boot', why); const d = document.createElement('div'); d.id = 'rlmFail'; d.style.cssText = 'position:fixed;inset:0;z-index:99;background:#0b0e11;color:#e9edf0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;padding:24px;text-align:center;font:16px/1.5 Kanit,system-ui,sans-serif';
  d.innerHTML = '<b>เปิดเอนจิน Phaser ไม่สำเร็จ</b><span>กลับไปใช้เอนจินเดิมได้ แมตช์และเซฟไม่หาย</span><button style="min-height:48px;padding:0 22px;border:0;background:#f2a93b;color:#14100a;font:inherit;font-weight:700">ใช้เอนจินเดิม</button>';
  d.querySelector('button').onclick = () => { try { localStorage.setItem('rlmRuntime', 'legacy'); } catch (e) { } if (parent !== window) parent.postMessage({ rlm: 'exit' }, '*'); else location.href = '../realism.html'; }; document.body.appendChild(d);
};
/* sharpness: up to 2 canvas pixels per CSS pixel; 1 when the device is slow or low quality was chosen */
let slow = 0; try { slow = localStorage.getItem('rlm_fxq') === 'low' || localStorage.getItem('perf') === '1' ? 1 : 0; } catch (e) { } S.lowFx = !!slow;
const density = () => (slow ? 1 : Math.min(2, Math.max(1, devicePixelRatio || 1)));
(async () => {
  if (window.__rlmPhaser) return;                                                             // never two Phaser instances
  if (!S || !window.Phaser) return fail('simulation or Phaser missing');
  try {
    const mods = await Promise.all(['MatchScene', 'NightScene', 'InputScene', 'HudScene', 'TouchScene', 'MenuScene'].map((n) => imp(n + '.js').then((m) => m[n]))); await import('../audio/AudioSystem.js' + V);
    S.on('deploy', () => window.RLM_AUDIO.unlock());
    const box = document.getElementById('phaser'), dim = () => [Math.max(1, box.clientWidth || innerWidth), Math.max(1, box.clientHeight || innerHeight)]; RES.k = density(); let [w, h] = dim(); S.size(w, h);
    const game = window.__rlmPhaser = new Phaser.Game({
      type: Phaser.AUTO, parent: 'phaser', backgroundColor: '#080a0d', scale: { mode: Phaser.Scale.NONE, width: Math.round(w * RES.k), height: Math.round(h * RES.k), zoom: 1 / RES.k },
      render: { antialias: true, powerPreference: 'high-performance' }, input: { mouse: { preventDefaultDown: false, preventDefaultUp: false, preventDefaultMove: false, preventDefaultWheel: false }, touch: true, keyboard: true, activePointers: 6, windowEvents: true },
      audio: { noAudio: true }, fps: { target: 60, smoothStep: false }, scene: mods,
    });
    const fit = () => { [w, h] = dim(); RES.k = density(); S.size(w, h); game.scale.setZoom(1 / RES.k); game.scale.resize(Math.round(w * RES.k), Math.round(h * RES.k)); game.scale.refresh(); };
    addEventListener('resize', fit); addEventListener('orientationchange', () => { setTimeout(fit, 120); setTimeout(fit, 450); }); if (window.visualViewport) visualViewport.addEventListener('resize', fit);
    S.on('slow', () => { if (!slow) { slow = 1; S.lowFx = true; fit(); } });                  // two seconds under 36 fps: drop sharpness and weather, never rules
    if (Q.get('diag') === '1') imp('InputDiag.js');
  } catch (e) { fail(e); }
})();
