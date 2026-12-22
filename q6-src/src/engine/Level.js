// Generic mission scene for Missions 02-15. A mission module supplies stages (ASCII map + setup(c)); this scene supplies the shared
// foundations (movement, combat, stealth, sound, doors, items, interactions, darkness, checkpoints, results, cleanup) and the
// perspective-specific layers: Recorder = observation + stealth, Operator = MOMENTUM + dash + ambush, Inspector = flashlight +
// evidence + limited pistol, Aftermath = no combat, darkness + a stalker you hide from.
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
import { parseMap } from './ascii.js';
import { MISSIONS, completeMission } from '../data/campaign.js';
import { Panels } from '../mech/panels.js';
import { ENEMY_GUN, PROFILE, RELOAD, VEST, PLAYER_HP, DYING, clamp } from './combat.js';
const TS = 16, PR = 5;
const SPR = { recorder: 'player', inspector: 'inspector', operator: 'operator', aftermath: 'civ2', all: 'player' };
// Weapon roster. Melee: range/cd/dmg/noise (+ stun for blunt weapons). Guns: mag, pellets, spread, auto. `spr` = which existing sprite set is drawn
// (no new art exists: knife/bat/axe use the pipe frames, shotgun/SMG use the pistol frames — they are distinguished by name, stats, sound and HUD only).
export const WPN = {
  none: { name: 'FISTS', type: 'melee', spr: 'none', dmg: 14, range: 24, cd: .36, noise: 60, info: 'Quiet. Weak.' },
  knife: { name: 'COMBAT KNIFE', type: 'melee', spr: 'pipe', dmg: 28, range: 22, cd: .22, noise: 36, info: 'Fast and quiet. Short reach.' },
  pipe: { name: 'STEEL PIPE', type: 'melee', spr: 'pipe', dmg: 28, range: 30, cd: .52, noise: 85, info: 'Balanced.' },
  bat: { name: 'BASEBALL BAT', type: 'melee', spr: 'pipe', dmg: 30, range: 32, cd: .62, noise: 90, stun: .9, info: 'Stuns what it hits.' },
  axe: { name: 'FIRE AXE', type: 'melee', spr: 'pipe', dmg: 60, range: 30, cd: .98, noise: 115, info: 'Slow. Usually one hit.' },
  pistol: { name: 'PISTOL', type: 'gun', spr: 'pistol', dmg: 30, cd: .34, noise: 260, mag: 6, info: 'Accurate. Loud.' },
  smg: { name: 'SUBMACHINE GUN', type: 'gun', spr: 'pistol', dmg: 14, cd: .09, noise: 300, mag: 24, auto: true, spread: .14, info: 'Hold to fire. Burns ammo.' },
  shotgun: { name: 'SHOTGUN', type: 'gun', spr: 'pistol', dmg: 13, cd: .85, noise: 340, mag: 4, pellets: 6, spread: .5, life: .3, info: 'Wide spread. Short range.' } };
