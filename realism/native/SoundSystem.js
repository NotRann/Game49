/* Realism native simulation. SoundSystem. */
import { MS } from './state.js';
import { SH, SNDG, SNDU, hyp, opt } from './data.js';
import { clamp } from './util.js';

export function ac(){if(MS.AC)return MS.AC;MS.AC=new (window.AudioContext||window.webkitAudioContext)();MS.MB=MS.AC.createDynamicsCompressor();MS.MB.threshold.value=-14;MS.MB.ratio.value=6;const g=MS.AC.createGain();g.gain.value=.9;MS.MB.connect(g).connect(MS.AC.destination);MS.NB=MS.AC.createBuffer(1,MS.AC.sampleRate*2,MS.AC.sampleRate);const d=MS.NB.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;return MS.AC}
export function outFor(x,y,vol){const c=ac(),g=c.createGain();let att=1,pan=0,lp=18000;
 if(x!=null&&MS.G){const p=MS.G.p,dx=x-p.x,dy=y-p.y,d=hyp(dx,dy);att=Math.pow(clamp(1-d/1600,0,1),1.4);if(att<.015)return null;pan=clamp(dx/450,-1,1);lp=clamp(16000-d*9,1800,16000)}
 g.gain.value=vol*att;let n=g;const f=c.createBiquadFilter();f.type='lowpass';f.frequency.value=lp;g.connect(f);n=f;
 if(c.createStereoPanner&&pan){const p=c.createStereoPanner();p.pan.value=pan;n.connect(p);n=p}
 n.connect(MS.MB);return g}
