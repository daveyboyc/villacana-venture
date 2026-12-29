"""Trial solve of the lane cameras for the south gate (#617). A failed measurement, kept so it can be repeated.
Run from the repo root after `photo_pose.py init IMG_2666 IMG_2189` and `shoot_views.cjs IMG_2666 IMG_2189 --pose --initial`.
It assumes a flat lane. Do not commit the starting poses that init writes."""
import json,math,numpy as np
d=json.load(open('layout-checks.local/model.json'))['ground']
f=(0.5216,0.8532);o=(-124.981,106.684)
def gh(al,ac):
    x=o[0]+f[0]*al-f[1]*ac;z=o[1]+f[1]*al+f[0]*ac;i=(x-d['x0'])/d['step'];j=(z-d['z0'])/d['step'];a,b=int(i),int(j);u,v=i-a,j-b;H=lambda a,b:d['heights'][b*d['nx']+a]
    return (H(a,b)*(1-u)+H(a+1,b)*u)*(1-v)+(H(a,b+1)*(1-u)+H(a+1,b+1)*u)*v
print('ground along lane',[(a,round(gh(a,.4),2)) for a in range(-4,24,3)])
# frame: X=ac (right when looking +al)... camera looks toward -al, so image right = -ac
def ray(p,u,v):
    x,al,h,yaw,pit,rol,F=p
    a,b=(u-600)/F,-(v-800)/F
    c,s=math.cos(rol),math.sin(rol); a,b=c*a-s*b,s*a+c*b
    c,s=math.cos(pit),math.sin(pit); fw,up=c-s*b,s+c*b
    c,s=math.cos(yaw),math.sin(yaw); F2,R=c*fw-s*a,s*fw+c*a
    return F2,R,up
def gnd(p,u,v):
    F2,R,up=ray(p,u,v); t=-p[2]/up
    return p[1]-t*F2,p[0]-t*R     # al, ac
P={'2666':dict(c33=(555,1050),c30=(651,897),L=(763,745),R=(878,742),joint=[(668,1088),(715,950),(770,800),(782,750)],vert=[((651,720),(651,890)),((1062,650),(1062,880))],east=(1062,888),gps=(18.06,-0.25)),
   '2189':dict(c33=(463,945),c30=(507,884),L=(578,808),R=(670,808),joint=[(545,955),(556,908),(581,840),(590,812)],vert=[((500,640),(503,755))],east=None,gps=(21.8,1.57))}
def run(k,noise=None,useEast=True,h=(1.6,.15)):
    q=P[k]; n=(lambda t:(t[0]+noise.normal(0,1.5),t[1]+noise.normal(0,2))) if noise is not None else (lambda t:t)
    c33,c30,L,R=map(n,(q['c33'],q['c30'],q['L'],q['R'])); J=[n(t) for t in q['joint']]; e=n(q['east']) if q['east'] else None
    def res(p):
        r=[]; F=p[6]
        def proj_err(px,al,ac):
            A=gnd(p,*px); D=max(p[1]-al,1); s=F*p[2]/D**2   # px per metre along
            return [(A[0]-al)*s/3,(A[1]-ac)*F/D/3]
        r+=proj_err(c33,12.96,2.07)+proj_err(c30,9.87,2.12)
        a=[gnd(p,*t) for t in J]; m=sum(t[1] for t in a)/len(a)
        r+=[(t[1]-m)*F/max(p[1]-t[0],1)/3 for t in a]
        if e and useEast: g=gnd(p,*e); r+=[(g[1]+.85)*F/max(p[1]-g[0],1)/15]
        for a1,b1 in q['vert']:
            A=ray(p,*a1);B=ray(p,*b1); r+=[(math.atan2(A[1],A[0])-math.atan2(B[1],B[0]))*F/4]
        r+=[(p[2]-h[0])/h[1],(F-1201)/25,(p[1]-q['gps'][0])/4,(p[0]-q['gps'][1])/3,p[5]/.05]
        return np.array(r)
    p=np.array([q['gps'][1],q['gps'][0],1.6,0,-.08,0,1201.]); lam=1e-2
    for _ in range(200):
        r=res(p);Jm=np.array([(res(p+np.eye(7)[i]*s)-r)/s for i,s in enumerate([1e-4]*6+[1e-1])]).T
        dp=-np.linalg.solve(Jm.T@Jm+lam*np.diag(np.diag(Jm.T@Jm)+1e-9),Jm.T@r)
        try: ok=np.sum(res(p+dp)**2)<np.sum(r**2)
        except Exception: ok=False
        if ok: p=p+dp; lam=max(lam/3,1e-9)
        else: lam*=4
        if lam>1e9: break
    return p,gnd(p,*L),gnd(p,*R),res(p)
rng=np.random.default_rng(1)
for k in P:
    for kw in ({},{'useEast':False},{'h':(1.5,.1)},{'h':(1.7,.1)}):
        p,L,R,r=run(k,**kw); print(k,kw,'cam',np.round(p,3),'L',np.round(L,2),'R',np.round(R,2),'w',round(L[1]-R[1],2),'cost',round(float(r@r),1))
    G=np.array([(lambda t:((t[1][0]+t[2][0])/2,(t[1][1]+t[2][1])/2,t[1][1]-t[2][1]))(run(k,rng)) for _ in range(60)])
    print('  MC gate along/across/width mean',G.mean(0).round(2),'sd',G.std(0).round(2))
