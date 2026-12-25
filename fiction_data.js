/* fiction_data.js — FICTIONAL WEAPONS: original designs of PCM for ARENA FPS and the firing range. Loaded after ammo_data.js, before opx.js. REALISM does not load this file and never sees them.
   D.FI[id] = { mk maker, code, fam mil|exp|cyb, sys how it fires, role, d description, bg background, good, bad, cat shown class }
   One row: class|name|sub|damage|rpm|magazine|reach|reload|level|spare|feed|… Damage here is only the input of balance.js, like for every other gun. */
(function(){const D=window.OPX_DATA,AM=window.AMMO;if(!D||!D.WP||!AM||!AM.add||D.FI)return;D.FI={};D.GAME.FIC='PCM ออกแบบเอง (อาวุธสมมติ)';
D.FMK={
 khiri:{n:'Khiri Ordnance',th:'คีรี ออร์ดแนนซ์',d:'ผู้รับเหมาทหาร ปืนกระสุนไร้ปลอกและโครงโมดูลาร์ ขัดเกลาจากสนามจริง'},
 chalawan:{n:'Chalawan Dynamics',th:'ชาละวัน ไดนามิกส์',d:'ห้องทดลองพลังงานและแม่เหล็ก โครงใหญ่ ครีบระบายความร้อนเปิดให้เห็น'},
 krasue:{n:'Krasue Neural Arms',th:'กระสือ นิวรัล อาร์มส์',d:'บริษัทไซเบอร์เนติก ปืนที่มีหัวตรวจจับแยกจากตัวปืนและกระสุนปรับทิศได้'},
 rotfai:{n:'Rot Fai Foundry',th:'โรงหล่อรถไฟ',d:'โรงงานซ่อมรถไฟเก่า เหล็กหนา หมุดย้ำ ราคาถูก ซ่อมเองได้'}};
D.FFAM={mil:'MILITARY FUTURE',exp:'EXPERIMENTAL FUTURE',cyb:'CYBERNETIC FUTURE'};
D.FSYS={case:'กระสุนปลอกโลหะ',cl:'กระสุนไร้ปลอก',cell:'เซลล์พลังงาน',mag:'เร่งด้วยแม่เหล็ก',smart:'กระสุนปรับทิศ',hyb:'ลูกผสมสองระบบ',proj:'หัวกระสุนวิ่งช้า'};
const w=(id,sub,dmg,rpm,mag,rng,rl,lv,am,f)=>{const [c,n]=id.split('|');D.WP.push([n,'FIC',c,sub,dmg,rpm,mag,rng,rl,lv,f.code]);D.FI[id]={cat:c,...f};AM.add(id,{cap:mag,ext:[mag,mag,mag],drum:mag,alt:mag,sm:mag,est:false,feed:'mag',spare:4,hand:false,chamber:1,src:'g',sizes:[0,0,0,0,0,0],...am})};
/* ================= batch 1 ================= */
w('ar|Hornbill KR6','bp',27,780,36,31,2.3,3,{sizes:[45,54,0,0,0,24]},{code:'KHR-KR6',mk:'khiri',fam:'mil',sys:'cl',role:'ไรเฟิลอเนกประสงค์',d:'บูลพัพกระสุนไร้ปลอก แม็กเป็นแท่งนอนอยู่ใต้โหนกด้านบน ไม่มีปลอกดีดออกเลย',bg:'ชุดกระสุนก้อนถูกพัฒนาขึ้นเพื่อให้ทหารภูเขาแบกได้มากขึ้นในน้ำหนักเท่าเดิม โหนกบนคือที่มาของชื่อนกเงือก',good:'แม็กจุมาก ปืนสั้นแต่ลำกล้องยาว',bad:'บรรจุจากด้านบน ช้ากว่าแม็กล่าง'});
w('smg|Stormcell V','pd',19,900,36,14,2.1,6,{chamber:0,spare:3},{code:'CD-05',mk:'chalawan',fam:'exp',sys:'cell',role:'บุกระยะใกล้',d:'ปืนกลมือพลังงาน เซลล์เสียบหน้าไกเหมือนแม็กปืน ครีบบนตัวปืนคายความร้อนหลังยิงรัว',bg:'ใช้หลอดเร่งพลังงานรุ่นเดียวกับเครื่องเชื่อมในอู่ต่อเรือ ลดขนาดจนถือมือเดียวได้',good:'แรงถีบเบามาก ยิงเร็ว',bad:'ร้อนจนต้องหยุดหากกดค้างเกินสองในสามของเซลล์'});
w('mk|Needlework S7','se',47,320,12,48,2.4,9,{sizes:[15,0,0,0,0,0]},{code:'KNA-S7',mk:'krasue',fam:'cyb',sys:'smart',role:'สนับสนุนระยะกลาง',d:'DMR ที่หัวตรวจจับลอยอยู่นอกตัวปืน จับเป้าที่อยู่ในกรอบแล้วกระสุนเบนเข้าหาลำตัวได้เล็กน้อย',bg:'เลนส์สามดวงมองภาพคนละย่าน แล้วเขียนทางบินลงในกระสุนก่อนลั่น',good:'ช่วยเมื่อเล็งพลาดนิดเดียว',bad:'ต้องเล็งค้างให้จับเป้าก่อน เบนเข้าหาลำตัวเท่านั้น ควันและกำบังตัดการจับ'});
w('sn|Longwave X9','se',90,60,5,96,3.2,14,{chamber:0,spare:3},{code:'CD-X9',mk:'chalawan',fam:'exp',sys:'mag',role:'ซุ่มยิงระยะไกล',d:'ไรเฟิลรางแม่เหล็กสองรางเปลือย ต้องกดค้างให้ขดลวดชาร์จก่อนลูกจะออก',bg:'ย่อมาจากรางปล่อยดาวเทียมทดลองที่ไม่เคยผ่านงบ รางคู่จึงยังเปิดให้เห็น',good:'ไม่มีเสียงดินปืน ลูกแรงคงที่ถึงไกล',bad:'ต้องชาร์จก่อนยิง ปล่อยก่อนเต็มคือไม่ยิง'});
w('sg|Coupler 12','pu',140,75,7,12,3.2,4,{feed:'tube',hand:true,spare:28,est:false},{code:'RF-12',mk:'rotfai',fam:'mil',sys:'case',role:'คุมทางเดิน',d:'ลูกซองปั๊มจากเหล็กรางรถไฟ ก้านปั๊มเป็นหูจับแนวตั้งแบบข้อต่อโบกี้',bg:'ช่างโรงซ่อมทำขึ้นใช้เองจากท่อไอน้ำและหมุดตู้สินค้า จนกองกำลังท้องถิ่นขอซื้อ',good:'นัดเดียวหนักมากในระยะประชิด',bad:'หนัก ยกช้า ต้องปั๊มทุกนัด'});
AM.addAct('sg|Coupler 12',{act:'pump',modes:['semi'],barrels:1,ej:false,src:'g'});
})();
