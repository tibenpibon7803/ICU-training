import pickle,numpy as np,numba as nb,sys
from PIL import Image
ZH=905.
def sm(x,a,b):
    t=np.clip((x-a)/(b-a),0,1);return t*t*(3-2*t)
def pose(P,arm=True):
    s=ZH-P[:,2].astype('f8');f=-P[:,1].astype('f8')+15;z=-P[:,0].astype('f8')
    if arm: # let the arms rest on the bed
        a=np.abs(P[:,0]).astype('f8');f=f-150*sm(a,185,250)*sm(1300-P[:,2].astype('f8'),0,560)
    g=np.linspace(-760,960,3441);st=lambda x,a,b:np.clip((x-a)/(b-a),0,1)**2*(3-2*np.clip((x-a)/(b-a),0,1))
    ph=np.deg2rad(-30+42*st(g,-90,95)-20*st(g,395,520)+0*g)
    d=g[1]-g[0];X=np.cumsum(np.cos(ph))*d;Y=np.cumsum(np.sin(ph))*d
    i0=np.argmin(abs(g));X-=X[i0];Y-=Y[i0]
    x=np.interp(s,g,X);y=np.interp(s,g,Y);p=np.interp(s,g,ph)
    return np.stack([x-np.sin(p)*f,y+np.cos(p)*f,z],1).astype('f4')
EL=np.deg2rad(24)
def cam(W): # screen x, screen y down, depth (bigger = nearer)
    c,s=np.cos(EL),np.sin(EL);return np.stack([W[:,0],-(W[:,1]*c-W[:,2]*s),W[:,2]*c+W[:,1]*s],1).astype('f4')
@nb.njit(cache=True)
def rast(V,N,F,w,h,zb,nb_):
    for k in range(F.shape[0]):
        a,b,c=F[k];x0,y0=V[a,0],V[a,1];x1,y1=V[b,0],V[b,1];x2,y2=V[c,0],V[c,1]
        A=(x1-x0)*(y2-y0)-(x2-x0)*(y1-y0)
        if A==0: continue
        lx=max(0,int(np.floor(min(x0,x1,x2))));hx=min(w-1,int(np.ceil(max(x0,x1,x2))));ly=max(0,int(np.floor(min(y0,y1,y2))));hy=min(h-1,int(np.ceil(max(y0,y1,y2))))
        for y in range(ly,hy+1):
            for x in range(lx,hx+1):
                l1=((x-x0)*(y2-y0)-(x2-x0)*(y-y0))/A;l2=((x1-x0)*(y-y0)-(x-x0)*(y1-y0))/A;l0=1-l1-l2
                if l0<-1e-4 or l1<-1e-4 or l2<-1e-4: continue
                d=l0*V[a,2]+l1*V[b,2]+l2*V[c,2]
                if d>zb[y,x]:
                    zb[y,x]=d
                    for q in range(3): nb_[y,x,q]=l0*N[a,q]+l1*N[b,q]+l2*N[c,q]
def layer(V,F,S,ox,oy,w,h,flt=None):
    """V camera coords mm -> zbuffer, unit normal (camera space)"""
    P=V.copy();P[:,0]=(P[:,0]-ox)*S;P[:,1]=(P[:,1]-oy)*S
    e1=V[F[:,1]]-V[F[:,0]];e2=V[F[:,2]]-V[F[:,0]];fn=np.cross(e1,e2)
    N=np.zeros_like(V)
    for q in range(3): N[:,q]=sum(np.bincount(F[:,j],fn[:,q],len(V)) for j in range(3))
    N/=np.linalg.norm(N,axis=1,keepdims=True)+1e-9
    zb=np.full((h,w),-1e9,'f4');nn=np.zeros((h,w,3),'f4');rast(P,N,F,w,h,zb,nn)
    nn/=np.linalg.norm(nn,axis=2,keepdims=True)+1e-9
    nn*=np.where(nn[...,2:]<0,-1,1)
    return zb,nn
def shade(nn,col,amb=.42,spec=.25,rim=.0):
    L=np.array([-.35,-.62,.70]);L/=np.linalg.norm(L);d=np.clip((nn*L).sum(2),0,1);H=L+np.array([0,0,1]);H/=np.linalg.norm(H);s=np.clip((nn*H).sum(2),0,1)**38*spec
    c=np.array(col,'f4')/255;r=(1-nn[...,2])[...,None]
    return np.clip(c*(amb+.72*d)[...,None]*(1-rim*r**2)+s[...,None],0,1)
def over(dst,rgb,a): # dst premultiplied RGBA
    a=a[...,None];dst[...,:3]=rgb*a+dst[...,:3]*(1-a);dst[...,3:]=a+dst[...,3:]*(1-a)
def save(d,fn,ss=2,**k):
    a=d[...,3:];rgb=np.where(a>1e-4,d[...,:3]/np.maximum(a,1e-4),0);im=Image.fromarray((np.concatenate([d],2)*255).clip(0,255).astype('u1'),'RGBa');im=im.resize((im.width//ss,im.height//ss),Image.BOX).convert('RGBA');im.save(fn,**k);return im
