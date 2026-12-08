/* ---------- เกม 49 · ทบทวนความรู้ทางการแพทย์ (v1) ---------- */
(function(){
const LS='mdr1';
const st=(()=>{try{return Object.assign({mcq:{},wrong:[],again:[],cases:{},streak:0,last:''},JSON.parse(localStorage.getItem(LS)||'{}'))}catch(e){return {mcq:{},wrong:[],again:[],cases:{},streak:0,last:''}}})();
const save=()=>{try{localStorage.setItem(LS,JSON.stringify(st))}catch(e){}};
const SUBJ={med:'🫀 Med',sx:'🔪 Sx',peds:'🧸 Peds',ob:'🤰 OB-Gyn',er:'🚑 ER'};

/* ===== guideline + topic cards (own summaries; check the source before clinical use) ===== */
const CARDS=[
{id:'ana',s:'er',t:'Anaphylaxis',src:'World Allergy Organization Anaphylaxis Guidance 2020',b:[
'อาการทั้งระบบเกิดเร็วหลังสัมผัสสิ่งกระตุ้น: ผิวหนัง/เยื่อบุ (ลมพิษ บวม) ร่วมกับทางเดินหายใจ (wheeze, stridor) หรือความดันต่ำ หรืออาการทางเดินอาหารรุนแรง',
'<b>First-line: adrenaline (epinephrine) IM</b> 1 mg/mL ขนาด 0.01 mg/kg สูงสุด 0.5 mg (ผู้ใหญ่) / 0.3 mg (เด็ก) ที่ mid-anterolateral thigh',
'ซ้ำได้ทุก 5–15 นาทีถ้าไม่ดีขึ้น · นอนราบยกขา (หรือท่าที่หายใจสะดวก) · O2 · IV fluid ถ้าความดันต่ำ',
'Antihistamine และ glucocorticoid เป็นยาเสริม ไม่ใช่ยาหลัก และต้องไม่ทำให้ adrenaline ล่าช้า']},
{id:'dengue',s:'peds',t:'Dengue: warning signs',src:'WHO Dengue Guidelines 2009 · CDC Clinical Care of Dengue',b:[
'3 ระยะ: febrile → <b>critical</b> (มักช่วงไข้ลง วันที่ 3–7, มี plasma leakage) → recovery',
'Warning signs: ปวดท้อง/กดเจ็บ · อาเจียนต่อเนื่อง · fluid accumulation · mucosal bleeding · ซึม/กระสับกระส่าย · ตับโต >2 cm · Hct สูงขึ้นพร้อมเกล็ดเลือดลดเร็ว',
'มี warning signs → admit, IV isotonic crystalloid ตามแนวทาง, monitor vital signs / urine output / Hct',
'ไข้ใช้ paracetamol · <b>เลี่ยง NSAIDs และ aspirin</b> · ไม่ให้ prophylactic platelet transfusion ถ้าไม่มีเลือดออกรุนแรง']},
{id:'acls',s:'er',t:'Adult cardiac arrest (ACLS)',src:'AHA Guidelines for CPR and ECC 2020',b:[
'CPR คุณภาพสูง: rate 100–120/min · ลึก 5–6 cm · ปล่อยอกคืนสุด · ลดการหยุดกด · 30:2 ถ้ายังไม่มี advanced airway; มีแล้ว → 1 breath ทุก 6 วินาที',
'<b>Shockable (VF/pVT)</b>: shock → CPR 2 นาที → shock → epinephrine 1 mg IV/IO ทุก 3–5 นาที → shock → amiodarone 300 mg (ครั้งที่ 2: 150 mg) หรือ lidocaine 1–1.5 mg/kg',
'<b>Non-shockable (PEA/asystole)</b>: ให้ epinephrine 1 mg เร็วที่สุด แล้วทุก 3–5 นาที',
'หาสาเหตุ Hs & Ts: hypovolemia, hypoxia, H+ (acidosis), hypo/hyperkalemia, hypothermia · tension pneumothorax, tamponade, toxins, thrombosis (pulmonary/coronary)']},
{id:'tachy',s:'er',t:'Tachycardia with a pulse',src:'AHA Guidelines for CPR and ECC 2020',b:[
'Unstable (hypotension, AMS, shock, ischemic chest pain, acute HF) → synchronized cardioversion',
'Stable narrow regular (SVT): vagal maneuver → <b>adenosine 6 mg rapid IV push</b> + flush, ถ้าไม่ได้ผล 12 mg',
'Stable wide QRS: พิจารณา adenosine ถ้า regular monomorphic; antiarrhythmic เช่น amiodarone 150 mg IV over 10 นาที; ปรึกษาผู้เชี่ยวชาญ']},
{id:'sepsis',s:'med',t:'Sepsis & septic shock',src:'Surviving Sepsis Campaign 2021',b:[
'ไม่แนะนำใช้ qSOFA เป็นเครื่องมือคัดกรองตัวเดียว (เทียบ SIRS, NEWS, MEWS)',
'ส่ง blood culture ก่อนยาปฏิชีวนะ (ถ้าไม่ทำให้ช้า) · วัด lactate',
'Septic shock หรือโอกาส sepsis สูง → <b>ยาปฏิชีวนะภายใน 1 ชั่วโมง</b>',
'Sepsis-induced hypoperfusion → crystalloid อย่างน้อย 30 mL/kg ภายใน 3 ชั่วโมงแรก (ใช้ balanced crystalloid ได้)',
'Vasopressor first-line: <b>norepinephrine</b> · เป้า MAP ≥65 mmHg']},
{id:'dka',s:'med',t:'DKA',src:'ADA/EASD/JBDS/AACE/DTS Consensus on Hyperglycemic Crises 2024',b:[
'วินิจฉัย: glucose ≥200 mg/dL (หรือมีเบาหวานอยู่เดิม) + ketonemia (β-hydroxybutyrate ≥3.0 mmol/L) หรือ ketonuria ≥2+ + pH <7.3 และ/หรือ HCO3 <18 mmol/L',
'สารน้ำ: isotonic crystalloid ก่อนอินซูลิน · ตรวจ K ก่อนเริ่มอินซูลินเสมอ',
'<b>K <3.5 mmol/L → ให้ K ก่อน งดอินซูลินไว้</b> · K ปกติ → เติม K ในสารน้ำเพื่อคงระดับ 4–5',
'Insulin IV infusion 0.1 U/kg/h · glucose <250 mg/dL → เติม dextrose ต่อ insulin จนคีโตนหาย',
'Resolution: pH ≥7.3, HCO3 ≥18 และ β-hydroxybutyrate <0.6 mmol/L · ให้ basal insulin SC ก่อนหยุด infusion']},
{id:'dm',s:'med',t:'Diabetes: diagnosis & first-line',src:'ADA Standards of Care 2025 · แนวทางเวชปฏิบัติโรคเบาหวาน 2566',b:[
'วินิจฉัย: FPG ≥126 mg/dL · 2-h OGTT ≥200 · HbA1c ≥6.5% · random glucose ≥200 ร่วมกับอาการ (3 แบบแรกต้องยืนยันซ้ำถ้าไม่มีอาการชัด)',
'เป้า HbA1c ทั่วไป <7% (ปรับตามผู้ป่วย)',
'ยาเริ่มต้นทั่วไป metformin ร่วมกับปรับพฤติกรรม · มี ASCVD/HF/CKD → พิจารณา SGLT2i หรือ GLP-1 RA ที่มีประโยชน์ต่ออวัยวะนั้น']},
{id:'ckd',s:'med',t:'CKD staging',src:'KDIGO 2024 CKD Guideline',b:[
'CKD = ความผิดปกติของโครงสร้างหรือการทำงานของไต >3 เดือน',
'GFR: G1 ≥90 · G2 60–89 · G3a 45–59 · G3b 30–44 · G4 15–29 · G5 <15',
'Albuminuria (ACR mg/g): A1 <30 · A2 30–300 · A3 >300',
'ACEi/ARB เมื่อมี albuminuria · SGLT2i ใน CKD ที่ eGFR ≥20 ตามข้อบ่งชี้']},
{id:'stemi',s:'med',t:'STEMI: time targets',src:'ACC/AHA STEMI Guidelines',b:[
'12-lead ECG ภายใน 10 นาทีหลังมาถึง',
'Primary PCI: first medical contact-to-device ≤90 นาที (≤120 นาทีถ้าต้องส่งต่อ)',
'ถ้า PCI ไม่ทันเวลา → fibrinolysis ภายใน 30 นาทีหลังมาถึง (door-to-needle) ถ้าไม่มีข้อห้าม',
'Aspirin 162–325 mg เคี้ยว ทันทีถ้าไม่มีข้อห้าม']},
{id:'stroke',s:'med',t:'Acute ischemic stroke',src:'AHA/ASA Acute Ischemic Stroke Guidelines 2019',b:[
'ตรวจ glucose ก่อนให้ thrombolysis · CT/CTA เร็วที่สุด',
'IV alteplase ภายใน 4.5 ชั่วโมงหลังเวลาปกติล่าสุด: 0.9 mg/kg (สูงสุด 90 mg) ให้ 10% bolus ใน 1 นาที ที่เหลือใน 60 นาที',
'BP ต้อง <185/110 ก่อนให้ และ ≤180/105 ใน 24 ชั่วโมงหลังให้',
'Large vessel occlusion → mechanical thrombectomy (ถึง 24 ชั่วโมงในผู้ป่วยที่เข้าเกณฑ์)']},
{id:'asthma',s:'med',t:'Asthma (adults/adolescents)',src:'GINA 2024',b:[
'ไม่แนะนำรักษาด้วย SABA อย่างเดียวโดยไม่มี ICS',
'Track 1 (preferred): ICS-formoterol เป็นทั้งยาบรรเทาและ (ตามขั้น) ยาควบคุม',
'Exacerbation รุนแรง: SABA ซ้ำ, O2 เป้า SpO2 93–95%, systemic corticosteroid, พิจารณา ipratropium และ IV MgSO4']},
{id:'atls',s:'sx',t:'Trauma primary survey',src:'ATLS 10th edition',b:[
'ห้ามเลือดที่ออกรุนแรงจากภายนอกทันที แล้ว ABCDE: Airway + C-spine → Breathing → Circulation + hemorrhage control → Disability (GCS, pupils) → Exposure/environment',
'Hemorrhagic shock class: I <15% · II 15–30% · III 31–40% · IV >40% blood volume loss',
'Unstable + FAST positive ในช่องท้อง → laparotomy · Stable → CT',
'Massive transfusion: ให้ blood products ในสัดส่วนสมดุล หลีกเลี่ยง crystalloid ปริมาณมาก · TXA ภายใน 3 ชั่วโมงหลังบาดเจ็บ']},
{id:'pph',s:'ob',t:'Postpartum hemorrhage',src:'WHO Recommendations on PPH 2012 · WHO TXA 2017',b:[
'PPH: เสียเลือด ≥500 mL ภายใน 24 ชั่วโมงหลังคลอด (severe ≥1000 mL)',
'สาเหตุ 4T: Tone (พบบ่อยสุด) · Trauma · Tissue · Thrombin',
'ป้องกัน: oxytocin 10 IU IM/IV ใน third stage',
'รักษา: uterine massage + uterotonic (oxytocin first) · <b>TXA 1 g IV ภายใน 3 ชั่วโมงหลังคลอด</b> ให้ซ้ำได้ถ้ายังเลือดออกหลัง 30 นาที']},
{id:'pe',s:'ob',t:'Preeclampsia',src:'ACOG Practice Bulletin 222 (2020)',b:[
'BP ≥140/90 หลัง 20 สัปดาห์ ร่วมกับ proteinuria (≥300 mg/24 h หรือ UPCR ≥0.3) หรือ severe features',
'Severe features: BP ≥160/110, plt <100,000, LFT ≥2 เท่า, Cr >1.1 หรือ 2 เท่า, pulmonary edema, อาการทางสมอง/การมองเห็น',
'ป้องกันชัก: <b>MgSO4</b> loading 4–6 g IV แล้ว 1–2 g/h · พิษ MgSO4 (deep tendon reflex หาย, หายใจช้า) → calcium gluconate 1 g IV',
'Severe-range BP ≥15 นาที → ลดความดันด้วย labetalol, hydralazine หรือ nifedipine ชนิดออกฤทธิ์ทันที']},
{id:'appy',s:'sx',t:'Acute appendicitis',src:'Schwartz’s Principles of Surgery 11th ed. (สรุปเอง)',b:[
'อาการคลาสสิก: ปวดรอบสะดือย้ายไป RLQ · anorexia · คลื่นไส้อาเจียน · ไข้ต่ำๆ',
'Alvarado (MANTRELS, 10 คะแนน): Migration 1 · Anorexia 1 · Nausea/vomiting 1 · RLQ Tenderness 2 · Rebound 1 · Elevated temp 1 · Leukocytosis 2 · Shift to left 1',
'Imaging: CT ในผู้ใหญ่ · US ก่อนในเด็กและหญิงตั้งครรภ์',
'รักษามาตรฐาน: appendectomy + ยาปฏิชีวนะ · uncomplicated บางรายรักษาด้วยยาปฏิชีวนะได้ (โอกาสกลับเป็นซ้ำ)']},
{id:'gb',s:'sx',t:'Cholecystitis & cholangitis',src:'Tokyo Guidelines 2018',b:[
'Acute cholecystitis: A local (Murphy sign, RUQ pain/mass/tenderness) + B systemic (ไข้, CRP/WBC สูง) + C imaging → definite',
'Lap cholecystectomy เร็ว (early) ในผู้ป่วยที่เหมาะสม',
'Acute cholangitis: Charcot triad = ไข้ + jaundice + RUQ pain · Reynolds pentad = + hypotension + altered mental status',
'Cholangitis: ยาปฏิชีวนะ + <b>biliary drainage</b> (ERCP) ตามความรุนแรง']},
{id:'hernia',s:'sx',t:'Groin hernia',src:'Schwartz 11th ed. · HerniaSurge International Guidelines 2018',b:[
'Indirect inguinal: ออกทาง deep ring อยู่ <b>lateral</b> ต่อ inferior epigastric vessels (พบบ่อยสุดทั้งชายหญิง)',
'Direct inguinal: ผ่าน Hesselbach triangle อยู่ <b>medial</b> ต่อ inferior epigastric vessels',
'Femoral: ใต้ inguinal ligament พบในหญิงมากกว่า เสี่ยง strangulation สูง → ควรผ่าตัด',
'Incarcerated + อาการ strangulation (ปวดมาก แดง ไข้ ลำไส้อุดตัน) → ผ่าตัดฉุกเฉิน']},
{id:'obst',s:'sx',t:'Bowel obstruction',src:'Schwartz 11th ed. (สรุปเอง)',b:[
'SBO สาเหตุบ่อยสุด: adhesion → hernia · LBO สาเหตุบ่อยสุด: colorectal cancer → volvulus',
'อาการ: ปวดบีบ อาเจียน ท้องอืด ไม่ผายลม/ไม่ถ่าย',
'สัญญาณ strangulation/closed loop: ปวดต่อเนื่อง ไข้ tachycardia peritonitis lactate สูง → ผ่าตัด',
'Uncomplicated adhesive SBO: NPO, NG decompression, IV fluid, แก้เกลือแร่ · water-soluble contrast ช่วยทำนาย/รักษา']},
{id:'aaa',s:'sx',t:'Abdominal aortic aneurysm',src:'SVS Practice Guidelines 2018 · USPSTF 2019',b:[
'คัดกรอง US 1 ครั้ง: ชาย 65–75 ปีที่เคยสูบบุหรี่',
'ผ่าตัด/EVAR เลือกทำเมื่อ ≥5.5 cm (ชาย), ≥5.0 cm (หญิง), โตเร็ว หรือมีอาการ',
'Rupture: ปวดท้อง/หลัง + ก้อนเต้นตามชีพจร + hypotension → ส่งผ่าตัดทันที ใช้ permissive hypotension']},
{id:'ali',s:'sx',t:'Acute limb ischemia',src:'ESVS 2020 · SVS reporting standards (Rutherford)',b:[
'6 Ps: pain, pallor, pulselessness, poikilothermia, paresthesia, paralysis',
'Rutherford: I viable · IIa marginally threatened · IIb immediately threatened (มี motor/sensory loss บางส่วน) · III irreversible',
'ให้ heparin IV ทันทีถ้าไม่มีข้อห้าม · IIb → revascularization ด่วน · III → amputation',
'สาเหตุ: embolism (AF) vs thrombosis บน atherosclerosis เดิม']},
{id:'nf',s:'sx',t:'Necrotizing fasciitis',src:'IDSA Skin and Soft Tissue Infection Guideline 2014',b:[
'Clue: ปวดมากเกินกว่าที่เห็น, บวมแข็งเกินขอบแดง, bullae, crepitus, ผิวหนังชา, sepsis',
'LRINEC ช่วยประเมิน แต่ค่าต่ำไม่ตัดโรค',
'<b>Surgical debridement เร่งด่วน</b> คือหัวใจของการรักษา + broad-spectrum antibiotics (เช่น vancomycin + piperacillin-tazobactam) + clindamycin ยับยั้ง toxin',
'Cellulitis ไม่มีหนอง → ยาครอบ strep · Abscess → incision and drainage']},
{id:'bite',s:'er',t:'Dog/cat bite & rabies PEP',src:'WHO Rabies Position Paper 2018',b:[
'ล้างแผลด้วยน้ำสบู่ทันทีอย่างน้อย 15 นาที · ประเมิน tetanus',
'Category I: สัมผัส/เลีย ผิวหนังปกติ → ไม่ต้องให้ PEP',
'Category II: งับเบาๆ หรือข่วนถลอกไม่มีเลือดออก → vaccine',
'Category III: กัด/ข่วนทะลุผิวหนัง, เลียแผลหรือเยื่อบุ, สัมผัสค้างคาว → vaccine + rabies immunoglobulin',
'ยาปฏิชีวนะ prophylaxis ในแผลเสี่ยง (เช่น cat bite, มือ): amoxicillin-clavulanate']},
{id:'anal',s:'sx',t:'Anal fissure & perianal abscess',src:'ASCRS Clinical Practice Guidelines',b:[
'Fissure ส่วนใหญ่อยู่ posterior midline · อยู่นอกแนวกลาง → นึกถึง Crohn, TB, HIV, STI, มะเร็ง',
'Acute fissure: fiber, sitz bath, topical nitrate หรือ calcium channel blocker',
'Chronic fissure ไม่หายกับยา → lateral internal sphincterotomy',
'Perianal abscess: <b>incision and drainage</b> · ยาปฏิชีวนะเฉพาะบางกรณี (cellulitis, immunocompromised, sepsis)']},
{id:'liver',s:'sx',t:'Liver abscess',src:'Schwartz 11th ed. (สรุปเอง)',b:[
'Pyogenic: มักมาจาก biliary source · รักษา antibiotics + percutaneous drainage เมื่อก้อนใหญ่หรือไม่ตอบสนอง',
'Amoebic: ไข้ ปวด RUQ ประวัติท้องเสีย/อยู่พื้นที่ระบาด · serology · <b>metronidazole</b> แล้วตามด้วย luminal agent',
'ไม่ค่อยต้อง drain amoebic abscess ยกเว้นเสี่ยงแตกหรือไม่ตอบสนอง']},
{id:'thyroid',s:'sx',t:'Thyroid nodule',src:'ATA Guidelines 2015 · Bethesda System 2023',b:[
'เริ่มด้วย TSH + US คอ · TSH ต่ำ → thyroid scan หา hot nodule (ส่วนใหญ่ไม่ใช่มะเร็ง)',
'FNA ตามขนาดและลักษณะ US ที่น่าสงสัย (hypoechoic, microcalcification, irregular margin, taller-than-wide)',
'Bethesda I nondiagnostic · II benign · III AUS · IV follicular neoplasm · V suspicious · VI malignant']},
{id:'divert',s:'sx',t:'Diverticulitis',src:'ASCRS 2020 · AGA 2021',b:[
'CT ยืนยันการวินิจฉัยและภาวะแทรกซ้อน',
'Hinchey I pericolic abscess · II pelvic/distant abscess · III purulent peritonitis · IV feculent peritonitis',
'Uncomplicated ในผู้ป่วยที่ไม่ภูมิคุ้มกันต่ำ: ยาปฏิชีวนะใช้แบบเลือกราย · abscess ใหญ่ → percutaneous drainage · III–IV → ผ่าตัด']}];

/* ===== MCQ (own questions) ===== */
const Q=[
['er','หญิง 25 ปี กินกุ้งแล้ว 10 นาทีมีลมพิษทั้งตัว หายใจมีเสียงวี้ด BP 80/50 ยาตัวแรกที่ควรให้คือ?',['Chlorpheniramine IV','Adrenaline 0.5 mg IM ที่ต้นขา','Hydrocortisone IV','Adrenaline 1 mg IV push'],1,'Anaphylaxis: first-line คือ adrenaline 1 mg/mL 0.01 mg/kg สูงสุด 0.5 mg IM ที่ mid-anterolateral thigh (WAO 2020) · IV bolus 1 mg ใช้ในภาวะหัวใจหยุดเต้น ไม่ใช่ที่นี่'],
['er','ผู้ป่วย VF หลัง shock ครั้งที่ 3 ยัง VF อยู่ ยา antiarrhythmic ที่เหมาะคือ?',['Amiodarone 300 mg IV','Adenosine 6 mg','Atropine 1 mg','Amiodarone 150 mg IV'],0,'AHA 2020: VF/pVT ที่ไม่ตอบสนองต่อ shock → amiodarone 300 mg ครั้งแรก, 150 mg ครั้งที่สอง (หรือ lidocaine)'],
['er','อัตราการกดหน้าอกที่ถูกต้องใน adult CPR คือ?',['80–100/min','100–120/min','120–140/min','ไม่เกิน 100/min'],1,'AHA 2020: 100–120 ครั้ง/นาที ลึก 5–6 cm'],
['er','SVT, BP ปกติ ทำ vagal maneuver แล้วไม่หาย ขั้นต่อไปคือ?',['Synchronized cardioversion','Adenosine 6 mg rapid IV push','Amiodarone 300 mg','Digoxin'],1,'Stable narrow regular tachycardia → adenosine 6 mg rapid push + flush, ไม่ได้ผลให้ 12 mg'],
['peds','เด็กไข้เดงกีวันที่ 4 ไข้ลง แต่ปวดท้อง อาเจียน ตับโต Hct สูงขึ้น ระยะของโรคคือ?',['Febrile phase','Critical phase','Recovery phase','Convalescent phase'],1,'Critical phase มักเกิดช่วงไข้ลง วันที่ 3–7 มี plasma leakage · มี warning signs → admit'],
['peds','ยาลดไข้ที่ควรเลี่ยงในผู้ป่วยสงสัยไข้เลือดออก?',['Paracetamol','Ibuprofen','Tepid sponge','ไม่มีข้อห้าม'],1,'เลี่ยง NSAIDs และ aspirin เพราะเพิ่มความเสี่ยงเลือดออก ใช้ paracetamol'],
['med','ผู้ป่วยสงสัย septic shock ควรเริ่มยาปฏิชีวนะภายในเวลาเท่าไร?',['1 ชั่วโมง','3 ชั่วโมง','6 ชั่วโมง','หลังได้ผล culture'],0,'Surviving Sepsis Campaign 2021: septic shock หรือโอกาส sepsis สูง → ภายใน 1 ชั่วโมง'],
['med','Vasopressor ตัวแรกใน septic shock คือ?',['Dopamine','Epinephrine','Norepinephrine','Vasopressin'],2,'SSC 2021 แนะนำ norepinephrine เป็น first-line เป้า MAP ≥65 mmHg'],
['med','DKA ผล K 3.1 mmol/L ขั้นตอนที่ถูกคือ?',['เริ่ม insulin infusion ทันที','ให้ K ก่อนและงด insulin จน K ≥3.5','ให้ NaHCO3','ให้ insulin bolus แล้วค่อยให้ K'],1,'Insulin ดัน K เข้าเซลล์ ถ้า K <3.5 ต้องแก้ K ก่อน (Consensus 2024)'],
['med','เกณฑ์ resolution ของ DKA ข้อใดถูก?',['Glucose <200 mg/dL','pH ≥7.3, HCO3 ≥18, β-OHB <0.6 mmol/L','Urine ketone ลบ','Anion gap = 20'],1,'Consensus 2024 ใช้ pH ≥7.3, HCO3 ≥18 และ β-hydroxybutyrate <0.6 mmol/L'],
['med','HbA1c ที่ใช้วินิจฉัยเบาหวานคือ?',['≥5.7%','≥6.0%','≥6.5%','≥7.0%'],2,'ADA 2025: HbA1c ≥6.5% (5.7–6.4% = prediabetes)'],
['med','eGFR 38 mL/min/1.73m² จัดเป็น CKD stage ใด?',['G3a','G3b','G4','G2'],1,'KDIGO: G3a 45–59, G3b 30–44'],
['med','STEMI ที่มี PCI ในโรงพยาบาล เป้าหมายเวลา first medical contact-to-device คือ?',['≤30 นาที','≤60 นาที','≤90 นาที','≤180 นาที'],2,'ACC/AHA: ≤90 นาที (≤120 นาทีถ้าต้องส่งต่อ) · fibrinolysis door-to-needle ≤30 นาที'],
['med','ขนาด alteplase ใน acute ischemic stroke คือ?',['0.6 mg/kg max 60 mg','0.9 mg/kg max 90 mg','1 mg/kg max 100 mg','0.25 mg/kg bolus'],1,'0.9 mg/kg (สูงสุด 90 mg) 10% bolus ใน 1 นาที ที่เหลือใน 60 นาที'],
['med','ก่อนให้ IV thrombolysis ใน stroke BP ต้องต่ำกว่า?',['220/120','185/110','160/100','140/90'],1,'AHA/ASA 2019: <185/110 ก่อนให้ และ ≤180/105 หลังให้ 24 ชั่วโมง'],
['med','ตาม GINA 2024 ผู้ใหญ่โรคหืดไม่ควรได้รับการรักษาแบบใด?',['ICS-formoterol as needed','SABA อย่างเดียวโดยไม่มี ICS','ICS-LABA maintenance','LAMA add-on'],1,'GINA ไม่แนะนำ SABA-only เพราะเพิ่มความเสี่ยง exacerbation รุนแรง'],
['sx','Hernia ที่อยู่ lateral ต่อ inferior epigastric vessels คือ?',['Direct inguinal','Indirect inguinal','Femoral','Umbilical'],1,'Indirect ออกทาง deep ring ซึ่งอยู่ lateral ต่อ inferior epigastric vessels'],
['sx','Hernia ชนิดใดเสี่ยง strangulation สูงสุด?',['Direct inguinal','Indirect inguinal','Femoral','Epigastric'],2,'Femoral hernia คอแคบ เสี่ยง strangulation สูง ควรผ่าตัด'],
['sx','Charcot triad ประกอบด้วย?',['ไข้ jaundice ปวด RUQ','ไข้ jaundice ความดันต่ำ','ปวด RUQ Murphy sign ไข้','Jaundice คัน ปัสสาวะเข้ม'],0,'Reynolds pentad = Charcot triad + hypotension + altered mental status'],
['sx','การรักษาหลักของ acute cholangitis ที่ไม่ตอบสนองต่อยาคือ?',['Cholecystectomy ทันที','Biliary drainage เช่น ERCP','ยาปฏิชีวนะต่อ 2 สัปดาห์','Ursodeoxycholic acid'],1,'Tokyo Guidelines 2018: antibiotics + biliary drainage ตามความรุนแรง'],
['sx','สาเหตุที่พบบ่อยสุดของ small bowel obstruction ในผู้ใหญ่ที่เคยผ่าตัดช่องท้อง?',['Hernia','Adhesion','Tumor','Gallstone ileus'],1,'Adhesion เป็นสาเหตุอันดับหนึ่งของ SBO'],
['sx','สาเหตุที่พบบ่อยสุดของ large bowel obstruction ในผู้ใหญ่?',['Volvulus','Colorectal cancer','Diverticulitis','Fecal impaction'],1,'LBO ส่วนใหญ่เกิดจาก colorectal cancer'],
['sx','ชาย AAA ขนาดเท่าใดจึงแนะนำ elective repair?',['≥4.0 cm','≥4.5 cm','≥5.5 cm','≥7.0 cm'],2,'SVS 2018: ≥5.5 cm ในชาย (≥5.0 cm ในหญิง) หรือโตเร็ว/มีอาการ'],
['sx','Acute limb ischemia มี sensory loss เล็กน้อยที่นิ้วเท้า ไม่มี motor loss จัดเป็น Rutherford?',['I','IIa','IIb','III'],1,'IIa marginally threatened: sensory loss น้อยหรือไม่มี ไม่มี motor loss · IIb มี motor deficit บางส่วน'],
['sx','การรักษาที่สำคัญที่สุดของ necrotizing fasciitis คือ?',['ยาปฏิชีวนะ IV อย่างเดียว','Hyperbaric oxygen','Surgical debridement เร่งด่วน','IVIG'],2,'Debridement ด่วนคือหัวใจ ร่วมกับ broad-spectrum antibiotics + clindamycin'],
['sx','แผล anal fissure ที่พบบ่อยที่สุดอยู่ตำแหน่ง?',['Anterior midline','Posterior midline','Lateral','Circumferential'],1,'ส่วนใหญ่ posterior midline · นอกแนวกลางให้นึกถึงโรคอื่น'],
['sx','Alvarado score เต็มกี่คะแนน และข้อใดได้ 2 คะแนน?',['8; ไข้','10; RLQ tenderness และ leukocytosis','10; migration of pain','12; rebound'],1,'MANTRELS เต็ม 10: RLQ tenderness 2, Leukocytosis 2 นอกนั้นข้อละ 1'],
['sx','Trauma ผู้ป่วย unstable FAST พบ free fluid ในช่องท้อง ควรทำอะไรต่อ?',['CT abdomen','Laparotomy','DPL','Observe'],1,'ATLS: unstable + positive FAST → laparotomy · stable → CT'],
['sx','เสียเลือด 35% ของ blood volume จัดเป็น hemorrhage class ใด?',['I','II','III','IV'],2,'ATLS: I <15%, II 15–30%, III 31–40%, IV >40%'],
['er','หมากัดน่องเป็นแผลทะลุผิวหนังมีเลือดออก WHO category และ PEP คือ?',['II; vaccine','III; vaccine + RIG','I; ไม่ต้องให้','III; RIG อย่างเดียว'],1,'Category III: transdermal bite → vaccine + rabies immunoglobulin'],
['ob','นิยาม PPH หลังคลอดทางช่องคลอดตาม WHO?',['≥300 mL ใน 24 ชม.','≥500 mL ใน 24 ชม.','≥1000 mL ใน 6 ชม.','Hct ลด 5%'],1,'≥500 mL ใน 24 ชั่วโมง; severe ≥1000 mL'],
['ob','สาเหตุที่พบบ่อยที่สุดของ PPH?',['Trauma','Tissue','Uterine atony','Coagulopathy'],2,'Tone (uterine atony) พบบ่อยที่สุดใน 4T'],
['ob','TXA ใน PPH ควรให้ภายในเวลาใด?',['1 ชั่วโมง','3 ชั่วโมงหลังคลอด','6 ชั่วโมง','24 ชั่วโมง'],1,'WHO 2017: TXA 1 g IV ภายใน 3 ชั่วโมงหลังคลอด'],
['ob','ยาที่ใช้ป้องกันชักใน severe preeclampsia?',['Diazepam','Phenytoin','MgSO4','Levetiracetam'],2,'MgSO4 loading 4–6 g IV แล้ว 1–2 g/h'],
['ob','สตรีตั้งครรภ์ได้ MgSO4 แล้ว reflex หาย หายใจ 8/min ยาแก้คือ?',['Naloxone','Calcium gluconate 1 g IV','Furosemide','Sodium bicarbonate'],1,'Magnesium toxicity → calcium gluconate'],
['ob','BP ระดับใดถือเป็น severe range ใน preeclampsia?',['≥140/90','≥150/100','≥160/110','≥180/120'],2,'ACOG: ≥160 systolic หรือ ≥110 diastolic']];

/* ===== flashcards ===== */
const FC=[
['ยา','Anaphylaxis: adrenaline','1 mg/mL 0.01 mg/kg IM, max 0.5 mg ผู้ใหญ่ / 0.3 mg เด็ก · ซ้ำทุก 5–15 นาที'],
['ยา','Cardiac arrest: epinephrine','1 mg IV/IO ทุก 3–5 นาที'],
['ยา','VF/pVT: amiodarone','300 mg IV/IO → 150 mg'],
['ยา','SVT: adenosine','6 mg rapid IV push → 12 mg'],
['ยา','Symptomatic bradycardia: atropine','1 mg IV ทุก 3–5 นาที (max 3 mg) — AHA 2020'],
['ยา','Stroke: alteplase','0.9 mg/kg (max 90 mg), 10% bolus แล้ว 90% ใน 60 นาที'],
['ยา','PPH: oxytocin','10 IU IM/IV (prevention)'],
['ยา','PPH: tranexamic acid','1 g IV ใน 10 นาที ภายใน 3 ชม. หลังคลอด · ซ้ำได้ 1 ครั้ง'],
['ยา','Preeclampsia: MgSO4','4–6 g IV loading → 1–2 g/h'],
['ยา','DKA: regular insulin infusion','0.1 U/kg/h IV'],
['ยา','Opioid overdose: naloxone','0.4–2 mg IV/IM/IN, ซ้ำได้'],
['ยา','Paracetamol overdose: NAC (21-h IV, ระบบ 3 ถุงดั้งเดิม)','150 mg/kg ใน 1 ชม. → 50 mg/kg ใน 4 ชม. → 100 mg/kg ใน 16 ชม.'],
['Antidote','Benzodiazepine','Flumazenil (ระวังชักในผู้ใช้ยาประจำ)'],
['Antidote','Organophosphate','Atropine + pralidoxime'],
['Antidote','Warfarin (bleeding)','Vitamin K IV + 4-factor PCC'],
['Antidote','Heparin','Protamine sulfate'],
['Antidote','Methanol/ethylene glycol','Fomepizole (หรือ ethanol) ± hemodialysis'],
['Antidote','Digoxin','Digoxin-specific Fab'],
['Antidote','Cyanide','Hydroxocobalamin'],
['Antidote','Methemoglobinemia','Methylene blue'],
['Antidote','TCA (wide QRS)','Sodium bicarbonate'],
['Antidote','Iron','Deferoxamine'],
['Antidote','Hypermagnesemia','Calcium gluconate'],
['Lab','Na⁺','135–145 mmol/L'],
['Lab','K⁺','3.5–5.0 mmol/L'],
['Lab','HCO₃⁻','22–28 mmol/L'],
['Lab','Arterial pH / PaCO₂','7.35–7.45 / 35–45 mmHg'],
['Lab','Anion gap','Na⁺ − (Cl⁻ + HCO₃⁻) ≈ 8–12 (ขึ้นกับห้องแล็บ)'],
['Lab','Winter formula','Expected PaCO₂ = 1.5 × HCO₃⁻ + 8 (± 2)'],
['Lab','Corrected Ca','Ca + 0.8 × (4 − albumin g/dL)'],
['Lab','Platelet','150,000–450,000 /µL'],
['สูตร','Maintenance fluid (Holliday-Segar)','4-2-1: 4 mL/kg/h สำหรับ 10 kg แรก, 2 สำหรับ 10 kg ถัดไป, 1 สำหรับที่เหลือ'],
['สูตร','Burn fluid (Parkland)','4 mL × kg × %TBSA ใน 24 ชม. ครึ่งแรกใน 8 ชม. (ATLS 10 ผู้ใหญ่เริ่มที่ 2 mL × kg × %TBSA แล้วปรับตาม urine output)'],
['สูตร','GCS','E4 V5 M6 · รวม 3–15 · ≤8 พิจารณาใส่ท่อช่วยหายใจ'],
['สูตร','Urine output target (ผู้ใหญ่)','≥0.5 mL/kg/h']];

/* ===== cases ===== */
const CASES=[
{id:'c_dengue',s:'peds',t:'เด็กไข้ 4 วัน',cc:'หญิง 8 ปี ไข้ 4 วัน วันนี้ไข้ลดแต่ซึมลง',H:[['ไข้มากี่วัน ลักษณะไข้?','ไข้สูงลอย 3 วัน วันนี้ไข้ลด แต่ซึมลง',1],['อาเจียนไหม?','อาเจียน 4 ครั้งตั้งแต่เช้า',1],['เลือดออกที่ไหนไหม?','เลือดกำเดาไหลเมื่อคืน เหงือกซึม',1],['ปวดท้องไหม?','ปวดใต้ชายโครงขวา',1],['กินยาอะไรมา?','ibuprofen',1],['เดินทางไปต่างประเทศไหม?','ไม่ได้ไป',0]],
 pe:'T 37.2 °C · PR 118 · BP 100/84 (pulse pressure แคบ 16 mmHg) · CRT 2 วินาที · ซึม · ตับโต 2 cm กดเจ็บ · tourniquet test positive',
 T:[['CBC','Hct 46% (baseline 38%) · WBC 3,200 · Plt 45,000',1],['Dengue NS1 Ag','Negative · หลังวันที่ 4–5 มักลบ ไม่ตัดโรค',0],['Hemoculture','รอ 2–3 วัน',0],['CXR','Right pleural effusion เล็กน้อย',0]],
 D:[['Dengue with warning signs (critical phase)',1],['Dengue without warning signs',0],['Acute gastroenteritis',0],['Bacterial sepsis',0]],
 M:[['Admit · IV isotonic crystalloid · monitor V/S, urine output, Hct · หยุด ibuprofen · paracetamol',1],['กลับบ้าน ORS ibuprofen ต่อ',0],['Platelet transfusion ทันที',0],['Ceftriaxone แล้วกลับบ้าน',0]],
 k:'Critical phase ช่วงไข้ลง · warning signs ครบหลายข้อ · เลี่ยง NSAIDs · ไม่ให้ prophylactic platelet',src:'WHO 2009 · CDC'},
{id:'c_appy',s:'sx',t:'ปวดท้องขวาล่าง',cc:'ชาย 22 ปี ปวดท้อง 18 ชั่วโมง',H:[['ปวดเริ่มที่ไหน?','รอบสะดือ แล้วย้ายมาท้องขวาล่าง',1],['เบื่ออาหารไหม?','ไม่อยากกินอะไรเลย',1],['คลื่นไส้อาเจียน?','อาเจียน 2 ครั้ง',1],['ถ่ายเหลวไหม?','ไม่มี',0],['ปัสสาวะแสบขัด?','ไม่มี',0],['เคยผ่าตัดช่องท้อง?','ไม่เคย',0]],
 pe:'T 37.9 °C · PR 96 · BP 124/78 · กดเจ็บ RLQ (McBurney point) + rebound tenderness · Rovsing sign positive',
 T:[['CBC','WBC 14,800 · neutrophil 86%',1],['UA','ปกติ',0],['CT abdomen with contrast','Appendix 11 mm, periappendiceal fat stranding, ไม่มี abscess',1],['Serum lipase','ปกติ',0]],
 D:[['Acute appendicitis (uncomplicated)',1],['Mesenteric adenitis',0],['Right ureteric stone',0],['Gastroenteritis',0]],
 M:[['NPO · IV fluid · IV antibiotics · appendectomy',1],['Analgesic แล้วกลับบ้าน',0],['Colonoscopy',0],['Observe 48 ชม. โดยไม่ให้ยา',0]],
 k:'Alvarado สูง (migration, anorexia, N/V, RLQ tenderness, rebound, ไข้, leukocytosis, shift) · CT ยืนยันในผู้ใหญ่',src:'Schwartz 11th ed. (สรุปเอง)'},
{id:'c_dka',s:'med',t:'หายใจหอบ ซึม',cc:'หญิง 19 ปี T1DM หายใจหอบ ปวดท้อง 1 วัน',H:[['ขาดยาอินซูลินไหม?','ลืมฉีดมา 2 วัน',1],['มีไข้/ติดเชื้อ?','ไอ เจ็บคอ 3 วัน',1],['ปัสสาวะบ่อย กระหายน้ำ?','ใช่ ทั้งสองอย่าง',1],['อาเจียน?','อาเจียน 3 ครั้ง',1],['ใช้ยา SGLT2i?','ไม่ได้ใช้',0],['ประจำเดือนขาด?','ไม่ขาด',0]],
 pe:'T 37.8 °C · PR 120 · BP 98/60 · RR 30 Kussmaul breathing · ปากแห้ง · ลมหายใจกลิ่นผลไม้',
 T:[['Electrolytes + VBG + ketone','Glucose 480 mg/dL · pH 7.12 · HCO3 9 · Na 132 · K 3.1 · Cl 98 · β-OHB 5.8 mmol/L · AG 25',1],['HbA1c','9.8%',0],['Lipase','ปกติ',0],['CXR','ปกติ',0]],
 D:[['Severe DKA',1],['HHS',0],['Lactic acidosis',0],['Starvation ketosis',0]],
 M:[['IV isotonic fluid · ให้ K ก่อน (K 3.1) แล้วค่อยเริ่ม insulin 0.1 U/kg/h · ตาม electrolytes',1],['Insulin bolus ทันทีก่อนดู K',0],['NaHCO3 ทันที',0],['Insulin SC แล้วกลับบ้าน',0]],
 k:'K <3.5 → แก้ K ก่อนอินซูลิน · เติม dextrose เมื่อ glucose <250 · resolution pH ≥7.3, HCO3 ≥18, β-OHB <0.6',src:'Hyperglycemic Crises Consensus 2024'},
{id:'c_pph',s:'ob',t:'เลือดออกหลังคลอด',cc:'G2P2 คลอดปกติ 30 นาที เลือดออกมาก',H:[['คลอดนานไหม?','ระยะที่ 1 ยาวนาน 20 ชม. ใช้ oxytocin augment',1],['ทารกตัวใหญ่ไหม?','4,100 g',1],['รกคลอดครบไหม?','รกครบ',1],['มีประวัติเลือดออกง่าย?','ไม่มี',0],['ความดันสูงตอนตั้งครรภ์?','ไม่มี',0],['ฝากครรภ์ครบ?','ครบ',0]],
 pe:'PR 118 · BP 92/58 · มดลูกนุ่ม คลำยอดมดลูกเหนือสะดือ · ไม่พบแผลฉีกขาดที่ช่องคลอด · เลือดออกรวม ~900 mL',
 T:[['CBC + G/M','Hb 8.9 · Plt 210,000 · จองเลือด 2 units',1],['Coagulation','ปกติ',0],['US ในมดลูก','ไม่มี retained tissue',0],['UA','ปกติ',0]],
 D:[['PPH from uterine atony',1],['Retained placenta',0],['Uterine rupture',0],['DIC',0]],
 M:[['เรียกทีม · uterine massage · oxytocin · TXA 1 g IV · IV fluid/เลือด · bimanual compression ถ้ายังออก',1],['รอดูอาการ 1 ชั่วโมง',0],['Hysterectomy ทันที',0],['ให้ vitamin K',0]],
 k:'Tone เป็นสาเหตุอันดับ 1 · risk: prolonged labor, oxytocin augment, macrosomia · TXA ภายใน 3 ชั่วโมง',src:'WHO PPH 2012 · WHO TXA 2017'}];

/* ===== UI ===== */
const CSS=`#mdr{position:fixed;inset:0;z-index:100007;background:#fbf6f6;color:#2a1d20;overflow:auto;font-family:inherit;-webkit-overflow-scrolling:touch}
#mdr .mw{max-width:560px;margin:0 auto;padding:calc(env(safe-area-inset-top,0px) + 10px) 14px calc(env(safe-area-inset-bottom,0px) + 30px)}
#mdr .mh{display:flex;align-items:center;gap:8px;position:sticky;top:0;background:#fbf6f6;padding:6px 0 8px;z-index:2}
#mdr .mh h2{flex:1;margin:0;font-size:19px;color:#8a1f37}
#mdr .mdx{border:0;background:#efe3e5;color:#2a1d20;border-radius:999px;width:36px;height:36px;font-size:16px;cursor:pointer}
#mdr .mt{display:flex;gap:6px;overflow-x:auto;padding-bottom:6px;margin-bottom:6px}
#mdr .mt button{flex:none;border:1px solid #e3cfd3;background:#fff;color:#2a1d20;border-radius:999px;padding:7px 12px;font:inherit;font-size:13.5px;cursor:pointer}
#mdr .mt button[aria-pressed=true]{background:#8a1f37;color:#fff;border-color:#8a1f37}
#mdr .mc{background:#fff;border:1px solid #ecdde0;border-radius:14px;padding:12px 14px;margin:8px 0}
#mdr .mc h3{margin:0 0 4px;font-size:16px}
#mdr .ms{font-size:11.5px;color:#7d6a6e}
#mdr ul{margin:6px 0 0;padding-left:18px;font-size:14px;line-height:1.6}
#mdr .mb{display:block;width:100%;text-align:left;border:1px solid #e3cfd3;background:#fff;color:#2a1d20;border-radius:12px;padding:11px 12px;margin:6px 0;font:inherit;font-size:14.5px;cursor:pointer}
#mdr .mb.ok{background:#eaf3de;border-color:#97C459}#mdr .mb.no{background:#fcebeb;border-color:#F09595}
#mdr .mb.pri{background:#8a1f37;color:#fff;border-color:#8a1f37;text-align:center;font-weight:600}
#mdr .mdtag{display:inline-block;font-size:11.5px;padding:2px 8px;border-radius:999px;background:#f3e6e8;color:#8a1f37;margin-right:4px}
#mdr .note{font-size:12.5px;color:#7d6a6e;background:#f6eef0;border-radius:10px;padding:8px 10px;margin:8px 0}
#mdr .mdfc{color:#2a1d20;opacity:1;filter:none;min-height:170px;display:flex;flex-direction:column;justify-content:center;text-align:center;cursor:pointer;font-size:17px}
#mdr details summary{cursor:pointer;list-style:none}#mdr details summary::-webkit-details-marker{display:none}
#mdr .mdbar{height:7px;border-radius:4px;background:#f0e4e6;overflow:hidden}#mdr .mdbar i{display:block;height:100%;background:#8a1f37}
#mdr :focus-visible{outline:2px solid #8a1f37;outline-offset:2px}`;
let tab='home',sub='all';
function el(){let o=document.getElementById('mdr');if(!o){const s=document.createElement('style');s.textContent=CSS;document.head.appendChild(s);o=document.createElement('div');o.id='mdr';o.setAttribute('role','dialog');o.setAttribute('aria-label','ทบทวนความรู้ทางการแพทย์');document.body.appendChild(o)}return o}
const TABS=[['home','🏠 หน้าแรก'],['daily','🗳️ โพยรายวัน'],['case','🩺 เคสวันนี้'],['cards','📘 Guideline'],['mcq','📝 MCQ'],['fc','🃏 Flashcard'],['me','📈 ของฉัน']];
function frame(body){const o=el();o.innerHTML=`<div class="mw"><div class="mh"><h2>🩺 ทบทวนความรู้</h2><button class="mdx" aria-label="ปิด" id="mdX">✕</button></div><div class="mt" role="tablist">${TABS.map(([k,n])=>`<button role="tab" aria-pressed="${tab===k}" data-t="${k}">${n}</button>`).join('')}</div><div id="mdB">${body}</div></div>`;
 o.querySelector('#mdX').onclick=close;o.querySelectorAll('[data-t]').forEach(b=>b.onclick=()=>{tab=b.dataset.t;render()});return o.querySelector('#mdB')}
function close(){const o=document.getElementById('mdr');if(o)o.remove();document.body.style.overflow=''}
const today=()=>{const d=new Date(Date.now()+7*36e5);return d.toISOString().slice(0,10)};
const dayIdx=()=>Math.floor((Date.now()+7*36e5)/864e5);
function subjBar(){return `<div class="mt">${[['all','ทั้งหมด']].concat(Object.entries(SUBJ)).map(([k,n])=>`<button aria-pressed="${sub===k}" data-s="${k}">${n}</button>`).join('')}</div>`}
function bindSubj(B){B.querySelectorAll('[data-s]').forEach(b=>b.onclick=()=>{sub=b.dataset.s;render()})}
function daily(){if(window.mdDaily)return mdDaily(frame);frame('<p class="ms" style="text-align:center;margin-top:30px">⏳ กำลังโหลดโพย…</p>');const s=document.createElement('script');s.src='daily.js?v=2';s.onload=()=>{if(tab==='daily')mdDaily(frame)};document.head.appendChild(s)}
function render(){({home,daily,case:caseT,cards,mcq,fc,me}[tab]||home)()}
function home(){const c=CASES[dayIdx()%CASES.length],done=st.cases[today()];const tot=Object.values(st.mcq).reduce((a,v)=>a+v.n,0);
 const B=frame(`<div class="note">สรุปเนื้อหาเขียนใหม่จาก guideline และตำราที่ระบุในแต่ละหัวข้อ ใช้ทบทวนเพื่อสอบ ก่อนใช้ดูแลผู้ป่วยจริงให้ตรวจกับต้นฉบับฉบับล่าสุดเสมอ · 📝 คลังข้อสอบและเนื้อหาจะอัปเดตเพิ่มเรื่อยๆ (PRN)</div>
 <div class="mc"><h3>🗳️ โพยรายวัน</h3><p class="ms">5 ข้อต่อวัน · ตอบได้ข้อละ 3 ครั้ง · คำตอบยิ่งหายากยิ่งได้เกรดสูง C → A → S</p><button class="mb pri" data-go="daily">${(window.mdDailyInfo&&mdDailyInfo().done)?'ดูผลวันนี้':'เล่นโพยวันนี้'}</button></div>
 <div class="mc"><span class="mdtag">${SUBJ[c.s]}</span><h3>🩺 เคสวันนี้: ${c.t}</h3><p class="ms">${done?'✅ ทำแล้ววันนี้ · ':''}streak ${st.streak} วัน</p><button class="mb pri" data-go="case">${done?'ทำอีกครั้ง':'เริ่มเคส'}</button></div>
 <div class="mc"><h3>📝 MCQ 10 ข้อ</h3><p class="ms">คลังข้อสอบ ${Q.length} ข้อ · ทำไปแล้ว ${tot} ข้อ · กองข้อผิด ${st.wrong.length}</p><button class="mb pri" data-go="mcq">เริ่มทำ</button></div>
 <div class="mc"><h3>📘 Guideline & Topics</h3><p class="ms">${CARDS.length} หัวข้อ · Med Sx Peds OB-Gyn ER พร้อมแหล่งอ้างอิง</p><button class="mb" data-go="cards">เปิดอ่าน</button></div>
 <div class="mc"><h3>🃏 Flashcard</h3><p class="ms">ยา · antidote · lab · สูตรคำนวณ · ${FC.length} ใบ</p><button class="mb" data-go="fc">เปิดการ์ด</button></div>
 <div class="mc"><h3>🔜 เร็วๆ นี้</h3><ul><li>สรุปเพิ่มจาก Schwartz 11th, ศัลยศาสตร์น่ารู้ และ NL2 review (รอไฟล์)</li><li>Thai CPG: DM, CKD, dyslipidemia, cervical cancer, neonatal jaundice</li><li>เครื่องมือผ่าตัด · Kardia Codex</li></ul></div>`);
 B.querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>{tab=b.dataset.go;render()})}
function cards(){const L=CARDS.filter(c=>sub==='all'||c.s===sub);const B=frame(subjBar()+L.map(c=>`<details class="mc"><summary><span class="mdtag">${SUBJ[c.s]}</span><b>${c.t}</b><div class="ms">${c.src}</div></summary><ul>${c.b.map(x=>`<li>${x}</li>`).join('')}</ul></details>`).join(''));bindSubj(B)}
/* MCQ */
let R=null;
function mcq(){if(R&&!R.done)return mcqQ();const B=frame(subjBar()+`<div class="mc"><h3>📝 เริ่มรอบใหม่</h3><p class="ms">สุ่ม 10 ข้อ${sub==='all'?'':' · '+SUBJ[sub]}</p><button class="mb pri" id="mq1">เริ่ม 10 ข้อ</button>${st.wrong.length?`<button class="mb" id="mq2">🔁 ทบทวนข้อที่ผิด (${st.wrong.length})</button>`:''}</div><p class="note">คลังข้อสอบจะอัปเดตเพิ่มเรื่อยๆ (PRN)</p>`);bindSubj(B);
 B.querySelector('#mq1').onclick=()=>start(Q.map((q,i)=>i).filter(i=>sub==='all'||Q[i][0]===sub));const w=B.querySelector('#mq2');if(w)w.onclick=()=>start(st.wrong.slice())}
function start(pool){pool=pool.sort(()=>Math.random()-.5).slice(0,10);if(!pool.length)return;R={pool,i:0,score:0,ans:null};mcqQ()}
function mcqQ(){if(R.i>=R.pool.length){R.done=true;const B=frame(`<div class="mc" style="text-align:center"><h3>ได้ ${R.score}/${R.pool.length}</h3><p class="ms">${R.score===R.pool.length?'เยี่ยม!':'ข้อที่ผิดอยู่ในกอง 🔁 ทบทวน'}</p><button class="mb pri" id="mqA">ทำอีกรอบ</button></div>`);B.querySelector('#mqA').onclick=()=>{R=null;mcq()};return}
 const qi=R.pool[R.i],q=Q[qi];const B=frame(`<div class="mc"><p class="ms">ข้อ ${R.i+1}/${R.pool.length} · ${SUBJ[q[0]]}</p><h3 style="font-weight:600;line-height:1.5">${q[1]}</h3>${q[2].map((o,k)=>`<button class="mb${R.ans!=null?(k===q[3]?' ok':k===R.ans?' no':''):''}" data-k="${k}" ${R.ans!=null?'disabled':''}>${'ABCD'[k]}. ${o}</button>`).join('')}${R.ans!=null?`<div class="note"><b>${R.ans===q[3]?'✅ ถูก':'❌ ยังไม่ใช่'}</b> · ${q[4]}</div><button class="mb pri" id="mqN">ข้อต่อไป</button>`:''}</div>`);
 B.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>{const k=+b.dataset.k;R.ans=k;const ok=k===q[3];const m=st.mcq[q[0]]=st.mcq[q[0]]||{n:0,c:0};m.n++;if(ok){m.c++;R.score++;st.wrong=st.wrong.filter(x=>x!==qi)}else if(!st.wrong.includes(qi))st.wrong.push(qi);save();mcqQ()});
 const n=B.querySelector('#mqN');if(n)n.onclick=()=>{R.i++;R.ans=null;mcqQ()}}
