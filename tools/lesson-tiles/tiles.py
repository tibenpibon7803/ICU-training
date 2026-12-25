from render import *
W,H=360,220;P={}
def tint(X,c,k=.65):
    Y=X.copy();g=X[...,:3].max(2,keepdims=True);Y[...,:3]=X[...,:3]*(1-k)+g*np.array(c,'f4')/255*k;return Y
def out(n,X,cy=.5):
    h,w=X.shape[:2];yy,xx=np.mgrid[0:h,0:w];r=np.hypot((xx/w-.5)*1.5,(yy/h-.5));c0=np.array([22,56,98]);c1=np.array([7,19,38]);t=np.clip(r/.8,0,1)[...,None];bg=(c0*(1-t)+c1*t)/255
    rgb=X[...,:3]+bg*(1-X[...,3:]);im=Image.fromarray((rgb*255).clip(0,255).astype('u1')).resize((W*2,H*2),Image.LANCZOS);im.save(f't_{n}.webp',quality=70,method=6);P[n]=im
def fr(cx,cz,wmm): h=wmm*H/W;S=W*2*1.5/wmm;return Fr(cx-wmm/2,(ZH-cz)-h/2,wmm,h,S)
def tile(n,cx,cz,w,ns,g,soft=(),dim=.9,ghost=()):
    F=fr(cx,cz,w);F.soft=soft;L=[F.xray(dim)]
    if ghost: L.append(F.org(list(ghost),.6,True))
    L.append(glow(F.org(ns),g,14*720*1.5/1000));L.append(F.skin());out(n,comp(*L));return F
tile('shock',0,1190,760,['art','vein','heart','kidney'],(255,80,80))
tile('heart',10,1235,330,['heart','art','vein'],(255,60,60),ghost=('lungL','lungR'))
tile('lungs',0,1262,430,['trachea','lungL','lungR','heart','art'],(255,150,170),('lungL','lungR'))
tile('neuro',0,1535,330,['brain','spine'],(255,170,190),dim=.5)
tile('gi',0,1010,560,['liver','stomach','small','colon'],(255,160,110))
tile('kidney',0,985,520,['kidney','bladder'],(255,110,120))
tile('endo',0,1075,300,['pancreas','adrenal'],(255,200,80),ghost=('kidney',))
tile('blood',20,1150,440,['art','vein','spleen','thymus'],(110,150,255))
tile('move',0,1270,640,['muscle'],(255,110,90))
F=fr(0,1530,420);out('mind',tint(comp(F.xray(.35),glow(F.org(['brain'],.55),(170,120,255),30),F.skin()),(190,150,255),.8))
F=fr(0,1190,760);out('infect',tint(comp(F.xray(),F.org(['lungL','lungR','heart','kidney','bladder'],.9,True),F.skin()),(120,240,150),.75))
F=fr(0,1190,760);out('injury',tint(comp(F.xray(),F.skin()),(255,150,60),.8))
F=fr(-190,735,460);X=comp(F.xray(1.2),F.skin());xs=np.arange(X.shape[1])/F.a[0]+F.a[1];X*=(1-sm(xs,-222,-206))[None,:,None].astype('f4');X=np.roll(X,int(20*F.a[0]),1);out('comfort',tint(comp(X,X[:,::-1]),(255,190,205),.75))
F=fr(0,1420,620);one=comp(F.xray(.8),F.skin());s=int(.33*one.shape[1]);A=comp(np.roll(one,-s,1)*.75,np.roll(one,s,1)*.75);A[:,:0]=0;out('team',tint(comp(one,A),(130,230,220),.55))
n=list(P);S=Image.new('RGB',(360*4,220*4))
for i,k in enumerate(n): S.paste(P[k].resize((360,220)),(i%4*360,i//4*220))
S.save('tiles.png')
