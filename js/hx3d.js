
/* P3BEGIN */
/* ===== he.exe part 2 · 3D acts 3–5 (three.js, lazy) ===== */
const P3={busy:0};
function p3Load(){if(window.THREE)return Promise.resolve(true);if(P3.ld)return P3.ld;P3.ld=new Promise(r=>{const SRC=['https://cdn.jsdelivr.net/npm/three@0.149.0/build/three.min.js','https://unpkg.com/three@0.149.0/build/three.min.js'];let i=0;const t=()=>{if(i>=SRC.length){P3.ld=null;return r(false)}const s=document.createElement('script');s.src=SRC[i++];s.integrity='sha384-RRHfJ6w1mTlKUBMYT/hvnRiOzEB/vyRV3DrQOseb6oYfvaZSfdd0byS4bHps0k2R';s.crossOrigin='anonymous';s.onload=()=>r(!!window.THREE);s.onerror=()=>{s.remove();t()};document.head.appendChild(s)};t();setTimeout(()=>r(!!window.THREE),25000)});return P3.ld}
function p3GL(){try{const c=document.createElement('canvas');return !!(c.getContext('webgl')||c.getContext('experimental-webgl'))}catch(e){return false}}
async function p3Ok(){if(!p3GL())return false;return await p3Load()}
const p3W=ms=>new Promise(r=>setTimeout(r,ms));
const p3E=t=>t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2;
function p3Tw(st,ms,fn){return new Promise(r=>{let t=0;const f=dt=>{t+=dt*1000;const k=Math.min(1,t/ms);fn(p3E(k),k);if(k>=1){st.upd.splice(st.upd.indexOf(f),1);r()}};st.upd.push(f)})}
(function(){const c=document.createElement('style');c.textContent=`
.p3{position:fixed;inset:0;z-index:100010;background:#000;overflow:hidden;touch-action:none;user-select:none;-webkit-user-select:none;font:500 15px/1.6 ui-monospace,Menlo,monospace;color:#e7e5e4}
.p3 canvas.gl{position:absolute;inset:0;width:100%;height:100%;display:block}
.p3-fade{position:absolute;inset:0;background:#000;pointer-events:none;opacity:1;transition:opacity .9s}
.p3-cap{position:absolute;left:0;right:0;bottom:22%;padding:0 26px;text-align:center;pointer-events:none;text-shadow:0 2px 8px #000,0 0 2px #000}
.p3-cap p{margin:0 auto 6px;max-width:340px;white-space:pre-wrap}.p3-cap .q{color:#a8a29e;font-size:13px}
.p3-hud{position:absolute;top:calc(env(safe-area-inset-top,0px) + 12px);left:12px;right:12px;display:flex;justify-content:space-between;gap:8px;pointer-events:none;font-size:13px;color:#d6d3d1;text-shadow:0 1px 4px #000}
.p3-ui{position:absolute;left:0;right:0;bottom:calc(env(safe-area-inset-bottom,0px) + 18px);display:flex;flex-wrap:wrap;justify-content:center;gap:10px;padding:0 14px}
.p3-ui button{padding:12px 18px;border-radius:12px;border:1px solid #57534e;background:rgba(28,25,23,.92);color:#f5f5f4;font:inherit;touch-action:none}
.p3-ui button.big{padding:16px 26px;font-size:16px}
.p3-held{position:absolute;right:14px;bottom:calc(env(safe-area-inset-bottom,0px) + 84px);width:64px;height:80px;border-radius:8px;overflow:hidden;border:2px solid #f5f0e6;box-shadow:0 6px 18px #000;transform:rotate(4deg)}
.p3-held img{width:100%;height:100%;object-fit:cover;object-position:50% 18%;filter:grayscale(.5)}
.p3-ring{--p:0;width:86px;height:86px;border-radius:50%;background:conic-gradient(#e7e5e4 calc(var(--p)*1%),#292524 0);display:grid;place-items:center}
.p3-ring span{width:72px;height:72px;border-radius:50%;background:#0c0a09;display:grid;place-items:center;font-size:13px}
.p3-shake{animation:p3sh .4s}@keyframes p3sh{20%{transform:translate(6px,-4px)}40%{transform:translate(-7px,3px)}60%{transform:translate(4px,5px)}80%{transform:translate(-3px,-2px)}}
.p3-fx{position:absolute;inset:0;pointer-events:none}
.p3-cred{position:absolute;inset:0;overflow:hidden;pointer-events:none;text-align:center;color:#e7e5e4}
.p3-cred div{position:absolute;left:0;right:0;top:100%;animation:p3cr linear forwards}
.p3-cred p{margin:0 0 10px;font-size:14px}.p3-cred h3{margin:30px 0 14px;font-size:20px;letter-spacing:.2em}
@keyframes p3cr{to{transform:translateY(calc(-100% - 100vh))}}
.p3-gift{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:min(300px,82vw);padding:18px;border-radius:18px;background:#0c0a09;border:1px solid #57534e;text-align:center;box-shadow:0 20px 60px #000}
.p3-gift img{width:120px;height:150px;object-fit:cover;object-position:50% 18%;border-radius:10px;border:2px solid #f5f0e6}
.p3-gift b{display:block;font-size:17px;margin:10px 0 4px}.p3-gift small{display:block;color:#a8a29e}
.p3-gift .st{display:flex;justify-content:center;gap:6px;margin:8px 0;font-size:12px}.p3-gift .st i{font-style:normal;padding:2px 6px;border-radius:6px;background:#292524}
.p3-fight{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:flex-start;padding-top:calc(env(safe-area-inset-top,0px) + 10px);background:rgba(0,0,0,.55)}
.p3-bar{display:flex;gap:4px;min-height:44px;margin:6px 0;font:700 24px ui-monospace,monospace;letter-spacing:.06em}
.p3-bar span{min-width:22px;text-align:center;border-bottom:2px solid #57534e;color:#57534e}.p3-bar span.on{color:#f5f5f4;border-color:#f5f5f4}
.p3-bar button{min-width:30px;padding:0 4px;border:none;border-bottom:2px solid #ef4444;background:none;color:#ef4444;font:inherit}
.p3-hp{width:min(360px,90vw);height:8px;border-radius:4px;background:#292524;overflow:hidden}.p3-hp i{display:block;height:100%;background:#e7e5e4;transition:width .2s}
.p3-fight canvas{width:min(360px,92vw);aspect-ratio:1;border-radius:14px;background:#0a0908;margin-top:8px;touch-action:none}
.p3-fb{display:flex;gap:10px;margin-top:10px}.p3-fb button{padding:14px 20px;border-radius:14px;border:1px solid #57534e;background:#1c1917;color:#f5f5f4;font:600 15px ui-monospace,monospace;touch-action:none}
.p3-fb button:disabled{opacity:.4}
.p2blank .photo{outline:3px solid #f5f0e6;outline-offset:-6px}
.p2blank-t{display:inline-block;margin-top:4px;padding:1px 8px;border-radius:99px;background:#f5f0e6;color:#1c1917;font-size:11px;font-weight:600;letter-spacing:.05em}
.p2u .tag{background:#0c0a09!important;color:#f5f5f4!important}
@media (prefers-reduced-motion:reduce){.p3-cred div{animation-duration:1s!important}}`;document.head.appendChild(c)})();
function p3Stage(o2={}){const o=document.createElement('div');o.className='p3';o.innerHTML='<canvas class="gl"></canvas><div class="p3-fx"></div><div class="p3-hud"><span class="l"></span><span class="r"></span></div><div class="p3-cap"></div><div class="p3-ui"></div><div class="p3-fade"></div>';document.body.appendChild(o);
 const cv=o.querySelector('canvas'),R=new THREE.WebGLRenderer({canvas:cv,antialias:true,powerPreference:'high-performance'});R.setPixelRatio(Math.min(2,devicePixelRatio||1));R.outputEncoding=THREE.sRGBEncoding;
 const S=new THREE.Scene();S.background=new THREE.Color(o2.bg??0x020203);S.fog=new THREE.FogExp2(o2.bg??0x020203,o2.fog??.09);
 const C=new THREE.PerspectiveCamera(o2.fov||68,1,.05,200);C.rotation.order='YXZ';S.add(C);
 const st={o,cv,R,S,C,t:0,upd:[],dead:false,cap:o.querySelector('.p3-cap'),ui:o.querySelector('.p3-ui'),hl:o.querySelector('.p3-hud .l'),hr:o.querySelector('.p3-hud .r'),fade:o.querySelector('.p3-fade'),fx:o.querySelector('.p3-fx'),yaw:0,pitch:0,shk:0};
 const rs=()=>{const w=innerWidth,h=innerHeight;R.setSize(w,h,false);C.aspect=w/h;C.fov=(o2.fov||68)*(w<h?1.12:1);C.updateProjectionMatrix()};rs();addEventListener('resize',rs);st.rs=rs;
 let last=performance.now();const loop=now=>{if(st.dead)return;const dt=Math.max(0,Math.min(.05,(now-last)/1000));last=now;st.t+=dt;for(const f of st.upd.slice())f(dt,st.t);
  if(st.look!==false){C.rotation.y=st.yaw;C.rotation.x=st.pitch}if(st.shk>0){st.shk=Math.max(0,st.shk-dt);C.rotation.z=(Math.random()-.5)*st.shk*.15}else C.rotation.z=0;R.render(S,C);requestAnimationFrame(loop)};requestAnimationFrame(loop);
 st.end=()=>{if(st.dead)return;st.dead=true;removeEventListener('resize',rs);try{S.traverse(m=>{if(m.geometry)m.geometry.dispose();if(m.material){[].concat(m.material).forEach(x=>{if(x.map)x.map.dispose();x.dispose()})}});R.dispose()}catch(e){}o.remove()};
 return st}
function p3Fade(st,v,ms=900){st.fade.style.transitionDuration=ms+'ms';st.fade.style.opacity=v;return p3W(ms)}
async function p3Cap(st,lines,hold=1600){st.cap.innerHTML='';const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;for(const l of [].concat(lines)){const p=document.createElement('p');const t=l.t||l;if(l.q)p.className='q';st.cap.appendChild(p);if(RM){p.textContent=t}else{for(let i=0;i<=t.length;i++){if(st.dead)return;p.textContent=t.slice(0,i);await p3W(34)}}await p3W(380)}await p3W(hold);}
function p3CapClr(st){st.cap.innerHTML=''}
function p3Btns(st,bs){return new Promise(r=>{st.ui.innerHTML='';bs.forEach(([lab,v,cls])=>{const b=document.createElement('button');b.type='button';b.textContent=lab;if(cls)b.className=cls;b.onclick=e=>{e.stopPropagation();st.ui.innerHTML='';r(v)};st.ui.appendChild(b)})})}
const P3TX={};function p3Tex(src){if(P3TX[src]&&P3TX[src].image)return P3TX[src];const t=new THREE.TextureLoader().load(src);t.encoding=THREE.sRGBEncoding;P3TX[src]=t;return t}
function p3TxtTex(txt,o={}){const c=document.createElement('canvas');c.width=o.w||256;c.height=o.h||64;const x=c.getContext('2d');x.fillStyle=o.bg||'#d6cfc2';x.fillRect(0,0,c.width,c.height);x.fillStyle=o.fg||'#3b3530';x.font=`${o.wt||600} ${o.sz||30}px Kanit, sans-serif`;x.textAlign='center';x.textBaseline='middle';if(o.blur)x.filter=`blur(${o.blur}px)`;x.fillText(txt,c.width/2,c.height/2+2);const t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;return t}
function p3Drag(st,fn,skip){let p=null;st.cv.addEventListener('pointerdown',e=>{if(skip&&skip(e))return;p={x:e.clientX,y:e.clientY,id:e.pointerId,mv:0}});st.o.addEventListener('pointermove',e=>{if(!p||e.pointerId!==p.id||st.dead)return;const dx=e.clientX-p.x,dy=e.clientY-p.y;p.mv+=Math.abs(dx)+Math.abs(dy);p.x=e.clientX;p.y=e.clientY;fn(dx,dy)});const up=e=>{if(!p||e.pointerId!==p.id)return;const q=p;p=null;if(q.mv<10&&st.onTap&&!st.dead)st.onTap(e.clientX,e.clientY)};st.o.addEventListener('pointerup',up);st.o.addEventListener('pointercancel',()=>p=null)}
function p3Pick(st,x,y,objs){const r=st.cv.getBoundingClientRect(),v=new THREE.Vector2((x-r.left)/r.width*2-1,-(y-r.top)/r.height*2+1),rc=new THREE.Raycaster();rc.setFromCamera(v,st.C);const h=rc.intersectObjects(objs,true);return h[0]||null}
function p3Say(t,o={}){try{const u=new SpeechSynthesisUtterance(t);u.lang=o.lang||'en-US';u.rate=o.rate||.8;u.pitch=o.pitch??.8;speechSynthesis.speak(u)}catch(e){}}
function p3Noise(dur=.6,vol=.25,f=800){const c=p2Ctx();if(!c)return;try{const n=c.createBuffer(1,c.sampleRate*dur,c.sampleRate),d=n.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=(Math.random()*2-1)*(1-i/d.length);const s=c.createBufferSource(),bf=c.createBiquadFilter(),g=c.createGain();bf.type='bandpass';bf.frequency.value=f;bf.Q.value=3;g.gain.value=vol;s.buffer=n;s.connect(bf).connect(g).connect(c.destination);s.start()}catch(e){}}
function p3Creak(){const c=p2Ctx();if(!c)return;try{const o=c.createOscillator(),g=c.createGain();o.type='sawtooth';o.frequency.setValueAtTime(180,c.currentTime);o.frequency.linearRampToValueAtTime(90,c.currentTime+1.1);g.gain.setValueAtTime(.0001,c.currentTime);g.gain.exponentialRampToValueAtTime(.05,c.currentTime+.1);g.gain.exponentialRampToValueAtTime(.0001,c.currentTime+1.2);const bf=c.createBiquadFilter();bf.type='lowpass';bf.frequency.value=700;o.connect(bf).connect(g).connect(c.destination);o.start();o.stop(c.currentTime+1.25)}catch(e){}}
function p3Dust(S,n,box,col=0xfff3d6){const g=new THREE.BufferGeometry(),a=new Float32Array(n*3);for(let i=0;i<n;i++){a[i*3]=box[0]+Math.random()*box[3];a[i*3+1]=box[1]+Math.random()*box[4];a[i*3+2]=box[2]+Math.random()*box[5]}g.setAttribute('position',new THREE.BufferAttribute(a,3));const m=new THREE.PointsMaterial({color:col,size:.025,transparent:true,opacity:.55,depthWrite:false});const P=new THREE.Points(g,m);S.add(P);return {P,a,g,box,step(dt,t){for(let i=0;i<n;i++){a[i*3+1]-=dt*.04;a[i*3]+=Math.sin(t*.3+i)*dt*.02;if(a[i*3+1]<box[1])a[i*3+1]=box[1]+box[4]}g.attributes.position.needsUpdate=true}}}
const P3MT={};function p3MaskTex(src){if(P3MT[src])return P3MT[src];const c=document.createElement('canvas');c.width=192;c.height=240;const x=c.getContext('2d');const t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;P3MT[src]=t;
 const paint=im=>{x.fillStyle='#e9e2d5';x.fillRect(0,0,192,240);x.save();x.beginPath();x.ellipse(96,116,80,104,0,0,Math.PI*2);x.clip();if(im){const w=im.naturalWidth,h=im.naturalHeight,sw=w*.62,sh=sw*1.3,sx=(w-sw)/2,sy=h*.03;x.filter='grayscale(.55) contrast(1.15) brightness(1.05)';x.drawImage(im,sx,sy,sw,Math.min(sh,h-sy),12,12,168,216);x.filter='none'}x.restore();
  x.strokeStyle='rgba(60,50,40,.35)';x.lineWidth=3;x.beginPath();x.ellipse(96,116,80,104,0,0,Math.PI*2);x.stroke();x.fillStyle='#3b3530';[[22,112],[170,112]].forEach(([a,b])=>{x.beginPath();x.arc(a,b,3.5,0,7);x.fill()});
  const g=x.createLinearGradient(0,0,192,240);g.addColorStop(0,'rgba(255,255,255,.12)');g.addColorStop(1,'rgba(0,0,0,.18)');x.fillStyle=g;x.fillRect(0,0,192,240);t.needsUpdate=true};
 paint(null);if(src){const im=new Image();im.onload=()=>paint(im);im.src=src}return t}