/* flashcards */
let F={i:0,flip:false,deck:null};
function fc(){if(!F.deck)F.deck=FC.map((c,i)=>i);const cats=['ทั้งหมด','ยา','Antidote','Lab','สูตร'];const c=FC[F.deck[F.i%F.deck.length]];
 const B=frame(`<div class="mt">${cats.map(k=>`<button aria-pressed="${(F.cat||'ทั้งหมด')===k}" data-c="${k}">${k}</button>`).join('')}${st.again.length?`<button data-c="again" aria-pressed="${F.cat==='again'}">🔁 ยังจำไม่ได้ ${st.again.length}</button>`:''}</div>
 <div class="mc mdfc" id="fcC" role="button" tabindex="0"><span class="ms">${c[0]} · ${F.i%F.deck.length+1}/${F.deck.length}</span><b style="margin-top:8px">${c[1]}</b>${F.flip?`<p style="font-size:15px;line-height:1.6;margin:10px 0 0">${c[2]}</p>`:'<p class="ms" style="margin-top:10px">แตะเพื่อดูคำตอบ</p>'}</div>
 ${F.flip?`<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px"><button class="mb" id="fcA" style="text-align:center">🔁 ยังจำไม่ได้</button><button class="mb pri" id="fcG">✅ จำได้</button></div>`:''}`);
 const flip=()=>{F.flip=!F.flip;fc()};B.querySelector('#fcC').onclick=flip;B.querySelector('#fcC').onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();flip()}};
 const idx=F.deck[F.i%F.deck.length],nx=()=>{F.i++;F.flip=false;if(F.cat==='again'&&!st.again.length){F.cat=null;F.deck=null;F.i=0}fc()};
 const a=B.querySelector('#fcA');if(a)a.onclick=()=>{if(!st.again.includes(idx))st.again.push(idx);save();nx()};
 const g=B.querySelector('#fcG');if(g)g.onclick=()=>{st.again=st.again.filter(x=>x!==idx);save();if(F.cat==='again'){F.deck=st.again.slice();F.i=0;F.flip=false;if(!F.deck.length){F.cat=null;F.deck=null}return fc()}nx()};
 B.querySelectorAll('[data-c]').forEach(b=>b.onclick=()=>{const k=b.dataset.c;F.cat=k==='ทั้งหมด'?null:k;F.deck=k==='again'?st.again.slice():FC.map((c,i)=>i).filter(i=>k==='ทั้งหมด'||FC[i][0]===k).sort(()=>Math.random()-.5);F.i=0;F.flip=false;fc()})}
