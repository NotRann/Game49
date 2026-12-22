// Weapon -> model manifest, generated from the game's own database (opx_data.js -> WP). Never edits the database.
// match: "family" = the model has the recognisable layout of this weapon's family (AK, AR-15, ...); it is still a simplified CC0 model, not a scan of the exact variant
//        "type"   = stand-in of the same weapon type, clearly labelled as such in the UI
//        null     = no suitable licensed model: UI shows the fallback panel
import fs from 'node:fs';
const root=new URL('../../',import.meta.url);globalThis.window={};
(0,eval)(fs.readFileSync(new URL('opx_data.js',root),'utf8'));const D=window.OPX_DATA;
const Q=n=>'q-'+n,F=n=>'f-'+n;
const SRC={q:{pack:'50 LowPoly Guns / Ultimate Gun Pack',author:'Quaternius',licence:'CC0 1.0',url:'https://quaternius.com',via:'https://github.com/Touhid-HZ/shooter-asset-library'},
 f:{pack:'CC0 Flat Guns East / West',author:'OpenGameArt contributor (Flat Guns)',licence:'CC0 1.0',url:'https://opengameart.org/content/cc0-flat-guns-west',via:'https://github.com/petroulacl/fps-asset-kit'},
 k:{pack:'Kenney Weapon Pack',author:'Kenney',licence:'CC0 1.0',url:'https://kenney.nl',via:'https://github.com/Touhid-HZ/shooter-asset-library'}};
