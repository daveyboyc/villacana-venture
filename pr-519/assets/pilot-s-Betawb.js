const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./index-Dj-L7Gsv.js","./materials-NfnKT7jL.js","./asset-DmZE65Zp.js","./RoundedBoxGeometry-BhcEukyK.js","./play-notes-store-D0VRBZCc.js","./geom-nXPzhRTs.js","./materials-B5_fvV9a.js","./slice-buildings-BZbm_kue.js","./main-pool-lawn-BbJ8GoUp.js","./silvia-paving-CVYpQ9lq.js","./catalog-KUMhbaox.js","./modulepreload-polyfill-B5Qt9EMX.js","./notes-tool-BYAcWDyU.js","./notes-tool-9mmj261b.css","./site-links-BFOZq_-j.js","./index-CoMZocAA.js","./index-DdLSMrsm.js","./ground_plan_main_pool-zkG481KT.js","./dali_car_park_details-HwzJNl6m.js"])))=>i.map(i=>d[i]);
var Di=Object.defineProperty;var qi=(e,o,t)=>o in e?Di(e,o,{enumerable:!0,configurable:!0,writable:!0,value:t}):e[o]=t;var it=(e,o,t)=>qi(e,typeof o!="symbol"?o+"":o,t);import"./modulepreload-polyfill-B5Qt9EMX.js";import{M as xc,N as ae,O as po,P as f1,Q as Gr,s as Gi,R as zs,I as Cn,S as Ri,T as un,m as In,U as ls,V as Bc,n as to,W as Rr,X as Qe,Y as e1,Z as _i,$ as To,a0 as Ne,a1 as bc,a2 as Aa,a3 as d1,a4 as Ja,a5 as gs,a6 as _r,a7 as Wi,a8 as Ci,a9 as Li,aa as Qa,ab as ji,ac as Bi,ad as Fi,ae as K1,af as tc,ag as Re,ah as J1,ai as ds,q as Ni,L as Vi,_ as Ta}from"./play-notes-store-D0VRBZCc.js";import{C as Dt,V as zo,a as a0,D as Ui,R as yc,H as va,B as Fo,F as be,O as Hi,S as Mc,M as Yt,b as Sc,W as Wr,L as w1,c as We,d as Ye,U as ec,e as Oi,f as $i,N as Yi,g as Xi,P as Zi,h as Ki,i as Ji,j as ee,I as Uo,k as Qi,l as t2,m as e2,n as o2,o as k1,p as Cr,q as Lr,r as s2,s as n2,t as No,G as mo,u as P1,v as Fc,w as zc,x as A1,Q as Bs,y as Rs,z as a2,A as c2,E as kc,J as Io,K as Ks,T as jr,X as r2,Y as $1,Z as Qo,_ as cs,$ as i2,a0 as l2,a1 as x1,a2 as on,a3 as Br,a4 as h2,a5 as Nc,a6 as f2,a7 as d2,a8 as u2,a9 as p2,aa as m2,ab as v2}from"./materials-NfnKT7jL.js";import{c as co,d as ws,a as go,b as ga,e as ln,p as g2,f as Ia,g as Ws,l as Vc,h as Y1,m as w2}from"./notes-tool-BYAcWDyU.js";import{a as x2}from"./asset-DmZE65Zp.js";import{m as b2,r as y2,b as Uc,a as M2}from"./site-links-BFOZq_-j.js";import"./geom-nXPzhRTs.js";function fo(e){let o=0;for(let t=0;t<e.length;t++){const s=e[t],n=e[(t+1)%e.length];o+=s[0]*n[1]-n[0]*s[1]}return o/2}function _e(e,o,t){let s=!1;for(let n=0,a=t.length-1;n<t.length;a=n++){const c=t[n][0],i=t[n][1],f=t[a][0],d=t[a][1];i>o!=d>o&&e<(f-c)*(o-i)/(d-i)+c&&(s=!s)}return s}function Pc(e,o,t,s,n,a){const c=n-t,i=a-s,f=c*c+i*i;let d=f>0?((e-t)*c+(o-s)*i)/f:0;return d=Math.max(0,Math.min(1,d)),Math.hypot(e-(t+d*c),o-(s+d*i))}function jo(e,o,t){let s=1/0;for(let n=0;n+1<t.length;n++)s=Math.min(s,Pc(e,o,t[n][0],t[n][1],t[n+1][0],t[n+1][1]));return s}function Ac(e){let o=1/0,t=1/0,s=-1/0,n=-1/0;for(const a of e)o=Math.min(o,a[0]),t=Math.min(t,a[1]),s=Math.max(s,a[0]),n=Math.max(n,a[1]);return[o,t,s,n]}function pn(e){let o=0,t=0;for(const s of e)o+=s[0],t+=s[1];return[o/e.length,t/e.length]}function Jt(e,o){const t=Math.hypot(o[0],o[1]),s=o[0]/t,n=o[1]/t;return{ox:e[0],oz:e[1],ax:s,az:n,cx:-n,cz:s}}function Pt(e,o,t){const s=o-e.ox,n=t-e.oz;return[s*e.ax+n*e.az,s*e.cx+n*e.cz]}function n0(e,o,t){return[e.ox+e.ax*o+e.cx*t,e.oz+e.az*o+e.cz*t]}const Ve=(e,o,t)=>Math.max(o,Math.min(t,e)),o0=(e,o,t)=>e+(o-e)*t,us=(e,o,t)=>{const s=Ve((t-e)/(o-e),0,1);return s*s*(3-2*s)},bo={axis:xc.axis,apron:{pitch:.4,crossPhase:.92,edge:1.035},lane:{pitch:.36,crossPhase:.72,edge:.835},slot:10.1,slotHalfBand:.082,crossing:11.5,crossingHalfBand:.056,aggregate:.115,miguelInset:.84},le={origin:[-167.692,120.859],along:[28.143,-17.024],end:34.56219260415519,clay:{pitch:.43,halfJoint:.014,halfBand:.86,phase:-.08},porch:{pitch:.225,halfJoint:.004,insert:.034},face:{lane:0,porch:1,tread:2},drains:[.45,26.08],drainHalfWidth:.066,blendStart:32,gate:3.45,ramp:{pitch:.42,halfJoint:.0045,crossPhase:.19,end:ae.end,stoneFrom:ae.across[0]}},Hc={along:8*le.ramp.pitch-le.gate,across:2*le.ramp.pitch-(le.ramp.crossPhase+1.5*le.ramp.pitch)},pt=e=>Number.isInteger(e)?e.toFixed(1):String(e),{axis:Oc,apron:Ea,lane:Da}=bo,Fr=`
vec2 cervantesPosition(vec2 p) {
  vec2 axis = normalize(vec2(${Oc.along.map(pt)}));
  vec2 d = p - vec2(${Oc.origin.map(pt)});
  return vec2(dot(d,axis),dot(d,vec2(-axis.y,axis.x)));
}
vec2 cervantesGrid(vec2 w, out float pitch, out float edge) {
  bool apron = w.x < ${pt(bo.crossing)};
  pitch = apron ? ${pt(Ea.pitch)} : ${pt(Da.pitch)};
  edge = (apron ? ${pt(Ea.edge)} : ${pt(Da.edge)}) - abs(w.y);
  return vec2(w.x - (apron ? ${pt(bo.slot)} : ${pt(bo.crossing)}),
              w.y + (apron ? ${pt(Ea.crossPhase)} : ${pt(Da.crossPhase)}));
}
bool cervantesBreak(vec2 w) {
  return abs(w.x-${pt(bo.slot)}) < ${pt(bo.slotHalfBand)}
      || abs(w.x-${pt(bo.crossing)}) < ${pt(bo.crossingHalfBand)}
      || w.x > 44.08 || w.x < 2.10;
}
`,{clay:$c,ramp:S2,porch:Yc}=le,z2=`
vec2 evaGrid(vec2 p, float approach) {
  vec2 lane = p + vec2(${pt($c.phase)},0.);
  vec2 landing = (p + vec2(${pt(Hc.along)},${pt(Hc.across)}))
                  * (${pt($c.pitch)}/${pt(S2.pitch)});
  return mix(lane,landing,approach);
}
vec3 porchInsert(vec3 clay, vec2 cell, float fw) {
  vec2 q = ${pt(Yc.pitch/2)} - abs(cell);
  float r = max(q.x,q.y);
  if (r >= ${pt(Yc.insert)}) return clay;
  float motif = 1.-smoothstep(.002,.003+fw,abs(q.x-q.y));
  float blue = max(motif,step(.022,r)*(1.-step(.027,r)));
  return mix(vec3(.85,.82,.69),vec3(.027,.115,.32),blue);
}
`,Nr=`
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
`,sn=Jt(bo.axis.origin,bo.axis.along),Ro=(e,o)=>Pt(sn,e,o),ne=(e,o)=>n0(sn,e,o),Vr=30,k2=Jt(co.foot,[co.toward[0]-co.foot[0],co.toward[1]-co.foot[1]]),Tc=e=>n0(k2,Vr,-e),wa=Ro(...Tc(0))[0],Ln=[[2,.85],[6.4,.95],[bo.slot,.57],[bo.crossing,.57],[wa,.6]];function En(e){for(let o=1;o<Ln.length;o++){const[t,s]=Ln[o-1],[n,a]=Ln[o];if(e<=n)return s+(a-s)*Math.max(0,(e-t)/(n-t))}return .6}function P2(e,o){const[t,s]=Ro(e,o);return t>=2&&t<wa&&Math.abs(s)<1.15?En(t):void 0}function A2(e,o){const[t,s]=Ro(e,o);return t>=2.2&&t<wa+.35&&Math.abs(s)<(t<=11.45?.78:.69)}function oc(e,o){const[t,s]=Ro(e,o);return t<25.6&&Math.abs(s)<2.3}function T2(e,o){const[t,s]=Ro(e,o);return t>14&&t<25.7&&s>0&&s<2.25}function I2(e,o){const[t,s]=Ro(e,o);return s>0&&s<1.25&&(Math.abs(t-17.48)<.93&&s>.67||Math.abs(t-22.83)<.86&&s>.54)}function Ko(e){const o=e.map(t=>t.length);return()=>e.forEach((t,s)=>{t.length=o[s]})}const Cs={x:-170.47,z:63.99,turn:-45,soil:.6},Ur=-.54,qo=e=>e+Ur,so={x0:-125,x1:36,z0:-86,z1:103},E2={x0:-124,x1:-14,z0:-84,z1:52},D2={x0:-56,x1:36,z0:4,z1:104},[Q1,u1]=po.wall.points,o1=Math.hypot(u1[0]-Q1[0],u1[1]-Q1[1]),So=Jt(u1,[u1[0]-Q1[0],u1[1]-Q1[1]]);function Ge(e,o){return n0(So,e,-o)}function b1(e,o){const[t,s]=Pt(So,e,o);return[t,-s]}const qa=f1.frame.origin,Xc=f1.frame.toward,Us=Jt(qa,[Xc[0]-qa[0],Xc[1]-qa[1]]);function bs(e,o){return n0(Us,e,o)}function q2(e,o){return Pt(Us,e,o)}const xa=e=>{const o=Gr.streets.find(t=>t.id===e);if(!o)throw new Error("Missing street in street_layout.json: "+e);return o.points},jn=Gr.mainParkingRing,ta=xa("picasso"),y1=xa("picasso-beach-lane"),Fs=xa("picasso-access"),ea=xa("bolivia"),p1=y1[0],oa=y1[y1.length-1],Dn=Math.hypot(oa[0]-p1[0],oa[1]-p1[1]),qn=Jt(p1,[oa[0]-p1[0],oa[1]-p1[1]]);function Jo(e,o){return n0(qn,e,-o)}function Hr(e,o){const[t,s]=Pt(qn,e,o);return[t,-s]}const Bn=[[-116,-61.5],[-114.5,-66.5],[-108.5,-72],[-104,-76.5],[-87.5,-84],[-82,-80],[-82,-62.5],[-90,-64.5],[-111.5,-53.8]],rs=[[-62.5,34.5],[-40.5,22.8],[-34,29],[-45,49.5],[-56.5,50]],sa=po.island.centre,Or=po.island.radius,Zc=Math.atan2(-Us.cz,-Us.cx),Kc=Math.atan2(-So.az,-So.ax),[Ga,Jc]=po.centreRow.points,sc=Jt(Ga,[Jc[0]-Ga[0],Jc[1]-Ga[1]]),G2=Math.atan2(sc.az,sc.ax),[Ra,Qc]=po.southRow.points,R2=Jt(Ra,[Qc[0]-Ra[0],Qc[1]-Ra[1]]),$r=[...[8,16,26,36,48,58,68].map((e,o)=>{const[t,s]=bs(e,.35);return{id:`west-n-${o}`,x:t,z:s,angle:Zc,length:4.15,width:1.76,height:1.44+o%3*.08,seed:.12+o*.13}}),...[83,91].map((e,o)=>{const[t,s]=bs(e,.35);return{id:`west-s-${o}`,x:t,z:s,angle:Zc,length:4.2,width:1.78,height:1.5,seed:.31+o*.27}}),...[6.25,16.25,28.75,41.25,53.75,63.75].map((e,o)=>{const t=o%2===0,[s,n]=n0(sc,e,t?-2.4:2.4);return{id:`centre-${o}`,x:s,z:n,angle:G2+(t?Math.PI/2:-Math.PI/2),length:4.2,width:1.78,height:1.45+o%2*.12,seed:.08+o*.17}}),{id:"south-0",x:-46.8,z:25.6,angle:Kc,length:4.25,width:1.8,height:1.52,seed:.22},{id:"south-1",x:-44.2,z:24.3,angle:Kc,length:3.9,width:1.72,height:1.46,seed:.78}],M1=ws.centreRowPalms.items.map(e=>e.at),_2=[[-36.86,27.53],[-44.13,15.56],[-41.78,14.14],[-34.3,25.97]],W2=[[-102.6,-65.2],[-100.8,-68.6],[-98,-67.1],[-99.8,-63.7]],C2=go.parterre.corners,nc=zs.mouth.bollard;function i0(e,o){let t=Gi(e,o)+Ur;const[s,n]=Ro(e,o);if(s>=122&&s<=130&&Math.abs(n)<=4){const a=Ve((128-s)/5,0,1);t=t+(-.27-t)*a*Ve((4-Math.abs(n))/1.5,0,1)}return t}function L2(e,o){const[t,s]=Ro(e,o);return!!(t>=123&&t<=143&&Math.abs(s)<=5.5||e>=so.x0&&e<=so.x1&&o>=so.z0&&o<=so.z1&&(_e(e,o,jn)||_e(e,o,Bn)||_e(e,o,rs)||jo(e,o,Fs)<=5.5||jo(e,o,ta)<=7.5||jo(e,o,y1)<=6.5||jo(e,o,ea)<=6))}function j2(e,o){if(!L2(e,o))return;let t=i0(e,o);const[s,n]=b1(e,o);if(s>=-.8&&s<=27){const i=s>=2&&s<=10.2?-2.4:0,f=s>=14?2.6:1.65;n>=i&&n<=f&&(t+=.12*Ve((27-s)/2.2,0,1))}const[a,c]=Hr(e,o);if(a>=0&&a<=Dn&&c>=-2.95&&c<=-1.65&&(t+=.12),_e(e,o,rs)){const[,i]=Pt(R2,e,o);if(i>=1.95&&i<=3.25)t+=.28*Ve((i-1.95)/1.3,0,1);else if(i>3.25){const f=Ve((i-3.25)/2.4,0,1);t+=.28*(1-f)+.02*f}}return t}function B2(e,o,t=.28){for(const s of $r){const n=e-s.x,a=o-s.z,c=Math.cos(s.angle),i=Math.sin(s.angle),f=n*c+a*i,d=-n*i+a*c;if(Math.abs(f)<s.length*.5+t&&Math.abs(d)<s.width*.5+t)return!0}return!1}function F2(e,o){if(e<so.x0||e>so.x1||o<so.z0||o>so.z1)return!1;let t=!1;const[s,n]=Ro(e,o);s>=122.3&&s<=141.5&&Math.abs(n)<(s<134?.68:1.55)&&(t=!0),!t&&jo(e,o,Fs)<=.85&&(t=!0),!t&&(_e(e,o,jn)||_e(e,o,Bn))&&(t=!0),!t&&_e(e,o,rs)&&(t=!0),!t&&(jo(e,o,ea)<=2.3||jo(e,o,ta)<=2.75)&&(t=!0);const[a,c]=Hr(e,o);if(!t&&a>=-1.5&&a<=Dn+2.5&&c>=-2.7&&c<=1.65&&(t=!0),!t)return!1;const[i,f]=b1(e,o);if(i>=-o1-.25&&i<=.35&&Math.abs(f)<.45)return!1;const[d,p]=q2(e,o);if(!(d>=74.7&&d<=78.3)&&d>=.5&&d<=105.5&&Math.abs(p-3.2)<.42||Math.hypot(e-sa[0],o-sa[1])<Or+.35)return!1;for(const[h,r]of M1)if(Math.hypot(e-h,o-r)<.85)return!1;if(_e(e,o,_2)||_e(e,o,W2)||_e(e,o,C2)||B2(e,o))return!1;for(const[h,r]of[[-10.1,49.2],[-9.1,50.6]]){const u=e-h,l=o-r,w=u*So.ax+l*So.az,x=-u*So.az+l*So.ax;if(Math.abs(w)<.78+.28&&Math.abs(x)<.56+.28)return!1}return!(Math.hypot(e-nc[0],o-nc[1])<.48)}const m1=93.6,s1=m1-ga.end,oe=-.27,n1=-ga.across[0],Js=ga.risers.map(e=>m1-e),Gn=71.7,Fn=123;function Pn(e,o){return o<n1?oe*Js.filter(t=>e>t).length/Js.length:oe*Ve((e-s1)/ga.end,0,1)}function N2(e,o){const[t,s]=Ro(e,o);return t>=Gn&&t<=Fn&&Math.abs(s)<=.95?Pn(t,s):t>=94.6&&t<=96.6&&s>=-2&&s<-.95?oe:j2(e,o)}function V2(e,o){const[t,s]=Ro(e,o);return t>=64&&t<=Fn+.25&&Math.abs(s)<(t<71.7?.56:.61)||t>=94.85&&t<=96.35&&s>-1.76&&s<0||F2(e,o)}function _a(e,o){const[t,s]=ne(e,o);return{x:t,z:s}}const U2=[[26,-.45,1.5],[29.7,-.45,1.5]],Ds=Jt(Cn.center,Cn.forward),ys=(e,o)=>n0(Ds,e,o),Yr=(e,o)=>Pt(Ds,e,o),{beds:H2,openings:O2,doorway:Wa,paving:ac}=Ri,cc=[...ac.sections,...U2],Nn=cc.slice(1).flatMap(([e,o,t],s)=>{const[n,a,c]=cc[s];return n<e?[{a:n,b:e,l:a,r:o,t:c,s:t}]:[]});function tr(e,o){if(o<96||o>131||e<-132||e>-110)return!1;const[t,s]=Yr(e,o),n=.23;if(t<-7.6||t>cc.at(-1)[0]-n)return!1;if(t<.35)return Math.abs(s)<Cn.opening/2-n;const a=Nn.find(i=>t<=i.b),c=(t-a.a)/(a.b-a.a);return s>a.l+(a.r-a.l)*c+n&&s<a.t+(a.s-a.t)*c-n}const Xr=O2.map(e=>{const[o,t]=e.facade,s=t[0]-o[0],n=t[1]-o[1],a=Jt(o,[s,n]);return{...e,frame:a,mid:Math.hypot(s,n)*e.at}}),Ue=Jt([...le.origin],[...le.along]),Ce=le.end,a1=[0,10,18,20.78,22.212226,23.61,29.5,Ce],Ao=e=>-.88552083*Math.max(0,(e-29.5)/(Ce-29.5)),hs=(e,o=0)=>n0(Ue,e,o+Ao(e)),Ca=[.81,.8,.61,.6,.6,.6,.55,.5+.1*(le.gate-le.ramp.end)/13.2];function ge(e){const o=Math.max(1,a1.findIndex(t=>t>=e));return Ca[o-1]+(Ca[o]-Ca[o-1])*(e-a1[o-1])/(a1[o]-a1[o-1])}function ba(e,o){const[t,s]=Pt(Ue,e,o);return[t,s-Ao(t)]}function $2(e,o){const[t,s]=ba(e,o);if(Math.abs(t-22.212226)<.77&&s>=-2.1&&s<-1)return .6;if(t>=-1e-7&&t<=Ce&&Math.abs(s)<=1)return ge(t)}function Y2(e,o){const[t,s]=ba(e,o);if(!(t<-.5||t>Ce||Math.abs(s)>1.5))return Math.abs(t-22.212226)<.77&&s<-.74?!0:t>=-1e-7&&Math.abs(s)<(t>Ce-.45?.61:.77)}const X2=[[11.48,34.21,-3.5,.1],[24.2,32.94,.1,3.4]].map(([e,o,t,s])=>[[e,t],[o,t],[o,s],[e,s]].map(([n,a])=>n0(Ue,n,a)));function Z2(e,o){const[t,s]=Pt(Ue,e,o);return t>11&&t<34.6&&s>-4.2&&s<5.4}const K2=[[2706,4.2,59,-13,"Eva gardens"],[2708,21.7,62,-10,"Timber gate"],[2709,28.6,17,-23,"Eva porch"],[2710,31.6,49,-12,"Pool approach"],[2549,21,239,-11,"Toward Dalí"]].map(([e,o,t,s,n])=>{const[a,c]=hs(Number(o));return{id:"W2-"+e,label:String(n),photo:"IMG_"+e,x:a,z:c,yaw:Number(t),pitch:Number(s),fov:68,ev:.64,note:"Estimated framing on Calle Eva west"}}),J2=[{s:11.45,c:-2.34,y:2.29,nx:-Ue.ax,nz:-Ue.az},{s:26.68,c:1.04,y:2.03,nx:-Ue.cx,nz:-Ue.cz}].map(({s:e,c:o,y:t,nx:s,nz:n})=>{const[a,c]=n0(Ue,e,o);return{x:a,y:t,z:c,nx:s,nz:n,w:.69,text:"CALLE EVA"}}),c1={x0:-186,x1:-117,z0:10,z1:126},Q2={x0:-250,x1:-100,z0:-20,z1:140},tl=36.4552,el=-5.05,[ol,sl]=ys(-1.45,0),[nl,al]=ys(12,.14),Ic=[{id:"H1",label:"Calle Elena",photo:"IMG_2520",x:-155.33,z:38.82,yaw:240.29,pitch:-10,fov:65,shafts:.32,ev:.45,note:"Covered walkway from the portal steps, looking west to the arch"},{id:"H2",label:"Portal steps",photo:"IMG_2459",x:-153.56,z:38.15,yaw:240.29,pitch:-21,fov:65,shafts:.32,ev:.45,note:"White-nosed steps and the red ramp at the walkway portal"},{id:"H3",label:"Junction",photo:"IMG_2540",x:-146.3,z:53.25,yaw:239,pitch:0,fov:62,ev:.2,note:"Elena/Cervantes junction, looking west along Cervantes"},{id:"H4",label:"Calle Miguel",photo:"IMG_2541",x:-170.18,z:70.26,yaw:162,pitch:-5,fov:62,ev:.45,note:"Inside the Calle Miguel covered passage"},{id:"H5",label:"Calle Miguel arch",photo:"IMG_2544",x:-168.75,z:74.6,yaw:342,pitch:2,fov:62,sunEl:29,sunAz:12,ev:.25,shafts:2,glare:[.385,.5,.6],note:"Looking back north through the Calle Miguel arch"},{id:"H6",label:"Elena north",photo:"IMG_2974",x:-152.5,z:40.9,yaw:330,pitch:0,fov:62,note:"Calle Elena from the walkway mouth toward the north pool"},{id:"H7",label:"Grille",photo:"IMG_2461",x:-149.75,z:43.65,yaw:238,pitch:-2,fov:62,note:"Green twisted-iron grille and shutters at hand distance"},{id:"H8",label:"North pool",photo:"IMG_2204",x:-183.1,z:24.6,yaw:78,pitch:-7,fov:62,sunEl:15,sunAz:215,warm:.28,ev:-.1,note:"North pool from the west deck: open water, stone coping and sunlit houses beyond"},{id:"H9",label:"Elena doorways",photo:"IMG_2537",x:-158.1,z:42.68,yaw:330.29,pitch:-13,fov:62,shafts:.32,ev:.45,note:"Across the hallway from one recessed entrance to its opposite"},{id:"H10",label:"Pool garden gate",photo:"IMG_3165",x:-157.55,z:31.29,yaw:330,pitch:-7,fov:62,ev:.3,note:"Open iron gates from Calle Elena onto the stone path"},{id:"H11",label:"Cervantes steps",photo:"IMG_2286",x:-151.8,z:56.7,yaw:239,pitch:-11,fov:62,ev:.25,note:"Three risers and the ramp towards Miguel"},{id:"H12",label:"Elena corner",photo:"IMG_2800",x:-145.35,z:52.76,yaw:308,pitch:-4,fov:62,ev:.3,note:"Fan palms and street tiles at the turn into Elena"},{id:"H13",label:"Miguel inner lane",photo:"IMG_2544",x:-168.75,z:74.6,yaw:155,pitch:-6,fov:62,ev:.25,note:"From the passage towards the inner lane"},{id:"H14",label:"Elena south",photo:"IMG_2330",x:-153.55,z:58.01,yaw:148,pitch:-7,fov:62,ev:.24,note:"From the Cervantes junction past the two lawns towards the middle pool"},{id:"H15",label:"Middle pool entrance",photo:"IMG_2331",x:-138.37,z:82.54,yaw:145,pitch:-6,fov:62,ev:.22,note:"Elena through the open pergola onto stone paving"},{id:"H16",label:"Middle pool",photo:"IMG_2195",x:-136.5,z:93,yaw:78,pitch:-11,fov:62,sunEl:26,sunAz:228,note:"From the west path across the water"},{id:"H17",label:"North pool garden",photo:"IMG_2204",x:-170,z:21.5,yaw:278,pitch:-12,fov:62,sunEl:24,sunAz:213,note:"From the lawn looking west over the north pool"},{id:"H18",label:"Miguel turn",photo:"IMG_2469",x:-168.25,z:66.52,yaw:198,pitch:-3,fov:62,ev:.26,note:"Approach to the passage from Cervantes"},{id:"H19",label:"Miguel courtyard",photo:"IMG_2546",x:-156.5,z:95.9,yaw:149,pitch:-4,fov:62,ev:.34,note:"The second arch, estimated from the courtyard outline and photo pins"},{id:"H20",label:"Eva steps",photo:"IMG_2333",x:-133.55,z:99.15,yaw:239,pitch:-11,fov:62,note:"From the middle pool towards the stone steps and open gate"},{id:"H21",label:"Elena lawn corner",photo:"IMG_2342",x:-152.46,z:58.47,yaw:229,pitch:-47,fov:62,ev:.42,time:"midday",note:"Look across the drain towards the rounded lawn rim"},{id:"H22",label:"Elena ramp detail",photo:"IMG_2328",x:-152.11,z:57.02,yaw:239,pitch:-22,fov:65,ev:.42,time:"midday",note:"Tile courses, inspection covers and the three steps"},{id:"W1",label:"Cervantes west",photo:"IMG_2468",x:-169.79521,z:67.423385,yaw:239.2,pitch:-11,fov:62,ev:.25,time:"midday",note:"Estimated view along Cervantes"},{id:"W1E",label:"Cervantes east",photo:"IMG_2274",x:-180.18272,z:73.824325,yaw:59,pitch:-8,fov:62,ev:.25,time:"midday",note:"Estimated view along Cervantes"},{id:"D2",label:"Pintor Dalí south",photo:"IMG_2269",x:-194.62,z:82.22,yaw:153.53,pitch:-8,fov:62,time:"midday",note:"From Cervantes toward Eva, estimated along the aisle"},{id:"D2R",label:"Pintor Dalí north",photo:"IMG_2270",x:-174.072065,z:123.487328,yaw:333.53,pitch:-9,fov:62,time:"midday",note:"From the Eva turn back toward Cervantes"},{id:"D2E",label:"Eva turn",photo:"IMG_2552",x:-171.9,z:123.35,yaw:59,pitch:-16,fov:62,time:"midday",note:"Looking into Eva past the last bay, estimated"},...K2,{id:"E1",label:"Alberto approach",photo:"IMG_2449",..._a(89,0),yaw:59.2,pitch:-22,fov:62,time:"midday",note:"Reverse approach down Cervantes, estimated"},{id:"E1R",label:"Alberto steps",photo:"IMG_2448",..._a(97,0),yaw:239.2,pitch:-20,fov:62,time:"midday",note:"Two steps beside the tiled ramp, estimated"},{id:"E1S",label:"Cervantes seat",photo:"IMG_3203",..._a(122,.48),yaw:259,pitch:-21,fov:62,time:"midday",note:"Private brick steps at the seat pillar, estimated"},{id:"MP1",label:"West planter steps",photo:"IMG_2331",x:-137,z:88.24,yaw:249,pitch:-17,fov:62,time:"midday",note:"Side flight and upper bank, estimated from the fork"},{id:"MP1R",label:"West planter return",photo:"IMG_2331",x:-142.29,z:90.88,yaw:70,pitch:-19,fov:62,time:"midday",note:"Reverse check looking down towards the middle pool"},{id:"MP2",label:"South gate gardens",photo:"IMG_2334",x:ol,z:sl,yaw:148.56,pitch:-12,fov:62,y:1.62,time:"midday",note:"Estimated sightline along the three planted borders"},{id:"MP2R",label:"Garden lane return",photo:"IMG_2334",x:nl,z:al,yaw:329,pitch:-11,fov:62,y:1.62,time:"midday",note:"Reverse check from the provisional Silvia approach"}];function cl(e){if(!e)return null;const o=e.toUpperCase();return Ic.find(t=>t.id===o)??null}const _s={performance:{label:"Performance",maxPixels:975e3,rayScale:.333,steps:25,reflectionScale:.35,msaa:4,shadowSize:2048,gtao:"off",ssr:"off",foliageDensity:.5,giStep:2},balanced:{label:"Balanced",maxPixels:37e5,rayScale:.43,steps:48,reflectionScale:.45,msaa:4,shadowSize:4096,gtao:"half",ssr:"half",foliageDensity:.8,giStep:1},high:{label:"Native",maxPixels:1/0,rayScale:.5,steps:64,reflectionScale:.56,msaa:4,shadowSize:4096,gtao:"half",ssr:"half",foliageDensity:1,giStep:1},ultra:{label:"Ultra",maxPixels:1/0,rayScale:.66,steps:96,reflectionScale:.85,msaa:4,shadowSize:4096,gtao:"full",ssr:"full",foliageDensity:1,giStep:1}},E1={grain:.019,halo:.032,fringe:0,distort:.103},er={exposure:0,bodycam:1,motion:1,sharpness:.95,quality:"balanced",time:"golden",bounce:!0,shafts:!0,reflections:!0,ao:!0,flashlight:!1,sound:!0,grain:!0,tone:"filmic"};function rl(){const e=new URLSearchParams(location.search),o=e.get("q"),t=e.get("t"),s=n=>{const a=e.get(n);return a?Number(a):null};return{cam:e.get("cam"),hud:e.get("hud")!=="0",quality:o&&o in _s?o:null,time:t==="golden"||t==="afternoon"||t==="midday"?t:null,autostart:e.get("autostart")==="1"||e.has("cam"),w:s("w"),h:s("h"),debug:e.get("debug")}}const Xn=typeof matchMedia<"u"&&matchMedia("(pointer: coarse)").matches;function D1(){const e=new Ui(new Uint16Array(4),1,1,1);return e.format=yc,e.type=va,e.needsUpdate=!0,e}const Vt={uTime:{value:0},uSunDir:{value:new a0(0,1,0)},uSunColor:{value:new Dt(1,1,1)},uSunIntensity:{value:5},uSkyHorizon:{value:new Dt(.8,.6,.4)},uSkyZenith:{value:new Dt(.1,.2,.4)},uSkyMid:{value:new Dt(.6,.7,.8)},uSkyGain:{value:2.2},uExpTex:{value:null},uSkyGlow:{value:new Dt(1,.5,.2)},uSkyGround:{value:new Dt(.2,.15,.1)},uBounce:{value:1},uProbeA:{value:D1()},uProbeB:{value:D1()},uProbeC:{value:D1()},uProbeD:{value:D1()},uProbeOrigin:{value:new a0(0,0,0)},uProbeSize:{value:new a0(1,1,1)},uProbeOn:{value:0},uPcss:{value:new zo(100,.02,.0092,14)},uWind:{value:1},uFlash:{value:0},uCoverA:{value:[0,1,2,3].map(()=>new zo(0,0,1,0))},uCoverB:{value:[0,1,2,3].map(()=>new zo(0,0,-100,1))},uGroundBounce:{value:new Dt(.25,.14,.08)},uSkyWarm:{value:0}},Ec=new Fo;Ec.setAttribute("position",new be([-1,-1,0,3,-1,0,-1,3,0],3));Ec.setAttribute("uv",new be([0,0,2,0,0,2],2));const il="varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",T1=`
vec3 octDec(vec2 e){ vec3 n = vec3(e, 1.0 - abs(e.x) - abs(e.y)); if (n.z < 0.0) { n.xy = (1.0 - abs(n.yx)) * vec2(n.x >= 0.0 ? 1.0 : -1.0, n.y >= 0.0 ? 1.0 : -1.0); } return normalize(n); }
float ign(vec2 p){ return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))); }
float luma(vec3 c){ return dot(c, vec3(0.2126, 0.7152, 0.0722)); }
`,ll=new Hi(-1,1,1,-1,0,1),Zr=new Mc,Dc=new Yt(Ec,void 0);Dc.frustumCulled=!1;Zr.add(Dc);function os(e,o,t={}){return new Sc({vertexShader:il,fragmentShader:e,uniforms:o,defines:t,depthTest:!1,depthWrite:!1,toneMapped:!1})}function ss(e,o,t){Dc.material=o,e.setRenderTarget(t),e.render(Zr,ll)}function fs(e,o,t={}){return new Wr(Math.max(1,Math.floor(e)),Math.max(1,Math.floor(o)),{type:va,format:yc,minFilter:w1,magFilter:w1,depthBuffer:!1,generateMipmaps:!1,...t})}const hl=`
uniform sampler2D tDepth; uniform sampler2D tG; uniform mat4 uProjInv; uniform mat4 uProj; uniform vec2 uRes; uniform float uRadius; uniform float uFrame;
varying vec2 vUv;
${T1}
// Depth is read from the nearest pixel, so the position must use that pixel's centre too, and a sample that lands
// on its own pixel (length 0) blocks nothing. Otherwise walls seen at a shallow angle shade themselves in dark bars.
vec3 vp(vec2 uv){ vec2 size = vec2(textureSize(tDepth, 0)); uv = (floor(uv * size) + 0.5) / size; float d = texture2D(tDepth, uv).r; vec4 v = uProjInv * vec4(uv * 2.0 - 1.0, d * 2.0 - 1.0, 1.0); return v.xyz / v.w; }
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
      vec3 a = S0 - P; float l0 = length(a); float h0 = l0 < 1e-4 ? -1.0 : dot(a / l0, V);
      vec3 b = S1 - P; float l1 = length(b); float h1 = l1 < 1e-4 ? -1.0 : dot(b / l1, V);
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
}`,fl=`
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
}`;class dl{constructor(o,t){it(this,"rt");it(this,"tmp");it(this,"gtao");it(this,"blur");it(this,"frame",0);this.rt=fs(o,t,{type:ec}),this.tmp=fs(o,t,{type:ec}),this.gtao=os(hl,{tDepth:{value:null},tG:{value:null},uProjInv:{value:new Ye},uProj:{value:new Ye},uRes:{value:new We(o,t)},uRadius:{value:1.1},uFrame:{value:0}}),this.blur=os(fl,{tAO:{value:null},tDepth:{value:null},uTexel:{value:new We(1/o,1/t)},uProjInv:{value:new Ye}})}resize(o,t){this.rt.setSize(o,t),this.tmp.setSize(o,t),this.gtao.uniforms.uRes.value.set(o,t),this.blur.uniforms.uTexel.value.set(1/o,1/t)}render(o,t,s,n){const a=this.gtao.uniforms;a.tDepth.value=s,a.tG.value=n,a.uProjInv.value.copy(t.projectionMatrixInverse),a.uProj.value.copy(t.projectionMatrix),a.uFrame.value=this.frame++%16,ss(o,this.gtao,this.tmp);const c=this.blur.uniforms;c.tAO.value=this.tmp.texture,c.tDepth.value=s,c.uProjInv.value.copy(t.projectionMatrixInverse),ss(o,this.blur,this.rt)}dispose(){this.rt.dispose(),this.tmp.dispose()}}const ul=`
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
}`,pl=`
uniform sampler2D tLow; uniform sampler2D tHigh; uniform vec2 uTexel; uniform float uMix;
varying vec2 vUv;
void main(){
  vec3 s = vec3(0.0);
  s += texture2D(tLow, vUv + uTexel * vec2(-1, 1)).rgb; s += texture2D(tLow, vUv + uTexel * vec2(0, 1)).rgb * 2.0; s += texture2D(tLow, vUv + uTexel * vec2(1, 1)).rgb;
  s += texture2D(tLow, vUv + uTexel * vec2(-1, 0)).rgb * 2.0; s += texture2D(tLow, vUv).rgb * 4.0; s += texture2D(tLow, vUv + uTexel * vec2(1, 0)).rgb * 2.0;
  s += texture2D(tLow, vUv + uTexel * vec2(-1, -1)).rgb; s += texture2D(tLow, vUv + uTexel * vec2(0, -1)).rgb * 2.0; s += texture2D(tLow, vUv + uTexel * vec2(1, -1)).rgb;
  s /= 16.0;
  gl_FragColor = vec4(texture2D(tHigh, vUv).rgb + s * uMix, 1.0);
}`;class ml{constructor(o,t){it(this,"down",[]);it(this,"up",[]);it(this,"downMat");it(this,"upMat");it(this,"levels",5);this.downMat=os(ul,{tSrc:{value:null},uTexel:{value:new We},uClamp:{value:40}}),this.upMat=os(pl,{tLow:{value:null},tHigh:{value:null},uTexel:{value:new We},uMix:{value:.9}}),this.build(o,t)}build(o,t){for(const s of[...this.down,...this.up])s.dispose();this.down=[],this.up=[];for(let s=0;s<this.levels;s++){const n=Math.pow(2,s+1);this.down.push(fs(o/n,t/n)),this.up.push(fs(o/n,t/n))}}resize(o,t){this.build(o,t)}get output(){return this.up[0].texture}render(o,t,s,n){let a=t,c=s,i=n;for(let m=0;m<this.levels;m++)this.downMat.uniforms.tSrc.value=a,this.downMat.uniforms.uTexel.value.set(1/c,1/i),ss(o,this.downMat,this.down[m]),a=this.down[m].texture,c=this.down[m].width,i=this.down[m].height;let f=this.down[this.levels-1].texture,d=this.down[this.levels-1].width,p=this.down[this.levels-1].height;for(let m=this.levels-1;m>=0;m--)this.upMat.uniforms.tLow.value=f,this.upMat.uniforms.tHigh.value=this.down[m].texture,this.upMat.uniforms.uTexel.value.set(1/d,1/p),this.upMat.uniforms.uMix.value=m===this.levels-1?0:.85,ss(o,this.upMat,this.up[m]),f=this.up[m].texture,d=this.up[m].width,p=this.up[m].height}dispose(){for(const o of[...this.down,...this.up])o.dispose()}}const vl=`
#include <packing>
uniform sampler2D tDepth; uniform vec2 uShaftRes; uniform float uNear; uniform float uFar;
uniform sampler2D tColor; uniform sampler2D tG; uniform sampler2D tAO; uniform sampler2D tShaft; uniform sampler2D tSSR;
uniform float uAO; uniform float uShaft; uniform float uSSR;
uniform vec4 uHazeCol; uniform vec2 uGRes;
varying vec2 vUv;
${T1}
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
}`,gl=`
uniform sampler2D tHdr; uniform sampler2D tBloom; uniform sampler2D tExp; uniform sampler2D tG;
uniform vec2 uRes; uniform float uEV; uniform float uCourt; uniform float uBodycam; uniform float uSharp; uniform float uGrain; uniform float uTime;
uniform float uTone; uniform float uBloomAmt; uniform float uHalo; uniform float uFringe; uniform float uDistort; uniform float uAutoExp;
uniform vec3 uSunUV; uniform vec3 uSunCol; uniform float uFlare; uniform float uWarm; uniform vec3 uGlare;
varying vec2 vUv;
${T1}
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
}`,wl=`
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
}`;class xl{constructor(o,t){it(this,"merged");it(this,"ldr");it(this,"fxaa");it(this,"merge");it(this,"comp");this.merged=fs(o,t,{generateMipmaps:!0,minFilter:Oi}),this.ldr=fs(o,t,{type:ec}),this.fxaa=os(wl,{tSrc:{value:null},uRes:{value:new We(o,t)}}),this.merge=os(vl,{tColor:{value:null},tG:{value:null},tAO:{value:null},tShaft:{value:null},tSSR:{value:null},tDepth:{value:null},uShaftRes:{value:new We(1,1)},uNear:{value:.05},uFar:{value:400},uAO:{value:1},uShaft:{value:1},uSSR:{value:1},uHazeCol:{value:new zo(0,0,0,0)},uGRes:{value:new We(o,t)}}),this.comp=os(gl,{tHdr:{value:null},tBloom:{value:null},tExp:{value:null},tG:{value:null},uRes:{value:new We(o,t)},uEV:{value:0},uCourt:{value:0},uBodycam:{value:1},uSharp:{value:.95},uGrain:{value:E1.grain},uTime:{value:0},uTone:{value:0},uBloomAmt:{value:.04},uHalo:{value:E1.halo},uFringe:{value:E1.fringe},uDistort:{value:E1.distort},uAutoExp:{value:1},uSunUV:{value:new a0},uSunCol:{value:new Dt},uFlare:{value:1},uGlare:{value:new a0},uWarm:Vt.uSkyWarm})}resize(o,t){this.merged.setSize(o,t),this.ldr.setSize(o,t),this.comp.uniforms.uRes.value.set(o,t),this.fxaa.uniforms.uRes.value.set(o,t),this.merge.uniforms.uGRes.value.set(o,t)}setHaze(o,t,s,n){this.merge.uniforms.uHazeCol.value.set(o,t,s,n)}mergeInputs(o,t,s,n,a,c,i,f,d){const p=this.merge.uniforms;p.tDepth.value=i??null,f&&(p.uNear.value=f.near,p.uFar.value=f.far),d&&p.uShaftRes.value.copy(d),p.tColor.value=t,p.tG.value=s,p.tAO.value=n,p.tShaft.value=a,p.tSSR.value=c,p.uAO.value=n?1:0,p.uShaft.value=a?1:0,p.uSSR.value=c?1:0,ss(o,this.merge,this.merged)}finish(o,t,s,n,a){const c=this.comp.uniforms;c.uSunUV.value.copy(a.sunUV),c.uSunCol.value.copy(a.sunCol),c.uFlare.value=a.flare,a.glare?c.uGlare.value.copy(a.glare):c.uGlare.value.set(0,0,0),c.tHdr.value=t,c.tBloom.value=s,c.tExp.value=n,c.tG.value=a.gbuf,c.uCourt.value=a.court,c.uEV.value=a.ev,c.uBodycam.value=a.bodycam,c.uSharp.value=a.sharp,c.uGrain.value=a.grain,c.uTime.value=a.time,c.uTone.value=a.tone,c.uAutoExp.value=a.auto?1:0,ss(o,this.comp,this.ldr),this.fxaa.uniforms.tSrc.value=this.ldr.texture,ss(o,this.fxaa,null)}dispose(){this.merged.dispose(),this.ldr.dispose()}}const bl=`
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
}`;class yl{constructor(){it(this,"a",fs(1,1));it(this,"b",fs(1,1));it(this,"mat");it(this,"first",1);this.mat=os(bl,{tColor:{value:null},tG:{value:null},tPrev:{value:null},uDt:{value:.016},uFirst:{value:1},uKey:{value:.12},uSize:{value:new We(1,1)}})}get texture(){return this.a.texture}render(o,t,s,n,a,c){const i=this.mat.uniforms;i.tColor.value=t,i.tG.value=c,i.tPrev.value=this.a.texture,i.uDt.value=Math.min(a,.1),i.uFirst.value=this.first,i.uSize.value.set(s,n),this.first=0,ss(o,this.mat,this.b);const f=this.a;this.a=this.b,this.b=f}reset(){this.first=1}dispose(){this.a.dispose(),this.b.dispose()}}const qe={segments:24,rectangles:8,mats:4,air:4};function Vn(e,o,t){if(o>t)throw new RangeError(`Pilot ${e}: ${o} entries exceed capacity ${t}`)}function gn(e){return{value:Array.from({length:e},()=>new zo(0,0,0,0))}}function q1(e,o){const t=new Map;for(const s of e){if(!s.id||t.has(s.id))throw Error(`Invalid or duplicate ${o} ID: ${s.id}`);t.set(s.id,s)}return t}function Ml(e){const o=q1(e,"section"),t=new Map;let s=0,n=0,a=0;for(const x of o.values()){t.set(x.id,q1(x.lanes,x.id+" lane")),q1(x.rectangles,x.id+" rectangle"),q1(x.mats,x.id+" mat");for(const g of x.lanes){if(g.pts.length<2)throw Error(`Empty lane ${x.id}/${g.id}`);s+=g.pts.length-1}n+=x.rectangles.length,a+=x.mats.length}Vn("lane segments",s,qe.segments),Vn("rectangles",n,qe.rectangles),Vn("mats",a,qe.mats);const c=gn(qe.segments),i=gn(qe.segments),f=gn(qe.rectangles),d=gn(qe.rectangles),p=gn(qe.rectangles),m=gn(qe.mats),h={value:new zo(0,0,0,0)};let r=0,u=0,l=0;for(const x of o.values()){const g=t.get(x.id);for(const v of[...g.keys()].sort()){const z=g.get(v);let S=0;for(let y=1;y<z.pts.length;y++){const[b,M]=z.pts[y-1],[P,E]=z.pts[y],q=Math.hypot(P-b,E-M);if(!(q>0&&Number.isFinite(q)&&z.hw>0))throw Error(`Invalid segment ${x.id}/${v}/${y-1}`);c.value[r].set(b,M,P,E),i.value[r++].set(z.hw,z.front,S,z.kind),S+=q}}for(const v of x.rectangles)f.value[u].set(v.f.ox,v.f.oz,v.f.ax,v.f.az),d.value[u].set(v.a0,v.a1,v.c0,v.c1),p.value[u++].set(v.kind,v.y,0,0);for(const v of x.mats)m.value[l].set(v.x,v.z,v.along,v.angle),h.value.setComponent(l++,v.across)}function w(x,g,v){var S,y;const z=(y=(S=t.get(x))==null?void 0:S.get(g))==null?void 0:y.pts;if(!(z!=null&&z[v])||!z[v+1])throw Error(`Missing paving axis ${x}/${g}/${v}`);return{value:new zo(...z[v],...z[v+1])}}return{segment:w,uniforms:{uLaneA:c,uLaneB:i,uRectA:f,uRectB:d,uRectC:p,uMatA:m,uMatAcross:h}}}const Sl=`
#include <packing>
uniform sampler2D tDepth; uniform sampler2D tShadow; uniform mat4 uInvViewProj; uniform mat4 uShadowMat; uniform vec3 uCam;
uniform vec3 uSunDir; uniform vec3 uSunColor; uniform float uFrame; uniform float uGain; uniform float uBias; uniform float uHaze;
uniform vec4 uAirA[${qe.air}]; uniform vec4 uAirB[${qe.air}]; uniform float uTime; uniform float uNear; uniform float uFar;
varying vec2 vUv;
${T1}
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
  for (int i = 0; i < ${qe.air}; i++) {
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
  for (int i = 0; i < ${qe.air}; i++) {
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
}`;class zl{constructor(o,t,s,n){it(this,"rt");it(this,"mat");it(this,"frame",0);it(this,"invVP",new Ye);Vn("shaft air boxes",n.length,qe.air),this.rt=fs(o,t);const a=Array.from({length:qe.air},()=>new zo),c=Array.from({length:qe.air},()=>new zo);n.forEach((i,f)=>{a[f].set(i.cx,i.cz,i.halfLen,i.halfWidth),c[f].set(i.ax,i.az,i.density,i.height)}),this.mat=os(Sl,{tDepth:{value:null},tShadow:{value:null},uInvViewProj:{value:this.invVP},uShadowMat:{value:new Ye},uCam:{value:new a0},uSunDir:{value:new a0},uSunColor:{value:new Dt},uFrame:{value:0},uGain:{value:1},uBias:{value:3e-4},uHaze:{value:15e-5},uTime:{value:0},uNear:{value:.05},uFar:{value:400},uAirA:{value:a},uAirB:{value:c}},{STEPS:String(s)})}setSteps(o){this.mat.defines.STEPS=String(o),this.mat.needsUpdate=!0}resize(o,t){this.rt.setSize(o,t)}render(o,t,s,n,a,c){const i=n.shadow.map;if(!i)return!1;const f=this.mat.uniforms;return this.invVP.copy(t.projectionMatrix).multiply(t.matrixWorldInverse).invert(),f.tDepth.value=s,f.tShadow.value=i.texture,f.uShadowMat.value.copy(n.shadow.matrix),f.uCam.value.copy(t.position),f.uSunDir.value.copy(n.position).sub(n.target.position).normalize(),f.uSunColor.value.copy(a),f.uFrame.value=this.frame++%32,f.uTime.value=performance.now()/1e3,f.uNear.value=t.near,f.uFar.value=t.far,f.uGain.value=c,f.uBias.value=Math.abs(n.shadow.bias)*1.5+2e-4,ss(o,this.mat,this.rt),!0}dispose(){this.rt.dispose()}}const kl=`
uniform sampler2D tColor; uniform sampler2D tDepth; uniform sampler2D tG; uniform mat4 uProj; uniform mat4 uProjInv; uniform float uFrame;
varying vec2 vUv;
${T1}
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
}`;class Pl{constructor(o,t,s){it(this,"rt");it(this,"mat");it(this,"frame",0);this.rt=fs(o,t),this.mat=os(kl,{tColor:{value:null},tDepth:{value:null},tG:{value:null},uProj:{value:new Ye},uProjInv:{value:new Ye},uFrame:{value:0}},{SSR_STEPS:String(s)})}resize(o,t){this.rt.setSize(o,t)}render(o,t,s,n,a){const c=this.mat.uniforms;c.tColor.value=s,c.tDepth.value=n,c.tG.value=a,c.uProj.value.copy(t.projectionMatrix),c.uProjInv.value.copy(t.projectionMatrixInverse),c.uFrame.value=this.frame++%16,ss(o,this.mat,this.rt)}dispose(){this.rt.dispose()}}const Al=`
uniform sampler2D tSrc; uniform float uMode; uniform float uScale;
varying vec2 vUv;
void main(){
  vec4 c = texture2D(tSrc, vUv);
  if (uMode > 0.5 && uMode < 1.5) c = vec4(vec3(pow(c.r, 0.45)), 1.0);
  if (uMode > 1.5) c = vec4(c.rgb * uScale, 1.0);
  gl_FragColor = vec4(c.rgb, 1.0);
}`;class Tl{constructor(o,t){it(this,"renderer");it(this,"sceneRT");it(this,"width",2);it(this,"height",2);it(this,"preset",_s.balanced);it(this,"caps");it(this,"ao",null);it(this,"shafts",null);it(this,"ssr",null);it(this,"bloom");it(this,"exposure",new yl);it(this,"comp");it(this,"debugMat",os(Al,{tSrc:{value:null},uMode:{value:0},uScale:{value:1}}));it(this,"airs",[]);it(this,"sun",null);it(this,"sunColor",new Dt(1,1,1));it(this,"shaftGain",1);it(this,"flare",1);it(this,"glareWorld",null);it(this,"glareAmt",0);it(this,"glareV",new a0);it(this,"hazeDensity",.03);it(this,"hazeScale",1.1);it(this,"preRender",[]);it(this,"debug",null);it(this,"fixedExposure",null);it(this,"viewEV",0);it(this,"sunUV",new a0);it(this,"sunTmp",new a0);it(this,"camera",null);it(this,"shaftResV",new We(1,1));this.settings=t;const s=new $i({canvas:o,antialias:!1,powerPreference:"high-performance",stencil:!1,alpha:!1,preserveDrawingBuffer:!1});this.renderer=s,s.toneMapping=Yi,s.outputColorSpace=Xi,s.shadowMap.enabled=!0,s.shadowMap.type=Zi,s.shadowMap.autoUpdate=!1,s.autoClear=!0,s.setClearColor(0,1);const n=s.getContext(),a=typeof WebGL2RenderingContext<"u"&&n instanceof WebGL2RenderingContext;this.caps={webgl2:a,halfFloat:!!n.getExtension("EXT_color_buffer_half_float")||!!n.getExtension("EXT_color_buffer_float"),msaa:0,maxSamples:a?n.getParameter(n.MAX_SAMPLES):0}}setMergeHaze(){const o=Vt.uSkyWarm.value,t=this.hazeScale;this.comp.setHaze(this.sunColor.r*t,this.sunColor.g*t*.8,this.sunColor.b*t*.5,o>0?this.hazeDensity*o:0)}setQuality(o){this.preset=o,this.build()}fit(o,t,s,n=1){let a=o*s,c=t*s;const i=this.preset.maxPixels,f=Math.min(1,Math.sqrt(i/(a*c)))*n;a=Math.max(2,Math.round(a*f)),c=Math.max(2,Math.round(c*f)),!(a===this.width&&c===this.height&&this.sceneRT)&&(this.width=a,this.height=c,this.renderer.setPixelRatio(1),this.renderer.setSize(a,c,!1),this.build())}build(){var d,p,m,h;const o=this.width,t=this.height,s=this.preset,n=Math.min(s.msaa,this.caps.maxSamples);this.caps.msaa=n,(d=this.sceneRT)==null||d.dispose();const a=new Ki(o,t);a.type=Ji,this.sceneRT=new Wr(o,t,{type:va,format:yc,count:2,samples:n,minFilter:w1,magFilter:w1,depthBuffer:!0,depthTexture:a,generateMipmaps:!1}),this.sceneRT.textures[0].name="hdr",this.sceneRT.textures[1].name="gbuf";const c=r=>[Math.max(2,Math.round(o*r)),Math.max(2,Math.round(t*r))];if((p=this.ao)==null||p.dispose(),this.ao=null,s.gtao!=="off"){const[r,u]=c(s.gtao==="half"?.5:1);this.ao=new dl(r,u)}(m=this.shafts)==null||m.dispose();const[i,f]=c(s.rayScale);if(this.shafts=new zl(i,f,s.steps,this.airs),(h=this.ssr)==null||h.dispose(),this.ssr=null,s.ssr!=="off"){const[r,u]=c(s.ssr==="half"?.5:1);this.ssr=new Pl(r,u,s.ssr==="full"?40:28)}this.bloom?this.bloom.resize(o,t):this.bloom=new ml(o,t),this.comp?this.comp.resize(o,t):this.comp=new xl(o,t),this.exposure.reset()}shaftRes(){return this.shafts&&this.shaftResV.set(this.shafts.rt.width,this.shafts.rt.height),this.shaftResV}setAirBoxes(o){this.airs=o,this.sceneRT&&this.build()}render(o,t,s){const n=this.renderer,a=this.settings();for(const h of this.preRender)h(n,o,t);this.camera=t,Vt.uExpTex.value=this.exposure.texture,n.setRenderTarget(this.sceneRT),n.setClearColor(0,1),n.clear(!0,!0,!0),n.render(o,t);const c=this.sceneRT.depthTexture,i=this.sceneRT.textures[0],f=this.sceneRT.textures[1];let d=null;this.ao&&a.ao&&(this.ao.render(n,t,c,f),d=this.ao.rt.texture);let p=null;this.shafts&&a.shafts&&this.sun&&this.shafts.render(n,t,c,this.sun,this.sunColor,this.shaftGain)&&(p=this.shafts.rt.texture);let m=null;this.ssr&&a.reflections&&(this.ssr.render(n,t,i,c,f),m=this.ssr.rt.texture),this.setMergeHaze(),this.comp.mergeInputs(n,i,f,d,p,m,c,t,this.shaftRes()),this.finishFrom(this.comp.merged.texture,s,a),n.setRenderTarget(null)}finishFrom(o,t,s){var i;const n=this.renderer;if(this.bloom.render(n,o,this.width,this.height),this.exposure.render(n,this.comp.merged.texture,this.width,this.height,t.dt,this.sceneRT.textures[1]),this.debug){const f=this.debugMat.uniforms;let d=o;f.uMode.value=0,this.debug==="ao"&&this.ao?(d=this.ao.rt.texture,f.uMode.value=0):this.debug==="shafts"&&this.shafts?(d=this.shafts.rt.texture,f.uMode.value=2,f.uScale.value=1):this.debug==="g"?(d=this.sceneRT.textures[1],f.uMode.value=2,f.uScale.value=1):this.debug==="depth"?(d=this.sceneRT.depthTexture,f.uMode.value=1):this.debug==="ssr"&&this.ssr?(d=this.ssr.rt.texture,f.uMode.value=2):this.debug==="bloom"?(d=this.bloom.output,f.uMode.value=2,f.uScale.value=1):this.debug==="hdr"&&(d=this.sceneRT.textures[0],f.uMode.value=2,f.uScale.value=.3),f.tSrc.value=d,ss(n,this.debugMat,null);return}if(this.sunUV.set(0,0,0),this.sun&&this.camera){const f=this.sunTmp.copy(this.sun.position).sub(this.sun.target.position).normalize(),d=f.clone().multiplyScalar(300).add(this.camera.position).project(this.camera);new a0(0,0,-1).applyQuaternion(this.camera.quaternion).dot(f)>0&&Math.abs(d.x)<.98&&Math.abs(d.y)<.98&&this.sunUV.set(d.x*.5+.5,d.y*.5+.5,1)}if(this.glareV.set(0,0,0),this.glareWorld&&this.glareAmt>0&&this.camera){const f=this.glareWorld.clone().project(this.camera),d=this.glareWorld.clone().sub(this.camera.position),p=new a0(0,0,-1).applyQuaternion(this.camera.quaternion);d.dot(p)>0&&Math.abs(f.x)<.95&&Math.abs(f.y)<.95&&this.glareV.set(f.x*.5+.5,f.y*.5+.5,this.glareAmt)}const a=(i=this.camera)==null?void 0:i.position,c=a&&s.time==="midday"&&s.tone==="filmic"&&this.fixedExposure===null?1-ee.smoothstep(Math.hypot(a.x+151.8,a.z-58.4),3.1,7):0;this.comp.finish(n,o,this.bloom.output,this.exposure.texture,{court:c,glare:this.glareV,gbuf:this.sceneRT.textures[1],sunUV:this.sunUV,sunCol:this.sunColor,flare:this.flare,ev:s.exposure+this.viewEV,bodycam:s.bodycam,sharp:s.sharpness,grain:s.grain?.019:0,time:t.time,tone:s.tone==="neutral"?0:1,auto:this.fixedExposure===null})}get mergedTexture(){return this.comp.merged.texture}renderHDR(o,t){const s=this.renderer,n=this.settings();for(const m of this.preRender)m(s,o,t);s.setRenderTarget(this.sceneRT),s.setClearColor(0,1),s.clear(!0,!0,!0),s.render(o,t);const a=this.sceneRT.depthTexture,c=this.sceneRT.textures[0],i=this.sceneRT.textures[1];let f=null;this.ao&&n.ao&&(this.ao.render(s,t,a,i),f=this.ao.rt.texture);let d=null;this.shafts&&n.shafts&&this.sun&&this.shafts.render(s,t,a,this.sun,this.sunColor,this.shaftGain)&&(d=this.shafts.rt.texture);let p=null;return this.ssr&&n.reflections&&(this.ssr.render(s,t,c,a,i),p=this.ssr.rt.texture),this.setMergeHaze(),this.comp.mergeInputs(s,c,i,f,d,p,a,t,this.shaftRes()),this.comp.merged.texture}}const is=Math.PI/180;function Il(e,o,t){const n=e.getTime()/864e5+24405875e-1-2451545,a=(280.46+.9856474*n)%360,c=(357.528+.9856003*n)%360*is,i=(a+1.915*Math.sin(c)+.02*Math.sin(2*c))*is,f=(23.439-4e-7*n)*is,d=Math.asin(Math.sin(f)*Math.sin(i)),p=Math.atan2(Math.cos(f)*Math.sin(i),Math.cos(i)),h=((280.46061837+360.98564736629*n)%360+t)*is-p,r=o*is,u=Math.sin(r)*Math.sin(d)+Math.cos(r)*Math.cos(d)*Math.cos(h),l=Math.asin(u),w=Math.atan2(Math.sin(h),Math.cos(h)*Math.sin(r)-Math.tan(d)*Math.cos(r))+Math.PI;return{elevation:l/is,azimuth:(w/is%360+360)%360}}function El(e){const o=e.elevation*is,t=e.azimuth*is;return[Math.sin(t)*Math.cos(o),Math.sin(o),-Math.cos(t)*Math.cos(o)]}function Dl(e){const o=Math.max(e,1.5),t=1/(Math.sin(o*is)+.15*Math.pow(o+3.885,-1.253)),n=[.115,.17,.27].map(c=>Math.exp(-c*t)),a=Math.max(...n);return[n[0]/a,n[1]/a,n[2]/a]}const ql={golden:{when:"2026-10-10T17:10:00Z",label:"Golden hour",horizon:[1,.6,.3],mid:[.36,.66,1],zenith:[.05,.3,.92],glow:[1,.52,.2],ground:[.22,.15,.11],sunPower:8.5,el:7.5,az:241},afternoon:{when:"2026-09-20T15:30:00Z",label:"Late afternoon",horizon:[.98,.84,.66],mid:[.6,.74,.95],zenith:[.2,.42,.95],glow:[1,.72,.4],ground:[.3,.24,.18],sunPower:9.5},midday:{when:"2026-10-10T11:00:00Z",label:"Photo light (midday)",horizon:[.72,.84,.98],mid:[.5,.68,.98],zenith:[.2,.4,.88],glow:[1,.92,.78],ground:[.34,.3,.25],sunPower:11}},Rn={el:NaN,az:NaN},Ls={el:NaN,az:NaN};function or(e){const o=ql[e],t=Il(new Date(o.when),tl,el);o.el!==void 0&&o.az!==void 0&&(t.elevation=o.el,t.azimuth=o.az),e==="golden"&&Number.isFinite(Ls.el)&&Number.isFinite(Ls.az)&&(t.elevation=Ls.el,t.azimuth=Ls.az),Number.isFinite(Rn.el)&&(t.elevation=Rn.el),Number.isFinite(Rn.az)&&(t.azimuth=Rn.az);const s=El(t),n=new a0(s[0],s[1],s[2]).normalize(),a=Dl(e==="golden"?Math.min(t.elevation,Vt.uSkyWarm.value>0?5.5:8.5):t.elevation),c=new Dt(a[0],a[1],a[2]);return Vt.uSunDir.value.copy(n),Vt.uSunColor.value.copy(c),Vt.uSunIntensity.value=o.sunPower*(.55+.45*Math.min(1,Math.sin(t.elevation*Math.PI/180)*3)),Vt.uSkyHorizon.value.setRGB(...o.horizon),Vt.uSkyMid.value.setRGB(...o.mid),Vt.uSkyZenith.value.setRGB(...o.zenith),Vt.uSkyGlow.value.setRGB(...o.glow),Vt.uSkyGround.value.setRGB(...o.ground),{preset:e,sun:t,dir:n,colour:c}}const Gl=`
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
}`,Rl=`
varying vec3 vDir;
void main(){ vDir = position; vec4 p = modelViewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * vec4(p.xyz, 1.0); gl_Position.z = gl_Position.w * 0.99999; }`,sr=`
layout(location = 1) out highp vec4 gNormal;
varying vec3 vDir;
uniform vec3 uSunColor; uniform float uDisc; uniform float uSkyGain;
#ifdef MRT
uniform sampler2D uExpTex;
#endif
${Gl}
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
}`;function nr(e,o){const t={};e?t.MRT="1":t.ENVCOOL="1",o&&(t.DISC="1",t.MOUNTAINS="1");const s=e?sr:sr.replace("layout(location = 1) out highp vec4 gNormal;","");return new Sc({vertexShader:Rl,fragmentShader:s,defines:t,uniforms:{uSunDir:Vt.uSunDir,uSunColor:Vt.uSunColor,uSkyHorizon:Vt.uSkyHorizon,uSkyMid:Vt.uSkyMid,uSkyGain:e?Vt.uSkyGain:{value:1},uExpTex:Vt.uExpTex,uSkyZenith:Vt.uSkyZenith,uSkyGlow:Vt.uSkyGlow,uSkyGround:Vt.uSkyGround,uSkyWarm:Vt.uSkyWarm,uDisc:{value:60}},side:o2,depthWrite:!1,depthTest:!1,toneMapped:!1})}class _l{constructor(o){it(this,"dome");it(this,"cubeRT");it(this,"cubeCam");it(this,"capScene",new Mc);it(this,"pmrem");it(this,"envRT",null);this.renderer=o;const t=new Uo(1,3);this.dome=new Yt(t,nr(!0,!0)),this.dome.renderOrder=-1e3,this.dome.frustumCulled=!1;const s=new Yt(t,nr(!1,!1));s.frustumCulled=!1,this.capScene.add(s),this.cubeRT=new Qi(128,{type:va,generateMipmaps:!1}),this.cubeCam=new t2(.1,10,this.cubeRT),this.pmrem=new e2(o)}refreshEnvironment(o){this.cubeCam.update(this.renderer,this.capScene);const t=this.pmrem.fromCubemap(this.cubeRT.texture);this.envRT&&this.envRT.dispose(),this.envRT=t,o.environment=t.texture}follow(o){this.dome.position.copy(o.position),this.dome.scale.setScalar(100)}}class jt{constructor(){it(this,"pos",[]);it(this,"nor",[]);it(this,"uv",[]);it(this,"idx",[]);it(this,"seeds",[]);it(this,"seed",0);it(this,"extra",{});it(this,"extraSize",{})}get vertexCount(){return this.pos.length/3}addAttr(o,t){this.extra[o]||(this.extra[o]=new Array(this.vertexCount*t).fill(0),this.extraSize[o]=t)}vertex(o,t,s,n,a){const c=this.vertexCount;this.pos.push(o[0],o[1],o[2]),this.nor.push(t[0],t[1],t[2]),this.uv.push(s,n),this.seeds.push(this.seed);for(const i of Object.keys(this.extra)){const f=this.extraSize[i],d=a&&a[i]?a[i]:new Array(f).fill(0);for(let p=0;p<f;p++)this.extra[i].push(d[p])}return c}tri(o,t,s){this.idx.push(o,t,s)}quad(o,t,s,n,a=0,c=0,i){const f=Hn(o,t,n),d=Math.hypot(t[0]-o[0],t[1]-o[1],t[2]-o[2]),p=Math.hypot(n[0]-o[0],n[1]-o[1],n[2]-o[2]),m=this.vertex(o,f,a,c,i),h=this.vertex(t,f,a+d,c,i),r=this.vertex(s,f,a+d,c+p,i),u=this.vertex(n,f,a,c+p,i);this.tri(m,h,r),this.tri(m,r,u)}quadUV(o,t,s,n,a,c,i,f){const d=Hn(o,t,n),p=this.vertex(o,d,a[0],a[1]),m=this.vertex(t,d,c[0],c[1]),h=this.vertex(s,d,i[0],i[1]),r=this.vertex(n,d,f[0],f[1]);this.tri(p,m,h),this.tri(p,h,r)}box(o,t,s,n,a,c){this.quad([o,t,c],[n,t,c],[n,a,c],[o,a,c],o,t),this.quad([n,t,s],[o,t,s],[o,a,s],[n,a,s],-n,t),this.quad([n,t,c],[n,t,s],[n,a,s],[n,a,c],c,t),this.quad([o,t,s],[o,t,c],[o,a,c],[o,a,s],-s,t),this.quad([o,a,c],[n,a,c],[n,a,s],[o,a,s],o,-c),this.quad([o,t,s],[n,t,s],[n,t,c],[o,t,c],o,s)}obox(o,t,s,n,a,c,i,f){const d=-n,p=s,m=a/2,h=c/2,r=(v,z)=>[o+s*v+d*z,t+n*v+p*z],u=r(-m,-h),l=r(m,-h),w=r(m,h),x=r(-m,h),g=(v,z)=>this.quad([v[0],i,v[1]],[z[0],i,z[1]],[z[0],f,z[1]],[v[0],f,v[1]],0,i);g(l,u),g(w,l),g(x,w),g(u,x),this.quad([u[0],f,u[1]],[x[0],f,x[1]],[w[0],f,w[1]],[l[0],f,l[1]],0,0)}horizontal(o,t,s=!0,n,a=[]){const c=[...o];for(const h of a)c.push(...h);const i=o.map(h=>new We(h[0],h[1])),f=a.map(h=>h.map(r=>new We(r[0],r[1]))),d=k1.triangulateShape(i,f),p=s?[0,1,0]:[0,-1,0],m=this.vertexCount;for(const h of c){const r=n?n(h[0],h[1]):[h[0],h[1]];this.vertex([h[0],t,h[1]],p,r[0],r[1])}for(const h of d){const r=c[h[0]],u=c[h[1]],l=c[h[2]];(u[0]-r[0])*(l[1]-r[1])-(u[1]-r[1])*(l[0]-r[0])<0===s?this.tri(m+h[0],m+h[1],m+h[2]):this.tri(m+h[0],m+h[2],m+h[1])}}merge(o){const t=this.vertexCount;this.pos.push(...o.pos),this.nor.push(...o.nor),this.uv.push(...o.uv),this.seeds.push(...o.seeds);for(const s of o.idx)this.idx.push(s+t)}build(){const o=new Fo;o.setAttribute("position",new be(this.pos,3)),o.setAttribute("normal",new be(this.nor,3)),o.setAttribute("uv",new be(this.uv,2)),o.setAttribute("aSeed",new be(this.seeds,1));for(const t of Object.keys(this.extra))o.setAttribute(t,new be(this.extra[t],this.extraSize[t]));return o.setIndex(this.vertexCount>65535?new Cr(this.idx,1):new Lr(this.idx,1)),o.computeBoundingSphere(),o.computeBoundingBox(),o}}function Hn(e,o,t){const s=o[0]-e[0],n=o[1]-e[1],a=o[2]-e[2],c=t[0]-e[0],i=t[1]-e[1],f=t[2]-e[2];let d=n*f-a*i,p=a*c-s*f,m=s*i-n*c;const h=Math.hypot(d,p,m)||1;return d/=h,p/=h,m/=h,[d,p,m]}const Wl=`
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
`,Cl=`
varying vec3 vPWorld;
varying vec3 vPNormal;
varying vec2 vPUv;
varying float vPSway;
varying float vPSeed;
attribute float aSeed;
uniform float uTime;
uniform float uWind;
`,Ll=`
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
    vec2 footPos = vec2(${co.foot.join(",")});
    vec2 climb = normalize(vec2(${co.toward.join(",")}) - footPos);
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
      vec2 foot = vec2(${co.foot.join(",")});
      vec2 up = normalize(vec2(${co.toward.join(",")}) - foot);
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
      vec2 origin = vec2(${un.axis.origin.join(",")});
      vec2 alongBed = normalize(vec2(${un.axis.along.join(",")}));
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
`;function It(e){const o={color:16777215,roughness:1,metalness:0,...e.params??{}},t=e.physical?new s2({...o,clearcoat:1}):new n2(o);return t.shadowSide=No,t.onBeforeCompile=s=>{if(s.uniforms.uTime=Vt.uTime,s.uniforms.uWind=Vt.uWind,s.uniforms.uSunDir=Vt.uSunDir,s.uniforms.uSunColor=Vt.uSunColor,s.uniforms.uBounce=Vt.uBounce,s.uniforms.uProbeOn=Vt.uProbeOn,s.uniforms.uProbeA=Vt.uProbeA,s.uniforms.uProbeB=Vt.uProbeB,s.uniforms.uProbeC=Vt.uProbeC,s.uniforms.uProbeD=Vt.uProbeD,s.uniforms.uProbeOrigin=Vt.uProbeOrigin,s.uniforms.uProbeSize=Vt.uProbeSize,s.uniforms.uPcss=Vt.uPcss,s.uniforms.uFlash=Vt.uFlash,s.uniforms.uCoverA=Vt.uCoverA,s.uniforms.uCoverB=Vt.uCoverB,s.uniforms.uGroundBounce=Vt.uGroundBounce,s.uniforms.uSkyWarm=Vt.uSkyWarm,e.uniforms)for(const d of Object.keys(e.uniforms))s.uniforms[d]=e.uniforms[d];s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
${Cl}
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
 #endif`),(e.key==="painted"||e.key==="terracotta")&&(s.vertexShader=s.vertexShader.replace("#include <shadowmap_pars_vertex>",`#include <shadowmap_pars_vertex>
uniform vec3 uSunDir;`).replace("#include <shadowmap_vertex>",`#include <shadowmap_vertex>
          if (aSeed == -1.) {
            vPSeed = 0.;
            #if defined(USE_SHADOWMAP) && NUM_DIR_LIGHT_SHADOWS > 0
              float front = dot(uSunDir.xz,vec2(.51253667,.85866534));
              float amount = smoothstep(.45,.66,min(front,uSunDir.y));
              vec2 xy = (directionalShadowMatrix[0]*worldPosition).xy;
              vDirectionalShadowCoord[0].xy = mix(vDirectionalShadowCoord[0].xy,xy,amount);
            #endif
          }`));let n=s.fragmentShader;n=n.replace("#include <common>",`#include <common>
${Wl}
${e.surface}`),n=n.replace("#include <map_fragment>",`PS ps = pilotSurface(vPWorld, vPUv, normalize(vPNormal));
       #ifdef USE_MAP
         { vec4 mc = texture2D(map, vMapUv); ps.albedo = mix(ps.albedo, mc.rgb, mc.a); }
       #endif
       diffuseColor.rgb = ps.albedo; diffuseColor.a *= ps.alpha;
       ${e.alphaTest?`if (diffuseColor.a < ${e.alphaTest.toFixed(3)}) discard;`:""}`),n=n.replace("#include <roughnessmap_fragment>","float roughnessFactor = ps.rough;"),n=n.replace("#include <metalnessmap_fragment>","float metalnessFactor = ps.metal;"),n=n.replace("#include <normal_fragment_maps>","normal = pilotBump( normal, ps.height, ps.bump );"),n=n.replace("#include <emissivemap_fragment>","totalEmissiveRadiance += ps.emissive;"),n=n.replace("#include <lights_physical_fragment>",`#include <lights_physical_fragment>
      { vec3 dn = dFdx(normal); vec3 dm = dFdy(normal); float var = 0.25 * (dot(dn, dn) + dot(dm, dm));
        material.roughness = clamp(sqrt(material.roughness * material.roughness + min(2.0 * var, 0.18)), 0.04, 1.0); }
      #ifdef USE_CLEARCOAT
        { vec3 dn2 = dFdx(normal); vec3 dm2 = dFdy(normal); float var2 = 0.25 * (dot(dn2, dn2) + dot(dm2, dm2));
          float nv = clamp(dot(normal, normalize(vViewPosition)), 0.0, 1.0);
          float cr = ps.ccRough + 0.08 * pow(1.0 - nv, 4.0);
          material.clearcoat = ps.clear; material.clearcoatRoughness = clamp(sqrt(cr * cr + min(3.0 * var2, 0.25)), 0.03, 1.0); }
      #endif`);const c=e.key==="stucco"||e.key==="stuccoWarm"?"ELENA_LIME":e.key==="painted"?"ELENA_JAMB":e.key==="terracotta"?"ELENA_LANDING":e.key==="timberDark"?"ELENA_RAIL":e.key==="leaves"||e.key==="foliagecore"?"ELENA_UNDERPLANT":e.key==="ground"||e.key==="elena-corner-drain"?"ELENA_CROSSING":"",f=(e.key==="painted"||e.key==="ground"||e.key==="elena-aggregate"?`#define ELENA_RISE
`:"")+Ll;n=n.replace("#include <lights_fragment_maps>",c?`#define ${c}
`+f:f),n=n.replace("#include <opaque_fragment>",`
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
      #include <opaque_fragment>`),n=n.replace("#include <aomap_fragment>",`reflectedLight.indirectDiffuse *= ps.ao;
       reflectedLight.indirectSpecular *= mix(1.0, ps.ao, 0.6);
       ${e.translucency?"reflectedLight.indirectSpecular *= 0.3; reflectedLight.directSpecular *= 0.45;":""}
       ${e.translucency?"{ vec3 sunV = normalize((viewMatrix * vec4(uSunDir, 0.0)).xyz); float back = max(dot(-normalize(vViewPosition), sunV), 0.0); float thru = ps.trans * (0.15 + 0.85 * pow(back, 4.0)) * g_sunVis; vec3 tc = diffuseColor.rgb * diffuseColor.rgb * 2.2; reflectedLight.directDiffuse += tc * uSunColor * 0.75 * thru; }":""}`),n=n.replace("#include <dithering_fragment>",`#include <dithering_fragment>
       gNormal = vec4(octEnc(normal), material.roughness${e.translucency||e.key==="foliagecore"?" + 2.0":""}, ${e.transparent?"0.0":"g_sunVis"});`),s.fragmentShader=n},t.customProgramCacheKey=()=>e.key,t}function gt(e){let o=e>>>0;return()=>{o=o+1831565813>>>0;let t=o;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}function Os(e){let o=2166136261;for(let t=0;t<e.length;t++)o^=e.charCodeAt(t),o=Math.imul(o,16777619);return o>>>0}function k(e,o,t){return o+(t-o)*e()}function Lt(e,o,t){const[s,n]=ne(e,o);return new a0(s,t,n)}const pe=e=>[e.x,e.y,e.z];function W0(e,o,t,s,n=s,a=6){const c=t.clone().sub(o).normalize(),i=c.clone().cross(Math.abs(c.y)>.9?new a0(1,0,0):new a0(0,1,0)).normalize(),f=c.clone().cross(i),d=p=>i.clone().multiplyScalar(Math.cos(p*2*Math.PI/a)).addScaledVector(f,Math.sin(p*2*Math.PI/a));for(let p=0;p<a;p++){const m=d(p),h=d(p+1);if(a>=6&&s>=.01)for(const[r,u,l]of[[o,s,-1],[t,n,1]]){const w=pe(c.clone().multiplyScalar(l)),x=e.vertex(pe(r),w,0,0),g=v=>e.vertex(pe(r.clone().addScaledVector(v,u)),w,v.dot(i)*u,v.dot(f)*u);e.tri(x,g(l>0?m:h),g(l>0?h:m))}e.quad(pe(o.clone().addScaledVector(m,s)),pe(o.clone().addScaledVector(h,s)),pe(t.clone().addScaledVector(h,n)),pe(t.clone().addScaledVector(m,n)))}}const Ps=(e,o,t)=>new a0(o*Math.cos(e),t,o*Math.sin(e));function ya(e,o,t,s){function n(f,d,p){t(f,d,.005,.0015,3);const m=e()*.5;for(let h=0;h<11;h++){const r=h*2.4+d.x*.9,u=h%2===0||o>=.75,l=.06+e()*.085,w=.023+e()*.025,x=.035+e()*.086,g=.045+e()*.075,v=m+.18*e();u&&s(f.clone().lerp(d,h/10),r,l,w,x,g,v)}if(p&&e()<.34)for(let h=0;h<6;h++)s(d,h*1.047,.044,.03,.055+e()*.029,.025,p)}function a(f,d,p,m,h=0){for(let r=0;r<8;r++){const u=r*2.4+d,l=f.clone().add(Ps(u,m*.58,p*(.34+e()*.31)));t(f,l,.017,.006,5);for(let w=0;w<5;w++){const x=u+w*.91-1.82,g=l.clone().add(Ps(x,m*(.34+e()*.45),p*(.08+e()*.35)));n(l,g,h)}}}function c(f,d,p,m){t(f,d,.026,.017),t(d,p,.018,.009);for(let h=0;h<8;h++){const r=p.clone().lerp(d,e()**2),u=r.clone().add(Ps(2.4*h,.19+e()*.24,e()*.45-.12));t(r,u,.009,.004,4);for(let l=0;l<4;l++)n(u,u.clone().add(Ps(l*1.57,.12+e()*.15,e()*.43-.22)),m)}}function i(f,d,p){t(f,d,.133,.085,9);for(const m of p)t(d,m,.078,.051,9);for(let m=0;m<13;m++){const h=p[m%p.length],r=h.clone().add(Ps(m*2.4,.23+e()*.23,.04+e()*.2)),u=r.clone().add(Ps(m*2.4+.38,.39+e()*.64,.11+e()*.84));t(h,r,.042,.03),t(r,u,.03,.013);for(let l=0;l<12;l++){const w=u.clone().add(Ps(l*2.4,.52,e()*.83-.31));t(u,w,.014,.004,4);for(let x=0;x<6;x++)n(w,w.clone().add(Ps(x,.28,e()*.55-.26)),0)}}}return{climber:c,shrub:a,tree:i}}const ar=new a0(0,1,0),G1=(e,o,t)=>new a0(o*Math.cos(e),t,o*Math.sin(e));function jl(e,o){const t=new mo;t.name="W1-planting";let s=gt(3090);const n=new jt,a=new jt,c=new jt;function i(w,x,g,v,z,S,y,b=2){const M=G1(x+Math.PI/2,1,0),P=G1(x,g,z);n.seed=y;const E=M.clone().multiplyScalar(8e-4);let q=[w.clone().sub(E),w,w.clone().add(E)];for(let G=1;G<=b;G++){const T=G/b,A=w.clone().addScaledVector(P,T).addScaledVector(ar,-S*T*T),I=v*(.035+.965*Math.sin(T*Math.PI)**.64),R=A.clone().addScaledVector(ar,-.24*I),W=[R.clone().addScaledVector(M,-I),A,R.clone().addScaledVector(M,I)];for(let D=0;D<2;D++)n.quadUV(pe(q[D]),pe(W[D]),pe(W[D+1]),pe(q[D+1]),[D/2,(G-1)/b],[D/2,T],[(D+1)/2,T],[(D+1)/2,(G-1)/b]);q=W}}const{climber:f,shrub:d,tree:p}=ya(()=>s(),o,(w,x,g,v,z)=>{if(W0(a,w,x,Math.max(g,.007),Math.max(v,.0035),z),z===5&&w.y<.69)for(let S=1;S<=6;S++)i(w.clone().lerp(x,S/7),S*2.4+x.z,.118,.052,.095,.064,.29)},(w,x,g,v,z,S,y)=>{const b=y>.7?.93:w.y>1.55?1.57:1.17;i(w,x,g*b,v*b,z,S*b,y)});for(let w=11.82;w<25.6;w+=.245+s()*.1)d(Lt(w,-1.31,.678),w,.59+.19*s(),.22);s=gt(4094428816);for(const[w,x,g]of[[11.96,1.72,.91],[13.3,1.44,.91],[15.5,1.49,.91],[17.7,1.82,.91],[20.7,1.64,.91],[22.43,1.67,.91],[25,1.6,.78]]){const v=Lt(w,-1.76,.67);for(let z=-2;z<=2;z++){const S=v.clone().lerp(Lt(w+z*.38,-1.68,.69+x),.62),y=Lt(w+z*.43,-1.73+s()*.14,.67+x+s()*.37);f(v,S,y,g)}}s=gt(3092);for(let w=-3;w<=3;w++)f(Lt(28.25,-1.76,.68),Lt(28.25+w*.18,-1.8,1.46),Lt(28.25+w*.41,-1.69,1.87+.17*s()),.91);s=gt(3685289768);for(const w of[19.13,23.93,24.33]){const x=Lt(w,-1.4,1.43+s()*.35);W0(a,Lt(w+.09,-1.39,.67),x,.038,.023);for(let g=0;g<23;g++)i(x,g*2.4,.3+s()*.25,.078,.26+s()*.48,.14+g*.04,.735,8)}s=gt(687629809);const m=Lt(7.5,-2.03,2.36);W0(c,Lt(7.26,-1.85,1.37),m,.165,.121,9);for(let w=0;w<17;w++){const x=w*2.4,g=m.clone().add(G1(x,.48,.71-w*.056));W0(a,m,g,.026,.015);for(let v=-8;v<=8;v++)i(g,x+v*.123,.69-.003*v*v,.047,.75-w*.044,.25+s()*.31,.33+s()*.29,4)}s=gt(2770714907);for(let w=6.57;w<8.82;w+=.31)d(Lt(w,-1.3,1.38),w,.19,.24,.81);s=gt(724199201);const h=Lt(11.84,-1.65,1.31);W0(c,Lt(11.82,-1.54,.684),h,.14,.109,9);for(let w=0;w<19;w++){const x=w*2.4,g=.63+.15*s(),v=.95-.032*w;let z=h;for(let S=1;S<=20;S++){const y=S/20,b=h.clone().add(G1(x,g*y,v*y-.38*y*y));if(W0(a,z,b,.009,.007,3),S>=3)for(const M of[-1,1])i(b,x+M*1.12,.176*Math.sin(y*2.99),.011,.088,.045,.24);z=b}}s=gt(1164211280);for(const w of[11.68,12.18,12.7,13.27,13.82,15.8,16.48,22.81,24.26])d(Lt(w,-1.53,.68),w,(w<14?1.51:.91)+.39*s(),.35,w<13?.81:.91);s=gt(3090);for(const w of[12.03,12.57,13.07,13.62,14.07])d(Lt(w,-1.43,.68),w,1.39+s()*.38,.29);s=gt(1925033327);const r=Lt(13.43,2.26,2.57);p(Lt(13.75,2.33,0),r,[Lt(13.04,2.37,3.15),Lt(13.79,2.13,2.96),Lt(13.39,1.76,3.34)]);const u=It({key:"W1-garden",translucency:!0,surface:`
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
}`});u.side=No;const l=new Yt(n.build(),u);l.name="W1-garden",l.castShadow=l.receiveShadow=!0,t.add(l);for(const[w,x,g]of[["W1-bark",a,e.bark],["W1-palmBark",c,e.palmBark]]){const v=new Yt(x.build(),g);v.name=w,v.castShadow=v.receiveShadow=!0,t.add(v)}return t.userData.dispose=()=>{t.removeFromParent();for(const w of t.children)w instanceof Yt&&w.geometry.dispose();u.dispose()},t}const na=Jt(ne(0,0),[22.77,45.73]),nn=(e,o=0)=>n0(na,e,-o);function qs(e,o){const[t,s]=Pt(na,e,o);return[t,-s]}const Gs=e=>.85-.04*Ve((e-2)/42,0,1),ks=[1.35,2.8],On=ks[0]-.38,aa=e=>{const o=Ve((1.56-e)/.56,0,1);return ks[0]-(ks[0]-On)*o*o},Kr=(e,o)=>ge(e)-.39*Ve((o-1)/4.3,0,1);function Bl(e,o){const[t,s]=qs(e,o);if(!(t<-2||t>53||s<-2.4||s>10.5)){if(t>44){const[n,a]=ba(e,o);if(n>=aa(a)&&n<=ks[1]&&a>=1&&a<=5.3)return Kr(n,a);if(n<=0&&Math.abs(a)<=1)return Gs(t)}if(s<=1.85||Ro(e,o)[0]<=2&&t<2)return Gs(t)}}function Fl(e,o){const[t,s]=qs(e,o);if(t<-1.45||t>53||s<-1.83||s>10.5)return!1;if(t<47.75&&s<1.72)return!0;if(t<2){const[c,i]=Ro(e,o);return c<2.35&&Math.abs(i)<.77}if(t<44)return!1;const[n,a]=ba(e,o);return n<=.05&&Math.abs(a)<.76||n>aa(a)+.2&&n<ks[1]-.2&&a>.65&&a<5.05}const xs=.5,$s=6.19;function Nl(e,o){const t=[],s=([I,R],W)=>[I,W,R],n=(I,R,W)=>s(n0(e,I,R),W),a=(I,R,W)=>s(n0(o,I,R),W),c=ls.steps.width/2,i=ls.steps.risers[0],f=ls.steps.end,d=In.planter.ring,p=d.reduce((I,R,W)=>R[1]>d[I][1]?W:I,0),m=d.slice(p+1).map(I=>s(I,0)),h=m[0],r=m[m.length-1],u=n(i,-c,0),l=n(f,-c,xs),w=n($s,-c,xs),x=n($s,c,xs),g=a(ae.end,ae.across[1],xs),v=a(ae.end,1.05,xs),z=[-139.4,xs,99.8],S=[-141.1,0,99.8],y=n($s+1.6,-c,0),b=(I,R,W,D)=>t.push([I,R,W],[I,W,D]);b(u,l,z,r);for(let I=1;I<m.length;I++)t.push([m[I],z,m[I-1]]);t.push([h,z,v]),b(l,w,S,z),t.push([w,y,S],[S,v,z]);const M=s(hs(Ce,-1),ge(Ce)),P=34.18,E=s(hs(P,-1),ge(P)),q=s(hs(P,-1.45),0);t.push([S,M,v],[S,q,M],[M,q,E]),b(h,v,g,a(.62,ae.across[1],0));const G=n(f,c,xs),T=n($s,1.6,0);b(l,G,x,w),b(w,x,n($s+1.6,c,0),y),b(G,x,T,n(i,c,0)),t.push([x,T,n($s+1.6,c,0)]);const A=t.map(([I,R,W])=>{const D=R[0]-I[0],_=R[2]-I[2],j=W[0]-I[0],C=W[2]-I[2],F=D*C-_*j,O=R[1]-I[1],V=W[1]-I[1],N=(_*V-O*C)/F,H=(O*j-D*V)/F,Q=Math.hypot(N,1,H),h0=[N/Q,1/Q,H/Q];return{a:I,b:R,c:W,dx:D,dz:_,ex:j,ez:C,det:F,normal:h0}});return{height(I,R){if(!(I<-146||I>-135||R<87||R>102))for(const{a:W,b:D,c:_,dx:j,dz:C,ex:F,ez:O,det:V}of A){const N=((I-W[0])*O-(R-W[2])*F)/V,H=((R-W[2])*j-(I-W[0])*C)/V;if(N>=-1e-8&&H>=-1e-8&&N+H<=1+1e-8)return(1-N-H)*W[1]+N*D[1]+H*_[1]}},draw(I){for(const{a:R,b:W,c:D,det:_,normal:j}of A){const C=F=>I.vertex(F,j,F[0],F[2]);I.tri(C(R),C(_<0?W:D),C(_<0?D:W))}}}}const X1=[{id:"6165501UF1366N_part1",floors:1,ring:[[-195.13,16.11],[-195.63,15.28],[-192.01,13.19],[-191.57,14.07],[-191.19,14.76],[-193.54,16.05],[-194.78,16.74]],holes:[],passage:null},{id:"6165501UF1366N_part2",floors:2,ring:[[-201.87,39.91],[-201.94,39.79],[-206.47,32.16],[-206.35,32.09],[-206.48,31.87],[-206.18,31.7],[-202.36,29.43],[-198.69,27.24],[-194.93,25],[-194.84,25.17],[-194.47,24.95],[-189.97,32.55],[-189.88,32.67]],holes:[],passage:null},{id:"6165501UF1366N_part3",floors:2,ring:[[-220.13,19.54],[-221.62,16.99],[-220.98,16.62],[-219.88,15.97],[-213.63,11.98],[-211.9,14.84],[-218.11,18.93],[-219.35,19.67],[-219.86,19.98]],holes:[],passage:"North row alley, Dalí end"},{id:"6165501UF1366N_part4",floors:2,ring:[[-220.98,16.62],[-223.53,12.31],[-223.37,12.22],[-223.47,12.05],[-223.26,11.96],[-225.54,8.06],[-221.69,5.8],[-218.08,3.67],[-217.93,3.58],[-217.48,4.41],[-213.98,2.35],[-214.48,1.5],[-214.26,1.38],[-210.45,-.87],[-206.56,-3.16],[-206.11,-2.38],[-202.74,-4.45],[-203.28,-5.34],[-199.45,-7.56],[-199.3,-7.33],[-195.33,-9.57],[-193.34,-6.02],[-193.14,-6.1],[-192.91,-6.24],[-191.26,-3.47],[-190.8,-2.71],[-190.38,-2.01],[-197.58,2.35],[-198.38,2.83],[-199.01,1.77],[-202.24,3.74],[-201.59,4.8],[-207.84,8.58],[-209.46,9.57],[-210.14,8.41],[-213.32,10.38],[-212.69,11.41],[-213.63,11.98],[-219.88,15.97]],holes:[],passage:null},{id:"6165501UF1366N_part5",floors:2,ring:[[-198.73,18.24],[-198.83,18.08],[-202.75,20.43],[-203.01,20.59],[-203.4,19.85],[-206.82,21.88],[-206.32,22.6],[-206.35,22.62],[-207.53,23.31],[-210.14,24.86],[-210.42,25.02],[-210.5,24.91],[-214.22,27.11],[-216.39,23.65],[-216.89,23.94],[-219.35,19.67],[-218.11,18.93],[-211.9,14.84],[-211.18,14.4],[-210.61,15.35],[-207.73,13.65],[-207.25,13.36],[-207.75,12.49],[-207.95,12.16],[-207.76,12.04],[-200.08,7.46],[-199.45,8.53],[-196.22,6.63],[-196.61,5.95],[-188.52,1.11],[-186,5.34],[-186.48,5.63],[-185.74,6.88],[-184.28,9.32],[-187.71,11.38],[-187.62,11.53],[-187.5,11.75],[-189.03,12.63],[-191.57,14.07],[-192.01,13.19],[-195.63,15.28],[-195.13,16.11]],holes:[],passage:null},{id:"6165501UF1366N_part6",floors:2,ring:[[-188.52,1.11],[-195.76,5.43],[-195.96,5.09],[-197.58,2.35],[-190.38,-2.01]],holes:[],passage:"North row alley"},{id:"6264401UF1366S_part2",floors:1,ring:[[-119.99,118.82],[-121.03,119.51],[-122.55,116.73],[-121.64,116.21]],holes:[],passage:null},{id:"6264401UF1366S_part3",floors:2,ring:[[-159.87,139.03],[-162.45,134.66],[-162.14,134.5],[-164.29,130.77],[-160.61,128.69],[-160.76,128.43],[-160.69,128.39],[-157.02,126.14],[-156.85,126.02],[-156.5,126.7],[-152.83,124.5],[-153.13,123.98],[-152.95,123.86],[-149.32,121.69],[-152.18,117.07],[-144.51,112.45],[-146.42,109.2],[-139,104.67],[-136.57,108.71],[-144.11,113.15],[-141.75,117.2],[-137.75,114.73],[-137.46,115.33],[-134.19,113.33],[-134.55,112.67],[-130.71,110.57],[-130.81,110.36],[-126.84,108.03],[-124.52,112.05],[-124.17,111.86],[-121.64,116.21],[-122.55,116.73],[-121.03,119.51],[-119.99,118.82],[-117.45,123.3],[-117.78,123.49],[-115.38,127.35],[-119.22,129.77],[-119.31,129.58],[-123.01,131.81],[-123.14,131.89],[-123.56,131.19],[-126.93,133.2],[-126.49,133.91],[-126.74,134.07],[-130.58,136.36],[-134.29,138.57],[-138.26,140.95],[-141.84,143.09],[-141.93,143.14],[-142.37,142.42],[-145.8,144.47],[-145.3,145.32],[-145.75,145.59],[-149.14,147.62],[-149.39,147.77],[-149.48,147.36],[-153.18,149.62],[-155.33,145.99],[-155.61,146.19],[-158.24,141.78],[-157.23,141.25],[-158.94,138.52]],holes:[[[-131.45,125.65],[-130.92,126.63],[-127.27,124.44],[-127.79,123.57],[-127.01,123.25],[-128.68,120.3],[-129.45,120.73],[-129.93,119.79],[-133.55,121.96],[-132.97,123.01],[-136.95,125.37],[-138.54,122.53],[-146.27,127.16],[-144.53,129.88],[-148.45,132.25],[-149.03,131.18],[-152.57,133.27],[-152.05,134.3],[-152.81,134.67],[-151.15,137.6],[-150.26,137.12],[-149.8,137.96],[-146.32,135.87],[-146.88,134.87]]],passage:null},{id:"6264501UF1366S_part1",floors:2,ring:[[-112.4,125.86],[-124.08,106.29],[-116.64,101.87],[-117.32,100.67],[-115.53,99.62],[-113.21,98.27],[-112.53,99.32],[-105.42,95.06],[-106.08,93.9],[-101.92,91.38],[-101.24,92.53],[-97.85,90.4],[-93.95,87.95],[-88.71,96.87],[-87.45,99.02],[-87.15,99.53],[-82.3,107.7],[-86.19,110.11],[-89.54,112.18],[-88.93,113.23],[-89.16,113.37],[-92.89,115.58],[-93.07,115.69],[-93.61,114.64],[-97.21,116.77],[-100.93,118.97],[-100.3,120.07],[-100.43,120.14],[-104.22,122.38],[-104.43,122.5],[-104.94,121.4],[-108.65,123.62]],holes:[[[-96.71,101.13],[-99.62,102.92],[-99.35,103.36],[-108.04,108.61],[-108.28,108.12],[-111.38,109.98],[-109.74,112.78],[-106.69,110.99],[-107,110.46],[-98.22,105.16],[-97.87,105.71],[-95,103.95]]],passage:null},{id:"6264501UF1366S_part2",floors:2,ring:[[-107.55,91.45],[-108.69,92.14],[-109.47,90.86],[-109.83,91.09],[-111.1,89.06],[-110.6,88.75],[-111.28,87.65],[-111.69,87.91],[-112.91,86],[-112.56,85.77],[-113.25,84.44],[-103.14,78.37],[-102.43,79.57],[-102.03,79.33],[-100.84,81.38],[-101.3,81.65],[-100.99,82.18],[-100.62,82.84],[-100.12,82.56],[-98.98,84.59],[-99.3,84.77],[-98.59,86.02],[-99.88,86.81]],holes:[],passage:null},{id:"6265201UF1366N_part1",floors:1,ring:[[-172.64,36.25],[-173.11,35.51],[-169.89,33.43],[-169.4,34.22],[-169,34.82],[-168.79,35.13],[-172.04,37.22]],holes:[],passage:null},{id:"6265201UF1366N_part2",floors:2,ring:[[-192.99,63.15],[-194.53,60.39],[-193.6,59.81],[-187.27,56.03],[-185.6,58.87],[-191.9,62.63]],holes:[],passage:"Calle Elena, Dalí end"},{id:"6265201UF1366N_part3",floors:2,ring:[[-194.53,60.39],[-197.18,56.09],[-196.83,55.92],[-199.13,52.23],[-195.25,49.93],[-195.38,49.75],[-191.69,47.49],[-191.55,47.41],[-191.15,48.15],[-187.81,46.15],[-188.23,45.4],[-187.94,45.24],[-184.13,43.08],[-187.07,38.36],[-183.22,36.04],[-179.41,33.73],[-177.6,36.7],[-176.51,38.49],[-176.45,38.58],[-172.64,36.25],[-172.04,37.22],[-168.79,35.13],[-169,34.82],[-169.4,34.22],[-169.17,34.08],[-165.46,31.77],[-161.63,29.31],[-159.26,33.27],[-156.58,37.52],[-156.53,37.61],[-157.33,38.12],[-163.54,41.78],[-164.47,42.33],[-165.14,41.21],[-168.39,43.17],[-167.68,44.37],[-171.68,46.73],[-173.32,43.94],[-180.93,48.45],[-179.25,51.31],[-183.18,53.63],[-183.81,52.55],[-187.15,54.55],[-186.53,55.6],[-187.27,56.03],[-193.6,59.81]],holes:[],passage:null},{id:"6265201UF1366N_part4",floors:2,ring:[[-187.93,71.05],[-190.1,67.33],[-190.39,67.52],[-192.99,63.15],[-191.9,62.63],[-185.6,58.87],[-184.94,58.22],[-184.36,59.2],[-181.02,57.26],[-181.61,56.23],[-166.13,47.06],[-165.6,47.98],[-162.3,46.08],[-162.9,45.02],[-161.97,44.48],[-155.58,40.95],[-154.75,40.43],[-152.13,44.6],[-152.47,44.73],[-150.01,48.72],[-153.82,50.96],[-154.09,51.12],[-154.24,50.96],[-157.84,53.13],[-158.36,52.25],[-161.82,54.33],[-161.15,55.18],[-161.31,55.28],[-165.14,57.54],[-165.23,57.59],[-165.4,57.33],[-169.02,59.62],[-172.79,62],[-176.63,64.42],[-176.7,64.46],[-177.18,63.79],[-180.64,65.86],[-180.04,66.68],[-180.26,66.81],[-184.01,69.08],[-184.31,68.73]],holes:[],passage:null},{id:"6265201UF1366N_part5",floors:2,ring:[[-154.75,40.43],[-155.58,40.95],[-161.97,44.48],[-163.54,41.78],[-157.33,38.12],[-156.53,37.61],[-155.79,37.17],[-154.06,40]],holes:[],passage:"Calle Elena covered walkway"},{id:"6265201UF1366N_part6",floors:1,ring:[[-198.92,43.75],[-200.45,41.13],[-192.72,36.51],[-190.4,40.51],[-194.37,42.94],[-198.06,45.2]],holes:[],passage:null},{id:"6265401UF1366N_part1",floors:2,ring:[[-149.83,1.57],[-145.45,8.78],[-148.26,10.52],[-152.6,3.41],[-152.42,3.3]],holes:[],passage:"Walk-through from Isabel de Oyarzábal"},{id:"6265401UF1366N_part2",floors:2,ring:[[-129.62,41.86],[-130.19,40.92],[-134.08,34.22],[-131.27,32.56],[-127.46,39.35],[-126.97,40.16],[-126.58,40.93],[-129.28,42.44]],holes:[],passage:"Walk-through from Cervantes"},{id:"6265401UF1366N_part3",floors:2,ring:[[-155.95,26.52],[-151.46,23.88],[-151.61,23.59],[-153.87,19.79],[-154.74,20.31],[-156.79,16.88],[-156.05,16.44],[-160.67,8.75],[-160.33,8.53],[-156.64,6.31],[-156.86,5.97],[-152.6,3.41],[-148.26,10.52],[-147.74,11.38],[-148.62,11.92],[-148.87,12.01],[-146.88,15.38],[-146.85,15.43],[-145.6,14.67],[-143.29,18.53],[-145.97,20.14],[-141.37,27.89],[-138.75,26.26],[-136.42,30.22],[-137.44,30.77],[-135.57,34.24],[-134.47,33.56],[-134.08,34.22],[-130.19,40.92],[-129.62,41.86],[-134.03,44.46],[-134.28,44.04],[-137.87,46.22],[-140.03,42.67],[-140.39,42.89],[-142.91,38.77],[-141.97,38.22],[-143.96,34.8],[-144.59,35.22],[-147.05,31.37],[-151.55,34.27]],holes:[],passage:null},{id:"6265401UF1366N_part4",floors:2,ring:[[-126.97,40.16],[-127.46,39.35],[-131.27,32.56],[-131.68,31.87],[-130.78,31.34],[-132.73,28],[-133.78,28.62],[-143.05,13.03],[-141.98,12.41],[-143.91,9.16],[-144.87,9.74],[-145.45,8.78],[-149.83,1.57],[-148.06,.58],[-145.41,-.9],[-145.25,-.59],[-141.35,-2.94],[-139.3,.39],[-139.11,.69],[-138.97,.93],[-139.14,1.03],[-137,4.56],[-136.78,4.91],[-137.43,5.32],[-135.52,8.38],[-134.92,8.01],[-134.59,8.58],[-132.52,12.12],[-132.49,12.16],[-132.68,12.27],[-130.4,16.05],[-128.19,19.72],[-128.06,19.92],[-127.88,19.82],[-125.73,23.56],[-125.6,23.78],[-126.22,24.18],[-124.17,27.53],[-123.4,27.04],[-123.34,27.14],[-121.19,30.83],[-121.03,31.1],[-121.24,31.21],[-119.1,34.92],[-122.76,37.05],[-122.57,37.42],[-122.51,37.58]],holes:[],passage:null},{id:"6265501UF1366N_part2",floors:2,ring:[[-132.97,-5.39],[-136.36,-11.13],[-132.7,-13.42],[-134.36,-16.34],[-131.54,-17.88],[-133.19,-20.59],[-140.3,-32.27],[-142.01,-35.19],[-144.84,-33.38],[-146.63,-36.27],[-148.32,-39.21],[-144.18,-41.67],[-142.29,-42.74],[-138.9,-37.11],[-137.37,-38.05],[-133.86,-32.24],[-133.92,-32.2],[-132.35,-29.27],[-132.73,-29.06],[-131.04,-26.14],[-130.5,-26.45],[-127.05,-20.56],[-128.34,-19.74],[-129.68,-18.96],[-126.38,-13.15],[-126.98,-12.78],[-125.37,-9.89]],holes:[],passage:null},{id:"6265601UF1366N_part1",floors:2,ring:[[-145.09,70],[-147.61,65.7],[-147.27,65.52],[-149.7,61.55],[-145.77,59.2],[-145.67,59.35],[-142.18,57.24],[-141.95,57.1],[-141.76,57.55],[-138.13,55.46],[-138.48,54.88],[-138.42,54.85],[-134.68,52.65],[-134.61,52.81],[-130.74,50.47],[-126.97,48.19],[-127.04,48.07],[-123.18,45.76],[-123.07,45.7],[-122.65,46.47],[-122.54,46.4],[-119.28,44.44],[-119.83,43.5],[-119.62,43.38],[-115.88,41.28],[-115.74,41.2],[-115.62,41.36],[-114.83,40.86],[-115.15,40.37],[-113.29,39.26],[-113.1,39.76],[-111.98,39.14],[-109.84,42.91],[-109.49,42.67],[-106.94,47.03],[-107.8,47.54],[-106.22,50.3],[-105.31,49.72],[-102.73,54.14],[-103.01,54.29],[-100.85,57.98],[-101.83,58.54],[-101.51,59.12],[-103.46,60.19],[-103.79,59.65],[-104.53,60.1],[-104.34,60.4],[-104.47,60.47],[-108.29,62.7],[-108.35,62.74],[-108.74,61.91],[-112.26,63.95],[-111.74,64.76],[-112,64.92],[-115.74,67.12],[-113.21,71.25],[-112.95,71.66],[-113.42,71.94],[-113.18,72.36],[-115.25,73.56],[-115.48,73.18],[-118.11,74.79],[-117.91,75.14],[-119.97,76.32],[-120.14,76.02],[-120.6,76.29],[-123.35,71.79],[-127.16,74.08],[-130.65,76.13],[-134.32,78.26],[-134.17,78.5],[-138.19,80.85],[-140.57,76.91],[-140.88,77.08],[-143.41,72.68],[-142.5,72.17],[-144.11,69.4]],holes:[[[-122.73,63.91],[-121.33,63.04],[-121.51,62.74],[-119.68,61.56],[-119.44,61.94],[-118.99,61.66],[-120.65,58.91],[-116.79,56.54],[-116.23,57.47],[-112.75,55.36],[-113.28,54.48],[-112.55,54.04],[-114.16,51.32],[-114.9,51.77],[-115.5,50.77],[-118.86,52.83],[-118.22,53.87],[-133.69,63.23],[-134.43,62.02],[-138,64.32],[-137.43,65.21],[-138.15,65.67],[-136.37,68.51],[-135.63,68.04],[-135.03,68.99],[-131.55,66.81],[-132.1,65.91],[-128.25,63.47],[-126.51,66.24],[-125.95,65.89],[-126.17,65.53],[-124.36,64.38],[-124.13,64.76]]],passage:null},{id:"6265801UF1366N_part1",floors:0,ring:[[-155.42,75.07],[-155.85,75.36],[-157.9,72],[-157.34,71.66],[-156.57,71.21],[-154.62,74.59]],holes:[],passage:null},{id:"6265801UF1366N_part2",floors:1,ring:[[-174.44,86.39],[-175.2,86.86],[-177.27,83.4],[-176.6,83],[-175.59,82.38],[-173.56,85.85]],holes:[],passage:null},{id:"6265801UF1366N_part3",floors:1,ring:[[-162.99,105.49],[-163.85,106.02],[-165.93,102.49],[-165.15,102.08],[-164.33,101.64],[-162.32,105.07]],holes:[],passage:null},{id:"6265801UF1366N_part4",floors:1,ring:[[-170.31,68.49],[-169.68,69.4],[-172.48,71.07],[-172.97,70.18]],holes:[],passage:null},{id:"6265801UF1366N_part5",floors:2,ring:[[-158.63,113.26],[-160.91,109.26],[-160.7,109.13],[-160.74,109.06],[-162.8,105.8],[-162.99,105.49],[-162.32,105.07],[-164.33,101.64],[-165.15,102.08],[-165.28,101.86],[-165.96,100.7],[-167.38,98.31],[-169.75,94.32],[-172,90.51],[-174.35,86.56],[-174.44,86.39],[-173.56,85.85],[-175.59,82.38],[-176.6,83],[-176.7,82.83],[-178.83,79.26],[-178.91,79.11],[-178.53,78.95],[-180.81,75.29],[-177.11,73.1],[-177.34,72.8],[-172.97,70.18],[-172.48,71.07],[-169.68,69.4],[-170.31,68.49],[-165.96,65.93],[-165.77,66.31],[-162.15,64.15],[-159.99,67.85],[-159.69,67.67],[-157.54,71.32],[-157.34,71.66],[-157.9,72],[-155.85,75.36],[-155.42,75.07],[-155.22,75.41],[-153.1,79.02],[-148.99,76.56],[-148.47,76.23],[-146.2,80.04],[-143.9,83.92],[-148.43,86.72],[-146.12,90.6],[-146.7,90.97],[-144.69,94.37],[-144.14,94],[-141.9,97.81],[-141.74,97.69],[-140.28,100.15],[-139.37,101.67],[-143.4,104.02],[-143.21,104.28],[-147.49,106.94],[-150.18,108.52],[-154.55,111.13],[-154.68,110.9]],holes:[[[-153.46,100.43],[-151.86,99.56],[-152.25,98.85],[-151.31,98.32],[-153.25,94.86],[-154.4,95.52],[-156.7,91.48],[-154.02,89.94],[-158.51,82.11],[-161.21,83.81],[-163.61,79.97],[-162.45,79.24],[-164.56,75.84],[-165.51,76.43],[-166.08,75.51],[-168.87,77.26],[-168.4,78.01],[-169.32,78.57],[-167.18,82.08],[-166.24,81.51],[-156.96,97.01],[-157.94,97.59],[-156.27,100.49],[-155.9,101.12],[-154.97,100.58],[-154.67,101.1]]],passage:null},{id:"6266601UF1366N_part2",floors:2,ring:[[-189.36,-3.46],[-191.51,-6.98],[-191.16,-7.2],[-190.91,-7.34],[-190.93,-7.38],[-193.38,-11.25],[-189.39,-13.6],[-185.85,-15.68],[-185.54,-15.87],[-184.95,-14.86],[-181.6,-16.83],[-182.25,-17.86],[-178.25,-20.26],[-178.05,-19.91],[-170.43,-24.51],[-170.61,-24.84],[-166.94,-27.03],[-166.66,-27.2],[-166.22,-26.48],[-162.72,-28.49],[-163.3,-29.51],[-159.52,-31.76],[-159.28,-31.91],[-158.98,-31.49],[-155.61,-33.56],[-153.42,-29.85],[-152.94,-30.13],[-150.42,-25.89],[-151.47,-25.27],[-157.64,-21.46],[-158.58,-20.91],[-159.15,-21.88],[-162.28,-19.98],[-161.56,-18.84],[-177.15,-9.48],[-177.9,-10.68],[-181.14,-8.66],[-180.54,-7.69],[-181.42,-7.15],[-188.81,-2.56]],holes:[],passage:null},{id:"6266601UF1366N_part3",floors:2,ring:[[-186.66,.96],[-188.11,1.67],[-188.37,1.36],[-190.72,-2.57],[-189.36,-3.46],[-188.81,-2.56],[-181.42,-7.15],[-179.65,-4.28],[-187.03,.33]],holes:[],passage:"North row alley"},{id:"6266601UF1366N_part4",floors:2,ring:[[-186.66,.96],[-187.03,.33],[-179.65,-4.28],[-178.91,-4.72],[-178.31,-3.69],[-177.26,-4.32],[-174.93,-5.74],[-175.7,-6.94],[-171.78,-9.41],[-170.03,-6.58],[-162.59,-11.25],[-164.24,-13.89],[-160.17,-16.47],[-159.46,-15.32],[-156.19,-17.25],[-156.69,-18.12],[-155.95,-18.55],[-149.78,-22.53],[-148.82,-23.06],[-146.22,-18.65],[-146.49,-18.5],[-144.41,-14.89],[-144.33,-14.77],[-147.95,-12.66],[-147.77,-12.34],[-151.9,-10.02],[-152.26,-10.71],[-155.54,-8.87],[-155.04,-8.02],[-155.13,-7.97],[-155.35,-7.84],[-159.14,-5.68],[-156.41,-1.14],[-164.15,3.54],[-166.83,-.9],[-170.69,1.45],[-171.27,.53],[-174.66,2.51],[-174.06,3.53],[-181.78,8.14],[-184.11,4.2],[-184.52,4.45],[-185.96,2.1]],holes:[],passage:null},{id:"6266801UF1366N_part1",floors:2,ring:[[-109.77,18.16],[-115.65,21.81],[-118.45,17.28],[-118.05,17.03],[-118.8,15.74],[-116.24,14.23],[-119.57,8.82],[-122.15,10.28],[-122.83,9.1],[-123.1,9.26],[-125.79,4.63],[-120.04,1.16],[-118.33,3.98],[-115.31,2.25],[-113.74,4.95],[-112,7.91],[-110.35,10.73],[-108.59,13.73],[-111.42,15.42]],holes:[],passage:null},{id:"6266801UF1366N_part4",floors:1,ring:[[-120.04,1.16],[-120.71,-0],[-123.41,-4.64],[-118.61,-7.46],[-117.52,-5.54],[-118.26,-5.1],[-117.68,-4.09],[-118.72,-3.52],[-117.11,-.6],[-118.01,-.06]],holes:[],passage:null},{id:"6266801UF1366N_part8",floors:2,ring:[[-117.11,-.6],[-118.72,-3.52],[-117.68,-4.09],[-118.26,-5.1],[-117.52,-5.54],[-116.34,-6.26],[-115.81,-5.35],[-110.35,-8.61],[-110.9,-9.53],[-109.77,-10.21],[-108.86,-10.75],[-108.39,-9.82],[-107.19,-10.44],[-106.11,-8.53],[-105.56,-7.56],[-103.94,-4.71],[-106.78,-2.97],[-109.64,-1.21],[-111.3,-.2],[-112.44,.49],[-115.31,2.25],[-116.79,-.09]],holes:[],passage:null},{id:"6365201UF1366N_part11",floors:1,ring:[[-100.88,27.36],[-99.21,30.13],[-100.14,30.71],[-104.94,33.69],[-103.23,36.46],[-106.83,38.77],[-110.34,32.99]],holes:[],passage:null}],Vl=[[-173.33,21.27],[-173.21,21.49],[-173.1,21.69],[-172.99,21.88],[-172.89,22.06],[-172.8,22.23],[-172.74,22.41],[-172.71,22.58],[-172.7,22.75],[-172.74,22.93],[-172.79,23.13],[-172.86,23.35],[-172.96,23.6],[-173.08,23.87],[-173.25,24.13],[-173.48,24.36],[-173.76,24.58],[-174.09,24.79],[-174.4,24.95],[-174.68,25.07],[-174.94,25.15],[-175.17,25.19],[-175.42,25.19],[-175.67,25.14],[-175.94,25.04],[-176.21,24.91],[-176.45,24.77],[-176.65,24.62],[-176.81,24.48],[-176.93,24.33],[-177.02,24.17],[-177.09,23.99],[-177.14,23.81],[-177.15,23.6],[-177.17,23.41],[-177.18,23.21],[-177.19,23.02],[-177.19,22.83],[-177.2,22.69],[-177.2,22.6],[-177.2,22.55],[-177.29,22.55],[-177.46,22.54],[-177.72,22.53],[-178.07,22.52],[-178.34,22.51],[-178.51,22.5],[-178.6,22.5],[-178.61,22.64],[-178.62,22.92],[-178.65,23.33],[-178.68,23.89],[-178.79,24.33],[-178.97,24.66],[-179.23,24.88],[-179.57,24.98],[-179.91,25.03],[-180.27,25.03],[-180.64,24.98],[-181.01,24.87],[-181.35,24.73],[-181.64,24.54],[-181.88,24.32],[-182.08,24.07],[-182.24,23.81],[-182.36,23.55],[-182.44,23.29],[-182.48,23.04],[-182.5,22.78],[-182.49,22.51],[-182.46,22.24],[-182.4,21.98],[-182.29,21.68],[-182.11,21.37],[-181.88,21.03],[-181.58,20.66],[-181.31,20.34],[-181.07,20.07],[-180.85,19.83],[-180.67,19.64],[-180.51,19.47],[-180.4,19.31],[-180.33,19.18],[-180.29,19.06],[-180.27,18.94],[-180.27,18.8],[-180.27,18.65],[-180.3,18.48],[-180.31,18.35],[-180.33,18.24],[-180.34,18.15],[-180.34,18.09],[-180.25,18],[-180.07,17.89],[-179.8,17.74],[-179.44,17.57],[-179.14,17.47],[-178.9,17.43],[-178.74,17.47],[-178.63,17.58],[-178.52,17.67],[-178.41,17.73],[-178.28,17.78],[-178.15,17.8],[-178.03,17.81],[-177.92,17.81],[-177.81,17.78],[-177.72,17.75],[-177.65,17.69],[-177.6,17.62],[-177.56,17.54],[-177.53,17.44],[-177.49,17.31],[-177.42,17.15],[-177.33,16.96],[-177.22,16.75],[-177.11,16.55],[-176.99,16.37],[-176.88,16.22],[-176.77,16.08],[-176.64,15.95],[-176.5,15.82],[-176.34,15.7],[-176.16,15.57],[-175.98,15.46],[-175.79,15.37],[-175.6,15.28],[-175.39,15.21],[-175.18,15.16],[-174.97,15.14],[-174.74,15.14],[-174.51,15.18],[-174.29,15.22],[-174.08,15.27],[-173.88,15.33],[-173.69,15.41],[-173.52,15.48],[-173.38,15.56],[-173.25,15.64],[-173.14,15.71],[-173.03,15.78],[-172.9,15.83],[-172.77,15.88],[-172.63,15.9],[-172.52,15.95],[-172.43,16],[-172.38,16.06],[-172.34,16.14],[-172.32,16.21],[-172.31,16.29],[-172.3,16.36],[-172.31,16.44],[-172.31,16.49],[-172.31,16.53],[-172.31,16.55],[-172.34,16.58],[-172.39,16.63],[-172.48,16.72],[-172.59,16.83],[-172.68,16.92],[-172.73,16.97],[-172.76,17],[-172.87,17.2],[-173.09,17.59],[-173.43,18.17],[-173.87,18.96],[-174.21,19.54],[-174.43,19.93],[-174.54,20.13],[-174.53,20.14],[-174.52,20.17],[-174.5,20.2],[-174.46,20.25],[-174.4,20.3],[-174.31,20.35],[-174.19,20.4],[-174.03,20.45],[-173.9,20.51],[-173.78,20.59],[-173.69,20.68],[-173.62,20.79],[-173.53,20.92],[-173.44,21.08]],Ul=[[-176.54,13.03],[-176.36,12.97],[-176.17,12.92],[-175.98,12.88],[-175.79,12.84],[-175.6,12.82],[-175.4,12.8],[-175.21,12.79],[-175.01,12.79],[-174.81,12.8],[-174.61,12.81],[-174.42,12.83],[-174.22,12.86],[-174.03,12.9],[-173.83,12.95],[-173.64,13],[-173.45,13.05],[-173.26,13.12],[-173.07,13.18],[-172.88,13.26],[-172.69,13.33],[-172.5,13.41],[-172.31,13.5],[-172.13,13.58],[-171.94,13.68],[-171.76,13.78],[-171.58,13.88],[-171.41,13.99],[-171.24,14.11],[-171.07,14.24],[-170.92,14.38],[-170.77,14.53],[-170.63,14.69],[-170.51,14.85],[-170.39,15.03],[-170.29,15.21],[-170.2,15.4],[-170.12,15.6],[-170.06,15.8],[-170.01,16],[-169.98,16.21],[-169.95,16.43],[-169.94,16.64],[-169.95,16.86],[-169.97,17.08],[-170,17.3],[-170.05,17.51],[-170.1,17.73],[-170.16,17.93],[-170.23,18.14],[-170.29,18.33],[-170.36,18.52],[-170.41,18.7],[-170.46,18.88],[-170.5,19.05],[-170.52,19.21],[-170.55,19.38],[-170.56,19.54],[-170.56,19.69],[-170.56,19.85],[-170.55,20.01],[-170.53,20.16],[-170.51,20.32],[-170.49,20.48],[-170.46,20.65],[-170.43,20.81],[-170.4,20.98],[-170.38,21.15],[-170.35,21.32],[-170.33,21.5],[-170.32,21.67],[-170.31,21.85],[-170.31,22.03],[-170.31,22.21],[-170.33,22.39],[-170.35,22.57],[-170.38,22.75],[-170.41,22.93],[-170.46,23.11],[-170.51,23.28],[-170.57,23.45],[-170.64,23.63],[-170.71,23.79],[-170.79,23.96],[-170.88,24.12],[-170.97,24.28],[-171.07,24.44],[-171.18,24.59],[-171.29,24.73],[-171.41,24.88],[-171.53,25.02],[-171.66,25.15],[-171.8,25.28],[-171.94,25.4],[-172.08,25.52],[-172.23,25.63],[-172.38,25.73],[-172.54,25.83],[-172.7,25.92],[-172.86,26.01],[-173.03,26.09],[-173.2,26.17],[-173.37,26.24],[-173.54,26.3],[-173.71,26.36],[-173.89,26.41],[-174.07,26.45],[-174.25,26.49],[-174.43,26.51],[-174.61,26.53],[-174.79,26.54],[-174.97,26.54],[-175.16,26.53],[-175.34,26.51],[-175.52,26.49],[-175.69,26.45],[-175.87,26.41],[-176.04,26.36],[-176.21,26.31],[-176.38,26.26],[-176.54,26.2],[-176.7,26.15],[-176.86,26.1],[-177.02,26.05],[-177.17,26.01],[-177.33,25.98],[-177.48,25.95],[-177.64,25.94],[-177.8,25.93],[-177.96,25.93],[-178.13,25.94],[-178.31,25.96],[-178.49,25.99],[-178.67,26.02],[-178.87,26.06],[-179.07,26.1],[-179.27,26.14],[-179.48,26.17],[-179.7,26.2],[-179.91,26.21],[-180.13,26.22],[-180.35,26.21],[-180.56,26.19],[-180.77,26.16],[-180.98,26.12],[-181.19,26.07],[-181.4,26],[-181.59,25.92],[-181.79,25.83],[-181.98,25.73],[-182.16,25.62],[-182.33,25.5],[-182.5,25.37],[-182.65,25.23],[-182.8,25.08],[-182.94,24.92],[-183.07,24.75],[-183.19,24.58],[-183.3,24.39],[-183.4,24.21],[-183.49,24.02],[-183.56,23.82],[-183.63,23.62],[-183.68,23.41],[-183.73,23.21],[-183.76,23],[-183.78,22.78],[-183.79,22.57],[-183.78,22.36],[-183.77,22.15],[-183.74,21.94],[-183.71,21.73],[-183.66,21.52],[-183.6,21.31],[-183.53,21.11],[-183.46,20.92],[-183.38,20.73],[-183.29,20.54],[-183.21,20.36],[-183.12,20.18],[-183.03,20.01],[-182.94,19.84],[-182.86,19.68],[-182.78,19.52],[-182.7,19.36],[-182.63,19.2],[-182.57,19.05],[-182.51,18.9],[-182.45,18.75],[-182.4,18.6],[-182.35,18.45],[-182.31,18.3],[-182.27,18.15],[-182.22,17.99],[-182.18,17.84],[-182.14,17.69],[-182.09,17.54],[-182.04,17.39],[-181.98,17.24],[-181.92,17.09],[-181.85,16.94],[-181.78,16.8],[-181.7,16.66],[-181.61,16.53],[-181.51,16.4],[-181.41,16.27],[-181.3,16.15],[-181.19,16.03],[-181.08,15.92],[-180.96,15.82],[-180.83,15.71],[-180.71,15.62],[-180.58,15.52],[-180.45,15.43],[-180.32,15.34],[-180.19,15.26],[-180.05,15.17],[-179.92,15.09],[-179.79,15.01],[-179.65,14.93],[-179.52,14.85],[-179.39,14.76],[-179.26,14.68],[-179.13,14.59],[-178.99,14.5],[-178.86,14.41],[-178.73,14.32],[-178.59,14.22],[-178.46,14.12],[-178.32,14.02],[-178.17,13.92],[-178.03,13.82],[-177.88,13.71],[-177.73,13.61],[-177.57,13.52],[-177.41,13.42],[-177.24,13.33],[-177.07,13.25],[-176.9,13.17],[-176.72,13.1]],Hl=[[-126.24,92.48],[-126.1,92.6],[-125.98,92.71],[-125.89,92.8],[-125.83,92.88],[-125.78,92.93],[-125.74,92.99],[-125.7,93.05],[-125.66,93.11],[-125.62,93.16],[-125.58,93.22],[-125.55,93.28],[-125.52,93.35],[-125.5,93.41],[-125.47,93.48],[-125.45,93.55],[-125.43,93.62],[-125.4,93.69],[-125.38,93.75],[-125.37,93.82],[-125.35,93.89],[-125.34,93.97],[-125.34,94.03],[-125.33,94.1],[-125.33,94.17],[-125.33,94.24],[-125.33,94.32],[-125.34,94.39],[-125.34,94.46],[-125.35,94.53],[-125.36,94.6],[-125.38,94.67],[-125.39,94.74],[-125.42,94.81],[-125.44,94.88],[-125.46,94.94],[-125.49,95.01],[-125.51,95.07],[-125.54,95.14],[-125.57,95.2],[-125.61,95.26],[-125.64,95.32],[-125.68,95.38],[-125.72,95.44],[-125.76,95.49],[-125.81,95.55],[-125.86,95.6],[-125.91,95.66],[-125.97,95.72],[-126.04,95.78],[-126.11,95.84],[-126.18,95.89],[-126.25,95.94],[-126.31,95.98],[-126.39,96.02],[-126.46,96.06],[-126.54,96.1],[-126.62,96.14],[-126.7,96.17],[-126.78,96.2],[-126.87,96.23],[-126.95,96.25],[-127.04,96.27],[-127.12,96.29],[-127.2,96.3],[-127.29,96.31],[-127.37,96.31],[-127.45,96.31],[-127.54,96.31],[-127.63,96.31],[-127.72,96.3],[-127.8,96.29],[-127.89,96.28],[-127.98,96.26],[-128.06,96.24],[-128.15,96.22],[-128.23,96.19],[-128.31,96.17],[-128.39,96.13],[-128.47,96.09],[-128.54,96.05],[-128.62,96.01],[-128.69,95.96],[-128.76,95.91],[-128.83,95.86],[-128.9,95.81],[-128.96,95.75],[-129.03,95.69],[-129.09,95.63],[-129.14,95.57],[-129.21,95.47],[-129.28,95.35],[-129.36,95.21],[-129.45,95.03],[-129.52,94.85],[-129.57,94.66],[-129.61,94.45],[-129.64,94.25],[-129.65,94.07],[-129.67,93.93],[-129.68,93.83],[-129.68,93.76],[-129.79,93.69],[-130.01,93.61],[-130.32,93.53],[-130.75,93.43],[-131.07,93.37],[-131.31,93.33],[-131.45,93.31],[-131.49,93.31],[-131.54,93.32],[-131.58,93.33],[-131.62,93.34],[-131.67,93.34],[-131.71,93.35],[-131.75,93.37],[-131.79,93.38],[-131.84,93.39],[-131.88,93.4],[-131.92,93.41],[-131.96,93.42],[-132,93.43],[-132.04,93.45],[-132.08,93.46],[-132.12,93.48],[-132.16,93.5],[-132.2,93.52],[-132.24,93.54],[-132.28,93.56],[-132.32,93.57],[-132.36,93.59],[-132.4,93.61],[-132.43,93.64],[-132.47,93.66],[-132.5,93.69],[-132.54,93.71],[-132.57,93.74],[-132.61,93.77],[-132.64,93.8],[-132.68,93.82],[-132.71,93.85],[-132.74,93.88],[-132.77,93.91],[-132.8,93.94],[-132.83,93.97],[-132.87,94],[-132.89,94.03],[-132.92,94.06],[-132.95,94.09],[-132.97,94.13],[-133,94.17],[-133.04,94.21],[-133.09,94.25],[-133.14,94.29],[-133.21,94.31],[-133.29,94.31],[-133.38,94.29],[-133.5,94.24],[-133.59,94.19],[-133.68,94.13],[-133.75,94.08],[-133.82,94.01],[-133.88,93.95],[-133.93,93.89],[-133.99,93.82],[-134.03,93.75],[-134.08,93.68],[-134.13,93.61],[-134.18,93.53],[-134.22,93.46],[-134.26,93.38],[-134.31,93.3],[-134.34,93.22],[-134.38,93.14],[-134.41,93.06],[-134.44,92.98],[-134.46,92.89],[-134.48,92.81],[-134.5,92.72],[-134.52,92.64],[-134.53,92.55],[-134.55,92.47],[-134.56,92.38],[-134.57,92.3],[-134.57,92.21],[-134.58,92.12],[-134.58,92.03],[-134.57,91.95],[-134.57,91.86],[-134.56,91.78],[-134.55,91.69],[-134.54,91.61],[-134.52,91.52],[-134.5,91.44],[-134.48,91.35],[-134.45,91.27],[-134.43,91.18],[-134.4,91.1],[-134.37,91.01],[-134.34,90.93],[-134.3,90.85],[-134.27,90.78],[-134.23,90.7],[-134.19,90.63],[-134.14,90.56],[-134.1,90.5],[-134.05,90.43],[-134,90.37],[-133.96,90.31],[-133.91,90.24],[-133.85,90.18],[-133.8,90.12],[-133.74,90.07],[-133.69,90.01],[-133.63,89.96],[-133.57,89.91],[-133.51,89.86],[-133.44,89.82],[-133.38,89.77],[-133.31,89.73],[-133.24,89.69],[-133.17,89.64],[-133.1,89.6],[-133.03,89.57],[-132.96,89.53],[-132.88,89.5],[-132.81,89.48],[-132.73,89.45],[-132.66,89.42],[-132.59,89.4],[-132.51,89.37],[-132.44,89.35],[-132.36,89.33],[-132.29,89.32],[-132.21,89.3],[-132.13,89.29],[-132.05,89.28],[-131.97,89.28],[-131.89,89.27],[-131.81,89.27],[-131.73,89.27],[-131.65,89.28],[-131.57,89.28],[-131.49,89.29],[-131.41,89.3],[-131.33,89.31],[-131.22,89.31],[-131.09,89.3],[-130.92,89.28],[-130.73,89.25],[-130.56,89.21],[-130.42,89.16],[-130.31,89.09],[-130.22,89],[-130.14,88.91],[-130.08,88.8],[-130.03,88.69],[-129.99,88.55],[-129.95,88.41],[-129.9,88.24],[-129.85,88.06],[-129.78,87.87],[-129.71,87.7],[-129.63,87.56],[-129.54,87.45],[-129.45,87.38],[-129.35,87.32],[-129.25,87.29],[-129.15,87.28],[-129.04,87.28],[-128.92,87.31],[-128.77,87.34],[-128.6,87.39],[-128.4,87.45],[-128.19,87.49],[-127.98,87.52],[-127.74,87.52],[-127.5,87.51],[-127.16,87.49],[-126.75,87.46],[-126.24,87.43],[-125.64,87.38],[-125.17,87.35],[-124.83,87.34],[-124.62,87.33],[-124.53,87.34],[-124.44,87.35],[-124.36,87.36],[-124.27,87.38],[-124.18,87.4],[-124.09,87.42],[-124.01,87.45],[-123.92,87.48],[-123.84,87.52],[-123.75,87.56],[-123.67,87.6],[-123.59,87.64],[-123.52,87.69],[-123.44,87.74],[-123.37,87.79],[-123.3,87.85],[-123.23,87.9],[-123.17,87.96],[-123.1,88.03],[-123.04,88.09],[-122.98,88.16],[-122.92,88.23],[-122.87,88.3],[-122.81,88.38],[-122.76,88.45],[-122.72,88.53],[-122.68,88.61],[-122.64,88.69],[-122.61,88.78],[-122.58,88.86],[-122.55,88.95],[-122.52,89.04],[-122.5,89.13],[-122.48,89.22],[-122.46,89.31],[-122.45,89.4],[-122.44,89.49],[-122.44,89.57],[-122.43,89.66],[-122.43,89.75],[-122.44,89.84],[-122.46,89.96],[-122.51,90.1],[-122.59,90.28],[-122.69,90.49],[-122.79,90.67],[-122.91,90.84],[-123.02,90.98],[-123.14,91.1],[-123.24,91.2],[-123.32,91.27],[-123.38,91.32],[-123.42,91.34],[-123.46,91.37],[-123.5,91.39],[-123.54,91.41],[-123.59,91.44],[-123.63,91.46],[-123.67,91.48],[-123.71,91.5],[-123.76,91.51],[-123.8,91.53],[-123.84,91.55],[-123.89,91.56],[-123.93,91.58],[-123.98,91.59],[-124.02,91.6],[-124.07,91.61],[-124.12,91.62],[-124.17,91.63],[-124.21,91.64],[-124.26,91.64],[-124.31,91.65],[-124.36,91.65],[-124.4,91.65],[-124.45,91.65],[-124.49,91.66],[-124.54,91.66],[-124.58,91.66],[-124.63,91.66],[-124.68,91.65],[-124.73,91.65],[-124.77,91.65],[-124.82,91.64],[-124.87,91.64],[-124.92,91.63],[-124.96,91.62],[-125.01,91.61],[-125.05,91.6],[-125.1,91.59],[-125.14,91.57],[-125.18,91.55],[-125.23,91.54],[-125.29,91.51],[-125.37,91.46],[-125.47,91.41],[-125.58,91.34],[-125.72,91.36],[-125.86,91.45],[-126.02,91.63],[-126.19,91.9],[-126.29,92.12],[-126.3,92.32]],qc=[[-128.57,85.48],[-128.4,85.47],[-128.23,85.47],[-128.06,85.47],[-127.89,85.47],[-127.72,85.47],[-127.55,85.47],[-127.37,85.47],[-127.19,85.46],[-127.01,85.46],[-126.83,85.45],[-126.64,85.44],[-126.45,85.43],[-126.26,85.42],[-126.06,85.41],[-125.86,85.39],[-125.65,85.38],[-125.44,85.38],[-125.22,85.38],[-125,85.38],[-124.78,85.39],[-124.56,85.41],[-124.34,85.44],[-124.12,85.48],[-123.9,85.52],[-123.69,85.58],[-123.47,85.66],[-123.27,85.74],[-123.06,85.83],[-122.86,85.94],[-122.67,86.05],[-122.49,86.18],[-122.31,86.31],[-122.14,86.46],[-121.97,86.61],[-121.82,86.77],[-121.67,86.94],[-121.54,87.12],[-121.41,87.3],[-121.3,87.49],[-121.19,87.69],[-121.09,87.89],[-121.01,88.1],[-120.94,88.31],[-120.88,88.53],[-120.83,88.75],[-120.8,88.97],[-120.78,89.19],[-120.77,89.42],[-120.78,89.64],[-120.8,89.87],[-120.83,90.1],[-120.88,90.32],[-120.95,90.54],[-121.03,90.76],[-121.12,90.97],[-121.22,91.18],[-121.33,91.38],[-121.46,91.58],[-121.59,91.77],[-121.73,91.95],[-121.87,92.13],[-122.02,92.3],[-122.17,92.46],[-122.31,92.61],[-122.45,92.76],[-122.59,92.9],[-122.71,93.04],[-122.82,93.17],[-122.92,93.31],[-123.01,93.44],[-123.1,93.57],[-123.17,93.71],[-123.24,93.84],[-123.29,93.98],[-123.35,94.12],[-123.4,94.26],[-123.44,94.4],[-123.49,94.54],[-123.53,94.69],[-123.57,94.84],[-123.62,94.99],[-123.67,95.14],[-123.72,95.29],[-123.78,95.44],[-123.84,95.58],[-123.91,95.73],[-123.98,95.87],[-124.06,96.01],[-124.15,96.15],[-124.24,96.28],[-124.34,96.41],[-124.45,96.54],[-124.56,96.66],[-124.67,96.77],[-124.79,96.88],[-124.92,96.99],[-125.04,97.09],[-125.18,97.18],[-125.31,97.27],[-125.45,97.35],[-125.6,97.43],[-125.75,97.5],[-125.89,97.57],[-126.05,97.62],[-126.2,97.68],[-126.36,97.72],[-126.52,97.76],[-126.67,97.79],[-126.83,97.82],[-127,97.84],[-127.16,97.85],[-127.32,97.85],[-127.48,97.85],[-127.64,97.84],[-127.8,97.82],[-127.96,97.8],[-128.11,97.77],[-128.27,97.73],[-128.42,97.69],[-128.57,97.63],[-128.72,97.58],[-128.86,97.51],[-129,97.45],[-129.14,97.37],[-129.27,97.29],[-129.4,97.2],[-129.53,97.11],[-129.65,97.02],[-129.76,96.92],[-129.87,96.82],[-129.98,96.71],[-130.08,96.6],[-130.18,96.5],[-130.28,96.39],[-130.37,96.29],[-130.46,96.18],[-130.54,96.09],[-130.63,95.99],[-130.72,95.9],[-130.8,95.82],[-130.89,95.74],[-130.98,95.67],[-131.08,95.6],[-131.18,95.54],[-131.28,95.48],[-131.39,95.44],[-131.51,95.4],[-131.65,95.37],[-131.79,95.35],[-131.96,95.34],[-132.14,95.34],[-132.35,95.36],[-132.58,95.38],[-132.83,95.4],[-133.07,95.41],[-133.31,95.4],[-133.54,95.37],[-133.76,95.32],[-133.96,95.25],[-134.15,95.17],[-134.33,95.08],[-134.5,94.97],[-134.66,94.85],[-134.81,94.73],[-134.95,94.59],[-135.08,94.45],[-135.2,94.3],[-135.31,94.14],[-135.42,93.98],[-135.52,93.81],[-135.61,93.64],[-135.69,93.47],[-135.76,93.28],[-135.82,93.1],[-135.88,92.91],[-135.92,92.73],[-135.96,92.53],[-135.99,92.34],[-136,92.15],[-136.01,91.95],[-136.01,91.76],[-136,91.56],[-135.98,91.37],[-135.96,91.18],[-135.92,90.99],[-135.87,90.8],[-135.82,90.61],[-135.76,90.43],[-135.68,90.25],[-135.61,90.07],[-135.52,89.89],[-135.43,89.73],[-135.32,89.56],[-135.22,89.4],[-135.1,89.25],[-134.98,89.1],[-134.85,88.96],[-134.71,88.82],[-134.57,88.69],[-134.43,88.57],[-134.28,88.45],[-134.13,88.35],[-133.97,88.24],[-133.81,88.15],[-133.65,88.06],[-133.48,87.97],[-133.32,87.9],[-133.16,87.82],[-133,87.75],[-132.84,87.68],[-132.69,87.62],[-132.54,87.55],[-132.39,87.48],[-132.25,87.41],[-132.11,87.34],[-131.98,87.26],[-131.85,87.18],[-131.73,87.09],[-131.61,87],[-131.49,86.9],[-131.37,86.8],[-131.25,86.7],[-131.13,86.59],[-131.01,86.48],[-130.88,86.37],[-130.76,86.26],[-130.62,86.16],[-130.49,86.06],[-130.35,85.96],[-130.2,85.88],[-130.05,85.8],[-129.9,85.73],[-129.74,85.67],[-129.58,85.62],[-129.41,85.57],[-129.25,85.54],[-129.08,85.51],[-128.91,85.5],[-128.74,85.48]],Ol=Vl;function cr(e){const[o,t,s,n]=Ac(e);return(a,c,i=0)=>{if(a<o-i||a>s+i||c<t-i||c>n+i)return!1;if(_e(a,c,e))return!0;if(i>0){for(let f=0,d=e.length-1;f<e.length;d=f++)if(Pc(a,c,...e[d],...e[f])<i)return!0}return!1}}function Jr(e){const o=e.water,t=k1.area(o.map(([n,a])=>new We(n,a)));if(!Number.isFinite(t)||!t||o.some(([n,a],c)=>{const[i,f]=o[(c+1)%o.length],[d,p]=o[(c+2)%o.length];return i===n&&f===a||d===n&&p===a}))throw Error("Invalid water outline: "+e.id);const s=t<0?[...o].reverse():o;return{...e,water:s,wet:cr(s),apron:cr(e.deck)}}const Ma=Jr({id:"north",centre:[-176.66,20.09],water:Ol,deck:Ul,depths:[1.78,.9],ladders:[[[-178.11,23.3],[-177.61,23.28],[-177.88,22.37]],[[-172.45,17.46],[-172,17.43],[-172.72,16.35]]],steps:{start:[-179.26,17.59],forward:[.44,.898]},rings:[[-181.36,16],[-170.94,16.86],[-178.35,24.68]]}),Sa=Jr({id:"middle",centre:[-128.57,91.95],water:Hl,deck:qc,depths:[1.78,.9],ladders:[[[-134.86,92.71],[-134.94,92.21],[-134.17,92.55]]],steps:{start:[-125.17,87.38],forward:[.25,.968],bend:[-124.56,89.45]},showers:[[-121.7,90.21],[-121.7,90.59]],drains:[[-136.5,93]],covers:[[-135.1,93.7]],rings:[[-121.37,89.15],[-135.77,95.35]]}),$l=Ma.wet,Yl=Sa.wet;function rc(e,o){return Ma.apron(e,o)||Sa.apron(e,o)}function Qr(e){function o(s,n){e.beginPath();for(const[a,c]of s)e.lineTo(a,c);e.closePath(),e.fillStyle=n,e.fill()}function t(s,n){e.strokeStyle=n,e.lineWidth=s,e.stroke()}return{draw:o,edge:t}}function Xl(e,{deck:o,water:t}){e.save();const{draw:s,edge:n}=Qr(e);s(o,"#00ff00"),n(.08,"rgba(0,255,115,0.29)"),s(t,"#ffff00"),n(.055,"#00ff00"),e.globalCompositeOperation="lighter";for(let a=0;a<8;a++)n(.72+a*.03,"#00000e");e.restore()}let La;const ti=`
uniform sampler2D uPoolPlan;
vec3 readPool(vec2 p, bool middle) {
  vec2 local = (p - (middle ? vec2(-141.0,80.0) : vec2(-189.0,8.0))) / 24.0;
  if (max(abs(local.x-0.5),abs(local.y-0.5)) >= 0.5) return vec3(0.0);
  return texture2D(uPoolPlan,vec2(local.x*0.5+(middle ? 0.5 : 0.0),local.y)).rgb;
}
`;function ei(){if(La)return La;const e=document.createElement("canvas");e.width=2048,e.height=1024;const o=e.getContext("2d");o.fillStyle="black",o.fillRect(0,0,2048,1024);const t=1024/24,{draw:s,edge:n}=Qr(o);for(const[c,i,f,d]of[[0,-189,8,Ma],[1024,-141,80,Sa]]){if(o.save(),o.beginPath(),o.rect(c,0,1024,1024),o.clip(),o.setTransform(t,0,0,t,c-i*t,-f*t),o.lineJoin="round",!c){const p=Bc.surfaces.find(m=>m.id==="north-pool-lawn");s(p.outline,"#004000");for(const m of Bc.surfaces)if(m.finish==="crazy-paving"&&m.id!=="north-pool-patio-front-paving"){m.outline&&s(m.outline,"#400000");for(const h of m.lines??[]){o.beginPath();for(const[r,u]of h)o.lineTo(r,u);n(m.width,"#400000")}}}Xl(o,d),o.restore()}const a=new P1(e);return a.flipY=!1,a.generateMipmaps=!1,a.minFilter=w1,La=a,a}const[ja,rr]=to.gateway.points,r1=Jt(to.lane.from,[to.lane.to[0]-to.lane.from[0],to.lane.to[1]-to.lane.from[1]]),v1=Jt(ja,[rr[0]-ja[0],rr[1]-ja[1]]),oi=-Pt(v1,r1.ox,r1.oz)[1]/(v1.cx*r1.ax+v1.cz*r1.az),Fe=Jt(n0(r1,oi,0),[v1.cx,v1.cz]),Ht=Jt(co.foot,[co.toward[0]-co.foot[0],co.toward[1]-co.foot[1]]),Qt=.6,ao=co.end,ho=co.risers,{foot:Ba,toward:ir}=ls.steps,I1=Jt(Ba,[ir[0]-Ba[0],ir[1]-Ba[1]]),Be=Jt(un.axis.origin,un.axis.along),ca={id:"elena-south",name:"Calle Elena (south)",pts:Rr.find(e=>e.id==="elena-south").points,hw:.75,front:1.37,walk:[0,99],kind:1},Go=Jt(ae.foot,[ae.toward[0]-ae.foot[0],ae.toward[1]-ae.foot[1]]),si=Nl(I1,Go),Gc=15.8,Un=[-154.45,99.4],ra=n0(Go,Gc,0),Ae=Jt(Un,[ra[0]-Un[0],ra[1]-Un[1]]),yo=Math.hypot(ra[0]-Un[0],ra[1]-Un[1]),ni={id:"eva-west",name:"Calle Eva",pts:[ca.pts[ca.pts.length-1],ae.foot,n0(Go,3.45,0)],hw:1,front:1.8,walk:[0,99],kind:1},ai={id:"miguel-inner",name:"Calle Miguel inner walk",pts:[[-168.53,75.51],[-163.6,83.7],Un],hw:.85,front:2.3,walk:[0,99],kind:2},Lo=[{id:"pool-link",name:"North pool path",pts:[[-168.6,19.7],[-164.75,18.93]],hw:.8,front:2.2,walk:[0,99],kind:1},{id:"elena-north",name:"Calle Elena",pts:[to.lane.from,to.lane.to],hw:.75,front:2,walk:[0,99],kind:1},{id:"cervantes",name:"Calle Miguel de Cervantes",pts:[[-133,45.55],[-142.06,50.89],[-154.127,58.085],[-158.44,60.66],[-162.75,63.22],[-186.03,77.1],[-192,80.7]],hw:.75,front:1.9,walk:[7.5,54.5],kind:1},ca,ai,ni],St=Jt(Qe.frame.origin,Qe.frame.along),Eo=Qe.frame.length,Ct=Qe.frame.halfWidth,yt=Qe.level.rise,Ms=yt+2.65,ts=.087,S1=.94,mn=.94,$n=Qe.doors.map(e=>{const o=Math.max(e.along,Qe.level.rampLength+mn+.26+e.width/2),t=e.width/2+.26+mn/2;return{...e,along:o,bays:[o-t,o+t]}});function ic(e,o,t=0){return Math.abs(o)<=Ct+S1-t&&$n.some(s=>s.side*o>0&&s.bays.some(n=>Math.abs(n-e)<mn/2-t))}const R1=e1.points.map(([e,o])=>Pt(St,e,o)),Te={a0:Eo,a1:(R1[0][0]+R1[1][0])/2,hw:Math.abs(R1[0][1]-R1[1][1])/2},Zl={a0:-1.6},$e={a0:Te.a1,a1:Te.a1+5,hw:1.7,path:.95},Le=Jt([-170.75,68.45],[.3,.954]),Co=1.15,Mo=7.4,ve=1.45,Ho=Qt+2.85,lc=[-176.66,20.09],hc=[-128.57,91.95],Kl=-.16,Zt={x0:-185,x1:-168.3,z0:10.6,z1:29.4},lo=[{id:"walk-apron",f:St,a0:Zl.a0,a1:.02,c0:-Ct,c1:Ct,kind:1,y:0},{id:"walkway",f:St,a0:0,a1:Eo,c0:-Ct,c1:Ct,kind:2,y:yt},{id:"walk-court",f:St,a0:Te.a0,a1:Te.a1,c0:-Te.hw,c1:Te.hw,kind:2,y:yt},{id:"miguel",f:Le,a0:0,a1:Mo,c0:-ve,c1:ve,kind:2,y:Qt},{id:"junction",f:Jt([-145.08,52.69],[.5034,.864]),a0:-1.6,a1:1.6,c0:-1.6,c1:1.6,kind:1,y:0},{id:"walk-garden",f:St,a0:$e.a0,a1:$e.a1-.5,c0:-.95,c1:$e.path,kind:1,y:yt},{id:"miguel-return",f:Ae,a0:-.25,a1:yo,c0:-1.27,c1:1.27,kind:2,y:Qt}];function Jl(e,o){if(e<0)return 0;const{rampAcross:t,rampLength:s,risers:n}=Qe.level;return o>t[0]?Math.min(1,e/s)*yt:yt*n.filter(a=>e>=a).length/n.length}function Ql(e,o){return e<0?0:e>=ae.end?.5+(Qt-.5)*Math.min(1,(e-ae.end)/(Gc-ae.end)):o>=ae.across[0]&&o<=ae.across[1]?.5*ae.risers.filter(t=>e>=t).length/ae.risers.length:.5*e/ae.end}function ci(e,o){const t=N2(e,o);if(t!==void 0)return t;const s=P2(e,o);if(s!==void 0)return s;const n=$2(e,o);if(n!==void 0)return n;const a=Bl(e,o);if(a!==void 0)return a;const[c,i]=Pt(St,e,o);if(c>=0&&c<=Eo&&Math.abs(i)<=Ct)return Jl(c,i);if(ic(c,i))return yt+ts;if(c>Eo&&c<=Te.a1&&Math.abs(i)<=Te.hw||c>Te.a1&&c<=$e.a1+.3&&Math.abs(i)<=$e.hw+.3)return yt;const[f,d]=Pt(I1,e,o);if(f>=0&&f<=ls.steps.end&&Math.abs(d)<=ls.steps.width/2)return xs*ls.steps.risers.filter(v=>f>=v).length/ls.steps.count;const p=si.height(e,o);if(p!==void 0)return p;const[m,h]=Pt(Ht,e,o);if(m>0&&Math.abs(h)<2.2)return m>=ao?Qt:h>=co.across[0]?Qt*ho.filter(v=>m>=v).length/ho.length:Qt*m/ao;const[r,u]=Pt(Go,e,o);if(r>=0&&r<Gc+1.1&&Math.abs(u)<1.1)return Ql(r,u);const[l,w]=Pt(Ae,e,o);if(l>-.5&&l<=yo&&Math.abs(w)<1.4)return Qt;const[x,g]=Pt(Le,e,o);return x>-1&&x<Mo+1&&Math.abs(g)<2||Ns(ai,e,o).d<2?Qt:0}function Ns(e,o,t){let s={d:1/0,s:0,side:0},n=0;for(let a=0;a+1<e.pts.length;a++){const c=e.pts[a],i=e.pts[a+1],f=i[0]-c[0],d=i[1]-c[1],p=Math.hypot(f,d);let m=((o-c[0])*f+(t-c[1])*d)/(p*p);m=Math.max(0,Math.min(1,m));const h=c[0]+f*m,r=c[1]+d*m,u=Math.hypot(o-h,t-r);u<s.d&&(s={d:u,s:n+m*p,side:Math.sign(f*(t-c[1])-d*(o-c[0]))}),n+=p}return s}function wo(e,o,t,s=0){const[n,a]=Pt(e.f,o,t);return n>=e.a0-s&&n<=e.a1+s&&a>=e.c0-s&&a<=e.c1+s}function xe(e,o,t,s,n){return[n0(e,o,s),n0(e,t,s),n0(e,t,n),n0(e,o,n)]}function t3(e,o){const t=[];for(let s=0;s+1<e.pts.length;s++){const n=e.pts[s],a=e.pts[s+1],c=a[0]-n[0],i=a[1]-n[1],f=Math.hypot(c,i),d=c/f,p=i/f,m=-p*o,h=d*o,r=.02;if(t.push([[n[0]-d*r+m,n[1]-p*r+h],[a[0]+d*r+m,a[1]+p*r+h],[a[0]+d*r-m,a[1]+p*r-h],[n[0]-d*r-m,n[1]-p*r-h]]),s>0){const u=[];for(let l=0;l<16;l++){const w=l/16*Math.PI*2;u.push([n[0]+Math.cos(w)*o,n[1]+Math.sin(w)*o])}t.push(u)}}return t}function ro(e,o,t,s){const n=o.map(([a,c,i])=>[a,s??c-t,i]);if(n.some((a,c)=>!(a[1]<o[c][1])))throw Error("Slab needs positive thickness");e.quad(...o),e.quad(n[3],n[2],n[1],n[0]);for(let a=0;a<4;a++){const c=(a+1)%4;e.quad(n[a],n[c],o[c],o[a])}}function Yn(e,o){if(o.length<2)throw Error("Sweep needs at least two sections");const t=o.length-1;for(let m=1;m<=t;m++){const h=o[m-1],r=o[m];for(let u=0;u<4;u++){const l=(u+1)%4;e.quad(h[u],h[l],r[l],r[u])}}const[s,n,a,c]=o[0];e.quad(c,a,n,s);const[i,f,d,p]=o[t];e.quad(i,f,d,p)}function vn(e,o){Yn(e,o.map(({left:t,right:s,base:n,top:a})=>{if(!(a>n)||t[0]===s[0]&&t[1]===s[1])throw Error("Wall needs positive height and width");return[[t[0],n,t[1]],[t[0],a,t[1]],[s[0],a,s[1]],[s[0],n,s[1]]]}))}function fc(e,o,t,s,n,a=[]){if(!(s>t))throw Error("Wall needs positive thickness");const c=[n,...a].map((m,h)=>{const r=m[0],u=m.at(-1);u&&r[0]===u[0]&&r[1]===u[1]&&(m=m.slice(0,-1));const l=fo(m);if(!l)throw Error("Empty wall contour");return l>0==(h===0)?m:[...m].reverse()}),i=([m,h],r)=>{const[u,l]=n0(o,m,r);return[u,h,l]},f=c.map(m=>m.map(([h,r])=>new We(h,r))),d=k1.triangulateShape(f[0],f.slice(1)),p=c.flat();for(const m of[-1,1]){const h=e.vertexCount,r=[o.cx*m,0,o.cz*m];for(const u of p)e.vertex(i(u,m<0?t:s),r,...u);for(const[u,l,w]of d)m>0?e.tri(h+u,h+l,h+w):e.tri(h+u,h+w,h+l)}for(const m of c)m.forEach((h,r)=>{const u=m[(r+1)%m.length];e.quad(i(h,t),i(u,t),i(u,s),i(h,s))})}const e3=()=>It({key:"eva-mat",surface:`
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
}`}),o3=()=>It({key:"eva-cover",surface:`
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
}`});function ri(e,o,t){const s=gt(2708),n=e(It({key:"eva-leaf",params:{side:No},translucency:!0,surface:`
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
}`})),a=e(o.bark),c=new a0(0,1,0),i=M=>M.toArray();function f(M,P,E,q=E*.65){q=Math.max(q,.0035);const G=P.clone().sub(M).normalize(),T=G.clone().cross(Math.abs(G.y)>.96?new a0(1,0,0):c).normalize(),A=G.clone().cross(T),I=E>.036?8:3;let R=M.clone().addScaledVector(T,E),W=P.clone().addScaledVector(T,q);for(let D=1;D<=I;D++){const _=Math.PI*2*D/I,j=T.clone().multiplyScalar(Math.cos(_)).addScaledVector(A,Math.sin(_)),C=M.clone().addScaledVector(j,E),F=P.clone().addScaledVector(j,q);a.quad(i(R),i(C),i(F),i(W)),E>.024&&(a.quad(i(M),i(C),i(C),i(R)),a.quad(i(P),i(W),i(W),i(F))),R=C,W=F}}function d(M,P,E,q,G,T=0,A=s,I=1){if(E<.001)return;const R=Math.cos(P),W=Math.sin(P),D=M.clone().add(new a0(R*E,q,W*E*I)),_=M.clone().lerp(D,.49);_.y+=E*.21,n.seed=T+A();for(const j of[-1,1]){const C=_.clone().add(new a0(W*G*j,-G*.38,-R*G*j*I)),F=M.clone().lerp(D,.81).add(new a0(W*G*j*.66,E*.08,-R*G*j*I*.66));n.quadUV(i(M),i(C),i(F),i(D),[.5,0],[.5+j*.5,.48],[.5+j*.33,.81],[.5,1])}}function p(M,P,E,q=0,G=1){const T=s()*6;for(let A=0;A<E;A++){const I=P*(.51+.6*s());d(M,T+A*2.4,I,I*(s()*1.9-.96),I*(q?.43:.24),q,s,G)}}function m(M,P,E,q,G=0){const T=a.idx.length,A=n.idx.length;for(let I=0;I<q*(.55+t*.45);I++){const R=I*2.4,W=E*Math.sqrt(s()),D=M.clone().add(new a0(Math.cos(R)*W,P*(.5+s()*.51),Math.sin(R)*W));f(M,D,.009,.003);for(let _=1;_<=3;_++)p(M.clone().lerp(D,_/3),.089+E*.13,6);G&&s()<.23&&p(D,.048,7,G)}M.x>On-E-.12&&M.x<ks[1]+E+.12&&M.z>1&&(a.idx.length=T,n.idx.length=A)}for(const[M,P]of[[.17,5.8],[7.21,18.76],[20.66,24.06]]){for(let E=M;E<P;E+=.14)m(new a0(E,ge(E)+.05,1.31),.35+s()*.059,.137,9);for(let E=M+.51;E<P;E+=1.26+s()*.75)m(new a0(E,ge(E)+.05,2.1+s()*.49),.4+s()*.48,.31,18,1)}for(const[M,P]of[[16.42,20.64],[23.73,29.43],[32.12,34.13]])for(let E=M;E<P;E+=.26)m(new a0(E,M>32?.66:ge(M)+.26,M>32?-2.067:-1.26),.46+s()*.36,.17,14,s()<.5?2:1);function h(M,P,E,q,G){const T=M.clone().add(new a0(Math.cos(P)*E,E*(.31+s()),Math.sin(P)*E));if(M.x<22?(q===3&&(T.y+=.76*E),T.z=Math.max(-1.24,Math.min(T.y<2.98?-.99:.72,T.z))):T.z=Math.max(-3.19,Math.min(-2.28,T.z)),G>.035){const A=M.clone().lerp(T,.43);A.y-=.09*E,A.x+=.11*E*Math.sin(P),f(M,A,G,G*.83),f(A,T,G*.83,G*.64)}else f(M,T,G,G*.64);if(q)for(let A=0;A<3;A++)h(T,P+A*2.1+s(),E*.66,q-1,G*.56);else{const A=M.x<22?.315:.263;for(let I=0;I<4;I++)p(M.clone().lerp(T,.25*(I+1)),A,9)}}const r=new a0(31.47,.82,-3.05),u=e(o.pot);for(let M=0;M<20;M++){const P=(E,q,G)=>[r.x+Math.cos(E*Math.PI/10)*q,G,r.z+Math.sin(E*Math.PI/10)*q];u.quad(P(M,.18,.82),P(M,.265,1.24),P(M+1,.265,1.24),P(M+1,.18,.82)),u.quad(P(M,.27,1.19),P(M,.27,1.26),P(M+1,.27,1.26),P(M+1,.27,1.19)),e(o.soil).quad(P(M,0,1.24),P(M+1,.27,1.24),P(M+1,.27,1.24),P(M,.27,1.24))}const l=new a0(31.31,2.14,-2.91);f(r,l,.042);for(let M=0;M<8;M++)h(l,M*2.4,.23+.03*M,1,.018);m(new a0(31.47,1.21,-3.05),.32,.21,14);const w=new a0(17.34,.87,-1.31),x=new a0(17.04,2.73,-1.03),g=new a0(17.37,1.63,-1.26),v=[[w,.135],[w.clone().lerp(g,.68),.111],[g,.11],[g.clone().lerp(x,.22),.099],[x,.078]];for(let M=0;M<12;M++){let P=function(E,q){const[G,T]=v[E],A=q*Math.PI/6;return i(G.clone().add(new a0(Math.cos(A)*T,0,Math.sin(A)*T)))};for(let E=1;E<v.length;E++)a.quad(P(E-1,M),P(E,M),P(E,M+1),P(E-1,M+1));a.quad(i(x),P(4,M+1),P(4,M+1),P(4,M))}for(const M of[-1,1]){const P=g.clone().lerp(x,M<0?.39:.68),E=P.clone().add(new a0(M*.24,.32,.055)),q=E.clone().add(new a0(M*.46,.43,.19));f(P,E,.069,.054),f(E,q,.057,.039),h(q,M<0?2.7:.31,.58,2,.039)}for(let M=0;M<12;M++)h(x,M*2.4,.32+s()*.2,2,.028);for(let M=0;M<6;M++)h(x,M*1.04,.73+s()*.36,3,.081);for(let M=0;M<5;M++){const P=new a0(8.97+s()*.77,.83,-2.98+s()*.5),E=P.clone().add(new a0(s()*.48-.24,1.1+s(),s()*.54-.27));f(P,E,.094,.063);for(let q=0;q<9;q++){const G=.5+M*.82+q*Math.PI+.24*s(),T=E.clone().add(new a0(Math.cos(G)*s()*.83,.32+s()*.76,Math.sin(G)*s()*.87));f(E,T,.03,.015);const A=.29+s()*.73,I=.53+s()*.91,R=.213+s()*.14;n.seed=.18+s()*.77;const W=Math.cos(G),D=Math.sin(G);for(const _ of[-1,1]){let j=T,C=T.clone().add(new a0(D*.005*_,0,-W*.005*_));for(let F=1;F<=9;F++){const O=F/9,V=R*Math.pow(Math.sin(Math.PI*O),.56),N=.24*Math.sin(O*Math.PI),H=T.clone().add(new a0(W*A*O,I*O+N,D*A*O)),Q=H.clone().add(new a0(D*V*_,-V*(.35+.27*Math.sin(O*11+M)),-W*V*_)),h0=(F-1)/9;if(F===1||F===9||(q+3*M+F*2+_)%13!==0)n.quadUV(i(j),i(H),i(Q),i(C),[.5,h0],[.5,O],[.5+.5*_,O],[.5+.5*_,h0]);else{const x0=C.clone().lerp(Q,.8);n.quadUV(i(j),i(H),i(x0),i(C),[.5,h0],[.5,O],[.5+.5*_,O],[.5+.5*_,h0])}j=H,C=Q}}}}const z=gt(2706);function S(M){let P=M;const E=3+Math.floor(z()*5);for(let q=0;q<E;q++){const G=P.clone().add(new a0(z()*.13-.065,-.108,-.027));f(P,G,.008,.006);for(let T=0;T<6;T++){const A=.086+z()*.105;d(G,T*2.4+q,A,A*(z()-.72),A*.32,0,z)}P=G}}function y(M,P,E,q,G=1){const T=(I,R,W,D=0)=>p(I,R,W,D,G),A=M.clone().lerp(P,.68);M.x>33&&A.set(34.25,2.98,-2.12),A.x-=.16,f(M,A,.032),f(A,P,.024);for(let I=0;I<6;I++){const R=.28+.12*I,W=M.clone().lerp(A,R),D=I%2?1:-1,_=W.clone().add(new a0((.09+s()*.21)*D,.21+s()*.19,(M.z>0?-.06:.06)*G));for(let j=1;j<=3;j++){const C=W.clone().lerp(_,j/4),F=C.clone().add(new a0(D*(.06+.17*s()),s()*.29-.095,(M.z>0?-1:1)*.085*G));f(C,F,.005,.002),T(F,.165,6),q&&I>2&&s()<.42&&T(F,.065,6,q)}f(W,_,.009),T(_,.177,9),T(W,.126,6)}for(const I of[-1,1]){let R=P;for(let W=1;W<=12;W++){const D=P.clone().addScaledVector(E,W*I/12);D.y+=.13*Math.sin(W*.75)+.16*Math.sin(W*.49+M.x)-.095*s(),f(R,D,.014),D.z>3&&D.x>7.45&&D.x<14.2&&W%2===0&&S(D);for(let _=0;_<6;_++){const j=D.clone().add(new a0(s()*.38-.19,s()*.66-.36,(s()*.36-.18)*G));f(D,j,.004),T(j,.194,8),T(D.clone().lerp(j,.49),.154,5),q&&s()<.71&&T(j,.099,9,q)}R=D}}}for(const[M,P,E]of[[3.56,3.36,1],[8.46,3.32,2],[12.35,3.32,1],[16.63,4.37,0],[22,4.33,1]])y(new a0(M,ge(M),P),new a0(M,ge(M)+2.06,P-.04),new a0(M===16.63?1.34:M===22?1.02:1.81,0,0),E);y(new a0(27.6,.94,.94),new a0(27.6,2.78,.935),new a0(.78,0,0),1,.165),y(new a0(28.87,.86,-1.22),new a0(28.68,3.68,-1.19),new a0(1.49,0,0),1),y(new a0(33.73,.66,-2.05),new a0(34.33,3.38,-.89),new a0(0,0,1.32),1),y(new a0(11.27,.77,-5.43),new a0(11.24,2.67,-4.58),new a0(0,0,1.68),1),y(new a0(24.05,.63,1.69),new a0(24.09,2.74,2.16),new a0(0,0,.94),1);for(let M=32.2;M<34.1;M+=.13){const P=new a0(M,.68,-2.03);for(let E=0;E<13;E++)d(P,E*2.4,.18+s()*.21,.08+s()*.36,.019)}for(let M=16.58;M<20.63;M+=.3){const P=new a0(M,ge(16.3)+.295,-1.13);for(let E=0;E<9;E++)d(P,E*2.4,.088+s()*.15,.15+s()*.21,.012)}for(const M of[18.52,20.86]){const P=new a0(M,.65,4.1);f(P,P.clone().addScaledVector(c,2.54),.048);for(let E=0;E<10;E++)m(P.clone().addScaledVector(c,.236*E),.36,E>7?.12:.23,13)}const b=new a0(17.86,3.17,3.82);f(new a0(18,.65,3.82),b,.103,.082);for(let M=0;M<14;M++){const P=M*2.4,E=Math.cos(P),q=Math.sin(P);let G=b;for(let T=1;T<=17;T++){const A=T/17,I=b.clone().add(new a0(E*A*1.43,2.37*A-(1.1+M*.128)*A*A,q*A*1.43));f(G,I,.013*(1-A*.8));for(const R of[-1,1])d(I,P+R*1.24,.38*Math.sin(Math.PI*A)+.04,-.215*A,.032);G=I}}for(const M of[16.61,16.93,17.77,18.12,18.51,18.96,19.41,19.86,20.37])m(new a0(M,ge(16.3)+.28,-1.25),.57+s()*.32,.146,18);for(const M of[5.81,7.19,18.76,20.64])for(let P=0;P<5;P++)m(new a0(M,ge(M)+.05,1.47+P*.125),.25+s()*.13,.092,7)}const s3=`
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
`,[n3,_1]=Nn,a3=`
  vec2 offsetMP=wp.xz-vec2(${pt(Ds.ox)},${pt(Ds.oz)});
  vec2 mp=vec2(dot(offsetMP,vec2(${pt(Ds.ax)},${pt(Ds.az)})),
               dot(offsetMP,vec2(${pt(Ds.cx)},${pt(Ds.cz)})));
  if (wp.y<.01 && abs(mp.y)<2.6) {
    if(mp.x>=${pt(Cn.paving.along[0])} && mp.x<${pt(Nn[0].a)} &&
       mp.y>=${pt(Cn.paving.across[0])} && mp.y<=${pt(Cn.paving.across[1])}){
      c=brokenStone(p,g_fw,rough,h);
      glaze=0.;
    }
    vec2 bounds=vec2(1.,-1.);
    ${Nn.map(({a:e,b:o,l:t,r:s,t:n,s:a})=>`
    if(mp.x>=${pt(e)} && mp.x<${pt(o)}) bounds=mix(vec2(${pt(t)},${pt(n)}),vec2(${pt(s)},${pt(a)}),(mp.x-${pt(e)})/${pt(o-e)});`).join("")}
    bool apron=mp.x>=${pt(Wa.along[0])} && mp.x<${pt(Wa.along[1])} && mp.y<${pt(Wa.across[1])};
    if(mp.y>=bounds.x && (mp.y<=bounds.y || apron)){
      float pitch=${pt(ac.tilePitch)};
      // Cut the edge tile at the coping return. Bring the grid into
      // alignment over the next section without a jump mid-row.
      float right=bounds.y;
      if(mp.x>=${pt(_1.a)} && mp.x<${pt(_1.b)})
        right=mix(${pt(n3.s)},right,smoothstep(${pt(_1.a)},${pt(_1.b)},mp.x));
      vec2 tile=vec2((mp.y-bounds.x)*${pt(ac.columns)}*pitch/(right-bounds.x),mp.x-${pt(Nn[0].a)});
      c=terracottaTile(tile,pitch,7.,rough,h)*vec3(1.,1.12,1.22);
      float edge=tileLattice(tile,vec2(pitch),0.).edge;
      float joint=1.-smoothstep(.008,.016+g_fw,edge);
      c=mix(c,vec3(.41,.37,.34)*(.85+.3*vnoise2(p*54.)),joint);
      glaze=0.;
    }
  }`,c3=new zo(St.ox,St.oz,St.ax,St.az),ii=`
vec2 wallUV(vec3 wp, vec3 wn){ return abs(wn.y) > 0.7 ? wp.xz : vec2(dot(wp.xz, normalize(vec2(-wn.z, wn.x) + 1e-5)), wp.y); }
`;function lr(e=new Dt(1,1,1),o="stucco"){return It({key:o,uniforms:{uTint:{value:e},uWalkF:{value:c3}},surface:ii+`
uniform vec3 uTint;
uniform vec4 uWalkF;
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
  // one even coat: the slight change of tone stays neutral, so it never reads as a stain
  float big = fbm2(q * 0.33 + vPSeed * 17.0);
  float patchy = smoothstep(0.5, 0.62, fbm2(q * 0.55 + 3.1 + vPSeed * 3.0));
  vec3 base = vec3(0.9, 0.89, 0.87) * uTint * (0.98 + 0.04 * big);
  // trowel relief: overlapping fan-shaped strokes about a hand wide, read in raking light
  vec2 tq = vec2(q.x * 1.7 + sin(q.y * 2.1 + q.x * 0.7) * 0.35, q.y * 2.6 + sin(q.x * 1.9) * 0.3);
  float trowel = fbm2(tq + 2.0);
  float stroke = smoothstep(0.35, 0.75, fbm2(vec2(q.x * 3.2 + q.y * 1.1, q.y * 5.5 - q.x * 0.8) + 9.0));
  float mid = fbm2(q * 7.0 + 5.0);
  float fine = vnoise2(q * 48.0);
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
           + fbm2(q * 18.0) * 0.003 * rMid - pits * 0.0035;
  s.height *= 1.0-.94*eastWall;
  return s;
}`})}const li=`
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
`;function r3(){const{risers:e,stepAcross:o}=Qe.level;return It({key:"painted",surface:ii+li+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  float facePixel = max(length(dFdx(wp)),length(dFdy(wp)));
  vec2 uphill = vec2(${pt(Ht.ax)},${pt(Ht.az)});
  if (wp.y >= 0. && wp.y < .601 && dot(wn.xz,uphill) < -.999) {
    vec2 delta = wp.xz-vec2(${pt(Ht.ox)},${pt(Ht.oz)});
    float crossStep = dot(delta,vec2(-uphill.y,uphill.x));
    float course = floor(wp.y*5.);
    float station = course < .5 ? ${pt(ho[0])} : (course < 1.5 ? ${pt(ho[1])} : ${pt(ho[2])});
    float above = wp.y-.2*course;
    if (abs(dot(delta,uphill)-station) < .001 && crossStep > .019 && crossStep < .781 && above < .157)
      return risePlaster(crossStep,above,course+1.,facePixel);
  }
  PS s = newPS();
  vec2 q = wallUV(wp, wn);
  float n = fbm2(q * 3.0);
  vec3 c = vec3(0.86, 0.85, 0.83) * (0.98 + 0.03 * n);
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
  vec2 axis = vec2(${pt(St.ax)},${pt(St.az)});
  vec2 rel = wp.xz - vec2(${pt(St.ox)},${pt(St.oz)});
  float along = dot(rel,axis);
  float across = dot(rel,vec2(-axis.y,axis.x));
  float pitch = ${pt(e[1]-e[0])};
  float rise = ${pt(yt/e.length)};
  float indexStep = floor((along - ${pt(e[0])}) / pitch + .5);
  float lip = along - (${pt(e[0])} + indexStep * pitch);
  float drop = (indexStep + 1.) * rise + .004 - wp.y;
  float detail = 1. - smoothstep(.005,.018,pfwidth(q));
  if (indexStep >= 0. && indexStep < ${pt(e.length)}
      && across > ${pt(o[0])} && across < ${pt(o[1])}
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
}`})}const hi=`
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
`;function i3(e){return It({key:"ground",physical:!0,uniforms:{...e,uPoolPlan:{value:ei()}},surface:hi+Fr+Nr+`
uniform vec4 uLaneA[${qe.segments}]; uniform vec4 uLaneB[${qe.segments}];
uniform vec4 uGateway, uEva, uSouth, uElenaGrid, uCervantesRise, uMatAcross;
uniform vec4 uRectA[${qe.rectangles}]; uniform vec4 uRectB[${qe.rectangles}]; uniform vec4 uRectC[${qe.rectangles}];
uniform vec4 uMatA[${qe.mats}];
${ti}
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
  for (int i = 0; i < ${qe.segments}; i++) {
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
  for (int i = 0; i < ${qe.rectangles}; i++) {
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
      elenaHall = elena && distance(uRectA[i].xy,vec2(${pt(St.ox)},${pt(St.oz)})) < 0.01;
      kind = uRectC[i].x; lp = vec2(a, c); edgeD = min(min(a - uRectB[i].x, uRectB[i].y - a), min(c - uRectB[i].z, uRectB[i].w - c)); hw = 2.0;
    }
  }
  if (p.x > uDeck.x && p.x < uDeck.y && p.y > uDeck.z && p.y < uDeck.w && kind < 0.5) {
    kind = 4.0;
  }
  vec2 ds = p-uSouth.xy;
  vec2 south = uSouth.zw;
  vec2 sg = vec2(dot(ds,south)-1.0,dot(ds,vec2(-south.y,south.x)));
  // Clay tiles stop at the pergola line; irregular stone runs on from there.
  bool inside = p.x > -141.0 && dot(p-vec2(-138.65,83.6),vec2(0.528,0.849)) > 0.0;
  if (p.x > -139.0 && p.x < -118.0 && p.y > 84.0 && p.y < 100.0) {
    if (kind < 0.5) kind = 4.0;
  }
  if (inside && kind == 1.0 && p.x < -130.0 && p.y < 100.0) kind = 5.0;
  // IMG_2331: limestone forks around a triangular grass island.
  vec2 fork = p-vec2(-138.02,85.0);
  vec2 forkEnd = vec2(7.88,1.29);
  float toFork=length(fork-forkEnd*clamp(dot(fork,forkEnd)/dot(forkEnd,forkEnd),0.0,1.0));
  if(toFork<0.69 && inside) kind=5.0;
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
    kind=eva.x<${pt(le.ramp.end)} && eva.y>=${pt(le.ramp.stoneFrom)} ? 5.0 : 1.0;
  }
  // The limestone landing meets the ramp squarely at its foot.
  if(eva.x<0.0 && eva.x>-3.6 && abs(eva.y)<1.05 && kind==1.0) kind=5.0;
  if(upperEva) {
    grid=eva+vec2(0.0,${pt(le.ramp.crossPhase)});
  }
  // W1: one grid over the old and new meshes. The transverse path
  // and the Miguel portal trim mark the two changes of paving.
  vec2 w1 = cervantesPosition(p);
  // The inlaid passage only starts past the aggregate strip at the
  // south edge. Keep the full northern margin continuous past the arch.
  bool inlaid=kind==2. && w1.y>${pt(bo.miguelInset)};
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
    bool branch = abs(sg.y) < (sg.x>21.0 ? 1.7 : 0.76) && sg.x<31.5;
    if (branch && sg.x >= 0.0) grid = sg;
    float pitch = upperEva ? ${pt(le.ramp.pitch)} : 0.42;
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
      bool ramp=w1.x<${pt(bo.slot)};
      if(ramp) c=mix(c,vec3(.74,.51,.36),.36+.21*vnoise2(p*4.));
      float jointStrength=mix(.42,1.,resolved(.024));
      c=mix(c,(ramp?vec3(.70,.64,.55):vec3(.48,.45,.405))*(.84+.32*scale),mortar*jointStrength);
      // Aggregate crosses the lane under the drain and separates the
      // two tile modules at the transverse path. No clipped half-joints.
      if(cervantesBreak(w1)) edgeD=0.;
    }
    float margin = west ? ${pt(bo.aggregate)} : 0.115;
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
  for (int i = 0; i < ${qe.mats}; i++) {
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
  ${s3}
  ${a3}
  s.albedo = c;
  s.rough = clamp(rough, 0.05, 1.0);
  s.height = h;
  s.clear = glaze;
  s.ccRough = 0.14;
  return s;
}`})}function l3(e="terracotta"){return It({key:e,surface:hi+`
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
}`})}function h3(){return It({key:"rubber",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  vec2 f = fract(wp.xz / 0.03) - 0.5;
  float stud = smoothstep(0.32, 0.22, length(f));
  float dust = fbm2(wp.xz * 6.0);
  s.albedo = mix(vec3(0.5, 0.045, 0.03), vec3(0.45, 0.2, 0.15), (1.0 - stud) * dust * 0.35);
  s.rough = 0.8 - stud * 0.15;
  s.height = stud * 0.0025;
  return s;
}`})}function f3(){return It({key:"roof",surface:`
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
}`})}function W1(e=new Dt(.28,.14,.07),o="timber"){return It({key:o,physical:!0,uniforms:{uTone:{value:e}},surface:`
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
    float bottom = ${pt(yt+ts)} + (-vPSeed > .85 ? .90 : .10);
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
}`})}function dc(e,o){return It({key:o,uniforms:{uIron:{value:e}},surface:`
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
}`})}function d3(){return It({key:"glass",physical:!0,surface:`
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
}`})}function u3(){const e=It({key:"awning",surface:`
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
}`});return e.side=No,e}function Fa(e="leaves",o=.55){const t=It({key:e,translucency:!0,uniforms:{uLeafRough:{value:o}},vertexBegin:`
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
}`});return t.side=No,t}function ia(e=new Dt(.2,.15,.11),o="bark"){return It({key:o,uniforms:{uBark:{value:e}},surface:`
uniform vec3 uBark;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float n = fbm3(vec3(wp.x * 9.0, wp.y * 2.0, wp.z * 9.0));
  float f = vnoise(wp * 30.0);
  s.albedo = uBark * (0.65 + 0.6 * n);
  s.rough = 0.9;
  s.height = n * 0.006 + f * 0.0015;
  return s;
}`})}function p3(){return It({key:"pot",surface:`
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
}`})}function la(e=null,o=new Dt(.78,.78,.74),t="ceramic"){return It({key:t,physical:!0,params:e?{map:e}:{},uniforms:{uCer:{value:o}},surface:`
uniform vec3 uCer;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = uCer * (0.95 + 0.08 * fbm3(wp * 5.0));
  s.rough = 0.3;
  s.clear = 0.9; s.ccRough = 0.08;
  return s;
}`})}function m3(){return It({key:"coping",surface:`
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
}`})}function v3(){return It({key:"brass",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  s.albedo = vec3(0.62,0.37,0.11);
  s.metal = 0.63;
  s.rough = 0.32 + 0.1 * vnoise(wp * 70.0);
  return s;
}`})}function g3(){return It({key:"foliagecore",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  float clump = fbm3(wp * 6.0);
  float blade = vnoise(wp * vec3(38.0,65.0,38.0));
  float detail = smoothstep(0.32,0.76,0.65 * blade + 0.35 * clump);
  s.albedo = mix(vec3(0.009,0.024,0.005),vec3(0.074,0.18,0.029),detail);
  s.height = 0.009 * detail + 0.02 * clump;
  s.rough = 0.88;
  return s;
}`})}function w3(){return It({key:"steel",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = vec3(0.56, 0.57, 0.58);
  s.metal = 1.0;
  s.rough = 0.28 + 0.1 * vnoise(wp * 40.0);
  return s;
}`})}function x3({centre:e,depths:o,steps:t}){return It({key:"water",uniforms:{uBasin:{value:new zo(...e,...o)},uFlight:{value:t?new zo(...t.start,...t.forward):new zo},uBend:{value:new a0(...(t==null?void 0:t.bend)??[0,0],t!=null&&t.bend?2:t?1:0)}},physical:!0,surface:`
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
}`})}function b3(){return It({key:"pooltile",physical:!0,surface:`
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
}`})}function hr(e=6){return It({key:"lanternglass",uniforms:{uGlow:{value:e}},surface:`
uniform float uGlow;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = vec3(0.6, 0.5, 0.35);
  s.rough = 0.15;
  s.emissive = vec3(1.0, 0.62, 0.28) * uGlow * (0.94 + 0.06 * sin(uTime * 7.0 + wp.x * 3.0));
  return s;
}`})}function y3(){const e=It({key:"lanternpane",transparent:!0,surface:`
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
}`});return e.transparent=!0,e.depthWrite=!1,e.side=No,e}function wn(e,o){return It({key:o,uniforms:{uCloth:{value:e}},surface:`
uniform vec3 uCloth;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float weave = sin(uv.x * 900.0) * sin(uv.y * 900.0);
  s.albedo = uCloth * (0.9 + 0.1 * fbm3(wp * 4.0));
  s.rough = 0.9;
  s.height = weave * 0.0002;
  return s;
}`})}function M3(){return It({key:"coir",surface:`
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
  vec2 rel = wp.xz - vec2(${pt(St.ox)},${pt(St.oz)});
  vec2 axis = vec2(${pt(St.ax)},${pt(St.az)});
  float across = dot(rel, vec2(-axis.y,axis.x));
  float mid = across > 0. ? ${pt($n.find(e=>e.side>0).bays[1])}
                          : ${pt($n.find(e=>e.side<0).bays[1])};
  vec2 matP = vec2(dot(rel,axis)-mid,abs(across)-${pt(Ct+.515)});
  float aa = max(pfwidth(matP),.001);
  if (wn.y > .9 && abs(wp.y - ${pt(yt+ts+.019)}) < .002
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
}`})}function S3(){return It({key:"soilmound",surface:`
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
}`})}function z3(e,o,t){const s=e.painted,n=e.ironBlack,a=e.timberDark;t(e.ironGreen,33.11,33.44,.203,.41,1.53,1.89),t(n,33.15,33.4,.193,.21,1.76,1.8),t(e.ironGreen,33.09,33.46,.182,.42,1.883,1.92),t(e.brass,33.24,33.29,.193,.21,1.615,1.65),Yn(o(s),Array.from({length:25},(p,m)=>{const h=-5.22+m*.052,r=2.98-.4*(h+4.6)**2;return[[11.72,2.69,h],[11.72,r,h],[11.36,r,h],[11.36,2.69,h]]}));for(let p=0;p<12;p++){const m=-5.074+p*.079;t(a,11.51,11.55,m,m+.075,.805,2.73)}t(e.brass,11.45,11.53,-4.4,-4.25,1.72,1.756);for(const p of[-5.66,-3.39]){t(s,11.65,11.78,p-.63,p+.63,4,5.92),t(a,11.63,11.66,p-.5,p+.5,4.1,5.72);for(let m=0;m<24;m++)t(a,11.592,11.633,p-.48,p+.48,4.11+m*.066,4.161+m*.066);t(s,11.55,11.79,p-.66,p+.66,5.73,5.85)}function c(p,m,h,r,u,l,w){const x=p-h/2,g=p+h/2,v=(y,b,M,P,E,q,G)=>t(y,b,M,m+(l>0?P:-E),m+(l>0?E:-P),r+q,r+G),z=w==="gate";z||v(e.glass,x,g,0,.035,0,u);for(const y of[x-.06,g])v(s,y,y+.06,-.012,z?.11:.122,-.04,u+.065);if(v(s,x-.09,g+.09,0,.11,u,u+.085),v(e.terracotta,x-.08,g+.08,0,.14,-.04,0),w==="grille"){for(let y=x;y<=g;y+=.106)v(n,y,y+.016,.118,.134,0,u);for(const y of[0,.19,u*.53,u-.18,u-.025])v(n,x,g,.104,.126,y,y+.024);for(const y of[x,g-.032])v(n,y,y+.032,.035,.14,0,u);v(a,p-.024,p+.024,.034,.06,0,u);return}const S=Math.ceil(h/.088);for(let y=0;y<S;y++){const b=x+y*h/S;v(y%5===1?e.timberBench:a,b,b+h/S-.003,.034,.063,.01,u)}for(const y of[x,p-.024,g-.048])v(a,y,y+.048,.06,.081,0,u);if(z){for(const y of[.01,u-.13])v(a,x,g,.064,.085,y,y+.112);v(e.brass,g-.14,g-.084,.064,.108,.89,1.04),v(e.steel,g-.22,g-.085,.106,.135,.96,.985)}else for(let y=.07;y<u-.06;y+=.06)v(a,x+.04,g-.04,.061,.09,y,y+.039)}c(12.43,-1.96,.89,.78,2.1,1,"gate"),c(6.5,3.58,.94,.77,1.92,-1,"gate"),c(19.7,4.54,1.54,.65,2,-1,"gate"),c(25.515,1.14,1,.57,2.1,-1,"gate"),c(29.245,1.92,1.05,.87,2.09,-1,"gate"),c(32.49,.61,.83,.57,2.1,-1,"gate");for(const[p,m,h]of[[14.91,-1.8,1.27],[18.42,-1.5,1.34],[25.37,-1.49,1.56],[28.18,-1.49,1.14],[33,-2.27,1.14]])c(p,m,h,1.58,1.55,1,"grille");for(const[p,m,h]of[[12.63,-1.8,1.07],[15,-1.8,1.26],[19.45,-1.5,.91],[24.9,-1.49,1.3],[28.14,-1.49,1.18],[31.35,-1.8,.97]])c(p,m,h,4.19,1.56,1,"shutter");for(const[p,m]of[[17,4.79],[21.8,4.79],[26,3.14],[30.7,.99]])c(p,m,1.38,4.05,1.63,-1,"shutter");for(const[p,m,h]of[[11.69,16.3,-1.8],[16.3,29.54,-1.49],[29.54,32,-1.8],[32,34.2,-2.27]])t(s,p,m,h-.22,h+.108,6.18,6.36),t(s,p,m,h-.16,h+.045,6.36,6.47);t(s,11.76,13.12,-1.82,-1.36,2.99,3.09);for(const p of[11.87,12.91])t(a,p,p+.078,-1.8,-1.38,2.89,2.99);t(e.awning,14.1,15.68,-1.81,-1.28,3.19,3.235),t(e.awning,14.1,15.68,-1.31,-1.28,3.06,3.2);for(const p of[29.55,31.97]){const m=p<31;t(s,m?p-.03:32,m?29.68:32.18,-1.9,-1.635,.32,1.15),t(s,m?p:32,m?29.68:p+.17,-1.86,-1.67,1.15,3.2),t(s,p-.03,p+.2,-1.9,-1.64,1.57,1.606)}Yn(o(s),Array.from({length:43},(p,m)=>{const h=Math.cos(Math.PI*(1-m/42)),r=30.845+1.155*h,u=3.12-.63*(1-Math.sqrt(1-h*h));return[[r,u,-2.08],[r,3.15,-2.08],[r,3.15,-1.765],[r,u,-1.765]]})),t(e.soil,27.25,27.94,.875,1.035,.82,.961),t(s,27.19,28,.832,.875,.42,.998);for(const p of[27.19,27.94])t(s,p,p+.06,.875,1.035,.42,.998);for(const[p,m]of[[24.24,25.01],[26.02,28.42],[29.84,32.04]])t(s,p,m,.947,1.08,.41,.91),t(s,p,m,.932,1.08,.91,.938);t(s,31.41,31.91,-3.501,-3.48,1.04,1.42),t(e.steel,31.45,31.87,-3.481,-3.474,1.08,1.385),t(n,31.95,32.02,-1.88,-1.21,2.95,3.006),t(n,31.85,32.09,-1.46,-1.2,2.86,2.95),t(e.lanternPane,31.88,32.06,-1.43,-1.22,2.59,2.86),t(n,31.855,32.08,-1.45,-1.19,2.54,2.59);for(const p of[31.86,32.056])for(const m of[-1.44,-1.226])t(n,p,p+.02,m,m+.02,2.58,2.89);const i=dc(new Dt(.19,.082,.054),"eva-oxide");i.name="oxidised-iron";const f=o3();f.name="cast-lid";const d=o(f);for(let p=0;p<48;p++){let m=function(u,l){const w=29.99+Math.cos(u)*.192;return[w,ge(w)+l,-.63+Math.sin(u)*.192]};const h=p*Math.PI/24,r=(p+1)*Math.PI/24;for(const u of[1,-1]){const l=u>0?.004:-.01,w=[0,u,0],x=d.vertex([29.99,ge(29.99)+l,-.63],w,0,0),g=v=>d.vertex(m(v,l),w,.192*Math.cos(v),.192*Math.sin(v));d.tri(x,g(u>0?r:h),g(u>0?h:r))}d.quad(m(h,-.01),m(h,.004),m(r,.004),m(r,-.01))}for(const[p,m,h]of[[0,9.79,-1.06],[0,On,1.06],[ks[1],5.95,1.06],[7.05,18.9,1.06],[20.5,24.24,1.06]])for(let r=p;r<m;r+=.54){const u=Math.min(m,r+.54);t(s,r,u,h-.06,h+.06,.21,ge(r)+.114),t(s,r,u,h-.049,h+.049,ge(r)+.112,ge(r)+.124)}for(const p of[.45,26.08]){const m=ge(p);for(let h=0;h<57;h++)t(i,p-.055,p+.055,-1+h*.035,-.982+h*.035,m-.004,m+.007);for(const h of[p-.066,p+.055])t(i,h,h+.011,-1,1,m-.008,m+.008)}for(const[p,m,h]of[[2.6,-1.9,.63],[2.2,-2.7,.57],[31.92,.24,.29],[30.7,-.08,.26]]){const r=ge(p)+(p<4?.075:.007);t(i,p-h/2,p+h/2,m-h*.42,m+h*.42,r-.03,r),t(i,p-h*.46,p+h*.46,m-h*.38,m+h*.38,r,r+.004);for(let u=-5;u<=5;u++){const l=p+u*h*.075;t(i,l-.004,l+.004,m-h*.34,m+h*.34,r+.004,r+.006)}}for(const[p,m]of[[9.77,-1.58],[2.2,-3.35],[1.8,-1.76]]){const h=ge(p),r=p===1.8?2.83:.61;if(t(e.ironGreen,p-.065,p+.065,m-.065,m+.065,h,h+r),t(e.lanternPane,p-.11,p+.11,m-.11,m+.11,h+r-.16,h+r+.042),t(n,p-.133,p+.133,m-.133,m+.133,h+r+.04,h+r+.086),r>1){for(let u=0;u<9;u++){const l=.18-.017*u;t(n,p-l,p+l,m-l,m+l,h+r+.086+u*.02,h+r+.106+u*.02)}t(e.steel,p-.16,p+.16,m-.02,m+.086,h+2.28,h+2.39)}}}const fi=()=>It({key:"eva-pressed-clay",surface:z2+`
PS pilotSurface(vec3 wp,vec2 uv,vec3 n){
  PS s=newPS();
  vec2 p=uv-vec2(${pt(le.end)},0.);
  float fw=max(.0004,pfwidth(p));
  float face=floor(vPSeed+.5);
  bool porch=face==${pt(le.face.porch)};
  bool tread=face==${pt(le.face.tread)};
  float approach=smoothstep(${pt(le.blendStart)},${pt(le.end)},uv.x);
  float pitch=(porch||tread)?${pt(le.porch.pitch)}:${pt(le.clay.pitch)};
  if(!porch&&!tread) p=evaGrid(p,approach);
  Tile t=tileLattice(p,vec2(pitch),0.);
  float id=hash21(t.id);
  float fine=vnoise2(p*184.);
  float mottle=fbm2(p*4.2+id*12.);
  float joint=(porch||tread)?${pt(le.porch.halfJoint)}:mix(${pt(le.clay.halfJoint)},${pt(le.ramp.halfJoint)},approach);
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
  }else if(!tread && abs(uv.y)>${pt(le.clay.halfBand)} && (abs(uv.y)<=1. || (uv.x>=29.54 && uv.x<=30.82 && uv.y< -1.))){
    s.albedo=mix(mortar*(.64+.52*fine),s.albedo,approach);s.height=.002*fine;
  }
  s.ao=1.-.38*smoothstep(.84,1.,abs(uv.y))*(1.-step(1.001,abs(uv.y)));
  s.rough=.91-.24*clay+.09*mottle;
  return s;
}`}),di=()=>It({key:"eva-lime",surface:`
PS pilotSurface(vec3 wp,vec2 uv,vec3 n) {
  PS s=newPS();
  vec2 q=abs(n.y)>.8?wp.xz:vec2(dot(wp.xz,vec2(-n.z,n.x)),wp.y);
  float along=dot(wp.xz-vec2(-167.692,120.859),vec2(.855634,-.517582));
  float y=wp.y-(.81-.2*smoothstep(10.,18.,along)-.1*smoothstep(18.,35.,along));
  float grain=vnoise2(q*108.);
  float drag=fbm2(q*vec2(16.,2.4));
  float wash=fbm2(q*2.35);
  s.albedo=vec3(.921,.907,.86)*(.934+.091*wash+.042*grain);
  s.ao=1.-.48*exp(-max(0.,y)*10.);
  s.height=.0021*wash+.0007*grain+.0008*drag;
  s.rough=.86+.08*wash;
  return s;
}`}),Rc=()=>It({key:"eva-earth",surface:`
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
}`});function k3(e,o=1,t=!0){const s=new mo;s.name="W2",s.position.set(Ue.ox,0,Ue.oz),s.rotation.y=Math.atan2(-Ue.az,Ue.ax);const n=fi(),a=di(),c=Rc(),i=new Map;function f(b){return i.has(b)||i.set(b,new jt),i.get(b)}function d(b,M,P,E,q,G,T){f(b).box(M,G,E,P,T,q)}function p(b,M,P,E,q,G=0,T=!1){const A=[M,...a1.filter(R=>R>M&&R<P),P];function I(R,W){return[R,ge(R)+G,W+(T?Ao(R):0)]}for(let R=1;R<A.length;R++){const W=A[R-1],D=A[R];f(b).quadUV(I(W,E),I(W,q),I(D,q),I(D,E),[W,E],[W,q],[D,q],[D,E])}}let m=0;for(const b of le.drains)p(n,m,b-le.drainHalfWidth,-1,1),p(e.ironBlack,b-le.drainHalfWidth,b+le.drainHalfWidth,-1,1),m=b+le.drainHalfWidth;p(n,m,Ce,-1,1,0,!0);const h=b=>{const[M,P]=Pt(Ue,...n0(Go,le.ramp.end,-b));return[M,.5,P]};f(n).quadUV([Ce,ge(Ce),Ao(Ce)-1],[Ce,ge(Ce),Ao(Ce)+1],h(1.05),h(-1.05),[Ce,-1],[Ce,1],[Ce+le.gate-le.ramp.end,1.05],[Ce+le.gate-le.ramp.end,-1.05]),p(e.lawn,0,9.9,-6,-1,.07);for(const[b,M,P]of[[0,On,3.6],[ks[1],5.95,3.6],[7.05,15.19,3.6],[15.19,18.9,4.63],[20.5,24.24,4.63]])p(c,b,M,1,P,.06);for(const[b,M,P]of[[5.95,7.05,3.6],[18.9,20.5,4.63]]){p(n,b,M,1,P);for(const E of[b-.11,M])d(a,E,E+.11,1.1,P,.25,ge(E)+.115)}p(n,20.78,23.61,-1.5,-1),p(n,11.45,16.3,-1.82,-1),p(n,9.9,11.45,-5.15,-1),d(a,9.79,9.9,-6,-1,.26,ge(9.9)+.12),p(c,9.9,11.45,-6,-5.15,.06),d(a,9.9,11.45,-5.25,-5.15,.26,.918),p(n,24.24,29.5,1,1.24),d(a,24.32,28.55,1.21,3.24,.3,.67);function r(b,M,P,E,q=2){d(a,b,M,P,E,0,ge((b+M)/2)+q)}r(2.9,3.12,3.6,10.1);for(const b of[6.5,10.84,15.19])r(b,b+.19,3.71,10.4,1.86);r(2.9,6.025,3.49,3.71),r(6.975,15.19,3.49,3.71),r(15.19,15.41,3.6,4.72),r(15.19,18.9,4.51,4.73),r(20.5,24.25,4.51,4.73),d(e.timber,6.025,6.975,3.58,3.67,.73,2.69),d(e.timber,18.9,20.5,4.54,4.65,.6,2.68),r(11.66,11.86,-6.35,-1.801,5.7),r(11.45,11.69,-6.2,-5.075),r(11.45,11.69,-4.125,-1.78),d(e.timber,11.54,11.64,-5.075,-4.125,.8,2.75),r(11.69,11.92,-3.52,-1.8,5.68),r(12.94,16.3,-3.52,-1.8,5.68),d(e.timberDark,11.92,12.94,-3.52,-1.96,.72,2.91),d(a,11.92,12.94,-3.52,-1.8,2.91,6.45),d(e.terracotta,11.92,12.94,-2,-1.77,.56,.78),r(16.3,20.78,-3.51,-1.5,5.65),r(23.61,29.54,-3.51,-1.49,5.72),d(a,20.78,23.61,-3.52,-1.49,3.66,6.31);for(const[b,M]of[[16.3,20.78],[23.61,29.54]]){d(e.painted,b,M,-1.5,-1,0,ge(b)+.29);const E=ge(b)+.29;d(c,b+.066,M-.066,-1.5+.01,-1.078,E,E+.022),d(a,b,M,-1.078,-.992,E,E+.067);for(const q of[b,M-.066])d(a,q,q+.066,-1.5,-1.078,E,E+.067)}r(29.54,29.68,-3.51,-1.8,5.77),r(32,34.2,-3.51,-2.27,5.77),d(a,29.68,32,-3.51,-1.8,3.13,6.31);function u(b,M,P,E,q,G,T=le.face.tread){const A=f(e.terracotta),I=[[b,G,P],[b,G,E],[M,G,E],[M,G,P]],R=I.map(([D,,_])=>[D,q,_]);A.quad(R[3],R[2],R[1],R[0]);for(let D=0;D<4;D++){const _=(D+1)%4;A.quad(R[D],R[_],I[_],I[D])}const W=f(n);W.seed=T,W.quadUV([b,G,P],[b,G,E],[M,G,E],[M,G,P],[b,P],[b,E],[M,E],[M,P]),W.seed=le.face.lane}u(29.68,32,-3.51,-1.8,.3,.82,le.face.porch),d(e.painted,29.68,30.82,-1.8,-1.25,.3,.68),d(e.painted,29.68,30.82,-1.8,-1.57,.68,.804),u(29.68,30.82,-1.57,-1.235,.68,.696),u(29.68,30.82,-1.8,-1.56,.804,.82);const l=(b,M)=>[b,ge(b)+M,Ao(b)-1],w=(b,M)=>[[30.82,M,-1.8],l(30.82,b),l(32,b),[32,M,-1.8]];ro(f(e.painted),w(0,.805),0,.32);const x=e3();x.name="porch-mat",ro(f(x),w(.015,.82),.015);for(const[b,M,P]of[[29.54,29.68,-1.81],[29.68,30.82,-1.25]]){const E=(G,T)=>[G,ge(G),T],q=G=>Ao(G)-1;f(n).quadUV(E(b,P),E(b,q(b)),E(M,q(M)),E(M,P),[b,P-Ao(b)],[b,-1],[M,-1],[M,P-Ao(M)])}function g(b,M,P,E,q,G){const T=(A,I)=>[A,ge(A)+q,I];ro(f(G),[T(b,E),T(b,Ao(b)-1-P),T(M,Ao(M)-1-P),T(M,E)],0,.25)}const v=34.18,z=(b,M)=>[b,ge(b)+.19,M];g(32.08,v-.08,0,-2.27,.17,a),ro(f(c),[z(32.08,-2.27),z(32.08,Ao(32.08)-1.081),z(v-.08,Ao(v-.08)-1.081),z(v-.08,-2.27)],.02);for(const b of[32,v-.08])g(b,b+.08,0,-2.27,.24,a);const S=(b,M)=>[b,ge(b)+.24,Ao(b)-1-M];ro(f(a),[S(32.08,.081),S(32.08,0),S(v-.08,0),S(v-.08,.081)],.07),g(v,Ce,0,-1.96,.17,a),r(34.18,Ce,-2.32,-1.91,2.27);const y=Ce-32.94;f(a).obox(32.94+y/2,.85,.985,-.1724,y*1.024,1,0,2.78),p(n,29.5,Ce,1,1.5,0,!0),r(24.24,25.01,1.04,1.23,2.08),r(26.02,28.65,1.04,1.23,2.08),r(24.24,24.44,1.23,3.43,2.08),r(24.24,28.65,3.14,3.43,5.68),d(e.timberDark,25.01,26.02,1.14,1.24,.5,2.68),Yn(f(e.painted),Array.from({length:31},(b,M)=>{const P=24.82+M*.047,E=2.91-.31*(P-25.5)**2;return[[P,2.66,.98],[P,E,.98],[P,E,1.32],[P,2.66,1.32]]}));for(const b of[24.9,26.02])d(a,b,b+.11,.986,1.31,.32,2.69);for(const[b,M]of[[24.24,24.9],[26.13,28.42]])d(a,b,M,1.006,1.262,2.61,2.716);d(a,24.207,24.47,1.262,3.19,2.61,2.716),r(29.84,32.04,.99,3.43,5.68),d(a,28.65,29.84,1.04,3.42,3.01,6.26),d(e.timberDark,28.65,29.84,1.92,3.42,.45,3.01),d(e.painted,28.65,29.84,.93,1.96,.45,.71),d(e.painted,28.65,29.84,1.22,1.96,.71,.87),d(a,28.42,28.65,1.04,3.43,.42,6.26),d(e.timberDark,32.04,32.94,.61,3.42,.45,2.7),d(a,32.04,32.94,.46,3.42,2.7,6.26),d(e.terracotta,32.04,32.94,.43,.66,.4,.57),d(a,31.91,32.04,.46,1.02,.31,6.26),d(a,32.94,33.05,.44,1.03,.31,6.26),u(28.65,29.84,.918,1.23,.71,.725),u(28.65,29.84,1.216,1.96,.87,.885),z3(e,f,d),t&&ri(f,e,o);for(const[b,M]of i){const P=new Yt(M.build(),b);P.name=b===n?"W2-clay":b===a?"W2-lime":b===c?"W2-earth":"W2-"+(Object.keys(e).find(E=>e[E]===b)??(b.name||"leaves")),P.castShadow=P.receiveShadow=!0,s.add(P)}return s}function P3(e,o){const t=new mo;t.name="W2-planting",t.position.set(Ue.ox,0,Ue.oz),t.rotation.y=Math.atan2(-Ue.az,Ue.ax);const s=new Map;ri(c=>(s.has(c)||s.set(c,new jt),s.get(c)),e,o);const n=new Set(Object.values(e)),a=Array.from(s,([c,i])=>{const f=new Yt(i.build(),c);return f.name="W2-"+(Object.keys(e).find(d=>e[d]===c)??"leaves"),f.castShadow=f.receiveShadow=!0,t.add(f),f});return s.clear(),t.userData.dispose=()=>{t.removeFromParent();for(const c of a)c.geometry.dispose(),n.has(c.material)||c.material.dispose()},t}function Na(e,o,t,s,n,a=n*.86){const[c,i]=n0(o,t,s);return{id:e,x:c,z:i,angle:Math.atan2(o.az,o.ax),along:n,across:a}}const{along:C1,across:L1}=Qe.pebbleMat,ui={id:"B0",lanes:Lo,rectangles:lo,mats:[Na("walkway",St,(C1[0]+C1[1])/2,(L1[0]+L1[1])/2,(C1[1]-C1[0])/2,(L1[1]-L1[0])/2),Na("inner",Ae,4.85,0,.76),Na("miguel",Le,4.9,0,.8)]};function Va(e){return{value:new zo(e.ox,e.oz,e.ax,e.az)}}function A3(e){const o=Ml(e);return{...o.uniforms,uElenaGrid:o.segment("B0","elena-north",0),uCervantesRise:o.segment("B0","cervantes",2),uEva:Va(Go),uSouth:Va(Be),uGateway:Va(Fe),uDeck:{value:new zo(Zt.x0,Zt.x1,Zt.z0,Zt.z1)}}}function Qs(e,o){const t=e.map(n=>n[0]),s=e.map(n=>n[1]);return{x0:Math.min(...t)-o,x1:Math.max(...t)+o,z0:Math.min(...s)-o,z1:Math.max(...s)+o}}function pi(e){return Qs(e.flatMap(({x0:o,x1:t,z0:s,z1:n})=>[[o,s],[t,n]]),0)}const Ts={cervantes:Tc(0),west:ne(2,0),eva:hs(0),east:hs(Ce),south:ys(0,0),alberto:ne(Gn,0)},an=[{id:"B0",bounds:c1,joins:["cervantes","east","south","alberto"],surface:ui},{id:"E1",bounds:Qs([Ts.alberto,ne(Fn,0)],6),joins:["alberto"]},{id:"W1",bounds:Qs([Ts.west,Ts.cervantes,ne(29,-2)],4),joins:["west","cervantes"]},{id:"D2",bounds:Qs([nn(-2,-2),nn(-2,10.5),nn(53,-2),nn(53,10.5),Ts.west,Ts.eva],3),joins:["west","eva"]},{id:"W2",bounds:Qs([Ts.eva,Ts.east],4),joins:["eva","east"]},{id:"MP2",bounds:Qs(Nn.flatMap(({a:e,b:o,l:t,r:s,t:n,s:a})=>[ys(e,t),ys(e,n),ys(o,s),ys(o,a)]),4),joins:["south"]}],i1=pi(an.map(e=>e.bounds)),T3={x0:-245,x1:-75,z0:-35,z1:135},mi=pi([T3,Q2,Qs([[i1.x0,i1.z0],[i1.x1,i1.z1]],12)]),I3=an.flatMap(e=>e.surface?[e.surface]:[]);function E3(e,o,t){const s=[{id:"W1",build:()=>jl(o,t)},{id:"W2",build:()=>P3(o,t)}],n=new Set(an.map(c=>c.id));if(n.size!==an.length)throw Error("Duplicate section ID");for(const[c,[i,f]]of Object.entries(Ts)){const d=an.filter(p=>p.joins.includes(c));if(d.length!==2||d.some(({bounds:p})=>i<p.x0||i>p.x1||f<p.z0||f>p.z1))throw Error("Unpaired or uncovered join "+c)}const a=s.map(({id:c,build:i})=>{if(!n.delete(c))throw Error("Unknown or duplicate garden "+c);const f=an.find(h=>h.id===c).bounds;let d;function p(){d==null||d.userData.dispose(),d=void 0}function m(h,r,u){const l=Math.hypot(Math.max(0,f.x0-h,h-f.x1),Math.max(0,f.z0-r,r-f.z1));if(!d&&l<=26)d=i(),e.add(d),d.updateWorldMatrix(!0,!0);else if(d&&l>(u?26:32))p();else return!1;return!0}return{update:m,release:p}});return{update(c,i,f=!1){let d=!1;for(const p of a)p.update(c,i,f)&&(d=!0);return d},dispose(){for(const c of a)c.release()}}}function D3(){const e=Fc.shadowmap_pars_fragment;if(e.includes("PILOT_PCSS"))return;const o=`
#ifndef PILOT_STANDARD // PILOT_PCSS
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
#else
float getShadow(`,t=e.indexOf("float getShadow("),s=e.indexOf(`
	}`,t)+3;Fc.shadowmap_pars_fragment=e.slice(0,t)+o+e.slice(t+16,s)+`
#endif
`+e.slice(s)}function q3(e,o,t,s){const n=s??i1,a=s??mi,c=new a0((n.x0+n.x1)/2,2,(n.z0+n.z1)/2);e.target.position.copy(c),e.target.updateMatrixWorld();const i=c.clone().addScaledVector(o,200);e.position.copy(i),e.updateMatrixWorld();const f=e.shadow.camera;f.position.copy(i),f.lookAt(c),f.updateMatrixWorld(!0);const d=f.matrixWorldInverse.copy(f.matrixWorld).invert(),p=s?[s]:an.map(P=>P.bounds);let m=1/0,h=-1/0,r=1/0,u=-1/0;const l=new a0;for(const P of p)for(const E of[P.x0-3,P.x1+3])for(const q of[P.z0-3,P.z1+3])for(const G of[s?-4:-.5,8])l.set(E,G,q).applyMatrix4(d),m=Math.min(m,l.x),h=Math.max(h,l.x),r=Math.min(r,l.y),u=Math.max(u,l.y);let w=1/0,x=-1/0;for(const P of[a.x0,a.x1])for(const E of[a.z0,a.z1])for(const q of[s?-4:-1,14])l.set(P,q,E).applyMatrix4(d),w=Math.min(w,-l.z),x=Math.max(x,-l.z);f.left=m,f.right=h,f.bottom=r,f.top=u,f.near=Math.max(.5,w-5),f.far=x+5,f.updateProjectionMatrix();const g=h-m,v=u-r,z=t/Math.max(g,v),S=Math.min(t,Math.max(256,Math.ceil(g*z/64)*64)),y=Math.min(t,Math.max(256,Math.ceil(v*z/64)*64));e.shadow.mapSize.set(S,y),e.shadow.map&&(e.shadow.map.dispose(),e.shadow.map=null);const b=f.far-f.near,M=Math.max(g,v)/t;return e.shadow.bias=-.05/b,e.shadow.normalBias=M*2.6,e.shadow.radius=1,Vt.uPcss.value.set(b,M,2*Math.tan(.265*Math.PI/180),14),{range:b,texelM:M}}const fr="villacana-pilot-settings-v2";class dr{constructor(o={}){it(this,"value");it(this,"listeners",[]);let t={};try{t=JSON.parse(localStorage.getItem(fr)??"{}")}catch{}this.value={...er,...t,...o},this.value.quality in _s||(this.value.quality=er.quality)}set(o,t){if(this.value[o]!==t){this.value[o]=t;try{localStorage.setItem(fr,JSON.stringify(this.value))}catch{}for(const s of this.listeners)s(this.value,o)}}on(o){this.listeners.push(o)}static defaultQuality(o){return o?"performance":"balanced"}}async function G3(){const{scene:e}=await new _i().loadAsync(x2("/models/plants/banana.glb"));return e.name="miguel-banana-1",e.position.set(Cs.x,Cs.soil-.012,Cs.z),e.rotation.y=Cs.turn*Math.PI/180,e.traverse(o=>{var n;if(!(o instanceof Yt))return;const t=o.material,s=t.name==="banana-leaf";o.material=It({key:t.name,params:{side:No,map:t.map,alphaTest:t.alphaTest},translucency:s,alphaTest:t.alphaTest,uniforms:{uAtlas:{value:t.map},uGlow:{value:t.emissiveMap??t.map}},surface:`
uniform sampler2D uAtlas;
uniform sampler2D uGlow;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s=newPS();
  vec4 texel=texture2D(uAtlas,uv);
  s.alpha=texel.a;
  s.emissive=texture2D(uGlow,uv).rgb*${(t.emissive.r*8).toFixed(3)};
  s.trans=${s?"0.6":"0.0"};
  s.rough=0.62;
  return s;
}`}),o.castShadow=o.receiveShadow=!0,(n=t.normalMap)==null||n.dispose(),o.material.addEventListener("dispose",()=>{var a;return(a=t.emissiveMap)==null?void 0:a.dispose()}),t.dispose()}),e}const l1=29.04,hn=Jt(to.lane.to,[to.lane.to[0]-to.lane.from[0],to.lane.to[1]-to.lane.from[1]]),vi=.0101,Zo=.742,R3=(e,o)=>n0(hn,-e+vi*o,o);function _3(e,o){if(Math.abs(e-hn.ox)>2.1||Math.abs(o-hn.oz)>2.1)return!1;const[t,s]=Pt(hn,e,o),n=-t+vi*s;return Math.abs(s)>=1.43||Math.abs(n)>=1.43?!1:n<-.705||n>.705&&Math.abs(s)>.705}function W3(e){const o=(t,s,n,a)=>{const c=a.map(([i,f])=>R3(i,s*f));s<0&&c.reverse(),t.horizontal(c,n);for(let i=0;i<c.length;i++){const[f,d]=c[i],[p,m]=c[(i+1)%c.length];t.quad([f,-.012,d],[p,-.012,m],[p,n,m],[f,n,d])}};for(const t of[1,-1]){const s=t>0,n=s?5.91:1.67,a=s?7.34:1.81,c=Zo,i=.886,f=i-.006;o(e.painted,t,s?.5:.208,[[c,c],[n,c],[n,i],[i,i],[i,a],[c,a]]),s?o(e.coir,t,.385,[[f,f],[n,f],[n,2.09],[1.93,2.09],[1.93,a],[f,a]]):o(e.coir,t,.138,[[f,f],[n,f],[n,a],[f,a]])}}function C3(e){const[,o,t]=Lo.find(i=>i.id==="cervantes").pts,s=Jt(o,[t[0]-o[0],t[1]-o[1]]),n=(i,f,d,p,m,h,r)=>{const[u,l,w,x]=xe(s,f,d,-m,-p),g=([v,z],S)=>[v,S,z];i.quad(g(x,h),g(w,h),g(w,r),g(x,r)),i.quad(g(l,h),g(u,h),g(u,r),g(l,r)),i.horizontal([u,l,w,x],r)};n(e.stucco,.9,6,1.9,2.16,-.02,1.85),n(e.painted,.91,5.99,1.87,2.19,1.85,1.91),Wo(e.painted,s,1.85,.91,5.99,-1.9,-1.87),Wo(e.painted,s,1.85,.91,5.99,-2.19,-2.16),n(e.painted,.9,6,1.93,2.13,1.91,1.97),n(e.painted,1.8,5.1,.75,.87,0,.2);const[a,c]=n0(s,3.45,-1.385);e.coir.obox(a,c,s.ax,s.az,4.55,1.045,-.01,.138)}function L3(e){const o=new jt,t=(a,c,i,f,d,p)=>{const[m,h]=n0(hn,-(a+c)/2,(i+f)/2);o.obox(m,h,hn.ax,hn.az,c-a,f-i,d,p)};o.seed=-1,t(.768,1.205,-Zo,Zo,-.006,.0015),o.seed=0,t(.9,1.06,-Zo,Zo,.0015,.003),o.seed=1,t(.9,.914,-Zo,Zo,.003,.006),t(1.046,1.06,-Zo,Zo,.003,.006);for(let a=0;a<=49;a++){const c=(a-24.5)*.03;t(.914,1.046,Math.max(-Zo,c-.008),Math.min(Zo,c+.008),.003,.006)}const s=It({key:"elena-corner-drain",surface:`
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
}`}),n=new Yt(o.build(),s);n.name="elena-corner-drain",n.receiveShadow=!0,e.add(n)}function Wo(e,o,t,s,n,a,c){e.horizontal(xe(o,s,n,a,c),t,!1)}function j3(e){const{from:o,to:t}=to.lane,s=Jt(o,[t[0]-o[0],t[1]-o[1]]),n=(y,b,M,P,E,q,G)=>{const[T,A]=n0(s,(b+M)/2,(P+E)/2);y.obox(T,A,s.ax,s.az,M-b,E-P,q,G)},a=(y,b,M,[P,E,q,G],[T,A,I,R])=>{n(y,P,E,q,G,b,M),P<T&&Wo(y,s,b,P,T,q,G),A<E&&Wo(y,s,b,A,E,q,G),q<I&&Wo(y,s,b,T,A,q,I),R<G&&Wo(y,s,b,T,A,R,G)};n(e.stucco,19.46,19.68,-2.15,-.935,-.02,1.89),a(e.painted,1.89,1.96,[19.43,19.71,-2.19,-.915],[19.46,19.68,-2.15,-.935]);const{sill:c,height:i,width:f}=to.gardenWindow,d=-1.5-f/2,p=-1.5+f/2,m=c+i;n(e.timberDark,19.675,19.715,d,p,c,m);for(let y=0;y<24;y++){const b=c+y*i/24;n(e.timberDark,19.713,19.73,d+.025,p-.025,b,b+i/24-.007),y>0&&Wo(e.timberDark,s,b,19.715,19.73,d+.025,p-.025)}n(e.painted,19.66,19.84,d-.045,p+.045,c-.075,c-.021),Wo(e.painted,s,c-.075,19.68,19.84,d-.045,p+.045),a(e.terra,c-.021,c+.005,[19.66,19.855,d-.053,p+.053],[19.66,19.84,d-.045,p+.045]);for(let y=0;y<=6;y++){const b=d+.02+y*(f-.04)/6;n(e.ironG,19.782,19.802,b-.009,b+.009,c,m)}for(const y of[c+.05,m-.055]){n(e.ironG,19.798,19.822,d,p,y,y+.023);for(const b of[d+.02,p-.02])n(e.ironG,19.672,19.8,b-.012,b+.012,y,y+.023)}const h=n0(s,18.55,1.16),r=n0(s,19.55,.819),u=r[0]-h[0],l=r[1]-h[1],w=Math.hypot(u,l);e.painted.obox((h[0]+r[0])/2,(h[1]+r[1])/2,u/w,l/w,w,.119,0,.202),n(e.painted,19.985,20.099,.826,1.11,0,.201),n(e.painted,19.95,20.431,1.043,1.43,1.679,1.741),Wo(e.painted,s,1.679,19.95,20.431,1.043,1.43),n(e.ironB,19.73,19.83,1.36,1.406,2.12,2.435),n(e.ironB,19.76,19.8,.947,1.377,2.364,2.395);const x=(y,b,M,P,E)=>n(y,19.78-b,19.78+b,.954-P,.954+P,M,E);x(e.ironB,.081,2.04,.081,2.066),x(e.ironB,.129,2.292,.129,2.316),x(e.ironB,.032,2.36,.032,2.431);const g=(y,b,M,P,E,q)=>{const G=(T,A,I,R=0)=>{const W=T%4<2?1:-1,D=(T+1)%4<2?1:-1,[_,j]=n0(s,19.78+W*A-D*R,.954+D*A+W*R);return[_,I,j]};for(let T=0;T<4;T++)if(y.quad(G(T,M,b),G(T+1,M,b),G(T+1,E,P),G(T,E,P)),q)for(const A of[T,T+1]){const I=A===T?q:-q,R=G(A,M+.002,b),W=G(A,M+.002,b,I),D=G(A,E+.002,P,I),_=G(A,E+.002,P);I>0?e.ironB.quad(R,W,D,_):e.ironB.quad(W,R,_,D)}};g(e.ceramic,2.065,.072,2.294,.112,.012),g(e.ironB,2.315,.121,2.369,.03,0),e.coir.obox((h[0]+r[0])/2+.15*s.cx,(h[1]+r[1])/2+.15*s.cz,u/w,l/w,w,.18,0,.174),n(e.coir,19.51,19.994,.864,1.34,0,.175),n(e.stucco,10.655,10.855,2.38,2.58,-.02,2.01),a(e.painted,2.01,2.075,[10.625,10.885,2.37,2.58],[10.655,10.855,2.38,2.58]);const v=l1,z=(y,b,M,P,E,q,G)=>n(y,v+b,v+M,P,E,q,G);z(e.stucco,-.565,.565,1.925,2.415,1.81,2.565),z(e.painted,-.565,.565,1.925,2.04,.34,1.82),z(e.painted,-.63,.63,1.57,2.02,.055,.37),Wo(e.painted,s,.055,v-.63,v+.63,1.57,2.02),a(e.terra,.37,.405,[v-.657,v+.657,1.546,2.02],[v-.63,v+.63,1.57,2.02]),z(e.terra,-.475,.475,1.805,1.95,1.365,1.404),Wo(e.terra,s,1.365,v-.475,v+.475,1.805,1.925),Wo(e.stucco,s,1.81,v-.565,v+.565,2.04,2.415),a(e.painted,2.485,2.585,[v-.6,v+.6,1.79,2.41],[v-.565,v+.565,1.925,2.41]);for(const y of[.46,1.14,1.98,2.39]){z(e.ironG,-.557,.557,1.606,1.629,y,y+.018);for(const b of[-.548,.548])z(e.ironG,b-.01,b+.01,1.615,1.932,y,y+.018)}const S=(y,b,M)=>{const[P,E]=n0(s,v+y,b);return[P,M,E]};for(let y=0;y<11;y++){const b=(y-5)*.109,M=y%2===1,P=(q,G)=>{const T=M?20:1,A=(I,R)=>{const W=Math.PI*(4*I/T+R/2+.25);return S(b+.013*Math.cos(W),1.608+.013*Math.sin(W),q+(G-q)*I/T)};for(let I=0;I<T;I++)for(let R=0;R<4;R++)e.ironG.quad(A(I,R),A(I+1,R),A(I+1,R+1),A(I,R+1))};if(!M){P(.4,2.409);continue}P(.4,1.526),P(1.654,2.409);const E=(q,G,T)=>{const A=Math.PI*q/8;return S(b+(.045+G)*Math.cos(A),T,1.59+(.069+G)*Math.sin(A))};for(let q=0;q<16;q++){for(const G of[1.598,1.618]){const T=G===1.618?q:q+1,A=2*q+1-T;e.ironG.quad(E(T,.008,G),E(A,.008,G),E(A,-.008,G),E(T,-.008,G))}for(const G of[-.008,.008]){const T=G<0?q:q+1,A=2*q+1-T;e.ironG.quad(E(T,G,1.618),E(A,G,1.618),E(A,G,1.598),E(T,G,1.598))}}}W3(e),C3(e),n(e.stucco,32.965,33.115,2.045,2.335,-.02,1.84),n(e.painted,32.96,33.13,2.025,2.35,1.84,1.945),n(e.stucco,36.54,37.035,-2.695,-2.065,-.02,1.845),n(e.painted,36.53,37.065,-2.71,-2.04,1.845,1.965),n(e.stucco,36.855,37.165,-3.555,-3.45,-.02,1.855),n(e.painted,36.84,37.18,-3.56,-3.445,1.855,1.975)}function B3(e,o){const t=new jt,s=(c,i,f,d,p,m)=>{const[h,r]=n0(o,l1+c,(f+d)/2);t.obox(h,r,o.ax,o.az,i,d-f,p,m)};t.seed=-1,s(0,.88,1.896,1.95,1.4,2.425);for(const c of[-.22,.22]){t.seed=0;for(const i of[c-.194,c+.194])s(i,.044,1.853,1.904,1.403,2.43);for(const i of[1.403,1.889,2.377]){s(c,.35,1.852,1.905,i,i+.052);const f=l1+c;i>1.404&&Wo(t,o,i,f-.172,f+.172,1.852,1.896)}for(let i=0;i<22;i++){t.seed=1+i+(c>0?22:0);const f=1.456+.039*i+(i>=11?.052:0),d=(m,h,r)=>{const[u,l]=n0(o,l1+c+m*.174,1.852+h);return[u,f+r,l]},p=(m,h,r,u)=>t.quad(d(1,m,h),d(-1,m,h),d(-1,r,u),d(1,r,u));p(0,0,0,.007),p(0,.007,.003,.0115),p(.003,.0115,.048,.034),p(.048,.024,0,0)}}const n=It({key:"elena-grille-shutter",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  vec2 lane = vec2(${o.ax},${o.az});
  vec2 p = wp.xz - vec2(${o.ox},${o.oz});
  float u = dot(p,lane) - ${l1};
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
}`}),a=new Yt(t.build(),n);a.name="elena-grille-shutter",a.castShadow=a.receiveShadow=!0,e.add(a)}function F3(e,o){const{from:t,to:s}=to.lane,n=Jt(t,[s[0]-t[0],s[1]-t[1]]);B3(e,n),L3(e);const a=(z,S,y)=>{const[b,M]=n0(n,z,S);return new a0(b,y,M)},c=gt(2461),i=new jt,f=[],d=[],p=new a0(0,1,0),m=(z,S,y,b)=>{const M=S.clone().sub(z).normalize(),P=new a0(-n.cx,0,-n.cz).cross(M).normalize(),E=M.clone().cross(P),q=(A,I,R)=>{const W=R*Math.PI/3;return A.clone().addScaledVector(P,I*Math.cos(W)).addScaledVector(E,I*Math.sin(W)).toArray()},G=z.clone().addScaledVector(M,-y*.55),T=S.clone().addScaledVector(M,b*.55);for(let A=0;A<6;A++)i.quad(q(G,y,A),q(G,y,A+1),q(T,b,A+1),q(T,b,A))},h=(z,S)=>{m(z,S,.007,.002);for(let y=0;y<9;y++){const b=z.clone().lerp(S,.2+.1*y),M=y*2.4+c()*.5,P=new a0(Math.cos(M),c()-.53,Math.sin(M)).normalize(),E=new Bs().setFromUnitVectors(p,P);E.multiply(new Bs().setFromAxisAngle(p,c()*Math.PI));const q=.061+.047*c();f.push(new Ye().compose(b,E,new a0(q,q,q))),d.push(new Dt(.066,.147,.031).multiplyScalar(.58+c()*.83))}},r=(z,S,y)=>{const b=new A1(z),M=6*(z.length-1),P=b.getPoints(M),E=new a0(-n.cx,0,-n.cz),q=P.map((G,T)=>{const A=b.getTangent(T/M),I=E.clone().cross(A).normalize(),R=A.clone().cross(I),W=ee.lerp(S,y,T/M)*(1+.06*Math.cos(1.2*T));return Array.from({length:10},(D,_)=>{const j=_*Math.PI/5+.016*T,C=W*(1+.09*Math.cos(3*j+.13*T));return G.clone().addScaledVector(I,C*Math.cos(j)).addScaledVector(R,C*Math.sin(j)).toArray()})});for(let G=1;G<q.length;G++){const T=q[G-1],A=q[G];for(let I=0;I<10;I++)i.quad(T[I],T[(I+1)%10],A[(I+1)%10],A[I])}return P},u=a(28.33,1.875,1.015),l=r([a(28.28,1.83,0),a(28.29,1.87,.48),a(28.31,1.89,.82),u,a(28.43,1.84,1.19),a(28.47,1.79,1.36),a(28.46,1.81,1.58),a(28.41,1.84,1.74),a(28.34,1.87,1.88)],.064,.026),w=[r([u,a(28.27,1.89,1.14),a(28.2,1.87,1.23),a(28.03,1.85,1.26),a(27.79,1.82,1.39)],.044,.019),r([l[24],a(28.49,1.77,1.24),a(28.53,1.73,1.37)],.022,.006),r([l[48],a(28.23,1.86,1.93),a(28.06,1.85,2.04),a(27.94,1.82,2.18),a(27.81,1.81,2.42)],.029,.012),r([l[43],a(28.43,1.78,1.96),a(28.39,1.76,2.11),a(28.32,1.79,2.32)],.019,.005),r([l[17],a(28.33,1.78,.99),a(28.24,1.77,1.15)],.015,.005)];for(const z of w)for(let S=0;S<7;S++){const y=z[Math.round((z.length-1)*(.13+.14*S))],b=new a0((c()-.5)*.27,c()*.22-.075,(c()-.5)*.27);h(y,y.clone().add(b).addScaledVector(new a0(n.cx,0,n.cz),-.105))}for(let z=0;z<13;z++){const S=18.65+.1*z,y=Math.max(1.04,1.32-.341*(S-18.55)),b=a(S,y,.15),M=a(S,y,.35+c()*.09);m(b,M,.016,.011);for(let P=0;P<11;P++){const E=P*2.4+c()*.3,q=a(S+.105*Math.cos(E),y+.15*Math.sin(E),.43+c()*.21);h(b.clone().lerp(M,.35+.065*P),q)}}const x=new Fo;x.setAttribute("position",new be([0,0,0,-.28,.36,-.075,-.19,.69,-.06,0,1,-.2,.19,.69,-.06,.28,.36,-.075,0,.47,.015],3)),x.setAttribute("uv",new be([.5,0,0,.36,.16,.69,.5,1,.84,.69,1,.36,.5,.47],2)),x.setIndex([0,1,6,1,2,6,2,3,6,3,4,6,4,5,6,5,0,6]),x.computeVertexNormals();const g=new zc(x,o.leaves,f.length);f.forEach((z,S)=>{g.setMatrixAt(S,z),g.setColorAt(S,d[S])});const v=new Yt(i.build(),o.bark);v.name="elena-grille-cane",g.name="elena-grille-leaves";for(const z of[v,g])z.castShadow=z.receiveShadow=!0,e.add(z)}const N3=new Set(X1.map(e=>e.id)),V3=new Set(["6465301UF1366N_part2","6465301UF1366N_part3","6465301UF1366N_part4","6465801UF1366N_part2","6465801UF1366N_part3"]),bt=(e,o,t)=>[e,o,t],At=(e,o,t)=>new a0(e,o,t);function U3(){const e=It({key:"x3-plaster-clean",surface:`
vec3 x3CleanBounce(vec3 albedo, vec3 wn, float strength) {
  float up = clamp(wn.y * 0.5 + 0.5, 0.0, 1.0);
  float warm = max(uSkyWarm, smoothstep(0.32, 0.14, uSunDir.y));
  vec3 skyMid = vec3(0.115, 0.138, 0.172);
  vec3 gndMid = vec3(0.155, 0.138, 0.114);
  vec3 skyGold = vec3(0.175, 0.122, 0.074);
  vec3 gndGold = vec3(0.195, 0.125, 0.068);
  vec3 skyCol = mix(skyMid, skyGold, warm);
  vec3 gndCol = mix(gndMid, gndGold, warm);
  float sunScale = mix(clamp(uSunDir.y * 1.15 + 0.45, 0.55, 1.15), 0.72, warm);
  return albedo * mix(gndCol, skyCol, up) * (strength * sunScale);
}
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float broad = fbm3(wp * 0.36);
  float fine = vnoise(wp * 7.0);
  vec3 warm = mix(vec3(0.90, 0.88, 0.83), vec3(0.96, 0.94, 0.90), broad);
  float foot = smoothstep(0.0, 0.22, uv.y);
  warm *= mix(0.82, 1.0, foot) * (0.97 + 0.05 * fine);
  s.albedo = warm;
  s.emissive = x3CleanBounce(s.albedo, wn, 1.08);
  s.rough = 0.87;
  s.height = 0.0005 * fine + 0.0003 * broad;
  return s;
}`});return e.name="x3-plaster-clean",e}function Bo(e){const o=[];for(const t of e){const s=o[o.length-1];(!s||Math.hypot(t[0]-s[0],t[1]-s[1])>.02)&&o.push([t[0],t[1]])}for(;o.length>1;){const t=o[0],s=o[o.length-1];if(Math.hypot(t[0]-s[0],t[1]-s[1])<=.02)o.pop();else break}return o}function Yo(e,o){return fo(e)>0===o?e:[...e].reverse()}function H3(e){if(e.length<3||e.length>10)return!1;let o=0;for(let t=0;t<e.length;t++){const s=e[t],n=e[(t+1)%e.length],a=e[(t+2)%e.length],c=(n[0]-s[0])*(a[1]-n[1])-(n[1]-s[1])*(a[0]-n[0]);if(Math.abs(c)<1e-4)continue;const i=c>0?1:-1;if(o===0)o=i;else if(o!==i)return!1}return o!==0}function es(e){let o=1/0;for(const[t,s]of e)o=Math.min(o,i0(t,s));return Number.isFinite(o)?o:-1}function v0(e,o,t,s,n,a,c,i,f,d=i){if(a<=1e-4||c<=1e-4||f<=i)return;const p=-n,m=s,h=a*.5,r=c*.5,u=(S,y)=>[o+s*S+p*y,t+n*S+m*y],l=u(-h,-r),w=u(h,-r),x=u(h,r),g=u(-h,r),v=i-d,z=(S,y)=>e.quad(bt(S[0],i,S[1]),bt(y[0],i,y[1]),bt(y[0],f,y[1]),bt(S[0],f,S[1]),0,v);z(w,l),z(x,w),z(g,x),z(l,g),e.quad(bt(l[0],f,l[1]),bt(g[0],f,g[1]),bt(x[0],f,x[1]),bt(w[0],f,w[1])),e.quad(bt(w[0],i,w[1]),bt(x[0],i,x[1]),bt(g[0],i,g[1]),bt(l[0],i,l[1]))}function ce(e,o,t,s,n,a,c=n,i=a,f=Math.min(n,c),d=e,p=e){const m=t[0]-o[0],h=t[1]-o[1],r=Math.hypot(m,h);if(r<.01||a<=n||i<=c)return;const u=m/r,w=-(h/r)*s*.5,x=u*s*.5,g=[o[0]-w,o[1]-x],v=[o[0]+w,o[1]+x],z=[t[0]-w,t[1]-x],S=[t[0]+w,t[1]+x],y=n-f,b=c-f;d.quadUV(bt(z[0],c,z[1]),bt(g[0],n,g[1]),bt(g[0],a,g[1]),bt(z[0],i,z[1]),[0,b],[r,y],[r,a-f],[0,i-f]),p.quadUV(bt(v[0],n,v[1]),bt(S[0],c,S[1]),bt(S[0],i,S[1]),bt(v[0],a,v[1]),[0,y],[r,b],[r,i-f],[0,a-f]),e.quadUV(bt(g[0],n,g[1]),bt(v[0],n,v[1]),bt(v[0],a,v[1]),bt(g[0],a,g[1]),[0,y],[s,y],[s,a-f],[0,a-f]),e.quadUV(bt(S[0],c,S[1]),bt(z[0],c,z[1]),bt(z[0],i,z[1]),bt(S[0],i,S[1]),[0,b],[s,b],[s,i-f],[0,i-f]),e.quad(bt(g[0],a,g[1]),bt(v[0],a,v[1]),bt(S[0],i,S[1]),bt(z[0],i,z[1])),e.quad(bt(z[0],c,z[1]),bt(S[0],c,S[1]),bt(v[0],n,v[1]),bt(g[0],n,g[1]))}function ye(e,o,t,s,n,a=n,c=.08){const i=t[0]-o[0],f=t[1]-o[1],d=Math.hypot(i,f);if(d<.01)return;const p=i/d,m=f/d,h=-m,r=p,u=.02,l=[o[0]-p*u,o[1]-m*u],w=[t[0]+p*u,t[1]+m*u],x=s*.5,g=s*.34,v=c*.42;Yn(e,[[bt(l[0]-h*x,n,l[1]-r*x),bt(l[0]-h*x,n+v,l[1]-r*x),bt(l[0]+h*x,n+v,l[1]+r*x),bt(l[0]+h*x,n,l[1]+r*x)],[bt(w[0]-h*x,a,w[1]-r*x),bt(w[0]-h*x,a+v,w[1]-r*x),bt(w[0]+h*x,a+v,w[1]+r*x),bt(w[0]+h*x,a,w[1]+r*x)]]),Yn(e,[[bt(l[0]-h*x,n+v,l[1]-r*x),bt(l[0]-h*g,n+c,l[1]-r*g),bt(l[0]+h*g,n+c,l[1]+r*g),bt(l[0]+h*x,n+v,l[1]+r*x)],[bt(w[0]-h*x,a+v,w[1]-r*x),bt(w[0]-h*g,a+c,w[1]-r*g),bt(w[0]+h*g,a+c,w[1]+r*g),bt(w[0]+h*x,a+v,w[1]+r*x)]])}function uo(e,o,t,s,n,a=[],c=s){const i=Bo(t),f=fo(i);if(i.length<3||Math.abs(f)<.1||n<=s)return;const d=f>0?i:[...i].reverse(),p=a.map(Bo).filter(r=>r.length>=3&&Math.abs(fo(r))>.05).map(r=>fo(r)<0?r:[...r].reverse());o.horizontal(d,n,!0,void 0,p),e.horizontal(d,s,!1,void 0,p);const m=s-c,h=(r,u)=>{const w=fo(r)>0===u?r:[...r].reverse();for(let x=0;x<w.length;x++){const g=w[x],v=w[(x+1)%w.length];Math.hypot(v[0]-g[0],v[1]-g[1])<1e-4||e.quad(bt(v[0],s,v[1]),bt(g[0],s,g[1]),bt(g[0],n,g[1]),bt(v[0],n,v[1]),0,m)}};h(d,!0);for(const r of p)h(r,!1)}function O3(e,o,t,s,n=[]){const a=Bo(t);if(a.length<3||Math.abs(fo(a))<.25)return;const c=Yo(a,!0),i=n.map(Bo).filter(f=>f.length>=3&&Math.abs(fo(f))>.1).map(f=>Yo(f,!1));for(let f=0;f<c.length;f++){const d=c[f],p=c[(f+1)%c.length],m=p[0]-d[0],h=p[1]-d[1],r=Math.hypot(m,h);if(r<.1)continue;const u=h/r,l=-m/r,w=(d[0]+p[0])*.5+u*.06,x=(d[1]+p[1])*.5+l*.06;v0(o,w,x,m/r,h/r,r+.16,.24,s-.06,s+.14)}if(i.length===0&&H3(c)){const[f,d]=pn(c),p=s+.12,m=s+.72,h=c.map(([u,l])=>[o0(u,f,.34),o0(l,d,.34)]),r=c.map(([u,l])=>{const w=u-f,x=l-d,g=Math.hypot(w,x)||1;return[u+w/g*.14,l+x/g*.14]});for(let u=0;u<c.length;u++){const l=(u+1)%c.length;e.quad(bt(r[l][0],p,r[l][1]),bt(r[u][0],p,r[u][1]),bt(h[u][0],m,h[u][1]),bt(h[l][0],m,h[l][1]))}e.horizontal(h,m,!0)}else uo(e,e,c,s+.02,s+.24,i)}function ur(e,o,t,s,n,a,c,i,f,d,p,m=!0){const h=o(e.base.glass),r=o(e.base.timberDark),u=o(e.plaster);v0(h,t+c*.02,s+i*.02,n,a,d,.04,f+.04,f+p-.04),v0(r,t+c*.032,s+i*.032,n,a,d+.06,.05,f,f+.05),v0(r,t+c*.032,s+i*.032,n,a,d+.06,.05,f+p-.05,f+p);for(const l of[-.5,0,.5])v0(r,t+n*(l*d)+c*.035,s+a*(l*d)+i*.035,n,a,.045,.05,f+.04,f+p-.04);if(v0(u,t+c*.055,s+i*.055,n,a,d+.14,.11,f-.05,f+.01),m){const l=d*.44;for(const w of[-1,1]){const x=w*(d*.5+l*.5+.03);v0(r,t+n*x+c*.04,s+a*x+i*.04,n,a,l,.04,f+.02,f+p-.02)}}}function fn(e,o,t,s,n,a,c,i,f,d,p,m,h=.035){v0(t(e),s+i*(h*.5),n+f*(h*.5),a,c,p+.05,h,d-m*.5-.025,d+m*.5+.025),v0(t(o),s+i*(h+.012),n+f*(h+.012),a,c,p,.024,d-m*.5,d+m*.5)}function Oe(e,o,t,s,n,a,c=n,i=a){const f=t[0]-o[0],d=t[1]-o[1],p=Math.hypot(f,d);if(p<.16)return;const m=a-.08,h=i-.08;if(m<=n+.05||h<=c+.05)return;const r=Math.min(.06,p*.15),u=f/p,l=d/p,w=[o[0]+u*r,o[1]+l*r],x=[t[0]-u*r,t[1]-l*r],g=Math.max(.02,s-.22);ce(e,w,x,g,n,m,c,h)}function pr(e,o){const t=Bo(e),s=Math.abs(fo(t));if(t.length<3||s<1)return null;const n=Yo(t,!0),a=n.length,c=[];for(let f=0;f<a;f++){const d=n[(f-1+a)%a],p=n[f],m=n[(f+1)%a],h=p[0]-d[0],r=p[1]-d[1],u=Math.hypot(h,r),l=m[0]-p[0],w=m[1]-p[1],x=Math.hypot(l,w);if(u<1e-4||x<1e-4)return null;const g=-r/u,v=h/u,z=-w/x,S=l/x,y=g+z,b=v+S,M=Math.hypot(y,b);if(M<.001)c.push([p[0]+g*o,p[1]+v*o]);else{const P=y/M,E=b/M,q=P*g+E*v,G=Ve(o/Math.max(.35,q),o*.5,o*2.4);c.push([p[0]+P*G,p[1]+E*G])}}if(fo(c)<Math.max(.25,s*.2))return null;for(const f of c)if(!_e(f[0],f[1],n))return null;return c}function dn(e,o,t,s,n=.14){const a=s-.08;if(a<=t+.1)return;const c=pr(o,n)??pr(o,n*.65);if(c){uo(e,e,c,t,a);return}const i=Yo(Bo(o),!0);for(let f=0;f<i.length;f++){const d=i[f],p=i[(f+1)%i.length],m=p[0]-d[0],h=p[1]-d[1],r=Math.hypot(m,h);if(r<.6)continue;const u=-h/r,l=m/r,w=m/r,x=h/r,g=[d[0]+w*.2+u*n,d[1]+x*.2+l*n],v=[p[0]-w*.2+u*n,p[1]-x*.2+l*n];_e((g[0]+v[0])*.5,(g[1]+v[1])*.5,i)&&ce(e,g,v,.04,t,a)}}function $3(e,o,t,s,n,a,c,i){const f=Math.hypot(s,n)||1,d=s/f,m=n/f,h=-d,r=c*.5,u=i*.5,l=bt(o-m*r,a-u,t-h*r),w=bt(o+m*r,a-u,t+h*r),x=bt(o+m*r,a+u,t+h*r),g=bt(o-m*r,a+u,t-h*r);e.quadUV(l,w,x,g,[0,0],[1,0],[1,1],[0,1])}function Vs(e,o,t,s,n,a,c,i,f,d,p=.024,m,h=.025){const r=Math.hypot(a,c)||1,u=a/r,l=c/r,w=l,x=-u;if(m){const g=Math.max(.014,p-.004);v0(o(m),s+u*(g*.5+.002),n+l*(g*.5+.002),w,x,f+h*2,g,i-d*.5-h,i+d*.5+h)}$3(o(e.sign(t)),s+u*p,n+l*p,u,l,i,f,d)}function Y3(e,o,t,s,n,a,c){const i=Math.hypot(n,a)||1,f=n/i,d=a/i,p=-d,m=f,h=o(e.base.ironBlack),r=o(e.base.timberDark),u=1.65;for(const l of[-.72,.72]){const w=t+p*l,x=s+m*l;v0(h,w+f*.2,x+d*.2,p,m,.055,.06,c-.06,c+.44),v0(h,w-f*.22,x-d*.22,p,m,.055,.06,c-.06,c+.44),v0(h,w-f*.01,x-d*.01,p,m,.05,.48,c+.41,c+.46),v0(h,w+f*.02,x+d*.02,p,m,.045,.42,c+.61,c+.65),v0(h,w+f*.2,x+d*.2,p,m,.045,.045,c+.44,c+.63),W0(h,At(w-f*.22,c+.42,x-d*.22),At(w-f*.31,c+.86,x-d*.31),.022,.018,6)}v0(h,t,s,p,m,u-.16,.04,c+.38,c+.42);for(const l of[.18,.06,-.06,-.18])v0(r,t+f*l,s+d*l,p,m,u,.085,c+.44,c+.475);for(const[l,w]of[[-.24,.56],[-.27,.69],[-.3,.82]])v0(r,t+f*l,s+d*l,p,m,u,.045,c+w-.04,c+w+.04)}function mr(e,o,t,s,n,a,c=1.36,i=1.02,f=1.32){const d=o(e.greyBin),p=o(e.base.ironBlack),m=o(e.base.steel),h=i0(t,s),r=-a,u=n,l=.1;for(const g of[-c*.38,c*.38])for(const v of[-i*.36,i*.36]){const z=t+n*g+r*v,S=s+a*g+u*v;v0(p,z,S,n,a,.18,.08,h-.01,h+l*2)}const w=h+l*1.8,x=h+f-.14;v0(d,t,s,n,a,c,i,w,x,h),v0(d,t,s,n,a,c+.08,i+.08,x-.08,x+.02,h);for(const g of[-c*.28,0,c*.28])v0(d,t+n*g,s+a*g,n,a,.06,i+.05,w+.08,x-.08,h);v0(p,t,s,n,a,c+.04,i+.04,x+.02,x+.12),v0(p,t,s,n,a,c-.08,i-.14,x+.12,h+f);for(const g of[-1,1])v0(m,t+n*(g*(c*.5+.05)),s+a*(g*(c*.5+.05)),n,a,.08,.08,x-.24,x-.16)}function X3(e,o,t,s,n,a,c,i,f,d,p){const m=o(e.plaster),h=o(e.base.glass),r=o(e.base.timberDark),u=o(e.base.ironGreen),l=d*.5,w=f+p-l,x=10;for(let v=0;v<x;v++){const z=-l+d*v/x,S=-l+d*(v+1)/x,y=(z+S)*.5,b=Math.sqrt(Math.max(0,l*l-y*y)),M=S-z+.004;v0(h,t+n*y+c*.02,s+a*y+i*.02,n,a,M,.04,f+.03,w+b);const P=l+.07,E=Math.sqrt(Math.max(0,P*P-y*y));v0(m,t+n*y+c*.04,s+a*y+i*.04,n,a,M+.01,.06,w+b,w+E)}v0(m,t+c*.06,s+i*.06,n,a,d+.2,.12,f-.07,f+.02);for(const v of[-1,1])v0(r,t+n*(v*(l+.02))+c*.03,s+a*(v*(l+.02))+i*.03,n,a,.05,.05,f,w);const g=.065;for(const v of[-.72,-.36,0,.36,.72]){const z=v*l,S=w+Math.sqrt(Math.max(0,l*l-z*z))-.02;W0(u,At(t+n*z+c*g,f+.01,s+a*z+i*g),At(t+n*z+c*g,S,s+a*z+i*g),.012,.012,6)}for(const v of[f+.35,w])W0(u,At(t-n*l+c*g,v,s-a*l+i*g),At(t+n*l+c*g,v,s+a*l+i*g),.012,.012,6)}function An(e,o,t,s,n,a,c,i,f,d,p,m=.22){const h=o(e.plaster),r=o(e.base.glass),u=o(e.base.ironBlack),l=o(e.base.timberDark),w=d*.5,x=Math.min(w,p*m),g=f+p-x,v=10;for(let z=0;z<v;z++){const S=-w+d*z/v,y=-w+d*(z+1)/v,b=(S+y)*.5,M=y-S+.004,P=b/w,E=g+x*Math.sqrt(Math.max(0,1-P*P));v0(u,t+n*b+c*.018,s+a*b+i*.018,n,a,M,.036,f+.02,E),v0(r,t+n*b+c*.032,s+a*b+i*.032,n,a,M,.022,f+.05,E-.03);const q=w+.08,G=b/q,T=g+(x+.08)*Math.sqrt(Math.max(0,1-G*G));v0(h,t+n*b+c*.048,s+a*b+i*.048,n,a,M+.012,.08,E,T)}for(const z of[-1,1])v0(h,t+n*(z*(w+.045))+c*.042,s+a*(z*(w+.045))+i*.042,n,a,.09,.075,f,g+.02),v0(l,t+n*(z*(w-.02))+c*.038,s+a*(z*(w-.02))+i*.038,n,a,.036,.035,f+.03,g);v0(l,t+c*.04,s+i*.04,n,a,.036,.035,f+.03,f+p-.04),v0(h,t+c*.06,s+i*.06,n,a,d+.2,.12,f-.055,f+.015),v0(u,t+c*.04,s+i*.04,n,a,d+.14,.04,f-.075,f-.055)}function Z3(e,o){const t=xc.planters.find(h=>h.id==="cervantes-east-north-thuja-planter");if(!t)throw new Error("Cervantes thuja planter is missing from data/cervantes_lane_edges.json");const s=o(e.plaster),n=o(e.base.soil),[a,c]=t.s,i=t.wall*.5,f=t.o[0]-i,d=t.o[1]+i,p=(f+d)*.5,m=(h,r,u,l,w)=>{const x=ne(h[0],h[1]),g=ne(r[0],r[1]),v=i0(x[0],x[1]),z=i0(g[0],g[1]);ce(u,x,g,l,v-.3,v+w,z-.3,z+w)};m([a,f],[c,f],s,t.wall,t.height),m([a,d],[c,d],s,t.wall,t.height),m([a+i,f-i],[a+i,d+i],s,t.wall,t.height),m([c-i,f-i],[c-i,d+i],s,t.wall,t.height),m([a+i,p],[c-i,p],n,Math.abs(f-d)-t.wall,t.height-.06)}function K3(e,o,t){const s=o(e.base.ironBlack),n=o(e.base.steel),[a,c]=po.wall.points,i=qo(po.wall.top),f=.26,d=Math.max(1,Math.round(o1/12)),p=(c[0]-a[0])/o1,m=(c[1]-a[1])/o1,h=Array.from({length:d+1},(S,y)=>{const b=y/d,M=o0(a[0],c[0],b),P=o0(a[1],c[1],b),E=f*.5;return{u:b*o1,g:i0(M,P),left:[M+m*E,P-p*E],right:[M-m*E,P+p*E]}}),r=(S,y,b,M,P,E)=>t.quadUV(bt(S[0],y-.3,S[1]),bt(M[0],P-.3,M[1]),bt(M[0],i,M[1]),bt(S[0],i,S[1]),[b,-.3],[E,-.3],[E,i-P],[b,i-y]);for(let S=0;S<d;S++){const y=h[S],b=h[S+1];r(b.left,b.g,b.u,y.left,y.g,y.u),r(y.right,y.g,y.u,b.right,b.g,b.u)}const u=h[0],l=h[d];r(u.left,u.g,0,u.right,u.g,f),r(l.right,l.g,0,l.left,l.g,f),ye(t,a,c,f+.08,i,i,.09);const w=Math.min(...h.map(S=>S.g))-.3;Oe(o(e.plaster),a,c,f,w,i);const x=So.ax,g=So.az,v=-So.cx,z=-So.cz;for(const S of[-2.5,-3.25,-4,-4.75,-5.5]){const[y,b]=Ge(S,f*.5),P=i0(y,b)+.16,E=.24;v0(t,y+v*.01,b+z*.01,x,g,E+.07,.03,P-.035,P+E+.035),v0(s,y+v*.022,b+z*.022,x,g,E,.024,P,P+E);for(const q of[.33,.67])v0(n,y+v*.034,b+z*.034,x,g,E-.02,.014,P+E*q-.01,P+E*q+.01)}}function J3(e,o,t){const s=o(e.plaster),n=o(e.base.terracotta),a=po.gatehouse.ring,[c,i]=pn(a),f=i0(c,i),d=es(a),p=f+po.gatehouse.height;uo(t,t,a,d-.3,p,[],f),dn(s,a,d-.3,p,.14);const m=Yo(Bo(a),!0);for(let h=0;h<m.length;h++){const r=m[h],u=m[(h+1)%m.length],l=u[0]-r[0],w=u[1]-r[1],x=Math.hypot(l,w),g=w/x,v=-l/x;v0(n,(r[0]+u[0])*.5+g*.05,(r[1]+u[1])*.5+v*.05,l/x,w/x,x+.16,.16,p-.14,p-.03),ye(t,r,u,.3,p,p,.1)}for(const h of To.windows){const r=a[h.face[0]],u=a[h.face[1]],l=u[0]-r[0],w=u[1]-r[1],x=Math.hypot(l,w),g=l/x,v=w/x;let z=w/x,S=-l/x;const y=o0(r[0],u[0],h.along),b=o0(r[1],u[1],h.along);(y-c)*z+(b-i)*S<0&&(z=-z,S=-S),X3(e,o,y,b,g,v,z,S,f+h.sill,h.width,h.height)}{const h=To.plaque,r=a[h.face[0]],u=a[h.face[1]],l=u[0]-r[0],w=u[1]-r[1],x=Math.hypot(l,w),g=l/x,v=w/x;let z=w/x,S=-l/x;const y=o0(r[0],u[0],h.along),b=o0(r[1],u[1],h.along);(y-c)*z+(b-i)*S<0&&(z=-z,S=-S),fn(e.base.ceramicWhite,e.base.ceramicBlue,o,y,b,g,v,z,S,f+h.y,h.width,h.height)}for(const h of To.wings){const r=h.from,u=h.to,l=i0(r[0],r[1]),w=i0(u[0],u[1]);ce(t,r,u,h.thickness,l-.3,l+h.heights[0],w-.3,w+h.heights[1],Math.min(l,w)),ye(t,r,u,h.thickness+.06,l+h.heights[0],w+h.heights[1],.07),Oe(s,r,u,h.thickness,l-.3,l+h.heights[0],w-.3,w+h.heights[1])}{const[h,r]=To.plinth.at,[u,l]=To.plinth.face,w=Math.hypot(u,l)||1,x=u/w,g=l/w,v=-g,z=x,S=i0(h,r),y=To.plinth.width,b=To.plinth.height,M=To.plinth.depth;v0(t,h,r,v,z,y,M,S-.3,S+b,S),v0(s,h,r,v,z,y-.16,M-.16,S-.3,S+b-.06,S),v0(t,h,r,v,z,y+.08,M+.08,S+b,S+b+.06,S),Vs(e,o,"picasso",h+x*(M*.5),r+g*(M*.5),x,g,S+b-.21,1.14,.24,.02,e.base.ceramicWhite,.012)}{const h=To.pillar,[r,u]=[-111.8,-64.1],[l,w]=h.face,x=Math.hypot(l,w)||1,g=l/x,v=w/x,z=-v,S=g,y=i0(r,u)+.22,b=.38,M=1.55;v0(s,r,u,z,S,b,b,y-.5,y+M,y),v0(s,r,u,z,S,b+.07,b+.07,y+M,y+M+.055,y);const P=r+g*(b*.5),E=u+v*(b*.5);fn(e.base.ironBlack,e.base.ceramicWhite,o,P,E,z,S,g,v,y+M*.68,b*.72,.22,.018),fn(e.base.ceramicWhite,e.disabledBlue,o,P,E,z,S,g,v,y+M*.48,b*.66,.13,.018)}{const h=[[-153,-43],[-138,-52],[-129,-57.1],[-121.6,-61.2],[-119.9,-62.28],[-118.4,-63.2],[-117.1,-64.15],[-115.8,-65.25],[-113.6,-66.3]];for(let G=0;G+1<h.length;G++){const T=h[G],A=h[G+1],I=i0(T[0],T[1]),R=i0(A[0],A[1]),W=I+2.05,D=R+2.05;ce(t,T,A,.26,I-.35,W,R-.35,D,Math.min(I,R)),ye(t,T,A,.32,W,D,.07),Oe(s,T,A,.26,I-.35,W,R-.35,D)}const r=To.juanGrisMouth,[u,l]=r.plaque.face,w=-l,x=u,[g,v]=r.plaque.at,z=i0(g,v);Vs(e,o,"juangris",g+u*.13,v+l*.13,u,l,z+r.plaque.y+.14,r.plaque.width,r.plaque.height,.025,e.base.ceramicWhite,.012);const[S,y]=r.planter.at,b=i0(S,y);v0(t,S,y,w,x,r.planter.width,r.planter.depth,b-.25,b+r.planter.height,b),v0(o(e.base.soil),S,y,w,x,r.planter.width-.14,r.planter.depth-.14,b+r.planter.height-.04,b+r.planter.height+.02);const[M,P]=r.cctv.at,E=i0(M,P),q=o(e.base.steel);W0(q,At(M,E-.2,P),At(M,E+r.cctv.poleHeight+.6,P),.025,.022,8),v0(o(e.base.painted),M+u*.1,P+l*.1,w,x,.14,.16,E+r.cctv.poleHeight+.48,E+r.cctv.poleHeight+.6)}{const h=o(e.base.ironBlack),r=o(e.base.glass),u=[-108.34,-73.47],l=.918,w=-.397,x=-.397,g=-.918,v=-x,z=-g,S=(H,Q)=>[u[0]+l*H+x*Q,u[1]+w*H+g*Q],y=S(4,4.4),b=S(30.5,4.4),M=i0(y[0],y[1]),P=i0(b[0],b[1]);ce(t,y,b,.26,M-.7,M+1.25,P-.7,P+1.25,Math.min(M,P)),ye(t,y,b,.32,M+1.25,P+1.25,.06),Oe(s,y,b,.26,M-.7,M+1.25,P-.7,P+1.25);const E=S(17.5,11.05),q=i0(E[0],E[1]),G=24,T=8.5,A=7.4;v0(t,E[0],E[1],l,w,G,T,q-1,q+A,q),v0(s,E[0],E[1],l,w,G-.32,T-.32,q-1,q+A-.1,q);const I=S(17.5-G*.5,6.8),R=S(17.5+G*.5,6.8),W=S(17.5-G*.5,15.3),D=S(17.5+G*.5,15.3),_=q+A+.42;for(const[H,Q]of[[I,R],[R,D],[D,W],[W,I]])ce(t,H,Q,.3,q+A-.05,_),ye(t,H,Q,.38,_,_,.07);const j=S(25.2,11.4),C=A+1.35;v0(t,j[0],j[1],l,w,7.2,7.6,q+A-.2,q+C,q),v0(t,j[0],j[1],l,w,7.46,7.86,q+C,q+C+.08,q);const F=S(22.6,6.8),O=i0(F[0],F[1]);v0(h,F[0]+v*.03,F[1]+z*.03,l,w,2.35,.08,O-.05,O+2.55),v0(t,F[0]+v*.08,F[1]+z*.08,l,w,2.65,.14,O+2.55,O+2.75),v0(h,F[0]+v*.03,F[1]+z*.03,l,w,1.85,.08,O+3.45,O+5.75),v0(r,F[0]+v*.05,F[1]+z*.05,l,w,1.68,.04,O+3.5,O+5.68),v0(t,F[0]+v*.34,F[1]+z*.34,l,w,2.25,.68,O+3.28,O+3.45);const V=[F[0]-l*1.05+v*.62,F[1]-w*1.05+z*.62],N=[F[0]+l*1.05+v*.62,F[1]+w*1.05+z*.62];W0(h,At(V[0],O+4.42,V[1]),At(N[0],O+4.42,N[1]),.022,.022,6);for(let H=0;H<=6;H++){const Q=H/6,h0=o0(V[0],N[0],Q),x0=o0(V[1],N[1],Q);W0(h,At(h0,O+3.45,x0),At(h0,O+4.42,x0),.012,.012,5)}for(const H of[10.5,16.5]){const Q=S(H,6.8);An(e,o,Q[0],Q[1],l,w,v,z,q+4.15,1.25,1.35,.16)}}}function Q3(e,o,t){const s=o(e.plaster),n=o(e.binDado),a=o(e.concrete),c=o(e.base.timberGreen),i=o(e.base.ironGreen),f=o(e.base.ironBlack),d=o(e.base.steel),p=o(e.base.lifeRing),m=o(e.base.glass),h=o(e.base.painted),r=Ne.binYard,u=r.front[0],l=r.front[1],w=r.northEnd[1],x=r.southEnd[1],g=r.roadFace[0],v=r.roadFace[1],z=i0((u[0]+l[0])*.5,(u[1]+l[1])*.5),S=z+2.65,y=r.thickness;uo(a,a,[u,l,w,g,v],z-.3,z+.02,[],z);{const[P,E]=Ge(-11,-1.6),[q,G]=Ge(-3,-1.6);ce(f,[P,E],[q,G],.12,z-.02,z+.03)}const M=(P,E,q)=>{const G=Math.hypot(E[0]-P[0],E[1]-P[1])||1;return[P[0]+(E[0]-P[0])*q/G,P[1]+(E[1]-P[1])*q/G]};{const P=Math.hypot(l[0]-u[0],l[1]-u[1]),E=(l[0]-u[0])/P,q=(l[1]-u[1])/P,G=q,T=-E,A=r.doorway.at-r.doorway.width*.5,I=r.doorway.at+r.doorway.width*.5,R=z+r.doorway.height,W=M(u,l,A),D=M(u,l,I);ce(t,u,W,y,z-.3,S,z-.3,S,z,t,n),ce(t,D,l,y,z-.3,S,z-.3,S,z,t,n),ce(t,W,D,y,R,S,R,S,z,t,n),ye(t,u,l,y+.06,S,S,.07),Oe(s,u,W,y,z-.3,S),Oe(s,D,l,y,z-.3,S),Oe(s,W,D,y,R,S);const _=M(u,l,r.doorway.at);v0(f,_[0],_[1],E,q,r.doorway.width,.08,z-.05,R);for(const C of[-1,1]){const F=C*(r.doorway.width*.25);v0(c,_[0]+E*F+G*.03,_[1]+q*F+T*.03,E,q,r.doorway.width*.48,.05,z+.02,R-.02),v0(d,_[0]+E*(C*.08)+G*.065,_[1]+q*(C*.08)+T*.065,E,q,.025,.035,z+.95,z+1.15)}const j=(C,F)=>{const[O,V]=M(u,l,C);return[O+G*(y*.5),V+T*(y*.5),z+F]};{const[C,F,O]=j(5.5,1.93);Vs(e,o,"rubbish",C,F,G,T,O,.72,.92,.026,e.base.steel,.018)}{const[C,F,O]=j(7.6,1.69);Vs(e,o,"moto-p",C,F,G,T,O,.54,.54,.022,e.base.ceramicWhite,.008)}{const[C,F,O]=j(8.9,1.28);v0(p,C+G*.09,F+T*.09,E,q,.37,.18,O-.38,O+.38),v0(m,C+G*.185,F+T*.185,E,q,.16,.02,O+.04,O+.24);const[V,N,H]=j(8.95,2.06);Vs(e,o,"extintor",V,N,G,T,H,.26,.34,.022,e.base.ceramicWhite,.008)}for(const C of[6.3,7.35,8.4]){const[F,O]=M(u,l,C),V=i0(F,O),N=.76,H=.16,Q=F+G*(y*.5),h0=O+T*(y*.5);v0(f,Q+G*.009,h0+T*.009,E,q,N,.02,V+.005,V+H),v0(t,Q+G*.02,h0+T*.02,E,q,N+.16,.032,V+H,V+H+.04);for(const x0 of[-1,1])v0(t,Q+E*(x0*(N*.5+.045))+G*.02,h0+q*(x0*(N*.5+.045))+T*.02,E,q,.09,.032,V-.02,V+H+.04)}{const[C,F,O]=j(3.24,1.97);v0(h,C+G*.06,F+T*.06,E,q,.3,.12,O-.23,O+.23),v0(p,C+G*.115,F+T*.115,E,q,.2,.02,O-.15,O+.15)}{const[C,F]=M(u,l,9.1);v0(t,C+G*(y*.5+.25),F+T*(y*.5+.25),E,q,1,.5,z-.25,z+.45,z),v0(o(e.base.soil),C+G*(y*.5+.25),F+T*(y*.5+.25),E,q,.86,.36,z+.41,z+.46)}}{const P=Math.min(i0(l[0],l[1]),i0(w[0],w[1]));ce(t,l,w,y,P-.3,S,P-.3,S,z,t,n),ye(t,l,w,y+.06,S,S,.07),Oe(s,l,w,y,P-.3,S)}{const P=i0(u[0],u[1]),E=i0(x[0],x[1]);ce(t,u,x,y,P-.3,S,E-.3,S,z,n,t),ye(t,u,x,y+.06,S,S,.07),Oe(s,u,x,y,P-.3,S,E-.3,S)}{const P=g[0]-w[0],E=g[1]-w[1],q=Math.hypot(P,E),G=P/q,T=E/q,A=-T,I=G,R=[w[0]+A*.16,w[1]+I*.16],W=[g[0]+A*.16,g[1]+I*.16];ce(n,R,W,.06,z-.05,Math.min(S,qo(po.wall.top)),z-.05,Math.min(S,qo(po.wall.top)),z,n,n);const[D,_]=Ge(-.75,-.2);fn(e.base.ironBlack,e.base.ceramicWhite,o,D,_,G,T,A,I,z+1.45,.7,.68)}{const P=Math.hypot(v[0]-g[0],v[1]-g[1]),E=(v[0]-g[0])/P,q=(v[1]-g[1])/P,G=q,T=-E,A=Math.min(i0(g[0],g[1]),i0(v[0],v[1])),I=r.streetDoor,R=Math.max(.02,I.at-I.width*.5),W=Math.min(P-.02,I.at+I.width*.5),D=M(g,v,R),_=M(g,v,W),j=A+I.height;R>.05&&(ce(t,g,D,y,A-.3,S,A-.3,S,z,t,n),Oe(s,g,D,y,A-.3,S)),P-W>.05&&(ce(t,_,v,y,A-.3,S,A-.3,S,z,t,n),Oe(s,_,v,y,A-.3,S)),ce(t,D,_,y,j,S,j,S,z,t,n),ye(t,g,v,y+.06,S,S,.07),Oe(s,D,_,y,j,S);const C=M(g,v,I.at);v0(f,C[0],C[1],E,q,I.width,.08,A-.05,j),v0(c,C[0]+G*(y*.5+.04),C[1]+T*(y*.5+.04),E,q,I.width+.1,.06,A+.02,j+.02);for(let N=-3;N<=3;N++){const H=N*(I.width/7);v0(i,C[0]+E*H+G*(y*.5+.075),C[1]+q*H+T*(y*.5+.075),E,q,.03,.018,A+.04,j)}const F=[g[0]-E*1.65+G*(y*.5+.09),g[1]-q*1.65+T*(y*.5+.09)],O=[v[0]-E*.35+G*(y*.5+.09),v[1]-q*.35+T*(y*.5+.09)];ce(f,F,O,.14,j+.02,j+.14);for(const N of[-.52,.52])v0(d,C[0]+E*N+G*(y*.5+.08),C[1]+q*N+T*(y*.5+.08),E,q,.09,.08,j-.04,j+.09);const V=M(g,v,1.9);v0(h,V[0]+G*(y*.5+.04),V[1]+T*(y*.5+.04),E,q,.14,.08,A+1.15,A+1.38),v0(f,V[0]+G*(y*.5+.07),V[1]+T*(y*.5+.07),E,q,.16,.14,A+2.38,A+2.52)}{const P=u,E=[-41.6,30.35],q=i0(P[0],P[1]),G=i0(E[0],E[1]),T=2.05,A=1.55;ce(t,P,E,.24,q-.3,q+T,G-.3,G+A,Math.min(q,G)),ye(t,P,E,.3,q+T,G+A,.07),Oe(s,P,E,.24,q-.3,q+T,G-.3,G+A);const I=E[0]-P[0],R=E[1]-P[1],W=Math.hypot(I,R),D=I/W,_=R/W,j=-_,C=D,F=o(e.base.pot),O=o(e.base.soil),V=o(e.leaf);V.seed=.65;for(let N=0;N<5;N++){const H=.14+N*.18,Q=o0(P[0],E[0],H)+j*.2,h0=o0(P[1],E[1],H)+C*.2,p0=i0(Q,h0)+1.05+N%2*.26;v0(F,Q,h0,D,_,.2,.16,p0-.16,p0-.04),v0(F,Q,h0,D,_,.26,.2,p0-.04,p0+.06),v0(O,Q,h0,D,_,.21,.15,p0+.04,p0+.08),v0(V,Q+j*.02,h0+C*.02,D,_,.24,.18,p0+.07,p0+.24)}}}function t5(e,o,t){const s=o(e.plaster),n=o(e.base.roof),a=o(e.maroonMetal),c=o(e.base.ironBlack),i=o(e.base.ironGreen),f=o(e.greyBin),d=o(e.base.steel),p=o(e.base.timberDark),m=o(e.base.timberBench),h=o(e.base.painted),r=Ne.recess.points,u=qo(Ne.recess.top);for(let l=0;l+1<r.length;l++){const w=r[l],x=r[l+1],g=i0(w[0],w[1]),v=i0(x[0],x[1]);ce(t,w,x,Ne.recess.thickness,g-.3,u,v-.3,u,Math.min(g,v)),ye(t,w,x,Ne.recess.thickness+.06,u,u,.07)}{const l=r[0],w=r[1],x=w[0]-l[0],g=w[1]-l[1],v=Math.hypot(x,g),z=x/v,S=g/v,y=S,b=-z,M=[l[0]+z*.65+y*.34,l[1]+S*.65+b*.34],P=[w[0]-z*.75+y*.34,w[1]-S*.75+b*.34],E=i0(M[0],M[1])+.12,q=i0(P[0],P[1])+.12,G=.44;ce(t,M,P,.42,E-.3,E+G,q-.3,q+G,Math.min(E,q)),ye(t,M,P,.5,E+G,q+G,.07),Oe(s,M,P,.42,E-.3,E+G,q-.3,q+G);for(const T of[.16,.22]){const A=l[0]+z*.155+y*T,I=l[1]+S*.155+b*T;W0(h,At(A,E-.1,I),At(A,u-.04,I),.02,.02,8)}}{const l=Ne.buildings[0],w=l.ring,x=qo(l.top),g=es(w),[v,z]=pn(w),S=i0(v,z)+.12;uo(s,s,w,g-.3,x,[],S);const y=Yo(Bo(w),!0),b=y.map(([H,Q])=>{const h0=H-v,x0=Q-z,p0=Math.hypot(h0,x0)||1;return[H+h0/p0*.18,Q+x0/p0*.18]}),M=y.map(([H,Q])=>[o0(H,v,.32),o0(Q,z,.32)]);uo(n,n,b,x-.06,x+.05);for(let H=0;H<b.length;H++){const Q=(H+1)%b.length;n.quad(bt(b[Q][0],x+.05,b[Q][1]),bt(b[H][0],x+.05,b[H][1]),bt(M[H][0],x+.24,M[H][1]),bt(M[Q][0],x+.24,M[Q][1]))}n.horizontal(M,x+.24,!0);const P=w[3],E=w[2],q=E[0]-P[0],G=E[1]-P[1],T=Math.hypot(q,G),A=q/T,I=G/T,R=I,W=-A,D=Math.min(i0(P[0],P[1]),i0(E[0],E[1]))+.12,_=(H,Q,h0,x0)=>{const p0=P[0]+A*H,q0=P[1]+I*H,j0=Math.min(D+h0,x-.16);v0(c,p0+R*.02,q0+W*.02,A,I,Q+.08,.05,D,j0+.04,D),v0(a,p0+R*.036,q0+W*.036,A,I,Q,.04,D+.02,j0,D),x0&&v0(c,p0+R*.058,q0+W*.058,A,I,.03,.02,D+.02,j0),fn(e.base.ironBlack,e.yellowBin,o,p0+A*(Q*.26)+R*.055,q0+I*(Q*.26)+W*.055,A,I,R,W,(D+j0)*.56,.18,.22,.018)};_(1.42,1.78,2.04,!0),_(3.38,.94,1.88,!1);const j=w[0],C=w[1],F=1.15,O=8,V=[.06,.35,.65,.94],N=[];for(const H of V){const Q=[o0(P[0],E[0],H),o0(P[1],E[1],H)],h0=[o0(j[0],C[0],H),o0(j[1],C[1],H)],x0=[];for(let p0=0;p0<=O;p0++){const q0=p0/O,j0=x+.1+Math.sin(q0*Math.PI)*F;x0.push(At(o0(Q[0],h0[0],q0),j0,o0(Q[1],h0[1],q0)))}N.push(x0);for(let p0=0;p0<O;p0++)W0(i,x0[p0],x0[p0+1],.018,.018,6)}for(let H=1;H<O;H++)for(let Q=0;Q+1<N.length;Q++)W0(i,N[Q][H],N[Q+1][H],.01,.01,5)}{const[l,w]=Ne.serviceGate.points,x=Math.min(i0(l[0],l[1]),i0(w[0],w[1]))+.12,g=x+Ne.serviceGate.height,v=w[0]-l[0],z=w[1]-l[1],S=Math.hypot(v,z),y=v/S,b=z/S,M=b,P=-y,E=(l[0]+w[0])*.5,q=(l[1]+w[1])*.5;v0(f,E,q,y,b,S,.08,x-.2,g),v0(c,E+M*.045,q+P*.045,y,b,.035,.025,x,g),v0(d,E+M*.045,q+P*.045,y,b,S+.06,.03,g-.05,g+.02)}{const l=Ne.buildings[1],w=l.ring,x=qo(l.top),g=es(w),[v,z]=pn(w),S=i0(v,z)+.12;uo(s,s,w,g-.3,x,[],S);const y=Yo(Bo(w),!0);for(let D=0;D<y.length;D++)ye(s,y[D],y[(D+1)%y.length],.24,x,x,.06);const b=w[3],M=w[2],P=M[0]-b[0],E=M[1]-b[1],q=Math.hypot(P,E),G=P/q,T=E/q,A=T,I=-G,R=(b[0]+M[0])*.5,W=(b[1]+M[1])*.5;v0(c,R+A*.02,W+I*.02,G,T,.86,.04,S+.4,x-.25),v0(f,R+A*.036,W+I*.036,G,T,.78,.03,S+.44,x-.29)}{const[l,w]=Ne.slattedGate.points,x=i0(l[0],l[1]),g=i0(w[0],w[1]),v=Ne.slattedGate.height,z=w[0]-l[0],S=w[1]-l[1],y=Math.hypot(z,S),b=z/y,M=S/y,P=M,E=-b;ce(p,l,w,.08,x-.3,x+v,g-.3,g+v);const q=4;for(let T=0;T<=q;T++){const A=T/q,I=o0(l[0],w[0],A),R=o0(l[1],w[1],A),W=o0(x,g,A);v0(c,I,R,b,M,.09,.14,W-.3,W+v+.04)}const G=15;for(let T=0;T<G;T++){const A=.12+T/G*(v-.2),I=[l[0]+P*.055,l[1]+E*.055],R=[w[0]+P*.055,w[1]+E*.055];ce(m,I,R,.03,x+A,x+A+.09,g+A,g+A+.09)}}}function e5(e,o,t){const s=o(e.plaster),n=o(e.base.roof),a=o(e.base.terracotta),c=o(e.sandstone),i=o(e.concrete),f=o(e.base.ironBlack),d=o(e.base.ironGreen),p=o(e.base.steel),m=o(e.base.glass),h=o(e.base.timberDark),r=o(e.breezeBlock),u=bc.buildings,l=S=>u.find(y=>y.id===S),w=Ne.hotelWing.ring,x=qo(Ne.hotelWing.top),g=es(w);uo(t,n,w,g-.35,x,[],g),dn(s,w,g-.35,x,.14);{const S=w[2],y=w[1],b=y[0]-S[0],M=y[1]-S[1],P=Math.hypot(b,M),E=b/P,q=M/P,G=-q,T=E;v0(a,(S[0]+y[0])*.5+G*.08,(S[1]+y[1])*.5+T*.08,E,q,P+.2,.24,x-.14,x+.08);{const W=[S[0]+E*6+G*.14,S[1]+q*6+T*.14],D=[S[0]+E*27+G*.14,S[1]+q*27+T*.14],_=i0(W[0],W[1]),j=i0(D[0],D[1]);ce(c,W,D,.26,_-.3,_+.72,j-.3,j+.72,Math.min(_,j)),ye(i,W,D,.32,_+.72,j+.72,.05)}const A=Aa.features.find(W=>W.id==="picasso-stone-plinth");if(A){const[W,D]=A.points,_=i0(W[0],W[1]),j=i0(D[0],D[1]);ce(c,W,D,.24,_-.3,_+A.height,j-.3,j+A.height,Math.min(_,j)),ye(i,W,D,.3,_+A.height,j+A.height,.05)}{const W=Aa.ramp.ring,D=es(W),_=D+Aa.ramp.rise,j=W[0],C=W[1],F=W[3],O=4;for(let H=0;H<O;H++){const Q=H/O,h0=(H+1)/O,x0=o0(D+.16,_,h0),p0=[o0(j[0],C[0],Q),o0(j[1],C[1],Q)],q0=[o0(j[0],C[0],h0),o0(j[1],C[1],h0)],j0=[o0(F[0],W[2][0],h0),o0(F[1],W[2][1],h0)],B0=[o0(F[0],W[2][0],Q),o0(F[1],W[2][1],Q)];ro(i,[bt(p0[0],x0,p0[1]),bt(B0[0],x0,B0[1]),bt(j0[0],x0,j0[1]),bt(q0[0],x0,q0[1])],0,D-.25)}const V=At(j[0],D+.96,j[1]),N=At(C[0],_+.96,C[1]);W0(f,V,N,.02,.02,8),W0(f,At(j[0],D+.52,j[1]),At(C[0],_+.52,C[1]),.014,.014,6);for(let H=0;H<=3;H++){const Q=H/3,h0=o0(j[0],C[0],Q),x0=o0(j[1],C[1],Q),p0=o0(D,_,Q);W0(f,At(h0,p0-.1,x0),At(h0,p0+.96,x0),.018,.018,6)}}const I=T,R=-G;for(const W of[10,13.8,17.6,21.4,25.2,29,32.8,36.6]){const D=S[0]+E*W,_=S[1]+q*W,j=x-1.06,C=1.65,F=1.1,O=C*.5,V=F*.5;v0(t,D+G*.032,_+T*.032,E,q,C+.14,.06,j+V,j+V+.055),v0(t,D+G*.032,_+T*.032,E,q,C+.14,.06,j-V-.055,j-V);for(const Q of[-1,1])v0(t,D+E*(Q*(O+.035))+G*.032,_+q*(Q*(O+.035))+T*.032,E,q,.07,.06,j-V,j+V);const N=D+G*.024,H=_+T*.024;r.quadUV(bt(N-I*O,j-V,H-R*O),bt(N+I*O,j-V,H+R*O),bt(N+I*O,j+V,H+R*O),bt(N-I*O,j+V,H-R*O),[0,0],[C,0],[C,F],[0,F])}{const _=i0(-18.6,36.2),j=5.25;v0(i,-18.6,36.2,E,q,.34,.34,_-.2,_+.18),W0(d,At(-18.6,_+.14,36.2),At(-18.6,_+1.4,36.2),.07,.056,8),W0(p,At(-18.6,_+1.38,36.2),At(-18.6,_+j,36.2),.054,.038,8);const C=At(-18.6+G*.85,_+j+.24,36.2+T*.85);W0(p,At(-18.6,_+j-.06,36.2),C,.024,.018,6),v0(f,C.x+G*.14,C.z+T*.14,E,q,.22,.36,C.y-.04,C.y+.06),v0(o(e.base.ceramicWhite),C.x+G*.14,C.z+T*.14,E,q,.16,.26,C.y-.06,C.y-.035)}}const v=l("6465301UF1366N_part2");if(v){const S=v.ring,y=es(S),b=qo(3.15);uo(t,t,S,y-.35,b,[],y),dn(s,S,y-.35,b,.14);const M=Yo(Bo(S),!0),[P,E]=pn(M),q=M.map(([A,I])=>{const R=A-P,W=I-E,D=Math.hypot(R,W)||1;return[A+R/D*.34,I+W/D*.34]});uo(t,i,q,b-.18,b+.06);const G=S[7],T=S[0];W0(p,At(G[0],b+.95,G[1]),At(T[0],b+.95,T[1]),.02,.02,6);for(let A=0;A<=5;A++){const I=A/5,R=o0(G[0],T[0],I),W=o0(G[1],T[1],I);W0(p,At(R,b,W),At(R,b+.95,W),.016,.016,6)}if(M.length>=4){const A=M[2],I=M[3],R=I[0]-A[0],W=I[1]-A[1],D=Math.hypot(R,W)||1,_=R/D,j=W/D,C=W/D,F=-R/D;{const O=o0(A[0],I[0],.35),V=o0(A[1],I[1],.35),N=i0(O,V),H=1.56,Q=2.08;v0(f,O+C*.018,V+F*.018,_,j,H+.08,.036,N-.05,N+Q+.04),v0(p,O+C*.032,V+F*.032,_,j,H,.032,N+.01,N+Q-.01);const h0=11;for(let x0=0;x0<h0;x0++){const p0=o0(-H*.46,H*.46,x0/(h0-1));v0(x0%2===0?o(e.base.painted):p,O+_*p0+C*.052,V+j*p0+F*.052,_,j,.045,.016,N+.03,N+Q-.03)}v0(f,O+C*.058,V+F*.058,_,j,.024,.016,N+.02,N+Q-.02),v0(f,O+_*.08+C*.068,V+j*.08+F*.068,_,j,.035,.03,N+.96,N+1.12)}{const O=o0(A[0],I[0],.78),V=o0(A[1],I[1],.78),N=i0(O,V),H=.72,Q=.86,h0=N+.52;v0(f,O+C*.018,V+F*.018,_,j,H+.05,.034,h0-.025,h0+Q+.025);for(let x0=0;x0<9;x0++){const p0=o0(h0+.05,h0+Q-.05,x0/8);v0(p,O+C*.038,V+F*.038,_,j,H-.02,.022,p0-.018,p0+.018)}}}{const A=So.ax,I=So.az;mr(e,o,-10.1,49.2,A,I,1.38,1.04,1.34),mr(e,o,-9.1,50.6,A,I,1.38,1.04,1.34)}}const z=l("6465301UF1366N_part4");if(z){const S=z.ring,y=es(S),b=qo(12.8);uo(t,i,S,y-.4,b,[],y),dn(s,S,y-.4,b,.16);const M=Yo(Bo(S),!0);for(let R=0;R<M.length;R++){const W=M[R],D=M[(R+1)%M.length];ce(t,W,D,.32,b-.05,b+.55),ye(a,W,D,.4,b+.55,b+.55,.08)}const P=(R,W,D,_,j,C)=>{const F=W[0]-R[0],O=W[1]-R[1],V=Math.hypot(F,O),N=F/V,H=O/V,Q=[qo(4.1),qo(6.95),qo(9.8)],h0=(V-1.6)/j;for(const q0 of Q){const j0=(R[0]+W[0])*.5+D*(C*.5),B0=(R[1]+W[1])*.5+_*(C*.5);v0(t,j0,B0,N,H,V-.25,C,q0-.24,q0),v0(i,j0,B0,N,H,V-.4,C-.08,q0-.27,q0-.235);const ct=q0+.09,w0=q0+1.04,nt=R[0]+N*.3+D*(C-.06),lt=R[1]+H*.3+_*(C-.06),E0=W[0]-N*.3+D*(C-.06),b0=W[1]-H*.3+_*(C-.06);W0(p,At(nt,w0,lt),At(E0,w0,b0),.024,.024,6),W0(p,At(nt,ct,lt),At(E0,ct,b0),.016,.016,6);const ht=Math.floor((V-.6)/.28);for(let X0=0;X0<=ht;X0++){const _0=X0/ht,J0=o0(nt,E0,_0),L0=o0(lt,b0,_0),U=X0%12===0?.02:.01;W0(p,At(J0,q0,L0),At(J0,w0,L0),U,U,4)}for(let X0=0;X0<=j;X0++){const _0=.8+X0*h0,J0=R[0]+N*_0+D*(C*.48),L0=R[1]+H*_0+_*(C*.48);if(v0(t,J0,L0,N,H,.2,C*.94,q0,q0+2.68),v0(s,J0,L0,N,H,.05,C*.75,q0+.06,q0+2.55),X0<j){const U=.8+(X0+.5)*h0,Y=R[0]+N*U,Z=R[1]+H*U,t0=h0*.74;v0(i,Y+D*.018,Z+_*.018,N,H,h0-.22,.035,q0,q0+2.64),v0(f,Y+D*.032,Z+_*.032,N,H,t0+.04,.04,q0+.01,q0+2.24),v0(m,Y+D*.056,Z+_*.056,N,H,t0-.04,.025,q0+.04,q0+2.19),v0(h,Y+D*.072,Z+_*.072,N,H,t0+.06,.055,q0+2.18,q0+2.25),v0(h,Y+D*.072,Z+_*.072,N,H,t0+.06,.055,q0,q0+.05);for(const m0 of[-.5,-.16,.16,.5])v0(h,Y+N*(m0*t0)+D*.074,Z+H*(m0*t0)+_*.074,N,H,.052,.055,q0+.04,q0+2.2)}}}const x0=(R[0]+W[0])*.5+D*(C*.52),p0=(R[1]+W[1])*.5+_*(C*.52);v0(t,x0,p0,N,H,V-.15,C+.12,b-.26,b),v0(i,x0,p0,N,H,V-.3,C,b-.29,b-.255)},E=[-20.86,10.89],q=[11.55,48.76],G=Math.hypot(q[0]-E[0],q[1]-E[1]);P(E,q,-37.87/G,(q[0]-E[0])/G,11,1.65);const T=[-20,10.16],A=[-9.34,1.2],I=Math.hypot(A[0]-T[0],A[1]-T[1]);P(T,A,(A[1]-T[1])/I,-10.66/I,3,1.35)}}function o5(e,o,t){const s=o(e.plaster),n=o(e.base.terracotta),a=o(e.base.ironBlack),c=o(e.base.steel),i=o(e.base.painted),f=o(e.base.timberDark),d=o(e.base.awning);{const[p,m]=zs.tower.centre,h=zs.tower.turn*Math.PI/180,r=Math.cos(h),u=Math.sin(h),l=qo(zs.tower.top),w=i0(p,m),x=w-.55,g=2.7*.5,v=2.15*.5,z=(I,R,W)=>[p+I*r-R*u,W,m+I*u+R*r],S=[[-1,-1],[1,-1],[1,1],[-1,1]],y=S.map(([I,R])=>z(I*g,R*g,x)),b=S.map(([I,R])=>z(I*v,R*v,l));for(let I=0;I<4;I++){const R=(I+1)%4;t.quadUV(y[R],y[I],b[I],b[R],[0,x-w],[2.7,x-w],[2.42,l-w],[.28,l-w])}t.quad(b[0],b[3],b[2],b[1]),t.quad(y[0],y[1],y[2],y[3]),v0(s,p,m,r,u,1.85,1.85,x,l-.12,w),v0(t,p,m,r,u,2.3,2.3,l-.16,l+.06);const M=l-1.56,P=l-.34,E=((M+P)*.5-x)/(l-x),q=o0(g,v,E),G=[{nx:u,nz:-r,tx:r,tz:u},{nx:r,nz:u,tx:-u,tz:r},{nx:-u,nz:r,tx:-r,tz:-u},{nx:-r,nz:-u,tx:u,tz:-r}];for(const I of G)for(const R of[-.36,0,.36]){const W=p+I.nx*(q+.012)+I.tx*R,D=m+I.nz*(q+.012)+I.tz*R;v0(a,W+I.nx*.008,D+I.nz*.008,I.tx,I.tz,.13,.036,M,P);for(const _ of[-1,1])v0(t,W+I.tx*(_*.088)+I.nx*.032,D+I.tz*(_*.088)+I.nz*.032,I.tx,I.tz,.048,.075,M-.04,P+.04);v0(t,W+I.nx*.034,D+I.nz*.034,I.tx,I.tz,.224,.078,P,P+.05),v0(t,W+I.nx*.034,D+I.nz*.034,I.tx,I.tz,.224,.078,M-.05,M)}const T=l+2.85;v0(c,p,m,r,u,.24,.24,l+.04,l+.12),W0(c,At(p,l+.06,m),At(p,T,m),.032,.018,8);const A=(I,R,W,D,_)=>{const j=-W,C=R;W0(c,At(p-R*D*.4,I,m-W*D*.4),At(p+R*D*.6,I,m+W*D*.6),.014,.012,6);for(let F=0;F<_;F++){const O=F/(_-1),V=p+R*o0(-D*.38,D*.56,O),N=m+W*o0(-D*.38,D*.56,O),H=o0(.44,.19,O);W0(c,At(V-j*H,I,N-C*H),At(V+j*H,I,N+C*H),.009,.009,5)}};A(l+1.88,r,u,1.35,6),A(l+2.58,-u,r,1.05,5)}{const p=d1.ninetyMiles,m=p.ring,h=qo(p.top),r=es(m);uo(t,t,m,r-.55,h,[],r),dn(s,m,r-.55,h,.14);const u=Yo(Bo(m),!0);for(let I=0;I<u.length;I++){const R=u[I],W=u[(I+1)%u.length];ye(t,R,W,.28,h,h,.08)}const l=m[0],w=m[1],x=w[0]-l[0],g=w[1]-l[1],v=Math.hypot(x,g),z=x/v,S=g/v,[y,b]=pn(m);let M=g/v,P=-x/v;((l[0]+w[0])*.5-y)*M+((l[1]+w[1])*.5-b)*P<0&&(M=-M,P=-P);const E=d1.sign,q=l[0]+z*E.along,G=l[1]+S*E.along;Vs(e,o,"90miles",q,G,M,P,h-E.below-E.height*.5,E.width,E.height,.032,e.base.ironBlack,.02);const T=[[-7.33,64.06],[-4.2,68.4],[-.2,72.1],[5.41,78.23]],A=[2.45,2.2,2];for(let I=0;I+1<T.length;I++){const R=T[I],W=T[I+1],D=i0(R[0],R[1]),_=i0(W[0],W[1]),j=A[I];ce(t,R,W,.26,D-.55,D+j,_-.55,_+j,Math.min(D,_)),ye(t,R,W,.32,D+j,_+j,.07),Oe(s,R,W,.26,D-.55,D+j,_-.55,_+j);const C=W[0]-R[0],F=W[1]-R[1],O=Math.hypot(C,F),V=C/O,N=F/O,H=N,Q=-V,h0=(R[0]+W[0])*.5,x0=(R[1]+W[1])*.5,p0=(D+_)*.5;if(I===0){v0(a,h0+H*.132,x0+Q*.132,V,N,1.42,.045,p0-.08,p0+2.1);for(const lt of[-1,1])v0(i,h0+V*(lt*.33)+H*.15,x0+N*(lt*.33)+Q*.15,V,N,.62,.036,p0-.02,p0+2.04);v0(t,h0+H*.165,x0+Q*.165,V,N,1.56,.075,p0+2.1,p0+2.2);const q0=1.45,j0=.98,B0=[h0-V*q0+H*.14,x0-N*q0+Q*.14],ct=[h0+V*q0+H*.14,x0+N*q0+Q*.14],w0=[ct[0]+H*j0,ct[1]+Q*j0],nt=[B0[0]+H*j0,B0[1]+Q*j0];ro(d,[bt(B0[0],p0+2.38,B0[1]),bt(ct[0],p0+2.38,ct[1]),bt(w0[0],p0+2.04,w0[1]),bt(nt[0],p0+2.04,nt[1])],.055),ce(d,nt,w0,.035,p0+1.88,p0+2.04),W0(a,At(nt[0],p0+2,nt[1]),At(w0[0],p0+2,w0[1]),.018,.018,6);for(const[lt,E0]of[[B0,nt],[ct,w0]])W0(a,At(lt[0],p0+2.06,lt[1]),At(E0[0],p0+2,E0[1]),.014,.014,6),W0(a,At(lt[0],p0+1.72,lt[1]),At(E0[0],p0+2,E0[1]),.012,.012,6)}else I===1&&(v0(a,h0+H*.132,x0+Q*.132,V,N,1.08,.05,p0-.08,p0+1.92),v0(f,h0+H*.15,x0+Q*.15,V,N,.98,.04,p0-.02,p0+1.88))}}{const p=d1.gardenWall,m=p.points;for(let h=0;h+1<m.length;h++){const r=m[h],u=m[h+1],l=i0(r[0],r[1]),w=i0(u[0],u[1]);ce(t,r,u,p.thickness,l-.45,l+p.height,w-.45,w+p.height,Math.min(l,w)),ye(t,r,u,p.thickness+.06,l+p.height,w+p.height,.07),Oe(s,r,u,p.thickness,l-.45,l+p.height,w-.45,w+p.height)}for(const h of[m[0],m[m.length-1]]){const r=i0(h[0],h[1]);v0(t,h[0],h[1],1,0,.34,.34,r-.45,r+p.height+.12,r),v0(n,h[0],h[1],1,0,.4,.4,r+p.height+.12,r+p.height+.18)}}}function s5(e,o,t){const s=o(e.plaster),n=o(e.base.terracotta),a=o(e.concrete),c=o(e.sandstone),i=o(e.base.ironGreen),f=o(e.base.ironBlack),d=o(e.base.painted);{const m=zs.eastTerrace,h=m.ring,r=[h[2],h[1],h[0]];for(let D=0;D+1<r.length;D++){const _=r[D],j=r[D+1],C=Math.hypot(j[0]-_[0],j[1]-_[1]),F=Math.max(1,Math.round(C/5));for(let O=0;O<F;O++){const V=[o0(_[0],j[0],O/F),o0(_[1],j[1],O/F)],N=[o0(_[0],j[0],(O+1)/F),o0(_[1],j[1],(O+1)/F)],H=i0(V[0],V[1]),Q=i0(N[0],N[1]);ce(t,V,N,m.wallThickness,H-.35,H+m.wallHeight,Q-.35,Q+m.wallHeight,Math.min(H,Q)),ye(n,V,N,m.wallThickness+.08,H+m.wallHeight,Q+m.wallHeight,.07),Oe(s,V,N,m.wallThickness,H-.35,H+m.wallHeight,Q-.35,Q+m.wallHeight)}}const u=es(h);uo(a,a,h,u-.3,u+.14);const l=bc.buildings.find(D=>D.id==="6465801UF1366N_part3"),w=h[3],x=h[4],v=(i0(w[0],w[1])+i0(x[0],x[1]))*.5+3.6;if(l){const D=es(l.ring);uo(t,t,l.ring,D-.35,v,[],D),dn(s,l.ring,D-.35,v,.14)}const z=x[0]-w[0],S=x[1]-w[1],y=Math.hypot(z,S),b=z/y,M=S/y,P=-M,E=b,q=1.8,G=.2,T=[w[0]-b*.2,w[1]-M*.2],A=[x[0]+b*.2,x[1]+M*.2],I=[A[0]+P*q,A[1]+E*q],R=[T[0]+P*q,T[1]+E*q];ro(s,[bt(T[0],v,T[1]),bt(R[0],v,R[1]),bt(I[0],v,I[1]),bt(A[0],v,A[1])],G);const W=v-G;for(let D=.9;D<=y-.5;D+=2.6){const _=[w[0]+b*D-P*.08,w[1]+M*D-E*.08],j=[w[0]+b*D+P*(q-.14),w[1]+M*D+E*(q-.14)];ce(s,_,j,.22,W-.34,W+.02,W-.22,W+.02)}}const p=Jo(34.65,-2.78);{const m=Ja.points,h=[m[0],m[1],p],r=Ja.thickness,u=(l,w,x,g,v,z,S)=>{const y=i0(l[0],l[1])+.12,b=l[0]+g*(r*.5),M=l[1]+v*(r*.5);v0(f,b+g*.012,M+v*.012,w,x,z+.08,.03,y-.04,y+S+.04),v0(t,b+g*.04,M+v*.04,w,x,z+.22,.075,y+S+.03,y+S+.13);for(const P of[-1,1]){v0(t,b+w*(P*(z*.5+.065))+g*.038,M+x*(P*(z*.5+.065))+v*.038,w,x,.09,.07,y-.04,y+S+.06);const E=b+w*(P*z*.25)+g*.025,q=M+x*(P*z*.25)+v*.025;v0(d,E,q,w,x,z*.47,.035,y,y+S);for(const[G,T]of[[.14,S*.44],[S*.52,S-.14]])v0(f,E+g*.018,q+v*.018,w,x,z*.34,.012,y+G,y+T),v0(d,E+g*.022,q+v*.022,w,x,z*.3,.014,y+G+.025,y+T-.025)}v0(f,b+g*.044,M+v*.044,w,x,.018,.012,y,y+S)};for(let l=0;l+1<h.length;l++){const w=h[l],x=h[l+1],g=x[0]-w[0],v=x[1]-w[1],z=Math.hypot(g,v),S=g/z,y=v/z,b=y,M=-S,P=Math.max(2,Math.round(z/4.2));for(let E=0;E<P;E++){const q=[o0(w[0],x[0],E/P),o0(w[1],x[1],E/P)],G=[o0(w[0],x[0],(E+1)/P),o0(w[1],x[1],(E+1)/P)],T=i0((q[0]+G[0])*.5,(q[1]+G[1])*.5),A=l===1&&E===P-1?2.38:l===1?2.22:2.12,I=T+A,R=Math.min(i0(q[0],q[1]),i0(G[0],G[1]));ce(t,q,G,r,R-.45,I,R-.45,I,R),ye(t,q,G,r+.08,I,I,.08),Oe(s,q,G,r,R-.45,I);const W=i0(q[0],q[1]);v0(t,q[0]+b*.09,q[1]+M*.09,S,y,.38,r+.2,W-.45,I+.1,W),v0(t,q[0]+b*.09,q[1]+M*.09,S,y,.44,r+.26,I+.1,I+.16)}if(l===h.length-2){const E=i0(x[0],x[1]),q=2.46;v0(t,x[0]+b*.08,x[1]+M*.08,S,y,.46,r+.24,E-.45,E+q,E),v0(t,x[0]+b*.08,x[1]+M*.08,S,y,.52,r+.3,E+q,E+q+.08,E);const G=[x[0]-b*4.2,x[1]-M*4.2],T=i0(G[0],G[1]);ce(t,x,G,.28,E-.45,E+2.25,T-.45,T+2.25,Math.min(E,T)),ye(t,x,G,.34,E+2.25,T+2.25,.07),Oe(s,x,G,.28,E-.45,E+2.25,T-.45,T+2.25)}l===1&&(u([o0(w[0],x[0],.72),o0(w[1],x[1],.72)],S,y,b,M,1.62,1.98),u([o0(w[0],x[0],.28),o0(w[1],x[1],.28)],S,y,b,M,1.5,1.88))}}{const m=Jo(35.65,-2.92),h=[p,m,[23.2,98.8],[18.5,99.6],[11.5,102]],r=.78,u=1.38;for(let l=0;l+1<h.length;l++){const w=h[l],x=h[l+1],g=i0(w[0],w[1]),v=i0(x[0],x[1]),z=Math.min(g,v);ce(c,w,x,.34,g-.4,g+r,v-.4,v+r,z),ye(a,w,x,.4,g+r,v+r,.06);const S=Math.hypot(x[0]-w[0],x[1]-w[1]),y=g+r+.06+u,b=v+r+.06+u,M=g+r+.14,P=v+r+.14;W0(i,At(w[0],y,w[1]),At(x[0],b,x[1]),.022,.022,6),W0(i,At(w[0],M,w[1]),At(x[0],P,x[1]),.018,.018,6);const E=Math.max(1,Math.round(S/2.2));for(let G=0;G<=E;G++){const T=G/E,A=o0(w[0],x[0],T),I=o0(w[1],x[1],T),R=o0(g+r+.04,v+r+.04,T),W=o0(y+.04,b+.04,T);v0(i,A,I,1,0,.055,.055,R,W)}const q=Math.max(2,Math.floor(S/.15));for(let G=1;G<q;G++){const T=G/q,A=o0(w[0],x[0],T),I=o0(w[1],x[1],T),R=o0(M,P,T),W=o0(y,b,T);W0(i,At(A,R,I),At(A,W,I),.01,.01,4)}}}}function n5(e,o,t){const s=o(e.plaster),n=o(e.base.roof),a=o(e.base.terracotta),c=o(e.concrete),i=o(e.greyBin),f=o(e.base.glass),d=o(e.base.timberDark),p=o(e.base.timber),m=o(e.azulejo),h=o(e.base.ironBlack),r=o(e.base.ironGreen),u=o(e.base.steel),l=o(e.base.lawn),w=bc.buildings;for(const x of w){if(!x.floors||x.floors<=0||!x.ring||x.ring.length<3||N3.has(x.id)||V3.has(x.id))continue;const g=Bo(x.ring);if(g.length<3||Math.abs(fo(g))<1)continue;const[v,z,S,y]=Ac(g),[b,M]=pn(g),P=b>=-118&&S>=-118,E=b>=-136&&M<=-25;if(!P&&!E||v>44||y<-85||z>106)continue;const q=es(g),G=i0(b,M),T=x.floors>=5,A=x.id==="6364501UF1366S_part5",I=x.id==="6365201UF1366N_part2",R=x.id==="6265501UF1366N_part4",W=x.id==="6265501UF1366N_part5",D=T?Ve(x.floors,5,11)*3.05:R?3.45:x.floors===1?3.25:6.15,_=G+D,j=A||R||W,C=R||W||A||I||T,F=C?t:s;if(uo(F,T?c:j?F:n,g,q-.45,_,x.holes??[],q),C&&dn(s,g,q-.45,_,.14),T){const O=Yo(g,!0);for(let V=0;V<O.length;V++){const N=O[V],H=O[(V+1)%O.length];ce(t,N,H,.34,_-.05,_+.7),ye(t,N,H,.4,_+.7,_+.7,.07);const Q=H[0]-N[0],h0=H[1]-N[1],x0=Math.hypot(Q,h0);if(x0<4.5)continue;const p0=Q/x0,q0=h0/x0,j0=h0/x0,B0=-Q/x0,ct=Math.min(x.floors,10),w0=1.25,nt=Math.max(2,Math.floor((x0-1.2)/3.8)),lt=(x0-1.2)/nt;for(let E0=1;E0<ct;E0++){const b0=G+E0*3.05;v0(t,(N[0]+H[0])*.5+j0*(w0*.5),(N[1]+H[1])*.5+B0*(w0*.5),p0,q0,x0-.5,w0,b0-.2,b0+.04),v0(c,(N[0]+H[0])*.5+j0*(w0*.5),(N[1]+H[1])*.5+B0*(w0*.5),p0,q0,x0-.65,w0-.08,b0-.23,b0-.195);const ht=N[0]+p0*.45+j0*(w0-.06),X0=N[1]+q0*.45+B0*(w0-.06),_0=H[0]-p0*.45+j0*(w0-.06),J0=H[1]-q0*.45+B0*(w0-.06);W0(u,At(ht,b0+1.04,X0),At(_0,b0+1.04,J0),.022,.022,5),W0(u,At(ht,b0+.12,X0),At(_0,b0+.12,J0),.015,.015,5);const L0=Math.max(4,Math.floor((x0-.9)/.55));for(let U=0;U<=L0;U++){const Y=U/L0,Z=o0(ht,_0,Y),t0=o0(X0,J0,Y);W0(u,At(Z,b0+.04,t0),At(Z,b0+1.04,t0),.011,.011,4)}for(let U=0;U<=nt;U++){const Y=.6+U*lt;if(v0(t,N[0]+p0*Y+j0*(w0*.48),N[1]+q0*Y+B0*(w0*.48),p0,q0,.18,w0*.92,b0+.04,b0+2.86),U<nt){const Z=.6+(U+.5)*lt,t0=N[0]+p0*Z,m0=N[1]+q0*Z,X=lt*.72;v0(c,t0+j0*.016,m0+B0*.016,p0,q0,lt-.2,.032,b0+.04,b0+2.8),v0(h,t0+j0*.03,m0+B0*.03,p0,q0,X,.036,b0+.06,b0+2.26),v0(f,t0+j0*.052,m0+B0*.052,p0,q0,X-.08,.024,b0+.1,b0+2.22),v0(d,t0+j0*.066,m0+B0*.066,p0,q0,X+.04,.045,b0+2.2,b0+2.27);for(const d0 of[-.5,0,.5])v0(d,t0+p0*(d0*X)+j0*.066,m0+q0*(d0*X)+B0*.066,p0,q0,.05,.045,b0+.08,b0+2.22)}}}}}else{const O=Yo(g,!0);if(j)for(let V=0;V<O.length;V++){const N=O[V],H=O[(V+1)%O.length];ce(t,N,H,.28,_-.05,_+.34),ye(t,N,H,.34,_+.34,_+.34,.07)}else O3(n,a,g,_,x.holes??[]);for(let V=0;V<O.length;V++){if(A&&(V===4||V===8||V===19)||I&&(V===0||V===6)||R||W)continue;const N=O[V],H=O[(V+1)%O.length],Q=H[0]-N[0],h0=H[1]-N[1],x0=Math.hypot(Q,h0);if(x0<3.6)continue;const p0=(N[0]+H[0])*.5,q0=(N[1]+H[1])*.5;if(p0<-122||p0>34||q0<-75||q0>92)continue;const j0=Q/x0,B0=h0/x0,ct=h0/x0,w0=-Q/x0,nt=i0(p0,q0),lt=Math.min(3,Math.max(1,Math.floor((x0-1.2)/3.4)));for(let E0=0;E0<lt;E0++){const b0=(E0+.5)/lt,ht=o0(N[0],H[0],b0),X0=o0(N[1],H[1],b0),_0=i0(ht,X0);ur(e,o,ht,X0,j0,B0,ct,w0,_0+1.05,1.05,1.2,!0),x.floors>=2&&ur(e,o,ht,X0,j0,B0,ct,w0,_0+3.95,1.05,1.2,!0)}x0>5&&V===0&&fn(e.base.timberDark,e.base.ceramicWhite,o,N[0]+j0*.75,N[1]+B0*.75,j0,B0,ct,w0,nt+1.55,.24,.18,.025)}if(R){const V=O[0],N=O[1],H=N[0]-V[0],Q=N[1]-V[1],h0=Math.hypot(H,Q)||1,x0=H/h0,p0=Q/h0,q0=Q/h0,j0=-H/h0;{const B0=o0(V[0],N[0],.84),ct=o0(V[1],N[1],.84),w0=i0(B0,ct),nt=1.02,lt=2.08;v0(h,B0+q0*.02,ct+j0*.02,x0,p0,nt+.08,.04,w0-.05,w0+lt+.04),v0(p,B0+q0*.036,ct+j0*.036,x0,p0,nt,.04,w0,w0+lt);for(const E0 of[-.46,0,.46])v0(d,B0+x0*(E0*nt)+q0*.056,ct+p0*(E0*nt)+j0*.056,x0,p0,.045,.018,w0+.02,w0+lt-.02);v0(u,B0-x0*.36+q0*.068,ct-p0*.36+j0*.068,x0,p0,.03,.035,w0+.98,w0+1.12),fn(e.base.ironBlack,e.base.ceramicWhite,o,B0-x0*.72,ct-p0*.72,x0,p0,q0,j0,w0+1.56,.22,.16,.02),v0(h,B0-x0*.72+q0*.08,ct-p0*.72+j0*.08,x0,p0,.14,.14,w0+1.78,w0+2.04)}{const B0=o0(V[0],N[0],.48),ct=o0(V[1],N[1],.48);An(e,o,B0,ct,x0,p0,q0,j0,i0(B0,ct)+1.02,1.56,1.16,.16);const w0=o0(V[0],N[0],.16),nt=o0(V[1],N[1],.16);An(e,o,w0,nt,x0,p0,q0,j0,i0(w0,nt)+1.04,.9,1.08,.24)}{const B0=o0(V[0],N[0],.52)-q0*1.4,ct=o0(V[1],N[1],.52)-j0*1.4,w0=2.45;v0(t,B0,ct,x0,p0,3.6,3.2,_-.1,_+w0,G),v0(s,B0,ct,x0,p0,3.3,2.9,_-.1,_+w0-.08,G),v0(t,B0,ct,x0,p0,3.74,3.34,_+w0,_+w0+.07,G),An(e,o,B0+q0*1.6,ct+j0*1.6,x0,p0,q0,j0,_+.72,.78,1.02,.32)}if(O.length>=8){const B0=O[7],ct=O[0],w0=ct[0]-B0[0],nt=ct[1]-B0[1],lt=Math.hypot(w0,nt)||1,E0=w0/lt,b0=nt/lt,ht=nt/lt,X0=-w0/lt,_0=(B0[0]+ct[0])*.5,J0=(B0[1]+ct[1])*.5;An(e,o,_0,J0,E0,b0,ht,X0,i0(_0,J0)+1.05,1.15,1.12,.22)}}if(W)for(let V=0;V<O.length;V++){const N=O[V],H=O[(V+1)%O.length],Q=H[0]-N[0],h0=H[1]-N[1],x0=Math.hypot(Q,h0);if(x0<3)continue;const p0=Q/x0,q0=h0/x0,j0=h0/x0,B0=-Q/x0;if(j0<.25&&B0>-.25)continue;const ct=(N[0]+H[0])*.5,w0=(N[1]+H[1])*.5,nt=i0(ct,w0);An(e,o,ct,w0,p0,q0,j0,B0,nt+3.85,1.05,1.18,.24)}if(I){const V=ln.southGableWall,[N,H]=V.wallStart,[Q,h0]=V.wallEnd,x0=Q-N,p0=h0-H,q0=Math.hypot(x0,p0)||1,j0=x0/q0,B0=p0/q0,ct=p0/q0,w0=-x0/q0,nt=-ct,lt=-w0,E0=o(e.base.painted),b0=V.window,ht=o0(N,Q,b0.t),X0=o0(H,h0,b0.t),_0=i0(ht,X0),J0=b0.width*.5,L0=_0+b0.sillHeight,U=_0+b0.springHeight,Y=b0.archTopHeight-b0.springHeight,Z=10;for(let X=0;X<Z;X++){const d0=-J0+b0.width*X/Z,S0=-J0+b0.width*(X+1)/Z,g0=(d0+S0)*.5,y0=S0-d0+.004,k0=g0/J0,$0=U+Y*Math.sqrt(Math.max(0,1-k0*k0));v0(f,ht+j0*g0+ct*.015,X0+B0*g0+w0*.015,j0,B0,y0,.03,L0+.01,$0);const C0=J0+.07,rt=g0/C0,st=U+(Y+.08)*Math.sqrt(Math.max(0,1-rt*rt));v0(t,ht+j0*g0+ct*.025,X0+B0*g0+w0*.025,j0,B0,y0+.012,.05,$0,st)}v0(t,ht+ct*.045,X0+w0*.045,j0,B0,b0.width+.14,.09,L0-.05,L0+.01);const t0=b0.grilleDepth,m0=U+.04;for(let X=0;X<b0.verticalBars;X++){const d0=o0(-J0,J0,X/(b0.verticalBars-1)),S0=ht+j0*d0+ct*t0,g0=X0+B0*d0+w0*t0;W0(h,At(S0,L0+.01,g0),At(S0,m0,g0),.01,.01,6)}for(let X=0;X<b0.horizontalBars;X++){const d0=o0(L0+.06,m0-.06,X/(b0.horizontalBars-1));W0(h,At(ht-j0*(J0+.015)+ct*t0,d0,X0-B0*(J0+.015)+w0*t0),At(ht+j0*(J0+.015)+ct*t0,d0,X0+B0*(J0+.015)+w0*t0),.011,.011,6)}for(const X of[-1,1])for(const d0 of[L0+.12,m0-.1]){const S0=ht+j0*(X*J0),g0=X0+B0*(X*J0);W0(h,At(S0,d0,g0),At(S0+ct*t0,d0,g0+w0*t0),.009,.009,5)}{const X=o0(N,Q,.91),d0=o0(H,h0,.91),S0=i0(X,d0),g0=S0+.44,y0=S0+1.04;v0(E0,X+ct*.011,d0+w0*.011,j0,B0,.44,.022,g0-.01,y0+.01),v0(h,X+ct*.014,d0+w0*.014,j0,B0,.38,.024,g0+.025,y0-.025),v0(E0,X+ct*.018,d0+w0*.018,j0,B0,.35,.028,g0+.038,y0-.038),v0(u,X-j0*.12+ct*.033,d0-B0*.12+w0*.033,j0,B0,.03,.01,(g0+y0)*.5-.028,(g0+y0)*.5+.028)}{const X=V.downpipe,d0=o0(N,Q,X.t)+ct*X.offsetFromWall,S0=o0(H,h0,X.t)+w0*X.offsetFromWall,g0=i0(d0,S0);W0(E0,At(d0,g0+X.bottomHeight,S0),At(d0,g0+X.topHeight,S0),X.radius,X.radius,10),W0(E0,At(d0,g0+X.topHeight-.1,S0),At(d0,g0+X.topHeight+.02,S0),X.radius*1.15,X.radius*1.55,10);for(const y0 of[.14,.52,.88]){const k0=g0+o0(X.bottomHeight,X.topHeight,y0);W0(E0,At(d0,k0-.015,S0),At(d0,k0+.015,S0),X.radius*1.18,X.radius*1.18,10)}}for(let d0=0;d0<6;d0++){const S0=[o0(N,Q,d0/6)+ct*.015,o0(H,h0,d0/6)+w0*.015],g0=[o0(N,Q,(d0+1)/6)+ct*.015,o0(H,h0,(d0+1)/6)+w0*.015],y0=i0(S0[0],S0[1]),k0=i0(g0[0],g0[1]);ce(i,S0,g0,.03,y0-.06,y0+.14,k0-.06,k0+.14,Math.min(y0,k0))}{const X=[N+nt*.14,H+lt*.14],d0=[Q+nt*.14,h0+lt*.14];ye(t,X,d0,.34,_+.06,_+.06,.14);const S0=Math.floor((q0-.6)/.22);for(let g0=0;g0<=S0;g0++){const y0=.04+.92*(g0/Math.max(1,S0)),k0=o0(N,Q,y0),$0=o0(H,h0,y0);W0(a,At(k0+nt*.24,_+.14,$0+lt*.24),At(k0+nt*.95,_+.34,$0+lt*.95),.085,.08,6)}}{const X=o0(N,Q,.56)+nt*1.15,d0=o0(H,h0,.56)+lt*1.15,S0=_-.05,g0=_+1.08;v0(t,X,d0,j0,B0,1.18,.64,S0,g0,G),v0(s,X,d0,j0,B0,.9,.36,S0,g0-.08,G),v0(t,X,d0,j0,B0,1.24,.7,g0-.08,g0+.04,G);const y0=g0+.04,k0=y0+.36,$0=.44,C0=.52;v0(h,X,d0,j0,B0,$0*.62,C0*.78,y0,y0+.22);const rt=6;for(let st=0;st<rt;st++){const F0=st/rt,et=(st+1)/rt,wt=(F0+et)*.5,xt=$0*(1-wt*.85),Nt=o0(y0,k0,F0),kt=o0(y0,k0,et)+.015;for(const Y0 of[-1,1]){const ot=Y0*(xt*.5);v0(a,X+j0*ot,d0+B0*ot,j0,B0,.075,C0,Nt,kt)}}W0(a,At(X-nt*(C0*.52),k0+.02,d0-lt*(C0*.52)),At(X+nt*(C0*.52),k0+.02,d0+lt*(C0*.52)),.055,.055,6)}{const X=ne(136.15,-1.9),d0=ne(139.55,-1.9),S0=ne(136.15,-4.1),g0=ne(139.55,-4.1),y0=.44,k0=i0(X[0],X[1]),$0=i0(d0[0],d0[1]),C0=i0(S0[0],S0[1]);ce(t,X,d0,.28,k0-.35,k0+y0,$0-.35,$0+y0,Math.min(k0,$0)),ye(t,X,d0,.34,k0+y0,$0+y0,.055),Oe(s,X,d0,.28,k0-.35,k0+y0,$0-.35,$0+y0),ce(t,X,S0,.28,k0-.35,k0+y0,C0-.35,C0+y0,Math.min(k0,C0)),ye(t,X,S0,.34,k0+y0,C0+y0,.055),Oe(s,X,S0,.28,k0-.35,k0+y0,C0-.35,C0+y0);const rt=Math.min(k0,$0,C0)+y0-.04;uo(l,l,[X,d0,g0,S0],rt-.35,rt);const[st,F0]=ln.junctionLantern.at,et=i0(st,F0);v0(t,st,F0,j0,B0,.54,.54,et-.3,et+y0+.02,et),v0(r,st,F0,j0,B0,.28,.28,et+y0+.01,et+y0+.06);for(const wt of[-.1,.1])for(const xt of[-.1,.1]){const Nt=st+j0*wt-B0*xt,kt=F0+B0*wt+j0*xt;W0(u,At(Nt,et+y0+.05,kt),At(Nt,et+y0+.085,kt),.013,.013,6)}}}}}{const x=[-62.95,53.61],g=[-49.77,45.71],v=g[0]-x[0],z=g[1]-x[1],S=Math.hypot(v,z),y=v/S,b=z/S,M=b,P=-y,E=o0(x[0],g[0],.72),q=o0(x[1],g[1],.72),G=i0(E,q),T=2.6,A=.55,I=G+2.05,R=.98;for(const w0 of[-1,1]){const nt=E+y*(w0*(R+.24))+M*(A*.5),lt=q+b*(w0*(R+.24))+P*(A*.5);v0(t,nt,lt,y,b,.48,A,G-.3,G+3.2,G)}const W=10;for(let w0=0;w0<W;w0++){const nt=o0(-R,R,w0/W),lt=o0(-R,R,(w0+1)/W),E0=(nt+lt)*.5,b0=I+Math.sqrt(Math.max(0,R*R-E0*E0));v0(t,E+y*E0+M*(A*.5),q+b*E0+P*(A*.5),y,b,lt-nt+.02,A,b0,G+3.2,G)}v0(t,E+M*(A*.52),q+P*(A*.52),y,b,T+.14,A+.1,G+3.18,G+3.3,G),v0(f,E+M*.06,q+P*.06,y,b,1.72,.05,G+.04,G+2.38),v0(d,E+M*.09,q+P*.09,y,b,.07,.06,G+.04,G+2.38),v0(d,E+M*.09,q+P*.09,y,b,1.8,.06,G+2.36,G+2.44);for(const w0 of[-1,1])v0(d,E+y*(w0*.88)+M*.09,q+b*(w0*.88)+P*.09,y,b,.07,.06,G+.04,G+2.38);const D=o0(x[0],g[0],.48),_=o0(x[1],g[1],.48),j=i0(D,_);Vs(e,o,"oficinas-board",D,_,M,P,j+2.15,1.35,.92,.032,e.base.timberDark,.035);for(const[w0,nt,lt,E0]of[[.34,1.35,.05,2.22],[.18,1.15,.95,2.15]]){const b0=o0(x[0],g[0],w0),ht=o0(x[1],g[1],w0),X0=i0(b0,ht);v0(f,b0+M*.03,ht+P*.03,y,b,nt-.14,.04,X0+lt+.06,X0+E0-.06),v0(d,b0+M*.05,ht+P*.05,y,b,nt,.06,X0+E0-.08,X0+E0),v0(d,b0+M*.05,ht+P*.05,y,b,nt,.06,X0+lt,X0+lt+.08);for(const _0 of[-1,1])v0(d,b0+y*(_0*(nt*.5-.04))+M*.05,ht+b*(_0*(nt*.5-.04))+P*.05,y,b,.08,.06,X0+lt,X0+E0);v0(t,b0+M*.16,ht+P*.16,y,b,nt+.36,.26,X0+E0+.04,X0+E0+.16,X0)}const C=[-49.37,46.04],F=[-45.29,43.53],O=F[0]-C[0],V=F[1]-C[1],N=Math.hypot(O,V),H=O/N,Q=V/N,h0=Q,x0=-H,p0=o0(C[0],F[0],.5),q0=o0(C[1],F[1],.5),j0=i0(p0,q0);v0(f,p0+h0*.04,q0+x0*.04,H,Q,1.45,.05,j0+.05,j0+2.25),v0(d,p0+h0*.06,q0+x0*.06,H,Q,1.55,.06,j0+2.22,j0+2.3),v0(d,p0+h0*.06,q0+x0*.06,H,Q,.07,.06,j0+.05,j0+2.25),Vs(e,o,"comunidad",p0,q0,h0,x0,j0+2.86,2.45,.56,.03,e.base.timberDark,.02);const B0=-47.6,ct=35.8;Y3(e,o,B0,ct,-.45,-.89,i0(B0,ct)+.04)}{const x=gs.frame.origin,g=gs.frame.toward,v=Jt(x,[g[0]-x[0],g[1]-x[1]]),z=(T,A)=>n0(v,T,-A),S=v.ax,y=v.az,b=.62,M=1.05,P=gs.wall.thickness,E=gs.wall.pierWidth,q=(T,A)=>{const[I,R]=z(T,A),W=i0(I,R);v0(s,I,R,S,y,E,E,W-.28,W+M,W),v0(s,I,R,S,y,E+.06,E+.06,W+M,W+M+.05)},G=(T,A,I,R,W,D)=>{const _=z(T,A),j=z(I,R);if(Math.hypot(j[0]-_[0],j[1]-_[1])<.15)return;const C=i0(_[0],_[1]),F=i0(j[0],j[1]);ce(s,_,j,D,C-.28,C+W,F-.28,F+W,Math.min(C,F)),ye(s,_,j,D+.05,C+W,F+W,.05)};for(const T of gs.patios){const A=T.kind==="verge",I=A?gs.wall.vergeHeight:b,R=A?gs.wall.vergeThickness:P,W="gate"in T&&Array.isArray(T.gate)?T.gate:null;if(W){const[D,_]=W;D-T.s0>.35&&G(T.s0,T.oFront,D-E*.4,T.oFront,I,R),T.s1-_>.35&&G(_+E*.4,T.oFront,T.s1,T.oFront,I,R),q(D,T.oFront),q(_,T.oFront);const j=z(D+E*.45,T.oFront),C=z(_-E*.45,T.oFront),F=Math.min(i0(j[0],j[1]),i0(C[0],C[1]));if(Math.hypot(C[0]-j[0],C[1]-j[1])>.3){ce(d,j,C,.045,F+.22,F+.29),ce(d,j,C,.045,F+.78,F+.85);const V=7;for(let N=0;N<V;N++){const H=(N+.5)/V,Q=o0(j[0],C[0],H),h0=o0(j[1],C[1],H);v0(p,Q,h0,S,y,.065,.032,F+.06,F+.96)}}}else G(T.s0,T.oFront,T.s1,T.oFront,I,R);if(A||(q(T.s0,T.oFront),q(T.s1,T.oFront)),T.northWall&&G(T.s0,T.oFront,T.s0,T.oBack,b+.25,P),T.southWall&&G(T.s1,T.oFront,T.s1,T.oBack,b+.25,P),T.bench&&W){const D=W[0]>(T.s0+T.s1)*.5?T.s0+1.35:T.s1-1.35,[_,j]=z(D,T.oFront-.55),C=i0(_,j);v0(s,_,j,S,y,1.15,.42,C-.22,C+.46,C),v0(m,_,j,S,y,1.18,.44,C+.46,C+.5)}}}}function a5(e,o){const t=o(U3());K3(e,o,t),Z3(e,o),J3(e,o,t),Q3(e,o,t),t5(e,o,t),e5(e,o,t),o5(e,o,t),s5(e,o,t),n5(e,o,t)}const gi=()=>It({key:"e1-clay",surface:Fr+`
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
}`});function As(e,o,t,s,n){(t[2]-o[2])*(n[0]-o[0])-(t[0]-o[0])*(n[2]-o[2])>=0?e.quad(o,t,s,n):e.quad(o,n,s,t)}function ha(e,o,t,s,n,a,c,i,f){(t[2]-o[2])*(n[0]-o[0])-(t[0]-o[0])*(n[2]-o[2])>=0?e.quadUV(o,t,s,n,a,c,i,f):e.quadUV(o,n,s,t,a,f,i,c)}function cn(e,o,t,s,n,a,c,i,f,d){const p=Hn(o,t,n);p[0]*d[0]+p[1]*d[1]+p[2]*d[2]>=0?e.quadUV(o,t,s,n,a,c,i,f):e.quadUV(o,n,s,t,a,f,i,c)}function Pe(e,o,t,s){const[n,a,c,i]=o,d=(a[2]-n[2])*(i[0]-n[0])-(a[0]-n[0])*(i[2]-n[2])>=0?[n,a,c,i]:[n,i,c,a],p=Math.min(d[0][1],d[1][1],d[2][1],d[3][1]),m=s!==void 0?Math.min(s,p-.02):void 0;ro(e,d,Math.max(.02,t),m)}function uc(e,o,t,s,n,a,c){const i=(t[2]-o[2])*(s[0]-o[0])-(t[0]-o[0])*(s[2]-o[2]);if(Math.abs(i)<1e-8)return;const[f,d,p,m,h,r]=i>0?[o,t,s,n,a,c]:[o,s,t,n,c,a],u=Hn(f,d,p),l=e.vertex(f,u,m[0],m[1]),w=e.vertex(d,u,h[0],h[1]),x=e.vertex(p,u,r[0],r[1]);e.tri(l,w,x)}function j1(e,o,t,s){if(e.length<3)return[];const n=[],a=c=>s?c[o]>=t-1e-9:c[o]<=t+1e-9;for(let c=0;c<e.length;c++){const i=e[c],f=e[(c+e.length-1)%e.length],d=a(i),p=a(f);if(d!==p){const m=i[o]-f[o],h=Math.abs(m)>1e-12?(t-f[o])/m:0,r=o===0?1:0,u=[0,0];u[o]=t,u[r]=f[r]+h*(i[r]-f[r]),n.push(u)}d&&n.push(i)}return n}function Ze(e,o,t,s,n=[],a=(c,i)=>[c,i]){const c=l=>l.length>1&&l[0][0]===l[l.length-1][0]&&l[0][1]===l[l.length-1][1]?l.slice(0,-1):[...l],i=c(o);if(i.length<3)return;const f=n.map(c).filter(l=>l.length>=3),d=[...i,...f.flat()],p=k1.triangulateShape(i.map(([l,w])=>new We(l,w)),f.map(l=>l.map(([w,x])=>new We(w,x)))),[m,h]=Ac(i),r=Math.floor(m/t)*t,u=Math.floor(h/t)*t;for(const[l,w,x]of p){const g=[d[l],d[w],d[x]],v=Math.min(g[0][0],g[1][0],g[2][0]),z=Math.max(g[0][0],g[1][0],g[2][0]),S=Math.min(g[0][1],g[1][1],g[2][1]),y=Math.max(g[0][1],g[1][1],g[2][1]),b=Math.floor((v-r)/t),M=Math.floor((z-r)/t),P=Math.floor((S-u)/t),E=Math.floor((y-u)/t);for(let q=b;q<=M;q++){const G=r+q*t,T=G+t;let A=j1(g,0,G,!0);if(A=j1(A,0,T,!1),!(A.length<3))for(let I=P;I<=E;I++){const R=u+I*t,W=R+t;let D=j1(A,1,R,!0);if(D=j1(D,1,W,!1),D.length<3)continue;const _=[D[0][0],s(D[0][0],D[0][1]),D[0][1]],j=a(D[0][0],D[0][1]);for(let C=1;C+1<D.length;C++){const F=D[C],O=D[C+1],V=[F[0],s(F[0],F[1]),F[1]],N=[O[0],s(O[0],O[1]),O[1]];uc(e,_,V,N,j,a(F[0],F[1]),a(O[0],O[1]))}}}}}function Ke(e,o,t,s,n,a,c,i,f,d){const p=Math.max(1,Math.ceil(Math.abs(s-t)/c)),m=Math.max(1,Math.ceil(Math.abs(a-n)/i));for(let h=0;h<p;h++){const r=o0(t,s,h/p),u=o0(t,s,(h+1)/p);for(let l=0;l<m;l++){const w=o0(n,a,l/m),x=o0(n,a,(l+1)/m),[g,v]=n0(o,r,w),[z,S]=n0(o,r,x),[y,b]=n0(o,u,x),[M,P]=n0(o,u,w),E=[g,f(g,v),v],q=[z,f(z,S),S],G=[y,f(y,b),b],T=[M,f(M,P),P],A=d?d(r,w,g,v):[r,w],I=d?d(r,x,z,S):[r,x],R=d?d(u,x,y,b):[u,x],W=d?d(u,w,M,P):[u,w];ha(e,E,q,G,T,A,I,R,W)}}}function z1(e,o,t=!1){const s=[],n=t?e.length:e.length-1;let a=0;for(let c=0;c<n;c++){const i=e[c],f=e[(c+1)%e.length],d=Math.hypot(f[0]-i[0],f[1]-i[1]);if(d<1e-5)continue;const p=Math.max(1,Math.ceil(d/o));for(let m=0;m<p;m++){const h=m/p;s.push({p:[o0(i[0],f[0],h),o0(i[1],f[1],h)],s:a+d*h})}a+=d}return!t&&e.length>0&&s.push({p:e[e.length-1],s:a}),s}function za(e,o){const t=e.length,s=[];for(let n=0;n<t;n++){const a=e[o?(n-1+t)%t:Math.max(0,n-1)],c=e[n],i=e[o?(n+1)%t:Math.min(t-1,n+1)];let f=c[0]-a[0],d=c[1]-a[1];const p=Math.hypot(f,d);p>1e-6&&(f/=p,d/=p);let m=i[0]-c[0],h=i[1]-c[1];const r=Math.hypot(m,h);r>1e-6&&(m/=r,h/=r);let u=p>1e-6&&r>1e-6?f+m:r>1e-6?m:f,l=p>1e-6&&r>1e-6?d+h:r>1e-6?h:d;const w=Math.hypot(u,l)||1;u/=w,l/=w;const x=-l,g=u;let v=1;if(p>1e-6&&r>1e-6){const z=-d,S=f,y=x*z+g*S;v=y>.35?Ve(1/y,1,1.4):1.4}s.push({nx:x,nz:g,scale:v})}return s}function vr(e,o,t,s,n,a,c,i=0,f){const d=z1(o,n,!1);if(d.length<2)return;const p=za(d.map(r=>r.p),!1),m=[];for(let r=0;r<=a;r++)m.push(o0(-t,s,r/a));const h=d.map((r,u)=>{const l=p[u];return m.map(w=>{const x=r.p[0]+l.nx*w*l.scale,g=r.p[1]+l.nz*w*l.scale;return[x,c(x,g),g]})});for(let r=0;r+1<h.length;r++){const u=d[r].s,l=d[r+1].s;for(let w=0;w<a;w++){const x=m[w],g=m[w+1];ha(e,h[r][w],h[r][w+1],h[r+1][w+1],h[r+1][w],[u,x],[u,g],[l,g],[l,x])}if(i>0){const w=f??e,x=h[r][0],g=h[r+1][0],v=p[r],z=[-v.nx,0,-v.nz];cn(w,[x[0],x[1]-i,x[2]],[g[0],g[1]-i,g[2]],g,x,[u,0],[l,0],[l,i],[u,i],z);const S=h[r][a],y=h[r+1][a],b=[v.nx,0,v.nz];cn(w,[S[0],S[1]-i,S[2]],[y[0],y[1]-i,y[2]],y,S,[u,0],[l,0],[l,i],[u,i],b)}}}function wi(e,o){const t=o.length;if(t<3)return;const s=o.map(({left:n,right:a,base:c,top:i})=>{const f=Math.max(i,c+.04);return[[n[0],c,n[1]],[n[0],f,n[1]],[a[0],f,a[1]],[a[0],c,a[1]]]});for(let n=0;n<t;n++){const a=s[n],c=s[(n+1)%t];for(let i=0;i<4;i++){const f=(i+1)%4;e.quad(a[i],a[f],c[f],c[i])}}}function _o(e,o,t,s,n,a,c,i=.85){const f=z1(o,i,c);if(f.length<(c?3:2))return;const d=f.map(r=>r.p),p=za(d,c),m=t*.5,h=d.map((r,u)=>{const l=p[u],w=l.nx*m*l.scale,x=l.nz*m*l.scale,g=[r[0]-w,r[1]-x],v=[r[0]+w,r[1]+x],z=a(g[0],g[1]),S=a(v[0],v[1]),y=Math.min(z,S)-n,b=Math.max(Math.max(z,S)+s,y+.04);return{left:g,right:v,base:y,top:b}});c?wi(e,h):vn(e,h)}function gr(e,o,t,s,n,a){for(let c=0;c<a;c++){const i=c/a*Math.PI*2,f=(c+1)/a*Math.PI*2,d=Math.cos(i),p=Math.sin(i),m=Math.cos(f),h=Math.sin(f);for(let r=0;r+1<n.length;r++){const[u,l]=n[r],[w,x]=n[r+1];if(Math.hypot(w-u,x-l)<1e-5)continue;const g=[o+u*d,t+l,s+u*p],v=[o+w*d,t+x,s+w*p],z=[o+w*m,t+x,s+w*h],S=[o+u*m,t+l,s+u*h];if(u<1e-5&&w>1e-5){const y=Hn(g,z,v),b=e.vertex(g,y,0,l),M=e.vertex(z,y,f*w,x),P=e.vertex(v,y,i*w,x);e.tri(b,M,P)}else if(w<1e-5&&u>1e-5){const y=Hn(g,v,S),b=e.vertex(g,y,i*u,l),M=e.vertex(v,y,0,x),P=e.vertex(S,y,f*u,l);e.tri(b,M,P)}else e.quadUV(g,v,z,S,[i*u,l],[i*w,x],[f*w,x],[f*u,l])}}}function wr(e,o,t,s,n,a){const c=[0,1,0],i=e.vertex([o,t,s],c,o,s),f=e.vertexCount;for(let d=0;d<a;d++){const p=d/a*Math.PI*2,m=o+Math.cos(p)*n,h=s+Math.sin(p)*n;e.vertex([m,t,h],c,m,h)}for(let d=0;d<a;d++){const p=(d+1)%a;e.tri(i,f+p,f+d)}}function oo(e){const o=_r.surfaces.find(t=>t.id===e);if(!o)throw new Error("Missing surface in ground_plan_picasso.json: "+e);return o.outline}function Ua(e,o){const t=fo(e)<0,s=za(e,!0),n=t?-1:1;return e.map((a,c)=>[a[0]+s[c].nx*o*n*s[c].scale,a[1]+s[c].nz*o*n*s[c].scale])}function Xo(e,o,t,s,n){const a=o.length>1&&o[0][0]===o[o.length-1][0]&&o[0][1]===o[o.length-1][1]?o.slice(0,-1):o;if(a.length<3)return;const c=fo(a)<0,i=z1(a,t,!0),f=i.length;for(let d=0;d<f;d++){const p=i[d].p,m=i[(d+1)%f].p,h=m[0]-p[0],r=m[1]-p[1],u=Math.hypot(h,r);if(u<1e-5)continue;const l=c?1:-1,w=[-r/u*l,0,h/u*l],x=s(p[0],p[1]),g=s(m[0],m[1]),v=i[d].s,z=d+1<f?i[d+1].s:v+u;cn(e,[p[0],x-n,p[1]],[m[0],g-n,m[1]],[m[0],g,m[1]],[p[0],x,p[1]],[v,0],[z,0],[z,n],[v,n],w)}}function c5(e,o,t){if(_e(e,o,t))return 0;let s=1/0;const n=t.length;for(let a=0;a<n;a++){const c=t[a],i=t[(a+1)%n];s=Math.min(s,Pc(e,o,c[0],c[1],i[0],i[1]))}return s}function r5(e){const[o,t]=bs(e,0),s=Us.cx,n=Us.cz;for(let a=0;a+1<Fs.length;a++){const[c,i]=Fs[a],[f,d]=Fs[a+1],p=f-c,m=d-i,h=s*m-n*p;if(Math.abs(h)<1e-9)continue;const r=((c-o)*m-(i-t)*p)/h,u=((c-o)*n-(i-t)*s)/h;if(u>=-1e-4&&u<=1+1e-4)return r}return 8}function i5(e,o,t){const s=gi(),n=M1.every(([a,c])=>Number.isFinite(a)&&Number.isFinite(c))?M1:ws.centreRowPalms.items.map(a=>a.at);{const a=o(s),c=o(e.base.junctionStone),i=o(e.base.ironBlack),f=o(e.concrete),d=o(e.base.lawn),p=v=>v<=134.58?-.95:v<=135.8?o0(-.95,-2.18,us(134.58,135.8,v)):v<=140.1?-2.18:o0(-2.18,-2.02,us(140.1,140.5,v)),m=v=>v<=134?.95:v<=135.8?o0(.95,2.02,us(134,135.8,v)):v<=140.1?2.02:o0(2.02,1.9,us(140.1,140.5,v)),h=v=>o0(0,.006,us(123,124.2,v)),r=(v,z,S=0)=>{const[y,b]=ne(v,z);return[y,i0(y,b)+S,b]},u=[],l=(v,z,S)=>{const y=Math.max(1,Math.ceil((z-v)/S));for(let b=0;b<y;b++)u.push(o0(v,z,b/y))};l(123,134,.5),l(134,134.58,.3),l(134.58,135.8,.3),l(135.8,140.1,.45),l(140.1,140.5,.25),u.push(140.5);for(let v=0;v+1<u.length;v++){const z=u[v],S=u[v+1],y=p(z),b=m(z),M=p(S),P=m(S),E=h(z),q=h(S),G=[y,y*.5,0,b*.5,b],T=[M,M*.5,0,P*.5,P];for(let D=0;D<4;D++)As(a,r(z,G[D],E),r(z,G[D+1],E),r(S,T[D+1],q),r(S,T[D],q));const A=r(z,y,E),I=r(S,M,q),R=r(z,b,E),W=r(S,P,q);a.quad([I[0],I[1]-.45,I[2]],[A[0],A[1]-.45,A[2]],A,I),a.quad([R[0],R[1]-.45,R[2]],[W[0],W[1]-.45,W[2]],W,R)}{const z=h(140.5),S=r(140.5,p(140.5),z),y=r(140.5,m(140.5),z);a.quad([y[0],y[1]-.45,y[2]],[S[0],S[1]-.45,S[2]],S,y)}const w=[{s0:134.02,s1:134.28,o0:-.95,o1:.95,segs:2},{s0:135.7,s1:136,o0:-2,o1:1.8,segs:4},{s0:134.32,s1:134.58,o0:-11.45,o1:-.75,segs:12}];for(const v of w)for(let z=0;z<v.segs;z++){const S=o0(v.o0,v.o1,z/v.segs),y=o0(v.o0,v.o1,(z+1)/v.segs);Pe(c,[r(v.s0,S,.011),r(v.s0,y,.011),r(v.s1,y,.011),r(v.s1,S,.011)],.04)}const x=[{s:135.25,o:.28,ls:.65,lo:.42,kind:"iron"},{s:135.25,o:-.35,ls:.56,lo:.34,kind:"concrete"},{s:132.4,o:-.15,ls:.38,lo:.38,kind:"iron"}];for(const v of x){const z=v.ls*.5,S=v.lo*.5;Pe(i,[r(v.s-z,v.o-S,.012),r(v.s-z,v.o+S,.012),r(v.s+z,v.o+S,.012),r(v.s+z,v.o-S,.012)],.03);const y=z-.035,b=S-.035,M=v.kind==="concrete"?f:i,P=v.kind==="concrete"?.015:.014;Pe(M,[r(v.s-y,v.o-b,P),r(v.s-y,v.o+b,P),r(v.s+y,v.o+b,P),r(v.s+y,v.o-b,P)],.025)}const g=(v,z,S,y,b,M)=>{for(let P=0;P<b;P++){const E=o0(v,z,P/b),q=o0(v,z,(P+1)/b);for(let G=0;G<M;G++){const T=o0(S,y,G/M),A=o0(S,y,(G+1)/M);As(d,r(E,T,.004),r(E,A,.004),r(q,A,.004),r(q,T,.004))}}};g(123,125.95,-4.85,-.95,4,4),g(125.95,134.58,-11.45,-.95,10,10)}{const a=o(s),c=o(e.base.painted),i=o(e.base.junctionStone),f=o(e.base.lawn),d=o(e.plaster);vr(a,Fs,.95,.95,1,2,(g,v)=>i0(g,v)+.003,.45,d);for(const g of g2.flights){if(g.id==="picasso-path-cervantes-steps")continue;const v=g.foot,z=g.toward,S=Jt(v,[z[0]-v[0],z[1]-v[1]]),y=0,b=g.risers,[M,P]=n0(S,y,0),[E,q]=n0(S,g.end,0),G=i0(M,P),T=i0(E,q),A=Math.max(.05,T-G),I=Math.min(G,T)-.25,R=-.95,W=g.across[1],D=(V,N,H)=>{const[Q,h0]=n0(S,V,N);return[Q,H,h0]};if(b[0]>y+.02){const V=G+.006;Pe(a,[D(y,R,V),D(y,W,V),D(b[0],W,V),D(b[0],R,V)],.032,V-.032),Pe(c,[D(y,R,V-.032),D(y,W,V-.032),D(b[0],W,V-.032),D(b[0],R,V-.032)],.1,I)}b.forEach((V,N)=>{const H=N+1<b.length?b[N+1]:g.end,[Q,h0]=n0(S,H,(R+W)*.5),x0=G+A*(N+1)/b.length+.008,p0=N+1===b.length?T+.008:Math.max(x0,i0(Q,h0)+.008),q0=p0-.032;Pe(c,[D(V,R,q0),D(V,W,q0),D(H,W,q0),D(H,R,q0)],.1,I);const j0=Math.min(V+.085,H);Pe(i,[D(V,R,p0),D(V,W,p0),D(j0,W,p0),D(j0,R,p0)],.032,q0),H>j0+.005&&Pe(a,[D(j0,R,p0),D(j0,W,p0),D(H,W,p0),D(H,R,p0)],.032,q0)});const _=W,j=.95,C=8,F=Math.max(.1,g.end-y),O=V=>{const N=Ve((V-y)/F,0,1),[H,Q]=n0(S,V,(_+j)*.5),h0=o0(G,T,N);return N<=.001||N>=.999?h0+.006:Math.max(h0,i0(H,Q))+.008};for(let V=0;V<C;V++){const N=o0(y,g.end,V/C),H=o0(y,g.end,(V+1)/C),Q=O(N),h0=O(H);Pe(a,[D(N,_,Q),D(N,j,Q),D(H,j,h0),D(H,_,h0)],.038),Pe(c,[D(N,_,Q-.038),D(N,j,Q-.038),D(H,j,h0-.038),D(H,_,h0-.038)],.1,I)}}const{offset:p,thickness:m,coping:h,below:r}=f1.wall,u=f1.lawnBelowPath;for(const[g,v]of f1.spans){const z=Math.max(2,Math.ceil((v-g)/1)),S=Array.from({length:z+1},(y,b)=>{const M=o0(g,v,b/z),P=r5(M),E=bs(M,P),q=bs(M,p),G=bs(M,p+m),T=bs(M,Math.max(p+m+.3,P-.95)),A=i0(E[0],E[1])-u,I=i0(q[0],q[1]),R=Math.min(I,A)-r,W=Math.max(A,I+.08)+h;return{outer:q,inner:G,edge:T,lawnY:A,footY:R,wallTopY:W}});vn(d,S.map(y=>({left:y.outer,right:y.inner,base:y.footY,top:y.wallTopY})));for(let y=0;y+1<S.length;y++){const b=S[y],M=S[y+1],P=[(b.inner[0]+b.edge[0])*.5,(b.inner[1]+b.edge[1])*.5],E=[(M.inner[0]+M.edge[0])*.5,(M.inner[1]+M.edge[1])*.5];As(f,[b.inner[0],b.lawnY,b.inner[1]],[P[0],b.lawnY,P[1]],[E[0],M.lawnY,E[1]],[M.inner[0],M.lawnY,M.inner[1]]),As(f,[P[0],b.lawnY,P[1]],[b.edge[0],b.lawnY,b.edge[1]],[M.edge[0],M.lawnY,M.edge[1]],[E[0],M.lawnY,E[1]])}for(const y of[S[0],S[S.length-1]]){const b=z1([y.inner,y.edge],1,!1).map(P=>P.p),M=za(b,!1);vn(d,b.map((P,E)=>{const q=M[E].nx*.09,G=M[E].nz*.09,T=Math.min(i0(P[0],P[1]),y.lawnY)-r;return{left:[P[0]-q,P[1]-G],right:[P[0]+q,P[1]+G],base:T,top:Math.max(y.lawnY+h,T+.08)}}))}}const l=oo("picasso-west-lawn-strip");Ze(f,l,1.5,(g,v)=>i0(g,v)+.04),_o(d,l,.12,.06,.45,i0,!0,1);const w=oo("picasso-west-brick-path"),x=o(e.base.terracotta);Ze(x,w,1.5,(g,v)=>i0(g,v)+.012),Xo(x,w,1.5,(g,v)=>i0(g,v)+.012,.45);{const g=[w[1],w[2],w[3]],v=o(e.concrete),z=o(e.base.pot);_o(v,g,.18,.018,.22,i0,!1,.8);const S=.09,y=.11,b=.094;for(let M=0;M+1<g.length;M++){const P=g[M],E=g[M+1],q=Math.hypot(E[0]-P[0],E[1]-P[1]);if(q<.05)continue;const G=Jt(P,[E[0]-P[0],E[1]-P[1]]),T=Math.max(1,Math.floor(q/y));for(let A=0;A<T;A++){const I=(A+.5)*(q/T)-b*.5,R=I+b,W=(D,_)=>{const[j,C]=n0(G,D,_);return[j,i0(j,C)+.03,C]};Pe(z,[W(I,-S),W(I,S),W(R,S),W(R,-S)],.06)}}}}{const a=o(e.asphalt),c=o(e.asphaltStripe),i=o(e.disabledBlue),f=o(e.concrete),d=o(e.plaster),p=o(e.base.soil),m=o(e.base.lawn),h=o(e.base.terracotta);Ze(a,jn,2,(q,G)=>i0(q,G)),Xo(a,jn,2,(q,G)=>i0(q,G),.45),Ze(a,Bn,2,(q,G)=>i0(q,G)-.002),Xo(a,Bn,2,(q,G)=>i0(q,G)-.002,.45);const r=(q,G)=>i0(q,G)+.016,u=.11;for(const[q,G]of[[2,74],[79,97.5]]){Ke(c,Us,q,G,2.95-u*.5,2.95+u*.5,1.2,.2,r);const T=Math.round((G-q)/2.5);for(let A=0;A<=T;A++){const I=A===T?G:q+A*2.5;Ke(c,Us,I-u*.5,I+u*.5,2.95-4.8,2.95,.2,1.2,r)}}const[l,w]=po.centreRow.points,x=Math.hypot(w[0]-l[0],w[1]-l[1]),g=Jt(l,[w[0]-l[0],w[1]-l[1]]),v=n.map(([q,G])=>Pt(g,q,G)[0]),z=(q,G)=>v.some(T=>Math.abs(q-T)<G),S=Math.ceil(x/1);for(let q=0;q<S;q++){const G=o0(0,x,q/S),T=o0(0,x,(q+1)/S);z((G+T)*.5,.65)||Ke(c,g,G,T,-.06,.06,1,.2,r)}const y=Math.floor(x/2.5);for(let q=0;q<=y;q++){const G=Math.min(x,q*2.5);z(G,.85)||(Ke(c,g,G-u*.5,G+u*.5,-4.8,0,.2,1.2,r),Ke(c,g,G-u*.5,G+u*.5,0,4.8,.2,1.2,r))}const[b,M]=po.southRow.points,P=Jt(b,[M[0]-b[0],M[1]-b[1]]),E=[0,3.2,6.4,8.9,11.4,14];Ke(c,P,0,14,2.2-u*.5,2.2+u*.5,1,.2,r);for(const q of E)Ke(c,P,q-u*.5,q+u*.5,-2.5,2.2,.2,1.2,r);for(const[q,G]of[[0,3.2],[3.2,6.4]]){const T=(q+G)*.5,A=-.25,I=.68;Ke(i,P,T-I,T+I,A-I,A+I,I,I,r);const R=(j,C)=>i0(j,C)+.02,W=.09;Ke(c,P,T-I-W,T+I+W,A-I-W,A-I,I,.1,R),Ke(c,P,T-I-W,T+I+W,A+I,A+I+W,I,.1,R),Ke(c,P,T-I-W,T-I,A-I,A+I,.1,I,R),Ke(c,P,T+I,T+I+W,A-I,A+I,.1,I,R);const D=(j,C)=>{const[F,O]=n0(P,T-j,A+C);return[F,R(F,O),O]},_=(j,C,F,O)=>{As(c,D(j,F),D(C,F),D(C,O),D(j,O))};{const V=D(-.1,.34);for(let N=0;N<8;N++){const H=N/8*Math.PI*2,Q=(N+1)/8*Math.PI*2,h0=D(-.1+Math.cos(H)*.075,.34+Math.sin(H)*.075),x0=D(-.1+Math.cos(Q)*.075,.34+Math.sin(Q)*.075);uc(c,V,h0,x0,[V[0],V[2]],[h0[0],h0[2]],[x0[0],x0[2]])}}_(-.14,-.055,-.04,.23),_(-.08,.16,.07,.145),_(-.14,.21,-.06,.02),As(c,D(.14,-.02),D(.22,-.02),D(.34,-.34),D(.26,-.34)),_(.26,.4,-.34,-.265);{const V=115*Math.PI/180,N=348*Math.PI/180,H=12;for(let Q=0;Q<H;Q++){const h0=o0(V,N,Q/H),x0=o0(V,N,(Q+1)/H),p0=Math.cos(h0),q0=Math.sin(h0),j0=Math.cos(x0),B0=Math.sin(x0);As(c,D(-.1+p0*.14,-.17+q0*.14),D(-.1+p0*.22,-.17+q0*.22),D(-.1+j0*.22,-.17+B0*.22),D(-.1+j0*.14,-.17+B0*.14))}}}{const I=F=>-.32*Math.sin(Ve((F-1.5)/7,0,1)*Math.PI),R=F=>{const[O,V]=n0(P,F,1.95),N=i0(O,V)+.008,H=2.38+I(F),Q=Math.max(H+.92,3.28),[h0,x0]=n0(P,F,H),[p0,q0]=n0(P,F,Q),j0=Math.max(i0(h0,x0)+.28,i0(p0,q0)+.16);return{yFoot:N,yTop:j0}},W=R(2.452),D=R(3.948),_=Math.min(W.yFoot,D.yFoot)-.14,j=(F,O,V,N)=>{const[H,Q]=n0(P,F,O);return[H,o0(N.yFoot,N.yTop,V),Q]},C=4;for(let F=0;F<C;F++){const O=F/C,V=(F+1)/C,N=o0(1.95,3.25,O),H=o0(1.95,3.25,V);Pe(f,[j(2.452,N,O,W),j(2.452,H,V,W),j(3.948,H,V,D),j(3.948,N,O,D)],.14,_)}}{const[q,G]=Ne.binYard.front,T=Jt(q,[G[0]-q[0],G[1]-q[1]]);Ke(c,T,5.2,7.3,-2.35,-2.25,1,.1,r),Ke(c,T,7.25,7.35,-2.75,-1.9,.1,.5,r)}{const G=Or,A=G-.24,[I,R]=sa,W=Array.from({length:36},(C,F)=>{const O=F/36*Math.PI*2,V=Math.cos(O),N=Math.sin(O),H=[I+V*G,R+N*G],Q=[I+V*A,R+N*A],h0=i0(H[0],H[1]),x0=i0(Q[0],Q[1]);return{left:H,right:Q,base:Math.min(h0,x0)-.12,top:Math.max(h0,x0)+.18}});wi(d,W);const D=3,_=(C,F)=>{const O=F/36*Math.PI*2,V=I+Math.cos(O)*C,N=R+Math.sin(O)*C;return[V,i0(V,N)+.14,N]},j=[I,i0(I,R)+.14,R];for(let C=0;C<36;C++){const F=(C+1)%36,O=(A+.02)/D,V=_(O,C),N=_(O,F);uc(p,j,N,V,[I,R],[N[0],N[2]],[V[0],V[2]]);for(let H=1;H<D;H++){const Q=(A+.02)*H/D,h0=(A+.02)*(H+1)/D;As(p,_(Q,C),_(h0,C),_(h0,F),_(Q,F))}}}for(const[q,G]of n){const T={ox:q,oz:G,ax:g.ax,az:g.az,cx:g.cx,cz:g.cz},A=.44,I=[n0(T,-A,-A),n0(T,A,-A),n0(T,A,A),n0(T,-A,A)];_o(d,I,.12,.16,.1,i0,!0,.5);const R=.4,W=i0(q,G)+.13,D=(_,j)=>{const[C,F]=n0(T,_,j);return[C,W,F]};Pe(p,[D(-R,-R),D(-R,R),D(R,R),D(R,-R)],.14)}{const q=oo("picasso-gatehouse-island"),G=oo("picasso-gatehouse-lawn");Ze(h,q,1.5,(A,I)=>i0(A,I)+.15),_o(d,q,.18,.165,.12,i0,!0,.8),Ze(m,G,1.2,(A,I)=>i0(A,I)+.195),_o(d,G,.14,.215,.08,i0,!0,.8);const T=oo("picasso-entry-planter");Ze(p,T,1,(A,I)=>i0(A,I)+.22),_o(d,T,.18,.25,.12,i0,!0,.7)}}{const a=o(e.azulejo),c=o(e.base.terracotta),i=o(e.plaster),f=o(e.base.soil),d=o(e.gravel),p=o(e.base.coping),m=o(e.base.poolTile),[h,r]=po.southRow.points,u=Jt(h,[r[0]-h[0],r[1]-h[1]]),l=[-u.cx,0,-u.cz],w=-1.2,x=2.45,g=3.95,v=13.4,z=I=>{const R=Ve((I-1.5)/7,0,1);return-.32*Math.sin(R*Math.PI)},S=I=>{const R=2.38+z(I),W=R+.44,D=Math.max(W+.48,3.28),[_,j]=n0(u,I,R),[C,F]=n0(u,I,W),[O,V]=n0(u,I,D),N=i0(_,j),H=Math.max(N+.28,i0(O,V)+.16),Q=(N+H)*.5;return{c1:R,c2:W,c3:D,x1:_,z1:j,x2:C,z2:F,x3:O,z3:V,y0:N,y1:Q,y2:H}},y=[[w,x,8],[g,v,20]];for(const[I,R,W]of y){for(let D=0;D<W;D++){const _=o0(I,R,D/W),j=o0(I,R,(D+1)/W),C=S(_),F=S(j);cn(a,[C.x1,C.y0-.02,C.z1],[F.x1,F.y0-.02,F.z1],[F.x1,F.y1-.025,F.z1],[C.x1,C.y1-.025,C.z1],[_,0],[j,0],[j,.154],[_,.154],l);const[O,V]=n0(u,_,C.c1-.02),[N,H]=n0(u,j,F.c1-.02);Pe(c,[[O,C.y1,V],[C.x2,C.y1,C.z2],[F.x2,F.y1,F.z2],[N,F.y1,H]],.032),cn(a,[C.x2,C.y1,C.z2],[F.x2,F.y1,F.z2],[F.x2,F.y2-.025,F.z2],[C.x2,C.y2-.025,C.z2],[_,0],[j,0],[j,.154],[_,.154],l);const[Q,h0]=n0(u,_,C.c2-.02),[x0,p0]=n0(u,j,F.c2-.02);Pe(c,[[Q,C.y2,h0],[C.x3,C.y2,C.z3],[F.x3,F.y2,F.z3],[x0,F.y2,p0]],.035)}for(const[D,_]of[[I,I+.06],[R-.06,R]]){const j=S(D),C=S(_),F=Math.min(j.y0,C.y0)-.14,O=(V,N,H)=>{const[Q,h0]=n0(u,V,N);return[Q,H,h0]};Pe(i,[O(D,j.c1+.004,j.y1-.025),O(D,j.c2+.004,j.y1-.025),O(_,C.c2+.004,C.y1-.025),O(_,C.c1+.004,C.y1-.025)],.12,F),Pe(i,[O(D,j.c2+.004,j.y2-.025),O(D,j.c3,j.y2-.025),O(_,C.c3,C.y2-.025),O(_,C.c2+.004,C.y2-.025)],.14,F)}}const b=go.parterre.corners,M=oo("picasso-formal-garden-courtyard"),[P]=Pt(u,rs[0][0],rs[0][1]),[E]=Pt(u,rs[1][0],rs[1][1]),q=[n0(u,P,3.25),n0(u,E,3.25),M[1],M[0],M[10],M[9],rs[3],rs[4]],G=(I,R)=>{const[W,D]=Pt(u,I,R),_=i0(I,R);if(W>=w-.5&&W<=v+.5&&D<5.65){const j=S(Ve(W,w,v)),C=Math.max(.02,j.y2-i0(j.x3,j.z3));return _+o0(C,.02,us(3.25,5.65,D))}return _+.02};Ze(c,q,1.8,G),Xo(c,q,1.8,G,.45),Ze(c,M,1.8,(I,R)=>i0(I,R)+.02,[b]),Xo(c,M,1.8,(I,R)=>i0(I,R)+.02,.45);const T=[[-59.2,32],[-57.5,31.3],[-55.3,32.8],[-53.6,35],[-54.4,36.6],[-56.8,35.5],[-58.8,33.8]];_o(i,T,.2,.24,.12,i0,!0,.7),Ze(f,Ua(T,.08),1,(I,R)=>i0(I,R)+.18);const A=[[-51.4,34.4],[-49.5,32.2],[-46.8,30.6],[-45,31.5],[-46.2,33.4],[-48.6,34.8],[-50.8,35.6]];_o(i,A,.2,.24,.12,i0,!0,.7),Ze(f,Ua(A,.08),1,(I,R)=>i0(I,R)+.18),_o(i,b,go.parterre.kerb.width,go.parterre.kerb.height,.14,i0,!0,.9),Ze(d,Ua(b,go.parterre.kerb.width*.45),1.5,(I,R)=>i0(I,R)+.04);{const{centre:I,outerRadius:R,rimHeight:W,tierHeight:D}=go.parterre.fountain,[_,j]=I,C=i0(_,j)+.04,F=R-.2,O=[[R+.04,-.1],[R,W-.06],[R+.05,W-.05],[R+.05,W],[F-.02,W],[F-.02,W-.06],[F,W-.06],[F,.08]];gr(p,_,C,j,O,32),wr(m,_,C+W-.08,j,F-.01,32),gr(p,_,C,j,[[.34,.08],[.32,.24],[.22,.34],[.18,.72],[.28,.8],[.62,.88],[.66,.94],[.58,.95],[.16,.88],[.13,1.16],[.32,1.24],[.34,1.28],[.12,1.25],[.06,D],[0,D]],24),wr(m,_,C+.92,j,.56,24)}}{const a=o(e.asphalt),c=o(e.concrete),i=o(e.laneConcrete),f=o(e.base.junctionStone),d=o(e.base.ironBlack),p=o(e.castIronGrate),m=o(e.base.terracotta),h=[ea[0],...ta];vr(a,h,3.2,3.2,1.5,4,i0,.45),Ke(a,So,0,24,-12,-3,2,2.25,(v,z)=>i0(v,z)-.005,(v,z,S,y)=>[S,y]);const r=oo("picasso-hotel-apron");Ze(a,r,2,(v,z)=>i0(v,z)-.004),Xo(a,r,2,(v,z)=>i0(v,z)-.004,.45);const u=oo("picasso-beach-road-forecourt");Ze(a,u,2,(v,z)=>i0(v,z)-.004),Xo(a,u,2,(v,z)=>i0(v,z)-.004,.45);{const v=[[-18,47],[-13.8,57.5],[-8,64.4],[-4.7,68.8],[-.7,72.5],[2,73.2],[3.6,70.6],[-2.5,66.8],[-8,60.5],[-14.5,47.8]],z=(S,y)=>{const[b]=b1(S,y),[M,P]=Ge(Ve(b,24,68),7.2);return Math.min(i0(S,y),i0(M,P)+.08)-.007};Ze(a,v,1.5,z),Xo(a,v,1.5,z,.55)}const l=oo("picasso-service-pavement");Ze(c,l,1.2,(v,z)=>i0(v,z)+.12),Xo(c,l,1.2,(v,z)=>i0(v,z)+.12,.48);const w=[l[0],l[14],l[13],l[12]];_o(f,w,.14,.125,.45,i0,!1,.8);{const v=[[24.2,3.6,-1.7,.12],[27.5,3.85,-1.8,.085],[33,3.95,-1.2,.08],[36.3,4,-.5,.08],[42.5,3.85,.8,.08],[46.1,3.8,1.6,.08],[49.05,4.3,2.5,.07]],z=[];for(let b=0;b+1<v.length;b++){const[M,P,E,q]=v[b],[G,T,A,I]=v[b+1],R=Math.max(2,Math.ceil((G-M)/1.4));for(let W=0;W<R;W++){const D=W/R,_=(W+1)/R,j=o0(M,G,D),C=o0(M,G,_),F=o0(P,T,D),O=o0(P,T,_),V=o0(E,A,D),N=o0(E,A,_),H=i0(...Ge(j,F))+o0(q,I,D),Q=i0(...Ge(C,O))+o0(q,I,_),[h0,x0]=Ge(j,F),[p0,q0]=Ge(C,O),[j0,B0]=Ge(j,V),[ct,w0]=Ge(C,N);b===0&&W===0&&z.push([h0,x0]),z.push([p0,q0]),Pe(c,[[j0,H,B0],[h0,H,x0],[p0,Q,q0],[ct,Q,w0]],.52)}}_o(f,z,.14,.09,.48,i0,!1,.8);const S=[[-7.33,64.06],[-4.2,68.4],[-.2,72.1],[1.36,72.03]],y=[];for(let b=0;b+1<S.length;b++){const M=S[b],P=S[b+1],E=Math.hypot(P[0]-M[0],P[1]-M[1]);if(E<.05)continue;const q=Jt(M,[P[0]-M[0],P[1]-M[1]]),G=Math.max(2,Math.ceil(E/1.4));for(let T=0;T<G;T++){const A=o0(0,E,T/G),I=o0(0,E,(T+1)/G),[R,W]=n0(q,A,-.78),[D,_]=n0(q,I,-.78),[j,C]=n0(q,A,.3),[F,O]=n0(q,I,.3),V=i0(R,W)+.06,N=i0(D,_)+.06;T===0&&y.push([R,W]),y.push([D,_]),Pe(c,[[j,V,C],[R,V,W],[D,N,_],[F,N,O]],.52)}}_o(f,y,.14,.07,.48,i0,!1,.8)}{const v=Ne.binStoreDetails.street.ramp,z=.13,S=z+v.width,y=4,b=(M,P,E)=>{const[q,G]=Ge(M,P);return[q,i0(q,G)+E,G]};for(let M=0;M<y;M++){const P=o0(v.to,v.from,M/y),E=o0(v.to,v.from,(M+1)/y),q=o0(.01,v.rise,M/y),G=o0(.01,v.rise,(M+1)/y);Pe(c,[b(P,S,q),b(P,z,q),b(E,z,G),b(E,S,G)],.14)}Pe(c,[b(0,S,v.rise),b(0,z,v.rise),b(1.55,z,v.rise),b(1.55,S,v.rise)],.14)}const x=oo("picasso-beach-lane-concrete");Ze(c,x,1.6,(v,z)=>i0(v,z)-.008),Xo(c,x,1.6,(v,z)=>i0(v,z)-.008,.45),Ke(i,qn,0,Dn,-1.7,1.7,1,.85,(v,z)=>i0(v,z)+.004,(v,z)=>[v,-z]);{const v=Dn-.55,z=Math.ceil(v/1),S=(y,b,M)=>{const[P,E]=Jo(y,b);return[P,i0(P,E)+M,E]};for(let y=0;y<z;y++){const b=o0(0,v,y/z),M=o0(0,v,(y+1)/z);Pe(c,[S(b,-1.65,.12),S(b,-2.95,.12),S(M,-2.95,.12),S(M,-1.65,.12)],.48)}_o(f,[Jo(0,-1.65),Jo(v,-1.65)],.14,.125,.45,i0,!1,1)}const g=(v,z,S,y)=>{const b=S*.5,M=y*.5,P=z-b,E=z+b,q=v-M,G=v+M,T=(N,H)=>i0(...Jo(N,H)),[A,I,R,W]=[T(q,P),T(q,E),T(G,P),T(G,E)],D=(N,H,Q)=>{const[h0,x0]=Jo(N,H),p0=(H-P)/(E-P);return[h0,o0(o0(A,I,p0),o0(R,W,p0),(N-q)/(G-q))+Q,x0]},_=.035,j=Math.max(4,Math.round(S/.5));Pe(d,[D(q,E,.008),D(q,P,.008),D(G,P,.008),D(G,E,.008)],.045),Pe(d,[D(q,E,.015),D(q,P,.015),D(q+_,P,.015),D(q+_,E,.015)],.04),Pe(d,[D(G-_,E,.015),D(G-_,P,.015),D(G,P,.015),D(G,E,.015)],.04),Pe(d,[D(q,P+_,.015),D(q,P,.015),D(G,P,.015),D(G,P+_,.015)],.04),Pe(d,[D(q,E,.015),D(q,E-_,.015),D(G,E-_,.015),D(G,E,.015)],.04);const C=P+_,F=E-_,O=q+_,V=G-_;for(let N=0;N<j;N++){const H=o0(C,F,N/j),Q=o0(C,F,(N+1)/j),h0=N/j*S,x0=(N+1)/j*S;ha(p,D(O,H,.016),D(O,Q,.016),D(V,Q,.016),D(V,H,.016),[h0,0],[x0,0],[x0,.5],[h0,.5])}};g(16,0,3.3,.38);{const[v,z]=zs.mouth.grate.centre,[S,y]=Pt(qn,v,z);g(S,-y,zs.mouth.grate.length,zs.mouth.grate.width)}Ke(m,qn,34.95,Dn,-5.5,6.5,.55,.85,(v,z)=>i0(v,z)-.02,(v,z,S,y)=>[S,y]),Ke(m,qn,Dn,40,-5.5,6.5,.85,.85,(v,z)=>i0(v,z)+.003,(v,z,S,y)=>[S,y]),Xo(m,[Jo(34.95,5.5),Jo(34.95,-6.5),Jo(40,-6.5),Jo(40,5.5)],1.5,(v,z)=>i0(v,z)-.02,.45)}{const a=o(t),c=[ea[0],...ta],i=[ne(123,0),ne(140.5,0)],f=oo("picasso-service-pavement"),d=[jn,Bn,rs,oo("picasso-formal-garden-courtyard"),f,oo("picasso-hotel-apron"),oo("picasso-beach-road-forecourt"),oo("picasso-beach-lane-concrete"),oo("picasso-west-lawn-strip"),oo("picasso-west-brick-path")],p=(z,S)=>{let y=Math.min(Math.max(0,jo(z,S,c)-3.2),Math.max(0,jo(z,S,Fs)-1),Math.max(0,jo(z,S,y1)-3),Math.max(0,jo(z,S,i)-2.2));if(y>0){for(const R of d)if(y=Math.min(y,c5(z,S,R)),y===0)break}const b=us(-112,-118,z)*us(-32,-38,S),M=o0(.1,.12,b);let P=y<=4?.35:o0(.35,M,us(4,8,y)),E=i0(z,S);const[q,G]=b1(z,S),T=z>=-15&&z<=12&&S>=45&&S<=78,A=q>=20&&q<=78&&G>=-4&&G<=8;if((T||A)&&(P=Math.max(P,.45),A||G<=9.5)){const[R,W]=Ge(Ve(q,20,74),7.5);E=Math.min(E,i0(R,W))}let I=E-P;return S>=100&&z>=10?I=Math.min(I,-2.65):S>=102.5&&z>=-60&&(I=Math.min(I,-2.05)),I},m=ne(123,-6),h=ne(123,3),r=Math.max(-75,ne(123,0)[0]+18),u=[m,[-118,-35],[-145,-35],[-145,-95],[-115,-95],[-115,so.z0],[so.x1,so.z0],[so.x1,so.z1],[-84,so.z1],[-84,34],h];Ze(a,u,2,p,[f]);const l=(z,S,y)=>{const b=z1(z,S,!1),M=(P,E,q,G,T,A,I,R,W)=>{const D=Math.max(T,I),_=Math.max(A,R),j=Math.min(T,I)-.04,C=Math.min(A,R)-.04,O=T+A>=I+R?W:[-W[0],0,-W[2]];cn(a,[P[0],j,P[1]],[E[0],C,E[1]],[E[0],_,E[1]],[P[0],D,P[1]],[q,j],[G,C],[G,_],[q,D],O)};for(let P=0;P+1<b.length;P++){const E=b[P].p,q=b[P+1].p,G=b[P].s,T=b[P+1].s,A=q[0]-E[0],I=q[1]-E[1],R=Math.hypot(A,I);if(R<1e-5)continue;const W=[-I/R,0,A/R],D=p(E[0],E[1]),_=p(q[0],q[1]),j=y(E[0],E[1]),C=y(q[0],q[1]),F=D-j,O=_-C;if(F*O<-1e-6){const V=-F/(O-F),N=[o0(E[0],q[0],V),o0(E[1],q[1],V)],H=o0(G,T,V),Q=o0(D,_,V);M(E,N,G,H,D,Q,j,Q,W),M(N,q,H,T,Q,_,Q,C,W)}else M(E,q,G,T,D,_,j,C,W)}};l([[-145,-35],[-118,-35],m],1,()=>0),l([h,[-84,34],[-84,so.z1],[r,so.z1]],1,()=>0);const w=-.27-.014,x=[-6,-5,-4,-3,-2,-1,0,1,2,3],g=x.map(z=>ne(123,z)),v=z=>z<=-5?o0(0,w,Ve(z+6,0,1)):z>=2?o0(w,0,Ve(z-2,0,1)):w;for(let z=0;z+1<x.length;z++){const S=x[z],y=x[z+1],b=g[z],M=g[z+1],P=M[0]-b[0],E=M[1]-b[1],q=Math.hypot(P,E);if(q<1e-5)continue;const G=[-E/q,0,P/q],T=p(b[0],b[1]),A=p(M[0],M[1]),I=v(S),R=v(y),W=T-I,D=A-R,_=(j,C,F,O,V,N,H,Q)=>{const h0=Math.max(V,H),x0=Math.max(N,Q),p0=Math.min(V,H)-.04,q0=Math.min(N,Q)-.04,j0=V+N>=H+Q?G:[-G[0],0,-G[2]];cn(a,[j[0],p0,j[1]],[C[0],q0,C[1]],[C[0],x0,C[1]],[j[0],h0,j[1]],[F,p0],[O,q0],[O,x0],[F,h0],j0)};if(W*D<-1e-6){const j=-W/(D-W),C=[o0(b[0],M[0],j),o0(b[1],M[1],j)],F=o0(S,y,j),O=o0(T,A,j);_(b,C,S,F,T,O,I,O),_(C,M,F,y,O,A,O,R)}else _(b,M,S,y,T,A,I,R)}}{const a=o(e.sea),c=-120,i=220,f=106,d=330,p=-2.6,m=1.2,h=12,r=8;for(let u=0;u<h;u++){const l=o0(c,i,u/h),w=o0(c,i,(u+1)/h);for(let x=0;x<r;x++){const g=o0(f,d,x/r),v=o0(f,d,(x+1)/r),z=o0(p,m,x/r),S=o0(p,m,(x+1)/r);ha(a,[l,z,g],[w,z,g],[w,S,v],[l,S,v],[l,g],[w,g],[w,v],[l,v])}}}}const je=`
vec3 x3Bounce(vec3 albedo, vec3 wn, float strength) {
  float up = clamp(wn.y * 0.5 + 0.5, 0.0, 1.0);
  float warm = max(uSkyWarm, smoothstep(0.32, 0.14, uSunDir.y));
  vec3 skyMid = vec3(0.115, 0.138, 0.172);
  vec3 gndMid = vec3(0.155, 0.138, 0.114);
  vec3 skyGold = vec3(0.175, 0.122, 0.074);
  vec3 gndGold = vec3(0.195, 0.125, 0.068);
  vec3 skyCol = mix(skyMid, skyGold, warm);
  vec3 gndCol = mix(gndMid, gndGold, warm);
  float sunScale = mix(clamp(uSunDir.y * 1.15 + 0.45, 0.55, 1.15), 0.72, warm);
  return albedo * mix(gndCol, skyCol, up) * (strength * sunScale);
}
`;function l5(e){if(typeof document>"u")return It({key:`x3-sign-${e}-fallback`,surface:"PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){ PS s = newPS(); s.albedo = vec3(0.85); s.rough = 0.55; return s; }"});const o=document.createElement("canvas"),t=e==="picasso"||e==="juangris"||e==="comunidad"||e==="90miles";o.width=t?512:256,o.height=t?128:256;const s=o.getContext("2d");if(s)if(e==="picasso"||e==="juangris"){s.fillStyle="#f2efe8",s.fillRect(0,0,o.width,o.height),s.strokeStyle="#222938",s.lineWidth=6,s.strokeRect(6,6,o.width-12,o.height-12),s.fillStyle="#172235",s.font="bold 46px Georgia, serif",s.textAlign="center",s.textBaseline="middle";const c=e==="picasso"?"CALLE DE PICASSO":"CALLE DE JUAN GRIS";s.fillText(c,o.width/2,o.height/2+2,o.width-36),s.strokeStyle="rgba(80,80,75,0.22)",s.lineWidth=2;for(let i=64;i<o.width;i+=64)s.beginPath(),s.moveTo(i,8),s.lineTo(i,o.height-8),s.stroke()}else e==="moto-p"?(s.fillStyle="#0e4ea3",s.fillRect(0,0,256,256),s.strokeStyle="#f4f6f9",s.lineWidth=10,s.strokeRect(10,10,236,236),s.fillStyle="#ffffff",s.font="bold 150px Arial, sans-serif",s.textAlign="left",s.textBaseline="middle",s.fillText("P",32,118),s.strokeStyle="#ffffff",s.lineWidth=9,s.beginPath(),s.arc(146,198,22,0,Math.PI*2),s.stroke(),s.beginPath(),s.arc(212,198,22,0,Math.PI*2),s.stroke(),s.beginPath(),s.moveTo(146,198),s.lineTo(170,168),s.lineTo(202,168),s.lineTo(212,198),s.moveTo(192,150),s.lineTo(210,150),s.stroke()):e==="extintor"?(s.fillStyle="#c11818",s.fillRect(0,0,256,256),s.strokeStyle="#f5f5f5",s.lineWidth=8,s.strokeRect(8,8,240,240),s.fillStyle="#ffffff",s.fillRect(102,76,52,98),s.fillRect(114,56,28,22),s.beginPath(),s.moveTo(142,62),s.lineTo(180,48),s.lineTo(184,62),s.lineTo(144,72),s.fill(),s.font="bold 36px Arial, sans-serif",s.textAlign="center",s.textBaseline="middle",s.fillText("EXTINTOR",128,214)):e==="rubbish"?(s.fillStyle="#f4f2ec",s.fillRect(0,0,256,256),s.strokeStyle="#8a8a85",s.lineWidth=8,s.strokeRect(4,4,248,248),s.fillStyle="#1c1f24",s.textAlign="center",s.textBaseline="middle",s.font="bold 34px Arial, sans-serif",s.fillText("RUBBISH",128,56),s.font="bold 30px Arial, sans-serif",s.fillText("COLLECTION",128,96),s.fillStyle="#4a4e54",s.fillRect(36,128,184,3),s.fillStyle="#1c1f24",s.font="bold 32px Arial, sans-serif",s.fillText("DEPOSITO",128,168),s.fillText("BASURA",128,208)):e==="comunidad"?(s.fillStyle="#efeae0",s.fillRect(0,0,512,128),s.fillStyle="#1d2833",s.textAlign="center",s.textBaseline="middle",s.font="bold 34px Georgia, serif",s.fillText("COMUNIDAD VILLACANA",256,46),s.font="bold 30px Georgia, serif",s.fillText("OFICINAS",256,92)):e==="oficinas-board"?(s.fillStyle="#f2efe7",s.fillRect(0,0,256,256),s.strokeStyle="#3a424a",s.lineWidth=8,s.strokeRect(8,8,240,240),s.fillStyle="#22303c",s.textAlign="center",s.font="bold 24px Georgia, serif",s.fillText("OFICINAS",128,62),s.fillText("VILLACANA",128,96),s.fillStyle="#5c6770",s.fillRect(42,120,172,3),s.fillRect(52,146,152,8),s.fillRect(62,172,132,8),s.fillRect(58,198,140,8)):e==="90miles"?(s.fillStyle="#141618",s.fillRect(0,0,512,128),s.strokeStyle="#d8d4ca",s.lineWidth=4,s.strokeRect(6,6,500,116),s.fillStyle="#f4f2ec",s.textAlign="center",s.textBaseline="middle",s.font="italic bold 66px Georgia, serif",s.fillText("90 miles",256,66)):e==="wheelchair"&&(s.fillStyle="#0e4ea3",s.fillRect(0,0,256,256),s.strokeStyle="#f4f6f9",s.lineWidth=10,s.strokeRect(10,10,236,236),s.fillStyle="#ffffff",s.strokeStyle="#ffffff",s.lineWidth=16,s.lineCap="round",s.lineJoin="round",s.beginPath(),s.arc(114,62,16,0,Math.PI*2),s.fill(),s.beginPath(),s.moveTo(114,86),s.lineTo(116,148),s.lineTo(172,148),s.lineTo(192,196),s.moveTo(116,118),s.lineTo(158,118),s.stroke(),s.beginPath(),s.arc(114,166,44,.25*Math.PI,1.38*Math.PI),s.stroke());const n=new P1(o);n.anisotropy=4,n.needsUpdate=!0;const a=It({key:`x3-sign-${e}`,uniforms:{uSign:{value:n}},surface:je+`
uniform sampler2D uSign;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  vec3 texC = texture2D(uSign, clamp(uv, 0.0, 1.0)).rgb;
  s.albedo = pow(max(texC, vec3(0.0)), vec3(2.2));
  s.emissive = x3Bounce(s.albedo, wn, 0.92);
  s.rough = 0.50;
  return s;
}`});return a.name=`x3-sign-${e}`,a}function h5(e){const o=new Map,t=E=>{let q=o.get(E);return q||(q=l5(E),o.set(E,q)),q},s=It({key:"x3-asphalt",surface:je+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float grit = vnoise2(wp.xz * 185.0);
  float med = vnoise2(wp.xz * 26.0);
  float cloud = fbm2(wp.xz * 0.45);
  float wear = smoothstep(0.28, 0.76, cloud + 0.18 * (med - 0.5));
  vec3 dark = vec3(0.225, 0.226, 0.228);
  vec3 bleached = vec3(0.395, 0.382, 0.358);
  s.albedo = mix(dark, bleached, wear);
  s.albedo *= 0.80 + 0.36 * grit + 0.10 * med;
  float leafSpot = smoothstep(0.955, 0.985, vnoise2(wp.xz * 11.5)) * smoothstep(0.45, 0.85, cloud);
  s.albedo = mix(s.albedo, vec3(0.36, 0.22, 0.10), leafSpot * 0.36);
  s.emissive = x3Bounce(s.albedo, wn, 0.68);
  s.rough = 0.91 - 0.05 * wear;
  s.height = 0.0016 * grit + 0.0007 * med;
  return s;
}`}),n=It({key:"x3-stripe",surface:je+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float grit = vnoise2(wp.xz * 160.0);
  float wear = fbm2(wp.xz * 3.8);
  vec3 paint = vec3(0.86, 0.84, 0.79);
  vec3 under = vec3(0.30, 0.30, 0.29);
  s.albedo = mix(under, paint, smoothstep(0.16, 0.46, wear)) * (0.86 + 0.20 * grit);
  s.emissive = x3Bounce(s.albedo, wn, 0.62);
  s.rough = 0.84;
  s.height = 0.0012 * grit;
  return s;
}`}),a=It({key:"x3-blue-paint",surface:je+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float grit = vnoise2(wp.xz * 140.0);
  float wear = fbm2(wp.xz * 3.0);
  s.albedo = mix(vec3(0.14, 0.33, 0.56), vec3(0.24, 0.48, 0.74), wear) * (0.88 + 0.20 * grit);
  s.emissive = x3Bounce(s.albedo, wn, 0.64);
  s.rough = 0.82;
  s.height = 0.0011 * grit;
  return s;
}`}),c=It({key:"x3-concrete",surface:je+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float grit = vnoise2(wp.xz * 115.0);
  float stain = fbm2(wp.xz * 1.15);
  Tile t = tileLattice(uv, vec2(1.2, 1.2), 0.0);
  float joint = 1.0 - smoothstep(0.004, 0.014, t.edge);
  vec3 slab = mix(vec3(0.46, 0.43, 0.38), vec3(0.60, 0.57, 0.51), stain);
  slab *= 0.85 + 0.22 * grit;
  s.albedo = mix(slab, vec3(0.24, 0.22, 0.20), joint * 0.58);
  s.emissive = x3Bounce(s.albedo, wn, 0.68);
  s.rough = 0.88;
  s.height = (1.0 - joint) * 0.0016 + 0.0009 * grit;
  return s;
}`}),i=It({key:"x3-lane-concrete",surface:je+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float grit = vnoise2(wp.xz * 130.0);
  float stain = fbm2(wp.xz * 0.9);
  float trench = 1.0 - smoothstep(0.26, 0.34, abs(uv.y));
  vec3 lightC = mix(vec3(0.50, 0.47, 0.41), vec3(0.62, 0.58, 0.51), stain);
  vec3 darkC = mix(vec3(0.27, 0.26, 0.24), vec3(0.36, 0.35, 0.32), stain);
  s.albedo = mix(lightC, darkC, trench * 0.80) * (0.86 + 0.22 * grit);
  s.emissive = x3Bounce(s.albedo, wn, 0.68);
  s.rough = 0.88;
  s.height = 0.0014 * grit;
  return s;
}`}),f=It({key:"x3-azulejo",surface:je+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  vec2 cell = fract(uv * vec2(8.5, 6.5));
  float tri = step(abs(cell.x - 0.5) * 2.0, cell.y);
  float border = step(0.10, cell.y) * step(cell.y, 0.90);
  vec3 white = vec3(0.90, 0.88, 0.84);
  vec3 cobalt = vec3(0.05, 0.16, 0.42);
  s.albedo = mix(white, cobalt, tri * border);
  s.emissive = x3Bounce(s.albedo, wn, 0.72);
  s.rough = 0.26;
  s.clear = 0.35;
  s.ccRough = 0.14;
  return s;
}`}),d=It({key:"x3-gravel",surface:je+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float p1 = vnoise2(wp.xz * 85.0);
  float p2 = vnoise2(wp.xz * 210.0);
  float patchN = fbm2(wp.xz * 1.4);
  s.albedo = mix(vec3(0.48, 0.43, 0.35), vec3(0.64, 0.58, 0.49), patchN) * (0.78 + 0.36 * p1 + 0.12 * p2);
  s.emissive = x3Bounce(s.albedo, wn, 0.65);
  s.rough = 0.94;
  s.height = 0.0028 * p1 + 0.0014 * p2;
  return s;
}`}),p=It({key:"x3-bin-dado",surface:je+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float grain = fbm3(wp * 2.4);
  float dado = 1.0 - smoothstep(1.26, 1.30, uv.y);
  vec3 top = vec3(0.92, 0.90, 0.86) * (0.95 + 0.07 * grain);
  vec3 low = vec3(0.44, 0.45, 0.46) * (0.92 + 0.10 * grain);
  s.albedo = mix(top, low, dado);
  s.emissive = x3Bounce(s.albedo, wn, 0.92);
  s.rough = mix(0.84, 0.68, dado);
  s.height = 0.0006 * grain;
  return s;
}`}),m=It({key:"x3-plaster",surface:je+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float broad = fbm3(wp * 0.36);
  float fine = vnoise(wp * 7.0);
  vec3 warm = mix(vec3(0.90, 0.88, 0.83), vec3(0.96, 0.94, 0.90), broad);
  float foot = smoothstep(0.0, 0.22, uv.y);
  warm *= mix(0.82, 1.0, foot) * (0.97 + 0.05 * fine);
  s.albedo = warm;
  s.emissive = x3Bounce(s.albedo, wn, 1.08);
  s.rough = 0.87;
  s.height = 0.0005 * fine + 0.0003 * broad;
  return s;
}`}),h=It({key:"x3-sandstone",surface:je+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  Tile t = tileLattice(uv, vec2(0.38, 0.22), 0.45);
  float id = hash21(t.id);
  float grain = fbm3(wp * 6.0);
  float mortar = 1.0 - smoothstep(0.010, 0.022, t.edge + 0.008 * (grain - 0.5));
  vec3 rock = mix(vec3(0.50, 0.38, 0.22), vec3(0.70, 0.56, 0.34), id) * (0.85 + 0.24 * grain);
  s.albedo = mix(rock, vec3(0.38, 0.35, 0.30), mortar);
  s.emissive = x3Bounce(s.albedo, wn, 0.72);
  s.rough = 0.92;
  s.height = (1.0 - mortar) * 0.0036 + 0.0014 * grain;
  return s;
}`}),r=It({key:"x3-red-stripe",surface:je+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float v = clamp(uv.y, 0.0, 1.0);
  float whiteBand = smoothstep(0.32, 0.35, v) * (1.0 - smoothstep(0.68, 0.71, v));
  // On horizontal barrier booms (uv.x spans > 1.5 m, uv.y narrow), alternate red/white along length.
  float boomBand = step(0.45, fract(uv.x * 1.15));
  float isBoom = step(1.2, uv.x);
  float whiteMix = mix(whiteBand, boomBand, isBoom);
  s.albedo = mix(vec3(0.78, 0.10, 0.07), vec3(0.92, 0.91, 0.88), whiteMix);
  s.emissive = x3Bounce(s.albedo, wn, 0.72);
  s.rough = 0.34;
  s.clear = 0.28;
  return s;
}`}),u=It({key:"x3-blue-bollard",surface:je+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float v = clamp(uv.y, 0.0, 1.0);
  float b1 = smoothstep(0.36, 0.38, v) * (1.0 - smoothstep(0.50, 0.52, v));
  float b2 = smoothstep(0.64, 0.66, v) * (1.0 - smoothstep(0.78, 0.80, v));
  float whiteBand = clamp(b1 + b2, 0.0, 1.0);
  s.albedo = mix(vec3(0.05, 0.34, 0.72), vec3(0.90, 0.91, 0.92), whiteBand);
  s.emissive = x3Bounce(s.albedo, wn, 0.72);
  s.rough = 0.34;
  s.clear = 0.30;
  return s;
}`}),l=It({key:"x3-car-paint",surface:je+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float k = fract(vPSeed);
  vec3 c = k < 0.24 ? vec3(0.84, 0.83, 0.80)
         : k < 0.48 ? vec3(0.56, 0.58, 0.61)
         : k < 0.68 ? vec3(0.11, 0.12, 0.14)
         : k < 0.84 ? vec3(0.42, 0.08, 0.10)
                    : vec3(0.10, 0.18, 0.34);
  s.albedo = c;
  s.emissive = x3Bounce(s.albedo, wn, 0.62);
  s.metal = 0.30;
  s.rough = 0.22;
  s.clear = 0.86;
  s.ccRough = 0.06;
  return s;
}`}),w=It({key:"x3-car-glass",surface:je+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = vec3(0.035, 0.05, 0.065);
  s.emissive = x3Bounce(vec3(0.14, 0.18, 0.22), wn, 0.35);
  s.rough = 0.05;
  s.metal = 0.22;
  s.clear = 0.96;
  s.ccRough = 0.03;
  return s;
}`}),x=It({key:"x3-tyre",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = vec3(0.055, 0.055, 0.06) * (0.85 + 0.25 * vnoise(wp * 45.0));
  s.rough = 0.92;
  return s;
}`}),g=It({key:"x3-yellow-bin",surface:je+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float scuff = fbm3(wp * 4.5);
  s.albedo = vec3(0.86, 0.66, 0.05) * (0.86 + 0.20 * scuff);
  s.emissive = x3Bounce(s.albedo, wn, 0.68);
  s.rough = 0.50;
  return s;
}`}),v=It({key:"x3-green-igloo",surface:je+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float scuff = fbm3(wp * 4.0);
  s.albedo = vec3(0.08, 0.38, 0.18) * (0.88 + 0.18 * scuff);
  s.emissive = x3Bounce(s.albedo, wn, 0.65);
  s.rough = 0.42;
  s.clear = 0.22;
  return s;
}`}),z=It({key:"x3-grey-bin",surface:je+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float scuff = fbm3(wp * 4.5);
  s.albedo = vec3(0.30, 0.32, 0.34) * (0.86 + 0.22 * scuff);
  s.emissive = x3Bounce(s.albedo, wn, 0.68);
  s.rough = 0.58;
  return s;
}`}),S=It({key:"x3-maroon-metal",surface:je+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float slat = smoothstep(0.25, 0.75, fract(uv.y * 16.0));
  s.albedo = vec3(0.28, 0.10, 0.08) * (0.78 + 0.28 * slat);
  s.emissive = x3Bounce(s.albedo, wn, 0.68);
  s.metal = 0.32;
  s.rough = 0.52;
  s.height = slat * 0.003;
  return s;
}`}),y=It({key:"x3-foliage",params:{side:No},translucency:!0,surface:je+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float n = vnoise(wp * 6.5);
  if (vPSeed > 1.5) {
    s.albedo = mix(vec3(0.42, 0.30, 0.08), vec3(0.66, 0.48, 0.12), fract(vPSeed * 1.9 + n * 0.4));
  } else if (vPSeed > 1.0) {
    s.albedo = mix(vec3(0.68, 0.06, 0.28), vec3(0.88, 0.14, 0.40), fract(vPSeed * 2.3));
  } else {
    s.albedo = mix(vec3(0.045, 0.125, 0.030), vec3(0.20, 0.36, 0.062), clamp(vPSeed, 0.0, 1.0));
  }
  s.albedo *= 0.86 + 0.24 * n;
  s.emissive = x3Bounce(s.albedo, wn, 0.68);
  s.trans = 0.34;
  s.rough = 0.64;
  return s;
}`}),b=It({key:"x3-sea",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float ripple = vnoise2(wp.xz * 1.8) * 0.6 + vnoise2(wp.xz * 6.5) * 0.4;
  float farFade = smoothstep(115.0, 310.0, wp.z);
  vec3 deepBlue = vec3(0.08, 0.26, 0.48);
  vec3 horizonBlue = vec3(0.44, 0.64, 0.84);
  vec3 goldSea = vec3(0.46, 0.38, 0.34);
  float warm = max(uSkyWarm, smoothstep(0.32, 0.14, uSunDir.y));
  vec3 baseCol = mix(mix(deepBlue, horizonBlue, farFade), goldSea, warm * 0.62);
  s.albedo = baseCol * (0.92 + 0.14 * ripple);
  s.emissive = baseCol * mix(0.28, 0.18, warm);
  s.rough = 0.22;
  s.clear = 0.75;
  s.ccRough = 0.12;
  s.height = 0.004 * ripple;
  return s;
}`}),M=It({key:"x3-breeze-block",surface:je+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  vec2 cell = fract(uv * vec2(4.2, 4.2));
  vec2 d = abs(cell - 0.5);
  float hole = step(max(d.x, d.y), 0.30);
  float rib = 1.0 - hole;
  vec3 white = vec3(0.90, 0.88, 0.83);
  vec3 shade = vec3(0.16, 0.16, 0.17);
  s.albedo = mix(shade, white, rib);
  s.emissive = x3Bounce(s.albedo, wn, 0.85 * rib);
  s.rough = mix(0.95, 0.86, rib);
  s.height = rib * 0.012;
  return s;
}`}),P=It({key:"x3-cast-grate",surface:je+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  vec2 panel = fract(uv * vec2(2.0, 2.0));
  float border = step(0.07, panel.x) * step(panel.x, 0.93) * step(0.08, panel.y) * step(panel.y, 0.92);
  float diag = fract((panel.x + panel.y) * 4.0);
  float slot = border * step(0.42, diag) * step(diag, 0.76);
  vec3 iron = vec3(0.40, 0.38, 0.35) * (0.88 + 0.22 * vnoise2(wp.xz * 95.0));
  vec3 gap = vec3(0.04, 0.04, 0.045);
  s.albedo = mix(iron, gap, slot);
  s.emissive = x3Bounce(s.albedo, wn, 0.48);
  s.metal = 0.05; // weathered iron: a metal with nothing to reflect renders black
  s.rough = mix(0.62, 0.96, slot);
  s.height = (1.0 - slot) * 0.005;
  return s;
}`});return{base:e,asphalt:s,asphaltStripe:n,disabledBlue:a,concrete:c,laneConcrete:i,azulejo:f,gravel:d,binDado:p,plaster:m,sandstone:h,redStripe:r,blueBollard:u,carPaint:l,carGlass:w,tyre:x,yellowBin:g,greenIgloo:v,greyBin:z,maroonMetal:S,leaf:y,sea:b,breezeBlock:M,castIronGrate:P,sign:t}}const l0=(e,o,t)=>new a0(e,o,t);function f5(e,o,t){let s=t[0],n=1/0;for(let a=0;a+1<t.length;a++){const[c,i]=t[a],[f,d]=t[a+1],p=f-c,m=d-i,h=p*p+m*m,r=h>1e-9?Math.max(0,Math.min(1,((e-c)*p+(o-i)*m)/h)):0,u=c+p*r,l=i+m*r,w=(e-u)*(e-u)+(o-l)*(o-l);w<n&&(n=w,s=[u,l])}return s}function Ha(e,o){const[t,s]=f5(e,o,Fs);return i0(t,s)-.03}function ze(e,o,t,s,n,a,c,i,f,d,p){const m=-n,h=s,r=(u,l,w)=>[o+s*u+m*w,l,t+n*u+h*w];e.quad(r(a,d,f),r(c,d,f),r(c,p,f),r(a,p,f)),e.quad(r(c,d,i),r(a,d,i),r(a,p,i),r(c,p,i)),e.quad(r(c,d,f),r(c,d,i),r(c,p,i),r(c,p,f)),e.quad(r(a,d,i),r(a,d,f),r(a,p,f),r(a,p,i)),e.quad(r(a,p,f),r(c,p,f),r(c,p,i),r(a,p,i)),e.quad(r(a,d,i),r(c,d,i),r(c,d,f),r(a,d,f))}function xo(e,o,t){const[s,n,a,c]=o,[i,f,d,p]=t;e.quad(c,a,d,p),e.quad(n,s,i,f),e.quad(a,n,f,d),e.quad(s,c,p,i),e.quad(p,d,f,i),e.quad(s,n,a,c)}function ka(e,o,t,s,n,a,c,i){const f=new a0(-Math.sin(t),0,Math.cos(t)).multiplyScalar(n*.5),d=o.clone().add(new a0(Math.cos(t)*s,a-c,Math.sin(t)*s)),p=o.clone().lerp(d,.48);p.y+=c*.28,e.seed=i,e.quad(pe(o),pe(p.clone().add(f)),pe(d),pe(p.sub(f)))}function De(e,o,t,s,n,a,c,i){const f=t.clone().normalize(),d=Math.abs(f.y)>.92?l0(1,0,0):l0(0,1,0),p=f.clone().cross(d).normalize(),m=p.clone().cross(f).normalize(),h=Math.cos(a),r=Math.sin(a),u=p.clone().multiplyScalar(h).addScaledVector(m,r).multiplyScalar(n*.5),l=m.clone().multiplyScalar(h).addScaledVector(p,-r),w=o.clone().addScaledVector(f,s),x=o.clone().addScaledVector(f,s*.48).addScaledVector(l,c);e.seed=i,e.quad(pe(o),pe(x.clone().add(u)),pe(w),pe(x.clone().sub(u)))}function fa(e,o,t,s,n,a,c,i,f,d,p){const m=s.clone().addScaledVector(n,a);W0(e,s,m,.011,.004,4);for(let h=0;h<f;h++){const r=.25+.75*h/Math.max(1,f-1),u=s.clone().lerp(m,r),l=h*2.39996+t()*.55,w=c*k(t,.78,1.22),x=i*k(t,.8,1.2),g=w*k(t,.22,.65),v=w*k(t,.16,.44);ka(o,u,l,w,x,g,v,k(t,d,p))}}function ps(e,o,t,s,n,a,c,i=18,f){const d=f??i0(n,a),p=s()*Math.PI*2,m=k(s,.18,.52),h=11;let r=l0(n,d-.18,a);for(let w=1;w<=h;w++){const x=w/h,g=Math.sin(x*Math.PI*.78)*m,v=l0(n+Math.cos(p)*g,d-.18+(c+.18)*x,a+Math.sin(p)*g),z=o0(.29,.145,(w-1)/h)*(w===1?1.12:1),S=o0(.29,.145,x)*(1+.05*(w%2*2-1));W0(e,r,v,z,S,7),r=v}const u=r.clone().add(l0(0,.34,0));W0(e,r.clone().add(l0(0,-.18,0)),u,.21,.16,7);for(let w=0;w<6;w++){const x=w/6*Math.PI*2+s()*.3,g=r.clone().add(l0(Math.cos(x)*.14,-.08,Math.sin(x)*.14)),v=r.clone().add(l0(Math.cos(x)*.44,-.68-s()*.28,Math.sin(x)*.44));W0(e,g,v,.036,.012,4)}const l=r.clone().add(l0(0,.18,0));for(let w=0;w<i;w++){const x=w<5?0:w<12?1:2,g=w*2.39996+s()*.28,v=Math.cos(g),z=Math.sin(g),S=-z,y=v,b=(x===0?1.85:x===1?2.55:2.35)*k(s,.88,1.14),M=x===0?1.35:x===1?.72:.12,P=x===0?-.15:x===1?-.85:-1.55,E=5;let q=l.clone();for(let G=1;G<=E;G++){const T=G/E,A=Math.sin(T*Math.PI*.85)*M+T*T*P,I=l.clone().add(l0(v*b*T,A,z*b*T));W0(o,q,I,o0(.028,.008,(G-1)/E),o0(.028,.005,T),4);const R=G===1?1:2;for(let W=0;W<R;W++){const D=(W+.5)/R,_=(G-1+D)/E;if(_<.16)continue;const j=q.clone().lerp(I,D),C=Math.sin(Math.min(1,(_-.12)/.88)*Math.PI),F=(.36+.44*C)*k(s,.88,1.12),O=.055+.03*C,V=k(s,.55,.88);for(const N of[-1,1]){const H=l0(S*N*.76+v*.48,.24-.55*_,y*N*.76+z*.48).normalize(),Q=j.clone().addScaledVector(H,F*.52);Q.y+=.05;const h0=j.clone().addScaledVector(H,F);h0.y-=F*.36;const x0=l0(v*O*.5,.02,z*O*.5);t.seed=V,t.quad(pe(j),pe(Q.clone().add(x0)),pe(h0),pe(Q.clone().sub(x0)))}}q=I}}}function xn(e,o,t,s,n,a,c,i=0){const f=i0(n,a)+i,d=1.05*c,p=l0(n,f-.16-i,a),m=l0(n+k(s,-.06,.06),f+d,a+k(s,-.06,.06));W0(e,p,m,.19*c,.15*c,7);const h=13;for(let r=0;r<h;r++){const u=r*2.39996+s()*.25,l=r<4?.88:r<9?.52:.16,w=(.72+s()*.28)*c,x=Math.cos(u),g=Math.sin(u),v=m.clone().add(l0(x*w*Math.cos(l),Math.sin(l)*w,g*w*Math.cos(l)));W0(o,m,v,.022*c,.014*c,4);const z=(.62+s()*.16)*c;for(let S=-3;S<=3;S++){const y=u+S*.26,b=z*(1-Math.abs(S)*.07),M=(.24-Math.abs(S)*.04)*c,P=(.28+Math.abs(S)*.05)*c;ka(t,v,y,b,.095*c,M,P,k(s,.42,.78))}}}function d5(e,o,t,s,n,a,c=.16){const i=i0(s,n),f=i+c,d=l0(s,f+.68,n);W0(e,l0(s,i-.15,n),d,.19,.135,8);const p=l0(s,f+a,n);W0(o,d.clone().add(l0(0,-.06,0)),p,.115,.062,6);for(let m=0;m<18;m++){const h=m*2.39996+k(t,-.18,.18),r=m/18,u=l0(s+Math.cos(h)*.05,f+.56+r*.55,n+Math.sin(h)*.05),l=.28+k(t,.14,.62),w=s+Math.cos(h)*l,x=n+Math.sin(h)*l,g=l0(w,u.y+k(t,.16,.34),x),v=f+a*k(t,.62,.98),z=l0(w+Math.cos(h)*.05,v,x+Math.sin(h)*.05);if(W0(o,u,g,.088,.072,6),W0(o,g,z,.074,.042,6),m%2===0){const S=g.clone().lerp(z,.38),y=S.x+Math.cos(h+.35)*.22,b=S.z+Math.sin(h+.35)*.22,M=l0(y,S.y+.16,b),P=l0(y,v-k(t,.12,.36),b);W0(o,S,M,.058,.048,6),W0(o,M,P,.05,.03,6)}}}function Oa(e,o,t,s,n,a,c=0){const i=i0(s,n),f=l0(s,i+c+.42*a,n);W0(e,l0(s,i-.14,n),f,.085*a,.065*a,6);for(let d=0;d<20;d++){const p=d/20,m=d*2.39996+t()*.2,h=(.58+.26*(1-Math.abs(p-.5)))*a,r=(.58*p-.06)*a,u=.07*a,l=f.clone().add(l0(0,(p-.5)*.14*a,0));ka(o,l,m,h,.075*a,r,u,k(t,.32,.65))}}function da(e,o,t,s,n,a=20,c=1,i=1){const f=n.length;if(f<2)return;const d=[];for(let h=0;h<f;h++){const r=n[Math.max(0,h-1)],u=n[Math.min(f-1,h+1)],l=u[0]-r[0],w=u[1]-r[1],x=Math.hypot(l,w)||1;d.push([w/x,-l/x])}const p=a+1,m=e.vertexCount;for(let h=0;h<f;h++){const[r,u]=n[h],[l,w]=d[h],x=i>1e-6?Math.max(0,Math.min(1,u/i)):0;for(let g=0;g<=a;g++){const v=g/a*Math.PI*2,z=Math.cos(v),S=Math.sin(v),y=g/a*c;e.vertex([o+z*r,t+u,s+S*r],r<1e-5?[0,w>=0?1:-1,0]:[z*l,w,S*l],y,x)}}for(let h=0;h+1<f;h++)for(let r=0;r<a;r++){const u=m+h*p+r,l=m+h*p+r+1,w=m+(h+1)*p+r,x=m+(h+1)*p+r+1;e.tri(l,u,w),e.tri(l,w,x)}}function bn(e,o,t,s,n,a,c,i=10,f=6){const d=i+1,p=e.vertexCount;for(let m=0;m<=f;m++){const h=-Math.PI*.5+m/f*Math.PI,r=Math.cos(h),u=Math.sin(h);for(let l=0;l<=i;l++){const w=l/i*Math.PI*2,x=Math.cos(w),g=Math.sin(w),v=x*r,z=u,S=g*r;e.vertex([o+v*n,t+z*a,s+S*c],[v,z,S],l/i,m/f)}}for(let m=0;m<f;m++)for(let h=0;h<i;h++){const r=p+m*d+h,u=p+m*d+h+1,l=p+(m+1)*d+h,w=p+(m+1)*d+h+1;e.tri(u,r,l),e.tri(u,l,w)}}function u5(e,o,t=2){let s=e.map(n=>[n[0],n[1]]);for(let n=0;n<t&&!(s.length<3);n++){const a=[];o||a.push(s[0]);const c=o?s.length:s.length-1;for(let i=0;i<c;i++){const f=s[i],d=s[(i+1)%s.length];a.push([f[0]*.75+d[0]*.25,f[1]*.75+d[1]*.25]),a.push([f[0]*.25+d[0]*.75,f[1]*.25+d[1]*.75])}o||a.push(s[s.length-1]),s=a}return s}function yn(e,o,t,s,n,a,c,i=0,f=.12,d=.38,p=2,m=i0){const h=p>0?u5(s,c,p):[...s],r=h.length;if(r<(c?3:2))return;const l=n*.82*.5,w=a*.93,x=Math.min(.1,w*.2),g=Math.min(.075,l*.28),v=[];for(let b=0;b<r;b++){const M=h[c?(b-1+r)%r:Math.max(0,b-1)],P=h[b],E=h[c?(b+1)%r:Math.min(r-1,b+1)];let q=P[0]-M[0],G=P[1]-M[1];const T=Math.hypot(q,G);T>1e-6&&(q/=T,G/=T);let A=E[0]-P[0],I=E[1]-P[1];const R=Math.hypot(A,I);R>1e-6&&(A/=R,I/=R);let W=T>1e-6&&R>1e-6?q+A:R>1e-6?A:q,D=T>1e-6&&R>1e-6?G+I:R>1e-6?I:G;const _=Math.hypot(W,D)||1;W/=_,D/=_;const j=-D,C=W;let F=1;if(T>1e-6&&R>1e-6){const O=j*-G+C*q;F=O>.4?Math.min(1.35,1/O):1.35}v.push({rx:j,rz:C,scale:F})}const z=h.map(([b,M])=>m(b,M)),S=(b,M,P)=>[h[b][0]+v[b].rx*M*v[b].scale,P,h[b][1]+v[b].rz*M*v[b].scale],y=c?r:r-1;for(let b=0;b<y;b++){const M=(b+1)%r,P=z[b]-.14,E=z[M]-.14,q=z[b]+i+w,G=z[M]+i+w,T=q-x,A=G-x;e.quad(S(b,l,P),S(M,l,E),S(M,l*.96,A),S(b,l*.96,T)),e.quad(S(b,l*.96,T),S(M,l*.96,A),S(M,l-g,G),S(b,l-g,q)),e.quad(S(M,-l,E),S(b,-l,P),S(b,-l*.96,T),S(M,-l*.96,A)),e.quad(S(M,-l*.96,A),S(b,-l*.96,T),S(b,-(l-g),q),S(M,-(l-g),G)),e.quad(S(b,-(l-g),q),S(b,l-g,q),S(M,l-g,G),S(M,-(l-g),G)),e.quad(S(b,l,P),S(b,-l,P),S(M,-l,E),S(M,l,E))}if(!c){const b=z[0]-.14,M=z[0]+i+w;e.quad(S(0,-l,b),S(0,l,b),S(0,l-g,M),S(0,-(l-g),M));const P=r-1,E=z[P]-.14,q=z[P]+i+w;e.quad(S(P,l,E),S(P,-l,E),S(P,-(l-g),q),S(P,l-g,q))}for(let b=0;b<y;b++){const M=h[b],P=h[(b+1)%r],E=P[0]-M[0],q=P[1]-M[1],G=Math.hypot(E,q);if(G<.04)continue;const T=E/G,A=q/G,I=-A,R=T,W=Math.max(1,Math.round(G/.19));for(let D=0;D<W;D++){const _=(D+.5+k(t,-.22,.22))/W,j=M[0]+E*_,C=M[1]+q*_,F=m(j,C)+i,O=a>.9?4:3;for(const V of[-1,1])for(let N=0;N<O;N++){const H=(N+.5+k(t,-.2,.2))/O,Q=F+a*(.08+.84*H),h0=V*l*(N===O-1?.88:.98),x0=l0(j+I*h0,Q,C+R*h0),p0=l0(I*V*k(t,.45,.95)+T*k(t,-.75,.75),k(t,-.22,.62),R*V*k(t,.45,.95)+A*k(t,-.75,.75));De(o,x0,p0,k(t,.12,.19),k(t,.08,.13),k(t,-1.1,1.1),.02,k(t,f,d))}for(const V of[-.6,0,.6]){const N=V*l+k(t,-.04,.04),H=l0(j+I*N,F+a*k(t,.88,.97),C+R*N),Q=l0(I*k(t,-.65,.65)+T*k(t,-.75,.75),k(t,.28,.8),R*k(t,-.65,.65)+A*k(t,-.75,.75));De(o,H,Q,k(t,.13,.2),k(t,.09,.14),k(t,-1.2,1.2),.022,k(t,f,d))}}}}function Mn(e,o,t,s,n,a,c=0){const i=i0(s,n)+c,f=l0(s,i-.14,n),d=16;for(let p=0;p<d;p++){const m=p<6?0:p<12?1:2,h=p*2.39996+k(t,-.22,.22),r=(m===0?.22:m===1?.52:.76)*a*k(t,.82,1.18),u=(m===0?1.42:m===1?1.12:.78)*a*k(t,.86,1.14),l=Math.cos(h),w=Math.sin(h),x=l0(s+l*r,i+u,n+w*r);W0(e,f,x,.026*a,.015*a,5);const g=(m===0?.78:m===1?.88:.74)*a*k(t,.88,1.14),v=(.28+.08*(1-m*.2))*a*k(t,.88,1.14),z=l0(l*.82,m===0?.72:m===1?.42:.16,w*.82).normalize(),S=x.clone().addScaledVector(z,g*.54),y=l0(l*.94,m===0?.24:m===1?-.14:-.36,w*.94).normalize(),b=k(t,.44,.82);De(o,x,z,g*.62,v,k(t,-.35,.35),.045*a,b),De(o,S,y,g*.58,v*.86,k(t,-.45,.45),.035*a,b+.04)}}function B1(e,o,t,s,n,a,c,i,f=0,d=.14,p=.38,m=i0){const h=i?n.length:n.length-1,r=a*.76,u=c*.9;for(let l=0;l<h;l++){const w=n[l],x=n[(l+1)%n.length],g=x[0]-w[0],v=x[1]-w[1],z=Math.hypot(g,v);if(z<.05)continue;const S=g/z,b=-(v/z),M=S,P=Math.max(1,Math.ceil(z/1.2));for(let G=0;G<P;G++){const T=G/P,A=(G+1)/P,I=w[0]+g*T,R=w[1]+v*T,W=w[0]+g*A,D=w[1]+v*A,_=m(I,R),j=m(W,D),C=r*.5,F=[[I-b*C,_-.12,R-M*C],[W-b*C,j-.12,D-M*C],[W+b*C,j-.12,D+M*C],[I+b*C,_-.12,R+M*C]],O=[[I-b*C*.94,_+f+u,R-M*C*.94],[W-b*C*.94,j+f+u,D-M*C*.94],[W+b*C*.94,j+f+u,D+M*C*.94],[I+b*C*.94,_+f+u,R+M*C*.94]];xo(e,F,O)}const q=Math.max(1,Math.round(z/.42));for(let G=0;G<q;G++){const T=(G+.5)/q,A=w[0]+g*T+(s()-.5)*.06,I=w[1]+v*T+(s()-.5)*.06,R=m(A,I),W=R+f,D=l0(A,R-.12,I),_=l0(A,W+c*k(s,.78,.88),I);W0(o,D,_,.018,.008,4),fa(o,t,s,_.clone(),l0((s()-.5)*.4,.92,(s()-.5)*.4).normalize(),.1,.22,.12,5,d,p);for(const j of[-1,1]){const C=W+c*k(s,.36,.72),F=l0(A,C,I),O=l0(b*j,k(s,.08,.45),M*j).normalize();fa(o,t,s,F,O,a*.44,.21,.11,4,d,p)}}}}function xr(e,o,t,s,n,a,c,i,f=36,d=0,p=.14,m=.4){const r=c*.84*.5,u=i*.94,l=Math.min(.11,u*.18),w=Math.min(.085,r*.24),x=[],g=[],v=[];for(let T=0;T<f;T++){const A=T/f*Math.PI*2,I=Math.cos(A),R=Math.sin(A);x.push(I),g.push(R),v.push(i0(s+I*a,n+R*a))}const z=(T,A,I)=>[s+x[T]*A,I,n+g[T]*A],S=a+r,y=a+r*.98,b=a+r-w,M=Math.max(.2,a-r),P=Math.max(.2,a-r*.98),E=Math.max(.2,a-r+w);for(let T=0;T<f;T++){const A=(T+1)%f,I=v[T]-.12,R=v[A]-.12,W=v[T]+d+u,D=v[A]+d+u,_=W-l,j=D-l;e.quad(z(A,S,R),z(T,S,I),z(T,y,_),z(A,y,j)),e.quad(z(A,y,j),z(T,y,_),z(T,b,W),z(A,b,D)),e.quad(z(T,M,I),z(A,M,R),z(A,P,j),z(T,P,_)),e.quad(z(T,P,_),z(A,P,j),z(A,E,D),z(T,E,W)),e.quad(z(T,E,W),z(A,E,D),z(A,b,D),z(T,b,W)),e.quad(z(A,M,R),z(T,M,I),z(T,S,I),z(A,S,R))}const q=2*Math.PI*a,G=Math.max(f*2,Math.round(q/.21));for(let T=0;T<G;T++){const A=(T+k(t,-.25,.25))/G*Math.PI*2,I=Math.cos(A),R=Math.sin(A),W=-R,D=I,_=i0(s+I*a,n+R*a)+d;for(let j=0;j<3;j++){const C=(j+.5+k(t,-.18,.18))/3,F=_+i*(.14+.78*C),O=a+r*(j===2?.88:.96),V=l0(s+I*O,F,n+R*O);for(let N=0;N<2;N++){const H=k(t,-.85,.85),Q=l0(I*k(t,.45,.95)+W*H,k(t,-.25,.65),R*k(t,.45,.95)+D*H);De(o,V,Q,k(t,.16,.24),k(t,.11,.16),k(t,-1.1,1.1),k(t,.015,.035),k(t,p,m))}}for(let j=0;j<2;j++){const C=_+i*(.34+.42*j+k(t,-.06,.06)),F=Math.max(.2,a-r*.94),O=l0(s+I*F,C,n+R*F),V=k(t,-.75,.75),N=l0(-I*k(t,.45,.9)+W*V,k(t,-.15,.55),-R*k(t,.45,.9)+D*V);De(o,O,N,k(t,.16,.23),k(t,.11,.16),k(t,-1,1),.025,k(t,p,m))}for(const j of[-r*.62,0,r*.62]){const C=a+j+k(t,-.05,.05),F=l0(s+I*C,_+i*k(t,.88,.96),n+R*C),O=l0(I*k(t,-.65,.65)+W*k(t,-.75,.75),k(t,.28,.78),R*k(t,-.65,.65)+D*k(t,-.75,.75));De(o,F,O,k(t,.17,.25),k(t,.12,.17),k(t,-1.2,1.2),.025,k(t,p,m))}}}function ms(e,o,t,s,n,a,c,i,f,d=.24,p=5,m){const h=m??i0(s,n),r=a*k(t,.34,.42),u=l0(s,h-.18,n),l=l0(s+k(t,-.14,.14),h+r*.55,n+k(t,-.14,.14)),w=l0(s+k(t,-.22,.22),h+r,n+k(t,-.22,.22));W0(e,u,l,d*1.15,d*.92,8),W0(e,l,w,d*.92,d*.74,8);for(let x=0;x<p;x++){const g=x/p*Math.PI*2+k(t,-.35,.35),v=c*k(t,.35,.56),z=(a-r)*k(t,.44,.65),S=w.clone().add(l0(Math.cos(g)*v,z,Math.sin(g)*v));W0(e,w,S,d*.52,d*.32,7);for(let y=0;y<3;y++){const b=g+(y-1)*.65+k(t,-.22,.22),M=c*k(t,.32,.55),P=(a-r)*k(t,.18,.46),E=S.clone().add(l0(Math.cos(b)*M,P,Math.sin(b)*M));W0(e,S,E,d*.28,d*.11,5);for(let q=0;q<4;q++){const G=b+(q-1.5)*.85+t()*.3,T=l0(Math.cos(G),k(t,-.15,.58),Math.sin(G)).normalize(),A=S.clone().lerp(E,.55+.45*(q/3));fa(e,o,t,A,T,k(t,.65,1.15),k(t,.42,.68),k(t,.24,.38),7,i,f)}}}}function p5(e,o,t,s,n,a,c,i=.34){const f=i0(s,n),d=a*k(t,.33,.39),p=l0(s,f-.22,n),m=l0(s+k(t,-.12,.12),f+d*.54,n+k(t,-.12,.12)),h=l0(s+k(t,-.18,.18),f+d,n+k(t,-.18,.18));W0(e,p,m,i*1.18,i*.94,8),W0(e,m,h,i*.94,i*.78,8);const r=(w,x,g)=>{for(let v=0;v<g;v++){const z=v*2.39996+t()*.65,S=k(t,-.45,.72),y=x*k(t,.08,.68),b=Math.cos(S),M=l0(Math.cos(z)*b,Math.sin(S),Math.sin(z)*b),P=w.clone().addScaledVector(M,y),E=M.clone().add(l0(k(t,-.35,.35),k(t,-.25,.42),k(t,-.35,.35))),q=k(t,.45,.75),G=q*k(t,.68,.86);De(o,P,E,q,G,k(t,-1.25,1.25),q*k(t,.08,.18),k(t,1.55,1.98))}},u=7;for(let w=0;w<u;w++){const x=w/u*Math.PI*2+k(t,-.24,.24),g=w%3===0,v=c*k(t,g?.3:.42,g?.5:.64),z=(a-d)*k(t,g?.48:.28,g?.68:.52),S=h.clone().add(l0(Math.cos(x)*v,z,Math.sin(x)*v));W0(e,h,S,i*.54,i*.32,7);for(let y=0;y<4;y++){const b=x+(y-1.5)*.54+k(t,-.18,.18),M=c*k(t,.32,.56),P=(a-d)*k(t,g?.16:.04,g?.44:.34),E=S.clone().add(l0(Math.cos(b)*M,P,Math.sin(b)*M));E.y=Math.max(f+4.35,E.y),W0(e,S,E,i*.28,i*.11,5);const q=S.clone().lerp(E,.58);r(q,.95,10);for(let G=0;G<3;G++){const T=b+(G-1)*.72+k(t,-.22,.22),A=k(t,.85,1.45),I=k(t,-.18,.78),R=S.clone().lerp(E,.7+.3*(G/2)),W=R.clone().add(l0(Math.cos(T)*A,I,Math.sin(T)*A));W.y=Math.max(f+4.15,W.y),W0(e,R,W,.036,.012,4),r(W,1.05,14)}}}const l=f+a*.76;for(let w=0;w<18;w++){const x=w*2.39996+t()*.4,g=c*k(t,.14,.72),v=l+(1-g/(c*.85)*.55)*a*.19+k(t,-.4,.45);r(l0(s+Math.cos(x)*g,v,n+Math.sin(x)*g),1.15,10)}}function no(e,o,t,s,n=3,a=0,c=0){if(o.length<2)return;const i=[],f=[],d=o.length;for(let b=0;b+1<d;b++){const M=o[Math.max(0,b-1)],P=o[b],E=o[b+1],q=o[Math.min(d-1,b+2)],G=t[Math.max(0,b-1)],T=t[b],A=t[b+1],I=t[Math.min(d-1,b+2)],R=b===d-2?n+1:n;for(let W=0;W<R;W++){const D=W/n,_=D*D,j=_*D,C=(F,O,V,N)=>.5*(2*O+(-F+V)*D+(2*F-5*O+4*V-N)*_+(-F+3*O-3*V+N)*j);i.push(l0(C(M.x,P.x,E.x,q.x),C(M.y,P.y,E.y,q.y),C(M.z,P.z,E.z,q.z))),f.push(Math.max(.004,C(G,T,A,I)))}}const p=i.length,m=s+1,h=[];for(let b=0;b<p;b++){const M=i[Math.max(0,b-1)],P=i[Math.min(p-1,b+1)];h.push(P.clone().sub(M).normalize())}const r=[],u=[],l=h[0],w=Math.abs(l.y)>.92?l0(1,0,0):l0(0,1,0);let x=l.clone().cross(w).normalize();for(let b=0;b<p;b++){const M=h[b],P=x.clone().addScaledVector(M,-x.dot(M));x=P.lengthSq()>1e-8?P.normalize():M.clone().cross(Math.abs(M.y)>.9?l0(1,0,0):l0(0,1,0)).normalize();const E=M.clone().cross(x).normalize();r.push(x.clone()),u.push(E)}const g=[],v=[],z=[0];for(let b=1;b<p;b++)z.push(z[b-1]+i[b].distanceTo(i[b-1]));for(let b=0;b<p;b++){const M=b/Math.max(1,p-1),P=b===0?f[1]-f[0]:b===p-1?f[p-1]-f[p-2]:(f[b+1]-f[b-1])*.5,E=b===0?Math.max(1e-4,z[1]-z[0]):b===p-1?Math.max(1e-4,z[p-1]-z[p-2]):Math.max(1e-4,(z[b+1]-z[b-1])*.5),q=P/E,G=[],T=[];for(let A=0;A<=s;A++){const I=A/s*Math.PI*2,R=Math.cos(I),W=Math.sin(I),D=r[b].clone().multiplyScalar(R).addScaledVector(u[b],W),_=a>0?1+a*(.62*Math.sin(I*5+c+M*4.2)+.38*Math.cos(I*3-c*1.3+M*6.5)):1,j=f[b]*_,C=i[b].clone().addScaledVector(D,j),F=D.clone().addScaledVector(h[b],-q).normalize();G.push(pe(C)),T.push(pe(F))}g.push(G),v.push(T)}const S=e.vertexCount;for(let b=0;b<p;b++){const M=z[b];for(let P=0;P<=s;P++)e.vertex(g[b][P],v[b][P],P/s*(2*Math.PI*f[b]),M)}for(let b=0;b+1<p;b++)for(let M=0;M<s;M++){const P=S+b*m+M,E=S+b*m+M+1,q=S+(b+1)*m+M,G=S+(b+1)*m+M+1;e.tri(P,E,G),e.tri(P,G,q)}const y=(b,M)=>{const P=M?h[b]:h[b].clone().negate(),E=pe(P),q=i[b].clone().addScaledVector(P,M?f[b]*.25:0),G=e.vertex(pe(q),E,0,0),T=e.vertexCount;for(let A=0;A<s;A++)e.vertex(g[b][A],E,0,0);for(let A=0;A<s;A++){const I=(A+1)%s;M?e.tri(G,T+A,T+I):e.tri(G,T+I,T+A)}};y(0,!1),y(p-1,!0)}function Zn(e,o,t,s,n,a,c){const i=s.clone().normalize(),f=t.clone(),d=t.clone().addScaledVector(i,.1),p=t.clone().addScaledVector(i,.23),m=t.clone().addScaledVector(i,.34),h=t.clone().addScaledVector(i,.41);no(e,[f,d,p,m,h],[n,a*.96,a*1.12,a*.88,a*.34],14,2,.1,o()*Math.PI*2);for(let r=0;r<5;r++){const u=r/5*Math.PI*2+k(o,-.28,.28),l=p.clone().add(l0(Math.cos(u)*a*.32,-.03,Math.sin(u)*a*.32)),w=l.clone().add(l0(Math.cos(u)*a*.56,k(o,.02,.09),Math.sin(u)*a*.56)),x=w.clone().add(l0(Math.cos(u)*a*.22,.05,Math.sin(u)*a*.22));no(e,[l,w,x],[a*.46,a*.4,a*.14],10,2,.08,r)}for(let r=0;r<c;r++){const u=r/c*Math.PI*2+k(o,-.32,.32),l=a*k(o,.22,.68),w=m.clone().add(l0(Math.cos(u)*l,k(o,-.05,.04),Math.sin(u)*l)),x=k(o,.22,.42),g=k(o,.06,.18),v=w.clone().add(l0(Math.cos(u)*g*.68,x*.52,Math.sin(u)*g*.68)),z=v.clone().add(l0(Math.cos(u+k(o,-.3,.3))*g*.36,x*.48,Math.sin(u+k(o,-.3,.3))*g*.36)),S=k(o,.02,.03);if(no(e,[w,v,z],[S,S*.58,.007],8,2),r%2===0){const y=u+(r%4===0?.65:-.65),b=k(o,.14,.24),M=v.clone().add(l0(Math.cos(y)*b*.55,b*.84,Math.sin(y)*b*.55));no(e,[v,v.clone().lerp(M,.55),M],[S*.55,S*.35,.006],6,1)}}}function m5(e,o,t,s){const n=i0(t,s),a=(u,l,w)=>l0(t+u,n+l,s+w),c=[a(0,-.2,0),a(.014,.16,-.01),a(.044,.66,-.026),a(.056,1.24,-.016),a(.02,1.76,.016),a(-.02,2.18,.028)];no(e,c,[.3,.236,.204,.194,.21,.242],16,3,.055,.4);for(let u=0;u<5;u++){const l=u/5*Math.PI*2+k(o,-.22,.22),w=a(Math.cos(l)*.26,-.18,Math.sin(l)*.26),x=a(Math.cos(l)*.18,.12,Math.sin(l)*.18),g=a(Math.cos(l)*.09,.48,Math.sin(l)*.09);no(e,[w,x,g],[.105,.078,.032],10,2)}const f=c[c.length-1];no(e,[a(-.08,1.84,.05),a(-.22,1.96,.1),a(-.28,2.02,.12)],[.082,.056,.024],10,2,.08,1.1);const d=[f.clone().add(l0(.04,-.04,-.02)),a(.24,2.66,-.15),a(.42,3.2,-.27),a(.48,3.68,-.34),a(.46,4.04,-.34)];no(e,d,[.158,.136,.122,.114,.124],12,3,.05,.9),Zn(e,o,d[4],l0(.06,1,-.05),.124,.182,8);const p=[d[2].clone(),a(.64,3.38,-.18),a(.79,3.68,-.09)];no(e,p,[.106,.092,.1],12,2,.06,2.1),Zn(e,o,p[2],l0(.26,.95,.14),.1,.154,7);const m=[f.clone().add(l0(-.04,-.04,.02)),a(-.24,2.62,.14),a(-.38,3.16,.25),a(-.44,3.64,.3),a(-.4,3.98,.29)];no(e,m,[.152,.132,.118,.11,.12],12,3,.05,1.7),Zn(e,o,m[4],l0(-.08,1,.06),.12,.176,8);const h=[f.clone().add(l0(-.1,.08,.06)),a(-.46,2.64,.28),a(-.76,3,.45),a(-.84,3.44,.49)];no(e,h,[.122,.102,.092,.1],12,3,.06,2.8),Zn(e,o,h[3],l0(-.18,.98,.12),.1,.152,7);const r=[f.clone().add(l0(-.02,0,-.04)),a(-.08,2.74,-.34),a(-.14,3.28,-.56),a(-.12,3.72,-.62)];no(e,r,[.132,.112,.1,.108],12,3,.05,3.6),Zn(e,o,r[3],l0(-.04,.98,-.18),.108,.156,7)}function v5(e,o,t,s,n,a,c){const i=i0(n,a),f=[l0(n,i-.2,a),l0(n,i+c*.35,a),l0(n,i+c*.72,a),l0(n,i+c,a)];no(e,f,[.3,.22,.12,.028],12,3);const d=19;for(let m=0;m<d;m++){const h=m/(d-1),r=i+o0(2.4,c-.18,h),u=o0(3.45,.38,Math.pow(h,.9)),l=m<7?8:m<14?7:6,w=m*.68;for(let x=0;x<6;x++){const g=w+x/6*Math.PI*2+k(s,-.18,.18),v=l0(n+Math.cos(g)*.14,r-.04,a+Math.sin(g)*.14),z=l0(Math.cos(g)*.85,.52,Math.sin(g)*.85);De(t,v,z,o0(.64,.28,h),o0(.24,.13,h),k(s,-.45,.45),.035,k(s,.08,.24))}for(let x=0;x<l;x++){const g=w+x/l*Math.PI*2+k(s,-.07,.07),v=Math.cos(g),z=Math.sin(g),S=-z,y=v,b=l0(n,r,a),M=l0(n+v*u*.56,r-u*.06,a+z*u*.56),P=l0(n+v*u,r+u*.19,a+z*u);W0(e,b,M,o0(.052,.02,h),o0(.032,.012,h),5),W0(o,b.clone().lerp(M,.18),M.clone().add(l0(0,.03,0)),o0(.14,.06,h),o0(.11,.045,h),6),W0(o,M.clone().add(l0(0,.03,0)),P.clone().add(l0(0,.04,0)),o0(.11,.045,h),o0(.042,.018,h),6);const E=Math.max(5,Math.round(u*4.2));for(let q=1;q<=E;q++){const G=q/E,T=G<.56?b.clone().lerp(M,G/.56):M.clone().lerp(P,(G-.56)/.44),A=o0(1,.58,G*.72)*o0(1,.48,h);for(const I of[-1,1]){const R=l0(v*.64+S*I*.74,k(s,.24,.58),z*.64+y*I*.74);De(t,T,R,k(s,.34,.48)*A,k(s,.14,.2)*A,k(s,-.55,.55),.03,k(s,.08,.3));const W=l0(v*.42+S*I*.46,k(s,.72,1.08),z*.42+y*I*.46);De(t,T.clone().add(l0(0,.03,0)),W,k(s,.24,.36)*A,k(s,.11,.16)*A,k(s,-.7,.7),.025,k(s,.1,.34))}}for(let q=0;q<4;q++){const G=l0(v*.78+S*(q-1.5)*.36,k(s,.55,.98),z*.78+y*(q-1.5)*.36);De(t,P,G,o0(.38,.2,h),o0(.15,.09,h),k(s,-.45,.45),.025,k(s,.1,.32))}}}const p=l0(n,i+c-.22,a);W0(o,p,p.clone().add(l0(0,.65,0)),.075,.014,6);for(let m=0;m<10;m++){const h=m*2.39996+s()*.22,r=p.clone().add(l0(Math.cos(h)*.05,m*.06,Math.sin(h)*.05)),u=l0(Math.cos(h)*.32,1,Math.sin(h)*.32);De(t,r,u,k(s,.26,.38),k(s,.1,.15),k(s,-.45,.45),.02,k(s,.08,.28))}}function g5(e,o,t,s,n,a,c,i,f){const d=i0(s,n),p=k(t,-.07,.07),m=k(t,-.07,.07),h=t()*Math.PI*2,r=10,u=[0,.16,.38,.58,.75,.87,.94],l=[.94,.98,.94,.82,.64,.38,.18],w=[];for(let b=0;b<u.length;b++){const M=u[b],P=b===0?d-.22:d+a*M,E=s+p*M,q=n+m*M,G=c*l[b],T=[];for(let A=0;A<r;A++){const I=A/r*Math.PI*2+h*.25,R=1+.08*Math.sin(I*2+h+M*3.1)+.05*Math.cos(I*3-h*1.4+M*4.5),W=G*R;T.push([E+Math.cos(I)*W,P,q+Math.sin(I)*W])}w.push(T)}for(let b=0;b+1<w.length;b++){const M=w[b],P=w[b+1];for(let E=0;E<r;E++){const q=(E+1)%r;e.quad(M[q],M[E],P[E],P[q])}}const x=[s+p*.97,d+a*.97,n+m*.97],g=w[w.length-1],v=[0,1,0],z=e.vertex(x,v,0,0);for(let b=0;b<r;b++){const M=(b+1)%r,P=e.vertex(g[M],v,0,0),E=e.vertex(g[b],v,0,0);e.tri(z,P,E)}const S=12;for(let b=0;b<S;b++){const M=.06+b/(S-1)*.88,P=d+a*M,E=s+p*M,q=n+m*M,G=M<.36?o0(.95,.98,M/.36):o0(.98,.22,Math.pow((M-.36)/.64,1.25)),T=c*G,A=8;for(let I=0;I<A;I++){const R=h+b*.48+I/A*Math.PI*2+k(t,-.18,.18),W=Math.cos(R),D=Math.sin(R),j=W*i+D*f>-.15?4:1,C=l0(E+W*T*.9,P,q+D*T*.9),F=-D,O=W;for(let V=0;V<j;V++){const N=C.clone().add(l0(F*k(t,-.16,.16)+W*k(t,-.04,.05),k(t,-.2,.22),O*k(t,-.16,.16)+D*k(t,-.04,.05))),H=l0(W*k(t,.36,.72)+F*k(t,-.34,.34),k(t,.65,1.08),D*k(t,.36,.72)+O*k(t,-.34,.34)),Q=o0(.37,.23,M)*k(t,.84,1.18),h0=Q*k(t,.44,.58);De(o,N,H,Q,h0,k(t,-.75,.75),Q*.09,k(t,.1,.46))}}}const y=l0(s+p*.94,d+a*.92,n+m*.94);for(let b=0;b<12;b++){const M=b*2.39996+t()*.35,P=c*k(t,.06,.24),E=y.clone().add(l0(Math.cos(M)*P,k(t,-.14,.16),Math.sin(M)*P)),q=l0(Math.cos(M)*k(t,.28,.55),k(t,.75,1.05),Math.sin(M)*k(t,.28,.55)),G=k(t,.23,.33);De(o,E,q,G,G*k(t,.46,.6),k(t,-.8,.8),G*.09,k(t,.12,.44))}}function br(e,o,t,s,n,a=0){const c=o(e.base.ironGreen),i=o(e.base.steel),f=o(e.base.ceramicWhite),d=i0(t,s)+a;W0(c,l0(t,d-.18-a,s),l0(t,d+.04,s),.075,.075,8),ze(c,t,s,1,0,-.14,.14,-.14,.14,d-.02,d+.035);for(const u of[-.1,.1])for(const l of[-.1,.1])W0(i,l0(t+u,d+.03,s+l),l0(t+u,d+.055,s+l),.012,.012,6);const p=d+n-.56;W0(c,l0(t,d+.035,s),l0(t,d+.52,s),.095,.068,10),W0(c,l0(t,d+.52,s),l0(t,p,s),.056,.038,10),W0(c,l0(t,d+.49,s),l0(t,d+.55,s),.088,.078,10);const m=p+.09,h=m+.28,r=h+.19;W0(c,l0(t,p,s),l0(t,m,s),.065,.14,6),W0(f,l0(t,m,s),l0(t,h,s),.135,.195,6);for(let u=0;u<6;u++){const l=u/6*Math.PI*2;W0(c,l0(t+Math.cos(l)*.142,m,s+Math.sin(l)*.142),l0(t+Math.cos(l)*.202,h,s+Math.sin(l)*.202),.011,.011,4)}W0(c,l0(t,h,s),l0(t,r,s),.25,.025,6),W0(c,l0(t,r,s),l0(t,r+.08,s),.024,.008,6)}function yr(e,o,t,s,n=.87){const a=o(e.redStripe),c=o(e.base.ironBlack),i=i0(t,s);da(c,t,i,s,[[.094,-.14],[.092,.015],[.086,.035],[.075,.045]],20,1,.2);const f=.074;da(a,t,i,s,[[f,.01],[f,n*.34],[f,n*.69],[f,n-.042],[f*.94,n-.022],[f*.72,n-.007],[f*.36,n],[0,n+.004]],20,1,n)}function Mr(e,o,t,s,n=0){const a=o(e.base.painted),c=o(e.base.lifeRing),i=o(e.redStripe),f=o(e.base.ironBlack),d=o(e.base.steel),p=s[0]-t[0],m=s[1]-t[1],h=Math.hypot(p,m)||1,r=p/h,u=m/h,l=i0(t[0],t[1]),w=i0(s[0],s[1]);ze(f,t[0],t[1],r,u,-.21,.21,-.19,.19,l-.12,l+.08),ze(a,t[0],t[1],r,u,-.19,.19,-.17,.17,l+.08,l+1.04),ze(c,t[0],t[1],r,u,-.2,.2,-.18,.18,l+1.04,l+1.12),W0(d,l0(t[0]-u*.17,l+.95,t[1]+r*.17),l0(t[0]-u*.25,l+.95,t[1]+r*.25),.075,.068,12);const x=-u,g=r,v=.21,z=l0(t[0]+x*v+r*.05,l+.95,t[1]+g*v+u*.05),S=l0(s[0]+x*v-r*.02,w+.95,s[1]+g*v-u*.02),y=z.distanceTo(S),b=t[0]+x*v,M=l+.95,P=t[1]+g*v,E=n*Math.PI/180,q=Math.cos(E),G=Math.sin(E),T=n>0?0:(w-l)/Math.max(.1,y),A=(h0,x0,p0)=>[b+r*(h0*q-x0*G)+x*p0,M+h0*G+x0*q+h0*T,P+u*(h0*q-x0*G)+g*p0],I=2,R=2+y+.04,W=A(-.04,-.045,-.024),D=A(y,-.045,-.024),_=A(y,-.045,.024),j=A(-.04,-.045,.024),C=A(-.04,.045,-.024),F=A(y,.045,-.024),O=A(y,.045,.024),V=A(-.04,.045,.024);i.quadUV(j,_,O,V,[I,0],[R,0],[R,.09],[I,.09]),i.quadUV(D,W,C,F,[R,0],[I,0],[I,.09],[R,.09]),i.quadUV(V,O,F,C,[I,0],[R,0],[R,.05],[I,.05]),i.quadUV(W,D,_,j,[I,0],[R,0],[R,.05],[I,.05]),i.quadUV(_,D,F,O,[R,0],[R+.05,0],[R+.05,.09],[R,.09]),i.quadUV(W,j,V,C,[I,0],[I+.05,0],[I+.05,.09],[I,.09]);const N=s[0]+x*v,H=s[1]+g*v,Q=i0(N,H);ze(d,N,H,r,u,-.11,.11,-.11,.11,Q-.1,Q+.025),ze(c,N,H,r,u,-.04,.04,-.04,.04,Q+.025,Q+.91),W0(c,l0(N,Q+.9,H),l0(N+x*.075,Q+1.03,H+g*.075),.018,.014,6),W0(c,l0(N,Q+.9,H),l0(N-x*.075,Q+1.03,H-g*.075),.018,.014,6),ze(f,N,H,r,u,-.09,-.04,-.04,.04,Q+.52,Q+.64)}function w5(e,o,t){const s=o(e.carPaint),n=o(e.carGlass),a=o(e.tyre),c=o(e.base.steel),i=o(e.base.ironBlack),f=o(e.base.ceramicWhite),d=o(e.base.lifeRing),p=t.length,m=t.width,h=t.height,r=Math.cos(t.angle),u=Math.sin(t.angle),l=-u,w=r,x=p*.31,g=i0(t.x-r*x,t.z-u*x),v=i0(t.x+r*x,t.z+u*x),z=E0=>o0(g,v,E0/(2*x)+.5),S=(E0,b0,ht)=>[t.x+r*E0+l*ht,z(E0)+b0,t.z+u*E0+w*ht],y=(E0,b0,ht,X0,_0)=>[S(E0,_0,ht),S(b0,_0,ht),S(b0,_0,X0),S(E0,_0,X0)],b=(E0,b0,ht=!0)=>{const X0=b0.length,_0=b0[0].length,J0=Array.from({length:X0},()=>Array.from({length:_0},()=>[0,0,0])),L0=(Z,t0,m0)=>{const X=b0[Z+1][t0],d0=b0[Z][t0],S0=b0[Z+1][m0],g0=d0[0]-X[0],y0=d0[1]-X[1],k0=d0[2]-X[2],$0=S0[0]-X[0],C0=S0[1]-X[1],rt=S0[2]-X[2],st=y0*rt-k0*C0,F0=k0*$0-g0*rt,et=g0*C0-y0*$0;for(const[wt,xt]of[[Z+1,t0],[Z,t0],[Z,m0],[Z+1,m0]])J0[wt][xt][0]+=st,J0[wt][xt][1]+=F0,J0[wt][xt][2]+=et};for(let Z=0;Z+1<X0;Z++)for(let t0=0;t0+1<_0;t0++)L0(Z,t0,t0+1);const U=E0.vertexCount;for(let Z=0;Z<X0;Z++)for(let t0=0;t0<_0;t0++){const m0=J0[Z][t0],X=Math.hypot(m0[0],m0[1],m0[2])||1;E0.vertex(b0[Z][t0],[m0[0]/X,m0[1]/X,m0[2]/X],Z/Math.max(1,X0-1),t0/Math.max(1,_0-1))}for(let Z=0;Z+1<X0;Z++)for(let t0=0;t0+1<_0;t0++){const m0=U+(Z+1)*_0+t0,X=U+Z*_0+t0,d0=U+Z*_0+(t0+1),S0=U+(Z+1)*_0+(t0+1);E0.tri(m0,X,d0),E0.tri(m0,d0,S0)}if(ht)for(let Z=0;Z+1<X0;Z++)E0.quad(b0[Z+1][_0-1],b0[Z][_0-1],b0[Z][0],b0[Z+1][0]);const Y=(Z,t0)=>{let m0=0,X=0,d0=0;for(const $0 of Z)m0+=$0[0],X+=$0[1],d0+=$0[2];const S0=[m0/_0,X/_0,d0/_0],g0=t0?[r,0,u]:[-r,0,-u],y0=E0.vertex(S0,g0,0,0),k0=E0.vertexCount;for(let $0=0;$0<_0;$0++){const C0=t0?X0-1:0,rt=J0[C0][$0],st=Math.hypot(rt[0],rt[1],rt[2])||1;let F0=g0[0]*.65+rt[0]/st*.35,et=g0[1]*.65+rt[1]/st*.35,wt=g0[2]*.65+rt[2]/st*.35;const xt=Math.hypot(F0,et,wt)||1;E0.vertex(Z[$0],[F0/xt,et/xt,wt/xt],0,0)}for(let $0=0;$0<_0;$0++){const C0=($0+1)%_0;t0?E0.tri(y0,k0+$0,k0+C0):E0.tri(y0,k0+C0,k0+$0)}};Y(b0[0],!1),Y(b0[X0-1],!0)},M=(E0,b0,ht,X0,_0,J0,L0,U,Y,Z,t0,m0,X)=>[S(E0,b0,-ht),S(E0,X0,-_0),S(E0,J0,-L0),S(E0,U,-Y),S(E0,Z,-t0),S(E0,m0,-X),S(E0,m0,X),S(E0,Z,t0),S(E0,U,Y),S(E0,J0,L0),S(E0,X0,_0),S(E0,b0,ht)],P=h>1.53,E=h<=1.47,q=P?.325:.295,G=.2,T=m*.5,A=p*.5,I=P?.24:.2,R=P?.92:.83,W=P?.86:.76,D=P?.66:.57,_=P?.92:E?.86:.81;for(const E0 of[-1,1]){const b0=E0*x,ht=z(b0)+q;for(const X0 of[-1,1]){const _0=X0*(T-.018),J0=_0-X0*G,L0=l0(t.x+r*b0+l*J0,ht,t.z+u*b0+w*J0),U=l0(t.x+r*b0+l*_0,ht,t.z+u*b0+w*_0);W0(a,L0,U,q,q,18);const Y=_0+X0*.016,Z=J0-X0*.035;W0(i,l0(t.x+r*b0+l*Z,ht+.022,t.z+u*b0+w*Z),l0(t.x+r*b0+l*Y,ht+.022,t.z+u*b0+w*Y),q*1.13,q*1.09,16);const t0=l0(t.x+r*b0+l*(_0-X0*.006),ht,t.z+u*b0+w*(_0-X0*.006)),m0=l0(t.x+r*b0+l*(_0+X0*.015),ht,t.z+u*b0+w*(_0+X0*.015));W0(c,t0,m0,q*.68,q*.6,16);const X=l0(t.x+r*b0+l*(_0+X0*.022),ht,t.z+u*b0+w*(_0+X0*.022));W0(i,m0,X,q*.22,q*.16,10)}}xo(i,y(-A+.14,A-.14,-T+.16,T-.16,I-.04),y(-A+.1,A-.1,-T+.1,T-.1,I+.08)),s.seed=t.seed;const j=A*.43,C=E||P?-A+.28:-A*.64,F=o0(j,A-.22,.38),O=o0(j,A-.16,.74),V=[M(-A,I+.1,T*.64,I+.17,T*.76,.52,T*.81,_-.16,T*.78,_-.06,T*.7,_-.03,T*.48),M(-A+.13,I+.03,T*.82,I+.09,T*.93,.55,T*.97,_-.09,T*.94,_-.01,T*.86,_+.02,T*.66),M(C,I,T*.89,I+.06,T*.97,.56,T,R-.08,T*.98,R,T*.91,R+.03,T*.72),M(o0(C,j,.34),I,T*.9,I+.06,T*.98,.55,T,R-.08,T*.98,R,T*.91,R+.025,T*.74),M(o0(C,j,.72),I,T*.9,I+.06,T*.98,.55,T,R-.08,T*.97,R-.01,T*.9,R+.02,T*.72),M(j,I,T*.89,I+.06,T*.97,.54,T,W-.06,T*.96,W+.01,T*.88,W+.055,T*.62),M(F,I+.01,T*.88,I+.07,T*.96,.51,T*.98,o0(W,D,.3)-.05,T*.93,o0(W,D,.28),T*.84,o0(W,D,.24)+.048,T*.56),M(O,I+.02,T*.84,I+.08,T*.92,.47,T*.94,o0(W,D,.74)-.04,T*.88,o0(W,D,.74)+.01,T*.78,o0(W,D,.72)+.045,T*.5),M(A-.13,I+.04,T*.76,I+.1,T*.86,.44,T*.89,D-.02,T*.82,D+.025,T*.72,D+.04,T*.44),M(A,I+.09,T*.58,I+.15,T*.69,.41,T*.74,D-.07,T*.68,D-.03,T*.58,D-.015,T*.34)];b(s,V,!0);const N=A*.06,H=P?-A+.34:E?-A+.42:-A*.44,Q=o0(H,N,.52),h0=P?-A+.14:E?-A+.16:-A*.64,x0=j-.01,p0=T*.88,q0=T*.69,j0=T*.5,B0=h-.06,ct=(E0,b0,ht,X0,_0,J0,L0)=>[S(E0,b0,-_0),S(E0,ht,-J0),S(E0,X0,-L0),S(E0,X0,L0),S(E0,ht,J0),S(E0,b0,_0)],w0=o0(R,B0,.54),nt=o0(p0,q0,.46)+.025;b(n,[ct(h0,R-.02,R+.04,R+.08,p0*.82,p0*.78,p0*.7),ct(o0(h0,H,.65),R-.02,o0(R,B0,.48),o0(R,B0,.82),p0*.94,nt*.94,q0*.96),ct(H+.06,R-.02,w0,B0-.008,p0,nt,q0),ct(Q,R-.02,w0+.01,B0+.006,p0,nt+.01,q0+.008),ct(N-.04,R-.02,w0,B0-.01,p0*.98,nt*.98,q0*.98),ct(o0(N,x0,.58),R-.02,o0(R,B0,.36),o0(R,B0,.56),p0*.94,p0*.86,q0*.95),ct(x0,R-.02,R+.03,R+.06,p0*.84,p0*.78,p0*.68)],!1);const lt=(E0,b0,ht,X0,_0)=>[S(E0,b0-.018,-X0),S(E0,b0,-X0*.94),S(E0,o0(b0,ht,.68),-o0(X0,_0,.55)),S(E0,ht,-_0),S(E0,ht,_0),S(E0,o0(b0,ht,.68),o0(X0,_0,.55)),S(E0,b0,X0*.94),S(E0,b0-.018,X0)];b(s,[lt(H-.04,B0-.018,h-.038,q0*.98,j0*.92),lt(H+.18,B0+.002,h-.006,q0+.014,j0+.02),lt(Q,B0+.012,h+.008,q0+.018,j0+.025),lt(N-.16,B0+.004,h-.008,q0+.012,j0+.015),lt(N+.04,B0-.02,h-.044,q0*.97,j0*.9)],!0);for(const E0 of[-1,1]){const b0=E0*(p0*.85),ht=E0*(q0*.96),X0=E0*(p0*.96),_0=E0*(q0*.98);W0(s,l0(...S(x0,R-.01,b0)),l0(...S(N,B0,ht)),.032,.026,8);const J0=o0(H,N,.5);W0(i,l0(...S(J0,R-.01,X0)),l0(...S(J0,B0,_0)),.03,.026,8),W0(s,l0(...S(h0+.05,R-.01,X0)),l0(...S(H+.04,B0,_0)),.052,.042,8);const L0=j-.16,U=l0(...S(L0,R+.01,E0*(T*.91))),Y=l0(...S(L0-.03,R+.048,E0*(T+.1)));W0(i,U,Y,.016,.014,6);const Z=Math.min(E0*(T+.03),E0*(T+.14)),t0=Math.max(E0*(T+.03),E0*(T+.14)),m0=Math.min(E0*(T+.045),E0*(T+.125)),X=Math.max(E0*(T+.045),E0*(T+.125));xo(s,y(L0-.08,L0+.02,Z,t0,R+.018),y(L0-.06,L0+.01,m0,X,R+.095))}xo(i,y(A-.09,A-.002,-.44,.44,I+.08),y(A-.1,A+.004,-.4,.4,I+.18)),xo(i,y(A-.09,A+.005,-.33,.33,D-.155),y(A-.11,A-.008,-.3,.3,D-.055));for(const E0 of[-1,1]){const b0=E0*.33,ht=E0*(T*.77),X0=E0*(T*.95),_0=Math.min(b0,ht),J0=Math.max(b0,ht),L0=D-.135,U=D-.048;xo(i,y(A-.11,A+.002,_0,J0,L0-.014),y(A-.13,A-.012,_0,J0,U+.014));const Y=E0>0?[S(A+.008,L0,b0),S(A-.045,L0+.01,ht)]:[S(A-.045,L0+.01,ht),S(A+.008,L0,b0)],Z=E0>0?[S(A-.012,U,b0),S(A-.07,U+.015,ht)]:[S(A-.07,U+.015,ht),S(A-.012,U,b0)];f.quad(Y[1],Y[0],Z[0],Z[1]);const t0=S(A-.045,L0+.01,ht),m0=S(A-.23,L0+.042,X0),X=S(A-.07,U+.015,ht),d0=S(A-.26,U+.048,X0);E0>0?f.quad(m0,t0,X,d0):f.quad(t0,m0,d0,X);const S0=E0*(T*.81),g0=E0*(T*.965),y0=_-.21,k0=_-.09,$0=Math.min(b0,S0),C0=Math.max(b0,S0);xo(i,y(-A-.006,-A+.08,$0,C0,y0-.012),y(-A+.006,-A+.095,$0,C0,k0+.012));const rt=S(-A-.01,y0,b0),st=S(-A+.042,y0+.01,S0),F0=S(-A+.01,k0,b0),et=S(-A+.064,k0+.01,S0);E0>0?d.quad(rt,st,et,F0):d.quad(st,rt,F0,et);const wt=S(-A+.23,y0+.025,g0),xt=S(-A+.24,k0+.025,g0);E0>0?d.quad(st,wt,xt,et):d.quad(wt,st,et,xt)}xo(i,y(-A-.002,-A+.09,-T*.6,T*.6,I+.08),y(-A+.008,-A+.1,-T*.64,T*.64,I+.17)),xo(f,y(A-.025,A+.01,-.23,.23,I+.16),y(A-.03,A+.008,-.23,.23,I+.255)),xo(f,y(-A-.01,-A+.025,-.23,.23,I+.2),y(-A-.008,-A+.03,-.23,.23,I+.295))}function F1(e,o,t,s,n,a,c,i,f,d,p){const m=t(e),h=t(o.base.ironBlack),r=t(o.tyre),u=-c,l=a,w=p??i0(s,n),x=i*.5,g=f*.5;for(const z of[-1,1])for(const S of[-1,1]){const y=s+a*z*(x-.16)+u*S*(g-.16),b=n+c*z*(x-.16)+l*S*(g-.16);W0(r,l0(y-a*.03,w+.1,b-c*.03),l0(y+a*.03,w+.1,b+c*.03),.1,.1,8)}const v=(z,S,y)=>[s+a*z+u*y,w+S,n+c*z+l*y];xo(m,[v(-x+.07,.18,-g+.07),v(x-.07,.18,-g+.07),v(x-.07,.18,g-.07),v(-x+.07,.18,g-.07)],[v(-x+.02,d-.16,-g+.02),v(x-.02,d-.16,-g+.02),v(x-.02,d-.16,g-.02),v(-x+.02,d-.16,g-.02)]),ze(m,s,n,a,c,-x-.02,x+.02,-g-.02,g+.02,w+d-.16,w+d-.08),xo(m,[v(-x,d-.08,-g),v(x,d-.08,-g),v(x,d-.08,g),v(-x,d-.08,g)],[v(-x+.1,d,-g+.08),v(x-.1,d,-g+.08),v(x-.1,d,g-.08),v(-x+.1,d,g-.08)]);for(const z of[-1,1])W0(h,l0(s+a*z*(x-.02),w+d*.56,n+c*z*(x-.02)),l0(s+a*z*(x+.07),w+d*.56,n+c*z*(x+.07)),.032,.028,6);ze(h,s,n,a,c,-x*.6,x*.6,g+.01,g+.05,w+d-.14,w+d-.1)}function x5(e,o,t,s,n,a){const c=o(e.greenIgloo),i=o(e.base.ironBlack),f=o(e.base.steel),d=i0(t,s);W0(i,l0(t,d-.08,s),l0(t,d+.1,s),.74,.72,12);const p=[[.08,.73],[.62,.71],[1.08,.63],[1.38,.45],[1.56,.24],[1.64,.08]];for(let u=0;u+1<p.length;u++)W0(c,l0(t,d+p[u][0],s),l0(t,d+p[u+1][0],s),p[u][1],p[u+1][1],12);W0(f,l0(t,d+1.63,s),l0(t,d+1.78,s),.06,.04,8);const m=Math.hypot(n,a)||1,h=n/m,r=a/m;W0(i,l0(t+h*.56,d+1.16,s+r*.56),l0(t+h*.69,d+1.2,s+r*.69),.14,.13,10)}function b5(e,o,t,s,n,a){const c=o(e.base.timberBench),i=o(e.base.ironBlack),f=i0(t,s),d=Math.hypot(n,a)||1,p=n/d,h=a/d,r=-p,u=1.55;for(let l=0;l<4;l++){const w=-.15+l*.105;ze(c,t,s,h,r,-u*.5,u*.5,w-.044,w+.044,f+.425,f+.458)}for(let l=0;l<3;l++){const w=-.22-l*.025,x=f+.54+l*.115;ze(c,t,s,h,r,-u*.5,u*.5,w-.016,w+.016,x,x+.088)}for(const l of[-u*.5+.14,u*.5-.14])ze(i,t,s,h,r,l-.024,l+.024,.15,.2,f-.08,f+.44),ze(i,t,s,h,r,l-.024,l+.024,-.25,-.2,f-.08,f+.86),ze(i,t,s,h,r,l-.02,l+.02,-.22,.19,f+.39,f+.43),ze(i,t,s,h,r,l-.022,l+.022,-.22,.18,f+.61,f+.645),ze(i,t,s,h,r,l-.018,l+.018,.14,.18,f+.43,f+.62)}function y5(e,o,t,s,n,a){const c=o(e.base.steel),i=o(e.base.ceramicWhite),f=o(e.base.ironBlack),d=o(e.carGlass),p=i0(t,s),m=Math.hypot(n,a)||1,h=n/m,r=a/m,u=r,l=-h,w=3.25;W0(c,l0(t,p-.15,s),l0(t,p+w,s),.042,.036,10);const x=p+.84,g=p+2.28;ze(c,t,s,u,l,-.37,.37,.04,.072,x-.02,g+.02),ze(i,t,s,u,l,-.34,.34,.072,.08,x,g),ze(i,t,s,u,l,-.34,.34,.032,.04,x,g),ze(f,t,s,u,l,-.055,.055,.02,.14,p+2.7,p+2.79);const v=p+w;W0(f,l0(t,v-.02,s),l0(t+h*.42,v+.13,s+r*.42),.034,.028,6);const z=t+h*.44,S=s+r*.44,y=v+.14,b=(M,P,E)=>[z+u*M+h*E,y+P+E*.3,S+l*M+r*E];xo(f,[b(-.14,-.025,-.34),b(.14,-.025,-.34),b(.14,-.025,.34),b(-.14,-.025,.34)],[b(-.14,.025,-.34),b(.14,.025,-.34),b(.14,.025,.34),b(-.14,.025,.34)]),xo(d,[b(-.12,.025,-.31),b(.12,.025,-.31),b(.12,.025,.31),b(-.12,.025,.31)],[b(-.12,.034,-.31),b(.12,.034,-.31),b(.12,.034,.31),b(-.12,.034,.31)]),xo(i,[b(-.1,-.034,.02),b(.1,-.034,.02),b(.1,-.034,.3),b(-.1,-.034,.3)],[b(-.1,-.024,.02),b(.1,-.024,.02),b(.1,-.024,.3),b(-.1,-.024,.3)])}function M5(e,o,t,s,n,a){const c=o(e.base.steel),i=o(e.disabledBlue),f=o(e.sign("wheelchair")),d=i0(t,s),p=Math.hypot(n,a)||1,m=n/p,h=a/p,r=h,u=-m,l=2.15;W0(c,l0(t,d-.14,s),l0(t,d+l,s),.032,.03,12);const w=.25,x=d+l-.5,g=d+l;ze(c,t,s,r,u,-w,w,.024,.042,x,g),ze(i,t,s,r,u,-.242,w-.008,.042,.05,x+.008,g-.008);const v=(S,y,b)=>[t+r*S+m*b,y,s+u*S+h*b],z=w-.008;f.quadUV(v(-z,x+.008,.052),v(z,x+.008,.052),v(z,g-.008,.052),v(-z,g-.008,.052),[0,0],[1,0],[1,1],[0,1])}function S5(e,o){var d;const t=gt(39601),s=o(e.base.bark),n=o(e.base.palmBark),a=o(e.base.timberGreen),c=o(e.base.foliageCore),i=o(e.leaf),f=ya(t,.55,(p,m,h,r,u)=>W0(s,p,m,h,r,u),(p,m,h,r,u,l,w)=>ka(i,p,m,h,r,u,l,w));{const[p,m]=sa,h=.16;xr(c,i,t,p,m,4.45,.85,.78,36,h,.14,.4);const r=ws.island.tallPalm;ps(n,a,i,t,r.x,r.z,r.height,18);const u=ws.island.euphorbia;d5(s,a,t,u.x,u.z,u.height,h);for(const l of ws.island.plants){const[w,x]=l.at;xn(n,a,i,t,w,x,l.scale,h)}for(const[l,w,x]of[[p+1.55,m-1.25,.95],[p-1.35,m+1.85,.85],[p+2,m+.15,.8]])Oa(s,i,t,l,w,x,h)}{const p=ws.centreRowPalms.items,m=[9.6,10.6,9.1,11,8.6,10.1];for(let y=0;y<M1.length;y++){const[b,M]=M1[y],P=(d=p[y])==null?void 0:d.at,E=Number.isFinite(b)?b:P?P[0]:-80,q=Number.isFinite(M)?M:P?P[1]:-30;ps(n,a,i,t,E,q,m[y%m.length],16)}yn(c,i,t,[ne(123,-1.35),ne(126.2,-1.35),ne(129.3,-1.35)],.76,1.24,!1,.56,.16,.44,0),yn(c,i,t,[ne(129,-1.35),ne(129,-3.1),ne(129,-4.85)],.72,.94,!1,.56,.1,.34,0);const h=ln.junctionLawn,[r,u]=ne(h.pollardedTree.s,h.pollardedTree.o);m5(s,t,r,u);{const[y,b]=ne(129.6,-6.4),M=i0(y,b),P=(A,I,R)=>l0(y+A,M+I,b+R);no(s,[P(0,-.18,0),P(.05,.55,.04),P(.09,1.25,-.02),P(.02,1.85,-.06)],[.18,.145,.132,.125],12,2,.04,.7);const E=P(.02,1.85,-.06),q=[.2,1.85,3.45,5.05];for(const A of q){const I=k(t,.95,1.35),R=E.clone().add(l0(Math.cos(A)*I*.55,k(t,.45,.72),Math.sin(A)*I*.55)),W=E.clone().add(l0(Math.cos(A)*I,k(t,.95,1.32),Math.sin(A)*I));no(s,[E,R,W],[.095,.062,.028],8,2),bn(c,W.x,W.y+.12,W.z,.55,.36,.55,8,5);for(let D=0;D<18;D++){const _=D*2.39996+t()*.4,j=k(t,-.25,.85),C=Math.cos(j),F=l0(Math.cos(_)*C,Math.sin(j),Math.sin(_)*C),O=W.clone().addScaledVector(F,k(t,.12,.58)),V=k(t,.24,.36);De(i,O,F,V,V*.58,k(t,-1,1),.03,k(t,.38,.78))}}bn(c,y,M+3.2,b,.92,.42,.92,10,6);for(let A=0;A<26;A++){const I=A*2.39996+t()*.35,R=k(t,.15,1.45),W=l0(y+Math.cos(I)*R,M+k(t,2.85,3.68),b+Math.sin(I)*R),D=l0(Math.cos(I)*.75,k(t,.1,.85),Math.sin(I)*.75),_=k(t,.24,.38);De(i,W,D,_,_*.56,k(t,-1.1,1.1),.03,k(t,.4,.8))}const[G,T]=ne(129.1,-7.2);Mn(a,i,t,G,T,.52)}const[l,w]=ne(h.featheryTree.s,h.featheryTree.o);ms(s,i,t,l,w,4.6,2.1,.34,.74,.18,5);const[x,g]=ne(h.birdOfParadise.s,h.birdOfParadise.o);Mn(a,i,t,x,g,.8);const[v,z]=ln.junctionLantern.at,S=Math.max(.14,Ha(v,z)+.055-i0(v,z));br(e,o,v,z,ln.junctionLantern.height,S);for(const y of ws.westStripTrees.items){const[b,M]=y.at,P=Ha(b,M);y.kind==="palm"?ps(n,a,i,t,b,M,9.4*y.scale,16,P):ms(s,i,t,b,M,5.8*y.scale,2.5*y.scale,.26,.64,.19,4,P)}for(const[y,b]of[[10,24],[32,46],[54,68],[82,95]])B1(c,s,i,t,[bs(y,3.65),bs(b,3.65)],.55,.65,!1,0,.16,.38,Ha)}{const p=o(e.plaster),m=o(e.base.timberDark),h=o(e.base.ironBlack),r=-42.75,u=-41.25,l=7.75,[w,x]=Ge(0,0),[g,v]=Ge(0,-1),z=Math.hypot(g-w,v-x)||1,S=(g-w)/z,y=(v-x)/z,b=(I,R)=>{const W=Math.abs(R-I),D=[],_=Math.max(2,Math.round(W/4));for(let V=0;V<=_;V++)D.push(Ge(o0(I,R,V/_),l));yn(c,i,t,D,1.04,3.65,!1,0,.1,.42,0);const j=I+.4,C=R-.4;if(C<=j)return;const O=Math.max(2,Math.round((C-j)/1.18)+1);for(let V=0;V<O;V++){const N=O>1?V/(O-1):.5,H=o0(j,C,N),Q=V===0||V===O-1,h0=Q?.04:k(t,0,.16),[x0,p0]=Ge(H,l+h0),q0=5.1+.55*Math.sin(H*.14+.5)+.32*Math.cos(H*.33)+k(t,-.28,.34),j0=Math.max(4.35,Math.min(6.1,q0)),B0=Q?.6:k(t,.6,.7);g5(c,i,t,x0,p0,j0,B0,S,y)}};b(-98,r-.38),b(u+.38,-11.2);{const I=Ge(r,l),R=Ge(u,l),W=R[0]-I[0],D=R[1]-I[1],_=Math.hypot(W,D)||1,j=W/_,C=D/_,F=Ge((r+u)*.5,l),O=i0(F[0],F[1]);for(const N of[r-.18,u+.18]){const[H,Q]=Ge(N,l-.1),h0=i0(H,Q);ze(p,H,Q,j,C,-.18,.18,-.2,.2,h0-.16,h0+2.28),ze(p,H,Q,j,C,-.22,.22,-.24,.24,h0+2.28,h0+2.36)}const V=9;for(let N=0;N<V;N++){const H=o0(-_*.48,_*.48,N/V),Q=o0(-_*.48,_*.48,(N+.86)/V);ze(m,F[0],F[1],j,C,H,Q,-.028,.028,O+.05,O+2.02)}ze(m,F[0],F[1],j,C,-_*.49,_*.49,-.045,.045,O+.35,O+.47),ze(m,F[0],F[1],j,C,-_*.49,_*.49,-.045,.045,O+1.56,O+1.68),ze(h,F[0],F[1],j,C,_*.34,_*.46,-.06,.06,O+1.02,O+1.12)}const M=[[-36,7.1,11.6,5.1],[-42.7,-4.6,11,4.7],[-51.9,-20.1,10.6,4.5],[-2.2,48.2,12.4,5.4],[1.8,49,11.4,4.9]];for(const[I,R,W,D]of M)p5(s,i,t,I,R,W,D,.34);for(const I of ws.eastRoadTrees.items.slice(0,4)){const[R,W]=I.at;ms(s,i,t,R,W,9.2*I.scale,3.1*I.scale,.22,.52,.24,5)}const[P,E]=[-100.4,-70.6];ps(n,a,i,t,P,E,11.2,18,i0(P,E)+.195);const[q,G]=Ge(2.6,-5.6),[T,A]=Ge(8.2,-4.4);ps(n,a,i,t,q,G,11.8,18),ps(n,a,i,t,T,A,10.6,16)}{const p=go.parterre.corners,[m,h,r,u]=p,l=(m[0]+h[0]+r[0]+u[0])/4,w=(m[1]+h[1]+r[1]+u[1])/4,x=h[0]-m[0],g=h[1]-m[1],v=Math.hypot(x,g)||1,z=x/v,S=g/v,y=u[0]-m[0],b=u[1]-m[1],M=Math.hypot(y,b)||1,P=y/M,E=b/M,q=v*.5,G=M*.5,T=(U,Y)=>[l+z*U+P*Y,w+S*U+E*Y],A=go.parterre.hedge.inset,I=q-A,R=G-A;B1(c,s,i,t,[T(-I,-R),T(I,-R),T(I,R),T(-I,R)],.55,.65,!0,.04,.14,.36);const[W,D]=go.parterre.fountain.centre;xr(c,i,t,W,D,go.parterre.innerRingRadius,.36,.48,28,.04,.14,.36);for(const U of[-1,1])for(const Y of[-1,1]){const Z=[T(U*(I-1.15),Y*(R-1.25)),T(U*.9,Y*(R-1.25)),T(U*.9,Y*3.8),T(U*(I-1.15),Y*1.6)];B1(c,s,i,t,Z,.32,.44,!0,.04,.14,.38);const[t0,m0]=T(U*(I-2),Y*(R-2.3));f.shrub(l0(t0,i0(t0,m0)-.1,m0),U*2+Y,.52,.55,1.68)}const[_,j]=go.parterre.nwCorner.topiaryAt,C=i0(_,j);W0(s,l0(_,C-.14,j),l0(_,C+.55,j),.13,.1,8),W0(c,l0(_,C+.42,j),l0(_,C+1.38,j),.56,.54,12);for(let U=0;U<18;U++){const Y=U/18*Math.PI*2,Z=C+.48+U%3*.32;fa(s,i,t,l0(_,Z,j),l0(Math.cos(Y),.25,Math.sin(Y)).normalize(),.52,.22,.12,4,.12,.34)}const[F,O]=go.parterre.nwCorner.yuccaAt;Oa(s,i,t,F,O,.72);const V=.18;yn(c,i,t,[[-50.95,34.25],[-49.35,32.5],[-46.9,31.12],[-45.6,31.72],[-46.55,33.15],[-48.65,34.38],[-50.5,35.12]],.44,.58,!0,V,.12,.38,2),yn(c,i,t,[[-58.65,32.25],[-57.38,31.75],[-55.62,33.05],[-54.18,34.95],[-54.72,36.08],[-56.65,35.12],[-58.32,33.7]],.44,.58,!0,V,.12,.38,2);for(const U of ws.southEnd.plants){const[Y,Z]=U.at;U.kind==="norfolk_pine"?v5(s,c,i,t,Y,Z,13.5):U.kind==="fan_palm"?xn(n,a,i,t,Y,Z,U.scale,V):U.kind==="bird_of_paradise"?Mn(a,i,t,Y,Z,U.scale*1.12,V):ps(n,a,i,t,Y,Z,9.2*U.scale,16,i0(Y,Z)+V)}Mn(a,i,t,-47.4,32.2,1.18,V),Mn(a,i,t,-48.6,33.3,1.05,V),xn(n,a,i,t,-49.7,33.6,.88,V),xn(n,a,i,t,-55.4,34.6,.86,V),Oa(s,i,t,-47,32.5,.78,V);const Q=go.courtyard;ms(s,i,t,Q.shadeTree.at[0],Q.shadeTree.at[1],7.4,3.4,.26,.66,.24,5),ps(n,a,i,t,Q.officePalm.at[0],Q.officePalm.at[1],10.6,16);for(const U of Q.southPalms)xn(n,a,i,t,U.at[0],U.at[1],U.scale);const[h0,x0]=Ne.binYard.front,p0=x0[0]-h0[0],q0=x0[1]-h0[1],j0=Math.hypot(p0,q0)||1,B0=p0/j0,ct=q0/j0,w0=-.8547,nt=.5191,lt=(U,Y)=>[h0[0]+B0*U+w0*Y,h0[1]+ct*U+nt*Y],E0=i0((h0[0]+x0[0])*.5,(h0[1]+x0[1])*.5),b0=E0+2.72;for(const[U,Y]of[[3.75,.34],[10.4,-.32]]){const[Z,t0]=lt(U,Y),[m0,X]=lt(U+.15,Y*.6),[d0,S0]=lt(U+.3,.02),g0=l0(Z,i0(Z,t0)-.16,t0),y0=l0(m0,E0+1.35,X),k0=l0(d0,b0+.12,S0);no(s,[g0,y0,k0],[.09,.068,.05],10,2)}{const[Y,Z]=lt(.25,.04);let t0=l0(Y,b0+.12,Z);for(let m0=1;m0<=12;m0++){const X=o0(.25,13.85,m0/12),[d0,S0]=lt(X,.05+.08*Math.sin(X*1.1)),g0=l0(d0,b0+.12+.07*Math.cos(X*1.4),S0);W0(s,t0,g0,.042,.034,6),t0=g0}}const ht=36;for(let U=0;U<ht;U++){const Y=U/(ht-1),Z=o0(.28,13.82,Y),[t0,m0]=lt(Z,.1+.07*Math.sin(Z*1.35)),X=Math.exp(-Math.pow((Z-4.8)/2.6,2))*.14,d0=.8+.15*Math.sin(Z*.85+.3)+.1*Math.cos(Z*1.95-.6)+X+k(t,-.05,.05),S0=Math.max(.62,Math.min(1.12,d0)),g0=k(t,.44,.62);bn(c,t0+w0*.06,b0+S0*.36,m0+nt*.06,.34,S0*.42,.34,8,5);for(let k0=0;k0<32;k0++){const $0=k0*2.39996+t()*.45,C0=k(t,-.12,.96),rt=Math.cos(C0),st=l0(Math.cos($0)*rt,Math.sin(C0),Math.sin($0)*rt),F0=k(t,-.34,.34),et=k(t,-.32,g0*.82),wt=k(t,.02,S0*.92),xt=l0(t0+B0*F0+w0*et,b0+wt,m0+ct*F0+nt*et),Nt=k0%6===0,kt=Nt?k(t,.12,.17):k(t,.14,.2);De(i,xt,st,kt,kt*k(t,.62,.78),k(t,-1.3,1.3),kt*.13,Nt?k(t,1.06,1.44):k(t,.22,.62))}const y0=.44+.08*Math.sin(Z*1.4+.9)+k(t,-.05,.06);for(let k0=0;k0<16;k0++){const $0=(k0+k(t,.05,.95))/16,C0=-$0*y0,rt=o0(.4,.16,$0)+k(t,-.05,.07),st=k(t,-.26,.26),F0=l0(t0+B0*st+w0*rt,b0+.14+C0,m0+ct*st+nt*rt),et=l0(w0*k(t,.32,.78)+B0*k(t,-.45,.45),k(t,-.96,-.22),nt*k(t,.32,.78)+ct*k(t,-.45,.45)),wt=k0%6===1,xt=wt?k(t,.11,.16):k(t,.13,.19);De(i,F0,et,xt,xt*k(t,.6,.76),k(t,-1.1,1.1),xt*.13,wt?k(t,1.06,1.44):k(t,.22,.6))}for(let k0=0;k0<7;k0++){const $0=(k0+.5)/7,C0=l0(t0-w0*k(t,.18,.36)+B0*k(t,-.22,.22),b0+.14-$0*.36,m0-nt*k(t,.18,.36)+ct*k(t,-.22,.22)),rt=l0(-w0*.55+B0*k(t,-.35,.35),k(t,-.75,.15),-nt*.55+ct*k(t,-.35,.35)),st=k0===0,F0=k(t,.13,.19);De(i,C0,rt,F0,F0*.68,k(t,-1,1),F0*.12,st?k(t,1.08,1.42):k(t,.24,.56))}}const X0=Ne.binStoreDetails.front.shrub;B1(c,s,i,t,[lt(X0.from,.48),lt(X0.to,.48)],X0.depth,X0.height,!1,0,.12,.34);const _0=Ne.binStoreDetails.front.planter,[J0,L0]=lt(_0.t,.375);f.shrub(l0(J0,E0+.42,L0),9.1,_0.plantHeight,.42,1.24)}{const[p,m]=po.barriers;Mr(e,o,p.pivot,p.restPost,0),p.bollard&&yr(e,o,p.bollard[0],p.bollard[1],.87),Mr(e,o,m.pivot,m.restPost,68);const[h,r]=To.lantern.at;br(e,o,h,r,3.55,.05);{const _0=gs.frame.origin,J0=gs.frame.toward,L0=Jt(_0,[J0[0]-_0[0],J0[1]-_0[1]]),U=(Y,Z)=>n0(L0,Y,1.25);yn(c,i,t,[U(.85),U(3.55),U(6.2)],.54,.72,!1,.58,.14,.38,0)}{const _0=To.juanGrisMouth.planter,[J0,L0]=_0.at,U=i0(J0,L0);f.climber(l0(J0,U+_0.height-.12,L0),l0(J0-.15,U+1.05,L0-.1),l0(J0-.42,U+1.78,L0-.2),1.26);for(let Y=0;Y<26;Y++){const Z=Y/26,t0=l0(J0-Z*.48+k(t,-.18,.18),U+_0.height+.16+Z*1.18,L0-Z*.22+k(t,-.12,.18)),m0=l0(k(t,-.6,.6),k(t,-.35,.75),k(t,.2,.9)),X=Y%4===0,d0=X?k(t,.11,.16):k(t,.12,.18);De(i,t0,m0,d0,d0*.68,k(t,-1.1,1.1),.02,X?k(t,1.06,1.44):k(t,.24,.58))}}{ms(s,i,t,-118.4,-59.1,4.6,2.1,.2,.52,.16,5);const _0=[[-121.3,-61.35],[-119.9,-62.28],[-118.4,-63.2],[-117.1,-64.15],[-116,-65.05]],[J0,L0]=To.juanGrisMouth.plaque.face;for(let Y=0;Y+1<_0.length;Y++){const Z=_0[Y],t0=_0[Y+1],m0=4;for(let X=0;X<m0;X++){const d0=(X+.5)/m0,S0=o0(Z[0],t0[0],d0)-J0*.14,g0=o0(Z[1],t0[1],d0)-L0*.14,y0=i0(S0,g0)+1.96;bn(c,S0,y0+.18,g0,.28,.22,.28,7,4);for(let k0=0;k0<19;k0++){const $0=k0%4===0,C0=l0(S0+k(t,-.35,.35)+J0*k(t,-.22,.28),y0+k(t,-.22,.52),g0+k(t,-.35,.35)+L0*k(t,-.22,.28)),rt=l0(J0*k(t,-.2,.85)+k(t,-.4,.4),k(t,-.45,.85),L0*k(t,-.2,.85)+k(t,-.4,.4)),st=$0?k(t,.12,.17):k(t,.13,.2);De(i,C0,rt,st,st*.7,k(t,-1.2,1.2),st*.12,$0?k(t,1.06,1.44):k(t,.22,.6))}}}const U=[[-122.4,-63.4,8.4],[-120.8,-64.4,7.6],[-119.2,-65.6,9.5],[-117.4,-67,8.9]];for(const[Y,Z,t0]of U)ps(n,a,i,t,Y,Z,t0,16);ms(s,i,t,-118.2,-66,4.9,2.2,.22,.56,.18,5),ms(s,i,t,-121.6,-63,4.3,1.9,.24,.58,.16,4)}const u=.195,l=.22;for(const _0 of To.planting){const[J0,L0]=_0.at;_0.kind==="bird_of_paradise"?Mn(a,i,t,J0,L0,_0.scale,u):_0.kind==="cycad"?xn(n,a,i,t,J0,L0,_0.scale*.65,u):_0.kind==="feathery_tree"?ms(s,i,t,J0,L0,5.4*_0.scale,2.3*_0.scale,.32,.68,.17,4,i0(J0,L0)+u):_0.kind==="bougainvillea"&&f.shrub(l0(J0,i0(J0,L0)+l-.04,L0),J0,1.2*_0.scale,.85*_0.scale,1.28)}{const _0=_r.surfaces.find(Y=>Y.id==="picasso-entry-planter"),J0=(_0==null?void 0:_0.outline)??[],L0=[[-111.24,-62.62,.34],[-111.52,-63.08,.42],[-111.88,-63.52,.4],[-112.22,-64.45,.46],[-112.55,-65.2,.48],[-112.9,-66.15,.46]],U=o(e.base.bark);for(const[Y,Z,t0]of L0){const m0=i0(Y,Z)+l;bn(U,Y,m0+.02,Z,t0*.92,.075,t0*.92,8,4),bn(c,Y,m0+t0*.32,Z,t0*.72,t0*.42,t0*.72,8,5);for(let X=0;X<22;X++){const d0=X*2.39996+t()*.5,S0=t0*k(t,.1,.95),g0=m0+k(t,.05,t0*.88),y0=l0(Y+Math.cos(d0)*S0,g0,Z+Math.sin(d0)*S0),k0=l0(Math.cos(d0)*k(t,.35,.95),k(t,.25,.95),Math.sin(d0)*k(t,.35,.95)),$0=X%5===0,C0=$0?k(t,.09,.14):k(t,.11,.18);De(i,y0,k0,C0,C0*.72,k(t,-1.1,1.1),.02,$0?k(t,1.08,1.44):k(t,.16,.56))}}for(const[Y,Z]of J0){const t0=o0(Y,-112,.28),m0=o0(Z,-64.3,.28);if(Math.hypot(t0- -111.8,m0- -64.1)<.42)continue;const X=i0(t0,m0)+l;for(let d0=0;d0<8;d0++){const S0=d0*2.39996+t()*.4,g0=l0(t0+Math.cos(S0)*.14,X+k(t,.04,.18),m0+Math.sin(S0)*.14),y0=l0(Math.cos(S0)*.7,k(t,.3,.9),Math.sin(S0)*.7),k0=k(t,.1,.16);De(i,g0,y0,k0,k0*.7,k(t,-1,1),.018,d0===0?k(t,1.1,1.42):k(t,.18,.54))}}}for(const _0 of $r)w5(e,o,_0);const[w,x]=po.southRow.points,g=Jt(w,[x[0]-w[0],x[1]-w[1]]),[v,z]=n0(g,6.35,2.05);M5(e,o,v,z,-g.cx,-g.cz);const[S,y]=n0(g,-1.55,1.85);yr(e,o,S,y,.87);const[b,M]=go.parterre.nwCorner.benchAt;b5(e,o,b,M,-.85,.52);const[P,E]=go.parterre.nwCorner.signAt;y5(e,o,P,E,-.52,-.85);const[q,G]=Ne.binYard.front,T=G[0]-q[0],A=G[1]-q[1],I=Math.hypot(T,A)||1,R=T/I,W=A/I,D=Ne.frame.east,_=i0((q[0]+G[0])*.5,(q[1]+G[1])*.5)+.02,j=Ne.binStoreDetails.containers,[C,F,O]=j.size;for(let _0=0;_0<j.count;_0++){const J0=o0(j.from,j.to,_0/Math.max(1,j.count-1)),L0=q[0]+R*J0+D[0]*j.inward,U=q[1]+W*J0+D[1]*j.inward;F1(e.yellowBin,e,o,L0,U,R,W,C,F,O,_)}{const _0=o(e.base.ironBlack),J0=o(e.base.ceramicWhite),L0=Ne.binStoreDetails.inside.lantern,U=-11.5+L0.fromNorthWall,[Y,Z]=Ge(U,-.14),[t0,m0]=Ge(U,-.14-L0.out),X=Math.min(_+L0.y,_+2.35);ze(_0,Y,Z,R,W,-.05,.05,-.02,.02,X-.34,X+.08),W0(_0,l0(Y,X,Z),l0(t0,X,m0),.018,.016,6),W0(_0,l0(Y,X-.3,Z),l0(o0(Y,t0,.72),X,o0(Z,m0,.72)),.013,.012,5),W0(_0,l0(t0,X,m0),l0(t0,X+.08,m0),.04,.1,6),W0(J0,l0(t0,X+.08,m0),l0(t0,X+.32,m0),.1,.15,6),W0(_0,l0(t0,X+.32,m0),l0(t0,X+.48,m0),.19,.02,6)}const V=[-34.24,9.81],N=[-5.33,43.75],H=Math.hypot(N[0]-V[0],N[1]-V[1])||1,Q=(N[0]-V[0])/H,h0=(N[1]-V[1])/H,x0=-h0,p0=Q,q0=(_0,J0)=>[V[0]+Q*_0+x0*J0,V[1]+h0*_0+p0*J0];for(const _0 of[17.4,19.3]){const[J0,L0]=q0(_0,1.05);x5(e,o,J0,L0,x0,p0)}const[j0,B0]=q0(21.4,1);F1(e.disabledBlue,e,o,j0,B0,Q,h0,1.32,1.04,1.44);const[ct,w0]=q0(23.1,1);F1(e.yellowBin,e,o,ct,w0,Q,h0,1.32,1.04,1.44);const[nt,lt,E0]=d1.containers.size,b0=Math.atan2(49.6-48.9,-6.6- -8),ht=Math.cos(b0),X0=Math.sin(b0);for(const[_0,J0]of d1.containers.centres)F1(e.greyBin,e,o,_0,J0,ht,X0,nt,lt,E0);{const[_0,J0]=nc,L0=i0(_0,J0),U=o(e.blueBollard),Y=o(e.base.ironBlack);da(Y,_0,L0,J0,[[.152,-.14],[.15,.012],[.144,.03],[.132,.04]],20,1,.2);const Z=.78,t0=.136;da(U,_0,L0,J0,[[t0,.015],[t0,Z*.36],[t0,Z*.52],[t0,Z*.64],[t0,Z*.8],[t0,Z-.048],[t0*.94,Z-.024],[t0*.72,Z-.008],[t0*.36,Z],[0,Z+.004]],20,1,Z);const m0=zs.eastTerrace.ring,X=m0[3],d0=m0[4],S0=d0[0]-X[0],g0=d0[1]-X[1],y0=Math.hypot(S0,g0)||1,k0=S0/y0,$0=g0/y0,C0=-$0,rt=k0,st=(i0(X[0],X[1])+i0(d0[0],d0[1]))*.5,F0=st+3.6,et=[.81,.84,.87,.9,.93,.955,.98];for(let J=0;J<et.length;J++){const M0=et[J],N0=X[0]+S0*M0+C0*1.45,Z0=X[1]+g0*M0+rt*1.45,Q0=l0(N0,F0+k(t,.05,.28),Z0),Rt=k(t,.85,1.55),Me=k(t,.25,.82),Se=k(t,-.4,.4),ie=l0(N0+C0*Rt*.52+k0*Se*.5,Q0.y-Me*.32,Z0+rt*Rt*.52+$0*Se*.5),qt=l0(N0+C0*Rt+k0*Se,Math.max(st+2.65,Q0.y-Me),Z0+rt*Rt+$0*Se);no(s,[Q0,ie,qt],[.016,.01,.005],6,2);for(let Ut=0;Ut<18;Ut++){const re=.16+.84*(Ut/17),de=re<.5?Q0.clone().lerp(ie,re*2):ie.clone().lerp(qt,(re-.5)*2),ke=Ut%2===0?1:-1,Ie=l0(C0*k(t,.45,.9)+k0*ke*k(t,.25,.72),k(t,-.75,.15),rt*k(t,.45,.9)+$0*ke*k(t,.25,.72)),Ee=k(t,.12,.19);De(i,de,Ie,Ee,Ee*k(t,.24,.34),k(t,-.9,.9),.014,k(t,.34,.68))}}{const J=X[0]+S0*.68-C0*2.8,M0=X[1]+g0*.68-rt*2.8;ms(s,i,t,J,M0,7.6,2.5,.1,.34,.24,5)}const wt=Ja.points,xt=wt[1],Nt=wt[2],kt=Nt[0]-xt[0],Y0=Nt[1]-xt[1],ot=Math.hypot(kt,Y0)||1,vt=kt/ot,mt=Y0/ot,dt=mt,zt=-vt,Gt=1.95;for(let J=0;J<12;J++){const M0=o0(.42,.94,J/11),N0=xt[0]+kt*M0-dt*.48,Z0=xt[1]+Y0*M0-zt*.48,Rt=i0(N0,Z0)+Gt,Me=k(t,.32,.86),Se=l0(N0+dt*.26,Rt+Me*.55,Z0+zt*.26);W0(s,l0(N0,Rt-.5,Z0),Se,.022,.01,5);for(let ie=0;ie<14;ie++){const qt=ie*2.39996+t()*.5,Ut=l0(N0+vt*k(t,-.35,.35)+dt*k(t,-.05,.42),Rt+k(t,-.04,Me),Z0+mt*k(t,-.35,.35)+zt*k(t,-.05,.42)),re=l0(dt*k(t,.2,.85)+vt*Math.cos(qt)*.55,k(t,.15,.95),zt*k(t,.2,.85)+mt*Math.cos(qt)*.55),de=ie===0&&J%2===0,ke=k(t,.11,.18);De(i,Ut,re,ke,ke*k(t,.42,.64),k(t,-1,1),.018,de?k(t,1.08,1.42):k(t,.18,.58))}}}}}function z5(e,o){const t=new mo;t.name="X3";const s=h5(e),n=new Map;function a(c){let i=n.get(c);return i||(i=new jt,n.set(c,i)),i}i5(s,a,o),a5(s,a),S5(s,a);for(const[c,i]of n){if(i.vertexCount===0)continue;const f=new Yt(i.build(),c);f.receiveShadow=!0,f.castShadow=c!==o&&c!==s.asphalt&&c!==s.asphaltStripe&&c!==s.disabledBlue&&c!==s.laneConcrete&&c!==s.gravel&&c!==s.sea&&c!==s.castIronGrate&&c.name!=="x3-plaster-clean",f.name="X3-"+(c.name||"mesh"),t.add(f)}return t}function k5(e,o){const t=gt(2446),s=o(e.bark),n=o(It({key:"e1-garden",params:{side:No},translucency:!0,surface:`PS pilotSurface(vec3 wp,vec2 uv,vec3 n){
      PS s=newPS();
      s.albedo=mix(vec3(.018,.068,.012),vec3(.16,.31,.035),vPSeed);
      if(vPSeed>1.)s.albedo=vec3(.73,.038,.185);
      s.trans=.32;s.rough=.64;return s;
    }`})),a=ya(t,.65,(h,r,u,l,w)=>W0(s,h,r,u,l,w),(h,r,u,l,w,x,g)=>{const v=new a0(-Math.sin(r),0,Math.cos(r)).multiplyScalar(l*.5),z=h.clone().add(new a0(Math.cos(r)*u,w-x,Math.sin(r)*u)),S=h.clone().lerp(z,.48);S.y+=x*.26,n.seed=g,n.quad(pe(h),pe(S.clone().add(v)),pe(z),pe(S.sub(v)))}),{pollardedTree:c,floweringShrub:i,lantern:f}=ln.furtherNorthLawn,d=Lt(c.s,c.o,oe+1.78);W0(s,Lt(c.s,c.o,oe),d,.21,.16,9);for(let h=0;h<7;h++){const r=Lt(c.s+.48*Math.cos(h*2.4),c.o+.46*Math.sin(h*2.4),oe+2.25+t()*.44);W0(s,d,r,.11,.064,8),a.shrub(r,h,.42,.21)}a.shrub(Lt(i.s,i.o,oe),i.s,i.height,i.radius,1.2);for(const h of[-1,1])a.climber(Lt(104.2+h*.83,-4.35,oe),Lt(104.2+h*.76,-4.38,1.43),Lt(104.2+h*1.63,-4.39,1.83),1.25);const p=o(e.ironGreen);W0(p,Lt(f.s,f.o,oe),Lt(f.s,f.o,f.height+oe),.048,.033,10),W0(p,Lt(f.s,f.o,f.height+oe),Lt(f.s,f.o,f.height+oe+.08),.09,.2,8),W0(o(e.ceramicWhite),Lt(f.s,f.o,f.height+oe+.08),Lt(f.s,f.o,f.height+oe+.35),.15,.21,8),W0(p,Lt(f.s,f.o,f.height+oe+.35),Lt(f.s,f.o,f.height+oe+.55),.26,.017,8);const m=o(e.timberGreen);for(const h of ln.candelabraCacti.items){const r=Lt(h.s,h.o,.88);W0(s,Lt(h.s,h.o,-.36),r,h.trunkRadius,h.trunkRadius*.68,9);for(let u=0;u<22;u++){const l=u*2.4,w=(.12+.32*t())*h.spread,x=h.s+Math.cos(l)*w,g=h.o+Math.sin(l)*w*.68,v=Lt(x,g,1.5+t()*.61),z=Lt(x,g,h.height-.9*t());W0(m,r,v,.105,.086,6),W0(m,v,z,.091,.045,6);const S=Lt(x+.19*Math.cos(l),g+.19*Math.sin(l),v.y+.35);W0(m,v,S,.071,.056,6),W0(m,S,Lt(x+.19*Math.cos(l),g+.19*Math.sin(l),z.y-.26),.055,.027,6)}}return a}function P5(e,o){const t=new mo;t.name="E1";const s=new Map;function n(u){return s.has(u)||s.set(u,new jt),s.get(u)}function a(u,l,w){const[x,g]=ne(u,l);return[x,w,g]}function c(u,l,w,x,g,v,z,S=z){ro(n(u),[a(l,x,z),a(l,g,z),a(w,g,S),a(w,x,S)],0,v)}const i=n(o),f=[[Gn,0],[Gn+.5,-.012],[90.8,-.012],[93.1,oe-.014],[Fn,oe-.014]];for(let u=1;u<f.length;u++){const[l,w]=f[u-1],[x,g]=f[u];i.quad(a(l,-6,0),a(l,-5,w),a(x,-5,g),a(x,-6,0)),i.quad(a(l,-5,w),a(l,2,w),a(x,2,g),a(x,-5,g)),i.quad(a(l,2,w),a(l,3,0),a(x,3,0),a(x,2,g))}c(e.stucco,97.58,108.64,.856,2.1,-.4,.002);const d=gi();c(d,Gn,s1,-.95,.95,-.4,0),c(d,s1,m1,n1,.95,-.4,0,oe);for(const[u,l]of[s1,Js[1],Js[0]].entries()){const w=[Js[1],Js[0],m1][u],x=Pn((l+w)/2,-.4);c(e.stucco,l,w,-.95,n1,-.4,x-.032);const g=u===2?w:w-.085;c(d,l,g,-.95,n1,x-.032,x),g<w&&c(e.junctionStone,g,w,-.95,n1,x-.032,x)}c(d,m1,96.6,-.95,.95,-.4,oe),c(d,94.6,96.6,-2,-.95,-.4,oe),c(d,96.6,Fn,-.95,.95,-.4,oe),c(e.lawn,96.6,110.75,-4.8,-.95,-.4,oe);const p=Ia.gardenWall;c(e.stucco,...Sn(p.s),-4.76,-4.54,-.4,oe+p.heightStart,oe+p.heightEnd),c(e.stucco,...Sn(p.s),-4.23,-4.07,-.4,oe+.15,oe+.38),c(e.stucco,Gn,78.2,1.25,1.45,-.4,1.85),c(e.stucco,78.2,93,1.25,1.45,-.4,2.1,2.1+Pn(93,.6));for(const u of[83.5,90]){c(e.timberDark,u-.47,u+.47,1.2,1.26,0,1.89);for(let l=0;l<8;l++)c(e.timber,u-.45+l*.114,u-.344+l*.114,1.18,1.21,.02,1.86)}for(let u=0;u<24;u++){const l=p.door.s-.575+u*.048,w=x=>Math.sqrt(Math.max(0,x*x-(l+.024-p.door.s)**2));c(e.painted,l,l+.048,-4.55,-4.46,oe,oe+1.58+w(.58)),Math.abs(l+.024-p.door.s)<.46&&c(e.timberDark,l,l+.047,-4.47,-4.44,oe,oe+1.49+w(.46))}const m=k5(e,n);for(const u of xc.planters){const[l,w]=u.s;if(l<71||w>Fn)continue;const[x,g]=[...u.o].sort((S,y)=>S-y),v=S=>Math.max(Pn(S,x),Pn(S,g),Pn(S,.5))+u.height,z=[l,s1,...Js.slice().reverse(),w].filter(S=>S>=l&&S<=w);for(let S=1;S<z.length;S++){const y=z[S-1],b=z[S];c(e.painted,y,b,x,g,-.4,v(y),v(b));const M=Math.min(.055,(g-x)*.2);c(e.soil,y+.025,b-.025,x+M,g-M,-.38,v(y)+.006,v(b)+.006);const P=u.height>.3||u.id==="cervantes-alberto-corner-bed";P&&u.coping!=="brick"&&c(e.foliageCore,y+.008,b-.008,x+.074,g-.074,Math.min(v(y),v(b)),v(y)+.89,v(b)+.89);const E=Math.ceil((b-y)/.5);for(let q=0;q<E;q++){const G=(q+.5)/E,T=y+(b-y)*G,A=Lt(T,(x+g)/2,v(y)*(1-G)+v(b)*G);m.shrub(A,T,u.coping==="brick"?.36:P?1.16:.44,Math.min(.315,(g-x)*.4),P?0:1.25)}}u.coping==="brick"&&c(e.terracotta,l,w,x-.015,x+.135,v(l),v(l)+.038)}const h=Ia.seatPillar;c(e.stucco,...Sn(h.s),-1.8,-.95,-.4,oe+h.seatHeight),c(e.stucco,...Sn(h.s),-1.8,-1.37,oe+h.seatHeight,oe+h.pillarHeight),c(e.stucco,118.56,119.29,-1.8,-1.37,oe+h.pillarHeight,oe+h.crestHeight),c(e.painted,119.4,119.426,-1.753,-1.412,oe+.54,oe+1.28),c(e.coping,119.426,119.431,-1.723,-1.442,oe+.57,oe+1.25),c(e.ceramicBlue,118.82,119.03,-1.37,-1.346,oe+1.15,oe+1.36);const r=Ia.brickSteps;for(let u=0;u<r.risers;u++){const l=-.95-u*.28,w=oe+r.totalRise*(u+1)/r.risers;c(e.painted,...Sn(r.s),l-.28,l,-.4,w-.036);for(let x=0;x<6;x++){const g=r.s[0]+x*.126;c(e.terracotta,g,g+.124,l-.28,l+.015,w-.036,w)}}c(e.terracotta,...Sn(r.s),-2.18,-1.79,-.4,oe+r.totalRise);for(const[u,l]of s){const w=new Yt(l.build(),u);w.receiveShadow=!0,w.castShadow=u!==o,w.name="E1-"+u.name,t.add(w)}return t.add(z5(e,o)),t}function Sn(e){return[e[0],e[1]]}function A5({x0:e,x1:o,z0:t,z1:s}){const[n,a]=ne(71.7,-6),[c,i]=ne(123,-6),[f,d]=ne(123,3),[p,m]=ne(71.7,3),h=Math.min(s,so.z1),r=new Rs([[e,-s],[e,-t],[-118,-t],[c,-i],[n,-a],[p,-m],[f,-d],[-84,-34],[-84,-h],[o,-h],[o,-s]].map(([u,l])=>new We(u,l)));return new a2(r).rotateX(-Math.PI/2)}function T5(e){const o=new mo;o.name="D2";const t=It({key:"dali-asphalt",surface:`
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
}`}),s=new Map;function n(g){return s.has(g)||s.set(g,new jt),s.get(g)}function a(g,v,z=Gs(g)){const[S,y]=nn(g,v);return[S,z,y]}const c=[[-70,2],[-2,2],[...qs(...ne(2,-1.03))],[...qs(...ne(2,1.03))],[2,6.49],[44,6.49],[...qs(...hs(0,-1))],[...qs(...hs(0,1))],[...qs(...hs(0,3.6))],[51,2],[105,2]];for(let g=1;g<c.length;g++){const[v,z]=c[g-1],[S,y]=c[g];n(t).quadUV(a(v,-2.4),a(S,-2.4),a(S,y),a(v,z),[v,-2.4],[S,-2.4],[S,y],[v,z]),n(e.stucco).quad(a(v,z),a(S,y),a(S,y,0),a(v,z,0))}function i(g,v,z,S,y,b,M){const[P,E]=nn((v+z)/2,(S+y)/2);n(g).obox(P,E,na.ax,na.az,z-v,y-S,b,M)}for(let g=-70;g<105;g++){const v=Gs(g);i(e.painted,g,g+1,-2.46,-2.19,0,v+.12),i(e.stucco,g,g+1,-2.65,-2.4,v+.1,v+.42),i(e.foliageCore,g,g+1,-3.8,-2.36+.035*Math.sin(g*2),v+.4,v+1.96+.05*Math.sin(g))}const f=gt(2269),d=new zc(new Uo(1,1),e.foliageCore,352),p=new c2;for(let g=0;g<16;g++){const v=-64+g*11+f()*3,z=6+f()*5;i(e.bark,v-.17,v+.17,-5.78,-5.44,0,z);for(let S=0;S<22;S++){const y=S*2.4,[b,M]=nn(v+Math.min(2.4,S*.23)*Math.sin(y),-5.6+Math.min(2.4,S*.23)*Math.cos(y));p.position.set(b,z-1.6+f()*3.6,M),p.scale.set(1.1+f(),1.35+f()*1.7,1.1+f()),p.rotation.set(.22*f(),y,.33*f()),p.updateMatrix(),d.setMatrixAt(g*22+S,p.matrix)}}d.name="D2-west-screen",d.castShadow=d.receiveShadow=!0,o.add(d);for(const[g,v]of[[-160,-24],[50,180]])n(e.lawn).quad(a(g,-35,-.12),a(v,-35,-.12),a(v,48,-.12),a(g,48,-.12));for(const[g,v]of[[-70,-2],[51,105]])n(e.lawn).quad(a(g,2),a(v,2),a(v,6.5),a(g,6.5));for(const g of[-69,103])i(e.lawn,g-1,g+1,2,14,0,.78),i(e.foliageCore,g-1,g+1,2,14,.79,2.55);for(let g=2;g<44;g++){const v=Gs(g);if(i(e.painted,g,g+1,6.46,6.58,0,v+.1),g>=3&&g<40){const z=S=>Gs(S)-.23*Ve((35.5-S)/16,0,1);ro(n(e.lawn),[a(g,6.58,v+.04),a(g+1,6.58,Gs(g+1)+.04),a(g+1,9.1,z(g+1)),a(g,9.1,z(g))],0,0)}}for(const[g,v]of[[-186.42,86.57],[-178.4,102.68],[-173.2,113.1]]){const[z]=qs(g,v),S=6.78,y=Gs(z);i(e.stucco,z-.14,z+.14,S-.14,S+.14,y-.04,y+.052);const b=(M,P,E,q)=>i(M,z-P,z+P,S-P,S+P,y+E,y+q);b(e.ironBlack,.1,0,.29),b(e.ironBlack,.049,.27,2.65),b(e.ironBlack,.17,2.65,2.72),b(e.lanternPane,.135,2.72,3.09);for(const M of[-.14,.14])for(const P of[-.14,.14])i(e.ironBlack,z+M-.013,z+M+.013,S+P-.013,S+P+.013,y+2.72,y+3.09);b(e.ironBlack,.2,3.09,3.15),b(e.ironBlack,.13,3.15,3.2)}for(const g of[-1,1]){const v=(P,E,q)=>{const[G,T]=ne(P,E*g);return[G,q,T]},z=g<0?-2:2,S=v(2,1.08,.87),y=v(6.4,1.1,.94),b=a(z,6.49,.89),M=a(z,2,.87);if(g>0){const P=v(6.4,2.22,.938);ro(n(e.lawn),[S,b,P,y],0,0)}else ro(n(e.lawn),[M,S,y,b],0,0)}const[m,h]=ks,r=n(fi());function u(g,v,z=Kr(g,v)){const[S,y]=hs(g,v);return[S,z,y]}const l=n(e.painted),w=n(Rc()),x=[1,1.07,1.14,1.21,1.28,1.35,1.42,1.49,1.56,3.6,5.3];for(let g=1;g<x.length;g++){const v=x[g-1],z=x[g],S=aa(v),y=aa(z);if(r.quadUV(u(S,v),u(y,z),u(h,z),u(h,v),[S,v],[y,z],[h,z],[h,v]),z<=3.6){const b=(M,P)=>u(M,P,.88-.001*M);w.quad(b(On,v),b(On,z),b(y,z),g===1?b(y,z):b(S,v))}for(const[b,M]of[[S-.1,y-.1],[h,h]]){const P=(E,q)=>u(E,q,.93);l.quad(P(b,v),P(M,z),P(M+.1,z),P(b+.1,v)),l.quad(u(b,v,0),u(M,z,0),P(M,z),P(b,v)),l.quad(P(b+.1,v),P(M+.1,z),u(M+.1,z,0),u(b+.1,v,0)),g===1&&l.quad(u(b,v,0),P(b,v),P(b+.1,v),u(b+.1,v,0)),g===x.length-1&&l.quad(P(M,z),u(M,z,0),u(M+.1,z,0),P(M+.1,z))}}ro(n(e.lawn),[u(0,5.3,.41),u(0,10,.41),u(2.9,10,.41),u(2.9,5.3,.41)],0,0),ro(n(e.lawn),[u(0,3.6,.83),u(0,5.3,.83),u(m-.1,5.3,.83),u(m-.1,3.6,.83)],0,0),n(e.stucco).quad(u(m,5.3),u(m,5.3,0),u(h,5.3,0),u(h,5.3)),w.quad(u(0,3.6,.88),u(0,3.6,0),u(m-.1,3.6,0),u(m-.1,3.6,.88)),w.quad(u(0,1,0),u(0,3.6,0),u(0,3.6,.88),u(0,1,.88));for(const[g,v]of s){const z=new Yt(v.build(),g);z.name="D2-"+g.name,z.receiveShadow=!0,z.castShadow=g!==t&&v!==r,o.add(z)}return o}function I5(e,o,t,s){const n=e.outline,a=n.length;function c(g,v){return n.map(([z,S],y)=>{const b=n[(y+a-1)%a],M=n[(y+1)%a],[P,E]=ys(z-g*Math.sign(M[1]-b[1]),S+g*Math.sign(M[0]-b[0]));return[P,v,E]})}const i=e.height,f=e.wall,d=i-.052,p=c(.012,0),m=c(.012,i-.04),h=c(0,i-.04),r=c(0,i),u=c(f,i),l=c(f,d);function w(g,v,z){for(let S=0;S<a;S++){const y=(S+1)%a;g.quad(v[S],z[S],z[y],v[y])}}w(o,p,m),w(t,m,h),w(t,h,r),w(t,r,u),w(o,u,l);function x(g,v,z){const S=v.map(y=>g.vertex(y,[0,z,0],y[0],y[2]));for(const[y,b,M]of k1.triangulateShape(v.map(([P,,E])=>new We(P,E)),[]))g.tri(S[y],S[z>0?M:b],S[z>0?b:M])}return x(s,l,1),x(o,p,-1),d}function E5(e,o,t,s){const{width:n,bottom:a,height:c,projection:i,bars:f,mid:d,frame:p}=e;function m(l,w,x,g,v,z,S){const y=(b,M)=>{const[P,E]=n0(p,d+b,-M);return[P,S,E]};ro(l,[y(w,v),y(w,g),y(x,g),y(x,v)],S-z)}const h=n/2,r=i,u=a+c;m(s,-h-.07,h+.07,0,r+.035,a-.055,a),m(o,-h,h,0,.038,a,u);for(const l of[-h,0,h])m(o,l-.025,l+.025,.038,.073,a,u);for(let l=a+.045;l<u-.05;l+=.088)for(const w of[-1,1]){const x=w*h/2;m(o,x-h/2+.028,x+h/2-.028,.038,.06,l,l+.078)}for(let l=0;l<f;l++){const w=-h+l*n/(f-1);m(t,w-.012,w+.012,r-.012,r+.012,a,u)}for(const l of[-1,1]){const w=l*h;m(t,w-.012,w+.012,r/2-.012,r/2+.012,a,u);for(const x of[a+.04,a+.48,u-.1])m(t,w-.016,w+.016,.065,r-.012,x,x+.03)}for(const l of[a+.04,a+.48,u-.1])m(t,-h-.025,h+.025,r+.012,r+.04,l,l+.03)}function D5(e,o){const t=new mo;t.name="MP2";const s=new Map;function n(p){return s.has(p)||s.set(p,new jt),s.get(p)}const a=new jt,c=n("bark");function i(p,m,h,r,u,l,w){const x=new a0(Math.cos(m),0,Math.sin(m)),g=new a0(-x.z,0,x.x);a.seed=w;const v=(z,S)=>pe(p.clone().addScaledVector(x,h*z).addScaledVector(g,r*S).add(new a0(0,u*z-l*z*z-.26*r*Math.abs(S),0)));for(const z of[-1,1])a.quad(v(0,0),v(.48,0),v(.48,z),v(0,z*.03)),a.quad(v(.48,0),v(1,0),v(1,z*.035),v(.48,z))}for(const p of H2){const m=I5(p,n("stucco"),n("coping"),n("soilMound")),h=p.planting;for(let r=0,u=h.along[0];u<=h.along[1]+1e-6;u+=h.spacing,r++){const l=gt(Os(p.id+"-"+r)),[w,x]=ys(u,h.across),g=new a0(w,m-.009,x);if(h.kind==="mixed"&&r%2)for(let v=0;v<30;v++)i(g,v*2.4,.09+.16*l(),.012+.015*l(),.34+.37*l(),.075+.22*l(),.35+.35*l());else{const v=ya(l,o,(S,y,b,M,P)=>W0(c,S,y,b,M,P),i),z=h.scale*(p.id==="south-lane-right-far-bed"&&r===0?.42:.68);v.shrub(g,l()*6.28,h.scale*h.heightScale*(.93+.16*l()),z)}}}for(const p of Xr)E5(p,n("timberDark"),n("ironBlack"),n("terracotta"));const f=It({key:"MP2-leaf",translucency:!0,surface:`
 PS pilotSurface(vec3 wp,vec2 uv,vec3 wn){
   PS s=newPS();
   float tone=clamp(vPSeed+.17*vnoise(wp*42.),0.,1.);
   s.albedo=mix(vec3(.025,.082,.016),vec3(.27,.405,.062),tone);
   s.trans=.55; s.rough=.67;
   return s;
 }`});f.side=No;function d(p,m,h){const r=new Yt(m.build(),h);r.name="MP2-"+p,r.castShadow=r.receiveShadow=!0,t.add(r)}d("leaves",a,f);for(const[p,m]of s)d(p,m,e[p]);return t.userData.dispose=()=>{t.removeFromParent();for(const p of t.children)p instanceof Yt&&p.geometry.dispose();f.dispose()},t}const xi=e=>{const o=Bi.surfaces.find(t=>t.id===e);if(!o)throw Error("Missing middle pool surface: "+e);return o},_c=e=>{const o=xi(e),t=o.outline;return o.hard?t:Fi(t,!0,o.corners??.3,o.corners??.3)},Sr=e=>[...e,e[0]],Pa=xi("middle-pool-north-path"),Wc=Pa.lines.map(e=>Wi(e)),Cc=Pa.width/2,q5=Ci(Wc.map(e=>Li(e,Cc)),Pa.joins,.2),G5=Qa.difference([Sr(_c("middle-pool-north-lawn"))],[Sr(qc)]).map(e=>e.map(o=>o.slice(0,-1))),R5=_c("middle-pool-north-garden"),_5=_c("middle-pool-north-front-patio"),W5=(e,o)=>Wc.some(t=>jo(e,o,t)<Cc-.12),Ys=ji.terraces.find(e=>e.id==="middle-pool-north-terrace"),Oo={ring:Ys.outline,level:Ys.rise,wall:Ys.outline.slice(0,Ys.planting.edges.length+1),wallHeight:Ys.face.height,wallThickness:Ys.face.thickness};function C5(e,o,t){const s=[];let n=0;return e.forEach((a,c)=>{c&&(n+=Math.hypot(a[0]-e[c-1][0],a[1]-e[c-1][1])),n>=o&&n<=t&&s.push(a)}),s}function bi(e,o){const t=K1(e,o),s=K1(e,-o);return t[t.length>>1][1]<s[s.length>>1][1]?t:s}const L5=Pa.edges.filter(e=>e.kind==="hedge").map(e=>({line:bi(C5(Wc[e.line],e.span[0],e.span[1]),Cc+e.width/2),height:e.height,depth:e.width})),j5={line:bi(Oo.wall,Ys.planting.inset),height:Oo.wallHeight+.45,depth:.8},B5=[...L5,j5].flatMap(({line:e,height:o,depth:t})=>{const s=Math.max(1,Math.round(1/Math.hypot(e[1][0]-e[0][0],e[1][1]-e[0][1]))),n=e.filter((a,c)=>c%s===0||c===e.length-1);return n.slice(1).map((a,c)=>{const i=n[c],f=Math.hypot(a[0]-i[0],a[1]-i[1]),d=(a[0]-i[0])/f*.15,p=(a[1]-i[1])/f*.15,m=c===0?0:1,h=c===n.length-2?0:1;return{from:[i[0]-d*m,i[1]-p*m],to:[a[0]+d*h,a[1]+p*h],height:o,depth:t}})}),Lc={sides:[{id:"middle-pool-north-front-patios",name:"Middle pool · front patios of the north row",confidence:"estimated",front:[[-138.19,80.85],[-127.16,74.08]],evidence:["IMG_2193.jpg","IMG_2194.jpg","IMG_2341.jpg","IMG_2505.jpg","IMG_2679.jpg"],trust:"Photographed: tiled patios against the houses with tables, chairs and parasols, a tall hedge between neighbours, lawn in front, two feathery trees just behind the hedge, and a low curving white wall under that hedge. Estimated: patio depth, where each piece stands and the line of the wall (about 1 m), from the photos and the aerial. The floor is drawn level with the doors; the laser survey has this ground 0.3-0.6 m higher.",level:.02,patios:[],lawns:[],walls:[],hedges:[{from:[.5,.5],to:[.5,2.6],height:1.3,depth:.6},{from:[6.1,.5],to:[6.1,3],height:1.5,depth:.75}],trees:[{at:[6.6,4.9],height:6.2,crown:3.4,lean:[.05,-.15]},{at:[8.6,5.7],height:6.6,crown:3.6,lean:[-.1,.5]}],furniture:[{kind:"table",at:[3.3,1.55],turn:.1,chairs:4,wood:!0},{kind:"parasol",at:[3.3,1.55],color:"white"},{kind:"parasol",at:[5.2,.7],color:"white",closed:!0},{kind:"table",at:[8.9,1.6],turn:-.15,chairs:4,wood:!0},{kind:"parasol",at:[8.9,1.6],color:"dark"},{kind:"recliner",at:[10.9,4.3],turn:1.2}]},{id:"middle-pool-west-front-patios",name:"Middle pool · front patios of the west row",confidence:"estimated",front:[[-139.37,101.67],[-146.12,90.6]],evidence:["IMG_2245.jpg","IMG_2246.jpg","IMG_2247.jpg","IMG_2505.jpg","IMG_2679.jpg","IMG_2680.jpg"],trust:"Photographed: raised, stone-paved patios behind the planter, up to the arched doors, with cream and white parasols, a table and grey reclining chairs. Estimated: their edges and where each piece stands (about 1 m). The 0.5 m level is that of the side steps that lead up to them.",level:.515,patios:[{paving:"stone",ring:[[1,-.8],[11.8,-.8],[11.8,3.4],[9.8,3.4],[9.5,5.4],[1.1,4.4],[1,3]]}],lawns:[],walls:[],hedges:[{from:[7.6,.5],to:[7.6,3],height:1.2,depth:.6}],trees:[],furniture:[{kind:"table",at:[5.4,2.4],turn:.2,chairs:4,wood:!0},{kind:"parasol",at:[5.4,2.4],color:"cream"},{kind:"parasol",at:[8.7,1.2],color:"white",closed:!0},{kind:"recliner",at:[2,3.2],turn:1.35},{kind:"recliner",at:[3.5,3.5],turn:1.75}]},{id:"middle-pool-east-front-patio",name:"Middle pool · front patio beside the east gate",confidence:"inferred",front:[[-113.25,84.44],[-108.69,92.14]],evidence:["/map/ground.jpg"],trust:"Seen only on the aerial (Esri World Imagery): pale paving against the houses and green in front, behind the photographed hedge. Its paving and edges are inferred, so no furniture is drawn.",level:.02,patios:[{paving:"terracotta",ring:[[.6,-.2],[8.3,-.2],[8.3,2.8],[.6,2.8]]}],lawns:[[[.6,2.8],[6.5,2.8],[6.5,6.4],[5.7,7],[.4,4.5]]],walls:[],hedges:[],trees:[],furniture:[]},{id:"middle-pool-south-front-gardens",name:"Middle pool · front gardens of the south row",confidence:"inferred",front:[[-116.64,101.87],[-124.08,106.29]],evidence:["/map/ground.jpg"],trust:"Seen only on the aerial, mostly in shade: green between the photographed hedge and the houses, with a narrow paved strip assumed at the doors.",level:.02,patios:[{paving:"terracotta",ring:[[.4,-.2],[7.8,-.2],[7.8,1.7],[.4,1.7]]}],lawns:[[[-1.6,1.8],[7.8,1.8],[7.4,6],[-1.7,6.5]]],walls:[],hedges:[],trees:[],furniture:[]}]};function jc(e){const[[o,t],[s,n]]=e.front,a=Math.hypot(s-o,n-t),c=(s-o)/a,i=(n-t)/a;return([f,d])=>[o+c*f-i*d,t+i*f+c*d]}const F5=[...B5,...Lc.sides.flatMap(e=>{const o=jc(e);return e.hedges.map(t=>({from:o(t.from),to:o(t.to),height:t.height+e.level,depth:t.depth}))})],N5=Lc.sides.flatMap(e=>{const o=jc(e);return e.trees.map(t=>({...t,at:o(t.at)}))});function V5(e){const o=new mo;o.name="MP1-patios";const t=new jt,s=new jt,n=new jt,a=new jt,c=new jt,i=new jt,f=new jt,d=new jt;for(const[g,...v]of G5)n.horizontal(g,.012,!0,void 0,v);n.horizontal(R5,.012),t.horizontal(_5,.022);for(const[g,...v]of q5)s.horizontal(g,.022,!0,void 0,v);a.horizontal(Oo.ring,Oo.level),Oo.ring.forEach(([g,v],z)=>{const[S,y]=Oo.ring[(z+1)%Oo.ring.length],b=Oo.level;c.quad([g,0,v],[g,b,v],[S,b,y],[S,0,y]),c.quad([S,0,y],[S,b,y],[g,b,v],[g,0,v])});const p=Oo.wall,m=K1(p,Oo.wallThickness),h=K1(p,-Oo.wallThickness),r=m[2][1]<h[2][1]?m:h;vn(c,p.map((g,v)=>({left:r===m?r[v]:g,right:r===m?g:r[v],base:0,top:Oo.wallHeight})));for(const g of Lc.sides){const v=jc(g),z=g.level;for(const S of g.patios){const y=S.ring.map(v);(S.paving==="stone"?s:t).horizontal(y,z),z>.1&&y.forEach(([b,M],P)=>{const[E,q]=y[(P+1)%y.length];c.quad([b,0,M],[b,z,M],[E,z,q],[E,0,q]),c.quad([E,0,q],[E,z,q],[b,z,M],[b,0,M])})}for(const S of g.lawns)n.horizontal(S.map(v),z-.008);for(const S of g.walls){const y=S.points.map(v),b=S.thickness/2;vn(c,y.map(([M,P],E)=>{const[q,G]=y[Math.max(0,E-1)],[T,A]=y[Math.min(y.length-1,E+1)],I=Math.hypot(T-q,A-G),R=-(A-G)/I*b,W=(T-q)/I*b;return{left:[M-R,P-W],right:[M+R,P+W],base:0,top:S.height}}))}for(const S of g.furniture){const[y,b]=v(S.at),[M,P]=v([S.at[0]+1,S.at[1]]);u(S,y,z,b,Math.atan2(P-b,M-y)+(S.turn??0))}}function u(g,v,z,S,y){const b=Math.cos(y),M=Math.sin(y),P=(G,T)=>[v+b*G-M*T,S+M*G+b*T],E=(G,T,A)=>{const[I,R]=P(G,T);return new a0(I,z+A,R)},q=(G,T,A,I,R,W,D,_=0)=>G.obox(...P(T,A),Math.cos(y+_),Math.sin(y+_),I,R,z+W,z+D);if(g.kind==="table"){q(d,0,0,1.3,.8,.71,.745);for(const T of[-.57,.57])for(const A of[-.33,.33])q(f,T,A,.05,.05,0,.71);[[-.32,-.72,0],[.32,-.72,0],[-.32,.72,Math.PI],[.32,.72,Math.PI]].slice(0,g.chairs).forEach(([T,A,I])=>{const R=Math.cos(I);q(d,T,A,.45,.42,.42,.45);for(const W of[-.21,.21])q(f,T+W,A+.19*R,.035,.035,0,.42),q(f,T+W,A-.2*R,.035,.035,0,.88),q(f,T+W,A,.045,.42,.62,.65);for(const W of[.58,.7,.8])q(d,T,A-.2*R,.4,.022,W,W+.075)})}else if(g.kind==="recliner"){i.seed=.3;const G=[[-.75,1.08],[-.28,.44],[.24,.42],[.72,.28]];for(let T=1;T<G.length;T++){const[A,I]=G[T-1],[R,W]=G[T],D=[E(A,-.24,I),E(A,.24,I),E(R,.24,W),E(R,-.24,W)].map(_=>[_.x,_.y,_.z]);i.quad(D[0],D[1],D[2],D[3]),i.quad(D[3],D[2],D[1],D[0]);for(const _ of[-.26,.26])W0(f,E(A,_,I),E(R,_,W),.014)}for(const T of[-.28,.28])W0(f,E(-.42,T,.01),E(.3,T,.62),.014),W0(f,E(.4,T,.01),E(-.4,T,.62),.014),W0(f,E(-.42,T,.63),E(.32,T,.63),.02)}else if(g.kind==="parasol"){i.seed=g.color==="dark"?0:g.color==="cream"?.7:1;const G=8,T=2.62;q(f,0,0,.42,.42,0,.07),W0(d,E(0,0,.05),E(0,0,T+.06),.021);const A=(R,W)=>Array.from({length:G+1},(D,_)=>{const j=E(Math.cos(_*2*Math.PI/G)*R,Math.sin(_*2*Math.PI/G)*R,W);return[j.x,j.y,j.z]}),I=g.closed?[A(.03,T),A(.1,2.2),A(.14,1.45),A(.07,1.3)]:[A(.03,T),A(1.4,2.12),A(1.4,1.98)];for(let R=1;R<I.length;R++)for(let W=0;W<G;W++){const[D,_,j,C]=[I[R-1][W],I[R-1][W+1],I[R][W+1],I[R][W]];i.quad(D,_,j,C),i.quad(C,j,_,D)}if(!g.closed)for(let R=0;R<G;R++){const[W,D,_]=I[1][R];W0(d,E(0,0,1.95),new a0(W,D-.02,_).lerp(E(0,0,T-.04),.45),.009)}}}const l=It({key:"patio-stone",surface:`${Nr}
PS pilotSurface(vec3 wp,vec2 uv,vec3 wn){
  PS s=newPS();
  float r,h;
  s.albedo=brokenStone(wp.xz,pfwidth(wp.xz),r,h);
  s.rough=r; s.height=h;
  return s;
}`}),w=It({key:"patio-cloth",translucency:!0,surface:`
PS pilotSurface(vec3 wp,vec2 uv,vec3 wn){
  PS s=newPS();
  float weave=vnoise(wp*160.);
  vec3 pale=mix(vec3(.60,.52,.38),vec3(.80,.79,.75),smoothstep(.7,1.,vPSeed));
  s.albedo=mix(vec3(.075,.08,.09),mix(vec3(.24,.24,.24),pale,smoothstep(.3,.7,vPSeed)),smoothstep(0.,.3,vPSeed))*(.92+.1*weave);
  s.trans=.25*smoothstep(.3,.7,vPSeed); s.rough=.9;
  return s;
}`}),x=(g,v,z,S=!0)=>{if(!v.idx.length)return;const y=new Yt(v.build(),z);y.name="MP1-patio-"+g,y.castShadow=S,y.receiveShadow=!0,o.add(y)};return x("tiles",t,e.terracotta,!1),x("stone",s,l,!1),x("lawns",n,e.lawn,!1),x("walls",c,e.painted),x("soil",a,Rc(),!1),x("cloth",i,w),x("frames",f,e.lounger),x("wood",d,e.timber),o}const pc=.026,yi=46,js=yi*pc/2;function U5(e,o){const t=document.createElement("canvas");t.width=1536,t.height=192;const s=t.getContext("2d");s.fillStyle="#151814",s.fillRect(0,0,1536,192),s.fillStyle="#fff4db",s.textAlign="center",s.font="156px serif";const n=new P1(t);n.colorSpace=kc;const a=la(n,new Dt(.95,.94,.89),"W1-letters"),c=[],i=[],f=[];let d=13.21,p=0;for(const r of"CALLE DE MIGUEL"){if(r===" "){d-=.09;continue}s.fillText(r,(p+.5)*116,149,88),o("ironBlack",d-.04,d+.04,.97,.991,1.976,2.15);for(const[l,w]of[[0,1],[1,1],[0,0],[1,0]])c.push(...pe(Lt(d+(.5-l)*.079,.968,2.063+(w-.5)*.167))),i.push((p+l)*116/1536,w);const u=p*4;f.push(u,u+2,u+1,u+2,u+3,u+1),d-=.085,p++}const m=new Fo;m.setAttribute("position",new be(c,3)),m.setAttribute("uv",new be(i,2)),m.setAttribute("aSeed",new be(new Array(c.length/3).fill(0),1)),m.setIndex(f),m.computeVertexNormals(),a.side=No;const h=new Yt(m,a);h.name="W1-sign",h.receiveShadow=!0,e.add(h)}function H5(e,o,t,s){const n=t("ironBlack"),a=t("ironGreen");function c(d,p,m,h){const r=h/2;o("lanternPane",d-r*.82,d+r*.82,p-r*.82,p+r*.82,m,m+h*1.32);for(const l of[-1,1])for(const w of[-1,1]){const x=Lt(d+l*r*.78,p+w*r*.78,m),g=Lt(d+l*r,p+w*r,m+h*1.35);W0(n,x,g,.01),W0(n,g,Lt(d,p,m+h*1.87),.018)}o("ironBlack",d-r*.86,d+r*.86,p-r*.86,p+r*.86,m-.014,m+.014),o("ironBlack",d-r*1.15,d+r*1.15,p-r*1.15,p+r*1.15,m+h*1.31,m+h*1.36);const u=(l,w,x)=>pe(Lt(d+(l===0||l===3?-w:w),p+(l<2?-w:w),m+h*x));for(let l=0;l<4;l++){const w=(l+1)%4;n.quad(u(w,r*1.15,1.36),u(l,r*1.15,1.36),u(l,.018,1.86),u(w,.018,1.86))}W0(n,Lt(d,p,m+h*1.72),Lt(d,p,m+h*2.07),.035,.012)}function i(d,p,m,h,r){const u=d-m/2,l=d+m/2;o("painted",u-.055,l+.055,p-.19,p+.08,h-.19,h),o("terracotta",u-.05,l+.05,p-.205,p+.12,h,h+.032),o("painted",u-.07,l+.07,p-.18,p+.08,r,r+.085),o("painted",u-.105,l+.105,p-.21,p+.04,r+.085,r+.14);const w=Math.round(m/.109);for(let x=0;x<=w;x++){const g=u+x*m/w;o("ironGreen",g-.009,g+.009,p-.169,p-.15,h+.03,r)}for(const x of[h+.08,h+.48,h+.56,r-.55,r-.47,r-.04]){o("ironGreen",u-.012,l+.012,p-.178,p-.153,x,x+.021);for(const g of[u,l])o("ironGreen",g-.011,g+.011,p-.16,p+.06,x,x+.021)}}s.forEach(({s:d,face:p,width:m,sill:h,head:r},u)=>{if(u)for(const w of[-1,1]){const x=d+w*m*.25;o("timberBench",x-m*.245,x+m*.245,p+.077,p+.122,h,r);for(const g of[-1,1]){const v=x+g*(m*.25-.032);o("timberDark",v-.029,v+.029,p+.047,p+.079,h,r)}for(let g=h+.09;g<r-.05;g+=.055)o("timberDark",x-m*.25+.061,x+m*.25-.061,p+.064,p+.08,g,g+.043)}if(!u){o("timberBench",d-.405,d+.405,p+.092,p+.122,h,r),o("timber",d-.322,d+.322,p+.07,p+.092,h+.092,r-.1),o("timberBench",d-.295,d+.295,p+.062,p+.07,h+.123,r-.128);for(const x of[-1,1]){const g=d+x*.37;o("timberDark",g-.036,g+.036,p+.035,p+.1,h,r)}for(let x=0;x<48;x++){const g=d-.48+x*.02;o("painted",g,g+.02,p-.064,p+.014,h-.15-.045*Math.sin(Math.PI*(x%12)/12),h)}o("terracotta",d-.5,d+.5,p-.052,p+.119,h-.044,h+.011);for(const x of[-1,1]){const g=d+x*(m/2+.055);o("painted",g-.055,g+.055,p-.047,p+.02,h-.14,r+.043)}const w=[[d-js,r]];for(let x=0;x<yi;x++){const g=x*pc-js,v=d+((x+1)*pc-js),z=2.59+.122*Math.cos(5.1*g);w.push([d+g,z],[v,z]),o("painted",d+g,v,.804,1.32,z-.006,z+.065),o("coping",d+g,v,.846,.99,z-.043,z-.005)}w.push([d+js,r]),fc(t("stucco"),sn,.985,1.26,w);return}o("stucco",d-m/2,d+m/2,p,p+.047,h,h+.49),o("stucco",d-m/2,d+m/2,p,p+.047,r-.23,r),o("terracotta",d-m/2,d+m/2,p-.02,p+.06,h+.49,h+.515),o("stucco",d-m/2-.035,d+m/2+.035,p-.148,p+.005,0,h-.19),o("painted",d-m/2-.05,d+m/2+.05,p-.175,p-.14,0,.756),i(d,p,m,h,r),o("timberDark",d-.48,d+.48,p-.011,p+.025,4.18,5.54),i(d,p,.96,4.18,5.54);const l=d+.99;o("ironBlack",l-.05,l+.05,p-.045,p+.02,2.42,2.86),W0(n,Lt(l,p,2.56),Lt(l,p-.45,2.56),.017);for(let w=0;w<22;w++){const x=g=>Lt(l,p-.22+.17*Math.cos(g),2.44+.12*Math.sin(g));W0(n,x(w*.237),x((w+1)*.237),.008)}for(const w of[.093,.303]){const x=g=>Lt(l,p-w+.072*Math.cos(g)*(1-g/10),2.485+.067*Math.sin(g)*(1-g/10));for(let g=0;g<20;g++)W0(n,x(.3*g),x(.3*(g+1)),.006)}c(l,p-.44,2.565,.225)}),U5(e,o);for(const[d,p,m]of[[15.42,19.72,1.13],[19.72,25.65,.97]]){o("painted",d,p,m-.032,m,3.52,3.6),o("stucco",d,p,m-.12,1.93,6.23,6.36),o("coping",d,p,m-.19,m-.12,6.29,6.36);const h=Math.ceil((p-d)/.166);for(let r=0;r<h;r++){const u=d+(r+.5)*(p-d)/h;W0(t("roof"),Lt(u,m-.2,6.39),Lt(u,1.95,6.54),.083,.071,10)}}W0(t("painted"),Lt(19.63,1.046,.59),Lt(19.63,1.046,6.28),.044);for(const d of[.84,3.48,5.92])o("ironGreen",19.6,19.66,1.05,1.15,d,d+.029),W0(a,Lt(19.63,1.046,d),Lt(19.63,1.046,d+.029),.05,.05,10);for(let d=0;d<30;d++){const p=-1.93+d*.031,m=2.02+.14*Math.sin(d*Math.PI/30);o("stucco",8.84,9.16,p,p+.031,1.97,m),o("painted",8.8,9.2,p,p+.031,m-.01,m+.042)}o("painted",9.15,9.39,-1.66,-1.3,1.27,1.73),o("ironGreen",9.16,9.395,-1.665,-1.295,1.73,1.86),o("ironBlack",9.395,9.4,-1.625,-1.335,1.738,1.811),o("ironGreen",9.16,9.44,-1.68,-1.28,1.856,1.89),W0(a,Lt(9.58,-1.88,1.05),Lt(9.58,-1.88,3.58),.057,.034,10),W0(a,Lt(9.58,-1.88,1.05),Lt(9.58,-1.88,1.37),.14,.07,10),c(9.58,-1.88,3.57,.29);for(let d=0;d<=30;d++){const p=-.905+d*.0314;o("steel",10.046,10.152,p,p+.006,.577,.581)}for(let d=0;d<3;d++)for(let p=0;p<2;p++)o("ironBlack",10.11+d*.06,10.14+d*.06,-1.26+.11*p,-1.17+.11*p,.578,.581);function f(d,p,m,h,r,u){const l=(g,v)=>pe(Lt(g,v,En(g)+u)),w=[l(p,h),l(p,r),l(m,r),l(m,h)];t(d).quad(w[0],w[1],w[2],w[3]);const x=u<=.005?u+.001:u-.0049;for(let g=0;g<4;g++){const v=w[g],z=w[(g+1)%4];t(d).quad([v[0],v[1]-x,v[2]],[z[0],z[1]-x,z[2]],z,v)}}f("ironBlack",8.51,8.89,-.514,-.124,.003),f("pot",8.52,8.88,-.503,-.137,.005);for(let d=0;d<19;d++)f("terracotta",8.535+.018*d,8.539+.018*d,-.49,-.15,.006);f("ironBlack",8.69,8.71,-.33,-.31,.008);for(const[d,p,m,h]of[[13.35,.36,.41,.41],[28.24,.36,.308,.51],[28.6,.36,.308,.51],[29.14,.36,.19,.36]]){const r=p-h/2,u=p+h/2,l=d-m/2,w=d+m/2;if(f("ironBlack",l,w,r,u,.003),f(d<15?"coping":"ironGreen",l+.012,w-.012,r+.012,u-.012,.005),d>15){for(let x=r+.025;x<u-.018;x+=.016)f("ironBlack",l+.018,w-.018,x,x+.005,.0065);if(d<29)for(let x=l+.025;x<w-.018;x+=.022)f("ironBlack",x,x+.004,r+.018,u-.018,.0075);for(const x of[-.019,.019])f("ironBlack",d-.01,d+.01,p+x-.015,p+x+.015,.009)}else f("ironBlack",d-.013,d+.013,p-.011,p+.011,.007)}}const zr=[{s:14.25,face:.99,width:.84,sill:1.42,head:2.46},{s:17.48,face:1.13,width:1.33,sill:1.13,head:2.86},{s:22.83,face:.97,width:1.18,sill:1.13,head:2.86}];function O5(e,o){const t=new mo;t.name="W1";const s=new Map;function n(u){return s.has(u)||s.set(u,new jt),s.get(u)}const a=(u,l,w)=>{const[x,g]=u===wa?Tc(l):ne(u,l);return[x,w,g]},c=(u,l,w,x,g,v,z)=>{if(u==="coping"){ro(n(u),[a(l,x,z),a(l,g,z),a(w,g,z),a(w,x,z)],z-v);return}const[S,y]=ne((l+w)/2,(x+g)/2);v>0&&n(u).quad(a(l,x,v),a(w,x,v),a(w,g,v),a(l,g,v)),n(u).obox(S,y,sn.ax,sn.az,w-l,g-x,v,z)};function i(u,l,w,x=!0){const g=new Yt(l.build(),w);g.name=u,g.receiveShadow=!0,g.castShadow=x,t.add(g)}const f=new jt;for(let u=1;u<Ln.length;u++){const[l,w]=Ln[u-1],[x,g]=Ln[u],v=u===4?1.12:1.03;f.quad(a(l,-v,w),a(l,v,w),a(x,v,g),a(x,-v,g));for(const z of[-1,1]){if(z<0&&l===10.1)continue;const S=v*z,y=[a(l,S,0),a(x,S,0),a(x,S,g),a(l,S,w)];z<0&&y.reverse(),n("stucco").quad(y[0],y[1],y[2],y[3])}}const d=n("stucco");f.quad(a(10.1,-1.5,.57),a(10.1,-1.03,.57),a(11.5,-1.03,.57),a(11.5,-1.5,.57)),d.quad(a(11.5,-1.5,0),a(10.1,-1.5,0),a(10.1,-1.5,.57),a(11.5,-1.5,.57));function p(u,l,w,x){d.quad(a(u,l,0),a(u,w,0),a(u,w,x),a(u,l,x))}p(2,-1.03,1.03,.85),p(11.5,-1.12,-1.5,.57),p(11.5,1.03,1.12,.57),i("W1-paving",f,o,!1),c("stucco",6.4,10.09,1,1.1,0,.98),c("lawn",6.4,9.99,1.1,2.22,0,.938),c("painted",9.99,10.09,1.1,2.22,0,.98),c("stucco",6.4,9.12,-2.38,-1.01,0,1.05),c("stucco",9.12,10.1,-1.11,-1.01,0,1.055),c("stucco",10,10.1,-2.38,-1.11,0,1.055),c("lawn",9.12,10,-2.38,-1.11,0,1.018),c("coping",9.4,9.76,-2.06,-1.7,1.014,1.054),c("stucco",6.4,9.12,-2.38,-1.01,1.05,1.38),c("soil",6.46,9.04,-2.32,-1.09,1.38,1.391),c("stucco",8.84,9.16,-1.93,-1.01,1.38,1.98),c("stucco",9.12,9.16,-1.93,-1.11,1.017,1.38);for(const u of[-1,1]){const l=u<0?-1.08:.99,w=l+.09,x=n("painted"),g=En(2)+.023,v=En(6.4)+.023;x.quad(a(2,l,g),a(2,w,g),a(6.4,w,v),a(6.4,l,v));for(const[z,S,y]of[[2,6.4,w],[6.4,2,l]])x.quad(a(z,y,0),a(S,y,0),a(S,y,En(S)+.023),a(z,y,En(z)+.023));x.quad(a(2,l,0),a(2,w,0),a(2,w,g),a(2,l,g)),x.quad(a(6.4,w,0),a(6.4,l,0),a(6.4,l,v),a(6.4,w,v))}c("ironBlack",10.045,10.155,-.91,.045,.565,.578),c("terracotta",10.102,10.29,-1.28,-1.04,.53,.578),c("stucco",11.5,13.5,-2.11,-1.89,0,2.3),c("stucco",11.5,11.7,-3.12,-2.11,0,2.3);const m=(u,l,w,x)=>({left:ne(u,l),right:ne(u,w),base:0,top:x});vn(n("painted"),[m(11.5,-.99,-.91,.707),m(24.95,-.99,-.91,.707),m(25.78,-.878,-.758,.8)]),vn(n("soil"),[m(11.5,-1.9,-.94,.69),m(24.95,-1.9,-.94,.69),m(25.78,-1.9,-.82,.69),m(29.65,-1.9,-.82,.69)]),c("painted",11.49,11.6,-1.89,-.99,0,.707),c("coping",11.46,11.76,-3.15,-1.855,2.3,2.35),c("coping",11.76,13.5,-2.14,-1.855,2.3,2.35),c("coping",11.49,11.75,.96,3.31,2.49,2.535),c("coping",11.75,13.652,.96,1.29,2.49,2.535),c("coping",14.848,15.42,.96,1.29,2.49,2.535);function h(u,l,w,x){const{s:g,face:v,width:z,sill:S,head:y}=zr[u],b=g-z/2,M=g+z/2,P=u===0?1.26:1.91;u===0?fc(n("stucco"),sn,v,P,[[l,0],[w,0],[w,x],[g+js,x],[g+js,y],[M,y],[M,S],[b,S],[b,y],[g-js,y],[g-js,x],[l,x]]):fc(n("stucco"),sn,v,P,[[l,0],[w,0],[w,x],[l,x]],[[[b,S],[M,S],[M,y],[b,y]]]),c("timberDark",b,M,v+.12,v+.18,S,y),u&&c("painted",l,w,v-.05,v,0,.81)}h(0,11.52,15.42,2.49),h(1,15.42,19.72,6.26),h(2,19.72,25.65,6.26),c("stucco",11.52,11.72,1.26,3.28,0,2.49);const r=new Yt(new Io(.48,1.05,Cs.soil,20),e.soilMound);r.name="W1-Musa-bed",r.position.set(Cs.x,Cs.soil/2,Cs.z),r.receiveShadow=!0,t.add(r),H5(t,c,n,zr),t.userData.dispose=()=>{t.removeFromParent(),t.traverse(u=>{var l;u instanceof Yt&&(u.geometry.dispose(),(u.name.startsWith("banana-")||u.name==="W1-sign")&&((l=u.material.map)==null||l.dispose(),u.material.dispose()))})};for(const[u,l]of s)i("W1-"+u,l,e[u]);return t}const Xs=.051;function $5(e){const o=new mo;o.name="Eva-steps",o.position.set(Go.ox,0,Go.oz),o.rotation.y=Math.atan2(-Go.az,Go.ax);const t=new jt,s=new jt,[n,a]=ae.across;ae.risers.forEach((f,d)=>{const p=ae.risers[d+1]??ae.end,m=.5*(d+1)/ae.risers.length,h=m-Xs;t.box(f,0,n,p,h,a),s.box(f,h,n,f+Xs,m,a),s.quad([f+Xs,h,n],[f+Xs,m,n],[p,m,n],[p,h,n]),s.quad([p,h,a],[p,m,a],[f+Xs,m,a],[f+Xs,h,a]),s.quad([p,h,n],[p,m,n],[p,m,a],[p,h,a])});function c(f,d,p){const m=(l,w)=>t.vertex([l,w,f],[0,0,p],l,w),h=m(0,0),r=m(d,0),u=m(d,.5*d/ae.end);t.tri(h,p>0?r:u,p>0?u:r)}c(-.64,ae.end,-1),c(n,ae.risers[0],1);for(const[f,d]of[[-1.05,-.64],[a,1.05]])t.quad([ae.end,0,f],[ae.end,0,d],[ae.end,.5,d],[ae.end,.5,f]);const i=It({key:"eva-stone",surface:`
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
}`});for(const f of[new Yt(t.build(),e.painted),new Yt(s.build(),i)])f.name=f.material===i?"Eva-stone":"Eva-risers",f.castShadow=f.receiveShadow=!0,o.add(f);return o}const ua=tc.regions.filter(e=>e.kind==="lawn").map(e=>e.ring),Y5="elena-south-lawn-west-wall",Zs=(e,o)=>Jt(e,[o[0]-e[0],o[1]-e[1]]),Z1=(e,o)=>Math.hypot(o[0]-e[0],o[1]-e[1]);function Is(e){return(o,t,s,n,a,c,i)=>{const[f,d]=n0(e,(t+s)/2,(n+a)/2);o.obox(f,d,e.ax,e.az,Math.abs(s-t),Math.abs(a-n),c,i)}}function $a(e,o,t,s){for(let n=1;n<o.length;n++){const a=o[n-1],c=o[n];Is(Zs(a,c))(e,-.012,Z1(a,c)+.012,-t/2,t/2,0,s)}}function Ya(e,o,t,s,n=!1,a=!1,c){const i=t/2,f=Math.min(.02,i*.68),d=o.map(([r,u])=>new We(r,u)),p=[],m=(r,u,l=0)=>{const w=[];c!==void 0&&(l=Math.max(l,c-s));const x=(g,v,z,S)=>w.push(e.vertex([r.x-u.y*g,v>0?v+l:0,r.y+u.x*g],[-u.y*z,S,u.x*z],g,v));x(-i,0,-1,0);for(const g of[-1,1])for(let v=0;v<=5;v++){const z=(g<0?v:5-v)*Math.PI/10;x(g*(i-f+f*Math.cos(z)),s-f+f*Math.sin(z),g*Math.cos(z),Math.sin(z))}x(i,0,1,0),p.push(w)},h=d.length;d.forEach((r,u)=>{const l=r.clone().sub(d[(u+h-1)%h]).normalize(),w=d[(u+1)%h].clone().sub(r).normalize();if(!n&&(u===0||u===h-1)){if(m(r,u===0?w:l,a&&u===0?Qt:0),a&&u===0){const S=Pt(Ht,r.x,r.y)[0],y=w.x*Ht.ax+w.y*Ht.az;m(r.clone().addScaledVector(w,(ao-S)/y),w,Qt)}return}const x=Math.atan2(l.cross(w),l.dot(w));if(Math.abs(x)<.001){m(r,w);return}const g=i+.006,v=r.clone().addScaledVector(l,-g*Math.tan(Math.abs(x)/2)),z=v.clone().addScaledVector(new We(-l.y,l.x),Math.sign(x)*g);for(let S=0;S<=10;S++){const y=x*S/10,b=v.clone().rotateAround(z,y),M=a&&u===1?Qt*Pt(Ht,b.x,b.y)[0]/ao:0;m(b,new We(Math.cos(l.angle()+y),Math.sin(l.angle()+y)),M)}}),n&&p.push(p[0]);for(let r=1;r<p.length;r++){const u=p[r-1],l=p[r];for(let w=1;w<u.length;w++)e.tri(u[w-1],u[w],l[w]),e.tri(u[w-1],l[w],l[w-1])}if(!n)for(const r of[p[0].slice().reverse(),p[p.length-1]]){const u=r.map(x=>e.pos.slice(x*3,x*3+3)),l=new a0().subVectors(new a0(...u[1]),new a0(...u[0])).cross(new a0().subVectors(new a0(...u[u.length-1]),new a0(...u[0]))).normalize(),w=u.map(x=>e.vertex(x,[l.x,l.y,l.z],0,x[1]));for(let x=2;x<w.length;x++)e.tri(w[0],w[x-1],w[x])}}function X5(e){const{s:o,o:t}=Ws.lamp,s=(a,c)=>n0(Be,o+a,t+c),n=(a,c,i=16,f=[0,0])=>{const d=c.map(([m,h])=>Array.from({length:i},(r,u)=>{const l=.081+(m-2.802)*.045/.333,w=(u+.5)*2*Math.PI/i,x=i===4?Math.SQRT2:1,[g,v]=s(h*x*Math.cos(w)+f[0]*l,h*x*Math.sin(w)+f[1]*l);return[g,m,v]})),p=(m,h)=>a.horizontal(d[m].map(([r,,u])=>[r,u]),c[m][0],h);p(0,!1);for(let m=1;m<d.length;m++)for(let h=0;h<i;h++){const r=(h+1)%i;a.quad(d[m-1][h],d[m][h],d[m][r],d[m-1][r])}p(d.length-1,!0)};n(e.ironG,[[.09,.081],[.149,.081],[.158,.074],[.165,.069],[.234,.064],[.25,.072],[.267,.072],[.282,.054],[.421,.047],[.435,.053],[.457,.053],[.473,.037],[2.58,.033],[2.59,.039],[2.61,.039],[2.618,.032],[2.67,.034],[2.69,.055],[2.715,.058],[2.727,.047],[2.741,.05],[2.768,.086]]),n(e.ironB,[[2.765,.072],[2.777,.098],[2.796,.098],[2.803,.089]],4),n(e.glass,[[2.802,.081],[3.135,.126]],4);for(const a of[-1,1])for(const c of[-1,1])n(e.ironB,[[2.797,.008],[3.14,.009]],4,[a,c]);n(e.ironB,[[3.134,.144],[3.147,.15],[3.159,.15],[3.17,.136],[3.183,.117],[3.26,.035],[3.272,.027]],4),n(e.ironB,[[3.269,.025],[3.286,.025],[3.293,.013],[3.305,.021],[3.323,.016],[3.345,.003]],12)}function Z5(e,o,t,s,n){const a=new jt;for(const w0 of ua)a.horizontal(w0,.098);const c=new Yt(a.build(),o.lawn);c.name="elena-junction-lawns",c.receiveShadow=!0,t.add(c);const i=new jt;for(const w0 of tc.borders){const nt=w0.id==="cervantes-elena-lawn-1-curb",lt=nt?[ua[0][3],...w0.points]:w0.points;Ya(i,lt,.106,.145,!1,nt)}const f=tc.regions.find(w0=>w0.id==="cervantes-lawn-door-path");e.terra.horizontal(f.ring,.006);for(const w0 of un.planters)Ya(i,w0.ring,w0.wall,w0.height,!0);const d=Jt(Re.origin,Re.along),p=Re.steps[0],[m,h]=Pt(Ht,...n0(d,p.width/2+.07,p.back)),r=.235,u=(Re.bed.height-r)*ao/Qt;Ya(i,[[5.02,.85],[u,.85],[m,.85],[m,h]].map(([w0,nt])=>n0(Ht,w0,nt)),.14,r,!1,!0,Re.bed.height);const w=new Yt(i.build(),o.lawnLime);w.name="elena-lawn-lime",w.receiveShadow=w.castShadow=!0,t.add(w);const x=(w0,nt,lt,E0,b0)=>{const ht=Is(w0),X0=nt-lt/2,_0=nt+lt/2,J0=Math.sign(b0);for(let L0=0;L0<10;L0++){const U=X0+lt*L0/10;ht(e.timberDark,U,U+lt/10-.004,b0,b0+J0*.033,.07,E0)}for(const L0 of[X0-.09,_0])ht(e.painted,L0,L0+.09,b0,b0+J0*.085,0,E0+.12);ht(e.painted,X0-.1,_0+.1,b0,b0+J0*.12,E0,E0+.12),ht(e.terra,X0-.04,_0+.04,b0,b0+J0*.2,0,.1),ht(e.ironB,_0-.17,_0-.08,b0+J0*.03,b0+J0*.094,1,1.046)};for(const w0 of J1.walls.filter(nt=>nt.id.startsWith("elena-south-")))for(let nt=1;nt<w0.points.length;nt++){const lt=w0.points[nt-1],E0=w0.points[nt],b0=Zs(lt,E0),ht=Z1(lt,E0),X0=w0.thickness/2,_0=Is(b0),J0=w0.id==="elena-south-mouth-patio-wall"&&nt===1,L0=J0?.765:0,U=J0?.142:0;if(J0&&_0(e.painted,0,ht,-X0,X0,0,U),_0(e.painted,L0,ht,-X0,X0,U,w0.height),_0(e.painted,L0-.025,ht+.025,-X0-.03,X0+.03,w0.height,w0.height+.065),J0){const Y=X0+.03;e.painted.horizontal([n0(b0,L0-.025,-Y),n0(b0,ht+.025,-Y),n0(b0,ht+.025,Y),n0(b0,L0-.025,Y)],w0.height,!1)}for(const Y of w0.doors){const[Z]=Pt(b0,Y.at[0],Y.at[1]);Z>0&&Z<ht&&x(b0,Z,Y.width,Y.height,-X0)}for(const Y of Ws.climbers.filter(Z=>Z.wall===w0.id&&Z.segment===nt-1)){const Z=Y.side==="west"?1:-1;n.push({p:n0(b0,Y.from,Z*X0),q:n0(b0,Y.to,Z*X0),n:[Z*b0.cx,Z*b0.cz],top:Y.height+.24,base:Y.height*.46})}if(w0.id===Y5&&nt===1){const Y=Ws.sign;[...Y.plaques].reverse().forEach((Z,t0)=>{const[m0,X]=n0(b0,Y.from+Y.plaqueWidth/2+t0*(Y.plaqueWidth+Y.gap),-X0);s.push({x:m0,z:X,y:Y.y,nx:-b0.cx,nz:-b0.cz,text:Z,w:Y.plaqueWidth,h:Y.plaqueHeight,darkTiles:!0})})}}for(const w0 of Ws.facade){const nt=Is(Zs(w0.face[0],w0.face[1]));for(const lt of w0.boxes)nt(e.painted,lt.along[0],lt.along[1],-lt.out[1],-lt.out[0],lt.y[0],lt.y[1])}const g=un.planters.find(w0=>w0.id==="elena-south-east-bed-mouth");e.coir.horizontal(g.ring,.108),X5(e);const{wall:v,pergola:z,steps:S}=ls,[y,b]=v.points,M=Zs(y,b);$a(e.painted,v.points,v.thickness,v.height),$a(e.painted,v.points,v.thickness+.05,.14),x(M,v.door.along,v.door.width,v.door.height,v.thickness/2);const[P,E]=z.points,q=Zs(P,E),G=Z1(P,E),T=Is(q),A=z.depth/2,I=z.width/2;for(const w0 of[0,G])T(e.ironG,w0-I/2,w0+I/2,-.05,.05,0,z.height),T(e.ironG,w0-I,w0+I,-.08,.08,0,.18),T(e.painted,w0-I,w0+I,-A,A,z.height-.1,z.height+.04);const R=new Rs;R.moveTo(-.1,0),R.quadraticCurveTo(G/2,.36,G+.1,0),R.lineTo(G+.1,.13),R.quadraticCurveTo(G/2,.49,-.1,.13),R.closePath();const W=new Ks(R,{depth:.094,bevelEnabled:!1,curveSegments:24});W.rotateY(-Math.atan2(q.az,q.ax));for(const w0 of[-A,0,A-.094]){const nt=new Yt(W,o.painted),[lt,E0]=n0(q,0,w0);nt.position.set(lt,z.height,E0),nt.castShadow=nt.receiveShadow=!0,t.add(nt)}for(let w0=0;w0<=12;w0++){const nt=w0/12,lt=z.height+.105+.18*(1-(2*nt-1)**2);T(e.timberDark,nt*G-.022,nt*G+.022,-A-.06,A+.06,lt,lt+.05)}const D=In.planter,_=mc;$a(e.painted,[..._,_[0]],D.wall,D.height),e.coir.horizontal(_,D.height-.025);const j=Is(I1);j(e.painted,0,S.risers[0],-.41,.41,-.04,.005),S.risers.forEach((w0,nt)=>{const lt=S.risers[nt+1]??S.end,E0=xs*(nt+1)/S.count;j(e.painted,w0,lt,-.41,.41,0,E0),j(e.terra,w0+.065,lt,-.39,.39,E0,E0+.004)});const C=Is(Go),F=ds.gatewayAlong,O=ds.opening/2,V=.51+ds.height;for(const w0 of[-1,1]){C(e.painted,F-.15,F+.15,w0*O,w0*(O+ds.pierWidth),0,V);for(let nt=0;nt<=9;nt++){const lt=F-.95+nt*.09;C(e.ironG,lt-.01,lt+.01,w0*.816,w0*.842,.54,V-.08)}for(const nt of[.54,.73,1.52,V-.3,V-.1])C(e.ironG,F-.97,F-.12,w0*.807,w0*.85,nt,nt+.03)}C(e.painted,F-.15,F+.15,-O-ds.pierWidth,O+ds.pierWidth,V,V+ds.headHeight),C(e.painted,F-.2,F+.2,-O-.33,O+.33,V+ds.headHeight,V+ds.headHeight+.07);const N=In.gateway,[H,Q]=N.points,h0=Zs(H,Q),x0=Is(h0),p0=Zs(In.lane.from,In.lane.to),q0=-Pt(p0,...H)[1]/(h0.ax*p0.cx+h0.az*p0.cz),[j0,B0]=N.opening.map(w0=>q0+w0),ct=N.pier;x0(e.painted,0,j0,-.125,.125,0,N.height),x0(e.painted,B0,Z1(H,Q),-.125,.125,0,N.height);for(const w0 of[j0-ct.width,B0])x0(e.painted,w0,w0+ct.width,-.37/2,ct.depth/2,0,ct.height);x0(e.painted,j0,B0,-.125,.125,N.height,ct.height),x0(e.painted,j0-.46,B0+.46,-.23,.23,ct.height,ct.height+.1);for(let w0=0;w0<14;w0++)x0(e.ironB,B0-.042,B0,.11+w0*.106,.126+w0*.106,.05,1.95);for(const w0 of[.05,.88,1.92])x0(e.ironB,B0-.046,B0,.11,1.51,w0,w0+.04)}const mc=[...In.planter.ring,...ls.cap.ring.slice(1,-1).reverse()];function K5(e){const o=Ct+.3,t=Ct+S1+.12,s=mn/2+.04;for(const{side:n,bays:a}of $n){const c=(i,f,d,p,m,h,r)=>{const[u,l]=n0(St,(f+d)/2,n*(p+m)/2);i.obox(u,l,St.ax,St.az,d-f,m-p,h,r),h>0&&i.horizontal(xe(St,f,d,n*p,n*m),h,!1)};for(const i of a)c(e.stucco,i-s-.005,i+s+.005,o-.005,t+.005,Ms-.005,5.8),c(e.stucco,i-s-.005,i+s+.005,t-.06,t+.005,0,Ms);c(e.stucco,.003,1.02,o-.005,Ct+1.005,Ms-.005,5.76),c(e.painted,-.32,.035,Ct-.115,o+.018,0,.74),c(e.painted,-.33,.048,Ct-.126,o+.028,.74,.776)}}class Po{constructor(o,t,s=!0){it(this,"mats",[]);it(this,"cols",[]);this.geo=o,this.mat=t,this.cast=s}add(o,t){this.mats.push(o.clone()),this.cols.push(t.clone())}build(o){if(!this.mats.length)return null;const t=new zc(this.geo,this.mat,this.mats.length);for(let s=0;s<this.mats.length;s++)t.setMatrixAt(s,this.mats[s]),t.setColorAt(s,this.cols[s]);return t.instanceMatrix.needsUpdate=!0,t.instanceColor&&(t.instanceColor.needsUpdate=!0),t.castShadow=this.cast,t.receiveShadow=!0,t.name=o,t.computeBoundingSphere(),t}}function N1(e=.42){const o=[[0,0],[e*.45,.25],[e*.5,.5],[e*.32,.78],[0,1],[-e*.32,.78],[-e*.5,.5],[-e*.45,.25]],t=[],s=[],n=[];for(const[i,f]of o)t.push(i,f,-Math.abs(i)*.35),s.push(i/e+.5,f),n.push(0,0,1);const a=[];for(let i=1;i<o.length-1;i++)a.push(0,i,i+1);const c=new Fo;return c.setAttribute("position",new be(t,3)),c.setAttribute("normal",new be(n,3)),c.setAttribute("uv",new be(s,2)),c.setIndex(a),c.computeVertexNormals(),c}function Xa(e=.16,o=.5){const t=[[0,0],[e*.5,.12],[e*.48,.45],[e*.28,.78],[0,1],[-e*.28,.78],[-e*.48,.45],[-e*.5,.12]],s=[],n=[];for(const[i,f]of t)s.push(i,f,-Math.abs(i)*o-f*f*.12),n.push(i/e+.5,f);const a=[];for(let i=1;i<t.length-1;i++)a.push(0,i,i+1);const c=new Fo;return c.setAttribute("position",new be(s,3)),c.setAttribute("uv",new be(n,2)),c.setIndex(a),c.computeVertexNormals(),c}function Za(e=3){const o=[],t=[],s=[];for(let a=0;a<e;a++){const c=a/e*Math.PI*2,i=o.length/3,f=[[0,0,0]];for(let d=0;d<=6;d++){const p=(d/6-.5)*1.6,m=1-Math.abs(p)*.3,h=c+p*.55;f.push([Math.cos(h)*m,Math.sin(h)*m,.25+Math.abs(p)*.1])}for(const d of f)o.push(d[0],d[2],d[1]),t.push(.5+d[0]*.5,.5+d[1]*.5);for(let d=1;d<f.length-1;d++)s.push(i,i+d,i+d+1)}const n=new Fo;return n.setAttribute("position",new be(o,3)),n.setAttribute("uv",new be(t,2)),n.setIndex(s),n.computeVertexNormals(),n}function J5(e=22,o=.75){const t=[],s=[],n=[],c=t.length/3;t.push(-.012,0,0,.012,0,0,.008,.55,0,-.008,.55,0),s.push(.45,0,.55,0,.55,.3,.45,.3),n.push(c,c+1,c+2,c,c+2,c+3);for(let f=0;f<e;f++){const d=(f/(e-1)-.5)*Math.PI*1.25,p=Math.sin(d),m=Math.cos(d),h=o*(.94+.06*Math.cos(8.4*f)),r=t.length/3,u=w=>-w*w*(.14+.04*Math.sin(4*f))*(.6+Math.abs(d)),l=4;for(let w=0;w<=l;w++){const x=w/l,g=x*h,v=[.003,.021,.018,.014,.004][w],z=p*g,S=.55+m*g,y=u(x)+Math.abs(p)*.05*x;t.push(z-m*v,S+p*v,y,z,S,y+v*.52,z+m*v,S-p*v,y-v*.15),s.push(0,x,.5,x,1,x)}for(let w=0;w<l;w++)for(let x=0;x<2;x++){const g=r+w*3+x;n.push(g,g+1,g+4,g,g+4,g+3)}}const i=new Fo;return i.setAttribute("position",new be(t,3)),i.setAttribute("uv",new be(s,2)),i.setIndex(n),i.computeVertexNormals(),i}function Q5(e=2.6,o=34){const t=[],s=[],n=[],a=d=>new a0(0,e*(.42*Math.sin(d*Math.PI*.62)-.3*d*d),-d*e),c=d=>a(Math.min(1,d+.01)).sub(a(Math.max(0,d-.01))).normalize();{const p=t.length/3;for(let m=0;m<=14;m++){const h=m/14,r=a(h),u=.035*(1-h*.8);t.push(r.x-u,r.y+.01,r.z,r.x+u,r.y+.01,r.z),s.push(.45,h,.55,h)}for(let m=0;m<14;m++){const h=p+m*2;n.push(h,h+1,h+3,h,h+3,h+2)}}const i=new a0(0,1,0);for(let d=0;d<o;d++){const p=.1+d/o*.88,m=a(p),h=c(p);for(const r of[-1,1]){const u=(.7*Math.sin(Math.min(1,p*1.05+.08)*Math.PI)+.14)*(.9+.2*((d*7+(r>0?3:0))%5)/5),l=new a0(r*.78,.3-p*.35,0).addScaledVector(h,.5).normalize(),w=t.length/3,x=3;for(let g=0;g<=x;g++){const v=g/x,z=m.clone().addScaledVector(l,u*v).addScaledVector(i,-.22*u*v*v),S=.042*(1-v*.75);t.push(z.x-h.x*S,z.y-h.y*S,z.z-h.z*S,z.x+h.x*S,z.y+h.y*S+.004,z.z+h.z*S),s.push(0,v,1,v)}for(let g=0;g<x;g++){const v=w+g*2;n.push(v,v+1,v+3,v,v+3,v+2)}}}const f=new Fo;return f.setAttribute("position",new be(t,3)),f.setAttribute("uv",new be(s,2)),f.setIndex(n),f.computeVertexNormals(),f}function th(){const e=[],o=[],t=[],s=c=>new a0(.03*Math.sin(c*5),.1*c-.3*c*c,-.5*c),n=new a0(0,1,0);for(let c=0;c<6;c++){const i=c===5?.12:c%2?1:-1,f=s(.12+c*.176),d=new a0(i*.85,.12,c===5?-1:-.55).normalize(),p=.3-.012*c,m=new a0().crossVectors(d,n).normalize();for(let h=0;h<6;h++){const r=(h+1)/6,u=f.clone().addScaledVector(d,p*r).addScaledVector(n,-.17*r*r),l=.098*(1-.45*Math.abs(r-.45));for(const w of[-1,1]){const x=m.clone().multiplyScalar(w).addScaledVector(d,.35).addScaledVector(n,-.22).normalize(),g=d.clone().multiplyScalar(l*.24),v=e.length/3,z=u.clone().addScaledVector(x,l*.5),S=u.clone().addScaledVector(x,l);for(const y of[u,z.clone().add(g),S,z.clone().sub(g)])e.push(y.x,y.y,y.z);o.push(.5,0,1,.5,.5,1,0,.5),t.push(v,v+1,v+2,v,v+2,v+3)}}}const a=new Fo;return a.setAttribute("position",new be(e,3)),a.setAttribute("uv",new be(o,2)),a.setIndex(t),a.computeVertexNormals(),a}const tn=new Ye,_n=new Bs,Wn=new i2,g1=new a0,en=new a0;function Wt(e,o,t,s,n,a,c,i,f){Wn.set(n,a,c,"YXZ"),_n.setFromEuler(Wn),g1.set(o,t,s),en.set(i,i,i),tn.compose(g1,_n,en),e.add(tn,f)}function $t(e,o=0){return o===1?new Dt(k(e,.04,.075),k(e,.12,.2),k(e,.03,.055)):o===2?new Dt(k(e,.09,.15),k(e,.18,.27),k(e,.045,.08)):new Dt(k(e,.05,.11),k(e,.15,.27),k(e,.03,.065))}function vs(e){return new Dt(k(e,.55,.78),k(e,.015,.05),k(e,.2,.36))}function eh(e,o,t,s,n=[]){const a=new mo;a.name="foliage";const c=gt(20261212),i=new Po(N1(),e.leaves),f=new Po(N1(.55),e.leaves),d=new Po(N1(.7),e.leaves),p=new Po(Za(3),e.bracts),m=new Po(Za(5),e.bracts,!1),h=new Po(J5(),e.fronds),r=new Po(Q5(),e.fronds),u=new Po(Xa(.16),e.fronds),l=new Po(th(),e.leaves),w=new Po(Xa(.05,.2),e.leaves,!1),x=[],g=[],v=new Po(Za(3),e.bracts,!1),z=new Po(N1(.5),e.bark,!1),S=new Po(Xa(.035,.15),e.leaves,!0),y=gt(4242),b=new jt,M=[],P=[],E=[],q=[],G=[],T=[],A=Math.max(.3,t),I=(L,B,K,e0,$,r0,s0,c0,T0=M)=>{const f0=Math.hypot(e0-L,$-B,r0-K),D0=new Io(c0,s0,f0,7,1,!0);D0.translate(0,f0/2,0);const K0=new a0(e0-L,$-B,r0-K).normalize();D0.applyQuaternion(new Bs().setFromUnitVectors(new a0(0,1,0),K0)),D0.translate(L,B,K),T0.push(D0)},R=(L,B)=>.055*Math.sin(18*L.x+13*L.y+22*L.z+B),W=(L,B,K,e0,$)=>{const r0=new Uo(e0,e0>.3?2:1),s0=r0.getAttribute("position");for(let c0=0;c0<s0.count;c0++){const T0=new a0().fromBufferAttribute(s0,c0),f0=1+R(T0,L);s0.setXYZ(c0,T0.x*f0,T0.y*f0*$,T0.z*f0)}r0.translate(L,B,K),x.push(r0)},D=(L,B,K,e0,$,r0,s0=i,c0=.09,T0,f0=c)=>{W(L,B,K,e0*.94,.85);const D0=Math.round($*A);for(let K0=0;K0<D0;K0++){const V0=f0()*2-1,z0=f0()*Math.PI*2,u0=e0*(.79+.14*Math.cbrt(f0())),P0=Math.sqrt(1-V0*V0)*Math.cos(z0),G0=Math.sqrt(1-V0*V0)*Math.sin(z0),I0=L+P0*u0,A0=B+V0*u0*.85,R0=K+G0*u0;if(!(A0<.02))if(T0&&f0()<T0.frac)Wt(T0.sc,I0,A0,R0,f0()*6,f0()*6,f0()*6,T0.size*k(f0,.7,1.3),T0.col());else{const O0=Math.atan2(P0,G0);Wt(s0,I0,A0,R0,Math.acos(Math.max(-1,Math.min(1,V0)))+k(f0,-.5,.5),O0+k(f0,-.6,.6),k(f0,-.6,.6),c0*k(f0,.75,1.25),$t(f0,r0))}}};for(const L of n){const B=L.hall?Ko([i.mats,i.cols,x]):void 0;D(L.x,L.y,L.z,L.r,Math.round(L.n*1.6),1,i,.092,L.flower==="red"?{col:()=>new Dt(.72,k(c,.01,.05),.03),frac:.14,sc:m,size:.032}:void 0),B==null||B()}const _=gt(2520),j=(L,B,K,e0,$,r0,s0,c0)=>{const T0=yt+(e0+K)/2,[f0,D0]=n0(St,L,B),K0=yt+K+.04;I(f0,yt+(L===8.25?.43:.28),D0,f0,K0,D0,.029,.019);for(const I0 of[-1,1]){const[A0,R0]=n0(St,L+$*I0*.45,B+r0*I0*.4);I(f0,K0,D0,A0,T0,R0,.017,.007)}const V0=new Uo(1,4),z0=V0.getAttribute("position"),u0=I0=>Math.sign(I0)*Math.pow(Math.abs(I0),L===8.25?.72:.51);for(let I0=0;I0<z0.count;I0++){const A0=z0.getX(I0),R0=z0.getY(I0),O0=z0.getZ(I0),ut=Math.sin(A0*7+R0*6+O0*5+L*B),tt=L===8.25?1+.095*ut+.075*Math.cos(10*O0-5*A0+B)+.08*R0:1+.047*ut,[ft,U0]=n0(St,L+u0(A0)*$*tt,B+s0*R0+u0(O0)*r0*tt*(.94+.1*R0));z0.setXYZ(I0,ft,T0+(u0(R0)*tt+s0*O0*2)*(e0-K)/2,U0)}V0.computeVertexNormals(),x.push(V0);const P0=new a0,G0=new a0;for(let I0=0;I0<c0*A;I0++){const A0=Math.floor(_()*z0.count/3)*3;P0.fromBufferAttribute(z0,A0).lerp(G0.fromBufferAttribute(z0,A0+1),_()),P0.lerp(G0.fromBufferAttribute(z0,A0+2),_()**2);const R0=Math.atan2(P0.x-f0,P0.z-D0)+k(_,-.85,.85),O0=Math.PI/2-(P0.y-T0)*1.8+k(_,-.7,.7),ut=ee.smoothstep((P0.y-T0)/(e0-K),.11,.46),tt=$t(_,1).multiplyScalar(k(_,.55,1.22)+(P0.y-T0)*.45);L===8.25&&tt.multiplyScalar(.57+.23*ut),tt.multiply(new Dt(.71+1.85*ut,.77+1.21*ut,.78+.24*ut)),Wt(i,P0.x,P0.y,P0.z,O0,R0,_()*6.28,k(_,.055,I0%9===0?.19:.12),tt)}};j(8.25,-1,.49,1.36,.41,.42,-.065,1450),j(8.25,1,.47,1.16,.42,.47,.087,1450),j(9.55,-.91,.34,1.22,.72,.31,-.02,1300),j(10.08,.92,.35,1.37,.73,.37,.02,1550),j(11.15,-.93,.35,1.36,.73,.3,.015,1300),j(11.55,.94,.35,1.48,.68,.36,-.03,1500);const C=gt(2202),[F,O]=n0(St,9.66,-.94),V=yt+1.99,[N,H]=n0(St,9.636,-.93);I(N,yt+.28,H,F,V,O,.055,.034);const Q=new jr(1,1,1,9),h0=Q.getAttribute("position");for(let L=0;L<h0.count;L++){const B=Math.floor(L/2)/9;h0.setXYZ(L,h0.getX(L)*.043*(1-B**3),.26*B-1.06*B*B,.45*(1-(1-B)**2))}Q.computeVertexNormals();const x0=new Po(Q,e.fronds),p0=gt(2519);for(let L=0;L<86;L++){const B=L%5===0,K=B?k(p0,-1.65,-1.16):k(p0,-.41,.18),e0=L*2.4,$=k(p0,-.42,.42),r0=B?k(p0,.39,.69):k(p0,.7,1.14),c0=-(St.cx*Math.sin(e0)+St.cz*Math.cos(e0))*(.45*Math.cos(K)-.8*Math.sin(K)),T0=(Te.hw-.97)/Math.max(.01,c0);Wt(x0,F,V,O,K,e0,$,Math.min(r0,T0),$t(p0,2).multiplyScalar(k(p0,.32,1.02)))}for(let L=0;L<290;L++)C();for(const L of[-1,1]){const[B,K]=n0(St,L<0?11.15:11.55,L*.94),e0=yt+2.44;I(B,yt+.25,K,B,e0,K,.046,.025);for(let $=0;$<8;$++){const r0=$===0,s0=k(C,10,12.8),c0=L*k(C,.23,1),T0=k(C,3.24,3.61),[f0,D0]=r0?n0(St,L<0?10.48:11.06,L<0?-.17:.09):n0(St,s0,c0),K0=r0?L<0?3.5:3.38:T0;I(B,e0,K,f0,K0,D0,.021,.006),D(f0,K0,D0,k(C,.24,.43),240,2,i,.12,{col:()=>vs(C),frac:.027,sc:p,size:.054},C)}}const q0=gt(2521);for(const L of[-1,1]){const[B,K]=n0(St,L<0?11.15:11.55,L*.94),[e0,$]=n0(St,L<0?10.35:10.83,L*.17),r0=yt+2.75;I(B,yt+2.44,K,e0,r0,$,.018,.009);for(let s0=0;s0<7;s0++){const c0=.22+.13*s0,T0=[B+(e0-B)*c0,r0-.31*(1-c0),K+($-K)*c0],f0=L<0?10.5:11,[D0,K0]=n0(St,f0+k(q0,-.32,.32),L*(.64-.79*c0+k(q0,-.14,.14))),V0=k(q0,2.82,3.13);I(...T0,D0,V0,K0,.008,.002);for(let z0=0;z0<56*A;z0++){const u0=k(q0,.18,1);Wt(i,T0[0]+u0*(D0-T0[0]),T0[1]+u0*(V0-T0[1]),T0[2]+u0*(K0-T0[2]),k(q0,.3,2.95),z0*2.4,q0()*6.28,k(q0,.068,.145),$t(q0,2).multiplyScalar(k(q0,.7,1.65)))}}}for(const L of[-1,1]){const B=$e.a0+(L<0?1.7:1.1),[K,e0]=n0(St,B,L*($e.path+.14)),$=yt+.49;I(K,yt,e0,K,$,e0,.032,.019);for(let r0=0;r0<5;r0++){const[s0,c0]=n0(St,B+k(C,-.35,.35),L*k(C,.5,1.02)),T0=$+k(C,.08,L<0?.86:.49);I(K,$,e0,s0,T0,c0,.014,.005),D(s0,T0,c0,k(C,.18,.32),118,2,i,.115,void 0,C)}}const j0=gt(3164),{from:B0,to:ct}=to.lane,w0=Jt(ct,[ct[0]-B0[0],ct[1]-B0[1]]),nt=[[1.98,1.53,.57,.45],[2.43,1.56,1.33,.53],[2.85,1.48,.6,.48],[3.47,1.57,1.26,.57],[4.05,1.47,.49,.47],[4.63,1.58,.71,.54],[5.21,1.49,.54,.49]],lt=[];for(const[L,[B,K,e0,$]]of nt.entries()){const[r0,s0]=n0(w0,-B,K),c0=e0+k(j0,-.04,.04);I(r0,0,s0,r0,c0,s0,.078,.055);const T0=L===1||L===3;if(T0){lt.push(new a0(r0,c0,s0));const f0=new r2(.055,7,-Math.PI/2);M.push(f0.rotateX(-Math.PI/2).translate(r0,c0,s0))}for(let f0=0;f0<19;f0++){const D0=(f0<6?.15:.66)+j0()*.61,K0=$*k(j0,.64,1.04),V0=$t(j0,2);T0&&V0.multiplyScalar(f0<6?.71:.52),Wt(h,r0,c0,s0,-D0,2.4*f0+L,.19*Math.sin(3*L+f0),K0,V0)}}const E0=gt(28002967);for(const{x:L,y:B,z:K}of lt){const e0=E0()*Math.PI*2;for(let $=0;$<24;$++){const r0=$/23,s0=1.07+1.43*r0+k(E0,-.18,.18),c0=e0+2.4*$+k(E0,-.24,.24),T0=k(E0,-.5,.5),f0=k(E0,.33,.435),D0=$t(E0,2).multiplyScalar(k(E0,.37,.65));D0.r*=1+.37*r0,Wt(h,L,B,K,-s0,c0,T0,f0,D0)}}for(const L of[-1,1])for(const B of[1.3,2.2,4.7,5.6,6.5,7.4]){const[K,e0]=n0(Fe,B,L*.97);for(const $ of[-.23,0,.23])for(let r0=0;r0<32;r0++)Wt(u,K+$*Fe.ax,.313,e0+$*Fe.az,-k(j0,.18,1.35),2.4*r0,0,k(j0,.25,.49),$t(j0,2).multiplyScalar(r0%4?1:2.4))}const b0=Vc.trees[0],[ht,X0]=b0.point,_0=Ko([i.mats,i.cols,x]);D(ht,1.65,X0,.65,820,1,i,.08),_0(),G.push({x:ht,z:X0,r:.14});const J0=(L=!1)=>Ko([...[i,f,d,p,m,h,r,u,w,v,z,S].flatMap(B=>[B.mats,B.cols]),...L?[]:[G,T],x,g,M,E,q,b.idx]),L0=Jt(Re.origin,Re.along),U=o.beds;let Y=!1,Z=!1;for(let L=0;L<U.length;L++){const B=U[L];if(B.width<.3)continue;const[K,e0]=Pt(Be,B.x,B.z),$=K>.7&&K<2.2&&e0<0&&e0>-1.55,[r0,s0]=Pt(St,B.x,B.z),c0=B.lane==="elena-north"&&Math.abs(r0+2.86)<.12&&Math.abs(s0)<2.42,[T0,f0]=Pt(L0,B.x,B.z),D0=B.lane==="cervantes"&&Math.abs(T0-.72)<.1&&Math.abs(f0+.6)<.1,K0=B.lane==="cervantes"&&Math.abs(T0+1.08)<.1&&Math.abs(f0+.6)<.1,V0=Math.abs(e0+1.643)<.04,z0=B.lane==="cervantes"&&Math.abs(K-1.44)<.04&&(V0||Math.abs(e0+2.243)<.04),[u0,P0]=Pt(Ht,B.x,B.z),G0=B.lane==="cervantes"&&u0>-6.71&&u0<-4.59&&Math.abs(P0-1.397)<.01;G0&&(Y=!0);const I0=B.lane==="cervantes"&&u0>-7.31&&u0<-3.98&&Math.abs(P0+1.403)<.01;I0&&(Z=!0);const A0=G0||I0?Ko([x,i.mats,i.cols,d.mats,d.cols,m.mats,m.cols,u.mats,u.cols]):z0?Ko([x,i.mats,i.cols,m.mats,m.cols]):D0||K0?Ko([x,g,i.mats,i.cols,m.mats,m.cols]):c0?J0(!0):B.lane==="cervantes"&&($||oc(B.x,B.z))?J0():void 0,O0=B.lane==="cervantes"&&Math.abs(f0+.6)<.1&&T0>-1.8&&T0<-1.4?Ko([x,g,i.mats,i.cols,m.mats,m.cols]):void 0,ut=U[L-1];ut&&ut.lane===B.lane&&Math.hypot(ut.x-B.x,ut.z-B.z)<.9;const tt=Math.floor(B.s/6.5)+(B.nx>0?100:0),ft=gt(tt*7919+B.lane.length*31)(),U0=B.width;{const H0=Math.min(.42,U0*.55),at=[new Dt(.85,.8,.72),new Dt(.75,.22,.42),new Dt(.45,.3,.75),new Dt(.9,.55,.08)][Math.floor(gt(tt*31+7)()*4)];U0>.8&&L%3===1&&D(B.x,.45,B.z,Math.min(.5,U0*.4),180,0,i,.08),D(B.x,.18,B.z,H0,150,0,i,.07,{col:()=>at.clone().multiplyScalar(k(c,.8,1.1)),frac:.16,sc:m,size:.026})}{const H0=B.lane==="garden"?yt:0,at=-B.nz,Mt=B.nx;if(L%2===0&&U0>.35){const Bt=new $1(1,12,6,0,Math.PI*2,0,Math.PI/2);Bt.scale(Math.min(.6,U0*.6),.2+.06*y(),.45),Bt.rotateY(Math.atan2(B.nx,B.nz)),Bt.translate(B.x,H0+.08,B.z),g.push(Bt);const Tt=gt(L*977+tt)();if(Tt<.5){const Ot=Math.min(.62,U0*.5)*k(y,.85,1.15);if(D(B.x,H0+.14+Ot*.75,B.z,Ot,560,0,i,.095,y()<.35?{col:()=>new Dt(.9,.86,.8),frac:.06,sc:m,size:.02}:void 0,y),B.lane==="elena-north"&&B.nx<0&&Math.abs(B.s-29.25)<.1){const _t=gt(2461),Xt=new a0(0,1,0);for(let te=0;te<Math.round(560*Math.sqrt(A));te++){const Kt=k(_t,-.63,1),se=_t()*Math.PI*2,he=Math.sqrt(1-Kt*Kt),me=new a0(he*Math.cos(se),Kt,he*Math.sin(se)),fe=me.clone().multiplyScalar(.94*Ot);fe.multiplyScalar(.94+R(fe,B.x));const we=new a0(B.x+fe.x,H0+.14+Ot*.75+.85*fe.y,B.z+fe.z);for(let eo=0;eo<4;eo++){const ko=se+2.4*eo,as=me.clone().add(new a0(.71*Math.cos(ko),k(_t,-.28,.68),.71*Math.sin(ko))).normalize();_n.setFromUnitVectors(Xt,as).multiply(new Bs().setFromAxisAngle(Xt,_t()*Math.PI)),en.setScalar(k(_t,.082,.132)),f.add(tn.compose(we,_n,en),$t(_t,1).multiplyScalar(k(_t,.72,1.62)))}}}}else if(Tt<.72){const Ot=Tt>.56,_t=Math.round(120*A);for(let Xt=0;Xt<_t;Xt++){const te=y()*Math.PI*2,Kt=Math.sqrt(y())*Math.min(.32,U0*.4),se=B.x+Math.cos(te)*Kt,he=B.z+Math.sin(te)*Kt,me=k(y,.5,.9)*(1-Kt*.8),fe=new Dt(k(y,.12,.2),k(y,.2,.28),k(y,.12,.18));Wt(S,se,H0+.1,he,k(y,-.35,.35)+(Kt>.2?.2:0),y()*6.3,k(y,-.3,.3),me,fe),Ot&&y()<.45&&Wt(m,se+k(y,-.03,.03),H0+.1+me*.95,he+k(y,-.03,.03),y()*6,y()*6,y()*6,.022,new Dt(k(y,.32,.42),k(y,.2,.26),k(y,.62,.78)))}}else{for(let _t=0;_t<16;_t++){const Xt=_t/16*Math.PI*2+y()*.3,te=_t<5?k(y,.15,.4):k(y,.6,1.15),Kt=new Dt(k(y,.17,.22),k(y,.26,.32),k(y,.22,.27));Wt(u,B.x,H0+.16,B.z,-te,Xt,0,k(y,.75,1),Kt)}G.push({x:B.x,z:B.z,r:.3})}}const Et=Math.round(k(y,2,6)*A);for(let Bt=0;Bt<Et;Bt++){const Tt=U0/2+.16+Math.pow(y(),2)*.4,Ot=k(y,-.35,.35),_t=B.x-B.nx*Tt+at*Ot,Xt=B.z-B.nz*Tt+Mt*Ot;y()<.7?Wt(v,_t,H0+.004,Xt,-Math.PI/2+k(y,-.2,.2),y()*6.3,0,k(y,.025,.04),vs(y)):Wt(z,_t,H0+.006,Xt,-Math.PI/2+k(y,-.25,.25),y()*6.3,0,k(y,.05,.08),new Dt(k(y,.45,.6),k(y,.3,.4),k(y,.12,.18)))}}if(ft<.2){const H0=.75+.35*gt(tt*13)(),at=new Qo(.62,H0,Math.min(U0,.95)*.9);at.lookAt(new a0(B.nx,0,B.nz)),at.translate(B.x,H0/2,B.z),x.push(at);const Mt=340;for(let Et=0;Et<Mt*A;Et++){const Bt=c(),Tt=k(c,-.3,.3),Ot=Math.min(U0,.95)*.45,_t=Bt<.35?k(c,-Ot,Ot):(Bt<.7?-1:1)*(Ot-.002),Xt=B.x-B.nz*Tt+B.nx*_t,te=B.z+B.nx*Tt+B.nz*_t,Kt=Bt<.35?H0-.002:k(c,.05,H0);Wt(f,Xt,Kt,te,k(c,-1.5,1.5),c()*6.3,k(c,-1,1),.065*k(c,.8,1.2),$t(c,1))}}else if(ft<.62){if(L%2===0){const H0=Math.min(.55,U0*.55),at=ft<.52;D(B.x,H0*.95,B.z,H0,160,0,i,.07,at?{col:()=>new Dt(k(c,.3,.4),k(c,.45,.55),k(c,.75,.9)),frac:.22,sc:m,size:.018}:{col:()=>new Dt(.75,k(c,.02,.06),.04),frac:.08,sc:m,size:.025})}}else if(ft<.8){if(L%2===0){const H0=Math.round(16*A);for(let at=0;at<H0;at++){const Mt=c()*Math.PI*2,Et=k(c,.3,1.1);Wt(d,B.x+k(c,-.2,.2),k(c,.05,.3),B.z+k(c,-.2,.2),-Et,Mt,0,k(c,.22,.38),$t(c,0))}}}else if(ft<.88&&L%6===0&&U0>.6){for(let H0=0;H0<3;H0++){const at=H0/3*Math.PI*2+c(),Mt=k(c,.38,.5);D(B.x+Math.cos(at)*.22,Mt*.95+k(c,0,.25),B.z+Math.sin(at)*.22,Mt,200,0,i,.075,{col:()=>new Dt(.9,.86,.78),frac:.05,sc:m,size:.02})}G.push({x:B.x,z:B.z,r:.35})}else D(B.x,.18,B.z,.3,90,0,i,.07);if(O0){O0();const H0=gt(25392463),at=gt(24632539),Mt=(Kt,se,he)=>{const[me,fe]=n0(L0,Kt,se);return new a0(me,he,fe)},Et=new Qo(2,2,2,12,9,6).toNonIndexed(),Bt=Et.getAttribute("position"),Tt=new a0,Ot=new a0;for(let Kt=0;Kt<Bt.count;Kt++){Tt.fromBufferAttribute(Bt,Kt),Ot.copy(Tt).clampScalar(-.73,.73),Tt.sub(Ot).setLength(.27).add(Ot);const{x:se,y:he,z:me}=Tt,we=.356+(1.125-.071*se+.029*Math.sin(6*se+2*me)+.015*Math.sin(13*se-4*me)-.356)*(.5+.5*he),eo=ee.smoothstep(we,.51,.67),ko=-.872+.153*me+eo*(.061*me-.055+.013*Math.sin(8*se+5*he)),as=Mt(-2.074+.49*se+.008*Math.sin(5*he+3*me),ko,we);Bt.setXYZ(Kt,as.x,as.y,as.z)}Et.computeVertexNormals(),x.push(Et);const _t=new cs,Xt=new a0,te=new a0;for(let Kt=0;Kt<Bt.count;Kt+=3){_t.setFromAttributeAndIndices(Bt,Kt,Kt+1,Kt+2).getNormal(Xt);const he=-(Xt.x*L0.cx+Xt.z*L0.cz)<-.65?530:2450,me=Math.floor(_t.getArea()*he*Math.sqrt(A)+H0());for(let fe=0;fe<me;fe++){if(te.lerpVectors(_t.a,_t.b,H0()).lerp(_t.c,1-Math.sqrt(H0())),te.y<.54)continue;const we=$t(H0,1).multiplyScalar(k(H0,.78,1.52)+.43*Xt.y);we.r*=1.45,we.b*=.78;const eo=k(H0,.038,.067)*ee.smoothstep(te.y,.53,.613);Wt(f,te.x,te.y,te.z,k(H0,.25,2.7),H0()*6.28,H0()*6.28,eo,we)}}for(const Kt of[-1.76,-1.974,-2.21,-2.406]){const se=Mt(Kt,-.473,.369),he=Mt(Kt-.03,-.527,.908);I(se.x,se.y,se.z,he.x,he.y,he.z,.014,.008);for(let me=0;me<5;me++){const fe=Mt(Kt+k(at,-.114,.106),k(at,-.639,-.412),k(at,1.102,1.316));I(he.x,he.y,he.z,fe.x,fe.y,fe.z,.006,.002);for(let we=0;we<40*A;we++)te.lerpVectors(he,fe,Math.sqrt(at())),Wt(i,te.x,te.y,te.z,k(at,.18,2.4),we*2.4,at()*6.28,k(at,.045,.083),$t(at,2).multiplyScalar(k(at,.73,1.37)));if(me%2===0)for(let we=0;we<5;we++)te.lerpVectors(he,fe,k(at,.91,1)),Wt(m,te.x,te.y,te.z,at()*3,we*2.4,at()*6.28,k(at,.016,.026),new Dt(.39,.51,.92))}}}if(A0==null||A0(),z0){const H0=gt(V0?22652539:25392265),at=new Uo(1,3),Mt=at.getAttribute("position"),Et=se=>Math.sign(se)*Math.pow(Math.abs(se),.69);for(let se=0;se<Mt.count;se++){const he=Et(Mt.getX(se)),me=Et(Mt.getY(se)),fe=Et(Mt.getZ(se)),we=.013*Math.sin(10*fe+4*he)+.009*Math.cos(9*he-3*fe),eo=(V0?.248-.094*fe:.435-.047*fe)+we,ko=V0?-.122+fe*.198:fe*.368,as=V0?-.012:.096,[Ii,Ei]=n0(Be,K+he*((V0?.327:.389)+we),e0+ko);Mt.setXYZ(se,Ii,as+(.5+.5*me)*(eo-as),Ei)}at.computeVertexNormals(),x.push(at);const Bt=new cs,Tt=new a0,Ot=new a0,_t=new a0,Xt=new a0,te=new a0,Kt=new Ye;for(let se=0;se<Mt.count;se+=3){Bt.setFromAttributeAndIndices(Mt,se,se+1,se+2).getNormal(Tt);const he=-Tt.x*Be.ax-Tt.z*Be.az,me=Math.floor(2350*Math.sqrt(A)*Bt.getArea()*Math.max(.12,he,.88*Tt.y)+H0());for(let fe=0;fe<me;fe++){if(Ot.lerpVectors(Bt.a,Bt.b,H0()).lerp(Bt.c,1-Math.sqrt(H0())),Ot.y<(V0?.124:.185))continue;_t.set(0,1,0),Math.abs(Tt.y)>.94&&_t.set(1,0,0),_t.cross(Tt).normalize().applyAxisAngle(Tt,H0()*6.28).addScaledVector(Tt,k(H0,.31,1.03)).normalize(),Xt.crossVectors(_t,Tt).normalize().applyAxisAngle(_t,k(H0,-.68,.68)),Kt.makeBasis(Xt,_t,te.crossVectors(Xt,_t));const we=$t(H0,2).multiplyScalar(k(H0,1.05,1.93)+.55*Math.max(0,Tt.y));we.r*=1.38,we.b*=.71;const[,eo]=Pt(Be,Ot.x,Ot.z),ko=Math.min(k(H0,.048,.076),.82*(-1.53-eo));f.add(Kt.scale(te.set(1.18*ko,ko,ko)).setPosition(Ot),we)}}}}if(Y){const L=gt(24632539),B=new Qo(2,2,2,22,8,6).toNonIndexed(),K=B.getAttribute("position"),e0=new a0,$=new a0;for(let f0=0;f0<K.count;f0++){e0.fromBufferAttribute(K,f0),$.copy(e0).clampScalar(-.73,.73),e0.sub($).setLength(.27).add($);const{x:D0,y:K0,z:V0}=e0,u0=.36+(1.22-.032*D0+.047*Math.sin(6*D0+1.8*V0)+.026*Math.sin(14*D0-3*V0)-.36)*(.5+.5*K0),P0=ee.smoothstep(u0,.515,.695),G0=1.172+.202*V0+P0*(.043*V0-.036+.018*Math.sin(9*D0+4*K0)),[I0,A0]=n0(Ht,-5.55+1.285*D0,G0);K.setXYZ(f0,I0,u0,A0)}B.computeVertexNormals(),x.push(B);const r0=new cs,s0=new a0;for(let f0=0;f0<K.count;f0+=3){r0.setFromAttributeAndIndices(K,f0,f0+1,f0+2).getNormal(s0);const K0=-s0.x*Ht.cx-s0.z*Ht.cz<-.6?320:1900,V0=Math.floor(K0*r0.getArea()*Math.sqrt(A)+L());for(let z0=0;z0<V0;z0++){if(e0.lerpVectors(r0.a,r0.b,L()).lerp(r0.c,1-Math.sqrt(L())),e0.y<.528)continue;const u0=$t(L,2).multiplyScalar(k(L,.63,1.31)+.26*s0.y);u0.b*=.76;const P0=k(L,.042,.074)*ee.smoothstep(e0.y,.52,.61);Wt(f,e0.x,e0.y,e0.z,k(L,.24,2.58),L()*6.28,L()*6.28,P0,u0)}}const c0=gt(28002463),T0=gt(24552463);for(const f0 of[-6.57,-6.11,-5.82,-5.39,-4.92,-4.54]){const[D0,K0]=n0(Ht,f0,1.56),[V0,z0]=n0(Ht,f0+.026,1.48);I(D0,.364,K0,V0,1.018,z0,.016,.009);for(let u0=0;u0<5;u0++){const[P0,G0]=n0(Ht,f0+k(c0,-.145,.114),k(c0,1.34,1.56)),I0=k(c0,1.23,1.446);I(V0,1.018,z0,P0,I0,G0,.006,.002);for(let A0=0;A0<Math.round(31*A);A0++){const R0=Math.sqrt(T0());Wt(i,V0+R0*(P0-V0),1.018+R0*(I0-1.018),z0+R0*(G0-z0),k(T0,.2,2.41),A0*2.4,T0()*6,k(T0,.041,.079),$t(T0,2))}if(u0===1||u0===4)for(let A0=0;A0<4;A0++)Wt(m,P0,I0,G0,c0()*6,A0*2.4,c0()*6,k(c0,.014,.024),new Dt(.37,.49,.85))}}}if(Z){const L=gt(24642265),B=gt(25392464),K=new Qo(2,2,2,30,7,6).toNonIndexed(),e0=K.getAttribute("position"),$=new a0,r0=new a0,s0=u0=>.438+.43*Math.exp(-(((u0+6.07)/.684)**2))+.391*Math.exp(-(((u0+4.61)/.505)**2))+.078*Math.sin(5*u0-1.58);for(let u0=0;u0<e0.count;u0++){$.fromBufferAttribute(e0,u0),r0.copy($).clampScalar(-.62,.62),$.sub(r0).setLength(.38).add(r0);const{x:P0,y:G0,z:I0}=$,A0=-5.635+1.96*P0,R0=s0(A0)+.041*Math.sin(8*A0+3*I0)+.019*Math.cos(13*A0-7*I0),O0=-.013+(.5+.5*G0)*(R0+.013),ut=-1.363+.294*I0+.048*Math.sin(4*A0+G0)+.023*Math.sin(10*A0+4*G0)-.04*G0*G0,[tt,ft]=n0(Ht,A0,ut);e0.setXYZ(u0,tt,O0,ft)}K.computeVertexNormals(),x.push(K);const c0=new cs,T0=new a0,f0=new a0,D0=new a0,K0=new a0,V0=new Ye;for(let u0=0;u0<e0.count;u0+=3){c0.setFromAttributeAndIndices(e0,u0,u0+1,u0+2).getNormal(T0);const P0=T0.x*Ht.cx+T0.z*Ht.cz,G0=1730*Math.max(.125,P0,.86*T0.y),I0=Math.floor(c0.getArea()*G0*Math.sqrt(A)+B());for(let A0=0;A0<I0;A0++){if($.lerpVectors(c0.a,c0.b,B()).lerp(c0.c,1-Math.sqrt(B())),$.y<.128)continue;f0.set(0,1,0),Math.abs(T0.y)>.94&&f0.set(1,0,0),f0.cross(T0).normalize().applyAxisAngle(T0,B()*6.28).addScaledVector(T0,k(B,.29,1.19)).normalize(),D0.crossVectors(f0,T0).normalize().applyAxisAngle(f0,k(B,-.68,.68)),V0.makeBasis(D0,f0,K0.crossVectors(D0,f0));const R0=k(B,.056,.092),O0=$t(B,2).multiplyScalar(k(B,.85,1.57)+.43*T0.y);O0.b*=.81,f.add(V0.scale(K0.set(1.18*R0,R0,R0)).setPosition($),O0)}}const z0=gt(22652464);for(const u0 of[-7.29,-6.14,-5.94,-5.32,-5.11,-4.15,-3.982]){const[P0,G0]=n0(Ht,u0,-1.402),[I0,A0]=n0(Ht,u0+.023,-1.264),R0=.67*s0(u0);I(P0,-.012,G0,I0,R0,A0,.014,.008);for(let O0=0;O0<5;O0++){const ut=u0+k(L,-.17,.16),[tt,ft]=n0(Ht,ut,k(L,-1.325,-1.018)),U0=s0(ut)+k(L,.02,.168);I(I0,R0,A0,tt,U0,ft,.006,.002);for(let H0=0;H0<Math.round(24*A);H0++){const at=Math.sqrt(z0());Wt(i,I0+at*(tt-I0),R0+at*(U0-R0),A0+at*(ft-A0),k(z0,.18,2.24),H0*2.4,z0()*6,k(z0,.046,.085),$t(z0,2).multiplyScalar(k(z0,.91,1.57)))}if(O0===1||O0===4)for(let H0=0;H0<5;H0++)Wt(m,tt,U0,ft,L()*6,H0*2.4,L()*6,k(L,.014,.025),new Dt(.75,k(L,.059,.153),.034))}}}const t0=(L,B=P)=>{const K=new A1(L.map(([D0,K0,V0])=>{const[z0,u0]=n0(St,D0,K0);return new a0(z0,V0,u0)})),e0=K.getLength(),$=L.length*3,r0=10,s0=new x1(K,$,1,r0),c0=s0.getAttribute("position"),T0=s0.getAttribute("normal"),f0=new a0;for(let D0=0;D0<=$;D0++){const K0=D0/$;K.getPointAt(K0,f0);const V0=K.getUtoTmapping(K0,K0*e0)*(L.length-1),z0=Math.min(L.length-2,Math.floor(V0)),u0=ee.lerp(L[z0][3],L[z0+1][3],V0-z0);for(let P0=0;P0<=r0;P0++){const G0=D0*(r0+1)+P0,I0=u0*(1+.075*Math.sin(6*Math.PI*P0/r0+3*K0));c0.setXYZ(G0,f0.x+I0*T0.getX(G0),f0.y+I0*T0.getY(G0),f0.z+I0*T0.getZ(G0))}}return B.push(s0),K},m0=[],X=L=>t0(L.map(([B,K,e0,$])=>{const[r0,s0]=Pt(St,ht+B,X0+K);return[r0,s0,e0,$]}),m0);X([[0,0,.04,.106],[0,0,.16,.073],[-.014,.013,.39,.057],[.018,.016,.67,.061],[.006,-.005,.75,.069],[.022,-.009,.88,.053],[.012,.018,1.07,.066],[-.017,.038,1.45,.022],[.013,.014,1.83,.009]]);const d0=[],S0=(L,B,K,e0)=>{const $=new Uo(1,1),r0=$.getAttribute("position");for(let s0=0;s0<r0.count;s0++){const c0=r0.getX(s0),T0=r0.getZ(s0),f0=r0.getY(s0),D0=e0*(1+.08*Math.sin(5*c0+3*T0+12*L)+.06*Math.cos(6*T0-4*f0));r0.setXYZ(s0,ht+L+c0*D0,K+f0*D0*1.25,X0+B+T0*D0)}d0.push($),x.push($)};S0(.013,.014,1.83,.175);const g0=gt(23422540);for(let L=0;L<7;L++){const B=L*2.4,K=Math.sin(B),e0=Math.cos(B);L<3&&X([[0,.006,.228,.028],[K*.075,e0*.075,.119,.026],[K*.125,e0*.125,.067,.009]]);const $=k(g0,1.42,1.68);X([[.014,.01,1.01+L*.018,.033],[K*.148,e0*.148,1.18+L*.024,.021],[K*.32,e0*.32,$,.008]]),S0(K*.302,e0*.302,$+.106,.127+.01*Math.cos(3*B))}const y0=new Uo(1,5).getAttribute("position");for(let L=0;L<y0.count;L++){const B=y0.getX(L),K=y0.getY(L),e0=y0.getZ(L),$=.475+.024*Math.sin(10*B+4*e0)+.017*Math.cos(13*e0-7*K)+.03*K;y0.setXYZ(L,ht+B*$,1.71+K*$*.91,X0+e0*$)}const k0=new cs,$0=new a0,C0=new a0,rt=Math.min(1,Math.sqrt(.5/A)),st=new a0,F0=new a0;for(let L=0;L<Math.round(650*A);L++){const B=3*Math.floor(g0()*y0.count/3);st.fromBufferAttribute(y0,B).lerp(F0.fromBufferAttribute(y0,B+1),g0()),st.lerp(F0.fromBufferAttribute(y0,B+2),1-Math.sqrt(g0()));const K=Math.atan2(st.x-ht,st.z-X0),e0=Math.acos(ee.clamp((st.y-1.71)/.48,-1,1)),$=st.clone().add(new a0(st.x-ht,st.y-1.71,st.z-X0).normalize().multiplyScalar(k(g0,.044,.103)));let r0=1/0;for(const s0 of d0){const c0=s0.getAttribute("position");for(let T0=0;T0<c0.count;T0+=3){k0.setFromAttributeAndIndices(c0,T0,T0+1,T0+2).closestPointToPoint($,$0);const f0=$0.distanceToSquared($);f0<r0&&(r0=f0,C0.copy($0))}}$.sub(C0).clampLength(0,.142).add(C0),I(C0.x,C0.y,C0.z,$.x,$.y,$.z,.0035,.0016,m0);for(let s0=0;s0<4;s0++){F0.lerpVectors(C0,$,(s0+1)/4);const c0=$t(g0,2).multiplyScalar(k(g0,.61,1.44));c0.r*=1.38,Wt(i,F0.x,F0.y,F0.z,e0*.4+k(g0,-1.02,1.02),K+k(g0,-1.1,1.1),g0()*6.28,k(g0,.056,.091)*rt,c0)}}const et=gt(2538);for(let L=0;L<22;L++){const B=2.45-L*.228,[K,e0]=n0(St,-2.49+.01*B,B),$=k(et,.275,.33);I(K,0,e0,K,$,e0,.022,.012,P),D(K,$,e0,.166,91,1,f,.061,void 0,et);const[r0,s0]=n0(St,-3.18+.01*B,B);I(r0,0,s0,r0,.145,s0,.014,.007,P),D(r0,k(et,.135,.235),s0,.17,48,1,i,.081,void 0,et)}const wt=gt(22032),[xt,Nt]=n0(St,-2.96,.36);for(let L=0;L<8;L++){const B=k(wt,-3.05,-2.82),K=.045+L*.084,[e0,$]=n0(St,B,K),r0=k(wt,.68,.85)-.28*Math.abs(K-.38);I(xt,0,Nt,e0,r0,$,.017,.006,P);for(let s0=0;s0<3;s0++){const c0=.33+s0*.23,[T0,f0]=n0(St,B+k(wt,-.055,.078),K+k(wt,-.045,.045)),D0=r0*c0+.105;I(xt+(e0-xt)*c0,r0*c0,Nt+($-Nt)*c0,T0,D0,f0,.006,.002,P),D(T0,D0,f0,k(wt,.112,.156),52,s0===2?2:1,i,.084,void 0,et)}}{((e0,$,r0,s0,c0)=>{for(let T0=0;T0<c0*A;T0++){const f0=y()*$,K0=(y()<.5?-1:1)*(r0-.03-Math.pow(y(),3)*.4),V0=e0.ox+e0.ax*f0+e0.cx*K0,z0=e0.oz+e0.az*f0+e0.cz*K0;y()<.62?Wt(v,V0,s0+.006,z0,-Math.PI/2+k(y,-.45,.45),y()*6.3,k(y,-.3,.3),k(y,.04,.065),vs(y).multiplyScalar(k(y,.85,1.25))):Wt(z,V0,s0+.012,z0,-Math.PI/2+k(y,-.6,.6),y()*6.3,k(y,-.6,.6),k(y,.07,.11),new Dt(k(y,.42,.58),k(y,.28,.38),k(y,.1,.16)))}})(Le,Mo,ve,Qt,64);const B=gt(60613);((e0,$,r0,s0,c0,T0)=>{for(let f0=0;f0<T0;f0++){const D0=k(B,$,r0),V0=(f0%2===0?-1:1)*(s0-k(B,.28,.8)),z0=Math.round(k(B,7,15));for(let u0=0;u0<z0;u0++){const P0=Math.pow(B(),.7)*k(B,.16,.32),G0=B()*Math.PI*2,I0=D0+Math.cos(G0)*P0*1.6,A0=Math.max(-s0+.22,Math.min(s0-.22,V0+Math.sin(G0)*P0)),R0=e0.ox+e0.ax*I0+e0.cx*A0,O0=e0.oz+e0.az*I0+e0.cz*A0;if(B()<.72)Wt(v,R0,c0+.006+u0*4e-4,O0,-Math.PI/2+k(B,-.3,.3),B()*6.3,k(B,-.25,.25),k(B,.075,.11),vs(B).multiplyScalar(k(B,1,1.3)));else{const tt=B()<.5?new Dt(k(B,.5,.62),k(B,.33,.42),k(B,.1,.15)):new Dt(k(B,.32,.42),k(B,.2,.26),k(B,.08,.12));Wt(z,R0,c0+.02,O0,-Math.PI/2+k(B,-.7,.7),B()*6.3,k(B,-.9,.9),k(B,.11,.16),tt)}}}})(Le,1,Mo-.3,ve,Qt,3)}for(const L of o.climbers){const B=L.q[0]-L.p[0],K=L.q[1]-L.p[1],e0=Math.hypot(B,K);if(e0<1)continue;const $=B/e0,r0=K/e0,[s0,c0]=Ro(...L.p),T0=s0>29&&s0<29.6&&c0<-1.7&&c0>-2.1,f0=s0>8&&s0<26.1&&Math.abs(c0)<2.3||T0?J0():void 0,[D0,K0]=Pt(St,...L.p),V0=Math.hypot(D0+3.384,K0-2.459)<.05&&Math.abs(e0-17.1)<.05&&Math.abs(L.top-1.95)<.01,[z0,u0]=Pt(Be,...L.p),P0=Math.abs(z0-1.205)<.02&&Math.abs(u0+1.261)<.02,G0=Math.max(1,Math.floor(e0/3.2));for(let I0=0;I0<G0;I0++){if(c()>.8&&L.base===void 0)continue;const A0=(I0+.5)*(e0/G0)+(L.base===void 0?k(c,-.6,.6):0),R0=L.base===void 0?k(c,1.4,2.6):e0,O0=L.p[0]+$*(L.stemAt??A0)+L.n[0]*.12,ut=L.p[1]+r0*(L.stemAt??A0)+L.n[1]*.12;if(s(O0,ut,.05))continue;const tt=V0&&I0===0?J0():void 0,ft=0;I(O0-L.n[0]*.06,ft,ut-L.n[1]*.06,O0-L.n[0]*.04,L.top*.7,ut-L.n[1]*.04,.045,.028);for(let H0=0;H0<2;H0++){const at=k(c,-.5,.5);c(),I(O0-L.n[0]*.04,L.top*.45,ut-L.n[1]*.04,O0+$*at-L.n[0]*.03,L.top-k(c,.3,.6),ut+r0*at-L.n[1]*.03,.018,.01)}const U0=Math.round(R0*62*A);for(let H0=0;H0<U0;H0++){const at=k(c,-.5,.5)*R0,Mt=Math.pow(c(),.7),Et=L.top+.2-Mt*(L.base===void 0?Math.min(2.4,L.top*.85):L.top-L.base)*(.55+.45*Math.cos(at*1.4));if(Et<.25)continue;const Bt=.08+k(c,0,.3)*(1-Mt*.6)+(Et>L.top-.25?k(c,-.35,.05):0),Tt=k(c,.14,.26),Ot=c(),_t=Math.round(k(c,14,26)),Xt=vs(c);Ot<.25&&Xt.setRGB(k(c,.42,.55),k(c,.01,.03),k(c,.08,.14));for(let te=0;te<_t+14;te++){const Kt=k(c,-1,1)*Tt,se=k(c,-1,.6)*Tt,he=k(c,-.4,1)*Tt,me=L.p[0]+$*(A0+at+Kt)+L.n[0]*(Bt+he),fe=Et+se,we=L.p[1]+r0*(A0+at+Kt)+L.n[1]*(Bt+he);if(fe<.15||s(me,we,-.05)&&fe<2)continue;const eo=P0&&Pt(Be,me,we)[0]<1.99?Ko([i.mats,i.cols,p.mats,p.cols]):void 0;if(te<_t){const ko=Xt.clone().multiplyScalar(k(c,.8,1.15));Wt(p,me,fe,we,c()*6,c()*6,c()*6,k(c,.045,.07),ko)}else Wt(i,me,fe,we,c()*6,c()*6,c()*6,k(c,.08,.12),$t(c,1));eo==null||eo()}}for(const H0 of[1.2,2,2.8]){if(L.base!==void 0||H0>L.top-.15||H0<ft+.3)continue;const at=L.p[0]+$*A0+L.n[0]*.035,Mt=L.p[1]+r0*A0+L.n[1]*.035;b.obox(at,Mt,$,r0,R0+.4,.008,H0-.004,H0+.004)}tt==null||tt(),T.push({x:O0,z:ut,kind:"cicada"})}if(V0){const I0=gt(2203),A0=gt(22033),R0=(O0,ut,tt=!1)=>{const ft=t0(O0.map(([U0,H0],at)=>{const[Mt,Et]=Pt(St,L.p[0]+$*U0+L.n[0]*.094,L.p[1]+r0*U0+L.n[1]*.094);return[Mt,Et,H0,ut*.77**at]}));for(let U0=1;U0<O0.length;U0++)if(!(O0[U0][1]<.9))for(let H0=0;H0<4;H0++){const at=ft.getPoint((U0-1+(H0+.85)/4)/(O0.length-1)),Mt=(H0%2?-1:1)*k(A0,.065,.19),Et=k(A0,.032,.125),Bt=at.clone().add(new a0($*Mt+L.n[0]*Et,k(A0,-.14,.09),r0*Mt+L.n[1]*Et));I(at.x,at.y,at.z,Bt.x,Bt.y,Bt.z,.004,.0015,P);for(let Tt=0;Tt<Math.round(17*A);Tt++){const{x:Ot,y:_t,z:Xt}=at.clone().lerp(Bt,I0());tt&&Tt%5===0&&Wt(p,Ot,_t,Xt,I0()*6,I0()*6,I0()*6,.063,vs(I0)),Wt(i,Ot,_t,Xt,k(I0,.2,2.9),I0()*6.28,I0()*6.28,k(I0,.082,.153),$t(I0,1).multiplyScalar(k(I0,.4,.95)))}}};R0([[1.33,0],[1.26,.54],[1.46,.96],[1.23,1.25],[1.05,1.73],[.65,1.91]],.047),R0([[1.46,.96],[1.79,1.05],[2.02,1.52],[1.91,1.88]],.024),R0([[1.26,.54],[.93,.85],[.89,1.31],[.52,1.64]],.022),R0([[.65,1.91],[.41,1.88],[.18,1.75],[.16,1.46]],.014,!0),R0([[1.05,1.73],[.98,1.87],[1.28,1.92],[1.43,1.72]],.014),R0([[2.02,1.52],[2.24,1.56],[2.42,1.86]],.012),R0([[3.32,0],[3.23,.57],[3.59,.81],[3.23,1.21],[3.29,1.79]],.036),R0([[3.23,1.21],[2.97,1.15],[2.79,1.63],[2.48,1.87]],.019),R0([[1.91,1.88],[1.65,1.79],[1.56,1.51]],.013),R0([[2.79,1.63],[3.07,1.78],[3.33,1.94],[3.49,1.66]],.016),R0([[3.59,.81],[3.72,1.12],[3.58,1.41],[3.61,1.72]],.018)}f0==null||f0()}const kt=(L,B,K,e0,$)=>{if(s(L,B,.3))return;const r0=gt(Math.round(L*1009+B*1709)),s0=gt(Math.round(B*1777+L*379)),c0=new a0(L+k(r0,-.14,.14),K*.49,B+k(r0,-.14,.14));I(L,0,B,c0.x,c0.y,c0.z,.16,.11);const T0=$?6:5;for(let f0=0;f0<=T0;f0++){const D0=f0*2*Math.PI/T0+k(r0,-.25,.25),K0=f0===T0?0:e0*k(r0,.36,.52),V0=new a0(L+Math.cos(D0)*K0,K*(f0===T0?.87:k(r0,.65,.78)),B+Math.sin(D0)*K0);I(c0.x,c0.y,c0.z,V0.x,V0.y,V0.z,.084,.043);for(let z0=0;z0<6;z0++){const u0=D0+z0*2.4,P0=e0*k(r0,.11,.27),G0=V0.clone().add(new a0(P0*Math.cos(u0),e0*k(r0,-.025,.21),P0*Math.sin(u0)));I(V0.x,V0.y,V0.z,G0.x,G0.y,G0.z,.034,.012);const I0=e0*k(r0,.14,.21);W(G0.x,G0.y,G0.z,I0*.82,.84);for(let A0=0;A0<18;A0++){const R0=A0*2.4+u0,O0=(A0+.5)/9-1,ut=Math.sqrt(1-O0*O0),tt=new a0(Math.cos(R0)*ut,O0*.84,Math.sin(R0)*ut).multiplyScalar(I0),ft=G0.clone().addScaledVector(tt,.53),U0=G0.clone().add(tt);I(G0.x,G0.y,G0.z,U0.x,U0.y,U0.z,.011,.004);for(let H0=0;H0<Math.ceil(6+6*A);H0++){const at=U0.clone().lerp(ft,s0()*.42);Wt(i,at.x,at.y,at.z,k(s0,.55,2.25),Math.PI/2-R0+k(s0,-1.35,1.35),k(s0,-.75,.75),k(s0,.1,.18),$t(s0,z0%3===0?2:0))}}}}G.push({x:L,z:B,r:.3}),T.push({x:L,z:B,kind:"cicada"})},Y0=(L,B,K,e0,$)=>{const r0=gt(Math.round(L*1009+B*1709)),s0=gt(Math.round(B*1777+L*379)),c0=(z0,u0,P0,G0)=>I(z0.x,z0.y,z0.z,u0.x,u0.y,u0.z,P0,G0,P),T0=new a0(L,0,B),f0=new a0(L+$[0],K*.4,B+$[1]),D0=T0.clone().lerp(f0,.5).add(new a0(-$[0]*.12,0,-$[1]*.12));c0(T0,D0,.17,.145),c0(D0,f0,.145,.125);const K0=(z0,u0,P0,G0,I0)=>{const A0=$t(s0,I0?0:2).multiplyScalar(1.4);Wt(l,z0.x,z0.y,z0.z,P0,u0,k(s0,-.45,.45),G0*k(s0,.85,1.25),A0)},V0=7;for(let z0=0;z0<V0;z0++){const u0=z0===V0-1,P0=z0*2*Math.PI/(V0-1)+k(r0,-.25,.25),G0=(R0,O0,ut=P0)=>new a0(f0.x+Math.cos(ut)*R0*e0,O0*K,f0.z+Math.sin(ut)*R0*e0),I0=G0(u0?.05:.2,k(r0,.56,.61)),A0=G0(u0?.1:k(r0,.42,.5),k(r0,.72,.8));c0(f0,I0,.082,.056),c0(I0,A0,.056,.032);for(let R0=0;R0<7;R0++){const O0=P0+(u0?R0*.9:(R0-3)*.23)+k(r0,-.1,.1),ut=u0?k(r0,.12,.4):R0%2?k(r0,.52,.72):k(r0,.74,.93),tt=G0(ut,.97-.4*ut*ut+k(r0,-.07,.06),O0),ft=I0.clone().lerp(A0,k(r0,.45,1)),U0=ft.clone().lerp(tt,.55).add(new a0(0,.05*K,0));c0(ft,U0,.024,.015),c0(U0,tt,.015,.006);const H0=Math.ceil(10+8*A);for(let at=0;at<H0;at++){const Mt=Math.sqrt((at+.5)/H0),Et=Mt<.5?ft.clone().lerp(U0,Mt*2):U0.clone().lerp(tt,Mt*2-1);K0(Et,-Math.PI/2-O0+k(s0,-1.5,1.5)*(1.25-.6*Mt),k(s0,-.55,.3)-.4*Mt,1.55,at%3===0)}}}G.push({x:L,z:B,r:.3}),T.push({x:L,z:B,kind:"cicada"})},ot=(L,B,K)=>{const e0=L+k(c,-.4,.4),$=B+k(c,-.4,.4);I(L,0,B,e0,K,$,.26,.2,E),I(e0,K-.6,$,e0,K+.15,$,.3,.34,E);const r0=26;for(let s0=0;s0<r0;s0++){const c0=s0%3===0,T0=c0?k(c,.35,.75):k(c,-.45,.1),f0=s0*2.399+c()*.25;Wt(r,e0,K+(c0?.12:0),$,T0,f0,k(c,-.15,.15),(c0?.75:1)*k(c,.9,1.15),$t(c,2))}G.push({x:L,z:B,r:.35})},vt=(L,B,K)=>{I(L,0,B,L,K*.3,B,.12,.1);const e0=new Io(.06,.5,K-.7,10,6),$=e0.getAttribute("position");for(let s0=0;s0<$.count;s0++){const c0=$.getY(s0)/(K-.7)+.5,T0=Math.sin(Math.min(1,(1-c0)*1.25)*Math.PI*.5)*.5+.04,f0=Math.atan2($.getZ(s0),$.getX(s0)),D0=T0*(.9+.15*Math.sin(f0*5+c0*9));$.setXYZ(s0,Math.cos(f0)*D0,$.getY(s0),Math.sin(f0)*D0)}e0.computeVertexNormals(),e0.translate(L,.7+(K-.7)/2,B),x.push(e0);const r0=Math.round(1700*A);for(let s0=0;s0<r0;s0++){const c0=c(),T0=.6+c0*(K-.6),f0=.55*Math.sin(Math.min(1,(1-c0)*1.25)*Math.PI*.5)*(.85+.25*c())+.05,D0=c()*Math.PI*2;Wt(f,L+Math.cos(D0)*f0,T0,B+Math.sin(D0)*f0,k(c,-1.2,0),D0+Math.PI/2,k(c,-.5,.5),k(c,.13,.18),$t(c,1))}},[mt,dt]=n0(St,-2.93,-.24);if(!s(mt,dt,.3)){const L=gt(22031);t0([[-2.93,-.24,0,.154],[-2.92,-.24,.32,.096],[-2.96,-.18,1.14,.107],[-2.91,-.14,1.98,.117],[-2.94,-.07,2.25,.099],[-2.86,.36,2.56,.051],[-2.84,.58,2.95,.018]]),t0([[-2.91,-.14,1.98,.086],[-2.88,-.44,2.16,.076],[-2.86,-.88,2.24,.061],[-2.89,-1.12,2.39,.038],[-2.82,-1.29,2.74,.012]]);const B=gt(22034);for(const K of[-1,1]){const e0=K<0?-.88:.36,$=K<0?2.24:2.56;for(let r0=0;r0<5;r0++){const s0=k(L,-3.05,-2.42),c0=K*(.32+r0*.29),T0=k(L,2.71,3.16),f0=t0([[-2.86,e0,$,.033],[(s0-2.86)/2,e0*.45+c0*.55,$+(T0-$)*.37,.021],[s0,c0,T0,.008]]),[D0,K0]=n0(St,s0,c0);D(D0,T0,K0,k(L,.26,.41),162,1,i,.155,void 0,B);const V0=f0.getPoint(.64),[z0,u0]=n0(St,s0+.115,c0+K*.09),P0=Math.max(2.45,T0-.28);I(V0.x,V0.y,V0.z,z0,P0,u0,.014,.003,P),D(z0,P0,u0,k(L,.124,.195),59,1,i,.14,void 0,B)}}}kt(-149.3,37,4.6,2.6,!0),kt(-147.2,42.8,4.2,2.4,!0),kt(-168.46,11.7,6,3.4,!1),kt(-163,15.9,5.2,3,!1),kt(-175.35,7,4.4,3,!0),kt(-158.37,62.56,4,2.2,!0),kt(-139,47,5,3,!1),kt(-166.5,79.7,4.2,2.4,!0);const zt=J0();ot(-188.4,75.6,9),zt();for(const[L,B,K]of[[-197.6,59.5,12],[-186,31,11.5],[-136,30,12.5],[-171,92,10.5],[-152,90,12],[-190,12,10]])ot(L,B,K);for(const[L,B,K]of[[-187.5,22,9],[-187,18,8.5],[-133.5,56,8],[-178,86,9.5],[-160.5,70.5,8]])vt(L,B,K);const Gt=(L,B,K)=>{for(let $=0;$<34;$++){const r0=$/34,s0=.15+r0*1.15,c0=new Dt(k(c,.1,.14),k(c,.2,.25),k(c,.15,.19));Wt(u,L,.04,B,-s0,$*2.399+c()*.2,0,K*(1.05-r0*.45)*k(c,.9,1.1),c0)}G.push({x:L,z:B,r:.35*K+.2})},J=(L,B,K=1)=>{for(let e0=0;e0<12;e0++){const $=c()*6.3,r0=k(c,.1,.6);I(L,0,B,L+Math.sin($)*Math.sin(r0)*.5*K,Math.cos(r0)*.5*K,B+Math.cos($)*Math.sin(r0)*.5*K,.012*K,.01*K),Wt(u,L+Math.sin($)*Math.sin(r0)*.5*K,Math.cos(r0)*.5*K,B+Math.cos($)*Math.sin(r0)*.5*K,-r0-.2,$,k(c,-.3,.3),k(c,.5,.75)*K,$t(c,0))}for(let e0=0;e0<4;e0++){const $=L+k(c,-.25,.25),r0=k(c,.85,1.1)*K,s0=B+k(c,-.25,.25);I(L,0,B,$,r0,s0,.009*K,.005*K),Wt(m,$,r0,s0,0,c()*6,1.4,.06,new Dt(.8,.28,.03))}G.push({x:L,z:B,r:.4})};ot(-169.9,11.6,5.4),ot(-169.7,28.4,4.3),J(-178.87,26.5,2.4),J(-178.15,26.19,2.1),J(-172.2,28.4),Gt(-178,28.1,.75),Gt(-183.1,12.5,.9),Gt(-169.4,12.2,.7);const M0=(L,B,K,e0,$,r0,s0=0,c0=0)=>{const T0=Math.hypot(K-L,e0-B),f0=(K-L)/T0,D0=(e0-B)/T0,K0=new Qo(T0-s0,$-.08,r0-.1);if(c0>0){const z0=K0.getAttribute("position");for(let u0=0;u0<z0.count;u0++)z0.getX(u0)<0&&z0.setX(u0,z0.getX(u0)+c0)}K0.rotateY(-Math.atan2(D0,f0)),K0.translate((L+K-s0*f0)/2,($-.08)/2,(B+e0-s0*D0)/2),x.push(K0);const V0=Math.round(T0*r0*260*A);for(let z0=0;z0<V0;z0++){const u0=k(c,0,T0-s0),P0=c();let G0=k(c,-.5,.5)*r0,I0=k(c,.05,$);P0<.4?I0=$+k(c,-.04,.02):G0=(P0<.7?-.5:.5)*r0+k(c,-.03,.03);const A0=u0<c0?Ko([f.mats,f.cols]):void 0;Wt(f,L+f0*u0-D0*G0,I0,B+D0*u0+f0*G0,k(c,-1.5,1.5),c()*6.3,k(c,-1,1),.07*k(c,.8,1.2),$t(c,1)),A0==null||A0()}for(let z0=.3;z0<T0-s0;z0+=.6)G.push({x:L+f0*z0,z:B+D0*z0,r:r0*.5+.05})};for(const[L,B,K]of[[-.69,.2,.96],[.2,3.1,1.27],[3.1,12,1.54],[12,19,1.42]]){const e0=L<=.2?J0(!0):void 0,$=L===3.1?4.75-L:0;M0(...n0(Ht,L,1.23),...n0(Ht,B,1.23),K,.59,0,$);for(let r0=L+.28;r0<B;r0+=.47){const[s0,c0]=n0(Ht,r0,1.11),T0=r0<L+$?J0(!0):void 0;D(s0,K-.1,c0,.24,95,0,i,.072,{col:()=>new Dt(.36,.45,.84),frac:.24,sc:m,size:.043}),T0==null||T0()}e0==null||e0()}{const L=gt(22862540),B=new Qo(2,2,2,27,9,6).toNonIndexed(),K=B.getAttribute("position");for(let O0=0;O0<K.count;O0++){const ut=K.getX(O0),tt=K.getY(O0),ft=K.getZ(O0),U0=ee.smoothstep(tt,.35,1),H0=1-ee.smoothstep(ut,-1,-.74),at=1.63+1.49*ut+H0*(.093*ft*ft+.06*U0),Mt=ee.smoothstep(at,2.02,3.1),Et=1.29-.15*H0+.044*Math.sin(at*5+ft)+.024*Math.cos(13*at-ft)-.047*ft*ft,Bt=ee.lerp(Et,1.46,Mt),Tt=tt===-1?-.01:.24+(Bt-.24)*(.5+.5*tt),Ot=ee.clamp(.235+.2*at,.425,.835),_t=1-ee.smoothstep(Tt-Ot,.03,.35),Xt=1.284+ft*(.235-.042*U0-.046*H0)+.013*Math.sin(9*at+tt),te=ee.lerp(Xt,1.23+.245*ft,Mt),Kt=ee.lerp(te,.984+.009*Math.sin(13*at),_t*Math.max(0,-ft)),[se,he]=n0(Ht,at,Kt);K.setXYZ(O0,se,Tt,he)}B.computeVertexNormals(),x.push(B);const e0=new a0,$=new a0,r0=new a0,s0=new a0,c0=new a0,T0=new a0,f0=new a0,D0=new Ye,K0=new a0,V0=new a0,z0=gt(25402286),u0=gt(22862541),P0=new cs(e0,$,r0);for(let O0=0;O0<K.count;O0+=3){e0.fromBufferAttribute(K,O0),$.fromBufferAttribute(K,O0+1),r0.fromBufferAttribute(K,O0+2),P0.getNormal(s0);const ut=-s0.x*Ht.cx-s0.z*Ht.cz,tt=-s0.x*Ht.ax-s0.z*Ht.az,ft=Math.max(.08,ut,tt*1.52,s0.y*.55),U0=Math.floor(685*Math.sqrt(A)*P0.getArea()*ft+L());for(let H0=0;H0<U0;H0++){f0.lerpVectors(e0,$,L()).lerp(r0,1-Math.sqrt(L()));const[at,Mt]=Pt(Ht,f0.x,f0.z);if(f0.y<Math.min(.87,Math.max(.45,.26+.2*at)))continue;T0.set(0,1,0),Math.abs(s0.y)>.94&&T0.set(1,0,0),T0.cross(s0).normalize().applyAxisAngle(s0,z0()*Math.PI);const Et=ee.smoothstep(f0.y,.58,1.37),Bt=ee.smoothstep(at,2.16,3.1),Tt=ee.smoothstep(at,.31,2.95)*(.36+.64*Et),Ot=$t(z0,z0()<.26+.55*Tt?2:1).multiplyScalar((k(z0,.86,1.51)+.28*Et)*(1+.19*Tt));Ot.r*=1+.28*Et+.21*Tt,Ot.b*=1-.14*Et-.17*Tt;for(const _t of[-1,1]){c0.copy(T0).multiplyScalar(_t).addScaledVector(s0,k(z0,.27,.83)),c0.y+=k(z0,-.21,.16)+.25*Et,c0.normalize(),K0.crossVectors(c0,s0).normalize().applyAxisAngle(c0,k(z0,-.62,.62)),D0.makeBasis(K0,c0,V0.crossVectors(K0,c0));const Xt=.89*(Mt-.921);D0.scale(V0.setScalar(Math.min(Xt,k(z0,.049-.01*Bt,.09-.025*Bt)))).setPosition(f0),f.add(D0,Ot.clone().multiplyScalar(k(z0,.79,1.18)))}if(f0.y>1.01&&Mt<1.26&&u0()<.031){const _t=new Dt(.35,.48,.91).multiplyScalar(k(u0,.81,1.13));for(let Xt=0;Xt<4;Xt++)Wt(m,f0.x,f0.y,f0.z,u0()*6,Xt*2.4,u0()*6,k(u0,.024,.043),_t)}}}const G0=new Qo(2,2,2,20,9,5).toNonIndexed(),I0=G0.getAttribute("position");for(let O0=0;O0<I0.count;O0++){const ut=I0.getX(O0),tt=I0.getY(O0),ft=I0.getZ(O0),U0=4.033+.941*ut,H0=ee.smoothstep(U0,3.1,3.44),at=ee.smoothstep(U0,3.77,4.38),Mt=at*Math.sin(Math.PI*ee.clamp((U0-3.77)/1.31,0,1)),Et=ft*ft*ee.smoothstep(tt,.48,1),Tt=.588+(1.46+H0*(.029+.019*Math.sin(U0*9+ft)-.043*Et)+Mt*(.21-.109*Et+.016*Math.cos(21*U0))-.588)*(.5+.5*tt),Ot=ee.smoothstep(Tt,.845,1.22),Xt=1.23+(.245+H0*(.009*Math.sin(U0*11+tt)-.046*Et)+Mt*(.02-.08*tt*tt))*ft+H0*(.042-.018*at)*(1-Ot),[te,Kt]=n0(Ht,U0,Xt);I0.setXYZ(O0,te,Tt,Kt)}G0.computeVertexNormals(),x.push(G0);const A0=gt(22862544),R0=gt(22862555);for(let O0=0;O0<I0.count;O0+=3){P0.setFromAttributeAndIndices(I0,O0,O0+1,O0+2),P0.getNormal(s0);const ut=-s0.x*Ht.cx-s0.z*Ht.cz,tt=Math.max(0,ut,s0.y*.36),ft=Math.floor(1990*Math.sqrt(A)*P0.getArea()*tt+A0());for(let U0=0;U0<ft;U0++){f0.lerpVectors(e0,$,A0()).lerp(r0,1-Math.sqrt(A0()));const[H0,at]=Pt(Ht,f0.x,f0.z);if(f0.y<.865)continue;const Mt=ee.smoothstep(H0,3.82,4.49),Et=k(A0,.042,.067)+Mt*k(A0,.009,.032),Bt=Math.min(Et,.88*(5.02-H0),.88*(at-.922));if(Bt<.029)continue;T0.set(0,1,0),Math.abs(s0.y)>.94&&T0.set(1,0,0),T0.cross(s0).normalize().applyAxisAngle(s0,A0()*6.28),c0.copy(T0).addScaledVector(s0,k(A0,.36,1.12)),c0.y+=k(A0,-.17,.56),c0.normalize(),K0.crossVectors(c0,s0).normalize().applyAxisAngle(c0,k(A0,-.58,.58)),D0.makeBasis(K0,c0,V0.crossVectors(K0,c0)),D0.scale(V0.setScalar(Bt)).setPosition(f0);const Tt=ee.smoothstep(f0.y,.86,1.45),Ot=ee.smoothstep(H0+.055*Math.sin(18*f0.y),4.13,4.97),_t=$t(A0,A0()<.81-.19*Mt?2:0);_t.r*=1.31+.19*Tt-.09*Mt,_t.b*=.78-.09*Tt+.12*Mt,_t.multiplyScalar((k(A0,.94,1.82)+Tt*.42)*(.8+.2*Tt)*(1-.35*Ot)),f.add(D0,_t),ut>.55&&R0()<Mt*(.13+.32*Ot)*Tt&&(c0.applyAxisAngle(s0,k(R0,1.45,3.17)),K0.crossVectors(c0,s0).normalize(),D0.makeBasis(K0,c0,V0.crossVectors(K0,c0)),D0.scale(V0.setScalar(Bt*k(R0,.72,.98))).setPosition(f0),f.add(D0,_t.multiplyScalar(k(R0,1.15,1.45))))}}}for(const L of[-1,1]){const B=n0(Fe,-.3,L*1.6),K=n0(Fe,-3.7,L*1.6);M0(...B,...K,L>0?1.1:.74,.68)}M0(Zt.x0+.6,Zt.z1-.55,Zt.x1-2.2,Zt.z1-.55,.85,.7),M0(Zt.x0+.5,Zt.z0+.8,Zt.x0+.5,Zt.z1-2.6,.95,.7),M0(Zt.x0+1.2,Zt.z0+.5,Zt.x1-3,Zt.z0+.5,.8,.6);{const L=Math.round(9e3*A);for(let B=0;B<L;B++){const K=k(c,Zt.x0+.9,Zt.x1-.3),e0=k(c,Zt.z0+.9,Zt.z1-1);if(rc(K,e0))continue;const $=new Dt(k(c,.05,.1),k(c,.12,.2),k(c,.025,.045));Wt(w,K,0,e0,k(c,-.35,.35),c()*6.3,k(c,-.3,.3),k(c,.06,.11),$)}}for(const L of Vc.trees.slice(1)){const[B,K]=L.point;I(B,0,K,B,L.trunk+.54,K,.065,.04),D(B,L.trunk+L.crownHeight/2,K,L.crown/2,960,1,i,.076),G.push({x:B,z:K,r:.15})}for(const L of Ws.cypresses)vt(L.at[0],L.at[1],L.height);for(const L of un.planters){const B=L.id===Ws.lamp.bed?J0(!0):void 0,K=(L.o[0]+L.o[1])/2;M0(...n0(Be,L.s[0],K),...n0(Be,L.s[1],K),L.planting.height,.34);for(let e0=L.s[0]+.2;e0<L.s[1];e0+=.37){const[$,r0]=n0(Be,e0,K),s0=L.id==="elena-south-east-bed-mouth"&&e0<1.8,c0=k(j0,1.14,1.38);D($,s0?c0-.075:c0,r0,s0?.159:.245,126,0,i,.068,{col:()=>new Dt(.85,.15,.025),frac:.12,sc:m,size:.044})}B==null||B()}{const L=gt(23302358),B=gt(23302367),K=new Qo(2,2,2,32,10,4).toNonIndexed(),e0=K.getAttribute("position");for(let U0=0;U0<e0.count;U0++){const H0=e0.getX(U0),at=e0.getY(U0),Mt=e0.getZ(U0),Et=1-ee.smoothstep(H0,-1,-.72),Bt=ee.smoothstep(at,.38,1),Tt=3.51+1.64*H0+Et*.07*Mt*Mt-.035*(1-Et)*Bt,_t=.097+(1.28-.94*Et+.042*Math.cos(6*Tt+Mt)+.026*Math.sin(15*Tt)-.042*Mt*Mt-.097)*(.5+.5*at),Xt=ee.smoothstep(_t,.16,.39),te=.012*Math.sin(11*Tt+5*at),Kt=-1.125+.072*Mt+Xt*(.041-.014*Bt+te+Mt*(.047-.021*Bt-.021*Et)),[se,he]=n0(Be,Tt,Kt);e0.setXYZ(U0,se,_t,he)}K.computeVertexNormals(),x.push(K);const $=new cs,r0=new a0,s0=new a0;for(let U0=0;U0<e0.count;U0+=3){$.setFromAttributeAndIndices(e0,U0,U0+1,U0+2),$.getNormal(r0);const H0=r0.x*Be.cx+r0.z*Be.cz,at=Math.max(H0,Math.abs(r0.x*Be.ax+r0.z*Be.az),r0.y,0),Mt=Math.floor($.getArea()*at*2130*Math.sqrt(A)+L());for(let Et=0;Et<Mt;Et++){s0.lerpVectors($.a,$.b,L()).lerp($.c,1-Math.sqrt(L()));const[,Bt]=Pt(Be,s0.x,s0.z),Tt=Math.min(k(L,.052,.085),.87*(Bt+1.222),.87*(s0.y-.153));if(Tt<.036)continue;const Ot=$t(L,L()<.24?2:0).multiplyScalar(k(L,.86,1.53)+.32*s0.y);if(Wt(f,s0.x,s0.y,s0.z,k(L,.34,2.57),L()*6.28,L()*6.28,Tt,Ot),s0.y>1.13&&H0>.2&&B()<.012)for(let _t=0;_t<4;_t++)Wt(m,s0.x,s0.y,s0.z,B()*6,_t*2.4,B()*6,.036,new Dt(.87,.081,.018))}}const c0=gt(23302196),T0=Ws.lamp,f0=u.geo.getAttribute("position");for(const[U0,H0,at]of[[1.076,-1.134,.18],[1.19,-1.108,.27],[1.29,-1.148,.14],[1.71,-1.124,.22],[1.832,-1.123,.32],[1.97,-1.095,.21]])for(let Mt=0;Mt<46;Mt++){const[Et,Bt]=n0(Be,U0+k(c0,-.036,.036),H0+k(c0,-.018,.018)),Tt=k(c0,.54,1.18)*at;Wn.set(-k(c0,.16,1.08),2.4*Mt,k(c0,-.3,.3),"YXZ"),tn.compose(g1.set(Et,.104,Bt),_n.setFromEuler(Wn),en.setScalar(Tt));let Ot=!0;for(let _t=0;_t<f0.count;_t++){s0.fromBufferAttribute(f0,_t).applyMatrix4(tn);const[Xt,te]=Pt(Be,s0.x,s0.z),Kt=.094*Tt*Math.abs(f0.getY(_t));if(te-Kt<-1.239||te+Kt>-.856||Math.hypot(Xt-T0.s,te-T0.o)<.096+Kt||s0.y-Kt<.168&&(Xt-Kt<.982||te-Kt<-1.218||te+Kt>-1.032)){Ot=!1;break}}Ot&&u.add(tn,$t(c0,2).multiplyScalar(k(c0,.71,1.85)))}const D0=gt(2265067);for(let U0=0;U0<24;U0++){const[H0,at]=n0(Be,1.143+k(D0,-.012,.012),-1.541+k(D0,-.012,.012)),Mt=k(D0,.19,1.03);Wt(u,H0,-.001,at,-Mt,.55+k(D0,-.23,.305),k(D0,-.09,.09),k(D0,.073,.114)+.033*Mt,$t(D0,2).multiplyScalar(k(D0,.82,1.68)))}const K0=(U0,H0,at)=>{const[Mt,Et]=n0(Be,U0,H0);return new a0(Mt,at,Et)},V0=gt(22872330),z0=new a0,u0=(U0,H0,at,Mt)=>I(U0.x,U0.y,U0.z,H0.x,H0.y,H0.z,at,Mt),P0=[1.848,-1.073,1.288];let G0=K0(1.88,-1.146,.096);for(const[U0,H0,at,Mt]of[[1.831,-1.114,.39,.12],[1.879,-1.096,.75,.25],[1.809,-1.112,1.013,.19],[...P0,.41],[1.761,-1.031,1.552,.17],[1.923,-1.079,1.758,.26]]){const Et=K0(U0,H0,at);u0(G0,Et,.015,.011),G0=Et;for(let Bt=0;Bt<4;Bt++){const Tt=U0-Mt*(1-.45*Bt),Ot=Bt===0?-.963:k(V0,-1.09,-.976),_t=K0(Tt,Ot,at+k(V0,-.075,.156));u0(Et,_t,.007,.003);for(let Xt=0;Xt<Math.round(48*A);Xt++)z0.lerpVectors(Et,_t,V0()),Wt(i,z0.x,z0.y,z0.z,V0()*3,2.4*Xt,V0()*6,k(V0,.038,.081),$t(V0).multiplyScalar(k(V0,.92,1.64)));if(Bt===0&&(at<.4||at>1.2))for(let Xt=0;Xt<9;Xt++)z0.lerpVectors(Et,_t,k(V0,.7,1)),Wt(m,z0.x,z0.y,z0.z,2.4*Xt,V0()*6,V0()*6,k(V0,.023,.043),new Dt(.92,k(V0,.035,.14),.012))}}const I0=gt(22872358),A0=(U0,H0,at,Mt=1)=>{const Et=new a0,Bt=new a0,Tt=new a0,Ot=new a0,_t=new a0,Xt=new Ye;let te=I0()*Math.PI;for(const[Kt,se,he]of H0){const me=K0(Kt,se,he);u0(U0,me,at,.76*at),at*=.76,Et.subVectors(me,U0).normalize();const fe=.011/(A*U0.distanceTo(me));for(let we=fe*I0();we<1;we+=fe*k(I0,.49,1.69)){z0.lerpVectors(U0,me,we),te+=k(I0,.88,2.18),Bt.set(0,1,0),Math.abs(Et.y)>.93&&Bt.set(1,0,0),Bt.cross(Et).normalize().applyAxisAngle(Et,te);const eo=Mt*k(I0,.039,.067)*(.83+Math.min(.25,55*at));for(const ko of[-1,1]){Tt.copy(Bt).multiplyScalar(ko).applyAxisAngle(Et,k(I0,-.35,.35)),Tt.addScaledVector(Et,k(I0,.16,.85)),Tt.y+=k(I0,-.24,.42),Tt.normalize(),Ot.crossVectors(Tt,Et).normalize().applyAxisAngle(Tt,k(I0,-.89,.89)),Xt.makeBasis(Ot,Tt,_t.crossVectors(Ot,Tt)),Xt.scale(_t.setScalar(eo*k(I0,.72,1.07))).setPosition(z0);const as=$t(I0,I0()<.3?2:0).multiplyScalar(k(I0,.79,1.53));i.add(Xt,as)}}U0=me}return U0},R0=A0(K0(...P0),[[1.807,-1.274,1.372],[1.752,-1.483,1.318],[1.672,-1.627,1.263]],.008),O0=A0(R0,[[1.559,-1.551,1.168],[1.561,-1.464,1.029]],.005),ut=A0(R0,[[1.713,-1.636,1.093],[1.672,-1.616,.925]],.003);A0(O0,[[1.511,-1.397,.958],[1.423,-1.367,.892]],.003),A0(O0,[[1.559,-1.566,.907],[1.574,-1.533,.734]],.003);const tt=A0(K0(1.831,-1.114,.39),[[1.697,-1.119,.305],[1.618,-1.235,.352],[1.575,-1.316,.344],[1.479,-1.335,.314]],.006,.68),ft=A0(tt,[[1.323,-1.29,.289],[1.217,-1.283,.34]],.004);A0(tt,[[1.409,-1.422,.364],[1.295,-1.478,.298]],.003),A0(tt,[[1.606,-1.394,.396],[1.571,-1.411,.471]],.003),A0(ft,[[1.113,-1.236,.287],[1.067,-1.141,.277]],.003),A0(ft,[[1.177,-1.403,.337],[1.119,-1.488,.279]],.003),A0(ft,[[1.265,-1.169,.366],[1.319,-1.109,.313]],.003),A0(ut,[[1.686,-1.629,.821],[1.727,-1.606,.666]],.002),A0(ut,[[1.554,-1.54,.793],[1.531,-1.454,.692]],.002)}for(const L of ua){const[B,K,e0,$]=L;for(let r0=0;r0<3800*A;r0++){const s0=c(),c0=c(),T0=P0=>(1-c0)*(B[P0]+(K[P0]-B[P0])*s0)+c0*($[P0]+(e0[P0]-$[P0])*s0),f0=T0(0),D0=T0(1),K0=k(c,-.38,.38),V0=c()*6.28,z0=k(c,.035,.076),u0=$t(c,2);Math.hypot(f0+154.68,D0-61.42)<.445||Wt(w,f0,.098,D0,K0,V0,0,z0,u0)}}{const L=gt(23422539);for(let B=0;B<3;B++){const K=B*2.4;for(let e0=0;e0<5;e0++){const $=K+k(L,-.35,.39),r0=.094+.016*e0+k(L,-.007,.007),s0=new Uo(1,0);s0.scale(k(L,.013,.027),k(L,.007,.014),k(L,.021,.043)),s0.rotateY($+k(L,-.82,.82)),s0.translate(ht+r0*Math.sin($),.095,X0+r0*Math.cos($)),g.push(s0)}}for(let B=0;B<37;B++){const K=L()*Math.PI*2,e0=k(L,.137,.257),$=ht+e0*Math.sin(K),r0=X0+e0*Math.cos(K),s0=L()<.39,c0=Math.floor(k(L,3,8));for(let T0=0;T0<c0;T0++){const f0=s0?new Dt(.29,.19,.058):$t(L,2),D0=k(L,.022,.047);Wn.set(k(L,.43,1.26),K+T0*2.4,k(L,-.21,.21),"YXZ"),g1.set($+k(L,-.009,.009),.097,r0+k(L,-.009,.009)),en.set(D0*k(L,1.55,2.65),D0,D0),w.add(tn.compose(g1,_n.setFromEuler(Wn),en),f0.multiplyScalar(k(L,.61,1.32)))}}}for(const L of[-1,1]){const[B,K]=n0(Ae,-1.55,L*1.34);for(let r0=0;r0<24;r0++)Wt(d,B,Qt+.08,K,-k(j0,.14,.83),r0*2.4,0,k(j0,.65,1.42),$t(j0,0));const[e0,$]=n0(Ae,yo-1.65,L*.83);b.obox(e0,$,1,0,.013,.013,2.82,3.46),D(e0,2.78,$,.36,325,1,i,.075);for(let r0=0;r0<6;r0++){const s0=r0*2.39;for(let c0=0;c0<11;c0++)Wt(i,e0+Math.cos(s0)*.22,2.73-c0*.05,$+Math.sin(s0)*.22,2.1,s0+c0,0,.135,$t(j0,0))}}ot(-122.57,81.95,7.1),kt(-138.07,82.45,4.3,2.2,!0),kt(-142.07,86.45,5.7,3.4,!1),kt(-139.07,98.45,5.5,2.6,!1);for(const[L,B]of[[-138.53,90.98],[-138,92.04],[-137.45,93.42]])J(L,B,2.6);M0(-137.88,92.2,-134.84,98.71,1.44,.8);for(let L=0;L<32;L++){const B=L/32,K=-138.39+B*3.68,e0=90.36+B*8.22;D(K,k(j0,1.27,1.48),e0,k(j0,.21,.32),90,1,i,.085,{col:()=>new Dt(.71,.024,.04),frac:.085,sc:m,size:.057})}M0(-134.96,98.59,-136.61,99.59,1.42,.66);for(let L=0;L<9;L++)D(-134.95-L*.2,1.37,98.66+L*.12,.235,80,1,i,.08,{col:()=>new Dt(.71,.024,.04),frac:.09,sc:m,size:.055});const N0=J0();M0(-135.95,83.3,-125,82.1,1.15,.65),M0(-124.9,82.1,-118.3,83.5,1.14,.69),N0(),M0(-118.2,86.22,-117.1,93.57,1.04,.85),M0(-118.6,94.7,-127.7,100.67,.87,.62,.74);for(const[L,B]of[[-123.85,81.3],[-121.22,81.9],[-118.35,87.51],[-118.17,88.23]])J(L,B,2.38);kt(-112.4,84.9,5.7,3.3,!1),ot(-111.8,89.3,8.7),vt(-115.2,86.8,5.4);const Z0=gt(23612202);for(const L of[-1,1]){const B=(s0,c0,T0)=>{const[f0,D0]=n0(St,$e.a0+s0,L*c0);return[f0,yt+T0,D0]},K=B(.58,1.18,0),e0=B(.26,1.09,1.19),$=B(.205,.99,2.28);I(...K,...e0,.031,.019),I(...e0,...$,.019,.013);const r0=L>0?6:3;for(let s0=0;s0<r0;s0++){const c0=.24+.77*s0/(r0-1),T0=L>0&&(s0===2||s0===4||s0===5),f0=B(.095,c0+.08,2.47+Z0()*.055),D0=B(-.21,c0,T0?2.74+Z0()*.26:2.45+Z0()*.12);I(...$,...f0,.01,.007),I(...f0,...D0,.007,.004);const K0=B(-.25,c0-.08,D0[1]-yt-.16);I(...D0,...K0,.004,.002);for(const[V0,z0]of[[f0,D0],[D0,K0]])for(let u0=0;u0<29*A;u0++){const P0=Z0(),G0=V0[0]+P0*(z0[0]-V0[0]),I0=V0[1]+P0*(z0[1]-V0[1]),A0=V0[2]+P0*(z0[2]-V0[2]);Wt(i,G0,I0,A0,Z0()*3,u0*2.4,Z0()*6,k(Z0,.064,.125),$t(Z0,1).multiplyScalar(k(Z0,.78,1.68))),T0&&u0%4===0&&Wt(p,G0,I0,A0,Z0()*6,Z0()*6,Z0()*6,.078,vs(Z0))}}}const Q0=gt(2361),Rt=(L,B,K=.065)=>{const[e0,$]=n0(St,$e.a1-K,L);return[e0,yt+B,$]},Me=Rt(-.74,.65),Se=Rt(-.49,1.06);I(...Rt(-1.09,0,.2),...Me,.026,.018),I(...Me,...Se,.018,.012);for(const L of[-.96,-.69,-.38,-.16,.31,.72,.94]){const B=Rt(L*.78-.13,k(Q0,1.43,1.89)),K=Rt(L,k(Q0,1.94,2.24),.1);I(...Se,...B,.008,.005),I(...B,...K,.005,.002);for(let e0=0;e0<42*A;e0++){const $=Q0(),r0=B[0]+$*(K[0]-B[0]),s0=B[1]+$*(K[1]-B[1]),c0=B[2]+$*(K[2]-B[2]);Wt(i,r0,s0,c0,Q0()*3,e0*2.4,Q0()*6,k(Q0,.055,.098),$t(Q0,1))}}const ie=(L,B,K,e0,$,r0,s0)=>{const c0=B<0||L<0,T0=c0?.138:.385,f0=gt(s0),D0=new Uo(1,3),K0=D0.getAttribute("position"),V0=G0=>Math.sign(G0)*Math.pow(Math.abs(G0),c0?.47:.86),z0=T0+$*.42;for(let G0=0;G0<K0.count;G0++){const I0=K0.getX(G0),A0=K0.getY(G0),R0=K0.getZ(G0),O0=Math.sin(8*I0+4*A0+12*R0+s0),ut=B+e0*V0(R0),[tt,ft]=n0(w0,-L+K*V0(I0)+.0101*ut,ut);K0.setXYZ(G0,tt,z0+$*V0(A0)*(.58+.045*O0),ft)}D0.computeVertexNormals(),x.push(D0);const u0=new a0,P0=new a0;for(let G0=0;G0<r0*A;G0++){const I0=3*Math.floor(f0()*K0.count/3);if(u0.fromBufferAttribute(K0,I0).lerp(P0.fromBufferAttribute(K0,I0+1),f0()),u0.lerp(P0.fromBufferAttribute(K0,I0+2),1-Math.sqrt(f0())),u0.y<(c0?.198:T0+.004))continue;const A0=ee.smoothstep(u0.y,z0,T0+$),R0=$t(f0,1).multiplyScalar(k(f0,.65,1.28)+.46*A0);c0||R0.multiplyScalar(.68),R0.r*=1.18+.3*A0,Wt(f,u0.x,u0.y,u0.z,k(f0,.25,1.82),G0*2.4,f0()*6.28,k(f0,.036,c0?.063:.074),R0)}};ie(1.128,-1.347,.162,.382,.235,2950,28001),ie(1.38,-1.128,.205,.161,.224,1820,28002),ie(1.17,1.27,.16,.22,.13,400,29671),ie(1.46,1.55,.21,.18,.16,460,29672),ie(1.23,1.91,.19,.22,.19,510,29673);for(const[L,[B,K,e0,$]]of[[-1.33,.28,.121,.214],[-.94,.225,.133,.228],[-.55,.3,.141,.239],[-.09,.29,.117,.217],[.32,.23,.129,.215],[.77,.32,.134,.225],[1.27,.32,.12,.205]].entries())ie(-1.15,B,e0,K,$,610,21970+L);const qt=gt(2197),Ut=gt(2799),re=[],de=(L,B,K)=>{const[e0,$]=n0(w0,L+.0101*B,B);return new a0(e0,K,$)},ke=(L,B,K)=>{I(L.x,L.y,L.z,B.x,B.y,B.z,K?.005:.009,.002,K?M:re);const e0=new a0,$=Math.round((K?16:24)*A);for(let r0=0;r0<$;r0++){e0.lerpVectors(L,B,.09+.91*(r0+1)/$);const s0=K?k(Ut,.22,1.44):k(Ut,1.32,2.68),c0=K?k(Ut,.031,.068):k(Ut,.075,.148),T0=$t(Ut,1).multiplyScalar(k(Ut,.54,1.26));K?T0.multiply(new Dt(1.74,1.11,1.44)):T0.multiply(new Dt(1.48,1.23,1.06)),Wt(K?f:i,e0.x,e0.y,e0.z,s0,2.4*r0,Ut()*6.28,c0,T0)}};for(let L=0;L<28;L++){const B=-1.53+L*.112,K=de(1.15,B,.115),e0=de(k(qt,1.1,1.19),B,k(qt,.19,.28));I(K.x,K.y,K.z,e0.x,e0.y,e0.z,.014,.009);for(let $=0;$<6;$++){const r0=de(k(qt,1.01,1.3),B+k(qt,-.096,.096),k(qt,.34,.43)+.027*Math.cos(L*.45));ke(e0,r0,!0)}}const Ie=L=>t0(L.map(([B,K,e0,$])=>{const r0=de(B,K,e0),[s0,c0]=Pt(St,r0.x,r0.z);return[s0,c0,e0,$]}),re),Ee=[Ie([[1.612,-.787,.085,.092],[1.607,-.796,.138,.085],[1.586,-.814,.235,.062],[1.594,-.846,.36,.057],[1.57,-.87,.62,.05],[1.55,-.76,1.07,.056],[1.61,-.89,1.38,.036],[1.64,-1.23,1.57,.021],[1.59,-1.55,1.66,.009]]),Ie([[1.628,-.965,.09,.063],[1.632,-.974,.138,.058],[1.65,-.976,.217,.044],[1.643,-1.002,.33,.041],[1.65,-1.01,.48,.039],[1.62,-.84,.91,.042],[1.59,-.62,1.24,.037],[1.64,-.21,1.42,.028],[1.62,.36,1.29,.019],[1.66,.85,1.59,.014],[1.61,1.29,1.51,.007]])];Ie([[1.58,-.82,.27,.018],[1.529,-.78,.163,.029],[1.45,-.74,.113,.008]]),Ie([[1.59,-.82,.238,.016],[1.627,-.727,.149,.022],[1.66,-.66,.108,.006]]),Ie([[1.65,-.986,.231,.012],[1.594,-1.033,.154,.022],[1.519,-1.062,.108,.007]]),Ie([[1.65,-.977,.207,.014],[1.701,-.948,.15,.019],[1.744,-.92,.106,.006]]);const Xe=gt(21972799);for(const[L,B]of Ee.entries()){const K=L===0?11:31;for(let e0=0;e0<K;e0++){const $=B.getPointAt((L===0?.59:.38)+(L===0?.41:.62)*e0/(K-1)),[r0,s0]=Pt(w0,$.x,$.z),c0=de(k(qt,1.38,1.66),s0+k(qt,-.13,.13),$.y+k(qt,-.33,.26));ke($,c0,!1);const T0=$.clone().lerp(c0,.64);ke(T0,de(r0-.0101*s0-.12,s0+k(qt,-.16,.16),c0.y+.14),!1);const f0=2+Math.floor(4*Xe());for(let D0=0;D0<f0;D0++){const K0=$.clone().lerp(c0,k(Xe,.22,.98)),V0=de(k(Xe,1.26,1.62),s0+k(Xe,-.12,.12),K0.y+k(Xe,-.23,.09));ke(K0,V0,!1)}}}{const L=J1.walls.find(z0=>z0.id===Ws.sign.wall),[B,K]=L.points,e0=Jt(B,[K[0]-B[0],K[1]-B[1]]),$=(z0,u0,P0)=>{const[G0,I0]=n0(e0,z0,-L.thickness/2-P0);return new a0(G0,u0,I0)},r0=gt(23422286),s0=gt(22862342),c0=(z0,u0,P0,G0,I0)=>{I(z0.x,z0.y,z0.z,u0.x,u0.y,u0.z,P0,G0);const A0=new a0;for(let R0=0;R0<Math.round(I0*A);R0++){A0.lerpVectors(z0,u0,r0());const O0=$t(r0,1).multiplyScalar(k(r0,.85,1.72));Wt(i,A0.x,A0.y,A0.z,k(r0,.44,2.62),R0*2.4,k(r0,-.8,.8),k(r0,.041,.083),O0)}},T0=$(1.76,.064,.29),f0=$(1.65,.52,.139),D0=$(1.71,.93,.115),K0=$(1.44,1.34,.136);c0(T0,f0,.026,.019,8),c0(f0,D0,.019,.014,16),c0(D0,K0,.014,.009,25);const V0=[[K0,[[1.18,1.42],[.92,1.38],[.66,1.49],[.46,1.51],[.26,1.43]]],[K0,[[1.23,1.24],[.95,1.3],[.62,1.25],[.41,1.18],[.22,1.08]]],[D0,[[1.35,.84],[1.12,.87],[.92,.76],[.58,.69]]],[f0,[[1.42,.62],[1.15,.6],[.94,.52]]]];for(const[z0,u0]of V0){let P0=z0;for(const[G0,[I0,A0]]of u0.entries()){const R0=$(I0,A0,k(r0,.11,.195));c0(P0,R0,.009-.0014*G0,.006-.001*G0,G0===0?19:10);const O0=$(I0+.04,A0+k(r0,-.07,.054),k(r0,.2,.26));c0(R0,O0,.003,.001,12);const ut=A0>1?5:3;for(let tt=0;tt<ut;tt++){const ft=P0.clone().lerp(R0,(tt+.5)/ut),[U0]=Pt(e0,ft.x,ft.z),H0=$(U0+k(s0,-.035,.075),Math.min(1.51,ft.y+k(s0,-.108,.072)),k(s0,.206,.312));c0(ft,H0,.003,.001,29)}P0=R0}}for(let z0=0;z0<52;z0++){const u0=$(k(r0,1.42,1.95),.07,k(r0,.255,.36)),P0=$(k(r0,1.16,2.17),k(r0,.24,.56),k(r0,.15,.56));c0(u0,P0,.007,.002,23)}}{const L=gt(228719),B=gt(228759),K=new Uo(1,2),e0=K.getAttribute("position"),$=z0=>Math.sign(z0)*Math.pow(Math.abs(z0),.65);for(let z0=0;z0<e0.count;z0++){const u0=$(e0.getX(z0)),P0=$(e0.getY(z0)),G0=$(e0.getZ(z0)),[I0,A0]=n0(L0,-1.014+.29*u0,-.952+.052*G0),R0=.348-.045*u0+.014*Math.sin(7*u0+3*G0);e0.setXYZ(z0,I0,.052+(.5+.5*P0)*(R0-.052),A0)}K.computeVertexNormals(),x.push(K);for(const[z0,u0]of[[-.756,.304],[-.851,.337],[-1.024,.356],[-1.149,.378],[-1.26,.37]])for(let P0=0;P0<9;P0++){const[G0,I0]=n0(L0,z0+k(L,-.021,.021),k(L,-.974,-.935)),A0=P0%3-1,[R0,O0]=n0(L0,z0+k(L,-.038,.043),-.948+A0*.047+k(L,-.013,.013)),ut=u0+k(L,-.032,.023)-.022*Math.abs(A0);I(G0,0,I0,R0,ut,O0,.003,.001);for(let tt=0;tt<3;tt++)Wt(i,R0,ut,O0,k(L,.46,1.37),P0*1.84+tt*2.14,k(L,-.49,.49),k(L,.029,.048),$t(L,2))}const r0=new cs,s0=new a0,c0=new a0,T0=new a0,f0=new a0,D0=new a0,K0=new Ye,V0=gt(228764);for(let z0=0;z0<e0.count;z0+=3){r0.setFromAttributeAndIndices(e0,z0,z0+1,z0+2).getNormal(c0);const u0=-c0.x*L0.cx-c0.z*L0.cz,P0=c0.x*L0.ax+c0.z*L0.az,G0=Math.max(.09,u0,-P0,.87*c0.y),I0=Math.floor(5400*Math.sqrt(A)*r0.getArea()*G0+B());for(let A0=0;A0<I0;A0++){s0.lerpVectors(r0.a,r0.b,B()).lerp(r0.c,1-Math.sqrt(B()));const R0=s0.y<.177;if(R0&&(s0.y<.074||u0<.15))continue;const O0=R0?V0:B;T0.set(0,1,0),Math.abs(c0.y)>.95&&T0.set(1,0,0),T0.cross(c0).normalize().applyAxisAngle(c0,O0()*6.28).addScaledVector(c0,k(O0,.29,.96)).normalize(),f0.crossVectors(T0,c0).normalize().applyAxisAngle(T0,k(O0,-.64,.64)),K0.makeBasis(f0,T0,D0.crossVectors(f0,T0));const[ut,tt]=Pt(L0,s0.x,s0.z),ft=Math.min(k(O0,.037,.059),.88*(ut+1.356),.88*(-.818-tt)),U0=$t(O0,2).multiplyScalar(k(O0,.65,1.31)+.48*ee.smoothstep(s0.y,.21,.39));U0.r*=1.23,U0.b*=.63,i.add(K0.scale(D0.setScalar(ft)).setPosition(s0),U0)}}}{const L=gt(23582367),B=gt(21962245),K=(u0,P0,G0)=>{const[I0,A0]=n0(L0,u0,P0);return new a0(I0,G0,A0)},e0=u0=>{t0(u0.map(([A0,R0,O0,ut])=>{const[tt,ft]=Pt(St,...n0(L0,A0,R0));return[tt,ft,O0,ut]}),re);const[P0,G0,I0]=u0[u0.length-1];return K(P0,G0,I0)},$=(u0,P0,G0,I0)=>I(u0.x,u0.y,u0.z,P0.x,P0.y,P0.z,G0,I0,re);e0([[-1.35,.53,-.035,.072],[-1.354,.54,.18,.052],[-1.39,.49,.85,.043],[-1.36,.56,1.45,.038],[-1.45,.55,2.12,.045]]);const r0=e0([[-1.45,.55,2.12,.036],[-1.33,.56,2.36,.029],[-1.05,.47,2.66,.021]]),s0=e0([[-1.45,.55,2.12,.038],[-1.59,.63,2.43,.03],[-1.82,.65,2.85,.021]]),c0=e0([[-1.45,.55,2.12,.029],[-1.41,.67,2.53,.023],[-1.53,.87,3.08,.016]]),T0=[[r0,-.862,.51,2.72],[r0,-.96,.73,2.98],[r0,-1.18,.64,3.18],[r0,-1.29,.91,2.92],[r0,-1.33,.37,3.14],[c0,-1.13,1.09,3.22],[c0,-1.39,.82,3.435],[c0,-1.63,.51,3.43],[c0,-1.71,1.1,3.16],[c0,-1.89,.81,3.448],[s0,-1.66,.56,2.81],[s0,-1.93,.42,3.15],[s0,-2.18,.59,3.01],[s0,-2.12,.88,3.31],[s0,-2.02,1.09,2.94],[s0,-1.99,.56,2.76],[r0,-1.21,.65,2.635],[c0,-1.66,.69,3.2],[s0,-1.99,.59,3.3]],f0=new a0;for(const[u0,P0,G0,I0]of T0){const A0=K(P0,G0,I0);$(u0,A0,k(L,.009,.015),.006);for(let R0=0;R0<12;R0++){const O0=R0*2.4+k(L,-.44,.44),ut=k(L,.072,.213),tt=u0.clone().lerp(A0,k(L,.26,.98)),ft=I0+k(L,-.12,.186),U0=Math.max(Math.min(ft,tt.y)<2.98?.444:.22,G0+ut*Math.cos(O0)),H0=K(P0+ut*Math.sin(O0),U0,ft);$(tt,H0,.004,.002);const at=ee.smoothstep(ft,2.68,3.49),Mt=Math.round(42*A);for(let Et=0;Et<Mt;Et++){const Bt=Math.sqrt((Et+B())/Mt);f0.lerpVectors(tt,H0,Bt);const Tt=at*Bt,Ot=$t(B,B()<.39+.61*Tt?2:1).multiplyScalar(k(B,.73,1.48)+Tt*1.17);Ot.r*=1.05+.51*Tt,Wt(i,f0.x,f0.y,f0.z,k(B,.38,2.65)-.29*Tt,O0+2.4*Et,B()*6.28,k(B,.05,.091),Ot)}}}const D0=K(-1.64,.36,3.124),K0=K(-1.48,-.05,3.018),V0=K(-1.454,-.247,2.862);$(c0,D0,.014,.011),$(D0,K0,.011,.009),$(K0,V0,.009,.008);const z0=gt(21962248);for(const[u0,P0,G0,I0]of[[-1.21,-.246,2.775,.159],[-1.336,-.291,2.563,.142],[-1.634,-.258,2.649,.148],[-1.716,-.274,2.761,.142],[-1.153,-.264,2.647,.114],[-1.544,-.234,2.777,.166]]){const A0=K(u0,P0,G0);$(V0,A0,.007,.004);for(let R0=0;R0<7;R0++){const O0=2.4*R0,ut=V0.clone().lerp(A0,k(z0,.31,.98)),tt=K(u0+I0*Math.cos(O0),P0+.038*Math.sin(O0),G0+k(z0,-.107,.073));$(ut,tt,.003,.0015);const ft=Math.round(34*A);for(let U0=0;U0<ft;U0++){f0.lerpVectors(ut,tt,Math.sqrt((U0+z0())/ft));const H0=$t(z0,z0()<.39?2:1).multiplyScalar(k(z0,.73,1.48));Wt(i,f0.x,f0.y,f0.z,k(z0,.87,2.73),O0+U0*2.4,z0()*6.28,k(z0,.043,.079),H0)}}}}{const L=gt(21962287),B=gt(22872197),K=(V0,z0,u0)=>{const[P0,G0]=n0(L0,V0,-u0);return new a0(P0,z0,G0)},e0=(V0,z0,u0,P0)=>I(V0.x,V0.y,V0.z,z0.x,z0.y,z0.z,u0,P0),$=K(1.13,.31,.34),r0=K(1.19,1.39,.27),s0=K(1.04,1.67,.236),c0=K(.82,2.08,.268);e0($,r0,.032,.022),e0(r0,s0,.022,.016),e0(s0,c0,.016,.011);const T0=[[c0,[[.73,2.39],[.54,2.61],[.31,2.68],[.09,2.63],[-.12,2.73],[-.39,2.67]]],[c0,[[.93,2.33],[1.19,2.46],[1.43,2.52],[1.77,2.41]]],[s0,[[.81,1.92],[.69,1.86],[.65,1.61]]],[r0,[[1.41,1.63],[1.55,1.84],[1.84,1.98]]],[c0,[[.66,2.21],[.565,2.06],[.57,1.9],[.61,1.76]]],[c0,[[.76,2.33],[.62,2.51],[.37,2.58],[.06,2.58],[-.28,2.6],[-.63,2.49]]],[s0,[[1.32,1.84],[1.55,2.04],[1.71,2.16],[1.96,2.07]]]];for(const[V0,z0]of T0){let u0=V0;for(const[P0,[G0,I0]]of z0.entries()){const A0=K(G0,I0,k(L,.295,.359));e0(u0,A0,.011-.0015*P0,.009-.0014*P0);const R0=I0>2.3?10:4;for(let O0=0;O0<R0;O0++){const ut=u0.clone().lerp(A0,(O0+.5)/R0),tt=K(G0+k(L,-.018,.098),I0+k(L,Math.abs(G0)<.46?-.01:-.075,.132),k(L,.326,.459));e0(ut,tt,.004,.0018);const ft=new a0;for(let H0=0;H0<Math.round(9*A);H0++)ft.lerpVectors(ut,tt,B()),Wt(i,ft.x,ft.y,ft.z,k(B,.42,2.41),H0*2.4,B()*6.28,k(B,.048,.103),$t(B,1));if(O0%4===0)continue;const U0=vs(B);for(let H0=0;H0<Math.round(13*A);H0++)ft.lerpVectors(ut,tt,k(B,.42,1)),Wt(p,ft.x,ft.y,ft.z,B()*6,B()*6,B()*6,k(B,.027,.059),U0.clone().multiplyScalar(k(B,.65,1.34)))}u0=A0}}const f0=gt(228741),D0=gt(219641),K0=[[c0,[[.71,2.27],[.53,2.48],[.29,2.58],[.03,2.63],[-.24,2.57],[-.48,2.55],[-.67,2.61],[-.86,2.49],[-1.03,2.34]]],[c0,[[1.02,2.24],[1.29,2.27],[1.53,2.41],[1.84,2.31]]],[s0,[[1.22,1.88],[1.44,2.11],[1.78,2.18]]],[s0,[[.87,1.78],[1.03,2.02],[1.26,2.16],[1.53,2.12]]],[c0,[[.96,2.31],[.88,2.56],[.69,2.62],[.47,2.65],[.24,2.68],[.014,2.59],[-.18,2.67],[-.42,2.65],[-.65,2.54]]],[c0,[[.61,2.34],[.49,2.52],[.23,2.56],[.04,2.57],[-.21,2.55],[-.43,2.56]]],[c0,[[.71,2.27],[.68,2.44],[.88,2.51],[1.07,2.44]]]];for(const[V0,z0]of K0){let u0=V0;for(const[P0,G0]of z0){const I0=K(P0,G0,k(f0,.355,.452));e0(u0,I0,u0===V0?.016:.01,.007);for(let A0=0;A0<8;A0++){const R0=u0.clone().lerp(I0,(A0+.5)/8),[O0]=Pt(L0,R0.x,R0.z),ut=k(f0,-.132,.205),tt=K(O0+k(f0,-.094,.094),Math.max(Math.abs(O0)<.6?2.56:0,R0.y+ut),k(f0,.367,.592));e0(R0,tt,.004,.0015);const ft=new a0;for(let U0=0;U0<Math.round(24*A);U0++)ft.lerpVectors(R0,tt,D0()),Wt(i,ft.x,ft.y,ft.z,k(D0,.32,2.7),U0*2.4,D0()*6,k(D0,.046,.091),$t(D0).multiplyScalar(k(D0,.86,1.72)));if(f0()<.17)for(let U0=0;U0<6;U0++)ft.lerpVectors(R0,tt,k(D0,.7,1)),Wt(p,ft.x,ft.y,ft.z,D0()*6,D0()*6,D0()*6,k(D0,.026,.051),vs(D0))}u0=I0}}}{const L=gt(22872196),B=new Uo(1,7),K=B.getAttribute("position"),e0=u0=>Math.sign(u0)*Math.pow(Math.abs(u0),.58);for(let u0=0;u0<K.count;u0++){const P0=K.getX(u0),G0=K.getY(u0),I0=K.getZ(u0),A0=.014*Math.sin(13*P0+9*I0+8*G0),R0=e0(G0),O0=.068*Math.sin(5*P0+1.7*I0)+.044*Math.cos(8*I0-3*P0),ut=.86+.545*R0+(.5+.5*R0)*O0,tt=ee.smoothstep(R0,-.96,-.08),ft=ee.smoothstep(ut,.427,.62),U0=ft*ee.smoothstep(P0,-.14,.75),H0=1.145+.125*tt+e0(P0)*(.47+.111*tt+A0-.055*R0*R0)+U0*(.269-.062*R0+.026*Math.cos(8*I0+4*G0)),at=-.56-.04*tt+e0(I0)*(.291+.024*tt+A0-.052*R0*R0)-ft*(.042+.029*Math.max(0,-I0))-.026*U0,[Mt,Et]=n0(L0,H0,at);K.setXYZ(u0,Mt,ut,Et)}B.computeVertexNormals(),x.push(B);const $=new a0,r0=new a0,s0=u0=>{const P0=3*Math.floor(u0()*K.count/3);$.fromBufferAttribute(K,P0).lerp(r0.fromBufferAttribute(K,P0+1),u0()),$.lerp(r0.fromBufferAttribute(K,P0+2),1-Math.sqrt(u0()))};for(let u0=0;u0<Math.round(4900*A);u0++){if(s0(L),$.y<.522)continue;const P0=ee.smoothstep($.y,.34,1.4),G0=$t(L,2).multiplyScalar(k(L,.75,1.46)+P0*.69);Wt(i,$.x,$.y,$.z,k(L,.12,2.36),u0*2.4,L()*6.28,k(L,.052,.082),G0)}const c0=gt(22872143);for(let u0=0;u0<38;u0++){const P0=.783+.835*(u0+c0())/38,G0=.303*ee.smoothstep(P0,1.4,1.61),[I0,A0]=n0(L0,P0,k(c0,-.909,-.849)),[R0,O0]=n0(L0,P0+G0+k(c0,-.07,.117),k(c0,-.995,-.944)),ut=k(c0,.524,.736),tt=.471;I(I0,.349,A0,I0,tt,A0,.006,.004),I(I0,tt,A0,R0,ut,O0,.004,.002);for(let ft=0;ft<Math.round(37*A);ft++){const U0=c0(),H0=$t(c0,c0()<.44?2:0).multiplyScalar(k(c0,.82,1.51));Wt(f,I0+U0*(R0-I0),tt+U0*(ut-tt),A0+U0*(O0-A0),k(c0,.31,2.24),ft*2.4,c0()*6,Math.min(.82*(tt+U0*(ut-tt)-.425),k(c0,.043,.079)),H0)}}const T0=gt(25402196),f0=gt(21962286);for(let u0=0;u0<340;u0++){s0(f0);const[P0,G0]=Pt(L0,$.x,$.z);if($.y<.76||P0>.89||G0>-.51)continue;const[I0,A0]=n0(L0,Math.max(.592,P0-k(f0,.08,.175)),G0-.066),R0=$.y+k(f0,-.018,.131);I($.x,$.y,$.z,I0,R0,A0,.005,.002);for(let O0=0;O0<Math.round(15*A);O0++){const ut=f0();Wt(f,$.x+(I0-$.x)*ut,$.y+(R0-$.y)*ut,$.z+(A0-$.z)*ut,k(f0,.27,2.1),O0*2.4,f0()*6,k(f0,.045,.073),$t(f0,2))}if(u0%2)for(let O0=0;O0<5;O0++)Wt(f,I0,R0,A0,f0()*6,O0*2.4,f0()*6,k(f0,.023,.045),$t(T0,2))}const D0=gt(21962327);for(let u0=0;u0<192;u0++){s0(D0);const[P0,G0]=Pt(L0,$.x,$.z);if($.y<.55||G0>-.77&&$.y<1.25)continue;const[I0,A0]=n0(L0,P0+k(D0,-.024,.024),Math.max(-1.023,G0-(G0<-.77?.044:.016))),R0=$.y+k(D0,.012,.061);I($.x,$.y,$.z,I0,R0,A0,.004,.002);const O0=3+Math.floor(D0()*4),ut=G0<-.83&&P0>.89&&R0>.77&&R0<1.24&&(P0>1.58||u0%2===0),tt=Math.abs(P0-.85)<.035&&R0>1.3&&R0<1.4&&G0>-.86&&G0<-.68||Math.abs(P0-1.71)<.08&&R0>1.37&&G0>-.8&&G0<-.71;for(let ft=0;ft<O0;ft++){const U0=k(D0,.68,1.25),H0=ut?new Dt(.49*U0,.63*U0,.99*U0):$t(T0,2).multiplyScalar(U0);tt&&H0.setRGB(.42*U0,.56*U0,.95*U0),Wt(ut?m:f,I0,R0,A0,k(D0,.15,2.45),ft*2.4+u0,D0()*6.28,k(D0,.021,.044),H0)}}const K0=gt(22872146),V0=new l2,z0=new cs;V0.direction.set(L0.cx,0,L0.cz);for(const[u0,P0]of[[1.84,.6],[1.79,.7],[1.57,.89],[1.41,1.06],[1.32,1.19],[1.24,.994],[1.15,.814],[1.04,1.117],[.96,1.02],[.891,1.093],[.803,.986],[.776,.575]]){const[G0,I0]=n0(L0,u0+k(K0,-.036,.051),-1.12);V0.origin.set(G0,P0-.052,I0);let A0=1/0;for(let tt=0;tt<K.count;tt+=3)z0.setFromAttributeAndIndices(K,tt,tt+1,tt+2),V0.intersectTriangle(z0.a,z0.b,z0.c,!1,r0)&&(A0=Math.min(A0,r0.distanceTo(V0.origin)));if(!Number.isFinite(A0))continue;V0.at(A0,$);const[R0,O0]=n0(L0,u0,k(K0,-1.026,-1.011));I($.x,$.y,$.z,R0,P0,O0,.0038,.002);for(let tt=0;tt<8;tt++){const ft=(tt+K0())*.096,U0=$t(K0,2).multiplyScalar(k(K0,.83,1.38));Wt(f,$.x+ft*(R0-$.x),$.y+ft*(P0-$.y),$.z+ft*(O0-$.z),k(K0,.33,2.18),tt*2.4,K0()*6,k(K0,.029,.046),U0)}const ut=4+Math.floor(4*K0());for(let tt=0;tt<ut;tt++){const ft=2.4*tt,U0=.025*Math.sqrt(tt/ut),[H0,at]=n0(L0,u0+U0*Math.cos(ft),-1.036),Mt=P0+U0*Math.sin(ft);I(R0,P0,O0,H0,Mt,at,.0016,.001);const Et=k(K0,.89,1.38);Wt(m,H0,Mt,at,k(K0,.69,1.84),k(K0,-.43,1.44),ft,k(K0,.016,.027),new Dt(.46*Et,.61*Et,1.04*Et))}}}{const L=L0,B=gt(21962287),K=gt(2287591),e0=new Uo(1,4),$=e0.getAttribute("position"),r0=P0=>Math.sign(P0)*Math.pow(Math.abs(P0),.66);for(let P0=0;P0<$.count;P0++){const G0=$.getX(P0),I0=$.getY(P0),A0=$.getZ(P0),R0=.018*Math.sin(7*G0+9*A0+5*I0),O0=1-.24*ee.smoothstep(I0,-.36,.91),[ut,tt]=n0(L,-1-.035*I0+r0(G0)*(.251+R0)*O0,-.43+r0(A0)*(.134+R0)*O0);$.setXYZ(P0,ut,.815+r0(I0)*(.462+R0)-.044*G0+.028*A0,tt)}e0.computeVertexNormals(),x.push(e0);const s0=e0.getAttribute("normal"),c0=new a0,T0=new a0,f0=new a0,D0=new a0,K0=new a0,V0=new a0,z0=new Ye,u0=new cs;for(let P0=0;P0<$.count;P0+=3){u0.setFromAttributeAndIndices($,P0,P0+1,P0+2),f0.fromBufferAttribute(s0,P0);const G0=-f0.x*L.cx-f0.z*L.cz,I0=.18+.82*ee.smoothstep(G0,-.45,.68),A0=Math.floor(u0.getArea()*I0*2950*Math.sqrt(A)+B());for(let R0=0;R0<A0;R0++){if(c0.lerpVectors(u0.a,u0.b,B()).lerp(u0.c,1-Math.sqrt(B())),c0.y<.458)continue;D0.set(0,1,0),Math.abs(f0.y)>.94&&D0.set(1,0,0),D0.cross(f0).normalize().applyAxisAngle(f0,B()*Math.PI);const O0=ee.smoothstep(c0.y+k(B,-.108,.108),.68,1.32),ut=ee.smoothstep(.55*f0.y+.36*G0+k(K,-.42,.42),-.25,.93),tt=$t(B,2).multiplyScalar(k(B,.58,1.12)+.72*ut+.19*O0);tt.r*=1.08+.34*ut,tt.b*=.61,c0.y>1.17&&B()<.1&&tt.setRGB(.37,.13,.036);for(const ft of[-1,1]){K0.copy(D0).multiplyScalar(ft).applyAxisAngle(f0,k(K,-.51,.51)).addScaledVector(f0,k(B,.26,1.08)),K0.y+=k(B,-.27,.31)+.54*O0,K0.normalize(),V0.crossVectors(K0,f0).normalize().applyAxisAngle(K0,k(B,-.78,.78)),z0.makeBasis(V0,K0,T0.crossVectors(V0,K0));const U0=k(B,.03,.051+.007*O0)*(.93+.18*ut)*ee.smoothstep(c0.y,.39,.49);z0.scale(T0.set(U0*k(K,.68,1.05),U0,U0)).setPosition(c0),f.add(z0,tt.clone().multiplyScalar(k(B,.64,1.26)))}}}}M0(-138.08,90.62,-137.92,92.25,1.44,.8);for(const L of F5)M0(...L.from,...L.to,L.height,L.depth);for(const L of N5)Y0(...L.at,L.height,L.crown,L.lean);const io=[i.build("leaves"),f.build("hedge-leaves"),d.build("big-leaves"),p.build("bougainvillea"),m.build("flowers"),h.build("fan-palms"),r.build("feather-palms"),l.build("feathery-trees"),u.build("blades"),w.build("lawn-tufts"),v.build("fallen-petals"),z.build("dry-leaves"),S.build("herbs"),x0.build("elena-straps")];if(b.vertexCount){const L=new Yt(b.build(),e.ironBlack);L.castShadow=!0,L.receiveShadow=!0,a.add(L)}for(const L of io)L&&a.add(L);const He=(L,B,K)=>{if(!L.length)return;const e0=rn(L),$=new Yt(e0,B);$.castShadow=!0,$.receiveShadow=!0,$.name=K,a.add($)};return He(M,e.bark,"trunks"),P.length&&He(P,ia(new Dt(.064,.055,.046),"elena-east-bark"),"elena-east-wood"),re.push(...m0),He(re,ia(new Dt(.31,.245,.18),"cervantes-trained-bark"),"cervantes-trained-wood"),He(E,e.palmBark,"palm-trunks"),He(q,e.foliageCore,"hedge-cores"),He(x,e.foliageCore,"foliage-cores"),He(g,e.soilMound,"soil-mounds"),{group:a,obstacles:G,emitters:T}}function rn(e){const o=[],t=[],s=[],n=[];for(const c of e){const i=(c.index,c),f=o.length/3,d=i.getAttribute("position"),p=i.getAttribute("normal"),m=i.getAttribute("uv");for(let h=0;h<d.count;h++)o.push(d.getX(h),d.getY(h),d.getZ(h)),p?t.push(p.getX(h),p.getY(h),p.getZ(h)):t.push(0,1,0),m?s.push(m.getX(h),m.getY(h)):s.push(0,0);if(i.index)for(let h=0;h<i.index.count;h++)n.push(i.index.getX(h)+f);else for(let h=0;h<d.count;h++)n.push(f+h);c.dispose()}const a=new Fo;return a.setAttribute("position",new be(o,3)),a.setAttribute("normal",new be(t,3)),a.setAttribute("uv",new be(s,2)),a.setIndex(o.length/3>65535?new Cr(n,1):new Lr(n,1)),a.computeBoundingSphere(),a}let Je=[],Tn=[];function $o(e,o,t,s,n=28){const a=new Br(e.map(([c,i])=>new We(c,i)),n);return a.translate(o,t,s),a}function vc(e,o,t=0){for(const s of Lo)if(Ns(s,e,o).d<=s.hw+t)return!0;for(const s of lo)if(wo(s,e,o,t))return!0;return e>Zt.x0-t&&e<Zt.x1+t&&o>Zt.z0-t&&o<Zt.z1+t}function oh(){const e=[];for(const t of Lo)for(const s of t3(t,t.front))e.push([vo(s)]);e.push([vo(xe(St,-2.6,Eo+.01,-Ct-.3,Ct+.3))]);for(const{side:t,bays:s}of $n)for(const n of s)e.push([vo(xe(St,n-mn/2-.04,n+mn/2+.04,t*(Ct+.25),t*(Ct+S1+.12)))]);e.push([vo(xe(St,Te.a0,Te.a1,-Te.hw,Te.hw))]),e.push([vo(xe(St,$e.a0-.01,$e.a1+.3,-1.7-.32,$e.hw+.32))]),e.push([vo(xe(Le,-1,Mo+1.05,-ve-.3,ve+.3))]),e.push([vo([[Zt.x0,Zt.z0],[Zt.x1,Zt.z0],[Zt.x1,Zt.z1],[Zt.x0,Zt.z1]])]);for(const t of ua)e.push([vo(t)]);e.push([vo(qc)]),e.push([vo(xe(I1,-.4,4.55,-.6,.6))]),e.push([vo(xe(Ae,-1.2,yo+1.3,-1.65,1.65))]);const o=[];for(let t=0;t<20;t++)o.push([-145.08+Math.cos(t/20*Math.PI*2)*3.2,52.69+Math.sin(t/20*Math.PI*2)*3.2]);return e.push([vo(o)]),e}function vo(e){const o=e.map(n=>[n[0],n[1]]),t=o[0],s=o[o.length-1];return(t[0]!==s[0]||t[1]!==s[1])&&o.push([t[0],t[1]]),o}function kr(e,o,t){for(const s of e){if(!_e(o,t,s[0]))continue;let n=!1;for(let a=1;a<s.length;a++)_e(o,t,s[a])&&(n=!0);if(!n)return!0}return!1}function ns(e){return(o,t,s,n,a,c,i)=>{const f=(t+s)/2,d=(n+a)/2,p=e.p[0]+e.d[0]*f+e.n[0]*d,m=e.p[1]+e.d[1]*f+e.n[1]*d;o.obox(p,m,e.d[0],e.d[1],Math.abs(s-t),Math.abs(a-n),c,i)}}function sh(e,o,t,s,n,a){const c=(r,u)=>[o.p[0]+o.d[0]*r+o.n[0]*u,o.p[1]+o.d[1]*r+o.n[1]*u],i=c(t,.02),f=c(s,.02),d=c(s,a),p=c(t,a),m=n-a*.38;e.awning.quad([i[0],n,i[1]],[p[0],m,p[1]],[d[0],m,d[1]],[f[0],n,f[1]]),e.awning.quad([p[0],m,p[1]],[p[0],m-.2,p[1]],[d[0],m-.2,d[1]],[d[0],m,d[1]]);const h=ns(o);for(const r of[t+.05,s-.05])h(e.ironB,r-.01,r+.01,0,a,m-.02,m)}function nh(e,o,t,s,n){const a=ns(o),c=n/2;Ss(e,a,t,.85,s+.1,s+2.15),a(e.timberDark,t-c,t+c,0,.95,s-.12,s);for(const u of[t-c+.1,t,t+c-.1])a(e.timberDark,u-.05,u+.05,0,.85,s-.3,s-.12);a(e.timber,t-c,t+c,.88,.95,s+.95,s+1);for(let u=t-c+.04;u<=t+c-.03;u+=.12)a(e.ironB,u-.009,u+.009,.9,.92,s,s+.95);for(const u of[-1,1]){a(e.timber,t+u*c-.035,t+u*c+.035,0,.95,s+.95,s+1);for(let l=.08;l<.9;l+=.12)a(e.ironB,t+u*c-.009,t+u*c+.009,l-.009,l+.009,s,s+.95)}const i=(u,l)=>[o.p[0]+o.d[0]*u+o.n[0]*l,o.p[1]+o.d[1]*u+o.n[1]*l],f=s+2.55,d=i(t-c-.15,0),p=i(t+c+.15,0),m=i(t+c+.15,1.15),h=i(t-c-.15,1.15),r=Math.hypot(1.15,.42);e.roof.quadUV([h[0],f-.42,h[1]],[m[0],f-.42,m[1]],[p[0],f,p[1]],[d[0],f,d[1]],[0,0],[n+.3,0],[n+.3,r],[0,r]),e.soffit.quad([d[0],f-.05,d[1]],[p[0],f-.05,p[1]],[m[0],f-.46,m[1]],[h[0],f-.46,h[1]]),a(e.terra,t-c-.15,t+c+.15,1.08,1.15,f-.5,f-.42);for(const u of[-1,1])a(e.timberDark,t+u*(c+.05)-.05,t+u*(c+.05)+.05,0,1.05,f-.5,f-.42),a(e.timberDark,t+u*(c+.05)-.04,t+u*(c+.05)+.04,0,.08,f-1.1,f-.42)}function ah(){const e=document.createElement("canvas");e.width=e.height=128;const o=e.getContext("2d");o.fillStyle="#eee0c3",o.fillRect(0,0,128,128),o.fillStyle=o.strokeStyle="#142354",o.lineJoin=o.lineCap="round",o.fill(new Path2D("M37 91 Q30 78 43 69 L53 63 Q46 48 58 42 L55 31 L67 33 L74 26 L83 31 L96 31 L95 40 L83 44 L84 54 L74 56 Q65 66 67 76 L57 89 L51 99 L59 100 L61 106 L39 106 L44 88 Z")),o.lineWidth=7,o.stroke(new Path2D("M40 78 C4 67 52 47 30 31 C16 22 11 46 25 43 M68 51 Q81 61 92 53 L104 48 M64 57 Q73 77 87 70 L100 65 M58 79 L72 91 L86 89")),o.lineWidth=4,o.stroke(new Path2D("M98 51 L102 43 M98 66 L103 70 M81 89 L86 84 M23 39 L28 48")),o.fillStyle="#ecdfbd",o.fillRect(77,34,4,3),o.translate(64,64);for(let s=0;s<4;s++)o.rotate(Math.PI/2),o.stroke(new Path2D("M-54 -42 Q-57 -56 -42 -54 M-47 -47 L-44 -44"));const t=new P1(e);return t.colorSpace=kc,t.anisotropy=4,It({key:"elena-lion",physical:!0,params:{map:t},surface:`PS pilotSurface(vec3 wp,vec2 uv,vec3 wn) {
      PS s=newPS(); s.rough=.38; s.clear=.46; s.ccRough=.19;
      s.height=.00025*vnoise(wp*130.); return s;
    }`})}function Ka(e,o,t,s,n=e.pane){const a=s-.51,[c,i]=n0(o,t,0);for(const f of[-.077,.077])for(const d of[-.077,.077])Ft(e.ironB,o,t+f-.006,t+f+.006,d-.006,d+.006,a,a+.245);if(o===St){Je.push($o([[0,0],[.017,0],[.019,.007],[.017,.012],[.021,.032],[.021,.043]],c,a+.202,i));for(const[m,h]of[[.252,.132],[.28,.084],[.345,.019]])Je.push(new on(h,.004,6,24).rotateX(Math.PI/2).translate(c,a+m,i));const f=xe(o,t-.074,t+.074,-.074,.074);for(let m=0;m<f.length;m++){const[h,r]=f[m],[u,l]=f[(m+1)%f.length];n.quad([h,a,r],[u,a,l],[u,a+.244,l],[h,a+.244,r])}e.ironB.horizontal(xe(o,t-.083,t+.083,-.083,.083),a+.244,!1);let d=xe(o,t-.09,t+.09,-.09,.09),p=a-.012;for(const[m,h]of[[.082,.018],[.074,.018],[.069,.026],[.032,.041],[.023,.041]]){const r=xe(o,t-m,t+m,-m,m);for(let u=0;u<4;++u){const l=(u+1)%4;e.ironB.quad([d[u][0],p,d[u][1]],[d[l][0],p,d[l][1]],[r[l][0],a-h,r[l][1]],[r[u][0],a-h,r[u][1]])}d=r,p=a-h}e.ironB.horizontal(d,p,!1)}else Ft(e.pane,o,t-.074,t+.074,-.074,.074,a,a+.245);Ft(e.ironB,o,t-.09,t+.09,-.09,.09,a-.012,a+.01),Je.push($o([[0,0],[.134,0],[.13,.014],[.07,.041],[.02,.095],[.011,.106],[.011,.23],[.054,.245],[.06,.265]],c,a+.245,i)),o===St?Je.push($o([[0,0],[.009,.004],[.013,.011],[.009,.019],[.022,.026],[.022,.031]],c,a-.07,i)):Je.push($o([[0,0],[.015,.012],[.013,.032],[.083,.06],[.09,.068]],c,a-.07,i))}function Pr(e,o,t,s,n,a,c,i){const f=[o.d[0]*Math.cos(c)*i+o.n[0]*Math.sin(c),o.d[1]*Math.cos(c)*i+o.n[1]*Math.sin(c)],d=o.p[0]+o.d[0]*t+o.n[0]*.03,p=o.p[1]+o.d[1]*t+o.n[1]*.03,m=d+f[0]*(s/2),h=p+f[1]*(s/2),r=[f[0]*i,f[1]*i];e.timber.obox(m,h,r[0],r[1],s,.035,n,n+.06),e.timber.obox(m,h,r[0],r[1],s,.035,a-.06,a);for(const u of[-1,1])e.timber.obox(m+f[0]*u*(s/2-.025),h+f[1]*u*(s/2-.025),r[0],r[1],.05,.035,n,a);for(let u=n+.08;u<a-.08;u+=.055)e.timber.obox(m,h,r[0],r[1],s-.08,.026,u,u+.035)}function Do(e,o,t,s,n,a,c,i=e.timber){o(i,t,t+.05,c,c+.035,n,a),o(i,s-.05,s,c,c+.035,n,a),o(i,t,s,c,c+.035,n,n+.06),o(i,t,s,c,c+.035,a-.06,a);for(let d=n+.08;d<a-.08;d+=.055)o(i,t+.04,s-.04,c+.005,c+.035-.004,d,d+.035)}function pa(e,o,t,s,n,a,c,i=!1){const f=s/2+.06,d=.016,p=i?-.005:.01;for(let m=t-f+.05;m<=t+f-.04;m+=.105)o(e.ironG,m-d/2,m+d/2,c-d,c,n-.02,a+.02);for(const m of[n+.05,(n+a)/2,a-.05])o(e.ironG,t-f,t+f,c-d*1.4,c+.004,m-.012,m+.012),o(e.ironG,t-f-.01,t-f+.01,p,c,m-.01,m+.01),o(e.ironG,t+f-.01,t+f+.01,p,c,m-.01,m+.01);if(i)for(const m of[t-f,t+f])o(e.ironG,m-.008,m+.008,c-d,c,n-.02,a+.02);else for(let m=n+.2;m<a-.1;m+=.3)o(e.ironG,t-f-.008,t-f+.008,.02,c,m-.008,m+.008),o(e.ironG,t+f-.008,t+f+.008,.02,c,m-.008,m+.008);o(e.painted,t-f-.08,t+f+.08,0,c+.07,a+.03,a+.1),o(e.painted,t-f-.04,t+f+.04,0,c+.04,a+.1,a+.15),o(e.terra,t-f-.05,t+f+.05,0,c+.05,n-.1,n-.03)}function Ss(e,o,t,s,n,a){const c=s/2,i=.17;o(e.glass,t-c,t+c,-.02,.006,n,a),o(e.painted,t-c-.12,t-c,0,i,n-.02,a+.12),o(e.painted,t+c,t+c+.12,0,i,n-.02,a+.12),o(e.painted,t-c-.12,t+c+.12,0,i,a,a+.12),o(e.painted,t-c-.17,t+c+.17,0,i-.03,a+.12,a+.17),o(e.timberDark,t-.02,t+.02,0,.02,n,a),o(e.timberDark,t-c,t+c,0,.02,n+(a-n)*.62,n+(a-n)*.62+.04),o(e.terra,t-c-.14,t+c+.14,0,i+.07,n-.06,n),o(e.painted,t-c-.1,t+c+.1,0,i-.02,n-.11,n-.06)}function ch(e,o,t,s,n){const a=s/2,c=2.12,i=n()<.7?e.timber:e.timberDark;o(i,t-a,t+a,-.04,0,0,c);const f=s>1.15?2:1,d=s/f;for(let p=0;p<f;p++){const m=t-a+p*d;for(let h=0;h<3;h++){const r=.18+h*.64;o(i,m+.09,m+d-.09,0,.022,r,r+.52)}o(e.ironB,m+d*(p===0?.85:.15)-.015,m+d*(p===0?.85:.15)+.015,0,.06,1,1.06)}o(e.timberDark,t-a-.09,t-a,-.04,.1,0,c+.09),o(e.timberDark,t+a,t+a+.09,-.04,.1,0,c+.09),o(e.timberDark,t-a-.09,t+a+.09,-.04,.1,c,c+.09),o(e.painted,t-a-.24,t-a-.09,0,.2,0,c+.24),o(e.painted,t+a+.09,t+a+.24,0,.2,0,c+.24),o(e.painted,t-a-.24,t+a+.24,0,.2,c+.09,c+.24),o(e.terra,t-a-.05,t+a+.05,0,.34,0,.11),o(e.ceramic,t+a+.32,t+a+.54,0,.015,1.55,1.72),o(e.coir,t-a+.08,t+a-.08,.36,.86,0,.018),o(e.timberDark,t-a+.06,t+a-.06,.34,.36,0,.02),o(e.painted,t-a-.4,t-a-.32,0,.025,1.18,1.28),o(e.painted,t-a-.385,t-a-.335,0,.012,1.28,2.2),n()<.55&&(o(e.ironG,t+a+.3,t+a+.58,0,.1,1,1.32),o(e.ironB,t+a+.34,t+a+.54,.1,.106,1.24,1.26))}function Mi(e,o,t,s){o(e.painted,t-.13,t+.13,0,.03,s-.08,s+.08);for(let n=-2;n<=2;n++)o(e.ironB,t-.1,t+.1,0,.035,s+n*.028-.006,s+n*.028+.006)}function gc(e,o,t,s){o(e.painted,t-.045,t+.045,.04,.13,.12,s-.15);for(let n=.6;n<s-.3;n+=1.2)o(e.ironB,t-.06,t+.06,0,.05,n,n+.03);o(e.painted,t-.05,t+.12,.04,.16,0,.14),o(e.painted,t-.11,t+.11,0,.2,s-.22,s-.12),o(e.painted,t+.16,t+.42,0,.09,.55,.88)}function Si(e,o){if(Math.hypot(e[0]+158.36,e[1]-52.25)<.001&&Math.hypot(o[0]+161.82,o[1]-54.33)<.001)return"loggia";if(Math.hypot(e[0]+154.24,e[1]-50.96)<.001&&Math.hypot(o[0]+157.84,o[1]-53.13)<.001)return"casements"}function rh(e,o,t){const s=ns(o),n=(r,u,l=0)=>[o.p[0]+r*o.d[0]+l*o.n[0],u,o.p[1]+r*o.d[1]+l*o.n[1]],a=t?3.01:3.45,c=t?5.035:4.62,i=.1,f=-.17,d=t?.84:.76,p=t?.11:.98,m=p+d+(t?.3:.18),h=(r,u,l,w=l,x=o.H)=>{e.stucco.quadUV(n(u,w),n(r,l),n(r,x),n(u,x),[o.len-u,w],[o.len-r,l],[o.len-r,x],[o.len-u,x])};h(0,o.len,-.02,-.02,a),h(0,p,a),h(p+d,m,a),h(m+d,o.len,a);for(const r of[p,m]){const u=r+d;e.stucco.quad(n(r,a,f),n(r,a),n(r,c),n(r,c,f)),e.stucco.quad(n(u,a),n(u,a,f),n(u,c,f),n(u,c)),s(e.painted,r,u,f,.018,a-.036,a),e.painted.quad(n(r,a-.036),n(r,a-.036,.018),n(u,a-.036,.018),n(u,a-.036));const l=v=>c+4*i*v*(1-v);for(let v=0;v<12;v++){const z=r+d*v/12,S=r+d*(v+1)/12,y=l(v/12),b=l((v+1)/12);h(z,S,y,b),e.stucco.quad(n(z,y,f),n(z,y),n(S,b),n(S,b,f)),e.timberDark.quad(n(S,c-.04,f),n(z,c-.04,f),n(z,y,f),n(S,b,f))}e.glass.quad(n(u,a,f),n(r,a,f),n(r,c-.04,f),n(u,c-.04,f)),s(e.timberDark,r,u,f,-.08,c-.055,c-.024),e.timberDark.quad(n(r,c-.055,f),n(r,c-.055,-.08),n(u,c-.055,-.08),n(u,c-.055,f));for(const v of[r,u-.032])s(e.timberDark,v,v+.032,f,-.08,a,c-.055);const w=t?.385:.345,x=a+.014,g=c-.059;for(const v of[!1,!0]){const z=!t&&v&&r===p?80*Math.PI/180:0,S=Math.cos(z),y=Math.sin(z),b=v?u-.033-w*S:r+.033,M=-.073+w*y,P=(D,_,j)=>n(b+D*S+j*y,_,M-D*y+j*S),[E,,q]=P(0,0,0),G=ns({p:[E,q],d:[o.d[0]*S-o.n[0]*y,o.d[1]*S-o.n[1]*y],n:[o.n[0]*S+o.d[0]*y,o.n[1]*S+o.d[1]*y]}),T=v?u-.033:r+.033;for(const D of[x+.12,g-.17])s(e.ironB,T-.011,T+.011,-.092,-.052,D,D+.05);const A=.036,I=(D,_,j,C)=>{G(e.timber,D,_,-.019,.019,j,C),e.timber.quad(P(D,j,-.019),P(D,j,.019),P(_,j,.019),P(_,j,-.019))};I(0,A,x,g),I(w-A,w,x,g);const R=(x+g)/2,W=t?21:11;for(const[D,_]of[[x,x+.05],[R-.03,R+.03],[g-.05,g]])I(A,w-A,D,_);for(const D of[x+.05,R+.03])for(let _=0;_<W;_++){const j=D+.003+_*(t?.0425:.041),C=A,F=w-A;e.timber.quad(P(F,j,.015),P(C,j,.015),P(C,j+.032,-.014),P(F,j+.032,-.014)),e.timberDark.quad(P(C,j,.015),P(F,j,.015),P(F,j+.026,-.014),P(C,j+.026,-.014)),e.timberDark.quad(P(C,j+.026,-.014),P(F,j+.026,-.014),P(F,j+.032,-.014),P(C,j+.032,-.014))}}}}function ih(e,o){const t=ns(o),s=(g,v,z)=>[o.p[0]+g*o.d[0]+z*o.n[0],v,o.p[1]+g*o.d[1]+z*o.n[1]],n=(g,v,z,S,y,b,M)=>{t(g,v,z,S,y,b,M),g.quad(s(v,b,S),s(v,b,y),s(z,b,y),s(z,b,S))},a=2.96,c=5.16,i=o.len-.095,f=g=>o.len-.126*g,d=(g,v,z)=>{const S=A=>[s(0,A,0),s(o.len,A,0),s(f(.945),A,.945),s(0,A,.945)],[y,b,M,P]=S(v),[E,q,G,T]=S(z);g.quad(y,P,M,b),g.quad(E,q,G,T),g.quad(M,P,T,G),g.quad(P,y,E,T),g.quad(b,M,G,q)};d(e.painted,a-.17,a-.025),d(e.terra,a-.025,a),n(e.timberDark,0,i,.77,.895,c,c+.105),n(e.painted,0,i,.79,.946,c+.105,c+.21),n(e.painted,0,i,.93,.967,c+.116,c+.139);const p=[.19,1.31,2.52,i-.19];for(const g of p){n(e.timber,g-.05,g+.05,.78,.88,a,c-.068);for(const[v,z]of[[-.068,.079],[-.043,.114],[-.018,.15]])n(e.timberDark,g-z,g+z,.763,.895,c+v,c+Math.min(0,v+.025))}const m=(g,v)=>{n(e.timber,g,v,.803,.863,a+.845,a+.89),n(e.timber,g,v,.807,.859,a+.055,a+.09);const z=Math.ceil((v-g)/.115);for(let S=1;S<z;S++){const y=g+(v-g)*S/z;t(e.timberDark,y-.012,y+.012,.818,.848,a+.09,a+.845)}};let h=0;for(const g of p)m(h,g-.05),h=g+.05;m(h,i);const r=.99,u=o.H-.09,l=c+.21,w=g=>s(g*o.len/f(r),u-.085,0),x=g=>s(g,l-.085,r);e.soffit.quad(w(0),x(0),x(f(r)),w(f(r)));for(let g=0;g<17;g++){const v=f(r)/17,z=S=>.038*(1-Math.cos(S*Math.PI/3));for(let S=0;S<6;S++){const y=(g+S/6)*v,b=(g+(S+1)/6)*v,M=z(S),P=z(S+1),E=s(y*o.len/f(r),u+M,0),q=s(b*o.len/f(r),u+P,0),G=s(b,l+P,r),T=s(y,l+M,r);e.eaveClay.quad(E,q,G,T);const A=s(y,l+M-.032,r),I=s(b,l+P-.032,r);e.eaveClay.quad(I,A,T,G),e.painted.quad(x(b),x(y),A,I),!g&&!S&&e.painted.quad(x(y),w(y),E,T),g===16&&S===5&&e.painted.quad(w(b),x(b),G,q)}}}function lh(e,o,t){const s=ns(o),n=o.len;if(n<2.4)return;const a=Math.max(1,Math.floor((n-.6)/2.7)),c=n/a,i=Xr.some(({facade:d})=>[o.p,o.q].every(([p,m])=>d.some(([h,r])=>Math.hypot(p-h,m-r)<.001))),f=o.H>4.5;for(let d=0;d<a;d++){const p=c*(d+.5),m=t(),h=m<.62&&t()<.55;if(!i&&m<.62?(Ss(e,s,p,.8,1,2),h?(Do(e,s,p-.41,p-.01,1.01,1.99,.03,e.shutterG),Do(e,s,p+.01,p+.41,1.01,1.99,.03,e.shutterG)):(Do(e,s,p-.98,p-.56,1.01,1.99,0,e.shutterG),Do(e,s,p+.56,p+.98,1.01,1.99,0,e.shutterG))):!i&&m<.8&&(Ss(e,s,p,.5,1.45,1.95),pa(e,s,p,.5,1.45,1.95,.1)),f&&t()<.85){const r=t()<.5;Si(o.p,o.q)||(Ss(e,s,p,.8,3.55,4.75),r?(Do(e,s,p-.98,p-.56,3.56,4.74,0,e.shutterG),Do(e,s,p+.56,p+.98,3.56,4.74,0,e.shutterG)):(Do(e,s,p-.41,p-.01,3.56,4.74,.03,e.timber),Do(e,s,p+.01,p+.41,3.56,4.74,.03,e.timber)))}t()<.3&&Mi(e,s,p+.9,.3)}n>3&&t()<.6&&gc(e,s,n-.25,o.H)}function hh(e,o,t,s,n){e.stucco.obox(o,t,1,0,.6,.48,s,s+n),e.painted.obox(o,t,1,0,.7,.58,s+n,s+n+.06);for(const a of[-1,1])e.painted.obox(o+a*.24,t,1,0,.1,.4,s+n+.06,s+n+.3);e.terra.obox(o,t,1,0,.8,.66,s+n+.3,s+n+.36),e.roof.obox(o,t,1,0,.74,.6,s+n+.36,s+n+.44)}function fh(e,o,t,s){Ss(e,o,t,.85,s+.1,s+2.15),o(e.painted,t-.85,t+.85,0,.55,s-.1,s),o(e.ironB,t-.85,t+.85,.5,.54,s+.92,s+.96);for(let n=t-.82;n<=t+.83;n+=.11)o(e.ironB,n-.007,n+.007,.515,.53,s,s+.93);o(e.ironB,t-.86,t-.84,0,.54,s+.92,s+.96),o(e.ironB,t+.84,t+.86,0,.54,s+.92,s+.96)}function dh(e,o,t,s,n,a){o(e.ironB,t-.015,t+.015,0,.26,s+.33,s+.36),o(e.ironB,t-.04,t+.04,0,.02,s+.2,s+.42),o(e.lantern,t-.07,t+.07,.17,.31,s,s+.28),o(e.ironB,t-.095,t+.095,.145,.335,s+.28,s+.33),o(e.ironB,t-.05,t+.05,.19,.29,s+.33,s+.38),o(e.ironB,t-.08,t+.08,.16,.32,s-.04,s);const c=a.p[0]+a.d[0]*t+a.n[0]*.24,i=a.p[1]+a.d[1]*t+a.n[1]*.24;n.push({x:c,y:s+.14,z:i,hanging:!1})}function uh(e,o,t,s,n,a){const{at:c,y:i}=Y1.lamp,f=i-.12,d=i+.27,p=ns(o),m=(b,M,P)=>[o.p[0]+o.d[0]*(c+b)+o.n[0]*M,P,o.p[1]+o.d[1]*(c+b)+o.n[1]*M],[h,,r]=m(0,a,f);p(e.ironB,c-.05,c+.05,0,.025,f-.32,f-.035),p(e.ironB,c-.014,c+.014,.022,a+.012,f-.109,f-.085);const u=[[.018,-.29],[a-.16,-.2],[a-.04,-.13],[a,-.16],[a-.025,-.22],[a-.076,-.2],[a-.056,-.17]].map(([b,M])=>new a0(...m(0,b,f+M)));Je.push(new x1(new A1(u),24,.011,6,!1)),Je.push($o([[.016,0],[.025,.015],[.025,.057],[.044,.079]],h,f-.104,r));const l=new jt,w=(b,M)=>[m(-b,a-b,M),m(b,a-b,M),m(b,a+b,M),m(-b,a+b,M)],x=w(.079,f),g=w(.142,d),v=w(.167,d+.03),z=w(.063,d+.164);for(let b=0;b<4;b++){const M=(b+1)%4;l.quad(x[b],x[M],g[M],g[b]),e.ironB.quad(v[b],v[M],z[M],z[b]);const P=new h2(new a0(...x[b]),new a0(...g[b]));Je.push(new x1(P,1,.012,6,!1))}for(const[b,M,P]of[[.092,f-.026,f],[.17,d,d+.03],[.066,d+.164,d+.195]])p(e.ironB,c-b,c+b,a-b,a+b,M,P);Je.push($o([[.035,0],[.034,.01],[.013,.026],[0,.04]],h,d+.195,r));const S=new Yt(l.build(),It({key:"elena-corner-frost",transparent:!0,params:{transparent:!0,depthWrite:!1,side:No},surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  float haze = fbm3(wp*29.);
  s.albedo = vec3(.61,.65,.63)*(.73+.42*haze);
  s.alpha = .50+.19*haze;
  s.rough = .31;
  return s;
}`}));S.name="elena-corner-frost",S.receiveShadow=!0;const y=new Yt($o([[.021,0],[.021,.055],[.044,.101],[.042,.133],[0,.161]],h,f,r,12),s.ceramicWhite);y.name="elena-corner-unlit-globe",t.add(S,y),n.push({x:h,y:f+.11,z:r,hanging:!1})}function ph(e,o,t,s){const n=ns(o),a=o.len;if(a<1.4)return;const c=Math.max(1,Math.floor((a-.6)/2.5)),i=a/c,f=o.H>4.5;for(let d=0;d<c;d++){const p=i*(d+.5),m=t();if(m<.42?(Ss(e,n,p,.95,.85,1.95),t()<.6&&(Do(e,n,p-.46,p-.01,.86,1.94,.008),Do(e,n,p+.01,p+.46,.86,1.94,.008)),pa(e,n,p,.95,.85,1.95,.26),t()<.5&&Mi(e,n,p+.85,.32)):m<.62?ch(e,n,p,t()<.5?1:1.4,t):m<.78&&(Ss(e,n,p,.6,1.25,1.85),pa(e,n,p,.6,1.25,1.85,.12)),o.kind==="pool"&&m<.78&&t()<.6&&sh(e,o,p-Math.min(1,i*.42),p+Math.min(1,i*.42),2.45,1.15),f&&o.kind==="pool"&&t()<.5)nh(e,o,p,3.3,Math.min(1.9,i*.8));else if(f){const h=t();if(h<.55){Ss(e,n,p,.9,3.55,4.85);const r=Ar(t)*1.3+.15,u=Ar(t)*1.3+.15;Pr(e,o,p-.58,.46,3.55,4.85,Math.PI-r,1),Pr(e,o,p+.58,.46,3.55,4.85,u,1)}else h<.75?fh(e,n,p,3.3):h<.85&&(Ss(e,n,p,.9,3.55,4.85),Do(e,n,p-.46,p-.01,3.56,4.84,.06),Do(e,n,p+.01,p+.46,3.56,4.84,.06))}d%3===1&&t()<.7&&dh(e,n,Math.min(a-.3,p+i*.5),2.25,s,o)}a>3&&t()<.75&&gc(e,n,.25,o.H),a>7&&t()<.5&&gc(e,n,a-.25,o.H)}function Ar(e){return e()}function mh(e,o){const t=ns(o);t(e.stucco,-.02,o.len+.02,-.22,0,o.H,o.H+.55),t(e.painted,-.04,o.len+.04,-.25,.04,o.H+.55,o.H+.62)}function Kn(e,o,t=1){const n=Math.max(.7,Math.min(2.2,t)),a=(.55+n)*.4,c=o.H-.06,i=(u,l)=>[o.p[0]+o.d[0]*u+o.n[0]*l,o.p[1]+o.d[1]*u+o.n[1]*l],f=i(-.05,.55),d=i(o.len+.05,.55),p=i(o.len+.05,-n),m=i(-.05,-n),h=Math.hypot(.55+n,a);e.roof.quadUV([f[0],c,f[1]],[d[0],c,d[1]],[p[0],c+a,p[1]],[m[0],c+a,m[1]],[0,0],[o.len+.1,0],[o.len+.1,h],[0,h]),e.soffit.quad([d[0],c-.05,d[1]],[f[0],c-.05,f[1]],[m[0],c+a-.05,m[1]],[p[0],c+a-.05,p[1]]),e.soffit.quad([f[0],c-.05,f[1]],[d[0],c-.05,d[1]],[p[0],c+a-.05,p[1]],[m[0],c+a-.05,m[1]]);const r=ns(o);for(let u=.18;u<o.len-.1;u+=.5)r(e.timberDark,u-.04,u+.04,0,.55-.12,c-.13,c-.05);r(e.timberDark,-.05,o.len+.05,.55-.08,.55-.02,c-.12,c-.02),r(e.eaveClay,-.05,o.len+.05,.55-.05,.55+.035,c-.025,c+.06);{const[u,l]=[o.p[0]+o.n[0]*.5800000000000001,o.p[1]+o.n[1]*.5800000000000001];for(let w=.1;w<0;w+=.21){const x=new Io(.036,.04,.05,12,1,!1);x.rotateX(Math.PI/2),x.rotateY(Math.atan2(o.n[0],o.n[1])),x.translate(u+o.d[0]*w-o.n[0]*.028,c+.018,l+o.d[1]*w-o.n[1]*.028),Tn.push(x)}}r(e.stucco,-.05,o.len+.05,-n-.14,-n+.02,o.H-.1,c+a),r(e.terra,-.06,o.len+.06,-n-.12,-n+.1,c+a-.02,c+a+.07),r(e.terra,-.06,o.len+.06,-n-.08,-n+.06,c+a+.07,c+a+.12);for(const u of[-.05,o.len+.05]){const l=i(u,.55),w=i(u,-n);e.stucco.quad([l[0],c-.05,l[1]],[w[0],c-.05,w[1]],[w[0],c+a-.03,w[1]],[l[0],c-.03,l[1]]),e.stucco.quad([l[0],c-.03,l[1]],[w[0],c+a-.03,w[1]],[w[0],c-.05,w[1]],[l[0],c-.05,l[1]])}}function Hs(e,o,t,s,n,a,c,i){const f=new Rs;f.moveTo(-t,s),f.lineTo(-a,s),f.lineTo(-a,c),f.absarc(0,c,a,Math.PI,0,!0),f.lineTo(a,s),f.lineTo(t,s),f.lineTo(t,n),f.lineTo(-t,n),f.lineTo(-t,s);const d=new Ks(f,{depth:i,bevelEnabled:!1,curveSegments:28}),[p,m]=n0(e,o,0),h=new Ye().makeBasis(new a0(e.az,0,-e.ax),new a0(0,1,0),new a0(e.ax,0,e.az));return h.setPosition(p,0,m),d.applyMatrix4(h),d}function Ft(e,o,t,s,n,a,c,i){const[f,d]=n0(o,(t+s)/2,(n+a)/2);e.obox(f,d,o.ax,o.az,s-t,a-n,c,i)}function vh(e){const o=new jt,t=new mo;t.name="architecture";const s=new jt,n={stucco:new jt,painted:new jt,glass:new jt,timber:new jt,timberDark:new jt,ironG:new jt,ironB:new jt,terra:new jt,eaveClay:new jt,roof:new jt,lantern:new jt,ceramic:new jt,rubber:new jt,soffit:new jt,pane:new jt,awning:new jt,shutterG:new jt,coir:new jt,hose:new jt},a=[],c=[],i=[],f=[],d=Jt(Re.origin,Re.along),p=[];Je=[],Tn=[];const m=oh();for(const U of X2)m.push([vo(U)]);const h=X1.filter(U=>!U.passage||U.passage==="Calle Elena covered walkway").map(U=>[vo(U.ring),...U.holes.map(vo)]);let r=[];try{r=Qa.difference(Qa.union(h[0],...h.slice(1)),...m)}catch(U){console.warn("pilot: clipping failed",U),r=h.map(Y=>Y)}const u=(U,Y)=>{for(const Z of X1)if(_e(U,Y,Z.ring)){const t0=Os(Z.id)/4294967296;return Z.floors>=2?5.75+t0*.5:Z.floors===1?3.15+t0*.3:2.6}return 5.9};for(const U of r){const Y=U[0];if(Math.abs(fo(Y))<1.5)continue;let Z=0,t0=0;for(const S0 of Y)Z+=S0[0],t0+=S0[1];Z/=Y.length,t0/=Y.length;let m0=u(Z,t0);if(!_e(Z,t0,Y)){const S0=Y[0],g0=Y[1];m0=u((S0[0]+g0[0])/2+.01,(S0[1]+g0[1])/2+.01)}n.stucco.seed=Os(String(Z.toFixed(1)))%997/997;const X=gt(Os(Z.toFixed(1)+"/"+t0.toFixed(1)))()<.62,d0=U.map((S0,g0)=>{const y0=S0.slice(0,-1),k0=fo(y0);return(g0===0?k0>0:k0<0)?y0:y0.slice().reverse()});for(const S0 of d0)for(let g0=0;g0<S0.length;g0++){const y0=S0[g0],k0=S0[(g0+1)%S0.length],$0=k0[0]-y0[0],C0=k0[1]-y0[1],rt=Math.hypot($0,C0);if(rt<.05)continue;const st=[$0/rt,C0/rt],F0=[st[1],-st[0]],[et,wt]=Pt(Ue,(y0[0]+k0[0])/2,(y0[1]+k0[1])/2),xt=et>-2&&et<32&&Math.abs(wt)<12?s:n.stucco,Nt=Si(y0,k0);Nt?rh(n,{p:y0,d:st,n:F0,len:rt,H:m0},Nt==="loggia"):xt.quad([k0[0],-.02,k0[1]],[y0[0],-.02,y0[1]],[y0[0],m0,y0[1]],[k0[0],m0,k0[1]],0,-.02);const kt=(y0[0]+k0[0])/2+F0[0]*.5,Y0=(y0[1]+k0[1])/2+F0[1]*.5;if(Z2(kt,Y0))continue;let ot="back";for(const J of Lo)Ns(J,kt,Y0).d<J.front+.6&&(ot="lane");kt>Zt.x0&&kt<Zt.x1&&Y0>Zt.z0&&Y0<Zt.z1&&(ot="pool");{const J=Y0>68?hc:lc,M0=J[0]-kt,N0=J[1]-Y0,Z0=Math.hypot(M0,N0);ot==="back"&&Z0<30&&(M0*F0[0]+N0*F0[1])/Z0>.55&&rt>2.5&&(ot="pool")}const vt=wo(lo[0],kt,Y0,.6)||wo(lo[1],kt,Y0,.8)||wo(lo[3],kt,Y0,.8);vt&&(ot="back");const dt=T2(kt,Y0)?Ko([...Object.values(n).map(J=>J.idx),Je,Tn,c]):void 0,zt={p:y0,q:k0,d:st,n:F0,len:rt,H:m0,kind:ot};let Gt=.2;{const J=(y0[0]+k0[0])/2,M0=(y0[1]+k0[1])/2;for(;Gt<8&&_e(J-F0[0]*Gt,M0-F0[1]*Gt,Y);)Gt+=.2}if(ot==="back"&&!vt&&S0===d0[0]&&rt>2.4){const J=(y0[0]+k0[0])/2+F0[0]*1.6,M0=(y0[1]+k0[1])/2+F0[1]*1.6;let Z0=J>c1.x0-12&&J<c1.x1+12&&M0>c1.z0-12&&M0<c1.z1+12&&!kr(r,J,M0);for(const Q0 of lo)wo(Q0,J,M0,.6)&&(Z0=!1);Z0&&lh(n,zt,gt(Os("b"+y0[0].toFixed(2)+","+y0[1].toFixed(2))))}if(ot==="lane"||ot==="pool"){const J=gt(Os(y0[0].toFixed(2)+","+y0[1].toFixed(2)));ph(n,zt,J,c),J()<.35&&rt>2&&i.push({p:y0,q:k0,n:F0,top:Math.min(m0,3.2)})}g0<0||S0!==d0[0]||(X||ot==="lane"||ot==="pool"?rt>.8&&Kn(n,zt,Gt/2-.05):Nt==="loggia"?ih(n,zt):rt>.3&&mh(n,zt)),dt==null||dt()}if(X&&Math.abs(fo(Y))>28&&_e(Z,t0,Y)){const S0=gt(Os("ch"+Z.toFixed(1))),g0=Z+(S0()-.5)*1.5,y0=t0+(S0()-.5)*1.5;_e(g0,y0,Y)&&hh(n,g0,y0,m0-.1,1.7+S0()*.5)}try{n.painted.horizontal(d0[0],m0,!0,void 0,d0.slice(1))}catch{}}const l=St,w=6.15,x=Eo;n.painted.horizontal(xe(l,0,x,-Ct-.26,Ct+.26),Ms,!1),Ft(n.stucco,l,0,x,-Ct-.3,Ct+.3,Ms,w);const{risers:g,rampLength:v,rampAcross:z}=Qe.level,S=(U,Y,Z,t0)=>{const m0=xe(l,U,Y,Z,t0);for(let X=0;X<4;X++){const[d0,S0]=m0[X],[g0,y0]=m0[(X+1)%4];n.terra.quad([d0,0,S0],[d0,yt,S0],[g0,yt,y0],[g0,0,y0])}n.terra.horizontal(m0,0,!1)};S(g[2]+.04,x,-Ct,z[0]),S(Qe.level.rampLength,x,z[0],Ct),S(Te.a0,Te.a1,-Te.hw,Te.hw);const y=yt/g.length;for(let U=0;U<2;U++){const Y=g[U];Ft(n.painted,l,Y,g[U+1],-Ct,z[0],0,(U+1)*y-.03),Ft(n.terra,l,Y+.04,g[U+1],-Ct,z[0],(U+1)*y-.03,(U+1)*y),Ft(n.painted,l,Y,Y+.04,-Ct,z[0],(U+1)*y-.03,(U+1)*y+.004)}Ft(n.painted,l,g[2],g[2]+.04,-Ct,z[0],0,yt+.004);{const U=z[0],Y=Ct,Z=n0(l,0,U),t0=n0(l,0,Y),m0=n0(l,v,U),X=n0(l,v,Y);n.rubber.quad([Z[0],.005,Z[1]],[t0[0],.005,t0[1]],[X[0],yt,X[1]],[m0[0],yt,m0[1]]),n.painted.quad([Z[0],0,Z[1]],[m0[0],0,m0[1]],[m0[0],yt,m0[1]],[Z[0],.005,Z[1]])}const b=[];b.push(Hs(l,-.3,Ct+.3,0,w,Ct-.05,1.72,.3)),b.push(Hs(l,x-.3,Ct+.3,yt-.01,w,1.15,yt+1.42,.32));for(const[U,Y]of[[x-.36,x-.3],[x+.02,x+.08]])for(const Z of[-1,1]){const t0=Z<0?-Ct:1.15,m0=Z<0?-1.15:Ct;Ft(n.painted,l,U,Y,t0,m0,yt+1.37,yt+1.45),n.painted.horizontal(xe(l,U,Y,t0,m0),yt+1.37,!1)}for(const U of[-1,1])Ft(n.painted,l,x-.36,x+.08,U*1.15-.04,U*1.15+.04,yt+1.37,yt+1.45);for(const U of[-1,1])Ft(n.painted,l,-.36,-.28,U*(Ct-.05),U*(Ct+.3),1.67,1.75);const M=Te;Ft(n.stucco,l,M.a0,M.a1+.3,-M.hw-.3,-M.hw,0,3.4);const P=(U,Y,Z,t0,m0,X,d0)=>{const S0=m0>0?Math.min(Z,M.a1-.205):Z;Ft(U,l,Y,S0,M.hw-m0,M.hw-t0,X,d0),X>0&&U.horizontal(xe(l,Y,S0,M.hw-m0,M.hw-t0),X,!1)},E=.165;P(n.stucco,M.a0,M.a1+.3,-.3,-E,0,3.4);let q=M.a0;for(const[U,Y,Z,t0]of[[10.55,.38,2.48,.18],[11.78,.3,2.33,.13]]){const m0=U-Y,X=U+Y;P(n.stucco,q,m0,-E,0,0,3.4),P(n.terra,m0,X,-E,0,0,yt+.04);const d0=new Rs;d0.moveTo(-Y,Z),d0.quadraticCurveTo(0,Z+2*t0,Y,Z),d0.lineTo(Y,3.4),d0.lineTo(-Y,3.4),d0.closePath();const S0=new Ks(d0,{depth:E,bevelEnabled:!1,curveSegments:16}),[g0,y0]=n0(l,U,M.hw);S0.applyMatrix4(new Ye().makeBasis(new a0(l.ax,0,l.az),new a0(0,1,0),new a0(l.cx,0,l.cz)).setPosition(g0,0,y0)),b.push(S0);for(let k0=0;k0<8;k0++){const $0=1.38+.084*k0;P(n.ceramic,U-.04,U+.04,-E,-E+.012,$0,$0+.081)}q=X}P(n.painted,11.4,12.16,0,.07,2.52,2.63),P(n.painted,11.36,12.17,0,.1,2.63,2.68),P(n.stucco,q,12.33,-E,0,0,3.4),P(n.stucco,12.71,M.a1+.3,-E,0,0,3.4),P(n.stucco,12.33,12.71,-E,0,0,.82),P(n.stucco,12.33,12.71,-E,0,2.46,3.4),P(n.timberDark,12.33,12.71,-E,-.12,.82,2.46),pa(n,P,12.52,.38,.85,2.43,.095,!0);const G=e1.opening/2+e1.pierWidth/2,T=.075,A=G-e1.pierWidth/2,I=(A+T)/2,R=yt+2,W=R-yt-.06,D=W/2,_=M.a1;for(const U of[-G,0,G]){const Y=U===0?T:e1.pierWidth/2;Ft(n.painted,l,_-.13,_+.13,U-Y,U+Y,yt,R),Ft(n.painted,l,_-.17,_+.17,U-Y-.04,U+Y+.04,R-.055,R)}const j=(U,Y,Z,t0,m0,X)=>{const d0=S0=>{const g0=Math.abs(S0),y0=g0<t0?g0/t0:1+(g0-t0)/(Z-t0);return m0+X*(.74-.26*Math.cos(y0*Math.PI))};for(const S0 of[!1,!0]){const g0=new Rs,y0=S0?.36:.28;g0.moveTo(-Z,S0?d0(-Z)-.044:m0);for(let rt=1;rt<=24;rt++){const st=Z*(rt/12-1);g0.lineTo(st,S0?d0(st)-.044:m0)}for(let rt=24;rt>=0;rt--){const st=Z*(rt/12-1);g0.lineTo(st,d0(st)-(S0?0:.044))}g0.closePath();const k0=new Ks(g0,{depth:y0,bevelEnabled:!1}),[$0,C0]=n0(l,U-y0/2,Y);k0.applyMatrix4(new Ye().makeBasis(new a0(-l.cx,0,-l.cz),new a0(0,1,0),new a0(l.ax,0,l.az)).setPosition($0,0,C0)),b.push(k0)}};j(_,0,M.hw,I,R,.16);for(const U of[-1,1]){const Y=U*I,Z=(A-T)/2,t0=Y-.0425,m0=Y+.0425,X=R+.014;Ft(n.ironB,l,_-.151,_-.138,t0,m0,X,X+.08),n.ironB.horizontal(xe(l,_-.151,_-.138,t0,m0),X,!1);const d0=(y0,k0,$0,C0)=>Ft(n.ironB,l,_-k0,_+k0,Y+y0-k0,Y+y0+k0,yt+$0,yt+C0);for(const y0 of[-1,1]){d0(y0*(Z-.02),.019,.05,W);const k0=y0*(Z-.02)*.63;d0(k0,.011,.05,D-.042),d0(k0,.011,D+.042,W);const[$0,C0]=n0(l,_,Y+k0),rt=new on(.045,.01,6,16);rt.rotateY(Math.atan2(-l.cz,l.cx)).translate($0,yt+D,C0),Je.push(rt),d0(y0*(Z-.02)*.31,.009,.05,W);for(const st of[-1,1]){const F0=[[0,0],[.074,.042],[.107,.121],[.081,.153],[.055,.13],[.07,.106],[.089,.12]].map(([et,wt])=>{const[xt,Nt]=n0(l,_,Y+y0*et);return new a0(xt,yt+D+st*wt,Nt)});Je.push(new x1(new A1(F0),14,.007,5,!1))}}d0(0,.01,.05,W);const S0=Y+U*(Z-.02),g0=Y-U*(Z-.055);Ft(n.ironB,l,_-.041,_+.029,g0-.05,g0+.05,yt+D-.15,yt+D+.025);for(const y0 of[.17,W-.405]){Ft(n.ironB,l,_-.031,_+.031,S0-.049,S0+.049,yt+y0,yt+y0+.045);const[k0,$0]=n0(l,_-.028,S0);Je.push($o([[0,0],[.014,0],[.014,.081],[.017,.085],[0,.095]],k0,yt+y0-.02,$0,10))}for(const y0 of[.05,W-.045])Ft(n.ironB,l,_-.034,_+.034,Y-Z,Y+Z,yt+y0,yt+y0+.045)}const C=$e,F=yt+2.25;for(const U of[-1,1]){const Y=(m0,X,d0,S0,g0,y0,k0)=>Ft(m0,l,X,d0,U>0?S0:-g0,U>0?g0:-S0,y0,k0);Y(n.stucco,C.a0,C.a1+.3,C.hw,C.hw+.3,0,F),Y(n.painted,C.a0,C.a1+.3,C.hw-.04,C.hw+.34,F,F+.07),Y(n.painted,C.a0+.3,C.a1-.3,C.path,C.path+.1,yt,yt+.16);const Z=n0(l,U>0?C.a0+.4:C.a1-.4,U*C.hw),t0=n0(l,U>0?C.a1-.4:C.a0+.4,U*C.hw);i.push({p:Z,q:t0,n:[-l.cx*U,-l.cz*U],top:F+.05});for(let m0=C.a0+.6;m0<C.a1-.4;m0+=.6){const[X,d0]=n0(l,m0,U*(C.path+C.hw)/2+U*.05);f.push({x:X,z:d0,nx:l.cx*U,nz:l.cz*U,width:C.hw-C.path-.12,lane:"garden",s:m0})}}for(const U of[-1,1]){const Y=(m0,X,d0,S0,g0,y0,k0)=>Ft(m0,l,X,d0,U>0?S0:-g0,U>0?g0:-S0,y0,k0);Y(n.stucco,M.a0,M.a1+.3,M.hw,M.hw+.3,3.4,6.14),Y(n.painted,M.a0,M.a1+.32,M.hw-.025,M.hw+.32,6.14,6.22),Y(n.stucco,M.a1+.1,M.a1+.3,M.hw+.3,C.hw,0,6.14),Y(n.painted,M.a1+.08,M.a1+.32,M.hw+.32,C.hw,6.14,6.22),Y(n.stucco,C.a0,C.a1+.3,C.hw,C.hw+.3,F+.07,6.14),Y(n.painted,C.a0,C.a1+.3,C.hw-.025,C.hw+.32,6.14,6.22);const Z=M.a1-(U>0?.98:1.38),t0=U>0?3.63:3.82;Y(n.timberDark,Z-.44,Z+.44,M.hw-.055,M.hw,t0,5.25);for(let m0=0;m0<2;m0++){const X=Z-.395+.405*m0;Y(n.shutterG,X,X+.385,M.hw-.071,M.hw-.055,t0+.04,5.21)}Y(n.terra,Z-.5,Z+.5,M.hw-.2,M.hw,t0-.065,t0),n.painted.horizontal(xe(l,Z-.5,Z+.5,U*M.hw,U*(M.hw-.2)),t0-.065,!1);for(let m0=-4;m0<=4;m0++)Y(n.ironB,Z+m0*.11-.009,Z+m0*.11+.009,M.hw-.168,M.hw-.15,t0,t0+.88);Y(n.ironB,Z-.46,Z+.46,M.hw-.18,M.hw-.14,t0+.88,t0+.915);for(const m0 of[Z-.46,Z+.44])Y(n.ironB,m0,m0+.02,M.hw-.14,M.hw,t0+.88,t0+.915)}{const Z=(t0,m0,X,d0,S0,g0)=>Ft(t0,l,27.85-d0,27.85+d0,-.52+m0,-.52+X,S0,g0);for(const t0 of[-1,1]){const m0=t0*.575;Z(n.painted,Math.min(.99*t0,1.54*t0),Math.max(.99*t0,1.54*t0),.14,0,2.56);for(let X=-3;X<=3;X++){const d0=m0+X*.135;Z(n.ironB,d0-.013,d0+.013,.017,.04,2.3)}for(const X of[.04,2.26])Z(n.ironB,m0-.415,m0+.415,.021,X,X+.04);if(t0<0)for(let X=0;X<6;X++){const d0=m0-.405+X*.135;Ft(n.timber,l,27.85+.028,27.85+.075,-.52+d0,-.52+d0+.133,0,2.3)}}Z(n.painted,-.16,.16,.14,0,2.3),Z(n.painted,-.99,.99,.14,2.3,2.56),j(27.85,-.52,1.27,.575,2.56,.16),Ft(n.painted,l,27.85-1.56,27.85-1.43,-.52+.14,-.52+1.01,0,1.34),Ft(n.stucco,l,27.85-1.56,27.85-.14,-.52+1.01,-.52+1.14,0,1.34)}const O=X1.find(U=>U.id==="6265201UF1366N_part2");if(O){const[U,Y]=[...O.ring].sort((st,F0)=>Pt(l,...st)[0]-Pt(l,...F0)[0]).slice(0,2).sort((st,F0)=>Pt(l,...st)[1]-Pt(l,...F0)[1]),Z=Y[0]-U[0],t0=Y[1]-U[1],m0=Math.hypot(Z,t0),X=m0/2,d0=Jt([(U[0]+Y[0])/2,(U[1]+Y[1])/2],[t0,-Z]),S0=(st,F0,et,wt,xt,Nt,kt)=>Ft(st,d0,F0,et,wt,xt,Nt,kt),g0=2.17,y0=1.08,k0=4.22,$0=5.7,C0=6.06,rt=2.2;b.push(Hs(d0,0,X,0,k0,y0,g0,.32)),S0(n.stucco,.32,rt,-X,X,g0+y0,C0),n.soffit.horizontal(xe(d0,.32,rt,-y0,y0),g0+y0,!1),S0(n.painted,0,.32,-X,X,$0,C0),S0(n.painted,-.035,.32,-.083,.083,k0,$0),S0(n.painted,-.055,0,-X,X,$0,$0+.07),S0(n.painted,-.052,0,-X,X,k0-.1,k0),S0(n.ironB,-.065,0,-.054,.054,3.55,3.92),S0(n.ironB,-.265,-.065,-.02,.02,3.83,3.87),S0(n.pane,-.342,-.158,-.092,.092,3.51,3.83),S0(n.ironB,-.38,-.12,-.13,.13,3.83,3.89),S0(n.ironB,-.35,-.15,-.1,.1,3.46,3.51);for(const st of[-.092,.092])S0(n.ironB,-.353,-.329,st-.012,st+.012,3.51,3.83);for(const st of[-1,1]){const F0=(et,wt,xt,Nt,kt,Y0,ot)=>S0(et,wt,xt,st>0?Nt:-kt,st>0?kt:-Nt,Y0,ot);F0(n.stucco,.32,rt,y0,X,0,g0+y0),F0(n.painted,0,.32,X-.16,X,k0,$0),F0(n.timberDark,.12,.32,.083,X-.16,k0,$0);for(let et=0;et<3;et++){const wt=(X-.3)/3,xt=.12+et*wt;if(et===2){F0(n.timberDark,.065,.12,xt,xt+wt-.035,k0+.06,$0-.065);for(let Nt=0;Nt<18;Nt++){const kt=k0+.092+.074*Nt;F0(n.timber,.043,.065,xt+.023,xt+wt-.058,kt,kt+.042)}}else F0(n.glass,.1,.12,xt,xt+wt-.035,k0+.06,$0-.065);et<2&&F0(n.timberDark,.085,.1,xt,xt+wt-.035,k0+.67,k0+.703)}}for(const st of[-1,1]){const F0=st<0?-X+.16:.083,et=st<0?-.083:X-.16;S0(n.painted,-.075,.12,F0,et,k0,k0+.045),n.painted.horizontal(xe(d0,-.075,0,F0,et),k0,!1)}for(let st=0;st<16;st++){const[F0,et]=n0(d0,-.589,(st-7.5)*m0/16),wt=new on(.074,.012,5,9,Math.PI);wt.rotateY(Math.atan2(-d0.cz,d0.cx)).translate(F0,C0-.081,et),Tn.push(wt)}Kn(n,{p:Y,d:[-d0.cx,-d0.cz],n:[-d0.ax,-d0.az],len:m0,H:C0},1.7)}Ft(n.painted,l,C.a1-.032,C.a1+.232,-1.7,C.hw,F,F+.055),S(C.a0,C.a1+.3,-1.7,C.hw),Ft(n.painted,l,C.a1,C.a1+.2,-1.7,C.hw,yt,F),i.push({p:n0(l,M.a0+.2,M.hw),q:n0(l,M.a1-.2,M.hw),n:[-l.cx,-l.cz],top:3.4}),i.push({p:n0(l,M.a1-.2,-M.hw),q:n0(l,M.a0+.2,-M.hw),n:[l.cx,l.cz],top:3.4});const V=[],N=[],H=new jt,Q=new jt,h0=(U,Y,Z,t0)=>{const[m0,X]=n0(l,U,Y),d0=new a0(-Math.sign(Y)*l.cx,0,-Math.sign(Y)*l.cz),S0=new Bs().setFromUnitVectors(new a0(0,1,0),d0),g0=$o([[.032,0],[.032,.004],[.026,.007],[.012,.01],[.011,.03]],0,0,0,16);V.push(g0.applyQuaternion(S0).translate(m0,yt+Z,X)),V.push(new $1(t0,14,10).translate(m0+.045*d0.x,yt+Z,X+.045*d0.z))};for(const{side:U,along:Y,width:Z,height:t0,bays:m0}of $n){const X=(C0,rt,st,F0,et,wt,xt)=>Ft(C0,l,rt,st,U*Ct-Math.max(U*F0,U*et),U*Ct-Math.min(U*F0,U*et),yt+wt,yt+xt),d0=Y-Z/2,S0=Y+Z/2,g0=6.55,y0=mn/2,k0=m0[0]-y0,$0=m0[1]+y0;for(const[C0,rt]of[[0,k0],[m0[0]+y0,d0-.1],[S0+.1,m0[1]-y0],[$0,g0-.44],[g0+.44,x]])X(n.painted,C0,rt,-S1-.06,0,-yt,2.65);X(H,k0,$0,-.025,.016,-.04,ts),X(n.painted,d0-.1,S0+.1,-.3,0,t0+.08,2.65),n.painted.horizontal(xe(l,d0-.1,S0+.1,U*Ct,U*(Ct+.27)),yt+t0+.08,!1),X(n.terra,d0-.1,S0+.1,-.26,-.025,0,ts);for(const C0 of m0){const rt=C0-y0,st=C0+y0,F0=S1,et=ts;X(n.terra,rt,st,-F0-.04,-.025,0,et);const wt=new Rs;wt.moveTo(-y0,2.1),wt.quadraticCurveTo(0,2.32,y0,2.1),wt.lineTo(y0,2.65),wt.lineTo(-y0,2.65),wt.closePath();const xt=new Ks(wt,{depth:F0+.05,bevelEnabled:!1,curveSegments:18}),[Nt,kt]=n0(l,C0,U*Ct+Math.min(U,0)*(F0+.05));xt.applyMatrix4(new Ye().makeBasis(new a0(l.ax,0,l.az),new a0(0,1,0),new a0(l.cx,0,l.cz)).setPosition(Nt,yt,kt));const Y0=new Yt(xt,e.painted);Y0.castShadow=Y0.receiveShadow=!0,t.add(Y0);const ot=U>0&&C0===m0[1],vt=ot?n.timberDark:n.timber,mt=(dt,zt,Gt,J,M0,N0,Z0)=>X(dt,C0+zt,C0+Gt,J-F0,M0-F0,et+N0,et+Z0);mt(n.timberDark,-y0,y0,-.07,-.015,0,2.14),mt(n.timberDark,-.415,.415,-.016,.008,.015,1.99);for(const dt of[-1,1])mt(n.timberDark,dt*.438-.023,dt*.438+.023,-.016,.036,0,2.045),mt(vt,dt*.373-.036,dt*.373+.036,.007,.026,.02,1.98);for(const dt of[.02,.82,1.9])mt(vt,-.34,.34,.007,.026,dt,dt+.08);for(let dt=0;dt<6;dt++){const zt=-.33+dt*.11,Gt=vt.seed;for(const[J,M0]of[[.1,.82],[.9,1.9]])ot&&(vt.seed=-(M0-J)),mt(vt,zt,zt+.106,.008,.017,J,M0);vt.seed=Gt}mt(n.glass,-.117,.117,.017,.02,1.23,1.49);for(const dt of[-.11,0,.11]){const[zt,Gt]=n0(l,C0+dt,U*(Ct+F0-.034));N.push(new Io(.011,.011,.36,10).translate(zt,yt+et+1.36,Gt));for(const Z0 of[1.19,1.53]){const[Q0,Rt]=n0(l,C0+dt,U*(Ct+F0-.023));Je.push(new $1(.017,10,6).translate(Q0,yt+et+Z0,Rt))}const[J,M0]=n0(l,C0,U*(Ct+F0-.051)),N0=new Bs().setFromUnitVectors(new a0(0,1,0),new a0(l.ax,0,l.az));N.push(new Io(.01,.01,.36,10).applyQuaternion(N0).translate(J,yt+et+1.36+dt,M0))}if(h0(C0-.32,U*(Ct+F0-.025),et+.86,.03),ot)X(n.terra,C0-.307,C0+.307,-.82,-.203,et,et+.004);else{X(n.painted,C0-.37,C0+.37,-.82,-.14,et,et+.004);const dt=(zt,Gt)=>{const J=U*(Ct+Gt);Q.horizontal(xe(l,zt-.035,zt+.035,J-.035,J+.035),yt+et+.006,!0,(M0,N0)=>{const[Z0,Q0]=Pt(l,M0,N0);return[.5-U*(Z0-zt)/.07,.5+U*(Q0-J)/.07]})};for(let zt=0;zt<10;zt++)dt(C0+(zt-4.5)*.073,.18);for(const zt of[-1,1])for(let Gt=1;Gt<=8;Gt++)dt(C0+zt*.3285,.18+Gt*.073)}X(n.coir,C0-.29,C0+.29,-.81,-.22,et+.004,et+.019),X(n.painted,rt,rt+.022,-.46,-.38,1.16,1.25)}X(n.timberDark,d0-.1,S0+.1,-.25,-.19,ts,t0+.08);for(const C0 of[d0-.1,S0])X(n.timberDark,C0,C0+.1,-.19,-.135,ts,t0),X(n.timber,C0+.016,C0+.084,-.135,-.128,ts,t0);X(n.timberDark,d0-.1,S0+.1,-.19,-.135,t0,t0+.08),X(n.timber,d0-.084,S0+.084,-.135,-.128,t0,t0+.064);for(const C0 of[d0,Y]){const rt=C0+Z/2;X(n.timberDark,C0+.004,rt-.004,-.19,-.16,ts+.004,t0);for(const[st,F0]of[[.12,.79],[.9,t0-.1]]){const et=(xt,Nt)=>{const kt=C0+.06+xt,Y0=rt-.06-xt,ot=st+xt,vt=F0-xt,mt=(zt,Gt)=>{const[J,M0]=n0(l,zt,U*(Ct+Nt));return[J,yt+Gt,M0]},dt=[mt(kt,ot),mt(Y0,ot),mt(Y0,vt),mt(kt,vt)];return U===1?dt.reverse():dt};let wt=et(0,.16);for(const[xt,Nt]of[[.011,.137],[.019,.137],[.028,.125],[.037,.125],[.052,.153]]){const kt=et(xt,Nt);for(let Y0=0;Y0<4;++Y0){const ot=(Y0+1)%4;(xt===.028||xt===.037?n.timber:n.timberDark).quad(wt[Y0],wt[ot],kt[ot],kt[Y0])}wt=kt}n.timber.quad(wt[0],wt[1],wt[2],wt[3],C0,st)}}for(const C0 of[-.042,.042])for(const rt of[.24,.85,1.81]){const[st,F0]=n0(l,Y+C0,U*(Ct+.154));V.push($o([[0,0],[.011,.004],[.009,.01],[.009,.049],[.011,.055],[0,.059]],st,yt+rt-.03,F0,10))}h0(Y+U*(Z/2-.042),U*(Ct+.16),.85,.021),X(n.painted,g0-.44,g0+.44,-.3,0,0,.97),X(n.painted,g0-.44,g0+.44,-.3,0,2.08,2.65),n.painted.horizontal(xe(l,g0-.44,g0+.44,U*Ct,U*(Ct+.17)),yt+2.08,!1),X(n.terra,g0-.46,g0+.46,-.25,.065,.96,1),n.terra.horizontal(xe(l,g0-.46,g0+.46,U*Ct,U*(Ct-.065)),yt+.96,!1),X(n.timberDark,g0-.44,g0+.44,-.25,-.17,1,2.08),Do(n,X,g0-.44,g0,1,2.08,-.16,n.timberDark),Do(n,X,g0,g0+.44,1,2.08,-.16,n.timberDark),X(n.ironB,5.6,5.88,.001,.004,.196,.426);for(const C0 of[5.575,5.876])X(n.painted,C0,C0+.029,0,.019,.17,.45);for(const C0 of[.17,.422])X(n.painted,5.604,5.876,0,.019,C0,C0+.028);for(let C0=0;C0<10;C0++){const rt=.198+.0224*C0;X(n.painted,5.604,5.876,.004,.014,rt,rt+.019)}}const x0=new Yt(rn(N),e.ironGreen);x0.name="elena-door-grilles",x0.castShadow=x0.receiveShadow=!0,t.add(x0);const p0=new Yt(rn(V),e.brass);p0.name="elena-brass-knobs",t.add(p0);const q0=Qe.signs[0],[j0,B0]=n0(l,Math.min(q0.along,v-q0.width/2-.05),Ct);p.push({x:j0,z:B0,y:yt+q0.up,nx:-l.cx,nz:-l.cz,text:q0.text.join(" "),w:q0.width});const ct=Qe.hatch;Ft(n.painted,l,ct.along-ct.width/2,ct.along+ct.width/2,Ct-.025,Ct,ct.up-ct.height/2,ct.up+ct.height/2);const w0=new jt;Ka(n,l,Qe.lantern.along,Ms,w0);const[nt,lt]=n0(l,Qe.lantern.along,0),E0=new Yt($o([[0,0],[.018,.006],[.03,.021],[.031,.038],[.016,.067],[.014,.082]],nt,Ms-.386,lt,16),e.ceramicWhite);E0.name="elena-unlit-globe",t.add(E0);{const U=n0(l,-.3,Ct+.3),Y=n0(l,-.3,-Ct-.3),Z=Y[0]-U[0],t0=Y[1]-U[1],m0=Math.hypot(Z,t0),X=[Z/m0,t0/m0];Kn(n,{p:U,d:X,n:[X[1],-X[0]],len:m0,H:w})}{const U=to.gateway,Y=U.opening[1],Z=U.thickness/2,t0=new Rs;t0.moveTo(-Y-.16,0),t0.lineTo(-Y,0),t0.lineTo(-Y,U.archSpring),t0.absellipse(0,U.archSpring,Y,U.archCrown-U.archSpring,Math.PI,0,!0,0),t0.lineTo(Y,0),t0.lineTo(Y+.16,0),t0.lineTo(Y+.16,U.top-.13),t0.quadraticCurveTo(0,U.top+.13,-Y-.16,U.top-.13);const m0=new Ks(t0,{depth:U.thickness,bevelEnabled:!1,curveSegments:24});m0.rotateY(Math.atan2(Fe.ax,Fe.az));const[X,d0]=n0(Fe,-Z,0);m0.translate(X,0,d0),b.push(m0);const S0=new Rs,g0=U.top-.13;S0.moveTo(-.98,g0-.02),S0.quadraticCurveTo(0,g0+.27,.98,g0-.02),S0.lineTo(.98,g0+.065),S0.quadraticCurveTo(0,g0+.355,-.98,g0+.065);const y0=new Ks(S0,{depth:.42,bevelEnabled:!1,curveSegments:24}),[k0,$0]=n0(Fe,-.21,0);y0.rotateY(Math.atan2(Fe.ax,Fe.az)).translate(k0,0,$0),b.push(y0);for(const[Y0,ot,vt]of[[-1.75,.28,.38],[-2.15,.28,.38],[-2.9,-.55,.32]]){const mt=vt/2;Ft(n.ironB,Fe,Y0-mt,Y0+mt,ot-mt,ot+mt,0,.004),Ft(n.rubber,Fe,Y0-mt+.011,Y0+mt-.011,ot-mt+.011,ot+mt-.011,.004,.007),Ft(n.ironB,Fe,Y0-.016,Y0+.016,ot-.04,ot+.04,.007,.009)}for(const Y0 of U.points){const ot=Pt(Fe,Y0[0],Y0[1])[1],vt=Math.sign(ot),mt=(Q0,Rt,Me,Se,ie,qt,Ut)=>Ft(Q0,Fe,Rt,Me,Math.min(Se*vt,ie*vt),Math.max(Se*vt,ie*vt),qt,Ut);mt(n.stucco,-Z,Z,Y+.15,Math.abs(ot),0,U.height),mt(n.painted,-Z-.025,Z+.025,Y+.14,Math.abs(ot),1.99,2.06);for(let Q0=0;Q0<=8;Q0++){const Rt=-.9+.091*Q0,Me=Q0===0||Q0===8?.018:.009;mt(n.ironG,Rt-Me,Rt+Me,Y-.044,Y-.016,.045,1.99)}for(const Q0 of[.045,.26,1.01,1.78,1.96])mt(n.ironG,-.92,-.15,Y-.05,Y,Q0,Q0+.032);for(const Q0 of[.23,1.54])mt(n.ironB,-.22,-.1,Y-.06,Y+.04,Q0,Q0+.07);const dt=vt>0?1.36:1.15;mt(n.painted,.13,8.75,dt,dt+.18,0,vt>0?2.78:1.88),mt(n.painted,.13,8.75,dt-.025,dt+.205,1.87,1.94);const zt=vt>0?2.55:1.02,Gt=vt>0?1.62:1.07;mt(n.timberDark,zt,zt+Gt,dt-.03,dt,.62,2.02);for(let Q0=0;Q0<28;Q0++)mt(n.timber,zt,zt+Gt,dt-.045,dt-.03,.63+Q0*.049,.67+Q0*.049);mt(n.painted,zt-.065,zt+Gt+.065,dt-.22,dt,.51,.6),mt(n.terra,zt-.08,zt+Gt+.08,dt-.24,dt,.6,.635);for(let Q0=0;Q0<=12;Q0++){const Rt=zt+Gt*Q0/12;mt(n.ironG,Rt-.011,Rt+.011,dt-.212,dt-.19,.63,2.07)}for(const Q0 of[.7,1.46,2.04]){mt(n.ironG,zt,zt+Gt,dt-.22,dt-.18,Q0,Q0+.028);for(const Rt of[zt,zt+Gt])mt(n.ironG,Rt-.012,Rt+.012,dt-.2,dt,Q0,Q0+.028)}for(const Q0 of[1.3,2.2,4.7,5.6,6.5,7.4])mt(n.painted,Q0-.4,Q0+.4,.79,dt,0,.31),mt(n.coir,Q0-.36,Q0+.36,.84,dt-.05,.31,.32);const[J,M0]=n0(Fe,.16,vt*1.01),[N0,Z0]=n0(Fe,.16,vt*2.38);i.push({p:[J,M0],q:[N0,Z0],n:[-Fe.ax,-Fe.az],top:2.42,base:1.65})}const C0=J1.walls.find(Y0=>Y0.id==="elena-north-corner-patio-wall");for(let Y0=0;Y0<2;Y0++){const ot=C0.points[Y0],vt=C0.points[Y0+1],mt=Math.hypot(vt[0]-ot[0],vt[1]-ot[1]),dt=[(vt[0]-ot[0])/mt,(vt[1]-ot[1])/mt],zt=[dt[1],-dt[0]],Gt={p:ot,d:dt,n:zt,H:C0.height},J=ns(Gt);J(n.stucco,Y0===1?.012:-.12,mt,-C0.thickness,0,0,C0.height),J(n.painted,-.14,mt+.14,-C0.thickness-.03,.04,C0.height,C0.height+.065);const M0=(N0,Z0=0)=>[ot[0]+N0*dt[0]+Z0*zt[0],ot[1]+N0*dt[1]+Z0*zt[1]];if(Y0)uh(n,Gt,t,e,c,Y1.lamp.out+C0.thickness/2);else{const{centre:N0,y:Z0,tileW:Q0,words:Rt,gap:Me}=Y1.sign,[Se,ie]=M0(N0-.04);p.push({x:Se,z:ie,y:Z0,nx:zt[0],nz:zt[1],text:Rt.join(" "),w:Rt.join("").length*Q0+2*Me});const qt=C0.doors[0],Ut=Math.hypot(qt.at[0]-ot[0],qt.at[1]-ot[1]);for(let re=0;re<10;re++){const de=Ut+qt.width*(re/10-.5);J(n.timberDark,de,de+qt.width/10-.003,0,.046,0,qt.height)}J(n.ironB,Ut-.07,Ut-.035,.04,.1,1.07,1.14)}for(const N0 of Y1.climbers.filter(Z0=>Z0.segment===Y0))i.push({p:M0(N0.from),q:M0(N0.to),n:zt,top:N0.base+N0.height-.17,base:N0.base,stemAt:Y0===0?.36:void 0})}const rt=Re.doorWidth/2;Ft(n.painted,d,-2.5/2,Re.wallWidth/2,-.09,.09,0,Re.wallHeight+Re.rise);const st=n.painted.seed,F0=n.terra.seed;n.painted.seed=n.terra.seed=-1;for(const Y0 of Re.steps){Ft(n.painted,d,-Y0.width/2,Y0.width/2,Y0.front,Y0.back,0,Y0.top-.02),Ft(n.painted,d,-Y0.width/2+.001,Y0.width/2-.001,Y0.front+.002,Y0.back-.001,Y0.top-.02,Y0.top-.003);for(let ot=0;ot<6;ot++){const vt=Y0.width*(ot/6-.5);Ft(n.terra,d,vt,vt+Y0.width/6-.004,Y0.front,Y0.back-.004,Y0.top-.02,Y0.top)}}n.painted.seed=st,n.terra.seed=F0;{const{height:Y0,ring:ot}=Re.bed,[vt,mt]=Re.steps,[dt,zt]=Pt(d,ot[0][0],ot[0][1]),[Gt,J]=Pt(d,...n0(Ht,0,.92)),M0=mt.width/2,N0=vt.width/2+.14,Z0=-.18/2,Q0=(qt,Ut)=>n0(d,qt,Ut),Rt=[Q0(M0,Z0),Q0(M0,mt.back),Q0(M0,vt.back),Q0(N0-.003,vt.back),Q0(N0-.003,J-.003),Q0(Gt,J-.003),Q0(Gt,Z0)],Me=(qt,Ut,re)=>n.painted.quad([Ut[0],re,Ut[1]],[qt[0],re,qt[1]],[qt[0],Y0,qt[1]],[Ut[0],Y0,Ut[1]]);Me(Rt[1],Rt[2],mt.top-.02);for(let qt=2;qt<Rt.length-1;qt++)Me(Rt[qt],Rt[qt+1],qt===2?vt.top-.02:-.012);const Se=Y0-.06,ie=[Q0(N0+.035,zt+.105),Q0(N0+.035,vt.back+.035),Q0(dt+.014,vt.back+.035),Q0(dt+.014,Z0-.11),Q0(Gt-.06,Z0-.11),Q0(Gt-.06,zt+.105)];n.painted.horizontal(Rt,Y0,!0,void 0,[ie]);for(let qt=0;qt<ie.length;qt++)Me(ie[qt],ie[(qt+1)%ie.length],Se);n.coir.horizontal(ie,Se)}{const{ring:Y0,height:ot}=Re.eastPlanter,[,,[vt],[,mt],[dt]]=Y0.map(([qt,Ut])=>Pt(d,qt,Ut)),[zt,Gt,J]=Re.steps,M0=-Gt.width/2,N0=-.18/2,Z0=(qt,Ut)=>n0(d,qt,Ut),Q0=dt+.12,Rt=[Z0(M0,N0),Z0(M0,J.front),Z0(M0,Gt.back-.004),Z0(M0,zt.back),Z0(-zt.width/2,zt.back),Z0(vt,zt.back),Z0(vt,mt+.03),Z0(vt-.009,mt+.009),Z0(vt-.03,mt),Z0(Q0,mt),Z0(Q0,-1.119),Z0(dt-.018,-1.119),Z0(dt-.018,N0),Z0(-2.5/2,N0)],Me=(qt,Ut,re)=>{for(let de=0;de<re;de++){const[ke,Ie]=qt[de],[Ee,Xe]=qt[(de+1)%qt.length],io=Ut[de]??-.012;io>=ot||n.painted.quad([ke,io,Ie],[Ee,io,Xe],[Ee,ot,Xe],[ke,ot,Ie])}};Me(Rt,[J.top,Gt.top-.02,Gt.top,zt.top-.02],Rt.length-1);const Se=[Z0(dt+.1,mt+.12),Z0(vt,mt+.12),Z0(vt,N0-.09),Z0(dt+.1,N0-.09)];n.painted.horizontal(Rt,ot,!0,void 0,[Se]);const ie=ot-.065;Me(Se,Se.map(()=>ie),Se.length),n.coir.horizontal(Se,ie)}{const Y0=Re.rise,ot=Y0+Re.doorHeight,vt=rt-.054,mt=vt-.077,dt=n.timberDark,zt=dt.seed,Gt=(qt,Ut,re)=>{const[de,ke]=n0(d,qt,Ut);return[de,re,ke]},J=[[Y0+.009,Y0+.124],[Y0+.67,Y0+.819],[ot-.168,ot-.079]];Ft(dt,d,-rt,rt,-.098,-.086,Y0,ot);for(const[qt,Ut]of[[J[0][1],J[1][0]],[J[1][1],J[2][0]]]){const re=Ut-qt,de=yt+ts+.1;dt.seed=-re;for(let ke=0;ke<4;ke++){const Ie=mt*(ke*.5-1),Ee=Ie+mt*.5,Xe=(He,L)=>[ke%2?.106-He:He,de+(ke<2?L:re-L)],io=(He,L,B,K,e0,$)=>dt.quadUV(Gt(He,L,qt),Gt(He,L,Ut),Gt(K,e0,Ut),Gt(K,e0,qt),Xe(B,0),Xe(B,re),Xe($,re),Xe($,0));io(Ie,-.098,0,Ie+.005,-.108,.003),io(Ie+.005,-.108,.003,Ee-.005,-.108,.103),io(Ee-.005,-.108,.103,Ee,-.098,.106)}}dt.seed=zt;for(const qt of[-1,1]){const Ut=(re,de,ke,Ie)=>Ft(dt,d,qt>0?re:-de,qt>0?de:-re,ke,-.097,Y0,Ie);Ut(mt,vt,-.13,ot-.079),Ut(vt+.009,rt,-.125,ot-.046),Ut(vt+.017,vt+.032,-.142,ot-.061)}Ft(dt,d,-rt,rt,-.125,-.097,ot-.046,ot),Ft(dt,d,-vt-.032,vt+.032,-.142,-.097,ot-.061,ot-.046),dt.horizontal(xe(d,-vt-.032,vt+.032,-.142,-.098),ot-.061,!1);for(const[qt,Ut]of J){const re=(de,ke,Ie,Ee)=>dt.quadUV(Gt(-mt,ke,de),Gt(-mt,Ee,Ie),Gt(mt,Ee,Ie),Gt(mt,ke,de),[de,0],[Ie,0],[Ie,2*mt],[de,2*mt]);re(qt,-.098,qt,-.124),re(qt,-.124,qt+.007,-.13),re(qt+.007,-.13,Ut-.007,-.13),re(Ut-.007,-.13,Ut,-.124),re(Ut,-.124,Ut,-.098)}const M0=-vt+.041,N0=Y0+.81;Ft(n.ironB,d,M0-.017,M0+.017,-.141,-.128,N0-.126,N0+.058),Ft(n.ironB,d,M0-.009,M0+.009,-.18,-.139,N0-.009,N0+.009),Ft(n.ironB,d,M0-.012,M0+.079,-.184,-.17,N0-.009,N0+.009);const[Z0,Q0]=n0(d,M0+.049,-.129),Rt=new a0(-d.cx,0,-d.cz),Me=new Bs().setFromUnitVectors(new a0(0,1,0),Rt),Se=$o([[.03,0],[.03,.007],[.014,.014],[.013,.03],[.027,.036],[.032,.053],[.025,.071],[0,.079]],0,0,0,16);Je.push(Se.applyQuaternion(Me).translate(Z0,N0-.091,Q0));for(const qt of[-rt-Re.frame.width,rt])Ft(n.painted,d,qt,qt+Re.frame.width,-.15,.1,0,2.36);Ft(n.painted,d,-rt,rt,-.15,.1,ot,2.36),n.painted.horizontal(xe(d,-rt,rt,-.15,-.125),ot,!1);const ie=(qt,Ut,re,de,ke)=>{const Ie=Xe=>{const io=qt*(Xe/8-1),He=.0275*(1+Math.cos(Math.PI*io/qt)),L=(B,K)=>{const[e0,$]=n0(d,io,B);return[e0,K+He,$]};return[L(Ut-.06,de),L(-Ut,de),L(-Ut,re),L(Ut-.06,re)]};let Ee=Ie(0);n.painted.quad(Ee[0],Ee[1],Ee[2],Ee[3]);for(let Xe=1;Xe<=16;Xe++){const io=Ie(Xe);for(let He=ke?0:1;He<4;He++){const L=(He+1)%4;n.painted.quad(Ee[He],io[He],io[L],Ee[L])}Ee=io}n.painted.quad(Ee[3],Ee[2],Ee[1],Ee[0])};ie(Re.frame.copingHalfWidth-.027,.177,2.3,2.346,!1),ie(Re.frame.copingHalfWidth,.205,2.34,2.395,!0)}const et=J1.walls.find(Y0=>Y0.id==="cervantes-north-garden-wall-west"),[wt,xt]=et.points,Nt=Jt(xt,[wt[0]-xt[0],wt[1]-xt[1]]),kt=Math.hypot(wt[0]-xt[0],wt[1]-xt[1]);Ft(n.painted,Nt,0,kt,-.11,.11,0,et.height+Qt),Ft(n.painted,Nt,0,kt,-.14,.14,et.height+Qt,et.height+Qt+.065);for(const Y0 of[.15,2.6,6.2,9.5,13.8,18.3,21.6,25.2,28.7])i.push({p:n0(Nt,Y0,-.13),q:n0(Nt,Y0+2.12,-.13),n:[-Nt.cx,-Nt.cz],top:2.75,base:1.25});for(const Y0 of[-.535,-.175])Ft(n.ironB,Ht,-1.015,-.665,Y0-.175,Y0+.175,0,.004),Ft(o,Ht,-1.004,-.676,Y0-.164,Y0+.164,.004,.006);ho.forEach((Y0,ot)=>{const vt=Qt*(ot+1)/ho.length,[mt,dt,zt,Gt]=xe(Ht,Y0,ho[ot+1]??ao,.02,.78),J=(M0,N0,Z0=0)=>n.painted.quad([M0[0],Z0,M0[1]],[N0[0],Z0,N0[1]],[N0[0],vt,N0[1]],[M0[0],vt,M0[1]],0,Z0);J(dt,mt),J(Gt,zt),J(mt,Gt,Qt*ot/ho.length),ot===ho.length-1&&J(zt,dt),Ft(o,Ht,Y0-.016,Y0+.095,.01,.78,vt-.043,vt+.004)})}Z5(n,e,t,p,i);const b0=Le,ht=6.05;Ft(n.stucco,b0,Co,Mo,-ve-.3,-ve,0,ht),Ft(n.stucco,b0,Co,Mo,ve,ve+.3,0,ht),Ft(n.painted,b0,Co,Mo,-ve,ve,Ho,Ho+.25),Ft(n.stucco,b0,Co,Mo,-ve-.3,ve+.3,ht-.2,ht),n.soffit.horizontal(xe(b0,Co,Mo,-ve,ve),Ho,!1),b.push(Hs(b0,Co-.3,ve+.3,0,ht,ve-.1,Qt+1.48,.3)),b.push(Hs(b0,Mo-.3,ve+.3,0,ht,1.1,Qt+1.73,.3));{const[U,Y]=n0(b0,3.4,0);Ka(n,b0,3.4,Ho),a.push({x:U,y:Ho-.39,z:Y}),c.push({x:U,y:Ho-.39,z:Y,hanging:!0});const Z=n0(b0,Co-.3,-ve-.3),t0=n0(b0,Co-.3,ve+.3),m0=t0[0]-Z[0],X=t0[1]-Z[1],d0=Math.hypot(m0,X),S0=[m0/d0,X/d0];Kn(n,{p:Z,d:S0,n:[-b0.ax,-b0.az],len:d0,H:ht});const g0=n0(b0,1.68,ve-.01);p.push({x:g0[0],y:Qt+1.74,z:g0[1],nx:-b0.cx,nz:-b0.cz,text:"CALLE MIGUEL 1 19",w:1.04});for(const y0 of[-1,1]){const k0=($0,C0,rt,st,F0,et,wt)=>Ft($0,b0,C0,rt,y0*ve-Math.max(y0*st,y0*F0),y0*ve-Math.min(y0*st,y0*F0),Qt+et,Qt+wt);k0(n.painted,Co,7.1,0,.045,0,.14),k0(n.timberDark,2.24,3.96,0,.084,0,2.3),k0(n.painted,2.18,4.02,0,.26,0,.095),k0(n.terra,2.23,3.97,.08,.24,.095,.11);for(const $0 of[2.33,3.11]){k0(n.timber,$0,$0+.76,.084,.11,.11,2.22);for(const[C0,rt]of[[.2,.86],[.97,2.13]])k0(n.timberDark,$0+.08,$0+.68,.11,.132,C0,rt),k0(n.timber,$0+.11,$0+.65,.132,.145,C0+.035,rt-.035)}for(const $0 of[3.02,3.16])k0(n.ironB,$0,$0+.034,.11,.19,.92,.98);k0(n.timberDark,5.13,5.91,0,.035,1,2.08);for(let $0=0;$0<18;$0++)k0(n.timber,5.16,5.88,.035,.056,1.04+.055*$0,1.08+.055*$0);k0(n.terra,5.08,5.96,0,.13,.96,1)}}{const U=Lo.find($0=>$0.id==="miguel-inner"),Y=U.pts[U.pts.length-2],Z=U.pts[U.pts.length-1],t0=Jt(Y,[Z[0]-Y[0],Z[1]-Y[1]]),m0=Math.hypot(Z[0]-Y[0],Z[1]-Y[1]);b.push(Hs(t0,m0-.6,2.6,0,3.6,.85,Qt+2,.35));for(const $0 of[-1,1]){const C0=(F0,et,wt,xt,Nt,kt,Y0)=>Ft(F0,Ae,et,wt,$0>0?xt:-Nt,$0>0?Nt:-xt,Qt+kt,Qt+Y0);C0(n.painted,-.36,yo-.94,1.27,1.55,0,3.4),C0(n.timberDark,1.08,2.58,1.2,1.275,0,2.25);for(const F0 of[1.14,1.85]){for(const[et,wt]of[[.12,.84],[.95,2.15]])C0(n.timber,F0,F0+.65,1.18,1.2,et,wt);C0(n.ironB,F0+.53,F0+.58,1.13,1.19,.89,.95)}C0(n.painted,1.03,2.63,1.03,1.265,0,.08);const rt=n0(Ae,yo-1,$0*.54),st=n0(Ae,yo-1,$0*1.7);i.push({p:rt,q:st,n:[-Ae.ax,-Ae.az],top:3.28,base:2.48})}n.soffit.horizontal(xe(Ae,-.35,yo,-1.27,1.27),Ho,!1),Ft(n.painted,Ae,-.35,yo,-1.4,1.4,Ho,Ho+.24);for(const $0 of[2.55,7.35])Ka(n,Ae,$0,Ho);for(const $0 of[-1,1]){const C0=1.27*$0,rt=Math.min(C0,C0-$0*.05),st=Math.max(C0,C0-$0*.05);Ft(n.timberDark,Ae,6.35,7.26,rt,st,Qt,Qt+2.14);for(let F0=0;F0<3;F0++)Ft(n.timber,Ae,6.43,7.18,rt-.02,st+.02,Qt+.16+F0*.63,Qt+.71+F0*.63)}b.push(Hs(Ae,yo-1.18,1.55,0,4,1.05,Qt+1.68,.24));const X=n0(t0,m0-.6,2.6),d0=n0(t0,m0-.6,-2.6),S0=d0[0]-X[0],g0=d0[1]-X[1],y0=Math.hypot(S0,g0),k0=[S0/y0,g0/y0];Kn(n,{p:X,d:k0,n:[k0[1],-k0[0]],len:y0,H:3.6})}const X0=(U,Y)=>{const[Z,t0]=Pt(Ht,U,Y);return Z>-.95&&Z<4.3&&t0<0},_0=(U,Y)=>kr(r,U,Y),J0=(U,Y)=>wo(lo[1],U,Y,.35)||wo(lo[2],U,Y,.35)||wo(lo[3],U,Y,.35)||wo(lo[0],U,Y,.1);for(const U of Lo){let Y=0;for(let Z=0;Z+1<U.pts.length;Z++){const t0=U.pts[Z],m0=U.pts[Z+1],X=Math.hypot(m0[0]-t0[0],m0[1]-t0[1]),d0=[(m0[0]-t0[0])/X,(m0[1]-t0[1])/X];for(const S0 of[-1,1]){const g0=[-d0[1]*S0,d0[0]*S0],y0=.3;let k0=null,$0=null;const C0=st=>{if(k0===null)return;const F0=k0,et=st,wt=t0[0]+d0[0]*((F0+et)/2)+g0[0]*(U.hw+.06),xt=t0[1]+d0[1]*((F0+et)/2)+g0[1]*(U.hw+.06),Nt=ci(wt,xt);if(U.id==="cervantes"&&S0>0&&(Z===2||Z===1&&F0>X-1.3)){k0=null;return}if(U.id==="cervantes"&&Z===1&&S0<0&&Math.abs(et-12.6)<.01&&F0<11.28){const kt=(N0,Z0,Q0)=>[t0[0]+d0[0]*N0+g0[0]*Z0,Q0,t0[1]+d0[1]*N0+g0[1]*Z0],Y0=[[F0,.75,.87,Nt+.2],[11.28,.75,.87,Nt+.2],[12.01,.785,.92,.014],[12.29,.86,.95,.014],[12.34,.911,.946,.014]].map(([N0,Z0,Q0,Rt])=>[kt(N0,Z0,0),kt(N0,Q0,0),kt(N0,Z0,Rt),kt(N0,Q0,Rt)]),[ot,vt,mt,dt]=Y0[0];n.painted.quad(vt,ot,mt,dt);for(let N0=1;N0<Y0.length;N0++){const[Z0,Q0,Rt,Me]=Y0[N0-1],[Se,ie,qt,Ut]=Y0[N0];n.painted.quad(Z0,Se,qt,Rt),n.painted.quad(ie,Q0,Me,Ut),n.painted.quad(Me,Rt,qt,Ut)}const[zt,Gt,J,M0]=Y0[Y0.length-1];n.painted.quad(zt,Gt,M0,J),k0=null;return}if(U.id==="cervantes"&&Z===2){const kt=(ot,vt,mt)=>[t0[0]+d0[0]*ot+g0[0]*vt,mt,t0[1]+d0[1]*ot+g0[1]*vt],Y0=[F0,...F0<ao&&et>ao?[ao]:[],et];for(let ot=1;ot<Y0.length;ot++){const vt=Y0[ot-1],mt=Y0[ot],dt=.18+Qt*Math.min(1,vt/ao),zt=.18+Qt*Math.min(1,mt/ao),Gt=S0>0?.75:.87,J=1.62-Gt;n.painted.quad(kt(vt,Gt,dt),kt(vt,J,dt),kt(mt,J,zt),kt(mt,Gt,zt)),n.painted.quad(kt(vt,Gt,0),kt(vt,Gt,dt),kt(mt,Gt,zt),kt(mt,Gt,0)),n.painted.quad(kt(mt,J,0),kt(mt,J,zt),kt(vt,J,dt),kt(vt,J,0))}k0=null;return}n.painted.obox(wt,xt,d0[0],d0[1],et-F0,.12,0,Nt+.2),k0=null},rt=st=>{if($0===null)return;const F0=$0,et=st;if(et-F0>.5){const wt=U.front+.13,xt=t0[0]+d0[0]*((F0+et)/2)+g0[0]*wt,Nt=t0[1]+d0[1]*((F0+et)/2)+g0[1]*wt,kt=Z===2&&S0<0&&Math.abs(F0-4.2)<.01&&et===X,Y0=U.id==="cervantes"&&(kt||oc(xt,Nt))?Ko([n.stucco.idx,n.painted.idx]):void 0,ot=1.85;n.stucco.obox(xt,Nt,d0[0],d0[1],et-F0,.26,-.02,ot),n.painted.obox(xt,Nt,d0[0],d0[1],et-F0+.02,.32,ot,ot+.06),n.painted.obox(xt,Nt,d0[0],d0[1],et-F0,.2,ot+.06,ot+.12),Y0==null||Y0();const vt=[t0[0]+d0[0]*F0+g0[0]*U.front,t0[1]+d0[1]*F0+g0[1]*U.front],mt=[t0[0]+d0[0]*et+g0[0]*U.front,t0[1]+d0[1]*et+g0[1]*U.front];i.push({p:vt,q:mt,n:[-g0[0],-g0[1]],top:ot+.1})}$0=null};for(let st=0;st<X;st+=y0){const F0=st+y0/2,et=t0[0]+d0[0]*F0+g0[0]*(U.hw+.06),wt=t0[1]+d0[1]*F0+g0[1]*(U.hw+.06);let xt=!_0(et,wt)&&!J0(et,wt);for(const Rt of Lo)Rt!==U&&Ns(Rt,et,wt).d<Rt.hw+.1&&(xt=!1);for(const Rt of lo)wo(Rt,et,wt,.05)&&(xt=!1);et>Zt.x0&&et<Zt.x1&&wt>Zt.z0&&wt<Zt.z1&&(xt=!1);const Nt=U.id==="pool-link"||U.id==="elena-north"&&F0<oi+8.8,kt=U.id==="cervantes"&&S0>0&&Math.abs(Pt(d,et,wt)[0])<.72,Y0=U===ni||U===ca&&(Y+F0>27.4||Y+F0<(S0>0?18.6:10)),ot=U.id==="cervantes"&&S0<0&&X0(et,wt);(kt||Nt||Y0||ot)&&(xt=!1);const vt=U.id==="cervantes"&&oc(et,wt);xt&&!vt&&k0===null&&(k0=st),(!xt||vt)&&C0(st);const mt=t0[0]+d0[0]*F0+g0[0]*(U.front+.15),dt=t0[1]+d0[1]*F0+g0[1]*(U.front+.15);let zt=!_0(mt,dt)&&!J0(mt,dt)&&!vc(mt,dt,.3);for(const Rt of Lo)Rt!==U&&Ns(Rt,mt,dt).d<Rt.front+.05&&(zt=!1);Math.hypot(mt+145.08,dt-52.69)<3.3&&(zt=!1),(Y0||ot||Nt||U.id==="elena-north"&&S0>0&&F0>33||U.id==="cervantes"&&S0>0&&Y+F0>12.5)&&(zt=!1),zt&&$0===null&&($0=st),zt||rt(st);const Gt=(U.hw+.15+U.front)/2,J=t0[0]+d0[0]*F0+g0[0]*Gt,M0=t0[1]+d0[1]*F0+g0[1]*Gt,[N0,Z0]=Pt(Ht,J,M0);!(N0>-.8&&N0<4.2&&Z0<-.7&&Z0>-3)&&xt&&!_0(J,M0)&&!vc(J,M0,.1)&&Math.round(F0/y0)%2===0&&f.push({x:J,z:M0,nx:g0[0],nz:g0[1],width:U.front-U.hw-.2,lane:U.id,s:Y+F0})}C0(X),rt(X)}Y+=X}}n.painted.obox((Zt.x0+Zt.x1)/2,Zt.z1+.1,1,0,Zt.x1-Zt.x0,.2,0,.5),K5(n),j3(n),F3(t,e);const L0=(U,Y,Z=!0,t0="")=>{if(!U.vertexCount)return;const m0=new Yt(U.build(),Y);m0.castShadow=Z,m0.receiveShadow=!0,m0.name=t0,t.add(m0)};L0(H,It({key:"elena-sill",surface:`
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
}`}),!0,"elena-whitewash"),L0(w0,It({key:"elena-pendant-glass",transparent:!0,physical:!0,params:{transparent:!0,depthWrite:!1,side:No},surface:`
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
  vec2 centre = axis*(${Qe.lantern.along}-uCoverB[0].x);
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
}`}),!1,"elena-pendant-glass"),L0(s,di(),!0,"eva-whitewash"),L0(n.stucco,e.stucco,!0,"stucco"),L0(n.painted,e.painted,!0,"painted"),L0(n.glass,e.glass,!1,"glass"),L0(n.timber,e.timber,!0,"timber"),L0(n.timberDark,e.timberDark,!0,"timberDark"),L0(n.ironG,e.ironGreen,!0,"ironG"),L0(n.ironB,e.ironBlack,!0,"ironB"),L0(n.terra,e.terracotta,!0,"terra"),L0(n.eaveClay,e.pot,!0,"eave-course"),L0(n.roof,e.roof,!0,"roof"),L0(n.soffit,e.painted,!1,"soffit"),L0(n.lantern,e.lanternPane,!1,"lantern"),L0(n.pane,e.lanternPane,!1,"lantern-panes");{const U=new $1(.032,12,8);for(const Y of a){const Z=new Yt(U,e.bulb);Z.position.set(Y.x,Y.y,Y.z),Z.scale.set(1,1.35,1),t.add(Z)}}if(Je.length){const U=new Yt(rn(Je),e.ironBlack);U.castShadow=!0,U.receiveShadow=!0,U.name="lantern-iron",t.add(U)}if(Tn.length){const U=new Yt(rn(Tn),e.terracotta);U.castShadow=!0,U.receiveShadow=!0,U.name="tile-mouths",t.add(U)}L0(o,e.junctionStone,!0,"elena-inserts"),L0(Q,ah(),!1,"elena-lion-border"),L0(n.ceramic,e.ceramicBlue,!1,"ceramic"),L0(n.awning,e.awning,!0,"awnings"),L0(n.shutterG,e.timberGreen,!0,"shutters-green"),L0(n.coir,e.coir,!1,"doormats"),L0(n.hose,e.hose,!0,"hose"),L0(n.rubber,e.rubber,!1,"rubber");for(const[U,Y]of b.entries()){const Z=new Yt(Y,U<2?e.painted:e.stucco);Z.castShadow=!0,Z.receiveShadow=!0,t.add(Z)}return{group:t,masses:r,lanterns:c,climbers:i,beds:f,signs:p,bulbs:a}}function gh(){return{stucco:lr(),stuccoWarm:lr(new Dt(1,.97,.92),"stuccoWarm"),painted:r3(),glass:d3(),timber:W1(new Dt(.3,.15,.07),"timber"),timberDark:W1(new Dt(.16,.085,.045),"timberDark"),timberBench:W1(new Dt(.11,.07,.045),"timberBench"),ironGreen:dc(new Dt(.035,.085,.055),"ironGreen"),ironBlack:dc(new Dt(.018,.018,.02),"ironBlack"),terracotta:l3(),rubber:h3(),roof:f3(),leaves:Fa("leaves",.72),bracts:Fa("bracts",.6),fronds:Fa("fronds",.5),bark:ia(),palmBark:ia(new Dt(.24,.19,.13),"palmbark"),pot:p3(),ceramicBlue:la(null,new Dt(.55,.62,.78),"ceramicBlue"),ceramicWhite:la(null,new Dt(.8,.8,.76),"ceramicWhite"),coping:m3(),steel:w3(),poolTile:b3(),awning:u3(),lantern:hr(7),lanternPane:y3(),bulb:hr(55),foliageCore:g3(),brass:v3(),lawnLime:It({key:"elena-rim",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float grain = vnoise(wp*185.);
  float mottling = fbm2(wp.xz*13.+wp.y*5.);
  s.albedo = vec3(.89,.87,.83)*(.95+.05*mottling+.03*grain);
  s.rough=.91;
  s.height=.00075*grain+.0011*mottling;
  return s;
}`}),junctionStone:It({key:"elena-aggregate",surface:li+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  // IMG_2286/2355/2540. Only the three H3 nosings have this worn
  // edge. The two flush lids and E1 aggregate are separate below.
  float footprint = max(length(dFdx(wp)),length(dFdy(wp)));
  vec2 offset = wp.xz - vec2(${Ht.ox},${Ht.oz});
  vec2 axis = vec2(${Ht.ax},${Ht.az});
  float across = dot(offset,vec2(-axis.y,axis.x));
  float course = floor(wp.y*5.+.5);
  float station = course < 1.5 ? ${ho[0]} : (course < 2.5 ? ${ho[1]} : ${ho[2]});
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
}`}),lawn:It({key:"elena-turf",uniforms:{uPoolPlan:{value:ei()}},surface:`
${ti}
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  // D2's sightline skirts sit 4 cm above the water behind the ground.
  // Respect the same hole as the ground until #389 trims the skirts.
  if (abs(wp.y + 0.12) < 0.001 && readPool(wp.xz, wp.z > 82.0).r > 0.5) discard;
  PS s = newPS();
  float pixel = length(fwidth(wp.xz));
  float grain = vnoise2(wp.xz * 138.);
  float dry = smoothstep(0.36,0.77,fbm2(wp.xz*1.24)+0.15*(grain-0.52));
  // IMG_2505 and 2714. The middle pool's lawns are watered: green, with only faint dry patches.
  if (wp.x > -142. && wp.x < -106. && wp.z > 70. && wp.z < 109. && wp.y < .05) dry *= .25;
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
}`}),cushion:wn(new Dt(.72,.68,.6),"cushion"),lounger:wn(new Dt(.75,.74,.72),"loungerframe"),lifeRing:wn(new Dt(.75,.12,.06),"lifering"),lifeRingWhite:wn(new Dt(.8,.8,.78),"liferingw"),soil:wn(new Dt(.12,.08,.05),"soil"),timberGreen:W1(new Dt(.035,.11,.06),"timberGreen"),coir:M3(),hose:wn(new Dt(.03,.22,.06),"hose"),soilMound:S3()}}function wh(e,o,t){const{water:s,id:n}=o,a=new jt,c=new jt,i=new jt;i.horizontal(s,Kl);const f=s.map(([p,m],h)=>{const[r,u]=s[(h+s.length-1)%s.length],[l,w]=s[(h+1)%s.length],x=Math.hypot(w-u,l-r);return(g,v)=>[p+(w-u)*g/x,v,m-(l-r)*g/x]});let d=0;for(let p=0;p<s.length;p++){const m=(p+1)%s.length,h=f[p],r=f[m],u=d+Math.hypot(s[p][0]-s[m][0],s[p][1]-s[m][1]);c.quadUV(h(0,-.4),r(0,-.4),r(0,0),h(0,0),[d,-.4],[u,-.4],[u,0],[d,0]);const l=[[0,-.018],[-.032,-.012],[-.042,.006],[-.034,.023],[-.02,.03],[.06,.002],[.063,0]];for(let w=1;w<l.length;w++){const x=l[w-1],g=l[w];a.quadUV(h(...x),r(...x),r(...g),h(...g),[d,0],[u,0],[u,.03],[d,.03])}d=u}for(const[p,m,h]of[[c,t.poolTile,"mosaic"],[a,t.coping,"coping"],[i,x3(o),"water"]]){const r=new Yt(p.build(),m);r.name=n+"-"+h,r.receiveShadow=!0,r.castShadow=h==="coping",e.add(r)}}function xh(e,o){const t=new mo;t.name="pool-gardens";const s=[];for(const h of o)wh(t,h,e);const n=[],a=(h,r=.022)=>{const u=new A1(h.map(l=>new a0(...l)));n.push(new x1(u,h.length*7,r,10,!1))},c=(h,r)=>{n.push(new Io(.055,.07,.028,16).translate(h,.014,r))};function i(h,r,u){const[l,w]=u,x=r[0]-h[0],g=r[1]-h[1],v=Math.hypot(x,g);for(const z of[-1,1]){const[S,y]=z<0?h:r,b=l+x*z/2,M=w+g*z/2;c(S,y),a([[S,0,y],[S,.59,y],[(S+b)/2,.79,(y+M)/2],[b,.56,M],[b,-.96,M]]),s.push({x:S,z:y,r:.09})}for(const z of[-.12,-.44,-.76])n.push(new Qo(v,.028,.1).rotateY(-Math.atan2(g,x)).translate(l,z,w))}for(const h of o)for(const r of h.ladders??[])i(...r);for(const{steps:h}of o){if(!h)continue;const{start:[r,u],forward:[l,w]}=h;for(const x of[-.35,.35]){const g=(z,S)=>[r+z*l-x*w,S,u+z*w+x*l],v=g(-.35,0);c(v[0],v[2]),a([v,g(-.35,.68),g(-.21,.86),g(.12,.8),g(.95,.39),g(1.11,.21),g(1.11,-.74)]),s.push({x:v[0],z:v[2],r:.08})}}for(const[h,r]of o.flatMap(u=>u.showers??[]))c(h,r),a([[h,0,r],[h,1.8,r],[h-.03,1.99,r],[h-.19,2.13,r],[h-.33,2.13,r],[h-.36,2.09,r]],.024),n.push(new Io(.031,.068,.046,20).translate(h-.36,2.07,r)),n.push(new Io(.027,.03,.07,16).rotateZ(Math.PI/2).translate(h-.041,1.04,r)),s.push({x:h,z:r,r:.07});const f=[],d=[];for(const[h,r]of o.flatMap(u=>u.covers??[]))f.push(new Io(.14,.14,.008,48).translate(h,.004,r)),d.push(new Io(.012,.012,.003,12).translate(h+.08,.009,r));for(const[h,r]of o.flatMap(u=>u.drains??[])){const u=new jt;u.box(h-.19,0,r-.19,h+.19,.006,r+.19),f.push(u.build()),d.push(new Io(.15,.15,.006,48).translate(h,.009,r));for(const l of[.054,.079,.104,.129])n.push(new on(l,.004,6,48).rotateX(Math.PI/2).translate(h,.013,r));for(let l=0;l<4;l++)n.push(new Qo(.27,.005,.008).rotateY(l*Math.PI/4).translate(h,.014,r));n.push(new Io(.042,.042,.01,24).translate(h,.015,r))}for(const[h,r]of[[f,e.coping],[d,e.ironBlack]]){if(!h.length)continue;const u=new Yt(rn(h),r);u.receiveShadow=!0,t.add(u)}const p=[],m=[];for(const{centre:h,rings:r}of o)for(const[u,l]of r??[]){const w=Math.atan2(h[0]-u,h[1]-l);c(u,l),n.push(new Io(.025,.031,1.23,12).translate(u,.615,l));const x=g=>g.translate(0,0,.104).rotateY(w).translate(u,.92,l);n.push(new Qo(.042,.04,.21).rotateY(w).translate(u+.08*Math.sin(w),1.135,l+.08*Math.cos(w))),p.push(x(new on(.287,.064,14,56)));for(let g=0;g<4;g++)m.push(x(new on(.287,.066,14,6,.32).rotateZ(g*Math.PI/2-.16))),m.push(x(new on(.351,.006,6,16,Math.PI/2).rotateZ(g*Math.PI/2)));s.push({x:u,z:l,r:.13})}for(const[h,r]of[[n,e.steel],[p,e.lifeRing],[m,e.lifeRingWhite]]){if(!h.length)continue;const u=new Yt(rn(h),r);u.castShadow=u.receiveShadow=!0,t.add(u)}return{group:t,obstacles:s}}function bh(e){const{group:o,obstacles:t}=xh(e,[Ma,Sa]),s=new jt,n=new jt;s.box(-.55,0,-.45,.55,.51,.45),s.box(-.575,.51,-.475,.575,.57,.475);for(const a of[-1,1]){const c=a*.265;n.box(c-.235,.048,.45,c+.235,.477,.454);for(let i=0;i<10;i++)s.box(c-.228,.062+.04*i,.454,c+.228,.09+.04*i,.472);n.box(c-.02,.38,.471,c+.02,.42,.485)}for(const[a,c]of[[s,e.painted],[n,e.ironBlack]]){const i=new Yt(a.build(),c);i.position.set(-171.28,0,19.6),i.rotation.y=40.1*Math.PI/180,i.castShadow=i.receiveShadow=!0,o.add(i)}return t.push({x:-171.28,z:19.6,r:.72}),{group:o,obstacles:t}}function yh(e,o,t=!1){const n=Math.max(96,Math.round(512/o*.22)),a=document.createElement("canvas");a.width=512,a.height=n;const c=a.getContext("2d");c.fillStyle="#e9e6dc",c.fillRect(0,0,512,n);const i=Math.max(1,Math.round(o/.15));c.strokeStyle="rgba(120,120,110,0.55)",c.lineWidth=2;for(let d=1;d<i;d++)c.beginPath(),c.moveTo(d/i*512,0),c.lineTo(d/i*512,n),c.stroke();if(c.strokeStyle="#1d3f8f",c.lineWidth=n*.06,c.strokeRect(n*.07,n*.07,512-n*.14,n-n*.14),c.fillStyle="#1d3f8f",c.font="600 "+Math.round(n*.5)+"px Georgia, 'Times New Roman', serif",c.textAlign="center",c.textBaseline="middle",c.fillText(e,512/2,n*.54,512*.86),e==="CALLE ELENA 18 36"){c.clearRect(0,0,512,n);let d=0;for(const p of e.split(" ")){const m=p.length*34;c.fillStyle="#14181e",c.fillRect(d,15,m,66),c.fillStyle="#faf9ed",c.font="bold 44px Georgia, serif",c.fillText(p,d+m/2,50,m-6),d+=m+12}}if(t||e==="CALLE DE ELENA"||e==="CALLE MIGUEL 1 19"){const d=512/e.length;c.clearRect(0,0,512,n),c.font="bold "+Math.round(n*.81)+"px Georgia, serif",[...e].forEach((p,m)=>{p!==" "&&(c.fillStyle="#181923",c.fillRect(m*d+1,0,d-2,n),c.fillStyle="#fffced",c.fillText(p,(m+.5)*d,n*.54,d-5))})}const f=new P1(a);return f.colorSpace=kc,f.anisotropy=4,f}function Jn(e,o=18){return new Br(e.map(([t,s])=>new We(t,s)),o)}function Mh(){const e=[[428,-8,180],[430,-6,90],[430,8,90],[425,13,0],[329,13,0],[325,10,-50],[323,4,0],[318,4,0],[315,8,35],[312,9,0],[106,9,0],[102,13,0],[96,13,0],[92,9,0],[69,9,0],[65,13,0],[60,13,0],[56,9,0]],o=new jt,t=64,s=o.vertex([0,-.008,0],[0,-1,0],0,0),n=o.vertex([0,.009,0],[0,1,0],0,0);let a=[];for(const[f,d,p]of e){const m=p*Math.PI/180,h=Array.from({length:t},(r,u)=>{const l=2*Math.PI*u/t,w=Math.cos(l),x=Math.sin(l),g=w*f/1e3,v=x*f/1e3;return o.vertex([g,d/1e3,v],[w*Math.sin(m),Math.cos(m),x*Math.sin(m)],g,v)});for(let r=0;r<t;r++){const u=(r+1)%t;a.length?(o.tri(a[r],h[r],h[u]),o.tri(a[r],h[u],a[u])):o.tri(s,h[r],h[u])}a=h}for(let f=0;f<t;f++)o.tri(n,a[(f+1)%t],a[f]);const c=It({key:"elena-lawn-cover",surface:`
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
}`}),i=new Yt(o.build(),c);return i.name="elena-lawn-cover",i.position.set(-154.68,.098,61.42),i.receiveShadow=!0,i}function Sh(e,o){const t=new mo;t.name="props";const s=[],n=[];for(const v of o.signs){const z=v.h??(v.text.length<=3?.18:.22),S=new jr(v.w,z),y=la(yh(v.text,v.w,v.darkTiles),new Dt(.8,.8,.76),"sign-"+v.text.replace(/\s/g,"")),b=new Yt(S,y);b.position.set(v.x+v.nx*.012,v.y,v.z+v.nz*.012),b.lookAt(v.x+v.nx,v.y,v.z+v.nz),t.add(b)}const a=Jn([[0,0],[.17,0],[.2,.05],[.25,.42],[.28,.46],[.29,.5],[.255,.5],[.23,.46],[0,.44]]),c=Jn([[0,0],[.11,0],[.13,.04],[.16,.28],[.18,.31],[.15,.31],[0,.29]]),i=Jn([[0,0],[.12,0],[.2,.12],[.24,.3],[.2,.48],[.16,.52],[.18,.55],[.14,.55],[0,.5]]),f=Jn([[0,0],[.22,0],[.27,.035],[.255,.04],[.2,.012],[0,.012]],24),d=[[0,0],[.17,0],[.18,.023],[.185,.07],[.245,.41],[.265,.417],[.272,.476],[.268,.486],[.249,.486],[.232,.436],[0,.436]],p=Jn(d,32),m=p.getIndex().array,h=(d.length-1)*6,r=[],u=[];for(let v=0;v<m.length;v+=h){const z=v+h;r.push(...m.subarray(v,z-6)),u.push(...m.subarray(z-6,z))}p.setIndex(r.concat(u)),p.clearGroups(),p.addGroup(0,r.length,0),p.addGroup(r.length,u.length,1);const l=It({key:"elena-arch-clay",surface:`PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
      PS s = newPS();
      float height = wp.y - ${yt.toFixed(4)};
      float south = 1.0 - step(0.0, dot(wp.xz - vec2(${St.ox},${St.oz}), vec2(${St.cx},${St.cz})));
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
    }`}),w=(v,z,S,y,b="none",M=!1,P=0)=>{const E=P?new Yt(p,[l,e.soil]):new Yt(M?i:y?a:c,M?e.ceramicBlue:e.pot);P&&!y&&E.scale.set(.66,.64,.66),E.position.set(v,z+(P?.012*(y?1:.7):.03),S);const q=new Yt(f,P?l:e.pot);q.position.set(v,z,S),q.scale.setScalar(y?1:.7),q.receiveShadow=!0,t.add(q),E.rotation.y=v*3.1,E.castShadow=!0,E.receiveShadow=!0,t.add(E);const G=y?.5:M?.55:.31;s.push({x:v,y:z+G+(P&&y?.47-P*.055:y?.45:.26),z:S,r:P&&y?.46:y?.48:.28,n:y?520:180,flower:b,hall:!!P}),n.push({x:v,z:S,r:y?.38:.25})};for(const v of[-1,1]){const[z,S]=n0(St,8.25,v);w(z,yt,S,!0,"none",!1,v)}const x=new jt,g=new jt;for(const[v,z]of[[9.55,-.91],[10.08,.92],[11.15,-.93],[11.55,.94]]){const[S,y]=n0(St,v,z),b=(M,P,E,q,G,T,A)=>{const[I,R]=n0(St,v+P,z+E);M.obox(I,R,St.ax,St.az,q,G,yt+T,yt+A)};b(x,0,0,.677,.395,0,.255),b(g,0,0,.636,.357,.255,.292);for(const M of[-1,1])b(x,M*.33,0,.04,.42,.255,.314),b(x,0,M*.19,.62,.04,.255,.314);n.push({x:S,z:y,r:.25}),s.push({x:S,y:yt+.57,z:y,r:.28,n:180,flower:"none",hall:!0});for(let M=0;M<3;M++){const[P,E]=n0(St,v+.24*M,z);s.push({x:P,y:yt+.81+M*.23+(z>0?.12:0),z:E,r:.34+.03*M,n:235,hall:!0})}}for(const v of[new Yt(x.build(),e.painted),new Yt(g.build(),e.soil)])v.castShadow=v.receiveShadow=!0,v.name="elena-hedge-bed",t.add(v);for(const[v,z,S]of[[1.78,-ve+.35,!0],[1.68,ve-.35,!0],[5.6,-ve+.3,!1]]){const[y,b]=n0(Le,v,z);w(y,Qt,b,S,"none",!S)}for(const v of[-1,1]){const[z,S]=n0(Ae,yo-1.72,v*.86);w(z,Qt,S,!1,"red")}for(const[v,z]of[[-150.6,46.7],[-158.6,26.6],[-146,47.6]])w(v,0,z,!1,"red");{const v=new jt,[z,S]=n0(Le,5.75,ve-.28),y=Le.ax,b=Le.az;for(let P=-2;P<=2;P++)v.obox(z+Le.cx*P*.082,S+Le.cz*P*.082,y,b,1.5,.074,.42,.46);for(const P of[.55,.67,.79])v.obox(z+Le.cx*.17,S+Le.cz*.17,y,b,1.5,.045,P,P+.105);for(const P of[-.65,.65])v.obox(z+y*P,S+b*P,y,b,.06,.4,0,.42),v.obox(z+y*P+Le.cx*.17,S+b*P+Le.cz*.17,y,b,.05,.05,.42,.9);const M=new Yt(v.build().translate(0,Qt,0),e.timberBench);M.castShadow=!0,M.receiveShadow=!0,t.add(M),n.push({x:z+y*.5,z:S+b*.5,r:.35},{x:z-y*.5,z:S-b*.5,r:.35})}return t.add(Mh()),{group:t,balls:s,obstacles:n}}const zh=`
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
}`,kh=`
layout(location = 1) out highp vec4 gNormal;
uniform vec3 uSunColor; uniform float uGain;
varying float vLit; varying float vFade;
void main(){
  vec2 c = gl_PointCoord - 0.5;
  float a = smoothstep(0.5, 0.1, length(c));
  if (vLit < 0.5 || a < 0.01) discard;
  gl_FragColor = vec4(uSunColor * uGain * a * vFade, 1.0);
  gNormal = vec4(0.0);
}`;function Ph(e){const o=new mo;o.name="motes";const t=[];for(const n of e){const a=new Float32Array(n.n*3),c=new Float32Array(n.n*4);for(let u=0;u<n.n;u++)c[u*4]=Math.random(),c[u*4+1]=Math.random(),c[u*4+2]=Math.random(),c[u*4+3]=Math.random();const i=new Fo;i.setAttribute("position",new Nc(a,3)),i.setAttribute("aSeed",new Nc(c,4));const f=n.a1-n.a0,d=n.c1-n.c0,p=new Sc({vertexShader:zh,fragmentShader:kh,uniforms:{uTime:Vt.uTime,uSunColor:Vt.uSunColor,tShadow:{value:null},uShadowMat:{value:new Ye},uBoxMin:{value:new a0(0,n.y0,0)},uBoxSize:{value:new a0(f,n.y1-n.y0,d)},uPx:{value:800},uBias:{value:.001},uGain:{value:1.6}},blending:f2,depthWrite:!1,transparent:!0}),m=new d2(i,p);m.frustumCulled=!1;const[h,r]=n0(n.f,n.a0,n.c0);m.matrixAutoUpdate=!1,m.matrix.makeBasis(new a0(n.f.ax,0,n.f.az),new a0(0,1,0),new a0(n.f.cx,0,n.f.cz)),m.matrix.setPosition(h,0,r),m.renderOrder=20,o.add(m),t.push(p)}return{group:o,bind:(n,a)=>{const c=n.shadow.map;for(const i of t)i.uniforms.tShadow.value=c?c.texture:null,i.uniforms.uShadowMat.value.copy(n.shadow.matrix),i.uniforms.uPx.value=a,i.uniforms.uBias.value=Math.abs(n.shadow.bias)*1.5+3e-4,i.visible=!!c}}}async function Ah(e,o,t){const s=new mo;s.name="world";const n=gh(),a=()=>new Promise(D=>setTimeout(D,0));o(.05,"Laying the terracotta");const c=i3(A3(I3)),i=new Yt(A5(mi),c);i.receiveShadow=!0,i.name="ground",s.add(i);{const D=new Fo,_=[[1,Eo,-Ct,.12],[Qe.level.rampLength,Eo,.12,Ct],[Eo,Te.a1,-Te.hw,Te.hw],[$e.a0,$e.a1+.3,-1.7,$e.hw]],j=[],C=[];for(const[V,N,H,Q]of _){const h0=j.length/3;for(const[x0,p0]of[[V,H],[N,H],[N,Q],[V,Q]]){const[q0,j0]=n0(St,x0,p0);j.push(q0,yt,j0)}C.push(h0,h0+2,h0+1,h0,h0+3,h0+2)}if(D.setAttribute("position",new be(j,3)),D.setAttribute("normal",new be(j.map((V,N)=>N%3===1?1:0),3)),D.setAttribute("uv",new be(new Array(j.length/3*2).fill(0),2)),D.setIndex(C),D.computeVertexNormals(),D.getAttribute("normal").getY(0)<0){for(let V=0;V<C.length;V+=3)[C[V+1],C[V+2]]=[C[V+2],C[V+1]];D.setIndex(C),D.computeVertexNormals()}const O=new Yt(D,c);O.receiveShadow=!0,s.add(O)}await a();const f=new jt,d=(D,_,j,C,F,O,V=O)=>{const N=(H,Q,h0)=>{const[x0,p0]=n0(D,H,Q);return[x0,h0,p0]};f.quad(N(_,C,O),N(_,F,O),N(j,F,V),N(j,C,V))},p=-1.075;d(Ht,0,ao,p,.02,0,Qt);const[m,h]=n0(Ht,0,p),[r,u]=n0(Ht,ao,p),l=[-Ht.cx,0,-Ht.cz];f.tri(f.vertex([m,0,h],l,0,0),f.vertex([r,Qt,u],l,ao,Qt),f.vertex([r,0,u],l,ao,0)),ho.forEach((D,_)=>d(Ht,D,ho[_+1]??ao,.02,.78,Qt*(_+1)/ho.length)),s.add(O5(n,c)),s.add(T5(n)),s.add(P5(n,c)),s.add(D5(n,t.foliageDensity)),s.add(V5(n)),d(Ht,ao,Vr,-1.12,1.12,Qt);const w=(D,_=!1)=>{const j=V=>Pt(Ht,...n0(Le,V,D))[1],C=_?Mo:(-1.12-j(0))/(j(1)-j(0)),[F,O]=n0(Le,C,D);return[F,Qt+(_?.001:0),O]};f.quad(w(-ve),w(ve),w(ve,!0),w(-ve,!0)),d(Go,0,ae.end,-.64,ae.across[0],0,.5),ae.risers.forEach((D,_)=>d(Go,D+Xs,ae.risers[_+1]??ae.end,ae.across[0],ae.across[1],.5*(_+1)/ae.risers.length)),s.add($5(n));const x=Lo.find(D=>D.id==="miguel-inner");for(let D=1;D<x.pts.length;D++){const[_,j]=x.pts[D-1],[C,F]=x.pts[D],O=Jt([_,j],[C-_,F-j]);d(O,-.07,Math.hypot(C-_,F-j)+.07,-1.15,1.15,Qt+5e-4*D)}const g=(D,_)=>{const[j,C]=n0(Ae,-.35,D);if(_)return[j,Qt+.002,C];const O=(-1.5-Pt(Ue,j,C)[1])/(Ae.ax*Ue.cx+Ae.az*Ue.cz);return[j+Ae.ax*O,Qt,C+Ae.az*O]};f.quad(g(-1.27,!0),g(1.27,!0),g(1.27,!1),g(-1.27,!1)),si.draw(f);const v=new Yt(f.build(),c);v.receiveShadow=!0,v.name="cervantes-upper-lane",s.add(v),o(.2,"Raising the walls");const z=vh(n);z.signs.push(...J2),s.add(z.group),s.add(k3(n,t.foliageDensity,!1)),await a(),o(.45,"Filling the pools");const S=bh(n);s.add(S.group);const y=Sh(n,z);s.add(y.group),await a();const b=[...S.obstacles,...y.obstacles],M=(D,_)=>{if(_3(D,_))return!1;const[j,C]=Pt(St,D,_);if(j>=Te.a1-.34&&j<=$e.a1&&Math.abs(C)<$e.hw)return!1;const F=j>Eo-.55?1.15:Ct;let O=j>=-1.38&&j<Te.a1-.34&&Math.abs(C)<F-.22;if(ic(j,C,.22)&&(O=!0),j>=0&&j<Te.a1&&Math.abs(C)<Ct&&!O)return!1;for(const ct of Lo){const w0=Ns(ct,D,_);w0.d<=ct.hw-.05&&w0.s>=ct.walk[0]&&w0.s<=ct.walk[1]&&(O=!0)}if(!O)for(const ct of lo)wo(ct,D,_,-.22)&&(O=!0);!O&&D>Zt.x0+.25&&D<Zt.x1&&_>Zt.z0+.25&&_<Zt.z1-.25&&(O=!0),!O&&D>-137.65&&D<-119.7&&_>85.8&&_<99.3&&(O=rc(D,_)||D>-137.58+Math.max(0,_-89.43)*.45&&D<-121&&_>86.3&&_<98),W5(D,_)&&(O=!0);const[V,N]=Pt(I1,D,_);V>=-.56&&V<$s-.22&&Math.abs(N)<.31&&(O=!0);const[H,Q]=Pt(Go,D,_);if(H>=0&&H<ae.end&&(Q<-.6||Q>ae.across[1])&&Math.abs(Q)<1.4||H>2.4&&H<3.7&&Math.abs(Q)>.61&&Math.abs(Q)<1.4||(O=V2(D,_)||Fl(D,_)||tr(D,_)||(Y2(D,_)??O),I2(D,_)||!O&&!A2(D,_))||_>89&&_<101&&D<-134&&D>-140&&(_e(D,_,mc)||jo(D,_,mc)<.22))return!1;const[h0,x0]=Pt(Ae,D,_);if(h0>yo-1.39&&h0<yo-.78&&Math.abs(x0)>.8&&Math.abs(x0)<1.8||h0>-.78&&h0<.1&&Math.abs(x0)>.63&&Math.abs(x0)<1.9)return!1;const[p0,q0]=Pt(Fe,D,_);if(p0>-1&&p0<.4&&Math.abs(q0)>.51&&Math.abs(q0)<3.9)return!1;const[j0,B0]=Pt(Le,D,_);if(Math.abs(j0-Mo+.15)<.36&&Math.abs(B0)>.9&&Math.abs(B0)<ve+.3||j0>Co-.48&&j0<Co+.15&&Math.abs(B0)>1.14&&Math.abs(B0)<1.94||Yl(D,_,.38)||$l(D,_,.38))return!1;for(const ct of b)if(Math.hypot(D-ct.x,_-ct.z)<ct.r+.2)return!1;return!0};o(.6,"Training the bougainvillea");const P=eh(n,z,t.foliageDensity,(D,_,j)=>vc(D,_,j),y.balls);s.add(P.group);const E=E3(P.group,n,t.foliageDensity);for(const D of P.obstacles)b.push(D);await a();const q=[];for(const D of z.lanterns.filter(_=>_.hanging)){const _=new u2(16761993,1.3,6.5,2);_.position.set(D.x,D.y-.9,D.z),_.castShadow=!1,s.add(_),q.push(_)}const G=[];{const[D,_]=n0(St,Eo/2,0);G.push([D,_,St.ax,St.az,Eo/2,Ct,Ms,2.4]);const[j,C]=n0(Le,(Mo+Co)/2,0),[F,O]=n0(Ae,yo/2,0);G.push([F,O,Ae.ax,Ae.az,yo/2,1.27,Ho,1.5]),G.push([j,C,Le.ax,Le.az,(Mo-Co)/2,ve,Ho,2.2])}Vn("covered passages",G.length,Vt.uCoverA.value.length),G.forEach((D,_)=>{Vt.uCoverA.value[_].set(D[0],D[1],D[2],D[3]),Vt.uCoverB.value[_].set(D[4],D[5],D[6],D[7])});const T=G.map(D=>({cx:D[0],cz:D[1],ax:D[2],az:D[3],halfLen:D[4]+1.2,halfWidth:D[5]+.2,height:D[6]+.2,density:.2}));{const D=Te.a0,_=$e.a1,[j,C]=n0(St,(D+_)/2,0);T.push({cx:j,cz:C,ax:St.ax,az:St.az,halfLen:(_-D)/2,halfWidth:Te.hw+.2,height:3.6,density:.18})}Vn("shaft air boxes",T.length,qe.air);const A=(D,_)=>{for(const j of G){const C=D-j[0],F=_-j[1],O=C*j[2]+F*j[3],V=-C*j[3]+F*j[2];if(Math.abs(O)<j[4]&&Math.abs(V)<j[5]+.1)return Math.min(1,(j[4]-Math.abs(O))/2)}return 0},I=(D,_)=>{for(const F of ui.mats){const O=D-F.x,V=_-F.z,N=Math.cos(F.angle),H=Math.sin(F.angle);if(Math.abs(N*O+H*V)<F.along&&Math.abs(-H*O+N*V)<F.across)return"pebble"}const[j,C]=Pt(St,D,_);if(ic(j,C)&&Math.abs(C)>Ct)return"tile";if(j>0&&j<1.65&&C>.12&&C<Ct)return"rubber";for(const F of lo)if(wo(F,D,_)&&F.kind===2)return"glaze";if(tr(D,_)&&Yr(D,_)[0]>=.15)return"tile";if(rc(D,_)||_>85&&D>-139)return"deck";for(const F of Lo)if(Ns(F,D,_).d<F.hw&&F.kind===2)return"glaze";return"tile"},R=Ph([{f:St,a0:.2,a1:Eo,c0:-Ct+.05,c1:Ct-.05,y0:yt+.1,y1:Ms-.1,n:1400},{f:St,a0:Eo,a1:$e.a1,c0:-1.7,c1:$e.hw,y0:yt+.1,y1:3.3,n:1600}]);s.add(R.group),e.add(s),o(1,"Ready");const W=[...P.emitters,{x:hc[0],z:hc[1],kind:"pool"},{x:lc[0],z:lc[1],kind:"pool"}];return{group:s,sections:E,mats:n,arch:z,walkable:M,groundY:ci,surfaceAt:I,coverAt:A,airs:T,lights:q,emitters:W,motes:R}}const Th=2.1,Tr=3.8,Ih=.75;class Eh{constructor(o){it(this,"x",0);it(this,"z",0);it(this,"yaw",0);it(this,"pitch",0);it(this,"eye",1.62);it(this,"y",0);it(this,"vx",0);it(this,"vz",0);it(this,"phase",0);it(this,"crouchT",0);it(this,"yawVel",0);it(this,"dip",0);it(this,"lastGround",0);it(this,"onStep",null);it(this,"speed",0);this.env=o}teleport(o,t,s,n,a){this.x=o,this.z=t,this.yaw=s*Math.PI/180,this.pitch=n*Math.PI/180,this.vx=this.vz=0,this.lastGround=this.env.groundY(o,t),this.y=a!==void 0?a-this.eye:this.lastGround}update(o,t,s){var y;this.yaw+=t.lookDX,this.pitch=Math.max(-1.35,Math.min(1.35,this.pitch-t.lookDY)),this.yawVel=this.yawVel*.85+t.lookDX/Math.max(o,.001)*.15;const n=t.crouch?1:0;this.crouchT+=(n-this.crouchT)*Math.min(1,o*8);const a=t.crouch?Ih:t.run?Tr:Th,c=Math.sin(this.yaw),i=-Math.cos(this.yaw),f=Math.cos(this.yaw),d=Math.sin(this.yaw);let p=c*t.move.y+f*t.move.x,m=i*t.move.y+d*t.move.x;const h=Math.hypot(p,m);h>1&&(p/=h,m/=h);const r=p*a,u=m*a,l=h>.01?7:9;this.vx+=(r-this.vx)*Math.min(1,o*l),this.vz+=(u-this.vz)*Math.min(1,o*l);const w=this.x,x=this.z,g=Math.max(1,Math.ceil(Math.hypot(this.vx,this.vz)*o/.08));for(let b=0;b<g;b++){const M=this.vx*o/g,P=this.vz*o/g,E=this.x+M,q=this.z+P;this.env.walkable(E,q)?(this.x=E,this.z=q):this.env.walkable(E,this.z)?(this.x=E,this.vz*=.5):this.env.walkable(this.x,q)?(this.z=q,this.vx*=.5):(this.vx*=.2,this.vz*=.2)}const v=Math.hypot(this.x-w,this.z-x);this.speed=o>0?v/o:0;const z=this.env.groundY(this.x,this.z);Math.abs(z-this.lastGround)>.05&&(this.dip=Math.min(.05,this.dip+.025)),this.lastGround=z,this.y+=(z-this.y)*Math.min(1,o*10),this.dip*=Math.exp(-o*7);const S=this.phase;this.phase+=v*(t.run?2.15:2.6),Math.floor(S/Math.PI)!==Math.floor(this.phase/Math.PI)&&this.speed>.3&&((y=this.onStep)==null||y.call(this,this.speed))}apply(o,t,s){const n=this.eye-(this.eye-1.05)*this.crouchT,a=t,c=Math.min(1,this.speed/Tr),i=Math.abs(Math.sin(this.phase))*(.022+.03*c)*a*Math.min(1,this.speed/.6),f=Math.sin(this.phase)*.012*a*Math.min(1,this.speed/.6),d=Math.sin(s*1.6)*.004*a,p=Math.cos(this.yaw),m=Math.sin(this.yaw);o.position.set(this.x+p*f,this.y+n+i+d-this.dip*a,this.z+m*f),o.rotation.order="YXZ";const h=ee.clamp(-this.yawVel*.012,-.05,.05)*a+Math.sin(this.phase*.5)*.004*a*c;o.rotation.set(this.pitch+Math.sin(s*.9)*.002*a,-this.yaw,h)}}function Ir(e,o,t=!1){const s=Math.floor(e.sampleRate*o),n=e.createBuffer(2,s,e.sampleRate);for(let a=0;a<2;a++){const c=n.getChannelData(a);let i=0,f=0,d=0;for(let p=0;p<s;p++){const m=Math.random()*2-1;t?(i=.99765*i+m*.099,f=.963*f+m*.2965,d=.57*d+m*1.0526,c[p]=(i+f+d+m*.1848)*.18):c[p]=m}}return n}function Er(e,o,t){const s=Math.floor(e.sampleRate*o),n=e.createBuffer(2,s,e.sampleRate);for(let a=0;a<2;a++){const c=n.getChannelData(a);for(let i=0;i<s;i++){const f=i/e.sampleRate;c[i]=(Math.random()*2-1)*Math.pow(1-f/o,3)*.5}for(const i of t){const f=Math.floor((i+a*.0031)*e.sampleRate);f<s&&(c[f]+=.6*(1-i/o))}}return n}class Dh{constructor(o){it(this,"ctx",null);it(this,"master");it(this,"dry");it(this,"wetIn");it(this,"wetOut");it(this,"passageSend");it(this,"courtSend");it(this,"noise");it(this,"pink");it(this,"cicadas",[]);it(this,"pools");it(this,"poolGain");it(this,"poolPanner");it(this,"outside");it(this,"nextSong",0);it(this,"nextVoice",0);it(this,"birds");it(this,"whistle");it(this,"enabled",!0);this.pools=o.filter(t=>t.kind==="pool"),this.birds=o.filter(t=>t.kind==="cicada")}start(){if(!this.enabled)return;if(this.ctx){this.ctx.state!=="running"&&this.ctx.resume();return}const o=window.AudioContext||window.webkitAudioContext;if(!o)return;const t=new o;this.ctx=t,t.resume(),this.noise=Ir(t,3),this.pink=Ir(t,6,!0);const s=t.createBiquadFilter();s.type="highpass",s.frequency.value=36;const n=t.createDynamicsCompressor();n.threshold.value=-18,n.ratio.value=3,this.master=t.createGain(),this.master.gain.value=0,this.master.gain.setTargetAtTime(.9,t.currentTime,.18),this.master.connect(s).connect(n).connect(t.destination),this.dry=t.createGain(),this.dry.connect(this.master),this.outside=t.createGain(),this.outside.connect(this.dry),this.wetIn=t.createGain(),this.wetOut=t.createGain(),this.wetOut.gain.value=.5,this.wetOut.connect(this.master);const a=t.createConvolver();a.buffer=Er(t,.75,[.009,.018,.027,.041,.055]);const c=t.createConvolver();c.buffer=Er(t,1.3,[.03,.07]),this.passageSend=t.createGain(),this.courtSend=t.createGain(),this.passageSend.gain.value=0,this.courtSend.gain.value=.25,this.wetIn.connect(this.passageSend).connect(a).connect(this.wetOut),this.wetIn.connect(this.courtSend).connect(c).connect(this.wetOut),t.listener.positionY.value=1.6,this.beds()}setEnabled(o){o&&!this.enabled&&this.ctx&&(this.nextSong=this.ctx.currentTime+.6),this.enabled=o,this.ctx&&this.master.gain.setTargetAtTime(o?.9:0,this.ctx.currentTime,.1)}loop(o,t=1){const s=this.ctx.createBufferSource();return s.buffer=o,s.loop=!0,s.playbackRate.value=t,s.loopStart=Math.random()*.5,s.start(0,Math.random()*o.duration),s}panner(o,t,s,n=3,a=1.2){const c=this.ctx.createPanner();return c.panningModel="HRTF",c.distanceModel="inverse",c.refDistance=n,c.rolloffFactor=a,c.positionX.value=o,c.positionY.value=t,c.positionZ.value=s,c}beds(){const o=this.ctx;{const t=this.loop(this.pink,1),s=o.createBiquadFilter();s.type="bandpass",s.frequency.value=1400,s.Q.value=.4;const n=o.createGain();n.gain.value=.016;const a=o.createOscillator();a.frequency.value=.07;const c=o.createGain();c.gain.value=.009,a.connect(c).connect(n.gain),a.start(),t.connect(s).connect(n).connect(this.outside)}for(const[t,s,n]of[[-214,8.3,.67],[-75,11.8,.84]]){const a=o.createBiquadFilter();a.type="lowpass",a.frequency.value=750,a.Q.value=-3;const c=o.createGain();c.gain.value=.037;const i=o.createOscillator();i.frequency.value=1/s;const f=o.createGain();f.gain.value=.022,i.connect(f).connect(c.gain);const d=o.createGain();d.gain.value=420,i.connect(d).connect(a.frequency),i.start(),this.loop(this.pink,n).connect(a).connect(c).connect(this.panner(t,0,250,85,.35)).connect(this.outside)}this.trees(this.birds);{const t=this.loop(this.noise,.5),s=o.createBiquadFilter();s.type="bandpass",s.frequency.value=600,s.Q.value=3,this.poolGain=o.createGain(),this.poolGain.gain.value=0;const n=o.createOscillator();n.frequency.value=.6;const a=o.createGain();a.gain.value=300,n.connect(a).connect(s.frequency),n.start(),this.poolPanner=this.panner(0,0,0,4.5,1.1),t.connect(s).connect(this.poolGain).connect(this.poolPanner).connect(this.dry)}this.whistle=o.createPeriodicWave([0,0,0,0],[0,1,.085,.025]),this.nextSong=o.currentTime+.65}trees(o){const t=this.ctx,s=[];for(const n of o)s.every(a=>Math.hypot(a.x-n.x,a.z-n.z)>12)&&s.push(n);for(const n of s.slice(0,7)){const a=this.loop(this.noise,1),c=t.createBiquadFilter();c.type="bandpass",c.frequency.value=4200+Math.random()*2500,c.Q.value=6;const i=t.createGain();i.gain.value=0;const f=t.createOscillator();f.type="square",f.frequency.value=55+Math.random()*60;const d=t.createGain();d.gain.value=.5,f.connect(d).connect(i.gain),f.start();const p=t.createGain();p.gain.value=0;const m=this.panner(n.x,3.5,n.z,2.5,1.4);a.connect(c).connect(i).connect(p).connect(m),m.connect(this.dry),m.connect(this.wetIn),this.cicadas.push({g:p,p:m,x:n.x,z:n.z})}}add(o){const t=o.filter(s=>s.kind==="cicada");this.birds.push(...t),this.pools.push(...o.filter(s=>s.kind==="pool")),this.ctx&&this.trees(t)}song(o,t){const s=this.ctx,n=this.nextVoice;this.nextVoice=1-n;const a=this.birds.filter(m=>{const h=Math.hypot(o-m.x,t-m.z);return h>5&&h<17}),c=a[Math.floor(Math.random()*a.length)]??this.birds[0];if(!c){this.nextSong=1/0;return}const i=this.panner(c.x,4.4,c.z,8,.65);i.connect(this.outside);const f=.91+Math.random()*.18;let d=s.currentTime+.04;const p=(m,h,r,u,l)=>{const w=s.createOscillator();w.setPeriodicWave(this.whistle);const x=m*(.9+Math.random()*.2);w.frequency.setValueAtTime(h*f,d),w.frequency.exponentialRampToValueAtTime(r*f,d+x*.32),w.frequency.exponentialRampToValueAtTime(u*f,d+x*.86),w.frequency.exponentialRampToValueAtTime(u*f*.92,d+x);const g=s.createGain();g.gain.setValueAtTime(0,d);const v=l*(2+Math.random()*.5);g.gain.linearRampToValueAtTime(v,d+.012),g.gain.exponentialRampToValueAtTime(v*.65,d+x*.62),g.gain.linearRampToValueAtTime(0,d+x),w.connect(g).connect(i),w.start(d),w.stop(d+x),d+=x+.008+Math.random()*.014};if(!n)p(.19,1740,2310,2100,.021),p(.1,2040,1790,1590,.016),d+=.08+Math.random()*.12,p(.13,1470,1690,2590,.019),Math.random()<.7&&p(.15,2610,2490,1780,.014);else{p(.095,2980,3550,2460,.012),d+=.1;const m=3+Math.floor(Math.random()*4);for(let h=0;h<m;h++){const r=3420-h*95;p(.062,r,r*1.15,r*.75,.012-h*.001)}}this.nextSong=d+2.2+Math.random()*4.8}step(o,t,s){if(!this.ctx||!this.enabled)return;const n=this.ctx,a=n.currentTime,c=n.createBufferSource();c.buffer=this.noise;const i=n.createBiquadFilter(),f=n.createBiquadFilter(),d=n.createGain(),p=(s?.4:1)*(.5+Math.min(.5,t/5))*(.94+Math.random()*.12);let m=.06;switch(o){case"glaze":i.type="bandpass",i.frequency.value=3200,i.Q.value=1.5,m=.09;break;case"pebble":i.type="bandpass",i.frequency.value=2200,i.Q.value=.6,m=.12;break;case"rubber":i.type="lowpass",i.frequency.value=320,i.Q.value=.7,m=.08;break;case"deck":i.type="bandpass",i.frequency.value=1500,i.Q.value=1,m=.05;break;default:i.type="bandpass",i.frequency.value=2400,i.Q.value=1.1,m=.06}if(f.type="peaking",f.frequency.value=350,f.gain.value=8,d.gain.setValueAtTime(0,a),d.gain.linearRampToValueAtTime(.32*p,a+.004),d.gain.exponentialRampToValueAtTime(.001,a+m),c.playbackRate.value=.94+Math.random()*.12,c.connect(i).connect(f).connect(d),d.connect(this.dry),d.connect(this.wetIn),c.start(a,Math.random()*2,m+.02),o==="pebble")for(let h=1;h<3;h++){const r=n.createBufferSource();r.buffer=this.noise;const u=n.createGain();u.gain.setValueAtTime(0,a+h*.025),u.gain.linearRampToValueAtTime(.12*p,a+h*.025+.003),u.gain.exponentialRampToValueAtTime(.001,a+h*.025+.04),r.connect(i),r.connect(u).connect(this.dry),r.start(a+h*.025,Math.random()*2,.05)}}update(o,t,s,n,a,c){if(!this.ctx)return;const i=this.ctx,f=i.listener,d=i.currentTime;f.positionX&&(f.positionX.setTargetAtTime(o,d,.05),f.positionY.setTargetAtTime(t,d,.05),f.positionZ.setTargetAtTime(s,d,.05),f.forwardX.setTargetAtTime(Math.sin(n),d,.05),f.forwardY.value=0,f.forwardZ.setTargetAtTime(-Math.cos(n),d,.05),f.upX.value=0,f.upY.value=1,f.upZ.value=0),this.passageSend.gain.setTargetAtTime(.9*a,d,.3),this.courtSend.gain.setTargetAtTime(.25*(1-a),d,.3),this.cicadas.forEach((h,r)=>{const u=Math.max(0,Math.sin(c*(.09+r*.013)+r*2.1));h.g.gain.setTargetAtTime(.019*u*u*(1-.6*a),d,.5)});let p=1/0,m;for(const h of this.pools){const r=Math.hypot(o-h.x,s-h.z);r<p&&(p=r,m=h)}m&&(this.poolPanner.positionX.value=m.x,this.poolPanner.positionZ.value=m.z),this.poolGain.gain.setTargetAtTime(.08*Math.max(0,1-p/14),d,.4),this.outside.gain.setTargetAtTime(1-a*.59,d,.32),this.enabled&&d>=this.nextSong&&this.song(o,s)}}const zi=Jt([-100.46,74.56],[45.08,-26.42]),Es=(e,o)=>n0(zi,e,o),tf=(e,o)=>Pt(zi,e,o),qh={x0:-125,x1:-46,z0:38,z1:154};function zn(e,o,t,s,n,a,c){const[i,f]=Es(s,n);return{id:e,label:o,photo:"IMG_"+t,x:i,z:f,yaw:a,pitch:c,fov:62,note:"Provisional · separate from pool, Jorge and Picasso"}}const ki=[zn("E2","Eva · east lawn",2336,-11.96,0,59.6,-11),zn("E2A","Eva · pool gate",2504,.045,0,239.6,-12),zn("E2B","Eva · bench",2727,38.4,0,235,-20),zn("E2C","Teodoro · inland",2493,0,40,329.6,-15),zn("E2D","Eva · paving",2732,18.8,0,218,-45),zn("E2E","Teodoro · gardens",2235,0,78,329.6,-12)],[V1,Dr]=Rr.find(e=>e.id==="jorge").points,Gh=Jt([V1[0],V1[1]],[Dr[0]-V1[0],Dr[1]-V1[1]]),h1=(e,o)=>n0(Gh,e,o),Rh={x0:-140,x1:-15,z0:100,z1:198};function kn(e,o,t,s,n,a,c,i){const[f,d]=h1(s,n);return{id:e,label:o,photo:"IMG_"+t,x:f,z:d,yaw:a,pitch:c,fov:62,note:i}}const Pi=[kn("J2","Jorge · bench",2182,117,0,240,-12,"Private thresholds opposite the bench"),kn("J2A","Jorge · west",2697,1,0,60,-8,"Flagstones and gateway"),kn("J2B","Teodoro · turn",2234,97,0,254,-19,"Drain and octagon branch"),kn("J2C","Guillermo · inland",2773,136.16,1.6,330,-14,"Squares into octagons"),kn("J2D","Guillermo · seaward",2823,136.16,-6,150,-16,"Return to the junction, truncated south of Jorge"),kn("J2E","Jorge · planter",2230,111,0,39,-32,"Reverse diagnostic of the first brick sill")],_h=[{id:"L3",label:"South pool · Dalí ramp",photo:"IMG_2294",x:-120.92,z:216.71,yaw:58,pitch:-5},{id:"L3C",label:"Open court",photo:"IMG_2980",x:-107.1,z:208,yaw:58,pitch:-9},{id:"L3R",label:"Return to Dalí",photo:"IMG_2978",x:-94.2,z:200,yaw:238,pitch:-7},{id:"L3D",label:"Clover deck",photo:"IMG_3033",x:-91,z:197,yaw:17,pitch:-9},{id:"L3P",label:"Palm and sea",photo:"IMG_2188",x:-91,z:173,yaw:175,pitch:-6},{id:"L3S",label:"Lawn from Paseo",photo:"IMG_2349",x:-75.69,z:202.94,yaw:316,pitch:-3}].map(e=>({...e,fov:62,ev:.7,time:"midday",note:"Provisional south garden sightline"})),Wh=[{id:"B3",label:"Barraka · approach",photo:"IMG_2616",x:30.45,z:99.8,yaw:132,pitch:-13,fov:62,ev:.85,note:"Estimated paving join to the green aisle"},{id:"B3A",label:"Barraka · planter",photo:"IMG_2346",x:32.3,z:102.56,yaw:92,pitch:-14,fov:62,ev:.85,note:"Two planted tiers with the cooking boat beyond"},{id:"B3B",label:"Beach · return",photo:"IMG_2615",x:45,z:117.25,yaw:315,pitch:-9,fov:62,ev:.85,note:"Reverse diagnostic from the sand beside the restaurant"},{id:"B3C",label:"Beach · sea",photo:"IMG_2347",x:41.7,z:113.51,yaw:139,pitch:-20,fov:62,ev:.85,note:"Estimated timber end and sea sightline"},{id:"B3D",label:"Barraka · frontage",photo:"IMG_2604",x:11,z:117.39,yaw:59,pitch:-5,fov:62,ev:.85,note:"Paseo, verge and awnings"}],Ch={x0:-130,x1:49,z0:90,z1:245},Ai=[{id:"P2",label:"Dalí · inside",photo:"IMG_2297",x:-120.7,z:230,yaw:229,pitch:-6,fov:62,note:"Closed pedestrian gate and mesh return"},{id:"P2A",label:"Dalí · apron",photo:"IMG_2297",x:-125.6,z:234.7,yaw:42,pitch:-10,fov:65,note:"Reverse of the parking view, outside the gate"},{id:"P2B",label:"Paseo · east",photo:"IMG_2350",x:-110.38,z:231.98,yaw:48,pitch:-7,fov:60,note:"Sandstone wall and timber edge toward Guillermo"},{id:"P2C",label:"Paseo · west",photo:"IMG_2352",x:-84.83,z:213.65,yaw:231,pitch:-8,fov:62,note:"Return to the Dalí apron"},{id:"P2D",label:"Guillermo · paseo",photo:"IMG_2766",x:-1.6,z:132.5,yaw:255,pitch:-8,fov:68,note:"Private gate and flush crossing"},{id:"P2E",label:"Guillermo · lawn",photo:"IMG_2602",x:-7.3,z:131.3,yaw:133,pitch:-4,fov:62,note:"Reverse view from inside the closed gate"},{id:"P2F",label:"Picasso · mouth",photo:"IMG_2613",x:28.7,z:97.4,yaw:314,pitch:-27,fov:62,note:"Grate at the lane handoff"},...Wh,..._h],ma=[{id:"X3A",label:"Cervantes → Car Park",photo:"IMG_2444",x:-88.5,z:19,yaw:59,pitch:-8,fov:62,time:"midday",note:"Approach from E1 s123 east along Cervantes across Calle de Picasso into the main car park"},{id:"X3B",label:"Cervantes east reverse",photo:"IMG_3202",x:-75.2,z:11,yaw:239,pitch:-10,fov:62,time:"midday",note:"Reverse from the car-park opening looking WSW back into Calle Cervantes"},{id:"X3C",label:"Car park north entrance",photo:"IMG_3131",x:-107.8,z:-61.9,yaw:258,pitch:-12,fov:62,time:"midday",note:"North entry barrier, bollard, asphalt apron, brick path and white plinth"},{id:"X3D",label:"Main car park island",photo:"IMG_3100",x:-42.5,z:22,yaw:312,pitch:-8,fov:62,time:"midday",note:"Looking NW from the bin store across the hedged palm & euphorbia island"},{id:"X3E",label:"South bays & garden",photo:"IMG_3098",x:-56,z:21.5,yaw:168,pitch:-12,fov:62,time:"midday",note:"Accessible bays, blue-white azulejo risers onto the terracotta plaza and formal garden"},{id:"X3F",label:"Bin store & hotel",photo:"IMG_3099",x:-48.5,z:20.8,yaw:94,pitch:-6,fov:62,time:"midday",note:"Car-park face of the bin store with overhanging bougainvillea and 4-storey hotel behind"},{id:"X3G",label:"Picasso long wall",photo:"IMG_3125",x:-36.2,z:15.3,yaw:326,pitch:-5,fov:62,time:"midday",note:"Calle Pintor Picasso looking NW along the long white wall and cypress hedge"},{id:"X3H",label:"Bin door & substation",photo:"IMG_3124",x:-25,z:32.5,yaw:308,pitch:-8,fov:62,time:"midday",note:"Service road looking NW past the kerbed footway, substation, recess wall and bin door"},{id:"X3I",label:"Service road to sea",photo:"IMG_3105",x:-31.5,z:26.5,yaw:145,pitch:-6,fov:62,time:"midday",note:"Looking SE down Calle Pintor Picasso past the hotel wing and utility row toward the tower"},{id:"X3J",label:"Picasso forecourt & tower",photo:"IMG_3118",x:4.5,z:70.5,yaw:315,pitch:-5,fov:62,time:"midday",note:"Forecourt looking NW at the white 3-slit tower, 90 MILES block and hotel wing"},{id:"X3K",label:"Beach lane mouth",photo:"IMG_2613",x:27.6,z:98.1,yaw:321,pitch:-11,fov:62,time:"midday",note:"Paseo handoff looking NNW across the drain grate, blue bollard (right), west footway and east eaves"},{id:"X3L",label:"E1–X3 paving seam",photo:"IMG_2444",x:-89.8,z:19.7,y:i0(-89.8,19.7)+.38,yaw:59,pitch:-24,fov:62,time:"midday",note:"Low oblique construction seam check across the E1 s123 paving and level handoff"}];function Lh(e){if(!e)return null;const o=e.toUpperCase();return o==="X3"?ma[0]:ma.find(t=>t.id===o)??null}function Qn(e,o,t,s,n,a,c=a+.3){const i=Jt(o,[s[0]-o[0],s[1]-o[1]]);return{a:e,b:t,frame:i,strip:a,mouth:c,length:Pt(i,...s)[0],cross:Pt(i,...n)[0]}}const Ti=[Qn("elena",Es(-24.5,0),"eva",Es(-13,0),Es(-16.9,0),.5),Qn("elena",Es(56,0),"eva",Es(47,0),Es(51.4,0),.36),Qn("eva",Es(0,76),"jorge",h1(93.415,-2),[-60.1,142.8],.34),Qn("jorge",h1(39,0),"coast",h1(39,6),h1(39,2.4),4),Qn("elena",[23.7,90.4],"coast",[31.5,99.8],[28.5,96.2],1,3)],qr=.7,jh=.4;function Bh(e,o,t){return Ti.some(s=>{if(e!==s.a&&e!==s.b)return!1;const[n,a]=Pt(s.frame,o,t);return Math.abs(a)>s.strip?!1:e===s.a?n>=0&&n<=s.cross+qr:n>=s.cross-qr&&n<=s.length})}function Fh(e,o,t){for(const s of Ti){if(e!==s.a&&e!==s.b)continue;const[n,a]=Pt(s.frame,o,t);if(n<0||n>s.length||Math.abs(a)>s.mouth)continue;const c=e===s.a?1:-1;if((n-s.cross)*c<jh)continue;const i=Math.max(-s.strip+.05,Math.min(s.strip-.05,a));return{to:c>0?s.b:s.a,spot:n0(s.frame,n,i),back:n0(s.frame,s.cross-c*.8,i)}}return null}const[U1,H1]=Ni.points,O1=Jt([(U1[0]+H1[0])/2,(U1[1]+H1[1])/2],[H1[1]-U1[1],U1[0]-H1[0]]);function Nh(e,o,t,s){if(e!=="coast")return null;const[n,a]=Pt(O1,o,t),c=Math.sin(s)*O1.ax-Math.cos(s)*O1.az;return Math.abs(n)>.75||Math.abs(a)>.6||c*-Math.sign(n)<.6?null:n0(O1,-Math.sign(n)*1.1,0)}const ue=e=>document.getElementById(e);function t1(e,o){ue("loader-bar").style.width=Math.round(e*100)+"%",ue("loader-text").textContent=o}function wc(e){const o=ue("fatal");o.hidden=!1,o.innerHTML="<div><h2>The pilot cannot start</h2><p>"+e+"</p></div>",ue("loader").hidden=!0}const Vh=()=>new Promise(e=>requestAnimationFrame(()=>e()));function Uh(e,o){if(wo(lo[1],e,o)||wo(lo[2],e,o))return"Calle Elena · covered walkway";if(wo(lo[3],e,o))return"Calle Miguel · covered passage";if(e>-139&&e<-118&&o>85.2)return"Middle pool";if(e>Zt.x0&&e<Zt.x1&&o>Zt.z0&&o<Zt.z1)return"North pool";if(e>2&&o>68)return"Picasso beach lane · provisional";if(_e(e,o,jn)||_e(e,o,Bn))return"Main car park · provisional";if(e>-92&&b1(e,o)[1]>.2)return"Calle Pintor Picasso · provisional";if(e>-88&&o>-65&&o<52)return"Calle de Picasso · provisional";let t="",s=9;for(const n of Lo){const a=Ns(n,e,o).d;a<s&&(s=a,t=n.name)}return t}const Vo={elena:{views:[...Ic,...ma],name:"Calle Elena",restart:"Back at the walkway steps"},eva:{views:ki,bounds:qh,name:"Eva and Teodoro",place:"Eva · Teodoro · provisional",restart:"Back at the Eva lawn"},jorge:{views:Pi,bounds:Rh,name:"Calle Jorge",place:"Jorge · provisional",restart:"Back at the Jorge bench"},coast:{views:Ai,bounds:Ch,name:"the Paseo",place:"Paseo · provisional",restart:"Back at the Dalí gate"}};async function Hh(){var Gt;Vi(),b2();const e=rl(),o=(Gt=e.cam)==null?void 0:Gt.toUpperCase();let t=["eva","jorge","coast"].find(J=>Vo[J].views.some(M0=>M0.id===o))??"elena";const s=()=>Vo[t].views[0];D3();{const J=new URLSearchParams(location.search);J.get("el")&&(Rn.el=Number(J.get("el"))),J.get("az")&&(Rn.az=Number(J.get("az")))}Xn&&document.body.classList.add("touch"),e.hud||document.body.classList.add("nohud");const n=ue("view"),a=new dr(e.time?{time:e.time}:{});e.quality?a.value.quality=e.quality:Xn&&!localStorage.getItem("villacana-pilot-settings-v2")&&(a.value.quality=dr.defaultQuality(!0)),(e.cam||!e.hud)&&(a.value.flashlight=!1);let c;try{c=new Tl(n,()=>a.value)}catch(J){wc("WebGL 2 is required. "+J.message);return}if(!c.caps.webgl2||!c.caps.halfFloat){wc("This browser lacks WebGL 2 with half-float render targets.");return}c.debug=e.debug;const i=c.renderer,f=new Mc,d=new p2(62,16/9,.05,400);f.add(d),t1(.05,"Lighting the sky");const p=new _l(i);f.add(p.dome);const m=new m2(16777215,1);m.castShadow=!0,f.add(m,m.target),c.sun=m;const h=new v2(16773596,0,22,.42,.55,1.6);h.position.set(.12,-.18,0),h.target.position.set(0,-.3,-4),d.add(h,h.target);let r=s().shafts??1,u=s().warm??0,l=0;c.viewEV=s().ev??0;let w=or(a.value.time);const x=()=>Vo[t].bounds??[void 0,E2,D2][l],g=()=>{q3(m,w.dir,_s[a.value.quality].shadowSize,x()),i.shadowMap.needsUpdate=!0},v=()=>l>0&&a.value.time==="golden"?.85:u,z=()=>{Vt.uSkyWarm.value=v(),w=or(a.value.time),m.color.copy(w.colour),m.intensity=Vt.uSunIntensity.value,c.sunColor.copy(w.colour).multiplyScalar(Vt.uSunIntensity.value/7),c.shaftGain=(a.value.time==="golden"?3.45:1)*r,c.flare=a.value.time==="midday"?.5:1,g(),p.refreshEnvironment(f);const J=Math.max(.1,Math.sin(w.sun.elevation*Math.PI/180)),M0=Vt.uSunIntensity.value*Math.pow(J,.6)*.42*(1+.9*Vt.uSkyWarm.value);Vt.uGroundBounce.value.setRGB(w.colour.r*.4*M0,w.colour.g*.26*M0,w.colour.b*.17*M0)},S=_s[a.value.quality];c.setQuality(S);const y=()=>Math.min(window.devicePixelRatio||1,2),b=()=>e.w&&e.h?[e.w,e.h]:[window.innerWidth,window.innerHeight],M=()=>{const[J,M0]=b();c.fit(J,M0,e.w?1:y()),d.aspect=J/M0,d.fov=J<M0?78:62,d.updateProjectionMatrix()};M(),z(),t1(.15,"Building "+Vo[t].name),await Vh();const E={elena:async()=>{var Z0;const J=G3().catch(Q0=>(console.warn("Miguel banana unavailable",Q0),null)),M0=await Ah(f,(Q0,Rt)=>t1(.15+.7*Q0,Rt),_s[a.value.quality]),N0=await J;return N0&&((Z0=M0.group.getObjectByName("W1"))==null||Z0.add(N0)),M0},eva:async()=>(await Ta(async()=>{const{buildEva:J}=await import("./index-Dj-L7Gsv.js");return{buildEva:J}},__vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14]),import.meta.url)).buildEva(f),jorge:async()=>(await Ta(async()=>{const{buildJorge:J}=await import("./index-CoMZocAA.js");return{buildJorge:J}},__vite__mapDeps([15,1,2,4,5,8,9,6,7,10,11,12,13,14]),import.meta.url)).buildJorge(f),coast:async()=>(await Ta(async()=>{const{buildCoast:J}=await import("./index-DdLSMrsm.js");return{buildCoast:J}},__vite__mapDeps([16,1,2,8,4,5,9,17,7,10,18,6,11,12,13,14]),import.meta.url)).buildCoast(f)},q={},G=async J=>{const M0=q[J];if(M0)return M0;const N0=await E[J](),Z0=N0.walkable;return N0.walkable=(Q0,Rt)=>Z0(Q0,Rt)||Bh(J,Q0,Rt),q[J]=N0};let T=await G(t);c.setAirBoxes(T.airs),i.shadowMap.needsUpdate=!0;const A=new Eh({walkable:(J,M0)=>T.walkable(J,M0),groundY:(J,M0)=>T.groundY(J,M0)});function I(J=!1){var Q0;const M0=t==="elena"&&(l>0?A.x>-103||A.z<-15:A.x>-95||A.z<-25),N0=l===2?A.z>22&&A.x>-48:A.z>28&&A.x>-42,Z0=M0?N0?2:1:0;Z0!==l&&(l=Z0,Vt.uSkyWarm.value!==v()?z():g()),(Q0=T.sections)!=null&&Q0.update(A.x,A.z,J)&&(i.shadowMap.needsUpdate=!0)}const R=new Dh(T.emitters);R.setEnabled(a.value.sound);let W=Vo[t].bounds?Vo[t].views.find(J=>J.id===o):cl(e.cam)??Lh(e.cam)??null;const D=(J,M0=!0)=>{A.teleport(J.x,J.z,J.yaw,J.pitch,J.y),I(!0);const N0=J.time??"golden";M0&&(c.viewEV=J.ev??0);const Z0=J.sunEl??NaN,Q0=J.sunAz??NaN;M0&&(u=J.warm??0);const Rt=M0?v():Vt.uSkyWarm.value,Me=!(Object.is(Ls.el,Z0)&&Object.is(Ls.az,Q0))||Rt!==Vt.uSkyWarm.value;if(Vt.uSkyWarm.value=Rt,M0&&(r=J.shafts??1,c.shaftGain=(a.value.time==="golden"?3.45:1)*r,Ls.el=Z0,Ls.az=Q0),M0&&(!e.time&&a.value.time!==N0||Me)){e.time||(a.value.time=N0),z();const ie=document.getElementById("s-time");ie&&(ie.value=N0)}if(c.glareWorld=null,c.glareAmt=0,M0&&J.glare){A.apply(d,0,0),d.updateMatrixWorld();const qt=new a0(J.glare[0]*2-1,J.glare[1]*2-1,.5).unproject(d).sub(d.position).normalize();c.glareWorld=d.position.clone().addScaledVector(qt,11),c.glareAmt=J.glare[2]}const Se=ue("compare");Se.src="photos-ref/"+J.photo+".jpg"};D(W??s(),!!W);const _=y2(location.search),j=!!_&&T.walkable(_[0],_[1]);j&&(A.teleport(..._),c.glareWorld=null,c.glareAmt=0,I(!0));for(const J of document.querySelectorAll(".to-base")){const M0=()=>{J.href=Uc(A,(W==null?void 0:W.id)??null)};for(const N0 of["pointerdown","contextmenu","focus","click"])J.addEventListener(N0,M0)}A.apply(d,0,0),t1(.92,"Compiling shaders"),await i.compileAsync(f,d),t1(1,"Ready"),ue("loader").hidden=!0;let C=e.autostart||!e.hud?"play":"title",O=!!W&&(!e.hud||e.autostart)&&!e.hud;const V=new Set,N={move:new We,run:!1,crouch:!1,lookDX:0,lookDY:0};let H=!1,Q=!1;const h0={id:-1,x:0,y:0,cx:0,cy:0},x0={id:-1,x:0,y:0};let p0=!1,q0=0,j0=0;const B0=.0022,ct=ue("hud"),w0=ue("panel"),nt=ue("title"),lt=J=>{const M0=ue("toast");M0.textContent=J,M0.classList.add("show"),clearTimeout(lt.h),lt.h=window.setTimeout(()=>M0.classList.remove("show"),1800)};let E0;const b0=J=>{C=J,E0==null||E0.setEnabled(J==="play"&&e.hud),nt.hidden=J!=="title",ct.hidden=J==="title"||!e.hud,w0.hidden=J!=="pause",J!=="play"&&document.pointerLockElement&&document.exitPointerLock()};b0(C),_&&!j&&lt("You can't stand at that spot in Afterlight yet");const ht=()=>{C==="play"&&a.value.sound&&R.start()};window.addEventListener("click",ht),window.addEventListener("pointerdown",ht),window.addEventListener("touchend",ht,{passive:!0});const X0=()=>{if(!(Xn||!e.hud))try{const J=n.requestPointerLock();J&&typeof J.catch=="function"&&J.catch(()=>{})}catch{}};ue("explore").addEventListener("click",()=>{O=!1,b0("play"),X0()});const _0=()=>b0("pause");ue("title-gear").addEventListener("click",_0),ue("btn-pause").addEventListener("click",_0),ue("panel-close").addEventListener("click",()=>b0(nt.hidden||C!=="title"?"play":"title")),ue("btn-resume").addEventListener("click",()=>{b0("play"),X0()}),ue("btn-restart").addEventListener("click",()=>{D(s()),b0("play"),X0(),lt(Vo[t].restart)}),document.addEventListener("pointerlockchange",()=>{!document.pointerLockElement&&C==="play"&&!Xn&&!(E0!=null&&E0.isBusy())&&b0("pause")}),n.addEventListener("click",()=>{C==="play"&&!document.pointerLockElement&&X0()}),window.addEventListener("keydown",J=>{var M0,N0;E0!=null&&E0.isBusy()||(J.repeat||ht(),V.add(J.code),J.code==="Escape"&&(C==="pause"?(b0("play"),X0()):C==="play"&&b0("pause")),C==="play"&&(J.code==="KeyF"&&!J.shiftKey&&(a.set("flashlight",!a.value.flashlight),lt(a.value.flashlight?"Torch on":"Torch off")),J.code==="KeyF"&&J.shiftKey&&((N0=(M0=document.documentElement).requestFullscreen)==null||N0.call(M0)),J.code==="KeyG"&&(a.set("bounce",!a.value.bounce),lt(a.value.bounce?"Bounced light on":"Bounced light off")),J.code==="KeyC"&&(H=!H),J.code==="KeyP"&&y0()))}),window.addEventListener("keyup",J=>V.delete(J.code)),window.addEventListener("blur",()=>V.clear()),document.addEventListener("mousemove",J=>{C==="play"&&(document.pointerLockElement===n?(N.lookDX+=J.movementX*B0,N.lookDY+=J.movementY*B0):p0&&(N.lookDX+=(J.clientX-q0)*B0*1.4,N.lookDY+=(J.clientY-j0)*B0*1.4,q0=J.clientX,j0=J.clientY))}),n.addEventListener("mousedown",J=>{p0=!0,q0=J.clientX,j0=J.clientY}),window.addEventListener("mouseup",()=>p0=!1);const J0=ue("stick"),L0=J0.querySelector("i");J0.addEventListener("touchstart",J=>{const M0=J.changedTouches[0],N0=J0.getBoundingClientRect();h0.id=M0.identifier,h0.cx=N0.left+N0.width/2,h0.cy=N0.top+N0.height/2,h0.x=(M0.clientX-h0.cx)/(N0.width/2),h0.y=(M0.clientY-h0.cy)/(N0.height/2),J.preventDefault()},{passive:!1});const U=J=>{for(const M0 of Array.from(J.changedTouches))if(M0.identifier===h0.id){const N0=J0.getBoundingClientRect();let Z0=(M0.clientX-h0.cx)/(N0.width/2),Q0=(M0.clientY-h0.cy)/(N0.height/2);const Rt=Math.hypot(Z0,Q0);Rt>1&&(Z0/=Rt,Q0/=Rt),h0.x=Z0,h0.y=Q0,L0.style.transform="translate("+Z0*34+"px,"+Q0*34+"px)"}else M0.identifier===x0.id&&(N.lookDX+=(M0.clientX-x0.x)*.0048,N.lookDY+=(M0.clientY-x0.y)*.0048,x0.x=M0.clientX,x0.y=M0.clientY);J.preventDefault()},Y=J=>{for(const M0 of Array.from(J.changedTouches))M0.identifier===h0.id&&(h0.id=-1,h0.x=h0.y=0,L0.style.transform=""),M0.identifier===x0.id&&(x0.id=-1)};n.addEventListener("touchstart",J=>{if(C!=="play")return;const M0=J.changedTouches[0];x0.id<0&&(x0.id=M0.identifier,x0.x=M0.clientX,x0.y=M0.clientY),J.preventDefault()},{passive:!1}),window.addEventListener("touchmove",U,{passive:!1}),window.addEventListener("touchend",Y),window.addEventListener("touchcancel",Y),ue("btn-crouch").addEventListener("click",()=>H=!H),ue("btn-run").addEventListener("click",()=>{Q=!Q,ue("btn-run").classList.toggle("on",Q)}),ue("btn-torch").addEventListener("click",()=>a.set("flashlight",!a.value.flashlight));const Z=[["exposure",J=>(J>=0?"+":"")+J.toFixed(1)+" EV"],["bodycam",J=>Math.round(J*100)+"%"],["motion",J=>Math.round(J*100)+"%"],["sharpness",J=>Math.round(J*100)+"%"]];for(const[J,M0]of Z){const N0=ue("s-"+J),Z0=ue("o-"+J);N0.value=String(a.value[J]),Z0.textContent=M0(Number(N0.value)),N0.addEventListener("input",()=>{a.set(J,Number(N0.value)),Z0.textContent=M0(Number(N0.value))})}const t0=ue("s-quality"),m0=()=>t0.querySelectorAll("button").forEach(J=>J.classList.toggle("on",J.dataset.q===a.value.quality));m0(),t0.querySelectorAll("button").forEach(J=>J.addEventListener("click",()=>{const M0=J.dataset.q;a.set("quality",M0),c.setQuality(_s[M0]),M(),z(),m0(),lt(_s[M0].label)}));const X=ue("s-time");X.value=a.value.time,X.addEventListener("change",()=>{a.set("time",X.value),z()});const d0=[["t-bounce","bounce"],["t-shafts","shafts"],["t-reflections","reflections"],["t-flashlight","flashlight"],["t-sound","sound"],["t-grain","grain"]];for(const[J,M0]of d0){const N0=ue(J);N0.checked=!!a.value[M0],N0.addEventListener("change",()=>a.set(M0,N0.checked))}a.on((J,M0)=>{for(const[N0,Z0]of d0)Z0===M0&&(ue(N0).checked=!!J[Z0]);M0==="sound"&&(R.setEnabled(J.sound),J.sound&&R.start())});const S0=ue("photo-views");for(const J of[...Ic,...ma,...Ai,...Pi,...ki]){const M0=document.createElement("button");M0.innerHTML="<b>"+J.id+"</b>"+J.label,M0.title=J.note+" ("+J.photo+")",M0.addEventListener("click",()=>{b0("play"),X0();const N0=Object.keys(Vo).find(Z0=>Vo[Z0].views.includes(J));N0===t?D(J):F0(N0,()=>D(J))}),S0.appendChild(M0)}const g0=ue("t-compare");g0.addEventListener("change",()=>ue("compare").hidden=!g0.checked);const y0=()=>{c.render(f,d,{time:performance.now()/1e3,dt:1/60});const J=n.toDataURL("image/jpeg",.92),M0=document.createElement("a"),N0=new Date,Z0=Q0=>String(Q0).padStart(2,"0");M0.download="villacana-"+N0.getFullYear()+"-"+Z0(N0.getMonth()+1)+"-"+Z0(N0.getDate())+"T"+Z0(N0.getHours())+"-"+Z0(N0.getMinutes())+"-"+Z0(N0.getSeconds())+".jpg",M0.href=J,M0.click(),lt("Still saved")};ue("btn-save").addEventListener("click",y0),e.hud&&(E0=w2({source:"afterlight",scene:f,camera:d,canvas:n,ignoreObject:p.dome,standing:()=>({position:[A.x,A.y,A.z],view:"first"}),links:()=>({openUrl:new URL(M2(A,(W==null?void 0:W.id)??null),location.href).href,inspectUrl:new URL(Uc(A,(W==null?void 0:W.id)??null),location.href).href}),resetInput:()=>{V.clear(),p0=!1,h0.id=x0.id=-1,h0.x=h0.y=0},draw:()=>c.render(f,d,{time:performance.now()/1e3,dt:1/60}),onBusyChange:J=>{J&&document.pointerLockElement&&document.exitPointerLock()}}),E0.setEnabled(C==="play")),window.addEventListener("resize",M);const k0=ue("veil");let $0=!1,C0=0;const rt=J=>new Promise(M0=>setTimeout(M0,J)),st=async(J,M0)=>{if(!$0){$0=!0,C0=performance.now(),k0.textContent=J,k0.classList.add("on");try{await rt(200),await M0()}finally{$0=!1,k0.classList.remove("on")}}},F0=(J,M0,N0)=>st(q[J]?"":"Opening "+Vo[J].name,async()=>{let Z0;try{const Q0=!q[J];Z0=await G(J),Q0&&R.add(Z0.emitters)}catch(Q0){console.warn("Could not open "+J,Q0),N0==null||N0(),lt("Could not open "+Vo[J].name+". Check your connection");return}f.remove(T.group),f.add(Z0.group),T=Z0,t=J,W=s(),l=0,c.glareWorld=null,c.glareAmt=0,c.setAirBoxes(T.airs),z(),M0(),I(!0),A.apply(d,0,0),await i.compileAsync(f,d),i.shadowMap.needsUpdate=!0}),et=(J,M0)=>A.teleport(J,M0,A.yaw*180/Math.PI,A.pitch*180/Math.PI),wt=()=>{if($0)return;const J=Fh(t,A.x,A.z);if(J){F0(J.to,()=>et(...J.spot),()=>et(...J.back));return}const M0=Nh(t,A.x,A.z,A.yaw);M0&&st("",()=>et(...M0))};let xt=performance.now(),Nt=0,kt=0,Y0=0,ot=0,vt="",mt=0;const dt={camera:d,pipeline:c,scene:f,store:a,player:A,frames:0,fps:0,openPanel:_0,goHero:D,get world(){return T},get region(){return t},get moving(){return $0},builds:()=>q};window.__pilot=dt;const zt=J=>{const M0=Math.min(.1,(J-xt)/1e3);if(xt=J,$0&&k0.classList.contains("on")&&J-C0>200){requestAnimationFrame(zt);return}const N0=J/1e3;Vt.uTime.value=N0;const Z0=a.value;if(Vt.uBounce.value+=((Z0.bounce?1:0)-Vt.uBounce.value)*Math.min(1,M0*6),h.intensity=Z0.flashlight?14:0,$0)A.speed=0;else if(C==="play"&&!O){const Q0=Rt=>V.has(Rt)?1:0;N.move.set(Q0("KeyD")-Q0("KeyA")+h0.x,Q0("KeyW")+Q0("ArrowUp")-Q0("KeyS")-Q0("ArrowDown")-h0.y),N.lookDX+=(Q0("ArrowRight")-Q0("ArrowLeft"))*M0*1.8,N.run=V.has("ShiftLeft")||V.has("ShiftRight")||Q||Math.hypot(h0.x,h0.y)>.95,N.crouch=H,A.update(M0,N,Z0.motion),wt()}else C==="title"&&(N.lookDX=Math.sin(N0*.15)*6e-4,N.lookDY=0,N.move.set(0,0),A.update(M0,N,Z0.motion));if(N.lookDX=0,N.lookDY=0,A.apply(d,O?0:Z0.motion,N0),I(),p.follow(d),R.update(d.position.x,d.position.y,d.position.z,A.yaw,T.coverAt(A.x,A.z),N0),C==="play"&&e.hud){const Q0=Vo[t].place??Uh(A.x,A.z);Q0!==vt&&(vt=Q0,mt=N0,ue("place").textContent=Q0),ue("place").style.opacity=N0-mt<3.5?"1":"0"}T.motes.group.visible=Z0.shafts,T.motes.bind(m,c.height/(2*Math.tan(d.fov*Math.PI/360))),c.render(f,d,{time:N0,dt:M0}),Nt++,ot++,Y0+=M0,Y0>1&&(kt=ot/Y0,ot=0,Y0=0),dt.frames=Nt,dt.fps=Math.round(kt),requestAnimationFrame(zt)};A.onStep=J=>R.step(T.surfaceAt(A.x,A.z),J,N.crouch),requestAnimationFrame(zt)}Hh().catch(e=>wc(String(e&&e.message?e.message:e)));export{jt as M,zi as a,Ph as b,Gh as c,h1 as d,Jr as e,xh as f,gh as g,_e as h,jo as i,tf as l,gt as m,ya as p,W0 as r,Pt as t,pe as x};
