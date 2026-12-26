const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./index-CJrnnVon.js","./materials-NfnKT7jL.js","./asset-DmZE65Zp.js","./RoundedBoxGeometry-BhcEukyK.js","./play-notes-store-D0VRBZCc.js","./geom-nXPzhRTs.js","./materials-BP_puPLv.js","./slice-buildings-DBbC3JcR.js","./main-pool-lawn-D-rknDKO.js","./silvia-paving-CVYpQ9lq.js","./catalog-De8cgjt8.js","./modulepreload-polyfill-B5Qt9EMX.js","./notes-tool-DhTP97yj.js","./notes-tool-9mmj261b.css","./site-links-BFOZq_-j.js","./index-Dmx-daYc.js","./index-Z-ph9uN-.js","./ground_plan_main_pool-B00rLhLn.js","./dali_car_park_details-OaTDW_Zk.js"])))=>i.map(i=>d[i]);
var Ci=Object.defineProperty;var Li=(e,o,t)=>o in e?Ci(e,o,{enumerable:!0,configurable:!0,writable:!0,value:t}):e[o]=t;var it=(e,o,t)=>Li(e,typeof o!="symbol"?o+"":o,t);import"./modulepreload-polyfill-B5Qt9EMX.js";import{M as zc,N as ce,O as mo,P as p1,Q as Cr,s as ji,R as Ps,I as jn,S as Fi,T as mn,m as Dn,U as fs,V as Vc,n as to,W as Lr,X as Qe,Y as n1,Z as Ni,$ as To,a0 as Be,a1 as kc,a2 as Da,a3 as m1,a4 as sc,a5 as xs,a6 as jr,a7 as Fr,a8 as Bi,a9 as Nr,aa as nc,ab as Vi,ac as Ui,ad as Hi,ae as Q1,af as ac,ag as _e,ah as ta,ai as ps,q as Oi,L as $i,_ as Ga}from"./play-notes-store-D0VRBZCc.js";import{C as Gt,V as ko,a as a0,D as Yi,R as Pc,H as wa,B as Bo,F as Me,O as Xi,S as Ac,M as Yt,b as Ic,W as Br,L as y1,c as Re,d as Ye,U as cc,e as Zi,f as Ki,N as Ji,g as Qi,P as t2,h as e2,i as o2,j as ee,I as Oo,k as s2,l as n2,m as a2,n as c2,o as Kn,p as Vr,q as Ur,r as r2,s as i2,t as Vo,G as vo,u as I1,v as Uc,w as Tc,x as T1,Q as Bs,y as Ws,z as l2,A as h2,E as Ec,J as Eo,K as Qs,T as Hr,X as f2,Y as X1,Z as es,_ as is,$ as d2,a0 as u2,a1 as M1,a2 as nn,a3 as Or,a4 as p2,a5 as Hc,a6 as m2,a7 as v2,a8 as g2,a9 as w2,aa as x2,ab as b2}from"./materials-NfnKT7jL.js";import{c as co,d as bs,a as wo,b as xa,e as fn,p as y2,f as qa,g as Ls,l as Oc,h as Z1,m as M2}from"./notes-tool-DhTP97yj.js";import{a as S2}from"./asset-DmZE65Zp.js";import{m as z2,r as k2,b as $c,a as P2}from"./site-links-BFOZq_-j.js";import"./geom-nXPzhRTs.js";function uo(e){let o=0;for(let t=0;t<e.length;t++){const s=e[t],n=e[(t+1)%e.length];o+=s[0]*n[1]-n[0]*s[1]}return o/2}function We(e,o,t){let s=!1;for(let n=0,a=t.length-1;n<t.length;a=n++){const c=t[n][0],h=t[n][1],f=t[a][0],d=t[a][1];h>o!=d>o&&e<(f-c)*(o-h)/(d-h)+c&&(s=!s)}return s}function Dc(e,o,t,s,n,a){const c=n-t,h=a-s,f=c*c+h*h;let d=f>0?((e-t)*c+(o-s)*h)/f:0;return d=Math.max(0,Math.min(1,d)),Math.hypot(e-(t+d*c),o-(s+d*h))}function Fo(e,o,t){let s=1/0;for(let n=0;n+1<t.length;n++)s=Math.min(s,Dc(e,o,t[n][0],t[n][1],t[n+1][0],t[n+1][1]));return s}function Gc(e){let o=1/0,t=1/0,s=-1/0,n=-1/0;for(const a of e)o=Math.min(o,a[0]),t=Math.min(t,a[1]),s=Math.max(s,a[0]),n=Math.max(n,a[1]);return[o,t,s,n]}function vn(e){let o=0,t=0;for(const s of e)o+=s[0],t+=s[1];return[o/e.length,t/e.length]}function Jt(e,o){const t=Math.hypot(o[0],o[1]),s=o[0]/t,n=o[1]/t;return{ox:e[0],oz:e[1],ax:s,az:n,cx:-n,cz:s}}function Pt(e,o,t){const s=o-e.ox,n=t-e.oz;return[s*e.ax+n*e.az,s*e.cx+n*e.cz]}function c0(e,o,t){return[e.ox+e.ax*o+e.cx*t,e.oz+e.az*o+e.cz*t]}const Ve=(e,o,t)=>Math.max(o,Math.min(t,e)),t0=(e,o,t)=>e+(o-e)*t,ms=(e,o,t)=>{const s=Ve((t-e)/(o-e),0,1);return s*s*(3-2*s)},yo={axis:zc.axis,apron:{pitch:.4,crossPhase:.92,edge:1.035},lane:{pitch:.36,crossPhase:.72,edge:.835},slot:10.1,slotHalfBand:.082,crossing:11.5,crossingHalfBand:.056,aggregate:.115,miguelInset:.84},ie={origin:[-167.692,120.859],along:[28.143,-17.024],end:34.56219260415519,clay:{pitch:.43,halfJoint:.014,halfBand:.86,phase:-.08},porch:{pitch:.225,halfJoint:.004,insert:.034},face:{lane:0,porch:1,tread:2},drains:[.45,26.08],drainHalfWidth:.066,blendStart:32,gate:3.45,ramp:{pitch:.42,halfJoint:.0045,crossPhase:.19,end:ce.end,stoneFrom:ce.across[0]}},Yc={along:8*ie.ramp.pitch-ie.gate,across:2*ie.ramp.pitch-(ie.ramp.crossPhase+1.5*ie.ramp.pitch)},vt=e=>Number.isInteger(e)?e.toFixed(1):String(e),{axis:Xc,apron:Ra,lane:_a}=yo,$r=`
vec2 cervantesPosition(vec2 p) {
  vec2 axis = normalize(vec2(${Xc.along.map(vt)}));
  vec2 d = p - vec2(${Xc.origin.map(vt)});
  return vec2(dot(d,axis),dot(d,vec2(-axis.y,axis.x)));
}
vec2 cervantesGrid(vec2 w, out float pitch, out float edge) {
  bool apron = w.x < ${vt(yo.crossing)};
  pitch = apron ? ${vt(Ra.pitch)} : ${vt(_a.pitch)};
  edge = (apron ? ${vt(Ra.edge)} : ${vt(_a.edge)}) - abs(w.y);
  return vec2(w.x - (apron ? ${vt(yo.slot)} : ${vt(yo.crossing)}),
              w.y + (apron ? ${vt(Ra.crossPhase)} : ${vt(_a.crossPhase)}));
}
bool cervantesBreak(vec2 w) {
  return abs(w.x-${vt(yo.slot)}) < ${vt(yo.slotHalfBand)}
      || abs(w.x-${vt(yo.crossing)}) < ${vt(yo.crossingHalfBand)}
      || w.x > 44.08 || w.x < 2.10;
}
`,{clay:Zc,ramp:A2,porch:Kc}=ie,I2=`
vec2 evaGrid(vec2 p, float approach) {
  vec2 lane = p + vec2(${vt(Zc.phase)},0.);
  vec2 landing = (p + vec2(${vt(Yc.along)},${vt(Yc.across)}))
                  * (${vt(Zc.pitch)}/${vt(A2.pitch)});
  return mix(lane,landing,approach);
}
vec3 porchInsert(vec3 clay, vec2 cell, float fw) {
  vec2 q = ${vt(Kc.pitch/2)} - abs(cell);
  float r = max(q.x,q.y);
  if (r >= ${vt(Kc.insert)}) return clay;
  float motif = 1.-smoothstep(.002,.003+fw,abs(q.x-q.y));
  float blue = max(motif,step(.022,r)*(1.-step(.027,r)));
  return mix(vec3(.85,.82,.69),vec3(.027,.115,.32),blue);
}
`,Yr=`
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
`,an=Jt(yo.axis.origin,yo.axis.along),_o=(e,o)=>Pt(an,e,o),ae=(e,o)=>c0(an,e,o),Xr=30,T2=Jt(co.foot,[co.toward[0]-co.foot[0],co.toward[1]-co.foot[1]]),qc=e=>c0(T2,Xr,-e),ba=_o(...qc(0))[0],Fn=[[2,.85],[6.4,.95],[yo.slot,.57],[yo.crossing,.57],[ba,.6]];function Gn(e){for(let o=1;o<Fn.length;o++){const[t,s]=Fn[o-1],[n,a]=Fn[o];if(e<=n)return s+(a-s)*Math.max(0,(e-t)/(n-t))}return .6}function E2(e,o){const[t,s]=_o(e,o);return t>=2&&t<ba&&Math.abs(s)<1.15?Gn(t):void 0}function D2(e,o){const[t,s]=_o(e,o);return t>=2.2&&t<ba+.35&&Math.abs(s)<(t<=11.45?.78:.69)}function rc(e,o){const[t,s]=_o(e,o);return t<25.6&&Math.abs(s)<2.3}function G2(e,o){const[t,s]=_o(e,o);return t>14&&t<25.7&&s>0&&s<2.25}function q2(e,o){const[t,s]=_o(e,o);return s>0&&s<1.25&&(Math.abs(t-17.48)<.93&&s>.67||Math.abs(t-22.83)<.86&&s>.54)}function Xo(e){const o=e.map(t=>t.length);return()=>e.forEach((t,s)=>{t.length=o[s]})}const js={x:-170.47,z:63.99,turn:-45,soil:.6},Zr=-.54,qo=e=>e+Zr,so={x0:-125,x1:36,z0:-86,z1:103},R2={x0:-124,x1:-14,z0:-84,z1:52},_2={x0:-56,x1:36,z0:4,z1:104},[ea,v1]=mo.wall.points,a1=Math.hypot(v1[0]-ea[0],v1[1]-ea[1]),zo=Jt(v1,[v1[0]-ea[0],v1[1]-ea[1]]);function qe(e,o){return c0(zo,e,-o)}function S1(e,o){const[t,s]=Pt(zo,e,o);return[t,-s]}const Wa=p1.frame.origin,Jc=p1.frame.toward,Os=Jt(Wa,[Jc[0]-Wa[0],Jc[1]-Wa[1]]);function Ms(e,o){return c0(Os,e,o)}function W2(e,o){return Pt(Os,e,o)}const ya=e=>{const o=Cr.streets.find(t=>t.id===e);if(!o)throw new Error("Missing street in street_layout.json: "+e);return o.points},Nn=Cr.mainParkingRing,oa=ya("picasso"),z1=ya("picasso-beach-lane"),Vs=ya("picasso-access"),sa=ya("bolivia"),g1=z1[0],na=z1[z1.length-1],qn=Math.hypot(na[0]-g1[0],na[1]-g1[1]),Rn=Jt(g1,[na[0]-g1[0],na[1]-g1[1]]);function ts(e,o){return c0(Rn,e,-o)}function Kr(e,o){const[t,s]=Pt(Rn,e,o);return[t,-s]}const Bn=[[-116,-61.5],[-114.5,-66.5],[-108.5,-72],[-104,-76.5],[-87.5,-84],[-82,-80],[-82,-62.5],[-90,-64.5],[-111.5,-53.8]],ls=[[-62.5,34.5],[-40.5,22.8],[-34,29],[-45,49.5],[-56.5,50]],aa=mo.island.centre,Jr=mo.island.radius,Qc=Math.atan2(-Os.cz,-Os.cx),tr=Math.atan2(-zo.az,-zo.ax),[Ca,er]=mo.centreRow.points,ic=Jt(Ca,[er[0]-Ca[0],er[1]-Ca[1]]),C2=Math.atan2(ic.az,ic.ax),[La,or]=mo.southRow.points,L2=Jt(La,[or[0]-La[0],or[1]-La[1]]),Qr=[...[8,16,26,36,48,58,68].map((e,o)=>{const[t,s]=Ms(e,.35);return{id:`west-n-${o}`,x:t,z:s,angle:Qc,length:4.15,width:1.76,height:1.44+o%3*.08,seed:.12+o*.13}}),...[83,91].map((e,o)=>{const[t,s]=Ms(e,.35);return{id:`west-s-${o}`,x:t,z:s,angle:Qc,length:4.2,width:1.78,height:1.5,seed:.31+o*.27}}),...[6.25,16.25,28.75,41.25,53.75,63.75].map((e,o)=>{const t=o%2===0,[s,n]=c0(ic,e,t?-2.4:2.4);return{id:`centre-${o}`,x:s,z:n,angle:C2+(t?Math.PI/2:-Math.PI/2),length:4.2,width:1.78,height:1.45+o%2*.12,seed:.08+o*.17}}),{id:"south-0",x:-46.8,z:25.6,angle:tr,length:4.25,width:1.8,height:1.52,seed:.22},{id:"south-1",x:-44.2,z:24.3,angle:tr,length:3.9,width:1.72,height:1.46,seed:.78}],k1=bs.centreRowPalms.items.map(e=>e.at),j2=[[-36.86,27.53],[-44.13,15.56],[-41.78,14.14],[-34.3,25.97]],F2=[[-102.6,-65.2],[-100.8,-68.6],[-98,-67.1],[-99.8,-63.7]],N2=wo.parterre.corners,lc=Ps.mouth.bollard;function i0(e,o){let t=ji(e,o)+Zr;const[s,n]=_o(e,o);if(s>=122&&s<=130&&Math.abs(n)<=4){const a=Ve((128-s)/5,0,1);t=t+(-.27-t)*a*Ve((4-Math.abs(n))/1.5,0,1)}return t}function B2(e,o){const[t,s]=_o(e,o);return!!(t>=123&&t<=143&&Math.abs(s)<=5.5||e>=so.x0&&e<=so.x1&&o>=so.z0&&o<=so.z1&&(We(e,o,Nn)||We(e,o,Bn)||We(e,o,ls)||Fo(e,o,Vs)<=5.5||Fo(e,o,oa)<=7.5||Fo(e,o,z1)<=6.5||Fo(e,o,sa)<=6))}function V2(e,o){if(!B2(e,o))return;let t=i0(e,o);const[s,n]=S1(e,o);if(s>=-.8&&s<=27){const h=s>=2&&s<=10.2?-2.4:0,f=s>=14?2.6:1.65;n>=h&&n<=f&&(t+=.12*Ve((27-s)/2.2,0,1))}const[a,c]=Kr(e,o);if(a>=0&&a<=qn&&c>=-2.95&&c<=-1.65&&(t+=.12),We(e,o,ls)){const[,h]=Pt(L2,e,o);if(h>=1.95&&h<=3.25)t+=.28*Ve((h-1.95)/1.3,0,1);else if(h>3.25){const f=Ve((h-3.25)/2.4,0,1);t+=.28*(1-f)+.02*f}}return t}function U2(e,o,t=.28){for(const s of Qr){const n=e-s.x,a=o-s.z,c=Math.cos(s.angle),h=Math.sin(s.angle),f=n*c+a*h,d=-n*h+a*c;if(Math.abs(f)<s.length*.5+t&&Math.abs(d)<s.width*.5+t)return!0}return!1}function H2(e,o){if(e<so.x0||e>so.x1||o<so.z0||o>so.z1)return!1;let t=!1;const[s,n]=_o(e,o);s>=122.3&&s<=141.5&&Math.abs(n)<(s<134?.68:1.55)&&(t=!0),!t&&Fo(e,o,Vs)<=.85&&(t=!0),!t&&(We(e,o,Nn)||We(e,o,Bn))&&(t=!0),!t&&We(e,o,ls)&&(t=!0),!t&&(Fo(e,o,sa)<=2.3||Fo(e,o,oa)<=2.75)&&(t=!0);const[a,c]=Kr(e,o);if(!t&&a>=-1.5&&a<=qn+2.5&&c>=-2.7&&c<=1.65&&(t=!0),!t)return!1;const[h,f]=S1(e,o);if(h>=-a1-.25&&h<=.35&&Math.abs(f)<.45)return!1;const[d,p]=W2(e,o);if(!(d>=74.7&&d<=78.3)&&d>=.5&&d<=105.5&&Math.abs(p-3.2)<.42||Math.hypot(e-aa[0],o-aa[1])<Jr+.35)return!1;for(const[u,r]of k1)if(Math.hypot(e-u,o-r)<.85)return!1;if(We(e,o,j2)||We(e,o,F2)||We(e,o,N2)||U2(e,o))return!1;for(const[u,r]of[[-10.1,49.2],[-9.1,50.6]]){const l=e-u,i=o-r,v=l*zo.ax+i*zo.az,x=-l*zo.az+i*zo.ax;if(Math.abs(v)<.78+.28&&Math.abs(x)<.56+.28)return!1}return!(Math.hypot(e-lc[0],o-lc[1])<.48)}const w1=93.6,c1=w1-xa.end,oe=-.27,r1=-xa.across[0],tn=xa.risers.map(e=>w1-e),_n=71.7,Vn=123;function In(e,o){return o<r1?oe*tn.filter(t=>e>t).length/tn.length:oe*Ve((e-c1)/xa.end,0,1)}function O2(e,o){const[t,s]=_o(e,o);return t>=_n&&t<=Vn&&Math.abs(s)<=.95?In(t,s):t>=94.6&&t<=96.6&&s>=-2&&s<-.95?oe:V2(e,o)}function $2(e,o){const[t,s]=_o(e,o);return t>=64&&t<=Vn+.25&&Math.abs(s)<(t<71.7?.56:.61)||t>=94.85&&t<=96.35&&s>-1.76&&s<0||H2(e,o)}function ja(e,o){const[t,s]=ae(e,o);return{x:t,z:s}}const Y2=[[26,-.45,1.5],[29.7,-.45,1.5]],qs=Jt(jn.center,jn.forward),Ss=(e,o)=>c0(qs,e,o),ti=(e,o)=>Pt(qs,e,o),{beds:X2,openings:Z2,doorway:Fa,paving:hc}=Fi,fc=[...hc.sections,...Y2],Un=fc.slice(1).flatMap(([e,o,t],s)=>{const[n,a,c]=fc[s];return n<e?[{a:n,b:e,l:a,r:o,t:c,s:t}]:[]});function sr(e,o){if(o<96||o>131||e<-132||e>-110)return!1;const[t,s]=ti(e,o),n=.23;if(t<-7.6||t>fc.at(-1)[0]-n)return!1;if(t<.35)return Math.abs(s)<jn.opening/2-n;const a=Un.find(h=>t<=h.b),c=(t-a.a)/(a.b-a.a);return s>a.l+(a.r-a.l)*c+n&&s<a.t+(a.s-a.t)*c-n}const ei=Z2.map(e=>{const[o,t]=e.facade,s=t[0]-o[0],n=t[1]-o[1],a=Jt(o,[s,n]);return{...e,frame:a,mid:Math.hypot(s,n)*e.at}}),Ue=Jt([...ie.origin],[...ie.along]),Ce=ie.end,i1=[0,10,18,20.78,22.212226,23.61,29.5,Ce],Io=e=>-.88552083*Math.max(0,(e-29.5)/(Ce-29.5)),ds=(e,o=0)=>c0(Ue,e,o+Io(e)),Na=[.81,.8,.61,.6,.6,.6,.55,.5+.1*(ie.gate-ie.ramp.end)/13.2];function we(e){const o=Math.max(1,i1.findIndex(t=>t>=e));return Na[o-1]+(Na[o]-Na[o-1])*(e-i1[o-1])/(i1[o]-i1[o-1])}function Ma(e,o){const[t,s]=Pt(Ue,e,o);return[t,s-Io(t)]}function K2(e,o){const[t,s]=Ma(e,o);if(Math.abs(t-22.212226)<.77&&s>=-2.1&&s<-1)return .6;if(t>=-1e-7&&t<=Ce&&Math.abs(s)<=1)return we(t)}function J2(e,o){const[t,s]=Ma(e,o);if(!(t<-.5||t>Ce||Math.abs(s)>1.5))return Math.abs(t-22.212226)<.77&&s<-.74?!0:t>=-1e-7&&Math.abs(s)<(t>Ce-.45?.61:.77)}const Q2=[[11.48,34.21,-3.5,.1],[24.2,32.94,.1,3.4]].map(([e,o,t,s])=>[[e,t],[o,t],[o,s],[e,s]].map(([n,a])=>c0(Ue,n,a)));function tl(e,o){const[t,s]=Pt(Ue,e,o);return t>11&&t<34.6&&s>-4.2&&s<5.4}const el=[[2706,4.2,59,-13,"Eva gardens"],[2708,21.7,62,-10,"Timber gate"],[2709,28.6,17,-23,"Eva porch"],[2710,31.6,49,-12,"Pool approach"],[2549,21,239,-11,"Toward Dalí"]].map(([e,o,t,s,n])=>{const[a,c]=ds(Number(o));return{id:"W2-"+e,label:String(n),photo:"IMG_"+e,x:a,z:c,yaw:Number(t),pitch:Number(s),fov:68,ev:.64,note:"Estimated framing on Calle Eva west"}}),ol=[{s:11.45,c:-2.34,y:2.29,nx:-Ue.ax,nz:-Ue.az},{s:26.68,c:1.04,y:2.03,nx:-Ue.cx,nz:-Ue.cz}].map(({s:e,c:o,y:t,nx:s,nz:n})=>{const[a,c]=c0(Ue,e,o);return{x:a,y:t,z:c,nx:s,nz:n,w:.69,text:"CALLE EVA"}}),l1={x0:-186,x1:-117,z0:10,z1:126},sl={x0:-250,x1:-100,z0:-20,z1:140},nl=36.4552,al=-5.05,[cl,rl]=Ss(-1.45,0),[il,ll]=Ss(12,.14),Rc=[{id:"H1",label:"Calle Elena",photo:"IMG_2520",x:-155.33,z:38.82,yaw:240.29,pitch:-10,fov:65,shafts:.32,ev:.45,note:"Covered walkway from the portal steps, looking west to the arch"},{id:"H2",label:"Portal steps",photo:"IMG_2459",x:-153.56,z:38.15,yaw:240.29,pitch:-21,fov:65,shafts:.32,ev:.45,note:"White-nosed steps and the red ramp at the walkway portal"},{id:"H3",label:"Junction",photo:"IMG_2540",x:-146.3,z:53.25,yaw:239,pitch:0,fov:62,ev:.2,note:"Elena/Cervantes junction, looking west along Cervantes"},{id:"H4",label:"Calle Miguel",photo:"IMG_2541",x:-170.18,z:70.26,yaw:162,pitch:-5,fov:62,ev:.45,note:"Inside the Calle Miguel covered passage"},{id:"H5",label:"Calle Miguel arch",photo:"IMG_2544",x:-168.75,z:74.6,yaw:342,pitch:2,fov:62,sunEl:29,sunAz:12,ev:.25,shafts:2,glare:[.385,.5,.6],note:"Looking back north through the Calle Miguel arch"},{id:"H6",label:"Elena north",photo:"IMG_2974",x:-152.5,z:40.9,yaw:330,pitch:0,fov:62,note:"Calle Elena from the walkway mouth toward the north pool"},{id:"H7",label:"Grille",photo:"IMG_2461",x:-149.75,z:43.65,yaw:238,pitch:-2,fov:62,note:"Green twisted-iron grille and shutters at hand distance"},{id:"H8",label:"North pool",photo:"IMG_2204",x:-183.1,z:24.6,yaw:78,pitch:-7,fov:62,sunEl:15,sunAz:215,warm:.28,ev:-.1,note:"North pool from the west deck: open water, stone coping and sunlit houses beyond"},{id:"H9",label:"Elena doorways",photo:"IMG_2537",x:-158.1,z:42.68,yaw:330.29,pitch:-13,fov:62,shafts:.32,ev:.45,note:"Across the hallway from one recessed entrance to its opposite"},{id:"H10",label:"Pool garden gate",photo:"IMG_3165",x:-157.55,z:31.29,yaw:330,pitch:-7,fov:62,ev:.3,note:"Open iron gates from Calle Elena onto the stone path"},{id:"H11",label:"Cervantes steps",photo:"IMG_2286",x:-151.8,z:56.7,yaw:239,pitch:-11,fov:62,ev:.25,note:"Three risers and the ramp towards Miguel"},{id:"H12",label:"Elena corner",photo:"IMG_2800",x:-145.35,z:52.76,yaw:308,pitch:-4,fov:62,ev:.3,note:"Fan palms and street tiles at the turn into Elena"},{id:"H13",label:"Miguel inner lane",photo:"IMG_2544",x:-168.75,z:74.6,yaw:155,pitch:-6,fov:62,ev:.25,note:"From the passage towards the inner lane"},{id:"H14",label:"Elena south",photo:"IMG_2330",x:-153.55,z:58.01,yaw:148,pitch:-7,fov:62,ev:.24,note:"From the Cervantes junction past the two lawns towards the middle pool"},{id:"H15",label:"Middle pool entrance",photo:"IMG_2331",x:-138.37,z:82.54,yaw:145,pitch:-6,fov:62,ev:.22,note:"Elena through the open pergola onto stone paving"},{id:"H16",label:"Middle pool",photo:"IMG_2195",x:-136.5,z:93,yaw:78,pitch:-11,fov:62,sunEl:26,sunAz:228,note:"From the west path across the water"},{id:"H17",label:"North pool garden",photo:"IMG_2204",x:-170,z:21.5,yaw:278,pitch:-12,fov:62,sunEl:24,sunAz:213,note:"From the lawn looking west over the north pool"},{id:"H18",label:"Miguel turn",photo:"IMG_2469",x:-168.25,z:66.52,yaw:198,pitch:-3,fov:62,ev:.26,note:"Approach to the passage from Cervantes"},{id:"H19",label:"Miguel courtyard",photo:"IMG_2546",x:-156.5,z:95.9,yaw:149,pitch:-4,fov:62,ev:.34,note:"The second arch, estimated from the courtyard outline and photo pins"},{id:"H20",label:"Eva steps",photo:"IMG_2333",x:-133.55,z:99.15,yaw:239,pitch:-11,fov:62,note:"From the middle pool towards the stone steps and open gate"},{id:"H21",label:"Elena lawn corner",photo:"IMG_2342",x:-152.46,z:58.47,yaw:229,pitch:-47,fov:62,ev:.42,time:"midday",note:"Look across the drain towards the rounded lawn rim"},{id:"H22",label:"Elena ramp detail",photo:"IMG_2328",x:-152.11,z:57.02,yaw:239,pitch:-22,fov:65,ev:.42,time:"midday",note:"Tile courses, inspection covers and the three steps"},{id:"W1",label:"Cervantes west",photo:"IMG_2468",x:-169.79521,z:67.423385,yaw:239.2,pitch:-11,fov:62,ev:.25,time:"midday",note:"Estimated view along Cervantes"},{id:"W1E",label:"Cervantes east",photo:"IMG_2274",x:-180.18272,z:73.824325,yaw:59,pitch:-8,fov:62,ev:.25,time:"midday",note:"Estimated view along Cervantes"},{id:"D2",label:"Pintor Dalí south",photo:"IMG_2269",x:-194.62,z:82.22,yaw:153.53,pitch:-8,fov:62,time:"midday",note:"From Cervantes toward Eva, estimated along the aisle"},{id:"D2R",label:"Pintor Dalí north",photo:"IMG_2270",x:-174.072065,z:123.487328,yaw:333.53,pitch:-9,fov:62,time:"midday",note:"From the Eva turn back toward Cervantes"},{id:"D2E",label:"Eva turn",photo:"IMG_2552",x:-171.9,z:123.35,yaw:59,pitch:-16,fov:62,time:"midday",note:"Looking into Eva past the last bay, estimated"},...el,{id:"E1",label:"Alberto approach",photo:"IMG_2449",...ja(89,0),yaw:59.2,pitch:-22,fov:62,time:"midday",note:"Reverse approach down Cervantes, estimated"},{id:"E1R",label:"Alberto steps",photo:"IMG_2448",...ja(97,0),yaw:239.2,pitch:-20,fov:62,time:"midday",note:"Two steps beside the tiled ramp, estimated"},{id:"E1S",label:"Cervantes seat",photo:"IMG_3203",...ja(122,.48),yaw:259,pitch:-21,fov:62,time:"midday",note:"Private brick steps at the seat pillar, estimated"},{id:"MP1",label:"West planter steps",photo:"IMG_2331",x:-137,z:88.24,yaw:249,pitch:-17,fov:62,time:"midday",note:"Side flight and upper bank, estimated from the fork"},{id:"MP1R",label:"West planter return",photo:"IMG_2331",x:-142.29,z:90.88,yaw:70,pitch:-19,fov:62,time:"midday",note:"Reverse check looking down towards the middle pool"},{id:"MP2",label:"South gate gardens",photo:"IMG_2334",x:cl,z:rl,yaw:148.56,pitch:-12,fov:62,y:1.62,time:"midday",note:"Estimated sightline along the three planted borders"},{id:"MP2R",label:"Garden lane return",photo:"IMG_2334",x:il,z:ll,yaw:329,pitch:-11,fov:62,y:1.62,time:"midday",note:"Reverse check from the provisional Silvia approach"}];function hl(e){if(!e)return null;const o=e.toUpperCase();return Rc.find(t=>t.id===o)??null}const Cs={performance:{label:"Performance",maxPixels:975e3,rayScale:.333,steps:25,reflectionScale:.35,msaa:4,shadowSize:2048,gtao:"off",ssr:"off",foliageDensity:.5,giStep:2},balanced:{label:"Balanced",maxPixels:37e5,rayScale:.43,steps:48,reflectionScale:.45,msaa:4,shadowSize:4096,gtao:"half",ssr:"half",foliageDensity:.8,giStep:1},high:{label:"Native",maxPixels:1/0,rayScale:.5,steps:64,reflectionScale:.56,msaa:4,shadowSize:4096,gtao:"half",ssr:"half",foliageDensity:1,giStep:1},ultra:{label:"Ultra",maxPixels:1/0,rayScale:.66,steps:96,reflectionScale:.85,msaa:4,shadowSize:4096,gtao:"full",ssr:"full",foliageDensity:1,giStep:1}},G1={grain:.019,halo:.032,fringe:0,distort:.103},nr={exposure:0,bodycam:1,motion:1,sharpness:.95,quality:"balanced",time:"golden",bounce:!0,shafts:!0,reflections:!0,ao:!0,flashlight:!1,sound:!0,grain:!0,tone:"filmic"};function fl(){const e=new URLSearchParams(location.search),o=e.get("q"),t=e.get("t"),s=n=>{const a=e.get(n);return a?Number(a):null};return{cam:e.get("cam"),hud:e.get("hud")!=="0",quality:o&&o in Cs?o:null,time:t==="golden"||t==="afternoon"||t==="midday"?t:null,autostart:e.get("autostart")==="1"||e.has("cam"),w:s("w"),h:s("h"),debug:e.get("debug")}}const Jn=typeof matchMedia<"u"&&matchMedia("(pointer: coarse)").matches;function q1(){const e=new Yi(new Uint16Array(4),1,1,1);return e.format=Pc,e.type=wa,e.needsUpdate=!0,e}const Vt={uTime:{value:0},uSunDir:{value:new a0(0,1,0)},uSunColor:{value:new Gt(1,1,1)},uSunIntensity:{value:5},uSkyHorizon:{value:new Gt(.8,.6,.4)},uSkyZenith:{value:new Gt(.1,.2,.4)},uSkyMid:{value:new Gt(.6,.7,.8)},uSkyGain:{value:2.2},uExpTex:{value:null},uSkyGlow:{value:new Gt(1,.5,.2)},uSkyGround:{value:new Gt(.2,.15,.1)},uBounce:{value:1},uProbeA:{value:q1()},uProbeB:{value:q1()},uProbeC:{value:q1()},uProbeD:{value:q1()},uProbeOrigin:{value:new a0(0,0,0)},uProbeSize:{value:new a0(1,1,1)},uProbeOn:{value:0},uPcss:{value:new ko(100,.02,.0092,14)},uWind:{value:1},uFlash:{value:0},uCoverA:{value:[0,1,2,3].map(()=>new ko(0,0,1,0))},uCoverB:{value:[0,1,2,3].map(()=>new ko(0,0,-100,1))},uGroundBounce:{value:new Gt(.25,.14,.08)},uSkyWarm:{value:0}},_c=new Bo;_c.setAttribute("position",new Me([-1,-1,0,3,-1,0,-1,3,0],3));_c.setAttribute("uv",new Me([0,0,2,0,0,2],2));const dl="varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",E1=`
vec3 octDec(vec2 e){ vec3 n = vec3(e, 1.0 - abs(e.x) - abs(e.y)); if (n.z < 0.0) { n.xy = (1.0 - abs(n.yx)) * vec2(n.x >= 0.0 ? 1.0 : -1.0, n.y >= 0.0 ? 1.0 : -1.0); } return normalize(n); }
float ign(vec2 p){ return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))); }
float luma(vec3 c){ return dot(c, vec3(0.2126, 0.7152, 0.0722)); }
`,ul=new Xi(-1,1,1,-1,0,1),oi=new Ac,Wc=new Yt(_c,void 0);Wc.frustumCulled=!1;oi.add(Wc);function ns(e,o,t={}){return new Ic({vertexShader:dl,fragmentShader:e,uniforms:o,defines:t,depthTest:!1,depthWrite:!1,toneMapped:!1})}function as(e,o,t){Wc.material=o,e.setRenderTarget(t),e.render(oi,ul)}function us(e,o,t={}){return new Br(Math.max(1,Math.floor(e)),Math.max(1,Math.floor(o)),{type:wa,format:Pc,minFilter:y1,magFilter:y1,depthBuffer:!1,generateMipmaps:!1,...t})}const pl=`
uniform sampler2D tDepth; uniform sampler2D tG; uniform mat4 uProjInv; uniform mat4 uProj; uniform vec2 uRes; uniform float uRadius; uniform float uFrame;
varying vec2 vUv;
${E1}
// Depth is read from the nearest pixel, so every position uses that pixel's centre, and a sample that lands on its
// own pixel (length 0) blocks nothing. Otherwise walls seen at a shallow angle shade themselves in dark bars.
vec2 centre(vec2 uv){ vec2 size = vec2(textureSize(tDepth, 0)); return (floor(uv * size + 1e-3) + 0.5) / size; }
vec3 vp(vec2 at){ vec2 uv = centre(at); float d = texture2D(tDepth, uv).r; vec4 v = uProjInv * vec4(uv * 2.0 - 1.0, d * 2.0 - 1.0, 1.0); return v.xyz / v.w; }
void main(){
  vec2 uv0 = centre(vUv);
  float d0 = texture2D(tDepth, uv0).r;
  if (d0 >= 0.99999) { gl_FragColor = vec4(1.0); return; }
  vec4 g = texture2D(tG, uv0);
  vec3 P = vp(uv0);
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
      vec3 S0 = vp(uv0 + off);
      vec3 S1 = vp(uv0 - off);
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
}`,ml=`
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
}`;class vl{constructor(o,t){it(this,"rt");it(this,"tmp");it(this,"gtao");it(this,"blur");it(this,"frame",0);this.rt=us(o,t,{type:cc}),this.tmp=us(o,t,{type:cc}),this.gtao=ns(pl,{tDepth:{value:null},tG:{value:null},uProjInv:{value:new Ye},uProj:{value:new Ye},uRes:{value:new Re(o,t)},uRadius:{value:1.1},uFrame:{value:0}}),this.blur=ns(ml,{tAO:{value:null},tDepth:{value:null},uTexel:{value:new Re(1/o,1/t)},uProjInv:{value:new Ye}})}resize(o,t){this.rt.setSize(o,t),this.tmp.setSize(o,t),this.gtao.uniforms.uRes.value.set(o,t),this.blur.uniforms.uTexel.value.set(1/o,1/t)}render(o,t,s,n){const a=this.gtao.uniforms;a.tDepth.value=s,a.tG.value=n,a.uProjInv.value.copy(t.projectionMatrixInverse),a.uProj.value.copy(t.projectionMatrix),a.uFrame.value=this.frame++%16,as(o,this.gtao,this.tmp);const c=this.blur.uniforms;c.tAO.value=this.tmp.texture,c.tDepth.value=s,c.uProjInv.value.copy(t.projectionMatrixInverse),as(o,this.blur,this.rt)}dispose(){this.rt.dispose(),this.tmp.dispose()}}const gl=`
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
}`,wl=`
uniform sampler2D tLow; uniform sampler2D tHigh; uniform vec2 uTexel; uniform float uMix;
varying vec2 vUv;
void main(){
  vec3 s = vec3(0.0);
  s += texture2D(tLow, vUv + uTexel * vec2(-1, 1)).rgb; s += texture2D(tLow, vUv + uTexel * vec2(0, 1)).rgb * 2.0; s += texture2D(tLow, vUv + uTexel * vec2(1, 1)).rgb;
  s += texture2D(tLow, vUv + uTexel * vec2(-1, 0)).rgb * 2.0; s += texture2D(tLow, vUv).rgb * 4.0; s += texture2D(tLow, vUv + uTexel * vec2(1, 0)).rgb * 2.0;
  s += texture2D(tLow, vUv + uTexel * vec2(-1, -1)).rgb; s += texture2D(tLow, vUv + uTexel * vec2(0, -1)).rgb * 2.0; s += texture2D(tLow, vUv + uTexel * vec2(1, -1)).rgb;
  s /= 16.0;
  gl_FragColor = vec4(texture2D(tHigh, vUv).rgb + s * uMix, 1.0);
}`;class xl{constructor(o,t){it(this,"down",[]);it(this,"up",[]);it(this,"downMat");it(this,"upMat");it(this,"levels",5);this.downMat=ns(gl,{tSrc:{value:null},uTexel:{value:new Re},uClamp:{value:40}}),this.upMat=ns(wl,{tLow:{value:null},tHigh:{value:null},uTexel:{value:new Re},uMix:{value:.9}}),this.build(o,t)}build(o,t){for(const s of[...this.down,...this.up])s.dispose();this.down=[],this.up=[];for(let s=0;s<this.levels;s++){const n=Math.pow(2,s+1);this.down.push(us(o/n,t/n)),this.up.push(us(o/n,t/n))}}resize(o,t){this.build(o,t)}get output(){return this.up[0].texture}render(o,t,s,n){let a=t,c=s,h=n;for(let g=0;g<this.levels;g++)this.downMat.uniforms.tSrc.value=a,this.downMat.uniforms.uTexel.value.set(1/c,1/h),as(o,this.downMat,this.down[g]),a=this.down[g].texture,c=this.down[g].width,h=this.down[g].height;let f=this.down[this.levels-1].texture,d=this.down[this.levels-1].width,p=this.down[this.levels-1].height;for(let g=this.levels-1;g>=0;g--)this.upMat.uniforms.tLow.value=f,this.upMat.uniforms.tHigh.value=this.down[g].texture,this.upMat.uniforms.uTexel.value.set(1/d,1/p),this.upMat.uniforms.uMix.value=g===this.levels-1?0:.85,as(o,this.upMat,this.up[g]),f=this.up[g].texture,d=this.up[g].width,p=this.up[g].height}dispose(){for(const o of[...this.down,...this.up])o.dispose()}}const bl=`
#include <packing>
uniform sampler2D tDepth; uniform vec2 uShaftRes; uniform float uNear; uniform float uFar;
uniform sampler2D tColor; uniform sampler2D tG; uniform sampler2D tAO; uniform sampler2D tShaft; uniform sampler2D tSSR;
uniform float uAO; uniform float uShaft; uniform float uSSR;
uniform vec4 uHazeCol; uniform vec2 uGRes;
varying vec2 vUv;
${E1}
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
}`,yl=`
uniform sampler2D tHdr; uniform sampler2D tBloom; uniform sampler2D tExp; uniform sampler2D tG;
uniform vec2 uRes; uniform float uEV; uniform float uCourt; uniform float uBodycam; uniform float uSharp; uniform float uGrain; uniform float uTime;
uniform float uTone; uniform float uBloomAmt; uniform float uHalo; uniform float uFringe; uniform float uDistort; uniform float uAutoExp;
uniform vec3 uSunUV; uniform vec3 uSunCol; uniform float uFlare; uniform float uWarm; uniform vec3 uGlare;
varying vec2 vUv;
${E1}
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
}`,Ml=`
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
}`;class Sl{constructor(o,t){it(this,"merged");it(this,"ldr");it(this,"fxaa");it(this,"merge");it(this,"comp");this.merged=us(o,t,{generateMipmaps:!0,minFilter:Zi}),this.ldr=us(o,t,{type:cc}),this.fxaa=ns(Ml,{tSrc:{value:null},uRes:{value:new Re(o,t)}}),this.merge=ns(bl,{tColor:{value:null},tG:{value:null},tAO:{value:null},tShaft:{value:null},tSSR:{value:null},tDepth:{value:null},uShaftRes:{value:new Re(1,1)},uNear:{value:.05},uFar:{value:400},uAO:{value:1},uShaft:{value:1},uSSR:{value:1},uHazeCol:{value:new ko(0,0,0,0)},uGRes:{value:new Re(o,t)}}),this.comp=ns(yl,{tHdr:{value:null},tBloom:{value:null},tExp:{value:null},tG:{value:null},uRes:{value:new Re(o,t)},uEV:{value:0},uCourt:{value:0},uBodycam:{value:1},uSharp:{value:.95},uGrain:{value:G1.grain},uTime:{value:0},uTone:{value:0},uBloomAmt:{value:.04},uHalo:{value:G1.halo},uFringe:{value:G1.fringe},uDistort:{value:G1.distort},uAutoExp:{value:1},uSunUV:{value:new a0},uSunCol:{value:new Gt},uFlare:{value:1},uGlare:{value:new a0},uWarm:Vt.uSkyWarm})}resize(o,t){this.merged.setSize(o,t),this.ldr.setSize(o,t),this.comp.uniforms.uRes.value.set(o,t),this.fxaa.uniforms.uRes.value.set(o,t),this.merge.uniforms.uGRes.value.set(o,t)}setHaze(o,t,s,n){this.merge.uniforms.uHazeCol.value.set(o,t,s,n)}mergeInputs(o,t,s,n,a,c,h,f,d){const p=this.merge.uniforms;p.tDepth.value=h??null,f&&(p.uNear.value=f.near,p.uFar.value=f.far),d&&p.uShaftRes.value.copy(d),p.tColor.value=t,p.tG.value=s,p.tAO.value=n,p.tShaft.value=a,p.tSSR.value=c,p.uAO.value=n?1:0,p.uShaft.value=a?1:0,p.uSSR.value=c?1:0,as(o,this.merge,this.merged)}finish(o,t,s,n,a){const c=this.comp.uniforms;c.uSunUV.value.copy(a.sunUV),c.uSunCol.value.copy(a.sunCol),c.uFlare.value=a.flare,a.glare?c.uGlare.value.copy(a.glare):c.uGlare.value.set(0,0,0),c.tHdr.value=t,c.tBloom.value=s,c.tExp.value=n,c.tG.value=a.gbuf,c.uCourt.value=a.court,c.uEV.value=a.ev,c.uBodycam.value=a.bodycam,c.uSharp.value=a.sharp,c.uGrain.value=a.grain,c.uTime.value=a.time,c.uTone.value=a.tone,c.uAutoExp.value=a.auto?1:0,as(o,this.comp,this.ldr),this.fxaa.uniforms.tSrc.value=this.ldr.texture,as(o,this.fxaa,null)}dispose(){this.merged.dispose(),this.ldr.dispose()}}const zl=`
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
}`;class kl{constructor(){it(this,"a",us(1,1));it(this,"b",us(1,1));it(this,"mat");it(this,"first",1);this.mat=ns(zl,{tColor:{value:null},tG:{value:null},tPrev:{value:null},uDt:{value:.016},uFirst:{value:1},uKey:{value:.12},uSize:{value:new Re(1,1)}})}get texture(){return this.a.texture}render(o,t,s,n,a,c){const h=this.mat.uniforms;h.tColor.value=t,h.tG.value=c,h.tPrev.value=this.a.texture,h.uDt.value=Math.min(a,.1),h.uFirst.value=this.first,h.uSize.value.set(s,n),this.first=0,as(o,this.mat,this.b);const f=this.a;this.a=this.b,this.b=f}reset(){this.first=1}dispose(){this.a.dispose(),this.b.dispose()}}const Ge={segments:24,rectangles:8,mats:4,air:4};function Hn(e,o,t){if(o>t)throw new RangeError(`Pilot ${e}: ${o} entries exceed capacity ${t}`)}function xn(e){return{value:Array.from({length:e},()=>new ko(0,0,0,0))}}function R1(e,o){const t=new Map;for(const s of e){if(!s.id||t.has(s.id))throw Error(`Invalid or duplicate ${o} ID: ${s.id}`);t.set(s.id,s)}return t}function Pl(e){const o=R1(e,"section"),t=new Map;let s=0,n=0,a=0;for(const x of o.values()){t.set(x.id,R1(x.lanes,x.id+" lane")),R1(x.rectangles,x.id+" rectangle"),R1(x.mats,x.id+" mat");for(const w of x.lanes){if(w.pts.length<2)throw Error(`Empty lane ${x.id}/${w.id}`);s+=w.pts.length-1}n+=x.rectangles.length,a+=x.mats.length}Hn("lane segments",s,Ge.segments),Hn("rectangles",n,Ge.rectangles),Hn("mats",a,Ge.mats);const c=xn(Ge.segments),h=xn(Ge.segments),f=xn(Ge.rectangles),d=xn(Ge.rectangles),p=xn(Ge.rectangles),g=xn(Ge.mats),u={value:new ko(0,0,0,0)};let r=0,l=0,i=0;for(const x of o.values()){const w=t.get(x.id);for(const m of[...w.keys()].sort()){const z=w.get(m);let M=0;for(let y=1;y<z.pts.length;y++){const[b,S]=z.pts[y-1],[P,A]=z.pts[y],G=Math.hypot(P-b,A-S);if(!(G>0&&Number.isFinite(G)&&z.hw>0))throw Error(`Invalid segment ${x.id}/${m}/${y-1}`);c.value[r].set(b,S,P,A),h.value[r++].set(z.hw,z.front,M,z.kind),M+=G}}for(const m of x.rectangles)f.value[l].set(m.f.ox,m.f.oz,m.f.ax,m.f.az),d.value[l].set(m.a0,m.a1,m.c0,m.c1),p.value[l++].set(m.kind,m.y,0,0);for(const m of x.mats)g.value[i].set(m.x,m.z,m.along,m.angle),u.value.setComponent(i++,m.across)}function v(x,w,m){var M,y;const z=(y=(M=t.get(x))==null?void 0:M.get(w))==null?void 0:y.pts;if(!(z!=null&&z[m])||!z[m+1])throw Error(`Missing paving axis ${x}/${w}/${m}`);return{value:new ko(...z[m],...z[m+1])}}return{segment:v,uniforms:{uLaneA:c,uLaneB:h,uRectA:f,uRectB:d,uRectC:p,uMatA:g,uMatAcross:u}}}const Al=`
#include <packing>
uniform sampler2D tDepth; uniform sampler2D tShadow; uniform mat4 uInvViewProj; uniform mat4 uShadowMat; uniform vec3 uCam;
uniform vec3 uSunDir; uniform vec3 uSunColor; uniform float uFrame; uniform float uGain; uniform float uBias; uniform float uHaze;
uniform vec4 uAirA[${Ge.air}]; uniform vec4 uAirB[${Ge.air}]; uniform float uTime; uniform float uNear; uniform float uFar;
varying vec2 vUv;
${E1}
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
  for (int i = 0; i < ${Ge.air}; i++) {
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
  for (int i = 0; i < ${Ge.air}; i++) {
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
}`;class Il{constructor(o,t,s,n){it(this,"rt");it(this,"mat");it(this,"frame",0);it(this,"invVP",new Ye);Hn("shaft air boxes",n.length,Ge.air),this.rt=us(o,t);const a=Array.from({length:Ge.air},()=>new ko),c=Array.from({length:Ge.air},()=>new ko);n.forEach((h,f)=>{a[f].set(h.cx,h.cz,h.halfLen,h.halfWidth),c[f].set(h.ax,h.az,h.density,h.height)}),this.mat=ns(Al,{tDepth:{value:null},tShadow:{value:null},uInvViewProj:{value:this.invVP},uShadowMat:{value:new Ye},uCam:{value:new a0},uSunDir:{value:new a0},uSunColor:{value:new Gt},uFrame:{value:0},uGain:{value:1},uBias:{value:3e-4},uHaze:{value:15e-5},uTime:{value:0},uNear:{value:.05},uFar:{value:400},uAirA:{value:a},uAirB:{value:c}},{STEPS:String(s)})}setSteps(o){this.mat.defines.STEPS=String(o),this.mat.needsUpdate=!0}resize(o,t){this.rt.setSize(o,t)}render(o,t,s,n,a,c){const h=n.shadow.map;if(!h)return!1;const f=this.mat.uniforms;return this.invVP.copy(t.projectionMatrix).multiply(t.matrixWorldInverse).invert(),f.tDepth.value=s,f.tShadow.value=h.texture,f.uShadowMat.value.copy(n.shadow.matrix),f.uCam.value.copy(t.position),f.uSunDir.value.copy(n.position).sub(n.target.position).normalize(),f.uSunColor.value.copy(a),f.uFrame.value=this.frame++%32,f.uTime.value=performance.now()/1e3,f.uNear.value=t.near,f.uFar.value=t.far,f.uGain.value=c,f.uBias.value=Math.abs(n.shadow.bias)*1.5+2e-4,as(o,this.mat,this.rt),!0}dispose(){this.rt.dispose()}}const Tl=`
uniform sampler2D tColor; uniform sampler2D tDepth; uniform sampler2D tG; uniform mat4 uProj; uniform mat4 uProjInv; uniform float uFrame;
varying vec2 vUv;
${E1}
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
}`;class El{constructor(o,t,s){it(this,"rt");it(this,"mat");it(this,"frame",0);this.rt=us(o,t),this.mat=ns(Tl,{tColor:{value:null},tDepth:{value:null},tG:{value:null},uProj:{value:new Ye},uProjInv:{value:new Ye},uFrame:{value:0}},{SSR_STEPS:String(s)})}resize(o,t){this.rt.setSize(o,t)}render(o,t,s,n,a){const c=this.mat.uniforms;c.tColor.value=s,c.tDepth.value=n,c.tG.value=a,c.uProj.value.copy(t.projectionMatrix),c.uProjInv.value.copy(t.projectionMatrixInverse),c.uFrame.value=this.frame++%16,as(o,this.mat,this.rt)}dispose(){this.rt.dispose()}}const Dl=`
uniform sampler2D tSrc; uniform float uMode; uniform float uScale;
varying vec2 vUv;
void main(){
  vec4 c = texture2D(tSrc, vUv);
  if (uMode > 0.5 && uMode < 1.5) c = vec4(vec3(pow(c.r, 0.45)), 1.0);
  if (uMode > 1.5) c = vec4(c.rgb * uScale, 1.0);
  gl_FragColor = vec4(c.rgb, 1.0);
}`;class Gl{constructor(o,t){it(this,"renderer");it(this,"sceneRT");it(this,"width",2);it(this,"height",2);it(this,"preset",Cs.balanced);it(this,"caps");it(this,"ao",null);it(this,"shafts",null);it(this,"ssr",null);it(this,"bloom");it(this,"exposure",new kl);it(this,"comp");it(this,"debugMat",ns(Dl,{tSrc:{value:null},uMode:{value:0},uScale:{value:1}}));it(this,"airs",[]);it(this,"sun",null);it(this,"sunColor",new Gt(1,1,1));it(this,"shaftGain",1);it(this,"flare",1);it(this,"glareWorld",null);it(this,"glareAmt",0);it(this,"glareV",new a0);it(this,"hazeDensity",.03);it(this,"hazeScale",1.1);it(this,"preRender",[]);it(this,"debug",null);it(this,"fixedExposure",null);it(this,"viewEV",0);it(this,"sunUV",new a0);it(this,"sunTmp",new a0);it(this,"camera",null);it(this,"shaftResV",new Re(1,1));this.settings=t;const s=new Ki({canvas:o,antialias:!1,powerPreference:"high-performance",stencil:!1,alpha:!1,preserveDrawingBuffer:!1});this.renderer=s,s.toneMapping=Ji,s.outputColorSpace=Qi,s.shadowMap.enabled=!0,s.shadowMap.type=t2,s.shadowMap.autoUpdate=!1,s.autoClear=!0,s.setClearColor(0,1);const n=s.getContext(),a=typeof WebGL2RenderingContext<"u"&&n instanceof WebGL2RenderingContext;this.caps={webgl2:a,halfFloat:!!n.getExtension("EXT_color_buffer_half_float")||!!n.getExtension("EXT_color_buffer_float"),msaa:0,maxSamples:a?n.getParameter(n.MAX_SAMPLES):0}}setMergeHaze(){const o=Vt.uSkyWarm.value,t=this.hazeScale;this.comp.setHaze(this.sunColor.r*t,this.sunColor.g*t*.8,this.sunColor.b*t*.5,o>0?this.hazeDensity*o:0)}setQuality(o){this.preset=o,this.build()}fit(o,t,s,n=1){let a=o*s,c=t*s;const h=this.preset.maxPixels,f=Math.min(1,Math.sqrt(h/(a*c)))*n;a=Math.max(2,Math.round(a*f)),c=Math.max(2,Math.round(c*f)),!(a===this.width&&c===this.height&&this.sceneRT)&&(this.width=a,this.height=c,this.renderer.setPixelRatio(1),this.renderer.setSize(a,c,!1),this.build())}build(){var d,p,g,u;const o=this.width,t=this.height,s=this.preset,n=Math.min(s.msaa,this.caps.maxSamples);this.caps.msaa=n,(d=this.sceneRT)==null||d.dispose();const a=new e2(o,t);a.type=o2,this.sceneRT=new Br(o,t,{type:wa,format:Pc,count:2,samples:n,minFilter:y1,magFilter:y1,depthBuffer:!0,depthTexture:a,generateMipmaps:!1}),this.sceneRT.textures[0].name="hdr",this.sceneRT.textures[1].name="gbuf";const c=r=>[Math.max(2,Math.round(o*r)),Math.max(2,Math.round(t*r))];if((p=this.ao)==null||p.dispose(),this.ao=null,s.gtao!=="off"){const[r,l]=c(s.gtao==="half"?.5:1);this.ao=new vl(r,l)}(g=this.shafts)==null||g.dispose();const[h,f]=c(s.rayScale);if(this.shafts=new Il(h,f,s.steps,this.airs),(u=this.ssr)==null||u.dispose(),this.ssr=null,s.ssr!=="off"){const[r,l]=c(s.ssr==="half"?.5:1);this.ssr=new El(r,l,s.ssr==="full"?40:28)}this.bloom?this.bloom.resize(o,t):this.bloom=new xl(o,t),this.comp?this.comp.resize(o,t):this.comp=new Sl(o,t),this.exposure.reset()}shaftRes(){return this.shafts&&this.shaftResV.set(this.shafts.rt.width,this.shafts.rt.height),this.shaftResV}setAirBoxes(o){this.airs=o,this.sceneRT&&this.build()}render(o,t,s){const n=this.renderer,a=this.settings();for(const u of this.preRender)u(n,o,t);this.camera=t,Vt.uExpTex.value=this.exposure.texture,n.setRenderTarget(this.sceneRT),n.setClearColor(0,1),n.clear(!0,!0,!0),n.render(o,t);const c=this.sceneRT.depthTexture,h=this.sceneRT.textures[0],f=this.sceneRT.textures[1];let d=null;this.ao&&a.ao&&(this.ao.render(n,t,c,f),d=this.ao.rt.texture);let p=null;this.shafts&&a.shafts&&this.sun&&this.shafts.render(n,t,c,this.sun,this.sunColor,this.shaftGain)&&(p=this.shafts.rt.texture);let g=null;this.ssr&&a.reflections&&(this.ssr.render(n,t,h,c,f),g=this.ssr.rt.texture),this.setMergeHaze(),this.comp.mergeInputs(n,h,f,d,p,g,c,t,this.shaftRes()),this.finishFrom(this.comp.merged.texture,s,a),n.setRenderTarget(null)}finishFrom(o,t,s){var h;const n=this.renderer;if(this.bloom.render(n,o,this.width,this.height),this.exposure.render(n,this.comp.merged.texture,this.width,this.height,t.dt,this.sceneRT.textures[1]),this.debug){const f=this.debugMat.uniforms;let d=o;f.uMode.value=0,this.debug==="ao"&&this.ao?(d=this.ao.rt.texture,f.uMode.value=0):this.debug==="shafts"&&this.shafts?(d=this.shafts.rt.texture,f.uMode.value=2,f.uScale.value=1):this.debug==="g"?(d=this.sceneRT.textures[1],f.uMode.value=2,f.uScale.value=1):this.debug==="depth"?(d=this.sceneRT.depthTexture,f.uMode.value=1):this.debug==="ssr"&&this.ssr?(d=this.ssr.rt.texture,f.uMode.value=2):this.debug==="bloom"?(d=this.bloom.output,f.uMode.value=2,f.uScale.value=1):this.debug==="hdr"&&(d=this.sceneRT.textures[0],f.uMode.value=2,f.uScale.value=.3),f.tSrc.value=d,as(n,this.debugMat,null);return}if(this.sunUV.set(0,0,0),this.sun&&this.camera){const f=this.sunTmp.copy(this.sun.position).sub(this.sun.target.position).normalize(),d=f.clone().multiplyScalar(300).add(this.camera.position).project(this.camera);new a0(0,0,-1).applyQuaternion(this.camera.quaternion).dot(f)>0&&Math.abs(d.x)<.98&&Math.abs(d.y)<.98&&this.sunUV.set(d.x*.5+.5,d.y*.5+.5,1)}if(this.glareV.set(0,0,0),this.glareWorld&&this.glareAmt>0&&this.camera){const f=this.glareWorld.clone().project(this.camera),d=this.glareWorld.clone().sub(this.camera.position),p=new a0(0,0,-1).applyQuaternion(this.camera.quaternion);d.dot(p)>0&&Math.abs(f.x)<.95&&Math.abs(f.y)<.95&&this.glareV.set(f.x*.5+.5,f.y*.5+.5,this.glareAmt)}const a=(h=this.camera)==null?void 0:h.position,c=a&&s.time==="midday"&&s.tone==="filmic"&&this.fixedExposure===null?1-ee.smoothstep(Math.hypot(a.x+151.8,a.z-58.4),3.1,7):0;this.comp.finish(n,o,this.bloom.output,this.exposure.texture,{court:c,glare:this.glareV,gbuf:this.sceneRT.textures[1],sunUV:this.sunUV,sunCol:this.sunColor,flare:this.flare,ev:s.exposure+this.viewEV,bodycam:s.bodycam,sharp:s.sharpness,grain:s.grain?.019:0,time:t.time,tone:s.tone==="neutral"?0:1,auto:this.fixedExposure===null})}get mergedTexture(){return this.comp.merged.texture}renderHDR(o,t){const s=this.renderer,n=this.settings();for(const g of this.preRender)g(s,o,t);s.setRenderTarget(this.sceneRT),s.setClearColor(0,1),s.clear(!0,!0,!0),s.render(o,t);const a=this.sceneRT.depthTexture,c=this.sceneRT.textures[0],h=this.sceneRT.textures[1];let f=null;this.ao&&n.ao&&(this.ao.render(s,t,a,h),f=this.ao.rt.texture);let d=null;this.shafts&&n.shafts&&this.sun&&this.shafts.render(s,t,a,this.sun,this.sunColor,this.shaftGain)&&(d=this.shafts.rt.texture);let p=null;return this.ssr&&n.reflections&&(this.ssr.render(s,t,c,a,h),p=this.ssr.rt.texture),this.setMergeHaze(),this.comp.mergeInputs(s,c,h,f,d,p,a,t,this.shaftRes()),this.comp.merged.texture}}const hs=Math.PI/180;function ql(e,o,t){const n=e.getTime()/864e5+24405875e-1-2451545,a=(280.46+.9856474*n)%360,c=(357.528+.9856003*n)%360*hs,h=(a+1.915*Math.sin(c)+.02*Math.sin(2*c))*hs,f=(23.439-4e-7*n)*hs,d=Math.asin(Math.sin(f)*Math.sin(h)),p=Math.atan2(Math.cos(f)*Math.sin(h),Math.cos(h)),u=((280.46061837+360.98564736629*n)%360+t)*hs-p,r=o*hs,l=Math.sin(r)*Math.sin(d)+Math.cos(r)*Math.cos(d)*Math.cos(u),i=Math.asin(l),v=Math.atan2(Math.sin(u),Math.cos(u)*Math.sin(r)-Math.tan(d)*Math.cos(r))+Math.PI;return{elevation:i/hs,azimuth:(v/hs%360+360)%360}}function Rl(e){const o=e.elevation*hs,t=e.azimuth*hs;return[Math.sin(t)*Math.cos(o),Math.sin(o),-Math.cos(t)*Math.cos(o)]}function _l(e){const o=Math.max(e,1.5),t=1/(Math.sin(o*hs)+.15*Math.pow(o+3.885,-1.253)),n=[.115,.17,.27].map(c=>Math.exp(-c*t)),a=Math.max(...n);return[n[0]/a,n[1]/a,n[2]/a]}const Wl={golden:{when:"2026-10-10T17:10:00Z",label:"Golden hour",horizon:[1,.6,.3],mid:[.36,.66,1],zenith:[.05,.3,.92],glow:[1,.52,.2],ground:[.22,.15,.11],sunPower:8.5,el:7.5,az:241},afternoon:{when:"2026-09-20T15:30:00Z",label:"Late afternoon",horizon:[.98,.84,.66],mid:[.6,.74,.95],zenith:[.2,.42,.95],glow:[1,.72,.4],ground:[.3,.24,.18],sunPower:9.5},midday:{when:"2026-10-10T11:00:00Z",label:"Photo light (midday)",horizon:[.72,.84,.98],mid:[.5,.68,.98],zenith:[.2,.4,.88],glow:[1,.92,.78],ground:[.34,.3,.25],sunPower:11}},Wn={el:NaN,az:NaN},Fs={el:NaN,az:NaN};function ar(e){const o=Wl[e],t=ql(new Date(o.when),nl,al);o.el!==void 0&&o.az!==void 0&&(t.elevation=o.el,t.azimuth=o.az),e==="golden"&&Number.isFinite(Fs.el)&&Number.isFinite(Fs.az)&&(t.elevation=Fs.el,t.azimuth=Fs.az),Number.isFinite(Wn.el)&&(t.elevation=Wn.el),Number.isFinite(Wn.az)&&(t.azimuth=Wn.az);const s=Rl(t),n=new a0(s[0],s[1],s[2]).normalize(),a=_l(e==="golden"?Math.min(t.elevation,Vt.uSkyWarm.value>0?5.5:8.5):t.elevation),c=new Gt(a[0],a[1],a[2]);return Vt.uSunDir.value.copy(n),Vt.uSunColor.value.copy(c),Vt.uSunIntensity.value=o.sunPower*(.55+.45*Math.min(1,Math.sin(t.elevation*Math.PI/180)*3)),Vt.uSkyHorizon.value.setRGB(...o.horizon),Vt.uSkyMid.value.setRGB(...o.mid),Vt.uSkyZenith.value.setRGB(...o.zenith),Vt.uSkyGlow.value.setRGB(...o.glow),Vt.uSkyGround.value.setRGB(...o.ground),{preset:e,sun:t,dir:n,colour:c}}const Cl=`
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
}`,Ll=`
varying vec3 vDir;
void main(){ vDir = position; vec4 p = modelViewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * vec4(p.xyz, 1.0); gl_Position.z = gl_Position.w * 0.99999; }`,cr=`
layout(location = 1) out highp vec4 gNormal;
varying vec3 vDir;
uniform vec3 uSunColor; uniform float uDisc; uniform float uSkyGain;
#ifdef MRT
uniform sampler2D uExpTex;
#endif
${Cl}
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
}`;function rr(e,o){const t={};e?t.MRT="1":t.ENVCOOL="1",o&&(t.DISC="1",t.MOUNTAINS="1");const s=e?cr:cr.replace("layout(location = 1) out highp vec4 gNormal;","");return new Ic({vertexShader:Ll,fragmentShader:s,defines:t,uniforms:{uSunDir:Vt.uSunDir,uSunColor:Vt.uSunColor,uSkyHorizon:Vt.uSkyHorizon,uSkyMid:Vt.uSkyMid,uSkyGain:e?Vt.uSkyGain:{value:1},uExpTex:Vt.uExpTex,uSkyZenith:Vt.uSkyZenith,uSkyGlow:Vt.uSkyGlow,uSkyGround:Vt.uSkyGround,uSkyWarm:Vt.uSkyWarm,uDisc:{value:60}},side:c2,depthWrite:!1,depthTest:!1,toneMapped:!1})}class jl{constructor(o){it(this,"dome");it(this,"cubeRT");it(this,"cubeCam");it(this,"capScene",new Ac);it(this,"pmrem");it(this,"envRT",null);this.renderer=o;const t=new Oo(1,3);this.dome=new Yt(t,rr(!0,!0)),this.dome.renderOrder=-1e3,this.dome.frustumCulled=!1;const s=new Yt(t,rr(!1,!1));s.frustumCulled=!1,this.capScene.add(s),this.cubeRT=new s2(128,{type:wa,generateMipmaps:!1}),this.cubeCam=new n2(.1,10,this.cubeRT),this.pmrem=new a2(o)}refreshEnvironment(o){this.cubeCam.update(this.renderer,this.capScene);const t=this.pmrem.fromCubemap(this.cubeRT.texture);this.envRT&&this.envRT.dispose(),this.envRT=t,o.environment=t.texture}follow(o){this.dome.position.copy(o.position),this.dome.scale.setScalar(100)}}class jt{constructor(){it(this,"pos",[]);it(this,"nor",[]);it(this,"uv",[]);it(this,"idx",[]);it(this,"seeds",[]);it(this,"seed",0);it(this,"extra",{});it(this,"extraSize",{})}get vertexCount(){return this.pos.length/3}addAttr(o,t){this.extra[o]||(this.extra[o]=new Array(this.vertexCount*t).fill(0),this.extraSize[o]=t)}vertex(o,t,s,n,a){const c=this.vertexCount;this.pos.push(o[0],o[1],o[2]),this.nor.push(t[0],t[1],t[2]),this.uv.push(s,n),this.seeds.push(this.seed);for(const h of Object.keys(this.extra)){const f=this.extraSize[h],d=a&&a[h]?a[h]:new Array(f).fill(0);for(let p=0;p<f;p++)this.extra[h].push(d[p])}return c}tri(o,t,s){this.idx.push(o,t,s)}quad(o,t,s,n,a=0,c=0,h){const f=$n(o,t,n),d=Math.hypot(t[0]-o[0],t[1]-o[1],t[2]-o[2]),p=Math.hypot(n[0]-o[0],n[1]-o[1],n[2]-o[2]),g=this.vertex(o,f,a,c,h),u=this.vertex(t,f,a+d,c,h),r=this.vertex(s,f,a+d,c+p,h),l=this.vertex(n,f,a,c+p,h);this.tri(g,u,r),this.tri(g,r,l)}quadUV(o,t,s,n,a,c,h,f){const d=$n(o,t,n),p=this.vertex(o,d,a[0],a[1]),g=this.vertex(t,d,c[0],c[1]),u=this.vertex(s,d,h[0],h[1]),r=this.vertex(n,d,f[0],f[1]);this.tri(p,g,u),this.tri(p,u,r)}box(o,t,s,n,a,c){this.quad([o,t,c],[n,t,c],[n,a,c],[o,a,c],o,t),this.quad([n,t,s],[o,t,s],[o,a,s],[n,a,s],-n,t),this.quad([n,t,c],[n,t,s],[n,a,s],[n,a,c],c,t),this.quad([o,t,s],[o,t,c],[o,a,c],[o,a,s],-s,t),this.quad([o,a,c],[n,a,c],[n,a,s],[o,a,s],o,-c),this.quad([o,t,s],[n,t,s],[n,t,c],[o,t,c],o,s)}obox(o,t,s,n,a,c,h,f){const d=-n,p=s,g=a/2,u=c/2,r=(m,z)=>[o+s*m+d*z,t+n*m+p*z],l=r(-g,-u),i=r(g,-u),v=r(g,u),x=r(-g,u),w=(m,z)=>this.quad([m[0],h,m[1]],[z[0],h,z[1]],[z[0],f,z[1]],[m[0],f,m[1]],0,h);w(i,l),w(v,i),w(x,v),w(l,x),this.quad([l[0],f,l[1]],[x[0],f,x[1]],[v[0],f,v[1]],[i[0],f,i[1]],0,0)}horizontal(o,t,s=!0,n,a=[]){const c=[...o];for(const u of a)c.push(...u);const h=o.map(u=>new Re(u[0],u[1])),f=a.map(u=>u.map(r=>new Re(r[0],r[1]))),d=Kn.triangulateShape(h,f),p=s?[0,1,0]:[0,-1,0],g=this.vertexCount;for(const u of c){const r=n?n(u[0],u[1]):[u[0],u[1]];this.vertex([u[0],t,u[1]],p,r[0],r[1])}for(const u of d){const r=c[u[0]],l=c[u[1]],i=c[u[2]];(l[0]-r[0])*(i[1]-r[1])-(l[1]-r[1])*(i[0]-r[0])<0===s?this.tri(g+u[0],g+u[1],g+u[2]):this.tri(g+u[0],g+u[2],g+u[1])}}merge(o){const t=this.vertexCount;this.pos.push(...o.pos),this.nor.push(...o.nor),this.uv.push(...o.uv),this.seeds.push(...o.seeds);for(const s of o.idx)this.idx.push(s+t)}build(){const o=new Bo;o.setAttribute("position",new Me(this.pos,3)),o.setAttribute("normal",new Me(this.nor,3)),o.setAttribute("uv",new Me(this.uv,2)),o.setAttribute("aSeed",new Me(this.seeds,1));for(const t of Object.keys(this.extra))o.setAttribute(t,new Me(this.extra[t],this.extraSize[t]));return o.setIndex(this.vertexCount>65535?new Vr(this.idx,1):new Ur(this.idx,1)),o.computeBoundingSphere(),o.computeBoundingBox(),o}}function $n(e,o,t){const s=o[0]-e[0],n=o[1]-e[1],a=o[2]-e[2],c=t[0]-e[0],h=t[1]-e[1],f=t[2]-e[2];let d=n*f-a*h,p=a*c-s*f,g=s*h-n*c;const u=Math.hypot(d,p,g)||1;return d/=u,p/=u,g/=u,[d,p,g]}const Fl=`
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
`,Nl=`
varying vec3 vPWorld;
varying vec3 vPNormal;
varying vec2 vPUv;
varying float vPSway;
varying float vPSeed;
attribute float aSeed;
uniform float uTime;
uniform float uWind;
`,Bl=`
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
      vec2 origin = vec2(${mn.axis.origin.join(",")});
      vec2 alongBed = normalize(vec2(${mn.axis.along.join(",")}));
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
`;function Et(e){const o={color:16777215,roughness:1,metalness:0,...e.params??{}},t=e.physical?new r2({...o,clearcoat:1}):new i2(o);return t.shadowSide=Vo,t.onBeforeCompile=s=>{if(s.uniforms.uTime=Vt.uTime,s.uniforms.uWind=Vt.uWind,s.uniforms.uSunDir=Vt.uSunDir,s.uniforms.uSunColor=Vt.uSunColor,s.uniforms.uBounce=Vt.uBounce,s.uniforms.uProbeOn=Vt.uProbeOn,s.uniforms.uProbeA=Vt.uProbeA,s.uniforms.uProbeB=Vt.uProbeB,s.uniforms.uProbeC=Vt.uProbeC,s.uniforms.uProbeD=Vt.uProbeD,s.uniforms.uProbeOrigin=Vt.uProbeOrigin,s.uniforms.uProbeSize=Vt.uProbeSize,s.uniforms.uPcss=Vt.uPcss,s.uniforms.uFlash=Vt.uFlash,s.uniforms.uCoverA=Vt.uCoverA,s.uniforms.uCoverB=Vt.uCoverB,s.uniforms.uGroundBounce=Vt.uGroundBounce,s.uniforms.uSkyWarm=Vt.uSkyWarm,e.uniforms)for(const d of Object.keys(e.uniforms))s.uniforms[d]=e.uniforms[d];s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
${Nl}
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
${Fl}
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
`:"")+Bl;n=n.replace("#include <lights_fragment_maps>",c?`#define ${c}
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
       gNormal = vec4(octEnc(normal), material.roughness${e.translucency||e.key==="foliagecore"?" + 2.0":""}, ${e.transparent?"0.0":"g_sunVis"});`),s.fragmentShader=n},t.customProgramCacheKey=()=>e.key,t}function gt(e){let o=e>>>0;return()=>{o=o+1831565813>>>0;let t=o;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}function Ys(e){let o=2166136261;for(let t=0;t<e.length;t++)o^=e.charCodeAt(t),o=Math.imul(o,16777619);return o>>>0}function k(e,o,t){return o+(t-o)*e()}function Lt(e,o,t){const[s,n]=ae(e,o);return new a0(s,t,n)}const pe=e=>[e.x,e.y,e.z];function _0(e,o,t,s,n=s,a=6){const c=t.clone().sub(o).normalize(),h=c.clone().cross(Math.abs(c.y)>.9?new a0(1,0,0):new a0(0,1,0)).normalize(),f=c.clone().cross(h),d=p=>h.clone().multiplyScalar(Math.cos(p*2*Math.PI/a)).addScaledVector(f,Math.sin(p*2*Math.PI/a));for(let p=0;p<a;p++){const g=d(p),u=d(p+1);if(a>=6&&s>=.01)for(const[r,l,i]of[[o,s,-1],[t,n,1]]){const v=pe(c.clone().multiplyScalar(i)),x=e.vertex(pe(r),v,0,0),w=m=>e.vertex(pe(r.clone().addScaledVector(m,l)),v,m.dot(h)*l,m.dot(f)*l);e.tri(x,w(i>0?g:u),w(i>0?u:g))}e.quad(pe(o.clone().addScaledVector(g,s)),pe(o.clone().addScaledVector(u,s)),pe(t.clone().addScaledVector(u,n)),pe(t.clone().addScaledVector(g,n)))}}const Is=(e,o,t)=>new a0(o*Math.cos(e),t,o*Math.sin(e));function Sa(e,o,t,s){function n(f,d,p){t(f,d,.005,.0015,3);const g=e()*.5;for(let u=0;u<11;u++){const r=u*2.4+d.x*.9,l=u%2===0||o>=.75,i=.06+e()*.085,v=.023+e()*.025,x=.035+e()*.086,w=.045+e()*.075,m=g+.18*e();l&&s(f.clone().lerp(d,u/10),r,i,v,x,w,m)}if(p&&e()<.34)for(let u=0;u<6;u++)s(d,u*1.047,.044,.03,.055+e()*.029,.025,p)}function a(f,d,p,g,u=0){for(let r=0;r<8;r++){const l=r*2.4+d,i=f.clone().add(Is(l,g*.58,p*(.34+e()*.31)));t(f,i,.017,.006,5);for(let v=0;v<5;v++){const x=l+v*.91-1.82,w=i.clone().add(Is(x,g*(.34+e()*.45),p*(.08+e()*.35)));n(i,w,u)}}}function c(f,d,p,g){t(f,d,.026,.017),t(d,p,.018,.009);for(let u=0;u<8;u++){const r=p.clone().lerp(d,e()**2),l=r.clone().add(Is(2.4*u,.19+e()*.24,e()*.45-.12));t(r,l,.009,.004,4);for(let i=0;i<4;i++)n(l,l.clone().add(Is(i*1.57,.12+e()*.15,e()*.43-.22)),g)}}function h(f,d,p){t(f,d,.133,.085,9);for(const g of p)t(d,g,.078,.051,9);for(let g=0;g<13;g++){const u=p[g%p.length],r=u.clone().add(Is(g*2.4,.23+e()*.23,.04+e()*.2)),l=r.clone().add(Is(g*2.4+.38,.39+e()*.64,.11+e()*.84));t(u,r,.042,.03),t(r,l,.03,.013);for(let i=0;i<12;i++){const v=l.clone().add(Is(i*2.4,.52,e()*.83-.31));t(l,v,.014,.004,4);for(let x=0;x<6;x++)n(v,v.clone().add(Is(x,.28,e()*.55-.26)),0)}}}return{climber:c,shrub:a,tree:h}}const ir=new a0(0,1,0),_1=(e,o,t)=>new a0(o*Math.cos(e),t,o*Math.sin(e));function Vl(e,o){const t=new vo;t.name="W1-planting";let s=gt(3090);const n=new jt,a=new jt,c=new jt;function h(v,x,w,m,z,M,y,b=2){const S=_1(x+Math.PI/2,1,0),P=_1(x,w,z);n.seed=y;const A=S.clone().multiplyScalar(8e-4);let G=[v.clone().sub(A),v,v.clone().add(A)];for(let q=1;q<=b;q++){const I=q/b,T=v.clone().addScaledVector(P,I).addScaledVector(ir,-M*I*I),E=m*(.035+.965*Math.sin(I*Math.PI)**.64),R=T.clone().addScaledVector(ir,-.24*E),W=[R.clone().addScaledVector(S,-E),T,R.clone().addScaledVector(S,E)];for(let D=0;D<2;D++)n.quadUV(pe(G[D]),pe(W[D]),pe(W[D+1]),pe(G[D+1]),[D/2,(q-1)/b],[D/2,I],[(D+1)/2,I],[(D+1)/2,(q-1)/b]);G=W}}const{climber:f,shrub:d,tree:p}=Sa(()=>s(),o,(v,x,w,m,z)=>{if(_0(a,v,x,Math.max(w,.007),Math.max(m,.0035),z),z===5&&v.y<.69)for(let M=1;M<=6;M++)h(v.clone().lerp(x,M/7),M*2.4+x.z,.118,.052,.095,.064,.29)},(v,x,w,m,z,M,y)=>{const b=y>.7?.93:v.y>1.55?1.57:1.17;h(v,x,w*b,m*b,z,M*b,y)});for(let v=11.82;v<25.6;v+=.245+s()*.1)d(Lt(v,-1.31,.678),v,.59+.19*s(),.22);s=gt(4094428816);for(const[v,x,w]of[[11.96,1.72,.91],[13.3,1.44,.91],[15.5,1.49,.91],[17.7,1.82,.91],[20.7,1.64,.91],[22.43,1.67,.91],[25,1.6,.78]]){const m=Lt(v,-1.76,.67);for(let z=-2;z<=2;z++){const M=m.clone().lerp(Lt(v+z*.38,-1.68,.69+x),.62),y=Lt(v+z*.43,-1.73+s()*.14,.67+x+s()*.37);f(m,M,y,w)}}s=gt(3092);for(let v=-3;v<=3;v++)f(Lt(28.25,-1.76,.68),Lt(28.25+v*.18,-1.8,1.46),Lt(28.25+v*.41,-1.69,1.87+.17*s()),.91);s=gt(3685289768);for(const v of[19.13,23.93,24.33]){const x=Lt(v,-1.4,1.43+s()*.35);_0(a,Lt(v+.09,-1.39,.67),x,.038,.023);for(let w=0;w<23;w++)h(x,w*2.4,.3+s()*.25,.078,.26+s()*.48,.14+w*.04,.735,8)}s=gt(687629809);const g=Lt(7.5,-2.03,2.36);_0(c,Lt(7.26,-1.85,1.37),g,.165,.121,9);for(let v=0;v<17;v++){const x=v*2.4,w=g.clone().add(_1(x,.48,.71-v*.056));_0(a,g,w,.026,.015);for(let m=-8;m<=8;m++)h(w,x+m*.123,.69-.003*m*m,.047,.75-v*.044,.25+s()*.31,.33+s()*.29,4)}s=gt(2770714907);for(let v=6.57;v<8.82;v+=.31)d(Lt(v,-1.3,1.38),v,.19,.24,.81);s=gt(724199201);const u=Lt(11.84,-1.65,1.31);_0(c,Lt(11.82,-1.54,.684),u,.14,.109,9);for(let v=0;v<19;v++){const x=v*2.4,w=.63+.15*s(),m=.95-.032*v;let z=u;for(let M=1;M<=20;M++){const y=M/20,b=u.clone().add(_1(x,w*y,m*y-.38*y*y));if(_0(a,z,b,.009,.007,3),M>=3)for(const S of[-1,1])h(b,x+S*1.12,.176*Math.sin(y*2.99),.011,.088,.045,.24);z=b}}s=gt(1164211280);for(const v of[11.68,12.18,12.7,13.27,13.82,15.8,16.48,22.81,24.26])d(Lt(v,-1.53,.68),v,(v<14?1.51:.91)+.39*s(),.35,v<13?.81:.91);s=gt(3090);for(const v of[12.03,12.57,13.07,13.62,14.07])d(Lt(v,-1.43,.68),v,1.39+s()*.38,.29);s=gt(1925033327);const r=Lt(13.43,2.26,2.57);p(Lt(13.75,2.33,0),r,[Lt(13.04,2.37,3.15),Lt(13.79,2.13,2.96),Lt(13.39,1.76,3.34)]);const l=Et({key:"W1-garden",translucency:!0,surface:`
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
}`});l.side=Vo;const i=new Yt(n.build(),l);i.name="W1-garden",i.castShadow=i.receiveShadow=!0,t.add(i);for(const[v,x,w]of[["W1-bark",a,e.bark],["W1-palmBark",c,e.palmBark]]){const m=new Yt(x.build(),w);m.name=v,m.castShadow=m.receiveShadow=!0,t.add(m)}return t.userData.dispose=()=>{t.removeFromParent();for(const v of t.children)v instanceof Yt&&v.geometry.dispose();l.dispose()},t}const ca=Jt(ae(0,0),[22.77,45.73]),cn=(e,o=0)=>c0(ca,e,-o);function Rs(e,o){const[t,s]=Pt(ca,e,o);return[t,-s]}const _s=e=>.85-.04*Ve((e-2)/42,0,1),As=[1.35,2.8],Yn=As[0]-.38,ra=e=>{const o=Ve((1.56-e)/.56,0,1);return As[0]-(As[0]-Yn)*o*o},si=(e,o)=>we(e)-.39*Ve((o-1)/4.3,0,1);function Ul(e,o){const[t,s]=Rs(e,o);if(!(t<-2||t>53||s<-2.4||s>10.5)){if(t>44){const[n,a]=Ma(e,o);if(n>=ra(a)&&n<=As[1]&&a>=1&&a<=5.3)return si(n,a);if(n<=0&&Math.abs(a)<=1)return _s(t)}if(s<=1.85||_o(e,o)[0]<=2&&t<2)return _s(t)}}function Hl(e,o){const[t,s]=Rs(e,o);if(t<-1.45||t>53||s<-1.83||s>10.5)return!1;if(t<47.75&&s<1.72)return!0;if(t<2){const[c,h]=_o(e,o);return c<2.35&&Math.abs(h)<.77}if(t<44)return!1;const[n,a]=Ma(e,o);return n<=.05&&Math.abs(a)<.76||n>ra(a)+.2&&n<As[1]-.2&&a>.65&&a<5.05}const ys=.5,Xs=6.19;function Ol(e,o){const t=[],s=([E,R],W)=>[E,W,R],n=(E,R,W)=>s(c0(e,E,R),W),a=(E,R,W)=>s(c0(o,E,R),W),c=fs.steps.width/2,h=fs.steps.risers[0],f=fs.steps.end,d=Dn.planter.ring,p=d.reduce((E,R,W)=>R[1]>d[E][1]?W:E,0),g=d.slice(p+1).map(E=>s(E,0)),u=g[0],r=g[g.length-1],l=n(h,-c,0),i=n(f,-c,ys),v=n(Xs,-c,ys),x=n(Xs,c,ys),w=a(ce.end,ce.across[1],ys),m=a(ce.end,1.05,ys),z=[-139.4,ys,99.8],M=[-141.1,0,99.8],y=n(Xs+1.6,-c,0),b=(E,R,W,D)=>t.push([E,R,W],[E,W,D]);b(l,i,z,r);for(let E=1;E<g.length;E++)t.push([g[E],z,g[E-1]]);t.push([u,z,m]),b(i,v,M,z),t.push([v,y,M],[M,m,z]);const S=s(ds(Ce,-1),we(Ce)),P=34.18,A=s(ds(P,-1),we(P)),G=s(ds(P,-1.45),0);t.push([M,S,m],[M,G,S],[S,G,A]),b(u,m,w,a(.62,ce.across[1],0));const q=n(f,c,ys),I=n(Xs,1.6,0);b(i,q,x,v),b(v,x,n(Xs+1.6,c,0),y),b(q,x,I,n(h,c,0)),t.push([x,I,n(Xs+1.6,c,0)]);const T=t.map(([E,R,W])=>{const D=R[0]-E[0],_=R[2]-E[2],L=W[0]-E[0],C=W[2]-E[2],N=D*C-_*L,H=R[1]-E[1],V=W[1]-E[1],B=(_*V-H*C)/N,O=(H*L-D*V)/N,J=Math.hypot(B,1,O),h0=[B/J,1/J,O/J];return{a:E,b:R,c:W,dx:D,dz:_,ex:L,ez:C,det:N,normal:h0}});return{height(E,R){if(!(E<-146||E>-135||R<87||R>102))for(const{a:W,b:D,c:_,dx:L,dz:C,ex:N,ez:H,det:V}of T){const B=((E-W[0])*H-(R-W[2])*N)/V,O=((R-W[2])*L-(E-W[0])*C)/V;if(B>=-1e-8&&O>=-1e-8&&B+O<=1+1e-8)return(1-B-O)*W[1]+B*D[1]+O*_[1]}},draw(E){for(const{a:R,b:W,c:D,det:_,normal:L}of T){const C=N=>E.vertex(N,L,N[0],N[2]);E.tri(C(R),C(_<0?W:D),C(_<0?D:W))}}}}const K1=[{id:"6165501UF1366N_part1",floors:1,ring:[[-195.13,16.11],[-195.63,15.28],[-192.01,13.19],[-191.57,14.07],[-191.19,14.76],[-193.54,16.05],[-194.78,16.74]],holes:[],passage:null},{id:"6165501UF1366N_part2",floors:2,ring:[[-201.87,39.91],[-201.94,39.79],[-206.47,32.16],[-206.35,32.09],[-206.48,31.87],[-206.18,31.7],[-202.36,29.43],[-198.69,27.24],[-194.93,25],[-194.84,25.17],[-194.47,24.95],[-189.97,32.55],[-189.88,32.67]],holes:[],passage:null},{id:"6165501UF1366N_part3",floors:2,ring:[[-220.13,19.54],[-221.62,16.99],[-220.98,16.62],[-219.88,15.97],[-213.63,11.98],[-211.9,14.84],[-218.11,18.93],[-219.35,19.67],[-219.86,19.98]],holes:[],passage:"North row alley, Dalí end"},{id:"6165501UF1366N_part4",floors:2,ring:[[-220.98,16.62],[-223.53,12.31],[-223.37,12.22],[-223.47,12.05],[-223.26,11.96],[-225.54,8.06],[-221.69,5.8],[-218.08,3.67],[-217.93,3.58],[-217.48,4.41],[-213.98,2.35],[-214.48,1.5],[-214.26,1.38],[-210.45,-.87],[-206.56,-3.16],[-206.11,-2.38],[-202.74,-4.45],[-203.28,-5.34],[-199.45,-7.56],[-199.3,-7.33],[-195.33,-9.57],[-193.34,-6.02],[-193.14,-6.1],[-192.91,-6.24],[-191.26,-3.47],[-190.8,-2.71],[-190.38,-2.01],[-197.58,2.35],[-198.38,2.83],[-199.01,1.77],[-202.24,3.74],[-201.59,4.8],[-207.84,8.58],[-209.46,9.57],[-210.14,8.41],[-213.32,10.38],[-212.69,11.41],[-213.63,11.98],[-219.88,15.97]],holes:[],passage:null},{id:"6165501UF1366N_part5",floors:2,ring:[[-198.73,18.24],[-198.83,18.08],[-202.75,20.43],[-203.01,20.59],[-203.4,19.85],[-206.82,21.88],[-206.32,22.6],[-206.35,22.62],[-207.53,23.31],[-210.14,24.86],[-210.42,25.02],[-210.5,24.91],[-214.22,27.11],[-216.39,23.65],[-216.89,23.94],[-219.35,19.67],[-218.11,18.93],[-211.9,14.84],[-211.18,14.4],[-210.61,15.35],[-207.73,13.65],[-207.25,13.36],[-207.75,12.49],[-207.95,12.16],[-207.76,12.04],[-200.08,7.46],[-199.45,8.53],[-196.22,6.63],[-196.61,5.95],[-188.52,1.11],[-186,5.34],[-186.48,5.63],[-185.74,6.88],[-184.28,9.32],[-187.71,11.38],[-187.62,11.53],[-187.5,11.75],[-189.03,12.63],[-191.57,14.07],[-192.01,13.19],[-195.63,15.28],[-195.13,16.11]],holes:[],passage:null},{id:"6165501UF1366N_part6",floors:2,ring:[[-188.52,1.11],[-195.76,5.43],[-195.96,5.09],[-197.58,2.35],[-190.38,-2.01]],holes:[],passage:"North row alley"},{id:"6264401UF1366S_part2",floors:1,ring:[[-119.99,118.82],[-121.03,119.51],[-122.55,116.73],[-121.64,116.21]],holes:[],passage:null},{id:"6264401UF1366S_part3",floors:2,ring:[[-159.87,139.03],[-162.45,134.66],[-162.14,134.5],[-164.29,130.77],[-160.61,128.69],[-160.76,128.43],[-160.69,128.39],[-157.02,126.14],[-156.85,126.02],[-156.5,126.7],[-152.83,124.5],[-153.13,123.98],[-152.95,123.86],[-149.32,121.69],[-152.18,117.07],[-144.51,112.45],[-146.42,109.2],[-139,104.67],[-136.57,108.71],[-144.11,113.15],[-141.75,117.2],[-137.75,114.73],[-137.46,115.33],[-134.19,113.33],[-134.55,112.67],[-130.71,110.57],[-130.81,110.36],[-126.84,108.03],[-124.52,112.05],[-124.17,111.86],[-121.64,116.21],[-122.55,116.73],[-121.03,119.51],[-119.99,118.82],[-117.45,123.3],[-117.78,123.49],[-115.38,127.35],[-119.22,129.77],[-119.31,129.58],[-123.01,131.81],[-123.14,131.89],[-123.56,131.19],[-126.93,133.2],[-126.49,133.91],[-126.74,134.07],[-130.58,136.36],[-134.29,138.57],[-138.26,140.95],[-141.84,143.09],[-141.93,143.14],[-142.37,142.42],[-145.8,144.47],[-145.3,145.32],[-145.75,145.59],[-149.14,147.62],[-149.39,147.77],[-149.48,147.36],[-153.18,149.62],[-155.33,145.99],[-155.61,146.19],[-158.24,141.78],[-157.23,141.25],[-158.94,138.52]],holes:[[[-131.45,125.65],[-130.92,126.63],[-127.27,124.44],[-127.79,123.57],[-127.01,123.25],[-128.68,120.3],[-129.45,120.73],[-129.93,119.79],[-133.55,121.96],[-132.97,123.01],[-136.95,125.37],[-138.54,122.53],[-146.27,127.16],[-144.53,129.88],[-148.45,132.25],[-149.03,131.18],[-152.57,133.27],[-152.05,134.3],[-152.81,134.67],[-151.15,137.6],[-150.26,137.12],[-149.8,137.96],[-146.32,135.87],[-146.88,134.87]]],passage:null},{id:"6264501UF1366S_part1",floors:2,ring:[[-112.4,125.86],[-124.08,106.29],[-116.64,101.87],[-117.32,100.67],[-115.53,99.62],[-113.21,98.27],[-112.53,99.32],[-105.42,95.06],[-106.08,93.9],[-101.92,91.38],[-101.24,92.53],[-97.85,90.4],[-93.95,87.95],[-88.71,96.87],[-87.45,99.02],[-87.15,99.53],[-82.3,107.7],[-86.19,110.11],[-89.54,112.18],[-88.93,113.23],[-89.16,113.37],[-92.89,115.58],[-93.07,115.69],[-93.61,114.64],[-97.21,116.77],[-100.93,118.97],[-100.3,120.07],[-100.43,120.14],[-104.22,122.38],[-104.43,122.5],[-104.94,121.4],[-108.65,123.62]],holes:[[[-96.71,101.13],[-99.62,102.92],[-99.35,103.36],[-108.04,108.61],[-108.28,108.12],[-111.38,109.98],[-109.74,112.78],[-106.69,110.99],[-107,110.46],[-98.22,105.16],[-97.87,105.71],[-95,103.95]]],passage:null},{id:"6264501UF1366S_part2",floors:2,ring:[[-107.55,91.45],[-108.69,92.14],[-109.47,90.86],[-109.83,91.09],[-111.1,89.06],[-110.6,88.75],[-111.28,87.65],[-111.69,87.91],[-112.91,86],[-112.56,85.77],[-113.25,84.44],[-103.14,78.37],[-102.43,79.57],[-102.03,79.33],[-100.84,81.38],[-101.3,81.65],[-100.99,82.18],[-100.62,82.84],[-100.12,82.56],[-98.98,84.59],[-99.3,84.77],[-98.59,86.02],[-99.88,86.81]],holes:[],passage:null},{id:"6265201UF1366N_part1",floors:1,ring:[[-172.64,36.25],[-173.11,35.51],[-169.89,33.43],[-169.4,34.22],[-169,34.82],[-168.79,35.13],[-172.04,37.22]],holes:[],passage:null},{id:"6265201UF1366N_part2",floors:2,ring:[[-192.99,63.15],[-194.53,60.39],[-193.6,59.81],[-187.27,56.03],[-185.6,58.87],[-191.9,62.63]],holes:[],passage:"Calle Elena, Dalí end"},{id:"6265201UF1366N_part3",floors:2,ring:[[-194.53,60.39],[-197.18,56.09],[-196.83,55.92],[-199.13,52.23],[-195.25,49.93],[-195.38,49.75],[-191.69,47.49],[-191.55,47.41],[-191.15,48.15],[-187.81,46.15],[-188.23,45.4],[-187.94,45.24],[-184.13,43.08],[-187.07,38.36],[-183.22,36.04],[-179.41,33.73],[-177.6,36.7],[-176.51,38.49],[-176.45,38.58],[-172.64,36.25],[-172.04,37.22],[-168.79,35.13],[-169,34.82],[-169.4,34.22],[-169.17,34.08],[-165.46,31.77],[-161.63,29.31],[-159.26,33.27],[-156.58,37.52],[-156.53,37.61],[-157.33,38.12],[-163.54,41.78],[-164.47,42.33],[-165.14,41.21],[-168.39,43.17],[-167.68,44.37],[-171.68,46.73],[-173.32,43.94],[-180.93,48.45],[-179.25,51.31],[-183.18,53.63],[-183.81,52.55],[-187.15,54.55],[-186.53,55.6],[-187.27,56.03],[-193.6,59.81]],holes:[],passage:null},{id:"6265201UF1366N_part4",floors:2,ring:[[-187.93,71.05],[-190.1,67.33],[-190.39,67.52],[-192.99,63.15],[-191.9,62.63],[-185.6,58.87],[-184.94,58.22],[-184.36,59.2],[-181.02,57.26],[-181.61,56.23],[-166.13,47.06],[-165.6,47.98],[-162.3,46.08],[-162.9,45.02],[-161.97,44.48],[-155.58,40.95],[-154.75,40.43],[-152.13,44.6],[-152.47,44.73],[-150.01,48.72],[-153.82,50.96],[-154.09,51.12],[-154.24,50.96],[-157.84,53.13],[-158.36,52.25],[-161.82,54.33],[-161.15,55.18],[-161.31,55.28],[-165.14,57.54],[-165.23,57.59],[-165.4,57.33],[-169.02,59.62],[-172.79,62],[-176.63,64.42],[-176.7,64.46],[-177.18,63.79],[-180.64,65.86],[-180.04,66.68],[-180.26,66.81],[-184.01,69.08],[-184.31,68.73]],holes:[],passage:null},{id:"6265201UF1366N_part5",floors:2,ring:[[-154.75,40.43],[-155.58,40.95],[-161.97,44.48],[-163.54,41.78],[-157.33,38.12],[-156.53,37.61],[-155.79,37.17],[-154.06,40]],holes:[],passage:"Calle Elena covered walkway"},{id:"6265201UF1366N_part6",floors:1,ring:[[-198.92,43.75],[-200.45,41.13],[-192.72,36.51],[-190.4,40.51],[-194.37,42.94],[-198.06,45.2]],holes:[],passage:null},{id:"6265401UF1366N_part1",floors:2,ring:[[-149.83,1.57],[-145.45,8.78],[-148.26,10.52],[-152.6,3.41],[-152.42,3.3]],holes:[],passage:"Walk-through from Isabel de Oyarzábal"},{id:"6265401UF1366N_part2",floors:2,ring:[[-129.62,41.86],[-130.19,40.92],[-134.08,34.22],[-131.27,32.56],[-127.46,39.35],[-126.97,40.16],[-126.58,40.93],[-129.28,42.44]],holes:[],passage:"Walk-through from Cervantes"},{id:"6265401UF1366N_part3",floors:2,ring:[[-155.95,26.52],[-151.46,23.88],[-151.61,23.59],[-153.87,19.79],[-154.74,20.31],[-156.79,16.88],[-156.05,16.44],[-160.67,8.75],[-160.33,8.53],[-156.64,6.31],[-156.86,5.97],[-152.6,3.41],[-148.26,10.52],[-147.74,11.38],[-148.62,11.92],[-148.87,12.01],[-146.88,15.38],[-146.85,15.43],[-145.6,14.67],[-143.29,18.53],[-145.97,20.14],[-141.37,27.89],[-138.75,26.26],[-136.42,30.22],[-137.44,30.77],[-135.57,34.24],[-134.47,33.56],[-134.08,34.22],[-130.19,40.92],[-129.62,41.86],[-134.03,44.46],[-134.28,44.04],[-137.87,46.22],[-140.03,42.67],[-140.39,42.89],[-142.91,38.77],[-141.97,38.22],[-143.96,34.8],[-144.59,35.22],[-147.05,31.37],[-151.55,34.27]],holes:[],passage:null},{id:"6265401UF1366N_part4",floors:2,ring:[[-126.97,40.16],[-127.46,39.35],[-131.27,32.56],[-131.68,31.87],[-130.78,31.34],[-132.73,28],[-133.78,28.62],[-143.05,13.03],[-141.98,12.41],[-143.91,9.16],[-144.87,9.74],[-145.45,8.78],[-149.83,1.57],[-148.06,.58],[-145.41,-.9],[-145.25,-.59],[-141.35,-2.94],[-139.3,.39],[-139.11,.69],[-138.97,.93],[-139.14,1.03],[-137,4.56],[-136.78,4.91],[-137.43,5.32],[-135.52,8.38],[-134.92,8.01],[-134.59,8.58],[-132.52,12.12],[-132.49,12.16],[-132.68,12.27],[-130.4,16.05],[-128.19,19.72],[-128.06,19.92],[-127.88,19.82],[-125.73,23.56],[-125.6,23.78],[-126.22,24.18],[-124.17,27.53],[-123.4,27.04],[-123.34,27.14],[-121.19,30.83],[-121.03,31.1],[-121.24,31.21],[-119.1,34.92],[-122.76,37.05],[-122.57,37.42],[-122.51,37.58]],holes:[],passage:null},{id:"6265501UF1366N_part2",floors:2,ring:[[-132.97,-5.39],[-136.36,-11.13],[-132.7,-13.42],[-134.36,-16.34],[-131.54,-17.88],[-133.19,-20.59],[-140.3,-32.27],[-142.01,-35.19],[-144.84,-33.38],[-146.63,-36.27],[-148.32,-39.21],[-144.18,-41.67],[-142.29,-42.74],[-138.9,-37.11],[-137.37,-38.05],[-133.86,-32.24],[-133.92,-32.2],[-132.35,-29.27],[-132.73,-29.06],[-131.04,-26.14],[-130.5,-26.45],[-127.05,-20.56],[-128.34,-19.74],[-129.68,-18.96],[-126.38,-13.15],[-126.98,-12.78],[-125.37,-9.89]],holes:[],passage:null},{id:"6265601UF1366N_part1",floors:2,ring:[[-145.09,70],[-147.61,65.7],[-147.27,65.52],[-149.7,61.55],[-145.77,59.2],[-145.67,59.35],[-142.18,57.24],[-141.95,57.1],[-141.76,57.55],[-138.13,55.46],[-138.48,54.88],[-138.42,54.85],[-134.68,52.65],[-134.61,52.81],[-130.74,50.47],[-126.97,48.19],[-127.04,48.07],[-123.18,45.76],[-123.07,45.7],[-122.65,46.47],[-122.54,46.4],[-119.28,44.44],[-119.83,43.5],[-119.62,43.38],[-115.88,41.28],[-115.74,41.2],[-115.62,41.36],[-114.83,40.86],[-115.15,40.37],[-113.29,39.26],[-113.1,39.76],[-111.98,39.14],[-109.84,42.91],[-109.49,42.67],[-106.94,47.03],[-107.8,47.54],[-106.22,50.3],[-105.31,49.72],[-102.73,54.14],[-103.01,54.29],[-100.85,57.98],[-101.83,58.54],[-101.51,59.12],[-103.46,60.19],[-103.79,59.65],[-104.53,60.1],[-104.34,60.4],[-104.47,60.47],[-108.29,62.7],[-108.35,62.74],[-108.74,61.91],[-112.26,63.95],[-111.74,64.76],[-112,64.92],[-115.74,67.12],[-113.21,71.25],[-112.95,71.66],[-113.42,71.94],[-113.18,72.36],[-115.25,73.56],[-115.48,73.18],[-118.11,74.79],[-117.91,75.14],[-119.97,76.32],[-120.14,76.02],[-120.6,76.29],[-123.35,71.79],[-127.16,74.08],[-130.65,76.13],[-134.32,78.26],[-134.17,78.5],[-138.19,80.85],[-140.57,76.91],[-140.88,77.08],[-143.41,72.68],[-142.5,72.17],[-144.11,69.4]],holes:[[[-122.73,63.91],[-121.33,63.04],[-121.51,62.74],[-119.68,61.56],[-119.44,61.94],[-118.99,61.66],[-120.65,58.91],[-116.79,56.54],[-116.23,57.47],[-112.75,55.36],[-113.28,54.48],[-112.55,54.04],[-114.16,51.32],[-114.9,51.77],[-115.5,50.77],[-118.86,52.83],[-118.22,53.87],[-133.69,63.23],[-134.43,62.02],[-138,64.32],[-137.43,65.21],[-138.15,65.67],[-136.37,68.51],[-135.63,68.04],[-135.03,68.99],[-131.55,66.81],[-132.1,65.91],[-128.25,63.47],[-126.51,66.24],[-125.95,65.89],[-126.17,65.53],[-124.36,64.38],[-124.13,64.76]]],passage:null},{id:"6265801UF1366N_part1",floors:0,ring:[[-155.42,75.07],[-155.85,75.36],[-157.9,72],[-157.34,71.66],[-156.57,71.21],[-154.62,74.59]],holes:[],passage:null},{id:"6265801UF1366N_part2",floors:1,ring:[[-174.44,86.39],[-175.2,86.86],[-177.27,83.4],[-176.6,83],[-175.59,82.38],[-173.56,85.85]],holes:[],passage:null},{id:"6265801UF1366N_part3",floors:1,ring:[[-162.99,105.49],[-163.85,106.02],[-165.93,102.49],[-165.15,102.08],[-164.33,101.64],[-162.32,105.07]],holes:[],passage:null},{id:"6265801UF1366N_part4",floors:1,ring:[[-170.31,68.49],[-169.68,69.4],[-172.48,71.07],[-172.97,70.18]],holes:[],passage:null},{id:"6265801UF1366N_part5",floors:2,ring:[[-158.63,113.26],[-160.91,109.26],[-160.7,109.13],[-160.74,109.06],[-162.8,105.8],[-162.99,105.49],[-162.32,105.07],[-164.33,101.64],[-165.15,102.08],[-165.28,101.86],[-165.96,100.7],[-167.38,98.31],[-169.75,94.32],[-172,90.51],[-174.35,86.56],[-174.44,86.39],[-173.56,85.85],[-175.59,82.38],[-176.6,83],[-176.7,82.83],[-178.83,79.26],[-178.91,79.11],[-178.53,78.95],[-180.81,75.29],[-177.11,73.1],[-177.34,72.8],[-172.97,70.18],[-172.48,71.07],[-169.68,69.4],[-170.31,68.49],[-165.96,65.93],[-165.77,66.31],[-162.15,64.15],[-159.99,67.85],[-159.69,67.67],[-157.54,71.32],[-157.34,71.66],[-157.9,72],[-155.85,75.36],[-155.42,75.07],[-155.22,75.41],[-153.1,79.02],[-148.99,76.56],[-148.47,76.23],[-146.2,80.04],[-143.9,83.92],[-148.43,86.72],[-146.12,90.6],[-146.7,90.97],[-144.69,94.37],[-144.14,94],[-141.9,97.81],[-141.74,97.69],[-140.28,100.15],[-139.37,101.67],[-143.4,104.02],[-143.21,104.28],[-147.49,106.94],[-150.18,108.52],[-154.55,111.13],[-154.68,110.9]],holes:[[[-153.46,100.43],[-151.86,99.56],[-152.25,98.85],[-151.31,98.32],[-153.25,94.86],[-154.4,95.52],[-156.7,91.48],[-154.02,89.94],[-158.51,82.11],[-161.21,83.81],[-163.61,79.97],[-162.45,79.24],[-164.56,75.84],[-165.51,76.43],[-166.08,75.51],[-168.87,77.26],[-168.4,78.01],[-169.32,78.57],[-167.18,82.08],[-166.24,81.51],[-156.96,97.01],[-157.94,97.59],[-156.27,100.49],[-155.9,101.12],[-154.97,100.58],[-154.67,101.1]]],passage:null},{id:"6266601UF1366N_part2",floors:2,ring:[[-189.36,-3.46],[-191.51,-6.98],[-191.16,-7.2],[-190.91,-7.34],[-190.93,-7.38],[-193.38,-11.25],[-189.39,-13.6],[-185.85,-15.68],[-185.54,-15.87],[-184.95,-14.86],[-181.6,-16.83],[-182.25,-17.86],[-178.25,-20.26],[-178.05,-19.91],[-170.43,-24.51],[-170.61,-24.84],[-166.94,-27.03],[-166.66,-27.2],[-166.22,-26.48],[-162.72,-28.49],[-163.3,-29.51],[-159.52,-31.76],[-159.28,-31.91],[-158.98,-31.49],[-155.61,-33.56],[-153.42,-29.85],[-152.94,-30.13],[-150.42,-25.89],[-151.47,-25.27],[-157.64,-21.46],[-158.58,-20.91],[-159.15,-21.88],[-162.28,-19.98],[-161.56,-18.84],[-177.15,-9.48],[-177.9,-10.68],[-181.14,-8.66],[-180.54,-7.69],[-181.42,-7.15],[-188.81,-2.56]],holes:[],passage:null},{id:"6266601UF1366N_part3",floors:2,ring:[[-186.66,.96],[-188.11,1.67],[-188.37,1.36],[-190.72,-2.57],[-189.36,-3.46],[-188.81,-2.56],[-181.42,-7.15],[-179.65,-4.28],[-187.03,.33]],holes:[],passage:"North row alley"},{id:"6266601UF1366N_part4",floors:2,ring:[[-186.66,.96],[-187.03,.33],[-179.65,-4.28],[-178.91,-4.72],[-178.31,-3.69],[-177.26,-4.32],[-174.93,-5.74],[-175.7,-6.94],[-171.78,-9.41],[-170.03,-6.58],[-162.59,-11.25],[-164.24,-13.89],[-160.17,-16.47],[-159.46,-15.32],[-156.19,-17.25],[-156.69,-18.12],[-155.95,-18.55],[-149.78,-22.53],[-148.82,-23.06],[-146.22,-18.65],[-146.49,-18.5],[-144.41,-14.89],[-144.33,-14.77],[-147.95,-12.66],[-147.77,-12.34],[-151.9,-10.02],[-152.26,-10.71],[-155.54,-8.87],[-155.04,-8.02],[-155.13,-7.97],[-155.35,-7.84],[-159.14,-5.68],[-156.41,-1.14],[-164.15,3.54],[-166.83,-.9],[-170.69,1.45],[-171.27,.53],[-174.66,2.51],[-174.06,3.53],[-181.78,8.14],[-184.11,4.2],[-184.52,4.45],[-185.96,2.1]],holes:[],passage:null},{id:"6266801UF1366N_part1",floors:2,ring:[[-109.77,18.16],[-115.65,21.81],[-118.45,17.28],[-118.05,17.03],[-118.8,15.74],[-116.24,14.23],[-119.57,8.82],[-122.15,10.28],[-122.83,9.1],[-123.1,9.26],[-125.79,4.63],[-120.04,1.16],[-118.33,3.98],[-115.31,2.25],[-113.74,4.95],[-112,7.91],[-110.35,10.73],[-108.59,13.73],[-111.42,15.42]],holes:[],passage:null},{id:"6266801UF1366N_part4",floors:1,ring:[[-120.04,1.16],[-120.71,-0],[-123.41,-4.64],[-118.61,-7.46],[-117.52,-5.54],[-118.26,-5.1],[-117.68,-4.09],[-118.72,-3.52],[-117.11,-.6],[-118.01,-.06]],holes:[],passage:null},{id:"6266801UF1366N_part8",floors:2,ring:[[-117.11,-.6],[-118.72,-3.52],[-117.68,-4.09],[-118.26,-5.1],[-117.52,-5.54],[-116.34,-6.26],[-115.81,-5.35],[-110.35,-8.61],[-110.9,-9.53],[-109.77,-10.21],[-108.86,-10.75],[-108.39,-9.82],[-107.19,-10.44],[-106.11,-8.53],[-105.56,-7.56],[-103.94,-4.71],[-106.78,-2.97],[-109.64,-1.21],[-111.3,-.2],[-112.44,.49],[-115.31,2.25],[-116.79,-.09]],holes:[],passage:null},{id:"6365201UF1366N_part11",floors:1,ring:[[-100.88,27.36],[-99.21,30.13],[-100.14,30.71],[-104.94,33.69],[-103.23,36.46],[-106.83,38.77],[-110.34,32.99]],holes:[],passage:null}],$l=[[-173.33,21.27],[-173.21,21.49],[-173.1,21.69],[-172.99,21.88],[-172.89,22.06],[-172.8,22.23],[-172.74,22.41],[-172.71,22.58],[-172.7,22.75],[-172.74,22.93],[-172.79,23.13],[-172.86,23.35],[-172.96,23.6],[-173.08,23.87],[-173.25,24.13],[-173.48,24.36],[-173.76,24.58],[-174.09,24.79],[-174.4,24.95],[-174.68,25.07],[-174.94,25.15],[-175.17,25.19],[-175.42,25.19],[-175.67,25.14],[-175.94,25.04],[-176.21,24.91],[-176.45,24.77],[-176.65,24.62],[-176.81,24.48],[-176.93,24.33],[-177.02,24.17],[-177.09,23.99],[-177.14,23.81],[-177.15,23.6],[-177.17,23.41],[-177.18,23.21],[-177.19,23.02],[-177.19,22.83],[-177.2,22.69],[-177.2,22.6],[-177.2,22.55],[-177.29,22.55],[-177.46,22.54],[-177.72,22.53],[-178.07,22.52],[-178.34,22.51],[-178.51,22.5],[-178.6,22.5],[-178.61,22.64],[-178.62,22.92],[-178.65,23.33],[-178.68,23.89],[-178.79,24.33],[-178.97,24.66],[-179.23,24.88],[-179.57,24.98],[-179.91,25.03],[-180.27,25.03],[-180.64,24.98],[-181.01,24.87],[-181.35,24.73],[-181.64,24.54],[-181.88,24.32],[-182.08,24.07],[-182.24,23.81],[-182.36,23.55],[-182.44,23.29],[-182.48,23.04],[-182.5,22.78],[-182.49,22.51],[-182.46,22.24],[-182.4,21.98],[-182.29,21.68],[-182.11,21.37],[-181.88,21.03],[-181.58,20.66],[-181.31,20.34],[-181.07,20.07],[-180.85,19.83],[-180.67,19.64],[-180.51,19.47],[-180.4,19.31],[-180.33,19.18],[-180.29,19.06],[-180.27,18.94],[-180.27,18.8],[-180.27,18.65],[-180.3,18.48],[-180.31,18.35],[-180.33,18.24],[-180.34,18.15],[-180.34,18.09],[-180.25,18],[-180.07,17.89],[-179.8,17.74],[-179.44,17.57],[-179.14,17.47],[-178.9,17.43],[-178.74,17.47],[-178.63,17.58],[-178.52,17.67],[-178.41,17.73],[-178.28,17.78],[-178.15,17.8],[-178.03,17.81],[-177.92,17.81],[-177.81,17.78],[-177.72,17.75],[-177.65,17.69],[-177.6,17.62],[-177.56,17.54],[-177.53,17.44],[-177.49,17.31],[-177.42,17.15],[-177.33,16.96],[-177.22,16.75],[-177.11,16.55],[-176.99,16.37],[-176.88,16.22],[-176.77,16.08],[-176.64,15.95],[-176.5,15.82],[-176.34,15.7],[-176.16,15.57],[-175.98,15.46],[-175.79,15.37],[-175.6,15.28],[-175.39,15.21],[-175.18,15.16],[-174.97,15.14],[-174.74,15.14],[-174.51,15.18],[-174.29,15.22],[-174.08,15.27],[-173.88,15.33],[-173.69,15.41],[-173.52,15.48],[-173.38,15.56],[-173.25,15.64],[-173.14,15.71],[-173.03,15.78],[-172.9,15.83],[-172.77,15.88],[-172.63,15.9],[-172.52,15.95],[-172.43,16],[-172.38,16.06],[-172.34,16.14],[-172.32,16.21],[-172.31,16.29],[-172.3,16.36],[-172.31,16.44],[-172.31,16.49],[-172.31,16.53],[-172.31,16.55],[-172.34,16.58],[-172.39,16.63],[-172.48,16.72],[-172.59,16.83],[-172.68,16.92],[-172.73,16.97],[-172.76,17],[-172.87,17.2],[-173.09,17.59],[-173.43,18.17],[-173.87,18.96],[-174.21,19.54],[-174.43,19.93],[-174.54,20.13],[-174.53,20.14],[-174.52,20.17],[-174.5,20.2],[-174.46,20.25],[-174.4,20.3],[-174.31,20.35],[-174.19,20.4],[-174.03,20.45],[-173.9,20.51],[-173.78,20.59],[-173.69,20.68],[-173.62,20.79],[-173.53,20.92],[-173.44,21.08]],Yl=[[-176.54,13.03],[-176.36,12.97],[-176.17,12.92],[-175.98,12.88],[-175.79,12.84],[-175.6,12.82],[-175.4,12.8],[-175.21,12.79],[-175.01,12.79],[-174.81,12.8],[-174.61,12.81],[-174.42,12.83],[-174.22,12.86],[-174.03,12.9],[-173.83,12.95],[-173.64,13],[-173.45,13.05],[-173.26,13.12],[-173.07,13.18],[-172.88,13.26],[-172.69,13.33],[-172.5,13.41],[-172.31,13.5],[-172.13,13.58],[-171.94,13.68],[-171.76,13.78],[-171.58,13.88],[-171.41,13.99],[-171.24,14.11],[-171.07,14.24],[-170.92,14.38],[-170.77,14.53],[-170.63,14.69],[-170.51,14.85],[-170.39,15.03],[-170.29,15.21],[-170.2,15.4],[-170.12,15.6],[-170.06,15.8],[-170.01,16],[-169.98,16.21],[-169.95,16.43],[-169.94,16.64],[-169.95,16.86],[-169.97,17.08],[-170,17.3],[-170.05,17.51],[-170.1,17.73],[-170.16,17.93],[-170.23,18.14],[-170.29,18.33],[-170.36,18.52],[-170.41,18.7],[-170.46,18.88],[-170.5,19.05],[-170.52,19.21],[-170.55,19.38],[-170.56,19.54],[-170.56,19.69],[-170.56,19.85],[-170.55,20.01],[-170.53,20.16],[-170.51,20.32],[-170.49,20.48],[-170.46,20.65],[-170.43,20.81],[-170.4,20.98],[-170.38,21.15],[-170.35,21.32],[-170.33,21.5],[-170.32,21.67],[-170.31,21.85],[-170.31,22.03],[-170.31,22.21],[-170.33,22.39],[-170.35,22.57],[-170.38,22.75],[-170.41,22.93],[-170.46,23.11],[-170.51,23.28],[-170.57,23.45],[-170.64,23.63],[-170.71,23.79],[-170.79,23.96],[-170.88,24.12],[-170.97,24.28],[-171.07,24.44],[-171.18,24.59],[-171.29,24.73],[-171.41,24.88],[-171.53,25.02],[-171.66,25.15],[-171.8,25.28],[-171.94,25.4],[-172.08,25.52],[-172.23,25.63],[-172.38,25.73],[-172.54,25.83],[-172.7,25.92],[-172.86,26.01],[-173.03,26.09],[-173.2,26.17],[-173.37,26.24],[-173.54,26.3],[-173.71,26.36],[-173.89,26.41],[-174.07,26.45],[-174.25,26.49],[-174.43,26.51],[-174.61,26.53],[-174.79,26.54],[-174.97,26.54],[-175.16,26.53],[-175.34,26.51],[-175.52,26.49],[-175.69,26.45],[-175.87,26.41],[-176.04,26.36],[-176.21,26.31],[-176.38,26.26],[-176.54,26.2],[-176.7,26.15],[-176.86,26.1],[-177.02,26.05],[-177.17,26.01],[-177.33,25.98],[-177.48,25.95],[-177.64,25.94],[-177.8,25.93],[-177.96,25.93],[-178.13,25.94],[-178.31,25.96],[-178.49,25.99],[-178.67,26.02],[-178.87,26.06],[-179.07,26.1],[-179.27,26.14],[-179.48,26.17],[-179.7,26.2],[-179.91,26.21],[-180.13,26.22],[-180.35,26.21],[-180.56,26.19],[-180.77,26.16],[-180.98,26.12],[-181.19,26.07],[-181.4,26],[-181.59,25.92],[-181.79,25.83],[-181.98,25.73],[-182.16,25.62],[-182.33,25.5],[-182.5,25.37],[-182.65,25.23],[-182.8,25.08],[-182.94,24.92],[-183.07,24.75],[-183.19,24.58],[-183.3,24.39],[-183.4,24.21],[-183.49,24.02],[-183.56,23.82],[-183.63,23.62],[-183.68,23.41],[-183.73,23.21],[-183.76,23],[-183.78,22.78],[-183.79,22.57],[-183.78,22.36],[-183.77,22.15],[-183.74,21.94],[-183.71,21.73],[-183.66,21.52],[-183.6,21.31],[-183.53,21.11],[-183.46,20.92],[-183.38,20.73],[-183.29,20.54],[-183.21,20.36],[-183.12,20.18],[-183.03,20.01],[-182.94,19.84],[-182.86,19.68],[-182.78,19.52],[-182.7,19.36],[-182.63,19.2],[-182.57,19.05],[-182.51,18.9],[-182.45,18.75],[-182.4,18.6],[-182.35,18.45],[-182.31,18.3],[-182.27,18.15],[-182.22,17.99],[-182.18,17.84],[-182.14,17.69],[-182.09,17.54],[-182.04,17.39],[-181.98,17.24],[-181.92,17.09],[-181.85,16.94],[-181.78,16.8],[-181.7,16.66],[-181.61,16.53],[-181.51,16.4],[-181.41,16.27],[-181.3,16.15],[-181.19,16.03],[-181.08,15.92],[-180.96,15.82],[-180.83,15.71],[-180.71,15.62],[-180.58,15.52],[-180.45,15.43],[-180.32,15.34],[-180.19,15.26],[-180.05,15.17],[-179.92,15.09],[-179.79,15.01],[-179.65,14.93],[-179.52,14.85],[-179.39,14.76],[-179.26,14.68],[-179.13,14.59],[-178.99,14.5],[-178.86,14.41],[-178.73,14.32],[-178.59,14.22],[-178.46,14.12],[-178.32,14.02],[-178.17,13.92],[-178.03,13.82],[-177.88,13.71],[-177.73,13.61],[-177.57,13.52],[-177.41,13.42],[-177.24,13.33],[-177.07,13.25],[-176.9,13.17],[-176.72,13.1]],Xl=[[-126.24,92.48],[-126.1,92.6],[-125.98,92.71],[-125.89,92.8],[-125.83,92.88],[-125.78,92.93],[-125.74,92.99],[-125.7,93.05],[-125.66,93.11],[-125.62,93.16],[-125.58,93.22],[-125.55,93.28],[-125.52,93.35],[-125.5,93.41],[-125.47,93.48],[-125.45,93.55],[-125.43,93.62],[-125.4,93.69],[-125.38,93.75],[-125.37,93.82],[-125.35,93.89],[-125.34,93.97],[-125.34,94.03],[-125.33,94.1],[-125.33,94.17],[-125.33,94.24],[-125.33,94.32],[-125.34,94.39],[-125.34,94.46],[-125.35,94.53],[-125.36,94.6],[-125.38,94.67],[-125.39,94.74],[-125.42,94.81],[-125.44,94.88],[-125.46,94.94],[-125.49,95.01],[-125.51,95.07],[-125.54,95.14],[-125.57,95.2],[-125.61,95.26],[-125.64,95.32],[-125.68,95.38],[-125.72,95.44],[-125.76,95.49],[-125.81,95.55],[-125.86,95.6],[-125.91,95.66],[-125.97,95.72],[-126.04,95.78],[-126.11,95.84],[-126.18,95.89],[-126.25,95.94],[-126.31,95.98],[-126.39,96.02],[-126.46,96.06],[-126.54,96.1],[-126.62,96.14],[-126.7,96.17],[-126.78,96.2],[-126.87,96.23],[-126.95,96.25],[-127.04,96.27],[-127.12,96.29],[-127.2,96.3],[-127.29,96.31],[-127.37,96.31],[-127.45,96.31],[-127.54,96.31],[-127.63,96.31],[-127.72,96.3],[-127.8,96.29],[-127.89,96.28],[-127.98,96.26],[-128.06,96.24],[-128.15,96.22],[-128.23,96.19],[-128.31,96.17],[-128.39,96.13],[-128.47,96.09],[-128.54,96.05],[-128.62,96.01],[-128.69,95.96],[-128.76,95.91],[-128.83,95.86],[-128.9,95.81],[-128.96,95.75],[-129.03,95.69],[-129.09,95.63],[-129.14,95.57],[-129.21,95.47],[-129.28,95.35],[-129.36,95.21],[-129.45,95.03],[-129.52,94.85],[-129.57,94.66],[-129.61,94.45],[-129.64,94.25],[-129.65,94.07],[-129.67,93.93],[-129.68,93.83],[-129.68,93.76],[-129.79,93.69],[-130.01,93.61],[-130.32,93.53],[-130.75,93.43],[-131.07,93.37],[-131.31,93.33],[-131.45,93.31],[-131.49,93.31],[-131.54,93.32],[-131.58,93.33],[-131.62,93.34],[-131.67,93.34],[-131.71,93.35],[-131.75,93.37],[-131.79,93.38],[-131.84,93.39],[-131.88,93.4],[-131.92,93.41],[-131.96,93.42],[-132,93.43],[-132.04,93.45],[-132.08,93.46],[-132.12,93.48],[-132.16,93.5],[-132.2,93.52],[-132.24,93.54],[-132.28,93.56],[-132.32,93.57],[-132.36,93.59],[-132.4,93.61],[-132.43,93.64],[-132.47,93.66],[-132.5,93.69],[-132.54,93.71],[-132.57,93.74],[-132.61,93.77],[-132.64,93.8],[-132.68,93.82],[-132.71,93.85],[-132.74,93.88],[-132.77,93.91],[-132.8,93.94],[-132.83,93.97],[-132.87,94],[-132.89,94.03],[-132.92,94.06],[-132.95,94.09],[-132.97,94.13],[-133,94.17],[-133.04,94.21],[-133.09,94.25],[-133.14,94.29],[-133.21,94.31],[-133.29,94.31],[-133.38,94.29],[-133.5,94.24],[-133.59,94.19],[-133.68,94.13],[-133.75,94.08],[-133.82,94.01],[-133.88,93.95],[-133.93,93.89],[-133.99,93.82],[-134.03,93.75],[-134.08,93.68],[-134.13,93.61],[-134.18,93.53],[-134.22,93.46],[-134.26,93.38],[-134.31,93.3],[-134.34,93.22],[-134.38,93.14],[-134.41,93.06],[-134.44,92.98],[-134.46,92.89],[-134.48,92.81],[-134.5,92.72],[-134.52,92.64],[-134.53,92.55],[-134.55,92.47],[-134.56,92.38],[-134.57,92.3],[-134.57,92.21],[-134.58,92.12],[-134.58,92.03],[-134.57,91.95],[-134.57,91.86],[-134.56,91.78],[-134.55,91.69],[-134.54,91.61],[-134.52,91.52],[-134.5,91.44],[-134.48,91.35],[-134.45,91.27],[-134.43,91.18],[-134.4,91.1],[-134.37,91.01],[-134.34,90.93],[-134.3,90.85],[-134.27,90.78],[-134.23,90.7],[-134.19,90.63],[-134.14,90.56],[-134.1,90.5],[-134.05,90.43],[-134,90.37],[-133.96,90.31],[-133.91,90.24],[-133.85,90.18],[-133.8,90.12],[-133.74,90.07],[-133.69,90.01],[-133.63,89.96],[-133.57,89.91],[-133.51,89.86],[-133.44,89.82],[-133.38,89.77],[-133.31,89.73],[-133.24,89.69],[-133.17,89.64],[-133.1,89.6],[-133.03,89.57],[-132.96,89.53],[-132.88,89.5],[-132.81,89.48],[-132.73,89.45],[-132.66,89.42],[-132.59,89.4],[-132.51,89.37],[-132.44,89.35],[-132.36,89.33],[-132.29,89.32],[-132.21,89.3],[-132.13,89.29],[-132.05,89.28],[-131.97,89.28],[-131.89,89.27],[-131.81,89.27],[-131.73,89.27],[-131.65,89.28],[-131.57,89.28],[-131.49,89.29],[-131.41,89.3],[-131.33,89.31],[-131.22,89.31],[-131.09,89.3],[-130.92,89.28],[-130.73,89.25],[-130.56,89.21],[-130.42,89.16],[-130.31,89.09],[-130.22,89],[-130.14,88.91],[-130.08,88.8],[-130.03,88.69],[-129.99,88.55],[-129.95,88.41],[-129.9,88.24],[-129.85,88.06],[-129.78,87.87],[-129.71,87.7],[-129.63,87.56],[-129.54,87.45],[-129.45,87.38],[-129.35,87.32],[-129.25,87.29],[-129.15,87.28],[-129.04,87.28],[-128.92,87.31],[-128.77,87.34],[-128.6,87.39],[-128.4,87.45],[-128.19,87.49],[-127.98,87.52],[-127.74,87.52],[-127.5,87.51],[-127.16,87.49],[-126.75,87.46],[-126.24,87.43],[-125.64,87.38],[-125.17,87.35],[-124.83,87.34],[-124.62,87.33],[-124.53,87.34],[-124.44,87.35],[-124.36,87.36],[-124.27,87.38],[-124.18,87.4],[-124.09,87.42],[-124.01,87.45],[-123.92,87.48],[-123.84,87.52],[-123.75,87.56],[-123.67,87.6],[-123.59,87.64],[-123.52,87.69],[-123.44,87.74],[-123.37,87.79],[-123.3,87.85],[-123.23,87.9],[-123.17,87.96],[-123.1,88.03],[-123.04,88.09],[-122.98,88.16],[-122.92,88.23],[-122.87,88.3],[-122.81,88.38],[-122.76,88.45],[-122.72,88.53],[-122.68,88.61],[-122.64,88.69],[-122.61,88.78],[-122.58,88.86],[-122.55,88.95],[-122.52,89.04],[-122.5,89.13],[-122.48,89.22],[-122.46,89.31],[-122.45,89.4],[-122.44,89.49],[-122.44,89.57],[-122.43,89.66],[-122.43,89.75],[-122.44,89.84],[-122.46,89.96],[-122.51,90.1],[-122.59,90.28],[-122.69,90.49],[-122.79,90.67],[-122.91,90.84],[-123.02,90.98],[-123.14,91.1],[-123.24,91.2],[-123.32,91.27],[-123.38,91.32],[-123.42,91.34],[-123.46,91.37],[-123.5,91.39],[-123.54,91.41],[-123.59,91.44],[-123.63,91.46],[-123.67,91.48],[-123.71,91.5],[-123.76,91.51],[-123.8,91.53],[-123.84,91.55],[-123.89,91.56],[-123.93,91.58],[-123.98,91.59],[-124.02,91.6],[-124.07,91.61],[-124.12,91.62],[-124.17,91.63],[-124.21,91.64],[-124.26,91.64],[-124.31,91.65],[-124.36,91.65],[-124.4,91.65],[-124.45,91.65],[-124.49,91.66],[-124.54,91.66],[-124.58,91.66],[-124.63,91.66],[-124.68,91.65],[-124.73,91.65],[-124.77,91.65],[-124.82,91.64],[-124.87,91.64],[-124.92,91.63],[-124.96,91.62],[-125.01,91.61],[-125.05,91.6],[-125.1,91.59],[-125.14,91.57],[-125.18,91.55],[-125.23,91.54],[-125.29,91.51],[-125.37,91.46],[-125.47,91.41],[-125.58,91.34],[-125.72,91.36],[-125.86,91.45],[-126.02,91.63],[-126.19,91.9],[-126.29,92.12],[-126.3,92.32]],Cc=[[-128.57,85.48],[-128.4,85.47],[-128.23,85.47],[-128.06,85.47],[-127.89,85.47],[-127.72,85.47],[-127.55,85.47],[-127.37,85.47],[-127.19,85.46],[-127.01,85.46],[-126.83,85.45],[-126.64,85.44],[-126.45,85.43],[-126.26,85.42],[-126.06,85.41],[-125.86,85.39],[-125.65,85.38],[-125.44,85.38],[-125.22,85.38],[-125,85.38],[-124.78,85.39],[-124.56,85.41],[-124.34,85.44],[-124.12,85.48],[-123.9,85.52],[-123.69,85.58],[-123.47,85.66],[-123.27,85.74],[-123.06,85.83],[-122.86,85.94],[-122.67,86.05],[-122.49,86.18],[-122.31,86.31],[-122.14,86.46],[-121.97,86.61],[-121.82,86.77],[-121.67,86.94],[-121.54,87.12],[-121.41,87.3],[-121.3,87.49],[-121.19,87.69],[-121.09,87.89],[-121.01,88.1],[-120.94,88.31],[-120.88,88.53],[-120.83,88.75],[-120.8,88.97],[-120.78,89.19],[-120.77,89.42],[-120.78,89.64],[-120.8,89.87],[-120.83,90.1],[-120.88,90.32],[-120.95,90.54],[-121.03,90.76],[-121.12,90.97],[-121.22,91.18],[-121.33,91.38],[-121.46,91.58],[-121.59,91.77],[-121.73,91.95],[-121.87,92.13],[-122.02,92.3],[-122.17,92.46],[-122.31,92.61],[-122.45,92.76],[-122.59,92.9],[-122.71,93.04],[-122.82,93.17],[-122.92,93.31],[-123.01,93.44],[-123.1,93.57],[-123.17,93.71],[-123.24,93.84],[-123.29,93.98],[-123.35,94.12],[-123.4,94.26],[-123.44,94.4],[-123.49,94.54],[-123.53,94.69],[-123.57,94.84],[-123.62,94.99],[-123.67,95.14],[-123.72,95.29],[-123.78,95.44],[-123.84,95.58],[-123.91,95.73],[-123.98,95.87],[-124.06,96.01],[-124.15,96.15],[-124.24,96.28],[-124.34,96.41],[-124.45,96.54],[-124.56,96.66],[-124.67,96.77],[-124.79,96.88],[-124.92,96.99],[-125.04,97.09],[-125.18,97.18],[-125.31,97.27],[-125.45,97.35],[-125.6,97.43],[-125.75,97.5],[-125.89,97.57],[-126.05,97.62],[-126.2,97.68],[-126.36,97.72],[-126.52,97.76],[-126.67,97.79],[-126.83,97.82],[-127,97.84],[-127.16,97.85],[-127.32,97.85],[-127.48,97.85],[-127.64,97.84],[-127.8,97.82],[-127.96,97.8],[-128.11,97.77],[-128.27,97.73],[-128.42,97.69],[-128.57,97.63],[-128.72,97.58],[-128.86,97.51],[-129,97.45],[-129.14,97.37],[-129.27,97.29],[-129.4,97.2],[-129.53,97.11],[-129.65,97.02],[-129.76,96.92],[-129.87,96.82],[-129.98,96.71],[-130.08,96.6],[-130.18,96.5],[-130.28,96.39],[-130.37,96.29],[-130.46,96.18],[-130.54,96.09],[-130.63,95.99],[-130.72,95.9],[-130.8,95.82],[-130.89,95.74],[-130.98,95.67],[-131.08,95.6],[-131.18,95.54],[-131.28,95.48],[-131.39,95.44],[-131.51,95.4],[-131.65,95.37],[-131.79,95.35],[-131.96,95.34],[-132.14,95.34],[-132.35,95.36],[-132.58,95.38],[-132.83,95.4],[-133.07,95.41],[-133.31,95.4],[-133.54,95.37],[-133.76,95.32],[-133.96,95.25],[-134.15,95.17],[-134.33,95.08],[-134.5,94.97],[-134.66,94.85],[-134.81,94.73],[-134.95,94.59],[-135.08,94.45],[-135.2,94.3],[-135.31,94.14],[-135.42,93.98],[-135.52,93.81],[-135.61,93.64],[-135.69,93.47],[-135.76,93.28],[-135.82,93.1],[-135.88,92.91],[-135.92,92.73],[-135.96,92.53],[-135.99,92.34],[-136,92.15],[-136.01,91.95],[-136.01,91.76],[-136,91.56],[-135.98,91.37],[-135.96,91.18],[-135.92,90.99],[-135.87,90.8],[-135.82,90.61],[-135.76,90.43],[-135.68,90.25],[-135.61,90.07],[-135.52,89.89],[-135.43,89.73],[-135.32,89.56],[-135.22,89.4],[-135.1,89.25],[-134.98,89.1],[-134.85,88.96],[-134.71,88.82],[-134.57,88.69],[-134.43,88.57],[-134.28,88.45],[-134.13,88.35],[-133.97,88.24],[-133.81,88.15],[-133.65,88.06],[-133.48,87.97],[-133.32,87.9],[-133.16,87.82],[-133,87.75],[-132.84,87.68],[-132.69,87.62],[-132.54,87.55],[-132.39,87.48],[-132.25,87.41],[-132.11,87.34],[-131.98,87.26],[-131.85,87.18],[-131.73,87.09],[-131.61,87],[-131.49,86.9],[-131.37,86.8],[-131.25,86.7],[-131.13,86.59],[-131.01,86.48],[-130.88,86.37],[-130.76,86.26],[-130.62,86.16],[-130.49,86.06],[-130.35,85.96],[-130.2,85.88],[-130.05,85.8],[-129.9,85.73],[-129.74,85.67],[-129.58,85.62],[-129.41,85.57],[-129.25,85.54],[-129.08,85.51],[-128.91,85.5],[-128.74,85.48]],Zl=$l;function lr(e){const[o,t,s,n]=Gc(e);return(a,c,h=0)=>{if(a<o-h||a>s+h||c<t-h||c>n+h)return!1;if(We(a,c,e))return!0;if(h>0){for(let f=0,d=e.length-1;f<e.length;d=f++)if(Dc(a,c,...e[d],...e[f])<h)return!0}return!1}}function ni(e){const o=e.water,t=Kn.area(o.map(([n,a])=>new Re(n,a)));if(!Number.isFinite(t)||!t||o.some(([n,a],c)=>{const[h,f]=o[(c+1)%o.length],[d,p]=o[(c+2)%o.length];return h===n&&f===a||d===n&&p===a}))throw Error("Invalid water outline: "+e.id);const s=t<0?[...o].reverse():o;return{...e,water:s,wet:lr(s),apron:lr(e.deck)}}const za=ni({id:"north",centre:[-176.66,20.09],water:Zl,deck:Yl,depths:[1.78,.9],ladders:[[[-178.11,23.3],[-177.61,23.28],[-177.88,22.37]],[[-172.45,17.46],[-172,17.43],[-172.72,16.35]]],steps:{start:[-179.26,17.59],forward:[.44,.898]},rings:[[-181.36,16],[-170.94,16.86],[-178.35,24.68]]}),ka=ni({id:"middle",centre:[-128.57,91.95],water:Xl,deck:Cc,depths:[1.78,.9],ladders:[[[-134.86,92.71],[-134.94,92.21],[-134.17,92.55]]],steps:{start:[-125.17,87.38],forward:[.25,.968],bend:[-124.56,89.45]},showers:[[-121.7,90.21],[-121.7,90.59]],drains:[[-136.5,93]],covers:[[-135.1,93.7]],rings:[[-121.37,89.15],[-135.77,95.35]]}),Kl=za.wet,Jl=ka.wet;function dc(e,o){return za.apron(e,o)||ka.apron(e,o)}function ai(e){function o(s,n){e.beginPath();for(const[a,c]of s)e.lineTo(a,c);e.closePath(),e.fillStyle=n,e.fill()}function t(s,n){e.strokeStyle=n,e.lineWidth=s,e.stroke()}return{draw:o,edge:t}}function Ql(e,{deck:o,water:t}){e.save();const{draw:s,edge:n}=ai(e);s(o,"#00ff00"),n(.08,"rgba(0,255,115,0.29)"),s(t,"#ffff00"),n(.055,"#00ff00"),e.globalCompositeOperation="lighter";for(let a=0;a<8;a++)n(.72+a*.03,"#00000e");e.restore()}let Ba;const ci=`
uniform sampler2D uPoolPlan;
vec3 readPool(vec2 p, bool middle) {
  vec2 local = (p - (middle ? vec2(-141.0,80.0) : vec2(-189.0,8.0))) / 24.0;
  if (max(abs(local.x-0.5),abs(local.y-0.5)) >= 0.5) return vec3(0.0);
  return texture2D(uPoolPlan,vec2(local.x*0.5+(middle ? 0.5 : 0.0),local.y)).rgb;
}
`;function ri(){if(Ba)return Ba;const e=document.createElement("canvas");e.width=2048,e.height=1024;const o=e.getContext("2d");o.fillStyle="black",o.fillRect(0,0,2048,1024);const t=1024/24,{draw:s,edge:n}=ai(o);for(const[c,h,f,d]of[[0,-189,8,za],[1024,-141,80,ka]]){if(o.save(),o.beginPath(),o.rect(c,0,1024,1024),o.clip(),o.setTransform(t,0,0,t,c-h*t,-f*t),o.lineJoin="round",!c){const p=Vc.surfaces.find(g=>g.id==="north-pool-lawn");s(p.outline,"#004000");for(const g of Vc.surfaces)if(g.finish==="crazy-paving"&&g.id!=="north-pool-patio-front-paving"){g.outline&&s(g.outline,"#400000");for(const u of g.lines??[]){o.beginPath();for(const[r,l]of u)o.lineTo(r,l);n(g.width,"#400000")}}}Ql(o,d),o.restore()}const a=new I1(e);return a.flipY=!1,a.generateMipmaps=!1,a.minFilter=y1,Ba=a,a}const[Va,hr]=to.gateway.points,h1=Jt(to.lane.from,[to.lane.to[0]-to.lane.from[0],to.lane.to[1]-to.lane.from[1]]),x1=Jt(Va,[hr[0]-Va[0],hr[1]-Va[1]]),ii=-Pt(x1,h1.ox,h1.oz)[1]/(x1.cx*h1.ax+x1.cz*h1.az),Ne=Jt(c0(h1,ii,0),[x1.cx,x1.cz]),Ht=Jt(co.foot,[co.toward[0]-co.foot[0],co.toward[1]-co.foot[1]]),Qt=.6,ao=co.end,fo=co.risers,{foot:Ua,toward:fr}=fs.steps,D1=Jt(Ua,[fr[0]-Ua[0],fr[1]-Ua[1]]),Fe=Jt(mn.axis.origin,mn.axis.along),ia={id:"elena-south",name:"Calle Elena (south)",pts:Lr.find(e=>e.id==="elena-south").points,hw:.75,front:1.37,walk:[0,99],kind:1},Ro=Jt(ce.foot,[ce.toward[0]-ce.foot[0],ce.toward[1]-ce.foot[1]]),li=Ol(D1,Ro),Lc=15.8,On=[-154.45,99.4],la=c0(Ro,Lc,0),Te=Jt(On,[la[0]-On[0],la[1]-On[1]]),Mo=Math.hypot(la[0]-On[0],la[1]-On[1]),hi={id:"eva-west",name:"Calle Eva",pts:[ia.pts[ia.pts.length-1],ce.foot,c0(Ro,3.45,0)],hw:1,front:1.8,walk:[0,99],kind:1},fi={id:"miguel-inner",name:"Calle Miguel inner walk",pts:[[-168.53,75.51],[-163.6,83.7],On],hw:.85,front:2.3,walk:[0,99],kind:2},jo=[{id:"pool-link",name:"North pool path",pts:[[-168.6,19.7],[-164.75,18.93]],hw:.8,front:2.2,walk:[0,99],kind:1},{id:"elena-north",name:"Calle Elena",pts:[to.lane.from,to.lane.to],hw:.75,front:2,walk:[0,99],kind:1},{id:"cervantes",name:"Calle Miguel de Cervantes",pts:[[-133,45.55],[-142.06,50.89],[-154.127,58.085],[-158.44,60.66],[-162.75,63.22],[-186.03,77.1],[-192,80.7]],hw:.75,front:1.9,walk:[7.5,54.5],kind:1},ia,fi,hi],St=Jt(Qe.frame.origin,Qe.frame.along),Do=Qe.frame.length,Ct=Qe.frame.halfWidth,yt=Qe.level.rise,zs=yt+2.65,os=.087,P1=.94,gn=.94,Xn=Qe.doors.map(e=>{const o=Math.max(e.along,Qe.level.rampLength+gn+.26+e.width/2),t=e.width/2+.26+gn/2;return{...e,along:o,bays:[o-t,o+t]}});function uc(e,o,t=0){return Math.abs(o)<=Ct+P1-t&&Xn.some(s=>s.side*o>0&&s.bays.some(n=>Math.abs(n-e)<gn/2-t))}const W1=n1.points.map(([e,o])=>Pt(St,e,o)),Ee={a0:Do,a1:(W1[0][0]+W1[1][0])/2,hw:Math.abs(W1[0][1]-W1[1][1])/2},t5={a0:-1.6},Oe={a0:Ee.a1,a1:Ee.a1+5,hw:1.7,path:.95},Le=Jt([-170.75,68.45],[.3,.954]),Lo=1.15,So=7.4,ge=1.45,$o=Qt+2.85,pc=[-176.66,20.09],mc=[-128.57,91.95],e5=-.16,Zt={x0:-185,x1:-168.3,z0:10.6,z1:29.4},ho=[{id:"walk-apron",f:St,a0:t5.a0,a1:.02,c0:-Ct,c1:Ct,kind:1,y:0},{id:"walkway",f:St,a0:0,a1:Do,c0:-Ct,c1:Ct,kind:2,y:yt},{id:"walk-court",f:St,a0:Ee.a0,a1:Ee.a1,c0:-Ee.hw,c1:Ee.hw,kind:2,y:yt},{id:"miguel",f:Le,a0:0,a1:So,c0:-ge,c1:ge,kind:2,y:Qt},{id:"junction",f:Jt([-145.08,52.69],[.5034,.864]),a0:-1.6,a1:1.6,c0:-1.6,c1:1.6,kind:1,y:0},{id:"walk-garden",f:St,a0:Oe.a0,a1:Oe.a1-.5,c0:-.95,c1:Oe.path,kind:1,y:yt},{id:"miguel-return",f:Te,a0:-.25,a1:Mo,c0:-1.27,c1:1.27,kind:2,y:Qt}];function o5(e,o){if(e<0)return 0;const{rampAcross:t,rampLength:s,risers:n}=Qe.level;return o>t[0]?Math.min(1,e/s)*yt:yt*n.filter(a=>e>=a).length/n.length}function s5(e,o){return e<0?0:e>=ce.end?.5+(Qt-.5)*Math.min(1,(e-ce.end)/(Lc-ce.end)):o>=ce.across[0]&&o<=ce.across[1]?.5*ce.risers.filter(t=>e>=t).length/ce.risers.length:.5*e/ce.end}function di(e,o){const t=O2(e,o);if(t!==void 0)return t;const s=E2(e,o);if(s!==void 0)return s;const n=K2(e,o);if(n!==void 0)return n;const a=Ul(e,o);if(a!==void 0)return a;const[c,h]=Pt(St,e,o);if(c>=0&&c<=Do&&Math.abs(h)<=Ct)return o5(c,h);if(uc(c,h))return yt+os;if(c>Do&&c<=Ee.a1&&Math.abs(h)<=Ee.hw||c>Ee.a1&&c<=Oe.a1+.3&&Math.abs(h)<=Oe.hw+.3)return yt;const[f,d]=Pt(D1,e,o);if(f>=0&&f<=fs.steps.end&&Math.abs(d)<=fs.steps.width/2)return ys*fs.steps.risers.filter(m=>f>=m).length/fs.steps.count;const p=li.height(e,o);if(p!==void 0)return p;const[g,u]=Pt(Ht,e,o);if(g>0&&Math.abs(u)<2.2)return g>=ao?Qt:u>=co.across[0]?Qt*fo.filter(m=>g>=m).length/fo.length:Qt*g/ao;const[r,l]=Pt(Ro,e,o);if(r>=0&&r<Lc+1.1&&Math.abs(l)<1.1)return s5(r,l);const[i,v]=Pt(Te,e,o);if(i>-.5&&i<=Mo&&Math.abs(v)<1.4)return Qt;const[x,w]=Pt(Le,e,o);return x>-1&&x<So+1&&Math.abs(w)<2||Us(fi,e,o).d<2?Qt:0}function Us(e,o,t){let s={d:1/0,s:0,side:0},n=0;for(let a=0;a+1<e.pts.length;a++){const c=e.pts[a],h=e.pts[a+1],f=h[0]-c[0],d=h[1]-c[1],p=Math.hypot(f,d);let g=((o-c[0])*f+(t-c[1])*d)/(p*p);g=Math.max(0,Math.min(1,g));const u=c[0]+f*g,r=c[1]+d*g,l=Math.hypot(o-u,t-r);l<s.d&&(s={d:l,s:n+g*p,side:Math.sign(f*(t-c[1])-d*(o-c[0]))}),n+=p}return s}function xo(e,o,t,s=0){const[n,a]=Pt(e.f,o,t);return n>=e.a0-s&&n<=e.a1+s&&a>=e.c0-s&&a<=e.c1+s}function ye(e,o,t,s,n){return[c0(e,o,s),c0(e,t,s),c0(e,t,n),c0(e,o,n)]}function n5(e,o){const t=[];for(let s=0;s+1<e.pts.length;s++){const n=e.pts[s],a=e.pts[s+1],c=a[0]-n[0],h=a[1]-n[1],f=Math.hypot(c,h),d=c/f,p=h/f,g=-p*o,u=d*o,r=.02;if(t.push([[n[0]-d*r+g,n[1]-p*r+u],[a[0]+d*r+g,a[1]+p*r+u],[a[0]+d*r-g,a[1]+p*r-u],[n[0]-d*r-g,n[1]-p*r-u]]),s>0){const l=[];for(let i=0;i<16;i++){const v=i/16*Math.PI*2;l.push([n[0]+Math.cos(v)*o,n[1]+Math.sin(v)*o])}t.push(l)}}return t}function ro(e,o,t,s){const n=o.map(([a,c,h])=>[a,s??c-t,h]);if(n.some((a,c)=>!(a[1]<o[c][1])))throw Error("Slab needs positive thickness");e.quad(...o),e.quad(n[3],n[2],n[1],n[0]);for(let a=0;a<4;a++){const c=(a+1)%4;e.quad(n[a],n[c],o[c],o[a])}}function Zn(e,o){if(o.length<2)throw Error("Sweep needs at least two sections");const t=o.length-1;for(let g=1;g<=t;g++){const u=o[g-1],r=o[g];for(let l=0;l<4;l++){const i=(l+1)%4;e.quad(u[l],u[i],r[i],r[l])}}const[s,n,a,c]=o[0];e.quad(c,a,n,s);const[h,f,d,p]=o[t];e.quad(h,f,d,p)}function wn(e,o){Zn(e,o.map(({left:t,right:s,base:n,top:a})=>{if(!(a>n)||t[0]===s[0]&&t[1]===s[1])throw Error("Wall needs positive height and width");return[[t[0],n,t[1]],[t[0],a,t[1]],[s[0],a,s[1]],[s[0],n,s[1]]]}))}function vc(e,o,t,s,n,a=[]){if(!(s>t))throw Error("Wall needs positive thickness");const c=[n,...a].map((g,u)=>{const r=g[0],l=g.at(-1);l&&r[0]===l[0]&&r[1]===l[1]&&(g=g.slice(0,-1));const i=uo(g);if(!i)throw Error("Empty wall contour");return i>0==(u===0)?g:[...g].reverse()}),h=([g,u],r)=>{const[l,i]=c0(o,g,r);return[l,u,i]},f=c.map(g=>g.map(([u,r])=>new Re(u,r))),d=Kn.triangulateShape(f[0],f.slice(1)),p=c.flat();for(const g of[-1,1]){const u=e.vertexCount,r=[o.cx*g,0,o.cz*g];for(const l of p)e.vertex(h(l,g<0?t:s),r,...l);for(const[l,i,v]of d)g>0?e.tri(u+l,u+i,u+v):e.tri(u+l,u+v,u+i)}for(const g of c)g.forEach((u,r)=>{const l=g[(r+1)%g.length];e.quad(h(u,t),h(l,t),h(l,s),h(u,s))})}const a5=()=>Et({key:"eva-mat",surface:`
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
}`}),c5=()=>Et({key:"eva-cover",surface:`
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
}`});function ui(e,o,t){const s=gt(2708),n=e(Et({key:"eva-leaf",params:{side:Vo},translucency:!0,surface:`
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
}`})),a=e(o.bark),c=new a0(0,1,0),h=S=>S.toArray();function f(S,P,A,G=A*.65){G=Math.max(G,.0035);const q=P.clone().sub(S).normalize(),I=q.clone().cross(Math.abs(q.y)>.96?new a0(1,0,0):c).normalize(),T=q.clone().cross(I),E=A>.036?8:3;let R=S.clone().addScaledVector(I,A),W=P.clone().addScaledVector(I,G);for(let D=1;D<=E;D++){const _=Math.PI*2*D/E,L=I.clone().multiplyScalar(Math.cos(_)).addScaledVector(T,Math.sin(_)),C=S.clone().addScaledVector(L,A),N=P.clone().addScaledVector(L,G);a.quad(h(R),h(C),h(N),h(W)),A>.024&&(a.quad(h(S),h(C),h(C),h(R)),a.quad(h(P),h(W),h(W),h(N))),R=C,W=N}}function d(S,P,A,G,q,I=0,T=s,E=1){if(A<.001)return;const R=Math.cos(P),W=Math.sin(P),D=S.clone().add(new a0(R*A,G,W*A*E)),_=S.clone().lerp(D,.49);_.y+=A*.21,n.seed=I+T();for(const L of[-1,1]){const C=_.clone().add(new a0(W*q*L,-q*.38,-R*q*L*E)),N=S.clone().lerp(D,.81).add(new a0(W*q*L*.66,A*.08,-R*q*L*E*.66));n.quadUV(h(S),h(C),h(N),h(D),[.5,0],[.5+L*.5,.48],[.5+L*.33,.81],[.5,1])}}function p(S,P,A,G=0,q=1){const I=s()*6;for(let T=0;T<A;T++){const E=P*(.51+.6*s());d(S,I+T*2.4,E,E*(s()*1.9-.96),E*(G?.43:.24),G,s,q)}}function g(S,P,A,G,q=0){const I=a.idx.length,T=n.idx.length;for(let E=0;E<G*(.55+t*.45);E++){const R=E*2.4,W=A*Math.sqrt(s()),D=S.clone().add(new a0(Math.cos(R)*W,P*(.5+s()*.51),Math.sin(R)*W));f(S,D,.009,.003);for(let _=1;_<=3;_++)p(S.clone().lerp(D,_/3),.089+A*.13,6);q&&s()<.23&&p(D,.048,7,q)}S.x>Yn-A-.12&&S.x<As[1]+A+.12&&S.z>1&&(a.idx.length=I,n.idx.length=T)}for(const[S,P]of[[.17,5.8],[7.21,18.76],[20.66,24.06]]){for(let A=S;A<P;A+=.14)g(new a0(A,we(A)+.05,1.31),.35+s()*.059,.137,9);for(let A=S+.51;A<P;A+=1.26+s()*.75)g(new a0(A,we(A)+.05,2.1+s()*.49),.4+s()*.48,.31,18,1)}for(const[S,P]of[[16.42,20.64],[23.73,29.43],[32.12,34.13]])for(let A=S;A<P;A+=.26)g(new a0(A,S>32?.66:we(S)+.26,S>32?-2.067:-1.26),.46+s()*.36,.17,14,s()<.5?2:1);function u(S,P,A,G,q){const I=S.clone().add(new a0(Math.cos(P)*A,A*(.31+s()),Math.sin(P)*A));if(S.x<22?(G===3&&(I.y+=.76*A),I.z=Math.max(-1.24,Math.min(I.y<2.98?-.99:.72,I.z))):I.z=Math.max(-3.19,Math.min(-2.28,I.z)),q>.035){const T=S.clone().lerp(I,.43);T.y-=.09*A,T.x+=.11*A*Math.sin(P),f(S,T,q,q*.83),f(T,I,q*.83,q*.64)}else f(S,I,q,q*.64);if(G)for(let T=0;T<3;T++)u(I,P+T*2.1+s(),A*.66,G-1,q*.56);else{const T=S.x<22?.315:.263;for(let E=0;E<4;E++)p(S.clone().lerp(I,.25*(E+1)),T,9)}}const r=new a0(31.47,.82,-3.05),l=e(o.pot);for(let S=0;S<20;S++){const P=(A,G,q)=>[r.x+Math.cos(A*Math.PI/10)*G,q,r.z+Math.sin(A*Math.PI/10)*G];l.quad(P(S,.18,.82),P(S,.265,1.24),P(S+1,.265,1.24),P(S+1,.18,.82)),l.quad(P(S,.27,1.19),P(S,.27,1.26),P(S+1,.27,1.26),P(S+1,.27,1.19)),e(o.soil).quad(P(S,0,1.24),P(S+1,.27,1.24),P(S+1,.27,1.24),P(S,.27,1.24))}const i=new a0(31.31,2.14,-2.91);f(r,i,.042);for(let S=0;S<8;S++)u(i,S*2.4,.23+.03*S,1,.018);g(new a0(31.47,1.21,-3.05),.32,.21,14);const v=new a0(17.34,.87,-1.31),x=new a0(17.04,2.73,-1.03),w=new a0(17.37,1.63,-1.26),m=[[v,.135],[v.clone().lerp(w,.68),.111],[w,.11],[w.clone().lerp(x,.22),.099],[x,.078]];for(let S=0;S<12;S++){let P=function(A,G){const[q,I]=m[A],T=G*Math.PI/6;return h(q.clone().add(new a0(Math.cos(T)*I,0,Math.sin(T)*I)))};for(let A=1;A<m.length;A++)a.quad(P(A-1,S),P(A,S),P(A,S+1),P(A-1,S+1));a.quad(h(x),P(4,S+1),P(4,S+1),P(4,S))}for(const S of[-1,1]){const P=w.clone().lerp(x,S<0?.39:.68),A=P.clone().add(new a0(S*.24,.32,.055)),G=A.clone().add(new a0(S*.46,.43,.19));f(P,A,.069,.054),f(A,G,.057,.039),u(G,S<0?2.7:.31,.58,2,.039)}for(let S=0;S<12;S++)u(x,S*2.4,.32+s()*.2,2,.028);for(let S=0;S<6;S++)u(x,S*1.04,.73+s()*.36,3,.081);for(let S=0;S<5;S++){const P=new a0(8.97+s()*.77,.83,-2.98+s()*.5),A=P.clone().add(new a0(s()*.48-.24,1.1+s(),s()*.54-.27));f(P,A,.094,.063);for(let G=0;G<9;G++){const q=.5+S*.82+G*Math.PI+.24*s(),I=A.clone().add(new a0(Math.cos(q)*s()*.83,.32+s()*.76,Math.sin(q)*s()*.87));f(A,I,.03,.015);const T=.29+s()*.73,E=.53+s()*.91,R=.213+s()*.14;n.seed=.18+s()*.77;const W=Math.cos(q),D=Math.sin(q);for(const _ of[-1,1]){let L=I,C=I.clone().add(new a0(D*.005*_,0,-W*.005*_));for(let N=1;N<=9;N++){const H=N/9,V=R*Math.pow(Math.sin(Math.PI*H),.56),B=.24*Math.sin(H*Math.PI),O=I.clone().add(new a0(W*T*H,E*H+B,D*T*H)),J=O.clone().add(new a0(D*V*_,-V*(.35+.27*Math.sin(H*11+S)),-W*V*_)),h0=(N-1)/9;if(N===1||N===9||(G+3*S+N*2+_)%13!==0)n.quadUV(h(L),h(O),h(J),h(C),[.5,h0],[.5,H],[.5+.5*_,H],[.5+.5*_,h0]);else{const x0=C.clone().lerp(J,.8);n.quadUV(h(L),h(O),h(x0),h(C),[.5,h0],[.5,H],[.5+.5*_,H],[.5+.5*_,h0])}L=O,C=J}}}}const z=gt(2706);function M(S){let P=S;const A=3+Math.floor(z()*5);for(let G=0;G<A;G++){const q=P.clone().add(new a0(z()*.13-.065,-.108,-.027));f(P,q,.008,.006);for(let I=0;I<6;I++){const T=.086+z()*.105;d(q,I*2.4+G,T,T*(z()-.72),T*.32,0,z)}P=q}}function y(S,P,A,G,q=1){const I=(E,R,W,D=0)=>p(E,R,W,D,q),T=S.clone().lerp(P,.68);S.x>33&&T.set(34.25,2.98,-2.12),T.x-=.16,f(S,T,.032),f(T,P,.024);for(let E=0;E<6;E++){const R=.28+.12*E,W=S.clone().lerp(T,R),D=E%2?1:-1,_=W.clone().add(new a0((.09+s()*.21)*D,.21+s()*.19,(S.z>0?-.06:.06)*q));for(let L=1;L<=3;L++){const C=W.clone().lerp(_,L/4),N=C.clone().add(new a0(D*(.06+.17*s()),s()*.29-.095,(S.z>0?-1:1)*.085*q));f(C,N,.005,.002),I(N,.165,6),G&&E>2&&s()<.42&&I(N,.065,6,G)}f(W,_,.009),I(_,.177,9),I(W,.126,6)}for(const E of[-1,1]){let R=P;for(let W=1;W<=12;W++){const D=P.clone().addScaledVector(A,W*E/12);D.y+=.13*Math.sin(W*.75)+.16*Math.sin(W*.49+S.x)-.095*s(),f(R,D,.014),D.z>3&&D.x>7.45&&D.x<14.2&&W%2===0&&M(D);for(let _=0;_<6;_++){const L=D.clone().add(new a0(s()*.38-.19,s()*.66-.36,(s()*.36-.18)*q));f(D,L,.004),I(L,.194,8),I(D.clone().lerp(L,.49),.154,5),G&&s()<.71&&I(L,.099,9,G)}R=D}}}for(const[S,P,A]of[[3.56,3.36,1],[8.46,3.32,2],[12.35,3.32,1],[16.63,4.37,0],[22,4.33,1]])y(new a0(S,we(S),P),new a0(S,we(S)+2.06,P-.04),new a0(S===16.63?1.34:S===22?1.02:1.81,0,0),A);y(new a0(27.6,.94,.94),new a0(27.6,2.78,.935),new a0(.78,0,0),1,.165),y(new a0(28.87,.86,-1.22),new a0(28.68,3.68,-1.19),new a0(1.49,0,0),1),y(new a0(33.73,.66,-2.05),new a0(34.33,3.38,-.89),new a0(0,0,1.32),1),y(new a0(11.27,.77,-5.43),new a0(11.24,2.67,-4.58),new a0(0,0,1.68),1),y(new a0(24.05,.63,1.69),new a0(24.09,2.74,2.16),new a0(0,0,.94),1);for(let S=32.2;S<34.1;S+=.13){const P=new a0(S,.68,-2.03);for(let A=0;A<13;A++)d(P,A*2.4,.18+s()*.21,.08+s()*.36,.019)}for(let S=16.58;S<20.63;S+=.3){const P=new a0(S,we(16.3)+.295,-1.13);for(let A=0;A<9;A++)d(P,A*2.4,.088+s()*.15,.15+s()*.21,.012)}for(const S of[18.52,20.86]){const P=new a0(S,.65,4.1);f(P,P.clone().addScaledVector(c,2.54),.048);for(let A=0;A<10;A++)g(P.clone().addScaledVector(c,.236*A),.36,A>7?.12:.23,13)}const b=new a0(17.86,3.17,3.82);f(new a0(18,.65,3.82),b,.103,.082);for(let S=0;S<14;S++){const P=S*2.4,A=Math.cos(P),G=Math.sin(P);let q=b;for(let I=1;I<=17;I++){const T=I/17,E=b.clone().add(new a0(A*T*1.43,2.37*T-(1.1+S*.128)*T*T,G*T*1.43));f(q,E,.013*(1-T*.8));for(const R of[-1,1])d(E,P+R*1.24,.38*Math.sin(Math.PI*T)+.04,-.215*T,.032);q=E}}for(const S of[16.61,16.93,17.77,18.12,18.51,18.96,19.41,19.86,20.37])g(new a0(S,we(16.3)+.28,-1.25),.57+s()*.32,.146,18);for(const S of[5.81,7.19,18.76,20.64])for(let P=0;P<5;P++)g(new a0(S,we(S)+.05,1.47+P*.125),.25+s()*.13,.092,7)}const r5=`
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
`,[i5,C1]=Un,l5=`
  vec2 offsetMP=wp.xz-vec2(${vt(qs.ox)},${vt(qs.oz)});
  vec2 mp=vec2(dot(offsetMP,vec2(${vt(qs.ax)},${vt(qs.az)})),
               dot(offsetMP,vec2(${vt(qs.cx)},${vt(qs.cz)})));
  if (wp.y<.01 && abs(mp.y)<2.6) {
    if(mp.x>=${vt(jn.paving.along[0])} && mp.x<${vt(Un[0].a)} &&
       mp.y>=${vt(jn.paving.across[0])} && mp.y<=${vt(jn.paving.across[1])}){
      c=brokenStone(p,g_fw,rough,h);
      glaze=0.;
    }
    vec2 bounds=vec2(1.,-1.);
    ${Un.map(({a:e,b:o,l:t,r:s,t:n,s:a})=>`
    if(mp.x>=${vt(e)} && mp.x<${vt(o)}) bounds=mix(vec2(${vt(t)},${vt(n)}),vec2(${vt(s)},${vt(a)}),(mp.x-${vt(e)})/${vt(o-e)});`).join("")}
    bool apron=mp.x>=${vt(Fa.along[0])} && mp.x<${vt(Fa.along[1])} && mp.y<${vt(Fa.across[1])};
    if(mp.y>=bounds.x && (mp.y<=bounds.y || apron)){
      float pitch=${vt(hc.tilePitch)};
      // Cut the edge tile at the coping return. Bring the grid into
      // alignment over the next section without a jump mid-row.
      float right=bounds.y;
      if(mp.x>=${vt(C1.a)} && mp.x<${vt(C1.b)})
        right=mix(${vt(i5.s)},right,smoothstep(${vt(C1.a)},${vt(C1.b)},mp.x));
      vec2 tile=vec2((mp.y-bounds.x)*${vt(hc.columns)}*pitch/(right-bounds.x),mp.x-${vt(Un[0].a)});
      c=terracottaTile(tile,pitch,7.,rough,h)*vec3(1.,1.12,1.22);
      float edge=tileLattice(tile,vec2(pitch),0.).edge;
      float joint=1.-smoothstep(.008,.016+g_fw,edge);
      c=mix(c,vec3(.41,.37,.34)*(.85+.3*vnoise2(p*54.)),joint);
      glaze=0.;
    }
  }`,h5=new ko(St.ox,St.oz,St.ax,St.az),pi=`
vec2 wallUV(vec3 wp, vec3 wn){ return abs(wn.y) > 0.7 ? wp.xz : vec2(dot(wp.xz, normalize(vec2(-wn.z, wn.x) + 1e-5)), wp.y); }
`;function dr(e=new Gt(1,1,1),o="stucco"){return Et({key:o,uniforms:{uTint:{value:e},uWalkF:{value:h5}},surface:pi+`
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
}`})}const mi=`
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
`;function f5(){const{risers:e,stepAcross:o}=Qe.level;return Et({key:"painted",surface:pi+mi+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  float facePixel = max(length(dFdx(wp)),length(dFdy(wp)));
  vec2 uphill = vec2(${vt(Ht.ax)},${vt(Ht.az)});
  if (wp.y >= 0. && wp.y < .601 && dot(wn.xz,uphill) < -.999) {
    vec2 delta = wp.xz-vec2(${vt(Ht.ox)},${vt(Ht.oz)});
    float crossStep = dot(delta,vec2(-uphill.y,uphill.x));
    float course = floor(wp.y*5.);
    float station = course < .5 ? ${vt(fo[0])} : (course < 1.5 ? ${vt(fo[1])} : ${vt(fo[2])});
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
  vec2 axis = vec2(${vt(St.ax)},${vt(St.az)});
  vec2 rel = wp.xz - vec2(${vt(St.ox)},${vt(St.oz)});
  float along = dot(rel,axis);
  float across = dot(rel,vec2(-axis.y,axis.x));
  float pitch = ${vt(e[1]-e[0])};
  float rise = ${vt(yt/e.length)};
  float indexStep = floor((along - ${vt(e[0])}) / pitch + .5);
  float lip = along - (${vt(e[0])} + indexStep * pitch);
  float drop = (indexStep + 1.) * rise + .004 - wp.y;
  float detail = 1. - smoothstep(.005,.018,pfwidth(q));
  if (indexStep >= 0. && indexStep < ${vt(e.length)}
      && across > ${vt(o[0])} && across < ${vt(o[1])}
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
}`})}const vi=`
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
`;function d5(e){return Et({key:"ground",physical:!0,uniforms:{...e,uPoolPlan:{value:ri()}},surface:vi+$r+Yr+`
uniform vec4 uLaneA[${Ge.segments}]; uniform vec4 uLaneB[${Ge.segments}];
uniform vec4 uGateway, uEva, uSouth, uElenaGrid, uCervantesRise, uMatAcross;
uniform vec4 uRectA[${Ge.rectangles}]; uniform vec4 uRectB[${Ge.rectangles}]; uniform vec4 uRectC[${Ge.rectangles}];
uniform vec4 uMatA[${Ge.mats}];
${ci}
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
  for (int i = 0; i < ${Ge.segments}; i++) {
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
  for (int i = 0; i < ${Ge.rectangles}; i++) {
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
      elenaHall = elena && distance(uRectA[i].xy,vec2(${vt(St.ox)},${vt(St.oz)})) < 0.01;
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
    kind=eva.x<${vt(ie.ramp.end)} && eva.y>=${vt(ie.ramp.stoneFrom)} ? 5.0 : 1.0;
  }
  // The limestone landing meets the ramp squarely at its foot.
  if(eva.x<0.0 && eva.x>-3.6 && abs(eva.y)<1.05 && kind==1.0) kind=5.0;
  if(upperEva) {
    grid=eva+vec2(0.0,${vt(ie.ramp.crossPhase)});
  }
  // W1: one grid over the old and new meshes. The transverse path
  // and the Miguel portal trim mark the two changes of paving.
  vec2 w1 = cervantesPosition(p);
  // The inlaid passage only starts past the aggregate strip at the
  // south edge. Keep the full northern margin continuous past the arch.
  bool inlaid=kind==2. && w1.y>${vt(yo.miguelInset)};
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
    float pitch = upperEva ? ${vt(ie.ramp.pitch)} : 0.42;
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
      bool ramp=w1.x<${vt(yo.slot)};
      if(ramp) c=mix(c,vec3(.74,.51,.36),.36+.21*vnoise2(p*4.));
      float jointStrength=mix(.42,1.,resolved(.024));
      c=mix(c,(ramp?vec3(.70,.64,.55):vec3(.48,.45,.405))*(.84+.32*scale),mortar*jointStrength);
      // Aggregate crosses the lane under the drain and separates the
      // two tile modules at the transverse path. No clipped half-joints.
      if(cervantesBreak(w1)) edgeD=0.;
    }
    float margin = west ? ${vt(yo.aggregate)} : 0.115;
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
  for (int i = 0; i < ${Ge.mats}; i++) {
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
  ${r5}
  ${l5}
  s.albedo = c;
  s.rough = clamp(rough, 0.05, 1.0);
  s.height = h;
  s.clear = glaze;
  s.ccRough = 0.14;
  return s;
}`})}function u5(e="terracotta"){return Et({key:e,surface:vi+`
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
}`})}function p5(){return Et({key:"rubber",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  vec2 f = fract(wp.xz / 0.03) - 0.5;
  float stud = smoothstep(0.32, 0.22, length(f));
  float dust = fbm2(wp.xz * 6.0);
  s.albedo = mix(vec3(0.5, 0.045, 0.03), vec3(0.45, 0.2, 0.15), (1.0 - stud) * dust * 0.35);
  s.rough = 0.8 - stud * 0.15;
  s.height = stud * 0.0025;
  return s;
}`})}function m5(){return Et({key:"roof",surface:`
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
}`})}function L1(e=new Gt(.28,.14,.07),o="timber"){return Et({key:o,physical:!0,uniforms:{uTone:{value:e}},surface:`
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
    float bottom = ${vt(yt+os)} + (-vPSeed > .85 ? .90 : .10);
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
}`})}function gc(e,o){return Et({key:o,uniforms:{uIron:{value:e}},surface:`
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
}`})}function v5(){return Et({key:"glass",physical:!0,surface:`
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
}`})}function g5(){const e=Et({key:"awning",surface:`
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
}`});return e.side=Vo,e}function Ha(e="leaves",o=.55){const t=Et({key:e,translucency:!0,uniforms:{uLeafRough:{value:o}},vertexBegin:`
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
}`});return t.side=Vo,t}function ha(e=new Gt(.2,.15,.11),o="bark"){return Et({key:o,uniforms:{uBark:{value:e}},surface:`
uniform vec3 uBark;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float n = fbm3(vec3(wp.x * 9.0, wp.y * 2.0, wp.z * 9.0));
  float f = vnoise(wp * 30.0);
  s.albedo = uBark * (0.65 + 0.6 * n);
  s.rough = 0.9;
  s.height = n * 0.006 + f * 0.0015;
  return s;
}`})}function w5(){return Et({key:"pot",surface:`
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
}`})}function fa(e=null,o=new Gt(.78,.78,.74),t="ceramic"){return Et({key:t,physical:!0,params:e?{map:e}:{},uniforms:{uCer:{value:o}},surface:`
uniform vec3 uCer;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = uCer * (0.95 + 0.08 * fbm3(wp * 5.0));
  s.rough = 0.3;
  s.clear = 0.9; s.ccRough = 0.08;
  return s;
}`})}function x5(){return Et({key:"coping",surface:`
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
}`})}function b5(){return Et({key:"brass",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  s.albedo = vec3(0.62,0.37,0.11);
  s.metal = 0.63;
  s.rough = 0.32 + 0.1 * vnoise(wp * 70.0);
  return s;
}`})}function y5(){return Et({key:"foliagecore",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  float clump = fbm3(wp * 6.0);
  float blade = vnoise(wp * vec3(38.0,65.0,38.0));
  float detail = smoothstep(0.32,0.76,0.65 * blade + 0.35 * clump);
  s.albedo = mix(vec3(0.009,0.024,0.005),vec3(0.074,0.18,0.029),detail);
  s.height = 0.009 * detail + 0.02 * clump;
  s.rough = 0.88;
  return s;
}`})}function M5(){return Et({key:"steel",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = vec3(0.56, 0.57, 0.58);
  s.metal = 1.0;
  s.rough = 0.28 + 0.1 * vnoise(wp * 40.0);
  return s;
}`})}function S5({centre:e,depths:o,steps:t}){return Et({key:"water",uniforms:{uBasin:{value:new ko(...e,...o)},uFlight:{value:t?new ko(...t.start,...t.forward):new ko},uBend:{value:new a0(...(t==null?void 0:t.bend)??[0,0],t!=null&&t.bend?2:t?1:0)}},physical:!0,surface:`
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
}`})}function z5(){return Et({key:"pooltile",physical:!0,surface:`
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
}`})}function ur(e=6){return Et({key:"lanternglass",uniforms:{uGlow:{value:e}},surface:`
uniform float uGlow;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = vec3(0.6, 0.5, 0.35);
  s.rough = 0.15;
  s.emissive = vec3(1.0, 0.62, 0.28) * uGlow * (0.94 + 0.06 * sin(uTime * 7.0 + wp.x * 3.0));
  return s;
}`})}function k5(){const e=Et({key:"lanternpane",transparent:!0,surface:`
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
}`});return e.transparent=!0,e.depthWrite=!1,e.side=Vo,e}function bn(e,o){return Et({key:o,uniforms:{uCloth:{value:e}},surface:`
uniform vec3 uCloth;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float weave = sin(uv.x * 900.0) * sin(uv.y * 900.0);
  s.albedo = uCloth * (0.9 + 0.1 * fbm3(wp * 4.0));
  s.rough = 0.9;
  s.height = weave * 0.0002;
  return s;
}`})}function P5(){return Et({key:"coir",surface:`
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
  vec2 rel = wp.xz - vec2(${vt(St.ox)},${vt(St.oz)});
  vec2 axis = vec2(${vt(St.ax)},${vt(St.az)});
  float across = dot(rel, vec2(-axis.y,axis.x));
  float mid = across > 0. ? ${vt(Xn.find(e=>e.side>0).bays[1])}
                          : ${vt(Xn.find(e=>e.side<0).bays[1])};
  vec2 matP = vec2(dot(rel,axis)-mid,abs(across)-${vt(Ct+.515)});
  float aa = max(pfwidth(matP),.001);
  if (wn.y > .9 && abs(wp.y - ${vt(yt+os+.019)}) < .002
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
}`})}function A5(){return Et({key:"soilmound",surface:`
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
}`})}function I5(e,o,t){const s=e.painted,n=e.ironBlack,a=e.timberDark;t(e.ironGreen,33.11,33.44,.203,.41,1.53,1.89),t(n,33.15,33.4,.193,.21,1.76,1.8),t(e.ironGreen,33.09,33.46,.182,.42,1.883,1.92),t(e.brass,33.24,33.29,.193,.21,1.615,1.65),Zn(o(s),Array.from({length:25},(p,g)=>{const u=-5.22+g*.052,r=2.98-.4*(u+4.6)**2;return[[11.72,2.69,u],[11.72,r,u],[11.36,r,u],[11.36,2.69,u]]}));for(let p=0;p<12;p++){const g=-5.074+p*.079;t(a,11.51,11.55,g,g+.075,.805,2.73)}t(e.brass,11.45,11.53,-4.4,-4.25,1.72,1.756);for(const p of[-5.66,-3.39]){t(s,11.65,11.78,p-.63,p+.63,4,5.92),t(a,11.63,11.66,p-.5,p+.5,4.1,5.72);for(let g=0;g<24;g++)t(a,11.592,11.633,p-.48,p+.48,4.11+g*.066,4.161+g*.066);t(s,11.55,11.79,p-.66,p+.66,5.73,5.85)}function c(p,g,u,r,l,i,v){const x=p-u/2,w=p+u/2,m=(y,b,S,P,A,G,q)=>t(y,b,S,g+(i>0?P:-A),g+(i>0?A:-P),r+G,r+q),z=v==="gate";z||m(e.glass,x,w,0,.035,0,l);for(const y of[x-.06,w])m(s,y,y+.06,-.012,z?.11:.122,-.04,l+.065);if(m(s,x-.09,w+.09,0,.11,l,l+.085),m(e.terracotta,x-.08,w+.08,0,.14,-.04,0),v==="grille"){for(let y=x;y<=w;y+=.106)m(n,y,y+.016,.118,.134,0,l);for(const y of[0,.19,l*.53,l-.18,l-.025])m(n,x,w,.104,.126,y,y+.024);for(const y of[x,w-.032])m(n,y,y+.032,.035,.14,0,l);m(a,p-.024,p+.024,.034,.06,0,l);return}const M=Math.ceil(u/.088);for(let y=0;y<M;y++){const b=x+y*u/M;m(y%5===1?e.timberBench:a,b,b+u/M-.003,.034,.063,.01,l)}for(const y of[x,p-.024,w-.048])m(a,y,y+.048,.06,.081,0,l);if(z){for(const y of[.01,l-.13])m(a,x,w,.064,.085,y,y+.112);m(e.brass,w-.14,w-.084,.064,.108,.89,1.04),m(e.steel,w-.22,w-.085,.106,.135,.96,.985)}else for(let y=.07;y<l-.06;y+=.06)m(a,x+.04,w-.04,.061,.09,y,y+.039)}c(12.43,-1.96,.89,.78,2.1,1,"gate"),c(6.5,3.58,.94,.77,1.92,-1,"gate"),c(19.7,4.54,1.54,.65,2,-1,"gate"),c(25.515,1.14,1,.57,2.1,-1,"gate"),c(29.245,1.92,1.05,.87,2.09,-1,"gate"),c(32.49,.61,.83,.57,2.1,-1,"gate");for(const[p,g,u]of[[14.91,-1.8,1.27],[18.42,-1.5,1.34],[25.37,-1.49,1.56],[28.18,-1.49,1.14],[33,-2.27,1.14]])c(p,g,u,1.58,1.55,1,"grille");for(const[p,g,u]of[[12.63,-1.8,1.07],[15,-1.8,1.26],[19.45,-1.5,.91],[24.9,-1.49,1.3],[28.14,-1.49,1.18],[31.35,-1.8,.97]])c(p,g,u,4.19,1.56,1,"shutter");for(const[p,g]of[[17,4.79],[21.8,4.79],[26,3.14],[30.7,.99]])c(p,g,1.38,4.05,1.63,-1,"shutter");for(const[p,g,u]of[[11.69,16.3,-1.8],[16.3,29.54,-1.49],[29.54,32,-1.8],[32,34.2,-2.27]])t(s,p,g,u-.22,u+.108,6.18,6.36),t(s,p,g,u-.16,u+.045,6.36,6.47);t(s,11.76,13.12,-1.82,-1.36,2.99,3.09);for(const p of[11.87,12.91])t(a,p,p+.078,-1.8,-1.38,2.89,2.99);t(e.awning,14.1,15.68,-1.81,-1.28,3.19,3.235),t(e.awning,14.1,15.68,-1.31,-1.28,3.06,3.2);for(const p of[29.55,31.97]){const g=p<31;t(s,g?p-.03:32,g?29.68:32.18,-1.9,-1.635,.32,1.15),t(s,g?p:32,g?29.68:p+.17,-1.86,-1.67,1.15,3.2),t(s,p-.03,p+.2,-1.9,-1.64,1.57,1.606)}Zn(o(s),Array.from({length:43},(p,g)=>{const u=Math.cos(Math.PI*(1-g/42)),r=30.845+1.155*u,l=3.12-.63*(1-Math.sqrt(1-u*u));return[[r,l,-2.08],[r,3.15,-2.08],[r,3.15,-1.765],[r,l,-1.765]]})),t(e.soil,27.25,27.94,.875,1.035,.82,.961),t(s,27.19,28,.832,.875,.42,.998);for(const p of[27.19,27.94])t(s,p,p+.06,.875,1.035,.42,.998);for(const[p,g]of[[24.24,25.01],[26.02,28.42],[29.84,32.04]])t(s,p,g,.947,1.08,.41,.91),t(s,p,g,.932,1.08,.91,.938);t(s,31.41,31.91,-3.501,-3.48,1.04,1.42),t(e.steel,31.45,31.87,-3.481,-3.474,1.08,1.385),t(n,31.95,32.02,-1.88,-1.21,2.95,3.006),t(n,31.85,32.09,-1.46,-1.2,2.86,2.95),t(e.lanternPane,31.88,32.06,-1.43,-1.22,2.59,2.86),t(n,31.855,32.08,-1.45,-1.19,2.54,2.59);for(const p of[31.86,32.056])for(const g of[-1.44,-1.226])t(n,p,p+.02,g,g+.02,2.58,2.89);const h=gc(new Gt(.19,.082,.054),"eva-oxide");h.name="oxidised-iron";const f=c5();f.name="cast-lid";const d=o(f);for(let p=0;p<48;p++){let g=function(l,i){const v=29.99+Math.cos(l)*.192;return[v,we(v)+i,-.63+Math.sin(l)*.192]};const u=p*Math.PI/24,r=(p+1)*Math.PI/24;for(const l of[1,-1]){const i=l>0?.004:-.01,v=[0,l,0],x=d.vertex([29.99,we(29.99)+i,-.63],v,0,0),w=m=>d.vertex(g(m,i),v,.192*Math.cos(m),.192*Math.sin(m));d.tri(x,w(l>0?r:u),w(l>0?u:r))}d.quad(g(u,-.01),g(u,.004),g(r,.004),g(r,-.01))}for(const[p,g,u]of[[0,9.79,-1.06],[0,Yn,1.06],[As[1],5.95,1.06],[7.05,18.9,1.06],[20.5,24.24,1.06]])for(let r=p;r<g;r+=.54){const l=Math.min(g,r+.54);t(s,r,l,u-.06,u+.06,.21,we(r)+.114),t(s,r,l,u-.049,u+.049,we(r)+.112,we(r)+.124)}for(const p of[.45,26.08]){const g=we(p);for(let u=0;u<57;u++)t(h,p-.055,p+.055,-1+u*.035,-.982+u*.035,g-.004,g+.007);for(const u of[p-.066,p+.055])t(h,u,u+.011,-1,1,g-.008,g+.008)}for(const[p,g,u]of[[2.6,-1.9,.63],[2.2,-2.7,.57],[31.92,.24,.29],[30.7,-.08,.26]]){const r=we(p)+(p<4?.075:.007);t(h,p-u/2,p+u/2,g-u*.42,g+u*.42,r-.03,r),t(h,p-u*.46,p+u*.46,g-u*.38,g+u*.38,r,r+.004);for(let l=-5;l<=5;l++){const i=p+l*u*.075;t(h,i-.004,i+.004,g-u*.34,g+u*.34,r+.004,r+.006)}}for(const[p,g]of[[9.77,-1.58],[2.2,-3.35],[1.8,-1.76]]){const u=we(p),r=p===1.8?2.83:.61;if(t(e.ironGreen,p-.065,p+.065,g-.065,g+.065,u,u+r),t(e.lanternPane,p-.11,p+.11,g-.11,g+.11,u+r-.16,u+r+.042),t(n,p-.133,p+.133,g-.133,g+.133,u+r+.04,u+r+.086),r>1){for(let l=0;l<9;l++){const i=.18-.017*l;t(n,p-i,p+i,g-i,g+i,u+r+.086+l*.02,u+r+.106+l*.02)}t(e.steel,p-.16,p+.16,g-.02,g+.086,u+2.28,u+2.39)}}}const gi=()=>Et({key:"eva-pressed-clay",surface:I2+`
PS pilotSurface(vec3 wp,vec2 uv,vec3 n){
  PS s=newPS();
  vec2 p=uv-vec2(${vt(ie.end)},0.);
  float fw=max(.0004,pfwidth(p));
  float face=floor(vPSeed+.5);
  bool porch=face==${vt(ie.face.porch)};
  bool tread=face==${vt(ie.face.tread)};
  float approach=smoothstep(${vt(ie.blendStart)},${vt(ie.end)},uv.x);
  float pitch=(porch||tread)?${vt(ie.porch.pitch)}:${vt(ie.clay.pitch)};
  if(!porch&&!tread) p=evaGrid(p,approach);
  Tile t=tileLattice(p,vec2(pitch),0.);
  float id=hash21(t.id);
  float fine=vnoise2(p*184.);
  float mottle=fbm2(p*4.2+id*12.);
  float joint=(porch||tread)?${vt(ie.porch.halfJoint)}:mix(${vt(ie.clay.halfJoint)},${vt(ie.ramp.halfJoint)},approach);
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
  }else if(!tread && abs(uv.y)>${vt(ie.clay.halfBand)} && (abs(uv.y)<=1. || (uv.x>=29.54 && uv.x<=30.82 && uv.y< -1.))){
    s.albedo=mix(mortar*(.64+.52*fine),s.albedo,approach);s.height=.002*fine;
  }
  s.ao=1.-.38*smoothstep(.84,1.,abs(uv.y))*(1.-step(1.001,abs(uv.y)));
  s.rough=.91-.24*clay+.09*mottle;
  return s;
}`}),wi=()=>Et({key:"eva-lime",surface:`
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
}`}),jc=()=>Et({key:"eva-earth",surface:`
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
}`});function T5(e,o=1,t=!0){const s=new vo;s.name="W2",s.position.set(Ue.ox,0,Ue.oz),s.rotation.y=Math.atan2(-Ue.az,Ue.ax);const n=gi(),a=wi(),c=jc(),h=new Map;function f(b){return h.has(b)||h.set(b,new jt),h.get(b)}function d(b,S,P,A,G,q,I){f(b).box(S,q,A,P,I,G)}function p(b,S,P,A,G,q=0,I=!1){const T=[S,...i1.filter(R=>R>S&&R<P),P];function E(R,W){return[R,we(R)+q,W+(I?Io(R):0)]}for(let R=1;R<T.length;R++){const W=T[R-1],D=T[R];f(b).quadUV(E(W,A),E(W,G),E(D,G),E(D,A),[W,A],[W,G],[D,G],[D,A])}}let g=0;for(const b of ie.drains)p(n,g,b-ie.drainHalfWidth,-1,1),p(e.ironBlack,b-ie.drainHalfWidth,b+ie.drainHalfWidth,-1,1),g=b+ie.drainHalfWidth;p(n,g,Ce,-1,1,0,!0);const u=b=>{const[S,P]=Pt(Ue,...c0(Ro,ie.ramp.end,-b));return[S,.5,P]};f(n).quadUV([Ce,we(Ce),Io(Ce)-1],[Ce,we(Ce),Io(Ce)+1],u(1.05),u(-1.05),[Ce,-1],[Ce,1],[Ce+ie.gate-ie.ramp.end,1.05],[Ce+ie.gate-ie.ramp.end,-1.05]),p(e.lawn,0,9.9,-6,-1,.07);for(const[b,S,P]of[[0,Yn,3.6],[As[1],5.95,3.6],[7.05,15.19,3.6],[15.19,18.9,4.63],[20.5,24.24,4.63]])p(c,b,S,1,P,.06);for(const[b,S,P]of[[5.95,7.05,3.6],[18.9,20.5,4.63]]){p(n,b,S,1,P);for(const A of[b-.11,S])d(a,A,A+.11,1.1,P,.25,we(A)+.115)}p(n,20.78,23.61,-1.5,-1),p(n,11.45,16.3,-1.82,-1),p(n,9.9,11.45,-5.15,-1),d(a,9.79,9.9,-6,-1,.26,we(9.9)+.12),p(c,9.9,11.45,-6,-5.15,.06),d(a,9.9,11.45,-5.25,-5.15,.26,.918),p(n,24.24,29.5,1,1.24),d(a,24.32,28.55,1.21,3.24,.3,.67);function r(b,S,P,A,G=2){d(a,b,S,P,A,0,we((b+S)/2)+G)}r(2.9,3.12,3.6,10.1);for(const b of[6.5,10.84,15.19])r(b,b+.19,3.71,10.4,1.86);r(2.9,6.025,3.49,3.71),r(6.975,15.19,3.49,3.71),r(15.19,15.41,3.6,4.72),r(15.19,18.9,4.51,4.73),r(20.5,24.25,4.51,4.73),d(e.timber,6.025,6.975,3.58,3.67,.73,2.69),d(e.timber,18.9,20.5,4.54,4.65,.6,2.68),r(11.66,11.86,-6.35,-1.801,5.7),r(11.45,11.69,-6.2,-5.075),r(11.45,11.69,-4.125,-1.78),d(e.timber,11.54,11.64,-5.075,-4.125,.8,2.75),r(11.69,11.92,-3.52,-1.8,5.68),r(12.94,16.3,-3.52,-1.8,5.68),d(e.timberDark,11.92,12.94,-3.52,-1.96,.72,2.91),d(a,11.92,12.94,-3.52,-1.8,2.91,6.45),d(e.terracotta,11.92,12.94,-2,-1.77,.56,.78),r(16.3,20.78,-3.51,-1.5,5.65),r(23.61,29.54,-3.51,-1.49,5.72),d(a,20.78,23.61,-3.52,-1.49,3.66,6.31);for(const[b,S]of[[16.3,20.78],[23.61,29.54]]){d(e.painted,b,S,-1.5,-1,0,we(b)+.29);const A=we(b)+.29;d(c,b+.066,S-.066,-1.5+.01,-1.078,A,A+.022),d(a,b,S,-1.078,-.992,A,A+.067);for(const G of[b,S-.066])d(a,G,G+.066,-1.5,-1.078,A,A+.067)}r(29.54,29.68,-3.51,-1.8,5.77),r(32,34.2,-3.51,-2.27,5.77),d(a,29.68,32,-3.51,-1.8,3.13,6.31);function l(b,S,P,A,G,q,I=ie.face.tread){const T=f(e.terracotta),E=[[b,q,P],[b,q,A],[S,q,A],[S,q,P]],R=E.map(([D,,_])=>[D,G,_]);T.quad(R[3],R[2],R[1],R[0]);for(let D=0;D<4;D++){const _=(D+1)%4;T.quad(R[D],R[_],E[_],E[D])}const W=f(n);W.seed=I,W.quadUV([b,q,P],[b,q,A],[S,q,A],[S,q,P],[b,P],[b,A],[S,A],[S,P]),W.seed=ie.face.lane}l(29.68,32,-3.51,-1.8,.3,.82,ie.face.porch),d(e.painted,29.68,30.82,-1.8,-1.25,.3,.68),d(e.painted,29.68,30.82,-1.8,-1.57,.68,.804),l(29.68,30.82,-1.57,-1.235,.68,.696),l(29.68,30.82,-1.8,-1.56,.804,.82);const i=(b,S)=>[b,we(b)+S,Io(b)-1],v=(b,S)=>[[30.82,S,-1.8],i(30.82,b),i(32,b),[32,S,-1.8]];ro(f(e.painted),v(0,.805),0,.32);const x=a5();x.name="porch-mat",ro(f(x),v(.015,.82),.015);for(const[b,S,P]of[[29.54,29.68,-1.81],[29.68,30.82,-1.25]]){const A=(q,I)=>[q,we(q),I],G=q=>Io(q)-1;f(n).quadUV(A(b,P),A(b,G(b)),A(S,G(S)),A(S,P),[b,P-Io(b)],[b,-1],[S,-1],[S,P-Io(S)])}function w(b,S,P,A,G,q){const I=(T,E)=>[T,we(T)+G,E];ro(f(q),[I(b,A),I(b,Io(b)-1-P),I(S,Io(S)-1-P),I(S,A)],0,.25)}const m=34.18,z=(b,S)=>[b,we(b)+.19,S];w(32.08,m-.08,0,-2.27,.17,a),ro(f(c),[z(32.08,-2.27),z(32.08,Io(32.08)-1.081),z(m-.08,Io(m-.08)-1.081),z(m-.08,-2.27)],.02);for(const b of[32,m-.08])w(b,b+.08,0,-2.27,.24,a);const M=(b,S)=>[b,we(b)+.24,Io(b)-1-S];ro(f(a),[M(32.08,.081),M(32.08,0),M(m-.08,0),M(m-.08,.081)],.07),w(m,Ce,0,-1.96,.17,a),r(34.18,Ce,-2.32,-1.91,2.27);const y=Ce-32.94;f(a).obox(32.94+y/2,.85,.985,-.1724,y*1.024,1,0,2.78),p(n,29.5,Ce,1,1.5,0,!0),r(24.24,25.01,1.04,1.23,2.08),r(26.02,28.65,1.04,1.23,2.08),r(24.24,24.44,1.23,3.43,2.08),r(24.24,28.65,3.14,3.43,5.68),d(e.timberDark,25.01,26.02,1.14,1.24,.5,2.68),Zn(f(e.painted),Array.from({length:31},(b,S)=>{const P=24.82+S*.047,A=2.91-.31*(P-25.5)**2;return[[P,2.66,.98],[P,A,.98],[P,A,1.32],[P,2.66,1.32]]}));for(const b of[24.9,26.02])d(a,b,b+.11,.986,1.31,.32,2.69);for(const[b,S]of[[24.24,24.9],[26.13,28.42]])d(a,b,S,1.006,1.262,2.61,2.716);d(a,24.207,24.47,1.262,3.19,2.61,2.716),r(29.84,32.04,.99,3.43,5.68),d(a,28.65,29.84,1.04,3.42,3.01,6.26),d(e.timberDark,28.65,29.84,1.92,3.42,.45,3.01),d(e.painted,28.65,29.84,.93,1.96,.45,.71),d(e.painted,28.65,29.84,1.22,1.96,.71,.87),d(a,28.42,28.65,1.04,3.43,.42,6.26),d(e.timberDark,32.04,32.94,.61,3.42,.45,2.7),d(a,32.04,32.94,.46,3.42,2.7,6.26),d(e.terracotta,32.04,32.94,.43,.66,.4,.57),d(a,31.91,32.04,.46,1.02,.31,6.26),d(a,32.94,33.05,.44,1.03,.31,6.26),l(28.65,29.84,.918,1.23,.71,.725),l(28.65,29.84,1.216,1.96,.87,.885),I5(e,f,d),t&&ui(f,e,o);for(const[b,S]of h){const P=new Yt(S.build(),b);P.name=b===n?"W2-clay":b===a?"W2-lime":b===c?"W2-earth":"W2-"+(Object.keys(e).find(A=>e[A]===b)??(b.name||"leaves")),P.castShadow=P.receiveShadow=!0,s.add(P)}return s}function E5(e,o){const t=new vo;t.name="W2-planting",t.position.set(Ue.ox,0,Ue.oz),t.rotation.y=Math.atan2(-Ue.az,Ue.ax);const s=new Map;ui(c=>(s.has(c)||s.set(c,new jt),s.get(c)),e,o);const n=new Set(Object.values(e)),a=Array.from(s,([c,h])=>{const f=new Yt(h.build(),c);return f.name="W2-"+(Object.keys(e).find(d=>e[d]===c)??"leaves"),f.castShadow=f.receiveShadow=!0,t.add(f),f});return s.clear(),t.userData.dispose=()=>{t.removeFromParent();for(const c of a)c.geometry.dispose(),n.has(c.material)||c.material.dispose()},t}function Oa(e,o,t,s,n,a=n*.86){const[c,h]=c0(o,t,s);return{id:e,x:c,z:h,angle:Math.atan2(o.az,o.ax),along:n,across:a}}const{along:j1,across:F1}=Qe.pebbleMat,xi={id:"B0",lanes:jo,rectangles:ho,mats:[Oa("walkway",St,(j1[0]+j1[1])/2,(F1[0]+F1[1])/2,(j1[1]-j1[0])/2,(F1[1]-F1[0])/2),Oa("inner",Te,4.85,0,.76),Oa("miguel",Le,4.9,0,.8)]};function $a(e){return{value:new ko(e.ox,e.oz,e.ax,e.az)}}function D5(e){const o=Pl(e);return{...o.uniforms,uElenaGrid:o.segment("B0","elena-north",0),uCervantesRise:o.segment("B0","cervantes",2),uEva:$a(Ro),uSouth:$a(Fe),uGateway:$a(Ne),uDeck:{value:new ko(Zt.x0,Zt.x1,Zt.z0,Zt.z1)}}}function en(e,o){const t=e.map(n=>n[0]),s=e.map(n=>n[1]);return{x0:Math.min(...t)-o,x1:Math.max(...t)+o,z0:Math.min(...s)-o,z1:Math.max(...s)+o}}function bi(e){return en(e.flatMap(({x0:o,x1:t,z0:s,z1:n})=>[[o,s],[t,n]]),0)}const Es={cervantes:qc(0),west:ae(2,0),eva:ds(0),east:ds(Ce),south:Ss(0,0),alberto:ae(_n,0)},rn=[{id:"B0",bounds:l1,joins:["cervantes","east","south","alberto"],surface:xi},{id:"E1",bounds:en([Es.alberto,ae(Vn,0)],6),joins:["alberto"]},{id:"W1",bounds:en([Es.west,Es.cervantes,ae(29,-2)],4),joins:["west","cervantes"]},{id:"D2",bounds:en([cn(-2,-2),cn(-2,10.5),cn(53,-2),cn(53,10.5),Es.west,Es.eva],3),joins:["west","eva"]},{id:"W2",bounds:en([Es.eva,Es.east],4),joins:["eva","east"]},{id:"MP2",bounds:en(Un.flatMap(({a:e,b:o,l:t,r:s,t:n,s:a})=>[Ss(e,t),Ss(e,n),Ss(o,s),Ss(o,a)]),4),joins:["south"]}],f1=bi(rn.map(e=>e.bounds)),G5={x0:-245,x1:-75,z0:-35,z1:135},yi=bi([G5,sl,en([[f1.x0,f1.z0],[f1.x1,f1.z1]],12)]),q5=rn.flatMap(e=>e.surface?[e.surface]:[]);function R5(e,o,t){const s=[{id:"W1",build:()=>Vl(o,t)},{id:"W2",build:()=>E5(o,t)}],n=new Set(rn.map(c=>c.id));if(n.size!==rn.length)throw Error("Duplicate section ID");for(const[c,[h,f]]of Object.entries(Es)){const d=rn.filter(p=>p.joins.includes(c));if(d.length!==2||d.some(({bounds:p})=>h<p.x0||h>p.x1||f<p.z0||f>p.z1))throw Error("Unpaired or uncovered join "+c)}const a=s.map(({id:c,build:h})=>{if(!n.delete(c))throw Error("Unknown or duplicate garden "+c);const f=rn.find(u=>u.id===c).bounds;let d;function p(){d==null||d.userData.dispose(),d=void 0}function g(u,r,l){const i=Math.hypot(Math.max(0,f.x0-u,u-f.x1),Math.max(0,f.z0-r,r-f.z1));if(!d&&i<=26)d=h(),e.add(d),d.updateWorldMatrix(!0,!0);else if(d&&i>(l?26:32))p();else return!1;return!0}return{update:g,release:p}});return{update(c,h,f=!1){let d=!1;for(const p of a)p.update(c,h,f)&&(d=!0);return d},dispose(){for(const c of a)c.release()}}}function _5(){const e=Uc.shadowmap_pars_fragment;if(e.includes("PILOT_PCSS"))return;const o=`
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
	}`,t)+3;Uc.shadowmap_pars_fragment=e.slice(0,t)+o+e.slice(t+16,s)+`
#endif
`+e.slice(s)}function W5(e,o,t,s){const n=s??f1,a=s??yi,c=new a0((n.x0+n.x1)/2,2,(n.z0+n.z1)/2);e.target.position.copy(c),e.target.updateMatrixWorld();const h=c.clone().addScaledVector(o,200);e.position.copy(h),e.updateMatrixWorld();const f=e.shadow.camera;f.position.copy(h),f.lookAt(c),f.updateMatrixWorld(!0);const d=f.matrixWorldInverse.copy(f.matrixWorld).invert(),p=s?[s]:rn.map(P=>P.bounds);let g=1/0,u=-1/0,r=1/0,l=-1/0;const i=new a0;for(const P of p)for(const A of[P.x0-3,P.x1+3])for(const G of[P.z0-3,P.z1+3])for(const q of[s?-4:-.5,8])i.set(A,q,G).applyMatrix4(d),g=Math.min(g,i.x),u=Math.max(u,i.x),r=Math.min(r,i.y),l=Math.max(l,i.y);let v=1/0,x=-1/0;for(const P of[a.x0,a.x1])for(const A of[a.z0,a.z1])for(const G of[s?-4:-1,14])i.set(P,G,A).applyMatrix4(d),v=Math.min(v,-i.z),x=Math.max(x,-i.z);f.left=g,f.right=u,f.bottom=r,f.top=l,f.near=Math.max(.5,v-5),f.far=x+5,f.updateProjectionMatrix();const w=u-g,m=l-r,z=t/Math.max(w,m),M=Math.min(t,Math.max(256,Math.ceil(w*z/64)*64)),y=Math.min(t,Math.max(256,Math.ceil(m*z/64)*64));e.shadow.mapSize.set(M,y),e.shadow.map&&(e.shadow.map.dispose(),e.shadow.map=null);const b=f.far-f.near,S=Math.max(w,m)/t;return e.shadow.bias=-.05/b,e.shadow.normalBias=S*2.6,e.shadow.radius=1,Vt.uPcss.value.set(b,S,2*Math.tan(.265*Math.PI/180),14),{range:b,texelM:S}}const pr="villacana-pilot-settings-v2";class mr{constructor(o={}){it(this,"value");it(this,"listeners",[]);let t={};try{t=JSON.parse(localStorage.getItem(pr)??"{}")}catch{}this.value={...nr,...t,...o},this.value.quality in Cs||(this.value.quality=nr.quality)}set(o,t){if(this.value[o]!==t){this.value[o]=t;try{localStorage.setItem(pr,JSON.stringify(this.value))}catch{}for(const s of this.listeners)s(this.value,o)}}on(o){this.listeners.push(o)}static defaultQuality(o){return o?"performance":"balanced"}}async function C5(){const{scene:e}=await new Ni().loadAsync(S2("/models/plants/banana.glb"));return e.name="miguel-banana-1",e.position.set(js.x,js.soil-.012,js.z),e.rotation.y=js.turn*Math.PI/180,e.traverse(o=>{var n;if(!(o instanceof Yt))return;const t=o.material,s=t.name==="banana-leaf";o.material=Et({key:t.name,params:{side:Vo,map:t.map,alphaTest:t.alphaTest},translucency:s,alphaTest:t.alphaTest,uniforms:{uAtlas:{value:t.map},uGlow:{value:t.emissiveMap??t.map}},surface:`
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
}`}),o.castShadow=o.receiveShadow=!0,(n=t.normalMap)==null||n.dispose(),o.material.addEventListener("dispose",()=>{var a;return(a=t.emissiveMap)==null?void 0:a.dispose()}),t.dispose()}),e}const d1=29.04,dn=Jt(to.lane.to,[to.lane.to[0]-to.lane.from[0],to.lane.to[1]-to.lane.from[1]]),Mi=.0101,Qo=.742,L5=(e,o)=>c0(dn,-e+Mi*o,o);function j5(e,o){if(Math.abs(e-dn.ox)>2.1||Math.abs(o-dn.oz)>2.1)return!1;const[t,s]=Pt(dn,e,o),n=-t+Mi*s;return Math.abs(s)>=1.43||Math.abs(n)>=1.43?!1:n<-.705||n>.705&&Math.abs(s)>.705}function F5(e){const o=(t,s,n,a)=>{const c=a.map(([h,f])=>L5(h,s*f));s<0&&c.reverse(),t.horizontal(c,n);for(let h=0;h<c.length;h++){const[f,d]=c[h],[p,g]=c[(h+1)%c.length];t.quad([f,-.012,d],[p,-.012,g],[p,n,g],[f,n,d])}};for(const t of[1,-1]){const s=t>0,n=s?5.91:1.67,a=s?7.34:1.81,c=Qo,h=.886,f=h-.006;o(e.painted,t,s?.5:.208,[[c,c],[n,c],[n,h],[h,h],[h,a],[c,a]]),s?o(e.coir,t,.385,[[f,f],[n,f],[n,2.09],[1.93,2.09],[1.93,a],[f,a]]):o(e.coir,t,.138,[[f,f],[n,f],[n,a],[f,a]])}}function N5(e){const[,o,t]=jo.find(h=>h.id==="cervantes").pts,s=Jt(o,[t[0]-o[0],t[1]-o[1]]),n=(h,f,d,p,g,u,r)=>{const[l,i,v,x]=ye(s,f,d,-g,-p),w=([m,z],M)=>[m,M,z];h.quad(w(x,u),w(v,u),w(v,r),w(x,r)),h.quad(w(i,u),w(l,u),w(l,r),w(i,r)),h.horizontal([l,i,v,x],r)};n(e.stucco,.9,6,1.9,2.16,-.02,1.85),n(e.painted,.91,5.99,1.87,2.19,1.85,1.91),Co(e.painted,s,1.85,.91,5.99,-1.9,-1.87),Co(e.painted,s,1.85,.91,5.99,-2.19,-2.16),n(e.painted,.9,6,1.93,2.13,1.91,1.97),n(e.painted,1.8,5.1,.75,.87,0,.2);const[a,c]=c0(s,3.45,-1.385);e.coir.obox(a,c,s.ax,s.az,4.55,1.045,-.01,.138)}function B5(e){const o=new jt,t=(a,c,h,f,d,p)=>{const[g,u]=c0(dn,-(a+c)/2,(h+f)/2);o.obox(g,u,dn.ax,dn.az,c-a,f-h,d,p)};o.seed=-1,t(.768,1.205,-Qo,Qo,-.006,.0015),o.seed=0,t(.9,1.06,-Qo,Qo,.0015,.003),o.seed=1,t(.9,.914,-Qo,Qo,.003,.006),t(1.046,1.06,-Qo,Qo,.003,.006);for(let a=0;a<=49;a++){const c=(a-24.5)*.03;t(.914,1.046,Math.max(-Qo,c-.008),Math.min(Qo,c+.008),.003,.006)}const s=Et({key:"elena-corner-drain",surface:`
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
}`}),n=new Yt(o.build(),s);n.name="elena-corner-drain",n.receiveShadow=!0,e.add(n)}function Co(e,o,t,s,n,a,c){e.horizontal(ye(o,s,n,a,c),t,!1)}function V5(e){const{from:o,to:t}=to.lane,s=Jt(o,[t[0]-o[0],t[1]-o[1]]),n=(y,b,S,P,A,G,q)=>{const[I,T]=c0(s,(b+S)/2,(P+A)/2);y.obox(I,T,s.ax,s.az,S-b,A-P,G,q)},a=(y,b,S,[P,A,G,q],[I,T,E,R])=>{n(y,P,A,G,q,b,S),P<I&&Co(y,s,b,P,I,G,q),T<A&&Co(y,s,b,T,A,G,q),G<E&&Co(y,s,b,I,T,G,E),R<q&&Co(y,s,b,I,T,R,q)};n(e.stucco,19.46,19.68,-2.15,-.935,-.02,1.89),a(e.painted,1.89,1.96,[19.43,19.71,-2.19,-.915],[19.46,19.68,-2.15,-.935]);const{sill:c,height:h,width:f}=to.gardenWindow,d=-1.5-f/2,p=-1.5+f/2,g=c+h;n(e.timberDark,19.675,19.715,d,p,c,g);for(let y=0;y<24;y++){const b=c+y*h/24;n(e.timberDark,19.713,19.73,d+.025,p-.025,b,b+h/24-.007),y>0&&Co(e.timberDark,s,b,19.715,19.73,d+.025,p-.025)}n(e.painted,19.66,19.84,d-.045,p+.045,c-.075,c-.021),Co(e.painted,s,c-.075,19.68,19.84,d-.045,p+.045),a(e.terra,c-.021,c+.005,[19.66,19.855,d-.053,p+.053],[19.66,19.84,d-.045,p+.045]);for(let y=0;y<=6;y++){const b=d+.02+y*(f-.04)/6;n(e.ironG,19.782,19.802,b-.009,b+.009,c,g)}for(const y of[c+.05,g-.055]){n(e.ironG,19.798,19.822,d,p,y,y+.023);for(const b of[d+.02,p-.02])n(e.ironG,19.672,19.8,b-.012,b+.012,y,y+.023)}const u=c0(s,18.55,1.16),r=c0(s,19.55,.819),l=r[0]-u[0],i=r[1]-u[1],v=Math.hypot(l,i);e.painted.obox((u[0]+r[0])/2,(u[1]+r[1])/2,l/v,i/v,v,.119,0,.202),n(e.painted,19.985,20.099,.826,1.11,0,.201),n(e.painted,19.95,20.431,1.043,1.43,1.679,1.741),Co(e.painted,s,1.679,19.95,20.431,1.043,1.43),n(e.ironB,19.73,19.83,1.36,1.406,2.12,2.435),n(e.ironB,19.76,19.8,.947,1.377,2.364,2.395);const x=(y,b,S,P,A)=>n(y,19.78-b,19.78+b,.954-P,.954+P,S,A);x(e.ironB,.081,2.04,.081,2.066),x(e.ironB,.129,2.292,.129,2.316),x(e.ironB,.032,2.36,.032,2.431);const w=(y,b,S,P,A,G)=>{const q=(I,T,E,R=0)=>{const W=I%4<2?1:-1,D=(I+1)%4<2?1:-1,[_,L]=c0(s,19.78+W*T-D*R,.954+D*T+W*R);return[_,E,L]};for(let I=0;I<4;I++)if(y.quad(q(I,S,b),q(I+1,S,b),q(I+1,A,P),q(I,A,P)),G)for(const T of[I,I+1]){const E=T===I?G:-G,R=q(T,S+.002,b),W=q(T,S+.002,b,E),D=q(T,A+.002,P,E),_=q(T,A+.002,P);E>0?e.ironB.quad(R,W,D,_):e.ironB.quad(W,R,_,D)}};w(e.ceramic,2.065,.072,2.294,.112,.012),w(e.ironB,2.315,.121,2.369,.03,0),e.coir.obox((u[0]+r[0])/2+.15*s.cx,(u[1]+r[1])/2+.15*s.cz,l/v,i/v,v,.18,0,.174),n(e.coir,19.51,19.994,.864,1.34,0,.175),n(e.stucco,10.655,10.855,2.38,2.58,-.02,2.01),a(e.painted,2.01,2.075,[10.625,10.885,2.37,2.58],[10.655,10.855,2.38,2.58]);const m=d1,z=(y,b,S,P,A,G,q)=>n(y,m+b,m+S,P,A,G,q);z(e.stucco,-.565,.565,1.925,2.415,1.81,2.565),z(e.painted,-.565,.565,1.925,2.04,.34,1.82),z(e.painted,-.63,.63,1.57,2.02,.055,.37),Co(e.painted,s,.055,m-.63,m+.63,1.57,2.02),a(e.terra,.37,.405,[m-.657,m+.657,1.546,2.02],[m-.63,m+.63,1.57,2.02]),z(e.terra,-.475,.475,1.805,1.95,1.365,1.404),Co(e.terra,s,1.365,m-.475,m+.475,1.805,1.925),Co(e.stucco,s,1.81,m-.565,m+.565,2.04,2.415),a(e.painted,2.485,2.585,[m-.6,m+.6,1.79,2.41],[m-.565,m+.565,1.925,2.41]);for(const y of[.46,1.14,1.98,2.39]){z(e.ironG,-.557,.557,1.606,1.629,y,y+.018);for(const b of[-.548,.548])z(e.ironG,b-.01,b+.01,1.615,1.932,y,y+.018)}const M=(y,b,S)=>{const[P,A]=c0(s,m+y,b);return[P,S,A]};for(let y=0;y<11;y++){const b=(y-5)*.109,S=y%2===1,P=(G,q)=>{const I=S?20:1,T=(E,R)=>{const W=Math.PI*(4*E/I+R/2+.25);return M(b+.013*Math.cos(W),1.608+.013*Math.sin(W),G+(q-G)*E/I)};for(let E=0;E<I;E++)for(let R=0;R<4;R++)e.ironG.quad(T(E,R),T(E+1,R),T(E+1,R+1),T(E,R+1))};if(!S){P(.4,2.409);continue}P(.4,1.526),P(1.654,2.409);const A=(G,q,I)=>{const T=Math.PI*G/8;return M(b+(.045+q)*Math.cos(T),I,1.59+(.069+q)*Math.sin(T))};for(let G=0;G<16;G++){for(const q of[1.598,1.618]){const I=q===1.618?G:G+1,T=2*G+1-I;e.ironG.quad(A(I,.008,q),A(T,.008,q),A(T,-.008,q),A(I,-.008,q))}for(const q of[-.008,.008]){const I=q<0?G:G+1,T=2*G+1-I;e.ironG.quad(A(I,q,1.618),A(T,q,1.618),A(T,q,1.598),A(I,q,1.598))}}}F5(e),N5(e),n(e.stucco,32.965,33.115,2.045,2.335,-.02,1.84),n(e.painted,32.96,33.13,2.025,2.35,1.84,1.945),n(e.stucco,36.54,37.035,-2.695,-2.065,-.02,1.845),n(e.painted,36.53,37.065,-2.71,-2.04,1.845,1.965),n(e.stucco,36.855,37.165,-3.555,-3.45,-.02,1.855),n(e.painted,36.84,37.18,-3.56,-3.445,1.855,1.975)}function U5(e,o){const t=new jt,s=(c,h,f,d,p,g)=>{const[u,r]=c0(o,d1+c,(f+d)/2);t.obox(u,r,o.ax,o.az,h,d-f,p,g)};t.seed=-1,s(0,.88,1.896,1.95,1.4,2.425);for(const c of[-.22,.22]){t.seed=0;for(const h of[c-.194,c+.194])s(h,.044,1.853,1.904,1.403,2.43);for(const h of[1.403,1.889,2.377]){s(c,.35,1.852,1.905,h,h+.052);const f=d1+c;h>1.404&&Co(t,o,h,f-.172,f+.172,1.852,1.896)}for(let h=0;h<22;h++){t.seed=1+h+(c>0?22:0);const f=1.456+.039*h+(h>=11?.052:0),d=(g,u,r)=>{const[l,i]=c0(o,d1+c+g*.174,1.852+u);return[l,f+r,i]},p=(g,u,r,l)=>t.quad(d(1,g,u),d(-1,g,u),d(-1,r,l),d(1,r,l));p(0,0,0,.007),p(0,.007,.003,.0115),p(.003,.0115,.048,.034),p(.048,.024,0,0)}}const n=Et({key:"elena-grille-shutter",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  vec2 lane = vec2(${o.ax},${o.az});
  vec2 p = wp.xz - vec2(${o.ox},${o.oz});
  float u = dot(p,lane) - ${d1};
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
}`}),a=new Yt(t.build(),n);a.name="elena-grille-shutter",a.castShadow=a.receiveShadow=!0,e.add(a)}function H5(e,o){const{from:t,to:s}=to.lane,n=Jt(t,[s[0]-t[0],s[1]-t[1]]);U5(e,n),B5(e);const a=(z,M,y)=>{const[b,S]=c0(n,z,M);return new a0(b,y,S)},c=gt(2461),h=new jt,f=[],d=[],p=new a0(0,1,0),g=(z,M,y,b)=>{const S=M.clone().sub(z).normalize(),P=new a0(-n.cx,0,-n.cz).cross(S).normalize(),A=S.clone().cross(P),G=(T,E,R)=>{const W=R*Math.PI/3;return T.clone().addScaledVector(P,E*Math.cos(W)).addScaledVector(A,E*Math.sin(W)).toArray()},q=z.clone().addScaledVector(S,-y*.55),I=M.clone().addScaledVector(S,b*.55);for(let T=0;T<6;T++)h.quad(G(q,y,T),G(q,y,T+1),G(I,b,T+1),G(I,b,T))},u=(z,M)=>{g(z,M,.007,.002);for(let y=0;y<9;y++){const b=z.clone().lerp(M,.2+.1*y),S=y*2.4+c()*.5,P=new a0(Math.cos(S),c()-.53,Math.sin(S)).normalize(),A=new Bs().setFromUnitVectors(p,P);A.multiply(new Bs().setFromAxisAngle(p,c()*Math.PI));const G=.061+.047*c();f.push(new Ye().compose(b,A,new a0(G,G,G))),d.push(new Gt(.066,.147,.031).multiplyScalar(.58+c()*.83))}},r=(z,M,y)=>{const b=new T1(z),S=6*(z.length-1),P=b.getPoints(S),A=new a0(-n.cx,0,-n.cz),G=P.map((q,I)=>{const T=b.getTangent(I/S),E=A.clone().cross(T).normalize(),R=T.clone().cross(E),W=ee.lerp(M,y,I/S)*(1+.06*Math.cos(1.2*I));return Array.from({length:10},(D,_)=>{const L=_*Math.PI/5+.016*I,C=W*(1+.09*Math.cos(3*L+.13*I));return q.clone().addScaledVector(E,C*Math.cos(L)).addScaledVector(R,C*Math.sin(L)).toArray()})});for(let q=1;q<G.length;q++){const I=G[q-1],T=G[q];for(let E=0;E<10;E++)h.quad(I[E],I[(E+1)%10],T[(E+1)%10],T[E])}return P},l=a(28.33,1.875,1.015),i=r([a(28.28,1.83,0),a(28.29,1.87,.48),a(28.31,1.89,.82),l,a(28.43,1.84,1.19),a(28.47,1.79,1.36),a(28.46,1.81,1.58),a(28.41,1.84,1.74),a(28.34,1.87,1.88)],.064,.026),v=[r([l,a(28.27,1.89,1.14),a(28.2,1.87,1.23),a(28.03,1.85,1.26),a(27.79,1.82,1.39)],.044,.019),r([i[24],a(28.49,1.77,1.24),a(28.53,1.73,1.37)],.022,.006),r([i[48],a(28.23,1.86,1.93),a(28.06,1.85,2.04),a(27.94,1.82,2.18),a(27.81,1.81,2.42)],.029,.012),r([i[43],a(28.43,1.78,1.96),a(28.39,1.76,2.11),a(28.32,1.79,2.32)],.019,.005),r([i[17],a(28.33,1.78,.99),a(28.24,1.77,1.15)],.015,.005)];for(const z of v)for(let M=0;M<7;M++){const y=z[Math.round((z.length-1)*(.13+.14*M))],b=new a0((c()-.5)*.27,c()*.22-.075,(c()-.5)*.27);u(y,y.clone().add(b).addScaledVector(new a0(n.cx,0,n.cz),-.105))}for(let z=0;z<13;z++){const M=18.65+.1*z,y=Math.max(1.04,1.32-.341*(M-18.55)),b=a(M,y,.15),S=a(M,y,.35+c()*.09);g(b,S,.016,.011);for(let P=0;P<11;P++){const A=P*2.4+c()*.3,G=a(M+.105*Math.cos(A),y+.15*Math.sin(A),.43+c()*.21);u(b.clone().lerp(S,.35+.065*P),G)}}const x=new Bo;x.setAttribute("position",new Me([0,0,0,-.28,.36,-.075,-.19,.69,-.06,0,1,-.2,.19,.69,-.06,.28,.36,-.075,0,.47,.015],3)),x.setAttribute("uv",new Me([.5,0,0,.36,.16,.69,.5,1,.84,.69,1,.36,.5,.47],2)),x.setIndex([0,1,6,1,2,6,2,3,6,3,4,6,4,5,6,5,0,6]),x.computeVertexNormals();const w=new Tc(x,o.leaves,f.length);f.forEach((z,M)=>{w.setMatrixAt(M,z),w.setColorAt(M,d[M])});const m=new Yt(h.build(),o.bark);m.name="elena-grille-cane",w.name="elena-grille-leaves";for(const z of[m,w])z.castShadow=z.receiveShadow=!0,e.add(z)}const O5=new Set(K1.map(e=>e.id)),$5=new Set(["6465301UF1366N_part2","6465301UF1366N_part3","6465301UF1366N_part4","6465801UF1366N_part2","6465801UF1366N_part3"]),bt=(e,o,t)=>[e,o,t],At=(e,o,t)=>new a0(e,o,t);function Y5(){const e=Et({key:"x3-plaster-clean",surface:`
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
}`});return e.name="x3-plaster-clean",e}function No(e){const o=[];for(const t of e){const s=o[o.length-1];(!s||Math.hypot(t[0]-s[0],t[1]-s[1])>.02)&&o.push([t[0],t[1]])}for(;o.length>1;){const t=o[0],s=o[o.length-1];if(Math.hypot(t[0]-s[0],t[1]-s[1])<=.02)o.pop();else break}return o}function Ko(e,o){return uo(e)>0===o?e:[...e].reverse()}function X5(e){if(e.length<3||e.length>10)return!1;let o=0;for(let t=0;t<e.length;t++){const s=e[t],n=e[(t+1)%e.length],a=e[(t+2)%e.length],c=(n[0]-s[0])*(a[1]-n[1])-(n[1]-s[1])*(a[0]-n[0]);if(Math.abs(c)<1e-4)continue;const h=c>0?1:-1;if(o===0)o=h;else if(o!==h)return!1}return o!==0}function ss(e){let o=1/0;for(const[t,s]of e)o=Math.min(o,i0(t,s));return Number.isFinite(o)?o:-1}function v0(e,o,t,s,n,a,c,h,f,d=h){if(a<=1e-4||c<=1e-4||f<=h)return;const p=-n,g=s,u=a*.5,r=c*.5,l=(M,y)=>[o+s*M+p*y,t+n*M+g*y],i=l(-u,-r),v=l(u,-r),x=l(u,r),w=l(-u,r),m=h-d,z=(M,y)=>e.quad(bt(M[0],h,M[1]),bt(y[0],h,y[1]),bt(y[0],f,y[1]),bt(M[0],f,M[1]),0,m);z(v,i),z(x,v),z(w,x),z(i,w),e.quad(bt(i[0],f,i[1]),bt(w[0],f,w[1]),bt(x[0],f,x[1]),bt(v[0],f,v[1])),e.quad(bt(v[0],h,v[1]),bt(x[0],h,x[1]),bt(w[0],h,w[1]),bt(i[0],h,i[1]))}function re(e,o,t,s,n,a,c=n,h=a,f=Math.min(n,c),d=e,p=e){const g=t[0]-o[0],u=t[1]-o[1],r=Math.hypot(g,u);if(r<.01||a<=n||h<=c)return;const l=g/r,v=-(u/r)*s*.5,x=l*s*.5,w=[o[0]-v,o[1]-x],m=[o[0]+v,o[1]+x],z=[t[0]-v,t[1]-x],M=[t[0]+v,t[1]+x],y=n-f,b=c-f;d.quadUV(bt(z[0],c,z[1]),bt(w[0],n,w[1]),bt(w[0],a,w[1]),bt(z[0],h,z[1]),[0,b],[r,y],[r,a-f],[0,h-f]),p.quadUV(bt(m[0],n,m[1]),bt(M[0],c,M[1]),bt(M[0],h,M[1]),bt(m[0],a,m[1]),[0,y],[r,b],[r,h-f],[0,a-f]),e.quadUV(bt(w[0],n,w[1]),bt(m[0],n,m[1]),bt(m[0],a,m[1]),bt(w[0],a,w[1]),[0,y],[s,y],[s,a-f],[0,a-f]),e.quadUV(bt(M[0],c,M[1]),bt(z[0],c,z[1]),bt(z[0],h,z[1]),bt(M[0],h,M[1]),[0,b],[s,b],[s,h-f],[0,h-f]),e.quad(bt(w[0],a,w[1]),bt(m[0],a,m[1]),bt(M[0],h,M[1]),bt(z[0],h,z[1])),e.quad(bt(z[0],c,z[1]),bt(M[0],c,M[1]),bt(m[0],n,m[1]),bt(w[0],n,w[1]))}function ze(e,o,t,s,n,a=n,c=.08){const h=t[0]-o[0],f=t[1]-o[1],d=Math.hypot(h,f);if(d<.01)return;const p=h/d,g=f/d,u=-g,r=p,l=.02,i=[o[0]-p*l,o[1]-g*l],v=[t[0]+p*l,t[1]+g*l],x=s*.5,w=s*.34,m=c*.42;Zn(e,[[bt(i[0]-u*x,n,i[1]-r*x),bt(i[0]-u*x,n+m,i[1]-r*x),bt(i[0]+u*x,n+m,i[1]+r*x),bt(i[0]+u*x,n,i[1]+r*x)],[bt(v[0]-u*x,a,v[1]-r*x),bt(v[0]-u*x,a+m,v[1]-r*x),bt(v[0]+u*x,a+m,v[1]+r*x),bt(v[0]+u*x,a,v[1]+r*x)]]),Zn(e,[[bt(i[0]-u*x,n+m,i[1]-r*x),bt(i[0]-u*w,n+c,i[1]-r*w),bt(i[0]+u*w,n+c,i[1]+r*w),bt(i[0]+u*x,n+m,i[1]+r*x)],[bt(v[0]-u*x,a+m,v[1]-r*x),bt(v[0]-u*w,a+c,v[1]-r*w),bt(v[0]+u*w,a+c,v[1]+r*w),bt(v[0]+u*x,a+m,v[1]+r*x)]])}function po(e,o,t,s,n,a=[],c=s){const h=No(t),f=uo(h);if(h.length<3||Math.abs(f)<.1||n<=s)return;const d=f>0?h:[...h].reverse(),p=a.map(No).filter(r=>r.length>=3&&Math.abs(uo(r))>.05).map(r=>uo(r)<0?r:[...r].reverse());o.horizontal(d,n,!0,void 0,p),e.horizontal(d,s,!1,void 0,p);const g=s-c,u=(r,l)=>{const v=uo(r)>0===l?r:[...r].reverse();for(let x=0;x<v.length;x++){const w=v[x],m=v[(x+1)%v.length];Math.hypot(m[0]-w[0],m[1]-w[1])<1e-4||e.quad(bt(m[0],s,m[1]),bt(w[0],s,w[1]),bt(w[0],n,w[1]),bt(m[0],n,m[1]),0,g)}};u(d,!0);for(const r of p)u(r,!1)}function Z5(e,o,t,s,n=[]){const a=No(t);if(a.length<3||Math.abs(uo(a))<.25)return;const c=Ko(a,!0),h=n.map(No).filter(f=>f.length>=3&&Math.abs(uo(f))>.1).map(f=>Ko(f,!1));for(let f=0;f<c.length;f++){const d=c[f],p=c[(f+1)%c.length],g=p[0]-d[0],u=p[1]-d[1],r=Math.hypot(g,u);if(r<.1)continue;const l=u/r,i=-g/r,v=(d[0]+p[0])*.5+l*.06,x=(d[1]+p[1])*.5+i*.06;v0(o,v,x,g/r,u/r,r+.16,.24,s-.06,s+.14)}if(h.length===0&&X5(c)){const[f,d]=vn(c),p=s+.12,g=s+.72,u=c.map(([l,i])=>[t0(l,f,.34),t0(i,d,.34)]),r=c.map(([l,i])=>{const v=l-f,x=i-d,w=Math.hypot(v,x)||1;return[l+v/w*.14,i+x/w*.14]});for(let l=0;l<c.length;l++){const i=(l+1)%c.length;e.quad(bt(r[i][0],p,r[i][1]),bt(r[l][0],p,r[l][1]),bt(u[l][0],g,u[l][1]),bt(u[i][0],g,u[i][1]))}e.horizontal(u,g,!0)}else po(e,e,c,s+.02,s+.24,h)}function vr(e,o,t,s,n,a,c,h,f,d,p,g=!0){const u=o(e.base.glass),r=o(e.base.timberDark),l=o(e.plaster);v0(u,t+c*.02,s+h*.02,n,a,d,.04,f+.04,f+p-.04),v0(r,t+c*.032,s+h*.032,n,a,d+.06,.05,f,f+.05),v0(r,t+c*.032,s+h*.032,n,a,d+.06,.05,f+p-.05,f+p);for(const i of[-.5,0,.5])v0(r,t+n*(i*d)+c*.035,s+a*(i*d)+h*.035,n,a,.045,.05,f+.04,f+p-.04);if(v0(l,t+c*.055,s+h*.055,n,a,d+.14,.11,f-.05,f+.01),g){const i=d*.44;for(const v of[-1,1]){const x=v*(d*.5+i*.5+.03);v0(r,t+n*x+c*.04,s+a*x+h*.04,n,a,i,.04,f+.02,f+p-.02)}}}function un(e,o,t,s,n,a,c,h,f,d,p,g,u=.035){v0(t(e),s+h*(u*.5),n+f*(u*.5),a,c,p+.05,u,d-g*.5-.025,d+g*.5+.025),v0(t(o),s+h*(u+.012),n+f*(u+.012),a,c,p,.024,d-g*.5,d+g*.5)}function He(e,o,t,s,n,a,c=n,h=a){const f=t[0]-o[0],d=t[1]-o[1],p=Math.hypot(f,d);if(p<.16)return;const g=a-.08,u=h-.08;if(g<=n+.05||u<=c+.05)return;const r=Math.min(.06,p*.15),l=f/p,i=d/p,v=[o[0]+l*r,o[1]+i*r],x=[t[0]-l*r,t[1]-i*r],w=Math.max(.02,s-.22);re(e,v,x,w,n,g,c,u)}function gr(e,o){const t=No(e),s=Math.abs(uo(t));if(t.length<3||s<1)return null;const n=Ko(t,!0),a=n.length,c=[];for(let f=0;f<a;f++){const d=n[(f-1+a)%a],p=n[f],g=n[(f+1)%a],u=p[0]-d[0],r=p[1]-d[1],l=Math.hypot(u,r),i=g[0]-p[0],v=g[1]-p[1],x=Math.hypot(i,v);if(l<1e-4||x<1e-4)return null;const w=-r/l,m=u/l,z=-v/x,M=i/x,y=w+z,b=m+M,S=Math.hypot(y,b);if(S<.001)c.push([p[0]+w*o,p[1]+m*o]);else{const P=y/S,A=b/S,G=P*w+A*m,q=Ve(o/Math.max(.35,G),o*.5,o*2.4);c.push([p[0]+P*q,p[1]+A*q])}}if(uo(c)<Math.max(.25,s*.2))return null;for(const f of c)if(!We(f[0],f[1],n))return null;return c}function pn(e,o,t,s,n=.14){const a=s-.08;if(a<=t+.1)return;const c=gr(o,n)??gr(o,n*.65);if(c){po(e,e,c,t,a);return}const h=Ko(No(o),!0);for(let f=0;f<h.length;f++){const d=h[f],p=h[(f+1)%h.length],g=p[0]-d[0],u=p[1]-d[1],r=Math.hypot(g,u);if(r<.6)continue;const l=-u/r,i=g/r,v=g/r,x=u/r,w=[d[0]+v*.2+l*n,d[1]+x*.2+i*n],m=[p[0]-v*.2+l*n,p[1]-x*.2+i*n];We((w[0]+m[0])*.5,(w[1]+m[1])*.5,h)&&re(e,w,m,.04,t,a)}}function K5(e,o,t,s,n,a,c,h){const f=Math.hypot(s,n)||1,d=s/f,g=n/f,u=-d,r=c*.5,l=h*.5,i=bt(o-g*r,a-l,t-u*r),v=bt(o+g*r,a-l,t+u*r),x=bt(o+g*r,a+l,t+u*r),w=bt(o-g*r,a+l,t-u*r);e.quadUV(i,v,x,w,[0,0],[1,0],[1,1],[0,1])}function Hs(e,o,t,s,n,a,c,h,f,d,p=.024,g,u=.025){const r=Math.hypot(a,c)||1,l=a/r,i=c/r,v=i,x=-l;if(g){const w=Math.max(.014,p-.004);v0(o(g),s+l*(w*.5+.002),n+i*(w*.5+.002),v,x,f+u*2,w,h-d*.5-u,h+d*.5+u)}K5(o(e.sign(t)),s+l*p,n+i*p,l,i,h,f,d)}function J5(e,o,t,s,n,a,c){const h=Math.hypot(n,a)||1,f=n/h,d=a/h,p=-d,g=f,u=o(e.base.ironBlack),r=o(e.base.timberDark),l=1.65;for(const i of[-.72,.72]){const v=t+p*i,x=s+g*i;v0(u,v+f*.2,x+d*.2,p,g,.055,.06,c-.06,c+.44),v0(u,v-f*.22,x-d*.22,p,g,.055,.06,c-.06,c+.44),v0(u,v-f*.01,x-d*.01,p,g,.05,.48,c+.41,c+.46),v0(u,v+f*.02,x+d*.02,p,g,.045,.42,c+.61,c+.65),v0(u,v+f*.2,x+d*.2,p,g,.045,.045,c+.44,c+.63),_0(u,At(v-f*.22,c+.42,x-d*.22),At(v-f*.31,c+.86,x-d*.31),.022,.018,6)}v0(u,t,s,p,g,l-.16,.04,c+.38,c+.42);for(const i of[.18,.06,-.06,-.18])v0(r,t+f*i,s+d*i,p,g,l,.085,c+.44,c+.475);for(const[i,v]of[[-.24,.56],[-.27,.69],[-.3,.82]])v0(r,t+f*i,s+d*i,p,g,l,.045,c+v-.04,c+v+.04)}function wr(e,o,t,s,n,a,c=1.36,h=1.02,f=1.32){const d=o(e.greyBin),p=o(e.base.ironBlack),g=o(e.base.steel),u=i0(t,s),r=-a,l=n,i=.1;for(const w of[-c*.38,c*.38])for(const m of[-h*.36,h*.36]){const z=t+n*w+r*m,M=s+a*w+l*m;v0(p,z,M,n,a,.18,.08,u-.01,u+i*2)}const v=u+i*1.8,x=u+f-.14;v0(d,t,s,n,a,c,h,v,x,u),v0(d,t,s,n,a,c+.08,h+.08,x-.08,x+.02,u);for(const w of[-c*.28,0,c*.28])v0(d,t+n*w,s+a*w,n,a,.06,h+.05,v+.08,x-.08,u);v0(p,t,s,n,a,c+.04,h+.04,x+.02,x+.12),v0(p,t,s,n,a,c-.08,h-.14,x+.12,u+f);for(const w of[-1,1])v0(g,t+n*(w*(c*.5+.05)),s+a*(w*(c*.5+.05)),n,a,.08,.08,x-.24,x-.16)}function Q5(e,o,t,s,n,a,c,h,f,d,p){const g=o(e.plaster),u=o(e.base.glass),r=o(e.base.timberDark),l=o(e.base.ironGreen),i=d*.5,v=f+p-i,x=10;for(let m=0;m<x;m++){const z=-i+d*m/x,M=-i+d*(m+1)/x,y=(z+M)*.5,b=Math.sqrt(Math.max(0,i*i-y*y)),S=M-z+.004;v0(u,t+n*y+c*.02,s+a*y+h*.02,n,a,S,.04,f+.03,v+b);const P=i+.07,A=Math.sqrt(Math.max(0,P*P-y*y));v0(g,t+n*y+c*.04,s+a*y+h*.04,n,a,S+.01,.06,v+b,v+A)}v0(g,t+c*.06,s+h*.06,n,a,d+.2,.12,f-.07,f+.02);for(const m of[-1,1])v0(r,t+n*(m*(i+.02))+c*.03,s+a*(m*(i+.02))+h*.03,n,a,.05,.05,f,v);const w=.065;for(const m of[-.72,-.36,0,.36,.72]){const z=m*i,M=v+Math.sqrt(Math.max(0,i*i-z*z))-.02;_0(l,At(t+n*z+c*w,f+.01,s+a*z+h*w),At(t+n*z+c*w,M,s+a*z+h*w),.012,.012,6)}for(const m of[f+.35,v])_0(l,At(t-n*i+c*w,m,s-a*i+h*w),At(t+n*i+c*w,m,s+a*i+h*w),.012,.012,6)}function Tn(e,o,t,s,n,a,c,h,f,d,p,g=.22){const u=o(e.plaster),r=o(e.base.glass),l=o(e.base.ironBlack),i=o(e.base.timberDark),v=d*.5,x=Math.min(v,p*g),w=f+p-x,m=10;for(let z=0;z<m;z++){const M=-v+d*z/m,y=-v+d*(z+1)/m,b=(M+y)*.5,S=y-M+.004,P=b/v,A=w+x*Math.sqrt(Math.max(0,1-P*P));v0(l,t+n*b+c*.018,s+a*b+h*.018,n,a,S,.036,f+.02,A),v0(r,t+n*b+c*.032,s+a*b+h*.032,n,a,S,.022,f+.05,A-.03);const G=v+.08,q=b/G,I=w+(x+.08)*Math.sqrt(Math.max(0,1-q*q));v0(u,t+n*b+c*.048,s+a*b+h*.048,n,a,S+.012,.08,A,I)}for(const z of[-1,1])v0(u,t+n*(z*(v+.045))+c*.042,s+a*(z*(v+.045))+h*.042,n,a,.09,.075,f,w+.02),v0(i,t+n*(z*(v-.02))+c*.038,s+a*(z*(v-.02))+h*.038,n,a,.036,.035,f+.03,w);v0(i,t+c*.04,s+h*.04,n,a,.036,.035,f+.03,f+p-.04),v0(u,t+c*.06,s+h*.06,n,a,d+.2,.12,f-.055,f+.015),v0(l,t+c*.04,s+h*.04,n,a,d+.14,.04,f-.075,f-.055)}function t3(e,o){const t=zc.planters.find(u=>u.id==="cervantes-east-north-thuja-planter");if(!t)throw new Error("Cervantes thuja planter is missing from data/cervantes_lane_edges.json");const s=o(e.plaster),n=o(e.base.soil),[a,c]=t.s,h=t.wall*.5,f=t.o[0]-h,d=t.o[1]+h,p=(f+d)*.5,g=(u,r,l,i,v)=>{const x=ae(u[0],u[1]),w=ae(r[0],r[1]),m=i0(x[0],x[1]),z=i0(w[0],w[1]);re(l,x,w,i,m-.3,m+v,z-.3,z+v)};g([a,f],[c,f],s,t.wall,t.height),g([a,d],[c,d],s,t.wall,t.height),g([a+h,f-h],[a+h,d+h],s,t.wall,t.height),g([c-h,f-h],[c-h,d+h],s,t.wall,t.height),g([a+h,p],[c-h,p],n,Math.abs(f-d)-t.wall,t.height-.06)}function e3(e,o,t){const s=o(e.base.ironBlack),n=o(e.base.steel),[a,c]=mo.wall.points,h=qo(mo.wall.top),f=.26,d=Math.max(1,Math.round(a1/12)),p=(c[0]-a[0])/a1,g=(c[1]-a[1])/a1,u=Array.from({length:d+1},(M,y)=>{const b=y/d,S=t0(a[0],c[0],b),P=t0(a[1],c[1],b),A=f*.5;return{u:b*a1,g:i0(S,P),left:[S+g*A,P-p*A],right:[S-g*A,P+p*A]}}),r=(M,y,b,S,P,A)=>t.quadUV(bt(M[0],y-.3,M[1]),bt(S[0],P-.3,S[1]),bt(S[0],h,S[1]),bt(M[0],h,M[1]),[b,-.3],[A,-.3],[A,h-P],[b,h-y]);for(let M=0;M<d;M++){const y=u[M],b=u[M+1];r(b.left,b.g,b.u,y.left,y.g,y.u),r(y.right,y.g,y.u,b.right,b.g,b.u)}const l=u[0],i=u[d];r(l.left,l.g,0,l.right,l.g,f),r(i.right,i.g,0,i.left,i.g,f),ze(t,a,c,f+.08,h,h,.09);const v=Math.min(...u.map(M=>M.g))-.3;He(o(e.plaster),a,c,f,v,h);const x=zo.ax,w=zo.az,m=-zo.cx,z=-zo.cz;for(const M of[-2.5,-3.25,-4,-4.75,-5.5]){const[y,b]=qe(M,f*.5),P=i0(y,b)+.16,A=.24;v0(t,y+m*.01,b+z*.01,x,w,A+.07,.03,P-.035,P+A+.035),v0(s,y+m*.022,b+z*.022,x,w,A,.024,P,P+A);for(const G of[.33,.67])v0(n,y+m*.034,b+z*.034,x,w,A-.02,.014,P+A*G-.01,P+A*G+.01)}}function o3(e,o,t){const s=o(e.plaster),n=o(e.base.terracotta),a=mo.gatehouse.ring,[c,h]=vn(a),f=i0(c,h),d=ss(a),p=f+mo.gatehouse.height;po(t,t,a,d-.3,p,[],f),pn(s,a,d-.3,p,.14);const g=Ko(No(a),!0);for(let u=0;u<g.length;u++){const r=g[u],l=g[(u+1)%g.length],i=l[0]-r[0],v=l[1]-r[1],x=Math.hypot(i,v),w=v/x,m=-i/x;v0(n,(r[0]+l[0])*.5+w*.05,(r[1]+l[1])*.5+m*.05,i/x,v/x,x+.16,.16,p-.14,p-.03),ze(t,r,l,.3,p,p,.1)}for(const u of To.windows){const r=a[u.face[0]],l=a[u.face[1]],i=l[0]-r[0],v=l[1]-r[1],x=Math.hypot(i,v),w=i/x,m=v/x;let z=v/x,M=-i/x;const y=t0(r[0],l[0],u.along),b=t0(r[1],l[1],u.along);(y-c)*z+(b-h)*M<0&&(z=-z,M=-M),Q5(e,o,y,b,w,m,z,M,f+u.sill,u.width,u.height)}{const u=To.plaque,r=a[u.face[0]],l=a[u.face[1]],i=l[0]-r[0],v=l[1]-r[1],x=Math.hypot(i,v),w=i/x,m=v/x;let z=v/x,M=-i/x;const y=t0(r[0],l[0],u.along),b=t0(r[1],l[1],u.along);(y-c)*z+(b-h)*M<0&&(z=-z,M=-M),un(e.base.ceramicWhite,e.base.ceramicBlue,o,y,b,w,m,z,M,f+u.y,u.width,u.height)}for(const u of To.wings){const r=u.from,l=u.to,i=i0(r[0],r[1]),v=i0(l[0],l[1]);re(t,r,l,u.thickness,i-.3,i+u.heights[0],v-.3,v+u.heights[1],Math.min(i,v)),ze(t,r,l,u.thickness+.06,i+u.heights[0],v+u.heights[1],.07),He(s,r,l,u.thickness,i-.3,i+u.heights[0],v-.3,v+u.heights[1])}{const[u,r]=To.plinth.at,[l,i]=To.plinth.face,v=Math.hypot(l,i)||1,x=l/v,w=i/v,m=-w,z=x,M=i0(u,r),y=To.plinth.width,b=To.plinth.height,S=To.plinth.depth;v0(t,u,r,m,z,y,S,M-.3,M+b,M),v0(s,u,r,m,z,y-.16,S-.16,M-.3,M+b-.06,M),v0(t,u,r,m,z,y+.08,S+.08,M+b,M+b+.06,M),Hs(e,o,"picasso",u+x*(S*.5),r+w*(S*.5),x,w,M+b-.21,1.14,.24,.02,e.base.ceramicWhite,.012)}{const u=To.pillar,[r,l]=[-111.8,-64.1],[i,v]=u.face,x=Math.hypot(i,v)||1,w=i/x,m=v/x,z=-m,M=w,y=i0(r,l)+.22,b=.38,S=1.55;v0(s,r,l,z,M,b,b,y-.5,y+S,y),v0(s,r,l,z,M,b+.07,b+.07,y+S,y+S+.055,y);const P=r+w*(b*.5),A=l+m*(b*.5);un(e.base.ironBlack,e.base.ceramicWhite,o,P,A,z,M,w,m,y+S*.68,b*.72,.22,.018),un(e.base.ceramicWhite,e.disabledBlue,o,P,A,z,M,w,m,y+S*.48,b*.66,.13,.018)}{const u=[[-153,-43],[-138,-52],[-129,-57.1],[-121.6,-61.2],[-119.9,-62.28],[-118.4,-63.2],[-117.1,-64.15],[-115.8,-65.25],[-113.6,-66.3]];for(let q=0;q+1<u.length;q++){const I=u[q],T=u[q+1],E=i0(I[0],I[1]),R=i0(T[0],T[1]),W=E+2.05,D=R+2.05;re(t,I,T,.26,E-.35,W,R-.35,D,Math.min(E,R)),ze(t,I,T,.32,W,D,.07),He(s,I,T,.26,E-.35,W,R-.35,D)}const r=To.juanGrisMouth,[l,i]=r.plaque.face,v=-i,x=l,[w,m]=r.plaque.at,z=i0(w,m);Hs(e,o,"juangris",w+l*.13,m+i*.13,l,i,z+r.plaque.y+.14,r.plaque.width,r.plaque.height,.025,e.base.ceramicWhite,.012);const[M,y]=r.planter.at,b=i0(M,y);v0(t,M,y,v,x,r.planter.width,r.planter.depth,b-.25,b+r.planter.height,b),v0(o(e.base.soil),M,y,v,x,r.planter.width-.14,r.planter.depth-.14,b+r.planter.height-.04,b+r.planter.height+.02);const[S,P]=r.cctv.at,A=i0(S,P),G=o(e.base.steel);_0(G,At(S,A-.2,P),At(S,A+r.cctv.poleHeight+.6,P),.025,.022,8),v0(o(e.base.painted),S+l*.1,P+i*.1,v,x,.14,.16,A+r.cctv.poleHeight+.48,A+r.cctv.poleHeight+.6)}{const u=o(e.base.ironBlack),r=o(e.base.glass),l=[-108.34,-73.47],i=.918,v=-.397,x=-.397,w=-.918,m=-x,z=-w,M=(O,J)=>[l[0]+i*O+x*J,l[1]+v*O+w*J],y=M(4,4.4),b=M(30.5,4.4),S=i0(y[0],y[1]),P=i0(b[0],b[1]);re(t,y,b,.26,S-.7,S+1.25,P-.7,P+1.25,Math.min(S,P)),ze(t,y,b,.32,S+1.25,P+1.25,.06),He(s,y,b,.26,S-.7,S+1.25,P-.7,P+1.25);const A=M(17.5,11.05),G=i0(A[0],A[1]),q=24,I=8.5,T=7.4;v0(t,A[0],A[1],i,v,q,I,G-1,G+T,G),v0(s,A[0],A[1],i,v,q-.32,I-.32,G-1,G+T-.1,G);const E=M(17.5-q*.5,6.8),R=M(17.5+q*.5,6.8),W=M(17.5-q*.5,15.3),D=M(17.5+q*.5,15.3),_=G+T+.42;for(const[O,J]of[[E,R],[R,D],[D,W],[W,E]])re(t,O,J,.3,G+T-.05,_),ze(t,O,J,.38,_,_,.07);const L=M(25.2,11.4),C=T+1.35;v0(t,L[0],L[1],i,v,7.2,7.6,G+T-.2,G+C,G),v0(t,L[0],L[1],i,v,7.46,7.86,G+C,G+C+.08,G);const N=M(22.6,6.8),H=i0(N[0],N[1]);v0(u,N[0]+m*.03,N[1]+z*.03,i,v,2.35,.08,H-.05,H+2.55),v0(t,N[0]+m*.08,N[1]+z*.08,i,v,2.65,.14,H+2.55,H+2.75),v0(u,N[0]+m*.03,N[1]+z*.03,i,v,1.85,.08,H+3.45,H+5.75),v0(r,N[0]+m*.05,N[1]+z*.05,i,v,1.68,.04,H+3.5,H+5.68),v0(t,N[0]+m*.34,N[1]+z*.34,i,v,2.25,.68,H+3.28,H+3.45);const V=[N[0]-i*1.05+m*.62,N[1]-v*1.05+z*.62],B=[N[0]+i*1.05+m*.62,N[1]+v*1.05+z*.62];_0(u,At(V[0],H+4.42,V[1]),At(B[0],H+4.42,B[1]),.022,.022,6);for(let O=0;O<=6;O++){const J=O/6,h0=t0(V[0],B[0],J),x0=t0(V[1],B[1],J);_0(u,At(h0,H+3.45,x0),At(h0,H+4.42,x0),.012,.012,5)}for(const O of[10.5,16.5]){const J=M(O,6.8);Tn(e,o,J[0],J[1],i,v,m,z,G+4.15,1.25,1.35,.16)}}}function s3(e,o,t){const s=o(e.plaster),n=o(e.binDado),a=o(e.concrete),c=o(e.base.timberGreen),h=o(e.base.ironGreen),f=o(e.base.ironBlack),d=o(e.base.steel),p=o(e.base.lifeRing),g=o(e.base.glass),u=o(e.base.painted),r=Be.binYard,l=r.front[0],i=r.front[1],v=r.northEnd[1],x=r.southEnd[1],w=r.roadFace[0],m=r.roadFace[1],z=i0((l[0]+i[0])*.5,(l[1]+i[1])*.5),M=z+2.65,y=r.thickness;po(a,a,[l,i,v,w,m],z-.3,z+.02,[],z);{const[P,A]=qe(-11,-1.6),[G,q]=qe(-3,-1.6);re(f,[P,A],[G,q],.12,z-.02,z+.03)}const S=(P,A,G)=>{const q=Math.hypot(A[0]-P[0],A[1]-P[1])||1;return[P[0]+(A[0]-P[0])*G/q,P[1]+(A[1]-P[1])*G/q]};{const P=Math.hypot(i[0]-l[0],i[1]-l[1]),A=(i[0]-l[0])/P,G=(i[1]-l[1])/P,q=G,I=-A,T=r.doorway.at-r.doorway.width*.5,E=r.doorway.at+r.doorway.width*.5,R=z+r.doorway.height,W=S(l,i,T),D=S(l,i,E);re(t,l,W,y,z-.3,M,z-.3,M,z,t,n),re(t,D,i,y,z-.3,M,z-.3,M,z,t,n),re(t,W,D,y,R,M,R,M,z,t,n),ze(t,l,i,y+.06,M,M,.07),He(s,l,W,y,z-.3,M),He(s,D,i,y,z-.3,M),He(s,W,D,y,R,M);const _=S(l,i,r.doorway.at);v0(f,_[0],_[1],A,G,r.doorway.width,.08,z-.05,R);for(const C of[-1,1]){const N=C*(r.doorway.width*.25);v0(c,_[0]+A*N+q*.03,_[1]+G*N+I*.03,A,G,r.doorway.width*.48,.05,z+.02,R-.02),v0(d,_[0]+A*(C*.08)+q*.065,_[1]+G*(C*.08)+I*.065,A,G,.025,.035,z+.95,z+1.15)}const L=(C,N)=>{const[H,V]=S(l,i,C);return[H+q*(y*.5),V+I*(y*.5),z+N]};{const[C,N,H]=L(5.5,1.93);Hs(e,o,"rubbish",C,N,q,I,H,.72,.92,.026,e.base.steel,.018)}{const[C,N,H]=L(7.6,1.69);Hs(e,o,"moto-p",C,N,q,I,H,.54,.54,.022,e.base.ceramicWhite,.008)}{const[C,N,H]=L(8.9,1.28);v0(p,C+q*.09,N+I*.09,A,G,.37,.18,H-.38,H+.38),v0(g,C+q*.185,N+I*.185,A,G,.16,.02,H+.04,H+.24);const[V,B,O]=L(8.95,2.06);Hs(e,o,"extintor",V,B,q,I,O,.26,.34,.022,e.base.ceramicWhite,.008)}for(const C of[6.3,7.35,8.4]){const[N,H]=S(l,i,C),V=i0(N,H),B=.76,O=.16,J=N+q*(y*.5),h0=H+I*(y*.5);v0(f,J+q*.009,h0+I*.009,A,G,B,.02,V+.005,V+O),v0(t,J+q*.02,h0+I*.02,A,G,B+.16,.032,V+O,V+O+.04);for(const x0 of[-1,1])v0(t,J+A*(x0*(B*.5+.045))+q*.02,h0+G*(x0*(B*.5+.045))+I*.02,A,G,.09,.032,V-.02,V+O+.04)}{const[C,N,H]=L(3.24,1.97);v0(u,C+q*.06,N+I*.06,A,G,.3,.12,H-.23,H+.23),v0(p,C+q*.115,N+I*.115,A,G,.2,.02,H-.15,H+.15)}{const[C,N]=S(l,i,9.1);v0(t,C+q*(y*.5+.25),N+I*(y*.5+.25),A,G,1,.5,z-.25,z+.45,z),v0(o(e.base.soil),C+q*(y*.5+.25),N+I*(y*.5+.25),A,G,.86,.36,z+.41,z+.46)}}{const P=Math.min(i0(i[0],i[1]),i0(v[0],v[1]));re(t,i,v,y,P-.3,M,P-.3,M,z,t,n),ze(t,i,v,y+.06,M,M,.07),He(s,i,v,y,P-.3,M)}{const P=i0(l[0],l[1]),A=i0(x[0],x[1]);re(t,l,x,y,P-.3,M,A-.3,M,z,n,t),ze(t,l,x,y+.06,M,M,.07),He(s,l,x,y,P-.3,M,A-.3,M)}{const P=w[0]-v[0],A=w[1]-v[1],G=Math.hypot(P,A),q=P/G,I=A/G,T=-I,E=q,R=[v[0]+T*.16,v[1]+E*.16],W=[w[0]+T*.16,w[1]+E*.16];re(n,R,W,.06,z-.05,Math.min(M,qo(mo.wall.top)),z-.05,Math.min(M,qo(mo.wall.top)),z,n,n);const[D,_]=qe(-.75,-.2);un(e.base.ironBlack,e.base.ceramicWhite,o,D,_,q,I,T,E,z+1.45,.7,.68)}{const P=Math.hypot(m[0]-w[0],m[1]-w[1]),A=(m[0]-w[0])/P,G=(m[1]-w[1])/P,q=G,I=-A,T=Math.min(i0(w[0],w[1]),i0(m[0],m[1])),E=r.streetDoor,R=Math.max(.02,E.at-E.width*.5),W=Math.min(P-.02,E.at+E.width*.5),D=S(w,m,R),_=S(w,m,W),L=T+E.height;R>.05&&(re(t,w,D,y,T-.3,M,T-.3,M,z,t,n),He(s,w,D,y,T-.3,M)),P-W>.05&&(re(t,_,m,y,T-.3,M,T-.3,M,z,t,n),He(s,_,m,y,T-.3,M)),re(t,D,_,y,L,M,L,M,z,t,n),ze(t,w,m,y+.06,M,M,.07),He(s,D,_,y,L,M);const C=S(w,m,E.at);v0(f,C[0],C[1],A,G,E.width,.08,T-.05,L),v0(c,C[0]+q*(y*.5+.04),C[1]+I*(y*.5+.04),A,G,E.width+.1,.06,T+.02,L+.02);for(let B=-3;B<=3;B++){const O=B*(E.width/7);v0(h,C[0]+A*O+q*(y*.5+.075),C[1]+G*O+I*(y*.5+.075),A,G,.03,.018,T+.04,L)}const N=[w[0]-A*1.65+q*(y*.5+.09),w[1]-G*1.65+I*(y*.5+.09)],H=[m[0]-A*.35+q*(y*.5+.09),m[1]-G*.35+I*(y*.5+.09)];re(f,N,H,.14,L+.02,L+.14);for(const B of[-.52,.52])v0(d,C[0]+A*B+q*(y*.5+.08),C[1]+G*B+I*(y*.5+.08),A,G,.09,.08,L-.04,L+.09);const V=S(w,m,1.9);v0(u,V[0]+q*(y*.5+.04),V[1]+I*(y*.5+.04),A,G,.14,.08,T+1.15,T+1.38),v0(f,V[0]+q*(y*.5+.07),V[1]+I*(y*.5+.07),A,G,.16,.14,T+2.38,T+2.52)}{const P=l,A=[-41.6,30.35],G=i0(P[0],P[1]),q=i0(A[0],A[1]),I=2.05,T=1.55;re(t,P,A,.24,G-.3,G+I,q-.3,q+T,Math.min(G,q)),ze(t,P,A,.3,G+I,q+T,.07),He(s,P,A,.24,G-.3,G+I,q-.3,q+T);const E=A[0]-P[0],R=A[1]-P[1],W=Math.hypot(E,R),D=E/W,_=R/W,L=-_,C=D,N=o(e.base.pot),H=o(e.base.soil),V=o(e.leaf);V.seed=.65;for(let B=0;B<5;B++){const O=.14+B*.18,J=t0(P[0],A[0],O)+L*.2,h0=t0(P[1],A[1],O)+C*.2,m0=i0(J,h0)+1.05+B%2*.26;v0(N,J,h0,D,_,.2,.16,m0-.16,m0-.04),v0(N,J,h0,D,_,.26,.2,m0-.04,m0+.06),v0(H,J,h0,D,_,.21,.15,m0+.04,m0+.08),v0(V,J+L*.02,h0+C*.02,D,_,.24,.18,m0+.07,m0+.24)}}}function n3(e,o,t){const s=o(e.plaster),n=o(e.base.roof),a=o(e.maroonMetal),c=o(e.base.ironBlack),h=o(e.base.ironGreen),f=o(e.greyBin),d=o(e.base.steel),p=o(e.base.timberDark),g=o(e.base.timberBench),u=o(e.base.painted),r=Be.recess.points,l=qo(Be.recess.top);for(let i=0;i+1<r.length;i++){const v=r[i],x=r[i+1],w=i0(v[0],v[1]),m=i0(x[0],x[1]);re(t,v,x,Be.recess.thickness,w-.3,l,m-.3,l,Math.min(w,m)),ze(t,v,x,Be.recess.thickness+.06,l,l,.07)}{const i=r[0],v=r[1],x=v[0]-i[0],w=v[1]-i[1],m=Math.hypot(x,w),z=x/m,M=w/m,y=M,b=-z,S=[i[0]+z*.65+y*.34,i[1]+M*.65+b*.34],P=[v[0]-z*.75+y*.34,v[1]-M*.75+b*.34],A=i0(S[0],S[1])+.12,G=i0(P[0],P[1])+.12,q=.44;re(t,S,P,.42,A-.3,A+q,G-.3,G+q,Math.min(A,G)),ze(t,S,P,.5,A+q,G+q,.07),He(s,S,P,.42,A-.3,A+q,G-.3,G+q);for(const I of[.16,.22]){const T=i[0]+z*.155+y*I,E=i[1]+M*.155+b*I;_0(u,At(T,A-.1,E),At(T,l-.04,E),.02,.02,8)}}{const i=Be.buildings[0],v=i.ring,x=qo(i.top),w=ss(v),[m,z]=vn(v),M=i0(m,z)+.12;po(s,s,v,w-.3,x,[],M);const y=Ko(No(v),!0),b=y.map(([O,J])=>{const h0=O-m,x0=J-z,m0=Math.hypot(h0,x0)||1;return[O+h0/m0*.18,J+x0/m0*.18]}),S=y.map(([O,J])=>[t0(O,m,.32),t0(J,z,.32)]);po(n,n,b,x-.06,x+.05);for(let O=0;O<b.length;O++){const J=(O+1)%b.length;n.quad(bt(b[J][0],x+.05,b[J][1]),bt(b[O][0],x+.05,b[O][1]),bt(S[O][0],x+.24,S[O][1]),bt(S[J][0],x+.24,S[J][1]))}n.horizontal(S,x+.24,!0);const P=v[3],A=v[2],G=A[0]-P[0],q=A[1]-P[1],I=Math.hypot(G,q),T=G/I,E=q/I,R=E,W=-T,D=Math.min(i0(P[0],P[1]),i0(A[0],A[1]))+.12,_=(O,J,h0,x0)=>{const m0=P[0]+T*O,G0=P[1]+E*O,F0=Math.min(D+h0,x-.16);v0(c,m0+R*.02,G0+W*.02,T,E,J+.08,.05,D,F0+.04,D),v0(a,m0+R*.036,G0+W*.036,T,E,J,.04,D+.02,F0,D),x0&&v0(c,m0+R*.058,G0+W*.058,T,E,.03,.02,D+.02,F0),un(e.base.ironBlack,e.yellowBin,o,m0+T*(J*.26)+R*.055,G0+E*(J*.26)+W*.055,T,E,R,W,(D+F0)*.56,.18,.22,.018)};_(1.42,1.78,2.04,!0),_(3.38,.94,1.88,!1);const L=v[0],C=v[1],N=1.15,H=8,V=[.06,.35,.65,.94],B=[];for(const O of V){const J=[t0(P[0],A[0],O),t0(P[1],A[1],O)],h0=[t0(L[0],C[0],O),t0(L[1],C[1],O)],x0=[];for(let m0=0;m0<=H;m0++){const G0=m0/H,F0=x+.1+Math.sin(G0*Math.PI)*N;x0.push(At(t0(J[0],h0[0],G0),F0,t0(J[1],h0[1],G0)))}B.push(x0);for(let m0=0;m0<H;m0++)_0(h,x0[m0],x0[m0+1],.018,.018,6)}for(let O=1;O<H;O++)for(let J=0;J+1<B.length;J++)_0(h,B[J][O],B[J+1][O],.01,.01,5)}{const[i,v]=Be.serviceGate.points,x=Math.min(i0(i[0],i[1]),i0(v[0],v[1]))+.12,w=x+Be.serviceGate.height,m=v[0]-i[0],z=v[1]-i[1],M=Math.hypot(m,z),y=m/M,b=z/M,S=b,P=-y,A=(i[0]+v[0])*.5,G=(i[1]+v[1])*.5;v0(f,A,G,y,b,M,.08,x-.2,w),v0(c,A+S*.045,G+P*.045,y,b,.035,.025,x,w),v0(d,A+S*.045,G+P*.045,y,b,M+.06,.03,w-.05,w+.02)}{const i=Be.buildings[1],v=i.ring,x=qo(i.top),w=ss(v),[m,z]=vn(v),M=i0(m,z)+.12;po(s,s,v,w-.3,x,[],M);const y=Ko(No(v),!0);for(let D=0;D<y.length;D++)ze(s,y[D],y[(D+1)%y.length],.24,x,x,.06);const b=v[3],S=v[2],P=S[0]-b[0],A=S[1]-b[1],G=Math.hypot(P,A),q=P/G,I=A/G,T=I,E=-q,R=(b[0]+S[0])*.5,W=(b[1]+S[1])*.5;v0(c,R+T*.02,W+E*.02,q,I,.86,.04,M+.4,x-.25),v0(f,R+T*.036,W+E*.036,q,I,.78,.03,M+.44,x-.29)}{const[i,v]=Be.slattedGate.points,x=i0(i[0],i[1]),w=i0(v[0],v[1]),m=Be.slattedGate.height,z=v[0]-i[0],M=v[1]-i[1],y=Math.hypot(z,M),b=z/y,S=M/y,P=S,A=-b;re(p,i,v,.08,x-.3,x+m,w-.3,w+m);const G=4;for(let I=0;I<=G;I++){const T=I/G,E=t0(i[0],v[0],T),R=t0(i[1],v[1],T),W=t0(x,w,T);v0(c,E,R,b,S,.09,.14,W-.3,W+m+.04)}const q=15;for(let I=0;I<q;I++){const T=.12+I/q*(m-.2),E=[i[0]+P*.055,i[1]+A*.055],R=[v[0]+P*.055,v[1]+A*.055];re(g,E,R,.03,x+T,x+T+.09,w+T,w+T+.09)}}}function a3(e,o,t){const s=o(e.plaster),n=o(e.base.roof),a=o(e.base.terracotta),c=o(e.sandstone),h=o(e.concrete),f=o(e.base.ironBlack),d=o(e.base.ironGreen),p=o(e.base.steel),g=o(e.base.glass),u=o(e.base.timberDark),r=o(e.breezeBlock),l=kc.buildings,i=M=>l.find(y=>y.id===M),v=Be.hotelWing.ring,x=qo(Be.hotelWing.top),w=ss(v);po(t,n,v,w-.35,x,[],w),pn(s,v,w-.35,x,.14);{const M=v[2],y=v[1],b=y[0]-M[0],S=y[1]-M[1],P=Math.hypot(b,S),A=b/P,G=S/P,q=-G,I=A;v0(a,(M[0]+y[0])*.5+q*.08,(M[1]+y[1])*.5+I*.08,A,G,P+.2,.24,x-.14,x+.08);{const W=[M[0]+A*6+q*.14,M[1]+G*6+I*.14],D=[M[0]+A*27+q*.14,M[1]+G*27+I*.14],_=i0(W[0],W[1]),L=i0(D[0],D[1]);re(c,W,D,.26,_-.3,_+.72,L-.3,L+.72,Math.min(_,L)),ze(h,W,D,.32,_+.72,L+.72,.05)}const T=Da.features.find(W=>W.id==="picasso-stone-plinth");if(T){const[W,D]=T.points,_=i0(W[0],W[1]),L=i0(D[0],D[1]);re(c,W,D,.24,_-.3,_+T.height,L-.3,L+T.height,Math.min(_,L)),ze(h,W,D,.3,_+T.height,L+T.height,.05)}{const W=Da.ramp.ring,D=ss(W),_=D+Da.ramp.rise,L=W[0],C=W[1],N=W[3],H=4;for(let O=0;O<H;O++){const J=O/H,h0=(O+1)/H,x0=t0(D+.16,_,h0),m0=[t0(L[0],C[0],J),t0(L[1],C[1],J)],G0=[t0(L[0],C[0],h0),t0(L[1],C[1],h0)],F0=[t0(N[0],W[2][0],h0),t0(N[1],W[2][1],h0)],B0=[t0(N[0],W[2][0],J),t0(N[1],W[2][1],J)];ro(h,[bt(m0[0],x0,m0[1]),bt(B0[0],x0,B0[1]),bt(F0[0],x0,F0[1]),bt(G0[0],x0,G0[1])],0,D-.25)}const V=At(L[0],D+.96,L[1]),B=At(C[0],_+.96,C[1]);_0(f,V,B,.02,.02,8),_0(f,At(L[0],D+.52,L[1]),At(C[0],_+.52,C[1]),.014,.014,6);for(let O=0;O<=3;O++){const J=O/3,h0=t0(L[0],C[0],J),x0=t0(L[1],C[1],J),m0=t0(D,_,J);_0(f,At(h0,m0-.1,x0),At(h0,m0+.96,x0),.018,.018,6)}}const E=I,R=-q;for(const W of[10,13.8,17.6,21.4,25.2,29,32.8,36.6]){const D=M[0]+A*W,_=M[1]+G*W,L=x-1.06,C=1.65,N=1.1,H=C*.5,V=N*.5;v0(t,D+q*.032,_+I*.032,A,G,C+.14,.06,L+V,L+V+.055),v0(t,D+q*.032,_+I*.032,A,G,C+.14,.06,L-V-.055,L-V);for(const J of[-1,1])v0(t,D+A*(J*(H+.035))+q*.032,_+G*(J*(H+.035))+I*.032,A,G,.07,.06,L-V,L+V);const B=D+q*.024,O=_+I*.024;r.quadUV(bt(B-E*H,L-V,O-R*H),bt(B+E*H,L-V,O+R*H),bt(B+E*H,L+V,O+R*H),bt(B-E*H,L+V,O-R*H),[0,0],[C,0],[C,N],[0,N])}{const _=i0(-18.6,36.2),L=5.25;v0(h,-18.6,36.2,A,G,.34,.34,_-.2,_+.18),_0(d,At(-18.6,_+.14,36.2),At(-18.6,_+1.4,36.2),.07,.056,8),_0(p,At(-18.6,_+1.38,36.2),At(-18.6,_+L,36.2),.054,.038,8);const C=At(-18.6+q*.85,_+L+.24,36.2+I*.85);_0(p,At(-18.6,_+L-.06,36.2),C,.024,.018,6),v0(f,C.x+q*.14,C.z+I*.14,A,G,.22,.36,C.y-.04,C.y+.06),v0(o(e.base.ceramicWhite),C.x+q*.14,C.z+I*.14,A,G,.16,.26,C.y-.06,C.y-.035)}}const m=i("6465301UF1366N_part2");if(m){const M=m.ring,y=ss(M),b=qo(3.15);po(t,t,M,y-.35,b,[],y),pn(s,M,y-.35,b,.14);const S=Ko(No(M),!0),[P,A]=vn(S),G=S.map(([T,E])=>{const R=T-P,W=E-A,D=Math.hypot(R,W)||1;return[T+R/D*.34,E+W/D*.34]});po(t,h,G,b-.18,b+.06);const q=M[7],I=M[0];_0(p,At(q[0],b+.95,q[1]),At(I[0],b+.95,I[1]),.02,.02,6);for(let T=0;T<=5;T++){const E=T/5,R=t0(q[0],I[0],E),W=t0(q[1],I[1],E);_0(p,At(R,b,W),At(R,b+.95,W),.016,.016,6)}if(S.length>=4){const T=S[2],E=S[3],R=E[0]-T[0],W=E[1]-T[1],D=Math.hypot(R,W)||1,_=R/D,L=W/D,C=W/D,N=-R/D;{const H=t0(T[0],E[0],.35),V=t0(T[1],E[1],.35),B=i0(H,V),O=1.56,J=2.08;v0(f,H+C*.018,V+N*.018,_,L,O+.08,.036,B-.05,B+J+.04),v0(p,H+C*.032,V+N*.032,_,L,O,.032,B+.01,B+J-.01);const h0=11;for(let x0=0;x0<h0;x0++){const m0=t0(-O*.46,O*.46,x0/(h0-1));v0(x0%2===0?o(e.base.painted):p,H+_*m0+C*.052,V+L*m0+N*.052,_,L,.045,.016,B+.03,B+J-.03)}v0(f,H+C*.058,V+N*.058,_,L,.024,.016,B+.02,B+J-.02),v0(f,H+_*.08+C*.068,V+L*.08+N*.068,_,L,.035,.03,B+.96,B+1.12)}{const H=t0(T[0],E[0],.78),V=t0(T[1],E[1],.78),B=i0(H,V),O=.72,J=.86,h0=B+.52;v0(f,H+C*.018,V+N*.018,_,L,O+.05,.034,h0-.025,h0+J+.025);for(let x0=0;x0<9;x0++){const m0=t0(h0+.05,h0+J-.05,x0/8);v0(p,H+C*.038,V+N*.038,_,L,O-.02,.022,m0-.018,m0+.018)}}}{const T=zo.ax,E=zo.az;wr(e,o,-10.1,49.2,T,E,1.38,1.04,1.34),wr(e,o,-9.1,50.6,T,E,1.38,1.04,1.34)}}const z=i("6465301UF1366N_part4");if(z){const M=z.ring,y=ss(M),b=qo(12.8);po(t,h,M,y-.4,b,[],y),pn(s,M,y-.4,b,.16);const S=Ko(No(M),!0);for(let R=0;R<S.length;R++){const W=S[R],D=S[(R+1)%S.length];re(t,W,D,.32,b-.05,b+.55),ze(a,W,D,.4,b+.55,b+.55,.08)}const P=(R,W,D,_,L,C)=>{const N=W[0]-R[0],H=W[1]-R[1],V=Math.hypot(N,H),B=N/V,O=H/V,J=[qo(4.1),qo(6.95),qo(9.8)],h0=(V-1.6)/L;for(const G0 of J){const F0=(R[0]+W[0])*.5+D*(C*.5),B0=(R[1]+W[1])*.5+_*(C*.5);v0(t,F0,B0,B,O,V-.25,C,G0-.24,G0),v0(h,F0,B0,B,O,V-.4,C-.08,G0-.27,G0-.235);const rt=G0+.09,w0=G0+1.04,nt=R[0]+B*.3+D*(C-.06),lt=R[1]+O*.3+_*(C-.06),E0=W[0]-B*.3+D*(C-.06),b0=W[1]-O*.3+_*(C-.06);_0(p,At(nt,w0,lt),At(E0,w0,b0),.024,.024,6),_0(p,At(nt,rt,lt),At(E0,rt,b0),.016,.016,6);const ht=Math.floor((V-.6)/.28);for(let Y0=0;Y0<=ht;Y0++){const W0=Y0/ht,K0=t0(nt,E0,W0),j0=t0(lt,b0,W0),U=Y0%12===0?.02:.01;_0(p,At(K0,G0,j0),At(K0,w0,j0),U,U,4)}for(let Y0=0;Y0<=L;Y0++){const W0=.8+Y0*h0,K0=R[0]+B*W0+D*(C*.48),j0=R[1]+O*W0+_*(C*.48);if(v0(t,K0,j0,B,O,.2,C*.94,G0,G0+2.68),v0(s,K0,j0,B,O,.05,C*.75,G0+.06,G0+2.55),Y0<L){const U=.8+(Y0+.5)*h0,Y=R[0]+B*U,K=R[1]+O*U,Q=h0*.74;v0(h,Y+D*.018,K+_*.018,B,O,h0-.22,.035,G0,G0+2.64),v0(f,Y+D*.032,K+_*.032,B,O,Q+.04,.04,G0+.01,G0+2.24),v0(g,Y+D*.056,K+_*.056,B,O,Q-.04,.025,G0+.04,G0+2.19),v0(u,Y+D*.072,K+_*.072,B,O,Q+.06,.055,G0+2.18,G0+2.25),v0(u,Y+D*.072,K+_*.072,B,O,Q+.06,.055,G0,G0+.05);for(const p0 of[-.5,-.16,.16,.5])v0(u,Y+B*(p0*Q)+D*.074,K+O*(p0*Q)+_*.074,B,O,.052,.055,G0+.04,G0+2.2)}}}const x0=(R[0]+W[0])*.5+D*(C*.52),m0=(R[1]+W[1])*.5+_*(C*.52);v0(t,x0,m0,B,O,V-.15,C+.12,b-.26,b),v0(h,x0,m0,B,O,V-.3,C,b-.29,b-.255)},A=[-20.86,10.89],G=[11.55,48.76],q=Math.hypot(G[0]-A[0],G[1]-A[1]);P(A,G,-37.87/q,(G[0]-A[0])/q,11,1.65);const I=[-20,10.16],T=[-9.34,1.2],E=Math.hypot(T[0]-I[0],T[1]-I[1]);P(I,T,(T[1]-I[1])/E,-10.66/E,3,1.35)}}function c3(e,o,t){const s=o(e.plaster),n=o(e.base.terracotta),a=o(e.base.ironBlack),c=o(e.base.steel),h=o(e.base.painted),f=o(e.base.timberDark),d=o(e.base.awning);{const[p,g]=Ps.tower.centre,u=Ps.tower.turn*Math.PI/180,r=Math.cos(u),l=Math.sin(u),i=qo(Ps.tower.top),v=i0(p,g),x=v-.55,w=2.7*.5,m=2.15*.5,z=(E,R,W)=>[p+E*r-R*l,W,g+E*l+R*r],M=[[-1,-1],[1,-1],[1,1],[-1,1]],y=M.map(([E,R])=>z(E*w,R*w,x)),b=M.map(([E,R])=>z(E*m,R*m,i));for(let E=0;E<4;E++){const R=(E+1)%4;t.quadUV(y[R],y[E],b[E],b[R],[0,x-v],[2.7,x-v],[2.42,i-v],[.28,i-v])}t.quad(b[0],b[3],b[2],b[1]),t.quad(y[0],y[1],y[2],y[3]),v0(s,p,g,r,l,1.85,1.85,x,i-.12,v),v0(t,p,g,r,l,2.3,2.3,i-.16,i+.06);const S=i-1.56,P=i-.34,A=((S+P)*.5-x)/(i-x),G=t0(w,m,A),q=[{nx:l,nz:-r,tx:r,tz:l},{nx:r,nz:l,tx:-l,tz:r},{nx:-l,nz:r,tx:-r,tz:-l},{nx:-r,nz:-l,tx:l,tz:-r}];for(const E of q)for(const R of[-.36,0,.36]){const W=p+E.nx*(G+.012)+E.tx*R,D=g+E.nz*(G+.012)+E.tz*R;v0(a,W+E.nx*.008,D+E.nz*.008,E.tx,E.tz,.13,.036,S,P);for(const _ of[-1,1])v0(t,W+E.tx*(_*.088)+E.nx*.032,D+E.tz*(_*.088)+E.nz*.032,E.tx,E.tz,.048,.075,S-.04,P+.04);v0(t,W+E.nx*.034,D+E.nz*.034,E.tx,E.tz,.224,.078,P,P+.05),v0(t,W+E.nx*.034,D+E.nz*.034,E.tx,E.tz,.224,.078,S-.05,S)}const I=i+2.85;v0(c,p,g,r,l,.24,.24,i+.04,i+.12),_0(c,At(p,i+.06,g),At(p,I,g),.032,.018,8);const T=(E,R,W,D,_)=>{const L=-W,C=R;_0(c,At(p-R*D*.4,E,g-W*D*.4),At(p+R*D*.6,E,g+W*D*.6),.014,.012,6);for(let N=0;N<_;N++){const H=N/(_-1),V=p+R*t0(-D*.38,D*.56,H),B=g+W*t0(-D*.38,D*.56,H),O=t0(.44,.19,H);_0(c,At(V-L*O,E,B-C*O),At(V+L*O,E,B+C*O),.009,.009,5)}};T(i+1.88,r,l,1.35,6),T(i+2.58,-l,r,1.05,5)}{const p=m1.ninetyMiles,g=p.ring,u=qo(p.top),r=ss(g);po(t,t,g,r-.55,u,[],r),pn(s,g,r-.55,u,.14);const l=Ko(No(g),!0);for(let E=0;E<l.length;E++){const R=l[E],W=l[(E+1)%l.length];ze(t,R,W,.28,u,u,.08)}const i=g[0],v=g[1],x=v[0]-i[0],w=v[1]-i[1],m=Math.hypot(x,w),z=x/m,M=w/m,[y,b]=vn(g);let S=w/m,P=-x/m;((i[0]+v[0])*.5-y)*S+((i[1]+v[1])*.5-b)*P<0&&(S=-S,P=-P);const A=m1.sign,G=i[0]+z*A.along,q=i[1]+M*A.along;Hs(e,o,"90miles",G,q,S,P,u-A.below-A.height*.5,A.width,A.height,.032,e.base.ironBlack,.02);const I=[[-7.33,64.06],[-4.2,68.4],[-.2,72.1],[5.41,78.23]],T=[2.45,2.2,2];for(let E=0;E+1<I.length;E++){const R=I[E],W=I[E+1],D=i0(R[0],R[1]),_=i0(W[0],W[1]),L=T[E];re(t,R,W,.26,D-.55,D+L,_-.55,_+L,Math.min(D,_)),ze(t,R,W,.32,D+L,_+L,.07),He(s,R,W,.26,D-.55,D+L,_-.55,_+L);const C=W[0]-R[0],N=W[1]-R[1],H=Math.hypot(C,N),V=C/H,B=N/H,O=B,J=-V,h0=(R[0]+W[0])*.5,x0=(R[1]+W[1])*.5,m0=(D+_)*.5;if(E===0){v0(a,h0+O*.132,x0+J*.132,V,B,1.42,.045,m0-.08,m0+2.1);for(const lt of[-1,1])v0(h,h0+V*(lt*.33)+O*.15,x0+B*(lt*.33)+J*.15,V,B,.62,.036,m0-.02,m0+2.04);v0(t,h0+O*.165,x0+J*.165,V,B,1.56,.075,m0+2.1,m0+2.2);const G0=1.45,F0=.98,B0=[h0-V*G0+O*.14,x0-B*G0+J*.14],rt=[h0+V*G0+O*.14,x0+B*G0+J*.14],w0=[rt[0]+O*F0,rt[1]+J*F0],nt=[B0[0]+O*F0,B0[1]+J*F0];ro(d,[bt(B0[0],m0+2.38,B0[1]),bt(rt[0],m0+2.38,rt[1]),bt(w0[0],m0+2.04,w0[1]),bt(nt[0],m0+2.04,nt[1])],.055),re(d,nt,w0,.035,m0+1.88,m0+2.04),_0(a,At(nt[0],m0+2,nt[1]),At(w0[0],m0+2,w0[1]),.018,.018,6);for(const[lt,E0]of[[B0,nt],[rt,w0]])_0(a,At(lt[0],m0+2.06,lt[1]),At(E0[0],m0+2,E0[1]),.014,.014,6),_0(a,At(lt[0],m0+1.72,lt[1]),At(E0[0],m0+2,E0[1]),.012,.012,6)}else E===1&&(v0(a,h0+O*.132,x0+J*.132,V,B,1.08,.05,m0-.08,m0+1.92),v0(f,h0+O*.15,x0+J*.15,V,B,.98,.04,m0-.02,m0+1.88))}}{const p=m1.gardenWall,g=p.points;for(let u=0;u+1<g.length;u++){const r=g[u],l=g[u+1],i=i0(r[0],r[1]),v=i0(l[0],l[1]);re(t,r,l,p.thickness,i-.45,i+p.height,v-.45,v+p.height,Math.min(i,v)),ze(t,r,l,p.thickness+.06,i+p.height,v+p.height,.07),He(s,r,l,p.thickness,i-.45,i+p.height,v-.45,v+p.height)}for(const u of[g[0],g[g.length-1]]){const r=i0(u[0],u[1]);v0(t,u[0],u[1],1,0,.34,.34,r-.45,r+p.height+.12,r),v0(n,u[0],u[1],1,0,.4,.4,r+p.height+.12,r+p.height+.18)}}}function r3(e,o,t){const s=o(e.plaster),n=o(e.base.terracotta),a=o(e.concrete),c=o(e.sandstone),h=o(e.base.ironGreen),f=o(e.base.ironBlack),d=o(e.base.painted);{const g=Ps.eastTerrace,u=g.ring,r=[u[2],u[1],u[0]];for(let D=0;D+1<r.length;D++){const _=r[D],L=r[D+1],C=Math.hypot(L[0]-_[0],L[1]-_[1]),N=Math.max(1,Math.round(C/5));for(let H=0;H<N;H++){const V=[t0(_[0],L[0],H/N),t0(_[1],L[1],H/N)],B=[t0(_[0],L[0],(H+1)/N),t0(_[1],L[1],(H+1)/N)],O=i0(V[0],V[1]),J=i0(B[0],B[1]);re(t,V,B,g.wallThickness,O-.35,O+g.wallHeight,J-.35,J+g.wallHeight,Math.min(O,J)),ze(n,V,B,g.wallThickness+.08,O+g.wallHeight,J+g.wallHeight,.07),He(s,V,B,g.wallThickness,O-.35,O+g.wallHeight,J-.35,J+g.wallHeight)}}const l=ss(u);po(a,a,u,l-.3,l+.14);const i=kc.buildings.find(D=>D.id==="6465801UF1366N_part3"),v=u[3],x=u[4],m=(i0(v[0],v[1])+i0(x[0],x[1]))*.5+3.6;if(i){const D=ss(i.ring);po(t,t,i.ring,D-.35,m,[],D),pn(s,i.ring,D-.35,m,.14)}const z=x[0]-v[0],M=x[1]-v[1],y=Math.hypot(z,M),b=z/y,S=M/y,P=-S,A=b,G=1.8,q=.2,I=[v[0]-b*.2,v[1]-S*.2],T=[x[0]+b*.2,x[1]+S*.2],E=[T[0]+P*G,T[1]+A*G],R=[I[0]+P*G,I[1]+A*G];ro(s,[bt(I[0],m,I[1]),bt(R[0],m,R[1]),bt(E[0],m,E[1]),bt(T[0],m,T[1])],q);const W=m-q;for(let D=.9;D<=y-.5;D+=2.6){const _=[v[0]+b*D-P*.08,v[1]+S*D-A*.08],L=[v[0]+b*D+P*(G-.14),v[1]+S*D+A*(G-.14)];re(s,_,L,.22,W-.34,W+.02,W-.22,W+.02)}}const p=ts(34.65,-2.78);{const g=sc.points,u=[g[0],g[1],p],r=sc.thickness,l=(i,v,x,w,m,z,M)=>{const y=i0(i[0],i[1])+.12,b=i[0]+w*(r*.5),S=i[1]+m*(r*.5);v0(f,b+w*.012,S+m*.012,v,x,z+.08,.03,y-.04,y+M+.04),v0(t,b+w*.04,S+m*.04,v,x,z+.22,.075,y+M+.03,y+M+.13);for(const P of[-1,1]){v0(t,b+v*(P*(z*.5+.065))+w*.038,S+x*(P*(z*.5+.065))+m*.038,v,x,.09,.07,y-.04,y+M+.06);const A=b+v*(P*z*.25)+w*.025,G=S+x*(P*z*.25)+m*.025;v0(d,A,G,v,x,z*.47,.035,y,y+M);for(const[q,I]of[[.14,M*.44],[M*.52,M-.14]])v0(f,A+w*.018,G+m*.018,v,x,z*.34,.012,y+q,y+I),v0(d,A+w*.022,G+m*.022,v,x,z*.3,.014,y+q+.025,y+I-.025)}v0(f,b+w*.044,S+m*.044,v,x,.018,.012,y,y+M)};for(let i=0;i+1<u.length;i++){const v=u[i],x=u[i+1],w=x[0]-v[0],m=x[1]-v[1],z=Math.hypot(w,m),M=w/z,y=m/z,b=y,S=-M,P=Math.max(2,Math.round(z/4.2));for(let A=0;A<P;A++){const G=[t0(v[0],x[0],A/P),t0(v[1],x[1],A/P)],q=[t0(v[0],x[0],(A+1)/P),t0(v[1],x[1],(A+1)/P)],I=i0((G[0]+q[0])*.5,(G[1]+q[1])*.5),T=i===1&&A===P-1?2.38:i===1?2.22:2.12,E=I+T,R=Math.min(i0(G[0],G[1]),i0(q[0],q[1]));re(t,G,q,r,R-.45,E,R-.45,E,R),ze(t,G,q,r+.08,E,E,.08),He(s,G,q,r,R-.45,E);const W=i0(G[0],G[1]);v0(t,G[0]+b*.09,G[1]+S*.09,M,y,.38,r+.2,W-.45,E+.1,W),v0(t,G[0]+b*.09,G[1]+S*.09,M,y,.44,r+.26,E+.1,E+.16)}if(i===u.length-2){const A=i0(x[0],x[1]),G=2.46;v0(t,x[0]+b*.08,x[1]+S*.08,M,y,.46,r+.24,A-.45,A+G,A),v0(t,x[0]+b*.08,x[1]+S*.08,M,y,.52,r+.3,A+G,A+G+.08,A);const q=[x[0]-b*4.2,x[1]-S*4.2],I=i0(q[0],q[1]);re(t,x,q,.28,A-.45,A+2.25,I-.45,I+2.25,Math.min(A,I)),ze(t,x,q,.34,A+2.25,I+2.25,.07),He(s,x,q,.28,A-.45,A+2.25,I-.45,I+2.25)}i===1&&(l([t0(v[0],x[0],.72),t0(v[1],x[1],.72)],M,y,b,S,1.62,1.98),l([t0(v[0],x[0],.28),t0(v[1],x[1],.28)],M,y,b,S,1.5,1.88))}}{const g=ts(35.65,-2.92),u=[p,g,[23.2,98.8],[18.5,99.6],[11.5,102]],r=.78,l=1.38;for(let i=0;i+1<u.length;i++){const v=u[i],x=u[i+1],w=i0(v[0],v[1]),m=i0(x[0],x[1]),z=Math.min(w,m);re(c,v,x,.34,w-.4,w+r,m-.4,m+r,z),ze(a,v,x,.4,w+r,m+r,.06);const M=Math.hypot(x[0]-v[0],x[1]-v[1]),y=w+r+.06+l,b=m+r+.06+l,S=w+r+.14,P=m+r+.14;_0(h,At(v[0],y,v[1]),At(x[0],b,x[1]),.022,.022,6),_0(h,At(v[0],S,v[1]),At(x[0],P,x[1]),.018,.018,6);const A=Math.max(1,Math.round(M/2.2));for(let q=0;q<=A;q++){const I=q/A,T=t0(v[0],x[0],I),E=t0(v[1],x[1],I),R=t0(w+r+.04,m+r+.04,I),W=t0(y+.04,b+.04,I);v0(h,T,E,1,0,.055,.055,R,W)}const G=Math.max(2,Math.floor(M/.15));for(let q=1;q<G;q++){const I=q/G,T=t0(v[0],x[0],I),E=t0(v[1],x[1],I),R=t0(S,P,I),W=t0(y,b,I);_0(h,At(T,R,E),At(T,W,E),.01,.01,4)}}}}function i3(e,o,t){const s=o(e.plaster),n=o(e.base.roof),a=o(e.base.terracotta),c=o(e.concrete),h=o(e.greyBin),f=o(e.base.glass),d=o(e.base.timberDark),p=o(e.base.timber),g=o(e.azulejo),u=o(e.base.ironBlack),r=o(e.base.ironGreen),l=o(e.base.steel),i=o(e.base.lawn),v=kc.buildings;for(const x of v){if(!x.floors||x.floors<=0||!x.ring||x.ring.length<3||O5.has(x.id)||$5.has(x.id))continue;const w=No(x.ring);if(w.length<3||Math.abs(uo(w))<1)continue;const[m,z,M,y]=Gc(w),[b,S]=vn(w),P=b>=-118&&M>=-118,A=b>=-136&&S<=-25;if(!P&&!A||m>44||y<-85||z>106)continue;const G=ss(w),q=i0(b,S),I=x.floors>=5,T=x.id==="6364501UF1366S_part5",E=x.id==="6365201UF1366N_part2",R=x.id==="6265501UF1366N_part4",W=x.id==="6265501UF1366N_part5",D=I?Ve(x.floors,5,11)*3.05:R?3.45:x.floors===1?3.25:6.15,_=q+D,L=T||R||W,C=R||W||T||E||I,N=C?t:s;if(po(N,I?c:L?N:n,w,G-.45,_,x.holes??[],G),C&&pn(s,w,G-.45,_,.14),I){const H=Ko(w,!0);for(let V=0;V<H.length;V++){const B=H[V],O=H[(V+1)%H.length];re(t,B,O,.34,_-.05,_+.7),ze(t,B,O,.4,_+.7,_+.7,.07);const J=O[0]-B[0],h0=O[1]-B[1],x0=Math.hypot(J,h0);if(x0<4.5)continue;const m0=J/x0,G0=h0/x0,F0=h0/x0,B0=-J/x0,rt=Math.min(x.floors,10),w0=1.25,nt=Math.max(2,Math.floor((x0-1.2)/3.8)),lt=(x0-1.2)/nt;for(let E0=1;E0<rt;E0++){const b0=q+E0*3.05;v0(t,(B[0]+O[0])*.5+F0*(w0*.5),(B[1]+O[1])*.5+B0*(w0*.5),m0,G0,x0-.5,w0,b0-.2,b0+.04),v0(c,(B[0]+O[0])*.5+F0*(w0*.5),(B[1]+O[1])*.5+B0*(w0*.5),m0,G0,x0-.65,w0-.08,b0-.23,b0-.195);const ht=B[0]+m0*.45+F0*(w0-.06),Y0=B[1]+G0*.45+B0*(w0-.06),W0=O[0]-m0*.45+F0*(w0-.06),K0=O[1]-G0*.45+B0*(w0-.06);_0(l,At(ht,b0+1.04,Y0),At(W0,b0+1.04,K0),.022,.022,5),_0(l,At(ht,b0+.12,Y0),At(W0,b0+.12,K0),.015,.015,5);const j0=Math.max(4,Math.floor((x0-.9)/.55));for(let U=0;U<=j0;U++){const Y=U/j0,K=t0(ht,W0,Y),Q=t0(Y0,K0,Y);_0(l,At(K,b0+.04,Q),At(K,b0+1.04,Q),.011,.011,4)}for(let U=0;U<=nt;U++){const Y=.6+U*lt;if(v0(t,B[0]+m0*Y+F0*(w0*.48),B[1]+G0*Y+B0*(w0*.48),m0,G0,.18,w0*.92,b0+.04,b0+2.86),U<nt){const K=.6+(U+.5)*lt,Q=B[0]+m0*K,p0=B[1]+G0*K,Z=lt*.72;v0(c,Q+F0*.016,p0+B0*.016,m0,G0,lt-.2,.032,b0+.04,b0+2.8),v0(u,Q+F0*.03,p0+B0*.03,m0,G0,Z,.036,b0+.06,b0+2.26),v0(f,Q+F0*.052,p0+B0*.052,m0,G0,Z-.08,.024,b0+.1,b0+2.22),v0(d,Q+F0*.066,p0+B0*.066,m0,G0,Z+.04,.045,b0+2.2,b0+2.27);for(const d0 of[-.5,0,.5])v0(d,Q+m0*(d0*Z)+F0*.066,p0+G0*(d0*Z)+B0*.066,m0,G0,.05,.045,b0+.08,b0+2.22)}}}}}else{const H=Ko(w,!0);if(L)for(let V=0;V<H.length;V++){const B=H[V],O=H[(V+1)%H.length];re(t,B,O,.28,_-.05,_+.34),ze(t,B,O,.34,_+.34,_+.34,.07)}else Z5(n,a,w,_,x.holes??[]);for(let V=0;V<H.length;V++){if(T&&(V===4||V===8||V===19)||E&&(V===0||V===6)||R||W)continue;const B=H[V],O=H[(V+1)%H.length],J=O[0]-B[0],h0=O[1]-B[1],x0=Math.hypot(J,h0);if(x0<3.6)continue;const m0=(B[0]+O[0])*.5,G0=(B[1]+O[1])*.5;if(m0<-122||m0>34||G0<-75||G0>92)continue;const F0=J/x0,B0=h0/x0,rt=h0/x0,w0=-J/x0,nt=i0(m0,G0),lt=Math.min(3,Math.max(1,Math.floor((x0-1.2)/3.4)));for(let E0=0;E0<lt;E0++){const b0=(E0+.5)/lt,ht=t0(B[0],O[0],b0),Y0=t0(B[1],O[1],b0),W0=i0(ht,Y0);vr(e,o,ht,Y0,F0,B0,rt,w0,W0+1.05,1.05,1.2,!0),x.floors>=2&&vr(e,o,ht,Y0,F0,B0,rt,w0,W0+3.95,1.05,1.2,!0)}x0>5&&V===0&&un(e.base.timberDark,e.base.ceramicWhite,o,B[0]+F0*.75,B[1]+B0*.75,F0,B0,rt,w0,nt+1.55,.24,.18,.025)}if(R){const V=H[0],B=H[1],O=B[0]-V[0],J=B[1]-V[1],h0=Math.hypot(O,J)||1,x0=O/h0,m0=J/h0,G0=J/h0,F0=-O/h0;{const B0=t0(V[0],B[0],.84),rt=t0(V[1],B[1],.84),w0=i0(B0,rt),nt=1.02,lt=2.08;v0(u,B0+G0*.02,rt+F0*.02,x0,m0,nt+.08,.04,w0-.05,w0+lt+.04),v0(p,B0+G0*.036,rt+F0*.036,x0,m0,nt,.04,w0,w0+lt);for(const E0 of[-.46,0,.46])v0(d,B0+x0*(E0*nt)+G0*.056,rt+m0*(E0*nt)+F0*.056,x0,m0,.045,.018,w0+.02,w0+lt-.02);v0(l,B0-x0*.36+G0*.068,rt-m0*.36+F0*.068,x0,m0,.03,.035,w0+.98,w0+1.12),un(e.base.ironBlack,e.base.ceramicWhite,o,B0-x0*.72,rt-m0*.72,x0,m0,G0,F0,w0+1.56,.22,.16,.02),v0(u,B0-x0*.72+G0*.08,rt-m0*.72+F0*.08,x0,m0,.14,.14,w0+1.78,w0+2.04)}{const B0=t0(V[0],B[0],.48),rt=t0(V[1],B[1],.48);Tn(e,o,B0,rt,x0,m0,G0,F0,i0(B0,rt)+1.02,1.56,1.16,.16);const w0=t0(V[0],B[0],.16),nt=t0(V[1],B[1],.16);Tn(e,o,w0,nt,x0,m0,G0,F0,i0(w0,nt)+1.04,.9,1.08,.24)}{const B0=t0(V[0],B[0],.52)-G0*1.4,rt=t0(V[1],B[1],.52)-F0*1.4,w0=2.45;v0(t,B0,rt,x0,m0,3.6,3.2,_-.1,_+w0,q),v0(s,B0,rt,x0,m0,3.3,2.9,_-.1,_+w0-.08,q),v0(t,B0,rt,x0,m0,3.74,3.34,_+w0,_+w0+.07,q),Tn(e,o,B0+G0*1.6,rt+F0*1.6,x0,m0,G0,F0,_+.72,.78,1.02,.32)}if(H.length>=8){const B0=H[7],rt=H[0],w0=rt[0]-B0[0],nt=rt[1]-B0[1],lt=Math.hypot(w0,nt)||1,E0=w0/lt,b0=nt/lt,ht=nt/lt,Y0=-w0/lt,W0=(B0[0]+rt[0])*.5,K0=(B0[1]+rt[1])*.5;Tn(e,o,W0,K0,E0,b0,ht,Y0,i0(W0,K0)+1.05,1.15,1.12,.22)}}if(W)for(let V=0;V<H.length;V++){const B=H[V],O=H[(V+1)%H.length],J=O[0]-B[0],h0=O[1]-B[1],x0=Math.hypot(J,h0);if(x0<3)continue;const m0=J/x0,G0=h0/x0,F0=h0/x0,B0=-J/x0;if(F0<.25&&B0>-.25)continue;const rt=(B[0]+O[0])*.5,w0=(B[1]+O[1])*.5,nt=i0(rt,w0);Tn(e,o,rt,w0,m0,G0,F0,B0,nt+3.85,1.05,1.18,.24)}if(E){const V=fn.southGableWall,[B,O]=V.wallStart,[J,h0]=V.wallEnd,x0=J-B,m0=h0-O,G0=Math.hypot(x0,m0)||1,F0=x0/G0,B0=m0/G0,rt=m0/G0,w0=-x0/G0,nt=-rt,lt=-w0,E0=o(e.base.painted),b0=V.window,ht=t0(B,J,b0.t),Y0=t0(O,h0,b0.t),W0=i0(ht,Y0),K0=b0.width*.5,j0=W0+b0.sillHeight,U=W0+b0.springHeight,Y=b0.archTopHeight-b0.springHeight,K=10;for(let Z=0;Z<K;Z++){const d0=-K0+b0.width*Z/K,S0=-K0+b0.width*(Z+1)/K,g0=(d0+S0)*.5,M0=S0-d0+.004,k0=g0/K0,$0=U+Y*Math.sqrt(Math.max(0,1-k0*k0));v0(f,ht+F0*g0+rt*.015,Y0+B0*g0+w0*.015,F0,B0,M0,.03,j0+.01,$0);const L0=K0+.07,at=g0/L0,ot=U+(Y+.08)*Math.sqrt(Math.max(0,1-at*at));v0(t,ht+F0*g0+rt*.025,Y0+B0*g0+w0*.025,F0,B0,M0+.012,.05,$0,ot)}v0(t,ht+rt*.045,Y0+w0*.045,F0,B0,b0.width+.14,.09,j0-.05,j0+.01);const Q=b0.grilleDepth,p0=U+.04;for(let Z=0;Z<b0.verticalBars;Z++){const d0=t0(-K0,K0,Z/(b0.verticalBars-1)),S0=ht+F0*d0+rt*Q,g0=Y0+B0*d0+w0*Q;_0(u,At(S0,j0+.01,g0),At(S0,p0,g0),.01,.01,6)}for(let Z=0;Z<b0.horizontalBars;Z++){const d0=t0(j0+.06,p0-.06,Z/(b0.horizontalBars-1));_0(u,At(ht-F0*(K0+.015)+rt*Q,d0,Y0-B0*(K0+.015)+w0*Q),At(ht+F0*(K0+.015)+rt*Q,d0,Y0+B0*(K0+.015)+w0*Q),.011,.011,6)}for(const Z of[-1,1])for(const d0 of[j0+.12,p0-.1]){const S0=ht+F0*(Z*K0),g0=Y0+B0*(Z*K0);_0(u,At(S0,d0,g0),At(S0+rt*Q,d0,g0+w0*Q),.009,.009,5)}{const Z=t0(B,J,.91),d0=t0(O,h0,.91),S0=i0(Z,d0),g0=S0+.44,M0=S0+1.04;v0(E0,Z+rt*.011,d0+w0*.011,F0,B0,.44,.022,g0-.01,M0+.01),v0(u,Z+rt*.014,d0+w0*.014,F0,B0,.38,.024,g0+.025,M0-.025),v0(E0,Z+rt*.018,d0+w0*.018,F0,B0,.35,.028,g0+.038,M0-.038),v0(l,Z-F0*.12+rt*.033,d0-B0*.12+w0*.033,F0,B0,.03,.01,(g0+M0)*.5-.028,(g0+M0)*.5+.028)}{const Z=V.downpipe,d0=t0(B,J,Z.t)+rt*Z.offsetFromWall,S0=t0(O,h0,Z.t)+w0*Z.offsetFromWall,g0=i0(d0,S0);_0(E0,At(d0,g0+Z.bottomHeight,S0),At(d0,g0+Z.topHeight,S0),Z.radius,Z.radius,10),_0(E0,At(d0,g0+Z.topHeight-.1,S0),At(d0,g0+Z.topHeight+.02,S0),Z.radius*1.15,Z.radius*1.55,10);for(const M0 of[.14,.52,.88]){const k0=g0+t0(Z.bottomHeight,Z.topHeight,M0);_0(E0,At(d0,k0-.015,S0),At(d0,k0+.015,S0),Z.radius*1.18,Z.radius*1.18,10)}}for(let d0=0;d0<6;d0++){const S0=[t0(B,J,d0/6)+rt*.015,t0(O,h0,d0/6)+w0*.015],g0=[t0(B,J,(d0+1)/6)+rt*.015,t0(O,h0,(d0+1)/6)+w0*.015],M0=i0(S0[0],S0[1]),k0=i0(g0[0],g0[1]);re(h,S0,g0,.03,M0-.06,M0+.14,k0-.06,k0+.14,Math.min(M0,k0))}{const Z=[B+nt*.14,O+lt*.14],d0=[J+nt*.14,h0+lt*.14];ze(t,Z,d0,.34,_+.06,_+.06,.14);const S0=Math.floor((G0-.6)/.22);for(let g0=0;g0<=S0;g0++){const M0=.04+.92*(g0/Math.max(1,S0)),k0=t0(B,J,M0),$0=t0(O,h0,M0);_0(a,At(k0+nt*.24,_+.14,$0+lt*.24),At(k0+nt*.95,_+.34,$0+lt*.95),.085,.08,6)}}{const Z=t0(B,J,.56)+nt*1.15,d0=t0(O,h0,.56)+lt*1.15,S0=_-.05,g0=_+1.08;v0(t,Z,d0,F0,B0,1.18,.64,S0,g0,q),v0(s,Z,d0,F0,B0,.9,.36,S0,g0-.08,q),v0(t,Z,d0,F0,B0,1.24,.7,g0-.08,g0+.04,q);const M0=g0+.04,k0=M0+.36,$0=.44,L0=.52;v0(u,Z,d0,F0,B0,$0*.62,L0*.78,M0,M0+.22);const at=6;for(let ot=0;ot<at;ot++){const N0=ot/at,Q0=(ot+1)/at,wt=(N0+Q0)*.5,xt=$0*(1-wt*.85),Bt=t0(M0,k0,N0),It=t0(M0,k0,Q0)+.015;for(const X0 of[-1,1]){const st=X0*(xt*.5);v0(a,Z+F0*st,d0+B0*st,F0,B0,.075,L0,Bt,It)}}_0(a,At(Z-nt*(L0*.52),k0+.02,d0-lt*(L0*.52)),At(Z+nt*(L0*.52),k0+.02,d0+lt*(L0*.52)),.055,.055,6)}{const Z=ae(136.15,-1.9),d0=ae(139.55,-1.9),S0=ae(136.15,-4.1),g0=ae(139.55,-4.1),M0=.44,k0=i0(Z[0],Z[1]),$0=i0(d0[0],d0[1]),L0=i0(S0[0],S0[1]);re(t,Z,d0,.28,k0-.35,k0+M0,$0-.35,$0+M0,Math.min(k0,$0)),ze(t,Z,d0,.34,k0+M0,$0+M0,.055),He(s,Z,d0,.28,k0-.35,k0+M0,$0-.35,$0+M0),re(t,Z,S0,.28,k0-.35,k0+M0,L0-.35,L0+M0,Math.min(k0,L0)),ze(t,Z,S0,.34,k0+M0,L0+M0,.055),He(s,Z,S0,.28,k0-.35,k0+M0,L0-.35,L0+M0);const at=Math.min(k0,$0,L0)+M0-.04;po(i,i,[Z,d0,g0,S0],at-.35,at);const[ot,N0]=fn.junctionLantern.at,Q0=i0(ot,N0);v0(t,ot,N0,F0,B0,.54,.54,Q0-.3,Q0+M0+.02,Q0),v0(r,ot,N0,F0,B0,.28,.28,Q0+M0+.01,Q0+M0+.06);for(const wt of[-.1,.1])for(const xt of[-.1,.1]){const Bt=ot+F0*wt-B0*xt,It=N0+B0*wt+F0*xt;_0(l,At(Bt,Q0+M0+.05,It),At(Bt,Q0+M0+.085,It),.013,.013,6)}}}}}{const x=[-62.95,53.61],w=[-49.77,45.71],m=w[0]-x[0],z=w[1]-x[1],M=Math.hypot(m,z),y=m/M,b=z/M,S=b,P=-y,A=t0(x[0],w[0],.72),G=t0(x[1],w[1],.72),q=i0(A,G),I=2.6,T=.55,E=q+2.05,R=.98;for(const w0 of[-1,1]){const nt=A+y*(w0*(R+.24))+S*(T*.5),lt=G+b*(w0*(R+.24))+P*(T*.5);v0(t,nt,lt,y,b,.48,T,q-.3,q+3.2,q)}const W=10;for(let w0=0;w0<W;w0++){const nt=t0(-R,R,w0/W),lt=t0(-R,R,(w0+1)/W),E0=(nt+lt)*.5,b0=E+Math.sqrt(Math.max(0,R*R-E0*E0));v0(t,A+y*E0+S*(T*.5),G+b*E0+P*(T*.5),y,b,lt-nt+.02,T,b0,q+3.2,q)}v0(t,A+S*(T*.52),G+P*(T*.52),y,b,I+.14,T+.1,q+3.18,q+3.3,q),v0(f,A+S*.06,G+P*.06,y,b,1.72,.05,q+.04,q+2.38),v0(d,A+S*.09,G+P*.09,y,b,.07,.06,q+.04,q+2.38),v0(d,A+S*.09,G+P*.09,y,b,1.8,.06,q+2.36,q+2.44);for(const w0 of[-1,1])v0(d,A+y*(w0*.88)+S*.09,G+b*(w0*.88)+P*.09,y,b,.07,.06,q+.04,q+2.38);const D=t0(x[0],w[0],.48),_=t0(x[1],w[1],.48),L=i0(D,_);Hs(e,o,"oficinas-board",D,_,S,P,L+2.15,1.35,.92,.032,e.base.timberDark,.035);for(const[w0,nt,lt,E0]of[[.34,1.35,.05,2.22],[.18,1.15,.95,2.15]]){const b0=t0(x[0],w[0],w0),ht=t0(x[1],w[1],w0),Y0=i0(b0,ht);v0(f,b0+S*.03,ht+P*.03,y,b,nt-.14,.04,Y0+lt+.06,Y0+E0-.06),v0(d,b0+S*.05,ht+P*.05,y,b,nt,.06,Y0+E0-.08,Y0+E0),v0(d,b0+S*.05,ht+P*.05,y,b,nt,.06,Y0+lt,Y0+lt+.08);for(const W0 of[-1,1])v0(d,b0+y*(W0*(nt*.5-.04))+S*.05,ht+b*(W0*(nt*.5-.04))+P*.05,y,b,.08,.06,Y0+lt,Y0+E0);v0(t,b0+S*.16,ht+P*.16,y,b,nt+.36,.26,Y0+E0+.04,Y0+E0+.16,Y0)}const C=[-49.37,46.04],N=[-45.29,43.53],H=N[0]-C[0],V=N[1]-C[1],B=Math.hypot(H,V),O=H/B,J=V/B,h0=J,x0=-O,m0=t0(C[0],N[0],.5),G0=t0(C[1],N[1],.5),F0=i0(m0,G0);v0(f,m0+h0*.04,G0+x0*.04,O,J,1.45,.05,F0+.05,F0+2.25),v0(d,m0+h0*.06,G0+x0*.06,O,J,1.55,.06,F0+2.22,F0+2.3),v0(d,m0+h0*.06,G0+x0*.06,O,J,.07,.06,F0+.05,F0+2.25),Hs(e,o,"comunidad",m0,G0,h0,x0,F0+2.86,2.45,.56,.03,e.base.timberDark,.02);const B0=-47.6,rt=35.8;J5(e,o,B0,rt,-.45,-.89,i0(B0,rt)+.04)}{const x=xs.frame.origin,w=xs.frame.toward,m=Jt(x,[w[0]-x[0],w[1]-x[1]]),z=(I,T)=>c0(m,I,-T),M=m.ax,y=m.az,b=.62,S=1.05,P=xs.wall.thickness,A=xs.wall.pierWidth,G=(I,T)=>{const[E,R]=z(I,T),W=i0(E,R);v0(s,E,R,M,y,A,A,W-.28,W+S,W),v0(s,E,R,M,y,A+.06,A+.06,W+S,W+S+.05)},q=(I,T,E,R,W,D)=>{const _=z(I,T),L=z(E,R);if(Math.hypot(L[0]-_[0],L[1]-_[1])<.15)return;const C=i0(_[0],_[1]),N=i0(L[0],L[1]);re(s,_,L,D,C-.28,C+W,N-.28,N+W,Math.min(C,N)),ze(s,_,L,D+.05,C+W,N+W,.05)};for(const I of xs.patios){const T=I.kind==="verge",E=T?xs.wall.vergeHeight:b,R=T?xs.wall.vergeThickness:P,W="gate"in I&&Array.isArray(I.gate)?I.gate:null;if(W){const[D,_]=W;D-I.s0>.35&&q(I.s0,I.oFront,D-A*.4,I.oFront,E,R),I.s1-_>.35&&q(_+A*.4,I.oFront,I.s1,I.oFront,E,R),G(D,I.oFront),G(_,I.oFront);const L=z(D+A*.45,I.oFront),C=z(_-A*.45,I.oFront),N=Math.min(i0(L[0],L[1]),i0(C[0],C[1]));if(Math.hypot(C[0]-L[0],C[1]-L[1])>.3){re(d,L,C,.045,N+.22,N+.29),re(d,L,C,.045,N+.78,N+.85);const V=7;for(let B=0;B<V;B++){const O=(B+.5)/V,J=t0(L[0],C[0],O),h0=t0(L[1],C[1],O);v0(p,J,h0,M,y,.065,.032,N+.06,N+.96)}}}else q(I.s0,I.oFront,I.s1,I.oFront,E,R);if(T||(G(I.s0,I.oFront),G(I.s1,I.oFront)),I.northWall&&q(I.s0,I.oFront,I.s0,I.oBack,b+.25,P),I.southWall&&q(I.s1,I.oFront,I.s1,I.oBack,b+.25,P),I.bench&&W){const D=W[0]>(I.s0+I.s1)*.5?I.s0+1.35:I.s1-1.35,[_,L]=z(D,I.oFront-.55),C=i0(_,L);v0(s,_,L,M,y,1.15,.42,C-.22,C+.46,C),v0(g,_,L,M,y,1.18,.44,C+.46,C+.5)}}}}function l3(e,o){const t=o(Y5());e3(e,o,t),t3(e,o),o3(e,o,t),s3(e,o,t),n3(e,o,t),a3(e,o,t),c3(e,o,t),r3(e,o,t),i3(e,o,t)}const Si=()=>Et({key:"e1-clay",surface:$r+`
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
}`});function Ts(e,o,t,s,n){(t[2]-o[2])*(n[0]-o[0])-(t[0]-o[0])*(n[2]-o[2])>=0?e.quad(o,t,s,n):e.quad(o,n,s,t)}function da(e,o,t,s,n,a,c,h,f){(t[2]-o[2])*(n[0]-o[0])-(t[0]-o[0])*(n[2]-o[2])>=0?e.quadUV(o,t,s,n,a,c,h,f):e.quadUV(o,n,s,t,a,f,h,c)}function ln(e,o,t,s,n,a,c,h,f,d){const p=$n(o,t,n);p[0]*d[0]+p[1]*d[1]+p[2]*d[2]>=0?e.quadUV(o,t,s,n,a,c,h,f):e.quadUV(o,n,s,t,a,f,h,c)}function Ie(e,o,t,s){const[n,a,c,h]=o,d=(a[2]-n[2])*(h[0]-n[0])-(a[0]-n[0])*(h[2]-n[2])>=0?[n,a,c,h]:[n,h,c,a],p=Math.min(d[0][1],d[1][1],d[2][1],d[3][1]),g=s!==void 0?Math.min(s,p-.02):void 0;ro(e,d,Math.max(.02,t),g)}function wc(e,o,t,s,n,a,c){const h=(t[2]-o[2])*(s[0]-o[0])-(t[0]-o[0])*(s[2]-o[2]);if(Math.abs(h)<1e-8)return;const[f,d,p,g,u,r]=h>0?[o,t,s,n,a,c]:[o,s,t,n,c,a],l=$n(f,d,p),i=e.vertex(f,l,g[0],g[1]),v=e.vertex(d,l,u[0],u[1]),x=e.vertex(p,l,r[0],r[1]);e.tri(i,v,x)}function N1(e,o,t,s){if(e.length<3)return[];const n=[],a=c=>s?c[o]>=t-1e-9:c[o]<=t+1e-9;for(let c=0;c<e.length;c++){const h=e[c],f=e[(c+e.length-1)%e.length],d=a(h),p=a(f);if(d!==p){const g=h[o]-f[o],u=Math.abs(g)>1e-12?(t-f[o])/g:0,r=o===0?1:0,l=[0,0];l[o]=t,l[r]=f[r]+u*(h[r]-f[r]),n.push(l)}d&&n.push(h)}return n}function Ke(e,o,t,s,n=[],a=(c,h)=>[c,h]){const c=i=>i.length>1&&i[0][0]===i[i.length-1][0]&&i[0][1]===i[i.length-1][1]?i.slice(0,-1):[...i],h=c(o);if(h.length<3)return;const f=n.map(c).filter(i=>i.length>=3),d=[...h,...f.flat()],p=Kn.triangulateShape(h.map(([i,v])=>new Re(i,v)),f.map(i=>i.map(([v,x])=>new Re(v,x)))),[g,u]=Gc(h),r=Math.floor(g/t)*t,l=Math.floor(u/t)*t;for(const[i,v,x]of p){const w=[d[i],d[v],d[x]],m=Math.min(w[0][0],w[1][0],w[2][0]),z=Math.max(w[0][0],w[1][0],w[2][0]),M=Math.min(w[0][1],w[1][1],w[2][1]),y=Math.max(w[0][1],w[1][1],w[2][1]),b=Math.floor((m-r)/t),S=Math.floor((z-r)/t),P=Math.floor((M-l)/t),A=Math.floor((y-l)/t);for(let G=b;G<=S;G++){const q=r+G*t,I=q+t;let T=N1(w,0,q,!0);if(T=N1(T,0,I,!1),!(T.length<3))for(let E=P;E<=A;E++){const R=l+E*t,W=R+t;let D=N1(T,1,R,!0);if(D=N1(D,1,W,!1),D.length<3)continue;const _=[D[0][0],s(D[0][0],D[0][1]),D[0][1]],L=a(D[0][0],D[0][1]);for(let C=1;C+1<D.length;C++){const N=D[C],H=D[C+1],V=[N[0],s(N[0],N[1]),N[1]],B=[H[0],s(H[0],H[1]),H[1]];wc(e,_,V,B,L,a(N[0],N[1]),a(H[0],H[1]))}}}}}function Je(e,o,t,s,n,a,c,h,f,d){const p=Math.max(1,Math.ceil(Math.abs(s-t)/c)),g=Math.max(1,Math.ceil(Math.abs(a-n)/h));for(let u=0;u<p;u++){const r=t0(t,s,u/p),l=t0(t,s,(u+1)/p);for(let i=0;i<g;i++){const v=t0(n,a,i/g),x=t0(n,a,(i+1)/g),[w,m]=c0(o,r,v),[z,M]=c0(o,r,x),[y,b]=c0(o,l,x),[S,P]=c0(o,l,v),A=[w,f(w,m),m],G=[z,f(z,M),M],q=[y,f(y,b),b],I=[S,f(S,P),P],T=d?d(r,v,w,m):[r,v],E=d?d(r,x,z,M):[r,x],R=d?d(l,x,y,b):[l,x],W=d?d(l,v,S,P):[l,v];da(e,A,G,q,I,T,E,R,W)}}}function A1(e,o,t=!1){const s=[],n=t?e.length:e.length-1;let a=0;for(let c=0;c<n;c++){const h=e[c],f=e[(c+1)%e.length],d=Math.hypot(f[0]-h[0],f[1]-h[1]);if(d<1e-5)continue;const p=Math.max(1,Math.ceil(d/o));for(let g=0;g<p;g++){const u=g/p;s.push({p:[t0(h[0],f[0],u),t0(h[1],f[1],u)],s:a+d*u})}a+=d}return!t&&e.length>0&&s.push({p:e[e.length-1],s:a}),s}function Pa(e,o){const t=e.length,s=[];for(let n=0;n<t;n++){const a=e[o?(n-1+t)%t:Math.max(0,n-1)],c=e[n],h=e[o?(n+1)%t:Math.min(t-1,n+1)];let f=c[0]-a[0],d=c[1]-a[1];const p=Math.hypot(f,d);p>1e-6&&(f/=p,d/=p);let g=h[0]-c[0],u=h[1]-c[1];const r=Math.hypot(g,u);r>1e-6&&(g/=r,u/=r);let l=p>1e-6&&r>1e-6?f+g:r>1e-6?g:f,i=p>1e-6&&r>1e-6?d+u:r>1e-6?u:d;const v=Math.hypot(l,i)||1;l/=v,i/=v;const x=-i,w=l;let m=1;if(p>1e-6&&r>1e-6){const z=-d,M=f,y=x*z+w*M;m=y>.35?Ve(1/y,1,1.4):1.4}s.push({nx:x,nz:w,scale:m})}return s}function xr(e,o,t,s,n,a,c,h=0,f){const d=A1(o,n,!1);if(d.length<2)return;const p=Pa(d.map(r=>r.p),!1),g=[];for(let r=0;r<=a;r++)g.push(t0(-t,s,r/a));const u=d.map((r,l)=>{const i=p[l];return g.map(v=>{const x=r.p[0]+i.nx*v*i.scale,w=r.p[1]+i.nz*v*i.scale;return[x,c(x,w),w]})});for(let r=0;r+1<u.length;r++){const l=d[r].s,i=d[r+1].s;for(let v=0;v<a;v++){const x=g[v],w=g[v+1];da(e,u[r][v],u[r][v+1],u[r+1][v+1],u[r+1][v],[l,x],[l,w],[i,w],[i,x])}if(h>0){const v=f??e,x=u[r][0],w=u[r+1][0],m=p[r],z=[-m.nx,0,-m.nz];ln(v,[x[0],x[1]-h,x[2]],[w[0],w[1]-h,w[2]],w,x,[l,0],[i,0],[i,h],[l,h],z);const M=u[r][a],y=u[r+1][a],b=[m.nx,0,m.nz];ln(v,[M[0],M[1]-h,M[2]],[y[0],y[1]-h,y[2]],y,M,[l,0],[i,0],[i,h],[l,h],b)}}}function zi(e,o){const t=o.length;if(t<3)return;const s=o.map(({left:n,right:a,base:c,top:h})=>{const f=Math.max(h,c+.04);return[[n[0],c,n[1]],[n[0],f,n[1]],[a[0],f,a[1]],[a[0],c,a[1]]]});for(let n=0;n<t;n++){const a=s[n],c=s[(n+1)%t];for(let h=0;h<4;h++){const f=(h+1)%4;e.quad(a[h],a[f],c[f],c[h])}}}function Wo(e,o,t,s,n,a,c,h=.85){const f=A1(o,h,c);if(f.length<(c?3:2))return;const d=f.map(r=>r.p),p=Pa(d,c),g=t*.5,u=d.map((r,l)=>{const i=p[l],v=i.nx*g*i.scale,x=i.nz*g*i.scale,w=[r[0]-v,r[1]-x],m=[r[0]+v,r[1]+x],z=a(w[0],w[1]),M=a(m[0],m[1]),y=Math.min(z,M)-n,b=Math.max(Math.max(z,M)+s,y+.04);return{left:w,right:m,base:y,top:b}});c?zi(e,u):wn(e,u)}function br(e,o,t,s,n,a){for(let c=0;c<a;c++){const h=c/a*Math.PI*2,f=(c+1)/a*Math.PI*2,d=Math.cos(h),p=Math.sin(h),g=Math.cos(f),u=Math.sin(f);for(let r=0;r+1<n.length;r++){const[l,i]=n[r],[v,x]=n[r+1];if(Math.hypot(v-l,x-i)<1e-5)continue;const w=[o+l*d,t+i,s+l*p],m=[o+v*d,t+x,s+v*p],z=[o+v*g,t+x,s+v*u],M=[o+l*g,t+i,s+l*u];if(l<1e-5&&v>1e-5){const y=$n(w,z,m),b=e.vertex(w,y,0,i),S=e.vertex(z,y,f*v,x),P=e.vertex(m,y,h*v,x);e.tri(b,S,P)}else if(v<1e-5&&l>1e-5){const y=$n(w,m,M),b=e.vertex(w,y,h*l,i),S=e.vertex(m,y,0,x),P=e.vertex(M,y,f*l,i);e.tri(b,S,P)}else e.quadUV(w,m,z,M,[h*l,i],[h*v,x],[f*v,x],[f*l,i])}}}function yr(e,o,t,s,n,a){const c=[0,1,0],h=e.vertex([o,t,s],c,o,s),f=e.vertexCount;for(let d=0;d<a;d++){const p=d/a*Math.PI*2,g=o+Math.cos(p)*n,u=s+Math.sin(p)*n;e.vertex([g,t,u],c,g,u)}for(let d=0;d<a;d++){const p=(d+1)%a;e.tri(h,f+p,f+d)}}function oo(e){const o=jr.surfaces.find(t=>t.id===e);if(!o)throw new Error("Missing surface in ground_plan_picasso.json: "+e);return o.outline}function Ya(e,o){const t=uo(e)<0,s=Pa(e,!0),n=t?-1:1;return e.map((a,c)=>[a[0]+s[c].nx*o*n*s[c].scale,a[1]+s[c].nz*o*n*s[c].scale])}function Jo(e,o,t,s,n){const a=o.length>1&&o[0][0]===o[o.length-1][0]&&o[0][1]===o[o.length-1][1]?o.slice(0,-1):o;if(a.length<3)return;const c=uo(a)<0,h=A1(a,t,!0),f=h.length;for(let d=0;d<f;d++){const p=h[d].p,g=h[(d+1)%f].p,u=g[0]-p[0],r=g[1]-p[1],l=Math.hypot(u,r);if(l<1e-5)continue;const i=c?1:-1,v=[-r/l*i,0,u/l*i],x=s(p[0],p[1]),w=s(g[0],g[1]),m=h[d].s,z=d+1<f?h[d+1].s:m+l;ln(e,[p[0],x-n,p[1]],[g[0],w-n,g[1]],[g[0],w,g[1]],[p[0],x,p[1]],[m,0],[z,0],[z,n],[m,n],v)}}function h3(e,o,t){if(We(e,o,t))return 0;let s=1/0;const n=t.length;for(let a=0;a<n;a++){const c=t[a],h=t[(a+1)%n];s=Math.min(s,Dc(e,o,c[0],c[1],h[0],h[1]))}return s}function f3(e){const[o,t]=Ms(e,0),s=Os.cx,n=Os.cz;for(let a=0;a+1<Vs.length;a++){const[c,h]=Vs[a],[f,d]=Vs[a+1],p=f-c,g=d-h,u=s*g-n*p;if(Math.abs(u)<1e-9)continue;const r=((c-o)*g-(h-t)*p)/u,l=((c-o)*n-(h-t)*s)/u;if(l>=-1e-4&&l<=1+1e-4)return r}return 8}function d3(e,o,t){const s=Si(),n=k1.every(([a,c])=>Number.isFinite(a)&&Number.isFinite(c))?k1:bs.centreRowPalms.items.map(a=>a.at);{const a=o(s),c=o(e.base.junctionStone),h=o(e.base.ironBlack),f=o(e.concrete),d=o(e.base.lawn),p=m=>m<=134.58?-.95:m<=135.8?t0(-.95,-2.18,ms(134.58,135.8,m)):m<=140.1?-2.18:t0(-2.18,-2.02,ms(140.1,140.5,m)),g=m=>m<=134?.95:m<=135.8?t0(.95,2.02,ms(134,135.8,m)):m<=140.1?2.02:t0(2.02,1.9,ms(140.1,140.5,m)),u=m=>t0(0,.006,ms(123,124.2,m)),r=(m,z,M=0)=>{const[y,b]=ae(m,z);return[y,i0(y,b)+M,b]},l=[],i=(m,z,M)=>{const y=Math.max(1,Math.ceil((z-m)/M));for(let b=0;b<y;b++)l.push(t0(m,z,b/y))};i(123,134,.5),i(134,134.58,.3),i(134.58,135.8,.3),i(135.8,140.1,.45),i(140.1,140.5,.25),l.push(140.5);for(let m=0;m+1<l.length;m++){const z=l[m],M=l[m+1],y=p(z),b=g(z),S=p(M),P=g(M),A=u(z),G=u(M),q=[y,y*.5,0,b*.5,b],I=[S,S*.5,0,P*.5,P];for(let D=0;D<4;D++)Ts(a,r(z,q[D],A),r(z,q[D+1],A),r(M,I[D+1],G),r(M,I[D],G));const T=r(z,y,A),E=r(M,S,G),R=r(z,b,A),W=r(M,P,G);a.quad([E[0],E[1]-.45,E[2]],[T[0],T[1]-.45,T[2]],T,E),a.quad([R[0],R[1]-.45,R[2]],[W[0],W[1]-.45,W[2]],W,R)}{const z=u(140.5),M=r(140.5,p(140.5),z),y=r(140.5,g(140.5),z);a.quad([y[0],y[1]-.45,y[2]],[M[0],M[1]-.45,M[2]],M,y)}const v=[{s0:134.02,s1:134.28,o0:-.95,o1:.95,segs:2},{s0:135.7,s1:136,o0:-2,o1:1.8,segs:4},{s0:134.32,s1:134.58,o0:-11.45,o1:-.75,segs:12}];for(const m of v)for(let z=0;z<m.segs;z++){const M=t0(m.o0,m.o1,z/m.segs),y=t0(m.o0,m.o1,(z+1)/m.segs);Ie(c,[r(m.s0,M,.011),r(m.s0,y,.011),r(m.s1,y,.011),r(m.s1,M,.011)],.04)}const x=[{s:135.25,o:.28,ls:.65,lo:.42,kind:"iron"},{s:135.25,o:-.35,ls:.56,lo:.34,kind:"concrete"},{s:132.4,o:-.15,ls:.38,lo:.38,kind:"iron"}];for(const m of x){const z=m.ls*.5,M=m.lo*.5;Ie(h,[r(m.s-z,m.o-M,.012),r(m.s-z,m.o+M,.012),r(m.s+z,m.o+M,.012),r(m.s+z,m.o-M,.012)],.03);const y=z-.035,b=M-.035,S=m.kind==="concrete"?f:h,P=m.kind==="concrete"?.015:.014;Ie(S,[r(m.s-y,m.o-b,P),r(m.s-y,m.o+b,P),r(m.s+y,m.o+b,P),r(m.s+y,m.o-b,P)],.025)}const w=(m,z,M,y,b,S)=>{for(let P=0;P<b;P++){const A=t0(m,z,P/b),G=t0(m,z,(P+1)/b);for(let q=0;q<S;q++){const I=t0(M,y,q/S),T=t0(M,y,(q+1)/S);Ts(d,r(A,I,.004),r(A,T,.004),r(G,T,.004),r(G,I,.004))}}};w(123,125.95,-4.85,-.95,4,4),w(125.95,134.58,-11.45,-.95,10,10)}{const a=o(s),c=o(e.base.painted),h=o(e.base.junctionStone),f=o(e.base.lawn),d=o(e.plaster);xr(a,Vs,.95,.95,1,2,(w,m)=>i0(w,m)+.003,.45,d);for(const w of y2.flights){if(w.id==="picasso-path-cervantes-steps")continue;const m=w.foot,z=w.toward,M=Jt(m,[z[0]-m[0],z[1]-m[1]]),y=0,b=w.risers,[S,P]=c0(M,y,0),[A,G]=c0(M,w.end,0),q=i0(S,P),I=i0(A,G),T=Math.max(.05,I-q),E=Math.min(q,I)-.25,R=-.95,W=w.across[1],D=(V,B,O)=>{const[J,h0]=c0(M,V,B);return[J,O,h0]};if(b[0]>y+.02){const V=q+.006;Ie(a,[D(y,R,V),D(y,W,V),D(b[0],W,V),D(b[0],R,V)],.032,V-.032),Ie(c,[D(y,R,V-.032),D(y,W,V-.032),D(b[0],W,V-.032),D(b[0],R,V-.032)],.1,E)}b.forEach((V,B)=>{const O=B+1<b.length?b[B+1]:w.end,[J,h0]=c0(M,O,(R+W)*.5),x0=q+T*(B+1)/b.length+.008,m0=B+1===b.length?I+.008:Math.max(x0,i0(J,h0)+.008),G0=m0-.032;Ie(c,[D(V,R,G0),D(V,W,G0),D(O,W,G0),D(O,R,G0)],.1,E);const F0=Math.min(V+.085,O);Ie(h,[D(V,R,m0),D(V,W,m0),D(F0,W,m0),D(F0,R,m0)],.032,G0),O>F0+.005&&Ie(a,[D(F0,R,m0),D(F0,W,m0),D(O,W,m0),D(O,R,m0)],.032,G0)});const _=W,L=.95,C=8,N=Math.max(.1,w.end-y),H=V=>{const B=Ve((V-y)/N,0,1),[O,J]=c0(M,V,(_+L)*.5),h0=t0(q,I,B);return B<=.001||B>=.999?h0+.006:Math.max(h0,i0(O,J))+.008};for(let V=0;V<C;V++){const B=t0(y,w.end,V/C),O=t0(y,w.end,(V+1)/C),J=H(B),h0=H(O);Ie(a,[D(B,_,J),D(B,L,J),D(O,L,h0),D(O,_,h0)],.038),Ie(c,[D(B,_,J-.038),D(B,L,J-.038),D(O,L,h0-.038),D(O,_,h0-.038)],.1,E)}}const{offset:p,thickness:g,coping:u,below:r}=p1.wall,l=p1.lawnBelowPath;for(const[w,m]of p1.spans){const z=Math.max(2,Math.ceil((m-w)/1)),M=Array.from({length:z+1},(y,b)=>{const S=t0(w,m,b/z),P=f3(S),A=Ms(S,P),G=Ms(S,p),q=Ms(S,p+g),I=Ms(S,Math.max(p+g+.3,P-.95)),T=i0(A[0],A[1])-l,E=i0(G[0],G[1]),R=Math.min(E,T)-r,W=Math.max(T,E+.08)+u;return{outer:G,inner:q,edge:I,lawnY:T,footY:R,wallTopY:W}});wn(d,M.map(y=>({left:y.outer,right:y.inner,base:y.footY,top:y.wallTopY})));for(let y=0;y+1<M.length;y++){const b=M[y],S=M[y+1],P=[(b.inner[0]+b.edge[0])*.5,(b.inner[1]+b.edge[1])*.5],A=[(S.inner[0]+S.edge[0])*.5,(S.inner[1]+S.edge[1])*.5];Ts(f,[b.inner[0],b.lawnY,b.inner[1]],[P[0],b.lawnY,P[1]],[A[0],S.lawnY,A[1]],[S.inner[0],S.lawnY,S.inner[1]]),Ts(f,[P[0],b.lawnY,P[1]],[b.edge[0],b.lawnY,b.edge[1]],[S.edge[0],S.lawnY,S.edge[1]],[A[0],S.lawnY,A[1]])}for(const y of[M[0],M[M.length-1]]){const b=A1([y.inner,y.edge],1,!1).map(P=>P.p),S=Pa(b,!1);wn(d,b.map((P,A)=>{const G=S[A].nx*.09,q=S[A].nz*.09,I=Math.min(i0(P[0],P[1]),y.lawnY)-r;return{left:[P[0]-G,P[1]-q],right:[P[0]+G,P[1]+q],base:I,top:Math.max(y.lawnY+u,I+.08)}}))}}const i=oo("picasso-west-lawn-strip");Ke(f,i,1.5,(w,m)=>i0(w,m)+.04),Wo(d,i,.12,.06,.45,i0,!0,1);const v=oo("picasso-west-brick-path"),x=o(e.base.terracotta);Ke(x,v,1.5,(w,m)=>i0(w,m)+.012),Jo(x,v,1.5,(w,m)=>i0(w,m)+.012,.45);{const w=[v[1],v[2],v[3]],m=o(e.concrete),z=o(e.base.pot);Wo(m,w,.18,.018,.22,i0,!1,.8);const M=.09,y=.11,b=.094;for(let S=0;S+1<w.length;S++){const P=w[S],A=w[S+1],G=Math.hypot(A[0]-P[0],A[1]-P[1]);if(G<.05)continue;const q=Jt(P,[A[0]-P[0],A[1]-P[1]]),I=Math.max(1,Math.floor(G/y));for(let T=0;T<I;T++){const E=(T+.5)*(G/I)-b*.5,R=E+b,W=(D,_)=>{const[L,C]=c0(q,D,_);return[L,i0(L,C)+.03,C]};Ie(z,[W(E,-M),W(E,M),W(R,M),W(R,-M)],.06)}}}}{const a=o(e.asphalt),c=o(e.asphaltStripe),h=o(e.disabledBlue),f=o(e.concrete),d=o(e.plaster),p=o(e.base.soil),g=o(e.base.lawn),u=o(e.base.terracotta);Ke(a,Nn,2,(G,q)=>i0(G,q)),Jo(a,Nn,2,(G,q)=>i0(G,q),.45),Ke(a,Bn,2,(G,q)=>i0(G,q)-.002),Jo(a,Bn,2,(G,q)=>i0(G,q)-.002,.45);const r=(G,q)=>i0(G,q)+.016,l=.11;for(const[G,q]of[[2,74],[79,97.5]]){Je(c,Os,G,q,2.95-l*.5,2.95+l*.5,1.2,.2,r);const I=Math.round((q-G)/2.5);for(let T=0;T<=I;T++){const E=T===I?q:G+T*2.5;Je(c,Os,E-l*.5,E+l*.5,2.95-4.8,2.95,.2,1.2,r)}}const[i,v]=mo.centreRow.points,x=Math.hypot(v[0]-i[0],v[1]-i[1]),w=Jt(i,[v[0]-i[0],v[1]-i[1]]),m=n.map(([G,q])=>Pt(w,G,q)[0]),z=(G,q)=>m.some(I=>Math.abs(G-I)<q),M=Math.ceil(x/1);for(let G=0;G<M;G++){const q=t0(0,x,G/M),I=t0(0,x,(G+1)/M);z((q+I)*.5,.65)||Je(c,w,q,I,-.06,.06,1,.2,r)}const y=Math.floor(x/2.5);for(let G=0;G<=y;G++){const q=Math.min(x,G*2.5);z(q,.85)||(Je(c,w,q-l*.5,q+l*.5,-4.8,0,.2,1.2,r),Je(c,w,q-l*.5,q+l*.5,0,4.8,.2,1.2,r))}const[b,S]=mo.southRow.points,P=Jt(b,[S[0]-b[0],S[1]-b[1]]),A=[0,3.2,6.4,8.9,11.4,14];Je(c,P,0,14,2.2-l*.5,2.2+l*.5,1,.2,r);for(const G of A)Je(c,P,G-l*.5,G+l*.5,-2.5,2.2,.2,1.2,r);for(const[G,q]of[[0,3.2],[3.2,6.4]]){const I=(G+q)*.5,T=-.25,E=.68;Je(h,P,I-E,I+E,T-E,T+E,E,E,r);const R=(L,C)=>i0(L,C)+.02,W=.09;Je(c,P,I-E-W,I+E+W,T-E-W,T-E,E,.1,R),Je(c,P,I-E-W,I+E+W,T+E,T+E+W,E,.1,R),Je(c,P,I-E-W,I-E,T-E,T+E,.1,E,R),Je(c,P,I+E,I+E+W,T-E,T+E,.1,E,R);const D=(L,C)=>{const[N,H]=c0(P,I-L,T+C);return[N,R(N,H),H]},_=(L,C,N,H)=>{Ts(c,D(L,N),D(C,N),D(C,H),D(L,H))};{const V=D(-.1,.34);for(let B=0;B<8;B++){const O=B/8*Math.PI*2,J=(B+1)/8*Math.PI*2,h0=D(-.1+Math.cos(O)*.075,.34+Math.sin(O)*.075),x0=D(-.1+Math.cos(J)*.075,.34+Math.sin(J)*.075);wc(c,V,h0,x0,[V[0],V[2]],[h0[0],h0[2]],[x0[0],x0[2]])}}_(-.14,-.055,-.04,.23),_(-.08,.16,.07,.145),_(-.14,.21,-.06,.02),Ts(c,D(.14,-.02),D(.22,-.02),D(.34,-.34),D(.26,-.34)),_(.26,.4,-.34,-.265);{const V=115*Math.PI/180,B=348*Math.PI/180,O=12;for(let J=0;J<O;J++){const h0=t0(V,B,J/O),x0=t0(V,B,(J+1)/O),m0=Math.cos(h0),G0=Math.sin(h0),F0=Math.cos(x0),B0=Math.sin(x0);Ts(c,D(-.1+m0*.14,-.17+G0*.14),D(-.1+m0*.22,-.17+G0*.22),D(-.1+F0*.22,-.17+B0*.22),D(-.1+F0*.14,-.17+B0*.14))}}}{const E=N=>-.32*Math.sin(Ve((N-1.5)/7,0,1)*Math.PI),R=N=>{const[H,V]=c0(P,N,1.95),B=i0(H,V)+.008,O=2.38+E(N),J=Math.max(O+.92,3.28),[h0,x0]=c0(P,N,O),[m0,G0]=c0(P,N,J),F0=Math.max(i0(h0,x0)+.28,i0(m0,G0)+.16);return{yFoot:B,yTop:F0}},W=R(2.452),D=R(3.948),_=Math.min(W.yFoot,D.yFoot)-.14,L=(N,H,V,B)=>{const[O,J]=c0(P,N,H);return[O,t0(B.yFoot,B.yTop,V),J]},C=4;for(let N=0;N<C;N++){const H=N/C,V=(N+1)/C,B=t0(1.95,3.25,H),O=t0(1.95,3.25,V);Ie(f,[L(2.452,B,H,W),L(2.452,O,V,W),L(3.948,O,V,D),L(3.948,B,H,D)],.14,_)}}{const[G,q]=Be.binYard.front,I=Jt(G,[q[0]-G[0],q[1]-G[1]]);Je(c,I,5.2,7.3,-2.35,-2.25,1,.1,r),Je(c,I,7.25,7.35,-2.75,-1.9,.1,.5,r)}{const q=Jr,T=q-.24,[E,R]=aa,W=Array.from({length:36},(C,N)=>{const H=N/36*Math.PI*2,V=Math.cos(H),B=Math.sin(H),O=[E+V*q,R+B*q],J=[E+V*T,R+B*T],h0=i0(O[0],O[1]),x0=i0(J[0],J[1]);return{left:O,right:J,base:Math.min(h0,x0)-.12,top:Math.max(h0,x0)+.18}});zi(d,W);const D=3,_=(C,N)=>{const H=N/36*Math.PI*2,V=E+Math.cos(H)*C,B=R+Math.sin(H)*C;return[V,i0(V,B)+.14,B]},L=[E,i0(E,R)+.14,R];for(let C=0;C<36;C++){const N=(C+1)%36,H=(T+.02)/D,V=_(H,C),B=_(H,N);wc(p,L,B,V,[E,R],[B[0],B[2]],[V[0],V[2]]);for(let O=1;O<D;O++){const J=(T+.02)*O/D,h0=(T+.02)*(O+1)/D;Ts(p,_(J,C),_(h0,C),_(h0,N),_(J,N))}}}for(const[G,q]of n){const I={ox:G,oz:q,ax:w.ax,az:w.az,cx:w.cx,cz:w.cz},T=.44,E=[c0(I,-T,-T),c0(I,T,-T),c0(I,T,T),c0(I,-T,T)];Wo(d,E,.12,.16,.1,i0,!0,.5);const R=.4,W=i0(G,q)+.13,D=(_,L)=>{const[C,N]=c0(I,_,L);return[C,W,N]};Ie(p,[D(-R,-R),D(-R,R),D(R,R),D(R,-R)],.14)}{const G=oo("picasso-gatehouse-island"),q=oo("picasso-gatehouse-lawn");Ke(u,G,1.5,(T,E)=>i0(T,E)+.15),Wo(d,G,.18,.165,.12,i0,!0,.8),Ke(g,q,1.2,(T,E)=>i0(T,E)+.195),Wo(d,q,.14,.215,.08,i0,!0,.8);const I=oo("picasso-entry-planter");Ke(p,I,1,(T,E)=>i0(T,E)+.22),Wo(d,I,.18,.25,.12,i0,!0,.7)}}{const a=o(e.azulejo),c=o(e.base.terracotta),h=o(e.plaster),f=o(e.base.soil),d=o(e.gravel),p=o(e.base.coping),g=o(e.base.poolTile),[u,r]=mo.southRow.points,l=Jt(u,[r[0]-u[0],r[1]-u[1]]),i=[-l.cx,0,-l.cz],v=-1.2,x=2.45,w=3.95,m=13.4,z=E=>{const R=Ve((E-1.5)/7,0,1);return-.32*Math.sin(R*Math.PI)},M=E=>{const R=2.38+z(E),W=R+.44,D=Math.max(W+.48,3.28),[_,L]=c0(l,E,R),[C,N]=c0(l,E,W),[H,V]=c0(l,E,D),B=i0(_,L),O=Math.max(B+.28,i0(H,V)+.16),J=(B+O)*.5;return{c1:R,c2:W,c3:D,x1:_,z1:L,x2:C,z2:N,x3:H,z3:V,y0:B,y1:J,y2:O}},y=[[v,x,8],[w,m,20]];for(const[E,R,W]of y){for(let D=0;D<W;D++){const _=t0(E,R,D/W),L=t0(E,R,(D+1)/W),C=M(_),N=M(L);ln(a,[C.x1,C.y0-.02,C.z1],[N.x1,N.y0-.02,N.z1],[N.x1,N.y1-.025,N.z1],[C.x1,C.y1-.025,C.z1],[_,0],[L,0],[L,.154],[_,.154],i);const[H,V]=c0(l,_,C.c1-.02),[B,O]=c0(l,L,N.c1-.02);Ie(c,[[H,C.y1,V],[C.x2,C.y1,C.z2],[N.x2,N.y1,N.z2],[B,N.y1,O]],.032),ln(a,[C.x2,C.y1,C.z2],[N.x2,N.y1,N.z2],[N.x2,N.y2-.025,N.z2],[C.x2,C.y2-.025,C.z2],[_,0],[L,0],[L,.154],[_,.154],i);const[J,h0]=c0(l,_,C.c2-.02),[x0,m0]=c0(l,L,N.c2-.02);Ie(c,[[J,C.y2,h0],[C.x3,C.y2,C.z3],[N.x3,N.y2,N.z3],[x0,N.y2,m0]],.035)}for(const[D,_]of[[E,E+.06],[R-.06,R]]){const L=M(D),C=M(_),N=Math.min(L.y0,C.y0)-.14,H=(V,B,O)=>{const[J,h0]=c0(l,V,B);return[J,O,h0]};Ie(h,[H(D,L.c1+.004,L.y1-.025),H(D,L.c2+.004,L.y1-.025),H(_,C.c2+.004,C.y1-.025),H(_,C.c1+.004,C.y1-.025)],.12,N),Ie(h,[H(D,L.c2+.004,L.y2-.025),H(D,L.c3,L.y2-.025),H(_,C.c3,C.y2-.025),H(_,C.c2+.004,C.y2-.025)],.14,N)}}const b=wo.parterre.corners,S=oo("picasso-formal-garden-courtyard"),[P]=Pt(l,ls[0][0],ls[0][1]),[A]=Pt(l,ls[1][0],ls[1][1]),G=[c0(l,P,3.25),c0(l,A,3.25),S[1],S[0],S[10],S[9],ls[3],ls[4]],q=(E,R)=>{const[W,D]=Pt(l,E,R),_=i0(E,R);if(W>=v-.5&&W<=m+.5&&D<5.65){const L=M(Ve(W,v,m)),C=Math.max(.02,L.y2-i0(L.x3,L.z3));return _+t0(C,.02,ms(3.25,5.65,D))}return _+.02};Ke(c,G,1.8,q),Jo(c,G,1.8,q,.45),Ke(c,S,1.8,(E,R)=>i0(E,R)+.02,[b]),Jo(c,S,1.8,(E,R)=>i0(E,R)+.02,.45);const I=[[-59.2,32],[-57.5,31.3],[-55.3,32.8],[-53.6,35],[-54.4,36.6],[-56.8,35.5],[-58.8,33.8]];Wo(h,I,.2,.24,.12,i0,!0,.7),Ke(f,Ya(I,.08),1,(E,R)=>i0(E,R)+.18);const T=[[-51.4,34.4],[-49.5,32.2],[-46.8,30.6],[-45,31.5],[-46.2,33.4],[-48.6,34.8],[-50.8,35.6]];Wo(h,T,.2,.24,.12,i0,!0,.7),Ke(f,Ya(T,.08),1,(E,R)=>i0(E,R)+.18),Wo(h,b,wo.parterre.kerb.width,wo.parterre.kerb.height,.14,i0,!0,.9),Ke(d,Ya(b,wo.parterre.kerb.width*.45),1.5,(E,R)=>i0(E,R)+.04);{const{centre:E,outerRadius:R,rimHeight:W,tierHeight:D}=wo.parterre.fountain,[_,L]=E,C=i0(_,L)+.04,N=R-.2,H=[[R+.04,-.1],[R,W-.06],[R+.05,W-.05],[R+.05,W],[N-.02,W],[N-.02,W-.06],[N,W-.06],[N,.08]];br(p,_,C,L,H,32),yr(g,_,C+W-.08,L,N-.01,32),br(p,_,C,L,[[.34,.08],[.32,.24],[.22,.34],[.18,.72],[.28,.8],[.62,.88],[.66,.94],[.58,.95],[.16,.88],[.13,1.16],[.32,1.24],[.34,1.28],[.12,1.25],[.06,D],[0,D]],24),yr(g,_,C+.92,L,.56,24)}}{const a=o(e.asphalt),c=o(e.concrete),h=o(e.laneConcrete),f=o(e.base.junctionStone),d=o(e.base.ironBlack),p=o(e.castIronGrate),g=o(e.base.terracotta),u=[sa[0],...oa];xr(a,u,3.2,3.2,1.5,4,i0,.45),Je(a,zo,0,24,-12,-3,2,2.25,(m,z)=>i0(m,z)-.005,(m,z,M,y)=>[M,y]);const r=oo("picasso-hotel-apron");Ke(a,r,2,(m,z)=>i0(m,z)-.004),Jo(a,r,2,(m,z)=>i0(m,z)-.004,.45);const l=oo("picasso-beach-road-forecourt");Ke(a,l,2,(m,z)=>i0(m,z)-.004),Jo(a,l,2,(m,z)=>i0(m,z)-.004,.45);{const m=[[-18,47],[-13.8,57.5],[-8,64.4],[-4.7,68.8],[-.7,72.5],[2,73.2],[3.6,70.6],[-2.5,66.8],[-8,60.5],[-14.5,47.8]],z=(M,y)=>{const[b]=S1(M,y),[S,P]=qe(Ve(b,24,68),7.2);return Math.min(i0(M,y),i0(S,P)+.08)-.007};Ke(a,m,1.5,z),Jo(a,m,1.5,z,.55)}const i=oo("picasso-service-pavement");Ke(c,i,1.2,(m,z)=>i0(m,z)+.12),Jo(c,i,1.2,(m,z)=>i0(m,z)+.12,.48);const v=[i[0],i[14],i[13],i[12]];Wo(f,v,.14,.125,.45,i0,!1,.8);{const m=[[24.2,3.6,-1.7,.12],[27.5,3.85,-1.8,.085],[33,3.95,-1.2,.08],[36.3,4,-.5,.08],[42.5,3.85,.8,.08],[46.1,3.8,1.6,.08],[49.05,4.3,2.5,.07]],z=[];for(let b=0;b+1<m.length;b++){const[S,P,A,G]=m[b],[q,I,T,E]=m[b+1],R=Math.max(2,Math.ceil((q-S)/1.4));for(let W=0;W<R;W++){const D=W/R,_=(W+1)/R,L=t0(S,q,D),C=t0(S,q,_),N=t0(P,I,D),H=t0(P,I,_),V=t0(A,T,D),B=t0(A,T,_),O=i0(...qe(L,N))+t0(G,E,D),J=i0(...qe(C,H))+t0(G,E,_),[h0,x0]=qe(L,N),[m0,G0]=qe(C,H),[F0,B0]=qe(L,V),[rt,w0]=qe(C,B);b===0&&W===0&&z.push([h0,x0]),z.push([m0,G0]),Ie(c,[[F0,O,B0],[h0,O,x0],[m0,J,G0],[rt,J,w0]],.52)}}Wo(f,z,.14,.09,.48,i0,!1,.8);const M=[[-7.33,64.06],[-4.2,68.4],[-.2,72.1],[1.36,72.03]],y=[];for(let b=0;b+1<M.length;b++){const S=M[b],P=M[b+1],A=Math.hypot(P[0]-S[0],P[1]-S[1]);if(A<.05)continue;const G=Jt(S,[P[0]-S[0],P[1]-S[1]]),q=Math.max(2,Math.ceil(A/1.4));for(let I=0;I<q;I++){const T=t0(0,A,I/q),E=t0(0,A,(I+1)/q),[R,W]=c0(G,T,-.78),[D,_]=c0(G,E,-.78),[L,C]=c0(G,T,.3),[N,H]=c0(G,E,.3),V=i0(R,W)+.06,B=i0(D,_)+.06;I===0&&y.push([R,W]),y.push([D,_]),Ie(c,[[L,V,C],[R,V,W],[D,B,_],[N,B,H]],.52)}}Wo(f,y,.14,.07,.48,i0,!1,.8)}{const m=Be.binStoreDetails.street.ramp,z=.13,M=z+m.width,y=4,b=(S,P,A)=>{const[G,q]=qe(S,P);return[G,i0(G,q)+A,q]};for(let S=0;S<y;S++){const P=t0(m.to,m.from,S/y),A=t0(m.to,m.from,(S+1)/y),G=t0(.01,m.rise,S/y),q=t0(.01,m.rise,(S+1)/y);Ie(c,[b(P,M,G),b(P,z,G),b(A,z,q),b(A,M,q)],.14)}Ie(c,[b(0,M,m.rise),b(0,z,m.rise),b(1.55,z,m.rise),b(1.55,M,m.rise)],.14)}const x=oo("picasso-beach-lane-concrete");Ke(c,x,1.6,(m,z)=>i0(m,z)-.008),Jo(c,x,1.6,(m,z)=>i0(m,z)-.008,.45),Je(h,Rn,0,qn,-1.7,1.7,1,.85,(m,z)=>i0(m,z)+.004,(m,z)=>[m,-z]);{const m=qn-.55,z=Math.ceil(m/1),M=(y,b,S)=>{const[P,A]=ts(y,b);return[P,i0(P,A)+S,A]};for(let y=0;y<z;y++){const b=t0(0,m,y/z),S=t0(0,m,(y+1)/z);Ie(c,[M(b,-1.65,.12),M(b,-2.95,.12),M(S,-2.95,.12),M(S,-1.65,.12)],.48)}Wo(f,[ts(0,-1.65),ts(m,-1.65)],.14,.125,.45,i0,!1,1)}const w=(m,z,M,y)=>{const b=M*.5,S=y*.5,P=z-b,A=z+b,G=m-S,q=m+S,I=(B,O)=>i0(...ts(B,O)),[T,E,R,W]=[I(G,P),I(G,A),I(q,P),I(q,A)],D=(B,O,J)=>{const[h0,x0]=ts(B,O),m0=(O-P)/(A-P);return[h0,t0(t0(T,E,m0),t0(R,W,m0),(B-G)/(q-G))+J,x0]},_=.035,L=Math.max(4,Math.round(M/.5));Ie(d,[D(G,A,.008),D(G,P,.008),D(q,P,.008),D(q,A,.008)],.045),Ie(d,[D(G,A,.015),D(G,P,.015),D(G+_,P,.015),D(G+_,A,.015)],.04),Ie(d,[D(q-_,A,.015),D(q-_,P,.015),D(q,P,.015),D(q,A,.015)],.04),Ie(d,[D(G,P+_,.015),D(G,P,.015),D(q,P,.015),D(q,P+_,.015)],.04),Ie(d,[D(G,A,.015),D(G,A-_,.015),D(q,A-_,.015),D(q,A,.015)],.04);const C=P+_,N=A-_,H=G+_,V=q-_;for(let B=0;B<L;B++){const O=t0(C,N,B/L),J=t0(C,N,(B+1)/L),h0=B/L*M,x0=(B+1)/L*M;da(p,D(H,O,.016),D(H,J,.016),D(V,J,.016),D(V,O,.016),[h0,0],[x0,0],[x0,.5],[h0,.5])}};w(16,0,3.3,.38);{const[m,z]=Ps.mouth.grate.centre,[M,y]=Pt(Rn,m,z);w(M,-y,Ps.mouth.grate.length,Ps.mouth.grate.width)}Je(g,Rn,34.95,qn,-5.5,6.5,.55,.85,(m,z)=>i0(m,z)-.02,(m,z,M,y)=>[M,y]),Je(g,Rn,qn,40,-5.5,6.5,.85,.85,(m,z)=>i0(m,z)+.003,(m,z,M,y)=>[M,y]),Jo(g,[ts(34.95,5.5),ts(34.95,-6.5),ts(40,-6.5),ts(40,5.5)],1.5,(m,z)=>i0(m,z)-.02,.45)}{const a=o(t),c=[sa[0],...oa],h=[ae(123,0),ae(140.5,0)],f=oo("picasso-service-pavement"),d=[Nn,Bn,ls,oo("picasso-formal-garden-courtyard"),f,oo("picasso-hotel-apron"),oo("picasso-beach-road-forecourt"),oo("picasso-beach-lane-concrete"),oo("picasso-west-lawn-strip"),oo("picasso-west-brick-path")],p=(z,M)=>{let y=Math.min(Math.max(0,Fo(z,M,c)-3.2),Math.max(0,Fo(z,M,Vs)-1),Math.max(0,Fo(z,M,z1)-3),Math.max(0,Fo(z,M,h)-2.2));if(y>0){for(const R of d)if(y=Math.min(y,h3(z,M,R)),y===0)break}const b=ms(-112,-118,z)*ms(-32,-38,M),S=t0(.1,.12,b);let P=y<=4?.35:t0(.35,S,ms(4,8,y)),A=i0(z,M);const[G,q]=S1(z,M),I=z>=-15&&z<=12&&M>=45&&M<=78,T=G>=20&&G<=78&&q>=-4&&q<=8;if((I||T)&&(P=Math.max(P,.45),T||q<=9.5)){const[R,W]=qe(Ve(G,20,74),7.5);A=Math.min(A,i0(R,W))}let E=A-P;return M>=100&&z>=10?E=Math.min(E,-2.65):M>=102.5&&z>=-60&&(E=Math.min(E,-2.05)),E},g=ae(123,-6),u=ae(123,3),r=Math.max(-75,ae(123,0)[0]+18),l=[g,[-118,-35],[-145,-35],[-145,-95],[-115,-95],[-115,so.z0],[so.x1,so.z0],[so.x1,so.z1],[-84,so.z1],[-84,34],u];Ke(a,l,2,p,[f]);const i=(z,M,y)=>{const b=A1(z,M,!1),S=(P,A,G,q,I,T,E,R,W)=>{const D=Math.max(I,E),_=Math.max(T,R),L=Math.min(I,E)-.04,C=Math.min(T,R)-.04,H=I+T>=E+R?W:[-W[0],0,-W[2]];ln(a,[P[0],L,P[1]],[A[0],C,A[1]],[A[0],_,A[1]],[P[0],D,P[1]],[G,L],[q,C],[q,_],[G,D],H)};for(let P=0;P+1<b.length;P++){const A=b[P].p,G=b[P+1].p,q=b[P].s,I=b[P+1].s,T=G[0]-A[0],E=G[1]-A[1],R=Math.hypot(T,E);if(R<1e-5)continue;const W=[-E/R,0,T/R],D=p(A[0],A[1]),_=p(G[0],G[1]),L=y(A[0],A[1]),C=y(G[0],G[1]),N=D-L,H=_-C;if(N*H<-1e-6){const V=-N/(H-N),B=[t0(A[0],G[0],V),t0(A[1],G[1],V)],O=t0(q,I,V),J=t0(D,_,V);S(A,B,q,O,D,J,L,J,W),S(B,G,O,I,J,_,J,C,W)}else S(A,G,q,I,D,_,L,C,W)}};i([[-145,-35],[-118,-35],g],1,()=>0),i([u,[-84,34],[-84,so.z1],[r,so.z1]],1,()=>0);const v=-.27-.014,x=[-6,-5,-4,-3,-2,-1,0,1,2,3],w=x.map(z=>ae(123,z)),m=z=>z<=-5?t0(0,v,Ve(z+6,0,1)):z>=2?t0(v,0,Ve(z-2,0,1)):v;for(let z=0;z+1<x.length;z++){const M=x[z],y=x[z+1],b=w[z],S=w[z+1],P=S[0]-b[0],A=S[1]-b[1],G=Math.hypot(P,A);if(G<1e-5)continue;const q=[-A/G,0,P/G],I=p(b[0],b[1]),T=p(S[0],S[1]),E=m(M),R=m(y),W=I-E,D=T-R,_=(L,C,N,H,V,B,O,J)=>{const h0=Math.max(V,O),x0=Math.max(B,J),m0=Math.min(V,O)-.04,G0=Math.min(B,J)-.04,F0=V+B>=O+J?q:[-q[0],0,-q[2]];ln(a,[L[0],m0,L[1]],[C[0],G0,C[1]],[C[0],x0,C[1]],[L[0],h0,L[1]],[N,m0],[H,G0],[H,x0],[N,h0],F0)};if(W*D<-1e-6){const L=-W/(D-W),C=[t0(b[0],S[0],L),t0(b[1],S[1],L)],N=t0(M,y,L),H=t0(I,T,L);_(b,C,M,N,I,H,E,H),_(C,S,N,y,H,T,H,R)}else _(b,S,M,y,I,T,E,R)}}{const a=o(e.sea),c=-120,h=220,f=106,d=330,p=-2.6,g=1.2,u=12,r=8;for(let l=0;l<u;l++){const i=t0(c,h,l/u),v=t0(c,h,(l+1)/u);for(let x=0;x<r;x++){const w=t0(f,d,x/r),m=t0(f,d,(x+1)/r),z=t0(p,g,x/r),M=t0(p,g,(x+1)/r);da(a,[i,z,w],[v,z,w],[v,M,m],[i,M,m],[i,w],[v,w],[v,m],[i,m])}}}}const je=`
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
`;function u3(e){if(typeof document>"u")return Et({key:`x3-sign-${e}-fallback`,surface:"PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){ PS s = newPS(); s.albedo = vec3(0.85); s.rough = 0.55; return s; }"});const o=document.createElement("canvas"),t=e==="picasso"||e==="juangris"||e==="comunidad"||e==="90miles";o.width=t?512:256,o.height=t?128:256;const s=o.getContext("2d");if(s)if(e==="picasso"||e==="juangris"){s.fillStyle="#f2efe8",s.fillRect(0,0,o.width,o.height),s.strokeStyle="#222938",s.lineWidth=6,s.strokeRect(6,6,o.width-12,o.height-12),s.fillStyle="#172235",s.font="bold 46px Georgia, serif",s.textAlign="center",s.textBaseline="middle";const c=e==="picasso"?"CALLE DE PICASSO":"CALLE DE JUAN GRIS";s.fillText(c,o.width/2,o.height/2+2,o.width-36),s.strokeStyle="rgba(80,80,75,0.22)",s.lineWidth=2;for(let h=64;h<o.width;h+=64)s.beginPath(),s.moveTo(h,8),s.lineTo(h,o.height-8),s.stroke()}else e==="moto-p"?(s.fillStyle="#0e4ea3",s.fillRect(0,0,256,256),s.strokeStyle="#f4f6f9",s.lineWidth=10,s.strokeRect(10,10,236,236),s.fillStyle="#ffffff",s.font="bold 150px Arial, sans-serif",s.textAlign="left",s.textBaseline="middle",s.fillText("P",32,118),s.strokeStyle="#ffffff",s.lineWidth=9,s.beginPath(),s.arc(146,198,22,0,Math.PI*2),s.stroke(),s.beginPath(),s.arc(212,198,22,0,Math.PI*2),s.stroke(),s.beginPath(),s.moveTo(146,198),s.lineTo(170,168),s.lineTo(202,168),s.lineTo(212,198),s.moveTo(192,150),s.lineTo(210,150),s.stroke()):e==="extintor"?(s.fillStyle="#c11818",s.fillRect(0,0,256,256),s.strokeStyle="#f5f5f5",s.lineWidth=8,s.strokeRect(8,8,240,240),s.fillStyle="#ffffff",s.fillRect(102,76,52,98),s.fillRect(114,56,28,22),s.beginPath(),s.moveTo(142,62),s.lineTo(180,48),s.lineTo(184,62),s.lineTo(144,72),s.fill(),s.font="bold 36px Arial, sans-serif",s.textAlign="center",s.textBaseline="middle",s.fillText("EXTINTOR",128,214)):e==="rubbish"?(s.fillStyle="#f4f2ec",s.fillRect(0,0,256,256),s.strokeStyle="#8a8a85",s.lineWidth=8,s.strokeRect(4,4,248,248),s.fillStyle="#1c1f24",s.textAlign="center",s.textBaseline="middle",s.font="bold 34px Arial, sans-serif",s.fillText("RUBBISH",128,56),s.font="bold 30px Arial, sans-serif",s.fillText("COLLECTION",128,96),s.fillStyle="#4a4e54",s.fillRect(36,128,184,3),s.fillStyle="#1c1f24",s.font="bold 32px Arial, sans-serif",s.fillText("DEPOSITO",128,168),s.fillText("BASURA",128,208)):e==="comunidad"?(s.fillStyle="#efeae0",s.fillRect(0,0,512,128),s.fillStyle="#1d2833",s.textAlign="center",s.textBaseline="middle",s.font="bold 34px Georgia, serif",s.fillText("COMUNIDAD VILLACANA",256,46),s.font="bold 30px Georgia, serif",s.fillText("OFICINAS",256,92)):e==="oficinas-board"?(s.fillStyle="#f2efe7",s.fillRect(0,0,256,256),s.strokeStyle="#3a424a",s.lineWidth=8,s.strokeRect(8,8,240,240),s.fillStyle="#22303c",s.textAlign="center",s.font="bold 24px Georgia, serif",s.fillText("OFICINAS",128,62),s.fillText("VILLACANA",128,96),s.fillStyle="#5c6770",s.fillRect(42,120,172,3),s.fillRect(52,146,152,8),s.fillRect(62,172,132,8),s.fillRect(58,198,140,8)):e==="90miles"?(s.fillStyle="#141618",s.fillRect(0,0,512,128),s.strokeStyle="#d8d4ca",s.lineWidth=4,s.strokeRect(6,6,500,116),s.fillStyle="#f4f2ec",s.textAlign="center",s.textBaseline="middle",s.font="italic bold 66px Georgia, serif",s.fillText("90 miles",256,66)):e==="wheelchair"&&(s.fillStyle="#0e4ea3",s.fillRect(0,0,256,256),s.strokeStyle="#f4f6f9",s.lineWidth=10,s.strokeRect(10,10,236,236),s.fillStyle="#ffffff",s.strokeStyle="#ffffff",s.lineWidth=16,s.lineCap="round",s.lineJoin="round",s.beginPath(),s.arc(114,62,16,0,Math.PI*2),s.fill(),s.beginPath(),s.moveTo(114,86),s.lineTo(116,148),s.lineTo(172,148),s.lineTo(192,196),s.moveTo(116,118),s.lineTo(158,118),s.stroke(),s.beginPath(),s.arc(114,166,44,.25*Math.PI,1.38*Math.PI),s.stroke());const n=new I1(o);n.anisotropy=4,n.needsUpdate=!0;const a=Et({key:`x3-sign-${e}`,uniforms:{uSign:{value:n}},surface:je+`
uniform sampler2D uSign;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  vec3 texC = texture2D(uSign, clamp(uv, 0.0, 1.0)).rgb;
  s.albedo = pow(max(texC, vec3(0.0)), vec3(2.2));
  s.emissive = x3Bounce(s.albedo, wn, 0.92);
  s.rough = 0.50;
  return s;
}`});return a.name=`x3-sign-${e}`,a}function p3(e){const o=new Map,t=A=>{let G=o.get(A);return G||(G=u3(A),o.set(A,G)),G},s=Et({key:"x3-asphalt",surface:je+`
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
}`}),n=Et({key:"x3-stripe",surface:je+`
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
}`}),a=Et({key:"x3-blue-paint",surface:je+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float grit = vnoise2(wp.xz * 140.0);
  float wear = fbm2(wp.xz * 3.0);
  s.albedo = mix(vec3(0.14, 0.33, 0.56), vec3(0.24, 0.48, 0.74), wear) * (0.88 + 0.20 * grit);
  s.emissive = x3Bounce(s.albedo, wn, 0.64);
  s.rough = 0.82;
  s.height = 0.0011 * grit;
  return s;
}`}),c=Et({key:"x3-concrete",surface:je+`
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
}`}),h=Et({key:"x3-lane-concrete",surface:je+`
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
}`}),f=Et({key:"x3-azulejo",surface:je+`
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
}`}),d=Et({key:"x3-gravel",surface:je+`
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
}`}),p=Et({key:"x3-bin-dado",surface:je+`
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
}`}),g=Et({key:"x3-plaster",surface:je+`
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
}`}),u=Et({key:"x3-sandstone",surface:je+`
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
}`}),r=Et({key:"x3-red-stripe",surface:je+`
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
}`}),l=Et({key:"x3-blue-bollard",surface:je+`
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
}`}),i=Et({key:"x3-car-paint",surface:je+`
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
}`}),v=Et({key:"x3-car-glass",surface:je+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = vec3(0.035, 0.05, 0.065);
  s.emissive = x3Bounce(vec3(0.14, 0.18, 0.22), wn, 0.35);
  s.rough = 0.05;
  s.metal = 0.22;
  s.clear = 0.96;
  s.ccRough = 0.03;
  return s;
}`}),x=Et({key:"x3-tyre",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = vec3(0.055, 0.055, 0.06) * (0.85 + 0.25 * vnoise(wp * 45.0));
  s.rough = 0.92;
  return s;
}`}),w=Et({key:"x3-yellow-bin",surface:je+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float scuff = fbm3(wp * 4.5);
  s.albedo = vec3(0.86, 0.66, 0.05) * (0.86 + 0.20 * scuff);
  s.emissive = x3Bounce(s.albedo, wn, 0.68);
  s.rough = 0.50;
  return s;
}`}),m=Et({key:"x3-green-igloo",surface:je+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float scuff = fbm3(wp * 4.0);
  s.albedo = vec3(0.08, 0.38, 0.18) * (0.88 + 0.18 * scuff);
  s.emissive = x3Bounce(s.albedo, wn, 0.65);
  s.rough = 0.42;
  s.clear = 0.22;
  return s;
}`}),z=Et({key:"x3-grey-bin",surface:je+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float scuff = fbm3(wp * 4.5);
  s.albedo = vec3(0.30, 0.32, 0.34) * (0.86 + 0.22 * scuff);
  s.emissive = x3Bounce(s.albedo, wn, 0.68);
  s.rough = 0.58;
  return s;
}`}),M=Et({key:"x3-maroon-metal",surface:je+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float slat = smoothstep(0.25, 0.75, fract(uv.y * 16.0));
  s.albedo = vec3(0.28, 0.10, 0.08) * (0.78 + 0.28 * slat);
  s.emissive = x3Bounce(s.albedo, wn, 0.68);
  s.metal = 0.32;
  s.rough = 0.52;
  s.height = slat * 0.003;
  return s;
}`}),y=Et({key:"x3-foliage",params:{side:Vo},translucency:!0,surface:je+`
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
}`}),b=Et({key:"x3-sea",surface:`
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
}`}),S=Et({key:"x3-breeze-block",surface:je+`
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
}`}),P=Et({key:"x3-cast-grate",surface:je+`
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
}`});return{base:e,asphalt:s,asphaltStripe:n,disabledBlue:a,concrete:c,laneConcrete:h,azulejo:f,gravel:d,binDado:p,plaster:g,sandstone:u,redStripe:r,blueBollard:l,carPaint:i,carGlass:v,tyre:x,yellowBin:w,greenIgloo:m,greyBin:z,maroonMetal:M,leaf:y,sea:b,breezeBlock:S,castIronGrate:P,sign:t}}const l0=(e,o,t)=>new a0(e,o,t);function m3(e,o,t){let s=t[0],n=1/0;for(let a=0;a+1<t.length;a++){const[c,h]=t[a],[f,d]=t[a+1],p=f-c,g=d-h,u=p*p+g*g,r=u>1e-9?Math.max(0,Math.min(1,((e-c)*p+(o-h)*g)/u)):0,l=c+p*r,i=h+g*r,v=(e-l)*(e-l)+(o-i)*(o-i);v<n&&(n=v,s=[l,i])}return s}function Xa(e,o){const[t,s]=m3(e,o,Vs);return i0(t,s)-.03}function Pe(e,o,t,s,n,a,c,h,f,d,p){const g=-n,u=s,r=(l,i,v)=>[o+s*l+g*v,i,t+n*l+u*v];e.quad(r(a,d,f),r(c,d,f),r(c,p,f),r(a,p,f)),e.quad(r(c,d,h),r(a,d,h),r(a,p,h),r(c,p,h)),e.quad(r(c,d,f),r(c,d,h),r(c,p,h),r(c,p,f)),e.quad(r(a,d,h),r(a,d,f),r(a,p,f),r(a,p,h)),e.quad(r(a,p,f),r(c,p,f),r(c,p,h),r(a,p,h)),e.quad(r(a,d,h),r(c,d,h),r(c,d,f),r(a,d,f))}function bo(e,o,t){const[s,n,a,c]=o,[h,f,d,p]=t;e.quad(c,a,d,p),e.quad(n,s,h,f),e.quad(a,n,f,d),e.quad(s,c,p,h),e.quad(p,d,f,h),e.quad(s,n,a,c)}function Aa(e,o,t,s,n,a,c,h){const f=new a0(-Math.sin(t),0,Math.cos(t)).multiplyScalar(n*.5),d=o.clone().add(new a0(Math.cos(t)*s,a-c,Math.sin(t)*s)),p=o.clone().lerp(d,.48);p.y+=c*.28,e.seed=h,e.quad(pe(o),pe(p.clone().add(f)),pe(d),pe(p.sub(f)))}function De(e,o,t,s,n,a,c,h){const f=t.clone().normalize(),d=Math.abs(f.y)>.92?l0(1,0,0):l0(0,1,0),p=f.clone().cross(d).normalize(),g=p.clone().cross(f).normalize(),u=Math.cos(a),r=Math.sin(a),l=p.clone().multiplyScalar(u).addScaledVector(g,r).multiplyScalar(n*.5),i=g.clone().multiplyScalar(u).addScaledVector(p,-r),v=o.clone().addScaledVector(f,s),x=o.clone().addScaledVector(f,s*.48).addScaledVector(i,c);e.seed=h,e.quad(pe(o),pe(x.clone().add(l)),pe(v),pe(x.clone().sub(l)))}function ua(e,o,t,s,n,a,c,h,f,d,p){const g=s.clone().addScaledVector(n,a);_0(e,s,g,.011,.004,4);for(let u=0;u<f;u++){const r=.25+.75*u/Math.max(1,f-1),l=s.clone().lerp(g,r),i=u*2.39996+t()*.55,v=c*k(t,.78,1.22),x=h*k(t,.8,1.2),w=v*k(t,.22,.65),m=v*k(t,.16,.44);Aa(o,l,i,v,x,w,m,k(t,d,p))}}function vs(e,o,t,s,n,a,c,h=18,f){const d=f??i0(n,a),p=s()*Math.PI*2,g=k(s,.18,.52),u=11;let r=l0(n,d-.18,a);for(let v=1;v<=u;v++){const x=v/u,w=Math.sin(x*Math.PI*.78)*g,m=l0(n+Math.cos(p)*w,d-.18+(c+.18)*x,a+Math.sin(p)*w),z=t0(.29,.145,(v-1)/u)*(v===1?1.12:1),M=t0(.29,.145,x)*(1+.05*(v%2*2-1));_0(e,r,m,z,M,7),r=m}const l=r.clone().add(l0(0,.34,0));_0(e,r.clone().add(l0(0,-.18,0)),l,.21,.16,7);for(let v=0;v<6;v++){const x=v/6*Math.PI*2+s()*.3,w=r.clone().add(l0(Math.cos(x)*.14,-.08,Math.sin(x)*.14)),m=r.clone().add(l0(Math.cos(x)*.44,-.68-s()*.28,Math.sin(x)*.44));_0(e,w,m,.036,.012,4)}const i=r.clone().add(l0(0,.18,0));for(let v=0;v<h;v++){const x=v<5?0:v<12?1:2,w=v*2.39996+s()*.28,m=Math.cos(w),z=Math.sin(w),M=-z,y=m,b=(x===0?1.85:x===1?2.55:2.35)*k(s,.88,1.14),S=x===0?1.35:x===1?.72:.12,P=x===0?-.15:x===1?-.85:-1.55,A=5;let G=i.clone();for(let q=1;q<=A;q++){const I=q/A,T=Math.sin(I*Math.PI*.85)*S+I*I*P,E=i.clone().add(l0(m*b*I,T,z*b*I));_0(o,G,E,t0(.028,.008,(q-1)/A),t0(.028,.005,I),4);const R=q===1?1:2;for(let W=0;W<R;W++){const D=(W+.5)/R,_=(q-1+D)/A;if(_<.16)continue;const L=G.clone().lerp(E,D),C=Math.sin(Math.min(1,(_-.12)/.88)*Math.PI),N=(.36+.44*C)*k(s,.88,1.12),H=.055+.03*C,V=k(s,.55,.88);for(const B of[-1,1]){const O=l0(M*B*.76+m*.48,.24-.55*_,y*B*.76+z*.48).normalize(),J=L.clone().addScaledVector(O,N*.52);J.y+=.05;const h0=L.clone().addScaledVector(O,N);h0.y-=N*.36;const x0=l0(m*H*.5,.02,z*H*.5);t.seed=V,t.quad(pe(L),pe(J.clone().add(x0)),pe(h0),pe(J.clone().sub(x0)))}}G=E}}}function yn(e,o,t,s,n,a,c,h=0){const f=i0(n,a)+h,d=1.05*c,p=l0(n,f-.16-h,a),g=l0(n+k(s,-.06,.06),f+d,a+k(s,-.06,.06));_0(e,p,g,.19*c,.15*c,7);const u=13;for(let r=0;r<u;r++){const l=r*2.39996+s()*.25,i=r<4?.88:r<9?.52:.16,v=(.72+s()*.28)*c,x=Math.cos(l),w=Math.sin(l),m=g.clone().add(l0(x*v*Math.cos(i),Math.sin(i)*v,w*v*Math.cos(i)));_0(o,g,m,.022*c,.014*c,4);const z=(.62+s()*.16)*c;for(let M=-3;M<=3;M++){const y=l+M*.26,b=z*(1-Math.abs(M)*.07),S=(.24-Math.abs(M)*.04)*c,P=(.28+Math.abs(M)*.05)*c;Aa(t,m,y,b,.095*c,S,P,k(s,.42,.78))}}}function v3(e,o,t,s,n,a,c=.16){const h=i0(s,n),f=h+c,d=l0(s,f+.68,n);_0(e,l0(s,h-.15,n),d,.19,.135,8);const p=l0(s,f+a,n);_0(o,d.clone().add(l0(0,-.06,0)),p,.115,.062,6);for(let g=0;g<18;g++){const u=g*2.39996+k(t,-.18,.18),r=g/18,l=l0(s+Math.cos(u)*.05,f+.56+r*.55,n+Math.sin(u)*.05),i=.28+k(t,.14,.62),v=s+Math.cos(u)*i,x=n+Math.sin(u)*i,w=l0(v,l.y+k(t,.16,.34),x),m=f+a*k(t,.62,.98),z=l0(v+Math.cos(u)*.05,m,x+Math.sin(u)*.05);if(_0(o,l,w,.088,.072,6),_0(o,w,z,.074,.042,6),g%2===0){const M=w.clone().lerp(z,.38),y=M.x+Math.cos(u+.35)*.22,b=M.z+Math.sin(u+.35)*.22,S=l0(y,M.y+.16,b),P=l0(y,m-k(t,.12,.36),b);_0(o,M,S,.058,.048,6),_0(o,S,P,.05,.03,6)}}}function Za(e,o,t,s,n,a,c=0){const h=i0(s,n),f=l0(s,h+c+.42*a,n);_0(e,l0(s,h-.14,n),f,.085*a,.065*a,6);for(let d=0;d<20;d++){const p=d/20,g=d*2.39996+t()*.2,u=(.58+.26*(1-Math.abs(p-.5)))*a,r=(.58*p-.06)*a,l=.07*a,i=f.clone().add(l0(0,(p-.5)*.14*a,0));Aa(o,i,g,u,.075*a,r,l,k(t,.32,.65))}}function pa(e,o,t,s,n,a=20,c=1,h=1){const f=n.length;if(f<2)return;const d=[];for(let u=0;u<f;u++){const r=n[Math.max(0,u-1)],l=n[Math.min(f-1,u+1)],i=l[0]-r[0],v=l[1]-r[1],x=Math.hypot(i,v)||1;d.push([v/x,-i/x])}const p=a+1,g=e.vertexCount;for(let u=0;u<f;u++){const[r,l]=n[u],[i,v]=d[u],x=h>1e-6?Math.max(0,Math.min(1,l/h)):0;for(let w=0;w<=a;w++){const m=w/a*Math.PI*2,z=Math.cos(m),M=Math.sin(m),y=w/a*c;e.vertex([o+z*r,t+l,s+M*r],r<1e-5?[0,v>=0?1:-1,0]:[z*i,v,M*i],y,x)}}for(let u=0;u+1<f;u++)for(let r=0;r<a;r++){const l=g+u*p+r,i=g+u*p+r+1,v=g+(u+1)*p+r,x=g+(u+1)*p+r+1;e.tri(i,l,v),e.tri(i,v,x)}}function Mn(e,o,t,s,n,a,c,h=10,f=6){const d=h+1,p=e.vertexCount;for(let g=0;g<=f;g++){const u=-Math.PI*.5+g/f*Math.PI,r=Math.cos(u),l=Math.sin(u);for(let i=0;i<=h;i++){const v=i/h*Math.PI*2,x=Math.cos(v),w=Math.sin(v),m=x*r,z=l,M=w*r;e.vertex([o+m*n,t+z*a,s+M*c],[m,z,M],i/h,g/f)}}for(let g=0;g<f;g++)for(let u=0;u<h;u++){const r=p+g*d+u,l=p+g*d+u+1,i=p+(g+1)*d+u,v=p+(g+1)*d+u+1;e.tri(l,r,i),e.tri(l,i,v)}}function g3(e,o,t=2){let s=e.map(n=>[n[0],n[1]]);for(let n=0;n<t&&!(s.length<3);n++){const a=[];o||a.push(s[0]);const c=o?s.length:s.length-1;for(let h=0;h<c;h++){const f=s[h],d=s[(h+1)%s.length];a.push([f[0]*.75+d[0]*.25,f[1]*.75+d[1]*.25]),a.push([f[0]*.25+d[0]*.75,f[1]*.25+d[1]*.75])}o||a.push(s[s.length-1]),s=a}return s}function Sn(e,o,t,s,n,a,c,h=0,f=.12,d=.38,p=2,g=i0){const u=p>0?g3(s,c,p):[...s],r=u.length;if(r<(c?3:2))return;const i=n*.82*.5,v=a*.93,x=Math.min(.1,v*.2),w=Math.min(.075,i*.28),m=[];for(let b=0;b<r;b++){const S=u[c?(b-1+r)%r:Math.max(0,b-1)],P=u[b],A=u[c?(b+1)%r:Math.min(r-1,b+1)];let G=P[0]-S[0],q=P[1]-S[1];const I=Math.hypot(G,q);I>1e-6&&(G/=I,q/=I);let T=A[0]-P[0],E=A[1]-P[1];const R=Math.hypot(T,E);R>1e-6&&(T/=R,E/=R);let W=I>1e-6&&R>1e-6?G+T:R>1e-6?T:G,D=I>1e-6&&R>1e-6?q+E:R>1e-6?E:q;const _=Math.hypot(W,D)||1;W/=_,D/=_;const L=-D,C=W;let N=1;if(I>1e-6&&R>1e-6){const H=L*-q+C*G;N=H>.4?Math.min(1.35,1/H):1.35}m.push({rx:L,rz:C,scale:N})}const z=u.map(([b,S])=>g(b,S)),M=(b,S,P)=>[u[b][0]+m[b].rx*S*m[b].scale,P,u[b][1]+m[b].rz*S*m[b].scale],y=c?r:r-1;for(let b=0;b<y;b++){const S=(b+1)%r,P=z[b]-.14,A=z[S]-.14,G=z[b]+h+v,q=z[S]+h+v,I=G-x,T=q-x;e.quad(M(b,i,P),M(S,i,A),M(S,i*.96,T),M(b,i*.96,I)),e.quad(M(b,i*.96,I),M(S,i*.96,T),M(S,i-w,q),M(b,i-w,G)),e.quad(M(S,-i,A),M(b,-i,P),M(b,-i*.96,I),M(S,-i*.96,T)),e.quad(M(S,-i*.96,T),M(b,-i*.96,I),M(b,-(i-w),G),M(S,-(i-w),q)),e.quad(M(b,-(i-w),G),M(b,i-w,G),M(S,i-w,q),M(S,-(i-w),q)),e.quad(M(b,i,P),M(b,-i,P),M(S,-i,A),M(S,i,A))}if(!c){const b=z[0]-.14,S=z[0]+h+v;e.quad(M(0,-i,b),M(0,i,b),M(0,i-w,S),M(0,-(i-w),S));const P=r-1,A=z[P]-.14,G=z[P]+h+v;e.quad(M(P,i,A),M(P,-i,A),M(P,-(i-w),G),M(P,i-w,G))}for(let b=0;b<y;b++){const S=u[b],P=u[(b+1)%r],A=P[0]-S[0],G=P[1]-S[1],q=Math.hypot(A,G);if(q<.04)continue;const I=A/q,T=G/q,E=-T,R=I,W=Math.max(1,Math.round(q/.19));for(let D=0;D<W;D++){const _=(D+.5+k(t,-.22,.22))/W,L=S[0]+A*_,C=S[1]+G*_,N=g(L,C)+h,H=a>.9?4:3;for(const V of[-1,1])for(let B=0;B<H;B++){const O=(B+.5+k(t,-.2,.2))/H,J=N+a*(.08+.84*O),h0=V*i*(B===H-1?.88:.98),x0=l0(L+E*h0,J,C+R*h0),m0=l0(E*V*k(t,.45,.95)+I*k(t,-.75,.75),k(t,-.22,.62),R*V*k(t,.45,.95)+T*k(t,-.75,.75));De(o,x0,m0,k(t,.12,.19),k(t,.08,.13),k(t,-1.1,1.1),.02,k(t,f,d))}for(const V of[-.6,0,.6]){const B=V*i+k(t,-.04,.04),O=l0(L+E*B,N+a*k(t,.88,.97),C+R*B),J=l0(E*k(t,-.65,.65)+I*k(t,-.75,.75),k(t,.28,.8),R*k(t,-.65,.65)+T*k(t,-.75,.75));De(o,O,J,k(t,.13,.2),k(t,.09,.14),k(t,-1.2,1.2),.022,k(t,f,d))}}}}function zn(e,o,t,s,n,a,c=0){const h=i0(s,n)+c,f=l0(s,h-.14,n),d=16;for(let p=0;p<d;p++){const g=p<6?0:p<12?1:2,u=p*2.39996+k(t,-.22,.22),r=(g===0?.22:g===1?.52:.76)*a*k(t,.82,1.18),l=(g===0?1.42:g===1?1.12:.78)*a*k(t,.86,1.14),i=Math.cos(u),v=Math.sin(u),x=l0(s+i*r,h+l,n+v*r);_0(e,f,x,.026*a,.015*a,5);const w=(g===0?.78:g===1?.88:.74)*a*k(t,.88,1.14),m=(.28+.08*(1-g*.2))*a*k(t,.88,1.14),z=l0(i*.82,g===0?.72:g===1?.42:.16,v*.82).normalize(),M=x.clone().addScaledVector(z,w*.54),y=l0(i*.94,g===0?.24:g===1?-.14:-.36,v*.94).normalize(),b=k(t,.44,.82);De(o,x,z,w*.62,m,k(t,-.35,.35),.045*a,b),De(o,M,y,w*.58,m*.86,k(t,-.45,.45),.035*a,b+.04)}}function B1(e,o,t,s,n,a,c,h,f=0,d=.14,p=.38,g=i0){const u=h?n.length:n.length-1,r=a*.76,l=c*.9;for(let i=0;i<u;i++){const v=n[i],x=n[(i+1)%n.length],w=x[0]-v[0],m=x[1]-v[1],z=Math.hypot(w,m);if(z<.05)continue;const M=w/z,b=-(m/z),S=M,P=Math.max(1,Math.ceil(z/1.2));for(let q=0;q<P;q++){const I=q/P,T=(q+1)/P,E=v[0]+w*I,R=v[1]+m*I,W=v[0]+w*T,D=v[1]+m*T,_=g(E,R),L=g(W,D),C=r*.5,N=[[E-b*C,_-.12,R-S*C],[W-b*C,L-.12,D-S*C],[W+b*C,L-.12,D+S*C],[E+b*C,_-.12,R+S*C]],H=[[E-b*C*.94,_+f+l,R-S*C*.94],[W-b*C*.94,L+f+l,D-S*C*.94],[W+b*C*.94,L+f+l,D+S*C*.94],[E+b*C*.94,_+f+l,R+S*C*.94]];bo(e,N,H)}const G=Math.max(1,Math.round(z/.42));for(let q=0;q<G;q++){const I=(q+.5)/G,T=v[0]+w*I+(s()-.5)*.06,E=v[1]+m*I+(s()-.5)*.06,R=g(T,E),W=R+f,D=l0(T,R-.12,E),_=l0(T,W+c*k(s,.78,.88),E);_0(o,D,_,.018,.008,4),ua(o,t,s,_.clone(),l0((s()-.5)*.4,.92,(s()-.5)*.4).normalize(),.1,.22,.12,5,d,p);for(const L of[-1,1]){const C=W+c*k(s,.36,.72),N=l0(T,C,E),H=l0(b*L,k(s,.08,.45),S*L).normalize();ua(o,t,s,N,H,a*.44,.21,.11,4,d,p)}}}}function Mr(e,o,t,s,n,a,c,h,f=36,d=0,p=.14,g=.4){const r=c*.84*.5,l=h*.94,i=Math.min(.11,l*.18),v=Math.min(.085,r*.24),x=[],w=[],m=[];for(let I=0;I<f;I++){const T=I/f*Math.PI*2,E=Math.cos(T),R=Math.sin(T);x.push(E),w.push(R),m.push(i0(s+E*a,n+R*a))}const z=(I,T,E)=>[s+x[I]*T,E,n+w[I]*T],M=a+r,y=a+r*.98,b=a+r-v,S=Math.max(.2,a-r),P=Math.max(.2,a-r*.98),A=Math.max(.2,a-r+v);for(let I=0;I<f;I++){const T=(I+1)%f,E=m[I]-.12,R=m[T]-.12,W=m[I]+d+l,D=m[T]+d+l,_=W-i,L=D-i;e.quad(z(T,M,R),z(I,M,E),z(I,y,_),z(T,y,L)),e.quad(z(T,y,L),z(I,y,_),z(I,b,W),z(T,b,D)),e.quad(z(I,S,E),z(T,S,R),z(T,P,L),z(I,P,_)),e.quad(z(I,P,_),z(T,P,L),z(T,A,D),z(I,A,W)),e.quad(z(I,A,W),z(T,A,D),z(T,b,D),z(I,b,W)),e.quad(z(T,S,R),z(I,S,E),z(I,M,E),z(T,M,R))}const G=2*Math.PI*a,q=Math.max(f*2,Math.round(G/.21));for(let I=0;I<q;I++){const T=(I+k(t,-.25,.25))/q*Math.PI*2,E=Math.cos(T),R=Math.sin(T),W=-R,D=E,_=i0(s+E*a,n+R*a)+d;for(let L=0;L<3;L++){const C=(L+.5+k(t,-.18,.18))/3,N=_+h*(.14+.78*C),H=a+r*(L===2?.88:.96),V=l0(s+E*H,N,n+R*H);for(let B=0;B<2;B++){const O=k(t,-.85,.85),J=l0(E*k(t,.45,.95)+W*O,k(t,-.25,.65),R*k(t,.45,.95)+D*O);De(o,V,J,k(t,.16,.24),k(t,.11,.16),k(t,-1.1,1.1),k(t,.015,.035),k(t,p,g))}}for(let L=0;L<2;L++){const C=_+h*(.34+.42*L+k(t,-.06,.06)),N=Math.max(.2,a-r*.94),H=l0(s+E*N,C,n+R*N),V=k(t,-.75,.75),B=l0(-E*k(t,.45,.9)+W*V,k(t,-.15,.55),-R*k(t,.45,.9)+D*V);De(o,H,B,k(t,.16,.23),k(t,.11,.16),k(t,-1,1),.025,k(t,p,g))}for(const L of[-r*.62,0,r*.62]){const C=a+L+k(t,-.05,.05),N=l0(s+E*C,_+h*k(t,.88,.96),n+R*C),H=l0(E*k(t,-.65,.65)+W*k(t,-.75,.75),k(t,.28,.78),R*k(t,-.65,.65)+D*k(t,-.75,.75));De(o,N,H,k(t,.17,.25),k(t,.12,.17),k(t,-1.2,1.2),.025,k(t,p,g))}}}function gs(e,o,t,s,n,a,c,h,f,d=.24,p=5,g){const u=g??i0(s,n),r=a*k(t,.34,.42),l=l0(s,u-.18,n),i=l0(s+k(t,-.14,.14),u+r*.55,n+k(t,-.14,.14)),v=l0(s+k(t,-.22,.22),u+r,n+k(t,-.22,.22));_0(e,l,i,d*1.15,d*.92,8),_0(e,i,v,d*.92,d*.74,8);for(let x=0;x<p;x++){const w=x/p*Math.PI*2+k(t,-.35,.35),m=c*k(t,.35,.56),z=(a-r)*k(t,.44,.65),M=v.clone().add(l0(Math.cos(w)*m,z,Math.sin(w)*m));_0(e,v,M,d*.52,d*.32,7);for(let y=0;y<3;y++){const b=w+(y-1)*.65+k(t,-.22,.22),S=c*k(t,.32,.55),P=(a-r)*k(t,.18,.46),A=M.clone().add(l0(Math.cos(b)*S,P,Math.sin(b)*S));_0(e,M,A,d*.28,d*.11,5);for(let G=0;G<4;G++){const q=b+(G-1.5)*.85+t()*.3,I=l0(Math.cos(q),k(t,-.15,.58),Math.sin(q)).normalize(),T=M.clone().lerp(A,.55+.45*(G/3));ua(e,o,t,T,I,k(t,.65,1.15),k(t,.42,.68),k(t,.24,.38),7,h,f)}}}}function w3(e,o,t,s,n,a,c,h=.34){const f=i0(s,n),d=a*k(t,.33,.39),p=l0(s,f-.22,n),g=l0(s+k(t,-.12,.12),f+d*.54,n+k(t,-.12,.12)),u=l0(s+k(t,-.18,.18),f+d,n+k(t,-.18,.18));_0(e,p,g,h*1.18,h*.94,8),_0(e,g,u,h*.94,h*.78,8);const r=(v,x,w)=>{for(let m=0;m<w;m++){const z=m*2.39996+t()*.65,M=k(t,-.45,.72),y=x*k(t,.08,.68),b=Math.cos(M),S=l0(Math.cos(z)*b,Math.sin(M),Math.sin(z)*b),P=v.clone().addScaledVector(S,y),A=S.clone().add(l0(k(t,-.35,.35),k(t,-.25,.42),k(t,-.35,.35))),G=k(t,.45,.75),q=G*k(t,.68,.86);De(o,P,A,G,q,k(t,-1.25,1.25),G*k(t,.08,.18),k(t,1.55,1.98))}},l=7;for(let v=0;v<l;v++){const x=v/l*Math.PI*2+k(t,-.24,.24),w=v%3===0,m=c*k(t,w?.3:.42,w?.5:.64),z=(a-d)*k(t,w?.48:.28,w?.68:.52),M=u.clone().add(l0(Math.cos(x)*m,z,Math.sin(x)*m));_0(e,u,M,h*.54,h*.32,7);for(let y=0;y<4;y++){const b=x+(y-1.5)*.54+k(t,-.18,.18),S=c*k(t,.32,.56),P=(a-d)*k(t,w?.16:.04,w?.44:.34),A=M.clone().add(l0(Math.cos(b)*S,P,Math.sin(b)*S));A.y=Math.max(f+4.35,A.y),_0(e,M,A,h*.28,h*.11,5);const G=M.clone().lerp(A,.58);r(G,.95,10);for(let q=0;q<3;q++){const I=b+(q-1)*.72+k(t,-.22,.22),T=k(t,.85,1.45),E=k(t,-.18,.78),R=M.clone().lerp(A,.7+.3*(q/2)),W=R.clone().add(l0(Math.cos(I)*T,E,Math.sin(I)*T));W.y=Math.max(f+4.15,W.y),_0(e,R,W,.036,.012,4),r(W,1.05,14)}}}const i=f+a*.76;for(let v=0;v<18;v++){const x=v*2.39996+t()*.4,w=c*k(t,.14,.72),m=i+(1-w/(c*.85)*.55)*a*.19+k(t,-.4,.45);r(l0(s+Math.cos(x)*w,m,n+Math.sin(x)*w),1.15,10)}}function no(e,o,t,s,n=3,a=0,c=0){if(o.length<2)return;const h=[],f=[],d=o.length;for(let b=0;b+1<d;b++){const S=o[Math.max(0,b-1)],P=o[b],A=o[b+1],G=o[Math.min(d-1,b+2)],q=t[Math.max(0,b-1)],I=t[b],T=t[b+1],E=t[Math.min(d-1,b+2)],R=b===d-2?n+1:n;for(let W=0;W<R;W++){const D=W/n,_=D*D,L=_*D,C=(N,H,V,B)=>.5*(2*H+(-N+V)*D+(2*N-5*H+4*V-B)*_+(-N+3*H-3*V+B)*L);h.push(l0(C(S.x,P.x,A.x,G.x),C(S.y,P.y,A.y,G.y),C(S.z,P.z,A.z,G.z))),f.push(Math.max(.004,C(q,I,T,E)))}}const p=h.length,g=s+1,u=[];for(let b=0;b<p;b++){const S=h[Math.max(0,b-1)],P=h[Math.min(p-1,b+1)];u.push(P.clone().sub(S).normalize())}const r=[],l=[],i=u[0],v=Math.abs(i.y)>.92?l0(1,0,0):l0(0,1,0);let x=i.clone().cross(v).normalize();for(let b=0;b<p;b++){const S=u[b],P=x.clone().addScaledVector(S,-x.dot(S));x=P.lengthSq()>1e-8?P.normalize():S.clone().cross(Math.abs(S.y)>.9?l0(1,0,0):l0(0,1,0)).normalize();const A=S.clone().cross(x).normalize();r.push(x.clone()),l.push(A)}const w=[],m=[],z=[0];for(let b=1;b<p;b++)z.push(z[b-1]+h[b].distanceTo(h[b-1]));for(let b=0;b<p;b++){const S=b/Math.max(1,p-1),P=b===0?f[1]-f[0]:b===p-1?f[p-1]-f[p-2]:(f[b+1]-f[b-1])*.5,A=b===0?Math.max(1e-4,z[1]-z[0]):b===p-1?Math.max(1e-4,z[p-1]-z[p-2]):Math.max(1e-4,(z[b+1]-z[b-1])*.5),G=P/A,q=[],I=[];for(let T=0;T<=s;T++){const E=T/s*Math.PI*2,R=Math.cos(E),W=Math.sin(E),D=r[b].clone().multiplyScalar(R).addScaledVector(l[b],W),_=a>0?1+a*(.62*Math.sin(E*5+c+S*4.2)+.38*Math.cos(E*3-c*1.3+S*6.5)):1,L=f[b]*_,C=h[b].clone().addScaledVector(D,L),N=D.clone().addScaledVector(u[b],-G).normalize();q.push(pe(C)),I.push(pe(N))}w.push(q),m.push(I)}const M=e.vertexCount;for(let b=0;b<p;b++){const S=z[b];for(let P=0;P<=s;P++)e.vertex(w[b][P],m[b][P],P/s*(2*Math.PI*f[b]),S)}for(let b=0;b+1<p;b++)for(let S=0;S<s;S++){const P=M+b*g+S,A=M+b*g+S+1,G=M+(b+1)*g+S,q=M+(b+1)*g+S+1;e.tri(P,A,q),e.tri(P,q,G)}const y=(b,S)=>{const P=S?u[b]:u[b].clone().negate(),A=pe(P),G=h[b].clone().addScaledVector(P,S?f[b]*.25:0),q=e.vertex(pe(G),A,0,0),I=e.vertexCount;for(let T=0;T<s;T++)e.vertex(w[b][T],A,0,0);for(let T=0;T<s;T++){const E=(T+1)%s;S?e.tri(q,I+T,I+E):e.tri(q,I+E,I+T)}};y(0,!1),y(p-1,!0)}function Qn(e,o,t,s,n,a,c){const h=s.clone().normalize(),f=t.clone(),d=t.clone().addScaledVector(h,.1),p=t.clone().addScaledVector(h,.23),g=t.clone().addScaledVector(h,.34),u=t.clone().addScaledVector(h,.41);no(e,[f,d,p,g,u],[n,a*.96,a*1.12,a*.88,a*.34],14,2,.1,o()*Math.PI*2);for(let r=0;r<5;r++){const l=r/5*Math.PI*2+k(o,-.28,.28),i=p.clone().add(l0(Math.cos(l)*a*.32,-.03,Math.sin(l)*a*.32)),v=i.clone().add(l0(Math.cos(l)*a*.56,k(o,.02,.09),Math.sin(l)*a*.56)),x=v.clone().add(l0(Math.cos(l)*a*.22,.05,Math.sin(l)*a*.22));no(e,[i,v,x],[a*.46,a*.4,a*.14],10,2,.08,r)}for(let r=0;r<c;r++){const l=r/c*Math.PI*2+k(o,-.32,.32),i=a*k(o,.22,.68),v=g.clone().add(l0(Math.cos(l)*i,k(o,-.05,.04),Math.sin(l)*i)),x=k(o,.22,.42),w=k(o,.06,.18),m=v.clone().add(l0(Math.cos(l)*w*.68,x*.52,Math.sin(l)*w*.68)),z=m.clone().add(l0(Math.cos(l+k(o,-.3,.3))*w*.36,x*.48,Math.sin(l+k(o,-.3,.3))*w*.36)),M=k(o,.02,.03);if(no(e,[v,m,z],[M,M*.58,.007],8,2),r%2===0){const y=l+(r%4===0?.65:-.65),b=k(o,.14,.24),S=m.clone().add(l0(Math.cos(y)*b*.55,b*.84,Math.sin(y)*b*.55));no(e,[m,m.clone().lerp(S,.55),S],[M*.55,M*.35,.006],6,1)}}}function x3(e,o,t,s){const n=i0(t,s),a=(l,i,v)=>l0(t+l,n+i,s+v),c=[a(0,-.2,0),a(.014,.16,-.01),a(.044,.66,-.026),a(.056,1.24,-.016),a(.02,1.76,.016),a(-.02,2.18,.028)];no(e,c,[.3,.236,.204,.194,.21,.242],16,3,.055,.4);for(let l=0;l<5;l++){const i=l/5*Math.PI*2+k(o,-.22,.22),v=a(Math.cos(i)*.26,-.18,Math.sin(i)*.26),x=a(Math.cos(i)*.18,.12,Math.sin(i)*.18),w=a(Math.cos(i)*.09,.48,Math.sin(i)*.09);no(e,[v,x,w],[.105,.078,.032],10,2)}const f=c[c.length-1];no(e,[a(-.08,1.84,.05),a(-.22,1.96,.1),a(-.28,2.02,.12)],[.082,.056,.024],10,2,.08,1.1);const d=[f.clone().add(l0(.04,-.04,-.02)),a(.24,2.66,-.15),a(.42,3.2,-.27),a(.48,3.68,-.34),a(.46,4.04,-.34)];no(e,d,[.158,.136,.122,.114,.124],12,3,.05,.9),Qn(e,o,d[4],l0(.06,1,-.05),.124,.182,8);const p=[d[2].clone(),a(.64,3.38,-.18),a(.79,3.68,-.09)];no(e,p,[.106,.092,.1],12,2,.06,2.1),Qn(e,o,p[2],l0(.26,.95,.14),.1,.154,7);const g=[f.clone().add(l0(-.04,-.04,.02)),a(-.24,2.62,.14),a(-.38,3.16,.25),a(-.44,3.64,.3),a(-.4,3.98,.29)];no(e,g,[.152,.132,.118,.11,.12],12,3,.05,1.7),Qn(e,o,g[4],l0(-.08,1,.06),.12,.176,8);const u=[f.clone().add(l0(-.1,.08,.06)),a(-.46,2.64,.28),a(-.76,3,.45),a(-.84,3.44,.49)];no(e,u,[.122,.102,.092,.1],12,3,.06,2.8),Qn(e,o,u[3],l0(-.18,.98,.12),.1,.152,7);const r=[f.clone().add(l0(-.02,0,-.04)),a(-.08,2.74,-.34),a(-.14,3.28,-.56),a(-.12,3.72,-.62)];no(e,r,[.132,.112,.1,.108],12,3,.05,3.6),Qn(e,o,r[3],l0(-.04,.98,-.18),.108,.156,7)}function b3(e,o,t,s,n,a,c){const h=i0(n,a),f=[l0(n,h-.2,a),l0(n,h+c*.35,a),l0(n,h+c*.72,a),l0(n,h+c,a)];no(e,f,[.3,.22,.12,.028],12,3);const d=19;for(let g=0;g<d;g++){const u=g/(d-1),r=h+t0(2.4,c-.18,u),l=t0(3.45,.38,Math.pow(u,.9)),i=g<7?8:g<14?7:6,v=g*.68;for(let x=0;x<6;x++){const w=v+x/6*Math.PI*2+k(s,-.18,.18),m=l0(n+Math.cos(w)*.14,r-.04,a+Math.sin(w)*.14),z=l0(Math.cos(w)*.85,.52,Math.sin(w)*.85);De(t,m,z,t0(.64,.28,u),t0(.24,.13,u),k(s,-.45,.45),.035,k(s,.08,.24))}for(let x=0;x<i;x++){const w=v+x/i*Math.PI*2+k(s,-.07,.07),m=Math.cos(w),z=Math.sin(w),M=-z,y=m,b=l0(n,r,a),S=l0(n+m*l*.56,r-l*.06,a+z*l*.56),P=l0(n+m*l,r+l*.19,a+z*l);_0(e,b,S,t0(.052,.02,u),t0(.032,.012,u),5),_0(o,b.clone().lerp(S,.18),S.clone().add(l0(0,.03,0)),t0(.14,.06,u),t0(.11,.045,u),6),_0(o,S.clone().add(l0(0,.03,0)),P.clone().add(l0(0,.04,0)),t0(.11,.045,u),t0(.042,.018,u),6);const A=Math.max(5,Math.round(l*4.2));for(let G=1;G<=A;G++){const q=G/A,I=q<.56?b.clone().lerp(S,q/.56):S.clone().lerp(P,(q-.56)/.44),T=t0(1,.58,q*.72)*t0(1,.48,u);for(const E of[-1,1]){const R=l0(m*.64+M*E*.74,k(s,.24,.58),z*.64+y*E*.74);De(t,I,R,k(s,.34,.48)*T,k(s,.14,.2)*T,k(s,-.55,.55),.03,k(s,.08,.3));const W=l0(m*.42+M*E*.46,k(s,.72,1.08),z*.42+y*E*.46);De(t,I.clone().add(l0(0,.03,0)),W,k(s,.24,.36)*T,k(s,.11,.16)*T,k(s,-.7,.7),.025,k(s,.1,.34))}}for(let G=0;G<4;G++){const q=l0(m*.78+M*(G-1.5)*.36,k(s,.55,.98),z*.78+y*(G-1.5)*.36);De(t,P,q,t0(.38,.2,u),t0(.15,.09,u),k(s,-.45,.45),.025,k(s,.1,.32))}}}const p=l0(n,h+c-.22,a);_0(o,p,p.clone().add(l0(0,.65,0)),.075,.014,6);for(let g=0;g<10;g++){const u=g*2.39996+s()*.22,r=p.clone().add(l0(Math.cos(u)*.05,g*.06,Math.sin(u)*.05)),l=l0(Math.cos(u)*.32,1,Math.sin(u)*.32);De(t,r,l,k(s,.26,.38),k(s,.1,.15),k(s,-.45,.45),.02,k(s,.08,.28))}}function y3(e,o,t,s,n,a,c,h,f){const d=i0(s,n),p=k(t,-.07,.07),g=k(t,-.07,.07),u=t()*Math.PI*2,r=10,l=[0,.16,.38,.58,.75,.87,.94],i=[.94,.98,.94,.82,.64,.38,.18],v=[];for(let b=0;b<l.length;b++){const S=l[b],P=b===0?d-.22:d+a*S,A=s+p*S,G=n+g*S,q=c*i[b],I=[];for(let T=0;T<r;T++){const E=T/r*Math.PI*2+u*.25,R=1+.08*Math.sin(E*2+u+S*3.1)+.05*Math.cos(E*3-u*1.4+S*4.5),W=q*R;I.push([A+Math.cos(E)*W,P,G+Math.sin(E)*W])}v.push(I)}for(let b=0;b+1<v.length;b++){const S=v[b],P=v[b+1];for(let A=0;A<r;A++){const G=(A+1)%r;e.quad(S[G],S[A],P[A],P[G])}}const x=[s+p*.97,d+a*.97,n+g*.97],w=v[v.length-1],m=[0,1,0],z=e.vertex(x,m,0,0);for(let b=0;b<r;b++){const S=(b+1)%r,P=e.vertex(w[S],m,0,0),A=e.vertex(w[b],m,0,0);e.tri(z,P,A)}const M=12;for(let b=0;b<M;b++){const S=.06+b/(M-1)*.88,P=d+a*S,A=s+p*S,G=n+g*S,q=S<.36?t0(.95,.98,S/.36):t0(.98,.22,Math.pow((S-.36)/.64,1.25)),I=c*q,T=8;for(let E=0;E<T;E++){const R=u+b*.48+E/T*Math.PI*2+k(t,-.18,.18),W=Math.cos(R),D=Math.sin(R),L=W*h+D*f>-.15?4:1,C=l0(A+W*I*.9,P,G+D*I*.9),N=-D,H=W;for(let V=0;V<L;V++){const B=C.clone().add(l0(N*k(t,-.16,.16)+W*k(t,-.04,.05),k(t,-.2,.22),H*k(t,-.16,.16)+D*k(t,-.04,.05))),O=l0(W*k(t,.36,.72)+N*k(t,-.34,.34),k(t,.65,1.08),D*k(t,.36,.72)+H*k(t,-.34,.34)),J=t0(.37,.23,S)*k(t,.84,1.18),h0=J*k(t,.44,.58);De(o,B,O,J,h0,k(t,-.75,.75),J*.09,k(t,.1,.46))}}}const y=l0(s+p*.94,d+a*.92,n+g*.94);for(let b=0;b<12;b++){const S=b*2.39996+t()*.35,P=c*k(t,.06,.24),A=y.clone().add(l0(Math.cos(S)*P,k(t,-.14,.16),Math.sin(S)*P)),G=l0(Math.cos(S)*k(t,.28,.55),k(t,.75,1.05),Math.sin(S)*k(t,.28,.55)),q=k(t,.23,.33);De(o,A,G,q,q*k(t,.46,.6),k(t,-.8,.8),q*.09,k(t,.12,.44))}}function Sr(e,o,t,s,n,a=0){const c=o(e.base.ironGreen),h=o(e.base.steel),f=o(e.base.ceramicWhite),d=i0(t,s)+a;_0(c,l0(t,d-.18-a,s),l0(t,d+.04,s),.075,.075,8),Pe(c,t,s,1,0,-.14,.14,-.14,.14,d-.02,d+.035);for(const l of[-.1,.1])for(const i of[-.1,.1])_0(h,l0(t+l,d+.03,s+i),l0(t+l,d+.055,s+i),.012,.012,6);const p=d+n-.56;_0(c,l0(t,d+.035,s),l0(t,d+.52,s),.095,.068,10),_0(c,l0(t,d+.52,s),l0(t,p,s),.056,.038,10),_0(c,l0(t,d+.49,s),l0(t,d+.55,s),.088,.078,10);const g=p+.09,u=g+.28,r=u+.19;_0(c,l0(t,p,s),l0(t,g,s),.065,.14,6),_0(f,l0(t,g,s),l0(t,u,s),.135,.195,6);for(let l=0;l<6;l++){const i=l/6*Math.PI*2;_0(c,l0(t+Math.cos(i)*.142,g,s+Math.sin(i)*.142),l0(t+Math.cos(i)*.202,u,s+Math.sin(i)*.202),.011,.011,4)}_0(c,l0(t,u,s),l0(t,r,s),.25,.025,6),_0(c,l0(t,r,s),l0(t,r+.08,s),.024,.008,6)}function zr(e,o,t,s,n=.87){const a=o(e.redStripe),c=o(e.base.ironBlack),h=i0(t,s);pa(c,t,h,s,[[.094,-.14],[.092,.015],[.086,.035],[.075,.045]],20,1,.2);const f=.074;pa(a,t,h,s,[[f,.01],[f,n*.34],[f,n*.69],[f,n-.042],[f*.94,n-.022],[f*.72,n-.007],[f*.36,n],[0,n+.004]],20,1,n)}function kr(e,o,t,s,n=0){const a=o(e.base.painted),c=o(e.base.lifeRing),h=o(e.redStripe),f=o(e.base.ironBlack),d=o(e.base.steel),p=s[0]-t[0],g=s[1]-t[1],u=Math.hypot(p,g)||1,r=p/u,l=g/u,i=i0(t[0],t[1]),v=i0(s[0],s[1]);Pe(f,t[0],t[1],r,l,-.21,.21,-.19,.19,i-.12,i+.08),Pe(a,t[0],t[1],r,l,-.19,.19,-.17,.17,i+.08,i+1.04),Pe(c,t[0],t[1],r,l,-.2,.2,-.18,.18,i+1.04,i+1.12),_0(d,l0(t[0]-l*.17,i+.95,t[1]+r*.17),l0(t[0]-l*.25,i+.95,t[1]+r*.25),.075,.068,12);const x=-l,w=r,m=.21,z=l0(t[0]+x*m+r*.05,i+.95,t[1]+w*m+l*.05),M=l0(s[0]+x*m-r*.02,v+.95,s[1]+w*m-l*.02),y=z.distanceTo(M),b=t[0]+x*m,S=i+.95,P=t[1]+w*m,A=n*Math.PI/180,G=Math.cos(A),q=Math.sin(A),I=n>0?0:(v-i)/Math.max(.1,y),T=(h0,x0,m0)=>[b+r*(h0*G-x0*q)+x*m0,S+h0*q+x0*G+h0*I,P+l*(h0*G-x0*q)+w*m0],E=2,R=2+y+.04,W=T(-.04,-.045,-.024),D=T(y,-.045,-.024),_=T(y,-.045,.024),L=T(-.04,-.045,.024),C=T(-.04,.045,-.024),N=T(y,.045,-.024),H=T(y,.045,.024),V=T(-.04,.045,.024);h.quadUV(L,_,H,V,[E,0],[R,0],[R,.09],[E,.09]),h.quadUV(D,W,C,N,[R,0],[E,0],[E,.09],[R,.09]),h.quadUV(V,H,N,C,[E,0],[R,0],[R,.05],[E,.05]),h.quadUV(W,D,_,L,[E,0],[R,0],[R,.05],[E,.05]),h.quadUV(_,D,N,H,[R,0],[R+.05,0],[R+.05,.09],[R,.09]),h.quadUV(W,L,V,C,[E,0],[E+.05,0],[E+.05,.09],[E,.09]);const B=s[0]+x*m,O=s[1]+w*m,J=i0(B,O);Pe(d,B,O,r,l,-.11,.11,-.11,.11,J-.1,J+.025),Pe(c,B,O,r,l,-.04,.04,-.04,.04,J+.025,J+.91),_0(c,l0(B,J+.9,O),l0(B+x*.075,J+1.03,O+w*.075),.018,.014,6),_0(c,l0(B,J+.9,O),l0(B-x*.075,J+1.03,O-w*.075),.018,.014,6),Pe(f,B,O,r,l,-.09,-.04,-.04,.04,J+.52,J+.64)}function M3(e,o,t){const s=o(e.carPaint),n=o(e.carGlass),a=o(e.tyre),c=o(e.base.steel),h=o(e.base.ironBlack),f=o(e.base.ceramicWhite),d=o(e.base.lifeRing),p=t.length,g=t.width,u=t.height,r=Math.cos(t.angle),l=Math.sin(t.angle),i=-l,v=r,x=p*.31,w=i0(t.x-r*x,t.z-l*x),m=i0(t.x+r*x,t.z+l*x),z=E0=>t0(w,m,E0/(2*x)+.5),M=(E0,b0,ht)=>[t.x+r*E0+i*ht,z(E0)+b0,t.z+l*E0+v*ht],y=(E0,b0,ht,Y0,W0)=>[M(E0,W0,ht),M(b0,W0,ht),M(b0,W0,Y0),M(E0,W0,Y0)],b=(E0,b0,ht=!0)=>{const Y0=b0.length,W0=b0[0].length,K0=Array.from({length:Y0},()=>Array.from({length:W0},()=>[0,0,0])),j0=(K,Q,p0)=>{const Z=b0[K+1][Q],d0=b0[K][Q],S0=b0[K+1][p0],g0=d0[0]-Z[0],M0=d0[1]-Z[1],k0=d0[2]-Z[2],$0=S0[0]-Z[0],L0=S0[1]-Z[1],at=S0[2]-Z[2],ot=M0*at-k0*L0,N0=k0*$0-g0*at,Q0=g0*L0-M0*$0;for(const[wt,xt]of[[K+1,Q],[K,Q],[K,p0],[K+1,p0]])K0[wt][xt][0]+=ot,K0[wt][xt][1]+=N0,K0[wt][xt][2]+=Q0};for(let K=0;K+1<Y0;K++)for(let Q=0;Q+1<W0;Q++)j0(K,Q,Q+1);const U=E0.vertexCount;for(let K=0;K<Y0;K++)for(let Q=0;Q<W0;Q++){const p0=K0[K][Q],Z=Math.hypot(p0[0],p0[1],p0[2])||1;E0.vertex(b0[K][Q],[p0[0]/Z,p0[1]/Z,p0[2]/Z],K/Math.max(1,Y0-1),Q/Math.max(1,W0-1))}for(let K=0;K+1<Y0;K++)for(let Q=0;Q+1<W0;Q++){const p0=U+(K+1)*W0+Q,Z=U+K*W0+Q,d0=U+K*W0+(Q+1),S0=U+(K+1)*W0+(Q+1);E0.tri(p0,Z,d0),E0.tri(p0,d0,S0)}if(ht)for(let K=0;K+1<Y0;K++)E0.quad(b0[K+1][W0-1],b0[K][W0-1],b0[K][0],b0[K+1][0]);const Y=(K,Q)=>{let p0=0,Z=0,d0=0;for(const $0 of K)p0+=$0[0],Z+=$0[1],d0+=$0[2];const S0=[p0/W0,Z/W0,d0/W0],g0=Q?[r,0,l]:[-r,0,-l],M0=E0.vertex(S0,g0,0,0),k0=E0.vertexCount;for(let $0=0;$0<W0;$0++){const L0=Q?Y0-1:0,at=K0[L0][$0],ot=Math.hypot(at[0],at[1],at[2])||1;let N0=g0[0]*.65+at[0]/ot*.35,Q0=g0[1]*.65+at[1]/ot*.35,wt=g0[2]*.65+at[2]/ot*.35;const xt=Math.hypot(N0,Q0,wt)||1;E0.vertex(K[$0],[N0/xt,Q0/xt,wt/xt],0,0)}for(let $0=0;$0<W0;$0++){const L0=($0+1)%W0;Q?E0.tri(M0,k0+$0,k0+L0):E0.tri(M0,k0+L0,k0+$0)}};Y(b0[0],!1),Y(b0[Y0-1],!0)},S=(E0,b0,ht,Y0,W0,K0,j0,U,Y,K,Q,p0,Z)=>[M(E0,b0,-ht),M(E0,Y0,-W0),M(E0,K0,-j0),M(E0,U,-Y),M(E0,K,-Q),M(E0,p0,-Z),M(E0,p0,Z),M(E0,K,Q),M(E0,U,Y),M(E0,K0,j0),M(E0,Y0,W0),M(E0,b0,ht)],P=u>1.53,A=u<=1.47,G=P?.325:.295,q=.2,I=g*.5,T=p*.5,E=P?.24:.2,R=P?.92:.83,W=P?.86:.76,D=P?.66:.57,_=P?.92:A?.86:.81;for(const E0 of[-1,1]){const b0=E0*x,ht=z(b0)+G;for(const Y0 of[-1,1]){const W0=Y0*(I-.018),K0=W0-Y0*q,j0=l0(t.x+r*b0+i*K0,ht,t.z+l*b0+v*K0),U=l0(t.x+r*b0+i*W0,ht,t.z+l*b0+v*W0);_0(a,j0,U,G,G,18);const Y=W0+Y0*.016,K=K0-Y0*.035;_0(h,l0(t.x+r*b0+i*K,ht+.022,t.z+l*b0+v*K),l0(t.x+r*b0+i*Y,ht+.022,t.z+l*b0+v*Y),G*1.13,G*1.09,16);const Q=l0(t.x+r*b0+i*(W0-Y0*.006),ht,t.z+l*b0+v*(W0-Y0*.006)),p0=l0(t.x+r*b0+i*(W0+Y0*.015),ht,t.z+l*b0+v*(W0+Y0*.015));_0(c,Q,p0,G*.68,G*.6,16);const Z=l0(t.x+r*b0+i*(W0+Y0*.022),ht,t.z+l*b0+v*(W0+Y0*.022));_0(h,p0,Z,G*.22,G*.16,10)}}bo(h,y(-T+.14,T-.14,-I+.16,I-.16,E-.04),y(-T+.1,T-.1,-I+.1,I-.1,E+.08)),s.seed=t.seed;const L=T*.43,C=A||P?-T+.28:-T*.64,N=t0(L,T-.22,.38),H=t0(L,T-.16,.74),V=[S(-T,E+.1,I*.64,E+.17,I*.76,.52,I*.81,_-.16,I*.78,_-.06,I*.7,_-.03,I*.48),S(-T+.13,E+.03,I*.82,E+.09,I*.93,.55,I*.97,_-.09,I*.94,_-.01,I*.86,_+.02,I*.66),S(C,E,I*.89,E+.06,I*.97,.56,I,R-.08,I*.98,R,I*.91,R+.03,I*.72),S(t0(C,L,.34),E,I*.9,E+.06,I*.98,.55,I,R-.08,I*.98,R,I*.91,R+.025,I*.74),S(t0(C,L,.72),E,I*.9,E+.06,I*.98,.55,I,R-.08,I*.97,R-.01,I*.9,R+.02,I*.72),S(L,E,I*.89,E+.06,I*.97,.54,I,W-.06,I*.96,W+.01,I*.88,W+.055,I*.62),S(N,E+.01,I*.88,E+.07,I*.96,.51,I*.98,t0(W,D,.3)-.05,I*.93,t0(W,D,.28),I*.84,t0(W,D,.24)+.048,I*.56),S(H,E+.02,I*.84,E+.08,I*.92,.47,I*.94,t0(W,D,.74)-.04,I*.88,t0(W,D,.74)+.01,I*.78,t0(W,D,.72)+.045,I*.5),S(T-.13,E+.04,I*.76,E+.1,I*.86,.44,I*.89,D-.02,I*.82,D+.025,I*.72,D+.04,I*.44),S(T,E+.09,I*.58,E+.15,I*.69,.41,I*.74,D-.07,I*.68,D-.03,I*.58,D-.015,I*.34)];b(s,V,!0);const B=T*.06,O=P?-T+.34:A?-T+.42:-T*.44,J=t0(O,B,.52),h0=P?-T+.14:A?-T+.16:-T*.64,x0=L-.01,m0=I*.88,G0=I*.69,F0=I*.5,B0=u-.06,rt=(E0,b0,ht,Y0,W0,K0,j0)=>[M(E0,b0,-W0),M(E0,ht,-K0),M(E0,Y0,-j0),M(E0,Y0,j0),M(E0,ht,K0),M(E0,b0,W0)],w0=t0(R,B0,.54),nt=t0(m0,G0,.46)+.025;b(n,[rt(h0,R-.02,R+.04,R+.08,m0*.82,m0*.78,m0*.7),rt(t0(h0,O,.65),R-.02,t0(R,B0,.48),t0(R,B0,.82),m0*.94,nt*.94,G0*.96),rt(O+.06,R-.02,w0,B0-.008,m0,nt,G0),rt(J,R-.02,w0+.01,B0+.006,m0,nt+.01,G0+.008),rt(B-.04,R-.02,w0,B0-.01,m0*.98,nt*.98,G0*.98),rt(t0(B,x0,.58),R-.02,t0(R,B0,.36),t0(R,B0,.56),m0*.94,m0*.86,G0*.95),rt(x0,R-.02,R+.03,R+.06,m0*.84,m0*.78,m0*.68)],!1);const lt=(E0,b0,ht,Y0,W0)=>[M(E0,b0-.018,-Y0),M(E0,b0,-Y0*.94),M(E0,t0(b0,ht,.68),-t0(Y0,W0,.55)),M(E0,ht,-W0),M(E0,ht,W0),M(E0,t0(b0,ht,.68),t0(Y0,W0,.55)),M(E0,b0,Y0*.94),M(E0,b0-.018,Y0)];b(s,[lt(O-.04,B0-.018,u-.038,G0*.98,F0*.92),lt(O+.18,B0+.002,u-.006,G0+.014,F0+.02),lt(J,B0+.012,u+.008,G0+.018,F0+.025),lt(B-.16,B0+.004,u-.008,G0+.012,F0+.015),lt(B+.04,B0-.02,u-.044,G0*.97,F0*.9)],!0);for(const E0 of[-1,1]){const b0=E0*(m0*.85),ht=E0*(G0*.96),Y0=E0*(m0*.96),W0=E0*(G0*.98);_0(s,l0(...M(x0,R-.01,b0)),l0(...M(B,B0,ht)),.032,.026,8);const K0=t0(O,B,.5);_0(h,l0(...M(K0,R-.01,Y0)),l0(...M(K0,B0,W0)),.03,.026,8),_0(s,l0(...M(h0+.05,R-.01,Y0)),l0(...M(O+.04,B0,W0)),.052,.042,8);const j0=L-.16,U=l0(...M(j0,R+.01,E0*(I*.91))),Y=l0(...M(j0-.03,R+.048,E0*(I+.1)));_0(h,U,Y,.016,.014,6);const K=Math.min(E0*(I+.03),E0*(I+.14)),Q=Math.max(E0*(I+.03),E0*(I+.14)),p0=Math.min(E0*(I+.045),E0*(I+.125)),Z=Math.max(E0*(I+.045),E0*(I+.125));bo(s,y(j0-.08,j0+.02,K,Q,R+.018),y(j0-.06,j0+.01,p0,Z,R+.095))}bo(h,y(T-.09,T-.002,-.44,.44,E+.08),y(T-.1,T+.004,-.4,.4,E+.18)),bo(h,y(T-.09,T+.005,-.33,.33,D-.155),y(T-.11,T-.008,-.3,.3,D-.055));for(const E0 of[-1,1]){const b0=E0*.33,ht=E0*(I*.77),Y0=E0*(I*.95),W0=Math.min(b0,ht),K0=Math.max(b0,ht),j0=D-.135,U=D-.048;bo(h,y(T-.11,T+.002,W0,K0,j0-.014),y(T-.13,T-.012,W0,K0,U+.014));const Y=E0>0?[M(T+.008,j0,b0),M(T-.045,j0+.01,ht)]:[M(T-.045,j0+.01,ht),M(T+.008,j0,b0)],K=E0>0?[M(T-.012,U,b0),M(T-.07,U+.015,ht)]:[M(T-.07,U+.015,ht),M(T-.012,U,b0)];f.quad(Y[1],Y[0],K[0],K[1]);const Q=M(T-.045,j0+.01,ht),p0=M(T-.23,j0+.042,Y0),Z=M(T-.07,U+.015,ht),d0=M(T-.26,U+.048,Y0);E0>0?f.quad(p0,Q,Z,d0):f.quad(Q,p0,d0,Z);const S0=E0*(I*.81),g0=E0*(I*.965),M0=_-.21,k0=_-.09,$0=Math.min(b0,S0),L0=Math.max(b0,S0);bo(h,y(-T-.006,-T+.08,$0,L0,M0-.012),y(-T+.006,-T+.095,$0,L0,k0+.012));const at=M(-T-.01,M0,b0),ot=M(-T+.042,M0+.01,S0),N0=M(-T+.01,k0,b0),Q0=M(-T+.064,k0+.01,S0);E0>0?d.quad(at,ot,Q0,N0):d.quad(ot,at,N0,Q0);const wt=M(-T+.23,M0+.025,g0),xt=M(-T+.24,k0+.025,g0);E0>0?d.quad(ot,wt,xt,Q0):d.quad(wt,ot,Q0,xt)}bo(h,y(-T-.002,-T+.09,-I*.6,I*.6,E+.08),y(-T+.008,-T+.1,-I*.64,I*.64,E+.17)),bo(f,y(T-.025,T+.01,-.23,.23,E+.16),y(T-.03,T+.008,-.23,.23,E+.255)),bo(f,y(-T-.01,-T+.025,-.23,.23,E+.2),y(-T-.008,-T+.03,-.23,.23,E+.295))}function V1(e,o,t,s,n,a,c,h,f,d,p){const g=t(e),u=t(o.base.ironBlack),r=t(o.tyre),l=-c,i=a,v=p??i0(s,n),x=h*.5,w=f*.5;for(const z of[-1,1])for(const M of[-1,1]){const y=s+a*z*(x-.16)+l*M*(w-.16),b=n+c*z*(x-.16)+i*M*(w-.16);_0(r,l0(y-a*.03,v+.1,b-c*.03),l0(y+a*.03,v+.1,b+c*.03),.1,.1,8)}const m=(z,M,y)=>[s+a*z+l*y,v+M,n+c*z+i*y];bo(g,[m(-x+.07,.18,-w+.07),m(x-.07,.18,-w+.07),m(x-.07,.18,w-.07),m(-x+.07,.18,w-.07)],[m(-x+.02,d-.16,-w+.02),m(x-.02,d-.16,-w+.02),m(x-.02,d-.16,w-.02),m(-x+.02,d-.16,w-.02)]),Pe(g,s,n,a,c,-x-.02,x+.02,-w-.02,w+.02,v+d-.16,v+d-.08),bo(g,[m(-x,d-.08,-w),m(x,d-.08,-w),m(x,d-.08,w),m(-x,d-.08,w)],[m(-x+.1,d,-w+.08),m(x-.1,d,-w+.08),m(x-.1,d,w-.08),m(-x+.1,d,w-.08)]);for(const z of[-1,1])_0(u,l0(s+a*z*(x-.02),v+d*.56,n+c*z*(x-.02)),l0(s+a*z*(x+.07),v+d*.56,n+c*z*(x+.07)),.032,.028,6);Pe(u,s,n,a,c,-x*.6,x*.6,w+.01,w+.05,v+d-.14,v+d-.1)}function S3(e,o,t,s,n,a){const c=o(e.greenIgloo),h=o(e.base.ironBlack),f=o(e.base.steel),d=i0(t,s);_0(h,l0(t,d-.08,s),l0(t,d+.1,s),.74,.72,12);const p=[[.08,.73],[.62,.71],[1.08,.63],[1.38,.45],[1.56,.24],[1.64,.08]];for(let l=0;l+1<p.length;l++)_0(c,l0(t,d+p[l][0],s),l0(t,d+p[l+1][0],s),p[l][1],p[l+1][1],12);_0(f,l0(t,d+1.63,s),l0(t,d+1.78,s),.06,.04,8);const g=Math.hypot(n,a)||1,u=n/g,r=a/g;_0(h,l0(t+u*.56,d+1.16,s+r*.56),l0(t+u*.69,d+1.2,s+r*.69),.14,.13,10)}function z3(e,o,t,s,n,a){const c=o(e.base.timberBench),h=o(e.base.ironBlack),f=i0(t,s),d=Math.hypot(n,a)||1,p=n/d,u=a/d,r=-p,l=1.55;for(let i=0;i<4;i++){const v=-.15+i*.105;Pe(c,t,s,u,r,-l*.5,l*.5,v-.044,v+.044,f+.425,f+.458)}for(let i=0;i<3;i++){const v=-.22-i*.025,x=f+.54+i*.115;Pe(c,t,s,u,r,-l*.5,l*.5,v-.016,v+.016,x,x+.088)}for(const i of[-l*.5+.14,l*.5-.14])Pe(h,t,s,u,r,i-.024,i+.024,.15,.2,f-.08,f+.44),Pe(h,t,s,u,r,i-.024,i+.024,-.25,-.2,f-.08,f+.86),Pe(h,t,s,u,r,i-.02,i+.02,-.22,.19,f+.39,f+.43),Pe(h,t,s,u,r,i-.022,i+.022,-.22,.18,f+.61,f+.645),Pe(h,t,s,u,r,i-.018,i+.018,.14,.18,f+.43,f+.62)}function k3(e,o,t,s,n,a){const c=o(e.base.steel),h=o(e.base.ceramicWhite),f=o(e.base.ironBlack),d=o(e.carGlass),p=i0(t,s),g=Math.hypot(n,a)||1,u=n/g,r=a/g,l=r,i=-u,v=3.25;_0(c,l0(t,p-.15,s),l0(t,p+v,s),.042,.036,10);const x=p+.84,w=p+2.28;Pe(c,t,s,l,i,-.37,.37,.04,.072,x-.02,w+.02),Pe(h,t,s,l,i,-.34,.34,.072,.08,x,w),Pe(h,t,s,l,i,-.34,.34,.032,.04,x,w),Pe(f,t,s,l,i,-.055,.055,.02,.14,p+2.7,p+2.79);const m=p+v;_0(f,l0(t,m-.02,s),l0(t+u*.42,m+.13,s+r*.42),.034,.028,6);const z=t+u*.44,M=s+r*.44,y=m+.14,b=(S,P,A)=>[z+l*S+u*A,y+P+A*.3,M+i*S+r*A];bo(f,[b(-.14,-.025,-.34),b(.14,-.025,-.34),b(.14,-.025,.34),b(-.14,-.025,.34)],[b(-.14,.025,-.34),b(.14,.025,-.34),b(.14,.025,.34),b(-.14,.025,.34)]),bo(d,[b(-.12,.025,-.31),b(.12,.025,-.31),b(.12,.025,.31),b(-.12,.025,.31)],[b(-.12,.034,-.31),b(.12,.034,-.31),b(.12,.034,.31),b(-.12,.034,.31)]),bo(h,[b(-.1,-.034,.02),b(.1,-.034,.02),b(.1,-.034,.3),b(-.1,-.034,.3)],[b(-.1,-.024,.02),b(.1,-.024,.02),b(.1,-.024,.3),b(-.1,-.024,.3)])}function P3(e,o,t,s,n,a){const c=o(e.base.steel),h=o(e.disabledBlue),f=o(e.sign("wheelchair")),d=i0(t,s),p=Math.hypot(n,a)||1,g=n/p,u=a/p,r=u,l=-g,i=2.15;_0(c,l0(t,d-.14,s),l0(t,d+i,s),.032,.03,12);const v=.25,x=d+i-.5,w=d+i;Pe(c,t,s,r,l,-v,v,.024,.042,x,w),Pe(h,t,s,r,l,-.242,v-.008,.042,.05,x+.008,w-.008);const m=(M,y,b)=>[t+r*M+g*b,y,s+l*M+u*b],z=v-.008;f.quadUV(m(-z,x+.008,.052),m(z,x+.008,.052),m(z,w-.008,.052),m(-z,w-.008,.052),[0,0],[1,0],[1,1],[0,1])}function A3(e,o){var d;const t=gt(39601),s=o(e.base.bark),n=o(e.base.palmBark),a=o(e.base.timberGreen),c=o(e.base.foliageCore),h=o(e.leaf),f=Sa(t,.55,(p,g,u,r,l)=>_0(s,p,g,u,r,l),(p,g,u,r,l,i,v)=>Aa(h,p,g,u,r,l,i,v));{const[p,g]=aa,u=.16;Mr(c,h,t,p,g,4.45,.85,.78,36,u,.14,.4);const r=bs.island.tallPalm;vs(n,a,h,t,r.x,r.z,r.height,18);const l=bs.island.euphorbia;v3(s,a,t,l.x,l.z,l.height,u);for(const i of bs.island.plants){const[v,x]=i.at;yn(n,a,h,t,v,x,i.scale,u)}for(const[i,v,x]of[[p+1.55,g-1.25,.95],[p-1.35,g+1.85,.85],[p+2,g+.15,.8]])Za(s,h,t,i,v,x,u)}{const p=bs.centreRowPalms.items,g=[9.6,10.6,9.1,11,8.6,10.1];for(let y=0;y<k1.length;y++){const[b,S]=k1[y],P=(d=p[y])==null?void 0:d.at,A=Number.isFinite(b)?b:P?P[0]:-80,G=Number.isFinite(S)?S:P?P[1]:-30;vs(n,a,h,t,A,G,g[y%g.length],16)}Sn(c,h,t,[ae(123,-1.35),ae(126.2,-1.35),ae(129.3,-1.35)],.76,1.24,!1,.56,.16,.44,0),Sn(c,h,t,[ae(129,-1.35),ae(129,-3.1),ae(129,-4.85)],.72,.94,!1,.56,.1,.34,0);const u=fn.junctionLawn,[r,l]=ae(u.pollardedTree.s,u.pollardedTree.o);x3(s,t,r,l);{const[y,b]=ae(129.6,-6.4),S=i0(y,b),P=(T,E,R)=>l0(y+T,S+E,b+R);no(s,[P(0,-.18,0),P(.05,.55,.04),P(.09,1.25,-.02),P(.02,1.85,-.06)],[.18,.145,.132,.125],12,2,.04,.7);const A=P(.02,1.85,-.06),G=[.2,1.85,3.45,5.05];for(const T of G){const E=k(t,.95,1.35),R=A.clone().add(l0(Math.cos(T)*E*.55,k(t,.45,.72),Math.sin(T)*E*.55)),W=A.clone().add(l0(Math.cos(T)*E,k(t,.95,1.32),Math.sin(T)*E));no(s,[A,R,W],[.095,.062,.028],8,2),Mn(c,W.x,W.y+.12,W.z,.55,.36,.55,8,5);for(let D=0;D<18;D++){const _=D*2.39996+t()*.4,L=k(t,-.25,.85),C=Math.cos(L),N=l0(Math.cos(_)*C,Math.sin(L),Math.sin(_)*C),H=W.clone().addScaledVector(N,k(t,.12,.58)),V=k(t,.24,.36);De(h,H,N,V,V*.58,k(t,-1,1),.03,k(t,.38,.78))}}Mn(c,y,S+3.2,b,.92,.42,.92,10,6);for(let T=0;T<26;T++){const E=T*2.39996+t()*.35,R=k(t,.15,1.45),W=l0(y+Math.cos(E)*R,S+k(t,2.85,3.68),b+Math.sin(E)*R),D=l0(Math.cos(E)*.75,k(t,.1,.85),Math.sin(E)*.75),_=k(t,.24,.38);De(h,W,D,_,_*.56,k(t,-1.1,1.1),.03,k(t,.4,.8))}const[q,I]=ae(129.1,-7.2);zn(a,h,t,q,I,.52)}const[i,v]=ae(u.featheryTree.s,u.featheryTree.o);gs(s,h,t,i,v,4.6,2.1,.34,.74,.18,5);const[x,w]=ae(u.birdOfParadise.s,u.birdOfParadise.o);zn(a,h,t,x,w,.8);const[m,z]=fn.junctionLantern.at,M=Math.max(.14,Xa(m,z)+.055-i0(m,z));Sr(e,o,m,z,fn.junctionLantern.height,M);for(const y of bs.westStripTrees.items){const[b,S]=y.at,P=Xa(b,S);y.kind==="palm"?vs(n,a,h,t,b,S,9.4*y.scale,16,P):gs(s,h,t,b,S,5.8*y.scale,2.5*y.scale,.26,.64,.19,4,P)}for(const[y,b]of[[10,24],[32,46],[54,68],[82,95]])B1(c,s,h,t,[Ms(y,3.65),Ms(b,3.65)],.55,.65,!1,0,.16,.38,Xa)}{const p=o(e.plaster),g=o(e.base.timberDark),u=o(e.base.ironBlack),r=-42.75,l=-41.25,i=7.75,[v,x]=qe(0,0),[w,m]=qe(0,-1),z=Math.hypot(w-v,m-x)||1,M=(w-v)/z,y=(m-x)/z,b=(E,R)=>{const W=Math.abs(R-E),D=[],_=Math.max(2,Math.round(W/4));for(let V=0;V<=_;V++)D.push(qe(t0(E,R,V/_),i));Sn(c,h,t,D,1.04,3.65,!1,0,.1,.42,0);const L=E+.4,C=R-.4;if(C<=L)return;const H=Math.max(2,Math.round((C-L)/1.18)+1);for(let V=0;V<H;V++){const B=H>1?V/(H-1):.5,O=t0(L,C,B),J=V===0||V===H-1,h0=J?.04:k(t,0,.16),[x0,m0]=qe(O,i+h0),G0=5.1+.55*Math.sin(O*.14+.5)+.32*Math.cos(O*.33)+k(t,-.28,.34),F0=Math.max(4.35,Math.min(6.1,G0)),B0=J?.6:k(t,.6,.7);y3(c,h,t,x0,m0,F0,B0,M,y)}};b(-98,r-.38),b(l+.38,-11.2);{const E=qe(r,i),R=qe(l,i),W=R[0]-E[0],D=R[1]-E[1],_=Math.hypot(W,D)||1,L=W/_,C=D/_,N=qe((r+l)*.5,i),H=i0(N[0],N[1]);for(const B of[r-.18,l+.18]){const[O,J]=qe(B,i-.1),h0=i0(O,J);Pe(p,O,J,L,C,-.18,.18,-.2,.2,h0-.16,h0+2.28),Pe(p,O,J,L,C,-.22,.22,-.24,.24,h0+2.28,h0+2.36)}const V=9;for(let B=0;B<V;B++){const O=t0(-_*.48,_*.48,B/V),J=t0(-_*.48,_*.48,(B+.86)/V);Pe(g,N[0],N[1],L,C,O,J,-.028,.028,H+.05,H+2.02)}Pe(g,N[0],N[1],L,C,-_*.49,_*.49,-.045,.045,H+.35,H+.47),Pe(g,N[0],N[1],L,C,-_*.49,_*.49,-.045,.045,H+1.56,H+1.68),Pe(u,N[0],N[1],L,C,_*.34,_*.46,-.06,.06,H+1.02,H+1.12)}const S=[[-36,7.1,11.6,5.1],[-42.7,-4.6,11,4.7],[-51.9,-20.1,10.6,4.5],[-2.2,48.2,12.4,5.4],[1.8,49,11.4,4.9]];for(const[E,R,W,D]of S)w3(s,h,t,E,R,W,D,.34);for(const E of bs.eastRoadTrees.items.slice(0,4)){const[R,W]=E.at;gs(s,h,t,R,W,9.2*E.scale,3.1*E.scale,.22,.52,.24,5)}const[P,A]=[-100.4,-70.6];vs(n,a,h,t,P,A,11.2,18,i0(P,A)+.195);const[G,q]=qe(2.6,-5.6),[I,T]=qe(8.2,-4.4);vs(n,a,h,t,G,q,11.8,18),vs(n,a,h,t,I,T,10.6,16)}{const p=wo.parterre.corners,[g,u,r,l]=p,i=(g[0]+u[0]+r[0]+l[0])/4,v=(g[1]+u[1]+r[1]+l[1])/4,x=u[0]-g[0],w=u[1]-g[1],m=Math.hypot(x,w)||1,z=x/m,M=w/m,y=l[0]-g[0],b=l[1]-g[1],S=Math.hypot(y,b)||1,P=y/S,A=b/S,G=m*.5,q=S*.5,I=(U,Y)=>[i+z*U+P*Y,v+M*U+A*Y],T=wo.parterre.hedge.inset,E=G-T,R=q-T;B1(c,s,h,t,[I(-E,-R),I(E,-R),I(E,R),I(-E,R)],.55,.65,!0,.04,.14,.36);const[W,D]=wo.parterre.fountain.centre;Mr(c,h,t,W,D,wo.parterre.innerRingRadius,.36,.48,28,.04,.14,.36);for(const U of[-1,1])for(const Y of[-1,1]){const K=[I(U*(E-1.15),Y*(R-1.25)),I(U*.9,Y*(R-1.25)),I(U*.9,Y*3.8),I(U*(E-1.15),Y*1.6)];B1(c,s,h,t,K,.32,.44,!0,.04,.14,.38);const[Q,p0]=I(U*(E-2),Y*(R-2.3));f.shrub(l0(Q,i0(Q,p0)-.1,p0),U*2+Y,.52,.55,1.68)}const[_,L]=wo.parterre.nwCorner.topiaryAt,C=i0(_,L);_0(s,l0(_,C-.14,L),l0(_,C+.55,L),.13,.1,8),_0(c,l0(_,C+.42,L),l0(_,C+1.38,L),.56,.54,12);for(let U=0;U<18;U++){const Y=U/18*Math.PI*2,K=C+.48+U%3*.32;ua(s,h,t,l0(_,K,L),l0(Math.cos(Y),.25,Math.sin(Y)).normalize(),.52,.22,.12,4,.12,.34)}const[N,H]=wo.parterre.nwCorner.yuccaAt;Za(s,h,t,N,H,.72);const V=.18;Sn(c,h,t,[[-50.95,34.25],[-49.35,32.5],[-46.9,31.12],[-45.6,31.72],[-46.55,33.15],[-48.65,34.38],[-50.5,35.12]],.44,.58,!0,V,.12,.38,2),Sn(c,h,t,[[-58.65,32.25],[-57.38,31.75],[-55.62,33.05],[-54.18,34.95],[-54.72,36.08],[-56.65,35.12],[-58.32,33.7]],.44,.58,!0,V,.12,.38,2);for(const U of bs.southEnd.plants){const[Y,K]=U.at;U.kind==="norfolk_pine"?b3(s,c,h,t,Y,K,13.5):U.kind==="fan_palm"?yn(n,a,h,t,Y,K,U.scale,V):U.kind==="bird_of_paradise"?zn(a,h,t,Y,K,U.scale*1.12,V):vs(n,a,h,t,Y,K,9.2*U.scale,16,i0(Y,K)+V)}zn(a,h,t,-47.4,32.2,1.18,V),zn(a,h,t,-48.6,33.3,1.05,V),yn(n,a,h,t,-49.7,33.6,.88,V),yn(n,a,h,t,-55.4,34.6,.86,V),Za(s,h,t,-47,32.5,.78,V);const J=wo.courtyard;gs(s,h,t,J.shadeTree.at[0],J.shadeTree.at[1],7.4,3.4,.26,.66,.24,5),vs(n,a,h,t,J.officePalm.at[0],J.officePalm.at[1],10.6,16);for(const U of J.southPalms)yn(n,a,h,t,U.at[0],U.at[1],U.scale);const[h0,x0]=Be.binYard.front,m0=x0[0]-h0[0],G0=x0[1]-h0[1],F0=Math.hypot(m0,G0)||1,B0=m0/F0,rt=G0/F0,w0=-.8547,nt=.5191,lt=(U,Y)=>[h0[0]+B0*U+w0*Y,h0[1]+rt*U+nt*Y],E0=i0((h0[0]+x0[0])*.5,(h0[1]+x0[1])*.5),b0=E0+2.72;for(const[U,Y]of[[3.75,.34],[10.4,-.32]]){const[K,Q]=lt(U,Y),[p0,Z]=lt(U+.15,Y*.6),[d0,S0]=lt(U+.3,.02),g0=l0(K,i0(K,Q)-.16,Q),M0=l0(p0,E0+1.35,Z),k0=l0(d0,b0+.12,S0);no(s,[g0,M0,k0],[.09,.068,.05],10,2)}{const[Y,K]=lt(.25,.04);let Q=l0(Y,b0+.12,K);for(let p0=1;p0<=12;p0++){const Z=t0(.25,13.85,p0/12),[d0,S0]=lt(Z,.05+.08*Math.sin(Z*1.1)),g0=l0(d0,b0+.12+.07*Math.cos(Z*1.4),S0);_0(s,Q,g0,.042,.034,6),Q=g0}}const ht=36;for(let U=0;U<ht;U++){const Y=U/(ht-1),K=t0(.28,13.82,Y),[Q,p0]=lt(K,.1+.07*Math.sin(K*1.35)),Z=Math.exp(-Math.pow((K-4.8)/2.6,2))*.14,d0=.8+.15*Math.sin(K*.85+.3)+.1*Math.cos(K*1.95-.6)+Z+k(t,-.05,.05),S0=Math.max(.62,Math.min(1.12,d0)),g0=k(t,.44,.62);Mn(c,Q+w0*.06,b0+S0*.36,p0+nt*.06,.34,S0*.42,.34,8,5);for(let k0=0;k0<32;k0++){const $0=k0*2.39996+t()*.45,L0=k(t,-.12,.96),at=Math.cos(L0),ot=l0(Math.cos($0)*at,Math.sin(L0),Math.sin($0)*at),N0=k(t,-.34,.34),Q0=k(t,-.32,g0*.82),wt=k(t,.02,S0*.92),xt=l0(Q+B0*N0+w0*Q0,b0+wt,p0+rt*N0+nt*Q0),Bt=k0%6===0,It=Bt?k(t,.12,.17):k(t,.14,.2);De(h,xt,ot,It,It*k(t,.62,.78),k(t,-1.3,1.3),It*.13,Bt?k(t,1.06,1.44):k(t,.22,.62))}const M0=.44+.08*Math.sin(K*1.4+.9)+k(t,-.05,.06);for(let k0=0;k0<16;k0++){const $0=(k0+k(t,.05,.95))/16,L0=-$0*M0,at=t0(.4,.16,$0)+k(t,-.05,.07),ot=k(t,-.26,.26),N0=l0(Q+B0*ot+w0*at,b0+.14+L0,p0+rt*ot+nt*at),Q0=l0(w0*k(t,.32,.78)+B0*k(t,-.45,.45),k(t,-.96,-.22),nt*k(t,.32,.78)+rt*k(t,-.45,.45)),wt=k0%6===1,xt=wt?k(t,.11,.16):k(t,.13,.19);De(h,N0,Q0,xt,xt*k(t,.6,.76),k(t,-1.1,1.1),xt*.13,wt?k(t,1.06,1.44):k(t,.22,.6))}for(let k0=0;k0<7;k0++){const $0=(k0+.5)/7,L0=l0(Q-w0*k(t,.18,.36)+B0*k(t,-.22,.22),b0+.14-$0*.36,p0-nt*k(t,.18,.36)+rt*k(t,-.22,.22)),at=l0(-w0*.55+B0*k(t,-.35,.35),k(t,-.75,.15),-nt*.55+rt*k(t,-.35,.35)),ot=k0===0,N0=k(t,.13,.19);De(h,L0,at,N0,N0*.68,k(t,-1,1),N0*.12,ot?k(t,1.08,1.42):k(t,.24,.56))}}const Y0=Be.binStoreDetails.front.shrub;B1(c,s,h,t,[lt(Y0.from,.48),lt(Y0.to,.48)],Y0.depth,Y0.height,!1,0,.12,.34);const W0=Be.binStoreDetails.front.planter,[K0,j0]=lt(W0.t,.375);f.shrub(l0(K0,E0+.42,j0),9.1,W0.plantHeight,.42,1.24)}{const[p,g]=mo.barriers;kr(e,o,p.pivot,p.restPost,0),p.bollard&&zr(e,o,p.bollard[0],p.bollard[1],.87),kr(e,o,g.pivot,g.restPost,68);const[u,r]=To.lantern.at;Sr(e,o,u,r,3.55,.05);{const W0=xs.frame.origin,K0=xs.frame.toward,j0=Jt(W0,[K0[0]-W0[0],K0[1]-W0[1]]),U=(Y,K)=>c0(j0,Y,1.25);Sn(c,h,t,[U(.85),U(3.55),U(6.2)],.54,.72,!1,.58,.14,.38,0)}{const W0=To.juanGrisMouth.planter,[K0,j0]=W0.at,U=i0(K0,j0);f.climber(l0(K0,U+W0.height-.12,j0),l0(K0-.15,U+1.05,j0-.1),l0(K0-.42,U+1.78,j0-.2),1.26);for(let Y=0;Y<26;Y++){const K=Y/26,Q=l0(K0-K*.48+k(t,-.18,.18),U+W0.height+.16+K*1.18,j0-K*.22+k(t,-.12,.18)),p0=l0(k(t,-.6,.6),k(t,-.35,.75),k(t,.2,.9)),Z=Y%4===0,d0=Z?k(t,.11,.16):k(t,.12,.18);De(h,Q,p0,d0,d0*.68,k(t,-1.1,1.1),.02,Z?k(t,1.06,1.44):k(t,.24,.58))}}{gs(s,h,t,-118.4,-59.1,4.6,2.1,.2,.52,.16,5);const W0=[[-121.3,-61.35],[-119.9,-62.28],[-118.4,-63.2],[-117.1,-64.15],[-116,-65.05]],[K0,j0]=To.juanGrisMouth.plaque.face;for(let Y=0;Y+1<W0.length;Y++){const K=W0[Y],Q=W0[Y+1],p0=4;for(let Z=0;Z<p0;Z++){const d0=(Z+.5)/p0,S0=t0(K[0],Q[0],d0)-K0*.14,g0=t0(K[1],Q[1],d0)-j0*.14,M0=i0(S0,g0)+1.96;Mn(c,S0,M0+.18,g0,.28,.22,.28,7,4);for(let k0=0;k0<19;k0++){const $0=k0%4===0,L0=l0(S0+k(t,-.35,.35)+K0*k(t,-.22,.28),M0+k(t,-.22,.52),g0+k(t,-.35,.35)+j0*k(t,-.22,.28)),at=l0(K0*k(t,-.2,.85)+k(t,-.4,.4),k(t,-.45,.85),j0*k(t,-.2,.85)+k(t,-.4,.4)),ot=$0?k(t,.12,.17):k(t,.13,.2);De(h,L0,at,ot,ot*.7,k(t,-1.2,1.2),ot*.12,$0?k(t,1.06,1.44):k(t,.22,.6))}}}const U=[[-122.4,-63.4,8.4],[-120.8,-64.4,7.6],[-119.2,-65.6,9.5],[-117.4,-67,8.9]];for(const[Y,K,Q]of U)vs(n,a,h,t,Y,K,Q,16);gs(s,h,t,-118.2,-66,4.9,2.2,.22,.56,.18,5),gs(s,h,t,-121.6,-63,4.3,1.9,.24,.58,.16,4)}const l=.195,i=.22;for(const W0 of To.planting){const[K0,j0]=W0.at;W0.kind==="bird_of_paradise"?zn(a,h,t,K0,j0,W0.scale,l):W0.kind==="cycad"?yn(n,a,h,t,K0,j0,W0.scale*.65,l):W0.kind==="feathery_tree"?gs(s,h,t,K0,j0,5.4*W0.scale,2.3*W0.scale,.32,.68,.17,4,i0(K0,j0)+l):W0.kind==="bougainvillea"&&f.shrub(l0(K0,i0(K0,j0)+i-.04,j0),K0,1.2*W0.scale,.85*W0.scale,1.28)}{const W0=jr.surfaces.find(Y=>Y.id==="picasso-entry-planter"),K0=(W0==null?void 0:W0.outline)??[],j0=[[-111.24,-62.62,.34],[-111.52,-63.08,.42],[-111.88,-63.52,.4],[-112.22,-64.45,.46],[-112.55,-65.2,.48],[-112.9,-66.15,.46]],U=o(e.base.bark);for(const[Y,K,Q]of j0){const p0=i0(Y,K)+i;Mn(U,Y,p0+.02,K,Q*.92,.075,Q*.92,8,4),Mn(c,Y,p0+Q*.32,K,Q*.72,Q*.42,Q*.72,8,5);for(let Z=0;Z<22;Z++){const d0=Z*2.39996+t()*.5,S0=Q*k(t,.1,.95),g0=p0+k(t,.05,Q*.88),M0=l0(Y+Math.cos(d0)*S0,g0,K+Math.sin(d0)*S0),k0=l0(Math.cos(d0)*k(t,.35,.95),k(t,.25,.95),Math.sin(d0)*k(t,.35,.95)),$0=Z%5===0,L0=$0?k(t,.09,.14):k(t,.11,.18);De(h,M0,k0,L0,L0*.72,k(t,-1.1,1.1),.02,$0?k(t,1.08,1.44):k(t,.16,.56))}}for(const[Y,K]of K0){const Q=t0(Y,-112,.28),p0=t0(K,-64.3,.28);if(Math.hypot(Q- -111.8,p0- -64.1)<.42)continue;const Z=i0(Q,p0)+i;for(let d0=0;d0<8;d0++){const S0=d0*2.39996+t()*.4,g0=l0(Q+Math.cos(S0)*.14,Z+k(t,.04,.18),p0+Math.sin(S0)*.14),M0=l0(Math.cos(S0)*.7,k(t,.3,.9),Math.sin(S0)*.7),k0=k(t,.1,.16);De(h,g0,M0,k0,k0*.7,k(t,-1,1),.018,d0===0?k(t,1.1,1.42):k(t,.18,.54))}}}for(const W0 of Qr)M3(e,o,W0);const[v,x]=mo.southRow.points,w=Jt(v,[x[0]-v[0],x[1]-v[1]]),[m,z]=c0(w,6.35,2.05);P3(e,o,m,z,-w.cx,-w.cz);const[M,y]=c0(w,-1.55,1.85);zr(e,o,M,y,.87);const[b,S]=wo.parterre.nwCorner.benchAt;z3(e,o,b,S,-.85,.52);const[P,A]=wo.parterre.nwCorner.signAt;k3(e,o,P,A,-.52,-.85);const[G,q]=Be.binYard.front,I=q[0]-G[0],T=q[1]-G[1],E=Math.hypot(I,T)||1,R=I/E,W=T/E,D=Be.frame.east,_=i0((G[0]+q[0])*.5,(G[1]+q[1])*.5)+.02,L=Be.binStoreDetails.containers,[C,N,H]=L.size;for(let W0=0;W0<L.count;W0++){const K0=t0(L.from,L.to,W0/Math.max(1,L.count-1)),j0=G[0]+R*K0+D[0]*L.inward,U=G[1]+W*K0+D[1]*L.inward;V1(e.yellowBin,e,o,j0,U,R,W,C,N,H,_)}{const W0=o(e.base.ironBlack),K0=o(e.base.ceramicWhite),j0=Be.binStoreDetails.inside.lantern,U=-11.5+j0.fromNorthWall,[Y,K]=qe(U,-.14),[Q,p0]=qe(U,-.14-j0.out),Z=Math.min(_+j0.y,_+2.35);Pe(W0,Y,K,R,W,-.05,.05,-.02,.02,Z-.34,Z+.08),_0(W0,l0(Y,Z,K),l0(Q,Z,p0),.018,.016,6),_0(W0,l0(Y,Z-.3,K),l0(t0(Y,Q,.72),Z,t0(K,p0,.72)),.013,.012,5),_0(W0,l0(Q,Z,p0),l0(Q,Z+.08,p0),.04,.1,6),_0(K0,l0(Q,Z+.08,p0),l0(Q,Z+.32,p0),.1,.15,6),_0(W0,l0(Q,Z+.32,p0),l0(Q,Z+.48,p0),.19,.02,6)}const V=[-34.24,9.81],B=[-5.33,43.75],O=Math.hypot(B[0]-V[0],B[1]-V[1])||1,J=(B[0]-V[0])/O,h0=(B[1]-V[1])/O,x0=-h0,m0=J,G0=(W0,K0)=>[V[0]+J*W0+x0*K0,V[1]+h0*W0+m0*K0];for(const W0 of[17.4,19.3]){const[K0,j0]=G0(W0,1.05);S3(e,o,K0,j0,x0,m0)}const[F0,B0]=G0(21.4,1);V1(e.disabledBlue,e,o,F0,B0,J,h0,1.32,1.04,1.44);const[rt,w0]=G0(23.1,1);V1(e.yellowBin,e,o,rt,w0,J,h0,1.32,1.04,1.44);const[nt,lt,E0]=m1.containers.size,b0=Math.atan2(49.6-48.9,-6.6- -8),ht=Math.cos(b0),Y0=Math.sin(b0);for(const[W0,K0]of m1.containers.centres)V1(e.greyBin,e,o,W0,K0,ht,Y0,nt,lt,E0);{const[W0,K0]=lc,j0=i0(W0,K0),U=o(e.blueBollard),Y=o(e.base.ironBlack);pa(Y,W0,j0,K0,[[.152,-.14],[.15,.012],[.144,.03],[.132,.04]],20,1,.2);const K=.78,Q=.136;pa(U,W0,j0,K0,[[Q,.015],[Q,K*.36],[Q,K*.52],[Q,K*.64],[Q,K*.8],[Q,K-.048],[Q*.94,K-.024],[Q*.72,K-.008],[Q*.36,K],[0,K+.004]],20,1,K);const p0=Ps.eastTerrace.ring,Z=p0[3],d0=p0[4],S0=d0[0]-Z[0],g0=d0[1]-Z[1],M0=Math.hypot(S0,g0)||1,k0=S0/M0,$0=g0/M0,L0=-$0,at=k0,ot=(i0(Z[0],Z[1])+i0(d0[0],d0[1]))*.5,N0=ot+3.6,Q0=[.81,.84,.87,.9,.93,.955,.98];for(let o0=0;o0<Q0.length;o0++){const y0=Q0[o0],C0=Z[0]+S0*y0+L0*1.45,et=Z[1]+g0*y0+at*1.45,tt=l0(C0,N0+k(t,.05,.28),et),zt=k(t,.85,1.55),me=k(t,.25,.82),xe=k(t,-.4,.4),fe=l0(C0+L0*zt*.52+k0*xe*.5,tt.y-me*.32,et+at*zt*.52+$0*xe*.5),Wt=l0(C0+L0*zt+k0*xe,Math.max(ot+2.65,tt.y-me),et+at*zt+$0*xe);no(s,[tt,fe,Wt],[.016,.01,.005],6,2);for(let Ut=0;Ut<18;Ut++){const se=.16+.84*(Ut/17),de=se<.5?tt.clone().lerp(fe,se*2):fe.clone().lerp(Wt,(se-.5)*2),Se=Ut%2===0?1:-1,Ae=l0(L0*k(t,.45,.9)+k0*Se*k(t,.25,.72),k(t,-.75,.15),at*k(t,.45,.9)+$0*Se*k(t,.25,.72)),ke=k(t,.12,.19);De(h,de,Ae,ke,ke*k(t,.24,.34),k(t,-.9,.9),.014,k(t,.34,.68))}}{const o0=Z[0]+S0*.68-L0*2.8,y0=Z[1]+g0*.68-at*2.8;gs(s,h,t,o0,y0,7.6,2.5,.1,.34,.24,5)}const wt=sc.points,xt=wt[1],Bt=wt[2],It=Bt[0]-xt[0],X0=Bt[1]-xt[1],st=Math.hypot(It,X0)||1,dt=It/st,ut=X0/st,pt=ut,kt=-dt,qt=1.95;for(let o0=0;o0<12;o0++){const y0=t0(.42,.94,o0/11),C0=xt[0]+It*y0-pt*.48,et=xt[1]+X0*y0-kt*.48,zt=i0(C0,et)+qt,me=k(t,.32,.86),xe=l0(C0+pt*.26,zt+me*.55,et+kt*.26);_0(s,l0(C0,zt-.5,et),xe,.022,.01,5);for(let fe=0;fe<14;fe++){const Wt=fe*2.39996+t()*.5,Ut=l0(C0+dt*k(t,-.35,.35)+pt*k(t,-.05,.42),zt+k(t,-.04,me),et+ut*k(t,-.35,.35)+kt*k(t,-.05,.42)),se=l0(pt*k(t,.2,.85)+dt*Math.cos(Wt)*.55,k(t,.15,.95),kt*k(t,.2,.85)+ut*Math.cos(Wt)*.55),de=fe===0&&o0%2===0,Se=k(t,.11,.18);De(h,Ut,se,Se,Se*k(t,.42,.64),k(t,-1,1),.018,de?k(t,1.08,1.42):k(t,.18,.58))}}}}}function I3(e,o){const t=new vo;t.name="X3";const s=p3(e),n=new Map;function a(c){let h=n.get(c);return h||(h=new jt,n.set(c,h)),h}d3(s,a,o),l3(s,a),A3(s,a);for(const[c,h]of n){if(h.vertexCount===0)continue;const f=new Yt(h.build(),c);f.receiveShadow=!0,f.castShadow=c!==o&&c!==s.asphalt&&c!==s.asphaltStripe&&c!==s.disabledBlue&&c!==s.laneConcrete&&c!==s.gravel&&c!==s.sea&&c!==s.castIronGrate&&c.name!=="x3-plaster-clean",f.name="X3-"+(c.name||"mesh"),t.add(f)}return t}function T3(e,o){const t=gt(2446),s=o(e.bark),n=o(Et({key:"e1-garden",params:{side:Vo},translucency:!0,surface:`PS pilotSurface(vec3 wp,vec2 uv,vec3 n){
      PS s=newPS();
      s.albedo=mix(vec3(.018,.068,.012),vec3(.16,.31,.035),vPSeed);
      if(vPSeed>1.)s.albedo=vec3(.73,.038,.185);
      s.trans=.32;s.rough=.64;return s;
    }`})),a=Sa(t,.65,(u,r,l,i,v)=>_0(s,u,r,l,i,v),(u,r,l,i,v,x,w)=>{const m=new a0(-Math.sin(r),0,Math.cos(r)).multiplyScalar(i*.5),z=u.clone().add(new a0(Math.cos(r)*l,v-x,Math.sin(r)*l)),M=u.clone().lerp(z,.48);M.y+=x*.26,n.seed=w,n.quad(pe(u),pe(M.clone().add(m)),pe(z),pe(M.sub(m)))}),{pollardedTree:c,floweringShrub:h,lantern:f}=fn.furtherNorthLawn,d=Lt(c.s,c.o,oe+1.78);_0(s,Lt(c.s,c.o,oe),d,.21,.16,9);for(let u=0;u<7;u++){const r=Lt(c.s+.48*Math.cos(u*2.4),c.o+.46*Math.sin(u*2.4),oe+2.25+t()*.44);_0(s,d,r,.11,.064,8),a.shrub(r,u,.42,.21)}a.shrub(Lt(h.s,h.o,oe),h.s,h.height,h.radius,1.2);for(const u of[-1,1])a.climber(Lt(104.2+u*.83,-4.35,oe),Lt(104.2+u*.76,-4.38,1.43),Lt(104.2+u*1.63,-4.39,1.83),1.25);const p=o(e.ironGreen);_0(p,Lt(f.s,f.o,oe),Lt(f.s,f.o,f.height+oe),.048,.033,10),_0(p,Lt(f.s,f.o,f.height+oe),Lt(f.s,f.o,f.height+oe+.08),.09,.2,8),_0(o(e.ceramicWhite),Lt(f.s,f.o,f.height+oe+.08),Lt(f.s,f.o,f.height+oe+.35),.15,.21,8),_0(p,Lt(f.s,f.o,f.height+oe+.35),Lt(f.s,f.o,f.height+oe+.55),.26,.017,8);const g=o(e.timberGreen);for(const u of fn.candelabraCacti.items){const r=Lt(u.s,u.o,.88);_0(s,Lt(u.s,u.o,-.36),r,u.trunkRadius,u.trunkRadius*.68,9);for(let l=0;l<22;l++){const i=l*2.4,v=(.12+.32*t())*u.spread,x=u.s+Math.cos(i)*v,w=u.o+Math.sin(i)*v*.68,m=Lt(x,w,1.5+t()*.61),z=Lt(x,w,u.height-.9*t());_0(g,r,m,.105,.086,6),_0(g,m,z,.091,.045,6);const M=Lt(x+.19*Math.cos(i),w+.19*Math.sin(i),m.y+.35);_0(g,m,M,.071,.056,6),_0(g,M,Lt(x+.19*Math.cos(i),w+.19*Math.sin(i),z.y-.26),.055,.027,6)}}return a}function E3(e,o){const t=new vo;t.name="E1";const s=new Map;function n(l){return s.has(l)||s.set(l,new jt),s.get(l)}function a(l,i,v){const[x,w]=ae(l,i);return[x,v,w]}function c(l,i,v,x,w,m,z,M=z){ro(n(l),[a(i,x,z),a(i,w,z),a(v,w,M),a(v,x,M)],0,m)}const h=n(o),f=[[_n,0],[_n+.5,-.012],[90.8,-.012],[93.1,oe-.014],[Vn,oe-.014]];for(let l=1;l<f.length;l++){const[i,v]=f[l-1],[x,w]=f[l];h.quad(a(i,-6,0),a(i,-5,v),a(x,-5,w),a(x,-6,0)),h.quad(a(i,-5,v),a(i,2,v),a(x,2,w),a(x,-5,w)),h.quad(a(i,2,v),a(i,3,0),a(x,3,0),a(x,2,w))}c(e.stucco,97.58,108.64,.856,2.1,-.4,.002);const d=Si();c(d,_n,c1,-.95,.95,-.4,0),c(d,c1,w1,r1,.95,-.4,0,oe);for(const[l,i]of[c1,tn[1],tn[0]].entries()){const v=[tn[1],tn[0],w1][l],x=In((i+v)/2,-.4);c(e.stucco,i,v,-.95,r1,-.4,x-.032);const w=l===2?v:v-.085;c(d,i,w,-.95,r1,x-.032,x),w<v&&c(e.junctionStone,w,v,-.95,r1,x-.032,x)}c(d,w1,96.6,-.95,.95,-.4,oe),c(d,94.6,96.6,-2,-.95,-.4,oe),c(d,96.6,Vn,-.95,.95,-.4,oe),c(e.lawn,96.6,110.75,-4.8,-.95,-.4,oe);const p=qa.gardenWall;c(e.stucco,...kn(p.s),-4.76,-4.54,-.4,oe+p.heightStart,oe+p.heightEnd),c(e.stucco,...kn(p.s),-4.23,-4.07,-.4,oe+.15,oe+.38),c(e.stucco,_n,78.2,1.25,1.45,-.4,1.85),c(e.stucco,78.2,93,1.25,1.45,-.4,2.1,2.1+In(93,.6));for(const l of[83.5,90]){c(e.timberDark,l-.47,l+.47,1.2,1.26,0,1.89);for(let i=0;i<8;i++)c(e.timber,l-.45+i*.114,l-.344+i*.114,1.18,1.21,.02,1.86)}for(let l=0;l<24;l++){const i=p.door.s-.575+l*.048,v=x=>Math.sqrt(Math.max(0,x*x-(i+.024-p.door.s)**2));c(e.painted,i,i+.048,-4.55,-4.46,oe,oe+1.58+v(.58)),Math.abs(i+.024-p.door.s)<.46&&c(e.timberDark,i,i+.047,-4.47,-4.44,oe,oe+1.49+v(.46))}const g=T3(e,n);for(const l of zc.planters){const[i,v]=l.s;if(i<71||v>Vn)continue;const[x,w]=[...l.o].sort((M,y)=>M-y),m=M=>Math.max(In(M,x),In(M,w),In(M,.5))+l.height,z=[i,c1,...tn.slice().reverse(),v].filter(M=>M>=i&&M<=v);for(let M=1;M<z.length;M++){const y=z[M-1],b=z[M];c(e.painted,y,b,x,w,-.4,m(y),m(b));const S=Math.min(.055,(w-x)*.2);c(e.soil,y+.025,b-.025,x+S,w-S,-.38,m(y)+.006,m(b)+.006);const P=l.height>.3||l.id==="cervantes-alberto-corner-bed";P&&l.coping!=="brick"&&c(e.foliageCore,y+.008,b-.008,x+.074,w-.074,Math.min(m(y),m(b)),m(y)+.89,m(b)+.89);const A=Math.ceil((b-y)/.5);for(let G=0;G<A;G++){const q=(G+.5)/A,I=y+(b-y)*q,T=Lt(I,(x+w)/2,m(y)*(1-q)+m(b)*q);g.shrub(T,I,l.coping==="brick"?.36:P?1.16:.44,Math.min(.315,(w-x)*.4),P?0:1.25)}}l.coping==="brick"&&c(e.terracotta,i,v,x-.015,x+.135,m(i),m(i)+.038)}const u=qa.seatPillar;c(e.stucco,...kn(u.s),-1.8,-.95,-.4,oe+u.seatHeight),c(e.stucco,...kn(u.s),-1.8,-1.37,oe+u.seatHeight,oe+u.pillarHeight),c(e.stucco,118.56,119.29,-1.8,-1.37,oe+u.pillarHeight,oe+u.crestHeight),c(e.painted,119.4,119.426,-1.753,-1.412,oe+.54,oe+1.28),c(e.coping,119.426,119.431,-1.723,-1.442,oe+.57,oe+1.25),c(e.ceramicBlue,118.82,119.03,-1.37,-1.346,oe+1.15,oe+1.36);const r=qa.brickSteps;for(let l=0;l<r.risers;l++){const i=-.95-l*.28,v=oe+r.totalRise*(l+1)/r.risers;c(e.painted,...kn(r.s),i-.28,i,-.4,v-.036);for(let x=0;x<6;x++){const w=r.s[0]+x*.126;c(e.terracotta,w,w+.124,i-.28,i+.015,v-.036,v)}}c(e.terracotta,...kn(r.s),-2.18,-1.79,-.4,oe+r.totalRise);for(const[l,i]of s){const v=new Yt(i.build(),l);v.receiveShadow=!0,v.castShadow=l!==o,v.name="E1-"+l.name,t.add(v)}return t.add(I3(e,o)),t}function kn(e){return[e[0],e[1]]}function D3({x0:e,x1:o,z0:t,z1:s}){const[n,a]=ae(71.7,-6),[c,h]=ae(123,-6),[f,d]=ae(123,3),[p,g]=ae(71.7,3),u=Math.min(s,so.z1),r=new Ws([[e,-s],[e,-t],[-118,-t],[c,-h],[n,-a],[p,-g],[f,-d],[-84,-34],[-84,-u],[o,-u],[o,-s]].map(([l,i])=>new Re(l,i)));return new l2(r).rotateX(-Math.PI/2)}function G3(e){const o=new vo;o.name="D2";const t=Et({key:"dali-asphalt",surface:`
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
}`}),s=new Map;function n(w){return s.has(w)||s.set(w,new jt),s.get(w)}function a(w,m,z=_s(w)){const[M,y]=cn(w,m);return[M,z,y]}const c=[[-70,2],[-2,2],[...Rs(...ae(2,-1.03))],[...Rs(...ae(2,1.03))],[2,6.49],[44,6.49],[...Rs(...ds(0,-1))],[...Rs(...ds(0,1))],[...Rs(...ds(0,3.6))],[51,2],[105,2]];for(let w=1;w<c.length;w++){const[m,z]=c[w-1],[M,y]=c[w];n(t).quadUV(a(m,-2.4),a(M,-2.4),a(M,y),a(m,z),[m,-2.4],[M,-2.4],[M,y],[m,z]),n(e.stucco).quad(a(m,z),a(M,y),a(M,y,0),a(m,z,0))}function h(w,m,z,M,y,b,S){const[P,A]=cn((m+z)/2,(M+y)/2);n(w).obox(P,A,ca.ax,ca.az,z-m,y-M,b,S)}for(let w=-70;w<105;w++){const m=_s(w);h(e.painted,w,w+1,-2.46,-2.19,0,m+.12),h(e.stucco,w,w+1,-2.65,-2.4,m+.1,m+.42),h(e.foliageCore,w,w+1,-3.8,-2.36+.035*Math.sin(w*2),m+.4,m+1.96+.05*Math.sin(w))}const f=gt(2269),d=new Tc(new Oo(1,1),e.foliageCore,352),p=new h2;for(let w=0;w<16;w++){const m=-64+w*11+f()*3,z=6+f()*5;h(e.bark,m-.17,m+.17,-5.78,-5.44,0,z);for(let M=0;M<22;M++){const y=M*2.4,[b,S]=cn(m+Math.min(2.4,M*.23)*Math.sin(y),-5.6+Math.min(2.4,M*.23)*Math.cos(y));p.position.set(b,z-1.6+f()*3.6,S),p.scale.set(1.1+f(),1.35+f()*1.7,1.1+f()),p.rotation.set(.22*f(),y,.33*f()),p.updateMatrix(),d.setMatrixAt(w*22+M,p.matrix)}}d.name="D2-west-screen",d.castShadow=d.receiveShadow=!0,o.add(d);for(const[w,m]of[[-160,-24],[50,180]])n(e.lawn).quad(a(w,-35,-.12),a(m,-35,-.12),a(m,48,-.12),a(w,48,-.12));for(const[w,m]of[[-70,-2],[51,105]])n(e.lawn).quad(a(w,2),a(m,2),a(m,6.5),a(w,6.5));for(const w of[-69,103])h(e.lawn,w-1,w+1,2,14,0,.78),h(e.foliageCore,w-1,w+1,2,14,.79,2.55);for(let w=2;w<44;w++){const m=_s(w);if(h(e.painted,w,w+1,6.46,6.58,0,m+.1),w>=3&&w<40){const z=M=>_s(M)-.23*Ve((35.5-M)/16,0,1);ro(n(e.lawn),[a(w,6.58,m+.04),a(w+1,6.58,_s(w+1)+.04),a(w+1,9.1,z(w+1)),a(w,9.1,z(w))],0,0)}}for(const[w,m]of[[-186.42,86.57],[-178.4,102.68],[-173.2,113.1]]){const[z]=Rs(w,m),M=6.78,y=_s(z);h(e.stucco,z-.14,z+.14,M-.14,M+.14,y-.04,y+.052);const b=(S,P,A,G)=>h(S,z-P,z+P,M-P,M+P,y+A,y+G);b(e.ironBlack,.1,0,.29),b(e.ironBlack,.049,.27,2.65),b(e.ironBlack,.17,2.65,2.72),b(e.lanternPane,.135,2.72,3.09);for(const S of[-.14,.14])for(const P of[-.14,.14])h(e.ironBlack,z+S-.013,z+S+.013,M+P-.013,M+P+.013,y+2.72,y+3.09);b(e.ironBlack,.2,3.09,3.15),b(e.ironBlack,.13,3.15,3.2)}for(const w of[-1,1]){const m=(P,A,G)=>{const[q,I]=ae(P,A*w);return[q,G,I]},z=w<0?-2:2,M=m(2,1.08,.87),y=m(6.4,1.1,.94),b=a(z,6.49,.89),S=a(z,2,.87);if(w>0){const P=m(6.4,2.22,.938);ro(n(e.lawn),[M,b,P,y],0,0)}else ro(n(e.lawn),[S,M,y,b],0,0)}const[g,u]=As,r=n(gi());function l(w,m,z=si(w,m)){const[M,y]=ds(w,m);return[M,z,y]}const i=n(e.painted),v=n(jc()),x=[1,1.07,1.14,1.21,1.28,1.35,1.42,1.49,1.56,3.6,5.3];for(let w=1;w<x.length;w++){const m=x[w-1],z=x[w],M=ra(m),y=ra(z);if(r.quadUV(l(M,m),l(y,z),l(u,z),l(u,m),[M,m],[y,z],[u,z],[u,m]),z<=3.6){const b=(S,P)=>l(S,P,.88-.001*S);v.quad(b(Yn,m),b(Yn,z),b(y,z),w===1?b(y,z):b(M,m))}for(const[b,S]of[[M-.1,y-.1],[u,u]]){const P=(A,G)=>l(A,G,.93);i.quad(P(b,m),P(S,z),P(S+.1,z),P(b+.1,m)),i.quad(l(b,m,0),l(S,z,0),P(S,z),P(b,m)),i.quad(P(b+.1,m),P(S+.1,z),l(S+.1,z,0),l(b+.1,m,0)),w===1&&i.quad(l(b,m,0),P(b,m),P(b+.1,m),l(b+.1,m,0)),w===x.length-1&&i.quad(P(S,z),l(S,z,0),l(S+.1,z,0),P(S+.1,z))}}ro(n(e.lawn),[l(0,5.3,.41),l(0,10,.41),l(2.9,10,.41),l(2.9,5.3,.41)],0,0),ro(n(e.lawn),[l(0,3.6,.83),l(0,5.3,.83),l(g-.1,5.3,.83),l(g-.1,3.6,.83)],0,0),n(e.stucco).quad(l(g,5.3),l(g,5.3,0),l(u,5.3,0),l(u,5.3)),v.quad(l(0,3.6,.88),l(0,3.6,0),l(g-.1,3.6,0),l(g-.1,3.6,.88)),v.quad(l(0,1,0),l(0,3.6,0),l(0,3.6,.88),l(0,1,.88));for(const[w,m]of s){const z=new Yt(m.build(),w);z.name="D2-"+w.name,z.receiveShadow=!0,z.castShadow=w!==t&&m!==r,o.add(z)}return o}function q3(e,o,t,s){const n=e.outline,a=n.length;function c(w,m){return n.map(([z,M],y)=>{const b=n[(y+a-1)%a],S=n[(y+1)%a],[P,A]=Ss(z-w*Math.sign(S[1]-b[1]),M+w*Math.sign(S[0]-b[0]));return[P,m,A]})}const h=e.height,f=e.wall,d=h-.052,p=c(.012,0),g=c(.012,h-.04),u=c(0,h-.04),r=c(0,h),l=c(f,h),i=c(f,d);function v(w,m,z){for(let M=0;M<a;M++){const y=(M+1)%a;w.quad(m[M],z[M],z[y],m[y])}}v(o,p,g),v(t,g,u),v(t,u,r),v(t,r,l),v(o,l,i);function x(w,m,z){const M=m.map(y=>w.vertex(y,[0,z,0],y[0],y[2]));for(const[y,b,S]of Kn.triangulateShape(m.map(([P,,A])=>new Re(P,A)),[]))w.tri(M[y],M[z>0?S:b],M[z>0?b:S])}return x(s,i,1),x(o,p,-1),d}function R3(e,o,t,s){const{width:n,bottom:a,height:c,projection:h,bars:f,mid:d,frame:p}=e;function g(i,v,x,w,m,z,M){const y=(b,S)=>{const[P,A]=c0(p,d+b,-S);return[P,M,A]};ro(i,[y(v,m),y(v,w),y(x,w),y(x,m)],M-z)}const u=n/2,r=h,l=a+c;g(s,-u-.07,u+.07,0,r+.035,a-.055,a),g(o,-u,u,0,.038,a,l);for(const i of[-u,0,u])g(o,i-.025,i+.025,.038,.073,a,l);for(let i=a+.045;i<l-.05;i+=.088)for(const v of[-1,1]){const x=v*u/2;g(o,x-u/2+.028,x+u/2-.028,.038,.06,i,i+.078)}for(let i=0;i<f;i++){const v=-u+i*n/(f-1);g(t,v-.012,v+.012,r-.012,r+.012,a,l)}for(const i of[-1,1]){const v=i*u;g(t,v-.012,v+.012,r/2-.012,r/2+.012,a,l);for(const x of[a+.04,a+.48,l-.1])g(t,v-.016,v+.016,.065,r-.012,x,x+.03)}for(const i of[a+.04,a+.48,l-.1])g(t,-u-.025,u+.025,r+.012,r+.04,i,i+.03)}function _3(e,o){const t=new vo;t.name="MP2";const s=new Map;function n(p){return s.has(p)||s.set(p,new jt),s.get(p)}const a=new jt,c=n("bark");function h(p,g,u,r,l,i,v){const x=new a0(Math.cos(g),0,Math.sin(g)),w=new a0(-x.z,0,x.x);a.seed=v;const m=(z,M)=>pe(p.clone().addScaledVector(x,u*z).addScaledVector(w,r*M).add(new a0(0,l*z-i*z*z-.26*r*Math.abs(M),0)));for(const z of[-1,1])a.quad(m(0,0),m(.48,0),m(.48,z),m(0,z*.03)),a.quad(m(.48,0),m(1,0),m(1,z*.035),m(.48,z))}for(const p of X2){const g=q3(p,n("stucco"),n("coping"),n("soilMound")),u=p.planting;for(let r=0,l=u.along[0];l<=u.along[1]+1e-6;l+=u.spacing,r++){const i=gt(Ys(p.id+"-"+r)),[v,x]=Ss(l,u.across),w=new a0(v,g-.009,x);if(u.kind==="mixed"&&r%2)for(let m=0;m<30;m++)h(w,m*2.4,.09+.16*i(),.012+.015*i(),.34+.37*i(),.075+.22*i(),.35+.35*i());else{const m=Sa(i,o,(M,y,b,S,P)=>_0(c,M,y,b,S,P),h),z=u.scale*(p.id==="south-lane-right-far-bed"&&r===0?.42:.68);m.shrub(w,i()*6.28,u.scale*u.heightScale*(.93+.16*i()),z)}}}for(const p of ei)R3(p,n("timberDark"),n("ironBlack"),n("terracotta"));const f=Et({key:"MP2-leaf",translucency:!0,surface:`
 PS pilotSurface(vec3 wp,vec2 uv,vec3 wn){
   PS s=newPS();
   float tone=clamp(vPSeed+.17*vnoise(wp*42.),0.,1.);
   s.albedo=mix(vec3(.025,.082,.016),vec3(.27,.405,.062),tone);
   s.trans=.55; s.rough=.67;
   return s;
 }`});f.side=Vo;function d(p,g,u){const r=new Yt(g.build(),u);r.name="MP2-"+p,r.castShadow=r.receiveShadow=!0,t.add(r)}d("leaves",a,f);for(const[p,g]of s)d(p,g,e[p]);return t.userData.dispose=()=>{t.removeFromParent();for(const p of t.children)p instanceof Yt&&p.geometry.dispose();f.dispose()},t}const ki=e=>{const o=Ui.surfaces.find(t=>t.id===e);if(!o)throw Error("Missing middle pool surface: "+e);return o},Fc=e=>{const o=ki(e),t=o.outline;return o.hard?t:Hi(t,!0,o.corners??.3,o.corners??.3)},Pr=e=>[...e,e[0]],Ia=ki("middle-pool-north-path"),Nc=Ia.lines.map(e=>Fr(e)),Bc=Ia.width/2,W3=Bi(Nc.map(e=>Nr(e,Bc)),Ia.joins,.2),C3=nc.difference([Pr(Fc("middle-pool-north-lawn"))],[Pr(Cc)]).map(e=>e.map(o=>o.slice(0,-1))),L3=Fc("middle-pool-north-garden"),j3=Fc("middle-pool-north-front-patio"),F3=(e,o)=>Nc.some(t=>Fo(e,o,t)<Bc-.12),Zs=Vi.terraces.find(e=>e.id==="middle-pool-north-terrace"),Yo={ring:Zs.outline,level:Zs.rise,wall:Zs.outline.slice(0,Zs.planting.edges.length+1),wallHeight:Zs.face.height,wallThickness:Zs.face.thickness};function N3(e,o,t){const s=[];let n=0;return e.forEach((a,c)=>{c&&(n+=Math.hypot(a[0]-e[c-1][0],a[1]-e[c-1][1])),n>=o&&n<=t&&s.push(a)}),s}function Pi(e,o){const t=Q1(e,o),s=Q1(e,-o);return t[t.length>>1][1]<s[s.length>>1][1]?t:s}const B3=Ia.edges.filter(e=>e.kind==="hedge").map(e=>({line:Pi(N3(Nc[e.line],e.span[0],e.span[1]),Bc+e.width/2),height:e.height,depth:e.width})),V3={line:Pi(Yo.wall,Zs.planting.inset),height:Yo.wallHeight+.45,depth:.8},U3=[...B3,V3].flatMap(({line:e,height:o,depth:t})=>{const s=Math.max(1,Math.round(1/Math.hypot(e[1][0]-e[0][0],e[1][1]-e[0][1]))),n=e.filter((a,c)=>c%s===0||c===e.length-1);return n.slice(1).map((a,c)=>{const h=n[c],f=Math.hypot(a[0]-h[0],a[1]-h[1]),d=(a[0]-h[0])/f*.15,p=(a[1]-h[1])/f*.15,g=c===0?0:1,u=c===n.length-2?0:1;return{from:[h[0]-d*g,h[1]-p*g],to:[a[0]+d*u,a[1]+p*u],height:o,depth:t}})}),Ta={sides:[{id:"middle-pool-north-front-patios",name:"Middle pool · front patios of the north row",confidence:"estimated",front:[[-138.19,80.85],[-127.16,74.08]],evidence:["IMG_2193.jpg","IMG_2194.jpg","IMG_2341.jpg","IMG_2505.jpg","IMG_2679.jpg"],trust:"Photographed: tiled patios against the houses with tables, chairs and parasols, a tall hedge between neighbours, lawn in front, two feathery trees just behind the hedge, and a low curving white wall under that hedge. Estimated: patio depth, where each piece stands and the line of the wall (about 1 m), from the photos and the aerial. The floor is drawn level with the doors; the laser survey has this ground 0.3-0.6 m higher.",level:.02,patios:[],lawns:[],walls:[],hedges:[{from:[.5,.5],to:[.5,2.6],height:1.3,depth:.6},{from:[6.1,.5],to:[6.1,3],height:1.5,depth:.75}],trees:[{at:[6.6,4.9],height:6.2,crown:3.4,lean:[.05,-.15]},{at:[8.6,5.7],height:6.6,crown:3.6,lean:[-.1,.5]}],furniture:[{kind:"table",at:[3.3,1.55],turn:.1,chairs:4,wood:!0},{kind:"parasol",at:[3.3,1.55],color:"white"},{kind:"parasol",at:[5.2,.7],color:"white",closed:!0},{kind:"table",at:[8.9,1.6],turn:-.15,chairs:4,wood:!0},{kind:"parasol",at:[8.9,1.6],color:"dark"},{kind:"recliner",at:[10.9,4.3],turn:1.2}]},{id:"middle-pool-west-front-patios",name:"Middle pool · front patios of the west row",confidence:"estimated",front:[[-139.37,101.67],[-146.12,90.6]],evidence:["IMG_2245.jpg","IMG_2246.jpg","IMG_2247.jpg","IMG_2505.jpg","IMG_2679.jpg","IMG_2680.jpg"],trust:"Photographed: raised, stone-paved patios behind the planter, up to the arched doors, with cream and white parasols, a table and grey reclining chairs. Estimated: their edges and where each piece stands (about 1 m). The 0.5 m level is that of the side steps that lead up to them.",level:.515,patios:[{paving:"stone",ring:[[1,-.8],[11.8,-.8],[11.8,3.4],[9.8,3.4],[9.5,5.4],[1.1,4.4],[1,3]]}],lawns:[],walls:[],hedges:[{from:[7.6,.5],to:[7.6,3],height:1.2,depth:.6}],trees:[],furniture:[{kind:"table",at:[5.4,2.4],turn:.2,chairs:4,wood:!0},{kind:"parasol",at:[5.4,2.4],color:"cream"},{kind:"parasol",at:[8.7,1.2],color:"white",closed:!0},{kind:"recliner",at:[2,3.2],turn:1.35},{kind:"recliner",at:[3.5,3.5],turn:1.75}]},{id:"middle-pool-east-front-patio",name:"Middle pool · front patio beside the east gate",confidence:"estimated",front:[[-113.25,84.44],[-108.69,92.14]],evidence:["IMG_2193.jpg","IMG_2194.jpg","IMG_2195.jpg","/map/ground.jpg"],trust:"Photographed: a clipped hedge in front of the house behind the pool-side one, a dark leaning feathery tree beside the gate, a thick pollarded tree at the south end, and a white meter box with a tiled top at the end of the hedge. An Apple 3D map view (sent by Dave, 26 December 2026) shows terracotta paving against the house, an orange canopy at its south end and lawn outside it. Estimated: their exact places (about 1 m; the pollarded tree about 0.5 m, from the December 2020 upstairs view). Inferred: the paving edges and the table under the canopy.",level:.02,patios:[{paving:"terracotta",ring:[[.3,-.4],[8.6,-.4],[8.6,2.9],[.3,2.9]]}],lawns:[[[.3,2.9],[8.6,2.9],[8.6,4.2],[6.5,6.2],[5.7,7],[.4,4.5]]],walls:[],hedges:[{from:[.5,3.2],to:[6.6,3.2],height:1.15,depth:.6}],trees:[{at:[.6,2.35],height:6.4,crown:3.3,lean:[-.55,.1]},{at:[7.1,8.65],height:4.6,crown:2.6,lean:[0,0],pollard:!0}],furniture:[{kind:"table",at:[7.2,1.5],turn:.1,chairs:4,wood:!0},{kind:"parasol",at:[7.2,1.5],color:"orange"},{kind:"meter-box",at:[-.9,5.35],turn:.15}]},{id:"middle-pool-south-front-gardens",name:"Middle pool · front patios of the south row",confidence:"photographed",front:[[-124.08,106.29],[-105.42,95.2]],evidence:["reference/photos/02-pool-from-upper-floor-2020-12.png","IMG_2193.jpg","IMG_2194.jpg"],trust:"Read off the December 2020 view from an upper window across the pool, through its solved camera (pool edge and house corners fit to a few tenths of a metre): a pale slab with a striped mat, a terracotta patio with a covered barbecue, a grey stone patio with a covered table, then terracotta again, with shrubs and a small pollarded tree between them, a big clipped shrub by the lane gate, two low garden lights, a strip of lawn and the stone path. Inferred: the last patio east of 16.5 m, which is out of the picture. The barbecue and covers are as in 2020.",level:.02,mirror:!0,patios:[{paving:"stone",ring:[[1.5,-.2],[3.8,-.2],[3.75,2.5],[2.5,2.75],[1.5,2.3]]},{paving:"terracotta",ring:[[4.8,-.2],[8.6,-.2],[8.5,2.4],[4.8,2.4]]},{paving:"stone",ring:[[9.6,-.2],[13.4,-.2],[13.1,2.4],[12.6,2.9],[10,2.75]]},{paving:"terracotta",ring:[[14.5,-.2],[21.4,-.2],[21.4,3.2],[14.6,3.2]]}],lawns:[[[-.4,-.2],[21.4,-.2],[21.4,4.4],[15.2,4.8],[11,4.55],[6,4.5],[-.4,4.4]],[[-1.4,5.4],[3.4,5.4],[7.5,5.2],[7.5,6.4],[3.6,7.4],[-1.4,7.6]],[[9.5,4.3],[21.4,4.3],[17.6,6.2],[14.8,10],[12.4,8.6],[10.5,5.6]]],path:[[-127.5,102.05],[-125.27,100.65],[-123.6,99.12],[-121.3,97.75],[-119.5,96.9],[-118,95.65],[-117.75,94.3]],pathWidth:1.05,walls:[],hedges:[{from:[.35,3.3],to:[2,3.55],height:1.2,depth:1.4}],shrubs:[{at:[4.3,.75],radius:.52,height:1.75},{at:[9.1,1.2],radius:.5,height:1.6},{at:[11.3,.4],radius:.36,height:1.35},{at:[.7,.55],radius:.42,height:1.7}],trees:[{at:[9.08,2.25],height:3,crown:1.5,lean:[0,0],pollard:!0}],furniture:[{kind:"mat",at:[2.7,.75],turn:.12},{kind:"covered",at:[6.75,1.4],size:[1.15,.8,.95],color:"green"},{kind:"covered",at:[10.35,1.35],size:[1.25,.95,.76],color:"grey"},{kind:"light",at:[3,3.35]},{kind:"light",at:[9.9,3.8]}]}]};function Ea(e){const[[o,t],[s,n]]=e.front,a=Math.hypot(s-o,n-t),c=(s-o)/a,h=(n-t)/a,f="mirror"in e&&e.mirror?-1:1;return([d,p])=>[o+c*d-h*p*f,t+h*d+c*p*f]}const H3=[...U3,...Ta.sides.flatMap(e=>{const o=Ea(e);return e.hedges.map(t=>({from:o(t.from),to:o(t.to),height:t.height+e.level,depth:t.depth}))})],O3=Ta.sides.flatMap(e=>{const o=Ea(e);return e.trees.map(t=>({...t,at:o(t.at)}))}),$3=Ta.sides.flatMap(e=>{const o=Ea(e);return"shrubs"in e?e.shrubs.map(t=>({...t,at:o(t.at)})):[]});function Y3(e){const o=new vo;o.name="MP1-patios";const t=new jt,s=new jt,n=new jt,a=new jt,c=new jt,h=new jt,f=new jt,d=new jt;for(const[w,...m]of C3)n.horizontal(w,.012,!0,void 0,m);n.horizontal(L3,.012),t.horizontal(j3,.022);for(const[w,...m]of W3)s.horizontal(w,.022,!0,void 0,m);a.horizontal(Yo.ring,Yo.level),Yo.ring.forEach(([w,m],z)=>{const[M,y]=Yo.ring[(z+1)%Yo.ring.length],b=Yo.level;c.quad([w,0,m],[w,b,m],[M,b,y],[M,0,y]),c.quad([M,0,y],[M,b,y],[w,b,m],[w,0,m])});const p=Yo.wall,g=Q1(p,Yo.wallThickness),u=Q1(p,-Yo.wallThickness),r=g[2][1]<u[2][1]?g:u;wn(c,p.map((w,m)=>({left:r===g?r[m]:w,right:r===g?w:r[m],base:0,top:Yo.wallHeight})));for(const w of Ta.sides){const m=Ea(w),z=w.level;for(const M of w.patios){const y=M.ring.map(m);(M.paving==="stone"?s:t).horizontal(y,z),z>.1&&y.forEach(([b,S],P)=>{const[A,G]=y[(P+1)%y.length];c.quad([b,0,S],[b,z,S],[A,z,G],[A,0,G]),c.quad([A,0,G],[A,z,G],[b,z,S],[b,0,S])})}for(const M of w.lawns)n.horizontal(M.map(m),z-.008);"path"in w&&s.horizontal(Nr(Fr(w.path),w.pathWidth/2),z+.004);for(const M of w.walls){const y=M.points.map(m),b=M.thickness/2;wn(c,y.map(([S,P],A)=>{const[G,q]=y[Math.max(0,A-1)],[I,T]=y[Math.min(y.length-1,A+1)],E=Math.hypot(I-G,T-q),R=-(T-q)/E*b,W=(I-G)/E*b;return{left:[S-R,P-W],right:[S+R,P+W],base:0,top:M.height}}))}for(const M of w.furniture){const[y,b]=m(M.at),[S,P]=m([M.at[0]+1,M.at[1]]);l(M,y,z,b,Math.atan2(P-b,S-y)+(M.turn??0))}}function l(w,m,z,M,y){const b=Math.cos(y),S=Math.sin(y),P=(q,I)=>[m+b*q-S*I,M+S*q+b*I],A=(q,I,T)=>{const[E,R]=P(q,I);return new a0(E,z+T,R)},G=(q,I,T,E,R,W,D,_=0)=>q.obox(...P(I,T),Math.cos(y+_),Math.sin(y+_),E,R,z+W,z+D);if(w.kind==="table"){G(d,0,0,1.3,.8,.71,.745);for(const I of[-.57,.57])for(const T of[-.33,.33])G(f,I,T,.05,.05,0,.71);[[-.32,-.72,0],[.32,-.72,0],[-.32,.72,Math.PI],[.32,.72,Math.PI]].slice(0,w.chairs).forEach(([I,T,E])=>{const R=Math.cos(E);G(d,I,T,.45,.42,.42,.45);for(const W of[-.21,.21])G(f,I+W,T+.19*R,.035,.035,0,.42),G(f,I+W,T-.2*R,.035,.035,0,.88),G(f,I+W,T,.045,.42,.62,.65);for(const W of[.58,.7,.8])G(d,I,T-.2*R,.4,.022,W,W+.075)})}else if(w.kind==="recliner"){h.seed=.3;const q=[[-.75,1.08],[-.28,.44],[.24,.42],[.72,.28]];for(let I=1;I<q.length;I++){const[T,E]=q[I-1],[R,W]=q[I],D=[A(T,-.24,E),A(T,.24,E),A(R,.24,W),A(R,-.24,W)].map(_=>[_.x,_.y,_.z]);h.quad(D[0],D[1],D[2],D[3]),h.quad(D[3],D[2],D[1],D[0]);for(const _ of[-.26,.26])_0(f,A(T,_,E),A(R,_,W),.014)}for(const I of[-.28,.28])_0(f,A(-.42,I,.01),A(.3,I,.62),.014),_0(f,A(.4,I,.01),A(-.4,I,.62),.014),_0(f,A(-.42,I,.63),A(.32,I,.63),.02)}else if(w.kind==="covered"){const[q,I,T]=w.size,E=h;E.seed=w.color==="green"?2:.3;const R=(_,L)=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([C,N])=>{const H=A(C*q*_/2,N*I*_/2,L);return[H.x,H.y,H.z]}),W=[R(.97,.02),R(1.03,T*.45),R(1,T-.04),R(.9,T)],D=_=>{E.quad(_[0],_[1],_[2],_[3]),E.quad(_[3],_[2],_[1],_[0])};for(let _=1;_<W.length;_++)for(let L=0;L<4;L++)D([W[_-1][L],W[_-1][(L+1)%4],W[_][(L+1)%4],W[_][L]]);D(W[3])}else if(w.kind==="mat")for(let q=0;q<12;q++)h.seed=q%2?1:0,G(h,-.55+q*.1,0,.1,.85,.004,.016);else if(w.kind==="light")G(f,0,0,.11,.11,0,.3),G(c,0,0,.13,.13,.3,.44),G(f,0,0,.17,.17,.44,.475);else if(w.kind==="meter-box")G(c,0,0,.95,.42,0,.98),G(t,0,0,1.05,.52,.98,1.03),G(f,0,.215,.4,.012,.5,.72);else if(w.kind==="parasol"){h.seed=w.color==="orange"?3:w.color==="dark"?0:w.color==="cream"?.7:1;const q=8,I=2.62;G(f,0,0,.42,.42,0,.07),_0(d,A(0,0,.05),A(0,0,I+.06),.021);const T=(R,W)=>Array.from({length:q+1},(D,_)=>{const L=A(Math.cos(_*2*Math.PI/q)*R,Math.sin(_*2*Math.PI/q)*R,W);return[L.x,L.y,L.z]}),E=w.closed?[T(.03,I),T(.1,2.2),T(.14,1.45),T(.07,1.3)]:[T(.03,I),T(1.4,2.12),T(1.4,1.98)];for(let R=1;R<E.length;R++)for(let W=0;W<q;W++){const[D,_,L,C]=[E[R-1][W],E[R-1][W+1],E[R][W+1],E[R][W]];h.quad(D,_,L,C),h.quad(C,L,_,D)}if(!w.closed)for(let R=0;R<q;R++){const[W,D,_]=E[1][R];_0(d,A(0,0,1.95),new a0(W,D-.02,_).lerp(A(0,0,I-.04),.45),.009)}}}const i=Et({key:"patio-stone",surface:`${Yr}
PS pilotSurface(vec3 wp,vec2 uv,vec3 wn){
  PS s=newPS();
  float r,h;
  s.albedo=brokenStone(wp.xz,pfwidth(wp.xz),r,h);
  s.rough=r; s.height=h;
  return s;
}`}),v=Et({key:"patio-cloth",translucency:!0,surface:`
PS pilotSurface(vec3 wp,vec2 uv,vec3 wn){
  PS s=newPS();
  float weave=vnoise(wp*160.);
  vec3 pale=mix(vec3(.60,.52,.38),vec3(.80,.79,.75),smoothstep(.7,1.,vPSeed));
  s.albedo=mix(vec3(.075,.08,.09),mix(vec3(.24,.24,.24),pale,smoothstep(.3,.7,vPSeed)),smoothstep(0.,.3,vPSeed))*(.92+.1*weave);
  if(vPSeed>1.5) s.albedo=(vPSeed>2.5 ? vec3(.62,.19,.05) : vec3(.05,.13,.08))*(.92+.1*weave);
  s.trans=.25*smoothstep(.3,.7,vPSeed)*(1.-step(1.5,vPSeed)*step(vPSeed,2.5)); s.rough=.9;
  return s;
}`}),x=(w,m,z,M=!0)=>{if(!m.idx.length)return;const y=new Yt(m.build(),z);y.name="MP1-patio-"+w,y.castShadow=M,y.receiveShadow=!0,o.add(y)};return x("tiles",t,e.terracotta,!1),x("stone",s,i,!1),x("lawns",n,e.lawn,!1),x("walls",c,e.painted),x("soil",a,jc(),!1),x("cloth",h,v),x("frames",f,e.lounger),x("wood",d,e.timber),o}const xc=.026,Ai=46,Ns=Ai*xc/2;function X3(e,o){const t=document.createElement("canvas");t.width=1536,t.height=192;const s=t.getContext("2d");s.fillStyle="#151814",s.fillRect(0,0,1536,192),s.fillStyle="#fff4db",s.textAlign="center",s.font="156px serif";const n=new I1(t);n.colorSpace=Ec;const a=fa(n,new Gt(.95,.94,.89),"W1-letters"),c=[],h=[],f=[];let d=13.21,p=0;for(const r of"CALLE DE MIGUEL"){if(r===" "){d-=.09;continue}s.fillText(r,(p+.5)*116,149,88),o("ironBlack",d-.04,d+.04,.97,.991,1.976,2.15);for(const[i,v]of[[0,1],[1,1],[0,0],[1,0]])c.push(...pe(Lt(d+(.5-i)*.079,.968,2.063+(v-.5)*.167))),h.push((p+i)*116/1536,v);const l=p*4;f.push(l,l+2,l+1,l+2,l+3,l+1),d-=.085,p++}const g=new Bo;g.setAttribute("position",new Me(c,3)),g.setAttribute("uv",new Me(h,2)),g.setAttribute("aSeed",new Me(new Array(c.length/3).fill(0),1)),g.setIndex(f),g.computeVertexNormals(),a.side=Vo;const u=new Yt(g,a);u.name="W1-sign",u.receiveShadow=!0,e.add(u)}function Z3(e,o,t,s){const n=t("ironBlack"),a=t("ironGreen");function c(d,p,g,u){const r=u/2;o("lanternPane",d-r*.82,d+r*.82,p-r*.82,p+r*.82,g,g+u*1.32);for(const i of[-1,1])for(const v of[-1,1]){const x=Lt(d+i*r*.78,p+v*r*.78,g),w=Lt(d+i*r,p+v*r,g+u*1.35);_0(n,x,w,.01),_0(n,w,Lt(d,p,g+u*1.87),.018)}o("ironBlack",d-r*.86,d+r*.86,p-r*.86,p+r*.86,g-.014,g+.014),o("ironBlack",d-r*1.15,d+r*1.15,p-r*1.15,p+r*1.15,g+u*1.31,g+u*1.36);const l=(i,v,x)=>pe(Lt(d+(i===0||i===3?-v:v),p+(i<2?-v:v),g+u*x));for(let i=0;i<4;i++){const v=(i+1)%4;n.quad(l(v,r*1.15,1.36),l(i,r*1.15,1.36),l(i,.018,1.86),l(v,.018,1.86))}_0(n,Lt(d,p,g+u*1.72),Lt(d,p,g+u*2.07),.035,.012)}function h(d,p,g,u,r){const l=d-g/2,i=d+g/2;o("painted",l-.055,i+.055,p-.19,p+.08,u-.19,u),o("terracotta",l-.05,i+.05,p-.205,p+.12,u,u+.032),o("painted",l-.07,i+.07,p-.18,p+.08,r,r+.085),o("painted",l-.105,i+.105,p-.21,p+.04,r+.085,r+.14);const v=Math.round(g/.109);for(let x=0;x<=v;x++){const w=l+x*g/v;o("ironGreen",w-.009,w+.009,p-.169,p-.15,u+.03,r)}for(const x of[u+.08,u+.48,u+.56,r-.55,r-.47,r-.04]){o("ironGreen",l-.012,i+.012,p-.178,p-.153,x,x+.021);for(const w of[l,i])o("ironGreen",w-.011,w+.011,p-.16,p+.06,x,x+.021)}}s.forEach(({s:d,face:p,width:g,sill:u,head:r},l)=>{if(l)for(const v of[-1,1]){const x=d+v*g*.25;o("timberBench",x-g*.245,x+g*.245,p+.077,p+.122,u,r);for(const w of[-1,1]){const m=x+w*(g*.25-.032);o("timberDark",m-.029,m+.029,p+.047,p+.079,u,r)}for(let w=u+.09;w<r-.05;w+=.055)o("timberDark",x-g*.25+.061,x+g*.25-.061,p+.064,p+.08,w,w+.043)}if(!l){o("timberBench",d-.405,d+.405,p+.092,p+.122,u,r),o("timber",d-.322,d+.322,p+.07,p+.092,u+.092,r-.1),o("timberBench",d-.295,d+.295,p+.062,p+.07,u+.123,r-.128);for(const x of[-1,1]){const w=d+x*.37;o("timberDark",w-.036,w+.036,p+.035,p+.1,u,r)}for(let x=0;x<48;x++){const w=d-.48+x*.02;o("painted",w,w+.02,p-.064,p+.014,u-.15-.045*Math.sin(Math.PI*(x%12)/12),u)}o("terracotta",d-.5,d+.5,p-.052,p+.119,u-.044,u+.011);for(const x of[-1,1]){const w=d+x*(g/2+.055);o("painted",w-.055,w+.055,p-.047,p+.02,u-.14,r+.043)}const v=[[d-Ns,r]];for(let x=0;x<Ai;x++){const w=x*xc-Ns,m=d+((x+1)*xc-Ns),z=2.59+.122*Math.cos(5.1*w);v.push([d+w,z],[m,z]),o("painted",d+w,m,.804,1.32,z-.006,z+.065),o("coping",d+w,m,.846,.99,z-.043,z-.005)}v.push([d+Ns,r]),vc(t("stucco"),an,.985,1.26,v);return}o("stucco",d-g/2,d+g/2,p,p+.047,u,u+.49),o("stucco",d-g/2,d+g/2,p,p+.047,r-.23,r),o("terracotta",d-g/2,d+g/2,p-.02,p+.06,u+.49,u+.515),o("stucco",d-g/2-.035,d+g/2+.035,p-.148,p+.005,0,u-.19),o("painted",d-g/2-.05,d+g/2+.05,p-.175,p-.14,0,.756),h(d,p,g,u,r),o("timberDark",d-.48,d+.48,p-.011,p+.025,4.18,5.54),h(d,p,.96,4.18,5.54);const i=d+.99;o("ironBlack",i-.05,i+.05,p-.045,p+.02,2.42,2.86),_0(n,Lt(i,p,2.56),Lt(i,p-.45,2.56),.017);for(let v=0;v<22;v++){const x=w=>Lt(i,p-.22+.17*Math.cos(w),2.44+.12*Math.sin(w));_0(n,x(v*.237),x((v+1)*.237),.008)}for(const v of[.093,.303]){const x=w=>Lt(i,p-v+.072*Math.cos(w)*(1-w/10),2.485+.067*Math.sin(w)*(1-w/10));for(let w=0;w<20;w++)_0(n,x(.3*w),x(.3*(w+1)),.006)}c(i,p-.44,2.565,.225)}),X3(e,o);for(const[d,p,g]of[[15.42,19.72,1.13],[19.72,25.65,.97]]){o("painted",d,p,g-.032,g,3.52,3.6),o("stucco",d,p,g-.12,1.93,6.23,6.36),o("coping",d,p,g-.19,g-.12,6.29,6.36);const u=Math.ceil((p-d)/.166);for(let r=0;r<u;r++){const l=d+(r+.5)*(p-d)/u;_0(t("roof"),Lt(l,g-.2,6.39),Lt(l,1.95,6.54),.083,.071,10)}}_0(t("painted"),Lt(19.63,1.046,.59),Lt(19.63,1.046,6.28),.044);for(const d of[.84,3.48,5.92])o("ironGreen",19.6,19.66,1.05,1.15,d,d+.029),_0(a,Lt(19.63,1.046,d),Lt(19.63,1.046,d+.029),.05,.05,10);for(let d=0;d<30;d++){const p=-1.93+d*.031,g=2.02+.14*Math.sin(d*Math.PI/30);o("stucco",8.84,9.16,p,p+.031,1.97,g),o("painted",8.8,9.2,p,p+.031,g-.01,g+.042)}o("painted",9.15,9.39,-1.66,-1.3,1.27,1.73),o("ironGreen",9.16,9.395,-1.665,-1.295,1.73,1.86),o("ironBlack",9.395,9.4,-1.625,-1.335,1.738,1.811),o("ironGreen",9.16,9.44,-1.68,-1.28,1.856,1.89),_0(a,Lt(9.58,-1.88,1.05),Lt(9.58,-1.88,3.58),.057,.034,10),_0(a,Lt(9.58,-1.88,1.05),Lt(9.58,-1.88,1.37),.14,.07,10),c(9.58,-1.88,3.57,.29);for(let d=0;d<=30;d++){const p=-.905+d*.0314;o("steel",10.046,10.152,p,p+.006,.577,.581)}for(let d=0;d<3;d++)for(let p=0;p<2;p++)o("ironBlack",10.11+d*.06,10.14+d*.06,-1.26+.11*p,-1.17+.11*p,.578,.581);function f(d,p,g,u,r,l){const i=(w,m)=>pe(Lt(w,m,Gn(w)+l)),v=[i(p,u),i(p,r),i(g,r),i(g,u)];t(d).quad(v[0],v[1],v[2],v[3]);const x=l<=.005?l+.001:l-.0049;for(let w=0;w<4;w++){const m=v[w],z=v[(w+1)%4];t(d).quad([m[0],m[1]-x,m[2]],[z[0],z[1]-x,z[2]],z,m)}}f("ironBlack",8.51,8.89,-.514,-.124,.003),f("pot",8.52,8.88,-.503,-.137,.005);for(let d=0;d<19;d++)f("terracotta",8.535+.018*d,8.539+.018*d,-.49,-.15,.006);f("ironBlack",8.69,8.71,-.33,-.31,.008);for(const[d,p,g,u]of[[13.35,.36,.41,.41],[28.24,.36,.308,.51],[28.6,.36,.308,.51],[29.14,.36,.19,.36]]){const r=p-u/2,l=p+u/2,i=d-g/2,v=d+g/2;if(f("ironBlack",i,v,r,l,.003),f(d<15?"coping":"ironGreen",i+.012,v-.012,r+.012,l-.012,.005),d>15){for(let x=r+.025;x<l-.018;x+=.016)f("ironBlack",i+.018,v-.018,x,x+.005,.0065);if(d<29)for(let x=i+.025;x<v-.018;x+=.022)f("ironBlack",x,x+.004,r+.018,l-.018,.0075);for(const x of[-.019,.019])f("ironBlack",d-.01,d+.01,p+x-.015,p+x+.015,.009)}else f("ironBlack",d-.013,d+.013,p-.011,p+.011,.007)}}const Ar=[{s:14.25,face:.99,width:.84,sill:1.42,head:2.46},{s:17.48,face:1.13,width:1.33,sill:1.13,head:2.86},{s:22.83,face:.97,width:1.18,sill:1.13,head:2.86}];function K3(e,o){const t=new vo;t.name="W1";const s=new Map;function n(l){return s.has(l)||s.set(l,new jt),s.get(l)}const a=(l,i,v)=>{const[x,w]=l===ba?qc(i):ae(l,i);return[x,v,w]},c=(l,i,v,x,w,m,z)=>{if(l==="coping"){ro(n(l),[a(i,x,z),a(i,w,z),a(v,w,z),a(v,x,z)],z-m);return}const[M,y]=ae((i+v)/2,(x+w)/2);m>0&&n(l).quad(a(i,x,m),a(v,x,m),a(v,w,m),a(i,w,m)),n(l).obox(M,y,an.ax,an.az,v-i,w-x,m,z)};function h(l,i,v,x=!0){const w=new Yt(i.build(),v);w.name=l,w.receiveShadow=!0,w.castShadow=x,t.add(w)}const f=new jt;for(let l=1;l<Fn.length;l++){const[i,v]=Fn[l-1],[x,w]=Fn[l],m=l===4?1.12:1.03;f.quad(a(i,-m,v),a(i,m,v),a(x,m,w),a(x,-m,w));for(const z of[-1,1]){if(z<0&&i===10.1)continue;const M=m*z,y=[a(i,M,0),a(x,M,0),a(x,M,w),a(i,M,v)];z<0&&y.reverse(),n("stucco").quad(y[0],y[1],y[2],y[3])}}const d=n("stucco");f.quad(a(10.1,-1.5,.57),a(10.1,-1.03,.57),a(11.5,-1.03,.57),a(11.5,-1.5,.57)),d.quad(a(11.5,-1.5,0),a(10.1,-1.5,0),a(10.1,-1.5,.57),a(11.5,-1.5,.57));function p(l,i,v,x){d.quad(a(l,i,0),a(l,v,0),a(l,v,x),a(l,i,x))}p(2,-1.03,1.03,.85),p(11.5,-1.12,-1.5,.57),p(11.5,1.03,1.12,.57),h("W1-paving",f,o,!1),c("stucco",6.4,10.09,1,1.1,0,.98),c("lawn",6.4,9.99,1.1,2.22,0,.938),c("painted",9.99,10.09,1.1,2.22,0,.98),c("stucco",6.4,9.12,-2.38,-1.01,0,1.05),c("stucco",9.12,10.1,-1.11,-1.01,0,1.055),c("stucco",10,10.1,-2.38,-1.11,0,1.055),c("lawn",9.12,10,-2.38,-1.11,0,1.018),c("coping",9.4,9.76,-2.06,-1.7,1.014,1.054),c("stucco",6.4,9.12,-2.38,-1.01,1.05,1.38),c("soil",6.46,9.04,-2.32,-1.09,1.38,1.391),c("stucco",8.84,9.16,-1.93,-1.01,1.38,1.98),c("stucco",9.12,9.16,-1.93,-1.11,1.017,1.38);for(const l of[-1,1]){const i=l<0?-1.08:.99,v=i+.09,x=n("painted"),w=Gn(2)+.023,m=Gn(6.4)+.023;x.quad(a(2,i,w),a(2,v,w),a(6.4,v,m),a(6.4,i,m));for(const[z,M,y]of[[2,6.4,v],[6.4,2,i]])x.quad(a(z,y,0),a(M,y,0),a(M,y,Gn(M)+.023),a(z,y,Gn(z)+.023));x.quad(a(2,i,0),a(2,v,0),a(2,v,w),a(2,i,w)),x.quad(a(6.4,v,0),a(6.4,i,0),a(6.4,i,m),a(6.4,v,m))}c("ironBlack",10.045,10.155,-.91,.045,.565,.578),c("terracotta",10.102,10.29,-1.28,-1.04,.53,.578),c("stucco",11.5,13.5,-2.11,-1.89,0,2.3),c("stucco",11.5,11.7,-3.12,-2.11,0,2.3);const g=(l,i,v,x)=>({left:ae(l,i),right:ae(l,v),base:0,top:x});wn(n("painted"),[g(11.5,-.99,-.91,.707),g(24.95,-.99,-.91,.707),g(25.78,-.878,-.758,.8)]),wn(n("soil"),[g(11.5,-1.9,-.94,.69),g(24.95,-1.9,-.94,.69),g(25.78,-1.9,-.82,.69),g(29.65,-1.9,-.82,.69)]),c("painted",11.49,11.6,-1.89,-.99,0,.707),c("coping",11.46,11.76,-3.15,-1.855,2.3,2.35),c("coping",11.76,13.5,-2.14,-1.855,2.3,2.35),c("coping",11.49,11.75,.96,3.31,2.49,2.535),c("coping",11.75,13.652,.96,1.29,2.49,2.535),c("coping",14.848,15.42,.96,1.29,2.49,2.535);function u(l,i,v,x){const{s:w,face:m,width:z,sill:M,head:y}=Ar[l],b=w-z/2,S=w+z/2,P=l===0?1.26:1.91;l===0?vc(n("stucco"),an,m,P,[[i,0],[v,0],[v,x],[w+Ns,x],[w+Ns,y],[S,y],[S,M],[b,M],[b,y],[w-Ns,y],[w-Ns,x],[i,x]]):vc(n("stucco"),an,m,P,[[i,0],[v,0],[v,x],[i,x]],[[[b,M],[S,M],[S,y],[b,y]]]),c("timberDark",b,S,m+.12,m+.18,M,y),l&&c("painted",i,v,m-.05,m,0,.81)}u(0,11.52,15.42,2.49),u(1,15.42,19.72,6.26),u(2,19.72,25.65,6.26),c("stucco",11.52,11.72,1.26,3.28,0,2.49);const r=new Yt(new Eo(.48,1.05,js.soil,20),e.soilMound);r.name="W1-Musa-bed",r.position.set(js.x,js.soil/2,js.z),r.receiveShadow=!0,t.add(r),Z3(t,c,n,Ar),t.userData.dispose=()=>{t.removeFromParent(),t.traverse(l=>{var i;l instanceof Yt&&(l.geometry.dispose(),(l.name.startsWith("banana-")||l.name==="W1-sign")&&((i=l.material.map)==null||i.dispose(),l.material.dispose()))})};for(const[l,i]of s)h("W1-"+l,i,e[l]);return t}const Ks=.051;function J3(e){const o=new vo;o.name="Eva-steps",o.position.set(Ro.ox,0,Ro.oz),o.rotation.y=Math.atan2(-Ro.az,Ro.ax);const t=new jt,s=new jt,[n,a]=ce.across;ce.risers.forEach((f,d)=>{const p=ce.risers[d+1]??ce.end,g=.5*(d+1)/ce.risers.length,u=g-Ks;t.box(f,0,n,p,u,a),s.box(f,u,n,f+Ks,g,a),s.quad([f+Ks,u,n],[f+Ks,g,n],[p,g,n],[p,u,n]),s.quad([p,u,a],[p,g,a],[f+Ks,g,a],[f+Ks,u,a]),s.quad([p,u,n],[p,g,n],[p,g,a],[p,u,a])});function c(f,d,p){const g=(i,v)=>t.vertex([i,v,f],[0,0,p],i,v),u=g(0,0),r=g(d,0),l=g(d,.5*d/ce.end);t.tri(u,p>0?r:l,p>0?l:r)}c(-.64,ce.end,-1),c(n,ce.risers[0],1);for(const[f,d]of[[-1.05,-.64],[a,1.05]])t.quad([ce.end,0,f],[ce.end,0,d],[ce.end,.5,d],[ce.end,.5,f]);const h=Et({key:"eva-stone",surface:`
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
}`});for(const f of[new Yt(t.build(),e.painted),new Yt(s.build(),h)])f.name=f.material===h?"Eva-stone":"Eva-risers",f.castShadow=f.receiveShadow=!0,o.add(f);return o}const ma=ac.regions.filter(e=>e.kind==="lawn").map(e=>e.ring),Q3="elena-south-lawn-west-wall",Js=(e,o)=>Jt(e,[o[0]-e[0],o[1]-e[1]]),J1=(e,o)=>Math.hypot(o[0]-e[0],o[1]-e[1]);function Ds(e){return(o,t,s,n,a,c,h)=>{const[f,d]=c0(e,(t+s)/2,(n+a)/2);o.obox(f,d,e.ax,e.az,Math.abs(s-t),Math.abs(a-n),c,h)}}function Ka(e,o,t,s){for(let n=1;n<o.length;n++){const a=o[n-1],c=o[n];Ds(Js(a,c))(e,-.012,J1(a,c)+.012,-t/2,t/2,0,s)}}function Ja(e,o,t,s,n=!1,a=!1,c){const h=t/2,f=Math.min(.02,h*.68),d=o.map(([r,l])=>new Re(r,l)),p=[],g=(r,l,i=0)=>{const v=[];c!==void 0&&(i=Math.max(i,c-s));const x=(w,m,z,M)=>v.push(e.vertex([r.x-l.y*w,m>0?m+i:0,r.y+l.x*w],[-l.y*z,M,l.x*z],w,m));x(-h,0,-1,0);for(const w of[-1,1])for(let m=0;m<=5;m++){const z=(w<0?m:5-m)*Math.PI/10;x(w*(h-f+f*Math.cos(z)),s-f+f*Math.sin(z),w*Math.cos(z),Math.sin(z))}x(h,0,1,0),p.push(v)},u=d.length;d.forEach((r,l)=>{const i=r.clone().sub(d[(l+u-1)%u]).normalize(),v=d[(l+1)%u].clone().sub(r).normalize();if(!n&&(l===0||l===u-1)){if(g(r,l===0?v:i,a&&l===0?Qt:0),a&&l===0){const M=Pt(Ht,r.x,r.y)[0],y=v.x*Ht.ax+v.y*Ht.az;g(r.clone().addScaledVector(v,(ao-M)/y),v,Qt)}return}const x=Math.atan2(i.cross(v),i.dot(v));if(Math.abs(x)<.001){g(r,v);return}const w=h+.006,m=r.clone().addScaledVector(i,-w*Math.tan(Math.abs(x)/2)),z=m.clone().addScaledVector(new Re(-i.y,i.x),Math.sign(x)*w);for(let M=0;M<=10;M++){const y=x*M/10,b=m.clone().rotateAround(z,y),S=a&&l===1?Qt*Pt(Ht,b.x,b.y)[0]/ao:0;g(b,new Re(Math.cos(i.angle()+y),Math.sin(i.angle()+y)),S)}}),n&&p.push(p[0]);for(let r=1;r<p.length;r++){const l=p[r-1],i=p[r];for(let v=1;v<l.length;v++)e.tri(l[v-1],l[v],i[v]),e.tri(l[v-1],i[v],i[v-1])}if(!n)for(const r of[p[0].slice().reverse(),p[p.length-1]]){const l=r.map(x=>e.pos.slice(x*3,x*3+3)),i=new a0().subVectors(new a0(...l[1]),new a0(...l[0])).cross(new a0().subVectors(new a0(...l[l.length-1]),new a0(...l[0]))).normalize(),v=l.map(x=>e.vertex(x,[i.x,i.y,i.z],0,x[1]));for(let x=2;x<v.length;x++)e.tri(v[0],v[x-1],v[x])}}function th(e){const{s:o,o:t}=Ls.lamp,s=(a,c)=>c0(Fe,o+a,t+c),n=(a,c,h=16,f=[0,0])=>{const d=c.map(([g,u])=>Array.from({length:h},(r,l)=>{const i=.081+(g-2.802)*.045/.333,v=(l+.5)*2*Math.PI/h,x=h===4?Math.SQRT2:1,[w,m]=s(u*x*Math.cos(v)+f[0]*i,u*x*Math.sin(v)+f[1]*i);return[w,g,m]})),p=(g,u)=>a.horizontal(d[g].map(([r,,l])=>[r,l]),c[g][0],u);p(0,!1);for(let g=1;g<d.length;g++)for(let u=0;u<h;u++){const r=(u+1)%h;a.quad(d[g-1][u],d[g][u],d[g][r],d[g-1][r])}p(d.length-1,!0)};n(e.ironG,[[.09,.081],[.149,.081],[.158,.074],[.165,.069],[.234,.064],[.25,.072],[.267,.072],[.282,.054],[.421,.047],[.435,.053],[.457,.053],[.473,.037],[2.58,.033],[2.59,.039],[2.61,.039],[2.618,.032],[2.67,.034],[2.69,.055],[2.715,.058],[2.727,.047],[2.741,.05],[2.768,.086]]),n(e.ironB,[[2.765,.072],[2.777,.098],[2.796,.098],[2.803,.089]],4),n(e.glass,[[2.802,.081],[3.135,.126]],4);for(const a of[-1,1])for(const c of[-1,1])n(e.ironB,[[2.797,.008],[3.14,.009]],4,[a,c]);n(e.ironB,[[3.134,.144],[3.147,.15],[3.159,.15],[3.17,.136],[3.183,.117],[3.26,.035],[3.272,.027]],4),n(e.ironB,[[3.269,.025],[3.286,.025],[3.293,.013],[3.305,.021],[3.323,.016],[3.345,.003]],12)}function eh(e,o,t,s,n){const a=new jt;for(const w0 of ma)a.horizontal(w0,.098);const c=new Yt(a.build(),o.lawn);c.name="elena-junction-lawns",c.receiveShadow=!0,t.add(c);const h=new jt;for(const w0 of ac.borders){const nt=w0.id==="cervantes-elena-lawn-1-curb",lt=nt?[ma[0][3],...w0.points]:w0.points;Ja(h,lt,.106,.145,!1,nt)}const f=ac.regions.find(w0=>w0.id==="cervantes-lawn-door-path");e.terra.horizontal(f.ring,.006);for(const w0 of mn.planters)Ja(h,w0.ring,w0.wall,w0.height,!0);const d=Jt(_e.origin,_e.along),p=_e.steps[0],[g,u]=Pt(Ht,...c0(d,p.width/2+.07,p.back)),r=.235,l=(_e.bed.height-r)*ao/Qt;Ja(h,[[5.02,.85],[l,.85],[g,.85],[g,u]].map(([w0,nt])=>c0(Ht,w0,nt)),.14,r,!1,!0,_e.bed.height);const v=new Yt(h.build(),o.lawnLime);v.name="elena-lawn-lime",v.receiveShadow=v.castShadow=!0,t.add(v);const x=(w0,nt,lt,E0,b0)=>{const ht=Ds(w0),Y0=nt-lt/2,W0=nt+lt/2,K0=Math.sign(b0);for(let j0=0;j0<10;j0++){const U=Y0+lt*j0/10;ht(e.timberDark,U,U+lt/10-.004,b0,b0+K0*.033,.07,E0)}for(const j0 of[Y0-.09,W0])ht(e.painted,j0,j0+.09,b0,b0+K0*.085,0,E0+.12);ht(e.painted,Y0-.1,W0+.1,b0,b0+K0*.12,E0,E0+.12),ht(e.terra,Y0-.04,W0+.04,b0,b0+K0*.2,0,.1),ht(e.ironB,W0-.17,W0-.08,b0+K0*.03,b0+K0*.094,1,1.046)};for(const w0 of ta.walls.filter(nt=>nt.id.startsWith("elena-south-")))for(let nt=1;nt<w0.points.length;nt++){const lt=w0.points[nt-1],E0=w0.points[nt],b0=Js(lt,E0),ht=J1(lt,E0),Y0=w0.thickness/2,W0=Ds(b0),K0=w0.id==="elena-south-mouth-patio-wall"&&nt===1,j0=K0?.765:0,U=K0?.142:0;if(K0&&W0(e.painted,0,ht,-Y0,Y0,0,U),W0(e.painted,j0,ht,-Y0,Y0,U,w0.height),W0(e.painted,j0-.025,ht+.025,-Y0-.03,Y0+.03,w0.height,w0.height+.065),K0){const Y=Y0+.03;e.painted.horizontal([c0(b0,j0-.025,-Y),c0(b0,ht+.025,-Y),c0(b0,ht+.025,Y),c0(b0,j0-.025,Y)],w0.height,!1)}for(const Y of w0.doors){const[K]=Pt(b0,Y.at[0],Y.at[1]);K>0&&K<ht&&x(b0,K,Y.width,Y.height,-Y0)}for(const Y of Ls.climbers.filter(K=>K.wall===w0.id&&K.segment===nt-1)){const K=Y.side==="west"?1:-1;n.push({p:c0(b0,Y.from,K*Y0),q:c0(b0,Y.to,K*Y0),n:[K*b0.cx,K*b0.cz],top:Y.height+.24,base:Y.height*.46})}if(w0.id===Q3&&nt===1){const Y=Ls.sign;[...Y.plaques].reverse().forEach((K,Q)=>{const[p0,Z]=c0(b0,Y.from+Y.plaqueWidth/2+Q*(Y.plaqueWidth+Y.gap),-Y0);s.push({x:p0,z:Z,y:Y.y,nx:-b0.cx,nz:-b0.cz,text:K,w:Y.plaqueWidth,h:Y.plaqueHeight,darkTiles:!0})})}}for(const w0 of Ls.facade){const nt=Ds(Js(w0.face[0],w0.face[1]));for(const lt of w0.boxes)nt(e.painted,lt.along[0],lt.along[1],-lt.out[1],-lt.out[0],lt.y[0],lt.y[1])}const w=mn.planters.find(w0=>w0.id==="elena-south-east-bed-mouth");e.coir.horizontal(w.ring,.108),th(e);const{wall:m,pergola:z,steps:M}=fs,[y,b]=m.points,S=Js(y,b);Ka(e.painted,m.points,m.thickness,m.height),Ka(e.painted,m.points,m.thickness+.05,.14),x(S,m.door.along,m.door.width,m.door.height,m.thickness/2);const[P,A]=z.points,G=Js(P,A),q=J1(P,A),I=Ds(G),T=z.depth/2,E=z.width/2;for(const w0 of[0,q])I(e.ironG,w0-E/2,w0+E/2,-.05,.05,0,z.height),I(e.ironG,w0-E,w0+E,-.08,.08,0,.18),I(e.painted,w0-E,w0+E,-T,T,z.height-.1,z.height+.04);const R=new Ws;R.moveTo(-.1,0),R.quadraticCurveTo(q/2,.36,q+.1,0),R.lineTo(q+.1,.13),R.quadraticCurveTo(q/2,.49,-.1,.13),R.closePath();const W=new Qs(R,{depth:.094,bevelEnabled:!1,curveSegments:24});W.rotateY(-Math.atan2(G.az,G.ax));for(const w0 of[-T,0,T-.094]){const nt=new Yt(W,o.painted),[lt,E0]=c0(G,0,w0);nt.position.set(lt,z.height,E0),nt.castShadow=nt.receiveShadow=!0,t.add(nt)}for(let w0=0;w0<=12;w0++){const nt=w0/12,lt=z.height+.105+.18*(1-(2*nt-1)**2);I(e.timberDark,nt*q-.022,nt*q+.022,-T-.06,T+.06,lt,lt+.05)}const D=Dn.planter,_=bc;Ka(e.painted,[..._,_[0]],D.wall,D.height),e.coir.horizontal(_,D.height-.025);const L=Ds(D1);L(e.painted,0,M.risers[0],-.41,.41,-.04,.005),M.risers.forEach((w0,nt)=>{const lt=M.risers[nt+1]??M.end,E0=ys*(nt+1)/M.count;L(e.painted,w0,lt,-.41,.41,0,E0),L(e.terra,w0+.065,lt,-.39,.39,E0,E0+.004)});const C=Ds(Ro),N=ps.gatewayAlong,H=ps.opening/2,V=.51+ps.height;for(const w0 of[-1,1]){C(e.painted,N-.15,N+.15,w0*H,w0*(H+ps.pierWidth),0,V);for(let nt=0;nt<=9;nt++){const lt=N-.95+nt*.09;C(e.ironG,lt-.01,lt+.01,w0*.816,w0*.842,.54,V-.08)}for(const nt of[.54,.73,1.52,V-.3,V-.1])C(e.ironG,N-.97,N-.12,w0*.807,w0*.85,nt,nt+.03)}C(e.painted,N-.15,N+.15,-H-ps.pierWidth,H+ps.pierWidth,V,V+ps.headHeight),C(e.painted,N-.2,N+.2,-H-.33,H+.33,V+ps.headHeight,V+ps.headHeight+.07);const B=Dn.gateway,[O,J]=B.points,h0=Js(O,J),x0=Ds(h0),m0=Js(Dn.lane.from,Dn.lane.to),G0=-Pt(m0,...O)[1]/(h0.ax*m0.cx+h0.az*m0.cz),[F0,B0]=B.opening.map(w0=>G0+w0),rt=B.pier;x0(e.painted,0,F0,-.125,.125,0,B.height),x0(e.painted,B0,J1(O,J),-.125,.125,0,B.height);for(const w0 of[F0-rt.width,B0])x0(e.painted,w0,w0+rt.width,-.37/2,rt.depth/2,0,rt.height);x0(e.painted,F0,B0,-.125,.125,B.height,rt.height),x0(e.painted,F0-.46,B0+.46,-.23,.23,rt.height,rt.height+.1);for(let w0=0;w0<14;w0++)x0(e.ironB,B0-.042,B0,.11+w0*.106,.126+w0*.106,.05,1.95);for(const w0 of[.05,.88,1.92])x0(e.ironB,B0-.046,B0,.11,1.51,w0,w0+.04)}const bc=[...Dn.planter.ring,...fs.cap.ring.slice(1,-1).reverse()];function oh(e){const o=Ct+.3,t=Ct+P1+.12,s=gn/2+.04;for(const{side:n,bays:a}of Xn){const c=(h,f,d,p,g,u,r)=>{const[l,i]=c0(St,(f+d)/2,n*(p+g)/2);h.obox(l,i,St.ax,St.az,d-f,g-p,u,r),u>0&&h.horizontal(ye(St,f,d,n*p,n*g),u,!1)};for(const h of a)c(e.stucco,h-s-.005,h+s+.005,o-.005,t+.005,zs-.005,5.8),c(e.stucco,h-s-.005,h+s+.005,t-.06,t+.005,0,zs);c(e.stucco,.003,1.02,o-.005,Ct+1.005,zs-.005,5.76),c(e.painted,-.32,.035,Ct-.115,o+.018,0,.74),c(e.painted,-.33,.048,Ct-.126,o+.028,.74,.776)}}const Ir=["reference/photos/02-pool-from-upper-floor-2020-12.png"],Qa=["IMG_2193.jpg","IMG_2194.jpg","IMG_2195.jpg"],sh=[{id:"middle-pool-south-west-fronts",from:[-124.08,106.29],to:[-112.53,99.32],openings:[{u:2.55,width:1.8,y:.06,top:2.3,kind:"shutters"},{u:2.58,width:.9,y:3.95,top:5.35,kind:"shutters"},{u:6.88,width:1.88,y:.06,top:2.33,kind:"door",hood:!0},{u:6.95,width:.94,y:3.85,top:5.25,kind:"window"},{u:10.4,width:.92,y:.06,top:2.25,kind:"shutters"},{u:12.25,width:.92,y:.06,top:2.25,kind:"shutters"},{u:10.7,width:.95,y:3.02,top:5.2,kind:"shutters"},{u:12.05,width:.95,y:3.02,top:5.2,kind:"shutters"}],lamps:[[5.4,1.85],[8.35,1.85]],bay:{from:1.2,to:4.05,top:3.9},balcony:{from:8.85,to:13.4,floor:3,depth:1.38},confidence:"photographed",evidence:Ir},{id:"middle-pool-south-east-front",from:[-112.53,99.32],to:[-105.42,95.06],openings:[{u:2.7,width:1.15,y:.06,top:2.3,kind:"shutters"},{u:2.2,width:1,y:3.8,top:5.15,kind:"shutters"},{u:6.2,width:1.15,y:.06,top:2.3,kind:"shutters"},{u:6.2,width:1,y:3.8,top:5.15,kind:"shutters"}],lamps:[],confidence:"estimated",evidence:Ir},{id:"middle-pool-east-front-gate-bay",from:[-113.25,84.44],to:[-112.56,85.77],openings:[{u:.72,width:.95,y:.06,top:2.2,kind:"door"}],lamps:[],confidence:"estimated",evidence:Qa},{id:"middle-pool-east-front-first-bay",from:[-112.91,86],to:[-111.69,87.91],openings:[{u:1.13,width:1.6,y:.06,top:2.35,kind:"shutters"},{u:1.13,width:1,y:3.2,top:5.1,kind:"shutters",rail:!0}],lamps:[[.14,1.85],[2.13,1.85]],confidence:"estimated",evidence:Qa},{id:"middle-pool-east-front-second-bay",from:[-111.1,89.06],to:[-109.83,91.09],openings:[{u:1.2,width:1.6,y:.06,top:2.35,kind:"shutters"},{u:1.2,width:1,y:3.2,top:5.1,kind:"shutters",rail:!0}],lamps:[[.16,1.85],[2.24,1.85]],confidence:"inferred",evidence:Qa}],nh=[[-116.64,101.87],[-117.36,100.62],[-113.19,98.2],[-112.53,99.32]];function ah(e,o){const t=(s,[n,a])=>{const c=s.to[0]-s.from[0],h=s.to[1]-s.from[1],f=Math.hypot(c,h),d=((n-s.from[0])*c+(a-s.from[1])*h)/f;return d>-.05&&d<f+.05&&Math.abs((n-s.from[0])*h-(a-s.from[1])*c)/f<.12};return sh.find(s=>t(s,e)&&t(s,o))}function ch(e,o,t,s){const n=Math.hypot(t.to[0]-t.from[0],t.to[1]-t.from[1]),a=[(t.to[0]-t.from[0])/n,(t.to[1]-t.from[1])/n],c=a[0]*o.d[0]+a[1]*o.d[1]>0,h=(t.from[0]-o.p[0])*o.d[0]+(t.from[1]-o.p[1])*o.d[1],f=l=>h+(c?l:-l),d=(l,i,v)=>[o.p[0]+o.d[0]*l+o.n[0]*i,v,o.p[1]+o.d[1]*l+o.n[1]*i],p=(l,i,v,x,w,m,z)=>{const[M,,y]=d((i+v)/2,(x+w)/2,0);l.obox(M,y,o.d[0],o.d[1],Math.abs(v-i),Math.abs(w-x),m,z)},g=(l,i,v,x=[])=>{const w=l.vertexCount,m=[i,...x].flat(),z=[o.n[0],0,o.n[1]];for(const[y,b]of m)l.vertex(d(y,v,b),z,y,b);const M=y=>y.map(([b,S])=>new Re(b,S));for(const[y,b,S]of Kn.triangulateShape(M(i),x.map(M))){const[P,A,G]=[m[y],m[b],m[S]];(A[0]-P[0])*(G[1]-P[1])-(A[1]-P[1])*(G[0]-P[0])>0?l.tri(w+y,w+S,w+b):l.tri(w+y,w+b,w+S)}},u=l=>Math.min(.24,l*.16),r=(l,i=0)=>{const v=f(l.u),x=l.width/2+i,w=u(l.width),m=[[v-x,l.y],[v+x,l.y]];for(let z=0;z<=14;z++){const M=1-z/7;m.push([v+M*x,l.top+i-w*M*M])}return m};g(e.stucco,[[0,-.02],[o.len,-.02],[o.len,o.H],[0,o.H]],0,t.openings.map(l=>r(l)));for(const l of t.openings){const i=r(l),v=f(l.u),x=l.width/2,w=u(l.width);i.forEach(([M,y],b)=>{const[S,P]=i[(b+1)%i.length],A=[d(M,0,y),d(S,0,P),d(S,-.17,P),d(M,-.17,y)];e.painted.quad(A[0],A[1],A[2],A[3]),e.painted.quad(A[3],A[2],A[1],A[0])}),g(l.kind==="window"?e.glass:e.timberDark,i,-.17+.01);const m=M=>l.top-w*((M-v)/x)**2,z=-.17+.02;if(l.kind==="window"){p(e.timberDark,v-.03,v+.03,z,z+.03,l.y,l.top-.01);for(const M of[.28,.54,.8])p(e.timberDark,v-x,v+x,z,z+.025,l.y+(l.top-l.y)*M,l.y+(l.top-l.y)*M+.03);for(const M of[-1,1])p(e.timberDark,v+M*(x+.02)-.02,v+M*(x+.02)+.02,0,.42,l.y+.02,l.top-w),p(e.timberDark,v+M*(x-.03)-.03,v+M*(x-.03)+.03,z,z+.04,l.y,l.top-w);p(e.timberDark,v-x-.05,v+x+.05,0,.09,l.y-.06,l.y)}else{const M=l.width>1.4?4:2,y=l.width/M;for(let b=0;b<M;b++){const S=v-x+b*y+.012,P=S+y-.024,A=Math.min(m(S),m(P))-.03;for(const[G,q]of[[S,S+.055],[P-.055,P]])p(e.timber,G,q,z,z+.04,l.y+.02,A);for(const G of[l.y+.02,l.y+(A-l.y)*.46,A-.08])p(e.timber,S,P,z,z+.038,G,G+.08);if(l.kind==="door")for(const[G,q]of[[.12,.44],[.55,.94]])p(e.timber,S+.1,P-.1,z,z+.03,l.y+(A-l.y)*G,l.y+(A-l.y)*q);else for(let G=l.y+.13;G<A-.09;G+=.058)p(e.timber,S+.05,P-.05,z+.004,z+.03,G,G+.036)}l.y<.3&&p(e.timberDark,v+.03,v+.06,z+.04,z+.08,1.02,1.12),l.y<.3?p(e.terra,v-x,v+x,-.17,.02,0,l.y+.005):p(e.painted,v-x-.08,v+x+.08,0,.09,l.y-.07,l.y)}if(l.hood){const y=x+.3,b=Array.from({length:17},(S,P)=>{const A=2*P/16-1;return[v+A*y,l.top+.36-w*1.1*A*A]});for(let S=0;S<16;S++)for(const[P,A,G]of[[.06,-.12,-.02],[.11,-.02,.05]]){const[q,I]=b[S],[T,E]=b[S+1],R=W=>{e.painted.quad(W[0],W[1],W[2],W[3]),e.painted.quad(W[3],W[2],W[1],W[0])};R([d(q,P,I+A),d(T,P,E+A),d(T,P,E+G),d(q,P,I+G)]),R([d(q,0,I+G),d(T,0,E+G),d(T,P,E+G),d(q,P,I+G)]),R([d(q,0,I+A),d(T,0,E+A),d(T,P,E+A),d(q,P,I+A)])}}if(l.rail){const M=l.y,y=x+.12;p(e.painted,v-y,v+y,0,.24,M-.09,M),p(e.ironB,v-y,v+y,.2,.23,M+.93,M+.96);for(let b=v-y;b<=v+y+.01;b+=.115)p(e.ironB,b-.007,b+.007,.208,.222,M,M+.93);for(const b of[-1,1])p(e.ironB,v+b*y-.01,v+b*y+.01,0,.23,M+.93,M+.96)}}if(t.bay){const{from:l,to:i,top:v}=t.bay,[x,w]=[f(l),f(i)].sort((y,b)=>y-b),m=t.openings.find(y=>y.y<.3&&y.u>l&&y.u<i),z=[[x,0],[x,v],[w,v],[w,0]],M=r(m,.02).slice(2);g(e.stucco,[...z,[f(m.u)+m.width/2+.02,0],...M,[f(m.u)-m.width/2-.02,0]],.09);for(const y of[x,w])for(const b of[!1,!0]){const S=[d(y,0,0),d(y,.09,0),d(y,.09,v),d(y,0,v)];b&&S.reverse(),e.stucco.quad(S[0],S[1],S[2],S[3])}for(const[y,b,S]of[[.13,-.62,-.56],[.16,-.3,-.2],[.22,-.09,0]])p(e.painted,x-y+.09,w+y-.09,0,y,v+b,v+S)}if(t.balcony){const{from:l,to:i,floor:v,depth:x}=t.balcony,[w,m]=[f(l),f(i)].sort((I,T)=>I-T);p(e.timberDark,w,m,0,x,v-.1,v),p(e.painted,w-.04,m+.04,0,x+.05,v-.2,v-.1);const z=o.H-.42;for(const I of[w+.07,m-.07]){p(e.timberDark,I-.055,I+.055,x-.13,x-.02,v,z),_0(e.timberDark,new a0(...d(I,.01,v-.95)),new a0(...d(I,x*.62,v-.2)),.05),p(e.timberDark,I-.03,I+.03,0,x-.1,v+.88,v+.94);for(let T=.1;T<x-.15;T+=.125)p(e.timberDark,I-.016,I+.016,T,T+.032,v,v+.88)}p(e.timberDark,w,m,x-.11,x-.04,v+.88,v+.94);for(let I=w+.17;I<m-.12;I+=.125)p(e.timberDark,I-.016,I+.016,x-.09,x-.058,v,v+.88);p(e.timberDark,w,m,x-.14,x,z,z+.14);const M=x+.3,y=z+.16,b=o.H+.02,S=Math.hypot(M,b-y),P=m-w+.3,A=[d(w-.15,M,y),d(m+.15,M,y)],G=[d(m+.15,0,b),d(w-.15,0,b)];e.roof.quadUV(A[1],A[0],G[1],G[0],[P,0],[0,0],[0,S],[P,S]),e.roof.quadUV(A[0],A[1],G[0],G[1],[0,0],[P,0],[P,S],[0,S]);const q=I=>[I[0],I[1]-.05,I[2]];e.soffit.quad(q(A[0]),q(A[1]),q(G[0]),q(G[1])),e.soffit.quad(q(G[1]),q(G[0]),q(A[1]),q(A[0])),p(e.eaveClay,w-.15,m+.15,M-.05,M+.03,y-.07,y+.05)}for(const[l,i]of t.lamps){const v=f(l);p(e.painted,v-.07,v+.07,0,.03,i-.02,i+.34),p(e.lantern,v-.055,v+.055,.04,.15,i+.03,i+.27);for(const m of[-1,1])for(const z of[.035,.145])p(e.painted,v+m*.06-.01,v+m*.06+.01,z,z+.018,i,i+.3);p(e.painted,v-.085,v+.085,.02,.18,i+.29,i+.33),p(e.painted,v-.075,v+.075,.025,.17,i-.02,i+.02);const[x,,w]=d(v,.1,0);s.push({x,y:i+.15,z:w,hanging:!1})}}class Ao{constructor(o,t,s=!0){it(this,"mats",[]);it(this,"cols",[]);this.geo=o,this.mat=t,this.cast=s}add(o,t){this.mats.push(o.clone()),this.cols.push(t.clone())}build(o){if(!this.mats.length)return null;const t=new Tc(this.geo,this.mat,this.mats.length);for(let s=0;s<this.mats.length;s++)t.setMatrixAt(s,this.mats[s]),t.setColorAt(s,this.cols[s]);return t.instanceMatrix.needsUpdate=!0,t.instanceColor&&(t.instanceColor.needsUpdate=!0),t.castShadow=this.cast,t.receiveShadow=!0,t.name=o,t.computeBoundingSphere(),t}}function U1(e=.42){const o=[[0,0],[e*.45,.25],[e*.5,.5],[e*.32,.78],[0,1],[-e*.32,.78],[-e*.5,.5],[-e*.45,.25]],t=[],s=[],n=[];for(const[h,f]of o)t.push(h,f,-Math.abs(h)*.35),s.push(h/e+.5,f),n.push(0,0,1);const a=[];for(let h=1;h<o.length-1;h++)a.push(0,h,h+1);const c=new Bo;return c.setAttribute("position",new Me(t,3)),c.setAttribute("normal",new Me(n,3)),c.setAttribute("uv",new Me(s,2)),c.setIndex(a),c.computeVertexNormals(),c}function tc(e=.16,o=.5){const t=[[0,0],[e*.5,.12],[e*.48,.45],[e*.28,.78],[0,1],[-e*.28,.78],[-e*.48,.45],[-e*.5,.12]],s=[],n=[];for(const[h,f]of t)s.push(h,f,-Math.abs(h)*o-f*f*.12),n.push(h/e+.5,f);const a=[];for(let h=1;h<t.length-1;h++)a.push(0,h,h+1);const c=new Bo;return c.setAttribute("position",new Me(s,3)),c.setAttribute("uv",new Me(n,2)),c.setIndex(a),c.computeVertexNormals(),c}function ec(e=3){const o=[],t=[],s=[];for(let a=0;a<e;a++){const c=a/e*Math.PI*2,h=o.length/3,f=[[0,0,0]];for(let d=0;d<=6;d++){const p=(d/6-.5)*1.6,g=1-Math.abs(p)*.3,u=c+p*.55;f.push([Math.cos(u)*g,Math.sin(u)*g,.25+Math.abs(p)*.1])}for(const d of f)o.push(d[0],d[2],d[1]),t.push(.5+d[0]*.5,.5+d[1]*.5);for(let d=1;d<f.length-1;d++)s.push(h,h+d,h+d+1)}const n=new Bo;return n.setAttribute("position",new Me(o,3)),n.setAttribute("uv",new Me(t,2)),n.setIndex(s),n.computeVertexNormals(),n}function rh(e=22,o=.75){const t=[],s=[],n=[],c=t.length/3;t.push(-.012,0,0,.012,0,0,.008,.55,0,-.008,.55,0),s.push(.45,0,.55,0,.55,.3,.45,.3),n.push(c,c+1,c+2,c,c+2,c+3);for(let f=0;f<e;f++){const d=(f/(e-1)-.5)*Math.PI*1.25,p=Math.sin(d),g=Math.cos(d),u=o*(.94+.06*Math.cos(8.4*f)),r=t.length/3,l=v=>-v*v*(.14+.04*Math.sin(4*f))*(.6+Math.abs(d)),i=4;for(let v=0;v<=i;v++){const x=v/i,w=x*u,m=[.003,.021,.018,.014,.004][v],z=p*w,M=.55+g*w,y=l(x)+Math.abs(p)*.05*x;t.push(z-g*m,M+p*m,y,z,M,y+m*.52,z+g*m,M-p*m,y-m*.15),s.push(0,x,.5,x,1,x)}for(let v=0;v<i;v++)for(let x=0;x<2;x++){const w=r+v*3+x;n.push(w,w+1,w+4,w,w+4,w+3)}}const h=new Bo;return h.setAttribute("position",new Me(t,3)),h.setAttribute("uv",new Me(s,2)),h.setIndex(n),h.computeVertexNormals(),h}function ih(e=2.6,o=34){const t=[],s=[],n=[],a=d=>new a0(0,e*(.42*Math.sin(d*Math.PI*.62)-.3*d*d),-d*e),c=d=>a(Math.min(1,d+.01)).sub(a(Math.max(0,d-.01))).normalize();{const p=t.length/3;for(let g=0;g<=14;g++){const u=g/14,r=a(u),l=.035*(1-u*.8);t.push(r.x-l,r.y+.01,r.z,r.x+l,r.y+.01,r.z),s.push(.45,u,.55,u)}for(let g=0;g<14;g++){const u=p+g*2;n.push(u,u+1,u+3,u,u+3,u+2)}}const h=new a0(0,1,0);for(let d=0;d<o;d++){const p=.1+d/o*.88,g=a(p),u=c(p);for(const r of[-1,1]){const l=(.7*Math.sin(Math.min(1,p*1.05+.08)*Math.PI)+.14)*(.9+.2*((d*7+(r>0?3:0))%5)/5),i=new a0(r*.78,.3-p*.35,0).addScaledVector(u,.5).normalize(),v=t.length/3,x=3;for(let w=0;w<=x;w++){const m=w/x,z=g.clone().addScaledVector(i,l*m).addScaledVector(h,-.22*l*m*m),M=.042*(1-m*.75);t.push(z.x-u.x*M,z.y-u.y*M,z.z-u.z*M,z.x+u.x*M,z.y+u.y*M+.004,z.z+u.z*M),s.push(0,m,1,m)}for(let w=0;w<x;w++){const m=v+w*2;n.push(m,m+1,m+3,m,m+3,m+2)}}}const f=new Bo;return f.setAttribute("position",new Me(t,3)),f.setAttribute("uv",new Me(s,2)),f.setIndex(n),f.computeVertexNormals(),f}function lh(){const e=[],o=[],t=[],s=c=>new a0(.03*Math.sin(c*5),.1*c-.3*c*c,-.5*c),n=new a0(0,1,0);for(let c=0;c<6;c++){const h=c===5?.12:c%2?1:-1,f=s(.12+c*.176),d=new a0(h*.85,.12,c===5?-1:-.55).normalize(),p=.3-.012*c,g=new a0().crossVectors(d,n).normalize();for(let u=0;u<6;u++){const r=(u+1)/6,l=f.clone().addScaledVector(d,p*r).addScaledVector(n,-.17*r*r),i=.098*(1-.45*Math.abs(r-.45));for(const v of[-1,1]){const x=g.clone().multiplyScalar(v).addScaledVector(d,.35).addScaledVector(n,-.22).normalize(),w=d.clone().multiplyScalar(i*.24),m=e.length/3,z=l.clone().addScaledVector(x,i*.5),M=l.clone().addScaledVector(x,i);for(const y of[l,z.clone().add(w),M,z.clone().sub(w)])e.push(y.x,y.y,y.z);o.push(.5,0,1,.5,.5,1,0,.5),t.push(m,m+1,m+2,m,m+2,m+3)}}}const a=new Bo;return a.setAttribute("position",new Me(e,3)),a.setAttribute("uv",new Me(o,2)),a.setIndex(t),a.computeVertexNormals(),a}const on=new Ye,Cn=new Bs,Ln=new d2,b1=new a0,sn=new a0;function _t(e,o,t,s,n,a,c,h,f){Ln.set(n,a,c,"YXZ"),Cn.setFromEuler(Ln),b1.set(o,t,s),sn.set(h,h,h),on.compose(b1,Cn,sn),e.add(on,f)}function $t(e,o=0){return o===1?new Gt(k(e,.04,.075),k(e,.12,.2),k(e,.03,.055)):o===2?new Gt(k(e,.09,.15),k(e,.18,.27),k(e,.045,.08)):new Gt(k(e,.05,.11),k(e,.15,.27),k(e,.03,.065))}function ws(e){return new Gt(k(e,.55,.78),k(e,.015,.05),k(e,.2,.36))}function hh(e,o,t,s,n=[]){const a=new vo;a.name="foliage";const c=gt(20261212),h=new Ao(U1(),e.leaves),f=new Ao(U1(.55),e.leaves),d=new Ao(U1(.7),e.leaves),p=new Ao(ec(3),e.bracts),g=new Ao(ec(5),e.bracts,!1),u=new Ao(rh(),e.fronds),r=new Ao(ih(),e.fronds),l=new Ao(tc(.16),e.fronds),i=new Ao(lh(),e.leaves),v=new Ao(tc(.05,.2),e.leaves,!1),x=[],w=[],m=new Ao(ec(3),e.bracts,!1),z=new Ao(U1(.5),e.bark,!1),M=new Ao(tc(.035,.15),e.leaves,!0),y=gt(4242),b=new jt,S=[],P=[],A=[],G=[],q=[],I=[],T=Math.max(.3,t),E=(j,F,X,e0,$,n0,s0,r0,I0=S)=>{const f0=Math.hypot(e0-j,$-F,n0-X),D0=new Eo(r0,s0,f0,7,1,!0);D0.translate(0,f0/2,0);const Z0=new a0(e0-j,$-F,n0-X).normalize();D0.applyQuaternion(new Bs().setFromUnitVectors(new a0(0,1,0),Z0)),D0.translate(j,F,X),I0.push(D0)},R=(j,F)=>.055*Math.sin(18*j.x+13*j.y+22*j.z+F),W=(j,F,X,e0,$)=>{const n0=new Oo(e0,e0>.3?2:1),s0=n0.getAttribute("position");for(let r0=0;r0<s0.count;r0++){const I0=new a0().fromBufferAttribute(s0,r0),f0=1+R(I0,j);s0.setXYZ(r0,I0.x*f0,I0.y*f0*$,I0.z*f0)}n0.translate(j,F,X),x.push(n0)},D=(j,F,X,e0,$,n0,s0=h,r0=.09,I0,f0=c)=>{W(j,F,X,e0*.94,.85);const D0=Math.round($*T);for(let Z0=0;Z0<D0;Z0++){const V0=f0()*2-1,z0=f0()*Math.PI*2,u0=e0*(.79+.14*Math.cbrt(f0())),P0=Math.sqrt(1-V0*V0)*Math.cos(z0),q0=Math.sqrt(1-V0*V0)*Math.sin(z0),T0=j+P0*u0,A0=F+V0*u0*.85,R0=X+q0*u0;if(!(A0<.02))if(I0&&f0()<I0.frac)_t(I0.sc,T0,A0,R0,f0()*6,f0()*6,f0()*6,I0.size*k(f0,.7,1.3),I0.col());else{const O0=Math.atan2(P0,q0);_t(s0,T0,A0,R0,Math.acos(Math.max(-1,Math.min(1,V0)))+k(f0,-.5,.5),O0+k(f0,-.6,.6),k(f0,-.6,.6),r0*k(f0,.75,1.25),$t(f0,n0))}}};for(const j of n){const F=j.hall?Xo([h.mats,h.cols,x]):void 0;D(j.x,j.y,j.z,j.r,Math.round(j.n*1.6),1,h,.092,j.flower==="red"?{col:()=>new Gt(.72,k(c,.01,.05),.03),frac:.14,sc:g,size:.032}:void 0),F==null||F()}const _=gt(2520),L=(j,F,X,e0,$,n0,s0,r0)=>{const I0=yt+(e0+X)/2,[f0,D0]=c0(St,j,F),Z0=yt+X+.04;E(f0,yt+(j===8.25?.43:.28),D0,f0,Z0,D0,.029,.019);for(const T0 of[-1,1]){const[A0,R0]=c0(St,j+$*T0*.45,F+n0*T0*.4);E(f0,Z0,D0,A0,I0,R0,.017,.007)}const V0=new Oo(1,4),z0=V0.getAttribute("position"),u0=T0=>Math.sign(T0)*Math.pow(Math.abs(T0),j===8.25?.72:.51);for(let T0=0;T0<z0.count;T0++){const A0=z0.getX(T0),R0=z0.getY(T0),O0=z0.getZ(T0),mt=Math.sin(A0*7+R0*6+O0*5+j*F),J0=j===8.25?1+.095*mt+.075*Math.cos(10*O0-5*A0+F)+.08*R0:1+.047*mt,[ft,U0]=c0(St,j+u0(A0)*$*J0,F+s0*R0+u0(O0)*n0*J0*(.94+.1*R0));z0.setXYZ(T0,ft,I0+(u0(R0)*J0+s0*O0*2)*(e0-X)/2,U0)}V0.computeVertexNormals(),x.push(V0);const P0=new a0,q0=new a0;for(let T0=0;T0<r0*T;T0++){const A0=Math.floor(_()*z0.count/3)*3;P0.fromBufferAttribute(z0,A0).lerp(q0.fromBufferAttribute(z0,A0+1),_()),P0.lerp(q0.fromBufferAttribute(z0,A0+2),_()**2);const R0=Math.atan2(P0.x-f0,P0.z-D0)+k(_,-.85,.85),O0=Math.PI/2-(P0.y-I0)*1.8+k(_,-.7,.7),mt=ee.smoothstep((P0.y-I0)/(e0-X),.11,.46),J0=$t(_,1).multiplyScalar(k(_,.55,1.22)+(P0.y-I0)*.45);j===8.25&&J0.multiplyScalar(.57+.23*mt),J0.multiply(new Gt(.71+1.85*mt,.77+1.21*mt,.78+.24*mt)),_t(h,P0.x,P0.y,P0.z,O0,R0,_()*6.28,k(_,.055,T0%9===0?.19:.12),J0)}};L(8.25,-1,.49,1.36,.41,.42,-.065,1450),L(8.25,1,.47,1.16,.42,.47,.087,1450),L(9.55,-.91,.34,1.22,.72,.31,-.02,1300),L(10.08,.92,.35,1.37,.73,.37,.02,1550),L(11.15,-.93,.35,1.36,.73,.3,.015,1300),L(11.55,.94,.35,1.48,.68,.36,-.03,1500);const C=gt(2202),[N,H]=c0(St,9.66,-.94),V=yt+1.99,[B,O]=c0(St,9.636,-.93);E(B,yt+.28,O,N,V,H,.055,.034);const J=new Hr(1,1,1,9),h0=J.getAttribute("position");for(let j=0;j<h0.count;j++){const F=Math.floor(j/2)/9;h0.setXYZ(j,h0.getX(j)*.043*(1-F**3),.26*F-1.06*F*F,.45*(1-(1-F)**2))}J.computeVertexNormals();const x0=new Ao(J,e.fronds),m0=gt(2519);for(let j=0;j<86;j++){const F=j%5===0,X=F?k(m0,-1.65,-1.16):k(m0,-.41,.18),e0=j*2.4,$=k(m0,-.42,.42),n0=F?k(m0,.39,.69):k(m0,.7,1.14),r0=-(St.cx*Math.sin(e0)+St.cz*Math.cos(e0))*(.45*Math.cos(X)-.8*Math.sin(X)),I0=(Ee.hw-.97)/Math.max(.01,r0);_t(x0,N,V,H,X,e0,$,Math.min(n0,I0),$t(m0,2).multiplyScalar(k(m0,.32,1.02)))}for(let j=0;j<290;j++)C();for(const j of[-1,1]){const[F,X]=c0(St,j<0?11.15:11.55,j*.94),e0=yt+2.44;E(F,yt+.25,X,F,e0,X,.046,.025);for(let $=0;$<8;$++){const n0=$===0,s0=k(C,10,12.8),r0=j*k(C,.23,1),I0=k(C,3.24,3.61),[f0,D0]=n0?c0(St,j<0?10.48:11.06,j<0?-.17:.09):c0(St,s0,r0),Z0=n0?j<0?3.5:3.38:I0;E(F,e0,X,f0,Z0,D0,.021,.006),D(f0,Z0,D0,k(C,.24,.43),240,2,h,.12,{col:()=>ws(C),frac:.027,sc:p,size:.054},C)}}const G0=gt(2521);for(const j of[-1,1]){const[F,X]=c0(St,j<0?11.15:11.55,j*.94),[e0,$]=c0(St,j<0?10.35:10.83,j*.17),n0=yt+2.75;E(F,yt+2.44,X,e0,n0,$,.018,.009);for(let s0=0;s0<7;s0++){const r0=.22+.13*s0,I0=[F+(e0-F)*r0,n0-.31*(1-r0),X+($-X)*r0],f0=j<0?10.5:11,[D0,Z0]=c0(St,f0+k(G0,-.32,.32),j*(.64-.79*r0+k(G0,-.14,.14))),V0=k(G0,2.82,3.13);E(...I0,D0,V0,Z0,.008,.002);for(let z0=0;z0<56*T;z0++){const u0=k(G0,.18,1);_t(h,I0[0]+u0*(D0-I0[0]),I0[1]+u0*(V0-I0[1]),I0[2]+u0*(Z0-I0[2]),k(G0,.3,2.95),z0*2.4,G0()*6.28,k(G0,.068,.145),$t(G0,2).multiplyScalar(k(G0,.7,1.65)))}}}for(const j of[-1,1]){const F=Oe.a0+(j<0?1.7:1.1),[X,e0]=c0(St,F,j*(Oe.path+.14)),$=yt+.49;E(X,yt,e0,X,$,e0,.032,.019);for(let n0=0;n0<5;n0++){const[s0,r0]=c0(St,F+k(C,-.35,.35),j*k(C,.5,1.02)),I0=$+k(C,.08,j<0?.86:.49);E(X,$,e0,s0,I0,r0,.014,.005),D(s0,I0,r0,k(C,.18,.32),118,2,h,.115,void 0,C)}}const F0=gt(3164),{from:B0,to:rt}=to.lane,w0=Jt(rt,[rt[0]-B0[0],rt[1]-B0[1]]),nt=[[1.98,1.53,.57,.45],[2.43,1.56,1.33,.53],[2.85,1.48,.6,.48],[3.47,1.57,1.26,.57],[4.05,1.47,.49,.47],[4.63,1.58,.71,.54],[5.21,1.49,.54,.49]],lt=[];for(const[j,[F,X,e0,$]]of nt.entries()){const[n0,s0]=c0(w0,-F,X),r0=e0+k(F0,-.04,.04);E(n0,0,s0,n0,r0,s0,.078,.055);const I0=j===1||j===3;if(I0){lt.push(new a0(n0,r0,s0));const f0=new f2(.055,7,-Math.PI/2);S.push(f0.rotateX(-Math.PI/2).translate(n0,r0,s0))}for(let f0=0;f0<19;f0++){const D0=(f0<6?.15:.66)+F0()*.61,Z0=$*k(F0,.64,1.04),V0=$t(F0,2);I0&&V0.multiplyScalar(f0<6?.71:.52),_t(u,n0,r0,s0,-D0,2.4*f0+j,.19*Math.sin(3*j+f0),Z0,V0)}}const E0=gt(28002967);for(const{x:j,y:F,z:X}of lt){const e0=E0()*Math.PI*2;for(let $=0;$<24;$++){const n0=$/23,s0=1.07+1.43*n0+k(E0,-.18,.18),r0=e0+2.4*$+k(E0,-.24,.24),I0=k(E0,-.5,.5),f0=k(E0,.33,.435),D0=$t(E0,2).multiplyScalar(k(E0,.37,.65));D0.r*=1+.37*n0,_t(u,j,F,X,-s0,r0,I0,f0,D0)}}for(const j of[-1,1])for(const F of[1.3,2.2,4.7,5.6,6.5,7.4]){const[X,e0]=c0(Ne,F,j*.97);for(const $ of[-.23,0,.23])for(let n0=0;n0<32;n0++)_t(l,X+$*Ne.ax,.313,e0+$*Ne.az,-k(F0,.18,1.35),2.4*n0,0,k(F0,.25,.49),$t(F0,2).multiplyScalar(n0%4?1:2.4))}const b0=Oc.trees[0],[ht,Y0]=b0.point,W0=Xo([h.mats,h.cols,x]);D(ht,1.65,Y0,.65,820,1,h,.08),W0(),q.push({x:ht,z:Y0,r:.14});const K0=(j=!1)=>Xo([...[h,f,d,p,g,u,r,l,v,m,z,M].flatMap(F=>[F.mats,F.cols]),...j?[]:[q,I],x,w,S,A,G,b.idx]),j0=Jt(_e.origin,_e.along),U=o.beds;let Y=!1,K=!1;for(let j=0;j<U.length;j++){const F=U[j];if(F.width<.3)continue;const[X,e0]=Pt(Fe,F.x,F.z),$=X>.7&&X<2.2&&e0<0&&e0>-1.55,[n0,s0]=Pt(St,F.x,F.z),r0=F.lane==="elena-north"&&Math.abs(n0+2.86)<.12&&Math.abs(s0)<2.42,[I0,f0]=Pt(j0,F.x,F.z),D0=F.lane==="cervantes"&&Math.abs(I0-.72)<.1&&Math.abs(f0+.6)<.1,Z0=F.lane==="cervantes"&&Math.abs(I0+1.08)<.1&&Math.abs(f0+.6)<.1,V0=Math.abs(e0+1.643)<.04,z0=F.lane==="cervantes"&&Math.abs(X-1.44)<.04&&(V0||Math.abs(e0+2.243)<.04),[u0,P0]=Pt(Ht,F.x,F.z),q0=F.lane==="cervantes"&&u0>-6.71&&u0<-4.59&&Math.abs(P0-1.397)<.01;q0&&(Y=!0);const T0=F.lane==="cervantes"&&u0>-7.31&&u0<-3.98&&Math.abs(P0+1.403)<.01;T0&&(K=!0);const A0=q0||T0?Xo([x,h.mats,h.cols,d.mats,d.cols,g.mats,g.cols,l.mats,l.cols]):z0?Xo([x,h.mats,h.cols,g.mats,g.cols]):D0||Z0?Xo([x,w,h.mats,h.cols,g.mats,g.cols]):r0?K0(!0):F.lane==="cervantes"&&($||rc(F.x,F.z))?K0():void 0,O0=F.lane==="cervantes"&&Math.abs(f0+.6)<.1&&I0>-1.8&&I0<-1.4?Xo([x,w,h.mats,h.cols,g.mats,g.cols]):void 0,mt=U[j-1];mt&&mt.lane===F.lane&&Math.hypot(mt.x-F.x,mt.z-F.z)<.9;const J0=Math.floor(F.s/6.5)+(F.nx>0?100:0),ft=gt(J0*7919+F.lane.length*31)(),U0=F.width;{const H0=Math.min(.42,U0*.55),ct=[new Gt(.85,.8,.72),new Gt(.75,.22,.42),new Gt(.45,.3,.75),new Gt(.9,.55,.08)][Math.floor(gt(J0*31+7)()*4)];U0>.8&&j%3===1&&D(F.x,.45,F.z,Math.min(.5,U0*.4),180,0,h,.08),D(F.x,.18,F.z,H0,150,0,h,.07,{col:()=>ct.clone().multiplyScalar(k(c,.8,1.1)),frac:.16,sc:g,size:.026})}{const H0=F.lane==="garden"?yt:0,ct=-F.nz,Mt=F.nx;if(j%2===0&&U0>.35){const Ft=new X1(1,12,6,0,Math.PI*2,0,Math.PI/2);Ft.scale(Math.min(.6,U0*.6),.2+.06*y(),.45),Ft.rotateY(Math.atan2(F.nx,F.nz)),Ft.translate(F.x,H0+.08,F.z),w.push(Ft);const Tt=gt(j*977+J0)();if(Tt<.5){const Ot=Math.min(.62,U0*.5)*k(y,.85,1.15);if(D(F.x,H0+.14+Ot*.75,F.z,Ot,560,0,h,.095,y()<.35?{col:()=>new Gt(.9,.86,.8),frac:.06,sc:g,size:.02}:void 0,y),F.lane==="elena-north"&&F.nx<0&&Math.abs(F.s-29.25)<.1){const Rt=gt(2461),Xt=new a0(0,1,0);for(let te=0;te<Math.round(560*Math.sqrt(T));te++){const Kt=k(Rt,-.63,1),ne=Rt()*Math.PI*2,le=Math.sqrt(1-Kt*Kt),ve=new a0(le*Math.cos(ne),Kt,le*Math.sin(ne)),he=ve.clone().multiplyScalar(.94*Ot);he.multiplyScalar(.94+R(he,F.x));const be=new a0(F.x+he.x,H0+.14+Ot*.75+.85*he.y,F.z+he.z);for(let eo=0;eo<4;eo++){const Po=ne+2.4*eo,rs=ve.clone().add(new a0(.71*Math.cos(Po),k(Rt,-.28,.68),.71*Math.sin(Po))).normalize();Cn.setFromUnitVectors(Xt,rs).multiply(new Bs().setFromAxisAngle(Xt,Rt()*Math.PI)),sn.setScalar(k(Rt,.082,.132)),f.add(on.compose(be,Cn,sn),$t(Rt,1).multiplyScalar(k(Rt,.72,1.62)))}}}}else if(Tt<.72){const Ot=Tt>.56,Rt=Math.round(120*T);for(let Xt=0;Xt<Rt;Xt++){const te=y()*Math.PI*2,Kt=Math.sqrt(y())*Math.min(.32,U0*.4),ne=F.x+Math.cos(te)*Kt,le=F.z+Math.sin(te)*Kt,ve=k(y,.5,.9)*(1-Kt*.8),he=new Gt(k(y,.12,.2),k(y,.2,.28),k(y,.12,.18));_t(M,ne,H0+.1,le,k(y,-.35,.35)+(Kt>.2?.2:0),y()*6.3,k(y,-.3,.3),ve,he),Ot&&y()<.45&&_t(g,ne+k(y,-.03,.03),H0+.1+ve*.95,le+k(y,-.03,.03),y()*6,y()*6,y()*6,.022,new Gt(k(y,.32,.42),k(y,.2,.26),k(y,.62,.78)))}}else{for(let Rt=0;Rt<16;Rt++){const Xt=Rt/16*Math.PI*2+y()*.3,te=Rt<5?k(y,.15,.4):k(y,.6,1.15),Kt=new Gt(k(y,.17,.22),k(y,.26,.32),k(y,.22,.27));_t(l,F.x,H0+.16,F.z,-te,Xt,0,k(y,.75,1),Kt)}q.push({x:F.x,z:F.z,r:.3})}}const Dt=Math.round(k(y,2,6)*T);for(let Ft=0;Ft<Dt;Ft++){const Tt=U0/2+.16+Math.pow(y(),2)*.4,Ot=k(y,-.35,.35),Rt=F.x-F.nx*Tt+ct*Ot,Xt=F.z-F.nz*Tt+Mt*Ot;y()<.7?_t(m,Rt,H0+.004,Xt,-Math.PI/2+k(y,-.2,.2),y()*6.3,0,k(y,.025,.04),ws(y)):_t(z,Rt,H0+.006,Xt,-Math.PI/2+k(y,-.25,.25),y()*6.3,0,k(y,.05,.08),new Gt(k(y,.45,.6),k(y,.3,.4),k(y,.12,.18)))}}if(ft<.2){const H0=.75+.35*gt(J0*13)(),ct=new es(.62,H0,Math.min(U0,.95)*.9);ct.lookAt(new a0(F.nx,0,F.nz)),ct.translate(F.x,H0/2,F.z),x.push(ct);const Mt=340;for(let Dt=0;Dt<Mt*T;Dt++){const Ft=c(),Tt=k(c,-.3,.3),Ot=Math.min(U0,.95)*.45,Rt=Ft<.35?k(c,-Ot,Ot):(Ft<.7?-1:1)*(Ot-.002),Xt=F.x-F.nz*Tt+F.nx*Rt,te=F.z+F.nx*Tt+F.nz*Rt,Kt=Ft<.35?H0-.002:k(c,.05,H0);_t(f,Xt,Kt,te,k(c,-1.5,1.5),c()*6.3,k(c,-1,1),.065*k(c,.8,1.2),$t(c,1))}}else if(ft<.62){if(j%2===0){const H0=Math.min(.55,U0*.55),ct=ft<.52;D(F.x,H0*.95,F.z,H0,160,0,h,.07,ct?{col:()=>new Gt(k(c,.3,.4),k(c,.45,.55),k(c,.75,.9)),frac:.22,sc:g,size:.018}:{col:()=>new Gt(.75,k(c,.02,.06),.04),frac:.08,sc:g,size:.025})}}else if(ft<.8){if(j%2===0){const H0=Math.round(16*T);for(let ct=0;ct<H0;ct++){const Mt=c()*Math.PI*2,Dt=k(c,.3,1.1);_t(d,F.x+k(c,-.2,.2),k(c,.05,.3),F.z+k(c,-.2,.2),-Dt,Mt,0,k(c,.22,.38),$t(c,0))}}}else if(ft<.88&&j%6===0&&U0>.6){for(let H0=0;H0<3;H0++){const ct=H0/3*Math.PI*2+c(),Mt=k(c,.38,.5);D(F.x+Math.cos(ct)*.22,Mt*.95+k(c,0,.25),F.z+Math.sin(ct)*.22,Mt,200,0,h,.075,{col:()=>new Gt(.9,.86,.78),frac:.05,sc:g,size:.02})}q.push({x:F.x,z:F.z,r:.35})}else D(F.x,.18,F.z,.3,90,0,h,.07);if(O0){O0();const H0=gt(25392463),ct=gt(24632539),Mt=(Kt,ne,le)=>{const[ve,he]=c0(j0,Kt,ne);return new a0(ve,le,he)},Dt=new es(2,2,2,12,9,6).toNonIndexed(),Ft=Dt.getAttribute("position"),Tt=new a0,Ot=new a0;for(let Kt=0;Kt<Ft.count;Kt++){Tt.fromBufferAttribute(Ft,Kt),Ot.copy(Tt).clampScalar(-.73,.73),Tt.sub(Ot).setLength(.27).add(Ot);const{x:ne,y:le,z:ve}=Tt,be=.356+(1.125-.071*ne+.029*Math.sin(6*ne+2*ve)+.015*Math.sin(13*ne-4*ve)-.356)*(.5+.5*le),eo=ee.smoothstep(be,.51,.67),Po=-.872+.153*ve+eo*(.061*ve-.055+.013*Math.sin(8*ne+5*le)),rs=Mt(-2.074+.49*ne+.008*Math.sin(5*le+3*ve),Po,be);Ft.setXYZ(Kt,rs.x,rs.y,rs.z)}Dt.computeVertexNormals(),x.push(Dt);const Rt=new is,Xt=new a0,te=new a0;for(let Kt=0;Kt<Ft.count;Kt+=3){Rt.setFromAttributeAndIndices(Ft,Kt,Kt+1,Kt+2).getNormal(Xt);const le=-(Xt.x*j0.cx+Xt.z*j0.cz)<-.65?530:2450,ve=Math.floor(Rt.getArea()*le*Math.sqrt(T)+H0());for(let he=0;he<ve;he++){if(te.lerpVectors(Rt.a,Rt.b,H0()).lerp(Rt.c,1-Math.sqrt(H0())),te.y<.54)continue;const be=$t(H0,1).multiplyScalar(k(H0,.78,1.52)+.43*Xt.y);be.r*=1.45,be.b*=.78;const eo=k(H0,.038,.067)*ee.smoothstep(te.y,.53,.613);_t(f,te.x,te.y,te.z,k(H0,.25,2.7),H0()*6.28,H0()*6.28,eo,be)}}for(const Kt of[-1.76,-1.974,-2.21,-2.406]){const ne=Mt(Kt,-.473,.369),le=Mt(Kt-.03,-.527,.908);E(ne.x,ne.y,ne.z,le.x,le.y,le.z,.014,.008);for(let ve=0;ve<5;ve++){const he=Mt(Kt+k(ct,-.114,.106),k(ct,-.639,-.412),k(ct,1.102,1.316));E(le.x,le.y,le.z,he.x,he.y,he.z,.006,.002);for(let be=0;be<40*T;be++)te.lerpVectors(le,he,Math.sqrt(ct())),_t(h,te.x,te.y,te.z,k(ct,.18,2.4),be*2.4,ct()*6.28,k(ct,.045,.083),$t(ct,2).multiplyScalar(k(ct,.73,1.37)));if(ve%2===0)for(let be=0;be<5;be++)te.lerpVectors(le,he,k(ct,.91,1)),_t(g,te.x,te.y,te.z,ct()*3,be*2.4,ct()*6.28,k(ct,.016,.026),new Gt(.39,.51,.92))}}}if(A0==null||A0(),z0){const H0=gt(V0?22652539:25392265),ct=new Oo(1,3),Mt=ct.getAttribute("position"),Dt=ne=>Math.sign(ne)*Math.pow(Math.abs(ne),.69);for(let ne=0;ne<Mt.count;ne++){const le=Dt(Mt.getX(ne)),ve=Dt(Mt.getY(ne)),he=Dt(Mt.getZ(ne)),be=.013*Math.sin(10*he+4*le)+.009*Math.cos(9*le-3*he),eo=(V0?.248-.094*he:.435-.047*he)+be,Po=V0?-.122+he*.198:he*.368,rs=V0?-.012:.096,[_i,Wi]=c0(Fe,X+le*((V0?.327:.389)+be),e0+Po);Mt.setXYZ(ne,_i,rs+(.5+.5*ve)*(eo-rs),Wi)}ct.computeVertexNormals(),x.push(ct);const Ft=new is,Tt=new a0,Ot=new a0,Rt=new a0,Xt=new a0,te=new a0,Kt=new Ye;for(let ne=0;ne<Mt.count;ne+=3){Ft.setFromAttributeAndIndices(Mt,ne,ne+1,ne+2).getNormal(Tt);const le=-Tt.x*Fe.ax-Tt.z*Fe.az,ve=Math.floor(2350*Math.sqrt(T)*Ft.getArea()*Math.max(.12,le,.88*Tt.y)+H0());for(let he=0;he<ve;he++){if(Ot.lerpVectors(Ft.a,Ft.b,H0()).lerp(Ft.c,1-Math.sqrt(H0())),Ot.y<(V0?.124:.185))continue;Rt.set(0,1,0),Math.abs(Tt.y)>.94&&Rt.set(1,0,0),Rt.cross(Tt).normalize().applyAxisAngle(Tt,H0()*6.28).addScaledVector(Tt,k(H0,.31,1.03)).normalize(),Xt.crossVectors(Rt,Tt).normalize().applyAxisAngle(Rt,k(H0,-.68,.68)),Kt.makeBasis(Xt,Rt,te.crossVectors(Xt,Rt));const be=$t(H0,2).multiplyScalar(k(H0,1.05,1.93)+.55*Math.max(0,Tt.y));be.r*=1.38,be.b*=.71;const[,eo]=Pt(Fe,Ot.x,Ot.z),Po=Math.min(k(H0,.048,.076),.82*(-1.53-eo));f.add(Kt.scale(te.set(1.18*Po,Po,Po)).setPosition(Ot),be)}}}}if(Y){const j=gt(24632539),F=new es(2,2,2,22,8,6).toNonIndexed(),X=F.getAttribute("position"),e0=new a0,$=new a0;for(let f0=0;f0<X.count;f0++){e0.fromBufferAttribute(X,f0),$.copy(e0).clampScalar(-.73,.73),e0.sub($).setLength(.27).add($);const{x:D0,y:Z0,z:V0}=e0,u0=.36+(1.22-.032*D0+.047*Math.sin(6*D0+1.8*V0)+.026*Math.sin(14*D0-3*V0)-.36)*(.5+.5*Z0),P0=ee.smoothstep(u0,.515,.695),q0=1.172+.202*V0+P0*(.043*V0-.036+.018*Math.sin(9*D0+4*Z0)),[T0,A0]=c0(Ht,-5.55+1.285*D0,q0);X.setXYZ(f0,T0,u0,A0)}F.computeVertexNormals(),x.push(F);const n0=new is,s0=new a0;for(let f0=0;f0<X.count;f0+=3){n0.setFromAttributeAndIndices(X,f0,f0+1,f0+2).getNormal(s0);const Z0=-s0.x*Ht.cx-s0.z*Ht.cz<-.6?320:1900,V0=Math.floor(Z0*n0.getArea()*Math.sqrt(T)+j());for(let z0=0;z0<V0;z0++){if(e0.lerpVectors(n0.a,n0.b,j()).lerp(n0.c,1-Math.sqrt(j())),e0.y<.528)continue;const u0=$t(j,2).multiplyScalar(k(j,.63,1.31)+.26*s0.y);u0.b*=.76;const P0=k(j,.042,.074)*ee.smoothstep(e0.y,.52,.61);_t(f,e0.x,e0.y,e0.z,k(j,.24,2.58),j()*6.28,j()*6.28,P0,u0)}}const r0=gt(28002463),I0=gt(24552463);for(const f0 of[-6.57,-6.11,-5.82,-5.39,-4.92,-4.54]){const[D0,Z0]=c0(Ht,f0,1.56),[V0,z0]=c0(Ht,f0+.026,1.48);E(D0,.364,Z0,V0,1.018,z0,.016,.009);for(let u0=0;u0<5;u0++){const[P0,q0]=c0(Ht,f0+k(r0,-.145,.114),k(r0,1.34,1.56)),T0=k(r0,1.23,1.446);E(V0,1.018,z0,P0,T0,q0,.006,.002);for(let A0=0;A0<Math.round(31*T);A0++){const R0=Math.sqrt(I0());_t(h,V0+R0*(P0-V0),1.018+R0*(T0-1.018),z0+R0*(q0-z0),k(I0,.2,2.41),A0*2.4,I0()*6,k(I0,.041,.079),$t(I0,2))}if(u0===1||u0===4)for(let A0=0;A0<4;A0++)_t(g,P0,T0,q0,r0()*6,A0*2.4,r0()*6,k(r0,.014,.024),new Gt(.37,.49,.85))}}}if(K){const j=gt(24642265),F=gt(25392464),X=new es(2,2,2,30,7,6).toNonIndexed(),e0=X.getAttribute("position"),$=new a0,n0=new a0,s0=u0=>.438+.43*Math.exp(-(((u0+6.07)/.684)**2))+.391*Math.exp(-(((u0+4.61)/.505)**2))+.078*Math.sin(5*u0-1.58);for(let u0=0;u0<e0.count;u0++){$.fromBufferAttribute(e0,u0),n0.copy($).clampScalar(-.62,.62),$.sub(n0).setLength(.38).add(n0);const{x:P0,y:q0,z:T0}=$,A0=-5.635+1.96*P0,R0=s0(A0)+.041*Math.sin(8*A0+3*T0)+.019*Math.cos(13*A0-7*T0),O0=-.013+(.5+.5*q0)*(R0+.013),mt=-1.363+.294*T0+.048*Math.sin(4*A0+q0)+.023*Math.sin(10*A0+4*q0)-.04*q0*q0,[J0,ft]=c0(Ht,A0,mt);e0.setXYZ(u0,J0,O0,ft)}X.computeVertexNormals(),x.push(X);const r0=new is,I0=new a0,f0=new a0,D0=new a0,Z0=new a0,V0=new Ye;for(let u0=0;u0<e0.count;u0+=3){r0.setFromAttributeAndIndices(e0,u0,u0+1,u0+2).getNormal(I0);const P0=I0.x*Ht.cx+I0.z*Ht.cz,q0=1730*Math.max(.125,P0,.86*I0.y),T0=Math.floor(r0.getArea()*q0*Math.sqrt(T)+F());for(let A0=0;A0<T0;A0++){if($.lerpVectors(r0.a,r0.b,F()).lerp(r0.c,1-Math.sqrt(F())),$.y<.128)continue;f0.set(0,1,0),Math.abs(I0.y)>.94&&f0.set(1,0,0),f0.cross(I0).normalize().applyAxisAngle(I0,F()*6.28).addScaledVector(I0,k(F,.29,1.19)).normalize(),D0.crossVectors(f0,I0).normalize().applyAxisAngle(f0,k(F,-.68,.68)),V0.makeBasis(D0,f0,Z0.crossVectors(D0,f0));const R0=k(F,.056,.092),O0=$t(F,2).multiplyScalar(k(F,.85,1.57)+.43*I0.y);O0.b*=.81,f.add(V0.scale(Z0.set(1.18*R0,R0,R0)).setPosition($),O0)}}const z0=gt(22652464);for(const u0 of[-7.29,-6.14,-5.94,-5.32,-5.11,-4.15,-3.982]){const[P0,q0]=c0(Ht,u0,-1.402),[T0,A0]=c0(Ht,u0+.023,-1.264),R0=.67*s0(u0);E(P0,-.012,q0,T0,R0,A0,.014,.008);for(let O0=0;O0<5;O0++){const mt=u0+k(j,-.17,.16),[J0,ft]=c0(Ht,mt,k(j,-1.325,-1.018)),U0=s0(mt)+k(j,.02,.168);E(T0,R0,A0,J0,U0,ft,.006,.002);for(let H0=0;H0<Math.round(24*T);H0++){const ct=Math.sqrt(z0());_t(h,T0+ct*(J0-T0),R0+ct*(U0-R0),A0+ct*(ft-A0),k(z0,.18,2.24),H0*2.4,z0()*6,k(z0,.046,.085),$t(z0,2).multiplyScalar(k(z0,.91,1.57)))}if(O0===1||O0===4)for(let H0=0;H0<5;H0++)_t(g,J0,U0,ft,j()*6,H0*2.4,j()*6,k(j,.014,.025),new Gt(.75,k(j,.059,.153),.034))}}}const Q=(j,F=P)=>{const X=new T1(j.map(([D0,Z0,V0])=>{const[z0,u0]=c0(St,D0,Z0);return new a0(z0,V0,u0)})),e0=X.getLength(),$=j.length*3,n0=10,s0=new M1(X,$,1,n0),r0=s0.getAttribute("position"),I0=s0.getAttribute("normal"),f0=new a0;for(let D0=0;D0<=$;D0++){const Z0=D0/$;X.getPointAt(Z0,f0);const V0=X.getUtoTmapping(Z0,Z0*e0)*(j.length-1),z0=Math.min(j.length-2,Math.floor(V0)),u0=ee.lerp(j[z0][3],j[z0+1][3],V0-z0);for(let P0=0;P0<=n0;P0++){const q0=D0*(n0+1)+P0,T0=u0*(1+.075*Math.sin(6*Math.PI*P0/n0+3*Z0));r0.setXYZ(q0,f0.x+T0*I0.getX(q0),f0.y+T0*I0.getY(q0),f0.z+T0*I0.getZ(q0))}}return F.push(s0),X},p0=[],Z=j=>Q(j.map(([F,X,e0,$])=>{const[n0,s0]=Pt(St,ht+F,Y0+X);return[n0,s0,e0,$]}),p0);Z([[0,0,.04,.106],[0,0,.16,.073],[-.014,.013,.39,.057],[.018,.016,.67,.061],[.006,-.005,.75,.069],[.022,-.009,.88,.053],[.012,.018,1.07,.066],[-.017,.038,1.45,.022],[.013,.014,1.83,.009]]);const d0=[],S0=(j,F,X,e0)=>{const $=new Oo(1,1),n0=$.getAttribute("position");for(let s0=0;s0<n0.count;s0++){const r0=n0.getX(s0),I0=n0.getZ(s0),f0=n0.getY(s0),D0=e0*(1+.08*Math.sin(5*r0+3*I0+12*j)+.06*Math.cos(6*I0-4*f0));n0.setXYZ(s0,ht+j+r0*D0,X+f0*D0*1.25,Y0+F+I0*D0)}d0.push($),x.push($)};S0(.013,.014,1.83,.175);const g0=gt(23422540);for(let j=0;j<7;j++){const F=j*2.4,X=Math.sin(F),e0=Math.cos(F);j<3&&Z([[0,.006,.228,.028],[X*.075,e0*.075,.119,.026],[X*.125,e0*.125,.067,.009]]);const $=k(g0,1.42,1.68);Z([[.014,.01,1.01+j*.018,.033],[X*.148,e0*.148,1.18+j*.024,.021],[X*.32,e0*.32,$,.008]]),S0(X*.302,e0*.302,$+.106,.127+.01*Math.cos(3*F))}const M0=new Oo(1,5).getAttribute("position");for(let j=0;j<M0.count;j++){const F=M0.getX(j),X=M0.getY(j),e0=M0.getZ(j),$=.475+.024*Math.sin(10*F+4*e0)+.017*Math.cos(13*e0-7*X)+.03*X;M0.setXYZ(j,ht+F*$,1.71+X*$*.91,Y0+e0*$)}const k0=new is,$0=new a0,L0=new a0,at=Math.min(1,Math.sqrt(.5/T)),ot=new a0,N0=new a0;for(let j=0;j<Math.round(650*T);j++){const F=3*Math.floor(g0()*M0.count/3);ot.fromBufferAttribute(M0,F).lerp(N0.fromBufferAttribute(M0,F+1),g0()),ot.lerp(N0.fromBufferAttribute(M0,F+2),1-Math.sqrt(g0()));const X=Math.atan2(ot.x-ht,ot.z-Y0),e0=Math.acos(ee.clamp((ot.y-1.71)/.48,-1,1)),$=ot.clone().add(new a0(ot.x-ht,ot.y-1.71,ot.z-Y0).normalize().multiplyScalar(k(g0,.044,.103)));let n0=1/0;for(const s0 of d0){const r0=s0.getAttribute("position");for(let I0=0;I0<r0.count;I0+=3){k0.setFromAttributeAndIndices(r0,I0,I0+1,I0+2).closestPointToPoint($,$0);const f0=$0.distanceToSquared($);f0<n0&&(n0=f0,L0.copy($0))}}$.sub(L0).clampLength(0,.142).add(L0),E(L0.x,L0.y,L0.z,$.x,$.y,$.z,.0035,.0016,p0);for(let s0=0;s0<4;s0++){N0.lerpVectors(L0,$,(s0+1)/4);const r0=$t(g0,2).multiplyScalar(k(g0,.61,1.44));r0.r*=1.38,_t(h,N0.x,N0.y,N0.z,e0*.4+k(g0,-1.02,1.02),X+k(g0,-1.1,1.1),g0()*6.28,k(g0,.056,.091)*at,r0)}}const Q0=gt(2538);for(let j=0;j<22;j++){const F=2.45-j*.228,[X,e0]=c0(St,-2.49+.01*F,F),$=k(Q0,.275,.33);E(X,0,e0,X,$,e0,.022,.012,P),D(X,$,e0,.166,91,1,f,.061,void 0,Q0);const[n0,s0]=c0(St,-3.18+.01*F,F);E(n0,0,s0,n0,.145,s0,.014,.007,P),D(n0,k(Q0,.135,.235),s0,.17,48,1,h,.081,void 0,Q0)}const wt=gt(22032),[xt,Bt]=c0(St,-2.96,.36);for(let j=0;j<8;j++){const F=k(wt,-3.05,-2.82),X=.045+j*.084,[e0,$]=c0(St,F,X),n0=k(wt,.68,.85)-.28*Math.abs(X-.38);E(xt,0,Bt,e0,n0,$,.017,.006,P);for(let s0=0;s0<3;s0++){const r0=.33+s0*.23,[I0,f0]=c0(St,F+k(wt,-.055,.078),X+k(wt,-.045,.045)),D0=n0*r0+.105;E(xt+(e0-xt)*r0,n0*r0,Bt+($-Bt)*r0,I0,D0,f0,.006,.002,P),D(I0,D0,f0,k(wt,.112,.156),52,s0===2?2:1,h,.084,void 0,Q0)}}{((e0,$,n0,s0,r0)=>{for(let I0=0;I0<r0*T;I0++){const f0=y()*$,Z0=(y()<.5?-1:1)*(n0-.03-Math.pow(y(),3)*.4),V0=e0.ox+e0.ax*f0+e0.cx*Z0,z0=e0.oz+e0.az*f0+e0.cz*Z0;y()<.62?_t(m,V0,s0+.006,z0,-Math.PI/2+k(y,-.45,.45),y()*6.3,k(y,-.3,.3),k(y,.04,.065),ws(y).multiplyScalar(k(y,.85,1.25))):_t(z,V0,s0+.012,z0,-Math.PI/2+k(y,-.6,.6),y()*6.3,k(y,-.6,.6),k(y,.07,.11),new Gt(k(y,.42,.58),k(y,.28,.38),k(y,.1,.16)))}})(Le,So,ge,Qt,64);const F=gt(60613);((e0,$,n0,s0,r0,I0)=>{for(let f0=0;f0<I0;f0++){const D0=k(F,$,n0),V0=(f0%2===0?-1:1)*(s0-k(F,.28,.8)),z0=Math.round(k(F,7,15));for(let u0=0;u0<z0;u0++){const P0=Math.pow(F(),.7)*k(F,.16,.32),q0=F()*Math.PI*2,T0=D0+Math.cos(q0)*P0*1.6,A0=Math.max(-s0+.22,Math.min(s0-.22,V0+Math.sin(q0)*P0)),R0=e0.ox+e0.ax*T0+e0.cx*A0,O0=e0.oz+e0.az*T0+e0.cz*A0;if(F()<.72)_t(m,R0,r0+.006+u0*4e-4,O0,-Math.PI/2+k(F,-.3,.3),F()*6.3,k(F,-.25,.25),k(F,.075,.11),ws(F).multiplyScalar(k(F,1,1.3)));else{const J0=F()<.5?new Gt(k(F,.5,.62),k(F,.33,.42),k(F,.1,.15)):new Gt(k(F,.32,.42),k(F,.2,.26),k(F,.08,.12));_t(z,R0,r0+.02,O0,-Math.PI/2+k(F,-.7,.7),F()*6.3,k(F,-.9,.9),k(F,.11,.16),J0)}}}})(Le,1,So-.3,ge,Qt,3)}for(const j of o.climbers){const F=j.q[0]-j.p[0],X=j.q[1]-j.p[1],e0=Math.hypot(F,X);if(e0<1)continue;const $=F/e0,n0=X/e0,[s0,r0]=_o(...j.p),I0=s0>29&&s0<29.6&&r0<-1.7&&r0>-2.1,f0=s0>8&&s0<26.1&&Math.abs(r0)<2.3||I0||j.hidden?K0():void 0,[D0,Z0]=Pt(St,...j.p),V0=Math.hypot(D0+3.384,Z0-2.459)<.05&&Math.abs(e0-17.1)<.05&&Math.abs(j.top-1.95)<.01,[z0,u0]=Pt(Fe,...j.p),P0=Math.abs(z0-1.205)<.02&&Math.abs(u0+1.261)<.02,q0=Math.max(1,Math.floor(e0/3.2));for(let T0=0;T0<q0;T0++){if(c()>.8&&j.base===void 0)continue;const A0=(T0+.5)*(e0/q0)+(j.base===void 0?k(c,-.6,.6):0),R0=j.base===void 0?k(c,1.4,2.6):e0,O0=j.p[0]+$*(j.stemAt??A0)+j.n[0]*.12,mt=j.p[1]+n0*(j.stemAt??A0)+j.n[1]*.12;if(s(O0,mt,.05))continue;const J0=V0&&T0===0?K0():void 0,ft=0;E(O0-j.n[0]*.06,ft,mt-j.n[1]*.06,O0-j.n[0]*.04,j.top*.7,mt-j.n[1]*.04,.045,.028);for(let H0=0;H0<2;H0++){const ct=k(c,-.5,.5);c(),E(O0-j.n[0]*.04,j.top*.45,mt-j.n[1]*.04,O0+$*ct-j.n[0]*.03,j.top-k(c,.3,.6),mt+n0*ct-j.n[1]*.03,.018,.01)}const U0=Math.round(R0*62*T);for(let H0=0;H0<U0;H0++){const ct=k(c,-.5,.5)*R0,Mt=Math.pow(c(),.7),Dt=j.top+.2-Mt*(j.base===void 0?Math.min(2.4,j.top*.85):j.top-j.base)*(.55+.45*Math.cos(ct*1.4));if(Dt<.25)continue;const Ft=.08+k(c,0,.3)*(1-Mt*.6)+(Dt>j.top-.25?k(c,-.35,.05):0),Tt=k(c,.14,.26),Ot=c(),Rt=Math.round(k(c,14,26)),Xt=ws(c);Ot<.25&&Xt.setRGB(k(c,.42,.55),k(c,.01,.03),k(c,.08,.14));for(let te=0;te<Rt+14;te++){const Kt=k(c,-1,1)*Tt,ne=k(c,-1,.6)*Tt,le=k(c,-.4,1)*Tt,ve=j.p[0]+$*(A0+ct+Kt)+j.n[0]*(Ft+le),he=Dt+ne,be=j.p[1]+n0*(A0+ct+Kt)+j.n[1]*(Ft+le);if(he<.15||s(ve,be,-.05)&&he<2)continue;const eo=P0&&Pt(Fe,ve,be)[0]<1.99?Xo([h.mats,h.cols,p.mats,p.cols]):void 0;if(te<Rt){const Po=Xt.clone().multiplyScalar(k(c,.8,1.15));_t(p,ve,he,be,c()*6,c()*6,c()*6,k(c,.045,.07),Po)}else _t(h,ve,he,be,c()*6,c()*6,c()*6,k(c,.08,.12),$t(c,1));eo==null||eo()}}for(const H0 of[1.2,2,2.8]){if(j.base!==void 0||H0>j.top-.15||H0<ft+.3)continue;const ct=j.p[0]+$*A0+j.n[0]*.035,Mt=j.p[1]+n0*A0+j.n[1]*.035;b.obox(ct,Mt,$,n0,R0+.4,.008,H0-.004,H0+.004)}J0==null||J0(),I.push({x:O0,z:mt,kind:"cicada"})}if(V0){const T0=gt(2203),A0=gt(22033),R0=(O0,mt,J0=!1)=>{const ft=Q(O0.map(([U0,H0],ct)=>{const[Mt,Dt]=Pt(St,j.p[0]+$*U0+j.n[0]*.094,j.p[1]+n0*U0+j.n[1]*.094);return[Mt,Dt,H0,mt*.77**ct]}));for(let U0=1;U0<O0.length;U0++)if(!(O0[U0][1]<.9))for(let H0=0;H0<4;H0++){const ct=ft.getPoint((U0-1+(H0+.85)/4)/(O0.length-1)),Mt=(H0%2?-1:1)*k(A0,.065,.19),Dt=k(A0,.032,.125),Ft=ct.clone().add(new a0($*Mt+j.n[0]*Dt,k(A0,-.14,.09),n0*Mt+j.n[1]*Dt));E(ct.x,ct.y,ct.z,Ft.x,Ft.y,Ft.z,.004,.0015,P);for(let Tt=0;Tt<Math.round(17*T);Tt++){const{x:Ot,y:Rt,z:Xt}=ct.clone().lerp(Ft,T0());J0&&Tt%5===0&&_t(p,Ot,Rt,Xt,T0()*6,T0()*6,T0()*6,.063,ws(T0)),_t(h,Ot,Rt,Xt,k(T0,.2,2.9),T0()*6.28,T0()*6.28,k(T0,.082,.153),$t(T0,1).multiplyScalar(k(T0,.4,.95)))}}};R0([[1.33,0],[1.26,.54],[1.46,.96],[1.23,1.25],[1.05,1.73],[.65,1.91]],.047),R0([[1.46,.96],[1.79,1.05],[2.02,1.52],[1.91,1.88]],.024),R0([[1.26,.54],[.93,.85],[.89,1.31],[.52,1.64]],.022),R0([[.65,1.91],[.41,1.88],[.18,1.75],[.16,1.46]],.014,!0),R0([[1.05,1.73],[.98,1.87],[1.28,1.92],[1.43,1.72]],.014),R0([[2.02,1.52],[2.24,1.56],[2.42,1.86]],.012),R0([[3.32,0],[3.23,.57],[3.59,.81],[3.23,1.21],[3.29,1.79]],.036),R0([[3.23,1.21],[2.97,1.15],[2.79,1.63],[2.48,1.87]],.019),R0([[1.91,1.88],[1.65,1.79],[1.56,1.51]],.013),R0([[2.79,1.63],[3.07,1.78],[3.33,1.94],[3.49,1.66]],.016),R0([[3.59,.81],[3.72,1.12],[3.58,1.41],[3.61,1.72]],.018)}f0==null||f0()}const It=(j,F,X,e0,$)=>{if(s(j,F,.3))return;const n0=gt(Math.round(j*1009+F*1709)),s0=gt(Math.round(F*1777+j*379)),r0=new a0(j+k(n0,-.14,.14),X*.49,F+k(n0,-.14,.14));E(j,0,F,r0.x,r0.y,r0.z,.16,.11);const I0=$?6:5;for(let f0=0;f0<=I0;f0++){const D0=f0*2*Math.PI/I0+k(n0,-.25,.25),Z0=f0===I0?0:e0*k(n0,.36,.52),V0=new a0(j+Math.cos(D0)*Z0,X*(f0===I0?.87:k(n0,.65,.78)),F+Math.sin(D0)*Z0);E(r0.x,r0.y,r0.z,V0.x,V0.y,V0.z,.084,.043);for(let z0=0;z0<6;z0++){const u0=D0+z0*2.4,P0=e0*k(n0,.11,.27),q0=V0.clone().add(new a0(P0*Math.cos(u0),e0*k(n0,-.025,.21),P0*Math.sin(u0)));E(V0.x,V0.y,V0.z,q0.x,q0.y,q0.z,.034,.012);const T0=e0*k(n0,.14,.21);W(q0.x,q0.y,q0.z,T0*.82,.84);for(let A0=0;A0<18;A0++){const R0=A0*2.4+u0,O0=(A0+.5)/9-1,mt=Math.sqrt(1-O0*O0),J0=new a0(Math.cos(R0)*mt,O0*.84,Math.sin(R0)*mt).multiplyScalar(T0),ft=q0.clone().addScaledVector(J0,.53),U0=q0.clone().add(J0);E(q0.x,q0.y,q0.z,U0.x,U0.y,U0.z,.011,.004);for(let H0=0;H0<Math.ceil(6+6*T);H0++){const ct=U0.clone().lerp(ft,s0()*.42);_t(h,ct.x,ct.y,ct.z,k(s0,.55,2.25),Math.PI/2-R0+k(s0,-1.35,1.35),k(s0,-.75,.75),k(s0,.1,.18),$t(s0,z0%3===0?2:0))}}}}q.push({x:j,z:F,r:.3}),I.push({x:j,z:F,kind:"cicada"})},X0=(j,F,X,e0,$)=>{const n0=gt(Math.round(j*1009+F*1709)),s0=gt(Math.round(F*1777+j*379)),r0=(z0,u0,P0,q0)=>E(z0.x,z0.y,z0.z,u0.x,u0.y,u0.z,P0,q0,P),I0=new a0(j,0,F),f0=new a0(j+$[0],X*.4,F+$[1]),D0=I0.clone().lerp(f0,.5).add(new a0(-$[0]*.12,0,-$[1]*.12));r0(I0,D0,.17,.145),r0(D0,f0,.145,.125);const Z0=(z0,u0,P0,q0,T0)=>{const A0=$t(s0,T0?0:2).multiplyScalar(1.4);_t(i,z0.x,z0.y,z0.z,P0,u0,k(s0,-.45,.45),q0*k(s0,.85,1.25),A0)},V0=7;for(let z0=0;z0<V0;z0++){const u0=z0===V0-1,P0=z0*2*Math.PI/(V0-1)+k(n0,-.25,.25),q0=(R0,O0,mt=P0)=>new a0(f0.x+Math.cos(mt)*R0*e0,O0*X,f0.z+Math.sin(mt)*R0*e0),T0=q0(u0?.05:.2,k(n0,.56,.61)),A0=q0(u0?.1:k(n0,.42,.5),k(n0,.72,.8));r0(f0,T0,.082,.056),r0(T0,A0,.056,.032);for(let R0=0;R0<7;R0++){const O0=P0+(u0?R0*.9:(R0-3)*.23)+k(n0,-.1,.1),mt=u0?k(n0,.12,.4):R0%2?k(n0,.52,.72):k(n0,.74,.93),J0=q0(mt,.97-.4*mt*mt+k(n0,-.07,.06),O0),ft=T0.clone().lerp(A0,k(n0,.45,1)),U0=ft.clone().lerp(J0,.55).add(new a0(0,.05*X,0));r0(ft,U0,.024,.015),r0(U0,J0,.015,.006);const H0=Math.ceil(10+8*T);for(let ct=0;ct<H0;ct++){const Mt=Math.sqrt((ct+.5)/H0),Dt=Mt<.5?ft.clone().lerp(U0,Mt*2):U0.clone().lerp(J0,Mt*2-1);Z0(Dt,-Math.PI/2-O0+k(s0,-1.5,1.5)*(1.25-.6*Mt),k(s0,-.55,.3)-.4*Mt,1.55,ct%3===0)}}}q.push({x:j,z:F,r:.3}),I.push({x:j,z:F,kind:"cicada"})},st=(j,F,X)=>{const e0=j+k(c,-.4,.4),$=F+k(c,-.4,.4);E(j,0,F,e0,X,$,.26,.2,A),E(e0,X-.6,$,e0,X+.15,$,.3,.34,A);const n0=26;for(let s0=0;s0<n0;s0++){const r0=s0%3===0,I0=r0?k(c,.35,.75):k(c,-.45,.1),f0=s0*2.399+c()*.25;_t(r,e0,X+(r0?.12:0),$,I0,f0,k(c,-.15,.15),(r0?.75:1)*k(c,.9,1.15),$t(c,2))}q.push({x:j,z:F,r:.35})},dt=(j,F,X)=>{E(j,0,F,j,X*.3,F,.12,.1);const e0=new Eo(.06,.5,X-.7,10,6),$=e0.getAttribute("position");for(let s0=0;s0<$.count;s0++){const r0=$.getY(s0)/(X-.7)+.5,I0=Math.sin(Math.min(1,(1-r0)*1.25)*Math.PI*.5)*.5+.04,f0=Math.atan2($.getZ(s0),$.getX(s0)),D0=I0*(.9+.15*Math.sin(f0*5+r0*9));$.setXYZ(s0,Math.cos(f0)*D0,$.getY(s0),Math.sin(f0)*D0)}e0.computeVertexNormals(),e0.translate(j,.7+(X-.7)/2,F),x.push(e0);const n0=Math.round(1700*T);for(let s0=0;s0<n0;s0++){const r0=c(),I0=.6+r0*(X-.6),f0=.55*Math.sin(Math.min(1,(1-r0)*1.25)*Math.PI*.5)*(.85+.25*c())+.05,D0=c()*Math.PI*2;_t(f,j+Math.cos(D0)*f0,I0,F+Math.sin(D0)*f0,k(c,-1.2,0),D0+Math.PI/2,k(c,-.5,.5),k(c,.13,.18),$t(c,1))}},[ut,pt]=c0(St,-2.93,-.24);if(!s(ut,pt,.3)){const j=gt(22031);Q([[-2.93,-.24,0,.154],[-2.92,-.24,.32,.096],[-2.96,-.18,1.14,.107],[-2.91,-.14,1.98,.117],[-2.94,-.07,2.25,.099],[-2.86,.36,2.56,.051],[-2.84,.58,2.95,.018]]),Q([[-2.91,-.14,1.98,.086],[-2.88,-.44,2.16,.076],[-2.86,-.88,2.24,.061],[-2.89,-1.12,2.39,.038],[-2.82,-1.29,2.74,.012]]);const F=gt(22034);for(const X of[-1,1]){const e0=X<0?-.88:.36,$=X<0?2.24:2.56;for(let n0=0;n0<5;n0++){const s0=k(j,-3.05,-2.42),r0=X*(.32+n0*.29),I0=k(j,2.71,3.16),f0=Q([[-2.86,e0,$,.033],[(s0-2.86)/2,e0*.45+r0*.55,$+(I0-$)*.37,.021],[s0,r0,I0,.008]]),[D0,Z0]=c0(St,s0,r0);D(D0,I0,Z0,k(j,.26,.41),162,1,h,.155,void 0,F);const V0=f0.getPoint(.64),[z0,u0]=c0(St,s0+.115,r0+X*.09),P0=Math.max(2.45,I0-.28);E(V0.x,V0.y,V0.z,z0,P0,u0,.014,.003,P),D(z0,P0,u0,k(j,.124,.195),59,1,h,.14,void 0,F)}}}It(-149.3,37,4.6,2.6,!0),It(-147.2,42.8,4.2,2.4,!0),It(-168.46,11.7,6,3.4,!1),It(-163,15.9,5.2,3,!1),It(-175.35,7,4.4,3,!0),It(-158.37,62.56,4,2.2,!0),It(-139,47,5,3,!1),It(-166.5,79.7,4.2,2.4,!0);const kt=K0();st(-188.4,75.6,9),kt();for(const[j,F,X]of[[-197.6,59.5,12],[-186,31,11.5],[-136,30,12.5],[-171,92,10.5],[-152,90,12],[-190,12,10]])st(j,F,X);for(const[j,F,X]of[[-187.5,22,9],[-187,18,8.5],[-133.5,56,8],[-178,86,9.5],[-160.5,70.5,8]])dt(j,F,X);const qt=(j,F,X)=>{for(let $=0;$<34;$++){const n0=$/34,s0=.15+n0*1.15,r0=new Gt(k(c,.1,.14),k(c,.2,.25),k(c,.15,.19));_t(l,j,.04,F,-s0,$*2.399+c()*.2,0,X*(1.05-n0*.45)*k(c,.9,1.1),r0)}q.push({x:j,z:F,r:.35*X+.2})},o0=(j,F,X=1)=>{for(let e0=0;e0<12;e0++){const $=c()*6.3,n0=k(c,.1,.6);E(j,0,F,j+Math.sin($)*Math.sin(n0)*.5*X,Math.cos(n0)*.5*X,F+Math.cos($)*Math.sin(n0)*.5*X,.012*X,.01*X),_t(l,j+Math.sin($)*Math.sin(n0)*.5*X,Math.cos(n0)*.5*X,F+Math.cos($)*Math.sin(n0)*.5*X,-n0-.2,$,k(c,-.3,.3),k(c,.5,.75)*X,$t(c,0))}for(let e0=0;e0<4;e0++){const $=j+k(c,-.25,.25),n0=k(c,.85,1.1)*X,s0=F+k(c,-.25,.25);E(j,0,F,$,n0,s0,.009*X,.005*X),_t(g,$,n0,s0,0,c()*6,1.4,.06,new Gt(.8,.28,.03))}q.push({x:j,z:F,r:.4})};st(-169.9,11.6,5.4),st(-169.7,28.4,4.3),o0(-178.87,26.5,2.4),o0(-178.15,26.19,2.1),o0(-172.2,28.4),qt(-178,28.1,.75),qt(-183.1,12.5,.9),qt(-169.4,12.2,.7);const y0=(j,F,X,e0,$,n0,s0=0,r0=0)=>{const I0=Math.hypot(X-j,e0-F),f0=(X-j)/I0,D0=(e0-F)/I0,Z0=new es(I0-s0,$-.08,n0-.1);if(r0>0){const z0=Z0.getAttribute("position");for(let u0=0;u0<z0.count;u0++)z0.getX(u0)<0&&z0.setX(u0,z0.getX(u0)+r0)}Z0.rotateY(-Math.atan2(D0,f0)),Z0.translate((j+X-s0*f0)/2,($-.08)/2,(F+e0-s0*D0)/2),x.push(Z0);const V0=Math.round(I0*n0*260*T);for(let z0=0;z0<V0;z0++){const u0=k(c,0,I0-s0),P0=c();let q0=k(c,-.5,.5)*n0,T0=k(c,.05,$);P0<.4?T0=$+k(c,-.04,.02):q0=(P0<.7?-.5:.5)*n0+k(c,-.03,.03);const A0=u0<r0?Xo([f.mats,f.cols]):void 0;_t(f,j+f0*u0-D0*q0,T0,F+D0*u0+f0*q0,k(c,-1.5,1.5),c()*6.3,k(c,-1,1),.07*k(c,.8,1.2),$t(c,1)),A0==null||A0()}for(let z0=.3;z0<I0-s0;z0+=.6)q.push({x:j+f0*z0,z:F+D0*z0,r:n0*.5+.05})};for(const[j,F,X]of[[-.69,.2,.96],[.2,3.1,1.27],[3.1,12,1.54],[12,19,1.42]]){const e0=j<=.2?K0(!0):void 0,$=j===3.1?4.75-j:0;y0(...c0(Ht,j,1.23),...c0(Ht,F,1.23),X,.59,0,$);for(let n0=j+.28;n0<F;n0+=.47){const[s0,r0]=c0(Ht,n0,1.11),I0=n0<j+$?K0(!0):void 0;D(s0,X-.1,r0,.24,95,0,h,.072,{col:()=>new Gt(.36,.45,.84),frac:.24,sc:g,size:.043}),I0==null||I0()}e0==null||e0()}{const j=gt(22862540),F=new es(2,2,2,27,9,6).toNonIndexed(),X=F.getAttribute("position");for(let O0=0;O0<X.count;O0++){const mt=X.getX(O0),J0=X.getY(O0),ft=X.getZ(O0),U0=ee.smoothstep(J0,.35,1),H0=1-ee.smoothstep(mt,-1,-.74),ct=1.63+1.49*mt+H0*(.093*ft*ft+.06*U0),Mt=ee.smoothstep(ct,2.02,3.1),Dt=1.29-.15*H0+.044*Math.sin(ct*5+ft)+.024*Math.cos(13*ct-ft)-.047*ft*ft,Ft=ee.lerp(Dt,1.46,Mt),Tt=J0===-1?-.01:.24+(Ft-.24)*(.5+.5*J0),Ot=ee.clamp(.235+.2*ct,.425,.835),Rt=1-ee.smoothstep(Tt-Ot,.03,.35),Xt=1.284+ft*(.235-.042*U0-.046*H0)+.013*Math.sin(9*ct+J0),te=ee.lerp(Xt,1.23+.245*ft,Mt),Kt=ee.lerp(te,.984+.009*Math.sin(13*ct),Rt*Math.max(0,-ft)),[ne,le]=c0(Ht,ct,Kt);X.setXYZ(O0,ne,Tt,le)}F.computeVertexNormals(),x.push(F);const e0=new a0,$=new a0,n0=new a0,s0=new a0,r0=new a0,I0=new a0,f0=new a0,D0=new Ye,Z0=new a0,V0=new a0,z0=gt(25402286),u0=gt(22862541),P0=new is(e0,$,n0);for(let O0=0;O0<X.count;O0+=3){e0.fromBufferAttribute(X,O0),$.fromBufferAttribute(X,O0+1),n0.fromBufferAttribute(X,O0+2),P0.getNormal(s0);const mt=-s0.x*Ht.cx-s0.z*Ht.cz,J0=-s0.x*Ht.ax-s0.z*Ht.az,ft=Math.max(.08,mt,J0*1.52,s0.y*.55),U0=Math.floor(685*Math.sqrt(T)*P0.getArea()*ft+j());for(let H0=0;H0<U0;H0++){f0.lerpVectors(e0,$,j()).lerp(n0,1-Math.sqrt(j()));const[ct,Mt]=Pt(Ht,f0.x,f0.z);if(f0.y<Math.min(.87,Math.max(.45,.26+.2*ct)))continue;I0.set(0,1,0),Math.abs(s0.y)>.94&&I0.set(1,0,0),I0.cross(s0).normalize().applyAxisAngle(s0,z0()*Math.PI);const Dt=ee.smoothstep(f0.y,.58,1.37),Ft=ee.smoothstep(ct,2.16,3.1),Tt=ee.smoothstep(ct,.31,2.95)*(.36+.64*Dt),Ot=$t(z0,z0()<.26+.55*Tt?2:1).multiplyScalar((k(z0,.86,1.51)+.28*Dt)*(1+.19*Tt));Ot.r*=1+.28*Dt+.21*Tt,Ot.b*=1-.14*Dt-.17*Tt;for(const Rt of[-1,1]){r0.copy(I0).multiplyScalar(Rt).addScaledVector(s0,k(z0,.27,.83)),r0.y+=k(z0,-.21,.16)+.25*Dt,r0.normalize(),Z0.crossVectors(r0,s0).normalize().applyAxisAngle(r0,k(z0,-.62,.62)),D0.makeBasis(Z0,r0,V0.crossVectors(Z0,r0));const Xt=.89*(Mt-.921);D0.scale(V0.setScalar(Math.min(Xt,k(z0,.049-.01*Ft,.09-.025*Ft)))).setPosition(f0),f.add(D0,Ot.clone().multiplyScalar(k(z0,.79,1.18)))}if(f0.y>1.01&&Mt<1.26&&u0()<.031){const Rt=new Gt(.35,.48,.91).multiplyScalar(k(u0,.81,1.13));for(let Xt=0;Xt<4;Xt++)_t(g,f0.x,f0.y,f0.z,u0()*6,Xt*2.4,u0()*6,k(u0,.024,.043),Rt)}}}const q0=new es(2,2,2,20,9,5).toNonIndexed(),T0=q0.getAttribute("position");for(let O0=0;O0<T0.count;O0++){const mt=T0.getX(O0),J0=T0.getY(O0),ft=T0.getZ(O0),U0=4.033+.941*mt,H0=ee.smoothstep(U0,3.1,3.44),ct=ee.smoothstep(U0,3.77,4.38),Mt=ct*Math.sin(Math.PI*ee.clamp((U0-3.77)/1.31,0,1)),Dt=ft*ft*ee.smoothstep(J0,.48,1),Tt=.588+(1.46+H0*(.029+.019*Math.sin(U0*9+ft)-.043*Dt)+Mt*(.21-.109*Dt+.016*Math.cos(21*U0))-.588)*(.5+.5*J0),Ot=ee.smoothstep(Tt,.845,1.22),Xt=1.23+(.245+H0*(.009*Math.sin(U0*11+J0)-.046*Dt)+Mt*(.02-.08*J0*J0))*ft+H0*(.042-.018*ct)*(1-Ot),[te,Kt]=c0(Ht,U0,Xt);T0.setXYZ(O0,te,Tt,Kt)}q0.computeVertexNormals(),x.push(q0);const A0=gt(22862544),R0=gt(22862555);for(let O0=0;O0<T0.count;O0+=3){P0.setFromAttributeAndIndices(T0,O0,O0+1,O0+2),P0.getNormal(s0);const mt=-s0.x*Ht.cx-s0.z*Ht.cz,J0=Math.max(0,mt,s0.y*.36),ft=Math.floor(1990*Math.sqrt(T)*P0.getArea()*J0+A0());for(let U0=0;U0<ft;U0++){f0.lerpVectors(e0,$,A0()).lerp(n0,1-Math.sqrt(A0()));const[H0,ct]=Pt(Ht,f0.x,f0.z);if(f0.y<.865)continue;const Mt=ee.smoothstep(H0,3.82,4.49),Dt=k(A0,.042,.067)+Mt*k(A0,.009,.032),Ft=Math.min(Dt,.88*(5.02-H0),.88*(ct-.922));if(Ft<.029)continue;I0.set(0,1,0),Math.abs(s0.y)>.94&&I0.set(1,0,0),I0.cross(s0).normalize().applyAxisAngle(s0,A0()*6.28),r0.copy(I0).addScaledVector(s0,k(A0,.36,1.12)),r0.y+=k(A0,-.17,.56),r0.normalize(),Z0.crossVectors(r0,s0).normalize().applyAxisAngle(r0,k(A0,-.58,.58)),D0.makeBasis(Z0,r0,V0.crossVectors(Z0,r0)),D0.scale(V0.setScalar(Ft)).setPosition(f0);const Tt=ee.smoothstep(f0.y,.86,1.45),Ot=ee.smoothstep(H0+.055*Math.sin(18*f0.y),4.13,4.97),Rt=$t(A0,A0()<.81-.19*Mt?2:0);Rt.r*=1.31+.19*Tt-.09*Mt,Rt.b*=.78-.09*Tt+.12*Mt,Rt.multiplyScalar((k(A0,.94,1.82)+Tt*.42)*(.8+.2*Tt)*(1-.35*Ot)),f.add(D0,Rt),mt>.55&&R0()<Mt*(.13+.32*Ot)*Tt&&(r0.applyAxisAngle(s0,k(R0,1.45,3.17)),Z0.crossVectors(r0,s0).normalize(),D0.makeBasis(Z0,r0,V0.crossVectors(Z0,r0)),D0.scale(V0.setScalar(Ft*k(R0,.72,.98))).setPosition(f0),f.add(D0,Rt.multiplyScalar(k(R0,1.15,1.45))))}}}for(const j of[-1,1]){const F=c0(Ne,-.3,j*1.6),X=c0(Ne,-3.7,j*1.6);y0(...F,...X,j>0?1.1:.74,.68)}y0(Zt.x0+.6,Zt.z1-.55,Zt.x1-2.2,Zt.z1-.55,.85,.7),y0(Zt.x0+.5,Zt.z0+.8,Zt.x0+.5,Zt.z1-2.6,.95,.7),y0(Zt.x0+1.2,Zt.z0+.5,Zt.x1-3,Zt.z0+.5,.8,.6);{const j=Math.round(9e3*T);for(let F=0;F<j;F++){const X=k(c,Zt.x0+.9,Zt.x1-.3),e0=k(c,Zt.z0+.9,Zt.z1-1);if(dc(X,e0))continue;const $=new Gt(k(c,.05,.1),k(c,.12,.2),k(c,.025,.045));_t(v,X,0,e0,k(c,-.35,.35),c()*6.3,k(c,-.3,.3),k(c,.06,.11),$)}}for(const j of Oc.trees.slice(1)){const[F,X]=j.point;E(F,0,X,F,j.trunk+.54,X,.065,.04),D(F,j.trunk+j.crownHeight/2,X,j.crown/2,960,1,h,.076),q.push({x:F,z:X,r:.15})}for(const j of Ls.cypresses)dt(j.at[0],j.at[1],j.height);for(const j of mn.planters){const F=j.id===Ls.lamp.bed?K0(!0):void 0,X=(j.o[0]+j.o[1])/2;y0(...c0(Fe,j.s[0],X),...c0(Fe,j.s[1],X),j.planting.height,.34);for(let e0=j.s[0]+.2;e0<j.s[1];e0+=.37){const[$,n0]=c0(Fe,e0,X),s0=j.id==="elena-south-east-bed-mouth"&&e0<1.8,r0=k(F0,1.14,1.38);D($,s0?r0-.075:r0,n0,s0?.159:.245,126,0,h,.068,{col:()=>new Gt(.85,.15,.025),frac:.12,sc:g,size:.044})}F==null||F()}{const j=gt(23302358),F=gt(23302367),X=new es(2,2,2,32,10,4).toNonIndexed(),e0=X.getAttribute("position");for(let U0=0;U0<e0.count;U0++){const H0=e0.getX(U0),ct=e0.getY(U0),Mt=e0.getZ(U0),Dt=1-ee.smoothstep(H0,-1,-.72),Ft=ee.smoothstep(ct,.38,1),Tt=3.51+1.64*H0+Dt*.07*Mt*Mt-.035*(1-Dt)*Ft,Rt=.097+(1.28-.94*Dt+.042*Math.cos(6*Tt+Mt)+.026*Math.sin(15*Tt)-.042*Mt*Mt-.097)*(.5+.5*ct),Xt=ee.smoothstep(Rt,.16,.39),te=.012*Math.sin(11*Tt+5*ct),Kt=-1.125+.072*Mt+Xt*(.041-.014*Ft+te+Mt*(.047-.021*Ft-.021*Dt)),[ne,le]=c0(Fe,Tt,Kt);e0.setXYZ(U0,ne,Rt,le)}X.computeVertexNormals(),x.push(X);const $=new is,n0=new a0,s0=new a0;for(let U0=0;U0<e0.count;U0+=3){$.setFromAttributeAndIndices(e0,U0,U0+1,U0+2),$.getNormal(n0);const H0=n0.x*Fe.cx+n0.z*Fe.cz,ct=Math.max(H0,Math.abs(n0.x*Fe.ax+n0.z*Fe.az),n0.y,0),Mt=Math.floor($.getArea()*ct*2130*Math.sqrt(T)+j());for(let Dt=0;Dt<Mt;Dt++){s0.lerpVectors($.a,$.b,j()).lerp($.c,1-Math.sqrt(j()));const[,Ft]=Pt(Fe,s0.x,s0.z),Tt=Math.min(k(j,.052,.085),.87*(Ft+1.222),.87*(s0.y-.153));if(Tt<.036)continue;const Ot=$t(j,j()<.24?2:0).multiplyScalar(k(j,.86,1.53)+.32*s0.y);if(_t(f,s0.x,s0.y,s0.z,k(j,.34,2.57),j()*6.28,j()*6.28,Tt,Ot),s0.y>1.13&&H0>.2&&F()<.012)for(let Rt=0;Rt<4;Rt++)_t(g,s0.x,s0.y,s0.z,F()*6,Rt*2.4,F()*6,.036,new Gt(.87,.081,.018))}}const r0=gt(23302196),I0=Ls.lamp,f0=l.geo.getAttribute("position");for(const[U0,H0,ct]of[[1.076,-1.134,.18],[1.19,-1.108,.27],[1.29,-1.148,.14],[1.71,-1.124,.22],[1.832,-1.123,.32],[1.97,-1.095,.21]])for(let Mt=0;Mt<46;Mt++){const[Dt,Ft]=c0(Fe,U0+k(r0,-.036,.036),H0+k(r0,-.018,.018)),Tt=k(r0,.54,1.18)*ct;Ln.set(-k(r0,.16,1.08),2.4*Mt,k(r0,-.3,.3),"YXZ"),on.compose(b1.set(Dt,.104,Ft),Cn.setFromEuler(Ln),sn.setScalar(Tt));let Ot=!0;for(let Rt=0;Rt<f0.count;Rt++){s0.fromBufferAttribute(f0,Rt).applyMatrix4(on);const[Xt,te]=Pt(Fe,s0.x,s0.z),Kt=.094*Tt*Math.abs(f0.getY(Rt));if(te-Kt<-1.239||te+Kt>-.856||Math.hypot(Xt-I0.s,te-I0.o)<.096+Kt||s0.y-Kt<.168&&(Xt-Kt<.982||te-Kt<-1.218||te+Kt>-1.032)){Ot=!1;break}}Ot&&l.add(on,$t(r0,2).multiplyScalar(k(r0,.71,1.85)))}const D0=gt(2265067);for(let U0=0;U0<24;U0++){const[H0,ct]=c0(Fe,1.143+k(D0,-.012,.012),-1.541+k(D0,-.012,.012)),Mt=k(D0,.19,1.03);_t(l,H0,-.001,ct,-Mt,.55+k(D0,-.23,.305),k(D0,-.09,.09),k(D0,.073,.114)+.033*Mt,$t(D0,2).multiplyScalar(k(D0,.82,1.68)))}const Z0=(U0,H0,ct)=>{const[Mt,Dt]=c0(Fe,U0,H0);return new a0(Mt,ct,Dt)},V0=gt(22872330),z0=new a0,u0=(U0,H0,ct,Mt)=>E(U0.x,U0.y,U0.z,H0.x,H0.y,H0.z,ct,Mt),P0=[1.848,-1.073,1.288];let q0=Z0(1.88,-1.146,.096);for(const[U0,H0,ct,Mt]of[[1.831,-1.114,.39,.12],[1.879,-1.096,.75,.25],[1.809,-1.112,1.013,.19],[...P0,.41],[1.761,-1.031,1.552,.17],[1.923,-1.079,1.758,.26]]){const Dt=Z0(U0,H0,ct);u0(q0,Dt,.015,.011),q0=Dt;for(let Ft=0;Ft<4;Ft++){const Tt=U0-Mt*(1-.45*Ft),Ot=Ft===0?-.963:k(V0,-1.09,-.976),Rt=Z0(Tt,Ot,ct+k(V0,-.075,.156));u0(Dt,Rt,.007,.003);for(let Xt=0;Xt<Math.round(48*T);Xt++)z0.lerpVectors(Dt,Rt,V0()),_t(h,z0.x,z0.y,z0.z,V0()*3,2.4*Xt,V0()*6,k(V0,.038,.081),$t(V0).multiplyScalar(k(V0,.92,1.64)));if(Ft===0&&(ct<.4||ct>1.2))for(let Xt=0;Xt<9;Xt++)z0.lerpVectors(Dt,Rt,k(V0,.7,1)),_t(g,z0.x,z0.y,z0.z,2.4*Xt,V0()*6,V0()*6,k(V0,.023,.043),new Gt(.92,k(V0,.035,.14),.012))}}const T0=gt(22872358),A0=(U0,H0,ct,Mt=1)=>{const Dt=new a0,Ft=new a0,Tt=new a0,Ot=new a0,Rt=new a0,Xt=new Ye;let te=T0()*Math.PI;for(const[Kt,ne,le]of H0){const ve=Z0(Kt,ne,le);u0(U0,ve,ct,.76*ct),ct*=.76,Dt.subVectors(ve,U0).normalize();const he=.011/(T*U0.distanceTo(ve));for(let be=he*T0();be<1;be+=he*k(T0,.49,1.69)){z0.lerpVectors(U0,ve,be),te+=k(T0,.88,2.18),Ft.set(0,1,0),Math.abs(Dt.y)>.93&&Ft.set(1,0,0),Ft.cross(Dt).normalize().applyAxisAngle(Dt,te);const eo=Mt*k(T0,.039,.067)*(.83+Math.min(.25,55*ct));for(const Po of[-1,1]){Tt.copy(Ft).multiplyScalar(Po).applyAxisAngle(Dt,k(T0,-.35,.35)),Tt.addScaledVector(Dt,k(T0,.16,.85)),Tt.y+=k(T0,-.24,.42),Tt.normalize(),Ot.crossVectors(Tt,Dt).normalize().applyAxisAngle(Tt,k(T0,-.89,.89)),Xt.makeBasis(Ot,Tt,Rt.crossVectors(Ot,Tt)),Xt.scale(Rt.setScalar(eo*k(T0,.72,1.07))).setPosition(z0);const rs=$t(T0,T0()<.3?2:0).multiplyScalar(k(T0,.79,1.53));h.add(Xt,rs)}}U0=ve}return U0},R0=A0(Z0(...P0),[[1.807,-1.274,1.372],[1.752,-1.483,1.318],[1.672,-1.627,1.263]],.008),O0=A0(R0,[[1.559,-1.551,1.168],[1.561,-1.464,1.029]],.005),mt=A0(R0,[[1.713,-1.636,1.093],[1.672,-1.616,.925]],.003);A0(O0,[[1.511,-1.397,.958],[1.423,-1.367,.892]],.003),A0(O0,[[1.559,-1.566,.907],[1.574,-1.533,.734]],.003);const J0=A0(Z0(1.831,-1.114,.39),[[1.697,-1.119,.305],[1.618,-1.235,.352],[1.575,-1.316,.344],[1.479,-1.335,.314]],.006,.68),ft=A0(J0,[[1.323,-1.29,.289],[1.217,-1.283,.34]],.004);A0(J0,[[1.409,-1.422,.364],[1.295,-1.478,.298]],.003),A0(J0,[[1.606,-1.394,.396],[1.571,-1.411,.471]],.003),A0(ft,[[1.113,-1.236,.287],[1.067,-1.141,.277]],.003),A0(ft,[[1.177,-1.403,.337],[1.119,-1.488,.279]],.003),A0(ft,[[1.265,-1.169,.366],[1.319,-1.109,.313]],.003),A0(mt,[[1.686,-1.629,.821],[1.727,-1.606,.666]],.002),A0(mt,[[1.554,-1.54,.793],[1.531,-1.454,.692]],.002)}for(const j of ma){const[F,X,e0,$]=j;for(let n0=0;n0<3800*T;n0++){const s0=c(),r0=c(),I0=P0=>(1-r0)*(F[P0]+(X[P0]-F[P0])*s0)+r0*($[P0]+(e0[P0]-$[P0])*s0),f0=I0(0),D0=I0(1),Z0=k(c,-.38,.38),V0=c()*6.28,z0=k(c,.035,.076),u0=$t(c,2);Math.hypot(f0+154.68,D0-61.42)<.445||_t(v,f0,.098,D0,Z0,V0,0,z0,u0)}}{const j=gt(23422539);for(let F=0;F<3;F++){const X=F*2.4;for(let e0=0;e0<5;e0++){const $=X+k(j,-.35,.39),n0=.094+.016*e0+k(j,-.007,.007),s0=new Oo(1,0);s0.scale(k(j,.013,.027),k(j,.007,.014),k(j,.021,.043)),s0.rotateY($+k(j,-.82,.82)),s0.translate(ht+n0*Math.sin($),.095,Y0+n0*Math.cos($)),w.push(s0)}}for(let F=0;F<37;F++){const X=j()*Math.PI*2,e0=k(j,.137,.257),$=ht+e0*Math.sin(X),n0=Y0+e0*Math.cos(X),s0=j()<.39,r0=Math.floor(k(j,3,8));for(let I0=0;I0<r0;I0++){const f0=s0?new Gt(.29,.19,.058):$t(j,2),D0=k(j,.022,.047);Ln.set(k(j,.43,1.26),X+I0*2.4,k(j,-.21,.21),"YXZ"),b1.set($+k(j,-.009,.009),.097,n0+k(j,-.009,.009)),sn.set(D0*k(j,1.55,2.65),D0,D0),v.add(on.compose(b1,Cn.setFromEuler(Ln),sn),f0.multiplyScalar(k(j,.61,1.32)))}}}for(const j of[-1,1]){const[F,X]=c0(Te,-1.55,j*1.34);for(let n0=0;n0<24;n0++)_t(d,F,Qt+.08,X,-k(F0,.14,.83),n0*2.4,0,k(F0,.65,1.42),$t(F0,0));const[e0,$]=c0(Te,Mo-1.65,j*.83);b.obox(e0,$,1,0,.013,.013,2.82,3.46),D(e0,2.78,$,.36,325,1,h,.075);for(let n0=0;n0<6;n0++){const s0=n0*2.39;for(let r0=0;r0<11;r0++)_t(h,e0+Math.cos(s0)*.22,2.73-r0*.05,$+Math.sin(s0)*.22,2.1,s0+r0,0,.135,$t(F0,0))}}st(-122.57,81.95,7.1),It(-138.07,82.45,4.3,2.2,!0),It(-142.07,86.45,5.7,3.4,!1),It(-139.07,98.45,5.5,2.6,!1);for(const[j,F]of[[-138.53,90.98],[-138,92.04],[-137.45,93.42]])o0(j,F,2.6);y0(-137.88,92.2,-134.84,98.71,1.44,.8);for(let j=0;j<32;j++){const F=j/32,X=-138.39+F*3.68,e0=90.36+F*8.22;D(X,k(F0,1.27,1.48),e0,k(F0,.21,.32),90,1,h,.085,{col:()=>new Gt(.71,.024,.04),frac:.085,sc:g,size:.057})}y0(-134.96,98.59,-136.61,99.59,1.42,.66);for(let j=0;j<9;j++)D(-134.95-j*.2,1.37,98.66+j*.12,.235,80,1,h,.08,{col:()=>new Gt(.71,.024,.04),frac:.09,sc:g,size:.055});const C0=K0();y0(-135.95,83.3,-125,82.1,1.15,.65),y0(-124.9,82.1,-118.3,83.5,1.14,.69),C0(),y0(-118.2,86.22,-117.1,93.57,1.04,.85);const et=K0();y0(-118.6,94.7,-127.7,100.67,.87,.62,.74),et();for(const[j,F]of[[-123.85,81.3],[-121.22,81.9],[-118.35,87.51],[-118.17,88.23]])o0(j,F,2.38);const tt=K0();It(-112.4,84.9,5.7,3.3,!1),st(-111.8,89.3,8.7),dt(-115.2,86.8,5.4),tt();const zt=gt(23612202);for(const j of[-1,1]){const F=(s0,r0,I0)=>{const[f0,D0]=c0(St,Oe.a0+s0,j*r0);return[f0,yt+I0,D0]},X=F(.58,1.18,0),e0=F(.26,1.09,1.19),$=F(.205,.99,2.28);E(...X,...e0,.031,.019),E(...e0,...$,.019,.013);const n0=j>0?6:3;for(let s0=0;s0<n0;s0++){const r0=.24+.77*s0/(n0-1),I0=j>0&&(s0===2||s0===4||s0===5),f0=F(.095,r0+.08,2.47+zt()*.055),D0=F(-.21,r0,I0?2.74+zt()*.26:2.45+zt()*.12);E(...$,...f0,.01,.007),E(...f0,...D0,.007,.004);const Z0=F(-.25,r0-.08,D0[1]-yt-.16);E(...D0,...Z0,.004,.002);for(const[V0,z0]of[[f0,D0],[D0,Z0]])for(let u0=0;u0<29*T;u0++){const P0=zt(),q0=V0[0]+P0*(z0[0]-V0[0]),T0=V0[1]+P0*(z0[1]-V0[1]),A0=V0[2]+P0*(z0[2]-V0[2]);_t(h,q0,T0,A0,zt()*3,u0*2.4,zt()*6,k(zt,.064,.125),$t(zt,1).multiplyScalar(k(zt,.78,1.68))),I0&&u0%4===0&&_t(p,q0,T0,A0,zt()*6,zt()*6,zt()*6,.078,ws(zt))}}}const me=gt(2361),xe=(j,F,X=.065)=>{const[e0,$]=c0(St,Oe.a1-X,j);return[e0,yt+F,$]},fe=xe(-.74,.65),Wt=xe(-.49,1.06);E(...xe(-1.09,0,.2),...fe,.026,.018),E(...fe,...Wt,.018,.012);for(const j of[-.96,-.69,-.38,-.16,.31,.72,.94]){const F=xe(j*.78-.13,k(me,1.43,1.89)),X=xe(j,k(me,1.94,2.24),.1);E(...Wt,...F,.008,.005),E(...F,...X,.005,.002);for(let e0=0;e0<42*T;e0++){const $=me(),n0=F[0]+$*(X[0]-F[0]),s0=F[1]+$*(X[1]-F[1]),r0=F[2]+$*(X[2]-F[2]);_t(h,n0,s0,r0,me()*3,e0*2.4,me()*6,k(me,.055,.098),$t(me,1))}}const Ut=(j,F,X,e0,$,n0,s0)=>{const r0=F<0||j<0,I0=r0?.138:.385,f0=gt(s0),D0=new Oo(1,3),Z0=D0.getAttribute("position"),V0=q0=>Math.sign(q0)*Math.pow(Math.abs(q0),r0?.47:.86),z0=I0+$*.42;for(let q0=0;q0<Z0.count;q0++){const T0=Z0.getX(q0),A0=Z0.getY(q0),R0=Z0.getZ(q0),O0=Math.sin(8*T0+4*A0+12*R0+s0),mt=F+e0*V0(R0),[J0,ft]=c0(w0,-j+X*V0(T0)+.0101*mt,mt);Z0.setXYZ(q0,J0,z0+$*V0(A0)*(.58+.045*O0),ft)}D0.computeVertexNormals(),x.push(D0);const u0=new a0,P0=new a0;for(let q0=0;q0<n0*T;q0++){const T0=3*Math.floor(f0()*Z0.count/3);if(u0.fromBufferAttribute(Z0,T0).lerp(P0.fromBufferAttribute(Z0,T0+1),f0()),u0.lerp(P0.fromBufferAttribute(Z0,T0+2),1-Math.sqrt(f0())),u0.y<(r0?.198:I0+.004))continue;const A0=ee.smoothstep(u0.y,z0,I0+$),R0=$t(f0,1).multiplyScalar(k(f0,.65,1.28)+.46*A0);r0||R0.multiplyScalar(.68),R0.r*=1.18+.3*A0,_t(f,u0.x,u0.y,u0.z,k(f0,.25,1.82),q0*2.4,f0()*6.28,k(f0,.036,r0?.063:.074),R0)}};Ut(1.128,-1.347,.162,.382,.235,2950,28001),Ut(1.38,-1.128,.205,.161,.224,1820,28002),Ut(1.17,1.27,.16,.22,.13,400,29671),Ut(1.46,1.55,.21,.18,.16,460,29672),Ut(1.23,1.91,.19,.22,.19,510,29673);for(const[j,[F,X,e0,$]]of[[-1.33,.28,.121,.214],[-.94,.225,.133,.228],[-.55,.3,.141,.239],[-.09,.29,.117,.217],[.32,.23,.129,.215],[.77,.32,.134,.225],[1.27,.32,.12,.205]].entries())Ut(-1.15,F,e0,X,$,610,21970+j);const se=gt(2197),de=gt(2799),Se=[],Ae=(j,F,X)=>{const[e0,$]=c0(w0,j+.0101*F,F);return new a0(e0,X,$)},ke=(j,F,X)=>{E(j.x,j.y,j.z,F.x,F.y,F.z,X?.005:.009,.002,X?S:Se);const e0=new a0,$=Math.round((X?16:24)*T);for(let n0=0;n0<$;n0++){e0.lerpVectors(j,F,.09+.91*(n0+1)/$);const s0=X?k(de,.22,1.44):k(de,1.32,2.68),r0=X?k(de,.031,.068):k(de,.075,.148),I0=$t(de,1).multiplyScalar(k(de,.54,1.26));X?I0.multiply(new Gt(1.74,1.11,1.44)):I0.multiply(new Gt(1.48,1.23,1.06)),_t(X?f:h,e0.x,e0.y,e0.z,s0,2.4*n0,de()*6.28,r0,I0)}};for(let j=0;j<28;j++){const F=-1.53+j*.112,X=Ae(1.15,F,.115),e0=Ae(k(se,1.1,1.19),F,k(se,.19,.28));E(X.x,X.y,X.z,e0.x,e0.y,e0.z,.014,.009);for(let $=0;$<6;$++){const n0=Ae(k(se,1.01,1.3),F+k(se,-.096,.096),k(se,.34,.43)+.027*Math.cos(j*.45));ke(e0,n0,!0)}}const $e=j=>Q(j.map(([F,X,e0,$])=>{const n0=Ae(F,X,e0),[s0,r0]=Pt(St,n0.x,n0.z);return[s0,r0,e0,$]}),Se),io=[$e([[1.612,-.787,.085,.092],[1.607,-.796,.138,.085],[1.586,-.814,.235,.062],[1.594,-.846,.36,.057],[1.57,-.87,.62,.05],[1.55,-.76,1.07,.056],[1.61,-.89,1.38,.036],[1.64,-1.23,1.57,.021],[1.59,-1.55,1.66,.009]]),$e([[1.628,-.965,.09,.063],[1.632,-.974,.138,.058],[1.65,-.976,.217,.044],[1.643,-1.002,.33,.041],[1.65,-1.01,.48,.039],[1.62,-.84,.91,.042],[1.59,-.62,1.24,.037],[1.64,-.21,1.42,.028],[1.62,.36,1.29,.019],[1.66,.85,1.59,.014],[1.61,1.29,1.51,.007]])];$e([[1.58,-.82,.27,.018],[1.529,-.78,.163,.029],[1.45,-.74,.113,.008]]),$e([[1.59,-.82,.238,.016],[1.627,-.727,.149,.022],[1.66,-.66,.108,.006]]),$e([[1.65,-.986,.231,.012],[1.594,-1.033,.154,.022],[1.519,-1.062,.108,.007]]),$e([[1.65,-.977,.207,.014],[1.701,-.948,.15,.019],[1.744,-.92,.106,.006]]);const Xe=gt(21972799);for(const[j,F]of io.entries()){const X=j===0?11:31;for(let e0=0;e0<X;e0++){const $=F.getPointAt((j===0?.59:.38)+(j===0?.41:.62)*e0/(X-1)),[n0,s0]=Pt(w0,$.x,$.z),r0=Ae(k(se,1.38,1.66),s0+k(se,-.13,.13),$.y+k(se,-.33,.26));ke($,r0,!1);const I0=$.clone().lerp(r0,.64);ke(I0,Ae(n0-.0101*s0-.12,s0+k(se,-.16,.16),r0.y+.14),!1);const f0=2+Math.floor(4*Xe());for(let D0=0;D0<f0;D0++){const Z0=$.clone().lerp(r0,k(Xe,.22,.98)),V0=Ae(k(Xe,1.26,1.62),s0+k(Xe,-.12,.12),Z0.y+k(Xe,-.23,.09));ke(Z0,V0,!1)}}}{const j=ta.walls.find(z0=>z0.id===Ls.sign.wall),[F,X]=j.points,e0=Jt(F,[X[0]-F[0],X[1]-F[1]]),$=(z0,u0,P0)=>{const[q0,T0]=c0(e0,z0,-j.thickness/2-P0);return new a0(q0,u0,T0)},n0=gt(23422286),s0=gt(22862342),r0=(z0,u0,P0,q0,T0)=>{E(z0.x,z0.y,z0.z,u0.x,u0.y,u0.z,P0,q0);const A0=new a0;for(let R0=0;R0<Math.round(T0*T);R0++){A0.lerpVectors(z0,u0,n0());const O0=$t(n0,1).multiplyScalar(k(n0,.85,1.72));_t(h,A0.x,A0.y,A0.z,k(n0,.44,2.62),R0*2.4,k(n0,-.8,.8),k(n0,.041,.083),O0)}},I0=$(1.76,.064,.29),f0=$(1.65,.52,.139),D0=$(1.71,.93,.115),Z0=$(1.44,1.34,.136);r0(I0,f0,.026,.019,8),r0(f0,D0,.019,.014,16),r0(D0,Z0,.014,.009,25);const V0=[[Z0,[[1.18,1.42],[.92,1.38],[.66,1.49],[.46,1.51],[.26,1.43]]],[Z0,[[1.23,1.24],[.95,1.3],[.62,1.25],[.41,1.18],[.22,1.08]]],[D0,[[1.35,.84],[1.12,.87],[.92,.76],[.58,.69]]],[f0,[[1.42,.62],[1.15,.6],[.94,.52]]]];for(const[z0,u0]of V0){let P0=z0;for(const[q0,[T0,A0]]of u0.entries()){const R0=$(T0,A0,k(n0,.11,.195));r0(P0,R0,.009-.0014*q0,.006-.001*q0,q0===0?19:10);const O0=$(T0+.04,A0+k(n0,-.07,.054),k(n0,.2,.26));r0(R0,O0,.003,.001,12);const mt=A0>1?5:3;for(let J0=0;J0<mt;J0++){const ft=P0.clone().lerp(R0,(J0+.5)/mt),[U0]=Pt(e0,ft.x,ft.z),H0=$(U0+k(s0,-.035,.075),Math.min(1.51,ft.y+k(s0,-.108,.072)),k(s0,.206,.312));r0(ft,H0,.003,.001,29)}P0=R0}}for(let z0=0;z0<52;z0++){const u0=$(k(n0,1.42,1.95),.07,k(n0,.255,.36)),P0=$(k(n0,1.16,2.17),k(n0,.24,.56),k(n0,.15,.56));r0(u0,P0,.007,.002,23)}}{const j=gt(228719),F=gt(228759),X=new Oo(1,2),e0=X.getAttribute("position"),$=z0=>Math.sign(z0)*Math.pow(Math.abs(z0),.65);for(let z0=0;z0<e0.count;z0++){const u0=$(e0.getX(z0)),P0=$(e0.getY(z0)),q0=$(e0.getZ(z0)),[T0,A0]=c0(j0,-1.014+.29*u0,-.952+.052*q0),R0=.348-.045*u0+.014*Math.sin(7*u0+3*q0);e0.setXYZ(z0,T0,.052+(.5+.5*P0)*(R0-.052),A0)}X.computeVertexNormals(),x.push(X);for(const[z0,u0]of[[-.756,.304],[-.851,.337],[-1.024,.356],[-1.149,.378],[-1.26,.37]])for(let P0=0;P0<9;P0++){const[q0,T0]=c0(j0,z0+k(j,-.021,.021),k(j,-.974,-.935)),A0=P0%3-1,[R0,O0]=c0(j0,z0+k(j,-.038,.043),-.948+A0*.047+k(j,-.013,.013)),mt=u0+k(j,-.032,.023)-.022*Math.abs(A0);E(q0,0,T0,R0,mt,O0,.003,.001);for(let J0=0;J0<3;J0++)_t(h,R0,mt,O0,k(j,.46,1.37),P0*1.84+J0*2.14,k(j,-.49,.49),k(j,.029,.048),$t(j,2))}const n0=new is,s0=new a0,r0=new a0,I0=new a0,f0=new a0,D0=new a0,Z0=new Ye,V0=gt(228764);for(let z0=0;z0<e0.count;z0+=3){n0.setFromAttributeAndIndices(e0,z0,z0+1,z0+2).getNormal(r0);const u0=-r0.x*j0.cx-r0.z*j0.cz,P0=r0.x*j0.ax+r0.z*j0.az,q0=Math.max(.09,u0,-P0,.87*r0.y),T0=Math.floor(5400*Math.sqrt(T)*n0.getArea()*q0+F());for(let A0=0;A0<T0;A0++){s0.lerpVectors(n0.a,n0.b,F()).lerp(n0.c,1-Math.sqrt(F()));const R0=s0.y<.177;if(R0&&(s0.y<.074||u0<.15))continue;const O0=R0?V0:F;I0.set(0,1,0),Math.abs(r0.y)>.95&&I0.set(1,0,0),I0.cross(r0).normalize().applyAxisAngle(r0,O0()*6.28).addScaledVector(r0,k(O0,.29,.96)).normalize(),f0.crossVectors(I0,r0).normalize().applyAxisAngle(I0,k(O0,-.64,.64)),Z0.makeBasis(f0,I0,D0.crossVectors(f0,I0));const[mt,J0]=Pt(j0,s0.x,s0.z),ft=Math.min(k(O0,.037,.059),.88*(mt+1.356),.88*(-.818-J0)),U0=$t(O0,2).multiplyScalar(k(O0,.65,1.31)+.48*ee.smoothstep(s0.y,.21,.39));U0.r*=1.23,U0.b*=.63,h.add(Z0.scale(D0.setScalar(ft)).setPosition(s0),U0)}}}{const j=gt(23582367),F=gt(21962245),X=(u0,P0,q0)=>{const[T0,A0]=c0(j0,u0,P0);return new a0(T0,q0,A0)},e0=u0=>{Q(u0.map(([A0,R0,O0,mt])=>{const[J0,ft]=Pt(St,...c0(j0,A0,R0));return[J0,ft,O0,mt]}),Se);const[P0,q0,T0]=u0[u0.length-1];return X(P0,q0,T0)},$=(u0,P0,q0,T0)=>E(u0.x,u0.y,u0.z,P0.x,P0.y,P0.z,q0,T0,Se);e0([[-1.35,.53,-.035,.072],[-1.354,.54,.18,.052],[-1.39,.49,.85,.043],[-1.36,.56,1.45,.038],[-1.45,.55,2.12,.045]]);const n0=e0([[-1.45,.55,2.12,.036],[-1.33,.56,2.36,.029],[-1.05,.47,2.66,.021]]),s0=e0([[-1.45,.55,2.12,.038],[-1.59,.63,2.43,.03],[-1.82,.65,2.85,.021]]),r0=e0([[-1.45,.55,2.12,.029],[-1.41,.67,2.53,.023],[-1.53,.87,3.08,.016]]),I0=[[n0,-.862,.51,2.72],[n0,-.96,.73,2.98],[n0,-1.18,.64,3.18],[n0,-1.29,.91,2.92],[n0,-1.33,.37,3.14],[r0,-1.13,1.09,3.22],[r0,-1.39,.82,3.435],[r0,-1.63,.51,3.43],[r0,-1.71,1.1,3.16],[r0,-1.89,.81,3.448],[s0,-1.66,.56,2.81],[s0,-1.93,.42,3.15],[s0,-2.18,.59,3.01],[s0,-2.12,.88,3.31],[s0,-2.02,1.09,2.94],[s0,-1.99,.56,2.76],[n0,-1.21,.65,2.635],[r0,-1.66,.69,3.2],[s0,-1.99,.59,3.3]],f0=new a0;for(const[u0,P0,q0,T0]of I0){const A0=X(P0,q0,T0);$(u0,A0,k(j,.009,.015),.006);for(let R0=0;R0<12;R0++){const O0=R0*2.4+k(j,-.44,.44),mt=k(j,.072,.213),J0=u0.clone().lerp(A0,k(j,.26,.98)),ft=T0+k(j,-.12,.186),U0=Math.max(Math.min(ft,J0.y)<2.98?.444:.22,q0+mt*Math.cos(O0)),H0=X(P0+mt*Math.sin(O0),U0,ft);$(J0,H0,.004,.002);const ct=ee.smoothstep(ft,2.68,3.49),Mt=Math.round(42*T);for(let Dt=0;Dt<Mt;Dt++){const Ft=Math.sqrt((Dt+F())/Mt);f0.lerpVectors(J0,H0,Ft);const Tt=ct*Ft,Ot=$t(F,F()<.39+.61*Tt?2:1).multiplyScalar(k(F,.73,1.48)+Tt*1.17);Ot.r*=1.05+.51*Tt,_t(h,f0.x,f0.y,f0.z,k(F,.38,2.65)-.29*Tt,O0+2.4*Dt,F()*6.28,k(F,.05,.091),Ot)}}}const D0=X(-1.64,.36,3.124),Z0=X(-1.48,-.05,3.018),V0=X(-1.454,-.247,2.862);$(r0,D0,.014,.011),$(D0,Z0,.011,.009),$(Z0,V0,.009,.008);const z0=gt(21962248);for(const[u0,P0,q0,T0]of[[-1.21,-.246,2.775,.159],[-1.336,-.291,2.563,.142],[-1.634,-.258,2.649,.148],[-1.716,-.274,2.761,.142],[-1.153,-.264,2.647,.114],[-1.544,-.234,2.777,.166]]){const A0=X(u0,P0,q0);$(V0,A0,.007,.004);for(let R0=0;R0<7;R0++){const O0=2.4*R0,mt=V0.clone().lerp(A0,k(z0,.31,.98)),J0=X(u0+T0*Math.cos(O0),P0+.038*Math.sin(O0),q0+k(z0,-.107,.073));$(mt,J0,.003,.0015);const ft=Math.round(34*T);for(let U0=0;U0<ft;U0++){f0.lerpVectors(mt,J0,Math.sqrt((U0+z0())/ft));const H0=$t(z0,z0()<.39?2:1).multiplyScalar(k(z0,.73,1.48));_t(h,f0.x,f0.y,f0.z,k(z0,.87,2.73),O0+U0*2.4,z0()*6.28,k(z0,.043,.079),H0)}}}}{const j=gt(21962287),F=gt(22872197),X=(V0,z0,u0)=>{const[P0,q0]=c0(j0,V0,-u0);return new a0(P0,z0,q0)},e0=(V0,z0,u0,P0)=>E(V0.x,V0.y,V0.z,z0.x,z0.y,z0.z,u0,P0),$=X(1.13,.31,.34),n0=X(1.19,1.39,.27),s0=X(1.04,1.67,.236),r0=X(.82,2.08,.268);e0($,n0,.032,.022),e0(n0,s0,.022,.016),e0(s0,r0,.016,.011);const I0=[[r0,[[.73,2.39],[.54,2.61],[.31,2.68],[.09,2.63],[-.12,2.73],[-.39,2.67]]],[r0,[[.93,2.33],[1.19,2.46],[1.43,2.52],[1.77,2.41]]],[s0,[[.81,1.92],[.69,1.86],[.65,1.61]]],[n0,[[1.41,1.63],[1.55,1.84],[1.84,1.98]]],[r0,[[.66,2.21],[.565,2.06],[.57,1.9],[.61,1.76]]],[r0,[[.76,2.33],[.62,2.51],[.37,2.58],[.06,2.58],[-.28,2.6],[-.63,2.49]]],[s0,[[1.32,1.84],[1.55,2.04],[1.71,2.16],[1.96,2.07]]]];for(const[V0,z0]of I0){let u0=V0;for(const[P0,[q0,T0]]of z0.entries()){const A0=X(q0,T0,k(j,.295,.359));e0(u0,A0,.011-.0015*P0,.009-.0014*P0);const R0=T0>2.3?10:4;for(let O0=0;O0<R0;O0++){const mt=u0.clone().lerp(A0,(O0+.5)/R0),J0=X(q0+k(j,-.018,.098),T0+k(j,Math.abs(q0)<.46?-.01:-.075,.132),k(j,.326,.459));e0(mt,J0,.004,.0018);const ft=new a0;for(let H0=0;H0<Math.round(9*T);H0++)ft.lerpVectors(mt,J0,F()),_t(h,ft.x,ft.y,ft.z,k(F,.42,2.41),H0*2.4,F()*6.28,k(F,.048,.103),$t(F,1));if(O0%4===0)continue;const U0=ws(F);for(let H0=0;H0<Math.round(13*T);H0++)ft.lerpVectors(mt,J0,k(F,.42,1)),_t(p,ft.x,ft.y,ft.z,F()*6,F()*6,F()*6,k(F,.027,.059),U0.clone().multiplyScalar(k(F,.65,1.34)))}u0=A0}}const f0=gt(228741),D0=gt(219641),Z0=[[r0,[[.71,2.27],[.53,2.48],[.29,2.58],[.03,2.63],[-.24,2.57],[-.48,2.55],[-.67,2.61],[-.86,2.49],[-1.03,2.34]]],[r0,[[1.02,2.24],[1.29,2.27],[1.53,2.41],[1.84,2.31]]],[s0,[[1.22,1.88],[1.44,2.11],[1.78,2.18]]],[s0,[[.87,1.78],[1.03,2.02],[1.26,2.16],[1.53,2.12]]],[r0,[[.96,2.31],[.88,2.56],[.69,2.62],[.47,2.65],[.24,2.68],[.014,2.59],[-.18,2.67],[-.42,2.65],[-.65,2.54]]],[r0,[[.61,2.34],[.49,2.52],[.23,2.56],[.04,2.57],[-.21,2.55],[-.43,2.56]]],[r0,[[.71,2.27],[.68,2.44],[.88,2.51],[1.07,2.44]]]];for(const[V0,z0]of Z0){let u0=V0;for(const[P0,q0]of z0){const T0=X(P0,q0,k(f0,.355,.452));e0(u0,T0,u0===V0?.016:.01,.007);for(let A0=0;A0<8;A0++){const R0=u0.clone().lerp(T0,(A0+.5)/8),[O0]=Pt(j0,R0.x,R0.z),mt=k(f0,-.132,.205),J0=X(O0+k(f0,-.094,.094),Math.max(Math.abs(O0)<.6?2.56:0,R0.y+mt),k(f0,.367,.592));e0(R0,J0,.004,.0015);const ft=new a0;for(let U0=0;U0<Math.round(24*T);U0++)ft.lerpVectors(R0,J0,D0()),_t(h,ft.x,ft.y,ft.z,k(D0,.32,2.7),U0*2.4,D0()*6,k(D0,.046,.091),$t(D0).multiplyScalar(k(D0,.86,1.72)));if(f0()<.17)for(let U0=0;U0<6;U0++)ft.lerpVectors(R0,J0,k(D0,.7,1)),_t(p,ft.x,ft.y,ft.z,D0()*6,D0()*6,D0()*6,k(D0,.026,.051),ws(D0))}u0=T0}}}{const j=gt(22872196),F=new Oo(1,7),X=F.getAttribute("position"),e0=u0=>Math.sign(u0)*Math.pow(Math.abs(u0),.58);for(let u0=0;u0<X.count;u0++){const P0=X.getX(u0),q0=X.getY(u0),T0=X.getZ(u0),A0=.014*Math.sin(13*P0+9*T0+8*q0),R0=e0(q0),O0=.068*Math.sin(5*P0+1.7*T0)+.044*Math.cos(8*T0-3*P0),mt=.86+.545*R0+(.5+.5*R0)*O0,J0=ee.smoothstep(R0,-.96,-.08),ft=ee.smoothstep(mt,.427,.62),U0=ft*ee.smoothstep(P0,-.14,.75),H0=1.145+.125*J0+e0(P0)*(.47+.111*J0+A0-.055*R0*R0)+U0*(.269-.062*R0+.026*Math.cos(8*T0+4*q0)),ct=-.56-.04*J0+e0(T0)*(.291+.024*J0+A0-.052*R0*R0)-ft*(.042+.029*Math.max(0,-T0))-.026*U0,[Mt,Dt]=c0(j0,H0,ct);X.setXYZ(u0,Mt,mt,Dt)}F.computeVertexNormals(),x.push(F);const $=new a0,n0=new a0,s0=u0=>{const P0=3*Math.floor(u0()*X.count/3);$.fromBufferAttribute(X,P0).lerp(n0.fromBufferAttribute(X,P0+1),u0()),$.lerp(n0.fromBufferAttribute(X,P0+2),1-Math.sqrt(u0()))};for(let u0=0;u0<Math.round(4900*T);u0++){if(s0(j),$.y<.522)continue;const P0=ee.smoothstep($.y,.34,1.4),q0=$t(j,2).multiplyScalar(k(j,.75,1.46)+P0*.69);_t(h,$.x,$.y,$.z,k(j,.12,2.36),u0*2.4,j()*6.28,k(j,.052,.082),q0)}const r0=gt(22872143);for(let u0=0;u0<38;u0++){const P0=.783+.835*(u0+r0())/38,q0=.303*ee.smoothstep(P0,1.4,1.61),[T0,A0]=c0(j0,P0,k(r0,-.909,-.849)),[R0,O0]=c0(j0,P0+q0+k(r0,-.07,.117),k(r0,-.995,-.944)),mt=k(r0,.524,.736),J0=.471;E(T0,.349,A0,T0,J0,A0,.006,.004),E(T0,J0,A0,R0,mt,O0,.004,.002);for(let ft=0;ft<Math.round(37*T);ft++){const U0=r0(),H0=$t(r0,r0()<.44?2:0).multiplyScalar(k(r0,.82,1.51));_t(f,T0+U0*(R0-T0),J0+U0*(mt-J0),A0+U0*(O0-A0),k(r0,.31,2.24),ft*2.4,r0()*6,Math.min(.82*(J0+U0*(mt-J0)-.425),k(r0,.043,.079)),H0)}}const I0=gt(25402196),f0=gt(21962286);for(let u0=0;u0<340;u0++){s0(f0);const[P0,q0]=Pt(j0,$.x,$.z);if($.y<.76||P0>.89||q0>-.51)continue;const[T0,A0]=c0(j0,Math.max(.592,P0-k(f0,.08,.175)),q0-.066),R0=$.y+k(f0,-.018,.131);E($.x,$.y,$.z,T0,R0,A0,.005,.002);for(let O0=0;O0<Math.round(15*T);O0++){const mt=f0();_t(f,$.x+(T0-$.x)*mt,$.y+(R0-$.y)*mt,$.z+(A0-$.z)*mt,k(f0,.27,2.1),O0*2.4,f0()*6,k(f0,.045,.073),$t(f0,2))}if(u0%2)for(let O0=0;O0<5;O0++)_t(f,T0,R0,A0,f0()*6,O0*2.4,f0()*6,k(f0,.023,.045),$t(I0,2))}const D0=gt(21962327);for(let u0=0;u0<192;u0++){s0(D0);const[P0,q0]=Pt(j0,$.x,$.z);if($.y<.55||q0>-.77&&$.y<1.25)continue;const[T0,A0]=c0(j0,P0+k(D0,-.024,.024),Math.max(-1.023,q0-(q0<-.77?.044:.016))),R0=$.y+k(D0,.012,.061);E($.x,$.y,$.z,T0,R0,A0,.004,.002);const O0=3+Math.floor(D0()*4),mt=q0<-.83&&P0>.89&&R0>.77&&R0<1.24&&(P0>1.58||u0%2===0),J0=Math.abs(P0-.85)<.035&&R0>1.3&&R0<1.4&&q0>-.86&&q0<-.68||Math.abs(P0-1.71)<.08&&R0>1.37&&q0>-.8&&q0<-.71;for(let ft=0;ft<O0;ft++){const U0=k(D0,.68,1.25),H0=mt?new Gt(.49*U0,.63*U0,.99*U0):$t(I0,2).multiplyScalar(U0);J0&&H0.setRGB(.42*U0,.56*U0,.95*U0),_t(mt?g:f,T0,R0,A0,k(D0,.15,2.45),ft*2.4+u0,D0()*6.28,k(D0,.021,.044),H0)}}const Z0=gt(22872146),V0=new u2,z0=new is;V0.direction.set(j0.cx,0,j0.cz);for(const[u0,P0]of[[1.84,.6],[1.79,.7],[1.57,.89],[1.41,1.06],[1.32,1.19],[1.24,.994],[1.15,.814],[1.04,1.117],[.96,1.02],[.891,1.093],[.803,.986],[.776,.575]]){const[q0,T0]=c0(j0,u0+k(Z0,-.036,.051),-1.12);V0.origin.set(q0,P0-.052,T0);let A0=1/0;for(let J0=0;J0<X.count;J0+=3)z0.setFromAttributeAndIndices(X,J0,J0+1,J0+2),V0.intersectTriangle(z0.a,z0.b,z0.c,!1,n0)&&(A0=Math.min(A0,n0.distanceTo(V0.origin)));if(!Number.isFinite(A0))continue;V0.at(A0,$);const[R0,O0]=c0(j0,u0,k(Z0,-1.026,-1.011));E($.x,$.y,$.z,R0,P0,O0,.0038,.002);for(let J0=0;J0<8;J0++){const ft=(J0+Z0())*.096,U0=$t(Z0,2).multiplyScalar(k(Z0,.83,1.38));_t(f,$.x+ft*(R0-$.x),$.y+ft*(P0-$.y),$.z+ft*(O0-$.z),k(Z0,.33,2.18),J0*2.4,Z0()*6,k(Z0,.029,.046),U0)}const mt=4+Math.floor(4*Z0());for(let J0=0;J0<mt;J0++){const ft=2.4*J0,U0=.025*Math.sqrt(J0/mt),[H0,ct]=c0(j0,u0+U0*Math.cos(ft),-1.036),Mt=P0+U0*Math.sin(ft);E(R0,P0,O0,H0,Mt,ct,.0016,.001);const Dt=k(Z0,.89,1.38);_t(g,H0,Mt,ct,k(Z0,.69,1.84),k(Z0,-.43,1.44),ft,k(Z0,.016,.027),new Gt(.46*Dt,.61*Dt,1.04*Dt))}}}{const j=j0,F=gt(21962287),X=gt(2287591),e0=new Oo(1,4),$=e0.getAttribute("position"),n0=P0=>Math.sign(P0)*Math.pow(Math.abs(P0),.66);for(let P0=0;P0<$.count;P0++){const q0=$.getX(P0),T0=$.getY(P0),A0=$.getZ(P0),R0=.018*Math.sin(7*q0+9*A0+5*T0),O0=1-.24*ee.smoothstep(T0,-.36,.91),[mt,J0]=c0(j,-1-.035*T0+n0(q0)*(.251+R0)*O0,-.43+n0(A0)*(.134+R0)*O0);$.setXYZ(P0,mt,.815+n0(T0)*(.462+R0)-.044*q0+.028*A0,J0)}e0.computeVertexNormals(),x.push(e0);const s0=e0.getAttribute("normal"),r0=new a0,I0=new a0,f0=new a0,D0=new a0,Z0=new a0,V0=new a0,z0=new Ye,u0=new is;for(let P0=0;P0<$.count;P0+=3){u0.setFromAttributeAndIndices($,P0,P0+1,P0+2),f0.fromBufferAttribute(s0,P0);const q0=-f0.x*j.cx-f0.z*j.cz,T0=.18+.82*ee.smoothstep(q0,-.45,.68),A0=Math.floor(u0.getArea()*T0*2950*Math.sqrt(T)+F());for(let R0=0;R0<A0;R0++){if(r0.lerpVectors(u0.a,u0.b,F()).lerp(u0.c,1-Math.sqrt(F())),r0.y<.458)continue;D0.set(0,1,0),Math.abs(f0.y)>.94&&D0.set(1,0,0),D0.cross(f0).normalize().applyAxisAngle(f0,F()*Math.PI);const O0=ee.smoothstep(r0.y+k(F,-.108,.108),.68,1.32),mt=ee.smoothstep(.55*f0.y+.36*q0+k(X,-.42,.42),-.25,.93),J0=$t(F,2).multiplyScalar(k(F,.58,1.12)+.72*mt+.19*O0);J0.r*=1.08+.34*mt,J0.b*=.61,r0.y>1.17&&F()<.1&&J0.setRGB(.37,.13,.036);for(const ft of[-1,1]){Z0.copy(D0).multiplyScalar(ft).applyAxisAngle(f0,k(X,-.51,.51)).addScaledVector(f0,k(F,.26,1.08)),Z0.y+=k(F,-.27,.31)+.54*O0,Z0.normalize(),V0.crossVectors(Z0,f0).normalize().applyAxisAngle(Z0,k(F,-.78,.78)),z0.makeBasis(V0,Z0,I0.crossVectors(V0,Z0));const U0=k(F,.03,.051+.007*O0)*(.93+.18*mt)*ee.smoothstep(r0.y,.39,.49);z0.scale(I0.set(U0*k(X,.68,1.05),U0,U0)).setPosition(r0),f.add(z0,J0.clone().multiplyScalar(k(F,.64,1.26)))}}}}y0(-138.08,90.62,-137.92,92.25,1.44,.8);for(const j of H3)y0(...j.from,...j.to,j.height,j.depth);for(const{at:[j,F],radius:X,height:e0}of $3){const $=Math.max(2,Math.round((e0-X)/(X*.4)));for(let n0=0;n0<$;n0++)D(j,X*.8+(e0-X*1.65)*n0/($-1),F,X*(.88+.12*Math.sin(Math.PI*(n0+.6)/$)),230,0,h,.085);q.push({x:j,z:F,r:X*.8})}for(const j of O3)j.pollard?It(...j.at,j.height,j.crown,!0):X0(...j.at,j.height,j.crown,j.lean);const go=[h.build("leaves"),f.build("hedge-leaves"),d.build("big-leaves"),p.build("bougainvillea"),g.build("flowers"),u.build("fan-palms"),r.build("feather-palms"),i.build("feathery-trees"),l.build("blades"),v.build("lawn-tufts"),m.build("fallen-petals"),z.build("dry-leaves"),M.build("herbs"),x0.build("elena-straps")];if(b.vertexCount){const j=new Yt(b.build(),e.ironBlack);j.castShadow=!0,j.receiveShadow=!0,a.add(j)}for(const j of go)j&&a.add(j);const Uo=(j,F,X)=>{if(!j.length)return;const e0=hn(j),$=new Yt(e0,F);$.castShadow=!0,$.receiveShadow=!0,$.name=X,a.add($)};return Uo(S,e.bark,"trunks"),P.length&&Uo(P,ha(new Gt(.064,.055,.046),"elena-east-bark"),"elena-east-wood"),Se.push(...p0),Uo(Se,ha(new Gt(.31,.245,.18),"cervantes-trained-bark"),"cervantes-trained-wood"),Uo(A,e.palmBark,"palm-trunks"),Uo(G,e.foliageCore,"hedge-cores"),Uo(x,e.foliageCore,"foliage-cores"),Uo(w,e.soilMound,"soil-mounds"),{group:a,obstacles:q,emitters:I}}function hn(e){const o=[],t=[],s=[],n=[];for(const c of e){const h=(c.index,c),f=o.length/3,d=h.getAttribute("position"),p=h.getAttribute("normal"),g=h.getAttribute("uv");for(let u=0;u<d.count;u++)o.push(d.getX(u),d.getY(u),d.getZ(u)),p?t.push(p.getX(u),p.getY(u),p.getZ(u)):t.push(0,1,0),g?s.push(g.getX(u),g.getY(u)):s.push(0,0);if(h.index)for(let u=0;u<h.index.count;u++)n.push(h.index.getX(u)+f);else for(let u=0;u<d.count;u++)n.push(f+u);c.dispose()}const a=new Bo;return a.setAttribute("position",new Me(o,3)),a.setAttribute("normal",new Me(t,3)),a.setAttribute("uv",new Me(s,2)),a.setIndex(o.length/3>65535?new Vr(n,1):new Ur(n,1)),a.computeBoundingSphere(),a}let Ze=[],En=[];function Zo(e,o,t,s,n=28){const a=new Or(e.map(([c,h])=>new Re(c,h)),n);return a.translate(o,t,s),a}function yc(e,o,t=0){for(const s of jo)if(Us(s,e,o).d<=s.hw+t)return!0;for(const s of ho)if(xo(s,e,o,t))return!0;return e>Zt.x0-t&&e<Zt.x1+t&&o>Zt.z0-t&&o<Zt.z1+t}function fh(){const e=[];for(const t of jo)for(const s of n5(t,t.front))e.push([lo(s)]);e.push([lo(ye(St,-2.6,Do+.01,-Ct-.3,Ct+.3))]);for(const{side:t,bays:s}of Xn)for(const n of s)e.push([lo(ye(St,n-gn/2-.04,n+gn/2+.04,t*(Ct+.25),t*(Ct+P1+.12)))]);e.push([lo(ye(St,Ee.a0,Ee.a1,-Ee.hw,Ee.hw))]),e.push([lo(ye(St,Oe.a0-.01,Oe.a1+.3,-1.7-.32,Oe.hw+.32))]),e.push([lo(ye(Le,-1,So+1.05,-ge-.3,ge+.3))]),e.push([lo([[Zt.x0,Zt.z0],[Zt.x1,Zt.z0],[Zt.x1,Zt.z1],[Zt.x0,Zt.z1]])]);for(const t of ma)e.push([lo(t)]);e.push([lo(Cc)]),e.push([lo(ye(D1,-.4,4.55,-.6,.6))]),e.push([lo(ye(Te,-1.2,Mo+1.3,-1.65,1.65))]);const o=[];for(let t=0;t<20;t++)o.push([-145.08+Math.cos(t/20*Math.PI*2)*3.2,52.69+Math.sin(t/20*Math.PI*2)*3.2]);return e.push([lo(o)]),e}function lo(e){const o=e.map(n=>[n[0],n[1]]),t=o[0],s=o[o.length-1];return(t[0]!==s[0]||t[1]!==s[1])&&o.push([t[0],t[1]]),o}function Tr(e,o,t){for(const s of e){if(!We(o,t,s[0]))continue;let n=!1;for(let a=1;a<s.length;a++)We(o,t,s[a])&&(n=!0);if(!n)return!0}return!1}function cs(e){return(o,t,s,n,a,c,h)=>{const f=(t+s)/2,d=(n+a)/2,p=e.p[0]+e.d[0]*f+e.n[0]*d,g=e.p[1]+e.d[1]*f+e.n[1]*d;o.obox(p,g,e.d[0],e.d[1],Math.abs(s-t),Math.abs(a-n),c,h)}}function dh(e,o,t,s,n,a){const c=(r,l)=>[o.p[0]+o.d[0]*r+o.n[0]*l,o.p[1]+o.d[1]*r+o.n[1]*l],h=c(t,.02),f=c(s,.02),d=c(s,a),p=c(t,a),g=n-a*.38;e.awning.quad([h[0],n,h[1]],[p[0],g,p[1]],[d[0],g,d[1]],[f[0],n,f[1]]),e.awning.quad([p[0],g,p[1]],[p[0],g-.2,p[1]],[d[0],g-.2,d[1]],[d[0],g,d[1]]);const u=cs(o);for(const r of[t+.05,s-.05])u(e.ironB,r-.01,r+.01,0,a,g-.02,g)}function uh(e,o,t,s,n){const a=cs(o),c=n/2;ks(e,a,t,.85,s+.1,s+2.15),a(e.timberDark,t-c,t+c,0,.95,s-.12,s);for(const l of[t-c+.1,t,t+c-.1])a(e.timberDark,l-.05,l+.05,0,.85,s-.3,s-.12);a(e.timber,t-c,t+c,.88,.95,s+.95,s+1);for(let l=t-c+.04;l<=t+c-.03;l+=.12)a(e.ironB,l-.009,l+.009,.9,.92,s,s+.95);for(const l of[-1,1]){a(e.timber,t+l*c-.035,t+l*c+.035,0,.95,s+.95,s+1);for(let i=.08;i<.9;i+=.12)a(e.ironB,t+l*c-.009,t+l*c+.009,i-.009,i+.009,s,s+.95)}const h=(l,i)=>[o.p[0]+o.d[0]*l+o.n[0]*i,o.p[1]+o.d[1]*l+o.n[1]*i],f=s+2.55,d=h(t-c-.15,0),p=h(t+c+.15,0),g=h(t+c+.15,1.15),u=h(t-c-.15,1.15),r=Math.hypot(1.15,.42);e.roof.quadUV([u[0],f-.42,u[1]],[g[0],f-.42,g[1]],[p[0],f,p[1]],[d[0],f,d[1]],[0,0],[n+.3,0],[n+.3,r],[0,r]),e.soffit.quad([d[0],f-.05,d[1]],[p[0],f-.05,p[1]],[g[0],f-.46,g[1]],[u[0],f-.46,u[1]]),a(e.terra,t-c-.15,t+c+.15,1.08,1.15,f-.5,f-.42);for(const l of[-1,1])a(e.timberDark,t+l*(c+.05)-.05,t+l*(c+.05)+.05,0,1.05,f-.5,f-.42),a(e.timberDark,t+l*(c+.05)-.04,t+l*(c+.05)+.04,0,.08,f-1.1,f-.42)}function ph(){const e=document.createElement("canvas");e.width=e.height=128;const o=e.getContext("2d");o.fillStyle="#eee0c3",o.fillRect(0,0,128,128),o.fillStyle=o.strokeStyle="#142354",o.lineJoin=o.lineCap="round",o.fill(new Path2D("M37 91 Q30 78 43 69 L53 63 Q46 48 58 42 L55 31 L67 33 L74 26 L83 31 L96 31 L95 40 L83 44 L84 54 L74 56 Q65 66 67 76 L57 89 L51 99 L59 100 L61 106 L39 106 L44 88 Z")),o.lineWidth=7,o.stroke(new Path2D("M40 78 C4 67 52 47 30 31 C16 22 11 46 25 43 M68 51 Q81 61 92 53 L104 48 M64 57 Q73 77 87 70 L100 65 M58 79 L72 91 L86 89")),o.lineWidth=4,o.stroke(new Path2D("M98 51 L102 43 M98 66 L103 70 M81 89 L86 84 M23 39 L28 48")),o.fillStyle="#ecdfbd",o.fillRect(77,34,4,3),o.translate(64,64);for(let s=0;s<4;s++)o.rotate(Math.PI/2),o.stroke(new Path2D("M-54 -42 Q-57 -56 -42 -54 M-47 -47 L-44 -44"));const t=new I1(e);return t.colorSpace=Ec,t.anisotropy=4,Et({key:"elena-lion",physical:!0,params:{map:t},surface:`PS pilotSurface(vec3 wp,vec2 uv,vec3 wn) {
      PS s=newPS(); s.rough=.38; s.clear=.46; s.ccRough=.19;
      s.height=.00025*vnoise(wp*130.); return s;
    }`})}function oc(e,o,t,s,n=e.pane){const a=s-.51,[c,h]=c0(o,t,0);for(const f of[-.077,.077])for(const d of[-.077,.077])Nt(e.ironB,o,t+f-.006,t+f+.006,d-.006,d+.006,a,a+.245);if(o===St){Ze.push(Zo([[0,0],[.017,0],[.019,.007],[.017,.012],[.021,.032],[.021,.043]],c,a+.202,h));for(const[g,u]of[[.252,.132],[.28,.084],[.345,.019]])Ze.push(new nn(u,.004,6,24).rotateX(Math.PI/2).translate(c,a+g,h));const f=ye(o,t-.074,t+.074,-.074,.074);for(let g=0;g<f.length;g++){const[u,r]=f[g],[l,i]=f[(g+1)%f.length];n.quad([u,a,r],[l,a,i],[l,a+.244,i],[u,a+.244,r])}e.ironB.horizontal(ye(o,t-.083,t+.083,-.083,.083),a+.244,!1);let d=ye(o,t-.09,t+.09,-.09,.09),p=a-.012;for(const[g,u]of[[.082,.018],[.074,.018],[.069,.026],[.032,.041],[.023,.041]]){const r=ye(o,t-g,t+g,-g,g);for(let l=0;l<4;++l){const i=(l+1)%4;e.ironB.quad([d[l][0],p,d[l][1]],[d[i][0],p,d[i][1]],[r[i][0],a-u,r[i][1]],[r[l][0],a-u,r[l][1]])}d=r,p=a-u}e.ironB.horizontal(d,p,!1)}else Nt(e.pane,o,t-.074,t+.074,-.074,.074,a,a+.245);Nt(e.ironB,o,t-.09,t+.09,-.09,.09,a-.012,a+.01),Ze.push(Zo([[0,0],[.134,0],[.13,.014],[.07,.041],[.02,.095],[.011,.106],[.011,.23],[.054,.245],[.06,.265]],c,a+.245,h)),o===St?Ze.push(Zo([[0,0],[.009,.004],[.013,.011],[.009,.019],[.022,.026],[.022,.031]],c,a-.07,h)):Ze.push(Zo([[0,0],[.015,.012],[.013,.032],[.083,.06],[.09,.068]],c,a-.07,h))}function Er(e,o,t,s,n,a,c,h){const f=[o.d[0]*Math.cos(c)*h+o.n[0]*Math.sin(c),o.d[1]*Math.cos(c)*h+o.n[1]*Math.sin(c)],d=o.p[0]+o.d[0]*t+o.n[0]*.03,p=o.p[1]+o.d[1]*t+o.n[1]*.03,g=d+f[0]*(s/2),u=p+f[1]*(s/2),r=[f[0]*h,f[1]*h];e.timber.obox(g,u,r[0],r[1],s,.035,n,n+.06),e.timber.obox(g,u,r[0],r[1],s,.035,a-.06,a);for(const l of[-1,1])e.timber.obox(g+f[0]*l*(s/2-.025),u+f[1]*l*(s/2-.025),r[0],r[1],.05,.035,n,a);for(let l=n+.08;l<a-.08;l+=.055)e.timber.obox(g,u,r[0],r[1],s-.08,.026,l,l+.035)}function Go(e,o,t,s,n,a,c,h=e.timber){o(h,t,t+.05,c,c+.035,n,a),o(h,s-.05,s,c,c+.035,n,a),o(h,t,s,c,c+.035,n,n+.06),o(h,t,s,c,c+.035,a-.06,a);for(let d=n+.08;d<a-.08;d+=.055)o(h,t+.04,s-.04,c+.005,c+.035-.004,d,d+.035)}function va(e,o,t,s,n,a,c,h=!1){const f=s/2+.06,d=.016,p=h?-.005:.01;for(let g=t-f+.05;g<=t+f-.04;g+=.105)o(e.ironG,g-d/2,g+d/2,c-d,c,n-.02,a+.02);for(const g of[n+.05,(n+a)/2,a-.05])o(e.ironG,t-f,t+f,c-d*1.4,c+.004,g-.012,g+.012),o(e.ironG,t-f-.01,t-f+.01,p,c,g-.01,g+.01),o(e.ironG,t+f-.01,t+f+.01,p,c,g-.01,g+.01);if(h)for(const g of[t-f,t+f])o(e.ironG,g-.008,g+.008,c-d,c,n-.02,a+.02);else for(let g=n+.2;g<a-.1;g+=.3)o(e.ironG,t-f-.008,t-f+.008,.02,c,g-.008,g+.008),o(e.ironG,t+f-.008,t+f+.008,.02,c,g-.008,g+.008);o(e.painted,t-f-.08,t+f+.08,0,c+.07,a+.03,a+.1),o(e.painted,t-f-.04,t+f+.04,0,c+.04,a+.1,a+.15),o(e.terra,t-f-.05,t+f+.05,0,c+.05,n-.1,n-.03)}function ks(e,o,t,s,n,a){const c=s/2,h=.17;o(e.glass,t-c,t+c,-.02,.006,n,a),o(e.painted,t-c-.12,t-c,0,h,n-.02,a+.12),o(e.painted,t+c,t+c+.12,0,h,n-.02,a+.12),o(e.painted,t-c-.12,t+c+.12,0,h,a,a+.12),o(e.painted,t-c-.17,t+c+.17,0,h-.03,a+.12,a+.17),o(e.timberDark,t-.02,t+.02,0,.02,n,a),o(e.timberDark,t-c,t+c,0,.02,n+(a-n)*.62,n+(a-n)*.62+.04),o(e.terra,t-c-.14,t+c+.14,0,h+.07,n-.06,n),o(e.painted,t-c-.1,t+c+.1,0,h-.02,n-.11,n-.06)}function mh(e,o,t,s,n){const a=s/2,c=2.12,h=n()<.7?e.timber:e.timberDark;o(h,t-a,t+a,-.04,0,0,c);const f=s>1.15?2:1,d=s/f;for(let p=0;p<f;p++){const g=t-a+p*d;for(let u=0;u<3;u++){const r=.18+u*.64;o(h,g+.09,g+d-.09,0,.022,r,r+.52)}o(e.ironB,g+d*(p===0?.85:.15)-.015,g+d*(p===0?.85:.15)+.015,0,.06,1,1.06)}o(e.timberDark,t-a-.09,t-a,-.04,.1,0,c+.09),o(e.timberDark,t+a,t+a+.09,-.04,.1,0,c+.09),o(e.timberDark,t-a-.09,t+a+.09,-.04,.1,c,c+.09),o(e.painted,t-a-.24,t-a-.09,0,.2,0,c+.24),o(e.painted,t+a+.09,t+a+.24,0,.2,0,c+.24),o(e.painted,t-a-.24,t+a+.24,0,.2,c+.09,c+.24),o(e.terra,t-a-.05,t+a+.05,0,.34,0,.11),o(e.ceramic,t+a+.32,t+a+.54,0,.015,1.55,1.72),o(e.coir,t-a+.08,t+a-.08,.36,.86,0,.018),o(e.timberDark,t-a+.06,t+a-.06,.34,.36,0,.02),o(e.painted,t-a-.4,t-a-.32,0,.025,1.18,1.28),o(e.painted,t-a-.385,t-a-.335,0,.012,1.28,2.2),n()<.55&&(o(e.ironG,t+a+.3,t+a+.58,0,.1,1,1.32),o(e.ironB,t+a+.34,t+a+.54,.1,.106,1.24,1.26))}function Ii(e,o,t,s){o(e.painted,t-.13,t+.13,0,.03,s-.08,s+.08);for(let n=-2;n<=2;n++)o(e.ironB,t-.1,t+.1,0,.035,s+n*.028-.006,s+n*.028+.006)}function Mc(e,o,t,s){o(e.painted,t-.045,t+.045,.04,.13,.12,s-.15);for(let n=.6;n<s-.3;n+=1.2)o(e.ironB,t-.06,t+.06,0,.05,n,n+.03);o(e.painted,t-.05,t+.12,.04,.16,0,.14),o(e.painted,t-.11,t+.11,0,.2,s-.22,s-.12),o(e.painted,t+.16,t+.42,0,.09,.55,.88)}function Ti(e,o){if(Math.hypot(e[0]+158.36,e[1]-52.25)<.001&&Math.hypot(o[0]+161.82,o[1]-54.33)<.001)return"loggia";if(Math.hypot(e[0]+154.24,e[1]-50.96)<.001&&Math.hypot(o[0]+157.84,o[1]-53.13)<.001)return"casements"}function vh(e,o,t){const s=cs(o),n=(r,l,i=0)=>[o.p[0]+r*o.d[0]+i*o.n[0],l,o.p[1]+r*o.d[1]+i*o.n[1]],a=t?3.01:3.45,c=t?5.035:4.62,h=.1,f=-.17,d=t?.84:.76,p=t?.11:.98,g=p+d+(t?.3:.18),u=(r,l,i,v=i,x=o.H)=>{e.stucco.quadUV(n(l,v),n(r,i),n(r,x),n(l,x),[o.len-l,v],[o.len-r,i],[o.len-r,x],[o.len-l,x])};u(0,o.len,-.02,-.02,a),u(0,p,a),u(p+d,g,a),u(g+d,o.len,a);for(const r of[p,g]){const l=r+d;e.stucco.quad(n(r,a,f),n(r,a),n(r,c),n(r,c,f)),e.stucco.quad(n(l,a),n(l,a,f),n(l,c,f),n(l,c)),s(e.painted,r,l,f,.018,a-.036,a),e.painted.quad(n(r,a-.036),n(r,a-.036,.018),n(l,a-.036,.018),n(l,a-.036));const i=m=>c+4*h*m*(1-m);for(let m=0;m<12;m++){const z=r+d*m/12,M=r+d*(m+1)/12,y=i(m/12),b=i((m+1)/12);u(z,M,y,b),e.stucco.quad(n(z,y,f),n(z,y),n(M,b),n(M,b,f)),e.timberDark.quad(n(M,c-.04,f),n(z,c-.04,f),n(z,y,f),n(M,b,f))}e.glass.quad(n(l,a,f),n(r,a,f),n(r,c-.04,f),n(l,c-.04,f)),s(e.timberDark,r,l,f,-.08,c-.055,c-.024),e.timberDark.quad(n(r,c-.055,f),n(r,c-.055,-.08),n(l,c-.055,-.08),n(l,c-.055,f));for(const m of[r,l-.032])s(e.timberDark,m,m+.032,f,-.08,a,c-.055);const v=t?.385:.345,x=a+.014,w=c-.059;for(const m of[!1,!0]){const z=!t&&m&&r===p?80*Math.PI/180:0,M=Math.cos(z),y=Math.sin(z),b=m?l-.033-v*M:r+.033,S=-.073+v*y,P=(D,_,L)=>n(b+D*M+L*y,_,S-D*y+L*M),[A,,G]=P(0,0,0),q=cs({p:[A,G],d:[o.d[0]*M-o.n[0]*y,o.d[1]*M-o.n[1]*y],n:[o.n[0]*M+o.d[0]*y,o.n[1]*M+o.d[1]*y]}),I=m?l-.033:r+.033;for(const D of[x+.12,w-.17])s(e.ironB,I-.011,I+.011,-.092,-.052,D,D+.05);const T=.036,E=(D,_,L,C)=>{q(e.timber,D,_,-.019,.019,L,C),e.timber.quad(P(D,L,-.019),P(D,L,.019),P(_,L,.019),P(_,L,-.019))};E(0,T,x,w),E(v-T,v,x,w);const R=(x+w)/2,W=t?21:11;for(const[D,_]of[[x,x+.05],[R-.03,R+.03],[w-.05,w]])E(T,v-T,D,_);for(const D of[x+.05,R+.03])for(let _=0;_<W;_++){const L=D+.003+_*(t?.0425:.041),C=T,N=v-T;e.timber.quad(P(N,L,.015),P(C,L,.015),P(C,L+.032,-.014),P(N,L+.032,-.014)),e.timberDark.quad(P(C,L,.015),P(N,L,.015),P(N,L+.026,-.014),P(C,L+.026,-.014)),e.timberDark.quad(P(C,L+.026,-.014),P(N,L+.026,-.014),P(N,L+.032,-.014),P(C,L+.032,-.014))}}}}function gh(e,o){const t=cs(o),s=(w,m,z)=>[o.p[0]+w*o.d[0]+z*o.n[0],m,o.p[1]+w*o.d[1]+z*o.n[1]],n=(w,m,z,M,y,b,S)=>{t(w,m,z,M,y,b,S),w.quad(s(m,b,M),s(m,b,y),s(z,b,y),s(z,b,M))},a=2.96,c=5.16,h=o.len-.095,f=w=>o.len-.126*w,d=(w,m,z)=>{const M=T=>[s(0,T,0),s(o.len,T,0),s(f(.945),T,.945),s(0,T,.945)],[y,b,S,P]=M(m),[A,G,q,I]=M(z);w.quad(y,P,S,b),w.quad(A,G,q,I),w.quad(S,P,I,q),w.quad(P,y,A,I),w.quad(b,S,q,G)};d(e.painted,a-.17,a-.025),d(e.terra,a-.025,a),n(e.timberDark,0,h,.77,.895,c,c+.105),n(e.painted,0,h,.79,.946,c+.105,c+.21),n(e.painted,0,h,.93,.967,c+.116,c+.139);const p=[.19,1.31,2.52,h-.19];for(const w of p){n(e.timber,w-.05,w+.05,.78,.88,a,c-.068);for(const[m,z]of[[-.068,.079],[-.043,.114],[-.018,.15]])n(e.timberDark,w-z,w+z,.763,.895,c+m,c+Math.min(0,m+.025))}const g=(w,m)=>{n(e.timber,w,m,.803,.863,a+.845,a+.89),n(e.timber,w,m,.807,.859,a+.055,a+.09);const z=Math.ceil((m-w)/.115);for(let M=1;M<z;M++){const y=w+(m-w)*M/z;t(e.timberDark,y-.012,y+.012,.818,.848,a+.09,a+.845)}};let u=0;for(const w of p)g(u,w-.05),u=w+.05;g(u,h);const r=.99,l=o.H-.09,i=c+.21,v=w=>s(w*o.len/f(r),l-.085,0),x=w=>s(w,i-.085,r);e.soffit.quad(v(0),x(0),x(f(r)),v(f(r)));for(let w=0;w<17;w++){const m=f(r)/17,z=M=>.038*(1-Math.cos(M*Math.PI/3));for(let M=0;M<6;M++){const y=(w+M/6)*m,b=(w+(M+1)/6)*m,S=z(M),P=z(M+1),A=s(y*o.len/f(r),l+S,0),G=s(b*o.len/f(r),l+P,0),q=s(b,i+P,r),I=s(y,i+S,r);e.eaveClay.quad(A,G,q,I);const T=s(y,i+S-.032,r),E=s(b,i+P-.032,r);e.eaveClay.quad(E,T,I,q),e.painted.quad(x(b),x(y),T,E),!w&&!M&&e.painted.quad(x(y),v(y),A,I),w===16&&M===5&&e.painted.quad(v(b),x(b),q,G)}}}function wh(e,o,t){const s=cs(o),n=o.len;if(n<2.4)return;const a=Math.max(1,Math.floor((n-.6)/2.7)),c=n/a,h=ei.some(({facade:d})=>[o.p,o.q].every(([p,g])=>d.some(([u,r])=>Math.hypot(p-u,g-r)<.001))),f=o.H>4.5;for(let d=0;d<a;d++){const p=c*(d+.5),g=t(),u=g<.62&&t()<.55;if(!h&&g<.62?(ks(e,s,p,.8,1,2),u?(Go(e,s,p-.41,p-.01,1.01,1.99,.03,e.shutterG),Go(e,s,p+.01,p+.41,1.01,1.99,.03,e.shutterG)):(Go(e,s,p-.98,p-.56,1.01,1.99,0,e.shutterG),Go(e,s,p+.56,p+.98,1.01,1.99,0,e.shutterG))):!h&&g<.8&&(ks(e,s,p,.5,1.45,1.95),va(e,s,p,.5,1.45,1.95,.1)),f&&t()<.85){const r=t()<.5;Ti(o.p,o.q)||(ks(e,s,p,.8,3.55,4.75),r?(Go(e,s,p-.98,p-.56,3.56,4.74,0,e.shutterG),Go(e,s,p+.56,p+.98,3.56,4.74,0,e.shutterG)):(Go(e,s,p-.41,p-.01,3.56,4.74,.03,e.timber),Go(e,s,p+.01,p+.41,3.56,4.74,.03,e.timber)))}t()<.3&&Ii(e,s,p+.9,.3)}n>3&&t()<.6&&Mc(e,s,n-.25,o.H)}function xh(e,o,t,s,n){e.stucco.obox(o,t,1,0,.6,.48,s,s+n),e.painted.obox(o,t,1,0,.7,.58,s+n,s+n+.06);for(const a of[-1,1])e.painted.obox(o+a*.24,t,1,0,.1,.4,s+n+.06,s+n+.3);e.terra.obox(o,t,1,0,.8,.66,s+n+.3,s+n+.36),e.roof.obox(o,t,1,0,.74,.6,s+n+.36,s+n+.44)}function bh(e,o,t,s){ks(e,o,t,.85,s+.1,s+2.15),o(e.painted,t-.85,t+.85,0,.55,s-.1,s),o(e.ironB,t-.85,t+.85,.5,.54,s+.92,s+.96);for(let n=t-.82;n<=t+.83;n+=.11)o(e.ironB,n-.007,n+.007,.515,.53,s,s+.93);o(e.ironB,t-.86,t-.84,0,.54,s+.92,s+.96),o(e.ironB,t+.84,t+.86,0,.54,s+.92,s+.96)}function yh(e,o,t,s,n,a){o(e.ironB,t-.015,t+.015,0,.26,s+.33,s+.36),o(e.ironB,t-.04,t+.04,0,.02,s+.2,s+.42),o(e.lantern,t-.07,t+.07,.17,.31,s,s+.28),o(e.ironB,t-.095,t+.095,.145,.335,s+.28,s+.33),o(e.ironB,t-.05,t+.05,.19,.29,s+.33,s+.38),o(e.ironB,t-.08,t+.08,.16,.32,s-.04,s);const c=a.p[0]+a.d[0]*t+a.n[0]*.24,h=a.p[1]+a.d[1]*t+a.n[1]*.24;n.push({x:c,y:s+.14,z:h,hanging:!1})}function Mh(e,o,t,s,n,a){const{at:c,y:h}=Z1.lamp,f=h-.12,d=h+.27,p=cs(o),g=(b,S,P)=>[o.p[0]+o.d[0]*(c+b)+o.n[0]*S,P,o.p[1]+o.d[1]*(c+b)+o.n[1]*S],[u,,r]=g(0,a,f);p(e.ironB,c-.05,c+.05,0,.025,f-.32,f-.035),p(e.ironB,c-.014,c+.014,.022,a+.012,f-.109,f-.085);const l=[[.018,-.29],[a-.16,-.2],[a-.04,-.13],[a,-.16],[a-.025,-.22],[a-.076,-.2],[a-.056,-.17]].map(([b,S])=>new a0(...g(0,b,f+S)));Ze.push(new M1(new T1(l),24,.011,6,!1)),Ze.push(Zo([[.016,0],[.025,.015],[.025,.057],[.044,.079]],u,f-.104,r));const i=new jt,v=(b,S)=>[g(-b,a-b,S),g(b,a-b,S),g(b,a+b,S),g(-b,a+b,S)],x=v(.079,f),w=v(.142,d),m=v(.167,d+.03),z=v(.063,d+.164);for(let b=0;b<4;b++){const S=(b+1)%4;i.quad(x[b],x[S],w[S],w[b]),e.ironB.quad(m[b],m[S],z[S],z[b]);const P=new p2(new a0(...x[b]),new a0(...w[b]));Ze.push(new M1(P,1,.012,6,!1))}for(const[b,S,P]of[[.092,f-.026,f],[.17,d,d+.03],[.066,d+.164,d+.195]])p(e.ironB,c-b,c+b,a-b,a+b,S,P);Ze.push(Zo([[.035,0],[.034,.01],[.013,.026],[0,.04]],u,d+.195,r));const M=new Yt(i.build(),Et({key:"elena-corner-frost",transparent:!0,params:{transparent:!0,depthWrite:!1,side:Vo},surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  float haze = fbm3(wp*29.);
  s.albedo = vec3(.61,.65,.63)*(.73+.42*haze);
  s.alpha = .50+.19*haze;
  s.rough = .31;
  return s;
}`}));M.name="elena-corner-frost",M.receiveShadow=!0;const y=new Yt(Zo([[.021,0],[.021,.055],[.044,.101],[.042,.133],[0,.161]],u,f,r,12),s.ceramicWhite);y.name="elena-corner-unlit-globe",t.add(M,y),n.push({x:u,y:f+.11,z:r,hanging:!1})}function Sh(e,o,t,s){const n=cs(o),a=o.len;if(a<1.4)return;const c=Math.max(1,Math.floor((a-.6)/2.5)),h=a/c,f=o.H>4.5;for(let d=0;d<c;d++){const p=h*(d+.5),g=t();if(g<.42?(ks(e,n,p,.95,.85,1.95),t()<.6&&(Go(e,n,p-.46,p-.01,.86,1.94,.008),Go(e,n,p+.01,p+.46,.86,1.94,.008)),va(e,n,p,.95,.85,1.95,.26),t()<.5&&Ii(e,n,p+.85,.32)):g<.62?mh(e,n,p,t()<.5?1:1.4,t):g<.78&&(ks(e,n,p,.6,1.25,1.85),va(e,n,p,.6,1.25,1.85,.12)),o.kind==="pool"&&g<.78&&t()<.6&&dh(e,o,p-Math.min(1,h*.42),p+Math.min(1,h*.42),2.45,1.15),f&&o.kind==="pool"&&t()<.5)uh(e,o,p,3.3,Math.min(1.9,h*.8));else if(f){const u=t();if(u<.55){ks(e,n,p,.9,3.55,4.85);const r=Dr(t)*1.3+.15,l=Dr(t)*1.3+.15;Er(e,o,p-.58,.46,3.55,4.85,Math.PI-r,1),Er(e,o,p+.58,.46,3.55,4.85,l,1)}else u<.75?bh(e,n,p,3.3):u<.85&&(ks(e,n,p,.9,3.55,4.85),Go(e,n,p-.46,p-.01,3.56,4.84,.06),Go(e,n,p+.01,p+.46,3.56,4.84,.06))}d%3===1&&t()<.7&&yh(e,n,Math.min(a-.3,p+h*.5),2.25,s,o)}a>3&&t()<.75&&Mc(e,n,.25,o.H),a>7&&t()<.5&&Mc(e,n,a-.25,o.H)}function Dr(e){return e()}function zh(e,o){const t=cs(o);t(e.stucco,-.02,o.len+.02,-.22,0,o.H,o.H+.55),t(e.painted,-.04,o.len+.04,-.25,.04,o.H+.55,o.H+.62)}function t1(e,o,t=1){const n=Math.max(.7,Math.min(2.2,t)),a=(.55+n)*.4,c=o.H-.06,h=(l,i)=>[o.p[0]+o.d[0]*l+o.n[0]*i,o.p[1]+o.d[1]*l+o.n[1]*i],f=h(-.05,.55),d=h(o.len+.05,.55),p=h(o.len+.05,-n),g=h(-.05,-n),u=Math.hypot(.55+n,a);e.roof.quadUV([f[0],c,f[1]],[d[0],c,d[1]],[p[0],c+a,p[1]],[g[0],c+a,g[1]],[0,0],[o.len+.1,0],[o.len+.1,u],[0,u]),e.soffit.quad([d[0],c-.05,d[1]],[f[0],c-.05,f[1]],[g[0],c+a-.05,g[1]],[p[0],c+a-.05,p[1]]),e.soffit.quad([f[0],c-.05,f[1]],[d[0],c-.05,d[1]],[p[0],c+a-.05,p[1]],[g[0],c+a-.05,g[1]]);const r=cs(o);for(let l=.18;l<o.len-.1;l+=.5)r(e.timberDark,l-.04,l+.04,0,.55-.12,c-.13,c-.05);r(e.timberDark,-.05,o.len+.05,.55-.08,.55-.02,c-.12,c-.02),r(e.eaveClay,-.05,o.len+.05,.55-.05,.55+.035,c-.025,c+.06);{const[l,i]=[o.p[0]+o.n[0]*.5800000000000001,o.p[1]+o.n[1]*.5800000000000001];for(let v=.1;v<0;v+=.21){const x=new Eo(.036,.04,.05,12,1,!1);x.rotateX(Math.PI/2),x.rotateY(Math.atan2(o.n[0],o.n[1])),x.translate(l+o.d[0]*v-o.n[0]*.028,c+.018,i+o.d[1]*v-o.n[1]*.028),En.push(x)}}r(e.stucco,-.05,o.len+.05,-n-.14,-n+.02,o.H-.1,c+a),r(e.terra,-.06,o.len+.06,-n-.12,-n+.1,c+a-.02,c+a+.07),r(e.terra,-.06,o.len+.06,-n-.08,-n+.06,c+a+.07,c+a+.12);for(const l of[-.05,o.len+.05]){const i=h(l,.55),v=h(l,-n);e.stucco.quad([i[0],c-.05,i[1]],[v[0],c-.05,v[1]],[v[0],c+a-.03,v[1]],[i[0],c-.03,i[1]]),e.stucco.quad([i[0],c-.03,i[1]],[v[0],c+a-.03,v[1]],[v[0],c-.05,v[1]],[i[0],c-.05,i[1]])}}function $s(e,o,t,s,n,a,c,h){const f=new Ws;f.moveTo(-t,s),f.lineTo(-a,s),f.lineTo(-a,c),f.absarc(0,c,a,Math.PI,0,!0),f.lineTo(a,s),f.lineTo(t,s),f.lineTo(t,n),f.lineTo(-t,n),f.lineTo(-t,s);const d=new Qs(f,{depth:h,bevelEnabled:!1,curveSegments:28}),[p,g]=c0(e,o,0),u=new Ye().makeBasis(new a0(e.az,0,-e.ax),new a0(0,1,0),new a0(e.ax,0,e.az));return u.setPosition(p,0,g),d.applyMatrix4(u),d}function Nt(e,o,t,s,n,a,c,h){const[f,d]=c0(o,(t+s)/2,(n+a)/2);e.obox(f,d,o.ax,o.az,s-t,a-n,c,h)}function kh(e){const o=new jt,t=new vo;t.name="architecture";const s=new jt,n={stucco:new jt,painted:new jt,glass:new jt,timber:new jt,timberDark:new jt,ironG:new jt,ironB:new jt,terra:new jt,eaveClay:new jt,roof:new jt,lantern:new jt,ceramic:new jt,rubber:new jt,soffit:new jt,pane:new jt,awning:new jt,shutterG:new jt,coir:new jt,hose:new jt},a=[],c=[],h=[],f=[],d=Jt(_e.origin,_e.along),p=[];Ze=[],En=[];const g=fh();for(const U of Q2)g.push([lo(U)]);g.push([lo(nh)]);const u=K1.filter(U=>!U.passage||U.passage==="Calle Elena covered walkway").map(U=>[lo(U.ring),...U.holes.map(lo)]);let r=[];try{r=nc.difference(nc.union(u[0],...u.slice(1)),...g)}catch(U){console.warn("pilot: clipping failed",U),r=u.map(Y=>Y)}const l=(U,Y)=>{for(const K of K1)if(We(U,Y,K.ring)){const Q=Ys(K.id)/4294967296;return K.floors>=2?5.75+Q*.5:K.floors===1?3.15+Q*.3:2.6}return 5.9};for(const U of r){const Y=U[0];if(Math.abs(uo(Y))<1.5)continue;let K=0,Q=0;for(const S0 of Y)K+=S0[0],Q+=S0[1];K/=Y.length,Q/=Y.length;let p0=l(K,Q);if(!We(K,Q,Y)){const S0=Y[0],g0=Y[1];p0=l((S0[0]+g0[0])/2+.01,(S0[1]+g0[1])/2+.01)}n.stucco.seed=Ys(String(K.toFixed(1)))%997/997;const Z=gt(Ys(K.toFixed(1)+"/"+Q.toFixed(1)))()<.62,d0=U.map((S0,g0)=>{const M0=S0.slice(0,-1),k0=uo(M0);return(g0===0?k0>0:k0<0)?M0:M0.slice().reverse()});for(const S0 of d0)for(let g0=0;g0<S0.length;g0++){const M0=S0[g0],k0=S0[(g0+1)%S0.length],$0=k0[0]-M0[0],L0=k0[1]-M0[1],at=Math.hypot($0,L0);if(at<.05)continue;const ot=[$0/at,L0/at],N0=[ot[1],-ot[0]],[Q0,wt]=Pt(Ue,(M0[0]+k0[0])/2,(M0[1]+k0[1])/2),xt=Q0>-2&&Q0<32&&Math.abs(wt)<12?s:n.stucco,Bt=Ti(M0,k0),It=ah(M0,k0);It?ch(n,{p:M0,d:ot,n:N0,len:at,H:p0},It,c):Bt?vh(n,{p:M0,d:ot,n:N0,len:at,H:p0},Bt==="loggia"):xt.quad([k0[0],-.02,k0[1]],[M0[0],-.02,M0[1]],[M0[0],p0,M0[1]],[k0[0],p0,k0[1]],0,-.02);const X0=(M0[0]+k0[0])/2+N0[0]*.5,st=(M0[1]+k0[1])/2+N0[1]*.5;if(tl(X0,st))continue;let dt="back";for(const y0 of jo)Us(y0,X0,st).d<y0.front+.6&&(dt="lane");X0>Zt.x0&&X0<Zt.x1&&st>Zt.z0&&st<Zt.z1&&(dt="pool");{const y0=st>68?mc:pc,C0=y0[0]-X0,et=y0[1]-st,tt=Math.hypot(C0,et);dt==="back"&&tt<30&&(C0*N0[0]+et*N0[1])/tt>.55&&at>2.5&&(dt="pool")}const ut=xo(ho[0],X0,st,.6)||xo(ho[1],X0,st,.8)||xo(ho[3],X0,st,.8);ut&&(dt="back");const kt=G2(X0,st)?Xo([...Object.values(n).map(y0=>y0.idx),Ze,En,c]):void 0,qt={p:M0,q:k0,d:ot,n:N0,len:at,H:p0,kind:dt};let o0=.2;{const y0=(M0[0]+k0[0])/2,C0=(M0[1]+k0[1])/2;for(;o0<8&&We(y0-N0[0]*o0,C0-N0[1]*o0,Y);)o0+=.2}if(dt==="back"&&!ut&&S0===d0[0]&&at>2.4){const y0=(M0[0]+k0[0])/2+N0[0]*1.6,C0=(M0[1]+k0[1])/2+N0[1]*1.6;let tt=y0>l1.x0-12&&y0<l1.x1+12&&C0>l1.z0-12&&C0<l1.z1+12&&!Tr(r,y0,C0);for(const zt of ho)xo(zt,y0,C0,.6)&&(tt=!1);tt&&wh(n,qt,gt(Ys("b"+M0[0].toFixed(2)+","+M0[1].toFixed(2))))}if(dt==="lane"||dt==="pool"){const y0=gt(Ys(M0[0].toFixed(2)+","+M0[1].toFixed(2))),C0=It?Xo([...Object.values(n).map(et=>et.idx),Ze,c]):void 0;Sh(n,qt,y0,c),C0==null||C0(),y0()<.35&&at>2&&h.push({p:M0,q:k0,n:N0,top:Math.min(p0,3.2),hidden:!!It})}g0<0||S0!==d0[0]||(Z||dt==="lane"||dt==="pool"?at>.8&&t1(n,qt,o0/2-.05):Bt==="loggia"?gh(n,qt):at>.3&&zh(n,qt)),kt==null||kt()}if(Z&&Math.abs(uo(Y))>28&&We(K,Q,Y)){const S0=gt(Ys("ch"+K.toFixed(1))),g0=K+(S0()-.5)*1.5,M0=Q+(S0()-.5)*1.5;We(g0,M0,Y)&&xh(n,g0,M0,p0-.1,1.7+S0()*.5)}try{n.painted.horizontal(d0[0],p0,!0,void 0,d0.slice(1))}catch{}}const i=St,v=6.15,x=Do;n.painted.horizontal(ye(i,0,x,-Ct-.26,Ct+.26),zs,!1),Nt(n.stucco,i,0,x,-Ct-.3,Ct+.3,zs,v);const{risers:w,rampLength:m,rampAcross:z}=Qe.level,M=(U,Y,K,Q)=>{const p0=ye(i,U,Y,K,Q);for(let Z=0;Z<4;Z++){const[d0,S0]=p0[Z],[g0,M0]=p0[(Z+1)%4];n.terra.quad([d0,0,S0],[d0,yt,S0],[g0,yt,M0],[g0,0,M0])}n.terra.horizontal(p0,0,!1)};M(w[2]+.04,x,-Ct,z[0]),M(Qe.level.rampLength,x,z[0],Ct),M(Ee.a0,Ee.a1,-Ee.hw,Ee.hw);const y=yt/w.length;for(let U=0;U<2;U++){const Y=w[U];Nt(n.painted,i,Y,w[U+1],-Ct,z[0],0,(U+1)*y-.03),Nt(n.terra,i,Y+.04,w[U+1],-Ct,z[0],(U+1)*y-.03,(U+1)*y),Nt(n.painted,i,Y,Y+.04,-Ct,z[0],(U+1)*y-.03,(U+1)*y+.004)}Nt(n.painted,i,w[2],w[2]+.04,-Ct,z[0],0,yt+.004);{const U=z[0],Y=Ct,K=c0(i,0,U),Q=c0(i,0,Y),p0=c0(i,m,U),Z=c0(i,m,Y);n.rubber.quad([K[0],.005,K[1]],[Q[0],.005,Q[1]],[Z[0],yt,Z[1]],[p0[0],yt,p0[1]]),n.painted.quad([K[0],0,K[1]],[p0[0],0,p0[1]],[p0[0],yt,p0[1]],[K[0],.005,K[1]])}const b=[];b.push($s(i,-.3,Ct+.3,0,v,Ct-.05,1.72,.3)),b.push($s(i,x-.3,Ct+.3,yt-.01,v,1.15,yt+1.42,.32));for(const[U,Y]of[[x-.36,x-.3],[x+.02,x+.08]])for(const K of[-1,1]){const Q=K<0?-Ct:1.15,p0=K<0?-1.15:Ct;Nt(n.painted,i,U,Y,Q,p0,yt+1.37,yt+1.45),n.painted.horizontal(ye(i,U,Y,Q,p0),yt+1.37,!1)}for(const U of[-1,1])Nt(n.painted,i,x-.36,x+.08,U*1.15-.04,U*1.15+.04,yt+1.37,yt+1.45);for(const U of[-1,1])Nt(n.painted,i,-.36,-.28,U*(Ct-.05),U*(Ct+.3),1.67,1.75);const S=Ee;Nt(n.stucco,i,S.a0,S.a1+.3,-S.hw-.3,-S.hw,0,3.4);const P=(U,Y,K,Q,p0,Z,d0)=>{const S0=p0>0?Math.min(K,S.a1-.205):K;Nt(U,i,Y,S0,S.hw-p0,S.hw-Q,Z,d0),Z>0&&U.horizontal(ye(i,Y,S0,S.hw-p0,S.hw-Q),Z,!1)},A=.165;P(n.stucco,S.a0,S.a1+.3,-.3,-A,0,3.4);let G=S.a0;for(const[U,Y,K,Q]of[[10.55,.38,2.48,.18],[11.78,.3,2.33,.13]]){const p0=U-Y,Z=U+Y;P(n.stucco,G,p0,-A,0,0,3.4),P(n.terra,p0,Z,-A,0,0,yt+.04);const d0=new Ws;d0.moveTo(-Y,K),d0.quadraticCurveTo(0,K+2*Q,Y,K),d0.lineTo(Y,3.4),d0.lineTo(-Y,3.4),d0.closePath();const S0=new Qs(d0,{depth:A,bevelEnabled:!1,curveSegments:16}),[g0,M0]=c0(i,U,S.hw);S0.applyMatrix4(new Ye().makeBasis(new a0(i.ax,0,i.az),new a0(0,1,0),new a0(i.cx,0,i.cz)).setPosition(g0,0,M0)),b.push(S0);for(let k0=0;k0<8;k0++){const $0=1.38+.084*k0;P(n.ceramic,U-.04,U+.04,-A,-A+.012,$0,$0+.081)}G=Z}P(n.painted,11.4,12.16,0,.07,2.52,2.63),P(n.painted,11.36,12.17,0,.1,2.63,2.68),P(n.stucco,G,12.33,-A,0,0,3.4),P(n.stucco,12.71,S.a1+.3,-A,0,0,3.4),P(n.stucco,12.33,12.71,-A,0,0,.82),P(n.stucco,12.33,12.71,-A,0,2.46,3.4),P(n.timberDark,12.33,12.71,-A,-.12,.82,2.46),va(n,P,12.52,.38,.85,2.43,.095,!0);const q=n1.opening/2+n1.pierWidth/2,I=.075,T=q-n1.pierWidth/2,E=(T+I)/2,R=yt+2,W=R-yt-.06,D=W/2,_=S.a1;for(const U of[-q,0,q]){const Y=U===0?I:n1.pierWidth/2;Nt(n.painted,i,_-.13,_+.13,U-Y,U+Y,yt,R),Nt(n.painted,i,_-.17,_+.17,U-Y-.04,U+Y+.04,R-.055,R)}const L=(U,Y,K,Q,p0,Z)=>{const d0=S0=>{const g0=Math.abs(S0),M0=g0<Q?g0/Q:1+(g0-Q)/(K-Q);return p0+Z*(.74-.26*Math.cos(M0*Math.PI))};for(const S0 of[!1,!0]){const g0=new Ws,M0=S0?.36:.28;g0.moveTo(-K,S0?d0(-K)-.044:p0);for(let at=1;at<=24;at++){const ot=K*(at/12-1);g0.lineTo(ot,S0?d0(ot)-.044:p0)}for(let at=24;at>=0;at--){const ot=K*(at/12-1);g0.lineTo(ot,d0(ot)-(S0?0:.044))}g0.closePath();const k0=new Qs(g0,{depth:M0,bevelEnabled:!1}),[$0,L0]=c0(i,U-M0/2,Y);k0.applyMatrix4(new Ye().makeBasis(new a0(-i.cx,0,-i.cz),new a0(0,1,0),new a0(i.ax,0,i.az)).setPosition($0,0,L0)),b.push(k0)}};L(_,0,S.hw,E,R,.16);for(const U of[-1,1]){const Y=U*E,K=(T-I)/2,Q=Y-.0425,p0=Y+.0425,Z=R+.014;Nt(n.ironB,i,_-.151,_-.138,Q,p0,Z,Z+.08),n.ironB.horizontal(ye(i,_-.151,_-.138,Q,p0),Z,!1);const d0=(M0,k0,$0,L0)=>Nt(n.ironB,i,_-k0,_+k0,Y+M0-k0,Y+M0+k0,yt+$0,yt+L0);for(const M0 of[-1,1]){d0(M0*(K-.02),.019,.05,W);const k0=M0*(K-.02)*.63;d0(k0,.011,.05,D-.042),d0(k0,.011,D+.042,W);const[$0,L0]=c0(i,_,Y+k0),at=new nn(.045,.01,6,16);at.rotateY(Math.atan2(-i.cz,i.cx)).translate($0,yt+D,L0),Ze.push(at),d0(M0*(K-.02)*.31,.009,.05,W);for(const ot of[-1,1]){const N0=[[0,0],[.074,.042],[.107,.121],[.081,.153],[.055,.13],[.07,.106],[.089,.12]].map(([Q0,wt])=>{const[xt,Bt]=c0(i,_,Y+M0*Q0);return new a0(xt,yt+D+ot*wt,Bt)});Ze.push(new M1(new T1(N0),14,.007,5,!1))}}d0(0,.01,.05,W);const S0=Y+U*(K-.02),g0=Y-U*(K-.055);Nt(n.ironB,i,_-.041,_+.029,g0-.05,g0+.05,yt+D-.15,yt+D+.025);for(const M0 of[.17,W-.405]){Nt(n.ironB,i,_-.031,_+.031,S0-.049,S0+.049,yt+M0,yt+M0+.045);const[k0,$0]=c0(i,_-.028,S0);Ze.push(Zo([[0,0],[.014,0],[.014,.081],[.017,.085],[0,.095]],k0,yt+M0-.02,$0,10))}for(const M0 of[.05,W-.045])Nt(n.ironB,i,_-.034,_+.034,Y-K,Y+K,yt+M0,yt+M0+.045)}const C=Oe,N=yt+2.25;for(const U of[-1,1]){const Y=(p0,Z,d0,S0,g0,M0,k0)=>Nt(p0,i,Z,d0,U>0?S0:-g0,U>0?g0:-S0,M0,k0);Y(n.stucco,C.a0,C.a1+.3,C.hw,C.hw+.3,0,N),Y(n.painted,C.a0,C.a1+.3,C.hw-.04,C.hw+.34,N,N+.07),Y(n.painted,C.a0+.3,C.a1-.3,C.path,C.path+.1,yt,yt+.16);const K=c0(i,U>0?C.a0+.4:C.a1-.4,U*C.hw),Q=c0(i,U>0?C.a1-.4:C.a0+.4,U*C.hw);h.push({p:K,q:Q,n:[-i.cx*U,-i.cz*U],top:N+.05});for(let p0=C.a0+.6;p0<C.a1-.4;p0+=.6){const[Z,d0]=c0(i,p0,U*(C.path+C.hw)/2+U*.05);f.push({x:Z,z:d0,nx:i.cx*U,nz:i.cz*U,width:C.hw-C.path-.12,lane:"garden",s:p0})}}for(const U of[-1,1]){const Y=(p0,Z,d0,S0,g0,M0,k0)=>Nt(p0,i,Z,d0,U>0?S0:-g0,U>0?g0:-S0,M0,k0);Y(n.stucco,S.a0,S.a1+.3,S.hw,S.hw+.3,3.4,6.14),Y(n.painted,S.a0,S.a1+.32,S.hw-.025,S.hw+.32,6.14,6.22),Y(n.stucco,S.a1+.1,S.a1+.3,S.hw+.3,C.hw,0,6.14),Y(n.painted,S.a1+.08,S.a1+.32,S.hw+.32,C.hw,6.14,6.22),Y(n.stucco,C.a0,C.a1+.3,C.hw,C.hw+.3,N+.07,6.14),Y(n.painted,C.a0,C.a1+.3,C.hw-.025,C.hw+.32,6.14,6.22);const K=S.a1-(U>0?.98:1.38),Q=U>0?3.63:3.82;Y(n.timberDark,K-.44,K+.44,S.hw-.055,S.hw,Q,5.25);for(let p0=0;p0<2;p0++){const Z=K-.395+.405*p0;Y(n.shutterG,Z,Z+.385,S.hw-.071,S.hw-.055,Q+.04,5.21)}Y(n.terra,K-.5,K+.5,S.hw-.2,S.hw,Q-.065,Q),n.painted.horizontal(ye(i,K-.5,K+.5,U*S.hw,U*(S.hw-.2)),Q-.065,!1);for(let p0=-4;p0<=4;p0++)Y(n.ironB,K+p0*.11-.009,K+p0*.11+.009,S.hw-.168,S.hw-.15,Q,Q+.88);Y(n.ironB,K-.46,K+.46,S.hw-.18,S.hw-.14,Q+.88,Q+.915);for(const p0 of[K-.46,K+.44])Y(n.ironB,p0,p0+.02,S.hw-.14,S.hw,Q+.88,Q+.915)}{const K=(Q,p0,Z,d0,S0,g0)=>Nt(Q,i,27.85-d0,27.85+d0,-.52+p0,-.52+Z,S0,g0);for(const Q of[-1,1]){const p0=Q*.575;K(n.painted,Math.min(.99*Q,1.54*Q),Math.max(.99*Q,1.54*Q),.14,0,2.56);for(let Z=-3;Z<=3;Z++){const d0=p0+Z*.135;K(n.ironB,d0-.013,d0+.013,.017,.04,2.3)}for(const Z of[.04,2.26])K(n.ironB,p0-.415,p0+.415,.021,Z,Z+.04);if(Q<0)for(let Z=0;Z<6;Z++){const d0=p0-.405+Z*.135;Nt(n.timber,i,27.85+.028,27.85+.075,-.52+d0,-.52+d0+.133,0,2.3)}}K(n.painted,-.16,.16,.14,0,2.3),K(n.painted,-.99,.99,.14,2.3,2.56),L(27.85,-.52,1.27,.575,2.56,.16),Nt(n.painted,i,27.85-1.56,27.85-1.43,-.52+.14,-.52+1.01,0,1.34),Nt(n.stucco,i,27.85-1.56,27.85-.14,-.52+1.01,-.52+1.14,0,1.34)}const H=K1.find(U=>U.id==="6265201UF1366N_part2");if(H){const[U,Y]=[...H.ring].sort((ot,N0)=>Pt(i,...ot)[0]-Pt(i,...N0)[0]).slice(0,2).sort((ot,N0)=>Pt(i,...ot)[1]-Pt(i,...N0)[1]),K=Y[0]-U[0],Q=Y[1]-U[1],p0=Math.hypot(K,Q),Z=p0/2,d0=Jt([(U[0]+Y[0])/2,(U[1]+Y[1])/2],[Q,-K]),S0=(ot,N0,Q0,wt,xt,Bt,It)=>Nt(ot,d0,N0,Q0,wt,xt,Bt,It),g0=2.17,M0=1.08,k0=4.22,$0=5.7,L0=6.06,at=2.2;b.push($s(d0,0,Z,0,k0,M0,g0,.32)),S0(n.stucco,.32,at,-Z,Z,g0+M0,L0),n.soffit.horizontal(ye(d0,.32,at,-M0,M0),g0+M0,!1),S0(n.painted,0,.32,-Z,Z,$0,L0),S0(n.painted,-.035,.32,-.083,.083,k0,$0),S0(n.painted,-.055,0,-Z,Z,$0,$0+.07),S0(n.painted,-.052,0,-Z,Z,k0-.1,k0),S0(n.ironB,-.065,0,-.054,.054,3.55,3.92),S0(n.ironB,-.265,-.065,-.02,.02,3.83,3.87),S0(n.pane,-.342,-.158,-.092,.092,3.51,3.83),S0(n.ironB,-.38,-.12,-.13,.13,3.83,3.89),S0(n.ironB,-.35,-.15,-.1,.1,3.46,3.51);for(const ot of[-.092,.092])S0(n.ironB,-.353,-.329,ot-.012,ot+.012,3.51,3.83);for(const ot of[-1,1]){const N0=(Q0,wt,xt,Bt,It,X0,st)=>S0(Q0,wt,xt,ot>0?Bt:-It,ot>0?It:-Bt,X0,st);N0(n.stucco,.32,at,M0,Z,0,g0+M0),N0(n.painted,0,.32,Z-.16,Z,k0,$0),N0(n.timberDark,.12,.32,.083,Z-.16,k0,$0);for(let Q0=0;Q0<3;Q0++){const wt=(Z-.3)/3,xt=.12+Q0*wt;if(Q0===2){N0(n.timberDark,.065,.12,xt,xt+wt-.035,k0+.06,$0-.065);for(let Bt=0;Bt<18;Bt++){const It=k0+.092+.074*Bt;N0(n.timber,.043,.065,xt+.023,xt+wt-.058,It,It+.042)}}else N0(n.glass,.1,.12,xt,xt+wt-.035,k0+.06,$0-.065);Q0<2&&N0(n.timberDark,.085,.1,xt,xt+wt-.035,k0+.67,k0+.703)}}for(const ot of[-1,1]){const N0=ot<0?-Z+.16:.083,Q0=ot<0?-.083:Z-.16;S0(n.painted,-.075,.12,N0,Q0,k0,k0+.045),n.painted.horizontal(ye(d0,-.075,0,N0,Q0),k0,!1)}for(let ot=0;ot<16;ot++){const[N0,Q0]=c0(d0,-.589,(ot-7.5)*p0/16),wt=new nn(.074,.012,5,9,Math.PI);wt.rotateY(Math.atan2(-d0.cz,d0.cx)).translate(N0,L0-.081,Q0),En.push(wt)}t1(n,{p:Y,d:[-d0.cx,-d0.cz],n:[-d0.ax,-d0.az],len:p0,H:L0},1.7)}Nt(n.painted,i,C.a1-.032,C.a1+.232,-1.7,C.hw,N,N+.055),M(C.a0,C.a1+.3,-1.7,C.hw),Nt(n.painted,i,C.a1,C.a1+.2,-1.7,C.hw,yt,N),h.push({p:c0(i,S.a0+.2,S.hw),q:c0(i,S.a1-.2,S.hw),n:[-i.cx,-i.cz],top:3.4}),h.push({p:c0(i,S.a1-.2,-S.hw),q:c0(i,S.a0+.2,-S.hw),n:[i.cx,i.cz],top:3.4});const V=[],B=[],O=new jt,J=new jt,h0=(U,Y,K,Q)=>{const[p0,Z]=c0(i,U,Y),d0=new a0(-Math.sign(Y)*i.cx,0,-Math.sign(Y)*i.cz),S0=new Bs().setFromUnitVectors(new a0(0,1,0),d0),g0=Zo([[.032,0],[.032,.004],[.026,.007],[.012,.01],[.011,.03]],0,0,0,16);V.push(g0.applyQuaternion(S0).translate(p0,yt+K,Z)),V.push(new X1(Q,14,10).translate(p0+.045*d0.x,yt+K,Z+.045*d0.z))};for(const{side:U,along:Y,width:K,height:Q,bays:p0}of Xn){const Z=(L0,at,ot,N0,Q0,wt,xt)=>Nt(L0,i,at,ot,U*Ct-Math.max(U*N0,U*Q0),U*Ct-Math.min(U*N0,U*Q0),yt+wt,yt+xt),d0=Y-K/2,S0=Y+K/2,g0=6.55,M0=gn/2,k0=p0[0]-M0,$0=p0[1]+M0;for(const[L0,at]of[[0,k0],[p0[0]+M0,d0-.1],[S0+.1,p0[1]-M0],[$0,g0-.44],[g0+.44,x]])Z(n.painted,L0,at,-P1-.06,0,-yt,2.65);Z(O,k0,$0,-.025,.016,-.04,os),Z(n.painted,d0-.1,S0+.1,-.3,0,Q+.08,2.65),n.painted.horizontal(ye(i,d0-.1,S0+.1,U*Ct,U*(Ct+.27)),yt+Q+.08,!1),Z(n.terra,d0-.1,S0+.1,-.26,-.025,0,os);for(const L0 of p0){const at=L0-M0,ot=L0+M0,N0=P1,Q0=os;Z(n.terra,at,ot,-N0-.04,-.025,0,Q0);const wt=new Ws;wt.moveTo(-M0,2.1),wt.quadraticCurveTo(0,2.32,M0,2.1),wt.lineTo(M0,2.65),wt.lineTo(-M0,2.65),wt.closePath();const xt=new Qs(wt,{depth:N0+.05,bevelEnabled:!1,curveSegments:18}),[Bt,It]=c0(i,L0,U*Ct+Math.min(U,0)*(N0+.05));xt.applyMatrix4(new Ye().makeBasis(new a0(i.ax,0,i.az),new a0(0,1,0),new a0(i.cx,0,i.cz)).setPosition(Bt,yt,It));const X0=new Yt(xt,e.painted);X0.castShadow=X0.receiveShadow=!0,t.add(X0);const st=U>0&&L0===p0[1],dt=st?n.timberDark:n.timber,ut=(pt,kt,qt,o0,y0,C0,et)=>Z(pt,L0+kt,L0+qt,o0-N0,y0-N0,Q0+C0,Q0+et);ut(n.timberDark,-M0,M0,-.07,-.015,0,2.14),ut(n.timberDark,-.415,.415,-.016,.008,.015,1.99);for(const pt of[-1,1])ut(n.timberDark,pt*.438-.023,pt*.438+.023,-.016,.036,0,2.045),ut(dt,pt*.373-.036,pt*.373+.036,.007,.026,.02,1.98);for(const pt of[.02,.82,1.9])ut(dt,-.34,.34,.007,.026,pt,pt+.08);for(let pt=0;pt<6;pt++){const kt=-.33+pt*.11,qt=dt.seed;for(const[o0,y0]of[[.1,.82],[.9,1.9]])st&&(dt.seed=-(y0-o0)),ut(dt,kt,kt+.106,.008,.017,o0,y0);dt.seed=qt}ut(n.glass,-.117,.117,.017,.02,1.23,1.49);for(const pt of[-.11,0,.11]){const[kt,qt]=c0(i,L0+pt,U*(Ct+N0-.034));B.push(new Eo(.011,.011,.36,10).translate(kt,yt+Q0+1.36,qt));for(const et of[1.19,1.53]){const[tt,zt]=c0(i,L0+pt,U*(Ct+N0-.023));Ze.push(new X1(.017,10,6).translate(tt,yt+Q0+et,zt))}const[o0,y0]=c0(i,L0,U*(Ct+N0-.051)),C0=new Bs().setFromUnitVectors(new a0(0,1,0),new a0(i.ax,0,i.az));B.push(new Eo(.01,.01,.36,10).applyQuaternion(C0).translate(o0,yt+Q0+1.36+pt,y0))}if(h0(L0-.32,U*(Ct+N0-.025),Q0+.86,.03),st)Z(n.terra,L0-.307,L0+.307,-.82,-.203,Q0,Q0+.004);else{Z(n.painted,L0-.37,L0+.37,-.82,-.14,Q0,Q0+.004);const pt=(kt,qt)=>{const o0=U*(Ct+qt);J.horizontal(ye(i,kt-.035,kt+.035,o0-.035,o0+.035),yt+Q0+.006,!0,(y0,C0)=>{const[et,tt]=Pt(i,y0,C0);return[.5-U*(et-kt)/.07,.5+U*(tt-o0)/.07]})};for(let kt=0;kt<10;kt++)pt(L0+(kt-4.5)*.073,.18);for(const kt of[-1,1])for(let qt=1;qt<=8;qt++)pt(L0+kt*.3285,.18+qt*.073)}Z(n.coir,L0-.29,L0+.29,-.81,-.22,Q0+.004,Q0+.019),Z(n.painted,at,at+.022,-.46,-.38,1.16,1.25)}Z(n.timberDark,d0-.1,S0+.1,-.25,-.19,os,Q+.08);for(const L0 of[d0-.1,S0])Z(n.timberDark,L0,L0+.1,-.19,-.135,os,Q),Z(n.timber,L0+.016,L0+.084,-.135,-.128,os,Q);Z(n.timberDark,d0-.1,S0+.1,-.19,-.135,Q,Q+.08),Z(n.timber,d0-.084,S0+.084,-.135,-.128,Q,Q+.064);for(const L0 of[d0,Y]){const at=L0+K/2;Z(n.timberDark,L0+.004,at-.004,-.19,-.16,os+.004,Q);for(const[ot,N0]of[[.12,.79],[.9,Q-.1]]){const Q0=(xt,Bt)=>{const It=L0+.06+xt,X0=at-.06-xt,st=ot+xt,dt=N0-xt,ut=(kt,qt)=>{const[o0,y0]=c0(i,kt,U*(Ct+Bt));return[o0,yt+qt,y0]},pt=[ut(It,st),ut(X0,st),ut(X0,dt),ut(It,dt)];return U===1?pt.reverse():pt};let wt=Q0(0,.16);for(const[xt,Bt]of[[.011,.137],[.019,.137],[.028,.125],[.037,.125],[.052,.153]]){const It=Q0(xt,Bt);for(let X0=0;X0<4;++X0){const st=(X0+1)%4;(xt===.028||xt===.037?n.timber:n.timberDark).quad(wt[X0],wt[st],It[st],It[X0])}wt=It}n.timber.quad(wt[0],wt[1],wt[2],wt[3],L0,ot)}}for(const L0 of[-.042,.042])for(const at of[.24,.85,1.81]){const[ot,N0]=c0(i,Y+L0,U*(Ct+.154));V.push(Zo([[0,0],[.011,.004],[.009,.01],[.009,.049],[.011,.055],[0,.059]],ot,yt+at-.03,N0,10))}h0(Y+U*(K/2-.042),U*(Ct+.16),.85,.021),Z(n.painted,g0-.44,g0+.44,-.3,0,0,.97),Z(n.painted,g0-.44,g0+.44,-.3,0,2.08,2.65),n.painted.horizontal(ye(i,g0-.44,g0+.44,U*Ct,U*(Ct+.17)),yt+2.08,!1),Z(n.terra,g0-.46,g0+.46,-.25,.065,.96,1),n.terra.horizontal(ye(i,g0-.46,g0+.46,U*Ct,U*(Ct-.065)),yt+.96,!1),Z(n.timberDark,g0-.44,g0+.44,-.25,-.17,1,2.08),Go(n,Z,g0-.44,g0,1,2.08,-.16,n.timberDark),Go(n,Z,g0,g0+.44,1,2.08,-.16,n.timberDark),Z(n.ironB,5.6,5.88,.001,.004,.196,.426);for(const L0 of[5.575,5.876])Z(n.painted,L0,L0+.029,0,.019,.17,.45);for(const L0 of[.17,.422])Z(n.painted,5.604,5.876,0,.019,L0,L0+.028);for(let L0=0;L0<10;L0++){const at=.198+.0224*L0;Z(n.painted,5.604,5.876,.004,.014,at,at+.019)}}const x0=new Yt(hn(B),e.ironGreen);x0.name="elena-door-grilles",x0.castShadow=x0.receiveShadow=!0,t.add(x0);const m0=new Yt(hn(V),e.brass);m0.name="elena-brass-knobs",t.add(m0);const G0=Qe.signs[0],[F0,B0]=c0(i,Math.min(G0.along,m-G0.width/2-.05),Ct);p.push({x:F0,z:B0,y:yt+G0.up,nx:-i.cx,nz:-i.cz,text:G0.text.join(" "),w:G0.width});const rt=Qe.hatch;Nt(n.painted,i,rt.along-rt.width/2,rt.along+rt.width/2,Ct-.025,Ct,rt.up-rt.height/2,rt.up+rt.height/2);const w0=new jt;oc(n,i,Qe.lantern.along,zs,w0);const[nt,lt]=c0(i,Qe.lantern.along,0),E0=new Yt(Zo([[0,0],[.018,.006],[.03,.021],[.031,.038],[.016,.067],[.014,.082]],nt,zs-.386,lt,16),e.ceramicWhite);E0.name="elena-unlit-globe",t.add(E0);{const U=c0(i,-.3,Ct+.3),Y=c0(i,-.3,-Ct-.3),K=Y[0]-U[0],Q=Y[1]-U[1],p0=Math.hypot(K,Q),Z=[K/p0,Q/p0];t1(n,{p:U,d:Z,n:[Z[1],-Z[0]],len:p0,H:v})}{const U=to.gateway,Y=U.opening[1],K=U.thickness/2,Q=new Ws;Q.moveTo(-Y-.16,0),Q.lineTo(-Y,0),Q.lineTo(-Y,U.archSpring),Q.absellipse(0,U.archSpring,Y,U.archCrown-U.archSpring,Math.PI,0,!0,0),Q.lineTo(Y,0),Q.lineTo(Y+.16,0),Q.lineTo(Y+.16,U.top-.13),Q.quadraticCurveTo(0,U.top+.13,-Y-.16,U.top-.13);const p0=new Qs(Q,{depth:U.thickness,bevelEnabled:!1,curveSegments:24});p0.rotateY(Math.atan2(Ne.ax,Ne.az));const[Z,d0]=c0(Ne,-K,0);p0.translate(Z,0,d0),b.push(p0);const S0=new Ws,g0=U.top-.13;S0.moveTo(-.98,g0-.02),S0.quadraticCurveTo(0,g0+.27,.98,g0-.02),S0.lineTo(.98,g0+.065),S0.quadraticCurveTo(0,g0+.355,-.98,g0+.065);const M0=new Qs(S0,{depth:.42,bevelEnabled:!1,curveSegments:24}),[k0,$0]=c0(Ne,-.21,0);M0.rotateY(Math.atan2(Ne.ax,Ne.az)).translate(k0,0,$0),b.push(M0);for(const[X0,st,dt]of[[-1.75,.28,.38],[-2.15,.28,.38],[-2.9,-.55,.32]]){const ut=dt/2;Nt(n.ironB,Ne,X0-ut,X0+ut,st-ut,st+ut,0,.004),Nt(n.rubber,Ne,X0-ut+.011,X0+ut-.011,st-ut+.011,st+ut-.011,.004,.007),Nt(n.ironB,Ne,X0-.016,X0+.016,st-.04,st+.04,.007,.009)}for(const X0 of U.points){const st=Pt(Ne,X0[0],X0[1])[1],dt=Math.sign(st),ut=(tt,zt,me,xe,fe,Wt,Ut)=>Nt(tt,Ne,zt,me,Math.min(xe*dt,fe*dt),Math.max(xe*dt,fe*dt),Wt,Ut);ut(n.stucco,-K,K,Y+.15,Math.abs(st),0,U.height),ut(n.painted,-K-.025,K+.025,Y+.14,Math.abs(st),1.99,2.06);for(let tt=0;tt<=8;tt++){const zt=-.9+.091*tt,me=tt===0||tt===8?.018:.009;ut(n.ironG,zt-me,zt+me,Y-.044,Y-.016,.045,1.99)}for(const tt of[.045,.26,1.01,1.78,1.96])ut(n.ironG,-.92,-.15,Y-.05,Y,tt,tt+.032);for(const tt of[.23,1.54])ut(n.ironB,-.22,-.1,Y-.06,Y+.04,tt,tt+.07);const pt=dt>0?1.36:1.15;ut(n.painted,.13,8.75,pt,pt+.18,0,dt>0?2.78:1.88),ut(n.painted,.13,8.75,pt-.025,pt+.205,1.87,1.94);const kt=dt>0?2.55:1.02,qt=dt>0?1.62:1.07;ut(n.timberDark,kt,kt+qt,pt-.03,pt,.62,2.02);for(let tt=0;tt<28;tt++)ut(n.timber,kt,kt+qt,pt-.045,pt-.03,.63+tt*.049,.67+tt*.049);ut(n.painted,kt-.065,kt+qt+.065,pt-.22,pt,.51,.6),ut(n.terra,kt-.08,kt+qt+.08,pt-.24,pt,.6,.635);for(let tt=0;tt<=12;tt++){const zt=kt+qt*tt/12;ut(n.ironG,zt-.011,zt+.011,pt-.212,pt-.19,.63,2.07)}for(const tt of[.7,1.46,2.04]){ut(n.ironG,kt,kt+qt,pt-.22,pt-.18,tt,tt+.028);for(const zt of[kt,kt+qt])ut(n.ironG,zt-.012,zt+.012,pt-.2,pt,tt,tt+.028)}for(const tt of[1.3,2.2,4.7,5.6,6.5,7.4])ut(n.painted,tt-.4,tt+.4,.79,pt,0,.31),ut(n.coir,tt-.36,tt+.36,.84,pt-.05,.31,.32);const[o0,y0]=c0(Ne,.16,dt*1.01),[C0,et]=c0(Ne,.16,dt*2.38);h.push({p:[o0,y0],q:[C0,et],n:[-Ne.ax,-Ne.az],top:2.42,base:1.65})}const L0=ta.walls.find(X0=>X0.id==="elena-north-corner-patio-wall");for(let X0=0;X0<2;X0++){const st=L0.points[X0],dt=L0.points[X0+1],ut=Math.hypot(dt[0]-st[0],dt[1]-st[1]),pt=[(dt[0]-st[0])/ut,(dt[1]-st[1])/ut],kt=[pt[1],-pt[0]],qt={p:st,d:pt,n:kt,H:L0.height},o0=cs(qt);o0(n.stucco,X0===1?.012:-.12,ut,-L0.thickness,0,0,L0.height),o0(n.painted,-.14,ut+.14,-L0.thickness-.03,.04,L0.height,L0.height+.065);const y0=(C0,et=0)=>[st[0]+C0*pt[0]+et*kt[0],st[1]+C0*pt[1]+et*kt[1]];if(X0)Mh(n,qt,t,e,c,Z1.lamp.out+L0.thickness/2);else{const{centre:C0,y:et,tileW:tt,words:zt,gap:me}=Z1.sign,[xe,fe]=y0(C0-.04);p.push({x:xe,z:fe,y:et,nx:kt[0],nz:kt[1],text:zt.join(" "),w:zt.join("").length*tt+2*me});const Wt=L0.doors[0],Ut=Math.hypot(Wt.at[0]-st[0],Wt.at[1]-st[1]);for(let se=0;se<10;se++){const de=Ut+Wt.width*(se/10-.5);o0(n.timberDark,de,de+Wt.width/10-.003,0,.046,0,Wt.height)}o0(n.ironB,Ut-.07,Ut-.035,.04,.1,1.07,1.14)}for(const C0 of Z1.climbers.filter(et=>et.segment===X0))h.push({p:y0(C0.from),q:y0(C0.to),n:kt,top:C0.base+C0.height-.17,base:C0.base,stemAt:X0===0?.36:void 0})}const at=_e.doorWidth/2;Nt(n.painted,d,-2.5/2,_e.wallWidth/2,-.09,.09,0,_e.wallHeight+_e.rise);const ot=n.painted.seed,N0=n.terra.seed;n.painted.seed=n.terra.seed=-1;for(const X0 of _e.steps){Nt(n.painted,d,-X0.width/2,X0.width/2,X0.front,X0.back,0,X0.top-.02),Nt(n.painted,d,-X0.width/2+.001,X0.width/2-.001,X0.front+.002,X0.back-.001,X0.top-.02,X0.top-.003);for(let st=0;st<6;st++){const dt=X0.width*(st/6-.5);Nt(n.terra,d,dt,dt+X0.width/6-.004,X0.front,X0.back-.004,X0.top-.02,X0.top)}}n.painted.seed=ot,n.terra.seed=N0;{const{height:X0,ring:st}=_e.bed,[dt,ut]=_e.steps,[pt,kt]=Pt(d,st[0][0],st[0][1]),[qt,o0]=Pt(d,...c0(Ht,0,.92)),y0=ut.width/2,C0=dt.width/2+.14,et=-.18/2,tt=(Wt,Ut)=>c0(d,Wt,Ut),zt=[tt(y0,et),tt(y0,ut.back),tt(y0,dt.back),tt(C0-.003,dt.back),tt(C0-.003,o0-.003),tt(qt,o0-.003),tt(qt,et)],me=(Wt,Ut,se)=>n.painted.quad([Ut[0],se,Ut[1]],[Wt[0],se,Wt[1]],[Wt[0],X0,Wt[1]],[Ut[0],X0,Ut[1]]);me(zt[1],zt[2],ut.top-.02);for(let Wt=2;Wt<zt.length-1;Wt++)me(zt[Wt],zt[Wt+1],Wt===2?dt.top-.02:-.012);const xe=X0-.06,fe=[tt(C0+.035,kt+.105),tt(C0+.035,dt.back+.035),tt(pt+.014,dt.back+.035),tt(pt+.014,et-.11),tt(qt-.06,et-.11),tt(qt-.06,kt+.105)];n.painted.horizontal(zt,X0,!0,void 0,[fe]);for(let Wt=0;Wt<fe.length;Wt++)me(fe[Wt],fe[(Wt+1)%fe.length],xe);n.coir.horizontal(fe,xe)}{const{ring:X0,height:st}=_e.eastPlanter,[,,[dt],[,ut],[pt]]=X0.map(([Wt,Ut])=>Pt(d,Wt,Ut)),[kt,qt,o0]=_e.steps,y0=-qt.width/2,C0=-.18/2,et=(Wt,Ut)=>c0(d,Wt,Ut),tt=pt+.12,zt=[et(y0,C0),et(y0,o0.front),et(y0,qt.back-.004),et(y0,kt.back),et(-kt.width/2,kt.back),et(dt,kt.back),et(dt,ut+.03),et(dt-.009,ut+.009),et(dt-.03,ut),et(tt,ut),et(tt,-1.119),et(pt-.018,-1.119),et(pt-.018,C0),et(-2.5/2,C0)],me=(Wt,Ut,se)=>{for(let de=0;de<se;de++){const[Se,Ae]=Wt[de],[ke,$e]=Wt[(de+1)%Wt.length],io=Ut[de]??-.012;io>=st||n.painted.quad([Se,io,Ae],[ke,io,$e],[ke,st,$e],[Se,st,Ae])}};me(zt,[o0.top,qt.top-.02,qt.top,kt.top-.02],zt.length-1);const xe=[et(pt+.1,ut+.12),et(dt,ut+.12),et(dt,C0-.09),et(pt+.1,C0-.09)];n.painted.horizontal(zt,st,!0,void 0,[xe]);const fe=st-.065;me(xe,xe.map(()=>fe),xe.length),n.coir.horizontal(xe,fe)}{const X0=_e.rise,st=X0+_e.doorHeight,dt=at-.054,ut=dt-.077,pt=n.timberDark,kt=pt.seed,qt=(Wt,Ut,se)=>{const[de,Se]=c0(d,Wt,Ut);return[de,se,Se]},o0=[[X0+.009,X0+.124],[X0+.67,X0+.819],[st-.168,st-.079]];Nt(pt,d,-at,at,-.098,-.086,X0,st);for(const[Wt,Ut]of[[o0[0][1],o0[1][0]],[o0[1][1],o0[2][0]]]){const se=Ut-Wt,de=yt+os+.1;pt.seed=-se;for(let Se=0;Se<4;Se++){const Ae=ut*(Se*.5-1),ke=Ae+ut*.5,$e=(Xe,go)=>[Se%2?.106-Xe:Xe,de+(Se<2?go:se-go)],io=(Xe,go,Uo,j,F,X)=>pt.quadUV(qt(Xe,go,Wt),qt(Xe,go,Ut),qt(j,F,Ut),qt(j,F,Wt),$e(Uo,0),$e(Uo,se),$e(X,se),$e(X,0));io(Ae,-.098,0,Ae+.005,-.108,.003),io(Ae+.005,-.108,.003,ke-.005,-.108,.103),io(ke-.005,-.108,.103,ke,-.098,.106)}}pt.seed=kt;for(const Wt of[-1,1]){const Ut=(se,de,Se,Ae)=>Nt(pt,d,Wt>0?se:-de,Wt>0?de:-se,Se,-.097,X0,Ae);Ut(ut,dt,-.13,st-.079),Ut(dt+.009,at,-.125,st-.046),Ut(dt+.017,dt+.032,-.142,st-.061)}Nt(pt,d,-at,at,-.125,-.097,st-.046,st),Nt(pt,d,-dt-.032,dt+.032,-.142,-.097,st-.061,st-.046),pt.horizontal(ye(d,-dt-.032,dt+.032,-.142,-.098),st-.061,!1);for(const[Wt,Ut]of o0){const se=(de,Se,Ae,ke)=>pt.quadUV(qt(-ut,Se,de),qt(-ut,ke,Ae),qt(ut,ke,Ae),qt(ut,Se,de),[de,0],[Ae,0],[Ae,2*ut],[de,2*ut]);se(Wt,-.098,Wt,-.124),se(Wt,-.124,Wt+.007,-.13),se(Wt+.007,-.13,Ut-.007,-.13),se(Ut-.007,-.13,Ut,-.124),se(Ut,-.124,Ut,-.098)}const y0=-dt+.041,C0=X0+.81;Nt(n.ironB,d,y0-.017,y0+.017,-.141,-.128,C0-.126,C0+.058),Nt(n.ironB,d,y0-.009,y0+.009,-.18,-.139,C0-.009,C0+.009),Nt(n.ironB,d,y0-.012,y0+.079,-.184,-.17,C0-.009,C0+.009);const[et,tt]=c0(d,y0+.049,-.129),zt=new a0(-d.cx,0,-d.cz),me=new Bs().setFromUnitVectors(new a0(0,1,0),zt),xe=Zo([[.03,0],[.03,.007],[.014,.014],[.013,.03],[.027,.036],[.032,.053],[.025,.071],[0,.079]],0,0,0,16);Ze.push(xe.applyQuaternion(me).translate(et,C0-.091,tt));for(const Wt of[-at-_e.frame.width,at])Nt(n.painted,d,Wt,Wt+_e.frame.width,-.15,.1,0,2.36);Nt(n.painted,d,-at,at,-.15,.1,st,2.36),n.painted.horizontal(ye(d,-at,at,-.15,-.125),st,!1);const fe=(Wt,Ut,se,de,Se)=>{const Ae=$e=>{const io=Wt*($e/8-1),Xe=.0275*(1+Math.cos(Math.PI*io/Wt)),go=(Uo,j)=>{const[F,X]=c0(d,io,Uo);return[F,j+Xe,X]};return[go(Ut-.06,de),go(-Ut,de),go(-Ut,se),go(Ut-.06,se)]};let ke=Ae(0);n.painted.quad(ke[0],ke[1],ke[2],ke[3]);for(let $e=1;$e<=16;$e++){const io=Ae($e);for(let Xe=Se?0:1;Xe<4;Xe++){const go=(Xe+1)%4;n.painted.quad(ke[Xe],io[Xe],io[go],ke[go])}ke=io}n.painted.quad(ke[3],ke[2],ke[1],ke[0])};fe(_e.frame.copingHalfWidth-.027,.177,2.3,2.346,!1),fe(_e.frame.copingHalfWidth,.205,2.34,2.395,!0)}const Q0=ta.walls.find(X0=>X0.id==="cervantes-north-garden-wall-west"),[wt,xt]=Q0.points,Bt=Jt(xt,[wt[0]-xt[0],wt[1]-xt[1]]),It=Math.hypot(wt[0]-xt[0],wt[1]-xt[1]);Nt(n.painted,Bt,0,It,-.11,.11,0,Q0.height+Qt),Nt(n.painted,Bt,0,It,-.14,.14,Q0.height+Qt,Q0.height+Qt+.065);for(const X0 of[.15,2.6,6.2,9.5,13.8,18.3,21.6,25.2,28.7])h.push({p:c0(Bt,X0,-.13),q:c0(Bt,X0+2.12,-.13),n:[-Bt.cx,-Bt.cz],top:2.75,base:1.25});for(const X0 of[-.535,-.175])Nt(n.ironB,Ht,-1.015,-.665,X0-.175,X0+.175,0,.004),Nt(o,Ht,-1.004,-.676,X0-.164,X0+.164,.004,.006);fo.forEach((X0,st)=>{const dt=Qt*(st+1)/fo.length,[ut,pt,kt,qt]=ye(Ht,X0,fo[st+1]??ao,.02,.78),o0=(y0,C0,et=0)=>n.painted.quad([y0[0],et,y0[1]],[C0[0],et,C0[1]],[C0[0],dt,C0[1]],[y0[0],dt,y0[1]],0,et);o0(pt,ut),o0(qt,kt),o0(ut,qt,Qt*st/fo.length),st===fo.length-1&&o0(kt,pt),Nt(o,Ht,X0-.016,X0+.095,.01,.78,dt-.043,dt+.004)})}eh(n,e,t,p,h);const b0=Le,ht=6.05;Nt(n.stucco,b0,Lo,So,-ge-.3,-ge,0,ht),Nt(n.stucco,b0,Lo,So,ge,ge+.3,0,ht),Nt(n.painted,b0,Lo,So,-ge,ge,$o,$o+.25),Nt(n.stucco,b0,Lo,So,-ge-.3,ge+.3,ht-.2,ht),n.soffit.horizontal(ye(b0,Lo,So,-ge,ge),$o,!1),b.push($s(b0,Lo-.3,ge+.3,0,ht,ge-.1,Qt+1.48,.3)),b.push($s(b0,So-.3,ge+.3,0,ht,1.1,Qt+1.73,.3));{const[U,Y]=c0(b0,3.4,0);oc(n,b0,3.4,$o),a.push({x:U,y:$o-.39,z:Y}),c.push({x:U,y:$o-.39,z:Y,hanging:!0});const K=c0(b0,Lo-.3,-ge-.3),Q=c0(b0,Lo-.3,ge+.3),p0=Q[0]-K[0],Z=Q[1]-K[1],d0=Math.hypot(p0,Z),S0=[p0/d0,Z/d0];t1(n,{p:K,d:S0,n:[-b0.ax,-b0.az],len:d0,H:ht});const g0=c0(b0,1.68,ge-.01);p.push({x:g0[0],y:Qt+1.74,z:g0[1],nx:-b0.cx,nz:-b0.cz,text:"CALLE MIGUEL 1 19",w:1.04});for(const M0 of[-1,1]){const k0=($0,L0,at,ot,N0,Q0,wt)=>Nt($0,b0,L0,at,M0*ge-Math.max(M0*ot,M0*N0),M0*ge-Math.min(M0*ot,M0*N0),Qt+Q0,Qt+wt);k0(n.painted,Lo,7.1,0,.045,0,.14),k0(n.timberDark,2.24,3.96,0,.084,0,2.3),k0(n.painted,2.18,4.02,0,.26,0,.095),k0(n.terra,2.23,3.97,.08,.24,.095,.11);for(const $0 of[2.33,3.11]){k0(n.timber,$0,$0+.76,.084,.11,.11,2.22);for(const[L0,at]of[[.2,.86],[.97,2.13]])k0(n.timberDark,$0+.08,$0+.68,.11,.132,L0,at),k0(n.timber,$0+.11,$0+.65,.132,.145,L0+.035,at-.035)}for(const $0 of[3.02,3.16])k0(n.ironB,$0,$0+.034,.11,.19,.92,.98);k0(n.timberDark,5.13,5.91,0,.035,1,2.08);for(let $0=0;$0<18;$0++)k0(n.timber,5.16,5.88,.035,.056,1.04+.055*$0,1.08+.055*$0);k0(n.terra,5.08,5.96,0,.13,.96,1)}}{const U=jo.find($0=>$0.id==="miguel-inner"),Y=U.pts[U.pts.length-2],K=U.pts[U.pts.length-1],Q=Jt(Y,[K[0]-Y[0],K[1]-Y[1]]),p0=Math.hypot(K[0]-Y[0],K[1]-Y[1]);b.push($s(Q,p0-.6,2.6,0,3.6,.85,Qt+2,.35));for(const $0 of[-1,1]){const L0=(N0,Q0,wt,xt,Bt,It,X0)=>Nt(N0,Te,Q0,wt,$0>0?xt:-Bt,$0>0?Bt:-xt,Qt+It,Qt+X0);L0(n.painted,-.36,Mo-.94,1.27,1.55,0,3.4),L0(n.timberDark,1.08,2.58,1.2,1.275,0,2.25);for(const N0 of[1.14,1.85]){for(const[Q0,wt]of[[.12,.84],[.95,2.15]])L0(n.timber,N0,N0+.65,1.18,1.2,Q0,wt);L0(n.ironB,N0+.53,N0+.58,1.13,1.19,.89,.95)}L0(n.painted,1.03,2.63,1.03,1.265,0,.08);const at=c0(Te,Mo-1,$0*.54),ot=c0(Te,Mo-1,$0*1.7);h.push({p:at,q:ot,n:[-Te.ax,-Te.az],top:3.28,base:2.48})}n.soffit.horizontal(ye(Te,-.35,Mo,-1.27,1.27),$o,!1),Nt(n.painted,Te,-.35,Mo,-1.4,1.4,$o,$o+.24);for(const $0 of[2.55,7.35])oc(n,Te,$0,$o);for(const $0 of[-1,1]){const L0=1.27*$0,at=Math.min(L0,L0-$0*.05),ot=Math.max(L0,L0-$0*.05);Nt(n.timberDark,Te,6.35,7.26,at,ot,Qt,Qt+2.14);for(let N0=0;N0<3;N0++)Nt(n.timber,Te,6.43,7.18,at-.02,ot+.02,Qt+.16+N0*.63,Qt+.71+N0*.63)}b.push($s(Te,Mo-1.18,1.55,0,4,1.05,Qt+1.68,.24));const Z=c0(Q,p0-.6,2.6),d0=c0(Q,p0-.6,-2.6),S0=d0[0]-Z[0],g0=d0[1]-Z[1],M0=Math.hypot(S0,g0),k0=[S0/M0,g0/M0];t1(n,{p:Z,d:k0,n:[k0[1],-k0[0]],len:M0,H:3.6})}const Y0=(U,Y)=>{const[K,Q]=Pt(Ht,U,Y);return K>-.95&&K<4.3&&Q<0},W0=(U,Y)=>Tr(r,U,Y),K0=(U,Y)=>xo(ho[1],U,Y,.35)||xo(ho[2],U,Y,.35)||xo(ho[3],U,Y,.35)||xo(ho[0],U,Y,.1);for(const U of jo){let Y=0;for(let K=0;K+1<U.pts.length;K++){const Q=U.pts[K],p0=U.pts[K+1],Z=Math.hypot(p0[0]-Q[0],p0[1]-Q[1]),d0=[(p0[0]-Q[0])/Z,(p0[1]-Q[1])/Z];for(const S0 of[-1,1]){const g0=[-d0[1]*S0,d0[0]*S0],M0=.3;let k0=null,$0=null;const L0=ot=>{if(k0===null)return;const N0=k0,Q0=ot,wt=Q[0]+d0[0]*((N0+Q0)/2)+g0[0]*(U.hw+.06),xt=Q[1]+d0[1]*((N0+Q0)/2)+g0[1]*(U.hw+.06),Bt=di(wt,xt);if(U.id==="cervantes"&&S0>0&&(K===2||K===1&&N0>Z-1.3)){k0=null;return}if(U.id==="cervantes"&&K===1&&S0<0&&Math.abs(Q0-12.6)<.01&&N0<11.28){const It=(C0,et,tt)=>[Q[0]+d0[0]*C0+g0[0]*et,tt,Q[1]+d0[1]*C0+g0[1]*et],X0=[[N0,.75,.87,Bt+.2],[11.28,.75,.87,Bt+.2],[12.01,.785,.92,.014],[12.29,.86,.95,.014],[12.34,.911,.946,.014]].map(([C0,et,tt,zt])=>[It(C0,et,0),It(C0,tt,0),It(C0,et,zt),It(C0,tt,zt)]),[st,dt,ut,pt]=X0[0];n.painted.quad(dt,st,ut,pt);for(let C0=1;C0<X0.length;C0++){const[et,tt,zt,me]=X0[C0-1],[xe,fe,Wt,Ut]=X0[C0];n.painted.quad(et,xe,Wt,zt),n.painted.quad(fe,tt,me,Ut),n.painted.quad(me,zt,Wt,Ut)}const[kt,qt,o0,y0]=X0[X0.length-1];n.painted.quad(kt,qt,y0,o0),k0=null;return}if(U.id==="cervantes"&&K===2){const It=(st,dt,ut)=>[Q[0]+d0[0]*st+g0[0]*dt,ut,Q[1]+d0[1]*st+g0[1]*dt],X0=[N0,...N0<ao&&Q0>ao?[ao]:[],Q0];for(let st=1;st<X0.length;st++){const dt=X0[st-1],ut=X0[st],pt=.18+Qt*Math.min(1,dt/ao),kt=.18+Qt*Math.min(1,ut/ao),qt=S0>0?.75:.87,o0=1.62-qt;n.painted.quad(It(dt,qt,pt),It(dt,o0,pt),It(ut,o0,kt),It(ut,qt,kt)),n.painted.quad(It(dt,qt,0),It(dt,qt,pt),It(ut,qt,kt),It(ut,qt,0)),n.painted.quad(It(ut,o0,0),It(ut,o0,kt),It(dt,o0,pt),It(dt,o0,0))}k0=null;return}n.painted.obox(wt,xt,d0[0],d0[1],Q0-N0,.12,0,Bt+.2),k0=null},at=ot=>{if($0===null)return;const N0=$0,Q0=ot;if(Q0-N0>.5){const wt=U.front+.13,xt=Q[0]+d0[0]*((N0+Q0)/2)+g0[0]*wt,Bt=Q[1]+d0[1]*((N0+Q0)/2)+g0[1]*wt,It=K===2&&S0<0&&Math.abs(N0-4.2)<.01&&Q0===Z,X0=U.id==="cervantes"&&(It||rc(xt,Bt))?Xo([n.stucco.idx,n.painted.idx]):void 0,st=1.85;n.stucco.obox(xt,Bt,d0[0],d0[1],Q0-N0,.26,-.02,st),n.painted.obox(xt,Bt,d0[0],d0[1],Q0-N0+.02,.32,st,st+.06),n.painted.obox(xt,Bt,d0[0],d0[1],Q0-N0,.2,st+.06,st+.12),X0==null||X0();const dt=[Q[0]+d0[0]*N0+g0[0]*U.front,Q[1]+d0[1]*N0+g0[1]*U.front],ut=[Q[0]+d0[0]*Q0+g0[0]*U.front,Q[1]+d0[1]*Q0+g0[1]*U.front];h.push({p:dt,q:ut,n:[-g0[0],-g0[1]],top:st+.1})}$0=null};for(let ot=0;ot<Z;ot+=M0){const N0=ot+M0/2,Q0=Q[0]+d0[0]*N0+g0[0]*(U.hw+.06),wt=Q[1]+d0[1]*N0+g0[1]*(U.hw+.06);let xt=!W0(Q0,wt)&&!K0(Q0,wt);for(const zt of jo)zt!==U&&Us(zt,Q0,wt).d<zt.hw+.1&&(xt=!1);for(const zt of ho)xo(zt,Q0,wt,.05)&&(xt=!1);Q0>Zt.x0&&Q0<Zt.x1&&wt>Zt.z0&&wt<Zt.z1&&(xt=!1);const Bt=U.id==="pool-link"||U.id==="elena-north"&&N0<ii+8.8,It=U.id==="cervantes"&&S0>0&&Math.abs(Pt(d,Q0,wt)[0])<.72,X0=U===hi||U===ia&&(Y+N0>27.4||Y+N0<(S0>0?18.6:10)),st=U.id==="cervantes"&&S0<0&&Y0(Q0,wt);(It||Bt||X0||st)&&(xt=!1);const dt=U.id==="cervantes"&&rc(Q0,wt);xt&&!dt&&k0===null&&(k0=ot),(!xt||dt)&&L0(ot);const ut=Q[0]+d0[0]*N0+g0[0]*(U.front+.15),pt=Q[1]+d0[1]*N0+g0[1]*(U.front+.15);let kt=!W0(ut,pt)&&!K0(ut,pt)&&!yc(ut,pt,.3);for(const zt of jo)zt!==U&&Us(zt,ut,pt).d<zt.front+.05&&(kt=!1);Math.hypot(ut+145.08,pt-52.69)<3.3&&(kt=!1),(X0||st||Bt||U.id==="elena-north"&&S0>0&&N0>33||U.id==="cervantes"&&S0>0&&Y+N0>12.5)&&(kt=!1),kt&&$0===null&&($0=ot),kt||at(ot);const qt=(U.hw+.15+U.front)/2,o0=Q[0]+d0[0]*N0+g0[0]*qt,y0=Q[1]+d0[1]*N0+g0[1]*qt,[C0,et]=Pt(Ht,o0,y0);!(C0>-.8&&C0<4.2&&et<-.7&&et>-3)&&xt&&!W0(o0,y0)&&!yc(o0,y0,.1)&&Math.round(N0/M0)%2===0&&f.push({x:o0,z:y0,nx:g0[0],nz:g0[1],width:U.front-U.hw-.2,lane:U.id,s:Y+N0})}L0(Z),at(Z)}Y+=Z}}n.painted.obox((Zt.x0+Zt.x1)/2,Zt.z1+.1,1,0,Zt.x1-Zt.x0,.2,0,.5),oh(n),V5(n),H5(t,e);const j0=(U,Y,K=!0,Q="")=>{if(!U.vertexCount)return;const p0=new Yt(U.build(),Y);p0.castShadow=K,p0.receiveShadow=!0,p0.name=Q,t.add(p0)};j0(O,Et({key:"elena-sill",surface:`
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
}`}),!0,"elena-whitewash"),j0(w0,Et({key:"elena-pendant-glass",transparent:!0,physical:!0,params:{transparent:!0,depthWrite:!1,side:Vo},surface:`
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
}`}),!1,"elena-pendant-glass"),j0(s,wi(),!0,"eva-whitewash"),j0(n.stucco,e.stucco,!0,"stucco"),j0(n.painted,e.painted,!0,"painted"),j0(n.glass,e.glass,!1,"glass"),j0(n.timber,e.timber,!0,"timber"),j0(n.timberDark,e.timberDark,!0,"timberDark"),j0(n.ironG,e.ironGreen,!0,"ironG"),j0(n.ironB,e.ironBlack,!0,"ironB"),j0(n.terra,e.terracotta,!0,"terra"),j0(n.eaveClay,e.pot,!0,"eave-course"),j0(n.roof,e.roof,!0,"roof"),j0(n.soffit,e.painted,!1,"soffit"),j0(n.lantern,e.lanternPane,!1,"lantern"),j0(n.pane,e.lanternPane,!1,"lantern-panes");{const U=new X1(.032,12,8);for(const Y of a){const K=new Yt(U,e.bulb);K.position.set(Y.x,Y.y,Y.z),K.scale.set(1,1.35,1),t.add(K)}}if(Ze.length){const U=new Yt(hn(Ze),e.ironBlack);U.castShadow=!0,U.receiveShadow=!0,U.name="lantern-iron",t.add(U)}if(En.length){const U=new Yt(hn(En),e.terracotta);U.castShadow=!0,U.receiveShadow=!0,U.name="tile-mouths",t.add(U)}j0(o,e.junctionStone,!0,"elena-inserts"),j0(J,ph(),!1,"elena-lion-border"),j0(n.ceramic,e.ceramicBlue,!1,"ceramic"),j0(n.awning,e.awning,!0,"awnings"),j0(n.shutterG,e.timberGreen,!0,"shutters-green"),j0(n.coir,e.coir,!1,"doormats"),j0(n.hose,e.hose,!0,"hose"),j0(n.rubber,e.rubber,!1,"rubber");for(const[U,Y]of b.entries()){const K=new Yt(Y,U<2?e.painted:e.stucco);K.castShadow=!0,K.receiveShadow=!0,t.add(K)}return{group:t,masses:r,lanterns:c,climbers:h,beds:f,signs:p,bulbs:a}}function Ph(){return{stucco:dr(),stuccoWarm:dr(new Gt(1,.97,.92),"stuccoWarm"),painted:f5(),glass:v5(),timber:L1(new Gt(.3,.15,.07),"timber"),timberDark:L1(new Gt(.16,.085,.045),"timberDark"),timberBench:L1(new Gt(.11,.07,.045),"timberBench"),ironGreen:gc(new Gt(.035,.085,.055),"ironGreen"),ironBlack:gc(new Gt(.018,.018,.02),"ironBlack"),terracotta:u5(),rubber:p5(),roof:m5(),leaves:Ha("leaves",.72),bracts:Ha("bracts",.6),fronds:Ha("fronds",.5),bark:ha(),palmBark:ha(new Gt(.24,.19,.13),"palmbark"),pot:w5(),ceramicBlue:fa(null,new Gt(.55,.62,.78),"ceramicBlue"),ceramicWhite:fa(null,new Gt(.8,.8,.76),"ceramicWhite"),coping:x5(),steel:M5(),poolTile:z5(),awning:g5(),lantern:ur(7),lanternPane:k5(),bulb:ur(55),foliageCore:y5(),brass:b5(),lawnLime:Et({key:"elena-rim",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float grain = vnoise(wp*185.);
  float mottling = fbm2(wp.xz*13.+wp.y*5.);
  s.albedo = vec3(.89,.87,.83)*(.95+.05*mottling+.03*grain);
  s.rough=.91;
  s.height=.00075*grain+.0011*mottling;
  return s;
}`}),junctionStone:Et({key:"elena-aggregate",surface:mi+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  // IMG_2286/2355/2540. Only the three H3 nosings have this worn
  // edge. The two flush lids and E1 aggregate are separate below.
  float footprint = max(length(dFdx(wp)),length(dFdy(wp)));
  vec2 offset = wp.xz - vec2(${Ht.ox},${Ht.oz});
  vec2 axis = vec2(${Ht.ax},${Ht.az});
  float across = dot(offset,vec2(-axis.y,axis.x));
  float course = floor(wp.y*5.+.5);
  float station = course < 1.5 ? ${fo[0]} : (course < 2.5 ? ${fo[1]} : ${fo[2]});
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
}`}),lawn:Et({key:"elena-turf",uniforms:{uPoolPlan:{value:ri()}},surface:`
${ci}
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
}`}),cushion:bn(new Gt(.72,.68,.6),"cushion"),lounger:bn(new Gt(.75,.74,.72),"loungerframe"),lifeRing:bn(new Gt(.75,.12,.06),"lifering"),lifeRingWhite:bn(new Gt(.8,.8,.78),"liferingw"),soil:bn(new Gt(.12,.08,.05),"soil"),timberGreen:L1(new Gt(.035,.11,.06),"timberGreen"),coir:P5(),hose:bn(new Gt(.03,.22,.06),"hose"),soilMound:A5()}}function Ah(e,o,t){const{water:s,id:n}=o,a=new jt,c=new jt,h=new jt;h.horizontal(s,e5);const f=s.map(([p,g],u)=>{const[r,l]=s[(u+s.length-1)%s.length],[i,v]=s[(u+1)%s.length],x=Math.hypot(v-l,i-r);return(w,m)=>[p+(v-l)*w/x,m,g-(i-r)*w/x]});let d=0;for(let p=0;p<s.length;p++){const g=(p+1)%s.length,u=f[p],r=f[g],l=d+Math.hypot(s[p][0]-s[g][0],s[p][1]-s[g][1]);c.quadUV(u(0,-.4),r(0,-.4),r(0,0),u(0,0),[d,-.4],[l,-.4],[l,0],[d,0]);const i=[[0,-.018],[-.032,-.012],[-.042,.006],[-.034,.023],[-.02,.03],[.06,.002],[.063,0]];for(let v=1;v<i.length;v++){const x=i[v-1],w=i[v];a.quadUV(u(...x),r(...x),r(...w),u(...w),[d,0],[l,0],[l,.03],[d,.03])}d=l}for(const[p,g,u]of[[c,t.poolTile,"mosaic"],[a,t.coping,"coping"],[h,S5(o),"water"]]){const r=new Yt(p.build(),g);r.name=n+"-"+u,r.receiveShadow=!0,r.castShadow=u==="coping",e.add(r)}}function Ih(e,o){const t=new vo;t.name="pool-gardens";const s=[];for(const u of o)Ah(t,u,e);const n=[],a=(u,r=.022)=>{const l=new T1(u.map(i=>new a0(...i)));n.push(new M1(l,u.length*7,r,10,!1))},c=(u,r)=>{n.push(new Eo(.055,.07,.028,16).translate(u,.014,r))};function h(u,r,l){const[i,v]=l,x=r[0]-u[0],w=r[1]-u[1],m=Math.hypot(x,w);for(const z of[-1,1]){const[M,y]=z<0?u:r,b=i+x*z/2,S=v+w*z/2;c(M,y),a([[M,0,y],[M,.59,y],[(M+b)/2,.79,(y+S)/2],[b,.56,S],[b,-.96,S]]),s.push({x:M,z:y,r:.09})}for(const z of[-.12,-.44,-.76])n.push(new es(m,.028,.1).rotateY(-Math.atan2(w,x)).translate(i,z,v))}for(const u of o)for(const r of u.ladders??[])h(...r);for(const{steps:u}of o){if(!u)continue;const{start:[r,l],forward:[i,v]}=u;for(const x of[-.35,.35]){const w=(z,M)=>[r+z*i-x*v,M,l+z*v+x*i],m=w(-.35,0);c(m[0],m[2]),a([m,w(-.35,.68),w(-.21,.86),w(.12,.8),w(.95,.39),w(1.11,.21),w(1.11,-.74)]),s.push({x:m[0],z:m[2],r:.08})}}for(const[u,r]of o.flatMap(l=>l.showers??[]))c(u,r),a([[u,0,r],[u,1.8,r],[u-.03,1.99,r],[u-.19,2.13,r],[u-.33,2.13,r],[u-.36,2.09,r]],.024),n.push(new Eo(.031,.068,.046,20).translate(u-.36,2.07,r)),n.push(new Eo(.027,.03,.07,16).rotateZ(Math.PI/2).translate(u-.041,1.04,r)),s.push({x:u,z:r,r:.07});const f=[],d=[];for(const[u,r]of o.flatMap(l=>l.covers??[]))f.push(new Eo(.14,.14,.008,48).translate(u,.004,r)),d.push(new Eo(.012,.012,.003,12).translate(u+.08,.009,r));for(const[u,r]of o.flatMap(l=>l.drains??[])){const l=new jt;l.box(u-.19,0,r-.19,u+.19,.006,r+.19),f.push(l.build()),d.push(new Eo(.15,.15,.006,48).translate(u,.009,r));for(const i of[.054,.079,.104,.129])n.push(new nn(i,.004,6,48).rotateX(Math.PI/2).translate(u,.013,r));for(let i=0;i<4;i++)n.push(new es(.27,.005,.008).rotateY(i*Math.PI/4).translate(u,.014,r));n.push(new Eo(.042,.042,.01,24).translate(u,.015,r))}for(const[u,r]of[[f,e.coping],[d,e.ironBlack]]){if(!u.length)continue;const l=new Yt(hn(u),r);l.receiveShadow=!0,t.add(l)}const p=[],g=[];for(const{centre:u,rings:r}of o)for(const[l,i]of r??[]){const v=Math.atan2(u[0]-l,u[1]-i);c(l,i),n.push(new Eo(.025,.031,1.23,12).translate(l,.615,i));const x=w=>w.translate(0,0,.104).rotateY(v).translate(l,.92,i);n.push(new es(.042,.04,.21).rotateY(v).translate(l+.08*Math.sin(v),1.135,i+.08*Math.cos(v))),p.push(x(new nn(.287,.064,14,56)));for(let w=0;w<4;w++)g.push(x(new nn(.287,.066,14,6,.32).rotateZ(w*Math.PI/2-.16))),g.push(x(new nn(.351,.006,6,16,Math.PI/2).rotateZ(w*Math.PI/2)));s.push({x:l,z:i,r:.13})}for(const[u,r]of[[n,e.steel],[p,e.lifeRing],[g,e.lifeRingWhite]]){if(!u.length)continue;const l=new Yt(hn(u),r);l.castShadow=l.receiveShadow=!0,t.add(l)}return{group:t,obstacles:s}}function Th(e){const{group:o,obstacles:t}=Ih(e,[za,ka]),s=new jt,n=new jt;s.box(-.55,0,-.45,.55,.51,.45),s.box(-.575,.51,-.475,.575,.57,.475);for(const a of[-1,1]){const c=a*.265;n.box(c-.235,.048,.45,c+.235,.477,.454);for(let h=0;h<10;h++)s.box(c-.228,.062+.04*h,.454,c+.228,.09+.04*h,.472);n.box(c-.02,.38,.471,c+.02,.42,.485)}for(const[a,c]of[[s,e.painted],[n,e.ironBlack]]){const h=new Yt(a.build(),c);h.position.set(-171.28,0,19.6),h.rotation.y=40.1*Math.PI/180,h.castShadow=h.receiveShadow=!0,o.add(h)}return t.push({x:-171.28,z:19.6,r:.72}),{group:o,obstacles:t}}function Eh(e,o,t=!1){const n=Math.max(96,Math.round(512/o*.22)),a=document.createElement("canvas");a.width=512,a.height=n;const c=a.getContext("2d");c.fillStyle="#e9e6dc",c.fillRect(0,0,512,n);const h=Math.max(1,Math.round(o/.15));c.strokeStyle="rgba(120,120,110,0.55)",c.lineWidth=2;for(let d=1;d<h;d++)c.beginPath(),c.moveTo(d/h*512,0),c.lineTo(d/h*512,n),c.stroke();if(c.strokeStyle="#1d3f8f",c.lineWidth=n*.06,c.strokeRect(n*.07,n*.07,512-n*.14,n-n*.14),c.fillStyle="#1d3f8f",c.font="600 "+Math.round(n*.5)+"px Georgia, 'Times New Roman', serif",c.textAlign="center",c.textBaseline="middle",c.fillText(e,512/2,n*.54,512*.86),e==="CALLE ELENA 18 36"){c.clearRect(0,0,512,n);let d=0;for(const p of e.split(" ")){const g=p.length*34;c.fillStyle="#14181e",c.fillRect(d,15,g,66),c.fillStyle="#faf9ed",c.font="bold 44px Georgia, serif",c.fillText(p,d+g/2,50,g-6),d+=g+12}}if(t||e==="CALLE DE ELENA"||e==="CALLE MIGUEL 1 19"){const d=512/e.length;c.clearRect(0,0,512,n),c.font="bold "+Math.round(n*.81)+"px Georgia, serif",[...e].forEach((p,g)=>{p!==" "&&(c.fillStyle="#181923",c.fillRect(g*d+1,0,d-2,n),c.fillStyle="#fffced",c.fillText(p,(g+.5)*d,n*.54,d-5))})}const f=new I1(a);return f.colorSpace=Ec,f.anisotropy=4,f}function e1(e,o=18){return new Or(e.map(([t,s])=>new Re(t,s)),o)}function Dh(){const e=[[428,-8,180],[430,-6,90],[430,8,90],[425,13,0],[329,13,0],[325,10,-50],[323,4,0],[318,4,0],[315,8,35],[312,9,0],[106,9,0],[102,13,0],[96,13,0],[92,9,0],[69,9,0],[65,13,0],[60,13,0],[56,9,0]],o=new jt,t=64,s=o.vertex([0,-.008,0],[0,-1,0],0,0),n=o.vertex([0,.009,0],[0,1,0],0,0);let a=[];for(const[f,d,p]of e){const g=p*Math.PI/180,u=Array.from({length:t},(r,l)=>{const i=2*Math.PI*l/t,v=Math.cos(i),x=Math.sin(i),w=v*f/1e3,m=x*f/1e3;return o.vertex([w,d/1e3,m],[v*Math.sin(g),Math.cos(g),x*Math.sin(g)],w,m)});for(let r=0;r<t;r++){const l=(r+1)%t;a.length?(o.tri(a[r],u[r],u[l]),o.tri(a[r],u[l],a[l])):o.tri(s,u[r],u[l])}a=u}for(let f=0;f<t;f++)o.tri(n,a[(f+1)%t],a[f]);const c=Et({key:"elena-lawn-cover",surface:`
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
}`}),h=new Yt(o.build(),c);return h.name="elena-lawn-cover",h.position.set(-154.68,.098,61.42),h.receiveShadow=!0,h}function Gh(e,o){const t=new vo;t.name="props";const s=[],n=[];for(const m of o.signs){const z=m.h??(m.text.length<=3?.18:.22),M=new Hr(m.w,z),y=fa(Eh(m.text,m.w,m.darkTiles),new Gt(.8,.8,.76),"sign-"+m.text.replace(/\s/g,"")),b=new Yt(M,y);b.position.set(m.x+m.nx*.012,m.y,m.z+m.nz*.012),b.lookAt(m.x+m.nx,m.y,m.z+m.nz),t.add(b)}const a=e1([[0,0],[.17,0],[.2,.05],[.25,.42],[.28,.46],[.29,.5],[.255,.5],[.23,.46],[0,.44]]),c=e1([[0,0],[.11,0],[.13,.04],[.16,.28],[.18,.31],[.15,.31],[0,.29]]),h=e1([[0,0],[.12,0],[.2,.12],[.24,.3],[.2,.48],[.16,.52],[.18,.55],[.14,.55],[0,.5]]),f=e1([[0,0],[.22,0],[.27,.035],[.255,.04],[.2,.012],[0,.012]],24),d=[[0,0],[.17,0],[.18,.023],[.185,.07],[.245,.41],[.265,.417],[.272,.476],[.268,.486],[.249,.486],[.232,.436],[0,.436]],p=e1(d,32),g=p.getIndex().array,u=(d.length-1)*6,r=[],l=[];for(let m=0;m<g.length;m+=u){const z=m+u;r.push(...g.subarray(m,z-6)),l.push(...g.subarray(z-6,z))}p.setIndex(r.concat(l)),p.clearGroups(),p.addGroup(0,r.length,0),p.addGroup(r.length,l.length,1);const i=Et({key:"elena-arch-clay",surface:`PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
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
    }`}),v=(m,z,M,y,b="none",S=!1,P=0)=>{const A=P?new Yt(p,[i,e.soil]):new Yt(S?h:y?a:c,S?e.ceramicBlue:e.pot);P&&!y&&A.scale.set(.66,.64,.66),A.position.set(m,z+(P?.012*(y?1:.7):.03),M);const G=new Yt(f,P?i:e.pot);G.position.set(m,z,M),G.scale.setScalar(y?1:.7),G.receiveShadow=!0,t.add(G),A.rotation.y=m*3.1,A.castShadow=!0,A.receiveShadow=!0,t.add(A);const q=y?.5:S?.55:.31;s.push({x:m,y:z+q+(P&&y?.47-P*.055:y?.45:.26),z:M,r:P&&y?.46:y?.48:.28,n:y?520:180,flower:b,hall:!!P}),n.push({x:m,z:M,r:y?.38:.25})};for(const m of[-1,1]){const[z,M]=c0(St,8.25,m);v(z,yt,M,!0,"none",!1,m)}const x=new jt,w=new jt;for(const[m,z]of[[9.55,-.91],[10.08,.92],[11.15,-.93],[11.55,.94]]){const[M,y]=c0(St,m,z),b=(S,P,A,G,q,I,T)=>{const[E,R]=c0(St,m+P,z+A);S.obox(E,R,St.ax,St.az,G,q,yt+I,yt+T)};b(x,0,0,.677,.395,0,.255),b(w,0,0,.636,.357,.255,.292);for(const S of[-1,1])b(x,S*.33,0,.04,.42,.255,.314),b(x,0,S*.19,.62,.04,.255,.314);n.push({x:M,z:y,r:.25}),s.push({x:M,y:yt+.57,z:y,r:.28,n:180,flower:"none",hall:!0});for(let S=0;S<3;S++){const[P,A]=c0(St,m+.24*S,z);s.push({x:P,y:yt+.81+S*.23+(z>0?.12:0),z:A,r:.34+.03*S,n:235,hall:!0})}}for(const m of[new Yt(x.build(),e.painted),new Yt(w.build(),e.soil)])m.castShadow=m.receiveShadow=!0,m.name="elena-hedge-bed",t.add(m);for(const[m,z,M]of[[1.78,-ge+.35,!0],[1.68,ge-.35,!0],[5.6,-ge+.3,!1]]){const[y,b]=c0(Le,m,z);v(y,Qt,b,M,"none",!M)}for(const m of[-1,1]){const[z,M]=c0(Te,Mo-1.72,m*.86);v(z,Qt,M,!1,"red")}for(const[m,z]of[[-150.6,46.7],[-158.6,26.6],[-146,47.6]])v(m,0,z,!1,"red");{const m=new jt,[z,M]=c0(Le,5.75,ge-.28),y=Le.ax,b=Le.az;for(let P=-2;P<=2;P++)m.obox(z+Le.cx*P*.082,M+Le.cz*P*.082,y,b,1.5,.074,.42,.46);for(const P of[.55,.67,.79])m.obox(z+Le.cx*.17,M+Le.cz*.17,y,b,1.5,.045,P,P+.105);for(const P of[-.65,.65])m.obox(z+y*P,M+b*P,y,b,.06,.4,0,.42),m.obox(z+y*P+Le.cx*.17,M+b*P+Le.cz*.17,y,b,.05,.05,.42,.9);const S=new Yt(m.build().translate(0,Qt,0),e.timberBench);S.castShadow=!0,S.receiveShadow=!0,t.add(S),n.push({x:z+y*.5,z:M+b*.5,r:.35},{x:z-y*.5,z:M-b*.5,r:.35})}return t.add(Dh()),{group:t,balls:s,obstacles:n}}const qh=`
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
}`,Rh=`
layout(location = 1) out highp vec4 gNormal;
uniform vec3 uSunColor; uniform float uGain;
varying float vLit; varying float vFade;
void main(){
  vec2 c = gl_PointCoord - 0.5;
  float a = smoothstep(0.5, 0.1, length(c));
  if (vLit < 0.5 || a < 0.01) discard;
  gl_FragColor = vec4(uSunColor * uGain * a * vFade, 1.0);
  gNormal = vec4(0.0);
}`;function _h(e){const o=new vo;o.name="motes";const t=[];for(const n of e){const a=new Float32Array(n.n*3),c=new Float32Array(n.n*4);for(let l=0;l<n.n;l++)c[l*4]=Math.random(),c[l*4+1]=Math.random(),c[l*4+2]=Math.random(),c[l*4+3]=Math.random();const h=new Bo;h.setAttribute("position",new Hc(a,3)),h.setAttribute("aSeed",new Hc(c,4));const f=n.a1-n.a0,d=n.c1-n.c0,p=new Ic({vertexShader:qh,fragmentShader:Rh,uniforms:{uTime:Vt.uTime,uSunColor:Vt.uSunColor,tShadow:{value:null},uShadowMat:{value:new Ye},uBoxMin:{value:new a0(0,n.y0,0)},uBoxSize:{value:new a0(f,n.y1-n.y0,d)},uPx:{value:800},uBias:{value:.001},uGain:{value:1.6}},blending:m2,depthWrite:!1,transparent:!0}),g=new v2(h,p);g.frustumCulled=!1;const[u,r]=c0(n.f,n.a0,n.c0);g.matrixAutoUpdate=!1,g.matrix.makeBasis(new a0(n.f.ax,0,n.f.az),new a0(0,1,0),new a0(n.f.cx,0,n.f.cz)),g.matrix.setPosition(u,0,r),g.renderOrder=20,o.add(g),t.push(p)}return{group:o,bind:(n,a)=>{const c=n.shadow.map;for(const h of t)h.uniforms.tShadow.value=c?c.texture:null,h.uniforms.uShadowMat.value.copy(n.shadow.matrix),h.uniforms.uPx.value=a,h.uniforms.uBias.value=Math.abs(n.shadow.bias)*1.5+3e-4,h.visible=!!c}}}async function Wh(e,o,t){const s=new vo;s.name="world";const n=Ph(),a=()=>new Promise(D=>setTimeout(D,0));o(.05,"Laying the terracotta");const c=d5(D5(q5)),h=new Yt(D3(yi),c);h.receiveShadow=!0,h.name="ground",s.add(h);{const D=new Bo,_=[[1,Do,-Ct,.12],[Qe.level.rampLength,Do,.12,Ct],[Do,Ee.a1,-Ee.hw,Ee.hw],[Oe.a0,Oe.a1+.3,-1.7,Oe.hw]],L=[],C=[];for(const[V,B,O,J]of _){const h0=L.length/3;for(const[x0,m0]of[[V,O],[B,O],[B,J],[V,J]]){const[G0,F0]=c0(St,x0,m0);L.push(G0,yt,F0)}C.push(h0,h0+2,h0+1,h0,h0+3,h0+2)}if(D.setAttribute("position",new Me(L,3)),D.setAttribute("normal",new Me(L.map((V,B)=>B%3===1?1:0),3)),D.setAttribute("uv",new Me(new Array(L.length/3*2).fill(0),2)),D.setIndex(C),D.computeVertexNormals(),D.getAttribute("normal").getY(0)<0){for(let V=0;V<C.length;V+=3)[C[V+1],C[V+2]]=[C[V+2],C[V+1]];D.setIndex(C),D.computeVertexNormals()}const H=new Yt(D,c);H.receiveShadow=!0,s.add(H)}await a();const f=new jt,d=(D,_,L,C,N,H,V=H)=>{const B=(O,J,h0)=>{const[x0,m0]=c0(D,O,J);return[x0,h0,m0]};f.quad(B(_,C,H),B(_,N,H),B(L,N,V),B(L,C,V))},p=-1.075;d(Ht,0,ao,p,.02,0,Qt);const[g,u]=c0(Ht,0,p),[r,l]=c0(Ht,ao,p),i=[-Ht.cx,0,-Ht.cz];f.tri(f.vertex([g,0,u],i,0,0),f.vertex([r,Qt,l],i,ao,Qt),f.vertex([r,0,l],i,ao,0)),fo.forEach((D,_)=>d(Ht,D,fo[_+1]??ao,.02,.78,Qt*(_+1)/fo.length)),s.add(K3(n,c)),s.add(G3(n)),s.add(E3(n,c)),s.add(_3(n,t.foliageDensity)),s.add(Y3(n)),d(Ht,ao,Xr,-1.12,1.12,Qt);const v=(D,_=!1)=>{const L=V=>Pt(Ht,...c0(Le,V,D))[1],C=_?So:(-1.12-L(0))/(L(1)-L(0)),[N,H]=c0(Le,C,D);return[N,Qt+(_?.001:0),H]};f.quad(v(-ge),v(ge),v(ge,!0),v(-ge,!0)),d(Ro,0,ce.end,-.64,ce.across[0],0,.5),ce.risers.forEach((D,_)=>d(Ro,D+Ks,ce.risers[_+1]??ce.end,ce.across[0],ce.across[1],.5*(_+1)/ce.risers.length)),s.add(J3(n));const x=jo.find(D=>D.id==="miguel-inner");for(let D=1;D<x.pts.length;D++){const[_,L]=x.pts[D-1],[C,N]=x.pts[D],H=Jt([_,L],[C-_,N-L]);d(H,-.07,Math.hypot(C-_,N-L)+.07,-1.15,1.15,Qt+5e-4*D)}const w=(D,_)=>{const[L,C]=c0(Te,-.35,D);if(_)return[L,Qt+.002,C];const H=(-1.5-Pt(Ue,L,C)[1])/(Te.ax*Ue.cx+Te.az*Ue.cz);return[L+Te.ax*H,Qt,C+Te.az*H]};f.quad(w(-1.27,!0),w(1.27,!0),w(1.27,!1),w(-1.27,!1)),li.draw(f);const m=new Yt(f.build(),c);m.receiveShadow=!0,m.name="cervantes-upper-lane",s.add(m),o(.2,"Raising the walls");const z=kh(n);z.signs.push(...ol),s.add(z.group),s.add(T5(n,t.foliageDensity,!1)),await a(),o(.45,"Filling the pools");const M=Th(n);s.add(M.group);const y=Gh(n,z);s.add(y.group),await a();const b=[...M.obstacles,...y.obstacles],S=(D,_)=>{if(j5(D,_))return!1;const[L,C]=Pt(St,D,_);if(L>=Ee.a1-.34&&L<=Oe.a1&&Math.abs(C)<Oe.hw)return!1;const N=L>Do-.55?1.15:Ct;let H=L>=-1.38&&L<Ee.a1-.34&&Math.abs(C)<N-.22;if(uc(L,C,.22)&&(H=!0),L>=0&&L<Ee.a1&&Math.abs(C)<Ct&&!H)return!1;for(const rt of jo){const w0=Us(rt,D,_);w0.d<=rt.hw-.05&&w0.s>=rt.walk[0]&&w0.s<=rt.walk[1]&&(H=!0)}if(!H)for(const rt of ho)xo(rt,D,_,-.22)&&(H=!0);!H&&D>Zt.x0+.25&&D<Zt.x1&&_>Zt.z0+.25&&_<Zt.z1-.25&&(H=!0),!H&&D>-137.65&&D<-119.7&&_>85.8&&_<99.3&&(H=dc(D,_)||D>-137.58+Math.max(0,_-89.43)*.45&&D<-121&&_>86.3&&_<98),F3(D,_)&&(H=!0);const[V,B]=Pt(D1,D,_);V>=-.56&&V<Xs-.22&&Math.abs(B)<.31&&(H=!0);const[O,J]=Pt(Ro,D,_);if(O>=0&&O<ce.end&&(J<-.6||J>ce.across[1])&&Math.abs(J)<1.4||O>2.4&&O<3.7&&Math.abs(J)>.61&&Math.abs(J)<1.4||(H=$2(D,_)||Hl(D,_)||sr(D,_)||(J2(D,_)??H),q2(D,_)||!H&&!D2(D,_))||_>89&&_<101&&D<-134&&D>-140&&(We(D,_,bc)||Fo(D,_,bc)<.22))return!1;const[h0,x0]=Pt(Te,D,_);if(h0>Mo-1.39&&h0<Mo-.78&&Math.abs(x0)>.8&&Math.abs(x0)<1.8||h0>-.78&&h0<.1&&Math.abs(x0)>.63&&Math.abs(x0)<1.9)return!1;const[m0,G0]=Pt(Ne,D,_);if(m0>-1&&m0<.4&&Math.abs(G0)>.51&&Math.abs(G0)<3.9)return!1;const[F0,B0]=Pt(Le,D,_);if(Math.abs(F0-So+.15)<.36&&Math.abs(B0)>.9&&Math.abs(B0)<ge+.3||F0>Lo-.48&&F0<Lo+.15&&Math.abs(B0)>1.14&&Math.abs(B0)<1.94||Jl(D,_,.38)||Kl(D,_,.38))return!1;for(const rt of b)if(Math.hypot(D-rt.x,_-rt.z)<rt.r+.2)return!1;return!0};o(.6,"Training the bougainvillea");const P=hh(n,z,t.foliageDensity,(D,_,L)=>yc(D,_,L),y.balls);s.add(P.group);const A=R5(P.group,n,t.foliageDensity);for(const D of P.obstacles)b.push(D);await a();const G=[];for(const D of z.lanterns.filter(_=>_.hanging)){const _=new g2(16761993,1.3,6.5,2);_.position.set(D.x,D.y-.9,D.z),_.castShadow=!1,s.add(_),G.push(_)}const q=[];{const[D,_]=c0(St,Do/2,0);q.push([D,_,St.ax,St.az,Do/2,Ct,zs,2.4]);const[L,C]=c0(Le,(So+Lo)/2,0),[N,H]=c0(Te,Mo/2,0);q.push([N,H,Te.ax,Te.az,Mo/2,1.27,$o,1.5]),q.push([L,C,Le.ax,Le.az,(So-Lo)/2,ge,$o,2.2])}Hn("covered passages",q.length,Vt.uCoverA.value.length),q.forEach((D,_)=>{Vt.uCoverA.value[_].set(D[0],D[1],D[2],D[3]),Vt.uCoverB.value[_].set(D[4],D[5],D[6],D[7])});const I=q.map(D=>({cx:D[0],cz:D[1],ax:D[2],az:D[3],halfLen:D[4]+1.2,halfWidth:D[5]+.2,height:D[6]+.2,density:.2}));{const D=Ee.a0,_=Oe.a1,[L,C]=c0(St,(D+_)/2,0);I.push({cx:L,cz:C,ax:St.ax,az:St.az,halfLen:(_-D)/2,halfWidth:Ee.hw+.2,height:3.6,density:.18})}Hn("shaft air boxes",I.length,Ge.air);const T=(D,_)=>{for(const L of q){const C=D-L[0],N=_-L[1],H=C*L[2]+N*L[3],V=-C*L[3]+N*L[2];if(Math.abs(H)<L[4]&&Math.abs(V)<L[5]+.1)return Math.min(1,(L[4]-Math.abs(H))/2)}return 0},E=(D,_)=>{for(const N of xi.mats){const H=D-N.x,V=_-N.z,B=Math.cos(N.angle),O=Math.sin(N.angle);if(Math.abs(B*H+O*V)<N.along&&Math.abs(-O*H+B*V)<N.across)return"pebble"}const[L,C]=Pt(St,D,_);if(uc(L,C)&&Math.abs(C)>Ct)return"tile";if(L>0&&L<1.65&&C>.12&&C<Ct)return"rubber";for(const N of ho)if(xo(N,D,_)&&N.kind===2)return"glaze";if(sr(D,_)&&ti(D,_)[0]>=.15)return"tile";if(dc(D,_)||_>85&&D>-139)return"deck";for(const N of jo)if(Us(N,D,_).d<N.hw&&N.kind===2)return"glaze";return"tile"},R=_h([{f:St,a0:.2,a1:Do,c0:-Ct+.05,c1:Ct-.05,y0:yt+.1,y1:zs-.1,n:1400},{f:St,a0:Do,a1:Oe.a1,c0:-1.7,c1:Oe.hw,y0:yt+.1,y1:3.3,n:1600}]);s.add(R.group),e.add(s),o(1,"Ready");const W=[...P.emitters,{x:mc[0],z:mc[1],kind:"pool"},{x:pc[0],z:pc[1],kind:"pool"}];return{group:s,sections:A,mats:n,arch:z,walkable:S,groundY:di,surfaceAt:E,coverAt:T,airs:I,lights:G,emitters:W,motes:R}}const Ch=2.1,Gr=3.8,Lh=.75;class jh{constructor(o){it(this,"x",0);it(this,"z",0);it(this,"yaw",0);it(this,"pitch",0);it(this,"eye",1.62);it(this,"y",0);it(this,"vx",0);it(this,"vz",0);it(this,"phase",0);it(this,"crouchT",0);it(this,"yawVel",0);it(this,"dip",0);it(this,"lastGround",0);it(this,"onStep",null);it(this,"speed",0);this.env=o}teleport(o,t,s,n,a){this.x=o,this.z=t,this.yaw=s*Math.PI/180,this.pitch=n*Math.PI/180,this.vx=this.vz=0,this.lastGround=this.env.groundY(o,t),this.y=a!==void 0?a-this.eye:this.lastGround}update(o,t,s){var y;this.yaw+=t.lookDX,this.pitch=Math.max(-1.35,Math.min(1.35,this.pitch-t.lookDY)),this.yawVel=this.yawVel*.85+t.lookDX/Math.max(o,.001)*.15;const n=t.crouch?1:0;this.crouchT+=(n-this.crouchT)*Math.min(1,o*8);const a=t.crouch?Lh:t.run?Gr:Ch,c=Math.sin(this.yaw),h=-Math.cos(this.yaw),f=Math.cos(this.yaw),d=Math.sin(this.yaw);let p=c*t.move.y+f*t.move.x,g=h*t.move.y+d*t.move.x;const u=Math.hypot(p,g);u>1&&(p/=u,g/=u);const r=p*a,l=g*a,i=u>.01?7:9;this.vx+=(r-this.vx)*Math.min(1,o*i),this.vz+=(l-this.vz)*Math.min(1,o*i);const v=this.x,x=this.z,w=Math.max(1,Math.ceil(Math.hypot(this.vx,this.vz)*o/.08));for(let b=0;b<w;b++){const S=this.vx*o/w,P=this.vz*o/w,A=this.x+S,G=this.z+P;this.env.walkable(A,G)?(this.x=A,this.z=G):this.env.walkable(A,this.z)?(this.x=A,this.vz*=.5):this.env.walkable(this.x,G)?(this.z=G,this.vx*=.5):(this.vx*=.2,this.vz*=.2)}const m=Math.hypot(this.x-v,this.z-x);this.speed=o>0?m/o:0;const z=this.env.groundY(this.x,this.z);Math.abs(z-this.lastGround)>.05&&(this.dip=Math.min(.05,this.dip+.025)),this.lastGround=z,this.y+=(z-this.y)*Math.min(1,o*10),this.dip*=Math.exp(-o*7);const M=this.phase;this.phase+=m*(t.run?2.15:2.6),Math.floor(M/Math.PI)!==Math.floor(this.phase/Math.PI)&&this.speed>.3&&((y=this.onStep)==null||y.call(this,this.speed))}apply(o,t,s){const n=this.eye-(this.eye-1.05)*this.crouchT,a=t,c=Math.min(1,this.speed/Gr),h=Math.abs(Math.sin(this.phase))*(.022+.03*c)*a*Math.min(1,this.speed/.6),f=Math.sin(this.phase)*.012*a*Math.min(1,this.speed/.6),d=Math.sin(s*1.6)*.004*a,p=Math.cos(this.yaw),g=Math.sin(this.yaw);o.position.set(this.x+p*f,this.y+n+h+d-this.dip*a,this.z+g*f),o.rotation.order="YXZ";const u=ee.clamp(-this.yawVel*.012,-.05,.05)*a+Math.sin(this.phase*.5)*.004*a*c;o.rotation.set(this.pitch+Math.sin(s*.9)*.002*a,-this.yaw,u)}}function qr(e,o,t=!1){const s=Math.floor(e.sampleRate*o),n=e.createBuffer(2,s,e.sampleRate);for(let a=0;a<2;a++){const c=n.getChannelData(a);let h=0,f=0,d=0;for(let p=0;p<s;p++){const g=Math.random()*2-1;t?(h=.99765*h+g*.099,f=.963*f+g*.2965,d=.57*d+g*1.0526,c[p]=(h+f+d+g*.1848)*.18):c[p]=g}}return n}function Rr(e,o,t){const s=Math.floor(e.sampleRate*o),n=e.createBuffer(2,s,e.sampleRate);for(let a=0;a<2;a++){const c=n.getChannelData(a);for(let h=0;h<s;h++){const f=h/e.sampleRate;c[h]=(Math.random()*2-1)*Math.pow(1-f/o,3)*.5}for(const h of t){const f=Math.floor((h+a*.0031)*e.sampleRate);f<s&&(c[f]+=.6*(1-h/o))}}return n}class Fh{constructor(o){it(this,"ctx",null);it(this,"master");it(this,"dry");it(this,"wetIn");it(this,"wetOut");it(this,"passageSend");it(this,"courtSend");it(this,"noise");it(this,"pink");it(this,"cicadas",[]);it(this,"pools");it(this,"poolGain");it(this,"poolPanner");it(this,"outside");it(this,"nextSong",0);it(this,"nextVoice",0);it(this,"birds");it(this,"whistle");it(this,"enabled",!0);this.pools=o.filter(t=>t.kind==="pool"),this.birds=o.filter(t=>t.kind==="cicada")}start(){if(!this.enabled)return;if(this.ctx){this.ctx.state!=="running"&&this.ctx.resume();return}const o=window.AudioContext||window.webkitAudioContext;if(!o)return;const t=new o;this.ctx=t,t.resume(),this.noise=qr(t,3),this.pink=qr(t,6,!0);const s=t.createBiquadFilter();s.type="highpass",s.frequency.value=36;const n=t.createDynamicsCompressor();n.threshold.value=-18,n.ratio.value=3,this.master=t.createGain(),this.master.gain.value=0,this.master.gain.setTargetAtTime(.9,t.currentTime,.18),this.master.connect(s).connect(n).connect(t.destination),this.dry=t.createGain(),this.dry.connect(this.master),this.outside=t.createGain(),this.outside.connect(this.dry),this.wetIn=t.createGain(),this.wetOut=t.createGain(),this.wetOut.gain.value=.5,this.wetOut.connect(this.master);const a=t.createConvolver();a.buffer=Rr(t,.75,[.009,.018,.027,.041,.055]);const c=t.createConvolver();c.buffer=Rr(t,1.3,[.03,.07]),this.passageSend=t.createGain(),this.courtSend=t.createGain(),this.passageSend.gain.value=0,this.courtSend.gain.value=.25,this.wetIn.connect(this.passageSend).connect(a).connect(this.wetOut),this.wetIn.connect(this.courtSend).connect(c).connect(this.wetOut),t.listener.positionY.value=1.6,this.beds()}setEnabled(o){o&&!this.enabled&&this.ctx&&(this.nextSong=this.ctx.currentTime+.6),this.enabled=o,this.ctx&&this.master.gain.setTargetAtTime(o?.9:0,this.ctx.currentTime,.1)}loop(o,t=1){const s=this.ctx.createBufferSource();return s.buffer=o,s.loop=!0,s.playbackRate.value=t,s.loopStart=Math.random()*.5,s.start(0,Math.random()*o.duration),s}panner(o,t,s,n=3,a=1.2){const c=this.ctx.createPanner();return c.panningModel="HRTF",c.distanceModel="inverse",c.refDistance=n,c.rolloffFactor=a,c.positionX.value=o,c.positionY.value=t,c.positionZ.value=s,c}beds(){const o=this.ctx;{const t=this.loop(this.pink,1),s=o.createBiquadFilter();s.type="bandpass",s.frequency.value=1400,s.Q.value=.4;const n=o.createGain();n.gain.value=.016;const a=o.createOscillator();a.frequency.value=.07;const c=o.createGain();c.gain.value=.009,a.connect(c).connect(n.gain),a.start(),t.connect(s).connect(n).connect(this.outside)}for(const[t,s,n]of[[-214,8.3,.67],[-75,11.8,.84]]){const a=o.createBiquadFilter();a.type="lowpass",a.frequency.value=750,a.Q.value=-3;const c=o.createGain();c.gain.value=.037;const h=o.createOscillator();h.frequency.value=1/s;const f=o.createGain();f.gain.value=.022,h.connect(f).connect(c.gain);const d=o.createGain();d.gain.value=420,h.connect(d).connect(a.frequency),h.start(),this.loop(this.pink,n).connect(a).connect(c).connect(this.panner(t,0,250,85,.35)).connect(this.outside)}this.trees(this.birds);{const t=this.loop(this.noise,.5),s=o.createBiquadFilter();s.type="bandpass",s.frequency.value=600,s.Q.value=3,this.poolGain=o.createGain(),this.poolGain.gain.value=0;const n=o.createOscillator();n.frequency.value=.6;const a=o.createGain();a.gain.value=300,n.connect(a).connect(s.frequency),n.start(),this.poolPanner=this.panner(0,0,0,4.5,1.1),t.connect(s).connect(this.poolGain).connect(this.poolPanner).connect(this.dry)}this.whistle=o.createPeriodicWave([0,0,0,0],[0,1,.085,.025]),this.nextSong=o.currentTime+.65}trees(o){const t=this.ctx,s=[];for(const n of o)s.every(a=>Math.hypot(a.x-n.x,a.z-n.z)>12)&&s.push(n);for(const n of s.slice(0,7)){const a=this.loop(this.noise,1),c=t.createBiquadFilter();c.type="bandpass",c.frequency.value=4200+Math.random()*2500,c.Q.value=6;const h=t.createGain();h.gain.value=0;const f=t.createOscillator();f.type="square",f.frequency.value=55+Math.random()*60;const d=t.createGain();d.gain.value=.5,f.connect(d).connect(h.gain),f.start();const p=t.createGain();p.gain.value=0;const g=this.panner(n.x,3.5,n.z,2.5,1.4);a.connect(c).connect(h).connect(p).connect(g),g.connect(this.dry),g.connect(this.wetIn),this.cicadas.push({g:p,p:g,x:n.x,z:n.z})}}add(o){const t=o.filter(s=>s.kind==="cicada");this.birds.push(...t),this.pools.push(...o.filter(s=>s.kind==="pool")),this.ctx&&this.trees(t)}song(o,t){const s=this.ctx,n=this.nextVoice;this.nextVoice=1-n;const a=this.birds.filter(g=>{const u=Math.hypot(o-g.x,t-g.z);return u>5&&u<17}),c=a[Math.floor(Math.random()*a.length)]??this.birds[0];if(!c){this.nextSong=1/0;return}const h=this.panner(c.x,4.4,c.z,8,.65);h.connect(this.outside);const f=.91+Math.random()*.18;let d=s.currentTime+.04;const p=(g,u,r,l,i)=>{const v=s.createOscillator();v.setPeriodicWave(this.whistle);const x=g*(.9+Math.random()*.2);v.frequency.setValueAtTime(u*f,d),v.frequency.exponentialRampToValueAtTime(r*f,d+x*.32),v.frequency.exponentialRampToValueAtTime(l*f,d+x*.86),v.frequency.exponentialRampToValueAtTime(l*f*.92,d+x);const w=s.createGain();w.gain.setValueAtTime(0,d);const m=i*(2+Math.random()*.5);w.gain.linearRampToValueAtTime(m,d+.012),w.gain.exponentialRampToValueAtTime(m*.65,d+x*.62),w.gain.linearRampToValueAtTime(0,d+x),v.connect(w).connect(h),v.start(d),v.stop(d+x),d+=x+.008+Math.random()*.014};if(!n)p(.19,1740,2310,2100,.021),p(.1,2040,1790,1590,.016),d+=.08+Math.random()*.12,p(.13,1470,1690,2590,.019),Math.random()<.7&&p(.15,2610,2490,1780,.014);else{p(.095,2980,3550,2460,.012),d+=.1;const g=3+Math.floor(Math.random()*4);for(let u=0;u<g;u++){const r=3420-u*95;p(.062,r,r*1.15,r*.75,.012-u*.001)}}this.nextSong=d+2.2+Math.random()*4.8}step(o,t,s){if(!this.ctx||!this.enabled)return;const n=this.ctx,a=n.currentTime,c=n.createBufferSource();c.buffer=this.noise;const h=n.createBiquadFilter(),f=n.createBiquadFilter(),d=n.createGain(),p=(s?.4:1)*(.5+Math.min(.5,t/5))*(.94+Math.random()*.12);let g=.06;switch(o){case"glaze":h.type="bandpass",h.frequency.value=3200,h.Q.value=1.5,g=.09;break;case"pebble":h.type="bandpass",h.frequency.value=2200,h.Q.value=.6,g=.12;break;case"rubber":h.type="lowpass",h.frequency.value=320,h.Q.value=.7,g=.08;break;case"deck":h.type="bandpass",h.frequency.value=1500,h.Q.value=1,g=.05;break;default:h.type="bandpass",h.frequency.value=2400,h.Q.value=1.1,g=.06}if(f.type="peaking",f.frequency.value=350,f.gain.value=8,d.gain.setValueAtTime(0,a),d.gain.linearRampToValueAtTime(.32*p,a+.004),d.gain.exponentialRampToValueAtTime(.001,a+g),c.playbackRate.value=.94+Math.random()*.12,c.connect(h).connect(f).connect(d),d.connect(this.dry),d.connect(this.wetIn),c.start(a,Math.random()*2,g+.02),o==="pebble")for(let u=1;u<3;u++){const r=n.createBufferSource();r.buffer=this.noise;const l=n.createGain();l.gain.setValueAtTime(0,a+u*.025),l.gain.linearRampToValueAtTime(.12*p,a+u*.025+.003),l.gain.exponentialRampToValueAtTime(.001,a+u*.025+.04),r.connect(h),r.connect(l).connect(this.dry),r.start(a+u*.025,Math.random()*2,.05)}}update(o,t,s,n,a,c){if(!this.ctx)return;const h=this.ctx,f=h.listener,d=h.currentTime;f.positionX&&(f.positionX.setTargetAtTime(o,d,.05),f.positionY.setTargetAtTime(t,d,.05),f.positionZ.setTargetAtTime(s,d,.05),f.forwardX.setTargetAtTime(Math.sin(n),d,.05),f.forwardY.value=0,f.forwardZ.setTargetAtTime(-Math.cos(n),d,.05),f.upX.value=0,f.upY.value=1,f.upZ.value=0),this.passageSend.gain.setTargetAtTime(.9*a,d,.3),this.courtSend.gain.setTargetAtTime(.25*(1-a),d,.3),this.cicadas.forEach((u,r)=>{const l=Math.max(0,Math.sin(c*(.09+r*.013)+r*2.1));u.g.gain.setTargetAtTime(.019*l*l*(1-.6*a),d,.5)});let p=1/0,g;for(const u of this.pools){const r=Math.hypot(o-u.x,s-u.z);r<p&&(p=r,g=u)}g&&(this.poolPanner.positionX.value=g.x,this.poolPanner.positionZ.value=g.z),this.poolGain.gain.setTargetAtTime(.08*Math.max(0,1-p/14),d,.4),this.outside.gain.setTargetAtTime(1-a*.59,d,.32),this.enabled&&d>=this.nextSong&&this.song(o,s)}}const Ei=Jt([-100.46,74.56],[45.08,-26.42]),Gs=(e,o)=>c0(Ei,e,o),hf=(e,o)=>Pt(Ei,e,o),Nh={x0:-125,x1:-46,z0:38,z1:154};function Pn(e,o,t,s,n,a,c){const[h,f]=Gs(s,n);return{id:e,label:o,photo:"IMG_"+t,x:h,z:f,yaw:a,pitch:c,fov:62,note:"Provisional · separate from pool, Jorge and Picasso"}}const Di=[Pn("E2","Eva · east lawn",2336,-11.96,0,59.6,-11),Pn("E2A","Eva · pool gate",2504,.045,0,239.6,-12),Pn("E2B","Eva · bench",2727,38.4,0,235,-20),Pn("E2C","Teodoro · inland",2493,0,40,329.6,-15),Pn("E2D","Eva · paving",2732,18.8,0,218,-45),Pn("E2E","Teodoro · gardens",2235,0,78,329.6,-12)],[H1,_r]=Lr.find(e=>e.id==="jorge").points,Bh=Jt([H1[0],H1[1]],[_r[0]-H1[0],_r[1]-H1[1]]),u1=(e,o)=>c0(Bh,e,o),Vh={x0:-140,x1:-15,z0:100,z1:198};function An(e,o,t,s,n,a,c,h){const[f,d]=u1(s,n);return{id:e,label:o,photo:"IMG_"+t,x:f,z:d,yaw:a,pitch:c,fov:62,note:h}}const Gi=[An("J2","Jorge · bench",2182,117,0,240,-12,"Private thresholds opposite the bench"),An("J2A","Jorge · west",2697,1,0,60,-8,"Flagstones and gateway"),An("J2B","Teodoro · turn",2234,97,0,254,-19,"Drain and octagon branch"),An("J2C","Guillermo · inland",2773,136.16,1.6,330,-14,"Squares into octagons"),An("J2D","Guillermo · seaward",2823,136.16,-6,150,-16,"Return to the junction, truncated south of Jorge"),An("J2E","Jorge · planter",2230,111,0,39,-32,"Reverse diagnostic of the first brick sill")],Uh=[{id:"L3",label:"South pool · Dalí ramp",photo:"IMG_2294",x:-120.92,z:216.71,yaw:58,pitch:-5},{id:"L3C",label:"Open court",photo:"IMG_2980",x:-107.1,z:208,yaw:58,pitch:-9},{id:"L3R",label:"Return to Dalí",photo:"IMG_2978",x:-94.2,z:200,yaw:238,pitch:-7},{id:"L3D",label:"Clover deck",photo:"IMG_3033",x:-91,z:197,yaw:17,pitch:-9},{id:"L3P",label:"Palm and sea",photo:"IMG_2188",x:-91,z:173,yaw:175,pitch:-6},{id:"L3S",label:"Lawn from Paseo",photo:"IMG_2349",x:-75.69,z:202.94,yaw:316,pitch:-3},{id:"L3W",label:"West row from the lawn",photo:"IMG_2645",x:-77.05,z:200.78,yaw:270.4,pitch:-6.6,y:1.68},{id:"L3E",label:"East row and turret",photo:"IMG_3034",x:-77.9,z:205.43,yaw:10.9,pitch:-3,y:1.68},{id:"L3H",label:"West row from the paseo",photo:"IMG_3033",x:-77.9,z:205.43,yaw:299.5,pitch:-5,y:1.68},{id:"L3G",label:"East row from the arcade gate",photo:"IMG_2642",x:-96.4,z:201.3,yaw:63.8,pitch:-16.5,y:1.95},{id:"L3N",label:"North row",photo:"IMG_2349",x:-80.33,z:205.72,yaw:329.8,pitch:-4.3,y:1}].map(e=>({...e,fov:62,ev:.7,time:"midday",note:"Provisional south garden sightline"})),Hh=[{id:"B3",label:"Barraka · approach",photo:"IMG_2616",x:30.45,z:99.8,yaw:132,pitch:-13,fov:62,ev:.85,note:"Estimated paving join to the green aisle"},{id:"B3A",label:"Barraka · planter",photo:"IMG_2346",x:32.3,z:102.56,yaw:92,pitch:-14,fov:62,ev:.85,note:"Two planted tiers with the cooking boat beyond"},{id:"B3B",label:"Beach · return",photo:"IMG_2615",x:45,z:117.25,yaw:315,pitch:-9,fov:62,ev:.85,note:"Reverse diagnostic from the sand beside the restaurant"},{id:"B3C",label:"Beach · sea",photo:"IMG_2347",x:41.7,z:113.51,yaw:139,pitch:-20,fov:62,ev:.85,note:"Estimated timber end and sea sightline"},{id:"B3D",label:"Barraka · frontage",photo:"IMG_2604",x:11,z:117.39,yaw:59,pitch:-5,fov:62,ev:.85,note:"Paseo, verge and awnings"}],Oh={x0:-130,x1:49,z0:90,z1:245},qi=[{id:"P2",label:"Dalí · inside",photo:"IMG_2297",x:-120.7,z:230,yaw:229,pitch:-6,fov:62,note:"Closed pedestrian gate and mesh return"},{id:"P2A",label:"Dalí · apron",photo:"IMG_2297",x:-125.6,z:234.7,yaw:42,pitch:-10,fov:65,note:"Reverse of the parking view, outside the gate"},{id:"P2B",label:"Paseo · east",photo:"IMG_2350",x:-110.38,z:231.98,yaw:48,pitch:-7,fov:60,note:"Sandstone wall and timber edge toward Guillermo"},{id:"P2C",label:"Paseo · west",photo:"IMG_2352",x:-84.83,z:213.65,yaw:231,pitch:-8,fov:62,note:"Return to the Dalí apron"},{id:"P2D",label:"Guillermo · paseo",photo:"IMG_2766",x:-1.6,z:132.5,yaw:255,pitch:-8,fov:68,note:"Private gate and flush crossing"},{id:"P2E",label:"Guillermo · lawn",photo:"IMG_2602",x:-7.3,z:131.3,yaw:133,pitch:-4,fov:62,note:"Reverse view from inside the closed gate"},{id:"P2F",label:"Picasso · mouth",photo:"IMG_2613",x:28.7,z:97.4,yaw:314,pitch:-27,fov:62,note:"Grate at the lane handoff"},...Hh,...Uh],ga=[{id:"X3A",label:"Cervantes → Car Park",photo:"IMG_2444",x:-88.5,z:19,yaw:59,pitch:-8,fov:62,time:"midday",note:"Approach from E1 s123 east along Cervantes across Calle de Picasso into the main car park"},{id:"X3B",label:"Cervantes east reverse",photo:"IMG_3202",x:-75.2,z:11,yaw:239,pitch:-10,fov:62,time:"midday",note:"Reverse from the car-park opening looking WSW back into Calle Cervantes"},{id:"X3C",label:"Car park north entrance",photo:"IMG_3131",x:-107.8,z:-61.9,yaw:258,pitch:-12,fov:62,time:"midday",note:"North entry barrier, bollard, asphalt apron, brick path and white plinth"},{id:"X3D",label:"Main car park island",photo:"IMG_3100",x:-42.5,z:22,yaw:312,pitch:-8,fov:62,time:"midday",note:"Looking NW from the bin store across the hedged palm & euphorbia island"},{id:"X3E",label:"South bays & garden",photo:"IMG_3098",x:-56,z:21.5,yaw:168,pitch:-12,fov:62,time:"midday",note:"Accessible bays, blue-white azulejo risers onto the terracotta plaza and formal garden"},{id:"X3F",label:"Bin store & hotel",photo:"IMG_3099",x:-48.5,z:20.8,yaw:94,pitch:-6,fov:62,time:"midday",note:"Car-park face of the bin store with overhanging bougainvillea and 4-storey hotel behind"},{id:"X3G",label:"Picasso long wall",photo:"IMG_3125",x:-36.2,z:15.3,yaw:326,pitch:-5,fov:62,time:"midday",note:"Calle Pintor Picasso looking NW along the long white wall and cypress hedge"},{id:"X3H",label:"Bin door & substation",photo:"IMG_3124",x:-25,z:32.5,yaw:308,pitch:-8,fov:62,time:"midday",note:"Service road looking NW past the kerbed footway, substation, recess wall and bin door"},{id:"X3I",label:"Service road to sea",photo:"IMG_3105",x:-31.5,z:26.5,yaw:145,pitch:-6,fov:62,time:"midday",note:"Looking SE down Calle Pintor Picasso past the hotel wing and utility row toward the tower"},{id:"X3J",label:"Picasso forecourt & tower",photo:"IMG_3118",x:4.5,z:70.5,yaw:315,pitch:-5,fov:62,time:"midday",note:"Forecourt looking NW at the white 3-slit tower, 90 MILES block and hotel wing"},{id:"X3K",label:"Beach lane mouth",photo:"IMG_2613",x:27.6,z:98.1,yaw:321,pitch:-11,fov:62,time:"midday",note:"Paseo handoff looking NNW across the drain grate, blue bollard (right), west footway and east eaves"},{id:"X3L",label:"E1–X3 paving seam",photo:"IMG_2444",x:-89.8,z:19.7,y:i0(-89.8,19.7)+.38,yaw:59,pitch:-24,fov:62,time:"midday",note:"Low oblique construction seam check across the E1 s123 paving and level handoff"}];function $h(e){if(!e)return null;const o=e.toUpperCase();return o==="X3"?ga[0]:ga.find(t=>t.id===o)??null}function o1(e,o,t,s,n,a,c=a+.3){const h=Jt(o,[s[0]-o[0],s[1]-o[1]]);return{a:e,b:t,frame:h,strip:a,mouth:c,length:Pt(h,...s)[0],cross:Pt(h,...n)[0]}}const Ri=[o1("elena",Gs(-24.5,0),"eva",Gs(-13,0),Gs(-16.9,0),.5),o1("elena",Gs(56,0),"eva",Gs(47,0),Gs(51.4,0),.36),o1("eva",Gs(0,76),"jorge",u1(93.415,-2),[-60.1,142.8],.34),o1("jorge",u1(39,0),"coast",u1(39,6),u1(39,2.4),4),o1("elena",[23.7,90.4],"coast",[31.5,99.8],[28.5,96.2],1,3)],Wr=.7,Yh=.4;function Xh(e,o,t){return Ri.some(s=>{if(e!==s.a&&e!==s.b)return!1;const[n,a]=Pt(s.frame,o,t);return Math.abs(a)>s.strip?!1:e===s.a?n>=0&&n<=s.cross+Wr:n>=s.cross-Wr&&n<=s.length})}function Zh(e,o,t){for(const s of Ri){if(e!==s.a&&e!==s.b)continue;const[n,a]=Pt(s.frame,o,t);if(n<0||n>s.length||Math.abs(a)>s.mouth)continue;const c=e===s.a?1:-1;if((n-s.cross)*c<Yh)continue;const h=Math.max(-s.strip+.05,Math.min(s.strip-.05,a));return{to:c>0?s.b:s.a,spot:c0(s.frame,n,h),back:c0(s.frame,s.cross-c*.8,h)}}return null}const[O1,$1]=Oi.points,Y1=Jt([(O1[0]+$1[0])/2,(O1[1]+$1[1])/2],[$1[1]-O1[1],O1[0]-$1[0]]);function Kh(e,o,t,s){if(e!=="coast")return null;const[n,a]=Pt(Y1,o,t),c=Math.sin(s)*Y1.ax-Math.cos(s)*Y1.az;return Math.abs(n)>.75||Math.abs(a)>.6||c*-Math.sign(n)<.6?null:c0(Y1,-Math.sign(n)*1.1,0)}const ue=e=>document.getElementById(e);function s1(e,o){ue("loader-bar").style.width=Math.round(e*100)+"%",ue("loader-text").textContent=o}function Sc(e){const o=ue("fatal");o.hidden=!1,o.innerHTML="<div><h2>The pilot cannot start</h2><p>"+e+"</p></div>",ue("loader").hidden=!0}const Jh=()=>new Promise(e=>requestAnimationFrame(()=>e()));function Qh(e,o){if(xo(ho[1],e,o)||xo(ho[2],e,o))return"Calle Elena · covered walkway";if(xo(ho[3],e,o))return"Calle Miguel · covered passage";if(e>-139&&e<-118&&o>85.2)return"Middle pool";if(e>Zt.x0&&e<Zt.x1&&o>Zt.z0&&o<Zt.z1)return"North pool";if(e>2&&o>68)return"Picasso beach lane · provisional";if(We(e,o,Nn)||We(e,o,Bn))return"Main car park · provisional";if(e>-92&&S1(e,o)[1]>.2)return"Calle Pintor Picasso · provisional";if(e>-88&&o>-65&&o<52)return"Calle de Picasso · provisional";let t="",s=9;for(const n of jo){const a=Us(n,e,o).d;a<s&&(s=a,t=n.name)}return t}const Ho={elena:{views:[...Rc,...ga],name:"Calle Elena",restart:"Back at the walkway steps"},eva:{views:Di,bounds:Nh,name:"Eva and Teodoro",place:"Eva · Teodoro · provisional",restart:"Back at the Eva lawn"},jorge:{views:Gi,bounds:Vh,name:"Calle Jorge",place:"Jorge · provisional",restart:"Back at the Jorge bench"},coast:{views:qi,bounds:Oh,name:"the Paseo",place:"Paseo · provisional",restart:"Back at the Dalí gate"}};async function tf(){var qt;$i(),z2();const e=fl(),o=(qt=e.cam)==null?void 0:qt.toUpperCase();let t=["eva","jorge","coast"].find(o0=>Ho[o0].views.some(y0=>y0.id===o))??"elena";const s=()=>Ho[t].views[0];_5();{const o0=new URLSearchParams(location.search);o0.get("el")&&(Wn.el=Number(o0.get("el"))),o0.get("az")&&(Wn.az=Number(o0.get("az")))}Jn&&document.body.classList.add("touch"),e.hud||document.body.classList.add("nohud");const n=ue("view"),a=new mr(e.time?{time:e.time}:{});e.quality?a.value.quality=e.quality:Jn&&!localStorage.getItem("villacana-pilot-settings-v2")&&(a.value.quality=mr.defaultQuality(!0)),(e.cam||!e.hud)&&(a.value.flashlight=!1);let c;try{c=new Gl(n,()=>a.value)}catch(o0){Sc("WebGL 2 is required. "+o0.message);return}if(!c.caps.webgl2||!c.caps.halfFloat){Sc("This browser lacks WebGL 2 with half-float render targets.");return}c.debug=e.debug;const h=c.renderer,f=new Ac,d=new w2(62,16/9,.05,400);f.add(d),s1(.05,"Lighting the sky");const p=new jl(h);f.add(p.dome);const g=new x2(16777215,1);g.castShadow=!0,f.add(g,g.target),c.sun=g;const u=new b2(16773596,0,22,.42,.55,1.6);u.position.set(.12,-.18,0),u.target.position.set(0,-.3,-4),d.add(u,u.target);let r=s().shafts??1,l=s().warm??0,i=0;c.viewEV=s().ev??0;let v=ar(a.value.time);const x=()=>Ho[t].bounds??[void 0,R2,_2][i],w=()=>{W5(g,v.dir,Cs[a.value.quality].shadowSize,x()),h.shadowMap.needsUpdate=!0},m=()=>i>0&&a.value.time==="golden"?.85:l,z=()=>{Vt.uSkyWarm.value=m(),v=ar(a.value.time),g.color.copy(v.colour),g.intensity=Vt.uSunIntensity.value,c.sunColor.copy(v.colour).multiplyScalar(Vt.uSunIntensity.value/7),c.shaftGain=(a.value.time==="golden"?3.45:1)*r,c.flare=a.value.time==="midday"?.5:1,w(),p.refreshEnvironment(f);const o0=Math.max(.1,Math.sin(v.sun.elevation*Math.PI/180)),y0=Vt.uSunIntensity.value*Math.pow(o0,.6)*.42*(1+.9*Vt.uSkyWarm.value);Vt.uGroundBounce.value.setRGB(v.colour.r*.4*y0,v.colour.g*.26*y0,v.colour.b*.17*y0)},M=Cs[a.value.quality];c.setQuality(M);const y=()=>Math.min(window.devicePixelRatio||1,2),b=()=>e.w&&e.h?[e.w,e.h]:[window.innerWidth,window.innerHeight],S=()=>{const[o0,y0]=b();c.fit(o0,y0,e.w?1:y()),d.aspect=o0/y0,d.fov=o0<y0?78:62,d.updateProjectionMatrix()};S(),z(),s1(.15,"Building "+Ho[t].name),await Jh();const A={elena:async()=>{var et;const o0=C5().catch(tt=>(console.warn("Miguel banana unavailable",tt),null)),y0=await Wh(f,(tt,zt)=>s1(.15+.7*tt,zt),Cs[a.value.quality]),C0=await o0;return C0&&((et=y0.group.getObjectByName("W1"))==null||et.add(C0)),y0},eva:async()=>(await Ga(async()=>{const{buildEva:o0}=await import("./index-CJrnnVon.js");return{buildEva:o0}},__vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14]),import.meta.url)).buildEva(f),jorge:async()=>(await Ga(async()=>{const{buildJorge:o0}=await import("./index-Dmx-daYc.js");return{buildJorge:o0}},__vite__mapDeps([15,1,2,4,5,8,9,6,7,10,11,12,13,14]),import.meta.url)).buildJorge(f),coast:async()=>(await Ga(async()=>{const{buildCoast:o0}=await import("./index-Z-ph9uN-.js");return{buildCoast:o0}},__vite__mapDeps([16,1,2,8,4,5,9,6,7,10,17,18,11,12,13,14]),import.meta.url)).buildCoast(f)},G={},q=async o0=>{const y0=G[o0];if(y0)return y0;const C0=await A[o0](),et=C0.walkable;return C0.walkable=(tt,zt)=>et(tt,zt)||Xh(o0,tt,zt),G[o0]=C0};let I=await q(t);c.setAirBoxes(I.airs),h.shadowMap.needsUpdate=!0;const T=new jh({walkable:(o0,y0)=>I.walkable(o0,y0),groundY:(o0,y0)=>I.groundY(o0,y0)});function E(o0=!1){var tt;const y0=t==="elena"&&(i>0?T.x>-103||T.z<-15:T.x>-95||T.z<-25),C0=i===2?T.z>22&&T.x>-48:T.z>28&&T.x>-42,et=y0?C0?2:1:0;et!==i&&(i=et,Vt.uSkyWarm.value!==m()?z():w()),(tt=I.sections)!=null&&tt.update(T.x,T.z,o0)&&(h.shadowMap.needsUpdate=!0)}const R=new Fh(I.emitters);R.setEnabled(a.value.sound);let W=Ho[t].bounds?Ho[t].views.find(o0=>o0.id===o):hl(e.cam)??$h(e.cam)??null;const D=(o0,y0=!0)=>{T.teleport(o0.x,o0.z,o0.yaw,o0.pitch,o0.y),E(!0);const C0=o0.time??"golden";y0&&(c.viewEV=o0.ev??0);const et=o0.sunEl??NaN,tt=o0.sunAz??NaN;y0&&(l=o0.warm??0);const zt=y0?m():Vt.uSkyWarm.value,me=!(Object.is(Fs.el,et)&&Object.is(Fs.az,tt))||zt!==Vt.uSkyWarm.value;if(Vt.uSkyWarm.value=zt,y0&&(r=o0.shafts??1,c.shaftGain=(a.value.time==="golden"?3.45:1)*r,Fs.el=et,Fs.az=tt),y0&&(!e.time&&a.value.time!==C0||me)){e.time||(a.value.time=C0),z();const fe=document.getElementById("s-time");fe&&(fe.value=C0)}if(c.glareWorld=null,c.glareAmt=0,y0&&o0.glare){T.apply(d,0,0),d.updateMatrixWorld();const Wt=new a0(o0.glare[0]*2-1,o0.glare[1]*2-1,.5).unproject(d).sub(d.position).normalize();c.glareWorld=d.position.clone().addScaledVector(Wt,11),c.glareAmt=o0.glare[2]}const xe=ue("compare");xe.src="photos-ref/"+o0.photo+".jpg"};D(W??s(),!!W);const _=k2(location.search),L=!!_&&I.walkable(_[0],_[1]);L&&(T.teleport(..._),c.glareWorld=null,c.glareAmt=0,E(!0));for(const o0 of document.querySelectorAll(".to-base")){const y0=()=>{o0.href=$c(T,(W==null?void 0:W.id)??null)};for(const C0 of["pointerdown","contextmenu","focus","click"])o0.addEventListener(C0,y0)}T.apply(d,0,0),s1(.92,"Compiling shaders"),await h.compileAsync(f,d),s1(1,"Ready"),ue("loader").hidden=!0;let C=e.autostart||!e.hud?"play":"title",H=!!W&&(!e.hud||e.autostart)&&!e.hud;const V=new Set,B={move:new Re,run:!1,crouch:!1,lookDX:0,lookDY:0};let O=!1,J=!1;const h0={id:-1,x:0,y:0,cx:0,cy:0},x0={id:-1,x:0,y:0};let m0=!1,G0=0,F0=0;const B0=.0022,rt=ue("hud"),w0=ue("panel"),nt=ue("title"),lt=o0=>{const y0=ue("toast");y0.textContent=o0,y0.classList.add("show"),clearTimeout(lt.h),lt.h=window.setTimeout(()=>y0.classList.remove("show"),1800)};let E0;const b0=o0=>{C=o0,E0==null||E0.setEnabled(o0==="play"&&e.hud),nt.hidden=o0!=="title",rt.hidden=o0==="title"||!e.hud,w0.hidden=o0!=="pause",o0!=="play"&&document.pointerLockElement&&document.exitPointerLock()};b0(C),_&&!L&&lt("You can't stand at that spot in Afterlight yet");const ht=()=>{C==="play"&&a.value.sound&&R.start()};window.addEventListener("click",ht),window.addEventListener("pointerdown",ht),window.addEventListener("touchend",ht,{passive:!0});const Y0=()=>{if(!(Jn||!e.hud))try{const o0=n.requestPointerLock();o0&&typeof o0.catch=="function"&&o0.catch(()=>{})}catch{}};ue("explore").addEventListener("click",()=>{H=!1,b0("play"),Y0()});const W0=()=>b0("pause");ue("title-gear").addEventListener("click",W0),ue("btn-pause").addEventListener("click",W0),ue("panel-close").addEventListener("click",()=>b0(nt.hidden||C!=="title"?"play":"title")),ue("btn-resume").addEventListener("click",()=>{b0("play"),Y0()}),ue("btn-restart").addEventListener("click",()=>{D(s()),b0("play"),Y0(),lt(Ho[t].restart)}),document.addEventListener("pointerlockchange",()=>{!document.pointerLockElement&&C==="play"&&!Jn&&!(E0!=null&&E0.isBusy())&&b0("pause")}),n.addEventListener("click",()=>{C==="play"&&!document.pointerLockElement&&Y0()}),window.addEventListener("keydown",o0=>{var y0,C0;E0!=null&&E0.isBusy()||(o0.repeat||ht(),V.add(o0.code),o0.code==="Escape"&&(C==="pause"?(b0("play"),Y0()):C==="play"&&b0("pause")),C==="play"&&(o0.code==="KeyF"&&!o0.shiftKey&&(a.set("flashlight",!a.value.flashlight),lt(a.value.flashlight?"Torch on":"Torch off")),o0.code==="KeyF"&&o0.shiftKey&&((C0=(y0=document.documentElement).requestFullscreen)==null||C0.call(y0)),o0.code==="KeyG"&&(a.set("bounce",!a.value.bounce),lt(a.value.bounce?"Bounced light on":"Bounced light off")),o0.code==="KeyC"&&(O=!O),o0.code==="KeyP"&&M0()))}),window.addEventListener("keyup",o0=>V.delete(o0.code)),window.addEventListener("blur",()=>V.clear()),document.addEventListener("mousemove",o0=>{C==="play"&&(document.pointerLockElement===n?(B.lookDX+=o0.movementX*B0,B.lookDY+=o0.movementY*B0):m0&&(B.lookDX+=(o0.clientX-G0)*B0*1.4,B.lookDY+=(o0.clientY-F0)*B0*1.4,G0=o0.clientX,F0=o0.clientY))}),n.addEventListener("mousedown",o0=>{m0=!0,G0=o0.clientX,F0=o0.clientY}),window.addEventListener("mouseup",()=>m0=!1);const K0=ue("stick"),j0=K0.querySelector("i");K0.addEventListener("touchstart",o0=>{const y0=o0.changedTouches[0],C0=K0.getBoundingClientRect();h0.id=y0.identifier,h0.cx=C0.left+C0.width/2,h0.cy=C0.top+C0.height/2,h0.x=(y0.clientX-h0.cx)/(C0.width/2),h0.y=(y0.clientY-h0.cy)/(C0.height/2),o0.preventDefault()},{passive:!1});const U=o0=>{for(const y0 of Array.from(o0.changedTouches))if(y0.identifier===h0.id){const C0=K0.getBoundingClientRect();let et=(y0.clientX-h0.cx)/(C0.width/2),tt=(y0.clientY-h0.cy)/(C0.height/2);const zt=Math.hypot(et,tt);zt>1&&(et/=zt,tt/=zt),h0.x=et,h0.y=tt,j0.style.transform="translate("+et*34+"px,"+tt*34+"px)"}else y0.identifier===x0.id&&(B.lookDX+=(y0.clientX-x0.x)*.0048,B.lookDY+=(y0.clientY-x0.y)*.0048,x0.x=y0.clientX,x0.y=y0.clientY);o0.preventDefault()},Y=o0=>{for(const y0 of Array.from(o0.changedTouches))y0.identifier===h0.id&&(h0.id=-1,h0.x=h0.y=0,j0.style.transform=""),y0.identifier===x0.id&&(x0.id=-1)};n.addEventListener("touchstart",o0=>{if(C!=="play")return;const y0=o0.changedTouches[0];x0.id<0&&(x0.id=y0.identifier,x0.x=y0.clientX,x0.y=y0.clientY),o0.preventDefault()},{passive:!1}),window.addEventListener("touchmove",U,{passive:!1}),window.addEventListener("touchend",Y),window.addEventListener("touchcancel",Y),ue("btn-crouch").addEventListener("click",()=>O=!O),ue("btn-run").addEventListener("click",()=>{J=!J,ue("btn-run").classList.toggle("on",J)}),ue("btn-torch").addEventListener("click",()=>a.set("flashlight",!a.value.flashlight));const K=[["exposure",o0=>(o0>=0?"+":"")+o0.toFixed(1)+" EV"],["bodycam",o0=>Math.round(o0*100)+"%"],["motion",o0=>Math.round(o0*100)+"%"],["sharpness",o0=>Math.round(o0*100)+"%"]];for(const[o0,y0]of K){const C0=ue("s-"+o0),et=ue("o-"+o0);C0.value=String(a.value[o0]),et.textContent=y0(Number(C0.value)),C0.addEventListener("input",()=>{a.set(o0,Number(C0.value)),et.textContent=y0(Number(C0.value))})}const Q=ue("s-quality"),p0=()=>Q.querySelectorAll("button").forEach(o0=>o0.classList.toggle("on",o0.dataset.q===a.value.quality));p0(),Q.querySelectorAll("button").forEach(o0=>o0.addEventListener("click",()=>{const y0=o0.dataset.q;a.set("quality",y0),c.setQuality(Cs[y0]),S(),z(),p0(),lt(Cs[y0].label)}));const Z=ue("s-time");Z.value=a.value.time,Z.addEventListener("change",()=>{a.set("time",Z.value),z()});const d0=[["t-bounce","bounce"],["t-shafts","shafts"],["t-reflections","reflections"],["t-flashlight","flashlight"],["t-sound","sound"],["t-grain","grain"]];for(const[o0,y0]of d0){const C0=ue(o0);C0.checked=!!a.value[y0],C0.addEventListener("change",()=>a.set(y0,C0.checked))}a.on((o0,y0)=>{for(const[C0,et]of d0)et===y0&&(ue(C0).checked=!!o0[et]);y0==="sound"&&(R.setEnabled(o0.sound),o0.sound&&R.start())});const S0=ue("photo-views");for(const o0 of[...Rc,...ga,...qi,...Gi,...Di]){const y0=document.createElement("button");y0.innerHTML="<b>"+o0.id+"</b>"+o0.label,y0.title=o0.note+" ("+o0.photo+")",y0.addEventListener("click",()=>{b0("play"),Y0();const C0=Object.keys(Ho).find(et=>Ho[et].views.includes(o0));C0===t?D(o0):N0(C0,()=>D(o0))}),S0.appendChild(y0)}const g0=ue("t-compare");g0.addEventListener("change",()=>ue("compare").hidden=!g0.checked);const M0=()=>{c.render(f,d,{time:performance.now()/1e3,dt:1/60});const o0=n.toDataURL("image/jpeg",.92),y0=document.createElement("a"),C0=new Date,et=tt=>String(tt).padStart(2,"0");y0.download="villacana-"+C0.getFullYear()+"-"+et(C0.getMonth()+1)+"-"+et(C0.getDate())+"T"+et(C0.getHours())+"-"+et(C0.getMinutes())+"-"+et(C0.getSeconds())+".jpg",y0.href=o0,y0.click(),lt("Still saved")};ue("btn-save").addEventListener("click",M0),e.hud&&(E0=M2({source:"afterlight",scene:f,camera:d,canvas:n,ignoreObject:p.dome,standing:()=>({position:[T.x,T.y,T.z],view:"first"}),links:()=>({openUrl:new URL(P2(T,(W==null?void 0:W.id)??null),location.href).href,inspectUrl:new URL($c(T,(W==null?void 0:W.id)??null),location.href).href}),resetInput:()=>{V.clear(),m0=!1,h0.id=x0.id=-1,h0.x=h0.y=0},draw:()=>c.render(f,d,{time:performance.now()/1e3,dt:1/60}),onBusyChange:o0=>{o0&&document.pointerLockElement&&document.exitPointerLock()}}),E0.setEnabled(C==="play")),window.addEventListener("resize",S);const k0=ue("veil");let $0=!1,L0=0;const at=o0=>new Promise(y0=>setTimeout(y0,o0)),ot=async(o0,y0)=>{if(!$0){$0=!0,L0=performance.now(),k0.textContent=o0,k0.classList.add("on");try{await at(200),await y0()}finally{$0=!1,k0.classList.remove("on")}}},N0=(o0,y0,C0)=>ot(G[o0]?"":"Opening "+Ho[o0].name,async()=>{let et;try{const tt=!G[o0];et=await q(o0),tt&&R.add(et.emitters)}catch(tt){console.warn("Could not open "+o0,tt),C0==null||C0(),lt("Could not open "+Ho[o0].name+". Check your connection");return}f.remove(I.group),f.add(et.group),I=et,t=o0,W=s(),i=0,c.glareWorld=null,c.glareAmt=0,c.setAirBoxes(I.airs),z(),y0(),E(!0),T.apply(d,0,0),await h.compileAsync(f,d),h.shadowMap.needsUpdate=!0}),Q0=(o0,y0)=>T.teleport(o0,y0,T.yaw*180/Math.PI,T.pitch*180/Math.PI),wt=()=>{if($0)return;const o0=Zh(t,T.x,T.z);if(o0){N0(o0.to,()=>Q0(...o0.spot),()=>Q0(...o0.back));return}const y0=Kh(t,T.x,T.z,T.yaw);y0&&ot("",()=>Q0(...y0))};let xt=performance.now(),Bt=0,It=0,X0=0,st=0,dt="",ut=0;const pt={camera:d,pipeline:c,scene:f,store:a,player:T,frames:0,fps:0,openPanel:W0,goHero:D,get world(){return I},get region(){return t},get moving(){return $0},builds:()=>G};window.__pilot=pt;const kt=o0=>{const y0=Math.min(.1,(o0-xt)/1e3);if(xt=o0,$0&&k0.classList.contains("on")&&o0-L0>200){requestAnimationFrame(kt);return}const C0=o0/1e3;Vt.uTime.value=C0;const et=a.value;if(Vt.uBounce.value+=((et.bounce?1:0)-Vt.uBounce.value)*Math.min(1,y0*6),u.intensity=et.flashlight?14:0,$0)T.speed=0;else if(C==="play"&&!H){const tt=zt=>V.has(zt)?1:0;B.move.set(tt("KeyD")-tt("KeyA")+h0.x,tt("KeyW")+tt("ArrowUp")-tt("KeyS")-tt("ArrowDown")-h0.y),B.lookDX+=(tt("ArrowRight")-tt("ArrowLeft"))*y0*1.8,B.run=V.has("ShiftLeft")||V.has("ShiftRight")||J||Math.hypot(h0.x,h0.y)>.95,B.crouch=O,T.update(y0,B,et.motion),wt()}else C==="title"&&(B.lookDX=Math.sin(C0*.15)*6e-4,B.lookDY=0,B.move.set(0,0),T.update(y0,B,et.motion));if(B.lookDX=0,B.lookDY=0,T.apply(d,H?0:et.motion,C0),E(),p.follow(d),R.update(d.position.x,d.position.y,d.position.z,T.yaw,I.coverAt(T.x,T.z),C0),C==="play"&&e.hud){const tt=Ho[t].place??Qh(T.x,T.z);tt!==dt&&(dt=tt,ut=C0,ue("place").textContent=tt),ue("place").style.opacity=C0-ut<3.5?"1":"0"}I.motes.group.visible=et.shafts,I.motes.bind(g,c.height/(2*Math.tan(d.fov*Math.PI/360))),c.render(f,d,{time:C0,dt:y0}),Bt++,st++,X0+=y0,X0>1&&(It=st/X0,st=0,X0=0),pt.frames=Bt,pt.fps=Math.round(It),requestAnimationFrame(kt)};T.onStep=o0=>R.step(I.surfaceAt(T.x,T.z),o0,B.crouch),requestAnimationFrame(kt)}tf().catch(e=>Sc(String(e&&e.message?e.message:e)));export{jt as M,Ei as a,_h as b,Bh as c,u1 as d,ni as e,Ih as f,Ph as g,We as h,Fo as i,hf as l,gt as m,Sa as p,_0 as r,Pt as t,pe as x};
