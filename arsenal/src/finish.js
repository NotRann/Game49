/* finish.js — which surface each weapon really has. The builders name parts loosely (blk = dark metal, gun = grey metal, wd = wood …); here the loose name becomes the finish of that particular weapon.
   anodised aluminium (AR pattern, chassis rifles) · baked enamel on stamped steel (Kalashnikov, HK roller guns) · phosphate (US service arms) · blued steel (older and sporting guns) · nitrided steel (modern pistol slides) · stainless steel
   woods: oiled walnut, laminated birch, varnished beech · bakelite and orange polymer of Soviet magazines · glass-filled polymer. Attachments keep their own finish. */
const R = (a) => a.map(([re, m]) => [re, m]);
const TABLE = R([
  /* order matters: the first match decides */
  /* PCM's own */ [/Coupler 12|Sleeper|Tuktuk|Buffalo|Signalman|Stubb|Switchyard/, { blk: 'prk', gun: 'prk', blu: 'enm', wd: 'wdr' }], [/Hornbill|Monsoon|Gecko|Banyan|Mekong|Heron|Kestrel|Sparrow|Twinrail/, { blk: 'nit', gun: 'nit' }], [/Stormcell|Longwave|Ionfall|Lodestone|Sunder|Fathom|Arcspread|Lantern|Tidewall/, { blk: 'nit', gun: 'gym' }], [/Needlework|Whisperline|Mantis|Flock|Swarm/, { blk: 'ano', gun: 'nit' }],
  [/Sang 9mm/, { blk: 'nit', gun: 'prk' }], [/Akita|Riveter|MX Guardian|Origin-12/, { blk: 'enm', gun: 'prk' }],
  [/Uzi|MAC-10|OTs-9|Kiparis|TEC-9|korpion|M3A1|PPSh|RAMA|Arm Pistol|Striga|LAPA|MGV/, { blk: 'enm', gun: 'prk', blu: 'enm' }],
  [/AK-12|AK-15|AK-19|RPK-16|RPK-12|AK-10[345]|Galil|Vityaz|Vepr|Bizon|AS Val|VSS|SVU|OTs-14|AEK|AN-94|KRS|RK-9|Kastov|PU-21|Sokol/, { blk: 'enm', gun: 'prk', wd: 'lam', wdr: 'lam', bak: 'bkl' }],
  [/AK-|AKS|AK_|RPK|Dragunov|PKM|PKP|RPD|SKS|Type 63|Type 73|Type 88|Saiga|QBU|Han 86/, { blk: 'enm', gun: 'prk', blu: 'enm', wd: 'lam', wdr: 'lam', bak: 'bkl' }],
  [/Mosin|Obrez/, { blu: 'ble', gun: 'ble', wd: 'bch' }], [/Kar98|Karabiner|MG 34|MG 42|FG 42|STG/, { blk: 'ble', blu: 'ble', gun: 'prk', wd: 'lmw', bak: 'bkd' }],
  [/M14|M21|M1918|Garand|M79|M60|M231|M16|Model 723|633|C7A2/, { blk: 'ano', gun: 'prk', blu: 'prk', wd: 'wal' }],
  [/MP5|HK91|HK93|G3\b|RAPP|MG80|CETME|UMP|Lachmann|PDC|G11|MP7|Milano/, { blk: 'enm', gun: 'prk', blu: 'enm' }],
  [/M1911|Grizzly|AF2011|SASS|FTAC Siege|GS45/, { blk: 'prk', gun: 'ble', gry: 'prk', brn: 'wal' }],
  [/Glock|P320|P220|Five-seveN|GSh|93R|Makarov|CODA|PM-40|Krait|Velox|Sang|J.ger|Gyrojet/, { blk: 'nit', gun: 'nit' }],
  [/Python|Mateba|1858|Citori|Akita|Marlin|SSG-410|Ironhide|MK2 Carbine|Stevens|DT11|Ithaca|Mossberg 500|Super-Shorty|KS-23|Ruger|Remington|SPAS|VLK|M10|Expedite|Rezi/, { blk: 'enm', blu: 'ble', gun: 'ble', wd: 'wal', wdr: 'wl2', wdk: 'wal' }],
  [/Redhawk|Judge|Model 500|Automag|Deagle|Thunder/, { gun: 'ble', wdk: 'wal', wd: 'wal' }],
  [/WA2000|WA 2000/, { blk: 'ano', gun: 'prk', gry: 'ano', wdr: 'wl2' }],
  [/MG3|BAR|Minimi|M249|MG4|MG5|Negev|Stoner|XM325|APOC|MK\.78|Ameli|KORD|ChainSAW|RAAL|GPMG|Feng|TAQ E|FiNN|Mammoth/, { blk: 'prk', gun: 'prk' }],
  [/.*/, { blk: 'ano', gun: 'prk', blu: 'ble', wd: 'wal', wdr: 'wl2' }]
]);
/* parts made of coloured aluminium, not plastic: receivers and rails of these */
const PAINT = /M110A1|M28 GDMR|M38A7|C25|MCX|SPEAR|Honey|Ballista|MRAD|AX50|CheyTac|ACR|TAQ-|FTAC Recon|Block III|FIVE-0|Mini Fix|SMX-9|MG3 KWS|SA58|Squall|Osprey|716|M200|Mk 20|Frostline|Hawker|Strider|LR 7\.62/, PM = { tan: 'tnm', od: 'odm', gry: 'gym' }, OWN = new Set(['optic', 'muzzle', 'laser', 'underbarrel', 'ammo', 'trg']);
const memo = {};
export function finish(id) {
  if (memo[id]) return memo[id]; const n = String(id || '').split('|')[1] || '', cls = String(id || '').split('|')[0], none = { map: () => null }; if (!n || cls === 'me' || cls === 'ln' && !/M79/.test(n)) return (memo[id] = none);
  const T = TABLE.find((q) => q[0].test(n))[1], P = PAINT.test(n);
  return (memo[id] = { map: (part, m) => (OWN.has(part) ? null : P && PM[m] && (part === 'receiver' || part === 'handguard' || part === 'cover' || part === 'charge') ? PM[m] : T[m] || null) });
}
