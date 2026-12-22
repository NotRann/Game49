/* Phaser runtime bootstrap. Order matters: simulation ready → scenes imported → game created. Scenes read window.RLM_SIM when they are evaluated,
 * so they are imported only after it exists. Flags: ?tc=dom (old DOM buttons), ?hud=phaser, ?menu=phaser, ?audio=v2, ?diag=1 (input diagnostics). */
const Q = new URLSearchParams(location.search), V = new URL(import.meta.url).search, imp = (f) => import('./' + f + V);
const fail = (why) => {                                                                       // never a black screen: say what happened and offer the way back
  console.error('realism phaser boot', why); const d = document.createElement('div'); d.id = 'rlmFail'; d.style.cssText = 'position:fixed;inset:0;z-index:99;background:#0b0e11;color:#e9edf0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;padding:24px;text-align:center;font:16px/1.5 Kanit,system-ui,sans-serif';
  d.innerHTML = '<b>เปิดเอนจิน Phaser ไม่สำเร็จ</b><span>กลับไปใช้เอนจินเดิมได้ แมตช์และเซฟไม่หาย</span><button style="min-height:48px;padding:0 22px;border:0;background:#f2a93b;color:#14100a;font:inherit;font-weight:700">ใช้เอนจินเดิม</button>';
  d.querySelector('button').onclick = () => { try { localStorage.setItem('rlmRuntime', ''); } catch (e) { } if (parent !== window) parent.postMessage({ rlm: 'exit' }, location.origin); else location.href = '../realism.html'; }; document.body.appendChild(d);
};
const simReady = async () => { for (let i = 0; i < 200; i++) { if (window.RLM_SIM && window.__rlm && window.Phaser) return true; await new Promise((r) => setTimeout(r, 50)); } return false; };
(async () => {
  if (window.__rlmPhaser) return;                                                             // never two Phaser instances
  if (!await simReady()) return fail('simulation not ready');
  const S = window.RLM_SIM, PHUD = Q.get('hud') === 'phaser', PMENU = Q.get('menu') === 'phaser', DOMTC = Q.get('tc') === 'dom';
  try {
    const [m, n, inp, t, h, me] = await Promise.all([imp('MatchScene.js'), imp('NightScene.js'), imp('InputScene.js'), DOMTC ? null : imp('TouchScene.js'), PHUD ? imp('HudScene.js') : null, PMENU ? imp('MenuScene.js') : null]);
    if (PHUD) document.body.classList.add('phud'); if (PMENU) document.body.classList.add('pmenu');
    if (Q.get('audio') === 'v2') import('../audio/AudioSystem.js').then(() => { window.RLM_AUDIO.on = true; });
    // the touch layer always exists; it is awake only while the simulation is in touch mode, so a finger on a hybrid laptop works without a reload
    const mode = () => document.body.classList.toggle('ptouch', !DOMTC && !!S.touch); mode(); addEventListener('rlm-touchmode', mode);
    window.__rlmPhaser = new Phaser.Game({
      type: Phaser.AUTO, parent: 'phaser', backgroundColor: '#080a0d', scale: { mode: Phaser.Scale.RESIZE, width: '100%', height: '100%' },
      render: { antialias: true, powerPreference: 'high-performance' }, input: { mouse: { preventDefaultDown: false, preventDefaultUp: false, preventDefaultMove: false, preventDefaultWheel: false }, touch: true, keyboard: true, activePointers: 6, windowEvents: true },
      physics: { default: 'arcade' }, fps: { target: 60, smoothStep: false }, scene: [m.MatchScene, n.NightScene, inp.InputScene, h && h.HudScene, t && t.TouchScene, me && me.MenuScene].filter(Boolean),
    });
    const fix = () => { try { window.__rlmPhaser.scale.refresh(); } catch (e) { } }; addEventListener('orientationchange', () => { setTimeout(fix, 120); setTimeout(fix, 450); }); if (window.visualViewport) visualViewport.addEventListener('resize', fix);
    if (Q.get('diag') === '1') imp('InputDiag.js');
  } catch (e) { fail(e); }
})();
