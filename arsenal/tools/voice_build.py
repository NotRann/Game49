#!/usr/bin/env python3
"""Makes the voice packs of the ARENA FPS announcer.  voice_build.py MODEL.onnx OUT_DIR WORK_DIR [voice ...]
Lines: arsenal/voice/lines.js. A clip that lies in WORK_DIR/own/<voice>/<id>.wav (mono or stereo, any rate) is used instead of the synthetic one: that is how a real recording replaces a line.
Model used for the published packs: Piper "en-us-libritts-high" (LibriTTS, CC BY 4.0), speakers 518, 287 and 345. Every line is spoken up to three times; a speech recogniser says which takes can be understood, and of those the liveliest is kept (voice_act.py does the acting and the mix).
A pack is all MP3 clips one after the other; <voice>.json says for each where it begins, how many bytes, how long, and where the words end (the room rings on after them)."""
import sys,os,json,re,subprocess,numpy as np
MODEL,OUT,WORK=sys.argv[1:4];HERE=os.path.dirname(os.path.abspath(__file__));sys.path.insert(0,HERE)
from voice_act import act,mix,ACT,SR,f0of
V={'cmd':(518,.97,.62,.75),'agg':(287,.86,.85,.9),'ops':(345,1.0,.45,.6)};PICK=sys.argv[4:] or list(V);SRC=os.environ.get('LINES') or os.path.join(HERE,'../voice/lines.js')
L=json.loads(subprocess.check_output(['node','--input-type=module','-e',f"import {{LINES}} from '{os.path.abspath(SRC)}';console.log(JSON.stringify(LINES))"]))
voice=dec=None
def tts(t,sp,ls,n,nw):
    global voice
    from piper import PiperVoice,SynthesisConfig
    voice=voice or PiperVoice.load(MODEL);return np.concatenate([c.audio_int16_array for c in voice.synthesize(t,SynthesisConfig(speaker_id=sp,length_scale=ls,noise_scale=n,noise_w_scale=nw))]).astype(np.float64)/32768
def heard(x):
    global dec
    from scipy.signal import resample_poly
    if dec is None:
        from pocketsphinx import Decoder
        dec=Decoder(samprate=16000,loglevel='FATAL')
    dec.start_utt();dec.process_raw((resample_poly(x,320,441)*30000).clip(-32767,32767).astype(np.int16).tobytes(),False,True);dec.end_utt();h=dec.hyp();return h.hypstr if h else ''
def lev(a,b):
    D=list(range(len(b)+1))
    for i,x in enumerate(a,1):
        p,D[0]=D[0],i
        for j,y in enumerate(b,1): p,D[j]=D[j],min(D[j]+1,D[j-1]+1,p+(x!=y))
    return D[-1]/max(1,len(a))
def trim(x):
    f=int(SR*.01);e=np.array([np.sqrt((x[i:i+f]**2).mean()) for i in range(0,len(x)-f,f)]);g=np.where(e>max(.006,e.max()*.03))[0];return x[max(0,g[0]-3)*f:min(len(x),(g[-1]+6)*f)]
def own(v,k):
    p=f'{WORK}/own/{v}/{k}.wav'
    if not os.path.exists(p):return None
    r=subprocess.check_output(['ffmpeg','-v','error','-i',p,'-ac','1','-ar',str(SR),'-f','f32le','-']);return np.frombuffer(r,np.float32).astype(np.float64)
def done(x,A,hot):
    n=len(x);y=mix(x,A,hot);y*=.17/max(.01,np.sqrt((y[:n]**2).mean()));y=np.tanh(y*1.1)/1.1;c=int(SR*.006);y[:c]*=np.linspace(0,1,c);t=int(SR*.12);y[-t:]*=np.linspace(1,0,t);return y/max(1,np.abs(y).max()/.95),n/SR
os.makedirs(OUT,exist_ok=True)
for v in PICK:
    os.makedirs(f'{WORK}/{v}',exist_ok=True);i=['cmd','agg','ops'].index(v);sp,ls,n,nw=V[v];A=ACT[v];E=[]
    for k,(c,p,cd,en,th) in L.items():
        t=en[i];h=re.sub(r'\W+','_',t)[:60];w=f'{WORK}/{v}/{k}.{h}.mp3';hot=p>=3 or '!' in t and v=='agg'
        if os.path.exists(w) and os.path.exists(w+'.json'):continue
        o=own(v,k);best=None
        if o is not None: best=(0,0,*done(trim(o),dict(A,mel=1),hot))
        else:
            want=re.sub("[^a-z' ]",' ',t.lower()).split()
            for q in range(3):
                x=trim(tts(t,sp,ls*(1.06 if q==2 else 1),n*(1-.12*q),nw));y,s,_=act(x,A,hot);z,e=done(trim(y),A,hot);W=lev(want,heard(z).lower().split());g=(round(W,2),-min(s,6.5))
                if best is None or g<best[:2]: best=(*g,z,e)
                if W==0 and s>3:break
        E.append(best[0]);z,e=best[2:]
        subprocess.run(['ffmpeg','-y','-v','error','-f','f32le','-ar',str(SR),'-ac','1','-i','-','-c:a','libmp3lame','-b:a','48k','-write_xing','0','-id3v2_version','0',w],input=z.astype(np.float32).tobytes(),check=True);json.dump([round(e,2),best[0],round(-best[1],2)],open(w+'.json','w'))
    B=b'';I={}
    for k,(c,p,cd,en,th) in L.items():
        w=f"{WORK}/{v}/{k}.{re.sub(r'\W+','_',en[i])[:60]}.mp3";d=open(w,'rb').read();I[k]=[len(B),len(d),round(len(d)*8/48000,2),json.load(open(w+'.json'))[0]];B+=d
    open(f'{OUT}/{v}.bin','wb').write(B);json.dump({'made':'synthetic (Piper, LibriTTS CC BY 4.0), acted and mixed by voice_act.py','v':v,'clips':I},open(f'{OUT}/{v}.json','w'),separators=(',',':'));print(v,len(I),len(B),'words not understood by the recogniser: %.0f%%'%(100*np.mean(E or [0])),flush=True)