function p3Mask(img,o={}){const G=new THREE.Group();const w=o.w||.42,h=o.h||.52;const geo=new THREE.PlaneGeometry(w,h,6,6);const pos=geo.attributes.position;for(let i=0;i<pos.count;i++){const x=pos.getX(i);pos.setZ(i,-Math.pow(x/w*2,2)*.06)}geo.computeVertexNormals();
 const fm=new THREE.MeshStandardMaterial({map:p3MaskTex(img||''),color:o.col??0xd0c9bd,transparent:false,roughness:.85,side:THREE.FrontSide});const bm=new THREE.MeshStandardMaterial({color:0xcfc6b6,roughness:1,side:THREE.FrontSide});
 const f=new THREE.Mesh(geo,fm),b=new THREE.Mesh(geo,bm);b.rotation.y=Math.PI;G.add(f,b);G.userData={f,b,fm};return G}
function p3Gift(st,html,btn='continue'){return new Promise(r=>{const d=document.createElement('div');d.className='p3-gift';d.innerHTML=html;const b=document.createElement('button');b.type='button';b.textContent=btn;b.style.cssText='margin-top:12px;padding:11px 18px;border-radius:10px;border:1px solid #57534e;background:#1c1917;color:#f5f5f4;font:inherit';b.onclick=()=>{d.remove();r()};d.appendChild(b);st.o.appendChild(d)})}
function p3Esc(s){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}

/* ---------- ACT 3 · The Storage Room (3D) ---------- */
async function p3Act3(){const s0=p2Masks(),st=p3Stage({fog:.07}),{S,C}=st,L=PEOPLE.filter(p=>!p.npc),N=L.length,me=p2Me();
 P3.st=st;S.add(new THREE.AmbientLight(0x30303c,.14));
 const spot=new THREE.SpotLight(0xffeed2,2.4,14,Math.PI/5.2,.55,1.1);spot.position.set(0,4,-.2);spot.target.position.set(0,0,-1.7);S.add(spot,spot.target);
 const fill=new THREE.PointLight(0x7080b0,.28,9,1.6);fill.position.set(0,2.6,.5);S.add(fill);
 const RAD=4.4,wall=new THREE.Mesh(new THREE.CylinderGeometry(RAD+.2,RAD+.2,4.2,64,1,true),new THREE.MeshStandardMaterial({color:0x1c1915,roughness:.95,side:THREE.BackSide}));wall.position.y=2.1;S.add(wall);
 const fl=new THREE.Mesh(new THREE.CircleGeometry(RAD+.2,48),new THREE.MeshStandardMaterial({color:0x17130f,roughness:1}));fl.rotation.x=-Math.PI/2;S.add(fl);
 const ce=fl.clone();ce.rotation.x=Math.PI/2;ce.position.y=4.2;S.add(ce);
 const door=new THREE.Mesh(new THREE.PlaneGeometry(1,2.1),new THREE.MeshStandardMaterial({color:0x3a2a1e,roughness:.9}));const hinge=new THREE.Group();hinge.position.set(-.5,1.05,RAD+.12);door.position.x=.5;door.rotation.y=Math.PI;hinge.add(door);S.add(hinge);
 const gap=new THREE.Mesh(new THREE.PlaneGeometry(1,2.1),new THREE.MeshBasicMaterial({color:0x7a6a50}));gap.position.set(0,1.05,RAD+.18);gap.rotation.y=Math.PI;S.add(gap);
 const beam=new THREE.Mesh(new THREE.ConeGeometry(1.35,4,40,1,true),new THREE.MeshBasicMaterial({color:0xfff1cf,transparent:true,opacity:.055,depthWrite:false,blending:THREE.AdditiveBlending,side:THREE.DoubleSide}));beam.position.set(0,2,-1.6);S.add(beam);
 const dust=p3Dust(S,200,[-1.2,0,-2.9,2.4,4,1.9]);dust.P.material.size=.012;st.upd.push((dt,t)=>dust.step(dt,t));
 /* slots on the wall: two rows, a gap for the door */
 const tot=N+1,top=Math.ceil(tot/2),slots=[],hook=new THREE.MeshStandardMaterial({color:0x8a8478,metalness:.7,roughness:.4});
 for(let k=0;k<tot;k++){const row=k<top?0:1,j=row?k-top:k,cnt=row?tot-top:top,a=-Math.PI+.42+(j+(row?.5:0))/cnt*(Math.PI*2-.84),y=row?1.35:2.25;
  const x=Math.sin(a)*RAD,z=-Math.cos(a)*RAD;const pv=new THREE.Group();pv.position.set(x,y,z);pv.lookAt(0,y,0);S.add(pv);
  const hk=new THREE.Mesh(new THREE.TorusGeometry(.045,.012,6,12,Math.PI),hook);hk.position.set(0,.02,.05);hk.rotation.z=Math.PI;pv.add(hk);
  const p=k<N?L[k]:null;const tag=new THREE.Mesh(new THREE.PlaneGeometry(.36,.09),new THREE.MeshStandardMaterial({map:p3TxtTex(p?nm1(p.name):'—',{blur:p?.6:0,sz:28}),roughness:1,color:0x9c958a}));tag.position.set(0,-.62,.02);pv.add(tag);
  const sw=new THREE.Group();pv.add(sw);const hit=new THREE.Mesh(new THREE.BoxGeometry(.55,.85,.3),new THREE.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}));hit.position.set(0,-.3,.1);hit.userData.k=k;pv.add(hit);
  slots.push({k,p,pv,sw,hit,a,mask:null})}
 const hang=(sl,img)=>{const m=p3Mask(img);m.position.set(0,-.3,.03);m.rotation.y=Math.PI;sl.sw.add(m);sl.mask=m;sl.sw.rotation.z=(Math.random()-.5)*.12;return m};
 const floorIds=new Set(s0.m3||[]);slots.forEach(sl=>{if(sl.p&&!floorIds.has(sl.p.i))hang(sl,sl.p.img)});
 /* floor masks */
 const fms=[];[...floorIds].forEach((i,n)=>{const p=RGP[i];if(!p)return;const m=p3Mask(p.img,{col:0xd8d0c4});const a=-.9+n*.45;m.position.set(Math.sin(a)*1.6,.012,-Math.cos(a)*1.6-.3);m.rotation.set(-Math.PI/2,0,(Math.random()-.5)*1.2);m.userData.pi=i;S.add(m);fms.push(m)});
 /* swing + idle life */
 const swing=[];st.upd.push((dt,t)=>{if(st.dark){spot.intensity=0;beam.material.opacity=0;return}swing.forEach(o=>{o.t+=dt;o.sl.sw.rotation.z=Math.sin(o.t*4.2)*.32*Math.exp(-o.t*.9)});spot.intensity=st.flick>0?(Math.random()<.5?.2:2.4):2.4;if(st.flick>0)st.flick-=dt;beam.material.opacity=spot.intensity/2.4*.055});
 /* look */
 p3Drag(st,(dx,dy)=>{if(st.lock)return;st.yaw-=dx*.0055;st.pitch=Math.max(-.95,Math.min(.5,st.pitch-dy*.004))});
 /* intro */
 C.position.set(0,1.55,RAD-.4);st.yaw=0;st.pitch=-.05;st.lock=1;p3Creak();
 hinge.rotation.y=0;p3Tw(st,2200,k=>hinge.rotation.y=-k*1.4);await p3Fade(st,0,1400);
 p3Tw(st,4200,k=>C.position.z=(RAD-.4)*(1-k));await p3Cap(st,['a room behind the dorm.','nobody remembers having the key.'],900);
 await p3Cap(st,[`${hxN()} hooks. one mask for everyone.`,{t:'every mask is turned to the wall.',q:1}],1100);p3CapClr(st);await p3Tw(st,900,k=>st.pitch=-.05-.4*k);
 st.dbg={fms,slots};st.lock=0;let done=0,held=null;const total=fms.length;const hud=()=>{st.hl.textContent=`🎭 ${done}/${total}`;st.hr.textContent=held?'tap its hook':'swipe to look · tap a mask'};hud();
 const heldEl=document.createElement('div');heldEl.className='p3-held';heldEl.hidden=true;heldEl.innerHTML='<img alt="">';st.o.appendChild(heldEl);
 if(!total){await p3Cap(st,['the floor is empty.'],800)}
 await new Promise(res=>{if(!total)return res();st.onTap=(x,y)=>{if(st.lock)return;
   const f=p3Pick(st,x,y,fms.filter(m=>m.parent===S));if(f){let m=f.object;while(m.parent&&m.parent!==S)m=m.parent;if(held)S.add(held);held=m;S.remove(m);heldEl.hidden=false;heldEl.querySelector('img').src=RGP[m.userData.pi].img;p3Noise(.25,.12,2400);hud();return}
   if(!held)return;const h=p3Pick(st,x,y,slots.map(s=>s.hit));if(!h)return;const sl=slots[h.object.userData.k];
   if(sl.p&&sl.p.i===held.userData.pi&&!sl.mask){const m=hang(sl,sl.p.img);m.scale.setScalar(.01);p3Tw(st,260,k=>m.scale.setScalar(k));swing.push({sl,t:0});p3Noise(.3,.18,1600);held=null;heldEl.hidden=true;done++;
     const fw=st.yaw;slots.forEach(o=>{if(!o.mask||o===sl)return;let d=Math.atan2(Math.sin(-o.a-fw),Math.cos(-o.a-fw));if(Math.abs(d)>2.2&&Math.random()<.5)o.sw.rotation.y+=.45});
     hud();if(done===1)p3Cap(st,['it was printed from a card photo.','you hang it back up.'],600).then(()=>p3CapClr(st));if(done>=total)res();return}
   st.flick=.45;st.shk=.25;p3Noise(.4,.2,300);if(sl.mask){const m=sl.mask;p3Tw(st,500,(k,r)=>{m.scale.y=1-Math.sin(r*Math.PI)*.45;m.rotation.z=Math.sin(r*Math.PI*4)*.2})}st.hr.textContent="it doesn't fit.";setTimeout(hud,1200)}});
 st.onTap=null;st.hr.textContent='';await p3W(500);st.flick=.8;p2Knock();
 /* your mask */
 const mine=p3Mask(me&&me.img,{col:0xe6ded2});mine.position.set(0,.012,-1.3);mine.rotation.set(-Math.PI/2,0,.3);S.add(mine);st.dbg.mine=mine;
 st.lock=1;await p3Tw(st,900,k=>{st.yaw=st.yaw*(1-k);st.pitch=-.05+(-.75+.05)*k});st.lock=0;
 await p3Cap(st,['one more mask is on the floor.',{t:'it has your face.',q:1}],400);st.hr.textContent='tap it';
 await new Promise(res=>{st.onTap=(x,y)=>{if(p3Pick(st,x,y,[mine])){st.onTap=null;res()}}});
 S.remove(mine);heldEl.hidden=false;heldEl.querySelector('img').src=me&&me.img||'';st.hr.textContent='';
 await p3Cap(st,['if every mask goes back on its hook…',{t:"…there's nothing left for him to wear.",q:1}],300);
 const v=await p3Btns(st,[['hang it on the empty hook','h'],['keep it in your pocket','k']]);p3CapClr(st);const S2=p2S();S2.kept=v==='k'?1:0;S2.m3=[];S2.r3=5;p2W(S2);
 if(v==='h'){const sl=slots[N];st.lock=1;const y0=st.yaw,ty=-sl.a;await p3Tw(st,1300,k=>{st.yaw=y0+Math.atan2(Math.sin(ty-y0),Math.cos(ty-y0))*k;st.pitch=-.75*(1-k)+.0*k});heldEl.hidden=true;const m=hang(sl,me&&me.img);swing.push({sl,t:0});p3Noise(.3,.18,1600);await p3Cap(st,['the empty hook takes it.',{t:'it fits.',q:1}],600)}
 else{heldEl.style.transition='transform .6s,opacity .6s';heldEl.style.transform='translateY(80px) rotate(20deg)';heldEl.style.opacity='0';await p3Cap(st,['you fold it into your pocket.',{t:'the empty hook stays empty.',q:1}],600)}
 p3CapClr(st);
 /* outro: turn to leave, every mask turns */
 st.lock=1;await p3Cap(st,['time to go.'],300);p3CapClr(st);const y1=st.yaw,dy1=Math.atan2(Math.sin(Math.PI-y1),Math.cos(Math.PI-y1)),p1=st.pitch;await p3Tw(st,2000,k=>{st.yaw=y1+dy1*k;st.pitch=p1*(1-k)});
 slots.forEach(o=>{if(o.mask){o.sw.rotation.y=Math.PI;o.sw.rotation.z=0;o.mask.rotation.x=-.12}});p3Noise(.8,.1,500);await p3W(1300);
 const y2=st.yaw;await p3Tw(st,550,k=>st.yaw=y2-Math.PI*k);st.shk=.3;await p3W(1600);
 st.dark=1;beam.visible=false;fill.intensity=0;await p3W(900);p2Knock();await p3W(700);
 await p3Fade(st,1,400);st.end();P3.st=null;
 await p2Say([v==='h'?'every hook is full now.':'one hook is still empty.','somewhere down the hall,',{t:'someone knocks back.',q:1}]);p2Solve(3)}

/* ---------- ACT 4 · The Knock (3D hallway, silhouettes only) ---------- */
const P3_MEM=[
 {c:['roll call.','he answered "here."',{t:'nobody wrote it down.',q:1}]},
 {c:['the cafeteria.','an empty seat next to him.',{t:'it stayed empty all year.',q:1}]},
 {c:['the bus to the field trip.',`they counted ${'{N}'} and drove off.`,{t:'he was still at the gate.',q:1}]},
 {c:['the exam hall.','the proctor read every name.',{t:'his was skipped.',q:1}]},
 {c:['the dorm, past midnight.','he knocked on one door.',{t:'then he stopped knocking.',q:1}]}];
function p3Frost(x,W,H,seed){const g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,'#7d8896');g.addColorStop(1,'#4a535e');x.fillStyle=g;x.fillRect(0,0,W,H);let a=seed||7;for(let i=0;i<500;i++){a=(a*9301+49297)%233280;const r=a/233280;a=(a*9301+49297)%233280;const r2=a/233280;x.fillStyle=`rgba(255,255,255,${.04+r*.06})`;x.fillRect(r*W,r2*H,2,2)}}
function p3Fig(x,cx,by,s,a=1,o={}){x.save();x.globalAlpha*=a;x.fillStyle=o.col||'rgba(8,8,12,.92)';x.beginPath();x.arc(cx,by-62*s,11*s,0,7);x.fill();x.beginPath();x.moveTo(cx-17*s,by);x.quadraticCurveTo(cx-19*s,by-44*s,cx-8*s,by-49*s);x.lineTo(cx+8*s,by-49*s);x.quadraticCurveTo(cx+19*s,by-44*s,cx+17*s,by);x.closePath();x.fill();if(o.sit){x.fillRect(cx-17*s,by-4*s,34*s,6*s)}x.restore()}
function p3Hand(x,cx,cy,s,a){x.save();x.globalAlpha=a;x.fillStyle='rgba(10,10,14,.9)';x.beginPath();x.roundRect?x.roundRect(cx-14*s,cy-10*s,28*s,30*s,8*s):x.rect(cx-14*s,cy-10*s,28*s,30*s);x.fill();for(let f=0;f<4;f++){x.beginPath();x.roundRect?x.roundRect(cx-13*s+f*7*s,cy-34*s+Math.abs(f-1.5)*4*s,6*s,26*s,3*s):x.rect(cx-13*s+f*7*s,cy-34*s,6*s,26*s);x.fill()}x.beginPath();x.ellipse(cx+16*s,cy+2*s,4*s,11*s,-.6,0,7);x.fill();x.restore()}
function p3MemDraw(x,k,t,W,H){p3Frost(x,W,H,k*13+3);x.save();x.filter='blur(2.5px)';const by=H*.86;
 if(k===0){p3Fig(x,W*.14,by,1.35);x.fillStyle='rgba(8,8,12,.9)';x.fillRect(W*.2,by-90,22,30);for(let i=0;i<4;i++)p3Fig(x,W*(.36+i*.13),by,1,Math.min(1,t*1.5-i*.3));p3Fig(x,W*.88,by,1,t<3?Math.min(1,t-1):Math.max(.18,1-(t-3)*.4))}
 if(k===1){x.fillStyle='rgba(8,8,12,.85)';x.fillRect(W*.05,by-38,W*.9,12);for(let i=0;i<3;i++)p3Fig(x,W*(.15+i*.14),by-26,.9,Math.min(1,t*1.2),{sit:1});p3Fig(x,W*.78,by-26,.9,1,{sit:1});x.strokeStyle='rgba(8,8,12,.7)';x.lineWidth=4;x.strokeRect(W*.55,by-90,26,52);x.globalAlpha=.25+Math.sin(t*2)*.1;x.fillStyle='rgba(8,8,12,.5)';x.fillRect(W*.55,by-90,26,52)}
 if(k===2){const off=Math.max(0,t-1.5)*38;x.strokeStyle='rgba(8,8,12,.85)';x.lineWidth=6;x.strokeRect(W*.04-off,H*.3,W*.62,H*.32);for(let i=0;i<4;i++){x.fillStyle='rgba(8,8,12,.9)';x.beginPath();x.arc(W*.12+i*W*.13-off,H*.5,12,0,7);x.fill()}p3Fig(x,W*.84,by,1.05)}
 if(k===3){for(let r=0;r<2;r++)for(let c=0;c<3;c++){x.fillStyle='rgba(8,8,12,.8)';x.fillRect(W*(.1+c*.28),H*(.48+r*.22),W*.2,6);if(!(r===1&&c===2))p3Fig(x,W*(.2+c*.28),H*(.48+r*.22)+4,.55,1,{sit:1})}x.fillStyle='rgba(235,235,235,.55)';x.fillRect(W*.62,H*.06,W*.3,H*.3);x.fillStyle='rgba(8,8,12,.8)';for(let i=0;i<5;i++)if(i!==3||t<2.5)x.fillRect(W*.65,H*(.1+i*.05),W*.22,4);if(t>=2.5){x.strokeStyle='rgba(8,8,12,.8)';x.lineWidth=2;x.beginPath();x.moveTo(W*.65,H*.25);x.lineTo(W*.87,H*.25);x.stroke()}p3Fig(x,W*.76,by,.55,1,{sit:1})}
 if(k===4){x.fillStyle='rgba(230,235,245,.5)';x.fillRect(W*.6,H*.1,W*.28,H*.24);x.fillStyle='rgba(250,250,240,.8)';x.beginPath();x.arc(W*.74,H*.2,10,0,7);x.fill();x.fillStyle='rgba(8,8,12,.85)';x.fillRect(W*.08,by-30,W*.5,16);p3Fig(x,W*.3,by-26,.95,1,{sit:1});const up=t<3.5?Math.min(1,t/1.2):Math.max(0,1-(t-3.5));p3Hand(x,W*.42,by-80-up*30,.6,up*.9)}
 x.restore()}
