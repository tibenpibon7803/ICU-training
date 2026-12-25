from r3 import *
import time
t0=time.time();O=pickle.load(open('weld.pkl','rb'))
v,f=O['skin']  # leave the groin out of the picture
bad=(np.abs(v[:,0])<62)&(v[:,2]>690)&(v[:,2]<865)&(v[:,1]<-118);f=f[~bad[f].any(1)];O['skin']=(v,f)
S=float(sys.argv[1]);BX,BY,BW,BH=-800.,-520.,1840.,1130.   # one frame for body and bed, mm
w,h=int(BW*S),int(BH*S)
def draw(V,F): return layer(cam(V),F,S,BX,BY,w,h)
def boxes(P8,cap=True):
    """grid of quads from an (n,2,2,3) tube of corners, flat shaded"""
    n=len(P8);V=[];F=[]
    def quad(a,b,c,d):
        i=len(V);V.extend([a,b,c,d]);F.extend([[i,i+1,i+2],[i,i+2,i+3]])
    for i in range(n-1):
        for a,b in (((0,0),(0,1)),((0,1),(1,1)),((1,1),(1,0)),((1,0),(0,0))): quad(P8[i][a],P8[i][b],P8[i+1][b],P8[i+1][a])
    quad(P8[0][0,0],P8[0][0,1],P8[0][1,1],P8[0][1,0]);quad(P8[-1][0,0],P8[-1][0,1],P8[-1][1,1],P8[-1][1,0])
    return np.array(V,'f4'),np.array(F,'i4')
def slab(s0,s1,f0,f1,hw,drop=None,n=90,round_=0):
    out=[]
    for s in np.linspace(s0,s1,n):
        r=1.
        if round_: e=min(s-s0,s1-s)/round_;r=np.sqrt(max(0.,1-(1-min(e,1))**2))*.999+.001
        m=(f0+f1)/2;q=[]
        for ff in (m+(f0-m)*r,m+(f1-m)*r): q.append([(-zz,-(ff-15),ZH-s) for zz in (-hw,hw)])
        p=pose(np.array(q,'f8').reshape(-1,3),False).reshape(2,2,3)
        if drop: p[...,1]-=drop(s)
        out.append(p)
    return boxes(np.array(out))
def box(x0,x1,y0,y1,z0,z1): return boxes(np.array([[[(x,y,z) for z in (z0,z1)] for y in (y0,y1)] for x in (x0,x1)]))
drop=lambda s:46*float(sm(np.array(s),470,640))
D=np.zeros((h,w,4),'f4');Z=np.full((h,w),-1e9,'f4');C=np.zeros((h,w,3),'f4')
def put(m,col,amb=.62,spec=.0):
    z,n=draw(*m);k=z>Z;c=shade(n,col,amb,spec);C[k]=c[k];Z[k]=z[k]
FL=-560
for x in (-330,560):
    put(box(x-34,x+34,FL+70,-260,210,278),(118,142,166));put(box(x-34,x+34,FL+70,-260,-278,-210),(100,124,148))
    put(box(x-60,x+60,FL+6,FL+72,200,288),(52,72,94));put(box(x-60,x+60,FL+6,FL+72,-288,-200),(44,62,84))
put(box(-640,900,-300,-248,-340,340),(150,172,194))
put(box(-560,820,-248,-212,-300,300),(96,120,146),.5)
put(slab(-800,925,-214,-190,380,drop),(134,158,182))
put(slab(-800,925,-188,-62,368,drop,140,40),(222,234,243),.55)
# pillows
def pil(s,ff,z,a,b,c,flat=2.6):
    u,vv=np.meshgrid(np.linspace(0,2*np.pi,90),np.linspace(-np.pi/2,np.pi/2,46));p=lambda q:np.sign(q)*np.abs(q)**(2/flat)
    X=a*p(np.cos(vv))*p(np.cos(u));Y=b*p(np.sin(vv));ZZ=c*p(np.cos(vv))*p(np.sin(u))
    P=np.stack([-(z+ZZ).ravel(),-(ff+Y-15).ravel(),(ZH-(s+X)).ravel()],1);P=pose(P,False)
    i=np.arange(45*89).reshape(45,89);r=np.arange(45)[:,None]*90+np.arange(89);q0=r.ravel();F=np.concatenate([np.stack([q0,q0+1,q0+91],1),np.stack([q0,q0+91,q0+90],1)]).astype('i4');return P,F
