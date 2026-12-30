# The sound: each clip's own match audio, over the game's own music.
import json, subprocess, numpy as np
R=44100; J=json.loads(subprocess.run(['node','--input-type=module','-e',"import {TL,LEN,CUT} from './cut.js'; import {TAKES} from './takes.mjs'; console.log(JSON.stringify({LEN,CUT,TL:TL.map(c=>({...c,from:TAKES[c.take].segs[0][0]}))}))"],capture_output=True,text=True,check=True).stdout)
load=lambda f: np.fromfile(f,np.int16).reshape(-1,2).astype(np.float32)/32768
n=int(J['LEN']*R); fx=np.zeros((n,2),np.float32)
for c in J['TL']:
    x=load(f"out/{c['take']}.raw"); a=int((c['a']-c['from'])*R); L=int(c['d']*c['v']*R)+int(0.03*R); x=x[a:a+L]; v=c['v']
    if v!=1:
        t=[]; k=v
        while k>2: t.append('atempo=2'); k/=2
        while k<0.5: t.append('atempo=0.5'); k/=0.5
        t.append(f'atempo={k}'); x=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-f','f32le','-ar',str(R),'-ac','2','-i','-','-af',','.join(t),'-f','f32le','-'],input=x.tobytes(),capture_output=True,check=True).stdout,np.float32).reshape(-1,2).copy()
    m=min(len(x),int(c['d']*R)+int(0.02*R)); x=x[:m].copy(); f=int(0.02*R); e=np.ones(m); e[:f]=np.linspace(0,1,f); e[-f:]=np.linspace(1,0,f)
    x*=e[:,None]*(0.55 if v>1.5 or c['take'].startswith('fly') else 1); s=int(c['t']*R); q=min(n-s,m); fx[s:s+q]+=x[:q]
# take the hiss and the hard edges off the match sounds, and tame the loudest hits
F=np.fft.rfft(fx,axis=0); h=np.fft.rfftfreq(n,1/R); fx=np.fft.irfft(F*(1/np.sqrt(1+(h/3200)**6))[:,None],n,axis=0); fx=np.tanh(fx*1.8/0.42)*0.42/1.8
mu=load('music-title.raw')[:n]; mu=mu*(10**(-25/20)/mu.std()); db=lambda x:20*np.log10(x.std()+1e-9); print('fxpeak',abs(fx).max(),'fx',db(fx[:int(J['CUT']*R)]),'music',db(mu))
env=np.sqrt(np.convolve((fx**2).mean(1),np.ones(8820)/8820,'same')); duck=1/(1+env*3.2); mu*=duck[:,None]; t=np.arange(n)/R; mu*=np.clip((J['LEN']-t)/1.4,0,1)[:,None]
k=(t-J['CUT']); mu*=(1+0.5*np.clip(k/0.3,0,1))[:,None]
out=np.clip(fx*1.3+np.tanh(mu/0.5)*0.5,-1.5,1.5); peak=abs(out).max(); (out/max(1,peak)*32000).astype(np.int16).tofile('mix.raw'); print('peak',peak,'secs',n/R)
