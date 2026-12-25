import sys;sys.path.insert(0,'..')
from sel import *
import subprocess,numpy as np,pickle
R='/home/claude/kevin-mattheus-moerman/bodyparts3d'
G={}
def g(n,*ids): G[n]=sorted(set().union(*[leaves(i) for i in ids]))
g('pancreas','FMA7198');g('pit','FMA13889');g('adrenal','FMA15629','FMA15630');g('cord','FMA7647');g('thymus','FMA9607')
g('muscle','FMA22430','FMA22431','FMA22432','FMA22443','FMA22541','FMA32521','FMA37670','FMA9627','FMA22354','FMA22355')
need=sorted({stl[i] for v in G.values() for i in v});open('need','w').write('\n'.join(need))
subprocess.run(f'cd {R} && git checkout HEAD --pathspec-from-file={__file__.rsplit("/",1)[0]}/need',shell=True,check=True)
dt=np.dtype([('n','<f4',3),('v','<f4',(3,3)),('a','<u2')]);O={}
for n,ids in G.items():
    t=np.concatenate([(lambda b:np.frombuffer(b,dt,int.from_bytes(b[80:84],'little'),84)['v'])(open(f'{R}/{stl[i]}','rb').read()) for i in ids]).astype('f4')
    p=np.round(t.reshape(-1,3)*20).astype(np.int64);k=(p[:,0]+20000)*(1<<40)+(p[:,1]+20000)*(1<<20)+(p[:,2]+20000)
    _,i,inv=np.unique(k,return_index=True,return_inverse=True);O[n]=(t.reshape(-1,3)[i],inv.reshape(-1,3).astype('i4'));print(n,len(ids),len(t),O[n][0].min(0).round(),O[n][0].max(0).round())
pickle.dump(O,open('more.pkl','wb'))
