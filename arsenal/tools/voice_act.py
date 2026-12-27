"""The acting and the sound of the announcer (v4.00.2), used by voice_build.py. The words come from the synthetic voice; here their melody is widened, stressed syllables lifted, the throat made larger or smaller, and the voice mixed like a broadcast: compression, bass, presence, a little drive, a short room. Needs numpy, scipy, pyworld."""
import sys,json,re,os,subprocess,numpy as np,pyworld as pw
from scipy.signal import butter,sosfilt,lfilter,fftconvolve,resample_poly
SR=22050
def f0of(x):
    f,t=pw.dio(x,SR,f0_floor=60,f0_ceil=420,frame_period=5);return pw.stonemask(x,f,t,SR),t
def act(x,A,hot):
    """the same words, said with more life: the melody of the sentence is stretched about its middle, stressed syllables are lifted and louder, the end falls (orders) or rises (shouts)"""
    x=np.concatenate([x,np.zeros(1200)]).astype(np.float64);f,t=f0of(x);sp=pw.cheaptrick(x,f,t,SR);ap=pw.d4c(x,f,t,SR);v=f>0
    if v.sum()<8:return x,0,0
    m=np.exp(np.mean(np.log(f[v])));l=np.zeros_like(f);l[v]=np.log(f[v]/m);s0=np.std(l[v]);k=A['mel']*(1.12 if hot else 1);k=min(k,.30/max(.03,s0));l*=k
    e=np.array([np.sqrt((x[int(i*SR*.005):int(i*SR*.005)+330]**2).mean()+1e-12) for i in range(len(f))]);e=np.convolve(e,np.ones(9)/9,'same');st=np.clip(e/np.percentile(e[v],80),0,1.3);l+=np.where(v,(st-.75)*A['str'],0)
    i=np.where(v)[0];n=i[-1]-i[0]+1;u=np.clip((np.arange(len(f))-i[0])/n,0,1);l+=np.where(v,A['fall']*(u-.35),0)
    g=np.where(v,m*A['pit']*(1.05 if hot else 1)*np.exp(l),0);g[v]=np.clip(g[v],58,430)
    if A['form']!=1: # size of the throat: below 1 a bigger man
        nf=sp.shape[1];q=np.arange(nf)/A['form'];q=np.clip(q,0,nf-1);a=q.astype(int);b=np.minimum(a+1,nf-1);w=q-a;sp=sp[:,a]*(1-w)+sp[:,b]*w
    sp=np.ascontiguousarray(sp);y=pw.synthesize(g,sp,ap,SR,5);return y,float(np.std(12*np.log2(np.maximum(g[v],1)))),m
def shelf(x,fc,db,hi=False):
    A=10**(db/40);w=2*np.pi*fc/SR;c,s=np.cos(w),np.sin(w);al=s/2*np.sqrt(2);k=2*np.sqrt(A)*al;g=-1 if hi else 1
    b=[A*((A+1)-g*(A-1)*c+k),g*2*A*((A-1)-g*(A+1)*c),A*((A+1)-g*(A-1)*c-k)];a=[(A+1)+g*(A-1)*c+k,-g*2*((A-1)+g*(A+1)*c),(A+1)+g*(A-1)*c-k];return lfilter(np.array(b)/a[0],np.array(a)/a[0],x)
def peak(x,fc,db,Q=1):
    A=10**(db/40);w=2*np.pi*fc/SR;al=np.sin(w)/2/Q;c=np.cos(w);b=[1+al*A,-2*c,1-al*A];a=[1+al/A,-2*c,1-al/A];return lfilter(np.array(b)/a[0],np.array(a)/a[0],x)
def comp(x,thr,ratio,att=.004,rel=.09,mk=1):
    a,r=np.exp(-1/(SR*att)),np.exp(-1/(SR*rel));ax=np.abs(x);e=np.maximum(lfilter([1-a],[1,-a],ax)*1.4,lfilter([1-r],[1,-r],ax)*1.6);e=np.maximum(e,1e-6)
    return x*np.where(e<thr,1,(thr+(e-thr)/ratio)/e)*mk
_r=np.random.default_rng(3)
def room(x,sec,wet,dark):
    n=int(SR*sec);h=_r.standard_normal(n)*np.exp(-np.arange(n)/SR/sec*6.5);h[:int(SR*.012)]=0;h=sosfilt(butter(2,[220,dark],'bandpass',fs=SR,output='sos'),h);h/=np.sqrt((h**2).sum());y=np.concatenate([x,np.zeros(int(n*.6))]);return y+fftconvolve(y,h)[:len(y)]*wet
def mix(x,A,hot):
    x=x/max(1e-6,np.abs(x).max())*.7;x=sosfilt(butter(2,75,'highpass',fs=SR,output='sos'),x);x=comp(x,.16,3.6,mk=1.8);x=shelf(x,170,A['low']);x=peak(x,420,-2.5,.9);x=peak(x,2900,A['pres'],.8);x=shelf(x,6200,A['air'],True)
    d=A['drv']*(1.35 if hot else 1);x=.6*np.tanh(x*d)/np.tanh(d)+.4*x
    if A['dbl']: n=int(SR*.017);y=np.concatenate([np.zeros(n),x])[:len(x)];x=x+A['dbl']*y
    x=room(x,A['rs'],A['rw']*(1.25 if hot else 1),A['rd']);x=comp(x,.3,4,mk=1.4);return x/max(1e-6,np.abs(x).max())*.93
ACT={'cmd':dict(mel=1.5,str=.10,fall=-.10,pit=.97,form=.99,low=3,pres=5.5,air=3,drv=1.4,dbl=0,rs=.20,rw=.09,rd=5200),
 'agg':dict(mel=1.9,str=.16,fall=.05,pit=1.06,form=.98,low=3,pres=5.5,air=3.5,drv=2.4,dbl=.09,rs=.22,rw=.16,rd=5200),
 'ops':dict(mel=1.45,str=.08,fall=-.13,pit=.90,form=.93,low=5.5,pres=3,air=2,drv=1.6,dbl=0,rs=.12,rw=.13,rd=3200)}