async function p3Act4(){const S0=p2S(),st=p3Stage({fog:.075,bg:0x010102}),{S,C}=st,N=hxN();P3.st=st;
 S.add(new THREE.AmbientLight(0x202430,.12));
 const fl=new THREE.SpotLight(0xffe6c0,4.2,17,.4,.55,1.2);fl.position.set(0,0,0);const flT=new THREE.Object3D();flT.position.set(0,0,-1);C.add(fl,flT);fl.target=flT;
 const LEN=46,W=1.6,H=2.8,matF=new THREE.MeshStandardMaterial({color:0x2a2621,roughness:.9}),matW=new THREE.MeshStandardMaterial({color:0x3b3832,roughness:.95}),matC=new THREE.MeshStandardMaterial({color:0x1c1a17,roughness:1});
 const floor=new THREE.Mesh(new THREE.PlaneGeometry(W*2,LEN),matF);floor.rotation.x=-Math.PI/2;floor.position.z=-LEN/2+2;S.add(floor);
 const ceil=new THREE.Mesh(new THREE.PlaneGeometry(W*2,LEN),matC);ceil.rotation.x=Math.PI/2;ceil.position.set(0,H,-LEN/2+2);S.add(ceil);
 [-1,1].forEach(sd=>{const w=new THREE.Mesh(new THREE.PlaneGeometry(LEN,H),matW);w.rotation.y=-sd*Math.PI/2;w.position.set(sd*W,H/2,-LEN/2+2);S.add(w)});
 const back=new THREE.Mesh(new THREE.PlaneGeometry(W*2,H),matW);back.position.set(0,H/2,2);back.rotation.y=Math.PI;S.add(back);
 const ex=new THREE.Mesh(new THREE.PlaneGeometry(.5,.18),new THREE.MeshBasicMaterial({map:p3TxtTex('EXIT',{bg:'#0f5f2a',fg:'#c8ffd8',sz:40,w:256,h:90})}));ex.position.set(0,2.55,-LEN+2.05);S.add(ex);const exL=new THREE.PointLight(0x3cff8a,.45,7,1.6);exL.position.set(0,2.3,-LEN+2.6);S.add(exL);
 const names=rgShuf(PEOPLE.filter(p=>p.name!==P2_PAC).map(p=>nm1(p.name))),doors=[],MEMS=[[1,1],[-1,3],[1,4],[-1,6],[1,8]];
 const mkDoor=(sd,z,lab,mem)=>{const g=new THREE.Group();g.position.set(sd*(W-.02),0,z);g.rotation.y=-sd*Math.PI/2;S.add(g);
  const frM=new THREE.MeshStandardMaterial({color:0x17130f,roughness:1});[[-.53,1.12,.06,2.24],[.53,1.12,.06,2.24],[0,2.2,1.12,.08]].forEach(([x,y,w,h])=>{const fr=new THREE.Mesh(new THREE.BoxGeometry(w,h,.06),frM);fr.position.set(x,y,.01);g.add(fr)});if(mem!==-2){const bk=new THREE.Mesh(new THREE.PlaneGeometry(1.06,2.16),frM);bk.position.set(0,1.08,-.01);g.add(bk)}
  const hinge=new THREE.Group();hinge.position.set(-.5,0,.04);g.add(hinge);const dp=new THREE.Mesh(new THREE.BoxGeometry(1,2.1,.05),new THREE.MeshStandardMaterial({color:0x3d3027,roughness:.85}));dp.position.set(.5,1.05,0);hinge.add(dp);
  const cv=document.createElement('canvas');cv.width=128;cv.height=160;const cx=cv.getContext('2d');p3Frost(cx,128,160,z*7|0);cx.fillStyle='rgba(0,0,0,.35)';cx.fillRect(0,0,128,160);const tx=new THREE.CanvasTexture(cv);tx.encoding=THREE.sRGBEncoding;
  const gl=new THREE.Mesh(new THREE.PlaneGeometry(.46,.58),new THREE.MeshBasicMaterial({map:tx,color:0x7d8590}));gl.position.set(.5,1.5,.03);hinge.add(gl);
  if(lab){const pl=new THREE.Mesh(new THREE.PlaneGeometry(.4,.09),new THREE.MeshStandardMaterial({map:p3TxtTex(lab,{sz:30,bg:'#b9ae98',fg:'#2b241c'}),roughness:.6}));pl.position.set(.5,2.0,.03);hinge.add(pl)}
  const d={g,hinge,gl,cv,cx,tx,z,sd,mem,found:false,hand:0};if(mem>=0){d.lt=new THREE.PointLight(0x9fc4ff,.8,3.6,1.3);d.lt.position.set(.5,1.5,.35);hinge.add(d.lt)}doors.push(d);return d};
 for(let i=0;i<10;i++)[-1,1].forEach(sd=>{const m=MEMS.findIndex(([a,b])=>a===sd&&b===i);mkDoor(sd,-3-i*4,names[(i*2+(sd>0?1:0))%names.length],m)});
 const endD=mkDoor(0,-LEN+2.06,'',-2);endD.g.position.set(0,0,-LEN+2.06);endD.g.rotation.y=0;
 const ez=-LEN+2.04;[[-W,-.56],[.56,W]].forEach(([a,b])=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(b-a,H),matW);m.position.set((a+b)/2,H/2,ez);S.add(m)});{const m=new THREE.Mesh(new THREE.PlaneGeometry(1.12,H-2.24),matW);m.position.set(0,2.24+(H-2.24)/2,ez);S.add(m)}
 const room=new THREE.Mesh(new THREE.BoxGeometry(2.6,2.6,2.6),new THREE.MeshStandardMaterial({color:0x241010,roughness:1,side:THREE.BackSide}));room.position.set(0,1.3,ez-1.32);S.add(room);
 /* stalker */
 const sk=new THREE.Group(),skM=new THREE.MeshStandardMaterial({color:0x030303,roughness:1});const bd=new THREE.Mesh(new THREE.CapsuleGeometry(.26,1.5,4,10),skM);bd.position.y=1.05;const hd=new THREE.Mesh(new THREE.SphereGeometry(.17,12,10),skM);hd.position.y=2.12;sk.add(bd,hd);sk.scale.y=1.12;S.add(sk);const skL=new THREE.PointLight(0x7080b0,1.3,7,1.6);skL.position.set(0,2.2,-1.8);sk.add(skL);
 let found=Math.min(5,S0.m4||0);doors.forEach(d=>{if(d.mem>=0&&d.mem<found){d.found=true}});
 const ck=()=>{const f=doors.filter(d=>d.found&&d.mem>=0).map(d=>d.z);return f.length?Math.min(...f)+1:0};
 st.dbg={doors,sk,hd,get found(){return found},get dist(){return dist},get seen(){return seen},get on(){return stalkOn}};let dist=15,seen=false,stepCd=0,walking=false,mem=null,caught=false,stalkOn=found<5,focus=0;
 C.position.set(0,1.6,found>=5?-LEN+8:ck());st.yaw=0;st.pitch=0;sk.visible=stalkOn;
 p3Drag(st,(dx,dy)=>{if(st.lock)return;st.yaw=Math.max(-1.25,Math.min(1.25,st.yaw-dx*.005));st.pitch=Math.max(-.5,Math.min(.45,st.pitch-dy*.004))});
 const hud=()=>{st.hl.textContent=`🚪 ${found}/5`;st.hr.textContent=mem?'':found>=5?'walk to the last door':'find the glowing glass'};hud();
 const walkB=document.createElement('button');walkB.type='button';walkB.className='big';walkB.textContent='🚶 hold to walk';const wOn=e=>{e.preventDefault();walking=true},wOff=()=>walking=false;walkB.addEventListener('pointerdown',wOn);['pointerup','pointercancel','pointerleave'].forEach(k=>walkB.addEventListener(k,wOff));
 const ray=new THREE.Raycaster(),ctr=new THREE.Vector2(0,0),v3=new THREE.Vector3();let flick=0,stepT=0;
 st.upd.push((dt,t)=>{ /* flashlight flicker */
  if(flick>0){flick-=dt;fl.intensity=Math.random()<.5?.3:4.2}else if(!st.dark)fl.intensity=4.2;if(st.dark)fl.intensity=0;
  if(walking&&!st.lock&&!mem){const sp=1.55*Math.max(.35,Math.cos(st.yaw));C.position.z=Math.max(-LEN+3.2,C.position.z-sp*dt);stepT+=dt;if(stepT>.55){stepT=0;p3Noise(.12,.05,180)}C.position.y=1.6+Math.sin(t*9)*.025}
  /* stalker */
  if(stalkOn&&!mem&&!caught){sk.position.set(.15*Math.sin(t*.3),0,C.position.z-dist);v3.copy(hd.getWorldPosition(new THREE.Vector3())).project(C);const vis=v3.z<1&&Math.abs(v3.x)<.85&&Math.abs(v3.y)<1;
   stepCd=Math.max(0,stepCd-dt);if(vis&&!seen&&stepCd<=0){dist-=2.2;stepCd=1.6;p3Noise(.2,.08,120);if(dist<6)flick=.35}seen=vis;
   if(dist<2.3){caught=true;st.lock=1;st.shk=.6;p2Knock();setTimeout(p2Knock,180);setTimeout(p2Knock,360);(async()=>{await p3Fade(st,1,350);dist=15;seen=false;await p3W(400);p3Fade(st,0,600);await p3Cap(st,[{t:'it was standing right behind the light.',q:1}],600);p3CapClr(st);caught=false;st.lock=0})()}}
  /* memory focus */
  if(!mem&&!st.lock&&found<5){ray.setFromCamera(ctr,C);const gls=doors.filter(d=>d.mem>=0&&!d.found).map(d=>d.gl);const h=ray.intersectObjects(gls)[0];const d=h&&h.distance<3.4?doors.find(q=>q.gl===h.object):null;
   if(d){focus+=dt;st.hr.textContent='🔦 keep the light on the glass';if(focus>1)playMem(d)}else{if(focus>0)hud();focus=0}
   const any=ray.intersectObjects(doors.filter(q=>q.mem===-1).map(q=>q.gl))[0];if(any&&any.distance<3&&Math.random()<dt*.05){const q=doors.find(o=>o.gl===any.object);if(q&&!q.hand){q.hand=1;p3Frost(q.cx,128,160,9);q.cx.fillStyle='rgba(0,0,0,.35)';q.cx.fillRect(0,0,128,160);p3Hand(q.cx,64,80,1.1,.8);q.tx.needsUpdate=true;setTimeout(()=>{p3Frost(q.cx,128,160,9);q.cx.fillStyle='rgba(0,0,0,.35)';q.cx.fillRect(0,0,128,160);q.tx.needsUpdate=true;q.hand=0},380)}}}
  doors.forEach(d=>{if(d.mem>=0&&!d.found&&(!mem||mem.d!==d)){const k=.5+.5*Math.sin(t*2.4+d.z);d.gl.material.color.setRGB(.55+.45*k,.62+.38*k,.75+.25*k);if(d.lt)d.lt.intensity=.4+1.1*k}});
  if(mem){mem.t+=dt;p3MemDraw(mem.d.cx,mem.d.mem,mem.t,128,160);mem.d.tx.needsUpdate=true}});
 async function playMem(d){mem={d,t:0};walking=false;focus=0;walkB.hidden=true;hud();const M=P3_MEM[d.mem];d.gl.material.color.setHex(0xb8c0cc);
  await p3Cap(st,M.c.map(l=>typeof l==='string'?l.replace('{N}',N):l),1800);p3CapClr(st);d.found=true;found++;const s=p2S();s.m4=found;p2W(s);mem=null;walkB.hidden=false;
  p3Frost(d.cx,128,160,3);d.cx.fillStyle='rgba(0,0,0,.25)';d.cx.fillRect(0,0,128,160);p3Fig(d.cx,64,150,1.2,.25);d.tx.needsUpdate=true;d.gl.material.color.setHex(0x7d8590);if(d.lt){d.lt.intensity=0;d.lt=null}hud();
  if(found>=5){stalkOn=false;p3Tw(st,1200,k=>sk.position.y=-k*2.6).then(()=>sk.visible=false);await p3Cap(st,['the footsteps stop.',{t:'the last door has no name.',q:1}],700);p3CapClr(st)}}
 /* intro */
 st.lock=1;await p3Fade(st,0,1200);p2Knock();
 if(!found){await p3Cap(st,['the dorm hallway. 2:47 a.m.','pages of notes slide across the floor.'],700);await p3Cap(st,P2_ITTN.slice(0,2),900);await p3Cap(st,[{t:'— Ittiphat',q:1}],500);p3CapClr(st)}
 else{await p3Cap(st,['the hallway again.',{t:`${found} doors are already open.`,q:1}],600);p3CapClr(st)}
 if(!S0.tut4){await p3Cap(st,[{t:'how to play:',q:1},'hold 🚶 to walk · drag to aim the light.','5 doors have glowing glass.','stand near one and keep the light on its glass.'],1200);await p3Cap(st,[{t:'something waits at the end of the hall.',q:1},'every time you look at it, it gets closer.','look away from it when you can.'],1400);p3CapClr(st);const t4=p2S();t4.tut4=1;p2W(t4)}
 st.lock=0;st.ui.appendChild(walkB);
 await new Promise(r=>{const iv=setInterval(()=>{if(st.dead){clearInterval(iv);return}if(found>=5&&C.position.z<-LEN+5.2&&!mem){clearInterval(iv);r()}},200)});
 walking=false;walkB.remove();st.lock=1;const y0=st.yaw,p0=st.pitch;await p3Tw(st,800,k=>{st.yaw=y0*(1-k);st.pitch=p0*(1-k)});st.hr.textContent='';
 await p3Cap(st,['the knock is coming from inside.'],300);
 /* hold "I'm here" */
 const res=await new Promise(r=>{st.ui.innerHTML='';const ring=document.createElement('button');ring.type='button';ring.id='p3hold';ring.style.cssText='padding:0;border:none;background:none';ring.innerHTML='<span class="p3-ring"><span>I\'m here</span></span>';st.ui.appendChild(ring);const rv=ring.firstChild;
  let hold=false,p=0,kt=0,fails=0;const draw=(a,drop)=>{const x=endD.cx;p3Frost(x,128,160,5);x.fillStyle='rgba(0,0,0,.3)';x.fillRect(0,0,128,160);x.save();x.filter='blur(2px)';p3Fig(x,44,170,1.3,.35+a*.5);p3Fig(x,86,170,1.3,.35+a*.5);p3Hand(x,40,70+drop,1,a);p3Hand(x,90,74+drop,1,a);x.restore();endD.tx.needsUpdate=true};draw(0,0);
  ring.addEventListener('pointerdown',e=>{e.preventDefault();hold=true});const off=()=>{if(hold&&p<1){hold=false;fail()}};['pointerup','pointercancel','pointerleave'].forEach(k=>ring.addEventListener(k,off));
  const f=dt=>{if(!hold)return;p=Math.min(1,p+dt/6);rv.style.setProperty('--p',p*100);kt-=dt;if(kt<=0){p2Knock();kt=.9-p*.72}draw(p,0);if(p>=1){hold=false;st.upd.splice(st.upd.indexOf(f),1);ring.remove();r(true)}};st.upd.push(f);
  async function fail(){fails++;const a=p;let dr=0;await p3Tw(st,900,k=>{dr=k*70;draw(a*(1-k*.6),dr)});p=0;rv.style.setProperty('--p',0);
   if(!p2Fast()&&fails>=1){st.upd.splice(st.upd.indexOf(f),1);ring.remove();r(false);return}st.hr.textContent='again. hold it.'}});
 if(!res){await p3Cap(st,['the hands slide down the glass.',{t:'the knocking stops.',q:1}],900);await p3Fade(st,1,700);st.end();P3.st=null;const s=p2S();s.k4=Date.now();p2W(s);await p2Say(['he stopped knocking.',{t:'come back tomorrow.',q:1}]);return}
 /* success: door opens, two silhouettes, light dies */
 p3Creak();const red=new THREE.PointLight(0xff3030,.0,6,1.5);red.position.set(0,2.1,ez-1.9);S.add(red);
 const pair=new THREE.Group();[-1,1].forEach(sd=>{const f=new THREE.Group();const b=new THREE.Mesh(new THREE.CapsuleGeometry(.24,1.3,4,10),skM);b.position.y=.95;const h=new THREE.Mesh(new THREE.SphereGeometry(.16,12,10),skM);h.position.y=1.88;f.add(b,h);f.position.x=sd*.17;f.rotation.y=sd*Math.PI/2;pair.add(f)});pair.position.set(.05,0,ez-.9);S.add(pair);
 await p3Tw(st,1800,k=>{endD.hinge.rotation.y=-k*1.05;red.intensity=k*1.6});await p3W(900);
 await p3Cap(st,['two of them, back to back.'],700);flick=1.6;await p3W(1700);st.dark=1;red.intensity=.25;await p3W(1200);red.intensity=0;await p3W(700);
 await p3Fade(st,1,500);st.end();P3.st=null;const s=p2S();delete s.m4;p2W(s);
 await p2Say(['the door was never locked.','he was waiting for someone to say it.',{t:'here.',q:1}]);p2Solve(4)}

