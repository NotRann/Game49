// Enemy actor: patrol -> suspect -> investigate -> alert -> search, with vision cone, hearing, pistol/melee behaviour.
import { T } from '../data/m01.js';
const TAU = Math.PI * 2;
export const angDiff = (a, b) => { let d = (a - b) % TAU; if (d > Math.PI) d -= TAU; if (d < -Math.PI) d += TAU; return d; };
const turn = (a, to, max) => { const d = angDiff(to, a); return Math.abs(d) <= max ? to : a + Math.sign(d) * max; };
const pick = (a) => a[Math.floor(Math.random() * a.length)];
export class Enemy {
  constructor(scene, def, tilePx = 16) {
    this.scene = scene; this.def = def; this.id = def.id; this.kind = def.kind; this.wpn = def.wpn; this.hp = def.hp; this.maxHp = def.hp; this.t = tilePx;
    const r = def.route || [def.at]; this.route = r.map(p => ({ x: p[0] * tilePx, y: p[1] * tilePx })); this.x = this.route[0].x; this.y = this.route[0].y;
    this.ang = def.face ?? 0; this.state = 'patrol'; this.sus = 0; this.ri = 0; this.wait = 0; this.cd = 1; this.lostT = 0; this.path = null; this.pathT = 0; this.target = null; this.lastKnown = null;
    this.alive = true; this.ko = false; this.walk = 0; this.barkT = 0; this.sweep = 0; this.everAlerted = false; this.speed = def.kind === 'custodian' ? 34 : 40; this.noticed = false; this.stunT = 0;
    this.sprite = scene.add.sprite(this.x, this.y, 'chars', `${this.kind}_${this.wpn}_idle`).setDepth(5);
    if (def.alerted) { this.everAlerted = true; this.toAlert(scene.player.x, scene.player.y, true); }
  }
  get down() { return !this.alive || this.ko; }
  bark(type) { if (this.barkT > 0) return; this.barkT = 2.2; this.scene.floatText(this.x, this.y - 14, pick(T.bark[type])); }
  toAlert(px, py, silent = false) {
    if (this.down) return; if (this.state !== 'alert') { this.state = 'alert'; this.lostT = 0; this.path = null; if (!this.everAlerted) { this.everAlerted = true; this.scene.onEnemyAlerted(this); } if (!silent) { this.bark('alert'); this.scene.snd.play('alert', { volume: .5 }); } }
    this.lastKnown = { x: px, y: py }; this.sus = 1;
  }
  hear(x, y, radius) {
    if (this.down || !this.scene.world.hears(x, y, radius, this.x, this.y)) return;
    if (radius >= 200) { this.toAlert(x, y); return; }          // gunshot: everyone in earshot comes running
    if (this.state === 'alert') { this.lastKnown = { x, y }; return; }
    this.state = 'investigate'; this.target = { x, y }; this.path = null; this.sus = Math.max(this.sus, .45); this.wait = 0; this.bark('suspect');
  }
  hurt(dmg, srcAng) {
    if (this.down) return; this.hp -= dmg; this.scene.snd.play('hit', { volume: .6 }); this.barkT = 0; this.bark('hurt'); this.stunT = .18;
    if (this.hp <= 0) { this.die(); return; }
    this.toAlert(this.scene.player.x, this.scene.player.y);
  }
  die(ko = false) {
    if (this.down) return; this.alive = !ko ? false : true; this.ko = ko; this.state = ko ? 'ko' : 'dead'; this.sprite.setTexture('chars', `${this.kind}_dead`).setDepth(2).setRotation(this.ang);
    if (!ko) { this.scene.add.image(this.x, this.y, 'props', 'blood').setDepth(1).setRotation(Math.random() * 6); this.scene.onEnemyKilled(this); }
    else this.scene.onEnemyKO(this);
    if (this.def.drop) this.scene.dropItem(this.def.drop, this.x, this.y);
  }
  followPath(tx, ty, spd, dt) {
    const w = this.scene.world; this.pathT -= dt;
    if (!this.path || this.pathT <= 0) { this.path = w.path(this.x, this.y, tx, ty) || [{ x: tx, y: ty }]; this.pathT = .45; }
    while (this.path.length && Math.hypot(this.path[0].x - this.x, this.path[0].y - this.y) < 5) this.path.shift();
    const n = this.path[0] || { x: tx, y: ty }; const a = Math.atan2(n.y - this.y, n.x - this.x);
    this.ang = turn(this.ang, a, 7 * dt); const mx = Math.cos(a) * spd * dt, my = Math.sin(a) * spd * dt; w.move(this, mx, my, 5); this.walk += spd * dt;
    return Math.hypot(tx - this.x, ty - this.y);
  }
  update(dt) {
    const sc = this.scene, P = sc.player, w = sc.world; this.barkT -= dt; this.cd -= dt;
    if (this.down) return;
    if (this.stunT > 0) { this.stunT -= dt; this.draw('idle'); return; }
    sc.openDoorsNear(this);
    // ---- senses
    const dx = P.x - this.x, dy = P.y - this.y, d = Math.hypot(dx, dy), toP = Math.atan2(dy, dx), alertMode = this.state === 'alert';
    const range = (alertMode ? 190 : 125) * (P.sneak ? .62 : 1), half = alertMode ? 1.15 : .6;
    const sees = P.hp > 0 && !sc.hidden && ((d < 24 && w.los(this.x, this.y, P.x, P.y)) || (d < range && Math.abs(angDiff(toP, this.ang)) < half && w.los(this.x, this.y, P.x, P.y)));
    this.sees = sees;
    if (sees) { this.sus = Math.min(1, this.sus + dt * (1.5 * (1.25 - d / range))); this.lastKnown = { x: P.x, y: P.y }; this.lostT = 0; if (this.sus >= 1) this.toAlert(P.x, P.y); }
    else { this.lostT += dt; if (!alertMode) this.sus = Math.max(0, this.sus - .16 * dt); }
    // bodies
    if (!alertMode) for (const e of sc.enemies) if (e !== this && e.down && !e.noticed && Math.hypot(e.x - this.x, e.y - this.y) < 100 && Math.abs(angDiff(Math.atan2(e.y - this.y, e.x - this.x), this.ang)) < .9 && w.los(this.x, this.y, e.x, e.y)) { e.noticed = true; this.state = 'investigate'; this.target = { x: e.x, y: e.y }; this.sus = Math.max(this.sus, .6); this.path = null; this.bark('suspect'); sc.hud.toast('A guard found a body', 1600); }
    // ---- state machine
    let pose = 'idle';
    if (this.state === 'patrol' || this.state === 'suspect') {
      if (this.sus > .3 && this.lastKnown) { this.state = 'suspect'; this.ang = turn(this.ang, Math.atan2(this.lastKnown.y - this.y, this.lastKnown.x - this.x), 5 * dt); if (this.sus > .3 && !this.barked) { this.bark('suspect'); this.barked = true; } }
      else { this.state = 'patrol'; this.barked = false; pose = this.doPatrol(dt); }
    } else if (this.state === 'investigate') {
      const rem = this.followPath(this.target.x, this.target.y, 52, dt); pose = 'w';
      if (rem < 10) { this.wait += dt; pose = 'idle'; this.ang += Math.sin(this.wait * 3) * dt * 2; if (this.wait > 2.6) { this.state = 'patrol'; this.wait = 0; this.sus = Math.min(this.sus, .3); } }
    } else if (this.state === 'alert') {
      pose = this.doAlert(dt, sees, d, toP);
      if (!sees && this.lostT > 7) { this.state = 'search'; this.wait = 0; this.path = null; this.bark('search'); }
    } else if (this.state === 'search') {
      const rem = this.followPath(this.lastKnown.x, this.lastKnown.y, 50, dt); pose = 'w';
      if (rem < 10) { this.wait += dt; pose = 'idle'; this.ang += Math.sin(this.wait * 2.4) * dt * 2.6; if (this.wait > 4.5) { this.state = 'patrol'; this.sus = 0; this.wait = 0; } }
      if (sees && this.sus > .5) this.toAlert(P.x, P.y);
    }
    this.draw(pose);
  }
  doPatrol(dt) {
    const r = this.route;
    if (r.length === 1) { if (this.def.scan) { this.sweep += dt; this.ang = (this.def.face || 0) + Math.sin(this.sweep * .8) * .9; } return 'idle'; }
    if (this.wait > 0) { this.wait -= dt; this.ang += Math.sin(this.wait * 2) * dt * .8; return 'idle'; }
    const p = r[this.ri], rem = this.followPath(p.x, p.y, this.speed, dt);
    if (rem < 6) { this.ri = (this.ri + 1) % r.length; this.wait = this.def.wait ?? .7; this.path = null; }
    return 'w';
  }
  doAlert(dt, sees, d, toP) {
    const P = this.scene.player; const tgt = sees ? P : this.lastKnown; this.target = tgt;
    if (this.wpn === 'pistol') {
      if (sees && d < 175) {
        this.ang = turn(this.ang, toP, 8 * dt);
        if (this.cd <= 0 && Math.abs(angDiff(toP, this.ang)) < .25) { this.cd = 1.05 + Math.random() * .4; this.scene.enemyShoot(this, toP + (Math.random() - .5) * (.1 + d / 900)); return 'fire'; }
        return this.cd > .95 ? 'fire' : 'idle';
      }
      this.followPath(tgt.x, tgt.y, 58, dt); return 'w';
    }
    // melee types close in
    if (sees && d < 20) { this.ang = turn(this.ang, toP, 9 * dt); if (this.cd <= 0) { this.cd = .9; this.scene.enemyMelee(this); return 'atk'; } return this.cd > .75 ? 'atk' : 'idle'; }
    this.followPath(tgt.x, tgt.y, this.kind === 'custodian' ? 56 : 66, dt); return 'w';
  }
  draw(pose) {
    const s = this.sprite; s.setPosition(this.x, this.y).setRotation(this.ang);
    let f = pose; if (pose === 'w') f = (Math.floor(this.walk / 7) % 2) ? 'w1' : 'w2'; if (pose === 'fire' && this.wpn !== 'pistol') f = 'idle'; if (pose === 'atk' && this.wpn === 'pistol') f = 'idle';
    s.setFrame(`${this.kind}_${this.wpn}_${f}`);
  }
}
