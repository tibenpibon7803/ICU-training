from sel import *
import numpy as np,pickle,os
G={}
def g(n,*ids): G[n]=sorted(set().union(*[leaves(i) for i in ids]))
g('skin','FMA7163')
g('brain','FMA50801','FMA67944','FMA67687')
g('trachea','FMA7394','FMA7409')
g('lungR','FMA7309'); g('lungL','FMA7310')
g('heart','FMA7274','FMA7088')
g('art','FMA3734','FMA3939','FMA3953','FMA4694','FMA14765','FMA14766','FMA18806','FMA18807','FMA66326')
g('vein','FMA4720','FMA10951','FMA4754','FMA4762','FMA4755','FMA4763')
g('liver','FMA7197','FMA7202'); g('stomach','FMA7148','FMA7131')
g('small','FMA7200'); g('colon','FMA7201','FMA14544')
g('kidney','FMA7203','FMA15571','FMA15572'); g('bladder','FMA15900'); g('spleen','FMA7196')
bones=[i for i,n in names.items() if i in stl and re.search(r'vertebra|\brib\b|hip bone|sacrum|coccyx|sternum|manubrium|humerus|radius|ulna|scapula$|clavicle|femur|tibia$|fibula$|calcaneus|patella|talus|cuboid|navicular|cuneiform|metatars|metacarp|phalan|lunate|scaphoid|triquet|pisiform|trapez|capitate|hamate|bone$|mandible|maxilla|costal cart',n) and not re.search('muscle|tibialis|intervertebral disk of xx',n)]
G['bone']=sorted(set(bones)|leaves('FMA46565')|leaves('FMA13478'))
G['heart']=[i for i in G['heart'] if 'pulmonary artery' not in names.get(i,'')]
if __name__=='__main__':
    M={}
    dt=np.dtype([('n','<f4',3),('v','<f4',(3,3)),('a','<u2')])
    for n,ids in G.items():
        T=[]
        for i in ids:
            b=open(stl[i],'rb').read();c=int.from_bytes(b[80:84],'little');T.append(np.frombuffer(b,dt,c,84)['v'])
        t=np.concatenate(T);M[n]=t.astype('f4');print(n,len(ids),len(t),t.reshape(-1,3).min(0).round(),t.reshape(-1,3).max(0).round())
    pickle.dump(M,open('body.pkl','wb'))