/* ---------- ACT 5 · Count Again (3D parade ground, boss, endings) ---------- */
function p3BlankTex(clear){const c=document.createElement('canvas');c.width=192;c.height=240;const x=c.getContext('2d');if(!clear){x.fillStyle='#000';x.fillRect(0,0,192,240)}x.fillStyle='#efe9dd';x.beginPath();x.ellipse(96,116,80,104,0,0,7);x.fill();x.fillStyle='#3b3530';[[22,112],[170,112]].forEach(([a,b])=>{x.beginPath();x.arc(a,b,3.5,0,7);x.fill()});return c}
function p3Eyes(){const c=document.createElement('canvas');c.width=192;c.height=256;const x=c.getContext('2d');x.fillStyle='#050505';x.fillRect(0,0,192,256);x.fillStyle='#0d0d0d';x.beginPath();x.ellipse(96,100,46,56,0,0,7);x.fill();x.fillRect(40,150,112,110);x.fillStyle='#f5f5f4';x.fillRect(76,96,7,7);x.fillRect(109,96,7,7);x.font='600 22px ui-monospace,monospace';x.textAlign='center';x.fillStyle='#57534e';x.fillText(hxId(),96,236);return c}
function p3Card(img,o={}){const G=new THREE.Group();const w=.72,h=1;const fm=new THREE.MeshStandardMaterial({map:img?(typeof img==='string'?p3Tex(img):(()=>{const t=new THREE.CanvasTexture(img);t.encoding=THREE.sRGBEncoding;return t})()):null,color:o.col??0xd6d3cc,roughness:.75,transparent:true});const f=new THREE.Mesh(new THREE.PlaneGeometry(w,h),fm);
 const b=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshStandardMaterial({color:0x1c1917,roughness:1,transparent:true}));b.rotation.y=Math.PI;const e=new THREE.Mesh(new THREE.BoxGeometry(w+.04,h+.04,.02),new THREE.MeshStandardMaterial({color:0xe7e5e4,roughness:.6,transparent:true}));e.position.z=-.012;G.add(e,f,b);G.userData={f,fm,mats:[fm,b.material,e.material]};return G}
async function p3Fight(st,kept){const me=p2Me(),pac=RGP.find(p=>p.name===P2_PAC);return new Promise(res=>{
 const box=document.createElement('div');box.className='p3-fight';box.innerHTML='<div class="p3-bar"></div><div class="p3-hp"><i style="width:100%"></i></div><canvas></canvas><div class="p3-fb"><button type="button" data-k="a">🌑 slash</button><button type="button" data-k="d">👻 shadow step</button></div><p style="margin:8px 16px 0;font-size:12px;color:#a8a29e;text-align:center">drag to move · slash him to break junk letters, then to restore his name · he repeats you one beat late</p>';st.o.appendChild(box);
 const cv=box.querySelector('canvas'),x=cv.getContext('2d'),dpr=Math.min(2,devicePixelRatio||1);cv.width=360*dpr;cv.height=360*dpr;x.scale(dpr,dpr);
 const bar=box.querySelector('.p3-bar'),hpI=box.querySelector('.p3-hp i'),T='PACHARA';let got=0,junk=[];
 const drawBar=()=>{bar.innerHTML='';T.split('').forEach((c,i)=>{const s=document.createElement('span');s.textContent=i<got?c:'_';if(i<got)s.className='on';bar.appendChild(s)});junk.forEach((c,i)=>{const b=document.createElement('button');b.type='button';b.textContent=c;b.onclick=e=>{e.stopPropagation();junk.splice(i,1);p3Noise(.08,.1,3000);drawBar()};bar.appendChild(b)})};drawBar();
 const ld=src=>{const im=new Image();im.src=src||'';return im},pImg=ld(pac&&pac.img),eImg=kept?ld(me&&me.img):null;
 const P={x:100,y:260,hp:100,inv:0,fx:1,fy:-1,ac:0,dc:0,sl:0},E={x:260,y:100,sl:0,fx:-1,fy:1,ox:0,oy:0,hit:0};let dir=null,hist=[],tt=0,jt=3.5,dead=false,msg='',msgT=0,shake=0,done=false;
 const DL=.55;
 let org=null;cv.addEventListener('pointerdown',e=>{const r=cv.getBoundingClientRect();org={x:e.clientX,y:e.clientY,id:e.pointerId};dir=null;cv.setPointerCapture(e.pointerId)});
 cv.addEventListener('pointermove',e=>{if(!org||e.pointerId!==org.id)return;const dx=e.clientX-org.x,dy=e.clientY-org.y,l=Math.hypot(dx,dy);if(l<6){dir=null;return}dir={x:dx/l,y:dy/l,m:Math.min(1,l/40)};P.fx=dir.x;P.fy=dir.y});
 const upd=()=>{org=null;dir=null};cv.addEventListener('pointerup',upd);cv.addEventListener('pointercancel',upd);
 const inArc=(ax,ay,fx,fy,bx,by)=>{const dx=bx-ax,dy=by-ay,l=Math.hypot(dx,dy);if(l>74)return false;if(l<22)return true;return (dx*fx+dy*fy)/l>Math.cos(1.15)};
 const slash=()=>{if(P.ac>0||done)return;P.ac=.42;P.sl=.25;p3Noise(.12,.12,2200);hist.push({t:tt,a:1,fx:P.fx,fy:P.fy});
  if(inArc(P.x,P.y,P.fx,P.fy,E.x,E.y)){E.hit=.35;const l0=Math.hypot(E.x-P.x,E.y-P.y)||1;E.ox+=(E.x-P.x)/l0*30;E.oy+=(E.y-P.y)/l0*30;if(junk.length){junk.pop();drawBar();msg='a junk letter breaks';msgT=1;p3Noise(.15,.15,3200);return}got++;E.hit=.35;const l=Math.hypot(E.x-P.x,E.y-P.y)||1;E.ox+=(E.x-P.x)/l*34;E.oy+=(E.y-P.y)/l*34;p2Knock();drawBar();if(got>=T.length){done=true;setTimeout(fin,900)}}};
 const dash=()=>{if(P.dc>0||done)return;P.dc=2.4;P.inv=.6;const fx=dir?dir.x:P.fx,fy=dir?dir.y:P.fy;P.x=Math.max(20,Math.min(340,P.x+fx*90));P.y=Math.max(20,Math.min(340,P.y+fy*90));p3Noise(.25,.1,500)};
 box.querySelector('[data-k=a]').onclick=slash;box.querySelector('[data-k=d]').onclick=dash;
 const kd=e=>{if(e.key===' '||e.key==='j')slash();if(e.key==='k'||e.key==='Shift')dash()};addEventListener('keydown',kd);
 const fin=()=>{dead=true;removeEventListener('keydown',kd);box.remove();res()};
 const loop=dt=>{if(dead)return;tt+=dt;if(dir){P.x=Math.max(20,Math.min(340,P.x+dir.x*dir.m*150*dt));P.y=Math.max(20,Math.min(340,P.y+dir.y*dir.m*150*dt))}
  P.ac=Math.max(0,P.ac-dt);P.dc=Math.max(0,P.dc-dt);P.inv=Math.max(0,P.inv-dt);P.sl=Math.max(0,P.sl-dt);E.sl=Math.max(0,E.sl-dt);E.hit=Math.max(0,E.hit-dt);msgT=Math.max(0,msgT-dt);shake=Math.max(0,shake-dt);
  hist.push({t:tt,x:P.x,y:P.y,fx:P.fx,fy:P.fy});while(hist.length&&hist[0].t<tt-DL){const h=hist.shift();if(h.a&&!done){E.sl=.25;E.fx=-h.fx;E.fy=-h.fy;if(P.inv<=0&&inArc(E.x,E.y,E.fx,E.fy,P.x,P.y)){P.hp-=16;P.inv=.35;shake=.3;p3Noise(.3,.2,240);hpI.style.width=Math.max(0,P.hp)+'%';if(P.hp<=0){P.hp=100;hpI.style.width='100%';junk=[];drawBar();P.x=100;P.y=260;msg='again.';msgT=1.6}}}else if(h.x!=null){E.tx=360-h.x;E.ty=360-h.y}}
  if(E.tx!=null){E.x+=(E.tx+E.ox-E.x)*Math.min(1,dt*9);E.y+=(E.ty+E.oy-E.y)*Math.min(1,dt*9)}E.ox*=Math.pow(.05,dt);E.oy*=Math.pow(.05,dt);
  if(!done){jt-=dt;if(jt<=0){jt=3.2+Math.random()*1.5;if(junk.length<4){junk.push('XQZ#▮?'[Math.floor(Math.random()*6)]);drawBar();p3Noise(.1,.08,4000)}}}
  /* draw */
  x.save();if(shake>0)x.translate((Math.random()-.5)*10,(Math.random()-.5)*10);x.fillStyle='#0a0908';x.fillRect(-10,-10,380,380);x.strokeStyle='rgba(255,255,255,.05)';for(let i=0;i<=360;i+=40){x.beginPath();x.moveTo(i,0);x.lineTo(i,360);x.moveTo(0,i);x.lineTo(360,i);x.stroke()}
  x.strokeStyle='rgba(255,255,255,.08)';x.setLineDash([4,6]);x.beginPath();x.moveTo(0,360);x.lineTo(360,0);x.stroke();x.setLineDash([]);
  const arc=(o,col)=>{x.save();x.strokeStyle=col;x.lineWidth=6;x.globalAlpha=Math.min(1,o.sl*4);const a=Math.atan2(o.fy,o.fx);x.beginPath();x.arc(o.x,o.y,56,a-1.1,a+1.1);x.stroke();x.restore()};
  const disc=(o,im,r,glow,dark)=>{x.save();x.shadowColor=glow;x.shadowBlur=18;x.fillStyle='#000';x.beginPath();x.arc(o.x,o.y,r,0,7);x.fill();x.shadowBlur=0;x.clip();if(im&&im.complete&&im.naturalWidth){const w=im.naturalWidth,h=im.naturalHeight,sw=w*.6;x.filter=dark?'grayscale(1) brightness(.45) contrast(1.4)':'none';x.drawImage(im,(w-sw)/2,h*.05,sw,sw,o.x-r,o.y-r,r*2,r*2);x.filter='none'}else if(dark){x.fillStyle='#f5f5f4';x.fillRect(o.x-8,o.y-5,4,4);x.fillRect(o.x+4,o.y-5,4,4)}x.restore()};
  if(E.sl>0)arc(E,'#ef4444');if(P.sl>0)arc(P,'#f5f5f4');
  disc(E,eImg,22,E.hit>0?'#fff':'#ef4444',true);x.globalAlpha=P.inv>0?.45:1;disc(P,pImg,19,'#a8a29e',false);x.globalAlpha=1;
  x.fillStyle='#a8a29e';x.font='12px ui-monospace,monospace';x.textAlign='center';x.fillText('พชร',P.x,P.y+34);x.fillStyle='#ef4444';x.fillText(hxId(),E.x,E.y+36);
  if(msgT>0){x.fillStyle='#f5f5f4';x.font='600 15px ui-monospace,monospace';x.fillText(msg,180,26)}x.restore()};
 st.upd.push(function f(dt){if(dead){st.upd.splice(st.upd.indexOf(f),1);return}loop(dt)});
 if(window.__p3auto)window.__p3fight={P,E,slash,dash,get got(){return got},junk,clear:()=>{junk.length=0;drawBar()}}})}
