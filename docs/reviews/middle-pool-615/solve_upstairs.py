"""Solve the December 2020 upstairs view from the pool deck edge, the house corner and the house line, then read the path. Run from the repo root."""
import sys,json;sys.path.insert(0,'scripts')
import numpy as np, photo_pose as pp
from scipy.optimize import least_squares
K=.8046; size=(1260,1680); px=lambda p:(p[0]*K,p[1]*K+820-526)
def find(x):
    if isinstance(x,dict):
        if x.get('id')=='middle' and 'deck' in x: return x
        x=list(x.values())
    if isinstance(x,list):
        for i in x:
            r=find(i)
            if r: return r
deck=np.array(find(json.load(open('public/map/skeleton.json')))['deck'],float)
D=[(640,703),(700,700),(790,705),(870,722),(940,757),(1000,800),(1030,840),(1090,860),(1180,860),(1260,885),(1340,940),(1390,1000),(1420,1080),(1400,1150),(1330,1225),(1240,1280),(1100,1315),(900,1345),(700,1357)]
D=[px(p) for p in D]; hold=set(range(2,len(D),4))
H=[((-124.08,0,106.29),px((897,505)))]
def unproj(q,uv):
    R=np.array(pp.rotation(q['yaw'],q['pitch'],q['roll']))
    d=np.array([(uv[0]-size[0]/2)/q['f'],-(uv[1]-size[1]/2)/q['f'],-1])
    c=np.array([q['x'],q['y'],q['z']])
    # to_camera rows convention checked below
    best=None
    for M in (R,R.T):
        w=M@d
        if abs(w[1])<1e-9: continue
        t=-c[1]/w[1]; g=c+t*w
        if t>0:
            u,_=pp.project(q,size,np.array([g]))
            if np.hypot(*(u[0]-uv))<1: return g
    return None
def segd(p,ring):
    a=ring;b=np.roll(ring,-1,0);ab=b-a;t=np.clip(((p-a)*ab).sum(1)/((ab**2).sum(1)+1e-12),0,1)
    return np.min(np.hypot(*(a+ab*t[:,None]-p).T))
HL=[(727,524),(500,522),(820,526)]
names=['x','y','z','yaw','pitch','roll','f']
def res(v,idx,full=False):
    q=dict(zip(names,v));r=[]
    for i in idx:
        g=unproj(q,D[i]); r.append(5 if g is None else segd(g[[0,2]],deck))
    for w,uv in H:
        g=unproj(q,uv); r.append(5 if g is None else np.hypot(g[0]-w[0],g[2]-w[2])*.5)
    for uv in HL:
        g=unproj(q,px(uv)); r.append(5 if g is None else segd(g[[0,2]],np.array([[-124.08,106.29],[-105.42,95.2]])))
    if not full: r+= [(q['f']-1262)/60*.1,(q['y']-5)/1.0*.05,q['roll']/4*.05]
    return np.array(r)
if __name__=='__main__':
    ctl=[i for i in range(len(D)) if i not in hold];out=[]
    for x in (-138,-134,-130):
        for z in (76,80):
            for yaw in (148,160):
                s=least_squares(res,[x,5,z,yaw,-25,0,1262],args=(ctl,),x_scale=[1,1,1,5,5,3,50],loss='soft_l1',f_scale=.3,max_nfev=80);out.append((s.cost,s.x))
    out.sort(key=lambda o:o[0]);print([round(o[0],3) for o in out[:6]])
    q=dict(zip(names,map(float,out[0][1])));print({k:round(v,2) for k,v in q.items()})
    c=res(out[0][1],ctl,True)[:-4];h=res(out[0][1],sorted(hold),True)
    print('control rms',np.sqrt((c**2).mean()).round(2),'held',h[:-4].round(2),'rms',np.sqrt((h[:-4]**2).mean()).round(2),'corner m',(h[-4]*2).round(2))
    print('house line m',h[-3:].round(2));json.dump(q,open('docs/reviews/middle-pool-615/upstairs-camera.json','w'))
    P={'pool/ramp stone edge':[(1330,790),(1200,700)],'path far edge':[(220,622),(400,622),(600,618),(800,612),(930,612)],'path near edge':[(220,645),(400,645),(600,640),(780,637),(960,640)],'trunk foot':[(190,640),(200,655)],'house line':[(727,524),(600,526),(500,522)],'light':[(340,592),(765,587)]}
    for k,v in P.items(): print(k,[None if (g:=unproj(q,px(p))) is None else (round(float(g[0]),2),round(float(g[2]),2)) for p in v])