/* case */
let C=null;
function caseT(){const c=CASES[dayIdx()%CASES.length];if(!C||C.c!==c)C={c,step:0,picked:[],test:null,score:0,dx:null,mx:null};
 const card=(t,b)=>`<div class="mc" style="margin:6px 0"><b>${t}</b><div style="font-size:14px;margin-top:3px;line-height:1.55">${b}</div></div>`;
 let h=`<div class="mc"><span class="mdtag">${SUBJ[c.s]}</span><span class="ms">เคสวันนี้ · ${today()}</span><h3 style="margin-top:6px">${c.t}</h3><div style="font-size:14px"><b>CC:</b> ${c.cc}</div></div>`;
 h+=C.picked.map(i=>card('✓ '+c.H[i][0],c.H[i][1])).join('');
 if(C.step===0){h+=`<p class="ms">ซักประวัติ: เลือก 3 ข้อ (${C.picked.length}/3)</p>`+(C.picked.length<3?c.H.map((q,i)=>C.picked.includes(i)?'':`<button class="mb" data-h="${i}">${q[0]}</button>`).join(''):`<button class="mb pri" data-n="1">ตรวจร่างกาย</button>`)}
 if(C.step>=1)h+=card('ตรวจร่างกาย',c.pe);
 if(C.step===1)h+=`<p class="ms">ส่งตรวจ 1 อย่าง</p>`+c.T.map((t,i)=>`<button class="mb" data-tt="${i}">${t[0]}</button>`).join('');
 if(C.step>=2){h+=card('ผล: '+c.T[C.test][0],c.T[C.test][1]);if(!c.T[C.test][2]){const k=c.T.findIndex(t=>t[2]);h+=card('ผลที่ช่วยได้มากกว่า: '+c.T[k][0],c.T[k][1])}}
 if(C.step===2)h+=`<p class="ms">วินิจฉัย</p>`+c.D.map((d,i)=>`<button class="mb" data-d="${i}">${d[0]}</button>`).join('');
 if(C.step>=3)h+=card('Diagnosis ของคุณ',(c.D[C.dx][1]?'✅ ':'❌ ')+c.D[C.dx][0]+(c.D[C.dx][1]?'':' · คำตอบ: '+c.D.find(d=>d[1])[0]));
 if(C.step===3)h+=`<p class="ms">การดูแลที่เหมาะสมที่สุด</p>`+c.M.map((m,i)=>`<button class="mb" data-m="${i}">${m[0]}</button>`).join('');
 if(C.step===4){const best=c.M.find(m=>m[1])[0];h+=card((c.M[C.mx][1]?'✅ ':'❌ ')+'Management',(c.M[C.mx][1]?'':'คำตอบ: ')+best)+`<div class="note"><b>Key points:</b> ${c.k}<br>อ้างอิง: ${c.src} · คะแนน ${Math.round(C.score)}/4</div><button class="mb pri" data-go="home">กลับหน้าแรก</button>`}
 const B=frame(h);
 B.querySelectorAll('[data-h]').forEach(b=>b.onclick=()=>{const i=+b.dataset.h;C.picked.push(i);if(c.H[i][2])C.score+=1/3;caseT()});
 B.querySelectorAll('[data-n]').forEach(b=>b.onclick=()=>{C.step=1;caseT()});
 B.querySelectorAll('[data-tt]').forEach(b=>b.onclick=()=>{C.test=+b.dataset.tt;if(c.T[C.test][2])C.score+=.5;C.step=2;caseT()});
 B.querySelectorAll('[data-d]').forEach(b=>b.onclick=()=>{C.dx=+b.dataset.d;if(c.D[C.dx][1])C.score+=1;C.step=3;caseT()});
 B.querySelectorAll('[data-m]').forEach(b=>b.onclick=()=>{C.mx=+b.dataset.m;if(c.M[C.mx][1])C.score+=1.5;C.step=4;const d=today();if(!st.cases[d]){const y=new Date(Date.now()+7*36e5-864e5).toISOString().slice(0,10);st.streak=st.last===y?st.streak+1:1;st.last=d}st.cases[d]=Math.max(st.cases[d]||0,Math.round(C.score));save();caseT()});
 B.querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>{C=null;tab='home';render()})}