async function p3Act5(){const S0=p2S(),kept=!!S0.kept,me=p2Me(),pac=RGP.find(p=>p.name===P2_PAC),st=p3Stage({fog:.04,bg:0x020204,fov:60}),{S,C}=st,L=PEOPLE.filter(p=>!p.npc),N=L.length;P3.st=st;
 S.add(new THREE.AmbientLight(0x303848,.12));
 const g=new THREE.Mesh(new THREE.PlaneGeometry(60,60),new THREE.MeshStandardMaterial({color:0x0e0e10,roughness:.95}));g.rotation.x=-Math.PI/2;S.add(g);
 const lm=new THREE.MeshBasicMaterial({color:0x3f3f46});for(let i=-1;i<=1;i+=2){const l=new THREE.Mesh(new THREE.PlaneGeometry(.06,14),lm);l.rotation.x=-Math.PI/2;l.position.set(i*6.6,.005,-8.5);S.add(l)}
 const fls=[];[[-9,6],[9,6],[-9,-20],[9,-20]].forEach(([px,pz],i)=>{const pole=new THREE.Mesh(new THREE.CylinderGeometry(.08,.1,10,8),new THREE.MeshStandardMaterial({color:0x27272a}));pole.position.set(px,5,pz);S.add(pole);const sp=new THREE.SpotLight(0xe6ecff,i<2?2.6:1.4,40,.55,.5,1);sp.position.set(px*.9,9.6,pz);sp.target.position.set(0,0,-9);S.add(sp,sp.target);const lamp=new THREE.Mesh(new THREE.BoxGeometry(.8,.3,.3),new THREE.MeshBasicMaterial({color:0xf1f5ff}));lamp.position.set(px*.95,9.8,pz);S.add(lamp);fls.push({sp,lamp,i0:sp.intensity})});
 const pos=k=>{const r=Math.floor(k/10),c=k%10;return new THREE.Vector3((c-4.5)*1.2,.75,-5-r*1.7)};
 const cards=L.map((p,k)=>{const c=p3Card(p.img);c.position.copy(pos(k));S.add(c);c.userData.k=k;return c});
 const ep=pos(N);const tape=new THREE.Mesh(new THREE.RingGeometry(.42,.48,4,1),new THREE.MeshBasicMaterial({color:0xe7e5e4}));tape.rotation.set(-Math.PI/2,0,Math.PI/4);tape.position.set(ep.x,.01,ep.z);S.add(tape);
 const officer=new THREE.Group(),om=new THREE.MeshStandardMaterial({color:0x050505,roughness:1});const ob=new THREE.Mesh(new THREE.CapsuleGeometry(.3,1.5,4,10),om);ob.position.y=1.05;const oh=new THREE.Mesh(new THREE.SphereGeometry(.19,12,10),om);oh.position.y=2.05;officer.add(ob,oh);officer.position.set(0,0,-1.6);S.add(officer);
 st.look=false;C.position.set(0,2.4,4.2);C.lookAt(0,1,-10);
 const n59=p3Card(kept?null:p3Eyes(),{col:0x9a9a9a});if(kept){n59.userData.fm.map=p3MaskTex(me&&me.img);n59.userData.fm.color.setHex(0x8a8a8a)}n59.position.set(ep.x,-1.3,ep.z);S.add(n59);
 const faceTo=(c,tx,tz,k)=>{const y0=c.rotation.y,y1=Math.atan2(tx-c.position.x,tz-c.position.z);c.rotation.y=y0+Math.atan2(Math.sin(y1-y0),Math.cos(y1-y0))*k};
 /* intro: roll call */
 await p3Fade(st,0,1500);await p3Cap(st,['night roll call.',{t:'the parade ground.',q:1}],600);p3CapClr(st);
 for(let n=N-2;n<=N;n++){const c=cards[n-1];if(c)c.userData.fm.emissive.setHex(0x555555);st.cap.innerHTML=`<p>…${n}</p>`;p3Say(String(n));await p3W(950);if(c)c.userData.fm.emissive.setHex(0)}
 st.cap.innerHTML='<p>all present.</p>';await p3W(1700);p3CapClr(st);await p3W(900);
 p3Creak();p3Noise(1.2,.08,400);await p3Tw(st,1500,k=>cards.forEach(c=>faceTo(c,ep.x,ep.z,k*.25+.05)));cards.forEach(c=>{const y1=Math.atan2(ep.x-c.position.x,ep.z-c.position.z);c.rotation.y=y1});
 await p3W(1200);await p3Tw(st,2000,k=>n59.position.y=-1.3+k*2.05);p2Knock();await p3Cap(st,[`${hxId()} steps into the line.`],500);
 const cz0=C.position.clone();await p3Tw(st,1800,k=>{C.position.set(cz0.x+(ep.x-cz0.x)*k*.8,cz0.y+(1.6-cz0.y)*k,cz0.z+(ep.z+2.4-cz0.z)*k);C.lookAt(ep.x*(.3+.7*k),.9,ep.z)});
 await p3Cap(st,kept?['he is wearing your face.',{t:'"you kept it. so I borrowed it."',q:1}]:['"they never wrote my name."',{t:'"so I\'ll write over yours."',q:1}],700);p3CapClr(st);
 await p3Cap(st,[{t:'restore his name. P-A-C-H-A-R-A.',q:1}],300);p3CapClr(st);
 /* boss */
 await p3Fight(st,kept);
 await p3Cap(st,[`${hxId()} drops to one knee.`,{t:'"say it, then. or finish it."',q:1}],300);
 const v=await Promise.race([p3Btns(st,[['⚔️ end him','B'],['📣 call his name','A']]),p3W(30000).then(()=>'C')]);st.ui.innerHTML='';p3CapClr(st);
 const save=E=>{const s=p2S();s.act=6;s.ending=E;s.doneAt=Date.now();delete s.replay;p2W(s);if(P2H){P2H.o.stop();P2H=null}document.title='PCM Game'};
 const turnBack=ms=>p3Tw(st,ms,k=>cards.forEach(c=>{const y0=c.rotation.y;c.rotation.y=y0*(1-k)}));
 if(v==='C'){await p3Tw(st,2600,k=>{n59.position.z=ep.z-k*6;n59.position.y=.75-k*1.8});await p3Cap(st,['he walks off the parade ground, uncounted.',{t:"\"it's okay. I'm used to it.\"",q:1}],1200);await p3Fade(st,1,900);st.end();P3.st=null;await p2Say([{t:'count again.',q:1}],[['…',1]]);return}
 if(v==='A'){p3Say('Pachara',{pitch:1});await p3Cap(st,['"พชร."'],500);
  const sh=[];for(let i=0;i<10;i++){const m=new THREE.Mesh(new THREE.PlaneGeometry(.18+Math.random()*.14,.18+Math.random()*.16),new THREE.MeshStandardMaterial({color:0x0a0a0a,side:THREE.DoubleSide}));m.position.copy(n59.position);m.position.x+=(Math.random()-.5)*.5;m.position.y+=(Math.random()-.5)*.6;m.position.z+=.03;m.userData.v=new THREE.Vector3((Math.random()-.5)*1.6,Math.random()*1.4,.6+Math.random());S.add(m);sh.push(m)}
  p3Noise(.5,.25,900);n59.userData.fm.map=pac?p3Tex(pac.img):null;n59.userData.fm.color.setHex(0xe7e5e4);n59.userData.fm.needsUpdate=true;
  st.upd.push(function f(dt){sh.forEach(m=>{m.userData.v.y-=dt*3.2;m.position.addScaledVector(m.userData.v,dt);m.rotation.x+=dt*4;m.rotation.y+=dt*3;if(m.position.y<.02){m.position.y=.02;m.userData.v.set(0,0,0)}})});
  await p3Cap(st,['the mask cracks and falls.','underneath, just a cadet in uniform.'],900);p3CapClr(st);
  p3Say(`${N}. ${N+1}. All present.`);await p3Cap(st,[`"…${N}, ${N+1}. All present."`],900);
  p3Say("I'm not scared anymore.",{pitch:1.05,rate:.85});await p3Cap(st,[{t:'พชร:',q:1},"\"I'm not scared anymore.\""],1600);
  if(kept){await p3Cap(st,['he hands your mask back.',{t:'"you can stop hiding too."',q:1}],1400)}p3CapClr(st);
  turnBack(1800);const c0=C.position.clone();await p3Tw(st,5200,k=>{C.position.set(c0.x*(1-k),c0.y+(16-c0.y)*k,c0.z+(3-c0.z)*k);C.lookAt(ep.x*(1-k),.5,ep.z+(-9.5-ep.z)*k)});
  const cr=document.createElement('div');cr.className='p3-cred';const names=L.map(p=>`<p>${p3Esc(p.name)}</p>`).join('');cr.innerHTML=`<div style="animation-duration:26s"><h3>THE CLASS OF 49</h3>${names}<h3>${hxOrd(N+1)}</h3><p>${p3Esc(P2_PAC)}</p><p style="color:#a8a29e">counted.</p><h3>${N+1}/${N+1}</h3></div>`;st.o.appendChild(cr);
  const skip=document.createElement('button');skip.type='button';skip.textContent='skip';skip.style.cssText='position:absolute;right:14px;bottom:20px;padding:8px 14px;border-radius:10px;border:1px solid #57534e;background:#1c1917;color:#f5f5f4;font:inherit';st.o.appendChild(skip);
  await Promise.race([p3W(26500),new Promise(r=>skip.onclick=r)]);cr.remove();skip.remove();
  save('A');try{localStorage.setItem('hxEx','1');localStorage.setItem('p2U','1')}catch(e){}p2Upg();
  await p3Gift(st,`<img src="${p3Esc(pac?pac.img:'')}" alt=""><b>พชร · ไม่กลัวแล้ว</b><small>card upgraded · every mode</small><div class="st"><i>9.5</i><i>9</i><i>9</i><i>9</i><i>9.5</i></div><small>⚡ ไม่กลัวอีกแล้ว · 🔷 เพื่อนนับแล้ว<br>"I'm not scared anymore."</small>`,'continue');
  await p3Fade(st,1,900);st.end();P3.st=null;await p2Say([`${N+1}/${N+1}.`,{t:'found you.',q:1}]);return}
 /* B */
 p3Noise(.9,.3,700);st.shk=.4;const pp=[];const pm=new THREE.MeshStandardMaterial({color:0xe7e5e4,side:THREE.DoubleSide,roughness:1});for(let i=0;i<70;i++){const m=new THREE.Mesh(new THREE.PlaneGeometry(.08+Math.random()*.08,.06+Math.random()*.08),pm);m.position.copy(n59.position);m.position.x+=(Math.random()-.5)*.6;m.position.y+=(Math.random()-.5)*.9;m.userData.v=new THREE.Vector3((Math.random()-.5)*2.4,Math.random()*2.2,(Math.random()-.5)*2.4);S.add(m);pp.push(m)}S.remove(n59);
 st.upd.push(dt=>pp.forEach(m=>{const v=m.userData.v;v.y-=dt*1.1;v.multiplyScalar(Math.pow(.6,dt));m.position.addScaledVector(v,dt);m.rotation.x+=dt*5;m.rotation.z+=dt*4;if(m.position.y<.01){m.position.y=.01;v.set(0,0,0)}}));
 await p3Cap(st,[`${hxId()} comes apart like paper.`],900);p3Say(`${N}. All present.`);await p3Cap(st,[`"…${N}. All present."`],1000);p3CapClr(st);
 await turnBack(1400);await p3Cap(st,['everyone leaves.'],200);
 cards.forEach((c,i)=>{const d=(i%10)*120+Math.floor(i/10)*60;setTimeout(()=>{const z0=c.position.z;p3Tw(st,3200,k=>{c.position.z=z0-k*18;c.userData.mats.forEach(m=>m.opacity=1-k)})},d)});
 for(const f of fls){await p3W(700);p3Noise(.15,.25,120);f.sp.intensity=0;f.lamp.material.color.setHex(0x222222)}
 const spt=new THREE.SpotLight(0xffffff,2.2,8,.35,.6,1);spt.position.set(ep.x,6,ep.z);spt.target.position.set(ep.x,0,ep.z);S.add(spt,spt.target);
 const c1=C.position.clone();await p3Tw(st,2400,k=>{C.position.set(c1.x+(ep.x-c1.x)*k,c1.y+(2.6-c1.y)*k,c1.z+(ep.z+1.7-c1.z)*k);C.lookAt(ep.x,0,ep.z)});p3CapClr(st);
 const bm=p3Mask('',{col:0xf0ebe0});bm.userData.fm.map=new THREE.CanvasTexture(p3BlankTex(1));bm.userData.fm.map.encoding=THREE.sRGBEncoding;bm.userData.fm.alphaTest=.5;bm.userData.fm.transparent=true;bm.userData.b.visible=false;bm.position.set(ep.x,4,ep.z);bm.rotation.x=Math.PI/2;S.add(bm);
 await p3Tw(st,3200,k=>{bm.position.y=4-k*3.98;bm.rotation.z=k*2.2;bm.position.x=ep.x+Math.sin(k*9)*.15*(1-k)});p3Noise(.12,.1,1400);await p3W(1300);
 await p3Tw(st,1400,k=>{bm.rotation.x=Math.PI/2-Math.PI*k;bm.position.y=.02+Math.sin(k*Math.PI)*.25});await p3W(900);
 await p3Cap(st,['you won.',{t:'nobody remembers what.',q:1}],1800);p3CapClr(st);
 save('B');try{localStorage.setItem('p2Blank','1');if(me)localStorage.setItem('p2BlankOn',me.name)}catch(e){}
 await p3Gift(st,`<img src="${p3BlankTex().toDataURL()}" alt="" style="object-fit:contain;background:#000"><b>🎭 The Blank Mask</b><small>card frame + title "ผู้ลืม"</small><small style="margin-top:6px">equipped on ${p3Esc(me?nm1(me.name):'your card')} · toggle it in Arcade</small>`,'continue');
 await p3Fade(st,1,900);st.end();P3.st=null;await p2Say(['the roster says '+N+'.',{t:'it always did.',q:1}])}
/* ---------- the upgraded card · พชร (ไม่กลัวแล้ว) ---------- */
function p2UOn(){try{return localStorage.getItem('p2U')==='1'}catch(e){return false}}
function p2Upg(){if(p2Upg.done||!p2UOn())return;p2Upg.done=1;const P=RGP.find(p=>p.name===P2_PAC);if(!P)return;
 P.s=[9.5,9,9,9,9.5];P.ov=9.2;P.p2u=1;P.notes={pros:['เรียนเก่ง','คุยง่ายกับเพื่อน','ได้ยินแล้ว'],cons:['ดำ']};
 try{CARD_QUOTE[P2_PAC]="I'm not scared anymore."}catch(e){}
 try{FX[P2_PAC]={pa:{n:'เพื่อนนับแล้ว',d:'ทั้งทีมดาเมจ +20% (มีผลแม้อยู่สำรอง) · ศัตรูพลาด 15% · ดูดเลือด 20% · รับดาเมจ −15% · คริติคอล +15%',aura:{dmg:.2,enemyMiss:.15},lifesteal:.2,inMul:.85,crit:.15},ul:{n:'ไม่กลัวอีกแล้ว',d:'ดาเมจ 35+Academic×3 ทะลุโล่ · ศัตรูใบ้ 2 เทิร์น · ทั้งทีมโล่ 40%',dmg:[35,0,3],pierce:1,silence:2,teamShield:.4},qk:{n:'—',d:'—'}}}catch(e){}
 try{RG_SK[P2_PAC]=[{n:'เรียนเก่ง',d:'โจมตี 20+Academic×4 ทะลุโล่',mp:30,cd:2,e:{dmg:[20,0,4],pierce:1}},{n:'คุยง่ายกับเพื่อน',d:'ทั้งทีมฟื้น 20% และตัวสำรอง Ult +25',mp:25,cd:3,e:{healTeam:.2,benchUlt:25}}]}catch(e){}
 try{RG_SK2[P2_PAC]=[{n:'ได้ยินแล้ว',d:'หลบการโจมตีครั้งถัดไป คริติคอลครั้งถัดไป และ Mana +15',mp:15,cd:3,e:{dodgeNext:1,critNext:1,mana:15}},{n:'ดูดพลังเงา',d:'ดาเมจ 18+Academic×3 ดูดเลือด 50%',mp:30,cd:3,e:{dmg:[18,0,3],lifesteal:.5}}]}catch(e){}
 try{TRUMP[P2_PAC]={n:'ไม่กลัวอีกแล้ว',ic:'🌕',d:'ดาเมจ 70 ทะลุโล่ · ศัตรูทุกคนพลาดครั้งถัดไป · ทั้งทีมโล่ 50%'}}catch(e){}
 try{BR_HP[P2_PAC]=1350;const k=BR_K[P2_PAC];if(k){k.t='Fearless Guy';k.wp=Object.assign({},k.wp,{d:34,fx:{ls:.25}});k.ab=Object.assign({},k.ab,{cd:6});k.ul={n:'ไม่กลัวอีกแล้ว',ic:'🌕',e:{freeze:1.4,nuke:300,invuln:1.5,dmgUp:[1.3,5]}}}}catch(e){}}
p2Upg();

