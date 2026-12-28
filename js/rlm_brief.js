/* rlm_brief.js — what is going on: a briefing for every operation of REALISM and a situation for every mission. Text only; dates, places, forces and links stay in rlm_ops.js, and nothing here may contradict them.
   Operations: id | who | Thai | English.  who: now = the situation, a and b = what the first and the second side want (the order of factions in rlm_ops.js), risk = what it costs to fail.  Missions: key | Thai | English.
   Places are real. Events, operations and forces are invented. */
(function () { 'use strict';
  const OP = `
OP-258|now|ถนนสายเดียวที่ออกจากหุบเขาถูกปิดด้วยด่านของกองบัญชาการเหล็ก ชาวบ้านหลายพันคนติดอยู่ข้างใน อาหารเหลือไม่ถึงสัปดาห์ และหิมะจะปิดช่องเขาในห้าวัน|The only road out of the valley is closed by Directorate posts. Several thousand villagers are trapped, food will last less than a week, and snow will shut the pass in five days
OP-258|a|เปิดถนนทีละช่วงจากหมู่บ้านถึงเมืองกลางทาง แล้วคุมไว้ให้ขบวนรถพลเรือนผ่านจนคันสุดท้าย|Open the road stretch by stretch from the village to the town, then hold it until the last civilian truck is through
OP-258|b|ถ่วงเวลาให้หิมะมาถึงก่อน ถ้าถนนปิดเอง ไม่ต้องยิงใครหุบเขาก็เป็นของเขา|Play for time until the snow arrives. If the road closes by itself, the valley is theirs without a shot
OP-258|risk|ถ้าพลาด ไม่มีทางออกจากหุบเขาอีกจนถึงฤดูใบไม้ผลิ|If this fails there is no way out before spring
OP-259|now|เรดาร์ชายฝั่งดับไปหนึ่งคืน เช้าวันต่อมาวัตถุระเบิดในเหมืองหาย แล้วไฟของ LISBON ก็เริ่มกะพริบ มีคนใช้ความมืดบังรถบรรทุกสามคันที่กำลังวิ่งไปชายแดน|A coastal radar went dark for a night. By morning the explosives of a quarry were gone, and then the lights of Lisbon began to flicker. Somebody is using the dark to hide three trucks on their way to the border
OP-259|a|ตามรอยไฟดับย้อนกลับไปหาคนสั่ง และหยุดรถสามคันก่อนออกนอกประเทศ|Follow the blackouts back to whoever ordered them, and stop the three trucks before they leave the country
OP-259|b|SHADOW COMPANY รับจ้างส่งของให้ถึงท่าเรือ เมืองที่มืดคือฉากบัง ไม่ใช่เป้าหมาย|Shadow Company is paid to get a cargo to a harbour. The dark city is a curtain, not the target
OP-259|risk|ถ้ารถผ่านด่านไปได้ จะไม่มีใครรู้ว่าของในรถคืออะไร|If the trucks pass the border, nobody will know what was in them
TR-049|now|สองฝ่ายที่ต้องทำงานด้วยกันบ่อยขึ้นตกลงใช้สนามฝึกร่วมกัน ทุกอย่างในปฏิทินนี้เป็นการฝึก ไม่มีกระสุนใส่คน|Two forces that work together more and more often share their training grounds. Everything in this calendar is practice. Nobody is shot at
TR-049|a|ให้ทหารใหม่ผ่านการสอบก่อนขึ้นแนวหน้า และลองอุปกรณ์ก่อนแจกจริง|Get new soldiers through the examination before the front, and try equipment before it is issued
TR-049|b|ลองชุดแรงขับและสนามจำลองที่ลูกค้าจะซื้อ|Try the thrust pack and the simulator that customers want to buy
TR-049|risk|พลาดตรงนี้ได้ ที่อื่นไม่ได้|Mistakes are allowed here and nowhere else
OP-261|now|รถที่หนีพ้นด่าน ELVAS ขนของลงที่ท่าเรือ ROTTERDAM ตู้หนึ่งใบไม่มีชื่อในบัญชีเรือลำไหนเลย บริษัทประกันไม่อยากให้เป็นข่าว จึงจ้าง VANGUARD|The trucks that got past Elvas unloaded at Rotterdam. One container is on no ship’s list. The insurer does not want it in the news and has hired Vanguard
OP-261|a|หาหมายเลขตู้ หาตู้ แล้วเปิดดูก่อนที่ใครจะยกขึ้นเรือ|Find the number, find the box, and open it before anybody lifts it aboard
OP-261|b|SHADOW COMPANY ต้องให้ของออกจากท่าทันเรือ และแบ่งของชิ้นสำคัญส่งทางรถพัสดุไปก่อนแล้ว|Shadow Company has to get the cargo out in time for the ship, and has already sent the most important part ahead in a parcel van
OP-261|risk|ในตู้มีใบส่งของที่บอกว่าใครเป็นคนซื้อ ถ้าเรือออก ใบนั้นก็ไปด้วย|Inside is a waybill that says who the buyers are. If the ship sails, it goes too
OP-262|now|ใบส่งของชี้ไปที่ผู้ซื้อในญี่ปุ่น เสมียนคนหนึ่งใน KOBE เก็บสมุดบัญชีตัวจริงไว้และอยากขาย แต่สำนักคราสมาถึงเมืองก่อนหนึ่งวัน|The waybill points to buyers in Japan. A clerk in Kobe keeps the real ledger and wants to sell it, but the Eclipse Directorate reached the city a day earlier
OP-262|a|จ่ายเงิน เอาสมุด และพาเสมียนออกไปให้ถึงท่าเรืออย่างปลอดภัย|Pay, take the ledger, and bring the clerk safely to the harbour
OP-262|b|สำนักคราสไม่ต้องการสมุด ต้องการให้ไม่มีใครได้อ่าน|The Eclipse Directorate does not want the ledger. It wants nobody to read it
OP-262|risk|ในสมุดมีที่อยู่สี่แห่งในยุโรป หลายปฏิบัติการหลังจากนี้เริ่มจากหน้านั้น|The ledger holds four addresses in Europe. Several later operations begin on that page
OP-263|now|ตู้ที่ ROTTERDAM ถูกเปิดแล้ว แต่ของข้างในหายไป SHADOW COMPANY กำลังขนออกทางชายฝั่งทีละน้อย พันธมิตรรับช่วงต่อและปิดท่าเรือทีละแห่ง|The box at Rotterdam has been opened, and what was in it is gone. Shadow Company is moving it out along the coast a little at a time. The Coalition takes over and shuts one harbour after another
OP-263|a|ปิดท่าเรือ โรงงาน และท่าน้ำเล็ก ๆ จนไม่เหลือทางออกสู่ทะเลเหนือ|Close harbours, works and small landings until there is no way left to the North Sea
OP-263|b|หาช่องว่างของแนวปิดล้อม และตีฐานทัพเรือกลับให้พันธมิตรต้องถอยเรือ|Find the gaps in the line, and strike back at the naval base so that the Coalition has to pull its ships
OP-263|risk|ช่องเดียวก็พอให้ของทั้งหมดหายไปในทะเล|One gap is enough for everything to vanish at sea
OP-266|now|ใต้ภูเขาที่ ANDERMATT มีบันทึกงานวิจัยเรื่องเวลาที่เดินไม่เท่ากัน เก็บแยกไว้สองชุด กล้องจับภาพคนที่เดินเข้าออกชั้นล่างสุดทุกคืน แต่สมุดไม่มีชื่อเขา|Below the mountain at Andermatt lie research records about time that does not run evenly, kept as two separate sets. Cameras show somebody walking in and out of the lowest level every night. The book has no name for him
OP-266|a|หาคนนั้น ย้ายบันทึกทั้งสองชุด และปิดห้องทดลองให้สนิท|Find that person, move both sets of records, and shut the chamber for good
OP-266|b|สำนักคราสต้องการสำเนาทั้งสองชุด ชุดเดียวอ่านไม่ออก|The Eclipse Directorate needs a copy of both sets. One alone cannot be read
OP-266|risk|ถ้าได้ครบสองชุด ใครก็สร้างห้องแบบเดียวกันได้|With both, anybody could build the same chamber
OP-264|now|เฮลิคอปเตอร์ลำเลียงของพันธมิตรตกใกล้ NIZWA ลูกเรือรอดและซ่อนอยู่ในเมือง แต่สมุดรหัสยังไม่มีใครเจอ|A Coalition transport helicopter came down near Nizwa. The crew survived and is hiding in the town. Nobody has found the code book yet
OP-264|a|พาลูกเรือกลับ แล้วไล่ตามขบวนรถที่ขนสมุดรหัสออกไปทางทะเลทราย|Bring the crew home, then run down the convoy that carries the code book into the desert
OP-264|b|กองบัญชาการเหล็กต้องส่งรหัสออกทางลานจาน หรือไม่ก็ขับรถเอาไปถึงมือเอง|The Iron Directorate has to send the codes from the antenna field, or drive them out by hand
OP-264|risk|ถ้ารหัสหลุด คำสั่งของพันธมิตรทั้งแนวเหนือจะถูกอ่านหมด|If the codes get out, every order along the northern line can be read
OP-265|now|เช้านี้ทะเลทรายต้องการฟ้าที่ไม่มีเครื่องบินของกองบัญชาการเหล็ก VANGUARD จึงถูกจ้างให้ก่อเรื่องอีกฟากของทวีป|This morning the desert needs a sky without Directorate aircraft, so Vanguard has been hired to make trouble on the other side of the continent
OP-265|a|ทำให้ปืนสี่กระบอกบนสันเขาเงียบ และให้เสียงดังพอที่เครื่องบินจะบินมาทางนี้|Silence four guns on the ridge, loudly enough for the aircraft to come this way
OP-265|b|รักษาปืนไว้ เพราะเป็นที่มั่นเดียวบนที่ราบสูง|Keep the guns. They are the only strongpoint on the plateau
OP-265|risk|ถ้าไม่มีใครหลงกล ทีมในทะเลทรายจะถูกเห็นจากฟ้า|If nobody falls for it, the teams in the desert will be seen from the air
EN-272|now|โรงเย็นที่ LIÈGE เก็บยาและอาหารของทั้งภูมิภาค เจ้าของได้รับจดหมายขู่ จึงจ้างยามหนึ่งกะ|The cold store at Liège keeps medicine and food for the whole region. Its owner has had a threatening letter and hires guards for one shift
EN-272|a|เฝ้าประตูสี่บานจนถึงเวลาเปลี่ยนกะ|Watch four doors until the shift changes
EN-272|b|มีคนจ้าง SHADOW COMPANY ให้ปิดเครื่องทำความเย็นแค่หนึ่งชั่วโมง|Somebody pays Shadow Company to switch the cooling off for a single hour
EN-272|risk|หนึ่งชั่วโมงก็พอให้ยาทั้งโกดังใช้ไม่ได้|One hour is enough to spoil all the medicine
OP-268|now|พายุใหญ่กำลังเข้าชายฝั่งที่เพิ่งถูกปิด เรือตรวจการณ์ต้องกลับเข้าท่า เหลือเรดาร์ที่ HANSTHOLM เครื่องเดียวที่ยังมองเห็นทะเล|A great storm is coming to a coast that has only just been closed. Patrol boats have to run for harbour. One radar at Hanstholm still sees the sea
OP-268|a|ให้เรดาร์ทำงานจนพายุผ่าน แล้วดำค้นห้างร้างที่คลื่นเพิ่งพังผนังออก|Keep the radar alive until the storm is over, then dive into the drowned mall whose wall the waves have broken open
OP-268|b|SHADOW COMPANY รอคืนนี้มาตลอด ห้างใต้น้ำคือที่ซ่อนของชุดสุดท้าย|Shadow Company has waited for this night. The mall under water is where the last of the cargo is hidden
OP-268|risk|ถ้าเรดาร์ดับ จะไม่มีใครรู้ว่าใครเข้าหรือออกจากชายฝั่งคืนนี้|If the radar dies, nobody will know who came or went tonight
OP-270|now|สนามทดสอบเก่าแห่งหนึ่งไม่มีอยู่บนแผนที่ ชิ้นส่วนจากที่นั่นโผล่ในโรงงาน ในสุสานเครื่องบิน แล้วก็ในแคปซูลที่ตกจากฟ้า รอยทั้งหมดชี้ขึ้นไปบนวงโคจร|An old test range is on no map. Its parts turn up in a factory, in an aircraft graveyard, and then in a capsule that falls from the sky. The whole trail points up into orbit
OP-270|a|SHADOW COMPANY ถูกจ้างให้เก็บชิ้นส่วนทุกชิ้นตามรายการ ไม่มีใครบอกว่าเอาไปทำอะไร|Shadow Company is hired to collect every part on a list. Nobody says what for
OP-270|b|สำนักคราสถูกสั่งให้ลบรอยเดียวกันนั้น ก่อนที่ใครจะเอามาต่อกันได้|The Eclipse Directorate is ordered to erase the same trail before anybody can put it together
OP-270|risk|สองฝ่ายอาจมีนายจ้างคนเดียวกัน คนที่รู้คำตอบอยู่บนสถานีที่กำลังจะเสีย|Both sides may have the same employer. Whoever knows is on a station that is about to be lost
OP-267|now|สมุดรหัสหายไปแล้ว กองบัญชาการเหล็กรู้ว่าแผนเดิมถูกอ่าน จึงย้ายกำลังขึ้นเทือกเขา CARPATHIANS และลองดันด่านทีละแห่ง|The code book is lost and the Iron Directorate knows its plans are being read. It has moved into the Carpathians and tries one border post after another
OP-267|a|ยันช่องเขาไว้จนคริสต์มาส แล้วตัดรางที่ IAȘI ซึ่งส่งของให้ทั้งแนว|Hold the passes until Christmas, then cut the railway at Iași that feeds the whole line
OP-267|b|หาด่านที่อ่อนที่สุด แล้วส่งรถถังข้ามที่ GIURGIU ขณะทุกคนมองขึ้นเขา|Find the weakest post, then send tanks across at Giurgiu while everybody looks at the mountains
OP-267|risk|ถ้าช่องเขาแตก จะไม่มีแนวไหนระหว่างภูเขากับเมืองหลวง|If the passes break, there is no other line between the mountains and the capital
OP-269|now|บัญชีจาก OSAKA มีที่อยู่สี่แห่งในยุโรป สามแห่งเป็นอาคาร แห่งที่สี่เขียนไว้แค่เวลา 23:59 ไม่มีวันที่และไม่มีชื่อ|The ledger from Osaka holds four addresses in Europe. Three are buildings. The fourth is only a time, 23:59, with no date and no name
OP-269|a|ไล่ตามที่อยู่ทีละแห่ง คุ้มครองพยานคนเดียวที่ยอมพูด และหาว่า 23:59 คือที่ไหน|Follow the addresses one by one, protect the only witness who will talk, and find out where 23:59 is
OP-269|b|สำนักคราสปิดเครือข่ายของตัวเองทีละแห่งก่อนใครจะมาถึง เหลือไว้แค่นัดสุดท้าย|The Eclipse Directorate is closing its own network ahead of everybody else. Only the last appointment stays
OP-269|risk|คนที่มาตามนัดคืนส่งท้ายปีจะยืนอยู่กลางคนนับหมื่น|Whoever keeps that appointment on New Year’s Eve will be standing among ten thousand people
OP-271|now|พันธมิตรไม่อยากให้เป็นข่าวก่อนสิ้นปี งานค้นอาคารตามรายชื่อจาก FIESOLE จึงตกเป็นของ VANGUARD เข้าออกเงียบ ๆ คืนละหลัง|The Coalition wants no news before the year is out, so searching the buildings on the Fiesole list falls to Vanguard. Quietly in and out, one a night
OP-271|a|เข้าให้ถึงเอกสารก่อนถูกเผา และไม่ให้เพื่อนบ้านตื่น|Reach the papers before they burn, and let the neighbours sleep
OP-271|b|สำนักคราสเหลือคนเฝ้าไว้หลังละไม่กี่คน มีคำสั่งให้เผาทุกอย่างถ้าประตูเปิด|The Eclipse Directorate has left a few guards in each. Their orders are to burn everything if a door opens
OP-271|risk|แต่ละหลังเก็บหน้าเดียวของคำตอบ ขาดไปหน้าหนึ่งก็อ่านไม่ได้|Each house keeps one page of the answer. With one missing it cannot be read
OP-276|now|นักดำน้ำเจอแผ่นตารางเวลาในห้างใต้น้ำที่ HVIDE SANDE เป็นเวลาน้ำขึ้นลงของห้าที่ในสี่ประเทศยุโรปและหนึ่งเมืองไทย ข้างแต่ละเวลามีเครื่องหมายเดียวกัน|Divers have found a timetable in the drowned mall at Hvide Sande: the tides of five places, four in Europe and one in Thailand, each hour with the same mark beside it
OP-276|a|ไปให้ถึงทุกที่ตามเวลา และเก็บสิ่งที่ถูกฝากไว้ก่อนน้ำเปลี่ยน|Be at every place on time and pick up what was left there before the water changes
OP-276|b|SHADOW COMPANY มีตารางอีกใบ และเป็นคนเอาของไปฝากไว้เอง|Shadow Company has a copy, and it was they who left the things there
OP-276|risk|ของที่ฝากไว้แต่ละที่จะถูกน้ำพาไปหลังเวลาในตารางเพียงไม่กี่นาที|Each thing is carried off by the water a few minutes after its hour
EN-273|now|ผู้ซื้อคนหนึ่งในบัญชี PAPER LANTERN เป็นเจ้าของตึกที่ยังสร้างไม่เสร็จใน OSAKA ห้องชั้นบนสุดมีไฟเปิดทั้งที่ไม่มีคนงาน|One of the buyers in the Paper Lantern ledger owns an unfinished tower in Osaka. A light is on in the top room, though no workers are there
EN-273|a|ขึ้นไปดูว่าใครอยู่ข้างบนก่อนคนงานกลับมา|Go up and see who is there before the workers return
EN-273|b|เฝ้าห้องนั้นไว้อีกแค่เช้าเดียว|Guard that room for one more morning
EN-273|risk|พอเทคอนกรีตชั้นบน หลักฐานจะอยู่ในปูน|Once the top floor is poured, the evidence will be in the concrete
EN-274|now|ทั้งสองฝ่ายตกลงหยุดยิงหนึ่งคืนให้ตลาดคริสต์มาสที่ SIGHIȘOARA ทุกคนรักษาคำพูด จนมีใครบางคนยิงนัดแรก|Both sides agreed to a truce of one night for the Christmas market at Sighișoara. Everybody kept their word until somebody fired
EN-274|a|กันพื้นที่ให้คนในตลาดออกทางประตูเมือง|Hold the square while people leave through the town gate
EN-274|b|กองบัญชาการเหล็กเชื่อว่าอีกฝ่ายยิงก่อน และมาเอาคืน|The Iron Directorate believes the other side fired first, and has come to answer
EN-274|risk|ไม่มีใครรู้ว่าใครยิงนัดแรก และจะไม่มีวันรู้ถ้าตลาดไหม้|Nobody knows who fired, and nobody ever will if the market burns
EN-275|now|ผู้โดยสารคนหนึ่งบนเรือ M/S AURELIA ขอความช่วยเหลือทางวิทยุแล้วเงียบไป เรืออยู่ห่างฝั่งหกชั่วโมง|A passenger on the M/S Aurelia called for help by radio and then fell silent. The ship is six hours from land
EN-275|a|พาผู้โดยสารคนนั้นไปถึงดาดฟ้าเรือชูชีพทั้งที่ยังหายใจ|Bring that passenger to the boat deck alive
EN-275|b|SHADOW COMPANY ขึ้นเรือมาในชุดพนักงาน และต้องการตัวคนเดียวกัน|Shadow Company came aboard dressed as crew, and wants the same person
EN-275|risk|กลางทะเลไม่มีกำลังเสริม มีแต่คนที่อยู่บนเรือ|At sea there is no relief. There is only who is on board
OP-277|now|แผ่นดินไหวหยุดทั้งเมือง SÃO PAULO ตึก AURORA ร้าวตั้งแต่ฐาน ชั้นบนมีห้องเก็บบัญชีของสำนักคราสที่ไม่มีใครรู้มาก่อน|An earthquake has stopped São Paulo. The Aurora tower is cracked from its base. On its upper floors is an Eclipse record room that nobody knew about
OP-277|a|พันธมิตรมาตามคำขอของหน่วยกู้ภัยเมือง ต้องเอาเครื่องเก็บข้อมูลออกมาก่อนตึกพัง|The Coalition comes at the request of civil defence and has to get the record drives out before the tower falls
OP-277|b|สำนักคราสแค่ต้องกันทุกคนไว้ข้างนอก แล้วตึกจะทำลายหลักฐานให้เอง|The Eclipse Directorate only has to keep everybody out. The tower will destroy the evidence for them
OP-277|risk|ตึกอยู่ได้อีกไม่กี่นาที ทั้งสองฝ่ายจะได้ยินไซเรนพร้อมกัน|The tower has only minutes left. Both sides will hear the siren at the same time
OP-278|now|ข้อมูลจากตึก AURORA คือสัญญาเช่าห้องเก้าฉบับ ในหกประเทศและทวีปแอนตาร์กติกา ทุกห้องเช่าไว้ร้อยปีและจ่ายครบแล้ว ไม่มีใครรู้ว่าในห้องมีอะไร|The Aurora drives hold nine leases, in six countries and in Antarctica. Every room is rented for a hundred years and paid in full. Nobody knows what is in them
OP-278|a|ไปให้ถึงทีละห้อง เก็บของในห้อง และหาว่าใครเป็นคนเซ็น|Reach one room after another, take what is there, and find out who signed
OP-278|b|สำนักคราสรู้แล้วว่ารายชื่อหลุด และกำลังเก็บกวาดห้องจากปลายทั้งสองด้านของรายการ|The Eclipse Directorate knows that the list is out and is clearing the rooms from both ends of it
OP-278|risk|ของในแต่ละห้องเป็นชิ้นส่วนของสิ่งเดียวกัน ขาดไปชิ้นเดียวก็ไม่มีใครรู้ว่ามันคืออะไร|What lies in the rooms belongs together. With one piece missing nobody will know what it was
OP-279|now|ไฟป่าไหม้เขตหวงห้ามเก่าใกล้ VERDUN สามวัน เปิดให้เห็นคู บังเกอร์ และห้องใต้ดินที่ไม่มีในแผนที่ไหน หีบใบหนึ่งหายไปจากห้องนั้นคืนแรก|A fire has burnt in the old forbidden zone near Verdun for three days. It laid bare trenches, a pillbox and a cellar that is on no map. In the first night a chest vanished from it
OP-279|a|ค้นป่าก่อนฝนลง แล้วตามหีบไปให้ทันก่อนมันออกจากเมืองหลวง|Search the wood before the rain comes, then catch the chest before it leaves the capital
OP-279|b|SHADOW COMPANY รับจ้างขนหีบ คนจ้างบอกแค่ว่าห้ามเปิด|Shadow Company is paid to carry the chest. All they were told is not to open it
OP-279|risk|ตราบนหีบตรงกับสัญญาเช่าเก้าฉบับ ถ้าหีบหาย เรื่องทั้งหมดจบตรงนี้|The seal on the chest is the one on the nine leases. If it is lost, everything ends here`;
  const MIS = `
M:m1|หมู่บ้านปากหุบเขาว่างเปล่า แต่ควันยังขึ้นจากปล่องไฟสองหลัง กองบัญชาการเหล็กใช้บ้านไม้เก็บกระสุนของด่านทั้งหมด|The village at the mouth of the valley is empty, yet two chimneys still smoke. The Directorate keeps the ammunition of all its posts in the timber houses
M:m2|ลานซ่อมรถคือที่เดียวที่กองบัญชาการเหล็กเติมน้ำมันได้ ต้องคุมสามจุดพร้อมกันไม่ให้รถเกราะออกไปปิดถนนอีก|The repair yard is the only place where the Directorate can refuel. All three points have to be held at once, or its armour goes back to the road
M:m3|รถพลเรือนขบวนแรกออกจากหมู่บ้านแล้ว ถนนลอดใต้หลังคาเมืองสองข้าง ใครได้หลังคาคนนั้นได้ถนน|The first civilian convoy has left the village. The road runs below the roofs on both sides. Whoever has the roofs has the road
M:m4|รถสี่สิบคันต้องแวะเติมน้ำมันที่โรงเก็บสินค้า ใช้เวลาทั้งคืน และอีกฝ่ายรู้ว่ารถจอดนิ่งอยู่ตรงไหน|Forty trucks have to refuel at the freight hall. It takes all night, and the other side knows where they stand
M:m5|หิมะเริ่มตก รถคันสุดท้ายผ่านไปแล้ว เหลือหน่วยระวังหลังที่ต้องปิดประตูและเดินตามออกไป|It is beginning to snow. The last truck is through. The rear guard still has to shut the gate and follow on foot
L:night|จอเรดาร์ดับตอนสี่ทุ่มครึ่ง คนเฝ้าไม่ตอบวิทยุ ค่ายทหารร้างข้างสถานีกลับมีไฟฉายเดินอยู่|The screen went dark at half past ten and the watch does not answer. In the disused barracks beside it, torches are moving
L:quarry|กุญแจคลังไม่ได้ถูกงัด มีคนในเปิดให้ วัตถุระเบิดครึ่งหนึ่งยังอยู่บนรถที่ติดอยู่ก้นเหมือง|The lock of the store was not forced. Somebody inside opened it. Half of the explosives are still on a truck at the bottom of the pit
L:powerstation|มีคนปิดเครื่องกำเนิดไฟฟ้าทีละเครื่องจากข้างใน ถ้าห้องกังหันหยุด ฝั่งใต้ของเมืองหลวงจะมืดทั้งคืน|Somebody is shutting down one generator after another from inside. If the turbine hall stops, the southern side of the capital is dark all night
L:metro|ไฟดับแล้ว รถไฟสามขบวนค้างอยู่ในอุโมงค์พร้อมผู้โดยสาร และมีคนถือปืนเดินอยู่ในรางเดียวกัน|The power is out. Three trains stand in the tunnel with people aboard, and armed men are walking on the same track
L:oldquarter|คนที่สั่งดับไฟซ่อนอยู่ในตรอกเก่าของเมือง ข่าวบอกแค่ว่าลานบ้านหลังที่สาม แต่ย่านนี้มีลานบ้านนับร้อย|The one who ordered the blackout is hiding in the old lanes. All that is known is “the third courtyard”, in a quarter with a hundred of them
L:checkpoint|รถสามคันอยู่ในแถวรอข้ามพรมแดน ไม่มีใครรู้ว่าคันไหน และมีคนรอเปิดไม้กั้นให้จากอีกฝั่ง|The three trucks are in the queue at the border. Nobody knows which ones they are, and somebody on the other side is ready to lift the barrier
killhouse|บ้านไม้อัดที่ผนังย้ายได้ทุกเช้า ทีมไม่รู้แบบแปลนจนกว่าประตูจะเปิด|A plywood house whose walls are moved every morning. The team does not know the plan until the door opens
camp|ทหารใหม่มีเวลาหนึ่งสัปดาห์ เดิน วิ่ง ยิง แล้วสอบ ครูฝึกจะไม่ช่วยในวันสุดท้าย|New soldiers have a week: walk, run, shoot, then the examination. On the last day the instructor does not help
run1|ทางวิ่งสั้นสำหรับคนที่ไม่เคยกระโดดข้ามช่องทั้งที่สวมเกราะ|A short course for people who have never jumped a gap in armour
facility|ปืนและอุปกรณ์ทุกชิ้นถูกลองที่นี่ก่อนแจก เป้าไม่ยิงกลับ แต่ทุกอย่างถูกจดไว้|Every weapon and device is tried here before it is issued. The targets do not shoot back, but everything is written down
run2|ทางวิ่งบนหลังคาตอนยังไม่มีใครตื่น VANGUARD ใช้คัดคนที่จะส่งไปทำงานบนที่สูง|A course over the roofs before anybody is awake. Vanguard uses it to choose people for work at height
evlab|ลองพายุ หมอก ไฟดับ และผนังที่ขยับได้ในสนามปิด ก่อนเจอของจริง|Storms, fog, blackouts and moving walls, tried in a closed field before meeting the real ones
thrustyard|ชุดแรงขับรุ่นแรกพาคนไปได้ไกลกว่าที่คาด สนามจึงถูกขยายสองครั้งในหนึ่งเดือน|The first thrust packs carried people further than expected. The field has been enlarged twice in a month
glitch|ห้องจำลองเริ่มวนฉากเดิมซ้ำโดยไม่มีใครสั่ง ช่างขอให้ทีมเข้าไปเดินดูจากข้างใน|The simulator has begun to repeat a scene that nobody started. The engineers ask a team to go in and look at it from inside
ascent|หอปีนที่ไม่มีใครขึ้นถึงยอด บันทึกความสูงของแต่ละคนติดไว้ที่ประตูทางเข้า|A climbing tower whose top nobody has reached. Everybody’s height is written up at the door
movingday|นักบัญชีของบริษัทเรือขายบ้านและย้ายออกวันนี้ แฟ้มที่มีหมายเลขตู้อยู่ในลังสักใบ อีกฝ่ายส่งคนมาในชุดคนขนของ|The shipping firm’s accountant has sold his house and moves out today. The file with the number is in one of the crates. The others have sent men dressed as movers
yard|ได้หมายเลขตู้แล้ว แต่ลานมีตู้เป็นพันใบและสีเดียวกันครึ่งหนึ่ง เครนจะเริ่มยกขึ้นเรือก่อนค่ำ|The number is known, but the yard holds a thousand boxes and half are the same colour. The cranes begin loading before dark
nightfreight|ของชิ้นหนึ่งถูกแกะออกจากตู้และส่งด้วยรถพัสดุธรรมดา ตอนนี้อยู่บนสายพานคัดแยกในศูนย์กลางคืน|One part was taken from the box and sent by an ordinary parcel van. It is now on a sorting belt in the night depot
chaos|เจอตู้แล้ว และอีกฝ่ายก็เจอ ตู้แขวนอยู่กลางลานแคบ ใครเปิดก่อนได้ใบส่งของ|The box has been found, by both sides. It hangs over a narrow yard. Whoever opens it first has the waybill
lastbus|คนขับรถพัสดุยอมพูด ขอเจอที่อู่รถเมล์ร้างสุดสาย เขามาถึงแล้ว แต่ไม่ได้มาคนเดียว|The van driver is ready to talk and asked to meet at a disused bus depot at the end of the line. He is there, but he did not come alone
roofs|ทุกครั้งที่ทีมเข้าใกล้ อีกฝ่ายรู้ก่อนเสมอ เสาส่งสัญญาณบนดาดฟ้าคือเหตุผล|Every time the team gets close, the others know beforehand. The mast on the roofs is why
inkrain|เสมียนนัดเจอในร้านหมึกตอนฝนตก เพราะฝนไล่คนออกจากถนน สำนักคราสยืนรออยู่ใต้ชายคาฝั่งตรงข้าม|The clerk chose an ink shop in the rain, because rain empties the street. The Eclipse Directorate waits under the eaves opposite
neon|ได้สมุดแล้ว ตอนนี้ต้องพาเสมียนเดินข้ามย่านกลางคืนที่คนแน่นที่สุดในเมือง โดยมีคนตามอย่างน้อยสี่คน|The ledger is safe. Now the clerk has to cross the busiest night district in the city, with at least four people following
lanternline|เรือรอที่ท่าไม่เกินตีสอง ทางลัดคือถนนใต้รางรถไฟที่แขวนโคมแดง และสำนักคราสก็รู้ทางลัดนั้น|The boat waits until two. The short cut is the street of red lanterns under the railway, and the Eclipse Directorate knows it too
tideline|เรือสินค้าลำหนึ่งแจ้งออกก่อนกำหนดหกชั่วโมง ของจากตู้กำลังขึ้นเรือด้วยเครนฝั่งน้ำลึก|A freighter has asked to sail six hours early. What was in the box is going aboard by the deep-water cranes
district|ย่านโรงงานเก่ากลายเป็นโกดังของ SHADOW COMPANY พันธมิตรปิดถนนทุกสายแล้ว เหลือแต่ต้องเข้าไปเอาออกมา|The old factory district has become Shadow Company’s store. Every road is closed. What is left is to go in and take it
kilnside|เตาอิฐร้างมีท่าน้ำที่ไม่อยู่ในแผนที่ศุลกากร เรือเล็กเข้าออกทุกคืนที่น้ำขึ้น|The disused brickworks has a landing that is on no customs map. Small boats come and go on every high tide
breakwater|ชายฝั่งถูกปิดเกือบหมด SHADOW COMPANY จึงตีฐานทัพเรือที่เป็นหัวใจของการปิดล้อม|The coast is nearly closed, so Shadow Company strikes at the naval base that keeps it closed
bunker|กล้องบอกว่าเขาลงไปชั้นใต้ดินสองตอนตีห้าสี่สิบ ลิฟต์ยังไม่ขึ้นมาอีกเลย|The camera shows him going down to sublevel two at twenty to six. The lift has not come up since
lab|บันทึกชุดแรกอยู่ในห้องสะอาด ต้องรอเครื่องคัดลอกปิดตัวเองก่อนจึงย้ายได้ สำนักคราสมาถึงก่อนเครื่องปิด|The first set is in the clean room and cannot be moved until the copier has shut down. The Eclipse Directorate arrives before it does
coldfront|บันทึกชุดที่สองอยู่บนสถานีน้ำแข็ง เครื่องทำความร้อนเหลือเครื่องเดียว และพายุหิมะจะถึงในหนึ่งชั่วโมง|The second set is at the ice station. One heater still works, and the blizzard is an hour away
parallax|มีคนเปิดห้องทดลองทิ้งไว้ นาฬิกาสองเรือนในห้องเดียวกันเดินไม่เท่ากัน ต้องปิดจากข้างในเท่านั้น|Somebody left the chamber running. Two clocks in the same room no longer agree. It can only be shut from inside
rotorfall|ลูกเรือสี่คนซ่อนอยู่ในตลาดเมืองดิน ซากเฮลิคอปเตอร์ยังมีควัน และทั้งสองฝ่ายเห็นควันนั้น|Four of the crew are hiding in the market of a mud-brick town. The wreck still smokes, and both sides can see it
dustline|สมุดรหัสถูกถ่ายภาพแล้ว ลานจานกำลังหันหาดาวเทียม เหลือเวลาไม่ถึงชั่วโมงก่อนส่ง|The code book has been photographed. The dishes are turning toward a satellite, and in less than an hour the pictures go out
temple|ขบวนรถต้องผ่านใต้วิหารหินกลางทราย ใครอยู่บนบันไดสูงมองเห็นรถก่อนหนึ่งชั่วโมง|The convoy has to pass below a stone sanctuary in the sand. Whoever holds the high steps sees it an hour ahead
canyon|ถนนลงหุบเขามีสะพานแค่สองแห่ง รถคันที่ขนสมุดรหัสอยู่กลางขบวน|The road through the canyon has only two bridges. The truck with the code book is in the middle of the convoy
dustbore|รถเหลือสองคันและน้ำมันเกือบหมด แท่นขุดเจาะคือที่เติมสุดท้ายก่อนชายแดน|Two trucks are left and nearly out of fuel. The drilling rig is the last place to fill up before the border
flakridge|ปืนสี่กระบอกซ่อนในป่าบนสันเขา ต้องเงียบก่อนเก้าโมง เพราะตอนนั้นทะเลทรายจะเริ่มเคลื่อน|Four guns stand hidden in the forest on the ridge. They have to be silent by nine, when the desert begins to move
coldcut|กะดึกเพิ่งเริ่ม ไฟในโรงเย็นดับไปหนึ่งแถว และรถที่ไม่มีในตารางกำลังถอยเข้าท่า|The night shift has just begun. One row of lamps goes out, and a truck that is on no list is backing up to the dock
tempest|คลื่นข้ามกำแพงท่าแล้ว เสาเรดาร์หักไปครึ่งต้นแต่ยังส่งภาพ มีเรือลำหนึ่งแล่นเข้ามาทั้งที่ไม่มีใครควรออกทะเล|Waves come over the harbour wall. Half of the mast is broken but it still sends a picture: one boat is coming in when nobody should be at sea
lowtide|พายุพังผนังห้างที่จมน้ำมาหลายปี ชั้นที่ไม่เคยมีใครเข้าถึงเปิดออกแล้ว และจะถล่มอีกครั้งเมื่อไรก็ได้|The storm has broken the wall of a mall that has been under water for years. Floors nobody could reach are open, and may close again at any time
site09|หมู่บ้านจำลองที่มีหุ่นนั่งกินข้าวอยู่ในบ้านทุกหลัง ชิ้นส่วนที่ต้องการซ่อนอยู่ในตัวหุ่นสักตัว|A model village with dummies at dinner in every house. The part they want is inside one of them
fracture|โรงงานควรจะปิดไปนานแล้ว แต่สายพานยังเดิน และสินค้าไม่มีเครื่องหมายผู้ผลิต|The works should have closed long ago, yet the belts still run, and what they make carries no maker’s mark
wingfall|เครื่องบินลำหนึ่งในสุสานไม่มีทะเบียน ลำตัวถูกเชื่อมปิดจากข้างใน|One aircraft in the graveyard has no registration. Its hull was welded shut from inside
touchdown|แคปซูลตกนอกตาราง ห่างจากจุดนัดหกสิบกิโลเมตร ร่มยังพองอยู่ตอนทั้งสองฝ่ายมาถึง|The capsule came down off its schedule, sixty kilometres from the meeting point. Its parachute is still full when both sides arrive
orbit|ในแคปซูลมีพิกัดเดียว คือสถานี AURIGA ที่ถูกถอนชื่อจากบัญชีเมื่อห้าปีก่อน จากชานสถานีเห็นขีปนาวุธยิงใส่กันบนโลก แต่วิทยุภาคพื้นบอกว่าวันนี้ไม่มีอะไรเกิดขึ้น|The capsule held one set of coordinates: Station Auriga, struck from the register five years ago. From its platforms one sees missiles crossing the world below, yet every radio on the ground says that nothing is happening today
laststation|สถานีเสียการควบคุมและค่อย ๆ หมุน ศูนย์บัญชาการยังมีบันทึกว่าใครสั่งยิงแคปซูล กระจกเริ่มร้าวทีละบาน|The station has lost control and is slowly turning. Its command centre still holds the order that sent the capsule. The windows are beginning to crack
graveside|คำสั่งนั้นมาจากอู่ต่อยานที่ร้างไปแล้ว ยานลำหนึ่งในอู่แห้งยังต่อไม่เสร็จและไม่มีชื่อ|The order came from a shipyard that was given up. In its dry dock lies an unfinished ship without a name
ivyworks|ภาพถ่ายทางอากาศเห็นแค่หลังคาที่มีเถาวัลย์คลุม ต้องมีคนเข้าไปนับรถด้วยตาตัวเอง|From the air there are only roofs under ivy. Somebody has to go in and count the vehicles
snow|ด่านพรมแดนหมายเลขหกมีคนเฝ้าสิบสองคน ขบวนรถที่ขึ้นเขามามีสี่สิบคัน|Border post six has twelve defenders. The column coming up the mountain has forty vehicles
pineline|สองแนวสนามเพลาะในป่าสนห่างกันแค่ระยะขว้างระเบิด น้ำค้างแข็งแรกของปีทำให้ทุกก้าวมีเสียง|Two trenches in a pine forest, a grenade’s throw apart. The first hard frost of the year makes every step loud
deadcity|เมืองโรงงานที่ไม่มีใครอยู่แล้ว เข้าไปให้เสียงดังพอ เพื่อให้อีกฝ่ายดึงกำลังออกจากแม่น้ำ|A factory town where nobody lives any more. Go in loudly enough to draw the other side away from the river
burntborder|รถถังกำลังรอข้ามแม่น้ำ ระฆังโบสถ์ดังเองเพราะไฟไหม้หอ เมืองอิฐนี้คือทางลงน้ำทางเดียว|Tanks are waiting to cross the river. The church bell rings by itself because the tower is on fire. This brick town is the only way down to the water
grandcurve|รถไฟขนส่งจะเข้าสถานีตอนเที่ยง ใครคุมชานชาลาโค้งได้ก่อนจะกำหนดว่ารถไฟหยุดหรือผ่าน|The supply train is due at noon. Whoever holds the curved platforms decides whether it stops or passes
vernissage|ผู้ติดต่อจะยืนหน้าภาพที่ไม่มีชื่อในสูจิบัตร งานเปิดนิทรรศการมีแขกสองร้อยคน และครึ่งหนึ่งไม่ได้มาดูภาพ|The contact will stand before a painting that is not in the catalogue. Two hundred guests are at the opening, and half of them did not come for the pictures
ward|พยานคนเดียวที่เคยเห็นหน้าผู้นำเครือข่ายเพิ่งผ่าตัดเสร็จและยังย้ายไม่ได้ คืนนี้ตารางเวรพยาบาลถูกแก้|The only witness who has seen the head of the network has just had surgery and cannot be moved. Tonight somebody changed the nurses’ list
highterrace|คนเดินเอกสารลงจากหมู่บ้านทางบันไดหินที่มีหกร้อยขั้น เรือรออยู่ข้างล่าง|The courier is going down from the village by a stone stair of six hundred steps. A boat waits at the bottom
emberhouse|สำนักคราสเผาโรงแรมที่ใช้เป็นสำนักงาน แต่ตู้เซฟชั้นสามยังไม่ไหม้|The Eclipse Directorate has set fire to the hotel it used as an office. The safe on the third floor has not burned yet
midnight|23:59 คือคืนนี้ กลางจัตุรัสที่คนมานับถอยหลัง คนที่มาตามนัดจะถือสิ่งเดียวกับที่หายจาก ELVAS|23:59 is tonight, in a square where people have come to count down the year. Whoever keeps the appointment carries what went missing at Elvas
B:rst|ร้านอาหารปิดซ่อมมาสามเดือน แต่มีจดหมายมาส่งทุกเช้า และมีคนหยิบไปก่อนเที่ยง|The restaurant has been closed for repairs for three months, yet letters arrive every morning and are gone by noon
B:apt|กริ่งอันที่สามไม่มีชื่อ คนข้างในเปิดไฟไว้ทั้งคืนและไม่เคยออกมา|The third bell has no name. Whoever is inside keeps the light on all night and never comes out
B:ofc|พนักงานทำความสะอาดคนใหม่มีบัตรผ่านทุกชั้น สำนักงานว่างอยู่สองชั่วโมงก่อนเขากลับมา|The new cleaner has a pass for every floor. The office stands empty for two hours before he returns
B:hse|บ้านหลังสุดท้ายในรายชื่อ กุญแจสำรองอยู่ใต้กระถาง เหมือนมีคนอยากให้เข้า|The last house on the list. The spare key is under a flower pot, as if somebody wanted them to come in
floodline|สถานีสายสี่ถูกน้ำท่วมทิ้งไว้ รถไฟขบวนสุดท้ายยังจอดอยู่ ในตู้ที่สามมีกระเป๋าที่มีเครื่องหมายเดียวกับในตาราง|The line 4 station was left to the water with its last train still standing. In the third car lies a bag with the mark from the timetable
pressure|ของชิ้นที่สองอยู่ก้นบ่อ แต่ SHADOW COMPANY กำลังจะปล่อยน้ำออกทั้งบ่อเพื่อเอามัน และทั้งเมืองจะไม่มีน้ำใช้|The second item lies at the bottom of a basin. To get it, Shadow Company is about to drain them all, and the city would have no water
undertow|รีสอร์ตปิดฤดูแล้ว เหลือแขกคนเดียวที่จ่ายเงินสดและขอห้องติดถ้ำใต้บาร์|The resort is closed for the season. One guest remains, who paid in cash and asked for a room by the grotto
deepsignal|มีคนต่อสายดักข้อมูลจากเคเบิลใต้ทะเลมาที่สถานีวิจัย นักวิทยาศาสตร์คิดว่าเป็นเครื่องวัดของพวกเขาเอง|Somebody has run a tap from the sea cable into the research station. The scientists thought it was one of their own instruments
highwater|น้ำท่วมถึงชั้นสองของตึกแถว ที่อยู่สุดท้ายอยู่เหนือน้ำแค่หนึ่งเมตร และน้ำจะลดคืนนี้|The water has reached the upper floors of the shophouses. The last address is a metre above it, and it falls tonight
steelframe|วันหยุดยาวทำให้ไซต์ก่อสร้างว่าง นั่งร้านสองฝั่งคือทางขึ้นทางเดียวที่ไม่ผ่านลิฟต์ที่มีกล้อง|A long holiday has emptied the site. The scaffolds on both sides are the only way up that avoids the lift with its camera
yule|ร้านค้ายังเปิดไฟอยู่ คนหลบหลังซุ้มขนม ประตูเมืองแคบและต้องใช้เวลากว่าทุกคนจะออกหมด|The stalls are still lit and people hide behind them. The town gate is narrow, and it takes time to get everybody out
aurelia|เสียงวิทยุมาจากห้องอาหารกัปตัน โต๊ะยังจัดไว้สำหรับหกคน แต่ไม่มีใครอยู่|The call came from the captain’s dining room. The table is still laid for six, and nobody is there
aftershock|เครื่องเก็บข้อมูลอยู่ชั้นสามของตึก บันไดยังใช้ได้ อาฟเตอร์ช็อกครั้งต่อไปจะเป็นครั้งสุดท้ายของตึกนี้|The drives are on the third floor. The stairs still hold. The next aftershock will be this tower’s last
cinder|ไฟยังลามอยู่รอบป่า ซากรถถังกับเครื่องบินมาจากพิพิธภัณฑ์กลางแจ้งที่ไหม้ไปแล้ว รอยเท้าใหม่ลงไปในคูที่ไม่มีใครเดินมาร้อยปี|The fire still runs round the wood. The tank and the aircraft belong to an open-air museum that has burnt down. Fresh footprints lead into a trench where nobody has walked for a hundred years
etoile|ตำรวจกั้นวงเวียนตั้งแต่เช้า รถที่ขนหีบยังอยู่ข้างใน จอดปนอยู่กับรถอีกหลายสิบคัน และมีคนอยู่บนนั่งร้านของประตูชัย|The police closed the circus this morning. The car with the chest is still inside, among dozens of others, and somebody is up on the scaffold of the arch
sandhouse|เมืองนี้ไม่มีใครอยู่มาเจ็ดสิบปี แต่มีรอยรถใหม่บนเนินทราย และหน้าต่างชั้นสองบานหนึ่งเพิ่งถูกกวาดทรายออก|Nobody has lived here for seventy years, yet there are fresh tyre marks on the dune, and one upper window has just been swept clear
tulou|บ้านหลังนี้เคยมีแปดสิบครอบครัว ตอนนี้เหลือไว้ให้นักท่องเที่ยวดู วันนี้ปิดซ่อม แต่ไม่มีช่างมาสักคน|Eighty families once lived in this house. Now it is kept for visitors. Today it is closed for repairs, and not one workman has come
icebound|เรือตัดน้ำแข็งลำนี้ติดอยู่ที่ท่าตั้งแต่เดือนตุลาคม ลูกเรือกลับบ้านไปแล้ว แต่ปล่องยังมีควัน|The icebreaker has been stuck at its berth since October. Its crew went home, yet the funnel still smokes
ashfall|ภูเขาไฟพ่นเถ้ามาสองวัน หมู่บ้านอพยพหมดแล้ว มีรถบรรทุกคันเดียวที่วิ่งสวนขึ้นไปหาโรงน้ำตาลเก่า|The volcano has thrown ash for two days and the villages are empty. One lorry drove the other way, up to the old sugar mill
whiteout|เครื่องบินเที่ยวสุดท้ายออกในหกชั่วโมง ในคลังแกนน้ำแข็งมีกล่องหนึ่งที่อุณหภูมิไม่เท่ากล่องอื่น|The last aircraft leaves in six hours. Among the ice cores in the store lies one box with a temperature of its own
rotunda|หอจดหมายเหตุปิดหนึ่งวันเพราะไฟตก ใบเบิกแฟ้มใบสุดท้ายก่อนไฟดับไม่มีลายเซ็น|The hall is closed for a day after a power failure. The last request slip before the lights went out carries no signature
crosstown|ผู้เช่าห้องใต้หลังคารู้ตัวแล้ว เขาไปได้ทั้งทางดาดฟ้า ทางถนน และทางรถไฟใต้ดิน และมีคนมารับเขาทั้งสามทาง|The tenant of the top floor knows. He can leave over the roofs, by the street or by the subway, and people are waiting for him on all three
timessquare|จอทั้งลานรับสัญญาณจากห้องเดียว คืนนี้จะมีคนส่งรายชื่อเก้าที่อยู่ขึ้นจอพร้อมกัน เพื่อเตือนทุกคนในรายชื่อ|All screens of the square are fed from one room. Tonight somebody will put the nine addresses on every one of them, to warn everybody on the list
piccadilly|สัญญาเช่าทั้งเก้าแห่งเซ็นที่โต๊ะเดียวกันในโรงแรมริมวงเวียน เจ้าของลายเซ็นมาถึงลอนดอนเช้านี้ และทุกถนนรอบวงถูกปิดแล้ว|All nine leases were signed at one table in the hotel on the circus. The one who signed arrived in London this morning, and every road round it is closed`;
  const O = {}, M = {}; for (const l of OP.trim().split('\n')) { const [id, w, th, en] = l.split('|'); (O[id] ||= {})[w] = [th, en]; } for (const l of MIS.trim().split('\n')) { const [k, th, en] = l.split('|'); M[k] = [th, en]; }
  window.RLMBRIEF = { op: (id) => O[id] || null, /* the same mission can be played on two maps */ mission: (k) => { if (M[k]) return M[k]; const R = window.RLMOPS, m = R && R.mission(k), o = m && R.keysOf(m.missionId).find((q) => M[q]); return o ? M[o] : null; }, /* what is missing or belongs to nothing */ audit() { const R = window.RLMOPS, bad = []; for (const id in R.OP) for (const w of ['now', 'a', 'b', 'risk']) if (!O[id] || !O[id][w] || O[id][w].length !== 2 || !O[id][w].every(Boolean)) bad.push(id + ' ' + w); for (const k in R.MIS) { const q = window.RLMBRIEF.mission(k); if (!q || !q.every(Boolean)) bad.push(k); } for (const id in O) if (!R.OP[id]) bad.push('no operation ' + id); for (const k in M) if (!R.MIS[k]) bad.push('no mission ' + k); return bad; } };
})();
