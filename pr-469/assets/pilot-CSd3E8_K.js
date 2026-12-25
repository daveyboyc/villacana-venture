const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./index-lhgogGxd.js","./asset-XexaMvMl.js","./RoundedBoxGeometry-BHDcgxeI.js","./middle_pool-DVX53tyS.js","./materials-ClkMz5VS.js","./materials-qNtkIb-x.js","./modulepreload-polyfill-B5Qt9EMX.js","./junction_lawns-BwCd6Fel.js","./index-D_6X7Dnk.js","./jorge-lane-Dq9OiXTp.js","./pool-levels-DPg9I4XJ.js","./index-Dl46fFKu.js","./smooth-path-DhPJmYNF.js","./paseo-details-CSymcBfd.js","./catalog-B3PJ_8P3.js"])))=>i.map(i=>d[i]);
var Jr=Object.defineProperty;var Qr=(e,o,t)=>o in e?Jr(e,o,{enumerable:!0,configurable:!0,writable:!0,value:t}):e[o]=t;var $0=(e,o,t)=>Qr(e,typeof o!="symbol"?o+"":o,t);import"./modulepreload-polyfill-B5Qt9EMX.js";import{b as or,a as ne,c as lo,w as Yn,d as sr,s as ti,e as Cs,g as bn,l as ei,f as _s,m as dn,h as Uo,i as hc,n as Xe,j as Ye,k as Fn,G as oi,o as bo,q as Le,r as ca,t as Xn,u as Za,v as fc,x as Rs,y as si,z as Ca,A as Ce,B as R1,C as ns,D as dc,E as ni,_ as ra}from"./middle_pool-DVX53tyS.js";import{V as io,C as xt,b as e0,D as ai,R as Ka,H as Z1,B as Lo,F as be,O as ci,S as Ja,M as Ht,c as Qa,W as nr,L as e1,d as De,e as Ne,U as Ia,f as ri,g as ii,N as li,h as hi,P as fi,i as di,j as ui,k as te,I as _o,l as pi,m as mi,n as vi,o as gi,p as i1,q as ar,r as cr,s as wi,t as xi,u as qo,G as go,v as K1,w as uc,a as bi,x as tc,y as l1,Q as Is,z as Ss,A as yi,E as Mi,J as ec,K as yo,T as Ns,X as rr,Y as zi,Z as I1,_ as No,$ as Ko,a0 as Si,a1 as ki,a2 as o1,a3 as Os,a4 as ir,a5 as Pi,a6 as pc,a7 as Ai,a8 as Ti,a9 as Ei,aa as Ci,ab as Ii,ac as Di}from"./asset-XexaMvMl.js";import{c as so,d as is,a as fo,b as J1,e as yn,p as qi,f as ia,g as Ps,l as mc,h as D1}from"./junction_lawns-BwCd6Fel.js";function ko(e){let o=0;for(let t=0;t<e.length;t++){const n=e[t],s=e[(t+1)%e.length];o+=n[0]*s[1]-s[0]*n[1]}return o/2}function je(e,o,t){let n=!1;for(let s=0,a=t.length-1;s<t.length;a=s++){const c=t[s][0],l=t[s][1],p=t[a][0],h=t[a][1];l>o!=h>o&&e<(p-c)*(o-l)/(h-l)+c&&(n=!n)}return n}function oc(e,o,t,n,s,a){const c=s-t,l=a-n,p=c*c+l*l;let h=p>0?((e-t)*c+(o-n)*l)/p:0;return h=Math.max(0,Math.min(1,h)),Math.hypot(e-(t+h*c),o-(n+h*l))}function Wo(e,o,t){let n=1/0;for(let s=0;s+1<t.length;s++)n=Math.min(n,oc(e,o,t[s][0],t[s][1],t[s+1][0],t[s+1][1]));return n}function sc(e){let o=1/0,t=1/0,n=-1/0,s=-1/0;for(const a of e)o=Math.min(o,a[0]),t=Math.min(t,a[1]),n=Math.max(n,a[0]),s=Math.max(s,a[1]);return[o,t,n,s]}function tn(e){let o=0,t=0;for(const n of e)o+=n[0],t+=n[1];return[o/e.length,t/e.length]}function ee(e,o){const t=Math.hypot(o[0],o[1]),n=o[0]/t,s=o[1]/t;return{ox:e[0],oz:e[1],ax:n,az:s,cx:-s,cz:n}}function bt(e,o,t){const n=o-e.ox,s=t-e.oz;return[n*e.ax+s*e.az,n*e.cx+s*e.cz]}function J(e,o,t){return[e.ox+e.ax*o+e.cx*t,e.oz+e.az*o+e.cz*t]}const $e=(e,o,t)=>Math.max(o,Math.min(t,e)),l0=(e,o,t)=>e+(o-e)*t,as=(e,o,t)=>{const n=$e((t-e)/(o-e),0,1);return n*n*(3-2*n)},mo={axis:or.axis,apron:{pitch:.4,crossPhase:.92,edge:1.035},lane:{pitch:.36,crossPhase:.72,edge:.835},slot:10.1,slotHalfBand:.082,crossing:11.5,crossingHalfBand:.056,aggregate:.115,miguelInset:.84},re={origin:[-167.692,120.859],along:[28.143,-17.024],end:34.56219260415519,clay:{pitch:.43,halfJoint:.014,halfBand:.86,phase:-.08},porch:{pitch:.225,halfJoint:.004,insert:.034},face:{lane:0,porch:1,tread:2},drains:[.45,26.08],drainHalfWidth:.066,blendStart:32,gate:3.45,ramp:{pitch:.42,halfJoint:.0045,crossPhase:.19,end:ne.end,stoneFrom:ne.across[0]}},vc={along:8*re.ramp.pitch-re.gate,across:2*re.ramp.pitch-(re.ramp.crossPhase+1.5*re.ramp.pitch)},tt=e=>Number.isInteger(e)?e.toFixed(1):String(e),{axis:gc,apron:la,lane:ha}=mo,lr=`
vec2 cervantesPosition(vec2 p) {
  vec2 axis = normalize(vec2(${gc.along.map(tt)}));
  vec2 d = p - vec2(${gc.origin.map(tt)});
  return vec2(dot(d,axis),dot(d,vec2(-axis.y,axis.x)));
}
vec2 cervantesGrid(vec2 w, out float pitch, out float edge) {
  bool apron = w.x < ${tt(mo.crossing)};
  pitch = apron ? ${tt(la.pitch)} : ${tt(ha.pitch)};
  edge = (apron ? ${tt(la.edge)} : ${tt(ha.edge)}) - abs(w.y);
  return vec2(w.x - (apron ? ${tt(mo.slot)} : ${tt(mo.crossing)}),
              w.y + (apron ? ${tt(la.crossPhase)} : ${tt(ha.crossPhase)}));
}
bool cervantesBreak(vec2 w) {
  return abs(w.x-${tt(mo.slot)}) < ${tt(mo.slotHalfBand)}
      || abs(w.x-${tt(mo.crossing)}) < ${tt(mo.crossingHalfBand)}
      || w.x > 44.08 || w.x < 2.10;
}
`,{clay:wc,ramp:_i,porch:xc}=re,Gi=`
vec2 evaGrid(vec2 p, float approach) {
  vec2 lane = p + vec2(${tt(wc.phase)},0.);
  vec2 landing = (p + vec2(${tt(vc.along)},${tt(vc.across)}))
                  * (${tt(wc.pitch)}/${tt(_i.pitch)});
  return mix(lane,landing,approach);
}
vec3 porchInsert(vec3 clay, vec2 cell, float fw) {
  vec2 q = ${tt(xc.pitch/2)} - abs(cell);
  float r = max(q.x,q.y);
  if (r >= ${tt(xc.insert)}) return clay;
  float motif = 1.-smoothstep(.002,.003+fw,abs(q.x-q.y));
  float blue = max(motif,step(.022,r)*(1.-step(.027,r)));
  return mix(vec3(.85,.82,.69),vec3(.027,.115,.32),blue);
}
`,Ri=`
vec3 brokenStone(vec2 p, float fw, out float rough, out float h) {
  vec2 q = p*vec2(2.5,3.1) + 0.045*vec2(fbm2(p*9.0),fbm2(p*9.0+3.8));
  float d1=9.0,d2=9.0,tone=0.0;
  for(int j=-1;j<=1;j++) for(int i=-1;i<=1;i++){
    vec2 cell=floor(q)+vec2(float(i),float(j));
    vec2 r=cell+hash22(cell)*0.78+0.11-q;
    float d=dot(r,r);
    if(d<d1){d2=d1;d1=d;tone=hash21(cell+8.0);} else d2=min(d,d2);
  }
  float joint=1.0-smoothstep(0.016,0.045+fw*2.7,sqrt(d2)-sqrt(d1));
  float grain=fbm2(p*8.0)+0.22*vnoise2(p*145.0);
  vec3 c=mix(vec3(0.45,0.335,0.245),vec3(0.77,0.67,0.51),tone)*(0.76+0.39*grain);
  c=mix(c,vec3(0.33,0.30,0.26),joint);
  rough=0.86+0.09*joint;
  h=0.004*grain+tone*0.002-joint*0.006;
  return c;
}
`,Ys=ee(mo.axis.origin,mo.axis.along),To=(e,o)=>bt(Ys,e,o),xe=(e,o)=>J(Ys,e,o),hr=30,Wi=ee(so.foot,[so.toward[0]-so.foot[0],so.toward[1]-so.foot[1]]),nc=e=>J(Wi,hr,-e),Q1=To(...nc(0))[0],Mn=[[2,.85],[6.4,.95],[mo.slot,.57],[mo.crossing,.57],[Q1,.6]];function un(e){for(let o=1;o<Mn.length;o++){const[t,n]=Mn[o-1],[s,a]=Mn[o];if(e<=s)return n+(a-n)*Math.max(0,(e-t)/(s-t))}return .6}function Li(e,o){const[t,n]=To(e,o);return t>=2&&t<Q1&&Math.abs(n)<1.15?un(t):void 0}function ji(e,o){const[t,n]=To(e,o);return t>=2.2&&t<Q1+.35&&Math.abs(n)<(t<=11.45?.78:.69)}function Da(e,o){const[t,n]=To(e,o);return t<25.6&&Math.abs(n)<2.3}function Fi(e,o){const[t,n]=To(e,o);return t>14&&t<25.7&&n>0&&n<2.25}function Bi(e,o){const[t,n]=To(e,o);return n>0&&n<1.25&&(Math.abs(t-17.48)<.93&&n>.67||Math.abs(t-22.83)<.86&&n>.54)}function Bo(e){const o=e.map(t=>t.length);return()=>e.forEach((t,n)=>{t.length=o[n]})}const As={x:-170.47,z:63.99,turn:-45,soil:.6},fr=-.54,zo=e=>e+fr,to={x0:-125,x1:36,z0:-86,z1:103},Ni={x0:-124,x1:34,z0:-84,z1:102},[W1,Zn]=lo.wall.points,dr=Math.hypot(Zn[0]-W1[0],Zn[1]-W1[1]),hs=ee(Zn,[Zn[0]-W1[0],Zn[1]-W1[1]]);function He(e,o){return J(hs,e,-o)}function ac(e,o){const[t,n]=bt(hs,e,o);return[t,-n]}const fa=Yn.frame.origin,bc=Yn.frame.toward,Gs=ee(fa,[bc[0]-fa[0],bc[1]-fa[1]]);function fs(e,o){return J(Gs,e,o)}function Vi(e,o){return bt(Gs,e,o)}const ta=e=>{const o=sr.streets.find(t=>t.id===e);if(!o)throw new Error("Missing street in street_layout.json: "+e);return o.points},zn=sr.mainParkingRing,L1=ta("picasso"),s1=ta("picasso-beach-lane"),Ds=ta("picasso-access"),j1=ta("bolivia"),Kn=s1[0],F1=s1[s1.length-1],pn=Math.hypot(F1[0]-Kn[0],F1[1]-Kn[1]),mn=ee(Kn,[F1[0]-Kn[0],F1[1]-Kn[1]]);function vs(e,o){return J(mn,e,-o)}function ur(e,o){const[t,n]=bt(mn,e,o);return[t,-n]}const Sn=[[-116,-61.5],[-114.5,-66.5],[-108.5,-72],[-104,-76.5],[-87.5,-84],[-82,-80],[-82,-62.5],[-90,-64.5],[-111.5,-53.8]],Qo=[[-62.5,34.5],[-40.5,22.8],[-34,29],[-45,49.5],[-56.5,50]],B1=lo.island.centre,pr=lo.island.radius,yc=Math.atan2(-Gs.cz,-Gs.cx),Mc=Math.atan2(-hs.az,-hs.ax),[da,zc]=lo.centreRow.points,qa=ee(da,[zc[0]-da[0],zc[1]-da[1]]),Ui=Math.atan2(qa.az,qa.ax),[ua,Sc]=lo.southRow.points,Hi=ee(ua,[Sc[0]-ua[0],Sc[1]-ua[1]]),mr=[...[8,16,26,36,48,58,68].map((e,o)=>{const[t,n]=fs(e,.35);return{id:`west-n-${o}`,x:t,z:n,angle:yc,length:4.15,width:1.76,height:1.44+o%3*.08,seed:.12+o*.13}}),...[83,91].map((e,o)=>{const[t,n]=fs(e,.35);return{id:`west-s-${o}`,x:t,z:n,angle:yc,length:4.2,width:1.78,height:1.5,seed:.31+o*.27}}),...[6.25,16.25,28.75,41.25,53.75,63.75].map((e,o)=>{const t=o%2===0,[n,s]=J(qa,e,t?-2.4:2.4);return{id:`centre-${o}`,x:n,z:s,angle:Ui+(t?Math.PI/2:-Math.PI/2),length:4.2,width:1.78,height:1.45+o%2*.12,seed:.08+o*.17}}),{id:"south-0",x:-46.8,z:25.6,angle:Mc,length:4.25,width:1.8,height:1.52,seed:.22},{id:"south-1",x:-44.2,z:24.3,angle:Mc,length:3.9,width:1.72,height:1.46,seed:.78}],n1=is.centreRowPalms.items.map(e=>e.at),$i=[[-36.86,27.53],[-44.13,15.56],[-41.78,14.14],[-34.3,25.97]],Oi=[[-102.6,-65.2],[-100.8,-68.6],[-98,-67.1],[-99.8,-63.7]],Yi=fo.parterre.corners,_a=Cs.mouth.bollard;function c0(e,o){let t=ti(e,o)+fr;const[n,s]=To(e,o);if(n>=122&&n<=130&&Math.abs(s)<=4){const a=$e((128-n)/5,0,1);t=t+(-.27-t)*a*$e((4-Math.abs(s))/1.5,0,1)}return t}function Xi(e,o){const[t,n]=To(e,o);return!!(t>=123&&t<=143&&Math.abs(n)<=5.5||e>=to.x0&&e<=to.x1&&o>=to.z0&&o<=to.z1&&(je(e,o,zn)||je(e,o,Sn)||je(e,o,Qo)||Wo(e,o,Ds)<=5.5||Wo(e,o,L1)<=7.5||Wo(e,o,s1)<=6.5||Wo(e,o,j1)<=6))}function Zi(e,o){if(!Xi(e,o))return;let t=c0(e,o);const[n,s]=ac(e,o);if(n>=-.8&&n<=27){const l=n>=2&&n<=10.2?-2.4:0,p=n>=14?2.6:1.65;s>=l&&s<=p&&(t+=.12*$e((27-n)/2.2,0,1))}const[a,c]=ur(e,o);if(a>=0&&a<=pn&&c>=-2.95&&c<=-1.65&&(t+=.12),je(e,o,Qo)){const[,l]=bt(Hi,e,o);if(l>=1.95&&l<=3.25)t+=.28*$e((l-1.95)/1.3,0,1);else if(l>3.25){const p=$e((l-3.25)/2.4,0,1);t+=.28*(1-p)+.02*p}}return t}function Ki(e,o,t=.28){for(const n of mr){const s=e-n.x,a=o-n.z,c=Math.cos(n.angle),l=Math.sin(n.angle),p=s*c+a*l,h=-s*l+a*c;if(Math.abs(p)<n.length*.5+t&&Math.abs(h)<n.width*.5+t)return!0}return!1}function Ji(e,o){if(e<to.x0||e>to.x1||o<to.z0||o>to.z1)return!1;let t=!1;const[n,s]=To(e,o);n>=122.3&&n<=141.5&&Math.abs(s)<(n<134?.68:1.55)&&(t=!0),!t&&Wo(e,o,Ds)<=.85&&(t=!0),!t&&(je(e,o,zn)||je(e,o,Sn))&&(t=!0),!t&&je(e,o,Qo)&&(t=!0),!t&&(Wo(e,o,j1)<=2.3||Wo(e,o,L1)<=2.75)&&(t=!0);const[a,c]=ur(e,o);if(!t&&a>=-1.5&&a<=pn+1.2&&c>=-2.7&&c<=1.45&&(t=!0),!t)return!1;const[l,p]=ac(e,o);if(l>=-dr-.25&&l<=.35&&Math.abs(p)<.45)return!1;const[h,d]=Vi(e,o);if(!(h>=74.7&&h<=78.3)&&h>=.5&&h<=105.5&&Math.abs(d-3.2)<.42||Math.hypot(e-B1[0],o-B1[1])<pr+.35)return!1;for(const[f,r]of n1)if(Math.hypot(e-f,o-r)<.85)return!1;return!(je(e,o,$i)||je(e,o,Oi)||je(e,o,Yi)||Ki(e,o)||Math.hypot(e-_a[0],o-_a[1])<.48)}const Jn=93.6,Bn=Jn-J1.end,oe=-.27,Nn=-J1.across[0],Vs=J1.risers.map(e=>Jn-e),vn=71.7,kn=123;function ln(e,o){return o<Nn?oe*Vs.filter(t=>e>t).length/Vs.length:oe*$e((e-Bn)/J1.end,0,1)}function Qi(e,o){const[t,n]=To(e,o);return t>=vn&&t<=kn&&Math.abs(n)<=.95?ln(t,n):t>=94.6&&t<=96.6&&n>=-2&&n<-.95?oe:Zi(e,o)}function t2(e,o){const[t,n]=To(e,o);return t>=64&&t<=kn+.25&&Math.abs(n)<(t<71.7?.56:.61)||t>=94.85&&t<=96.35&&n>-1.76&&n<0||Ji(e,o)}function pa(e,o){const[t,n]=xe(e,o);return{x:t,z:n}}const e2=[[26,-.45,1.5],[29.7,-.45,1.5]],ys=ee(bn.center,bn.forward),ds=(e,o)=>J(ys,e,o),vr=(e,o)=>bt(ys,e,o),{beds:o2,openings:s2,doorway:ma,paving:Ga}=ei,Ra=[...Ga.sections,...e2],Pn=Ra.slice(1).flatMap(([e,o,t],n)=>{const[s,a,c]=Ra[n];return s<e?[{a:s,b:e,l:a,r:o,t:c,s:t}]:[]});function kc(e,o){if(o<96||o>131||e<-132||e>-110)return!1;const[t,n]=vr(e,o),s=.23;if(t<-7.6||t>Ra.at(-1)[0]-s)return!1;if(t<.35)return Math.abs(n)<bn.opening/2-s;const a=Pn.find(l=>t<=l.b),c=(t-a.a)/(a.b-a.a);return n>a.l+(a.r-a.l)*c+s&&n<a.t+(a.s-a.t)*c-s}const gr=s2.map(e=>{const[o,t]=e.facade,n=t[0]-o[0],s=t[1]-o[1],a=ee(o,[n,s]);return{...e,frame:a,mid:Math.hypot(n,s)*e.at}}),Fe=ee([...re.origin],[...re.along]),Ge=re.end,Vn=[0,10,18,20.78,22.212226,23.61,29.5,Ge],xo=e=>-.88552083*Math.max(0,(e-29.5)/(Ge-29.5)),es=(e,o=0)=>J(Fe,e,o+xo(e)),va=[.81,.8,.61,.6,.6,.6,.55,.5+.1*(re.gate-re.ramp.end)/13.2];function pe(e){const o=Math.max(1,Vn.findIndex(t=>t>=e));return va[o-1]+(va[o]-va[o-1])*(e-Vn[o-1])/(Vn[o]-Vn[o-1])}function ea(e,o){const[t,n]=bt(Fe,e,o);return[t,n-xo(t)]}function n2(e,o){const[t,n]=ea(e,o);if(Math.abs(t-22.212226)<.77&&n>=-2.1&&n<-1)return .6;if(t>=-1e-7&&t<=Ge&&Math.abs(n)<=1)return pe(t)}function a2(e,o){const[t,n]=ea(e,o);if(!(t<-.5||t>Ge||Math.abs(n)>1.5))return Math.abs(t-22.212226)<.77&&n<-.74?!0:t>=-1e-7&&Math.abs(n)<(t>Ge-.45?.61:.77)}const c2=[[11.48,34.21,-3.5,.1],[24.2,32.94,.1,3.4]].map(([e,o,t,n])=>[[e,t],[o,t],[o,n],[e,n]].map(([s,a])=>J(Fe,s,a)));function r2(e,o){const[t,n]=bt(Fe,e,o);return t>11&&t<34.6&&n>-4.2&&n<5.4}const i2=[[2706,4.2,59,-13,"Eva gardens"],[2708,21.7,62,-10,"Timber gate"],[2709,28.6,17,-23,"Eva porch"],[2710,31.6,49,-12,"Pool approach"],[2549,21,239,-11,"Toward Dalí"]].map(([e,o,t,n,s])=>{const[a,c]=es(Number(o));return{id:"W2-"+e,label:String(s),photo:"IMG_"+e,x:a,z:c,yaw:Number(t),pitch:Number(n),fov:68,ev:.64,note:"Estimated framing on Calle Eva west"}}),l2=[{s:11.45,c:-2.34,y:2.29,nx:-Fe.ax,nz:-Fe.az},{s:26.68,c:1.04,y:2.03,nx:-Fe.cx,nz:-Fe.cz}].map(({s:e,c:o,y:t,nx:n,nz:s})=>{const[a,c]=J(Fe,e,o);return{x:a,y:t,z:c,nx:n,nz:s,w:.69,text:"CALLE EVA"}}),Un={x0:-186,x1:-117,z0:10,z1:126},h2={x0:-250,x1:-100,z0:-20,z1:140},f2=36.4552,d2=-5.05,[u2,p2]=ds(-1.45,0),[m2,v2]=ds(12,.14),Wa=[{id:"H1",label:"Calle Elena",photo:"IMG_2520",x:-155.33,z:38.82,yaw:240.29,pitch:-10,fov:65,shafts:.32,ev:.45,note:"Covered walkway from the portal steps, looking west to the arch"},{id:"H2",label:"Portal steps",photo:"IMG_2459",x:-153.56,z:38.15,yaw:240.29,pitch:-21,fov:65,shafts:.32,ev:.45,note:"White-nosed steps and the red ramp at the walkway portal"},{id:"H3",label:"Junction",photo:"IMG_2540",x:-146.3,z:53.25,yaw:239,pitch:0,fov:62,ev:.2,note:"Elena/Cervantes junction, looking west along Cervantes"},{id:"H4",label:"Calle Miguel",photo:"IMG_2541",x:-170.18,z:70.26,yaw:162,pitch:-5,fov:62,ev:.45,note:"Inside the Calle Miguel covered passage"},{id:"H5",label:"Calle Miguel arch",photo:"IMG_2544",x:-168.75,z:74.6,yaw:342,pitch:2,fov:62,sunEl:29,sunAz:12,ev:.25,shafts:2,glare:[.385,.5,.6],note:"Looking back north through the Calle Miguel arch"},{id:"H6",label:"Elena north",photo:"IMG_2974",x:-152.5,z:40.9,yaw:330,pitch:0,fov:62,note:"Calle Elena from the walkway mouth toward the north pool"},{id:"H7",label:"Grille",photo:"IMG_2461",x:-149.75,z:43.65,yaw:238,pitch:-2,fov:62,note:"Green twisted-iron grille and shutters at hand distance"},{id:"H8",label:"North pool",photo:"IMG_2204",x:-183.1,z:24.6,yaw:78,pitch:-7,fov:62,sunEl:15,sunAz:215,warm:.28,ev:-.1,note:"North pool from the west deck: open water, stone coping and sunlit houses beyond"},{id:"H9",label:"Elena doorways",photo:"IMG_2537",x:-158.1,z:42.68,yaw:330.29,pitch:-13,fov:62,shafts:.32,ev:.45,note:"Across the hallway from one recessed entrance to its opposite"},{id:"H10",label:"Pool garden gate",photo:"IMG_3165",x:-157.55,z:31.29,yaw:330,pitch:-7,fov:62,ev:.3,note:"Open iron gates from Calle Elena onto the stone path"},{id:"H11",label:"Cervantes steps",photo:"IMG_2286",x:-151.8,z:56.7,yaw:239,pitch:-11,fov:62,ev:.25,note:"Three risers and the ramp towards Miguel"},{id:"H12",label:"Elena corner",photo:"IMG_2800",x:-145.35,z:52.76,yaw:308,pitch:-4,fov:62,ev:.3,note:"Fan palms and street tiles at the turn into Elena"},{id:"H13",label:"Miguel inner lane",photo:"IMG_2544",x:-168.75,z:74.6,yaw:155,pitch:-6,fov:62,ev:.25,note:"From the passage towards the inner lane"},{id:"H14",label:"Elena south",photo:"IMG_2330",x:-153.55,z:58.01,yaw:148,pitch:-7,fov:62,ev:.24,note:"From the Cervantes junction past the two lawns towards the middle pool"},{id:"H15",label:"Middle pool entrance",photo:"IMG_2331",x:-138.37,z:82.54,yaw:145,pitch:-6,fov:62,ev:.22,note:"Elena through the open pergola onto stone paving"},{id:"H16",label:"Middle pool",photo:"IMG_2195",x:-136.5,z:93,yaw:78,pitch:-11,fov:62,sunEl:26,sunAz:228,note:"From the west path across the water"},{id:"H17",label:"North pool garden",photo:"IMG_2204",x:-170,z:21.5,yaw:278,pitch:-12,fov:62,sunEl:24,sunAz:213,note:"From the lawn looking west over the north pool"},{id:"H18",label:"Miguel turn",photo:"IMG_2469",x:-168.25,z:66.52,yaw:198,pitch:-3,fov:62,ev:.26,note:"Approach to the passage from Cervantes"},{id:"H19",label:"Miguel courtyard",photo:"IMG_2546",x:-156.5,z:95.9,yaw:149,pitch:-4,fov:62,ev:.34,note:"The second arch, estimated from the courtyard outline and photo pins"},{id:"H20",label:"Eva steps",photo:"IMG_2333",x:-133.55,z:99.15,yaw:239,pitch:-11,fov:62,note:"From the middle pool towards the stone steps and open gate"},{id:"H21",label:"Elena lawn corner",photo:"IMG_2342",x:-152.46,z:58.47,yaw:229,pitch:-47,fov:62,ev:.42,time:"midday",note:"Look across the drain towards the rounded lawn rim"},{id:"H22",label:"Elena ramp detail",photo:"IMG_2328",x:-152.11,z:57.02,yaw:239,pitch:-22,fov:65,ev:.42,time:"midday",note:"Tile courses, inspection covers and the three steps"},{id:"W1",label:"Cervantes west",photo:"IMG_2468",x:-169.79521,z:67.423385,yaw:239.2,pitch:-11,fov:62,ev:.25,time:"midday",note:"Estimated view along Cervantes"},{id:"W1E",label:"Cervantes east",photo:"IMG_2274",x:-180.18272,z:73.824325,yaw:59,pitch:-8,fov:62,ev:.25,time:"midday",note:"Estimated view along Cervantes"},{id:"D2",label:"Pintor Dalí south",photo:"IMG_2269",x:-194.62,z:82.22,yaw:153.53,pitch:-8,fov:62,time:"midday",note:"From Cervantes toward Eva, estimated along the aisle"},{id:"D2R",label:"Pintor Dalí north",photo:"IMG_2270",x:-174.072065,z:123.487328,yaw:333.53,pitch:-9,fov:62,time:"midday",note:"From the Eva turn back toward Cervantes"},{id:"D2E",label:"Eva turn",photo:"IMG_2552",x:-171.9,z:123.35,yaw:59,pitch:-16,fov:62,time:"midday",note:"Looking into Eva past the last bay, estimated"},...i2,{id:"E1",label:"Alberto approach",photo:"IMG_2449",...pa(89,0),yaw:59.2,pitch:-22,fov:62,time:"midday",note:"Reverse approach down Cervantes, estimated"},{id:"E1R",label:"Alberto steps",photo:"IMG_2448",...pa(97,0),yaw:239.2,pitch:-20,fov:62,time:"midday",note:"Two steps beside the tiled ramp, estimated"},{id:"E1S",label:"Cervantes seat",photo:"IMG_3203",...pa(122,.48),yaw:259,pitch:-21,fov:62,time:"midday",note:"Private brick steps at the seat pillar, estimated"},{id:"MP1",label:"West planter steps",photo:"IMG_2331",x:-138,z:88.48,yaw:249,pitch:-17,fov:62,time:"midday",note:"Side flight and upper bank, estimated from the fork"},{id:"MP1R",label:"West planter return",photo:"IMG_2331",x:-142.64,z:90.2,yaw:70,pitch:-19,fov:62,time:"midday",note:"Reverse check looking down towards the middle pool"},{id:"MP2",label:"South gate gardens",photo:"IMG_2334",x:u2,z:p2,yaw:148.56,pitch:-12,fov:62,y:1.62,time:"midday",note:"Estimated sightline along the three planted borders"},{id:"MP2R",label:"Garden lane return",photo:"IMG_2334",x:m2,z:v2,yaw:329,pitch:-11,fov:62,y:1.62,time:"midday",note:"Reverse check from the provisional Silvia approach"}];function g2(e){if(!e)return null;const o=e.toUpperCase();return Wa.find(t=>t.id===o)??null}const ks={performance:{label:"Performance",maxPixels:975e3,rayScale:.333,steps:25,reflectionScale:.35,msaa:4,shadowSize:2048,gtao:"off",ssr:"off",foliageDensity:.5,giStep:2},balanced:{label:"Balanced",maxPixels:37e5,rayScale:.43,steps:48,reflectionScale:.45,msaa:4,shadowSize:4096,gtao:"half",ssr:"half",foliageDensity:.8,giStep:1},high:{label:"Native",maxPixels:1/0,rayScale:.5,steps:64,reflectionScale:.56,msaa:4,shadowSize:4096,gtao:"half",ssr:"half",foliageDensity:1,giStep:1},ultra:{label:"Ultra",maxPixels:1/0,rayScale:.66,steps:96,reflectionScale:.85,msaa:4,shadowSize:4096,gtao:"full",ssr:"full",foliageDensity:1,giStep:1}},u1={grain:.019,halo:.032,fringe:0,distort:.103},Pc={exposure:0,bodycam:1,motion:1,sharpness:.95,quality:"balanced",time:"golden",bounce:!0,shafts:!0,reflections:!0,ao:!0,flashlight:!1,sound:!0,grain:!0,tone:"filmic"};function w2(){const e=new URLSearchParams(location.search),o=e.get("q"),t=e.get("t"),n=s=>{const a=e.get(s);return a?Number(a):null};return{cam:e.get("cam"),hud:e.get("hud")!=="0",quality:o&&o in ks?o:null,time:t==="golden"||t==="afternoon"||t==="midday"?t:null,autostart:e.get("autostart")==="1"||e.has("cam"),w:n("w"),h:n("h"),debug:e.get("debug")}}const qn=typeof matchMedia<"u"&&matchMedia("(pointer: coarse)").matches;function p1(){const e=new ai(new Uint16Array(4),1,1,1);return e.format=Ka,e.type=Z1,e.needsUpdate=!0,e}const jt={uTime:{value:0},uSunDir:{value:new e0(0,1,0)},uSunColor:{value:new xt(1,1,1)},uSunIntensity:{value:5},uSkyHorizon:{value:new xt(.8,.6,.4)},uSkyZenith:{value:new xt(.1,.2,.4)},uSkyMid:{value:new xt(.6,.7,.8)},uSkyGain:{value:2.2},uExpTex:{value:null},uSkyGlow:{value:new xt(1,.5,.2)},uSkyGround:{value:new xt(.2,.15,.1)},uBounce:{value:1},uProbeA:{value:p1()},uProbeB:{value:p1()},uProbeC:{value:p1()},uProbeD:{value:p1()},uProbeOrigin:{value:new e0(0,0,0)},uProbeSize:{value:new e0(1,1,1)},uProbeOn:{value:0},uPcss:{value:new io(100,.02,.0092,14)},uWind:{value:1},uFlash:{value:0},uCoverA:{value:[0,1,2,3].map(()=>new io(0,0,1,0))},uCoverB:{value:[0,1,2,3].map(()=>new io(0,0,-100,1))},uGroundBounce:{value:new xt(.25,.14,.08)},uStains:{value:Array.from({length:24},()=>new io(0,0,0,0))},uSkyWarm:{value:0}},cc=new Lo;cc.setAttribute("position",new be([-1,-1,0,3,-1,0,-1,3,0],3));cc.setAttribute("uv",new be([0,0,2,0,0,2],2));const x2="varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",h1=`
vec3 octDec(vec2 e){ vec3 n = vec3(e, 1.0 - abs(e.x) - abs(e.y)); if (n.z < 0.0) { n.xy = (1.0 - abs(n.yx)) * vec2(n.x >= 0.0 ? 1.0 : -1.0, n.y >= 0.0 ? 1.0 : -1.0); } return normalize(n); }
float ign(vec2 p){ return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))); }
float luma(vec3 c){ return dot(c, vec3(0.2126, 0.7152, 0.0722)); }
`,b2=new ci(-1,1,1,-1,0,1),wr=new Ja,rc=new Ht(cc,void 0);rc.frustumCulled=!1;wr.add(rc);function $o(e,o,t={}){return new Qa({vertexShader:x2,fragmentShader:e,uniforms:o,defines:t,depthTest:!1,depthWrite:!1,toneMapped:!1})}function Oo(e,o,t){rc.material=o,e.setRenderTarget(t),e.render(wr,b2)}function os(e,o,t={}){return new nr(Math.max(1,Math.floor(e)),Math.max(1,Math.floor(o)),{type:Z1,format:Ka,minFilter:e1,magFilter:e1,depthBuffer:!1,generateMipmaps:!1,...t})}const y2=`
uniform sampler2D tDepth; uniform sampler2D tG; uniform mat4 uProjInv; uniform mat4 uProj; uniform vec2 uRes; uniform float uRadius; uniform float uFrame;
varying vec2 vUv;
${h1}
vec3 vp(vec2 uv){ float d = texture2D(tDepth, uv).r; vec4 v = uProjInv * vec4(uv * 2.0 - 1.0, d * 2.0 - 1.0, 1.0); return v.xyz / v.w; }
void main(){
  float d0 = texture2D(tDepth, vUv).r;
  if (d0 >= 0.99999) { gl_FragColor = vec4(1.0); return; }
  vec4 g = texture2D(tG, vUv);
  vec3 P = vp(vUv);
  vec3 N = octDec(g.xy);
  vec3 V = normalize(-P);
  float n1 = ign(gl_FragCoord.xy + uFrame * 5.588);
  float n2 = fract(ign(gl_FragCoord.yx * 1.37) + uFrame * 0.618);
  float radiusUv = uRadius * uProj[1][1] * 0.5 / -P.z;
  vec2 asp = vec2(uRes.y / uRes.x, 1.0);
  float vis = 0.0;
  for (int s = 0; s < 2; s++) {
    float phi = (float(s) + n1) * 3.14159265 / 2.0;
    vec2 om = vec2(cos(phi), sin(phi));
    vec3 dirV = vec3(om, 0.0);
    vec3 ortho = dirV - dot(dirV, V) * V;
    vec3 axis = cross(dirV, V);
    vec3 projN = N - axis * dot(N, axis);
    float projLen = length(projN);
    float sgn = sign(dot(ortho, projN));
    float cosN = clamp(dot(projN, V) / max(projLen, 1e-4), 0.0, 1.0);
    float nn = sgn * acos(cosN);
    float c0 = -1.0, c1 = -1.0;
    for (int t = 0; t < 6; t++) {
      float rr = (float(t) + n2) / 6.0;
      rr = max(rr * rr, 0.01);
      vec2 off = om * radiusUv * rr * asp;
      vec3 S0 = vp(vUv + off);
      vec3 S1 = vp(vUv - off);
      vec3 a = S0 - P; float l0 = length(a); float h0 = dot(a / max(l0, 1e-4), V);
      vec3 b = S1 - P; float l1 = length(b); float h1 = dot(b / max(l1, 1e-4), V);
      h0 = mix(-1.0, h0, clamp(1.0 - l0 * l0 / (uRadius * uRadius), 0.0, 1.0));
      h1 = mix(-1.0, h1, clamp(1.0 - l1 * l1 / (uRadius * uRadius), 0.0, 1.0));
      c0 = max(c0, h0); c1 = max(c1, h1);
    }
    float hh1 = -acos(clamp(c1, -1.0, 1.0));
    float hh2 = acos(clamp(c0, -1.0, 1.0));
    hh1 = nn + max(hh1 - nn, -1.5707963);
    hh2 = nn + min(hh2 - nn, 1.5707963);
    vis += projLen * (0.25 * (-cos(2.0 * hh1 - nn) + cosN + 2.0 * hh1 * sin(nn)) + 0.25 * (-cos(2.0 * hh2 - nn) + cosN + 2.0 * hh2 * sin(nn)));
  }
  vis /= 2.0;
  gl_FragColor = vec4(vec3(clamp(pow(clamp(vis, 0.0, 1.0), 1.35), 0.0, 1.0)), 1.0);
}`,M2=`
uniform sampler2D tAO; uniform sampler2D tDepth; uniform vec2 uTexel; uniform mat4 uProjInv;
varying vec2 vUv;
float lin(vec2 uv){ float d = texture2D(tDepth, uv).r; vec4 v = uProjInv * vec4(uv * 2.0 - 1.0, d * 2.0 - 1.0, 1.0); return -v.z / v.w; }
void main(){
  float z0 = lin(vUv);
  float s = 0.0, w = 0.0;
  for (int x = -2; x <= 2; x++) for (int y = -2; y <= 2; y++) {
    vec2 uv = vUv + vec2(float(x), float(y)) * uTexel;
    float z = lin(uv);
    float wt = exp(-abs(z - z0) / (0.08 * z0 + 0.02));
    s += texture2D(tAO, uv).r * wt; w += wt;
  }
  gl_FragColor = vec4(vec3(s / max(w, 1e-4)), 1.0);
}`;class z2{constructor(o,t){$0(this,"rt");$0(this,"tmp");$0(this,"gtao");$0(this,"blur");$0(this,"frame",0);this.rt=os(o,t,{type:Ia}),this.tmp=os(o,t,{type:Ia}),this.gtao=$o(y2,{tDepth:{value:null},tG:{value:null},uProjInv:{value:new Ne},uProj:{value:new Ne},uRes:{value:new De(o,t)},uRadius:{value:1.1},uFrame:{value:0}}),this.blur=$o(M2,{tAO:{value:null},tDepth:{value:null},uTexel:{value:new De(1/o,1/t)},uProjInv:{value:new Ne}})}resize(o,t){this.rt.setSize(o,t),this.tmp.setSize(o,t),this.gtao.uniforms.uRes.value.set(o,t),this.blur.uniforms.uTexel.value.set(1/o,1/t)}render(o,t,n,s){const a=this.gtao.uniforms;a.tDepth.value=n,a.tG.value=s,a.uProjInv.value.copy(t.projectionMatrixInverse),a.uProj.value.copy(t.projectionMatrix),a.uFrame.value=this.frame++%16,Oo(o,this.gtao,this.tmp);const c=this.blur.uniforms;c.tAO.value=this.tmp.texture,c.tDepth.value=n,c.uProjInv.value.copy(t.projectionMatrixInverse),Oo(o,this.blur,this.rt)}dispose(){this.rt.dispose(),this.tmp.dispose()}}const S2=`
uniform sampler2D tSrc; uniform vec2 uTexel; uniform float uClamp;
varying vec2 vUv;
vec3 s(vec2 o){ return min(texture2D(tSrc, vUv + o * uTexel).rgb, vec3(uClamp)); }
void main(){
  vec3 a = s(vec2(-2,2)), b = s(vec2(0,2)), c = s(vec2(2,2));
  vec3 d = s(vec2(-2,0)), e = s(vec2(0,0)), f = s(vec2(2,0));
  vec3 g = s(vec2(-2,-2)), h = s(vec2(0,-2)), i = s(vec2(2,-2));
  vec3 j = s(vec2(-1,1)), k = s(vec2(1,1)), l = s(vec2(-1,-1)), m = s(vec2(1,-1));
  vec3 col = e * 0.125 + (a + c + g + i) * 0.03125 + (b + d + f + h) * 0.0625 + (j + k + l + m) * 0.125;
  gl_FragColor = vec4(col, 1.0);
}`,k2=`
uniform sampler2D tLow; uniform sampler2D tHigh; uniform vec2 uTexel; uniform float uMix;
varying vec2 vUv;
void main(){
  vec3 s = vec3(0.0);
  s += texture2D(tLow, vUv + uTexel * vec2(-1, 1)).rgb; s += texture2D(tLow, vUv + uTexel * vec2(0, 1)).rgb * 2.0; s += texture2D(tLow, vUv + uTexel * vec2(1, 1)).rgb;
  s += texture2D(tLow, vUv + uTexel * vec2(-1, 0)).rgb * 2.0; s += texture2D(tLow, vUv).rgb * 4.0; s += texture2D(tLow, vUv + uTexel * vec2(1, 0)).rgb * 2.0;
  s += texture2D(tLow, vUv + uTexel * vec2(-1, -1)).rgb; s += texture2D(tLow, vUv + uTexel * vec2(0, -1)).rgb * 2.0; s += texture2D(tLow, vUv + uTexel * vec2(1, -1)).rgb;
  s /= 16.0;
  gl_FragColor = vec4(texture2D(tHigh, vUv).rgb + s * uMix, 1.0);
}`;class P2{constructor(o,t){$0(this,"down",[]);$0(this,"up",[]);$0(this,"downMat");$0(this,"upMat");$0(this,"levels",5);this.downMat=$o(S2,{tSrc:{value:null},uTexel:{value:new De},uClamp:{value:40}}),this.upMat=$o(k2,{tLow:{value:null},tHigh:{value:null},uTexel:{value:new De},uMix:{value:.9}}),this.build(o,t)}build(o,t){for(const n of[...this.down,...this.up])n.dispose();this.down=[],this.up=[];for(let n=0;n<this.levels;n++){const s=Math.pow(2,n+1);this.down.push(os(o/s,t/s)),this.up.push(os(o/s,t/s))}}resize(o,t){this.build(o,t)}get output(){return this.up[0].texture}render(o,t,n,s){let a=t,c=n,l=s;for(let v=0;v<this.levels;v++)this.downMat.uniforms.tSrc.value=a,this.downMat.uniforms.uTexel.value.set(1/c,1/l),Oo(o,this.downMat,this.down[v]),a=this.down[v].texture,c=this.down[v].width,l=this.down[v].height;let p=this.down[this.levels-1].texture,h=this.down[this.levels-1].width,d=this.down[this.levels-1].height;for(let v=this.levels-1;v>=0;v--)this.upMat.uniforms.tLow.value=p,this.upMat.uniforms.tHigh.value=this.down[v].texture,this.upMat.uniforms.uTexel.value.set(1/h,1/d),this.upMat.uniforms.uMix.value=v===this.levels-1?0:.85,Oo(o,this.upMat,this.up[v]),p=this.up[v].texture,h=this.up[v].width,d=this.up[v].height}dispose(){for(const o of[...this.down,...this.up])o.dispose()}}const A2=`
#include <packing>
uniform sampler2D tDepth; uniform vec2 uShaftRes; uniform float uNear; uniform float uFar;
uniform sampler2D tColor; uniform sampler2D tG; uniform sampler2D tAO; uniform sampler2D tShaft; uniform sampler2D tSSR;
uniform float uAO; uniform float uShaft; uniform float uSSR;
uniform vec4 uHazeCol; uniform vec2 uGRes;
varying vec2 vUv;
${h1}
void main(){
  vec3 c = texture2D(tColor, vUv).rgb;
  vec4 g = texture2D(tG, vUv);
  // the sky dome writes a zero G-buffer (no roughness): it must never be darkened by AO or tinted by SSR
  float isSky = 1.0 - step(0.01, g.b);
  if (uAO > 0.0 && isSky < 0.5) {
    float ao = texture2D(tAO, vUv).r;
    // sunlit pixels keep their direct light; AO bites into the indirect-lit ones
    float sun = clamp(g.a, 0.0, 1.0);
    ao = mix(ao, 1.0, sun * 0.8);
    c *= mix(1.0, ao, uAO);
  }
  if (uSSR > 0.0 && isSky < 0.5) {
    vec4 s = texture2D(tSSR, vUv);
    float r = g.b;
    float nv = 0.55;
    float F = 0.04 + 0.96 * pow(1.0 - nv, 5.0);
    // mirror-smooth water gets a strong reflection of the sunlit houses
    float mirror = 1.0 - smoothstep(0.03, 0.09, r);
    c += s.rgb * s.a * mix(0.55, 0.12, smoothstep(0.1, 0.45, r)) * (F * 4.0) * uSSR * (1.0 + 2.6 * mirror);
  }
  if (uShaft > 0.0) {
    // joint-bilateral upsample of the low-res beams: taps at a different depth from this pixel are rejected
    float dep = texture2D(tDepth, vUv).r;
    float z = dep >= 0.99999 ? 1000.0 : -perspectiveDepthToViewZ(dep, uNear, uFar);
    vec2 st = vUv * uShaftRes - 0.5;
    vec2 b0 = floor(st);
    vec2 f = st - b0;
    vec3 acc = vec3(0.0); float wsum = 0.0;
    vec3 near = vec3(0.0); float best = 1e9;
    // 4x4 gaussian footprint: also dissolves the per-pixel ray-march jitter (no checker pattern at low ray resolution)
    for (int j = -1; j < 3; j++) for (int i = -1; i < 3; i++) {
      vec2 o = vec2(float(i), float(j));
      vec4 tp = texture2D(tShaft, (b0 + o + 0.5) / uShaftRes);
      vec2 dd = o - f;
      float wb = exp(-dot(dd, dd) * 1.5);
      float dz = abs(tp.a - z) / max(z * 0.06, 0.05);
      float w = wb / (1.0 + dz * dz * 8.0) + 1e-5 * wb;
      acc += tp.rgb * w; wsum += w;
      if (dz < best) { best = dz; near = tp.rgb; }
    }
    vec3 sh = wsum > 1e-3 ? acc / wsum : near;
    // foliage (roughness flag > 1.5) keeps its solid dark-green mass: beam scatter is cut over leaves and over the
    // gaps between them (3x3 dilated mask), so a backlit shrub never reads as a pale see-through ghost
    float fol = 0.0;
    for (int j = -1; j <= 1; j++) for (int i = -1; i <= 1; i++) fol += step(1.5, texture2D(tG, vUv + vec2(float(i), float(j)) * 1.5 / uGRes).b);
    fol = smoothstep(0.0, 4.0, fol);
    c += sh * uShaft * (1.0 - 0.85 * fol);
  }
  // warm golden aerial perspective toward the distant backdrop (open golden-hour views only)
  if (uHazeCol.a > 0.0 && isSky < 0.5) {
    float dep2 = texture2D(tDepth, vUv).r;
    float z2 = -perspectiveDepthToViewZ(dep2, uNear, uFar);
    float hz = (1.0 - exp(-max(z2 - 10.0, 0.0) * uHazeCol.a)) * 0.6;
    c = mix(c, uHazeCol.rgb, hz);
  }
  // sanitise: a single NaN / Inf / half-float-overflow pixel (degenerate normal, specular blow-up) would otherwise be
  // smeared by the bloom pyramid into a stray white glowing disc
  if (!(dot(c, vec3(1.0)) < 3.0e4) || any(isnan(c))) c = vec3(0.0);
  c = max(c, vec3(0.0));
  gl_FragColor = vec4(c, 1.0);
}`,T2=`
uniform sampler2D tHdr; uniform sampler2D tBloom; uniform sampler2D tExp; uniform sampler2D tG;
uniform vec2 uRes; uniform float uEV; uniform float uCourt; uniform float uBodycam; uniform float uSharp; uniform float uGrain; uniform float uTime;
uniform float uTone; uniform float uBloomAmt; uniform float uHalo; uniform float uFringe; uniform float uDistort; uniform float uAutoExp;
uniform vec3 uSunUV; uniform vec3 uSunCol; uniform float uFlare; uniform float uWarm; uniform vec3 uGlare;
varying vec2 vUv;
${h1}
vec3 neutral(vec3 color){
  const float startCompression = 0.8 - 0.04; const float desaturation = 0.15;
  float x = min(color.r, min(color.g, color.b));
  float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
  color -= offset;
  float peak = max(color.r, max(color.g, color.b));
  if (peak < startCompression) return color;
  const float d = 1.0 - startCompression;
  float newPeak = 1.0 - d * d / (peak + d - startCompression);
  color *= newPeak / peak;
  float g = 1.0 - 1.0 / (desaturation * (peak - newPeak) + 1.0);
  return mix(color, vec3(newPeak), g);
}
// AgX (Blender / Filament) with a punchy golden-hour look: darker midpoint, crushed toe, warm shoulder.
vec3 agxCurve(vec3 x){ vec3 x2 = x * x; vec3 x4 = x2 * x2; return 15.5 * x4 * x2 - 40.14 * x4 * x + 31.96 * x4 - 6.868 * x2 * x + 0.4298 * x2 + 0.1191 * x - 0.00232; }
vec3 filmic(vec3 color){
  const mat3 toRec = mat3(vec3(0.6274, 0.0691, 0.0164), vec3(0.3293, 0.9195, 0.0880), vec3(0.0433, 0.0113, 0.8956));
  const mat3 fromRec = mat3(vec3(1.6605, -0.1246, -0.0182), vec3(-0.5876, 1.1329, -0.1006), vec3(-0.0728, -0.0083, 1.1187));
  const mat3 inset = mat3(vec3(0.856627153315983, 0.137318972929847, 0.11189821299995), vec3(0.0951212405381588, 0.761241990602591, 0.0767994186031903), vec3(0.0482516061458583, 0.101439036467562, 0.811302368396859));
  const mat3 outset = mat3(vec3(1.1271005818144368, -0.1413297634984383, -0.14132976349843826), vec3(-0.11060664309660323, 1.157823702216272, -0.11060664309660294), vec3(-0.016493938717834573, -0.016493938717834257, 1.2519364065950405));
  const float minEv = -12.47393; const float maxEv = 4.026069;
  color = inset * (toRec * color);
  color = clamp((log2(max(color, 1e-10)) - minEv) / (maxEv - minEv), 0.0, 1.0);
  color = agxCurve(color);
  // look: slope / power / saturation (punchy), applied in the sigmoid's display space
  color = pow(max(color, 0.0), vec3(1.2));
  float l = dot(color, vec3(0.2126, 0.7152, 0.0722));
  color = l + 1.28 * (color - l);
  color = outset * color;
  color = pow(max(color, 0.0), vec3(2.2));
  return clamp(fromRec * color, 0.0, 1.0);
}
vec3 oetf(vec3 c){ return mix(c * 12.92, 1.055 * pow(max(c, 0.0), vec3(1.0 / 2.4)) - 0.055, step(0.0031308, c)); }
// the bloom pyramid sums five levels (about 3.7x the image): normalise it so glow is energy-conserving
const float BLOOM_NORM = 1.0 / 3.7;
vec3 fetch(vec2 uv, float e){
  vec3 c = texture2D(tHdr, uv).rgb;
  vec3 b = texture2D(tBloom, uv).rgb * BLOOM_NORM;
  return c * e + b * e * uBloomAmt;
}
void main(){
  vec2 p = vUv * 2.0 - 1.0;
  float aspect = uRes.x / uRes.y;
  vec2 pa = vec2(p.x * aspect, p.y);
  float r2 = dot(pa, pa) / (aspect * aspect + 1.0);
  // inverse radial distortion: the corners are pulled in, the centre stays sharp
  float k = uDistort * uBodycam;
  // scaled so the corners still sample inside the frame (no clamped smear at the edges)
  vec2 q = p * (1.0 + k * r2) / (1.0 + k);
  vec2 uv = q * 0.5 + 0.5;
  float meter = texture2D(tExp, vec2(0.5)).r;
  float e = meter * exp2(uEV);
  if (uAutoExp < 0.5) e = exp2(uEV) * 1.0;
  // no lateral colour: chromatic fringing put red/orange edges on the lantern irons and the arch, so it is off
  vec3 raw = texture2D(tHdr, uv).rgb;
  vec3 blm = texture2D(tBloom, uv).rgb * BLOOM_NORM * e;
  vec3 col = raw * e + blm * uBloomAmt;
  // sharpen on luminance (CAS-like)
  vec2 t = 1.0 / uRes;
  vec3 n1 = fetch(uv + vec2(t.x, 0.0), e), n2 = fetch(uv - vec2(t.x, 0.0), e), n3 = fetch(uv + vec2(0.0, t.y), e), n4 = fetch(uv - vec2(0.0, t.y), e);
  vec3 avg = (n1 + n2 + n3 + n4) * 0.25;
  float lc = luma(min(col, vec3(4.0))); float la = luma(min(avg, vec3(4.0)));
  float amt = uSharp * 0.45 * (1.0 - smoothstep(0.5, 2.5, lc));
  // clamp the overshoot so high-contrast silhouettes get no bright/dark halo
  float lmin = min(min(luma(min(n1, vec3(4.0))), luma(min(n2, vec3(4.0)))), min(luma(min(n3, vec3(4.0))), luma(min(n4, vec3(4.0)))));
  float lmax = max(max(luma(min(n1, vec3(4.0))), luma(min(n2, vec3(4.0)))), max(luma(min(n3, vec3(4.0))), luma(min(n4, vec3(4.0)))));
  float ls = clamp(lc + (lc - la) * amt, min(lmin, lc), max(lmax, lc));
  col *= ls / max(lc, 1e-4);
  // veiling glare only from genuine highlights (soft knee), so shade and the air between beams stay clean
  vec3 knee = max(blm - vec3(0.85), vec3(0.0));
  col += knee * uHalo * 9.0;
  col = max(col, vec3(0.0));
  // open sky: no sharpening halo, no bloom veil, no fringing; just the exposed sky radiance plus the sun's own glow
  float skyW = 1.0 - smoothstep(0.0, 0.03, texture2D(tG, uv).b);
  if (skyW > 0.0) {
    vec3 rawSky = raw * e + knee * uHalo * 9.0;
    col = mix(col, rawSky, skyW);
  }
  // sun disc occlusion test on the HDR (the disc is far brighter than anything else), then glow, starburst and ghosts
  if (uSunUV.z > 0.5 && uFlare > 0.0) {
    float vis = 0.0;
    for (int j = -2; j <= 2; j++) for (int i = -2; i <= 2; i++) {
      vec3 sc = texture2D(tHdr, uSunUV.xy + vec2(float(i), float(j)) * vec2(0.0022 / aspect, 0.0022)).rgb;
      vis += smoothstep(6.0, 14.0, luma(sc));
    }
    vis /= 25.0;
    if (vis > 0.001) {
      vec2 d = (uv - uSunUV.xy) * vec2(aspect, 1.0);
      float r = length(d);
      float ang = atan(d.y, d.x);
      float rays = pow(abs(cos(ang * 3.0 + 0.3)), 90.0) * 0.8 + pow(abs(cos(ang * 3.0 + 1.35)), 140.0) * 0.45 + pow(abs(cos(ang * 17.0 + 1.3)), 30.0) * 0.08;
      vec3 sunc = uSunCol;
      vec3 f = sunc * (exp(-r * 40.0) * 3.0 + exp(-r * 10.0) * 0.5 + rays * exp(-r * 9.0) * 0.55);
      // ghosts along the line through the frame centre
      vec2 axis = (vec2(0.5) - uSunUV.xy);
      for (int k = 0; k < 4; k++) {
        float fk = float(k);
        float tpos = 0.55 + fk * 0.42;
        vec2 gp = uSunUV.xy + axis * tpos * 2.0 * (0.5 + 0.25 * fk);
        float gr = length((uv - gp) * vec2(aspect, 1.0));
        float size = 0.025 + 0.03 * fract(fk * 0.37 + 0.2);
        // thin tinted rings only (no filled white discs), faded out before they reach the frame edge
        float ring = smoothstep(size, size * 0.75, gr) * smoothstep(size * 0.45, size * 0.85, gr);
        float inFrame = smoothstep(0.02, 0.12, min(min(gp.x, 1.0 - gp.x), min(gp.y, 1.0 - gp.y)));
        vec3 tint = mix(vec3(1.0, 0.55, 0.25), vec3(0.55, 0.62, 0.45), fract(fk * 0.61));
        f += tint * ring * 0.03 * inFrame;
      }
      col += f * vis * uFlare * e * 0.6;
    }
  }
  // art-directed glare where low sun strikes the brightest stonework (e.g. the sunlit arch): a small warm starburst,
  // gated by the exposed brightness at its source so it vanishes when the spot is shaded or occluded
  if (uGlare.z > 0.0) {
    vec2 gd = (uv - uGlare.xy) * vec2(aspect, 1.0);
    float gr = length(gd);
    float ga = atan(gd.y, gd.x);
    vec3 src = vec3(0.0);
    for (int j = -1; j <= 1; j++) for (int i = -1; i <= 1; i++) src += texture2D(tHdr, uGlare.xy + vec2(float(i), float(j)) * 0.006).rgb;
    float gate = smoothstep(0.35, 1.2, luma(src / 9.0) * e);
    float rays = pow(abs(cos(ga * 3.0 + 0.45)), 70.0) * 0.9 + pow(abs(cos(ga * 3.0 + 1.5)), 130.0) * 0.55 + pow(abs(cos(ga * 13.0 + 0.7)), 26.0) * 0.1;
    vec3 gc = uSunCol * vec3(1.0, 0.82, 0.55);
    vec3 gf = gc * (exp(-gr * 60.0) * 1.4 + exp(-gr * 13.0) * 0.22 + rays * exp(-gr * 6.5) * (0.35 + 0.65 * exp(-gr * 20.0)));
    col += gf * gate * uGlare.z * e;
  }
  // optical vignette: smooth cos^4-like falloff, no hard housing edge
  float vr = r2 * 1.35;
  float fall = mix(1.0, 1.0 / ((1.0 + vr * 0.55) * (1.0 + vr * 0.55)), 0.6 * uBodycam);
  // In the open court apply lens falloff to light, before the film
  // shoulder. Keep dark timber and contact shadows off the daylight lift.
  if (uCourt > 0.0) {
    // Use the meter before the exposure slider, sharpening or bloom.
    // A narrow linear ramp exaggerates wear on clay and stone. Blend
    // over several exposure stops to retain variation within each tile.
    float sunlit = smoothstep(-6.35, -2.6, log2(max(luma(raw) * meter, 1e-5)));
    col *= mix(1.0, fall, uCourt) * exp2(1.55 * uCourt * sunlit);
  }
  // white balance cooled at the low end to keep the amber of the sun
  float lm = luma(col);
  vec3 skyIn = col;
  // split tone (same for every view): cool, deep shadows; warm golden highlights
  float scene = 1.0 - skyW;
  // (a golden-hour open view keeps its shade warm-brown with only a hint of sky blue)
  vec3 shadeTint = mix(vec3(0.88, 0.96, 1.1), vec3(1.12, 0.95, 0.84), uWarm);
  col *= mix(vec3(1.0), mix(shadeTint, vec3(1.0), smoothstep(0.0, mix(0.18, 0.3, uWarm), lm)), scene);
  col *= mix(vec3(1.0), mix(vec3(1.0), mix(vec3(1.08, 1.0, 0.86), vec3(1.16, 0.99, 0.76), uWarm), smoothstep(0.25, 2.2, lm)), scene);
  vec3 mapped = uTone < 0.5 ? neutral(col) : filmic(col);
  // the open sky is tone-mapped hue-preserving (no AgX hue skew, no grade tint), so amber stays amber and azure stays azure
  if (skyW > 0.0) {
    float m = max(skyIn.r, max(skyIn.g, skyIn.b));
    float mm = 1.0 - exp(-m * 1.25);
    vec3 sk = skyIn * (mm / max(m, 1e-4));
    // only the sun disc itself burns to white
    sk = mix(sk, vec3(mm), smoothstep(4.0, 14.0, m) * 0.6);
    // linear display values: the oetf below lifts them, so pre-darken a touch to keep the zenith a deep cobalt
    sk = pow(sk, vec3(1.18));
    mapped = mix(mapped, sk, skyW);
  }
  vec3 outc = oetf(clamp(mapped, 0.0, 1.0));
  outc *= mix(fall, 1.0, uCourt);
  // grain, animated; dither
  float gn = ign(gl_FragCoord.xy + floor(uTime * 24.0) * 11.3) - 0.5;
  outc += gn * uGrain * (0.35 + 0.65 * (1.0 - lm / (lm + 0.5)));
  outc += (ign(gl_FragCoord.xy * 1.7 + 3.0) - 0.5) / 255.0;
  gl_FragColor = vec4(outc, 1.0);
}`,E2=`
uniform sampler2D tSrc; uniform vec2 uRes;
varying vec2 vUv;
float lu(vec3 c){ return dot(c, vec3(0.299, 0.587, 0.114)); }
void main(){
  vec2 px = 1.0 / uRes;
  vec3 rgbM = texture2D(tSrc, vUv).rgb;
  vec3 rgbNW = texture2D(tSrc, vUv + vec2(-1.0, -1.0) * px).rgb;
  vec3 rgbNE = texture2D(tSrc, vUv + vec2(1.0, -1.0) * px).rgb;
  vec3 rgbSW = texture2D(tSrc, vUv + vec2(-1.0, 1.0) * px).rgb;
  vec3 rgbSE = texture2D(tSrc, vUv + vec2(1.0, 1.0) * px).rgb;
  float lM = lu(rgbM), lNW = lu(rgbNW), lNE = lu(rgbNE), lSW = lu(rgbSW), lSE = lu(rgbSE);
  float lMin = min(lM, min(min(lNW, lNE), min(lSW, lSE)));
  float lMax = max(lM, max(max(lNW, lNE), max(lSW, lSE)));
  if (lMax - lMin < max(0.0312, lMax * 0.125)) { gl_FragColor = vec4(rgbM, 1.0); return; }
  vec2 dir = vec2(-((lNW + lNE) - (lSW + lSE)), ((lNW + lSW) - (lNE + lSE)));
  float red = max((lNW + lNE + lSW + lSE) * 0.25 * 0.125, 1.0 / 128.0);
  float rcp = 1.0 / (min(abs(dir.x), abs(dir.y)) + red);
  dir = clamp(dir * rcp, vec2(-8.0), vec2(8.0)) * px;
  vec3 a = 0.5 * (texture2D(tSrc, vUv + dir * (1.0 / 3.0 - 0.5)).rgb + texture2D(tSrc, vUv + dir * (2.0 / 3.0 - 0.5)).rgb);
  vec3 b = a * 0.5 + 0.25 * (texture2D(tSrc, vUv + dir * -0.5).rgb + texture2D(tSrc, vUv + dir * 0.5).rgb);
  float lb = lu(b);
  gl_FragColor = vec4((lb < lMin || lb > lMax) ? a : b, 1.0);
}`;class C2{constructor(o,t){$0(this,"merged");$0(this,"ldr");$0(this,"fxaa");$0(this,"merge");$0(this,"comp");this.merged=os(o,t,{generateMipmaps:!0,minFilter:ri}),this.ldr=os(o,t,{type:Ia}),this.fxaa=$o(E2,{tSrc:{value:null},uRes:{value:new De(o,t)}}),this.merge=$o(A2,{tColor:{value:null},tG:{value:null},tAO:{value:null},tShaft:{value:null},tSSR:{value:null},tDepth:{value:null},uShaftRes:{value:new De(1,1)},uNear:{value:.05},uFar:{value:400},uAO:{value:1},uShaft:{value:1},uSSR:{value:1},uHazeCol:{value:new io(0,0,0,0)},uGRes:{value:new De(o,t)}}),this.comp=$o(T2,{tHdr:{value:null},tBloom:{value:null},tExp:{value:null},tG:{value:null},uRes:{value:new De(o,t)},uEV:{value:0},uCourt:{value:0},uBodycam:{value:1},uSharp:{value:.95},uGrain:{value:u1.grain},uTime:{value:0},uTone:{value:0},uBloomAmt:{value:.04},uHalo:{value:u1.halo},uFringe:{value:u1.fringe},uDistort:{value:u1.distort},uAutoExp:{value:1},uSunUV:{value:new e0},uSunCol:{value:new xt},uFlare:{value:1},uGlare:{value:new e0},uWarm:jt.uSkyWarm})}resize(o,t){this.merged.setSize(o,t),this.ldr.setSize(o,t),this.comp.uniforms.uRes.value.set(o,t),this.fxaa.uniforms.uRes.value.set(o,t),this.merge.uniforms.uGRes.value.set(o,t)}setHaze(o,t,n,s){this.merge.uniforms.uHazeCol.value.set(o,t,n,s)}mergeInputs(o,t,n,s,a,c,l,p,h){const d=this.merge.uniforms;d.tDepth.value=l??null,p&&(d.uNear.value=p.near,d.uFar.value=p.far),h&&d.uShaftRes.value.copy(h),d.tColor.value=t,d.tG.value=n,d.tAO.value=s,d.tShaft.value=a,d.tSSR.value=c,d.uAO.value=s?1:0,d.uShaft.value=a?1:0,d.uSSR.value=c?1:0,Oo(o,this.merge,this.merged)}finish(o,t,n,s,a){const c=this.comp.uniforms;c.uSunUV.value.copy(a.sunUV),c.uSunCol.value.copy(a.sunCol),c.uFlare.value=a.flare,a.glare?c.uGlare.value.copy(a.glare):c.uGlare.value.set(0,0,0),c.tHdr.value=t,c.tBloom.value=n,c.tExp.value=s,c.tG.value=a.gbuf,c.uCourt.value=a.court,c.uEV.value=a.ev,c.uBodycam.value=a.bodycam,c.uSharp.value=a.sharp,c.uGrain.value=a.grain,c.uTime.value=a.time,c.uTone.value=a.tone,c.uAutoExp.value=a.auto?1:0,Oo(o,this.comp,this.ldr),this.fxaa.uniforms.tSrc.value=this.ldr.texture,Oo(o,this.fxaa,null)}dispose(){this.merged.dispose(),this.ldr.dispose()}}const I2=`
uniform sampler2D tColor; uniform sampler2D tG; uniform sampler2D tPrev; uniform float uDt; uniform float uFirst; uniform float uKey; uniform vec2 uSize;
varying vec2 vUv;
float luma(vec3 c){ return dot(c, vec3(0.2126, 0.7152, 0.0722)); }
void main(){
  float lod = max(log2(max(uSize.x, uSize.y) / 64.0), 0.0);
  float sum = 0.0, wsum = 0.0;
  for (int y = 0; y < 9; y++) for (int x = 0; x < 16; x++) {
    vec2 uv = (vec2(float(x), float(y)) + 0.5) / vec2(16.0, 9.0);
    vec2 q = uv - 0.5;
    float w = exp(-dot(q, q) * 5.0);
    vec3 c = textureLod(tColor, uv, lod).rgb;
    float l = min(luma(c), 5.0);
    // highlights count a little more so a bright sun-lit wall holds the exposure down
    // highlights weigh much more so sunlit patches hold the exposure and the shade falls deep
    float hw = 1.0 + 3.0 * smoothstep(0.6, 4.0, l);
    // the open sky barely moves the iris: expose for the place, let the sky glow
    float sky = 1.0 - step(0.01, textureLod(tG, uv, 0.0).b);
    hw *= mix(1.0, 0.2, sky);
    sum += log2(l + 0.01) * w * hw; wsum += w * hw;
  }
  float avg = exp2(sum / wsum);
  float target = clamp(uKey / max(avg, 1e-3), 0.12, 7.0);
  float prev = texture2D(tPrev, vec2(0.5)).r;
  float tau = target < prev ? 0.35 : 0.9; // iris closes faster than it opens
  float e = uFirst > 0.5 ? target : mix(prev, target, 1.0 - exp(-uDt / tau));
  gl_FragColor = vec4(e, 0.0, 0.0, 1.0);
}`;class D2{constructor(){$0(this,"a",os(1,1));$0(this,"b",os(1,1));$0(this,"mat");$0(this,"first",1);this.mat=$o(I2,{tColor:{value:null},tG:{value:null},tPrev:{value:null},uDt:{value:.016},uFirst:{value:1},uKey:{value:.12},uSize:{value:new De(1,1)}})}get texture(){return this.a.texture}render(o,t,n,s,a,c){const l=this.mat.uniforms;l.tColor.value=t,l.tG.value=c,l.tPrev.value=this.a.texture,l.uDt.value=Math.min(a,.1),l.uFirst.value=this.first,l.uSize.value.set(n,s),this.first=0,Oo(o,this.mat,this.b);const p=this.a;this.a=this.b,this.b=p}reset(){this.first=1}dispose(){this.a.dispose(),this.b.dispose()}}const Pe={segments:24,rectangles:8,mats:4,air:4};function An(e,o,t){if(o>t)throw new RangeError(`Pilot ${e}: ${o} entries exceed capacity ${t}`)}function on(e){return{value:Array.from({length:e},()=>new io(0,0,0,0))}}function m1(e,o){const t=new Map;for(const n of e){if(!n.id||t.has(n.id))throw Error(`Invalid or duplicate ${o} ID: ${n.id}`);t.set(n.id,n)}return t}function q2(e){const o=m1(e,"section"),t=new Map;let n=0,s=0,a=0;for(const b of o.values()){t.set(b.id,m1(b.lanes,b.id+" lane")),m1(b.rectangles,b.id+" rectangle"),m1(b.mats,b.id+" mat");for(const g of b.lanes){if(g.pts.length<2)throw Error(`Empty lane ${b.id}/${g.id}`);n+=g.pts.length-1}s+=b.rectangles.length,a+=b.mats.length}An("lane segments",n,Pe.segments),An("rectangles",s,Pe.rectangles),An("mats",a,Pe.mats);const c=on(Pe.segments),l=on(Pe.segments),p=on(Pe.rectangles),h=on(Pe.rectangles),d=on(Pe.rectangles),v=on(Pe.mats),f={value:new io(0,0,0,0)};let r=0,i=0,u=0;for(const b of o.values()){const g=t.get(b.id);for(const m of[...g.keys()].sort()){const y=g.get(m);let M=0;for(let P=1;P<y.pts.length;P++){const[z,x]=y.pts[P-1],[k,E]=y.pts[P],I=Math.hypot(k-z,E-x);if(!(I>0&&Number.isFinite(I)&&y.hw>0))throw Error(`Invalid segment ${b.id}/${m}/${P-1}`);c.value[r].set(z,x,k,E),l.value[r++].set(y.hw,y.front,M,y.kind),M+=I}}for(const m of b.rectangles)p.value[i].set(m.f.ox,m.f.oz,m.f.ax,m.f.az),h.value[i].set(m.a0,m.a1,m.c0,m.c1),d.value[i++].set(m.kind,m.y,0,0);for(const m of b.mats)v.value[u].set(m.x,m.z,m.along,m.angle),f.value.setComponent(u++,m.across)}function w(b,g,m){var M,P;const y=(P=(M=t.get(b))==null?void 0:M.get(g))==null?void 0:P.pts;if(!(y!=null&&y[m])||!y[m+1])throw Error(`Missing paving axis ${b}/${g}/${m}`);return{value:new io(...y[m],...y[m+1])}}return{segment:w,uniforms:{uLaneA:c,uLaneB:l,uRectA:p,uRectB:h,uRectC:d,uMatA:v,uMatAcross:f}}}const _2=`
#include <packing>
uniform sampler2D tDepth; uniform sampler2D tShadow; uniform mat4 uInvViewProj; uniform mat4 uShadowMat; uniform vec3 uCam;
uniform vec3 uSunDir; uniform vec3 uSunColor; uniform float uFrame; uniform float uGain; uniform float uBias; uniform float uHaze;
uniform vec4 uAirA[${Pe.air}]; uniform vec4 uAirB[${Pe.air}]; uniform float uTime; uniform float uNear; uniform float uFar;
varying vec2 vUv;
${h1}
float sh21(vec2 p){ vec3 p3 = fract(vec3(p.xyx) * 0.1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }
float sn2(vec2 p){ vec2 i = floor(p); vec2 f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(sh21(i), sh21(i + vec2(1,0)), f.x), mix(sh21(i + vec2(0,1)), sh21(i + vec2(1,1)), f.x), f.y); }
// dust filaments stretched along the sun direction: constant along each light ray, so the lit volume breaks into
// distinct crisp diagonal beams with clean dark air between them (Afterlight's look) instead of a uniform milky wedge
vec3 g_T; vec3 g_B;
float streaks(vec3 p){
  vec2 q = vec2(dot(p, g_T), dot(p, g_B));
  float drift = uTime * 0.02;
  float a = sn2(q * 2.6 + vec2(drift, 0.0));
  float b = sn2(q * 6.1 + vec2(3.1, -drift * 1.7));
  float n = a * 0.7 + b * 0.3;
  return 0.008 + 5.0 * smoothstep(0.565, 0.735, n);
}
float airDensity(vec3 p){
  float d = 0.0;
  for (int i = 0; i < ${Pe.air}; i++) {
    vec2 q = p.xz - uAirA[i].xy;
    float a = dot(q, uAirB[i].xy);
    float c = dot(q, vec2(-uAirB[i].y, uAirB[i].x));
    float inside = step(abs(a), uAirA[i].z) * step(abs(c), uAirA[i].w) * step(p.y, uAirB[i].w) * step(0.0, p.y);
    d += inside * uAirB[i].z;
  }
  return d;
}
/** Ray span [t0, t1] through the union of the dusty air boxes (t0 > t1 when the ray misses them all). */
vec2 airSpan(vec3 o, vec3 d){
  float t0 = 1e9, t1 = -1e9;
  for (int i = 0; i < ${Pe.air}; i++) {
    if (uAirB[i].z <= 0.0) continue;
    vec2 ax = uAirB[i].xy; vec2 bx = vec2(-ax.y, ax.x);
    vec2 q = o.xz - uAirA[i].xy;
    vec3 lo = vec3(dot(q, ax), o.y, dot(q, bx));
    vec3 ld = vec3(dot(d.xz, ax), d.y, dot(d.xz, bx));
    vec3 lo3 = vec3(-uAirA[i].z, 0.0, -uAirA[i].w);
    vec3 hi3 = vec3(uAirA[i].z, uAirB[i].w, uAirA[i].w);
    vec3 inv = 1.0 / (ld + vec3(1e-6));
    vec3 ta = (lo3 - lo) * inv; vec3 tb = (hi3 - lo) * inv;
    vec3 tmn = min(ta, tb); vec3 tmx = max(ta, tb);
    float n = max(max(tmn.x, tmn.y), tmn.z);
    float f = min(min(tmx.x, tmx.y), tmx.z);
    if (f > max(n, 0.0)) { t0 = min(t0, max(n, 0.0)); t1 = max(t1, f); }
  }
  return vec2(t0, t1);
}
float sunLit(vec3 p){
  vec4 sc = uShadowMat * vec4(p, 1.0);
  vec3 s = sc.xyz / sc.w;
  if (s.x > 0.0 && s.x < 1.0 && s.y > 0.0 && s.y < 1.0 && s.z < 1.0) return step(s.z - uBias, unpackRGBAToDepth(texture2D(tShadow, s.xy)));
  return 1.0;
}
void main(){
  float dep = texture2D(tDepth, vUv).r;
  vec4 w = uInvViewProj * vec4(vUv * 2.0 - 1.0, dep * 2.0 - 1.0, 1.0);
  w /= w.w;
  vec4 wf = uInvViewProj * vec4(vUv * 2.0 - 1.0, 1.0, 1.0);
  wf /= wf.w;
  vec3 dir = normalize(wf.xyz - uCam);
  float len = min(length(w.xyz - uCam), 60.0);
  bool skyPx = dep >= 0.99999;
  if (skyPx) len = 20.0;
  float jit = ign(gl_FragCoord.xy + uFrame * 7.13);
  float cosT = dot(dir, uSunDir);
  g_T = normalize(cross(uSunDir, abs(uSunDir.y) > 0.95 ? vec3(1.0, 0.0, 0.0) : vec3(0.0, 1.0, 0.0)));
  g_B = cross(g_T, uSunDir);
  // a moderate forward lobe: beams stay visible from the side and the sun itself does not bloom into a fog ball
  float g = 0.5;
  float hg = (1.0 - g * g) / (4.0 * 3.14159265 * pow(1.0 + g * g - 2.0 * g * cosT, 1.5));
  float phase = mix(0.0796, hg, 0.55);
  float sum = 0.0;
  // 1. most of the samples go into the dusty air boxes (passages, court, pergola): short steps give hard-edged beams
  vec2 sp = airSpan(uCam, dir);
  sp.y = min(sp.y, len);
  const int NA = STEPS * 3 / 4;
  const int NH = STEPS - NA;
  if (skyPx) sp = vec2(1e9, -1e9);
  if (sp.y > sp.x) {
    float sl = (sp.y - sp.x) / float(NA);
    for (int i = 0; i < NA; i++) {
      float t = sp.x + (float(i) + jit) * sl;
      vec3 p = uCam + dir * t;
      float lit = sunLit(p);
      // near-field ramp: no scatter right on the lens, so foreground props and foliage are never fogged over
      float nearF = smoothstep(0.5, 2.6, t);
      if (lit > 0.0) sum += lit * nearF * (airDensity(p) * streaks(p) + uHaze * exp(-max(p.y, 0.0) * 0.22)) * sl;
    }
  }
  // 2. a thin aerial haze along the rest of the ray
  float stepLen = len / float(NH);
  for (int i = 0; i < NH; i++) {
    float t = (float(i) + jit) * stepLen;
    if (t > sp.x && t < sp.y) continue;
    vec3 p = uCam + dir * t;
    sum += sunLit(p) * uHaze * exp(-max(p.y, 0.0) * 0.22) * stepLen;
  }
  vec3 col = uSunColor * sum * phase * uGain;
  // alpha carries the view depth so the merge can upsample depth-aware (no beam light bleeding over near silhouettes)
  float vz = skyPx ? 1000.0 : -perspectiveDepthToViewZ(dep, uNear, uFar);
  gl_FragColor = vec4(col, vz);
}`;class G2{constructor(o,t,n,s){$0(this,"rt");$0(this,"mat");$0(this,"frame",0);$0(this,"invVP",new Ne);An("shaft air boxes",s.length,Pe.air),this.rt=os(o,t);const a=Array.from({length:Pe.air},()=>new io),c=Array.from({length:Pe.air},()=>new io);s.forEach((l,p)=>{a[p].set(l.cx,l.cz,l.halfLen,l.halfWidth),c[p].set(l.ax,l.az,l.density,l.height)}),this.mat=$o(_2,{tDepth:{value:null},tShadow:{value:null},uInvViewProj:{value:this.invVP},uShadowMat:{value:new Ne},uCam:{value:new e0},uSunDir:{value:new e0},uSunColor:{value:new xt},uFrame:{value:0},uGain:{value:1},uBias:{value:3e-4},uHaze:{value:15e-5},uTime:{value:0},uNear:{value:.05},uFar:{value:400},uAirA:{value:a},uAirB:{value:c}},{STEPS:String(n)})}setSteps(o){this.mat.defines.STEPS=String(o),this.mat.needsUpdate=!0}resize(o,t){this.rt.setSize(o,t)}render(o,t,n,s,a,c){const l=s.shadow.map;if(!l)return!1;const p=this.mat.uniforms;return this.invVP.copy(t.projectionMatrix).multiply(t.matrixWorldInverse).invert(),p.tDepth.value=n,p.tShadow.value=l.texture,p.uShadowMat.value.copy(s.shadow.matrix),p.uCam.value.copy(t.position),p.uSunDir.value.copy(s.position).sub(s.target.position).normalize(),p.uSunColor.value.copy(a),p.uFrame.value=this.frame++%32,p.uTime.value=performance.now()/1e3,p.uNear.value=t.near,p.uFar.value=t.far,p.uGain.value=c,p.uBias.value=Math.abs(s.shadow.bias)*1.5+2e-4,Oo(o,this.mat,this.rt),!0}dispose(){this.rt.dispose()}}const R2=`
uniform sampler2D tColor; uniform sampler2D tDepth; uniform sampler2D tG; uniform mat4 uProj; uniform mat4 uProjInv; uniform float uFrame;
varying vec2 vUv;
${h1}
vec3 vpAt(vec2 uv){ float d = texture2D(tDepth, uv).r; vec4 v = uProjInv * vec4(uv * 2.0 - 1.0, d * 2.0 - 1.0, 1.0); return v.xyz / v.w; }
void main(){
  float dep = texture2D(tDepth, vUv).r;
  vec4 g = texture2D(tG, vUv);
  float rough = g.b;
  if (dep >= 0.99999 || rough > 0.45 || (g.x == 0.0 && g.y == 0.0 && g.a == 0.0)) { gl_FragColor = vec4(0.0); return; }
  vec3 P = vpAt(vUv);
  vec3 N = octDec(g.xy);
  vec3 V = normalize(P);
  vec3 R = reflect(V, N);
  if (R.z > 0.2) { gl_FragColor = vec4(0.0); return; }
  float jit = ign(gl_FragCoord.xy + uFrame * 3.1);
  float dist = 0.0;
  float stepL = 0.12;
  vec3 prev = P;
  float prevDist = 0.0;
  vec2 hitUv = vec2(0.0);
  float conf = 0.0;
  for (int i = 0; i < SSR_STEPS; i++) {
    dist += stepL * (0.6 + jit * 0.8);
    stepL *= 1.13;
    vec3 Q = P + R * dist;
    vec4 c = uProj * vec4(Q, 1.0);
    vec2 uv = c.xy / c.w * 0.5 + 0.5;
    if (uv.x < 0.0 || uv.x > 1.0 || uv.y < 0.0 || uv.y > 1.0 || Q.z > -0.05) break;
    float sd = texture2D(tDepth, uv).r;
    if (sd >= 0.99999) { prev = Q; prevDist = dist; continue; }
    vec4 sv = uProjInv * vec4(uv * 2.0 - 1.0, sd * 2.0 - 1.0, 1.0);
    float sz = sv.z / sv.w;
    float diff = sz - Q.z; // positive when the ray is behind the surface
    float thick = 0.25 + dist * 0.06;
    if (diff > 0.0 && diff < thick) {
      float lo = prevDist, hi = dist;
      for (int k = 0; k < 4; k++) {
        float mid = 0.5 * (lo + hi);
        vec3 M = P + R * mid;
        vec4 mc = uProj * vec4(M, 1.0);
        vec2 muv = mc.xy / mc.w * 0.5 + 0.5;
        float md = texture2D(tDepth, muv).r;
        vec4 mv = uProjInv * vec4(muv * 2.0 - 1.0, md * 2.0 - 1.0, 1.0);
        if (mv.z / mv.w - M.z > 0.0) hi = mid; else lo = mid;
      }
      vec3 H = P + R * hi;
      vec4 hc = uProj * vec4(H, 1.0);
      hitUv = hc.xy / hc.w * 0.5 + 0.5;
      vec2 e = min(hitUv, 1.0 - hitUv);
      conf = smoothstep(0.0, 0.08, min(e.x, e.y)) * (1.0 - smoothstep(0.0, 22.0, hi));
      break;
    }
    prev = Q; prevDist = dist;
  }
  if (conf <= 0.0) { gl_FragColor = vec4(0.0); return; }
  gl_FragColor = vec4(min(texture2D(tColor, hitUv).rgb, vec3(24.0)), conf);
}`;class W2{constructor(o,t,n){$0(this,"rt");$0(this,"mat");$0(this,"frame",0);this.rt=os(o,t),this.mat=$o(R2,{tColor:{value:null},tDepth:{value:null},tG:{value:null},uProj:{value:new Ne},uProjInv:{value:new Ne},uFrame:{value:0}},{SSR_STEPS:String(n)})}resize(o,t){this.rt.setSize(o,t)}render(o,t,n,s,a){const c=this.mat.uniforms;c.tColor.value=n,c.tDepth.value=s,c.tG.value=a,c.uProj.value.copy(t.projectionMatrix),c.uProjInv.value.copy(t.projectionMatrixInverse),c.uFrame.value=this.frame++%16,Oo(o,this.mat,this.rt)}dispose(){this.rt.dispose()}}const L2=`
uniform sampler2D tSrc; uniform float uMode; uniform float uScale;
varying vec2 vUv;
void main(){
  vec4 c = texture2D(tSrc, vUv);
  if (uMode > 0.5 && uMode < 1.5) c = vec4(vec3(pow(c.r, 0.45)), 1.0);
  if (uMode > 1.5) c = vec4(c.rgb * uScale, 1.0);
  gl_FragColor = vec4(c.rgb, 1.0);
}`;class j2{constructor(o,t){$0(this,"renderer");$0(this,"sceneRT");$0(this,"width",2);$0(this,"height",2);$0(this,"preset",ks.balanced);$0(this,"caps");$0(this,"ao",null);$0(this,"shafts",null);$0(this,"ssr",null);$0(this,"bloom");$0(this,"exposure",new D2);$0(this,"comp");$0(this,"debugMat",$o(L2,{tSrc:{value:null},uMode:{value:0},uScale:{value:1}}));$0(this,"airs",[]);$0(this,"sun",null);$0(this,"sunColor",new xt(1,1,1));$0(this,"shaftGain",1);$0(this,"flare",1);$0(this,"glareWorld",null);$0(this,"glareAmt",0);$0(this,"glareV",new e0);$0(this,"hazeDensity",.03);$0(this,"hazeScale",1.1);$0(this,"preRender",[]);$0(this,"debug",null);$0(this,"fixedExposure",null);$0(this,"viewEV",0);$0(this,"sunUV",new e0);$0(this,"sunTmp",new e0);$0(this,"camera",null);$0(this,"shaftResV",new De(1,1));this.settings=t;const n=new ii({canvas:o,antialias:!1,powerPreference:"high-performance",stencil:!1,alpha:!1,preserveDrawingBuffer:!1});this.renderer=n,n.toneMapping=li,n.outputColorSpace=hi,n.shadowMap.enabled=!0,n.shadowMap.type=fi,n.shadowMap.autoUpdate=!1,n.autoClear=!0,n.setClearColor(0,1);const s=n.getContext(),a=typeof WebGL2RenderingContext<"u"&&s instanceof WebGL2RenderingContext;this.caps={webgl2:a,halfFloat:!!s.getExtension("EXT_color_buffer_half_float")||!!s.getExtension("EXT_color_buffer_float"),msaa:0,maxSamples:a?s.getParameter(s.MAX_SAMPLES):0}}setMergeHaze(){const o=jt.uSkyWarm.value,t=this.hazeScale;this.comp.setHaze(this.sunColor.r*t,this.sunColor.g*t*.8,this.sunColor.b*t*.5,o>0?this.hazeDensity*o:0)}setQuality(o){this.preset=o,this.build()}fit(o,t,n,s=1){let a=o*n,c=t*n;const l=this.preset.maxPixels,p=Math.min(1,Math.sqrt(l/(a*c)))*s;a=Math.max(2,Math.round(a*p)),c=Math.max(2,Math.round(c*p)),!(a===this.width&&c===this.height&&this.sceneRT)&&(this.width=a,this.height=c,this.renderer.setPixelRatio(1),this.renderer.setSize(a,c,!1),this.build())}build(){var h,d,v,f;const o=this.width,t=this.height,n=this.preset,s=Math.min(n.msaa,this.caps.maxSamples);this.caps.msaa=s,(h=this.sceneRT)==null||h.dispose();const a=new di(o,t);a.type=ui,this.sceneRT=new nr(o,t,{type:Z1,format:Ka,count:2,samples:s,minFilter:e1,magFilter:e1,depthBuffer:!0,depthTexture:a,generateMipmaps:!1}),this.sceneRT.textures[0].name="hdr",this.sceneRT.textures[1].name="gbuf";const c=r=>[Math.max(2,Math.round(o*r)),Math.max(2,Math.round(t*r))];if((d=this.ao)==null||d.dispose(),this.ao=null,n.gtao!=="off"){const[r,i]=c(n.gtao==="half"?.5:1);this.ao=new z2(r,i)}(v=this.shafts)==null||v.dispose();const[l,p]=c(n.rayScale);if(this.shafts=new G2(l,p,n.steps,this.airs),(f=this.ssr)==null||f.dispose(),this.ssr=null,n.ssr!=="off"){const[r,i]=c(n.ssr==="half"?.5:1);this.ssr=new W2(r,i,n.ssr==="full"?40:28)}this.bloom?this.bloom.resize(o,t):this.bloom=new P2(o,t),this.comp?this.comp.resize(o,t):this.comp=new C2(o,t),this.exposure.reset()}shaftRes(){return this.shafts&&this.shaftResV.set(this.shafts.rt.width,this.shafts.rt.height),this.shaftResV}setAirBoxes(o){this.airs=o,this.sceneRT&&this.build()}render(o,t,n){const s=this.renderer,a=this.settings();for(const f of this.preRender)f(s,o,t);this.camera=t,jt.uExpTex.value=this.exposure.texture,s.setRenderTarget(this.sceneRT),s.setClearColor(0,1),s.clear(!0,!0,!0),s.render(o,t);const c=this.sceneRT.depthTexture,l=this.sceneRT.textures[0],p=this.sceneRT.textures[1];let h=null;this.ao&&a.ao&&(this.ao.render(s,t,c,p),h=this.ao.rt.texture);let d=null;this.shafts&&a.shafts&&this.sun&&this.shafts.render(s,t,c,this.sun,this.sunColor,this.shaftGain)&&(d=this.shafts.rt.texture);let v=null;this.ssr&&a.reflections&&(this.ssr.render(s,t,l,c,p),v=this.ssr.rt.texture),this.setMergeHaze(),this.comp.mergeInputs(s,l,p,h,d,v,c,t,this.shaftRes()),this.finishFrom(this.comp.merged.texture,n,a),s.setRenderTarget(null)}finishFrom(o,t,n){var l;const s=this.renderer;if(this.bloom.render(s,o,this.width,this.height),this.exposure.render(s,this.comp.merged.texture,this.width,this.height,t.dt,this.sceneRT.textures[1]),this.debug){const p=this.debugMat.uniforms;let h=o;p.uMode.value=0,this.debug==="ao"&&this.ao?(h=this.ao.rt.texture,p.uMode.value=0):this.debug==="shafts"&&this.shafts?(h=this.shafts.rt.texture,p.uMode.value=2,p.uScale.value=1):this.debug==="g"?(h=this.sceneRT.textures[1],p.uMode.value=2,p.uScale.value=1):this.debug==="depth"?(h=this.sceneRT.depthTexture,p.uMode.value=1):this.debug==="ssr"&&this.ssr?(h=this.ssr.rt.texture,p.uMode.value=2):this.debug==="bloom"?(h=this.bloom.output,p.uMode.value=2,p.uScale.value=1):this.debug==="hdr"&&(h=this.sceneRT.textures[0],p.uMode.value=2,p.uScale.value=.3),p.tSrc.value=h,Oo(s,this.debugMat,null);return}if(this.sunUV.set(0,0,0),this.sun&&this.camera){const p=this.sunTmp.copy(this.sun.position).sub(this.sun.target.position).normalize(),h=p.clone().multiplyScalar(300).add(this.camera.position).project(this.camera);new e0(0,0,-1).applyQuaternion(this.camera.quaternion).dot(p)>0&&Math.abs(h.x)<.98&&Math.abs(h.y)<.98&&this.sunUV.set(h.x*.5+.5,h.y*.5+.5,1)}if(this.glareV.set(0,0,0),this.glareWorld&&this.glareAmt>0&&this.camera){const p=this.glareWorld.clone().project(this.camera),h=this.glareWorld.clone().sub(this.camera.position),d=new e0(0,0,-1).applyQuaternion(this.camera.quaternion);h.dot(d)>0&&Math.abs(p.x)<.95&&Math.abs(p.y)<.95&&this.glareV.set(p.x*.5+.5,p.y*.5+.5,this.glareAmt)}const a=(l=this.camera)==null?void 0:l.position,c=a&&n.time==="midday"&&n.tone==="filmic"&&this.fixedExposure===null?1-te.smoothstep(Math.hypot(a.x+151.8,a.z-58.4),3.1,7):0;this.comp.finish(s,o,this.bloom.output,this.exposure.texture,{court:c,glare:this.glareV,gbuf:this.sceneRT.textures[1],sunUV:this.sunUV,sunCol:this.sunColor,flare:this.flare,ev:n.exposure+this.viewEV,bodycam:n.bodycam,sharp:n.sharpness,grain:n.grain?.019:0,time:t.time,tone:n.tone==="neutral"?0:1,auto:this.fixedExposure===null})}get mergedTexture(){return this.comp.merged.texture}renderHDR(o,t){const n=this.renderer,s=this.settings();for(const v of this.preRender)v(n,o,t);n.setRenderTarget(this.sceneRT),n.setClearColor(0,1),n.clear(!0,!0,!0),n.render(o,t);const a=this.sceneRT.depthTexture,c=this.sceneRT.textures[0],l=this.sceneRT.textures[1];let p=null;this.ao&&s.ao&&(this.ao.render(n,t,a,l),p=this.ao.rt.texture);let h=null;this.shafts&&s.shafts&&this.sun&&this.shafts.render(n,t,a,this.sun,this.sunColor,this.shaftGain)&&(h=this.shafts.rt.texture);let d=null;return this.ssr&&s.reflections&&(this.ssr.render(n,t,c,a,l),d=this.ssr.rt.texture),this.setMergeHaze(),this.comp.mergeInputs(n,c,l,p,h,d,a,t,this.shaftRes()),this.comp.merged.texture}}const ts=Math.PI/180;function F2(e,o,t){const s=e.getTime()/864e5+24405875e-1-2451545,a=(280.46+.9856474*s)%360,c=(357.528+.9856003*s)%360*ts,l=(a+1.915*Math.sin(c)+.02*Math.sin(2*c))*ts,p=(23.439-4e-7*s)*ts,h=Math.asin(Math.sin(p)*Math.sin(l)),d=Math.atan2(Math.cos(p)*Math.sin(l),Math.cos(l)),f=((280.46061837+360.98564736629*s)%360+t)*ts-d,r=o*ts,i=Math.sin(r)*Math.sin(h)+Math.cos(r)*Math.cos(h)*Math.cos(f),u=Math.asin(i),w=Math.atan2(Math.sin(f),Math.cos(f)*Math.sin(r)-Math.tan(h)*Math.cos(r))+Math.PI;return{elevation:u/ts,azimuth:(w/ts%360+360)%360}}function B2(e){const o=e.elevation*ts,t=e.azimuth*ts;return[Math.sin(t)*Math.cos(o),Math.sin(o),-Math.cos(t)*Math.cos(o)]}function N2(e){const o=Math.max(e,1.5),t=1/(Math.sin(o*ts)+.15*Math.pow(o+3.885,-1.253)),s=[.115,.17,.27].map(c=>Math.exp(-c*t)),a=Math.max(...s);return[s[0]/a,s[1]/a,s[2]/a]}const V2={golden:{when:"2026-10-10T17:10:00Z",label:"Golden hour",horizon:[1,.6,.3],mid:[.36,.66,1],zenith:[.05,.3,.92],glow:[1,.52,.2],ground:[.22,.15,.11],sunPower:8.5,el:7.5,az:241},afternoon:{when:"2026-09-20T15:30:00Z",label:"Late afternoon",horizon:[.98,.84,.66],mid:[.6,.74,.95],zenith:[.2,.42,.95],glow:[1,.72,.4],ground:[.3,.24,.18],sunPower:9.5},midday:{when:"2026-10-10T11:00:00Z",label:"Photo light (midday)",horizon:[.72,.84,.98],mid:[.5,.68,.98],zenith:[.2,.4,.88],glow:[1,.92,.78],ground:[.34,.3,.25],sunPower:11}},gn={el:NaN,az:NaN},Ts={el:NaN,az:NaN};function Ac(e){const o=V2[e],t=F2(new Date(o.when),f2,d2);o.el!==void 0&&o.az!==void 0&&(t.elevation=o.el,t.azimuth=o.az),e==="golden"&&Number.isFinite(Ts.el)&&Number.isFinite(Ts.az)&&(t.elevation=Ts.el,t.azimuth=Ts.az),Number.isFinite(gn.el)&&(t.elevation=gn.el),Number.isFinite(gn.az)&&(t.azimuth=gn.az);const n=B2(t),s=new e0(n[0],n[1],n[2]).normalize(),a=N2(e==="golden"?Math.min(t.elevation,jt.uSkyWarm.value>0?5.5:8.5):t.elevation),c=new xt(a[0],a[1],a[2]);return jt.uSunDir.value.copy(s),jt.uSunColor.value.copy(c),jt.uSunIntensity.value=o.sunPower*(.55+.45*Math.min(1,Math.sin(t.elevation*Math.PI/180)*3)),jt.uSkyHorizon.value.setRGB(...o.horizon),jt.uSkyMid.value.setRGB(...o.mid),jt.uSkyZenith.value.setRGB(...o.zenith),jt.uSkyGlow.value.setRGB(...o.glow),jt.uSkyGround.value.setRGB(...o.ground),{preset:e,sun:t,dir:s,colour:c}}const U2=`
uniform float uSkyWarm;
uniform vec3 uSunDir; uniform vec3 uSkyHorizon; uniform vec3 uSkyMid; uniform vec3 uSkyZenith; uniform vec3 uSkyGlow; uniform vec3 uSkyGround;
vec3 skyRad(vec3 d) {
  float mu = max(dot(d, uSunDir), 0.0);
  float up = clamp(d.y, 0.0, 1.0);
  // three stops so the amber horizon passes through a luminous pale band into clear azure (never a grey-purple blend)
  vec2 sxz = normalize(uSunDir.xz + 1e-4);
  vec2 dxz = normalize(d.xz + 1e-4);
  float toward = dot(sxz, dxz) * 0.5 + 0.5;
  // away from the sun the horizon is a softer peach-gold; toward it a glowing amber. Never pink.
  vec3 hor = mix(uSkyHorizon * vec3(1.05, 1.08, 1.0), uSkyHorizon * 1.12, toward);
  // true golden hour: the whole horizon glows amber-orange, even away from the sun
  hor = mix(hor, uSkyHorizon * vec3(1.15, 0.98, 0.82), uSkyWarm * (1.0 - toward) * 0.8);
  // pale gold band just above the horizon: orange -> gold -> cyan-azure passes through no grey/lavender blend
  vec3 gold = mix(hor, vec3(1.0, 0.9, 0.62) * max(max(hor.r, hor.g), 0.6), 0.55);
  vec3 col = mix(hor, gold, smoothstep(0.0, 0.06 + 0.07 * uSkyWarm, up) * (1.0 - 0.35 * uSkyWarm));
  col = mix(col, uSkyMid, smoothstep(0.04 + 0.1 * uSkyWarm, 0.3 + 0.12 * uSkyWarm, up));
  col = mix(col, uSkyZenith, smoothstep(0.22 - 0.04 * uSkyWarm, 0.9 - 0.25 * uSkyWarm, up));
  float lowSky = 1.0 - 0.55 * clamp(d.y * 2.5, 0.0, 1.0);
  col += uSkyGlow * (pow(mu, 4.0) * 0.45 + pow(mu, 32.0) * 1.4 + pow(mu, 400.0) * 4.0) * lowSky;
  col = mix(col, uSkyGround, smoothstep(0.0, -0.1, d.y));
  return col;
}`,H2=`
varying vec3 vDir;
void main(){ vDir = position; vec4 p = modelViewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * vec4(p.xyz, 1.0); gl_Position.z = gl_Position.w * 0.99999; }`,Tc=`
layout(location = 1) out highp vec4 gNormal;
varying vec3 vDir;
uniform vec3 uSunColor; uniform float uDisc; uniform float uSkyGain;
#ifdef MRT
uniform sampler2D uExpTex;
#endif
${U2}
float h1(float x){ return fract(sin(x*127.1)*43758.5453); }
float luma(vec3 c){ return dot(c, vec3(0.2126, 0.7152, 0.0722)); }
float ridge(float a){
  float s = 0.0; float amp = 1.0;
  for(int i=0;i<4;i++){ float f = pow(2.0, float(i)) * 3.0; s += amp * (sin(a*f + h1(float(i))*6.28) * 0.5 + 0.5); amp *= 0.5; }
  return s;
}
void main(){
  vec3 d = normalize(vDir);
  vec3 col = skyRad(d) * uSkyGain;
  #ifdef MRT
    // the open sky keeps a luminous, saturated blue on screen however hard the iris closes for a sunlit floor
    float ev = max(texture2D(uExpTex, vec2(0.5)).r, 1e-3);
    float zl = luma(uSkyZenith * uSkyGain);
    col *= clamp(0.42 / (ev * zl), 0.85, 1.35);
  #endif
  float mu = dot(d, uSunDir);
  #ifdef DISC
    float disc = smoothstep(0.99996, 0.999985, mu);
    col += uSunColor * (disc * uDisc + pow(max(mu, 0.0), 900.0) * 3.0);
  #endif
  #ifdef ENVCOOL
    // the light that fills the shade comes mostly from the open blue sky: cool and desaturate the capture
    float el0 = luma(col);
    col = mix(col, vec3(el0) * vec3(0.82, 0.95, 1.2), 0.55 * (1.0 - 0.75 * uSkyWarm));
    col *= mix(vec3(1.0), vec3(1.1, 0.98, 0.84), uSkyWarm);
  #endif
  #ifdef MOUNTAINS
    float az = atan(d.x, -d.z);
    float r = 0.018 + 0.055 * ridge(az) * (0.4 + 0.6 * smoothstep(-1.0, 0.0, -d.z));
    float rim = smoothstep(r, r - 0.012, d.y) * step(0.0, d.y + 0.01);
    vec3 haze = mix(uSkyHorizon, uSkyZenith, 0.25) * 0.72;
    col = mix(col, haze * vec3(0.8, 0.82, 0.92), rim * 0.82);
  #endif
  gl_FragColor = vec4(col, 1.0);
  #ifdef MRT
    gNormal = vec4(0.0);
  #endif
}`;function Ec(e,o){const t={};e?t.MRT="1":t.ENVCOOL="1",o&&(t.DISC="1",t.MOUNTAINS="1");const n=e?Tc:Tc.replace("layout(location = 1) out highp vec4 gNormal;","");return new Qa({vertexShader:H2,fragmentShader:n,defines:t,uniforms:{uSunDir:jt.uSunDir,uSunColor:jt.uSunColor,uSkyHorizon:jt.uSkyHorizon,uSkyMid:jt.uSkyMid,uSkyGain:e?jt.uSkyGain:{value:1},uExpTex:jt.uExpTex,uSkyZenith:jt.uSkyZenith,uSkyGlow:jt.uSkyGlow,uSkyGround:jt.uSkyGround,uSkyWarm:jt.uSkyWarm,uDisc:{value:60}},side:gi,depthWrite:!1,depthTest:!1,toneMapped:!1})}class $2{constructor(o){$0(this,"dome");$0(this,"cubeRT");$0(this,"cubeCam");$0(this,"capScene",new Ja);$0(this,"pmrem");$0(this,"envRT",null);this.renderer=o;const t=new _o(1,3);this.dome=new Ht(t,Ec(!0,!0)),this.dome.renderOrder=-1e3,this.dome.frustumCulled=!1;const n=new Ht(t,Ec(!1,!1));n.frustumCulled=!1,this.capScene.add(n),this.cubeRT=new pi(128,{type:Z1,generateMipmaps:!1}),this.cubeCam=new mi(.1,10,this.cubeRT),this.pmrem=new vi(o)}refreshEnvironment(o){this.cubeCam.update(this.renderer,this.capScene);const t=this.pmrem.fromCubemap(this.cubeRT.texture);this.envRT&&this.envRT.dispose(),this.envRT=t,o.environment=t.texture}follow(o){this.dome.position.copy(o.position),this.dome.scale.setScalar(100)}}class Bt{constructor(){$0(this,"pos",[]);$0(this,"nor",[]);$0(this,"uv",[]);$0(this,"idx",[]);$0(this,"seeds",[]);$0(this,"seed",0);$0(this,"extra",{});$0(this,"extraSize",{})}get vertexCount(){return this.pos.length/3}addAttr(o,t){this.extra[o]||(this.extra[o]=new Array(this.vertexCount*t).fill(0),this.extraSize[o]=t)}vertex(o,t,n,s,a){const c=this.vertexCount;this.pos.push(o[0],o[1],o[2]),this.nor.push(t[0],t[1],t[2]),this.uv.push(n,s),this.seeds.push(this.seed);for(const l of Object.keys(this.extra)){const p=this.extraSize[l],h=a&&a[l]?a[l]:new Array(p).fill(0);for(let d=0;d<p;d++)this.extra[l].push(h[d])}return c}tri(o,t,n){this.idx.push(o,t,n)}quad(o,t,n,s,a=0,c=0,l){const p=En(o,t,s),h=Math.hypot(t[0]-o[0],t[1]-o[1],t[2]-o[2]),d=Math.hypot(s[0]-o[0],s[1]-o[1],s[2]-o[2]),v=this.vertex(o,p,a,c,l),f=this.vertex(t,p,a+h,c,l),r=this.vertex(n,p,a+h,c+d,l),i=this.vertex(s,p,a,c+d,l);this.tri(v,f,r),this.tri(v,r,i)}quadUV(o,t,n,s,a,c,l,p){const h=En(o,t,s),d=this.vertex(o,h,a[0],a[1]),v=this.vertex(t,h,c[0],c[1]),f=this.vertex(n,h,l[0],l[1]),r=this.vertex(s,h,p[0],p[1]);this.tri(d,v,f),this.tri(d,f,r)}box(o,t,n,s,a,c){this.quad([o,t,c],[s,t,c],[s,a,c],[o,a,c],o,t),this.quad([s,t,n],[o,t,n],[o,a,n],[s,a,n],-s,t),this.quad([s,t,c],[s,t,n],[s,a,n],[s,a,c],c,t),this.quad([o,t,n],[o,t,c],[o,a,c],[o,a,n],-n,t),this.quad([o,a,c],[s,a,c],[s,a,n],[o,a,n],o,-c),this.quad([o,t,n],[s,t,n],[s,t,c],[o,t,c],o,n)}obox(o,t,n,s,a,c,l,p){const h=-s,d=n,v=a/2,f=c/2,r=(m,y)=>[o+n*m+h*y,t+s*m+d*y],i=r(-v,-f),u=r(v,-f),w=r(v,f),b=r(-v,f),g=(m,y)=>this.quad([m[0],l,m[1]],[y[0],l,y[1]],[y[0],p,y[1]],[m[0],p,m[1]],0,l);g(u,i),g(w,u),g(b,w),g(i,b),this.quad([i[0],p,i[1]],[b[0],p,b[1]],[w[0],p,w[1]],[u[0],p,u[1]],0,0)}horizontal(o,t,n=!0,s,a=[]){const c=[...o];for(const f of a)c.push(...f);const l=o.map(f=>new De(f[0],f[1])),p=a.map(f=>f.map(r=>new De(r[0],r[1]))),h=i1.triangulateShape(l,p),d=n?[0,1,0]:[0,-1,0],v=this.vertexCount;for(const f of c){const r=s?s(f[0],f[1]):[f[0],f[1]];this.vertex([f[0],t,f[1]],d,r[0],r[1])}for(const f of h){const r=c[f[0]],i=c[f[1]],u=c[f[2]];(i[0]-r[0])*(u[1]-r[1])-(i[1]-r[1])*(u[0]-r[0])<0===n?this.tri(v+f[0],v+f[1],v+f[2]):this.tri(v+f[0],v+f[2],v+f[1])}}merge(o){const t=this.vertexCount;this.pos.push(...o.pos),this.nor.push(...o.nor),this.uv.push(...o.uv),this.seeds.push(...o.seeds);for(const n of o.idx)this.idx.push(n+t)}build(){const o=new Lo;o.setAttribute("position",new be(this.pos,3)),o.setAttribute("normal",new be(this.nor,3)),o.setAttribute("uv",new be(this.uv,2)),o.setAttribute("aSeed",new be(this.seeds,1));for(const t of Object.keys(this.extra))o.setAttribute(t,new be(this.extra[t],this.extraSize[t]));return o.setIndex(this.vertexCount>65535?new ar(this.idx,1):new cr(this.idx,1)),o.computeBoundingSphere(),o.computeBoundingBox(),o}}function En(e,o,t){const n=o[0]-e[0],s=o[1]-e[1],a=o[2]-e[2],c=t[0]-e[0],l=t[1]-e[1],p=t[2]-e[2];let h=s*p-a*l,d=a*c-n*p,v=n*l-s*c;const f=Math.hypot(h,d,v)||1;return h/=f,d/=f,v/=f,[h,d,v]}const O2=`
layout(location = 1) out highp vec4 gNormal;
varying vec3 vPWorld;
varying vec3 vPNormal;
varying vec2 vPUv;
varying float vPSway;
varying float vPSeed;
uniform float uTime;
uniform vec3 uSunDir;
uniform vec3 uSunColor;
uniform float uBounce;
uniform float uProbeOn;
uniform sampler3D uProbeA;
uniform sampler3D uProbeB;
uniform sampler3D uProbeC;
uniform sampler3D uProbeD;
uniform vec3 uProbeOrigin;
uniform vec3 uProbeSize;
uniform float uFlash;
uniform vec4 uCoverA[4];
uniform vec4 uCoverB[4];
uniform vec3 uGroundBounce;
uniform float uSkyWarm;
float g_sunVis = 1.0;
/** 0 in the open, rising to 1 deep inside a covered passage (walkway, Calle Miguel). */
float pilotCover(vec3 wp){
  float cov = 0.0;
  for (int i = 0; i < 4; i++) {
    vec2 q = wp.xz - uCoverA[i].xy;
    float a = dot(q, uCoverA[i].zw);
    float c = dot(q, vec2(-uCoverA[i].w, uCoverA[i].z));
    float inside = step(abs(a), uCoverB[i].x) * step(abs(c), uCoverB[i].y + 0.05) * step(wp.y, uCoverB[i].z + 0.05);
    cov = max(cov, inside * smoothstep(0.0, uCoverB[i].w, uCoverB[i].x - abs(a)));
  }
  return cov;
}

struct PS {
  vec3 albedo;
  float alpha;
  float rough;
  float metal;
  float height;
  float bump;
  float ao;
  vec3 emissive;
  float clear;
  float ccRough;
  float trans;
};
PS newPS() { PS s; s.albedo = vec3(0.5); s.alpha = 1.0; s.rough = 0.8; s.metal = 0.0; s.height = 0.0; s.bump = 1.0; s.ao = 1.0; s.emissive = vec3(0.0); s.clear = 0.0; s.ccRough = 0.2; s.trans = 0.0; return s; }

float hash11(float p){ p = fract(p * 0.1031); p *= p + 33.33; p *= p + p; return fract(p); }
float hash21(vec2 p){ vec3 p3 = fract(vec3(p.xyx) * 0.1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }
float hash31(vec3 p3){ p3 = fract(p3 * 0.1031); p3 += dot(p3, p3.zyx + 31.32); return fract((p3.x + p3.y) * p3.z); }
vec2 hash22(vec2 p){ vec3 p3 = fract(vec3(p.xyx) * vec3(0.1031, 0.1030, 0.0973)); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.xx + p3.yz) * p3.zy); }
float vnoise(vec3 p){
  vec3 i = floor(p); vec3 f = fract(p); f = f * f * (3.0 - 2.0 * f);
  float a = hash31(i), b = hash31(i + vec3(1,0,0)), c = hash31(i + vec3(0,1,0)), d = hash31(i + vec3(1,1,0));
  float e = hash31(i + vec3(0,0,1)), g = hash31(i + vec3(1,0,1)), h = hash31(i + vec3(0,1,1)), k = hash31(i + vec3(1,1,1));
  return mix(mix(mix(a, b, f.x), mix(c, d, f.x), f.y), mix(mix(e, g, f.x), mix(h, k, f.x), f.y), f.z);
}
float vnoise2(vec2 p){
  vec2 i = floor(p); vec2 f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash21(i), hash21(i + vec2(1,0)), f.x), mix(hash21(i + vec2(0,1)), hash21(i + vec2(1,1)), f.x), f.y);
}
float fbm3(vec3 p){ float s = 0.0, a = 0.5; for (int i = 0; i < 4; i++) { s += a * vnoise(p); p = p * 2.03 + 11.7; a *= 0.5; } return s; }
float fbm2(vec2 p){ float s = 0.0, a = 0.5; for (int i = 0; i < 4; i++) { s += a * vnoise2(p); p = p * 2.03 + 7.1; a *= 0.5; } return s; }
float ign(vec2 p){ return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))); }
float pfwidth(vec2 p){ return max(length(dFdx(p)), length(dFdy(p))); }
float luma(vec3 c){ return dot(c, vec3(0.2126, 0.7152, 0.0722)); }

/** Rounded-rectangle tile lattice. Returns id in .zw, local 0..1 uv in .xy; d = distance to nearest joint in metres. */
struct Tile { vec2 id; vec2 uv; float edge; vec2 local; };
Tile tileLattice(vec2 p, vec2 size, float rowOffset){
  Tile t;
  vec2 q = p / size;
  float row = floor(q.y);
  q.x += rowOffset * mod(row, 2.0);
  t.id = vec2(floor(q.x), row);
  t.uv = fract(q);
  vec2 dm = min(t.uv, 1.0 - t.uv) * size;
  t.edge = min(dm.x, dm.y);
  t.local = (t.uv - 0.5) * size;
  return t;
}

vec3 pilotBump(vec3 N, float h, float s){
  vec3 sx = dFdx(-vViewPosition);
  vec3 sy = dFdy(-vViewPosition);
  float dhx = dFdx(h) * s;
  float dhy = dFdy(h) * s;
  vec3 R1 = cross(sy, N);
  vec3 R2 = cross(N, sx);
  float det = dot(sx, R1);
  vec3 grad = sign(det) * (dhx * R1 + dhy * R2);
  return normalize(abs(det) * N - grad);
}

vec2 octEnc(vec3 n){
  n /= (abs(n.x) + abs(n.y) + abs(n.z));
  vec2 e = n.z >= 0.0 ? n.xy : (1.0 - abs(n.yx)) * vec2(n.x >= 0.0 ? 1.0 : -1.0, n.y >= 0.0 ? 1.0 : -1.0);
  return e;
}

vec3 pilotProbe(vec3 wp, vec3 nW, out float skyVis, out float inside){
  vec3 p = wp + nW * 0.55;
  vec3 uvw = (p - uProbeOrigin) / uProbeSize;
  vec3 m = min(uvw, 1.0 - uvw);
  inside = smoothstep(0.0, 0.03, min(min(m.x, m.y), m.z)) * uProbeOn;
  vec3 c = clamp(uvw, 0.0, 1.0);
  vec4 A = texture(uProbeA, c);
  vec3 B = texture(uProbeB, c).rgb;
  vec3 C = texture(uProbeC, c).rgb;
  vec3 D = texture(uProbeD, c).rgb;
  skyVis = A.a;
  vec3 E = A.rgb + (2.0 / 3.0) * (B * nW.x + C * nW.y + D * nW.z);
  return max(E, vec3(0.0)) * 3.14159265;
}
`,Y2=`
varying vec3 vPWorld;
varying vec3 vPNormal;
varying vec2 vPUv;
varying float vPSway;
varying float vPSeed;
attribute float aSeed;
uniform float uTime;
uniform float uWind;
`,X2=`
#if defined( RE_IndirectDiffuse )
  vec3 pEnv = vec3(0.0);
  #if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
    pEnv = getIBLIrradiance( geometryNormal );
  #endif
  vec3 nWorld = inverseTransformDirection( geometryNormal, viewMatrix );
  float pSkyVis = 1.0; float pInside = 0.0;
  vec3 pIrr = pilotProbe( vPWorld, nWorld, pSkyVis, pInside );
  vec3 flatAmb = pEnv * 0.35;
  float pCov = pilotCover( vPWorld );
  // open-air shade is filled by the blue sky (cool), covered passages much less
  vec3 pEnvD = pEnv * 0.55 * ( 1.0 - 0.8 * pCov );
  // true golden hour: the open shade is filled warm-brown (sunlit walls and terracotta) with a hint of sky blue
  pEnvD = mix( pEnvD, vec3( dot( pEnvD, vec3( 0.333 ) ) ) * vec3( 1.22, 0.96, 0.74 ), uSkyWarm * 0.7 );
  // warm bounce off the sunlit terracotta: from below in the open, weaker and floor-led inside the passages
  vec3 pBounce = uGroundBounce * uBounce * ( ( 0.3 - 0.25 * nWorld.y ) * ( 1.0 - 0.6 * pCov ) + pCov * ( 0.2 - 0.14 * nWorld.y ) );
  iblIrradiance += mix( pEnvD + pBounce, mix( flatAmb, pIrr, uBounce ), pInside );
  // White walls across the narrow W1 bed return light into deep shade.
  vec2 wAxis=normalize(vec2(.859,-.512));
  vec2 wRel=vPWorld.xz-vec2(-194.62,82.22);
  float ws=dot(wRel,wAxis);
  float wo=abs(dot(wRel,vec2(-wAxis.y,wAxis.x)));
  float wSky=smoothstep(5.,12.,ws)*(1.-smoothstep(24.,29.,ws));
  wSky*= (1.-smoothstep(1.9,3.,wo))*(1.-smoothstep(2.6,5.4,vPWorld.y));
  iblIrradiance+=vec3(2.9,2.86,2.70)*wSky*uBounce*(1.-.5*uSkyWarm);
  // W2: broad skylight reflected by the white garden walls. Fade before B0.
  vec2 evaRel = vPWorld.xz - vec2(-167.692,120.859);
  float evaS = dot(evaRel,vec2(.855634,-.517582));
  float evaC = dot(evaRel,vec2(.517582,.855634));
  float evaFill = smoothstep(-1.,2.,evaS)*(1.-smoothstep(33.8,35.3,evaS));
  evaFill *= 1.-smoothstep(3.7,5.,abs(evaC));
  iblIrradiance += vec3(1.,.985,.954)*evaFill*(.65+.35*nWorld.y)
    * (1.35+2.9*max(uSunDir.y,0.))*uBounce;
  // Diffuse daylight from both mouths of Elena. The baked probes do not
  // account for the white plaster ceiling or the reflected courtyard light.
  vec2 rel = vPWorld.xz - uCoverA[0].xy;
  vec2 axis = uCoverA[0].zw;
  float along = dot(rel, axis);
  float across = abs(dot(rel, vec2(-axis.y,axis.x)));
  float ends = uCoverB[0].x - abs(along);
  float edge = uCoverB[0].y - across;
  float ceiling = uCoverB[0].z - vPWorld.y;
  float inside = smoothstep(-1.18,-0.06,edge) * smoothstep(-0.1,0.0,ceiling) * smoothstep(-0.2,0.5,ends);
  float falloff = 0.55 + 1.2 * exp(-max(ends,0.0)*0.52);
  float occ = 1.0 - 0.26 * exp(-abs(edge)*6.0) - 0.18 * exp(-abs(ceiling)*7.0);
  iblIrradiance += vec3(1.0,0.97,0.92) * inside * occ * falloff * 2.5;
  // The small open court receives sky light above the arch.
  float court = smoothstep(-1.4,0.8,along-uCoverB[0].x) * (1.0-smoothstep(4.5,6.0,along-uCoverB[0].x));
  court *= 1.0 - smoothstep(1.1,1.5,across);
  iblIrradiance += vec3(27.4,27.6,21.1) * court * (1.0 - smoothstep(3.5,4.5,vPWorld.y));
  // IMG_2520. Warm courtyard bounce on the inside of the west arch.
  // Attenuate into the bays and below the sill. Keep the ceiling in shade.
  float west = along - uCoverB[0].x;
  float spill = smoothstep(-8.6,-0.35,west) * (1.0-smoothstep(0.0,1.8,west));
  float diffuse = 0.45 + 0.55 * max(0.0, dot(nWorld.xz,axis));
  vec3 plaster = vec3(1.0,0.89,0.71) * uBounce * (1.0-0.45*uSkyWarm);
  iblIrradiance += plaster * spill * inside * occ * diffuse * (10.0 + 1.8*nWorld.y);
  // Daylight visible through the private grille, fading down the planted path.
  // The rear wall is 8.94 m beyond the arch. Fade just behind it.
  float garden = smoothstep(1.9,4.8,west) * (1.0-smoothstep(8.96,9.15,west));
  garden *= (1.0-smoothstep(1.1,1.65,across)) * (1.0-smoothstep(2.4,3.3,vPWorld.y));
  // The exposed upper wall receives more sky than the planted edge.
  float skyBand = smoothstep(.5,2.6,vPWorld.y);
  float gardenFill = mix(6.,22.,skyBand) * (1.-.38*smoothstep(.44,1.3,across));
  iblIrradiance += plaster * garden * gardenFill;
  // Continue the sky return up the second private wall, where it
  // protrudes above the foreground grille (IMG_2361).
  float east = along + uCoverB[0].x;
  float backdrop = smoothstep(16.9,17.65,east)
    *(1.-smoothstep(18.4,18.75,east))
    *(1.-smoothstep(1.05,1.55,across));
  iblIrradiance += plaster*backdrop*29.*smoothstep(2.35,2.95,vPWorld.y)
    *(1.-smoothstep(3.65,4.15,vPWorld.y));
  float crownLight = smoothstep(2.4,3.6,vPWorld.y) * (1.-smoothstep(3.6,4.0,vPWorld.y));
  iblIrradiance += vec3(18.,21.,12.) * court * crownLight * (1.-.5*uSkyWarm);
  // Return daylight on the east wall and threshold (IMG_2203). Reduce
  // irradiance deep in the reveals and close to the raised door sills.
  float opening = smoothstep(-3.85,-3.42,east)*(1.0-smoothstep(0.25,2.6,east));
  opening *= (1.0-smoothstep(1.65,2.5,across))*(1.0-smoothstep(2.5,3.45,vPWorld.y));
  float sill = smoothstep(1.45,1.64,across)*(1.-smoothstep(.47,.58,vPWorld.y));
  float fill = 1.0 - 0.7*smoothstep(1.64,2.4,across);
  // Bounce from the white riser onto the adjacent level tiles.
  float thresholdFloor = smoothstep(1.53,1.7,east)*(1.-smoothstep(5.2,5.37,east))
    *max(nWorld.y,0.)*(1.-smoothstep(.4,.45,vPWorld.y))*smoothstep(1.28,1.63,across);
  sill *= 1.-.76*thresholdFloor;
  iblIrradiance += plaster * (10.0*opening + 4.8*inside*occ*fill) * (1.-.8*sill);
  iblIrradiance *= 1.-.26*sill*inside;
  pSkyVis = mix( 1.0 - 0.8 * pCov, pSkyVis, pInside );

  // IMG_2520 and 2203. Sky returned by the court walls is much brighter
  // than the floor. The west return is warmer than the open east lane.
  vec3 laneSky = mix(vec3(.94,.98,1.), vec3(1.,.77,.55), uSkyWarm)*uBounce;
  // IMG_2974 and 2461. Provisional skylight reflected between the
  // north lane returns. Preserve the shadow under the raised beds.
  vec2 northAxis = normalize(vec2(19.67,33.76));
  vec2 lanePos = vPWorld.xz - vec2(-164.75,18.93);
  float station = dot(lanePos,northAxis);
  float lateral = abs(dot(lanePos,vec2(-northAxis.y,northAxis.x)));
  // IMG_2455 and 2966. Return sky up the two-storey plaque frontage
  // without brightening the shaded underside of the projecting eaves.
  float facade = smoothstep(25.,29.,station)*(1.-smoothstep(34.,36.,station))
    *smoothstep(.45,1.2,dot(lanePos,vec2(-northAxis.y,northAxis.x)))
    *(1.-smoothstep(.05,.8,-nWorld.y));
  float lane = smoothstep(6.,10.,station)*(1.-smoothstep(35.,38.,station))
    *(1.-smoothstep(2.1,2.85,lateral))*(1.-smoothstep(3.5+1.5*facade,5.+1.3*facade,vPWorld.y));
  float liftLane = smoothstep(.12,2.65,vPWorld.y);
  iblIrradiance += laneSky*lane*(1.-inside)*(6.+liftLane*18.)
    *(.68+.32*max(nWorld.y,abs(dot(nWorld.xz,northAxis))));
  #ifdef ELENA_CROSSING
    // IMG_2800 and 2967. The north-lane return fades before the
    // crossing. Estimate the open-sky and plaster contribution on
    // shaded clay here, retaining contact shade at the white kerbs.
    vec2 junction = vPWorld.xz-vec2(-145.08,52.69);
    vec2 street = normalize(vec2(-12.067,7.195));
    float run = dot(junction,street);
    float north = dot(junction,vec2(-street.y,street.x));
    float crossing = smoothstep(-4.,-1.6,run)*(1.-smoothstep(6.8,10.2,run));
    float road = 1.-smoothstep(.44,.84,abs(north));
    float mouth = (1.-smoothstep(.44,.8,abs(run)))*smoothstep(-.4,.18,north)
      *(1.-smoothstep(1.15,1.82,north));
    float receiver = max(road,mouth)*crossing*smoothstep(.65,.97,nWorld.y)
      *(1.-smoothstep(.01,.06,abs(vPWorld.y)));
    float shade = 1.-clamp(g_sunVis,0.,1.);
    iblIrradiance += laneSky*receiver*shade*(.72+3.8*max(uSunDir.y,0.));
  #endif
  #ifdef ELENA_RISE
    // IMG_2540. The white risers face the bright approach. The ramp
    // and aggregate lips see less of it. Preserve the shadow at each foot.
    vec2 footPos = vec2(${so.foot.join(",")});
    vec2 climb = normalize(vec2(${so.toward.join(",")}) - footPos);
    vec2 deltaRise = vPWorld.xz - footPos;
    float ascent = dot(deltaRise,climb);
    float sideRise = dot(deltaRise,vec2(-climb.y,climb.x));
    float flight = smoothstep(-.2,.25,ascent)*(1.-smoothstep(2.35,3.,ascent))
      *smoothstep(-1.08,-.83,sideRise)*(1.-smoothstep(.68,.78,sideRise))
      *(1.-smoothstep(.61,.65,vPWorld.y));
    #ifdef ELENA_JAMB
      // Diffuse return from the approach spans each whole face. Using
      // direct sun visibility here would invert the canopy's shadow.
      float aboveTread = vPWorld.y - .2*floor(vPWorld.y/.2);
      // At low sun the approach is in shade. Fade the extra return,
      // keeping contact at both joints and under the 43 mm stone lip.
      float joint = min(sideRise-.02,.78-sideRise);
      flight *= smoothstep(0.,.105,joint)*smoothstep(.76,.98,-dot(nWorld.xz,climb))
        *(.65+.35*smoothstep(0.,.04,aboveTread))*(1.-.48*smoothstep(.105,.157,aboveTread));
      float strength = 4.*smoothstep(0.,.56,uSunDir.y);
    #else
      float strength = 3.2*(1.-clamp(g_sunVis,0.,1.));
      #ifdef ELENA_CROSSING
        // IMG_2286. The same tree shades the sloping clay and the
        // horizontal tile insets. Keep the stone and white risers bright.
        strength *= 1.-.78*g_elenaClay*smoothstep(.36,.64,uSunDir.y);
      #endif
      flight *= smoothstep(.74,.97,max(nWorld.y,-dot(nWorld.xz,climb)));
    #endif
    iblIrradiance += laneSky*flight*strength*(.24+.76*max(uSunDir.y,0.));
  #endif
  #if defined( ELENA_JAMB ) || defined( ELENA_RAIL )
    // IMG_2196/2287. The sunlit landing and white planter faces return
    // daylight to the garden entrance. Keep the upper boards under the
    // hood dark and let the return disappear as the sun moves behind it.
    if (abs(vPWorld.x+153.675) < 1.2 && vPWorld.y > .45 && vPWorld.y < 2.35) {
      vec2 entry = vPWorld.xz-vec2(-153.675,55.486);
      vec2 run = vec2(-.85866534,.51253667);
      vec2 outward = vec2(run.y,-run.x);
      float span = abs(dot(entry,run));
      float depth = dot(entry,outward);
      float daylight = smoothstep(.1,.60,uSunDir.y)*smoothstep(.05,.55,dot(outward,uSunDir.xz));
      float facing = smoothstep(.35,.95,dot(nWorld.xz,outward));
      #ifdef ELENA_JAMB
        float receiver = (1.-smoothstep(.031,.044,abs(depth-.12)))*(1.-smoothstep(.83,1.24,span));
        float spread = 2.8*(1.-smoothstep(1.82,2.35,vPWorld.y));
      #else
        float receiver = (1.-smoothstep(.023,.031,abs(depth-.12)))*(1.-smoothstep(.33,.36,span));
        float spread = 3.8*(1.-smoothstep(.94,1.269,vPWorld.y));
      #endif
      iblIrradiance += laneSky*daylight*facing*receiver*spread*smoothstep(.45,.59,vPWorld.y);
    }
  #endif
  // IMG_2461 and 2800. A broad source of indirect light on the
  // shaded side of each leaf is the opposing limewashed wall. Estimate
  // the projected area on the back face rather than lifting the soil.
  if (ps.trans > 0.) {
    // The end fan at (37.73, +1.39) is beyond the white lane return.
    // Its leaves still receive the open sky of the junction (IMG_2800).
    float hedge = smoothstep(24.8,27.8,station)*(1.-smoothstep(38.2,39.1,station))
      *(1.-smoothstep(2.1,2.85,lateral))
      *smoothstep(.18,.84,dot(lanePos,vec2(-northAxis.y,northAxis.x)))
      *(1.-smoothstep(1.6,2.55,vPWorld.y))*smoothstep(.05,.42,vPWorld.y);
    float backSky = .42+.58*abs(dot(nWorld.xz,vec2(-northAxis.y,northAxis.x)));
    iblIrradiance += laneSky*hedge*ps.trans*(17.+28.*backSky);
  }
  #ifdef ELENA_UNDERPLANT
    // IMG_2342/2540. The clipped lawn crown sees the white return
    // and clay apron. Estimate less bounce inside than on the sprays.
    vec3 standard = vPWorld - vec3(-154.30,1.71,59.95);
    float radius2 = dot(standard,standard);
    if (radius2 < .74*.74) {
      float radius = length(standard*vec3(1.,1.10,1.));
      float crown = (1.-smoothstep(.61,.74,radius))*smoothstep(-.54,-.23,standard.y);
      float tipWeight = smoothstep(.45,.58,radius);
      float facing = dot(nWorld,vec3(.69,-.42,-.59));
      float diffuse = .42+.58*max(facing,-ps.trans*facing);
      float returnLight = (1.1+3.*tipWeight+(2.3+3.1*tipWeight)*ps.trans)*smoothstep(.22,.68,uSunDir.y);
      iblIrradiance += laneSky*crown*diffuse*returnLight;
    }
    // IMG_2540. The tips hanging over the plaque see the light
    // reflected off the open lawn. Fade into shade at the landing.
    if (vPWorld.y > 2.4 && vPWorld.y < 4.2 && abs(vPWorld.x+157.) < 3.) {
      vec2 foot = vec2(${so.foot.join(",")});
      vec2 up = normalize(vec2(${so.toward.join(",")}) - foot);
      vec2 offset = vPWorld.xz-foot;
      float along = dot(offset,up);
      float lawnSide = dot(offset,vec2(up.y,-up.x));
      float apron = smoothstep(2.7,3.6,along)*(1.-smoothstep(4.22,5.02,along))
        *smoothstep(.16,.72,lawnSide)*(1.-smoothstep(2.45,3.05,lawnSide))
        *smoothstep(2.4,2.74,vPWorld.y)*(1.-smoothstep(3.58,4.2,vPWorld.y));
      // Keep the low wall climber behind the crown in shade.
      apron *= 1.-smoothstep(1.94,2.16,lawnSide)*(1.-smoothstep(2.80,3.02,vPWorld.y));
      float facing = dot(nWorld,vec3(.58,-.76,-.29));
      // IMG_2539/2540. The leaf undersides face the cream wall and
      // sunlit clay. Use a broader, warmer return than the overhead sky.
      float diffuse = .48+.52*max(facing,-ps.trans*facing);
      vec3 reflected = laneSky*vec3(1.61,.84,.78);
      iblIrradiance += reflected*apron*diffuse*(3.1+5.1*ps.trans)*smoothstep(.22,.68,uSunDir.y);
    }
    // IMG_2539. The clipped corner above the raised planter sees the
    // pale kerb and the lane. Retain deep shade by the wall and soil.
    if (vPWorld.y > .45 && vPWorld.y < 1.43 && abs(vPWorld.x+151.43)<.91) {
      vec2 fromDoor = vPWorld.xz-vec2(-153.675,55.486);
      vec2 jamb = vec2(-.85866534,.51253667);
      vec2 laneNormal = vec2(jamb.y,-jamb.x);
      float lateralBed = abs(dot(fromDoor,jamb)+2.074);
      float towardsRim = dot(fromDoor,laneNormal);
      float cornerBed = (1.-smoothstep(.43,.60,lateralBed))
        *smoothstep(.64,.93,towardsRim)*(1.-smoothstep(1.19,1.33,towardsRim))
        *smoothstep(.45,.64,vPWorld.y)*(1.-smoothstep(1.09,1.43,vPWorld.y));
      float towardsTile = .84*dot(nWorld.xz,laneNormal)-.54*nWorld.y;
      float scattered = .46+.54*max(towardsTile,-ps.trans*towardsTile);
      vec3 fromTile = laneSky*vec3(1.34,.96,.78)*smoothstep(.22,.68,uSunDir.y);
      iblIrradiance += fromTile*cornerBed*scattered*(ps.trans > 0. ? 1.81+4.1*ps.trans : .88);
    }
    // IMG_2196/2287. The five tufts in the narrow garden trough see
    // the 45 cm limewashed bed behind them and the cheek by the steps.
    if (ps.trans > 0. && vPWorld.y < .31 && abs(vPWorld.x+152.33) < .49) {
      vec2 entry = vPWorld.xz-vec2(-153.675,55.486);
      vec2 run = vec2(-.85866534,.51253667);
      vec2 inward = vec2(-run.y,run.x);
      float acrossBed = abs(dot(entry,run)+1.);
      float depth = abs(dot(entry,inward)+.95);
      float trough = (1.-smoothstep(.345,.38,acrossBed))*(1.-smoothstep(.09,.14,depth))
        *smoothstep(.035,.155,vPWorld.y)*(1.-smoothstep(.26,.31,vPWorld.y));
      float facing = dot(nWorld.xz,.75*inward+.27*run)+.60*nWorld.y;
      float scattered = .35+.65*max(facing,-ps.trans*facing);
      iblIrradiance += laneSky*trough*scattered*ps.trans*(1.2+9.*max(uSunDir.y,0.));
    }
    // IMG_2265 and 2539. The transverse wall shades the short clip.
    // Fade a small lawn return along the taller, lane-facing hedge.
    if (vPWorld.y < 1.58 && abs(vPWorld.x+150.8)<2.25) {
      vec2 origin = vec2(${_s.axis.origin.join(",")});
      vec2 alongBed = normalize(vec2(${_s.axis.along.join(",")}));
      vec2 towardsLane = vec2(-alongBed.y,alongBed.x);
      float s = dot(vPWorld.xz-origin,alongBed);
      float side = dot(vPWorld.xz-origin,towardsLane);
      float hedgeFace = smoothstep(1.87,2.42,s)*(1.-smoothstep(2.68,5.15,s))
        *(1.-smoothstep(.17,.31,abs(side+1.10)))*(1.-smoothstep(1.29,1.58,vPWorld.y));
      float lawnLight = dot(nWorld.xz,towardsLane)*.92-.39*nWorld.y;
      float lawnReturn = hedgeFace*(.40+.60*max(lawnLight,-ps.trans*lawnLight));
      iblIrradiance += laneSky*lawnReturn*(.66+1.4*ps.trans)
        *smoothstep(.10,.29,vPWorld.y)*smoothstep(.22,.68,uSunDir.y);
    }
    // IMG_2197/2799. The seven low shrubs opposite Elena sit 1.15 m
    // beyond the crossing (station 39.07). Keep the soil line dark.
    if (station>39.95 && station<40.95 && lateral<2.55 && vPWorld.y<.74) {
      float west = dot(lanePos,vec2(-northAxis.y,northAxis.x));
      float south = station-39.07232-.0101*west;
      float strip = 1.-smoothstep(.18,.24,abs(south-1.15));
      float shoots = strip*(1.-smoothstep(.52,.59,vPWorld.y));
      // The adjoining round shrubs sit deeper in the same bed.
      // Blend across the last 40 cm of each cut, keeping the gap dark.
      float offset = lateral-(west<0. ? 1.88 : 2.02);
      float ends = (1.-smoothstep(.28,.44,abs(south-1.40)))
        *(1.-smoothstep(.34,.53,offset))*(1.-smoothstep(.55,.74,vPWorld.y));
      float lift = mix(shoots*(4.+3.*ps.trans),ends*(2.6+1.5*ps.trans),
        smoothstep(1.22,1.62,lateral));
      // Provisional wall bounce. Backlit tips transmit only part of it.
      float facingWall = .8*dot(nWorld.xz,northAxis)+.6*nWorld.y;
      float diffuse = .32+.68*max(facingWall,-ps.trans*facingWall);
      iblIrradiance += laneSky*lift*diffuse*smoothstep(.18,.36,vPWorld.y);
    }
  #endif
  // The north gateway opens to a sunlit lawn. IMG_2974 shows a
  // brighter strip past the arch than inside the white passage.
  float lawn = smoothstep(2.8,7.,station)*(1.-smoothstep(9.8,11.2,station))
    *(1.-smoothstep(1.8,3.7,lateral))*(1.-smoothstep(2.3,4.4,vPWorld.y));
  iblIrradiance += laneSky*lawn*(8.+17.*max(0.,dot(nWorld,uSunDir)));
  #ifdef ELENA_LIME
    // IMG_2202 / 2361. Above the courtyard the sun reaches the upper
    // storey and the two returns. Fade at the eaves and at the garden edge.
    float upper = smoothstep(2.25,3.65,vPWorld.y)*(1.-smoothstep(5.8,6.8,vPWorld.y));
    float returns = smoothstep(8.8,9.35,east)*(1.-smoothstep(17.6,18.4,east))
      *smoothstep(.85,1.18,across)*(1.-smoothstep(1.85,2.35,across));
    iblIrradiance += upper*laneSky*returns*(18.+20.*max(0.,dot(nWorld,uSunDir)));
    // The lime wall beyond the east bed faces the lane. Only its exposed
    // upper course receives unobstructed sky (IMG_2203).
    float lime = (1.-smoothstep(.58,1.15,abs(east+10.5)))
      *(1.-smoothstep(2.1,3.4,across))*smoothstep(1.8,2.65,vPWorld.y)
      *(1.-smoothstep(3.25,4.1,vPWorld.y));
    iblIrradiance += laneSky*lime*(23.+26.*max(0.,dot(nWorld.xz,axis)));
  #endif
  // Beyond the two garden courts, the plaster and clay ridge sit above
  // the shade probes. Include the actual ridge and soffit, not just the
  // frontage. Taper the fill below the shutters and outside the roof.
  float farWall = smoothstep(34.9,36.,east)*(1.-smoothstep(38.65,39.25,east))
    *(1.-smoothstep(2.55,3.1,across))*smoothstep(2.85,4.4,vPWorld.y)
    *(1.-smoothstep(7.05,7.4,vPWorld.y));
  iblIrradiance += laneSky*farWall*(24.+27.*max(0.,dot(nWorld,uSunDir)));
  if (inside > 0.) {
    float wallFacing = 1.-abs(nWorld.y);
    float litEnd = smoothstep(3.7,8.9,east);
    vec3 returnLight = mix(laneSky, plaster, litEnd);
    float headroom = smoothstep(.0,.57,ceiling);
    float wallFill = wallFacing * (6.+19.*litEnd) * (.55+.45*headroom);
    // A fan of reflected light runs onto the soffit directly above each
    // mouth, falling off both across the passage and towards the middle.
    float fan = exp(-.45*max(ends,0.)) * (1.-.65*smoothstep(.25,1.65,across));
    float soffit = max(-nWorld.y,0.) * (2.+23.*fan);
    iblIrradiance += returnLight * inside * (wallFill + vec3(1.,.86,.68)*soffit) * (.38+.62*fill) * occ;

    // Contact at the two raised thresholds. Derive depth from the wall
    // plane, leaving the central tile field free of wall occlusion.
    float foot = exp(-13.*max(vPWorld.y-.487,0.))*smoothstep(1.37,1.65,across);
    foot *= 1.-.72*thresholdFloor;
    float jamb = smoothstep(.75,.94,-edge);
    float seam = exp(-12.*abs(edge))*max(-nWorld.y,0.);
    iblIrradiance *= 1.-inside*(.39*foot+.20*jamb+.27*seam);
    // The sky probes sit behind the deep reveals. Return the solid angle
    // of the lit passage to the specular term on the inward-facing doors.
    pSkyVis = max(pSkyVis, inside*wallFacing*(.48+.21*fill));

    // A room-sized white reflector is missing from the outdoor cube map.
    // Restrict this lobe to the pendant and the recessed varnish and iron.
    float lamp = (1.-smoothstep(.15,.27,length(vec2(east-2.6,across))))
      * smoothstep(2.38,2.45,vPWorld.y)*(1.-smoothstep(3.03,3.05,vPWorld.y));
    float bays = smoothstep(1.59,1.68,across)*(1.-smoothstep(2.48,2.63,vPWorld.y))
      * smoothstep(.48,.58,vPWorld.y)*(1.-smoothstep(5.2,5.5,east));
    // The passage mask fades before the backs of the deep bays. Treat
    // their reveal and upward-facing sill as a separate light receiver,
    // retaining contact shadow where the horizontal tiles meet the door.
    float recess = smoothstep(1.64,2.38,across)*(1.-smoothstep(2.59,2.78,across))
      *smoothstep(1.48,1.72,east)*(1.-smoothstep(5.21,5.5,east))
      *smoothstep(.4,.48,vPWorld.y)*(1.-smoothstep(2.46,2.72,vPWorld.y));
    float tileReturn = smoothstep(1.56,1.77,across)*max(nWorld.y,0.)
      *(1.-smoothstep(.49,.6,vPWorld.y))*smoothstep(.41,.48,vPWorld.y)
      *smoothstep(1.48,1.72,east)*(1.-smoothstep(5.21,5.5,east));
    float lip = (1.-smoothstep(.025,.068,abs(edge)))*wallFacing
      *smoothstep(.39,.423,vPWorld.y)*(1.-smoothstep(.487,.51,vPWorld.y))
      *smoothstep(1.48,1.72,east)*(1.-smoothstep(5.21,5.5,east));
    iblIrradiance += returnLight*(recess*(5.+7.*wallFacing)*(1.-.55*foot)
      +tileReturn*(13.-7.*jamb)+lip*17.);
    // The deeply shaded side reveals frame bright jambs in IMG_2520.
    // Attenuate reflected light as less of the two portals is visible.
    float reveal = smoothstep(1.64,1.88,across)*(1.-smoothstep(2.16,2.58,across));
    iblIrradiance *= 1.-.56*reveal*wallFacing*inside*(1.-litEnd);
    #if defined( ELENA_JAMB ) || defined( ELENA_LANDING ) || defined( ELENA_RAIL )
      // IMG_2537. The north-west bay is centred 4.78 m from the east
      // portal. Its white reveal sees the facing wall across the hall.
      // Provisional diffuse return, fading into the arch and door stops.
      float north = dot(rel,vec2(-axis.y,axis.x));
      float doorway = smoothstep(3.55,4.49,east)*(1.-smoothstep(5.10,6.06,east))
        *smoothstep(1.54,1.65,north)*(1.-smoothstep(2.58,2.63,north))
        *smoothstep(.40,.49,vPWorld.y)*(1.-smoothstep(2.44,3.02,vPWorld.y));
      float setback = smoothstep(1.66,2.59,north);
      #ifdef ELENA_JAMB
        float reflected = (14.-7.*setback)*(.58+.42*wallFacing);
      #elif defined( ELENA_LANDING )
        float reflected = 5.*max(nWorld.y,0.)*(1.-setback);
      #else
        // Preserve the darker seeded inset boards and catch the edge
        // of the raised rails without lifting the glazing or the brass.
        float reflected = vPSeed < 0. ? 0. : 1.7*setback*wallFacing;
      #endif
      iblIrradiance += returnLight*doorway*reflected*(1.-.42*foot);
    #endif
    // IMG_2520. The shutters are recessed behind the white jamb.
    // Cut the view of the sky smoothly into both openings.
    float shade = (1.-smoothstep(.39,.46,abs(east-6.55)))
      *smoothstep(1.65,1.78,across)*(1.-smoothstep(1.94,2.04,across))
      *smoothstep(1.34,1.43,vPWorld.y)*(1.-smoothstep(2.45,2.50,vPWorld.y));
    iblIrradiance *= 1.-.73*shade;
    float enamel = 1.-smoothstep(.48,.68,material.roughness);
    float hardware = inside * enamel * (lamp + bays);
    if (hardware > 0.) {
      float depth = smoothstep(1.79,2.55,across);
      iblIrradiance += returnLight*hardware*(3.+14.*depth+6.*lamp);
      #if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
        vec3 ray = inverseTransformDirection(reflect(-geometryViewDir,geometryNormal),viewMatrix);
        float portal = pow(min(1.,abs(dot(ray.xz,axis))),mix(32.,6.,material.roughness));
        float litPanel = .28+.72*max(0.,1.-abs(ray.y));
        // A side-on panel sees the jamb rather than the full portal.
        float facingEye = abs(dot(geometryNormal,geometryViewDir));
        float aperture = mix(.045,1.,smoothstep(.23,.78,facingEye));
        float gloss = litPanel*(1.7+3.*lamp)+portal*(12.-8.*depth);
        vec3 sheen = hardware*returnLight*gloss*mix(aperture,1.,lamp);
        radiance += sheen;
        #ifdef USE_CLEARCOAT
          clearcoatRadiance += sheen;
        #endif
      #endif
    }
  }
  // The upper garden is open to the sky. Modulate the scattered fill
  // under the crowns in world space so it stays fixed as the camera turns.
  float bed = smoothstep(-4.12,-3.47,east)*(1.-smoothstep(-2.3,-.6,east));
  bed *= (1.-smoothstep(1.64,2.45,across))*(1.-smoothstep(3.65,4.35,vPWorld.y));
  float yard = garden + court*(1.-smoothstep(3.2,4.3,vPWorld.y));
  if (bed+yard > 0.) {
    vec2 shadowUV = vPWorld.xz - vPWorld.y*uSunDir.xz/max(.35,uSunDir.y);
    float gaps = smoothstep(.32,.74,.68*vnoise2(shadowUV*3.)+.32*vnoise2(shadowUV*11.));
    float lift = smoothstep(.25,2.2,vPWorld.y);
    float facing = .44+.56*max(dot(nWorld,uSunDir),0.);
    float canopy = (1.+gaps*2.4)*facing*(.4+.6*lift);
    float upperWall = smoothstep(.76,1.86,vPWorld.y)*(1.-smoothstep(2.,2.4,vPWorld.y));
    // Keep the bright wall behind the comparatively shaded crown.
    float treeShade = smoothstep(2.,2.62,vPWorld.y);
    iblIrradiance += laneSky * bed * ((9.+canopy*23.)*(1.-.84*treeShade)+upperWall*15.);
    iblIrradiance *= 1.-.59*bed*(1.-smoothstep(.26,.73,vPWorld.y));
    iblIrradiance += plaster * yard * (3.+canopy*17.);
  }
  // Saucer and canopy shadow for the pair at the arch and the four
  // white beds on the court edges. Coordinates match scene/props.
  if (east>7.4 && east<12.4 && across<1.72 && vPWorld.y<2.) {
    float side = dot(rel,vec2(-axis.y,axis.x));
    vec2 q = vec2(east,side);
    float largePot = length(vec2(east-8.25,across-1.));
    // Distance to the rectangular plinth, including the four corners.
    // The two rows are staggered. Select the nearer row by side.
    vec2 plinth = vec2(.339,.198);
    vec2 front = side<0. ? vec2(9.55,-.91) : vec2(10.08,.92);
    vec2 rear = side<0. ? vec2(11.15,-.93) : vec2(11.55,.94);
    float distBed = min(length(max(abs(q-front)-plinth,vec2(0.))),
                        length(max(abs(q-rear)-plinth,vec2(0.))));
    float contact = max(1.-smoothstep(.18,.39,largePot),1.-smoothstep(0.,.135,distBed))
      *(1.-smoothstep(.41,.56,vPWorld.y));
    float lowerLeaves = smoothstep(.72,.99,vPWorld.y)*(1.-smoothstep(1.18,1.73,vPWorld.y));
    float shade = 1.-smoothstep(.34,.66,min(largePot,distBed+.22));
    iblIrradiance *= 1.-.77*contact-.66*shade*lowerLeaves;
  }
#else
  float pSkyVis = 1.0;
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
  float specOcc = mix( 1.0, smoothstep( 0.05, 0.6, pSkyVis ), 0.92 );
  radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness ) * specOcc;
  #ifdef USE_CLEARCOAT
    clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness ) * specOcc;
  #endif
#endif
`;function At(e){const o={color:16777215,roughness:1,metalness:0,...e.params??{}},t=e.physical?new wi({...o,clearcoat:1}):new xi(o);return t.shadowSide=qo,t.onBeforeCompile=n=>{if(n.uniforms.uTime=jt.uTime,n.uniforms.uWind=jt.uWind,n.uniforms.uSunDir=jt.uSunDir,n.uniforms.uSunColor=jt.uSunColor,n.uniforms.uBounce=jt.uBounce,n.uniforms.uProbeOn=jt.uProbeOn,n.uniforms.uProbeA=jt.uProbeA,n.uniforms.uProbeB=jt.uProbeB,n.uniforms.uProbeC=jt.uProbeC,n.uniforms.uProbeD=jt.uProbeD,n.uniforms.uProbeOrigin=jt.uProbeOrigin,n.uniforms.uProbeSize=jt.uProbeSize,n.uniforms.uPcss=jt.uPcss,n.uniforms.uFlash=jt.uFlash,n.uniforms.uCoverA=jt.uCoverA,n.uniforms.uCoverB=jt.uCoverB,n.uniforms.uGroundBounce=jt.uGroundBounce,n.uniforms.uSkyWarm=jt.uSkyWarm,e.uniforms)for(const h of Object.keys(e.uniforms))n.uniforms[h]=e.uniforms[h];n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
${Y2}
${e.vertexPars??""}`).replace("#include <begin_vertex>",`#include <begin_vertex>
${e.vertexBegin??"vPSway = 0.0;"}`).replace("#include <project_vertex>",`#include <project_vertex>
 { vec4 pw = vec4(transformed, 1.0); vec3 pn = objectNormal;
   #ifdef USE_INSTANCING
     pw = instanceMatrix * pw; pn = mat3(instanceMatrix) * pn;
   #endif
   vPWorld = (modelMatrix * pw).xyz; vPNormal = normalize(mat3(modelMatrix) * pn); }
 vPUv = uv; vPSeed = aSeed;
 #ifdef USE_INSTANCING
   vPSeed = fract(float(gl_InstanceID) * 0.6180339 + aSeed);
 #endif`),(e.key==="painted"||e.key==="terracotta")&&(n.vertexShader=n.vertexShader.replace("#include <shadowmap_pars_vertex>",`#include <shadowmap_pars_vertex>
uniform vec3 uSunDir;`).replace("#include <shadowmap_vertex>",`#include <shadowmap_vertex>
          if (aSeed == -1.) {
            vPSeed = 0.;
            #if defined(USE_SHADOWMAP) && NUM_DIR_LIGHT_SHADOWS > 0
              float front = dot(uSunDir.xz,vec2(.51253667,.85866534));
              float amount = smoothstep(.45,.66,min(front,uSunDir.y));
              vec2 xy = (directionalShadowMatrix[0]*worldPosition).xy;
              vDirectionalShadowCoord[0].xy = mix(vDirectionalShadowCoord[0].xy,xy,amount);
            #endif
          }`));let s=n.fragmentShader;s=s.replace("#include <common>",`#include <common>
${O2}
${e.surface}`),s=s.replace("#include <map_fragment>",`PS ps = pilotSurface(vPWorld, vPUv, normalize(vPNormal));
       #ifdef USE_MAP
         { vec4 mc = texture2D(map, vMapUv); ps.albedo = mix(ps.albedo, mc.rgb, mc.a); }
       #endif
       diffuseColor.rgb = ps.albedo; diffuseColor.a *= ps.alpha;
       ${e.alphaTest?`if (diffuseColor.a < ${e.alphaTest.toFixed(3)}) discard;`:""}`),s=s.replace("#include <roughnessmap_fragment>","float roughnessFactor = ps.rough;"),s=s.replace("#include <metalnessmap_fragment>","float metalnessFactor = ps.metal;"),s=s.replace("#include <normal_fragment_maps>","normal = pilotBump( normal, ps.height, ps.bump );"),s=s.replace("#include <emissivemap_fragment>","totalEmissiveRadiance += ps.emissive;"),s=s.replace("#include <lights_physical_fragment>",`#include <lights_physical_fragment>
      { vec3 dn = dFdx(normal); vec3 dm = dFdy(normal); float var = 0.25 * (dot(dn, dn) + dot(dm, dm));
        material.roughness = clamp(sqrt(material.roughness * material.roughness + min(2.0 * var, 0.18)), 0.04, 1.0); }
      #ifdef USE_CLEARCOAT
        { vec3 dn2 = dFdx(normal); vec3 dm2 = dFdy(normal); float var2 = 0.25 * (dot(dn2, dn2) + dot(dm2, dm2));
          float nv = clamp(dot(normal, normalize(vViewPosition)), 0.0, 1.0);
          float cr = ps.ccRough + 0.08 * pow(1.0 - nv, 4.0);
          material.clearcoat = ps.clear; material.clearcoatRoughness = clamp(sqrt(cr * cr + min(3.0 * var2, 0.25)), 0.03, 1.0); }
      #endif`);const c=e.key==="stucco"||e.key==="stuccoWarm"?"ELENA_LIME":e.key==="painted"?"ELENA_JAMB":e.key==="terracotta"?"ELENA_LANDING":e.key==="timberDark"?"ELENA_RAIL":e.key==="leaves"||e.key==="foliagecore"?"ELENA_UNDERPLANT":e.key==="ground"||e.key==="elena-corner-drain"?"ELENA_CROSSING":"",p=(e.key==="painted"||e.key==="ground"||e.key==="elena-aggregate"?`#define ELENA_RISE
`:"")+X2;s=s.replace("#include <lights_fragment_maps>",c?`#define ${c}
`+p:p),s=s.replace("#include <opaque_fragment>",`
      {
        vec2 hallAxis = uCoverA[0].zw;
        vec2 viewer = cameraPosition.xz - uCoverA[0].xy;
        vec2 crossAxis = vec2(-hallAxis.y,hallAxis.x);
        vec2 aperture = uCoverB[0].xy;
        float viewerA = dot(viewer,hallAxis);
        float adapted = (1.-smoothstep(aperture.x-.7,aperture.x+1.4,abs(viewerA)))
                      * (1.-smoothstep(aperture.y,aperture.y+1.,abs(dot(viewer,crossAxis))))
                      * (1.-smoothstep(uCoverB[0].z-.25,uCoverB[0].z,cameraPosition.y));
        if(adapted>0.){
          vec2 delta = vPWorld.xz-cameraPosition.xz;
          float travel = dot(delta,hallAxis);
          float beyond = abs(travel)-max(0.,aperture.x-sign(travel)*viewerA);
          float lengthAir = max(0.,beyond-1.)*length(delta)/max(.1,abs(travel));
          float scatter = 1.-exp(-.004*lengthAir);
          vec3 daylight = mix(vec3(10.,11.,12.),vec3(8.,6.4,4.5),uSkyWarm);
          outgoingLight = mix(outgoingLight,daylight,adapted*scatter);
        }
      }
      #include <opaque_fragment>`),s=s.replace("#include <aomap_fragment>",`reflectedLight.indirectDiffuse *= ps.ao;
       reflectedLight.indirectSpecular *= mix(1.0, ps.ao, 0.6);
       ${e.translucency?"reflectedLight.indirectSpecular *= 0.3; reflectedLight.directSpecular *= 0.45;":""}
       ${e.translucency?"{ vec3 sunV = normalize((viewMatrix * vec4(uSunDir, 0.0)).xyz); float back = max(dot(-normalize(vViewPosition), sunV), 0.0); float thru = ps.trans * (0.15 + 0.85 * pow(back, 4.0)) * g_sunVis; vec3 tc = diffuseColor.rgb * diffuseColor.rgb * 2.2; reflectedLight.directDiffuse += tc * uSunColor * 0.75 * thru; }":""}`),s=s.replace("#include <dithering_fragment>",`#include <dithering_fragment>
       gNormal = vec4(octEnc(normal), material.roughness${e.translucency||e.key==="foliagecore"?" + 2.0":""}, ${e.transparent?"0.0":"g_sunVis"});`),n.fragmentShader=s},t.customProgramCacheKey=()=>e.key,t}function nt(e){let o=e>>>0;return()=>{o=o+1831565813>>>0;let t=o;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}function Ls(e){let o=2166136261;for(let t=0;t<e.length;t++)o^=e.charCodeAt(t),o=Math.imul(o,16777619);return o>>>0}function S(e,o,t){return o+(t-o)*e()}function Dt(e,o,t){const[n,s]=xe(e,o);return new e0(n,t,s)}const ge=e=>[e.x,e.y,e.z];function k0(e,o,t,n,s=n,a=6){const c=t.clone().sub(o).normalize(),l=c.clone().cross(Math.abs(c.y)>.9?new e0(1,0,0):new e0(0,1,0)).normalize(),p=c.clone().cross(l),h=d=>l.clone().multiplyScalar(Math.cos(d*2*Math.PI/a)).addScaledVector(p,Math.sin(d*2*Math.PI/a));for(let d=0;d<a;d++){const v=h(d),f=h(d+1);if(a>=6&&n>=.01)for(const[r,i,u]of[[o,n,-1],[t,s,1]]){const w=ge(c.clone().multiplyScalar(u)),b=e.vertex(ge(r),w,0,0),g=m=>e.vertex(ge(r.clone().addScaledVector(m,i)),w,m.dot(l)*i,m.dot(p)*i);e.tri(b,g(u>0?v:f),g(u>0?f:v))}e.quad(ge(o.clone().addScaledVector(v,n)),ge(o.clone().addScaledVector(f,n)),ge(t.clone().addScaledVector(f,s)),ge(t.clone().addScaledVector(v,s)))}}const gs=(e,o,t)=>new e0(o*Math.cos(e),t,o*Math.sin(e));function oa(e,o,t,n){function s(p,h,d){t(p,h,.005,.0015,3);const v=e()*.5;for(let f=0;f<11;f++){const r=f*2.4+h.x*.9,i=f%2===0||o>=.75,u=.06+e()*.085,w=.023+e()*.025,b=.035+e()*.086,g=.045+e()*.075,m=v+.18*e();i&&n(p.clone().lerp(h,f/10),r,u,w,b,g,m)}if(d&&e()<.34)for(let f=0;f<6;f++)n(h,f*1.047,.044,.03,.055+e()*.029,.025,d)}function a(p,h,d,v,f=0){for(let r=0;r<8;r++){const i=r*2.4+h,u=p.clone().add(gs(i,v*.58,d*(.34+e()*.31)));t(p,u,.017,.006,5);for(let w=0;w<5;w++){const b=i+w*.91-1.82,g=u.clone().add(gs(b,v*(.34+e()*.45),d*(.08+e()*.35)));s(u,g,f)}}}function c(p,h,d,v){t(p,h,.026,.017),t(h,d,.018,.009);for(let f=0;f<8;f++){const r=d.clone().lerp(h,e()**2),i=r.clone().add(gs(2.4*f,.19+e()*.24,e()*.45-.12));t(r,i,.009,.004,4);for(let u=0;u<4;u++)s(i,i.clone().add(gs(u*1.57,.12+e()*.15,e()*.43-.22)),v)}}function l(p,h,d){t(p,h,.133,.085,9);for(const v of d)t(h,v,.078,.051,9);for(let v=0;v<13;v++){const f=d[v%d.length],r=f.clone().add(gs(v*2.4,.23+e()*.23,.04+e()*.2)),i=r.clone().add(gs(v*2.4+.38,.39+e()*.64,.11+e()*.84));t(f,r,.042,.03),t(r,i,.03,.013);for(let u=0;u<12;u++){const w=i.clone().add(gs(u*2.4,.52,e()*.83-.31));t(i,w,.014,.004,4);for(let b=0;b<6;b++)s(w,w.clone().add(gs(b,.28,e()*.55-.26)),0)}}}return{climber:c,shrub:a,tree:l}}const Cc=new e0(0,1,0),v1=(e,o,t)=>new e0(o*Math.cos(e),t,o*Math.sin(e));function Z2(e,o){const t=new go;t.name="W1-planting";let n=nt(3090);const s=new Bt,a=new Bt,c=new Bt;function l(w,b,g,m,y,M,P,z=2){const x=v1(b+Math.PI/2,1,0),k=v1(b,g,y);s.seed=P;const E=x.clone().multiplyScalar(8e-4);let I=[w.clone().sub(E),w,w.clone().add(E)];for(let D=1;D<=z;D++){const T=D/z,A=w.clone().addScaledVector(k,T).addScaledVector(Cc,-M*T*T),C=m*(.035+.965*Math.sin(T*Math.PI)**.64),G=A.clone().addScaledVector(Cc,-.24*C),W=[G.clone().addScaledVector(x,-C),A,G.clone().addScaledVector(x,C)];for(let q=0;q<2;q++)s.quadUV(ge(I[q]),ge(W[q]),ge(W[q+1]),ge(I[q+1]),[q/2,(D-1)/z],[q/2,T],[(q+1)/2,T],[(q+1)/2,(D-1)/z]);I=W}}const{climber:p,shrub:h,tree:d}=oa(()=>n(),o,(w,b,g,m,y)=>{if(k0(a,w,b,Math.max(g,.007),Math.max(m,.0035),y),y===5&&w.y<.69)for(let M=1;M<=6;M++)l(w.clone().lerp(b,M/7),M*2.4+b.z,.118,.052,.095,.064,.29)},(w,b,g,m,y,M,P)=>{const z=P>.7?.93:w.y>1.55?1.57:1.17;l(w,b,g*z,m*z,y,M*z,P)});for(let w=11.82;w<25.6;w+=.245+n()*.1)h(Dt(w,-1.31,.678),w,.59+.19*n(),.22);n=nt(4094428816);for(const[w,b,g]of[[11.96,1.72,.91],[13.3,1.44,.91],[15.5,1.49,.91],[17.7,1.82,.91],[20.7,1.64,.91],[22.43,1.67,.91],[25,1.6,.78]]){const m=Dt(w,-1.76,.67);for(let y=-2;y<=2;y++){const M=m.clone().lerp(Dt(w+y*.38,-1.68,.69+b),.62),P=Dt(w+y*.43,-1.73+n()*.14,.67+b+n()*.37);p(m,M,P,g)}}n=nt(3092);for(let w=-3;w<=3;w++)p(Dt(28.25,-1.76,.68),Dt(28.25+w*.18,-1.8,1.46),Dt(28.25+w*.41,-1.69,1.87+.17*n()),.91);n=nt(3685289768);for(const w of[19.13,23.93,24.33]){const b=Dt(w,-1.4,1.43+n()*.35);k0(a,Dt(w+.09,-1.39,.67),b,.038,.023);for(let g=0;g<23;g++)l(b,g*2.4,.3+n()*.25,.078,.26+n()*.48,.14+g*.04,.735,8)}n=nt(687629809);const v=Dt(7.5,-2.03,2.36);k0(c,Dt(7.26,-1.85,1.37),v,.165,.121,9);for(let w=0;w<17;w++){const b=w*2.4,g=v.clone().add(v1(b,.48,.71-w*.056));k0(a,v,g,.026,.015);for(let m=-8;m<=8;m++)l(g,b+m*.123,.69-.003*m*m,.047,.75-w*.044,.25+n()*.31,.33+n()*.29,4)}n=nt(2770714907);for(let w=6.57;w<8.82;w+=.31)h(Dt(w,-1.3,1.38),w,.19,.24,.81);n=nt(724199201);const f=Dt(11.84,-1.65,1.31);k0(c,Dt(11.82,-1.54,.684),f,.14,.109,9);for(let w=0;w<19;w++){const b=w*2.4,g=.63+.15*n(),m=.95-.032*w;let y=f;for(let M=1;M<=20;M++){const P=M/20,z=f.clone().add(v1(b,g*P,m*P-.38*P*P));if(k0(a,y,z,.009,.007,3),M>=3)for(const x of[-1,1])l(z,b+x*1.12,.176*Math.sin(P*2.99),.011,.088,.045,.24);y=z}}n=nt(1164211280);for(const w of[11.68,12.18,12.7,13.27,13.82,15.8,16.48,22.81,24.26])h(Dt(w,-1.53,.68),w,(w<14?1.51:.91)+.39*n(),.35,w<13?.81:.91);n=nt(3090);for(const w of[12.03,12.57,13.07,13.62,14.07])h(Dt(w,-1.43,.68),w,1.39+n()*.38,.29);n=nt(1925033327);const r=Dt(13.43,2.26,2.57);d(Dt(13.75,2.33,0),r,[Dt(13.04,2.37,3.15),Dt(13.79,2.13,2.96),Dt(13.39,1.76,3.34)]);const i=At({key:"W1-garden",translucency:!0,surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s=newPS();
  float t=vPSeed;
  vec3 c=mix(vec3(.033,.105,.018),vec3(.26,.43,.095),t);
  if(t>.7) c=mix(vec3(.034,.11,.047),vec3(.54,.55,.25),smoothstep(.24,.36,abs(uv.x-.5)));
  if(t>.77) c=t>.86?vec3(.59,.026,.16):vec3(.32,.29,.64);
  float vein=1.-smoothstep(.0,.028,abs(uv.x-.5));
  s.albedo=c*(.61+.39*uv.y+.19*vein+.20*vnoise(wp*51.));
  s.trans=.62; s.rough=.62; s.height=.00055*vein;
  return s;
}`});i.side=qo;const u=new Ht(s.build(),i);u.name="W1-garden",u.castShadow=u.receiveShadow=!0,t.add(u);for(const[w,b,g]of[["W1-bark",a,e.bark],["W1-palmBark",c,e.palmBark]]){const m=new Ht(b.build(),g);m.name=w,m.castShadow=m.receiveShadow=!0,t.add(m)}return t.userData.dispose=()=>{t.removeFromParent();for(const w of t.children)w instanceof Ht&&w.geometry.dispose();i.dispose()},t}const N1=ee(xe(0,0),[22.77,45.73]),Xs=(e,o=0)=>J(N1,e,-o);function Ms(e,o){const[t,n]=bt(N1,e,o);return[t,-n]}const zs=e=>.85-.04*$e((e-2)/42,0,1),ms=[1.35,2.8],Cn=ms[0]-.38,V1=e=>{const o=$e((1.56-e)/.56,0,1);return ms[0]-(ms[0]-Cn)*o*o},xr=(e,o)=>pe(e)-.39*$e((o-1)/4.3,0,1);function K2(e,o){const[t,n]=Ms(e,o);if(!(t<-2||t>53||n<-2.4||n>10.5)){if(t>44){const[s,a]=ea(e,o);if(s>=V1(a)&&s<=ms[1]&&a>=1&&a<=5.3)return xr(s,a);if(s<=0&&Math.abs(a)<=1)return zs(t)}if(n<=1.85||To(e,o)[0]<=2&&t<2)return zs(t)}}function J2(e,o){const[t,n]=Ms(e,o);if(t<-1.45||t>53||n<-1.83||n>10.5)return!1;if(t<47.75&&n<1.72)return!0;if(t<2){const[c,l]=To(e,o);return c<2.35&&Math.abs(l)<.77}if(t<44)return!1;const[s,a]=ea(e,o);return s<=.05&&Math.abs(a)<.76||s>V1(a)+.2&&s<ms[1]-.2&&a>.65&&a<5.05}const ls=.5,js=Uo.steps.end+.65;function Q2(e,o){const t=[],n=([A,C],G)=>[A,G,C],s=(A,C,G)=>n(J(e,A,C),G),a=(A,C,G)=>n(J(o,A,C),G),c=Uo.steps.width/2,l=Uo.steps.risers[0],p=Uo.steps.end,h=dn.planter.ring,d=n(h[5],0),v=n(h[4],0),f=n(h[3],0),r=s(l,-c,0),i=s(p,-c,ls),u=s(js,-c,ls),w=s(js,c,ls),b=a(ne.end,ne.across[1],ls),g=a(ne.end,1.05,ls),m=[-139.4,ls,99.8],y=[-141.1,0,99.8],M=s(js+1.6,-c,0),P=(A,C,G,W)=>t.push([A,C,G],[A,G,W]);P(r,i,m,d),t.push([d,m,v],[v,m,f]),t.push([f,m,g]),P(i,u,y,m),t.push([u,M,y],[y,g,m]);const z=n(es(Ge,-1),pe(Ge)),x=34.18,k=n(es(x,-1),pe(x)),E=n(es(x,-1.45),0);t.push([y,z,g],[y,E,z],[z,E,k]),P(f,g,b,a(.62,ne.across[1],0));const I=s(p,c,ls),D=s(js,1.6,0);P(i,I,w,u),P(u,w,s(js+1.6,c,0),M),P(I,w,D,s(l,c,0)),t.push([w,D,s(js+1.6,c,0)]);const T=t.map(([A,C,G])=>{const W=C[0]-A[0],q=C[2]-A[2],_=G[0]-A[0],j=G[2]-A[2],F=W*j-q*_,B=C[1]-A[1],U=G[1]-A[1],t0=(q*U-B*j)/F,O=(B*_-W*U)/F,o0=Math.hypot(t0,1,O),i0=[t0/o0,1/o0,O/o0];return{a:A,b:C,c:G,dx:W,dz:q,ex:_,ez:j,det:F,normal:i0}});return{height(A,C){if(!(A<-146||A>-135||C<87||C>102))for(const{a:G,b:W,c:q,dx:_,dz:j,ex:F,ez:B,det:U}of T){const t0=((A-G[0])*B-(C-G[2])*F)/U,O=((C-G[2])*_-(A-G[0])*j)/U;if(t0>=-1e-8&&O>=-1e-8&&t0+O<=1+1e-8)return(1-t0-O)*G[1]+t0*W[1]+O*q[1]}},draw(A){for(const{a:C,b:G,c:W,det:q,normal:_}of T){const j=F=>A.vertex(F,_,F[0],F[2]);A.tri(j(C),j(q<0?G:W),j(q<0?W:G))}}}}const q1=[{id:"6165501UF1366N_part1",floors:1,ring:[[-195.13,16.11],[-195.63,15.28],[-192.01,13.19],[-191.57,14.07],[-191.19,14.76],[-193.54,16.05],[-194.78,16.74]],holes:[],passage:null},{id:"6165501UF1366N_part2",floors:2,ring:[[-201.87,39.91],[-201.94,39.79],[-206.47,32.16],[-206.35,32.09],[-206.48,31.87],[-206.18,31.7],[-202.36,29.43],[-198.69,27.24],[-194.93,25],[-194.84,25.17],[-194.47,24.95],[-189.97,32.55],[-189.88,32.67]],holes:[],passage:null},{id:"6165501UF1366N_part3",floors:2,ring:[[-220.13,19.54],[-221.62,16.99],[-220.98,16.62],[-219.88,15.97],[-213.63,11.98],[-211.9,14.84],[-218.11,18.93],[-219.35,19.67],[-219.86,19.98]],holes:[],passage:"North row alley, Dalí end"},{id:"6165501UF1366N_part4",floors:2,ring:[[-220.98,16.62],[-223.53,12.31],[-223.37,12.22],[-223.47,12.05],[-223.26,11.96],[-225.54,8.06],[-221.69,5.8],[-218.08,3.67],[-217.93,3.58],[-217.48,4.41],[-213.98,2.35],[-214.48,1.5],[-214.26,1.38],[-210.45,-.87],[-206.56,-3.16],[-206.11,-2.38],[-202.74,-4.45],[-203.28,-5.34],[-199.45,-7.56],[-199.3,-7.33],[-195.33,-9.57],[-193.34,-6.02],[-193.14,-6.1],[-192.91,-6.24],[-191.26,-3.47],[-190.8,-2.71],[-190.38,-2.01],[-197.58,2.35],[-198.38,2.83],[-199.01,1.77],[-202.24,3.74],[-201.59,4.8],[-207.84,8.58],[-209.46,9.57],[-210.14,8.41],[-213.32,10.38],[-212.69,11.41],[-213.63,11.98],[-219.88,15.97]],holes:[],passage:null},{id:"6165501UF1366N_part5",floors:2,ring:[[-198.73,18.24],[-198.83,18.08],[-202.75,20.43],[-203.01,20.59],[-203.4,19.85],[-206.82,21.88],[-206.32,22.6],[-206.35,22.62],[-207.53,23.31],[-210.14,24.86],[-210.42,25.02],[-210.5,24.91],[-214.22,27.11],[-216.39,23.65],[-216.89,23.94],[-219.35,19.67],[-218.11,18.93],[-211.9,14.84],[-211.18,14.4],[-210.61,15.35],[-207.73,13.65],[-207.25,13.36],[-207.75,12.49],[-207.95,12.16],[-207.76,12.04],[-200.08,7.46],[-199.45,8.53],[-196.22,6.63],[-196.61,5.95],[-188.52,1.11],[-186,5.34],[-186.48,5.63],[-185.74,6.88],[-184.28,9.32],[-187.71,11.38],[-187.62,11.53],[-187.5,11.75],[-189.03,12.63],[-191.57,14.07],[-192.01,13.19],[-195.63,15.28],[-195.13,16.11]],holes:[],passage:null},{id:"6165501UF1366N_part6",floors:2,ring:[[-188.52,1.11],[-195.76,5.43],[-195.96,5.09],[-197.58,2.35],[-190.38,-2.01]],holes:[],passage:"North row alley"},{id:"6264401UF1366S_part2",floors:1,ring:[[-119.99,118.82],[-121.03,119.51],[-122.55,116.73],[-121.64,116.21]],holes:[],passage:null},{id:"6264401UF1366S_part3",floors:2,ring:[[-159.87,139.03],[-162.45,134.66],[-162.14,134.5],[-164.29,130.77],[-160.61,128.69],[-160.76,128.43],[-160.69,128.39],[-157.02,126.14],[-156.85,126.02],[-156.5,126.7],[-152.83,124.5],[-153.13,123.98],[-152.95,123.86],[-149.32,121.69],[-152.18,117.07],[-144.51,112.45],[-146.42,109.2],[-139,104.67],[-136.57,108.71],[-144.11,113.15],[-141.75,117.2],[-137.75,114.73],[-137.46,115.33],[-134.19,113.33],[-134.55,112.67],[-130.71,110.57],[-130.81,110.36],[-126.84,108.03],[-124.52,112.05],[-124.17,111.86],[-121.64,116.21],[-122.55,116.73],[-121.03,119.51],[-119.99,118.82],[-117.45,123.3],[-117.78,123.49],[-115.38,127.35],[-119.22,129.77],[-119.31,129.58],[-123.01,131.81],[-123.14,131.89],[-123.56,131.19],[-126.93,133.2],[-126.49,133.91],[-126.74,134.07],[-130.58,136.36],[-134.29,138.57],[-138.26,140.95],[-141.84,143.09],[-141.93,143.14],[-142.37,142.42],[-145.8,144.47],[-145.3,145.32],[-145.75,145.59],[-149.14,147.62],[-149.39,147.77],[-149.48,147.36],[-153.18,149.62],[-155.33,145.99],[-155.61,146.19],[-158.24,141.78],[-157.23,141.25],[-158.94,138.52]],holes:[[[-131.45,125.65],[-130.92,126.63],[-127.27,124.44],[-127.79,123.57],[-127.01,123.25],[-128.68,120.3],[-129.45,120.73],[-129.93,119.79],[-133.55,121.96],[-132.97,123.01],[-136.95,125.37],[-138.54,122.53],[-146.27,127.16],[-144.53,129.88],[-148.45,132.25],[-149.03,131.18],[-152.57,133.27],[-152.05,134.3],[-152.81,134.67],[-151.15,137.6],[-150.26,137.12],[-149.8,137.96],[-146.32,135.87],[-146.88,134.87]]],passage:null},{id:"6264501UF1366S_part1",floors:2,ring:[[-112.4,125.86],[-124.08,106.29],[-116.64,101.87],[-117.32,100.67],[-115.53,99.62],[-113.21,98.27],[-112.53,99.32],[-105.42,95.06],[-106.08,93.9],[-101.92,91.38],[-101.24,92.53],[-97.85,90.4],[-93.95,87.95],[-88.71,96.87],[-87.45,99.02],[-87.15,99.53],[-82.3,107.7],[-86.19,110.11],[-89.54,112.18],[-88.93,113.23],[-89.16,113.37],[-92.89,115.58],[-93.07,115.69],[-93.61,114.64],[-97.21,116.77],[-100.93,118.97],[-100.3,120.07],[-100.43,120.14],[-104.22,122.38],[-104.43,122.5],[-104.94,121.4],[-108.65,123.62]],holes:[[[-96.71,101.13],[-99.62,102.92],[-99.35,103.36],[-108.04,108.61],[-108.28,108.12],[-111.38,109.98],[-109.74,112.78],[-106.69,110.99],[-107,110.46],[-98.22,105.16],[-97.87,105.71],[-95,103.95]]],passage:null},{id:"6264501UF1366S_part2",floors:2,ring:[[-107.55,91.45],[-108.69,92.14],[-109.47,90.86],[-109.83,91.09],[-111.1,89.06],[-110.6,88.75],[-111.28,87.65],[-111.69,87.91],[-112.91,86],[-112.56,85.77],[-113.25,84.44],[-103.14,78.37],[-102.43,79.57],[-102.03,79.33],[-100.84,81.38],[-101.3,81.65],[-100.99,82.18],[-100.62,82.84],[-100.12,82.56],[-98.98,84.59],[-99.3,84.77],[-98.59,86.02],[-99.88,86.81]],holes:[],passage:null},{id:"6265201UF1366N_part1",floors:1,ring:[[-172.64,36.25],[-173.11,35.51],[-169.89,33.43],[-169.4,34.22],[-169,34.82],[-168.79,35.13],[-172.04,37.22]],holes:[],passage:null},{id:"6265201UF1366N_part2",floors:2,ring:[[-192.99,63.15],[-194.53,60.39],[-193.6,59.81],[-187.27,56.03],[-185.6,58.87],[-191.9,62.63]],holes:[],passage:"Calle Elena, Dalí end"},{id:"6265201UF1366N_part3",floors:2,ring:[[-194.53,60.39],[-197.18,56.09],[-196.83,55.92],[-199.13,52.23],[-195.25,49.93],[-195.38,49.75],[-191.69,47.49],[-191.55,47.41],[-191.15,48.15],[-187.81,46.15],[-188.23,45.4],[-187.94,45.24],[-184.13,43.08],[-187.07,38.36],[-183.22,36.04],[-179.41,33.73],[-177.6,36.7],[-176.51,38.49],[-176.45,38.58],[-172.64,36.25],[-172.04,37.22],[-168.79,35.13],[-169,34.82],[-169.4,34.22],[-169.17,34.08],[-165.46,31.77],[-161.63,29.31],[-159.26,33.27],[-156.58,37.52],[-156.53,37.61],[-157.33,38.12],[-163.54,41.78],[-164.47,42.33],[-165.14,41.21],[-168.39,43.17],[-167.68,44.37],[-171.68,46.73],[-173.32,43.94],[-180.93,48.45],[-179.25,51.31],[-183.18,53.63],[-183.81,52.55],[-187.15,54.55],[-186.53,55.6],[-187.27,56.03],[-193.6,59.81]],holes:[],passage:null},{id:"6265201UF1366N_part4",floors:2,ring:[[-187.93,71.05],[-190.1,67.33],[-190.39,67.52],[-192.99,63.15],[-191.9,62.63],[-185.6,58.87],[-184.94,58.22],[-184.36,59.2],[-181.02,57.26],[-181.61,56.23],[-166.13,47.06],[-165.6,47.98],[-162.3,46.08],[-162.9,45.02],[-161.97,44.48],[-155.58,40.95],[-154.75,40.43],[-152.13,44.6],[-152.47,44.73],[-150.01,48.72],[-153.82,50.96],[-154.09,51.12],[-154.24,50.96],[-157.84,53.13],[-158.36,52.25],[-161.82,54.33],[-161.15,55.18],[-161.31,55.28],[-165.14,57.54],[-165.23,57.59],[-165.4,57.33],[-169.02,59.62],[-172.79,62],[-176.63,64.42],[-176.7,64.46],[-177.18,63.79],[-180.64,65.86],[-180.04,66.68],[-180.26,66.81],[-184.01,69.08],[-184.31,68.73]],holes:[],passage:null},{id:"6265201UF1366N_part5",floors:2,ring:[[-154.75,40.43],[-155.58,40.95],[-161.97,44.48],[-163.54,41.78],[-157.33,38.12],[-156.53,37.61],[-155.79,37.17],[-154.06,40]],holes:[],passage:"Calle Elena covered walkway"},{id:"6265201UF1366N_part6",floors:1,ring:[[-198.92,43.75],[-200.45,41.13],[-192.72,36.51],[-190.4,40.51],[-194.37,42.94],[-198.06,45.2]],holes:[],passage:null},{id:"6265401UF1366N_part1",floors:2,ring:[[-149.83,1.57],[-145.45,8.78],[-148.26,10.52],[-152.6,3.41],[-152.42,3.3]],holes:[],passage:"Walk-through from Isabel de Oyarzábal"},{id:"6265401UF1366N_part2",floors:2,ring:[[-129.62,41.86],[-130.19,40.92],[-134.08,34.22],[-131.27,32.56],[-127.46,39.35],[-126.97,40.16],[-126.58,40.93],[-129.28,42.44]],holes:[],passage:"Walk-through from Cervantes"},{id:"6265401UF1366N_part3",floors:2,ring:[[-155.95,26.52],[-151.46,23.88],[-151.61,23.59],[-153.87,19.79],[-154.74,20.31],[-156.79,16.88],[-156.05,16.44],[-160.67,8.75],[-160.33,8.53],[-156.64,6.31],[-156.86,5.97],[-152.6,3.41],[-148.26,10.52],[-147.74,11.38],[-148.62,11.92],[-148.87,12.01],[-146.88,15.38],[-146.85,15.43],[-145.6,14.67],[-143.29,18.53],[-145.97,20.14],[-141.37,27.89],[-138.75,26.26],[-136.42,30.22],[-137.44,30.77],[-135.57,34.24],[-134.47,33.56],[-134.08,34.22],[-130.19,40.92],[-129.62,41.86],[-134.03,44.46],[-134.28,44.04],[-137.87,46.22],[-140.03,42.67],[-140.39,42.89],[-142.91,38.77],[-141.97,38.22],[-143.96,34.8],[-144.59,35.22],[-147.05,31.37],[-151.55,34.27]],holes:[],passage:null},{id:"6265401UF1366N_part4",floors:2,ring:[[-126.97,40.16],[-127.46,39.35],[-131.27,32.56],[-131.68,31.87],[-130.78,31.34],[-132.73,28],[-133.78,28.62],[-143.05,13.03],[-141.98,12.41],[-143.91,9.16],[-144.87,9.74],[-145.45,8.78],[-149.83,1.57],[-148.06,.58],[-145.41,-.9],[-145.25,-.59],[-141.35,-2.94],[-139.3,.39],[-139.11,.69],[-138.97,.93],[-139.14,1.03],[-137,4.56],[-136.78,4.91],[-137.43,5.32],[-135.52,8.38],[-134.92,8.01],[-134.59,8.58],[-132.52,12.12],[-132.49,12.16],[-132.68,12.27],[-130.4,16.05],[-128.19,19.72],[-128.06,19.92],[-127.88,19.82],[-125.73,23.56],[-125.6,23.78],[-126.22,24.18],[-124.17,27.53],[-123.4,27.04],[-123.34,27.14],[-121.19,30.83],[-121.03,31.1],[-121.24,31.21],[-119.1,34.92],[-122.76,37.05],[-122.57,37.42],[-122.51,37.58]],holes:[],passage:null},{id:"6265501UF1366N_part2",floors:2,ring:[[-132.97,-5.39],[-136.36,-11.13],[-132.7,-13.42],[-134.36,-16.34],[-131.54,-17.88],[-133.19,-20.59],[-140.3,-32.27],[-142.01,-35.19],[-144.84,-33.38],[-146.63,-36.27],[-148.32,-39.21],[-144.18,-41.67],[-142.29,-42.74],[-138.9,-37.11],[-137.37,-38.05],[-133.86,-32.24],[-133.92,-32.2],[-132.35,-29.27],[-132.73,-29.06],[-131.04,-26.14],[-130.5,-26.45],[-127.05,-20.56],[-128.34,-19.74],[-129.68,-18.96],[-126.38,-13.15],[-126.98,-12.78],[-125.37,-9.89]],holes:[],passage:null},{id:"6265601UF1366N_part1",floors:2,ring:[[-145.09,70],[-147.61,65.7],[-147.27,65.52],[-149.7,61.55],[-145.77,59.2],[-145.67,59.35],[-142.18,57.24],[-141.95,57.1],[-141.76,57.55],[-138.13,55.46],[-138.48,54.88],[-138.42,54.85],[-134.68,52.65],[-134.61,52.81],[-130.74,50.47],[-126.97,48.19],[-127.04,48.07],[-123.18,45.76],[-123.07,45.7],[-122.65,46.47],[-122.54,46.4],[-119.28,44.44],[-119.83,43.5],[-119.62,43.38],[-115.88,41.28],[-115.74,41.2],[-115.62,41.36],[-114.83,40.86],[-115.15,40.37],[-113.29,39.26],[-113.1,39.76],[-111.98,39.14],[-109.84,42.91],[-109.49,42.67],[-106.94,47.03],[-107.8,47.54],[-106.22,50.3],[-105.31,49.72],[-102.73,54.14],[-103.01,54.29],[-100.85,57.98],[-101.83,58.54],[-101.51,59.12],[-103.46,60.19],[-103.79,59.65],[-104.53,60.1],[-104.34,60.4],[-104.47,60.47],[-108.29,62.7],[-108.35,62.74],[-108.74,61.91],[-112.26,63.95],[-111.74,64.76],[-112,64.92],[-115.74,67.12],[-113.21,71.25],[-112.95,71.66],[-113.42,71.94],[-113.18,72.36],[-115.25,73.56],[-115.48,73.18],[-118.11,74.79],[-117.91,75.14],[-119.97,76.32],[-120.14,76.02],[-120.6,76.29],[-123.35,71.79],[-127.16,74.08],[-130.65,76.13],[-134.32,78.26],[-134.17,78.5],[-138.19,80.85],[-140.57,76.91],[-140.88,77.08],[-143.41,72.68],[-142.5,72.17],[-144.11,69.4]],holes:[[[-122.73,63.91],[-121.33,63.04],[-121.51,62.74],[-119.68,61.56],[-119.44,61.94],[-118.99,61.66],[-120.65,58.91],[-116.79,56.54],[-116.23,57.47],[-112.75,55.36],[-113.28,54.48],[-112.55,54.04],[-114.16,51.32],[-114.9,51.77],[-115.5,50.77],[-118.86,52.83],[-118.22,53.87],[-133.69,63.23],[-134.43,62.02],[-138,64.32],[-137.43,65.21],[-138.15,65.67],[-136.37,68.51],[-135.63,68.04],[-135.03,68.99],[-131.55,66.81],[-132.1,65.91],[-128.25,63.47],[-126.51,66.24],[-125.95,65.89],[-126.17,65.53],[-124.36,64.38],[-124.13,64.76]]],passage:null},{id:"6265801UF1366N_part1",floors:0,ring:[[-155.42,75.07],[-155.85,75.36],[-157.9,72],[-157.34,71.66],[-156.57,71.21],[-154.62,74.59]],holes:[],passage:null},{id:"6265801UF1366N_part2",floors:1,ring:[[-174.44,86.39],[-175.2,86.86],[-177.27,83.4],[-176.6,83],[-175.59,82.38],[-173.56,85.85]],holes:[],passage:null},{id:"6265801UF1366N_part3",floors:1,ring:[[-162.99,105.49],[-163.85,106.02],[-165.93,102.49],[-165.15,102.08],[-164.33,101.64],[-162.32,105.07]],holes:[],passage:null},{id:"6265801UF1366N_part4",floors:1,ring:[[-170.31,68.49],[-169.68,69.4],[-172.48,71.07],[-172.97,70.18]],holes:[],passage:null},{id:"6265801UF1366N_part5",floors:2,ring:[[-158.63,113.26],[-160.91,109.26],[-160.7,109.13],[-160.74,109.06],[-162.8,105.8],[-162.99,105.49],[-162.32,105.07],[-164.33,101.64],[-165.15,102.08],[-165.28,101.86],[-165.96,100.7],[-167.38,98.31],[-169.75,94.32],[-172,90.51],[-174.35,86.56],[-174.44,86.39],[-173.56,85.85],[-175.59,82.38],[-176.6,83],[-176.7,82.83],[-178.83,79.26],[-178.91,79.11],[-178.53,78.95],[-180.81,75.29],[-177.11,73.1],[-177.34,72.8],[-172.97,70.18],[-172.48,71.07],[-169.68,69.4],[-170.31,68.49],[-165.96,65.93],[-165.77,66.31],[-162.15,64.15],[-159.99,67.85],[-159.69,67.67],[-157.54,71.32],[-157.34,71.66],[-157.9,72],[-155.85,75.36],[-155.42,75.07],[-155.22,75.41],[-153.1,79.02],[-148.99,76.56],[-148.47,76.23],[-146.2,80.04],[-143.9,83.92],[-148.43,86.72],[-146.12,90.6],[-146.7,90.97],[-144.69,94.37],[-144.14,94],[-141.9,97.81],[-141.74,97.69],[-140.28,100.15],[-139.37,101.67],[-143.4,104.02],[-143.21,104.28],[-147.49,106.94],[-150.18,108.52],[-154.55,111.13],[-154.68,110.9]],holes:[[[-153.46,100.43],[-151.86,99.56],[-152.25,98.85],[-151.31,98.32],[-153.25,94.86],[-154.4,95.52],[-156.7,91.48],[-154.02,89.94],[-158.51,82.11],[-161.21,83.81],[-163.61,79.97],[-162.45,79.24],[-164.56,75.84],[-165.51,76.43],[-166.08,75.51],[-168.87,77.26],[-168.4,78.01],[-169.32,78.57],[-167.18,82.08],[-166.24,81.51],[-156.96,97.01],[-157.94,97.59],[-156.27,100.49],[-155.9,101.12],[-154.97,100.58],[-154.67,101.1]]],passage:null},{id:"6266601UF1366N_part2",floors:2,ring:[[-189.36,-3.46],[-191.51,-6.98],[-191.16,-7.2],[-190.91,-7.34],[-190.93,-7.38],[-193.38,-11.25],[-189.39,-13.6],[-185.85,-15.68],[-185.54,-15.87],[-184.95,-14.86],[-181.6,-16.83],[-182.25,-17.86],[-178.25,-20.26],[-178.05,-19.91],[-170.43,-24.51],[-170.61,-24.84],[-166.94,-27.03],[-166.66,-27.2],[-166.22,-26.48],[-162.72,-28.49],[-163.3,-29.51],[-159.52,-31.76],[-159.28,-31.91],[-158.98,-31.49],[-155.61,-33.56],[-153.42,-29.85],[-152.94,-30.13],[-150.42,-25.89],[-151.47,-25.27],[-157.64,-21.46],[-158.58,-20.91],[-159.15,-21.88],[-162.28,-19.98],[-161.56,-18.84],[-177.15,-9.48],[-177.9,-10.68],[-181.14,-8.66],[-180.54,-7.69],[-181.42,-7.15],[-188.81,-2.56]],holes:[],passage:null},{id:"6266601UF1366N_part3",floors:2,ring:[[-186.66,.96],[-188.11,1.67],[-188.37,1.36],[-190.72,-2.57],[-189.36,-3.46],[-188.81,-2.56],[-181.42,-7.15],[-179.65,-4.28],[-187.03,.33]],holes:[],passage:"North row alley"},{id:"6266601UF1366N_part4",floors:2,ring:[[-186.66,.96],[-187.03,.33],[-179.65,-4.28],[-178.91,-4.72],[-178.31,-3.69],[-177.26,-4.32],[-174.93,-5.74],[-175.7,-6.94],[-171.78,-9.41],[-170.03,-6.58],[-162.59,-11.25],[-164.24,-13.89],[-160.17,-16.47],[-159.46,-15.32],[-156.19,-17.25],[-156.69,-18.12],[-155.95,-18.55],[-149.78,-22.53],[-148.82,-23.06],[-146.22,-18.65],[-146.49,-18.5],[-144.41,-14.89],[-144.33,-14.77],[-147.95,-12.66],[-147.77,-12.34],[-151.9,-10.02],[-152.26,-10.71],[-155.54,-8.87],[-155.04,-8.02],[-155.13,-7.97],[-155.35,-7.84],[-159.14,-5.68],[-156.41,-1.14],[-164.15,3.54],[-166.83,-.9],[-170.69,1.45],[-171.27,.53],[-174.66,2.51],[-174.06,3.53],[-181.78,8.14],[-184.11,4.2],[-184.52,4.45],[-185.96,2.1]],holes:[],passage:null},{id:"6266801UF1366N_part1",floors:2,ring:[[-109.77,18.16],[-115.65,21.81],[-118.45,17.28],[-118.05,17.03],[-118.8,15.74],[-116.24,14.23],[-119.57,8.82],[-122.15,10.28],[-122.83,9.1],[-123.1,9.26],[-125.79,4.63],[-120.04,1.16],[-118.33,3.98],[-115.31,2.25],[-113.74,4.95],[-112,7.91],[-110.35,10.73],[-108.59,13.73],[-111.42,15.42]],holes:[],passage:null},{id:"6266801UF1366N_part4",floors:1,ring:[[-120.04,1.16],[-120.71,-0],[-123.41,-4.64],[-118.61,-7.46],[-117.52,-5.54],[-118.26,-5.1],[-117.68,-4.09],[-118.72,-3.52],[-117.11,-.6],[-118.01,-.06]],holes:[],passage:null},{id:"6266801UF1366N_part8",floors:2,ring:[[-117.11,-.6],[-118.72,-3.52],[-117.68,-4.09],[-118.26,-5.1],[-117.52,-5.54],[-116.34,-6.26],[-115.81,-5.35],[-110.35,-8.61],[-110.9,-9.53],[-109.77,-10.21],[-108.86,-10.75],[-108.39,-9.82],[-107.19,-10.44],[-106.11,-8.53],[-105.56,-7.56],[-103.94,-4.71],[-106.78,-2.97],[-109.64,-1.21],[-111.3,-.2],[-112.44,.49],[-115.31,2.25],[-116.79,-.09]],holes:[],passage:null},{id:"6365201UF1366N_part11",floors:1,ring:[[-100.88,27.36],[-99.21,30.13],[-100.14,30.71],[-104.94,33.69],[-103.23,36.46],[-106.83,38.77],[-110.34,32.99]],holes:[],passage:null}],tl=[[-173.33,21.27],[-173.21,21.49],[-173.1,21.69],[-172.99,21.88],[-172.89,22.06],[-172.8,22.23],[-172.74,22.41],[-172.71,22.58],[-172.7,22.75],[-172.74,22.93],[-172.79,23.13],[-172.86,23.35],[-172.96,23.6],[-173.08,23.87],[-173.25,24.13],[-173.48,24.36],[-173.76,24.58],[-174.09,24.79],[-174.4,24.95],[-174.68,25.07],[-174.94,25.15],[-175.17,25.19],[-175.42,25.19],[-175.67,25.14],[-175.94,25.04],[-176.21,24.91],[-176.45,24.77],[-176.65,24.62],[-176.81,24.48],[-176.93,24.33],[-177.02,24.17],[-177.09,23.99],[-177.14,23.81],[-177.15,23.6],[-177.17,23.41],[-177.18,23.21],[-177.19,23.02],[-177.19,22.83],[-177.2,22.69],[-177.2,22.6],[-177.2,22.55],[-177.29,22.55],[-177.46,22.54],[-177.72,22.53],[-178.07,22.52],[-178.34,22.51],[-178.51,22.5],[-178.6,22.5],[-178.61,22.64],[-178.62,22.92],[-178.65,23.33],[-178.68,23.89],[-178.79,24.33],[-178.97,24.66],[-179.23,24.88],[-179.57,24.98],[-179.91,25.03],[-180.27,25.03],[-180.64,24.98],[-181.01,24.87],[-181.35,24.73],[-181.64,24.54],[-181.88,24.32],[-182.08,24.07],[-182.24,23.81],[-182.36,23.55],[-182.44,23.29],[-182.48,23.04],[-182.5,22.78],[-182.49,22.51],[-182.46,22.24],[-182.4,21.98],[-182.29,21.68],[-182.11,21.37],[-181.88,21.03],[-181.58,20.66],[-181.31,20.34],[-181.07,20.07],[-180.85,19.83],[-180.67,19.64],[-180.51,19.47],[-180.4,19.31],[-180.33,19.18],[-180.29,19.06],[-180.27,18.94],[-180.27,18.8],[-180.27,18.65],[-180.3,18.48],[-180.31,18.35],[-180.33,18.24],[-180.34,18.15],[-180.34,18.09],[-180.25,18],[-180.07,17.89],[-179.8,17.74],[-179.44,17.57],[-179.14,17.47],[-178.9,17.43],[-178.74,17.47],[-178.63,17.58],[-178.52,17.67],[-178.41,17.73],[-178.28,17.78],[-178.15,17.8],[-178.03,17.81],[-177.92,17.81],[-177.81,17.78],[-177.72,17.75],[-177.65,17.69],[-177.6,17.62],[-177.56,17.54],[-177.53,17.44],[-177.49,17.31],[-177.42,17.15],[-177.33,16.96],[-177.22,16.75],[-177.11,16.55],[-176.99,16.37],[-176.88,16.22],[-176.77,16.08],[-176.64,15.95],[-176.5,15.82],[-176.34,15.7],[-176.16,15.57],[-175.98,15.46],[-175.79,15.37],[-175.6,15.28],[-175.39,15.21],[-175.18,15.16],[-174.97,15.14],[-174.74,15.14],[-174.51,15.18],[-174.29,15.22],[-174.08,15.27],[-173.88,15.33],[-173.69,15.41],[-173.52,15.48],[-173.38,15.56],[-173.25,15.64],[-173.14,15.71],[-173.03,15.78],[-172.9,15.83],[-172.77,15.88],[-172.63,15.9],[-172.52,15.95],[-172.43,16],[-172.38,16.06],[-172.34,16.14],[-172.32,16.21],[-172.31,16.29],[-172.3,16.36],[-172.31,16.44],[-172.31,16.49],[-172.31,16.53],[-172.31,16.55],[-172.34,16.58],[-172.39,16.63],[-172.48,16.72],[-172.59,16.83],[-172.68,16.92],[-172.73,16.97],[-172.76,17],[-172.87,17.2],[-173.09,17.59],[-173.43,18.17],[-173.87,18.96],[-174.21,19.54],[-174.43,19.93],[-174.54,20.13],[-174.53,20.14],[-174.52,20.17],[-174.5,20.2],[-174.46,20.25],[-174.4,20.3],[-174.31,20.35],[-174.19,20.4],[-174.03,20.45],[-173.9,20.51],[-173.78,20.59],[-173.69,20.68],[-173.62,20.79],[-173.53,20.92],[-173.44,21.08]],el=[[-176.54,13.03],[-176.36,12.97],[-176.17,12.92],[-175.98,12.88],[-175.79,12.84],[-175.6,12.82],[-175.4,12.8],[-175.21,12.79],[-175.01,12.79],[-174.81,12.8],[-174.61,12.81],[-174.42,12.83],[-174.22,12.86],[-174.03,12.9],[-173.83,12.95],[-173.64,13],[-173.45,13.05],[-173.26,13.12],[-173.07,13.18],[-172.88,13.26],[-172.69,13.33],[-172.5,13.41],[-172.31,13.5],[-172.13,13.58],[-171.94,13.68],[-171.76,13.78],[-171.58,13.88],[-171.41,13.99],[-171.24,14.11],[-171.07,14.24],[-170.92,14.38],[-170.77,14.53],[-170.63,14.69],[-170.51,14.85],[-170.39,15.03],[-170.29,15.21],[-170.2,15.4],[-170.12,15.6],[-170.06,15.8],[-170.01,16],[-169.98,16.21],[-169.95,16.43],[-169.94,16.64],[-169.95,16.86],[-169.97,17.08],[-170,17.3],[-170.05,17.51],[-170.1,17.73],[-170.16,17.93],[-170.23,18.14],[-170.29,18.33],[-170.36,18.52],[-170.41,18.7],[-170.46,18.88],[-170.5,19.05],[-170.52,19.21],[-170.55,19.38],[-170.56,19.54],[-170.56,19.69],[-170.56,19.85],[-170.55,20.01],[-170.53,20.16],[-170.51,20.32],[-170.49,20.48],[-170.46,20.65],[-170.43,20.81],[-170.4,20.98],[-170.38,21.15],[-170.35,21.32],[-170.33,21.5],[-170.32,21.67],[-170.31,21.85],[-170.31,22.03],[-170.31,22.21],[-170.33,22.39],[-170.35,22.57],[-170.38,22.75],[-170.41,22.93],[-170.46,23.11],[-170.51,23.28],[-170.57,23.45],[-170.64,23.63],[-170.71,23.79],[-170.79,23.96],[-170.88,24.12],[-170.97,24.28],[-171.07,24.44],[-171.18,24.59],[-171.29,24.73],[-171.41,24.88],[-171.53,25.02],[-171.66,25.15],[-171.8,25.28],[-171.94,25.4],[-172.08,25.52],[-172.23,25.63],[-172.38,25.73],[-172.54,25.83],[-172.7,25.92],[-172.86,26.01],[-173.03,26.09],[-173.2,26.17],[-173.37,26.24],[-173.54,26.3],[-173.71,26.36],[-173.89,26.41],[-174.07,26.45],[-174.25,26.49],[-174.43,26.51],[-174.61,26.53],[-174.79,26.54],[-174.97,26.54],[-175.16,26.53],[-175.34,26.51],[-175.52,26.49],[-175.69,26.45],[-175.87,26.41],[-176.04,26.36],[-176.21,26.31],[-176.38,26.26],[-176.54,26.2],[-176.7,26.15],[-176.86,26.1],[-177.02,26.05],[-177.17,26.01],[-177.33,25.98],[-177.48,25.95],[-177.64,25.94],[-177.8,25.93],[-177.96,25.93],[-178.13,25.94],[-178.31,25.96],[-178.49,25.99],[-178.67,26.02],[-178.87,26.06],[-179.07,26.1],[-179.27,26.14],[-179.48,26.17],[-179.7,26.2],[-179.91,26.21],[-180.13,26.22],[-180.35,26.21],[-180.56,26.19],[-180.77,26.16],[-180.98,26.12],[-181.19,26.07],[-181.4,26],[-181.59,25.92],[-181.79,25.83],[-181.98,25.73],[-182.16,25.62],[-182.33,25.5],[-182.5,25.37],[-182.65,25.23],[-182.8,25.08],[-182.94,24.92],[-183.07,24.75],[-183.19,24.58],[-183.3,24.39],[-183.4,24.21],[-183.49,24.02],[-183.56,23.82],[-183.63,23.62],[-183.68,23.41],[-183.73,23.21],[-183.76,23],[-183.78,22.78],[-183.79,22.57],[-183.78,22.36],[-183.77,22.15],[-183.74,21.94],[-183.71,21.73],[-183.66,21.52],[-183.6,21.31],[-183.53,21.11],[-183.46,20.92],[-183.38,20.73],[-183.29,20.54],[-183.21,20.36],[-183.12,20.18],[-183.03,20.01],[-182.94,19.84],[-182.86,19.68],[-182.78,19.52],[-182.7,19.36],[-182.63,19.2],[-182.57,19.05],[-182.51,18.9],[-182.45,18.75],[-182.4,18.6],[-182.35,18.45],[-182.31,18.3],[-182.27,18.15],[-182.22,17.99],[-182.18,17.84],[-182.14,17.69],[-182.09,17.54],[-182.04,17.39],[-181.98,17.24],[-181.92,17.09],[-181.85,16.94],[-181.78,16.8],[-181.7,16.66],[-181.61,16.53],[-181.51,16.4],[-181.41,16.27],[-181.3,16.15],[-181.19,16.03],[-181.08,15.92],[-180.96,15.82],[-180.83,15.71],[-180.71,15.62],[-180.58,15.52],[-180.45,15.43],[-180.32,15.34],[-180.19,15.26],[-180.05,15.17],[-179.92,15.09],[-179.79,15.01],[-179.65,14.93],[-179.52,14.85],[-179.39,14.76],[-179.26,14.68],[-179.13,14.59],[-178.99,14.5],[-178.86,14.41],[-178.73,14.32],[-178.59,14.22],[-178.46,14.12],[-178.32,14.02],[-178.17,13.92],[-178.03,13.82],[-177.88,13.71],[-177.73,13.61],[-177.57,13.52],[-177.41,13.42],[-177.24,13.33],[-177.07,13.25],[-176.9,13.17],[-176.72,13.1]],ol=[[-126.24,92.48],[-126.1,92.6],[-125.98,92.71],[-125.89,92.8],[-125.83,92.88],[-125.78,92.93],[-125.74,92.99],[-125.7,93.05],[-125.66,93.11],[-125.62,93.16],[-125.58,93.22],[-125.55,93.28],[-125.52,93.35],[-125.5,93.41],[-125.47,93.48],[-125.45,93.55],[-125.43,93.62],[-125.4,93.69],[-125.38,93.75],[-125.37,93.82],[-125.35,93.89],[-125.34,93.97],[-125.34,94.03],[-125.33,94.1],[-125.33,94.17],[-125.33,94.24],[-125.33,94.32],[-125.34,94.39],[-125.34,94.46],[-125.35,94.53],[-125.36,94.6],[-125.38,94.67],[-125.39,94.74],[-125.42,94.81],[-125.44,94.88],[-125.46,94.94],[-125.49,95.01],[-125.51,95.07],[-125.54,95.14],[-125.57,95.2],[-125.61,95.26],[-125.64,95.32],[-125.68,95.38],[-125.72,95.44],[-125.76,95.49],[-125.81,95.55],[-125.86,95.6],[-125.91,95.66],[-125.97,95.72],[-126.04,95.78],[-126.11,95.84],[-126.18,95.89],[-126.25,95.94],[-126.31,95.98],[-126.39,96.02],[-126.46,96.06],[-126.54,96.1],[-126.62,96.14],[-126.7,96.17],[-126.78,96.2],[-126.87,96.23],[-126.95,96.25],[-127.04,96.27],[-127.12,96.29],[-127.2,96.3],[-127.29,96.31],[-127.37,96.31],[-127.45,96.31],[-127.54,96.31],[-127.63,96.31],[-127.72,96.3],[-127.8,96.29],[-127.89,96.28],[-127.98,96.26],[-128.06,96.24],[-128.15,96.22],[-128.23,96.19],[-128.31,96.17],[-128.39,96.13],[-128.47,96.09],[-128.54,96.05],[-128.62,96.01],[-128.69,95.96],[-128.76,95.91],[-128.83,95.86],[-128.9,95.81],[-128.96,95.75],[-129.03,95.69],[-129.09,95.63],[-129.14,95.57],[-129.21,95.47],[-129.28,95.35],[-129.36,95.21],[-129.45,95.03],[-129.52,94.85],[-129.57,94.66],[-129.61,94.45],[-129.64,94.25],[-129.65,94.07],[-129.67,93.93],[-129.68,93.83],[-129.68,93.76],[-129.79,93.69],[-130.01,93.61],[-130.32,93.53],[-130.75,93.43],[-131.07,93.37],[-131.31,93.33],[-131.45,93.31],[-131.49,93.31],[-131.54,93.32],[-131.58,93.33],[-131.62,93.34],[-131.67,93.34],[-131.71,93.35],[-131.75,93.37],[-131.79,93.38],[-131.84,93.39],[-131.88,93.4],[-131.92,93.41],[-131.96,93.42],[-132,93.43],[-132.04,93.45],[-132.08,93.46],[-132.12,93.48],[-132.16,93.5],[-132.2,93.52],[-132.24,93.54],[-132.28,93.56],[-132.32,93.57],[-132.36,93.59],[-132.4,93.61],[-132.43,93.64],[-132.47,93.66],[-132.5,93.69],[-132.54,93.71],[-132.57,93.74],[-132.61,93.77],[-132.64,93.8],[-132.68,93.82],[-132.71,93.85],[-132.74,93.88],[-132.77,93.91],[-132.8,93.94],[-132.83,93.97],[-132.87,94],[-132.89,94.03],[-132.92,94.06],[-132.95,94.09],[-132.97,94.13],[-133,94.17],[-133.04,94.21],[-133.09,94.25],[-133.14,94.29],[-133.21,94.31],[-133.29,94.31],[-133.38,94.29],[-133.5,94.24],[-133.59,94.19],[-133.68,94.13],[-133.75,94.08],[-133.82,94.01],[-133.88,93.95],[-133.93,93.89],[-133.99,93.82],[-134.03,93.75],[-134.08,93.68],[-134.13,93.61],[-134.18,93.53],[-134.22,93.46],[-134.26,93.38],[-134.31,93.3],[-134.34,93.22],[-134.38,93.14],[-134.41,93.06],[-134.44,92.98],[-134.46,92.89],[-134.48,92.81],[-134.5,92.72],[-134.52,92.64],[-134.53,92.55],[-134.55,92.47],[-134.56,92.38],[-134.57,92.3],[-134.57,92.21],[-134.58,92.12],[-134.58,92.03],[-134.57,91.95],[-134.57,91.86],[-134.56,91.78],[-134.55,91.69],[-134.54,91.61],[-134.52,91.52],[-134.5,91.44],[-134.48,91.35],[-134.45,91.27],[-134.43,91.18],[-134.4,91.1],[-134.37,91.01],[-134.34,90.93],[-134.3,90.85],[-134.27,90.78],[-134.23,90.7],[-134.19,90.63],[-134.14,90.56],[-134.1,90.5],[-134.05,90.43],[-134,90.37],[-133.96,90.31],[-133.91,90.24],[-133.85,90.18],[-133.8,90.12],[-133.74,90.07],[-133.69,90.01],[-133.63,89.96],[-133.57,89.91],[-133.51,89.86],[-133.44,89.82],[-133.38,89.77],[-133.31,89.73],[-133.24,89.69],[-133.17,89.64],[-133.1,89.6],[-133.03,89.57],[-132.96,89.53],[-132.88,89.5],[-132.81,89.48],[-132.73,89.45],[-132.66,89.42],[-132.59,89.4],[-132.51,89.37],[-132.44,89.35],[-132.36,89.33],[-132.29,89.32],[-132.21,89.3],[-132.13,89.29],[-132.05,89.28],[-131.97,89.28],[-131.89,89.27],[-131.81,89.27],[-131.73,89.27],[-131.65,89.28],[-131.57,89.28],[-131.49,89.29],[-131.41,89.3],[-131.33,89.31],[-131.22,89.31],[-131.09,89.3],[-130.92,89.28],[-130.73,89.25],[-130.56,89.21],[-130.42,89.16],[-130.31,89.09],[-130.22,89],[-130.14,88.91],[-130.08,88.8],[-130.03,88.69],[-129.99,88.55],[-129.95,88.41],[-129.9,88.24],[-129.85,88.06],[-129.78,87.87],[-129.71,87.7],[-129.63,87.56],[-129.54,87.45],[-129.45,87.38],[-129.35,87.32],[-129.25,87.29],[-129.15,87.28],[-129.04,87.28],[-128.92,87.31],[-128.77,87.34],[-128.6,87.39],[-128.4,87.45],[-128.19,87.49],[-127.98,87.52],[-127.74,87.52],[-127.5,87.51],[-127.16,87.49],[-126.75,87.46],[-126.24,87.43],[-125.64,87.38],[-125.17,87.35],[-124.83,87.34],[-124.62,87.33],[-124.53,87.34],[-124.44,87.35],[-124.36,87.36],[-124.27,87.38],[-124.18,87.4],[-124.09,87.42],[-124.01,87.45],[-123.92,87.48],[-123.84,87.52],[-123.75,87.56],[-123.67,87.6],[-123.59,87.64],[-123.52,87.69],[-123.44,87.74],[-123.37,87.79],[-123.3,87.85],[-123.23,87.9],[-123.17,87.96],[-123.1,88.03],[-123.04,88.09],[-122.98,88.16],[-122.92,88.23],[-122.87,88.3],[-122.81,88.38],[-122.76,88.45],[-122.72,88.53],[-122.68,88.61],[-122.64,88.69],[-122.61,88.78],[-122.58,88.86],[-122.55,88.95],[-122.52,89.04],[-122.5,89.13],[-122.48,89.22],[-122.46,89.31],[-122.45,89.4],[-122.44,89.49],[-122.44,89.57],[-122.43,89.66],[-122.43,89.75],[-122.44,89.84],[-122.46,89.96],[-122.51,90.1],[-122.59,90.28],[-122.69,90.49],[-122.79,90.67],[-122.91,90.84],[-123.02,90.98],[-123.14,91.1],[-123.24,91.2],[-123.32,91.27],[-123.38,91.32],[-123.42,91.34],[-123.46,91.37],[-123.5,91.39],[-123.54,91.41],[-123.59,91.44],[-123.63,91.46],[-123.67,91.48],[-123.71,91.5],[-123.76,91.51],[-123.8,91.53],[-123.84,91.55],[-123.89,91.56],[-123.93,91.58],[-123.98,91.59],[-124.02,91.6],[-124.07,91.61],[-124.12,91.62],[-124.17,91.63],[-124.21,91.64],[-124.26,91.64],[-124.31,91.65],[-124.36,91.65],[-124.4,91.65],[-124.45,91.65],[-124.49,91.66],[-124.54,91.66],[-124.58,91.66],[-124.63,91.66],[-124.68,91.65],[-124.73,91.65],[-124.77,91.65],[-124.82,91.64],[-124.87,91.64],[-124.92,91.63],[-124.96,91.62],[-125.01,91.61],[-125.05,91.6],[-125.1,91.59],[-125.14,91.57],[-125.18,91.55],[-125.23,91.54],[-125.29,91.51],[-125.37,91.46],[-125.47,91.41],[-125.58,91.34],[-125.72,91.36],[-125.86,91.45],[-126.02,91.63],[-126.19,91.9],[-126.29,92.12],[-126.3,92.32]],br=[[-128.57,85.48],[-128.4,85.47],[-128.23,85.47],[-128.06,85.47],[-127.89,85.47],[-127.72,85.47],[-127.55,85.47],[-127.37,85.47],[-127.19,85.46],[-127.01,85.46],[-126.83,85.45],[-126.64,85.44],[-126.45,85.43],[-126.26,85.42],[-126.06,85.41],[-125.86,85.39],[-125.65,85.38],[-125.44,85.38],[-125.22,85.38],[-125,85.38],[-124.78,85.39],[-124.56,85.41],[-124.34,85.44],[-124.12,85.48],[-123.9,85.52],[-123.69,85.58],[-123.47,85.66],[-123.27,85.74],[-123.06,85.83],[-122.86,85.94],[-122.67,86.05],[-122.49,86.18],[-122.31,86.31],[-122.14,86.46],[-121.97,86.61],[-121.82,86.77],[-121.67,86.94],[-121.54,87.12],[-121.41,87.3],[-121.3,87.49],[-121.19,87.69],[-121.09,87.89],[-121.01,88.1],[-120.94,88.31],[-120.88,88.53],[-120.83,88.75],[-120.8,88.97],[-120.78,89.19],[-120.77,89.42],[-120.78,89.64],[-120.8,89.87],[-120.83,90.1],[-120.88,90.32],[-120.95,90.54],[-121.03,90.76],[-121.12,90.97],[-121.22,91.18],[-121.33,91.38],[-121.46,91.58],[-121.59,91.77],[-121.73,91.95],[-121.87,92.13],[-122.02,92.3],[-122.17,92.46],[-122.31,92.61],[-122.45,92.76],[-122.59,92.9],[-122.71,93.04],[-122.82,93.17],[-122.92,93.31],[-123.01,93.44],[-123.1,93.57],[-123.17,93.71],[-123.24,93.84],[-123.29,93.98],[-123.35,94.12],[-123.4,94.26],[-123.44,94.4],[-123.49,94.54],[-123.53,94.69],[-123.57,94.84],[-123.62,94.99],[-123.67,95.14],[-123.72,95.29],[-123.78,95.44],[-123.84,95.58],[-123.91,95.73],[-123.98,95.87],[-124.06,96.01],[-124.15,96.15],[-124.24,96.28],[-124.34,96.41],[-124.45,96.54],[-124.56,96.66],[-124.67,96.77],[-124.79,96.88],[-124.92,96.99],[-125.04,97.09],[-125.18,97.18],[-125.31,97.27],[-125.45,97.35],[-125.6,97.43],[-125.75,97.5],[-125.89,97.57],[-126.05,97.62],[-126.2,97.68],[-126.36,97.72],[-126.52,97.76],[-126.67,97.79],[-126.83,97.82],[-127,97.84],[-127.16,97.85],[-127.32,97.85],[-127.48,97.85],[-127.64,97.84],[-127.8,97.82],[-127.96,97.8],[-128.11,97.77],[-128.27,97.73],[-128.42,97.69],[-128.57,97.63],[-128.72,97.58],[-128.86,97.51],[-129,97.45],[-129.14,97.37],[-129.27,97.29],[-129.4,97.2],[-129.53,97.11],[-129.65,97.02],[-129.76,96.92],[-129.87,96.82],[-129.98,96.71],[-130.08,96.6],[-130.18,96.5],[-130.28,96.39],[-130.37,96.29],[-130.46,96.18],[-130.54,96.09],[-130.63,95.99],[-130.72,95.9],[-130.8,95.82],[-130.89,95.74],[-130.98,95.67],[-131.08,95.6],[-131.18,95.54],[-131.28,95.48],[-131.39,95.44],[-131.51,95.4],[-131.65,95.37],[-131.79,95.35],[-131.96,95.34],[-132.14,95.34],[-132.35,95.36],[-132.58,95.38],[-132.83,95.4],[-133.07,95.41],[-133.31,95.4],[-133.54,95.37],[-133.76,95.32],[-133.96,95.25],[-134.15,95.17],[-134.33,95.08],[-134.5,94.97],[-134.66,94.85],[-134.81,94.73],[-134.95,94.59],[-135.08,94.45],[-135.2,94.3],[-135.31,94.14],[-135.42,93.98],[-135.52,93.81],[-135.61,93.64],[-135.69,93.47],[-135.76,93.28],[-135.82,93.1],[-135.88,92.91],[-135.92,92.73],[-135.96,92.53],[-135.99,92.34],[-136,92.15],[-136.01,91.95],[-136.01,91.76],[-136,91.56],[-135.98,91.37],[-135.96,91.18],[-135.92,90.99],[-135.87,90.8],[-135.82,90.61],[-135.76,90.43],[-135.68,90.25],[-135.61,90.07],[-135.52,89.89],[-135.43,89.73],[-135.32,89.56],[-135.22,89.4],[-135.1,89.25],[-134.98,89.1],[-134.85,88.96],[-134.71,88.82],[-134.57,88.69],[-134.43,88.57],[-134.28,88.45],[-134.13,88.35],[-133.97,88.24],[-133.81,88.15],[-133.65,88.06],[-133.48,87.97],[-133.32,87.9],[-133.16,87.82],[-133,87.75],[-132.84,87.68],[-132.69,87.62],[-132.54,87.55],[-132.39,87.48],[-132.25,87.41],[-132.11,87.34],[-131.98,87.26],[-131.85,87.18],[-131.73,87.09],[-131.61,87],[-131.49,86.9],[-131.37,86.8],[-131.25,86.7],[-131.13,86.59],[-131.01,86.48],[-130.88,86.37],[-130.76,86.26],[-130.62,86.16],[-130.49,86.06],[-130.35,85.96],[-130.2,85.88],[-130.05,85.8],[-129.9,85.73],[-129.74,85.67],[-129.58,85.62],[-129.41,85.57],[-129.25,85.54],[-129.08,85.51],[-128.91,85.5],[-128.74,85.48]],sl=tl;function Ic(e){const[o,t,n,s]=sc(e);return(a,c,l=0)=>{if(a<o-l||a>n+l||c<t-l||c>s+l)return!1;if(je(a,c,e))return!0;if(l>0){for(let p=0,h=e.length-1;p<e.length;h=p++)if(oc(a,c,...e[h],...e[p])<l)return!0}return!1}}function yr(e){const o=e.water,t=i1.area(o.map(([s,a])=>new De(s,a)));if(!Number.isFinite(t)||!t||o.some(([s,a],c)=>{const[l,p]=o[(c+1)%o.length],[h,d]=o[(c+2)%o.length];return l===s&&p===a||h===s&&d===a}))throw Error("Invalid water outline: "+e.id);const n=t<0?[...o].reverse():o;return{...e,water:n,wet:Ic(n),apron:Ic(e.deck)}}const sa=yr({id:"north",centre:[-176.66,20.09],water:sl,deck:el,depths:[1.78,.9],ladders:[[[-178.11,23.3],[-177.61,23.28],[-177.88,22.37]],[[-172.45,17.46],[-172,17.43],[-172.72,16.35]]],steps:{start:[-179.26,17.59],forward:[.44,.898]},rings:[[-181.36,16],[-170.94,16.86],[-178.35,24.68]]}),na=yr({id:"middle",centre:[-128.57,91.95],water:ol,deck:br,depths:[1.78,.9],ladders:[[[-134.86,92.71],[-134.94,92.21],[-134.17,92.55]]],steps:{start:[-125.17,87.38],forward:[.25,.968],bend:[-124.56,89.45]},showers:[[-121.7,90.21],[-121.7,90.59]],drains:[[-136.5,93]],covers:[[-135.1,93.7]],rings:[[-121.37,89.15],[-135.77,95.35]]}),nl=sa.wet,al=na.wet;function La(e,o){return sa.apron(e,o)||na.apron(e,o)}function Mr(e){function o(n,s){e.beginPath();for(const[a,c]of n)e.lineTo(a,c);e.closePath(),e.fillStyle=s,e.fill()}function t(n,s){e.strokeStyle=s,e.lineWidth=n,e.stroke()}return{draw:o,edge:t}}function cl(e,{deck:o,water:t}){e.save();const{draw:n,edge:s}=Mr(e);n(o,"#00ff00"),s(.08,"rgba(0,255,115,0.29)"),n(t,"#ffff00"),s(.055,"#00ff00"),e.globalCompositeOperation="lighter";for(let a=0;a<8;a++)s(.72+a*.03,"#00000e");e.restore()}let ga;const zr=`
uniform sampler2D uPoolPlan;
vec3 readPool(vec2 p, bool middle) {
  vec2 local = (p - (middle ? vec2(-141.0,80.0) : vec2(-189.0,8.0))) / 24.0;
  if (max(abs(local.x-0.5),abs(local.y-0.5)) >= 0.5) return vec3(0.0);
  return texture2D(uPoolPlan,vec2(local.x*0.5+(middle ? 0.5 : 0.0),local.y)).rgb;
}
`;function Sr(){if(ga)return ga;const e=document.createElement("canvas");e.width=2048,e.height=1024;const o=e.getContext("2d");o.fillStyle="black",o.fillRect(0,0,2048,1024);const t=1024/24,{draw:n,edge:s}=Mr(o);for(const[c,l,p,h]of[[0,-189,8,sa],[1024,-141,80,na]]){if(o.save(),o.beginPath(),o.rect(c,0,1024,1024),o.clip(),o.setTransform(t,0,0,t,c-l*t,-p*t),o.lineJoin="round",!c){const d=hc.surfaces.find(v=>v.id==="north-pool-lawn");n(d.outline,"#004000");for(const v of hc.surfaces)if(v.finish==="crazy-paving"){v.outline&&n(v.outline,"#400000");for(const f of v.lines??[]){o.beginPath();for(const[r,i]of f)o.lineTo(r,i);s(v.width,"#400000")}}}cl(o,h),o.restore()}const a=new K1(e);return a.flipY=!1,a.generateMipmaps=!1,a.minFilter=e1,ga=a,a}const[wa,Dc]=Xe.gateway.points,Hn=ee(Xe.lane.from,[Xe.lane.to[0]-Xe.lane.from[0],Xe.lane.to[1]-Xe.lane.from[1]]),Qn=ee(wa,[Dc[0]-wa[0],Dc[1]-wa[1]]),kr=-bt(Qn,Hn.ox,Hn.oz)[1]/(Qn.cx*Hn.ax+Qn.cz*Hn.az),We=ee(J(Hn,kr,0),[Qn.cx,Qn.cz]),Ft=ee(so.foot,[so.toward[0]-so.foot[0],so.toward[1]-so.foot[1]]),Kt=.6,eo=so.end,ro=so.risers,{foot:xa,toward:qc}=Uo.steps,f1=ee(xa,[qc[0]-xa[0],qc[1]-xa[1]]),Re=ee(_s.axis.origin,_s.axis.along),ic={id:"elena-south",name:"Calle Elena (south)",pts:[_s.axis.origin,[-136.86,84.98],[-137.76,89.43],[-133.41,99.07]],hw:.75,front:1.37,walk:[0,99],kind:1},Po=ee(ne.foot,[ne.toward[0]-ne.foot[0],ne.toward[1]-ne.foot[1]]),Pr=Q2(f1,Po),lc=15.8,Tn=[-154.45,99.4],U1=J(Po,lc,0),Me=ee(Tn,[U1[0]-Tn[0],U1[1]-Tn[1]]),vo=Math.hypot(U1[0]-Tn[0],U1[1]-Tn[1]),Ar={id:"eva-west",name:"Calle Eva",pts:[ic.pts[3],ne.foot,J(Po,3.45,0)],hw:1,front:1.8,walk:[0,99],kind:1},Tr={id:"miguel-inner",name:"Calle Miguel inner walk",pts:[[-168.53,75.51],[-163.6,83.7],Tn],hw:.85,front:2.3,walk:[0,99],kind:2},Do=[{id:"pool-link",name:"North pool path",pts:[[-168.6,19.7],[-164.75,18.93]],hw:.8,front:2.2,walk:[0,99],kind:1},{id:"elena-north",name:"Calle Elena",pts:[Xe.lane.from,Xe.lane.to],hw:.75,front:2,walk:[0,99],kind:1},{id:"cervantes",name:"Calle Miguel de Cervantes",pts:[[-133,45.55],[-142.06,50.89],[-154.127,58.085],[-158.44,60.66],[-162.75,63.22],[-186.03,77.1],[-192,80.7]],hw:.75,front:1.9,walk:[7.5,54.5],kind:1},ic,Tr,Ar],lt=ee(Ye.frame.origin,Ye.frame.along),po=Ye.frame.length,It=Ye.frame.halfWidth,it=Ye.level.rise,us=it+2.65,Vo=.087,a1=.94,en=.94,In=Ye.doors.map(e=>{const o=Math.max(e.along,Ye.level.rampLength+en+.26+e.width/2),t=e.width/2+.26+en/2;return{...e,along:o,bays:[o-t,o+t]}});function ja(e,o,t=0){return Math.abs(o)<=It+a1-t&&In.some(n=>n.side*o>0&&n.bays.some(s=>Math.abs(s-e)<en/2-t))}const g1=Fn.points.map(([e,o])=>bt(lt,e,o)),ze={a0:po,a1:(g1[0][0]+g1[1][0])/2,hw:Math.abs(g1[0][1]-g1[1][1])/2},rl={a0:-1.6},Be={a0:ze.a1,a1:ze.a1+5,hw:1.7,path:.95},Ie=ee([-170.75,68.45],[.3,.954]),Io=1.15,co=7.4,ue=1.45,Go=Kt+2.85,Fa=[-176.66,20.09],Ba=[-128.57,91.95],il=-.16,Ot={x0:-185,x1:-168.3,z0:10.6,z1:29.4},no=[{id:"walk-apron",f:lt,a0:rl.a0,a1:.02,c0:-It,c1:It,kind:1,y:0},{id:"walkway",f:lt,a0:0,a1:po,c0:-It,c1:It,kind:2,y:it},{id:"walk-court",f:lt,a0:ze.a0,a1:ze.a1,c0:-ze.hw,c1:ze.hw,kind:2,y:it},{id:"miguel",f:Ie,a0:0,a1:co,c0:-ue,c1:ue,kind:2,y:Kt},{id:"junction",f:ee([-145.08,52.69],[.5034,.864]),a0:-1.6,a1:1.6,c0:-1.6,c1:1.6,kind:1,y:0},{id:"walk-garden",f:lt,a0:Be.a0,a1:Be.a1-.5,c0:-.95,c1:Be.path,kind:1,y:it},{id:"miguel-return",f:Me,a0:-.25,a1:vo,c0:-1.27,c1:1.27,kind:2,y:Kt}];function ll(e,o){if(e<0)return 0;const{rampAcross:t,rampLength:n,risers:s}=Ye.level;return o>t[0]?Math.min(1,e/n)*it:it*s.filter(a=>e>=a).length/s.length}function hl(e,o){return e<0?0:e>=ne.end?.5+(Kt-.5)*Math.min(1,(e-ne.end)/(lc-ne.end)):o>=ne.across[0]&&o<=ne.across[1]?.5*ne.risers.filter(t=>e>=t).length/ne.risers.length:.5*e/ne.end}function Er(e,o){const t=Qi(e,o);if(t!==void 0)return t;const n=Li(e,o);if(n!==void 0)return n;const s=n2(e,o);if(s!==void 0)return s;const a=K2(e,o);if(a!==void 0)return a;const[c,l]=bt(lt,e,o);if(c>=0&&c<=po&&Math.abs(l)<=It)return ll(c,l);if(ja(c,l))return it+Vo;if(c>po&&c<=ze.a1&&Math.abs(l)<=ze.hw||c>ze.a1&&c<=Be.a1+.3&&Math.abs(l)<=Be.hw+.3)return it;const[p,h]=bt(f1,e,o);if(p>=0&&p<=Uo.steps.end&&Math.abs(h)<=Uo.steps.width/2)return ls*Uo.steps.risers.filter(m=>p>=m).length/Uo.steps.count;const d=Pr.height(e,o);if(d!==void 0)return d;const[v,f]=bt(Ft,e,o);if(v>0&&Math.abs(f)<2.2)return v>=eo?Kt:f>=so.across[0]?Kt*ro.filter(m=>v>=m).length/ro.length:Kt*v/eo;const[r,i]=bt(Po,e,o);if(r>=0&&r<lc+1.1&&Math.abs(i)<1.1)return hl(r,i);const[u,w]=bt(Me,e,o);if(u>-.5&&u<=vo&&Math.abs(w)<1.4)return Kt;const[b,g]=bt(Ie,e,o);return b>-1&&b<co+1&&Math.abs(g)<2||qs(Tr,e,o).d<2?Kt:0}function qs(e,o,t){let n={d:1/0,s:0,side:0},s=0;for(let a=0;a+1<e.pts.length;a++){const c=e.pts[a],l=e.pts[a+1],p=l[0]-c[0],h=l[1]-c[1],d=Math.hypot(p,h);let v=((o-c[0])*p+(t-c[1])*h)/(d*d);v=Math.max(0,Math.min(1,v));const f=c[0]+p*v,r=c[1]+h*v,i=Math.hypot(o-f,t-r);i<n.d&&(n={d:i,s:s+v*d,side:Math.sign(p*(t-c[1])-h*(o-c[0]))}),s+=d}return n}function uo(e,o,t,n=0){const[s,a]=bt(e.f,o,t);return s>=e.a0-n&&s<=e.a1+n&&a>=e.c0-n&&a<=e.c1+n}function ve(e,o,t,n,s){return[J(e,o,n),J(e,t,n),J(e,t,s),J(e,o,s)]}function fl(e,o){const t=[];for(let n=0;n+1<e.pts.length;n++){const s=e.pts[n],a=e.pts[n+1],c=a[0]-s[0],l=a[1]-s[1],p=Math.hypot(c,l),h=c/p,d=l/p,v=-d*o,f=h*o,r=.02;if(t.push([[s[0]-h*r+v,s[1]-d*r+f],[a[0]+h*r+v,a[1]+d*r+f],[a[0]+h*r-v,a[1]+d*r-f],[s[0]-h*r-v,s[1]-d*r-f]]),n>0){const i=[];for(let u=0;u<16;u++){const w=u/16*Math.PI*2;i.push([s[0]+Math.cos(w)*o,s[1]+Math.sin(w)*o])}t.push(i)}}return t}function Ze(e,o,t,n){const s=o.map(([a,c,l])=>[a,n??c-t,l]);if(s.some((a,c)=>!(a[1]<o[c][1])))throw Error("Slab needs positive thickness");e.quad(...o),e.quad(s[3],s[2],s[1],s[0]);for(let a=0;a<4;a++){const c=(a+1)%4;e.quad(s[a],s[c],o[c],o[a])}}function Dn(e,o){if(o.length<2)throw Error("Sweep needs at least two sections");const t=o.length-1;for(let v=1;v<=t;v++){const f=o[v-1],r=o[v];for(let i=0;i<4;i++){const u=(i+1)%4;e.quad(f[i],f[u],r[u],r[i])}}const[n,s,a,c]=o[0];e.quad(c,a,s,n);const[l,p,h,d]=o[t];e.quad(l,p,h,d)}function c1(e,o){Dn(e,o.map(({left:t,right:n,base:s,top:a})=>{if(!(a>s)||t[0]===n[0]&&t[1]===n[1])throw Error("Wall needs positive height and width");return[[t[0],s,t[1]],[t[0],a,t[1]],[n[0],a,n[1]],[n[0],s,n[1]]]}))}function Na(e,o,t,n,s,a=[]){if(!(n>t))throw Error("Wall needs positive thickness");const c=[s,...a].map((v,f)=>{const r=v[0],i=v.at(-1);i&&r[0]===i[0]&&r[1]===i[1]&&(v=v.slice(0,-1));const u=ko(v);if(!u)throw Error("Empty wall contour");return u>0==(f===0)?v:[...v].reverse()}),l=([v,f],r)=>{const[i,u]=J(o,v,r);return[i,f,u]},p=c.map(v=>v.map(([f,r])=>new De(f,r))),h=i1.triangulateShape(p[0],p.slice(1)),d=c.flat();for(const v of[-1,1]){const f=e.vertexCount,r=[o.cx*v,0,o.cz*v];for(const i of d)e.vertex(l(i,v<0?t:n),r,...i);for(const[i,u,w]of h)v>0?e.tri(f+i,f+u,f+w):e.tri(f+i,f+w,f+u)}for(const v of c)v.forEach((f,r)=>{const i=v[(r+1)%v.length];e.quad(l(f,t),l(i,t),l(i,n),l(f,n))})}const dl=()=>At({key:"eva-mat",surface:`
PS pilotSurface(vec3 wp,vec2 uv,vec3 n){
  PS s=newPS();
  float fw=pfwidth(uv);
  vec2 d=abs(fract(uv/.018)-.5);
  float studs=(1.-smoothstep(.26,.43,max(d.x,d.y)))*(1.-smoothstep(.005,.014,fw))*step(.55,n.y);
  float dust=fbm2(uv*7.);
  float grain=vnoise2(uv*132.);
  s.albedo=mix(vec3(.222,.052,.045),vec3(.46,.157,.12),dust)*(.72+.42*studs+.24*grain);
  s.height=.0016*studs+.00035*grain;
  s.rough=.88-.15*studs;
  return s;
}`}),ul=()=>At({key:"eva-cover",surface:`
PS pilotSurface(vec3 wp,vec2 uv,vec3 n){
  PS s=newPS();
  float r=length(uv);
  float fw=pfwidth(uv);
  vec2 d=abs(fract(uv/.017)-.5);
  float bars=smoothstep(.32,.46,max(d.x,d.y));
  float rings=smoothstep(.55,.86,cos(r*420.));
  float rim=smoothstep(.167,.171,r);
  float relief=mix(rings,bars,smoothstep(.071,.076,r)*(1.-rim));
  relief=mix(relief,.35,smoothstep(.005,.016,fw))*step(.7,n.y);
  float oxide=fbm2(uv*29.);
  s.albedo=mix(vec3(.105,.042,.03),vec3(.36,.18,.105),oxide)*(.6+.82*relief);
  s.height=.0017*relief+.0006*oxide;
  s.rough=.85-.34*relief;
  return s;
}`});function Cr(e,o,t){const n=nt(2708),s=e(At({key:"eva-leaf",params:{side:qo},translucency:!0,surface:`
PS pilotSurface(vec3 wp,vec2 uv,vec3 n){
  PS s=newPS();
  float f=vPSeed;
  vec3 col=mix(vec3(.019,.063,.009),vec3(.155,.283,.046),fract(f));
  if(f>1.)col=mix(vec3(.54,.009,.123),vec3(.94,.075,.39),fract(f));
  if(f>2.)col=vec3(.93,.83,.62);
  s.albedo=col*(.65+.37*uv.y+.12*vnoise2(wp.xz*175.));
  s.trans=.32;s.rough=.61;
  s.height=.0005*(1.-smoothstep(.0,.08,abs(uv.x-.5)));
  return s;
}`})),a=e(o.bark),c=new e0(0,1,0),l=x=>x.toArray();function p(x,k,E,I=E*.65){I=Math.max(I,.0035);const D=k.clone().sub(x).normalize(),T=D.clone().cross(Math.abs(D.y)>.96?new e0(1,0,0):c).normalize(),A=D.clone().cross(T),C=E>.036?8:3;let G=x.clone().addScaledVector(T,E),W=k.clone().addScaledVector(T,I);for(let q=1;q<=C;q++){const _=Math.PI*2*q/C,j=T.clone().multiplyScalar(Math.cos(_)).addScaledVector(A,Math.sin(_)),F=x.clone().addScaledVector(j,E),B=k.clone().addScaledVector(j,I);a.quad(l(G),l(F),l(B),l(W)),E>.024&&(a.quad(l(x),l(F),l(F),l(G)),a.quad(l(k),l(W),l(W),l(B))),G=F,W=B}}function h(x,k,E,I,D,T=0,A=n,C=1){if(E<.001)return;const G=Math.cos(k),W=Math.sin(k),q=x.clone().add(new e0(G*E,I,W*E*C)),_=x.clone().lerp(q,.49);_.y+=E*.21,s.seed=T+A();for(const j of[-1,1]){const F=_.clone().add(new e0(W*D*j,-D*.38,-G*D*j*C)),B=x.clone().lerp(q,.81).add(new e0(W*D*j*.66,E*.08,-G*D*j*C*.66));s.quadUV(l(x),l(F),l(B),l(q),[.5,0],[.5+j*.5,.48],[.5+j*.33,.81],[.5,1])}}function d(x,k,E,I=0,D=1){const T=n()*6;for(let A=0;A<E;A++){const C=k*(.51+.6*n());h(x,T+A*2.4,C,C*(n()*1.9-.96),C*(I?.43:.24),I,n,D)}}function v(x,k,E,I,D=0){const T=a.idx.length,A=s.idx.length;for(let C=0;C<I*(.55+t*.45);C++){const G=C*2.4,W=E*Math.sqrt(n()),q=x.clone().add(new e0(Math.cos(G)*W,k*(.5+n()*.51),Math.sin(G)*W));p(x,q,.009,.003);for(let _=1;_<=3;_++)d(x.clone().lerp(q,_/3),.089+E*.13,6);D&&n()<.23&&d(q,.048,7,D)}x.x>Cn-E-.12&&x.x<ms[1]+E+.12&&x.z>1&&(a.idx.length=T,s.idx.length=A)}for(const[x,k]of[[.17,5.8],[7.21,18.76],[20.66,24.06]]){for(let E=x;E<k;E+=.14)v(new e0(E,pe(E)+.05,1.31),.35+n()*.059,.137,9);for(let E=x+.51;E<k;E+=1.26+n()*.75)v(new e0(E,pe(E)+.05,2.1+n()*.49),.4+n()*.48,.31,18,1)}for(const[x,k]of[[16.42,20.64],[23.73,29.43],[32.12,34.13]])for(let E=x;E<k;E+=.26)v(new e0(E,x>32?.66:pe(x)+.26,x>32?-2.067:-1.26),.46+n()*.36,.17,14,n()<.5?2:1);function f(x,k,E,I,D){const T=x.clone().add(new e0(Math.cos(k)*E,E*(.31+n()),Math.sin(k)*E));if(x.x<22?(I===3&&(T.y+=.76*E),T.z=Math.max(-1.24,Math.min(T.y<2.98?-.99:.72,T.z))):T.z=Math.max(-3.19,Math.min(-2.28,T.z)),D>.035){const A=x.clone().lerp(T,.43);A.y-=.09*E,A.x+=.11*E*Math.sin(k),p(x,A,D,D*.83),p(A,T,D*.83,D*.64)}else p(x,T,D,D*.64);if(I)for(let A=0;A<3;A++)f(T,k+A*2.1+n(),E*.66,I-1,D*.56);else{const A=x.x<22?.315:.263;for(let C=0;C<4;C++)d(x.clone().lerp(T,.25*(C+1)),A,9)}}const r=new e0(31.47,.82,-3.05),i=e(o.pot);for(let x=0;x<20;x++){const k=(E,I,D)=>[r.x+Math.cos(E*Math.PI/10)*I,D,r.z+Math.sin(E*Math.PI/10)*I];i.quad(k(x,.18,.82),k(x,.265,1.24),k(x+1,.265,1.24),k(x+1,.18,.82)),i.quad(k(x,.27,1.19),k(x,.27,1.26),k(x+1,.27,1.26),k(x+1,.27,1.19)),e(o.soil).quad(k(x,0,1.24),k(x+1,.27,1.24),k(x+1,.27,1.24),k(x,.27,1.24))}const u=new e0(31.31,2.14,-2.91);p(r,u,.042);for(let x=0;x<8;x++)f(u,x*2.4,.23+.03*x,1,.018);v(new e0(31.47,1.21,-3.05),.32,.21,14);const w=new e0(17.34,.87,-1.31),b=new e0(17.04,2.73,-1.03),g=new e0(17.37,1.63,-1.26),m=[[w,.135],[w.clone().lerp(g,.68),.111],[g,.11],[g.clone().lerp(b,.22),.099],[b,.078]];for(let x=0;x<12;x++){let k=function(E,I){const[D,T]=m[E],A=I*Math.PI/6;return l(D.clone().add(new e0(Math.cos(A)*T,0,Math.sin(A)*T)))};for(let E=1;E<m.length;E++)a.quad(k(E-1,x),k(E,x),k(E,x+1),k(E-1,x+1));a.quad(l(b),k(4,x+1),k(4,x+1),k(4,x))}for(const x of[-1,1]){const k=g.clone().lerp(b,x<0?.39:.68),E=k.clone().add(new e0(x*.24,.32,.055)),I=E.clone().add(new e0(x*.46,.43,.19));p(k,E,.069,.054),p(E,I,.057,.039),f(I,x<0?2.7:.31,.58,2,.039)}for(let x=0;x<12;x++)f(b,x*2.4,.32+n()*.2,2,.028);for(let x=0;x<6;x++)f(b,x*1.04,.73+n()*.36,3,.081);for(let x=0;x<5;x++){const k=new e0(8.97+n()*.77,.83,-2.98+n()*.5),E=k.clone().add(new e0(n()*.48-.24,1.1+n(),n()*.54-.27));p(k,E,.094,.063);for(let I=0;I<9;I++){const D=.5+x*.82+I*Math.PI+.24*n(),T=E.clone().add(new e0(Math.cos(D)*n()*.83,.32+n()*.76,Math.sin(D)*n()*.87));p(E,T,.03,.015);const A=.29+n()*.73,C=.53+n()*.91,G=.213+n()*.14;s.seed=.18+n()*.77;const W=Math.cos(D),q=Math.sin(D);for(const _ of[-1,1]){let j=T,F=T.clone().add(new e0(q*.005*_,0,-W*.005*_));for(let B=1;B<=9;B++){const U=B/9,t0=G*Math.pow(Math.sin(Math.PI*U),.56),O=.24*Math.sin(U*Math.PI),o0=T.clone().add(new e0(W*A*U,C*U+O,q*A*U)),i0=o0.clone().add(new e0(q*t0*_,-t0*(.35+.27*Math.sin(U*11+x)),-W*t0*_)),z0=(B-1)/9;if(B===1||B===9||(I+3*x+B*2+_)%13!==0)s.quadUV(l(j),l(o0),l(i0),l(F),[.5,z0],[.5,U],[.5+.5*_,U],[.5+.5*_,z0]);else{const h0=F.clone().lerp(i0,.8);s.quadUV(l(j),l(o0),l(h0),l(F),[.5,z0],[.5,U],[.5+.5*_,U],[.5+.5*_,z0])}j=o0,F=i0}}}}const y=nt(2706);function M(x){let k=x;const E=3+Math.floor(y()*5);for(let I=0;I<E;I++){const D=k.clone().add(new e0(y()*.13-.065,-.108,-.027));p(k,D,.008,.006);for(let T=0;T<6;T++){const A=.086+y()*.105;h(D,T*2.4+I,A,A*(y()-.72),A*.32,0,y)}k=D}}function P(x,k,E,I,D=1){const T=(C,G,W,q=0)=>d(C,G,W,q,D),A=x.clone().lerp(k,.68);x.x>33&&A.set(34.25,2.98,-2.12),A.x-=.16,p(x,A,.032),p(A,k,.024);for(let C=0;C<6;C++){const G=.28+.12*C,W=x.clone().lerp(A,G),q=C%2?1:-1,_=W.clone().add(new e0((.09+n()*.21)*q,.21+n()*.19,(x.z>0?-.06:.06)*D));for(let j=1;j<=3;j++){const F=W.clone().lerp(_,j/4),B=F.clone().add(new e0(q*(.06+.17*n()),n()*.29-.095,(x.z>0?-1:1)*.085*D));p(F,B,.005,.002),T(B,.165,6),I&&C>2&&n()<.42&&T(B,.065,6,I)}p(W,_,.009),T(_,.177,9),T(W,.126,6)}for(const C of[-1,1]){let G=k;for(let W=1;W<=12;W++){const q=k.clone().addScaledVector(E,W*C/12);q.y+=.13*Math.sin(W*.75)+.16*Math.sin(W*.49+x.x)-.095*n(),p(G,q,.014),q.z>3&&q.x>7.45&&q.x<14.2&&W%2===0&&M(q);for(let _=0;_<6;_++){const j=q.clone().add(new e0(n()*.38-.19,n()*.66-.36,(n()*.36-.18)*D));p(q,j,.004),T(j,.194,8),T(q.clone().lerp(j,.49),.154,5),I&&n()<.71&&T(j,.099,9,I)}G=q}}}for(const[x,k,E]of[[3.56,3.36,1],[8.46,3.32,2],[12.35,3.32,1],[16.63,4.37,0],[22,4.33,1]])P(new e0(x,pe(x),k),new e0(x,pe(x)+2.06,k-.04),new e0(x===16.63?1.34:x===22?1.02:1.81,0,0),E);P(new e0(27.6,.94,.94),new e0(27.6,2.78,.935),new e0(.78,0,0),1,.165),P(new e0(28.87,.86,-1.22),new e0(28.68,3.68,-1.19),new e0(1.49,0,0),1),P(new e0(33.73,.66,-2.05),new e0(34.33,3.38,-.89),new e0(0,0,1.32),1),P(new e0(11.27,.77,-5.43),new e0(11.24,2.67,-4.58),new e0(0,0,1.68),1),P(new e0(24.05,.63,1.69),new e0(24.09,2.74,2.16),new e0(0,0,.94),1);for(let x=32.2;x<34.1;x+=.13){const k=new e0(x,.68,-2.03);for(let E=0;E<13;E++)h(k,E*2.4,.18+n()*.21,.08+n()*.36,.019)}for(let x=16.58;x<20.63;x+=.3){const k=new e0(x,pe(16.3)+.295,-1.13);for(let E=0;E<9;E++)h(k,E*2.4,.088+n()*.15,.15+n()*.21,.012)}for(const x of[18.52,20.86]){const k=new e0(x,.65,4.1);p(k,k.clone().addScaledVector(c,2.54),.048);for(let E=0;E<10;E++)v(k.clone().addScaledVector(c,.236*E),.36,E>7?.12:.23,13)}const z=new e0(17.86,3.17,3.82);p(new e0(18,.65,3.82),z,.103,.082);for(let x=0;x<14;x++){const k=x*2.4,E=Math.cos(k),I=Math.sin(k);let D=z;for(let T=1;T<=17;T++){const A=T/17,C=z.clone().add(new e0(E*A*1.43,2.37*A-(1.1+x*.128)*A*A,I*A*1.43));p(D,C,.013*(1-A*.8));for(const G of[-1,1])h(C,k+G*1.24,.38*Math.sin(Math.PI*A)+.04,-.215*A,.032);D=C}}for(const x of[16.61,16.93,17.77,18.12,18.51,18.96,19.41,19.86,20.37])v(new e0(x,pe(16.3)+.28,-1.25),.57+n()*.32,.146,18);for(const x of[5.81,7.19,18.76,20.64])for(let k=0;k<5;k++)v(new e0(x,pe(x)+.05,1.47+k*.125),.25+n()*.13,.092,7)}const pl=`
  if (elena) {
    float radius = length(vec2(lp.x - 8.25, abs(lp.y) - 1.0));
    float shade = 0.7 * (1.0 - smoothstep(0.18,0.55,radius));
    shade += 0.43 * smoothstep(8.4,9.8,lp.x) * smoothstep(0.32,0.93,abs(lp.y));
    // IMG_2537. The low step admits more light than a full-height wall.
    // The contact term in common.ts already shadows this narrow strip.
    float landing = elenaHall ? smoothstep(1.51,1.68,lp.x)*(1.-smoothstep(5.22,5.39,lp.x)) : 0.;
    shade += mix(.24,.065,landing)*smoothstep(1.42,1.65,abs(lp.y));
    if (elenaHall) {
      // Tight contact cores under the two large pots and four beds.
      vec2 pair = lp.y < 0.0 ? vec2(9.55,11.15) : vec2(10.08,11.55);
      vec2 d = abs(pair - lp.x);
      float small = length(max(vec2(min(d.x,d.y),abs(abs(lp.y)-.93))-vec2(.339,.198),vec2(0.)));
      shade += 0.23 * (1.0 - smoothstep(0.135,0.24,radius));
      shade += 0.25 * (1.0 - smoothstep(0.0,0.09,small));
      shade += mix(.25,.075,landing)*smoothstep(1.57,1.65,abs(lp.y));
      shade = min(0.94,shade);
    }
    c *= 1.0 - shade;
    glaze *= 1.0 - shade;
    if (glaze > 0.0) {
      vec3 ray = reflect(normalize(wp - cameraPosition), vec3(0,1,0));
      vec2 axis = uCoverA[0].zw;
      float da = dot(ray.xz,axis);
      float dc = dot(ray.xz,vec2(-axis.y,axis.x));
      // A ray beyond its portal contributes nothing. Negative travel
      // can otherwise collapse the blur radius to zero in the court.
      float dist = max(0.0, da > 0.0 ? 8.8 - lp.x : lp.x) / max(0.01, abs(da));
      float off = lp.y + dc * dist;
      float blur = 0.4 + rough * dist;
      float light = exp(-off*off/(blur*blur)) * (1.0 - smoothstep(1.8,3.0+blur,ray.y*dist));
      vec3 reflection = vec3(0.78,0.89,1.02) * light;
      if (elenaHall) {
        // Narrow sky between the shrubs. A softer, warm band comes from
        // the sunlit plaster flanking it. The wear field breaks up both.
        float width = 0.31 + min(rough,0.42) * 0.26 * dist;
        // The pale arch cuts off the blue core above the springing line.
        // Across the opening the cooler sky gives way to sunlit stucco.
        float lateral = off / width;
        float sky = exp(-lateral*lateral) * (1.0 - smoothstep(1.88,2.85+width,ray.y*dist));
        float sun = 1.0 - 0.55 * uSkyWarm;
        vec3 skyTint = mix(vec3(0.61,0.83,1.16),vec3(1.0,0.84,0.61),uSkyWarm);
        vec3 tint = mix(skyTint,vec3(1.04,0.9,0.67),smoothstep(-0.38,0.76,lateral));
        float intensity = da > 0.0 ? 10.8 : 3.0;
        reflection = sun * (vec3(1.0,0.84,0.64) * light * 0.42 + tint * sky * intensity);
      }
      s.emissive += reflection * glaze * smoothstep(0.0,0.75,abs(da)) * smoothstep(0.0,1.0,dist);
    }
  }
`,[ml,w1]=Pn,vl=`
  vec2 offsetMP=wp.xz-vec2(${tt(ys.ox)},${tt(ys.oz)});
  vec2 mp=vec2(dot(offsetMP,vec2(${tt(ys.ax)},${tt(ys.az)})),
               dot(offsetMP,vec2(${tt(ys.cx)},${tt(ys.cz)})));
  if (wp.y<.01 && abs(mp.y)<2.6) {
    if(mp.x>=${tt(bn.paving.along[0])} && mp.x<${tt(Pn[0].a)} &&
       mp.y>=${tt(bn.paving.across[0])} && mp.y<=${tt(bn.paving.across[1])}){
      c=brokenStone(p,g_fw,rough,h);
      glaze=0.;
    }
    vec2 bounds=vec2(1.,-1.);
    ${Pn.map(({a:e,b:o,l:t,r:n,t:s,s:a})=>`
    if(mp.x>=${tt(e)} && mp.x<${tt(o)}) bounds=mix(vec2(${tt(t)},${tt(s)}),vec2(${tt(n)},${tt(a)}),(mp.x-${tt(e)})/${tt(o-e)});`).join("")}
    bool apron=mp.x>=${tt(ma.along[0])} && mp.x<${tt(ma.along[1])} && mp.y<${tt(ma.across[1])};
    if(mp.y>=bounds.x && (mp.y<=bounds.y || apron)){
      float pitch=${tt(Ga.tilePitch)};
      // Cut the edge tile at the coping return. Bring the grid into
      // alignment over the next section without a jump mid-row.
      float right=bounds.y;
      if(mp.x>=${tt(w1.a)} && mp.x<${tt(w1.b)})
        right=mix(${tt(ml.s)},right,smoothstep(${tt(w1.a)},${tt(w1.b)},mp.x));
      vec2 tile=vec2((mp.y-bounds.x)*${tt(Ga.columns)}*pitch/(right-bounds.x),mp.x-${tt(Pn[0].a)});
      c=terracottaTile(tile,pitch,7.,rough,h)*vec3(1.,1.12,1.22);
      float edge=tileLattice(tile,vec2(pitch),0.).edge;
      float joint=1.-smoothstep(.008,.016+g_fw,edge);
      c=mix(c,vec3(.41,.37,.34)*(.85+.3*vnoise2(p*54.)),joint);
      glaze=0.;
    }
  }`,gl=new io(lt.ox,lt.oz,lt.ax,lt.az),Ir=`
vec2 wallUV(vec3 wp, vec3 wn){ return abs(wn.y) > 0.7 ? wp.xz : vec2(dot(wp.xz, normalize(vec2(-wn.z, wn.x) + 1e-5)), wp.y); }
`;function _c(e=new xt(1,1,1),o="stucco"){return At({key:o,uniforms:{uTint:{value:e},uWalkF:{value:gl},uStains:jt.uStains},surface:Ir+`
uniform vec3 uTint;
uniform vec4 uWalkF;
uniform vec4 uStains[24];
float stuccoFloor(vec3 wp){
  // the walkway, its court and the garden passage stand on a 0.4 m platform; everything else on the street
  vec2 q = wp.xz - uWalkF.xy;
  float a = dot(q, uWalkF.zw);
  float c = dot(q, vec2(-uWalkF.w, uWalkF.z));
  return (a > -0.4 && a < 32.0 && abs(c) < 2.35) ? 0.4 : 0.0;
}
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  vec2 q = wallUV(wp, wn);
  float fw = pfwidth(q);
  float rMid = 1.0 - smoothstep(0.01, 0.025, fw);
  float rFine = 1.0 - smoothstep(0.003, 0.008, fw);
  float vert = step(abs(wn.y), 0.7);
  float yf = wp.y - stuccoFloor(wp);
  vec2 westRel=wp.xz-vec2(-194.62,82.22);
  vec2 westDir=normalize(vec2(.859,-.512));
  float ws=dot(westRel,westDir);
  float wo=dot(westRel,vec2(-westDir.y,westDir.x));
  // Include the whole terminal return, otherwise the floor datum jumps
  // halfway along its exposed west face.
  bool returnWall=ws>11.45 && ws<11.76 && ((wo>.78 && wo<3.31) || (wo< -1.85 && wo> -3.16));
  bool planterWall=ws>6.38 && ws<10.12 && wo< -.99 && wo> -2.4;
  bool westWall=returnWall || planterWall || (ws>11.45 && ws<25.66 && wo>.78 && wo<1.92);
  if(westWall) yf=wp.y-(planterWall ? mix(.95,.57,clamp((ws-6.4)/3.7,0.,1.)) : .59);
  // tonal blotches: old lime coats, patched and re-washed
  float big = fbm2(q * 0.33 + vPSeed * 17.0);
  float blot = fbm2(q * 0.9 + 3.7 + vPSeed * 5.0);
  float patchy = smoothstep(0.5, 0.62, fbm2(q * 0.55 + 3.1 + vPSeed * 3.0));
  vec3 base = vec3(0.9, 0.885, 0.855) * uTint;
  base *= 0.9 + 0.16 * big;
  base = mix(base, base * vec3(0.93, 0.9, 0.84), smoothstep(0.45, 0.75, blot) * 0.7);
  base = mix(base, base * 1.04, patchy * 0.7);
  // large repainted limewash patches: whole areas re-washed at different times, with soft brushed edges
  float rp1 = fbm2(q * 0.21 + vec2(vPSeed * 23.0, 1.7));
  float rp2 = fbm2(q * 0.27 + vec2(5.3, vPSeed * 19.0));
  float fresh = smoothstep(0.5, 0.55, rp1);
  float aged = smoothstep(0.56, 0.61, rp2) * (1.0 - fresh);
  base = mix(base, base * vec3(1.07, 1.06, 1.02), fresh * 0.9);
  base = mix(base, base * vec3(0.76, 0.7, 0.58), aged * 0.9);
  // trowel relief: overlapping fan-shaped strokes about a hand wide, read in raking light
  vec2 tq = vec2(q.x * 1.7 + sin(q.y * 2.1 + q.x * 0.7) * 0.35, q.y * 2.6 + sin(q.x * 1.9) * 0.3);
  float trowel = fbm2(tq + 2.0);
  float stroke = smoothstep(0.35, 0.75, fbm2(vec2(q.x * 3.2 + q.y * 1.1, q.y * 5.5 - q.x * 0.8) + 9.0));
  float mid = fbm2(q * 7.0 + 5.0);
  float fine = vnoise2(q * 48.0);
  // rising damp: a clearly visible darker band along the bottom ~30 cm with a wavy ochre tide line, mottled inside,
  // and a dark splash band right at the floor
  float footN = fbm2(vec2(q.x * 1.6, 0.0) + 9.0);
  float tideY = 0.22 + 0.1 * footN + 0.025 * sin(q.x * 3.7);
  float tw = max(fw * 1.5, 0.012);
  float foot = 1.0 - smoothstep(tideY - tw, tideY + tw, yf);
  float tide = (1.0 - smoothstep(0.0, 0.035 + tw, abs(yf - tideY))) * 0.7;
  if(westWall){ foot*=.15; tide*=.12; }
  // IMG_2197/2799. The solid wall opposite Elena has no sills. Its
  // repaired face spans ws 55.19–60.29. Feather onto both neighbours
  // while leaving the backing building and reverse face untouched.
  float southBed = vert * (1. - smoothstep(.02,.08,abs(wo-1.90)))
    * smoothstep(53.9,55.,ws) * (1. - smoothstep(60.4,61.18,ws))
    * (1. - smoothstep(1.85,1.97,wp.y));
  foot *= 1. - .68*southBed;
  tide *= 1. - .72*southBed;
  float footMott = 0.75 + 0.5 * fbm2(q * vec2(4.0, 9.0) + 2.0);
  base = mix(base, base * vec3(0.36, 0.3, 0.22) * footMott, foot * vert);
  base = mix(base, vec3(0.4, 0.3, 0.18), tide * 0.7 * vert);
  // a pale salt bloom just above the tide line: the contrast that makes the damp band read at a distance
  float salt = (1.0 - smoothstep(0.0, 0.035 + tw, abs(yf - tideY - 0.045))) * (0.6 + 0.4 * vnoise2(vec2(q.x * 6.0, 1.0)));
  base = mix(base, vec3(0.96, 0.95, 0.91) * uTint, salt * (westWall?.09:.45) * vert);
  float splash = (1.0 - smoothstep(0.0, 0.12, yf)) * vert;
  base = mix(base, base * vec3(0.55, 0.5, 0.43), splash * (westWall?.27:.7));
  // water-stain streaks running down from window sills and wall postboxes
  float stain = 0.0;
  if (vert > 0.5) {
    for (int i = 0; i < 24; i++) {
      vec4 st = uStains[i];
      if (st.w <= 0.0) continue;
      float dxz = length(wp.xz - st.xy);
      float below = st.z - wp.y;
      if (dxz > st.w + 0.35 || below < -0.02 || below > 1.6) continue;
      float across = 1.0 - smoothstep(st.w * 0.85, st.w + 0.16, dxz);
      float runs = smoothstep(0.25, 0.6, vnoise2(vec2(q.x * 10.0, st.x * 3.1))) * (0.6 + 0.4 * vnoise2(vec2(q.x * 40.0, q.y * 2.0)));
      runs = 0.4 + 0.6 * runs;
      float len = 0.75 + 1.0 * vnoise2(vec2(q.x * 7.0, st.z + 4.0));
      float fade = 1.0 - smoothstep(0.0, len, below);
      float head = (1.0 - smoothstep(0.0, 0.16, below)) * 0.6;
      stain = max(stain, (runs * fade + head) * across);
    }
    stain = clamp(stain, 0.0, 1.0);
    // rust-brown under iron (fixings, brackets, postbox), grey-ochre further down
    base = mix(base, base * mix(vec3(0.34, 0.26, 0.18), vec3(0.42, 0.24, 0.12), 0.5), stain);
  }
  // drip stains: vertical ochre-grey runs below the window sills and from the copings
  float col = vnoise2(vec2(q.x * 7.0, vPSeed * 13.0));
  float run = smoothstep(0.55, 0.82, col) * (0.4 + 0.6 * vnoise2(vec2(q.x * 3.0, q.y * 0.4 + 1.0)));
  float sill1 = (1.0 - smoothstep(0.0, 0.9, 0.82 - yf)) * step(yf, 0.82);
  // IMG_2196/2287. No low sill on the outward garden return behind
  // the trunk. Fade only this generic trace along the blank plaster.
  if (sill1 > 0.) {
    vec2 along = normalize(vec2(4.535,-2.789));
    vec2 face = vec2(-along.y,along.x);
    vec2 delta = wp.xz-vec2(-152.6,54.85);
    float station = dot(delta,along);
    if (dot(wn.xz,face) > .999 && abs(dot(delta,face)) < .001 && station >= -.001)
      sill1 *= smoothstep(1.2,1.55,station);
  }
  float sill2 = (1.0 - smoothstep(0.0, 1.4, 3.5 - yf)) * step(yf, 3.5) * step(1.8, yf);
  float drip = run * max(sill1, sill2) * vert;
  // W1: no hard-edged generic sill marks across a solid patio wall.
  if(westWall) {
    float fromCap=(ws<15.42?2.49:6.26)-wp.y;
    drip=run*(1.-smoothstep(0.,.62,fromCap))*.46*vert;
    if(ws<15.42) base*=1.-.21*exp(-abs(fromCap)*8.);
  }
  // streaks running down from the copings and lantern brackets (top of the ground floor)
  float topRun = smoothstep(0.55, 0.85, vnoise2(vec2(q.x * 5.0, 3.0 + vPSeed * 7.0))) * smoothstep(1.4, 2.6, yf) * (1.0 - smoothstep(2.6, 3.2, yf));
  topRun *= 0.5 + 0.5 * vnoise2(vec2(q.x * 9.0, q.y * 1.2));
  if(!westWall) drip = max(drip, topRun * vert);
  // Provisional short rain traces under the 1.85 m coping. World
  // coordinates keep the runoff continuous across the mesh joints.
  if (southBed > 0.) {
    float streak = vnoise2(vec2(ws * 6., 3.));
    float rain = .32 * smoothstep(.4,.85,streak)
      * (1. - smoothstep(0.,.18 + .36*streak,1.85-wp.y));
    drip = mix(drip,rain,southBed);
  }
  // IMG_2197/2799. Behind the planted wall two recessed faces have
  // separate sills. Use their mesh centres and slopes in the west frame.
  if (ws>54.4 && ws<61.35 && yf>1.85 && yf<3.65 && dot(wn.xz,vec2(westDir.y,-westDir.x))>.98) {
    bool nearBay=wo<5.65;
    float dx=ws-(nearBay ? 55.796 : 60.131);
    float plane=nearBay ? 5.4042-.0063*dx : 5.9044+.0151*dx;
    float backing=(1.-smoothstep(.01,.04,abs(wo-plane)))
      * smoothstep(54.4,55.1,ws)*(1.-smoothstep(60.65,61.35,ws))
      * smoothstep(1.85,2.1,yf)*(1.-smoothstep(3.51,3.65,yf));
    // Provisional faint runoff under the 1 m ledges only, strongest
    // near their ends. Keep the blank plaster between openings clear.
    float below=3.44-wp.y;
    float edge=1.-smoothstep(.01,.095,abs(abs(dx)-.44));
    float trace=.10*edge*smoothstep(0.,.025,below)
      * (1.-smoothstep(.025,.12+.28*mid,below))*(1.-stain);
    drip=mix(drip,trace,backing);
  }
  base = mix(base, base * vec3(0.5, 0.43, 0.32), drip * 0.95);
  // patches where the limewash has flaked off: crisp-edged, slightly sunken, greyer render beneath
  float flakeN = fbm2(q * 2.4 + vPSeed * 11.0 + 31.0);
  float flake = smoothstep(0.785, 0.8, flakeN) * vert;
  if(westWall) flake*=.27;
  base = mix(base, vec3(0.66, 0.62, 0.55) * uTint, flake * 0.85);
  float grime = smoothstep(0.7, 0.95, vnoise2(vec2(q.x * 2.2, q.y * 0.18) + 4.0)) * smoothstep(0.6, 3.0, yf) * vert;
  base = mix(base, base * vec3(0.8, 0.76, 0.68), grime * 0.5);
  // crevice: soft occlusion where the wall meets the floor
  float crev = (1.0 - smoothstep(0.0, 0.35, yf)) * vert;
  base *= 1.0 - 0.18 * crev;
  // IMG_2203. Mask the finite stretch of white render facing the east
  // portal. Leave the adjacent runs and the backing building alone.
  vec2 offset = wp.xz - uWalkF.xy;
  float station = dot(offset,uWalkF.zw);
  float lateral = dot(offset,vec2(-uWalkF.w,uWalkF.z));
  float eastWall = (1.0-smoothstep(.03,.08,abs(station+3.406-.009*lateral)))
    * (1.0-smoothstep(1.8,2.5,abs(lateral))) * vert;
  base = mix(base,vec3(.88,.86,.79)*(.93+.1*trowel-.26*crev),eastWall);
  s.albedo = base;
  s.ao = 1.0 - 0.45 * crev * crev;
  // hand-rendered lime: big uneven undulations, trowel fans, mid bumps, micro pits; rough matte with smoother trowelled ridges
  float bumps = fbm2(q * 2.2 + 13.0);
  float pits = smoothstep(0.78, 0.9, vnoise2(q * 55.0 + 7.0)) * rFine;
  float rMid2 = 1.0 - smoothstep(0.02, 0.05, fw);
  s.rough = clamp(0.97 - 0.16 * stroke - 0.1 * patchy + 0.06 * pits - 0.08 * trowel, 0.55, 1.0);
  s.height = bumps * 0.03 + trowel * 0.026 + stroke * 0.012 + (mid * 0.008) * rMid2 + (fine * 0.0018) * rFine
           + fbm2(q * 18.0) * 0.003 * rMid - pits * 0.0035 - flake * 0.004 - foot * 0.002 * fine * rFine;
  s.height *= 1.0-.94*eastWall;
  return s;
}`})}const Dr=`
PS risePlaster(float across, float above, float course, float fw){
  PS s = newPS();
  vec2 p = vec2(across+course*1.73,above);
  float wash = vnoise2(p*vec2(9.,6.));
  float strokes = mix(vnoise2(p*vec2(43.,12.)+wash),.5,smoothstep(.009,.026,fw));
  float detail = 1.-smoothstep(.004,.014,fw);
  float grit = (vnoise2(p*96.)-.5)*detail;
  float foot = 1.-smoothstep(0.,.018+.026*wash,above);
  float crest = smoothstep(.167,.204,above+.015*grit);
  float scuff = foot*(.15+.24*strokes)+.09*(1.-wash);
  // A fine irregular split is visible at the lower outside corner.
  if (course < 1.5 && across > .65) {
    float line = abs(across-.756+.36*above+.024*(strokes-.5)+.012*grit);
    scuff += .36*(1.-smoothstep(.0008,.0028+.4*fw,line))*detail
      *(1.-smoothstep(.08,.136,above));
  }
  s.albedo = mix(vec3(.81,.74,.63),vec3(.95,.91,.83),crest);
  s.albedo *= min(1.05,.93+.14*strokes+.22*grit-scuff);
  s.rough = .87-.09*crest+.06*scuff;
  s.height = .0014*wash+.0011*strokes+.0013*grit-.001*scuff;
  return s;
}
`;function wl(){const{risers:e,stepAcross:o}=Ye.level;return At({key:"painted",surface:Ir+Dr+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  float facePixel = max(length(dFdx(wp)),length(dFdy(wp)));
  vec2 uphill = vec2(${tt(Ft.ax)},${tt(Ft.az)});
  if (wp.y >= 0. && wp.y < .601 && dot(wn.xz,uphill) < -.999) {
    vec2 delta = wp.xz-vec2(${tt(Ft.ox)},${tt(Ft.oz)});
    float crossStep = dot(delta,vec2(-uphill.y,uphill.x));
    float course = floor(wp.y*5.);
    float station = course < .5 ? ${tt(ro[0])} : (course < 1.5 ? ${tt(ro[1])} : ${tt(ro[2])});
    float above = wp.y-.2*course;
    if (abs(dot(delta,uphill)-station) < .001 && crossStep > .019 && crossStep < .781 && above < .157)
      return risePlaster(crossStep,above,course+1.,facePixel);
  }
  PS s = newPS();
  vec2 q = wallUV(wp, wn);
  float n = fbm2(q * 3.0);
  float scuff = smoothstep(0.62, 0.8, fbm2(q * 7.0 + 4.0));
  vec3 c = vec3(0.82, 0.81, 0.78) * (0.95 + 0.07 * n);
  c = mix(c, vec3(0.5, 0.46, 0.42), scuff * 0.35);
  float foot = 1.0 - smoothstep(0.0, 0.08, wp.y);
  c = mix(c, c * vec3(0.7, 0.66, 0.6), foot * 0.6);
  s.albedo = c;
  s.rough = 0.72;
  s.height = vnoise2(q * 30.0) * 0.0008 + n * 0.001;

  // IMG_2342. The first lawn returns daylight to the CALLE ELENA
  // limewash. Select its outward face and short end, not the ramp.
  if (wp.y > .098 && wp.y < 2.20 && wp.x < -154. && wp.z > 61. && wp.z < 67.) {
    vec2 wall = vec2(.54593113,.83783005);
    vec2 face = vec2(wall.y,-wall.x);
    vec2 offset = wp.xz-vec2(-157.968,61.397);
    float station = dot(offset,wall);
    float outwards = dot(offset,face);
    bool lime = abs(outwards-.125)<.002 && dot(wn.xz,face)>.999;
    bool endFace = abs(station)<.002 && abs(outwards)<.126 && dot(wn.xz,wall)<-.999;
    if ((lime && station > -.001 && station < 6.35) || endFace) {
      // Provisional projected extent of four metres of turf. Let the
      // indirect term follow the probes, the sun and the bounce control.
      float h = wp.y-.098;
      float lawn = (1.-h*inversesqrt(16.+h*h))*smoothstep(0.,.38,h);
      float open = endFace ? .28 : .64+.36*smoothstep(0.,1.4,station);
      float fill = lawn*open*(1.-smoothstep(4.3,6.35,station))
        *(1.-smoothstep(1.78,2.2,wp.y))*uBounce*smoothstep(0.,.61,uSunDir.y);
      s.ao += .98*fill;
      s.albedo *= 1.+vec3(.035,.012,-.045)*fill;
    }
  }

  // IMG_2459. Provisional wear on the three white lips and riser faces.
  // Unfold the 40 mm lip at its arris so a chip wraps over the corner.
  vec2 axis = vec2(${tt(lt.ax)},${tt(lt.az)});
  vec2 rel = wp.xz - vec2(${tt(lt.ox)},${tt(lt.oz)});
  float along = dot(rel,axis);
  float across = dot(rel,vec2(-axis.y,axis.x));
  float pitch = ${tt(e[1]-e[0])};
  float rise = ${tt(it/e.length)};
  float indexStep = floor((along - ${tt(e[0])}) / pitch + .5);
  float lip = along - (${tt(e[0])} + indexStep * pitch);
  float drop = (indexStep + 1.) * rise + .004 - wp.y;
  float detail = 1. - smoothstep(.005,.018,pfwidth(q));
  if (indexStep >= 0. && indexStep < ${tt(e.length)}
      && across > ${tt(o[0])} && across < ${tt(o[1])}
      && drop >= -.001 && drop <= rise + .004
      && ((abs(lip) < .001 && abs(dot(wn.xz,axis)) > .99)
        || (abs(drop) < .001 && wn.y > .99 && lip >= 0. && lip <= .041))) {
    vec2 p = vec2(across + indexStep * 4.3, lip - drop);
    float grain = vnoise2(p * 205.);
    float scrape = fbm2(p * vec2(18.,82.));
    float stain = fbm2(p * vec2(5.,15.));
    float edge = 1. - smoothstep(.002,.019,abs(p.y));
    float chip = smoothstep(.70,.80,.68*scrape + .32*grain + .13*edge) * detail;
    float rub = smoothstep(.51,.74,.64*stain + .36*scrape);
    s.albedo = mix(c,vec3(.35,.30,.25),rub*.66);
    s.albedo = mix(s.albedo,vec3(.21,.17,.13),chip*.87);
    s.height += (.0011*(grain-.5) + .0014*(scrape-.5))*detail - .002*chip;
    s.rough = .78 + .12*chip - .09*edge;
  }
  // IMG_2196 and 2287. The three private steps and planted returns.
  if (wp.y < .451 && abs(wp.x+153.675) < 2.2) {
    vec2 entry = wp.xz-vec2(-153.675,55.486);
    vec2 run = vec2(-.85866534,.51253667);
    float a = dot(entry,run);
    float depth = dot(entry,vec2(-run.y,run.x));
    if (abs(wn.y) < .1 && a > -1.36 && a < 1.581 && depth > -1.121 && depth < -.379) {
      // Three 150 mm courses capped with 20 mm clay. The first tread
      // is wider, with a short white cheek at each end of the second.
      float course = floor((depth+1.04)/.33+.5);
      float width = course < .5 ? .60 : .50;
      float above = wp.y-.15*course;
      bool riser = abs(a) < width+.001 && abs(depth+1.04-.33*course) < .001
        && above <= .131 && dot(wn.xz,vec2(run.y,-run.x)) > .99;
      float seat = 0.;
      bool innerSide = a*dot(wn.xz,run) < -.49;
      if (innerSide && abs(a) < .501) seat = .30;
      else if (abs(a) < .601 && (innerSide || abs(depth+.71) < .001)) seat = .15;
      float base = riser ? above : wp.y-seat;
      float under = riser ? 1.-smoothstep(.002,.038,.13-above) : 0.;
      float corner = riser ? 1.-smoothstep(.006,.058,width-abs(a)) : 0.;
      float speck = vnoise2(q*vec2(19.,56.));
      float age = smoothstep(.27,.73,.52*n+.48*speck);
      float damp = 1.-smoothstep(.009,.055+.052*age,base);
      float seam = 1.-smoothstep(.002,.034,base);
      s.albedo *= 1.-.23*seam-.17*under-.11*corner;
      s.albedo *= 1.-vec3(.17,.21,.25)*age*(.26+.74*damp);
      s.height += .00038*(speck-.5)*detail;
      s.rough += .075*age;
    }
    // Dull earth-coloured mortar 3 mm below the clay. Match the inset
    // bed and its vertical edges, leaving the painted riser tops white.
    if (abs(a) < .60 && wp.y > .129 && wn.y > -.1) {
      float tread = floor(wp.y/.15+.5);
      float recess = .15*tread-wp.y;
      float front = -1.04+.33*(tread-1.);
      float back = min(front+.33,-.09);
      if (abs(a) < (tread < 1.5 ? .5992 : .4992)
          && depth > front+.0018 && depth < back-.0008
          && recess > .0028 && recess < (wn.y > .9 ? .0032 : .0202)) {
        s.albedo *= vec3(.31,.205,.14);
        s.rough = .93;
      }
    }
  }
  return s;
}`})}const qr=`
float g_fw = 0.001; // metres per pixel at this fragment (set by the surfaces that filter their detail)
/** 1 while a feature of this size (m) is well resolved, fading to 0 once it is smaller than about two pixels. */
float resolved(float size){ return 1.0 - smoothstep(size * 0.25, size * 0.6, g_fw); }
vec3 terracottaTile(vec2 p, float tsz, float salt, out float rough, out float h){
  Tile t = tileLattice(p, vec2(tsz), 0.0);
  float id = hash21(t.id + salt);
  float id2 = hash21(t.id + 17.3 + salt);
  vec3 c = mix(vec3(0.40, 0.155, 0.08), vec3(0.56, 0.24, 0.12), id);
  c *= 0.86 + 0.22 * id2;
  float mott = fbm2(p * 5.5 + id * 10.0);
  c *= 0.82 + 0.34 * mott;
  float chip = smoothstep(0.75, 0.9, vnoise2(p * 30.0 + id * 3.0)) * (1.0 - smoothstep(0.0, 0.02, t.edge)) * resolved(0.03);
  float gw = max(g_fw, 0.001);
  float grout = (1.0 - smoothstep(0.0035 - gw * 0.5, 0.0075 + gw, t.edge)) * mix(0.45, 1.0, resolved(0.012));
  vec3 gc = vec3(0.17, 0.14, 0.11);
  c = mix(c, c * 0.72, chip);
  c *= 0.9 + 0.22 * hash21(t.id + 41.0 + salt);
  c = mix(c, gc, grout);
  rough = mix(0.42 + 0.3 * mott, 0.95, grout);
  float pores = vnoise2(p * 95.0) * resolved(0.02);
  h = (-grout * 0.0035 + (1.0 - grout) * (0.0012 * pores + 0.0016 * smoothstep(0.0, 0.025, t.edge)) - chip * 0.001) * resolved(0.01);
  return c;
}
// Carry the same clay mask into the reflected light calculation.
float g_elenaClay = 0.;
// Sun-bleached cotto, lime joints and dark pinholes at the lawn (IMG_2342).
vec3 junctionClay(vec2 p, float pitch, float apron, float flight, float course,
                  float lane, vec2 lanePixel, out float rough, out float h) {
  Tile t=tileLattice(p,vec2(pitch),0.);
  float id=hash21(t.id+4.27);
  vec2 local=t.local+id*19.;
  float fine=resolved(.018);
  float grain=(vnoise2(local*137.)-.5)*fine;
  float pits=smoothstep(.80,.94,grain+.5);
  // IMG_2286/2540. The rise shows more variation between clay squares
  // than within each one. Retain pinholes and the existing joint pattern.
  float wear=mix(fbm2(local*9.),.49,.83*flight);
  // Broad worn faces with broken patches of pale slip, as in IMG_2342.
  float wash=smoothstep(.47,.65,wear+grain*.17);
  float dark=smoothstep(.58,.7,1.-wear+.09*grain);
  vec3 clay=mix(vec3(.372,.185,.15),vec3(.56,.288,.202),id);
  clay=mix(clay,vec3(.69,.51,.38),.08+.36*wash);
  clay*=(.8+.4*wear+.18*grain)*(1.-.65*pits-.21*dark);
  // IMG_2196 / 2287. Light worn faces at the garden steps, with most
  // colour change between slabs. Keep the relief, grid and joints intact.
  vec3 biscuit=mix(vec3(.55,.293,.19),vec3(.69,.402,.261),id);
  biscuit*=.93+.14*wear+.07*grain-.22*pits-.04*dark;
  clay=mix(clay,mix(biscuit,vec3(.74,.53,.39),.08*wash),apron);
  float edge=t.edge+.003*grain+.004*(vnoise2(p*47.)-.5);
  float aa=max(.001,g_fw*.55);
  float joint=(1.-smoothstep(.008-aa,.011+aa,edge))*resolved(.052);
  float lip=1.-smoothstep(.009,.022,edge);
  // IMG_2286. The tread grid restarts at each nose. Give each inset
  // its own firing tone and broken pale edges, leaving the landing alone.
  if(flight>0. && (course==0. || t.id.x==0.)) {
    float kiln=hash21(t.id+vec2(7.*course+.71,.71));
    vec2 face=t.local+kiln*13.;
    float speck=(vnoise2(face*31.)-.5)*resolved(.064);
    float grit=(vnoise2(face*78.)-.5)*resolved(.026);
    float scuff=smoothstep(.65,.84,speck+.5+.16*grit)
               *(1.-smoothstep(.014,.032,edge));
    vec3 tone=vec3(.12,.17,.20)*(kiln-.5)+.24*speck+.28*grit;
    clay=mix(clay,mix(clay*(1.+tone),vec3(.70,.49,.34),.43*scuff),flight);
  }
  vec3 lime=vec3(.49,.45,.395)*(.75+.37*wear+.58*grain);
  // IMG_2330. Dusty red cotto continues across all four columns.
  // Carry the soft variation through the old apron fade. Keep the
  // cross joints distinct at grazing angles without widening the grid.
  if(lane>0.) {
    float tooth=(vnoise2(local*37.)-.5)*resolved(.06);
    float pore=smoothstep(.31,.45,tooth+.16*grain);
    vec3 fired=mix(vec3(.325,.122,.099),vec3(.49,.227,.172),id);
    fired*=1.+.28*(wear-.49)+.24*tooth+.24*grain-.37*pore-.44*pits;
    clay=mix(clay,fired,lane);
    lime=mix(lime,vec3(.164,.139,.121)*(.86+.28*wear+.26*tooth),lane);
    float width=.0095+.002*tooth;
    vec2 dist=min(t.uv,1.-t.uv)*pitch;
    vec2 stripe=clamp(min(vec2(2.*width),.5*lanePixel+width-dist)/lanePixel,0.,1.);
    stripe=mix(stripe,vec2(2.*width/pitch),smoothstep(.25*pitch,.65*pitch,lanePixel));
    joint=mix(joint,1.-(1.-stripe.x)*(1.-stripe.y),lane);
  }
  rough=mix(.73+.15*wear,.95,joint);
  h=(.00032*grain-.0007*pits-.0011*lip-.0016*joint)*resolved(.021);
  return mix(clay*(1.-.23*lip),lime,joint);
}
vec3 azulejo(vec2 u, float id){
  vec2 a = abs(u);
  float r = length(u);
  float star = smoothstep(0.03, 0.0, abs(max(a.x, a.y) - 0.34)) + smoothstep(0.035, 0.0, abs(a.x + a.y - 0.3 - 0.08 * id));
  float flower = smoothstep(0.16, 0.13, r) * (0.6 + 0.4 * cos(atan(u.y, u.x) * 8.0));
  float m = clamp(star + flower, 0.0, 1.0);
  vec3 blue = mix(vec3(0.03, 0.10, 0.42), vec3(0.06, 0.22, 0.55), id);
  vec3 white = vec3(0.78, 0.78, 0.74);
  vec3 c = mix(white, blue, m);
  c = mix(c, vec3(0.62, 0.42, 0.12), smoothstep(0.07, 0.03, r) * step(0.5, id));
  return c;
}
// Elena: the 17-cell repeat used by the Inspect model. The two lattice
// vectors (4,1), (-1,4) leave one square insert per 4x4 clay tile.
vec3 elenaTile(vec2 p, bool hall, out float rough, out float h, out float glaze){
  vec2 q = p / 0.06;
  vec2 cell = floor(q);
  float k = mod(cell.x - 4.0 * cell.y + 12.0, 17.0);
  bool insertTile = k > 15.5;
  vec2 offset = insertTile ? vec2(0.0) : vec2(mod(k, 4.0), 3.0 - floor(k / 4.0));
  float size = insertTile ? 1.0 : 4.0;
  vec2 f = (fract(q) + offset) / size - 0.5;
  float joint = (0.5 - max(abs(f.x), abs(f.y))) * size * 0.06;
  float seed = hash21(cell - offset);
  float wear = fbm2(p * 8.0 + seed * 5.0);
  float aa = max(g_fw * 0.55, 0.0006);
  float grout = 1.0 - smoothstep(0.0014 - aa, 0.0023 + aa, joint);
  vec3 clay = mix(vec3(0.24,0.061,0.032),vec3(0.41,0.126,0.063),seed) * (0.78 + 0.42 * wear);
  vec3 col = insertTile ? mix(vec3(0.36,0.38,0.42), azulejo(f,seed),resolved(0.045)) : clay;
  if (hall) {
    // IMG_2520: warm fired clay with rubbed edges and assorted cobalt
    // motifs. Keep the existing repeat independent of the glaze patterns.
    float grain = (vnoise2(p * 125.0) - 0.5) * resolved(0.018);
    float lip = 1.0 - smoothstep(0.002,0.008,joint + grain * 0.003);
    if (insertTile) {
      vec2 u = abs(f);
      float border = max(u.x,u.y);
      float ring = abs(length(f)-0.33);
      float diamond = abs(u.x + u.y - 0.35);
      float stripe = abs(abs(u.x-0.09)-0.065);
      float design = seed < 0.45 ? ring : (seed < 0.76 ? diamond : abs(border-0.37));
      float band = min(design, max(stripe,u.y-0.18));
      float ink = 1.0-smoothstep(0.015,0.06,band);
      vec3 pattern = mix(vec3(1.,.94,.75),vec3(.018,.047,.235),ink);
      col = mix(vec3(.64,.62,.56),pattern,resolved(.044));
    } else {
      col = mix(vec3(.34,.097,.043),vec3(.51,.166,.077),seed);
      col *= .78 + .44 * wear + .16 * grain;
      // A worn bevel catches daylight on the side facing the nearer
      // opening. Keep the opposite lip in shade and fade at distance.
      float end = smoothstep(3.4,5.5,p.x);
      float facing = abs(f.x) > abs(f.y) ? f.x * (2.*end-1.) : 0.;
      float bevel = lip * resolved(.029) * (.62 + .76*wear);
      col = mix(col,vec3(.81,.53,.31),bevel * (.29 + .47*facing));
    }
  }
  h = (smoothstep(0.0,0.005,joint) * 0.0014 + wear * 0.00065) * resolved(0.014);
  rough = mix(0.19 + 0.14 * wear + 0.05 * seed,0.86,grout);
  glaze = (1.0 - grout) * (0.42 + 0.32 * wear);
  if (hall) {
    // The clay is polished unevenly. Keep the grout dry and leave
    // subtle changes in the reflected arch across each tile joint.
    float polish = smoothstep(.16,.84,.65 * wear + .35 * seed);
    glaze *= mix(.67,1.22,polish) * smoothstep(.0005,.005,joint);
    rough *= mix(1.13,.84,polish * (1.0-grout));
  }
  // IMG_2537 and 2203: fine pale joints remain readable across
  // the hall. Filter their coverage separately from the glaze mask.
  if (hall) {
    float seam = 1.-smoothstep(.0015-aa,.0027+aa,joint);
    vec3 lime = vec3(.81,.70,.55) * (.82+.32*wear);
    return mix(col,lime,seam * resolved(.029));
  }
  return mix(col,vec3(0.38,0.31,0.24),grout * resolved(0.018));
}
vec3 octagonDot(vec2 p, out float rough, out float h, out float glaze){
  float tsz = 0.24;
  vec2 q = p / tsz;
  vec2 id = floor(q);
  vec2 f = fract(q) - 0.5;
  vec2 a = abs(f);
  float oct = a.x + a.y;
  float cornerCut = 0.78;
  float isDot = step(cornerCut, oct);
  float edgeOct = min(0.5 - max(a.x, a.y), (cornerCut - oct) * 0.7071) * tsz;
  float hid = hash21(id);
  vec3 c = mix(vec3(0.46, 0.15, 0.06), vec3(0.62, 0.24, 0.10), hid);
  c *= 0.85 + 0.3 * fbm2(p * 7.0 + hid * 9.0);
  vec2 dc = (f - sign(f) * 0.5) / 0.22;
  vec2 dr = vec2(dc.x - dc.y, dc.x + dc.y) * 0.7071;
  float dotEdge = (0.5 - max(abs(dr.x), abs(dr.y))) * tsz * 0.22;
  vec2 cid = id + step(0.0, f);
  vec3 dotc = azulejo(dr, hash21(cid + 3.3));
  float de = isDot > 0.5 ? dotEdge : edgeOct;
  float gw = max(g_fw, 0.001);
  float grout = (1.0 - smoothstep(0.003 - gw * 0.5, 0.007 + gw, de)) * mix(0.4, 1.0, resolved(0.012));
  // the little azulejo dots collapse to their average colour before they can shimmer
  dotc = mix(vec3(0.42, 0.46, 0.6), dotc, resolved(0.05));
  c = mix(c, dotc, isDot);
  // chipped corners: the odd tile has lost a flake of glaze at a corner, showing paler, rougher biscuit
  float chipSel = step(0.8, hash21(id + 23.7));
  vec2 cn = sign(f) * 0.5;
  float cd = length((f - cn) * tsz);
  float chipN = vnoise2(p * 60.0 + hid * 13.0);
  float chip = chipSel * (1.0 - isDot) * (1.0 - smoothstep(0.018 + 0.02 * chipN, 0.03 + 0.02 * chipN, cd - 0.05 * tsz)) * resolved(0.02);
  c = mix(c, vec3(0.5, 0.3, 0.2) * (0.8 + 0.3 * chipN), chip * 0.85);
  vec3 gc = vec3(0.16, 0.13, 0.1);
  c = mix(c, gc, grout);
  float wear = fbm2(p * 1.3);
  float sheen = smoothstep(0.45, 0.75, fbm2(p * 0.7 + 4.0));
  // the glaze goes satin with distance (Toksvig-style): broad coherent sheen, no point sparkles
  float far = 1.0 - resolved(0.02);
  rough = mix(mix(0.26 + 0.2 * wear, 0.16, sheen) + far * 0.14, 0.95, grout * (1.0 - far));
  // worn satin glaze: only the unworn patches keep a clear coat, so the floor reads deep red, not a milky mirror
  glaze = (1.0 - grout) * (0.22 + 0.18 * smoothstep(0.7, 0.3, wear)) * (1.0 - 0.6 * far);
  h = (-grout * 0.0022 + (1.0 - grout) * 0.0008 * smoothstep(0.0, 0.03, de) - chip * 0.0015) * resolved(0.012);
  rough = mix(rough, 0.9, chip);
  glaze *= 1.0 - chip;
  return c;
}
vec2 uMatHalf = vec2(1.0);
// IMG_2520: packed dark ovals in warm lime, with lighter rows outlining
// the flower and mitred border. Stone sizes and petal arcs are estimates.
vec3 elenaMosaic(vec2 m, vec2 halfSize, out float rough, out float h){
  // Stagger the stone centres off the tile axes. A small warp in
  // stone space breaks up long rows without distorting the six arcs.
  const float pitch = .017;
  const mat2 turn = mat2(.96,.28,-.28,.96);
  vec2 q = turn * m / pitch;
  q += .39 * sin(q.yx * .67 + q * .18);
  vec2 cell = floor(q);
  vec2 id = cell;
  vec2 delta = vec2(0.);
  float nearest = 4.;
  for (int y=-1; y<=1; ++y) for (int x=-1; x<=1; ++x) {
    vec2 candidate = cell + vec2(float(x),float(y));
    vec2 d = q - candidate - .15 - .7 * hash22(candidate);
    float d2 = dot(d,d);
    if (d2 < nearest) { nearest = d2; id = candidate; delta = d; }
  }
  // Keep the larger motif visible even when the individual stones
  // fall below a pixel along the receding floor.
  float detail = 1.0 - smoothstep(.009,.036,g_fw);
  delta = delta * turn;
  vec2 centre = m - pitch * delta * detail;
  vec2 margin = halfSize - abs(centre);
  float radius = length(centre);
  // Fold the rose into six sectors and follow the nearest circular arc.
  float theta = atan(centre.y,centre.x + .00001);
  // Each petal lies between arcs from the two adjacent sectors.
  float sector = floor(theta / 1.04719755 + .5) * 1.04719755;
  // Use the opposite neighbour. Its 60–90 degree separation puts
  // the second intersection of the arc and radial line inside the rim.
  float angle = sector + (theta > sector ? -1.04719755 : 1.04719755);
  vec2 arc = centre - .394 * vec2(cos(angle),sin(angle));
  float petal = abs(length(arc)-.394);
  float line = min(abs(radius-.394),radius*.5);
  vec2 tangent = vec2(-arc.y,arc.x);
  if (radius < .394) line = min(line,petal);
  else {
    tangent = margin.x < margin.y ? vec2(0.,1.) : vec2(1.,0.);
    line = min(line,abs(margin.x-margin.y));
  }
  vec2 seed = hash22(id + 31.);
  vec2 axis = normalize(tangent + vec2(.00001));
  axis = normalize(axis + vec2(-axis.y,axis.x)*(seed.x-.5)*.95);
  vec2 uv = vec2(dot(delta,axis),dot(delta,vec2(-axis.y,axis.x)));
  float d = length(uv * mix(vec2(1.82,4.45),vec2(2.47,3.06),seed.x)) + .27*(seed.y-.5);
  float aa = clamp(g_fw * 1.35 / pitch,.09,.92);
  float stone = 1.0 - smoothstep(.95-aa,.95+aa,d);
  // Keep the cream perimeter in the individual stones as well as
  // the distant filtered motif. Use a slightly fuller edge course.
  float band = min(line,abs(min(margin.x,margin.y)-.033));
  float pale = 1.0-smoothstep(.005,.017 + .25*g_fw,band);
  stone = mix(stone,1.-smoothstep(1.12-aa,1.12+aa,d),pale);
  vec3 rock = mix(vec3(.021,.018,.016),vec3(.22,.185,.155),seed.y);
  vec3 cream = vec3(.99,.88,.65);
  rock = mix(rock,cream,pale);
  // Rounded dark river stones pick up the bright portal on their
  // polished tops. Keep those glints off the sand-coloured mortar.
  float crown = max(1.-d*d,0.);
  rock += vec3(.41,.43,.45) * pow(crown,7.) * (.3+.7*seed.x);
  rough = mix(.87,.44,stone * crown * detail);
  h = .002 * crown * detail;
  vec3 mortar = vec3(.60,.52,.39) * (.88+.24*seed.x);
  // Filter the petal arcs separately from the 17 mm stone spacing.
  // From the west return the whole mat is only about 20 pixels deep.
  float blur = clamp(g_fw*.45,.006,.047);
  float motif = 1.-smoothstep(.005,.021+blur,band);
  vec3 filtered = mix(vec3(.38,.313,.223),cream,.92*motif*resolved(.36));
  // Preserve groups of related stone tones as the individual pebbles
  // fall below one pixel. Fade each band before it starts shimmering.
  float grouping = (vnoise2(m*13.)-.5)*(1.-smoothstep(.034,.08,g_fw));
  grouping += (vnoise2(m*6.)-.5)*(1.-smoothstep(.075,.16,g_fw));
  filtered *= 1.+.32*grouping;
  return mix(filtered,mix(mortar,rock,stone),detail);
}
vec3 pebbles(vec2 p, vec2 lp, out float rough, out float h){
  vec2 q = p / 0.028;
  vec2 i = floor(q);
  float md = 9.0, md2 = 9.0; vec2 mid = vec2(0.0);
  for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) {
    vec2 g = vec2(float(x), float(y));
    vec2 o = hash22(i + g) * 0.8 + 0.1;
    vec2 r = g + o - fract(q);
    float d = dot(r, r);
    if (d < md) { md2 = md; md = d; mid = i + g; } else if (d < md2) md2 = d;
  }
  float edge = sqrt(md2) - sqrt(md);
  // Villacana pebble rosette (IMG_2520): a field of dark charcoal river pebbles; pale cream pebbles lay a square border,
  // an inscribed circle and a six-petal compass rosette (seed-of-life arcs) with a pale boss at the centre
  float rr = length(lp);
  float lw = 0.04;
  float aw = max(fwidth(rr), 0.006);
  float lines = 0.0;
  // square border line set in from the mat edge, plus a second, finer line just inside it
  vec2 aq = abs(lp);
  float sq = min(uMatHalf.x - aq.x, 1.0 - aq.y);
  lines = max(lines, 1.0 - smoothstep(lw - aw, lw + aw, abs(sq - 0.09)));
  lines = max(lines, (1.0 - smoothstep(lw * 0.6 - aw, lw * 0.6 + aw, abs(sq - 0.2))) * 0.9);
  float R = 0.74;
  lines = max(lines, 1.0 - smoothstep(lw - aw, lw + aw, abs(rr - R)));
  // six petals: circles of radius R/2 through the centre, kept inside the big circle
  float inner = 1.0 - smoothstep(R - 0.01, R + 0.01, rr);
  for (int k = 0; k < 6; k++) {
    float a = float(k) * 1.0471976;
    vec2 cc = vec2(cos(a), sin(a)) * (R * 0.5);
    float d = abs(length(lp - cc) - R * 0.5);
    lines = max(lines, (1.0 - smoothstep(lw * 0.85 - aw, lw * 0.85 + aw, d)) * inner);
  }
  // outer petal tips: circles of radius R/2 centred on the big circle, clipped to the ring (the compass points)
  for (int k = 0; k < 6; k++) {
    float a = float(k) * 1.0471976 + 0.5235988;
    vec2 cc = vec2(cos(a), sin(a)) * R;
    float d = abs(length(lp - cc) - R * 0.5);
    lines = max(lines, (1.0 - smoothstep(lw * 0.75 - aw, lw * 0.75 + aw, d)) * inner * 0.95);
  }
  lines = max(lines, 1.0 - smoothstep(0.06 - aw, 0.06 + aw, rr));
  // corner fans in the spandrels between the circle and the square
  float corner = step(R + 0.06, rr) * step(sq, 0.6) * step(0.25, sq);
  float fan = 1.0 - smoothstep(lw * 0.7 - aw, lw * 0.7 + aw, abs(length(aq - vec2(uMatHalf.x, 1.0)) - 0.42));
  lines = max(lines, fan * corner);
  float res = resolved(0.028);
  float hv = mix(0.5, hash21(mid), res);
  float hv2 = hash21(mid + 5.7);
  vec3 dark = mix(vec3(0.07, 0.07, 0.075), vec3(0.2, 0.2, 0.21), hv) * (0.9 + 0.2 * hv2);
  vec3 pale = mix(vec3(0.66, 0.63, 0.56), vec3(0.8, 0.77, 0.7), hv);
  // a pebble is pale when its centre sits on a line: crisp pebble-by-pebble edges, no ring smear
  vec3 c = mix(dark, pale, smoothstep(0.35, 0.65, lines) * (uMatHalf.y > 1.0 ? 0.34 : 1.0));
  float mortar = (1.0 - smoothstep(0.05, 0.22, edge)) * res;
  vec3 mc = vec3(0.3, 0.28, 0.25);
  c = mix(c, mc, mortar);
  c = mix(mix(c, mc, 0.2), c, res);
  // matte stone: no clear coat, no glitter
  rough = 0.93;
  h = (1.0 - mortar) * 0.003 * sqrt(clamp(edge, 0.0, 1.0)) * res;
  return c;
}
`;function xl(e){return At({key:"ground",physical:!0,uniforms:{...e,uPoolPlan:{value:Sr()}},surface:qr+lr+Ri+`
uniform vec4 uLaneA[${Pe.segments}]; uniform vec4 uLaneB[${Pe.segments}];
uniform vec4 uGateway, uEva, uSouth, uElenaGrid, uCervantesRise, uMatAcross;
uniform vec4 uRectA[${Pe.rectangles}]; uniform vec4 uRectB[${Pe.rectangles}]; uniform vec4 uRectC[${Pe.rectangles}];
uniform vec4 uMatA[${Pe.mats}];
${zr}
uniform vec4 uDeck;

vec3 lawn(vec2 p, out float rough, out float h){
  float n = fbm2(p * 0.8);
  float blades = mix(0.3, vnoise2(p * vec2(160.0, 40.0)) * vnoise2(p * vec2(40.0, 170.0)), resolved(0.02));
  float stripe = step(0.5, fract(p.x / 1.4 + 0.08 * sin(p.y * 0.3)));
  vec3 c = mix(vec3(0.08, 0.17, 0.035), vec3(0.16, 0.29, 0.06), n);
  c *= 0.94 + 0.065 * stripe;
  c *= 0.75 + 0.5 * blades;
  float dry = smoothstep(0.37, 0.73, fbm2(p * 0.55 + 6.0) + 0.22 * (blades-0.25));
  c = mix(c, vec3(0.29, 0.235, 0.096), dry * (p.y<32.0 ? 0.7 : 0.32));
  rough = 0.92;
  h = blades * 0.004 + n * 0.002;
  return c;
}
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  vec2 p = wp.xz;
  g_fw = pfwidth(p);
  bool middle = p.y > 82.0;
  vec3 plan = readPool(p, middle);
  if (wp.y < 0.05 && plan.r > 0.5) discard;
  float kind = 0.0; vec2 lp = vec2(0.0); float edgeD = 9.0; float hw = 1.0;
  bool elena = false;
  bool elenaHall = false;
  // One physical paving grid for the northern exterior paths, including
  // the apron and the junction. Rectangle boundaries only select coverage.
  vec2 laneAxis = normalize(uElenaGrid.zw - uElenaGrid.xy);
  vec2 delta = p - uElenaGrid.xy;
  vec2 grid = vec2(dot(delta,laneAxis), dot(delta,vec2(-laneAxis.y,laneAxis.x)));
  // Freeze Elena station coordinates before the other lanes choose their grids.
  vec2 northGrid = grid;
  // Capture the two directional footprints before selecting a lane.
  vec2 northPixel = max(fwidth(northGrid),vec2(.003));
  float clayEdge = 10.0;
  float apronEdge = 10.0;
  float best = 9.0;
  for (int i = 0; i < ${Pe.segments}; i++) {
    if (uLaneB[i].x <= 0.0) continue;
    vec2 a = uLaneA[i].xy, b = uLaneA[i].zw;
    vec2 ab = b - a; float L = length(ab); vec2 d = ab / L;
    float t = clamp(dot(p - a, d), 0.0, L);
    vec2 cp = a + d * t;
    float dist = length(p - cp);
    float m = dist - uLaneB[i].x;
    if (uLaneB[i].w == 1.0) clayEdge = min(clayEdge,m);
    if (m < best) { best = m; hw = uLaneB[i].x; float side = sign(d.x * (p.y - a.y) - d.y * (p.x - a.x)); lp = vec2(dot(p - a, d) + uLaneB[i].z, side * dist); kind = uLaneB[i].w; edgeD = -m; }
  }
  if (best > 0.0) kind = 0.0;
  for (int i = 0; i < ${Pe.rectangles}; i++) {
    if (uRectC[i].x <= 0.0) continue;
    vec2 q = p - uRectA[i].xy;
    float a = dot(q, uRectA[i].zw);
    float c = dot(q, vec2(-uRectA[i].w, uRectA[i].z));
    if (uRectC[i].x == 1.0) {
      vec2 d = max(uRectB[i].xz - vec2(a,c),vec2(a,c) - uRectB[i].yw);
      float boundary = max(d.x,d.y);
      clayEdge = min(clayEdge, boundary);
      if (i == 0 || i == 4) apronEdge = min(apronEdge,boundary);
    }
    if (a >= uRectB[i].x && a <= uRectB[i].y && c >= uRectB[i].z && c <= uRectB[i].w && wp.y > uRectC[i].y - 0.05) {
      elena = uRectC[i].y > 0.3 && uRectC[i].x == 2.0;
      // Miguel also uses elevated patterned paving. Match the Elena frame only.
      elenaHall = elena && distance(uRectA[i].xy,vec2(${tt(lt.ox)},${tt(lt.oz)})) < 0.01;
      kind = uRectC[i].x; lp = vec2(a, c); edgeD = min(min(a - uRectB[i].x, uRectB[i].y - a), min(c - uRectB[i].z, uRectB[i].w - c)); hw = 2.0;
    }
  }
  if (p.x > uDeck.x && p.x < uDeck.y && p.y > uDeck.z && p.y < uDeck.w && kind < 0.5) {
    kind = 4.0;
  }
  vec2 ds = p-uSouth.xy;
  vec2 south = uSouth.zw;
  vec2 sg = vec2(dot(ds,south)-1.0,dot(ds,vec2(-south.y,south.x)));
  // The pergola threshold follows a whole row of clay tiles.
  bool threshold = abs(sg.y)<0.76 && sg.x>29.0 && sg.x<31.5;
  if (p.x > -139.0 && p.x < -118.0 && p.y > 84.0 && p.y < 100.0) {
    if (kind < 0.5) kind = 4.0;
    if (!threshold && kind == 1.0 && p.x < -130.0) kind = 5.0;
  }
  // IMG_2331: limestone forks around a triangular grass island.
  vec2 fork = p-vec2(-136.86,84.98);
  vec2 forkEnd = vec2(6.72,1.31);
  float toFork=length(fork-forkEnd*clamp(dot(fork,forkEnd)/dot(forkEnd,forkEnd),0.0,1.0));
  if(toFork<0.69 && p.y>=84.96 && !threshold) kind=5.0;
  vec2 east = p-vec2(-118.05,84.87);
  vec2 axis = normalize(vec2(62.67,-36.73));
  if(dot(east,axis)>-0.5 && abs(dot(east,vec2(-axis.y,axis.x)))<0.72) {
    kind=1.0;
    grid=vec2(dot(east,axis),dot(east,vec2(-axis.y,axis.x)));
    clayEdge=abs(grid.y)-0.72;
  }
  // Beyond the gate the lane becomes a band of broken limestone in lawn.
  vec2 gDelta = p-uGateway.xy;
  float garden = dot(gDelta,uGateway.zw);
  if (garden < -0.14 && p.y > 9.4 && p.x < -156.0 && p.x > -170.6) {
    float link = length(p-vec2(-165.05,clamp(p.y,9.4,19.0)));
    kind = (clayEdge < 0.36 || link < 0.66 || (p.x > -165.0 && p.y < 16.0)) ? 5.0 : 4.0;
    edgeD = max(0.0,0.36-clayEdge);
  }
  if (!middle && plan.g > 0.12 && kind < 0.5) kind = 4.0;
  if (!middle && plan.r > 0.12 && plan.r < 0.45) kind = 5.0;
  if (plan.g > 0.5) kind = 3.0;
  vec2 riseStart = p-uCervantesRise.xy;
  vec2 uphill = normalize(uCervantesRise.zw-uCervantesRise.xy);
  vec2 verge = vec2(dot(riseStart,uphill),dot(riseStart,vec2(-uphill.y,uphill.x)));
  // Take derivatives before the paving material branches.
  vec2 lanePixel=clamp(fwidth(sg),vec2(.0005),vec2(.45));
  vec2 drainPixel=clamp(fwidth(verge),vec2(.0005),vec2(.45));
  if(kind==0.0 && verge.x > -0.8 && verge.x < 4.2 && verge.y < -0.7 && verge.y > -3.0) kind=4.0;
  // Same frame as the ramp mesh. Fill the shoulder up to the white return.
  bool foot=verge.x>-.16 && verge.x<3.01 && verge.y> -1.079 && verge.y<.78;
  // The tile apron continues to the planted edge on the east side.
  bool mouth = sg.x>-.35 && sg.x<9.97 && sg.y>-.99 && sg.y<.71;
  bool entry=verge.x> -2.65 && verge.x<0. && verge.y> -1.08 && verge.y<1.02;
  if(foot || mouth || entry) kind=1.;
  vec2 evaAxis = uEva.zw;
  vec2 eve = p-uEva.xy;
  vec2 eva = vec2(dot(eve,evaAxis),dot(eve,vec2(-evaAxis.y,evaAxis.x)));
  bool upperEva = eva.x>=0.0 && eva.x<=16.8 && abs(eva.y)<1.01;
  if(upperEva && kind!=2.0) {
    kind=eva.x<${tt(re.ramp.end)} && eva.y>=${tt(re.ramp.stoneFrom)} ? 5.0 : 1.0;
  }
  // The limestone landing meets the ramp squarely at its foot.
  if(eva.x<0.0 && eva.x>-3.6 && abs(eva.y)<1.05 && kind==1.0) kind=5.0;
  if(upperEva) {
    grid=eva+vec2(0.0,${tt(re.ramp.crossPhase)});
  }
  // W1: one grid over the old and new meshes. The transverse path
  // and the Miguel portal trim mark the two changes of paving.
  vec2 w1 = cervantesPosition(p);
  // The inlaid passage only starts past the aggregate strip at the
  // south edge. Keep the full northern margin continuous past the arch.
  bool inlaid=kind==2. && w1.y>${tt(mo.miguelInset)};
  // IMG_2264 / 3094: continue the same four columns past the Miguel
  // jamb to the physical break at the top of the existing Elena ramp.
  bool west=wp.y>.53 && w1.x>1.99 && w1.x<44.14 && w1.y> -1.51 && w1.y<1.15 && !inlaid;
  if(west) kind=1.0;
  float rough = 0.9, h = 0.0, glaze = 0.0;
  vec3 c;
  if (kind > 0.5 && kind < 1.5) {
    // IMG_2201: three full columns and a narrow aggregate margin.
    // The margin ends where the paving widens, with a flush mortar joint.
    edgeD = max(0.0,-clayEdge);
    // Keep the normal south grid beyond the lawn.
    bool branch = abs(sg.y) < 0.76 && sg.x<31.5;
    if (branch && sg.x >= 0.0) grid = sg;
    float pitch = upperEva ? ${tt(re.ramp.pitch)} : 0.42;
    // IMG_2328 and 2263: the landing turns into Elena without an
    // aggregate cross-strip. Count courses from the two flush lids.
    vec2 seedOffset=vec2(0.);
    vec2 tileP=grid+vec2(0.,1.5*pitch);
    if (west) {
      tileP = cervantesGrid(w1,pitch,edgeD);
      apronEdge=1.;
    }
    float localFinish=1.-smoothstep(3.,6.,length(verge));
    if(mouth) localFinish=max(localFinish,1.-smoothstep(6.,9.96,sg.x));
    bool incline=foot && verge.x>=0.;
    // Limit the finish to the sloping strip and its raised neighbours.
    // The level paving before the first riser also uses this tile grid.
    bool onRise=incline && verge.x<3. && verge.y>=-1.075;
    bool slope=onRise && verge.y<.02 && wn.y>.97 && wn.y<.99;
    bool tread=onRise && verge.y>=.02 && verge.x>=.4 && wp.y>.19 && wn.y>.999;
    float flight=(slope || tread) ? 1.-smoothstep(2.68,3.,verge.x) : 0.;
    if(slope) g_elenaClay=1.;
    if(incline) {
      // IMG_2262: two full squares and a cut beside the white divider.
      // The step nosings hide the reset at the start of each new tread.
      pitch=.397;
      float across=verge.y+.965;
      float row=(verge.x-.12)*pitch/.41;
      if(verge.y>=.02) {
        across=verge.y+.176;
        float start=verge.x>=1.45 ? 1.545 : (verge.x>=.92 ? 1.015 : (verge.x>=.4 ? .495 : .11));
        row=verge.x-start;
      }
      tileP=vec2(row,across);
      edgeD=min(min(1.082+verge.y,.793-verge.y),min(verge.x+.008,3.07-verge.x));
      apronEdge=1.;
    } else if(verge.x<0. && verge.x> -5. && verge.y<1.03 && verge.y> -11.1) {
      // Same grout lines on both arms. Ease the surveyed angle difference
      // into the lane, preserving its old grid outside the junction.
      vec2 phase=vec2(.725-verge.y,verge.x+.30)/.36;
      float elbow=smoothstep(.2,2.,sg.x);
      phase=mix(phase,vec2(sg.x+1.725,sg.y-.233)/.36,elbow);
      // Integer cycle offsets align grout with the remote grids. Offset
      // only the legacy shader's seed, never the colour across the elbow.
      bool downLane=sg.x>1.;
      float blend=downLane ? smoothstep(5.,9.96,sg.x) : smoothstep(2.45,5.,-verge.x);
      vec2 origin=downLane ? vec2(-8.,2.) : vec2(91.,27.);
      if(downLane && mouth) tileP=sg+vec2(0.,1.5*pitch);
      seedOffset=origin*pitch;
      tileP=mix(phase*pitch+seedOffset,tileP,blend);
      if(mouth || entry) {
        float approach=min(1.19+verge.y,.84-verge.y);
        // Keep the pebbled margin over the outside grout line.
        float lane=min(sg.y+.955,.67-sg.y);
        edgeD=max(approach,lane);
        apronEdge=1.;
      }
    }
    c=terracottaTile(tileP,pitch,0.,rough,h);
    // IMG_2967 and 2800. Pale, worn mortar at the planter crossing.
    // Retain the existing clay grid and the separate aggregate border.
    vec2 corner = northGrid-vec2(length(uElenaGrid.zw-uElenaGrid.xy),0.);
    float approach = 1.-smoothstep(.55,.86,abs(corner.x));
    float throat = (1.-smoothstep(.52,.80,abs(corner.y)))
      *smoothstep(-2.95,-1.82,corner.x)*(1.-smoothstep(.45,.88,corner.x));
    float cornerFinish = max(approach,throat)*smoothstep(-3.6,-1.5,corner.y)
      *(1.-smoothstep(4.8,7.25,corner.y));
    if (cornerFinish>0. && wp.y<.05 && !branch && !west && !upperEva) {
      Tile slab=tileLattice(tileP,vec2(pitch),0.);
      // Estimate a 17 mm joint. Integrate each stripe over its own
      // pixel width so the transverse courses fade without thickening.
      float fleck=(vnoise2(p*33.)-.5)*resolved(.036);
      float halfJoint=.0085+.003*fleck;
      vec2 dist=min(slab.uv,1.-slab.uv)*pitch;
      vec2 cover=clamp(min(vec2(2.*halfJoint),.5*northPixel+halfJoint-dist)/northPixel,0.,1.);
      cover=mix(cover,vec2(2.*halfJoint/pitch),smoothstep(.25*pitch,.65*pitch,northPixel));
      float joint=1.-(1.-cover.x)*(1.-cover.y);
      float wear=(vnoise2(p*8.5)-.5)*resolved(.14);
      vec3 mortar=vec3(.51,.454,.386)*(.98+.24*wear+.28*fleck);
      vec3 fired=c*(1.+.19*wear)+vec3(.018,.019,.016)*smoothstep(-.16,.33,wear);
      c=mix(c,mix(fired,mortar,joint),cornerFinish);
      rough=mix(rough,.94,joint*cornerFinish);
      h-=.0008*joint*cornerFinish*resolved(.027);
    }
    // IMG_2974, looking north from H6. Retain three full 420 mm courses
    // across the existing grid. The irregular pale joints and staining
    // are provisional, with a worn band along the middle and east rows.
    float laneFinish=(1.-smoothstep(.78,1.6,abs(northGrid.y)))
        *smoothstep(9.5,10.6,northGrid.x)*(1.-smoothstep(25.2,27.1,northGrid.x));
    if (!west && !upperEva && !branch && laneFinish>0. && wp.y<.05) {
      Tile slab=tileLattice(tileP,vec2(pitch),0.);
      float seed=hash21(slab.id+19.57);
      vec2 face=slab.local+seed*25.;
      float tooth=(vnoise2(tileP*76.)-.5)*resolved(.025);
      float grain=(vnoise2(face*154.)-.5)*resolved(.014);
      float wear=fbm2(face*7.);
      float pitting=smoothstep(.29,.46,grain);
      float edge=slab.edge+.006*tooth+.004*(vnoise2(tileP*23.)-.5);
      float aa=max(.001,.54*g_fw);
      float mortar=(1.-smoothstep(.009-aa,.013+aa,edge))*resolved(.084);
      float rim=1.-smoothstep(.011,.024,edge);
      float splash=smoothstep(.46,.60,wear+.15*tooth+.27*grain);
      float damp=smoothstep(.17,.74,seed+.19*smoothstep(-.48,.12,-grid.y));
      float stain=damp*(.24+.76*splash)*(1.-.64*rim);
      vec3 fired=mix(vec3(.385,.174,.14),vec3(.54,.272,.194),hash21(slab.id+5.2));
      fired*=.78+.40*wear+.15*grain-.43*pitting;
      fired*=1.-.56*stain-.19*rim;
      vec3 joint=vec3(.61,.568,.493)*(.85+.28*wear+.42*tooth);
      c=mix(c,mix(fired,joint,mortar),laneFinish);
      rough=mix(rough,mix(.83-.19*stain,.98,mortar),laneFinish);
      float relief=.00076*grain-.0006*pitting-.0012*rim-.0024*mortar;
      h=mix(h,relief*resolved(.033),laneFinish);
    }
    if(localFinish>0.) {
      float jr,jh;
      float gardenApron=(1.-smoothstep(1.55,3.2,length(p-vec2(-152.,58.8))))
          *(1.-smoothstep(-.65,-.10,verge.x));
      // The three raised treads are at .20, .40 and .60 m.
      float course=tread ? floor(wp.y*5.+.5) : 0.;
      // Fade in beyond the inspection covers. localFinish already
      // returns to the original south paving between 6 and 9.96 m.
      float lane=mouth ? smoothstep(.95,1.45,sg.x)*smoothstep(-.99,-.94,sg.y)
          *(1.-smoothstep(.66,.71,sg.y)) : 0.;
      // IMG_2539/2540. A deeper red run of clay meets the iron grate.
      // Follow the same grid; the lighter garden apron continues beside it.
      float channel=smoothstep(-2.34,-1.62,verge.x)*(1.-smoothstep(-.32,-.16,verge.x))
        *smoothstep(-1.072,-.79,verge.y)*(1.-smoothstep(.46,.76,verge.y));
      lane=max(lane,.55*channel);
      vec3 jc=junctionClay(tileP-seedOffset,pitch,gardenApron,flight,course,lane,lanePixel,jr,jh);
      // IMG_2342. Irregular darker patches remain near the lawn.
      // Keep the aggregate border, covers and channel independent.
      float runoff=smoothstep(-.31,.25,sg.x)*(1.-smoothstep(1.18,2.04,sg.x))
        *smoothstep(-.72,-.29,sg.y)*(1.-smoothstep(.42,.68,sg.y));
      if (runoff>0.) {
        Tile cell=tileLattice(tileP-seedOffset,vec2(pitch),0.);
        float absorb=hash21(cell.id+vec2(.72,4.15));
        // IMG_2342. Provisional damp band beside the lawn return,
        // broken edges and a few splashes towards the grate.
        vec2 seep=(sg-vec2(.53,.31))/vec2(.97,.68);
        float reach=1.-smoothstep(.43,1.19,length(seep));
        float grain=(vnoise2(p*31.)-.5)*resolved(.06);
        float stain=vnoise2(p*7.5)+.29*grain+.15*(absorb-.5);
        float aa=min(.28,4.*g_fw);
        float patchMask=smoothstep(.565-aa,.645+aa,stain)*resolved(.21);
        float mark=reach*(.52*patchMask+.055*absorb*resolved(.36));
        float drop=min(length(sg-vec2(.133,.126))-.021,
          min(length(sg-vec2(.158,.091))-.009,length(sg-vec2(.520,.193))-.013));
        float splash=(1.-smoothstep(-g_fw,g_fw+.003,drop))*resolved(.023);
        float joint=1.-smoothstep(.008-g_fw,.018+g_fw,cell.edge+.006*grain);
        float wear=joint*(.34+.19*reach)*resolved(.046);
        float darken=runoff*max(max(mark,.50*splash),wear);
        jc*=1.-darken*vec3(.87,1.,.97);
        jr*=1.-.13*darken;
      }
      c=mix(c,jc,localFinish);
      rough=mix(rough,jr,localFinish);
      h=mix(h,jh,localFinish);
      if(foot && abs(verge.x)<.11) edgeD=0.;
    }
    if(west) {
      c*=vec3(.84,.90,.99);
      Tile cell=tileLattice(tileP,vec2(pitch),0.);
      float joint=.005+.003*vnoise2(p*27.);
      float mortar=1.-smoothstep(joint,joint+.005+g_fw,cell.edge);
      float scale=fbm2(p*8.+hash21(cell.id)*13.);
      c*=.84+.32*scale;
      bool ramp=w1.x<${tt(mo.slot)};
      if(ramp) c=mix(c,vec3(.74,.51,.36),.36+.21*vnoise2(p*4.));
      float jointStrength=mix(.42,1.,resolved(.024));
      c=mix(c,(ramp?vec3(.70,.64,.55):vec3(.48,.45,.405))*(.84+.32*scale),mortar*jointStrength);
      // Aggregate crosses the lane under the drain and separates the
      // two tile modules at the transverse path. No clipped half-joints.
      if(cervantesBreak(w1)) edgeD=0.;
    }
    float margin = west ? ${tt(mo.aggregate)} : 0.115;
    float edge = 1.0 - smoothstep(margin - g_fw, margin + 0.005 + g_fw, edgeD);
    float border = edge * smoothstep(-0.01,0.025,apronEdge);
    float grit = mix(0.5, vnoise2(p * 165.0),resolved(0.013));
    if(west) {
      float stone=mix(.5,vnoise2(p*96.),resolved(.019));
      grit=.62*stone+.38*grit;
      c=mix(c,vec3(.39,.365,.33)*(.48+1.04*grit),border);
    } else c = mix(c, vec3(0.295,0.282,0.255) * (0.7 + 0.6 * grit),border);
    h = mix(h, (grit - 0.5) * 0.003,border);
    rough = mix(rough - 0.08,0.94,border);
    float damp = (1.0 - smoothstep(0.0, 0.16, edgeD)) * smoothstep(0.35, 0.65, fbm2(p * 1.5));
    c *= 1.0 - 0.3 * damp;
    rough -= 0.25 * damp;
    // IMG_2286 and 2540. The inset square and cut tile sit in a
    // continuous stone surround behind the physical nosing. End the
    // third cross strip after one course so the landing remains tiled.
    if (tread && tileP.x < pitch+.11) {
      float chip=(vnoise(wp*145.)-.5)*resolved(.014);
      float gravel=(vnoise(wp*79.)-.5)*resolved(.026);
      float weather=vnoise(wp*19.)-.5;
      float tooth=.004*gravel+.003*chip;
      float side=min(verge.y-.063,.618-verge.y)+tooth;
      float behind=abs(tileP.x-pitch-.010)-.032+tooth;
      float sideCover=clamp(.5-side/drainPixel.y,0.,1.);
      float crossCover=clamp(min(.064,.5*drainPixel.x-behind)/drainPixel.x,0.,1.);
      float surround=max(sideCover,crossCover)*(1.-smoothstep(pitch+.05,pitch+.11,tileP.x));
      // The first tile ends in the rear aggregate strip.
      if (tileP.x < pitch) g_elenaClay=1.-surround;
      float contact = 1.-smoothstep(0.,.035,min(verge.y-.02,.78-verge.y));
      vec3 aggregate=vec3(.51,.46,.38)*(1.+.26*weather+.61*gravel+.54*chip);
      c=mix(c,aggregate*(1.-.16*contact),surround);
      h=mix(h,.00036*chip+.00054*gravel,surround);
      rough=mix(rough,.91,surround);
    }
    // IMG_2262/2355 show a single iron channel at the stair foot.
    // Keep its frame and slots on the same surface as the sloping paving.
    // IMG_2540. Filter the existing 148 mm frame at grazing angles so
    // it survives a subpixel projection without widening onto the apron.
    vec2 halfSpan=vec2(.074,.9025);
    vec2 reach=.5*drainPixel-abs(verge+vec2(0.,.1525));
    vec2 cover=clamp(min(2.*halfSpan,reach+halfSpan)/drainPixel,0.,1.);
    float channel=cover.x*cover.y;
    if(channel>0.) {
      // Integrate slot length and both rim strips within the covered width.
      vec3 widths=vec3(.0525,.0585,.0685);
      vec3 fraction=clamp(min(2.*widths,reach.x+widths)/drainPixel.x,0.,cover.x)/cover.x;
      float rib=abs(fract(verge.y/.031)-.5);
      float bars=1.-smoothstep(.007,.017,drainPixel.y);
      float slot=fraction.x*mix(.57,1.-smoothstep(.23,.34,rib),bars);
      float rim=fraction.z-fraction.y;
      // IMG_2196/2287. A warm oxide film crosses the ribs and narrow
      // rim. Keep the same iron colour when individual holes merge.
      float oxide=mix(.5,vnoise2(verge*vec2(12.,6.)),resolved(.12));
      vec3 iron=mix(vec3(.17,.102,.075),vec3(.262,.157,.108),oxide);
      iron*=.81+.38*grit+.26*rim;
      iron=mix(iron,vec3(.008,.005,.0035),slot);
      // Filter the estimated 5 mm panel joints separately from the
      // 31 mm perforation pitch, including oblique views up the lane.
      float joint=abs(fract(verge.y/.465)-.5)*.465;
      float seam=clamp(.5*drainPixel.y+.0025-joint,0.,.005)/drainPixel.y;
      iron*=1.-.8*min(seam,1.);
      float stud=length(vec2(abs(verge.x)-.061,mod(verge.y+.2325,.465)-.2325));
      iron+=vec3(.16,.135,.1)*(1.-smoothstep(.004,.008,stud))*resolved(.018);
      c=mix(c,iron,channel);
      rough=mix(rough,.74,channel);
      h=mix(h,-.001-.002*slot,channel);
    }
  } else if (kind > 1.5 && kind < 2.5) {
    if (elena) c = elenaTile(lp, elenaHall, rough, h, glaze);
    else c = octagonDot(lp, rough, h, glaze);
    if (!elena && edgeD < 0.26 && hw > 1.5) {
      // border: a row of blue-and-white azulejos set in from the wall, a terracotta strip at the wall
      vec2 bp = vec2(lp.x, edgeD);
      if (edgeD > 0.05) {
        vec2 tq = vec2(lp.x / 0.2, (edgeD - 0.05) / 0.2);
        vec2 tid = floor(tq);
        vec2 tf = fract(tq) - 0.5;
        vec3 az = azulejo(tf, step(0.5, hash21(tid + 7.0)));
        float te = min(0.5 - abs(tf.x), 0.5 - abs(tf.y)) * 0.2;
        float g2 = 1.0 - smoothstep(0.002, 0.005, te);
        c = mix(az, vec3(0.16, 0.13, 0.1), g2);
        rough = mix(0.1 + 0.1 * fbm2(lp * 3.0), 0.9, g2);
        glaze = (1.0 - g2) * 0.55;
        h = -g2 * 0.003;
      } else {
        float r2, h2; c = terracottaTile(bp * 2.0, 0.2, 9.0, r2, h2) * 0.8; rough = r2; h = h2; glaze = 0.3;
      }
    }
  } else if (kind > 2.5 && kind < 3.5) {
    // large-format tumbled travertine (60 x 40 cm, staggered): per-slab tone, banded veins, pores, crisp dark joints
    Tile t = tileLattice(p, vec2(0.6, 0.4), 0.5);
    float id = hash21(t.id + 4.0);
    float id2 = hash21(t.id + 19.0);
    float band = fbm2(vec2(p.x * 1.2 + id * 9.0, p.y * 7.0 + id2 * 5.0));
    float vein = smoothstep(0.035, 0.0, abs(band - 0.5));
    vec3 warm = mix(vec3(0.86, 0.76, 0.6), vec3(0.93, 0.86, 0.72), id);
    c = warm * (0.9 + 0.16 * id2) * (0.92 + 0.14 * fbm2(p * 2.5 + id * 5.0));
    c = mix(c, vec3(0.74, 0.62, 0.46), vein * 0.35 * resolved(0.03));
    float pit = smoothstep(0.72, 0.8, vnoise2(p * 38.0 + id * 3.0)) * resolved(0.025);
    c *= 1.0 - pit * 0.22;
    float edgeDirt = 1.0 - smoothstep(0.0, 0.05, t.edge);
    c *= 1.0 - 0.1 * edgeDirt;
    float gw = max(g_fw, 0.001);
    float grout = (1.0 - smoothstep(0.003 - gw * 0.5, 0.0065 + gw, t.edge)) * mix(0.45, 1.0, resolved(0.01));
    c = mix(c, vec3(0.36, 0.31, 0.25), grout);
    rough = mix(0.7 - 0.12 * id, 0.95, grout);
    // lippage, raking-light pores and a soft tumbled surface
    h = (-grout * 0.005 - pit * 0.0012) * resolved(0.01) + fbm2(p * 6.0 + id) * 0.0022 + (id2 - 0.5) * 0.0015 * (1.0 - grout) + vnoise2(p * 90.0) * 0.0004 * resolved(0.015);
  } else if (kind > 4.5) {
    c = brokenStone(p, g_fw, rough, h);
  } else if (kind > 3.5) {
    c = lawn(p, rough, h);
  } else {
    float n = fbm2(p * 3.5);
    // bark-mulched bed with low green moss and fallen leaves, never a black void
    c = vec3(0.26, 0.17, 0.1) * (0.75 + 0.5 * n);
    float moss = smoothstep(0.45, 0.7, fbm2(p * 2.2 + 5.0));
    c = mix(c, vec3(0.09, 0.17, 0.05), moss * 0.3);
    float leaf = smoothstep(0.7, 0.78, vnoise2(p * 13.0 + 3.0)) * resolved(0.05);
    c = mix(c, vec3(0.42, 0.3, 0.13), leaf * 0.6);
    rough = 0.97;
    h = n * 0.01 + vnoise2(p * 40.0) * 0.003;
  }
  for (int i = 0; i < ${Pe.mats}; i++) {
    if (uMatA[i].z <= 0.0) continue;
    vec2 q = p - uMatA[i].xy;
    float ca = cos(uMatA[i].w), sa = sin(uMatA[i].w);
    vec2 m = vec2(ca * q.x + sa * q.y, -sa * q.x + ca * q.y);
    vec2 hlf = vec2(uMatA[i].z, uMatAcross[i]);
    if (abs(m.x) < hlf.x && abs(m.y) < hlf.y && wp.y > -0.05) {
      if (elenaHall) {
        c = elenaMosaic(m, hlf, rough, h);
        glaze = 0.0;
        continue;
      }
      uMatHalf = hlf / min(hlf.x, hlf.y);
      float pr, ph; vec3 pc = pebbles(p, m / min(hlf.x, hlf.y), pr, ph);
      // a thin terracotta-tile kerb frames the mat
      float frame = step(min(hlf.x - abs(m.x), hlf.y - abs(m.y)), 0.035);
      c = mix(pc, vec3(0.42, 0.17, 0.08), frame); rough = mix(pr, 0.8, frame); h = ph; glaze = 0.0;
    }
  }
  if (kind > 0.5 && kind < 2.5) {
    vec2 cell = floor(p / 0.09);
    float hc = hash21(cell);
    float near = 1.0 - smoothstep(0.05, 0.45, edgeD);
    if (hc > 1.0 - 0.10 * near - 0.006) {
      vec2 o = hash22(cell) - 0.5;
      vec2 f = fract(p / 0.09) - 0.5 - o * 0.5;
      float r = length(f * vec2(1.0, 1.6 + hash11(hc * 9.0)));
      float petal = smoothstep(0.2, 0.14, r) * resolved(0.03);
      vec3 pcol = mix(vec3(0.55, 0.03, 0.22), vec3(0.42, 0.10, 0.06), step(0.8, hash11(hc * 3.0)));
      c = mix(c, pcol, petal); rough = mix(rough, 0.6, petal); glaze *= 1.0 - petal; h += petal * 0.0006;
    }
  }
  if (kind > 0.5 && kind < 3.5) {
    // grit and wear in the margins, the odd dry leaf
    float near2 = 1.0 - smoothstep(0.0, 0.3, edgeD);
    float grit = mix(0.25, vnoise2(p * 70.0), resolved(0.02)) * fbm2(p * 4.0);
    c = mix(c, c * vec3(0.72, 0.68, 0.62), near2 * smoothstep(0.15, 0.4, grit) * 0.6);
    rough = mix(rough, 0.9, near2 * 0.5);
    vec2 lc = floor(p / 0.23);
    float hl = hash21(lc + 13.1);
    if (hl > 0.985 - 0.05 * near2) {
      vec2 o = hash22(lc + 2.0) - 0.5;
      float ang = hl * 40.0;
      vec2 f = fract(p / 0.23) - 0.5 - o * 0.4;
      f = vec2(cos(ang) * f.x - sin(ang) * f.y, sin(ang) * f.x + cos(ang) * f.y);
      float leafm = smoothstep(0.05, 0.0, length(f * vec2(1.0, 2.6)) - 0.12) * resolved(0.06);
      vec3 lcol = mix(vec3(0.33, 0.2, 0.07), vec3(0.45, 0.32, 0.12), hash11(hl * 7.0));
      c = mix(c, lcol, leafm); rough = mix(rough, 0.85, leafm); glaze *= 1.0 - leafm; h += leafm * 0.0008;
    }
  }
  // IMG_2713: the pale edge meets broken stone and grass on a curve.
  // Fade across filtered atlas texels instead of thresholding two bump maps.
  float seam = smoothstep(0.26,0.5,plan.g) * (1.0-smoothstep(0.5,0.94,plan.g));
  c = mix(c,vec3(0.72,0.635,0.51),seam);
  h *= 1.0-seam;
  // The continuous pale apron follows the traced waterline, including
  // the concave corners at the ladder pockets.
  float rim = smoothstep(0.33,0.42,plan.b);
  c = mix(c,vec3(0.81,0.731,0.595)*(0.91+0.15*vnoise2(p*36.0)),rim);
  h = mix(h,0.0008*vnoise2(p*36.0),rim);
  float rimAO = 1.0 - 0.34*plan.b*(1.0-rim);
  c *= rimAO;
  s.ao = min(s.ao,rimAO);
  ${pl}
  ${vl}
  s.albedo = c;
  s.rough = clamp(rough, 0.05, 1.0);
  s.height = h;
  s.clear = glaze;
  s.ccRough = 0.14;
  return s;
}`})}function bl(e="terracotta"){return At({key:e,surface:qr+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float r, h;
  vec2 q = abs(wn.y) > 0.7 ? wp.xz : vec2(dot(wp.xz, vec2(-wn.z, wn.x)), wp.y);
  vec2 axis = uCoverA[0].zw;
  vec2 rel = wp.xz - uCoverA[0].xy;
  vec2 local = vec2(dot(rel,axis) + uCoverB[0].x, dot(rel,vec2(-axis.y,axis.x)));
  bool tread = abs(wn.y) > 0.7 && local.x >= 0.0 && local.x <= 1.01 && abs(local.y) <= uCoverB[0].y;
  if (abs(wn.y) > 0.7 && local.x > 1.5 && local.x < 5.6 && abs(local.y) < 2.85) q = local;
  if (tread) q = local * vec2(0.96,1.0);
  g_fw = pfwidth(q);
  s.albedo = terracottaTile(q, 0.24, 3.0, r, h);
  if (tread) s.albedo *= vec3(0.78,0.58,0.54);
  s.rough = r; s.height = h;
  return s;
}`})}function yl(){return At({key:"rubber",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  vec2 f = fract(wp.xz / 0.03) - 0.5;
  float stud = smoothstep(0.32, 0.22, length(f));
  float dust = fbm2(wp.xz * 6.0);
  s.albedo = mix(vec3(0.5, 0.045, 0.03), vec3(0.45, 0.2, 0.15), (1.0 - stud) * dust * 0.35);
  s.rough = 0.8 - stud * 0.15;
  s.height = stud * 0.0025;
  return s;
}`})}function Ml(){return At({key:"roof",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float w = 0.21;
  float col = floor(uv.x / w);
  float u = fract(uv.x / w);
  float off = hash11(col + 0.5) * 0.3;
  float row = floor(uv.y / 0.36 + off);
  float v = fract(uv.y / 0.36 + off);
  float profile = sin(u * 3.14159);
  float cap = step(0.5, mod(col, 2.0));
  float hp = mix(profile * 0.45, profile, cap);
  float lip = smoothstep(0.85, 1.0, v) * 0.4;
  float id = hash21(vec2(col, row));
  vec3 c = mix(vec3(0.40, 0.16, 0.085), vec3(0.58, 0.28, 0.14), id);
  c *= 0.72 + 0.32 * hp;
  float lichen = smoothstep(0.55, 0.75, fbm2(wp.xz * 2.2 + wp.y));
  c = mix(c, vec3(0.42, 0.40, 0.30), lichen * 0.5);
  s.albedo = c;
  s.rough = 0.72;
  s.height = hp * 0.035 - lip * 0.01;
  s.ao = 0.55 + 0.45 * hp;
  return s;
}`})}function x1(e=new xt(.28,.14,.07),o="timber"){return At({key:o,physical:!0,uniforms:{uTone:{value:e}},surface:`
uniform vec3 uTone;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  vec2 q = uv;
  float grain = fbm2(vec2(q.x * 60.0, q.y * 2.5) + vPSeed * 31.0);
  float rings = sin(q.x * 140.0 + grain * 9.0) * 0.5 + 0.5;
  vec3 c = uTone * (0.75 + 0.35 * grain) * (0.9 + 0.12 * rings);
  float bleach = (1.0 - smoothstep(0.0, 0.5, wp.y)) * 0.25 + smoothstep(0.6, 0.85, fbm2(q * 3.0)) * 0.15;
  c = mix(c, c * 1.6 + 0.04, bleach);
  // Lower the contrast between stained rails and panels in the hall.
  vec2 delta = wp.xz - uCoverA[0].xy;
  float along = dot(delta,uCoverA[0].zw);
  float across = abs(dot(delta,vec2(-uCoverA[0].w,uCoverA[0].z)));
  float door = (1.-smoothstep(3.1,3.5,abs(along+1.)))
    * smoothstep(1.58,1.69,across) * (1.-smoothstep(2.55,2.75,across))
    * (1.-smoothstep(2.45,2.7,wp.y));
  c = mix(c, c * .34 + vec3(.036,.012,.005),door);
  s.albedo = c;
  // Only the north-west Elena inset boards carry a negative height seed.
  // Vertical UVs start at the absolute base height. The channels between
  // boards catch less light than the surrounding stile and rail edges.
  if (vPSeed < 0.) {
    float bottom = ${tt(it+Vo)} + (-vPSeed > .85 ? .90 : .10);
    float localY = uv.y-bottom;
    float rail = min(localY,-vPSeed-localY);
    float joint = min(uv.x,.106-uv.x);
    float shade = 1.-smoothstep(.004,.030,rail);
    float bevel = 1.-smoothstep(.001,.009,joint);
    s.albedo *= .83;
    s.ao = (1.-.55*shade)*(1.-.37*bevel);
  }
  s.rough = 0.48 + 0.2 * grain - .16*door;
  s.height = rings * 0.0004 + grain * 0.0008;
  s.clear = 0.35 * (1.0 - bleach);
  s.ccRough = 0.3;
  return s;
}`})}function Va(e,o){return At({key:o,uniforms:{uIron:{value:e}},surface:`
uniform vec3 uIron;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float n = fbm3(wp * 7.0);
  float chip = smoothstep(0.68, 0.74, fbm3(wp * 23.0 + 3.0));
  vec3 c = uIron * (0.8 + 0.4 * n);
  c = mix(c, vec3(0.16, 0.07, 0.035), chip);
  s.albedo = c;
  s.rough = mix(0.42, 0.8, chip);
  s.height = n * 0.0006 - chip * 0.0004;
  return s;
}`})}function zl(){return At({key:"glass",physical:!0,surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float dirt = fbm3(wp * 4.0);
  s.albedo = vec3(0.025, 0.028, 0.03) + vec3(0.03, 0.025, 0.02) * dirt;
  s.rough = 0.06 + 0.12 * dirt;
  // IMG_2287. Frosted, unlit panes on the single garden post.
  vec2 post = wp.xz - vec2(-151.92837,58.49638);
  if (wp.y > 2.80 && wp.y < 3.14 && dot(post,post) < .033) {
    s.albedo = vec3(.39,.415,.394) * (.88+.18*dirt);
    s.rough = .42;
  }
  s.clear = 1.0; s.ccRough = 0.03;
  return s;
}`})}function Sl(){const e=At({key:"awning",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float k = (wp.x + wp.z) / 0.26;
  float w = max(fwidth(k), 0.02);
  float st = smoothstep(0.5 - w, 0.5 + w, fract(k)) - smoothstep(1.0 - w, 1.0, fract(k));
  vec3 c = mix(vec3(0.84, 0.83, 0.78), vec3(0.04, 0.16, 0.48), st);
  c *= 0.9 + 0.12 * fbm2(wp.xz * 3.0 + wp.y);
  s.albedo = c;
  s.rough = 0.85;
  s.trans = 0.0;
  return s;
}`});return e.side=qo,e}function ba(e="leaves",o=.55){const t=At({key:e,translucency:!0,uniforms:{uLeafRough:{value:o}},vertexBegin:`
      vPSway = 0.0;
      {
        vec3 ip = vec3(0.0);
        #ifdef USE_INSTANCING
          ip = instanceMatrix[3].xyz;
        #endif
        float ph = dot(ip, vec3(0.7, 0.3, 0.5));
        float gust = 0.6 + 0.4 * sin(uTime * 0.45 + ip.x * 0.05);
        transformed += vec3(sin(uTime * 1.9 + ph * 3.0), sin(uTime * 2.7 + ph * 5.0) * 0.6, cos(uTime * 1.6 + ph * 2.0)) * 0.03 * uWind * gust * abs(position.y) * 2.0;
      }`,surface:`
uniform float uLeafRough;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float vein = smoothstep(0.03, 0.0, abs(uv.x - 0.5)) * 0.25;
  s.albedo = vec3(1.0) * (0.86 + 0.22 * vnoise2(uv * 6.0 + vPSeed * 40.0)) * (1.0 + vein);
  s.rough = uLeafRough;
  s.trans = 0.75;
  ${e==="fronds"?`
  // IMG_2800 / 2967. The fan pleats overlap at the petiole. Keep
  // their centres deep green and transmit more light at the open tips.
  vec2 fanAxis = normalize(vec2(19.67,33.76));
  vec2 fanPos = wp.xz-vec2(-164.75,18.93);
  float station = dot(fanPos,fanAxis);
  float side = dot(fanPos,vec2(-fanAxis.y,fanAxis.x));
  float bed = smoothstep(32.,33.1,station)*(1.-smoothstep(38.65,39.15,station))
    *smoothstep(.34,.74,side)*(1.-smoothstep(2.35,2.8,side))
    *(1.-smoothstep(1.9,2.4,wp.y));
  float tip = smoothstep(.03,.91,uv.y);
  float folded = abs(dot(wn.xz,fanAxis));
  s.trans *= mix(1.,(.14+.51*tip)*(.63+.37*folded),bed);
  s.albedo *= mix(vec3(1.),mix(vec3(.51,.68,.72),vec3(.86,.98,.91),tip),bed);`:""}
  s.height = vein * 0.0004;
  return s;
}`});return t.side=qo,t}function H1(e=new xt(.2,.15,.11),o="bark"){return At({key:o,uniforms:{uBark:{value:e}},surface:`
uniform vec3 uBark;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float n = fbm3(vec3(wp.x * 9.0, wp.y * 2.0, wp.z * 9.0));
  float f = vnoise(wp * 30.0);
  s.albedo = uBark * (0.65 + 0.6 * n);
  s.rough = 0.9;
  s.height = n * 0.006 + f * 0.0015;
  return s;
}`})}function kl(){return At({key:"pot",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float n = fbm3(wp * 6.0);
  float salt = smoothstep(0.55, 0.8, fbm3(wp * 3.0 + 7.0));
  vec3 c = vec3(0.52, 0.22, 0.11) * (0.8 + 0.35 * n);
  c = mix(c, vec3(0.7, 0.66, 0.6), salt * 0.45);
  s.albedo = c;
  s.rough = 0.85;
  s.height = vnoise(wp * 50.0) * 0.0008;
  return s;
}`})}function $1(e=null,o=new xt(.78,.78,.74),t="ceramic"){return At({key:t,physical:!0,params:e?{map:e}:{},uniforms:{uCer:{value:o}},surface:`
uniform vec3 uCer;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = uCer * (0.95 + 0.08 * fbm3(wp * 5.0));
  s.rough = 0.3;
  s.clear = 0.9; s.ccRough = 0.08;
  return s;
}`})}function Pl(){return At({key:"coping",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float n = fbm3(wp * 3.0);
  float fw = length(fwidth(wp));
  float pit = smoothstep(0.74, 0.82, vnoise(wp * 40.0)) * (1.0 - smoothstep(0.006, 0.015, fw));
  float vein = smoothstep(0.02, 0.0, abs(fbm3(vec3(wp.x * 2.0, wp.y * 10.0, wp.z * 2.0)) - 0.5));
  vec3 c = vec3(0.88, 0.82, 0.69) * (0.93 + 0.1 * n);
  c *= 1.0 - pit * 0.12 - vein * 0.06;
  s.albedo = c;
  s.rough = 0.62 - 0.08 * n;
  s.height = -pit * 0.0006 + n * 0.0012;
  return s;
}`})}function Al(){return At({key:"brass",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  s.albedo = vec3(0.62,0.37,0.11);
  s.metal = 0.63;
  s.rough = 0.32 + 0.1 * vnoise(wp * 70.0);
  return s;
}`})}function Tl(){return At({key:"foliagecore",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  float clump = fbm3(wp * 6.0);
  float blade = vnoise(wp * vec3(38.0,65.0,38.0));
  float detail = smoothstep(0.32,0.76,0.65 * blade + 0.35 * clump);
  s.albedo = mix(vec3(0.009,0.024,0.005),vec3(0.074,0.18,0.029),detail);
  s.height = 0.009 * detail + 0.02 * clump;
  s.rough = 0.88;
  return s;
}`})}function El(){return At({key:"steel",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = vec3(0.56, 0.57, 0.58);
  s.metal = 1.0;
  s.rough = 0.28 + 0.1 * vnoise(wp * 40.0);
  return s;
}`})}function Cl({centre:e,depths:o,steps:t}){return At({key:"water",uniforms:{uBasin:{value:new io(...e,...o)},uFlight:{value:t?new io(...t.start,...t.forward):new io},uBend:{value:new e0(...(t==null?void 0:t.bend)??[0,0],t!=null&&t.bend?2:t?1:0)}},physical:!0,surface:`
uniform vec4 uBasin, uFlight;
uniform vec3 uBend;
float ridgeN(vec2 p){ return 1.0 - abs(vnoise2(p) * 2.0 - 1.0); }
float causticOrganic(vec2 p, float t, float fw){
  vec2 w = vec2(fbm2(p * 0.7 + vec2(t * 0.11, 0.0)), fbm2(p * 0.7 + vec2(3.7, t * 0.09))) * 1.6;
  float a = ridgeN(p * 1.1 + w + t * 0.05);
  float b = ridgeN(p * 2.3 - w * 0.8 + 5.1 - t * 0.07);
  float c = pow(a, 5.0) * 0.65 + pow(b, 6.0) * 0.35;
  return c * (1.0 - smoothstep(0.03, 0.2, fw));
}
float g_sunVisPool(vec3 wp){ return 1.0; }
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  vec2 p = wp.xz;
  float t = uTime;
  // wind ripples: long swell, cross chop and fine cat's-paw octaves
  float h = 0.0;
  h += sin(dot(p, vec2(0.9, 0.45)) * 1.7 + t * 0.9) * 0.004;
  h += (fbm2(p * 1.3 + vec2(t * 0.16, t * 0.07)) - 0.5) * 0.02;
  h += (fbm2(p * 3.4 + vec2(-t * 0.25, t * 0.21)) - 0.5) * 0.009;
  h += (vnoise2(p * 9.0 + vec2(t * 0.6, -t * 0.4)) - 0.5) * 0.0028;
  vec3 V = normalize(wp - cameraPosition);
  vec3 R = refract(V, vec3(0.0, 1.0, 0.0), 1.0 / 1.33);
  float dc = length(p - uBasin.xy);
  float depth = mix(uBasin.z, uBasin.w, smoothstep(0.5, 5.5, dc));
  vec2 fp = p + R.xz / max(-R.y, 0.25) * depth;
  float fw = pfwidth(fp);
  Tile tt = tileLattice(fp, vec2(0.05), 0.0);
  float tres = 1.0 - smoothstep(0.012, 0.03, fw);
  vec3 tile = mix(vec3(0.4, 0.86, 0.88), vec3(0.54, 0.93, 0.94), mix(0.5, hash21(tt.id), tres));
  float gr = (1.0 - smoothstep(0.0015, 0.003 + fw, tt.edge)) * tres;
  tile = mix(tile, vec3(0.86, 0.92, 0.92), gr * 0.25);
  // IMG_2195 shows curved treads in the NE lobe. IMG_2204 shows
  // a straight flight across the north pool's narrow western shoulder.
  bool curved = uBend.z > 1.5;
  vec2 flight = fp - uFlight.xy;
  vec2 bend = fp - uBend.xy;
  float run = curved ? 2.14-length(bend) : dot(flight,uFlight.zw);
  float span = curved ? step(-0.63,bend.x)*step(bend.y,0.17)
                      : 1.0-smoothstep(0.89,0.92,abs(dot(flight,vec2(uFlight.w,-uFlight.z))));
  float steps = step(0.5,uBend.z) * span * step(-0.12,run) * step(run,1.14);
  float tread = clamp(floor(run / 0.38),0.0,2.0);
  float nose = 1.0 - smoothstep(0.012,0.032+fw,abs(mod(run+0.19,0.38)-0.19));
  tile = mix(tile,vec3(0.56,0.91,0.95)-nose*vec3(0.43,0.42,0.24),steps);
  depth = mix(depth,0.21+0.23*tread,steps);
  float cs = causticOrganic(fp * 1.6, t, fw * 1.6);
  // turquoise over the shallows, rich teal-blue in the deep: red goes first, then green
  vec3 absorb = exp(-vec3(1.42, 0.42, 0.14) * depth * 1.7);
  // clear water: the floor colour comes through by absorption (no milky diffuse film on top)
  s.albedo = tile * absorb * (0.5 + 0.75 * cs * g_sunVisPool(wp));
  s.emissive = tile * absorb * vec3(0.03, 0.12, 0.17) * 0.55;
  // Fresnel reflection on the rippled surface: warm amber sky low down, deep blue overhead, and the warm band of
  // sunlit cream / terracotta house fronts around the pool near the horizon (the SSR adds the exact facades on top)
  {
    vec2 e1 = vec2(0.03, 0.0);
    float hc = (fbm2(p * 1.3 + vec2(t * 0.16, t * 0.07)) - 0.5) * 0.02 + (fbm2(p * 3.4 + vec2(-t * 0.25, t * 0.21)) - 0.5) * 0.009;
    float hx = (fbm2((p + e1) * 1.3 + vec2(t * 0.16, t * 0.07)) - 0.5) * 0.02 + (fbm2((p + e1) * 3.4 + vec2(-t * 0.25, t * 0.21)) - 0.5) * 0.009;
    float hz = (fbm2((p + e1.yx) * 1.3 + vec2(t * 0.16, t * 0.07)) - 0.5) * 0.02 + (fbm2((p + e1.yx) * 3.4 + vec2(-t * 0.25, t * 0.21)) - 0.5) * 0.009;
    vec3 Nr = normalize(vec3(-(hx - hc) / 0.03 * 2.2, 1.0, -(hz - hc) / 0.03 * 2.2));
    vec3 Rr = reflect(V, Nr);
    float cosV = clamp(dot(-V, Nr), 0.0, 1.0);
    float F = 0.02 + 0.98 * pow(1.0 - cosV, 5.0);
    float ry = max(Rr.y, 0.0);
    vec3 skyR = mix(vec3(1.0, 0.58, 0.28), vec3(0.3, 0.42, 0.72), smoothstep(0.05, 0.55, ry));
    float az = atan(Rr.z, Rr.x);
    float facade = 0.82 + 0.18 * vnoise2(vec2(az * 14.0, 0.0)) - 0.35 * smoothstep(0.55, 0.62, vnoise2(vec2(az * 40.0, ry * 30.0)));
    vec3 houseR = mix(vec3(1.0, 0.8, 0.55), vec3(0.85, 0.42, 0.25), smoothstep(0.13, 0.16, ry) * 0.7) * facade;
    float band = 1.0 - smoothstep(0.15, 0.2, ry);
    vec3 refl = mix(skyR * 0.75, houseR, band) * uSunColor * 0.16;
    s.emissive += refl * F * 2.3;
    s.albedo *= 1.0 - F * 0.6;
  }
  // golden sun glints dancing on the ripple crests (stronger toward grazing view)
  float gl = vnoise2(p * 6.0 + vec2(t * 0.7, -t * 0.5)) * vnoise2(p * 9.5 - vec2(t * 0.4, t * 0.6));
  float gl2 = vnoise2(p * 17.0 + vec2(-t * 0.9, t * 0.8));
  float glint = smoothstep(0.6, 0.7, gl) * smoothstep(0.66, 0.8, gl2) * (1.0 - smoothstep(0.03, 0.09, pfwidth(p)));
  float graze = 1.0 - abs(V.y);
  // crisp golden sparkles on the sunward ripple crests
  float sunward = 0.6 + 0.4 * max(dot(normalize(vec2(uSunDir.x, uSunDir.z)), normalize(V.xz)), 0.0);
  s.emissive += uSunColor * vec3(1.0, 0.72, 0.36) * glint * (0.5 + 2.2 * graze * graze) * 2.4 * sunward;
  s.rough = 0.02;
  s.clear = 1.0; s.ccRough = 0.02;
  s.height = h * (1.0 - smoothstep(0.02, 0.1, pfwidth(p)) * 0.5);
  return s;
}`})}function Il(){return At({key:"pooltile",physical:!0,surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  vec2 q = vec2(uv.x, wp.y);
  Tile t = tileLattice(q, vec2(0.025), 0.0);
  float fw = pfwidth(q);
  float tres = 1.0 - smoothstep(0.006, 0.015, fw);
  vec3 c = mix(vec3(0.38, 0.72, 0.8), vec3(0.55, 0.86, 0.9), mix(0.5, hash21(t.id), tres));
  // blue waterline band
  c = mix(c, vec3(0.08, 0.26, 0.6), step(-0.08, wp.y) * step(wp.y, -0.02));
  float gr = (1.0 - smoothstep(0.0012, 0.0024 + fw, t.edge)) * tres;
  c = mix(c, vec3(0.75), gr * 0.5);
  s.albedo = c;
  s.rough = 0.25;
  s.clear = 1.0; s.ccRough = 0.05;
  s.height = -gr * 0.0008;
  return s;
}`})}function Gc(e=6){return At({key:"lanternglass",uniforms:{uGlow:{value:e}},surface:`
uniform float uGlow;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = vec3(0.6, 0.5, 0.35);
  s.rough = 0.15;
  s.emissive = vec3(1.0, 0.62, 0.28) * uGlow * (0.94 + 0.06 * sin(uTime * 7.0 + wp.x * 3.0));
  return s;
}`})}function Dl(){const e=At({key:"lanternpane",transparent:!0,surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  vec3 V = normalize(cameraPosition - wp);
  float f = pow(1.0 - abs(dot(V, wn)), 3.0);
  float seed = fbm3(wp * 30.0);
  // The single Elena pendant is unlit in IMG_2520. A translucent
  // neutral pane catches daylight without the shared amber flicker.
  vec2 rel = wp.xz - uCoverA[0].xy;
  if (dot(rel,rel) < 6.25 && abs(dot(rel,uCoverA[0].zw)+1.925) < .12) {
    s.albedo = vec3(.49,.51,.48) * (.7+.45*seed);
    s.alpha = .23+.40*f+.09*seed;
    s.rough = .27;
    return s;
  }
  s.albedo = vec3(0.9, 0.62, 0.3);
  s.alpha = 0.28 + 0.4 * f + 0.1 * seed;
  s.rough = 0.12;
  s.emissive = vec3(1.0, 0.55, 0.22) * (0.9 + 0.5 * seed) * (0.96 + 0.04 * sin(uTime * 9.0));
  return s;
}`});return e.transparent=!0,e.depthWrite=!1,e.side=qo,e}function sn(e,o){return At({key:o,uniforms:{uCloth:{value:e}},surface:`
uniform vec3 uCloth;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float weave = sin(uv.x * 900.0) * sin(uv.y * 900.0);
  s.albedo = uCloth * (0.9 + 0.1 * fbm3(wp * 4.0));
  s.rough = 0.9;
  s.height = weave * 0.0002;
  return s;
}`})}function ql(){return At({key:"coir",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  vec2 q = wp.xz;
  float f = vnoise2(q * vec2(260.0, 70.0)) * vnoise2(q * vec2(70.0, 260.0));
  float n = fbm2(q * 6.0);
  vec3 c = vec3(0.34, 0.22, 0.1) * (0.65 + 0.7 * f) * (0.85 + 0.3 * n);
  c = mix(c, c * vec3(0.7, 0.66, 0.6), smoothstep(0.45, 0.8, fbm2(q * 2.0 + 3.0)) * 0.5);
  // worn, trodden centre (flattened, paler, dusty) and frayed darker edges where the fibre has broken off
  float trod = smoothstep(0.55, 0.85, fbm2(q * 3.5 + 1.7));
  c = mix(c, vec3(0.42, 0.33, 0.21), trod * 0.45);
  float fray = smoothstep(0.6, 0.9, vnoise2(q * 45.0)) * smoothstep(0.5, 0.75, fbm2(q * 9.0 + 4.0));
  c = mix(c, c * 0.45, fray * 0.6);

  // IMG_2537 faces north through the western pair of recesses.
  // Approximate the contrasting woven motifs on the existing insets.
  vec2 rel = wp.xz - vec2(${tt(lt.ox)},${tt(lt.oz)});
  vec2 axis = vec2(${tt(lt.ax)},${tt(lt.az)});
  float across = dot(rel, vec2(-axis.y,axis.x));
  float mid = across > 0. ? ${tt(In.find(e=>e.side>0).bays[1])}
                          : ${tt(In.find(e=>e.side<0).bays[1])};
  vec2 matP = vec2(dot(rel,axis)-mid,abs(across)-${tt(It+.515)});
  float aa = max(pfwidth(matP),.001);
  if (wn.y > .9 && abs(wp.y - ${tt(it+Vo+.019)}) < .002
      && max(abs(matP.x),abs(matP.y)) < .30) {
    vec3 dye = vec3(.22,.027,.021);
    if (across > 0.) {
      // IMG_2537 crop: broken loops and angular marks on alternating
      // diagonals. Suggest the large printed strokes, not fine text.
      vec2 diagonal = vec2(matP.x+matP.y,matP.x-matP.y)*.7071;
      float row = floor(diagonal.y/.147+.5);
      vec2 mark = mod(diagonal+vec2(.064+.056*row,.0735),vec2(.128,.147)) - vec2(.064,.0735);
      float roundMark = abs(length(mark*vec2(1.19,.87))-.041);
      vec2 a = abs(mark);
      float bars = min(abs(a.x-.038),a.y);
      float angular = max(bars,max(a.x-.042,a.y-.051));
      float comb = max(min(abs(mark.x+.036),min(a.y,abs(a.y-.048))),max(a.x-.038,a.y-.05));
      float indexMark = mod(floor(diagonal.x/.128+.5+.4375*row)+row,3.);
      float stroke = indexMark<1. ? roundMark : (indexMark<2. ? angular : comb);
      // aa is the full longest pixel footprint. The half-width
      // keeps a dark printed core at the shallow angle across the hall.
      float ink = 1.-smoothstep(.014-.5*aa,.020+.5*aa,stroke);
      float worn = clamp(.054+.37*fray+.23*trod-.16*f,.005,.58);
      vec3 weave = mix(vec3(.63,.342,.142),vec3(.009,.006,.005),ink*(1.-worn));
      c = weave * (.64 + .74*f + .36*n);
    } else {
      float seal = length(matP + vec2(0.,.13))-.063;
      float stem = max(abs(matP.x)-.009,matP.y+.13);
      c = mix(c,dye*(.67+f),1.-smoothstep(-aa,aa,min(seal,stem)));
    }
  }
  // IMG_2197/2799. Provisional contact shade where the trained pair
  // intersects the soil at y=.138. Keep it off vertical kerbs and mats.
  if (wn.y > .9 && abs(wp.y-.138)<.002) {
    float stemA = 1.-smoothstep(.066,.174,distance(q,vec2(-143.58727,53.67084)));
    float stemB = 1.-smoothstep(.044,.145,distance(q,vec2(-143.42179,53.60127)));
    s.ao *= 1.-.25*max(stemA,stemB);
  }
  s.albedo = c;
  s.rough = 0.98;
  s.height = f * 0.004 * (1.0 - 0.6 * trod) - fray * 0.003;
  return s;
}`})}function _l(){return At({key:"soilmound",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  vec2 q = wp.xz + wp.y * 0.7;
  float n = fbm2(q * 4.0);
  float crumbs = vnoise2(q * 60.0);
  vec3 c = vec3(0.1, 0.065, 0.04) * (0.7 + 0.6 * n) * (0.8 + 0.4 * crumbs);
  float chip = smoothstep(0.72, 0.8, vnoise2(q * 18.0 + 4.0));
  c = mix(c, vec3(0.3, 0.19, 0.1), chip * 0.6);
  float peb = smoothstep(0.86, 0.9, vnoise2(q * 34.0 + 9.0));
  c = mix(c, vec3(0.45, 0.42, 0.38), peb * 0.7);
  float leaf = smoothstep(0.82, 0.86, vnoise2(q * 11.0 + 2.0));
  c = mix(c, vec3(0.4, 0.27, 0.1), leaf * 0.55);
  s.albedo = c;
  s.rough = 0.97;
  s.height = n * 0.02 + crumbs * 0.004 + chip * 0.003 + peb * 0.004;
  return s;
}`})}function Gl(e,o,t){const n=e.painted,s=e.ironBlack,a=e.timberDark;t(e.ironGreen,33.11,33.44,.203,.41,1.53,1.89),t(s,33.15,33.4,.193,.21,1.76,1.8),t(e.ironGreen,33.09,33.46,.182,.42,1.883,1.92),t(e.brass,33.24,33.29,.193,.21,1.615,1.65),Dn(o(n),Array.from({length:25},(d,v)=>{const f=-5.22+v*.052,r=2.98-.4*(f+4.6)**2;return[[11.72,2.69,f],[11.72,r,f],[11.36,r,f],[11.36,2.69,f]]}));for(let d=0;d<12;d++){const v=-5.074+d*.079;t(a,11.51,11.55,v,v+.075,.805,2.73)}t(e.brass,11.45,11.53,-4.4,-4.25,1.72,1.756);for(const d of[-5.66,-3.39]){t(n,11.65,11.78,d-.63,d+.63,4,5.92),t(a,11.63,11.66,d-.5,d+.5,4.1,5.72);for(let v=0;v<24;v++)t(a,11.592,11.633,d-.48,d+.48,4.11+v*.066,4.161+v*.066);t(n,11.55,11.79,d-.66,d+.66,5.73,5.85)}function c(d,v,f,r,i,u,w){const b=d-f/2,g=d+f/2,m=(P,z,x,k,E,I,D)=>t(P,z,x,v+(u>0?k:-E),v+(u>0?E:-k),r+I,r+D),y=w==="gate";y||m(e.glass,b,g,0,.035,0,i);for(const P of[b-.06,g])m(n,P,P+.06,-.012,y?.11:.122,-.04,i+.065);if(m(n,b-.09,g+.09,0,.11,i,i+.085),m(e.terracotta,b-.08,g+.08,0,.14,-.04,0),w==="grille"){for(let P=b;P<=g;P+=.106)m(s,P,P+.016,.118,.134,0,i);for(const P of[0,.19,i*.53,i-.18,i-.025])m(s,b,g,.104,.126,P,P+.024);for(const P of[b,g-.032])m(s,P,P+.032,.035,.14,0,i);m(a,d-.024,d+.024,.034,.06,0,i);return}const M=Math.ceil(f/.088);for(let P=0;P<M;P++){const z=b+P*f/M;m(P%5===1?e.timberBench:a,z,z+f/M-.003,.034,.063,.01,i)}for(const P of[b,d-.024,g-.048])m(a,P,P+.048,.06,.081,0,i);if(y){for(const P of[.01,i-.13])m(a,b,g,.064,.085,P,P+.112);m(e.brass,g-.14,g-.084,.064,.108,.89,1.04),m(e.steel,g-.22,g-.085,.106,.135,.96,.985)}else for(let P=.07;P<i-.06;P+=.06)m(a,b+.04,g-.04,.061,.09,P,P+.039)}c(12.43,-1.96,.89,.78,2.1,1,"gate"),c(6.5,3.58,.94,.77,1.92,-1,"gate"),c(19.7,4.54,1.54,.65,2,-1,"gate"),c(25.515,1.14,1,.57,2.1,-1,"gate"),c(29.245,1.92,1.05,.87,2.09,-1,"gate"),c(32.49,.61,.83,.57,2.1,-1,"gate");for(const[d,v,f]of[[14.91,-1.8,1.27],[18.42,-1.5,1.34],[25.37,-1.49,1.56],[28.18,-1.49,1.14],[33,-2.27,1.14]])c(d,v,f,1.58,1.55,1,"grille");for(const[d,v,f]of[[12.63,-1.8,1.07],[15,-1.8,1.26],[19.45,-1.5,.91],[24.9,-1.49,1.3],[28.14,-1.49,1.18],[31.35,-1.8,.97]])c(d,v,f,4.19,1.56,1,"shutter");for(const[d,v]of[[17,4.79],[21.8,4.79],[26,3.14],[30.7,.99]])c(d,v,1.38,4.05,1.63,-1,"shutter");for(const[d,v,f]of[[11.69,16.3,-1.8],[16.3,29.54,-1.49],[29.54,32,-1.8],[32,34.2,-2.27]])t(n,d,v,f-.22,f+.108,6.18,6.36),t(n,d,v,f-.16,f+.045,6.36,6.47);t(n,11.76,13.12,-1.82,-1.36,2.99,3.09);for(const d of[11.87,12.91])t(a,d,d+.078,-1.8,-1.38,2.89,2.99);t(e.awning,14.1,15.68,-1.81,-1.28,3.19,3.235),t(e.awning,14.1,15.68,-1.31,-1.28,3.06,3.2);for(const d of[29.55,31.97]){const v=d<31;t(n,v?d-.03:32,v?29.68:32.18,-1.9,-1.635,.32,1.15),t(n,v?d:32,v?29.68:d+.17,-1.86,-1.67,1.15,3.2),t(n,d-.03,d+.2,-1.9,-1.64,1.57,1.606)}Dn(o(n),Array.from({length:43},(d,v)=>{const f=Math.cos(Math.PI*(1-v/42)),r=30.845+1.155*f,i=3.12-.63*(1-Math.sqrt(1-f*f));return[[r,i,-2.08],[r,3.15,-2.08],[r,3.15,-1.765],[r,i,-1.765]]})),t(e.soil,27.25,27.94,.875,1.035,.82,.961),t(n,27.19,28,.832,.875,.42,.998);for(const d of[27.19,27.94])t(n,d,d+.06,.875,1.035,.42,.998);for(const[d,v]of[[24.24,25.01],[26.02,28.42],[29.84,32.04]])t(n,d,v,.947,1.08,.41,.91),t(n,d,v,.932,1.08,.91,.938);t(n,31.41,31.91,-3.501,-3.48,1.04,1.42),t(e.steel,31.45,31.87,-3.481,-3.474,1.08,1.385),t(s,31.95,32.02,-1.88,-1.21,2.95,3.006),t(s,31.85,32.09,-1.46,-1.2,2.86,2.95),t(e.lanternPane,31.88,32.06,-1.43,-1.22,2.59,2.86),t(s,31.855,32.08,-1.45,-1.19,2.54,2.59);for(const d of[31.86,32.056])for(const v of[-1.44,-1.226])t(s,d,d+.02,v,v+.02,2.58,2.89);const l=Va(new xt(.19,.082,.054),"eva-oxide");l.name="oxidised-iron";const p=ul();p.name="cast-lid";const h=o(p);for(let d=0;d<48;d++){let v=function(i,u){const w=29.99+Math.cos(i)*.192;return[w,pe(w)+u,-.63+Math.sin(i)*.192]};const f=d*Math.PI/24,r=(d+1)*Math.PI/24;for(const i of[1,-1]){const u=i>0?.004:-.01,w=[0,i,0],b=h.vertex([29.99,pe(29.99)+u,-.63],w,0,0),g=m=>h.vertex(v(m,u),w,.192*Math.cos(m),.192*Math.sin(m));h.tri(b,g(i>0?r:f),g(i>0?f:r))}h.quad(v(f,-.01),v(f,.004),v(r,.004),v(r,-.01))}for(const[d,v,f]of[[0,9.79,-1.06],[0,Cn,1.06],[ms[1],5.95,1.06],[7.05,18.9,1.06],[20.5,24.24,1.06]])for(let r=d;r<v;r+=.54){const i=Math.min(v,r+.54);t(n,r,i,f-.06,f+.06,.21,pe(r)+.114),t(n,r,i,f-.049,f+.049,pe(r)+.112,pe(r)+.124)}for(const d of[.45,26.08]){const v=pe(d);for(let f=0;f<57;f++)t(l,d-.055,d+.055,-1+f*.035,-.982+f*.035,v-.004,v+.007);for(const f of[d-.066,d+.055])t(l,f,f+.011,-1,1,v-.008,v+.008)}for(const[d,v,f]of[[2.6,-1.9,.63],[2.2,-2.7,.57],[31.92,.24,.29],[30.7,-.08,.26]]){const r=pe(d)+(d<4?.075:.007);t(l,d-f/2,d+f/2,v-f*.42,v+f*.42,r-.03,r),t(l,d-f*.46,d+f*.46,v-f*.38,v+f*.38,r,r+.004);for(let i=-5;i<=5;i++){const u=d+i*f*.075;t(l,u-.004,u+.004,v-f*.34,v+f*.34,r+.004,r+.006)}}for(const[d,v]of[[9.77,-1.58],[2.2,-3.35],[1.8,-1.76]]){const f=pe(d),r=d===1.8?2.83:.61;if(t(e.ironGreen,d-.065,d+.065,v-.065,v+.065,f,f+r),t(e.lanternPane,d-.11,d+.11,v-.11,v+.11,f+r-.16,f+r+.042),t(s,d-.133,d+.133,v-.133,v+.133,f+r+.04,f+r+.086),r>1){for(let i=0;i<9;i++){const u=.18-.017*i;t(s,d-u,d+u,v-u,v+u,f+r+.086+i*.02,f+r+.106+i*.02)}t(e.steel,d-.16,d+.16,v-.02,v+.086,f+2.28,f+2.39)}}}const _r=()=>At({key:"eva-pressed-clay",surface:Gi+`
PS pilotSurface(vec3 wp,vec2 uv,vec3 n){
  PS s=newPS();
  vec2 p=uv-vec2(${tt(re.end)},0.);
  float fw=max(.0004,pfwidth(p));
  float face=floor(vPSeed+.5);
  bool porch=face==${tt(re.face.porch)};
  bool tread=face==${tt(re.face.tread)};
  float approach=smoothstep(${tt(re.blendStart)},${tt(re.end)},uv.x);
  float pitch=(porch||tread)?${tt(re.porch.pitch)}:${tt(re.clay.pitch)};
  if(!porch&&!tread) p=evaGrid(p,approach);
  Tile t=tileLattice(p,vec2(pitch),0.);
  float id=hash21(t.id);
  float fine=vnoise2(p*184.);
  float mottle=fbm2(p*4.2+id*12.);
  float joint=(porch||tread)?${tt(re.porch.halfJoint)}:mix(${tt(re.clay.halfJoint)},${tt(re.ramp.halfJoint)},approach);
  float chips=smoothstep(.68,.84,vnoise2(p*39.))*(1.-smoothstep(.004,.019,fw));
  float edge=t.edge+(fine-.5)*.004-.009*chips;
  float clay=smoothstep(joint-.65*fw,joint+.65*fw+.002,edge);
  float lip=smoothstep(.011,.026,edge);
  vec3 col=mix(vec3(.42,.164,.095),vec3(.61,.295,.182),id);
  col*=.79+.37*mottle+.09*fine;
  if(uv.x<5.){
    float crack=abs(p.y-.34*sin(uv.x*2.6)-.056*vnoise2(p*15.)-.11);
    col*=1.-.68*(1.-smoothstep(.001,.003+fw*.42,crack))*(1.-smoothstep(1.3,2.2,uv.x));
  }
  float pits=smoothstep(.78,.91,fine)*(1.-smoothstep(.003,.012,fw));
  float wear=fbm2(p*2.6+4.);
  col=mix(col,vec3(.7,.47,.32),(.14+.28*chips)*(1.-lip));
  col*=1.-.29*smoothstep(.60,.78,fbm2(p*7.+id*8.));
  col*=1.-.48*pits-.28*smoothstep(.61,.79,wear);
  vec3 mortar=vec3(.37,.348,.305)*(.75+fine*.44);
  mortar=mix(mortar,vec3(.17,.14,.11),approach);
  col*=mix(vec3(1.),vec3(.93,.89,.81),approach);
  s.albedo=mix(mortar,col,clay);
  s.height=clay*(.002+.002*lip-.001*pits)+.0007*fine;
  if(porch){
    s.albedo=porchInsert(s.albedo,t.local,fw);
  }else if(!tread && abs(uv.y)>${tt(re.clay.halfBand)} && (abs(uv.y)<=1. || (uv.x>=29.54 && uv.x<=30.82 && uv.y< -1.))){
    s.albedo=mix(mortar*(.64+.52*fine),s.albedo,approach);s.height=.002*fine;
  }
  s.ao=1.-.38*smoothstep(.84,1.,abs(uv.y))*(1.-step(1.001,abs(uv.y)));
  s.rough=.91-.24*clay+.09*mottle;
  return s;
}`}),Gr=()=>At({key:"eva-lime",surface:`
PS pilotSurface(vec3 wp,vec2 uv,vec3 n) {
  PS s=newPS();
  vec2 q=abs(n.y)>.8?wp.xz:vec2(dot(wp.xz,vec2(-n.z,n.x)),wp.y);
  float along=dot(wp.xz-vec2(-167.692,120.859),vec2(.855634,-.517582));
  float y=wp.y-(.81-.2*smoothstep(10.,18.,along)-.1*smoothstep(18.,35.,along));
  float grain=vnoise2(q*108.);
  float drag=fbm2(q*vec2(16.,2.4));
  float wash=fbm2(q*2.35);
  float dirt=(1.-smoothstep(.01,.22+drag*.19,y))*step(abs(n.y),.6);
  s.albedo=vec3(.921,.907,.86)*(.934+.091*wash+.042*grain);
  s.albedo*=1.-dirt*(.15+drag*.24);
  s.ao=1.-.48*exp(-max(0.,y)*10.);
  s.height=.0021*wash+.0007*grain+.0008*drag;
  s.rough=.86+.08*wash;
  return s;
}`}),Rr=()=>At({key:"eva-earth",surface:`
PS pilotSurface(vec3 wp,vec2 uv,vec3 n){
  PS s=newPS();
  float dry=fbm2(wp.xz*3.7);
  float grit=vnoise2(wp.xz*132.);
  float grit2=vnoise2(wp.xz*53.);
  s.albedo=mix(vec3(.056,.028,.016),vec3(.28,.183,.09),dry)*(.49+.82*grit+.2*grit2);
  s.albedo+=.11*smoothstep(.75,.88,grit2);
  s.rough=.965;
  s.height=.004*grit+.008*grit2+.013*dry;
  return s;
}`});function Rl(e,o=1,t=!0){const n=new go;n.name="W2",n.position.set(Fe.ox,0,Fe.oz),n.rotation.y=Math.atan2(-Fe.az,Fe.ax);const s=_r(),a=Gr(),c=Rr(),l=new Map;function p(z){return l.has(z)||l.set(z,new Bt),l.get(z)}function h(z,x,k,E,I,D,T){p(z).box(x,D,E,k,T,I)}function d(z,x,k,E,I,D=0,T=!1){const A=[x,...Vn.filter(G=>G>x&&G<k),k];function C(G,W){return[G,pe(G)+D,W+(T?xo(G):0)]}for(let G=1;G<A.length;G++){const W=A[G-1],q=A[G];p(z).quadUV(C(W,E),C(W,I),C(q,I),C(q,E),[W,E],[W,I],[q,I],[q,E])}}let v=0;for(const z of re.drains)d(s,v,z-re.drainHalfWidth,-1,1),d(e.ironBlack,z-re.drainHalfWidth,z+re.drainHalfWidth,-1,1),v=z+re.drainHalfWidth;d(s,v,Ge,-1,1,0,!0);const f=z=>{const[x,k]=bt(Fe,...J(Po,re.ramp.end,-z));return[x,.5,k]};p(s).quadUV([Ge,pe(Ge),xo(Ge)-1],[Ge,pe(Ge),xo(Ge)+1],f(1.05),f(-1.05),[Ge,-1],[Ge,1],[Ge+re.gate-re.ramp.end,1.05],[Ge+re.gate-re.ramp.end,-1.05]),d(e.lawn,0,9.9,-6,-1,.07);for(const[z,x,k]of[[0,Cn,3.6],[ms[1],5.95,3.6],[7.05,15.19,3.6],[15.19,18.9,4.63],[20.5,24.24,4.63]])d(c,z,x,1,k,.06);for(const[z,x,k]of[[5.95,7.05,3.6],[18.9,20.5,4.63]]){d(s,z,x,1,k);for(const E of[z-.11,x])h(a,E,E+.11,1.1,k,.25,pe(E)+.115)}d(s,20.78,23.61,-1.5,-1),d(s,11.45,16.3,-1.82,-1),d(s,9.9,11.45,-5.15,-1),h(a,9.79,9.9,-6,-1,.26,pe(9.9)+.12),d(c,9.9,11.45,-6,-5.15,.06),h(a,9.9,11.45,-5.25,-5.15,.26,.918),d(s,24.24,29.5,1,1.24),h(a,24.32,28.55,1.21,3.24,.3,.67);function r(z,x,k,E,I=2){h(a,z,x,k,E,0,pe((z+x)/2)+I)}r(2.9,3.12,3.6,10.1);for(const z of[6.5,10.84,15.19])r(z,z+.19,3.71,10.4,1.86);r(2.9,6.025,3.49,3.71),r(6.975,15.19,3.49,3.71),r(15.19,15.41,3.6,4.72),r(15.19,18.9,4.51,4.73),r(20.5,24.25,4.51,4.73),h(e.timber,6.025,6.975,3.58,3.67,.73,2.69),h(e.timber,18.9,20.5,4.54,4.65,.6,2.68),r(11.66,11.86,-6.35,-1.801,5.7),r(11.45,11.69,-6.2,-5.075),r(11.45,11.69,-4.125,-1.78),h(e.timber,11.54,11.64,-5.075,-4.125,.8,2.75),r(11.69,11.92,-3.52,-1.8,5.68),r(12.94,16.3,-3.52,-1.8,5.68),h(e.timberDark,11.92,12.94,-3.52,-1.96,.72,2.91),h(a,11.92,12.94,-3.52,-1.8,2.91,6.45),h(e.terracotta,11.92,12.94,-2,-1.77,.56,.78),r(16.3,20.78,-3.51,-1.5,5.65),r(23.61,29.54,-3.51,-1.49,5.72),h(a,20.78,23.61,-3.52,-1.49,3.66,6.31);for(const[z,x]of[[16.3,20.78],[23.61,29.54]]){h(e.painted,z,x,-1.5,-1,0,pe(z)+.29);const E=pe(z)+.29;h(c,z+.066,x-.066,-1.5+.01,-1.078,E,E+.022),h(a,z,x,-1.078,-.992,E,E+.067);for(const I of[z,x-.066])h(a,I,I+.066,-1.5,-1.078,E,E+.067)}r(29.54,29.68,-3.51,-1.8,5.77),r(32,34.2,-3.51,-2.27,5.77),h(a,29.68,32,-3.51,-1.8,3.13,6.31);function i(z,x,k,E,I,D,T=re.face.tread){const A=p(e.terracotta),C=[[z,D,k],[z,D,E],[x,D,E],[x,D,k]],G=C.map(([q,,_])=>[q,I,_]);A.quad(G[3],G[2],G[1],G[0]);for(let q=0;q<4;q++){const _=(q+1)%4;A.quad(G[q],G[_],C[_],C[q])}const W=p(s);W.seed=T,W.quadUV([z,D,k],[z,D,E],[x,D,E],[x,D,k],[z,k],[z,E],[x,E],[x,k]),W.seed=re.face.lane}i(29.68,32,-3.51,-1.8,.3,.82,re.face.porch),h(e.painted,29.68,30.82,-1.8,-1.25,.3,.68),h(e.painted,29.68,30.82,-1.8,-1.57,.68,.804),i(29.68,30.82,-1.57,-1.235,.68,.696),i(29.68,30.82,-1.8,-1.56,.804,.82);const u=(z,x)=>[z,pe(z)+x,xo(z)-1],w=(z,x)=>[[30.82,x,-1.8],u(30.82,z),u(32,z),[32,x,-1.8]];Ze(p(e.painted),w(0,.805),0,.32);const b=dl();b.name="porch-mat",Ze(p(b),w(.015,.82),.015);for(const[z,x,k]of[[29.54,29.68,-1.81],[29.68,30.82,-1.25]]){const E=(D,T)=>[D,pe(D),T],I=D=>xo(D)-1;p(s).quadUV(E(z,k),E(z,I(z)),E(x,I(x)),E(x,k),[z,k-xo(z)],[z,-1],[x,-1],[x,k-xo(x)])}function g(z,x,k,E,I,D){const T=(A,C)=>[A,pe(A)+I,C];Ze(p(D),[T(z,E),T(z,xo(z)-1-k),T(x,xo(x)-1-k),T(x,E)],0,.25)}const m=34.18,y=(z,x)=>[z,pe(z)+.19,x];g(32.08,m-.08,0,-2.27,.17,a),Ze(p(c),[y(32.08,-2.27),y(32.08,xo(32.08)-1.081),y(m-.08,xo(m-.08)-1.081),y(m-.08,-2.27)],.02);for(const z of[32,m-.08])g(z,z+.08,0,-2.27,.24,a);const M=(z,x)=>[z,pe(z)+.24,xo(z)-1-x];Ze(p(a),[M(32.08,.081),M(32.08,0),M(m-.08,0),M(m-.08,.081)],.07),g(m,Ge,0,-1.96,.17,a),r(34.18,Ge,-2.32,-1.91,2.27);const P=Ge-32.94;p(a).obox(32.94+P/2,.85,.985,-.1724,P*1.024,1,0,2.78),d(s,29.5,Ge,1,1.5,0,!0),r(24.24,25.01,1.04,1.23,2.08),r(26.02,28.65,1.04,1.23,2.08),r(24.24,24.44,1.23,3.43,2.08),r(24.24,28.65,3.14,3.43,5.68),h(e.timberDark,25.01,26.02,1.14,1.24,.5,2.68),Dn(p(e.painted),Array.from({length:31},(z,x)=>{const k=24.82+x*.047,E=2.91-.31*(k-25.5)**2;return[[k,2.66,.98],[k,E,.98],[k,E,1.32],[k,2.66,1.32]]}));for(const z of[24.9,26.02])h(a,z,z+.11,.986,1.31,.32,2.69);for(const[z,x]of[[24.24,24.9],[26.13,28.42]])h(a,z,x,1.006,1.262,2.61,2.716);h(a,24.207,24.47,1.262,3.19,2.61,2.716),r(29.84,32.04,.99,3.43,5.68),h(a,28.65,29.84,1.04,3.42,3.01,6.26),h(e.timberDark,28.65,29.84,1.92,3.42,.45,3.01),h(e.painted,28.65,29.84,.93,1.96,.45,.71),h(e.painted,28.65,29.84,1.22,1.96,.71,.87),h(a,28.42,28.65,1.04,3.43,.42,6.26),h(e.timberDark,32.04,32.94,.61,3.42,.45,2.7),h(a,32.04,32.94,.46,3.42,2.7,6.26),h(e.terracotta,32.04,32.94,.43,.66,.4,.57),h(a,31.91,32.04,.46,1.02,.31,6.26),h(a,32.94,33.05,.44,1.03,.31,6.26),i(28.65,29.84,.918,1.23,.71,.725),i(28.65,29.84,1.216,1.96,.87,.885),Gl(e,p,h),t&&Cr(p,e,o);for(const[z,x]of l){const k=new Ht(x.build(),z);k.name=z===s?"W2-clay":z===a?"W2-lime":z===c?"W2-earth":"W2-"+(Object.keys(e).find(E=>e[E]===z)??(z.name||"leaves")),k.castShadow=k.receiveShadow=!0,n.add(k)}return n}function Wl(e,o){const t=new go;t.name="W2-planting",t.position.set(Fe.ox,0,Fe.oz),t.rotation.y=Math.atan2(-Fe.az,Fe.ax);const n=new Map;Cr(c=>(n.has(c)||n.set(c,new Bt),n.get(c)),e,o);const s=new Set(Object.values(e)),a=Array.from(n,([c,l])=>{const p=new Ht(l.build(),c);return p.name="W2-"+(Object.keys(e).find(h=>e[h]===c)??"leaves"),p.castShadow=p.receiveShadow=!0,t.add(p),p});return n.clear(),t.userData.dispose=()=>{t.removeFromParent();for(const c of a)c.geometry.dispose(),s.has(c.material)||c.material.dispose()},t}function ya(e,o,t,n,s,a=s*.86){const[c,l]=J(o,t,n);return{id:e,x:c,z:l,angle:Math.atan2(o.az,o.ax),along:s,across:a}}const{along:b1,across:y1}=Ye.pebbleMat,Wr={id:"B0",lanes:Do,rectangles:no,mats:[ya("walkway",lt,(b1[0]+b1[1])/2,(y1[0]+y1[1])/2,(b1[1]-b1[0])/2,(y1[1]-y1[0])/2),ya("inner",Me,4.85,0,.76),ya("miguel",Ie,4.9,0,.8)]};function Ma(e){return{value:new io(e.ox,e.oz,e.ax,e.az)}}function Ll(e){const o=q2(e);return{...o.uniforms,uElenaGrid:o.segment("B0","elena-north",0),uCervantesRise:o.segment("B0","cervantes",2),uEva:Ma(Po),uSouth:Ma(Re),uGateway:Ma(We),uDeck:{value:new io(Ot.x0,Ot.x1,Ot.z0,Ot.z1)}}}function Us(e,o){const t=e.map(s=>s[0]),n=e.map(s=>s[1]);return{x0:Math.min(...t)-o,x1:Math.max(...t)+o,z0:Math.min(...n)-o,z1:Math.max(...n)+o}}function Lr(e){return Us(e.flatMap(({x0:o,x1:t,z0:n,z1:s})=>[[o,n],[t,s]]),0)}const xs={cervantes:nc(0),west:xe(2,0),eva:es(0),east:es(Ge),south:ds(0,0),alberto:xe(vn,0)},Zs=[{id:"B0",bounds:Un,joins:["cervantes","east","south","alberto"],surface:Wr},{id:"E1",bounds:Us([xs.alberto,xe(kn,0)],6),joins:["alberto"]},{id:"W1",bounds:Us([xs.west,xs.cervantes,xe(29,-2)],4),joins:["west","cervantes"]},{id:"D2",bounds:Us([Xs(-2,-2),Xs(-2,10.5),Xs(53,-2),Xs(53,10.5),xs.west,xs.eva],3),joins:["west","eva"]},{id:"W2",bounds:Us([xs.eva,xs.east],4),joins:["eva","east"]},{id:"MP2",bounds:Us(Pn.flatMap(({a:e,b:o,l:t,r:n,t:s,s:a})=>[ds(e,t),ds(e,s),ds(o,n),ds(o,a)]),4),joins:["south"]}],$n=Lr(Zs.map(e=>e.bounds)),jl={x0:-245,x1:-75,z0:-35,z1:135},jr=Lr([jl,h2,Us([[$n.x0,$n.z0],[$n.x1,$n.z1]],12)]),Fl=Zs.flatMap(e=>e.surface?[e.surface]:[]);function Bl(e,o,t){const n=[{id:"W1",build:()=>Z2(o,t)},{id:"W2",build:()=>Wl(o,t)}],s=new Set(Zs.map(c=>c.id));if(s.size!==Zs.length)throw Error("Duplicate section ID");for(const[c,[l,p]]of Object.entries(xs)){const h=Zs.filter(d=>d.joins.includes(c));if(h.length!==2||h.some(({bounds:d})=>l<d.x0||l>d.x1||p<d.z0||p>d.z1))throw Error("Unpaired or uncovered join "+c)}const a=n.map(({id:c,build:l})=>{if(!s.delete(c))throw Error("Unknown or duplicate garden "+c);const p=Zs.find(f=>f.id===c).bounds;let h;function d(){h==null||h.userData.dispose(),h=void 0}function v(f,r,i){const u=Math.hypot(Math.max(0,p.x0-f,f-p.x1),Math.max(0,p.z0-r,r-p.z1));if(!h&&u<=26)h=l(),e.add(h),h.updateWorldMatrix(!0,!0);else if(h&&u>(i?26:32))d();else return!1;return!0}return{update:v,release:d}});return{update(c,l,p=!1){let h=!1;for(const d of a)d.update(c,l,p)&&(h=!0);return h},dispose(){for(const c of a)c.release()}}}function Nl(){const e=uc.shadowmap_pars_fragment;if(e.includes("PILOT_PCSS"))return;const o=`
// PILOT_PCSS
uniform vec4 uPcss; // x: depth range (m), y: metres per texel, z: tan(sun half angle)*2, w: search radius (texels)
float pilotIGN(vec2 p){ return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))); }
float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
  shadowCoord.xyz /= shadowCoord.w;
  shadowCoord.z += shadowBias;
  bool inF = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0 && shadowCoord.z <= 1.0;
  if (!inF) { g_sunVis = 1.0; return 1.0; }
  float zr = shadowCoord.z;
  vec2 texel = 1.0 / shadowMapSize;
  float ang = pilotIGN(gl_FragCoord.xy) * 6.2831853;
  float ca = cos(ang), sa = sin(ang);
  float searchR = uPcss.w;
  float bsum = 0.0, nb = 0.0;
  for (int i = 0; i < 12; i++) {
    float fi = float(i) + 0.5;
    float r = sqrt(fi / 12.0) * searchR;
    float th = fi * 2.39996323;
    vec2 o = vec2(cos(th), sin(th)) * r;
    o = vec2(ca * o.x - sa * o.y, sa * o.x + ca * o.y) * texel;
    float d = unpackRGBAToDepth(texture2D(shadowMap, shadowCoord.xy + o));
    if (d < zr) { bsum += d; nb += 1.0; }
  }
  if (nb < 0.5) { g_sunVis = 1.0; return 1.0; }
  float avg = bsum / nb;
  float distM = (zr - avg) * uPcss.x;
  float penumbraM = distM * uPcss.z;
  float rTex = clamp(penumbraM * 0.5 / uPcss.y, 0.75, searchR);
  float lit = 0.0;
  for (int i = 0; i < 20; i++) {
    float fi = float(i) + 0.5;
    float r = sqrt(fi / 20.0) * rTex;
    float th = fi * 2.39996323;
    vec2 o = vec2(cos(th), sin(th)) * r;
    o = vec2(ca * o.x - sa * o.y, sa * o.x + ca * o.y) * texel;
    float d = unpackRGBAToDepth(texture2D(shadowMap, shadowCoord.xy + o));
    lit += step(zr, d);
  }
  lit /= 20.0;
  g_sunVis = lit;
  return mix(1.0, lit, shadowIntensity);
}
float getShadowOrig(`;uc.shadowmap_pars_fragment=e.replace("float getShadow(",o)}function Rc(e,o,t,n){const s=n??$n,a=n??jr,c=new e0((s.x0+s.x1)/2,2,(s.z0+s.z1)/2);e.target.position.copy(c),e.target.updateMatrixWorld();const l=c.clone().addScaledVector(o,200);e.position.copy(l),e.updateMatrixWorld();const p=e.shadow.camera;p.position.copy(l),p.lookAt(c),p.updateMatrixWorld(!0);const h=p.matrixWorldInverse.copy(p.matrixWorld).invert(),d=n?[n]:Zs.map(k=>k.bounds);let v=1/0,f=-1/0,r=1/0,i=-1/0;const u=new e0;for(const k of d)for(const E of[k.x0-3,k.x1+3])for(const I of[k.z0-3,k.z1+3])for(const D of[n?-4:-.5,8])u.set(E,D,I).applyMatrix4(h),v=Math.min(v,u.x),f=Math.max(f,u.x),r=Math.min(r,u.y),i=Math.max(i,u.y);let w=1/0,b=-1/0;for(const k of[a.x0,a.x1])for(const E of[a.z0,a.z1])for(const I of[n?-4:-1,14])u.set(k,I,E).applyMatrix4(h),w=Math.min(w,-u.z),b=Math.max(b,-u.z);p.left=v,p.right=f,p.bottom=r,p.top=i,p.near=Math.max(.5,w-5),p.far=b+5,p.updateProjectionMatrix();const g=f-v,m=i-r,y=t/Math.max(g,m),M=Math.min(t,Math.max(256,Math.ceil(g*y/64)*64)),P=Math.min(t,Math.max(256,Math.ceil(m*y/64)*64));e.shadow.mapSize.set(M,P),e.shadow.map&&(e.shadow.map.dispose(),e.shadow.map=null);const z=p.far-p.near,x=Math.max(g,m)/t;return e.shadow.bias=-.05/z,e.shadow.normalBias=x*2.6,e.shadow.radius=1,jt.uPcss.value.set(z,x,2*Math.tan(.265*Math.PI/180),14),{range:z,texelM:x}}const Wc="villacana-pilot-settings-v2";class Lc{constructor(o={}){$0(this,"value");$0(this,"listeners",[]);let t={};try{t=JSON.parse(localStorage.getItem(Wc)??"{}")}catch{}this.value={...Pc,...t,...o},this.value.quality in ks||(this.value.quality=Pc.quality)}set(o,t){if(this.value[o]!==t){this.value[o]=t;try{localStorage.setItem(Wc,JSON.stringify(this.value))}catch{}for(const n of this.listeners)n(this.value,o)}}on(o){this.listeners.push(o)}static defaultQuality(o){return o?"performance":"balanced"}}async function Vl(){const{scene:e}=await new oi().loadAsync(bi("/models/plants/banana.glb"));return e.name="miguel-banana-1",e.position.set(As.x,As.soil-.012,As.z),e.rotation.y=As.turn*Math.PI/180,e.traverse(o=>{var s;if(!(o instanceof Ht))return;const t=o.material,n=t.name==="banana-leaf";o.material=At({key:t.name,params:{side:qo,map:t.map,alphaTest:t.alphaTest},translucency:n,alphaTest:t.alphaTest,uniforms:{uAtlas:{value:t.map},uGlow:{value:t.emissiveMap??t.map}},surface:`
uniform sampler2D uAtlas;
uniform sampler2D uGlow;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s=newPS();
  vec4 texel=texture2D(uAtlas,uv);
  s.alpha=texel.a;
  s.emissive=texture2D(uGlow,uv).rgb*${(t.emissive.r*8).toFixed(3)};
  s.trans=${n?"0.6":"0.0"};
  s.rough=0.62;
  return s;
}`}),o.castShadow=o.receiveShadow=!0,(s=t.normalMap)==null||s.dispose(),o.material.addEventListener("dispose",()=>{var a;return(a=t.emissiveMap)==null?void 0:a.dispose()}),t.dispose()}),e}const On=29.04,Qs=ee(Xe.lane.to,[Xe.lane.to[0]-Xe.lane.from[0],Xe.lane.to[1]-Xe.lane.from[1]]),Fr=.0101,Fo=.742,Ul=(e,o)=>J(Qs,-e+Fr*o,o);function Hl(e,o){if(Math.abs(e-Qs.ox)>2.1||Math.abs(o-Qs.oz)>2.1)return!1;const[t,n]=bt(Qs,e,o),s=-t+Fr*n;return Math.abs(n)>=1.43||Math.abs(s)>=1.43?!1:s<-.705||s>.705&&Math.abs(n)>.705}function $l(e){const o=(t,n,s,a)=>{const c=a.map(([l,p])=>Ul(l,n*p));n<0&&c.reverse(),t.horizontal(c,s);for(let l=0;l<c.length;l++){const[p,h]=c[l],[d,v]=c[(l+1)%c.length];t.quad([p,-.012,h],[d,-.012,v],[d,s,v],[p,s,h])}};for(const t of[1,-1]){const n=t>0,s=n?5.91:1.67,a=n?7.34:1.81,c=Fo,l=.886,p=l-.006;o(e.painted,t,n?.5:.208,[[c,c],[s,c],[s,l],[l,l],[l,a],[c,a]]),n?o(e.coir,t,.385,[[p,p],[s,p],[s,2.09],[1.93,2.09],[1.93,a],[p,a]]):o(e.coir,t,.138,[[p,p],[s,p],[s,a],[p,a]])}}function Ol(e){const[,o,t]=Do.find(l=>l.id==="cervantes").pts,n=ee(o,[t[0]-o[0],t[1]-o[1]]),s=(l,p,h,d,v,f,r)=>{const[i,u,w,b]=ve(n,p,h,-v,-d),g=([m,y],M)=>[m,M,y];l.quad(g(b,f),g(w,f),g(w,r),g(b,r)),l.quad(g(u,f),g(i,f),g(i,r),g(u,r)),l.horizontal([i,u,w,b],r)};s(e.stucco,.9,6,1.9,2.16,-.02,1.85),s(e.painted,.91,5.99,1.87,2.19,1.85,1.91),Co(e.painted,n,1.85,.91,5.99,-1.9,-1.87),Co(e.painted,n,1.85,.91,5.99,-2.19,-2.16),s(e.painted,.9,6,1.93,2.13,1.91,1.97),s(e.painted,1.8,5.1,.75,.87,0,.2);const[a,c]=J(n,3.45,-1.385);e.coir.obox(a,c,n.ax,n.az,4.55,1.045,-.01,.138)}function Yl(e){const o=new Bt,t=(a,c,l,p,h,d)=>{const[v,f]=J(Qs,-(a+c)/2,(l+p)/2);o.obox(v,f,Qs.ax,Qs.az,c-a,p-l,h,d)};o.seed=-1,t(.768,1.205,-Fo,Fo,-.006,.0015),o.seed=0,t(.9,1.06,-Fo,Fo,.0015,.003),o.seed=1,t(.9,.914,-Fo,Fo,.003,.006),t(1.046,1.06,-Fo,Fo,.003,.006);for(let a=0;a<=49;a++){const c=(a-24.5)*.03;t(.914,1.046,Math.max(-Fo,c-.008),Math.min(Fo,c+.008),.003,.006)}const n=At({key:"elena-corner-drain",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  float grit = vnoise2(wp.xz*170.);
  if (vPSeed < -.5) {
    s.albedo = vec3(.39,.36,.32)*(.56+.81*grit);
    s.height = grit*.001;
  } else if (vPSeed < .5) {
    s.albedo = vec3(.016,.009,.007);
    s.ao = .34;
  } else {
    s.albedo = vec3(.31,.046,.052)*(.76+.42*grit);
    s.rough = .57+.17*grit;
    s.metal = .09;
  }
  return s;
}`}),s=new Ht(o.build(),n);s.name="elena-corner-drain",s.receiveShadow=!0,e.add(s)}function Co(e,o,t,n,s,a,c){e.horizontal(ve(o,n,s,a,c),t,!1)}function Xl(e){const{from:o,to:t}=Xe.lane,n=ee(o,[t[0]-o[0],t[1]-o[1]]),s=(P,z,x,k,E,I,D)=>{const[T,A]=J(n,(z+x)/2,(k+E)/2);P.obox(T,A,n.ax,n.az,x-z,E-k,I,D)},a=(P,z,x,[k,E,I,D],[T,A,C,G])=>{s(P,k,E,I,D,z,x),k<T&&Co(P,n,z,k,T,I,D),A<E&&Co(P,n,z,A,E,I,D),I<C&&Co(P,n,z,T,A,I,C),G<D&&Co(P,n,z,T,A,G,D)};s(e.stucco,19.46,19.68,-2.15,-.935,-.02,1.89),a(e.painted,1.89,1.96,[19.43,19.71,-2.19,-.915],[19.46,19.68,-2.15,-.935]);const{sill:c,height:l,width:p}=Xe.gardenWindow,h=-1.5-p/2,d=-1.5+p/2,v=c+l;s(e.timberDark,19.675,19.715,h,d,c,v);for(let P=0;P<24;P++){const z=c+P*l/24;s(e.timberDark,19.713,19.73,h+.025,d-.025,z,z+l/24-.007),P>0&&Co(e.timberDark,n,z,19.715,19.73,h+.025,d-.025)}s(e.painted,19.66,19.84,h-.045,d+.045,c-.075,c-.021),Co(e.painted,n,c-.075,19.68,19.84,h-.045,d+.045),a(e.terra,c-.021,c+.005,[19.66,19.855,h-.053,d+.053],[19.66,19.84,h-.045,d+.045]);for(let P=0;P<=6;P++){const z=h+.02+P*(p-.04)/6;s(e.ironG,19.782,19.802,z-.009,z+.009,c,v)}for(const P of[c+.05,v-.055]){s(e.ironG,19.798,19.822,h,d,P,P+.023);for(const z of[h+.02,d-.02])s(e.ironG,19.672,19.8,z-.012,z+.012,P,P+.023)}const f=J(n,18.55,1.16),r=J(n,19.55,.819),i=r[0]-f[0],u=r[1]-f[1],w=Math.hypot(i,u);e.painted.obox((f[0]+r[0])/2,(f[1]+r[1])/2,i/w,u/w,w,.119,0,.202),s(e.painted,19.985,20.099,.826,1.11,0,.201),s(e.painted,19.95,20.431,1.043,1.43,1.679,1.741),Co(e.painted,n,1.679,19.95,20.431,1.043,1.43),s(e.ironB,19.73,19.83,1.36,1.406,2.12,2.435),s(e.ironB,19.76,19.8,.947,1.377,2.364,2.395);const b=(P,z,x,k,E)=>s(P,19.78-z,19.78+z,.954-k,.954+k,x,E);b(e.ironB,.081,2.04,.081,2.066),b(e.ironB,.129,2.292,.129,2.316),b(e.ironB,.032,2.36,.032,2.431);const g=(P,z,x,k,E,I)=>{const D=(T,A,C,G=0)=>{const W=T%4<2?1:-1,q=(T+1)%4<2?1:-1,[_,j]=J(n,19.78+W*A-q*G,.954+q*A+W*G);return[_,C,j]};for(let T=0;T<4;T++)if(P.quad(D(T,x,z),D(T+1,x,z),D(T+1,E,k),D(T,E,k)),I)for(const A of[T,T+1]){const C=A===T?I:-I,G=D(A,x+.002,z),W=D(A,x+.002,z,C),q=D(A,E+.002,k,C),_=D(A,E+.002,k);C>0?e.ironB.quad(G,W,q,_):e.ironB.quad(W,G,_,q)}};g(e.ceramic,2.065,.072,2.294,.112,.012),g(e.ironB,2.315,.121,2.369,.03,0),e.coir.obox((f[0]+r[0])/2+.15*n.cx,(f[1]+r[1])/2+.15*n.cz,i/w,u/w,w,.18,0,.174),s(e.coir,19.51,19.994,.864,1.34,0,.175),s(e.stucco,10.655,10.855,2.38,2.58,-.02,2.01),a(e.painted,2.01,2.075,[10.625,10.885,2.37,2.58],[10.655,10.855,2.38,2.58]);const m=On,y=(P,z,x,k,E,I,D)=>s(P,m+z,m+x,k,E,I,D);y(e.stucco,-.565,.565,1.925,2.415,1.81,2.565),y(e.painted,-.565,.565,1.925,2.04,.34,1.82),y(e.painted,-.63,.63,1.57,2.02,.055,.37),Co(e.painted,n,.055,m-.63,m+.63,1.57,2.02),a(e.terra,.37,.405,[m-.657,m+.657,1.546,2.02],[m-.63,m+.63,1.57,2.02]),y(e.terra,-.475,.475,1.805,1.95,1.365,1.404),Co(e.terra,n,1.365,m-.475,m+.475,1.805,1.925),Co(e.stucco,n,1.81,m-.565,m+.565,2.04,2.415),a(e.painted,2.485,2.585,[m-.6,m+.6,1.79,2.41],[m-.565,m+.565,1.925,2.41]);for(const P of[.46,1.14,1.98,2.39]){y(e.ironG,-.557,.557,1.606,1.629,P,P+.018);for(const z of[-.548,.548])y(e.ironG,z-.01,z+.01,1.615,1.932,P,P+.018)}const M=(P,z,x)=>{const[k,E]=J(n,m+P,z);return[k,x,E]};for(let P=0;P<11;P++){const z=(P-5)*.109,x=P%2===1,k=(I,D)=>{const T=x?20:1,A=(C,G)=>{const W=Math.PI*(4*C/T+G/2+.25);return M(z+.013*Math.cos(W),1.608+.013*Math.sin(W),I+(D-I)*C/T)};for(let C=0;C<T;C++)for(let G=0;G<4;G++)e.ironG.quad(A(C,G),A(C+1,G),A(C+1,G+1),A(C,G+1))};if(!x){k(.4,2.409);continue}k(.4,1.526),k(1.654,2.409);const E=(I,D,T)=>{const A=Math.PI*I/8;return M(z+(.045+D)*Math.cos(A),T,1.59+(.069+D)*Math.sin(A))};for(let I=0;I<16;I++){for(const D of[1.598,1.618]){const T=D===1.618?I:I+1,A=2*I+1-T;e.ironG.quad(E(T,.008,D),E(A,.008,D),E(A,-.008,D),E(T,-.008,D))}for(const D of[-.008,.008]){const T=D<0?I:I+1,A=2*I+1-T;e.ironG.quad(E(T,D,1.618),E(A,D,1.618),E(A,D,1.598),E(T,D,1.598))}}}$l(e),Ol(e),s(e.stucco,32.965,33.115,2.045,2.335,-.02,1.84),s(e.painted,32.96,33.13,2.025,2.35,1.84,1.945),s(e.stucco,36.54,37.035,-2.695,-2.065,-.02,1.845),s(e.painted,36.53,37.065,-2.71,-2.04,1.845,1.965),s(e.stucco,36.855,37.165,-3.555,-3.45,-.02,1.855),s(e.painted,36.84,37.18,-3.56,-3.445,1.855,1.975)}function Zl(e,o){const t=new Bt,n=(c,l,p,h,d,v)=>{const[f,r]=J(o,On+c,(p+h)/2);t.obox(f,r,o.ax,o.az,l,h-p,d,v)};t.seed=-1,n(0,.88,1.896,1.95,1.4,2.425);for(const c of[-.22,.22]){t.seed=0;for(const l of[c-.194,c+.194])n(l,.044,1.853,1.904,1.403,2.43);for(const l of[1.403,1.889,2.377]){n(c,.35,1.852,1.905,l,l+.052);const p=On+c;l>1.404&&Co(t,o,l,p-.172,p+.172,1.852,1.896)}for(let l=0;l<22;l++){t.seed=1+l+(c>0?22:0);const p=1.456+.039*l+(l>=11?.052:0),h=(v,f,r)=>{const[i,u]=J(o,On+c+v*.174,1.852+f);return[i,p+r,u]},d=(v,f,r,i)=>t.quad(h(1,v,f),h(-1,v,f),h(-1,r,i),h(1,r,i));d(0,0,0,.007),d(0,.007,.003,.0115),d(.003,.0115,.048,.034),d(.048,.024,0,0)}}const s=At({key:"elena-grille-shutter",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  vec2 lane = vec2(${o.ax},${o.az});
  vec2 p = wp.xz - vec2(${o.ox},${o.oz});
  float u = dot(p,lane) - ${On};
  float depth = dot(p,vec2(-lane.y,lane.x)) - 1.852;
  bool slat = vPSeed > .5;
  vec2 grainUV = slat ? vec2(u,wp.y+depth) : vec2(wp.y,u);
  float grain = fbm2(grainUV*vec2(3.,83.)+vPSeed*3.19);
  float edge = 1.-smoothstep(.001,.019,depth);
  float exposed = slat ? edge : .54;
  // Leave direct sunlight to the renderer. Limit returned lane light
  // in the blade throats and along the two edges touching each stile.
  float nearStile = smoothstep(.145,.174,abs(abs(u)-.22));
  s.ao = slat ? mix(.50,.76+.24*uBounce,exposed)*(1.-.32*nearStile) : (vPSeed<0. ? .50 : .98);
  float worn = exposed*(.43+.45*grain);
  s.albedo = mix(vec3(.10,.061,.040),vec3(.24,.20,.177),worn)*(.83+.38*grain);
  s.rough = .57+.16*grain;
  s.height = .00045*grain;
  return s;
}`}),a=new Ht(t.build(),s);a.name="elena-grille-shutter",a.castShadow=a.receiveShadow=!0,e.add(a)}function Kl(e,o){const{from:t,to:n}=Xe.lane,s=ee(t,[n[0]-t[0],n[1]-t[1]]);Zl(e,s),Yl(e);const a=(y,M,P)=>{const[z,x]=J(s,y,M);return new e0(z,P,x)},c=nt(2461),l=new Bt,p=[],h=[],d=new e0(0,1,0),v=(y,M,P,z)=>{const x=M.clone().sub(y).normalize(),k=new e0(-s.cx,0,-s.cz).cross(x).normalize(),E=x.clone().cross(k),I=(A,C,G)=>{const W=G*Math.PI/3;return A.clone().addScaledVector(k,C*Math.cos(W)).addScaledVector(E,C*Math.sin(W)).toArray()},D=y.clone().addScaledVector(x,-P*.55),T=M.clone().addScaledVector(x,z*.55);for(let A=0;A<6;A++)l.quad(I(D,P,A),I(D,P,A+1),I(T,z,A+1),I(T,z,A))},f=(y,M)=>{v(y,M,.007,.002);for(let P=0;P<9;P++){const z=y.clone().lerp(M,.2+.1*P),x=P*2.4+c()*.5,k=new e0(Math.cos(x),c()-.53,Math.sin(x)).normalize(),E=new Is().setFromUnitVectors(d,k);E.multiply(new Is().setFromAxisAngle(d,c()*Math.PI));const I=.061+.047*c();p.push(new Ne().compose(z,E,new e0(I,I,I))),h.push(new xt(.066,.147,.031).multiplyScalar(.58+c()*.83))}},r=(y,M,P)=>{const z=new l1(y),x=6*(y.length-1),k=z.getPoints(x),E=new e0(-s.cx,0,-s.cz),I=k.map((D,T)=>{const A=z.getTangent(T/x),C=E.clone().cross(A).normalize(),G=A.clone().cross(C),W=te.lerp(M,P,T/x)*(1+.06*Math.cos(1.2*T));return Array.from({length:10},(q,_)=>{const j=_*Math.PI/5+.016*T,F=W*(1+.09*Math.cos(3*j+.13*T));return D.clone().addScaledVector(C,F*Math.cos(j)).addScaledVector(G,F*Math.sin(j)).toArray()})});for(let D=1;D<I.length;D++){const T=I[D-1],A=I[D];for(let C=0;C<10;C++)l.quad(T[C],T[(C+1)%10],A[(C+1)%10],A[C])}return k},i=a(28.33,1.875,1.015),u=r([a(28.28,1.83,0),a(28.29,1.87,.48),a(28.31,1.89,.82),i,a(28.43,1.84,1.19),a(28.47,1.79,1.36),a(28.46,1.81,1.58),a(28.41,1.84,1.74),a(28.34,1.87,1.88)],.064,.026),w=[r([i,a(28.27,1.89,1.14),a(28.2,1.87,1.23),a(28.03,1.85,1.26),a(27.79,1.82,1.39)],.044,.019),r([u[24],a(28.49,1.77,1.24),a(28.53,1.73,1.37)],.022,.006),r([u[48],a(28.23,1.86,1.93),a(28.06,1.85,2.04),a(27.94,1.82,2.18),a(27.81,1.81,2.42)],.029,.012),r([u[43],a(28.43,1.78,1.96),a(28.39,1.76,2.11),a(28.32,1.79,2.32)],.019,.005),r([u[17],a(28.33,1.78,.99),a(28.24,1.77,1.15)],.015,.005)];for(const y of w)for(let M=0;M<7;M++){const P=y[Math.round((y.length-1)*(.13+.14*M))],z=new e0((c()-.5)*.27,c()*.22-.075,(c()-.5)*.27);f(P,P.clone().add(z).addScaledVector(new e0(s.cx,0,s.cz),-.105))}for(let y=0;y<13;y++){const M=18.65+.1*y,P=Math.max(1.04,1.32-.341*(M-18.55)),z=a(M,P,.15),x=a(M,P,.35+c()*.09);v(z,x,.016,.011);for(let k=0;k<11;k++){const E=k*2.4+c()*.3,I=a(M+.105*Math.cos(E),P+.15*Math.sin(E),.43+c()*.21);f(z.clone().lerp(x,.35+.065*k),I)}}const b=new Lo;b.setAttribute("position",new be([0,0,0,-.28,.36,-.075,-.19,.69,-.06,0,1,-.2,.19,.69,-.06,.28,.36,-.075,0,.47,.015],3)),b.setAttribute("uv",new be([.5,0,0,.36,.16,.69,.5,1,.84,.69,1,.36,.5,.47],2)),b.setIndex([0,1,6,1,2,6,2,3,6,3,4,6,4,5,6,5,0,6]),b.computeVertexNormals();const g=new tc(b,o.leaves,p.length);p.forEach((y,M)=>{g.setMatrixAt(M,y),g.setColorAt(M,h[M])});const m=new Ht(l.build(),o.bark);m.name="elena-grille-cane",g.name="elena-grille-leaves";for(const y of[m,g])y.castShadow=y.receiveShadow=!0,e.add(y)}const Jl=new Set(q1.map(e=>e.id)),Ql=new Set(["6465301UF1366N_part2","6465301UF1366N_part3","6465301UF1366N_part4","6465801UF1366N_part2","6465801UF1366N_part3"]),dt=(e,o,t)=>[e,o,t],Yt=(e,o,t)=>new e0(e,o,t);function Yo(e){const o=[];for(const t of e){const n=o[o.length-1];(!n||Math.hypot(t[0]-n[0],t[1]-n[1])>.02)&&o.push([t[0],t[1]])}for(;o.length>1;){const t=o[0],n=o[o.length-1];if(Math.hypot(t[0]-n[0],t[1]-n[1])<=.02)o.pop();else break}return o}function ss(e,o){return ko(e)>0===o?e:[...e].reverse()}function t3(e){if(e.length<3||e.length>10)return!1;let o=0;for(let t=0;t<e.length;t++){const n=e[t],s=e[(t+1)%e.length],a=e[(t+2)%e.length],c=(s[0]-n[0])*(a[1]-s[1])-(s[1]-n[1])*(a[0]-s[0]);if(Math.abs(c)<1e-4)continue;const l=c>0?1:-1;if(o===0)o=l;else if(o!==l)return!1}return o!==0}function Ho(e){let o=1/0;for(const[t,n]of e)o=Math.min(o,c0(t,n));return Number.isFinite(o)?o:-1}function C0(e,o,t,n,s,a,c,l,p,h=l){if(a<=1e-4||c<=1e-4||p<=l)return;const d=-s,v=n,f=a*.5,r=c*.5,i=(M,P)=>[o+n*M+d*P,t+s*M+v*P],u=i(-f,-r),w=i(f,-r),b=i(f,r),g=i(-f,r),m=l-h,y=(M,P)=>e.quad(dt(M[0],l,M[1]),dt(P[0],l,P[1]),dt(P[0],p,P[1]),dt(M[0],p,M[1]),0,m);y(w,u),y(b,w),y(g,b),y(u,g),e.quad(dt(u[0],p,u[1]),dt(g[0],p,g[1]),dt(b[0],p,b[1]),dt(w[0],p,w[1])),e.quad(dt(w[0],l,w[1]),dt(b[0],l,b[1]),dt(g[0],l,g[1]),dt(u[0],l,u[1]))}function ae(e,o,t,n,s,a,c=s,l=a,p=Math.min(s,c),h=e,d=e){const v=t[0]-o[0],f=t[1]-o[1],r=Math.hypot(v,f);if(r<.01||a<=s||l<=c)return;const i=v/r,w=-(f/r)*n*.5,b=i*n*.5,g=[o[0]-w,o[1]-b],m=[o[0]+w,o[1]+b],y=[t[0]-w,t[1]-b],M=[t[0]+w,t[1]+b],P=s-p,z=c-p;h.quadUV(dt(y[0],c,y[1]),dt(g[0],s,g[1]),dt(g[0],a,g[1]),dt(y[0],l,y[1]),[0,z],[r,P],[r,a-p],[0,l-p]),d.quadUV(dt(m[0],s,m[1]),dt(M[0],c,M[1]),dt(M[0],l,M[1]),dt(m[0],a,m[1]),[0,P],[r,z],[r,l-p],[0,a-p]),e.quadUV(dt(g[0],s,g[1]),dt(m[0],s,m[1]),dt(m[0],a,m[1]),dt(g[0],a,g[1]),[0,P],[n,P],[n,a-p],[0,a-p]),e.quadUV(dt(M[0],c,M[1]),dt(y[0],c,y[1]),dt(y[0],l,y[1]),dt(M[0],l,M[1]),[0,z],[n,z],[n,l-p],[0,l-p]),e.quad(dt(g[0],a,g[1]),dt(m[0],a,m[1]),dt(M[0],l,M[1]),dt(y[0],l,y[1])),e.quad(dt(y[0],c,y[1]),dt(M[0],c,M[1]),dt(m[0],s,m[1]),dt(g[0],s,g[1]))}function Ae(e,o,t,n,s,a=s,c=.08){const l=t[0]-o[0],p=t[1]-o[1],h=Math.hypot(l,p);if(h<.01)return;const d=l/h,v=p/h,f=-v,r=d,i=.02,u=[o[0]-d*i,o[1]-v*i],w=[t[0]+d*i,t[1]+v*i],b=n*.5,g=n*.34,m=c*.42;Dn(e,[[dt(u[0]-f*b,s,u[1]-r*b),dt(u[0]-f*b,s+m,u[1]-r*b),dt(u[0]+f*b,s+m,u[1]+r*b),dt(u[0]+f*b,s,u[1]+r*b)],[dt(w[0]-f*b,a,w[1]-r*b),dt(w[0]-f*b,a+m,w[1]-r*b),dt(w[0]+f*b,a+m,w[1]+r*b),dt(w[0]+f*b,a,w[1]+r*b)]]),Dn(e,[[dt(u[0]-f*b,s+m,u[1]-r*b),dt(u[0]-f*g,s+c,u[1]-r*g),dt(u[0]+f*g,s+c,u[1]+r*g),dt(u[0]+f*b,s+m,u[1]+r*b)],[dt(w[0]-f*b,a+m,w[1]-r*b),dt(w[0]-f*g,a+c,w[1]-r*g),dt(w[0]+f*g,a+c,w[1]+r*g),dt(w[0]+f*b,a+m,w[1]+r*b)]])}function Ao(e,o,t,n,s,a=[],c=n){const l=Yo(t),p=ko(l);if(l.length<3||Math.abs(p)<.1||s<=n)return;const h=p>0?l:[...l].reverse(),d=a.map(Yo).filter(r=>r.length>=3&&Math.abs(ko(r))>.05).map(r=>ko(r)<0?r:[...r].reverse());o.horizontal(h,s,!0,void 0,d),e.horizontal(h,n,!1,void 0,d);const v=n-c,f=(r,i)=>{const w=ko(r)>0===i?r:[...r].reverse();for(let b=0;b<w.length;b++){const g=w[b],m=w[(b+1)%w.length];Math.hypot(m[0]-g[0],m[1]-g[1])<1e-4||e.quad(dt(m[0],n,m[1]),dt(g[0],n,g[1]),dt(g[0],s,g[1]),dt(m[0],s,m[1]),0,v)}};f(h,!0);for(const r of d)f(r,!1)}function e3(e,o,t,n,s=[]){const a=Yo(t);if(a.length<3||Math.abs(ko(a))<.25)return;const c=ss(a,!0),l=s.map(Yo).filter(p=>p.length>=3&&Math.abs(ko(p))>.1).map(p=>ss(p,!1));for(let p=0;p<c.length;p++){const h=c[p],d=c[(p+1)%c.length],v=d[0]-h[0],f=d[1]-h[1],r=Math.hypot(v,f);if(r<.1)continue;const i=f/r,u=-v/r,w=(h[0]+d[0])*.5+i*.06,b=(h[1]+d[1])*.5+u*.06;C0(o,w,b,v/r,f/r,r+.16,.24,n-.06,n+.14)}if(l.length===0&&t3(c)){const[p,h]=tn(c),d=n+.12,v=n+.72,f=c.map(([i,u])=>[l0(i,p,.34),l0(u,h,.34)]),r=c.map(([i,u])=>{const w=i-p,b=u-h,g=Math.hypot(w,b)||1;return[i+w/g*.14,u+b/g*.14]});for(let i=0;i<c.length;i++){const u=(i+1)%c.length;e.quad(dt(r[u][0],d,r[u][1]),dt(r[i][0],d,r[i][1]),dt(f[i][0],v,f[i][1]),dt(f[u][0],v,f[u][1]))}e.horizontal(f,v,!0)}else Ao(e,e,c,n+.02,n+.24,l)}function jc(e,o,t,n,s,a,c,l,p,h,d,v=!0){const f=o(e.base.glass),r=o(e.base.timberDark),i=o(e.plaster);C0(f,t+c*.02,n+l*.02,s,a,h,.04,p+.04,p+d-.04),C0(r,t+c*.032,n+l*.032,s,a,h+.06,.05,p,p+.05),C0(r,t+c*.032,n+l*.032,s,a,h+.06,.05,p+d-.05,p+d);for(const u of[-.5,0,.5])C0(r,t+s*(u*h)+c*.035,n+a*(u*h)+l*.035,s,a,.045,.05,p+.04,p+d-.04);if(C0(i,t+c*.055,n+l*.055,s,a,h+.14,.11,p-.05,p+.01),v){const u=h*.44;for(const w of[-1,1]){const b=w*(h*.5+u*.5+.03);C0(r,t+s*b+c*.04,n+a*b+l*.04,s,a,u,.04,p+.02,p+d-.02)}}}function So(e,o,t,n,s,a,c,l,p,h,d,v,f=.035){C0(t(e),n+l*(f*.5),s+p*(f*.5),a,c,d+.05,f,h-v*.5-.025,h+v*.5+.025),C0(t(o),n+l*(f+.012),s+p*(f+.012),a,c,d,.024,h-v*.5,h+v*.5)}function o3(e,o,t,n,s,a,c,l,p,h,d){const v=o(e.plaster),f=o(e.base.glass),r=o(e.base.timberDark),i=o(e.base.ironGreen),u=h*.5,w=p+d-u,b=10;for(let m=0;m<b;m++){const y=-u+h*m/b,M=-u+h*(m+1)/b,P=(y+M)*.5,z=Math.sqrt(Math.max(0,u*u-P*P)),x=M-y+.004;C0(f,t+s*P+c*.02,n+a*P+l*.02,s,a,x,.04,p+.03,w+z);const k=u+.07,E=Math.sqrt(Math.max(0,k*k-P*P));C0(v,t+s*P+c*.04,n+a*P+l*.04,s,a,x+.01,.06,w+z,w+E)}C0(v,t+c*.06,n+l*.06,s,a,h+.2,.12,p-.07,p+.02);for(const m of[-1,1])C0(r,t+s*(m*(u+.02))+c*.03,n+a*(m*(u+.02))+l*.03,s,a,.05,.05,p,w);const g=.065;for(const m of[-.72,-.36,0,.36,.72]){const y=m*u,M=w+Math.sqrt(Math.max(0,u*u-y*y))-.02;k0(i,Yt(t+s*y+c*g,p+.01,n+a*y+l*g),Yt(t+s*y+c*g,M,n+a*y+l*g),.012,.012,6)}for(const m of[p+.35,w])k0(i,Yt(t-s*u+c*g,m,n-a*u+l*g),Yt(t+s*u+c*g,m,n+a*u+l*g),.012,.012,6)}function hn(e,o,t,n,s,a,c,l,p,h,d,v=.22){const f=o(e.plaster),r=o(e.base.glass),i=o(e.base.ironBlack),u=o(e.base.timberDark),w=h*.5,b=Math.min(w,d*v),g=p+d-b,m=10;for(let y=0;y<m;y++){const M=-w+h*y/m,P=-w+h*(y+1)/m,z=(M+P)*.5,x=P-M+.004,k=z/w,E=g+b*Math.sqrt(Math.max(0,1-k*k));C0(i,t+s*z+c*.018,n+a*z+l*.018,s,a,x,.036,p+.02,E),C0(r,t+s*z+c*.032,n+a*z+l*.032,s,a,x,.022,p+.05,E-.03);const I=w+.08,D=z/I,T=g+(b+.08)*Math.sqrt(Math.max(0,1-D*D));C0(f,t+s*z+c*.048,n+a*z+l*.048,s,a,x+.012,.08,E,T)}for(const y of[-1,1])C0(f,t+s*(y*(w+.045))+c*.042,n+a*(y*(w+.045))+l*.042,s,a,.09,.075,p,g+.02),C0(u,t+s*(y*(w-.02))+c*.038,n+a*(y*(w-.02))+l*.038,s,a,.036,.035,p+.03,g);C0(u,t+c*.04,n+l*.04,s,a,.036,.035,p+.03,p+d-.04),C0(f,t+c*.06,n+l*.06,s,a,h+.2,.12,p-.055,p+.015),C0(i,t+c*.04,n+l*.04,s,a,h+.14,.04,p-.075,p-.055)}function s3(e,o){const t=o(e.plaster),n=o(e.base.ironBlack),s=o(e.base.steel),[a,c]=lo.wall.points,l=zo(lo.wall.top),p=.26,h=Math.max(1,Math.round(dr/12));for(let i=0;i<h;i++){const u=i/h,w=(i+1)/h,b=[l0(a[0],c[0],u),l0(a[1],c[1],u)],g=[l0(a[0],c[0],w),l0(a[1],c[1],w)],m=c0(b[0],b[1]),y=c0(g[0],g[1]),M=Math.min(m,y);ae(t,b,g,p,m-.3,l,y-.3,l,M),ae(n,b,g,p+.025,l-.028,l+.004),Ae(t,b,g,p+.08,l,l,.09)}const d=hs.ax,v=hs.az,f=-hs.cx,r=-hs.cz;for(const i of[-2.5,-3.25,-4,-4.75,-5.5]){const[u,w]=He(i,p*.5),g=c0(u,w)+.16,m=.24;C0(t,u+f*.01,w+r*.01,d,v,m+.07,.03,g-.035,g+m+.035),C0(n,u+f*.022,w+r*.022,d,v,m,.024,g,g+m);for(const y of[.33,.67])C0(s,u+f*.034,w+r*.034,d,v,m-.02,.014,g+m*y-.01,g+m*y+.01)}}function n3(e,o){const t=o(e.plaster),n=o(e.base.terracotta),s=lo.gatehouse.ring,[a,c]=tn(s),l=c0(a,c),p=Ho(s),h=l+lo.gatehouse.height;Ao(t,t,s,p-.3,h,[],l);const d=ss(Yo(s),!0);for(let v=0;v<d.length;v++){const f=d[v],r=d[(v+1)%d.length],i=r[0]-f[0],u=r[1]-f[1],w=Math.hypot(i,u),b=u/w,g=-i/w;C0(n,(f[0]+r[0])*.5+b*.05,(f[1]+r[1])*.5+g*.05,i/w,u/w,w+.16,.16,h-.14,h-.03),Ae(t,f,r,.3,h,h,.1)}for(const v of bo.windows){const f=s[v.face[0]],r=s[v.face[1]],i=r[0]-f[0],u=r[1]-f[1],w=Math.hypot(i,u),b=i/w,g=u/w;let m=u/w,y=-i/w;const M=l0(f[0],r[0],v.along),P=l0(f[1],r[1],v.along);(M-a)*m+(P-c)*y<0&&(m=-m,y=-y),o3(e,o,M,P,b,g,m,y,l+v.sill,v.width,v.height)}{const v=bo.plaque,f=s[v.face[0]],r=s[v.face[1]],i=r[0]-f[0],u=r[1]-f[1],w=Math.hypot(i,u),b=i/w,g=u/w;let m=u/w,y=-i/w;const M=l0(f[0],r[0],v.along),P=l0(f[1],r[1],v.along);(M-a)*m+(P-c)*y<0&&(m=-m,y=-y),So(e.base.ceramicWhite,e.base.ceramicBlue,o,M,P,b,g,m,y,l+v.y,v.width,v.height)}for(const v of bo.wings){const f=v.from,r=v.to,i=c0(f[0],f[1]),u=c0(r[0],r[1]);ae(t,f,r,v.thickness,i-.3,i+v.heights[0],u-.3,u+v.heights[1],Math.min(i,u)),Ae(t,f,r,v.thickness+.06,i+v.heights[0],u+v.heights[1],.07)}{const[v,f]=bo.plinth.at,[r,i]=bo.plinth.face,u=Math.hypot(r,i)||1,w=r/u,b=i/u,g=-b,m=w,y=c0(v,f),M=bo.plinth.width,P=bo.plinth.height,z=bo.plinth.depth;C0(t,v,f,g,m,M,z,y-.3,y+P,y),C0(t,v,f,g,m,M+.08,z+.08,y+P,y+P+.06,y),So(e.base.ironBlack,e.base.ceramicWhite,o,v+w*(z*.5),f+b*(z*.5),g,m,w,b,y+P-.22,1.1,.22,.025)}{const v=bo.pillar,[f,r]=[-111.8,-64.1],[i,u]=v.face,w=Math.hypot(i,u)||1,b=i/w,g=u/w,m=-g,y=b,M=c0(f,r)+.22,P=.38,z=1.55;C0(t,f,r,m,y,P,P,M-.5,M+z,M),C0(t,f,r,m,y,P+.07,P+.07,M+z,M+z+.055,M);const x=f+b*(P*.5),k=r+g*(P*.5);So(e.base.ironBlack,e.base.ceramicWhite,o,x,k,m,y,b,g,M+z*.68,P*.72,.22,.018),So(e.base.ceramicWhite,e.disabledBlue,o,x,k,m,y,b,g,M+z*.48,P*.66,.13,.018)}{const v=o(e.base.ironBlack),f=[[-153,-43],[-138,-52],[-129,-57.1],[-121.6,-61.2],[-119.9,-62.28],[-118.4,-63.2],[-117.1,-64.15],[-115.8,-65.25],[-113.6,-66.3]];for(let D=0;D+1<f.length;D++){const T=f[D],A=f[D+1],C=c0(T[0],T[1]),G=c0(A[0],A[1]),W=C+2.05,q=G+2.05;ae(t,T,A,.26,C-.35,W,G-.35,q,Math.min(C,G)),ae(v,T,A,.28,W-.025,W+.004,q-.025,q+.004),Ae(t,T,A,.32,W,q,.07)}const r=bo.juanGrisMouth,[i,u]=r.plaque.face,w=-u,b=i,[g,m]=r.plaque.at,y=c0(g,m);So(e.base.ironBlack,e.base.ceramicWhite,o,g+i*.13,m+u*.13,w,b,i,u,y+r.plaque.y,r.plaque.width,r.plaque.height,.025);const[M,P]=r.planter.at,z=c0(M,P);C0(t,M,P,w,b,r.planter.width,r.planter.depth,z-.25,z+r.planter.height,z),C0(o(e.base.soil),M,P,w,b,r.planter.width-.14,r.planter.depth-.14,z+r.planter.height-.04,z+r.planter.height+.02);const[x,k]=r.cctv.at,E=c0(x,k),I=o(e.base.steel);k0(I,Yt(x,E-.2,k),Yt(x,E+r.cctv.poleHeight+.6,k),.025,.022,8),C0(o(e.base.painted),x+i*.1,k+u*.1,w,b,.14,.16,E+r.cctv.poleHeight+.48,E+r.cctv.poleHeight+.6)}{const v=o(e.base.ironBlack),f=o(e.base.glass),r=[-108.34,-73.47],i=.918,u=-.397,w=-.397,b=-.918,g=-w,m=-b,y=(O,o0)=>[r[0]+i*O+w*o0,r[1]+u*O+b*o0],M=y(4,4.4),P=y(30.5,4.4),z=c0(M[0],M[1]),x=c0(P[0],P[1]);ae(t,M,P,.26,z-.4,z+1.25,x-.4,x+1.25,Math.min(z,x)),ae(v,M,P,.28,z+1.22,z+1.255,x+1.22,x+1.255),Ae(t,M,P,.32,z+1.25,x+1.25,.06);const k=y(17.5,11.05),E=c0(k[0],k[1]),I=24,D=8.5,T=7.4;C0(t,k[0],k[1],i,u,I,D,E-.5,E+T,E);const A=y(17.5-I*.5,6.8),C=y(17.5+I*.5,6.8),G=y(17.5-I*.5,15.3),W=y(17.5+I*.5,15.3),q=E+T+.42;for(const[O,o0]of[[A,C],[C,W],[W,G],[G,A]])ae(t,O,o0,.3,E+T-.05,q),ae(v,O,o0,.32,q-.03,q+.004),Ae(t,O,o0,.38,q,q,.07);const _=y(25.2,11.4),j=T+1.35;C0(t,_[0],_[1],i,u,7.2,7.6,E+T-.2,E+j,E),C0(v,_[0],_[1],i,u,7.32,7.72,E+j-.04,E+j),C0(t,_[0],_[1],i,u,7.46,7.86,E+j,E+j+.08,E);const F=y(22.6,6.8),B=c0(F[0],F[1]);C0(v,F[0]+g*.03,F[1]+m*.03,i,u,2.35,.08,B-.05,B+2.55),C0(t,F[0]+g*.08,F[1]+m*.08,i,u,2.65,.14,B+2.55,B+2.75),C0(v,F[0]+g*.03,F[1]+m*.03,i,u,1.85,.08,B+3.45,B+5.75),C0(f,F[0]+g*.05,F[1]+m*.05,i,u,1.68,.04,B+3.5,B+5.68),C0(t,F[0]+g*.34,F[1]+m*.34,i,u,2.25,.68,B+3.28,B+3.45);const U=[F[0]-i*1.05+g*.62,F[1]-u*1.05+m*.62],t0=[F[0]+i*1.05+g*.62,F[1]+u*1.05+m*.62];k0(v,Yt(U[0],B+4.42,U[1]),Yt(t0[0],B+4.42,t0[1]),.022,.022,6);for(let O=0;O<=6;O++){const o0=O/6,i0=l0(U[0],t0[0],o0),z0=l0(U[1],t0[1],o0);k0(v,Yt(i0,B+3.45,z0),Yt(i0,B+4.42,z0),.012,.012,5)}for(const O of[10.5,16.5]){const o0=y(O,6.8);hn(e,o,o0[0],o0[1],i,u,g,m,E+4.15,1.25,1.35,.16)}}}function a3(e,o){const t=o(e.plaster),n=o(e.binDado),s=o(e.concrete),a=o(e.base.timberGreen),c=o(e.base.ironGreen),l=o(e.base.ironBlack),p=o(e.base.steel),h=o(e.base.lifeRing),d=o(e.base.glass),v=o(e.base.painted),f=Le.binYard,r=f.front[0],i=f.front[1],u=f.northEnd[1],w=f.southEnd[1],b=f.roadFace[0],g=f.roadFace[1],m=c0((r[0]+i[0])*.5,(r[1]+i[1])*.5),y=m+2.65,M=f.thickness;Ao(s,s,[r,i,u,b,g],m-.3,m+.02,[],m);{const[x,k]=He(-11,-1.6),[E,I]=He(-3,-1.6);ae(l,[x,k],[E,I],.12,m-.02,m+.03)}const z=(x,k,E)=>{const I=Math.hypot(k[0]-x[0],k[1]-x[1])||1;return[x[0]+(k[0]-x[0])*E/I,x[1]+(k[1]-x[1])*E/I]};{const x=Math.hypot(i[0]-r[0],i[1]-r[1]),k=(i[0]-r[0])/x,E=(i[1]-r[1])/x,I=E,D=-k,T=f.doorway.at-f.doorway.width*.5,A=f.doorway.at+f.doorway.width*.5,C=m+f.doorway.height,G=z(r,i,T),W=z(r,i,A);ae(t,r,G,M,m-.3,y,m-.3,y,m,t,n),ae(t,W,i,M,m-.3,y,m-.3,y,m,t,n),ae(t,G,W,M,C,y,C,y,m,t,n),Ae(t,r,i,M+.06,y,y,.07);const q=z(r,i,f.doorway.at);C0(l,q[0],q[1],k,E,f.doorway.width,.08,m-.05,C);for(const j of[-1,1]){const F=j*(f.doorway.width*.25);C0(a,q[0]+k*F+I*.03,q[1]+E*F+D*.03,k,E,f.doorway.width*.48,.05,m+.02,C-.02),C0(p,q[0]+k*(j*.08)+I*.065,q[1]+E*(j*.08)+D*.065,k,E,.025,.035,m+.95,m+1.15)}const _=(j,F)=>{const[B,U]=z(r,i,j);return[B+I*(M*.5),U+D*(M*.5),m+F]};{const[j,F,B]=_(5.5,1.93);So(e.base.ironBlack,e.base.ceramicWhite,o,j,F,k,E,I,D,B,.71,.95)}{const[j,F,B]=_(7.6,1.69);So(e.disabledBlue,e.base.ceramicWhite,o,j,F,k,E,I,D,B,.48,.48)}{const[j,F,B]=_(8.9,1.28);C0(h,j+I*.09,F+D*.09,k,E,.37,.18,B-.38,B+.38),C0(d,j+I*.185,F+D*.185,k,E,.16,.02,B+.04,B+.24);const[U,t0,O]=_(8.95,2.06);So(e.base.ceramicWhite,e.base.lifeRing,o,U,t0,k,E,I,D,O,.24,.32)}{const[j,F,B]=_(3.24,1.97);C0(v,j+I*.06,F+D*.06,k,E,.3,.12,B-.23,B+.23),C0(h,j+I*.115,F+D*.115,k,E,.2,.02,B-.15,B+.15)}{const[j,F]=z(r,i,9.1);C0(t,j+I*(M*.5+.25),F+D*(M*.5+.25),k,E,1,.5,m-.25,m+.45,m),C0(o(e.base.soil),j+I*(M*.5+.25),F+D*(M*.5+.25),k,E,.86,.36,m+.41,m+.46)}}{const x=Math.min(c0(i[0],i[1]),c0(u[0],u[1]));ae(t,i,u,M,x-.3,y,x-.3,y,m,t,n),Ae(t,i,u,M+.06,y,y,.07)}{const x=c0(r[0],r[1]),k=c0(w[0],w[1]);ae(t,r,w,M,x-.3,y,k-.3,y,m,n,t),Ae(t,r,w,M+.06,y,y,.07)}{const x=b[0]-u[0],k=b[1]-u[1],E=Math.hypot(x,k),I=x/E,D=k/E,T=-D,A=I,C=[u[0]+T*.16,u[1]+A*.16],G=[b[0]+T*.16,b[1]+A*.16];ae(n,C,G,.06,m-.05,Math.min(y,zo(lo.wall.top)),m-.05,Math.min(y,zo(lo.wall.top)),m,n,n);const[W,q]=He(-.75,-.2);So(e.base.ironBlack,e.base.ceramicWhite,o,W,q,I,D,T,A,m+1.45,.7,.68)}{const x=Math.hypot(g[0]-b[0],g[1]-b[1]),k=(g[0]-b[0])/x,E=(g[1]-b[1])/x,I=E,D=-k,T=Math.min(c0(b[0],b[1]),c0(g[0],g[1])),A=f.streetDoor,C=Math.max(.02,A.at-A.width*.5),G=Math.min(x-.02,A.at+A.width*.5),W=z(b,g,C),q=z(b,g,G),_=T+A.height;C>.05&&ae(t,b,W,M,T-.3,y,T-.3,y,m,t,n),x-G>.05&&ae(t,q,g,M,T-.3,y,T-.3,y,m,t,n),ae(t,W,q,M,_,y,_,y,m,t,n),Ae(t,b,g,M+.06,y,y,.07);const j=z(b,g,A.at);C0(l,j[0],j[1],k,E,A.width,.08,T-.05,_),C0(a,j[0]+I*(M*.5+.04),j[1]+D*(M*.5+.04),k,E,A.width+.1,.06,T+.02,_+.02);for(let t0=-3;t0<=3;t0++){const O=t0*(A.width/7);C0(c,j[0]+k*O+I*(M*.5+.075),j[1]+E*O+D*(M*.5+.075),k,E,.03,.018,T+.04,_)}const F=[b[0]-k*1.65+I*(M*.5+.09),b[1]-E*1.65+D*(M*.5+.09)],B=[g[0]-k*.35+I*(M*.5+.09),g[1]-E*.35+D*(M*.5+.09)];ae(l,F,B,.14,_+.02,_+.14);for(const t0 of[-.52,.52])C0(p,j[0]+k*t0+I*(M*.5+.08),j[1]+E*t0+D*(M*.5+.08),k,E,.09,.08,_-.04,_+.09);const U=z(b,g,1.9);C0(v,U[0]+I*(M*.5+.04),U[1]+D*(M*.5+.04),k,E,.14,.08,T+1.15,T+1.38),C0(l,U[0]+I*(M*.5+.07),U[1]+D*(M*.5+.07),k,E,.16,.14,T+2.38,T+2.52)}{const x=r,k=[-41.6,30.35],E=c0(x[0],x[1]),I=c0(k[0],k[1]),D=2.05,T=1.55;ae(t,x,k,.24,E-.3,E+D,I-.3,I+T,Math.min(E,I)),Ae(t,x,k,.3,E+D,I+T,.07);const A=k[0]-x[0],C=k[1]-x[1],G=Math.hypot(A,C),W=A/G,q=C/G,_=-q,j=W,F=o(e.base.pot),B=o(e.base.soil),U=o(e.leaf);U.seed=.65;for(let t0=0;t0<5;t0++){const O=.14+t0*.18,o0=l0(x[0],k[0],O)+_*.2,i0=l0(x[1],k[1],O)+j*.2,h0=c0(o0,i0)+1.05+t0%2*.26;C0(F,o0,i0,W,q,.2,.16,h0-.16,h0-.04),C0(F,o0,i0,W,q,.26,.2,h0-.04,h0+.06),C0(B,o0,i0,W,q,.21,.15,h0+.04,h0+.08),C0(U,o0+_*.02,i0+j*.02,W,q,.24,.18,h0+.07,h0+.24)}}}function c3(e,o){const t=o(e.plaster),n=o(e.base.roof),s=o(e.maroonMetal),a=o(e.base.ironBlack),c=o(e.base.ironGreen),l=o(e.greyBin),p=o(e.base.steel),h=o(e.base.timberDark),d=o(e.base.timberBench),v=o(e.base.painted),f=Le.recess.points,r=zo(Le.recess.top);for(let i=0;i+1<f.length;i++){const u=f[i],w=f[i+1],b=c0(u[0],u[1]),g=c0(w[0],w[1]);ae(t,u,w,Le.recess.thickness,b-.3,r,g-.3,r,Math.min(b,g)),Ae(t,u,w,Le.recess.thickness+.06,r,r,.07)}{const i=f[0],u=f[1],w=u[0]-i[0],b=u[1]-i[1],g=Math.hypot(w,b),m=w/g,y=b/g,M=y,P=-m,z=[i[0]+m*.65+M*.34,i[1]+y*.65+P*.34],x=[u[0]-m*.75+M*.34,u[1]-y*.75+P*.34],k=c0(z[0],z[1])+.12,E=c0(x[0],x[1])+.12,I=.44;ae(t,z,x,.42,k-.3,k+I,E-.3,E+I,Math.min(k,E)),Ae(t,z,x,.5,k+I,E+I,.07);for(const D of[.16,.22]){const T=i[0]+m*.155+M*D,A=i[1]+y*.155+P*D;k0(v,Yt(T,k-.1,A),Yt(T,r-.04,A),.02,.02,8)}}{const i=Le.buildings[0],u=i.ring,w=zo(i.top),b=Ho(u),[g,m]=tn(u),y=c0(g,m)+.12;Ao(t,t,u,b-.3,w,[],y);const M=ss(Yo(u),!0),P=M.map(([O,o0])=>{const i0=O-g,z0=o0-m,h0=Math.hypot(i0,z0)||1;return[O+i0/h0*.18,o0+z0/h0*.18]}),z=M.map(([O,o0])=>[l0(O,g,.32),l0(o0,m,.32)]);Ao(n,n,P,w-.06,w+.05);for(let O=0;O<P.length;O++){const o0=(O+1)%P.length;n.quad(dt(P[o0][0],w+.05,P[o0][1]),dt(P[O][0],w+.05,P[O][1]),dt(z[O][0],w+.24,z[O][1]),dt(z[o0][0],w+.24,z[o0][1]))}n.horizontal(z,w+.24,!0);const x=u[3],k=u[2],E=k[0]-x[0],I=k[1]-x[1],D=Math.hypot(E,I),T=E/D,A=I/D,C=A,G=-T,W=Math.min(c0(x[0],x[1]),c0(k[0],k[1]))+.12,q=(O,o0,i0,z0)=>{const h0=x[0]+T*O,X0=x[1]+A*O,H0=Math.min(W+i0,w-.16);C0(a,h0+C*.02,X0+G*.02,T,A,o0+.08,.05,W,H0+.04,W),C0(s,h0+C*.036,X0+G*.036,T,A,o0,.04,W+.02,H0,W),z0&&C0(a,h0+C*.058,X0+G*.058,T,A,.03,.02,W+.02,H0),So(e.base.ironBlack,e.yellowBin,o,h0+T*(o0*.26)+C*.055,X0+A*(o0*.26)+G*.055,T,A,C,G,(W+H0)*.56,.18,.22,.018)};q(1.42,1.78,2.04,!0),q(3.38,.94,1.88,!1);const _=u[0],j=u[1],F=1.15,B=8,U=[.06,.35,.65,.94],t0=[];for(const O of U){const o0=[l0(x[0],k[0],O),l0(x[1],k[1],O)],i0=[l0(_[0],j[0],O),l0(_[1],j[1],O)],z0=[];for(let h0=0;h0<=B;h0++){const X0=h0/B,H0=w+.1+Math.sin(X0*Math.PI)*F;z0.push(Yt(l0(o0[0],i0[0],X0),H0,l0(o0[1],i0[1],X0)))}t0.push(z0);for(let h0=0;h0<B;h0++)k0(c,z0[h0],z0[h0+1],.018,.018,6)}for(let O=1;O<B;O++)for(let o0=0;o0+1<t0.length;o0++)k0(c,t0[o0][O],t0[o0+1][O],.01,.01,5)}{const[i,u]=Le.serviceGate.points,w=Math.min(c0(i[0],i[1]),c0(u[0],u[1]))+.12,b=w+Le.serviceGate.height,g=u[0]-i[0],m=u[1]-i[1],y=Math.hypot(g,m),M=g/y,P=m/y,z=P,x=-M,k=(i[0]+u[0])*.5,E=(i[1]+u[1])*.5;C0(l,k,E,M,P,y,.08,w-.2,b),C0(a,k+z*.045,E+x*.045,M,P,.035,.025,w,b),C0(p,k+z*.045,E+x*.045,M,P,y+.06,.03,b-.05,b+.02)}{const i=Le.buildings[1],u=i.ring,w=zo(i.top),b=Ho(u),[g,m]=tn(u),y=c0(g,m)+.12;Ao(t,t,u,b-.3,w,[],y);const M=ss(Yo(u),!0);for(let W=0;W<M.length;W++)Ae(t,M[W],M[(W+1)%M.length],.24,w,w,.06);const P=u[3],z=u[2],x=z[0]-P[0],k=z[1]-P[1],E=Math.hypot(x,k),I=x/E,D=k/E,T=D,A=-I,C=(P[0]+z[0])*.5,G=(P[1]+z[1])*.5;C0(a,C+T*.02,G+A*.02,I,D,.86,.04,y+.4,w-.25),C0(l,C+T*.036,G+A*.036,I,D,.78,.03,y+.44,w-.29)}{const[i,u]=Le.slattedGate.points,w=c0(i[0],i[1]),b=c0(u[0],u[1]),g=Le.slattedGate.height,m=u[0]-i[0],y=u[1]-i[1],M=Math.hypot(m,y),P=m/M,z=y/M,x=z,k=-P;ae(h,i,u,.08,w-.3,w+g,b-.3,b+g);const E=4;for(let D=0;D<=E;D++){const T=D/E,A=l0(i[0],u[0],T),C=l0(i[1],u[1],T),G=l0(w,b,T);C0(a,A,C,P,z,.09,.14,G-.3,G+g+.04)}const I=15;for(let D=0;D<I;D++){const T=.12+D/I*(g-.2),A=[i[0]+x*.055,i[1]+k*.055],C=[u[0]+x*.055,u[1]+k*.055];ae(d,A,C,.03,w+T,w+T+.09,b+T,b+T+.09)}}}function r3(e,o){const t=o(e.plaster),n=o(e.base.roof),s=o(e.base.terracotta),a=o(e.sandstone),c=o(e.concrete),l=o(e.base.ironBlack),p=o(e.base.steel),h=o(e.base.glass),d=o(e.base.timberDark),v=Za.buildings,f=g=>v.find(m=>m.id===g),r=Le.hotelWing.ring,i=zo(Le.hotelWing.top),u=Ho(r);Ao(t,n,r,u-.35,i,[],u);{const g=r[2],m=r[1],y=m[0]-g[0],M=m[1]-g[1],P=Math.hypot(y,M),z=y/P,x=M/P,k=-x,E=z;C0(s,(g[0]+m[0])*.5+k*.08,(g[1]+m[1])*.5+E*.08,z,x,P+.2,.24,i-.14,i+.08),C0(l,(g[0]+m[0])*.5+k*.05,(g[1]+m[1])*.5+E*.05,z,x,P+.12,.08,i-.18,i-.14);{const D=[g[0]+z*6+k*.14,g[1]+x*6+E*.14],T=[g[0]+z*27+k*.14,g[1]+x*27+E*.14],A=c0(D[0],D[1]),C=c0(T[0],T[1]);ae(a,D,T,.26,A-.3,A+.72,C-.3,C+.72,Math.min(A,C)),Ae(c,D,T,.32,A+.72,C+.72,.05)}const I=ca.features.find(D=>D.id==="picasso-stone-plinth");if(I){const[D,T]=I.points,A=c0(D[0],D[1]),C=c0(T[0],T[1]);ae(a,D,T,.24,A-.3,A+I.height,C-.3,C+I.height,Math.min(A,C)),Ae(c,D,T,.3,A+I.height,C+I.height,.05)}{const D=ca.ramp.ring,T=Ho(D),A=T+ca.ramp.rise,C=D[0],G=D[1],W=D[3],q=4;for(let F=0;F<q;F++){const B=F/q,U=(F+1)/q,t0=l0(T+.16,A,U),O=[l0(C[0],G[0],B),l0(C[1],G[1],B)],o0=[l0(C[0],G[0],U),l0(C[1],G[1],U)],i0=[l0(W[0],D[2][0],U),l0(W[1],D[2][1],U)],z0=[l0(W[0],D[2][0],B),l0(W[1],D[2][1],B)];Ze(c,[dt(O[0],t0,O[1]),dt(z0[0],t0,z0[1]),dt(i0[0],t0,i0[1]),dt(o0[0],t0,o0[1])],0,T-.25)}const _=Yt(C[0],T+.96,C[1]),j=Yt(G[0],A+.96,G[1]);k0(l,_,j,.02,.02,8),k0(l,Yt(C[0],T+.52,C[1]),Yt(G[0],A+.52,G[1]),.014,.014,6);for(let F=0;F<=3;F++){const B=F/3,U=l0(C[0],G[0],B),t0=l0(C[1],G[1],B),O=l0(T,A,B);k0(l,Yt(U,O-.1,t0),Yt(U,O+.96,t0),.018,.018,6)}}for(const D of[9.5,13.5,17.5,21.5,25.5]){const T=g[0]+z*D,A=g[1]+x*D,C=i-1.18,G=1.24,W=1.18;C0(l,T+k*.025,A+E*.025,z,x,G,.05,C-W*.5,C+W*.5);for(let q=0;q<=4;q++){const _=l0(-G*.5,G*.5,q/4);C0(t,T+z*_+k*.055,A+x*_+E*.055,z,x,.075,.07,C-W*.5-.04,C+W*.5+.04);const j=l0(-W*.5,W*.5,q/4);C0(t,T+k*.055,A+E*.055,z,x,G+.08,.07,C+j-.038,C+j+.038)}}}const w=f("6465301UF1366N_part2");if(w){const g=w.ring,m=Ho(g),y=zo(3.15);Ao(t,t,g,m-.35,y,[],m);const M=ss(Yo(g),!0),[P,z]=tn(M),x=M.map(([I,D])=>{const T=I-P,A=D-z,C=Math.hypot(T,A)||1;return[I+T/C*.34,D+A/C*.34]});Ao(t,c,x,y-.18,y+.06);const k=g[7],E=g[0];k0(p,Yt(k[0],y+.95,k[1]),Yt(E[0],y+.95,E[1]),.02,.02,6);for(let I=0;I<=5;I++){const D=I/5,T=l0(k[0],E[0],D),A=l0(k[1],E[1],D);k0(p,Yt(T,y,A),Yt(T,y+.95,A),.016,.016,6)}}const b=f("6465301UF1366N_part4");if(b){const g=b.ring,m=Ho(g),y=zo(12.8);Ao(t,c,g,m-.4,y,[],m);const M=ss(Yo(g),!0);for(let _=0;_<M.length;_++){const j=M[_],F=M[(_+1)%M.length];ae(t,j,F,.32,y-.05,y+.55),ae(l,j,F,.35,y+.51,y+.555),Ae(s,j,F,.4,y+.55,y+.55,.08)}const P=[-20.86,10.89],z=[11.55,48.76],x=z[0]-P[0],k=z[1]-P[1],E=Math.hypot(x,k),I=x/E,D=k/E,T=-D,A=I,C=[zo(4.1),zo(6.95),zo(9.8)],G=1.45,W=11,q=(E-2)/W;for(const _ of C){const j=(P[0]+z[0])*.5+T*(G*.5),F=(P[1]+z[1])*.5+A*(G*.5);C0(t,j,F,I,D,E-.4,G,_-.22,_),C0(l,(P[0]+z[0])*.5+T*(G-.06),(P[1]+z[1])*.5+A*(G-.06),I,D,E-.45,.09,_-.255,_-.22);const B=_+.08,U=_+1.02,t0=P[0]+I*.35+T*(G-.06),O=P[1]+D*.35+A*(G-.06),o0=z[0]-I*.35+T*(G-.06),i0=z[1]-D*.35+A*(G-.06);k0(l,Yt(t0,U,O),Yt(o0,U,i0),.024,.024,6),k0(l,Yt(t0,B,O),Yt(o0,B,i0),.018,.018,6);const z0=Math.floor((E-.7)/.36);for(let h0=0;h0<=z0;h0++){const X0=h0/z0,H0=l0(t0,o0,X0),gt=l0(O,i0,X0),wt=h0%11===0?.022:.011;k0(l,Yt(H0,_,gt),Yt(H0,U,gt),wt,wt,4)}for(let h0=0;h0<=W;h0++){const X0=1+h0*q,H0=P[0]+I*X0+T*(G*.48),gt=P[1]+D*X0+A*(G*.48);if(C0(t,H0,gt,I,D,.18,G*.92,_,_+2.65),h0<W){const wt=1+(h0+.5)*q,R0=P[0]+I*wt,d0=P[1]+D*wt,V0=q*.68;C0(l,R0+T*.025,d0+A*.025,I,D,V0+.06,.05,_+.01,_+2.26),C0(h,R0+T*.052,d0+A*.052,I,D,V0-.02,.035,_+.04,_+2.21),C0(t,R0+T*.09,d0+A*.09,I,D,V0+.24,.14,_+2.26,_+2.38);for(const Z0 of[-1,1])C0(t,R0+I*(Z0*(V0*.5+.065))+T*.085,d0+D*(Z0*(V0*.5+.065))+A*.085,I,D,.11,.13,_,_+2.28);C0(d,R0+T*.072,d0+A*.072,I,D,V0+.06,.055,_+2.2,_+2.26),C0(d,R0+T*.072,d0+A*.072,I,D,V0+.06,.055,_,_+.05);for(const Z0 of[-.5,0,.5])C0(d,R0+I*(Z0*V0)+T*.074,d0+D*(Z0*V0)+A*.074,I,D,.058,.055,_+.04,_+2.22)}}}C0(t,(P[0]+z[0])*.5+T*(G*.52),(P[1]+z[1])*.5+A*(G*.52),I,D,E-.2,G+.1,y-.24,y),C0(l,(P[0]+z[0])*.5+T*(G+.01),(P[1]+z[1])*.5+A*(G+.01),I,D,E-.24,.09,y-.275,y-.24)}}function i3(e,o){const t=o(e.plaster),n=o(e.base.terracotta),s=o(e.base.ironBlack),a=o(e.base.steel),c=o(e.base.painted),l=o(e.base.timberDark),p=o(e.base.awning);{const[h,d]=Cs.tower.centre,v=Cs.tower.turn*Math.PI/180,f=Math.cos(v),r=Math.sin(v),i=zo(Cs.tower.top),u=c0(h,d),w=u-.35,b=2.7*.5,g=2.15*.5,m=(A,C,G)=>[h+A*f-C*r,G,d+A*r+C*f],y=[[-1,-1],[1,-1],[1,1],[-1,1]],M=y.map(([A,C])=>m(A*b,C*b,w)),P=y.map(([A,C])=>m(A*g,C*g,i));for(let A=0;A<4;A++){const C=(A+1)%4;t.quadUV(M[C],M[A],P[A],P[C],[0,w-u],[2.7,w-u],[2.42,i-u],[.28,i-u])}t.quad(P[0],P[3],P[2],P[1]),t.quad(M[0],M[1],M[2],M[3]),C0(s,h,d,f,r,2.22,2.22,i-.195,i-.16),C0(t,h,d,f,r,2.3,2.3,i-.16,i+.06);const z=i-1.56,x=i-.34,k=((z+x)*.5-w)/(i-w),E=l0(b,g,k),I=[{nx:r,nz:-f,tx:f,tz:r},{nx:f,nz:r,tx:-r,tz:f},{nx:-r,nz:f,tx:-f,tz:-r},{nx:-f,nz:-r,tx:r,tz:-f}];for(const A of I)for(const C of[-.36,0,.36]){const G=h+A.nx*(E+.012)+A.tx*C,W=d+A.nz*(E+.012)+A.tz*C;C0(s,G+A.nx*.008,W+A.nz*.008,A.tx,A.tz,.13,.036,z,x);for(const q of[-1,1])C0(t,G+A.tx*(q*.088)+A.nx*.032,W+A.tz*(q*.088)+A.nz*.032,A.tx,A.tz,.048,.075,z-.04,x+.04);C0(t,G+A.nx*.034,W+A.nz*.034,A.tx,A.tz,.224,.078,x,x+.05),C0(t,G+A.nx*.034,W+A.nz*.034,A.tx,A.tz,.224,.078,z-.05,z)}const D=i+2.85;C0(a,h,d,f,r,.24,.24,i+.04,i+.12),k0(a,Yt(h,i+.06,d),Yt(h,D,d),.032,.018,8);const T=(A,C,G,W,q)=>{const _=-G,j=C;k0(a,Yt(h-C*W*.4,A,d-G*W*.4),Yt(h+C*W*.6,A,d+G*W*.6),.014,.012,6);for(let F=0;F<q;F++){const B=F/(q-1),U=h+C*l0(-W*.38,W*.56,B),t0=d+G*l0(-W*.38,W*.56,B),O=l0(.44,.19,B);k0(a,Yt(U-_*O,A,t0-j*O),Yt(U+_*O,A,t0+j*O),.009,.009,5)}};T(i+1.88,f,r,1.35,6),T(i+2.58,-r,f,1.05,5)}{const h=Xn.ninetyMiles,d=h.ring,v=zo(h.top),f=Ho(d);Ao(t,t,d,f-.35,v,[],f);const r=ss(Yo(d),!0);for(let A=0;A<r.length;A++){const C=r[A],G=r[(A+1)%r.length];Ae(t,C,G,.28,v,v,.08)}const i=d[0],u=d[1],w=u[0]-i[0],b=u[1]-i[1],g=Math.hypot(w,b),m=w/g,y=b/g,[M,P]=tn(d);let z=b/g,x=-w/g;((i[0]+u[0])*.5-M)*z+((i[1]+u[1])*.5-P)*x<0&&(z=-z,x=-x);const k=Xn.sign,E=i[0]+m*k.along,I=i[1]+y*k.along;So(e.base.painted,e.base.ironBlack,o,E,I,m,y,z,x,v-k.below-k.height*.5,k.width,k.height,.04);const D=[[-7.33,64.06],[-4.2,68.4],[-.2,72.1],[5.41,78.23]],T=[2.45,2.2,2];for(let A=0;A+1<D.length;A++){const C=D[A],G=D[A+1],W=c0(C[0],C[1]),q=c0(G[0],G[1]),_=T[A];ae(t,C,G,.26,W-.3,W+_,q-.3,q+_,Math.min(W,q)),Ae(t,C,G,.32,W+_,q+_,.07);const j=G[0]-C[0],F=G[1]-C[1],B=Math.hypot(j,F),U=j/B,t0=F/B,O=t0,o0=-U,i0=(C[0]+G[0])*.5,z0=(C[1]+G[1])*.5,h0=(W+q)*.5;if(A===0){C0(s,i0+O*.13,z0+o0*.13,U,t0,1.35,.05,h0,h0+2.05),C0(c,i0+O*.15,z0+o0*.15,U,t0,1.25,.04,h0+.02,h0+2);const X0=[i0-U*1.4+O*.14,z0-t0*1.4+o0*.14],H0=[i0+U*1.4+O*.14,z0+t0*1.4+o0*.14],gt=[H0[0]+O*.95,H0[1]+o0*.95],wt=[X0[0]+O*.95,X0[1]+o0*.95];Ze(p,[dt(X0[0],h0+2.35,X0[1]),dt(H0[0],h0+2.35,H0[1]),dt(gt[0],h0+2,gt[1]),dt(wt[0],h0+2,wt[1])],.06)}else A===1&&(C0(s,i0+O*.13,z0+o0*.13,U,t0,1.05,.05,h0,h0+1.9),C0(l,i0+O*.15,z0+o0*.15,U,t0,.96,.04,h0+.02,h0+1.86))}}{const h=Xn.gardenWall,d=h.points;for(let v=0;v+1<d.length;v++){const f=d[v],r=d[v+1],i=c0(f[0],f[1]),u=c0(r[0],r[1]);ae(t,f,r,h.thickness,i-.3,i+h.height,u-.3,u+h.height,Math.min(i,u)),Ae(t,f,r,h.thickness+.06,i+h.height,u+h.height,.07)}for(const v of[d[0],d[d.length-1]]){const f=c0(v[0],v[1]);C0(t,v[0],v[1],1,0,.34,.34,f-.3,f+h.height+.12,f),C0(n,v[0],v[1],1,0,.4,.4,f+h.height+.12,f+h.height+.18)}}}function l3(e,o){const t=o(e.plaster),n=o(e.base.terracotta),s=o(e.concrete),a=o(e.sandstone),c=o(e.base.ironGreen),l=o(e.base.ironBlack),p=o(e.base.painted);{const h=Cs.eastTerrace,d=h.ring,v=[d[2],d[1],d[0]];for(let G=0;G+1<v.length;G++){const W=v[G],q=v[G+1],_=Math.hypot(q[0]-W[0],q[1]-W[1]),j=Math.max(1,Math.round(_/5));for(let F=0;F<j;F++){const B=[l0(W[0],q[0],F/j),l0(W[1],q[1],F/j)],U=[l0(W[0],q[0],(F+1)/j),l0(W[1],q[1],(F+1)/j)],t0=c0(B[0],B[1]),O=c0(U[0],U[1]);ae(t,B,U,h.wallThickness,t0-.3,t0+h.wallHeight,O-.3,O+h.wallHeight,Math.min(t0,O)),Ae(n,B,U,h.wallThickness+.08,t0+h.wallHeight,O+h.wallHeight,.07)}}const f=Ho(d);Ao(s,s,d,f-.3,f+.14);const r=Za.buildings.find(G=>G.id==="6465801UF1366N_part3"),i=d[3],u=d[4],b=(c0(i[0],i[1])+c0(u[0],u[1]))*.5+3.6;if(r){const G=Ho(r.ring);Ao(t,t,r.ring,G-.35,b,[],G)}const g=u[0]-i[0],m=u[1]-i[1],y=Math.hypot(g,m),M=g/y,P=m/y,z=-P,x=M,k=1.8,E=.2,I=[i[0]-M*.2,i[1]-P*.2],D=[u[0]+M*.2,u[1]+P*.2],T=[D[0]+z*k,D[1]+x*k],A=[I[0]+z*k,I[1]+x*k];Ze(t,[dt(I[0],b,I[1]),dt(A[0],b,A[1]),dt(T[0],b,T[1]),dt(D[0],b,D[1])],E);const C=b-E;for(let G=.9;G<=y-.5;G+=2.6){const W=[i[0]+M*G-z*.08,i[1]+P*G-x*.08],q=[i[0]+M*G+z*(k-.14),i[1]+P*G+x*(k-.14)];ae(t,W,q,.22,C-.34,C+.02,C-.22,C+.02)}}{const h=fc.points,d=1.95,v=fc.thickness;for(let f=0;f+1<h.length;f++){const r=h[f],i=h[f+1],u=i[0]-r[0],w=i[1]-r[1],b=Math.hypot(u,w),g=u/b,m=w/b,y=m,M=-g,P=Math.max(2,Math.round(b/4.4));for(let z=0;z<P;z++){const x=[l0(r[0],i[0],z/P),l0(r[1],i[1],z/P)],k=[l0(r[0],i[0],(z+1)/P),l0(r[1],i[1],(z+1)/P)],I=c0((x[0]+k[0])*.5,(x[1]+k[1])*.5)+d,D=Math.min(c0(x[0],x[1]),c0(k[0],k[1]));ae(t,x,k,v,D-.3,I,D-.3,I,D),Ae(t,x,k,v+.06,I,I,.07);const T=c0(x[0],x[1]);C0(t,x[0]+y*.1,x[1]+M*.1,g,m,.38,v+.22,T-.3,I+.08,T),C0(t,x[0]+y*.1,x[1]+M*.1,g,m,.44,v+.28,I+.08,I+.14)}if(f===h.length-2){const z=c0(i[0],i[1]);C0(t,i[0]+y*.08,i[1]+M*.08,g,m,.4,v+.2,z-.3,z+d+.1,z)}if(f===1){const z=[l0(r[0],i[0],.42),l0(r[1],i[1],.42)],x=c0(z[0],z[1])+.12,k=1.48,E=1.76;C0(l,z[0]+y*(v*.5+.01),z[1]+M*(v*.5+.01),g,m,k+.08,.04,x-.04,x+E+.04);for(const I of[-1,1]){C0(p,z[0]+g*(I*k*.25)+y*(v*.5+.025),z[1]+m*(I*k*.25)+M*(v*.5+.025),g,m,k*.47,.04,x,x+E);for(const D of[.35,1.4])C0(l,z[0]+g*(I*k*.4)+y*(v*.5+.05),z[1]+m*(I*k*.4)+M*(v*.5+.05),g,m,.22,.016,x+D,x+D+.035)}}}}{const h=[[25.6,97.35],[24.5,96.17],[18.5,99.6],[11.5,102]],d=.9,v=1.42;for(let f=0;f+1<h.length;f++){const r=h[f],i=h[f+1],u=c0(r[0],r[1]),w=c0(i[0],i[1]),b=Math.min(u,w);ae(a,r,i,.32,u-.35,u+d,w-.35,w+d,b),Ae(s,r,i,.38,u+d,w+d,.06);const g=Math.hypot(i[0]-r[0],i[1]-r[1]),m=u+d+.06+v,y=w+d+.06+v,M=u+d+.14,P=w+d+.14;k0(c,Yt(r[0],m,r[1]),Yt(i[0],y,i[1]),.022,.022,6),k0(c,Yt(r[0],M,r[1]),Yt(i[0],P,i[1]),.018,.018,6);const z=Math.max(1,Math.round(g/2.2));for(let k=0;k<=z;k++){const E=k/z,I=l0(r[0],i[0],E),D=l0(r[1],i[1],E),T=l0(u+d+.04,w+d+.04,E),A=l0(m+.04,y+.04,E);C0(c,I,D,1,0,.055,.055,T,A)}const x=Math.max(2,Math.floor(g/.15));for(let k=1;k<x;k++){const E=k/x,I=l0(r[0],i[0],E),D=l0(r[1],i[1],E),T=l0(M,P,E),A=l0(m,y,E);k0(c,Yt(I,T,D),Yt(I,A,D),.01,.01,4)}}}}function h3(e,o){const t=o(e.plaster),n=o(e.base.roof),s=o(e.base.terracotta),a=o(e.concrete),c=o(e.base.glass),l=o(e.base.timberDark),p=o(e.base.timber),h=o(e.azulejo),d=o(e.base.ironBlack),v=o(e.base.steel),f=Za.buildings;for(const r of f){if(!r.floors||r.floors<=0||!r.ring||r.ring.length<3||Jl.has(r.id)||Ql.has(r.id))continue;const i=Yo(r.ring);if(i.length<3||Math.abs(ko(i))<1)continue;const[u,w,b,g]=sc(i),[m,y]=tn(i),M=m>=-118&&b>=-118,P=m>=-136&&y<=-25;if(!M&&!P||u>44||g<-85||w>106)continue;const z=Ho(i),x=c0(m,y),k=r.floors>=5,E=r.id==="6364501UF1366S_part5",I=r.id==="6365201UF1366N_part2",D=r.id==="6265501UF1366N_part4",T=r.id==="6265501UF1366N_part5",A=k?$e(r.floors,5,11)*3.05:D?3.45:r.floors===1?3.25:6.15,C=x+A,G=E||D||T;if(Ao(t,k?a:G?t:n,i,z-.45,C,r.holes??[],z),k){const W=ss(i,!0);for(let q=0;q<W.length;q++){const _=W[q],j=W[(q+1)%W.length];ae(t,_,j,.34,C-.05,C+.7),ae(d,_,j,.36,C+.66,C+.705),Ae(t,_,j,.4,C+.7,C+.7,.07);const F=j[0]-_[0],B=j[1]-_[1],U=Math.hypot(F,B);if(U<4)continue;const t0=F/U,O=B/U,o0=B/U,i0=-F/U,z0=Math.min(r.floors,10);for(let h0=1;h0<z0;h0++){const X0=x+h0*3.05;C0(t,(_[0]+j[0])*.5+o0*.25,(_[1]+j[1])*.5+i0*.25,t0,O,U-.8,.5,X0-.14,X0+.08),C0(d,(_[0]+j[0])*.5+o0*.44,(_[1]+j[1])*.5+i0*.44,t0,O,U-.85,.08,X0-.175,X0-.14);for(let H0=2;H0<U-1.8;H0+=3.8)C0(d,_[0]+t0*H0+o0*.02,_[1]+O*H0+i0*.02,t0,O,2.2,.04,X0+.12,X0+2.18),C0(c,_[0]+t0*H0+o0*.04,_[1]+O*H0+i0*.04,t0,O,2.06,.03,X0+.16,X0+2.14)}}}else{const W=ss(i,!0);if(G)for(let q=0;q<W.length;q++){const _=W[q],j=W[(q+1)%W.length];ae(t,_,j,.28,C-.05,C+.34),ae(d,_,j,.3,C+.31,C+.345),Ae(t,_,j,.34,C+.34,C+.34,.07)}else e3(n,s,i,C,r.holes??[]);for(let q=0;q<W.length;q++){if(E&&(q===4||q===8||q===19)||I&&(q===0||q===6)||D||T)continue;const _=W[q],j=W[(q+1)%W.length],F=j[0]-_[0],B=j[1]-_[1],U=Math.hypot(F,B);if(U<3.6)continue;const t0=(_[0]+j[0])*.5,O=(_[1]+j[1])*.5;if(t0<-122||t0>34||O<-75||O>92)continue;const o0=F/U,i0=B/U,z0=B/U,h0=-F/U,X0=c0(t0,O),H0=Math.min(3,Math.max(1,Math.floor((U-1.2)/3.4)));for(let gt=0;gt<H0;gt++){const wt=(gt+.5)/H0,R0=l0(_[0],j[0],wt),d0=l0(_[1],j[1],wt),V0=c0(R0,d0);jc(e,o,R0,d0,o0,i0,z0,h0,V0+1.05,1.05,1.2,!0),r.floors>=2&&jc(e,o,R0,d0,o0,i0,z0,h0,V0+3.95,1.05,1.2,!0)}U>5&&q===0&&So(e.base.timberDark,e.base.ceramicWhite,o,_[0]+o0*.75,_[1]+i0*.75,o0,i0,z0,h0,X0+1.55,.24,.18,.025)}if(D){const q=W[0],_=W[1],j=_[0]-q[0],F=_[1]-q[1],B=Math.hypot(j,F)||1,U=j/B,t0=F/B,O=F/B,o0=-j/B;{const i0=l0(q[0],_[0],.84),z0=l0(q[1],_[1],.84),h0=c0(i0,z0),X0=1.02,H0=2.08;C0(d,i0+O*.02,z0+o0*.02,U,t0,X0+.08,.04,h0-.05,h0+H0+.04),C0(p,i0+O*.036,z0+o0*.036,U,t0,X0,.04,h0,h0+H0);for(const gt of[-.46,0,.46])C0(l,i0+U*(gt*X0)+O*.056,z0+t0*(gt*X0)+o0*.056,U,t0,.045,.018,h0+.02,h0+H0-.02);C0(v,i0-U*.36+O*.068,z0-t0*.36+o0*.068,U,t0,.03,.035,h0+.98,h0+1.12),So(e.base.ironBlack,e.base.ceramicWhite,o,i0-U*.72,z0-t0*.72,U,t0,O,o0,h0+1.56,.22,.16,.02),C0(d,i0-U*.72+O*.08,z0-t0*.72+o0*.08,U,t0,.14,.14,h0+1.78,h0+2.04)}{const i0=l0(q[0],_[0],.48),z0=l0(q[1],_[1],.48);hn(e,o,i0,z0,U,t0,O,o0,c0(i0,z0)+1.02,1.56,1.16,.16);const h0=l0(q[0],_[0],.16),X0=l0(q[1],_[1],.16);hn(e,o,h0,X0,U,t0,O,o0,c0(h0,X0)+1.04,.9,1.08,.24)}{const i0=l0(q[0],_[0],.52)-O*1.4,z0=l0(q[1],_[1],.52)-o0*1.4,h0=2.45;C0(t,i0,z0,U,t0,3.6,3.2,C-.1,C+h0,x),C0(d,i0,z0,U,t0,3.66,3.26,C+h0-.035,C+h0),C0(t,i0,z0,U,t0,3.74,3.34,C+h0,C+h0+.07,x),hn(e,o,i0+O*1.6,z0+o0*1.6,U,t0,O,o0,C+.72,.78,1.02,.32)}if(W.length>=8){const i0=W[7],z0=W[0],h0=z0[0]-i0[0],X0=z0[1]-i0[1],H0=Math.hypot(h0,X0)||1,gt=h0/H0,wt=X0/H0,R0=X0/H0,d0=-h0/H0,V0=(i0[0]+z0[0])*.5,Z0=(i0[1]+z0[1])*.5;hn(e,o,V0,Z0,gt,wt,R0,d0,c0(V0,Z0)+1.05,1.15,1.12,.22)}}if(T)for(let q=0;q<W.length;q++){const _=W[q],j=W[(q+1)%W.length],F=j[0]-_[0],B=j[1]-_[1],U=Math.hypot(F,B);if(U<3)continue;const t0=F/U,O=B/U,o0=B/U,i0=-F/U;if(o0<.25&&i0>-.25)continue;const z0=(_[0]+j[0])*.5,h0=(_[1]+j[1])*.5,X0=c0(z0,h0);hn(e,o,z0,h0,t0,O,o0,i0,X0+3.85,1.05,1.18,.24)}if(I){const q=yn.southGableWall,[_,j]=q.wallStart,[F,B]=q.wallEnd,U=F-_,t0=B-j,O=Math.hypot(U,t0)||1,o0=U/O,i0=t0/O,z0=t0/O,h0=-U/O,X0=o(e.base.ironBlack),H0=o(e.base.painted),gt=o(e.base.steel),wt=q.window,R0=l0(_,F,wt.t),d0=l0(j,B,wt.t),V0=c0(R0,d0),Z0=wt.width*.5,Mt=V0+wt.sillHeight,rt=V0+wt.springHeight,Wt=wt.archTopHeight-wt.springHeight,$t=10;for(let y0=0;y0<$t;y0++){const N=-Z0+wt.width*y0/$t,Y=-Z0+wt.width*(y0+1)/$t,s0=(N+Y)*.5,f0=Y-N+.004,S0=s0/Z0,v0=rt+Wt*Math.sqrt(Math.max(0,1-S0*S0));C0(c,R0+o0*s0+z0*.015,d0+i0*s0+h0*.015,o0,i0,f0,.03,Mt+.01,v0);const P0=Z0+.07,I0=s0/P0,W0=rt+(Wt+.08)*Math.sqrt(Math.max(0,1-I0*I0));C0(t,R0+o0*s0+z0*.025,d0+i0*s0+h0*.025,o0,i0,f0+.012,.05,v0,W0)}C0(t,R0+z0*.045,d0+h0*.045,o0,i0,wt.width+.14,.09,Mt-.05,Mt+.01);const Q0=wt.grilleDepth,A0=rt+.04;for(let y0=0;y0<wt.verticalBars;y0++){const N=l0(-Z0,Z0,y0/(wt.verticalBars-1)),Y=R0+o0*N+z0*Q0,s0=d0+i0*N+h0*Q0;k0(X0,Yt(Y,Mt+.01,s0),Yt(Y,A0,s0),.01,.01,6)}for(let y0=0;y0<wt.horizontalBars;y0++){const N=l0(Mt+.06,A0-.06,y0/(wt.horizontalBars-1));k0(X0,Yt(R0-o0*(Z0+.015)+z0*Q0,N,d0-i0*(Z0+.015)+h0*Q0),Yt(R0+o0*(Z0+.015)+z0*Q0,N,d0+i0*(Z0+.015)+h0*Q0),.011,.011,6)}for(const y0 of[-1,1])for(const N of[Mt+.12,A0-.1]){const Y=R0+o0*(y0*Z0),s0=d0+i0*(y0*Z0);k0(X0,Yt(Y,N,s0),Yt(Y+z0*Q0,N,s0+h0*Q0),.009,.009,5)}{const y0=l0(_,F,.91),N=l0(j,B,.91),Y=c0(y0,N),s0=Y+.44,f0=Y+1.04;C0(H0,y0+z0*.011,N+h0*.011,o0,i0,.44,.022,s0-.01,f0+.01),C0(X0,y0+z0*.014,N+h0*.014,o0,i0,.38,.024,s0+.025,f0-.025),C0(H0,y0+z0*.018,N+h0*.018,o0,i0,.35,.028,s0+.038,f0-.038),C0(gt,y0-o0*.12+z0*.033,N-i0*.12+h0*.033,o0,i0,.03,.01,(s0+f0)*.5-.028,(s0+f0)*.5+.028)}{const y0=q.downpipe,N=l0(_,F,y0.t)+z0*y0.offsetFromWall,Y=l0(j,B,y0.t)+h0*y0.offsetFromWall,s0=c0(N,Y);k0(H0,Yt(N,s0+y0.bottomHeight,Y),Yt(N,s0+y0.topHeight,Y),y0.radius,y0.radius,10),k0(H0,Yt(N,s0+y0.topHeight-.1,Y),Yt(N,s0+y0.topHeight+.02,Y),y0.radius*1.15,y0.radius*1.55,10);for(const f0 of[.14,.52,.88]){const S0=s0+l0(y0.bottomHeight,y0.topHeight,f0);k0(H0,Yt(N,S0-.015,Y),Yt(N,S0+.015,Y),y0.radius*1.18,y0.radius*1.18,10)}}}}}{const r=[-62.95,53.61],i=[-49.77,45.71],u=i[0]-r[0],w=i[1]-r[1],b=Math.hypot(u,w),g=u/b,m=w/b,y=m,M=-g,P=l0(r[0],i[0],.74),z=l0(r[1],i[1],.74),x=c0(P,z),k=2.6,E=.65,I=x+2.05,D=1;for(const A of[-1,1]){const C=P+g*(A*(D+.24))+y*(E*.5),G=z+m*(A*(D+.24))+M*(E*.5);C0(t,C,G,g,m,.48,E,x-.3,x+3.15,x)}const T=10;for(let A=0;A<T;A++){const C=l0(-D,D,A/T),G=l0(-D,D,(A+1)/T),W=(C+G)*.5,q=I+Math.sqrt(Math.max(0,D*D-W*W));C0(t,P+g*W+y*(E*.5),z+m*W+M*(E*.5),g,m,G-C+.02,E,q,x+3.15,x)}{const A=[P-g*(k*.58)-y*.05,z-m*(k*.58)-M*.05],C=[P+g*(k*.58)-y*.05,z+m*(k*.58)-M*.05],G=[C[0]+y*(E+.28),C[1]+M*(E+.28)],W=[A[0]+y*(E+.28),A[1]+M*(E+.28)];Ze(n,[dt(A[0],x+3.38,A[1]),dt(C[0],x+3.38,C[1]),dt(G[0],x+3.06,G[1]),dt(W[0],x+3.06,W[1])],.1)}C0(c,P+y*.06,z+M*.06,g,m,1.72,.05,x+.04,x+2.38),C0(l,P+y*.09,z+M*.09,g,m,.07,.06,x+.04,x+2.38),C0(l,P+y*.09,z+M*.09,g,m,1.8,.06,x+2.36,x+2.44);for(const A of[-1,1])C0(l,P+g*(A*.88)+y*.09,z+m*(A*.88)+M*.09,g,m,.07,.06,x+.04,x+2.38);So(e.base.timberDark,e.base.ceramicWhite,o,P+y*E,z+M*E,g,m,y,M,x+2.95,1.95,.32,.035)}{const r=Rs.frame.origin,i=Rs.frame.toward,u=ee(r,[i[0]-r[0],i[1]-r[1]]),w=(k,E)=>J(u,k,-E),b=u.ax,g=u.az,m=.62,y=1.05,M=Rs.wall.thickness,P=Rs.wall.pierWidth,z=(k,E)=>{const[I,D]=w(k,E),T=c0(I,D);C0(t,I,D,b,g,P,P,T-.28,T+y,T),C0(t,I,D,b,g,P+.06,P+.06,T+y,T+y+.05)},x=(k,E,I,D,T,A)=>{const C=w(k,E),G=w(I,D);if(Math.hypot(G[0]-C[0],G[1]-C[1])<.15)return;const W=c0(C[0],C[1]),q=c0(G[0],G[1]);ae(t,C,G,A,W-.28,W+T,q-.28,q+T,Math.min(W,q)),Ae(t,C,G,A+.05,W+T,q+T,.05)};for(const k of Rs.patios){const E=k.kind==="verge",I=E?Rs.wall.vergeHeight:m,D=E?Rs.wall.vergeThickness:M,T="gate"in k&&Array.isArray(k.gate)?k.gate:null;if(T){const[A,C]=T;A-k.s0>.35&&x(k.s0,k.oFront,A-P*.4,k.oFront,I,D),k.s1-C>.35&&x(C+P*.4,k.oFront,k.s1,k.oFront,I,D),z(A,k.oFront),z(C,k.oFront);const G=w(A+P*.45,k.oFront),W=w(C-P*.45,k.oFront),q=Math.min(c0(G[0],G[1]),c0(W[0],W[1]));if(Math.hypot(W[0]-G[0],W[1]-G[1])>.3){ae(l,G,W,.045,q+.22,q+.29),ae(l,G,W,.045,q+.78,q+.85);const j=7;for(let F=0;F<j;F++){const B=(F+.5)/j,U=l0(G[0],W[0],B),t0=l0(G[1],W[1],B);C0(p,U,t0,b,g,.065,.032,q+.06,q+.96)}}}else x(k.s0,k.oFront,k.s1,k.oFront,I,D);if(E||(z(k.s0,k.oFront),z(k.s1,k.oFront)),k.northWall&&x(k.s0,k.oFront,k.s0,k.oBack,m+.25,M),k.southWall&&x(k.s1,k.oFront,k.s1,k.oBack,m+.25,M),k.bench&&T){const A=T[0]>(k.s0+k.s1)*.5?k.s0+1.35:k.s1-1.35,[C,G]=w(A,k.oFront-.55),W=c0(C,G);C0(t,C,G,b,g,1.15,.42,W-.22,W+.46,W),C0(h,C,G,b,g,1.18,.44,W+.46,W+.5)}}}}function f3(e,o){s3(e,o),n3(e,o),a3(e,o),c3(e,o),r3(e,o),i3(e,o),l3(e,o),h3(e,o)}const Br=()=>At({key:"e1-clay",surface:lr+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s=newPS();
  vec2 p=cervantesPosition(wp.xz);
  bool east=p.x>=96.6;
  vec2 grid=vec2(p.x-(east?96.6:93.6),p.y+(east?.2:.02));
  float fw=clamp(pfwidth(grid),.0004,.06);
  Tile t=tileLattice(grid,vec2(.4),0.);
  float noise=vnoise2(p*154.);
  float cut=(.318-abs(t.local.x)-abs(t.local.y))*.7071;
  float edge=east ? (cut<0.?-cut:min(cut,t.edge)) : t.edge;
  float id=hash21(t.id);
  vec3 clay=mix(vec3(.39,.151,.077),vec3(.62,.321,.19),id);
  if(east && cut<0.) clay=vec3(.43,.225,.137);
  float face=smoothstep(.004-fw*.45,.008+fw*.45,edge+.004*(noise-.5));
  float grain=fbm2(p*6.+id);
  clay*=.74+.36*grain+.19*noise;
  vec3 mortar=vec3(.37,.329,.276)*(.65+.66*noise);
  s.albedo=mix(mortar,clay,face);
  float band=min(abs(p.x-93.6),abs(p.x-96.6));
  if(band<.058 || p.x<93.6 && abs(p.y)>.825 ||
     p.x<93.6 && p.x>91.2 && abs(p.y+.02)<.018 ||
     abs(p.x-71.7)<.105) {
    s.albedo=vec3(.46,.426,.368)*(.59+.83*vnoise2(p*235.));
    face=0.;
  }
  s.height=face*.003+noise*.001;
  s.rough=.91-.21*face;
  return s;
}`});function _n(e,o,t,n,s){(t[2]-o[2])*(s[0]-o[0])-(t[0]-o[0])*(s[2]-o[2])>=0?e.quad(o,t,n,s):e.quad(o,s,n,t)}function Nr(e,o,t,n,s,a,c,l,p){(t[2]-o[2])*(s[0]-o[0])-(t[0]-o[0])*(s[2]-o[2])>=0?e.quadUV(o,t,n,s,a,c,l,p):e.quadUV(o,s,n,t,a,p,l,c)}function Ks(e,o,t,n,s,a,c,l,p,h){const d=En(o,t,s);d[0]*h[0]+d[1]*h[1]+d[2]*h[2]>=0?e.quadUV(o,t,n,s,a,c,l,p):e.quadUV(o,s,n,t,a,p,l,c)}function ke(e,o,t,n){const[s,a,c,l]=o,h=(a[2]-s[2])*(l[0]-s[0])-(a[0]-s[0])*(l[2]-s[2])>=0?[s,a,c,l]:[s,l,c,a],d=Math.min(h[0][1],h[1][1],h[2][1],h[3][1]),v=n!==void 0?Math.min(n,d-.02):void 0;Ze(e,h,Math.max(.02,t),v)}function Vr(e,o,t,n,s,a,c){const l=(t[2]-o[2])*(n[0]-o[0])-(t[0]-o[0])*(n[2]-o[2]);if(Math.abs(l)<1e-8)return;const[p,h,d,v,f,r]=l>0?[o,t,n,s,a,c]:[o,n,t,s,c,a],i=En(p,h,d),u=e.vertex(p,i,v[0],v[1]),w=e.vertex(h,i,f[0],f[1]),b=e.vertex(d,i,r[0],r[1]);e.tri(u,w,b)}function M1(e,o,t,n){if(e.length<3)return[];const s=[],a=c=>n?c[o]>=t-1e-9:c[o]<=t+1e-9;for(let c=0;c<e.length;c++){const l=e[c],p=e[(c+e.length-1)%e.length],h=a(l),d=a(p);if(h!==d){const v=l[o]-p[o],f=Math.abs(v)>1e-12?(t-p[o])/v:0,r=o===0?1:0,i=[0,0];i[o]=t,i[r]=p[r]+f*(l[r]-p[r]),s.push(i)}h&&s.push(l)}return s}function Je(e,o,t,n,s=[],a=(c,l)=>[c,l]){const c=u=>u.length>1&&u[0][0]===u[u.length-1][0]&&u[0][1]===u[u.length-1][1]?u.slice(0,-1):[...u],l=c(o);if(l.length<3)return;const p=s.map(c).filter(u=>u.length>=3),h=[...l,...p.flat()],d=i1.triangulateShape(l.map(([u,w])=>new De(u,w)),p.map(u=>u.map(([w,b])=>new De(w,b)))),[v,f]=sc(l),r=Math.floor(v/t)*t,i=Math.floor(f/t)*t;for(const[u,w,b]of d){const g=[h[u],h[w],h[b]],m=Math.min(g[0][0],g[1][0],g[2][0]),y=Math.max(g[0][0],g[1][0],g[2][0]),M=Math.min(g[0][1],g[1][1],g[2][1]),P=Math.max(g[0][1],g[1][1],g[2][1]),z=Math.floor((m-r)/t),x=Math.floor((y-r)/t),k=Math.floor((M-i)/t),E=Math.floor((P-i)/t);for(let I=z;I<=x;I++){const D=r+I*t,T=D+t;let A=M1(g,0,D,!0);if(A=M1(A,0,T,!1),!(A.length<3))for(let C=k;C<=E;C++){const G=i+C*t,W=G+t;let q=M1(A,1,G,!0);if(q=M1(q,1,W,!1),q.length<3)continue;const _=[q[0][0],n(q[0][0],q[0][1]),q[0][1]],j=a(q[0][0],q[0][1]);for(let F=1;F+1<q.length;F++){const B=q[F],U=q[F+1],t0=[B[0],n(B[0],B[1]),B[1]],O=[U[0],n(U[0],U[1]),U[1]];Vr(e,_,t0,O,j,a(B[0],B[1]),a(U[0],U[1]))}}}}}function _e(e,o,t,n,s,a,c,l,p,h){const d=Math.max(1,Math.ceil(Math.abs(n-t)/c)),v=Math.max(1,Math.ceil(Math.abs(a-s)/l));for(let f=0;f<d;f++){const r=l0(t,n,f/d),i=l0(t,n,(f+1)/d);for(let u=0;u<v;u++){const w=l0(s,a,u/v),b=l0(s,a,(u+1)/v),[g,m]=J(o,r,w),[y,M]=J(o,r,b),[P,z]=J(o,i,b),[x,k]=J(o,i,w),E=[g,p(g,m),m],I=[y,p(y,M),M],D=[P,p(P,z),z],T=[x,p(x,k),k],A=h?h(r,w,g,m):[r,w],C=h?h(r,b,y,M):[r,b],G=h?h(i,b,P,z):[i,b],W=h?h(i,w,x,k):[i,w];Nr(e,E,I,D,T,A,C,G,W)}}}function r1(e,o,t=!1){const n=[],s=t?e.length:e.length-1;let a=0;for(let c=0;c<s;c++){const l=e[c],p=e[(c+1)%e.length],h=Math.hypot(p[0]-l[0],p[1]-l[1]);if(h<1e-5)continue;const d=Math.max(1,Math.ceil(h/o));for(let v=0;v<d;v++){const f=v/d;n.push({p:[l0(l[0],p[0],f),l0(l[1],p[1],f)],s:a+h*f})}a+=h}return!t&&e.length>0&&n.push({p:e[e.length-1],s:a}),n}function aa(e,o){const t=e.length,n=[];for(let s=0;s<t;s++){const a=e[o?(s-1+t)%t:Math.max(0,s-1)],c=e[s],l=e[o?(s+1)%t:Math.min(t-1,s+1)];let p=c[0]-a[0],h=c[1]-a[1];const d=Math.hypot(p,h);d>1e-6&&(p/=d,h/=d);let v=l[0]-c[0],f=l[1]-c[1];const r=Math.hypot(v,f);r>1e-6&&(v/=r,f/=r);let i=d>1e-6&&r>1e-6?p+v:r>1e-6?v:p,u=d>1e-6&&r>1e-6?h+f:r>1e-6?f:h;const w=Math.hypot(i,u)||1;i/=w,u/=w;const b=-u,g=i;let m=1;if(d>1e-6&&r>1e-6){const y=-h,M=p,P=b*y+g*M;m=P>.35?$e(1/P,1,1.4):1.4}n.push({nx:b,nz:g,scale:m})}return n}function Fc(e,o,t,n,s,a,c,l=0,p){const h=r1(o,s,!1);if(h.length<2)return;const d=aa(h.map(r=>r.p),!1),v=[];for(let r=0;r<=a;r++)v.push(l0(-t,n,r/a));const f=h.map((r,i)=>{const u=d[i];return v.map(w=>{const b=r.p[0]+u.nx*w*u.scale,g=r.p[1]+u.nz*w*u.scale;return[b,c(b,g),g]})});for(let r=0;r+1<f.length;r++){const i=h[r].s,u=h[r+1].s;for(let w=0;w<a;w++){const b=v[w],g=v[w+1];Nr(e,f[r][w],f[r][w+1],f[r+1][w+1],f[r+1][w],[i,b],[i,g],[u,g],[u,b])}if(l>0){const w=p??e,b=f[r][0],g=f[r+1][0],m=d[r],y=[-m.nx,0,-m.nz];Ks(w,[b[0],b[1]-l,b[2]],[g[0],g[1]-l,g[2]],g,b,[i,0],[u,0],[u,l],[i,l],y);const M=f[r][a],P=f[r+1][a],z=[m.nx,0,m.nz];Ks(w,[M[0],M[1]-l,M[2]],[P[0],P[1]-l,P[2]],P,M,[i,0],[u,0],[u,l],[i,l],z)}}}function Ur(e,o){const t=o.length;if(t<3)return;const n=o.map(({left:s,right:a,base:c,top:l})=>{const p=Math.max(l,c+.04);return[[s[0],c,s[1]],[s[0],p,s[1]],[a[0],p,a[1]],[a[0],c,a[1]]]});for(let s=0;s<t;s++){const a=n[s],c=n[(s+1)%t];for(let l=0;l<4;l++){const p=(l+1)%4;e.quad(a[l],a[p],c[p],c[l])}}}function jo(e,o,t,n,s,a,c,l=.85){const p=r1(o,l,c);if(p.length<(c?3:2))return;const h=p.map(r=>r.p),d=aa(h,c),v=t*.5,f=h.map((r,i)=>{const u=d[i],w=u.nx*v*u.scale,b=u.nz*v*u.scale,g=[r[0]-w,r[1]-b],m=[r[0]+w,r[1]+b],y=a(g[0],g[1]),M=a(m[0],m[1]),P=Math.min(y,M)-s,z=Math.max(Math.max(y,M)+n,P+.04);return{left:g,right:m,base:P,top:z}});c?Ur(e,f):c1(e,f)}function Bc(e,o,t,n,s,a){for(let c=0;c<a;c++){const l=c/a*Math.PI*2,p=(c+1)/a*Math.PI*2,h=Math.cos(l),d=Math.sin(l),v=Math.cos(p),f=Math.sin(p);for(let r=0;r+1<s.length;r++){const[i,u]=s[r],[w,b]=s[r+1];if(Math.hypot(w-i,b-u)<1e-5)continue;const g=[o+i*h,t+u,n+i*d],m=[o+w*h,t+b,n+w*d],y=[o+w*v,t+b,n+w*f],M=[o+i*v,t+u,n+i*f];if(i<1e-5&&w>1e-5){const P=En(g,y,m),z=e.vertex(g,P,0,u),x=e.vertex(y,P,p*w,b),k=e.vertex(m,P,l*w,b);e.tri(z,x,k)}else if(w<1e-5&&i>1e-5){const P=En(g,m,M),z=e.vertex(g,P,l*i,u),x=e.vertex(m,P,0,b),k=e.vertex(M,P,p*i,u);e.tri(z,x,k)}else e.quadUV(g,m,y,M,[l*i,u],[l*w,b],[p*w,b],[p*i,u])}}}function Nc(e,o,t,n,s,a){const c=[0,1,0],l=e.vertex([o,t,n],c,o,n),p=e.vertexCount;for(let h=0;h<a;h++){const d=h/a*Math.PI*2,v=o+Math.cos(d)*s,f=n+Math.sin(d)*s;e.vertex([v,t,f],c,v,f)}for(let h=0;h<a;h++){const d=(h+1)%a;e.tri(l,p+d,p+h)}}function Qe(e){const o=si.surfaces.find(t=>t.id===e);if(!o)throw new Error("Missing surface in ground_plan_picasso.json: "+e);return o.outline}function za(e,o){const t=ko(e)<0,n=aa(e,!0),s=t?-1:1;return e.map((a,c)=>[a[0]+n[c].nx*o*s*n[c].scale,a[1]+n[c].nz*o*s*n[c].scale])}function Jo(e,o,t,n,s){const a=o.length>1&&o[0][0]===o[o.length-1][0]&&o[0][1]===o[o.length-1][1]?o.slice(0,-1):o;if(a.length<3)return;const c=ko(a)<0,l=r1(a,t,!0),p=l.length;for(let h=0;h<p;h++){const d=l[h].p,v=l[(h+1)%p].p,f=v[0]-d[0],r=v[1]-d[1],i=Math.hypot(f,r);if(i<1e-5)continue;const u=c?1:-1,w=[-r/i*u,0,f/i*u],b=n(d[0],d[1]),g=n(v[0],v[1]),m=l[h].s,y=h+1<p?l[h+1].s:m+i;Ks(e,[d[0],b-s,d[1]],[v[0],g-s,v[1]],[v[0],g,v[1]],[d[0],b,d[1]],[m,0],[y,0],[y,s],[m,s],w)}}function d3(e,o,t){if(je(e,o,t))return 0;let n=1/0;const s=t.length;for(let a=0;a<s;a++){const c=t[a],l=t[(a+1)%s];n=Math.min(n,oc(e,o,c[0],c[1],l[0],l[1]))}return n}function u3(e){const[o,t]=fs(e,0),n=Gs.cx,s=Gs.cz;for(let a=0;a+1<Ds.length;a++){const[c,l]=Ds[a],[p,h]=Ds[a+1],d=p-c,v=h-l,f=n*v-s*d;if(Math.abs(f)<1e-9)continue;const r=((c-o)*v-(l-t)*d)/f,i=((c-o)*s-(l-t)*n)/f;if(i>=-1e-4&&i<=1+1e-4)return r}return 8}function p3(e,o,t){const n=Br(),s=n1.every(([a,c])=>Number.isFinite(a)&&Number.isFinite(c))?n1:is.centreRowPalms.items.map(a=>a.at);{const a=o(n),c=o(e.base.junctionStone),l=o(e.base.ironBlack),p=o(e.concrete),h=o(e.base.lawn),d=m=>m<=134.58?-.95:m<=135.8?l0(-.95,-2.18,as(134.58,135.8,m)):m<=140.1?-2.18:l0(-2.18,-2.02,as(140.1,140.5,m)),v=m=>m<=134?.95:m<=135.8?l0(.95,2.02,as(134,135.8,m)):m<=140.1?2.02:l0(2.02,1.9,as(140.1,140.5,m)),f=m=>l0(0,.006,as(123,124.2,m)),r=(m,y,M=0)=>{const[P,z]=xe(m,y);return[P,c0(P,z)+M,z]},i=[],u=(m,y,M)=>{const P=Math.max(1,Math.ceil((y-m)/M));for(let z=0;z<P;z++)i.push(l0(m,y,z/P))};u(123,134,.5),u(134,134.58,.3),u(134.58,135.8,.3),u(135.8,140.1,.45),u(140.1,140.5,.25),i.push(140.5);for(let m=0;m+1<i.length;m++){const y=i[m],M=i[m+1],P=d(y),z=v(y),x=d(M),k=v(M),E=f(y),I=f(M),D=[P,P*.5,0,z*.5,z],T=[x,x*.5,0,k*.5,k];for(let q=0;q<4;q++)_n(a,r(y,D[q],E),r(y,D[q+1],E),r(M,T[q+1],I),r(M,T[q],I));const A=r(y,P,E),C=r(M,x,I),G=r(y,z,E),W=r(M,k,I);a.quad([C[0],C[1]-.45,C[2]],[A[0],A[1]-.45,A[2]],A,C),a.quad([G[0],G[1]-.45,G[2]],[W[0],W[1]-.45,W[2]],W,G)}{const y=f(140.5),M=r(140.5,d(140.5),y),P=r(140.5,v(140.5),y);a.quad([P[0],P[1]-.45,P[2]],[M[0],M[1]-.45,M[2]],M,P)}const w=[{s0:134.02,s1:134.28,o0:-.95,o1:.95,segs:2},{s0:135.7,s1:136,o0:-2,o1:1.8,segs:4},{s0:134.32,s1:134.58,o0:-7.2,o1:-.75,segs:8}];for(const m of w)for(let y=0;y<m.segs;y++){const M=l0(m.o0,m.o1,y/m.segs),P=l0(m.o0,m.o1,(y+1)/m.segs);ke(c,[r(m.s0,M,.011),r(m.s0,P,.011),r(m.s1,P,.011),r(m.s1,M,.011)],.04)}const b=[{s:135.25,o:.28,ls:.65,lo:.42,kind:"iron"},{s:135.25,o:-.35,ls:.56,lo:.34,kind:"concrete"},{s:132.4,o:-.15,ls:.38,lo:.38,kind:"iron"}];for(const m of b){const y=m.ls*.5,M=m.lo*.5;ke(l,[r(m.s-y,m.o-M,.012),r(m.s-y,m.o+M,.012),r(m.s+y,m.o+M,.012),r(m.s+y,m.o-M,.012)],.03);const P=y-.035,z=M-.035,x=m.kind==="concrete"?p:l,k=m.kind==="concrete"?.015:.014;ke(x,[r(m.s-P,m.o-z,k),r(m.s-P,m.o+z,k),r(m.s+P,m.o+z,k),r(m.s+P,m.o-z,k)],.025)}const g=(m,y,M,P,z,x)=>{for(let k=0;k<z;k++){const E=l0(m,y,k/z),I=l0(m,y,(k+1)/z);for(let D=0;D<x;D++){const T=l0(M,P,D/x),A=l0(M,P,(D+1)/x);_n(h,r(E,T,.004),r(E,A,.004),r(I,A,.004),r(I,T,.004))}}};g(123,125.95,-4.85,-.95,4,4),g(125.95,134.58,-11.45,-.95,10,10)}{const a=o(n),c=o(e.base.painted),l=o(e.base.junctionStone),p=o(e.base.lawn),h=o(e.plaster);Fc(a,Ds,.95,.95,1,2,(g,m)=>c0(g,m)+.003,.45,h);for(const g of qi.flights){const m=g.foot,y=g.toward,M=ee(m,[y[0]-m[0],y[1]-m[1]]),P=g.id==="picasso-path-cervantes-steps",z=P?-.65:0,x=P?[-.55,.45,1.45]:g.risers,[k,E]=J(M,z,0),[I,D]=J(M,g.end,0),T=c0(k,E),A=c0(I,D),C=Math.max(.05,A-T),G=Math.min(T,A)-.25,W=-.95,q=g.across[1],_=(O,o0,i0)=>{const[z0,h0]=J(M,O,o0);return[z0,i0,h0]};if(x[0]>z+.02){const O=T+.006;ke(a,[_(z,W,O),_(z,q,O),_(x[0],q,O),_(x[0],W,O)],.032,O-.032),ke(c,[_(z,W,O-.032),_(z,q,O-.032),_(x[0],q,O-.032),_(x[0],W,O-.032)],.1,G)}x.forEach((O,o0)=>{const i0=o0+1<x.length?x[o0+1]:g.end,[z0,h0]=J(M,i0,(W+q)*.5),X0=T+C*(o0+1)/x.length+.008,H0=o0+1===x.length?A+.008:Math.max(X0,c0(z0,h0)+.008),gt=H0-.032;ke(c,[_(O,W,gt),_(O,q,gt),_(i0,q,gt),_(i0,W,gt)],.1,G);const wt=Math.min(O+.085,i0);ke(l,[_(O,W,H0),_(O,q,H0),_(wt,q,H0),_(wt,W,H0)],.032,gt),i0>wt+.005&&ke(a,[_(wt,W,H0),_(wt,q,H0),_(i0,q,H0),_(i0,W,H0)],.032,gt)});const j=q,F=.95,B=8,U=Math.max(.1,g.end-z),t0=O=>{const o0=$e((O-z)/U,0,1),[i0,z0]=J(M,O,(j+F)*.5),h0=l0(T,A,o0);return o0<=.001||o0>=.999?h0+.006:Math.max(h0,c0(i0,z0))+.008};for(let O=0;O<B;O++){const o0=l0(z,g.end,O/B),i0=l0(z,g.end,(O+1)/B),z0=t0(o0),h0=t0(i0);ke(a,[_(o0,j,z0),_(o0,F,z0),_(i0,F,h0),_(i0,j,h0)],.038),ke(c,[_(o0,j,z0-.038),_(o0,F,z0-.038),_(i0,F,h0-.038),_(i0,j,h0-.038)],.1,G);for(const[X0,H0]of[[-1.03,-.95],[.95,1.03]])ke(h,[_(o0,X0,z0+.03),_(o0,H0,z0+.03),_(i0,H0,h0+.03),_(i0,X0,h0+.03)],.12,G)}}const{offset:d,thickness:v,coping:f,below:r}=Yn.wall,i=Yn.lawnBelowPath;for(const[g,m]of Yn.spans){const y=Math.max(2,Math.ceil((m-g)/1)),M=Array.from({length:y+1},(P,z)=>{const x=l0(g,m,z/y),k=u3(x),E=fs(x,k),I=fs(x,d),D=fs(x,d+v),T=fs(x,Math.max(d+v+.3,k-.95)),A=c0(E[0],E[1])-i,C=c0(I[0],I[1]),G=Math.min(C,A)-r,W=Math.max(A,C+.08)+f;return{outer:I,inner:D,edge:T,lawnY:A,footY:G,wallTopY:W}});c1(h,M.map(P=>({left:P.outer,right:P.inner,base:P.footY,top:P.wallTopY})));for(let P=0;P+1<M.length;P++){const z=M[P],x=M[P+1],k=[(z.inner[0]+z.edge[0])*.5,(z.inner[1]+z.edge[1])*.5],E=[(x.inner[0]+x.edge[0])*.5,(x.inner[1]+x.edge[1])*.5];_n(p,[z.inner[0],z.lawnY,z.inner[1]],[k[0],z.lawnY,k[1]],[E[0],x.lawnY,E[1]],[x.inner[0],x.lawnY,x.inner[1]]),_n(p,[k[0],z.lawnY,k[1]],[z.edge[0],z.lawnY,z.edge[1]],[x.edge[0],x.lawnY,x.edge[1]],[E[0],x.lawnY,E[1]])}for(const P of[M[0],M[M.length-1]]){const z=r1([P.inner,P.edge],1,!1).map(k=>k.p),x=aa(z,!1);c1(h,z.map((k,E)=>{const I=x[E].nx*.09,D=x[E].nz*.09,T=Math.min(c0(k[0],k[1]),P.lawnY)-r;return{left:[k[0]-I,k[1]-D],right:[k[0]+I,k[1]+D],base:T,top:Math.max(P.lawnY+f,T+.08)}}))}}const u=Qe("picasso-west-lawn-strip");Je(p,u,1.5,(g,m)=>c0(g,m)+.04),jo(h,u,.12,.06,.45,c0,!0,1);const w=Qe("picasso-west-brick-path"),b=o(e.base.terracotta);Je(b,w,1.5,(g,m)=>c0(g,m)+.012),Jo(b,w,1.5,(g,m)=>c0(g,m)+.012,.45)}{const a=o(e.asphalt),c=o(e.asphaltStripe),l=o(e.disabledBlue),p=o(e.concrete),h=o(e.plaster),d=o(e.base.soil),v=o(e.base.lawn),f=o(e.base.terracotta);Je(a,zn,2,(I,D)=>c0(I,D)),Jo(a,zn,2,(I,D)=>c0(I,D),.45),Je(a,Sn,2,(I,D)=>c0(I,D)-.002),Jo(a,Sn,2,(I,D)=>c0(I,D)-.002,.45);const r=(I,D)=>c0(I,D)+.016,i=.11;for(const[I,D]of[[2,74],[79,97.5]]){_e(c,Gs,I,D,2.95-i*.5,2.95+i*.5,1.2,.2,r);const T=Math.round((D-I)/2.5);for(let A=0;A<=T;A++){const C=A===T?D:I+A*2.5;_e(c,Gs,C-i*.5,C+i*.5,2.95-4.8,2.95,.2,1.2,r)}}const[u,w]=lo.centreRow.points,b=Math.hypot(w[0]-u[0],w[1]-u[1]),g=ee(u,[w[0]-u[0],w[1]-u[1]]),m=s.map(([I,D])=>bt(g,I,D)[0]),y=(I,D)=>m.some(T=>Math.abs(I-T)<D),M=Math.ceil(b/1);for(let I=0;I<M;I++){const D=l0(0,b,I/M),T=l0(0,b,(I+1)/M);y((D+T)*.5,.65)||_e(c,g,D,T,-.06,.06,1,.2,r)}const P=Math.floor(b/2.5);for(let I=0;I<=P;I++){const D=Math.min(b,I*2.5);y(D,.85)||(_e(c,g,D-i*.5,D+i*.5,-4.8,0,.2,1.2,r),_e(c,g,D-i*.5,D+i*.5,0,4.8,.2,1.2,r))}const[z,x]=lo.southRow.points,k=ee(z,[x[0]-z[0],x[1]-z[1]]),E=[0,3.2,6.4,8.9,11.4,14];_e(c,k,0,14,2.2-i*.5,2.2+i*.5,1,.2,r);for(const I of E)_e(c,k,I-i*.5,I+i*.5,-2.5,2.2,.2,1.2,r);for(const[I,D]of[[0,3.2],[3.2,6.4]]){const T=(I+D)*.5,A=-.25,C=.68;_e(l,k,T-C,T+C,A-C,A+C,C,C,r);const G=(q,_)=>c0(q,_)+.02,W=.09;_e(c,k,T-C-W,T+C+W,A-C-W,A-C,C,.1,G),_e(c,k,T-C-W,T+C+W,A+C,A+C+W,C,.1,G),_e(c,k,T-C-W,T-C,A-C,A+C,.1,C,G),_e(c,k,T+C,T+C+W,A-C,A+C,.1,C,G),_e(c,k,T-.14,T-.06,A-.34,A+.12,.1,.25,G),_e(c,k,T-.14,T+.26,A+.04,A+.12,.25,.1,G),_e(c,k,T+.18,T+.26,A+.04,A+.32,.1,.2,G),_e(c,k,T-.3,T+.04,A+.22,A+.3,.2,.1,G),_e(c,k,T-.3,T-.22,A-.02,A+.3,.1,.2,G)}{const C=B=>-.32*Math.sin($e((B-1.5)/7,0,1)*Math.PI),G=B=>{const[U,t0]=J(k,B,1.95),O=c0(U,t0)+.008,o0=2.38+C(B),i0=Math.max(o0+.92,3.28),[z0,h0]=J(k,B,o0),[X0,H0]=J(k,B,i0),gt=Math.max(c0(z0,h0)+.28,c0(X0,H0)+.16);return{yFoot:O,yTop:gt}},W=G(2.452),q=G(3.948),_=Math.min(W.yFoot,q.yFoot)-.14,j=(B,U,t0,O)=>{const[o0,i0]=J(k,B,U);return[o0,l0(O.yFoot,O.yTop,t0),i0]},F=4;for(let B=0;B<F;B++){const U=B/F,t0=(B+1)/F,O=l0(1.95,3.25,U),o0=l0(1.95,3.25,t0);ke(p,[j(2.452,O,U,W),j(2.452,o0,t0,W),j(3.948,o0,t0,q),j(3.948,O,U,q)],.14,_)}}{const[I,D]=Le.binYard.front,T=ee(I,[D[0]-I[0],D[1]-I[1]]);_e(c,T,5.2,7.3,-2.35,-2.25,1,.1,r),_e(c,T,7.25,7.35,-2.75,-1.9,.1,.5,r)}{const D=pr,A=D-.24,[C,G]=B1,W=Array.from({length:36},(F,B)=>{const U=B/36*Math.PI*2,t0=Math.cos(U),O=Math.sin(U),o0=[C+t0*D,G+O*D],i0=[C+t0*A,G+O*A],z0=c0(o0[0],o0[1]),h0=c0(i0[0],i0[1]);return{left:o0,right:i0,base:Math.min(z0,h0)-.12,top:Math.max(z0,h0)+.18}});Ur(h,W);const q=3,_=(F,B)=>{const U=B/36*Math.PI*2,t0=C+Math.cos(U)*F,O=G+Math.sin(U)*F;return[t0,c0(t0,O)+.14,O]},j=[C,c0(C,G)+.14,G];for(let F=0;F<36;F++){const B=(F+1)%36,U=(A+.02)/q,t0=_(U,F),O=_(U,B);Vr(d,j,O,t0,[C,G],[O[0],O[2]],[t0[0],t0[2]]);for(let o0=1;o0<q;o0++){const i0=(A+.02)*o0/q,z0=(A+.02)*(o0+1)/q;_n(d,_(i0,F),_(z0,F),_(z0,B),_(i0,B))}}}for(const[I,D]of s){const T={ox:I,oz:D,ax:g.ax,az:g.az,cx:g.cx,cz:g.cz},A=.44,C=[J(T,-A,-A),J(T,A,-A),J(T,A,A),J(T,-A,A)];jo(h,C,.12,.16,.1,c0,!0,.5);const G=.4,W=c0(I,D)+.13,q=(_,j)=>{const[F,B]=J(T,_,j);return[F,W,B]};ke(d,[q(-G,-G),q(-G,G),q(G,G),q(G,-G)],.14)}{const I=Qe("picasso-gatehouse-island"),D=Qe("picasso-gatehouse-lawn");Je(f,I,1.5,(A,C)=>c0(A,C)+.15),jo(h,I,.18,.165,.12,c0,!0,.8),Je(v,D,1.2,(A,C)=>c0(A,C)+.195),jo(h,D,.14,.215,.08,c0,!0,.8);const T=Qe("picasso-entry-planter");Je(d,T,1,(A,C)=>c0(A,C)+.22),jo(h,T,.18,.25,.12,c0,!0,.7)}}{const a=o(e.azulejo),c=o(e.base.terracotta),l=o(e.plaster),p=o(e.base.soil),h=o(e.gravel),d=o(e.base.coping),v=o(e.base.poolTile),[f,r]=lo.southRow.points,i=ee(f,[r[0]-f[0],r[1]-f[1]]),u=[-i.cx,0,-i.cz],w=-1.2,b=2.45,g=3.95,m=13.4,y=C=>{const G=$e((C-1.5)/7,0,1);return-.32*Math.sin(G*Math.PI)},M=C=>{const G=2.38+y(C),W=G+.44,q=Math.max(W+.48,3.28),[_,j]=J(i,C,G),[F,B]=J(i,C,W),[U,t0]=J(i,C,q),O=c0(_,j),o0=Math.max(O+.28,c0(U,t0)+.16),i0=(O+o0)*.5;return{c1:G,c2:W,c3:q,x1:_,z1:j,x2:F,z2:B,x3:U,z3:t0,y0:O,y1:i0,y2:o0}},P=[[w,b,8],[g,m,20]];for(const[C,G,W]of P){for(let q=0;q<W;q++){const _=l0(C,G,q/W),j=l0(C,G,(q+1)/W),F=M(_),B=M(j);Ks(a,[F.x1,F.y0-.02,F.z1],[B.x1,B.y0-.02,B.z1],[B.x1,B.y1-.025,B.z1],[F.x1,F.y1-.025,F.z1],[_,0],[j,0],[j,.154],[_,.154],u);const[U,t0]=J(i,_,F.c1-.02),[O,o0]=J(i,j,B.c1-.02);ke(c,[[U,F.y1,t0],[F.x2,F.y1,F.z2],[B.x2,B.y1,B.z2],[O,B.y1,o0]],.032),Ks(a,[F.x2,F.y1,F.z2],[B.x2,B.y1,B.z2],[B.x2,B.y2-.025,B.z2],[F.x2,F.y2-.025,F.z2],[_,0],[j,0],[j,.154],[_,.154],u);const[i0,z0]=J(i,_,F.c2-.02),[h0,X0]=J(i,j,B.c2-.02);ke(c,[[i0,F.y2,z0],[F.x3,F.y2,F.z3],[B.x3,B.y2,B.z3],[h0,B.y2,X0]],.035)}for(const[q,_]of[[C,C+.06],[G-.06,G]]){const j=M(q),F=M(_),B=Math.min(j.y0,F.y0)-.14,U=(t0,O,o0)=>{const[i0,z0]=J(i,t0,O);return[i0,o0,z0]};ke(l,[U(q,j.c1+.004,j.y1-.025),U(q,j.c2+.004,j.y1-.025),U(_,F.c2+.004,F.y1-.025),U(_,F.c1+.004,F.y1-.025)],.12,B),ke(l,[U(q,j.c2+.004,j.y2-.025),U(q,j.c3,j.y2-.025),U(_,F.c3,F.y2-.025),U(_,F.c2+.004,F.y2-.025)],.14,B)}}const z=fo.parterre.corners,x=Qe("picasso-formal-garden-courtyard"),[k]=bt(i,Qo[0][0],Qo[0][1]),[E]=bt(i,Qo[1][0],Qo[1][1]),I=[J(i,k,3.25),J(i,E,3.25),x[1],x[0],x[10],x[9],Qo[3],Qo[4]],D=(C,G)=>{const[W,q]=bt(i,C,G),_=c0(C,G);if(W>=w-.5&&W<=m+.5&&q<5.65){const j=M($e(W,w,m)),F=Math.max(.02,j.y2-c0(j.x3,j.z3));return _+l0(F,.02,as(3.25,5.65,q))}return _+.02};Je(c,I,1.8,D),Jo(c,I,1.8,D,.45),Je(c,x,1.8,(C,G)=>c0(C,G)+.02,[z]),Jo(c,x,1.8,(C,G)=>c0(C,G)+.02,.45);const T=[[-59.2,32],[-57.5,31.3],[-55.3,32.8],[-53.6,35],[-54.4,36.6],[-56.8,35.5],[-58.8,33.8]];jo(l,T,.2,.24,.12,c0,!0,.7),Je(p,za(T,.08),1,(C,G)=>c0(C,G)+.18);const A=[[-51.4,34.4],[-49.5,32.2],[-46.8,30.6],[-45,31.5],[-46.2,33.4],[-48.6,34.8],[-50.8,35.6]];jo(l,A,.2,.24,.12,c0,!0,.7),Je(p,za(A,.08),1,(C,G)=>c0(C,G)+.18),jo(l,z,fo.parterre.kerb.width,fo.parterre.kerb.height,.14,c0,!0,.9),Je(h,za(z,fo.parterre.kerb.width*.45),1.5,(C,G)=>c0(C,G)+.04);{const{centre:C,outerRadius:G,rimHeight:W,tierHeight:q}=fo.parterre.fountain,[_,j]=C,F=c0(_,j)+.04,B=G-.2,U=[[G+.04,-.1],[G,W-.06],[G+.05,W-.05],[G+.05,W],[B-.02,W],[B-.02,W-.06],[B,W-.06],[B,.08]];Bc(d,_,F,j,U,32),Nc(v,_,F+W-.08,j,B-.01,32),Bc(d,_,F,j,[[.34,.08],[.32,.24],[.22,.34],[.18,.72],[.28,.8],[.62,.88],[.66,.94],[.58,.95],[.16,.88],[.13,1.16],[.32,1.24],[.34,1.28],[.12,1.25],[.06,q],[0,q]],24),Nc(v,_,F+.92,j,.56,24)}}{const a=o(e.asphalt),c=o(e.concrete),l=o(e.laneConcrete),p=o(e.base.junctionStone),h=o(e.base.ironBlack),d=o(e.base.terracotta),v=[j1[0],...L1];Fc(a,v,3.2,3.2,1.5,4,c0,.45),_e(a,hs,0,24,-12,-3,2,2.25,(g,m)=>c0(g,m)-.005,(g,m,y,M)=>[y,M]);const f=Qe("picasso-hotel-apron");Je(a,f,2,(g,m)=>c0(g,m)-.004),Jo(a,f,2,(g,m)=>c0(g,m)-.004,.45);const r=Qe("picasso-beach-road-forecourt");Je(a,r,2,(g,m)=>c0(g,m)-.004),Jo(a,r,2,(g,m)=>c0(g,m)-.004,.45);const i=Qe("picasso-service-pavement");Je(c,i,1.2,(g,m)=>c0(g,m)+.12),Jo(c,i,1.2,(g,m)=>c0(g,m)+.12,.48);const u=[i[0],i[14],i[13],i[12]];jo(p,u,.14,.125,.45,c0,!1,.8);{const g=(m,y,M)=>{const[P,z]=He(m,y);return[P,c0(P,z)+M,z]};ke(c,[g(24.2,-1.5,.12),g(24.2,3.6,.12),g(27,3.8,.02),g(27,-1.2,.02)],.48),jo(p,[He(24.2,3.6),He(27,3.8)],.14,.08,.45,c0,!1,.8)}{const g=Le.binStoreDetails.street.ramp,m=.13,y=m+g.width,M=4,P=(z,x,k)=>{const[E,I]=He(z,x);return[E,c0(E,I)+k,I]};for(let z=0;z<M;z++){const x=l0(g.to,g.from,z/M),k=l0(g.to,g.from,(z+1)/M),E=l0(.01,g.rise,z/M),I=l0(.01,g.rise,(z+1)/M);ke(c,[P(x,y,E),P(x,m,E),P(k,m,I),P(k,y,I)],.14)}ke(c,[P(0,y,g.rise),P(0,m,g.rise),P(1.55,m,g.rise),P(1.55,y,g.rise)],.14)}const w=Qe("picasso-beach-lane-concrete");Je(c,w,1.6,(g,m)=>c0(g,m)-.008),Jo(c,w,1.6,(g,m)=>c0(g,m)-.008,.45),_e(l,mn,0,pn,-1.7,1.7,1,.85,(g,m)=>c0(g,m)+.004,(g,m)=>[g,-m]);{const g=pn-.8,m=Math.ceil(g/1),y=(M,P,z)=>{const[x,k]=vs(M,P);return[x,c0(x,k)+z,k]};for(let M=0;M<m;M++){const P=l0(0,g,M/m),z=l0(0,g,(M+1)/m);ke(c,[y(P,-1.65,.12),y(P,-2.95,.12),y(z,-2.95,.12),y(z,-1.65,.12)],.48)}jo(p,[vs(0,-1.65),vs(g,-1.65)],.14,.125,.45,c0,!1,1)}const b=(g,m,y,M,P)=>{const z=y*.5,x=M*.5,k=m-z,E=m+z,I=g-x,D=g+x,T=(G,W,q)=>{const[_,j]=vs(G,W);return[_,c0(_,j)+q,j]},A=.04;ke(h,[T(I,E,.012),T(I,k,.012),T(I+A,k,.012),T(I+A,E,.012)],.04),ke(h,[T(D-A,E,.012),T(D-A,k,.012),T(D,k,.012),T(D,E,.012)],.04),ke(h,[T(I,k+A,.012),T(I,k,.012),T(D,k,.012),T(D,k+A,.012)],.04),ke(h,[T(I,E,.012),T(I,E-A,.012),T(D,E-A,.012),T(D,E,.012)],.04);const C=.018;for(let G=0;G<P;G++){const W=l0(k+A+.04,E-A-.04,(G+.5)/P);ke(h,[T(I+A,W+C,.016),T(I+A,W-C,.016),T(D-A,W-C,.016),T(D-A,W+C,.016)],.035)}};b(16,0,3.3,.38,16);{const[g,m]=Cs.mouth.grate.centre,[y,M]=bt(mn,g,m);b(y,-M,Cs.mouth.grate.length,Cs.mouth.grate.width,20)}_e(d,mn,34.5,pn,-5.5,6.5,.65,1.5,(g,m)=>c0(g,m)-.002,(g,m,y,M)=>[y,M]),_e(d,mn,pn,40,-5.5,6.5,1,1.5,(g,m)=>c0(g,m)+.004,(g,m,y,M)=>[y,M]),Jo(d,[vs(34.5,5.5),vs(34.5,-6.5),vs(40,-6.5),vs(40,5.5)],1.5,(g,m)=>c0(g,m)-.002,.45)}{const a=o(t),c=[j1[0],...L1],l=[xe(123,0),xe(140.5,0)],p=Qe("picasso-service-pavement"),h=[zn,Sn,Qo,Qe("picasso-formal-garden-courtyard"),p,Qe("picasso-hotel-apron"),Qe("picasso-beach-road-forecourt"),Qe("picasso-beach-lane-concrete"),Qe("picasso-west-lawn-strip"),Qe("picasso-west-brick-path")],d=(y,M)=>{let P=Math.min(Math.max(0,Wo(y,M,c)-3.2),Math.max(0,Wo(y,M,Ds)-1),Math.max(0,Wo(y,M,s1)-3),Math.max(0,Wo(y,M,l)-2.2));if(P>0){for(const E of h)if(P=Math.min(P,d3(y,M,E)),P===0)break}const z=as(-112,-118,y)*as(-32,-38,M),x=l0(.1,.12,z),k=P<=4?.35:l0(.35,x,as(4,8,P));return c0(y,M)-k},v=xe(123,-6),f=xe(123,3),r=Math.max(-75,xe(123,0)[0]+18),i=[v,[-118,-35],[-145,-35],[-145,-95],[-115,-95],[-115,to.z0],[to.x1,to.z0],[to.x1,to.z1],[-84,to.z1],[-84,34],f];Je(a,i,2,d,[p]);const u=(y,M,P)=>{const z=r1(y,M,!1),x=(k,E,I,D,T,A,C,G,W)=>{const q=Math.max(T,C),_=Math.max(A,G),j=Math.min(T,C)-.04,F=Math.min(A,G)-.04,U=T+A>=C+G?W:[-W[0],0,-W[2]];Ks(a,[k[0],j,k[1]],[E[0],F,E[1]],[E[0],_,E[1]],[k[0],q,k[1]],[I,j],[D,F],[D,_],[I,q],U)};for(let k=0;k+1<z.length;k++){const E=z[k].p,I=z[k+1].p,D=z[k].s,T=z[k+1].s,A=I[0]-E[0],C=I[1]-E[1],G=Math.hypot(A,C);if(G<1e-5)continue;const W=[-C/G,0,A/G],q=d(E[0],E[1]),_=d(I[0],I[1]),j=P(E[0],E[1]),F=P(I[0],I[1]),B=q-j,U=_-F;if(B*U<-1e-6){const t0=-B/(U-B),O=[l0(E[0],I[0],t0),l0(E[1],I[1],t0)],o0=l0(D,T,t0),i0=l0(q,_,t0);x(E,O,D,o0,q,i0,j,i0,W),x(O,I,o0,T,i0,_,i0,F,W)}else x(E,I,D,T,q,_,j,F,W)}};u([[-145,-35],[-118,-35],v],1,()=>0),u([f,[-84,34],[-84,to.z1],[r,to.z1]],1,()=>0);const w=-.27-.014,b=[-6,-5,-4,-3,-2,-1,0,1,2,3],g=b.map(y=>xe(123,y)),m=y=>y<=-5?l0(0,w,$e(y+6,0,1)):y>=2?l0(w,0,$e(y-2,0,1)):w;for(let y=0;y+1<b.length;y++){const M=b[y],P=b[y+1],z=g[y],x=g[y+1],k=x[0]-z[0],E=x[1]-z[1],I=Math.hypot(k,E);if(I<1e-5)continue;const D=[-E/I,0,k/I],T=d(z[0],z[1]),A=d(x[0],x[1]),C=m(M),G=m(P),W=T-C,q=A-G,_=(j,F,B,U,t0,O,o0,i0)=>{const z0=Math.max(t0,o0),h0=Math.max(O,i0),X0=Math.min(t0,o0)-.04,H0=Math.min(O,i0)-.04,gt=t0+O>=o0+i0?D:[-D[0],0,-D[2]];Ks(a,[j[0],X0,j[1]],[F[0],H0,F[1]],[F[0],h0,F[1]],[j[0],z0,j[1]],[B,X0],[U,H0],[U,h0],[B,z0],gt)};if(W*q<-1e-6){const j=-W/(q-W),F=[l0(z[0],x[0],j),l0(z[1],x[1],j)],B=l0(M,P,j),U=l0(T,A,j);_(z,F,M,B,T,U,C,U),_(F,x,B,P,U,A,U,G)}else _(z,x,M,P,T,A,C,G)}}}const Ue=`
vec3 x3Bounce(vec3 albedo, vec3 wn, float strength) {
  float up = clamp(wn.y * 0.5 + 0.5, 0.0, 1.0);
  vec3 skyCol = mix(vec3(0.085, 0.115, 0.165), vec3(0.145, 0.115, 0.085), uSkyWarm);
  vec3 gndCol = mix(vec3(0.105, 0.092, 0.075), vec3(0.155, 0.110, 0.068), uSkyWarm);
  float sunScale = clamp(uSunDir.y * 1.35 + 0.35, 0.45, 1.15);
  return albedo * mix(gndCol, skyCol, up) * (strength * sunScale);
}
`;function m3(e){const o=At({key:"x3-asphalt",surface:Ue+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float grit = vnoise2(wp.xz * 185.0);
  float med = vnoise2(wp.xz * 26.0);
  float cloud = fbm2(wp.xz * 0.45);
  float wear = smoothstep(0.28, 0.76, cloud + 0.18 * (med - 0.5));
  vec3 dark = vec3(0.205, 0.208, 0.214);
  vec3 bleached = vec3(0.355, 0.348, 0.332);
  s.albedo = mix(dark, bleached, wear);
  s.albedo *= 0.78 + 0.38 * grit + 0.10 * med;
  float leafSpot = smoothstep(0.955, 0.985, vnoise2(wp.xz * 11.5)) * smoothstep(0.45, 0.85, cloud);
  s.albedo = mix(s.albedo, vec3(0.34, 0.20, 0.09), leafSpot * 0.38);
  s.emissive = x3Bounce(s.albedo, wn, 0.55);
  s.rough = 0.90 - 0.06 * wear;
  s.height = 0.0018 * grit + 0.0008 * med;
  return s;
}`}),t=At({key:"x3-stripe",surface:Ue+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float grit = vnoise2(wp.xz * 160.0);
  float wear = fbm2(wp.xz * 3.8);
  vec3 paint = vec3(0.84, 0.82, 0.78);
  vec3 under = vec3(0.28, 0.28, 0.27);
  s.albedo = mix(under, paint, smoothstep(0.18, 0.50, wear)) * (0.85 + 0.22 * grit);
  s.emissive = x3Bounce(s.albedo, wn, 0.50);
  s.rough = 0.84;
  s.height = 0.0014 * grit;
  return s;
}`}),n=At({key:"x3-blue-paint",surface:Ue+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float grit = vnoise2(wp.xz * 140.0);
  float wear = fbm2(wp.xz * 3.0);
  s.albedo = mix(vec3(0.12, 0.30, 0.54), vec3(0.20, 0.44, 0.72), wear) * (0.88 + 0.20 * grit);
  s.emissive = x3Bounce(s.albedo, wn, 0.55);
  s.rough = 0.80;
  s.height = 0.0012 * grit;
  return s;
}`}),s=At({key:"x3-concrete",surface:Ue+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float grit = vnoise2(wp.xz * 115.0);
  float stain = fbm2(wp.xz * 1.15);
  Tile t = tileLattice(uv, vec2(1.2, 1.2), 0.0);
  float joint = 1.0 - smoothstep(0.004, 0.014, t.edge);
  vec3 slab = mix(vec3(0.42, 0.40, 0.36), vec3(0.56, 0.53, 0.48), stain);
  slab *= 0.84 + 0.24 * grit;
  s.albedo = mix(slab, vec3(0.22, 0.21, 0.19), joint * 0.62);
  s.emissive = x3Bounce(s.albedo, wn, 0.55);
  s.rough = 0.87;
  s.height = (1.0 - joint) * 0.0018 + 0.001 * grit;
  return s;
}`}),a=At({key:"x3-lane-concrete",surface:Ue+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float grit = vnoise2(wp.xz * 130.0);
  float stain = fbm2(wp.xz * 0.9);
  float trench = 1.0 - smoothstep(0.26, 0.34, abs(uv.y));
  vec3 lightC = mix(vec3(0.47, 0.44, 0.39), vec3(0.58, 0.55, 0.49), stain);
  vec3 darkC = mix(vec3(0.25, 0.25, 0.24), vec3(0.34, 0.33, 0.31), stain);
  s.albedo = mix(lightC, darkC, trench * 0.80) * (0.85 + 0.24 * grit);
  s.emissive = x3Bounce(s.albedo, wn, 0.55);
  s.rough = 0.88;
  s.height = 0.0015 * grit;
  return s;
}`}),c=At({key:"x3-azulejo",surface:Ue+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  vec2 cell = fract(uv * vec2(8.5, 6.5));
  float tri = step(abs(cell.x - 0.5) * 2.0, cell.y);
  float border = step(0.10, cell.y) * step(cell.y, 0.90);
  vec3 white = vec3(0.88, 0.86, 0.82);
  vec3 cobalt = vec3(0.05, 0.16, 0.42);
  s.albedo = mix(white, cobalt, tri * border);
  s.emissive = x3Bounce(s.albedo, wn, 0.65);
  s.rough = 0.26;
  s.clear = 0.35;
  s.ccRough = 0.14;
  return s;
}`}),l=At({key:"x3-gravel",surface:Ue+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float p1 = vnoise2(wp.xz * 85.0);
  float p2 = vnoise2(wp.xz * 210.0);
  float patchN = fbm2(wp.xz * 1.4);
  s.albedo = mix(vec3(0.46, 0.41, 0.33), vec3(0.62, 0.56, 0.47), patchN) * (0.76 + 0.38 * p1 + 0.12 * p2);
  s.emissive = x3Bounce(s.albedo, wn, 0.55);
  s.rough = 0.94;
  s.height = 0.003 * p1 + 0.0015 * p2;
  return s;
}`}),p=At({key:"x3-bin-dado",surface:Ue+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float grain = fbm3(wp * 2.4);
  float dado = 1.0 - smoothstep(1.26, 1.30, uv.y);
  vec3 top = vec3(0.90, 0.88, 0.83) * (0.94 + 0.08 * grain);
  vec3 low = vec3(0.42, 0.43, 0.44) * (0.92 + 0.10 * grain);
  s.albedo = mix(top, low, dado);
  s.emissive = x3Bounce(s.albedo, wn, 0.72);
  s.rough = mix(0.84, 0.68, dado);
  s.height = 0.0008 * grain;
  return s;
}`}),h=At({key:"x3-plaster",surface:Ue+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float broad = fbm3(wp * 0.38);
  float fine = vnoise(wp * 7.5);
  vec3 warm = mix(vec3(0.86, 0.83, 0.77), vec3(0.94, 0.91, 0.86), broad);
  float foot = smoothstep(0.0, 0.24, uv.y);
  warm *= mix(0.78, 1.0, foot) * (0.96 + 0.06 * fine);
  s.albedo = warm;
  s.emissive = x3Bounce(s.albedo, wn, 0.78);
  s.rough = 0.86;
  s.height = 0.0007 * fine + 0.0004 * broad;
  return s;
}`}),d=At({key:"x3-sandstone",surface:Ue+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  Tile t = tileLattice(uv, vec2(0.38, 0.22), 0.45);
  float id = hash21(t.id);
  float grain = fbm3(wp * 6.0);
  float mortar = 1.0 - smoothstep(0.010, 0.022, t.edge + 0.008 * (grain - 0.5));
  vec3 rock = mix(vec3(0.48, 0.36, 0.20), vec3(0.68, 0.54, 0.32), id) * (0.84 + 0.26 * grain);
  s.albedo = mix(rock, vec3(0.35, 0.32, 0.27), mortar);
  s.emissive = x3Bounce(s.albedo, wn, 0.60);
  s.rough = 0.92;
  s.height = (1.0 - mortar) * 0.004 + 0.0015 * grain;
  return s;
}`}),v=At({key:"x3-red-stripe",surface:Ue+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float band = step(0.5, fract(uv.x * 1.4 + uv.y * 1.4));
  s.albedo = mix(vec3(0.76, 0.09, 0.06), vec3(0.90, 0.89, 0.86), band);
  s.emissive = x3Bounce(s.albedo, wn, 0.65);
  s.rough = 0.34;
  s.clear = 0.28;
  return s;
}`}),f=At({key:"x3-blue-bollard",surface:Ue+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float y = fract(uv.y * 2.2);
  float whiteBand = step(0.45, y) * step(y, 0.76);
  s.albedo = mix(vec3(0.05, 0.32, 0.68), vec3(0.88, 0.89, 0.90), whiteBand);
  s.emissive = x3Bounce(s.albedo, wn, 0.65);
  s.rough = 0.36;
  s.clear = 0.28;
  return s;
}`}),r=At({key:"x3-car-paint",surface:Ue+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float k = fract(vPSeed);
  vec3 c = k < 0.24 ? vec3(0.84, 0.83, 0.80)
         : k < 0.48 ? vec3(0.58, 0.60, 0.63)
         : k < 0.68 ? vec3(0.16, 0.17, 0.19)
         : k < 0.84 ? vec3(0.40, 0.08, 0.10)
                    : vec3(0.10, 0.18, 0.34);
  s.albedo = c;
  s.emissive = x3Bounce(s.albedo, wn, 0.55);
  s.metal = 0.26;
  s.rough = 0.24;
  s.clear = 0.80;
  s.ccRough = 0.08;
  return s;
}`}),i=At({key:"x3-car-glass",surface:Ue+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = vec3(0.05, 0.08, 0.11);
  s.emissive = x3Bounce(vec3(0.24, 0.32, 0.42), wn, 0.45);
  s.rough = 0.07;
  s.metal = 0.15;
  s.clear = 0.92;
  s.ccRough = 0.04;
  return s;
}`}),u=At({key:"x3-tyre",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = vec3(0.055, 0.055, 0.06) * (0.85 + 0.25 * vnoise(wp * 45.0));
  s.rough = 0.92;
  return s;
}`}),w=At({key:"x3-yellow-bin",surface:Ue+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float scuff = fbm3(wp * 4.5);
  s.albedo = vec3(0.86, 0.66, 0.05) * (0.86 + 0.20 * scuff);
  s.emissive = x3Bounce(s.albedo, wn, 0.65);
  s.rough = 0.50;
  return s;
}`}),b=At({key:"x3-green-igloo",surface:Ue+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float scuff = fbm3(wp * 4.0);
  s.albedo = vec3(0.08, 0.38, 0.18) * (0.88 + 0.18 * scuff);
  s.emissive = x3Bounce(s.albedo, wn, 0.60);
  s.rough = 0.42;
  s.clear = 0.22;
  return s;
}`}),g=At({key:"x3-grey-bin",surface:Ue+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float scuff = fbm3(wp * 4.5);
  s.albedo = vec3(0.28, 0.30, 0.32) * (0.86 + 0.22 * scuff);
  s.emissive = x3Bounce(s.albedo, wn, 0.60);
  s.rough = 0.60;
  return s;
}`}),m=At({key:"x3-maroon-metal",surface:Ue+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float slat = smoothstep(0.25, 0.75, fract(uv.y * 16.0));
  s.albedo = vec3(0.30, 0.10, 0.08) * (0.78 + 0.28 * slat);
  s.emissive = x3Bounce(s.albedo, wn, 0.60);
  s.metal = 0.32;
  s.rough = 0.52;
  s.height = slat * 0.003;
  return s;
}`}),y=At({key:"x3-foliage",params:{side:qo},translucency:!0,surface:Ue+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float n = vnoise(wp * 6.5);
  if (vPSeed > 1.5) {
    s.albedo = mix(vec3(0.42, 0.30, 0.08), vec3(0.66, 0.48, 0.12), fract(vPSeed * 1.9 + n * 0.4));
  } else if (vPSeed > 1.0) {
    s.albedo = mix(vec3(0.68, 0.06, 0.28), vec3(0.88, 0.14, 0.40), fract(vPSeed * 2.3));
  } else {
    s.albedo = mix(vec3(0.042, 0.115, 0.028), vec3(0.19, 0.34, 0.058), clamp(vPSeed, 0.0, 1.0));
  }
  s.albedo *= 0.86 + 0.24 * n;
  s.emissive = x3Bounce(s.albedo, wn, 0.55);
  s.trans = 0.34;
  s.rough = 0.64;
  return s;
}`});return{base:e,asphalt:o,asphaltStripe:t,disabledBlue:n,concrete:s,laneConcrete:a,azulejo:c,gravel:l,binDado:p,plaster:h,sandstone:d,redStripe:v,blueBollard:f,carPaint:r,carGlass:i,tyre:u,yellowBin:w,greenIgloo:b,greyBin:g,maroonMetal:m,leaf:y}}const a0=(e,o,t)=>new e0(e,o,t);function v3(e,o,t){let n=t[0],s=1/0;for(let a=0;a+1<t.length;a++){const[c,l]=t[a],[p,h]=t[a+1],d=p-c,v=h-l,f=d*d+v*v,r=f>1e-9?Math.max(0,Math.min(1,((e-c)*d+(o-l)*v)/f)):0,i=c+d*r,u=l+v*r,w=(e-i)*(e-i)+(o-u)*(o-u);w<s&&(s=w,n=[i,u])}return n}function Vc(e,o){const[t,n]=v3(e,o,Ds);return c0(t,n)-.03}function ce(e,o,t,n,s,a,c,l,p,h,d){const v=-s,f=n,r=(i,u,w)=>[o+n*i+v*w,u,t+s*i+f*w];e.quad(r(a,h,p),r(c,h,p),r(c,d,p),r(a,d,p)),e.quad(r(c,h,l),r(a,h,l),r(a,d,l),r(c,d,l)),e.quad(r(c,h,p),r(c,h,l),r(c,d,l),r(c,d,p)),e.quad(r(a,h,l),r(a,h,p),r(a,d,p),r(a,d,l)),e.quad(r(a,d,p),r(c,d,p),r(c,d,l),r(a,d,l)),e.quad(r(a,h,l),r(c,h,l),r(c,h,p),r(a,h,p))}function ao(e,o,t){const[n,s,a,c]=o,[l,p,h,d]=t;e.quad(c,a,h,d),e.quad(s,n,l,p),e.quad(a,s,p,h),e.quad(n,c,d,l),e.quad(d,h,p,l),e.quad(n,s,a,c)}function d1(e,o,t,n,s,a,c,l){const p=new e0(-Math.sin(t),0,Math.cos(t)).multiplyScalar(s*.5),h=o.clone().add(new e0(Math.cos(t)*n,a-c,Math.sin(t)*n)),d=o.clone().lerp(h,.48);d.y+=c*.28,e.seed=l,e.quad(ge(o),ge(d.clone().add(p)),ge(h),ge(d.sub(p)))}function oo(e,o,t,n,s,a,c,l){const p=t.clone().normalize(),h=Math.abs(p.y)>.92?a0(1,0,0):a0(0,1,0),d=p.clone().cross(h).normalize(),v=d.clone().cross(p).normalize(),f=Math.cos(a),r=Math.sin(a),i=d.clone().multiplyScalar(f).addScaledVector(v,r).multiplyScalar(s*.5),u=v.clone().multiplyScalar(f).addScaledVector(d,-r),w=o.clone().addScaledVector(p,n),b=o.clone().addScaledVector(p,n*.48).addScaledVector(u,c);e.seed=l,e.quad(ge(o),ge(b.clone().add(i)),ge(w),ge(b.clone().sub(i)))}function O1(e,o,t,n,s,a,c,l,p,h,d){const v=n.clone().addScaledVector(s,a);k0(e,n,v,.011,.004,4);for(let f=0;f<p;f++){const r=.25+.75*f/Math.max(1,p-1),i=n.clone().lerp(v,r),u=f*2.39996+t()*.55,w=c*S(t,.78,1.22),b=l*S(t,.8,1.2),g=w*S(t,.22,.65),m=w*S(t,.16,.44);d1(o,i,u,w,b,g,m,S(t,h,d))}}function cs(e,o,t,n,s,a,c,l=18,p){const h=p??c0(s,a),d=n()*Math.PI*2,v=S(n,.18,.52),f=11;let r=a0(s,h-.18,a);for(let w=1;w<=f;w++){const b=w/f,g=Math.sin(b*Math.PI*.78)*v,m=a0(s+Math.cos(d)*g,h-.18+(c+.18)*b,a+Math.sin(d)*g),y=l0(.29,.145,(w-1)/f)*(w===1?1.12:1),M=l0(.29,.145,b)*(1+.05*(w%2*2-1));k0(e,r,m,y,M,7),r=m}const i=r.clone().add(a0(0,.34,0));k0(e,r.clone().add(a0(0,-.18,0)),i,.21,.16,7);for(let w=0;w<6;w++){const b=w/6*Math.PI*2+n()*.3,g=r.clone().add(a0(Math.cos(b)*.14,-.08,Math.sin(b)*.14)),m=r.clone().add(a0(Math.cos(b)*.44,-.68-n()*.28,Math.sin(b)*.44));k0(e,g,m,.036,.012,4)}const u=r.clone().add(a0(0,.18,0));for(let w=0;w<l;w++){const b=w<5?0:w<12?1:2,g=w*2.39996+n()*.28,m=Math.cos(g),y=Math.sin(g),M=-y,P=m,z=(b===0?1.85:b===1?2.55:2.35)*S(n,.88,1.14),x=b===0?1.35:b===1?.72:.12,k=b===0?-.15:b===1?-.85:-1.55,E=5;let I=u.clone();for(let D=1;D<=E;D++){const T=D/E,A=Math.sin(T*Math.PI*.85)*x+T*T*k,C=u.clone().add(a0(m*z*T,A,y*z*T));k0(o,I,C,l0(.028,.008,(D-1)/E),l0(.028,.005,T),4);const G=D===1?1:2;for(let W=0;W<G;W++){const q=(W+.5)/G,_=(D-1+q)/E;if(_<.16)continue;const j=I.clone().lerp(C,q),F=Math.sin(Math.min(1,(_-.12)/.88)*Math.PI),B=(.36+.44*F)*S(n,.88,1.12),U=.055+.03*F,t0=S(n,.55,.88);for(const O of[-1,1]){const o0=a0(M*O*.76+m*.48,.24-.55*_,P*O*.76+y*.48).normalize(),i0=j.clone().addScaledVector(o0,B*.52);i0.y+=.05;const z0=j.clone().addScaledVector(o0,B);z0.y-=B*.36;const h0=a0(m*U*.5,.02,y*U*.5);t.seed=t0,t.quad(ge(j),ge(i0.clone().add(h0)),ge(z0),ge(i0.clone().sub(h0)))}}I=C}}}function z1(e,o,t,n,s,a,c,l=0){const p=c0(s,a)+l,h=1.05*c,d=a0(s,p-.16-l,a),v=a0(s+S(n,-.06,.06),p+h,a+S(n,-.06,.06));k0(e,d,v,.19*c,.15*c,7);const f=13;for(let r=0;r<f;r++){const i=r*2.39996+n()*.25,u=r<4?.88:r<9?.52:.16,w=(.72+n()*.28)*c,b=Math.cos(i),g=Math.sin(i),m=v.clone().add(a0(b*w*Math.cos(u),Math.sin(u)*w,g*w*Math.cos(u)));k0(o,v,m,.022*c,.014*c,4);const y=(.62+n()*.16)*c;for(let M=-3;M<=3;M++){const P=i+M*.26,z=y*(1-Math.abs(M)*.07),x=(.24-Math.abs(M)*.04)*c,k=(.28+Math.abs(M)*.05)*c;d1(t,m,P,z,.095*c,x,k,S(n,.42,.78))}}}function g3(e,o,t,n,s,a,c=.16){const l=c0(n,s),p=l+c,h=a0(n,p+.68,s);k0(e,a0(n,l-.15,s),h,.19,.135,8);const d=a0(n,p+a,s);k0(o,h.clone().add(a0(0,-.06,0)),d,.115,.062,6);for(let v=0;v<18;v++){const f=v*2.39996+S(t,-.18,.18),r=v/18,i=a0(n+Math.cos(f)*.05,p+.56+r*.55,s+Math.sin(f)*.05),u=.28+S(t,.14,.62),w=n+Math.cos(f)*u,b=s+Math.sin(f)*u,g=a0(w,i.y+S(t,.16,.34),b),m=p+a*S(t,.62,.98),y=a0(w+Math.cos(f)*.05,m,b+Math.sin(f)*.05);if(k0(o,i,g,.088,.072,6),k0(o,g,y,.074,.042,6),v%2===0){const M=g.clone().lerp(y,.38),P=M.x+Math.cos(f+.35)*.22,z=M.z+Math.sin(f+.35)*.22,x=a0(P,M.y+.16,z),k=a0(P,m-S(t,.12,.36),z);k0(o,M,x,.058,.048,6),k0(o,x,k,.05,.03,6)}}}function S1(e,o,t,n,s,a,c=0){const l=c0(n,s),p=a0(n,l+c+.42*a,s);k0(e,a0(n,l-.14,s),p,.085*a,.065*a,6);for(let h=0;h<20;h++){const d=h/20,v=h*2.39996+t()*.2,f=(.58+.26*(1-Math.abs(d-.5)))*a,r=(.58*d-.06)*a,i=.07*a,u=p.clone().add(a0(0,(d-.5)*.14*a,0));d1(o,u,v,f,.075*a,r,i,S(t,.32,.65))}}function Sa(e,o,t,n,s,a,c=0){const l=c0(n,s)+c,p=a0(n,l-.14,s),h=13;for(let d=0;d<h;d++){const v=d/h*Math.PI*2+S(t,-.18,.18),f=S(t,.25,.78)*a,r=S(t,.85,1.48)*a,i=a0(n+Math.cos(v)*f,l+r,s+Math.sin(v)*f);k0(e,p,i,.022*a,.012*a,4),d1(o,i,v,.56*a*S(t,.85,1.15),.22*a*S(t,.85,1.15),.22*a,.34*a,S(t,.42,.72))}}function Gn(e,o,t,n,s,a,c,l,p=0,h=.14,d=.38,v=c0){const f=l?s.length:s.length-1,r=a*.76,i=c*.9;for(let u=0;u<f;u++){const w=s[u],b=s[(u+1)%s.length],g=b[0]-w[0],m=b[1]-w[1],y=Math.hypot(g,m);if(y<.05)continue;const M=g/y,z=-(m/y),x=M,k=Math.max(1,Math.ceil(y/1.2));for(let D=0;D<k;D++){const T=D/k,A=(D+1)/k,C=w[0]+g*T,G=w[1]+m*T,W=w[0]+g*A,q=w[1]+m*A,_=v(C,G),j=v(W,q),F=r*.5,B=[[C-z*F,_-.12,G-x*F],[W-z*F,j-.12,q-x*F],[W+z*F,j-.12,q+x*F],[C+z*F,_-.12,G+x*F]],U=[[C-z*F*.94,_+p+i,G-x*F*.94],[W-z*F*.94,j+p+i,q-x*F*.94],[W+z*F*.94,j+p+i,q+x*F*.94],[C+z*F*.94,_+p+i,G+x*F*.94]];ao(e,B,U)}const I=Math.max(1,Math.round(y/.42));for(let D=0;D<I;D++){const T=(D+.5)/I,A=w[0]+g*T+(n()-.5)*.06,C=w[1]+m*T+(n()-.5)*.06,G=v(A,C),W=G+p,q=a0(A,G-.12,C),_=a0(A,W+c*S(n,.78,.88),C);k0(o,q,_,.018,.008,4),O1(o,t,n,_.clone(),a0((n()-.5)*.4,.92,(n()-.5)*.4).normalize(),.1,.22,.12,5,h,d);for(const j of[-1,1]){const F=W+c*S(n,.36,.72),B=a0(A,F,C),U=a0(z*j,S(n,.08,.45),x*j).normalize();O1(o,t,n,B,U,a*.44,.21,.11,4,h,d)}}}}function Uc(e,o,t,n,s,a,c,l,p=36,h=0,d=.14,v=.4){const r=c*.84*.5,i=l*.94,u=Math.min(.11,i*.18),w=Math.min(.085,r*.24),b=[],g=[],m=[];for(let T=0;T<p;T++){const A=T/p*Math.PI*2,C=Math.cos(A),G=Math.sin(A);b.push(C),g.push(G),m.push(c0(n+C*a,s+G*a))}const y=(T,A,C)=>[n+b[T]*A,C,s+g[T]*A],M=a+r,P=a+r*.98,z=a+r-w,x=Math.max(.2,a-r),k=Math.max(.2,a-r*.98),E=Math.max(.2,a-r+w);for(let T=0;T<p;T++){const A=(T+1)%p,C=m[T]-.12,G=m[A]-.12,W=m[T]+h+i,q=m[A]+h+i,_=W-u,j=q-u;e.quad(y(A,M,G),y(T,M,C),y(T,P,_),y(A,P,j)),e.quad(y(A,P,j),y(T,P,_),y(T,z,W),y(A,z,q)),e.quad(y(T,x,C),y(A,x,G),y(A,k,j),y(T,k,_)),e.quad(y(T,k,_),y(A,k,j),y(A,E,q),y(T,E,W)),e.quad(y(T,E,W),y(A,E,q),y(A,z,q),y(T,z,W)),e.quad(y(A,x,G),y(T,x,C),y(T,M,C),y(A,M,G))}const I=2*Math.PI*a,D=Math.max(p*2,Math.round(I/.21));for(let T=0;T<D;T++){const A=(T+S(t,-.25,.25))/D*Math.PI*2,C=Math.cos(A),G=Math.sin(A),W=-G,q=C,_=c0(n+C*a,s+G*a)+h;for(let j=0;j<3;j++){const F=(j+.5+S(t,-.18,.18))/3,B=_+l*(.14+.78*F),U=a+r*(j===2?.88:.96),t0=a0(n+C*U,B,s+G*U);for(let O=0;O<2;O++){const o0=S(t,-.85,.85),i0=a0(C*S(t,.45,.95)+W*o0,S(t,-.25,.65),G*S(t,.45,.95)+q*o0);oo(o,t0,i0,S(t,.16,.24),S(t,.11,.16),S(t,-1.1,1.1),S(t,.015,.035),S(t,d,v))}}for(let j=0;j<2;j++){const F=_+l*(.34+.42*j+S(t,-.06,.06)),B=Math.max(.2,a-r*.94),U=a0(n+C*B,F,s+G*B),t0=S(t,-.75,.75),O=a0(-C*S(t,.45,.9)+W*t0,S(t,-.15,.55),-G*S(t,.45,.9)+q*t0);oo(o,U,O,S(t,.16,.23),S(t,.11,.16),S(t,-1,1),.025,S(t,d,v))}for(const j of[-r*.62,0,r*.62]){const F=a+j+S(t,-.05,.05),B=a0(n+C*F,_+l*S(t,.88,.96),s+G*F),U=a0(C*S(t,-.65,.65)+W*S(t,-.75,.75),S(t,.28,.78),G*S(t,-.65,.65)+q*S(t,-.75,.75));oo(o,B,U,S(t,.17,.25),S(t,.12,.17),S(t,-1.2,1.2),.025,S(t,d,v))}}}function ws(e,o,t,n,s,a,c,l,p,h=.24,d=5,v){const f=v??c0(n,s),r=a*S(t,.34,.42),i=a0(n,f-.18,s),u=a0(n+S(t,-.14,.14),f+r*.55,s+S(t,-.14,.14)),w=a0(n+S(t,-.22,.22),f+r,s+S(t,-.22,.22));k0(e,i,u,h*1.15,h*.92,8),k0(e,u,w,h*.92,h*.74,8);for(let b=0;b<d;b++){const g=b/d*Math.PI*2+S(t,-.35,.35),m=c*S(t,.35,.56),y=(a-r)*S(t,.44,.65),M=w.clone().add(a0(Math.cos(g)*m,y,Math.sin(g)*m));k0(e,w,M,h*.52,h*.32,7);for(let P=0;P<3;P++){const z=g+(P-1)*.65+S(t,-.22,.22),x=c*S(t,.32,.55),k=(a-r)*S(t,.18,.46),E=M.clone().add(a0(Math.cos(z)*x,k,Math.sin(z)*x));k0(e,M,E,h*.28,h*.11,5);for(let I=0;I<4;I++){const D=z+(I-1.5)*.85+t()*.3,T=a0(Math.cos(D),S(t,-.15,.58),Math.sin(D)).normalize(),A=M.clone().lerp(E,.55+.45*(I/3));O1(e,o,t,A,T,S(t,.65,1.15),S(t,.42,.68),S(t,.24,.38),7,l,p)}}}}function w3(e,o,t,n,s,a,c,l=.34){const p=c0(n,s),h=a*S(t,.33,.39),d=a0(n,p-.22,s),v=a0(n+S(t,-.12,.12),p+h*.54,s+S(t,-.12,.12)),f=a0(n+S(t,-.18,.18),p+h,s+S(t,-.18,.18));k0(e,d,v,l*1.18,l*.94,8),k0(e,v,f,l*.94,l*.78,8);const r=(w,b,g)=>{for(let m=0;m<g;m++){const y=m*2.39996+t()*.65,M=S(t,-.45,.72),P=b*S(t,.08,.68),z=Math.cos(M),x=a0(Math.cos(y)*z,Math.sin(M),Math.sin(y)*z),k=w.clone().addScaledVector(x,P),E=x.clone().add(a0(S(t,-.35,.35),S(t,-.25,.42),S(t,-.35,.35))),I=S(t,.45,.75),D=I*S(t,.68,.86);oo(o,k,E,I,D,S(t,-1.25,1.25),I*S(t,.08,.18),S(t,1.55,1.98))}},i=7;for(let w=0;w<i;w++){const b=w/i*Math.PI*2+S(t,-.24,.24),g=w%3===0,m=c*S(t,g?.3:.42,g?.5:.64),y=(a-h)*S(t,g?.48:.28,g?.68:.52),M=f.clone().add(a0(Math.cos(b)*m,y,Math.sin(b)*m));k0(e,f,M,l*.54,l*.32,7);for(let P=0;P<4;P++){const z=b+(P-1.5)*.54+S(t,-.18,.18),x=c*S(t,.32,.56),k=(a-h)*S(t,g?.16:.04,g?.44:.34),E=M.clone().add(a0(Math.cos(z)*x,k,Math.sin(z)*x));E.y=Math.max(p+4.35,E.y),k0(e,M,E,l*.28,l*.11,5);const I=M.clone().lerp(E,.58);r(I,.95,10);for(let D=0;D<3;D++){const T=z+(D-1)*.72+S(t,-.22,.22),A=S(t,.85,1.45),C=S(t,-.18,.78),G=M.clone().lerp(E,.7+.3*(D/2)),W=G.clone().add(a0(Math.cos(T)*A,C,Math.sin(T)*A));W.y=Math.max(p+4.15,W.y),k0(e,G,W,.036,.012,4),r(W,1.05,14)}}}const u=p+a*.76;for(let w=0;w<18;w++){const b=w*2.39996+t()*.4,g=c*S(t,.14,.72),m=u+(1-g/(c*.85)*.55)*a*.19+S(t,-.4,.45);r(a0(n+Math.cos(b)*g,m,s+Math.sin(b)*g),1.15,10)}}function nn(e,o,t,n){for(let s=0;s+1<o.length;s++)k0(e,o[s],o[s+1],t[s],t[s+1],n)}function Rn(e,o,t,n,s,a,c){const l=n.clone().normalize(),p=t.clone(),h=t.clone().addScaledVector(l,.11),d=t.clone().addScaledVector(l,.24),v=t.clone().addScaledVector(l,.34),f=t.clone().addScaledVector(l,.4);k0(e,p,h,s,a*.94,10),k0(e,h,d,a*.94,a*1.06,10),k0(e,d,v,a*1.06,a*.82,10),k0(e,v,f,a*.82,a*.36,10);for(let r=0;r<4;r++){const i=r/4*Math.PI*2+S(o,-.3,.3),u=d.clone().add(a0(Math.cos(i)*a*.35,-.02,Math.sin(i)*a*.35)),w=u.clone().add(a0(Math.cos(i)*a*.58,S(o,.02,.08),Math.sin(i)*a*.58)),b=w.clone().add(a0(Math.cos(i)*a*.22,.04,Math.sin(i)*a*.22));k0(e,u,w,a*.46,a*.42,8),k0(e,w,b,a*.42,a*.18,8)}for(let r=0;r<c;r++){const i=r/c*Math.PI*2+S(o,-.35,.35),u=a*S(o,.28,.65),w=v.clone().add(a0(Math.cos(i)*u,S(o,-.04,.03),Math.sin(i)*u)),b=S(o,.2,.36),g=S(o,.06,.15),m=w.clone().add(a0(Math.cos(i)*g*.72,b*.52,Math.sin(i)*g*.72)),y=m.clone().add(a0(Math.cos(i)*g*.28,b*.48,Math.sin(i)*g*.28)),M=S(o,.026,.036);k0(e,w,m,M,M*.66,8),k0(e,m,y,M*.66,M*.34,6)}}function x3(e,o,t,n){const s=c0(t,n),a=(i,u,w)=>a0(t+i,s+u,n+w),c=[a(0,-.18,0),a(.015,.18,-.01),a(.045,.68,-.028),a(.055,1.24,-.018),a(.018,1.76,.016),a(-.022,2.16,.028)];nn(e,c,[.295,.232,.204,.196,.208,.236],12);for(let i=0;i<5;i++){const u=i/5*Math.PI*2+S(o,-.22,.22),w=a(Math.cos(u)*.24,-.16,Math.sin(u)*.24),b=a(Math.cos(u)*.17,.12,Math.sin(u)*.17),g=a(Math.cos(u)*.09,.44,Math.sin(u)*.09);k0(e,w,b,.105,.082,8),k0(e,b,g,.082,.036,8)}const p=c[c.length-1];k0(e,p.clone().add(a0(0,-.14,0)),p.clone().add(a0(0,.16,0)),.228,.21,12),k0(e,a(-.1,1.88,.06),a(-.24,1.98,.11),.078,.054,8),k0(e,a(-.24,1.98,.11),a(-.28,2.02,.12),.054,.026,8);const h=[p.clone().add(a0(.04,-.02,-.02)),a(.22,2.66,-.14),a(.39,3.18,-.26),a(.46,3.66,-.33),a(.45,4.02,-.34)];nn(e,h,[.155,.138,.122,.114,.122],10),Rn(e,o,h[4],a0(.06,1,-.05),.122,.175,5);const d=[p.clone().add(a0(-.04,-.02,.02)),a(-.24,2.62,.14),a(-.38,3.16,.25),a(-.44,3.64,.3),a(-.41,3.96,.29)];nn(e,d,[.15,.132,.118,.11,.118],10),Rn(e,o,d[4],a0(-.08,1,.06),.118,.17,5);const v=[d[1].clone(),a(-.56,2.78,.34),a(-.79,3.06,.47),a(-.84,3.44,.49)];nn(e,v,[.115,.098,.09,.096],10),Rn(e,o,v[3],a0(-.18,.98,.12),.096,.145,4);const f=[h[2].clone(),a(.62,3.36,-.18),a(.77,3.64,-.1)];nn(e,f,[.108,.092,.098],10),Rn(e,o,f[2],a0(.28,.95,.14),.098,.148,4);const r=[p.clone().add(a0(-.02,.02,-.04)),a(-.08,2.74,-.34),a(-.14,3.28,-.56),a(-.12,3.7,-.62)];nn(e,r,[.128,.11,.098,.104],10),Rn(e,o,r[3],a0(-.04,.98,-.18),.104,.15,4)}function b3(e,o,t,n,s,a){const c=c0(n,s),l=14;let p=a0(n,c-.18,s);for(let v=1;v<=l;v++){const f=v/l,r=a0(n,c-.18+(a+.18)*f,s);k0(e,p,r,l0(.3,.032,(v-1)/l),l0(.3,.032,f),8),p=r}const h=14;for(let v=0;v<h;v++){const f=v/(h-1),r=c+l0(2.5,a-.18,f),i=l0(3.4,.42,Math.pow(f,.88)),u=v<6?8:v<11?7:6,w=v*.72;for(let b=0;b<5;b++){const g=w+b/5*Math.PI*2+S(t,-.2,.2),m=a0(n+Math.cos(g)*.16,r-.05,s+Math.sin(g)*.16),y=a0(Math.cos(g)*.82,.56,Math.sin(g)*.82);oo(o,m,y,l0(.62,.3,f),l0(.28,.16,f),S(t,-.5,.5),.04,S(t,.04,.18))}for(let b=0;b<u;b++){const g=w+b/u*Math.PI*2+S(t,-.09,.09),m=Math.cos(g),y=Math.sin(g),M=-y,P=m,z=a0(n,r,s),x=a0(n+m*i*.58,r-i*.08,s+y*i*.58),k=a0(n+m*i,r+i*.17,s+y*i);k0(e,z,x,l0(.058,.022,f),l0(.036,.014,f),5),k0(e,x,k,l0(.036,.014,f),.008,4);const E=Math.max(4,Math.round(i*3.1));for(let I=1;I<=E;I++){const D=I/E,T=D<.58?z.clone().lerp(x,D/.58):x.clone().lerp(k,(D-.58)/.42),A=l0(1,.68,D*.65)*l0(1,.54,f);for(const C of[-1,1]){const G=a0(m*.58+M*C*.72,S(t,.42,.84),y*.58+P*C*.72);oo(o,T,G,S(t,.34,.52)*A,S(t,.16,.24)*A,S(t,-.65,.65),.035,S(t,.04,.22));const W=a0(m*.34+M*C*.48,S(t,.78,1.15),y*.34+P*C*.48);oo(o,T.clone().add(a0(0,.04,0)),W,S(t,.28,.44)*A,S(t,.14,.21)*A,S(t,-.8,.8),.03,S(t,.05,.24))}}for(let I=0;I<3;I++){const D=a0(m*.78+M*(I-1)*.42,S(t,.62,1.05),y*.78+P*(I-1)*.42);oo(o,k,D,l0(.42,.22,f),l0(.18,.11,f),S(t,-.5,.5),.03,S(t,.05,.23))}}}const d=a0(n,c+a-.18,s);for(let v=0;v<8;v++){const f=v*2.39996+t()*.25,r=d.clone().add(a0(Math.cos(f)*.06,v*.055,Math.sin(f)*.06)),i=a0(Math.cos(f)*.34,1,Math.sin(f)*.34);oo(o,r,i,S(t,.32,.46),S(t,.13,.18),S(t,-.5,.5),.025,S(t,.04,.2))}}function y3(e,o,t,n,s,a,c,l,p){const h=c0(n,s),d=S(t,-.09,.09),v=S(t,-.09,.09),f=t()*Math.PI*2,r=8,i=[0,.14,.34,.54,.72,.85,.93],u=[.88,.96,.92,.8,.62,.38,.18],w=[];for(let z=0;z<i.length;z++){const x=i[z],k=z===0?h-.2:h+a*x,E=n+d*x,I=s+v*x,D=c*u[z],T=[];for(let A=0;A<r;A++){const C=A/r*Math.PI*2+f*.25,G=1+.09*Math.sin(C*2+f+x*3.1)+.06*Math.cos(C*3-f*1.4+x*4.5),W=D*G;T.push([E+Math.cos(C)*W,k,I+Math.sin(C)*W])}w.push(T)}for(let z=0;z+1<w.length;z++){const x=w[z],k=w[z+1];for(let E=0;E<r;E++){const I=(E+1)%r;e.quad(x[I],x[E],k[E],k[I])}}const b=[n+d*.97,h+a*.97,s+v*.97],g=w[w.length-1],m=[0,1,0],y=e.vertex(b,m,0,0);for(let z=0;z<r;z++){const x=(z+1)%r,k=e.vertex(g[x],m,0,0),E=e.vertex(g[z],m,0,0);e.tri(y,k,E)}const M=10;for(let z=0;z<M;z++){const x=.06+z/(M-1)*.88,k=h+a*x,E=n+d*x,I=s+v*x,D=x<.34?l0(.92,.96,x/.34):l0(.96,.22,Math.pow((x-.34)/.66,1.25)),T=c*D,A=8;for(let C=0;C<A;C++){const G=f+z*.48+C/A*Math.PI*2+S(t,-.18,.18),W=Math.cos(G),q=Math.sin(G),j=W*l+q*p>-.15?3:1,F=a0(E+W*T*.86,k,I+q*T*.86),B=-q,U=W;for(let t0=0;t0<j;t0++){const O=F.clone().add(a0(B*S(t,-.18,.18)+W*S(t,-.06,.08),S(t,-.22,.24),U*S(t,-.18,.18)+q*S(t,-.06,.08))),o0=a0(W*S(t,.45,.82)+B*S(t,-.36,.36),S(t,.58,1.05),q*S(t,.45,.82)+U*S(t,-.36,.36)),i0=l0(.68,.42,x)*S(t,.84,1.18),z0=i0*S(t,.52,.68);oo(o,O,o0,i0,z0,S(t,-.75,.75),i0*.1,S(t,.12,.48))}}}const P=a0(n+d*.94,h+a*.92,s+v*.94);for(let z=0;z<10;z++){const x=z*2.39996+t()*.35,k=c*S(t,.08,.26),E=P.clone().add(a0(Math.cos(x)*k,S(t,-.14,.18),Math.sin(x)*k)),I=a0(Math.cos(x)*S(t,.32,.62),S(t,.72,1),Math.sin(x)*S(t,.32,.62)),D=S(t,.42,.6);oo(o,E,I,D,D*S(t,.56,.72),S(t,-.8,.8),D*.1,S(t,.14,.46))}}function Hc(e,o,t,n,s,a=0){const c=o(e.base.ironGreen),l=o(e.base.steel),p=o(e.base.ceramicWhite),h=c0(t,n)+a;k0(c,a0(t,h-.18-a,n),a0(t,h+.04,n),.075,.075,8),ce(c,t,n,1,0,-.14,.14,-.14,.14,h-.02,h+.035);for(const i of[-.1,.1])for(const u of[-.1,.1])k0(l,a0(t+i,h+.03,n+u),a0(t+i,h+.055,n+u),.012,.012,6);const d=h+s-.56;k0(c,a0(t,h+.035,n),a0(t,h+.52,n),.095,.068,10),k0(c,a0(t,h+.52,n),a0(t,d,n),.056,.038,10),k0(c,a0(t,h+.49,n),a0(t,h+.55,n),.088,.078,10);const v=d+.09,f=v+.28,r=f+.19;k0(c,a0(t,d,n),a0(t,v,n),.065,.14,6),k0(p,a0(t,v,n),a0(t,f,n),.135,.195,6);for(let i=0;i<6;i++){const u=i/6*Math.PI*2;k0(c,a0(t+Math.cos(u)*.142,v,n+Math.sin(u)*.142),a0(t+Math.cos(u)*.202,f,n+Math.sin(u)*.202),.011,.011,4)}k0(c,a0(t,f,n),a0(t,r,n),.25,.025,6),k0(c,a0(t,r,n),a0(t,r+.08,n),.024,.008,6)}function $c(e,o,t,n,s=.87){const a=o(e.redStripe),c=o(e.base.lifeRing),l=o(e.base.ironBlack),p=c0(t,n);k0(l,a0(t,p-.14,n),a0(t,p+.04,n),.092,.085,10),k0(a,a0(t,p+.02,n),a0(t,p+s-.04,n),.075,.075,10),k0(c,a0(t,p+s-.04,n),a0(t,p+s,n),.075,.042,10)}function Oc(e,o,t,n,s=0){const a=o(e.base.painted),c=o(e.base.lifeRing),l=o(e.redStripe),p=o(e.base.ironBlack),h=o(e.base.steel),d=n[0]-t[0],v=n[1]-t[1],f=Math.hypot(d,v)||1,r=d/f,i=v/f,u=c0(t[0],t[1]),w=c0(n[0],n[1]);ce(p,t[0],t[1],r,i,-.21,.21,-.19,.19,u-.12,u+.08),ce(a,t[0],t[1],r,i,-.19,.19,-.17,.17,u+.08,u+1.04),ce(c,t[0],t[1],r,i,-.2,.2,-.18,.18,u+1.04,u+1.12),k0(h,a0(t[0]-i*.17,u+.95,t[1]+r*.17),a0(t[0]-i*.25,u+.95,t[1]+r*.25),.075,.068,8);const b=-i,g=r,m=.21,y=a0(t[0]+b*m+r*.05,u+.95,t[1]+g*m+i*.05),M=a0(n[0]+b*m-r*.02,w+.95,n[1]+g*m-i*.02),P=y.distanceTo(M);if(s>0){const E=t[0]+b*m,I=u+.95,D=t[1]+g*m,T=s*Math.PI/180,A=Math.cos(T),C=Math.sin(T),G=(W,q,_)=>[E+r*(W*A-q*C)+b*_,I+W*C+q*A,D+i*(W*A-q*C)+g*_];ao(l,[G(-.04,-.045,-.024),G(P,-.045,-.024),G(P,-.045,.024),G(-.04,-.045,.024)],[G(-.04,.045,-.024),G(P,.045,-.024),G(P,.045,.024),G(-.04,.045,.024)])}else{const E=(y.x+M.x)*.5,I=(y.z+M.z)*.5,D=(y.y+M.y)*.5;ce(l,E,I,r,i,-P*.5,P*.5,-.024,.024,D-.045,D+.045)}const z=n[0]+b*m,x=n[1]+g*m,k=c0(z,x);ce(h,z,x,r,i,-.11,.11,-.11,.11,k-.1,k+.025),ce(c,z,x,r,i,-.04,.04,-.04,.04,k+.025,k+.91),k0(c,a0(z,k+.9,x),a0(z+b*.075,k+1.03,x+g*.075),.018,.014,6),k0(c,a0(z,k+.9,x),a0(z-b*.075,k+1.03,x-g*.075),.018,.014,6),ce(p,z,x,r,i,-.09,-.04,-.04,.04,k+.52,k+.64)}function M3(e,o,t){const n=o(e.carPaint),s=o(e.carGlass),a=o(e.tyre),c=o(e.base.steel),l=o(e.base.ironBlack),p=o(e.base.ceramicWhite),h=o(e.base.lifeRing),d=t.length,v=t.width,f=t.height,r=Math.cos(t.angle),i=Math.sin(t.angle),u=-i,w=r,b=d*.31,g=c0(t.x-r*b,t.z-i*b),m=c0(t.x+r*b,t.z+i*b),y=R0=>l0(g,m,R0/(2*b)+.5),M=(R0,d0,V0)=>[t.x+r*R0+u*V0,y(R0)+d0,t.z+i*R0+w*V0],P=(R0,d0,V0,Z0,Mt)=>[M(R0,Mt,V0),M(d0,Mt,V0),M(d0,Mt,Z0),M(R0,Mt,Z0)],z=(R0,d0)=>{const V0=d0[0].length;for(let Mt=0;Mt+1<d0.length;Mt++){const rt=d0[Mt],Wt=d0[Mt+1];for(let $t=0;$t<V0;$t++){const Q0=($t+1)%V0;R0.quad(Wt[$t],rt[$t],rt[Q0],Wt[Q0])}}const Z0=(Mt,rt)=>{let Wt=0,$t=0,Q0=0;for(const Y of Mt)Wt+=Y[0],$t+=Y[1],Q0+=Y[2];const A0=[Wt/V0,$t/V0,Q0/V0],y0=rt?[r,0,i]:[-r,0,-i],N=R0.vertex(A0,y0,0,0);for(let Y=0;Y<V0;Y++){const s0=(Y+1)%V0,f0=R0.vertex(Mt[Y],y0,0,0),S0=R0.vertex(Mt[s0],y0,0,0);rt?R0.tri(N,f0,S0):R0.tri(N,S0,f0)}};Z0(d0[0],!1),Z0(d0[d0.length-1],!0)},x=(R0,d0,V0,Z0,Mt,rt,Wt,$t,Q0,A0,y0)=>[M(R0,d0,-V0),M(R0,Z0,-Mt),M(R0,rt,-Wt),M(R0,$t,-Q0),M(R0,A0,-y0),M(R0,A0,y0),M(R0,$t,Q0),M(R0,rt,Wt),M(R0,Z0,Mt),M(R0,d0,V0)],k=f>1.53,E=f<=1.47,I=k?.325:.295,D=.195,T=v*.5,A=d*.5,C=k?.24:.21,G=k?.92:.82,W=k?.85:.75,q=k?.67:.58,_=k?.91:E?.84:.79;for(const R0 of[-1,1]){const d0=R0*b,V0=y(d0)+I;for(const Z0 of[-1,1]){const Mt=Z0*(T-.022),rt=Mt-Z0*D,Wt=a0(t.x+r*d0+u*rt,V0,t.z+i*d0+w*rt),$t=a0(t.x+r*d0+u*Mt,V0,t.z+i*d0+w*Mt);k0(a,Wt,$t,I,I,14);const Q0=Mt+Z0*.012,A0=rt-Z0*.03;k0(l,a0(t.x+r*d0+u*A0,V0+.02,t.z+i*d0+w*A0),a0(t.x+r*d0+u*Q0,V0+.02,t.z+i*d0+w*Q0),I*1.12,I*1.07,10);const y0=a0(t.x+r*d0+u*(Mt-Z0*.008),V0,t.z+i*d0+w*(Mt-Z0*.008)),N=a0(t.x+r*d0+u*(Mt+Z0*.014),V0,t.z+i*d0+w*(Mt+Z0*.014));k0(c,y0,N,I*.66,I*.58,12);const Y=a0(t.x+r*d0+u*(Mt+Z0*.02),V0,t.z+i*d0+w*(Mt+Z0*.02));k0(l,N,Y,I*.22,I*.17,8)}}ao(l,P(-A+.14,A-.14,-T+.16,T-.16,C-.04),P(-A+.1,A-.1,-T+.11,T-.11,C+.09)),n.seed=t.seed;const j=A*.44,F=E||k?-A+.24:-A*.66,B=l0(j,A-.18,.52),U=[x(-A,C+.08,T*.68,C+.14,T*.78,.55,T*.82,_-.08,T*.76,_-.04,T*.58),x(-A+.14,C+.02,T*.84,C+.08,T*.94,.57,T*.97,_-.02,T*.9,_,T*.74),x(F,C,T*.9,C+.06,T*.98,.58,T,G-.03,T*.93,G+.01,T*.78),x(l0(F,j,.5),C,T*.91,C+.06,T*.98,.57,T,G-.03,T*.93,G+.01,T*.78),x(j,C,T*.9,C+.06,T*.98,.56,T,W,T*.92,W+.045,T*.68),x(B,C+.01,T*.88,C+.07,T*.96,.52,T*.98,l0(W,q,.44),T*.88,l0(W,q,.4)+.035,T*.64),x(A-.16,C+.03,T*.8,C+.09,T*.9,.47,T*.92,q+.02,T*.82,q+.045,T*.58),x(A,C+.07,T*.62,C+.12,T*.72,.42,T*.76,q-.04,T*.68,q-.02,T*.48)];z(n,U);const t0=A*.1,O=k?-A+.3:E?-A+.36:-A*.48,o0=l0(O,t0,.52),i0=k?-A+.1:E?-A+.14:-A*.66,z0=j-.02,h0=T*.89,X0=T*.71,H0=T*.54,gt=f-.05;ao(s,P(i0,z0,-h0,h0,G-.02),P(O,t0,-X0,X0,gt));const wt=(R0,d0,V0,Z0,Mt)=>[M(R0,d0-.015,-Z0),M(R0,d0,-Z0*.96),M(R0,V0,-Mt),M(R0,V0,Mt),M(R0,d0,Z0*.96),M(R0,d0-.015,Z0)];z(n,[wt(O-.03,gt-.01,f-.032,X0+.01,H0),wt(O+.16,gt+.005,f-.006,X0+.015,H0+.02),wt(o0,gt+.01,f+.004,X0+.015,H0+.02),wt(t0-.14,gt+.004,f-.01,X0+.012,H0+.01),wt(t0+.03,gt-.014,f-.038,X0+.006,H0*.95)]);for(const R0 of[-1,1]){const d0=R0*(h0+.006),V0=R0*(X0+.006);k0(n,a0(...M(z0,G-.01,d0)),a0(...M(t0,gt,V0)),.034,.028,6);const Z0=l0(O,t0,.5);k0(l,a0(...M(Z0,G-.01,d0)),a0(...M(Z0,gt,V0)),.032,.028,6),k0(n,a0(...M(i0+.04,G-.01,d0)),a0(...M(O+.03,gt,V0)),.052,.042,6);const Mt=j-.16,rt=a0(...M(Mt,G+.01,R0*(T*.92))),Wt=a0(...M(Mt-.03,G+.045,R0*(T+.1)));k0(l,rt,Wt,.016,.014,5),ao(n,P(Mt-.08,Mt+.02,R0*(T+.03),R0*(T+.14),G+.015),P(Mt-.06,Mt+.01,R0*(T+.045),R0*(T+.125),G+.095))}ao(l,P(A-.08,A-.002,-.44,.44,C+.07),P(A-.09,A+.004,-.4,.4,C+.17)),ao(l,P(A-.08,A+.005,-.34,.34,q-.15),P(A-.1,A-.008,-.31,.31,q-.06));for(const R0 of[-1,1]){const d0=R0*.34,V0=R0*(T*.79),Z0=R0*(T*.965),Mt=Math.min(d0,V0),rt=Math.max(d0,V0),Wt=q-.135,$t=q-.05;ao(l,P(A-.1,A+.002,Mt,rt,Wt-.012),P(A-.12,A-.012,Mt,rt,$t+.012));const Q0=R0>0?[M(A+.01,Wt,d0),M(A-.04,Wt+.01,V0)]:[M(A-.04,Wt+.01,V0),M(A+.01,Wt,d0)],A0=R0>0?[M(A-.01,$t,d0),M(A-.065,$t+.015,V0)]:[M(A-.065,$t+.015,V0),M(A-.01,$t,d0)];p.quad(Q0[1],Q0[0],A0[0],A0[1]);const y0=M(A-.04,Wt+.01,V0),N=M(A-.22,Wt+.04,Z0),Y=M(A-.065,$t+.015,V0),s0=M(A-.25,$t+.045,Z0);R0>0?p.quad(N,y0,Y,s0):p.quad(y0,N,s0,Y);const f0=R0*(T*.84),S0=R0*(T*.985),v0=_-.19,P0=_-.095,I0=M(-A-.008,v0,d0),W0=M(-A+.045,v0+.01,f0),L0=M(-A+.012,P0,d0),B0=M(-A+.065,P0+.01,f0);R0>0?h.quad(I0,W0,B0,L0):h.quad(W0,I0,L0,B0);const at=M(-A+.23,v0+.025,S0),O0=M(-A+.24,P0+.025,S0);R0>0?h.quad(W0,at,O0,B0):h.quad(at,W0,B0,O0)}ao(l,P(-A-.002,-A+.09,-T*.62,T*.62,C+.07),P(-A+.008,-A+.1,-T*.66,T*.66,C+.16)),ao(p,P(A-.025,A+.01,-.23,.23,C+.15),P(A-.03,A+.008,-.23,.23,C+.245)),ao(p,P(-A-.01,-A+.025,-.23,.23,C+.19),P(-A-.008,-A+.03,-.23,.23,C+.285))}function k1(e,o,t,n,s,a,c,l,p,h,d){const v=t(e),f=t(o.base.ironBlack),r=t(o.tyre),i=-c,u=a,w=d??c0(n,s),b=l*.5,g=p*.5;for(const y of[-1,1])for(const M of[-1,1]){const P=n+a*y*(b-.16)+i*M*(g-.16),z=s+c*y*(b-.16)+u*M*(g-.16);k0(r,a0(P-a*.03,w+.1,z-c*.03),a0(P+a*.03,w+.1,z+c*.03),.1,.1,8)}const m=(y,M,P)=>[n+a*y+i*P,w+M,s+c*y+u*P];ao(v,[m(-b+.07,.18,-g+.07),m(b-.07,.18,-g+.07),m(b-.07,.18,g-.07),m(-b+.07,.18,g-.07)],[m(-b+.02,h-.16,-g+.02),m(b-.02,h-.16,-g+.02),m(b-.02,h-.16,g-.02),m(-b+.02,h-.16,g-.02)]),ce(v,n,s,a,c,-b-.02,b+.02,-g-.02,g+.02,w+h-.16,w+h-.08),ao(v,[m(-b,h-.08,-g),m(b,h-.08,-g),m(b,h-.08,g),m(-b,h-.08,g)],[m(-b+.1,h,-g+.08),m(b-.1,h,-g+.08),m(b-.1,h,g-.08),m(-b+.1,h,g-.08)]);for(const y of[-1,1])k0(f,a0(n+a*y*(b-.02),w+h*.56,s+c*y*(b-.02)),a0(n+a*y*(b+.07),w+h*.56,s+c*y*(b+.07)),.032,.028,6);ce(f,n,s,a,c,-b*.6,b*.6,g+.01,g+.05,w+h-.14,w+h-.1)}function z3(e,o,t,n,s,a){const c=o(e.greenIgloo),l=o(e.base.ironBlack),p=o(e.base.steel),h=c0(t,n);k0(l,a0(t,h-.08,n),a0(t,h+.1,n),.74,.72,12);const d=[[.08,.73],[.62,.71],[1.08,.63],[1.38,.45],[1.56,.24],[1.64,.08]];for(let i=0;i+1<d.length;i++)k0(c,a0(t,h+d[i][0],n),a0(t,h+d[i+1][0],n),d[i][1],d[i+1][1],12);k0(p,a0(t,h+1.63,n),a0(t,h+1.78,n),.06,.04,8);const v=Math.hypot(s,a)||1,f=s/v,r=a/v;k0(l,a0(t+f*.56,h+1.16,n+r*.56),a0(t+f*.69,h+1.2,n+r*.69),.14,.13,10)}function S3(e,o,t,n,s,a){const c=o(e.base.timberBench),l=o(e.base.ironBlack),p=c0(t,n),h=Math.hypot(s,a)||1,d=s/h,f=a/h,r=-d,i=1.55;for(let u=0;u<4;u++){const w=-.15+u*.105;ce(c,t,n,f,r,-i*.5,i*.5,w-.044,w+.044,p+.425,p+.458)}for(let u=0;u<3;u++){const w=-.22-u*.025,b=p+.54+u*.115;ce(c,t,n,f,r,-i*.5,i*.5,w-.016,w+.016,b,b+.088)}for(const u of[-i*.5+.14,i*.5-.14])ce(l,t,n,f,r,u-.024,u+.024,.15,.2,p-.08,p+.44),ce(l,t,n,f,r,u-.024,u+.024,-.25,-.2,p-.08,p+.86),ce(l,t,n,f,r,u-.02,u+.02,-.22,.19,p+.39,p+.43),ce(l,t,n,f,r,u-.022,u+.022,-.22,.18,p+.61,p+.645),ce(l,t,n,f,r,u-.018,u+.018,.14,.18,p+.43,p+.62)}function k3(e,o,t,n,s,a){const c=o(e.base.steel),l=o(e.base.ceramicWhite),p=o(e.base.ironBlack),h=o(e.carGlass),d=c0(t,n),v=Math.hypot(s,a)||1,f=s/v,r=a/v,i=r,u=-f,w=3.25;k0(c,a0(t,d-.15,n),a0(t,d+w,n),.042,.036,10);const b=d+.84,g=d+2.28;ce(c,t,n,i,u,-.37,.37,.04,.072,b-.02,g+.02),ce(l,t,n,i,u,-.34,.34,.072,.08,b,g),ce(l,t,n,i,u,-.34,.34,.032,.04,b,g),ce(p,t,n,i,u,-.055,.055,.02,.14,d+2.7,d+2.79);const m=d+w;k0(p,a0(t,m-.02,n),a0(t+f*.42,m+.13,n+r*.42),.034,.028,6);const y=t+f*.44,M=n+r*.44,P=m+.14,z=(x,k,E)=>[y+i*x+f*E,P+k+E*.3,M+u*x+r*E];ao(p,[z(-.14,-.025,-.34),z(.14,-.025,-.34),z(.14,-.025,.34),z(-.14,-.025,.34)],[z(-.14,.025,-.34),z(.14,.025,-.34),z(.14,.025,.34),z(-.14,.025,.34)]),ao(h,[z(-.12,.025,-.31),z(.12,.025,-.31),z(.12,.025,.31),z(-.12,.025,.31)],[z(-.12,.034,-.31),z(.12,.034,-.31),z(.12,.034,.31),z(-.12,.034,.31)]),ao(l,[z(-.1,-.034,.02),z(.1,-.034,.02),z(.1,-.034,.3),z(-.1,-.034,.3)],[z(-.1,-.024,.02),z(.1,-.024,.02),z(.1,-.024,.3),z(-.1,-.024,.3)])}function P3(e,o,t,n,s,a){const c=o(e.base.steel),l=o(e.disabledBlue),p=o(e.base.ceramicWhite),h=c0(t,n),d=Math.hypot(s,a)||1,v=s/d,r=a/d,i=-v,u=2.15;k0(c,a0(t,h-.14,n),a0(t,h+u,n),.032,.03,8);const w=h+u-.48,b=h+u;ce(c,t,n,r,i,-.24,.24,.025,.042,w,b),ce(l,t,n,r,i,-.23,.23,.042,.05,w+.01,b-.01);const g=.05,m=.055;ce(p,t,n,r,i,-.215,.215,g,m,b-.036,b-.018),ce(p,t,n,r,i,-.215,.215,g,m,w+.018,w+.036),ce(p,t,n,r,i,-.215,-.197,g,m,w+.036,b-.036),ce(p,t,n,r,i,.197,.215,g,m,w+.036,b-.036);const y=(w+b)*.5;ce(p,t,n,r,i,-.045,.005,g,m,y+.095,y+.145),ce(p,t,n,r,i,-.035,0,g,m,y-.015,y+.085),ce(p,t,n,r,i,-.035,.08,g,m,y-.025,y+.008),ce(p,t,n,r,i,.06,.095,g,m,y-.115,y-.015),ce(p,t,n,r,i,-.115,.035,g,m,y-.13,y-.105),ce(p,t,n,r,i,-.12,-.095,g,m,y-.11,y-.02)}function A3(e,o){var h;const t=nt(39601),n=o(e.base.bark),s=o(e.base.palmBark),a=o(e.base.timberGreen),c=o(e.base.foliageCore),l=o(e.leaf),p=oa(t,.55,(d,v,f,r,i)=>k0(n,d,v,f,r,i),(d,v,f,r,i,u,w)=>d1(l,d,v,f,r,i,u,w));{const[d,v]=B1,f=.16;Uc(c,l,t,d,v,4.45,.85,.78,36,f,.14,.4);const r=is.island.tallPalm;cs(s,a,l,t,r.x,r.z,r.height,18);const i=is.island.euphorbia;g3(n,a,t,i.x,i.z,i.height,f);for(const u of is.island.plants){const[w,b]=u.at;z1(s,a,l,t,w,b,u.scale,f)}for(const[u,w,b]of[[d+1.55,v-1.25,.95],[d-1.35,v+1.85,.85],[d+2,v+.15,.8]])S1(n,l,t,u,w,b,f)}{const d=is.centreRowPalms.items,v=[9.6,10.6,9.1,11,8.6,10.1];for(let M=0;M<n1.length;M++){const[P,z]=n1[M],x=(h=d[M])==null?void 0:h.at,k=Number.isFinite(P)?P:x?x[0]:-80,E=Number.isFinite(z)?z:x?x[1]:-30;cs(s,a,l,t,k,E,v[M%v.length],16)}const f=yn.junctionLawn,[r,i]=xe(f.pollardedTree.s,f.pollardedTree.o);x3(n,t,r,i);const[u,w]=xe(f.featheryTree.s,f.featheryTree.o);ws(n,l,t,u,w,6.4,2.8,.34,.72,.2,5);const[b,g]=xe(f.birdOfParadise.s,f.birdOfParadise.o);Sa(a,l,t,b,g,.85);const[m,y]=yn.junctionLantern.at;Hc(e,o,m,y,yn.junctionLantern.height,.1);for(const M of is.westStripTrees.items){const[P,z]=M.at,x=Vc(P,z);M.kind==="palm"?cs(s,a,l,t,P,z,9.4*M.scale,16,x):ws(n,l,t,P,z,5.8*M.scale,2.5*M.scale,.26,.64,.19,4,x)}for(const[M,P]of[[10,24],[32,46],[54,68],[82,95]])Gn(c,n,l,t,[fs(M,3.65),fs(P,3.65)],.55,.65,!1,0,.16,.38,Vc)}{const d=o(e.plaster),v=o(e.base.timberDark),f=o(e.base.ironBlack),r=-42.75,i=-41.25,u=6.95,[w,b]=He(0,0),[g,m]=He(0,-1),y=Math.hypot(g-w,m-b)||1,M=(g-w)/y,P=(m-b)/y,z=(C,G)=>{const W=Math.abs(G-C),_=Math.max(2,Math.round(W/1.32)+1);for(let j=0;j<_;j++){const F=_>1?j/(_-1):.5,B=l0(C,G,F),U=j===0||j===_-1,t0=U?0:S(t,-.16,.22),[O,o0]=He(B,u+t0),i0=5.05+.58*Math.sin(B*.14+.5)+.34*Math.cos(B*.33)+S(t,-.32,.38),z0=Math.max(4.2,Math.min(6.2,i0)),h0=U?S(t,.85,.92):S(t,.88,1.15);y3(c,l,t,O,o0,z0,h0,M,P)}};z(-98,r-1.05),z(i+1.05,-6);{const C=He(r,u),G=He(i,u),W=G[0]-C[0],q=G[1]-C[1],_=Math.hypot(W,q)||1,j=W/_,F=q/_,B=He((r+i)*.5,u),U=c0(B[0],B[1]);for(const O of[r-.18,i+.18]){const[o0,i0]=He(O,u-.1),z0=c0(o0,i0);ce(d,o0,i0,j,F,-.18,.18,-.2,.2,z0-.16,z0+2.28),ce(d,o0,i0,j,F,-.22,.22,-.24,.24,z0+2.28,z0+2.36)}const t0=9;for(let O=0;O<t0;O++){const o0=l0(-_*.48,_*.48,O/t0),i0=l0(-_*.48,_*.48,(O+.86)/t0);ce(v,B[0],B[1],j,F,o0,i0,-.028,.028,U+.05,U+2.02)}ce(v,B[0],B[1],j,F,-_*.49,_*.49,-.045,.045,U+.35,U+.47),ce(v,B[0],B[1],j,F,-_*.49,_*.49,-.045,.045,U+1.56,U+1.68),ce(f,B[0],B[1],j,F,_*.34,_*.46,-.06,.06,U+1.02,U+1.12)}const x=[[-36,7.1,11.6,5.1],[-42.7,-4.6,11,4.7],[-51.9,-20.1,10.6,4.5],[-2.2,48.2,12.4,5.4],[1.8,49,11.4,4.9]];for(const[C,G,W,q]of x)w3(n,l,t,C,G,W,q,.34);for(const C of is.eastRoadTrees.items.slice(0,4)){const[G,W]=C.at;ws(n,l,t,G,W,9.2*C.scale,3.1*C.scale,.22,.52,.24,5)}const[k,E]=[-100.4,-70.6];cs(s,a,l,t,k,E,11.2,18,c0(k,E)+.195);const[I,D]=He(2.6,-5.6),[T,A]=He(8.2,-4.4);cs(s,a,l,t,I,D,11.8,18),cs(s,a,l,t,T,A,10.6,16)}{const d=fo.parterre.corners,[v,f,r,i]=d,u=(v[0]+f[0]+r[0]+i[0])/4,w=(v[1]+f[1]+r[1]+i[1])/4,b=f[0]-v[0],g=f[1]-v[1],m=Math.hypot(b,g)||1,y=b/m,M=g/m,P=i[0]-v[0],z=i[1]-v[1],x=Math.hypot(P,z)||1,k=P/x,E=z/x,I=m*.5,D=x*.5,T=(A0,y0)=>[u+y*A0+k*y0,w+M*A0+E*y0],A=fo.parterre.hedge.inset,C=I-A,G=D-A;Gn(c,n,l,t,[T(-C,-G),T(C,-G),T(C,G),T(-C,G)],.55,.65,!0,.04,.14,.36);const[W,q]=fo.parterre.fountain.centre;Uc(c,l,t,W,q,fo.parterre.innerRingRadius,.36,.48,28,.04,.14,.36);for(const A0 of[-1,1])for(const y0 of[-1,1]){const N=[T(A0*(C-1.15),y0*(G-1.25)),T(A0*.9,y0*(G-1.25)),T(A0*.9,y0*3.8),T(A0*(C-1.15),y0*1.6)];Gn(c,n,l,t,N,.32,.44,!0,.04,.14,.38);const[Y,s0]=T(A0*(C-2),y0*(G-2.3));p.shrub(a0(Y,c0(Y,s0)-.1,s0),A0*2+y0,.52,.55,1.68)}const[_,j]=fo.parterre.nwCorner.topiaryAt,F=c0(_,j);k0(n,a0(_,F-.14,j),a0(_,F+.55,j),.13,.1,8),k0(c,a0(_,F+.42,j),a0(_,F+1.38,j),.56,.54,12);for(let A0=0;A0<18;A0++){const y0=A0/18*Math.PI*2,N=F+.48+A0%3*.32;O1(n,l,t,a0(_,N,j),a0(Math.cos(y0),.25,Math.sin(y0)).normalize(),.52,.22,.12,4,.12,.34)}const[B,U]=fo.parterre.nwCorner.yuccaAt;S1(n,l,t,B,U,.72);const t0=.18;Gn(c,n,l,t,[[-59.2,31.6],[-56,33.1],[-51.4,33.6],[-47,31.4]],.58,.64,!1,t0,.14,.38);for(const A0 of is.southEnd.plants){const[y0,N]=A0.at;A0.kind==="norfolk_pine"?b3(n,l,t,y0,N,13.5):A0.kind==="fan_palm"?z1(s,a,l,t,y0,N,A0.scale,t0):A0.kind==="bird_of_paradise"?Sa(a,l,t,y0,N,A0.scale,t0):cs(s,a,l,t,y0,N,9.2*A0.scale,16,c0(y0,N)+t0)}S1(n,l,t,-52.6,34.8,.85,.08),S1(n,l,t,-47.2,32.4,.78,t0);const O=fo.courtyard;ws(n,l,t,O.shadeTree.at[0],O.shadeTree.at[1],7.4,3.4,.26,.66,.24,5),cs(s,a,l,t,O.officePalm.at[0],O.officePalm.at[1],10.6,16);for(const A0 of O.southPalms)z1(s,a,l,t,A0.at[0],A0.at[1],A0.scale);const[o0,i0]=Le.binYard.front,z0=i0[0]-o0[0],h0=i0[1]-o0[1],X0=Math.hypot(z0,h0)||1,H0=z0/X0,gt=h0/X0,wt=-.8547,R0=.5191,d0=(A0,y0)=>[o0[0]+H0*A0+wt*y0,o0[1]+gt*A0+R0*y0],V0=c0((o0[0]+i0[0])*.5,(o0[1]+i0[1])*.5),Z0=V0+2.72;for(const[A0,y0]of[[3.75,.34],[10.4,-.32]]){const[N,Y]=d0(A0,y0),[s0,f0]=d0(A0+.15,y0*.6),[S0,v0]=d0(A0+.3,.02),P0=a0(N,c0(N,Y)-.16,Y),I0=a0(s0,V0+1.35,f0),W0=a0(S0,Z0+.12,v0);k0(n,P0,I0,.09,.068,7),k0(n,I0,W0,.068,.052,6)}{const[y0,N]=d0(.25,.04);let Y=a0(y0,Z0+.12,N);for(let s0=1;s0<=12;s0++){const f0=l0(.25,13.85,s0/12),[S0,v0]=d0(f0,.05+.08*Math.sin(f0*1.1)),P0=a0(S0,Z0+.12+.07*Math.cos(f0*1.4),v0);k0(n,Y,P0,.044,.036,5),Y=P0}}const Mt=34;for(let A0=0;A0<Mt;A0++){const y0=A0/(Mt-1),N=l0(.28,13.82,y0),[Y,s0]=d0(N,.1+.08*Math.sin(N*1.35)),f0=Math.exp(-Math.pow((N-4.8)/2.6,2))*.14,S0=.82+.16*Math.sin(N*.85+.3)+.11*Math.cos(N*1.95-.6)+f0+S(t,-.06,.06),v0=Math.max(.65,Math.min(1.15,S0)),P0=S(t,.48,.68),I0=a0(Y,Z0+v0*.44,s0);for(let L0=0;L0<8;L0++){const B0=L0*2.39996+t()*.5,at=S(t,-.25,.8),O0=Math.cos(at),Z=a0(Math.cos(B0)*O0,Math.sin(at),Math.sin(B0)*O0),u0=I0.clone().add(a0(H0*S(t,-.24,.24)+wt*S(t,-.22,.28),S(t,-v0*.28,v0*.28),gt*S(t,-.24,.24)+R0*S(t,-.22,.28))),g0=S(t,.32,.42);oo(l,u0,Z,g0,g0*S(t,.72,.9),S(t,-1.2,1.2),g0*.12,S(t,.25,.5))}for(let L0=0;L0<18;L0++){const B0=L0*2.39996+t()*.45,at=S(t,-.1,.95),O0=Math.cos(at),Z=a0(Math.cos(B0)*O0,Math.sin(at),Math.sin(B0)*O0),u0=H0*Math.cos(B0)*.34,g0=gt*Math.cos(B0)*.34,N0=S(t,-.34,P0*.78),ot=S(t,.04,v0*.88),St=a0(Y+u0+wt*N0,Z0+ot,s0+g0+R0*N0),Lt=L0%4===0,Et=S(t,.28,.42);oo(l,St,Z,Et,Et*S(t,.68,.88),S(t,-1.3,1.3),Et*.14,Lt?S(t,1.05,1.45):S(t,.25,.65))}const W0=.44+.08*Math.sin(N*1.4+.9)+S(t,-.05,.06);for(let L0=0;L0<8;L0++){const B0=(L0+S(t,.05,.95))/8,at=-B0*W0,O0=l0(.38,.16,B0)+S(t,-.06,.08),Z=S(t,-.26,.26),u0=a0(Y+H0*Z+wt*O0,Z0+.12+at,s0+gt*Z+R0*O0),g0=a0(wt*S(t,.32,.78)+H0*S(t,-.42,.42),S(t,-.95,-.25),R0*S(t,.32,.78)+gt*S(t,-.42,.42)),N0=L0%4===1,ot=S(t,.28,.4);oo(l,u0,g0,ot,ot*S(t,.64,.84),S(t,-1.1,1.1),ot*.14,N0?S(t,1.05,1.45):S(t,.25,.62))}for(let L0=0;L0<4;L0++){const B0=(L0+.5)/4,at=a0(Y-wt*S(t,.18,.36)+H0*S(t,-.22,.22),Z0+.14-B0*.36,s0-R0*S(t,.18,.36)+gt*S(t,-.22,.22)),O0=a0(-wt*.55+H0*S(t,-.35,.35),S(t,-.75,.15),-R0*.55+gt*S(t,-.35,.35)),Z=L0===0,u0=S(t,.28,.38);oo(l,at,O0,u0,u0*.72,S(t,-1,1),u0*.12,Z?S(t,1.08,1.42):S(t,.25,.58))}}const rt=Le.binStoreDetails.front.shrub;Gn(c,n,l,t,[d0(rt.from,.48),d0(rt.to,.48)],rt.depth,rt.height,!1,0,.12,.34);const Wt=Le.binStoreDetails.front.planter,[$t,Q0]=d0(Wt.t,.375);p.shrub(a0($t,V0+.42,Q0),9.1,Wt.plantHeight,.42,1.24)}{const[d,v]=lo.barriers;Oc(e,o,d.pivot,d.restPost,0),d.bollard&&$c(e,o,d.bollard[0],d.bollard[1],.87),Oc(e,o,v.pivot,v.restPost,68);const[f,r]=bo.lantern.at;Hc(e,o,f,r,3.55,.05);{const Q0=bo.juanGrisMouth.planter,[A0,y0]=Q0.at,N=c0(A0,y0);p.climber(a0(A0,N+Q0.height-.12,y0),a0(A0-.15,N+1.05,y0-.1),a0(A0-.42,N+1.78,y0-.2),1.26);for(let Y=0;Y<14;Y++){const s0=Y/14,f0=a0(A0-s0*.45+S(t,-.18,.18),N+Q0.height+.18+s0*1.15,y0-s0*.2+S(t,-.12,.18)),S0=a0(S(t,-.6,.6),S(t,-.35,.75),S(t,.2,.9)),v0=Y%3===0,P0=S(t,.24,.36);oo(l,f0,S0,P0,P0*.72,S(t,-1.1,1.1),.04,v0?S(t,1.06,1.44):S(t,.26,.6))}}{ws(n,l,t,-118.4,-59.1,4.6,2.1,.2,.52,.16,5);const Q0=[[-121.3,-61.35],[-119.9,-62.28],[-118.4,-63.2],[-117.1,-64.15],[-116,-65.05]],[A0,y0]=bo.juanGrisMouth.plaque.face;for(let Y=0;Y+1<Q0.length;Y++){const s0=Q0[Y],f0=Q0[Y+1],S0=4;for(let v0=0;v0<S0;v0++){const P0=(v0+.5)/S0,I0=l0(s0[0],f0[0],P0)-A0*.14,W0=l0(s0[1],f0[1],P0)-y0*.14,L0=c0(I0,W0)+1.94;for(let B0=0;B0<10;B0++){const at=B0%3===0,O0=a0(I0+S(t,-.35,.35)+A0*S(t,-.25,.28),L0+S(t,-.22,.52),W0+S(t,-.35,.35)+y0*S(t,-.25,.28)),Z=a0(A0*S(t,-.2,.85)+S(t,-.4,.4),S(t,-.45,.85),y0*S(t,-.2,.85)+S(t,-.4,.4)),u0=S(t,.28,.42);oo(l,O0,Z,u0,u0*.74,S(t,-1.2,1.2),u0*.12,at?S(t,1.05,1.45):S(t,.24,.62))}}}const N=[[-122.4,-63.4,8.4],[-120.8,-64.4,7.6],[-119.2,-65.6,9.5],[-117.4,-67,8.9]];for(const[Y,s0,f0]of N)cs(s,a,l,t,Y,s0,f0,16);ws(n,l,t,-118.2,-66,4.9,2.2,.22,.56,.18,5),ws(n,l,t,-121.6,-63,4.3,1.9,.24,.58,.16,4)}const i=.195,u=.22;for(const Q0 of bo.planting){const[A0,y0]=Q0.at;Q0.kind==="bird_of_paradise"?Sa(a,l,t,A0,y0,Q0.scale,i):Q0.kind==="cycad"?z1(s,a,l,t,A0,y0,Q0.scale*.65,i):Q0.kind==="feathery_tree"?ws(n,l,t,A0,y0,5.4*Q0.scale,2.3*Q0.scale,.32,.68,.17,4,c0(A0,y0)+i):Q0.kind==="bougainvillea"&&p.shrub(a0(A0,c0(A0,y0)+u-.04,y0),A0,1.2*Q0.scale,.85*Q0.scale,1.28)}for(const Q0 of mr)M3(e,o,Q0);const[w,b]=lo.southRow.points,g=ee(w,[b[0]-w[0],b[1]-w[1]]),[m,y]=J(g,6.35,2.05);P3(e,o,m,y,-g.cx,-g.cz);const[M,P]=J(g,1.45,2.05);$c(e,o,M,P,.87);const[z,x]=fo.parterre.nwCorner.benchAt;S3(e,o,z,x,-.85,.52);const[k,E]=fo.parterre.nwCorner.signAt;k3(e,o,k,E,-.52,-.85);const[I,D]=Le.binYard.front,T=D[0]-I[0],A=D[1]-I[1],C=Math.hypot(T,A)||1,G=T/C,W=A/C,q=Le.frame.east,_=c0((I[0]+D[0])*.5,(I[1]+D[1])*.5)+.02,j=Le.binStoreDetails.containers,[F,B,U]=j.size;for(let Q0=0;Q0<j.count;Q0++){const A0=l0(j.from,j.to,Q0/Math.max(1,j.count-1)),y0=I[0]+G*A0+q[0]*j.inward,N=I[1]+W*A0+q[1]*j.inward;k1(e.yellowBin,e,o,y0,N,G,W,F,B,U,_)}{const Q0=o(e.base.ironBlack),A0=o(e.base.ceramicWhite),y0=Le.binStoreDetails.inside.lantern,N=-11.5+y0.fromNorthWall,[Y,s0]=He(N,-.14),[f0,S0]=He(N,-.14-y0.out),v0=Math.min(_+y0.y,_+2.35);ce(Q0,Y,s0,G,W,-.05,.05,-.02,.02,v0-.34,v0+.08),k0(Q0,a0(Y,v0,s0),a0(f0,v0,S0),.018,.016,6),k0(Q0,a0(Y,v0-.3,s0),a0(l0(Y,f0,.72),v0,l0(s0,S0,.72)),.013,.012,5),k0(Q0,a0(f0,v0,S0),a0(f0,v0+.08,S0),.04,.1,6),k0(A0,a0(f0,v0+.08,S0),a0(f0,v0+.32,S0),.1,.15,6),k0(Q0,a0(f0,v0+.32,S0),a0(f0,v0+.48,S0),.19,.02,6)}const t0=[-34.24,9.81],O=[-5.33,43.75],o0=Math.hypot(O[0]-t0[0],O[1]-t0[1])||1,i0=(O[0]-t0[0])/o0,z0=(O[1]-t0[1])/o0,h0=-z0,X0=i0,H0=(Q0,A0)=>[t0[0]+i0*Q0+h0*A0,t0[1]+z0*Q0+X0*A0];for(const Q0 of[17.4,19.3]){const[A0,y0]=H0(Q0,1.05);z3(e,o,A0,y0,h0,X0)}const[gt,wt]=H0(21.4,1);k1(e.disabledBlue,e,o,gt,wt,i0,z0,1.32,1.04,1.44);const[R0,d0]=H0(23.1,1);k1(e.yellowBin,e,o,R0,d0,i0,z0,1.32,1.04,1.44);const[V0,Z0,Mt]=Xn.containers.size,rt=Math.atan2(49.6-48.9,-6.6- -8),Wt=Math.cos(rt),$t=Math.sin(rt);for(const[Q0,A0]of Xn.containers.centres)k1(e.greyBin,e,o,Q0,A0,Wt,$t,V0,Z0,Mt);{const[Q0,A0]=_a,y0=c0(Q0,A0),N=o(e.blueBollard),Y=o(e.base.ironBlack);k0(Y,a0(Q0,y0-.14,A0),a0(Q0,y0+.04,A0),.155,.148,14),k0(N,a0(Q0,y0+.02,A0),a0(Q0,y0+.72,A0),.14,.14,14),k0(N,a0(Q0,y0+.72,A0),a0(Q0,y0+.78,A0),.14,.095,14)}}}function T3(e,o){const t=new go;t.name="X3";const n=m3(e),s=new Map;function a(c){let l=s.get(c);return l||(l=new Bt,s.set(c,l)),l}p3(n,a,o),f3(n,a),A3(n,a);for(const[c,l]of s){if(l.vertexCount===0)continue;const p=new Ht(l.build(),c);p.receiveShadow=!0,p.castShadow=c!==o&&c!==n.asphalt&&c!==n.asphaltStripe&&c!==n.disabledBlue&&c!==n.laneConcrete&&c!==n.gravel,p.name="X3-"+(c.name||"mesh"),t.add(p)}return t}function E3(e,o){const t=nt(2446),n=o(e.bark),s=o(At({key:"e1-garden",params:{side:qo},translucency:!0,surface:`PS pilotSurface(vec3 wp,vec2 uv,vec3 n){
      PS s=newPS();
      s.albedo=mix(vec3(.018,.068,.012),vec3(.16,.31,.035),vPSeed);
      if(vPSeed>1.)s.albedo=vec3(.73,.038,.185);
      s.trans=.32;s.rough=.64;return s;
    }`})),a=oa(t,.65,(f,r,i,u,w)=>k0(n,f,r,i,u,w),(f,r,i,u,w,b,g)=>{const m=new e0(-Math.sin(r),0,Math.cos(r)).multiplyScalar(u*.5),y=f.clone().add(new e0(Math.cos(r)*i,w-b,Math.sin(r)*i)),M=f.clone().lerp(y,.48);M.y+=b*.26,s.seed=g,s.quad(ge(f),ge(M.clone().add(m)),ge(y),ge(M.sub(m)))}),{pollardedTree:c,floweringShrub:l,lantern:p}=yn.furtherNorthLawn,h=Dt(c.s,c.o,oe+1.78);k0(n,Dt(c.s,c.o,oe),h,.21,.16,9);for(let f=0;f<7;f++){const r=Dt(c.s+.48*Math.cos(f*2.4),c.o+.46*Math.sin(f*2.4),oe+2.25+t()*.44);k0(n,h,r,.11,.064,8),a.shrub(r,f,.42,.21)}a.shrub(Dt(l.s,l.o,oe),l.s,l.height,l.radius,1.2);for(const f of[-1,1])a.climber(Dt(104.2+f*.83,-4.35,oe),Dt(104.2+f*.76,-4.38,1.43),Dt(104.2+f*1.63,-4.39,1.83),1.25);const d=o(e.ironGreen);k0(d,Dt(p.s,p.o,oe),Dt(p.s,p.o,p.height+oe),.048,.033,10),k0(d,Dt(p.s,p.o,p.height+oe),Dt(p.s,p.o,p.height+oe+.08),.09,.2,8),k0(o(e.ceramicWhite),Dt(p.s,p.o,p.height+oe+.08),Dt(p.s,p.o,p.height+oe+.35),.15,.21,8),k0(d,Dt(p.s,p.o,p.height+oe+.35),Dt(p.s,p.o,p.height+oe+.55),.26,.017,8);const v=o(e.timberGreen);for(const f of yn.candelabraCacti.items){const r=Dt(f.s,f.o,.88);k0(n,Dt(f.s,f.o,-.36),r,f.trunkRadius,f.trunkRadius*.68,9);for(let i=0;i<22;i++){const u=i*2.4,w=(.12+.32*t())*f.spread,b=f.s+Math.cos(u)*w,g=f.o+Math.sin(u)*w*.68,m=Dt(b,g,1.5+t()*.61),y=Dt(b,g,f.height-.9*t());k0(v,r,m,.105,.086,6),k0(v,m,y,.091,.045,6);const M=Dt(b+.19*Math.cos(u),g+.19*Math.sin(u),m.y+.35);k0(v,m,M,.071,.056,6),k0(v,M,Dt(b+.19*Math.cos(u),g+.19*Math.sin(u),y.y-.26),.055,.027,6)}}return a}function C3(e,o){const t=new go;t.name="E1";const n=new Map;function s(i){return n.has(i)||n.set(i,new Bt),n.get(i)}function a(i,u,w){const[b,g]=xe(i,u);return[b,w,g]}function c(i,u,w,b,g,m,y,M=y){Ze(s(i),[a(u,b,y),a(u,g,y),a(w,g,M),a(w,b,M)],0,m)}const l=s(o),p=[[vn,0],[vn+.5,-.012],[90.8,-.012],[93.1,oe-.014],[kn,oe-.014]];for(let i=1;i<p.length;i++){const[u,w]=p[i-1],[b,g]=p[i];l.quad(a(u,-6,0),a(u,-5,w),a(b,-5,g),a(b,-6,0)),l.quad(a(u,-5,w),a(u,2,w),a(b,2,g),a(b,-5,g)),l.quad(a(u,2,w),a(u,3,0),a(b,3,0),a(b,2,g))}c(e.stucco,97.58,108.64,.856,2.1,-.4,.002);const h=Br();c(h,vn,Bn,-.95,.95,-.4,0),c(h,Bn,Jn,Nn,.95,-.4,0,oe);for(const[i,u]of[Bn,Vs[1],Vs[0]].entries()){const w=[Vs[1],Vs[0],Jn][i],b=ln((u+w)/2,-.4);c(e.stucco,u,w,-.95,Nn,-.4,b-.032);const g=i===2?w:w-.085;c(h,u,g,-.95,Nn,b-.032,b),g<w&&c(e.junctionStone,g,w,-.95,Nn,b-.032,b)}c(h,Jn,96.6,-.95,.95,-.4,oe),c(h,94.6,96.6,-2,-.95,-.4,oe),c(h,96.6,kn,-.95,.95,-.4,oe),c(e.lawn,96.6,110.75,-4.8,-.95,-.4,oe);const d=ia.gardenWall;c(e.stucco,...an(d.s),-4.76,-4.54,-.4,oe+d.heightStart,oe+d.heightEnd),c(e.stucco,...an(d.s),-4.23,-4.07,-.4,oe+.15,oe+.38),c(e.stucco,vn,78.2,1.25,1.45,-.4,1.85),c(e.stucco,78.2,93,1.25,1.45,-.4,2.1,2.1+ln(93,.6));for(const i of[83.5,90]){c(e.timberDark,i-.47,i+.47,1.2,1.26,0,1.89);for(let u=0;u<8;u++)c(e.timber,i-.45+u*.114,i-.344+u*.114,1.18,1.21,.02,1.86)}for(let i=0;i<24;i++){const u=d.door.s-.575+i*.048,w=b=>Math.sqrt(Math.max(0,b*b-(u+.024-d.door.s)**2));c(e.painted,u,u+.048,-4.55,-4.46,oe,oe+1.58+w(.58)),Math.abs(u+.024-d.door.s)<.46&&c(e.timberDark,u,u+.047,-4.47,-4.44,oe,oe+1.49+w(.46))}const v=E3(e,s);for(const i of or.planters){const[u,w]=i.s;if(u<71||w>kn)continue;const[b,g]=[...i.o].sort((M,P)=>M-P),m=M=>Math.max(ln(M,b),ln(M,g),ln(M,.5))+i.height,y=[u,Bn,...Vs.slice().reverse(),w].filter(M=>M>=u&&M<=w);for(let M=1;M<y.length;M++){const P=y[M-1],z=y[M];c(e.painted,P,z,b,g,-.4,m(P),m(z));const x=Math.min(.055,(g-b)*.2);c(e.soil,P+.025,z-.025,b+x,g-x,-.38,m(P)+.006,m(z)+.006);const k=i.height>.3||i.id==="cervantes-alberto-corner-bed";k&&i.coping!=="brick"&&c(e.foliageCore,P+.008,z-.008,b+.074,g-.074,Math.min(m(P),m(z)),m(P)+.89,m(z)+.89);const E=Math.ceil((z-P)/.5);for(let I=0;I<E;I++){const D=(I+.5)/E,T=P+(z-P)*D,A=Dt(T,(b+g)/2,m(P)*(1-D)+m(z)*D);v.shrub(A,T,i.coping==="brick"?.36:k?1.16:.44,Math.min(.315,(g-b)*.4),k?0:1.25)}}i.coping==="brick"&&c(e.terracotta,u,w,b-.015,b+.135,m(u),m(u)+.038)}const f=ia.seatPillar;c(e.stucco,...an(f.s),-1.8,-.95,-.4,oe+f.seatHeight),c(e.stucco,...an(f.s),-1.8,-1.37,oe+f.seatHeight,oe+f.pillarHeight),c(e.stucco,118.56,119.29,-1.8,-1.37,oe+f.pillarHeight,oe+f.crestHeight),c(e.painted,119.4,119.426,-1.753,-1.412,oe+.54,oe+1.28),c(e.coping,119.426,119.431,-1.723,-1.442,oe+.57,oe+1.25),c(e.ceramicBlue,118.82,119.03,-1.37,-1.346,oe+1.15,oe+1.36);const r=ia.brickSteps;for(let i=0;i<r.risers;i++){const u=-.95-i*.28,w=oe+r.totalRise*(i+1)/r.risers;c(e.painted,...an(r.s),u-.28,u,-.4,w-.036);for(let b=0;b<6;b++){const g=r.s[0]+b*.126;c(e.terracotta,g,g+.124,u-.28,u+.015,w-.036,w)}}c(e.terracotta,...an(r.s),-2.18,-1.79,-.4,oe+r.totalRise);for(const[i,u]of n){const w=new Ht(u.build(),i);w.receiveShadow=!0,w.castShadow=i!==o,w.name="E1-"+i.name,t.add(w)}return t.add(T3(e,o)),t}function an(e){return[e[0],e[1]]}function I3({x0:e,x1:o,z0:t,z1:n}){const[s,a]=xe(71.7,-6),[c,l]=xe(123,-6),[p,h]=xe(123,3),[d,v]=xe(71.7,3),f=Math.min(n,to.z1),r=new Ss([[e,-n],[e,-t],[-118,-t],[c,-l],[s,-a],[d,-v],[p,-h],[-84,-34],[-84,-f],[o,-f],[o,-n]].map(([i,u])=>new De(i,u)));return new yi(r).rotateX(-Math.PI/2)}function D3(e){const o=new go;o.name="D2";const t=At({key:"dali-asphalt",surface:`
PS pilotSurface(vec3 wp,vec2 uv,vec3 n){
  PS s=newPS();
  float grit=vnoise2(wp.xz*195.);
  float cloud=fbm2(wp.xz*1.9);
  float tar=vnoise2(wp.xz*33.);
  float wear=smoothstep(.32,.77,cloud+.22*(tar-.5));
  float line=abs(mod(uv.x-2.+1.24,2.48)-1.24);
  float ink=min(max(line-.035,max(2.12-uv.y,uv.y-6.4)),
                max(line-.22,abs(uv.y-2.12)-.04));
  float paint=(1.-smoothstep(-.012,.02,ink))*step(1.75,uv.x)*step(uv.x,44.42);
  s.albedo=mix(vec3(.123,.127,.134),vec3(.245,.235,.216),wear);
  s.albedo=mix(s.albedo,vec3(.73,.72,.68),paint*smoothstep(.15,.54,tar));
  s.albedo*=.68+.55*grit+.12*tar;
  s.rough=.93;
  s.height=.002*grit+.001*tar;
  return s;
}`}),n=new Map;function s(g){return n.has(g)||n.set(g,new Bt),n.get(g)}function a(g,m,y=zs(g)){const[M,P]=Xs(g,m);return[M,y,P]}const c=[[-70,2],[-2,2],[...Ms(...xe(2,-1.03))],[...Ms(...xe(2,1.03))],[2,6.49],[44,6.49],[...Ms(...es(0,-1))],[...Ms(...es(0,1))],[...Ms(...es(0,3.6))],[51,2],[105,2]];for(let g=1;g<c.length;g++){const[m,y]=c[g-1],[M,P]=c[g];s(t).quadUV(a(m,-2.4),a(M,-2.4),a(M,P),a(m,y),[m,-2.4],[M,-2.4],[M,P],[m,y]),s(e.stucco).quad(a(m,y),a(M,P),a(M,P,0),a(m,y,0))}function l(g,m,y,M,P,z,x){const[k,E]=Xs((m+y)/2,(M+P)/2);s(g).obox(k,E,N1.ax,N1.az,y-m,P-M,z,x)}for(let g=-70;g<105;g++){const m=zs(g);l(e.painted,g,g+1,-2.46,-2.19,0,m+.12),l(e.stucco,g,g+1,-2.65,-2.4,m+.1,m+.42),l(e.foliageCore,g,g+1,-3.8,-2.36+.035*Math.sin(g*2),m+.4,m+1.96+.05*Math.sin(g))}const p=nt(2269),h=new tc(new _o(1,1),e.foliageCore,352),d=new Mi;for(let g=0;g<16;g++){const m=-64+g*11+p()*3,y=6+p()*5;l(e.bark,m-.17,m+.17,-5.78,-5.44,0,y);for(let M=0;M<22;M++){const P=M*2.4,[z,x]=Xs(m+Math.min(2.4,M*.23)*Math.sin(P),-5.6+Math.min(2.4,M*.23)*Math.cos(P));d.position.set(z,y-1.6+p()*3.6,x),d.scale.set(1.1+p(),1.35+p()*1.7,1.1+p()),d.rotation.set(.22*p(),P,.33*p()),d.updateMatrix(),h.setMatrixAt(g*22+M,d.matrix)}}h.name="D2-west-screen",h.castShadow=h.receiveShadow=!0,o.add(h);for(const[g,m]of[[-160,-24],[50,180]])s(e.lawn).quad(a(g,-35,-.12),a(m,-35,-.12),a(m,48,-.12),a(g,48,-.12));for(const[g,m]of[[-70,-2],[51,105]])s(e.lawn).quad(a(g,2),a(m,2),a(m,6.5),a(g,6.5));for(const g of[-69,103])l(e.lawn,g-1,g+1,2,14,0,.78),l(e.foliageCore,g-1,g+1,2,14,.79,2.55);for(let g=2;g<44;g++){const m=zs(g);if(l(e.painted,g,g+1,6.46,6.58,0,m+.1),g>=3&&g<40){const y=M=>zs(M)-.23*$e((35.5-M)/16,0,1);Ze(s(e.lawn),[a(g,6.58,m+.04),a(g+1,6.58,zs(g+1)+.04),a(g+1,9.1,y(g+1)),a(g,9.1,y(g))],0,0)}}for(const[g,m]of[[-186.42,86.57],[-178.4,102.68],[-173.2,113.1]]){const[y]=Ms(g,m),M=6.78,P=zs(y);l(e.stucco,y-.14,y+.14,M-.14,M+.14,P-.04,P+.052);const z=(x,k,E,I)=>l(x,y-k,y+k,M-k,M+k,P+E,P+I);z(e.ironBlack,.1,0,.29),z(e.ironBlack,.049,.27,2.65),z(e.ironBlack,.17,2.65,2.72),z(e.lanternPane,.135,2.72,3.09);for(const x of[-.14,.14])for(const k of[-.14,.14])l(e.ironBlack,y+x-.013,y+x+.013,M+k-.013,M+k+.013,P+2.72,P+3.09);z(e.ironBlack,.2,3.09,3.15),z(e.ironBlack,.13,3.15,3.2)}for(const g of[-1,1]){const m=(k,E,I)=>{const[D,T]=xe(k,E*g);return[D,I,T]},y=g<0?-2:2,M=m(2,1.08,.87),P=m(6.4,1.1,.94),z=a(y,6.49,.89),x=a(y,2,.87);if(g>0){const k=m(6.4,2.22,.938);Ze(s(e.lawn),[M,z,k,P],0,0)}else Ze(s(e.lawn),[x,M,P,z],0,0)}const[v,f]=ms,r=s(_r());function i(g,m,y=xr(g,m)){const[M,P]=es(g,m);return[M,y,P]}const u=s(e.painted),w=s(Rr()),b=[1,1.07,1.14,1.21,1.28,1.35,1.42,1.49,1.56,3.6,5.3];for(let g=1;g<b.length;g++){const m=b[g-1],y=b[g],M=V1(m),P=V1(y);if(r.quadUV(i(M,m),i(P,y),i(f,y),i(f,m),[M,m],[P,y],[f,y],[f,m]),y<=3.6){const z=(x,k)=>i(x,k,.88-.001*x);w.quad(z(Cn,m),z(Cn,y),z(P,y),g===1?z(P,y):z(M,m))}for(const[z,x]of[[M-.1,P-.1],[f,f]]){const k=(E,I)=>i(E,I,.93);u.quad(k(z,m),k(x,y),k(x+.1,y),k(z+.1,m)),u.quad(i(z,m,0),i(x,y,0),k(x,y),k(z,m)),u.quad(k(z+.1,m),k(x+.1,y),i(x+.1,y,0),i(z+.1,m,0)),g===1&&u.quad(i(z,m,0),k(z,m),k(z+.1,m),i(z+.1,m,0)),g===b.length-1&&u.quad(k(x,y),i(x,y,0),i(x+.1,y,0),k(x+.1,y))}}Ze(s(e.lawn),[i(0,5.3,.41),i(0,10,.41),i(2.9,10,.41),i(2.9,5.3,.41)],0,0),Ze(s(e.lawn),[i(0,3.6,.83),i(0,5.3,.83),i(v-.1,5.3,.83),i(v-.1,3.6,.83)],0,0),s(e.stucco).quad(i(v,5.3),i(v,5.3,0),i(f,5.3,0),i(f,5.3)),w.quad(i(0,3.6,.88),i(0,3.6,0),i(v-.1,3.6,0),i(v-.1,3.6,.88)),w.quad(i(0,1,0),i(0,3.6,0),i(0,3.6,.88),i(0,1,.88));for(const[g,m]of n){const y=new Ht(m.build(),g);y.name="D2-"+g.name,y.receiveShadow=!0,y.castShadow=g!==t&&m!==r,o.add(y)}return o}function q3(e,o,t,n){const s=e.outline,a=s.length;function c(g,m){return s.map(([y,M],P)=>{const z=s[(P+a-1)%a],x=s[(P+1)%a],[k,E]=ds(y-g*Math.sign(x[1]-z[1]),M+g*Math.sign(x[0]-z[0]));return[k,m,E]})}const l=e.height,p=e.wall,h=l-.052,d=c(.012,0),v=c(.012,l-.04),f=c(0,l-.04),r=c(0,l),i=c(p,l),u=c(p,h);function w(g,m,y){for(let M=0;M<a;M++){const P=(M+1)%a;g.quad(m[M],y[M],y[P],m[P])}}w(o,d,v),w(t,v,f),w(t,f,r),w(t,r,i),w(o,i,u);function b(g,m,y){const M=m.map(P=>g.vertex(P,[0,y,0],P[0],P[2]));for(const[P,z,x]of i1.triangulateShape(m.map(([k,,E])=>new De(k,E)),[]))g.tri(M[P],M[y>0?x:z],M[y>0?z:x])}return b(n,u,1),b(o,d,-1),h}function _3(e,o,t,n){const{width:s,bottom:a,height:c,projection:l,bars:p,mid:h,frame:d}=e;function v(u,w,b,g,m,y,M){const P=(z,x)=>{const[k,E]=J(d,h+z,-x);return[k,M,E]};Ze(u,[P(w,m),P(w,g),P(b,g),P(b,m)],M-y)}const f=s/2,r=l,i=a+c;v(n,-f-.07,f+.07,0,r+.035,a-.055,a),v(o,-f,f,0,.038,a,i);for(const u of[-f,0,f])v(o,u-.025,u+.025,.038,.073,a,i);for(let u=a+.045;u<i-.05;u+=.088)for(const w of[-1,1]){const b=w*f/2;v(o,b-f/2+.028,b+f/2-.028,.038,.06,u,u+.078)}for(let u=0;u<p;u++){const w=-f+u*s/(p-1);v(t,w-.012,w+.012,r-.012,r+.012,a,i)}for(const u of[-1,1]){const w=u*f;v(t,w-.012,w+.012,r/2-.012,r/2+.012,a,i);for(const b of[a+.04,a+.48,i-.1])v(t,w-.016,w+.016,.065,r-.012,b,b+.03)}for(const u of[a+.04,a+.48,i-.1])v(t,-f-.025,f+.025,r+.012,r+.04,u,u+.03)}function G3(e,o){const t=new go;t.name="MP2";const n=new Map;function s(d){return n.has(d)||n.set(d,new Bt),n.get(d)}const a=new Bt,c=s("bark");function l(d,v,f,r,i,u,w){const b=new e0(Math.cos(v),0,Math.sin(v)),g=new e0(-b.z,0,b.x);a.seed=w;const m=(y,M)=>ge(d.clone().addScaledVector(b,f*y).addScaledVector(g,r*M).add(new e0(0,i*y-u*y*y-.26*r*Math.abs(M),0)));for(const y of[-1,1])a.quad(m(0,0),m(.48,0),m(.48,y),m(0,y*.03)),a.quad(m(.48,0),m(1,0),m(1,y*.035),m(.48,y))}for(const d of o2){const v=q3(d,s("stucco"),s("coping"),s("soilMound")),f=d.planting;for(let r=0,i=f.along[0];i<=f.along[1]+1e-6;i+=f.spacing,r++){const u=nt(Ls(d.id+"-"+r)),[w,b]=ds(i,f.across),g=new e0(w,v-.009,b);if(f.kind==="mixed"&&r%2)for(let m=0;m<30;m++)l(g,m*2.4,.09+.16*u(),.012+.015*u(),.34+.37*u(),.075+.22*u(),.35+.35*u());else{const m=oa(u,o,(M,P,z,x,k)=>k0(c,M,P,z,x,k),l),y=f.scale*(d.id==="south-lane-right-far-bed"&&r===0?.42:.68);m.shrub(g,u()*6.28,f.scale*f.heightScale*(.93+.16*u()),y)}}}for(const d of gr)_3(d,s("timberDark"),s("ironBlack"),s("terracotta"));const p=At({key:"MP2-leaf",translucency:!0,surface:`
 PS pilotSurface(vec3 wp,vec2 uv,vec3 wn){
   PS s=newPS();
   float tone=clamp(vPSeed+.17*vnoise(wp*42.),0.,1.);
   s.albedo=mix(vec3(.025,.082,.016),vec3(.27,.405,.062),tone);
   s.trans=.55; s.rough=.67;
   return s;
 }`});p.side=qo;function h(d,v,f){const r=new Ht(v.build(),f);r.name="MP2-"+d,r.castShadow=r.receiveShadow=!0,t.add(r)}h("leaves",a,p);for(const[d,v]of n)h(d,v,e[d]);return t.userData.dispose=()=>{t.removeFromParent();for(const d of t.children)d instanceof Ht&&d.geometry.dispose();p.dispose()},t}const Ua=.026,Hr=46,Es=Hr*Ua/2;function R3(e,o){const t=document.createElement("canvas");t.width=1536,t.height=192;const n=t.getContext("2d");n.fillStyle="#151814",n.fillRect(0,0,1536,192),n.fillStyle="#fff4db",n.textAlign="center",n.font="156px serif";const s=new K1(t);s.colorSpace=ec;const a=$1(s,new xt(.95,.94,.89),"W1-letters"),c=[],l=[],p=[];let h=13.21,d=0;for(const r of"CALLE DE MIGUEL"){if(r===" "){h-=.09;continue}n.fillText(r,(d+.5)*116,149,88),o("ironBlack",h-.04,h+.04,.97,.991,1.976,2.15);for(const[u,w]of[[0,1],[1,1],[0,0],[1,0]])c.push(...ge(Dt(h+(.5-u)*.079,.968,2.063+(w-.5)*.167))),l.push((d+u)*116/1536,w);const i=d*4;p.push(i,i+2,i+1,i+2,i+3,i+1),h-=.085,d++}const v=new Lo;v.setAttribute("position",new be(c,3)),v.setAttribute("uv",new be(l,2)),v.setAttribute("aSeed",new be(new Array(c.length/3).fill(0),1)),v.setIndex(p),v.computeVertexNormals(),a.side=qo;const f=new Ht(v,a);f.name="W1-sign",f.receiveShadow=!0,e.add(f)}function W3(e,o,t,n){const s=t("ironBlack"),a=t("ironGreen");function c(h,d,v,f){const r=f/2;o("lanternPane",h-r*.82,h+r*.82,d-r*.82,d+r*.82,v,v+f*1.32);for(const u of[-1,1])for(const w of[-1,1]){const b=Dt(h+u*r*.78,d+w*r*.78,v),g=Dt(h+u*r,d+w*r,v+f*1.35);k0(s,b,g,.01),k0(s,g,Dt(h,d,v+f*1.87),.018)}o("ironBlack",h-r*.86,h+r*.86,d-r*.86,d+r*.86,v-.014,v+.014),o("ironBlack",h-r*1.15,h+r*1.15,d-r*1.15,d+r*1.15,v+f*1.31,v+f*1.36);const i=(u,w,b)=>ge(Dt(h+(u===0||u===3?-w:w),d+(u<2?-w:w),v+f*b));for(let u=0;u<4;u++){const w=(u+1)%4;s.quad(i(w,r*1.15,1.36),i(u,r*1.15,1.36),i(u,.018,1.86),i(w,.018,1.86))}k0(s,Dt(h,d,v+f*1.72),Dt(h,d,v+f*2.07),.035,.012)}function l(h,d,v,f,r){const i=h-v/2,u=h+v/2;o("painted",i-.055,u+.055,d-.19,d+.08,f-.19,f),o("terracotta",i-.05,u+.05,d-.205,d+.12,f,f+.032),o("painted",i-.07,u+.07,d-.18,d+.08,r,r+.085),o("painted",i-.105,u+.105,d-.21,d+.04,r+.085,r+.14);const w=Math.round(v/.109);for(let b=0;b<=w;b++){const g=i+b*v/w;o("ironGreen",g-.009,g+.009,d-.169,d-.15,f+.03,r)}for(const b of[f+.08,f+.48,f+.56,r-.55,r-.47,r-.04]){o("ironGreen",i-.012,u+.012,d-.178,d-.153,b,b+.021);for(const g of[i,u])o("ironGreen",g-.011,g+.011,d-.16,d+.06,b,b+.021)}}n.forEach(({s:h,face:d,width:v,sill:f,head:r},i)=>{if(i)for(const w of[-1,1]){const b=h+w*v*.25;o("timberBench",b-v*.245,b+v*.245,d+.077,d+.122,f,r);for(const g of[-1,1]){const m=b+g*(v*.25-.032);o("timberDark",m-.029,m+.029,d+.047,d+.079,f,r)}for(let g=f+.09;g<r-.05;g+=.055)o("timberDark",b-v*.25+.061,b+v*.25-.061,d+.064,d+.08,g,g+.043)}if(!i){o("timberBench",h-.405,h+.405,d+.092,d+.122,f,r),o("timber",h-.322,h+.322,d+.07,d+.092,f+.092,r-.1),o("timberBench",h-.295,h+.295,d+.062,d+.07,f+.123,r-.128);for(const b of[-1,1]){const g=h+b*.37;o("timberDark",g-.036,g+.036,d+.035,d+.1,f,r)}for(let b=0;b<48;b++){const g=h-.48+b*.02;o("painted",g,g+.02,d-.064,d+.014,f-.15-.045*Math.sin(Math.PI*(b%12)/12),f)}o("terracotta",h-.5,h+.5,d-.052,d+.119,f-.044,f+.011);for(const b of[-1,1]){const g=h+b*(v/2+.055);o("painted",g-.055,g+.055,d-.047,d+.02,f-.14,r+.043)}const w=[[h-Es,r]];for(let b=0;b<Hr;b++){const g=b*Ua-Es,m=h+((b+1)*Ua-Es),y=2.59+.122*Math.cos(5.1*g);w.push([h+g,y],[m,y]),o("painted",h+g,m,.804,1.32,y-.006,y+.065),o("coping",h+g,m,.846,.99,y-.043,y-.005)}w.push([h+Es,r]),Na(t("stucco"),Ys,.985,1.26,w);return}o("stucco",h-v/2,h+v/2,d,d+.047,f,f+.49),o("stucco",h-v/2,h+v/2,d,d+.047,r-.23,r),o("terracotta",h-v/2,h+v/2,d-.02,d+.06,f+.49,f+.515),o("stucco",h-v/2-.035,h+v/2+.035,d-.148,d+.005,0,f-.19),o("painted",h-v/2-.05,h+v/2+.05,d-.175,d-.14,0,.756),l(h,d,v,f,r),o("timberDark",h-.48,h+.48,d-.011,d+.025,4.18,5.54),l(h,d,.96,4.18,5.54);const u=h+.99;o("ironBlack",u-.05,u+.05,d-.045,d+.02,2.42,2.86),k0(s,Dt(u,d,2.56),Dt(u,d-.45,2.56),.017);for(let w=0;w<22;w++){const b=g=>Dt(u,d-.22+.17*Math.cos(g),2.44+.12*Math.sin(g));k0(s,b(w*.237),b((w+1)*.237),.008)}for(const w of[.093,.303]){const b=g=>Dt(u,d-w+.072*Math.cos(g)*(1-g/10),2.485+.067*Math.sin(g)*(1-g/10));for(let g=0;g<20;g++)k0(s,b(.3*g),b(.3*(g+1)),.006)}c(u,d-.44,2.565,.225)}),R3(e,o);for(const[h,d,v]of[[15.42,19.72,1.13],[19.72,25.65,.97]]){o("painted",h,d,v-.032,v,3.52,3.6),o("stucco",h,d,v-.12,1.93,6.23,6.36),o("coping",h,d,v-.19,v-.12,6.29,6.36);const f=Math.ceil((d-h)/.166);for(let r=0;r<f;r++){const i=h+(r+.5)*(d-h)/f;k0(t("roof"),Dt(i,v-.2,6.39),Dt(i,1.95,6.54),.083,.071,10)}}k0(t("painted"),Dt(19.63,1.046,.59),Dt(19.63,1.046,6.28),.044);for(const h of[.84,3.48,5.92])o("ironGreen",19.6,19.66,1.05,1.15,h,h+.029),k0(a,Dt(19.63,1.046,h),Dt(19.63,1.046,h+.029),.05,.05,10);for(let h=0;h<30;h++){const d=-1.93+h*.031,v=2.02+.14*Math.sin(h*Math.PI/30);o("stucco",8.84,9.16,d,d+.031,1.97,v),o("painted",8.8,9.2,d,d+.031,v-.01,v+.042)}o("painted",9.15,9.39,-1.66,-1.3,1.27,1.73),o("ironGreen",9.16,9.395,-1.665,-1.295,1.73,1.86),o("ironBlack",9.395,9.4,-1.625,-1.335,1.738,1.811),o("ironGreen",9.16,9.44,-1.68,-1.28,1.856,1.89),k0(a,Dt(9.58,-1.88,1.05),Dt(9.58,-1.88,3.58),.057,.034,10),k0(a,Dt(9.58,-1.88,1.05),Dt(9.58,-1.88,1.37),.14,.07,10),c(9.58,-1.88,3.57,.29);for(let h=0;h<=30;h++){const d=-.905+h*.0314;o("steel",10.046,10.152,d,d+.006,.577,.581)}for(let h=0;h<3;h++)for(let d=0;d<2;d++)o("ironBlack",10.11+h*.06,10.14+h*.06,-1.26+.11*d,-1.17+.11*d,.578,.581);function p(h,d,v,f,r,i){const u=(g,m)=>ge(Dt(g,m,un(g)+i)),w=[u(d,f),u(d,r),u(v,r),u(v,f)];t(h).quad(w[0],w[1],w[2],w[3]);const b=i<=.005?i+.001:i-.0049;for(let g=0;g<4;g++){const m=w[g],y=w[(g+1)%4];t(h).quad([m[0],m[1]-b,m[2]],[y[0],y[1]-b,y[2]],y,m)}}p("ironBlack",8.51,8.89,-.514,-.124,.003),p("pot",8.52,8.88,-.503,-.137,.005);for(let h=0;h<19;h++)p("terracotta",8.535+.018*h,8.539+.018*h,-.49,-.15,.006);p("ironBlack",8.69,8.71,-.33,-.31,.008);for(const[h,d,v,f]of[[13.35,.36,.41,.41],[28.24,.36,.308,.51],[28.6,.36,.308,.51],[29.14,.36,.19,.36]]){const r=d-f/2,i=d+f/2,u=h-v/2,w=h+v/2;if(p("ironBlack",u,w,r,i,.003),p(h<15?"coping":"ironGreen",u+.012,w-.012,r+.012,i-.012,.005),h>15){for(let b=r+.025;b<i-.018;b+=.016)p("ironBlack",u+.018,w-.018,b,b+.005,.0065);if(h<29)for(let b=u+.025;b<w-.018;b+=.022)p("ironBlack",b,b+.004,r+.018,i-.018,.0075);for(const b of[-.019,.019])p("ironBlack",h-.01,h+.01,d+b-.015,d+b+.015,.009)}else p("ironBlack",h-.013,h+.013,d-.011,d+.011,.007)}}const Yc=[{s:14.25,face:.99,width:.84,sill:1.42,head:2.46},{s:17.48,face:1.13,width:1.33,sill:1.13,head:2.86},{s:22.83,face:.97,width:1.18,sill:1.13,head:2.86}];function L3(e,o){const t=new go;t.name="W1";const n=new Map;function s(i){return n.has(i)||n.set(i,new Bt),n.get(i)}const a=(i,u,w)=>{const[b,g]=i===Q1?nc(u):xe(i,u);return[b,w,g]},c=(i,u,w,b,g,m,y)=>{if(i==="coping"){Ze(s(i),[a(u,b,y),a(u,g,y),a(w,g,y),a(w,b,y)],y-m);return}const[M,P]=xe((u+w)/2,(b+g)/2);m>0&&s(i).quad(a(u,b,m),a(w,b,m),a(w,g,m),a(u,g,m)),s(i).obox(M,P,Ys.ax,Ys.az,w-u,g-b,m,y)};function l(i,u,w,b=!0){const g=new Ht(u.build(),w);g.name=i,g.receiveShadow=!0,g.castShadow=b,t.add(g)}const p=new Bt;for(let i=1;i<Mn.length;i++){const[u,w]=Mn[i-1],[b,g]=Mn[i],m=i===4?1.12:1.03;p.quad(a(u,-m,w),a(u,m,w),a(b,m,g),a(b,-m,g));for(const y of[-1,1]){if(y<0&&u===10.1)continue;const M=m*y,P=[a(u,M,0),a(b,M,0),a(b,M,g),a(u,M,w)];y<0&&P.reverse(),s("stucco").quad(P[0],P[1],P[2],P[3])}}const h=s("stucco");p.quad(a(10.1,-1.5,.57),a(10.1,-1.03,.57),a(11.5,-1.03,.57),a(11.5,-1.5,.57)),h.quad(a(11.5,-1.5,0),a(10.1,-1.5,0),a(10.1,-1.5,.57),a(11.5,-1.5,.57));function d(i,u,w,b){h.quad(a(i,u,0),a(i,w,0),a(i,w,b),a(i,u,b))}d(2,-1.03,1.03,.85),d(11.5,-1.12,-1.5,.57),d(11.5,1.03,1.12,.57),l("W1-paving",p,o,!1),c("stucco",6.4,10.09,1,1.1,0,.98),c("lawn",6.4,9.99,1.1,2.22,0,.938),c("painted",9.99,10.09,1.1,2.22,0,.98),c("stucco",6.4,9.12,-2.38,-1.01,0,1.05),c("stucco",9.12,10.1,-1.11,-1.01,0,1.055),c("stucco",10,10.1,-2.38,-1.11,0,1.055),c("lawn",9.12,10,-2.38,-1.11,0,1.018),c("coping",9.4,9.76,-2.06,-1.7,1.014,1.054),c("stucco",6.4,9.12,-2.38,-1.01,1.05,1.38),c("soil",6.46,9.04,-2.32,-1.09,1.38,1.391),c("stucco",8.84,9.16,-1.93,-1.01,1.38,1.98),c("stucco",9.12,9.16,-1.93,-1.11,1.017,1.38);for(const i of[-1,1]){const u=i<0?-1.08:.99,w=u+.09,b=s("painted"),g=un(2)+.023,m=un(6.4)+.023;b.quad(a(2,u,g),a(2,w,g),a(6.4,w,m),a(6.4,u,m));for(const[y,M,P]of[[2,6.4,w],[6.4,2,u]])b.quad(a(y,P,0),a(M,P,0),a(M,P,un(M)+.023),a(y,P,un(y)+.023));b.quad(a(2,u,0),a(2,w,0),a(2,w,g),a(2,u,g)),b.quad(a(6.4,w,0),a(6.4,u,0),a(6.4,u,m),a(6.4,w,m))}c("ironBlack",10.045,10.155,-.91,.045,.565,.578),c("terracotta",10.102,10.29,-1.28,-1.04,.53,.578),c("stucco",11.5,13.5,-2.11,-1.89,0,2.3),c("stucco",11.5,11.7,-3.12,-2.11,0,2.3);const v=(i,u,w,b)=>({left:xe(i,u),right:xe(i,w),base:0,top:b});c1(s("painted"),[v(11.5,-.99,-.91,.707),v(24.95,-.99,-.91,.707),v(25.78,-.878,-.758,.8)]),c1(s("soil"),[v(11.5,-1.9,-.94,.69),v(24.95,-1.9,-.94,.69),v(25.78,-1.9,-.82,.69),v(29.65,-1.9,-.82,.69)]),c("painted",11.49,11.6,-1.89,-.99,0,.707),c("coping",11.46,11.76,-3.15,-1.855,2.3,2.35),c("coping",11.76,13.5,-2.14,-1.855,2.3,2.35),c("coping",11.49,11.75,.96,3.31,2.49,2.535),c("coping",11.75,13.652,.96,1.29,2.49,2.535),c("coping",14.848,15.42,.96,1.29,2.49,2.535);function f(i,u,w,b){const{s:g,face:m,width:y,sill:M,head:P}=Yc[i],z=g-y/2,x=g+y/2,k=i===0?1.26:1.91;i===0?Na(s("stucco"),Ys,m,k,[[u,0],[w,0],[w,b],[g+Es,b],[g+Es,P],[x,P],[x,M],[z,M],[z,P],[g-Es,P],[g-Es,b],[u,b]]):Na(s("stucco"),Ys,m,k,[[u,0],[w,0],[w,b],[u,b]],[[[z,M],[x,M],[x,P],[z,P]]]),c("timberDark",z,x,m+.12,m+.18,M,P),i&&c("painted",u,w,m-.05,m,0,.81)}f(0,11.52,15.42,2.49),f(1,15.42,19.72,6.26),f(2,19.72,25.65,6.26),c("stucco",11.52,11.72,1.26,3.28,0,2.49);const r=new Ht(new yo(.48,1.05,As.soil,20),e.soilMound);r.name="W1-Musa-bed",r.position.set(As.x,As.soil/2,As.z),r.receiveShadow=!0,t.add(r),W3(t,c,s,Yc),t.userData.dispose=()=>{t.removeFromParent(),t.traverse(i=>{var u;i instanceof Ht&&(i.geometry.dispose(),(i.name.startsWith("banana-")||i.name==="W1-sign")&&((u=i.material.map)==null||u.dispose(),i.material.dispose()))})};for(const[i,u]of n)l("W1-"+i,u,e[i]);return t}const Fs=.051;function j3(e){const o=new go;o.name="Eva-steps",o.position.set(Po.ox,0,Po.oz),o.rotation.y=Math.atan2(-Po.az,Po.ax);const t=new Bt,n=new Bt,[s,a]=ne.across;ne.risers.forEach((p,h)=>{const d=ne.risers[h+1]??ne.end,v=.5*(h+1)/ne.risers.length,f=v-Fs;t.box(p,0,s,d,f,a),n.box(p,f,s,p+Fs,v,a),n.quad([p+Fs,f,s],[p+Fs,v,s],[d,v,s],[d,f,s]),n.quad([d,f,a],[d,v,a],[p+Fs,v,a],[p+Fs,f,a]),n.quad([d,f,s],[d,v,s],[d,v,a],[d,f,a])});function c(p,h,d){const v=(u,w)=>t.vertex([u,w,p],[0,0,d],u,w),f=v(0,0),r=v(h,0),i=v(h,.5*h/ne.end);t.tri(f,d>0?r:i,d>0?i:r)}c(-.64,ne.end,-1),c(s,ne.risers[0],1);for(const[p,h]of[[-1.05,-.64],[a,1.05]])t.quad([ne.end,0,p],[ne.end,0,h],[ne.end,.5,h],[ne.end,.5,p]);const l=At({key:"eva-stone",surface:`
PS pilotSurface(vec3 wp,vec2 uv,vec3 n){
  PS s=newPS();
  float grit=vnoise2(uv*180.);
  float patchy=fbm2(uv*18.);
  float chips=smoothstep(.57,.8,vnoise2(uv*64.)+.12*grit);
  s.albedo=mix(vec3(.105,.098,.083),vec3(.50,.464,.39),patchy)*(.65+.54*grit);
  s.albedo*=1.-.46*chips;
  s.height=.003*patchy+.001*grit-.003*chips;
  s.rough=.92;
  return s;
}`});for(const p of[new Ht(t.build(),e.painted),new Ht(n.build(),l)])p.name=p.material===l?"Eva-stone":"Eva-risers",p.castShadow=p.receiveShadow=!0,o.add(p);return o}const Y1=Ca.regions.filter(e=>e.kind==="lawn").map(e=>e.ring),F3="elena-south-lawn-west-wall",Bs=(e,o)=>ee(e,[o[0]-e[0],o[1]-e[1]]),_1=(e,o)=>Math.hypot(o[0]-e[0],o[1]-e[1]);function bs(e){return(o,t,n,s,a,c,l)=>{const[p,h]=J(e,(t+n)/2,(s+a)/2);o.obox(p,h,e.ax,e.az,Math.abs(n-t),Math.abs(a-s),c,l)}}function ka(e,o,t,n){for(let s=1;s<o.length;s++){const a=o[s-1],c=o[s];bs(Bs(a,c))(e,-.012,_1(a,c)+.012,-t/2,t/2,0,n)}}function Pa(e,o,t,n,s=!1,a=!1,c){const l=t/2,p=Math.min(.02,l*.68),h=o.map(([r,i])=>new De(r,i)),d=[],v=(r,i,u=0)=>{const w=[];c!==void 0&&(u=Math.max(u,c-n));const b=(g,m,y,M)=>w.push(e.vertex([r.x-i.y*g,m>0?m+u:0,r.y+i.x*g],[-i.y*y,M,i.x*y],g,m));b(-l,0,-1,0);for(const g of[-1,1])for(let m=0;m<=5;m++){const y=(g<0?m:5-m)*Math.PI/10;b(g*(l-p+p*Math.cos(y)),n-p+p*Math.sin(y),g*Math.cos(y),Math.sin(y))}b(l,0,1,0),d.push(w)},f=h.length;h.forEach((r,i)=>{const u=r.clone().sub(h[(i+f-1)%f]).normalize(),w=h[(i+1)%f].clone().sub(r).normalize();if(!s&&(i===0||i===f-1)){if(v(r,i===0?w:u,a&&i===0?Kt:0),a&&i===0){const M=bt(Ft,r.x,r.y)[0],P=w.x*Ft.ax+w.y*Ft.az;v(r.clone().addScaledVector(w,(eo-M)/P),w,Kt)}return}const b=Math.atan2(u.cross(w),u.dot(w));if(Math.abs(b)<.001){v(r,w);return}const g=l+.006,m=r.clone().addScaledVector(u,-g*Math.tan(Math.abs(b)/2)),y=m.clone().addScaledVector(new De(-u.y,u.x),Math.sign(b)*g);for(let M=0;M<=10;M++){const P=b*M/10,z=m.clone().rotateAround(y,P),x=a&&i===1?Kt*bt(Ft,z.x,z.y)[0]/eo:0;v(z,new De(Math.cos(u.angle()+P),Math.sin(u.angle()+P)),x)}}),s&&d.push(d[0]);for(let r=1;r<d.length;r++){const i=d[r-1],u=d[r];for(let w=1;w<i.length;w++)e.tri(i[w-1],i[w],u[w]),e.tri(i[w-1],u[w],u[w-1])}if(!s)for(const r of[d[0].slice().reverse(),d[d.length-1]]){const i=r.map(b=>e.pos.slice(b*3,b*3+3)),u=new e0().subVectors(new e0(...i[1]),new e0(...i[0])).cross(new e0().subVectors(new e0(...i[i.length-1]),new e0(...i[0]))).normalize(),w=i.map(b=>e.vertex(b,[u.x,u.y,u.z],0,b[1]));for(let b=2;b<w.length;b++)e.tri(w[0],w[b-1],w[b])}}function B3(e){const{s:o,o:t}=Ps.lamp,n=(a,c)=>J(Re,o+a,t+c),s=(a,c,l=16,p=[0,0])=>{const h=c.map(([v,f])=>Array.from({length:l},(r,i)=>{const u=.081+(v-2.802)*.045/.333,w=(i+.5)*2*Math.PI/l,b=l===4?Math.SQRT2:1,[g,m]=n(f*b*Math.cos(w)+p[0]*u,f*b*Math.sin(w)+p[1]*u);return[g,v,m]})),d=(v,f)=>a.horizontal(h[v].map(([r,,i])=>[r,i]),c[v][0],f);d(0,!1);for(let v=1;v<h.length;v++)for(let f=0;f<l;f++){const r=(f+1)%l;a.quad(h[v-1][f],h[v][f],h[v][r],h[v-1][r])}d(h.length-1,!0)};s(e.ironG,[[.09,.081],[.149,.081],[.158,.074],[.165,.069],[.234,.064],[.25,.072],[.267,.072],[.282,.054],[.421,.047],[.435,.053],[.457,.053],[.473,.037],[2.58,.033],[2.59,.039],[2.61,.039],[2.618,.032],[2.67,.034],[2.69,.055],[2.715,.058],[2.727,.047],[2.741,.05],[2.768,.086]]),s(e.ironB,[[2.765,.072],[2.777,.098],[2.796,.098],[2.803,.089]],4),s(e.glass,[[2.802,.081],[3.135,.126]],4);for(const a of[-1,1])for(const c of[-1,1])s(e.ironB,[[2.797,.008],[3.14,.009]],4,[a,c]);s(e.ironB,[[3.134,.144],[3.147,.15],[3.159,.15],[3.17,.136],[3.183,.117],[3.26,.035],[3.272,.027]],4),s(e.ironB,[[3.269,.025],[3.286,.025],[3.293,.013],[3.305,.021],[3.323,.016],[3.345,.003]],12)}function N3(e,o,t,n,s){const a=new Bt;for(const d0 of Y1)a.horizontal(d0,.098);const c=new Ht(a.build(),o.lawn);c.name="elena-junction-lawns",c.receiveShadow=!0,t.add(c);const l=new Bt;for(const d0 of Ca.borders){const V0=d0.id==="cervantes-elena-lawn-1-curb",Z0=V0?[Y1[0][3],...d0.points]:d0.points;Pa(l,Z0,.106,.145,!1,V0)}const p=Ca.regions.find(d0=>d0.id==="cervantes-lawn-door-path");e.terra.horizontal(p.ring,.006);for(const d0 of _s.planters)Pa(l,d0.ring,d0.wall,d0.height,!0);const h=ee(Ce.origin,Ce.along),d=Ce.steps[0],[v,f]=bt(Ft,...J(h,d.width/2+.07,d.back)),r=.235,i=(Ce.bed.height-r)*eo/Kt;Pa(l,[[5.02,.85],[i,.85],[v,.85],[v,f]].map(([d0,V0])=>J(Ft,d0,V0)),.14,r,!1,!0,Ce.bed.height);const w=new Ht(l.build(),o.lawnLime);w.name="elena-lawn-lime",w.receiveShadow=w.castShadow=!0,t.add(w);const b=(d0,V0,Z0,Mt,rt)=>{const Wt=bs(d0),$t=V0-Z0/2,Q0=V0+Z0/2,A0=Math.sign(rt);for(let y0=0;y0<10;y0++){const N=$t+Z0*y0/10;Wt(e.timberDark,N,N+Z0/10-.004,rt,rt+A0*.033,.07,Mt)}for(const y0 of[$t-.09,Q0])Wt(e.painted,y0,y0+.09,rt,rt+A0*.085,0,Mt+.12);Wt(e.painted,$t-.1,Q0+.1,rt,rt+A0*.12,Mt,Mt+.12),Wt(e.terra,$t-.04,Q0+.04,rt,rt+A0*.2,0,.1),Wt(e.ironB,Q0-.17,Q0-.08,rt+A0*.03,rt+A0*.094,1,1.046)};for(const d0 of R1.walls.filter(V0=>V0.id.startsWith("elena-south-")))for(let V0=1;V0<d0.points.length;V0++){const Z0=d0.points[V0-1],Mt=d0.points[V0],rt=Bs(Z0,Mt),Wt=_1(Z0,Mt),$t=d0.thickness/2,Q0=bs(rt),A0=d0.id==="elena-south-mouth-patio-wall"&&V0===1,y0=A0?.765:0,N=A0?.142:0;if(A0&&Q0(e.painted,0,Wt,-$t,$t,0,N),Q0(e.painted,y0,Wt,-$t,$t,N,d0.height),Q0(e.painted,y0-.025,Wt+.025,-$t-.03,$t+.03,d0.height,d0.height+.065),A0){const Y=$t+.03;e.painted.horizontal([J(rt,y0-.025,-Y),J(rt,Wt+.025,-Y),J(rt,Wt+.025,Y),J(rt,y0-.025,Y)],d0.height,!1)}for(const Y of d0.doors){const[s0]=bt(rt,Y.at[0],Y.at[1]);s0>0&&s0<Wt&&b(rt,s0,Y.width,Y.height,-$t)}for(const Y of Ps.climbers.filter(s0=>s0.wall===d0.id&&s0.segment===V0-1)){const s0=Y.side==="west"?1:-1;s.push({p:J(rt,Y.from,s0*$t),q:J(rt,Y.to,s0*$t),n:[s0*rt.cx,s0*rt.cz],top:Y.height+.24,base:Y.height*.46})}if(d0.id===F3&&V0===1){const Y=Ps.sign;[...Y.plaques].reverse().forEach((s0,f0)=>{const[S0,v0]=J(rt,Y.from+Y.plaqueWidth/2+f0*(Y.plaqueWidth+Y.gap),-$t);n.push({x:S0,z:v0,y:Y.y,nx:-rt.cx,nz:-rt.cz,text:s0,w:Y.plaqueWidth,h:Y.plaqueHeight,darkTiles:!0})})}}for(const d0 of Ps.facade){const V0=bs(Bs(d0.face[0],d0.face[1]));for(const Z0 of d0.boxes)V0(e.painted,Z0.along[0],Z0.along[1],-Z0.out[1],-Z0.out[0],Z0.y[0],Z0.y[1])}const g=_s.planters.find(d0=>d0.id==="elena-south-east-bed-mouth");e.coir.horizontal(g.ring,.108),B3(e);const{wall:m,pergola:y,steps:M}=Uo,[P,z]=m.points,x=Bs(P,z);ka(e.painted,m.points,m.thickness,m.height),ka(e.painted,m.points,m.thickness+.05,.14),b(x,m.door.along,m.door.width,m.door.height,m.thickness/2);const[k,E]=y.points,I=Bs(k,E),D=_1(k,E),T=bs(I),A=y.depth/2,C=y.width/2;for(const d0 of[0,D])T(e.ironG,d0-C/2,d0+C/2,-.05,.05,0,y.height),T(e.ironG,d0-C,d0+C,-.08,.08,0,.18),T(e.painted,d0-C,d0+C,-A,A,y.height-.1,y.height+.04);const G=new Ss;G.moveTo(-.1,0),G.quadraticCurveTo(D/2,.36,D+.1,0),G.lineTo(D+.1,.13),G.quadraticCurveTo(D/2,.49,-.1,.13),G.closePath();const W=new Ns(G,{depth:.094,bevelEnabled:!1,curveSegments:24});W.rotateY(-Math.atan2(I.az,I.ax));for(const d0 of[-A,0,A-.094]){const V0=new Ht(W,o.painted),[Z0,Mt]=J(I,0,d0);V0.position.set(Z0,y.height,Mt),V0.castShadow=V0.receiveShadow=!0,t.add(V0)}for(let d0=0;d0<=12;d0++){const V0=d0/12,Z0=y.height+.105+.18*(1-(2*V0-1)**2);T(e.timberDark,V0*D-.022,V0*D+.022,-A-.06,A+.06,Z0,Z0+.05)}const q=dn.planter,_=Ha;ka(e.painted,[..._,_[0]],q.wall,q.height),e.coir.horizontal(_,q.height-.025);const j=bs(f1);j(e.painted,0,M.risers[0],-.41,.41,-.04,.005),M.risers.forEach((d0,V0)=>{const Z0=M.risers[V0+1]??M.end,Mt=ls*(V0+1)/M.count;j(e.painted,d0,Z0,-.41,.41,0,Mt),j(e.terra,d0+.065,Z0,-.39,.39,Mt,Mt+.004)});const F=bs(Po),B=ns.gatewayAlong,U=ns.opening/2,t0=.51+ns.height;for(const d0 of[-1,1]){F(e.painted,B-.15,B+.15,d0*U,d0*(U+ns.pierWidth),0,t0);for(let V0=0;V0<=9;V0++){const Z0=B-.95+V0*.09;F(e.ironG,Z0-.01,Z0+.01,d0*.816,d0*.842,.54,t0-.08)}for(const V0 of[.54,.73,1.52,t0-.3,t0-.1])F(e.ironG,B-.97,B-.12,d0*.807,d0*.85,V0,V0+.03)}F(e.painted,B-.15,B+.15,-U-ns.pierWidth,U+ns.pierWidth,t0,t0+ns.headHeight),F(e.painted,B-.2,B+.2,-U-.33,U+.33,t0+ns.headHeight,t0+ns.headHeight+.07);const O=dn.gateway,[o0,i0]=O.points,z0=Bs(o0,i0),h0=bs(z0),X0=Bs(dn.lane.from,dn.lane.to),H0=-bt(X0,...o0)[1]/(z0.ax*X0.cx+z0.az*X0.cz),[gt,wt]=O.opening.map(d0=>H0+d0),R0=O.pier;h0(e.painted,0,gt,-.125,.125,0,O.height),h0(e.painted,wt,_1(o0,i0),-.125,.125,0,O.height);for(const d0 of[gt-R0.width,wt])h0(e.painted,d0,d0+R0.width,-.37/2,R0.depth/2,0,R0.height);h0(e.painted,gt,wt,-.125,.125,O.height,R0.height),h0(e.painted,gt-.46,wt+.46,-.23,.23,R0.height,R0.height+.1);for(let d0=0;d0<14;d0++)h0(e.ironB,wt-.042,wt,.11+d0*.106,.126+d0*.106,.05,1.95);for(const d0 of[.05,.88,1.92])h0(e.ironB,wt-.046,wt,.11,1.51,d0,d0+.04)}const Ha=[...dn.planter.ring,...Uo.cap.ring.slice(1,-1).reverse()];function V3(e){const o=It+.3,t=It+a1+.12,n=en/2+.04;for(const{side:s,bays:a}of In){const c=(l,p,h,d,v,f,r)=>{const[i,u]=J(lt,(p+h)/2,s*(d+v)/2);l.obox(i,u,lt.ax,lt.az,h-p,v-d,f,r),f>0&&l.horizontal(ve(lt,p,h,s*d,s*v),f,!1)};for(const l of a)c(e.stucco,l-n-.005,l+n+.005,o-.005,t+.005,us-.005,5.8),c(e.stucco,l-n-.005,l+n+.005,t-.06,t+.005,0,us);c(e.stucco,.003,1.02,o-.005,It+1.005,us-.005,5.76),c(e.painted,-.32,.035,It-.115,o+.018,0,.74),c(e.painted,-.33,.048,It-.126,o+.028,.74,.776)}}class Eo{constructor(o,t,n=!0){$0(this,"mats",[]);$0(this,"cols",[]);this.geo=o,this.mat=t,this.cast=n}add(o,t){this.mats.push(o.clone()),this.cols.push(t.clone())}build(o){if(!this.mats.length)return null;const t=new tc(this.geo,this.mat,this.mats.length);for(let n=0;n<this.mats.length;n++)t.setMatrixAt(n,this.mats[n]),t.setColorAt(n,this.cols[n]);return t.instanceMatrix.needsUpdate=!0,t.instanceColor&&(t.instanceColor.needsUpdate=!0),t.castShadow=this.cast,t.receiveShadow=!0,t.name=o,t.computeBoundingSphere(),t}}function P1(e=.42){const o=[[0,0],[e*.45,.25],[e*.5,.5],[e*.32,.78],[0,1],[-e*.32,.78],[-e*.5,.5],[-e*.45,.25]],t=[],n=[],s=[];for(const[l,p]of o)t.push(l,p,-Math.abs(l)*.35),n.push(l/e+.5,p),s.push(0,0,1);const a=[];for(let l=1;l<o.length-1;l++)a.push(0,l,l+1);const c=new Lo;return c.setAttribute("position",new be(t,3)),c.setAttribute("normal",new be(s,3)),c.setAttribute("uv",new be(n,2)),c.setIndex(a),c.computeVertexNormals(),c}function Aa(e=.16,o=.5){const t=[[0,0],[e*.5,.12],[e*.48,.45],[e*.28,.78],[0,1],[-e*.28,.78],[-e*.48,.45],[-e*.5,.12]],n=[],s=[];for(const[l,p]of t)n.push(l,p,-Math.abs(l)*o-p*p*.12),s.push(l/e+.5,p);const a=[];for(let l=1;l<t.length-1;l++)a.push(0,l,l+1);const c=new Lo;return c.setAttribute("position",new be(n,3)),c.setAttribute("uv",new be(s,2)),c.setIndex(a),c.computeVertexNormals(),c}function Ta(e=3){const o=[],t=[],n=[];for(let a=0;a<e;a++){const c=a/e*Math.PI*2,l=o.length/3,p=[[0,0,0]];for(let h=0;h<=6;h++){const d=(h/6-.5)*1.6,v=1-Math.abs(d)*.3,f=c+d*.55;p.push([Math.cos(f)*v,Math.sin(f)*v,.25+Math.abs(d)*.1])}for(const h of p)o.push(h[0],h[2],h[1]),t.push(.5+h[0]*.5,.5+h[1]*.5);for(let h=1;h<p.length-1;h++)n.push(l,l+h,l+h+1)}const s=new Lo;return s.setAttribute("position",new be(o,3)),s.setAttribute("uv",new be(t,2)),s.setIndex(n),s.computeVertexNormals(),s}function U3(e=22,o=.75){const t=[],n=[],s=[],c=t.length/3;t.push(-.012,0,0,.012,0,0,.008,.55,0,-.008,.55,0),n.push(.45,0,.55,0,.55,.3,.45,.3),s.push(c,c+1,c+2,c,c+2,c+3);for(let p=0;p<e;p++){const h=(p/(e-1)-.5)*Math.PI*1.25,d=Math.sin(h),v=Math.cos(h),f=o*(.94+.06*Math.cos(8.4*p)),r=t.length/3,i=w=>-w*w*(.14+.04*Math.sin(4*p))*(.6+Math.abs(h)),u=4;for(let w=0;w<=u;w++){const b=w/u,g=b*f,m=[.003,.021,.018,.014,.004][w],y=d*g,M=.55+v*g,P=i(b)+Math.abs(d)*.05*b;t.push(y-v*m,M+d*m,P,y,M,P+m*.52,y+v*m,M-d*m,P-m*.15),n.push(0,b,.5,b,1,b)}for(let w=0;w<u;w++)for(let b=0;b<2;b++){const g=r+w*3+b;s.push(g,g+1,g+4,g,g+4,g+3)}}const l=new Lo;return l.setAttribute("position",new be(t,3)),l.setAttribute("uv",new be(n,2)),l.setIndex(s),l.computeVertexNormals(),l}function H3(e=2.6,o=34){const t=[],n=[],s=[],a=h=>new e0(0,e*(.42*Math.sin(h*Math.PI*.62)-.3*h*h),-h*e),c=h=>a(Math.min(1,h+.01)).sub(a(Math.max(0,h-.01))).normalize();{const d=t.length/3;for(let v=0;v<=14;v++){const f=v/14,r=a(f),i=.035*(1-f*.8);t.push(r.x-i,r.y+.01,r.z,r.x+i,r.y+.01,r.z),n.push(.45,f,.55,f)}for(let v=0;v<14;v++){const f=d+v*2;s.push(f,f+1,f+3,f,f+3,f+2)}}const l=new e0(0,1,0);for(let h=0;h<o;h++){const d=.1+h/o*.88,v=a(d),f=c(d);for(const r of[-1,1]){const i=(.7*Math.sin(Math.min(1,d*1.05+.08)*Math.PI)+.14)*(.9+.2*((h*7+(r>0?3:0))%5)/5),u=new e0(r*.78,.3-d*.35,0).addScaledVector(f,.5).normalize(),w=t.length/3,b=3;for(let g=0;g<=b;g++){const m=g/b,y=v.clone().addScaledVector(u,i*m).addScaledVector(l,-.22*i*m*m),M=.042*(1-m*.75);t.push(y.x-f.x*M,y.y-f.y*M,y.z-f.z*M,y.x+f.x*M,y.y+f.y*M+.004,y.z+f.z*M),n.push(0,m,1,m)}for(let g=0;g<b;g++){const m=w+g*2;s.push(m,m+1,m+3,m,m+3,m+2)}}}const p=new Lo;return p.setAttribute("position",new be(t,3)),p.setAttribute("uv",new be(n,2)),p.setIndex(s),p.computeVertexNormals(),p}const Hs=new Ne,wn=new Is,xn=new Si,t1=new e0,$s=new e0;function Pt(e,o,t,n,s,a,c,l,p){xn.set(s,a,c,"YXZ"),wn.setFromEuler(xn),t1.set(o,t,n),$s.set(l,l,l),Hs.compose(t1,wn,$s),e.add(Hs,p)}function Ut(e,o=0){return o===1?new xt(S(e,.04,.075),S(e,.12,.2),S(e,.03,.055)):o===2?new xt(S(e,.09,.15),S(e,.18,.27),S(e,.045,.08)):new xt(S(e,.05,.11),S(e,.15,.27),S(e,.03,.065))}function rs(e){return new xt(S(e,.55,.78),S(e,.015,.05),S(e,.2,.36))}function $3(e,o,t,n,s=[]){const a=new go;a.name="foliage";const c=nt(20261212),l=new Eo(P1(),e.leaves),p=new Eo(P1(.55),e.leaves),h=new Eo(P1(.7),e.leaves),d=new Eo(Ta(3),e.bracts),v=new Eo(Ta(5),e.bracts,!1),f=new Eo(U3(),e.fronds),r=new Eo(H3(),e.fronds),i=new Eo(Aa(.16),e.fronds),u=new Eo(Aa(.05,.2),e.leaves,!1),w=[],b=[],g=new Eo(Ta(3),e.bracts,!1),m=new Eo(P1(.5),e.bark,!1),y=new Eo(Aa(.035,.15),e.leaves,!0),M=nt(4242),P=new Bt,z=[],x=[],k=[],E=[],I=[],D=[],T=Math.max(.3,t),A=(R,L,H,$,V,Q,X,K,p0=z)=>{const n0=Math.hypot($-R,V-L,Q-H),M0=new yo(K,X,n0,7,1,!0);M0.translate(0,n0/2,0);const F0=new e0($-R,V-L,Q-H).normalize();M0.applyQuaternion(new Is().setFromUnitVectors(new e0(0,1,0),F0)),M0.translate(R,L,H),p0.push(M0)},C=(R,L)=>.055*Math.sin(18*R.x+13*R.y+22*R.z+L),G=(R,L,H,$,V)=>{const Q=new _o($,$>.3?2:1),X=Q.getAttribute("position");for(let K=0;K<X.count;K++){const p0=new e0().fromBufferAttribute(X,K),n0=1+C(p0,R);X.setXYZ(K,p0.x*n0,p0.y*n0*V,p0.z*n0)}Q.translate(R,L,H),w.push(Q)},W=(R,L,H,$,V,Q,X=l,K=.09,p0,n0=c)=>{G(R,L,H,$*.94,.85);const M0=Math.round(V*T);for(let F0=0;F0<M0;F0++){const q0=n0()*2-1,b0=n0()*Math.PI*2,r0=$*(.79+.14*Math.cbrt(n0())),w0=Math.sqrt(1-q0*q0)*Math.cos(b0),T0=Math.sqrt(1-q0*q0)*Math.sin(b0),x0=R+w0*r0,m0=L+q0*r0*.85,E0=H+T0*r0;if(!(m0<.02))if(p0&&n0()<p0.frac)Pt(p0.sc,x0,m0,E0,n0()*6,n0()*6,n0()*6,p0.size*S(n0,.7,1.3),p0.col());else{const G0=Math.atan2(w0,T0);Pt(X,x0,m0,E0,Math.acos(Math.max(-1,Math.min(1,q0)))+S(n0,-.5,.5),G0+S(n0,-.6,.6),S(n0,-.6,.6),K*S(n0,.75,1.25),Ut(n0,Q))}}};for(const R of s){const L=R.hall?Bo([l.mats,l.cols,w]):void 0;W(R.x,R.y,R.z,R.r,Math.round(R.n*1.6),1,l,.092,R.flower==="red"?{col:()=>new xt(.72,S(c,.01,.05),.03),frac:.14,sc:v,size:.032}:void 0),L==null||L()}const q=nt(2520),_=(R,L,H,$,V,Q,X,K)=>{const p0=it+($+H)/2,[n0,M0]=J(lt,R,L),F0=it+H+.04;A(n0,it+(R===8.25?.43:.28),M0,n0,F0,M0,.029,.019);for(const x0 of[-1,1]){const[m0,E0]=J(lt,R+V*x0*.45,L+Q*x0*.4);A(n0,F0,M0,m0,p0,E0,.017,.007)}const q0=new _o(1,4),b0=q0.getAttribute("position"),r0=x0=>Math.sign(x0)*Math.pow(Math.abs(x0),R===8.25?.72:.51);for(let x0=0;x0<b0.count;x0++){const m0=b0.getX(x0),E0=b0.getY(x0),G0=b0.getZ(x0),st=Math.sin(m0*7+E0*6+G0*5+R*L),U0=R===8.25?1+.095*st+.075*Math.cos(10*G0-5*m0+L)+.08*E0:1+.047*st,[J0,_0]=J(lt,R+r0(m0)*V*U0,L+X*E0+r0(G0)*Q*U0*(.94+.1*E0));b0.setXYZ(x0,J0,p0+(r0(E0)*U0+X*G0*2)*($-H)/2,_0)}q0.computeVertexNormals(),w.push(q0);const w0=new e0,T0=new e0;for(let x0=0;x0<K*T;x0++){const m0=Math.floor(q()*b0.count/3)*3;w0.fromBufferAttribute(b0,m0).lerp(T0.fromBufferAttribute(b0,m0+1),q()),w0.lerp(T0.fromBufferAttribute(b0,m0+2),q()**2);const E0=Math.atan2(w0.x-n0,w0.z-M0)+S(q,-.85,.85),G0=Math.PI/2-(w0.y-p0)*1.8+S(q,-.7,.7),st=te.smoothstep((w0.y-p0)/($-H),.11,.46),U0=Ut(q,1).multiplyScalar(S(q,.55,1.22)+(w0.y-p0)*.45);R===8.25&&U0.multiplyScalar(.57+.23*st),U0.multiply(new xt(.71+1.85*st,.77+1.21*st,.78+.24*st)),Pt(l,w0.x,w0.y,w0.z,G0,E0,q()*6.28,S(q,.055,x0%9===0?.19:.12),U0)}};_(8.25,-1,.49,1.36,.41,.42,-.065,1450),_(8.25,1,.47,1.16,.42,.47,.087,1450),_(9.55,-.91,.34,1.22,.72,.31,-.02,1300),_(10.08,.92,.35,1.37,.73,.37,.02,1550),_(11.15,-.93,.35,1.36,.73,.3,.015,1300),_(11.55,.94,.35,1.48,.68,.36,-.03,1500);const j=nt(2202),[F,B]=J(lt,9.66,-.94),U=it+1.99,[t0,O]=J(lt,9.636,-.93);A(t0,it+.28,O,F,U,B,.055,.034);const o0=new rr(1,1,1,9),i0=o0.getAttribute("position");for(let R=0;R<i0.count;R++){const L=Math.floor(R/2)/9;i0.setXYZ(R,i0.getX(R)*.043*(1-L**3),.26*L-1.06*L*L,.45*(1-(1-L)**2))}o0.computeVertexNormals();const z0=new Eo(o0,e.fronds),h0=nt(2519);for(let R=0;R<86;R++){const L=R%5===0,H=L?S(h0,-1.65,-1.16):S(h0,-.41,.18),$=R*2.4,V=S(h0,-.42,.42),Q=L?S(h0,.39,.69):S(h0,.7,1.14),K=-(lt.cx*Math.sin($)+lt.cz*Math.cos($))*(.45*Math.cos(H)-.8*Math.sin(H)),p0=(ze.hw-.97)/Math.max(.01,K);Pt(z0,F,U,B,H,$,V,Math.min(Q,p0),Ut(h0,2).multiplyScalar(S(h0,.32,1.02)))}for(let R=0;R<290;R++)j();for(const R of[-1,1]){const[L,H]=J(lt,R<0?11.15:11.55,R*.94),$=it+2.44;A(L,it+.25,H,L,$,H,.046,.025);for(let V=0;V<8;V++){const Q=V===0,X=S(j,10,12.8),K=R*S(j,.23,1),p0=S(j,3.24,3.61),[n0,M0]=Q?J(lt,R<0?10.48:11.06,R<0?-.17:.09):J(lt,X,K),F0=Q?R<0?3.5:3.38:p0;A(L,$,H,n0,F0,M0,.021,.006),W(n0,F0,M0,S(j,.24,.43),240,2,l,.12,{col:()=>rs(j),frac:.027,sc:d,size:.054},j)}}const X0=nt(2521);for(const R of[-1,1]){const[L,H]=J(lt,R<0?11.15:11.55,R*.94),[$,V]=J(lt,R<0?10.35:10.83,R*.17),Q=it+2.75;A(L,it+2.44,H,$,Q,V,.018,.009);for(let X=0;X<7;X++){const K=.22+.13*X,p0=[L+($-L)*K,Q-.31*(1-K),H+(V-H)*K],n0=R<0?10.5:11,[M0,F0]=J(lt,n0+S(X0,-.32,.32),R*(.64-.79*K+S(X0,-.14,.14))),q0=S(X0,2.82,3.13);A(...p0,M0,q0,F0,.008,.002);for(let b0=0;b0<56*T;b0++){const r0=S(X0,.18,1);Pt(l,p0[0]+r0*(M0-p0[0]),p0[1]+r0*(q0-p0[1]),p0[2]+r0*(F0-p0[2]),S(X0,.3,2.95),b0*2.4,X0()*6.28,S(X0,.068,.145),Ut(X0,2).multiplyScalar(S(X0,.7,1.65)))}}}for(const R of[-1,1]){const L=Be.a0+(R<0?1.7:1.1),[H,$]=J(lt,L,R*(Be.path+.14)),V=it+.49;A(H,it,$,H,V,$,.032,.019);for(let Q=0;Q<5;Q++){const[X,K]=J(lt,L+S(j,-.35,.35),R*S(j,.5,1.02)),p0=V+S(j,.08,R<0?.86:.49);A(H,V,$,X,p0,K,.014,.005),W(X,p0,K,S(j,.18,.32),118,2,l,.115,void 0,j)}}const H0=nt(3164),{from:gt,to:wt}=Xe.lane,R0=ee(wt,[wt[0]-gt[0],wt[1]-gt[1]]),d0=[[1.98,1.53,.57,.45],[2.43,1.56,1.33,.53],[2.85,1.48,.6,.48],[3.47,1.57,1.26,.57],[4.05,1.47,.49,.47],[4.63,1.58,.71,.54],[5.21,1.49,.54,.49]],V0=[];for(const[R,[L,H,$,V]]of d0.entries()){const[Q,X]=J(R0,-L,H),K=$+S(H0,-.04,.04);A(Q,0,X,Q,K,X,.078,.055);const p0=R===1||R===3;if(p0){V0.push(new e0(Q,K,X));const n0=new zi(.055,7,-Math.PI/2);z.push(n0.rotateX(-Math.PI/2).translate(Q,K,X))}for(let n0=0;n0<19;n0++){const M0=(n0<6?.15:.66)+H0()*.61,F0=V*S(H0,.64,1.04),q0=Ut(H0,2);p0&&q0.multiplyScalar(n0<6?.71:.52),Pt(f,Q,K,X,-M0,2.4*n0+R,.19*Math.sin(3*R+n0),F0,q0)}}const Z0=nt(28002967);for(const{x:R,y:L,z:H}of V0){const $=Z0()*Math.PI*2;for(let V=0;V<24;V++){const Q=V/23,X=1.07+1.43*Q+S(Z0,-.18,.18),K=$+2.4*V+S(Z0,-.24,.24),p0=S(Z0,-.5,.5),n0=S(Z0,.33,.435),M0=Ut(Z0,2).multiplyScalar(S(Z0,.37,.65));M0.r*=1+.37*Q,Pt(f,R,L,H,-X,K,p0,n0,M0)}}for(const R of[-1,1])for(const L of[1.3,2.2,4.7,5.6,6.5,7.4]){const[H,$]=J(We,L,R*.97);for(const V of[-.23,0,.23])for(let Q=0;Q<32;Q++)Pt(i,H+V*We.ax,.313,$+V*We.az,-S(H0,.18,1.35),2.4*Q,0,S(H0,.25,.49),Ut(H0,2).multiplyScalar(Q%4?1:2.4))}const Mt=mc.trees[0],[rt,Wt]=Mt.point,$t=Bo([l.mats,l.cols,w]);W(rt,1.65,Wt,.65,820,1,l,.08),$t(),I.push({x:rt,z:Wt,r:.14});const Q0=(R=!1)=>Bo([...[l,p,h,d,v,f,r,i,u,g,m,y].flatMap(L=>[L.mats,L.cols]),...R?[]:[I,D],w,b,z,k,E,P.idx]),A0=ee(Ce.origin,Ce.along),y0=o.beds;let N=!1,Y=!1;for(let R=0;R<y0.length;R++){const L=y0[R];if(L.width<.3)continue;const[H,$]=bt(Re,L.x,L.z),V=H>.7&&H<2.2&&$<0&&$>-1.55,[Q,X]=bt(lt,L.x,L.z),K=L.lane==="elena-north"&&Math.abs(Q+2.86)<.12&&Math.abs(X)<2.42,[p0,n0]=bt(A0,L.x,L.z),M0=L.lane==="cervantes"&&Math.abs(p0-.72)<.1&&Math.abs(n0+.6)<.1,F0=L.lane==="cervantes"&&Math.abs(p0+1.08)<.1&&Math.abs(n0+.6)<.1,q0=Math.abs($+1.643)<.04,b0=L.lane==="cervantes"&&Math.abs(H-1.44)<.04&&(q0||Math.abs($+2.243)<.04),[r0,w0]=bt(Ft,L.x,L.z),T0=L.lane==="cervantes"&&r0>-6.71&&r0<-4.59&&Math.abs(w0-1.397)<.01;T0&&(N=!0);const x0=L.lane==="cervantes"&&r0>-7.31&&r0<-3.98&&Math.abs(w0+1.403)<.01;x0&&(Y=!0);const m0=T0||x0?Bo([w,l.mats,l.cols,h.mats,h.cols,v.mats,v.cols,i.mats,i.cols]):b0?Bo([w,l.mats,l.cols,v.mats,v.cols]):M0||F0?Bo([w,b,l.mats,l.cols,v.mats,v.cols]):K?Q0(!0):L.lane==="cervantes"&&(V||Da(L.x,L.z))?Q0():void 0,G0=L.lane==="cervantes"&&Math.abs(n0+.6)<.1&&p0>-1.8&&p0<-1.4?Bo([w,b,l.mats,l.cols,v.mats,v.cols]):void 0,st=y0[R-1];st&&st.lane===L.lane&&Math.hypot(st.x-L.x,st.z-L.z)<.9;const U0=Math.floor(L.s/6.5)+(L.nx>0?100:0),J0=nt(U0*7919+L.lane.length*31)(),_0=L.width;{const D0=Math.min(.42,_0*.55),Y0=[new xt(.85,.8,.72),new xt(.75,.22,.42),new xt(.45,.3,.75),new xt(.9,.55,.08)][Math.floor(nt(U0*31+7)()*4)];_0>.8&&R%3===1&&W(L.x,.45,L.z,Math.min(.5,_0*.4),180,0,l,.08),W(L.x,.18,L.z,D0,150,0,l,.07,{col:()=>Y0.clone().multiplyScalar(S(c,.8,1.1)),frac:.16,sc:v,size:.026})}{const D0=L.lane==="garden"?it:0,Y0=-L.nz,ut=L.nx;if(R%2===0&&_0>.35){const Gt=new I1(1,12,6,0,Math.PI*2,0,Math.PI/2);Gt.scale(Math.min(.6,_0*.6),.2+.06*M(),.45),Gt.rotateY(Math.atan2(L.nx,L.nz)),Gt.translate(L.x,D0+.08,L.z),b.push(Gt);const vt=nt(R*977+U0)();if(vt<.5){const Nt=Math.min(.62,_0*.5)*S(M,.85,1.15);if(W(L.x,D0+.14+Nt*.75,L.z,Nt,560,0,l,.095,M()<.35?{col:()=>new xt(.9,.86,.8),frac:.06,sc:v,size:.02}:void 0,M),L.lane==="elena-north"&&L.nx<0&&Math.abs(L.s-29.25)<.1){const zt=nt(2461),Vt=new e0(0,1,0);for(let Qt=0;Qt<Math.round(560*Math.sqrt(T));Qt++){const Zt=S(zt,-.63,1),se=zt()*Math.PI*2,ie=Math.sqrt(1-Zt*Zt),fe=new e0(ie*Math.cos(se),Zt,ie*Math.sin(se)),le=fe.clone().multiplyScalar(.94*Nt);le.multiplyScalar(.94+C(le,L.x));const me=new e0(L.x+le.x,D0+.14+Nt*.75+.85*le.y,L.z+le.z);for(let Ke=0;Ke<4;Ke++){const wo=se+2.4*Ke,Zo=fe.clone().add(new e0(.71*Math.cos(wo),S(zt,-.28,.68),.71*Math.sin(wo))).normalize();wn.setFromUnitVectors(Vt,Zo).multiply(new Is().setFromAxisAngle(Vt,zt()*Math.PI)),$s.setScalar(S(zt,.082,.132)),p.add(Hs.compose(me,wn,$s),Ut(zt,1).multiplyScalar(S(zt,.72,1.62)))}}}}else if(vt<.72){const Nt=vt>.56,zt=Math.round(120*T);for(let Vt=0;Vt<zt;Vt++){const Qt=M()*Math.PI*2,Zt=Math.sqrt(M())*Math.min(.32,_0*.4),se=L.x+Math.cos(Qt)*Zt,ie=L.z+Math.sin(Qt)*Zt,fe=S(M,.5,.9)*(1-Zt*.8),le=new xt(S(M,.12,.2),S(M,.2,.28),S(M,.12,.18));Pt(y,se,D0+.1,ie,S(M,-.35,.35)+(Zt>.2?.2:0),M()*6.3,S(M,-.3,.3),fe,le),Nt&&M()<.45&&Pt(v,se+S(M,-.03,.03),D0+.1+fe*.95,ie+S(M,-.03,.03),M()*6,M()*6,M()*6,.022,new xt(S(M,.32,.42),S(M,.2,.26),S(M,.62,.78)))}}else{for(let zt=0;zt<16;zt++){const Vt=zt/16*Math.PI*2+M()*.3,Qt=zt<5?S(M,.15,.4):S(M,.6,1.15),Zt=new xt(S(M,.17,.22),S(M,.26,.32),S(M,.22,.27));Pt(i,L.x,D0+.16,L.z,-Qt,Vt,0,S(M,.75,1),Zt)}I.push({x:L.x,z:L.z,r:.3})}}const yt=Math.round(S(M,2,6)*T);for(let Gt=0;Gt<yt;Gt++){const vt=_0/2+.16+Math.pow(M(),2)*.4,Nt=S(M,-.35,.35),zt=L.x-L.nx*vt+Y0*Nt,Vt=L.z-L.nz*vt+ut*Nt;M()<.7?Pt(g,zt,D0+.004,Vt,-Math.PI/2+S(M,-.2,.2),M()*6.3,0,S(M,.025,.04),rs(M)):Pt(m,zt,D0+.006,Vt,-Math.PI/2+S(M,-.25,.25),M()*6.3,0,S(M,.05,.08),new xt(S(M,.45,.6),S(M,.3,.4),S(M,.12,.18)))}}if(J0<.2){const D0=.75+.35*nt(U0*13)(),Y0=new No(.62,D0,Math.min(_0,.95)*.9);Y0.lookAt(new e0(L.nx,0,L.nz)),Y0.translate(L.x,D0/2,L.z),w.push(Y0);const ut=340;for(let yt=0;yt<ut*T;yt++){const Gt=c(),vt=S(c,-.3,.3),Nt=Math.min(_0,.95)*.45,zt=Gt<.35?S(c,-Nt,Nt):(Gt<.7?-1:1)*(Nt-.002),Vt=L.x-L.nz*vt+L.nx*zt,Qt=L.z+L.nx*vt+L.nz*zt,Zt=Gt<.35?D0-.002:S(c,.05,D0);Pt(p,Vt,Zt,Qt,S(c,-1.5,1.5),c()*6.3,S(c,-1,1),.065*S(c,.8,1.2),Ut(c,1))}}else if(J0<.62){if(R%2===0){const D0=Math.min(.55,_0*.55),Y0=J0<.52;W(L.x,D0*.95,L.z,D0,160,0,l,.07,Y0?{col:()=>new xt(S(c,.3,.4),S(c,.45,.55),S(c,.75,.9)),frac:.22,sc:v,size:.018}:{col:()=>new xt(.75,S(c,.02,.06),.04),frac:.08,sc:v,size:.025})}}else if(J0<.8){if(R%2===0){const D0=Math.round(16*T);for(let Y0=0;Y0<D0;Y0++){const ut=c()*Math.PI*2,yt=S(c,.3,1.1);Pt(h,L.x+S(c,-.2,.2),S(c,.05,.3),L.z+S(c,-.2,.2),-yt,ut,0,S(c,.22,.38),Ut(c,0))}}}else if(J0<.88&&R%6===0&&_0>.6){for(let D0=0;D0<3;D0++){const Y0=D0/3*Math.PI*2+c(),ut=S(c,.38,.5);W(L.x+Math.cos(Y0)*.22,ut*.95+S(c,0,.25),L.z+Math.sin(Y0)*.22,ut,200,0,l,.075,{col:()=>new xt(.9,.86,.78),frac:.05,sc:v,size:.02})}I.push({x:L.x,z:L.z,r:.35})}else W(L.x,.18,L.z,.3,90,0,l,.07);if(G0){G0();const D0=nt(25392463),Y0=nt(24632539),ut=(Zt,se,ie)=>{const[fe,le]=J(A0,Zt,se);return new e0(fe,ie,le)},yt=new No(2,2,2,12,9,6).toNonIndexed(),Gt=yt.getAttribute("position"),vt=new e0,Nt=new e0;for(let Zt=0;Zt<Gt.count;Zt++){vt.fromBufferAttribute(Gt,Zt),Nt.copy(vt).clampScalar(-.73,.73),vt.sub(Nt).setLength(.27).add(Nt);const{x:se,y:ie,z:fe}=vt,me=.356+(1.125-.071*se+.029*Math.sin(6*se+2*fe)+.015*Math.sin(13*se-4*fe)-.356)*(.5+.5*ie),Ke=te.smoothstep(me,.51,.67),wo=-.872+.153*fe+Ke*(.061*fe-.055+.013*Math.sin(8*se+5*ie)),Zo=ut(-2.074+.49*se+.008*Math.sin(5*ie+3*fe),wo,me);Gt.setXYZ(Zt,Zo.x,Zo.y,Zo.z)}yt.computeVertexNormals(),w.push(yt);const zt=new Ko,Vt=new e0,Qt=new e0;for(let Zt=0;Zt<Gt.count;Zt+=3){zt.setFromAttributeAndIndices(Gt,Zt,Zt+1,Zt+2).getNormal(Vt);const ie=-(Vt.x*A0.cx+Vt.z*A0.cz)<-.65?530:2450,fe=Math.floor(zt.getArea()*ie*Math.sqrt(T)+D0());for(let le=0;le<fe;le++){if(Qt.lerpVectors(zt.a,zt.b,D0()).lerp(zt.c,1-Math.sqrt(D0())),Qt.y<.54)continue;const me=Ut(D0,1).multiplyScalar(S(D0,.78,1.52)+.43*Vt.y);me.r*=1.45,me.b*=.78;const Ke=S(D0,.038,.067)*te.smoothstep(Qt.y,.53,.613);Pt(p,Qt.x,Qt.y,Qt.z,S(D0,.25,2.7),D0()*6.28,D0()*6.28,Ke,me)}}for(const Zt of[-1.76,-1.974,-2.21,-2.406]){const se=ut(Zt,-.473,.369),ie=ut(Zt-.03,-.527,.908);A(se.x,se.y,se.z,ie.x,ie.y,ie.z,.014,.008);for(let fe=0;fe<5;fe++){const le=ut(Zt+S(Y0,-.114,.106),S(Y0,-.639,-.412),S(Y0,1.102,1.316));A(ie.x,ie.y,ie.z,le.x,le.y,le.z,.006,.002);for(let me=0;me<40*T;me++)Qt.lerpVectors(ie,le,Math.sqrt(Y0())),Pt(l,Qt.x,Qt.y,Qt.z,S(Y0,.18,2.4),me*2.4,Y0()*6.28,S(Y0,.045,.083),Ut(Y0,2).multiplyScalar(S(Y0,.73,1.37)));if(fe%2===0)for(let me=0;me<5;me++)Qt.lerpVectors(ie,le,S(Y0,.91,1)),Pt(v,Qt.x,Qt.y,Qt.z,Y0()*3,me*2.4,Y0()*6.28,S(Y0,.016,.026),new xt(.39,.51,.92))}}}if(m0==null||m0(),b0){const D0=nt(q0?22652539:25392265),Y0=new _o(1,3),ut=Y0.getAttribute("position"),yt=se=>Math.sign(se)*Math.pow(Math.abs(se),.69);for(let se=0;se<ut.count;se++){const ie=yt(ut.getX(se)),fe=yt(ut.getY(se)),le=yt(ut.getZ(se)),me=.013*Math.sin(10*le+4*ie)+.009*Math.cos(9*ie-3*le),Ke=(q0?.248-.094*le:.435-.047*le)+me,wo=q0?-.122+le*.198:le*.368,Zo=q0?-.012:.096,[Zr,Kr]=J(Re,H+ie*((q0?.327:.389)+me),$+wo);ut.setXYZ(se,Zr,Zo+(.5+.5*fe)*(Ke-Zo),Kr)}Y0.computeVertexNormals(),w.push(Y0);const Gt=new Ko,vt=new e0,Nt=new e0,zt=new e0,Vt=new e0,Qt=new e0,Zt=new Ne;for(let se=0;se<ut.count;se+=3){Gt.setFromAttributeAndIndices(ut,se,se+1,se+2).getNormal(vt);const ie=-vt.x*Re.ax-vt.z*Re.az,fe=Math.floor(2350*Math.sqrt(T)*Gt.getArea()*Math.max(.12,ie,.88*vt.y)+D0());for(let le=0;le<fe;le++){if(Nt.lerpVectors(Gt.a,Gt.b,D0()).lerp(Gt.c,1-Math.sqrt(D0())),Nt.y<(q0?.124:.185))continue;zt.set(0,1,0),Math.abs(vt.y)>.94&&zt.set(1,0,0),zt.cross(vt).normalize().applyAxisAngle(vt,D0()*6.28).addScaledVector(vt,S(D0,.31,1.03)).normalize(),Vt.crossVectors(zt,vt).normalize().applyAxisAngle(zt,S(D0,-.68,.68)),Zt.makeBasis(Vt,zt,Qt.crossVectors(Vt,zt));const me=Ut(D0,2).multiplyScalar(S(D0,1.05,1.93)+.55*Math.max(0,vt.y));me.r*=1.38,me.b*=.71;const[,Ke]=bt(Re,Nt.x,Nt.z),wo=Math.min(S(D0,.048,.076),.82*(-1.53-Ke));p.add(Zt.scale(Qt.set(1.18*wo,wo,wo)).setPosition(Nt),me)}}}}if(N){const R=nt(24632539),L=new No(2,2,2,22,8,6).toNonIndexed(),H=L.getAttribute("position"),$=new e0,V=new e0;for(let n0=0;n0<H.count;n0++){$.fromBufferAttribute(H,n0),V.copy($).clampScalar(-.73,.73),$.sub(V).setLength(.27).add(V);const{x:M0,y:F0,z:q0}=$,r0=.36+(1.22-.032*M0+.047*Math.sin(6*M0+1.8*q0)+.026*Math.sin(14*M0-3*q0)-.36)*(.5+.5*F0),w0=te.smoothstep(r0,.515,.695),T0=1.172+.202*q0+w0*(.043*q0-.036+.018*Math.sin(9*M0+4*F0)),[x0,m0]=J(Ft,-5.55+1.285*M0,T0);H.setXYZ(n0,x0,r0,m0)}L.computeVertexNormals(),w.push(L);const Q=new Ko,X=new e0;for(let n0=0;n0<H.count;n0+=3){Q.setFromAttributeAndIndices(H,n0,n0+1,n0+2).getNormal(X);const F0=-X.x*Ft.cx-X.z*Ft.cz<-.6?320:1900,q0=Math.floor(F0*Q.getArea()*Math.sqrt(T)+R());for(let b0=0;b0<q0;b0++){if($.lerpVectors(Q.a,Q.b,R()).lerp(Q.c,1-Math.sqrt(R())),$.y<.528)continue;const r0=Ut(R,2).multiplyScalar(S(R,.63,1.31)+.26*X.y);r0.b*=.76;const w0=S(R,.042,.074)*te.smoothstep($.y,.52,.61);Pt(p,$.x,$.y,$.z,S(R,.24,2.58),R()*6.28,R()*6.28,w0,r0)}}const K=nt(28002463),p0=nt(24552463);for(const n0 of[-6.57,-6.11,-5.82,-5.39,-4.92,-4.54]){const[M0,F0]=J(Ft,n0,1.56),[q0,b0]=J(Ft,n0+.026,1.48);A(M0,.364,F0,q0,1.018,b0,.016,.009);for(let r0=0;r0<5;r0++){const[w0,T0]=J(Ft,n0+S(K,-.145,.114),S(K,1.34,1.56)),x0=S(K,1.23,1.446);A(q0,1.018,b0,w0,x0,T0,.006,.002);for(let m0=0;m0<Math.round(31*T);m0++){const E0=Math.sqrt(p0());Pt(l,q0+E0*(w0-q0),1.018+E0*(x0-1.018),b0+E0*(T0-b0),S(p0,.2,2.41),m0*2.4,p0()*6,S(p0,.041,.079),Ut(p0,2))}if(r0===1||r0===4)for(let m0=0;m0<4;m0++)Pt(v,w0,x0,T0,K()*6,m0*2.4,K()*6,S(K,.014,.024),new xt(.37,.49,.85))}}}if(Y){const R=nt(24642265),L=nt(25392464),H=new No(2,2,2,30,7,6).toNonIndexed(),$=H.getAttribute("position"),V=new e0,Q=new e0,X=r0=>.438+.43*Math.exp(-(((r0+6.07)/.684)**2))+.391*Math.exp(-(((r0+4.61)/.505)**2))+.078*Math.sin(5*r0-1.58);for(let r0=0;r0<$.count;r0++){V.fromBufferAttribute($,r0),Q.copy(V).clampScalar(-.62,.62),V.sub(Q).setLength(.38).add(Q);const{x:w0,y:T0,z:x0}=V,m0=-5.635+1.96*w0,E0=X(m0)+.041*Math.sin(8*m0+3*x0)+.019*Math.cos(13*m0-7*x0),G0=-.013+(.5+.5*T0)*(E0+.013),st=-1.363+.294*x0+.048*Math.sin(4*m0+T0)+.023*Math.sin(10*m0+4*T0)-.04*T0*T0,[U0,J0]=J(Ft,m0,st);$.setXYZ(r0,U0,G0,J0)}H.computeVertexNormals(),w.push(H);const K=new Ko,p0=new e0,n0=new e0,M0=new e0,F0=new e0,q0=new Ne;for(let r0=0;r0<$.count;r0+=3){K.setFromAttributeAndIndices($,r0,r0+1,r0+2).getNormal(p0);const w0=p0.x*Ft.cx+p0.z*Ft.cz,T0=1730*Math.max(.125,w0,.86*p0.y),x0=Math.floor(K.getArea()*T0*Math.sqrt(T)+L());for(let m0=0;m0<x0;m0++){if(V.lerpVectors(K.a,K.b,L()).lerp(K.c,1-Math.sqrt(L())),V.y<.128)continue;n0.set(0,1,0),Math.abs(p0.y)>.94&&n0.set(1,0,0),n0.cross(p0).normalize().applyAxisAngle(p0,L()*6.28).addScaledVector(p0,S(L,.29,1.19)).normalize(),M0.crossVectors(n0,p0).normalize().applyAxisAngle(n0,S(L,-.68,.68)),q0.makeBasis(M0,n0,F0.crossVectors(M0,n0));const E0=S(L,.056,.092),G0=Ut(L,2).multiplyScalar(S(L,.85,1.57)+.43*p0.y);G0.b*=.81,p.add(q0.scale(F0.set(1.18*E0,E0,E0)).setPosition(V),G0)}}const b0=nt(22652464);for(const r0 of[-7.29,-6.14,-5.94,-5.32,-5.11,-4.15,-3.982]){const[w0,T0]=J(Ft,r0,-1.402),[x0,m0]=J(Ft,r0+.023,-1.264),E0=.67*X(r0);A(w0,-.012,T0,x0,E0,m0,.014,.008);for(let G0=0;G0<5;G0++){const st=r0+S(R,-.17,.16),[U0,J0]=J(Ft,st,S(R,-1.325,-1.018)),_0=X(st)+S(R,.02,.168);A(x0,E0,m0,U0,_0,J0,.006,.002);for(let D0=0;D0<Math.round(24*T);D0++){const Y0=Math.sqrt(b0());Pt(l,x0+Y0*(U0-x0),E0+Y0*(_0-E0),m0+Y0*(J0-m0),S(b0,.18,2.24),D0*2.4,b0()*6,S(b0,.046,.085),Ut(b0,2).multiplyScalar(S(b0,.91,1.57)))}if(G0===1||G0===4)for(let D0=0;D0<5;D0++)Pt(v,U0,_0,J0,R()*6,D0*2.4,R()*6,S(R,.014,.025),new xt(.75,S(R,.059,.153),.034))}}}const s0=(R,L=x)=>{const H=new l1(R.map(([M0,F0,q0])=>{const[b0,r0]=J(lt,M0,F0);return new e0(b0,q0,r0)})),$=H.getLength(),V=R.length*3,Q=10,X=new o1(H,V,1,Q),K=X.getAttribute("position"),p0=X.getAttribute("normal"),n0=new e0;for(let M0=0;M0<=V;M0++){const F0=M0/V;H.getPointAt(F0,n0);const q0=H.getUtoTmapping(F0,F0*$)*(R.length-1),b0=Math.min(R.length-2,Math.floor(q0)),r0=te.lerp(R[b0][3],R[b0+1][3],q0-b0);for(let w0=0;w0<=Q;w0++){const T0=M0*(Q+1)+w0,x0=r0*(1+.075*Math.sin(6*Math.PI*w0/Q+3*F0));K.setXYZ(T0,n0.x+x0*p0.getX(T0),n0.y+x0*p0.getY(T0),n0.z+x0*p0.getZ(T0))}}return L.push(X),H},f0=[],S0=R=>s0(R.map(([L,H,$,V])=>{const[Q,X]=bt(lt,rt+L,Wt+H);return[Q,X,$,V]}),f0);S0([[0,0,.04,.106],[0,0,.16,.073],[-.014,.013,.39,.057],[.018,.016,.67,.061],[.006,-.005,.75,.069],[.022,-.009,.88,.053],[.012,.018,1.07,.066],[-.017,.038,1.45,.022],[.013,.014,1.83,.009]]);const v0=[],P0=(R,L,H,$)=>{const V=new _o(1,1),Q=V.getAttribute("position");for(let X=0;X<Q.count;X++){const K=Q.getX(X),p0=Q.getZ(X),n0=Q.getY(X),M0=$*(1+.08*Math.sin(5*K+3*p0+12*R)+.06*Math.cos(6*p0-4*n0));Q.setXYZ(X,rt+R+K*M0,H+n0*M0*1.25,Wt+L+p0*M0)}v0.push(V),w.push(V)};P0(.013,.014,1.83,.175);const I0=nt(23422540);for(let R=0;R<7;R++){const L=R*2.4,H=Math.sin(L),$=Math.cos(L);R<3&&S0([[0,.006,.228,.028],[H*.075,$*.075,.119,.026],[H*.125,$*.125,.067,.009]]);const V=S(I0,1.42,1.68);S0([[.014,.01,1.01+R*.018,.033],[H*.148,$*.148,1.18+R*.024,.021],[H*.32,$*.32,V,.008]]),P0(H*.302,$*.302,V+.106,.127+.01*Math.cos(3*L))}const W0=new _o(1,5).getAttribute("position");for(let R=0;R<W0.count;R++){const L=W0.getX(R),H=W0.getY(R),$=W0.getZ(R),V=.475+.024*Math.sin(10*L+4*$)+.017*Math.cos(13*$-7*H)+.03*H;W0.setXYZ(R,rt+L*V,1.71+H*V*.91,Wt+$*V)}const L0=new Ko,B0=new e0,at=new e0,O0=Math.min(1,Math.sqrt(.5/T)),Z=new e0,u0=new e0;for(let R=0;R<Math.round(650*T);R++){const L=3*Math.floor(I0()*W0.count/3);Z.fromBufferAttribute(W0,L).lerp(u0.fromBufferAttribute(W0,L+1),I0()),Z.lerp(u0.fromBufferAttribute(W0,L+2),1-Math.sqrt(I0()));const H=Math.atan2(Z.x-rt,Z.z-Wt),$=Math.acos(te.clamp((Z.y-1.71)/.48,-1,1)),V=Z.clone().add(new e0(Z.x-rt,Z.y-1.71,Z.z-Wt).normalize().multiplyScalar(S(I0,.044,.103)));let Q=1/0;for(const X of v0){const K=X.getAttribute("position");for(let p0=0;p0<K.count;p0+=3){L0.setFromAttributeAndIndices(K,p0,p0+1,p0+2).closestPointToPoint(V,B0);const n0=B0.distanceToSquared(V);n0<Q&&(Q=n0,at.copy(B0))}}V.sub(at).clampLength(0,.142).add(at),A(at.x,at.y,at.z,V.x,V.y,V.z,.0035,.0016,f0);for(let X=0;X<4;X++){u0.lerpVectors(at,V,(X+1)/4);const K=Ut(I0,2).multiplyScalar(S(I0,.61,1.44));K.r*=1.38,Pt(l,u0.x,u0.y,u0.z,$*.4+S(I0,-1.02,1.02),H+S(I0,-1.1,1.1),I0()*6.28,S(I0,.056,.091)*O0,K)}}const g0=nt(2538);for(let R=0;R<22;R++){const L=2.45-R*.228,[H,$]=J(lt,-2.49+.01*L,L),V=S(g0,.275,.33);A(H,0,$,H,V,$,.022,.012,x),W(H,V,$,.166,91,1,p,.061,void 0,g0);const[Q,X]=J(lt,-3.18+.01*L,L);A(Q,0,X,Q,.145,X,.014,.007,x),W(Q,S(g0,.135,.235),X,.17,48,1,l,.081,void 0,g0)}const N0=nt(22032),[ot,St]=J(lt,-2.96,.36);for(let R=0;R<8;R++){const L=S(N0,-3.05,-2.82),H=.045+R*.084,[$,V]=J(lt,L,H),Q=S(N0,.68,.85)-.28*Math.abs(H-.38);A(ot,0,St,$,Q,V,.017,.006,x);for(let X=0;X<3;X++){const K=.33+X*.23,[p0,n0]=J(lt,L+S(N0,-.055,.078),H+S(N0,-.045,.045)),M0=Q*K+.105;A(ot+($-ot)*K,Q*K,St+(V-St)*K,p0,M0,n0,.006,.002,x),W(p0,M0,n0,S(N0,.112,.156),52,X===2?2:1,l,.084,void 0,g0)}}{(($,V,Q,X,K)=>{for(let p0=0;p0<K*T;p0++){const n0=M()*V,F0=(M()<.5?-1:1)*(Q-.03-Math.pow(M(),3)*.4),q0=$.ox+$.ax*n0+$.cx*F0,b0=$.oz+$.az*n0+$.cz*F0;M()<.62?Pt(g,q0,X+.006,b0,-Math.PI/2+S(M,-.45,.45),M()*6.3,S(M,-.3,.3),S(M,.04,.065),rs(M).multiplyScalar(S(M,.85,1.25))):Pt(m,q0,X+.012,b0,-Math.PI/2+S(M,-.6,.6),M()*6.3,S(M,-.6,.6),S(M,.07,.11),new xt(S(M,.42,.58),S(M,.28,.38),S(M,.1,.16)))}})(Ie,co,ue,Kt,64);const L=nt(60613);(($,V,Q,X,K,p0)=>{for(let n0=0;n0<p0;n0++){const M0=S(L,V,Q),q0=(n0%2===0?-1:1)*(X-S(L,.28,.8)),b0=Math.round(S(L,7,15));for(let r0=0;r0<b0;r0++){const w0=Math.pow(L(),.7)*S(L,.16,.32),T0=L()*Math.PI*2,x0=M0+Math.cos(T0)*w0*1.6,m0=Math.max(-X+.22,Math.min(X-.22,q0+Math.sin(T0)*w0)),E0=$.ox+$.ax*x0+$.cx*m0,G0=$.oz+$.az*x0+$.cz*m0;if(L()<.72)Pt(g,E0,K+.006+r0*4e-4,G0,-Math.PI/2+S(L,-.3,.3),L()*6.3,S(L,-.25,.25),S(L,.075,.11),rs(L).multiplyScalar(S(L,1,1.3)));else{const U0=L()<.5?new xt(S(L,.5,.62),S(L,.33,.42),S(L,.1,.15)):new xt(S(L,.32,.42),S(L,.2,.26),S(L,.08,.12));Pt(m,E0,K+.02,G0,-Math.PI/2+S(L,-.7,.7),L()*6.3,S(L,-.9,.9),S(L,.11,.16),U0)}}}})(Ie,1,co-.3,ue,Kt,3)}for(const R of o.climbers){const L=R.q[0]-R.p[0],H=R.q[1]-R.p[1],$=Math.hypot(L,H);if($<1)continue;const V=L/$,Q=H/$,[X,K]=To(...R.p),p0=X>29&&X<29.6&&K<-1.7&&K>-2.1,n0=X>8&&X<26.1&&Math.abs(K)<2.3||p0?Q0():void 0,[M0,F0]=bt(lt,...R.p),q0=Math.hypot(M0+3.384,F0-2.459)<.05&&Math.abs($-17.1)<.05&&Math.abs(R.top-1.95)<.01,[b0,r0]=bt(Re,...R.p),w0=Math.abs(b0-1.205)<.02&&Math.abs(r0+1.261)<.02,T0=Math.max(1,Math.floor($/3.2));for(let x0=0;x0<T0;x0++){if(c()>.8&&R.base===void 0)continue;const m0=(x0+.5)*($/T0)+(R.base===void 0?S(c,-.6,.6):0),E0=R.base===void 0?S(c,1.4,2.6):$,G0=R.p[0]+V*(R.stemAt??m0)+R.n[0]*.12,st=R.p[1]+Q*(R.stemAt??m0)+R.n[1]*.12;if(n(G0,st,.05))continue;const U0=q0&&x0===0?Q0():void 0,J0=0;A(G0-R.n[0]*.06,J0,st-R.n[1]*.06,G0-R.n[0]*.04,R.top*.7,st-R.n[1]*.04,.045,.028);for(let D0=0;D0<2;D0++){const Y0=S(c,-.5,.5);c(),A(G0-R.n[0]*.04,R.top*.45,st-R.n[1]*.04,G0+V*Y0-R.n[0]*.03,R.top-S(c,.3,.6),st+Q*Y0-R.n[1]*.03,.018,.01)}const _0=Math.round(E0*62*T);for(let D0=0;D0<_0;D0++){const Y0=S(c,-.5,.5)*E0,ut=Math.pow(c(),.7),yt=R.top+.2-ut*(R.base===void 0?Math.min(2.4,R.top*.85):R.top-R.base)*(.55+.45*Math.cos(Y0*1.4));if(yt<.25)continue;const Gt=.08+S(c,0,.3)*(1-ut*.6)+(yt>R.top-.25?S(c,-.35,.05):0),vt=S(c,.14,.26),Nt=c(),zt=Math.round(S(c,14,26)),Vt=rs(c);Nt<.25&&Vt.setRGB(S(c,.42,.55),S(c,.01,.03),S(c,.08,.14));for(let Qt=0;Qt<zt+14;Qt++){const Zt=S(c,-1,1)*vt,se=S(c,-1,.6)*vt,ie=S(c,-.4,1)*vt,fe=R.p[0]+V*(m0+Y0+Zt)+R.n[0]*(Gt+ie),le=yt+se,me=R.p[1]+Q*(m0+Y0+Zt)+R.n[1]*(Gt+ie);if(le<.15||n(fe,me,-.05)&&le<2)continue;const Ke=w0&&bt(Re,fe,me)[0]<1.99?Bo([l.mats,l.cols,d.mats,d.cols]):void 0;if(Qt<zt){const wo=Vt.clone().multiplyScalar(S(c,.8,1.15));Pt(d,fe,le,me,c()*6,c()*6,c()*6,S(c,.045,.07),wo)}else Pt(l,fe,le,me,c()*6,c()*6,c()*6,S(c,.08,.12),Ut(c,1));Ke==null||Ke()}}for(const D0 of[1.2,2,2.8]){if(R.base!==void 0||D0>R.top-.15||D0<J0+.3)continue;const Y0=R.p[0]+V*m0+R.n[0]*.035,ut=R.p[1]+Q*m0+R.n[1]*.035;P.obox(Y0,ut,V,Q,E0+.4,.008,D0-.004,D0+.004)}U0==null||U0(),D.push({x:G0,z:st,kind:"cicada"})}if(q0){const x0=nt(2203),m0=nt(22033),E0=(G0,st,U0=!1)=>{const J0=s0(G0.map(([_0,D0],Y0)=>{const[ut,yt]=bt(lt,R.p[0]+V*_0+R.n[0]*.094,R.p[1]+Q*_0+R.n[1]*.094);return[ut,yt,D0,st*.77**Y0]}));for(let _0=1;_0<G0.length;_0++)if(!(G0[_0][1]<.9))for(let D0=0;D0<4;D0++){const Y0=J0.getPoint((_0-1+(D0+.85)/4)/(G0.length-1)),ut=(D0%2?-1:1)*S(m0,.065,.19),yt=S(m0,.032,.125),Gt=Y0.clone().add(new e0(V*ut+R.n[0]*yt,S(m0,-.14,.09),Q*ut+R.n[1]*yt));A(Y0.x,Y0.y,Y0.z,Gt.x,Gt.y,Gt.z,.004,.0015,x);for(let vt=0;vt<Math.round(17*T);vt++){const{x:Nt,y:zt,z:Vt}=Y0.clone().lerp(Gt,x0());U0&&vt%5===0&&Pt(d,Nt,zt,Vt,x0()*6,x0()*6,x0()*6,.063,rs(x0)),Pt(l,Nt,zt,Vt,S(x0,.2,2.9),x0()*6.28,x0()*6.28,S(x0,.082,.153),Ut(x0,1).multiplyScalar(S(x0,.4,.95)))}}};E0([[1.33,0],[1.26,.54],[1.46,.96],[1.23,1.25],[1.05,1.73],[.65,1.91]],.047),E0([[1.46,.96],[1.79,1.05],[2.02,1.52],[1.91,1.88]],.024),E0([[1.26,.54],[.93,.85],[.89,1.31],[.52,1.64]],.022),E0([[.65,1.91],[.41,1.88],[.18,1.75],[.16,1.46]],.014,!0),E0([[1.05,1.73],[.98,1.87],[1.28,1.92],[1.43,1.72]],.014),E0([[2.02,1.52],[2.24,1.56],[2.42,1.86]],.012),E0([[3.32,0],[3.23,.57],[3.59,.81],[3.23,1.21],[3.29,1.79]],.036),E0([[3.23,1.21],[2.97,1.15],[2.79,1.63],[2.48,1.87]],.019),E0([[1.91,1.88],[1.65,1.79],[1.56,1.51]],.013),E0([[2.79,1.63],[3.07,1.78],[3.33,1.94],[3.49,1.66]],.016),E0([[3.59,.81],[3.72,1.12],[3.58,1.41],[3.61,1.72]],.018)}n0==null||n0()}const Lt=(R,L,H,$,V)=>{if(n(R,L,.3))return;const Q=nt(Math.round(R*1009+L*1709)),X=nt(Math.round(L*1777+R*379)),K=new e0(R+S(Q,-.14,.14),H*.49,L+S(Q,-.14,.14));A(R,0,L,K.x,K.y,K.z,.16,.11);const p0=V?6:5;for(let n0=0;n0<=p0;n0++){const M0=n0*2*Math.PI/p0+S(Q,-.25,.25),F0=n0===p0?0:$*S(Q,.36,.52),q0=new e0(R+Math.cos(M0)*F0,H*(n0===p0?.87:S(Q,.65,.78)),L+Math.sin(M0)*F0);A(K.x,K.y,K.z,q0.x,q0.y,q0.z,.084,.043);for(let b0=0;b0<6;b0++){const r0=M0+b0*2.4,w0=$*S(Q,.11,.27),T0=q0.clone().add(new e0(w0*Math.cos(r0),$*S(Q,-.025,.21),w0*Math.sin(r0)));A(q0.x,q0.y,q0.z,T0.x,T0.y,T0.z,.034,.012);const x0=$*S(Q,.14,.21);G(T0.x,T0.y,T0.z,x0*.82,.84);for(let m0=0;m0<18;m0++){const E0=m0*2.4+r0,G0=(m0+.5)/9-1,st=Math.sqrt(1-G0*G0),U0=new e0(Math.cos(E0)*st,G0*.84,Math.sin(E0)*st).multiplyScalar(x0),J0=T0.clone().addScaledVector(U0,.53),_0=T0.clone().add(U0);A(T0.x,T0.y,T0.z,_0.x,_0.y,_0.z,.011,.004);for(let D0=0;D0<Math.ceil(6+6*T);D0++){const Y0=_0.clone().lerp(J0,X()*.42);Pt(l,Y0.x,Y0.y,Y0.z,S(X,.55,2.25),Math.PI/2-E0+S(X,-1.35,1.35),S(X,-.75,.75),S(X,.1,.18),Ut(X,b0%3===0?2:0))}}}}I.push({x:R,z:L,r:.3}),D.push({x:R,z:L,kind:"cicada"})},Et=(R,L,H)=>{const $=R+S(c,-.4,.4),V=L+S(c,-.4,.4);A(R,0,L,$,H,V,.26,.2,k),A($,H-.6,V,$,H+.15,V,.3,.34,k);const Q=26;for(let X=0;X<Q;X++){const K=X%3===0,p0=K?S(c,.35,.75):S(c,-.45,.1),n0=X*2.399+c()*.25;Pt(r,$,H+(K?.12:0),V,p0,n0,S(c,-.15,.15),(K?.75:1)*S(c,.9,1.15),Ut(c,2))}I.push({x:R,z:L,r:.35})},j0=(R,L,H)=>{A(R,0,L,R,H*.3,L,.12,.1);const $=new yo(.06,.5,H-.7,10,6),V=$.getAttribute("position");for(let X=0;X<V.count;X++){const K=V.getY(X)/(H-.7)+.5,p0=Math.sin(Math.min(1,(1-K)*1.25)*Math.PI*.5)*.5+.04,n0=Math.atan2(V.getZ(X),V.getX(X)),M0=p0*(.9+.15*Math.sin(n0*5+K*9));V.setXYZ(X,Math.cos(n0)*M0,V.getY(X),Math.sin(n0)*M0)}$.computeVertexNormals(),$.translate(R,.7+(H-.7)/2,L),w.push($);const Q=Math.round(1700*T);for(let X=0;X<Q;X++){const K=c(),p0=.6+K*(H-.6),n0=.55*Math.sin(Math.min(1,(1-K)*1.25)*Math.PI*.5)*(.85+.25*c())+.05,M0=c()*Math.PI*2;Pt(p,R+Math.cos(M0)*n0,p0,L+Math.sin(M0)*n0,S(c,-1.2,0),M0+Math.PI/2,S(c,-.5,.5),S(c,.13,.18),Ut(c,1))}},[K0,ht]=J(lt,-2.93,-.24);if(!n(K0,ht,.3)){const R=nt(22031);s0([[-2.93,-.24,0,.154],[-2.92,-.24,.32,.096],[-2.96,-.18,1.14,.107],[-2.91,-.14,1.98,.117],[-2.94,-.07,2.25,.099],[-2.86,.36,2.56,.051],[-2.84,.58,2.95,.018]]),s0([[-2.91,-.14,1.98,.086],[-2.88,-.44,2.16,.076],[-2.86,-.88,2.24,.061],[-2.89,-1.12,2.39,.038],[-2.82,-1.29,2.74,.012]]);const L=nt(22034);for(const H of[-1,1]){const $=H<0?-.88:.36,V=H<0?2.24:2.56;for(let Q=0;Q<5;Q++){const X=S(R,-3.05,-2.42),K=H*(.32+Q*.29),p0=S(R,2.71,3.16),n0=s0([[-2.86,$,V,.033],[(X-2.86)/2,$*.45+K*.55,V+(p0-V)*.37,.021],[X,K,p0,.008]]),[M0,F0]=J(lt,X,K);W(M0,p0,F0,S(R,.26,.41),162,1,l,.155,void 0,L);const q0=n0.getPoint(.64),[b0,r0]=J(lt,X+.115,K+H*.09),w0=Math.max(2.45,p0-.28);A(q0.x,q0.y,q0.z,b0,w0,r0,.014,.003,x),W(b0,w0,r0,S(R,.124,.195),59,1,l,.14,void 0,L)}}}Lt(-149.3,37,4.6,2.6,!0),Lt(-147.2,42.8,4.2,2.4,!0),Lt(-168.46,11.7,6,3.4,!1),Lt(-163,15.9,5.2,3,!1),Lt(-175.35,7,4.4,3,!0),Lt(-158.37,62.56,4,2.2,!0),Lt(-139,47,5,3,!1),Lt(-166.5,79.7,4.2,2.4,!0);const ct=Q0();Et(-188.4,75.6,9),ct();for(const[R,L,H]of[[-197.6,59.5,12],[-186,31,11.5],[-136,30,12.5],[-171,92,10.5],[-152,90,12],[-190,12,10]])Et(R,L,H);for(const[R,L,H]of[[-187.5,22,9],[-187,18,8.5],[-133.5,56,8],[-178,86,9.5],[-160.5,70.5,8]])j0(R,L,H);const et=(R,L,H)=>{for(let V=0;V<34;V++){const Q=V/34,X=.15+Q*1.15,K=new xt(S(c,.1,.14),S(c,.2,.25),S(c,.15,.19));Pt(i,R,.04,L,-X,V*2.399+c()*.2,0,H*(1.05-Q*.45)*S(c,.9,1.1),K)}I.push({x:R,z:L,r:.35*H+.2})},pt=(R,L,H=1)=>{for(let $=0;$<12;$++){const V=c()*6.3,Q=S(c,.1,.6);A(R,0,L,R+Math.sin(V)*Math.sin(Q)*.5*H,Math.cos(Q)*.5*H,L+Math.cos(V)*Math.sin(Q)*.5*H,.012*H,.01*H),Pt(i,R+Math.sin(V)*Math.sin(Q)*.5*H,Math.cos(Q)*.5*H,L+Math.cos(V)*Math.sin(Q)*.5*H,-Q-.2,V,S(c,-.3,.3),S(c,.5,.75)*H,Ut(c,0))}for(let $=0;$<4;$++){const V=R+S(c,-.25,.25),Q=S(c,.85,1.1)*H,X=L+S(c,-.25,.25);A(R,0,L,V,Q,X,.009*H,.005*H),Pt(v,V,Q,X,0,c()*6,1.4,.06,new xt(.8,.28,.03))}I.push({x:R,z:L,r:.4})};Et(-169.9,11.6,5.4),Et(-169.7,28.4,4.3),pt(-178.87,26.5,2.4),pt(-178.15,26.19,2.1),pt(-172.2,28.4),et(-178,28.1,.75),et(-183.1,12.5,.9),et(-169.4,12.2,.7);const mt=(R,L,H,$,V,Q,X=0,K=0)=>{const p0=Math.hypot(H-R,$-L),n0=(H-R)/p0,M0=($-L)/p0,F0=new No(p0-X,V-.08,Q-.1);if(K>0){const b0=F0.getAttribute("position");for(let r0=0;r0<b0.count;r0++)b0.getX(r0)<0&&b0.setX(r0,b0.getX(r0)+K)}F0.rotateY(-Math.atan2(M0,n0)),F0.translate((R+H-X*n0)/2,(V-.08)/2,(L+$-X*M0)/2),w.push(F0);const q0=Math.round(p0*Q*260*T);for(let b0=0;b0<q0;b0++){const r0=S(c,0,p0-X),w0=c();let T0=S(c,-.5,.5)*Q,x0=S(c,.05,V);w0<.4?x0=V+S(c,-.04,.02):T0=(w0<.7?-.5:.5)*Q+S(c,-.03,.03);const m0=r0<K?Bo([p.mats,p.cols]):void 0;Pt(p,R+n0*r0-M0*T0,x0,L+M0*r0+n0*T0,S(c,-1.5,1.5),c()*6.3,S(c,-1,1),.07*S(c,.8,1.2),Ut(c,1)),m0==null||m0()}for(let b0=.3;b0<p0-X;b0+=.6)I.push({x:R+n0*b0,z:L+M0*b0,r:Q*.5+.05})};for(const[R,L,H]of[[-.69,.2,.96],[.2,3.1,1.27],[3.1,12,1.54],[12,19,1.42]]){const $=R<=.2?Q0(!0):void 0,V=R===3.1?4.75-R:0;mt(...J(Ft,R,1.23),...J(Ft,L,1.23),H,.59,0,V);for(let Q=R+.28;Q<L;Q+=.47){const[X,K]=J(Ft,Q,1.11),p0=Q<R+V?Q0(!0):void 0;W(X,H-.1,K,.24,95,0,l,.072,{col:()=>new xt(.36,.45,.84),frac:.24,sc:v,size:.043}),p0==null||p0()}$==null||$()}{const R=nt(22862540),L=new No(2,2,2,27,9,6).toNonIndexed(),H=L.getAttribute("position");for(let G0=0;G0<H.count;G0++){const st=H.getX(G0),U0=H.getY(G0),J0=H.getZ(G0),_0=te.smoothstep(U0,.35,1),D0=1-te.smoothstep(st,-1,-.74),Y0=1.63+1.49*st+D0*(.093*J0*J0+.06*_0),ut=te.smoothstep(Y0,2.02,3.1),yt=1.29-.15*D0+.044*Math.sin(Y0*5+J0)+.024*Math.cos(13*Y0-J0)-.047*J0*J0,Gt=te.lerp(yt,1.46,ut),vt=U0===-1?-.01:.24+(Gt-.24)*(.5+.5*U0),Nt=te.clamp(.235+.2*Y0,.425,.835),zt=1-te.smoothstep(vt-Nt,.03,.35),Vt=1.284+J0*(.235-.042*_0-.046*D0)+.013*Math.sin(9*Y0+U0),Qt=te.lerp(Vt,1.23+.245*J0,ut),Zt=te.lerp(Qt,.984+.009*Math.sin(13*Y0),zt*Math.max(0,-J0)),[se,ie]=J(Ft,Y0,Zt);H.setXYZ(G0,se,vt,ie)}L.computeVertexNormals(),w.push(L);const $=new e0,V=new e0,Q=new e0,X=new e0,K=new e0,p0=new e0,n0=new e0,M0=new Ne,F0=new e0,q0=new e0,b0=nt(25402286),r0=nt(22862541),w0=new Ko($,V,Q);for(let G0=0;G0<H.count;G0+=3){$.fromBufferAttribute(H,G0),V.fromBufferAttribute(H,G0+1),Q.fromBufferAttribute(H,G0+2),w0.getNormal(X);const st=-X.x*Ft.cx-X.z*Ft.cz,U0=-X.x*Ft.ax-X.z*Ft.az,J0=Math.max(.08,st,U0*1.52,X.y*.55),_0=Math.floor(685*Math.sqrt(T)*w0.getArea()*J0+R());for(let D0=0;D0<_0;D0++){n0.lerpVectors($,V,R()).lerp(Q,1-Math.sqrt(R()));const[Y0,ut]=bt(Ft,n0.x,n0.z);if(n0.y<Math.min(.87,Math.max(.45,.26+.2*Y0)))continue;p0.set(0,1,0),Math.abs(X.y)>.94&&p0.set(1,0,0),p0.cross(X).normalize().applyAxisAngle(X,b0()*Math.PI);const yt=te.smoothstep(n0.y,.58,1.37),Gt=te.smoothstep(Y0,2.16,3.1),vt=te.smoothstep(Y0,.31,2.95)*(.36+.64*yt),Nt=Ut(b0,b0()<.26+.55*vt?2:1).multiplyScalar((S(b0,.86,1.51)+.28*yt)*(1+.19*vt));Nt.r*=1+.28*yt+.21*vt,Nt.b*=1-.14*yt-.17*vt;for(const zt of[-1,1]){K.copy(p0).multiplyScalar(zt).addScaledVector(X,S(b0,.27,.83)),K.y+=S(b0,-.21,.16)+.25*yt,K.normalize(),F0.crossVectors(K,X).normalize().applyAxisAngle(K,S(b0,-.62,.62)),M0.makeBasis(F0,K,q0.crossVectors(F0,K));const Vt=.89*(ut-.921);M0.scale(q0.setScalar(Math.min(Vt,S(b0,.049-.01*Gt,.09-.025*Gt)))).setPosition(n0),p.add(M0,Nt.clone().multiplyScalar(S(b0,.79,1.18)))}if(n0.y>1.01&&ut<1.26&&r0()<.031){const zt=new xt(.35,.48,.91).multiplyScalar(S(r0,.81,1.13));for(let Vt=0;Vt<4;Vt++)Pt(v,n0.x,n0.y,n0.z,r0()*6,Vt*2.4,r0()*6,S(r0,.024,.043),zt)}}}const T0=new No(2,2,2,20,9,5).toNonIndexed(),x0=T0.getAttribute("position");for(let G0=0;G0<x0.count;G0++){const st=x0.getX(G0),U0=x0.getY(G0),J0=x0.getZ(G0),_0=4.033+.941*st,D0=te.smoothstep(_0,3.1,3.44),Y0=te.smoothstep(_0,3.77,4.38),ut=Y0*Math.sin(Math.PI*te.clamp((_0-3.77)/1.31,0,1)),yt=J0*J0*te.smoothstep(U0,.48,1),vt=.588+(1.46+D0*(.029+.019*Math.sin(_0*9+J0)-.043*yt)+ut*(.21-.109*yt+.016*Math.cos(21*_0))-.588)*(.5+.5*U0),Nt=te.smoothstep(vt,.845,1.22),Vt=1.23+(.245+D0*(.009*Math.sin(_0*11+U0)-.046*yt)+ut*(.02-.08*U0*U0))*J0+D0*(.042-.018*Y0)*(1-Nt),[Qt,Zt]=J(Ft,_0,Vt);x0.setXYZ(G0,Qt,vt,Zt)}T0.computeVertexNormals(),w.push(T0);const m0=nt(22862544),E0=nt(22862555);for(let G0=0;G0<x0.count;G0+=3){w0.setFromAttributeAndIndices(x0,G0,G0+1,G0+2),w0.getNormal(X);const st=-X.x*Ft.cx-X.z*Ft.cz,U0=Math.max(0,st,X.y*.36),J0=Math.floor(1990*Math.sqrt(T)*w0.getArea()*U0+m0());for(let _0=0;_0<J0;_0++){n0.lerpVectors($,V,m0()).lerp(Q,1-Math.sqrt(m0()));const[D0,Y0]=bt(Ft,n0.x,n0.z);if(n0.y<.865)continue;const ut=te.smoothstep(D0,3.82,4.49),yt=S(m0,.042,.067)+ut*S(m0,.009,.032),Gt=Math.min(yt,.88*(5.02-D0),.88*(Y0-.922));if(Gt<.029)continue;p0.set(0,1,0),Math.abs(X.y)>.94&&p0.set(1,0,0),p0.cross(X).normalize().applyAxisAngle(X,m0()*6.28),K.copy(p0).addScaledVector(X,S(m0,.36,1.12)),K.y+=S(m0,-.17,.56),K.normalize(),F0.crossVectors(K,X).normalize().applyAxisAngle(K,S(m0,-.58,.58)),M0.makeBasis(F0,K,q0.crossVectors(F0,K)),M0.scale(q0.setScalar(Gt)).setPosition(n0);const vt=te.smoothstep(n0.y,.86,1.45),Nt=te.smoothstep(D0+.055*Math.sin(18*n0.y),4.13,4.97),zt=Ut(m0,m0()<.81-.19*ut?2:0);zt.r*=1.31+.19*vt-.09*ut,zt.b*=.78-.09*vt+.12*ut,zt.multiplyScalar((S(m0,.94,1.82)+vt*.42)*(.8+.2*vt)*(1-.35*Nt)),p.add(M0,zt),st>.55&&E0()<ut*(.13+.32*Nt)*vt&&(K.applyAxisAngle(X,S(E0,1.45,3.17)),F0.crossVectors(K,X).normalize(),M0.makeBasis(F0,K,q0.crossVectors(F0,K)),M0.scale(q0.setScalar(Gt*S(E0,.72,.98))).setPosition(n0),p.add(M0,zt.multiplyScalar(S(E0,1.15,1.45))))}}}for(const R of[-1,1]){const L=J(We,-.3,R*1.6),H=J(We,-3.7,R*1.6);mt(...L,...H,R>0?1.1:.74,.68)}mt(Ot.x0+.6,Ot.z1-.55,Ot.x1-2.2,Ot.z1-.55,.85,.7),mt(Ot.x0+.5,Ot.z0+.8,Ot.x0+.5,Ot.z1-2.6,.95,.7),mt(Ot.x0+1.2,Ot.z0+.5,Ot.x1-3,Ot.z0+.5,.8,.6);{const R=Math.round(9e3*T);for(let L=0;L<R;L++){const H=S(c,Ot.x0+.9,Ot.x1-.3),$=S(c,Ot.z0+.9,Ot.z1-1);if(La(H,$))continue;const V=new xt(S(c,.05,.1),S(c,.12,.2),S(c,.025,.045));Pt(u,H,0,$,S(c,-.35,.35),c()*6.3,S(c,-.3,.3),S(c,.06,.11),V)}}for(const R of mc.trees.slice(1)){const[L,H]=R.point;A(L,0,H,L,R.trunk+.54,H,.065,.04),W(L,R.trunk+R.crownHeight/2,H,R.crown/2,960,1,l,.076),I.push({x:L,z:H,r:.15})}for(const R of Ps.cypresses)j0(R.at[0],R.at[1],R.height);for(const R of _s.planters){const L=R.id===Ps.lamp.bed?Q0(!0):void 0,H=(R.o[0]+R.o[1])/2;mt(...J(Re,R.s[0],H),...J(Re,R.s[1],H),R.planting.height,.34);for(let $=R.s[0]+.2;$<R.s[1];$+=.37){const[V,Q]=J(Re,$,H),X=R.id==="elena-south-east-bed-mouth"&&$<1.8,K=S(H0,1.14,1.38);W(V,X?K-.075:K,Q,X?.159:.245,126,0,l,.068,{col:()=>new xt(.85,.15,.025),frac:.12,sc:v,size:.044})}L==null||L()}{const R=nt(23302358),L=nt(23302367),H=new No(2,2,2,32,10,4).toNonIndexed(),$=H.getAttribute("position");for(let _0=0;_0<$.count;_0++){const D0=$.getX(_0),Y0=$.getY(_0),ut=$.getZ(_0),yt=1-te.smoothstep(D0,-1,-.72),Gt=te.smoothstep(Y0,.38,1),vt=3.51+1.64*D0+yt*.07*ut*ut-.035*(1-yt)*Gt,zt=.097+(1.28-.94*yt+.042*Math.cos(6*vt+ut)+.026*Math.sin(15*vt)-.042*ut*ut-.097)*(.5+.5*Y0),Vt=te.smoothstep(zt,.16,.39),Qt=.012*Math.sin(11*vt+5*Y0),Zt=-1.125+.072*ut+Vt*(.041-.014*Gt+Qt+ut*(.047-.021*Gt-.021*yt)),[se,ie]=J(Re,vt,Zt);$.setXYZ(_0,se,zt,ie)}H.computeVertexNormals(),w.push(H);const V=new Ko,Q=new e0,X=new e0;for(let _0=0;_0<$.count;_0+=3){V.setFromAttributeAndIndices($,_0,_0+1,_0+2),V.getNormal(Q);const D0=Q.x*Re.cx+Q.z*Re.cz,Y0=Math.max(D0,Math.abs(Q.x*Re.ax+Q.z*Re.az),Q.y,0),ut=Math.floor(V.getArea()*Y0*2130*Math.sqrt(T)+R());for(let yt=0;yt<ut;yt++){X.lerpVectors(V.a,V.b,R()).lerp(V.c,1-Math.sqrt(R()));const[,Gt]=bt(Re,X.x,X.z),vt=Math.min(S(R,.052,.085),.87*(Gt+1.222),.87*(X.y-.153));if(vt<.036)continue;const Nt=Ut(R,R()<.24?2:0).multiplyScalar(S(R,.86,1.53)+.32*X.y);if(Pt(p,X.x,X.y,X.z,S(R,.34,2.57),R()*6.28,R()*6.28,vt,Nt),X.y>1.13&&D0>.2&&L()<.012)for(let zt=0;zt<4;zt++)Pt(v,X.x,X.y,X.z,L()*6,zt*2.4,L()*6,.036,new xt(.87,.081,.018))}}const K=nt(23302196),p0=Ps.lamp,n0=i.geo.getAttribute("position");for(const[_0,D0,Y0]of[[1.076,-1.134,.18],[1.19,-1.108,.27],[1.29,-1.148,.14],[1.71,-1.124,.22],[1.832,-1.123,.32],[1.97,-1.095,.21]])for(let ut=0;ut<46;ut++){const[yt,Gt]=J(Re,_0+S(K,-.036,.036),D0+S(K,-.018,.018)),vt=S(K,.54,1.18)*Y0;xn.set(-S(K,.16,1.08),2.4*ut,S(K,-.3,.3),"YXZ"),Hs.compose(t1.set(yt,.104,Gt),wn.setFromEuler(xn),$s.setScalar(vt));let Nt=!0;for(let zt=0;zt<n0.count;zt++){X.fromBufferAttribute(n0,zt).applyMatrix4(Hs);const[Vt,Qt]=bt(Re,X.x,X.z),Zt=.094*vt*Math.abs(n0.getY(zt));if(Qt-Zt<-1.239||Qt+Zt>-.856||Math.hypot(Vt-p0.s,Qt-p0.o)<.096+Zt||X.y-Zt<.168&&(Vt-Zt<.982||Qt-Zt<-1.218||Qt+Zt>-1.032)){Nt=!1;break}}Nt&&i.add(Hs,Ut(K,2).multiplyScalar(S(K,.71,1.85)))}const M0=nt(2265067);for(let _0=0;_0<24;_0++){const[D0,Y0]=J(Re,1.143+S(M0,-.012,.012),-1.541+S(M0,-.012,.012)),ut=S(M0,.19,1.03);Pt(i,D0,-.001,Y0,-ut,.55+S(M0,-.23,.305),S(M0,-.09,.09),S(M0,.073,.114)+.033*ut,Ut(M0,2).multiplyScalar(S(M0,.82,1.68)))}const F0=(_0,D0,Y0)=>{const[ut,yt]=J(Re,_0,D0);return new e0(ut,Y0,yt)},q0=nt(22872330),b0=new e0,r0=(_0,D0,Y0,ut)=>A(_0.x,_0.y,_0.z,D0.x,D0.y,D0.z,Y0,ut),w0=[1.848,-1.073,1.288];let T0=F0(1.88,-1.146,.096);for(const[_0,D0,Y0,ut]of[[1.831,-1.114,.39,.12],[1.879,-1.096,.75,.25],[1.809,-1.112,1.013,.19],[...w0,.41],[1.761,-1.031,1.552,.17],[1.923,-1.079,1.758,.26]]){const yt=F0(_0,D0,Y0);r0(T0,yt,.015,.011),T0=yt;for(let Gt=0;Gt<4;Gt++){const vt=_0-ut*(1-.45*Gt),Nt=Gt===0?-.963:S(q0,-1.09,-.976),zt=F0(vt,Nt,Y0+S(q0,-.075,.156));r0(yt,zt,.007,.003);for(let Vt=0;Vt<Math.round(48*T);Vt++)b0.lerpVectors(yt,zt,q0()),Pt(l,b0.x,b0.y,b0.z,q0()*3,2.4*Vt,q0()*6,S(q0,.038,.081),Ut(q0).multiplyScalar(S(q0,.92,1.64)));if(Gt===0&&(Y0<.4||Y0>1.2))for(let Vt=0;Vt<9;Vt++)b0.lerpVectors(yt,zt,S(q0,.7,1)),Pt(v,b0.x,b0.y,b0.z,2.4*Vt,q0()*6,q0()*6,S(q0,.023,.043),new xt(.92,S(q0,.035,.14),.012))}}const x0=nt(22872358),m0=(_0,D0,Y0,ut=1)=>{const yt=new e0,Gt=new e0,vt=new e0,Nt=new e0,zt=new e0,Vt=new Ne;let Qt=x0()*Math.PI;for(const[Zt,se,ie]of D0){const fe=F0(Zt,se,ie);r0(_0,fe,Y0,.76*Y0),Y0*=.76,yt.subVectors(fe,_0).normalize();const le=.011/(T*_0.distanceTo(fe));for(let me=le*x0();me<1;me+=le*S(x0,.49,1.69)){b0.lerpVectors(_0,fe,me),Qt+=S(x0,.88,2.18),Gt.set(0,1,0),Math.abs(yt.y)>.93&&Gt.set(1,0,0),Gt.cross(yt).normalize().applyAxisAngle(yt,Qt);const Ke=ut*S(x0,.039,.067)*(.83+Math.min(.25,55*Y0));for(const wo of[-1,1]){vt.copy(Gt).multiplyScalar(wo).applyAxisAngle(yt,S(x0,-.35,.35)),vt.addScaledVector(yt,S(x0,.16,.85)),vt.y+=S(x0,-.24,.42),vt.normalize(),Nt.crossVectors(vt,yt).normalize().applyAxisAngle(vt,S(x0,-.89,.89)),Vt.makeBasis(Nt,vt,zt.crossVectors(Nt,vt)),Vt.scale(zt.setScalar(Ke*S(x0,.72,1.07))).setPosition(b0);const Zo=Ut(x0,x0()<.3?2:0).multiplyScalar(S(x0,.79,1.53));l.add(Vt,Zo)}}_0=fe}return _0},E0=m0(F0(...w0),[[1.807,-1.274,1.372],[1.752,-1.483,1.318],[1.672,-1.627,1.263]],.008),G0=m0(E0,[[1.559,-1.551,1.168],[1.561,-1.464,1.029]],.005),st=m0(E0,[[1.713,-1.636,1.093],[1.672,-1.616,.925]],.003);m0(G0,[[1.511,-1.397,.958],[1.423,-1.367,.892]],.003),m0(G0,[[1.559,-1.566,.907],[1.574,-1.533,.734]],.003);const U0=m0(F0(1.831,-1.114,.39),[[1.697,-1.119,.305],[1.618,-1.235,.352],[1.575,-1.316,.344],[1.479,-1.335,.314]],.006,.68),J0=m0(U0,[[1.323,-1.29,.289],[1.217,-1.283,.34]],.004);m0(U0,[[1.409,-1.422,.364],[1.295,-1.478,.298]],.003),m0(U0,[[1.606,-1.394,.396],[1.571,-1.411,.471]],.003),m0(J0,[[1.113,-1.236,.287],[1.067,-1.141,.277]],.003),m0(J0,[[1.177,-1.403,.337],[1.119,-1.488,.279]],.003),m0(J0,[[1.265,-1.169,.366],[1.319,-1.109,.313]],.003),m0(st,[[1.686,-1.629,.821],[1.727,-1.606,.666]],.002),m0(st,[[1.554,-1.54,.793],[1.531,-1.454,.692]],.002)}for(const R of Y1){const[L,H,$,V]=R;for(let Q=0;Q<3800*T;Q++){const X=c(),K=c(),p0=w0=>(1-K)*(L[w0]+(H[w0]-L[w0])*X)+K*(V[w0]+($[w0]-V[w0])*X),n0=p0(0),M0=p0(1),F0=S(c,-.38,.38),q0=c()*6.28,b0=S(c,.035,.076),r0=Ut(c,2);Math.hypot(n0+154.68,M0-61.42)<.445||Pt(u,n0,.098,M0,F0,q0,0,b0,r0)}}{const R=nt(23422539);for(let L=0;L<3;L++){const H=L*2.4;for(let $=0;$<5;$++){const V=H+S(R,-.35,.39),Q=.094+.016*$+S(R,-.007,.007),X=new _o(1,0);X.scale(S(R,.013,.027),S(R,.007,.014),S(R,.021,.043)),X.rotateY(V+S(R,-.82,.82)),X.translate(rt+Q*Math.sin(V),.095,Wt+Q*Math.cos(V)),b.push(X)}}for(let L=0;L<37;L++){const H=R()*Math.PI*2,$=S(R,.137,.257),V=rt+$*Math.sin(H),Q=Wt+$*Math.cos(H),X=R()<.39,K=Math.floor(S(R,3,8));for(let p0=0;p0<K;p0++){const n0=X?new xt(.29,.19,.058):Ut(R,2),M0=S(R,.022,.047);xn.set(S(R,.43,1.26),H+p0*2.4,S(R,-.21,.21),"YXZ"),t1.set(V+S(R,-.009,.009),.097,Q+S(R,-.009,.009)),$s.set(M0*S(R,1.55,2.65),M0,M0),u.add(Hs.compose(t1,wn.setFromEuler(xn),$s),n0.multiplyScalar(S(R,.61,1.32)))}}}for(const R of[-1,1]){const[L,H]=J(Me,-1.55,R*1.34);for(let Q=0;Q<24;Q++)Pt(h,L,Kt+.08,H,-S(H0,.14,.83),Q*2.4,0,S(H0,.65,1.42),Ut(H0,0));const[$,V]=J(Me,vo-1.65,R*.83);P.obox($,V,1,0,.013,.013,2.82,3.46),W($,2.78,V,.36,325,1,l,.075);for(let Q=0;Q<6;Q++){const X=Q*2.39;for(let K=0;K<11;K++)Pt(l,$+Math.cos(X)*.22,2.73-K*.05,V+Math.sin(X)*.22,2.1,X+K,0,.135,Ut(H0,0))}}Et(-122.57,81.95,7.1),Lt(-138.07,82.45,4.3,2.2,!0),Lt(-142.07,86.45,5.7,3.4,!1),Lt(-139.07,98.45,5.5,2.6,!1);for(const[R,L]of[[-138.53,90.98],[-138,92.04],[-137.45,93.42]])pt(R,L,2.6);mt(-138.64,90.42,-134.84,98.71,1.44,.8);for(let R=0;R<32;R++){const L=R/32,H=-138.39+L*3.68,$=90.36+L*8.22;W(H,S(H0,1.27,1.48),$,S(H0,.21,.32),90,1,l,.085,{col:()=>new xt(.71,.024,.04),frac:.085,sc:v,size:.057})}mt(-134.96,98.59,-136.61,99.59,1.42,.66);for(let R=0;R<9;R++)W(-134.95-R*.2,1.37,98.66+R*.12,.235,80,1,l,.08,{col:()=>new xt(.71,.024,.04),frac:.09,sc:v,size:.055});mt(-135.95,83.3,-125,82.1,1.15,.65),mt(-124.9,82.1,-118.3,83.5,1.14,.69),mt(-118.2,86.22,-117.1,93.57,1.04,.85),mt(-118.6,94.7,-127.7,100.67,.87,.62,.74);for(const[R,L]of[[-123.85,82.46],[-121.22,82.97],[-118.35,87.51],[-118.17,88.23]])pt(R,L,2.38);Lt(-112.4,84.9,5.7,3.3,!1),Et(-111.8,89.3,8.7),j0(-115.2,86.8,5.4);const ft=nt(23612202);for(const R of[-1,1]){const L=(X,K,p0)=>{const[n0,M0]=J(lt,Be.a0+X,R*K);return[n0,it+p0,M0]},H=L(.58,1.18,0),$=L(.26,1.09,1.19),V=L(.205,.99,2.28);A(...H,...$,.031,.019),A(...$,...V,.019,.013);const Q=R>0?6:3;for(let X=0;X<Q;X++){const K=.24+.77*X/(Q-1),p0=R>0&&(X===2||X===4||X===5),n0=L(.095,K+.08,2.47+ft()*.055),M0=L(-.21,K,p0?2.74+ft()*.26:2.45+ft()*.12);A(...V,...n0,.01,.007),A(...n0,...M0,.007,.004);const F0=L(-.25,K-.08,M0[1]-it-.16);A(...M0,...F0,.004,.002);for(const[q0,b0]of[[n0,M0],[M0,F0]])for(let r0=0;r0<29*T;r0++){const w0=ft(),T0=q0[0]+w0*(b0[0]-q0[0]),x0=q0[1]+w0*(b0[1]-q0[1]),m0=q0[2]+w0*(b0[2]-q0[2]);Pt(l,T0,x0,m0,ft()*3,r0*2.4,ft()*6,S(ft,.064,.125),Ut(ft,1).multiplyScalar(S(ft,.78,1.68))),p0&&r0%4===0&&Pt(d,T0,x0,m0,ft()*6,ft()*6,ft()*6,.078,rs(ft))}}}const qt=nt(2361),Tt=(R,L,H=.065)=>{const[$,V]=J(lt,Be.a1-H,R);return[$,it+L,V]},_t=Tt(-.74,.65),kt=Tt(-.49,1.06);A(...Tt(-1.09,0,.2),..._t,.026,.018),A(..._t,...kt,.018,.012);for(const R of[-.96,-.69,-.38,-.16,.31,.72,.94]){const L=Tt(R*.78-.13,S(qt,1.43,1.89)),H=Tt(R,S(qt,1.94,2.24),.1);A(...kt,...L,.008,.005),A(...L,...H,.005,.002);for(let $=0;$<42*T;$++){const V=qt(),Q=L[0]+V*(H[0]-L[0]),X=L[1]+V*(H[1]-L[1]),K=L[2]+V*(H[2]-L[2]);Pt(l,Q,X,K,qt()*3,$*2.4,qt()*6,S(qt,.055,.098),Ut(qt,1))}}const Xt=(R,L,H,$,V,Q,X)=>{const K=L<0||R<0,p0=K?.138:.385,n0=nt(X),M0=new _o(1,3),F0=M0.getAttribute("position"),q0=T0=>Math.sign(T0)*Math.pow(Math.abs(T0),K?.47:.86),b0=p0+V*.42;for(let T0=0;T0<F0.count;T0++){const x0=F0.getX(T0),m0=F0.getY(T0),E0=F0.getZ(T0),G0=Math.sin(8*x0+4*m0+12*E0+X),st=L+$*q0(E0),[U0,J0]=J(R0,-R+H*q0(x0)+.0101*st,st);F0.setXYZ(T0,U0,b0+V*q0(m0)*(.58+.045*G0),J0)}M0.computeVertexNormals(),w.push(M0);const r0=new e0,w0=new e0;for(let T0=0;T0<Q*T;T0++){const x0=3*Math.floor(n0()*F0.count/3);if(r0.fromBufferAttribute(F0,x0).lerp(w0.fromBufferAttribute(F0,x0+1),n0()),r0.lerp(w0.fromBufferAttribute(F0,x0+2),1-Math.sqrt(n0())),r0.y<(K?.198:p0+.004))continue;const m0=te.smoothstep(r0.y,b0,p0+V),E0=Ut(n0,1).multiplyScalar(S(n0,.65,1.28)+.46*m0);K||E0.multiplyScalar(.68),E0.r*=1.18+.3*m0,Pt(p,r0.x,r0.y,r0.z,S(n0,.25,1.82),T0*2.4,n0()*6.28,S(n0,.036,K?.063:.074),E0)}};Xt(1.128,-1.347,.162,.382,.235,2950,28001),Xt(1.38,-1.128,.205,.161,.224,1820,28002),Xt(1.17,1.27,.16,.22,.13,400,29671),Xt(1.46,1.55,.21,.18,.16,460,29672),Xt(1.23,1.91,.19,.22,.19,510,29673);for(const[R,[L,H,$,V]]of[[-1.33,.28,.121,.214],[-.94,.225,.133,.228],[-.55,.3,.141,.239],[-.09,.29,.117,.217],[.32,.23,.129,.215],[.77,.32,.134,.225],[1.27,.32,.12,.205]].entries())Xt(-1.15,L,$,H,V,610,21970+R);const ye=nt(2197),Te=nt(2799),Se=[],Ct=(R,L,H)=>{const[$,V]=J(R0,R+.0101*L,L);return new e0($,H,V)},Jt=(R,L,H)=>{A(R.x,R.y,R.z,L.x,L.y,L.z,H?.005:.009,.002,H?z:Se);const $=new e0,V=Math.round((H?16:24)*T);for(let Q=0;Q<V;Q++){$.lerpVectors(R,L,.09+.91*(Q+1)/V);const X=H?S(Te,.22,1.44):S(Te,1.32,2.68),K=H?S(Te,.031,.068):S(Te,.075,.148),p0=Ut(Te,1).multiplyScalar(S(Te,.54,1.26));H?p0.multiply(new xt(1.74,1.11,1.44)):p0.multiply(new xt(1.48,1.23,1.06)),Pt(H?p:l,$.x,$.y,$.z,X,2.4*Q,Te()*6.28,K,p0)}};for(let R=0;R<28;R++){const L=-1.53+R*.112,H=Ct(1.15,L,.115),$=Ct(S(ye,1.1,1.19),L,S(ye,.19,.28));A(H.x,H.y,H.z,$.x,$.y,$.z,.014,.009);for(let V=0;V<6;V++){const Q=Ct(S(ye,1.01,1.3),L+S(ye,-.096,.096),S(ye,.34,.43)+.027*Math.cos(R*.45));Jt($,Q,!0)}}const he=R=>s0(R.map(([L,H,$,V])=>{const Q=Ct(L,H,$),[X,K]=bt(lt,Q.x,Q.z);return[X,K,$,V]}),Se),Ee=[he([[1.612,-.787,.085,.092],[1.607,-.796,.138,.085],[1.586,-.814,.235,.062],[1.594,-.846,.36,.057],[1.57,-.87,.62,.05],[1.55,-.76,1.07,.056],[1.61,-.89,1.38,.036],[1.64,-1.23,1.57,.021],[1.59,-1.55,1.66,.009]]),he([[1.628,-.965,.09,.063],[1.632,-.974,.138,.058],[1.65,-.976,.217,.044],[1.643,-1.002,.33,.041],[1.65,-1.01,.48,.039],[1.62,-.84,.91,.042],[1.59,-.62,1.24,.037],[1.64,-.21,1.42,.028],[1.62,.36,1.29,.019],[1.66,.85,1.59,.014],[1.61,1.29,1.51,.007]])];he([[1.58,-.82,.27,.018],[1.529,-.78,.163,.029],[1.45,-.74,.113,.008]]),he([[1.59,-.82,.238,.016],[1.627,-.727,.149,.022],[1.66,-.66,.108,.006]]),he([[1.65,-.986,.231,.012],[1.594,-1.033,.154,.022],[1.519,-1.062,.108,.007]]),he([[1.65,-.977,.207,.014],[1.701,-.948,.15,.019],[1.744,-.92,.106,.006]]);const qe=nt(21972799);for(const[R,L]of Ee.entries()){const H=R===0?11:31;for(let $=0;$<H;$++){const V=L.getPointAt((R===0?.59:.38)+(R===0?.41:.62)*$/(H-1)),[Q,X]=bt(R0,V.x,V.z),K=Ct(S(ye,1.38,1.66),X+S(ye,-.13,.13),V.y+S(ye,-.33,.26));Jt(V,K,!1);const p0=V.clone().lerp(K,.64);Jt(p0,Ct(Q-.0101*X-.12,X+S(ye,-.16,.16),K.y+.14),!1);const n0=2+Math.floor(4*qe());for(let M0=0;M0<n0;M0++){const F0=V.clone().lerp(K,S(qe,.22,.98)),q0=Ct(S(qe,1.26,1.62),X+S(qe,-.12,.12),F0.y+S(qe,-.23,.09));Jt(F0,q0,!1)}}}{const R=R1.walls.find(b0=>b0.id===Ps.sign.wall),[L,H]=R.points,$=ee(L,[H[0]-L[0],H[1]-L[1]]),V=(b0,r0,w0)=>{const[T0,x0]=J($,b0,-R.thickness/2-w0);return new e0(T0,r0,x0)},Q=nt(23422286),X=nt(22862342),K=(b0,r0,w0,T0,x0)=>{A(b0.x,b0.y,b0.z,r0.x,r0.y,r0.z,w0,T0);const m0=new e0;for(let E0=0;E0<Math.round(x0*T);E0++){m0.lerpVectors(b0,r0,Q());const G0=Ut(Q,1).multiplyScalar(S(Q,.85,1.72));Pt(l,m0.x,m0.y,m0.z,S(Q,.44,2.62),E0*2.4,S(Q,-.8,.8),S(Q,.041,.083),G0)}},p0=V(1.76,.064,.29),n0=V(1.65,.52,.139),M0=V(1.71,.93,.115),F0=V(1.44,1.34,.136);K(p0,n0,.026,.019,8),K(n0,M0,.019,.014,16),K(M0,F0,.014,.009,25);const q0=[[F0,[[1.18,1.42],[.92,1.38],[.66,1.49],[.46,1.51],[.26,1.43]]],[F0,[[1.23,1.24],[.95,1.3],[.62,1.25],[.41,1.18],[.22,1.08]]],[M0,[[1.35,.84],[1.12,.87],[.92,.76],[.58,.69]]],[n0,[[1.42,.62],[1.15,.6],[.94,.52]]]];for(const[b0,r0]of q0){let w0=b0;for(const[T0,[x0,m0]]of r0.entries()){const E0=V(x0,m0,S(Q,.11,.195));K(w0,E0,.009-.0014*T0,.006-.001*T0,T0===0?19:10);const G0=V(x0+.04,m0+S(Q,-.07,.054),S(Q,.2,.26));K(E0,G0,.003,.001,12);const st=m0>1?5:3;for(let U0=0;U0<st;U0++){const J0=w0.clone().lerp(E0,(U0+.5)/st),[_0]=bt($,J0.x,J0.z),D0=V(_0+S(X,-.035,.075),Math.min(1.51,J0.y+S(X,-.108,.072)),S(X,.206,.312));K(J0,D0,.003,.001,29)}w0=E0}}for(let b0=0;b0<52;b0++){const r0=V(S(Q,1.42,1.95),.07,S(Q,.255,.36)),w0=V(S(Q,1.16,2.17),S(Q,.24,.56),S(Q,.15,.56));K(r0,w0,.007,.002,23)}}{const R=nt(228719),L=nt(228759),H=new _o(1,2),$=H.getAttribute("position"),V=b0=>Math.sign(b0)*Math.pow(Math.abs(b0),.65);for(let b0=0;b0<$.count;b0++){const r0=V($.getX(b0)),w0=V($.getY(b0)),T0=V($.getZ(b0)),[x0,m0]=J(A0,-1.014+.29*r0,-.952+.052*T0),E0=.348-.045*r0+.014*Math.sin(7*r0+3*T0);$.setXYZ(b0,x0,.052+(.5+.5*w0)*(E0-.052),m0)}H.computeVertexNormals(),w.push(H);for(const[b0,r0]of[[-.756,.304],[-.851,.337],[-1.024,.356],[-1.149,.378],[-1.26,.37]])for(let w0=0;w0<9;w0++){const[T0,x0]=J(A0,b0+S(R,-.021,.021),S(R,-.974,-.935)),m0=w0%3-1,[E0,G0]=J(A0,b0+S(R,-.038,.043),-.948+m0*.047+S(R,-.013,.013)),st=r0+S(R,-.032,.023)-.022*Math.abs(m0);A(T0,0,x0,E0,st,G0,.003,.001);for(let U0=0;U0<3;U0++)Pt(l,E0,st,G0,S(R,.46,1.37),w0*1.84+U0*2.14,S(R,-.49,.49),S(R,.029,.048),Ut(R,2))}const Q=new Ko,X=new e0,K=new e0,p0=new e0,n0=new e0,M0=new e0,F0=new Ne,q0=nt(228764);for(let b0=0;b0<$.count;b0+=3){Q.setFromAttributeAndIndices($,b0,b0+1,b0+2).getNormal(K);const r0=-K.x*A0.cx-K.z*A0.cz,w0=K.x*A0.ax+K.z*A0.az,T0=Math.max(.09,r0,-w0,.87*K.y),x0=Math.floor(5400*Math.sqrt(T)*Q.getArea()*T0+L());for(let m0=0;m0<x0;m0++){X.lerpVectors(Q.a,Q.b,L()).lerp(Q.c,1-Math.sqrt(L()));const E0=X.y<.177;if(E0&&(X.y<.074||r0<.15))continue;const G0=E0?q0:L;p0.set(0,1,0),Math.abs(K.y)>.95&&p0.set(1,0,0),p0.cross(K).normalize().applyAxisAngle(K,G0()*6.28).addScaledVector(K,S(G0,.29,.96)).normalize(),n0.crossVectors(p0,K).normalize().applyAxisAngle(p0,S(G0,-.64,.64)),F0.makeBasis(n0,p0,M0.crossVectors(n0,p0));const[st,U0]=bt(A0,X.x,X.z),J0=Math.min(S(G0,.037,.059),.88*(st+1.356),.88*(-.818-U0)),_0=Ut(G0,2).multiplyScalar(S(G0,.65,1.31)+.48*te.smoothstep(X.y,.21,.39));_0.r*=1.23,_0.b*=.63,l.add(F0.scale(M0.setScalar(J0)).setPosition(X),_0)}}}{const R=nt(23582367),L=nt(21962245),H=(r0,w0,T0)=>{const[x0,m0]=J(A0,r0,w0);return new e0(x0,T0,m0)},$=r0=>{s0(r0.map(([m0,E0,G0,st])=>{const[U0,J0]=bt(lt,...J(A0,m0,E0));return[U0,J0,G0,st]}),Se);const[w0,T0,x0]=r0[r0.length-1];return H(w0,T0,x0)},V=(r0,w0,T0,x0)=>A(r0.x,r0.y,r0.z,w0.x,w0.y,w0.z,T0,x0,Se);$([[-1.35,.53,-.035,.072],[-1.354,.54,.18,.052],[-1.39,.49,.85,.043],[-1.36,.56,1.45,.038],[-1.45,.55,2.12,.045]]);const Q=$([[-1.45,.55,2.12,.036],[-1.33,.56,2.36,.029],[-1.05,.47,2.66,.021]]),X=$([[-1.45,.55,2.12,.038],[-1.59,.63,2.43,.03],[-1.82,.65,2.85,.021]]),K=$([[-1.45,.55,2.12,.029],[-1.41,.67,2.53,.023],[-1.53,.87,3.08,.016]]),p0=[[Q,-.862,.51,2.72],[Q,-.96,.73,2.98],[Q,-1.18,.64,3.18],[Q,-1.29,.91,2.92],[Q,-1.33,.37,3.14],[K,-1.13,1.09,3.22],[K,-1.39,.82,3.435],[K,-1.63,.51,3.43],[K,-1.71,1.1,3.16],[K,-1.89,.81,3.448],[X,-1.66,.56,2.81],[X,-1.93,.42,3.15],[X,-2.18,.59,3.01],[X,-2.12,.88,3.31],[X,-2.02,1.09,2.94],[X,-1.99,.56,2.76],[Q,-1.21,.65,2.635],[K,-1.66,.69,3.2],[X,-1.99,.59,3.3]],n0=new e0;for(const[r0,w0,T0,x0]of p0){const m0=H(w0,T0,x0);V(r0,m0,S(R,.009,.015),.006);for(let E0=0;E0<12;E0++){const G0=E0*2.4+S(R,-.44,.44),st=S(R,.072,.213),U0=r0.clone().lerp(m0,S(R,.26,.98)),J0=x0+S(R,-.12,.186),_0=Math.max(Math.min(J0,U0.y)<2.98?.444:.22,T0+st*Math.cos(G0)),D0=H(w0+st*Math.sin(G0),_0,J0);V(U0,D0,.004,.002);const Y0=te.smoothstep(J0,2.68,3.49),ut=Math.round(42*T);for(let yt=0;yt<ut;yt++){const Gt=Math.sqrt((yt+L())/ut);n0.lerpVectors(U0,D0,Gt);const vt=Y0*Gt,Nt=Ut(L,L()<.39+.61*vt?2:1).multiplyScalar(S(L,.73,1.48)+vt*1.17);Nt.r*=1.05+.51*vt,Pt(l,n0.x,n0.y,n0.z,S(L,.38,2.65)-.29*vt,G0+2.4*yt,L()*6.28,S(L,.05,.091),Nt)}}}const M0=H(-1.64,.36,3.124),F0=H(-1.48,-.05,3.018),q0=H(-1.454,-.247,2.862);V(K,M0,.014,.011),V(M0,F0,.011,.009),V(F0,q0,.009,.008);const b0=nt(21962248);for(const[r0,w0,T0,x0]of[[-1.21,-.246,2.775,.159],[-1.336,-.291,2.563,.142],[-1.634,-.258,2.649,.148],[-1.716,-.274,2.761,.142],[-1.153,-.264,2.647,.114],[-1.544,-.234,2.777,.166]]){const m0=H(r0,w0,T0);V(q0,m0,.007,.004);for(let E0=0;E0<7;E0++){const G0=2.4*E0,st=q0.clone().lerp(m0,S(b0,.31,.98)),U0=H(r0+x0*Math.cos(G0),w0+.038*Math.sin(G0),T0+S(b0,-.107,.073));V(st,U0,.003,.0015);const J0=Math.round(34*T);for(let _0=0;_0<J0;_0++){n0.lerpVectors(st,U0,Math.sqrt((_0+b0())/J0));const D0=Ut(b0,b0()<.39?2:1).multiplyScalar(S(b0,.73,1.48));Pt(l,n0.x,n0.y,n0.z,S(b0,.87,2.73),G0+_0*2.4,b0()*6.28,S(b0,.043,.079),D0)}}}}{const R=nt(21962287),L=nt(22872197),H=(q0,b0,r0)=>{const[w0,T0]=J(A0,q0,-r0);return new e0(w0,b0,T0)},$=(q0,b0,r0,w0)=>A(q0.x,q0.y,q0.z,b0.x,b0.y,b0.z,r0,w0),V=H(1.13,.31,.34),Q=H(1.19,1.39,.27),X=H(1.04,1.67,.236),K=H(.82,2.08,.268);$(V,Q,.032,.022),$(Q,X,.022,.016),$(X,K,.016,.011);const p0=[[K,[[.73,2.39],[.54,2.61],[.31,2.68],[.09,2.63],[-.12,2.73],[-.39,2.67]]],[K,[[.93,2.33],[1.19,2.46],[1.43,2.52],[1.77,2.41]]],[X,[[.81,1.92],[.69,1.86],[.65,1.61]]],[Q,[[1.41,1.63],[1.55,1.84],[1.84,1.98]]],[K,[[.66,2.21],[.565,2.06],[.57,1.9],[.61,1.76]]],[K,[[.76,2.33],[.62,2.51],[.37,2.58],[.06,2.58],[-.28,2.6],[-.63,2.49]]],[X,[[1.32,1.84],[1.55,2.04],[1.71,2.16],[1.96,2.07]]]];for(const[q0,b0]of p0){let r0=q0;for(const[w0,[T0,x0]]of b0.entries()){const m0=H(T0,x0,S(R,.295,.359));$(r0,m0,.011-.0015*w0,.009-.0014*w0);const E0=x0>2.3?10:4;for(let G0=0;G0<E0;G0++){const st=r0.clone().lerp(m0,(G0+.5)/E0),U0=H(T0+S(R,-.018,.098),x0+S(R,Math.abs(T0)<.46?-.01:-.075,.132),S(R,.326,.459));$(st,U0,.004,.0018);const J0=new e0;for(let D0=0;D0<Math.round(9*T);D0++)J0.lerpVectors(st,U0,L()),Pt(l,J0.x,J0.y,J0.z,S(L,.42,2.41),D0*2.4,L()*6.28,S(L,.048,.103),Ut(L,1));if(G0%4===0)continue;const _0=rs(L);for(let D0=0;D0<Math.round(13*T);D0++)J0.lerpVectors(st,U0,S(L,.42,1)),Pt(d,J0.x,J0.y,J0.z,L()*6,L()*6,L()*6,S(L,.027,.059),_0.clone().multiplyScalar(S(L,.65,1.34)))}r0=m0}}const n0=nt(228741),M0=nt(219641),F0=[[K,[[.71,2.27],[.53,2.48],[.29,2.58],[.03,2.63],[-.24,2.57],[-.48,2.55],[-.67,2.61],[-.86,2.49],[-1.03,2.34]]],[K,[[1.02,2.24],[1.29,2.27],[1.53,2.41],[1.84,2.31]]],[X,[[1.22,1.88],[1.44,2.11],[1.78,2.18]]],[X,[[.87,1.78],[1.03,2.02],[1.26,2.16],[1.53,2.12]]],[K,[[.96,2.31],[.88,2.56],[.69,2.62],[.47,2.65],[.24,2.68],[.014,2.59],[-.18,2.67],[-.42,2.65],[-.65,2.54]]],[K,[[.61,2.34],[.49,2.52],[.23,2.56],[.04,2.57],[-.21,2.55],[-.43,2.56]]],[K,[[.71,2.27],[.68,2.44],[.88,2.51],[1.07,2.44]]]];for(const[q0,b0]of F0){let r0=q0;for(const[w0,T0]of b0){const x0=H(w0,T0,S(n0,.355,.452));$(r0,x0,r0===q0?.016:.01,.007);for(let m0=0;m0<8;m0++){const E0=r0.clone().lerp(x0,(m0+.5)/8),[G0]=bt(A0,E0.x,E0.z),st=S(n0,-.132,.205),U0=H(G0+S(n0,-.094,.094),Math.max(Math.abs(G0)<.6?2.56:0,E0.y+st),S(n0,.367,.592));$(E0,U0,.004,.0015);const J0=new e0;for(let _0=0;_0<Math.round(24*T);_0++)J0.lerpVectors(E0,U0,M0()),Pt(l,J0.x,J0.y,J0.z,S(M0,.32,2.7),_0*2.4,M0()*6,S(M0,.046,.091),Ut(M0).multiplyScalar(S(M0,.86,1.72)));if(n0()<.17)for(let _0=0;_0<6;_0++)J0.lerpVectors(E0,U0,S(M0,.7,1)),Pt(d,J0.x,J0.y,J0.z,M0()*6,M0()*6,M0()*6,S(M0,.026,.051),rs(M0))}r0=x0}}}{const R=nt(22872196),L=new _o(1,7),H=L.getAttribute("position"),$=r0=>Math.sign(r0)*Math.pow(Math.abs(r0),.58);for(let r0=0;r0<H.count;r0++){const w0=H.getX(r0),T0=H.getY(r0),x0=H.getZ(r0),m0=.014*Math.sin(13*w0+9*x0+8*T0),E0=$(T0),G0=.068*Math.sin(5*w0+1.7*x0)+.044*Math.cos(8*x0-3*w0),st=.86+.545*E0+(.5+.5*E0)*G0,U0=te.smoothstep(E0,-.96,-.08),J0=te.smoothstep(st,.427,.62),_0=J0*te.smoothstep(w0,-.14,.75),D0=1.145+.125*U0+$(w0)*(.47+.111*U0+m0-.055*E0*E0)+_0*(.269-.062*E0+.026*Math.cos(8*x0+4*T0)),Y0=-.56-.04*U0+$(x0)*(.291+.024*U0+m0-.052*E0*E0)-J0*(.042+.029*Math.max(0,-x0))-.026*_0,[ut,yt]=J(A0,D0,Y0);H.setXYZ(r0,ut,st,yt)}L.computeVertexNormals(),w.push(L);const V=new e0,Q=new e0,X=r0=>{const w0=3*Math.floor(r0()*H.count/3);V.fromBufferAttribute(H,w0).lerp(Q.fromBufferAttribute(H,w0+1),r0()),V.lerp(Q.fromBufferAttribute(H,w0+2),1-Math.sqrt(r0()))};for(let r0=0;r0<Math.round(4900*T);r0++){if(X(R),V.y<.522)continue;const w0=te.smoothstep(V.y,.34,1.4),T0=Ut(R,2).multiplyScalar(S(R,.75,1.46)+w0*.69);Pt(l,V.x,V.y,V.z,S(R,.12,2.36),r0*2.4,R()*6.28,S(R,.052,.082),T0)}const K=nt(22872143);for(let r0=0;r0<38;r0++){const w0=.783+.835*(r0+K())/38,T0=.303*te.smoothstep(w0,1.4,1.61),[x0,m0]=J(A0,w0,S(K,-.909,-.849)),[E0,G0]=J(A0,w0+T0+S(K,-.07,.117),S(K,-.995,-.944)),st=S(K,.524,.736),U0=.471;A(x0,.349,m0,x0,U0,m0,.006,.004),A(x0,U0,m0,E0,st,G0,.004,.002);for(let J0=0;J0<Math.round(37*T);J0++){const _0=K(),D0=Ut(K,K()<.44?2:0).multiplyScalar(S(K,.82,1.51));Pt(p,x0+_0*(E0-x0),U0+_0*(st-U0),m0+_0*(G0-m0),S(K,.31,2.24),J0*2.4,K()*6,Math.min(.82*(U0+_0*(st-U0)-.425),S(K,.043,.079)),D0)}}const p0=nt(25402196),n0=nt(21962286);for(let r0=0;r0<340;r0++){X(n0);const[w0,T0]=bt(A0,V.x,V.z);if(V.y<.76||w0>.89||T0>-.51)continue;const[x0,m0]=J(A0,Math.max(.592,w0-S(n0,.08,.175)),T0-.066),E0=V.y+S(n0,-.018,.131);A(V.x,V.y,V.z,x0,E0,m0,.005,.002);for(let G0=0;G0<Math.round(15*T);G0++){const st=n0();Pt(p,V.x+(x0-V.x)*st,V.y+(E0-V.y)*st,V.z+(m0-V.z)*st,S(n0,.27,2.1),G0*2.4,n0()*6,S(n0,.045,.073),Ut(n0,2))}if(r0%2)for(let G0=0;G0<5;G0++)Pt(p,x0,E0,m0,n0()*6,G0*2.4,n0()*6,S(n0,.023,.045),Ut(p0,2))}const M0=nt(21962327);for(let r0=0;r0<192;r0++){X(M0);const[w0,T0]=bt(A0,V.x,V.z);if(V.y<.55||T0>-.77&&V.y<1.25)continue;const[x0,m0]=J(A0,w0+S(M0,-.024,.024),Math.max(-1.023,T0-(T0<-.77?.044:.016))),E0=V.y+S(M0,.012,.061);A(V.x,V.y,V.z,x0,E0,m0,.004,.002);const G0=3+Math.floor(M0()*4),st=T0<-.83&&w0>.89&&E0>.77&&E0<1.24&&(w0>1.58||r0%2===0),U0=Math.abs(w0-.85)<.035&&E0>1.3&&E0<1.4&&T0>-.86&&T0<-.68||Math.abs(w0-1.71)<.08&&E0>1.37&&T0>-.8&&T0<-.71;for(let J0=0;J0<G0;J0++){const _0=S(M0,.68,1.25),D0=st?new xt(.49*_0,.63*_0,.99*_0):Ut(p0,2).multiplyScalar(_0);U0&&D0.setRGB(.42*_0,.56*_0,.95*_0),Pt(st?v:p,x0,E0,m0,S(M0,.15,2.45),J0*2.4+r0,M0()*6.28,S(M0,.021,.044),D0)}}const F0=nt(22872146),q0=new ki,b0=new Ko;q0.direction.set(A0.cx,0,A0.cz);for(const[r0,w0]of[[1.84,.6],[1.79,.7],[1.57,.89],[1.41,1.06],[1.32,1.19],[1.24,.994],[1.15,.814],[1.04,1.117],[.96,1.02],[.891,1.093],[.803,.986],[.776,.575]]){const[T0,x0]=J(A0,r0+S(F0,-.036,.051),-1.12);q0.origin.set(T0,w0-.052,x0);let m0=1/0;for(let U0=0;U0<H.count;U0+=3)b0.setFromAttributeAndIndices(H,U0,U0+1,U0+2),q0.intersectTriangle(b0.a,b0.b,b0.c,!1,Q)&&(m0=Math.min(m0,Q.distanceTo(q0.origin)));if(!Number.isFinite(m0))continue;q0.at(m0,V);const[E0,G0]=J(A0,r0,S(F0,-1.026,-1.011));A(V.x,V.y,V.z,E0,w0,G0,.0038,.002);for(let U0=0;U0<8;U0++){const J0=(U0+F0())*.096,_0=Ut(F0,2).multiplyScalar(S(F0,.83,1.38));Pt(p,V.x+J0*(E0-V.x),V.y+J0*(w0-V.y),V.z+J0*(G0-V.z),S(F0,.33,2.18),U0*2.4,F0()*6,S(F0,.029,.046),_0)}const st=4+Math.floor(4*F0());for(let U0=0;U0<st;U0++){const J0=2.4*U0,_0=.025*Math.sqrt(U0/st),[D0,Y0]=J(A0,r0+_0*Math.cos(J0),-1.036),ut=w0+_0*Math.sin(J0);A(E0,w0,G0,D0,ut,Y0,.0016,.001);const yt=S(F0,.89,1.38);Pt(v,D0,ut,Y0,S(F0,.69,1.84),S(F0,-.43,1.44),J0,S(F0,.016,.027),new xt(.46*yt,.61*yt,1.04*yt))}}}{const R=A0,L=nt(21962287),H=nt(2287591),$=new _o(1,4),V=$.getAttribute("position"),Q=w0=>Math.sign(w0)*Math.pow(Math.abs(w0),.66);for(let w0=0;w0<V.count;w0++){const T0=V.getX(w0),x0=V.getY(w0),m0=V.getZ(w0),E0=.018*Math.sin(7*T0+9*m0+5*x0),G0=1-.24*te.smoothstep(x0,-.36,.91),[st,U0]=J(R,-1-.035*x0+Q(T0)*(.251+E0)*G0,-.43+Q(m0)*(.134+E0)*G0);V.setXYZ(w0,st,.815+Q(x0)*(.462+E0)-.044*T0+.028*m0,U0)}$.computeVertexNormals(),w.push($);const X=$.getAttribute("normal"),K=new e0,p0=new e0,n0=new e0,M0=new e0,F0=new e0,q0=new e0,b0=new Ne,r0=new Ko;for(let w0=0;w0<V.count;w0+=3){r0.setFromAttributeAndIndices(V,w0,w0+1,w0+2),n0.fromBufferAttribute(X,w0);const T0=-n0.x*R.cx-n0.z*R.cz,x0=.18+.82*te.smoothstep(T0,-.45,.68),m0=Math.floor(r0.getArea()*x0*2950*Math.sqrt(T)+L());for(let E0=0;E0<m0;E0++){if(K.lerpVectors(r0.a,r0.b,L()).lerp(r0.c,1-Math.sqrt(L())),K.y<.458)continue;M0.set(0,1,0),Math.abs(n0.y)>.94&&M0.set(1,0,0),M0.cross(n0).normalize().applyAxisAngle(n0,L()*Math.PI);const G0=te.smoothstep(K.y+S(L,-.108,.108),.68,1.32),st=te.smoothstep(.55*n0.y+.36*T0+S(H,-.42,.42),-.25,.93),U0=Ut(L,2).multiplyScalar(S(L,.58,1.12)+.72*st+.19*G0);U0.r*=1.08+.34*st,U0.b*=.61,K.y>1.17&&L()<.1&&U0.setRGB(.37,.13,.036);for(const J0 of[-1,1]){F0.copy(M0).multiplyScalar(J0).applyAxisAngle(n0,S(H,-.51,.51)).addScaledVector(n0,S(L,.26,1.08)),F0.y+=S(L,-.27,.31)+.54*G0,F0.normalize(),q0.crossVectors(F0,n0).normalize().applyAxisAngle(F0,S(L,-.78,.78)),b0.makeBasis(q0,F0,p0.crossVectors(q0,F0));const _0=S(L,.03,.051+.007*G0)*(.93+.18*st)*te.smoothstep(K.y,.39,.49);b0.scale(p0.set(_0*S(H,.68,1.05),_0,_0)).setPosition(K),p.add(b0,U0.clone().multiplyScalar(S(L,.64,1.26)))}}}}const Ve=[l.build("leaves"),p.build("hedge-leaves"),h.build("big-leaves"),d.build("bougainvillea"),v.build("flowers"),f.build("fan-palms"),r.build("feather-palms"),i.build("blades"),u.build("lawn-tufts"),g.build("fallen-petals"),m.build("dry-leaves"),y.build("herbs"),z0.build("elena-straps")];if(P.vertexCount){const R=new Ht(P.build(),e.ironBlack);R.castShadow=!0,R.receiveShadow=!0,a.add(R)}for(const R of Ve)R&&a.add(R);const we=(R,L,H)=>{if(!R.length)return;const $=Js(R),V=new Ht($,L);V.castShadow=!0,V.receiveShadow=!0,V.name=H,a.add(V)};return we(z,e.bark,"trunks"),x.length&&we(x,H1(new xt(.064,.055,.046),"elena-east-bark"),"elena-east-wood"),Se.push(...f0),we(Se,H1(new xt(.31,.245,.18),"cervantes-trained-bark"),"cervantes-trained-wood"),we(k,e.palmBark,"palm-trunks"),we(E,e.foliageCore,"hedge-cores"),we(w,e.foliageCore,"foliage-cores"),we(b,e.soilMound,"soil-mounds"),{group:a,obstacles:I,emitters:D}}function Js(e){const o=[],t=[],n=[],s=[];for(const c of e){const l=(c.index,c),p=o.length/3,h=l.getAttribute("position"),d=l.getAttribute("normal"),v=l.getAttribute("uv");for(let f=0;f<h.count;f++)o.push(h.getX(f),h.getY(f),h.getZ(f)),d?t.push(d.getX(f),d.getY(f),d.getZ(f)):t.push(0,1,0),v?n.push(v.getX(f),v.getY(f)):n.push(0,0);if(l.index)for(let f=0;f<l.index.count;f++)s.push(l.index.getX(f)+p);else for(let f=0;f<h.count;f++)s.push(p+f);c.dispose()}const a=new Lo;return a.setAttribute("position",new be(o,3)),a.setAttribute("normal",new be(t,3)),a.setAttribute("uv",new be(n,2)),a.setIndex(o.length/3>65535?new ar(s,1):new cr(s,1)),a.computeBoundingSphere(),a}let Oe=[],fn=[];function Ro(e,o,t,n,s=28){const a=new ir(e.map(([c,l])=>new De(c,l)),s);return a.translate(o,t,n),a}function $a(e,o,t=0){for(const n of Do)if(qs(n,e,o).d<=n.hw+t)return!0;for(const n of no)if(uo(n,e,o,t))return!0;return e>Ot.x0-t&&e<Ot.x1+t&&o>Ot.z0-t&&o<Ot.z1+t}function O3(){const e=[];for(const t of Do)for(const n of fl(t,t.front))e.push([ho(n)]);e.push([ho(ve(lt,-2.6,po+.01,-It-.3,It+.3))]);for(const{side:t,bays:n}of In)for(const s of n)e.push([ho(ve(lt,s-en/2-.04,s+en/2+.04,t*(It+.25),t*(It+a1+.12)))]);e.push([ho(ve(lt,ze.a0,ze.a1,-ze.hw,ze.hw))]),e.push([ho(ve(lt,Be.a0-.01,Be.a1+.3,-1.7-.32,Be.hw+.32))]),e.push([ho(ve(Ie,-1,co+1.05,-ue-.3,ue+.3))]),e.push([ho([[Ot.x0,Ot.z0],[Ot.x1,Ot.z0],[Ot.x1,Ot.z1],[Ot.x0,Ot.z1]])]);for(const t of Y1)e.push([ho(t)]);e.push([ho(br)]),e.push([ho(ve(f1,-.4,4.55,-.6,.6))]),e.push([ho(ve(Me,-1.2,vo+1.3,-1.65,1.65))]);const o=[];for(let t=0;t<20;t++)o.push([-145.08+Math.cos(t/20*Math.PI*2)*3.2,52.69+Math.sin(t/20*Math.PI*2)*3.2]);return e.push([ho(o)]),e}function ho(e){const o=e.map(s=>[s[0],s[1]]),t=o[0],n=o[o.length-1];return(t[0]!==n[0]||t[1]!==n[1])&&o.push([t[0],t[1]]),o}function Xc(e,o,t){for(const n of e){if(!je(o,t,n[0]))continue;let s=!1;for(let a=1;a<n.length;a++)je(o,t,n[a])&&(s=!0);if(!s)return!0}return!1}function Xo(e){return(o,t,n,s,a,c,l)=>{const p=(t+n)/2,h=(s+a)/2,d=e.p[0]+e.d[0]*p+e.n[0]*h,v=e.p[1]+e.d[1]*p+e.n[1]*h;o.obox(d,v,e.d[0],e.d[1],Math.abs(n-t),Math.abs(a-s),c,l)}}function Y3(e,o,t,n,s,a){const c=(r,i)=>[o.p[0]+o.d[0]*r+o.n[0]*i,o.p[1]+o.d[1]*r+o.n[1]*i],l=c(t,.02),p=c(n,.02),h=c(n,a),d=c(t,a),v=s-a*.38;e.awning.quad([l[0],s,l[1]],[d[0],v,d[1]],[h[0],v,h[1]],[p[0],s,p[1]]),e.awning.quad([d[0],v,d[1]],[d[0],v-.2,d[1]],[h[0],v-.2,h[1]],[h[0],v,h[1]]);const f=Xo(o);for(const r of[t+.05,n-.05])f(e.ironB,r-.01,r+.01,0,a,v-.02,v)}function X3(e,o,t,n,s){const a=Xo(o),c=s/2;ps(e,a,t,.85,n+.1,n+2.15),a(e.timberDark,t-c,t+c,0,.95,n-.12,n);for(const i of[t-c+.1,t,t+c-.1])a(e.timberDark,i-.05,i+.05,0,.85,n-.3,n-.12);a(e.timber,t-c,t+c,.88,.95,n+.95,n+1);for(let i=t-c+.04;i<=t+c-.03;i+=.12)a(e.ironB,i-.009,i+.009,.9,.92,n,n+.95);for(const i of[-1,1]){a(e.timber,t+i*c-.035,t+i*c+.035,0,.95,n+.95,n+1);for(let u=.08;u<.9;u+=.12)a(e.ironB,t+i*c-.009,t+i*c+.009,u-.009,u+.009,n,n+.95)}const l=(i,u)=>[o.p[0]+o.d[0]*i+o.n[0]*u,o.p[1]+o.d[1]*i+o.n[1]*u],p=n+2.55,h=l(t-c-.15,0),d=l(t+c+.15,0),v=l(t+c+.15,1.15),f=l(t-c-.15,1.15),r=Math.hypot(1.15,.42);e.roof.quadUV([f[0],p-.42,f[1]],[v[0],p-.42,v[1]],[d[0],p,d[1]],[h[0],p,h[1]],[0,0],[s+.3,0],[s+.3,r],[0,r]),e.soffit.quad([h[0],p-.05,h[1]],[d[0],p-.05,d[1]],[v[0],p-.46,v[1]],[f[0],p-.46,f[1]]),a(e.terra,t-c-.15,t+c+.15,1.08,1.15,p-.5,p-.42);for(const i of[-1,1])a(e.timberDark,t+i*(c+.05)-.05,t+i*(c+.05)+.05,0,1.05,p-.5,p-.42),a(e.timberDark,t+i*(c+.05)-.04,t+i*(c+.05)+.04,0,.08,p-1.1,p-.42)}function Z3(){const e=document.createElement("canvas");e.width=e.height=128;const o=e.getContext("2d");o.fillStyle="#eee0c3",o.fillRect(0,0,128,128),o.fillStyle=o.strokeStyle="#142354",o.lineJoin=o.lineCap="round",o.fill(new Path2D("M37 91 Q30 78 43 69 L53 63 Q46 48 58 42 L55 31 L67 33 L74 26 L83 31 L96 31 L95 40 L83 44 L84 54 L74 56 Q65 66 67 76 L57 89 L51 99 L59 100 L61 106 L39 106 L44 88 Z")),o.lineWidth=7,o.stroke(new Path2D("M40 78 C4 67 52 47 30 31 C16 22 11 46 25 43 M68 51 Q81 61 92 53 L104 48 M64 57 Q73 77 87 70 L100 65 M58 79 L72 91 L86 89")),o.lineWidth=4,o.stroke(new Path2D("M98 51 L102 43 M98 66 L103 70 M81 89 L86 84 M23 39 L28 48")),o.fillStyle="#ecdfbd",o.fillRect(77,34,4,3),o.translate(64,64);for(let n=0;n<4;n++)o.rotate(Math.PI/2),o.stroke(new Path2D("M-54 -42 Q-57 -56 -42 -54 M-47 -47 L-44 -44"));const t=new K1(e);return t.colorSpace=ec,t.anisotropy=4,At({key:"elena-lion",physical:!0,params:{map:t},surface:`PS pilotSurface(vec3 wp,vec2 uv,vec3 wn) {
      PS s=newPS(); s.rough=.38; s.clear=.46; s.ccRough=.19;
      s.height=.00025*vnoise(wp*130.); return s;
    }`})}function Ea(e,o,t,n,s=e.pane){const a=n-.51,[c,l]=J(o,t,0);for(const p of[-.077,.077])for(const h of[-.077,.077])Rt(e.ironB,o,t+p-.006,t+p+.006,h-.006,h+.006,a,a+.245);if(o===lt){Oe.push(Ro([[0,0],[.017,0],[.019,.007],[.017,.012],[.021,.032],[.021,.043]],c,a+.202,l));for(const[v,f]of[[.252,.132],[.28,.084],[.345,.019]])Oe.push(new Os(f,.004,6,24).rotateX(Math.PI/2).translate(c,a+v,l));const p=ve(o,t-.074,t+.074,-.074,.074);for(let v=0;v<p.length;v++){const[f,r]=p[v],[i,u]=p[(v+1)%p.length];s.quad([f,a,r],[i,a,u],[i,a+.244,u],[f,a+.244,r])}e.ironB.horizontal(ve(o,t-.083,t+.083,-.083,.083),a+.244,!1);let h=ve(o,t-.09,t+.09,-.09,.09),d=a-.012;for(const[v,f]of[[.082,.018],[.074,.018],[.069,.026],[.032,.041],[.023,.041]]){const r=ve(o,t-v,t+v,-v,v);for(let i=0;i<4;++i){const u=(i+1)%4;e.ironB.quad([h[i][0],d,h[i][1]],[h[u][0],d,h[u][1]],[r[u][0],a-f,r[u][1]],[r[i][0],a-f,r[i][1]])}h=r,d=a-f}e.ironB.horizontal(h,d,!1)}else Rt(e.pane,o,t-.074,t+.074,-.074,.074,a,a+.245);Rt(e.ironB,o,t-.09,t+.09,-.09,.09,a-.012,a+.01),Oe.push(Ro([[0,0],[.134,0],[.13,.014],[.07,.041],[.02,.095],[.011,.106],[.011,.23],[.054,.245],[.06,.265]],c,a+.245,l)),o===lt?Oe.push(Ro([[0,0],[.009,.004],[.013,.011],[.009,.019],[.022,.026],[.022,.031]],c,a-.07,l)):Oe.push(Ro([[0,0],[.015,.012],[.013,.032],[.083,.06],[.09,.068]],c,a-.07,l))}function Zc(e,o,t,n,s,a,c,l){const p=[o.d[0]*Math.cos(c)*l+o.n[0]*Math.sin(c),o.d[1]*Math.cos(c)*l+o.n[1]*Math.sin(c)],h=o.p[0]+o.d[0]*t+o.n[0]*.03,d=o.p[1]+o.d[1]*t+o.n[1]*.03,v=h+p[0]*(n/2),f=d+p[1]*(n/2),r=[p[0]*l,p[1]*l];e.timber.obox(v,f,r[0],r[1],n,.035,s,s+.06),e.timber.obox(v,f,r[0],r[1],n,.035,a-.06,a);for(const i of[-1,1])e.timber.obox(v+p[0]*i*(n/2-.025),f+p[1]*i*(n/2-.025),r[0],r[1],.05,.035,s,a);for(let i=s+.08;i<a-.08;i+=.055)e.timber.obox(v,f,r[0],r[1],n-.08,.026,i,i+.035)}function Mo(e,o,t,n,s,a,c,l=e.timber){o(l,t,t+.05,c,c+.035,s,a),o(l,n-.05,n,c,c+.035,s,a),o(l,t,n,c,c+.035,s,s+.06),o(l,t,n,c,c+.035,a-.06,a);for(let h=s+.08;h<a-.08;h+=.055)o(l,t+.04,n-.04,c+.005,c+.035-.004,h,h+.035)}function X1(e,o,t,n,s,a,c,l=!1){const p=n/2+.06,h=.016,d=l?-.005:.01;for(let v=t-p+.05;v<=t+p-.04;v+=.105)o(e.ironG,v-h/2,v+h/2,c-h,c,s-.02,a+.02);for(const v of[s+.05,(s+a)/2,a-.05])o(e.ironG,t-p,t+p,c-h*1.4,c+.004,v-.012,v+.012),o(e.ironG,t-p-.01,t-p+.01,d,c,v-.01,v+.01),o(e.ironG,t+p-.01,t+p+.01,d,c,v-.01,v+.01);if(l)for(const v of[t-p,t+p])o(e.ironG,v-.008,v+.008,c-h,c,s-.02,a+.02);else for(let v=s+.2;v<a-.1;v+=.3)o(e.ironG,t-p-.008,t-p+.008,.02,c,v-.008,v+.008),o(e.ironG,t+p-.008,t+p+.008,.02,c,v-.008,v+.008);o(e.painted,t-p-.08,t+p+.08,0,c+.07,a+.03,a+.1),o(e.painted,t-p-.04,t+p+.04,0,c+.04,a+.1,a+.15),o(e.terra,t-p-.05,t+p+.05,0,c+.05,s-.1,s-.03)}let G1=[];function $r(e,o,t,n){e({obox:(a,c,l,p,h,d,v)=>G1.push([a,c,v,n])},o-.01,o+.01,0,.002,t,t+.01)}function ps(e,o,t,n,s,a){const c=n/2;$r(o,t,s-.11,c+.08);const l=.17;o(e.glass,t-c,t+c,-.02,.006,s,a),o(e.painted,t-c-.12,t-c,0,l,s-.02,a+.12),o(e.painted,t+c,t+c+.12,0,l,s-.02,a+.12),o(e.painted,t-c-.12,t+c+.12,0,l,a,a+.12),o(e.painted,t-c-.17,t+c+.17,0,l-.03,a+.12,a+.17),o(e.timberDark,t-.02,t+.02,0,.02,s,a),o(e.timberDark,t-c,t+c,0,.02,s+(a-s)*.62,s+(a-s)*.62+.04),o(e.terra,t-c-.14,t+c+.14,0,l+.07,s-.06,s),o(e.painted,t-c-.1,t+c+.1,0,l-.02,s-.11,s-.06)}function K3(e,o,t,n,s){const a=n/2,c=2.12,l=s()<.7?e.timber:e.timberDark;o(l,t-a,t+a,-.04,0,0,c);const p=n>1.15?2:1,h=n/p;for(let d=0;d<p;d++){const v=t-a+d*h;for(let f=0;f<3;f++){const r=.18+f*.64;o(l,v+.09,v+h-.09,0,.022,r,r+.52)}o(e.ironB,v+h*(d===0?.85:.15)-.015,v+h*(d===0?.85:.15)+.015,0,.06,1,1.06)}o(e.timberDark,t-a-.09,t-a,-.04,.1,0,c+.09),o(e.timberDark,t+a,t+a+.09,-.04,.1,0,c+.09),o(e.timberDark,t-a-.09,t+a+.09,-.04,.1,c,c+.09),o(e.painted,t-a-.24,t-a-.09,0,.2,0,c+.24),o(e.painted,t+a+.09,t+a+.24,0,.2,0,c+.24),o(e.painted,t-a-.24,t+a+.24,0,.2,c+.09,c+.24),o(e.terra,t-a-.05,t+a+.05,0,.34,0,.11),o(e.ceramic,t+a+.32,t+a+.54,0,.015,1.55,1.72),o(e.coir,t-a+.08,t+a-.08,.36,.86,0,.018),o(e.timberDark,t-a+.06,t+a-.06,.34,.36,0,.02),o(e.painted,t-a-.4,t-a-.32,0,.025,1.18,1.28),o(e.painted,t-a-.385,t-a-.335,0,.012,1.28,2.2),s()<.55&&(o(e.ironG,t+a+.3,t+a+.58,0,.1,1,1.32),$r(o,t+a+.44,1,.13),o(e.ironB,t+a+.34,t+a+.54,.1,.106,1.24,1.26))}function Or(e,o,t,n){o(e.painted,t-.13,t+.13,0,.03,n-.08,n+.08);for(let s=-2;s<=2;s++)o(e.ironB,t-.1,t+.1,0,.035,n+s*.028-.006,n+s*.028+.006)}function Oa(e,o,t,n){o(e.painted,t-.045,t+.045,.04,.13,.12,n-.15);for(let s=.6;s<n-.3;s+=1.2)o(e.ironB,t-.06,t+.06,0,.05,s,s+.03);o(e.painted,t-.05,t+.12,.04,.16,0,.14),o(e.painted,t-.11,t+.11,0,.2,n-.22,n-.12),o(e.painted,t+.16,t+.42,0,.09,.55,.88)}function Yr(e,o){if(Math.hypot(e[0]+158.36,e[1]-52.25)<.001&&Math.hypot(o[0]+161.82,o[1]-54.33)<.001)return"loggia";if(Math.hypot(e[0]+154.24,e[1]-50.96)<.001&&Math.hypot(o[0]+157.84,o[1]-53.13)<.001)return"casements"}function J3(e,o,t){const n=Xo(o),s=(r,i,u=0)=>[o.p[0]+r*o.d[0]+u*o.n[0],i,o.p[1]+r*o.d[1]+u*o.n[1]],a=t?3.01:3.45,c=t?5.035:4.62,l=.1,p=-.17,h=t?.84:.76,d=t?.11:.98,v=d+h+(t?.3:.18),f=(r,i,u,w=u,b=o.H)=>{e.stucco.quadUV(s(i,w),s(r,u),s(r,b),s(i,b),[o.len-i,w],[o.len-r,u],[o.len-r,b],[o.len-i,b])};f(0,o.len,-.02,-.02,a),f(0,d,a),f(d+h,v,a),f(v+h,o.len,a);for(const r of[d,v]){const i=r+h;e.stucco.quad(s(r,a,p),s(r,a),s(r,c),s(r,c,p)),e.stucco.quad(s(i,a),s(i,a,p),s(i,c,p),s(i,c)),n(e.painted,r,i,p,.018,a-.036,a),e.painted.quad(s(r,a-.036),s(r,a-.036,.018),s(i,a-.036,.018),s(i,a-.036));const u=m=>c+4*l*m*(1-m);for(let m=0;m<12;m++){const y=r+h*m/12,M=r+h*(m+1)/12,P=u(m/12),z=u((m+1)/12);f(y,M,P,z),e.stucco.quad(s(y,P,p),s(y,P),s(M,z),s(M,z,p)),e.timberDark.quad(s(M,c-.04,p),s(y,c-.04,p),s(y,P,p),s(M,z,p))}e.glass.quad(s(i,a,p),s(r,a,p),s(r,c-.04,p),s(i,c-.04,p)),n(e.timberDark,r,i,p,-.08,c-.055,c-.024),e.timberDark.quad(s(r,c-.055,p),s(r,c-.055,-.08),s(i,c-.055,-.08),s(i,c-.055,p));for(const m of[r,i-.032])n(e.timberDark,m,m+.032,p,-.08,a,c-.055);const w=t?.385:.345,b=a+.014,g=c-.059;for(const m of[!1,!0]){const y=!t&&m&&r===d?80*Math.PI/180:0,M=Math.cos(y),P=Math.sin(y),z=m?i-.033-w*M:r+.033,x=-.073+w*P,k=(q,_,j)=>s(z+q*M+j*P,_,x-q*P+j*M),[E,,I]=k(0,0,0),D=Xo({p:[E,I],d:[o.d[0]*M-o.n[0]*P,o.d[1]*M-o.n[1]*P],n:[o.n[0]*M+o.d[0]*P,o.n[1]*M+o.d[1]*P]}),T=m?i-.033:r+.033;for(const q of[b+.12,g-.17])n(e.ironB,T-.011,T+.011,-.092,-.052,q,q+.05);const A=.036,C=(q,_,j,F)=>{D(e.timber,q,_,-.019,.019,j,F),e.timber.quad(k(q,j,-.019),k(q,j,.019),k(_,j,.019),k(_,j,-.019))};C(0,A,b,g),C(w-A,w,b,g);const G=(b+g)/2,W=t?21:11;for(const[q,_]of[[b,b+.05],[G-.03,G+.03],[g-.05,g]])C(A,w-A,q,_);for(const q of[b+.05,G+.03])for(let _=0;_<W;_++){const j=q+.003+_*(t?.0425:.041),F=A,B=w-A;e.timber.quad(k(B,j,.015),k(F,j,.015),k(F,j+.032,-.014),k(B,j+.032,-.014)),e.timberDark.quad(k(F,j,.015),k(B,j,.015),k(B,j+.026,-.014),k(F,j+.026,-.014)),e.timberDark.quad(k(F,j+.026,-.014),k(B,j+.026,-.014),k(B,j+.032,-.014),k(F,j+.032,-.014))}}}}function Q3(e,o){const t=Xo(o),n=(g,m,y)=>[o.p[0]+g*o.d[0]+y*o.n[0],m,o.p[1]+g*o.d[1]+y*o.n[1]],s=(g,m,y,M,P,z,x)=>{t(g,m,y,M,P,z,x),g.quad(n(m,z,M),n(m,z,P),n(y,z,P),n(y,z,M))},a=2.96,c=5.16,l=o.len-.095,p=g=>o.len-.126*g,h=(g,m,y)=>{const M=A=>[n(0,A,0),n(o.len,A,0),n(p(.945),A,.945),n(0,A,.945)],[P,z,x,k]=M(m),[E,I,D,T]=M(y);g.quad(P,k,x,z),g.quad(E,I,D,T),g.quad(x,k,T,D),g.quad(k,P,E,T),g.quad(z,x,D,I)};h(e.painted,a-.17,a-.025),h(e.terra,a-.025,a),s(e.timberDark,0,l,.77,.895,c,c+.105),s(e.painted,0,l,.79,.946,c+.105,c+.21),s(e.painted,0,l,.93,.967,c+.116,c+.139);const d=[.19,1.31,2.52,l-.19];for(const g of d){s(e.timber,g-.05,g+.05,.78,.88,a,c-.068);for(const[m,y]of[[-.068,.079],[-.043,.114],[-.018,.15]])s(e.timberDark,g-y,g+y,.763,.895,c+m,c+Math.min(0,m+.025))}const v=(g,m)=>{s(e.timber,g,m,.803,.863,a+.845,a+.89),s(e.timber,g,m,.807,.859,a+.055,a+.09);const y=Math.ceil((m-g)/.115);for(let M=1;M<y;M++){const P=g+(m-g)*M/y;t(e.timberDark,P-.012,P+.012,.818,.848,a+.09,a+.845)}};let f=0;for(const g of d)v(f,g-.05),f=g+.05;v(f,l);const r=.99,i=o.H-.09,u=c+.21,w=g=>n(g*o.len/p(r),i-.085,0),b=g=>n(g,u-.085,r);e.soffit.quad(w(0),b(0),b(p(r)),w(p(r)));for(let g=0;g<17;g++){const m=p(r)/17,y=M=>.038*(1-Math.cos(M*Math.PI/3));for(let M=0;M<6;M++){const P=(g+M/6)*m,z=(g+(M+1)/6)*m,x=y(M),k=y(M+1),E=n(P*o.len/p(r),i+x,0),I=n(z*o.len/p(r),i+k,0),D=n(z,u+k,r),T=n(P,u+x,r);e.eaveClay.quad(E,I,D,T);const A=n(P,u+x-.032,r),C=n(z,u+k-.032,r);e.eaveClay.quad(C,A,T,D),e.painted.quad(b(z),b(P),A,C),!g&&!M&&e.painted.quad(b(P),w(P),E,T),g===16&&M===5&&e.painted.quad(w(z),b(z),D,I)}}}function t5(e,o,t){const n=Xo(o),s=o.len;if(s<2.4)return;const a=Math.max(1,Math.floor((s-.6)/2.7)),c=s/a,l=gr.some(({facade:h})=>[o.p,o.q].every(([d,v])=>h.some(([f,r])=>Math.hypot(d-f,v-r)<.001))),p=o.H>4.5;for(let h=0;h<a;h++){const d=c*(h+.5),v=t(),f=v<.62&&t()<.55;if(!l&&v<.62?(ps(e,n,d,.8,1,2),f?(Mo(e,n,d-.41,d-.01,1.01,1.99,.03,e.shutterG),Mo(e,n,d+.01,d+.41,1.01,1.99,.03,e.shutterG)):(Mo(e,n,d-.98,d-.56,1.01,1.99,0,e.shutterG),Mo(e,n,d+.56,d+.98,1.01,1.99,0,e.shutterG))):!l&&v<.8&&(ps(e,n,d,.5,1.45,1.95),X1(e,n,d,.5,1.45,1.95,.1)),p&&t()<.85){const r=t()<.5;Yr(o.p,o.q)||(ps(e,n,d,.8,3.55,4.75),r?(Mo(e,n,d-.98,d-.56,3.56,4.74,0,e.shutterG),Mo(e,n,d+.56,d+.98,3.56,4.74,0,e.shutterG)):(Mo(e,n,d-.41,d-.01,3.56,4.74,.03,e.timber),Mo(e,n,d+.01,d+.41,3.56,4.74,.03,e.timber)))}t()<.3&&Or(e,n,d+.9,.3)}s>3&&t()<.6&&Oa(e,n,s-.25,o.H)}function e5(e,o,t,n,s){e.stucco.obox(o,t,1,0,.6,.48,n,n+s),e.painted.obox(o,t,1,0,.7,.58,n+s,n+s+.06);for(const a of[-1,1])e.painted.obox(o+a*.24,t,1,0,.1,.4,n+s+.06,n+s+.3);e.terra.obox(o,t,1,0,.8,.66,n+s+.3,n+s+.36),e.roof.obox(o,t,1,0,.74,.6,n+s+.36,n+s+.44)}function o5(e,o,t,n){ps(e,o,t,.85,n+.1,n+2.15),o(e.painted,t-.85,t+.85,0,.55,n-.1,n),o(e.ironB,t-.85,t+.85,.5,.54,n+.92,n+.96);for(let s=t-.82;s<=t+.83;s+=.11)o(e.ironB,s-.007,s+.007,.515,.53,n,n+.93);o(e.ironB,t-.86,t-.84,0,.54,n+.92,n+.96),o(e.ironB,t+.84,t+.86,0,.54,n+.92,n+.96)}function s5(e,o,t,n,s,a){o(e.ironB,t-.015,t+.015,0,.26,n+.33,n+.36),o(e.ironB,t-.04,t+.04,0,.02,n+.2,n+.42),o(e.lantern,t-.07,t+.07,.17,.31,n,n+.28),o(e.ironB,t-.095,t+.095,.145,.335,n+.28,n+.33),o(e.ironB,t-.05,t+.05,.19,.29,n+.33,n+.38),o(e.ironB,t-.08,t+.08,.16,.32,n-.04,n);const c=a.p[0]+a.d[0]*t+a.n[0]*.24,l=a.p[1]+a.d[1]*t+a.n[1]*.24;s.push({x:c,y:n+.14,z:l,hanging:!1})}function n5(e,o,t,n,s,a){const{at:c,y:l}=D1.lamp,p=l-.12,h=l+.27,d=Xo(o),v=(z,x,k)=>[o.p[0]+o.d[0]*(c+z)+o.n[0]*x,k,o.p[1]+o.d[1]*(c+z)+o.n[1]*x],[f,,r]=v(0,a,p);d(e.ironB,c-.05,c+.05,0,.025,p-.32,p-.035),d(e.ironB,c-.014,c+.014,.022,a+.012,p-.109,p-.085);const i=[[.018,-.29],[a-.16,-.2],[a-.04,-.13],[a,-.16],[a-.025,-.22],[a-.076,-.2],[a-.056,-.17]].map(([z,x])=>new e0(...v(0,z,p+x)));Oe.push(new o1(new l1(i),24,.011,6,!1)),Oe.push(Ro([[.016,0],[.025,.015],[.025,.057],[.044,.079]],f,p-.104,r));const u=new Bt,w=(z,x)=>[v(-z,a-z,x),v(z,a-z,x),v(z,a+z,x),v(-z,a+z,x)],b=w(.079,p),g=w(.142,h),m=w(.167,h+.03),y=w(.063,h+.164);for(let z=0;z<4;z++){const x=(z+1)%4;u.quad(b[z],b[x],g[x],g[z]),e.ironB.quad(m[z],m[x],y[x],y[z]);const k=new Pi(new e0(...b[z]),new e0(...g[z]));Oe.push(new o1(k,1,.012,6,!1))}for(const[z,x,k]of[[.092,p-.026,p],[.17,h,h+.03],[.066,h+.164,h+.195]])d(e.ironB,c-z,c+z,a-z,a+z,x,k);Oe.push(Ro([[.035,0],[.034,.01],[.013,.026],[0,.04]],f,h+.195,r));const M=new Ht(u.build(),At({key:"elena-corner-frost",transparent:!0,params:{transparent:!0,depthWrite:!1,side:qo},surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  float haze = fbm3(wp*29.);
  s.albedo = vec3(.61,.65,.63)*(.73+.42*haze);
  s.alpha = .50+.19*haze;
  s.rough = .31;
  return s;
}`}));M.name="elena-corner-frost",M.receiveShadow=!0;const P=new Ht(Ro([[.021,0],[.021,.055],[.044,.101],[.042,.133],[0,.161]],f,p,r,12),n.ceramicWhite);P.name="elena-corner-unlit-globe",t.add(M,P),s.push({x:f,y:p+.11,z:r,hanging:!1})}function a5(e,o,t,n){const s=Xo(o),a=o.len;if(a<1.4)return;const c=Math.max(1,Math.floor((a-.6)/2.5)),l=a/c,p=o.H>4.5;for(let h=0;h<c;h++){const d=l*(h+.5),v=t();if(v<.42?(ps(e,s,d,.95,.85,1.95),t()<.6&&(Mo(e,s,d-.46,d-.01,.86,1.94,.008),Mo(e,s,d+.01,d+.46,.86,1.94,.008)),X1(e,s,d,.95,.85,1.95,.26),t()<.5&&Or(e,s,d+.85,.32)):v<.62?K3(e,s,d,t()<.5?1:1.4,t):v<.78&&(ps(e,s,d,.6,1.25,1.85),X1(e,s,d,.6,1.25,1.85,.12)),o.kind==="pool"&&v<.78&&t()<.6&&Y3(e,o,d-Math.min(1,l*.42),d+Math.min(1,l*.42),2.45,1.15),p&&o.kind==="pool"&&t()<.5)X3(e,o,d,3.3,Math.min(1.9,l*.8));else if(p){const f=t();if(f<.55){ps(e,s,d,.9,3.55,4.85);const r=Kc(t)*1.3+.15,i=Kc(t)*1.3+.15;Zc(e,o,d-.58,.46,3.55,4.85,Math.PI-r,1),Zc(e,o,d+.58,.46,3.55,4.85,i,1)}else f<.75?o5(e,s,d,3.3):f<.85&&(ps(e,s,d,.9,3.55,4.85),Mo(e,s,d-.46,d-.01,3.56,4.84,.06),Mo(e,s,d+.01,d+.46,3.56,4.84,.06))}h%3===1&&t()<.7&&s5(e,s,Math.min(a-.3,d+l*.5),2.25,n,o)}a>3&&t()<.75&&Oa(e,s,.25,o.H),a>7&&t()<.5&&Oa(e,s,a-.25,o.H)}function Kc(e){return e()}function c5(e,o){const t=Xo(o);t(e.stucco,-.02,o.len+.02,-.22,0,o.H,o.H+.55),t(e.painted,-.04,o.len+.04,-.25,.04,o.H+.55,o.H+.62)}function Wn(e,o,t=1){const s=Math.max(.7,Math.min(2.2,t)),a=(.55+s)*.4,c=o.H-.06,l=(i,u)=>[o.p[0]+o.d[0]*i+o.n[0]*u,o.p[1]+o.d[1]*i+o.n[1]*u],p=l(-.05,.55),h=l(o.len+.05,.55),d=l(o.len+.05,-s),v=l(-.05,-s),f=Math.hypot(.55+s,a);e.roof.quadUV([p[0],c,p[1]],[h[0],c,h[1]],[d[0],c+a,d[1]],[v[0],c+a,v[1]],[0,0],[o.len+.1,0],[o.len+.1,f],[0,f]),e.soffit.quad([h[0],c-.05,h[1]],[p[0],c-.05,p[1]],[v[0],c+a-.05,v[1]],[d[0],c+a-.05,d[1]]),e.soffit.quad([p[0],c-.05,p[1]],[h[0],c-.05,h[1]],[d[0],c+a-.05,d[1]],[v[0],c+a-.05,v[1]]);const r=Xo(o);for(let i=.18;i<o.len-.1;i+=.5)r(e.timberDark,i-.04,i+.04,0,.55-.12,c-.13,c-.05);r(e.timberDark,-.05,o.len+.05,.55-.08,.55-.02,c-.12,c-.02),r(e.eaveClay,-.05,o.len+.05,.55-.05,.55+.035,c-.025,c+.06);{const[i,u]=[o.p[0]+o.n[0]*.5800000000000001,o.p[1]+o.n[1]*.5800000000000001];for(let w=.1;w<0;w+=.21){const b=new yo(.036,.04,.05,12,1,!1);b.rotateX(Math.PI/2),b.rotateY(Math.atan2(o.n[0],o.n[1])),b.translate(i+o.d[0]*w-o.n[0]*.028,c+.018,u+o.d[1]*w-o.n[1]*.028),fn.push(b)}}r(e.stucco,-.05,o.len+.05,-s-.14,-s+.02,o.H-.1,c+a),r(e.terra,-.06,o.len+.06,-s-.12,-s+.1,c+a-.02,c+a+.07),r(e.terra,-.06,o.len+.06,-s-.08,-s+.06,c+a+.07,c+a+.12);for(const i of[-.05,o.len+.05]){const u=l(i,.55),w=l(i,-s);e.stucco.quad([u[0],c-.05,u[1]],[w[0],c-.05,w[1]],[w[0],c+a-.03,w[1]],[u[0],c-.03,u[1]]),e.stucco.quad([u[0],c-.03,u[1]],[w[0],c+a-.03,w[1]],[w[0],c-.05,w[1]],[u[0],c-.05,u[1]])}}function Ws(e,o,t,n,s,a,c,l){const p=new Ss;p.moveTo(-t,n),p.lineTo(-a,n),p.lineTo(-a,c),p.absarc(0,c,a,Math.PI,0,!0),p.lineTo(a,n),p.lineTo(t,n),p.lineTo(t,s),p.lineTo(-t,s),p.lineTo(-t,n);const h=new Ns(p,{depth:l,bevelEnabled:!1,curveSegments:28}),[d,v]=J(e,o,0),f=new Ne().makeBasis(new e0(e.az,0,-e.ax),new e0(0,1,0),new e0(e.ax,0,e.az));return f.setPosition(d,0,v),h.applyMatrix4(f),h}function Rt(e,o,t,n,s,a,c,l){const[p,h]=J(o,(t+n)/2,(s+a)/2);e.obox(p,h,o.ax,o.az,n-t,a-s,c,l)}function r5(e){const o=new Bt,t=new go;t.name="architecture";const n=new Bt,s={stucco:new Bt,painted:new Bt,glass:new Bt,timber:new Bt,timberDark:new Bt,ironG:new Bt,ironB:new Bt,terra:new Bt,eaveClay:new Bt,roof:new Bt,lantern:new Bt,ceramic:new Bt,rubber:new Bt,soffit:new Bt,pane:new Bt,awning:new Bt,shutterG:new Bt,coir:new Bt,hose:new Bt},a=[],c=[],l=[],p=[],h=ee(Ce.origin,Ce.along),d=[];Oe=[],fn=[],G1=[];const v=O3();for(const N of c2)v.push([ho(N)]);const f=q1.filter(N=>!N.passage||N.passage==="Calle Elena covered walkway").map(N=>[ho(N.ring),...N.holes.map(ho)]);let r=[];try{r=dc.difference(dc.union(f[0],...f.slice(1)),...v)}catch(N){console.warn("pilot: clipping failed",N),r=f.map(Y=>Y)}const i=(N,Y)=>{for(const s0 of q1)if(je(N,Y,s0.ring)){const f0=Ls(s0.id)/4294967296;return s0.floors>=2?5.75+f0*.5:s0.floors===1?3.15+f0*.3:2.6}return 5.9};for(const N of r){const Y=N[0];if(Math.abs(ko(Y))<1.5)continue;let s0=0,f0=0;for(const I0 of Y)s0+=I0[0],f0+=I0[1];s0/=Y.length,f0/=Y.length;let S0=i(s0,f0);if(!je(s0,f0,Y)){const I0=Y[0],W0=Y[1];S0=i((I0[0]+W0[0])/2+.01,(I0[1]+W0[1])/2+.01)}s.stucco.seed=Ls(String(s0.toFixed(1)))%997/997;const v0=nt(Ls(s0.toFixed(1)+"/"+f0.toFixed(1)))()<.62,P0=N.map((I0,W0)=>{const L0=I0.slice(0,-1),B0=ko(L0);return(W0===0?B0>0:B0<0)?L0:L0.slice().reverse()});for(const I0 of P0)for(let W0=0;W0<I0.length;W0++){const L0=I0[W0],B0=I0[(W0+1)%I0.length],at=B0[0]-L0[0],O0=B0[1]-L0[1],Z=Math.hypot(at,O0);if(Z<.05)continue;const u0=[at/Z,O0/Z],g0=[u0[1],-u0[0]],[N0,ot]=bt(Fe,(L0[0]+B0[0])/2,(L0[1]+B0[1])/2),St=N0>-2&&N0<32&&Math.abs(ot)<12?n:s.stucco,Lt=Yr(L0,B0);Lt?J3(s,{p:L0,d:u0,n:g0,len:Z,H:S0},Lt==="loggia"):St.quad([B0[0],-.02,B0[1]],[L0[0],-.02,L0[1]],[L0[0],S0,L0[1]],[B0[0],S0,B0[1]],0,-.02);const Et=(L0[0]+B0[0])/2+g0[0]*.5,j0=(L0[1]+B0[1])/2+g0[1]*.5;if(r2(Et,j0))continue;let K0="back";for(const ft of Do)qs(ft,Et,j0).d<ft.front+.6&&(K0="lane");Et>Ot.x0&&Et<Ot.x1&&j0>Ot.z0&&j0<Ot.z1&&(K0="pool");{const ft=j0>68?Ba:Fa,qt=ft[0]-Et,Tt=ft[1]-j0,_t=Math.hypot(qt,Tt);K0==="back"&&_t<30&&(qt*g0[0]+Tt*g0[1])/_t>.55&&Z>2.5&&(K0="pool")}const ht=uo(no[0],Et,j0,.6)||uo(no[1],Et,j0,.8)||uo(no[3],Et,j0,.8);ht&&(K0="back");const et=Fi(Et,j0)?Bo([...Object.values(s).map(ft=>ft.idx),Oe,fn,c,G1]):void 0,pt={p:L0,q:B0,d:u0,n:g0,len:Z,H:S0,kind:K0};let mt=.2;{const ft=(L0[0]+B0[0])/2,qt=(L0[1]+B0[1])/2;for(;mt<8&&je(ft-g0[0]*mt,qt-g0[1]*mt,Y);)mt+=.2}if(K0==="back"&&!ht&&I0===P0[0]&&Z>2.4){const ft=(L0[0]+B0[0])/2+g0[0]*1.6,qt=(L0[1]+B0[1])/2+g0[1]*1.6;let _t=ft>Un.x0-12&&ft<Un.x1+12&&qt>Un.z0-12&&qt<Un.z1+12&&!Xc(r,ft,qt);for(const kt of no)uo(kt,ft,qt,.6)&&(_t=!1);_t&&t5(s,pt,nt(Ls("b"+L0[0].toFixed(2)+","+L0[1].toFixed(2))))}if(K0==="lane"||K0==="pool"){const ft=nt(Ls(L0[0].toFixed(2)+","+L0[1].toFixed(2)));a5(s,pt,ft,c),ft()<.35&&Z>2&&l.push({p:L0,q:B0,n:g0,top:Math.min(S0,3.2)})}W0<0||I0!==P0[0]||(v0||K0==="lane"||K0==="pool"?Z>.8&&Wn(s,pt,mt/2-.05):Lt==="loggia"?Q3(s,pt):Z>.3&&c5(s,pt)),et==null||et()}if(v0&&Math.abs(ko(Y))>28&&je(s0,f0,Y)){const I0=nt(Ls("ch"+s0.toFixed(1))),W0=s0+(I0()-.5)*1.5,L0=f0+(I0()-.5)*1.5;je(W0,L0,Y)&&e5(s,W0,L0,S0-.1,1.7+I0()*.5)}try{s.painted.horizontal(P0[0],S0,!0,void 0,P0.slice(1))}catch{}}const u=lt,w=6.15,b=po;s.painted.horizontal(ve(u,0,b,-It-.26,It+.26),us,!1),Rt(s.stucco,u,0,b,-It-.3,It+.3,us,w);const{risers:g,rampLength:m,rampAcross:y}=Ye.level,M=(N,Y,s0,f0)=>{const S0=ve(u,N,Y,s0,f0);for(let v0=0;v0<4;v0++){const[P0,I0]=S0[v0],[W0,L0]=S0[(v0+1)%4];s.terra.quad([P0,0,I0],[P0,it,I0],[W0,it,L0],[W0,0,L0])}s.terra.horizontal(S0,0,!1)};M(g[2]+.04,b,-It,y[0]),M(Ye.level.rampLength,b,y[0],It),M(ze.a0,ze.a1,-ze.hw,ze.hw);const P=it/g.length;for(let N=0;N<2;N++){const Y=g[N];Rt(s.painted,u,Y,g[N+1],-It,y[0],0,(N+1)*P-.03),Rt(s.terra,u,Y+.04,g[N+1],-It,y[0],(N+1)*P-.03,(N+1)*P),Rt(s.painted,u,Y,Y+.04,-It,y[0],(N+1)*P-.03,(N+1)*P+.004)}Rt(s.painted,u,g[2],g[2]+.04,-It,y[0],0,it+.004);{const N=y[0],Y=It,s0=J(u,0,N),f0=J(u,0,Y),S0=J(u,m,N),v0=J(u,m,Y);s.rubber.quad([s0[0],.005,s0[1]],[f0[0],.005,f0[1]],[v0[0],it,v0[1]],[S0[0],it,S0[1]]),s.painted.quad([s0[0],0,s0[1]],[S0[0],0,S0[1]],[S0[0],it,S0[1]],[s0[0],.005,s0[1]])}const z=[];z.push(Ws(u,-.3,It+.3,0,w,It-.05,1.72,.3)),z.push(Ws(u,b-.3,It+.3,it-.01,w,1.15,it+1.42,.32));for(const[N,Y]of[[b-.36,b-.3],[b+.02,b+.08]])for(const s0 of[-1,1]){const f0=s0<0?-It:1.15,S0=s0<0?-1.15:It;Rt(s.painted,u,N,Y,f0,S0,it+1.37,it+1.45),s.painted.horizontal(ve(u,N,Y,f0,S0),it+1.37,!1)}for(const N of[-1,1])Rt(s.painted,u,b-.36,b+.08,N*1.15-.04,N*1.15+.04,it+1.37,it+1.45);for(const N of[-1,1])Rt(s.painted,u,-.36,-.28,N*(It-.05),N*(It+.3),1.67,1.75);const x=ze;Rt(s.stucco,u,x.a0,x.a1+.3,-x.hw-.3,-x.hw,0,3.4);const k=(N,Y,s0,f0,S0,v0,P0)=>{const I0=S0>0?Math.min(s0,x.a1-.205):s0;Rt(N,u,Y,I0,x.hw-S0,x.hw-f0,v0,P0),v0>0&&N.horizontal(ve(u,Y,I0,x.hw-S0,x.hw-f0),v0,!1)},E=.165;k(s.stucco,x.a0,x.a1+.3,-.3,-E,0,3.4);let I=x.a0;for(const[N,Y,s0,f0]of[[10.55,.38,2.48,.18],[11.78,.3,2.33,.13]]){const S0=N-Y,v0=N+Y;k(s.stucco,I,S0,-E,0,0,3.4),k(s.terra,S0,v0,-E,0,0,it+.04);const P0=new Ss;P0.moveTo(-Y,s0),P0.quadraticCurveTo(0,s0+2*f0,Y,s0),P0.lineTo(Y,3.4),P0.lineTo(-Y,3.4),P0.closePath();const I0=new Ns(P0,{depth:E,bevelEnabled:!1,curveSegments:16}),[W0,L0]=J(u,N,x.hw);I0.applyMatrix4(new Ne().makeBasis(new e0(u.ax,0,u.az),new e0(0,1,0),new e0(u.cx,0,u.cz)).setPosition(W0,0,L0)),z.push(I0);for(let B0=0;B0<8;B0++){const at=1.38+.084*B0;k(s.ceramic,N-.04,N+.04,-E,-E+.012,at,at+.081)}I=v0}k(s.painted,11.4,12.16,0,.07,2.52,2.63),k(s.painted,11.36,12.17,0,.1,2.63,2.68),k(s.stucco,I,12.33,-E,0,0,3.4),k(s.stucco,12.71,x.a1+.3,-E,0,0,3.4),k(s.stucco,12.33,12.71,-E,0,0,.82),k(s.stucco,12.33,12.71,-E,0,2.46,3.4),k(s.timberDark,12.33,12.71,-E,-.12,.82,2.46),X1(s,k,12.52,.38,.85,2.43,.095,!0);const D=Fn.opening/2+Fn.pierWidth/2,T=.075,A=D-Fn.pierWidth/2,C=(A+T)/2,G=it+2,W=G-it-.06,q=W/2,_=x.a1;for(const N of[-D,0,D]){const Y=N===0?T:Fn.pierWidth/2;Rt(s.painted,u,_-.13,_+.13,N-Y,N+Y,it,G),Rt(s.painted,u,_-.17,_+.17,N-Y-.04,N+Y+.04,G-.055,G)}const j=(N,Y,s0,f0,S0,v0)=>{const P0=I0=>{const W0=Math.abs(I0),L0=W0<f0?W0/f0:1+(W0-f0)/(s0-f0);return S0+v0*(.74-.26*Math.cos(L0*Math.PI))};for(const I0 of[!1,!0]){const W0=new Ss,L0=I0?.36:.28;W0.moveTo(-s0,I0?P0(-s0)-.044:S0);for(let Z=1;Z<=24;Z++){const u0=s0*(Z/12-1);W0.lineTo(u0,I0?P0(u0)-.044:S0)}for(let Z=24;Z>=0;Z--){const u0=s0*(Z/12-1);W0.lineTo(u0,P0(u0)-(I0?0:.044))}W0.closePath();const B0=new Ns(W0,{depth:L0,bevelEnabled:!1}),[at,O0]=J(u,N-L0/2,Y);B0.applyMatrix4(new Ne().makeBasis(new e0(-u.cx,0,-u.cz),new e0(0,1,0),new e0(u.ax,0,u.az)).setPosition(at,0,O0)),z.push(B0)}};j(_,0,x.hw,C,G,.16);for(const N of[-1,1]){const Y=N*C,s0=(A-T)/2,f0=Y-.0425,S0=Y+.0425,v0=G+.014;Rt(s.ironB,u,_-.151,_-.138,f0,S0,v0,v0+.08),s.ironB.horizontal(ve(u,_-.151,_-.138,f0,S0),v0,!1);const P0=(L0,B0,at,O0)=>Rt(s.ironB,u,_-B0,_+B0,Y+L0-B0,Y+L0+B0,it+at,it+O0);for(const L0 of[-1,1]){P0(L0*(s0-.02),.019,.05,W);const B0=L0*(s0-.02)*.63;P0(B0,.011,.05,q-.042),P0(B0,.011,q+.042,W);const[at,O0]=J(u,_,Y+B0),Z=new Os(.045,.01,6,16);Z.rotateY(Math.atan2(-u.cz,u.cx)).translate(at,it+q,O0),Oe.push(Z),P0(L0*(s0-.02)*.31,.009,.05,W);for(const u0 of[-1,1]){const g0=[[0,0],[.074,.042],[.107,.121],[.081,.153],[.055,.13],[.07,.106],[.089,.12]].map(([N0,ot])=>{const[St,Lt]=J(u,_,Y+L0*N0);return new e0(St,it+q+u0*ot,Lt)});Oe.push(new o1(new l1(g0),14,.007,5,!1))}}P0(0,.01,.05,W);const I0=Y+N*(s0-.02),W0=Y-N*(s0-.055);Rt(s.ironB,u,_-.041,_+.029,W0-.05,W0+.05,it+q-.15,it+q+.025);for(const L0 of[.17,W-.405]){Rt(s.ironB,u,_-.031,_+.031,I0-.049,I0+.049,it+L0,it+L0+.045);const[B0,at]=J(u,_-.028,I0);Oe.push(Ro([[0,0],[.014,0],[.014,.081],[.017,.085],[0,.095]],B0,it+L0-.02,at,10))}for(const L0 of[.05,W-.045])Rt(s.ironB,u,_-.034,_+.034,Y-s0,Y+s0,it+L0,it+L0+.045)}const F=Be,B=it+2.25;for(const N of[-1,1]){const Y=(S0,v0,P0,I0,W0,L0,B0)=>Rt(S0,u,v0,P0,N>0?I0:-W0,N>0?W0:-I0,L0,B0);Y(s.stucco,F.a0,F.a1+.3,F.hw,F.hw+.3,0,B),Y(s.painted,F.a0,F.a1+.3,F.hw-.04,F.hw+.34,B,B+.07),Y(s.painted,F.a0+.3,F.a1-.3,F.path,F.path+.1,it,it+.16);const s0=J(u,N>0?F.a0+.4:F.a1-.4,N*F.hw),f0=J(u,N>0?F.a1-.4:F.a0+.4,N*F.hw);l.push({p:s0,q:f0,n:[-u.cx*N,-u.cz*N],top:B+.05});for(let S0=F.a0+.6;S0<F.a1-.4;S0+=.6){const[v0,P0]=J(u,S0,N*(F.path+F.hw)/2+N*.05);p.push({x:v0,z:P0,nx:u.cx*N,nz:u.cz*N,width:F.hw-F.path-.12,lane:"garden",s:S0})}}for(const N of[-1,1]){const Y=(S0,v0,P0,I0,W0,L0,B0)=>Rt(S0,u,v0,P0,N>0?I0:-W0,N>0?W0:-I0,L0,B0);Y(s.stucco,x.a0,x.a1+.3,x.hw,x.hw+.3,3.4,6.14),Y(s.painted,x.a0,x.a1+.32,x.hw-.025,x.hw+.32,6.14,6.22),Y(s.stucco,x.a1+.1,x.a1+.3,x.hw+.3,F.hw,0,6.14),Y(s.painted,x.a1+.08,x.a1+.32,x.hw+.32,F.hw,6.14,6.22),Y(s.stucco,F.a0,F.a1+.3,F.hw,F.hw+.3,B+.07,6.14),Y(s.painted,F.a0,F.a1+.3,F.hw-.025,F.hw+.32,6.14,6.22);const s0=x.a1-(N>0?.98:1.38),f0=N>0?3.63:3.82;Y(s.timberDark,s0-.44,s0+.44,x.hw-.055,x.hw,f0,5.25);for(let S0=0;S0<2;S0++){const v0=s0-.395+.405*S0;Y(s.shutterG,v0,v0+.385,x.hw-.071,x.hw-.055,f0+.04,5.21)}Y(s.terra,s0-.5,s0+.5,x.hw-.2,x.hw,f0-.065,f0),s.painted.horizontal(ve(u,s0-.5,s0+.5,N*x.hw,N*(x.hw-.2)),f0-.065,!1);for(let S0=-4;S0<=4;S0++)Y(s.ironB,s0+S0*.11-.009,s0+S0*.11+.009,x.hw-.168,x.hw-.15,f0,f0+.88);Y(s.ironB,s0-.46,s0+.46,x.hw-.18,x.hw-.14,f0+.88,f0+.915);for(const S0 of[s0-.46,s0+.44])Y(s.ironB,S0,S0+.02,x.hw-.14,x.hw,f0+.88,f0+.915)}{const s0=(f0,S0,v0,P0,I0,W0)=>Rt(f0,u,27.85-P0,27.85+P0,-.52+S0,-.52+v0,I0,W0);for(const f0 of[-1,1]){const S0=f0*.575;s0(s.painted,Math.min(.99*f0,1.54*f0),Math.max(.99*f0,1.54*f0),.14,0,2.56);for(let v0=-3;v0<=3;v0++){const P0=S0+v0*.135;s0(s.ironB,P0-.013,P0+.013,.017,.04,2.3)}for(const v0 of[.04,2.26])s0(s.ironB,S0-.415,S0+.415,.021,v0,v0+.04);if(f0<0)for(let v0=0;v0<6;v0++){const P0=S0-.405+v0*.135;Rt(s.timber,u,27.85+.028,27.85+.075,-.52+P0,-.52+P0+.133,0,2.3)}}s0(s.painted,-.16,.16,.14,0,2.3),s0(s.painted,-.99,.99,.14,2.3,2.56),j(27.85,-.52,1.27,.575,2.56,.16),Rt(s.painted,u,27.85-1.56,27.85-1.43,-.52+.14,-.52+1.01,0,1.34),Rt(s.stucco,u,27.85-1.56,27.85-.14,-.52+1.01,-.52+1.14,0,1.34)}const U=q1.find(N=>N.id==="6265201UF1366N_part2");if(U){const[N,Y]=[...U.ring].sort((u0,g0)=>bt(u,...u0)[0]-bt(u,...g0)[0]).slice(0,2).sort((u0,g0)=>bt(u,...u0)[1]-bt(u,...g0)[1]),s0=Y[0]-N[0],f0=Y[1]-N[1],S0=Math.hypot(s0,f0),v0=S0/2,P0=ee([(N[0]+Y[0])/2,(N[1]+Y[1])/2],[f0,-s0]),I0=(u0,g0,N0,ot,St,Lt,Et)=>Rt(u0,P0,g0,N0,ot,St,Lt,Et),W0=2.17,L0=1.08,B0=4.22,at=5.7,O0=6.06,Z=2.2;z.push(Ws(P0,0,v0,0,B0,L0,W0,.32)),I0(s.stucco,.32,Z,-v0,v0,W0+L0,O0),s.soffit.horizontal(ve(P0,.32,Z,-L0,L0),W0+L0,!1),I0(s.painted,0,.32,-v0,v0,at,O0),I0(s.painted,-.035,.32,-.083,.083,B0,at),I0(s.painted,-.055,0,-v0,v0,at,at+.07),I0(s.painted,-.052,0,-v0,v0,B0-.1,B0),I0(s.ironB,-.065,0,-.054,.054,3.55,3.92),I0(s.ironB,-.265,-.065,-.02,.02,3.83,3.87),I0(s.pane,-.342,-.158,-.092,.092,3.51,3.83),I0(s.ironB,-.38,-.12,-.13,.13,3.83,3.89),I0(s.ironB,-.35,-.15,-.1,.1,3.46,3.51);for(const u0 of[-.092,.092])I0(s.ironB,-.353,-.329,u0-.012,u0+.012,3.51,3.83);for(const u0 of[-1,1]){const g0=(N0,ot,St,Lt,Et,j0,K0)=>I0(N0,ot,St,u0>0?Lt:-Et,u0>0?Et:-Lt,j0,K0);g0(s.stucco,.32,Z,L0,v0,0,W0+L0),g0(s.painted,0,.32,v0-.16,v0,B0,at),g0(s.timberDark,.12,.32,.083,v0-.16,B0,at);for(let N0=0;N0<3;N0++){const ot=(v0-.3)/3,St=.12+N0*ot;if(N0===2){g0(s.timberDark,.065,.12,St,St+ot-.035,B0+.06,at-.065);for(let Lt=0;Lt<18;Lt++){const Et=B0+.092+.074*Lt;g0(s.timber,.043,.065,St+.023,St+ot-.058,Et,Et+.042)}}else g0(s.glass,.1,.12,St,St+ot-.035,B0+.06,at-.065);N0<2&&g0(s.timberDark,.085,.1,St,St+ot-.035,B0+.67,B0+.703)}}for(const u0 of[-1,1]){const g0=u0<0?-v0+.16:.083,N0=u0<0?-.083:v0-.16;I0(s.painted,-.075,.12,g0,N0,B0,B0+.045),s.painted.horizontal(ve(P0,-.075,0,g0,N0),B0,!1)}for(let u0=0;u0<16;u0++){const[g0,N0]=J(P0,-.589,(u0-7.5)*S0/16),ot=new Os(.074,.012,5,9,Math.PI);ot.rotateY(Math.atan2(-P0.cz,P0.cx)).translate(g0,O0-.081,N0),fn.push(ot)}Wn(s,{p:Y,d:[-P0.cx,-P0.cz],n:[-P0.ax,-P0.az],len:S0,H:O0},1.7)}Rt(s.painted,u,F.a1-.032,F.a1+.232,-1.7,F.hw,B,B+.055),M(F.a0,F.a1+.3,-1.7,F.hw),Rt(s.painted,u,F.a1,F.a1+.2,-1.7,F.hw,it,B),l.push({p:J(u,x.a0+.2,x.hw),q:J(u,x.a1-.2,x.hw),n:[-u.cx,-u.cz],top:3.4}),l.push({p:J(u,x.a1-.2,-x.hw),q:J(u,x.a0+.2,-x.hw),n:[u.cx,u.cz],top:3.4});const t0=[],O=[],o0=new Bt,i0=new Bt,z0=(N,Y,s0,f0)=>{const[S0,v0]=J(u,N,Y),P0=new e0(-Math.sign(Y)*u.cx,0,-Math.sign(Y)*u.cz),I0=new Is().setFromUnitVectors(new e0(0,1,0),P0),W0=Ro([[.032,0],[.032,.004],[.026,.007],[.012,.01],[.011,.03]],0,0,0,16);t0.push(W0.applyQuaternion(I0).translate(S0,it+s0,v0)),t0.push(new I1(f0,14,10).translate(S0+.045*P0.x,it+s0,v0+.045*P0.z))};for(const{side:N,along:Y,width:s0,height:f0,bays:S0}of In){const v0=(O0,Z,u0,g0,N0,ot,St)=>Rt(O0,u,Z,u0,N*It-Math.max(N*g0,N*N0),N*It-Math.min(N*g0,N*N0),it+ot,it+St),P0=Y-s0/2,I0=Y+s0/2,W0=6.55,L0=en/2,B0=S0[0]-L0,at=S0[1]+L0;for(const[O0,Z]of[[0,B0],[S0[0]+L0,P0-.1],[I0+.1,S0[1]-L0],[at,W0-.44],[W0+.44,b]])v0(s.painted,O0,Z,-a1-.06,0,-it,2.65);v0(o0,B0,at,-.025,.016,-.04,Vo),v0(s.painted,P0-.1,I0+.1,-.3,0,f0+.08,2.65),s.painted.horizontal(ve(u,P0-.1,I0+.1,N*It,N*(It+.27)),it+f0+.08,!1),v0(s.terra,P0-.1,I0+.1,-.26,-.025,0,Vo);for(const O0 of S0){const Z=O0-L0,u0=O0+L0,g0=a1,N0=Vo;v0(s.terra,Z,u0,-g0-.04,-.025,0,N0);const ot=new Ss;ot.moveTo(-L0,2.1),ot.quadraticCurveTo(0,2.32,L0,2.1),ot.lineTo(L0,2.65),ot.lineTo(-L0,2.65),ot.closePath();const St=new Ns(ot,{depth:g0+.05,bevelEnabled:!1,curveSegments:18}),[Lt,Et]=J(u,O0,N*It+Math.min(N,0)*(g0+.05));St.applyMatrix4(new Ne().makeBasis(new e0(u.ax,0,u.az),new e0(0,1,0),new e0(u.cx,0,u.cz)).setPosition(Lt,it,Et));const j0=new Ht(St,e.painted);j0.castShadow=j0.receiveShadow=!0,t.add(j0);const K0=N>0&&O0===S0[1],ht=K0?s.timberDark:s.timber,ct=(et,pt,mt,ft,qt,Tt,_t)=>v0(et,O0+pt,O0+mt,ft-g0,qt-g0,N0+Tt,N0+_t);ct(s.timberDark,-L0,L0,-.07,-.015,0,2.14),ct(s.timberDark,-.415,.415,-.016,.008,.015,1.99);for(const et of[-1,1])ct(s.timberDark,et*.438-.023,et*.438+.023,-.016,.036,0,2.045),ct(ht,et*.373-.036,et*.373+.036,.007,.026,.02,1.98);for(const et of[.02,.82,1.9])ct(ht,-.34,.34,.007,.026,et,et+.08);for(let et=0;et<6;et++){const pt=-.33+et*.11,mt=ht.seed;for(const[ft,qt]of[[.1,.82],[.9,1.9]])K0&&(ht.seed=-(qt-ft)),ct(ht,pt,pt+.106,.008,.017,ft,qt);ht.seed=mt}ct(s.glass,-.117,.117,.017,.02,1.23,1.49);for(const et of[-.11,0,.11]){const[pt,mt]=J(u,O0+et,N*(It+g0-.034));O.push(new yo(.011,.011,.36,10).translate(pt,it+N0+1.36,mt));for(const _t of[1.19,1.53]){const[kt,Xt]=J(u,O0+et,N*(It+g0-.023));Oe.push(new I1(.017,10,6).translate(kt,it+N0+_t,Xt))}const[ft,qt]=J(u,O0,N*(It+g0-.051)),Tt=new Is().setFromUnitVectors(new e0(0,1,0),new e0(u.ax,0,u.az));O.push(new yo(.01,.01,.36,10).applyQuaternion(Tt).translate(ft,it+N0+1.36+et,qt))}if(z0(O0-.32,N*(It+g0-.025),N0+.86,.03),K0)v0(s.terra,O0-.307,O0+.307,-.82,-.203,N0,N0+.004);else{v0(s.painted,O0-.37,O0+.37,-.82,-.14,N0,N0+.004);const et=(pt,mt)=>{const ft=N*(It+mt);i0.horizontal(ve(u,pt-.035,pt+.035,ft-.035,ft+.035),it+N0+.006,!0,(qt,Tt)=>{const[_t,kt]=bt(u,qt,Tt);return[.5-N*(_t-pt)/.07,.5+N*(kt-ft)/.07]})};for(let pt=0;pt<10;pt++)et(O0+(pt-4.5)*.073,.18);for(const pt of[-1,1])for(let mt=1;mt<=8;mt++)et(O0+pt*.3285,.18+mt*.073)}v0(s.coir,O0-.29,O0+.29,-.81,-.22,N0+.004,N0+.019),v0(s.painted,Z,Z+.022,-.46,-.38,1.16,1.25)}v0(s.timberDark,P0-.1,I0+.1,-.25,-.19,Vo,f0+.08);for(const O0 of[P0-.1,I0])v0(s.timberDark,O0,O0+.1,-.19,-.135,Vo,f0),v0(s.timber,O0+.016,O0+.084,-.135,-.128,Vo,f0);v0(s.timberDark,P0-.1,I0+.1,-.19,-.135,f0,f0+.08),v0(s.timber,P0-.084,I0+.084,-.135,-.128,f0,f0+.064);for(const O0 of[P0,Y]){const Z=O0+s0/2;v0(s.timberDark,O0+.004,Z-.004,-.19,-.16,Vo+.004,f0);for(const[u0,g0]of[[.12,.79],[.9,f0-.1]]){const N0=(St,Lt)=>{const Et=O0+.06+St,j0=Z-.06-St,K0=u0+St,ht=g0-St,ct=(pt,mt)=>{const[ft,qt]=J(u,pt,N*(It+Lt));return[ft,it+mt,qt]},et=[ct(Et,K0),ct(j0,K0),ct(j0,ht),ct(Et,ht)];return N===1?et.reverse():et};let ot=N0(0,.16);for(const[St,Lt]of[[.011,.137],[.019,.137],[.028,.125],[.037,.125],[.052,.153]]){const Et=N0(St,Lt);for(let j0=0;j0<4;++j0){const K0=(j0+1)%4;(St===.028||St===.037?s.timber:s.timberDark).quad(ot[j0],ot[K0],Et[K0],Et[j0])}ot=Et}s.timber.quad(ot[0],ot[1],ot[2],ot[3],O0,u0)}}for(const O0 of[-.042,.042])for(const Z of[.24,.85,1.81]){const[u0,g0]=J(u,Y+O0,N*(It+.154));t0.push(Ro([[0,0],[.011,.004],[.009,.01],[.009,.049],[.011,.055],[0,.059]],u0,it+Z-.03,g0,10))}z0(Y+N*(s0/2-.042),N*(It+.16),.85,.021),v0(s.painted,W0-.44,W0+.44,-.3,0,0,.97),v0(s.painted,W0-.44,W0+.44,-.3,0,2.08,2.65),s.painted.horizontal(ve(u,W0-.44,W0+.44,N*It,N*(It+.17)),it+2.08,!1),v0(s.terra,W0-.46,W0+.46,-.25,.065,.96,1),s.terra.horizontal(ve(u,W0-.46,W0+.46,N*It,N*(It-.065)),it+.96,!1),v0(s.timberDark,W0-.44,W0+.44,-.25,-.17,1,2.08),Mo(s,v0,W0-.44,W0,1,2.08,-.16,s.timberDark),Mo(s,v0,W0,W0+.44,1,2.08,-.16,s.timberDark),v0(s.ironB,5.6,5.88,.001,.004,.196,.426);for(const O0 of[5.575,5.876])v0(s.painted,O0,O0+.029,0,.019,.17,.45);for(const O0 of[.17,.422])v0(s.painted,5.604,5.876,0,.019,O0,O0+.028);for(let O0=0;O0<10;O0++){const Z=.198+.0224*O0;v0(s.painted,5.604,5.876,.004,.014,Z,Z+.019)}}const h0=new Ht(Js(O),e.ironGreen);h0.name="elena-door-grilles",h0.castShadow=h0.receiveShadow=!0,t.add(h0);const X0=new Ht(Js(t0),e.brass);X0.name="elena-brass-knobs",t.add(X0);const H0=Ye.signs[0],[gt,wt]=J(u,Math.min(H0.along,m-H0.width/2-.05),It);d.push({x:gt,z:wt,y:it+H0.up,nx:-u.cx,nz:-u.cz,text:H0.text.join(" "),w:H0.width});const R0=Ye.hatch;Rt(s.painted,u,R0.along-R0.width/2,R0.along+R0.width/2,It-.025,It,R0.up-R0.height/2,R0.up+R0.height/2);const d0=new Bt;Ea(s,u,Ye.lantern.along,us,d0);const[V0,Z0]=J(u,Ye.lantern.along,0),Mt=new Ht(Ro([[0,0],[.018,.006],[.03,.021],[.031,.038],[.016,.067],[.014,.082]],V0,us-.386,Z0,16),e.ceramicWhite);Mt.name="elena-unlit-globe",t.add(Mt);{const N=J(u,-.3,It+.3),Y=J(u,-.3,-It-.3),s0=Y[0]-N[0],f0=Y[1]-N[1],S0=Math.hypot(s0,f0),v0=[s0/S0,f0/S0];Wn(s,{p:N,d:v0,n:[v0[1],-v0[0]],len:S0,H:w})}{const N=Xe.gateway,Y=N.opening[1],s0=N.thickness/2,f0=new Ss;f0.moveTo(-Y-.16,0),f0.lineTo(-Y,0),f0.lineTo(-Y,N.archSpring),f0.absellipse(0,N.archSpring,Y,N.archCrown-N.archSpring,Math.PI,0,!0,0),f0.lineTo(Y,0),f0.lineTo(Y+.16,0),f0.lineTo(Y+.16,N.top-.13),f0.quadraticCurveTo(0,N.top+.13,-Y-.16,N.top-.13);const S0=new Ns(f0,{depth:N.thickness,bevelEnabled:!1,curveSegments:24});S0.rotateY(Math.atan2(We.ax,We.az));const[v0,P0]=J(We,-s0,0);S0.translate(v0,0,P0),z.push(S0);const I0=new Ss,W0=N.top-.13;I0.moveTo(-.98,W0-.02),I0.quadraticCurveTo(0,W0+.27,.98,W0-.02),I0.lineTo(.98,W0+.065),I0.quadraticCurveTo(0,W0+.355,-.98,W0+.065);const L0=new Ns(I0,{depth:.42,bevelEnabled:!1,curveSegments:24}),[B0,at]=J(We,-.21,0);L0.rotateY(Math.atan2(We.ax,We.az)).translate(B0,0,at),z.push(L0);for(const[j0,K0,ht]of[[-1.75,.28,.38],[-2.15,.28,.38],[-2.9,-.55,.32]]){const ct=ht/2;Rt(s.ironB,We,j0-ct,j0+ct,K0-ct,K0+ct,0,.004),Rt(s.rubber,We,j0-ct+.011,j0+ct-.011,K0-ct+.011,K0+ct-.011,.004,.007),Rt(s.ironB,We,j0-.016,j0+.016,K0-.04,K0+.04,.007,.009)}for(const j0 of N.points){const K0=bt(We,j0[0],j0[1])[1],ht=Math.sign(K0),ct=(kt,Xt,ye,Te,Se,Ct,Jt)=>Rt(kt,We,Xt,ye,Math.min(Te*ht,Se*ht),Math.max(Te*ht,Se*ht),Ct,Jt);ct(s.stucco,-s0,s0,Y+.15,Math.abs(K0),0,N.height),ct(s.painted,-s0-.025,s0+.025,Y+.14,Math.abs(K0),1.99,2.06);for(let kt=0;kt<=8;kt++){const Xt=-.9+.091*kt,ye=kt===0||kt===8?.018:.009;ct(s.ironG,Xt-ye,Xt+ye,Y-.044,Y-.016,.045,1.99)}for(const kt of[.045,.26,1.01,1.78,1.96])ct(s.ironG,-.92,-.15,Y-.05,Y,kt,kt+.032);for(const kt of[.23,1.54])ct(s.ironB,-.22,-.1,Y-.06,Y+.04,kt,kt+.07);const et=ht>0?1.36:1.15;ct(s.painted,.13,8.75,et,et+.18,0,ht>0?2.78:1.88),ct(s.painted,.13,8.75,et-.025,et+.205,1.87,1.94);const pt=ht>0?2.55:1.02,mt=ht>0?1.62:1.07;ct(s.timberDark,pt,pt+mt,et-.03,et,.62,2.02);for(let kt=0;kt<28;kt++)ct(s.timber,pt,pt+mt,et-.045,et-.03,.63+kt*.049,.67+kt*.049);ct(s.painted,pt-.065,pt+mt+.065,et-.22,et,.51,.6),ct(s.terra,pt-.08,pt+mt+.08,et-.24,et,.6,.635);for(let kt=0;kt<=12;kt++){const Xt=pt+mt*kt/12;ct(s.ironG,Xt-.011,Xt+.011,et-.212,et-.19,.63,2.07)}for(const kt of[.7,1.46,2.04]){ct(s.ironG,pt,pt+mt,et-.22,et-.18,kt,kt+.028);for(const Xt of[pt,pt+mt])ct(s.ironG,Xt-.012,Xt+.012,et-.2,et,kt,kt+.028)}for(const kt of[1.3,2.2,4.7,5.6,6.5,7.4])ct(s.painted,kt-.4,kt+.4,.79,et,0,.31),ct(s.coir,kt-.36,kt+.36,.84,et-.05,.31,.32);const[ft,qt]=J(We,.16,ht*1.01),[Tt,_t]=J(We,.16,ht*2.38);l.push({p:[ft,qt],q:[Tt,_t],n:[-We.ax,-We.az],top:2.42,base:1.65})}const O0=R1.walls.find(j0=>j0.id==="elena-north-corner-patio-wall");for(let j0=0;j0<2;j0++){const K0=O0.points[j0],ht=O0.points[j0+1],ct=Math.hypot(ht[0]-K0[0],ht[1]-K0[1]),et=[(ht[0]-K0[0])/ct,(ht[1]-K0[1])/ct],pt=[et[1],-et[0]],mt={p:K0,d:et,n:pt,H:O0.height},ft=Xo(mt);ft(s.stucco,j0===1?.012:-.12,ct,-O0.thickness,0,0,O0.height),ft(s.painted,-.14,ct+.14,-O0.thickness-.03,.04,O0.height,O0.height+.065);const qt=(Tt,_t=0)=>[K0[0]+Tt*et[0]+_t*pt[0],K0[1]+Tt*et[1]+_t*pt[1]];if(j0)n5(s,mt,t,e,c,D1.lamp.out+O0.thickness/2);else{const{centre:Tt,y:_t,tileW:kt,words:Xt,gap:ye}=D1.sign,[Te,Se]=qt(Tt-.04);d.push({x:Te,z:Se,y:_t,nx:pt[0],nz:pt[1],text:Xt.join(" "),w:Xt.join("").length*kt+2*ye});const Ct=O0.doors[0],Jt=Math.hypot(Ct.at[0]-K0[0],Ct.at[1]-K0[1]);for(let he=0;he<10;he++){const Ee=Jt+Ct.width*(he/10-.5);ft(s.timberDark,Ee,Ee+Ct.width/10-.003,0,.046,0,Ct.height)}ft(s.ironB,Jt-.07,Jt-.035,.04,.1,1.07,1.14)}for(const Tt of D1.climbers.filter(_t=>_t.segment===j0))l.push({p:qt(Tt.from),q:qt(Tt.to),n:pt,top:Tt.base+Tt.height-.17,base:Tt.base,stemAt:j0===0?.36:void 0})}const Z=Ce.doorWidth/2;Rt(s.painted,h,-2.5/2,Ce.wallWidth/2,-.09,.09,0,Ce.wallHeight+Ce.rise);const u0=s.painted.seed,g0=s.terra.seed;s.painted.seed=s.terra.seed=-1;for(const j0 of Ce.steps){Rt(s.painted,h,-j0.width/2,j0.width/2,j0.front,j0.back,0,j0.top-.02),Rt(s.painted,h,-j0.width/2+.001,j0.width/2-.001,j0.front+.002,j0.back-.001,j0.top-.02,j0.top-.003);for(let K0=0;K0<6;K0++){const ht=j0.width*(K0/6-.5);Rt(s.terra,h,ht,ht+j0.width/6-.004,j0.front,j0.back-.004,j0.top-.02,j0.top)}}s.painted.seed=u0,s.terra.seed=g0;{const{height:j0,ring:K0}=Ce.bed,[ht,ct]=Ce.steps,[et,pt]=bt(h,K0[0][0],K0[0][1]),[mt,ft]=bt(h,...J(Ft,0,.92)),qt=ct.width/2,Tt=ht.width/2+.14,_t=-.18/2,kt=(Ct,Jt)=>J(h,Ct,Jt),Xt=[kt(qt,_t),kt(qt,ct.back),kt(qt,ht.back),kt(Tt-.003,ht.back),kt(Tt-.003,ft-.003),kt(mt,ft-.003),kt(mt,_t)],ye=(Ct,Jt,he)=>s.painted.quad([Jt[0],he,Jt[1]],[Ct[0],he,Ct[1]],[Ct[0],j0,Ct[1]],[Jt[0],j0,Jt[1]]);ye(Xt[1],Xt[2],ct.top-.02);for(let Ct=2;Ct<Xt.length-1;Ct++)ye(Xt[Ct],Xt[Ct+1],Ct===2?ht.top-.02:-.012);const Te=j0-.06,Se=[kt(Tt+.035,pt+.105),kt(Tt+.035,ht.back+.035),kt(et+.014,ht.back+.035),kt(et+.014,_t-.11),kt(mt-.06,_t-.11),kt(mt-.06,pt+.105)];s.painted.horizontal(Xt,j0,!0,void 0,[Se]);for(let Ct=0;Ct<Se.length;Ct++)ye(Se[Ct],Se[(Ct+1)%Se.length],Te);s.coir.horizontal(Se,Te)}{const{ring:j0,height:K0}=Ce.eastPlanter,[,,[ht],[,ct],[et]]=j0.map(([Ct,Jt])=>bt(h,Ct,Jt)),[pt,mt,ft]=Ce.steps,qt=-mt.width/2,Tt=-.18/2,_t=(Ct,Jt)=>J(h,Ct,Jt),kt=et+.12,Xt=[_t(qt,Tt),_t(qt,ft.front),_t(qt,mt.back-.004),_t(qt,pt.back),_t(-pt.width/2,pt.back),_t(ht,pt.back),_t(ht,ct+.03),_t(ht-.009,ct+.009),_t(ht-.03,ct),_t(kt,ct),_t(kt,-1.119),_t(et-.018,-1.119),_t(et-.018,Tt),_t(-2.5/2,Tt)],ye=(Ct,Jt,he)=>{for(let Ee=0;Ee<he;Ee++){const[qe,Ve]=Ct[Ee],[we,R]=Ct[(Ee+1)%Ct.length],L=Jt[Ee]??-.012;L>=K0||s.painted.quad([qe,L,Ve],[we,L,R],[we,K0,R],[qe,K0,Ve])}};ye(Xt,[ft.top,mt.top-.02,mt.top,pt.top-.02],Xt.length-1);const Te=[_t(et+.1,ct+.12),_t(ht,ct+.12),_t(ht,Tt-.09),_t(et+.1,Tt-.09)];s.painted.horizontal(Xt,K0,!0,void 0,[Te]);const Se=K0-.065;ye(Te,Te.map(()=>Se),Te.length),s.coir.horizontal(Te,Se)}{const j0=Ce.rise,K0=j0+Ce.doorHeight,ht=Z-.054,ct=ht-.077,et=s.timberDark,pt=et.seed,mt=(Ct,Jt,he)=>{const[Ee,qe]=J(h,Ct,Jt);return[Ee,he,qe]},ft=[[j0+.009,j0+.124],[j0+.67,j0+.819],[K0-.168,K0-.079]];Rt(et,h,-Z,Z,-.098,-.086,j0,K0);for(const[Ct,Jt]of[[ft[0][1],ft[1][0]],[ft[1][1],ft[2][0]]]){const he=Jt-Ct,Ee=it+Vo+.1;et.seed=-he;for(let qe=0;qe<4;qe++){const Ve=ct*(qe*.5-1),we=Ve+ct*.5,R=(H,$)=>[qe%2?.106-H:H,Ee+(qe<2?$:he-$)],L=(H,$,V,Q,X,K)=>et.quadUV(mt(H,$,Ct),mt(H,$,Jt),mt(Q,X,Jt),mt(Q,X,Ct),R(V,0),R(V,he),R(K,he),R(K,0));L(Ve,-.098,0,Ve+.005,-.108,.003),L(Ve+.005,-.108,.003,we-.005,-.108,.103),L(we-.005,-.108,.103,we,-.098,.106)}}et.seed=pt;for(const Ct of[-1,1]){const Jt=(he,Ee,qe,Ve)=>Rt(et,h,Ct>0?he:-Ee,Ct>0?Ee:-he,qe,-.097,j0,Ve);Jt(ct,ht,-.13,K0-.079),Jt(ht+.009,Z,-.125,K0-.046),Jt(ht+.017,ht+.032,-.142,K0-.061)}Rt(et,h,-Z,Z,-.125,-.097,K0-.046,K0),Rt(et,h,-ht-.032,ht+.032,-.142,-.097,K0-.061,K0-.046),et.horizontal(ve(h,-ht-.032,ht+.032,-.142,-.098),K0-.061,!1);for(const[Ct,Jt]of ft){const he=(Ee,qe,Ve,we)=>et.quadUV(mt(-ct,qe,Ee),mt(-ct,we,Ve),mt(ct,we,Ve),mt(ct,qe,Ee),[Ee,0],[Ve,0],[Ve,2*ct],[Ee,2*ct]);he(Ct,-.098,Ct,-.124),he(Ct,-.124,Ct+.007,-.13),he(Ct+.007,-.13,Jt-.007,-.13),he(Jt-.007,-.13,Jt,-.124),he(Jt,-.124,Jt,-.098)}const qt=-ht+.041,Tt=j0+.81;Rt(s.ironB,h,qt-.017,qt+.017,-.141,-.128,Tt-.126,Tt+.058),Rt(s.ironB,h,qt-.009,qt+.009,-.18,-.139,Tt-.009,Tt+.009),Rt(s.ironB,h,qt-.012,qt+.079,-.184,-.17,Tt-.009,Tt+.009);const[_t,kt]=J(h,qt+.049,-.129),Xt=new e0(-h.cx,0,-h.cz),ye=new Is().setFromUnitVectors(new e0(0,1,0),Xt),Te=Ro([[.03,0],[.03,.007],[.014,.014],[.013,.03],[.027,.036],[.032,.053],[.025,.071],[0,.079]],0,0,0,16);Oe.push(Te.applyQuaternion(ye).translate(_t,Tt-.091,kt));for(const Ct of[-Z-Ce.frame.width,Z])Rt(s.painted,h,Ct,Ct+Ce.frame.width,-.15,.1,0,2.36);Rt(s.painted,h,-Z,Z,-.15,.1,K0,2.36),s.painted.horizontal(ve(h,-Z,Z,-.15,-.125),K0,!1);const Se=(Ct,Jt,he,Ee,qe)=>{const Ve=R=>{const L=Ct*(R/8-1),H=.0275*(1+Math.cos(Math.PI*L/Ct)),$=(V,Q)=>{const[X,K]=J(h,L,V);return[X,Q+H,K]};return[$(Jt-.06,Ee),$(-Jt,Ee),$(-Jt,he),$(Jt-.06,he)]};let we=Ve(0);s.painted.quad(we[0],we[1],we[2],we[3]);for(let R=1;R<=16;R++){const L=Ve(R);for(let H=qe?0:1;H<4;H++){const $=(H+1)%4;s.painted.quad(we[H],L[H],L[$],we[$])}we=L}s.painted.quad(we[3],we[2],we[1],we[0])};Se(Ce.frame.copingHalfWidth-.027,.177,2.3,2.346,!1),Se(Ce.frame.copingHalfWidth,.205,2.34,2.395,!0)}const N0=R1.walls.find(j0=>j0.id==="cervantes-north-garden-wall-west"),[ot,St]=N0.points,Lt=ee(St,[ot[0]-St[0],ot[1]-St[1]]),Et=Math.hypot(ot[0]-St[0],ot[1]-St[1]);Rt(s.painted,Lt,0,Et,-.11,.11,0,N0.height+Kt),Rt(s.painted,Lt,0,Et,-.14,.14,N0.height+Kt,N0.height+Kt+.065);for(const j0 of[.15,2.6,6.2,9.5,13.8,18.3,21.6,25.2,28.7])l.push({p:J(Lt,j0,-.13),q:J(Lt,j0+2.12,-.13),n:[-Lt.cx,-Lt.cz],top:2.75,base:1.25});for(const j0 of[-.535,-.175])Rt(s.ironB,Ft,-1.015,-.665,j0-.175,j0+.175,0,.004),Rt(o,Ft,-1.004,-.676,j0-.164,j0+.164,.004,.006);ro.forEach((j0,K0)=>{const ht=Kt*(K0+1)/ro.length,[ct,et,pt,mt]=ve(Ft,j0,ro[K0+1]??eo,.02,.78),ft=(qt,Tt,_t=0)=>s.painted.quad([qt[0],_t,qt[1]],[Tt[0],_t,Tt[1]],[Tt[0],ht,Tt[1]],[qt[0],ht,qt[1]],0,_t);ft(et,ct),ft(mt,pt),ft(ct,mt,Kt*K0/ro.length),K0===ro.length-1&&ft(pt,et),Rt(o,Ft,j0-.016,j0+.095,.01,.78,ht-.043,ht+.004)})}N3(s,e,t,d,l);const rt=Ie,Wt=6.05;Rt(s.stucco,rt,Io,co,-ue-.3,-ue,0,Wt),Rt(s.stucco,rt,Io,co,ue,ue+.3,0,Wt),Rt(s.painted,rt,Io,co,-ue,ue,Go,Go+.25),Rt(s.stucco,rt,Io,co,-ue-.3,ue+.3,Wt-.2,Wt),s.soffit.horizontal(ve(rt,Io,co,-ue,ue),Go,!1),z.push(Ws(rt,Io-.3,ue+.3,0,Wt,ue-.1,Kt+1.48,.3)),z.push(Ws(rt,co-.3,ue+.3,0,Wt,1.1,Kt+1.73,.3));{const[N,Y]=J(rt,3.4,0);Ea(s,rt,3.4,Go),a.push({x:N,y:Go-.39,z:Y}),c.push({x:N,y:Go-.39,z:Y,hanging:!0});const s0=J(rt,Io-.3,-ue-.3),f0=J(rt,Io-.3,ue+.3),S0=f0[0]-s0[0],v0=f0[1]-s0[1],P0=Math.hypot(S0,v0),I0=[S0/P0,v0/P0];Wn(s,{p:s0,d:I0,n:[-rt.ax,-rt.az],len:P0,H:Wt});const W0=J(rt,1.68,ue-.01);d.push({x:W0[0],y:Kt+1.74,z:W0[1],nx:-rt.cx,nz:-rt.cz,text:"CALLE MIGUEL 1 19",w:1.04});for(const L0 of[-1,1]){const B0=(at,O0,Z,u0,g0,N0,ot)=>Rt(at,rt,O0,Z,L0*ue-Math.max(L0*u0,L0*g0),L0*ue-Math.min(L0*u0,L0*g0),Kt+N0,Kt+ot);B0(s.painted,Io,7.1,0,.045,0,.14),B0(s.timberDark,2.24,3.96,0,.084,0,2.3),B0(s.painted,2.18,4.02,0,.26,0,.095),B0(s.terra,2.23,3.97,.08,.24,.095,.11);for(const at of[2.33,3.11]){B0(s.timber,at,at+.76,.084,.11,.11,2.22);for(const[O0,Z]of[[.2,.86],[.97,2.13]])B0(s.timberDark,at+.08,at+.68,.11,.132,O0,Z),B0(s.timber,at+.11,at+.65,.132,.145,O0+.035,Z-.035)}for(const at of[3.02,3.16])B0(s.ironB,at,at+.034,.11,.19,.92,.98);B0(s.timberDark,5.13,5.91,0,.035,1,2.08);for(let at=0;at<18;at++)B0(s.timber,5.16,5.88,.035,.056,1.04+.055*at,1.08+.055*at);B0(s.terra,5.08,5.96,0,.13,.96,1)}}{const N=Do.find(at=>at.id==="miguel-inner"),Y=N.pts[N.pts.length-2],s0=N.pts[N.pts.length-1],f0=ee(Y,[s0[0]-Y[0],s0[1]-Y[1]]),S0=Math.hypot(s0[0]-Y[0],s0[1]-Y[1]);z.push(Ws(f0,S0-.6,2.6,0,3.6,.85,Kt+2,.35));for(const at of[-1,1]){const O0=(g0,N0,ot,St,Lt,Et,j0)=>Rt(g0,Me,N0,ot,at>0?St:-Lt,at>0?Lt:-St,Kt+Et,Kt+j0);O0(s.painted,-.36,vo-.94,1.27,1.55,0,3.4),O0(s.timberDark,1.08,2.58,1.2,1.275,0,2.25);for(const g0 of[1.14,1.85]){for(const[N0,ot]of[[.12,.84],[.95,2.15]])O0(s.timber,g0,g0+.65,1.18,1.2,N0,ot);O0(s.ironB,g0+.53,g0+.58,1.13,1.19,.89,.95)}O0(s.painted,1.03,2.63,1.03,1.265,0,.08);const Z=J(Me,vo-1,at*.54),u0=J(Me,vo-1,at*1.7);l.push({p:Z,q:u0,n:[-Me.ax,-Me.az],top:3.28,base:2.48})}s.soffit.horizontal(ve(Me,-.35,vo,-1.27,1.27),Go,!1),Rt(s.painted,Me,-.35,vo,-1.4,1.4,Go,Go+.24);for(const at of[2.55,7.35])Ea(s,Me,at,Go);for(const at of[-1,1]){const O0=1.27*at,Z=Math.min(O0,O0-at*.05),u0=Math.max(O0,O0-at*.05);Rt(s.timberDark,Me,6.35,7.26,Z,u0,Kt,Kt+2.14);for(let g0=0;g0<3;g0++)Rt(s.timber,Me,6.43,7.18,Z-.02,u0+.02,Kt+.16+g0*.63,Kt+.71+g0*.63)}z.push(Ws(Me,vo-1.18,1.55,0,4,1.05,Kt+1.68,.24));const v0=J(f0,S0-.6,2.6),P0=J(f0,S0-.6,-2.6),I0=P0[0]-v0[0],W0=P0[1]-v0[1],L0=Math.hypot(I0,W0),B0=[I0/L0,W0/L0];Wn(s,{p:v0,d:B0,n:[B0[1],-B0[0]],len:L0,H:3.6})}const $t=(N,Y)=>{const[s0,f0]=bt(Ft,N,Y);return s0>-.95&&s0<4.3&&f0<0},Q0=(N,Y)=>Xc(r,N,Y),A0=(N,Y)=>uo(no[1],N,Y,.35)||uo(no[2],N,Y,.35)||uo(no[3],N,Y,.35)||uo(no[0],N,Y,.1);for(const N of Do){let Y=0;for(let s0=0;s0+1<N.pts.length;s0++){const f0=N.pts[s0],S0=N.pts[s0+1],v0=Math.hypot(S0[0]-f0[0],S0[1]-f0[1]),P0=[(S0[0]-f0[0])/v0,(S0[1]-f0[1])/v0];for(const I0 of[-1,1]){const W0=[-P0[1]*I0,P0[0]*I0],L0=.3;let B0=null,at=null;const O0=u0=>{if(B0===null)return;const g0=B0,N0=u0,ot=f0[0]+P0[0]*((g0+N0)/2)+W0[0]*(N.hw+.06),St=f0[1]+P0[1]*((g0+N0)/2)+W0[1]*(N.hw+.06),Lt=Er(ot,St);if(N.id==="cervantes"&&I0>0&&(s0===2||s0===1&&g0>v0-1.3)){B0=null;return}if(N.id==="cervantes"&&s0===1&&I0<0&&Math.abs(N0-12.6)<.01&&g0<11.28){const Et=(Tt,_t,kt)=>[f0[0]+P0[0]*Tt+W0[0]*_t,kt,f0[1]+P0[1]*Tt+W0[1]*_t],j0=[[g0,.75,.87,Lt+.2],[11.28,.75,.87,Lt+.2],[12.01,.785,.92,.014],[12.29,.86,.95,.014],[12.34,.911,.946,.014]].map(([Tt,_t,kt,Xt])=>[Et(Tt,_t,0),Et(Tt,kt,0),Et(Tt,_t,Xt),Et(Tt,kt,Xt)]),[K0,ht,ct,et]=j0[0];s.painted.quad(ht,K0,ct,et);for(let Tt=1;Tt<j0.length;Tt++){const[_t,kt,Xt,ye]=j0[Tt-1],[Te,Se,Ct,Jt]=j0[Tt];s.painted.quad(_t,Te,Ct,Xt),s.painted.quad(Se,kt,ye,Jt),s.painted.quad(ye,Xt,Ct,Jt)}const[pt,mt,ft,qt]=j0[j0.length-1];s.painted.quad(pt,mt,qt,ft),B0=null;return}if(N.id==="cervantes"&&s0===2){const Et=(K0,ht,ct)=>[f0[0]+P0[0]*K0+W0[0]*ht,ct,f0[1]+P0[1]*K0+W0[1]*ht],j0=[g0,...g0<eo&&N0>eo?[eo]:[],N0];for(let K0=1;K0<j0.length;K0++){const ht=j0[K0-1],ct=j0[K0],et=.18+Kt*Math.min(1,ht/eo),pt=.18+Kt*Math.min(1,ct/eo),mt=I0>0?.75:.87,ft=1.62-mt;s.painted.quad(Et(ht,mt,et),Et(ht,ft,et),Et(ct,ft,pt),Et(ct,mt,pt)),s.painted.quad(Et(ht,mt,0),Et(ht,mt,et),Et(ct,mt,pt),Et(ct,mt,0)),s.painted.quad(Et(ct,ft,0),Et(ct,ft,pt),Et(ht,ft,et),Et(ht,ft,0))}B0=null;return}s.painted.obox(ot,St,P0[0],P0[1],N0-g0,.12,0,Lt+.2),B0=null},Z=u0=>{if(at===null)return;const g0=at,N0=u0;if(N0-g0>.5){const ot=N.front+.13,St=f0[0]+P0[0]*((g0+N0)/2)+W0[0]*ot,Lt=f0[1]+P0[1]*((g0+N0)/2)+W0[1]*ot,Et=s0===2&&I0<0&&Math.abs(g0-4.2)<.01&&N0===v0,j0=N.id==="cervantes"&&(Et||Da(St,Lt))?Bo([s.stucco.idx,s.painted.idx]):void 0,K0=1.85;s.stucco.obox(St,Lt,P0[0],P0[1],N0-g0,.26,-.02,K0),s.painted.obox(St,Lt,P0[0],P0[1],N0-g0+.02,.32,K0,K0+.06),s.painted.obox(St,Lt,P0[0],P0[1],N0-g0,.2,K0+.06,K0+.12),j0==null||j0();const ht=[f0[0]+P0[0]*g0+W0[0]*N.front,f0[1]+P0[1]*g0+W0[1]*N.front],ct=[f0[0]+P0[0]*N0+W0[0]*N.front,f0[1]+P0[1]*N0+W0[1]*N.front];l.push({p:ht,q:ct,n:[-W0[0],-W0[1]],top:K0+.1})}at=null};for(let u0=0;u0<v0;u0+=L0){const g0=u0+L0/2,N0=f0[0]+P0[0]*g0+W0[0]*(N.hw+.06),ot=f0[1]+P0[1]*g0+W0[1]*(N.hw+.06);let St=!Q0(N0,ot)&&!A0(N0,ot);for(const Xt of Do)Xt!==N&&qs(Xt,N0,ot).d<Xt.hw+.1&&(St=!1);for(const Xt of no)uo(Xt,N0,ot,.05)&&(St=!1);N0>Ot.x0&&N0<Ot.x1&&ot>Ot.z0&&ot<Ot.z1&&(St=!1);const Lt=N.id==="pool-link"||N.id==="elena-north"&&g0<kr+8.8,Et=N.id==="cervantes"&&I0>0&&Math.abs(bt(h,N0,ot)[0])<.72,j0=N===Ar||N===ic&&(s0>0||g0>29.6||g0<(I0>0?18.6:10)),K0=N.id==="cervantes"&&I0<0&&$t(N0,ot);(Et||Lt||j0||K0)&&(St=!1);const ht=N.id==="cervantes"&&Da(N0,ot);St&&!ht&&B0===null&&(B0=u0),(!St||ht)&&O0(u0);const ct=f0[0]+P0[0]*g0+W0[0]*(N.front+.15),et=f0[1]+P0[1]*g0+W0[1]*(N.front+.15);let pt=!Q0(ct,et)&&!A0(ct,et)&&!$a(ct,et,.3);for(const Xt of Do)Xt!==N&&qs(Xt,ct,et).d<Xt.front+.05&&(pt=!1);Math.hypot(ct+145.08,et-52.69)<3.3&&(pt=!1),(j0||K0||Lt||N.id==="elena-north"&&I0>0&&g0>33||N.id==="cervantes"&&I0>0&&Y+g0>12.5)&&(pt=!1),pt&&at===null&&(at=u0),pt||Z(u0);const mt=(N.hw+.15+N.front)/2,ft=f0[0]+P0[0]*g0+W0[0]*mt,qt=f0[1]+P0[1]*g0+W0[1]*mt,[Tt,_t]=bt(Ft,ft,qt);!(Tt>-.8&&Tt<4.2&&_t<-.7&&_t>-3)&&St&&!Q0(ft,qt)&&!$a(ft,qt,.1)&&Math.round(g0/L0)%2===0&&p.push({x:ft,z:qt,nx:W0[0],nz:W0[1],width:N.front-N.hw-.2,lane:N.id,s:Y+g0})}O0(v0),Z(v0)}Y+=v0}}s.painted.obox((Ot.x0+Ot.x1)/2,Ot.z1+.1,1,0,Ot.x1-Ot.x0,.2,0,.5),V3(s),Xl(s),Kl(t,e);const y0=(N,Y,s0=!0,f0="")=>{if(!N.vertexCount)return;const S0=new Ht(N.build(),Y);S0.castShadow=s0,S0.receiveShadow=!0,S0.name=f0,t.add(S0)};y0(o0,At({key:"elena-sill",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  vec2 axis = uCoverA[0].zw;
  vec2 p = wp.xz-uCoverA[0].xy;
  float wear = vnoise(wp*88.)*.23 + fbm3(wp*vec3(15.,36.,15.));
  float bay = 1.-smoothstep(.12,.49,abs(dot(p,axis)-.255));
  float north = step(0.,dot(p,vec2(-axis.y,axis.x)));
  float chips = smoothstep(.75,.81,wear)*(.1+.9*north*bay);
  s.albedo = mix(vec3(.94,.92,.88)*(.93+.12*wear),vec3(.38,.28,.21),chips);
  s.rough = .76;
  s.height = wear*.001-chips*.002;
  return s;
}`}),!0,"elena-whitewash"),y0(d0,At({key:"elena-pendant-glass",transparent:!0,physical:!0,params:{transparent:!0,depthWrite:!1,side:qo},surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  vec3 eye = normalize(cameraPosition-wp);
  float grazing = pow(1.-min(1.,abs(dot(wn,eye))),4.);
  vec3 ray = reflect(-eye,wn);
  vec2 axis = uCoverA[0].zw;
  vec2 lateral = vec2(-axis.y,axis.x);
  vec2 local = wp.xz-uCoverA[0].xy;
  float along = dot(ray.xz,axis);
  float up = max(.001,ray.y);

  // Intersect the reflected ray with the circular iron hood. The same
  // physical radius and height are used in pendant(). Blur the edge
  // slightly for the rough, weathered glass.
  vec2 centre = axis*(${Ye.lantern.along}-uCoverB[0].x);
  vec2 hoodHit = local-centre + ray.xz*((.245-uv.y)/up);
  float hood = 1.-smoothstep(.118,.149,length(hoodHit));

  // Compare the apparent portal width and ceiling height along this
  // direction. Provisional colours approximate limewash and garden sky.
  float run = uCoverB[0].x-sign(along)*dot(local,axis);
  float depth = run/max(.001,abs(along));
  float side = abs(dot(local+ray.xz*depth,lateral));
  float over = wp.y+ray.y*depth-uCoverB[0].z;
  float opening = (1.-smoothstep(-.45,.28,over))
    *(1.-smoothstep(.65,1.12,side/uCoverB[0].y));
  vec3 sky = mix(vec3(.67,.83,.86),vec3(1.,.79,.48),uSkyWarm);
  vec3 plaster = mix(vec3(.70,.60,.44),vec3(.97,.91,.72),abs(along));
  vec3 reflected = mix(plaster,sky,opening);

  vec2 rim = min(uv,vec2(.148,.244)-uv);
  float seal = 1.-smoothstep(.002,.009,min(rim.x,rim.y));
  float dust = .58*fbm3(wp*52.)+.42*vnoise(wp*247.);
  s.albedo = mix(reflected,vec3(.065,.071,.073),.87*hood)*(.64+.64*dust);
  s.alpha = min(.90,.21+.30*dust+.30*grazing+.20*hood+.10*seal);
  s.rough = .12+.24*dust;
  s.clear = .72+.23*seal;
  s.ccRough = .07+.11*dust;
  return s;
}`}),!1,"elena-pendant-glass"),y0(n,Gr(),!0,"eva-whitewash"),y0(s.stucco,e.stucco,!0,"stucco"),y0(s.painted,e.painted,!0,"painted"),y0(s.glass,e.glass,!1,"glass"),y0(s.timber,e.timber,!0,"timber"),y0(s.timberDark,e.timberDark,!0,"timberDark"),y0(s.ironG,e.ironGreen,!0,"ironG"),y0(s.ironB,e.ironBlack,!0,"ironB"),y0(s.terra,e.terracotta,!0,"terra"),y0(s.eaveClay,e.pot,!0,"eave-course"),y0(s.roof,e.roof,!0,"roof"),y0(s.soffit,e.painted,!1,"soffit"),y0(s.lantern,e.lanternPane,!1,"lantern"),y0(s.pane,e.lanternPane,!1,"lantern-panes");{const N=new I1(.032,12,8);for(const Y of a){const s0=new Ht(N,e.bulb);s0.position.set(Y.x,Y.y,Y.z),s0.scale.set(1,1.35,1),t.add(s0)}}if(Oe.length){const N=new Ht(Js(Oe),e.ironBlack);N.castShadow=!0,N.receiveShadow=!0,N.name="lantern-iron",t.add(N)}if(fn.length){const N=new Ht(Js(fn),e.terracotta);N.castShadow=!0,N.receiveShadow=!0,N.name="tile-mouths",t.add(N)}y0(o,e.junctionStone,!0,"elena-inserts"),y0(i0,Z3(),!1,"elena-lion-border"),y0(s.ceramic,e.ceramicBlue,!1,"ceramic"),y0(s.awning,e.awning,!0,"awnings"),y0(s.shutterG,e.timberGreen,!0,"shutters-green"),y0(s.coir,e.coir,!1,"doormats"),y0(s.hose,e.hose,!0,"hose"),y0(s.rubber,e.rubber,!1,"rubber");for(const[N,Y]of z.entries()){const s0=new Ht(Y,N<2?e.painted:e.stucco);s0.castShadow=!0,s0.receiveShadow=!0,t.add(s0)}{const[N,Y]=J(lt,po/2,0),[s0,f0]=J(Ie,co/2,0),S0=P0=>Math.min(Math.hypot(P0[0]-N,P0[1]-Y),Math.hypot(P0[0]-s0,P0[1]-f0)),v0=G1.slice().sort((P0,I0)=>S0(P0)-S0(I0)).slice(0,24);jt.uStains.value.forEach((P0,I0)=>v0[I0]?P0.set(v0[I0][0],v0[I0][1],v0[I0][2],v0[I0][3]):P0.set(0,0,0,0))}return{group:t,masses:r,lanterns:c,climbers:l,beds:p,signs:d,bulbs:a}}function i5(){return{stucco:_c(),stuccoWarm:_c(new xt(1,.97,.92),"stuccoWarm"),painted:wl(),glass:zl(),timber:x1(new xt(.3,.15,.07),"timber"),timberDark:x1(new xt(.16,.085,.045),"timberDark"),timberBench:x1(new xt(.11,.07,.045),"timberBench"),ironGreen:Va(new xt(.035,.085,.055),"ironGreen"),ironBlack:Va(new xt(.018,.018,.02),"ironBlack"),terracotta:bl(),rubber:yl(),roof:Ml(),leaves:ba("leaves",.72),bracts:ba("bracts",.6),fronds:ba("fronds",.5),bark:H1(),palmBark:H1(new xt(.24,.19,.13),"palmbark"),pot:kl(),ceramicBlue:$1(null,new xt(.55,.62,.78),"ceramicBlue"),ceramicWhite:$1(null,new xt(.8,.8,.76),"ceramicWhite"),coping:Pl(),steel:El(),poolTile:Il(),awning:Sl(),lantern:Gc(7),lanternPane:Dl(),bulb:Gc(55),foliageCore:Tl(),brass:Al(),lawnLime:At({key:"elena-rim",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float grain = vnoise(wp*185.);
  float mottling = fbm2(wp.xz*13.+wp.y*5.);
  float stain = (1.-smoothstep(.015,.095,uv.y+.025*(mottling-.5)))*(1.-max(0.,wn.y));
  float chips = smoothstep(.65,.83,.7*grain+.3*mottling);
  float dirt = smoothstep(.49,.73,mottling+.24*(grain-.5))*(1.-smoothstep(.02,.082,uv.y));
  s.albedo = mix(vec3(.88,.835,.75),vec3(.32,.265,.19),min(1.,.78*stain+chips*.38+.54*dirt))
             *(.8+.22*mottling+.14*grain);
  s.rough=.91;
  s.height=.00075*grain+.0011*mottling-.001*chips;
  return s;
}`}),junctionStone:At({key:"elena-aggregate",surface:Dr+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  // IMG_2286/2355/2540. Only the three H3 nosings have this worn
  // edge. The two flush lids and E1 aggregate are separate below.
  float footprint = max(length(dFdx(wp)),length(dFdy(wp)));
  vec2 offset = wp.xz - vec2(${Ft.ox},${Ft.oz});
  vec2 axis = vec2(${Ft.ax},${Ft.az});
  float across = dot(offset,vec2(-axis.y,axis.x));
  float course = floor(wp.y*5.+.5);
  float station = course < 1.5 ? ${ro[0]} : (course < 2.5 ? ${ro[1]} : ${ro[2]});
  float depth = dot(offset,axis)-station;
  float top = .2*course+.004-wp.y;
  if (course >= 1. && course <= 3. && top > -.001 && top < .048
      && across > .009 && across < .781 && depth > -.017 && depth < .096) {
    // Only the upward face exposes the aggregate. The vertical lip
    // carries the same cream render as the riser directly below it.
    if (abs(wn.y) < .1) return risePlaster(across,.204-top,course,footprint);
    // Filter the finer grains before they become isolated bright pixels.
    float fleck = (vnoise(wp*490.)-.5)*(1.-smoothstep(.0009,.0027,footprint));
    float chip = (vnoise(wp*145.)-.5)*(1.-smoothstep(.003,.009,footprint));
    float mottling = vnoise(wp*19.);
    float gravel = (vnoise(wp*79.)-.5)*(1.-smoothstep(.005,.016,footprint));
    float edge = length(vec2(depth+.016,top));
    float wear = (1.-smoothstep(.003,.022,edge))*(.52+.48*mottling);
    float joint = min(across-.01,.78-across);
    float contact = 1.-smoothstep(0.,.035,min(joint,.047-top));
    s.albedo = vec3(.51,.46,.38)*(.87+.26*mottling+.61*gravel+.54*chip+.44*fleck);
    s.albedo *= 1.+.13*wear-.16*contact;
    s.rough = .88-.16*wear;
    s.height = .00022*fleck+.00036*chip+.00054*gravel;
    return s;
  }
  float grit = vnoise(wp*410.);
  float stone = smoothstep(.20,.66,vnoise(wp*295.));
  // IMG_2328/2539/2540. Filter only the two pebbled lid tops.
  // The fine grains average .499 and .622 after the stone threshold.
  // Retain a little larger-scale variation as the fine chips disappear.
  float lidTone = 1.;
  float bay = min(abs(across+.535),abs(across+.175));
  if (wn.y>.99 && abs(wp.y-.006)<.0001 && abs(dot(offset,axis)+.84)<.1641 && bay<.1641) {
    // IMG_2328. Save the broad binder variation for distant views.
    // At arm's length the aggregate itself carries the contrast.
    float distant = mix(.06,1.,smoothstep(.018,.036,footprint));
    float patchiness = (vnoise(wp*16.)-.5)*(1.-smoothstep(.026,.090,footprint))*distant;
    // Staining inside the iron. Spread the same falloff over a wider
    // strip at grazing angles, preserving its integrated darkness.
    float inset = .164-max(bay,abs(dot(offset,axis)+.84));
    float width = .016+.20*footprint;
    float stain = (1.-smoothstep(0.,width,inset))*.011/width;
    lidTone = (.78+.67*patchiness)*(1.-stain);
    grit = mix(grit,.499,smoothstep(.001,.005,footprint));
    // Provisional 6, 13 and 23 mm grain clusters, fixed in world space.
    // Overlap the fades to avoid a flat band between successive scales.
    float fineFade = smoothstep(.004,.011,footprint);
    float chipFade = smoothstep(.012,.024,footprint);
    float fine = smoothstep(.20,.66,vnoise(wp*166.))-.622;
    float chips = smoothstep(.20,.66,vnoise(wp*76.))-.622;
    float pebbles = (smoothstep(.20,.66,vnoise(wp*43.))-.622)*(1.-smoothstep(.011,.041,footprint));
    float filtered = .622+.86*(1.-fineFade*fineFade)*fine
      +fineFade*(1.-chipFade*chipFade)*chips+chipFade*pebbles;
    stone = mix(stone,clamp(filtered,0.,1.),smoothstep(.0015,.005,footprint));
  }
  s.albedo = mix(vec3(.138,.127,.11),vec3(.66,.64,.58),stone)*(.82+.40*grit)*lidTone;
  s.rough=.94;
  s.height=.001*(grit+stone);
  return s;
}`}),lawn:At({key:"elena-turf",uniforms:{uPoolPlan:{value:Sr()}},surface:`
${zr}
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  // D2's sightline skirts sit 4 cm above the water behind the ground.
  // Respect the same hole as the ground until #389 trims the skirts.
  if (abs(wp.y + 0.12) < 0.001 && readPool(wp.xz, wp.z > 82.0).r > 0.5) discard;
  PS s = newPS();
  float pixel = length(fwidth(wp.xz));
  float grain = vnoise2(wp.xz * 138.);
  float dry = smoothstep(0.36,0.77,fbm2(wp.xz*1.24)+0.15*(grain-0.52));
  s.albedo = mix(vec3(0.095,0.175,0.042),vec3(0.30,0.235,0.087),dry)*(0.68+0.58*grain);
  s.rough=0.94;
  s.height=grain*0.003;
  // IMG_2342, 2511 and 2286. Lawn 1 is the near side of the door
  // path. Measure from junction-pollarded-1 along and across its turf.
  vec2 root = wp.xz-vec2(-154.30,59.95);
  vec2 p = vec2(dot(root,vec2(.47,.883)),dot(root,vec2(.883,-.47)));
  if (abs(wp.y-.098)<.001 && p.x>-.5 && p.x<9.9 && p.y> -3.6 && p.y<1.6) {
    // Keep fine turf relief between the sparse tufts. Warm only the
    // existing dry patches and darken the soil at the standard's foot.
    s.albedo *= 1.+vec3(.072,-.024,.055)*dry;
    // IMG_2342. Close to the channel, breaks of straw and bare earth
    // interrupt the green. Filter the cut ends at walking distance.
    float patchWeight = 1.-smoothstep(1.35,2.95,length(root));
    if (patchWeight>0.) {
      float clump = vnoise2(p*9.3+.34);
      float straw = (vnoise2(p*vec2(41.,69.))-.5)*(1.-smoothstep(.009,.035,pixel));
      float broken = smoothstep(.29,.72,.34*dry+.54*clump+.42*straw);
      vec3 stubble = mix(vec3(.10,.081,.045),vec3(.34,.218,.104),clump);
      vec3 cut = mix(s.albedo,stubble,.19+.57*broken);
      s.albedo = mix(s.albedo,cut*(1.+.85*straw),patchWeight);
      s.height += .0021*straw*patchWeight;
    }
    float contact = 1.-smoothstep(.084,.235,length(root)+.035*(dry-.5));
    s.albedo = mix(s.albedo,vec3(.060,.043,.026),.72*contact);
  }
  return s;
}`}),cushion:sn(new xt(.72,.68,.6),"cushion"),lounger:sn(new xt(.75,.74,.72),"loungerframe"),lifeRing:sn(new xt(.75,.12,.06),"lifering"),lifeRingWhite:sn(new xt(.8,.8,.78),"liferingw"),soil:sn(new xt(.12,.08,.05),"soil"),timberGreen:x1(new xt(.035,.11,.06),"timberGreen"),coir:ql(),hose:sn(new xt(.03,.22,.06),"hose"),soilMound:_l()}}function l5(e,o,t){const{water:n,id:s}=o,a=new Bt,c=new Bt,l=new Bt;l.horizontal(n,il);const p=n.map(([d,v],f)=>{const[r,i]=n[(f+n.length-1)%n.length],[u,w]=n[(f+1)%n.length],b=Math.hypot(w-i,u-r);return(g,m)=>[d+(w-i)*g/b,m,v-(u-r)*g/b]});let h=0;for(let d=0;d<n.length;d++){const v=(d+1)%n.length,f=p[d],r=p[v],i=h+Math.hypot(n[d][0]-n[v][0],n[d][1]-n[v][1]);c.quadUV(f(0,-.4),r(0,-.4),r(0,0),f(0,0),[h,-.4],[i,-.4],[i,0],[h,0]);const u=[[0,-.018],[-.032,-.012],[-.042,.006],[-.034,.023],[-.02,.03],[.06,.002],[.063,0]];for(let w=1;w<u.length;w++){const b=u[w-1],g=u[w];a.quadUV(f(...b),r(...b),r(...g),f(...g),[h,0],[i,0],[i,.03],[h,.03])}h=i}for(const[d,v,f]of[[c,t.poolTile,"mosaic"],[a,t.coping,"coping"],[l,Cl(o),"water"]]){const r=new Ht(d.build(),v);r.name=s+"-"+f,r.receiveShadow=!0,r.castShadow=f==="coping",e.add(r)}}function h5(e,o){const t=new go;t.name="pool-gardens";const n=[];for(const f of o)l5(t,f,e);const s=[],a=(f,r=.022)=>{const i=new l1(f.map(u=>new e0(...u)));s.push(new o1(i,f.length*7,r,10,!1))},c=(f,r)=>{s.push(new yo(.055,.07,.028,16).translate(f,.014,r))};function l(f,r,i){const[u,w]=i,b=r[0]-f[0],g=r[1]-f[1],m=Math.hypot(b,g);for(const y of[-1,1]){const[M,P]=y<0?f:r,z=u+b*y/2,x=w+g*y/2;c(M,P),a([[M,0,P],[M,.59,P],[(M+z)/2,.79,(P+x)/2],[z,.56,x],[z,-.96,x]]),n.push({x:M,z:P,r:.09})}for(const y of[-.12,-.44,-.76])s.push(new No(m,.028,.1).rotateY(-Math.atan2(g,b)).translate(u,y,w))}for(const f of o)for(const r of f.ladders??[])l(...r);for(const{steps:f}of o){if(!f)continue;const{start:[r,i],forward:[u,w]}=f;for(const b of[-.35,.35]){const g=(y,M)=>[r+y*u-b*w,M,i+y*w+b*u],m=g(-.35,0);c(m[0],m[2]),a([m,g(-.35,.68),g(-.21,.86),g(.12,.8),g(.95,.39),g(1.11,.21),g(1.11,-.74)]),n.push({x:m[0],z:m[2],r:.08})}}for(const[f,r]of o.flatMap(i=>i.showers??[]))c(f,r),a([[f,0,r],[f,1.8,r],[f-.03,1.99,r],[f-.19,2.13,r],[f-.33,2.13,r],[f-.36,2.09,r]],.024),s.push(new yo(.031,.068,.046,20).translate(f-.36,2.07,r)),s.push(new yo(.027,.03,.07,16).rotateZ(Math.PI/2).translate(f-.041,1.04,r)),n.push({x:f,z:r,r:.07});const p=[],h=[];for(const[f,r]of o.flatMap(i=>i.covers??[]))p.push(new yo(.14,.14,.008,48).translate(f,.004,r)),h.push(new yo(.012,.012,.003,12).translate(f+.08,.009,r));for(const[f,r]of o.flatMap(i=>i.drains??[])){const i=new Bt;i.box(f-.19,0,r-.19,f+.19,.006,r+.19),p.push(i.build()),h.push(new yo(.15,.15,.006,48).translate(f,.009,r));for(const u of[.054,.079,.104,.129])s.push(new Os(u,.004,6,48).rotateX(Math.PI/2).translate(f,.013,r));for(let u=0;u<4;u++)s.push(new No(.27,.005,.008).rotateY(u*Math.PI/4).translate(f,.014,r));s.push(new yo(.042,.042,.01,24).translate(f,.015,r))}for(const[f,r]of[[p,e.coping],[h,e.ironBlack]]){if(!f.length)continue;const i=new Ht(Js(f),r);i.receiveShadow=!0,t.add(i)}const d=[],v=[];for(const{centre:f,rings:r}of o)for(const[i,u]of r??[]){const w=Math.atan2(f[0]-i,f[1]-u);c(i,u),s.push(new yo(.025,.031,1.23,12).translate(i,.615,u));const b=g=>g.translate(0,0,.104).rotateY(w).translate(i,.92,u);s.push(new No(.042,.04,.21).rotateY(w).translate(i+.08*Math.sin(w),1.135,u+.08*Math.cos(w))),d.push(b(new Os(.287,.064,14,56)));for(let g=0;g<4;g++)v.push(b(new Os(.287,.066,14,6,.32).rotateZ(g*Math.PI/2-.16))),v.push(b(new Os(.351,.006,6,16,Math.PI/2).rotateZ(g*Math.PI/2)));n.push({x:i,z:u,r:.13})}for(const[f,r]of[[s,e.steel],[d,e.lifeRing],[v,e.lifeRingWhite]]){if(!f.length)continue;const i=new Ht(Js(f),r);i.castShadow=i.receiveShadow=!0,t.add(i)}return{group:t,obstacles:n}}function f5(e){const{group:o,obstacles:t}=h5(e,[sa,na]),n=new Bt,s=new Bt;n.box(-.55,0,-.45,.55,.51,.45),n.box(-.575,.51,-.475,.575,.57,.475);for(const a of[-1,1]){const c=a*.265;s.box(c-.235,.048,.45,c+.235,.477,.454);for(let l=0;l<10;l++)n.box(c-.228,.062+.04*l,.454,c+.228,.09+.04*l,.472);s.box(c-.02,.38,.471,c+.02,.42,.485)}for(const[a,c]of[[n,e.painted],[s,e.ironBlack]]){const l=new Ht(a.build(),c);l.position.set(-171.28,0,19.6),l.rotation.y=40.1*Math.PI/180,l.castShadow=l.receiveShadow=!0,o.add(l)}return t.push({x:-171.28,z:19.6,r:.72}),{group:o,obstacles:t}}function d5(e,o,t=!1){const s=Math.max(96,Math.round(512/o*.22)),a=document.createElement("canvas");a.width=512,a.height=s;const c=a.getContext("2d");c.fillStyle="#e9e6dc",c.fillRect(0,0,512,s);const l=Math.max(1,Math.round(o/.15));c.strokeStyle="rgba(120,120,110,0.55)",c.lineWidth=2;for(let h=1;h<l;h++)c.beginPath(),c.moveTo(h/l*512,0),c.lineTo(h/l*512,s),c.stroke();if(c.strokeStyle="#1d3f8f",c.lineWidth=s*.06,c.strokeRect(s*.07,s*.07,512-s*.14,s-s*.14),c.fillStyle="#1d3f8f",c.font="600 "+Math.round(s*.5)+"px Georgia, 'Times New Roman', serif",c.textAlign="center",c.textBaseline="middle",c.fillText(e,512/2,s*.54,512*.86),e==="CALLE ELENA 18 36"){c.clearRect(0,0,512,s);let h=0;for(const d of e.split(" ")){const v=d.length*34;c.fillStyle="#14181e",c.fillRect(h,15,v,66),c.fillStyle="#faf9ed",c.font="bold 44px Georgia, serif",c.fillText(d,h+v/2,50,v-6),h+=v+12}}if(t||e==="CALLE DE ELENA"||e==="CALLE MIGUEL 1 19"){const h=512/e.length;c.clearRect(0,0,512,s),c.font="bold "+Math.round(s*.81)+"px Georgia, serif",[...e].forEach((d,v)=>{d!==" "&&(c.fillStyle="#181923",c.fillRect(v*h+1,0,h-2,s),c.fillStyle="#fffced",c.fillText(d,(v+.5)*h,s*.54,h-5))})}const p=new K1(a);return p.colorSpace=ec,p.anisotropy=4,p}function Ln(e,o=18){return new ir(e.map(([t,n])=>new De(t,n)),o)}function u5(){const e=[[428,-8,180],[430,-6,90],[430,8,90],[425,13,0],[329,13,0],[325,10,-50],[323,4,0],[318,4,0],[315,8,35],[312,9,0],[106,9,0],[102,13,0],[96,13,0],[92,9,0],[69,9,0],[65,13,0],[60,13,0],[56,9,0]],o=new Bt,t=64,n=o.vertex([0,-.008,0],[0,-1,0],0,0),s=o.vertex([0,.009,0],[0,1,0],0,0);let a=[];for(const[p,h,d]of e){const v=d*Math.PI/180,f=Array.from({length:t},(r,i)=>{const u=2*Math.PI*i/t,w=Math.cos(u),b=Math.sin(u),g=w*p/1e3,m=b*p/1e3;return o.vertex([g,h/1e3,m],[w*Math.sin(v),Math.cos(v),b*Math.sin(v)],g,m)});for(let r=0;r<t;r++){const i=(r+1)%t;a.length?(o.tri(a[r],f[r],f[i]),o.tri(a[r],f[i],a[i])):o.tri(n,f[r],f[i])}a=f}for(let p=0;p<t;p++)o.tri(s,a[(p+1)%t],a[p]);const c=At({key:"elena-lawn-cover",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  float r = length(uv);
  float aa = clamp(.55*fwidth(r),.001,.012);
  float collar = smoothstep(.320-aa,.320+aa,r);
  float joint = 1.-smoothstep(.003,.006+aa,abs(r-.320));
  float ribs = min(abs(r-.0625),abs(r-.099));
  float worn = 1.-smoothstep(.003,.005+aa,ribs);
  float grain = (vnoise2(uv*255.)-.5)*(1.-smoothstep(.002,.008,pfwidth(uv)));
  float oxide = vnoise2(uv*19.)*.65+vnoise2(uv*72.)*.35;
  vec3 casting = mix(vec3(.15,.146,.13),vec3(.35,.342,.30),oxide);
  s.albedo = (casting+.115*collar+.09*worn)*(1.+.55*grain)*(1.-.81*joint);
  s.albedo *= 1.-.34*smoothstep(.41,.43,r);
  s.height = .00047*grain+.00035*oxide;
  s.metal = .42-.31*collar;
  s.rough = .74+.12*collar-.16*worn;
  return s;
}`}),l=new Ht(o.build(),c);return l.name="elena-lawn-cover",l.position.set(-154.68,.098,61.42),l.receiveShadow=!0,l}function p5(e,o){const t=new go;t.name="props";const n=[],s=[];for(const m of o.signs){const y=m.h??(m.text.length<=3?.18:.22),M=new rr(m.w,y),P=$1(d5(m.text,m.w,m.darkTiles),new xt(.8,.8,.76),"sign-"+m.text.replace(/\s/g,"")),z=new Ht(M,P);z.position.set(m.x+m.nx*.012,m.y,m.z+m.nz*.012),z.lookAt(m.x+m.nx,m.y,m.z+m.nz),t.add(z)}const a=Ln([[0,0],[.17,0],[.2,.05],[.25,.42],[.28,.46],[.29,.5],[.255,.5],[.23,.46],[0,.44]]),c=Ln([[0,0],[.11,0],[.13,.04],[.16,.28],[.18,.31],[.15,.31],[0,.29]]),l=Ln([[0,0],[.12,0],[.2,.12],[.24,.3],[.2,.48],[.16,.52],[.18,.55],[.14,.55],[0,.5]]),p=Ln([[0,0],[.22,0],[.27,.035],[.255,.04],[.2,.012],[0,.012]],24),h=[[0,0],[.17,0],[.18,.023],[.185,.07],[.245,.41],[.265,.417],[.272,.476],[.268,.486],[.249,.486],[.232,.436],[0,.436]],d=Ln(h,32),v=d.getIndex().array,f=(h.length-1)*6,r=[],i=[];for(let m=0;m<v.length;m+=f){const y=m+f;r.push(...v.subarray(m,y-6)),i.push(...v.subarray(y-6,y))}d.setIndex(r.concat(i)),d.clearGroups(),d.addGroup(0,r.length,0),d.addGroup(r.length,i.length,1);const u=At({key:"elena-arch-clay",surface:`PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
      PS s = newPS();
      float height = wp.y - ${it.toFixed(4)};
      float south = 1.0 - step(0.0, dot(wp.xz - vec2(${lt.ox},${lt.oz}), vec2(${lt.cx},${lt.cz})));
      float grain = vnoise(wp * 135.);
      float patchiness = fbm3(wp * vec3(12.,17.,12.)) + .19*(grain-.5);
      // Dry salt blooms concentrate on the lower south wall of the pot.
      float lime = smoothstep(.57,.68,patchiness + .102*south - .25*height);
      vec3 clay = vec3(.25,.067,.032) * (.65 + .49*patchiness + .19*grain);
      s.albedo = mix(clay, vec3(.65,.53,.41), lime * mix(.11,.94,south));
      float lip = smoothstep(.411,.428,height) - smoothstep(.43,.447,height);
      float shade = .43 + .57*smoothstep(.025,.135,height);
      shade *= (1. - .33*lip) * (1. - .30*smoothstep(.37,.49,height));
      s.albedo *= shade * mix(.76,.54,south);
      s.rough = .87;
      s.height = grain*.001 + lime*.0013;
      return s;
    }`}),w=(m,y,M,P,z="none",x=!1,k=0)=>{const E=k?new Ht(d,[u,e.soil]):new Ht(x?l:P?a:c,x?e.ceramicBlue:e.pot);k&&!P&&E.scale.set(.66,.64,.66),E.position.set(m,y+(k?.012*(P?1:.7):.03),M);const I=new Ht(p,k?u:e.pot);I.position.set(m,y,M),I.scale.setScalar(P?1:.7),I.receiveShadow=!0,t.add(I),E.rotation.y=m*3.1,E.castShadow=!0,E.receiveShadow=!0,t.add(E);const D=P?.5:x?.55:.31;n.push({x:m,y:y+D+(k&&P?.47-k*.055:P?.45:.26),z:M,r:k&&P?.46:P?.48:.28,n:P?520:180,flower:z,hall:!!k}),s.push({x:m,z:M,r:P?.38:.25})};for(const m of[-1,1]){const[y,M]=J(lt,8.25,m);w(y,it,M,!0,"none",!1,m)}const b=new Bt,g=new Bt;for(const[m,y]of[[9.55,-.91],[10.08,.92],[11.15,-.93],[11.55,.94]]){const[M,P]=J(lt,m,y),z=(x,k,E,I,D,T,A)=>{const[C,G]=J(lt,m+k,y+E);x.obox(C,G,lt.ax,lt.az,I,D,it+T,it+A)};z(b,0,0,.677,.395,0,.255),z(g,0,0,.636,.357,.255,.292);for(const x of[-1,1])z(b,x*.33,0,.04,.42,.255,.314),z(b,0,x*.19,.62,.04,.255,.314);s.push({x:M,z:P,r:.25}),n.push({x:M,y:it+.57,z:P,r:.28,n:180,flower:"none",hall:!0});for(let x=0;x<3;x++){const[k,E]=J(lt,m+.24*x,y);n.push({x:k,y:it+.81+x*.23+(y>0?.12:0),z:E,r:.34+.03*x,n:235,hall:!0})}}for(const m of[new Ht(b.build(),e.painted),new Ht(g.build(),e.soil)])m.castShadow=m.receiveShadow=!0,m.name="elena-hedge-bed",t.add(m);for(const[m,y,M]of[[1.78,-ue+.35,!0],[1.68,ue-.35,!0],[5.6,-ue+.3,!1]]){const[P,z]=J(Ie,m,y);w(P,Kt,z,M,"none",!M)}for(const m of[-1,1]){const[y,M]=J(Me,vo-1.72,m*.86);w(y,Kt,M,!1,"red")}for(const[m,y]of[[-150.6,46.7],[-158.6,26.6],[-146,47.6]])w(m,0,y,!1,"red");{const m=new Bt,[y,M]=J(Ie,5.75,ue-.28),P=Ie.ax,z=Ie.az;for(let k=-2;k<=2;k++)m.obox(y+Ie.cx*k*.082,M+Ie.cz*k*.082,P,z,1.5,.074,.42,.46);for(const k of[.55,.67,.79])m.obox(y+Ie.cx*.17,M+Ie.cz*.17,P,z,1.5,.045,k,k+.105);for(const k of[-.65,.65])m.obox(y+P*k,M+z*k,P,z,.06,.4,0,.42),m.obox(y+P*k+Ie.cx*.17,M+z*k+Ie.cz*.17,P,z,.05,.05,.42,.9);const x=new Ht(m.build().translate(0,Kt,0),e.timberBench);x.castShadow=!0,x.receiveShadow=!0,t.add(x),s.push({x:y+P*.5,z:M+z*.5,r:.35},{x:y-P*.5,z:M-z*.5,r:.35})}return t.add(u5()),{group:t,balls:n,obstacles:s}}const m5=`
#include <packing>
uniform float uTime; uniform sampler2D tShadow; uniform mat4 uShadowMat; uniform vec3 uBoxMin; uniform vec3 uBoxSize;
uniform float uPx; uniform float uBias;
attribute vec4 aSeed;
varying float vLit; varying float vFade;
void main(){
  // slow Brownian drift, wrapped inside the box
  vec3 p = aSeed.xyz;
  float t = uTime * (0.6 + 0.8 * aSeed.w);
  p += vec3(sin(t * 0.21 + aSeed.w * 30.0) * 0.12 + t * 0.012, sin(t * 0.17 + aSeed.x * 9.0) * 0.08 - t * 0.006, cos(t * 0.19 + aSeed.z * 7.0) * 0.12);
  p = uBoxMin + mod(p, vec3(1.0)) * uBoxSize;
  vec4 wp = modelMatrix * vec4(p, 1.0);
  vec4 sc = uShadowMat * wp;
  vec3 s = sc.xyz / sc.w;
  float lit = 0.0;
  if (s.x > 0.0 && s.x < 1.0 && s.y > 0.0 && s.y < 1.0 && s.z < 1.0) lit = step(s.z - uBias, unpackRGBAToDepth(texture2D(tShadow, s.xy)));
  vLit = lit;
  vec4 mv = viewMatrix * wp;
  gl_Position = projectionMatrix * mv;
  float d = -mv.z;
  vFade = smoothstep(0.3, 1.2, d) * (1.0 - smoothstep(9.0, 16.0, d)) * (0.5 + 0.5 * sin(t * 2.0 + aSeed.w * 50.0));
  gl_PointSize = clamp(uPx * (0.007 + 0.008 * aSeed.w) / max(d, 0.1), 1.0, 5.0);
}`,v5=`
layout(location = 1) out highp vec4 gNormal;
uniform vec3 uSunColor; uniform float uGain;
varying float vLit; varying float vFade;
void main(){
  vec2 c = gl_PointCoord - 0.5;
  float a = smoothstep(0.5, 0.1, length(c));
  if (vLit < 0.5 || a < 0.01) discard;
  gl_FragColor = vec4(uSunColor * uGain * a * vFade, 1.0);
  gNormal = vec4(0.0);
}`;function g5(e){const o=new go;o.name="motes";const t=[];for(const s of e){const a=new Float32Array(s.n*3),c=new Float32Array(s.n*4);for(let i=0;i<s.n;i++)c[i*4]=Math.random(),c[i*4+1]=Math.random(),c[i*4+2]=Math.random(),c[i*4+3]=Math.random();const l=new Lo;l.setAttribute("position",new pc(a,3)),l.setAttribute("aSeed",new pc(c,4));const p=s.a1-s.a0,h=s.c1-s.c0,d=new Qa({vertexShader:m5,fragmentShader:v5,uniforms:{uTime:jt.uTime,uSunColor:jt.uSunColor,tShadow:{value:null},uShadowMat:{value:new Ne},uBoxMin:{value:new e0(0,s.y0,0)},uBoxSize:{value:new e0(p,s.y1-s.y0,h)},uPx:{value:800},uBias:{value:.001},uGain:{value:1.6}},blending:Ai,depthWrite:!1,transparent:!0}),v=new Ti(l,d);v.frustumCulled=!1;const[f,r]=J(s.f,s.a0,s.c0);v.matrixAutoUpdate=!1,v.matrix.makeBasis(new e0(s.f.ax,0,s.f.az),new e0(0,1,0),new e0(s.f.cx,0,s.f.cz)),v.matrix.setPosition(f,0,r),v.renderOrder=20,o.add(v),t.push(d)}return{group:o,bind:(s,a)=>{const c=s.shadow.map;for(const l of t)l.uniforms.tShadow.value=c?c.texture:null,l.uniforms.uShadowMat.value.copy(s.shadow.matrix),l.uniforms.uPx.value=a,l.uniforms.uBias.value=Math.abs(s.shadow.bias)*1.5+3e-4,l.visible=!!c}}}async function w5(e,o,t){const n=new go;n.name="world";const s=i5(),a=()=>new Promise(q=>setTimeout(q,0));o(.05,"Laying the terracotta");const c=xl(Ll(Fl)),l=new Ht(I3(jr),c);l.receiveShadow=!0,l.name="ground",n.add(l);{const q=new Lo,_=[[1,po,-It,.12],[Ye.level.rampLength,po,.12,It],[po,ze.a1,-ze.hw,ze.hw],[Be.a0,Be.a1+.3,-1.7,Be.hw]],j=[],F=[];for(const[t0,O,o0,i0]of _){const z0=j.length/3;for(const[h0,X0]of[[t0,o0],[O,o0],[O,i0],[t0,i0]]){const[H0,gt]=J(lt,h0,X0);j.push(H0,it,gt)}F.push(z0,z0+2,z0+1,z0,z0+3,z0+2)}if(q.setAttribute("position",new be(j,3)),q.setAttribute("normal",new be(j.map((t0,O)=>O%3===1?1:0),3)),q.setAttribute("uv",new be(new Array(j.length/3*2).fill(0),2)),q.setIndex(F),q.computeVertexNormals(),q.getAttribute("normal").getY(0)<0){for(let t0=0;t0<F.length;t0+=3)[F[t0+1],F[t0+2]]=[F[t0+2],F[t0+1]];q.setIndex(F),q.computeVertexNormals()}const U=new Ht(q,c);U.receiveShadow=!0,n.add(U)}await a();const p=new Bt,h=(q,_,j,F,B,U,t0=U)=>{const O=(o0,i0,z0)=>{const[h0,X0]=J(q,o0,i0);return[h0,z0,X0]};p.quad(O(_,F,U),O(_,B,U),O(j,B,t0),O(j,F,t0))},d=-1.075;h(Ft,0,eo,d,.02,0,Kt);const[v,f]=J(Ft,0,d),[r,i]=J(Ft,eo,d),u=[-Ft.cx,0,-Ft.cz];p.tri(p.vertex([v,0,f],u,0,0),p.vertex([r,Kt,i],u,eo,Kt),p.vertex([r,0,i],u,eo,0)),ro.forEach((q,_)=>h(Ft,q,ro[_+1]??eo,.02,.78,Kt*(_+1)/ro.length)),n.add(L3(s,c)),n.add(D3(s)),n.add(C3(s,c)),n.add(G3(s,t.foliageDensity)),h(Ft,eo,hr,-1.12,1.12,Kt);const w=(q,_=!1)=>{const j=t0=>bt(Ft,...J(Ie,t0,q))[1],F=_?co:(-1.12-j(0))/(j(1)-j(0)),[B,U]=J(Ie,F,q);return[B,Kt+(_?.001:0),U]};p.quad(w(-ue),w(ue),w(ue,!0),w(-ue,!0)),h(Po,0,ne.end,-.64,ne.across[0],0,.5),ne.risers.forEach((q,_)=>h(Po,q+Fs,ne.risers[_+1]??ne.end,ne.across[0],ne.across[1],.5*(_+1)/ne.risers.length)),n.add(j3(s));const b=Do.find(q=>q.id==="miguel-inner");for(let q=1;q<b.pts.length;q++){const[_,j]=b.pts[q-1],[F,B]=b.pts[q],U=ee([_,j],[F-_,B-j]);h(U,-.07,Math.hypot(F-_,B-j)+.07,-1.15,1.15,Kt+5e-4*q)}const g=(q,_)=>{const[j,F]=J(Me,-.35,q);if(_)return[j,Kt+.002,F];const U=(-1.5-bt(Fe,j,F)[1])/(Me.ax*Fe.cx+Me.az*Fe.cz);return[j+Me.ax*U,Kt,F+Me.az*U]};p.quad(g(-1.27,!0),g(1.27,!0),g(1.27,!1),g(-1.27,!1)),Pr.draw(p);const m=new Ht(p.build(),c);m.receiveShadow=!0,m.name="cervantes-upper-lane",n.add(m),o(.2,"Raising the walls");const y=r5(s);y.signs.push(...l2),n.add(y.group),n.add(Rl(s,t.foliageDensity,!1)),await a(),o(.45,"Filling the pools");const M=f5(s);n.add(M.group);const P=p5(s,y);n.add(P.group),await a();const z=[...M.obstacles,...P.obstacles],x=(q,_)=>{if(Hl(q,_))return!1;const[j,F]=bt(lt,q,_);if(j>=ze.a1-.34&&j<=Be.a1&&Math.abs(F)<Be.hw)return!1;const B=j>po-.55?1.15:It;let U=j>=-1.38&&j<ze.a1-.34&&Math.abs(F)<B-.22;if(ja(j,F,.22)&&(U=!0),j>=0&&j<ze.a1&&Math.abs(F)<It&&!U)return!1;for(const R0 of Do){const d0=qs(R0,q,_);d0.d<=R0.hw-.05&&d0.s>=R0.walk[0]&&d0.s<=R0.walk[1]&&(U=!0)}if(!U)for(const R0 of no)uo(R0,q,_,-.22)&&(U=!0);!U&&q>Ot.x0+.25&&q<Ot.x1&&_>Ot.z0+.25&&_<Ot.z1-.25&&(U=!0),!U&&q>-137.65&&q<-119.7&&_>85.8&&_<99.3&&(U=La(q,_)||q>-137.58+Math.max(0,_-89.43)*.45&&q<-121&&_>86.3&&_<98);const[t0,O]=bt(f1,q,_);t0>=-.56&&t0<js-.22&&Math.abs(O)<.31&&(U=!0);const[o0,i0]=bt(Po,q,_);if(o0>=0&&o0<ne.end&&(i0<-.6||i0>ne.across[1])&&Math.abs(i0)<1.4||o0>2.4&&o0<3.7&&Math.abs(i0)>.61&&Math.abs(i0)<1.4||(U=t2(q,_)||J2(q,_)||kc(q,_)||(a2(q,_)??U),Bi(q,_)||!U&&!ji(q,_))||_>89&&_<101&&q<-134&&q>-140&&(je(q,_,Ha)||Wo(q,_,Ha)<.22))return!1;const[z0,h0]=bt(Me,q,_);if(z0>vo-1.39&&z0<vo-.78&&Math.abs(h0)>.8&&Math.abs(h0)<1.8||z0>-.78&&z0<.1&&Math.abs(h0)>.63&&Math.abs(h0)<1.9)return!1;const[X0,H0]=bt(We,q,_);if(X0>-1&&X0<.4&&Math.abs(H0)>.51&&Math.abs(H0)<3.9)return!1;const[gt,wt]=bt(Ie,q,_);if(Math.abs(gt-co+.15)<.36&&Math.abs(wt)>.9&&Math.abs(wt)<ue+.3||gt>Io-.48&&gt<Io+.15&&Math.abs(wt)>1.14&&Math.abs(wt)<1.94||al(q,_,.38)||nl(q,_,.38))return!1;for(const R0 of z)if(Math.hypot(q-R0.x,_-R0.z)<R0.r+.2)return!1;return!0};o(.6,"Training the bougainvillea");const k=$3(s,y,t.foliageDensity,(q,_,j)=>$a(q,_,j),P.balls);n.add(k.group);const E=Bl(k.group,s,t.foliageDensity);for(const q of k.obstacles)z.push(q);await a();const I=[];for(const q of y.lanterns.filter(_=>_.hanging)){const _=new Ei(16761993,1.3,6.5,2);_.position.set(q.x,q.y-.9,q.z),_.castShadow=!1,n.add(_),I.push(_)}const D=[];{const[q,_]=J(lt,po/2,0);D.push([q,_,lt.ax,lt.az,po/2,It,us,2.4]);const[j,F]=J(Ie,(co+Io)/2,0),[B,U]=J(Me,vo/2,0);D.push([B,U,Me.ax,Me.az,vo/2,1.27,Go,1.5]),D.push([j,F,Ie.ax,Ie.az,(co-Io)/2,ue,Go,2.2])}An("covered passages",D.length,jt.uCoverA.value.length),D.forEach((q,_)=>{jt.uCoverA.value[_].set(q[0],q[1],q[2],q[3]),jt.uCoverB.value[_].set(q[4],q[5],q[6],q[7])});const T=D.map(q=>({cx:q[0],cz:q[1],ax:q[2],az:q[3],halfLen:q[4]+1.2,halfWidth:q[5]+.2,height:q[6]+.2,density:.2}));{const q=ze.a0,_=Be.a1,[j,F]=J(lt,(q+_)/2,0);T.push({cx:j,cz:F,ax:lt.ax,az:lt.az,halfLen:(_-q)/2,halfWidth:ze.hw+.2,height:3.6,density:.18})}An("shaft air boxes",T.length,Pe.air);const A=(q,_)=>{for(const j of D){const F=q-j[0],B=_-j[1],U=F*j[2]+B*j[3],t0=-F*j[3]+B*j[2];if(Math.abs(U)<j[4]&&Math.abs(t0)<j[5]+.1)return Math.min(1,(j[4]-Math.abs(U))/2)}return 0},C=(q,_)=>{for(const B of Wr.mats){const U=q-B.x,t0=_-B.z,O=Math.cos(B.angle),o0=Math.sin(B.angle);if(Math.abs(O*U+o0*t0)<B.along&&Math.abs(-o0*U+O*t0)<B.across)return"pebble"}const[j,F]=bt(lt,q,_);if(ja(j,F)&&Math.abs(F)>It)return"tile";if(j>0&&j<1.65&&F>.12&&F<It)return"rubber";for(const B of no)if(uo(B,q,_)&&B.kind===2)return"glaze";if(kc(q,_)&&vr(q,_)[0]>=.15)return"tile";if(La(q,_)||_>85&&q>-139)return"deck";for(const B of Do)if(qs(B,q,_).d<B.hw&&B.kind===2)return"glaze";return"tile"},G=g5([{f:lt,a0:.2,a1:po,c0:-It+.05,c1:It-.05,y0:it+.1,y1:us-.1,n:1400},{f:lt,a0:po,a1:Be.a1,c0:-1.7,c1:Be.hw,y0:it+.1,y1:3.3,n:1600}]);n.add(G.group),e.add(n),o(1,"Ready");const W=[...k.emitters,{x:Ba[0],z:Ba[1],kind:"pool"},{x:Fa[0],z:Fa[1],kind:"pool"}];return{group:n,sections:E,mats:s,arch:y,walkable:x,groundY:Er,surfaceAt:C,coverAt:A,airs:T,lights:I,emitters:W,motes:G}}const x5=2.1,Jc=3.8,b5=.75;class y5{constructor(o){$0(this,"x",0);$0(this,"z",0);$0(this,"yaw",0);$0(this,"pitch",0);$0(this,"eye",1.62);$0(this,"y",0);$0(this,"vx",0);$0(this,"vz",0);$0(this,"phase",0);$0(this,"crouchT",0);$0(this,"yawVel",0);$0(this,"dip",0);$0(this,"lastGround",0);$0(this,"onStep",null);$0(this,"speed",0);this.env=o}teleport(o,t,n,s,a){this.x=o,this.z=t,this.yaw=n*Math.PI/180,this.pitch=s*Math.PI/180,this.vx=this.vz=0,this.lastGround=this.env.groundY(o,t),this.y=a!==void 0?a-this.eye:this.lastGround}update(o,t,n){var P;this.yaw+=t.lookDX,this.pitch=Math.max(-1.35,Math.min(1.35,this.pitch-t.lookDY)),this.yawVel=this.yawVel*.85+t.lookDX/Math.max(o,.001)*.15;const s=t.crouch?1:0;this.crouchT+=(s-this.crouchT)*Math.min(1,o*8);const a=t.crouch?b5:t.run?Jc:x5,c=Math.sin(this.yaw),l=-Math.cos(this.yaw),p=Math.cos(this.yaw),h=Math.sin(this.yaw);let d=c*t.move.y+p*t.move.x,v=l*t.move.y+h*t.move.x;const f=Math.hypot(d,v);f>1&&(d/=f,v/=f);const r=d*a,i=v*a,u=f>.01?7:9;this.vx+=(r-this.vx)*Math.min(1,o*u),this.vz+=(i-this.vz)*Math.min(1,o*u);const w=this.x,b=this.z,g=Math.max(1,Math.ceil(Math.hypot(this.vx,this.vz)*o/.08));for(let z=0;z<g;z++){const x=this.vx*o/g,k=this.vz*o/g,E=this.x+x,I=this.z+k;this.env.walkable(E,I)?(this.x=E,this.z=I):this.env.walkable(E,this.z)?(this.x=E,this.vz*=.5):this.env.walkable(this.x,I)?(this.z=I,this.vx*=.5):(this.vx*=.2,this.vz*=.2)}const m=Math.hypot(this.x-w,this.z-b);this.speed=o>0?m/o:0;const y=this.env.groundY(this.x,this.z);Math.abs(y-this.lastGround)>.05&&(this.dip=Math.min(.05,this.dip+.025)),this.lastGround=y,this.y+=(y-this.y)*Math.min(1,o*10),this.dip*=Math.exp(-o*7);const M=this.phase;this.phase+=m*(t.run?2.15:2.6),Math.floor(M/Math.PI)!==Math.floor(this.phase/Math.PI)&&this.speed>.3&&((P=this.onStep)==null||P.call(this,this.speed))}apply(o,t,n){const s=this.eye-(this.eye-1.05)*this.crouchT,a=t,c=Math.min(1,this.speed/Jc),l=Math.abs(Math.sin(this.phase))*(.022+.03*c)*a*Math.min(1,this.speed/.6),p=Math.sin(this.phase)*.012*a*Math.min(1,this.speed/.6),h=Math.sin(n*1.6)*.004*a,d=Math.cos(this.yaw),v=Math.sin(this.yaw);o.position.set(this.x+d*p,this.y+s+l+h-this.dip*a,this.z+v*p),o.rotation.order="YXZ";const f=te.clamp(-this.yawVel*.012,-.05,.05)*a+Math.sin(this.phase*.5)*.004*a*c;o.rotation.set(this.pitch+Math.sin(n*.9)*.002*a,-this.yaw,f)}}function Qc(e,o,t=!1){const n=Math.floor(e.sampleRate*o),s=e.createBuffer(2,n,e.sampleRate);for(let a=0;a<2;a++){const c=s.getChannelData(a);let l=0,p=0,h=0;for(let d=0;d<n;d++){const v=Math.random()*2-1;t?(l=.99765*l+v*.099,p=.963*p+v*.2965,h=.57*h+v*1.0526,c[d]=(l+p+h+v*.1848)*.18):c[d]=v}}return s}function tr(e,o,t){const n=Math.floor(e.sampleRate*o),s=e.createBuffer(2,n,e.sampleRate);for(let a=0;a<2;a++){const c=s.getChannelData(a);for(let l=0;l<n;l++){const p=l/e.sampleRate;c[l]=(Math.random()*2-1)*Math.pow(1-p/o,3)*.5}for(const l of t){const p=Math.floor((l+a*.0031)*e.sampleRate);p<n&&(c[p]+=.6*(1-l/o))}}return s}class M5{constructor(o){$0(this,"ctx",null);$0(this,"master");$0(this,"dry");$0(this,"wetIn");$0(this,"wetOut");$0(this,"passageSend");$0(this,"courtSend");$0(this,"noise");$0(this,"pink");$0(this,"cicadas",[]);$0(this,"pools");$0(this,"poolGain");$0(this,"poolPanner");$0(this,"outside");$0(this,"nextSong",0);$0(this,"nextVoice",0);$0(this,"birds");$0(this,"whistle");$0(this,"enabled",!0);this.pools=o.filter(t=>t.kind==="pool"),this.birds=o.filter(t=>t.kind==="cicada")}start(){if(!this.enabled)return;if(this.ctx){this.ctx.state!=="running"&&this.ctx.resume();return}const o=window.AudioContext||window.webkitAudioContext;if(!o)return;const t=new o;this.ctx=t,t.resume(),this.noise=Qc(t,3),this.pink=Qc(t,6,!0);const n=t.createBiquadFilter();n.type="highpass",n.frequency.value=36;const s=t.createDynamicsCompressor();s.threshold.value=-18,s.ratio.value=3,this.master=t.createGain(),this.master.gain.value=0,this.master.gain.setTargetAtTime(.9,t.currentTime,.18),this.master.connect(n).connect(s).connect(t.destination),this.dry=t.createGain(),this.dry.connect(this.master),this.outside=t.createGain(),this.outside.connect(this.dry),this.wetIn=t.createGain(),this.wetOut=t.createGain(),this.wetOut.gain.value=.5,this.wetOut.connect(this.master);const a=t.createConvolver();a.buffer=tr(t,.75,[.009,.018,.027,.041,.055]);const c=t.createConvolver();c.buffer=tr(t,1.3,[.03,.07]),this.passageSend=t.createGain(),this.courtSend=t.createGain(),this.passageSend.gain.value=0,this.courtSend.gain.value=.25,this.wetIn.connect(this.passageSend).connect(a).connect(this.wetOut),this.wetIn.connect(this.courtSend).connect(c).connect(this.wetOut),t.listener.positionY.value=1.6,this.beds()}setEnabled(o){o&&!this.enabled&&this.ctx&&(this.nextSong=this.ctx.currentTime+.6),this.enabled=o,this.ctx&&this.master.gain.setTargetAtTime(o?.9:0,this.ctx.currentTime,.1)}loop(o,t=1){const n=this.ctx.createBufferSource();return n.buffer=o,n.loop=!0,n.playbackRate.value=t,n.loopStart=Math.random()*.5,n.start(0,Math.random()*o.duration),n}panner(o,t,n,s=3,a=1.2){const c=this.ctx.createPanner();return c.panningModel="HRTF",c.distanceModel="inverse",c.refDistance=s,c.rolloffFactor=a,c.positionX.value=o,c.positionY.value=t,c.positionZ.value=n,c}beds(){const o=this.ctx;{const s=this.loop(this.pink,1),a=o.createBiquadFilter();a.type="bandpass",a.frequency.value=1400,a.Q.value=.4;const c=o.createGain();c.gain.value=.016;const l=o.createOscillator();l.frequency.value=.07;const p=o.createGain();p.gain.value=.009,l.connect(p).connect(c.gain),l.start(),s.connect(a).connect(c).connect(this.outside)}for(const[s,a,c]of[[-214,8.3,.67],[-75,11.8,.84]]){const l=o.createBiquadFilter();l.type="lowpass",l.frequency.value=750,l.Q.value=-3;const p=o.createGain();p.gain.value=.037;const h=o.createOscillator();h.frequency.value=1/a;const d=o.createGain();d.gain.value=.022,h.connect(d).connect(p.gain);const v=o.createGain();v.gain.value=420,h.connect(v).connect(l.frequency),h.start(),this.loop(this.pink,c).connect(l).connect(p).connect(this.panner(s,0,250,85,.35)).connect(this.outside)}const t=this.birds,n=[];for(const s of t)n.every(a=>Math.hypot(a.x-s.x,a.z-s.z)>12)&&n.push(s);for(const s of n.slice(0,7)){const a=this.loop(this.noise,1),c=o.createBiquadFilter();c.type="bandpass",c.frequency.value=4200+Math.random()*2500,c.Q.value=6;const l=o.createGain();l.gain.value=0;const p=o.createOscillator();p.type="square",p.frequency.value=55+Math.random()*60;const h=o.createGain();h.gain.value=.5,p.connect(h).connect(l.gain),p.start();const d=o.createGain();d.gain.value=0;const v=this.panner(s.x,3.5,s.z,2.5,1.4);a.connect(c).connect(l).connect(d).connect(v),v.connect(this.dry),v.connect(this.wetIn),this.cicadas.push({g:d,p:v,x:s.x,z:s.z})}{const s=this.loop(this.noise,.5),a=o.createBiquadFilter();a.type="bandpass",a.frequency.value=600,a.Q.value=3,this.poolGain=o.createGain(),this.poolGain.gain.value=0;const c=o.createOscillator();c.frequency.value=.6;const l=o.createGain();l.gain.value=300,c.connect(l).connect(a.frequency),c.start(),this.poolPanner=this.panner(0,0,0,4.5,1.1),s.connect(a).connect(this.poolGain).connect(this.poolPanner).connect(this.dry)}this.whistle=o.createPeriodicWave([0,0,0,0],[0,1,.085,.025]),this.nextSong=o.currentTime+.65}song(o,t){const n=this.ctx,s=this.nextVoice;this.nextVoice=1-s;const a=this.birds.filter(v=>{const f=Math.hypot(o-v.x,t-v.z);return f>5&&f<17}),c=a[Math.floor(Math.random()*a.length)]??this.birds[0];if(!c){this.nextSong=1/0;return}const l=this.panner(c.x,4.4,c.z,8,.65);l.connect(this.outside);const p=.91+Math.random()*.18;let h=n.currentTime+.04;const d=(v,f,r,i,u)=>{const w=n.createOscillator();w.setPeriodicWave(this.whistle);const b=v*(.9+Math.random()*.2);w.frequency.setValueAtTime(f*p,h),w.frequency.exponentialRampToValueAtTime(r*p,h+b*.32),w.frequency.exponentialRampToValueAtTime(i*p,h+b*.86),w.frequency.exponentialRampToValueAtTime(i*p*.92,h+b);const g=n.createGain();g.gain.setValueAtTime(0,h);const m=u*(2+Math.random()*.5);g.gain.linearRampToValueAtTime(m,h+.012),g.gain.exponentialRampToValueAtTime(m*.65,h+b*.62),g.gain.linearRampToValueAtTime(0,h+b),w.connect(g).connect(l),w.start(h),w.stop(h+b),h+=b+.008+Math.random()*.014};if(!s)d(.19,1740,2310,2100,.021),d(.1,2040,1790,1590,.016),h+=.08+Math.random()*.12,d(.13,1470,1690,2590,.019),Math.random()<.7&&d(.15,2610,2490,1780,.014);else{d(.095,2980,3550,2460,.012),h+=.1;const v=3+Math.floor(Math.random()*4);for(let f=0;f<v;f++){const r=3420-f*95;d(.062,r,r*1.15,r*.75,.012-f*.001)}}this.nextSong=h+2.2+Math.random()*4.8}step(o,t,n){if(!this.ctx||!this.enabled)return;const s=this.ctx,a=s.currentTime,c=s.createBufferSource();c.buffer=this.noise;const l=s.createBiquadFilter(),p=s.createBiquadFilter(),h=s.createGain(),d=(n?.4:1)*(.5+Math.min(.5,t/5))*(.94+Math.random()*.12);let v=.06;switch(o){case"glaze":l.type="bandpass",l.frequency.value=3200,l.Q.value=1.5,v=.09;break;case"pebble":l.type="bandpass",l.frequency.value=2200,l.Q.value=.6,v=.12;break;case"rubber":l.type="lowpass",l.frequency.value=320,l.Q.value=.7,v=.08;break;case"deck":l.type="bandpass",l.frequency.value=1500,l.Q.value=1,v=.05;break;default:l.type="bandpass",l.frequency.value=2400,l.Q.value=1.1,v=.06}if(p.type="peaking",p.frequency.value=350,p.gain.value=8,h.gain.setValueAtTime(0,a),h.gain.linearRampToValueAtTime(.32*d,a+.004),h.gain.exponentialRampToValueAtTime(.001,a+v),c.playbackRate.value=.94+Math.random()*.12,c.connect(l).connect(p).connect(h),h.connect(this.dry),h.connect(this.wetIn),c.start(a,Math.random()*2,v+.02),o==="pebble")for(let f=1;f<3;f++){const r=s.createBufferSource();r.buffer=this.noise;const i=s.createGain();i.gain.setValueAtTime(0,a+f*.025),i.gain.linearRampToValueAtTime(.12*d,a+f*.025+.003),i.gain.exponentialRampToValueAtTime(.001,a+f*.025+.04),r.connect(l),r.connect(i).connect(this.dry),r.start(a+f*.025,Math.random()*2,.05)}}update(o,t,n,s,a,c){if(!this.ctx)return;const l=this.ctx,p=l.listener,h=l.currentTime;p.positionX&&(p.positionX.setTargetAtTime(o,h,.05),p.positionY.setTargetAtTime(t,h,.05),p.positionZ.setTargetAtTime(n,h,.05),p.forwardX.setTargetAtTime(Math.sin(s),h,.05),p.forwardY.value=0,p.forwardZ.setTargetAtTime(-Math.cos(s),h,.05),p.upX.value=0,p.upY.value=1,p.upZ.value=0),this.passageSend.gain.setTargetAtTime(.9*a,h,.3),this.courtSend.gain.setTargetAtTime(.25*(1-a),h,.3),this.cicadas.forEach((f,r)=>{const i=Math.max(0,Math.sin(c*(.09+r*.013)+r*2.1));f.g.gain.setTargetAtTime(.019*i*i*(1-.6*a),h,.5)});let d=1/0,v;for(const f of this.pools){const r=Math.hypot(o-f.x,n-f.z);r<d&&(d=r,v=f)}v&&(this.poolPanner.positionX.value=v.x,this.poolPanner.positionZ.value=v.z),this.poolGain.gain.setTargetAtTime(.08*Math.max(0,1-d/14),h,.4),this.outside.gain.setTargetAtTime(1-a*.59,h,.32),this.enabled&&h>=this.nextSong&&this.song(o,n)}}const Xr=ee([-100.46,74.56],[45.08,-26.42]),z5=(e,o)=>J(Xr,e,o),F5=(e,o)=>bt(Xr,e,o),S5={x0:-125,x1:-46,z0:38,z1:154};function cn(e,o,t,n,s,a,c){const[l,p]=z5(n,s);return{id:e,label:o,photo:"IMG_"+t,x:l,z:p,yaw:a,pitch:c,fov:62,note:"Provisional · separate from pool, Jorge and Picasso"}}const A1=[cn("E2","Eva · east lawn",2336,-11.96,0,59.6,-11),cn("E2A","Eva · pool gate",2504,.045,0,239.6,-12),cn("E2B","Eva · bench",2727,38.4,0,235,-20),cn("E2C","Teodoro · inland",2493,0,40,329.6,-15),cn("E2D","Eva · paving",2732,18.8,0,218,-45),cn("E2E","Teodoro · gardens",2235,0,78,329.6,-12)],[T1,er]=ni.find(e=>e.id==="jorge").points,k5=ee([T1[0],T1[1]],[er[0]-T1[0],er[1]-T1[1]]),P5=(e,o)=>J(k5,e,o),A5={x0:-140,x1:-15,z0:100,z1:198};function rn(e,o,t,n,s,a,c,l){const[p,h]=P5(n,s);return{id:e,label:o,photo:"IMG_"+t,x:p,z:h,yaw:a,pitch:c,fov:62,note:l}}const E1=[rn("J2","Jorge · bench",2182,117,0,240,-12,"Private thresholds opposite the bench"),rn("J2A","Jorge · west",2697,1,0,60,-8,"Flagstones and gateway"),rn("J2B","Teodoro · turn",2234,97,0,254,-19,"Drain and octagon branch"),rn("J2C","Guillermo · inland",2773,136.16,1.6,330,-14,"Squares into octagons"),rn("J2D","Guillermo · seaward",2823,136.16,-6,150,-16,"Return to the junction, truncated south of Jorge"),rn("J2E","Jorge · planter",2230,111,0,39,-32,"Reverse diagnostic of the first brick sill")],T5=[{id:"L3",label:"South pool · Dalí ramp",photo:"IMG_2294",x:-120.92,z:216.71,yaw:58,pitch:-5},{id:"L3C",label:"Open court",photo:"IMG_2980",x:-107.1,z:208,yaw:58,pitch:-9},{id:"L3R",label:"Return to Dalí",photo:"IMG_2978",x:-94.2,z:200,yaw:238,pitch:-7},{id:"L3D",label:"Clover deck",photo:"IMG_3033",x:-91,z:197,yaw:17,pitch:-9},{id:"L3P",label:"Palm and sea",photo:"IMG_2188",x:-91,z:173,yaw:175,pitch:-6},{id:"L3S",label:"Lawn from Paseo",photo:"IMG_2349",x:-75.69,z:202.94,yaw:316,pitch:-3}].map(e=>({...e,fov:62,ev:.7,time:"midday",note:"Provisional south garden sightline"})),E5=[{id:"B3",label:"Barraka · approach",photo:"IMG_2616",x:30.45,z:99.8,yaw:132,pitch:-13,fov:62,ev:.85,note:"Estimated paving join to the green aisle"},{id:"B3A",label:"Barraka · planter",photo:"IMG_2346",x:32.3,z:102.56,yaw:92,pitch:-14,fov:62,ev:.85,note:"Two planted tiers with the cooking boat beyond"},{id:"B3B",label:"Beach · return",photo:"IMG_2615",x:45,z:117.25,yaw:315,pitch:-9,fov:62,ev:.85,note:"Reverse diagnostic from the sand beside the restaurant"},{id:"B3C",label:"Beach · sea",photo:"IMG_2347",x:41.7,z:113.51,yaw:139,pitch:-20,fov:62,ev:.85,note:"Estimated timber end and sea sightline"},{id:"B3D",label:"Barraka · frontage",photo:"IMG_2604",x:11,z:117.39,yaw:59,pitch:-5,fov:62,ev:.85,note:"Paseo, verge and awnings"}],C5={x0:-130,x1:49,z0:90,z1:245},C1=[{id:"P2",label:"Dalí · inside",photo:"IMG_2297",x:-120.7,z:230,yaw:229,pitch:-6,fov:62,note:"Closed pedestrian gate and mesh return"},{id:"P2A",label:"Dalí · apron",photo:"IMG_2297",x:-125.6,z:234.7,yaw:42,pitch:-10,fov:65,note:"Reverse of the parking view, outside the gate"},{id:"P2B",label:"Paseo · east",photo:"IMG_2350",x:-110.38,z:231.98,yaw:48,pitch:-7,fov:60,note:"Sandstone wall and timber edge toward Guillermo"},{id:"P2C",label:"Paseo · west",photo:"IMG_2352",x:-84.83,z:213.65,yaw:231,pitch:-8,fov:62,note:"Return to the Dalí apron"},{id:"P2D",label:"Guillermo · paseo",photo:"IMG_2766",x:-1.6,z:132.5,yaw:255,pitch:-8,fov:68,note:"Private gate and flush crossing"},{id:"P2E",label:"Guillermo · lawn",photo:"IMG_2602",x:-7.3,z:131.3,yaw:133,pitch:-4,fov:62,note:"Reverse view from inside the closed gate"},{id:"P2F",label:"Picasso · mouth",photo:"IMG_2613",x:28.7,z:97.4,yaw:314,pitch:-27,fov:62,note:"Grate at the lane handoff"},...E5,...T5],Ya=[{id:"X3A",label:"Cervantes → Car Park",photo:"IMG_2444",x:-88.5,z:19,yaw:59,pitch:-8,fov:62,time:"midday",note:"Approach from E1 s123 east along Cervantes across Calle de Picasso into the main car park"},{id:"X3B",label:"Cervantes east reverse",photo:"IMG_3202",x:-75.2,z:11,yaw:239,pitch:-10,fov:62,time:"midday",note:"Reverse from the car-park opening looking WSW back into Calle Cervantes"},{id:"X3C",label:"Car park north entrance",photo:"IMG_3131",x:-107.8,z:-61.9,yaw:258,pitch:-12,fov:62,time:"midday",note:"North entry barrier, bollard, asphalt apron, brick path and white plinth"},{id:"X3D",label:"Main car park island",photo:"IMG_3100",x:-42.5,z:22,yaw:312,pitch:-8,fov:62,time:"midday",note:"Looking NW from the bin store across the hedged palm & euphorbia island"},{id:"X3E",label:"South bays & garden",photo:"IMG_3098",x:-56,z:21.5,yaw:168,pitch:-12,fov:62,time:"midday",note:"Accessible bays, blue-white azulejo risers onto the terracotta plaza and formal garden"},{id:"X3F",label:"Bin store & hotel",photo:"IMG_3099",x:-48.5,z:20.8,yaw:94,pitch:-6,fov:62,time:"midday",note:"Car-park face of the bin store with overhanging bougainvillea and 4-storey hotel behind"},{id:"X3G",label:"Picasso long wall",photo:"IMG_3125",x:-33.5,z:17,yaw:328,pitch:-6,fov:62,time:"midday",note:"Calle Pintor Picasso looking NW along the long white wall and cypress hedge"},{id:"X3H",label:"Bin door & substation",photo:"IMG_3124",x:-25,z:32.5,yaw:308,pitch:-8,fov:62,time:"midday",note:"Service road looking NW past the kerbed footway, substation, recess wall and bin door"},{id:"X3I",label:"Service road to sea",photo:"IMG_3105",x:-31.5,z:26.5,yaw:145,pitch:-6,fov:62,time:"midday",note:"Looking SE down Calle Pintor Picasso past the hotel wing and utility row toward the tower"},{id:"X3J",label:"Picasso forecourt & tower",photo:"IMG_3118",x:4.5,z:70.5,yaw:315,pitch:-5,fov:62,time:"midday",note:"Forecourt looking NW at the white 3-slit tower, 90 MILES block and hotel wing"},{id:"X3K",label:"Beach lane mouth",photo:"IMG_2613",x:27.4,z:98.5,yaw:318,pitch:-10,fov:62,time:"midday",note:"Paseo handoff looking NNW across the drain grate, blue bollard (right), west footway and east eaves"},{id:"X3L",label:"E1–X3 paving seam",photo:"IMG_2444",x:-89.8,z:19.7,y:c0(-89.8,19.7)+.38,yaw:59,pitch:-24,fov:62,time:"midday",note:"Low oblique construction seam check across the E1 s123 paving and level handoff"}];function I5(e){if(!e)return null;const o=e.toUpperCase();return o==="X3"?Ya[0]:Ya.find(t=>t.id===o)??null}const de=e=>document.getElementById(e);function jn(e,o){de("loader-bar").style.width=Math.round(e*100)+"%",de("loader-text").textContent=o}function Xa(e){const o=de("fatal");o.hidden=!1,o.innerHTML="<div><h2>The pilot cannot start</h2><p>"+e+"</p></div>",de("loader").hidden=!0}const D5=()=>new Promise(e=>requestAnimationFrame(()=>e()));function q5(e,o){if(uo(no[1],e,o)||uo(no[2],e,o))return"Calle Elena · covered walkway";if(uo(no[3],e,o))return"Calle Miguel · covered passage";if(e>-139&&e<-118&&o>85.2)return"Middle pool";if(e>Ot.x0&&e<Ot.x1&&o>Ot.z0&&o<Ot.z1)return"North pool";if(e>2&&o>68)return"Picasso beach lane · provisional";if(je(e,o,zn)||je(e,o,Sn))return"Main car park · provisional";if(e>-92&&ac(e,o)[1]>.2)return"Calle Pintor Picasso · provisional";if(e>-88&&o>-65&&o<52)return"Calle de Picasso · provisional";let t="",n=9;for(const s of Do){const a=qs(s,e,o).d;a<n&&(n=a,t=s.name)}return t}async function _5(){var O0;const e=w2(),o=C1.find(Z=>{var u0;return Z.id===((u0=e.cam)==null?void 0:u0.toUpperCase())}),t=A1.find(Z=>{var u0;return Z.id===((u0=e.cam)==null?void 0:u0.toUpperCase())}),n=E1.find(Z=>{var u0;return Z.id===((u0=e.cam)==null?void 0:u0.toUpperCase())}),s=t?A1[0]:n?E1[0]:o?C1[0]:Wa[0];!t&&!o&&!n&&Nl();{const Z=new URLSearchParams(location.search);Z.get("el")&&(gn.el=Number(Z.get("el"))),Z.get("az")&&(gn.az=Number(Z.get("az")))}qn&&document.body.classList.add("touch"),e.hud||document.body.classList.add("nohud");const a=de("view"),c=new Lc(e.time?{time:e.time}:{});e.quality?c.value.quality=e.quality:qn&&!localStorage.getItem("villacana-pilot-settings-v2")&&(c.value.quality=Lc.defaultQuality(!0)),(e.cam||!e.hud)&&(c.value.flashlight=!1);let l;try{l=new j2(a,()=>c.value)}catch(Z){Xa("WebGL 2 is required. "+Z.message);return}if(!l.caps.webgl2||!l.caps.halfFloat){Xa("This browser lacks WebGL 2 with half-float render targets.");return}l.debug=e.debug;const p=l.renderer,h=new Ja,d=new Ci(62,16/9,.05,400);h.add(d),jn(.05,"Lighting the sky");const v=new $2(p);h.add(v.dome);const f=new Ii(16777215,1);f.castShadow=!0,h.add(f,f.target),l.sun=f;const r=new Di(16773596,0,22,.42,.55,1.6);r.position.set(.12,-.18,0),r.target.position.set(0,-.3,-4),d.add(r,r.target);let i=s.shafts??1,u=!1;l.viewEV=s.ev??0;let w=Ac(c.value.time);const b=()=>t?S5:n?A5:o?C5:u?Ni:void 0,g=()=>{w=Ac(c.value.time),f.color.copy(w.colour),f.intensity=jt.uSunIntensity.value,l.sunColor.copy(w.colour).multiplyScalar(jt.uSunIntensity.value/7),l.shaftGain=(c.value.time==="golden"?3.45:1)*i,l.flare=c.value.time==="midday"?.5:1,Rc(f,w.dir,ks[c.value.quality].shadowSize,b()),p.shadowMap.needsUpdate=!0,v.refreshEnvironment(h);const Z=Math.max(.1,Math.sin(w.sun.elevation*Math.PI/180)),u0=jt.uSunIntensity.value*Math.pow(Z,.6)*.42*(1+.9*jt.uSkyWarm.value);jt.uGroundBounce.value.setRGB(w.colour.r*.4*u0,w.colour.g*.26*u0,w.colour.b*.17*u0)},m=ks[c.value.quality];l.setQuality(m);const y=()=>Math.min(window.devicePixelRatio||1,2),M=()=>e.w&&e.h?[e.w,e.h]:[window.innerWidth,window.innerHeight],P=()=>{const[Z,u0]=M();l.fit(Z,u0,e.w?1:y()),d.aspect=Z/u0,d.fov=Z<u0?78:62,d.updateProjectionMatrix()};P(),g(),jn(.15,t?"Building Eva and Teodoro":n?"Building Calle Jorge":o?"Building the Paseo":"Building Calle Elena"),await D5();const z=t||n||o?null:Vl().catch(Z=>(console.warn("Miguel banana unavailable",Z),null)),x=t?(await ra(async()=>{const{buildEva:Z}=await import("./index-lhgogGxd.js");return{buildEva:Z}},__vite__mapDeps([0,1,2,3,4,5,6,7]),import.meta.url)).buildEva(h):n?(await ra(async()=>{const{buildJorge:Z}=await import("./index-D_6X7Dnk.js");return{buildJorge:Z}},__vite__mapDeps([8,1,3,9,4,10,5,6,7]),import.meta.url)).buildJorge(h):o?await(await ra(async()=>{const{buildCoast:Z}=await import("./index-Dl46fFKu.js");return{buildCoast:Z}},__vite__mapDeps([11,1,12,3,4,10,13,14,5,6,7]),import.meta.url)).buildCoast(h):await w5(h,(Z,u0)=>jn(.15+.7*Z,u0),m),k=await z;k&&((O0=x.group.getObjectByName("W1"))==null||O0.add(k)),l.setAirBoxes(x.airs),p.shadowMap.needsUpdate=!0;const E=new y5({walkable:x.walkable,groundY:x.groundY});function I(Z=!1){var g0;const u0=!t&&!n&&!o&&(u?E.x>-103||E.z<-15:E.x>-95||E.z<-25);u0!==u&&(u=u0,Rc(f,w.dir,ks[c.value.quality].shadowSize,b()),p.shadowMap.needsUpdate=!0),(g0=x.sections)!=null&&g0.update(E.x,E.z,Z)&&(p.shadowMap.needsUpdate=!0)}const D=new M5(x.emitters);D.setEnabled(c.value.sound);const T=t??n??o??g2(e.cam)??I5(e.cam),A=(Z,u0=!0)=>{E.teleport(Z.x,Z.z,Z.yaw,Z.pitch,Z.y),I(!0);const g0=Z.time??"golden";u0&&(l.viewEV=Z.ev??0);const N0=Z.sunEl??NaN,ot=Z.sunAz??NaN,St=u0?Z.warm??0:jt.uSkyWarm.value,Lt=!(Object.is(Ts.el,N0)&&Object.is(Ts.az,ot))||St!==jt.uSkyWarm.value;if(jt.uSkyWarm.value=St,u0&&(i=Z.shafts??1,l.shaftGain=(c.value.time==="golden"?3.45:1)*i,Ts.el=N0,Ts.az=ot),u0&&(!e.time&&c.value.time!==g0||Lt)){e.time||(c.value.time=g0),g();const j0=document.getElementById("s-time");j0&&(j0.value=g0)}if(l.glareWorld=null,l.glareAmt=0,u0&&Z.glare){E.apply(d,0,0),d.updateMatrixWorld();const K0=new e0(Z.glare[0]*2-1,Z.glare[1]*2-1,.5).unproject(d).sub(d.position).normalize();l.glareWorld=d.position.clone().addScaledVector(K0,11),l.glareAmt=Z.glare[2]}const Et=de("compare");Et.src="photos-ref/"+Z.photo+".jpg"};A(T??s,!!T),E.apply(d,0,0),jn(.92,"Compiling shaders"),await p.compileAsync(h,d),jn(1,"Ready"),de("loader").hidden=!0;let C=e.autostart||!e.hud?"play":"title",W=!!T&&(!e.hud||e.autostart)&&!e.hud;const q=new Set,_={move:new De,run:!1,crouch:!1,lookDX:0,lookDY:0};let j=!1,F=!1;const B={id:-1,x:0,y:0,cx:0,cy:0},U={id:-1,x:0,y:0};let t0=!1,O=0,o0=0;const i0=.0022,z0=de("hud"),h0=de("panel"),X0=de("title"),H0=Z=>{const u0=de("toast");u0.textContent=Z,u0.classList.add("show"),clearTimeout(H0.h),H0.h=window.setTimeout(()=>u0.classList.remove("show"),1800)},gt=Z=>{C=Z,X0.hidden=Z!=="title",z0.hidden=Z==="title"||!e.hud,h0.hidden=Z!=="pause",Z!=="play"&&document.pointerLockElement&&document.exitPointerLock()};gt(C);const wt=()=>{C==="play"&&c.value.sound&&D.start()};window.addEventListener("click",wt),window.addEventListener("pointerdown",wt),window.addEventListener("touchend",wt,{passive:!0});const R0=()=>{if(!(qn||!e.hud))try{const Z=a.requestPointerLock();Z&&typeof Z.catch=="function"&&Z.catch(()=>{})}catch{}};de("explore").addEventListener("click",()=>{W=!1,gt("play"),R0()});const d0=()=>gt("pause");de("title-gear").addEventListener("click",d0),de("btn-pause").addEventListener("click",d0),de("panel-close").addEventListener("click",()=>gt(X0.hidden||C!=="title"?"play":"title")),de("btn-resume").addEventListener("click",()=>{gt("play"),R0()}),de("btn-restart").addEventListener("click",()=>{A(s),gt("play"),R0(),H0(t?"Back at the Eva lawn":n?"Back at the Jorge bench":o?"Back at the Dalí gate":"Back at the walkway steps")}),document.addEventListener("pointerlockchange",()=>{!document.pointerLockElement&&C==="play"&&!qn&&gt("pause")}),a.addEventListener("click",()=>{C==="play"&&!document.pointerLockElement&&R0()}),window.addEventListener("keydown",Z=>{var u0,g0;Z.repeat||wt(),q.add(Z.code),Z.code==="Escape"&&(C==="pause"?(gt("play"),R0()):C==="play"&&gt("pause")),C==="play"&&(Z.code==="KeyF"&&!Z.shiftKey&&(c.set("flashlight",!c.value.flashlight),H0(c.value.flashlight?"Torch on":"Torch off")),Z.code==="KeyF"&&Z.shiftKey&&((g0=(u0=document.documentElement).requestFullscreen)==null||g0.call(u0)),Z.code==="KeyG"&&(c.set("bounce",!c.value.bounce),H0(c.value.bounce?"Bounced light on":"Bounced light off")),Z.code==="KeyC"&&(j=!j),Z.code==="KeyP"&&s0())}),window.addEventListener("keyup",Z=>q.delete(Z.code)),window.addEventListener("blur",()=>q.clear()),document.addEventListener("mousemove",Z=>{C==="play"&&(document.pointerLockElement===a?(_.lookDX+=Z.movementX*i0,_.lookDY+=Z.movementY*i0):t0&&(_.lookDX+=(Z.clientX-O)*i0*1.4,_.lookDY+=(Z.clientY-o0)*i0*1.4,O=Z.clientX,o0=Z.clientY))}),a.addEventListener("mousedown",Z=>{t0=!0,O=Z.clientX,o0=Z.clientY}),window.addEventListener("mouseup",()=>t0=!1);const V0=de("stick"),Z0=V0.querySelector("i");V0.addEventListener("touchstart",Z=>{const u0=Z.changedTouches[0],g0=V0.getBoundingClientRect();B.id=u0.identifier,B.cx=g0.left+g0.width/2,B.cy=g0.top+g0.height/2,B.x=(u0.clientX-B.cx)/(g0.width/2),B.y=(u0.clientY-B.cy)/(g0.height/2),Z.preventDefault()},{passive:!1});const Mt=Z=>{for(const u0 of Array.from(Z.changedTouches))if(u0.identifier===B.id){const g0=V0.getBoundingClientRect();let N0=(u0.clientX-B.cx)/(g0.width/2),ot=(u0.clientY-B.cy)/(g0.height/2);const St=Math.hypot(N0,ot);St>1&&(N0/=St,ot/=St),B.x=N0,B.y=ot,Z0.style.transform="translate("+N0*34+"px,"+ot*34+"px)"}else u0.identifier===U.id&&(_.lookDX+=(u0.clientX-U.x)*.0048,_.lookDY+=(u0.clientY-U.y)*.0048,U.x=u0.clientX,U.y=u0.clientY);Z.preventDefault()},rt=Z=>{for(const u0 of Array.from(Z.changedTouches))u0.identifier===B.id&&(B.id=-1,B.x=B.y=0,Z0.style.transform=""),u0.identifier===U.id&&(U.id=-1)};a.addEventListener("touchstart",Z=>{if(C!=="play")return;const u0=Z.changedTouches[0];U.id<0&&(U.id=u0.identifier,U.x=u0.clientX,U.y=u0.clientY),Z.preventDefault()},{passive:!1}),window.addEventListener("touchmove",Mt,{passive:!1}),window.addEventListener("touchend",rt),window.addEventListener("touchcancel",rt),de("btn-crouch").addEventListener("click",()=>j=!j),de("btn-run").addEventListener("click",()=>{F=!F,de("btn-run").classList.toggle("on",F)}),de("btn-torch").addEventListener("click",()=>c.set("flashlight",!c.value.flashlight));const Wt=[["exposure",Z=>(Z>=0?"+":"")+Z.toFixed(1)+" EV"],["bodycam",Z=>Math.round(Z*100)+"%"],["motion",Z=>Math.round(Z*100)+"%"],["sharpness",Z=>Math.round(Z*100)+"%"]];for(const[Z,u0]of Wt){const g0=de("s-"+Z),N0=de("o-"+Z);g0.value=String(c.value[Z]),N0.textContent=u0(Number(g0.value)),g0.addEventListener("input",()=>{c.set(Z,Number(g0.value)),N0.textContent=u0(Number(g0.value))})}const $t=de("s-quality"),Q0=()=>$t.querySelectorAll("button").forEach(Z=>Z.classList.toggle("on",Z.dataset.q===c.value.quality));Q0(),$t.querySelectorAll("button").forEach(Z=>Z.addEventListener("click",()=>{const u0=Z.dataset.q;c.set("quality",u0),l.setQuality(ks[u0]),P(),g(),Q0(),H0(ks[u0].label)}));const A0=de("s-time");A0.value=c.value.time,A0.addEventListener("change",()=>{c.set("time",A0.value),g()});const y0=[["t-bounce","bounce"],["t-shafts","shafts"],["t-reflections","reflections"],["t-flashlight","flashlight"],["t-sound","sound"],["t-grain","grain"]];for(const[Z,u0]of y0){const g0=de(Z);g0.checked=!!c.value[u0],g0.addEventListener("change",()=>c.set(u0,g0.checked))}c.on((Z,u0)=>{for(const[g0,N0]of y0)N0===u0&&(de(g0).checked=!!Z[N0]);u0==="sound"&&(D.setEnabled(Z.sound),Z.sound&&D.start())});const N=de("photo-views");for(const Z of[...Wa,...Ya,...C1,...E1,...A1]){const u0=document.createElement("button");u0.innerHTML="<b>"+Z.id+"</b>"+Z.label,u0.title=Z.note+" ("+Z.photo+")",u0.addEventListener("click",()=>{if(A1.includes(Z)!==!!t||C1.includes(Z)!==!!o||E1.includes(Z)!==!!n){const g0=new URL(location.href);g0.searchParams.set("cam",Z.id),location.assign(g0);return}A(Z),gt("play"),R0()}),N.appendChild(u0)}const Y=de("t-compare");Y.addEventListener("change",()=>de("compare").hidden=!Y.checked);const s0=()=>{l.render(h,d,{time:performance.now()/1e3,dt:1/60});const Z=a.toDataURL("image/jpeg",.92),u0=document.createElement("a"),g0=new Date,N0=ot=>String(ot).padStart(2,"0");u0.download="villacana-"+g0.getFullYear()+"-"+N0(g0.getMonth()+1)+"-"+N0(g0.getDate())+"T"+N0(g0.getHours())+"-"+N0(g0.getMinutes())+"-"+N0(g0.getSeconds())+".jpg",u0.href=Z,u0.click(),H0("Still saved")};de("btn-save").addEventListener("click",s0),window.addEventListener("resize",P);let f0=performance.now(),S0=0,v0=0,P0=0,I0=0,W0="",L0=0;const B0={camera:d,pipeline:l,scene:h,store:c,world:x,player:E,frames:0,fps:0,openPanel:d0,goHero:A};window.__pilot=B0;const at=Z=>{const u0=Math.min(.1,(Z-f0)/1e3);f0=Z;const g0=Z/1e3;jt.uTime.value=g0;const N0=c.value;if(jt.uBounce.value+=((N0.bounce?1:0)-jt.uBounce.value)*Math.min(1,u0*6),r.intensity=N0.flashlight?14:0,C==="play"&&!W){const ot=St=>q.has(St)?1:0;_.move.set(ot("KeyD")-ot("KeyA")+B.x,ot("KeyW")+ot("ArrowUp")-ot("KeyS")-ot("ArrowDown")-B.y),_.lookDX+=(ot("ArrowRight")-ot("ArrowLeft"))*u0*1.8,_.run=q.has("ShiftLeft")||q.has("ShiftRight")||F||Math.hypot(B.x,B.y)>.95,_.crouch=j,E.update(u0,_,N0.motion)}else C==="title"&&(_.lookDX=Math.sin(g0*.15)*6e-4,_.lookDY=0,_.move.set(0,0),E.update(u0,_,N0.motion));if(_.lookDX=0,_.lookDY=0,E.apply(d,W?0:N0.motion,g0),I(),v.follow(d),D.update(d.position.x,d.position.y,d.position.z,E.yaw,x.coverAt(E.x,E.z),g0),C==="play"&&e.hud){const ot=t?"Eva · Teodoro · provisional":n?"Jorge · provisional":o?"Paseo · provisional":q5(E.x,E.z);ot!==W0&&(W0=ot,L0=g0,de("place").textContent=ot),de("place").style.opacity=g0-L0<3.5?"1":"0"}x.motes.group.visible=N0.shafts,x.motes.bind(f,l.height/(2*Math.tan(d.fov*Math.PI/360))),l.render(h,d,{time:g0,dt:u0}),S0++,I0++,P0+=u0,P0>1&&(v0=I0/P0,I0=0,P0=0),B0.frames=S0,B0.fps=Math.round(v0),requestAnimationFrame(at)};E.onStep=Z=>D.step(x.surfaceAt(E.x,E.z),Z,_.crouch),requestAnimationFrame(at)}_5().catch(e=>Xa(String(e&&e.message?e.message:e)));export{Bt as M,Xr as a,g5 as b,k5 as c,P5 as d,yr as e,h5 as f,i5 as g,je as h,Wo as i,F5 as l,nt as m,oa as p,k0 as r,bt as t,ge as x};