/* ---------- 👁️ he.exe hub in the Arcade: story reader + chapter replays ---------- */
const HX_STORY=[
 {part:1,id:'pro',t:'Prologue · The 59th',p:['There were always {N1} cadets in the class, but the roster only ever counted {N}. The {ORD} was Pachara: never in the class photo, never heard at roll call.','One night, during a game of hide-and-seek, his friend Ittiphat hid him in the storage room and went to fetch the seeker. Then the power went out. When the lights came back, the room was empty, and nobody had ever counted him missing.','What came back has no face of its own. It learned from the paper masks that a face is something you can take. Now it wears pieces of everyone.','Years later, a cadet opens a strange file called he.exe.']},
 {part:1,id:'c1',n:1,t:'Chapter 1 · Photo Day',p:['The parade ground in daylight. Bunting, confetti, a big camera on a tripod. The class lines up for the photo. Everyone is smiling.','Pachara waits at the far right, a step apart. "Everyone squeeze in!" The rows shuffle. He tries to step in. There\'s no room.','Flash. "Perfect. That\'s everyone!" The crowd leaves. He is still standing at the edge, alone, while the confetti keeps falling.',{q:'he waited his turn.'}]},
 {part:1,id:'c2',n:2,t:'Chapter 2 · Roll Call',p:['The dorm hallway at night, warm yellow lamps. The duty officer walks the line with a clipboard and counts out loud: "…{N3}, {N2}, {N1x}, {N}. All present."','Pachara stands at the very end with one hand raised. "here." Nobody turns.','"Lights out." The lamps go off one by one, from the far end toward you.',{q:'he said "here" every night.'}]},
 {part:1,id:'c3',n:3,t:'Chapter 3 · The Masks',p:['A dorm party: coloured lamps, balloons, a cake. Ittiphat hands out paper masks printed from the card photos. "Guess who\'s behind the mask!"','He runs out just before he reaches Pachara. "Sorry, next round!" Pachara laughs it off.','The masked crowd dances. Nobody can tell who anyone is. The only one without a mask is the only one nobody looks at. One spare mask falls face-up on the floor.',{q:'he learned that a face can be worn.'}]},
 {part:1,id:'c4',n:4,t:'Chapter 4 · Lights Out',p:['Hide-and-seek. Ittiphat grabs Pachara\'s hand: "Best hiding spot in the dorm. Nobody will find you." He tucks him into the storage room, tapes the handle with 😜 tape as a joke, and runs to bring the seeker.','The party lamps flicker. Then the power goes out. Silence. One knock. Then nothing.','The lights come back. The tape is still on the handle. Ittiphat tears it off. The room is dark and empty. He calls Pachara\'s name down the hallway. Nobody else looks up.','The officer\'s clipboard: "{N} present."',{q:'the roster always said {N}.'}]},
 {part:1,id:'c5',n:5,t:'Chapter 5 · Count Again',p:['The present day. The same party room, today\'s cadets in rows like a class photo, in full colour. The camera pans across every face. One of them is very slightly wrong.','The camera stops where the old mask lay. The floor is empty.','The credits roll: "he.exe · thank you for playing · THE END." One line reads "#{N1} .......... ????". THE END turns into THE {ORDU}.',{q:'he learned to wear faces. count again.'}]},
 {part:1,id:'c6',n:6,t:'Night 6 · The Storage Room',p:['One long roll call. Every face is a little distorted. The rules sheet lies. The only real cadet is the one who blinks.','The storage room door is ajar. On {N} hooks hang {N} paper masks, every classmate\'s face. The {ORD} hook is empty.','A shape in the corner turns around. It is wearing your face. "thank you for letting me in."','Outside the door, Ittiphat stands with the tape in his hand. He never stopped looking.',{q:'#{N1} has been counted.'}]},
 {part:2,id:'a1',n:1,t:'Act 1 · One Name Too Many',p:['After the app was renamed, #{N1} slipped into the roster. The count in the header is one too many. A card wears your face, with a blurred name.','"just borrowing it." Three taps and your face comes back. The card goes blank: no stats, overall "?". Without a face, the app can\'t rate him.',{q:'no face, no count.'}]},
 {part:2,id:'a2',n:2,t:'Act 2 · Three Forms',p:['He tries on Pachara\'s three cards. Behind each one, a note.','Shadow: photo day, standing at the edge. Nobody made room.','Knight: a notebook drawing of a knight in black armour. "if I\'m strong enough, will anyone see me?" The 10/10/10 stats were never a joke. They were what he believed it would take.','Farmer: "I don\'t need to be first. I just want someone to call my name."','The roster said {N} because his name was never written on the list.',{q:'I tried being everything.'}]},
 {part:2,id:'a3',n:3,t:'Act 3 · The Storage Room',p:['A door behind the dorm stands open. Inside, {N} hooks, one mask for everyone, every mask turned to the wall. The masks were printed from card photos. Every card in this app is a mask he could wear.','You hang the fallen masks back on their hooks. The last one on the floor has your face. You hang it, or you keep it.','When you turn to leave, every mask has turned to face you. The light dies. Somewhere down the hall, someone knocks back.']},
 {part:2,id:'a4',n:4,t:'Act 4 · The Knock',p:['Ittiphat\'s notes slide down the hallway: "I check the door every night." "There was a knock that night. I thought it was the music." "I\'m the loudest one in our class. I never listened for the quiet ones."','Behind five frosted doors, his memories as shadows: roll call, where he answered and nobody wrote it down. The cafeteria, the empty seat beside him. The bus that counted {N} and drove off. The exam hall, his name skipped. The dorm at night, one knock, then no more knocking.','A tall shape waits at the end of the hall. At the last door, with no name, you hold "I\'m here" while two pairs of hands press on the glass.','The knock that night was Pachara saying "here", the only way he could. That is why #{N1} can\'t wear Ittiphat\'s face: you can\'t wear the face of someone still looking for you.',{q:'here.'}]},
 {part:2,id:'a5',n:5,t:'Act 5 · Count Again',p:['Night roll call on the parade ground. "…{N2}, {N1x}, {N}. All present." Every card turns to the empty {ORD} spot, and #{N1} steps into it.','You fight as Pachara. #{N1} repeats every move a beat late, the part of him that got tired of waiting. Every hit gives back a letter of his name: P-A-C-H-A-R-A.','He drops to one knee. "say it, then. or finish it."']},
 {part:3,id:'eA',e:'A',t:'Ending A · Present',p:['You call his name. The mask cracks and falls, and underneath is just a cadet in uniform.','"…{N}, {N1}. All present."','Pachara: "I\'m not scared anymore."','The camera rises over all {N1} of them in formation. The app is quiet for good. His card finally carries his own face, and his own strength.',{q:'{N1}/{N1}. found you.'}]},
 {part:3,id:'eB',e:'B',t:'Ending B · {N}',p:['#{N1} comes apart like paper. "…{N}. All present." Everyone leaves, and the floodlights go out one by one.','A blank mask drifts down and lands in the empty spot.',{q:'you won. nobody remembers what.'},'Sometimes, if you wait long enough, the blank mask remembers a name for a second.']},
 {part:3,id:'eC',e:'C',t:'Ending C · Uncounted',p:['Nobody says anything. He walks off the parade ground, uncounted, like every night before.',{q:'"it\'s okay. I\'m used to it."'}]},
 {part:3,id:'ans',t:'What it all meant',p:['He never wanted to hurt anyone. He borrowed faces to get into a count that had never included him.','The knock in the storage room was "here." The masks were the only way anyone ever looked at him. The roster said {N} because nobody wrote his name down, so there was nothing to notice when he was gone.','he.exe is a file that kept the place of a name nobody wrote. It stays slightly open.','Nobody died. It was an accident. The horror was only ever the forgetting.']}];
function hxStoryVars(t){const N=hxN();return String(t).replace(/\{N1x\}/g,N-1).replace(/\{N2\}/g,N-2).replace(/\{N3\}/g,N-3).replace(/\{N1\}/g,N+1).replace(/\{N\}/g,N).replace(/\{ORDU\}/g,hxOrd(N+1)).replace(/\{ORD\}/g,hxOrd(N+1).toLowerCase())}
function hxP1N(){try{return hxProg().n||0}catch(e){return 0}}
function hxDoneAny(){const s=p2S();return (s.act||0)>5||!!s.ending||!!s.seenE}
function hxStoryOpen(c){const s=p2S(),p1=hxP1N(),all=hxDoneAny(),seenE=Object.assign({},s.seenE||{});if(s.ending)seenE[s.ending]=1;
 const open=c=>all||c.id==='pro'||(c.part===1&&p1>=c.n)||(c.part===2&&(s.act||0)>c.n)||(c.part===3&&c.e&&seenE[c.e]);
 const tab=hxStoryOpen.tab||1;arena.hidden=false;document.body.style.overflow='hidden';G=null;document.getElementById('arTitle').textContent='👁️ he.exe';arRound.textContent='📖 Story';
 const L=HX_STORY.filter(c=>c.part===tab);
 arBody.innerHTML=`<div class="ar-wrap hxs"><p class="ar-h">📖 he.exe · เรื่องทั้งหมด</p><p class="ar-sub">${all?'ปลดล็อกครบทุกบทแล้ว':'บทจะปลดล็อกตามที่เล่นถึง'}</p>
  <div class="ac-btns main">${[[1,'Part 1'],[2,'Part 2'],[3,'Endings']].map(([k,n])=>`<button data-st="${k}" class="${tab===k?'on':''}">${n}</button>`).join('')}</div>
  ${L.map(c=>open(c)?`<details class="hxs-c"${c.id==='pro'||c.id==='eA'?' open':''}><summary>${p3Esc(hxStoryVars(c.t))}</summary>${c.p.map(x=>typeof x==='string'?`<p>${p3Esc(hxStoryVars(x))}</p>`:`<p class="q">${p3Esc(hxStoryVars(x.q))}</p>`).join('')}</details>`:`<div class="hxs-c lk"><b>🔒 ${p3Esc(hxStoryVars(c.t).replace(/·.*/,'· ???'))}</b></div>`).join('')}
  <button class="ar-btn" data-st="back" style="justify-content:center;margin-top:12px">← he.exe</button></div>`;
 arBody.querySelectorAll('[data-st]').forEach(b=>b.onclick=()=>{const k=b.dataset.st;if(k==='back')return menu('hx');hxStoryOpen.tab=+k;hxStoryOpen()})}
/* chapter replay: runs a 3D act without touching saved progress (except Ending A's reward) */
async function hxReplay(a){if(P3.busy)return;P3.busy=1;const snap=JSON.stringify(p2S());const s=p2S();s.act=a;s.replay=1;if(a===4)delete s.m4;p2W(s);arena.hidden=true;document.body.style.overflow='';
 const ok=await p3Ok();if(!ok){P3.busy=0;localStorage.setItem('p2',snap);toast('3D โหลดไม่ได้บนเครื่องนี้');return menu('hx')}
 try{await [p3Act3,p3Act4,p3Act5][a-3]()}catch(e){console.error(e);try{P3.st&&P3.st.end()}catch(_){}P3.st=null}
 const after=p2S(),o=JSON.parse(snap);o.seenE=Object.assign({},o.seenE||{});if(o.ending)o.seenE[o.ending]=1;if(a===5&&after.ending){o.seenE[after.ending]=1;if(after.ending==='A'||!o.ending)o.ending=after.ending;if(!o.act||o.act<6)o.act=6}
 try{localStorage.setItem('p2',JSON.stringify(o))}catch(e){}P3.busy=0;if(P2H){P2H.o.stop();P2H=null}document.title='PCM GAME';arena.hidden=false;document.body.style.overflow='hidden';menu('hx')}
function hxHubOn(){try{return hxP1N()>0||hxLive()||(p2S().act||0)>0}catch(e){return false}}
(function(){const c=document.createElement('style');c.textContent=`.hxs-c{margin:8px 0;padding:10px 14px;border-radius:14px;background:rgba(0,0,0,.25);border:1px solid rgba(255,255,255,.08)}.hxs-c summary{cursor:pointer;font-weight:600}.hxs-c p{margin:8px 0;line-height:1.7;font-size:14px}.hxs-c p.q{color:#a8a29e;font-style:italic;font-family:ui-monospace,monospace}.hxs-c.lk{opacity:.5}`;document.head.appendChild(c)})();

/* ===== 💎 เรียงแถว 49 · match-3 (Arcade) ===== */
const M3_SH=['hex','star','circle','diamond','tri','square'];
const M3_C=['#7F77DD','#D85A30','#378ADD','#1D9E75','#EF9F27','#D4537E'];
const M3_K={'พชร เพชรโชติ':'col','บูรพา อาชากุลวาณิช':'bomb','ภารุจ ตั้งเทียนทอง':'row'};
const M3_KN={col:['🌑','ล้างทั้งคอลัมน์'],row:['🌊','ล้างทั้งแถว'],bomb:['💣','ระเบิด 3×3'],color:['✨','ล้างเม็ดสีตัวเองทั้งกระดาน'],time:['⏱️','+5 วิ (บอส: +2 ตา)'],cross:['✚','ล้างแถว + คอลัมน์']};
const M3_N=7;
function m3Kind(p){if(M3_K[p.name])return M3_K[p.name];let h=0;for(const c of p.name)h=(h*31+c.charCodeAt(0))>>>0;return ['col','row','bomb','color','time','cross'][h%6]}
function m3Mul(p){const o=p.ov||0;let m=o>=4.5?1.5:o>=4?1.3:o>=3.5?1.15:1;try{if(typeof WIN!=='undefined'&&WIN[p.name])m*=1.1}catch(e){}return m}
function m3Load(){try{return Object.assign({team:[],mode:'time',best:{},q:''},JSON.parse(localStorage.getItem('m3')||'{}'))}catch(e){return {team:[],mode:'time',best:{},q:''}}}
let M3S=m3Load();function m3Save(){try{const{q,...o}=M3S;localStorage.setItem('m3',JSON.stringify(o))}catch(e){}}
function m3Pool(){try{return ALLP().filter(p=>!p.npc)}catch(e){return PEOPLE.slice()}}
function m3Shape(x,s,cx,cy,r){x.beginPath();if(s==='circle'){x.arc(cx,cy,r,0,7);return}if(s==='square'){const a=r*.86;x.roundRect?x.roundRect(cx-a,cy-a,a*2,a*2,r*.25):x.rect(cx-a,cy-a,a*2,a*2);return}if(s==='diamond'){x.moveTo(cx,cy-r);x.lineTo(cx+r,cy);x.lineTo(cx,cy+r);x.lineTo(cx-r,cy);x.closePath();return}if(s==='tri'){x.moveTo(cx,cy-r);x.lineTo(cx+r*1.03,cy+r*.8);x.lineTo(cx-r*1.03,cy+r*.8);x.closePath();return}const k=s==='hex'?6:10;for(let i=0;i<k;i++){const a=-Math.PI/2+i*2*Math.PI/k,rr=s==='star'&&i%2?r*.52:r;i?x.lineTo(cx+Math.cos(a)*rr,cy+Math.sin(a)*rr):x.moveTo(cx+Math.cos(a)*rr,cy+Math.sin(a)*rr)}x.closePath()}
function m3Icon(t,sz=34){const c=document.createElement('canvas');const d=Math.min(2,devicePixelRatio||1);c.width=c.height=sz*d;c.style.width=c.style.height=sz+'px';const x=c.getContext('2d');x.scale(d,d);x.fillStyle=M3_C[t];m3Shape(x,M3_SH[t],sz/2,sz/2,sz*.44);x.fill();return c}
/* ---------- setup ---------- */
function m3Open(){arena.hidden=false;document.body.style.overflow='hidden';G=null;M3G=null;document.getElementById('arTitle').textContent='💎 เรียงแถว 49';arRound.textContent='';
 const pool=m3Pool(),S=M3S;S.team=S.team.filter(n=>pool.some(p=>p.name===n)).slice(0,6);
 const tp=S.team.map(n=>pool.find(p=>p.name===n));
 const list=pool.filter(p=>!S.q||p.name.includes(S.q));
 arBody.innerHTML=`<div class="ar-wrap m3s"><p class="ar-h">💎 เรียงแถว 49</p><p class="ar-sub">เลือกทีม 6 คน · แต่ละคนเป็นเม็ดคนละรูปทรงและสี · จับ 3 เม็ดขึ้นไปเพื่อทำแต้ม · เต็มเกจแล้วกดใช้ท่าพิเศษ</p>
  <div class="ac-btns main">${[['time','⏱️ Time Attack · 60 วิ'],['boss','👑 Boss · 25 ตา']].map(([k,l])=>`<button data-m="${k}" class="${S.mode===k?'on':''}">${l}</button>`).join('')}</div>
  <p class="mv-s">🏅 สถิติดีสุด · ⏱️ ${(S.best.time||0).toLocaleString()} · 👑 ${S.best.boss?('ชนะ '+S.best.boss+' ครั้ง'):'-'}</p>
  <div class="m3-team">${[0,1,2,3,4,5].map(k=>{const p=tp[k];return `<button class="m3-slot${p?'':' e'}" data-x="${k}"><span class="ic" data-ic="${k}"></span>${p?`<img src="${p.img}" alt=""><b>${esc(pkN(p))}</b><small>${M3_KN[m3Kind(p)][0]} ${M3_KN[m3Kind(p)][1]}</small>`:'<b>ว่าง</b><small>แตะรายชื่อ</small>'}</button>`}).join('')}</div>
  <div class="m3-row"><button class="ar-btn" data-a="rnd">🎲 สุ่มทีม</button><button class="ar-btn" data-a="clr">ล้าง</button></div>
  <input id="m3Q" class="net-q" type="search" placeholder="🔍 ค้นหาชื่อ…" value="${esc(S.q||'')}">
  <div class="net-grid">${list.map(p=>`<button class="net-pk${S.team.includes(p.name)?' on':''}" data-p="${esc(p.name)}"><img src="${p.img}" alt="" loading="lazy"><b>${esc(pkN(p))}</b></button>`).join('')}</div>
  <div class="net-bar"><button class="ar-btn" data-a="back">←</button><button class="ar-btn pri" data-a="go" ${S.team.length===6?'':'disabled'}>▶️ เริ่ม ${S.team.length<6?`(อีก ${6-S.team.length})`:''}</button></div></div>`;
 arBody.querySelectorAll('[data-ic]').forEach(e=>e.appendChild(m3Icon(+e.dataset.ic,26)));
 const q=document.getElementById('m3Q');q.oninput=()=>{S.q=q.value.trim();const y=q.selectionStart;m3Open();const q2=document.getElementById('m3Q');q2.focus();try{q2.setSelectionRange(y,y)}catch(e){}};
 arBody.querySelectorAll('[data-m]').forEach(b=>b.onclick=()=>{S.mode=b.dataset.m;m3Save();m3Open()});
 arBody.querySelectorAll('[data-x]').forEach(b=>b.onclick=()=>{const k=+b.dataset.x;if(S.team[k]){S.team.splice(k,1);m3Save();m3Open()}});
 arBody.querySelectorAll('[data-p]').forEach(b=>b.onclick=()=>{const n=b.dataset.p;if(S.team.includes(n))S.team=S.team.filter(x=>x!==n);else if(S.team.length<6)S.team.push(n);else return toast('ทีมเต็มแล้ว 6 คน');m3Save();const y=arBody.scrollTop;m3Open();arBody.scrollTop=y});
 arBody.querySelectorAll('[data-a]').forEach(b=>b.onclick=()=>{const a=b.dataset.a;if(a==='back')return menu('arc');if(a==='clr'){S.team=[];m3Save();return m3Open()}if(a==='rnd'){S.team=rgShuf(pool.map(p=>p.name)).slice(0,6);m3Save();return m3Open()}if(a==='go'&&S.team.length===6)m3Start()})}