export function nz(t,d,type,f,q,vol,out,rate,dl){const c=MS.AC,s=c.createBufferSource();s.buffer=MS.NB;s.playbackRate.value=rate||1;const fl=c.createBiquadFilter();fl.type=type;fl.frequency.value=f;fl.Q.value=q||.7;const g=c.createGain();t+=dl||0;g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(vol,t+.003);g.gain.exponentialRampToValueAtTime(.0001,t+d);s.connect(fl);fl.connect(g);g.connect(out);s.start(t,Math.random()*.9,d+.05)}
export function tn(t,f0,f1,d,vol,out,type,dl){const c=MS.AC,o=c.createOscillator(),g=c.createGain();t+=dl||0;o.type=type||'sine';o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(Math.max(20,f1),t+d);g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(vol,t+.004);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g);g.connect(out);o.start(t);o.stop(t+d+.05)}
export function snd(kind,vol=1,x,y,cls){if(!opt.snd)return;if(window.RLM_AUDIO&&window.RLM_AUDIO.on)return window.RLM_AUDIO.play(kind,vol,x,y,cls);try{const c=ac();if(c.state==='suspended')c.resume();if(++MS.SND_N>400)MS.SND_N=0;
 vol*=SNDG.has(kind)?(opt.vg==null?1:opt.vg):SNDU.has(kind)?(opt.vu==null?1:opt.vu):(opt.vw==null?1:opt.vw);const t=c.currentTime,o=outFor(x,y,.5*vol);if(!o)return;const pf=({hg:1.3,smg:1.15,ar:1,br:.92,mk:.9,lmg:.72,sn:.85,sg:.8})[cls]||1;
 if(kind==='shot'){const p=SH[cls]||SH.ar;nz(t,p[1],'highpass',p[0],.7,.9,o);nz(t,p[3],'lowpass',p[2],.8,1,o);tn(t,p[4],p[5],p[6],.9,o);nz(t,p[8],'bandpass',p[7],.6,p[9],o,.8,.035);if(cls==='sn'||cls==='sg')nz(t,.5,'bandpass',300,.5,.14,o,.6,.16)}
 else if(kind==='rlout'){nz(t,.03,'bandpass',2400*pf,3,.7,o);nz(t,.09,'lowpass',1300*pf,1,.35,o,1,.03);tn(t,260*pf,120*pf,.07,.3,o,'triangle',.02)}
 else if(kind==='rlin'){tn(t,200*pf,80*pf,.08,.55,o,'triangle');nz(t,.03,'bandpass',1900*pf,3,.7,o,1,.05);nz(t,.05,'lowpass',700,1,.3,o,1,.01)}
 else if(kind==='bolt'){nz(t,.05,'highpass',2600*pf,2,.7,o);tn(t,950*pf,380*pf,.09,.22,o,'square',.01);nz(t,.04,'bandpass',1500*pf,4,.8,o,1,.1);tn(t,520*pf,260*pf,.07,.25,o,'square',.1)}
 else if(kind==='pump'){nz(t,.06,'bandpass',1300,3,.75,o);tn(t,420,200,.09,.28,o,'square',.01);nz(t,.07,'bandpass',900,3,.8,o,1,.13);tn(t,300,150,.1,.3,o,'square',.13)}
 else if(kind==='shell'){tn(t,1500,900,.035,.28,o,'triangle');nz(t,.025,'bandpass',2200,3,.35,o)}
 else if(kind==='swap'){nz(t,.07,'lowpass',900,1,.35,o);nz(t,.03,'bandpass',2000,3,.6,o,1,.05);tn(t,380,200,.05,.2,o,'triangle',.05)}
 else if(kind==='pin'){tn(t,2700,2100,.14,.2,o,'sine');nz(t,.02,'bandpass',3200,4,.5,o)}
 else if(kind==='flashb'){nz(t,.1,'highpass',2000,.7,1.2,o);tn(t,3900,3700,1.1,.22,o,'sine',.02);nz(t,.35,'lowpass',700,.7,.8,o);tn(t,110,40,.3,.8,o)}
 else if(kind==='smoke'){nz(t,.9,'bandpass',3300,.8,.3,o,.6);nz(t,.5,'lowpass',500,.7,.35,o)}
 else if(kind==='kill'){tn(t,1300,1500,.08,.28,o,'triangle');tn(t,1900,2300,.12,.26,o,'triangle',.07)}
 else if(kind==='buy'){tn(t,1500,1900,.07,.3,o,'triangle');tn(t,2300,2300,.14,.3,o,'triangle',.07);nz(t,.02,'highpass',5000,1,.3,o)}
 else if(kind==='wink'){tn(t,300,1700,.9,.3,o,'sine');nz(t,.9,'bandpass',1400,6,.25,o,1.2);tn(t,150,900,.9,.12,o,'triangle')}
 else if(kind==='dark'){tn(t,70,38,2.4,.6,o,'sine');nz(t,2.2,'lowpass',220,.8,.3,o,.5);tn(t,1800,600,1.4,.06,o,'sine',.1)}
 else if(kind==='heli'){for(let i=0;i<14;i++)nz(t,.07,'lowpass',260,1,.5,o,.7,i*.12);tn(t,120,110,1.8,.14,o,'sawtooth')}
 else if(kind==='hollow'){tn(t,150,92,.2,.8,o,'sine');tn(t,236,150,.13,.4,o,'triangle',.012);nz(t,.1,'bandpass',420,4,.55,o)}
 else if(kind==='ric'){tn(t,2600,1100,.14,.18,o,'sine');nz(t,.05,'highpass',3500,1,.45,o)}
 else if(kind==='sil'){nz(t,.09,'bandpass',1700,1,.35,o);nz(t,.05,'highpass',4200,.7,.12,o);tn(t,160,70,.06,.25,o)}
 else if(kind==='click'){nz(t,.035,'bandpass',2600,3,.7,o);tn(t,1100,600,.03,.12,o,'square')}
 else if(kind==='rl1'){nz(t,.05,'bandpass',1800,3,.8,o);tn(t,700,300,.06,.15,o,'square')}
 else if(kind==='rl2'){nz(t,.04,'bandpass',2400,3,.9,o);nz(t,.06,'lowpass',900,1,.5,o,1,.05);tn(t,500,220,.08,.2,o,'square',.05)}
 else if(kind==='crash'){nz(t,.35,'lowpass',900,.7,.9,o);nz(t,.18,'bandpass',2400,.8,.35,o,1.3,.04);tn(t,120,45,.25,.5,o)}
 else if(kind==='boom'){nz(t,.6,'lowpass',500,.7,1.1,o);nz(t,.25,'highpass',1500,.7,.5,o);tn(t,90,28,.6,1,o);nz(t,1.2,'bandpass',250,.5,.25,o,.7,.1)}
 else if(kind==='step'){nz(t,.07,'lowpass',420,1,.5,o,.8+Math.random()*.4);nz(t,.03,'bandpass',1600,2,.12,o)}
 else if(kind==='hit'){nz(t,.03,'highpass',3000,1,.9,o);tn(t,1800,1200,.05,.25,o)}
 else if(kind==='hurt'){nz(t,.12,'lowpass',500,1,1.2,o);tn(t,120,50,.15,.7,o)}
 else if(kind==='whiz'){nz(t,.22,'bandpass',2600,4,.6,o,1);const g=o.gain.value}
 else if(kind==='hb'){tn(t,70,45,.12,.9,o);tn(t,65,40,.14,.7,o,'sine',.2)}
 else if(kind==='ring'){tn(t,3400,3300,1.8,.2,o,'sine')}
 else if(kind==='glass'){nz(t,.05,'highpass',5200,1,.8,o);tn(t,4200,2600,.12,.18,o,'sine',.01);tn(t,5600,3300,.1,.14,o,'sine',.04);nz(t,.18,'highpass',3800,.8,.35,o,1.3,.03)}
 else if(kind==='lamp'){nz(t,.03,'highpass',4000,1,.8,o);tn(t,2200,500,.08,.3,o,'square');nz(t,.12,'bandpass',3000,2,.3,o,1,.03)}
 else if(kind==='pwr'){tn(t,260,28,1.1,.7,o,'sawtooth');nz(t,.9,'lowpass',400,.8,.6,o,.6);nz(t,.04,'highpass',3000,1,.9,o)}
 else if(kind==='alarm'){tn(t,880,880,.22,.3,o,'square');tn(t,660,660,.22,.3,o,'square',.26)}
 else if(kind==='head'){nz(t,.04,'highpass',2400,1,.8,o);tn(t,900,500,.12,.3,o,'triangle')}
}catch(e){(window.__errs=window.__errs||[]).push('snd '+kind+': '+e.message)}}
