// MISSION 01 — FIRST RING (Recorder). Stages: apt1 (opening + call) -> city card -> office (stealth/combat, Room 204, escape) -> apt2 (playback, final call) -> results.
import Phaser from 'phaser';
import { Save } from '../core/save.js';
import { Flags } from '../core/flags.js';
import { Sound } from '../core/audio.js';
import { Controls } from '../core/input.js';
import { Dlg } from '../core/dialogue.js';
import { HUD } from '../ui/hud.js';
import { clearUI } from '../ui/dom.js';
import { World } from '../game/world.js';
import { Enemy, angDiff } from '../game/actors.js';
import { APT, APT_OBJ, OFFICE, T, buildMap } from '../data/m01.js';
import { completeMission } from '../data/campaign.js';
const TS = 16, PR = 5;
const WPN = { none: { name: 'FISTS', dmg: 14, range: 24, cd: .36, noise: 60 }, pipe: { name: 'STEEL PIPE', dmg: 28, range: 30, cd: .52, noise: 85 }, pistol: { name: 'PISTOL', dmg: 30, cd: .34, noise: 260 } };
const FOUND_KEYS = ['newspaper', 'photo', 'note', 'hidden'];
const freshRun = () => ({ t0: Date.now(), t: 0, kills: 0, kos: 0, alerts: 0, found: [], picked: [], weapons: ['none'], wpn: 'none', ammo: 0, hp: 100, key: false, tape: false, cp: 'start', unlocked: [], deaths: 0 });

