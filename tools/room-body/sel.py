import re,collections,glob,os
BP=os.environ.get('BP3D','BodyParts3D')   # local clone
D=BP+'/assets/BodyParts3D_data/'
names={};
for l in open(D+'parts_list_e.txt'):
    a=l.rstrip('\n').split('\t')
    if len(a)>1: names[a[0]]=a[1]
stl={os.path.basename(p)[:-4]:p for p in glob.glob(D+'stl/*.stl')}
kids=collections.defaultdict(set)
for l in open(D+'composite_parts.txt'):
    a=l.rstrip('\n').split('\t')
    if len(a)>=4: kids[a[0]].add(a[2])
def leaves(i,seen=None):
    seen=seen or set()
    if i in seen: return set()
    seen.add(i)
    if i in stl: return {i}
    o=set()
    for k in kids.get(i,()): o|=leaves(k,seen)
    return o
