import pickle,numpy as np,time
M=pickle.load(open('body.pkl','rb'));O={}
for n,t in M.items():
    p=np.round(t.reshape(-1,3)*20).astype(np.int64);k=(p[:,0]+20000)*(1<<40)+(p[:,1]+20000)*(1<<20)+(p[:,2]+20000)
    _,i,inv=np.unique(k,return_index=True,return_inverse=True);O[n]=(t.reshape(-1,3)[i],inv.reshape(-1,3).astype('i4'))
pickle.dump(O,open('weld.pkl','wb'))