put(pil(-660,-52,0,150,52,268),(196,216,233),.56)
put(pil(600,-84,0,120,42,300),(116,196,188),.5)
bedz=Z.copy()
R={n:draw(pose(v),f) for n,(v,f) in O.items()};print('rast',round(time.time()-t0,1))
on=lambda z:(z>-1e8).astype('f4')
from scipy.ndimage import gaussian_filter as gf
skz,skn=R['skin'];sh=gf(np.roll(on(skz),int(16*S),0),(9*S,14*S));C*=(1-.38*sh*(1-0))[...,None]
over(D,C,on(Z));bed=D
B=np.zeros((h,w,4),'f4');T=lambda n:R[n]
over(B,np.broadcast_to(np.array([.80,.90,.96],'f4'),(h,w,3)),on(skz)*.62)
bz,bn=T('bone');over(B,shade(bn,(238,243,247),.60,.06),on(bz)*.84)
COL=dict(brain=(240,150,160),trachea=(96,176,206),art=(214,48,48),vein=(52,98,190),liver=(158,70,54),stomach=(236,158,116),small=(242,180,152),colon=(216,130,106),kidney=(150,48,66),bladder=(250,200,60),spleen=(128,48,84))
def solid(ns):
    zz=np.full((h,w),-1e9,'f4');rgb=np.zeros((h,w,3),'f4')
    for n in ns:
        a,b=T(n);m=a>zz;s=shade(b,COL[n],.48,.3,.3);rgb[m]=s[m];zz[m]=a[m]
    return rgb,zz
lz,ln=T('lungL');over(B,shade(ln,(240,150,158),.6,.2),on(lz)*.75)
rgb,zz=solid([k for k in COL]);over(B,rgb,on(zz))
def one(rgb,a):
    X=np.zeros((h,w,4),'f4');over(X,rgb,a);return X
hz,hn=T('heart');H=one(shade(hn,(206,34,44),.5,.4,.25),on(hz)*.96)
rz,rn=T('lungR');f=1-rn[...,2];L=one(shade(rn,(240,132,146),.66,.3),on(rz)*np.clip(.20+.70*f**1.2,0,1))
fr=1-skn[...,2];K=one(shade(skn,(48,132,190),.78,.55),on(skz)*np.clip(.05+.80*fr**2,0,.88))
def crop(X): ys,xs=np.where(X[...,3]>.004);return max(0,xs.min()//2*2-4),max(0,ys.min()//2*2-4),min(w,xs.max()//2*2+6),min(h,ys.max()//2*2+6)
import json;meta={}
for n,X in dict(bed=bed,base=B,heart=H,lung=L,skin=K).items():
    x0,y0,x1,y1=crop(X);im=save(X[y0:y1,x0:x1],f'lay_{n}.webp',quality=int(sys.argv[2]),method=6,alpha_quality=70)
    meta[n]=[round(float(v),1) for v in (BX+x0/S,BY+y0/S,(x1-x0)/S,(y1-y0)/S)]
json.dump(meta,open('lay.json','w'))
A=np.zeros((h,w,4),'f4')
for X in (bed,B,H,L,K): A[...]=X+A*(1-X[...,3:])
im=save(A,'prev.png');bg=Image.new('RGBA',im.size,(226,239,246,255));bg.alpha_composite(im);bg.convert('RGB').save('body_prev.png');print(im.size,meta,round(time.time()-t0,1))
def at(n,q=.5): v=cam(pose(O[n][0]));return [round(float(x)) for x in np.quantile(v,q,axis=0)[:2]]
print({n:at(n) for n in O})