const FAM=[ // [regex on current name, model]
 [/^AK-47$/,Q('assaultrifle-2')],[/^AK-103$|^AK-74N$|^AK-12K$/,Q('assaultrifle-5')],[/^RPK$/,Q('assaultrifle-2')],[/^AK-105$/,Q('assaultrifle-4')],[/^AKS-74U$/,Q('assaultrifle-4')],
 [/^M4A1 Block III$|^Colt M4A1$/,Q('assaultrifle2-2')],[/^Colt Model 723$|^M13C$/,Q('assaultrifle2-4')],[/^M16A[13]$/,Q('assaultrifle2-1')],[/^SIG MCX \(/,F('Rifle_Assault_West')],
 [/^(IWI )?Galil ACE$/,F('Rifle_Battle_East')],[/^FN SCAR-[LH]$/,F('Rifle_Battle_West')],
 [/^HK UMP/,F('SMG_Full_West')],[/^Ingram MAC-10$/,F('SMG_Compact_West')],[/^IMI Uzi/,F('SMG_Compact_East')],[/^PP-19 Vityaz$/,F('SMG_Full_East')],
 [/^Remington 700$/,Q('sniperrifle-1')],[/^Mauser Kar98k$|^Mosin|^Karabiner 31$/,Q('sniperrifle-6')],[/^Barrett (M82|XM109)$/,F('Sniper_Material_West')],
 [/^Remington 870$/,Q('shotgun-2')],[/^Remington 870 MCS$/,F('Shotgun_Pump_West')],[/^Mossberg 5(00|90)$/,Q('shotgun-1')],[/^Ithaca 37$/,Q('shotgun-3')],[/^Saiga-12$|^Vepr-12$/,F('Shotgun_Auto_East')],[/^Citori 725/,Q('shotgun-sawedoff')],
 [/^Colt M1911A1$/,Q('pistol-2')],[/^Glock/,Q('pistol-4')],[/^Makarov PM/,F('Pistol_Compact_East')],[/^Beretta 93R/,F('Pistol_Full_West')],[/^Python/,Q('revolver-3')],[/^S&W Model 500$/,Q('revolver-2')],
 [/^RPG-7/,'k-rocketlauncher'],[/^(Combat Knife|Knife|FS Fighting Knife)$/,Q('bayonet')],[/^(Gutter Knife|Carbon Edge 1095)$/,Q('bayonet-2')]];
// silhouettes that a stand-in would misrepresent: keep the honest fallback instead
const NONE=/P90|HK G11|Crossbow|TP-82|PPSh|Bizon|FG 42|STG44|DP-12|Striker-12|MORS|XR-3 Ion|TKB-022|OTs-9|OTs-14|LAPA|Škorpion|Marlin|AS Val|TEC-9|Ryden|Kel-Tec P50|SPAS|Vector|MP7/;
const TYPE={'ar/bp':['q-bullpup-1','q-bullpup-3'],'ar/bu':['q-assaultrifle2-1'],'ar/hb':['f-Rifle_Assault_East'],'ar/cb':['f-Rifle_Assault_West','q-assaultrifle2-2'],'ar/cp':['q-assaultrifle2-4'],'ar/hv':['f-Rifle_Battle_East','f-Rifle_Assault_East'],
 'br/se':['f-Rifle_Battle_West'],'smg/hl':[],'smg/hv':['f-SMG_Full_West','q-submachinegun-3'],'smg/mp':['f-SMG_Compact_West'],'smg/n9':['q-submachinegun-5','q-submachinegun-2'],'smg/pd':['q-submachinegun-3'],
 'lmg/bf':[],'lmg/lt':[],'mk/bo':['q-sniperrifle-6'],'mk/se':['f-Sniper_Rifle_West','f-Sniper_Rifle_East'],'mk/tb':['q-assaultrifle2-1'],'sn/am':['f-Sniper_Material_East','f-Sniper_Material_West'],'sn/bo':['q-sniperrifle-3','q-sniperrifle-2','q-sniperrifle-4'],'sn/se':['f-Sniper_Rifle_East'],
 'sg/au':['f-Shotgun_Auto_West'],'sg/db':['q-shotgun-sawedoff'],'sg/pu':['f-Shotgun_Pump_East'],'hg/au':['q-pistol-5'],'hg/mg':['q-revolver-5','q-revolver-1'],'hg/se':['q-pistol-1','f-Pistol_Full_East','q-pistol-6','f-Pistol_Compact_West']};
const have=new Set(fs.readdirSync(new URL('arsenal/models/',root)).map(f=>f.replace('.glb','')));
const cnt={},W=D.WP.map(w=>{const id=w[2]+'|'+w[0],cs=w[2]+'/'+w[3];let model=null,match=null;const f=FAM.find(([r])=>r.test(w[0]));
 if(f){model=f[1];match='family'}else if(!NONE.test(w[0])){const L=TYPE[cs]||[];if(L.length){const i=cnt[cs]=(cnt[cs]||0);cnt[cs]++;model=L[i%L.length];match='type'}}
 if(model&&!have.has(model)){console.error('missing model file',model);process.exitCode=1}
 const real=w[10]&&w[10]!==w[0]?w[0].replace(/ \((MW\w*|BO\w*)\)$/,''):null;
 return{id,name:w[0],real,original:w[10]||w[0],game:D.GAME&&D.GAME[w[1]]||w[1],cls:w[2],sub:w[3],model,match,source:model?model[0]:null,status:model?'available':'missing'}});
const c=k=>W.filter(k).length,sum={weapons:W.length,family:c(w=>w.match==='family'),type:c(w=>w.match==='type'),missing:c(w=>!w.model),models:new Set(W.map(w=>w.model).filter(Boolean)).size};
fs.writeFileSync(new URL('arsenal/manifest.json',root),JSON.stringify({generated:'arsenal/tools/build_manifest.mjs',summary:sum,sources:SRC,weapons:W}).replace(/\{"id"/g,'\n{"id"')+'\n');
const cn=k=>D.CL2[k].n;let md='# Arsenal — weapon-to-model matching\n\nGenerated from `opx_data.js` by `arsenal/tools/build_manifest.mjs`. The database is not modified.\n\n'+`- Weapons: **${sum.weapons}** · family match: **${sum.family}** · same-type stand-in: **${sum.type}** · no model: **${sum.missing}** · distinct GLB files: **${sum.models}**\n- "family" is a simplified low-poly model with that family's layout, not an exact replica. "type" is a labelled stand-in.\n- Real/original names come from the database (it already stores the real name and the original game name). Names the database does not tie to a real firearm are kept as they are; none were invented.\n`;
for(const k of Object.keys(D.CL2)){const L=W.filter(w=>w.cls===k);md+=`\n## ${k} · ${cn(k)} (${L.length})\n\n| Weapon | Original name | Match | Model |\n|---|---|---|---|\n`+L.map(w=>`| ${w.name} | ${w.original} | ${w.match||'**missing**'} | ${w.model||'—'} |`).join('\n')+'\n'}
fs.writeFileSync(new URL('ARSENAL_MODEL_MATCHING.md',root),md);console.log(sum);