function me(){const rows=Object.entries(SUBJ).map(([k,n])=>{const m=st.mcq[k]||{n:0,c:0},p=m.n?Math.round(m.c/m.n*100):0;return `<div style="margin:10px 0"><div style="display:flex;justify-content:space-between;font-size:14px"><span>${n}</span><span>${m.n?p+'% · '+m.c+'/'+m.n:'ยังไม่ได้ทำ'}</span></div><div class="mdbar"><i style="width:${p}%"></i></div></div>`}).join('');
 const weak=Object.entries(st.mcq).filter(([k,m])=>m.n>=3).sort((a,b)=>a[1].c/a[1].n-b[1].c/b[1].n)[0];
 frame(`<div class="mc"><h3>📈 ความแม่นยำราย subject</h3>${rows}</div><div class="mc"><h3>🔥 Streak เคสวันนี้: ${st.streak} วัน</h3><p class="ms">ทำเคสแล้ว ${Object.keys(st.cases).length} วัน · กองข้อผิด ${st.wrong.length} · flashcard ที่ยังจำไม่ได้ ${st.again.length}</p>${weak?`<p style="font-size:14px">จุดที่ควรทบทวน: <b>${SUBJ[weak[0]]}</b></p>`:''}</div><p class="note">ข้อมูลความคืบหน้าเก็บไว้ในเครื่องนี้เท่านั้น</p>`)}
window.mdOpen=()=>{document.body.style.overflow='hidden';tab='home';render()};
})();