const isGun = (w) => WPN[w]?.type === 'gun';
export const newRun = (mod) => ({ t0: Date.now(), t: 0, kills: 0, kos: 0, alerts: 0, hp: 100, weapons: mod.mech.pistol ? ['none', 'pistol'] : ['none'], wpn: mod.mech.pistol ? 'pistol' : 'none', ammo: mod.mech.pistol || 0, ammoBy: mod.mech.pistol ? { pistol: mod.mech.pistol } : {}, magBy: {}, deaths: 0, picked: [], dead: [], keys: [], docs: [], vars: {}, pts: {}, momPeak: 0, cp: null, caught: 0 });
export class Level extends Phaser.Scene {
  constructor() { super('Level'); }
  init(d) { this.v2 = true; this.mod = d.mod; this.stageName = d.stage || this.mod.start; this.run = d.run || newRun(this.mod); this.retry = !!d.retry; this.spawn0 = d.at || null; }
  // =================================================================== create
  create() {
    clearUI(); const M = this.mod, S = this.stageDef = M.stages[this.stageName], mech = this.mech = { ...M.mech, ...(S.mech || {}) };
    this.cameras.main.setBackgroundColor('#05060a'); this.cameras.main.fadeIn(350);
    this.snd = new Sound(this); this.hud = new HUD(); this.controls = new Controls(this); this.enemies = []; this.npcs = []; this.bullets = []; this.interacts = []; this.items = []; this.zones = []; this.rings = []; this.lights = [];
    this.paused = false; this.busy = false; this.over = false; this.alarm = false; this.hidden = false; this.stepT = 0; this.power = this.run.vars.power !== false; this.cleanups = []; this.mom = 0; this.momIdle = 0; this.dashT = 0; this.dashCd = 0; this.prevSneak = false; this.mark = null;
    this.hud.pause.onclick = () => this.togglePause(); this.hud.notes.style.display = ''; this.hud.notes.onclick = () => { if (!this.busy && !this.over && !this.paused) this.panel('notebook', {}); }; this.hud.mission('Q6 / ' + String(this.mod.id).toUpperCase()); this.hl = this.add.graphics().setDepth(9); this.hud.root.dataset.stage = this.stageName;
    this.gfx = this.add.graphics().setDepth(4); this.fx = this.add.graphics().setDepth(8);
    const P = parseMap(S.map); this.pm = P; this.marks = P.marks; this.build(P);
    const prof = this.prof = PROFILE[M.persp] || PROFILE.recorder; this.run.magBy = this.run.magBy || {}; this.hitStop = 0; this.camOff = { x: 0, y: 0 }; this.kick = { x: 0, y: 0 }; this.bloods = []; this.bloodN = 0;
    this.player = { x: 0, y: 0, ang: 0, hp: this.run.hp, wpn: this.run.wpn, ammo: this.run.ammo, sneak: false, cd: 0, walk: 0, atkPose: 0, hurtT: 0, inv: 0, vx: 0, vy: 0, speedNow: 0, mag: 0, reloadT: 0, reloadMax: 1, recoil: 0, stagger: 0, vest: this.run.vestLeft ?? (mech.vest ?? prof.vest), hits: [], lunge: 0 };
    { const P0 = this.player, w0 = WPN[P0.wpn]; if (w0.type === 'gun') P0.mag = Math.min(P0.ammo, this.run.magBy[P0.wpn] ?? w0.mag); }
    this.player.sprite = this.add.sprite(0, 0, 'chars', `${SPR[M.persp]}_${WPN[this.player.wpn].spr}_idle`).setDepth(6);
    const mw = this.world.w * TS, mh = this.world.h * TS, bw = Math.max(mw, 480), bh = Math.max(mh, 270); this.cameras.main.setBounds((mw - bw) / 2, (mh - bh) / 2, bw, bh); this.cameras.main.startFollow(this.player.sprite, true, .14, .14);
    this.add.rectangle(0, 0, 480, 270, 0x000000, S.dim ?? .22).setOrigin(0).setScrollFactor(0).setDepth(80);
    const dark = S.dark ?? mech.dark; if (dark) this.makeDark(dark);
    if (Save.d.settings.scanlines) this.add.tileSprite(0, 0, 480, 270, 'scan').setOrigin(0).setScrollFactor(0).setDepth(90);
    this.refreshWeapon(); this.hud.health(this.player.hp); this.hud.mom && this.hud.mom(null);
    const st = this.spawn0 || S.start || 'S'; const sp = typeof st === 'string' ? this.at(st) : { x: st.x, y: st.y }; this.player.x = sp.x; this.player.y = sp.y;
    if (S.music !== null) this.snd.music(S.music || M.music || 'amb_room', { volume: .5 });
    this.rain = (S.rain ?? M.rain) ? Array.from({ length: 34 }, () => ({ x: Math.random() * 480, y: Math.random() * 270, s: 200 + Math.random() * 160 })) : null;
    S.setup(this, !!this.retry);
    this.events.once('shutdown', () => { this.dead = true; this.enemies.length = 0; this.bullets.length = 0; this.bloods.length = 0; this.input.keyboard?.off('keydown-R', this._rRetry); this.cleanups.forEach(f => { try { f(); } catch (e) { /* ignore */ } }); Panels.closeAll(); this.snd.music(null); this.sound.stopAll(); this.hud.destroy(); Dlg.open = false; if (window.__q6 && window.__q6.level === this) window.__q6.level = null; });
    window.__q6 = window.__q6 || {}; window.__q6.level = this; window.__q6.order = M.botOrder?.[this.stageName] || [];
  }
  build(P) {
    const map = P.map; this.map = map; this.world = new World(map.w, map.h, TS); this.world.solid.set(map.solid);
    for (let y = 0; y < map.h; y++) for (let x = 0; x < map.w; x++) { const c = map.cells[y * map.w + x]; if (c) this.add.image(x * TS, y * TS, c.set, c.idx).setOrigin(0).setDepth(0); }
    for (const p of P.def.props) { const im = this.add.image(p.x * TS, p.y * TS, 'props', p.k).setOrigin(0).setDepth(p.depth ?? 2); if (p.s) { const f = im.frame; for (let y = p.y; y < Math.ceil(p.y + f.height / TS - .01); y++) for (let x = p.x; x < Math.ceil(p.x + f.width / TS - .01); x++) this.world.setSolid(x, y, 1); } }
    this.doorObjs = {};
    for (const d of P.def.doors) {
      const locked = this.doorLocked(d); const im = this.add.image(d.x * TS, d.y * TS, 'props', this.doorFrame(d, locked, false)).setOrigin(0).setDepth(3);
      const o = { id: d.id, x: d.x, y: d.y, dir: d.dir, open: false, key: d.key || null, power: !!d.power, im, msg: d.msg }; this.world.doors.set(d.y * map.w + d.x, o); this.doorObjs[d.id] = o;
    }
  }
  doorLocked(d) { return (d.key && !this.run.keys.includes(d.key)) || (d.power && !this.power); }
  doorFrame(d, locked, open) { const h = d.dir === 'h'; return open ? (h ? 'door_h_open' : 'door_v_open') : (h ? (locked ? 'door_h_lock' : 'door_h') : (locked ? 'door_v_lock' : 'door_v')); }
  refreshDoors() { for (const o of Object.values(this.doorObjs)) if (!o.open) o.im.setFrame(this.doorFrame(o, this.doorLocked(o), false)); }
  isLocked(o) { return this.doorLocked(o); }
  openDoor(o, quiet) {
    if (o.open || this.isLocked(o)) return; o.open = true; o.im.setFrame(this.doorFrame(o, false, true));
    if (!quiet) { this.snd.play('door', { volume: .45 }); this.noise(o.x * TS + 8, o.y * TS + 8, 34, false); }
    if (this.mod.persp === 'operator' && !quiet) for (const e of this.enemies) if (!e.down && Math.hypot(e.x - (o.x * TS + 8), e.y - (o.y * TS + 8)) < 24) { e.stunT = 1.3; this.gain(10, 'DOOR AMBUSH'); }
  }
  openDoorsNear(a) { for (const o of Object.values(this.doorObjs)) if (!o.open && !this.isLocked(o) && Math.abs(o.x * TS + 8 - a.x) < 17 && Math.abs(o.y * TS + 8 - a.y) < 17) this.openDoor(o); }
  closeDoor(id) { const o = this.doorObjs[id]; if (!o) return; o.open = false; o.im.setFrame(this.doorFrame(o, this.isLocked(o), false)); }
  // =================================================================== authoring API (used by mission modules)
  at(name) { const m = this.marks[name]; if (!m) throw new Error('unknown mark ' + name); return { x: m.x * TS + 8, y: m.y * TS + 8 }; }
  pos(a) { return typeof a === 'string' ? this.at(a) : a; }
  obj(d) {   // {id, at, label, r, once, optional, when(), sprite, run(c)}
    if (d.once && this.run.vars['o_' + d.id]) return null; const p = this.pos(d.at); const o = { r: 26, ...d, x: p.x, y: p.y }; o.im = d.sprite ? this.add.image(p.x, p.y, 'props', d.sprite).setDepth(3) : null; this.interacts.push(o); return o;
  }
  removeObj(id) { const i = this.interacts.findIndex(o => o.id === id); if (i >= 0) { this.interacts[i].im?.destroy(); this.interacts.splice(i, 1); } }
  item(d) { if (this.run.picked.includes(d.id)) return; const p = this.pos(d.at); const im = this.add.image(p.x, p.y, 'props', d.k).setDepth(2.5); const it = { ...d, px: p.x, py: p.y, im }; this.items.push(it); return it; }
  enemy(d) {
    if (d.id && this.run.dead.includes(d.id)) return null; const tp = (a) => { const p = this.marks[a]; return [p.x, p.y]; };
    const def = { hp: 40, kind: 'guard', wpn: 'none', ...d, route: (d.route || [d.at]).map(tp), at: tp(d.at || d.route[0]) }; const e = new Enemy(this, def); this.enemies.push(e); if (d.tint) e.sprite.setTint(d.tint); return e;
  }
  npc(d) { const p = this.pos(d.at); const s = this.add.sprite(p.x, p.y, 'chars', `${d.kind || 'civ'}_none_idle`).setDepth(5).setRotation(d.face || 0); if (d.tint) s.setTint(d.tint); const n = { ...d, x: p.x, y: p.y, sprite: s, fleeT: 0 }; this.npcs.push(n); if (d.talk) this.obj({ id: d.id, at: p, label: d.label || 'TALK', r: 24, optional: d.optional, run: d.talk }); return n; }
  zone(id, d) { const z = { id, once: true, ...d }; if (z.once && this.run.vars['z_' + id]) return; this.zones.push(z); }
  light(at, r = 60) { const p = this.pos(at); this.lights.push({ x: p.x, y: p.y, r }); }
  flag(n, v = true) { return Flags.set(n, v); }
  has(n) { return Flags.has(n); }
  decide(n, v) { const D = Save.d.decisions; if (!(n in D)) { D[n] = v; Flags.set(n, v); Save.commit(); return true; } if (D[n] !== v) { (Save.d.replayChoices = Save.d.replayChoices || {})[n] = v; Save.commit(); } return false; }
  v(k, d) { return k in this.run.vars ? this.run.vars[k] : d; } setv(k, val) { this.run.vars[k] = val; return val; }
  say(lines) { this.busy = true; return Dlg.say(lines).finally(() => { this.busy = false; this.controls.flush(); }); }
  ask(opts) { this.busy = true; return Dlg.choose(opts).finally(() => { this.busy = false; this.controls.flush(); }); }
  objective(t, s = '') { this.hud.objective(t, s); this.run.obj = [t, s]; }
  toast(t, ms) { this.hud.toast(t, ms); }
  checkpoint(label) { this.run.cp = { stage: this.stageName, x: this.player.x, y: this.player.y, label }; this.hud.toast('CHECKPOINT', 1200); }
  award(k, n) { this.run.pts[k] = (this.run.pts[k] || 0) + n; }
  doc(id, title, body, flag, opt = {}) {   // evidence: modal + inventory + archive + flag; first time only unless again:true
    if (!this.run.docs.find(d => d.id === id)) this.run.docs.push({ id, title, body, kind: opt.kind || 'doc' });
    if (!Save.d.archive[id]) { Save.d.archive[id] = { t: title, m: this.mod.id }; if (flag) Flags.set(flag, true); else Save.commit(); }
    this.busy = true; return new Promise(r => this.hud.card(title, body, [{ t: 'CLOSE', f: r }])).then(() => { this.busy = false; this.controls.flush(); this.hud.toast(`${opt.kind === 'audio' ? 'Recording' : 'Evidence'}: ${title}`, 1800); });
  }
  haveDoc(id) { return !!this.run.docs.find(d => d.id === id); }
  card(a, b, ms = 2200) { return new Promise(res => { this.busy = true; this.snd.play('dial', { volume: .3 }); const ov = document.createElement('div'); ov.className = 'q6ov'; ov.innerHTML = `<div style="text-align:center;font:800 22px monospace;letter-spacing:.3em;color:#37e6ff">${a}<div style="color:#ffb43a;font-size:15px;margin-top:10px">${b || ''}</div></div>`; document.getElementById('q6ui').appendChild(ov); setTimeout(() => { ov.remove(); this.busy = false; res(); }, ms); }); }
  go(stage, opts = {}) { this.busy = true; this.over = true; this.cameras.main.fadeOut(420, 0, 0, 0); this.time.delayedCall(460, () => this.scene.restart({ mod: this.mod, stage, run: this.run, at: opts.at })); }
  setPower(on) { this.power = on; this.run.vars.power = on; this.refreshDoors(); this.hud.toast(on ? 'Power restored' : 'Power cut', 1800); this.snd.play(on ? 'click' : 'ko', { volume: .4 }); }
  stun(x, y, r, t) { let n = 0; for (const e of this.enemies) if (!e.down && Math.hypot(e.x - x, e.y - y) < r) { e.stunT = t; n++; } this.noise(x, y, 90); return n; }
  panel(kind, def) { this.busy = true; return Panels.open(kind, this, def).finally(() => { this.busy = false; this.controls.flush(); }); }
  startAlarm(quiet) { if (this.alarm) return; this.alarm = true; this.alarmT = 0; this.alarmLoop = this.sound.add('alarm', { loop: true, volume: .26 * Save.d.settings.sfx }); this.alarmLoop.play(); this.cleanups.push(() => this.alarmLoop?.stop()); if (!quiet) for (const e of this.enemies) e.toAlert(this.player.x, this.player.y, true); }
  stopAlarm() { this.alarm = false; this.alarmLoop?.stop(); }
  // =================================================================== helpers
  noise(x, y, radius, ring = true, src = null) { if (ring && radius > 50) this.rings.push({ x, y, r: 4, max: Math.min(radius, 200), a: .5 }); for (const e of this.enemies) if (e !== src) e.hear(x, y, radius); for (const n of this.npcs) if (n.flee && Math.hypot(n.x - x, n.y - y) < radius * .8) n.fleeT = 4; }
  floatText(x, y, t) { const o = this.add.text(x, y, t, { fontFamily: 'system-ui,"Noto Sans Thai",sans-serif', fontSize: '9px', color: '#ffe08a', stroke: '#000', strokeThickness: 2 }).setOrigin(.5).setDepth(20); this.tweens.add({ targets: o, y: y - 12, alpha: 0, duration: 1500, onComplete: () => o.destroy() }); }
  onEnemyAlerted(e, silent) { if (e && !silent) for (const o of this.enemies) if (o !== e && !o.down && Math.hypot(o.x - e.x, o.y - e.y) < 110) o.shout(this.player.x + (Math.random() - .5) * 30, this.player.y + (Math.random() - .5) * 30); if (e && e.kind === 'radio') for (const o of this.enemies) if (o !== e && !o.down) o.toAlert(this.player.x, this.player.y, true); if (this.run.vars.noAlertCount) return; this.run.alerts++; if (!this.alertToasted) { this.alertToasted = true; this.hud.toast('You have been spotted', 1800); } }
  onEnemyKilled(e) { this.run.kills++; this.dropWeapon(e); this.snd.play('hit', { volume: .6 }); if (e.def.id) this.run.dead.push(e.def.id); this.gain(14, 'KILL'); this.mod.onKill?.(this, e); }
  onEnemyWounded(e) { this.hitStop = Math.max(this.hitStop, .06); this.cameras.main.shake(60, .0018); }
  blood(x, y, s = 1) { let im; if (this.bloods.length < 48) { im = this.add.image(x, y, 'props', 'blood').setDepth(1); this.bloods.push(im); } else { im = this.bloods[this.bloodN++ % 48]; im.setPosition(x, y); } im.setScale(s).setRotation(Math.random() * 6).setAlpha(.8); }
  onEnemyKO(e) { this.run.kos++; this.snd.play('ko', { volume: .6 }); if (e.def.id) this.run.dead.push(e.def.id); this.gain(10, 'TAKEDOWN'); }
  dropWeapon(e) {   // enemies drop what they were carrying (Hotline Miami style), once
    const w = e.def.wpn; if (!w || w === 'none' || !WPN[w] || e.def.stalker || this.mech.combat === 'none') return; const id = `drop_${this.stageName}_${e.def.id || Math.round(e.x) + '_' + Math.round(e.y)}`; if (this.run.picked.includes(id)) return;
    this.item({ id, type: 'weapon', wpn: w, k: WPN[w].spr === 'pistol' ? 'pistol' : 'pipe', at: { x: e.x, y: e.y }, n: isGun(w) ? Math.ceil(WPN[w].mag / 2) : 0, label: WPN[w].name }); }
  dropItem(id, x, y) { const d = this.stageDef.drops?.[id]; if (d && !this.run.picked.includes(id)) { this.item({ ...d, id, at: { x, y } }); this.hud.toast(d.msg || 'Item dropped', 2000); } }
  enemyShoot(e, ang, o = {}) {
    const g = o.gun || e.gun || ENEMY_GUN.pistol; this.snd.at('shot', e.x, e.y, { volume: g.snd.vol, rate: g.snd.rate }); this.noise(e.x, e.y, g.noise, true, e);
    for (let k = 0; k < g.pellets; k++) { const a = ang + (g.pellets > 1 ? (Math.random() - .5) * g.spread * 2 : 0);
      this.bullets.push({ x: e.x + Math.cos(a) * 12, y: e.y + Math.sin(a) * 12, vx: Math.cos(a) * g.spd, vy: Math.sin(a) * g.spd, from: 'e', dmg: g.dmg, ang: a, life: g.life, who: { kind: e.kind, wpn: e.wpn, dying: !!o.dying }, im: this.add.image(e.x, e.y, 'props', 'bullet').setRotation(a).setDepth(7) }); }
    const fl = this.add.image(e.x + Math.cos(ang) * 14, e.y + Math.sin(ang) * 14, 'props', 'flash').setDepth(7).setRotation(ang).setBlendMode(Phaser.BlendModes.ADD).setScale(g.pellets > 1 ? 1.4 : .8); this.time.delayedCall(50, () => fl.destroy());
  }
  enemyMelee(e, o = {}) { const m = e.mel; this.snd.at('swing', e.x, e.y, { volume: .5 }); if (Math.hypot(this.player.x - e.x, this.player.y - e.y) < m.reach + 2) { if (e.def.stalker) this.caught(); else this.hurtPlayer(m.dmg * (o.dying ? .8 : 1), { kind: e.kind, wpn: e.wpn, melee: true, dying: !!o.dying, from: Math.atan2(e.y - this.player.y, e.x - this.player.x) }); } }
  // Player damage. n = raw damage (player HP is 100). The vest (Inspector) takes the next VEST.hits hits at 60% (bullets) / 75% (melee).
  hurtPlayer(n, info = {}) {
    const P = this.player; if (P.hp <= 0 || this.over || P.inv > 0 || window.__q6?.god) return;
    let vestNote = false; if (P.vest > 0 && n > 5) { n *= info.melee ? VEST.melee : VEST.gun; P.vest--; this.run.vestLeft = P.vest; vestNote = true; this.hud.toast(P.vest > 0 ? 'VEST HIT' : 'VEST GONE', 900); this.refreshWeapon(); }
    P.hp -= n; P.hurtT = .2; P.stagger = this.mod.persp === 'recorder' ? .32 : .18; this.run.hp = P.hp; P.hits.push({ kind: info.kind || '?', wpn: info.wpn || '?', melee: !!info.melee, dying: !!info.dying, vest: vestNote });
    this.snd.play('hurt', { volume: .7 }); { const cv = this.game.canvas.getBoundingClientRect(), cam = this.cameras.main, k = cv.width / cam.width; this.hud.hurt(info.from, cv.left + (P.x - cam.worldView.x) * k, cv.top + (P.y - cam.worldView.y) * k, Math.min(cv.width, cv.height) * .14); } this.hud.health(P.hp); this.cameras.main.shake(70, .003); this.hitStop = Math.max(this.hitStop, .07);
    if (this.mod.persp === 'operator') this.mom = Math.max(0, this.mom - 20); if (P.hp <= 0) this.playerDown();
  }
  refreshWeapon() {
    const P = this.player, w = WPN[P.wpn], gun = isGun(P.wpn); this.hud.vest(P.vest || 0);
    this.hud.weaponState({ id: P.wpn, name: w.name, mag: gun ? P.mag : undefined, reserve: gun ? Math.max(0, P.ammo - P.mag) : 0, maxMag: w.mag || 6, reloading: P.reloadT > 0 });
  }
  setWpn(w) {
    const P = this.player, R = this.run; R.ammoBy = R.ammoBy || {}; R.magBy = R.magBy || {}; R.ammoBy[P.wpn] = P.ammo; R.magBy[P.wpn] = P.mag; P.wpn = w; R.wpn = w; P.ammo = R.ammoBy[w] || 0; R.ammo = P.ammo;
    P.mag = isGun(w) ? Math.min(P.ammo, R.magBy[w] ?? WPN[w].mag) : 0; P.reloadT = 0; P.cd = Math.max(P.cd, this.prof.draw); this.refreshWeapon();
  }
  giveAmmo(w, n) { const P = this.player, R = this.run; R.ammoBy = R.ammoBy || {}; if (P.wpn === w) { P.ammo += n; R.ammoBy[w] = P.ammo; } else R.ammoBy[w] = (R.ammoBy[w] || 0) + n; R.ammo = P.ammo; this.refreshWeapon(); }
  startReload() {
    const P = this.player, w = WPN[P.wpn]; if (!isGun(P.wpn) || P.reloadT > 0 || P.mag >= w.mag || P.ammo <= P.mag || P.hp <= 0) return false;
    P.reloadMax = P.reloadT = (RELOAD[P.wpn] || 1) * this.prof.rl; this.snd.play('click', { volume: .5, rate: .75 }); this.refreshWeapon(); return true;
  }
  // MOMENTUM (Operator): gain from takedowns, ambushes and dashing through fights; decays when you stop. Tier = 0..3 (x1..x4).
  get tier() { return this.mod.persp === 'operator' ? Math.min(3, Math.floor(this.mom / 25)) : 0; }
  gain(n, why) { if (this.mod.persp !== 'operator') return; const t0 = this.tier; this.mom = Math.min(100, this.mom + n); this.momIdle = 0; this.run.momPeak = Math.max(this.run.momPeak, this.mom); this.award('momentum', n * (1 + this.tier)); if (this.tier > t0) this.hud.toast(`MOMENTUM x${this.tier + 1}`, 1100); }
  setDark(l) { this.darkLevel = l; if (!this.darkCtx) this.makeDark(l); }
  // =================================================================== darkness + flashlight
  makeDark(level) {
    this.darkLevel = level; this.darkTex = this.textures.createCanvas('dk' + Date.now(), 480, 270); this.darkCtx = this.darkTex.getContext(); this.darkImg = this.add.image(0, 0, this.darkTex).setOrigin(0).setScrollFactor(0).setDepth(85);
    this.cleanups.push(() => this.darkTex?.destroy());
  }
  drawDark() {
    const g = this.darkCtx, cam = this.cameras.main, P = this.player, lvl = this.power || this.mech.darkAlways ? this.darkLevel : Math.max(this.darkLevel, .96);
    g.globalCompositeOperation = 'source-over'; g.clearRect(0, 0, 480, 270); g.fillStyle = `rgba(2,3,8,${lvl})`; g.fillRect(0, 0, 480, 270); g.globalCompositeOperation = 'destination-out';
    const sx = P.x - cam.scrollX, sy = P.y - cam.scrollY, R = this.mech.flashR || 150, a0 = P.ang, half = .55;
    const gr = g.createRadialGradient(sx, sy, 6, sx, sy, 34); gr.addColorStop(0, 'rgba(0,0,0,.95)'); gr.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = gr; g.beginPath(); g.arc(sx, sy, 34, 0, 7); g.fill();
    g.beginPath(); g.moveTo(sx, sy); const N = 22;
    for (let i = 0; i <= N; i++) { const a = a0 - half + 2 * half * i / N; let l = 0; while (l < R && !this.world.isSolidTile(Math.floor((P.x + Math.cos(a) * l) / TS), Math.floor((P.y + Math.sin(a) * l) / TS))) l += 4; g.lineTo(sx + Math.cos(a) * l, sy + Math.sin(a) * l); }
    g.closePath(); const g2 = g.createRadialGradient(sx, sy, 10, sx, sy, R); g2.addColorStop(0, 'rgba(0,0,0,.95)'); g2.addColorStop(1, 'rgba(0,0,0,.05)'); g.fillStyle = g2; g.fill();
    if (this.power) for (const L of this.lights) { const lx = L.x - cam.scrollX, ly = L.y - cam.scrollY; const g3 = g.createRadialGradient(lx, ly, 4, lx, ly, L.r); g3.addColorStop(0, 'rgba(0,0,0,.9)'); g3.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = g3; g.beginPath(); g.arc(lx, ly, L.r, 0, 7); g.fill(); }
    this.darkTex.refresh();
  }
  // =================================================================== interaction
  actVerb(n) {
    if (n.kind === 'door') return 'TRY DOOR'; const L = String(n.label || '').toLowerCase();
    if (n.kind === 'item') { const t = n.it.type; return t === 'weapon' || t === 'ammo' || t === 'key' ? 'TAKE' : t === 'heal' ? 'USE' : 'INSPECT'; }
    if (/answer|phone|ringing/.test(L)) return 'ANSWER'; if (/^hide|— hide|\bhide\b/.test(L)) return 'HIDE'; if (/speak|talk|question/.test(L)) return 'TALK';
    if (/^take|^pick/.test(L)) return 'TAKE'; if (/^leave|exit|stairs|hatch|elevator|alley|door|— leave/.test(L)) return /door/.test(L) && !/leave|exit/.test(L) ? 'OPEN' : 'GO';
    if (/^read|newspaper|register|index|log|case file|photo|note|footage|file/.test(L)) return 'INSPECT'; return 'USE';
  }
  drawHL(n, dt) {   // subtle pulsing corner brackets on the thing that ACT / E will use
    const g = this.hl; g.clear(); if (!n || this.busy || this.over) return; this.hlT = (this.hlT || 0) + dt; const it = n.it, o = n.o;
    const x = n.kind === 'item' ? it.px : n.kind === 'door' ? o.x * TS + 8 : o.x, y = n.kind === 'item' ? it.py : n.kind === 'door' ? o.y * TS + 8 : o.y, r = 11 + Math.sin(this.hlT * 6) * 1.2, a = .55 + Math.sin(this.hlT * 6) * .2;
    g.lineStyle(1, 0xffb43a, a); for (const [sx, sy] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) { g.beginPath(); g.moveTo(x + sx * r, y + sy * (r - 4)); g.lineTo(x + sx * r, y + sy * r); g.lineTo(x + sx * (r - 4), y + sy * r); g.strokePath(); }
  }
  nearest() {
    const P = this.player; let best = null, bd = 1e9;
    for (const it of this.items) { const d = Math.hypot(it.px - P.x, it.py - P.y); if (d < 24 && d < bd) { bd = d; best = { kind: 'item', it, label: it.label }; } }
    for (const o of this.interacts) { if (o.when && !o.when(this)) continue; const d = Math.hypot(o.x - P.x, o.y - P.y); if (d < o.r && d < bd) { bd = d; best = { kind: 'obj', o, label: typeof o.label === 'function' ? o.label(this) : o.label }; } }
    for (const o of Object.values(this.doorObjs)) { if (o.open || !this.isLocked(o)) continue; const d = Math.hypot(o.x * TS + 8 - P.x, o.y * TS + 8 - P.y); if (d < 28 && d < bd) { bd = d; best = { kind: 'door', o, label: o.power && !this.power ? 'NO POWER' : 'LOCKED' }; } }
    return best;
  }
  async interact(n) {
    if (this.busy || Dlg.open) return;
    if (n.kind === 'obj') { const o = n.o; if (this.hiding) { this.unhide(); return; } if (o.once) { this.run.vars['o_' + o.id] = 1; this.removeObj(o.id); } try { await o.run(this, o); } catch (e) { console.error('[Q6] interaction failed', o.id, e); } if (o.hide) return; return; }
    if (n.kind === 'door') { this.snd.play('empty', { volume: .4 }); this.hud.toast(n.o.msg || (n.o.power && !this.power ? 'No power to the door' : 'Locked'), 1500); return; }
    this.pickup(n.it);
  }
  hide(spot) { this.hiding = spot; this.hidden = true; this.player.sprite.setAlpha(.35); this.hud.toast('Hidden — E to leave', 1400); }
  unhide() { this.hiding = null; this.hidden = false; this.player.sprite.setAlpha(1); }
  async pickup(it) {
    const P = this.player, R = this.run; const take = () => { it.im.destroy(); this.items.splice(this.items.indexOf(it), 1); R.picked.push(it.id); this.snd.play('pickup', { volume: .6 }); };
    if (it.type === 'ammo') { take(); const w = it.wpn || (isGun(P.wpn) ? P.wpn : 'pistol'); this.giveAmmo(w, it.n); this.hud.toast(`+${it.n} ${WPN[w].name.toLowerCase()} ammo`); return; }
    if (it.type === 'heal') { if (P.hp >= 100) return; take(); P.hp = Math.min(100, P.hp + it.n); R.hp = P.hp; this.hud.health(P.hp); this.hud.toast('Medkit used'); return; }
    if (it.type === 'weapon') { take(); if (!R.weapons.includes(it.wpn)) R.weapons.push(it.wpn); this.setWpn(it.wpn); if (isGun(it.wpn)) { this.giveAmmo(it.wpn, it.n || WPN[it.wpn].mag); P.mag = Math.min(P.ammo, WPN[it.wpn].mag); this.run.magBy[it.wpn] = P.mag; this.refreshWeapon(); } this.hud.toast(`Picked up: ${WPN[it.wpn].name}`); return; }
    if (it.type === 'key') { take(); R.keys.push(it.key); this.refreshDoors(); this.hud.toast(`${it.label} acquired`); return; }
    if (it.type === 'doc') { take(); await this.doc(it.id, it.title, it.body, it.flag, { kind: it.kind }); it.after?.(this); return; }
  }
  // =================================================================== combat
  cycleWeapon() { const R = this.run, P = this.player, i = R.weapons.indexOf(P.wpn); this.setWpn(R.weapons[(i + 1) % R.weapons.length]); this.snd.play('click', { volume: .5 }); }
  attack() {
    const P = this.player, cm = this.mech.combat; if (cm === 'none' || P.cd > 0 || P.hp <= 0) return; const w = WPN[P.wpn], R = this.run, pf = this.prof;
    if (isGun(P.wpn)) {
      if (P.reloadT > 0) return;
      if (P.ammo <= 0) {   // empty: throw the weapon (stuns what it hits), then fall back to the best melee weapon
        this.snd.play('swing', { volume: .6 }); P.cd = .5; P.atkPose = .1; R.weapons = R.weapons.filter((x) => x !== P.wpn); const thrown = P.wpn;
        this.bullets.push({ x: P.x + Math.cos(P.ang) * 12, y: P.y + Math.sin(P.ang) * 12, vx: Math.cos(P.ang) * 250, vy: Math.sin(P.ang) * 250, from: 'p', dmg: 12, ang: P.ang, thrown: true, life: .55, spin: 18, im: this.add.image(P.x, P.y, 'props', 'pistol').setDepth(7) });
        this.setWpn(R.weapons.find((x) => !isGun(x) && x !== 'none') || R.weapons.find((x) => isGun(x)) || 'none'); this.hud.toast(`Threw the empty ${WPN[thrown].name.toLowerCase()}`, 1200); return;
      }
      if (P.mag <= 0) { this.startReload(); return; }
      P.ammo--; P.mag--; R.ammoBy[P.wpn] = P.ammo; R.magBy[P.wpn] = P.mag; R.ammo = P.ammo; P.cd = w.cd; P.atkPose = .08;
      const heavy = !!w.pellets, rapid = !!w.auto; this.snd.play('shot', { volume: heavy ? .9 : rapid ? .5 : .7, rate: heavy ? .62 : rapid ? 1.3 : 1 }); this.noise(P.x, P.y, w.noise);
      const half = (w.spread || .025) * pf.spread + P.recoil * .07 + (P.speedNow > 50 ? .03 : 0), n = w.pellets || 1;   // aim error: weapon spread x perspective + recoil + moving
      for (let k = 0; k < n; k++) { const a = P.ang + (Math.random() - .5) * 2 * half, sp = 330 * (w.pellets ? .85 + Math.random() * .3 : 1);
        this.bullets.push({ x: P.x + Math.cos(a) * 14, y: P.y + Math.sin(a) * 14, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, from: 'p', dmg: w.dmg * (1 + .2 * this.tier), ang: a, life: w.life || 1.2, im: this.add.image(P.x, P.y, 'props', 'bullet').setRotation(a).setDepth(7) }); }
      P.recoil = Math.min(1, P.recoil + (rapid ? .2 : heavy ? .9 : .5)); const kk = heavy ? 3.2 : rapid ? .8 : 1.6; this.kick.x -= Math.cos(P.ang) * kk; this.kick.y -= Math.sin(P.ang) * kk; this.cameras.main.shake(heavy ? 80 : 40, heavy ? .003 : .0012);
      const fl = this.add.image(P.x + Math.cos(P.ang) * 18, P.y + Math.sin(P.ang) * 18, 'props', 'flash').setDepth(7).setRotation(P.ang).setBlendMode(Phaser.BlendModes.ADD).setScale(heavy ? 1.6 : 1); this.time.delayedCall(60, () => fl.destroy());
      this.refreshWeapon(); if (P.mag <= 0 && P.ammo > 0) this.startReload(); return;
    }
    P.cd = w.cd * (this.mod.persp === 'operator' ? .8 : 1); P.atkPose = .12; this.snd.play('swing', { volume: .5 }); P.vx += Math.cos(P.ang) * 70; P.vy += Math.sin(P.ang) * 70;   // a short lunge into the swing
    let hit = null, hd = 1e9;
    for (const e of this.enemies) { if (e.down) continue; const d = Math.hypot(e.x - P.x, e.y - P.y); if (d < w.range && Math.abs(angDiff(Math.atan2(e.y - P.y, e.x - P.x), P.ang)) < 1.05 && d < hd && this.world.los(P.x, P.y, e.x, e.y)) { hd = d; hit = e; } }
    if (!hit) { this.noise(P.x, P.y, 28, false); return; }
    const behind = Math.abs(angDiff(P.ang, hit.ang)) < 1.0, unaware = (hit.state === 'patrol' || hit.state === 'suspect' || hit.state === 'investigate') && hit.sus < 1;
    if (behind && unaware) { hit.die(true); this.noise(P.x, P.y, 26, false); this.hud.toast('Silent takedown', 1100); this.hitStop = Math.max(this.hitStop, .05); }
    else { hit.hurt(w.dmg * (1 + .25 * this.tier), P.ang); if (w.stun && !hit.down) this.stun(hit.x, hit.y, 6, w.stun); this.noise(P.x, P.y, w.noise); this.gain(7, 'HIT'); this.hitStop = Math.max(this.hitStop, hit.fatal ? .07 : .045); this.cameras.main.shake(50, hit.fatal ? .0025 : .0015); this.snd.play('hit', { volume: .5, rate: .9 }); }
  }
  updateBullets(dt) {
    for (let i = this.bullets.length - 1; i >= 0; i--) {
      const b = this.bullets[i]; b.life -= dt; let dead = b.life <= 0;
      for (let s = 0; s < 3 && !dead; s++) {
        b.x += b.vx * dt / 3; b.y += b.vy * dt / 3; if (this.world.isSolidTile(Math.floor(b.x / TS), Math.floor(b.y / TS))) dead = true;
        else if (b.from === 'p') { for (const e of this.enemies) if (!e.down && Math.hypot(e.x - b.x, e.y - b.y) < 8) { e.hurt(b.dmg, b.ang || 0); if (b.thrown) this.stun(e.x, e.y, 6, 1.6); dead = true; if (e.fatal) this.hitStop = Math.max(this.hitStop, e.dying ? .06 : .05); if (this.mod.persp === 'operator') this.gain(b.thrown ? 8 : 6, b.thrown ? 'THROW' : 'SHOT'); break; } }
        else if (Math.hypot(this.player.x - b.x, this.player.y - b.y) < 7) { this.hurtPlayer(b.dmg, { kind: b.who?.kind, wpn: b.who?.wpn, dying: b.who?.dying, from: b.ang + Math.PI }); dead = true; }
      }
      b.im.setPosition(b.x, b.y); if (b.spin) b.im.rotation += b.spin * dt; if (dead) { b.im.destroy(); this.bullets.splice(i, 1); }
    }
  }
  caught() {   // Aftermath: the figure finds you. No death: you are returned to the last checkpoint and it forgets you.
    if (this.over || this.caughtT > 0) return; this.caughtT = 2; this.run.caught++; this.run.vars.everCaught = true; this.cameras.main.flash(300, 255, 255, 255); this.snd.play('hurt', { volume: .6 }); this.hud.toast('It found you. You wake near where you started.', 2600);
    const cp = this.run.cp; if (cp && cp.stage === this.stageName) { this.player.x = cp.x; this.player.y = cp.y; } for (const e of this.enemies) if (e.def.stalker) { e.state = 'patrol'; e.sus = 0; e.path = null; e.x = e.route[0].x; e.y = e.route[0].y; }
    this.unhide();
  }
  deathCause() {
    const h = this.player.hits, last = h[h.length - 1] || {}, name = { guard: 'a guard', radio: 'a radio operator', supervisor: 'a supervisor', recovery: 'a recovery agent', custodian: 'the custodian' }[last.kind] || 'an enemy';
    const how = last.melee ? `struck by ${name}${last.wpn && last.wpn !== 'none' ? ` (${last.wpn})` : ' (bare hands)'}` : `shot by ${name}${last.wpn ? ` (${last.wpn})` : ''}`;
    const tip = last.melee ? 'Step back out of the swing — they wind up first — then hit them before they recover.' : 'Break their line of sight and keep moving sideways; bullets take time to arrive. Shots to the back are one-hit kills for you, too.';
    return `${how.charAt(0).toUpperCase() + how.slice(1)}${last.dying ? ' — a dying enemy’s last action' : ''}. ${h.length} hit${h.length === 1 ? '' : 's'} taken${h.some(x => x.vest) ? ' (vest absorbed part)' : ''}.<br><small>${tip}</small>`;
  }
  playerDown() {
    this.over = true; this.run.deaths++; const P = this.player; P.sprite.setFrame(`${SPR[this.mod.persp]}_dead`); this.snd.play('ko', { volume: .8 }); this.alarmLoop?.stop(); this.controls.disabled = true; this.cameras.main.shake(120, .004);
    const retry = () => { this.run.hp = PLAYER_HP; this.run.vestLeft = undefined; const cp = this.run.cp; this.scene.restart({ mod: this.mod, stage: cp ? cp.stage : this.stageName, run: this.run, retry: true, at: cp ? { x: cp.x, y: cp.y } : null }); };
    let close = null; this._rRetry = () => { if (this.dead) return; close && close(); retry(); }; this.input.keyboard?.once('keydown-R', this._rRetry);
    this.time.delayedCall(450, () => { if (this.dead) return; close = this.hud.card('SIGNAL LOST', this.deathCause() + '<br><small>R — retry</small>', [
      { t: this.run.cp ? 'RETRY FROM CHECKPOINT' : 'RETRY STAGE', f: () => { this.input.keyboard?.off('keydown-R', this._rRetry); retry(); } },
      { t: 'MISSION SELECT', f: () => { this.input.keyboard?.off('keydown-R', this._rRetry); this.scene.start('Missions'); } }]); });
  }
  togglePause() {
    if (this.over || this.busy || this.paused) return; this.paused = true; this.snd.play('click', { volume: .4 });
    this.hud.card('PAUSED', 'WASD move · mouse aim · click/Space attack · Shift sneak (Operator: dash) · E interact · Q weapon · R reload<div style="margin-top:10px;text-align:left;font:600 12px/1.6 monospace;color:#cfe3f5"><b style="color:#ffb43a">ARMORY</b><br>' + (this.mech.combat === 'none' ? 'No weapons on this assignment.' : this.run.weapons.map((x) => `${x === this.player.wpn ? '▶' : '·'} ${WPN[x].name}${isGun(x) ? ' [' + (x === this.player.wpn ? this.player.ammo : (this.run.ammoBy?.[x] || 0)) + ']' : ''} — ${WPN[x].info}`).join('<br>')) + '</div>', [
      { t: 'RESUME', f: () => { this.paused = false; this.controls.flush(); } },
      { t: 'RESTART MISSION', f: () => { this.paused = false; this.scene.restart({ mod: this.mod, stage: this.mod.start, run: newRun(this.mod) }); } },
      { t: 'MISSION SELECT', f: () => { this.paused = false; this.scene.start('Missions'); } }]);
  }
  // =================================================================== results
  finish(extra = {}) {
    const R = this.run, M = this.mod; this.over = true; this.busy = true; this.stopAlarm(); const secs = Math.floor((Date.now() - R.t0) / 1000);
    const p = M.persp; let score = 1000, rows = [];
    const pts = Object.values(R.pts).reduce((a, b) => a + b, 0), docs = R.docs.length;
    if (p === 'recorder') { score += (R.alerts === 0 ? 400 : R.alerts <= 2 ? 200 : 0) + docs * 60 + pts - R.kills * 60 - R.deaths * 150; rows.push(`ALERTS ${R.alerts}`, `RECORDINGS & EVIDENCE ${docs}`); }
    else if (p === 'operator') { score += Math.round(R.momPeak * 8) + pts * 2 + docs * 50 - R.deaths * 150; rows.push(`PEAK MOMENTUM ${Math.round(R.momPeak)}`, `KILLS ${R.kills} · TAKEDOWNS ${R.kos}`); }
    else if (p === 'inspector') { score += docs * 70 + pts - R.deaths * 150 + (R.alerts === 0 ? 150 : 0); rows.push(`EVIDENCE ${docs}`, `DEDUCTION & INTERVIEW POINTS ${pts}`); }
    else { score += docs * 80 + pts + (R.caught === 0 ? 300 : 0) - R.deaths * 100; rows.push(`EVIDENCE ${docs}`, `TIMES FOUND ${R.caught}`); }
    score = Math.max(0, Math.round(score + (extra.bonus || 0))); const rank = score >= 1800 ? 'S' : score >= 1400 ? 'A' : score >= 1000 ? 'B' : 'C';
    Flags.set(`q6_ch${String(M.n).padStart(2, '0')}_completed`, true);
    completeMission(Save.d, M.id, { score, rank, time: secs, collect: R.docs.map(d => d.id) }); const nx = MISSIONS[M.n]; if (nx && !Save.d.progress.unlocked.includes(nx.id)) Save.d.progress.unlocked.push(nx.id); Save.commit();
    const m = Math.floor(secs / 60), s = String(secs % 60).padStart(2, '0');
    this.hud.card('MISSION COMPLETE', `<div class="row">${M.title} · ${({ recorder: 'THE RECORDER', operator: 'THE PREVIOUS OPERATOR', inspector: 'THE INSPECTOR', aftermath: 'THE AFTERMATH', all: 'ALL FOUR' })[p]}</div><div class="row">TIME ${m}:${s}</div>${rows.map(r => `<div class="row">${r}</div>`).join('')}${(extra.rows || []).map(r => `<div class="row">${r}</div>`).join('')}<div class="row">SCORE ${score} · RANK ${rank}</div>`, [
      { t: 'MISSION SELECT', f: () => this.scene.start('Missions') }, { t: 'REPLAY', f: () => this.scene.restart({ mod: this.mod, stage: this.mod.start, run: newRun(this.mod) }) }]);
    window.__q6.lastResult = { id: M.id, score, rank };
  }
  // =================================================================== update
  update(_, ms) {
    if (this.dead) return; let dt = Math.min(ms / 1000, .05); const P = this.player, c = this.controls, M = this.mod; c.update(P.x, P.y); this.fx.clear(); this.gfx.clear(); this.caughtT = Math.max(0, (this.caughtT || 0) - dt);
    if (c.take('pause')) this.togglePause();
    if (this.paused || this.busy || Dlg.open || this.over) { P.sprite.setPosition(P.x, P.y); this.hud.promptText(null); if (this.darkCtx) this.drawDark(); return; }
    if (P.hp <= 0) return; const run = this.run, rdt = dt; if (this.hitStop > 0) { this.hitStop -= dt; dt *= .12; } run.t += rdt; P.cd -= dt; P.atkPose -= dt; P.hurtT -= dt; P.inv -= dt; this.dashCd -= dt;
    const op = M.persp === 'operator', stealthy = !op && this.mech.stealth !== false;
    P.sneak = stealthy && c.sneak; const sn = !!c.sneak; if (op && sn && !this.prevSneak && this.dashCd <= 0 && !this.hiding) { this.dashT = .16; this.dashCd = 1.1; P.inv = .2; this.snd.play('swing', { volume: .4 }); } this.prevSneak = sn;
    if (op) { this.momIdle += dt; if (this.momIdle > 1.4) this.mom = Math.max(0, this.mom - 9 * dt); this.hud.mom && this.hud.mom(this.mom, this.tier); }
    let spd = P.sneak ? 48 : (this.mech.speed || (op ? 96 : 82)); if (op) spd *= 1 + .05 * this.tier; if (this.dashT > 0) { spd = 330; this.dashT -= dt; for (const e of this.enemies) if (!e.down && Math.hypot(e.x - P.x, e.y - P.y) < 16 && !e.dashed) { e.dashed = true; e.stunT = 1.1; e.hurt(10, P.ang); this.gain(12, 'DASH'); this.time.delayedCall(900, () => { e.dashed = false; }); } }
    if (P.stagger > 0) { P.stagger -= dt; spd *= .55; }
    const tvx = this.hiding ? 0 : c.move.x * spd, tvy = this.hiding ? 0 : c.move.y * spd;
    if (this.dashT > 0) { P.vx = tvx; P.vy = tvy; } else { const k = 1 - Math.exp(-(tvx || tvy ? this.prof.accel : this.prof.accel * 1.5) * dt); P.vx += (tvx - P.vx) * k; P.vy += (tvy - P.vy) * k; }   // acceleration / deceleration (per perspective)
    const sp = Math.hypot(P.vx, P.vy); P.speedNow = sp; const moving = sp > 6;
    if (moving && !this.hiding) { this.world.move(P, P.vx * dt, P.vy * dt, PR); P.walk += sp * dt; this.openDoorsNear(P); this.stepT -= dt; if (this.stepT <= 0 && !P.sneak && sp > 40) { this.stepT = .42; this.noise(P.x, P.y, this.mech.quiet ? 22 : 34, false); } if (op && this.dashT <= 0 && this.enemies.some(e => !e.down && e.state === 'alert')) this.gain(.35, ''); }
    P.recoil = Math.max(0, P.recoil - dt * 3.2); if (P.reloadT > 0) { P.reloadT -= dt; if (P.reloadT <= 0) { P.mag = Math.min(WPN[P.wpn].mag || 0, P.ammo); this.run.magBy[P.wpn] = P.mag; this.snd.play('click', { volume: .5, rate: 1.4 }); this.hud.reloaded(); this.refreshWeapon(); } } if (c.take('rld')) this.startReload();
    P.ang = c.aimAngle; { const ad = isGun(P.wpn) ? 18 : 8, f = c.touch ? .6 : 1, kk = 1 - Math.exp(-5 * rdt); this.kick.x *= Math.exp(-9 * rdt); this.kick.y *= Math.exp(-9 * rdt); this.camOff.x += (Math.cos(P.ang) * ad * f + this.kick.x - this.camOff.x) * kk; this.camOff.y += (Math.sin(P.ang) * ad * f + this.kick.y - this.camOff.y) * kk; this.cameras.main.setFollowOffset(-this.camOff.x, -this.camOff.y); } if (c.take('wpn') && M.persp !== 'aftermath' && this.mech.combat !== 'none') this.cycleWeapon();
    if ((c.take('atk') || c.fire || (WPN[P.wpn].auto && ((!c.touch && this.input.activePointer.isDown) || c.keys.SPACE?.isDown))) && !Dlg.open) this.attack();
    const key = SPR[M.persp], pose = P.atkPose > 0 ? (isGun(P.wpn) ? 'fire' : 'atk') : moving ? ((Math.floor(P.walk / 7) % 2) ? 'w1' : 'w2') : 'idle';
    P.sprite.setPosition(P.x, P.y).setRotation(P.ang).setFrame(`${key}_${WPN[P.wpn].spr}_${pose}`).setAlpha(this.hiding ? .35 : P.hurtT > 0 ? .6 : 1).setScale(P.sneak ? .92 : 1);
    const near = this.nearest(); { const v = this.hiding ? 'LEAVE' : near ? this.actVerb(near) : null, lb = this.hiding ? 'HIDING' : near ? String(near.label || '') : '', key = c.touch ? 'ACT' : 'E'; this.hud.context(v, lb && lb.toUpperCase().startsWith(v) ? '' : lb, key); this.drawHL(near, rdt);
      const gunNow = isGun(P.wpn); c.setHud({ act: v, rld: gunNow && P.reloadT <= 0 && P.mag < WPN[P.wpn].mag && P.ammo > P.mag, wpn: this.run.weapons.length, rlp: P.reloadT > 0 ? 1 - P.reloadT / P.reloadMax : 0 }); if (P.reloadT > 0) this.hud.reloadProgress(1 - P.reloadT / P.reloadMax); } if (c.take('act') && (near || this.hiding)) this.interact(near || { kind: 'obj', o: { run: () => { }, hide: true } });
    for (const it of [...this.items]) if ((it.type === 'ammo' || it.type === 'heal') && Math.hypot(it.px - P.x, it.py - P.y) < 12) this.pickup(it);
    let maxSus = 0; for (const e of this.enemies) { e.update(dt); maxSus = Math.max(maxSus, e.state === 'alert' ? 1 : e.sus); }
    for (const n of this.npcs) this.updateNpc(n, dt);
    if (this.mech.observe) this.drawObserve();
    this.hud.suspicion(maxSus); this.updateBullets(dt); if (this.mech.cones !== false) this.drawCones(); if (this.rain) this.drawRain(dt);
    const tx = P.x / TS, ty = P.y / TS; for (let i = this.zones.length - 1; i >= 0; i--) { const z = this.zones[i], zp = z.at ? this.pos(z.at) : null; const inside = zp ? Math.hypot(zp.x - P.x, zp.y - P.y) < (z.r || 24) : (tx > z.x && tx < z.x + z.w && ty > z.y && ty < z.y + z.h); if (inside && (!z.when || z.when(this))) { if (z.once) { this.run.vars['z_' + z.id] = 1; this.zones.splice(i, 1); } z.run(this); } }
    if (this.alarm) { this.alarmT += dt; this.fx.fillStyle(0xb3282d, .06 + .05 * Math.sin(this.alarmT * 6)).fillRect(this.cameras.main.scrollX, this.cameras.main.scrollY, 480, 270); }
    this.stageDef.tick?.(this, dt); this.drawRings(dt); if (this.darkCtx) this.drawDark();
  }
  drawObserve() {   // Observation: only what is near AND in front of the Recorder glints. Never the whole room.
    const P = this.player, t = this.time.now / 300; for (const o of this.interacts) { if (!o.obs || (o.when && !o.when(this))) continue; const d = Math.hypot(o.x - P.x, o.y - P.y); if (d < 72 && Math.abs(angDiff(Math.atan2(o.y - P.y, o.x - P.x), P.ang)) < 1.3) this.fx.lineStyle(1, 0xffe08a, .75).strokeCircle(o.x, o.y, 5 + Math.sin(t) * 1.5); }
  }
  updateNpc(n, dt) {
    if (n.fleeT > 0) { n.fleeT -= dt; const a = Math.atan2(n.y - this.player.y, n.x - this.player.x); this.world.move(n, Math.cos(a) * 56 * dt, Math.sin(a) * 56 * dt, 5); n.sprite.setRotation(a); } else if (n.wander) { n.ph = (n.ph || Math.random() * 6) + dt * .6; const a = Math.sin(n.ph) * 1.2 + (n.face || 0); this.world.move(n, Math.cos(a) * 8 * dt, Math.sin(a) * 8 * dt, 5); }
    n.sprite.setPosition(n.x, n.y);
  }
  drawCones() {
    const cam = this.cameras.main, g = this.gfx;
    for (const e of this.enemies) {
      if (e.down || e.def.stalker || e.x < cam.scrollX - 200 || e.x > cam.scrollX + 680 || e.y < cam.scrollY - 200 || e.y > cam.scrollY + 470) continue;
      const alert = e.state === 'alert', half = alert ? 1.15 : .6, range = alert ? 190 : 125, N = 14; const col = alert ? 0xff3355 : (e.sus > .3 ? 0xffb43a : 0xfff3a0);
      g.fillStyle(col, alert ? .13 : .09); g.beginPath(); g.moveTo(e.x, e.y);
      for (let i = 0; i <= N; i++) { const a = e.ang - half + (half * 2) * i / N; let l = 0; while (l < range && !this.world.isSolidTile(Math.floor((e.x + Math.cos(a) * l) / TS), Math.floor((e.y + Math.sin(a) * l) / TS))) l += 6; g.lineTo(e.x + Math.cos(a) * l, e.y + Math.sin(a) * l); }
      g.closePath(); g.fillPath();
    }
  }
  drawRings(dt) { for (let i = this.rings.length - 1; i >= 0; i--) { const r = this.rings[i]; r.r += 260 * dt; r.a -= dt * .8; if (r.a <= 0 || r.r > r.max) { this.rings.splice(i, 1); continue; } this.fx.lineStyle(1, 0x37e6ff, r.a).strokeCircle(r.x, r.y, r.r); } }
  drawRain(dt) { const cam = this.cameras.main; this.fx.lineStyle(1, 0x9fd8ff, .22); for (const l of this.rain) { l.y += l.s * dt; l.x -= l.s * .25 * dt; if (l.y > 270) { l.y = -8; l.x = Math.random() * 520; } if (l.x < 0) l.x += 480; this.fx.lineBetween(cam.scrollX + l.x, cam.scrollY + l.y, cam.scrollX + l.x - 2, cam.scrollY + l.y + 6); } }
}
