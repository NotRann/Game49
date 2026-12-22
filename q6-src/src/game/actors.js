// Enemy actor: patrol -> suspect -> investigate -> alert -> search, vision cone, hearing, gun/melee behaviour.
// Combat v2 (scene.v2 === true, i.e. the mission engine Level): lethal hit model (see engine/combat.js), the delayed_fatality reaction,
// strafing / cover / flanking / reaction time, wounded behaviour. Mission 01 (its own scene) keeps the original behaviour (scene.v2 undefined).
import { T } from '../data/m01.js';
import { LETHAL_HP, EXPOSED_MULT, ARMOR_FIRST_HIT, DYING, isAware, gunOf, meleeOf, sprOf } from '../engine/combat.js';
const TAU = Math.PI * 2;
export const angDiff = (a, b) => { let d = (a - b) % TAU; if (d > Math.PI) d -= TAU; if (d < -Math.PI) d += TAU; return d; };
const turn = (a, to, max) => { const d = angDiff(to, a); return Math.abs(d) <= max ? to : a + Math.sign(d) * max; };
const pick = (a) => a[Math.floor(Math.random() * a.length)];
const rnd = (r) => r[0] + Math.random() * (r[1] - r[0]);
export class Enemy {
  constructor(scene, def, tilePx = 16) {
    this.scene = scene; this.def = def; this.id = def.id; this.kind = def.kind; this.wpn = def.wpn; this.hp = def.hp; this.maxHp = def.hp; this.t = tilePx; this.v2 = !!scene.v2;
    const r = def.route || [def.at]; this.route = r.map(p => ({ x: p[0] * tilePx, y: p[1] * tilePx })); this.x = this.route[0].x; this.y = this.route[0].y;
    this.ang = def.face ?? 0; this.state = 'patrol'; this.sus = 0; this.ri = 0; this.wait = 0; this.cd = 1; this.lostT = 0; this.path = null; this.pathT = 0; this.target = null; this.lastKnown = null;
    this.alive = true; this.ko = false; this.walk = 0; this.barkT = 0; this.sweep = 0; this.everAlerted = false; this.speed = def.kind === 'custodian' ? 34 : 40; this.noticed = false; this.stunT = 0;
    // ---- combat v2 state
    this.gun = gunOf(this.wpn); this.mel = meleeOf(this.wpn); this.armorOn = false; this.wounded = false; this.fatal = false; this.credited = false; this.sp = 1;
    this.reactT = 0; this.aimT = 0; this.strafeDir = Math.random() < .5 ? 1 : -1; this.strafeT = 0; this.coverT = 0; this.coverPt = null; this.shots = 0; this.burst = 0; this.burstT = 0; this.windT = 0;
    this.urgent = false; this.dyingT = 0; this.act = null; this.actDone = false; this.noAction = false; this.drips = 0; this.idx = scene.enemies ? scene.enemies.length : 0;
    if (this.v2 && !def.stalker) { if (def.armor || def.hp > LETHAL_HP) this.armorOn = true; this.hp = this.maxHp = Math.min(def.hp, LETHAL_HP); }
    this.sprite = scene.add.sprite(this.x, this.y, 'chars', `${this.kind}_${sprOf(this.wpn)}_idle`).setDepth(5);
    if (this.armorOn) this.sprite.setTint(0xc9d6ff);
    if (def.alerted) { this.everAlerted = true; this.toAlert(scene.player.x, scene.player.y, true); }
  }
  get down() { return !this.alive || this.ko; }
  get dying() { return this.state === 'dying'; }
  bark(type) { if (this.barkT > 0) return; this.barkT = 2.2; this.scene.floatText(this.x, this.y - 14, pick(T.bark[type])); }
  toAlert(px, py, silent = false) {
    if (this.down || this.state === 'dying') return;
    if (this.state !== 'alert') { this.state = 'alert'; this.lostT = 0; this.path = null; this.urgent = false; if (this.v2) { this.reactT = this.def.react ?? .34; this.aimT = 0; this.coverT = 0; } if (!this.everAlerted) { this.everAlerted = true; this.scene.onEnemyAlerted(this, silent); } if (!silent) { this.bark('alert'); this.scene.snd.at ? this.scene.snd.at('alert', this.x, this.y, { volume: .5 }) : this.scene.snd.play('alert', { volume: .5 }); } }
    this.lastKnown = { x: px, y: py }; this.sus = 1;
  }
  // an ally shouted: go and look (never an automatic alert)
  shout(x, y) {
    if (this.down || this.state === 'dying' || this.state === 'alert') return;
    this.state = 'investigate'; this.target = { x, y }; this.urgent = true; this.path = null; this.sus = Math.max(this.sus, .7); this.wait = 0;
  }
  hear(x, y, radius) {
    if (this.down || this.state === 'dying' || !this.scene.world.hears(x, y, radius, this.x, this.y)) return;
    if (!this.v2) {   // original behaviour (Mission 01)
      if (radius >= 200) { this.toAlert(x, y); return; }
      if (this.state === 'alert') { this.lastKnown = { x, y }; return; }
      this.state = 'investigate'; this.target = { x, y }; this.path = null; this.sus = Math.max(this.sus, .45); this.wait = 0; this.bark('suspect'); return;
    }
    const w = this.scene.world, d = Math.hypot(x - this.x, y - this.y);
    if (radius >= 200) {   // gunshot: close + in sight = alert at the source; otherwise rush to roughly where it came from (error grows with distance)
      if (this.state === 'alert') { this.lastKnown = { x, y }; return; }
      if (d < 140 && w.los(this.x, this.y, x, y)) { this.toAlert(x, y); return; }
      const err = d * .12; this.state = 'investigate'; this.target = { x: x + (Math.random() - .5) * 2 * err, y: y + (Math.random() - .5) * 2 * err }; this.urgent = true; this.path = null; this.sus = Math.max(this.sus, .7); this.wait = 0; this.bark('suspect'); return;
    }
    if (this.state === 'alert') { this.lastKnown = { x, y }; return; }
    this.state = 'investigate'; this.target = { x, y }; this.path = null; this.sus = Math.max(this.sus, .45); this.wait = 0; this.bark('suspect');
  }
  // dmg = raw damage. srcAng = direction the blow/bullet travels. Returns nothing; the scene is told about kills exactly once.
  hurt(dmg, srcAng = 0, o = {}) {
    if (this.down) return; const sc = this.scene;
    if (!this.v2) {   // original (Mission 01)
      this.hp -= dmg; sc.snd.play('hit', { volume: .6 }); this.barkT = 0; this.bark('hurt'); this.stunT = .18;
      if (this.hp <= 0) { this.die(); return; }
      this.toAlert(sc.player.x, sc.player.y); return;
    }
    if (this.state === 'dying') {   // a further hit ends the final action and drops them fast (they never stay up longer than DYING.dur)
      this.dyingT = Math.min(this.dyingT, DYING.stopT); this.noAction = true; this.hitDir = srcAng; sc.snd.at('hit', this.x, this.y, { volume: .5 }); return;
    }
    const unaware = (this.state === 'patrol' || this.state === 'suspect' || this.state === 'investigate') && this.sus < 1;
    const exposed = o.exposed ?? (unaware || Math.abs(angDiff(srcAng, this.ang)) < 1.35);   // shot/struck from behind, or never saw it coming
    let m = exposed ? EXPOSED_MULT : 1;
    if (this.armorOn) { m *= ARMOR_FIRST_HIT; this.armorOn = false; this.sprite.clearTint(); if (this.def.tint) this.sprite.setTint(this.def.tint); sc.floatText(this.x, this.y - 14, 'ARMOR'); }
    this.hp -= dmg * m; this.hitDir = srcAng; this.lastExposed = exposed;
    sc.snd.at('hit', this.x, this.y, { volume: .6 });
    if (this.hp <= 0) { this.fatalHit(); return; }
    this.stunT = .18; this.barkT = 0; this.bark('hurt');
    if (!this.wounded && this.hp <= this.maxHp * .4) { this.wounded = true; this.sp = .8; this.sprite.setTint(0xffb0a0); }
    this.toAlert(sc.player.x, sc.player.y);
    if (this.gun && this.state === 'alert' && Math.random() < (this.wounded ? .7 : .35)) this.pickCover();
  }
  fatalHit() {
    if (this.fatal) return; this.fatal = true; const sc = this.scene;
    const delayed = !this.def.stalker && this.def.delayed !== false && isAware(this);
    if (!delayed) { this.die(false); return; }
    this.state = 'dying'; this.dyingT = DYING.dur; this.act = null; this.actDone = false; this.noAction = false; this.path = null; this.stunT = 0; this.burst = 0; this.windT = 0; this.coverT = 0;
    this.sprite.setTint(0xe08585); sc.snd.at('hurt', this.x, this.y, { volume: .6, rate: .85 }); sc.onEnemyWounded?.(this);
  }
  dyingUpdate(dt) {
    const sc = this.scene, P = sc.player, w = sc.world; this.dyingT -= dt; const age = DYING.dur - this.dyingT;
    const dx = P.x - this.x, dy = P.y - this.y, d = Math.hypot(dx, dy), toP = Math.atan2(dy, dx), sees = P.hp > 0 && !sc.hidden && w.los(this.x, this.y, P.x, P.y);
    if (!this.act) this.act = this.noAction ? 'fall' : (this.gun && sees && d < this.gun.range * 1.1) ? 'fire' : (!this.gun && sees && d < 70) ? 'lunge' : (this.gun && !sees) ? 'cover' : 'stumble';
    if (this.noAction) this.act = 'fall';
    let pose = 'idle', sp = 0, mv = this.ang;
    if (this.act === 'fire') {
      this.ang = turn(this.ang, toP, 4 * dt); pose = 'fire';
      if (!this.actDone && age >= DYING.fireAt) { this.actDone = true; sc.enemyShoot(this, toP + (Math.random() - .5) * .55, { gun: this.gun, dying: true }); }
    } else if (this.act === 'lunge') {
      this.ang = turn(this.ang, toP, 5 * dt); sp = 48; mv = toP; pose = 'atk';
      if (!this.actDone && age > .25 && d < 24) { this.actDone = true; sc.enemyMelee(this, { dying: true }); }
    } else if (this.act === 'cover') { sp = 30; mv = toP + Math.PI + Math.sin(age * 3) * .5; this.ang = turn(this.ang, mv, 3 * dt); pose = 'w'; }
    else if (this.act === 'stumble') { sp = 22; this.ang += Math.sin(age * 7) * dt * 2.2; mv = this.ang; pose = 'w'; }
    else { sp = Math.max(0, 26 * (this.dyingT / DYING.dur)); mv = this.hitDir ?? this.ang; }   // fall: pushed the way the hit travelled
    if (sp) { w.move(this, Math.cos(mv) * sp * dt, Math.sin(mv) * sp * dt, 5); this.walk += sp * dt; }
    this.drips += dt; if (this.drips > .3 && sc.blood) { this.drips = 0; sc.blood(this.x, this.y, .35); }
    this.draw(pose); if (this.dyingT <= 0) this.collapse();
  }
  collapse() { if (this.state !== 'dying') return; this.state = 'dead'; this.alive = false; this.finishBody(false); }
  finishBody(ko) {
    this.sprite.setTexture('chars', `${this.kind}_dead`).setDepth(2).setRotation(this.ang); this.sprite.clearTint(); if (this.def.tint) this.sprite.setTint(this.def.tint);
    if (this.credited) return; this.credited = true;
    if (!ko) { this.scene.add.image(this.x, this.y, 'props', 'blood').setDepth(1).setRotation(Math.random() * 6); this.scene.onEnemyKilled(this); }
    else this.scene.onEnemyKO(this);
    if (this.def.drop) this.scene.dropItem(this.def.drop, this.x, this.y);
  }
  die(ko = false) {
    if (this.down) return; this.alive = !ko ? false : true; this.ko = ko; this.state = ko ? 'ko' : 'dead'; this.fatal = true; this.finishBody(ko);
  }
  followPath(tx, ty, spd, dt) {
    const w = this.scene.world; this.pathT -= dt;
    if (!this.path || this.pathT <= 0) { this.path = w.path(this.x, this.y, tx, ty) || [{ x: tx, y: ty }]; this.pathT = .45; }
    while (this.path.length && Math.hypot(this.path[0].x - this.x, this.path[0].y - this.y) < 5) this.path.shift();
    const n = this.path[0] || { x: tx, y: ty }; const a = Math.atan2(n.y - this.y, n.x - this.x);
    this.ang = turn(this.ang, a, 7 * dt); const mx = Math.cos(a) * spd * dt, my = Math.sin(a) * spd * dt; w.move(this, mx, my, 5); this.walk += spd * dt;
    return Math.hypot(tx - this.x, ty - this.y);
  }
  // nearest tile-sized spot (8 samples around me) that the player cannot see but I can walk to in a straight line
  pickCover() {
    if (!this.v2 || this.coverT > 0) return; const sc = this.scene, w = sc.world, P = sc.player;
    for (let k = 0; k < 8; k++) { const a = (k + Math.floor(this.idx)) % 8 * Math.PI / 4, r = k % 2 ? 36 : 50, px = this.x + Math.cos(a) * r, py = this.y + Math.sin(a) * r;
      if (!w.blocked(px, py, 5) && !w.los(px, py, P.x, P.y) && w.los(this.x, this.y, px, py)) { this.coverPt = { x: px, y: py }; this.coverT = 1.1 + Math.random() * .6; this.path = null; return; } }
  }
  update(dt) {
    const sc = this.scene, P = sc.player, w = sc.world; this.barkT -= dt; this.cd -= dt;
    if (this.down) return;
    if (this.state === 'dying') { this.dyingUpdate(dt); return; }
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
      const rem = this.followPath(this.target.x, this.target.y, this.urgent ? 74 : 52, dt); pose = 'w';
      if (rem < 10) { if (this.urgent && this.v2) { this.state = 'search'; this.lastKnown = { x: this.target.x, y: this.target.y }; this.urgent = false; this.wait = 0; this.path = null; } else { this.wait += dt; pose = 'idle'; this.ang += Math.sin(this.wait * 3) * dt * 2; if (this.wait > 2.6) { this.state = 'patrol'; this.wait = 0; this.sus = Math.min(this.sus, .3); } } }
    } else if (this.state === 'alert') {
      pose = this.v2 ? this.doAlert2(dt, sees, d, toP) : this.doAlert(dt, sees, d, toP);
      if (!sees && this.lostT > 7) { this.state = 'search'; this.wait = 0; this.path = null; this.coverT = 0; this.bark('search'); }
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
  // ---------------------------------------------------------------- original alert behaviour (Mission 01 only)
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
    if (sees && d < 20) { this.ang = turn(this.ang, toP, 9 * dt); if (this.cd <= 0) { this.cd = .9; this.scene.enemyMelee(this); return 'atk'; } return this.cd > .75 ? 'atk' : 'idle'; }
    this.followPath(tgt.x, tgt.y, this.kind === 'custodian' ? 56 : 66, dt); return 'w';
  }
  // ---------------------------------------------------------------- combat v2
  fireOnce(toP, d) {
    const sc = this.scene, g = this.gun, P = sc.player, moving = (P.speedNow || 0) > 45;
    const half = g.spread + d / 1100 + (moving ? .05 : 0) + (this.wounded ? .07 : 0);
    sc.enemyShoot(this, toP + (Math.random() - .5) * 2 * half, { gun: g });
  }
  doAlert2(dt, sees, d, toP) {
    const sc = this.scene, w = sc.world, P = sc.player, g = this.gun; this.target = sees ? P : this.lastKnown;
    if (this.reactT > 0) { this.reactT -= dt; if (sees) this.ang = turn(this.ang, toP, 6 * dt); return 'idle'; }   // reaction time: a split second to act first
    if (!sees) this.aimT = Math.max(0, this.aimT - dt);
    if (g) {
      if (this.coverT > 0 && this.coverPt) {   // ducked behind cover; peeks out when the timer ends
        this.coverT -= dt; const rem = this.followPath(this.coverPt.x, this.coverPt.y, 66 * this.sp, dt);
        if (rem < 6) { this.ang = turn(this.ang, toP, 5 * dt); return 'idle'; } if (this.coverT <= 0) { this.coverPt = null; this.aimT = g.aim * .5; this.path = null; } return 'w';
      }
      if (this.burst > 0) {   // a burst already started: keep firing it
        this.ang = turn(this.ang, toP, 5 * dt); this.burstT -= dt;
        if (this.burstT <= 0) { this.fireOnce(toP, d); this.burst--; this.burstT = g.gap; if (this.burst <= 0) { this.cd = rnd(g.cd); this.shots++; if (this.shots >= 2 && Math.random() < .45) { this.shots = 0; this.pickCover(); } } }
        return 'fire';
      }
      if (sees && d < g.range * 1.15) {
        this.ang = turn(this.ang, toP, (this.wounded ? 5.5 : 8) * dt); const err = Math.abs(angDiff(toP, this.ang)); if (err < .35) this.aimT += dt;
        this.strafeT -= dt; if (this.strafeT <= 0) { this.strafeDir *= -1; this.strafeT = .5 + Math.random() * .7; }   // never stand still waiting to be shot
        const perp = toP + Math.PI / 2 * this.strafeDir; let mx = Math.cos(perp), my = Math.sin(perp);
        if (d > g.range * .8) { mx += Math.cos(toP) * 1.1; my += Math.sin(toP) * 1.1; } else if (d < 50) { mx -= Math.cos(toP); my -= Math.sin(toP); }
        const l = Math.hypot(mx, my) || 1, sp = (this.wounded ? 24 : 38) * this.sp; w.move(this, mx / l * sp * dt, my / l * sp * dt, 5); this.walk += sp * dt;
        if (this.cd <= 0 && this.aimT >= g.aim && err < .22) { this.burst = g.burst; this.burstT = 0; return 'fire'; }
        return 'w';
      }
      this.followPath(...this.flankTarget(), 58 * this.sp, dt); return 'w';
    }
    // ---- melee: close in, wind up (telegraphed), strike if the player is still in reach
    const m = this.mel;
    if (this.windT > 0) { this.windT -= dt; this.ang = turn(this.ang, toP, 5 * dt); if (this.windT <= 0) { if (d < m.reach + 4) sc.enemyMelee(this); this.cd = m.cd; } return 'atk'; }
    if (sees && d < m.reach - 2 && this.cd <= 0) { this.windT = m.wind; this.ang = turn(this.ang, toP, 9 * dt); return 'atk'; }
    if (sees && d < m.reach + 10) { this.ang = turn(this.ang, toP, 9 * dt); return 'idle'; }
    this.followPath(...this.flankTarget(), (this.kind === 'custodian' ? 56 : 66) * this.sp, dt); return 'w';
  }
  // when not in sight and another enemy is also hunting, every other one approaches from the side
  flankTarget() {
    const lk = this.lastKnown || this.target; if (!lk) return [this.x, this.y];
    if (this.idx % 2 === 0 || !this.scene.enemies.some(e => e !== this && !e.down && e.state === 'alert')) return [lk.x, lk.y];
    const a = Math.atan2(lk.y - this.y, lk.x - this.x) + Math.PI / 2, px = lk.x + Math.cos(a) * 52, py = lk.y + Math.sin(a) * 52;
    return this.scene.world.blocked(px, py, 5) ? [lk.x, lk.y] : [px, py];
  }
  draw(pose) {
    const s = this.sprite; s.setPosition(this.x, this.y).setRotation(this.ang); if (this.state === 'dying') s.x += Math.sin(this.dyingT * 40) * .5;
    let f = pose; if (pose === 'w') f = (Math.floor(this.walk / 7) % 2) ? 'w1' : 'w2'; const spr = sprOf(this.wpn); if (pose === 'fire' && spr !== 'pistol') f = 'idle'; if (pose === 'atk' && spr === 'pistol') f = 'idle';
    s.setFrame(`${this.kind}_${spr}_${f}`);
  }
}