/* ---------- game ---------- */
let M3G=null;
function m3Start(){const pool=m3Pool(),team=M3S.team.map(n=>pool.find(p=>p.name===n)).filter(Boolean);if(team.length<6)return m3Open();
 const imgs=team.map(p=>{const im=new Image();im.src=p.img;return im});
 const g={team,imgs,mode:M3S.mode,score:0,combo:0,maxC:0,time:60,moves:25,busy:false,sel:null,ult:[0,0,0,0,0,0],pend:null,b:[],fx:[],pops:[],t:0,idle:0,ended:false,sp:0,mul:team.map(m3Mul),x59:(()=>{try{return localStorage.getItem('hxEx')!=='1'}catch(e){return true}})()};
 if(g.mode==='boss'){const bp=rgPick(pool.filter(p=>!team.includes(p)));g.boss={p:bp,hp:1500,mx:1500,img:(()=>{const im=new Image();im.src=bp.img;return im})(),every:4}}
 M3G=g;g.b=[...Array(M3_N)].map(()=>Array(M3_N).fill(null));for(let y=0;y<M3_N;y++)for(let x=0;x<M3_N;x++){let t;do{t=Math.floor(Math.random()*6)}while((x>=2&&g.b[y][x-1].t===t&&g.b[y][x-2].t===t)||(y>=2&&g.b[y-1][x].t===t&&g.b[y-2][x].t===t));g.b[y][x]=m3Gem(t,-(M3_N-y)*1.2)}
 arRound.textContent=g.mode==='boss'?'👑 Boss':'⏱️ Time Attack';
 arBody.innerHTML=`<div class="ar-wrap m3g"><div class="m3-hd"><div><small>Score</small><b id="m3Sc">0</b></div><div><small id="m3L">${g.mode==='boss'?'ตาที่เหลือ · คอมโบ':'เวลา · คอมโบ'}</small><b id="m3Tm"></b></div></div>
  ${g.boss?`<div class="m3-boss"><img src="${g.boss.p.img}" alt=""><div><b>👑 ${esc(nm1(g.boss.p.name))}</b><small>ทุก 4 ตาจะล็อก 3 เม็ดเป็นหิน · จับเม็ดข้างหินเพื่อทุบ</small><span class="m3-hp"><i id="m3Hp" style="width:100%"></i></span></div></div>`:''}
  <div class="m3-tm">${team.map((p,k)=>`<button class="m3-u" data-u="${k}"><span data-ic="${k}"></span><em>${esc(pkN(p))}</em><i><s id="m3U${k}"></s></i></button>`).join('')}</div>
  <div class="m3-cvw"><canvas id="m3C"></canvas><div class="m3-spl" id="m3Spl" hidden></div></div>
  <div class="m3-strip" id="m3St">จับ 3 เม็ดขึ้นไป · 4 เม็ด = เม็ดสายฟ้า · 5 เม็ด = เม็ดระเบิด</div>
  <div class="m3-row"><button class="ar-btn" data-a="quit">✕ ออก</button><button class="ar-btn" data-a="mix">🔀 สลับกระดาน</button></div></div>`;
 arBody.querySelectorAll('[data-ic]').forEach(e=>e.appendChild(m3Icon(+e.dataset.ic,24)));
 arBody.querySelectorAll('[data-u]').forEach(b=>b.onclick=()=>m3UseUlt(+b.dataset.u));
 arBody.querySelector('[data-a=quit]').onclick=()=>{g.ended=true;M3G=null;m3Open()};
 arBody.querySelector('[data-a=mix]').onclick=()=>{if(g.busy||g.ended)return;m3Shuffle(g);if(g.mode==='boss'){g.moves=Math.max(0,g.moves-1);m3Hud(g)}};
 const cv=document.getElementById('m3C'),W=Math.min(arBody.clientWidth-24,420),d=Math.min(2,devicePixelRatio||1);cv.style.width=cv.style.height=W+'px';cv.width=cv.height=Math.round(W*d);g.cv=cv;g.cx=cv.getContext('2d');g.cx.scale(d,d);g.W=W;g.cs=W/M3_N;
 m3Input(g);let last=performance.now();const loop=now=>{if(M3G!==g||!document.body.contains(cv))return;const dt=Math.max(0,Math.min(.05,(now-last)/1000));last=now;m3Tick(g,dt);m3Draw(g);requestAnimationFrame(loop)};requestAnimationFrame(loop);m3Hud(g);
 setTimeout(()=>m3Resolve(g,null),60)}
let M3_ID=0;function m3Gem(t,dy=0){return {t,id:++M3_ID,dy,sp:null,stone:0,x59:0,a:1,s:1}}
function m3Hud(g){const sc=document.getElementById('m3Sc');if(!sc)return;sc.textContent=Math.round(g.score).toLocaleString();document.getElementById('m3Tm').innerHTML=(g.mode==='boss'?`${g.moves}`:`0:${String(Math.max(0,Math.ceil(g.time))).padStart(2,'0')}`)+(g.combo>1?` <span style="color:#EF9F27;font-size:14px">×${g.combo}</span>`:'');
 g.ult.forEach((u,k)=>{const e=document.getElementById('m3U'+k);if(e){e.style.width=Math.min(100,u)+'%';e.style.background=M3_C[k];e.parentElement.parentElement.classList.toggle('rdy',u>=100)}});
 if(g.boss){const h=document.getElementById('m3Hp');if(h)h.style.width=Math.max(0,g.boss.hp/g.boss.mx*100)+'%'}
 const st=document.getElementById('m3St');if(st&&!g.pend){const r=g.ult.findIndex(u=>u>=100);st.innerHTML=r>=0?`${M3_KN[m3Kind(g.team[r])][0]} <b>${esc(nm1(g.team[r].name))} พร้อม</b> · แตะรูปเขาด้านบนเพื่อใช้ ${M3_KN[m3Kind(g.team[r])][1]}`:'จับ 3 เม็ดขึ้นไป · 4 เม็ด = เม็ดสายฟ้า · 5 เม็ด = เม็ดระเบิด'}}
function m3Tick(g,dt){g.t+=dt;for(const row of g.b)for(const c of row)if(c&&c.dy<0){c.dy=Math.min(0,c.dy+dt*9)}
 g.fx=g.fx.filter(f=>(f.l-=dt)>0);g.pops=g.pops.filter(f=>(f.l-=dt)>0);
 if(!g.ended&&g.mode==='time'){g.time-=dt;if(Math.ceil(g.time)!==g.lastT){g.lastT=Math.ceil(g.time);m3Hud(g)}if(g.time<=0&&!g.busy)m3End(g)}
 if(!g.busy&&!g.ended){g.idle+=dt;if(g.idle>6&&!g.hint){g.hint=m3FindMove(g)}}}
function m3Draw(g){const x=g.cx,cs=g.cs,W=g.W;x.clearRect(0,0,W,W);x.fillStyle='rgba(0,0,0,.28)';x.beginPath();x.roundRect?x.roundRect(0,0,W,W,14):x.rect(0,0,W,W);x.fill();
 for(let yy=0;yy<M3_N;yy++)for(let xx=0;xx<M3_N;xx++){if((xx+yy)%2){x.fillStyle='rgba(255,255,255,.03)';x.fillRect(xx*cs,yy*cs,cs,cs)}}
 const hint=g.hint&&Math.sin(g.t*6)>0?g.hint:null;
 for(let yy=0;yy<M3_N;yy++)for(let xx=0;xx<M3_N;xx++){const c=g.b[yy][xx];if(!c)continue;const cx=xx*cs+cs/2+(c.ox||0)*cs,cy=(yy+c.dy)*cs+cs/2+(c.oy||0)*cs,r=cs*.42*c.s;if(cy<-cs)continue;x.save();x.globalAlpha=c.a;
  if(c.x59){x.fillStyle='#050505';x.beginPath();x.arc(cx,cy,r,0,7);x.fill();x.fillStyle='#f5f5f4';x.fillRect(cx-r*.32,cy-r*.12,r*.16,r*.16);x.fillRect(cx+r*.16,cy-r*.12,r*.16,r*.16);x.restore();continue}
  if(c.stone){x.fillStyle='#57534e';x.beginPath();x.roundRect?x.roundRect(cx-r,cy-r,r*2,r*2,r*.3):x.rect(cx-r,cy-r,r*2,r*2);x.fill();x.strokeStyle='#292524';x.lineWidth=2;x.beginPath();x.moveTo(cx-r*.5,cy-r*.6);x.lineTo(cx,cy);x.lineTo(cx+r*.3,cy+r*.7);x.stroke();x.restore();continue}
  x.fillStyle=M3_C[c.t];m3Shape(x,M3_SH[c.t],cx,cy,r);x.fill();
  const im=g.imgs[c.t],fr=r*.46;x.save();x.beginPath();x.arc(cx,cy+(M3_SH[c.t]==='tri'?r*.18:0),fr,0,7);x.clip();if(im.complete&&im.naturalWidth){const w=im.naturalWidth,h=im.naturalHeight,sw=w*.5;x.drawImage(im,(w-sw)/2,h*.08,sw,sw,cx-fr,cy-fr+(M3_SH[c.t]==='tri'?r*.18:0),fr*2,fr*2)}else{x.fillStyle='rgba(255,255,255,.25)';x.fill()}x.restore();
  x.strokeStyle='rgba(255,255,255,.85)';x.lineWidth=1.5;x.beginPath();x.arc(cx,cy+(M3_SH[c.t]==='tri'?r*.18:0),fr,0,7);x.stroke();
  if(c.sp==='h'||c.sp==='v'){x.strokeStyle='#fff';x.lineWidth=2.5;x.globalAlpha=c.a*(.6+.4*Math.sin(g.t*8));x.beginPath();if(c.sp==='h'){x.moveTo(cx-r,cy-r*.75);x.lineTo(cx+r,cy-r*.75);x.moveTo(cx-r,cy+r*.75);x.lineTo(cx+r,cy+r*.75)}else{x.moveTo(cx-r*.75,cy-r);x.lineTo(cx-r*.75,cy+r);x.moveTo(cx+r*.75,cy-r);x.lineTo(cx+r*.75,cy+r)}x.stroke()}
  if(c.sp==='nova'){x.strokeStyle='#fff';x.lineWidth=3;x.globalAlpha=c.a*(.5+.5*Math.sin(g.t*10));x.beginPath();x.arc(cx,cy,r*1.08,0,7);x.stroke()}
  x.restore();
  if(g.sel&&g.sel[0]===xx&&g.sel[1]===yy){x.strokeStyle='#378ADD';x.lineWidth=3;x.strokeRect(xx*cs+3,yy*cs+3,cs-6,cs-6)}
  if(hint&&((hint[0]===xx&&hint[1]===yy)||(hint[2]===xx&&hint[3]===yy))){x.strokeStyle='rgba(255,255,255,.6)';x.lineWidth=2;x.strokeRect(xx*cs+5,yy*cs+5,cs-10,cs-10)}}
 g.fx.forEach(f=>{x.save();x.globalAlpha=Math.min(1,f.l*3);x.fillStyle=f.c||'#fff';if(f.k==='row')x.fillRect(0,f.y*cs+cs*.35,W,cs*.3);else if(f.k==='col')x.fillRect(f.x*cs+cs*.35,0,cs*.3,W);else{x.beginPath();x.arc(f.x*cs+cs/2,f.y*cs+cs/2,cs*(1.6-f.l),0,7);x.fill()}x.restore()});
 g.pops.forEach(p=>{x.save();x.globalAlpha=Math.min(1,p.l*2);x.fillStyle='#fff';x.font='600 15px ui-monospace,monospace';x.textAlign='center';x.fillText(p.t,p.x*cs+cs/2,(p.y+.4-(.9-p.l))*cs);x.restore()});
 if(g.pend){x.save();x.fillStyle='rgba(0,0,0,.25)';x.fillRect(0,0,W,W);x.restore()}}
/* ---------- input ---------- */
function m3Input(g){const cv=g.cv;let st=null;const cell=e=>{const r=cv.getBoundingClientRect();return [Math.floor((e.clientX-r.left)/r.width*M3_N),Math.floor((e.clientY-r.top)/r.height*M3_N)]};
 cv.addEventListener('pointerdown',e=>{if(g.ended)return;e.preventDefault();const[x,y]=cell(e);if(x<0||y<0||x>=M3_N||y>=M3_N)return;st={x,y,px:e.clientX,py:e.clientY,id:e.pointerId,done:false};try{cv.setPointerCapture(e.pointerId)}catch(_){}});
 cv.addEventListener('pointermove',e=>{if(!st||st.done||e.pointerId!==st.id||g.pend)return;const dx=e.clientX-st.px,dy=e.clientY-st.py;if(Math.max(Math.abs(dx),Math.abs(dy))<g.cs*.35)return;st.done=true;const tx=st.x+(Math.abs(dx)>Math.abs(dy)?Math.sign(dx):0),ty=st.y+(Math.abs(dx)>Math.abs(dy)?0:Math.sign(dy));g.sel=null;m3TrySwap(g,st.x,st.y,tx,ty)});
 cv.addEventListener('pointerup',e=>{if(!st||e.pointerId!==st.id)return;const s=st;st=null;if(s.done)return;if(g.pend){m3FireUlt(g,s.x,s.y);return}if(g.sel){const[a,b]=g.sel;if(Math.abs(a-s.x)+Math.abs(b-s.y)===1){g.sel=null;return m3TrySwap(g,a,b,s.x,s.y)}if(a===s.x&&b===s.y){g.sel=null;return}}g.sel=[s.x,s.y]});
 cv.addEventListener('pointercancel',()=>st=null)}
const m3W=ms=>new Promise(r=>setTimeout(r,ms));
function m3Beep(f=520,d=.07,v=.05){try{const c=p2Ctx();if(!c||!(typeof SND==='undefined'||SND.on))return;const o=c.createOscillator(),ga=c.createGain();o.type='triangle';o.frequency.value=f;ga.gain.setValueAtTime(v,c.currentTime);ga.gain.exponentialRampToValueAtTime(.0001,c.currentTime+d);o.connect(ga).connect(c.destination);o.start();o.stop(c.currentTime+d+.02)}catch(e){}}
async function m3Anim(g,ms,fn){const t0=performance.now();await new Promise(r=>{const f=()=>{const k=Math.min(1,(performance.now()-t0)/ms);fn(k);if(k<1)requestAnimationFrame(f);else r()};f()})}
async function m3TrySwap(g,x1,y1,x2,y2){if(g.busy||g.ended||x2<0||y2<0||x2>=M3_N||y2>=M3_N)return;const A=g.b[y1][x1],B=g.b[y2][x2];if(!A||!B||A.stone||B.stone||A.x59||B.x59)return;g.busy=true;g.idle=0;g.hint=null;
 await m3Anim(g,130,k=>{A.ox=(x2-x1)*k;A.oy=(y2-y1)*k;B.ox=(x1-x2)*k;B.oy=(y1-y2)*k});A.ox=A.oy=B.ox=B.oy=0;g.b[y1][x1]=B;g.b[y2][x2]=A;
 const runs=m3Runs(g);if(!runs.length&&!(A.sp&&B.sp)){m3Beep(220,.08,.04);await m3Anim(g,130,k=>{A.ox=(x1-x2)*k;A.oy=(y1-y2)*k;B.ox=(x2-x1)*k;B.oy=(y2-y1)*k});A.ox=A.oy=B.ox=B.oy=0;g.b[y1][x1]=A;g.b[y2][x2]=B;g.busy=false;return}
 g.combo=0;if(A.sp&&B.sp&&!runs.length){const s=new Set();m3Blast(g,x2,y2,'cross',s);m3Blast(g,x2,y2,'bomb',s);await m3Clear(g,s,null)}
 await m3Resolve(g,[x2,y2]);m3AfterMove(g);g.busy=false}
