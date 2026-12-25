import sys;sys.path.insert(0,'..')
from r3 import *
import json,os
from sel import *
O=pickle.load(open('../weld.pkl','rb'));O.update(pickle.load(open('more.pkl','rb')))
R='/home/claude/kevin-mattheus-moerman/bodyparts3d'
dt=np.dtype([('n','<f4',3),('v','<f4',(3,3)),('a','<u2')])
ids=[i for i,q in names.items() if i in stl and re.search('vertebra$|vertebra |^sacrum|^atlas$|^axis$',q) and 'disk' not in q and 'muscle' not in q and os.path.exists(f'{R}/{stl[i]}') and os.path.getsize(f'{R}/{stl[i]}')>84]
if not os.path.exists('sp.pkl'):
    t=np.concatenate([(lambda b:np.frombuffer(b,dt,int.from_bytes(b[80:84],'little'),84)['v'])(open(f'{R}/{stl[i]}','rb').read()) for i in ids]).astype('f4')
    p=np.round(t.reshape(-1,3)*20).astype(np.int64);k=(p[:,0]+20000)*(1<<40)+(p[:,1]+20000)*(1<<20)+(p[:,2]+20000)
    _,i,inv=np.unique(k,return_index=True,return_inverse=True);pickle.dump((t.reshape(-1,3)[i],inv.reshape(-1,3).astype('i4')),open('sp.pkl','wb'))
O['spine']=pickle.load(open('sp.pkl','rb'))
v,f=O['skin'];bad=(np.abs(v[:,0])<62)&(v[:,2]>690)&(v[:,2]<865)&(v[:,1]<-118);O['skin']=(v,f[~bad[f].any(1)])
V={n:(np.stack([v[:,0],ZH-v[:,2],-v[:,1]],1).astype('f4'),f) for n,(v,f) in O.items()}
COL=dict(brain=(255,150,165),trachea=(110,205,235),art=(255,66,66),vein=(86,140,255),liver=(206,96,70),stomach=(255,176,128),small=(255,196,160),colon=(240,150,120),kidney=(226,84,104),bladder=(255,208,72),spleen=(178,84,140),
 heart=(238,44,56),lungL=(255,150,165),lungR=(255,150,165),pancreas=(255,196,84),pit=(255,220,90),adrenal=(255,160,60),thymus=(150,130,230),muscle=(222,82,72),spine=(255,206,120))
on=lambda z:(z>-1e8).astype('f4')
class Fr:
    def __init__(s,x0,y0,w,h,S): s.a=(S,x0,y0,int(w*S),int(h*S));s.c={}
    def r(s,n):
        if n not in s.c: S,x0,y0,w,h=s.a;s.c[n]=layer(V[n][0],V[n][1],S,x0,y0,w,h)
        return s.c[n]
    def new(s): return np.zeros((s.a[4],s.a[3],4),'f4')
    def xray(s,dim=1.):
        X=s.new();bz,bn=s.r('bone');f=1-bn[...,2]
        over(X,np.ones(bn.shape,'f4')*np.array([.62,.82,.98],'f4'),on(bz)*np.clip(.13+.42*f,0,.55)*dim)
        return X
    def skin(s):
        X=s.new();z,n=s.r('skin');f=1-n[...,2];S,x0,y0,w,h=s.a
        x=np.abs(np.arange(w)/S+x0)[None];y=(np.arange(h)/S+y0)[:,None];k=(1-sm(x,78,120))*sm(y,ZH-900,ZH-850)*(1-sm(y,ZH-690,ZH-600))
        over(X,np.ones(n.shape,'f4')*np.array([.36,.74,1.],'f4'),on(z)*np.clip(.06+.75*f**2.1*(1-k),0,.85));return X
    def org(s,ns,a=1.,ghost=False):
        zz=np.full((s.a[4],s.a[3]),-1e9,'f4');rgb=np.zeros((s.a[4],s.a[3],3),'f4');al=np.zeros_like(zz)
        for n in ns:
            z,nn=s.r(n);m=z>zz
            if ghost: f=1-nn[...,2];c=np.ones(nn.shape,'f4')*np.array([.55,.78,.95],'f4');A=np.clip(.08+.3*f,0,.4)
            else: c=shade(nn,COL[n],.52,.32,.25);A=np.full_like(zz,.62 if n in s.soft else 1.)
            rgb[m]=c[m];al[m]=A[m];zz[m]=z[m]
        X=s.new();over(X,rgb,on(zz)*al*a);return X
    soft=()
def comp(*Ls):
    A=np.zeros_like(Ls[0])
    for X in Ls: A[...]=X+A*(1-X[...,3:])
    return A
from scipy.ndimage import gaussian_filter as gf
def glow(X,col,r):
    a=gf(X[...,3],r);c=np.array(col,'f4')/255;Y=np.zeros_like(X);over(Y,np.ones(X.shape[:2]+(3,),'f4')*c,np.clip(a*.75,0,.75));return comp(Y,X)
