"""Solve five photos of the Elena junction lawns together. Needs numpy, scipy and layout-checks.local/model.json
(node scripts/shoot_views.cjs IMG_2358 --pose). Run all, or a slice: solve.py 0 3. A diagnostic, not an approval."""
import json,sys,math
from pathlib import Path
ROOT=Path(__file__).resolve().parents[4]
sys.path.insert(0,str(ROOT/'scripts'))
import photo_pose as P,numpy as np
from scipy.optimize import least_squares
ph=json.load(open(ROOT/'data/photo_poses.json'))['photos']
C=['A','B','R','E','F'];name=dict(A='IMG_2220.jpg',B='IMG_2358.jpg',R='ELENA-ROOF-2026-11-17.jpg',E='IMG_2261.jpg',F='IMG_2330.jpg');size=[1200,1600]
T={ # pixels read off gridded zooms
'K1':dict(E=(52,1077),F=(437,662),R=(220,802),B=(680,347),A=(631,802)),
'K2':dict(E=(69,1099),F=(450,663),R=(227,821),B=(684,369),A=(633,821)),
'S':dict(E=(575,1001),F=(834,587),R=(479,746),B=(964,322),A=(888,785)),
'D':dict(E=(574,991),F=(833,578),R=(479,742),B=(964,316),A=(888,781)),
'J':dict(E=(604,990),R=(490,737),B=(982,316),A=(905,775)),
'T2':dict(E=(551,1000),F=(813,587),R=(472,740),B=(955,315),A=(884,776)),
'T1':dict(E=(460,921),F=(720,578),R=(427,682),A=(854,720)),
'W':dict(E=(417,885),F=(677,577),R=(409,661),A=(842,686)),
'CY':dict(E=(347,905),F=(640,587),R=(371,685),A=(799,711)),
'P':dict(E=(191,1132),F=(547,672),R=(286,844),B=(735,404),A=(680,850)),
'G1':dict(R=(349,779),B=(812,340),A=(751,799)),'G2':dict(R=(358,794),B=(817,361),A=(755,815)),
'C0':dict(E=(360,215),F=(611,65),R=(348,305),A=(828,335)),
'C1':dict(E=(836,232),F=(957,62),R=(607,296),A=(1118,332)),
'WIN':dict(E=(628,424),F=(809,219),R=(499,408),A=(979,445)),
'Q1':dict(E=(531,636),R=(455,524),A=(913,560),B=(1013,35)),'Q2':dict(E=(624,618),R=(503,514),A=(966,551),B=(1076,23)),'Q3':dict(E=(715,634),R=(551,516),A=(1019,559),B=(1137,32)),
'N39':dict(A=(507,450),B=(500,20))}
fix={'C0':((-148.47,76.23),.2),'C1':((-153.10,79.02),.2),'N39':((-149.7,61.55),.2)}
Y={'K1':(.87,.06),'K2':(1.03,.06),'P':(1.03,.1),'T1':(1.03,.1),'T2':(1.05,.1),'CY':(1.03,.12),'W':(1.03,.12),'G1':(.98,.08),'G2':(.98,.08)}
start0={'K1':(-148,.9,68.5),'K2':(-148.5,1,67.5),'S':(-151.8,1,70.4),'D':(-151.8,1.1,70.4),'J':(-152.4,1.1,70.6),'T2':(-151.7,1,71),'T1':(-150.2,1,73.8),'W':(-149.4,1,75.6),'CY':(-148.5,1,74.6),'P':(-149,1,67),'G1':(-149.9,1,69.4),'G2':(-150,1,68.6),'C0':(-148.47,7,76.23),'C1':(-153.1,7,79),'WIN':(-151.4,5,78),'Q1':(-150.2,3.5,77.3),'Q2':(-151.1,3.6,77.8),'Q3':(-152,3.5,78.4),'N39':(-149.7,3,61.55)}
road=P.model_index() and P.EXTRA['roads']['elena-south:right']
_m,_b,_p=P.model_index();_r=np.array(_p['middle']['ring'],float);POOLSEG=(_r,np.roll(_r,-1,0))
_t=_b['6265201UF1366N_part4'];PARSEG=tuple(np.array([[_t['ring'][i][0],_t['top'],_t['ring'][i][1]]],float) for i in(22,23))
REG=np.array(ph['IMG_2358.jpg']['regionPrior']['polygon'],float)
POOL=dict(R=[(90,530),(115,527)],B=[(612,20),(640,22)]);PAR=dict(R=[(1000,1590),(1080,1555),(1160,1510)],B=[(60,1531),(600,1527),(1140,1519)])
pin=dict(E=(-150.2,56.9,3.),F=(-152.2,56.6,3.4))
def run(cams=C,drop=(),PX=2.0,known=True):
    pts=[p for p in T if p not in drop and sum(c in cams for c in T[p])>=2 or p in('N39',) and set('AB')&set(cams)]
    x=[]
    for c in cams:
        if c in 'ABR': q=ph[name[c]]['solved']['pose'];x+=[q['x'],q['y'],q['z'],q['yaw'],q['pitch'],q['roll'],q['f']/100]
        else: x+=({'E':[-151,3.6,56.9,172,-8,0,23.6],'F':[-152.2,2.4,57,165,-12,0,11.8]})[c]
    x+=[v for p in pts for v in start0[p]]
    n=7*len(cams)
    def res(v):
        out=[]
        X={p:v[n+3*i:n+3*i+3] for i,p in enumerate(pts)}
        for i,c in enumerate(cams):
            q=dict(zip(('x','y','z','yaw','pitch','roll'),v[7*i:7*i+6]));q['f']=v[7*i+6]*100
            use=[p for p in pts if c in T[p]]
            uv,_=P.project(q,size,[X[p] for p in use])
            for p,a in zip(use,uv):
                s=PX*(2 if p in('N39','W','T1','T2','CY','P') else 1);out+=list((a-np.array(T[p][c]))/s)
            out.append((q['f']-(2360 if c=='E' else 1180))/(90 if c=='E' else 45));out.append(q['roll']/3)
            if c in POOL or c in PAR:
                for (t,pxl,sm) in [(('line',POOLSEG),z,.3) for z in POOL.get(c,[])]+[(('line',PARSEG),z,.1) for z in PAR.get(c,[])]:
                    e,dep=P.residual(q,size,t,np.array(pxl,float));out+=list(np.minimum(e,400)/math.hypot(3,sm*q['f']/max(dep,.5)))
            if c in pin: a,b,s=pin[c];out+=[(q['x']-a)/s,(q['z']-b)/s]
            if c in 'ABR': out+=[(q['y']-8.79)/.3,P.outside(REG,q['x'],q['z'])/.3]
        for p in pts:
            if p in fix: (a,b),s=fix[p];out+=[(X[p][0]-a)/s,(X[p][2]-b)/s]
            if p in Y: a,s=Y[p];out.append((X[p][1]-a)/s)
        for p in('K1','K2'):
            if p in X: u=road[13,[0,2]]-road[9,[0,2]];w=X[p][[0,2]]-road[9,[0,2]];out.append((u[0]*w[1]-u[1]*w[0])/np.hypot(*u)/.6)
        return np.array(out)
    r=least_squares(res,x,loss='soft_l1',x_scale='jac',max_nfev=150)
    X={p:r.x[n+3*i:n+3*i+3] for i,p in enumerate(pts)}
    dof=max(1,len(r.fun)-len(r.x));cov=np.linalg.pinv(r.jac.T@r.jac)*max(1,2*r.cost/dof)
    S={p:np.sqrt(np.diag(cov))[n+3*i:n+3*i+3] for i,p in enumerate(pts)}
    cam={c:r.x[7*i:7*i+7] for i,c in enumerate(cams)}
    px={}
    for c in cams:
        q=dict(zip(('x','y','z','yaw','pitch','roll'),cam[c][:6]));q['f']=cam[c][6]*100;use=[p for p in pts if c in T[p]];uv,_=P.project(q,size,[X[p] for p in use])
        px[c]={p:round(float(np.hypot(*(a-np.array(T[p][c])))),1) for p,a in zip(use,uv)}
    return X,S,cam,px,2*r.cost/dof