function m3Runs(g){const b=g.b,out=[];const ok=(x,y)=>b[y][x]&&!b[y][x].stone&&!b[y][x].x59;
 for(let y=0;y<M3_N;y++){let x=0;while(x<M3_N){if(!ok(x,y)){x++;continue}let e=x;while(e+1<M3_N&&ok(e+1,y)&&b[y][e+1].t===b[y][x].t)e++;if(e-x>=2)out.push({d:'h',y,x0:x,x1:e,t:b[y][x].t,n:e-x+1});x=e+1}}
 for(let x=0;x<M3_N;x++){let y=0;while(y<M3_N){if(!ok(x,y)){y++;continue}let e=y;while(e+1<M3_N&&ok(x,e+1)&&b[e+1][x].t===b[y][x].t)e++;if(e-y>=2)out.push({d:'v',x,y0:y,y1:e,t:b[y][x].t,n:e-y+1});y=e+1}}return out}
function m3Blast(g,x,y,k,s){const add=(a,b)=>{if(a>=0&&b>=0&&a<M3_N&&b<M3_N)s.add(a+','+b)};
 if(k==='row'||k==='h'||k==='cross'){for(let i=0;i<M3_N;i++)add(i,y);g.fx.push({k:'row',y,l:.35})}
 if(k==='col'||k==='v'||k==='cross'){for(let i=0;i<M3_N;i++)add(x,i);g.fx.push({k:'col',x,l:.35})}
 if(k==='bomb'||k==='nova'){for(let a=-1;a<=1;a++)for(let b=-1;b<=1;b++)add(x+a,y+b);g.fx.push({k:'b',x,y,l:.45,c:'rgba(255,240,200,.8)'})}}
async function m3Clear(g,s,spawn){/* expand specials inside the set */let grew=true;const done=new Set();while(grew){grew=false;for(const k of [...s]){if(done.has(k))continue;done.add(k);const[x,y]=k.split(',').map(Number),c=g.b[y][x];if(c&&c.sp&&!(spawn&&spawn.x===x&&spawn.y===y)){const n0=s.size;m3Blast(g,x,y,c.sp,s);if(s.size>n0)grew=true;g.sp++}}}
 const cnt=[0,0,0,0,0,0];let pts=0,stoneHit=new Set();
 for(const k of s){const[x,y]=k.split(',').map(Number),c=g.b[y][x];if(!c)continue;if(c.stone){c.stone=0;stoneHit.add(k);continue}if(c.x59)continue;cnt[c.t]++;pts+=10*g.mul[c.t];
  [[1,0],[-1,0],[0,1],[0,-1]].forEach(([a,b])=>{const q=g.b[y+b]&&g.b[y+b][x+a];if(q&&q.stone){q.stone=0;g.pops.push({t:'🪨',x:x+a,y:y+b,l:.6})}})}
 const mult=1+Math.max(0,g.combo-1)*.5;pts*=mult;g.score+=pts;
 cnt.forEach((n,t)=>{if(n)g.ult[t]=Math.min(100,g.ult[t]+n*6)});
 if(g.boss){g.boss.hp=Math.max(0,g.boss.hp-pts*.6)}
 const fs=[...s].filter(k=>!stoneHit.has(k)&&!(spawn&&k===spawn.x+','+spawn.y)).map(k=>k.split(',').map(Number)).filter(([x,y])=>g.b[y][x]);
 if(fs.length){const c0=fs[0];g.pops.push({t:'+'+Math.round(pts),x:c0[0],y:c0[1],l:.9})}
 m3Beep(420+Math.min(8,g.combo)*70,.09,.05);
 await m3Anim(g,170,k=>fs.forEach(([x,y])=>{const c=g.b[y][x];if(c){c.a=1-k;c.s=1+k*.3}}));
 fs.forEach(([x,y])=>g.b[y][x]=null);if(spawn){const c=g.b[spawn.y][spawn.x];if(c){c.sp=spawn.sp;c.a=1;c.s=1}}
 m3Gravity(g);m3Hud(g);await m3W(230)}
function m3Gravity(g){for(let x=0;x<M3_N;x++){let w=M3_N-1;for(let y=M3_N-1;y>=0;y--){const c=g.b[y][x];if(c){if(w!==y){g.b[w][x]=c;g.b[y][x]=null;c.dy-=(w-y)}w--}}let k=0;for(let y=w;y>=0;y--){k++;const t=Math.floor(Math.random()*6);const c=m3Gem(t,-(w+1)-0.2*k);if(g.x59&&!g.has59&&Math.random()<1/350){c.x59=1;g.has59=1}g.b[y][x]=c}}}
async function m3Resolve(g,swapAt){g.busy=true;for(let guard=0;guard<40;guard++){const runs=m3Runs(g);if(!runs.length)break;g.combo++;g.maxC=Math.max(g.maxC,g.combo);const s=new Set();let spawn=null;
  for(const r of runs){if(r.d==='h')for(let x=r.x0;x<=r.x1;x++)s.add(x+','+r.y);else for(let y=r.y0;y<=r.y1;y++)s.add(r.x+','+y);
   if(r.n>=4&&!spawn){let px,py;if(swapAt&&((r.d==='h'&&swapAt[1]===r.y&&swapAt[0]>=r.x0&&swapAt[0]<=r.x1)||(r.d==='v'&&swapAt[0]===r.x&&swapAt[1]>=r.y0&&swapAt[1]<=r.y1))){[px,py]=swapAt}else if(r.d==='h'){px=(r.x0+r.x1)>>1;py=r.y}else{px=r.x;py=(r.y0+r.y1)>>1}
    spawn={x:px,y:py,sp:r.n>=5?'nova':(r.d==='h'?'v':'h')};if(g.mode==='time')g.time+=r.n>=5?2:1}}
  /* L / T shapes: a cell in both an h and a v run → nova */
  if(!spawn){const hs=new Set(),vs=new Set();runs.forEach(r=>{if(r.d==='h')for(let x=r.x0;x<=r.x1;x++)hs.add(x+','+r.y);else for(let y=r.y0;y<=r.y1;y++)vs.add(r.x+','+y)});for(const k of hs)if(vs.has(k)){const[x,y]=k.split(',').map(Number);spawn={x,y,sp:'nova'};break}}
  if(g.combo>=3)g.pops.push({t:`COMBO ×${g.combo}`,x:3,y:3,l:1});
  await m3Clear(g,s,spawn);swapAt=null}
 if(g.has59&&g.lastMove!==g.movesMade){/* #59 never stays */}if(!m3FindMove(g))await m3Shuffle(g);g.busy=false;m3Hud(g)}
function m3FindMove(g){const b=g.b,sw=(x1,y1,x2,y2)=>{const t=b[y1][x1];b[y1][x1]=b[y2][x2];b[y2][x2]=t};const ok=c=>c&&!c.stone&&!c.x59;
 for(let y=0;y<M3_N;y++)for(let x=0;x<M3_N;x++)for(const[a,c]of[[1,0],[0,1]]){const x2=x+a,y2=y+c;if(x2>=M3_N||y2>=M3_N||!ok(b[y][x])||!ok(b[y2][x2]))continue;sw(x,y,x2,y2);const r=m3Runs(g).length;sw(x,y,x2,y2);if(r)return [x,y,x2,y2]}return null}
async function m3Shuffle(g){g.busy=true;const cs=[];for(const row of g.b)for(const c of row)if(c&&!c.stone&&!c.x59)cs.push(c);for(let n=0;n<30;n++){const ts=rgShuf(cs.map(c=>c.t));cs.forEach((c,i)=>{c.t=ts[i];c.sp=null});if(!m3Runs(g).length&&m3FindMove(g))break}cs.forEach(c=>{c.dy=-.6});g.pops.push({t:'🔀',x:3,y:3,l:.8});await m3W(250);g.busy=false}
function m3AfterMove(g){g.movesMade=(g.movesMade||0)+1;
 for(const row of g.b)for(const c of row)if(c&&c.x59&&c.born!==undefined&&c.born<g.movesMade){c.x59=0;c.t=Math.floor(Math.random()*6)}for(const row of g.b)for(const c of row)if(c&&c.x59&&c.born===undefined)c.born=g.movesMade;
 if(g.mode==='boss'){g.moves--;if(g.boss.hp<=0)return m3End(g,true);if(g.moves<=0)return m3End(g,false);if(g.movesMade%g.boss.every===0){const free=[];g.b.forEach((row,y)=>row.forEach((c,x)=>{if(c&&!c.stone&&!c.x59&&!c.sp)free.push([x,y])}));rgShuf(free).slice(0,3).forEach(([x,y])=>{g.b[y][x].stone=1;g.pops.push({t:'🔒',x,y,l:.8})});m3Beep(140,.25,.06);if(!m3FindMove(g))m3Shuffle(g)}}
 m3Hud(g)}
/* ---------- ults ---------- */
function m3UseUlt(k){const g=M3G;if(!g||g.ended||g.busy||g.ult[k]<100)return;const p=g.team[k],kind=m3Kind(p);
 const spl=document.getElementById('m3Spl');if(spl){spl.hidden=false;spl.innerHTML=`<img src="${p.img}" alt=""><b>${M3_KN[kind][0]} ${esc(pkN(p))}</b><small>${M3_KN[kind][1]}</small>`;setTimeout(()=>{spl.hidden=true},900)}
 if(kind==='color'||kind==='time'){g.ult[k]=0;m3Hud(g);return m3FireUlt(g,-1,-1,k)}
 g.pend={k,kind};const st=document.getElementById('m3St');if(st)st.innerHTML=`${M3_KN[kind][0]} แตะช่องเป้าหมายบนกระดาน · <button class="m3-x" type="button">ยกเลิก</button>`;const x=st&&st.querySelector('.m3-x');if(x)x.onclick=()=>{g.pend=null;m3Hud(g)}}
async function m3FireUlt(g,x,y,kk){const P=g.pend;const k=P?P.k:kk,kind=P?P.kind:m3Kind(g.team[kk]);g.pend=null;if(P)g.ult[k]=0;g.busy=true;g.combo=1;g.sp++;const s=new Set();
 if(kind==='color'){g.b.forEach((row,yy)=>row.forEach((c,xx)=>{if(c&&c.t===k&&!c.x59)s.add(xx+','+yy)}));g.fx.push({k:'b',x:3,y:3,l:.5,c:M3_C[k]})}
 else if(kind==='time'){if(g.mode==='time')g.time+=5;else g.moves+=2;g.pops.push({t:g.mode==='time'?'+5s':'+2',x:3,y:3,l:1});m3Hud(g);g.busy=false;return}
 else m3Blast(g,x,y,kind,s);
 m3Beep(300,.3,.07);await m3Clear(g,s,null);await m3Resolve(g,null);m3AfterMove(g);g.busy=false}
/* ---------- end ---------- */
function m3End(g,win){if(g.ended)return;g.ended=true;const S=M3S;let nb=false;
 if(g.mode==='time'){if(g.score>(S.best.time||0)){S.best.time=Math.round(g.score);nb=true}}else if(win){S.best.boss=(S.best.boss||0)+1}m3Save();
 setTimeout(()=>{if(M3G!==g)return;arRound.textContent='จบเกม';arBody.innerHTML=`<div class="ar-wrap win m3r"><p class="ar-sub">${g.mode==='boss'?(win?'👑 ล้มบอสได้!':'บอสรอดไปได้'):'⏱️ หมดเวลา'}</p><p class="big">${Math.round(g.score).toLocaleString()}</p>${nb?'<p class="ar-sub">🏅 สถิติใหม่!</p>':''}
  <div class="m3-res">${g.team.map((p,k)=>`<span><img src="${p.img}" alt="">${esc(pkN(p))}</span>`).join('')}</div>
  <p class="ar-sub">คอมโบสูงสุด ×${g.maxC} · ท่าพิเศษ ${g.sp} ครั้ง${g.boss?` · บอส HP เหลือ ${Math.round(Math.max(0,g.boss.hp))}`:''}</p>
  <div class="ar-row"><button class="ar-btn pri" id="m3Ag" style="justify-content:center">🔁 อีกครั้ง</button><button class="ar-btn" id="m3Tm2">เปลี่ยนทีม</button></div><button class="ar-btn" id="m3Mn" style="justify-content:center;margin-top:8px">🕹️ Arcade</button></div>`;
  document.getElementById('m3Ag').onclick=m3Start;document.getElementById('m3Tm2').onclick=m3Open;document.getElementById('m3Mn').onclick=()=>menu('arc')},700)}
(function(){const c=document.createElement('style');c.textContent=`
.m3-team{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:6px;margin:6px 0}
.m3-slot{display:grid;grid-template-columns:26px 34px 1fr;grid-template-rows:auto auto;align-items:center;column-gap:6px;padding:6px 8px;border-radius:12px;border:1px solid rgba(255,255,255,.12);background:rgba(0,0,0,.2);color:inherit;font:inherit;text-align:left}
.m3-slot .ic{grid-row:1/3}.m3-slot img{grid-row:1/3;width:34px;height:34px;border-radius:8px;object-fit:cover;object-position:50% 15%}.m3-slot b{font-size:13px}.m3-slot small{font-size:10.5px;opacity:.75;grid-column:3}.m3-slot.e{opacity:.55}.m3-slot.e b,.m3-slot.e small{grid-column:2/4}
.m3-row{display:flex;gap:8px;margin:8px 0}.m3-row .ar-btn{flex:1;justify-content:center}
.m3-hd{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:8px}.m3-hd div{background:rgba(0,0,0,.25);border-radius:10px;padding:6px 10px}.m3-hd small{display:block;font-size:11px;opacity:.7}.m3-hd b{font-size:20px;font-variant-numeric:tabular-nums}
.m3-tm{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:4px;margin-bottom:8px}
.m3-u{display:flex;flex-direction:column;align-items:center;gap:2px;padding:4px 0;border:1px solid transparent;border-radius:10px;background:none;color:inherit;font:inherit}.m3-u em{font-style:normal;font-size:10.5px;max-width:100%;overflow:hidden;white-space:nowrap;text-overflow:ellipsis}
.m3-u i{display:block;width:80%;height:4px;border-radius:2px;background:rgba(255,255,255,.15);overflow:hidden}.m3-u s{display:block;height:100%;width:0;text-decoration:none;transition:width .2s}
.m3-u.rdy{border-color:#facc15;background:rgba(250,204,21,.12);animation:m3p 1s infinite}@keyframes m3p{50%{transform:translateY(-2px)}}
.m3-cvw{position:relative;display:flex;justify-content:center}.m3-cvw canvas{touch-action:none;border-radius:14px}
.m3-spl{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;background:rgba(0,0,0,.55);border-radius:14px;pointer-events:none;animation:m3s .9s}.m3-spl img{width:110px;height:136px;object-fit:cover;object-position:50% 15%;border-radius:12px;border:2px solid #fff}.m3-spl b{font-size:17px}.m3-spl small{opacity:.8}
@keyframes m3s{0%{opacity:0;transform:scale(.9)}15%{opacity:1;transform:none}85%{opacity:1}100%{opacity:0}}
.m3-strip{margin-top:8px;padding:8px 10px;border-radius:10px;background:rgba(127,119,221,.16);font-size:12.5px;text-align:center}.m3-x{margin-left:6px;padding:2px 8px;border-radius:6px;border:1px solid rgba(255,255,255,.3);background:none;color:inherit;font:inherit;font-size:12px}
.m3-boss{display:flex;gap:10px;align-items:center;margin-bottom:8px;padding:6px 8px;border-radius:12px;background:rgba(239,68,68,.12)}.m3-boss img{width:44px;height:54px;border-radius:8px;object-fit:cover;object-position:50% 15%}.m3-boss div{flex:1}.m3-boss small{display:block;font-size:11px;opacity:.75}.m3-hp{display:block;height:6px;border-radius:3px;background:rgba(255,255,255,.15);overflow:hidden;margin-top:4px}.m3-hp i{display:block;height:100%;background:#ef4444;transition:width .25s}
.m3-res{display:flex;flex-wrap:wrap;justify-content:center;gap:6px;margin:10px 0}.m3-res span{display:flex;align-items:center;gap:5px;font-size:12px;padding:2px 8px 2px 2px;border-radius:99px;background:rgba(255,255,255,.08)}.m3-res img{width:24px;height:24px;border-radius:50%;object-fit:cover;object-position:50% 15%}
@media (prefers-reduced-motion:reduce){.m3-u.rdy{animation:none}.m3-spl{animation:none}}`;document.head.appendChild(c)})();

/* P3END */
