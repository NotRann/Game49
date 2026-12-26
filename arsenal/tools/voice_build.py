#!/usr/bin/env python3
"""Makes the voice packs of the ARENA FPS announcer.  voice_build.py MODEL.onnx OUT_DIR WORK_DIR [voice ...]
Lines: arsenal/voice/lines.js. A clip that lies in WORK_DIR/own/<voice>/<id>.wav (mono or stereo, any rate) is used instead of the synthetic one: that is how a real recording replaces a line.
Model used for the published packs: Piper "en-us-libritts-high" (LibriTTS, CC BY 4.0), speakers 518, 287 and 345. A pack is all MP3 clips one after the other; index.json says where each begins, how many bytes, how long."""
import sys,os,json,re,wave,subprocess,numpy as np
MODEL,OUT,WORK=sys.argv[1:4];V={'cmd':(518,1.0,.5,.6),'agg':(287,.86,.8,.8),'ops':(345,1.04,.35,.45)};PICK=sys.argv[4:] or list(V);HERE=os.path.dirname(os.path.abspath(__file__));SRC=os.environ.get('LINES') or os.path.join(HERE,'../voice/lines.js')
L=json.loads(subprocess.check_output(['node','--input-type=module','-e',f"import {{LINES}} from '{os.path.abspath(SRC)}';console.log(JSON.stringify(LINES))"]))
SR=22050;voice=None
def tts(t,sp,ls,n,nw):
    global voice
    from piper import PiperVoice,SynthesisConfig
    voice=voice or PiperVoice.load(MODEL);return np.concatenate([c.audio_int16_array for c in voice.synthesize(t,SynthesisConfig(speaker_id=sp,length_scale=ls,noise_scale=n,noise_w_scale=nw))]).astype(np.float32)/32768
def tidy(x):
    """silence off both ends, the same loudness for all, soft ends"""
    f=int(SR*.01);e=np.array([np.sqrt((x[i:i+f]**2).mean()) for i in range(0,len(x)-f,f)]);g=np.where(e>max(.006,e.max()*.03))[0];a=max(0,g[0]-3)*f;b=min(len(x),(g[-1]+7)*f);x=x[a:b];v=e[g];x=x*(.13/max(.01,np.sqrt((v**2).mean())));x=np.tanh(x*1.15)/1.15;n=int(SR*.008);x[:n]*=np.linspace(0,1,n);x[-n*3:]*=np.linspace(1,0,n*3);return x/max(1,abs(x).max()/.95)
def own(v,k):
    p=f'{WORK}/own/{v}/{k}.wav'
    if not os.path.exists(p):return None
    r=subprocess.check_output(['ffmpeg','-v','error','-i',p,'-ac','1','-ar',str(SR),'-f','f32le','-']);return np.frombuffer(r,np.float32).copy()
os.makedirs(OUT,exist_ok=True)
for v in PICK:
    os.makedirs(f'{WORK}/{v}',exist_ok=True);i=['cmd','agg','ops'].index(v)
    for k,(c,p,cd,en,th) in L.items():
        h=re.sub(r'\W+','_',en[i])[:60];w=f'{WORK}/{v}/{k}.{h}.mp3'
        o=own(v,k)
        if o is None and os.path.exists(w):continue
        x=tidy(o if o is not None else tts(en[i],*V[v]));r=len(en[i])/(len(x)/SR)
        if o is None and r>19.5:sp,ls,n,nw=V[v];x=tidy(tts(en[i],sp,ls*min(1.35,r/18.5),n,nw))  # too fast to follow: said again, slower
        subprocess.run(['ffmpeg','-y','-v','error','-f','f32le','-ar',str(SR),'-ac','1','-i','-','-c:a','libmp3lame','-b:a','40k','-write_xing','0','-id3v2_version','0',w],input=x.astype(np.float32).tobytes(),check=True)
    B=b'';I={}
    for k,(c,p,cd,en,th) in L.items():
        d=open(f"{WORK}/{v}/{k}.{re.sub(r'\W+','_',en[i])[:60]}.mp3",'rb').read();I[k]=[len(B),len(d),round(len(d)*8/40000,2)];B+=d
    open(f'{OUT}/{v}.bin','wb').write(B);json.dump({'made':'synthetic (Piper, LibriTTS CC BY 4.0)','v':v,'clips':I},open(f'{OUT}/{v}.json','w'),separators=(',',':'));print(v,len(I),len(B),flush=True)