# west wall far length: east face of the modelled wall
a,b=np.array([-153.268,68.61]),np.array([-149.02,76.58]);d=(b-a)/np.hypot(*(b-a));nrm=np.array([d[1],-d[0]])
c1,c2=np.array([-149.411,75.847]),np.array([-145.04,73.661]);dc=(c2-c1)/np.hypot(*(c2-c1));nc=np.array([dc[1],-dc[0]])
if nc[1]>0:nc=-nc
def off(X,p):return float((X[p][[0,2]]-a)@nrm)-.125
def offc(X,p):return float((X[p][[0,2]]-c1)@nc)-.125
T['PL']=dict(R=(164,644),F=(376,605));Y['PL']=(1.0,.1);start0['PL']=(-144.5,1,73.7)
T['N39']=dict(B=(500,20))   # the other photo's reading of this corner missed by 40 px
FEET=dict(A=[(707,687),(777,686),(822,686)],R=[(282,670),(341,657),(382,657)])
def cast(q,uv,y):
    r=P.rotation(q['yaw'],q['pitch'],q['roll']);c=np.array([(uv[0]-600)/q['f'],-(uv[1]-800)/q['f'],-1.]);
    e=1e-3;from_=np.array([q['x'],q['y'],q['z']])
    best=None
    for M in(r,r.T):
        d=M@c;t=(y-q['y'])/d[1];X=from_+t*d;pp,dep=P.project(q,size,[X])
        if np.hypot(*(pp[0]-uv))<1:best=X
    return best
every=[('all',{})]+[('without '+name[q],dict(cams=[p for p in C if p!=q])) for q in C]
for tag,k in every[int(sys.argv[1]):int(sys.argv[2])] if len(sys.argv)>2 else every:
    X,Sg,cam,px,chi=run(**k);out=[]
    for c in FEET:
        if c in cam:
            q=dict(zip(('x','y','z','yaw','pitch','roll'),cam[c][:6]));q['f']=cam[c][6]*100
            for u in FEET[c]:
                g=cast(q,np.array(u,float),1.03);out.append(None if g is None else (c,round(g[0],2),round(g[2],2),round(float((g[[0,2]]-c1)@nc)-.125,2)))
    print(tag,'chi',round(chi,2),'J east',round(off(X,'J'),2),'W',X['W'].round(2),'east',round(off(X,'W'),2),'C0',X['C0'].round(2),'PL',X.get('PL',np.zeros(3)).round(2),Sg.get('PL',np.zeros(3)).round(2) if 'PL' in Sg else '','T1 E of wall',round(off(X,'T1'),2),'T2',round(off(X,'T2'),2));print('   feet (x,z, north+ of model face):',out)