export class M01 extends Phaser.Scene {
  constructor() { super('M01'); }
  init(data) { this.stage = data.stage || 'apt1'; this.run = data.run || freshRun(); this.retry = !!data.retry; }
  // ======================================================================= create
  create() {
    clearUI(); this.cameras.main.setBackgroundColor('#05060a'); this.cameras.main.fadeIn(350);
    this.snd = new Sound(this); this.hud = new HUD(); this.hud.mission('Q6 / M01'); this.controls = new Controls(this); this.enemies = []; this.bullets = []; this.interacts = []; this.rings = []; this.texts = [];
    this.paused = false; this.busy = false; this.over = false; this.alarm = false; this.hidden = false; this.stepT = 0; this.docs = {}; this.time0 = this.time.now;
    this.hud.pause.onclick = () => this.togglePause();
    this.gfx = this.add.graphics().setDepth(4); this.fx = this.add.graphics().setDepth(8);
    const apt = this.stage === 'apt1' || this.stage === 'apt2';
    this.buildLevel(apt ? APT : OFFICE, apt);
    this.player = { x: 0, y: 0, ang: 0, hp: this.run.hp, wpn: this.run.wpn, ammo: this.run.ammo, sneak: false, cd: 0, walk: 0, atkPose: 0, hurtT: 0 };
    this.player.sprite = this.add.sprite(0, 0, 'chars', 'player_none_idle').setDepth(6);
    { const mw = this.world.w * TS, mh = this.world.h * TS, bw = Math.max(mw, 480), bh = Math.max(mh, 270); this.cameras.main.setBounds((mw - bw) / 2, (mh - bh) / 2, bw, bh); } this.cameras.main.startFollow(this.player.sprite, true, .14, .14);
    this.add.rectangle(0, 0, 480, 270, 0x000000, apt ? .12 : .26).setOrigin(0).setScrollFactor(0).setDepth(80);
    if (Save.d.settings.scanlines) this.add.tileSprite(0, 0, 480, 270, 'scan').setOrigin(0).setScrollFactor(0).setDepth(90);
    this.hud.weapon(WPN[this.player.wpn].name, this.player.wpn === 'pistol' ? this.player.ammo : null); this.hud.health(this.player.hp);
    if (this.stage === 'apt1') this.startApt1(); else if (this.stage === 'apt2') this.startApt2(); else this.startOffice();
    this.events.once('shutdown', () => { this.snd.music(null); this.hud.destroy(); Dlg.open = false; this.input.keyboard.removeAllKeys?.(); });
  }
  // ======================================================================= level building
  buildLevel(def, apt) {
    const map = buildMap(def); this.map = map; this.world = new World(map.w, map.h, TS); this.world.solid.set(map.solid);
    for (let y = 0; y < map.h; y++) for (let x = 0; x < map.w; x++) { const c = map.cells[y * map.w + x]; if (c) this.add.image(x * TS, y * TS, c.set, c.idx).setOrigin(0).setDepth(0); }
    for (const p of def.props) { const im = this.add.image(p.x * TS, p.y * TS, 'props', p.k).setOrigin(0).setDepth(2); if (p.s) { const f = im.frame; for (let y = Math.floor(p.y); y < Math.ceil(p.y + f.height / TS - .01); y++) for (let x = Math.floor(p.x); x < Math.ceil(p.x + f.width / TS - .01); x++) this.world.setSolid(x, y, 1); } }
    this.doorObjs = {};
    for (const d of def.doors) {
      if (apt) { continue; }
      const locked = d.locked && !this.run.key; const im = this.add.image(d.x * TS, d.y * TS, 'props', d.dir === 'h' ? (locked ? 'door_h_lock' : 'door_h') : (locked ? 'door_v_lock' : 'door_v')).setOrigin(0).setDepth(3);
      const o = { id: d.id, x: d.x, y: d.y, dir: d.dir, open: false, locked: locked ? d.locked : null, im }; this.world.doors.set(d.y * map.w + d.x, o); this.doorObjs[d.id] = o;
    }
  }
  openDoor(o, quiet) { if (o.open || o.locked) return; o.open = true; o.im.setFrame(o.dir === 'h' ? 'door_h_open' : 'door_v_open'); if (!quiet) { this.snd.play('door', { volume: .45 }); this.noise(o.x * TS + 8, o.y * TS + 8, 34, false); } }
  openDoorsNear(a) { for (const o of Object.values(this.doorObjs)) if (!o.open && !o.locked && Math.abs(o.x * TS + 8 - a.x) < 17 && Math.abs(o.y * TS + 8 - a.y) < 17) this.openDoor(o); }
  // ======================================================================= helpers
  noise(x, y, radius, ring = true) { if (ring && radius > 50) this.rings.push({ x, y, r: 4, max: Math.min(radius, 200), a: .5 }); for (const e of this.enemies) e.hear(x, y, radius); }
  floatText(x, y, t) { const o = this.add.text(x, y, t, { fontFamily: 'system-ui,"Noto Sans Thai",sans-serif', fontSize: '9px', color: '#ffe08a', stroke: '#000', strokeThickness: 2 }).setOrigin(.5).setDepth(20); this.tweens.add({ targets: o, y: y - 12, alpha: 0, duration: 1500, onComplete: () => o.destroy() }); }
  onEnemyAlerted() { if (this.stage !== 'office' || this.run.tape) return; this.run.alerts++; if (!this.alertToasted) { this.alertToasted = true; this.hud.toast('You have been spotted', 1800); } }
  onEnemyKilled() { this.run.kills++; this.snd.play('hit', { volume: .6 }); }
  onEnemyKO() { this.run.kos++; this.snd.play('ko', { volume: .6 }); }
  dropItem(id, x, y) { const def = OFFICE.items.find(i => i.id === id); if (!def || this.run.picked.includes(id)) return; this.spawnItem({ ...def, x: x / TS, y: y / TS }); this.hud.toast('The supervisor dropped a keycard', 2000); }
  enemyShoot(e, ang) { this.snd.play('shot', { volume: .55 }); this.noise(e.x, e.y, 200, true); this.bullets.push({ x: e.x + Math.cos(ang) * 12, y: e.y + Math.sin(ang) * 12, vx: Math.cos(ang) * 230, vy: Math.sin(ang) * 230, from: 'e', dmg: 11, life: 1.4, im: this.add.image(e.x, e.y, 'props', 'bullet').setRotation(ang).setDepth(7) }); }
  enemyMelee(e) { this.snd.play('swing', { volume: .5 }); if (Math.hypot(this.player.x - e.x, this.player.y - e.y) < 26) this.hurtPlayer(e.wpn === 'pipe' ? 14 : 8); }
  hurtPlayer(n) { const P = this.player; if (P.hp <= 0 || this.over) return; P.hp -= n; P.hurtT = .2; this.run.hp = P.hp; this.snd.play('hurt', { volume: .7 }); this.hud.hurt(); this.hud.health(P.hp); this.cameras.main.shake(90, .004); if (P.hp <= 0) this.playerDown(); }
  spawnItem(def) { const im = this.add.image(def.x * TS, def.y * TS, 'props', def.k).setDepth(2.5); const it = { ...def, px: def.x * TS, py: def.y * TS, im }; this.items.push(it); if (def.type === 'tape') this.tweens.add({ targets: im, alpha: .55, duration: 600, yoyo: true, repeat: -1 }); return it; }
  // ======================================================================= STAGE: apartment (opening)
  startApt1() {
    const A = APT; this.items = []; this.player.x = A.start.x * TS; this.player.y = A.start.y * TS; this.hud.objective('Listen', 'The line is quiet. For now.');
    this.makeAptObjects(); this.snd.music('amb_rain', { volume: .5 }); this.ringing = false; this.called = false;
    this.time.delayedCall(3800, () => { this.ringing = true; this.phoneSprite.setFrame('phone_ring'); this.hud.objective('Answer the telephone', 'It rings: two long, one short.'); this.ringLoop(); });
  }
  ringLoop() { if (!this.ringing || this.over) return; this.snd.play('ring', { volume: .8 }); this.ringTimer = this.time.delayedCall(3600, () => this.ringLoop()); }
  makeAptObjects() {
    this.aptObj = {};
    for (const o of APT_OBJ) {
      if (o.id === 'door') this.add.image(o.x * TS - 8, o.y * TS, 'props', 'door_h').setOrigin(0).setDepth(3);
      let im = null; if (o.k) im = this.add.image(o.x * TS, o.y * TS, 'props', o.k).setOrigin(0).setDepth(3);
      const w = im ? im.width : 16, h = im ? im.height : 16; this.aptObj[o.id] = im;
      this.interacts.push({ id: o.id, x: o.x * TS + w / 2, y: o.y * TS + h / 2, r: o.id === 'door' ? 20 : 26, label: o.label, on: () => this.useApt(o.id) });
    }
    this.phoneSprite = this.aptObj.phone; if (this.stage === 'apt2') this.aptObj.deck.setFrame('player_deck');
  }
  async useApt(id) {
    if (this.busy) return; const lock = () => { this.busy = true; }, free = () => { this.busy = false; this.controls.flush(); };
    if (id === 'tv') { lock(); await Dlg.say([{ who: '', text: T.tv }]); free(); return; }
    if (this.stage === 'apt1') {
      if (id === 'phone') {
        if (!this.ringing) { lock(); await Dlg.say([{ who: '', text: 'โทรศัพท์เงียบอยู่' }]); free(); return; }
        lock(); this.ringing = false; this.snd.play('click'); this.phoneSprite.setFrame('phone'); await this.ringTimer?.remove?.(false); this.sound.stopAll(); this.snd.curName = null; this.snd.music('amb_rain', { volume: .45 });
        await Dlg.say(T.call);
        let done = false; while (!done) { const i = await Dlg.choose(T.ask.map(a => a.t)); const a = T.ask[i]; if (!a.r) done = true; else await Dlg.say([{ who: 'THE CALLER', text: a.r }]); }
        await Dlg.say([T.callEnd]); this.snd.play('click'); this.called = true; this.hud.objective('Go to 17 Calder Street', 'Leave through the front door.'); this.hud.toast('Objective updated'); free(); return;
      }
      if (id === 'deck') { lock(); await Dlg.say([{ who: '', text: T.deckLocked }]); free(); return; }
      if (id === 'door') { if (!this.called) { lock(); await Dlg.say([{ who: '', text: T.doorLocked }]); free(); return; } this.goCity(); }
    } else {
      if (id === 'deck') { if (this.played) { lock(); await Dlg.say([{ who: '', text: 'เทปหมุนจนสุดม้วนแล้ว' }]); free(); return; } this.playTape(); return; }
      if (id === 'phone') { if (this.finalRing) this.finalCall(); else { lock(); await Dlg.say([{ who: '', text: 'โทรศัพท์เงียบอยู่' }]); free(); } return; }
      if (id === 'door') { lock(); await Dlg.say([{ who: '', text: 'ไม่ใช่ตอนนี้' }]); free(); }
    }
  }
  goCity() {
    this.busy = true; this.over = true; this.cameras.main.fadeOut(450, 0, 0, 0);
    this.time.delayedCall(500, () => this.showCard('CALDER DISTRICT', '23:40', 2300, () => this.scene.restart({ stage: 'office', run: this.run })));
  }
  showCard(a, b, ms, next) {
    this.hud.destroy(); this.controls.destroy(); const ov = document.createElement('div'); ov.className = 'q6ov'; ov.innerHTML = `<div style="text-align:center;font:800 22px monospace;letter-spacing:.3em;color:#37e6ff">${a}<div style="color:#ffb43a;font-size:15px;margin-top:10px">${b}</div></div>`; document.getElementById('q6ui').appendChild(ov);
    this.snd.play('dial', { volume: .35 }); setTimeout(() => { ov.remove(); next(); }, ms);
  }
  // ======================================================================= STAGE: apartment (return)
  startApt2() {
    const A = APT; this.items = []; this.player.x = A.startReturn.x * TS; this.player.y = A.startReturn.y * TS; this.makeAptObjects();
    this.hud.objective('Play the cassette', 'Cassette 0041'); this.snd.music('amb_rain', { volume: .45 }); this.played = false; this.finalRing = false;
  }
  async playTape() {
    this.busy = true; this.snd.music(null); const lp = this.sound.add('tape_play', { loop: true, volume: .5 * Save.d.settings.sfx }); lp.play();
    await Dlg.say([{ who: '', text: 'คุณใส่เทปเข้าเครื่อง กดเล่น' }]); await Dlg.say(T.tapeLines); lp.stop(); lp.destroy(); this.played = true; this.busy = false; this.controls.flush();
    this.snd.music('amb_rain', { volume: .45 }); this.hud.objective('…', ''); await new Promise(r => setTimeout(r, 1400)); this.hud.toast(T.ringAgain, 3000); this.finalRing = true; this.phoneSprite.setFrame('phone_ring'); this.hud.objective('Answer the telephone — or don’t', 'Your choice is recorded.'); this.ringing = true; this.ringLoopFinal();
  }
  ringLoopFinal() { if (!this.ringing || this.over) return; this.snd.play('ring', { volume: .8 }); this.ringTimer = this.time.delayedCall(3600, () => this.ringLoopFinal()); }
  async finalCall() {
    this.busy = true; this.ringing = false; this.ringTimer?.remove?.(false); this.sound.stopAll(); this.snd.curName = null;
    const i = await Dlg.choose(['รับสาย', 'ปล่อยให้ดัง']);
    if (i === 0) { this.phoneSprite.setFrame('phone'); this.snd.play('click'); Flags.set('q6_m01_answered_final_call', true); await Dlg.say(T.answered); }
    else { Flags.set('q6_m01_answered_final_call', false); this.ringing = true; this.ringLoopFinal(); await new Promise(r => setTimeout(r, 6500)); this.ringing = false; this.sound.stopAll(); this.phoneSprite.setFrame('phone'); await Dlg.say(T.ignored); }
    this.finishMission();
  }
  // ======================================================================= STAGE: office
  startOffice() {
    const O = OFFICE; this.items = []; this.snd.music('amb_rain', { volume: .5 }); const sp = this.run.cp === 'escape' ? { x: 35.5, y: 5.5 } : { x: O.streetStart.x, y: O.streetStart.y };
    this.player.x = sp.x * TS; this.player.y = sp.y * TS; this.player.hp = this.run.hp = Math.max(this.run.hp, 60); this.hud.health(this.player.hp);
    for (const it of O.items) { if (this.run.picked.includes(it.id)) continue; if (it.id === 'keycard' && this.run.key) continue; if (it.id === 'tape' && this.run.tape) continue; if (it.id === 'hidden' && this.run.found.includes('hidden')) continue; this.spawnItem(it); }
    this.enemies = O.enemies.filter(d => !(this.run.cp === 'escape' && false)).map(d => new Enemy(this, d));
    for (const d of O.reinforce) if (this.run.tape) this.enemies.push(new Enemy(this, { ...d, route: [d.at], alerted: true }));
    this.addInteracts(); this.zoneT = 0; this.entered = this.run.cp === 'escape'; this.room204 = this.run.cp === 'escape'; this.rainLines = Array.from({ length: 36 }, () => ({ x: Math.random() * 480, y: Math.random() * 270, s: 200 + Math.random() * 160 }));
    if (this.run.tape) { this.startAlarm(true); this.hud.objective('Leave by the service door', 'West alley, outside the hallway'); }
    else this.updateObjective();
    if (!this.retry) this.hud.toast('17 Calder Street', 2200);
  }
  updateObjective() {
    if (this.run.tape) return;
    if (!this.entered) this.hud.objective('Get inside 17 Calder Street', 'Front lobby or the east alley door');
    else if (!this.room204) this.hud.objective('Reach Room 204', 'Second floor · stairwell east side');
    else this.hud.objective('Recover cassette 0041', 'On the desk');
  }
  addInteracts() {
    const O = OFFICE; this.interacts.push(
      { id: 'up', x: 43 * TS, y: 30.5 * TS, r: 28, label: 'STAIRS UP', on: () => this.teleport(O.landing.f2) },
      { id: 'down', x: 43 * TS, y: 14.5 * TS, r: 28, label: 'STAIRS DOWN', on: () => this.teleport(O.landing.f1) });
  }
  teleport(p) { this.cameras.main.flash(160, 0, 0, 0); this.player.x = p.x * TS; this.player.y = p.y * TS; this.snd.play('door', { volume: .3 }); }
  startAlarm(quiet) {
    this.alarm = true; this.alarmT = 0; this.alarmLoop = this.sound.add('alarm', { loop: true, volume: .28 * Save.d.settings.sfx }); this.alarmLoop.play();
    if (!quiet) { for (const d of OFFICE.reinforce) this.enemies.push(new Enemy(this, { ...d, route: [d.at], alerted: true })); for (const e of this.enemies) e.toAlert(this.player.x, this.player.y, true); }
    this.hud.objective('Leave by the service door', 'West alley, outside the hallway');
  }
  // ---- interactions (items, doors with keys, evidence)
  nearest() {
    const P = this.player; let best = null, bd = 1e9;
    for (const it of this.items) { if (it.hidden && !it.revealed && !(Math.hypot(it.px - P.x, it.py - P.y) < 26)) continue; const d = Math.hypot(it.px - P.x, it.py - P.y); if (d < (it.type === 'ammo' || it.type === 'heal' ? 0 : 24) + 0 && false) continue; if (d < 24 && d < bd) { bd = d; best = { kind: 'item', it, label: it.hidden ? 'SEARCH CABINET' : it.label }; } }
    for (const o of this.interacts) { const d = Math.hypot(o.x - P.x, o.y - P.y); if (d < o.r && d < bd) { bd = d; best = { kind: 'obj', o, label: o.label }; } }
    for (const o of Object.values(this.doorObjs || {})) { if (!o.locked) continue; const d = Math.hypot(o.x * TS + 8 - P.x, o.y * TS + 8 - P.y); if (d < 28 && d < bd) { bd = d; best = { kind: 'door', o, label: this.run.key ? 'USE KEYCARD' : 'LOCKED — KEYCARD REQUIRED' }; } }
    return best;
  }
  async interact(n) {
    if (n.kind === 'obj') { n.o.on(); return; }
    if (n.kind === 'door') { if (this.run.key) { n.o.locked = null; n.o.im.setFrame(n.o.dir === 'h' ? 'door_h' : 'door_v'); this.openDoor(n.o); this.hud.toast('Door unlocked'); } else { this.snd.play('empty', { volume: .4 }); this.hud.toast('Locked. A keycard would open it.'); } return; }
    const it = n.it; this.pickup(it, true);
  }
  async pickup(it, byKey) {
    const P = this.player, R = this.run;
    const take = () => { it.im.destroy(); this.items.splice(this.items.indexOf(it), 1); R.picked.push(it.id); this.snd.play('pickup', { volume: .6 }); };
    if (it.type === 'ammo') { take(); P.ammo += it.n; R.ammo = P.ammo; this.hud.toast(`+${it.n} ammunition`); this.refreshWeapon(); return; }
    if (it.type === 'heal') { if (P.hp >= 100) return; take(); P.hp = Math.min(100, P.hp + it.n); R.hp = P.hp; this.hud.health(P.hp); this.hud.toast('Medkit used'); return; }
    if (!byKey) return;
    if (it.type === 'weapon') { take(); if (!R.weapons.includes(it.id)) R.weapons.push(it.id); if (it.id === 'pistol') P.ammo += 6, R.ammo = P.ammo; P.wpn = it.id; R.wpn = it.id; this.hud.toast(`Picked up: ${it.label}`); this.refreshWeapon(); return; }
    if (it.type === 'key') { take(); R.key = true; for (const o of Object.values(this.doorObjs)) if (o.locked) { o.locked = null; o.im.setFrame(o.dir === 'h' ? 'door_h' : 'door_v'); } this.hud.toast('KEYCARD acquired — locked doors will open'); return; }
    if (it.type === 'evid') { if (it.hidden && !it.revealed) { it.revealed = true; this.snd.play('click'); }
      take(); const key = it.id; if (!R.found.includes(key)) R.found.push(key); Flags.set(it.flag, true); this.busy = true; const d = T.docs[key];
      await new Promise(r => this.hud.card(d.title, d.body, [{ t: 'CLOSE', f: r }])); this.busy = false; this.controls.flush(); this.hud.toast(`Evidence: ${d.title}`); return; }
    if (it.type === 'tape') {
      take(); R.tape = true; R.cp = 'escape'; Flags.set('q6_m01_collected_tape_0041', true); if (!Save.d.tapes.includes('0041')) { Save.d.tapes.push('0041'); Save.commit(); }
      this.busy = true; await Dlg.say([{ who: '', text: 'เทปสีขาว เลข 0041 — ตัวเลขเขียนด้วยมือ น้ำหมึกยังไม่แห้งสนิท' }]); this.busy = false; this.controls.flush();
      this.hud.toast('CASSETTE 0041 recovered', 2400); this.startAlarm(false); return;
    }
  }
  refreshWeapon() { const P = this.player; this.hud.weapon(WPN[P.wpn].name, P.wpn === 'pistol' ? P.ammo : null); }
  // ======================================================================= combat
  cycleWeapon() { const R = this.run, P = this.player, i = R.weapons.indexOf(P.wpn); P.wpn = R.weapons[(i + 1) % R.weapons.length]; R.wpn = P.wpn; this.snd.play('click', { volume: .5 }); this.refreshWeapon(); }
  attack() {
    const P = this.player; if (P.cd > 0 || P.hp <= 0) return; const w = WPN[P.wpn];
    if (P.wpn === 'pistol') {
      if (P.ammo <= 0) { this.snd.play('empty', { volume: .5 }); P.cd = .4; this.hud.toast('Out of ammunition', 1200); return; }
      P.ammo--; this.run.ammo = P.ammo; this.refreshWeapon(); P.cd = w.cd; P.atkPose = .08; this.snd.play('shot', { volume: .7 }); this.noise(P.x, P.y, w.noise);
      this.bullets.push({ x: P.x + Math.cos(P.ang) * 14, y: P.y + Math.sin(P.ang) * 14, vx: Math.cos(P.ang) * 330, vy: Math.sin(P.ang) * 330, from: 'p', dmg: w.dmg, life: 1.2, im: this.add.image(P.x, P.y, 'props', 'bullet').setRotation(P.ang).setDepth(7) });
      const fl = this.add.image(P.x + Math.cos(P.ang) * 18, P.y + Math.sin(P.ang) * 18, 'props', 'flash').setDepth(7).setRotation(P.ang).setBlendMode(Phaser.BlendModes.ADD); this.time.delayedCall(60, () => fl.destroy());
      return;
    }
    P.cd = w.cd; P.atkPose = .12; this.snd.play('swing', { volume: .5 });
    let hit = null, hd = 1e9;
    for (const e of this.enemies) { if (e.down) continue; const d = Math.hypot(e.x - P.x, e.y - P.y); if (d < w.range && Math.abs(angDiff(Math.atan2(e.y - P.y, e.x - P.x), P.ang)) < 1.05 && d < hd && this.world.los(P.x, P.y, e.x, e.y)) { hd = d; hit = e; } }
    if (!hit) { this.noise(P.x, P.y, 28, false); return; }
    const behind = Math.abs(angDiff(P.ang, hit.ang)) < 1.0, unaware = (hit.state === 'patrol' || hit.state === 'suspect' || hit.state === 'investigate') && hit.sus < 1;
    if (behind && unaware) { hit.die(true); this.noise(P.x, P.y, 26, false); this.hud.toast('Silent takedown', 1200); }
    else { hit.hurt(w.dmg, P.ang); this.noise(P.x, P.y, w.noise); }
  }
  updateBullets(dt) {
    for (let i = this.bullets.length - 1; i >= 0; i--) {
      const b = this.bullets[i]; b.life -= dt; let dead = b.life <= 0; const steps = 3;
      for (let s = 0; s < steps && !dead; s++) {
        b.x += b.vx * dt / steps; b.y += b.vy * dt / steps; if (this.world.isSolidTile(Math.floor(b.x / TS), Math.floor(b.y / TS))) dead = true;
        else if (b.from === 'p') { for (const e of this.enemies) if (!e.down && Math.hypot(e.x - b.x, e.y - b.y) < 8) { e.hurt(b.dmg, 0); dead = true; break; } }
        else if (Math.hypot(this.player.x - b.x, this.player.y - b.y) < 7) { this.hurtPlayer(b.dmg); dead = true; }
      }
      b.im.setPosition(b.x, b.y); if (dead) { b.im.destroy(); this.bullets.splice(i, 1); }
    }
  }
  playerDown() {
    this.over = true; this.run.deaths++; const P = this.player; P.sprite.setFrame('player_dead'); this.snd.play('ko', { volume: .8 }); this.alarmLoop?.stop(); this.controls.disabled = true;
    this.time.delayedCall(900, () => this.hud.card('SIGNAL LOST', 'You went down. The tape is not worth dying for — but someone is waiting for it.', [
      { t: this.run.cp === 'escape' ? 'RETRY FROM ROOM 204' : 'RETRY FROM THE STREET', f: () => { this.run.hp = 100; this.scene.restart({ stage: 'office', run: this.run, retry: true }); } },
      { t: 'MISSION SELECT', f: () => this.scene.start('Missions') }]));
  }
  // ======================================================================= pause / end
  togglePause() {
    if (this.over || this.busy) return; if (this.paused) return; this.paused = true; this.snd.play('click', { volume: .4 });
    this.hud.card('PAUSED', 'Controls: WASD move · mouse aim · click/Space attack · Shift sneak · E interact · Q weapon', [
      { t: 'RESUME', f: () => { this.paused = false; this.controls.flush(); } },
      { t: 'RESTART MISSION', f: () => { this.paused = false; this.alarmLoop?.stop(); this.scene.restart({ stage: 'apt1', run: freshRun() }); } },
      { t: 'MISSION SELECT', f: () => { this.paused = false; this.alarmLoop?.stop(); this.scene.start('Missions'); } }]);
  }
  finishMission() {
    const R = this.run; this.over = true; const secs = Math.floor((Date.now() - R.t0) / 1000); const finds = R.found.length;
    const stealth = R.alerts === 0 ? 500 : R.alerts <= 2 ? 250 : 0, timeB = Math.max(0, 400 - Math.floor(secs / 1.5));
    const score = Math.max(0, 1000 + stealth + timeB + finds * 100 - R.kills * 80 - R.deaths * 150); const rank = score >= 1800 ? 'S' : score >= 1400 ? 'A' : score >= 1000 ? 'B' : 'C';
    Flags.set('q6_m01_completed', true); for (const k of FOUND_KEYS) if (!(`q6_m01_found_${k === 'note' ? 'phone_note' : k === 'hidden' ? 'hidden_recording' : k}` in Save.d.flags)) { /* leave unset flags absent */ }
    completeMission(Save.d, 'm01', { score, rank, time: secs, collect: ['0041', ...R.found] }); if (!Save.d.progress.unlocked.includes('m02')) Save.d.progress.unlocked.push('m02'); Save.commit();
    const m = Math.floor(secs / 60), s = String(secs % 60).padStart(2, '0');
    this.hud.card('MISSION COMPLETE', `<div class="row">FIRST RING · THE RECORDER</div><div class="row">TIME ${m}:${s}</div><div class="row">ALERTS ${R.alerts} · KILLS ${R.kills} · TAKEDOWNS ${R.kos}</div><div class="row">OPTIONAL FINDS ${finds}/4</div><div class="row">SCORE ${score} · RANK ${rank}</div><div class="row" style="color:#ffb43a">Mission 02 unlocked (not yet playable in this build)</div>`, [
      { t: 'MISSION SELECT', f: () => this.scene.start('Missions') }, { t: 'REPLAY', f: () => this.scene.restart({ stage: 'apt1', run: freshRun() }) }]);
  }
  // ======================================================================= update
  update(_, ms) {
    const dt = Math.min(ms / 1000, .05), P = this.player, c = this.controls; c.update(P.x, P.y); this.fx.clear(); this.gfx.clear();
    if (c.take('pause')) this.togglePause();
    if (this.paused || this.busy || (this.over && P.hp > 0 && this.stage === 'office')) { P.sprite.setPosition(P.x, P.y); this.hud.promptText(null); return; }
    if (P.hp <= 0) return;
    const run = this.run; run.t += dt; P.cd -= dt; P.atkPose -= dt; P.hurtT -= dt; P.sneak = c.sneak && this.stage === 'office';
    const spd = P.sneak ? 48 : 82; const mx = c.move.x * spd * dt, my = c.move.y * spd * dt; const moving = (mx || my);
    if (moving) { this.world.move(P, mx, my, PR); P.walk += spd * dt; this.openDoorsNear(P); this.stepT -= dt; if (this.stepT <= 0 && !P.sneak) { this.stepT = .42; this.noise(P.x, P.y, 34, false); } }
    P.ang = c.aimAngle; if (c.take('wpn')) this.cycleWeapon();
    if (c.take('atk') || c.fire) { if (this.stage === 'office' && !Dlg.open) this.attack(); }
    const pose = P.atkPose > 0 ? (P.wpn === 'pistol' ? 'fire' : 'atk') : moving ? ((Math.floor(P.walk / 7) % 2) ? 'w1' : 'w2') : 'idle';
    P.sprite.setPosition(P.x, P.y).setRotation(P.ang).setFrame(`player_${P.wpn}_${pose}`).setAlpha(P.hurtT > 0 ? .6 : 1).setScale(P.sneak ? .92 : 1);
    // interactions
    const near = this.nearest(); this.hud.promptText(near ? (c.touch ? `ACT · ${near.label}` : `E · ${near.label}`) : null); if (c.take('act') && near) this.interact(near);
    // auto pickups
    for (const it of [...this.items]) if ((it.type === 'ammo' || it.type === 'heal') && Math.hypot(it.px - P.x, it.py - P.y) < 12) this.pickup(it, false);
    if (this.stage === 'office') this.updateOffice(dt);
    this.drawRings(dt);
  }
  updateOffice(dt) {
    const P = this.player, R = this.run; let maxSus = 0; this.hidden = false;
    for (const e of this.enemies) { e.update(dt); maxSus = Math.max(maxSus, e.state === 'alert' ? 1 : e.sus); }
    this.hud.suspicion(maxSus); this.updateBullets(dt); this.drawCones(); this.drawRain(dt);
    const tx = P.x / TS, ty = P.y / TS, B = OFFICE.rooms.building, R2 = OFFICE.rooms.room204, W = OFFICE.rooms.westAlley;
    const inside = tx > B.x && tx < B.x + B.w && ty > B.y && ty < 34; if (inside && !this.entered) { this.entered = true; this.updateObjective(); this.hud.toast('Inside'); }
    if (this.entered && !this.room204 && tx > R2.x && tx < R2.x + R2.w && ty > R2.y && ty < R2.y + R2.h) { this.room204 = true; this.updateObjective(); this.hud.toast('Room 204'); }
    if (R.tape && tx > W.x && tx < W.x + W.w && ty > W.y && ty < W.y + W.h) { this.alarmLoop?.stop(); this.over = true; this.cameras.main.fadeOut(500, 0, 0, 0); this.time.delayedCall(600, () => this.showCard('RETURNING', 'HOME', 1900, () => this.scene.restart({ stage: 'apt2', run: this.run }))); }
    if (this.alarm) { this.alarmT += dt; this.fx.fillStyle(0xb3282d, .06 + .05 * Math.sin(this.alarmT * 6)).fillRect(this.cameras.main.scrollX, this.cameras.main.scrollY, 480, 270); }
    for (const e of this.enemies) if (e.state === 'alert' && !e.down && this.stage === 'office') { /* chase handled in AI */ }
  }
  drawCones() {
    const cam = this.cameras.main, g = this.gfx;
    for (const e of this.enemies) {
      if (e.down || e.x < cam.scrollX - 200 || e.x > cam.scrollX + 680 || e.y < cam.scrollY - 200 || e.y > cam.scrollY + 470) continue;
      const alert = e.state === 'alert', half = alert ? 1.15 : .6, range = alert ? 190 : 125, N = 14; const col = alert ? 0xff3355 : (e.sus > .3 ? 0xffb43a : 0xfff3a0);
      g.fillStyle(col, alert ? .13 : .09); g.beginPath(); g.moveTo(e.x, e.y);
      for (let i = 0; i <= N; i++) { const a = e.ang - half + (half * 2) * i / N; let l = 0; while (l < range && !this.world.isSolidTile(Math.floor((e.x + Math.cos(a) * l) / TS), Math.floor((e.y + Math.sin(a) * l) / TS))) l += 6; g.lineTo(e.x + Math.cos(a) * l, e.y + Math.sin(a) * l); }
      g.closePath(); g.fillPath();
    }
  }
  drawRings(dt) { for (let i = this.rings.length - 1; i >= 0; i--) { const r = this.rings[i]; r.r += 260 * dt; r.a -= dt * .8; if (r.a <= 0 || r.r > r.max) { this.rings.splice(i, 1); continue; } this.fx.lineStyle(1, 0x37e6ff, r.a).strokeCircle(r.x, r.y, r.r); } }
  drawRain(dt) { const cam = this.cameras.main; this.fx.lineStyle(1, 0x9fd8ff, .25); for (const l of this.rainLines) { l.y += l.s * dt; l.x -= l.s * .25 * dt; if (l.y > 270) { l.y = -8; l.x = Math.random() * 520; } if (l.x < 0) l.x += 480; this.fx.lineBetween(cam.scrollX + l.x, cam.scrollY + l.y, cam.scrollX + l.x - 2, cam.scrollY + l.y + 6); } }
}
