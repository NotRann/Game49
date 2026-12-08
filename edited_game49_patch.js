// Patch & enhancements for index_3.html (เกม 49)
(function () {
  // 1. Ensure chart(s) exists if dial(s) is used
  if (typeof window.chart !== "function" && typeof window.dial === "function") {
    window.chart = function (s) {
      if (!window.O || O.chart === "dial") return window.dial(s);
      const w = document.createElement("div");
      w.className = O.chart === "bars" ? "bars" : "nums";
      w.innerHTML = LABELS.map((l, i) => {
        const g = grade(s[i]);
        return O.chart === "bars"
          ? `<div class="br"><span class="bl">${l}</span><span class="bt"><span class="bf" style="--w:${Math.min(100, s[i] / 5 * 100)}%"></span></span><span class="bv"><b class="g ${g[0] === "S" ? "S" : ""}">${g}</b> <span class="n">${s[i].toFixed(1)}</span></span></div>`
          : `<div class="nr"><span class="bl">${l}</span><span class="bv"><b class="g ${g[0] === "S" ? "S" : ""}">${g}</b> <span class="n">${s[i].toFixed(1)}</span></span></div>`;
      }).join("");
      return w;
    };
  }

  // 2. Complete brEvStep cleanly for chem / ghost / flick and event cleanup
  window.brEvStepCompleted = function (B, dt) {
    if (!brEvOn() || !B || !B.ev) return;
    const W = typeof BR_W !== "undefined" ? BR_W : 600;
    const L = B.f.filter(f => f.hp > 0 && !f.bench && !f.off);
    const E = B.ev;
    const k = E.k;
    const ins = (f, o) => Math.hypot(f.x - o.x, f.y - o.y) < o.r + f.r * 0.5;

    if (k === "chem") {
      L.forEach(f => E.obj.forEach(o => {
        if (!ins(f, o)) return;
        if (o.c === "g") f.evMv *= 0.55;
        else if (o.c === "p" && !f.st.inv) f.st.conf = Math.max(f.st.conf || 0, 0.8);
        else if (o.c === "b") brHeal(f, 12 * dt);
      }));
    } else if (k === "ghost") {
      if (!E.tg || E.tg.hp <= 0) E.tg = rgPick(L);
      if (E.tg) {
        const dx = E.tg.x - E.x, dy = E.tg.y - E.y, d = Math.hypot(dx, dy) || 1;
        E.x += dx / d * Math.min(d, 120 * dt);
        E.y += dy / d * Math.min(d, 120 * dt);
        L.forEach(f => {
          if (Math.hypot(f.x - E.x, f.y - E.y) < f.r + 14 && !(f.ghT > B.time) && !f.st.inv) {
            f.ghT = B.time + 2.5;
            f.st.conf = Math.max(f.st.conf || 0, 1.5);
            brPop(f.x, f.y - f.r - 20, "😱", "#e5e7eb", 16);
            const others = L.filter(q => q !== f);
            if (others.length) E.tg = rgPick(others);
          }
        });
      }
    } else if (k === "flick" && E.w <= 0) {
      L.forEach(f => {
        if (!(f.evFl > B.time)) {
          f.evFl = B.time + 4;
          f.st.dmgUp = [0.75, 4];
        }
      });
    }

    if (E.t <= 0) {
      if (k === "doors") {
        B.obs = (B.obs || []).filter(o => !o.evTmp);
      }
      B.ev = null;
    }
  };

  // 3. Add Random Candidate button in header & Compare-current button in action bar
  document.addEventListener("DOMContentLoaded", () => {
    const bar = document.querySelector("header .bar");
    if (bar && !document.getElementById("rndBtn")) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "gear";
      btn.id = "rndBtn";
      btn.title = "สุ่มเลือกผู้สมัคร";
      btn.textContent = "🎲 สุ่มคน";
      btn.onclick = () => {
        if (!Array.isArray(view) || !view.length) return;
        const pick = view[Math.floor(Math.random() * view.length)];
        if (pick && typeof show === "function") show(pick.i, true);
      };
      const gear = document.getElementById("gear");
      if (gear) bar.insertBefore(btn, gear);
      else bar.appendChild(btn);
    }

    const acts = document.querySelector(".acts");
    if (acts && !document.getElementById("actsCmpBtn")) {
      const cb = document.createElement("button");
      cb.type = "button";
      cb.id = "actsCmpBtn";
      cb.textContent = "🆚 เทียบคนนี้";
      cb.onclick = () => {
        const trigger = document.getElementById("cmpBtn");
        if (trigger) trigger.click();
      };
      acts.appendChild(cb);
    }
  });
})();
