const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./index-T-KLiUdl.js","./materials-NfnKT7jL.js","./asset-DmZE65Zp.js","./RoundedBoxGeometry-BhcEukyK.js","./play-notes-store-D0VRBZCc.js","./geom-nXPzhRTs.js","./materials-B5_fvV9a.js","./slice-buildings-BZbm_kue.js","./main-pool-lawn-BbJ8GoUp.js","./silvia-paving-CVYpQ9lq.js","./catalog-KUMhbaox.js","./modulepreload-polyfill-B5Qt9EMX.js","./notes-tool-C2Lh4NAs.js","./notes-tool-9mmj261b.css","./site-links-BFOZq_-j.js","./index-DOioLD_-.js","./index-D0uW6jiz.js","./ground_plan_main_pool-zkG481KT.js","./dali_car_park_details-HwzJNl6m.js"])))=>i.map(i=>d[i]);
var Li=Object.defineProperty;var ji=(e,o,t)=>o in e?Li(e,o,{enumerable:!0,configurable:!0,writable:!0,value:t}):e[o]=t;var it=(e,o,t)=>ji(e,typeof o!="symbol"?o+"":o,t);import"./modulepreload-polyfill-B5Qt9EMX.js";import{M as Cr,N as se,O as mo,P as p1,Q as Lr,s as Bi,R as An,I as js,S as Fi,T as ms,m as Ds,U as un,V as Vc,n as eo,W as jr,X as to,Y as a1,Z as Ni,$ as Io,a0 as Ve,a1 as Sc,a2 as Da,a3 as m1,a4 as oc,a5 as bn,a6 as Br,a7 as Vi,a8 as Ui,a9 as Hi,aa as nc,ab as Oi,ac as $i,ad as Yi,ae as ta,af as sc,ag as We,ah as ea,ai as vn,q as Xi,L as Zi,_ as qa}from"./play-notes-store-D0VRBZCc.js";import{C as Dt,V as ko,a as s0,D as Ki,R as zc,H as ba,B as Vo,F as be,O as Ji,S as kc,M as $t,b as Pc,W as Fr,L as M1,c as _e,d as Xe,U as ac,e as Qi,f as t2,N as e2,g as o2,P as n2,h as s2,i as a2,j as ee,I as Ho,k as c2,l as r2,m as i2,n as l2,o as Js,p as Nr,q as Vr,r as h2,s as f2,t as _o,G as lo,u as I1,v as Uc,w as Ac,x as $s,Q as Un,y as Ln,z as d2,A as u2,E as Tc,J as Eo,K as ts,T as Ur,X as p2,Y as Z1,Z as Qo,_ as cn,$ as m2,a0 as v2,a1 as S1,a2 as as,a3 as Hr,a4 as g2,a5 as Hc,a6 as w2,a7 as x2,a8 as b2,a9 as y2,aa as M2,ab as S2}from"./materials-NfnKT7jL.js";import{c as ro,d as yn,a as wo,b as ya,e as fs,p as z2,f as Ga,g as Bn,l as Oc,h as K1,m as k2}from"./notes-tool-C2Lh4NAs.js";import{a as P2}from"./asset-DmZE65Zp.js";import{m as A2,r as T2,b as $c,a as I2}from"./site-links-BFOZq_-j.js";import"./geom-nXPzhRTs.js";function uo(e){let o=0;for(let t=0;t<e.length;t++){const n=e[t],s=e[(t+1)%e.length];o+=n[0]*s[1]-s[0]*n[1]}return o/2}function Ce(e,o,t){let n=!1;for(let s=0,a=t.length-1;s<t.length;a=s++){const c=t[s][0],i=t[s][1],f=t[a][0],d=t[a][1];i>o!=d>o&&e<(f-c)*(o-i)/(d-i)+c&&(n=!n)}return n}function Ic(e,o,t,n,s,a){const c=s-t,i=a-n,f=c*c+i*i;let d=f>0?((e-t)*c+(o-n)*i)/f:0;return d=Math.max(0,Math.min(1,d)),Math.hypot(e-(t+d*c),o-(n+d*i))}function Fo(e,o,t){let n=1/0;for(let s=0;s+1<t.length;s++)n=Math.min(n,Ic(e,o,t[s][0],t[s][1],t[s+1][0],t[s+1][1]));return n}function Ec(e){let o=1/0,t=1/0,n=-1/0,s=-1/0;for(const a of e)o=Math.min(o,a[0]),t=Math.min(t,a[1]),n=Math.max(n,a[0]),s=Math.max(s,a[1]);return[o,t,n,s]}function vs(e){let o=0,t=0;for(const n of e)o+=n[0],t+=n[1];return[o/e.length,t/e.length]}function Jt(e,o){const t=Math.hypot(o[0],o[1]),n=o[0]/t,s=o[1]/t;return{ox:e[0],oz:e[1],ax:n,az:s,cx:-s,cz:n}}function kt(e,o,t){const n=o-e.ox,s=t-e.oz;return[n*e.ax+s*e.az,n*e.cx+s*e.cz]}function r0(e,o,t){return[e.ox+e.ax*o+e.cx*t,e.oz+e.az*o+e.cz*t]}const Ue=(e,o,t)=>Math.max(o,Math.min(t,e)),o0=(e,o,t)=>e+(o-e)*t,gn=(e,o,t)=>{const n=Ue((t-e)/(o-e),0,1);return n*n*(3-2*n)},yo={axis:Cr.axis,apron:{pitch:.4,crossPhase:.92,edge:1.035},lane:{pitch:.36,crossPhase:.72,edge:.835},slot:10.1,slotHalfBand:.082,crossing:11.5,crossingHalfBand:.056,aggregate:.115,miguelInset:.84},le={origin:[-167.692,120.859],along:[28.143,-17.024],end:34.56219260415519,clay:{pitch:.43,halfJoint:.014,halfBand:.86,phase:-.08},porch:{pitch:.225,halfJoint:.004,insert:.034},face:{lane:0,porch:1,tread:2},drains:[.45,26.08],drainHalfWidth:.066,blendStart:32,gate:3.45,ramp:{pitch:.42,halfJoint:.0045,crossPhase:.19,end:se.end,stoneFrom:se.across[0]}},Yc={along:8*le.ramp.pitch-le.gate,across:2*le.ramp.pitch-(le.ramp.crossPhase+1.5*le.ramp.pitch)},vt=e=>Number.isInteger(e)?e.toFixed(1):String(e),{axis:Xc,apron:Ra,lane:_a}=yo,Or=`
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
`,{clay:Zc,ramp:E2,porch:Kc}=le,D2=`
vec2 evaGrid(vec2 p, float approach) {
  vec2 lane = p + vec2(${vt(Zc.phase)},0.);
  vec2 landing = (p + vec2(${vt(Yc.along)},${vt(Yc.across)}))
                  * (${vt(Zc.pitch)}/${vt(E2.pitch)});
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
`,$r=`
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
`,cs=Jt(yo.axis.origin,yo.axis.along),Wo=(e,o)=>kt(cs,e,o),ce=(e,o)=>r0(cs,e,o),Yr=30,q2=Jt(ro.foot,[ro.toward[0]-ro.foot[0],ro.toward[1]-ro.foot[1]]),Dc=e=>r0(q2,Yr,-e),Ma=Wo(...Dc(0))[0],Bs=[[2,.85],[6.4,.95],[yo.slot,.57],[yo.crossing,.57],[Ma,.6]];function qs(e){for(let o=1;o<Bs.length;o++){const[t,n]=Bs[o-1],[s,a]=Bs[o];if(e<=s)return n+(a-n)*Math.max(0,(e-t)/(s-t))}return .6}function G2(e,o){const[t,n]=Wo(e,o);return t>=2&&t<Ma&&Math.abs(n)<1.15?qs(t):void 0}function R2(e,o){const[t,n]=Wo(e,o);return t>=2.2&&t<Ma+.35&&Math.abs(n)<(t<=11.45?.78:.69)}function cc(e,o){const[t,n]=Wo(e,o);return t<25.6&&Math.abs(n)<2.3}function _2(e,o){const[t,n]=Wo(e,o);return t>14&&t<25.7&&n>0&&n<2.25}function W2(e,o){const[t,n]=Wo(e,o);return n>0&&n<1.25&&(Math.abs(t-17.48)<.93&&n>.67||Math.abs(t-22.83)<.86&&n>.54)}function Jo(e){const o=e.map(t=>t.length);return()=>e.forEach((t,n)=>{t.length=o[n]})}const Fn={x:-170.47,z:63.99,turn:-45,soil:.6},Xr=-.54,Go=e=>e+Xr,so={x0:-125,x1:36,z0:-86,z1:103},C2={x0:-124,x1:-14,z0:-84,z1:52},L2={x0:-56,x1:36,z0:4,z1:104},[oa,v1]=mo.wall.points,Zr=Math.hypot(v1[0]-oa[0],v1[1]-oa[1]),zo=Jt(v1,[v1[0]-oa[0],v1[1]-oa[1]]);function Re(e,o){return r0(zo,e,-o)}function z1(e,o){const[t,n]=kt(zo,e,o);return[t,-n]}const Wa=p1.frame.origin,Jc=p1.frame.toward,$n=Jt(Wa,[Jc[0]-Wa[0],Jc[1]-Wa[1]]);function Sn(e,o){return r0($n,e,o)}function j2(e,o){return kt($n,e,o)}const Sa=e=>{const o=Lr.streets.find(t=>t.id===e);if(!o)throw new Error("Missing street in street_layout.json: "+e);return o.points},Fs=Lr.mainParkingRing,na=Sa("picasso"),k1=Sa("picasso-beach-lane"),Hn=Sa("picasso-access"),sa=Sa("bolivia"),g1=k1[0],aa=k1[k1.length-1],Gs=Math.hypot(aa[0]-g1[0],aa[1]-g1[1]),Rs=Jt(g1,[aa[0]-g1[0],aa[1]-g1[1]]);function ln(e,o){return r0(Rs,e,-o)}function Kr(e,o){const[t,n]=kt(Rs,e,o);return[t,-n]}const Ns=[[-116,-61.5],[-114.5,-66.5],[-108.5,-72],[-104,-76.5],[-87.5,-84],[-82,-80],[-82,-62.5],[-90,-64.5],[-111.5,-53.8]],hn=[[-62.5,34.5],[-40.5,22.8],[-34,29],[-45,49.5],[-56.5,50]],ca=mo.island.centre,Jr=mo.island.radius,Qc=Math.atan2(-$n.cz,-$n.cx),tr=Math.atan2(-zo.az,-zo.ax),[Ca,er]=mo.centreRow.points,rc=Jt(Ca,[er[0]-Ca[0],er[1]-Ca[1]]),B2=Math.atan2(rc.az,rc.ax),[La,or]=mo.southRow.points,F2=Jt(La,[or[0]-La[0],or[1]-La[1]]),Qr=[...[8,16,26,36,48,58,68].map((e,o)=>{const[t,n]=Sn(e,.35);return{id:`west-n-${o}`,x:t,z:n,angle:Qc,length:4.15,width:1.76,height:1.44+o%3*.08,seed:.12+o*.13}}),...[83,91].map((e,o)=>{const[t,n]=Sn(e,.35);return{id:`west-s-${o}`,x:t,z:n,angle:Qc,length:4.2,width:1.78,height:1.5,seed:.31+o*.27}}),...[6.25,16.25,28.75,41.25,53.75,63.75].map((e,o)=>{const t=o%2===0,[n,s]=r0(rc,e,t?-2.4:2.4);return{id:`centre-${o}`,x:n,z:s,angle:B2+(t?Math.PI/2:-Math.PI/2),length:4.2,width:1.78,height:1.45+o%2*.12,seed:.08+o*.17}}),{id:"south-0",x:-46.8,z:25.6,angle:tr,length:4.25,width:1.8,height:1.52,seed:.22},{id:"south-1",x:-44.2,z:24.3,angle:tr,length:3.9,width:1.72,height:1.46,seed:.78}],P1=yn.centreRowPalms.items.map(e=>e.at),N2=[[-36.86,27.53],[-44.13,15.56],[-41.78,14.14],[-34.3,25.97]],V2=[[-102.6,-65.2],[-100.8,-68.6],[-98,-67.1],[-99.8,-63.7]],U2=wo.parterre.corners,ic=An.mouth.bollard;function l0(e,o){let t=Bi(e,o)+Xr;const[n,s]=Wo(e,o);if(n>=122&&n<=130&&Math.abs(s)<=4){const a=Ue((128-n)/5,0,1);t=t+(-.27-t)*a*Ue((4-Math.abs(s))/1.5,0,1)}return t}function H2(e,o){const[t,n]=Wo(e,o);return!!(t>=123&&t<=143&&Math.abs(n)<=5.5||e>=so.x0&&e<=so.x1&&o>=so.z0&&o<=so.z1&&(Ce(e,o,Fs)||Ce(e,o,Ns)||Ce(e,o,hn)||Fo(e,o,Hn)<=5.5||Fo(e,o,na)<=7.5||Fo(e,o,k1)<=6.5||Fo(e,o,sa)<=6))}function O2(e,o){if(!H2(e,o))return;let t=l0(e,o);const[n,s]=z1(e,o);if(n>=-.8&&n<=27){const i=n>=2&&n<=10.2?-2.4:0,f=n>=14?2.6:1.65;s>=i&&s<=f&&(t+=.12*Ue((27-n)/2.2,0,1))}const[a,c]=Kr(e,o);if(a>=0&&a<=Gs&&c>=-2.95&&c<=-1.65&&(t+=.12),Ce(e,o,hn)){const[,i]=kt(F2,e,o);if(i>=1.95&&i<=3.25)t+=.28*Ue((i-1.95)/1.3,0,1);else if(i>3.25){const f=Ue((i-3.25)/2.4,0,1);t+=.28*(1-f)+.02*f}}return t}function $2(e,o,t=.28){for(const n of Qr){const s=e-n.x,a=o-n.z,c=Math.cos(n.angle),i=Math.sin(n.angle),f=s*c+a*i,d=-s*i+a*c;if(Math.abs(f)<n.length*.5+t&&Math.abs(d)<n.width*.5+t)return!0}return!1}function Y2(e,o){if(e<so.x0||e>so.x1||o<so.z0||o>so.z1)return!1;let t=!1;const[n,s]=Wo(e,o);n>=122.3&&n<=141.5&&Math.abs(s)<(n<134?.68:1.55)&&(t=!0),!t&&Fo(e,o,Hn)<=.85&&(t=!0),!t&&(Ce(e,o,Fs)||Ce(e,o,Ns))&&(t=!0),!t&&Ce(e,o,hn)&&(t=!0),!t&&(Fo(e,o,sa)<=2.3||Fo(e,o,na)<=2.75)&&(t=!0);const[a,c]=Kr(e,o);if(!t&&a>=-1.5&&a<=Gs+2.5&&c>=-2.7&&c<=1.65&&(t=!0),!t)return!1;const[i,f]=z1(e,o);if(i>=-Zr-.25&&i<=.35&&Math.abs(f)<.45)return!1;const[d,u]=j2(e,o);if(!(d>=74.7&&d<=78.3)&&d>=.5&&d<=105.5&&Math.abs(u-3.2)<.42||Math.hypot(e-ca[0],o-ca[1])<Jr+.35)return!1;for(const[h,r]of P1)if(Math.hypot(e-h,o-r)<.85)return!1;if(Ce(e,o,N2)||Ce(e,o,V2)||Ce(e,o,U2)||$2(e,o))return!1;for(const[h,r]of[[-10.1,49.2],[-9.1,50.6]]){const p=e-h,l=o-r,b=p*zo.ax+l*zo.az,y=-p*zo.az+l*zo.ax;if(Math.abs(b)<.78+.28&&Math.abs(y)<.56+.28)return!1}return!(Math.hypot(e-ic[0],o-ic[1])<.48)}const w1=93.6,c1=w1-ya.end,oe=-.27,r1=-ya.across[0],es=ya.risers.map(e=>w1-e),_s=71.7,Vs=123;function Ts(e,o){return o<r1?oe*es.filter(t=>e>t).length/es.length:oe*Ue((e-c1)/ya.end,0,1)}function X2(e,o){const[t,n]=Wo(e,o);return t>=_s&&t<=Vs&&Math.abs(n)<=.95?Ts(t,n):t>=94.6&&t<=96.6&&n>=-2&&n<-.95?oe:O2(e,o)}function Z2(e,o){const[t,n]=Wo(e,o);return t>=64&&t<=Vs+.25&&Math.abs(n)<(t<71.7?.56:.61)||t>=94.85&&t<=96.35&&n>-1.76&&n<0||Y2(e,o)}function ja(e,o){const[t,n]=ce(e,o);return{x:t,z:n}}const K2=[[26,-.45,1.5],[29.7,-.45,1.5]],_n=Jt(js.center,js.forward),zn=(e,o)=>r0(_n,e,o),ti=(e,o)=>kt(_n,e,o),{beds:J2,openings:Q2,doorway:Ba,paving:lc}=Fi,hc=[...lc.sections,...K2],Us=hc.slice(1).flatMap(([e,o,t],n)=>{const[s,a,c]=hc[n];return s<e?[{a:s,b:e,l:a,r:o,t:c,s:t}]:[]});function nr(e,o){if(o<96||o>131||e<-132||e>-110)return!1;const[t,n]=ti(e,o),s=.23;if(t<-7.6||t>hc.at(-1)[0]-s)return!1;if(t<.35)return Math.abs(n)<js.opening/2-s;const a=Us.find(i=>t<=i.b),c=(t-a.a)/(a.b-a.a);return n>a.l+(a.r-a.l)*c+s&&n<a.t+(a.s-a.t)*c-s}const ei=Q2.map(e=>{const[o,t]=e.facade,n=t[0]-o[0],s=t[1]-o[1],a=Jt(o,[n,s]);return{...e,frame:a,mid:Math.hypot(n,s)*e.at}}),He=Jt([...le.origin],[...le.along]),Le=le.end,i1=[0,10,18,20.78,22.212226,23.61,29.5,Le],To=e=>-.88552083*Math.max(0,(e-29.5)/(Le-29.5)),pn=(e,o=0)=>r0(He,e,o+To(e)),Fa=[.81,.8,.61,.6,.6,.6,.55,.5+.1*(le.gate-le.ramp.end)/13.2];function ge(e){const o=Math.max(1,i1.findIndex(t=>t>=e));return Fa[o-1]+(Fa[o]-Fa[o-1])*(e-i1[o-1])/(i1[o]-i1[o-1])}function za(e,o){const[t,n]=kt(He,e,o);return[t,n-To(t)]}function tl(e,o){const[t,n]=za(e,o);if(Math.abs(t-22.212226)<.77&&n>=-2.1&&n<-1)return .6;if(t>=-1e-7&&t<=Le&&Math.abs(n)<=1)return ge(t)}function el(e,o){const[t,n]=za(e,o);if(!(t<-.5||t>Le||Math.abs(n)>1.5))return Math.abs(t-22.212226)<.77&&n<-.74?!0:t>=-1e-7&&Math.abs(n)<(t>Le-.45?.61:.77)}const ol=[[11.48,34.21,-3.5,.1],[24.2,32.94,.1,3.4]].map(([e,o,t,n])=>[[e,t],[o,t],[o,n],[e,n]].map(([s,a])=>r0(He,s,a)));function nl(e,o){const[t,n]=kt(He,e,o);return t>11&&t<34.6&&n>-4.2&&n<5.4}const sl=[[2706,4.2,59,-13,"Eva gardens"],[2708,21.7,62,-10,"Timber gate"],[2709,28.6,17,-23,"Eva porch"],[2710,31.6,49,-12,"Pool approach"],[2549,21,239,-11,"Toward Dalí"]].map(([e,o,t,n,s])=>{const[a,c]=pn(Number(o));return{id:"W2-"+e,label:String(s),photo:"IMG_"+e,x:a,z:c,yaw:Number(t),pitch:Number(n),fov:68,ev:.64,note:"Estimated framing on Calle Eva west"}}),al=[{s:11.45,c:-2.34,y:2.29,nx:-He.ax,nz:-He.az},{s:26.68,c:1.04,y:2.03,nx:-He.cx,nz:-He.cz}].map(({s:e,c:o,y:t,nx:n,nz:s})=>{const[a,c]=r0(He,e,o);return{x:a,y:t,z:c,nx:n,nz:s,w:.69,text:"CALLE EVA"}}),l1={x0:-186,x1:-117,z0:10,z1:126},cl={x0:-250,x1:-100,z0:-20,z1:140},rl=36.4552,il=-5.05,[ll,hl]=zn(-1.45,0),[fl,dl]=zn(12,.14),qc=[{id:"H1",label:"Calle Elena",photo:"IMG_2520",x:-155.33,z:38.82,yaw:240.29,pitch:-10,fov:65,shafts:.32,ev:.45,note:"Covered walkway from the portal steps, looking west to the arch"},{id:"H2",label:"Portal steps",photo:"IMG_2459",x:-153.56,z:38.15,yaw:240.29,pitch:-21,fov:65,shafts:.32,ev:.45,note:"White-nosed steps and the red ramp at the walkway portal"},{id:"H3",label:"Junction",photo:"IMG_2540",x:-146.3,z:53.25,yaw:239,pitch:0,fov:62,ev:.2,note:"Elena/Cervantes junction, looking west along Cervantes"},{id:"H4",label:"Calle Miguel",photo:"IMG_2541",x:-170.18,z:70.26,yaw:162,pitch:-5,fov:62,ev:.45,note:"Inside the Calle Miguel covered passage"},{id:"H5",label:"Calle Miguel arch",photo:"IMG_2544",x:-168.75,z:74.6,yaw:342,pitch:2,fov:62,sunEl:29,sunAz:12,ev:.25,shafts:2,glare:[.385,.5,.6],note:"Looking back north through the Calle Miguel arch"},{id:"H6",label:"Elena north",photo:"IMG_2974",x:-152.5,z:40.9,yaw:330,pitch:0,fov:62,note:"Calle Elena from the walkway mouth toward the north pool"},{id:"H7",label:"Grille",photo:"IMG_2461",x:-149.75,z:43.65,yaw:238,pitch:-2,fov:62,note:"Green twisted-iron grille and shutters at hand distance"},{id:"H8",label:"North pool",photo:"IMG_2204",x:-183.1,z:24.6,yaw:78,pitch:-7,fov:62,sunEl:15,sunAz:215,warm:.28,ev:-.1,note:"North pool from the west deck: open water, stone coping and sunlit houses beyond"},{id:"H9",label:"Elena doorways",photo:"IMG_2537",x:-158.1,z:42.68,yaw:330.29,pitch:-13,fov:62,shafts:.32,ev:.45,note:"Across the hallway from one recessed entrance to its opposite"},{id:"H10",label:"Pool garden gate",photo:"IMG_3165",x:-157.55,z:31.29,yaw:330,pitch:-7,fov:62,ev:.3,note:"Open iron gates from Calle Elena onto the stone path"},{id:"H11",label:"Cervantes steps",photo:"IMG_2286",x:-151.8,z:56.7,yaw:239,pitch:-11,fov:62,ev:.25,note:"Three risers and the ramp towards Miguel"},{id:"H12",label:"Elena corner",photo:"IMG_2800",x:-145.35,z:52.76,yaw:308,pitch:-4,fov:62,ev:.3,note:"Fan palms and street tiles at the turn into Elena"},{id:"H13",label:"Miguel inner lane",photo:"IMG_2544",x:-168.75,z:74.6,yaw:155,pitch:-6,fov:62,ev:.25,note:"From the passage towards the inner lane"},{id:"H14",label:"Elena south",photo:"IMG_2330",x:-153.55,z:58.01,yaw:148,pitch:-7,fov:62,ev:.24,note:"From the Cervantes junction past the two lawns towards the middle pool"},{id:"H15",label:"Middle pool entrance",photo:"IMG_2331",x:-138.37,z:82.54,yaw:145,pitch:-6,fov:62,ev:.22,note:"Elena through the open pergola onto stone paving"},{id:"H16",label:"Middle pool",photo:"IMG_2195",x:-136.5,z:93,yaw:78,pitch:-11,fov:62,sunEl:26,sunAz:228,note:"From the west path across the water"},{id:"H17",label:"North pool garden",photo:"IMG_2204",x:-170,z:21.5,yaw:278,pitch:-12,fov:62,sunEl:24,sunAz:213,note:"From the lawn looking west over the north pool"},{id:"H18",label:"Miguel turn",photo:"IMG_2469",x:-168.25,z:66.52,yaw:198,pitch:-3,fov:62,ev:.26,note:"Approach to the passage from Cervantes"},{id:"H19",label:"Miguel courtyard",photo:"IMG_2546",x:-156.5,z:95.9,yaw:149,pitch:-4,fov:62,ev:.34,note:"The second arch, estimated from the courtyard outline and photo pins"},{id:"H20",label:"Eva steps",photo:"IMG_2333",x:-133.55,z:99.15,yaw:239,pitch:-11,fov:62,note:"From the middle pool towards the stone steps and open gate"},{id:"H21",label:"Elena lawn corner",photo:"IMG_2342",x:-152.46,z:58.47,yaw:229,pitch:-47,fov:62,ev:.42,time:"midday",note:"Look across the drain towards the rounded lawn rim"},{id:"H22",label:"Elena ramp detail",photo:"IMG_2328",x:-152.11,z:57.02,yaw:239,pitch:-22,fov:65,ev:.42,time:"midday",note:"Tile courses, inspection covers and the three steps"},{id:"W1",label:"Cervantes west",photo:"IMG_2468",x:-169.79521,z:67.423385,yaw:239.2,pitch:-11,fov:62,ev:.25,time:"midday",note:"Estimated view along Cervantes"},{id:"W1E",label:"Cervantes east",photo:"IMG_2274",x:-180.18272,z:73.824325,yaw:59,pitch:-8,fov:62,ev:.25,time:"midday",note:"Estimated view along Cervantes"},{id:"D2",label:"Pintor Dalí south",photo:"IMG_2269",x:-194.62,z:82.22,yaw:153.53,pitch:-8,fov:62,time:"midday",note:"From Cervantes toward Eva, estimated along the aisle"},{id:"D2R",label:"Pintor Dalí north",photo:"IMG_2270",x:-174.072065,z:123.487328,yaw:333.53,pitch:-9,fov:62,time:"midday",note:"From the Eva turn back toward Cervantes"},{id:"D2E",label:"Eva turn",photo:"IMG_2552",x:-171.9,z:123.35,yaw:59,pitch:-16,fov:62,time:"midday",note:"Looking into Eva past the last bay, estimated"},...sl,{id:"E1",label:"Alberto approach",photo:"IMG_2449",...ja(89,0),yaw:59.2,pitch:-22,fov:62,time:"midday",note:"Reverse approach down Cervantes, estimated"},{id:"E1R",label:"Alberto steps",photo:"IMG_2448",...ja(97,0),yaw:239.2,pitch:-20,fov:62,time:"midday",note:"Two steps beside the tiled ramp, estimated"},{id:"E1S",label:"Cervantes seat",photo:"IMG_3203",...ja(122,.48),yaw:259,pitch:-21,fov:62,time:"midday",note:"Private brick steps at the seat pillar, estimated"},{id:"MP1",label:"West planter steps",photo:"IMG_2331",x:-137,z:88.24,yaw:249,pitch:-17,fov:62,time:"midday",note:"Side flight and upper bank, estimated from the fork"},{id:"MP1R",label:"West planter return",photo:"IMG_2331",x:-142.29,z:90.88,yaw:70,pitch:-19,fov:62,time:"midday",note:"Reverse check looking down towards the middle pool"},{id:"MP2",label:"South gate gardens",photo:"IMG_2334",x:ll,z:hl,yaw:148.56,pitch:-12,fov:62,y:1.62,time:"midday",note:"Estimated sightline along the three planted borders"},{id:"MP2R",label:"Garden lane return",photo:"IMG_2334",x:fl,z:dl,yaw:329,pitch:-11,fov:62,y:1.62,time:"midday",note:"Reverse check from the provisional Silvia approach"}];function ul(e){if(!e)return null;const o=e.toUpperCase();return qc.find(t=>t.id===o)??null}const jn={performance:{label:"Performance",maxPixels:975e3,rayScale:.333,steps:25,reflectionScale:.35,msaa:4,shadowSize:2048,gtao:"off",ssr:"off",foliageDensity:.5,giStep:2},balanced:{label:"Balanced",maxPixels:37e5,rayScale:.43,steps:48,reflectionScale:.45,msaa:4,shadowSize:4096,gtao:"half",ssr:"half",foliageDensity:.8,giStep:1},high:{label:"Native",maxPixels:1/0,rayScale:.5,steps:64,reflectionScale:.56,msaa:4,shadowSize:4096,gtao:"half",ssr:"half",foliageDensity:1,giStep:1},ultra:{label:"Ultra",maxPixels:1/0,rayScale:.66,steps:96,reflectionScale:.85,msaa:4,shadowSize:4096,gtao:"full",ssr:"full",foliageDensity:1,giStep:1}},q1={grain:.019,halo:.032,fringe:0,distort:.103},sr={exposure:0,bodycam:1,motion:1,sharpness:.95,quality:"balanced",time:"golden",bounce:!0,shafts:!0,reflections:!0,ao:!0,flashlight:!1,sound:!0,grain:!0,tone:"filmic"};function pl(){const e=new URLSearchParams(location.search),o=e.get("q"),t=e.get("t"),n=s=>{const a=e.get(s);return a?Number(a):null};return{cam:e.get("cam"),hud:e.get("hud")!=="0",quality:o&&o in jn?o:null,time:t==="golden"||t==="afternoon"||t==="midday"?t:null,autostart:e.get("autostart")==="1"||e.has("cam"),w:n("w"),h:n("h"),debug:e.get("debug")}}const Qs=typeof matchMedia<"u"&&matchMedia("(pointer: coarse)").matches;function G1(){const e=new Ki(new Uint16Array(4),1,1,1);return e.format=zc,e.type=ba,e.needsUpdate=!0,e}const Vt={uTime:{value:0},uSunDir:{value:new s0(0,1,0)},uSunColor:{value:new Dt(1,1,1)},uSunIntensity:{value:5},uSkyHorizon:{value:new Dt(.8,.6,.4)},uSkyZenith:{value:new Dt(.1,.2,.4)},uSkyMid:{value:new Dt(.6,.7,.8)},uSkyGain:{value:2.2},uExpTex:{value:null},uSkyGlow:{value:new Dt(1,.5,.2)},uSkyGround:{value:new Dt(.2,.15,.1)},uBounce:{value:1},uProbeA:{value:G1()},uProbeB:{value:G1()},uProbeC:{value:G1()},uProbeD:{value:G1()},uProbeOrigin:{value:new s0(0,0,0)},uProbeSize:{value:new s0(1,1,1)},uProbeOn:{value:0},uPcss:{value:new ko(100,.02,.0092,14)},uWind:{value:1},uFlash:{value:0},uCoverA:{value:[0,1,2,3].map(()=>new ko(0,0,1,0))},uCoverB:{value:[0,1,2,3].map(()=>new ko(0,0,-100,1))},uGroundBounce:{value:new Dt(.25,.14,.08)},uSkyWarm:{value:0}},Gc=new Vo;Gc.setAttribute("position",new be([-1,-1,0,3,-1,0,-1,3,0],3));Gc.setAttribute("uv",new be([0,0,2,0,0,2],2));const ml="varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",E1=`
vec3 octDec(vec2 e){ vec3 n = vec3(e, 1.0 - abs(e.x) - abs(e.y)); if (n.z < 0.0) { n.xy = (1.0 - abs(n.yx)) * vec2(n.x >= 0.0 ? 1.0 : -1.0, n.y >= 0.0 ? 1.0 : -1.0); } return normalize(n); }
float ign(vec2 p){ return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))); }
float luma(vec3 c){ return dot(c, vec3(0.2126, 0.7152, 0.0722)); }
`,vl=new Ji(-1,1,1,-1,0,1),oi=new kc,Rc=new $t(Gc,void 0);Rc.frustumCulled=!1;oi.add(Rc);function on(e,o,t={}){return new Pc({vertexShader:ml,fragmentShader:e,uniforms:o,defines:t,depthTest:!1,depthWrite:!1,toneMapped:!1})}function nn(e,o,t){Rc.material=o,e.setRenderTarget(t),e.render(oi,vl)}function mn(e,o,t={}){return new Fr(Math.max(1,Math.floor(e)),Math.max(1,Math.floor(o)),{type:ba,format:zc,minFilter:M1,magFilter:M1,depthBuffer:!1,generateMipmaps:!1,...t})}const gl=`
uniform sampler2D tDepth; uniform sampler2D tG; uniform mat4 uProjInv; uniform mat4 uProj; uniform vec2 uRes; uniform float uRadius; uniform float uFrame;
varying vec2 vUv;
${E1}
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
}`,wl=`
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
}`;class xl{constructor(o,t){it(this,"rt");it(this,"tmp");it(this,"gtao");it(this,"blur");it(this,"frame",0);this.rt=mn(o,t,{type:ac}),this.tmp=mn(o,t,{type:ac}),this.gtao=on(gl,{tDepth:{value:null},tG:{value:null},uProjInv:{value:new Xe},uProj:{value:new Xe},uRes:{value:new _e(o,t)},uRadius:{value:1.1},uFrame:{value:0}}),this.blur=on(wl,{tAO:{value:null},tDepth:{value:null},uTexel:{value:new _e(1/o,1/t)},uProjInv:{value:new Xe}})}resize(o,t){this.rt.setSize(o,t),this.tmp.setSize(o,t),this.gtao.uniforms.uRes.value.set(o,t),this.blur.uniforms.uTexel.value.set(1/o,1/t)}render(o,t,n,s){const a=this.gtao.uniforms;a.tDepth.value=n,a.tG.value=s,a.uProjInv.value.copy(t.projectionMatrixInverse),a.uProj.value.copy(t.projectionMatrix),a.uFrame.value=this.frame++%16,nn(o,this.gtao,this.tmp);const c=this.blur.uniforms;c.tAO.value=this.tmp.texture,c.tDepth.value=n,c.uProjInv.value.copy(t.projectionMatrixInverse),nn(o,this.blur,this.rt)}dispose(){this.rt.dispose(),this.tmp.dispose()}}const bl=`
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
}`,yl=`
uniform sampler2D tLow; uniform sampler2D tHigh; uniform vec2 uTexel; uniform float uMix;
varying vec2 vUv;
void main(){
  vec3 s = vec3(0.0);
  s += texture2D(tLow, vUv + uTexel * vec2(-1, 1)).rgb; s += texture2D(tLow, vUv + uTexel * vec2(0, 1)).rgb * 2.0; s += texture2D(tLow, vUv + uTexel * vec2(1, 1)).rgb;
  s += texture2D(tLow, vUv + uTexel * vec2(-1, 0)).rgb * 2.0; s += texture2D(tLow, vUv).rgb * 4.0; s += texture2D(tLow, vUv + uTexel * vec2(1, 0)).rgb * 2.0;
  s += texture2D(tLow, vUv + uTexel * vec2(-1, -1)).rgb; s += texture2D(tLow, vUv + uTexel * vec2(0, -1)).rgb * 2.0; s += texture2D(tLow, vUv + uTexel * vec2(1, -1)).rgb;
  s /= 16.0;
  gl_FragColor = vec4(texture2D(tHigh, vUv).rgb + s * uMix, 1.0);
}`;class Ml{constructor(o,t){it(this,"down",[]);it(this,"up",[]);it(this,"downMat");it(this,"upMat");it(this,"levels",5);this.downMat=on(bl,{tSrc:{value:null},uTexel:{value:new _e},uClamp:{value:40}}),this.upMat=on(yl,{tLow:{value:null},tHigh:{value:null},uTexel:{value:new _e},uMix:{value:.9}}),this.build(o,t)}build(o,t){for(const n of[...this.down,...this.up])n.dispose();this.down=[],this.up=[];for(let n=0;n<this.levels;n++){const s=Math.pow(2,n+1);this.down.push(mn(o/s,t/s)),this.up.push(mn(o/s,t/s))}}resize(o,t){this.build(o,t)}get output(){return this.up[0].texture}render(o,t,n,s){let a=t,c=n,i=s;for(let m=0;m<this.levels;m++)this.downMat.uniforms.tSrc.value=a,this.downMat.uniforms.uTexel.value.set(1/c,1/i),nn(o,this.downMat,this.down[m]),a=this.down[m].texture,c=this.down[m].width,i=this.down[m].height;let f=this.down[this.levels-1].texture,d=this.down[this.levels-1].width,u=this.down[this.levels-1].height;for(let m=this.levels-1;m>=0;m--)this.upMat.uniforms.tLow.value=f,this.upMat.uniforms.tHigh.value=this.down[m].texture,this.upMat.uniforms.uTexel.value.set(1/d,1/u),this.upMat.uniforms.uMix.value=m===this.levels-1?0:.85,nn(o,this.upMat,this.up[m]),f=this.up[m].texture,d=this.up[m].width,u=this.up[m].height}dispose(){for(const o of[...this.down,...this.up])o.dispose()}}const Sl=`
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
}`,zl=`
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
}`,kl=`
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
}`;class Pl{constructor(o,t){it(this,"merged");it(this,"ldr");it(this,"fxaa");it(this,"merge");it(this,"comp");this.merged=mn(o,t,{generateMipmaps:!0,minFilter:Qi}),this.ldr=mn(o,t,{type:ac}),this.fxaa=on(kl,{tSrc:{value:null},uRes:{value:new _e(o,t)}}),this.merge=on(Sl,{tColor:{value:null},tG:{value:null},tAO:{value:null},tShaft:{value:null},tSSR:{value:null},tDepth:{value:null},uShaftRes:{value:new _e(1,1)},uNear:{value:.05},uFar:{value:400},uAO:{value:1},uShaft:{value:1},uSSR:{value:1},uHazeCol:{value:new ko(0,0,0,0)},uGRes:{value:new _e(o,t)}}),this.comp=on(zl,{tHdr:{value:null},tBloom:{value:null},tExp:{value:null},tG:{value:null},uRes:{value:new _e(o,t)},uEV:{value:0},uCourt:{value:0},uBodycam:{value:1},uSharp:{value:.95},uGrain:{value:q1.grain},uTime:{value:0},uTone:{value:0},uBloomAmt:{value:.04},uHalo:{value:q1.halo},uFringe:{value:q1.fringe},uDistort:{value:q1.distort},uAutoExp:{value:1},uSunUV:{value:new s0},uSunCol:{value:new Dt},uFlare:{value:1},uGlare:{value:new s0},uWarm:Vt.uSkyWarm})}resize(o,t){this.merged.setSize(o,t),this.ldr.setSize(o,t),this.comp.uniforms.uRes.value.set(o,t),this.fxaa.uniforms.uRes.value.set(o,t),this.merge.uniforms.uGRes.value.set(o,t)}setHaze(o,t,n,s){this.merge.uniforms.uHazeCol.value.set(o,t,n,s)}mergeInputs(o,t,n,s,a,c,i,f,d){const u=this.merge.uniforms;u.tDepth.value=i??null,f&&(u.uNear.value=f.near,u.uFar.value=f.far),d&&u.uShaftRes.value.copy(d),u.tColor.value=t,u.tG.value=n,u.tAO.value=s,u.tShaft.value=a,u.tSSR.value=c,u.uAO.value=s?1:0,u.uShaft.value=a?1:0,u.uSSR.value=c?1:0,nn(o,this.merge,this.merged)}finish(o,t,n,s,a){const c=this.comp.uniforms;c.uSunUV.value.copy(a.sunUV),c.uSunCol.value.copy(a.sunCol),c.uFlare.value=a.flare,a.glare?c.uGlare.value.copy(a.glare):c.uGlare.value.set(0,0,0),c.tHdr.value=t,c.tBloom.value=n,c.tExp.value=s,c.tG.value=a.gbuf,c.uCourt.value=a.court,c.uEV.value=a.ev,c.uBodycam.value=a.bodycam,c.uSharp.value=a.sharp,c.uGrain.value=a.grain,c.uTime.value=a.time,c.uTone.value=a.tone,c.uAutoExp.value=a.auto?1:0,nn(o,this.comp,this.ldr),this.fxaa.uniforms.tSrc.value=this.ldr.texture,nn(o,this.fxaa,null)}dispose(){this.merged.dispose(),this.ldr.dispose()}}const Al=`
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
}`;class Tl{constructor(){it(this,"a",mn(1,1));it(this,"b",mn(1,1));it(this,"mat");it(this,"first",1);this.mat=on(Al,{tColor:{value:null},tG:{value:null},tPrev:{value:null},uDt:{value:.016},uFirst:{value:1},uKey:{value:.12},uSize:{value:new _e(1,1)}})}get texture(){return this.a.texture}render(o,t,n,s,a,c){const i=this.mat.uniforms;i.tColor.value=t,i.tG.value=c,i.tPrev.value=this.a.texture,i.uDt.value=Math.min(a,.1),i.uFirst.value=this.first,i.uSize.value.set(n,s),this.first=0,nn(o,this.mat,this.b);const f=this.a;this.a=this.b,this.b=f}reset(){this.first=1}dispose(){this.a.dispose(),this.b.dispose()}}const Ge={segments:24,rectangles:8,mats:4,air:4};function Hs(e,o,t){if(o>t)throw new RangeError(`Pilot ${e}: ${o} entries exceed capacity ${t}`)}function xs(e){return{value:Array.from({length:e},()=>new ko(0,0,0,0))}}function R1(e,o){const t=new Map;for(const n of e){if(!n.id||t.has(n.id))throw Error(`Invalid or duplicate ${o} ID: ${n.id}`);t.set(n.id,n)}return t}function Il(e){const o=R1(e,"section"),t=new Map;let n=0,s=0,a=0;for(const y of o.values()){t.set(y.id,R1(y.lanes,y.id+" lane")),R1(y.rectangles,y.id+" rectangle"),R1(y.mats,y.id+" mat");for(const x of y.lanes){if(x.pts.length<2)throw Error(`Empty lane ${y.id}/${x.id}`);n+=x.pts.length-1}s+=y.rectangles.length,a+=y.mats.length}Hs("lane segments",n,Ge.segments),Hs("rectangles",s,Ge.rectangles),Hs("mats",a,Ge.mats);const c=xs(Ge.segments),i=xs(Ge.segments),f=xs(Ge.rectangles),d=xs(Ge.rectangles),u=xs(Ge.rectangles),m=xs(Ge.mats),h={value:new ko(0,0,0,0)};let r=0,p=0,l=0;for(const y of o.values()){const x=t.get(y.id);for(const g of[...x.keys()].sort()){const S=x.get(g);let z=0;for(let w=1;w<S.pts.length;w++){const[v,M]=S.pts[w-1],[k,E]=S.pts[w],G=Math.hypot(k-v,E-M);if(!(G>0&&Number.isFinite(G)&&S.hw>0))throw Error(`Invalid segment ${y.id}/${g}/${w-1}`);c.value[r].set(v,M,k,E),i.value[r++].set(S.hw,S.front,z,S.kind),z+=G}}for(const g of y.rectangles)f.value[p].set(g.f.ox,g.f.oz,g.f.ax,g.f.az),d.value[p].set(g.a0,g.a1,g.c0,g.c1),u.value[p++].set(g.kind,g.y,0,0);for(const g of y.mats)m.value[l].set(g.x,g.z,g.along,g.angle),h.value.setComponent(l++,g.across)}function b(y,x,g){var z,w;const S=(w=(z=t.get(y))==null?void 0:z.get(x))==null?void 0:w.pts;if(!(S!=null&&S[g])||!S[g+1])throw Error(`Missing paving axis ${y}/${x}/${g}`);return{value:new ko(...S[g],...S[g+1])}}return{segment:b,uniforms:{uLaneA:c,uLaneB:i,uRectA:f,uRectB:d,uRectC:u,uMatA:m,uMatAcross:h}}}const El=`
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
}`;class Dl{constructor(o,t,n,s){it(this,"rt");it(this,"mat");it(this,"frame",0);it(this,"invVP",new Xe);Hs("shaft air boxes",s.length,Ge.air),this.rt=mn(o,t);const a=Array.from({length:Ge.air},()=>new ko),c=Array.from({length:Ge.air},()=>new ko);s.forEach((i,f)=>{a[f].set(i.cx,i.cz,i.halfLen,i.halfWidth),c[f].set(i.ax,i.az,i.density,i.height)}),this.mat=on(El,{tDepth:{value:null},tShadow:{value:null},uInvViewProj:{value:this.invVP},uShadowMat:{value:new Xe},uCam:{value:new s0},uSunDir:{value:new s0},uSunColor:{value:new Dt},uFrame:{value:0},uGain:{value:1},uBias:{value:3e-4},uHaze:{value:15e-5},uTime:{value:0},uNear:{value:.05},uFar:{value:400},uAirA:{value:a},uAirB:{value:c}},{STEPS:String(n)})}setSteps(o){this.mat.defines.STEPS=String(o),this.mat.needsUpdate=!0}resize(o,t){this.rt.setSize(o,t)}render(o,t,n,s,a,c){const i=s.shadow.map;if(!i)return!1;const f=this.mat.uniforms;return this.invVP.copy(t.projectionMatrix).multiply(t.matrixWorldInverse).invert(),f.tDepth.value=n,f.tShadow.value=i.texture,f.uShadowMat.value.copy(s.shadow.matrix),f.uCam.value.copy(t.position),f.uSunDir.value.copy(s.position).sub(s.target.position).normalize(),f.uSunColor.value.copy(a),f.uFrame.value=this.frame++%32,f.uTime.value=performance.now()/1e3,f.uNear.value=t.near,f.uFar.value=t.far,f.uGain.value=c,f.uBias.value=Math.abs(s.shadow.bias)*1.5+2e-4,nn(o,this.mat,this.rt),!0}dispose(){this.rt.dispose()}}const ql=`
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
}`;class Gl{constructor(o,t,n){it(this,"rt");it(this,"mat");it(this,"frame",0);this.rt=mn(o,t),this.mat=on(ql,{tColor:{value:null},tDepth:{value:null},tG:{value:null},uProj:{value:new Xe},uProjInv:{value:new Xe},uFrame:{value:0}},{SSR_STEPS:String(n)})}resize(o,t){this.rt.setSize(o,t)}render(o,t,n,s,a){const c=this.mat.uniforms;c.tColor.value=n,c.tDepth.value=s,c.tG.value=a,c.uProj.value.copy(t.projectionMatrix),c.uProjInv.value.copy(t.projectionMatrixInverse),c.uFrame.value=this.frame++%16,nn(o,this.mat,this.rt)}dispose(){this.rt.dispose()}}const Rl=`
uniform sampler2D tSrc; uniform float uMode; uniform float uScale;
varying vec2 vUv;
void main(){
  vec4 c = texture2D(tSrc, vUv);
  if (uMode > 0.5 && uMode < 1.5) c = vec4(vec3(pow(c.r, 0.45)), 1.0);
  if (uMode > 1.5) c = vec4(c.rgb * uScale, 1.0);
  gl_FragColor = vec4(c.rgb, 1.0);
}`;class _l{constructor(o,t){it(this,"renderer");it(this,"sceneRT");it(this,"width",2);it(this,"height",2);it(this,"preset",jn.balanced);it(this,"caps");it(this,"ao",null);it(this,"shafts",null);it(this,"ssr",null);it(this,"bloom");it(this,"exposure",new Tl);it(this,"comp");it(this,"debugMat",on(Rl,{tSrc:{value:null},uMode:{value:0},uScale:{value:1}}));it(this,"airs",[]);it(this,"sun",null);it(this,"sunColor",new Dt(1,1,1));it(this,"shaftGain",1);it(this,"flare",1);it(this,"glareWorld",null);it(this,"glareAmt",0);it(this,"glareV",new s0);it(this,"hazeDensity",.03);it(this,"hazeScale",1.1);it(this,"preRender",[]);it(this,"debug",null);it(this,"fixedExposure",null);it(this,"viewEV",0);it(this,"sunUV",new s0);it(this,"sunTmp",new s0);it(this,"camera",null);it(this,"shaftResV",new _e(1,1));this.settings=t;const n=new t2({canvas:o,antialias:!1,powerPreference:"high-performance",stencil:!1,alpha:!1,preserveDrawingBuffer:!1});this.renderer=n,n.toneMapping=e2,n.outputColorSpace=o2,n.shadowMap.enabled=!0,n.shadowMap.type=n2,n.shadowMap.autoUpdate=!1,n.autoClear=!0,n.setClearColor(0,1);const s=n.getContext(),a=typeof WebGL2RenderingContext<"u"&&s instanceof WebGL2RenderingContext;this.caps={webgl2:a,halfFloat:!!s.getExtension("EXT_color_buffer_half_float")||!!s.getExtension("EXT_color_buffer_float"),msaa:0,maxSamples:a?s.getParameter(s.MAX_SAMPLES):0}}setMergeHaze(){const o=Vt.uSkyWarm.value,t=this.hazeScale;this.comp.setHaze(this.sunColor.r*t,this.sunColor.g*t*.8,this.sunColor.b*t*.5,o>0?this.hazeDensity*o:0)}setQuality(o){this.preset=o,this.build()}fit(o,t,n,s=1){let a=o*n,c=t*n;const i=this.preset.maxPixels,f=Math.min(1,Math.sqrt(i/(a*c)))*s;a=Math.max(2,Math.round(a*f)),c=Math.max(2,Math.round(c*f)),!(a===this.width&&c===this.height&&this.sceneRT)&&(this.width=a,this.height=c,this.renderer.setPixelRatio(1),this.renderer.setSize(a,c,!1),this.build())}build(){var d,u,m,h;const o=this.width,t=this.height,n=this.preset,s=Math.min(n.msaa,this.caps.maxSamples);this.caps.msaa=s,(d=this.sceneRT)==null||d.dispose();const a=new s2(o,t);a.type=a2,this.sceneRT=new Fr(o,t,{type:ba,format:zc,count:2,samples:s,minFilter:M1,magFilter:M1,depthBuffer:!0,depthTexture:a,generateMipmaps:!1}),this.sceneRT.textures[0].name="hdr",this.sceneRT.textures[1].name="gbuf";const c=r=>[Math.max(2,Math.round(o*r)),Math.max(2,Math.round(t*r))];if((u=this.ao)==null||u.dispose(),this.ao=null,n.gtao!=="off"){const[r,p]=c(n.gtao==="half"?.5:1);this.ao=new xl(r,p)}(m=this.shafts)==null||m.dispose();const[i,f]=c(n.rayScale);if(this.shafts=new Dl(i,f,n.steps,this.airs),(h=this.ssr)==null||h.dispose(),this.ssr=null,n.ssr!=="off"){const[r,p]=c(n.ssr==="half"?.5:1);this.ssr=new Gl(r,p,n.ssr==="full"?40:28)}this.bloom?this.bloom.resize(o,t):this.bloom=new Ml(o,t),this.comp?this.comp.resize(o,t):this.comp=new Pl(o,t),this.exposure.reset()}shaftRes(){return this.shafts&&this.shaftResV.set(this.shafts.rt.width,this.shafts.rt.height),this.shaftResV}setAirBoxes(o){this.airs=o,this.sceneRT&&this.build()}render(o,t,n){const s=this.renderer,a=this.settings();for(const h of this.preRender)h(s,o,t);this.camera=t,Vt.uExpTex.value=this.exposure.texture,s.setRenderTarget(this.sceneRT),s.setClearColor(0,1),s.clear(!0,!0,!0),s.render(o,t);const c=this.sceneRT.depthTexture,i=this.sceneRT.textures[0],f=this.sceneRT.textures[1];let d=null;this.ao&&a.ao&&(this.ao.render(s,t,c,f),d=this.ao.rt.texture);let u=null;this.shafts&&a.shafts&&this.sun&&this.shafts.render(s,t,c,this.sun,this.sunColor,this.shaftGain)&&(u=this.shafts.rt.texture);let m=null;this.ssr&&a.reflections&&(this.ssr.render(s,t,i,c,f),m=this.ssr.rt.texture),this.setMergeHaze(),this.comp.mergeInputs(s,i,f,d,u,m,c,t,this.shaftRes()),this.finishFrom(this.comp.merged.texture,n,a),s.setRenderTarget(null)}finishFrom(o,t,n){var i;const s=this.renderer;if(this.bloom.render(s,o,this.width,this.height),this.exposure.render(s,this.comp.merged.texture,this.width,this.height,t.dt,this.sceneRT.textures[1]),this.debug){const f=this.debugMat.uniforms;let d=o;f.uMode.value=0,this.debug==="ao"&&this.ao?(d=this.ao.rt.texture,f.uMode.value=0):this.debug==="shafts"&&this.shafts?(d=this.shafts.rt.texture,f.uMode.value=2,f.uScale.value=1):this.debug==="g"?(d=this.sceneRT.textures[1],f.uMode.value=2,f.uScale.value=1):this.debug==="depth"?(d=this.sceneRT.depthTexture,f.uMode.value=1):this.debug==="ssr"&&this.ssr?(d=this.ssr.rt.texture,f.uMode.value=2):this.debug==="bloom"?(d=this.bloom.output,f.uMode.value=2,f.uScale.value=1):this.debug==="hdr"&&(d=this.sceneRT.textures[0],f.uMode.value=2,f.uScale.value=.3),f.tSrc.value=d,nn(s,this.debugMat,null);return}if(this.sunUV.set(0,0,0),this.sun&&this.camera){const f=this.sunTmp.copy(this.sun.position).sub(this.sun.target.position).normalize(),d=f.clone().multiplyScalar(300).add(this.camera.position).project(this.camera);new s0(0,0,-1).applyQuaternion(this.camera.quaternion).dot(f)>0&&Math.abs(d.x)<.98&&Math.abs(d.y)<.98&&this.sunUV.set(d.x*.5+.5,d.y*.5+.5,1)}if(this.glareV.set(0,0,0),this.glareWorld&&this.glareAmt>0&&this.camera){const f=this.glareWorld.clone().project(this.camera),d=this.glareWorld.clone().sub(this.camera.position),u=new s0(0,0,-1).applyQuaternion(this.camera.quaternion);d.dot(u)>0&&Math.abs(f.x)<.95&&Math.abs(f.y)<.95&&this.glareV.set(f.x*.5+.5,f.y*.5+.5,this.glareAmt)}const a=(i=this.camera)==null?void 0:i.position,c=a&&n.time==="midday"&&n.tone==="filmic"&&this.fixedExposure===null?1-ee.smoothstep(Math.hypot(a.x+151.8,a.z-58.4),3.1,7):0;this.comp.finish(s,o,this.bloom.output,this.exposure.texture,{court:c,glare:this.glareV,gbuf:this.sceneRT.textures[1],sunUV:this.sunUV,sunCol:this.sunColor,flare:this.flare,ev:n.exposure+this.viewEV,bodycam:n.bodycam,sharp:n.sharpness,grain:n.grain?.019:0,time:t.time,tone:n.tone==="neutral"?0:1,auto:this.fixedExposure===null})}get mergedTexture(){return this.comp.merged.texture}renderHDR(o,t){const n=this.renderer,s=this.settings();for(const m of this.preRender)m(n,o,t);n.setRenderTarget(this.sceneRT),n.setClearColor(0,1),n.clear(!0,!0,!0),n.render(o,t);const a=this.sceneRT.depthTexture,c=this.sceneRT.textures[0],i=this.sceneRT.textures[1];let f=null;this.ao&&s.ao&&(this.ao.render(n,t,a,i),f=this.ao.rt.texture);let d=null;this.shafts&&s.shafts&&this.sun&&this.shafts.render(n,t,a,this.sun,this.sunColor,this.shaftGain)&&(d=this.shafts.rt.texture);let u=null;return this.ssr&&s.reflections&&(this.ssr.render(n,t,c,a,i),u=this.ssr.rt.texture),this.setMergeHaze(),this.comp.mergeInputs(n,c,i,f,d,u,a,t,this.shaftRes()),this.comp.merged.texture}}const fn=Math.PI/180;function Wl(e,o,t){const s=e.getTime()/864e5+24405875e-1-2451545,a=(280.46+.9856474*s)%360,c=(357.528+.9856003*s)%360*fn,i=(a+1.915*Math.sin(c)+.02*Math.sin(2*c))*fn,f=(23.439-4e-7*s)*fn,d=Math.asin(Math.sin(f)*Math.sin(i)),u=Math.atan2(Math.cos(f)*Math.sin(i),Math.cos(i)),h=((280.46061837+360.98564736629*s)%360+t)*fn-u,r=o*fn,p=Math.sin(r)*Math.sin(d)+Math.cos(r)*Math.cos(d)*Math.cos(h),l=Math.asin(p),b=Math.atan2(Math.sin(h),Math.cos(h)*Math.sin(r)-Math.tan(d)*Math.cos(r))+Math.PI;return{elevation:l/fn,azimuth:(b/fn%360+360)%360}}function Cl(e){const o=e.elevation*fn,t=e.azimuth*fn;return[Math.sin(t)*Math.cos(o),Math.sin(o),-Math.cos(t)*Math.cos(o)]}function Ll(e){const o=Math.max(e,1.5),t=1/(Math.sin(o*fn)+.15*Math.pow(o+3.885,-1.253)),s=[.115,.17,.27].map(c=>Math.exp(-c*t)),a=Math.max(...s);return[s[0]/a,s[1]/a,s[2]/a]}const jl={golden:{when:"2026-10-10T17:10:00Z",label:"Golden hour",horizon:[1,.6,.3],mid:[.36,.66,1],zenith:[.05,.3,.92],glow:[1,.52,.2],ground:[.22,.15,.11],sunPower:8.5,el:7.5,az:241},afternoon:{when:"2026-09-20T15:30:00Z",label:"Late afternoon",horizon:[.98,.84,.66],mid:[.6,.74,.95],zenith:[.2,.42,.95],glow:[1,.72,.4],ground:[.3,.24,.18],sunPower:9.5},midday:{when:"2026-10-10T11:00:00Z",label:"Photo light (midday)",horizon:[.72,.84,.98],mid:[.5,.68,.98],zenith:[.2,.4,.88],glow:[1,.92,.78],ground:[.34,.3,.25],sunPower:11}},Ws={el:NaN,az:NaN},Nn={el:NaN,az:NaN};function ar(e){const o=jl[e],t=Wl(new Date(o.when),rl,il);o.el!==void 0&&o.az!==void 0&&(t.elevation=o.el,t.azimuth=o.az),e==="golden"&&Number.isFinite(Nn.el)&&Number.isFinite(Nn.az)&&(t.elevation=Nn.el,t.azimuth=Nn.az),Number.isFinite(Ws.el)&&(t.elevation=Ws.el),Number.isFinite(Ws.az)&&(t.azimuth=Ws.az);const n=Cl(t),s=new s0(n[0],n[1],n[2]).normalize(),a=Ll(e==="golden"?Math.min(t.elevation,Vt.uSkyWarm.value>0?5.5:8.5):t.elevation),c=new Dt(a[0],a[1],a[2]);return Vt.uSunDir.value.copy(s),Vt.uSunColor.value.copy(c),Vt.uSunIntensity.value=o.sunPower*(.55+.45*Math.min(1,Math.sin(t.elevation*Math.PI/180)*3)),Vt.uSkyHorizon.value.setRGB(...o.horizon),Vt.uSkyMid.value.setRGB(...o.mid),Vt.uSkyZenith.value.setRGB(...o.zenith),Vt.uSkyGlow.value.setRGB(...o.glow),Vt.uSkyGround.value.setRGB(...o.ground),{preset:e,sun:t,dir:s,colour:c}}const Bl=`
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
}`,Fl=`
varying vec3 vDir;
void main(){ vDir = position; vec4 p = modelViewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * vec4(p.xyz, 1.0); gl_Position.z = gl_Position.w * 0.99999; }`,cr=`
layout(location = 1) out highp vec4 gNormal;
varying vec3 vDir;
uniform vec3 uSunColor; uniform float uDisc; uniform float uSkyGain;
#ifdef MRT
uniform sampler2D uExpTex;
#endif
${Bl}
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
}`;function rr(e,o){const t={};e?t.MRT="1":t.ENVCOOL="1",o&&(t.DISC="1",t.MOUNTAINS="1");const n=e?cr:cr.replace("layout(location = 1) out highp vec4 gNormal;","");return new Pc({vertexShader:Fl,fragmentShader:n,defines:t,uniforms:{uSunDir:Vt.uSunDir,uSunColor:Vt.uSunColor,uSkyHorizon:Vt.uSkyHorizon,uSkyMid:Vt.uSkyMid,uSkyGain:e?Vt.uSkyGain:{value:1},uExpTex:Vt.uExpTex,uSkyZenith:Vt.uSkyZenith,uSkyGlow:Vt.uSkyGlow,uSkyGround:Vt.uSkyGround,uSkyWarm:Vt.uSkyWarm,uDisc:{value:60}},side:l2,depthWrite:!1,depthTest:!1,toneMapped:!1})}class Nl{constructor(o){it(this,"dome");it(this,"cubeRT");it(this,"cubeCam");it(this,"capScene",new kc);it(this,"pmrem");it(this,"envRT",null);this.renderer=o;const t=new Ho(1,3);this.dome=new $t(t,rr(!0,!0)),this.dome.renderOrder=-1e3,this.dome.frustumCulled=!1;const n=new $t(t,rr(!1,!1));n.frustumCulled=!1,this.capScene.add(n),this.cubeRT=new c2(128,{type:ba,generateMipmaps:!1}),this.cubeCam=new r2(.1,10,this.cubeRT),this.pmrem=new i2(o)}refreshEnvironment(o){this.cubeCam.update(this.renderer,this.capScene);const t=this.pmrem.fromCubemap(this.cubeRT.texture);this.envRT&&this.envRT.dispose(),this.envRT=t,o.environment=t.texture}follow(o){this.dome.position.copy(o.position),this.dome.scale.setScalar(100)}}class _t{constructor(){it(this,"pos",[]);it(this,"nor",[]);it(this,"uv",[]);it(this,"idx",[]);it(this,"seeds",[]);it(this,"seed",0);it(this,"extra",{});it(this,"extraSize",{})}get vertexCount(){return this.pos.length/3}addAttr(o,t){this.extra[o]||(this.extra[o]=new Array(this.vertexCount*t).fill(0),this.extraSize[o]=t)}vertex(o,t,n,s,a){const c=this.vertexCount;this.pos.push(o[0],o[1],o[2]),this.nor.push(t[0],t[1],t[2]),this.uv.push(n,s),this.seeds.push(this.seed);for(const i of Object.keys(this.extra)){const f=this.extraSize[i],d=a&&a[i]?a[i]:new Array(f).fill(0);for(let u=0;u<f;u++)this.extra[i].push(d[u])}return c}tri(o,t,n){this.idx.push(o,t,n)}quad(o,t,n,s,a=0,c=0,i){const f=Ys(o,t,s),d=Math.hypot(t[0]-o[0],t[1]-o[1],t[2]-o[2]),u=Math.hypot(s[0]-o[0],s[1]-o[1],s[2]-o[2]),m=this.vertex(o,f,a,c,i),h=this.vertex(t,f,a+d,c,i),r=this.vertex(n,f,a+d,c+u,i),p=this.vertex(s,f,a,c+u,i);this.tri(m,h,r),this.tri(m,r,p)}quadUV(o,t,n,s,a,c,i,f){const d=Ys(o,t,s),u=this.vertex(o,d,a[0],a[1]),m=this.vertex(t,d,c[0],c[1]),h=this.vertex(n,d,i[0],i[1]),r=this.vertex(s,d,f[0],f[1]);this.tri(u,m,h),this.tri(u,h,r)}box(o,t,n,s,a,c){this.quad([o,t,c],[s,t,c],[s,a,c],[o,a,c],o,t),this.quad([s,t,n],[o,t,n],[o,a,n],[s,a,n],-s,t),this.quad([s,t,c],[s,t,n],[s,a,n],[s,a,c],c,t),this.quad([o,t,n],[o,t,c],[o,a,c],[o,a,n],-n,t),this.quad([o,a,c],[s,a,c],[s,a,n],[o,a,n],o,-c),this.quad([o,t,n],[s,t,n],[s,t,c],[o,t,c],o,n)}obox(o,t,n,s,a,c,i,f){const d=-s,u=n,m=a/2,h=c/2,r=(g,S)=>[o+n*g+d*S,t+s*g+u*S],p=r(-m,-h),l=r(m,-h),b=r(m,h),y=r(-m,h),x=(g,S)=>this.quad([g[0],i,g[1]],[S[0],i,S[1]],[S[0],f,S[1]],[g[0],f,g[1]],0,i);x(l,p),x(b,l),x(y,b),x(p,y),this.quad([p[0],f,p[1]],[y[0],f,y[1]],[b[0],f,b[1]],[l[0],f,l[1]],0,0)}horizontal(o,t,n=!0,s,a=[]){const c=[...o];for(const h of a)c.push(...h);const i=o.map(h=>new _e(h[0],h[1])),f=a.map(h=>h.map(r=>new _e(r[0],r[1]))),d=Js.triangulateShape(i,f),u=n?[0,1,0]:[0,-1,0],m=this.vertexCount;for(const h of c){const r=s?s(h[0],h[1]):[h[0],h[1]];this.vertex([h[0],t,h[1]],u,r[0],r[1])}for(const h of d){const r=c[h[0]],p=c[h[1]],l=c[h[2]];(p[0]-r[0])*(l[1]-r[1])-(p[1]-r[1])*(l[0]-r[0])<0===n?this.tri(m+h[0],m+h[1],m+h[2]):this.tri(m+h[0],m+h[2],m+h[1])}}merge(o){const t=this.vertexCount;this.pos.push(...o.pos),this.nor.push(...o.nor),this.uv.push(...o.uv),this.seeds.push(...o.seeds);for(const n of o.idx)this.idx.push(n+t)}build(){const o=new Vo;o.setAttribute("position",new be(this.pos,3)),o.setAttribute("normal",new be(this.nor,3)),o.setAttribute("uv",new be(this.uv,2)),o.setAttribute("aSeed",new be(this.seeds,1));for(const t of Object.keys(this.extra))o.setAttribute(t,new be(this.extra[t],this.extraSize[t]));return o.setIndex(this.vertexCount>65535?new Nr(this.idx,1):new Vr(this.idx,1)),o.computeBoundingSphere(),o.computeBoundingBox(),o}}function Ys(e,o,t){const n=o[0]-e[0],s=o[1]-e[1],a=o[2]-e[2],c=t[0]-e[0],i=t[1]-e[1],f=t[2]-e[2];let d=s*f-a*i,u=a*c-n*f,m=n*i-s*c;const h=Math.hypot(d,u,m)||1;return d/=h,u/=h,m/=h,[d,u,m]}const Vl=`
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
`,Ul=`
varying vec3 vPWorld;
varying vec3 vPNormal;
varying vec2 vPUv;
varying float vPSway;
varying float vPSeed;
attribute float aSeed;
uniform float uTime;
uniform float uWind;
`,Hl=`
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
    vec2 footPos = vec2(${ro.foot.join(",")});
    vec2 climb = normalize(vec2(${ro.toward.join(",")}) - footPos);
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
      vec2 foot = vec2(${ro.foot.join(",")});
      vec2 up = normalize(vec2(${ro.toward.join(",")}) - foot);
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
      vec2 origin = vec2(${ms.axis.origin.join(",")});
      vec2 alongBed = normalize(vec2(${ms.axis.along.join(",")}));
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
`;function At(e){const o={color:16777215,roughness:1,metalness:0,...e.params??{}},t=e.physical?new h2({...o,clearcoat:1}):new f2(o);return t.shadowSide=_o,t.onBeforeCompile=n=>{if(n.uniforms.uTime=Vt.uTime,n.uniforms.uWind=Vt.uWind,n.uniforms.uSunDir=Vt.uSunDir,n.uniforms.uSunColor=Vt.uSunColor,n.uniforms.uBounce=Vt.uBounce,n.uniforms.uProbeOn=Vt.uProbeOn,n.uniforms.uProbeA=Vt.uProbeA,n.uniforms.uProbeB=Vt.uProbeB,n.uniforms.uProbeC=Vt.uProbeC,n.uniforms.uProbeD=Vt.uProbeD,n.uniforms.uProbeOrigin=Vt.uProbeOrigin,n.uniforms.uProbeSize=Vt.uProbeSize,n.uniforms.uPcss=Vt.uPcss,n.uniforms.uFlash=Vt.uFlash,n.uniforms.uCoverA=Vt.uCoverA,n.uniforms.uCoverB=Vt.uCoverB,n.uniforms.uGroundBounce=Vt.uGroundBounce,n.uniforms.uSkyWarm=Vt.uSkyWarm,e.uniforms)for(const d of Object.keys(e.uniforms))n.uniforms[d]=e.uniforms[d];n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
${Ul}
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
${Vl}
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
      #endif`);const c=e.key==="stucco"||e.key==="stuccoWarm"?"ELENA_LIME":e.key==="painted"?"ELENA_JAMB":e.key==="terracotta"?"ELENA_LANDING":e.key==="timberDark"?"ELENA_RAIL":e.key==="leaves"||e.key==="foliagecore"?"ELENA_UNDERPLANT":e.key==="ground"||e.key==="elena-corner-drain"?"ELENA_CROSSING":"",f=(e.key==="painted"||e.key==="ground"||e.key==="elena-aggregate"?`#define ELENA_RISE
`:"")+Hl;s=s.replace("#include <lights_fragment_maps>",c?`#define ${c}
`+f:f),s=s.replace("#include <opaque_fragment>",`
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
       gNormal = vec4(octEnc(normal), material.roughness${e.translucency||e.key==="foliagecore"?" + 2.0":""}, ${e.transparent?"0.0":"g_sunVis"});`),n.fragmentShader=s},t.customProgramCacheKey=()=>e.key,t}function gt(e){let o=e>>>0;return()=>{o=o+1831565813>>>0;let t=o;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}function Xn(e){let o=2166136261;for(let t=0;t<e.length;t++)o^=e.charCodeAt(t),o=Math.imul(o,16777619);return o>>>0}function P(e,o,t){return o+(t-o)*e()}function jt(e,o,t){const[n,s]=ce(e,o);return new s0(n,t,s)}const pe=e=>[e.x,e.y,e.z];function q0(e,o,t,n,s=n,a=6){const c=t.clone().sub(o).normalize(),i=c.clone().cross(Math.abs(c.y)>.9?new s0(1,0,0):new s0(0,1,0)).normalize(),f=c.clone().cross(i),d=u=>i.clone().multiplyScalar(Math.cos(u*2*Math.PI/a)).addScaledVector(f,Math.sin(u*2*Math.PI/a));for(let u=0;u<a;u++){const m=d(u),h=d(u+1);if(a>=6&&n>=.01)for(const[r,p,l]of[[o,n,-1],[t,s,1]]){const b=pe(c.clone().multiplyScalar(l)),y=e.vertex(pe(r),b,0,0),x=g=>e.vertex(pe(r.clone().addScaledVector(g,p)),b,g.dot(i)*p,g.dot(f)*p);e.tri(y,x(l>0?m:h),x(l>0?h:m))}e.quad(pe(o.clone().addScaledVector(m,n)),pe(o.clone().addScaledVector(h,n)),pe(t.clone().addScaledVector(h,s)),pe(t.clone().addScaledVector(m,s)))}}const En=(e,o,t)=>new s0(o*Math.cos(e),t,o*Math.sin(e));function ka(e,o,t,n){function s(f,d,u){t(f,d,.005,.0015,3);const m=e()*.5;for(let h=0;h<11;h++){const r=h*2.4+d.x*.9,p=h%2===0||o>=.75,l=.06+e()*.085,b=.023+e()*.025,y=.035+e()*.086,x=.045+e()*.075,g=m+.18*e();p&&n(f.clone().lerp(d,h/10),r,l,b,y,x,g)}if(u&&e()<.34)for(let h=0;h<6;h++)n(d,h*1.047,.044,.03,.055+e()*.029,.025,u)}function a(f,d,u,m,h=0){for(let r=0;r<8;r++){const p=r*2.4+d,l=f.clone().add(En(p,m*.58,u*(.34+e()*.31)));t(f,l,.017,.006,5);for(let b=0;b<5;b++){const y=p+b*.91-1.82,x=l.clone().add(En(y,m*(.34+e()*.45),u*(.08+e()*.35)));s(l,x,h)}}}function c(f,d,u,m){t(f,d,.026,.017),t(d,u,.018,.009);for(let h=0;h<8;h++){const r=u.clone().lerp(d,e()**2),p=r.clone().add(En(2.4*h,.19+e()*.24,e()*.45-.12));t(r,p,.009,.004,4);for(let l=0;l<4;l++)s(p,p.clone().add(En(l*1.57,.12+e()*.15,e()*.43-.22)),m)}}function i(f,d,u){t(f,d,.133,.085,9);for(const m of u)t(d,m,.078,.051,9);for(let m=0;m<13;m++){const h=u[m%u.length],r=h.clone().add(En(m*2.4,.23+e()*.23,.04+e()*.2)),p=r.clone().add(En(m*2.4+.38,.39+e()*.64,.11+e()*.84));t(h,r,.042,.03),t(r,p,.03,.013);for(let l=0;l<12;l++){const b=p.clone().add(En(l*2.4,.52,e()*.83-.31));t(p,b,.014,.004,4);for(let y=0;y<6;y++)s(b,b.clone().add(En(y,.28,e()*.55-.26)),0)}}}return{climber:c,shrub:a,tree:i}}const ir=new s0(0,1,0),_1=(e,o,t)=>new s0(o*Math.cos(e),t,o*Math.sin(e));function Ol(e,o){const t=new lo;t.name="W1-planting";let n=gt(3090);const s=new _t,a=new _t,c=new _t;function i(b,y,x,g,S,z,w,v=2){const M=_1(y+Math.PI/2,1,0),k=_1(y,x,S);s.seed=w;const E=M.clone().multiplyScalar(8e-4);let G=[b.clone().sub(E),b,b.clone().add(E)];for(let D=1;D<=v;D++){const A=D/v,T=b.clone().addScaledVector(k,A).addScaledVector(ir,-z*A*A),I=g*(.035+.965*Math.sin(A*Math.PI)**.64),R=T.clone().addScaledVector(ir,-.24*I),W=[R.clone().addScaledVector(M,-I),T,R.clone().addScaledVector(M,I)];for(let q=0;q<2;q++)s.quadUV(pe(G[q]),pe(W[q]),pe(W[q+1]),pe(G[q+1]),[q/2,(D-1)/v],[q/2,A],[(q+1)/2,A],[(q+1)/2,(D-1)/v]);G=W}}const{climber:f,shrub:d,tree:u}=ka(()=>n(),o,(b,y,x,g,S)=>{if(q0(a,b,y,Math.max(x,.007),Math.max(g,.0035),S),S===5&&b.y<.69)for(let z=1;z<=6;z++)i(b.clone().lerp(y,z/7),z*2.4+y.z,.118,.052,.095,.064,.29)},(b,y,x,g,S,z,w)=>{const v=w>.7?.93:b.y>1.55?1.57:1.17;i(b,y,x*v,g*v,S,z*v,w)});for(let b=11.82;b<25.6;b+=.245+n()*.1)d(jt(b,-1.31,.678),b,.59+.19*n(),.22);n=gt(4094428816);for(const[b,y,x]of[[11.96,1.72,.91],[13.3,1.44,.91],[15.5,1.49,.91],[17.7,1.82,.91],[20.7,1.64,.91],[22.43,1.67,.91],[25,1.6,.78]]){const g=jt(b,-1.76,.67);for(let S=-2;S<=2;S++){const z=g.clone().lerp(jt(b+S*.38,-1.68,.69+y),.62),w=jt(b+S*.43,-1.73+n()*.14,.67+y+n()*.37);f(g,z,w,x)}}n=gt(3092);for(let b=-3;b<=3;b++)f(jt(28.25,-1.76,.68),jt(28.25+b*.18,-1.8,1.46),jt(28.25+b*.41,-1.69,1.87+.17*n()),.91);n=gt(3685289768);for(const b of[19.13,23.93,24.33]){const y=jt(b,-1.4,1.43+n()*.35);q0(a,jt(b+.09,-1.39,.67),y,.038,.023);for(let x=0;x<23;x++)i(y,x*2.4,.3+n()*.25,.078,.26+n()*.48,.14+x*.04,.735,8)}n=gt(687629809);const m=jt(7.5,-2.03,2.36);q0(c,jt(7.26,-1.85,1.37),m,.165,.121,9);for(let b=0;b<17;b++){const y=b*2.4,x=m.clone().add(_1(y,.48,.71-b*.056));q0(a,m,x,.026,.015);for(let g=-8;g<=8;g++)i(x,y+g*.123,.69-.003*g*g,.047,.75-b*.044,.25+n()*.31,.33+n()*.29,4)}n=gt(2770714907);for(let b=6.57;b<8.82;b+=.31)d(jt(b,-1.3,1.38),b,.19,.24,.81);n=gt(724199201);const h=jt(11.84,-1.65,1.31);q0(c,jt(11.82,-1.54,.684),h,.14,.109,9);for(let b=0;b<19;b++){const y=b*2.4,x=.63+.15*n(),g=.95-.032*b;let S=h;for(let z=1;z<=20;z++){const w=z/20,v=h.clone().add(_1(y,x*w,g*w-.38*w*w));if(q0(a,S,v,.009,.007,3),z>=3)for(const M of[-1,1])i(v,y+M*1.12,.176*Math.sin(w*2.99),.011,.088,.045,.24);S=v}}n=gt(1164211280);for(const b of[11.68,12.18,12.7,13.27,13.82,15.8,16.48,22.81,24.26])d(jt(b,-1.53,.68),b,(b<14?1.51:.91)+.39*n(),.35,b<13?.81:.91);n=gt(3090);for(const b of[12.03,12.57,13.07,13.62,14.07])d(jt(b,-1.43,.68),b,1.39+n()*.38,.29);n=gt(1925033327);const r=jt(13.43,2.26,2.57);u(jt(13.75,2.33,0),r,[jt(13.04,2.37,3.15),jt(13.79,2.13,2.96),jt(13.39,1.76,3.34)]);const p=At({key:"W1-garden",translucency:!0,surface:`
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
}`});p.side=_o;const l=new $t(s.build(),p);l.name="W1-garden",l.castShadow=l.receiveShadow=!0,t.add(l);for(const[b,y,x]of[["W1-bark",a,e.bark],["W1-palmBark",c,e.palmBark]]){const g=new $t(y.build(),x);g.name=b,g.castShadow=g.receiveShadow=!0,t.add(g)}return t.userData.dispose=()=>{t.removeFromParent();for(const b of t.children)b instanceof $t&&b.geometry.dispose();p.dispose()},t}const ra=Jt(ce(0,0),[22.77,45.73]),rs=(e,o=0)=>r0(ra,e,-o);function Wn(e,o){const[t,n]=kt(ra,e,o);return[t,-n]}const Cn=e=>.85-.04*Ue((e-2)/42,0,1),In=[1.35,2.8],Xs=In[0]-.38,ia=e=>{const o=Ue((1.56-e)/.56,0,1);return In[0]-(In[0]-Xs)*o*o},ni=(e,o)=>ge(e)-.39*Ue((o-1)/4.3,0,1);function $l(e,o){const[t,n]=Wn(e,o);if(!(t<-2||t>53||n<-2.4||n>10.5)){if(t>44){const[s,a]=za(e,o);if(s>=ia(a)&&s<=In[1]&&a>=1&&a<=5.3)return ni(s,a);if(s<=0&&Math.abs(a)<=1)return Cn(t)}if(n<=1.85||Wo(e,o)[0]<=2&&t<2)return Cn(t)}}function Yl(e,o){const[t,n]=Wn(e,o);if(t<-1.45||t>53||n<-1.83||n>10.5)return!1;if(t<47.75&&n<1.72)return!0;if(t<2){const[c,i]=Wo(e,o);return c<2.35&&Math.abs(i)<.77}if(t<44)return!1;const[s,a]=za(e,o);return s<=.05&&Math.abs(a)<.76||s>ia(a)+.2&&s<In[1]-.2&&a>.65&&a<5.05}const Mn=.5,Zn=6.19;function Xl(e,o){const t=[],n=([I,R],W)=>[I,W,R],s=(I,R,W)=>n(r0(e,I,R),W),a=(I,R,W)=>n(r0(o,I,R),W),c=un.steps.width/2,i=un.steps.risers[0],f=un.steps.end,d=Ds.planter.ring,u=d.reduce((I,R,W)=>R[1]>d[I][1]?W:I,0),m=d.slice(u+1).map(I=>n(I,0)),h=m[0],r=m[m.length-1],p=s(i,-c,0),l=s(f,-c,Mn),b=s(Zn,-c,Mn),y=s(Zn,c,Mn),x=a(se.end,se.across[1],Mn),g=a(se.end,1.05,Mn),S=[-139.4,Mn,99.8],z=[-141.1,0,99.8],w=s(Zn+1.6,-c,0),v=(I,R,W,q)=>t.push([I,R,W],[I,W,q]);v(p,l,S,r);for(let I=1;I<m.length;I++)t.push([m[I],S,m[I-1]]);t.push([h,S,g]),v(l,b,z,S),t.push([b,w,z],[z,g,S]);const M=n(pn(Le,-1),ge(Le)),k=34.18,E=n(pn(k,-1),ge(k)),G=n(pn(k,-1.45),0);t.push([z,M,g],[z,G,M],[M,G,E]),v(h,g,x,a(.62,se.across[1],0));const D=s(f,c,Mn),A=s(Zn,1.6,0);v(l,D,y,b),v(b,y,s(Zn+1.6,c,0),w),v(D,y,A,s(i,c,0)),t.push([y,A,s(Zn+1.6,c,0)]);const T=t.map(([I,R,W])=>{const q=R[0]-I[0],_=R[2]-I[2],L=W[0]-I[0],C=W[2]-I[2],N=q*C-_*L,F=R[1]-I[1],V=W[1]-I[1],U=(_*V-F*C)/N,O=(F*L-q*V)/N,Y=Math.hypot(U,1,O),h0=[U/Y,1/Y,O/Y];return{a:I,b:R,c:W,dx:q,dz:_,ex:L,ez:C,det:N,normal:h0}});return{height(I,R){if(!(I<-146||I>-135||R<87||R>102))for(const{a:W,b:q,c:_,dx:L,dz:C,ex:N,ez:F,det:V}of T){const U=((I-W[0])*F-(R-W[2])*N)/V,O=((R-W[2])*L-(I-W[0])*C)/V;if(U>=-1e-8&&O>=-1e-8&&U+O<=1+1e-8)return(1-U-O)*W[1]+U*q[1]+O*_[1]}},draw(I){for(const{a:R,b:W,c:q,det:_,normal:L}of T){const C=N=>I.vertex(N,L,N[0],N[2]);I.tri(C(R),C(_<0?W:q),C(_<0?q:W))}}}}const x1=[{id:"6165501UF1366N_part1",floors:1,ring:[[-195.13,16.11],[-195.63,15.28],[-192.01,13.19],[-191.57,14.07],[-191.19,14.76],[-193.54,16.05],[-194.78,16.74]],holes:[],passage:null},{id:"6165501UF1366N_part2",floors:2,ring:[[-201.87,39.91],[-201.94,39.79],[-206.47,32.16],[-206.35,32.09],[-206.48,31.87],[-206.18,31.7],[-202.36,29.43],[-198.69,27.24],[-194.93,25],[-194.84,25.17],[-194.47,24.95],[-189.97,32.55],[-189.88,32.67]],holes:[],passage:null},{id:"6165501UF1366N_part3",floors:2,ring:[[-220.13,19.54],[-221.62,16.99],[-220.98,16.62],[-219.88,15.97],[-213.63,11.98],[-211.9,14.84],[-218.11,18.93],[-219.35,19.67],[-219.86,19.98]],holes:[],passage:"North row alley, Dalí end"},{id:"6165501UF1366N_part4",floors:2,ring:[[-220.98,16.62],[-223.53,12.31],[-223.37,12.22],[-223.47,12.05],[-223.26,11.96],[-225.54,8.06],[-221.69,5.8],[-218.08,3.67],[-217.93,3.58],[-217.48,4.41],[-213.98,2.35],[-214.48,1.5],[-214.26,1.38],[-210.45,-.87],[-206.56,-3.16],[-206.11,-2.38],[-202.74,-4.45],[-203.28,-5.34],[-199.45,-7.56],[-199.3,-7.33],[-195.33,-9.57],[-193.34,-6.02],[-193.14,-6.1],[-192.91,-6.24],[-191.26,-3.47],[-190.8,-2.71],[-190.38,-2.01],[-197.58,2.35],[-198.38,2.83],[-199.01,1.77],[-202.24,3.74],[-201.59,4.8],[-207.84,8.58],[-209.46,9.57],[-210.14,8.41],[-213.32,10.38],[-212.69,11.41],[-213.63,11.98],[-219.88,15.97]],holes:[],passage:null},{id:"6165501UF1366N_part5",floors:2,ring:[[-198.73,18.24],[-198.83,18.08],[-202.75,20.43],[-203.01,20.59],[-203.4,19.85],[-206.82,21.88],[-206.32,22.6],[-206.35,22.62],[-207.53,23.31],[-210.14,24.86],[-210.42,25.02],[-210.5,24.91],[-214.22,27.11],[-216.39,23.65],[-216.89,23.94],[-219.35,19.67],[-218.11,18.93],[-211.9,14.84],[-211.18,14.4],[-210.61,15.35],[-207.73,13.65],[-207.25,13.36],[-207.75,12.49],[-207.95,12.16],[-207.76,12.04],[-200.08,7.46],[-199.45,8.53],[-196.22,6.63],[-196.61,5.95],[-188.52,1.11],[-186,5.34],[-186.48,5.63],[-185.74,6.88],[-184.28,9.32],[-187.71,11.38],[-187.62,11.53],[-187.5,11.75],[-189.03,12.63],[-191.57,14.07],[-192.01,13.19],[-195.63,15.28],[-195.13,16.11]],holes:[],passage:null},{id:"6165501UF1366N_part6",floors:2,ring:[[-188.52,1.11],[-195.76,5.43],[-195.96,5.09],[-197.58,2.35],[-190.38,-2.01]],holes:[],passage:"North row alley"},{id:"6264401UF1366S_part2",floors:1,ring:[[-119.99,118.82],[-121.03,119.51],[-122.55,116.73],[-121.64,116.21]],holes:[],passage:null},{id:"6264401UF1366S_part3",floors:2,ring:[[-159.87,139.03],[-162.45,134.66],[-162.14,134.5],[-164.29,130.77],[-160.61,128.69],[-160.76,128.43],[-160.69,128.39],[-157.02,126.14],[-156.85,126.02],[-156.5,126.7],[-152.83,124.5],[-153.13,123.98],[-152.95,123.86],[-149.32,121.69],[-152.18,117.07],[-144.51,112.45],[-146.42,109.2],[-139,104.67],[-136.57,108.71],[-144.11,113.15],[-141.75,117.2],[-137.75,114.73],[-137.46,115.33],[-134.19,113.33],[-134.55,112.67],[-130.71,110.57],[-130.81,110.36],[-126.84,108.03],[-124.52,112.05],[-124.17,111.86],[-121.64,116.21],[-122.55,116.73],[-121.03,119.51],[-119.99,118.82],[-117.45,123.3],[-117.78,123.49],[-115.38,127.35],[-119.22,129.77],[-119.31,129.58],[-123.01,131.81],[-123.14,131.89],[-123.56,131.19],[-126.93,133.2],[-126.49,133.91],[-126.74,134.07],[-130.58,136.36],[-134.29,138.57],[-138.26,140.95],[-141.84,143.09],[-141.93,143.14],[-142.37,142.42],[-145.8,144.47],[-145.3,145.32],[-145.75,145.59],[-149.14,147.62],[-149.39,147.77],[-149.48,147.36],[-153.18,149.62],[-155.33,145.99],[-155.61,146.19],[-158.24,141.78],[-157.23,141.25],[-158.94,138.52]],holes:[[[-131.45,125.65],[-130.92,126.63],[-127.27,124.44],[-127.79,123.57],[-127.01,123.25],[-128.68,120.3],[-129.45,120.73],[-129.93,119.79],[-133.55,121.96],[-132.97,123.01],[-136.95,125.37],[-138.54,122.53],[-146.27,127.16],[-144.53,129.88],[-148.45,132.25],[-149.03,131.18],[-152.57,133.27],[-152.05,134.3],[-152.81,134.67],[-151.15,137.6],[-150.26,137.12],[-149.8,137.96],[-146.32,135.87],[-146.88,134.87]]],passage:null},{id:"6264501UF1366S_part1",floors:2,ring:[[-112.4,125.86],[-124.08,106.29],[-116.64,101.87],[-117.32,100.67],[-115.53,99.62],[-113.21,98.27],[-112.53,99.32],[-105.42,95.06],[-106.08,93.9],[-101.92,91.38],[-101.24,92.53],[-97.85,90.4],[-93.95,87.95],[-88.71,96.87],[-87.45,99.02],[-87.15,99.53],[-82.3,107.7],[-86.19,110.11],[-89.54,112.18],[-88.93,113.23],[-89.16,113.37],[-92.89,115.58],[-93.07,115.69],[-93.61,114.64],[-97.21,116.77],[-100.93,118.97],[-100.3,120.07],[-100.43,120.14],[-104.22,122.38],[-104.43,122.5],[-104.94,121.4],[-108.65,123.62]],holes:[[[-96.71,101.13],[-99.62,102.92],[-99.35,103.36],[-108.04,108.61],[-108.28,108.12],[-111.38,109.98],[-109.74,112.78],[-106.69,110.99],[-107,110.46],[-98.22,105.16],[-97.87,105.71],[-95,103.95]]],passage:null},{id:"6264501UF1366S_part2",floors:2,ring:[[-107.55,91.45],[-108.69,92.14],[-109.47,90.86],[-109.83,91.09],[-111.1,89.06],[-110.6,88.75],[-111.28,87.65],[-111.69,87.91],[-112.91,86],[-112.56,85.77],[-113.25,84.44],[-103.14,78.37],[-102.43,79.57],[-102.03,79.33],[-100.84,81.38],[-101.3,81.65],[-100.99,82.18],[-100.62,82.84],[-100.12,82.56],[-98.98,84.59],[-99.3,84.77],[-98.59,86.02],[-99.88,86.81]],holes:[],passage:null},{id:"6265201UF1366N_part1",floors:1,ring:[[-172.64,36.25],[-173.11,35.51],[-169.89,33.43],[-169.4,34.22],[-169,34.82],[-168.79,35.13],[-172.04,37.22]],holes:[],passage:null},{id:"6265201UF1366N_part2",floors:2,ring:[[-192.99,63.15],[-194.53,60.39],[-193.6,59.81],[-187.27,56.03],[-185.6,58.87],[-191.9,62.63]],holes:[],passage:"Calle Elena, Dalí end"},{id:"6265201UF1366N_part3",floors:2,ring:[[-194.53,60.39],[-197.18,56.09],[-196.83,55.92],[-199.13,52.23],[-195.25,49.93],[-195.38,49.75],[-191.69,47.49],[-191.55,47.41],[-191.15,48.15],[-187.81,46.15],[-188.23,45.4],[-187.94,45.24],[-184.13,43.08],[-187.07,38.36],[-183.22,36.04],[-179.41,33.73],[-177.6,36.7],[-176.51,38.49],[-176.45,38.58],[-172.64,36.25],[-172.04,37.22],[-168.79,35.13],[-169,34.82],[-169.4,34.22],[-169.17,34.08],[-165.46,31.77],[-161.63,29.31],[-159.26,33.27],[-156.58,37.52],[-156.53,37.61],[-157.33,38.12],[-163.54,41.78],[-164.47,42.33],[-165.14,41.21],[-168.39,43.17],[-167.68,44.37],[-171.68,46.73],[-173.32,43.94],[-180.93,48.45],[-179.25,51.31],[-183.18,53.63],[-183.81,52.55],[-187.15,54.55],[-186.53,55.6],[-187.27,56.03],[-193.6,59.81]],holes:[],passage:null},{id:"6265201UF1366N_part4",floors:2,ring:[[-187.93,71.05],[-190.1,67.33],[-190.39,67.52],[-192.99,63.15],[-191.9,62.63],[-185.6,58.87],[-184.94,58.22],[-184.36,59.2],[-181.02,57.26],[-181.61,56.23],[-166.13,47.06],[-165.6,47.98],[-162.3,46.08],[-162.9,45.02],[-161.97,44.48],[-155.58,40.95],[-154.75,40.43],[-152.13,44.6],[-152.47,44.73],[-150.01,48.72],[-153.82,50.96],[-154.09,51.12],[-154.24,50.96],[-157.84,53.13],[-158.36,52.25],[-161.82,54.33],[-161.15,55.18],[-161.31,55.28],[-165.14,57.54],[-165.23,57.59],[-165.4,57.33],[-169.02,59.62],[-172.79,62],[-176.63,64.42],[-176.7,64.46],[-177.18,63.79],[-180.64,65.86],[-180.04,66.68],[-180.26,66.81],[-184.01,69.08],[-184.31,68.73]],holes:[],passage:null},{id:"6265201UF1366N_part5",floors:2,ring:[[-154.75,40.43],[-155.58,40.95],[-161.97,44.48],[-163.54,41.78],[-157.33,38.12],[-156.53,37.61],[-155.79,37.17],[-154.06,40]],holes:[],passage:"Calle Elena covered walkway"},{id:"6265201UF1366N_part6",floors:1,ring:[[-198.92,43.75],[-200.45,41.13],[-192.72,36.51],[-190.4,40.51],[-194.37,42.94],[-198.06,45.2]],holes:[],passage:null},{id:"6265401UF1366N_part1",floors:2,ring:[[-149.83,1.57],[-145.45,8.78],[-148.26,10.52],[-152.6,3.41],[-152.42,3.3]],holes:[],passage:"Walk-through from Isabel de Oyarzábal"},{id:"6265401UF1366N_part2",floors:2,ring:[[-129.62,41.86],[-130.19,40.92],[-134.08,34.22],[-131.27,32.56],[-127.46,39.35],[-126.97,40.16],[-126.58,40.93],[-129.28,42.44]],holes:[],passage:"Walk-through from Cervantes"},{id:"6265401UF1366N_part3",floors:2,ring:[[-155.95,26.52],[-151.46,23.88],[-151.61,23.59],[-153.87,19.79],[-154.74,20.31],[-156.79,16.88],[-156.05,16.44],[-160.67,8.75],[-160.33,8.53],[-156.64,6.31],[-156.86,5.97],[-152.6,3.41],[-148.26,10.52],[-147.74,11.38],[-148.62,11.92],[-148.87,12.01],[-146.88,15.38],[-146.85,15.43],[-145.6,14.67],[-143.29,18.53],[-145.97,20.14],[-141.37,27.89],[-138.75,26.26],[-136.42,30.22],[-137.44,30.77],[-135.57,34.24],[-134.47,33.56],[-134.08,34.22],[-130.19,40.92],[-129.62,41.86],[-134.03,44.46],[-134.28,44.04],[-137.87,46.22],[-140.03,42.67],[-140.39,42.89],[-142.91,38.77],[-141.97,38.22],[-143.96,34.8],[-144.59,35.22],[-147.05,31.37],[-151.55,34.27]],holes:[],passage:null},{id:"6265401UF1366N_part4",floors:2,ring:[[-126.97,40.16],[-127.46,39.35],[-131.27,32.56],[-131.68,31.87],[-130.78,31.34],[-132.73,28],[-133.78,28.62],[-143.05,13.03],[-141.98,12.41],[-143.91,9.16],[-144.87,9.74],[-145.45,8.78],[-149.83,1.57],[-148.06,.58],[-145.41,-.9],[-145.25,-.59],[-141.35,-2.94],[-139.3,.39],[-139.11,.69],[-138.97,.93],[-139.14,1.03],[-137,4.56],[-136.78,4.91],[-137.43,5.32],[-135.52,8.38],[-134.92,8.01],[-134.59,8.58],[-132.52,12.12],[-132.49,12.16],[-132.68,12.27],[-130.4,16.05],[-128.19,19.72],[-128.06,19.92],[-127.88,19.82],[-125.73,23.56],[-125.6,23.78],[-126.22,24.18],[-124.17,27.53],[-123.4,27.04],[-123.34,27.14],[-121.19,30.83],[-121.03,31.1],[-121.24,31.21],[-119.1,34.92],[-122.76,37.05],[-122.57,37.42],[-122.51,37.58]],holes:[],passage:null},{id:"6265501UF1366N_part2",floors:2,ring:[[-132.97,-5.39],[-136.36,-11.13],[-132.7,-13.42],[-134.36,-16.34],[-131.54,-17.88],[-133.19,-20.59],[-140.3,-32.27],[-142.01,-35.19],[-144.84,-33.38],[-146.63,-36.27],[-148.32,-39.21],[-144.18,-41.67],[-142.29,-42.74],[-138.9,-37.11],[-137.37,-38.05],[-133.86,-32.24],[-133.92,-32.2],[-132.35,-29.27],[-132.73,-29.06],[-131.04,-26.14],[-130.5,-26.45],[-127.05,-20.56],[-128.34,-19.74],[-129.68,-18.96],[-126.38,-13.15],[-126.98,-12.78],[-125.37,-9.89]],holes:[],passage:null},{id:"6265601UF1366N_part1",floors:2,ring:[[-145.09,70],[-147.61,65.7],[-147.27,65.52],[-149.7,61.55],[-145.77,59.2],[-145.67,59.35],[-142.18,57.24],[-141.95,57.1],[-141.76,57.55],[-138.13,55.46],[-138.48,54.88],[-138.42,54.85],[-134.68,52.65],[-134.61,52.81],[-130.74,50.47],[-126.97,48.19],[-127.04,48.07],[-123.18,45.76],[-123.07,45.7],[-122.65,46.47],[-122.54,46.4],[-119.28,44.44],[-119.83,43.5],[-119.62,43.38],[-115.88,41.28],[-115.74,41.2],[-115.62,41.36],[-114.83,40.86],[-115.15,40.37],[-113.29,39.26],[-113.1,39.76],[-111.98,39.14],[-109.84,42.91],[-109.49,42.67],[-106.94,47.03],[-107.8,47.54],[-106.22,50.3],[-105.31,49.72],[-102.73,54.14],[-103.01,54.29],[-100.85,57.98],[-101.83,58.54],[-101.51,59.12],[-103.46,60.19],[-103.79,59.65],[-104.53,60.1],[-104.34,60.4],[-104.47,60.47],[-108.29,62.7],[-108.35,62.74],[-108.74,61.91],[-112.26,63.95],[-111.74,64.76],[-112,64.92],[-115.74,67.12],[-113.21,71.25],[-112.95,71.66],[-113.42,71.94],[-113.18,72.36],[-115.25,73.56],[-115.48,73.18],[-118.11,74.79],[-117.91,75.14],[-119.97,76.32],[-120.14,76.02],[-120.6,76.29],[-123.35,71.79],[-127.16,74.08],[-130.65,76.13],[-134.32,78.26],[-134.17,78.5],[-138.19,80.85],[-140.57,76.91],[-140.88,77.08],[-143.41,72.68],[-142.5,72.17],[-144.11,69.4]],holes:[[[-122.73,63.91],[-121.33,63.04],[-121.51,62.74],[-119.68,61.56],[-119.44,61.94],[-118.99,61.66],[-120.65,58.91],[-116.79,56.54],[-116.23,57.47],[-112.75,55.36],[-113.28,54.48],[-112.55,54.04],[-114.16,51.32],[-114.9,51.77],[-115.5,50.77],[-118.86,52.83],[-118.22,53.87],[-133.69,63.23],[-134.43,62.02],[-138,64.32],[-137.43,65.21],[-138.15,65.67],[-136.37,68.51],[-135.63,68.04],[-135.03,68.99],[-131.55,66.81],[-132.1,65.91],[-128.25,63.47],[-126.51,66.24],[-125.95,65.89],[-126.17,65.53],[-124.36,64.38],[-124.13,64.76]]],passage:null},{id:"6265801UF1366N_part1",floors:0,ring:[[-155.42,75.07],[-155.85,75.36],[-157.9,72],[-157.34,71.66],[-156.57,71.21],[-154.62,74.59]],holes:[],passage:null},{id:"6265801UF1366N_part2",floors:1,ring:[[-174.44,86.39],[-175.2,86.86],[-177.27,83.4],[-176.6,83],[-175.59,82.38],[-173.56,85.85]],holes:[],passage:null},{id:"6265801UF1366N_part3",floors:1,ring:[[-162.99,105.49],[-163.85,106.02],[-165.93,102.49],[-165.15,102.08],[-164.33,101.64],[-162.32,105.07]],holes:[],passage:null},{id:"6265801UF1366N_part4",floors:1,ring:[[-170.31,68.49],[-169.68,69.4],[-172.48,71.07],[-172.97,70.18]],holes:[],passage:null},{id:"6265801UF1366N_part5",floors:2,ring:[[-158.63,113.26],[-160.91,109.26],[-160.7,109.13],[-160.74,109.06],[-162.8,105.8],[-162.99,105.49],[-162.32,105.07],[-164.33,101.64],[-165.15,102.08],[-165.28,101.86],[-165.96,100.7],[-167.38,98.31],[-169.75,94.32],[-172,90.51],[-174.35,86.56],[-174.44,86.39],[-173.56,85.85],[-175.59,82.38],[-176.6,83],[-176.7,82.83],[-178.83,79.26],[-178.91,79.11],[-178.53,78.95],[-180.81,75.29],[-177.11,73.1],[-177.34,72.8],[-172.97,70.18],[-172.48,71.07],[-169.68,69.4],[-170.31,68.49],[-165.96,65.93],[-165.77,66.31],[-162.15,64.15],[-159.99,67.85],[-159.69,67.67],[-157.54,71.32],[-157.34,71.66],[-157.9,72],[-155.85,75.36],[-155.42,75.07],[-155.22,75.41],[-153.1,79.02],[-148.99,76.56],[-148.47,76.23],[-146.2,80.04],[-143.9,83.92],[-148.43,86.72],[-146.12,90.6],[-146.7,90.97],[-144.69,94.37],[-144.14,94],[-141.9,97.81],[-141.74,97.69],[-140.28,100.15],[-139.37,101.67],[-143.4,104.02],[-143.21,104.28],[-147.49,106.94],[-150.18,108.52],[-154.55,111.13],[-154.68,110.9]],holes:[[[-153.46,100.43],[-151.86,99.56],[-152.25,98.85],[-151.31,98.32],[-153.25,94.86],[-154.4,95.52],[-156.7,91.48],[-154.02,89.94],[-158.51,82.11],[-161.21,83.81],[-163.61,79.97],[-162.45,79.24],[-164.56,75.84],[-165.51,76.43],[-166.08,75.51],[-168.87,77.26],[-168.4,78.01],[-169.32,78.57],[-167.18,82.08],[-166.24,81.51],[-156.96,97.01],[-157.94,97.59],[-156.27,100.49],[-155.9,101.12],[-154.97,100.58],[-154.67,101.1]]],passage:null},{id:"6266601UF1366N_part2",floors:2,ring:[[-189.36,-3.46],[-191.51,-6.98],[-191.16,-7.2],[-190.91,-7.34],[-190.93,-7.38],[-193.38,-11.25],[-189.39,-13.6],[-185.85,-15.68],[-185.54,-15.87],[-184.95,-14.86],[-181.6,-16.83],[-182.25,-17.86],[-178.25,-20.26],[-178.05,-19.91],[-170.43,-24.51],[-170.61,-24.84],[-166.94,-27.03],[-166.66,-27.2],[-166.22,-26.48],[-162.72,-28.49],[-163.3,-29.51],[-159.52,-31.76],[-159.28,-31.91],[-158.98,-31.49],[-155.61,-33.56],[-153.42,-29.85],[-152.94,-30.13],[-150.42,-25.89],[-151.47,-25.27],[-157.64,-21.46],[-158.58,-20.91],[-159.15,-21.88],[-162.28,-19.98],[-161.56,-18.84],[-177.15,-9.48],[-177.9,-10.68],[-181.14,-8.66],[-180.54,-7.69],[-181.42,-7.15],[-188.81,-2.56]],holes:[],passage:null},{id:"6266601UF1366N_part3",floors:2,ring:[[-186.66,.96],[-188.11,1.67],[-188.37,1.36],[-190.72,-2.57],[-189.36,-3.46],[-188.81,-2.56],[-181.42,-7.15],[-179.65,-4.28],[-187.03,.33]],holes:[],passage:"North row alley"},{id:"6266601UF1366N_part4",floors:2,ring:[[-186.66,.96],[-187.03,.33],[-179.65,-4.28],[-178.91,-4.72],[-178.31,-3.69],[-177.26,-4.32],[-174.93,-5.74],[-175.7,-6.94],[-171.78,-9.41],[-170.03,-6.58],[-162.59,-11.25],[-164.24,-13.89],[-160.17,-16.47],[-159.46,-15.32],[-156.19,-17.25],[-156.69,-18.12],[-155.95,-18.55],[-149.78,-22.53],[-148.82,-23.06],[-146.22,-18.65],[-146.49,-18.5],[-144.41,-14.89],[-144.33,-14.77],[-147.95,-12.66],[-147.77,-12.34],[-151.9,-10.02],[-152.26,-10.71],[-155.54,-8.87],[-155.04,-8.02],[-155.13,-7.97],[-155.35,-7.84],[-159.14,-5.68],[-156.41,-1.14],[-164.15,3.54],[-166.83,-.9],[-170.69,1.45],[-171.27,.53],[-174.66,2.51],[-174.06,3.53],[-181.78,8.14],[-184.11,4.2],[-184.52,4.45],[-185.96,2.1]],holes:[],passage:null},{id:"6266801UF1366N_part1",floors:2,ring:[[-109.77,18.16],[-115.65,21.81],[-118.45,17.28],[-118.05,17.03],[-118.8,15.74],[-116.24,14.23],[-119.57,8.82],[-122.15,10.28],[-122.83,9.1],[-123.1,9.26],[-125.79,4.63],[-120.04,1.16],[-118.33,3.98],[-115.31,2.25],[-113.74,4.95],[-112,7.91],[-110.35,10.73],[-108.59,13.73],[-111.42,15.42]],holes:[],passage:null},{id:"6266801UF1366N_part4",floors:1,ring:[[-120.04,1.16],[-120.71,-0],[-123.41,-4.64],[-118.61,-7.46],[-117.52,-5.54],[-118.26,-5.1],[-117.68,-4.09],[-118.72,-3.52],[-117.11,-.6],[-118.01,-.06]],holes:[],passage:null},{id:"6266801UF1366N_part8",floors:2,ring:[[-117.11,-.6],[-118.72,-3.52],[-117.68,-4.09],[-118.26,-5.1],[-117.52,-5.54],[-116.34,-6.26],[-115.81,-5.35],[-110.35,-8.61],[-110.9,-9.53],[-109.77,-10.21],[-108.86,-10.75],[-108.39,-9.82],[-107.19,-10.44],[-106.11,-8.53],[-105.56,-7.56],[-103.94,-4.71],[-106.78,-2.97],[-109.64,-1.21],[-111.3,-.2],[-112.44,.49],[-115.31,2.25],[-116.79,-.09]],holes:[],passage:null},{id:"6365201UF1366N_part11",floors:1,ring:[[-100.88,27.36],[-99.21,30.13],[-100.14,30.71],[-104.94,33.69],[-103.23,36.46],[-106.83,38.77],[-110.34,32.99]],holes:[],passage:null}],Zl=[[-173.33,21.27],[-173.21,21.49],[-173.1,21.69],[-172.99,21.88],[-172.89,22.06],[-172.8,22.23],[-172.74,22.41],[-172.71,22.58],[-172.7,22.75],[-172.74,22.93],[-172.79,23.13],[-172.86,23.35],[-172.96,23.6],[-173.08,23.87],[-173.25,24.13],[-173.48,24.36],[-173.76,24.58],[-174.09,24.79],[-174.4,24.95],[-174.68,25.07],[-174.94,25.15],[-175.17,25.19],[-175.42,25.19],[-175.67,25.14],[-175.94,25.04],[-176.21,24.91],[-176.45,24.77],[-176.65,24.62],[-176.81,24.48],[-176.93,24.33],[-177.02,24.17],[-177.09,23.99],[-177.14,23.81],[-177.15,23.6],[-177.17,23.41],[-177.18,23.21],[-177.19,23.02],[-177.19,22.83],[-177.2,22.69],[-177.2,22.6],[-177.2,22.55],[-177.29,22.55],[-177.46,22.54],[-177.72,22.53],[-178.07,22.52],[-178.34,22.51],[-178.51,22.5],[-178.6,22.5],[-178.61,22.64],[-178.62,22.92],[-178.65,23.33],[-178.68,23.89],[-178.79,24.33],[-178.97,24.66],[-179.23,24.88],[-179.57,24.98],[-179.91,25.03],[-180.27,25.03],[-180.64,24.98],[-181.01,24.87],[-181.35,24.73],[-181.64,24.54],[-181.88,24.32],[-182.08,24.07],[-182.24,23.81],[-182.36,23.55],[-182.44,23.29],[-182.48,23.04],[-182.5,22.78],[-182.49,22.51],[-182.46,22.24],[-182.4,21.98],[-182.29,21.68],[-182.11,21.37],[-181.88,21.03],[-181.58,20.66],[-181.31,20.34],[-181.07,20.07],[-180.85,19.83],[-180.67,19.64],[-180.51,19.47],[-180.4,19.31],[-180.33,19.18],[-180.29,19.06],[-180.27,18.94],[-180.27,18.8],[-180.27,18.65],[-180.3,18.48],[-180.31,18.35],[-180.33,18.24],[-180.34,18.15],[-180.34,18.09],[-180.25,18],[-180.07,17.89],[-179.8,17.74],[-179.44,17.57],[-179.14,17.47],[-178.9,17.43],[-178.74,17.47],[-178.63,17.58],[-178.52,17.67],[-178.41,17.73],[-178.28,17.78],[-178.15,17.8],[-178.03,17.81],[-177.92,17.81],[-177.81,17.78],[-177.72,17.75],[-177.65,17.69],[-177.6,17.62],[-177.56,17.54],[-177.53,17.44],[-177.49,17.31],[-177.42,17.15],[-177.33,16.96],[-177.22,16.75],[-177.11,16.55],[-176.99,16.37],[-176.88,16.22],[-176.77,16.08],[-176.64,15.95],[-176.5,15.82],[-176.34,15.7],[-176.16,15.57],[-175.98,15.46],[-175.79,15.37],[-175.6,15.28],[-175.39,15.21],[-175.18,15.16],[-174.97,15.14],[-174.74,15.14],[-174.51,15.18],[-174.29,15.22],[-174.08,15.27],[-173.88,15.33],[-173.69,15.41],[-173.52,15.48],[-173.38,15.56],[-173.25,15.64],[-173.14,15.71],[-173.03,15.78],[-172.9,15.83],[-172.77,15.88],[-172.63,15.9],[-172.52,15.95],[-172.43,16],[-172.38,16.06],[-172.34,16.14],[-172.32,16.21],[-172.31,16.29],[-172.3,16.36],[-172.31,16.44],[-172.31,16.49],[-172.31,16.53],[-172.31,16.55],[-172.34,16.58],[-172.39,16.63],[-172.48,16.72],[-172.59,16.83],[-172.68,16.92],[-172.73,16.97],[-172.76,17],[-172.87,17.2],[-173.09,17.59],[-173.43,18.17],[-173.87,18.96],[-174.21,19.54],[-174.43,19.93],[-174.54,20.13],[-174.53,20.14],[-174.52,20.17],[-174.5,20.2],[-174.46,20.25],[-174.4,20.3],[-174.31,20.35],[-174.19,20.4],[-174.03,20.45],[-173.9,20.51],[-173.78,20.59],[-173.69,20.68],[-173.62,20.79],[-173.53,20.92],[-173.44,21.08]],Kl=[[-176.54,13.03],[-176.36,12.97],[-176.17,12.92],[-175.98,12.88],[-175.79,12.84],[-175.6,12.82],[-175.4,12.8],[-175.21,12.79],[-175.01,12.79],[-174.81,12.8],[-174.61,12.81],[-174.42,12.83],[-174.22,12.86],[-174.03,12.9],[-173.83,12.95],[-173.64,13],[-173.45,13.05],[-173.26,13.12],[-173.07,13.18],[-172.88,13.26],[-172.69,13.33],[-172.5,13.41],[-172.31,13.5],[-172.13,13.58],[-171.94,13.68],[-171.76,13.78],[-171.58,13.88],[-171.41,13.99],[-171.24,14.11],[-171.07,14.24],[-170.92,14.38],[-170.77,14.53],[-170.63,14.69],[-170.51,14.85],[-170.39,15.03],[-170.29,15.21],[-170.2,15.4],[-170.12,15.6],[-170.06,15.8],[-170.01,16],[-169.98,16.21],[-169.95,16.43],[-169.94,16.64],[-169.95,16.86],[-169.97,17.08],[-170,17.3],[-170.05,17.51],[-170.1,17.73],[-170.16,17.93],[-170.23,18.14],[-170.29,18.33],[-170.36,18.52],[-170.41,18.7],[-170.46,18.88],[-170.5,19.05],[-170.52,19.21],[-170.55,19.38],[-170.56,19.54],[-170.56,19.69],[-170.56,19.85],[-170.55,20.01],[-170.53,20.16],[-170.51,20.32],[-170.49,20.48],[-170.46,20.65],[-170.43,20.81],[-170.4,20.98],[-170.38,21.15],[-170.35,21.32],[-170.33,21.5],[-170.32,21.67],[-170.31,21.85],[-170.31,22.03],[-170.31,22.21],[-170.33,22.39],[-170.35,22.57],[-170.38,22.75],[-170.41,22.93],[-170.46,23.11],[-170.51,23.28],[-170.57,23.45],[-170.64,23.63],[-170.71,23.79],[-170.79,23.96],[-170.88,24.12],[-170.97,24.28],[-171.07,24.44],[-171.18,24.59],[-171.29,24.73],[-171.41,24.88],[-171.53,25.02],[-171.66,25.15],[-171.8,25.28],[-171.94,25.4],[-172.08,25.52],[-172.23,25.63],[-172.38,25.73],[-172.54,25.83],[-172.7,25.92],[-172.86,26.01],[-173.03,26.09],[-173.2,26.17],[-173.37,26.24],[-173.54,26.3],[-173.71,26.36],[-173.89,26.41],[-174.07,26.45],[-174.25,26.49],[-174.43,26.51],[-174.61,26.53],[-174.79,26.54],[-174.97,26.54],[-175.16,26.53],[-175.34,26.51],[-175.52,26.49],[-175.69,26.45],[-175.87,26.41],[-176.04,26.36],[-176.21,26.31],[-176.38,26.26],[-176.54,26.2],[-176.7,26.15],[-176.86,26.1],[-177.02,26.05],[-177.17,26.01],[-177.33,25.98],[-177.48,25.95],[-177.64,25.94],[-177.8,25.93],[-177.96,25.93],[-178.13,25.94],[-178.31,25.96],[-178.49,25.99],[-178.67,26.02],[-178.87,26.06],[-179.07,26.1],[-179.27,26.14],[-179.48,26.17],[-179.7,26.2],[-179.91,26.21],[-180.13,26.22],[-180.35,26.21],[-180.56,26.19],[-180.77,26.16],[-180.98,26.12],[-181.19,26.07],[-181.4,26],[-181.59,25.92],[-181.79,25.83],[-181.98,25.73],[-182.16,25.62],[-182.33,25.5],[-182.5,25.37],[-182.65,25.23],[-182.8,25.08],[-182.94,24.92],[-183.07,24.75],[-183.19,24.58],[-183.3,24.39],[-183.4,24.21],[-183.49,24.02],[-183.56,23.82],[-183.63,23.62],[-183.68,23.41],[-183.73,23.21],[-183.76,23],[-183.78,22.78],[-183.79,22.57],[-183.78,22.36],[-183.77,22.15],[-183.74,21.94],[-183.71,21.73],[-183.66,21.52],[-183.6,21.31],[-183.53,21.11],[-183.46,20.92],[-183.38,20.73],[-183.29,20.54],[-183.21,20.36],[-183.12,20.18],[-183.03,20.01],[-182.94,19.84],[-182.86,19.68],[-182.78,19.52],[-182.7,19.36],[-182.63,19.2],[-182.57,19.05],[-182.51,18.9],[-182.45,18.75],[-182.4,18.6],[-182.35,18.45],[-182.31,18.3],[-182.27,18.15],[-182.22,17.99],[-182.18,17.84],[-182.14,17.69],[-182.09,17.54],[-182.04,17.39],[-181.98,17.24],[-181.92,17.09],[-181.85,16.94],[-181.78,16.8],[-181.7,16.66],[-181.61,16.53],[-181.51,16.4],[-181.41,16.27],[-181.3,16.15],[-181.19,16.03],[-181.08,15.92],[-180.96,15.82],[-180.83,15.71],[-180.71,15.62],[-180.58,15.52],[-180.45,15.43],[-180.32,15.34],[-180.19,15.26],[-180.05,15.17],[-179.92,15.09],[-179.79,15.01],[-179.65,14.93],[-179.52,14.85],[-179.39,14.76],[-179.26,14.68],[-179.13,14.59],[-178.99,14.5],[-178.86,14.41],[-178.73,14.32],[-178.59,14.22],[-178.46,14.12],[-178.32,14.02],[-178.17,13.92],[-178.03,13.82],[-177.88,13.71],[-177.73,13.61],[-177.57,13.52],[-177.41,13.42],[-177.24,13.33],[-177.07,13.25],[-176.9,13.17],[-176.72,13.1]],Jl=[[-126.24,92.48],[-126.1,92.6],[-125.98,92.71],[-125.89,92.8],[-125.83,92.88],[-125.78,92.93],[-125.74,92.99],[-125.7,93.05],[-125.66,93.11],[-125.62,93.16],[-125.58,93.22],[-125.55,93.28],[-125.52,93.35],[-125.5,93.41],[-125.47,93.48],[-125.45,93.55],[-125.43,93.62],[-125.4,93.69],[-125.38,93.75],[-125.37,93.82],[-125.35,93.89],[-125.34,93.97],[-125.34,94.03],[-125.33,94.1],[-125.33,94.17],[-125.33,94.24],[-125.33,94.32],[-125.34,94.39],[-125.34,94.46],[-125.35,94.53],[-125.36,94.6],[-125.38,94.67],[-125.39,94.74],[-125.42,94.81],[-125.44,94.88],[-125.46,94.94],[-125.49,95.01],[-125.51,95.07],[-125.54,95.14],[-125.57,95.2],[-125.61,95.26],[-125.64,95.32],[-125.68,95.38],[-125.72,95.44],[-125.76,95.49],[-125.81,95.55],[-125.86,95.6],[-125.91,95.66],[-125.97,95.72],[-126.04,95.78],[-126.11,95.84],[-126.18,95.89],[-126.25,95.94],[-126.31,95.98],[-126.39,96.02],[-126.46,96.06],[-126.54,96.1],[-126.62,96.14],[-126.7,96.17],[-126.78,96.2],[-126.87,96.23],[-126.95,96.25],[-127.04,96.27],[-127.12,96.29],[-127.2,96.3],[-127.29,96.31],[-127.37,96.31],[-127.45,96.31],[-127.54,96.31],[-127.63,96.31],[-127.72,96.3],[-127.8,96.29],[-127.89,96.28],[-127.98,96.26],[-128.06,96.24],[-128.15,96.22],[-128.23,96.19],[-128.31,96.17],[-128.39,96.13],[-128.47,96.09],[-128.54,96.05],[-128.62,96.01],[-128.69,95.96],[-128.76,95.91],[-128.83,95.86],[-128.9,95.81],[-128.96,95.75],[-129.03,95.69],[-129.09,95.63],[-129.14,95.57],[-129.21,95.47],[-129.28,95.35],[-129.36,95.21],[-129.45,95.03],[-129.52,94.85],[-129.57,94.66],[-129.61,94.45],[-129.64,94.25],[-129.65,94.07],[-129.67,93.93],[-129.68,93.83],[-129.68,93.76],[-129.79,93.69],[-130.01,93.61],[-130.32,93.53],[-130.75,93.43],[-131.07,93.37],[-131.31,93.33],[-131.45,93.31],[-131.49,93.31],[-131.54,93.32],[-131.58,93.33],[-131.62,93.34],[-131.67,93.34],[-131.71,93.35],[-131.75,93.37],[-131.79,93.38],[-131.84,93.39],[-131.88,93.4],[-131.92,93.41],[-131.96,93.42],[-132,93.43],[-132.04,93.45],[-132.08,93.46],[-132.12,93.48],[-132.16,93.5],[-132.2,93.52],[-132.24,93.54],[-132.28,93.56],[-132.32,93.57],[-132.36,93.59],[-132.4,93.61],[-132.43,93.64],[-132.47,93.66],[-132.5,93.69],[-132.54,93.71],[-132.57,93.74],[-132.61,93.77],[-132.64,93.8],[-132.68,93.82],[-132.71,93.85],[-132.74,93.88],[-132.77,93.91],[-132.8,93.94],[-132.83,93.97],[-132.87,94],[-132.89,94.03],[-132.92,94.06],[-132.95,94.09],[-132.97,94.13],[-133,94.17],[-133.04,94.21],[-133.09,94.25],[-133.14,94.29],[-133.21,94.31],[-133.29,94.31],[-133.38,94.29],[-133.5,94.24],[-133.59,94.19],[-133.68,94.13],[-133.75,94.08],[-133.82,94.01],[-133.88,93.95],[-133.93,93.89],[-133.99,93.82],[-134.03,93.75],[-134.08,93.68],[-134.13,93.61],[-134.18,93.53],[-134.22,93.46],[-134.26,93.38],[-134.31,93.3],[-134.34,93.22],[-134.38,93.14],[-134.41,93.06],[-134.44,92.98],[-134.46,92.89],[-134.48,92.81],[-134.5,92.72],[-134.52,92.64],[-134.53,92.55],[-134.55,92.47],[-134.56,92.38],[-134.57,92.3],[-134.57,92.21],[-134.58,92.12],[-134.58,92.03],[-134.57,91.95],[-134.57,91.86],[-134.56,91.78],[-134.55,91.69],[-134.54,91.61],[-134.52,91.52],[-134.5,91.44],[-134.48,91.35],[-134.45,91.27],[-134.43,91.18],[-134.4,91.1],[-134.37,91.01],[-134.34,90.93],[-134.3,90.85],[-134.27,90.78],[-134.23,90.7],[-134.19,90.63],[-134.14,90.56],[-134.1,90.5],[-134.05,90.43],[-134,90.37],[-133.96,90.31],[-133.91,90.24],[-133.85,90.18],[-133.8,90.12],[-133.74,90.07],[-133.69,90.01],[-133.63,89.96],[-133.57,89.91],[-133.51,89.86],[-133.44,89.82],[-133.38,89.77],[-133.31,89.73],[-133.24,89.69],[-133.17,89.64],[-133.1,89.6],[-133.03,89.57],[-132.96,89.53],[-132.88,89.5],[-132.81,89.48],[-132.73,89.45],[-132.66,89.42],[-132.59,89.4],[-132.51,89.37],[-132.44,89.35],[-132.36,89.33],[-132.29,89.32],[-132.21,89.3],[-132.13,89.29],[-132.05,89.28],[-131.97,89.28],[-131.89,89.27],[-131.81,89.27],[-131.73,89.27],[-131.65,89.28],[-131.57,89.28],[-131.49,89.29],[-131.41,89.3],[-131.33,89.31],[-131.22,89.31],[-131.09,89.3],[-130.92,89.28],[-130.73,89.25],[-130.56,89.21],[-130.42,89.16],[-130.31,89.09],[-130.22,89],[-130.14,88.91],[-130.08,88.8],[-130.03,88.69],[-129.99,88.55],[-129.95,88.41],[-129.9,88.24],[-129.85,88.06],[-129.78,87.87],[-129.71,87.7],[-129.63,87.56],[-129.54,87.45],[-129.45,87.38],[-129.35,87.32],[-129.25,87.29],[-129.15,87.28],[-129.04,87.28],[-128.92,87.31],[-128.77,87.34],[-128.6,87.39],[-128.4,87.45],[-128.19,87.49],[-127.98,87.52],[-127.74,87.52],[-127.5,87.51],[-127.16,87.49],[-126.75,87.46],[-126.24,87.43],[-125.64,87.38],[-125.17,87.35],[-124.83,87.34],[-124.62,87.33],[-124.53,87.34],[-124.44,87.35],[-124.36,87.36],[-124.27,87.38],[-124.18,87.4],[-124.09,87.42],[-124.01,87.45],[-123.92,87.48],[-123.84,87.52],[-123.75,87.56],[-123.67,87.6],[-123.59,87.64],[-123.52,87.69],[-123.44,87.74],[-123.37,87.79],[-123.3,87.85],[-123.23,87.9],[-123.17,87.96],[-123.1,88.03],[-123.04,88.09],[-122.98,88.16],[-122.92,88.23],[-122.87,88.3],[-122.81,88.38],[-122.76,88.45],[-122.72,88.53],[-122.68,88.61],[-122.64,88.69],[-122.61,88.78],[-122.58,88.86],[-122.55,88.95],[-122.52,89.04],[-122.5,89.13],[-122.48,89.22],[-122.46,89.31],[-122.45,89.4],[-122.44,89.49],[-122.44,89.57],[-122.43,89.66],[-122.43,89.75],[-122.44,89.84],[-122.46,89.96],[-122.51,90.1],[-122.59,90.28],[-122.69,90.49],[-122.79,90.67],[-122.91,90.84],[-123.02,90.98],[-123.14,91.1],[-123.24,91.2],[-123.32,91.27],[-123.38,91.32],[-123.42,91.34],[-123.46,91.37],[-123.5,91.39],[-123.54,91.41],[-123.59,91.44],[-123.63,91.46],[-123.67,91.48],[-123.71,91.5],[-123.76,91.51],[-123.8,91.53],[-123.84,91.55],[-123.89,91.56],[-123.93,91.58],[-123.98,91.59],[-124.02,91.6],[-124.07,91.61],[-124.12,91.62],[-124.17,91.63],[-124.21,91.64],[-124.26,91.64],[-124.31,91.65],[-124.36,91.65],[-124.4,91.65],[-124.45,91.65],[-124.49,91.66],[-124.54,91.66],[-124.58,91.66],[-124.63,91.66],[-124.68,91.65],[-124.73,91.65],[-124.77,91.65],[-124.82,91.64],[-124.87,91.64],[-124.92,91.63],[-124.96,91.62],[-125.01,91.61],[-125.05,91.6],[-125.1,91.59],[-125.14,91.57],[-125.18,91.55],[-125.23,91.54],[-125.29,91.51],[-125.37,91.46],[-125.47,91.41],[-125.58,91.34],[-125.72,91.36],[-125.86,91.45],[-126.02,91.63],[-126.19,91.9],[-126.29,92.12],[-126.3,92.32]],_c=[[-128.57,85.48],[-128.4,85.47],[-128.23,85.47],[-128.06,85.47],[-127.89,85.47],[-127.72,85.47],[-127.55,85.47],[-127.37,85.47],[-127.19,85.46],[-127.01,85.46],[-126.83,85.45],[-126.64,85.44],[-126.45,85.43],[-126.26,85.42],[-126.06,85.41],[-125.86,85.39],[-125.65,85.38],[-125.44,85.38],[-125.22,85.38],[-125,85.38],[-124.78,85.39],[-124.56,85.41],[-124.34,85.44],[-124.12,85.48],[-123.9,85.52],[-123.69,85.58],[-123.47,85.66],[-123.27,85.74],[-123.06,85.83],[-122.86,85.94],[-122.67,86.05],[-122.49,86.18],[-122.31,86.31],[-122.14,86.46],[-121.97,86.61],[-121.82,86.77],[-121.67,86.94],[-121.54,87.12],[-121.41,87.3],[-121.3,87.49],[-121.19,87.69],[-121.09,87.89],[-121.01,88.1],[-120.94,88.31],[-120.88,88.53],[-120.83,88.75],[-120.8,88.97],[-120.78,89.19],[-120.77,89.42],[-120.78,89.64],[-120.8,89.87],[-120.83,90.1],[-120.88,90.32],[-120.95,90.54],[-121.03,90.76],[-121.12,90.97],[-121.22,91.18],[-121.33,91.38],[-121.46,91.58],[-121.59,91.77],[-121.73,91.95],[-121.87,92.13],[-122.02,92.3],[-122.17,92.46],[-122.31,92.61],[-122.45,92.76],[-122.59,92.9],[-122.71,93.04],[-122.82,93.17],[-122.92,93.31],[-123.01,93.44],[-123.1,93.57],[-123.17,93.71],[-123.24,93.84],[-123.29,93.98],[-123.35,94.12],[-123.4,94.26],[-123.44,94.4],[-123.49,94.54],[-123.53,94.69],[-123.57,94.84],[-123.62,94.99],[-123.67,95.14],[-123.72,95.29],[-123.78,95.44],[-123.84,95.58],[-123.91,95.73],[-123.98,95.87],[-124.06,96.01],[-124.15,96.15],[-124.24,96.28],[-124.34,96.41],[-124.45,96.54],[-124.56,96.66],[-124.67,96.77],[-124.79,96.88],[-124.92,96.99],[-125.04,97.09],[-125.18,97.18],[-125.31,97.27],[-125.45,97.35],[-125.6,97.43],[-125.75,97.5],[-125.89,97.57],[-126.05,97.62],[-126.2,97.68],[-126.36,97.72],[-126.52,97.76],[-126.67,97.79],[-126.83,97.82],[-127,97.84],[-127.16,97.85],[-127.32,97.85],[-127.48,97.85],[-127.64,97.84],[-127.8,97.82],[-127.96,97.8],[-128.11,97.77],[-128.27,97.73],[-128.42,97.69],[-128.57,97.63],[-128.72,97.58],[-128.86,97.51],[-129,97.45],[-129.14,97.37],[-129.27,97.29],[-129.4,97.2],[-129.53,97.11],[-129.65,97.02],[-129.76,96.92],[-129.87,96.82],[-129.98,96.71],[-130.08,96.6],[-130.18,96.5],[-130.28,96.39],[-130.37,96.29],[-130.46,96.18],[-130.54,96.09],[-130.63,95.99],[-130.72,95.9],[-130.8,95.82],[-130.89,95.74],[-130.98,95.67],[-131.08,95.6],[-131.18,95.54],[-131.28,95.48],[-131.39,95.44],[-131.51,95.4],[-131.65,95.37],[-131.79,95.35],[-131.96,95.34],[-132.14,95.34],[-132.35,95.36],[-132.58,95.38],[-132.83,95.4],[-133.07,95.41],[-133.31,95.4],[-133.54,95.37],[-133.76,95.32],[-133.96,95.25],[-134.15,95.17],[-134.33,95.08],[-134.5,94.97],[-134.66,94.85],[-134.81,94.73],[-134.95,94.59],[-135.08,94.45],[-135.2,94.3],[-135.31,94.14],[-135.42,93.98],[-135.52,93.81],[-135.61,93.64],[-135.69,93.47],[-135.76,93.28],[-135.82,93.1],[-135.88,92.91],[-135.92,92.73],[-135.96,92.53],[-135.99,92.34],[-136,92.15],[-136.01,91.95],[-136.01,91.76],[-136,91.56],[-135.98,91.37],[-135.96,91.18],[-135.92,90.99],[-135.87,90.8],[-135.82,90.61],[-135.76,90.43],[-135.68,90.25],[-135.61,90.07],[-135.52,89.89],[-135.43,89.73],[-135.32,89.56],[-135.22,89.4],[-135.1,89.25],[-134.98,89.1],[-134.85,88.96],[-134.71,88.82],[-134.57,88.69],[-134.43,88.57],[-134.28,88.45],[-134.13,88.35],[-133.97,88.24],[-133.81,88.15],[-133.65,88.06],[-133.48,87.97],[-133.32,87.9],[-133.16,87.82],[-133,87.75],[-132.84,87.68],[-132.69,87.62],[-132.54,87.55],[-132.39,87.48],[-132.25,87.41],[-132.11,87.34],[-131.98,87.26],[-131.85,87.18],[-131.73,87.09],[-131.61,87],[-131.49,86.9],[-131.37,86.8],[-131.25,86.7],[-131.13,86.59],[-131.01,86.48],[-130.88,86.37],[-130.76,86.26],[-130.62,86.16],[-130.49,86.06],[-130.35,85.96],[-130.2,85.88],[-130.05,85.8],[-129.9,85.73],[-129.74,85.67],[-129.58,85.62],[-129.41,85.57],[-129.25,85.54],[-129.08,85.51],[-128.91,85.5],[-128.74,85.48]],Ql=Zl;function lr(e){const[o,t,n,s]=Ec(e);return(a,c,i=0)=>{if(a<o-i||a>n+i||c<t-i||c>s+i)return!1;if(Ce(a,c,e))return!0;if(i>0){for(let f=0,d=e.length-1;f<e.length;d=f++)if(Ic(a,c,...e[d],...e[f])<i)return!0}return!1}}function si(e){const o=e.water,t=Js.area(o.map(([s,a])=>new _e(s,a)));if(!Number.isFinite(t)||!t||o.some(([s,a],c)=>{const[i,f]=o[(c+1)%o.length],[d,u]=o[(c+2)%o.length];return i===s&&f===a||d===s&&u===a}))throw Error("Invalid water outline: "+e.id);const n=t<0?[...o].reverse():o;return{...e,water:n,wet:lr(n),apron:lr(e.deck)}}const Pa=si({id:"north",centre:[-176.66,20.09],water:Ql,deck:Kl,depths:[1.78,.9],ladders:[[[-178.11,23.3],[-177.61,23.28],[-177.88,22.37]],[[-172.45,17.46],[-172,17.43],[-172.72,16.35]]],steps:{start:[-179.26,17.59],forward:[.44,.898]},rings:[[-181.36,16],[-170.94,16.86],[-178.35,24.68]]}),Aa=si({id:"middle",centre:[-128.57,91.95],water:Jl,deck:_c,depths:[1.78,.9],ladders:[[[-134.86,92.71],[-134.94,92.21],[-134.17,92.55]]],steps:{start:[-125.17,87.38],forward:[.25,.968],bend:[-124.56,89.45]},showers:[[-121.7,90.21],[-121.7,90.59]],drains:[[-136.5,93]],covers:[[-135.1,93.7]],rings:[[-121.37,89.15],[-135.77,95.35]]}),t5=Pa.wet,e5=Aa.wet;function fc(e,o){return Pa.apron(e,o)||Aa.apron(e,o)}function ai(e){function o(n,s){e.beginPath();for(const[a,c]of n)e.lineTo(a,c);e.closePath(),e.fillStyle=s,e.fill()}function t(n,s){e.strokeStyle=s,e.lineWidth=n,e.stroke()}return{draw:o,edge:t}}function o5(e,{deck:o,water:t}){e.save();const{draw:n,edge:s}=ai(e);n(o,"#00ff00"),s(.08,"rgba(0,255,115,0.29)"),n(t,"#ffff00"),s(.055,"#00ff00"),e.globalCompositeOperation="lighter";for(let a=0;a<8;a++)s(.72+a*.03,"#00000e");e.restore()}let Na;const ci=`
uniform sampler2D uPoolPlan;
vec3 readPool(vec2 p, bool middle) {
  vec2 local = (p - (middle ? vec2(-141.0,80.0) : vec2(-189.0,8.0))) / 24.0;
  if (max(abs(local.x-0.5),abs(local.y-0.5)) >= 0.5) return vec3(0.0);
  return texture2D(uPoolPlan,vec2(local.x*0.5+(middle ? 0.5 : 0.0),local.y)).rgb;
}
`;function ri(){if(Na)return Na;const e=document.createElement("canvas");e.width=2048,e.height=1024;const o=e.getContext("2d");o.fillStyle="black",o.fillRect(0,0,2048,1024);const t=1024/24,{draw:n,edge:s}=ai(o);for(const[c,i,f,d]of[[0,-189,8,Pa],[1024,-141,80,Aa]]){if(o.save(),o.beginPath(),o.rect(c,0,1024,1024),o.clip(),o.setTransform(t,0,0,t,c-i*t,-f*t),o.lineJoin="round",!c){const u=Vc.surfaces.find(m=>m.id==="north-pool-lawn");n(u.outline,"#004000");for(const m of Vc.surfaces)if(m.finish==="crazy-paving"&&m.id!=="north-pool-patio-front-paving"){m.outline&&n(m.outline,"#400000");for(const h of m.lines??[]){o.beginPath();for(const[r,p]of h)o.lineTo(r,p);s(m.width,"#400000")}}}o5(o,d),o.restore()}const a=new I1(e);return a.flipY=!1,a.generateMipmaps=!1,a.minFilter=M1,Na=a,a}const[Va,hr]=eo.gateway.points,h1=Jt(eo.lane.from,[eo.lane.to[0]-eo.lane.from[0],eo.lane.to[1]-eo.lane.from[1]]),b1=Jt(Va,[hr[0]-Va[0],hr[1]-Va[1]]),ii=-kt(b1,h1.ox,h1.oz)[1]/(b1.cx*h1.ax+b1.cz*h1.az),Ne=Jt(r0(h1,ii,0),[b1.cx,b1.cz]),Ot=Jt(ro.foot,[ro.toward[0]-ro.foot[0],ro.toward[1]-ro.foot[1]]),Qt=.6,co=ro.end,fo=ro.risers,{foot:Ua,toward:fr}=un.steps,D1=Jt(Ua,[fr[0]-Ua[0],fr[1]-Ua[1]]),Fe=Jt(ms.axis.origin,ms.axis.along),la={id:"elena-south",name:"Calle Elena (south)",pts:jr.find(e=>e.id==="elena-south").points,hw:.75,front:1.37,walk:[0,99],kind:1},Ro=Jt(se.foot,[se.toward[0]-se.foot[0],se.toward[1]-se.foot[1]]),li=Xl(D1,Ro),Wc=15.8,Os=[-154.45,99.4],ha=r0(Ro,Wc,0),Te=Jt(Os,[ha[0]-Os[0],ha[1]-Os[1]]),Mo=Math.hypot(ha[0]-Os[0],ha[1]-Os[1]),hi={id:"eva-west",name:"Calle Eva",pts:[la.pts[la.pts.length-1],se.foot,r0(Ro,3.45,0)],hw:1,front:1.8,walk:[0,99],kind:1},fi={id:"miguel-inner",name:"Calle Miguel inner walk",pts:[[-168.53,75.51],[-163.6,83.7],Os],hw:.85,front:2.3,walk:[0,99],kind:2},Bo=[{id:"pool-link",name:"North pool path",pts:[[-168.6,19.7],[-164.75,18.93]],hw:.8,front:2.2,walk:[0,99],kind:1},{id:"elena-north",name:"Calle Elena",pts:[eo.lane.from,eo.lane.to],hw:.75,front:2,walk:[0,99],kind:1},{id:"cervantes",name:"Calle Miguel de Cervantes",pts:[[-133,45.55],[-142.06,50.89],[-154.127,58.085],[-158.44,60.66],[-162.75,63.22],[-186.03,77.1],[-192,80.7]],hw:.75,front:1.9,walk:[7.5,54.5],kind:1},la,fi,hi],Mt=Jt(to.frame.origin,to.frame.along),Do=to.frame.length,Lt=to.frame.halfWidth,bt=to.level.rise,kn=bt+2.65,tn=.087,A1=.94,gs=.94,Zs=to.doors.map(e=>{const o=Math.max(e.along,to.level.rampLength+gs+.26+e.width/2),t=e.width/2+.26+gs/2;return{...e,along:o,bays:[o-t,o+t]}});function dc(e,o,t=0){return Math.abs(o)<=Lt+A1-t&&Zs.some(n=>n.side*o>0&&n.bays.some(s=>Math.abs(s-e)<gs/2-t))}const W1=a1.points.map(([e,o])=>kt(Mt,e,o)),Ie={a0:Do,a1:(W1[0][0]+W1[1][0])/2,hw:Math.abs(W1[0][1]-W1[1][1])/2},n5={a0:-1.6},$e={a0:Ie.a1,a1:Ie.a1+5,hw:1.7,path:.95},je=Jt([-170.75,68.45],[.3,.954]),jo=1.15,So=7.4,ve=1.45,Oo=Qt+2.85,uc=[-176.66,20.09],pc=[-128.57,91.95],s5=-.16,Zt={x0:-185,x1:-168.3,z0:10.6,z1:29.4},ho=[{id:"walk-apron",f:Mt,a0:n5.a0,a1:.02,c0:-Lt,c1:Lt,kind:1,y:0},{id:"walkway",f:Mt,a0:0,a1:Do,c0:-Lt,c1:Lt,kind:2,y:bt},{id:"walk-court",f:Mt,a0:Ie.a0,a1:Ie.a1,c0:-Ie.hw,c1:Ie.hw,kind:2,y:bt},{id:"miguel",f:je,a0:0,a1:So,c0:-ve,c1:ve,kind:2,y:Qt},{id:"junction",f:Jt([-145.08,52.69],[.5034,.864]),a0:-1.6,a1:1.6,c0:-1.6,c1:1.6,kind:1,y:0},{id:"walk-garden",f:Mt,a0:$e.a0,a1:$e.a1-.5,c0:-.95,c1:$e.path,kind:1,y:bt},{id:"miguel-return",f:Te,a0:-.25,a1:Mo,c0:-1.27,c1:1.27,kind:2,y:Qt}];function a5(e,o){if(e<0)return 0;const{rampAcross:t,rampLength:n,risers:s}=to.level;return o>t[0]?Math.min(1,e/n)*bt:bt*s.filter(a=>e>=a).length/s.length}function c5(e,o){return e<0?0:e>=se.end?.5+(Qt-.5)*Math.min(1,(e-se.end)/(Wc-se.end)):o>=se.across[0]&&o<=se.across[1]?.5*se.risers.filter(t=>e>=t).length/se.risers.length:.5*e/se.end}function di(e,o){const t=X2(e,o);if(t!==void 0)return t;const n=G2(e,o);if(n!==void 0)return n;const s=tl(e,o);if(s!==void 0)return s;const a=$l(e,o);if(a!==void 0)return a;const[c,i]=kt(Mt,e,o);if(c>=0&&c<=Do&&Math.abs(i)<=Lt)return a5(c,i);if(dc(c,i))return bt+tn;if(c>Do&&c<=Ie.a1&&Math.abs(i)<=Ie.hw||c>Ie.a1&&c<=$e.a1+.3&&Math.abs(i)<=$e.hw+.3)return bt;const[f,d]=kt(D1,e,o);if(f>=0&&f<=un.steps.end&&Math.abs(d)<=un.steps.width/2)return Mn*un.steps.risers.filter(g=>f>=g).length/un.steps.count;const u=li.height(e,o);if(u!==void 0)return u;const[m,h]=kt(Ot,e,o);if(m>0&&Math.abs(h)<2.2)return m>=co?Qt:h>=ro.across[0]?Qt*fo.filter(g=>m>=g).length/fo.length:Qt*m/co;const[r,p]=kt(Ro,e,o);if(r>=0&&r<Wc+1.1&&Math.abs(p)<1.1)return c5(r,p);const[l,b]=kt(Te,e,o);if(l>-.5&&l<=Mo&&Math.abs(b)<1.4)return Qt;const[y,x]=kt(je,e,o);return y>-1&&y<So+1&&Math.abs(x)<2||On(fi,e,o).d<2?Qt:0}function On(e,o,t){let n={d:1/0,s:0,side:0},s=0;for(let a=0;a+1<e.pts.length;a++){const c=e.pts[a],i=e.pts[a+1],f=i[0]-c[0],d=i[1]-c[1],u=Math.hypot(f,d);let m=((o-c[0])*f+(t-c[1])*d)/(u*u);m=Math.max(0,Math.min(1,m));const h=c[0]+f*m,r=c[1]+d*m,p=Math.hypot(o-h,t-r);p<n.d&&(n={d:p,s:s+m*u,side:Math.sign(f*(t-c[1])-d*(o-c[0]))}),s+=u}return n}function xo(e,o,t,n=0){const[s,a]=kt(e.f,o,t);return s>=e.a0-n&&s<=e.a1+n&&a>=e.c0-n&&a<=e.c1+n}function xe(e,o,t,n,s){return[r0(e,o,n),r0(e,t,n),r0(e,t,s),r0(e,o,s)]}function r5(e,o){const t=[];for(let n=0;n+1<e.pts.length;n++){const s=e.pts[n],a=e.pts[n+1],c=a[0]-s[0],i=a[1]-s[1],f=Math.hypot(c,i),d=c/f,u=i/f,m=-u*o,h=d*o,r=.02;if(t.push([[s[0]-d*r+m,s[1]-u*r+h],[a[0]+d*r+m,a[1]+u*r+h],[a[0]+d*r-m,a[1]+u*r-h],[s[0]-d*r-m,s[1]-u*r-h]]),n>0){const p=[];for(let l=0;l<16;l++){const b=l/16*Math.PI*2;p.push([s[0]+Math.cos(b)*o,s[1]+Math.sin(b)*o])}t.push(p)}}return t}function io(e,o,t,n){const s=o.map(([a,c,i])=>[a,n??c-t,i]);if(s.some((a,c)=>!(a[1]<o[c][1])))throw Error("Slab needs positive thickness");e.quad(...o),e.quad(s[3],s[2],s[1],s[0]);for(let a=0;a<4;a++){const c=(a+1)%4;e.quad(s[a],s[c],o[c],o[a])}}function Ks(e,o){if(o.length<2)throw Error("Sweep needs at least two sections");const t=o.length-1;for(let m=1;m<=t;m++){const h=o[m-1],r=o[m];for(let p=0;p<4;p++){const l=(p+1)%4;e.quad(h[p],h[l],r[l],r[p])}}const[n,s,a,c]=o[0];e.quad(c,a,s,n);const[i,f,d,u]=o[t];e.quad(i,f,d,u)}function ws(e,o){Ks(e,o.map(({left:t,right:n,base:s,top:a})=>{if(!(a>s)||t[0]===n[0]&&t[1]===n[1])throw Error("Wall needs positive height and width");return[[t[0],s,t[1]],[t[0],a,t[1]],[n[0],a,n[1]],[n[0],s,n[1]]]}))}function mc(e,o,t,n,s,a=[]){if(!(n>t))throw Error("Wall needs positive thickness");const c=[s,...a].map((m,h)=>{const r=m[0],p=m.at(-1);p&&r[0]===p[0]&&r[1]===p[1]&&(m=m.slice(0,-1));const l=uo(m);if(!l)throw Error("Empty wall contour");return l>0==(h===0)?m:[...m].reverse()}),i=([m,h],r)=>{const[p,l]=r0(o,m,r);return[p,h,l]},f=c.map(m=>m.map(([h,r])=>new _e(h,r))),d=Js.triangulateShape(f[0],f.slice(1)),u=c.flat();for(const m of[-1,1]){const h=e.vertexCount,r=[o.cx*m,0,o.cz*m];for(const p of u)e.vertex(i(p,m<0?t:n),r,...p);for(const[p,l,b]of d)m>0?e.tri(h+p,h+l,h+b):e.tri(h+p,h+b,h+l)}for(const m of c)m.forEach((h,r)=>{const p=m[(r+1)%m.length];e.quad(i(h,t),i(p,t),i(p,n),i(h,n))})}const i5=()=>At({key:"eva-mat",surface:`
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
}`}),l5=()=>At({key:"eva-cover",surface:`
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
}`});function ui(e,o,t){const n=gt(2708),s=e(At({key:"eva-leaf",params:{side:_o},translucency:!0,surface:`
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
}`})),a=e(o.bark),c=new s0(0,1,0),i=M=>M.toArray();function f(M,k,E,G=E*.65){G=Math.max(G,.0035);const D=k.clone().sub(M).normalize(),A=D.clone().cross(Math.abs(D.y)>.96?new s0(1,0,0):c).normalize(),T=D.clone().cross(A),I=E>.036?8:3;let R=M.clone().addScaledVector(A,E),W=k.clone().addScaledVector(A,G);for(let q=1;q<=I;q++){const _=Math.PI*2*q/I,L=A.clone().multiplyScalar(Math.cos(_)).addScaledVector(T,Math.sin(_)),C=M.clone().addScaledVector(L,E),N=k.clone().addScaledVector(L,G);a.quad(i(R),i(C),i(N),i(W)),E>.024&&(a.quad(i(M),i(C),i(C),i(R)),a.quad(i(k),i(W),i(W),i(N))),R=C,W=N}}function d(M,k,E,G,D,A=0,T=n,I=1){if(E<.001)return;const R=Math.cos(k),W=Math.sin(k),q=M.clone().add(new s0(R*E,G,W*E*I)),_=M.clone().lerp(q,.49);_.y+=E*.21,s.seed=A+T();for(const L of[-1,1]){const C=_.clone().add(new s0(W*D*L,-D*.38,-R*D*L*I)),N=M.clone().lerp(q,.81).add(new s0(W*D*L*.66,E*.08,-R*D*L*I*.66));s.quadUV(i(M),i(C),i(N),i(q),[.5,0],[.5+L*.5,.48],[.5+L*.33,.81],[.5,1])}}function u(M,k,E,G=0,D=1){const A=n()*6;for(let T=0;T<E;T++){const I=k*(.51+.6*n());d(M,A+T*2.4,I,I*(n()*1.9-.96),I*(G?.43:.24),G,n,D)}}function m(M,k,E,G,D=0){const A=a.idx.length,T=s.idx.length;for(let I=0;I<G*(.55+t*.45);I++){const R=I*2.4,W=E*Math.sqrt(n()),q=M.clone().add(new s0(Math.cos(R)*W,k*(.5+n()*.51),Math.sin(R)*W));f(M,q,.009,.003);for(let _=1;_<=3;_++)u(M.clone().lerp(q,_/3),.089+E*.13,6);D&&n()<.23&&u(q,.048,7,D)}M.x>Xs-E-.12&&M.x<In[1]+E+.12&&M.z>1&&(a.idx.length=A,s.idx.length=T)}for(const[M,k]of[[.17,5.8],[7.21,18.76],[20.66,24.06]]){for(let E=M;E<k;E+=.14)m(new s0(E,ge(E)+.05,1.31),.35+n()*.059,.137,9);for(let E=M+.51;E<k;E+=1.26+n()*.75)m(new s0(E,ge(E)+.05,2.1+n()*.49),.4+n()*.48,.31,18,1)}for(const[M,k]of[[16.42,20.64],[23.73,29.43],[32.12,34.13]])for(let E=M;E<k;E+=.26)m(new s0(E,M>32?.66:ge(M)+.26,M>32?-2.067:-1.26),.46+n()*.36,.17,14,n()<.5?2:1);function h(M,k,E,G,D){const A=M.clone().add(new s0(Math.cos(k)*E,E*(.31+n()),Math.sin(k)*E));if(M.x<22?(G===3&&(A.y+=.76*E),A.z=Math.max(-1.24,Math.min(A.y<2.98?-.99:.72,A.z))):A.z=Math.max(-3.19,Math.min(-2.28,A.z)),D>.035){const T=M.clone().lerp(A,.43);T.y-=.09*E,T.x+=.11*E*Math.sin(k),f(M,T,D,D*.83),f(T,A,D*.83,D*.64)}else f(M,A,D,D*.64);if(G)for(let T=0;T<3;T++)h(A,k+T*2.1+n(),E*.66,G-1,D*.56);else{const T=M.x<22?.315:.263;for(let I=0;I<4;I++)u(M.clone().lerp(A,.25*(I+1)),T,9)}}const r=new s0(31.47,.82,-3.05),p=e(o.pot);for(let M=0;M<20;M++){const k=(E,G,D)=>[r.x+Math.cos(E*Math.PI/10)*G,D,r.z+Math.sin(E*Math.PI/10)*G];p.quad(k(M,.18,.82),k(M,.265,1.24),k(M+1,.265,1.24),k(M+1,.18,.82)),p.quad(k(M,.27,1.19),k(M,.27,1.26),k(M+1,.27,1.26),k(M+1,.27,1.19)),e(o.soil).quad(k(M,0,1.24),k(M+1,.27,1.24),k(M+1,.27,1.24),k(M,.27,1.24))}const l=new s0(31.31,2.14,-2.91);f(r,l,.042);for(let M=0;M<8;M++)h(l,M*2.4,.23+.03*M,1,.018);m(new s0(31.47,1.21,-3.05),.32,.21,14);const b=new s0(17.34,.87,-1.31),y=new s0(17.04,2.73,-1.03),x=new s0(17.37,1.63,-1.26),g=[[b,.135],[b.clone().lerp(x,.68),.111],[x,.11],[x.clone().lerp(y,.22),.099],[y,.078]];for(let M=0;M<12;M++){let k=function(E,G){const[D,A]=g[E],T=G*Math.PI/6;return i(D.clone().add(new s0(Math.cos(T)*A,0,Math.sin(T)*A)))};for(let E=1;E<g.length;E++)a.quad(k(E-1,M),k(E,M),k(E,M+1),k(E-1,M+1));a.quad(i(y),k(4,M+1),k(4,M+1),k(4,M))}for(const M of[-1,1]){const k=x.clone().lerp(y,M<0?.39:.68),E=k.clone().add(new s0(M*.24,.32,.055)),G=E.clone().add(new s0(M*.46,.43,.19));f(k,E,.069,.054),f(E,G,.057,.039),h(G,M<0?2.7:.31,.58,2,.039)}for(let M=0;M<12;M++)h(y,M*2.4,.32+n()*.2,2,.028);for(let M=0;M<6;M++)h(y,M*1.04,.73+n()*.36,3,.081);for(let M=0;M<5;M++){const k=new s0(8.97+n()*.77,.83,-2.98+n()*.5),E=k.clone().add(new s0(n()*.48-.24,1.1+n(),n()*.54-.27));f(k,E,.094,.063);for(let G=0;G<9;G++){const D=.5+M*.82+G*Math.PI+.24*n(),A=E.clone().add(new s0(Math.cos(D)*n()*.83,.32+n()*.76,Math.sin(D)*n()*.87));f(E,A,.03,.015);const T=.29+n()*.73,I=.53+n()*.91,R=.213+n()*.14;s.seed=.18+n()*.77;const W=Math.cos(D),q=Math.sin(D);for(const _ of[-1,1]){let L=A,C=A.clone().add(new s0(q*.005*_,0,-W*.005*_));for(let N=1;N<=9;N++){const F=N/9,V=R*Math.pow(Math.sin(Math.PI*F),.56),U=.24*Math.sin(F*Math.PI),O=A.clone().add(new s0(W*T*F,I*F+U,q*T*F)),Y=O.clone().add(new s0(q*V*_,-V*(.35+.27*Math.sin(F*11+M)),-W*V*_)),h0=(N-1)/9;if(N===1||N===9||(G+3*M+N*2+_)%13!==0)s.quadUV(i(L),i(O),i(Y),i(C),[.5,h0],[.5,F],[.5+.5*_,F],[.5+.5*_,h0]);else{const y0=C.clone().lerp(Y,.8);s.quadUV(i(L),i(O),i(y0),i(C),[.5,h0],[.5,F],[.5+.5*_,F],[.5+.5*_,h0])}L=O,C=Y}}}}const S=gt(2706);function z(M){let k=M;const E=3+Math.floor(S()*5);for(let G=0;G<E;G++){const D=k.clone().add(new s0(S()*.13-.065,-.108,-.027));f(k,D,.008,.006);for(let A=0;A<6;A++){const T=.086+S()*.105;d(D,A*2.4+G,T,T*(S()-.72),T*.32,0,S)}k=D}}function w(M,k,E,G,D=1){const A=(I,R,W,q=0)=>u(I,R,W,q,D),T=M.clone().lerp(k,.68);M.x>33&&T.set(34.25,2.98,-2.12),T.x-=.16,f(M,T,.032),f(T,k,.024);for(let I=0;I<6;I++){const R=.28+.12*I,W=M.clone().lerp(T,R),q=I%2?1:-1,_=W.clone().add(new s0((.09+n()*.21)*q,.21+n()*.19,(M.z>0?-.06:.06)*D));for(let L=1;L<=3;L++){const C=W.clone().lerp(_,L/4),N=C.clone().add(new s0(q*(.06+.17*n()),n()*.29-.095,(M.z>0?-1:1)*.085*D));f(C,N,.005,.002),A(N,.165,6),G&&I>2&&n()<.42&&A(N,.065,6,G)}f(W,_,.009),A(_,.177,9),A(W,.126,6)}for(const I of[-1,1]){let R=k;for(let W=1;W<=12;W++){const q=k.clone().addScaledVector(E,W*I/12);q.y+=.13*Math.sin(W*.75)+.16*Math.sin(W*.49+M.x)-.095*n(),f(R,q,.014),q.z>3&&q.x>7.45&&q.x<14.2&&W%2===0&&z(q);for(let _=0;_<6;_++){const L=q.clone().add(new s0(n()*.38-.19,n()*.66-.36,(n()*.36-.18)*D));f(q,L,.004),A(L,.194,8),A(q.clone().lerp(L,.49),.154,5),G&&n()<.71&&A(L,.099,9,G)}R=q}}}for(const[M,k,E]of[[3.56,3.36,1],[8.46,3.32,2],[12.35,3.32,1],[16.63,4.37,0],[22,4.33,1]])w(new s0(M,ge(M),k),new s0(M,ge(M)+2.06,k-.04),new s0(M===16.63?1.34:M===22?1.02:1.81,0,0),E);w(new s0(27.6,.94,.94),new s0(27.6,2.78,.935),new s0(.78,0,0),1,.165),w(new s0(28.87,.86,-1.22),new s0(28.68,3.68,-1.19),new s0(1.49,0,0),1),w(new s0(33.73,.66,-2.05),new s0(34.33,3.38,-.89),new s0(0,0,1.32),1),w(new s0(11.27,.77,-5.43),new s0(11.24,2.67,-4.58),new s0(0,0,1.68),1),w(new s0(24.05,.63,1.69),new s0(24.09,2.74,2.16),new s0(0,0,.94),1);for(let M=32.2;M<34.1;M+=.13){const k=new s0(M,.68,-2.03);for(let E=0;E<13;E++)d(k,E*2.4,.18+n()*.21,.08+n()*.36,.019)}for(let M=16.58;M<20.63;M+=.3){const k=new s0(M,ge(16.3)+.295,-1.13);for(let E=0;E<9;E++)d(k,E*2.4,.088+n()*.15,.15+n()*.21,.012)}for(const M of[18.52,20.86]){const k=new s0(M,.65,4.1);f(k,k.clone().addScaledVector(c,2.54),.048);for(let E=0;E<10;E++)m(k.clone().addScaledVector(c,.236*E),.36,E>7?.12:.23,13)}const v=new s0(17.86,3.17,3.82);f(new s0(18,.65,3.82),v,.103,.082);for(let M=0;M<14;M++){const k=M*2.4,E=Math.cos(k),G=Math.sin(k);let D=v;for(let A=1;A<=17;A++){const T=A/17,I=v.clone().add(new s0(E*T*1.43,2.37*T-(1.1+M*.128)*T*T,G*T*1.43));f(D,I,.013*(1-T*.8));for(const R of[-1,1])d(I,k+R*1.24,.38*Math.sin(Math.PI*T)+.04,-.215*T,.032);D=I}}for(const M of[16.61,16.93,17.77,18.12,18.51,18.96,19.41,19.86,20.37])m(new s0(M,ge(16.3)+.28,-1.25),.57+n()*.32,.146,18);for(const M of[5.81,7.19,18.76,20.64])for(let k=0;k<5;k++)m(new s0(M,ge(M)+.05,1.47+k*.125),.25+n()*.13,.092,7)}const h5=`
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
`,[f5,C1]=Us,d5=`
  vec2 offsetMP=wp.xz-vec2(${vt(_n.ox)},${vt(_n.oz)});
  vec2 mp=vec2(dot(offsetMP,vec2(${vt(_n.ax)},${vt(_n.az)})),
               dot(offsetMP,vec2(${vt(_n.cx)},${vt(_n.cz)})));
  if (wp.y<.01 && abs(mp.y)<2.6) {
    if(mp.x>=${vt(js.paving.along[0])} && mp.x<${vt(Us[0].a)} &&
       mp.y>=${vt(js.paving.across[0])} && mp.y<=${vt(js.paving.across[1])}){
      c=brokenStone(p,g_fw,rough,h);
      glaze=0.;
    }
    vec2 bounds=vec2(1.,-1.);
    ${Us.map(({a:e,b:o,l:t,r:n,t:s,s:a})=>`
    if(mp.x>=${vt(e)} && mp.x<${vt(o)}) bounds=mix(vec2(${vt(t)},${vt(s)}),vec2(${vt(n)},${vt(a)}),(mp.x-${vt(e)})/${vt(o-e)});`).join("")}
    bool apron=mp.x>=${vt(Ba.along[0])} && mp.x<${vt(Ba.along[1])} && mp.y<${vt(Ba.across[1])};
    if(mp.y>=bounds.x && (mp.y<=bounds.y || apron)){
      float pitch=${vt(lc.tilePitch)};
      // Cut the edge tile at the coping return. Bring the grid into
      // alignment over the next section without a jump mid-row.
      float right=bounds.y;
      if(mp.x>=${vt(C1.a)} && mp.x<${vt(C1.b)})
        right=mix(${vt(f5.s)},right,smoothstep(${vt(C1.a)},${vt(C1.b)},mp.x));
      vec2 tile=vec2((mp.y-bounds.x)*${vt(lc.columns)}*pitch/(right-bounds.x),mp.x-${vt(Us[0].a)});
      c=terracottaTile(tile,pitch,7.,rough,h)*vec3(1.,1.12,1.22);
      float edge=tileLattice(tile,vec2(pitch),0.).edge;
      float joint=1.-smoothstep(.008,.016+g_fw,edge);
      c=mix(c,vec3(.41,.37,.34)*(.85+.3*vnoise2(p*54.)),joint);
      glaze=0.;
    }
  }`,u5=new ko(Mt.ox,Mt.oz,Mt.ax,Mt.az),pi=`
vec2 wallUV(vec3 wp, vec3 wn){ return abs(wn.y) > 0.7 ? wp.xz : vec2(dot(wp.xz, normalize(vec2(-wn.z, wn.x) + 1e-5)), wp.y); }
`;function dr(e=new Dt(1,1,1),o="stucco"){return At({key:o,uniforms:{uTint:{value:e},uWalkF:{value:u5}},surface:pi+`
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
  // Seen from a few steps away the render reads smooth and white (IMG_2193, 2245, 2680): only close up do the strokes show.
  float close = mix(0.12, 1.0, 1.0 - smoothstep(0.002, 0.009, fw));
  s.height = (bumps * 0.03 + trowel * 0.026 + stroke * 0.012) * close + (mid * 0.008) * rMid2 + (fine * 0.0018) * rFine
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
`;function p5(){const{risers:e,stepAcross:o}=to.level;return At({key:"painted",surface:pi+mi+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  float facePixel = max(length(dFdx(wp)),length(dFdy(wp)));
  vec2 uphill = vec2(${vt(Ot.ax)},${vt(Ot.az)});
  if (wp.y >= 0. && wp.y < .601 && dot(wn.xz,uphill) < -.999) {
    vec2 delta = wp.xz-vec2(${vt(Ot.ox)},${vt(Ot.oz)});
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
  vec2 axis = vec2(${vt(Mt.ax)},${vt(Mt.az)});
  vec2 rel = wp.xz - vec2(${vt(Mt.ox)},${vt(Mt.oz)});
  float along = dot(rel,axis);
  float across = dot(rel,vec2(-axis.y,axis.x));
  float pitch = ${vt(e[1]-e[0])};
  float rise = ${vt(bt/e.length)};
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
`;function m5(e){return At({key:"ground",physical:!0,uniforms:{...e,uPoolPlan:{value:ri()}},surface:vi+Or+$r+`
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
      elenaHall = elena && distance(uRectA[i].xy,vec2(${vt(Mt.ox)},${vt(Mt.oz)})) < 0.01;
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
    kind=eva.x<${vt(le.ramp.end)} && eva.y>=${vt(le.ramp.stoneFrom)} ? 5.0 : 1.0;
  }
  // The limestone landing meets the ramp squarely at its foot.
  if(eva.x<0.0 && eva.x>-3.6 && abs(eva.y)<1.05 && kind==1.0) kind=5.0;
  if(upperEva) {
    grid=eva+vec2(0.0,${vt(le.ramp.crossPhase)});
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
    float pitch = upperEva ? ${vt(le.ramp.pitch)} : 0.42;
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
  ${h5}
  ${d5}
  s.albedo = c;
  s.rough = clamp(rough, 0.05, 1.0);
  s.height = h;
  s.clear = glaze;
  s.ccRough = 0.14;
  return s;
}`})}function v5(e="terracotta"){return At({key:e,surface:vi+`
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
}`})}function g5(){return At({key:"rubber",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  vec2 f = fract(wp.xz / 0.03) - 0.5;
  float stud = smoothstep(0.32, 0.22, length(f));
  float dust = fbm2(wp.xz * 6.0);
  s.albedo = mix(vec3(0.5, 0.045, 0.03), vec3(0.45, 0.2, 0.15), (1.0 - stud) * dust * 0.35);
  s.rough = 0.8 - stud * 0.15;
  s.height = stud * 0.0025;
  return s;
}`})}function w5(){return At({key:"roof",surface:`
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
}`})}function L1(e=new Dt(.28,.14,.07),o="timber"){return At({key:o,physical:!0,uniforms:{uTone:{value:e}},surface:`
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
    float bottom = ${vt(bt+tn)} + (-vPSeed > .85 ? .90 : .10);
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
}`})}function vc(e,o){return At({key:o,uniforms:{uIron:{value:e}},surface:`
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
}`})}function x5(){return At({key:"glass",physical:!0,surface:`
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
}`})}function b5(){const e=At({key:"awning",surface:`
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
}`});return e.side=_o,e}function Ha(e="leaves",o=.55){const t=At({key:e,translucency:!0,uniforms:{uLeafRough:{value:o}},vertexBegin:`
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
}`});return t.side=_o,t}function fa(e=new Dt(.2,.15,.11),o="bark"){return At({key:o,uniforms:{uBark:{value:e}},surface:`
uniform vec3 uBark;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float n = fbm3(vec3(wp.x * 9.0, wp.y * 2.0, wp.z * 9.0));
  float f = vnoise(wp * 30.0);
  s.albedo = uBark * (0.65 + 0.6 * n);
  s.rough = 0.9;
  s.height = n * 0.006 + f * 0.0015;
  return s;
}`})}function y5(){return At({key:"pot",surface:`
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
}`})}function da(e=null,o=new Dt(.78,.78,.74),t="ceramic"){return At({key:t,physical:!0,params:e?{map:e}:{},uniforms:{uCer:{value:o}},surface:`
uniform vec3 uCer;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = uCer * (0.95 + 0.08 * fbm3(wp * 5.0));
  s.rough = 0.3;
  s.clear = 0.9; s.ccRough = 0.08;
  return s;
}`})}function M5(){return At({key:"coping",surface:`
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
}`})}function S5(){return At({key:"brass",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  s.albedo = vec3(0.62,0.37,0.11);
  s.metal = 0.63;
  s.rough = 0.32 + 0.1 * vnoise(wp * 70.0);
  return s;
}`})}function z5(){return At({key:"foliagecore",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  float clump = fbm3(wp * 6.0);
  float blade = vnoise(wp * vec3(38.0,65.0,38.0));
  float detail = smoothstep(0.32,0.76,0.65 * blade + 0.35 * clump);
  s.albedo = mix(vec3(0.009,0.024,0.005),vec3(0.074,0.18,0.029),detail);
  s.height = 0.009 * detail + 0.02 * clump;
  s.rough = 0.88;
  return s;
}`})}function k5(){return At({key:"steel",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = vec3(0.56, 0.57, 0.58);
  s.metal = 1.0;
  s.rough = 0.28 + 0.1 * vnoise(wp * 40.0);
  return s;
}`})}function P5({centre:e,depths:o,steps:t}){return At({key:"water",uniforms:{uBasin:{value:new ko(...e,...o)},uFlight:{value:t?new ko(...t.start,...t.forward):new ko},uBend:{value:new s0(...(t==null?void 0:t.bend)??[0,0],t!=null&&t.bend?2:t?1:0)}},physical:!0,surface:`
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
}`})}function A5(){return At({key:"pooltile",physical:!0,surface:`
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
}`})}function ur(e=6){return At({key:"lanternglass",uniforms:{uGlow:{value:e}},surface:`
uniform float uGlow;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = vec3(0.6, 0.5, 0.35);
  s.rough = 0.15;
  s.emissive = vec3(1.0, 0.62, 0.28) * uGlow * (0.94 + 0.06 * sin(uTime * 7.0 + wp.x * 3.0));
  return s;
}`})}function T5(){const e=At({key:"lanternpane",transparent:!0,surface:`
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
}`});return e.transparent=!0,e.depthWrite=!1,e.side=_o,e}function bs(e,o){return At({key:o,uniforms:{uCloth:{value:e}},surface:`
uniform vec3 uCloth;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float weave = sin(uv.x * 900.0) * sin(uv.y * 900.0);
  s.albedo = uCloth * (0.9 + 0.1 * fbm3(wp * 4.0));
  s.rough = 0.9;
  s.height = weave * 0.0002;
  return s;
}`})}function I5(){return At({key:"coir",surface:`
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
  vec2 rel = wp.xz - vec2(${vt(Mt.ox)},${vt(Mt.oz)});
  vec2 axis = vec2(${vt(Mt.ax)},${vt(Mt.az)});
  float across = dot(rel, vec2(-axis.y,axis.x));
  float mid = across > 0. ? ${vt(Zs.find(e=>e.side>0).bays[1])}
                          : ${vt(Zs.find(e=>e.side<0).bays[1])};
  vec2 matP = vec2(dot(rel,axis)-mid,abs(across)-${vt(Lt+.515)});
  float aa = max(pfwidth(matP),.001);
  if (wn.y > .9 && abs(wp.y - ${vt(bt+tn+.019)}) < .002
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
}`})}function E5(){return At({key:"soilmound",surface:`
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
}`})}function D5(e,o,t){const n=e.painted,s=e.ironBlack,a=e.timberDark;t(e.ironGreen,33.11,33.44,.203,.41,1.53,1.89),t(s,33.15,33.4,.193,.21,1.76,1.8),t(e.ironGreen,33.09,33.46,.182,.42,1.883,1.92),t(e.brass,33.24,33.29,.193,.21,1.615,1.65),Ks(o(n),Array.from({length:25},(u,m)=>{const h=-5.22+m*.052,r=2.98-.4*(h+4.6)**2;return[[11.72,2.69,h],[11.72,r,h],[11.36,r,h],[11.36,2.69,h]]}));for(let u=0;u<12;u++){const m=-5.074+u*.079;t(a,11.51,11.55,m,m+.075,.805,2.73)}t(e.brass,11.45,11.53,-4.4,-4.25,1.72,1.756);for(const u of[-5.66,-3.39]){t(n,11.65,11.78,u-.63,u+.63,4,5.92),t(a,11.63,11.66,u-.5,u+.5,4.1,5.72);for(let m=0;m<24;m++)t(a,11.592,11.633,u-.48,u+.48,4.11+m*.066,4.161+m*.066);t(n,11.55,11.79,u-.66,u+.66,5.73,5.85)}function c(u,m,h,r,p,l,b){const y=u-h/2,x=u+h/2,g=(w,v,M,k,E,G,D)=>t(w,v,M,m+(l>0?k:-E),m+(l>0?E:-k),r+G,r+D),S=b==="gate";S||g(e.glass,y,x,0,.035,0,p);for(const w of[y-.06,x])g(n,w,w+.06,-.012,S?.11:.122,-.04,p+.065);if(g(n,y-.09,x+.09,0,.11,p,p+.085),g(e.terracotta,y-.08,x+.08,0,.14,-.04,0),b==="grille"){for(let w=y;w<=x;w+=.106)g(s,w,w+.016,.118,.134,0,p);for(const w of[0,.19,p*.53,p-.18,p-.025])g(s,y,x,.104,.126,w,w+.024);for(const w of[y,x-.032])g(s,w,w+.032,.035,.14,0,p);g(a,u-.024,u+.024,.034,.06,0,p);return}const z=Math.ceil(h/.088);for(let w=0;w<z;w++){const v=y+w*h/z;g(w%5===1?e.timberBench:a,v,v+h/z-.003,.034,.063,.01,p)}for(const w of[y,u-.024,x-.048])g(a,w,w+.048,.06,.081,0,p);if(S){for(const w of[.01,p-.13])g(a,y,x,.064,.085,w,w+.112);g(e.brass,x-.14,x-.084,.064,.108,.89,1.04),g(e.steel,x-.22,x-.085,.106,.135,.96,.985)}else for(let w=.07;w<p-.06;w+=.06)g(a,y+.04,x-.04,.061,.09,w,w+.039)}c(12.43,-1.96,.89,.78,2.1,1,"gate"),c(6.5,3.58,.94,.77,1.92,-1,"gate"),c(19.7,4.54,1.54,.65,2,-1,"gate"),c(25.515,1.14,1,.57,2.1,-1,"gate"),c(29.245,1.92,1.05,.87,2.09,-1,"gate"),c(32.49,.61,.83,.57,2.1,-1,"gate");for(const[u,m,h]of[[14.91,-1.8,1.27],[18.42,-1.5,1.34],[25.37,-1.49,1.56],[28.18,-1.49,1.14],[33,-2.27,1.14]])c(u,m,h,1.58,1.55,1,"grille");for(const[u,m,h]of[[12.63,-1.8,1.07],[15,-1.8,1.26],[19.45,-1.5,.91],[24.9,-1.49,1.3],[28.14,-1.49,1.18],[31.35,-1.8,.97]])c(u,m,h,4.19,1.56,1,"shutter");for(const[u,m]of[[17,4.79],[21.8,4.79],[26,3.14],[30.7,.99]])c(u,m,1.38,4.05,1.63,-1,"shutter");for(const[u,m,h]of[[11.69,16.3,-1.8],[16.3,29.54,-1.49],[29.54,32,-1.8],[32,34.2,-2.27]])t(n,u,m,h-.22,h+.108,6.18,6.36),t(n,u,m,h-.16,h+.045,6.36,6.47);t(n,11.76,13.12,-1.82,-1.36,2.99,3.09);for(const u of[11.87,12.91])t(a,u,u+.078,-1.8,-1.38,2.89,2.99);t(e.awning,14.1,15.68,-1.81,-1.28,3.19,3.235),t(e.awning,14.1,15.68,-1.31,-1.28,3.06,3.2);for(const u of[29.55,31.97]){const m=u<31;t(n,m?u-.03:32,m?29.68:32.18,-1.9,-1.635,.32,1.15),t(n,m?u:32,m?29.68:u+.17,-1.86,-1.67,1.15,3.2),t(n,u-.03,u+.2,-1.9,-1.64,1.57,1.606)}Ks(o(n),Array.from({length:43},(u,m)=>{const h=Math.cos(Math.PI*(1-m/42)),r=30.845+1.155*h,p=3.12-.63*(1-Math.sqrt(1-h*h));return[[r,p,-2.08],[r,3.15,-2.08],[r,3.15,-1.765],[r,p,-1.765]]})),t(e.soil,27.25,27.94,.875,1.035,.82,.961),t(n,27.19,28,.832,.875,.42,.998);for(const u of[27.19,27.94])t(n,u,u+.06,.875,1.035,.42,.998);for(const[u,m]of[[24.24,25.01],[26.02,28.42],[29.84,32.04]])t(n,u,m,.947,1.08,.41,.91),t(n,u,m,.932,1.08,.91,.938);t(n,31.41,31.91,-3.501,-3.48,1.04,1.42),t(e.steel,31.45,31.87,-3.481,-3.474,1.08,1.385),t(s,31.95,32.02,-1.88,-1.21,2.95,3.006),t(s,31.85,32.09,-1.46,-1.2,2.86,2.95),t(e.lanternPane,31.88,32.06,-1.43,-1.22,2.59,2.86),t(s,31.855,32.08,-1.45,-1.19,2.54,2.59);for(const u of[31.86,32.056])for(const m of[-1.44,-1.226])t(s,u,u+.02,m,m+.02,2.58,2.89);const i=vc(new Dt(.19,.082,.054),"eva-oxide");i.name="oxidised-iron";const f=l5();f.name="cast-lid";const d=o(f);for(let u=0;u<48;u++){let m=function(p,l){const b=29.99+Math.cos(p)*.192;return[b,ge(b)+l,-.63+Math.sin(p)*.192]};const h=u*Math.PI/24,r=(u+1)*Math.PI/24;for(const p of[1,-1]){const l=p>0?.004:-.01,b=[0,p,0],y=d.vertex([29.99,ge(29.99)+l,-.63],b,0,0),x=g=>d.vertex(m(g,l),b,.192*Math.cos(g),.192*Math.sin(g));d.tri(y,x(p>0?r:h),x(p>0?h:r))}d.quad(m(h,-.01),m(h,.004),m(r,.004),m(r,-.01))}for(const[u,m,h]of[[0,9.79,-1.06],[0,Xs,1.06],[In[1],5.95,1.06],[7.05,18.9,1.06],[20.5,24.24,1.06]])for(let r=u;r<m;r+=.54){const p=Math.min(m,r+.54);t(n,r,p,h-.06,h+.06,.21,ge(r)+.114),t(n,r,p,h-.049,h+.049,ge(r)+.112,ge(r)+.124)}for(const u of[.45,26.08]){const m=ge(u);for(let h=0;h<57;h++)t(i,u-.055,u+.055,-1+h*.035,-.982+h*.035,m-.004,m+.007);for(const h of[u-.066,u+.055])t(i,h,h+.011,-1,1,m-.008,m+.008)}for(const[u,m,h]of[[2.6,-1.9,.63],[2.2,-2.7,.57],[31.92,.24,.29],[30.7,-.08,.26]]){const r=ge(u)+(u<4?.075:.007);t(i,u-h/2,u+h/2,m-h*.42,m+h*.42,r-.03,r),t(i,u-h*.46,u+h*.46,m-h*.38,m+h*.38,r,r+.004);for(let p=-5;p<=5;p++){const l=u+p*h*.075;t(i,l-.004,l+.004,m-h*.34,m+h*.34,r+.004,r+.006)}}for(const[u,m]of[[9.77,-1.58],[2.2,-3.35],[1.8,-1.76]]){const h=ge(u),r=u===1.8?2.83:.61;if(t(e.ironGreen,u-.065,u+.065,m-.065,m+.065,h,h+r),t(e.lanternPane,u-.11,u+.11,m-.11,m+.11,h+r-.16,h+r+.042),t(s,u-.133,u+.133,m-.133,m+.133,h+r+.04,h+r+.086),r>1){for(let p=0;p<9;p++){const l=.18-.017*p;t(s,u-l,u+l,m-l,m+l,h+r+.086+p*.02,h+r+.106+p*.02)}t(e.steel,u-.16,u+.16,m-.02,m+.086,h+2.28,h+2.39)}}}const gi=()=>At({key:"eva-pressed-clay",surface:D2+`
PS pilotSurface(vec3 wp,vec2 uv,vec3 n){
  PS s=newPS();
  vec2 p=uv-vec2(${vt(le.end)},0.);
  float fw=max(.0004,pfwidth(p));
  float face=floor(vPSeed+.5);
  bool porch=face==${vt(le.face.porch)};
  bool tread=face==${vt(le.face.tread)};
  float approach=smoothstep(${vt(le.blendStart)},${vt(le.end)},uv.x);
  float pitch=(porch||tread)?${vt(le.porch.pitch)}:${vt(le.clay.pitch)};
  if(!porch&&!tread) p=evaGrid(p,approach);
  Tile t=tileLattice(p,vec2(pitch),0.);
  float id=hash21(t.id);
  float fine=vnoise2(p*184.);
  float mottle=fbm2(p*4.2+id*12.);
  float joint=(porch||tread)?${vt(le.porch.halfJoint)}:mix(${vt(le.clay.halfJoint)},${vt(le.ramp.halfJoint)},approach);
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
  }else if(!tread && abs(uv.y)>${vt(le.clay.halfBand)} && (abs(uv.y)<=1. || (uv.x>=29.54 && uv.x<=30.82 && uv.y< -1.))){
    s.albedo=mix(mortar*(.64+.52*fine),s.albedo,approach);s.height=.002*fine;
  }
  s.ao=1.-.38*smoothstep(.84,1.,abs(uv.y))*(1.-step(1.001,abs(uv.y)));
  s.rough=.91-.24*clay+.09*mottle;
  return s;
}`}),wi=()=>At({key:"eva-lime",surface:`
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
}`}),Cc=()=>At({key:"eva-earth",surface:`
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
}`});function q5(e,o=1,t=!0){const n=new lo;n.name="W2",n.position.set(He.ox,0,He.oz),n.rotation.y=Math.atan2(-He.az,He.ax);const s=gi(),a=wi(),c=Cc(),i=new Map;function f(v){return i.has(v)||i.set(v,new _t),i.get(v)}function d(v,M,k,E,G,D,A){f(v).box(M,D,E,k,A,G)}function u(v,M,k,E,G,D=0,A=!1){const T=[M,...i1.filter(R=>R>M&&R<k),k];function I(R,W){return[R,ge(R)+D,W+(A?To(R):0)]}for(let R=1;R<T.length;R++){const W=T[R-1],q=T[R];f(v).quadUV(I(W,E),I(W,G),I(q,G),I(q,E),[W,E],[W,G],[q,G],[q,E])}}let m=0;for(const v of le.drains)u(s,m,v-le.drainHalfWidth,-1,1),u(e.ironBlack,v-le.drainHalfWidth,v+le.drainHalfWidth,-1,1),m=v+le.drainHalfWidth;u(s,m,Le,-1,1,0,!0);const h=v=>{const[M,k]=kt(He,...r0(Ro,le.ramp.end,-v));return[M,.5,k]};f(s).quadUV([Le,ge(Le),To(Le)-1],[Le,ge(Le),To(Le)+1],h(1.05),h(-1.05),[Le,-1],[Le,1],[Le+le.gate-le.ramp.end,1.05],[Le+le.gate-le.ramp.end,-1.05]),u(e.lawn,0,9.9,-6,-1,.07);for(const[v,M,k]of[[0,Xs,3.6],[In[1],5.95,3.6],[7.05,15.19,3.6],[15.19,18.9,4.63],[20.5,24.24,4.63]])u(c,v,M,1,k,.06);for(const[v,M,k]of[[5.95,7.05,3.6],[18.9,20.5,4.63]]){u(s,v,M,1,k);for(const E of[v-.11,M])d(a,E,E+.11,1.1,k,.25,ge(E)+.115)}u(s,20.78,23.61,-1.5,-1),u(s,11.45,16.3,-1.82,-1),u(s,9.9,11.45,-5.15,-1),d(a,9.79,9.9,-6,-1,.26,ge(9.9)+.12),u(c,9.9,11.45,-6,-5.15,.06),d(a,9.9,11.45,-5.25,-5.15,.26,.918),u(s,24.24,29.5,1,1.24),d(a,24.32,28.55,1.21,3.24,.3,.67);function r(v,M,k,E,G=2){d(a,v,M,k,E,0,ge((v+M)/2)+G)}r(2.9,3.12,3.6,10.1);for(const v of[6.5,10.84,15.19])r(v,v+.19,3.71,10.4,1.86);r(2.9,6.025,3.49,3.71),r(6.975,15.19,3.49,3.71),r(15.19,15.41,3.6,4.72),r(15.19,18.9,4.51,4.73),r(20.5,24.25,4.51,4.73),d(e.timber,6.025,6.975,3.58,3.67,.73,2.69),d(e.timber,18.9,20.5,4.54,4.65,.6,2.68),r(11.66,11.86,-6.35,-1.801,5.7),r(11.45,11.69,-6.2,-5.075),r(11.45,11.69,-4.125,-1.78),d(e.timber,11.54,11.64,-5.075,-4.125,.8,2.75),r(11.69,11.92,-3.52,-1.8,5.68),r(12.94,16.3,-3.52,-1.8,5.68),d(e.timberDark,11.92,12.94,-3.52,-1.96,.72,2.91),d(a,11.92,12.94,-3.52,-1.8,2.91,6.45),d(e.terracotta,11.92,12.94,-2,-1.77,.56,.78),r(16.3,20.78,-3.51,-1.5,5.65),r(23.61,29.54,-3.51,-1.49,5.72),d(a,20.78,23.61,-3.52,-1.49,3.66,6.31);for(const[v,M]of[[16.3,20.78],[23.61,29.54]]){d(e.painted,v,M,-1.5,-1,0,ge(v)+.29);const E=ge(v)+.29;d(c,v+.066,M-.066,-1.5+.01,-1.078,E,E+.022),d(a,v,M,-1.078,-.992,E,E+.067);for(const G of[v,M-.066])d(a,G,G+.066,-1.5,-1.078,E,E+.067)}r(29.54,29.68,-3.51,-1.8,5.77),r(32,34.2,-3.51,-2.27,5.77),d(a,29.68,32,-3.51,-1.8,3.13,6.31);function p(v,M,k,E,G,D,A=le.face.tread){const T=f(e.terracotta),I=[[v,D,k],[v,D,E],[M,D,E],[M,D,k]],R=I.map(([q,,_])=>[q,G,_]);T.quad(R[3],R[2],R[1],R[0]);for(let q=0;q<4;q++){const _=(q+1)%4;T.quad(R[q],R[_],I[_],I[q])}const W=f(s);W.seed=A,W.quadUV([v,D,k],[v,D,E],[M,D,E],[M,D,k],[v,k],[v,E],[M,E],[M,k]),W.seed=le.face.lane}p(29.68,32,-3.51,-1.8,.3,.82,le.face.porch),d(e.painted,29.68,30.82,-1.8,-1.25,.3,.68),d(e.painted,29.68,30.82,-1.8,-1.57,.68,.804),p(29.68,30.82,-1.57,-1.235,.68,.696),p(29.68,30.82,-1.8,-1.56,.804,.82);const l=(v,M)=>[v,ge(v)+M,To(v)-1],b=(v,M)=>[[30.82,M,-1.8],l(30.82,v),l(32,v),[32,M,-1.8]];io(f(e.painted),b(0,.805),0,.32);const y=i5();y.name="porch-mat",io(f(y),b(.015,.82),.015);for(const[v,M,k]of[[29.54,29.68,-1.81],[29.68,30.82,-1.25]]){const E=(D,A)=>[D,ge(D),A],G=D=>To(D)-1;f(s).quadUV(E(v,k),E(v,G(v)),E(M,G(M)),E(M,k),[v,k-To(v)],[v,-1],[M,-1],[M,k-To(M)])}function x(v,M,k,E,G,D){const A=(T,I)=>[T,ge(T)+G,I];io(f(D),[A(v,E),A(v,To(v)-1-k),A(M,To(M)-1-k),A(M,E)],0,.25)}const g=34.18,S=(v,M)=>[v,ge(v)+.19,M];x(32.08,g-.08,0,-2.27,.17,a),io(f(c),[S(32.08,-2.27),S(32.08,To(32.08)-1.081),S(g-.08,To(g-.08)-1.081),S(g-.08,-2.27)],.02);for(const v of[32,g-.08])x(v,v+.08,0,-2.27,.24,a);const z=(v,M)=>[v,ge(v)+.24,To(v)-1-M];io(f(a),[z(32.08,.081),z(32.08,0),z(g-.08,0),z(g-.08,.081)],.07),x(g,Le,0,-1.96,.17,a),r(34.18,Le,-2.32,-1.91,2.27);const w=Le-32.94;f(a).obox(32.94+w/2,.85,.985,-.1724,w*1.024,1,0,2.78),u(s,29.5,Le,1,1.5,0,!0),r(24.24,25.01,1.04,1.23,2.08),r(26.02,28.65,1.04,1.23,2.08),r(24.24,24.44,1.23,3.43,2.08),r(24.24,28.65,3.14,3.43,5.68),d(e.timberDark,25.01,26.02,1.14,1.24,.5,2.68),Ks(f(e.painted),Array.from({length:31},(v,M)=>{const k=24.82+M*.047,E=2.91-.31*(k-25.5)**2;return[[k,2.66,.98],[k,E,.98],[k,E,1.32],[k,2.66,1.32]]}));for(const v of[24.9,26.02])d(a,v,v+.11,.986,1.31,.32,2.69);for(const[v,M]of[[24.24,24.9],[26.13,28.42]])d(a,v,M,1.006,1.262,2.61,2.716);d(a,24.207,24.47,1.262,3.19,2.61,2.716),r(29.84,32.04,.99,3.43,5.68),d(a,28.65,29.84,1.04,3.42,3.01,6.26),d(e.timberDark,28.65,29.84,1.92,3.42,.45,3.01),d(e.painted,28.65,29.84,.93,1.96,.45,.71),d(e.painted,28.65,29.84,1.22,1.96,.71,.87),d(a,28.42,28.65,1.04,3.43,.42,6.26),d(e.timberDark,32.04,32.94,.61,3.42,.45,2.7),d(a,32.04,32.94,.46,3.42,2.7,6.26),d(e.terracotta,32.04,32.94,.43,.66,.4,.57),d(a,31.91,32.04,.46,1.02,.31,6.26),d(a,32.94,33.05,.44,1.03,.31,6.26),p(28.65,29.84,.918,1.23,.71,.725),p(28.65,29.84,1.216,1.96,.87,.885),D5(e,f,d),t&&ui(f,e,o);for(const[v,M]of i){const k=new $t(M.build(),v);k.name=v===s?"W2-clay":v===a?"W2-lime":v===c?"W2-earth":"W2-"+(Object.keys(e).find(E=>e[E]===v)??(v.name||"leaves")),k.castShadow=k.receiveShadow=!0,n.add(k)}return n}function G5(e,o){const t=new lo;t.name="W2-planting",t.position.set(He.ox,0,He.oz),t.rotation.y=Math.atan2(-He.az,He.ax);const n=new Map;ui(c=>(n.has(c)||n.set(c,new _t),n.get(c)),e,o);const s=new Set(Object.values(e)),a=Array.from(n,([c,i])=>{const f=new $t(i.build(),c);return f.name="W2-"+(Object.keys(e).find(d=>e[d]===c)??"leaves"),f.castShadow=f.receiveShadow=!0,t.add(f),f});return n.clear(),t.userData.dispose=()=>{t.removeFromParent();for(const c of a)c.geometry.dispose(),s.has(c.material)||c.material.dispose()},t}function Oa(e,o,t,n,s,a=s*.86){const[c,i]=r0(o,t,n);return{id:e,x:c,z:i,angle:Math.atan2(o.az,o.ax),along:s,across:a}}const{along:j1,across:B1}=to.pebbleMat,xi={id:"B0",lanes:Bo,rectangles:ho,mats:[Oa("walkway",Mt,(j1[0]+j1[1])/2,(B1[0]+B1[1])/2,(j1[1]-j1[0])/2,(B1[1]-B1[0])/2),Oa("inner",Te,4.85,0,.76),Oa("miguel",je,4.9,0,.8)]};function $a(e){return{value:new ko(e.ox,e.oz,e.ax,e.az)}}function R5(e){const o=Il(e);return{...o.uniforms,uElenaGrid:o.segment("B0","elena-north",0),uCervantesRise:o.segment("B0","cervantes",2),uEva:$a(Ro),uSouth:$a(Fe),uGateway:$a(Ne),uDeck:{value:new ko(Zt.x0,Zt.x1,Zt.z0,Zt.z1)}}}function os(e,o){const t=e.map(s=>s[0]),n=e.map(s=>s[1]);return{x0:Math.min(...t)-o,x1:Math.max(...t)+o,z0:Math.min(...n)-o,z1:Math.max(...n)+o}}function bi(e){return os(e.flatMap(({x0:o,x1:t,z0:n,z1:s})=>[[o,n],[t,s]]),0)}const qn={cervantes:Dc(0),west:ce(2,0),eva:pn(0),east:pn(Le),south:zn(0,0),alberto:ce(_s,0)},is=[{id:"B0",bounds:l1,joins:["cervantes","east","south","alberto"],surface:xi},{id:"E1",bounds:os([qn.alberto,ce(Vs,0)],6),joins:["alberto"]},{id:"W1",bounds:os([qn.west,qn.cervantes,ce(29,-2)],4),joins:["west","cervantes"]},{id:"D2",bounds:os([rs(-2,-2),rs(-2,10.5),rs(53,-2),rs(53,10.5),qn.west,qn.eva],3),joins:["west","eva"]},{id:"W2",bounds:os([qn.eva,qn.east],4),joins:["eva","east"]},{id:"MP2",bounds:os(Us.flatMap(({a:e,b:o,l:t,r:n,t:s,s:a})=>[zn(e,t),zn(e,s),zn(o,n),zn(o,a)]),4),joins:["south"]}],f1=bi(is.map(e=>e.bounds)),_5={x0:-245,x1:-75,z0:-35,z1:135},yi=bi([_5,cl,os([[f1.x0,f1.z0],[f1.x1,f1.z1]],12)]),W5=is.flatMap(e=>e.surface?[e.surface]:[]);function C5(e,o,t){const n=[{id:"W1",build:()=>Ol(o,t)},{id:"W2",build:()=>G5(o,t)}],s=new Set(is.map(c=>c.id));if(s.size!==is.length)throw Error("Duplicate section ID");for(const[c,[i,f]]of Object.entries(qn)){const d=is.filter(u=>u.joins.includes(c));if(d.length!==2||d.some(({bounds:u})=>i<u.x0||i>u.x1||f<u.z0||f>u.z1))throw Error("Unpaired or uncovered join "+c)}const a=n.map(({id:c,build:i})=>{if(!s.delete(c))throw Error("Unknown or duplicate garden "+c);const f=is.find(h=>h.id===c).bounds;let d;function u(){d==null||d.userData.dispose(),d=void 0}function m(h,r,p){const l=Math.hypot(Math.max(0,f.x0-h,h-f.x1),Math.max(0,f.z0-r,r-f.z1));if(!d&&l<=26)d=i(),e.add(d),d.updateWorldMatrix(!0,!0);else if(d&&l>(p?26:32))u();else return!1;return!0}return{update:m,release:u}});return{update(c,i,f=!1){let d=!1;for(const u of a)u.update(c,i,f)&&(d=!0);return d},dispose(){for(const c of a)c.release()}}}function L5(){const e=Uc.shadowmap_pars_fragment;if(e.includes("PILOT_PCSS"))return;const o=`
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
float getShadow(`,t=e.indexOf("float getShadow("),n=e.indexOf(`
	}`,t)+3;Uc.shadowmap_pars_fragment=e.slice(0,t)+o+e.slice(t+16,n)+`
#endif
`+e.slice(n)}function j5(e,o,t,n){const s=n??f1,a=n??yi,c=new s0((s.x0+s.x1)/2,2,(s.z0+s.z1)/2);e.target.position.copy(c),e.target.updateMatrixWorld();const i=c.clone().addScaledVector(o,200);e.position.copy(i),e.updateMatrixWorld();const f=e.shadow.camera;f.position.copy(i),f.lookAt(c),f.updateMatrixWorld(!0);const d=f.matrixWorldInverse.copy(f.matrixWorld).invert(),u=n?[n]:is.map(k=>k.bounds);let m=1/0,h=-1/0,r=1/0,p=-1/0;const l=new s0;for(const k of u)for(const E of[k.x0-3,k.x1+3])for(const G of[k.z0-3,k.z1+3])for(const D of[n?-4:-.5,8])l.set(E,D,G).applyMatrix4(d),m=Math.min(m,l.x),h=Math.max(h,l.x),r=Math.min(r,l.y),p=Math.max(p,l.y);let b=1/0,y=-1/0;for(const k of[a.x0,a.x1])for(const E of[a.z0,a.z1])for(const G of[n?-4:-1,14])l.set(k,G,E).applyMatrix4(d),b=Math.min(b,-l.z),y=Math.max(y,-l.z);f.left=m,f.right=h,f.bottom=r,f.top=p,f.near=Math.max(.5,b-5),f.far=y+5,f.updateProjectionMatrix();const x=h-m,g=p-r,S=t/Math.max(x,g),z=Math.min(t,Math.max(256,Math.ceil(x*S/64)*64)),w=Math.min(t,Math.max(256,Math.ceil(g*S/64)*64));e.shadow.mapSize.set(z,w),e.shadow.map&&(e.shadow.map.dispose(),e.shadow.map=null);const v=f.far-f.near,M=Math.max(x,g)/t;return e.shadow.bias=-.05/v,e.shadow.normalBias=M*2.6,e.shadow.radius=1,Vt.uPcss.value.set(v,M,2*Math.tan(.265*Math.PI/180),14),{range:v,texelM:M}}const pr="villacana-pilot-settings-v2";class mr{constructor(o={}){it(this,"value");it(this,"listeners",[]);let t={};try{t=JSON.parse(localStorage.getItem(pr)??"{}")}catch{}this.value={...sr,...t,...o},this.value.quality in jn||(this.value.quality=sr.quality)}set(o,t){if(this.value[o]!==t){this.value[o]=t;try{localStorage.setItem(pr,JSON.stringify(this.value))}catch{}for(const n of this.listeners)n(this.value,o)}}on(o){this.listeners.push(o)}static defaultQuality(o){return o?"performance":"balanced"}}async function B5(){const{scene:e}=await new Ni().loadAsync(P2("/models/plants/banana.glb"));return e.name="miguel-banana-1",e.position.set(Fn.x,Fn.soil-.012,Fn.z),e.rotation.y=Fn.turn*Math.PI/180,e.traverse(o=>{var s;if(!(o instanceof $t))return;const t=o.material,n=t.name==="banana-leaf";o.material=At({key:t.name,params:{side:_o,map:t.map,alphaTest:t.alphaTest},translucency:n,alphaTest:t.alphaTest,uniforms:{uAtlas:{value:t.map},uGlow:{value:t.emissiveMap??t.map}},surface:`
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
}`}),o.castShadow=o.receiveShadow=!0,(s=t.normalMap)==null||s.dispose(),o.material.addEventListener("dispose",()=>{var a;return(a=t.emissiveMap)==null?void 0:a.dispose()}),t.dispose()}),e}const d1=29.04,ds=Jt(eo.lane.to,[eo.lane.to[0]-eo.lane.from[0],eo.lane.to[1]-eo.lane.from[1]]),Mi=.0101,Ko=.742,F5=(e,o)=>r0(ds,-e+Mi*o,o);function N5(e,o){if(Math.abs(e-ds.ox)>2.1||Math.abs(o-ds.oz)>2.1)return!1;const[t,n]=kt(ds,e,o),s=-t+Mi*n;return Math.abs(n)>=1.43||Math.abs(s)>=1.43?!1:s<-.705||s>.705&&Math.abs(n)>.705}function V5(e){const o=(t,n,s,a)=>{const c=a.map(([i,f])=>F5(i,n*f));n<0&&c.reverse(),t.horizontal(c,s);for(let i=0;i<c.length;i++){const[f,d]=c[i],[u,m]=c[(i+1)%c.length];t.quad([f,-.012,d],[u,-.012,m],[u,s,m],[f,s,d])}};for(const t of[1,-1]){const n=t>0,s=n?5.91:1.67,a=n?7.34:1.81,c=Ko,i=.886,f=i-.006;o(e.painted,t,n?.5:.208,[[c,c],[s,c],[s,i],[i,i],[i,a],[c,a]]),n?o(e.coir,t,.385,[[f,f],[s,f],[s,2.09],[1.93,2.09],[1.93,a],[f,a]]):o(e.coir,t,.138,[[f,f],[s,f],[s,a],[f,a]])}}function U5(e){const[,o,t]=Bo.find(i=>i.id==="cervantes").pts,n=Jt(o,[t[0]-o[0],t[1]-o[1]]),s=(i,f,d,u,m,h,r)=>{const[p,l,b,y]=xe(n,f,d,-m,-u),x=([g,S],z)=>[g,z,S];i.quad(x(y,h),x(b,h),x(b,r),x(y,r)),i.quad(x(l,h),x(p,h),x(p,r),x(l,r)),i.horizontal([p,l,b,y],r)};s(e.stucco,.9,6,1.9,2.16,-.02,1.85),s(e.painted,.91,5.99,1.87,2.19,1.85,1.91),Lo(e.painted,n,1.85,.91,5.99,-1.9,-1.87),Lo(e.painted,n,1.85,.91,5.99,-2.19,-2.16),s(e.painted,.9,6,1.93,2.13,1.91,1.97),s(e.painted,1.8,5.1,.75,.87,0,.2);const[a,c]=r0(n,3.45,-1.385);e.coir.obox(a,c,n.ax,n.az,4.55,1.045,-.01,.138)}function H5(e){const o=new _t,t=(a,c,i,f,d,u)=>{const[m,h]=r0(ds,-(a+c)/2,(i+f)/2);o.obox(m,h,ds.ax,ds.az,c-a,f-i,d,u)};o.seed=-1,t(.768,1.205,-Ko,Ko,-.006,.0015),o.seed=0,t(.9,1.06,-Ko,Ko,.0015,.003),o.seed=1,t(.9,.914,-Ko,Ko,.003,.006),t(1.046,1.06,-Ko,Ko,.003,.006);for(let a=0;a<=49;a++){const c=(a-24.5)*.03;t(.914,1.046,Math.max(-Ko,c-.008),Math.min(Ko,c+.008),.003,.006)}const n=At({key:"elena-corner-drain",surface:`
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
}`}),s=new $t(o.build(),n);s.name="elena-corner-drain",s.receiveShadow=!0,e.add(s)}function Lo(e,o,t,n,s,a,c){e.horizontal(xe(o,n,s,a,c),t,!1)}function O5(e){const{from:o,to:t}=eo.lane,n=Jt(o,[t[0]-o[0],t[1]-o[1]]),s=(w,v,M,k,E,G,D)=>{const[A,T]=r0(n,(v+M)/2,(k+E)/2);w.obox(A,T,n.ax,n.az,M-v,E-k,G,D)},a=(w,v,M,[k,E,G,D],[A,T,I,R])=>{s(w,k,E,G,D,v,M),k<A&&Lo(w,n,v,k,A,G,D),T<E&&Lo(w,n,v,T,E,G,D),G<I&&Lo(w,n,v,A,T,G,I),R<D&&Lo(w,n,v,A,T,R,D)};s(e.stucco,19.46,19.68,-2.15,-.935,-.02,1.89),a(e.painted,1.89,1.96,[19.43,19.71,-2.19,-.915],[19.46,19.68,-2.15,-.935]);const{sill:c,height:i,width:f}=eo.gardenWindow,d=-1.5-f/2,u=-1.5+f/2,m=c+i;s(e.timberDark,19.675,19.715,d,u,c,m);for(let w=0;w<24;w++){const v=c+w*i/24;s(e.timberDark,19.713,19.73,d+.025,u-.025,v,v+i/24-.007),w>0&&Lo(e.timberDark,n,v,19.715,19.73,d+.025,u-.025)}s(e.painted,19.66,19.84,d-.045,u+.045,c-.075,c-.021),Lo(e.painted,n,c-.075,19.68,19.84,d-.045,u+.045),a(e.terra,c-.021,c+.005,[19.66,19.855,d-.053,u+.053],[19.66,19.84,d-.045,u+.045]);for(let w=0;w<=6;w++){const v=d+.02+w*(f-.04)/6;s(e.ironG,19.782,19.802,v-.009,v+.009,c,m)}for(const w of[c+.05,m-.055]){s(e.ironG,19.798,19.822,d,u,w,w+.023);for(const v of[d+.02,u-.02])s(e.ironG,19.672,19.8,v-.012,v+.012,w,w+.023)}const h=r0(n,18.55,1.16),r=r0(n,19.55,.819),p=r[0]-h[0],l=r[1]-h[1],b=Math.hypot(p,l);e.painted.obox((h[0]+r[0])/2,(h[1]+r[1])/2,p/b,l/b,b,.119,0,.202),s(e.painted,19.985,20.099,.826,1.11,0,.201),s(e.painted,19.95,20.431,1.043,1.43,1.679,1.741),Lo(e.painted,n,1.679,19.95,20.431,1.043,1.43),s(e.ironB,19.73,19.83,1.36,1.406,2.12,2.435),s(e.ironB,19.76,19.8,.947,1.377,2.364,2.395);const y=(w,v,M,k,E)=>s(w,19.78-v,19.78+v,.954-k,.954+k,M,E);y(e.ironB,.081,2.04,.081,2.066),y(e.ironB,.129,2.292,.129,2.316),y(e.ironB,.032,2.36,.032,2.431);const x=(w,v,M,k,E,G)=>{const D=(A,T,I,R=0)=>{const W=A%4<2?1:-1,q=(A+1)%4<2?1:-1,[_,L]=r0(n,19.78+W*T-q*R,.954+q*T+W*R);return[_,I,L]};for(let A=0;A<4;A++)if(w.quad(D(A,M,v),D(A+1,M,v),D(A+1,E,k),D(A,E,k)),G)for(const T of[A,A+1]){const I=T===A?G:-G,R=D(T,M+.002,v),W=D(T,M+.002,v,I),q=D(T,E+.002,k,I),_=D(T,E+.002,k);I>0?e.ironB.quad(R,W,q,_):e.ironB.quad(W,R,_,q)}};x(e.ceramic,2.065,.072,2.294,.112,.012),x(e.ironB,2.315,.121,2.369,.03,0),e.coir.obox((h[0]+r[0])/2+.15*n.cx,(h[1]+r[1])/2+.15*n.cz,p/b,l/b,b,.18,0,.174),s(e.coir,19.51,19.994,.864,1.34,0,.175),s(e.stucco,10.655,10.855,2.38,2.58,-.02,2.01),a(e.painted,2.01,2.075,[10.625,10.885,2.37,2.58],[10.655,10.855,2.38,2.58]);const g=d1,S=(w,v,M,k,E,G,D)=>s(w,g+v,g+M,k,E,G,D);S(e.stucco,-.565,.565,1.925,2.415,1.81,2.565),S(e.painted,-.565,.565,1.925,2.04,.34,1.82),S(e.painted,-.63,.63,1.57,2.02,.055,.37),Lo(e.painted,n,.055,g-.63,g+.63,1.57,2.02),a(e.terra,.37,.405,[g-.657,g+.657,1.546,2.02],[g-.63,g+.63,1.57,2.02]),S(e.terra,-.475,.475,1.805,1.95,1.365,1.404),Lo(e.terra,n,1.365,g-.475,g+.475,1.805,1.925),Lo(e.stucco,n,1.81,g-.565,g+.565,2.04,2.415),a(e.painted,2.485,2.585,[g-.6,g+.6,1.79,2.41],[g-.565,g+.565,1.925,2.41]);for(const w of[.46,1.14,1.98,2.39]){S(e.ironG,-.557,.557,1.606,1.629,w,w+.018);for(const v of[-.548,.548])S(e.ironG,v-.01,v+.01,1.615,1.932,w,w+.018)}const z=(w,v,M)=>{const[k,E]=r0(n,g+w,v);return[k,M,E]};for(let w=0;w<11;w++){const v=(w-5)*.109,M=w%2===1,k=(G,D)=>{const A=M?20:1,T=(I,R)=>{const W=Math.PI*(4*I/A+R/2+.25);return z(v+.013*Math.cos(W),1.608+.013*Math.sin(W),G+(D-G)*I/A)};for(let I=0;I<A;I++)for(let R=0;R<4;R++)e.ironG.quad(T(I,R),T(I+1,R),T(I+1,R+1),T(I,R+1))};if(!M){k(.4,2.409);continue}k(.4,1.526),k(1.654,2.409);const E=(G,D,A)=>{const T=Math.PI*G/8;return z(v+(.045+D)*Math.cos(T),A,1.59+(.069+D)*Math.sin(T))};for(let G=0;G<16;G++){for(const D of[1.598,1.618]){const A=D===1.618?G:G+1,T=2*G+1-A;e.ironG.quad(E(A,.008,D),E(T,.008,D),E(T,-.008,D),E(A,-.008,D))}for(const D of[-.008,.008]){const A=D<0?G:G+1,T=2*G+1-A;e.ironG.quad(E(A,D,1.618),E(T,D,1.618),E(T,D,1.598),E(A,D,1.598))}}}V5(e),U5(e),s(e.stucco,32.965,33.115,2.045,2.335,-.02,1.84),s(e.painted,32.96,33.13,2.025,2.35,1.84,1.945),s(e.stucco,36.54,37.035,-2.695,-2.065,-.02,1.845),s(e.painted,36.53,37.065,-2.71,-2.04,1.845,1.965),s(e.stucco,36.855,37.165,-3.555,-3.45,-.02,1.855),s(e.painted,36.84,37.18,-3.56,-3.445,1.855,1.975)}function $5(e,o){const t=new _t,n=(c,i,f,d,u,m)=>{const[h,r]=r0(o,d1+c,(f+d)/2);t.obox(h,r,o.ax,o.az,i,d-f,u,m)};t.seed=-1,n(0,.88,1.896,1.95,1.4,2.425);for(const c of[-.22,.22]){t.seed=0;for(const i of[c-.194,c+.194])n(i,.044,1.853,1.904,1.403,2.43);for(const i of[1.403,1.889,2.377]){n(c,.35,1.852,1.905,i,i+.052);const f=d1+c;i>1.404&&Lo(t,o,i,f-.172,f+.172,1.852,1.896)}for(let i=0;i<22;i++){t.seed=1+i+(c>0?22:0);const f=1.456+.039*i+(i>=11?.052:0),d=(m,h,r)=>{const[p,l]=r0(o,d1+c+m*.174,1.852+h);return[p,f+r,l]},u=(m,h,r,p)=>t.quad(d(1,m,h),d(-1,m,h),d(-1,r,p),d(1,r,p));u(0,0,0,.007),u(0,.007,.003,.0115),u(.003,.0115,.048,.034),u(.048,.024,0,0)}}const s=At({key:"elena-grille-shutter",surface:`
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
}`}),a=new $t(t.build(),s);a.name="elena-grille-shutter",a.castShadow=a.receiveShadow=!0,e.add(a)}function Y5(e,o){const{from:t,to:n}=eo.lane,s=Jt(t,[n[0]-t[0],n[1]-t[1]]);$5(e,s),H5(e);const a=(S,z,w)=>{const[v,M]=r0(s,S,z);return new s0(v,w,M)},c=gt(2461),i=new _t,f=[],d=[],u=new s0(0,1,0),m=(S,z,w,v)=>{const M=z.clone().sub(S).normalize(),k=new s0(-s.cx,0,-s.cz).cross(M).normalize(),E=M.clone().cross(k),G=(T,I,R)=>{const W=R*Math.PI/3;return T.clone().addScaledVector(k,I*Math.cos(W)).addScaledVector(E,I*Math.sin(W)).toArray()},D=S.clone().addScaledVector(M,-w*.55),A=z.clone().addScaledVector(M,v*.55);for(let T=0;T<6;T++)i.quad(G(D,w,T),G(D,w,T+1),G(A,v,T+1),G(A,v,T))},h=(S,z)=>{m(S,z,.007,.002);for(let w=0;w<9;w++){const v=S.clone().lerp(z,.2+.1*w),M=w*2.4+c()*.5,k=new s0(Math.cos(M),c()-.53,Math.sin(M)).normalize(),E=new Un().setFromUnitVectors(u,k);E.multiply(new Un().setFromAxisAngle(u,c()*Math.PI));const G=.061+.047*c();f.push(new Xe().compose(v,E,new s0(G,G,G))),d.push(new Dt(.066,.147,.031).multiplyScalar(.58+c()*.83))}},r=(S,z,w)=>{const v=new $s(S),M=6*(S.length-1),k=v.getPoints(M),E=new s0(-s.cx,0,-s.cz),G=k.map((D,A)=>{const T=v.getTangent(A/M),I=E.clone().cross(T).normalize(),R=T.clone().cross(I),W=ee.lerp(z,w,A/M)*(1+.06*Math.cos(1.2*A));return Array.from({length:10},(q,_)=>{const L=_*Math.PI/5+.016*A,C=W*(1+.09*Math.cos(3*L+.13*A));return D.clone().addScaledVector(I,C*Math.cos(L)).addScaledVector(R,C*Math.sin(L)).toArray()})});for(let D=1;D<G.length;D++){const A=G[D-1],T=G[D];for(let I=0;I<10;I++)i.quad(A[I],A[(I+1)%10],T[(I+1)%10],T[I])}return k},p=a(28.33,1.875,1.015),l=r([a(28.28,1.83,0),a(28.29,1.87,.48),a(28.31,1.89,.82),p,a(28.43,1.84,1.19),a(28.47,1.79,1.36),a(28.46,1.81,1.58),a(28.41,1.84,1.74),a(28.34,1.87,1.88)],.064,.026),b=[r([p,a(28.27,1.89,1.14),a(28.2,1.87,1.23),a(28.03,1.85,1.26),a(27.79,1.82,1.39)],.044,.019),r([l[24],a(28.49,1.77,1.24),a(28.53,1.73,1.37)],.022,.006),r([l[48],a(28.23,1.86,1.93),a(28.06,1.85,2.04),a(27.94,1.82,2.18),a(27.81,1.81,2.42)],.029,.012),r([l[43],a(28.43,1.78,1.96),a(28.39,1.76,2.11),a(28.32,1.79,2.32)],.019,.005),r([l[17],a(28.33,1.78,.99),a(28.24,1.77,1.15)],.015,.005)];for(const S of b)for(let z=0;z<7;z++){const w=S[Math.round((S.length-1)*(.13+.14*z))],v=new s0((c()-.5)*.27,c()*.22-.075,(c()-.5)*.27);h(w,w.clone().add(v).addScaledVector(new s0(s.cx,0,s.cz),-.105))}for(let S=0;S<13;S++){const z=18.65+.1*S,w=Math.max(1.04,1.32-.341*(z-18.55)),v=a(z,w,.15),M=a(z,w,.35+c()*.09);m(v,M,.016,.011);for(let k=0;k<11;k++){const E=k*2.4+c()*.3,G=a(z+.105*Math.cos(E),w+.15*Math.sin(E),.43+c()*.21);h(v.clone().lerp(M,.35+.065*k),G)}}const y=new Vo;y.setAttribute("position",new be([0,0,0,-.28,.36,-.075,-.19,.69,-.06,0,1,-.2,.19,.69,-.06,.28,.36,-.075,0,.47,.015],3)),y.setAttribute("uv",new be([.5,0,0,.36,.16,.69,.5,1,.84,.69,1,.36,.5,.47],2)),y.setIndex([0,1,6,1,2,6,2,3,6,3,4,6,4,5,6,5,0,6]),y.computeVertexNormals();const x=new Ac(y,o.leaves,f.length);f.forEach((S,z)=>{x.setMatrixAt(z,S),x.setColorAt(z,d[z])});const g=new $t(i.build(),o.bark);g.name="elena-grille-cane",x.name="elena-grille-leaves";for(const S of[g,x])S.castShadow=S.receiveShadow=!0,e.add(S)}const X5=new Set(x1.map(e=>e.id)),Z5=new Set(["6465301UF1366N_part2","6465301UF1366N_part3","6465301UF1366N_part4","6465801UF1366N_part2","6465801UF1366N_part3"]),St=(e,o,t)=>[e,o,t],Pt=(e,o,t)=>new s0(e,o,t);function K5(){const e=At({key:"x3-plaster-clean",surface:`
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
}`});return e.name="x3-plaster-clean",e}function No(e){const o=[];for(const t of e){const n=o[o.length-1];(!n||Math.hypot(t[0]-n[0],t[1]-n[1])>.02)&&o.push([t[0],t[1]])}for(;o.length>1;){const t=o[0],n=o[o.length-1];if(Math.hypot(t[0]-n[0],t[1]-n[1])<=.02)o.pop();else break}return o}function Xo(e,o){return uo(e)>0===o?e:[...e].reverse()}function J5(e){if(e.length<3||e.length>10)return!1;let o=0;for(let t=0;t<e.length;t++){const n=e[t],s=e[(t+1)%e.length],a=e[(t+2)%e.length],c=(s[0]-n[0])*(a[1]-s[1])-(s[1]-n[1])*(a[0]-s[0]);if(Math.abs(c)<1e-4)continue;const i=c>0?1:-1;if(o===0)o=i;else if(o!==i)return!1}return o!==0}function en(e){let o=1/0;for(const[t,n]of e)o=Math.min(o,l0(t,n));return Number.isFinite(o)?o:-1}function v0(e,o,t,n,s,a,c,i,f,d=i){if(a<=1e-4||c<=1e-4||f<=i)return;const u=-s,m=n,h=a*.5,r=c*.5,p=(z,w)=>[o+n*z+u*w,t+s*z+m*w],l=p(-h,-r),b=p(h,-r),y=p(h,r),x=p(-h,r),g=i-d,S=(z,w)=>e.quad(St(z[0],i,z[1]),St(w[0],i,w[1]),St(w[0],f,w[1]),St(z[0],f,z[1]),0,g);S(b,l),S(y,b),S(x,y),S(l,x),e.quad(St(l[0],f,l[1]),St(x[0],f,x[1]),St(y[0],f,y[1]),St(b[0],f,b[1])),e.quad(St(b[0],i,b[1]),St(y[0],i,y[1]),St(x[0],i,x[1]),St(l[0],i,l[1]))}function ae(e,o,t,n,s,a,c=s,i=a,f=Math.min(s,c),d=e,u=e){const m=t[0]-o[0],h=t[1]-o[1],r=Math.hypot(m,h);if(r<.01||a<=s||i<=c)return;const p=m/r,b=-(h/r)*n*.5,y=p*n*.5,x=[o[0]-b,o[1]-y],g=[o[0]+b,o[1]+y],S=[t[0]-b,t[1]-y],z=[t[0]+b,t[1]+y],w=s-f,v=c-f;d.quadUV(St(S[0],c,S[1]),St(x[0],s,x[1]),St(x[0],a,x[1]),St(S[0],i,S[1]),[0,v],[r,w],[r,a-f],[0,i-f]),u.quadUV(St(g[0],s,g[1]),St(z[0],c,z[1]),St(z[0],i,z[1]),St(g[0],a,g[1]),[0,w],[r,v],[r,i-f],[0,a-f]),e.quadUV(St(x[0],s,x[1]),St(g[0],s,g[1]),St(g[0],a,g[1]),St(x[0],a,x[1]),[0,w],[n,w],[n,a-f],[0,a-f]),e.quadUV(St(z[0],c,z[1]),St(S[0],c,S[1]),St(S[0],i,S[1]),St(z[0],i,z[1]),[0,v],[n,v],[n,i-f],[0,i-f]),e.quad(St(x[0],a,x[1]),St(g[0],a,g[1]),St(z[0],i,z[1]),St(S[0],i,S[1])),e.quad(St(S[0],c,S[1]),St(z[0],c,z[1]),St(g[0],s,g[1]),St(x[0],s,x[1]))}function Me(e,o,t,n,s,a=s,c=.08){const i=t[0]-o[0],f=t[1]-o[1],d=Math.hypot(i,f);if(d<.01)return;const u=i/d,m=f/d,h=-m,r=u,p=.02,l=[o[0]-u*p,o[1]-m*p],b=[t[0]+u*p,t[1]+m*p],y=n*.5,x=n*.34,g=c*.42;Ks(e,[[St(l[0]-h*y,s,l[1]-r*y),St(l[0]-h*y,s+g,l[1]-r*y),St(l[0]+h*y,s+g,l[1]+r*y),St(l[0]+h*y,s,l[1]+r*y)],[St(b[0]-h*y,a,b[1]-r*y),St(b[0]-h*y,a+g,b[1]-r*y),St(b[0]+h*y,a+g,b[1]+r*y),St(b[0]+h*y,a,b[1]+r*y)]]),Ks(e,[[St(l[0]-h*y,s+g,l[1]-r*y),St(l[0]-h*x,s+c,l[1]-r*x),St(l[0]+h*x,s+c,l[1]+r*x),St(l[0]+h*y,s+g,l[1]+r*y)],[St(b[0]-h*y,a+g,b[1]-r*y),St(b[0]-h*x,a+c,b[1]-r*x),St(b[0]+h*x,a+c,b[1]+r*x),St(b[0]+h*y,a+g,b[1]+r*y)]])}function po(e,o,t,n,s,a=[],c=n){const i=No(t),f=uo(i);if(i.length<3||Math.abs(f)<.1||s<=n)return;const d=f>0?i:[...i].reverse(),u=a.map(No).filter(r=>r.length>=3&&Math.abs(uo(r))>.05).map(r=>uo(r)<0?r:[...r].reverse());o.horizontal(d,s,!0,void 0,u),e.horizontal(d,n,!1,void 0,u);const m=n-c,h=(r,p)=>{const b=uo(r)>0===p?r:[...r].reverse();for(let y=0;y<b.length;y++){const x=b[y],g=b[(y+1)%b.length];Math.hypot(g[0]-x[0],g[1]-x[1])<1e-4||e.quad(St(g[0],n,g[1]),St(x[0],n,x[1]),St(x[0],s,x[1]),St(g[0],s,g[1]),0,m)}};h(d,!0);for(const r of u)h(r,!1)}function Q5(e,o,t,n,s=[]){const a=No(t);if(a.length<3||Math.abs(uo(a))<.25)return;const c=Xo(a,!0),i=s.map(No).filter(f=>f.length>=3&&Math.abs(uo(f))>.1).map(f=>Xo(f,!1));for(let f=0;f<c.length;f++){const d=c[f],u=c[(f+1)%c.length],m=u[0]-d[0],h=u[1]-d[1],r=Math.hypot(m,h);if(r<.1)continue;const p=h/r,l=-m/r,b=(d[0]+u[0])*.5+p*.06,y=(d[1]+u[1])*.5+l*.06;v0(o,b,y,m/r,h/r,r+.16,.24,n-.06,n+.14)}if(i.length===0&&J5(c)){const[f,d]=vs(c),u=n+.12,m=n+.72,h=c.map(([p,l])=>[o0(p,f,.34),o0(l,d,.34)]),r=c.map(([p,l])=>{const b=p-f,y=l-d,x=Math.hypot(b,y)||1;return[p+b/x*.14,l+y/x*.14]});for(let p=0;p<c.length;p++){const l=(p+1)%c.length;e.quad(St(r[l][0],u,r[l][1]),St(r[p][0],u,r[p][1]),St(h[p][0],m,h[p][1]),St(h[l][0],m,h[l][1]))}e.horizontal(h,m,!0)}else po(e,e,c,n+.02,n+.24,i)}function vr(e,o,t,n,s,a,c,i,f,d,u,m=!0){const h=o(e.base.glass),r=o(e.base.timberDark),p=o(e.plaster);v0(h,t+c*.02,n+i*.02,s,a,d,.04,f+.04,f+u-.04),v0(r,t+c*.032,n+i*.032,s,a,d+.06,.05,f,f+.05),v0(r,t+c*.032,n+i*.032,s,a,d+.06,.05,f+u-.05,f+u);for(const l of[-.5,0,.5])v0(r,t+s*(l*d)+c*.035,n+a*(l*d)+i*.035,s,a,.045,.05,f+.04,f+u-.04);if(v0(p,t+c*.055,n+i*.055,s,a,d+.14,.11,f-.05,f+.01),m){const l=d*.44;for(const b of[-1,1]){const y=b*(d*.5+l*.5+.03);v0(r,t+s*y+c*.04,n+a*y+i*.04,s,a,l,.04,f+.02,f+u-.02)}}}function us(e,o,t,n,s,a,c,i,f,d,u,m,h=.035){v0(t(e),n+i*(h*.5),s+f*(h*.5),a,c,u+.05,h,d-m*.5-.025,d+m*.5+.025),v0(t(o),n+i*(h+.012),s+f*(h+.012),a,c,u,.024,d-m*.5,d+m*.5)}function Ye(e,o,t,n,s,a,c=s,i=a){const f=t[0]-o[0],d=t[1]-o[1],u=Math.hypot(f,d);if(u<.16)return;const m=a-.08,h=i-.08;if(m<=s+.05||h<=c+.05)return;const r=Math.min(.06,u*.15),p=f/u,l=d/u,b=[o[0]+p*r,o[1]+l*r],y=[t[0]-p*r,t[1]-l*r],x=Math.max(.02,n-.22);ae(e,b,y,x,s,m,c,h)}function gr(e,o){const t=No(e),n=Math.abs(uo(t));if(t.length<3||n<1)return null;const s=Xo(t,!0),a=s.length,c=[];for(let f=0;f<a;f++){const d=s[(f-1+a)%a],u=s[f],m=s[(f+1)%a],h=u[0]-d[0],r=u[1]-d[1],p=Math.hypot(h,r),l=m[0]-u[0],b=m[1]-u[1],y=Math.hypot(l,b);if(p<1e-4||y<1e-4)return null;const x=-r/p,g=h/p,S=-b/y,z=l/y,w=x+S,v=g+z,M=Math.hypot(w,v);if(M<.001)c.push([u[0]+x*o,u[1]+g*o]);else{const k=w/M,E=v/M,G=k*x+E*g,D=Ue(o/Math.max(.35,G),o*.5,o*2.4);c.push([u[0]+k*D,u[1]+E*D])}}if(uo(c)<Math.max(.25,n*.2))return null;for(const f of c)if(!Ce(f[0],f[1],s))return null;return c}function ps(e,o,t,n,s=.14){const a=n-.08;if(a<=t+.1)return;const c=gr(o,s)??gr(o,s*.65);if(c){po(e,e,c,t,a);return}const i=Xo(No(o),!0);for(let f=0;f<i.length;f++){const d=i[f],u=i[(f+1)%i.length],m=u[0]-d[0],h=u[1]-d[1],r=Math.hypot(m,h);if(r<.6)continue;const p=-h/r,l=m/r,b=m/r,y=h/r,x=[d[0]+b*.2+p*s,d[1]+y*.2+l*s],g=[u[0]-b*.2+p*s,u[1]-y*.2+l*s];Ce((x[0]+g[0])*.5,(x[1]+g[1])*.5,i)&&ae(e,x,g,.04,t,a)}}function t3(e,o,t,n,s,a,c,i){const f=Math.hypot(n,s)||1,d=n/f,m=s/f,h=-d,r=c*.5,p=i*.5,l=St(o-m*r,a-p,t-h*r),b=St(o+m*r,a-p,t+h*r),y=St(o+m*r,a+p,t+h*r),x=St(o-m*r,a+p,t-h*r);e.quadUV(l,b,y,x,[0,0],[1,0],[1,1],[0,1])}function Tn(e,o,t,n,s,a,c,i,f,d,u=.024,m,h=.025){const r=Math.hypot(a,c)||1,p=a/r,l=c/r,b=l,y=-p;if(m){const x=Math.max(.014,u-.004);v0(o(m),n+p*(x*.5+.002),s+l*(x*.5+.002),b,y,f+h*2,x,i-d*.5-h,i+d*.5+h)}t3(o(e.sign(t)),n+p*u,s+l*u,p,l,i,f,d)}function e3(e,o,t,n,s,a,c){const i=Math.hypot(s,a)||1,f=s/i,d=a/i,u=-d,m=f,h=o(e.base.ironBlack),r=o(e.base.timberDark),p=1.65;for(const l of[-.72,.72]){const b=t+u*l,y=n+m*l;v0(h,b+f*.2,y+d*.2,u,m,.055,.06,c-.06,c+.44),v0(h,b-f*.22,y-d*.22,u,m,.055,.06,c-.06,c+.44),v0(h,b-f*.01,y-d*.01,u,m,.05,.48,c+.41,c+.46),v0(h,b+f*.02,y+d*.02,u,m,.045,.42,c+.61,c+.65),v0(h,b+f*.2,y+d*.2,u,m,.045,.045,c+.44,c+.63),q0(h,Pt(b-f*.22,c+.42,y-d*.22),Pt(b-f*.31,c+.86,y-d*.31),.022,.018,6)}v0(h,t,n,u,m,p-.16,.04,c+.38,c+.42);for(const l of[.18,.06,-.06,-.18])v0(r,t+f*l,n+d*l,u,m,p,.085,c+.44,c+.475);for(const[l,b]of[[-.24,.56],[-.27,.69],[-.3,.82]])v0(r,t+f*l,n+d*l,u,m,p,.045,c+b-.04,c+b+.04)}function wr(e,o,t,n,s,a,c=1.36,i=1.02,f=1.32){const d=o(e.greyBin),u=o(e.base.ironBlack),m=o(e.base.steel),h=l0(t,n),r=-a,p=s,l=.1;for(const x of[-c*.38,c*.38])for(const g of[-i*.36,i*.36]){const S=t+s*x+r*g,z=n+a*x+p*g;v0(u,S,z,s,a,.18,.08,h-.01,h+l*2)}const b=h+l*1.8,y=h+f-.14;v0(d,t,n,s,a,c,i,b,y,h),v0(d,t,n,s,a,c+.08,i+.08,y-.08,y+.02,h);for(const x of[-c*.28,0,c*.28])v0(d,t+s*x,n+a*x,s,a,.06,i+.05,b+.08,y-.08,h);v0(u,t,n,s,a,c+.04,i+.04,y+.02,y+.12),v0(u,t,n,s,a,c-.08,i-.14,y+.12,h+f);for(const x of[-1,1])v0(m,t+s*(x*(c*.5+.05)),n+a*(x*(c*.5+.05)),s,a,.08,.08,y-.24,y-.16)}function o3(e,o,t,n,s,a,c,i,f,d,u){const m=o(e.plaster),h=o(e.base.glass),r=o(e.base.timberDark),p=o(e.base.ironGreen),l=d*.5,b=f+u-l,y=10;for(let g=0;g<y;g++){const S=-l+d*g/y,z=-l+d*(g+1)/y,w=(S+z)*.5,v=Math.sqrt(Math.max(0,l*l-w*w)),M=z-S+.004;v0(h,t+s*w+c*.02,n+a*w+i*.02,s,a,M,.04,f+.03,b+v);const k=l+.07,E=Math.sqrt(Math.max(0,k*k-w*w));v0(m,t+s*w+c*.04,n+a*w+i*.04,s,a,M+.01,.06,b+v,b+E)}v0(m,t+c*.06,n+i*.06,s,a,d+.2,.12,f-.07,f+.02);for(const g of[-1,1])v0(r,t+s*(g*(l+.02))+c*.03,n+a*(g*(l+.02))+i*.03,s,a,.05,.05,f,b);const x=.065;for(const g of[-.72,-.36,0,.36,.72]){const S=g*l,z=b+Math.sqrt(Math.max(0,l*l-S*S))-.02;q0(p,Pt(t+s*S+c*x,f+.01,n+a*S+i*x),Pt(t+s*S+c*x,z,n+a*S+i*x),.012,.012,6)}for(const g of[f+.35,b])q0(p,Pt(t-s*l+c*x,g,n-a*l+i*x),Pt(t+s*l+c*x,g,n+a*l+i*x),.012,.012,6)}function Is(e,o,t,n,s,a,c,i,f,d,u,m=.22){const h=o(e.plaster),r=o(e.base.glass),p=o(e.base.ironBlack),l=o(e.base.timberDark),b=d*.5,y=Math.min(b,u*m),x=f+u-y,g=10;for(let S=0;S<g;S++){const z=-b+d*S/g,w=-b+d*(S+1)/g,v=(z+w)*.5,M=w-z+.004,k=v/b,E=x+y*Math.sqrt(Math.max(0,1-k*k));v0(p,t+s*v+c*.018,n+a*v+i*.018,s,a,M,.036,f+.02,E),v0(r,t+s*v+c*.032,n+a*v+i*.032,s,a,M,.022,f+.05,E-.03);const G=b+.08,D=v/G,A=x+(y+.08)*Math.sqrt(Math.max(0,1-D*D));v0(h,t+s*v+c*.048,n+a*v+i*.048,s,a,M+.012,.08,E,A)}for(const S of[-1,1])v0(h,t+s*(S*(b+.045))+c*.042,n+a*(S*(b+.045))+i*.042,s,a,.09,.075,f,x+.02),v0(l,t+s*(S*(b-.02))+c*.038,n+a*(S*(b-.02))+i*.038,s,a,.036,.035,f+.03,x);v0(l,t+c*.04,n+i*.04,s,a,.036,.035,f+.03,f+u-.04),v0(h,t+c*.06,n+i*.06,s,a,d+.2,.12,f-.055,f+.015),v0(p,t+c*.04,n+i*.04,s,a,d+.14,.04,f-.075,f-.055)}function n3(e,o,t){const n=o(e.base.ironBlack),s=o(e.base.steel),[a,c]=mo.wall.points,i=Go(mo.wall.top),f=.26,d=Math.max(1,Math.round(Zr/12));for(let p=0;p<d;p++){const l=p/d,b=(p+1)/d,y=[o0(a[0],c[0],l),o0(a[1],c[1],l)],x=[o0(a[0],c[0],b),o0(a[1],c[1],b)],g=l0(y[0],y[1]),S=l0(x[0],x[1]),z=Math.min(g,S);ae(t,y,x,f,g-.3,i,S-.3,i,z),Me(t,y,x,f+.08,i,i,.09)}const u=zo.ax,m=zo.az,h=-zo.cx,r=-zo.cz;for(const p of[-2.5,-3.25,-4,-4.75,-5.5]){const[l,b]=Re(p,f*.5),x=l0(l,b)+.16,g=.24;v0(t,l+h*.01,b+r*.01,u,m,g+.07,.03,x-.035,x+g+.035),v0(n,l+h*.022,b+r*.022,u,m,g,.024,x,x+g);for(const S of[.33,.67])v0(s,l+h*.034,b+r*.034,u,m,g-.02,.014,x+g*S-.01,x+g*S+.01)}}function s3(e,o,t){const n=o(e.plaster),s=o(e.base.terracotta),a=mo.gatehouse.ring,[c,i]=vs(a),f=l0(c,i),d=en(a),u=f+mo.gatehouse.height;po(t,t,a,d-.3,u,[],f),ps(n,a,d-.3,u,.14);const m=Xo(No(a),!0);for(let h=0;h<m.length;h++){const r=m[h],p=m[(h+1)%m.length],l=p[0]-r[0],b=p[1]-r[1],y=Math.hypot(l,b),x=b/y,g=-l/y;v0(s,(r[0]+p[0])*.5+x*.05,(r[1]+p[1])*.5+g*.05,l/y,b/y,y+.16,.16,u-.14,u-.03),Me(t,r,p,.3,u,u,.1)}for(const h of Io.windows){const r=a[h.face[0]],p=a[h.face[1]],l=p[0]-r[0],b=p[1]-r[1],y=Math.hypot(l,b),x=l/y,g=b/y;let S=b/y,z=-l/y;const w=o0(r[0],p[0],h.along),v=o0(r[1],p[1],h.along);(w-c)*S+(v-i)*z<0&&(S=-S,z=-z),o3(e,o,w,v,x,g,S,z,f+h.sill,h.width,h.height)}{const h=Io.plaque,r=a[h.face[0]],p=a[h.face[1]],l=p[0]-r[0],b=p[1]-r[1],y=Math.hypot(l,b),x=l/y,g=b/y;let S=b/y,z=-l/y;const w=o0(r[0],p[0],h.along),v=o0(r[1],p[1],h.along);(w-c)*S+(v-i)*z<0&&(S=-S,z=-z),us(e.base.ceramicWhite,e.base.ceramicBlue,o,w,v,x,g,S,z,f+h.y,h.width,h.height)}for(const h of Io.wings){const r=h.from,p=h.to,l=l0(r[0],r[1]),b=l0(p[0],p[1]);ae(t,r,p,h.thickness,l-.3,l+h.heights[0],b-.3,b+h.heights[1],Math.min(l,b)),Me(t,r,p,h.thickness+.06,l+h.heights[0],b+h.heights[1],.07),Ye(n,r,p,h.thickness,l-.3,l+h.heights[0],b-.3,b+h.heights[1])}{const[h,r]=Io.plinth.at,[p,l]=Io.plinth.face,b=Math.hypot(p,l)||1,y=p/b,x=l/b,g=-x,S=y,z=l0(h,r),w=Io.plinth.width,v=Io.plinth.height,M=Io.plinth.depth;v0(t,h,r,g,S,w,M,z-.3,z+v,z),v0(n,h,r,g,S,w-.16,M-.16,z-.3,z+v-.06,z),v0(t,h,r,g,S,w+.08,M+.08,z+v,z+v+.06,z),Tn(e,o,"picasso",h+y*(M*.5),r+x*(M*.5),y,x,z+v-.21,1.14,.24,.02,e.base.ceramicWhite,.012)}{const h=Io.pillar,[r,p]=[-111.8,-64.1],[l,b]=h.face,y=Math.hypot(l,b)||1,x=l/y,g=b/y,S=-g,z=x,w=l0(r,p)+.22,v=.38,M=1.55;v0(n,r,p,S,z,v,v,w-.5,w+M,w),v0(n,r,p,S,z,v+.07,v+.07,w+M,w+M+.055,w);const k=r+x*(v*.5),E=p+g*(v*.5);us(e.base.ironBlack,e.base.ceramicWhite,o,k,E,S,z,x,g,w+M*.68,v*.72,.22,.018),us(e.base.ceramicWhite,e.disabledBlue,o,k,E,S,z,x,g,w+M*.48,v*.66,.13,.018)}{const h=[[-153,-43],[-138,-52],[-129,-57.1],[-121.6,-61.2],[-119.9,-62.28],[-118.4,-63.2],[-117.1,-64.15],[-115.8,-65.25],[-113.6,-66.3]];for(let D=0;D+1<h.length;D++){const A=h[D],T=h[D+1],I=l0(A[0],A[1]),R=l0(T[0],T[1]),W=I+2.05,q=R+2.05;ae(t,A,T,.26,I-.35,W,R-.35,q,Math.min(I,R)),Me(t,A,T,.32,W,q,.07),Ye(n,A,T,.26,I-.35,W,R-.35,q)}const r=Io.juanGrisMouth,[p,l]=r.plaque.face,b=-l,y=p,[x,g]=r.plaque.at,S=l0(x,g);Tn(e,o,"juangris",x+p*.13,g+l*.13,p,l,S+r.plaque.y+.14,r.plaque.width,r.plaque.height,.025,e.base.ceramicWhite,.012);const[z,w]=r.planter.at,v=l0(z,w);v0(t,z,w,b,y,r.planter.width,r.planter.depth,v-.25,v+r.planter.height,v),v0(o(e.base.soil),z,w,b,y,r.planter.width-.14,r.planter.depth-.14,v+r.planter.height-.04,v+r.planter.height+.02);const[M,k]=r.cctv.at,E=l0(M,k),G=o(e.base.steel);q0(G,Pt(M,E-.2,k),Pt(M,E+r.cctv.poleHeight+.6,k),.025,.022,8),v0(o(e.base.painted),M+p*.1,k+l*.1,b,y,.14,.16,E+r.cctv.poleHeight+.48,E+r.cctv.poleHeight+.6)}{const h=o(e.base.ironBlack),r=o(e.base.glass),p=[-108.34,-73.47],l=.918,b=-.397,y=-.397,x=-.918,g=-y,S=-x,z=(O,Y)=>[p[0]+l*O+y*Y,p[1]+b*O+x*Y],w=z(4,4.4),v=z(30.5,4.4),M=l0(w[0],w[1]),k=l0(v[0],v[1]);ae(t,w,v,.26,M-.7,M+1.25,k-.7,k+1.25,Math.min(M,k)),Me(t,w,v,.32,M+1.25,k+1.25,.06),Ye(n,w,v,.26,M-.7,M+1.25,k-.7,k+1.25);const E=z(17.5,11.05),G=l0(E[0],E[1]),D=24,A=8.5,T=7.4;v0(t,E[0],E[1],l,b,D,A,G-1,G+T,G),v0(n,E[0],E[1],l,b,D-.32,A-.32,G-1,G+T-.1,G);const I=z(17.5-D*.5,6.8),R=z(17.5+D*.5,6.8),W=z(17.5-D*.5,15.3),q=z(17.5+D*.5,15.3),_=G+T+.42;for(const[O,Y]of[[I,R],[R,q],[q,W],[W,I]])ae(t,O,Y,.3,G+T-.05,_),Me(t,O,Y,.38,_,_,.07);const L=z(25.2,11.4),C=T+1.35;v0(t,L[0],L[1],l,b,7.2,7.6,G+T-.2,G+C,G),v0(t,L[0],L[1],l,b,7.46,7.86,G+C,G+C+.08,G);const N=z(22.6,6.8),F=l0(N[0],N[1]);v0(h,N[0]+g*.03,N[1]+S*.03,l,b,2.35,.08,F-.05,F+2.55),v0(t,N[0]+g*.08,N[1]+S*.08,l,b,2.65,.14,F+2.55,F+2.75),v0(h,N[0]+g*.03,N[1]+S*.03,l,b,1.85,.08,F+3.45,F+5.75),v0(r,N[0]+g*.05,N[1]+S*.05,l,b,1.68,.04,F+3.5,F+5.68),v0(t,N[0]+g*.34,N[1]+S*.34,l,b,2.25,.68,F+3.28,F+3.45);const V=[N[0]-l*1.05+g*.62,N[1]-b*1.05+S*.62],U=[N[0]+l*1.05+g*.62,N[1]+b*1.05+S*.62];q0(h,Pt(V[0],F+4.42,V[1]),Pt(U[0],F+4.42,U[1]),.022,.022,6);for(let O=0;O<=6;O++){const Y=O/6,h0=o0(V[0],U[0],Y),y0=o0(V[1],U[1],Y);q0(h,Pt(h0,F+3.45,y0),Pt(h0,F+4.42,y0),.012,.012,5)}for(const O of[10.5,16.5]){const Y=z(O,6.8);Is(e,o,Y[0],Y[1],l,b,g,S,G+4.15,1.25,1.35,.16)}}}function a3(e,o,t){const n=o(e.plaster),s=o(e.binDado),a=o(e.concrete),c=o(e.base.timberGreen),i=o(e.base.ironGreen),f=o(e.base.ironBlack),d=o(e.base.steel),u=o(e.base.lifeRing),m=o(e.base.glass),h=o(e.base.painted),r=Ve.binYard,p=r.front[0],l=r.front[1],b=r.northEnd[1],y=r.southEnd[1],x=r.roadFace[0],g=r.roadFace[1],S=l0((p[0]+l[0])*.5,(p[1]+l[1])*.5),z=S+2.65,w=r.thickness;po(a,a,[p,l,b,x,g],S-.3,S+.02,[],S);{const[k,E]=Re(-11,-1.6),[G,D]=Re(-3,-1.6);ae(f,[k,E],[G,D],.12,S-.02,S+.03)}const M=(k,E,G)=>{const D=Math.hypot(E[0]-k[0],E[1]-k[1])||1;return[k[0]+(E[0]-k[0])*G/D,k[1]+(E[1]-k[1])*G/D]};{const k=Math.hypot(l[0]-p[0],l[1]-p[1]),E=(l[0]-p[0])/k,G=(l[1]-p[1])/k,D=G,A=-E,T=r.doorway.at-r.doorway.width*.5,I=r.doorway.at+r.doorway.width*.5,R=S+r.doorway.height,W=M(p,l,T),q=M(p,l,I);ae(t,p,W,w,S-.3,z,S-.3,z,S,t,s),ae(t,q,l,w,S-.3,z,S-.3,z,S,t,s),ae(t,W,q,w,R,z,R,z,S,t,s),Me(t,p,l,w+.06,z,z,.07),Ye(n,p,W,w,S-.3,z),Ye(n,q,l,w,S-.3,z),Ye(n,W,q,w,R,z);const _=M(p,l,r.doorway.at);v0(f,_[0],_[1],E,G,r.doorway.width,.08,S-.05,R);for(const C of[-1,1]){const N=C*(r.doorway.width*.25);v0(c,_[0]+E*N+D*.03,_[1]+G*N+A*.03,E,G,r.doorway.width*.48,.05,S+.02,R-.02),v0(d,_[0]+E*(C*.08)+D*.065,_[1]+G*(C*.08)+A*.065,E,G,.025,.035,S+.95,S+1.15)}const L=(C,N)=>{const[F,V]=M(p,l,C);return[F+D*(w*.5),V+A*(w*.5),S+N]};{const[C,N,F]=L(5.5,1.93);Tn(e,o,"rubbish",C,N,D,A,F,.72,.92,.026,e.base.steel,.018)}{const[C,N,F]=L(7.6,1.69);Tn(e,o,"moto-p",C,N,D,A,F,.54,.54,.022,e.base.ceramicWhite,.008)}{const[C,N,F]=L(8.9,1.28);v0(u,C+D*.09,N+A*.09,E,G,.37,.18,F-.38,F+.38),v0(m,C+D*.185,N+A*.185,E,G,.16,.02,F+.04,F+.24);const[V,U,O]=L(8.95,2.06);Tn(e,o,"extintor",V,U,D,A,O,.26,.34,.022,e.base.ceramicWhite,.008)}for(const C of[6.3,7.35,8.4]){const[N,F]=M(p,l,C),V=l0(N,F),U=.76,O=.16,Y=N+D*(w*.5),h0=F+A*(w*.5);v0(f,Y+D*.009,h0+A*.009,E,G,U,.02,V+.005,V+O),v0(t,Y+D*.02,h0+A*.02,E,G,U+.16,.032,V+O,V+O+.04);for(const y0 of[-1,1])v0(t,Y+E*(y0*(U*.5+.045))+D*.02,h0+G*(y0*(U*.5+.045))+A*.02,E,G,.09,.032,V-.02,V+O+.04)}{const[C,N,F]=L(3.24,1.97);v0(h,C+D*.06,N+A*.06,E,G,.3,.12,F-.23,F+.23),v0(u,C+D*.115,N+A*.115,E,G,.2,.02,F-.15,F+.15)}{const[C,N]=M(p,l,9.1);v0(t,C+D*(w*.5+.25),N+A*(w*.5+.25),E,G,1,.5,S-.25,S+.45,S),v0(o(e.base.soil),C+D*(w*.5+.25),N+A*(w*.5+.25),E,G,.86,.36,S+.41,S+.46)}}{const k=Math.min(l0(l[0],l[1]),l0(b[0],b[1]));ae(t,l,b,w,k-.3,z,k-.3,z,S,t,s),Me(t,l,b,w+.06,z,z,.07),Ye(n,l,b,w,k-.3,z)}{const k=l0(p[0],p[1]),E=l0(y[0],y[1]);ae(t,p,y,w,k-.3,z,E-.3,z,S,s,t),Me(t,p,y,w+.06,z,z,.07),Ye(n,p,y,w,k-.3,z,E-.3,z)}{const k=x[0]-b[0],E=x[1]-b[1],G=Math.hypot(k,E),D=k/G,A=E/G,T=-A,I=D,R=[b[0]+T*.16,b[1]+I*.16],W=[x[0]+T*.16,x[1]+I*.16];ae(s,R,W,.06,S-.05,Math.min(z,Go(mo.wall.top)),S-.05,Math.min(z,Go(mo.wall.top)),S,s,s);const[q,_]=Re(-.75,-.2);us(e.base.ironBlack,e.base.ceramicWhite,o,q,_,D,A,T,I,S+1.45,.7,.68)}{const k=Math.hypot(g[0]-x[0],g[1]-x[1]),E=(g[0]-x[0])/k,G=(g[1]-x[1])/k,D=G,A=-E,T=Math.min(l0(x[0],x[1]),l0(g[0],g[1])),I=r.streetDoor,R=Math.max(.02,I.at-I.width*.5),W=Math.min(k-.02,I.at+I.width*.5),q=M(x,g,R),_=M(x,g,W),L=T+I.height;R>.05&&(ae(t,x,q,w,T-.3,z,T-.3,z,S,t,s),Ye(n,x,q,w,T-.3,z)),k-W>.05&&(ae(t,_,g,w,T-.3,z,T-.3,z,S,t,s),Ye(n,_,g,w,T-.3,z)),ae(t,q,_,w,L,z,L,z,S,t,s),Me(t,x,g,w+.06,z,z,.07),Ye(n,q,_,w,L,z);const C=M(x,g,I.at);v0(f,C[0],C[1],E,G,I.width,.08,T-.05,L),v0(c,C[0]+D*(w*.5+.04),C[1]+A*(w*.5+.04),E,G,I.width+.1,.06,T+.02,L+.02);for(let U=-3;U<=3;U++){const O=U*(I.width/7);v0(i,C[0]+E*O+D*(w*.5+.075),C[1]+G*O+A*(w*.5+.075),E,G,.03,.018,T+.04,L)}const N=[x[0]-E*1.65+D*(w*.5+.09),x[1]-G*1.65+A*(w*.5+.09)],F=[g[0]-E*.35+D*(w*.5+.09),g[1]-G*.35+A*(w*.5+.09)];ae(f,N,F,.14,L+.02,L+.14);for(const U of[-.52,.52])v0(d,C[0]+E*U+D*(w*.5+.08),C[1]+G*U+A*(w*.5+.08),E,G,.09,.08,L-.04,L+.09);const V=M(x,g,1.9);v0(h,V[0]+D*(w*.5+.04),V[1]+A*(w*.5+.04),E,G,.14,.08,T+1.15,T+1.38),v0(f,V[0]+D*(w*.5+.07),V[1]+A*(w*.5+.07),E,G,.16,.14,T+2.38,T+2.52)}{const k=p,E=[-41.6,30.35],G=l0(k[0],k[1]),D=l0(E[0],E[1]),A=2.05,T=1.55;ae(t,k,E,.24,G-.3,G+A,D-.3,D+T,Math.min(G,D)),Me(t,k,E,.3,G+A,D+T,.07),Ye(n,k,E,.24,G-.3,G+A,D-.3,D+T);const I=E[0]-k[0],R=E[1]-k[1],W=Math.hypot(I,R),q=I/W,_=R/W,L=-_,C=q,N=o(e.base.pot),F=o(e.base.soil),V=o(e.leaf);V.seed=.65;for(let U=0;U<5;U++){const O=.14+U*.18,Y=o0(k[0],E[0],O)+L*.2,h0=o0(k[1],E[1],O)+C*.2,m0=l0(Y,h0)+1.05+U%2*.26;v0(N,Y,h0,q,_,.2,.16,m0-.16,m0-.04),v0(N,Y,h0,q,_,.26,.2,m0-.04,m0+.06),v0(F,Y,h0,q,_,.21,.15,m0+.04,m0+.08),v0(V,Y+L*.02,h0+C*.02,q,_,.24,.18,m0+.07,m0+.24)}}}function c3(e,o,t){const n=o(e.plaster),s=o(e.base.roof),a=o(e.maroonMetal),c=o(e.base.ironBlack),i=o(e.base.ironGreen),f=o(e.greyBin),d=o(e.base.steel),u=o(e.base.timberDark),m=o(e.base.timberBench),h=o(e.base.painted),r=Ve.recess.points,p=Go(Ve.recess.top);for(let l=0;l+1<r.length;l++){const b=r[l],y=r[l+1],x=l0(b[0],b[1]),g=l0(y[0],y[1]);ae(t,b,y,Ve.recess.thickness,x-.3,p,g-.3,p,Math.min(x,g)),Me(t,b,y,Ve.recess.thickness+.06,p,p,.07)}{const l=r[0],b=r[1],y=b[0]-l[0],x=b[1]-l[1],g=Math.hypot(y,x),S=y/g,z=x/g,w=z,v=-S,M=[l[0]+S*.65+w*.34,l[1]+z*.65+v*.34],k=[b[0]-S*.75+w*.34,b[1]-z*.75+v*.34],E=l0(M[0],M[1])+.12,G=l0(k[0],k[1])+.12,D=.44;ae(t,M,k,.42,E-.3,E+D,G-.3,G+D,Math.min(E,G)),Me(t,M,k,.5,E+D,G+D,.07),Ye(n,M,k,.42,E-.3,E+D,G-.3,G+D);for(const A of[.16,.22]){const T=l[0]+S*.155+w*A,I=l[1]+z*.155+v*A;q0(h,Pt(T,E-.1,I),Pt(T,p-.04,I),.02,.02,8)}}{const l=Ve.buildings[0],b=l.ring,y=Go(l.top),x=en(b),[g,S]=vs(b),z=l0(g,S)+.12;po(n,n,b,x-.3,y,[],z);const w=Xo(No(b),!0),v=w.map(([O,Y])=>{const h0=O-g,y0=Y-S,m0=Math.hypot(h0,y0)||1;return[O+h0/m0*.18,Y+y0/m0*.18]}),M=w.map(([O,Y])=>[o0(O,g,.32),o0(Y,S,.32)]);po(s,s,v,y-.06,y+.05);for(let O=0;O<v.length;O++){const Y=(O+1)%v.length;s.quad(St(v[Y][0],y+.05,v[Y][1]),St(v[O][0],y+.05,v[O][1]),St(M[O][0],y+.24,M[O][1]),St(M[Y][0],y+.24,M[Y][1]))}s.horizontal(M,y+.24,!0);const k=b[3],E=b[2],G=E[0]-k[0],D=E[1]-k[1],A=Math.hypot(G,D),T=G/A,I=D/A,R=I,W=-T,q=Math.min(l0(k[0],k[1]),l0(E[0],E[1]))+.12,_=(O,Y,h0,y0)=>{const m0=k[0]+T*O,G0=k[1]+I*O,B0=Math.min(q+h0,y-.16);v0(c,m0+R*.02,G0+W*.02,T,I,Y+.08,.05,q,B0+.04,q),v0(a,m0+R*.036,G0+W*.036,T,I,Y,.04,q+.02,B0,q),y0&&v0(c,m0+R*.058,G0+W*.058,T,I,.03,.02,q+.02,B0),us(e.base.ironBlack,e.yellowBin,o,m0+T*(Y*.26)+R*.055,G0+I*(Y*.26)+W*.055,T,I,R,W,(q+B0)*.56,.18,.22,.018)};_(1.42,1.78,2.04,!0),_(3.38,.94,1.88,!1);const L=b[0],C=b[1],N=1.15,F=8,V=[.06,.35,.65,.94],U=[];for(const O of V){const Y=[o0(k[0],E[0],O),o0(k[1],E[1],O)],h0=[o0(L[0],C[0],O),o0(L[1],C[1],O)],y0=[];for(let m0=0;m0<=F;m0++){const G0=m0/F,B0=y+.1+Math.sin(G0*Math.PI)*N;y0.push(Pt(o0(Y[0],h0[0],G0),B0,o0(Y[1],h0[1],G0)))}U.push(y0);for(let m0=0;m0<F;m0++)q0(i,y0[m0],y0[m0+1],.018,.018,6)}for(let O=1;O<F;O++)for(let Y=0;Y+1<U.length;Y++)q0(i,U[Y][O],U[Y+1][O],.01,.01,5)}{const[l,b]=Ve.serviceGate.points,y=Math.min(l0(l[0],l[1]),l0(b[0],b[1]))+.12,x=y+Ve.serviceGate.height,g=b[0]-l[0],S=b[1]-l[1],z=Math.hypot(g,S),w=g/z,v=S/z,M=v,k=-w,E=(l[0]+b[0])*.5,G=(l[1]+b[1])*.5;v0(f,E,G,w,v,z,.08,y-.2,x),v0(c,E+M*.045,G+k*.045,w,v,.035,.025,y,x),v0(d,E+M*.045,G+k*.045,w,v,z+.06,.03,x-.05,x+.02)}{const l=Ve.buildings[1],b=l.ring,y=Go(l.top),x=en(b),[g,S]=vs(b),z=l0(g,S)+.12;po(n,n,b,x-.3,y,[],z);const w=Xo(No(b),!0);for(let q=0;q<w.length;q++)Me(n,w[q],w[(q+1)%w.length],.24,y,y,.06);const v=b[3],M=b[2],k=M[0]-v[0],E=M[1]-v[1],G=Math.hypot(k,E),D=k/G,A=E/G,T=A,I=-D,R=(v[0]+M[0])*.5,W=(v[1]+M[1])*.5;v0(c,R+T*.02,W+I*.02,D,A,.86,.04,z+.4,y-.25),v0(f,R+T*.036,W+I*.036,D,A,.78,.03,z+.44,y-.29)}{const[l,b]=Ve.slattedGate.points,y=l0(l[0],l[1]),x=l0(b[0],b[1]),g=Ve.slattedGate.height,S=b[0]-l[0],z=b[1]-l[1],w=Math.hypot(S,z),v=S/w,M=z/w,k=M,E=-v;ae(u,l,b,.08,y-.3,y+g,x-.3,x+g);const G=4;for(let A=0;A<=G;A++){const T=A/G,I=o0(l[0],b[0],T),R=o0(l[1],b[1],T),W=o0(y,x,T);v0(c,I,R,v,M,.09,.14,W-.3,W+g+.04)}const D=15;for(let A=0;A<D;A++){const T=.12+A/D*(g-.2),I=[l[0]+k*.055,l[1]+E*.055],R=[b[0]+k*.055,b[1]+E*.055];ae(m,I,R,.03,y+T,y+T+.09,x+T,x+T+.09)}}}function r3(e,o,t){const n=o(e.plaster),s=o(e.base.roof),a=o(e.base.terracotta),c=o(e.sandstone),i=o(e.concrete),f=o(e.base.ironBlack),d=o(e.base.ironGreen),u=o(e.base.steel),m=o(e.base.glass),h=o(e.base.timberDark),r=o(e.breezeBlock),p=Sc.buildings,l=z=>p.find(w=>w.id===z),b=Ve.hotelWing.ring,y=Go(Ve.hotelWing.top),x=en(b);po(t,s,b,x-.35,y,[],x),ps(n,b,x-.35,y,.14);{const z=b[2],w=b[1],v=w[0]-z[0],M=w[1]-z[1],k=Math.hypot(v,M),E=v/k,G=M/k,D=-G,A=E;v0(a,(z[0]+w[0])*.5+D*.08,(z[1]+w[1])*.5+A*.08,E,G,k+.2,.24,y-.14,y+.08);{const W=[z[0]+E*6+D*.14,z[1]+G*6+A*.14],q=[z[0]+E*27+D*.14,z[1]+G*27+A*.14],_=l0(W[0],W[1]),L=l0(q[0],q[1]);ae(c,W,q,.26,_-.3,_+.72,L-.3,L+.72,Math.min(_,L)),Me(i,W,q,.32,_+.72,L+.72,.05)}const T=Da.features.find(W=>W.id==="picasso-stone-plinth");if(T){const[W,q]=T.points,_=l0(W[0],W[1]),L=l0(q[0],q[1]);ae(c,W,q,.24,_-.3,_+T.height,L-.3,L+T.height,Math.min(_,L)),Me(i,W,q,.3,_+T.height,L+T.height,.05)}{const W=Da.ramp.ring,q=en(W),_=q+Da.ramp.rise,L=W[0],C=W[1],N=W[3],F=4;for(let O=0;O<F;O++){const Y=O/F,h0=(O+1)/F,y0=o0(q+.16,_,h0),m0=[o0(L[0],C[0],Y),o0(L[1],C[1],Y)],G0=[o0(L[0],C[0],h0),o0(L[1],C[1],h0)],B0=[o0(N[0],W[2][0],h0),o0(N[1],W[2][1],h0)],N0=[o0(N[0],W[2][0],Y),o0(N[1],W[2][1],Y)];io(i,[St(m0[0],y0,m0[1]),St(N0[0],y0,N0[1]),St(B0[0],y0,B0[1]),St(G0[0],y0,G0[1])],0,q-.25)}const V=Pt(L[0],q+.96,L[1]),U=Pt(C[0],_+.96,C[1]);q0(f,V,U,.02,.02,8),q0(f,Pt(L[0],q+.52,L[1]),Pt(C[0],_+.52,C[1]),.014,.014,6);for(let O=0;O<=3;O++){const Y=O/3,h0=o0(L[0],C[0],Y),y0=o0(L[1],C[1],Y),m0=o0(q,_,Y);q0(f,Pt(h0,m0-.1,y0),Pt(h0,m0+.96,y0),.018,.018,6)}}const I=A,R=-D;for(const W of[10,13.8,17.6,21.4,25.2,29,32.8,36.6]){const q=z[0]+E*W,_=z[1]+G*W,L=y-1.06,C=1.65,N=1.1,F=C*.5,V=N*.5;v0(t,q+D*.032,_+A*.032,E,G,C+.14,.06,L+V,L+V+.055),v0(t,q+D*.032,_+A*.032,E,G,C+.14,.06,L-V-.055,L-V);for(const Y of[-1,1])v0(t,q+E*(Y*(F+.035))+D*.032,_+G*(Y*(F+.035))+A*.032,E,G,.07,.06,L-V,L+V);const U=q+D*.024,O=_+A*.024;r.quadUV(St(U-I*F,L-V,O-R*F),St(U+I*F,L-V,O+R*F),St(U+I*F,L+V,O+R*F),St(U-I*F,L+V,O-R*F),[0,0],[C,0],[C,N],[0,N])}{const _=l0(-18.6,36.2),L=5.25;v0(i,-18.6,36.2,E,G,.34,.34,_-.2,_+.18),q0(d,Pt(-18.6,_+.14,36.2),Pt(-18.6,_+1.4,36.2),.07,.056,8),q0(u,Pt(-18.6,_+1.38,36.2),Pt(-18.6,_+L,36.2),.054,.038,8);const C=Pt(-18.6+D*.85,_+L+.24,36.2+A*.85);q0(u,Pt(-18.6,_+L-.06,36.2),C,.024,.018,6),v0(f,C.x+D*.14,C.z+A*.14,E,G,.22,.36,C.y-.04,C.y+.06),v0(o(e.base.ceramicWhite),C.x+D*.14,C.z+A*.14,E,G,.16,.26,C.y-.06,C.y-.035)}}const g=l("6465301UF1366N_part2");if(g){const z=g.ring,w=en(z),v=Go(3.15);po(t,t,z,w-.35,v,[],w),ps(n,z,w-.35,v,.14);const M=Xo(No(z),!0),[k,E]=vs(M),G=M.map(([T,I])=>{const R=T-k,W=I-E,q=Math.hypot(R,W)||1;return[T+R/q*.34,I+W/q*.34]});po(t,i,G,v-.18,v+.06);const D=z[7],A=z[0];q0(u,Pt(D[0],v+.95,D[1]),Pt(A[0],v+.95,A[1]),.02,.02,6);for(let T=0;T<=5;T++){const I=T/5,R=o0(D[0],A[0],I),W=o0(D[1],A[1],I);q0(u,Pt(R,v,W),Pt(R,v+.95,W),.016,.016,6)}if(M.length>=4){const T=M[2],I=M[3],R=I[0]-T[0],W=I[1]-T[1],q=Math.hypot(R,W)||1,_=R/q,L=W/q,C=W/q,N=-R/q;{const F=o0(T[0],I[0],.35),V=o0(T[1],I[1],.35),U=l0(F,V),O=1.56,Y=2.08;v0(f,F+C*.018,V+N*.018,_,L,O+.08,.036,U-.05,U+Y+.04),v0(u,F+C*.032,V+N*.032,_,L,O,.032,U+.01,U+Y-.01);const h0=11;for(let y0=0;y0<h0;y0++){const m0=o0(-O*.46,O*.46,y0/(h0-1));v0(y0%2===0?o(e.base.painted):u,F+_*m0+C*.052,V+L*m0+N*.052,_,L,.045,.016,U+.03,U+Y-.03)}v0(f,F+C*.058,V+N*.058,_,L,.024,.016,U+.02,U+Y-.02),v0(f,F+_*.08+C*.068,V+L*.08+N*.068,_,L,.035,.03,U+.96,U+1.12)}{const F=o0(T[0],I[0],.78),V=o0(T[1],I[1],.78),U=l0(F,V),O=.72,Y=.86,h0=U+.52;v0(f,F+C*.018,V+N*.018,_,L,O+.05,.034,h0-.025,h0+Y+.025);for(let y0=0;y0<9;y0++){const m0=o0(h0+.05,h0+Y-.05,y0/8);v0(u,F+C*.038,V+N*.038,_,L,O-.02,.022,m0-.018,m0+.018)}}}{const T=zo.ax,I=zo.az;wr(e,o,-10.1,49.2,T,I,1.38,1.04,1.34),wr(e,o,-9.1,50.6,T,I,1.38,1.04,1.34)}}const S=l("6465301UF1366N_part4");if(S){const z=S.ring,w=en(z),v=Go(12.8);po(t,i,z,w-.4,v,[],w),ps(n,z,w-.4,v,.16);const M=Xo(No(z),!0);for(let R=0;R<M.length;R++){const W=M[R],q=M[(R+1)%M.length];ae(t,W,q,.32,v-.05,v+.55),Me(a,W,q,.4,v+.55,v+.55,.08)}const k=(R,W,q,_,L,C)=>{const N=W[0]-R[0],F=W[1]-R[1],V=Math.hypot(N,F),U=N/V,O=F/V,Y=[Go(4.1),Go(6.95),Go(9.8)],h0=(V-1.6)/L;for(const G0 of Y){const B0=(R[0]+W[0])*.5+q*(C*.5),N0=(R[1]+W[1])*.5+_*(C*.5);v0(t,B0,N0,U,O,V-.25,C,G0-.24,G0),v0(i,B0,N0,U,O,V-.4,C-.08,G0-.27,G0-.235);const ct=G0+.09,w0=G0+1.04,st=R[0]+U*.3+q*(C-.06),lt=R[1]+O*.3+_*(C-.06),E0=W[0]-U*.3+q*(C-.06),x0=W[1]-O*.3+_*(C-.06);q0(u,Pt(st,w0,lt),Pt(E0,w0,x0),.024,.024,6),q0(u,Pt(st,ct,lt),Pt(E0,ct,x0),.016,.016,6);const ht=Math.floor((V-.6)/.28);for(let Y0=0;Y0<=ht;Y0++){const W0=Y0/ht,Q0=o0(st,E0,W0),L0=o0(lt,x0,W0),H=Y0%12===0?.02:.01;q0(u,Pt(Q0,G0,L0),Pt(Q0,w0,L0),H,H,4)}for(let Y0=0;Y0<=L;Y0++){const W0=.8+Y0*h0,Q0=R[0]+U*W0+q*(C*.48),L0=R[1]+O*W0+_*(C*.48);if(v0(t,Q0,L0,U,O,.2,C*.94,G0,G0+2.68),v0(n,Q0,L0,U,O,.05,C*.75,G0+.06,G0+2.55),Y0<L){const H=.8+(Y0+.5)*h0,X=R[0]+U*H,K=R[1]+O*H,e0=h0*.74;v0(i,X+q*.018,K+_*.018,U,O,h0-.22,.035,G0,G0+2.64),v0(f,X+q*.032,K+_*.032,U,O,e0+.04,.04,G0+.01,G0+2.24),v0(m,X+q*.056,K+_*.056,U,O,e0-.04,.025,G0+.04,G0+2.19),v0(h,X+q*.072,K+_*.072,U,O,e0+.06,.055,G0+2.18,G0+2.25),v0(h,X+q*.072,K+_*.072,U,O,e0+.06,.055,G0,G0+.05);for(const p0 of[-.5,-.16,.16,.5])v0(h,X+U*(p0*e0)+q*.074,K+O*(p0*e0)+_*.074,U,O,.052,.055,G0+.04,G0+2.2)}}}const y0=(R[0]+W[0])*.5+q*(C*.52),m0=(R[1]+W[1])*.5+_*(C*.52);v0(t,y0,m0,U,O,V-.15,C+.12,v-.26,v),v0(i,y0,m0,U,O,V-.3,C,v-.29,v-.255)},E=[-20.86,10.89],G=[11.55,48.76],D=Math.hypot(G[0]-E[0],G[1]-E[1]);k(E,G,-37.87/D,(G[0]-E[0])/D,11,1.65);const A=[-20,10.16],T=[-9.34,1.2],I=Math.hypot(T[0]-A[0],T[1]-A[1]);k(A,T,(T[1]-A[1])/I,-10.66/I,3,1.35)}}function i3(e,o,t){const n=o(e.plaster),s=o(e.base.terracotta),a=o(e.base.ironBlack),c=o(e.base.steel),i=o(e.base.painted),f=o(e.base.timberDark),d=o(e.base.awning);{const[u,m]=An.tower.centre,h=An.tower.turn*Math.PI/180,r=Math.cos(h),p=Math.sin(h),l=Go(An.tower.top),b=l0(u,m),y=b-.55,x=2.7*.5,g=2.15*.5,S=(I,R,W)=>[u+I*r-R*p,W,m+I*p+R*r],z=[[-1,-1],[1,-1],[1,1],[-1,1]],w=z.map(([I,R])=>S(I*x,R*x,y)),v=z.map(([I,R])=>S(I*g,R*g,l));for(let I=0;I<4;I++){const R=(I+1)%4;t.quadUV(w[R],w[I],v[I],v[R],[0,y-b],[2.7,y-b],[2.42,l-b],[.28,l-b])}t.quad(v[0],v[3],v[2],v[1]),t.quad(w[0],w[1],w[2],w[3]),v0(n,u,m,r,p,1.85,1.85,y,l-.12,b),v0(t,u,m,r,p,2.3,2.3,l-.16,l+.06);const M=l-1.56,k=l-.34,E=((M+k)*.5-y)/(l-y),G=o0(x,g,E),D=[{nx:p,nz:-r,tx:r,tz:p},{nx:r,nz:p,tx:-p,tz:r},{nx:-p,nz:r,tx:-r,tz:-p},{nx:-r,nz:-p,tx:p,tz:-r}];for(const I of D)for(const R of[-.36,0,.36]){const W=u+I.nx*(G+.012)+I.tx*R,q=m+I.nz*(G+.012)+I.tz*R;v0(a,W+I.nx*.008,q+I.nz*.008,I.tx,I.tz,.13,.036,M,k);for(const _ of[-1,1])v0(t,W+I.tx*(_*.088)+I.nx*.032,q+I.tz*(_*.088)+I.nz*.032,I.tx,I.tz,.048,.075,M-.04,k+.04);v0(t,W+I.nx*.034,q+I.nz*.034,I.tx,I.tz,.224,.078,k,k+.05),v0(t,W+I.nx*.034,q+I.nz*.034,I.tx,I.tz,.224,.078,M-.05,M)}const A=l+2.85;v0(c,u,m,r,p,.24,.24,l+.04,l+.12),q0(c,Pt(u,l+.06,m),Pt(u,A,m),.032,.018,8);const T=(I,R,W,q,_)=>{const L=-W,C=R;q0(c,Pt(u-R*q*.4,I,m-W*q*.4),Pt(u+R*q*.6,I,m+W*q*.6),.014,.012,6);for(let N=0;N<_;N++){const F=N/(_-1),V=u+R*o0(-q*.38,q*.56,F),U=m+W*o0(-q*.38,q*.56,F),O=o0(.44,.19,F);q0(c,Pt(V-L*O,I,U-C*O),Pt(V+L*O,I,U+C*O),.009,.009,5)}};T(l+1.88,r,p,1.35,6),T(l+2.58,-p,r,1.05,5)}{const u=m1.ninetyMiles,m=u.ring,h=Go(u.top),r=en(m);po(t,t,m,r-.55,h,[],r),ps(n,m,r-.55,h,.14);const p=Xo(No(m),!0);for(let I=0;I<p.length;I++){const R=p[I],W=p[(I+1)%p.length];Me(t,R,W,.28,h,h,.08)}const l=m[0],b=m[1],y=b[0]-l[0],x=b[1]-l[1],g=Math.hypot(y,x),S=y/g,z=x/g,[w,v]=vs(m);let M=x/g,k=-y/g;((l[0]+b[0])*.5-w)*M+((l[1]+b[1])*.5-v)*k<0&&(M=-M,k=-k);const E=m1.sign,G=l[0]+S*E.along,D=l[1]+z*E.along;Tn(e,o,"90miles",G,D,M,k,h-E.below-E.height*.5,E.width,E.height,.032,e.base.ironBlack,.02);const A=[[-7.33,64.06],[-4.2,68.4],[-.2,72.1],[5.41,78.23]],T=[2.45,2.2,2];for(let I=0;I+1<A.length;I++){const R=A[I],W=A[I+1],q=l0(R[0],R[1]),_=l0(W[0],W[1]),L=T[I];ae(t,R,W,.26,q-.55,q+L,_-.55,_+L,Math.min(q,_)),Me(t,R,W,.32,q+L,_+L,.07),Ye(n,R,W,.26,q-.55,q+L,_-.55,_+L);const C=W[0]-R[0],N=W[1]-R[1],F=Math.hypot(C,N),V=C/F,U=N/F,O=U,Y=-V,h0=(R[0]+W[0])*.5,y0=(R[1]+W[1])*.5,m0=(q+_)*.5;if(I===0){v0(a,h0+O*.132,y0+Y*.132,V,U,1.42,.045,m0-.08,m0+2.1);for(const lt of[-1,1])v0(i,h0+V*(lt*.33)+O*.15,y0+U*(lt*.33)+Y*.15,V,U,.62,.036,m0-.02,m0+2.04);v0(t,h0+O*.165,y0+Y*.165,V,U,1.56,.075,m0+2.1,m0+2.2);const G0=1.45,B0=.98,N0=[h0-V*G0+O*.14,y0-U*G0+Y*.14],ct=[h0+V*G0+O*.14,y0+U*G0+Y*.14],w0=[ct[0]+O*B0,ct[1]+Y*B0],st=[N0[0]+O*B0,N0[1]+Y*B0];io(d,[St(N0[0],m0+2.38,N0[1]),St(ct[0],m0+2.38,ct[1]),St(w0[0],m0+2.04,w0[1]),St(st[0],m0+2.04,st[1])],.055),ae(d,st,w0,.035,m0+1.88,m0+2.04),q0(a,Pt(st[0],m0+2,st[1]),Pt(w0[0],m0+2,w0[1]),.018,.018,6);for(const[lt,E0]of[[N0,st],[ct,w0]])q0(a,Pt(lt[0],m0+2.06,lt[1]),Pt(E0[0],m0+2,E0[1]),.014,.014,6),q0(a,Pt(lt[0],m0+1.72,lt[1]),Pt(E0[0],m0+2,E0[1]),.012,.012,6)}else I===1&&(v0(a,h0+O*.132,y0+Y*.132,V,U,1.08,.05,m0-.08,m0+1.92),v0(f,h0+O*.15,y0+Y*.15,V,U,.98,.04,m0-.02,m0+1.88))}}{const u=m1.gardenWall,m=u.points;for(let h=0;h+1<m.length;h++){const r=m[h],p=m[h+1],l=l0(r[0],r[1]),b=l0(p[0],p[1]);ae(t,r,p,u.thickness,l-.45,l+u.height,b-.45,b+u.height,Math.min(l,b)),Me(t,r,p,u.thickness+.06,l+u.height,b+u.height,.07),Ye(n,r,p,u.thickness,l-.45,l+u.height,b-.45,b+u.height)}for(const h of[m[0],m[m.length-1]]){const r=l0(h[0],h[1]);v0(t,h[0],h[1],1,0,.34,.34,r-.45,r+u.height+.12,r),v0(s,h[0],h[1],1,0,.4,.4,r+u.height+.12,r+u.height+.18)}}}function l3(e,o,t){const n=o(e.plaster),s=o(e.base.terracotta),a=o(e.concrete),c=o(e.sandstone),i=o(e.base.ironGreen),f=o(e.base.ironBlack),d=o(e.base.painted);{const m=An.eastTerrace,h=m.ring,r=[h[2],h[1],h[0]];for(let q=0;q+1<r.length;q++){const _=r[q],L=r[q+1],C=Math.hypot(L[0]-_[0],L[1]-_[1]),N=Math.max(1,Math.round(C/5));for(let F=0;F<N;F++){const V=[o0(_[0],L[0],F/N),o0(_[1],L[1],F/N)],U=[o0(_[0],L[0],(F+1)/N),o0(_[1],L[1],(F+1)/N)],O=l0(V[0],V[1]),Y=l0(U[0],U[1]);ae(t,V,U,m.wallThickness,O-.35,O+m.wallHeight,Y-.35,Y+m.wallHeight,Math.min(O,Y)),Me(s,V,U,m.wallThickness+.08,O+m.wallHeight,Y+m.wallHeight,.07),Ye(n,V,U,m.wallThickness,O-.35,O+m.wallHeight,Y-.35,Y+m.wallHeight)}}const p=en(h);po(a,a,h,p-.3,p+.14);const l=Sc.buildings.find(q=>q.id==="6465801UF1366N_part3"),b=h[3],y=h[4],g=(l0(b[0],b[1])+l0(y[0],y[1]))*.5+3.6;if(l){const q=en(l.ring);po(t,t,l.ring,q-.35,g,[],q),ps(n,l.ring,q-.35,g,.14)}const S=y[0]-b[0],z=y[1]-b[1],w=Math.hypot(S,z),v=S/w,M=z/w,k=-M,E=v,G=1.8,D=.2,A=[b[0]-v*.2,b[1]-M*.2],T=[y[0]+v*.2,y[1]+M*.2],I=[T[0]+k*G,T[1]+E*G],R=[A[0]+k*G,A[1]+E*G];io(n,[St(A[0],g,A[1]),St(R[0],g,R[1]),St(I[0],g,I[1]),St(T[0],g,T[1])],D);const W=g-D;for(let q=.9;q<=w-.5;q+=2.6){const _=[b[0]+v*q-k*.08,b[1]+M*q-E*.08],L=[b[0]+v*q+k*(G-.14),b[1]+M*q+E*(G-.14)];ae(n,_,L,.22,W-.34,W+.02,W-.22,W+.02)}}const u=ln(34.65,-2.78);{const m=oc.points,h=[m[0],m[1],u],r=oc.thickness,p=(l,b,y,x,g,S,z)=>{const w=l0(l[0],l[1])+.12,v=l[0]+x*(r*.5),M=l[1]+g*(r*.5);v0(f,v+x*.012,M+g*.012,b,y,S+.08,.03,w-.04,w+z+.04),v0(t,v+x*.04,M+g*.04,b,y,S+.22,.075,w+z+.03,w+z+.13);for(const k of[-1,1]){v0(t,v+b*(k*(S*.5+.065))+x*.038,M+y*(k*(S*.5+.065))+g*.038,b,y,.09,.07,w-.04,w+z+.06);const E=v+b*(k*S*.25)+x*.025,G=M+y*(k*S*.25)+g*.025;v0(d,E,G,b,y,S*.47,.035,w,w+z);for(const[D,A]of[[.14,z*.44],[z*.52,z-.14]])v0(f,E+x*.018,G+g*.018,b,y,S*.34,.012,w+D,w+A),v0(d,E+x*.022,G+g*.022,b,y,S*.3,.014,w+D+.025,w+A-.025)}v0(f,v+x*.044,M+g*.044,b,y,.018,.012,w,w+z)};for(let l=0;l+1<h.length;l++){const b=h[l],y=h[l+1],x=y[0]-b[0],g=y[1]-b[1],S=Math.hypot(x,g),z=x/S,w=g/S,v=w,M=-z,k=Math.max(2,Math.round(S/4.2));for(let E=0;E<k;E++){const G=[o0(b[0],y[0],E/k),o0(b[1],y[1],E/k)],D=[o0(b[0],y[0],(E+1)/k),o0(b[1],y[1],(E+1)/k)],A=l0((G[0]+D[0])*.5,(G[1]+D[1])*.5),T=l===1&&E===k-1?2.38:l===1?2.22:2.12,I=A+T,R=Math.min(l0(G[0],G[1]),l0(D[0],D[1]));ae(t,G,D,r,R-.45,I,R-.45,I,R),Me(t,G,D,r+.08,I,I,.08),Ye(n,G,D,r,R-.45,I);const W=l0(G[0],G[1]);v0(t,G[0]+v*.09,G[1]+M*.09,z,w,.38,r+.2,W-.45,I+.1,W),v0(t,G[0]+v*.09,G[1]+M*.09,z,w,.44,r+.26,I+.1,I+.16)}if(l===h.length-2){const E=l0(y[0],y[1]),G=2.46;v0(t,y[0]+v*.08,y[1]+M*.08,z,w,.46,r+.24,E-.45,E+G,E),v0(t,y[0]+v*.08,y[1]+M*.08,z,w,.52,r+.3,E+G,E+G+.08,E);const D=[y[0]-v*4.2,y[1]-M*4.2],A=l0(D[0],D[1]);ae(t,y,D,.28,E-.45,E+2.25,A-.45,A+2.25,Math.min(E,A)),Me(t,y,D,.34,E+2.25,A+2.25,.07),Ye(n,y,D,.28,E-.45,E+2.25,A-.45,A+2.25)}l===1&&(p([o0(b[0],y[0],.72),o0(b[1],y[1],.72)],z,w,v,M,1.62,1.98),p([o0(b[0],y[0],.28),o0(b[1],y[1],.28)],z,w,v,M,1.5,1.88))}}{const m=ln(35.65,-2.92),h=[u,m,[23.2,98.8],[18.5,99.6],[11.5,102]],r=.78,p=1.38;for(let l=0;l+1<h.length;l++){const b=h[l],y=h[l+1],x=l0(b[0],b[1]),g=l0(y[0],y[1]),S=Math.min(x,g);ae(c,b,y,.34,x-.4,x+r,g-.4,g+r,S),Me(a,b,y,.4,x+r,g+r,.06);const z=Math.hypot(y[0]-b[0],y[1]-b[1]),w=x+r+.06+p,v=g+r+.06+p,M=x+r+.14,k=g+r+.14;q0(i,Pt(b[0],w,b[1]),Pt(y[0],v,y[1]),.022,.022,6),q0(i,Pt(b[0],M,b[1]),Pt(y[0],k,y[1]),.018,.018,6);const E=Math.max(1,Math.round(z/2.2));for(let D=0;D<=E;D++){const A=D/E,T=o0(b[0],y[0],A),I=o0(b[1],y[1],A),R=o0(x+r+.04,g+r+.04,A),W=o0(w+.04,v+.04,A);v0(i,T,I,1,0,.055,.055,R,W)}const G=Math.max(2,Math.floor(z/.15));for(let D=1;D<G;D++){const A=D/G,T=o0(b[0],y[0],A),I=o0(b[1],y[1],A),R=o0(M,k,A),W=o0(w,v,A);q0(i,Pt(T,R,I),Pt(T,W,I),.01,.01,4)}}}}function h3(e,o,t){const n=o(e.plaster),s=o(e.base.roof),a=o(e.base.terracotta),c=o(e.concrete),i=o(e.greyBin),f=o(e.base.glass),d=o(e.base.timberDark),u=o(e.base.timber),m=o(e.azulejo),h=o(e.base.ironBlack),r=o(e.base.ironGreen),p=o(e.base.steel),l=o(e.base.lawn),b=Sc.buildings;for(const y of b){if(!y.floors||y.floors<=0||!y.ring||y.ring.length<3||X5.has(y.id)||Z5.has(y.id))continue;const x=No(y.ring);if(x.length<3||Math.abs(uo(x))<1)continue;const[g,S,z,w]=Ec(x),[v,M]=vs(x),k=v>=-118&&z>=-118,E=v>=-136&&M<=-25;if(!k&&!E||g>44||w<-85||S>106)continue;const G=en(x),D=l0(v,M),A=y.floors>=5,T=y.id==="6364501UF1366S_part5",I=y.id==="6365201UF1366N_part2",R=y.id==="6265501UF1366N_part4",W=y.id==="6265501UF1366N_part5",q=A?Ue(y.floors,5,11)*3.05:R?3.45:y.floors===1?3.25:6.15,_=D+q,L=T||R||W,C=R||W||T||I||A,N=C?t:n;if(po(N,A?c:L?N:s,x,G-.45,_,y.holes??[],G),C&&ps(n,x,G-.45,_,.14),A){const F=Xo(x,!0);for(let V=0;V<F.length;V++){const U=F[V],O=F[(V+1)%F.length];ae(t,U,O,.34,_-.05,_+.7),Me(t,U,O,.4,_+.7,_+.7,.07);const Y=O[0]-U[0],h0=O[1]-U[1],y0=Math.hypot(Y,h0);if(y0<4.5)continue;const m0=Y/y0,G0=h0/y0,B0=h0/y0,N0=-Y/y0,ct=Math.min(y.floors,10),w0=1.25,st=Math.max(2,Math.floor((y0-1.2)/3.8)),lt=(y0-1.2)/st;for(let E0=1;E0<ct;E0++){const x0=D+E0*3.05;v0(t,(U[0]+O[0])*.5+B0*(w0*.5),(U[1]+O[1])*.5+N0*(w0*.5),m0,G0,y0-.5,w0,x0-.2,x0+.04),v0(c,(U[0]+O[0])*.5+B0*(w0*.5),(U[1]+O[1])*.5+N0*(w0*.5),m0,G0,y0-.65,w0-.08,x0-.23,x0-.195);const ht=U[0]+m0*.45+B0*(w0-.06),Y0=U[1]+G0*.45+N0*(w0-.06),W0=O[0]-m0*.45+B0*(w0-.06),Q0=O[1]-G0*.45+N0*(w0-.06);q0(p,Pt(ht,x0+1.04,Y0),Pt(W0,x0+1.04,Q0),.022,.022,5),q0(p,Pt(ht,x0+.12,Y0),Pt(W0,x0+.12,Q0),.015,.015,5);const L0=Math.max(4,Math.floor((y0-.9)/.55));for(let H=0;H<=L0;H++){const X=H/L0,K=o0(ht,W0,X),e0=o0(Y0,Q0,X);q0(p,Pt(K,x0+.04,e0),Pt(K,x0+1.04,e0),.011,.011,4)}for(let H=0;H<=st;H++){const X=.6+H*lt;if(v0(t,U[0]+m0*X+B0*(w0*.48),U[1]+G0*X+N0*(w0*.48),m0,G0,.18,w0*.92,x0+.04,x0+2.86),H<st){const K=.6+(H+.5)*lt,e0=U[0]+m0*K,p0=U[1]+G0*K,Z=lt*.72;v0(c,e0+B0*.016,p0+N0*.016,m0,G0,lt-.2,.032,x0+.04,x0+2.8),v0(h,e0+B0*.03,p0+N0*.03,m0,G0,Z,.036,x0+.06,x0+2.26),v0(f,e0+B0*.052,p0+N0*.052,m0,G0,Z-.08,.024,x0+.1,x0+2.22),v0(d,e0+B0*.066,p0+N0*.066,m0,G0,Z+.04,.045,x0+2.2,x0+2.27);for(const d0 of[-.5,0,.5])v0(d,e0+m0*(d0*Z)+B0*.066,p0+G0*(d0*Z)+N0*.066,m0,G0,.05,.045,x0+.08,x0+2.22)}}}}}else{const F=Xo(x,!0);if(L)for(let V=0;V<F.length;V++){const U=F[V],O=F[(V+1)%F.length];ae(t,U,O,.28,_-.05,_+.34),Me(t,U,O,.34,_+.34,_+.34,.07)}else Q5(s,a,x,_,y.holes??[]);for(let V=0;V<F.length;V++){if(T&&(V===4||V===8||V===19)||I&&(V===0||V===6)||R||W)continue;const U=F[V],O=F[(V+1)%F.length],Y=O[0]-U[0],h0=O[1]-U[1],y0=Math.hypot(Y,h0);if(y0<3.6)continue;const m0=(U[0]+O[0])*.5,G0=(U[1]+O[1])*.5;if(m0<-122||m0>34||G0<-75||G0>92)continue;const B0=Y/y0,N0=h0/y0,ct=h0/y0,w0=-Y/y0,st=l0(m0,G0),lt=Math.min(3,Math.max(1,Math.floor((y0-1.2)/3.4)));for(let E0=0;E0<lt;E0++){const x0=(E0+.5)/lt,ht=o0(U[0],O[0],x0),Y0=o0(U[1],O[1],x0),W0=l0(ht,Y0);vr(e,o,ht,Y0,B0,N0,ct,w0,W0+1.05,1.05,1.2,!0),y.floors>=2&&vr(e,o,ht,Y0,B0,N0,ct,w0,W0+3.95,1.05,1.2,!0)}y0>5&&V===0&&us(e.base.timberDark,e.base.ceramicWhite,o,U[0]+B0*.75,U[1]+N0*.75,B0,N0,ct,w0,st+1.55,.24,.18,.025)}if(R){const V=F[0],U=F[1],O=U[0]-V[0],Y=U[1]-V[1],h0=Math.hypot(O,Y)||1,y0=O/h0,m0=Y/h0,G0=Y/h0,B0=-O/h0;{const N0=o0(V[0],U[0],.84),ct=o0(V[1],U[1],.84),w0=l0(N0,ct),st=1.02,lt=2.08;v0(h,N0+G0*.02,ct+B0*.02,y0,m0,st+.08,.04,w0-.05,w0+lt+.04),v0(u,N0+G0*.036,ct+B0*.036,y0,m0,st,.04,w0,w0+lt);for(const E0 of[-.46,0,.46])v0(d,N0+y0*(E0*st)+G0*.056,ct+m0*(E0*st)+B0*.056,y0,m0,.045,.018,w0+.02,w0+lt-.02);v0(p,N0-y0*.36+G0*.068,ct-m0*.36+B0*.068,y0,m0,.03,.035,w0+.98,w0+1.12),us(e.base.ironBlack,e.base.ceramicWhite,o,N0-y0*.72,ct-m0*.72,y0,m0,G0,B0,w0+1.56,.22,.16,.02),v0(h,N0-y0*.72+G0*.08,ct-m0*.72+B0*.08,y0,m0,.14,.14,w0+1.78,w0+2.04)}{const N0=o0(V[0],U[0],.48),ct=o0(V[1],U[1],.48);Is(e,o,N0,ct,y0,m0,G0,B0,l0(N0,ct)+1.02,1.56,1.16,.16);const w0=o0(V[0],U[0],.16),st=o0(V[1],U[1],.16);Is(e,o,w0,st,y0,m0,G0,B0,l0(w0,st)+1.04,.9,1.08,.24)}{const N0=o0(V[0],U[0],.52)-G0*1.4,ct=o0(V[1],U[1],.52)-B0*1.4,w0=2.45;v0(t,N0,ct,y0,m0,3.6,3.2,_-.1,_+w0,D),v0(n,N0,ct,y0,m0,3.3,2.9,_-.1,_+w0-.08,D),v0(t,N0,ct,y0,m0,3.74,3.34,_+w0,_+w0+.07,D),Is(e,o,N0+G0*1.6,ct+B0*1.6,y0,m0,G0,B0,_+.72,.78,1.02,.32)}if(F.length>=8){const N0=F[7],ct=F[0],w0=ct[0]-N0[0],st=ct[1]-N0[1],lt=Math.hypot(w0,st)||1,E0=w0/lt,x0=st/lt,ht=st/lt,Y0=-w0/lt,W0=(N0[0]+ct[0])*.5,Q0=(N0[1]+ct[1])*.5;Is(e,o,W0,Q0,E0,x0,ht,Y0,l0(W0,Q0)+1.05,1.15,1.12,.22)}}if(W)for(let V=0;V<F.length;V++){const U=F[V],O=F[(V+1)%F.length],Y=O[0]-U[0],h0=O[1]-U[1],y0=Math.hypot(Y,h0);if(y0<3)continue;const m0=Y/y0,G0=h0/y0,B0=h0/y0,N0=-Y/y0;if(B0<.25&&N0>-.25)continue;const ct=(U[0]+O[0])*.5,w0=(U[1]+O[1])*.5,st=l0(ct,w0);Is(e,o,ct,w0,m0,G0,B0,N0,st+3.85,1.05,1.18,.24)}if(I){const V=fs.southGableWall,[U,O]=V.wallStart,[Y,h0]=V.wallEnd,y0=Y-U,m0=h0-O,G0=Math.hypot(y0,m0)||1,B0=y0/G0,N0=m0/G0,ct=m0/G0,w0=-y0/G0,st=-ct,lt=-w0,E0=o(e.base.painted),x0=V.window,ht=o0(U,Y,x0.t),Y0=o0(O,h0,x0.t),W0=l0(ht,Y0),Q0=x0.width*.5,L0=W0+x0.sillHeight,H=W0+x0.springHeight,X=x0.archTopHeight-x0.springHeight,K=10;for(let Z=0;Z<K;Z++){const d0=-Q0+x0.width*Z/K,z0=-Q0+x0.width*(Z+1)/K,g0=(d0+z0)*.5,M0=z0-d0+.004,k0=g0/Q0,$0=H+X*Math.sqrt(Math.max(0,1-k0*k0));v0(f,ht+B0*g0+ct*.015,Y0+N0*g0+w0*.015,B0,N0,M0,.03,L0+.01,$0);const C0=Q0+.07,rt=g0/C0,ot=H+(X+.08)*Math.sqrt(Math.max(0,1-rt*rt));v0(t,ht+B0*g0+ct*.025,Y0+N0*g0+w0*.025,B0,N0,M0+.012,.05,$0,ot)}v0(t,ht+ct*.045,Y0+w0*.045,B0,N0,x0.width+.14,.09,L0-.05,L0+.01);const e0=x0.grilleDepth,p0=H+.04;for(let Z=0;Z<x0.verticalBars;Z++){const d0=o0(-Q0,Q0,Z/(x0.verticalBars-1)),z0=ht+B0*d0+ct*e0,g0=Y0+N0*d0+w0*e0;q0(h,Pt(z0,L0+.01,g0),Pt(z0,p0,g0),.01,.01,6)}for(let Z=0;Z<x0.horizontalBars;Z++){const d0=o0(L0+.06,p0-.06,Z/(x0.horizontalBars-1));q0(h,Pt(ht-B0*(Q0+.015)+ct*e0,d0,Y0-N0*(Q0+.015)+w0*e0),Pt(ht+B0*(Q0+.015)+ct*e0,d0,Y0+N0*(Q0+.015)+w0*e0),.011,.011,6)}for(const Z of[-1,1])for(const d0 of[L0+.12,p0-.1]){const z0=ht+B0*(Z*Q0),g0=Y0+N0*(Z*Q0);q0(h,Pt(z0,d0,g0),Pt(z0+ct*e0,d0,g0+w0*e0),.009,.009,5)}{const Z=o0(U,Y,.91),d0=o0(O,h0,.91),z0=l0(Z,d0),g0=z0+.44,M0=z0+1.04;v0(E0,Z+ct*.011,d0+w0*.011,B0,N0,.44,.022,g0-.01,M0+.01),v0(h,Z+ct*.014,d0+w0*.014,B0,N0,.38,.024,g0+.025,M0-.025),v0(E0,Z+ct*.018,d0+w0*.018,B0,N0,.35,.028,g0+.038,M0-.038),v0(p,Z-B0*.12+ct*.033,d0-N0*.12+w0*.033,B0,N0,.03,.01,(g0+M0)*.5-.028,(g0+M0)*.5+.028)}{const Z=V.downpipe,d0=o0(U,Y,Z.t)+ct*Z.offsetFromWall,z0=o0(O,h0,Z.t)+w0*Z.offsetFromWall,g0=l0(d0,z0);q0(E0,Pt(d0,g0+Z.bottomHeight,z0),Pt(d0,g0+Z.topHeight,z0),Z.radius,Z.radius,10),q0(E0,Pt(d0,g0+Z.topHeight-.1,z0),Pt(d0,g0+Z.topHeight+.02,z0),Z.radius*1.15,Z.radius*1.55,10);for(const M0 of[.14,.52,.88]){const k0=g0+o0(Z.bottomHeight,Z.topHeight,M0);q0(E0,Pt(d0,k0-.015,z0),Pt(d0,k0+.015,z0),Z.radius*1.18,Z.radius*1.18,10)}}for(let d0=0;d0<6;d0++){const z0=[o0(U,Y,d0/6)+ct*.015,o0(O,h0,d0/6)+w0*.015],g0=[o0(U,Y,(d0+1)/6)+ct*.015,o0(O,h0,(d0+1)/6)+w0*.015],M0=l0(z0[0],z0[1]),k0=l0(g0[0],g0[1]);ae(i,z0,g0,.03,M0-.06,M0+.14,k0-.06,k0+.14,Math.min(M0,k0))}{const Z=[U+st*.14,O+lt*.14],d0=[Y+st*.14,h0+lt*.14];Me(t,Z,d0,.34,_+.06,_+.06,.14);const z0=Math.floor((G0-.6)/.22);for(let g0=0;g0<=z0;g0++){const M0=.04+.92*(g0/Math.max(1,z0)),k0=o0(U,Y,M0),$0=o0(O,h0,M0);q0(a,Pt(k0+st*.24,_+.14,$0+lt*.24),Pt(k0+st*.95,_+.34,$0+lt*.95),.085,.08,6)}}{const Z=o0(U,Y,.56)+st*1.15,d0=o0(O,h0,.56)+lt*1.15,z0=_-.05,g0=_+1.08;v0(t,Z,d0,B0,N0,1.18,.64,z0,g0,D),v0(n,Z,d0,B0,N0,.9,.36,z0,g0-.08,D),v0(t,Z,d0,B0,N0,1.24,.7,g0-.08,g0+.04,D);const M0=g0+.04,k0=M0+.36,$0=.44,C0=.52;v0(h,Z,d0,B0,N0,$0*.62,C0*.78,M0,M0+.22);const rt=6;for(let ot=0;ot<rt;ot++){const V0=ot/rt,et=(ot+1)/rt,wt=(V0+et)*.5,xt=$0*(1-wt*.85),Nt=o0(M0,k0,V0),It=o0(M0,k0,et)+.015;for(const X0 of[-1,1]){const nt=X0*(xt*.5);v0(a,Z+B0*nt,d0+N0*nt,B0,N0,.075,C0,Nt,It)}}q0(a,Pt(Z-st*(C0*.52),k0+.02,d0-lt*(C0*.52)),Pt(Z+st*(C0*.52),k0+.02,d0+lt*(C0*.52)),.055,.055,6)}{const Z=ce(136.15,-1.9),d0=ce(139.55,-1.9),z0=ce(136.15,-4.1),g0=ce(139.55,-4.1),M0=.44,k0=l0(Z[0],Z[1]),$0=l0(d0[0],d0[1]),C0=l0(z0[0],z0[1]);ae(t,Z,d0,.28,k0-.35,k0+M0,$0-.35,$0+M0,Math.min(k0,$0)),Me(t,Z,d0,.34,k0+M0,$0+M0,.055),Ye(n,Z,d0,.28,k0-.35,k0+M0,$0-.35,$0+M0),ae(t,Z,z0,.28,k0-.35,k0+M0,C0-.35,C0+M0,Math.min(k0,C0)),Me(t,Z,z0,.34,k0+M0,C0+M0,.055),Ye(n,Z,z0,.28,k0-.35,k0+M0,C0-.35,C0+M0);const rt=Math.min(k0,$0,C0)+M0-.04;po(l,l,[Z,d0,g0,z0],rt-.35,rt);const[ot,V0]=fs.junctionLantern.at,et=l0(ot,V0);v0(t,ot,V0,B0,N0,.54,.54,et-.3,et+M0+.02,et),v0(r,ot,V0,B0,N0,.28,.28,et+M0+.01,et+M0+.06);for(const wt of[-.1,.1])for(const xt of[-.1,.1]){const Nt=ot+B0*wt-N0*xt,It=V0+N0*wt+B0*xt;q0(p,Pt(Nt,et+M0+.05,It),Pt(Nt,et+M0+.085,It),.013,.013,6)}}}}}{const y=[-62.95,53.61],x=[-49.77,45.71],g=x[0]-y[0],S=x[1]-y[1],z=Math.hypot(g,S),w=g/z,v=S/z,M=v,k=-w,E=o0(y[0],x[0],.72),G=o0(y[1],x[1],.72),D=l0(E,G),A=2.6,T=.55,I=D+2.05,R=.98;for(const w0 of[-1,1]){const st=E+w*(w0*(R+.24))+M*(T*.5),lt=G+v*(w0*(R+.24))+k*(T*.5);v0(t,st,lt,w,v,.48,T,D-.3,D+3.2,D)}const W=10;for(let w0=0;w0<W;w0++){const st=o0(-R,R,w0/W),lt=o0(-R,R,(w0+1)/W),E0=(st+lt)*.5,x0=I+Math.sqrt(Math.max(0,R*R-E0*E0));v0(t,E+w*E0+M*(T*.5),G+v*E0+k*(T*.5),w,v,lt-st+.02,T,x0,D+3.2,D)}v0(t,E+M*(T*.52),G+k*(T*.52),w,v,A+.14,T+.1,D+3.18,D+3.3,D),v0(f,E+M*.06,G+k*.06,w,v,1.72,.05,D+.04,D+2.38),v0(d,E+M*.09,G+k*.09,w,v,.07,.06,D+.04,D+2.38),v0(d,E+M*.09,G+k*.09,w,v,1.8,.06,D+2.36,D+2.44);for(const w0 of[-1,1])v0(d,E+w*(w0*.88)+M*.09,G+v*(w0*.88)+k*.09,w,v,.07,.06,D+.04,D+2.38);Tn(e,o,"comunidad",E+M*T,G+k*T,M,k,D+2.94,2.3,.56,.026,e.base.timberDark,.02);const q=o0(y[0],x[0],.48),_=o0(y[1],x[1],.48),L=l0(q,_);Tn(e,o,"oficinas-board",q,_,M,k,L+2.15,1.35,.92,.032,e.base.timberDark,.035);for(const[w0,st,lt,E0]of[[.34,1.35,.05,2.22],[.18,1.15,.95,2.15]]){const x0=o0(y[0],x[0],w0),ht=o0(y[1],x[1],w0),Y0=l0(x0,ht);v0(f,x0+M*.03,ht+k*.03,w,v,st-.14,.04,Y0+lt+.06,Y0+E0-.06),v0(d,x0+M*.05,ht+k*.05,w,v,st,.06,Y0+E0-.08,Y0+E0),v0(d,x0+M*.05,ht+k*.05,w,v,st,.06,Y0+lt,Y0+lt+.08);for(const W0 of[-1,1])v0(d,x0+w*(W0*(st*.5-.04))+M*.05,ht+v*(W0*(st*.5-.04))+k*.05,w,v,.08,.06,Y0+lt,Y0+E0);v0(t,x0+M*.16,ht+k*.16,w,v,st+.36,.26,Y0+E0+.04,Y0+E0+.16,Y0)}const C=[-49.37,46.04],N=[-45.29,43.53],F=N[0]-C[0],V=N[1]-C[1],U=Math.hypot(F,V),O=F/U,Y=V/U,h0=Y,y0=-O,m0=o0(C[0],N[0],.5),G0=o0(C[1],N[1],.5),B0=l0(m0,G0);v0(f,m0+h0*.04,G0+y0*.04,O,Y,1.45,.05,B0+.05,B0+2.25),v0(d,m0+h0*.06,G0+y0*.06,O,Y,1.55,.06,B0+2.22,B0+2.3),v0(d,m0+h0*.06,G0+y0*.06,O,Y,.07,.06,B0+.05,B0+2.25),Tn(e,o,"comunidad",m0,G0,h0,y0,B0+2.86,2.45,.56,.03,e.base.timberDark,.02);const N0=-47.6,ct=35.8;e3(e,o,N0,ct,-.45,-.89,l0(N0,ct)+.04)}{const y=bn.frame.origin,x=bn.frame.toward,g=Jt(y,[x[0]-y[0],x[1]-y[1]]),S=(A,T)=>r0(g,A,-T),z=g.ax,w=g.az,v=.62,M=1.05,k=bn.wall.thickness,E=bn.wall.pierWidth,G=(A,T)=>{const[I,R]=S(A,T),W=l0(I,R);v0(n,I,R,z,w,E,E,W-.28,W+M,W),v0(n,I,R,z,w,E+.06,E+.06,W+M,W+M+.05)},D=(A,T,I,R,W,q)=>{const _=S(A,T),L=S(I,R);if(Math.hypot(L[0]-_[0],L[1]-_[1])<.15)return;const C=l0(_[0],_[1]),N=l0(L[0],L[1]);ae(n,_,L,q,C-.28,C+W,N-.28,N+W,Math.min(C,N)),Me(n,_,L,q+.05,C+W,N+W,.05)};for(const A of bn.patios){const T=A.kind==="verge",I=T?bn.wall.vergeHeight:v,R=T?bn.wall.vergeThickness:k,W="gate"in A&&Array.isArray(A.gate)?A.gate:null;if(W){const[q,_]=W;q-A.s0>.35&&D(A.s0,A.oFront,q-E*.4,A.oFront,I,R),A.s1-_>.35&&D(_+E*.4,A.oFront,A.s1,A.oFront,I,R),G(q,A.oFront),G(_,A.oFront);const L=S(q+E*.45,A.oFront),C=S(_-E*.45,A.oFront),N=Math.min(l0(L[0],L[1]),l0(C[0],C[1]));if(Math.hypot(C[0]-L[0],C[1]-L[1])>.3){ae(d,L,C,.045,N+.22,N+.29),ae(d,L,C,.045,N+.78,N+.85);const V=7;for(let U=0;U<V;U++){const O=(U+.5)/V,Y=o0(L[0],C[0],O),h0=o0(L[1],C[1],O);v0(u,Y,h0,z,w,.065,.032,N+.06,N+.96)}}}else D(A.s0,A.oFront,A.s1,A.oFront,I,R);if(T||(G(A.s0,A.oFront),G(A.s1,A.oFront)),A.northWall&&D(A.s0,A.oFront,A.s0,A.oBack,v+.25,k),A.southWall&&D(A.s1,A.oFront,A.s1,A.oBack,v+.25,k),A.bench&&W){const q=W[0]>(A.s0+A.s1)*.5?A.s0+1.35:A.s1-1.35,[_,L]=S(q,A.oFront-.55),C=l0(_,L);v0(n,_,L,z,w,1.15,.42,C-.22,C+.46,C),v0(m,_,L,z,w,1.18,.44,C+.46,C+.5)}}}}function f3(e,o){const t=o(K5());n3(e,o,t),s3(e,o,t),a3(e,o,t),c3(e,o,t),r3(e,o,t),i3(e,o,t),l3(e,o,t),h3(e,o,t)}const Si=()=>At({key:"e1-clay",surface:Or+`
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
}`});function Dn(e,o,t,n,s){(t[2]-o[2])*(s[0]-o[0])-(t[0]-o[0])*(s[2]-o[2])>=0?e.quad(o,t,n,s):e.quad(o,s,n,t)}function ua(e,o,t,n,s,a,c,i,f){(t[2]-o[2])*(s[0]-o[0])-(t[0]-o[0])*(s[2]-o[2])>=0?e.quadUV(o,t,n,s,a,c,i,f):e.quadUV(o,s,n,t,a,f,i,c)}function ls(e,o,t,n,s,a,c,i,f,d){const u=Ys(o,t,s);u[0]*d[0]+u[1]*d[1]+u[2]*d[2]>=0?e.quadUV(o,t,n,s,a,c,i,f):e.quadUV(o,s,n,t,a,f,i,c)}function Ae(e,o,t,n){const[s,a,c,i]=o,d=(a[2]-s[2])*(i[0]-s[0])-(a[0]-s[0])*(i[2]-s[2])>=0?[s,a,c,i]:[s,i,c,a],u=Math.min(d[0][1],d[1][1],d[2][1],d[3][1]),m=n!==void 0?Math.min(n,u-.02):void 0;io(e,d,Math.max(.02,t),m)}function gc(e,o,t,n,s,a,c){const i=(t[2]-o[2])*(n[0]-o[0])-(t[0]-o[0])*(n[2]-o[2]);if(Math.abs(i)<1e-8)return;const[f,d,u,m,h,r]=i>0?[o,t,n,s,a,c]:[o,n,t,s,c,a],p=Ys(f,d,u),l=e.vertex(f,p,m[0],m[1]),b=e.vertex(d,p,h[0],h[1]),y=e.vertex(u,p,r[0],r[1]);e.tri(l,b,y)}function F1(e,o,t,n){if(e.length<3)return[];const s=[],a=c=>n?c[o]>=t-1e-9:c[o]<=t+1e-9;for(let c=0;c<e.length;c++){const i=e[c],f=e[(c+e.length-1)%e.length],d=a(i),u=a(f);if(d!==u){const m=i[o]-f[o],h=Math.abs(m)>1e-12?(t-f[o])/m:0,r=o===0?1:0,p=[0,0];p[o]=t,p[r]=f[r]+h*(i[r]-f[r]),s.push(p)}d&&s.push(i)}return s}function Ke(e,o,t,n,s=[],a=(c,i)=>[c,i]){const c=l=>l.length>1&&l[0][0]===l[l.length-1][0]&&l[0][1]===l[l.length-1][1]?l.slice(0,-1):[...l],i=c(o);if(i.length<3)return;const f=s.map(c).filter(l=>l.length>=3),d=[...i,...f.flat()],u=Js.triangulateShape(i.map(([l,b])=>new _e(l,b)),f.map(l=>l.map(([b,y])=>new _e(b,y)))),[m,h]=Ec(i),r=Math.floor(m/t)*t,p=Math.floor(h/t)*t;for(const[l,b,y]of u){const x=[d[l],d[b],d[y]],g=Math.min(x[0][0],x[1][0],x[2][0]),S=Math.max(x[0][0],x[1][0],x[2][0]),z=Math.min(x[0][1],x[1][1],x[2][1]),w=Math.max(x[0][1],x[1][1],x[2][1]),v=Math.floor((g-r)/t),M=Math.floor((S-r)/t),k=Math.floor((z-p)/t),E=Math.floor((w-p)/t);for(let G=v;G<=M;G++){const D=r+G*t,A=D+t;let T=F1(x,0,D,!0);if(T=F1(T,0,A,!1),!(T.length<3))for(let I=k;I<=E;I++){const R=p+I*t,W=R+t;let q=F1(T,1,R,!0);if(q=F1(q,1,W,!1),q.length<3)continue;const _=[q[0][0],n(q[0][0],q[0][1]),q[0][1]],L=a(q[0][0],q[0][1]);for(let C=1;C+1<q.length;C++){const N=q[C],F=q[C+1],V=[N[0],n(N[0],N[1]),N[1]],U=[F[0],n(F[0],F[1]),F[1]];gc(e,_,V,U,L,a(N[0],N[1]),a(F[0],F[1]))}}}}}function Je(e,o,t,n,s,a,c,i,f,d){const u=Math.max(1,Math.ceil(Math.abs(n-t)/c)),m=Math.max(1,Math.ceil(Math.abs(a-s)/i));for(let h=0;h<u;h++){const r=o0(t,n,h/u),p=o0(t,n,(h+1)/u);for(let l=0;l<m;l++){const b=o0(s,a,l/m),y=o0(s,a,(l+1)/m),[x,g]=r0(o,r,b),[S,z]=r0(o,r,y),[w,v]=r0(o,p,y),[M,k]=r0(o,p,b),E=[x,f(x,g),g],G=[S,f(S,z),z],D=[w,f(w,v),v],A=[M,f(M,k),k],T=d?d(r,b,x,g):[r,b],I=d?d(r,y,S,z):[r,y],R=d?d(p,y,w,v):[p,y],W=d?d(p,b,M,k):[p,b];ua(e,E,G,D,A,T,I,R,W)}}}function T1(e,o,t=!1){const n=[],s=t?e.length:e.length-1;let a=0;for(let c=0;c<s;c++){const i=e[c],f=e[(c+1)%e.length],d=Math.hypot(f[0]-i[0],f[1]-i[1]);if(d<1e-5)continue;const u=Math.max(1,Math.ceil(d/o));for(let m=0;m<u;m++){const h=m/u;n.push({p:[o0(i[0],f[0],h),o0(i[1],f[1],h)],s:a+d*h})}a+=d}return!t&&e.length>0&&n.push({p:e[e.length-1],s:a}),n}function Ta(e,o){const t=e.length,n=[];for(let s=0;s<t;s++){const a=e[o?(s-1+t)%t:Math.max(0,s-1)],c=e[s],i=e[o?(s+1)%t:Math.min(t-1,s+1)];let f=c[0]-a[0],d=c[1]-a[1];const u=Math.hypot(f,d);u>1e-6&&(f/=u,d/=u);let m=i[0]-c[0],h=i[1]-c[1];const r=Math.hypot(m,h);r>1e-6&&(m/=r,h/=r);let p=u>1e-6&&r>1e-6?f+m:r>1e-6?m:f,l=u>1e-6&&r>1e-6?d+h:r>1e-6?h:d;const b=Math.hypot(p,l)||1;p/=b,l/=b;const y=-l,x=p;let g=1;if(u>1e-6&&r>1e-6){const S=-d,z=f,w=y*S+x*z;g=w>.35?Ue(1/w,1,1.4):1.4}n.push({nx:y,nz:x,scale:g})}return n}function xr(e,o,t,n,s,a,c,i=0,f){const d=T1(o,s,!1);if(d.length<2)return;const u=Ta(d.map(r=>r.p),!1),m=[];for(let r=0;r<=a;r++)m.push(o0(-t,n,r/a));const h=d.map((r,p)=>{const l=u[p];return m.map(b=>{const y=r.p[0]+l.nx*b*l.scale,x=r.p[1]+l.nz*b*l.scale;return[y,c(y,x),x]})});for(let r=0;r+1<h.length;r++){const p=d[r].s,l=d[r+1].s;for(let b=0;b<a;b++){const y=m[b],x=m[b+1];ua(e,h[r][b],h[r][b+1],h[r+1][b+1],h[r+1][b],[p,y],[p,x],[l,x],[l,y])}if(i>0){const b=f??e,y=h[r][0],x=h[r+1][0],g=u[r],S=[-g.nx,0,-g.nz];ls(b,[y[0],y[1]-i,y[2]],[x[0],x[1]-i,x[2]],x,y,[p,0],[l,0],[l,i],[p,i],S);const z=h[r][a],w=h[r+1][a],v=[g.nx,0,g.nz];ls(b,[z[0],z[1]-i,z[2]],[w[0],w[1]-i,w[2]],w,z,[p,0],[l,0],[l,i],[p,i],v)}}}function zi(e,o){const t=o.length;if(t<3)return;const n=o.map(({left:s,right:a,base:c,top:i})=>{const f=Math.max(i,c+.04);return[[s[0],c,s[1]],[s[0],f,s[1]],[a[0],f,a[1]],[a[0],c,a[1]]]});for(let s=0;s<t;s++){const a=n[s],c=n[(s+1)%t];for(let i=0;i<4;i++){const f=(i+1)%4;e.quad(a[i],a[f],c[f],c[i])}}}function Co(e,o,t,n,s,a,c,i=.85){const f=T1(o,i,c);if(f.length<(c?3:2))return;const d=f.map(r=>r.p),u=Ta(d,c),m=t*.5,h=d.map((r,p)=>{const l=u[p],b=l.nx*m*l.scale,y=l.nz*m*l.scale,x=[r[0]-b,r[1]-y],g=[r[0]+b,r[1]+y],S=a(x[0],x[1]),z=a(g[0],g[1]),w=Math.min(S,z)-s,v=Math.max(Math.max(S,z)+n,w+.04);return{left:x,right:g,base:w,top:v}});c?zi(e,h):ws(e,h)}function br(e,o,t,n,s,a){for(let c=0;c<a;c++){const i=c/a*Math.PI*2,f=(c+1)/a*Math.PI*2,d=Math.cos(i),u=Math.sin(i),m=Math.cos(f),h=Math.sin(f);for(let r=0;r+1<s.length;r++){const[p,l]=s[r],[b,y]=s[r+1];if(Math.hypot(b-p,y-l)<1e-5)continue;const x=[o+p*d,t+l,n+p*u],g=[o+b*d,t+y,n+b*u],S=[o+b*m,t+y,n+b*h],z=[o+p*m,t+l,n+p*h];if(p<1e-5&&b>1e-5){const w=Ys(x,S,g),v=e.vertex(x,w,0,l),M=e.vertex(S,w,f*b,y),k=e.vertex(g,w,i*b,y);e.tri(v,M,k)}else if(b<1e-5&&p>1e-5){const w=Ys(x,g,z),v=e.vertex(x,w,i*p,l),M=e.vertex(g,w,0,y),k=e.vertex(z,w,f*p,l);e.tri(v,M,k)}else e.quadUV(x,g,S,z,[i*p,l],[i*b,y],[f*b,y],[f*p,l])}}}function yr(e,o,t,n,s,a){const c=[0,1,0],i=e.vertex([o,t,n],c,o,n),f=e.vertexCount;for(let d=0;d<a;d++){const u=d/a*Math.PI*2,m=o+Math.cos(u)*s,h=n+Math.sin(u)*s;e.vertex([m,t,h],c,m,h)}for(let d=0;d<a;d++){const u=(d+1)%a;e.tri(i,f+u,f+d)}}function no(e){const o=Br.surfaces.find(t=>t.id===e);if(!o)throw new Error("Missing surface in ground_plan_picasso.json: "+e);return o.outline}function Ya(e,o){const t=uo(e)<0,n=Ta(e,!0),s=t?-1:1;return e.map((a,c)=>[a[0]+n[c].nx*o*s*n[c].scale,a[1]+n[c].nz*o*s*n[c].scale])}function Zo(e,o,t,n,s){const a=o.length>1&&o[0][0]===o[o.length-1][0]&&o[0][1]===o[o.length-1][1]?o.slice(0,-1):o;if(a.length<3)return;const c=uo(a)<0,i=T1(a,t,!0),f=i.length;for(let d=0;d<f;d++){const u=i[d].p,m=i[(d+1)%f].p,h=m[0]-u[0],r=m[1]-u[1],p=Math.hypot(h,r);if(p<1e-5)continue;const l=c?1:-1,b=[-r/p*l,0,h/p*l],y=n(u[0],u[1]),x=n(m[0],m[1]),g=i[d].s,S=d+1<f?i[d+1].s:g+p;ls(e,[u[0],y-s,u[1]],[m[0],x-s,m[1]],[m[0],x,m[1]],[u[0],y,u[1]],[g,0],[S,0],[S,s],[g,s],b)}}function d3(e,o,t){if(Ce(e,o,t))return 0;let n=1/0;const s=t.length;for(let a=0;a<s;a++){const c=t[a],i=t[(a+1)%s];n=Math.min(n,Ic(e,o,c[0],c[1],i[0],i[1]))}return n}function u3(e){const[o,t]=Sn(e,0),n=$n.cx,s=$n.cz;for(let a=0;a+1<Hn.length;a++){const[c,i]=Hn[a],[f,d]=Hn[a+1],u=f-c,m=d-i,h=n*m-s*u;if(Math.abs(h)<1e-9)continue;const r=((c-o)*m-(i-t)*u)/h,p=((c-o)*s-(i-t)*n)/h;if(p>=-1e-4&&p<=1+1e-4)return r}return 8}function p3(e,o,t){const n=Si(),s=P1.every(([a,c])=>Number.isFinite(a)&&Number.isFinite(c))?P1:yn.centreRowPalms.items.map(a=>a.at);{const a=o(n),c=o(e.base.junctionStone),i=o(e.base.ironBlack),f=o(e.concrete),d=o(e.base.lawn),u=g=>g<=134.58?-.95:g<=135.8?o0(-.95,-2.18,gn(134.58,135.8,g)):g<=140.1?-2.18:o0(-2.18,-2.02,gn(140.1,140.5,g)),m=g=>g<=134?.95:g<=135.8?o0(.95,2.02,gn(134,135.8,g)):g<=140.1?2.02:o0(2.02,1.9,gn(140.1,140.5,g)),h=g=>o0(0,.006,gn(123,124.2,g)),r=(g,S,z=0)=>{const[w,v]=ce(g,S);return[w,l0(w,v)+z,v]},p=[],l=(g,S,z)=>{const w=Math.max(1,Math.ceil((S-g)/z));for(let v=0;v<w;v++)p.push(o0(g,S,v/w))};l(123,134,.5),l(134,134.58,.3),l(134.58,135.8,.3),l(135.8,140.1,.45),l(140.1,140.5,.25),p.push(140.5);for(let g=0;g+1<p.length;g++){const S=p[g],z=p[g+1],w=u(S),v=m(S),M=u(z),k=m(z),E=h(S),G=h(z),D=[w,w*.5,0,v*.5,v],A=[M,M*.5,0,k*.5,k];for(let q=0;q<4;q++)Dn(a,r(S,D[q],E),r(S,D[q+1],E),r(z,A[q+1],G),r(z,A[q],G));const T=r(S,w,E),I=r(z,M,G),R=r(S,v,E),W=r(z,k,G);a.quad([I[0],I[1]-.45,I[2]],[T[0],T[1]-.45,T[2]],T,I),a.quad([R[0],R[1]-.45,R[2]],[W[0],W[1]-.45,W[2]],W,R)}{const S=h(140.5),z=r(140.5,u(140.5),S),w=r(140.5,m(140.5),S);a.quad([w[0],w[1]-.45,w[2]],[z[0],z[1]-.45,z[2]],z,w)}const b=[{s0:134.02,s1:134.28,o0:-.95,o1:.95,segs:2},{s0:135.7,s1:136,o0:-2,o1:1.8,segs:4},{s0:134.32,s1:134.58,o0:-11.45,o1:-.75,segs:12}];for(const g of b)for(let S=0;S<g.segs;S++){const z=o0(g.o0,g.o1,S/g.segs),w=o0(g.o0,g.o1,(S+1)/g.segs);Ae(c,[r(g.s0,z,.011),r(g.s0,w,.011),r(g.s1,w,.011),r(g.s1,z,.011)],.04)}const y=[{s:135.25,o:.28,ls:.65,lo:.42,kind:"iron"},{s:135.25,o:-.35,ls:.56,lo:.34,kind:"concrete"},{s:132.4,o:-.15,ls:.38,lo:.38,kind:"iron"}];for(const g of y){const S=g.ls*.5,z=g.lo*.5;Ae(i,[r(g.s-S,g.o-z,.012),r(g.s-S,g.o+z,.012),r(g.s+S,g.o+z,.012),r(g.s+S,g.o-z,.012)],.03);const w=S-.035,v=z-.035,M=g.kind==="concrete"?f:i,k=g.kind==="concrete"?.015:.014;Ae(M,[r(g.s-w,g.o-v,k),r(g.s-w,g.o+v,k),r(g.s+w,g.o+v,k),r(g.s+w,g.o-v,k)],.025)}const x=(g,S,z,w,v,M)=>{for(let k=0;k<v;k++){const E=o0(g,S,k/v),G=o0(g,S,(k+1)/v);for(let D=0;D<M;D++){const A=o0(z,w,D/M),T=o0(z,w,(D+1)/M);Dn(d,r(E,A,.004),r(E,T,.004),r(G,T,.004),r(G,A,.004))}}};x(123,125.95,-4.85,-.95,4,4),x(125.95,134.58,-11.45,-.95,10,10)}{const a=o(n),c=o(e.base.painted),i=o(e.base.junctionStone),f=o(e.base.lawn),d=o(e.plaster);xr(a,Hn,.95,.95,1,2,(x,g)=>l0(x,g)+.003,.45,d);for(const x of z2.flights){if(x.id==="picasso-path-cervantes-steps")continue;const g=x.foot,S=x.toward,z=Jt(g,[S[0]-g[0],S[1]-g[1]]),w=0,v=x.risers,[M,k]=r0(z,w,0),[E,G]=r0(z,x.end,0),D=l0(M,k),A=l0(E,G),T=Math.max(.05,A-D),I=Math.min(D,A)-.25,R=-.95,W=x.across[1],q=(V,U,O)=>{const[Y,h0]=r0(z,V,U);return[Y,O,h0]};if(v[0]>w+.02){const V=D+.006;Ae(a,[q(w,R,V),q(w,W,V),q(v[0],W,V),q(v[0],R,V)],.032,V-.032),Ae(c,[q(w,R,V-.032),q(w,W,V-.032),q(v[0],W,V-.032),q(v[0],R,V-.032)],.1,I)}v.forEach((V,U)=>{const O=U+1<v.length?v[U+1]:x.end,[Y,h0]=r0(z,O,(R+W)*.5),y0=D+T*(U+1)/v.length+.008,m0=U+1===v.length?A+.008:Math.max(y0,l0(Y,h0)+.008),G0=m0-.032;Ae(c,[q(V,R,G0),q(V,W,G0),q(O,W,G0),q(O,R,G0)],.1,I);const B0=Math.min(V+.085,O);Ae(i,[q(V,R,m0),q(V,W,m0),q(B0,W,m0),q(B0,R,m0)],.032,G0),O>B0+.005&&Ae(a,[q(B0,R,m0),q(B0,W,m0),q(O,W,m0),q(O,R,m0)],.032,G0)});const _=W,L=.95,C=8,N=Math.max(.1,x.end-w),F=V=>{const U=Ue((V-w)/N,0,1),[O,Y]=r0(z,V,(_+L)*.5),h0=o0(D,A,U);return U<=.001||U>=.999?h0+.006:Math.max(h0,l0(O,Y))+.008};for(let V=0;V<C;V++){const U=o0(w,x.end,V/C),O=o0(w,x.end,(V+1)/C),Y=F(U),h0=F(O);Ae(a,[q(U,_,Y),q(U,L,Y),q(O,L,h0),q(O,_,h0)],.038),Ae(c,[q(U,_,Y-.038),q(U,L,Y-.038),q(O,L,h0-.038),q(O,_,h0-.038)],.1,I)}}const{offset:u,thickness:m,coping:h,below:r}=p1.wall,p=p1.lawnBelowPath;for(const[x,g]of p1.spans){const S=Math.max(2,Math.ceil((g-x)/1)),z=Array.from({length:S+1},(w,v)=>{const M=o0(x,g,v/S),k=u3(M),E=Sn(M,k),G=Sn(M,u),D=Sn(M,u+m),A=Sn(M,Math.max(u+m+.3,k-.95)),T=l0(E[0],E[1])-p,I=l0(G[0],G[1]),R=Math.min(I,T)-r,W=Math.max(T,I+.08)+h;return{outer:G,inner:D,edge:A,lawnY:T,footY:R,wallTopY:W}});ws(d,z.map(w=>({left:w.outer,right:w.inner,base:w.footY,top:w.wallTopY})));for(let w=0;w+1<z.length;w++){const v=z[w],M=z[w+1],k=[(v.inner[0]+v.edge[0])*.5,(v.inner[1]+v.edge[1])*.5],E=[(M.inner[0]+M.edge[0])*.5,(M.inner[1]+M.edge[1])*.5];Dn(f,[v.inner[0],v.lawnY,v.inner[1]],[k[0],v.lawnY,k[1]],[E[0],M.lawnY,E[1]],[M.inner[0],M.lawnY,M.inner[1]]),Dn(f,[k[0],v.lawnY,k[1]],[v.edge[0],v.lawnY,v.edge[1]],[M.edge[0],M.lawnY,M.edge[1]],[E[0],M.lawnY,E[1]])}for(const w of[z[0],z[z.length-1]]){const v=T1([w.inner,w.edge],1,!1).map(k=>k.p),M=Ta(v,!1);ws(d,v.map((k,E)=>{const G=M[E].nx*.09,D=M[E].nz*.09,A=Math.min(l0(k[0],k[1]),w.lawnY)-r;return{left:[k[0]-G,k[1]-D],right:[k[0]+G,k[1]+D],base:A,top:Math.max(w.lawnY+h,A+.08)}}))}}const l=no("picasso-west-lawn-strip");Ke(f,l,1.5,(x,g)=>l0(x,g)+.04),Co(d,l,.12,.06,.45,l0,!0,1);const b=no("picasso-west-brick-path"),y=o(e.base.terracotta);Ke(y,b,1.5,(x,g)=>l0(x,g)+.012),Zo(y,b,1.5,(x,g)=>l0(x,g)+.012,.45);{const x=[b[1],b[2],b[3]],g=o(e.concrete),S=o(e.base.pot);Co(g,x,.18,.018,.22,l0,!1,.8);const z=.09,w=.11,v=.094;for(let M=0;M+1<x.length;M++){const k=x[M],E=x[M+1],G=Math.hypot(E[0]-k[0],E[1]-k[1]);if(G<.05)continue;const D=Jt(k,[E[0]-k[0],E[1]-k[1]]),A=Math.max(1,Math.floor(G/w));for(let T=0;T<A;T++){const I=(T+.5)*(G/A)-v*.5,R=I+v,W=(q,_)=>{const[L,C]=r0(D,q,_);return[L,l0(L,C)+.03,C]};Ae(S,[W(I,-z),W(I,z),W(R,z),W(R,-z)],.06)}}}}{const a=o(e.asphalt),c=o(e.asphaltStripe),i=o(e.disabledBlue),f=o(e.concrete),d=o(e.plaster),u=o(e.base.soil),m=o(e.base.lawn),h=o(e.base.terracotta);Ke(a,Fs,2,(G,D)=>l0(G,D)),Zo(a,Fs,2,(G,D)=>l0(G,D),.45),Ke(a,Ns,2,(G,D)=>l0(G,D)-.002),Zo(a,Ns,2,(G,D)=>l0(G,D)-.002,.45);const r=(G,D)=>l0(G,D)+.016,p=.11;for(const[G,D]of[[2,74],[79,97.5]]){Je(c,$n,G,D,2.95-p*.5,2.95+p*.5,1.2,.2,r);const A=Math.round((D-G)/2.5);for(let T=0;T<=A;T++){const I=T===A?D:G+T*2.5;Je(c,$n,I-p*.5,I+p*.5,2.95-4.8,2.95,.2,1.2,r)}}const[l,b]=mo.centreRow.points,y=Math.hypot(b[0]-l[0],b[1]-l[1]),x=Jt(l,[b[0]-l[0],b[1]-l[1]]),g=s.map(([G,D])=>kt(x,G,D)[0]),S=(G,D)=>g.some(A=>Math.abs(G-A)<D),z=Math.ceil(y/1);for(let G=0;G<z;G++){const D=o0(0,y,G/z),A=o0(0,y,(G+1)/z);S((D+A)*.5,.65)||Je(c,x,D,A,-.06,.06,1,.2,r)}const w=Math.floor(y/2.5);for(let G=0;G<=w;G++){const D=Math.min(y,G*2.5);S(D,.85)||(Je(c,x,D-p*.5,D+p*.5,-4.8,0,.2,1.2,r),Je(c,x,D-p*.5,D+p*.5,0,4.8,.2,1.2,r))}const[v,M]=mo.southRow.points,k=Jt(v,[M[0]-v[0],M[1]-v[1]]),E=[0,3.2,6.4,8.9,11.4,14];Je(c,k,0,14,2.2-p*.5,2.2+p*.5,1,.2,r);for(const G of E)Je(c,k,G-p*.5,G+p*.5,-2.5,2.2,.2,1.2,r);for(const[G,D]of[[0,3.2],[3.2,6.4]]){const A=(G+D)*.5,T=-.25,I=.68;Je(i,k,A-I,A+I,T-I,T+I,I,I,r);const R=(L,C)=>l0(L,C)+.02,W=.09;Je(c,k,A-I-W,A+I+W,T-I-W,T-I,I,.1,R),Je(c,k,A-I-W,A+I+W,T+I,T+I+W,I,.1,R),Je(c,k,A-I-W,A-I,T-I,T+I,.1,I,R),Je(c,k,A+I,A+I+W,T-I,T+I,.1,I,R);const q=(L,C)=>{const[N,F]=r0(k,A-L,T+C);return[N,R(N,F),F]},_=(L,C,N,F)=>{Dn(c,q(L,N),q(C,N),q(C,F),q(L,F))};{const V=q(-.1,.34);for(let U=0;U<8;U++){const O=U/8*Math.PI*2,Y=(U+1)/8*Math.PI*2,h0=q(-.1+Math.cos(O)*.075,.34+Math.sin(O)*.075),y0=q(-.1+Math.cos(Y)*.075,.34+Math.sin(Y)*.075);gc(c,V,h0,y0,[V[0],V[2]],[h0[0],h0[2]],[y0[0],y0[2]])}}_(-.14,-.055,-.04,.23),_(-.08,.16,.07,.145),_(-.14,.21,-.06,.02),Dn(c,q(.14,-.02),q(.22,-.02),q(.34,-.34),q(.26,-.34)),_(.26,.4,-.34,-.265);{const V=115*Math.PI/180,U=348*Math.PI/180,O=12;for(let Y=0;Y<O;Y++){const h0=o0(V,U,Y/O),y0=o0(V,U,(Y+1)/O),m0=Math.cos(h0),G0=Math.sin(h0),B0=Math.cos(y0),N0=Math.sin(y0);Dn(c,q(-.1+m0*.14,-.17+G0*.14),q(-.1+m0*.22,-.17+G0*.22),q(-.1+B0*.22,-.17+N0*.22),q(-.1+B0*.14,-.17+N0*.14))}}}{const I=N=>-.32*Math.sin(Ue((N-1.5)/7,0,1)*Math.PI),R=N=>{const[F,V]=r0(k,N,1.95),U=l0(F,V)+.008,O=2.38+I(N),Y=Math.max(O+.92,3.28),[h0,y0]=r0(k,N,O),[m0,G0]=r0(k,N,Y),B0=Math.max(l0(h0,y0)+.28,l0(m0,G0)+.16);return{yFoot:U,yTop:B0}},W=R(2.452),q=R(3.948),_=Math.min(W.yFoot,q.yFoot)-.14,L=(N,F,V,U)=>{const[O,Y]=r0(k,N,F);return[O,o0(U.yFoot,U.yTop,V),Y]},C=4;for(let N=0;N<C;N++){const F=N/C,V=(N+1)/C,U=o0(1.95,3.25,F),O=o0(1.95,3.25,V);Ae(f,[L(2.452,U,F,W),L(2.452,O,V,W),L(3.948,O,V,q),L(3.948,U,F,q)],.14,_)}}{const[G,D]=Ve.binYard.front,A=Jt(G,[D[0]-G[0],D[1]-G[1]]);Je(c,A,5.2,7.3,-2.35,-2.25,1,.1,r),Je(c,A,7.25,7.35,-2.75,-1.9,.1,.5,r)}{const D=Jr,T=D-.24,[I,R]=ca,W=Array.from({length:36},(C,N)=>{const F=N/36*Math.PI*2,V=Math.cos(F),U=Math.sin(F),O=[I+V*D,R+U*D],Y=[I+V*T,R+U*T],h0=l0(O[0],O[1]),y0=l0(Y[0],Y[1]);return{left:O,right:Y,base:Math.min(h0,y0)-.12,top:Math.max(h0,y0)+.18}});zi(d,W);const q=3,_=(C,N)=>{const F=N/36*Math.PI*2,V=I+Math.cos(F)*C,U=R+Math.sin(F)*C;return[V,l0(V,U)+.14,U]},L=[I,l0(I,R)+.14,R];for(let C=0;C<36;C++){const N=(C+1)%36,F=(T+.02)/q,V=_(F,C),U=_(F,N);gc(u,L,U,V,[I,R],[U[0],U[2]],[V[0],V[2]]);for(let O=1;O<q;O++){const Y=(T+.02)*O/q,h0=(T+.02)*(O+1)/q;Dn(u,_(Y,C),_(h0,C),_(h0,N),_(Y,N))}}}for(const[G,D]of s){const A={ox:G,oz:D,ax:x.ax,az:x.az,cx:x.cx,cz:x.cz},T=.44,I=[r0(A,-T,-T),r0(A,T,-T),r0(A,T,T),r0(A,-T,T)];Co(d,I,.12,.16,.1,l0,!0,.5);const R=.4,W=l0(G,D)+.13,q=(_,L)=>{const[C,N]=r0(A,_,L);return[C,W,N]};Ae(u,[q(-R,-R),q(-R,R),q(R,R),q(R,-R)],.14)}{const G=no("picasso-gatehouse-island"),D=no("picasso-gatehouse-lawn");Ke(h,G,1.5,(T,I)=>l0(T,I)+.15),Co(d,G,.18,.165,.12,l0,!0,.8),Ke(m,D,1.2,(T,I)=>l0(T,I)+.195),Co(d,D,.14,.215,.08,l0,!0,.8);const A=no("picasso-entry-planter");Ke(u,A,1,(T,I)=>l0(T,I)+.22),Co(d,A,.18,.25,.12,l0,!0,.7)}}{const a=o(e.azulejo),c=o(e.base.terracotta),i=o(e.plaster),f=o(e.base.soil),d=o(e.gravel),u=o(e.base.coping),m=o(e.base.poolTile),[h,r]=mo.southRow.points,p=Jt(h,[r[0]-h[0],r[1]-h[1]]),l=[-p.cx,0,-p.cz],b=-1.2,y=2.45,x=3.95,g=13.4,S=I=>{const R=Ue((I-1.5)/7,0,1);return-.32*Math.sin(R*Math.PI)},z=I=>{const R=2.38+S(I),W=R+.44,q=Math.max(W+.48,3.28),[_,L]=r0(p,I,R),[C,N]=r0(p,I,W),[F,V]=r0(p,I,q),U=l0(_,L),O=Math.max(U+.28,l0(F,V)+.16),Y=(U+O)*.5;return{c1:R,c2:W,c3:q,x1:_,z1:L,x2:C,z2:N,x3:F,z3:V,y0:U,y1:Y,y2:O}},w=[[b,y,8],[x,g,20]];for(const[I,R,W]of w){for(let q=0;q<W;q++){const _=o0(I,R,q/W),L=o0(I,R,(q+1)/W),C=z(_),N=z(L);ls(a,[C.x1,C.y0-.02,C.z1],[N.x1,N.y0-.02,N.z1],[N.x1,N.y1-.025,N.z1],[C.x1,C.y1-.025,C.z1],[_,0],[L,0],[L,.154],[_,.154],l);const[F,V]=r0(p,_,C.c1-.02),[U,O]=r0(p,L,N.c1-.02);Ae(c,[[F,C.y1,V],[C.x2,C.y1,C.z2],[N.x2,N.y1,N.z2],[U,N.y1,O]],.032),ls(a,[C.x2,C.y1,C.z2],[N.x2,N.y1,N.z2],[N.x2,N.y2-.025,N.z2],[C.x2,C.y2-.025,C.z2],[_,0],[L,0],[L,.154],[_,.154],l);const[Y,h0]=r0(p,_,C.c2-.02),[y0,m0]=r0(p,L,N.c2-.02);Ae(c,[[Y,C.y2,h0],[C.x3,C.y2,C.z3],[N.x3,N.y2,N.z3],[y0,N.y2,m0]],.035)}for(const[q,_]of[[I,I+.06],[R-.06,R]]){const L=z(q),C=z(_),N=Math.min(L.y0,C.y0)-.14,F=(V,U,O)=>{const[Y,h0]=r0(p,V,U);return[Y,O,h0]};Ae(i,[F(q,L.c1+.004,L.y1-.025),F(q,L.c2+.004,L.y1-.025),F(_,C.c2+.004,C.y1-.025),F(_,C.c1+.004,C.y1-.025)],.12,N),Ae(i,[F(q,L.c2+.004,L.y2-.025),F(q,L.c3,L.y2-.025),F(_,C.c3,C.y2-.025),F(_,C.c2+.004,C.y2-.025)],.14,N)}}const v=wo.parterre.corners,M=no("picasso-formal-garden-courtyard"),[k]=kt(p,hn[0][0],hn[0][1]),[E]=kt(p,hn[1][0],hn[1][1]),G=[r0(p,k,3.25),r0(p,E,3.25),M[1],M[0],M[10],M[9],hn[3],hn[4]],D=(I,R)=>{const[W,q]=kt(p,I,R),_=l0(I,R);if(W>=b-.5&&W<=g+.5&&q<5.65){const L=z(Ue(W,b,g)),C=Math.max(.02,L.y2-l0(L.x3,L.z3));return _+o0(C,.02,gn(3.25,5.65,q))}return _+.02};Ke(c,G,1.8,D),Zo(c,G,1.8,D,.45),Ke(c,M,1.8,(I,R)=>l0(I,R)+.02,[v]),Zo(c,M,1.8,(I,R)=>l0(I,R)+.02,.45);const A=[[-59.2,32],[-57.5,31.3],[-55.3,32.8],[-53.6,35],[-54.4,36.6],[-56.8,35.5],[-58.8,33.8]];Co(i,A,.2,.24,.12,l0,!0,.7),Ke(f,Ya(A,.08),1,(I,R)=>l0(I,R)+.18);const T=[[-51.4,34.4],[-49.5,32.2],[-46.8,30.6],[-45,31.5],[-46.2,33.4],[-48.6,34.8],[-50.8,35.6]];Co(i,T,.2,.24,.12,l0,!0,.7),Ke(f,Ya(T,.08),1,(I,R)=>l0(I,R)+.18),Co(i,v,wo.parterre.kerb.width,wo.parterre.kerb.height,.14,l0,!0,.9),Ke(d,Ya(v,wo.parterre.kerb.width*.45),1.5,(I,R)=>l0(I,R)+.04);{const{centre:I,outerRadius:R,rimHeight:W,tierHeight:q}=wo.parterre.fountain,[_,L]=I,C=l0(_,L)+.04,N=R-.2,F=[[R+.04,-.1],[R,W-.06],[R+.05,W-.05],[R+.05,W],[N-.02,W],[N-.02,W-.06],[N,W-.06],[N,.08]];br(u,_,C,L,F,32),yr(m,_,C+W-.08,L,N-.01,32),br(u,_,C,L,[[.34,.08],[.32,.24],[.22,.34],[.18,.72],[.28,.8],[.62,.88],[.66,.94],[.58,.95],[.16,.88],[.13,1.16],[.32,1.24],[.34,1.28],[.12,1.25],[.06,q],[0,q]],24),yr(m,_,C+.92,L,.56,24)}}{const a=o(e.asphalt),c=o(e.concrete),i=o(e.laneConcrete),f=o(e.base.junctionStone),d=o(e.base.ironBlack),u=o(e.castIronGrate),m=o(e.base.terracotta),h=[sa[0],...na];xr(a,h,3.2,3.2,1.5,4,l0,.45),Je(a,zo,0,24,-12,-3,2,2.25,(g,S)=>l0(g,S)-.005,(g,S,z,w)=>[z,w]);const r=no("picasso-hotel-apron");Ke(a,r,2,(g,S)=>l0(g,S)-.004),Zo(a,r,2,(g,S)=>l0(g,S)-.004,.45);const p=no("picasso-beach-road-forecourt");Ke(a,p,2,(g,S)=>l0(g,S)-.004),Zo(a,p,2,(g,S)=>l0(g,S)-.004,.45);{const g=[[-18,47],[-13.8,57.5],[-8,64.4],[-4.7,68.8],[-.7,72.5],[2,73.2],[3.6,70.6],[-2.5,66.8],[-8,60.5],[-14.5,47.8]],S=(z,w)=>{const[v]=z1(z,w),[M,k]=Re(Ue(v,24,68),7.2);return Math.min(l0(z,w),l0(M,k)+.08)-.007};Ke(a,g,1.5,S),Zo(a,g,1.5,S,.55)}const l=no("picasso-service-pavement");Ke(c,l,1.2,(g,S)=>l0(g,S)+.12),Zo(c,l,1.2,(g,S)=>l0(g,S)+.12,.48);const b=[l[0],l[14],l[13],l[12]];Co(f,b,.14,.125,.45,l0,!1,.8);{const g=[[24.2,3.6,-1.7,.12],[27.5,3.85,-1.8,.085],[33,3.95,-1.2,.08],[36.3,4,-.5,.08],[42.5,3.85,.8,.08],[46.1,3.8,1.6,.08],[49.05,4.3,2.5,.07]],S=[];for(let v=0;v+1<g.length;v++){const[M,k,E,G]=g[v],[D,A,T,I]=g[v+1],R=Math.max(2,Math.ceil((D-M)/1.4));for(let W=0;W<R;W++){const q=W/R,_=(W+1)/R,L=o0(M,D,q),C=o0(M,D,_),N=o0(k,A,q),F=o0(k,A,_),V=o0(E,T,q),U=o0(E,T,_),O=l0(...Re(L,N))+o0(G,I,q),Y=l0(...Re(C,F))+o0(G,I,_),[h0,y0]=Re(L,N),[m0,G0]=Re(C,F),[B0,N0]=Re(L,V),[ct,w0]=Re(C,U);v===0&&W===0&&S.push([h0,y0]),S.push([m0,G0]),Ae(c,[[B0,O,N0],[h0,O,y0],[m0,Y,G0],[ct,Y,w0]],.52)}}Co(f,S,.14,.09,.48,l0,!1,.8);const z=[[-7.33,64.06],[-4.2,68.4],[-.2,72.1],[1.36,72.03]],w=[];for(let v=0;v+1<z.length;v++){const M=z[v],k=z[v+1],E=Math.hypot(k[0]-M[0],k[1]-M[1]);if(E<.05)continue;const G=Jt(M,[k[0]-M[0],k[1]-M[1]]),D=Math.max(2,Math.ceil(E/1.4));for(let A=0;A<D;A++){const T=o0(0,E,A/D),I=o0(0,E,(A+1)/D),[R,W]=r0(G,T,-.78),[q,_]=r0(G,I,-.78),[L,C]=r0(G,T,.3),[N,F]=r0(G,I,.3),V=l0(R,W)+.06,U=l0(q,_)+.06;A===0&&w.push([R,W]),w.push([q,_]),Ae(c,[[L,V,C],[R,V,W],[q,U,_],[N,U,F]],.52)}}Co(f,w,.14,.07,.48,l0,!1,.8)}{const g=Ve.binStoreDetails.street.ramp,S=.13,z=S+g.width,w=4,v=(M,k,E)=>{const[G,D]=Re(M,k);return[G,l0(G,D)+E,D]};for(let M=0;M<w;M++){const k=o0(g.to,g.from,M/w),E=o0(g.to,g.from,(M+1)/w),G=o0(.01,g.rise,M/w),D=o0(.01,g.rise,(M+1)/w);Ae(c,[v(k,z,G),v(k,S,G),v(E,S,D),v(E,z,D)],.14)}Ae(c,[v(0,z,g.rise),v(0,S,g.rise),v(1.55,S,g.rise),v(1.55,z,g.rise)],.14)}const y=no("picasso-beach-lane-concrete");Ke(c,y,1.6,(g,S)=>l0(g,S)-.008),Zo(c,y,1.6,(g,S)=>l0(g,S)-.008,.45),Je(i,Rs,0,Gs,-1.7,1.7,1,.85,(g,S)=>l0(g,S)+.004,(g,S)=>[g,-S]);{const g=Gs-.55,S=Math.ceil(g/1),z=(w,v,M)=>{const[k,E]=ln(w,v);return[k,l0(k,E)+M,E]};for(let w=0;w<S;w++){const v=o0(0,g,w/S),M=o0(0,g,(w+1)/S);Ae(c,[z(v,-1.65,.12),z(v,-2.95,.12),z(M,-2.95,.12),z(M,-1.65,.12)],.48)}Co(f,[ln(0,-1.65),ln(g,-1.65)],.14,.125,.45,l0,!1,1)}const x=(g,S,z,w)=>{const v=z*.5,M=w*.5,k=S-v,E=S+v,G=g-M,D=g+M,A=(L,C,N)=>{const[F,V]=ln(L,C);return[F,l0(F,V)+N,V]},T=.035,I=Math.max(4,Math.round(z/.5));Ae(d,[A(G,E,.008),A(G,k,.008),A(D,k,.008),A(D,E,.008)],.045),Ae(d,[A(G,E,.015),A(G,k,.015),A(G+T,k,.015),A(G+T,E,.015)],.04),Ae(d,[A(D-T,E,.015),A(D-T,k,.015),A(D,k,.015),A(D,E,.015)],.04),Ae(d,[A(G,k+T,.015),A(G,k,.015),A(D,k,.015),A(D,k+T,.015)],.04),Ae(d,[A(G,E,.015),A(G,E-T,.015),A(D,E-T,.015),A(D,E,.015)],.04);const R=k+T,W=E-T,q=G+T,_=D-T;for(let L=0;L<I;L++){const C=o0(R,W,L/I),N=o0(R,W,(L+1)/I),F=L/I*z,V=(L+1)/I*z;ua(u,A(q,C,.016),A(q,N,.016),A(_,N,.016),A(_,C,.016),[F,0],[V,0],[V,.5],[F,.5])}};x(16,0,3.3,.38);{const[g,S]=An.mouth.grate.centre,[z,w]=kt(Rs,g,S);x(z,-w,An.mouth.grate.length,An.mouth.grate.width)}Je(m,Rs,34.95,Gs,-5.5,6.5,.55,.85,(g,S)=>l0(g,S)-.02,(g,S,z,w)=>[z,w]),Je(m,Rs,Gs,40,-5.5,6.5,.85,.85,(g,S)=>l0(g,S)+.003,(g,S,z,w)=>[z,w]),Zo(m,[ln(34.95,5.5),ln(34.95,-6.5),ln(40,-6.5),ln(40,5.5)],1.5,(g,S)=>l0(g,S)-.02,.45)}{const a=o(t),c=[sa[0],...na],i=[ce(123,0),ce(140.5,0)],f=no("picasso-service-pavement"),d=[Fs,Ns,hn,no("picasso-formal-garden-courtyard"),f,no("picasso-hotel-apron"),no("picasso-beach-road-forecourt"),no("picasso-beach-lane-concrete"),no("picasso-west-lawn-strip"),no("picasso-west-brick-path")],u=(S,z)=>{let w=Math.min(Math.max(0,Fo(S,z,c)-3.2),Math.max(0,Fo(S,z,Hn)-1),Math.max(0,Fo(S,z,k1)-3),Math.max(0,Fo(S,z,i)-2.2));if(w>0){for(const R of d)if(w=Math.min(w,d3(S,z,R)),w===0)break}const v=gn(-112,-118,S)*gn(-32,-38,z),M=o0(.1,.12,v);let k=w<=4?.35:o0(.35,M,gn(4,8,w)),E=l0(S,z);const[G,D]=z1(S,z),A=S>=-15&&S<=12&&z>=45&&z<=78,T=G>=20&&G<=78&&D>=-4&&D<=8;if((A||T)&&(k=Math.max(k,.45),T||D<=9.5)){const[R,W]=Re(Ue(G,20,74),7.5);E=Math.min(E,l0(R,W))}let I=E-k;return z>=100&&S>=10?I=Math.min(I,-2.65):z>=102.5&&S>=-60&&(I=Math.min(I,-2.05)),I},m=ce(123,-6),h=ce(123,3),r=Math.max(-75,ce(123,0)[0]+18),p=[m,[-118,-35],[-145,-35],[-145,-95],[-115,-95],[-115,so.z0],[so.x1,so.z0],[so.x1,so.z1],[-84,so.z1],[-84,34],h];Ke(a,p,2,u,[f]);const l=(S,z,w)=>{const v=T1(S,z,!1),M=(k,E,G,D,A,T,I,R,W)=>{const q=Math.max(A,I),_=Math.max(T,R),L=Math.min(A,I)-.04,C=Math.min(T,R)-.04,F=A+T>=I+R?W:[-W[0],0,-W[2]];ls(a,[k[0],L,k[1]],[E[0],C,E[1]],[E[0],_,E[1]],[k[0],q,k[1]],[G,L],[D,C],[D,_],[G,q],F)};for(let k=0;k+1<v.length;k++){const E=v[k].p,G=v[k+1].p,D=v[k].s,A=v[k+1].s,T=G[0]-E[0],I=G[1]-E[1],R=Math.hypot(T,I);if(R<1e-5)continue;const W=[-I/R,0,T/R],q=u(E[0],E[1]),_=u(G[0],G[1]),L=w(E[0],E[1]),C=w(G[0],G[1]),N=q-L,F=_-C;if(N*F<-1e-6){const V=-N/(F-N),U=[o0(E[0],G[0],V),o0(E[1],G[1],V)],O=o0(D,A,V),Y=o0(q,_,V);M(E,U,D,O,q,Y,L,Y,W),M(U,G,O,A,Y,_,Y,C,W)}else M(E,G,D,A,q,_,L,C,W)}};l([[-145,-35],[-118,-35],m],1,()=>0),l([h,[-84,34],[-84,so.z1],[r,so.z1]],1,()=>0);const b=-.27-.014,y=[-6,-5,-4,-3,-2,-1,0,1,2,3],x=y.map(S=>ce(123,S)),g=S=>S<=-5?o0(0,b,Ue(S+6,0,1)):S>=2?o0(b,0,Ue(S-2,0,1)):b;for(let S=0;S+1<y.length;S++){const z=y[S],w=y[S+1],v=x[S],M=x[S+1],k=M[0]-v[0],E=M[1]-v[1],G=Math.hypot(k,E);if(G<1e-5)continue;const D=[-E/G,0,k/G],A=u(v[0],v[1]),T=u(M[0],M[1]),I=g(z),R=g(w),W=A-I,q=T-R,_=(L,C,N,F,V,U,O,Y)=>{const h0=Math.max(V,O),y0=Math.max(U,Y),m0=Math.min(V,O)-.04,G0=Math.min(U,Y)-.04,B0=V+U>=O+Y?D:[-D[0],0,-D[2]];ls(a,[L[0],m0,L[1]],[C[0],G0,C[1]],[C[0],y0,C[1]],[L[0],h0,L[1]],[N,m0],[F,G0],[F,y0],[N,h0],B0)};if(W*q<-1e-6){const L=-W/(q-W),C=[o0(v[0],M[0],L),o0(v[1],M[1],L)],N=o0(z,w,L),F=o0(A,T,L);_(v,C,z,N,A,F,I,F),_(C,M,N,w,F,T,F,R)}else _(v,M,z,w,A,T,I,R)}}{const a=o(e.sea),c=-120,i=220,f=106,d=330,u=-2.6,m=1.2,h=12,r=8;for(let p=0;p<h;p++){const l=o0(c,i,p/h),b=o0(c,i,(p+1)/h);for(let y=0;y<r;y++){const x=o0(f,d,y/r),g=o0(f,d,(y+1)/r),S=o0(u,m,y/r),z=o0(u,m,(y+1)/r);ua(a,[l,S,x],[b,S,x],[b,z,g],[l,z,g],[l,x],[b,x],[b,g],[l,g])}}}}const Be=`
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
`;function m3(e){if(typeof document>"u")return At({key:`x3-sign-${e}-fallback`,surface:"PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){ PS s = newPS(); s.albedo = vec3(0.85); s.rough = 0.55; return s; }"});const o=document.createElement("canvas"),t=e==="picasso"||e==="juangris"||e==="comunidad"||e==="90miles";o.width=t?512:256,o.height=t?128:256;const n=o.getContext("2d");if(n)if(e==="picasso"||e==="juangris"){n.fillStyle="#f2efe8",n.fillRect(0,0,o.width,o.height),n.strokeStyle="#222938",n.lineWidth=6,n.strokeRect(6,6,o.width-12,o.height-12),n.fillStyle="#172235",n.font="bold 46px Georgia, serif",n.textAlign="center",n.textBaseline="middle";const c=e==="picasso"?"CALLE DE PICASSO":"CALLE DE JUAN GRIS";n.fillText(c,o.width/2,o.height/2+2,o.width-36),n.strokeStyle="rgba(80,80,75,0.22)",n.lineWidth=2;for(let i=64;i<o.width;i+=64)n.beginPath(),n.moveTo(i,8),n.lineTo(i,o.height-8),n.stroke()}else e==="moto-p"?(n.fillStyle="#0e4ea3",n.fillRect(0,0,256,256),n.strokeStyle="#f4f6f9",n.lineWidth=10,n.strokeRect(10,10,236,236),n.fillStyle="#ffffff",n.font="bold 150px Arial, sans-serif",n.textAlign="left",n.textBaseline="middle",n.fillText("P",32,118),n.strokeStyle="#ffffff",n.lineWidth=9,n.beginPath(),n.arc(146,198,22,0,Math.PI*2),n.stroke(),n.beginPath(),n.arc(212,198,22,0,Math.PI*2),n.stroke(),n.beginPath(),n.moveTo(146,198),n.lineTo(170,168),n.lineTo(202,168),n.lineTo(212,198),n.moveTo(192,150),n.lineTo(210,150),n.stroke()):e==="extintor"?(n.fillStyle="#c11818",n.fillRect(0,0,256,256),n.strokeStyle="#f5f5f5",n.lineWidth=8,n.strokeRect(8,8,240,240),n.fillStyle="#ffffff",n.fillRect(102,76,52,98),n.fillRect(114,56,28,22),n.beginPath(),n.moveTo(142,62),n.lineTo(180,48),n.lineTo(184,62),n.lineTo(144,72),n.fill(),n.font="bold 36px Arial, sans-serif",n.textAlign="center",n.textBaseline="middle",n.fillText("EXTINTOR",128,214)):e==="rubbish"?(n.fillStyle="#f4f2ec",n.fillRect(0,0,256,256),n.strokeStyle="#8a8a85",n.lineWidth=8,n.strokeRect(4,4,248,248),n.fillStyle="#1c1f24",n.textAlign="center",n.textBaseline="middle",n.font="bold 34px Arial, sans-serif",n.fillText("RUBBISH",128,56),n.font="bold 30px Arial, sans-serif",n.fillText("COLLECTION",128,96),n.fillStyle="#4a4e54",n.fillRect(36,128,184,3),n.fillStyle="#1c1f24",n.font="bold 32px Arial, sans-serif",n.fillText("DEPOSITO",128,168),n.fillText("BASURA",128,208)):e==="comunidad"?(n.fillStyle="#efeae0",n.fillRect(0,0,512,128),n.fillStyle="#1d2833",n.textAlign="center",n.textBaseline="middle",n.font="bold 34px Georgia, serif",n.fillText("COMUNIDAD VILLACANA",256,46),n.font="bold 30px Georgia, serif",n.fillText("OFICINAS",256,92)):e==="oficinas-board"?(n.fillStyle="#f2efe7",n.fillRect(0,0,256,256),n.strokeStyle="#3a424a",n.lineWidth=8,n.strokeRect(8,8,240,240),n.fillStyle="#22303c",n.textAlign="center",n.font="bold 24px Georgia, serif",n.fillText("OFICINAS",128,62),n.fillText("VILLACANA",128,96),n.fillStyle="#5c6770",n.fillRect(42,120,172,3),n.fillRect(52,146,152,8),n.fillRect(62,172,132,8),n.fillRect(58,198,140,8)):e==="90miles"?(n.fillStyle="#141618",n.fillRect(0,0,512,128),n.strokeStyle="#d8d4ca",n.lineWidth=4,n.strokeRect(6,6,500,116),n.fillStyle="#f4f2ec",n.textAlign="center",n.textBaseline="middle",n.font="italic bold 66px Georgia, serif",n.fillText("90 miles",256,66)):e==="wheelchair"&&(n.fillStyle="#0e4ea3",n.fillRect(0,0,256,256),n.strokeStyle="#f4f6f9",n.lineWidth=10,n.strokeRect(10,10,236,236),n.fillStyle="#ffffff",n.strokeStyle="#ffffff",n.lineWidth=16,n.lineCap="round",n.lineJoin="round",n.beginPath(),n.arc(114,62,16,0,Math.PI*2),n.fill(),n.beginPath(),n.moveTo(114,86),n.lineTo(116,148),n.lineTo(172,148),n.lineTo(192,196),n.moveTo(116,118),n.lineTo(158,118),n.stroke(),n.beginPath(),n.arc(114,166,44,.25*Math.PI,1.38*Math.PI),n.stroke());const s=new I1(o);s.anisotropy=4,s.needsUpdate=!0;const a=At({key:`x3-sign-${e}`,uniforms:{uSign:{value:s}},surface:Be+`
uniform sampler2D uSign;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  vec3 texC = texture2D(uSign, clamp(uv, 0.0, 1.0)).rgb;
  s.albedo = pow(max(texC, vec3(0.0)), vec3(2.2));
  s.emissive = x3Bounce(s.albedo, wn, 0.92);
  s.rough = 0.50;
  return s;
}`});return a.name=`x3-sign-${e}`,a}function v3(e){const o=new Map,t=E=>{let G=o.get(E);return G||(G=m3(E),o.set(E,G)),G},n=At({key:"x3-asphalt",surface:Be+`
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
}`}),s=At({key:"x3-stripe",surface:Be+`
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
}`}),a=At({key:"x3-blue-paint",surface:Be+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float grit = vnoise2(wp.xz * 140.0);
  float wear = fbm2(wp.xz * 3.0);
  s.albedo = mix(vec3(0.14, 0.33, 0.56), vec3(0.24, 0.48, 0.74), wear) * (0.88 + 0.20 * grit);
  s.emissive = x3Bounce(s.albedo, wn, 0.64);
  s.rough = 0.82;
  s.height = 0.0011 * grit;
  return s;
}`}),c=At({key:"x3-concrete",surface:Be+`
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
}`}),i=At({key:"x3-lane-concrete",surface:Be+`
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
}`}),f=At({key:"x3-azulejo",surface:Be+`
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
}`}),d=At({key:"x3-gravel",surface:Be+`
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
}`}),u=At({key:"x3-bin-dado",surface:Be+`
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
}`}),m=At({key:"x3-plaster",surface:Be+`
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
}`}),h=At({key:"x3-sandstone",surface:Be+`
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
}`}),r=At({key:"x3-red-stripe",surface:Be+`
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
}`}),p=At({key:"x3-blue-bollard",surface:Be+`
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
}`}),l=At({key:"x3-car-paint",surface:Be+`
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
}`}),b=At({key:"x3-car-glass",surface:Be+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = vec3(0.035, 0.05, 0.065);
  s.emissive = x3Bounce(vec3(0.14, 0.18, 0.22), wn, 0.35);
  s.rough = 0.05;
  s.metal = 0.22;
  s.clear = 0.96;
  s.ccRough = 0.03;
  return s;
}`}),y=At({key:"x3-tyre",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = vec3(0.055, 0.055, 0.06) * (0.85 + 0.25 * vnoise(wp * 45.0));
  s.rough = 0.92;
  return s;
}`}),x=At({key:"x3-yellow-bin",surface:Be+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float scuff = fbm3(wp * 4.5);
  s.albedo = vec3(0.86, 0.66, 0.05) * (0.86 + 0.20 * scuff);
  s.emissive = x3Bounce(s.albedo, wn, 0.68);
  s.rough = 0.50;
  return s;
}`}),g=At({key:"x3-green-igloo",surface:Be+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float scuff = fbm3(wp * 4.0);
  s.albedo = vec3(0.08, 0.38, 0.18) * (0.88 + 0.18 * scuff);
  s.emissive = x3Bounce(s.albedo, wn, 0.65);
  s.rough = 0.42;
  s.clear = 0.22;
  return s;
}`}),S=At({key:"x3-grey-bin",surface:Be+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float scuff = fbm3(wp * 4.5);
  s.albedo = vec3(0.30, 0.32, 0.34) * (0.86 + 0.22 * scuff);
  s.emissive = x3Bounce(s.albedo, wn, 0.68);
  s.rough = 0.58;
  return s;
}`}),z=At({key:"x3-maroon-metal",surface:Be+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float slat = smoothstep(0.25, 0.75, fract(uv.y * 16.0));
  s.albedo = vec3(0.28, 0.10, 0.08) * (0.78 + 0.28 * slat);
  s.emissive = x3Bounce(s.albedo, wn, 0.68);
  s.metal = 0.32;
  s.rough = 0.52;
  s.height = slat * 0.003;
  return s;
}`}),w=At({key:"x3-foliage",params:{side:_o},translucency:!0,surface:Be+`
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
}`}),v=At({key:"x3-sea",surface:`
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
}`}),M=At({key:"x3-breeze-block",surface:Be+`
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
}`}),k=At({key:"x3-cast-grate",surface:Be+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  vec2 panel = fract(uv * vec2(2.0, 2.0));
  float border = step(0.07, panel.x) * step(panel.x, 0.93) * step(0.08, panel.y) * step(panel.y, 0.92);
  float diag = fract((panel.x + panel.y) * 6.5);
  float slot = border * step(0.42, diag) * step(diag, 0.76);
  vec3 iron = vec3(0.22, 0.21, 0.19) * (0.88 + 0.22 * vnoise2(wp.xz * 95.0));
  vec3 gap = vec3(0.04, 0.04, 0.045);
  s.albedo = mix(iron, gap, slot);
  s.emissive = x3Bounce(s.albedo, wn, 0.48);
  s.metal = mix(0.55, 0.05, slot);
  s.rough = mix(0.62, 0.96, slot);
  s.height = (1.0 - slot) * 0.005;
  return s;
}`});return{base:e,asphalt:n,asphaltStripe:s,disabledBlue:a,concrete:c,laneConcrete:i,azulejo:f,gravel:d,binDado:u,plaster:m,sandstone:h,redStripe:r,blueBollard:p,carPaint:l,carGlass:b,tyre:y,yellowBin:x,greenIgloo:g,greyBin:S,maroonMetal:z,leaf:w,sea:v,breezeBlock:M,castIronGrate:k,sign:t}}const i0=(e,o,t)=>new s0(e,o,t);function g3(e,o,t){let n=t[0],s=1/0;for(let a=0;a+1<t.length;a++){const[c,i]=t[a],[f,d]=t[a+1],u=f-c,m=d-i,h=u*u+m*m,r=h>1e-9?Math.max(0,Math.min(1,((e-c)*u+(o-i)*m)/h)):0,p=c+u*r,l=i+m*r,b=(e-p)*(e-p)+(o-l)*(o-l);b<s&&(s=b,n=[p,l])}return n}function Xa(e,o){const[t,n]=g3(e,o,Hn);return l0(t,n)-.03}function ke(e,o,t,n,s,a,c,i,f,d,u){const m=-s,h=n,r=(p,l,b)=>[o+n*p+m*b,l,t+s*p+h*b];e.quad(r(a,d,f),r(c,d,f),r(c,u,f),r(a,u,f)),e.quad(r(c,d,i),r(a,d,i),r(a,u,i),r(c,u,i)),e.quad(r(c,d,f),r(c,d,i),r(c,u,i),r(c,u,f)),e.quad(r(a,d,i),r(a,d,f),r(a,u,f),r(a,u,i)),e.quad(r(a,u,f),r(c,u,f),r(c,u,i),r(a,u,i)),e.quad(r(a,d,i),r(c,d,i),r(c,d,f),r(a,d,f))}function bo(e,o,t){const[n,s,a,c]=o,[i,f,d,u]=t;e.quad(c,a,d,u),e.quad(s,n,i,f),e.quad(a,s,f,d),e.quad(n,c,u,i),e.quad(u,d,f,i),e.quad(n,s,a,c)}function Ia(e,o,t,n,s,a,c,i){const f=new s0(-Math.sin(t),0,Math.cos(t)).multiplyScalar(s*.5),d=o.clone().add(new s0(Math.cos(t)*n,a-c,Math.sin(t)*n)),u=o.clone().lerp(d,.48);u.y+=c*.28,e.seed=i,e.quad(pe(o),pe(u.clone().add(f)),pe(d),pe(u.sub(f)))}function qe(e,o,t,n,s,a,c,i){const f=t.clone().normalize(),d=Math.abs(f.y)>.92?i0(1,0,0):i0(0,1,0),u=f.clone().cross(d).normalize(),m=u.clone().cross(f).normalize(),h=Math.cos(a),r=Math.sin(a),p=u.clone().multiplyScalar(h).addScaledVector(m,r).multiplyScalar(s*.5),l=m.clone().multiplyScalar(h).addScaledVector(u,-r),b=o.clone().addScaledVector(f,n),y=o.clone().addScaledVector(f,n*.48).addScaledVector(l,c);e.seed=i,e.quad(pe(o),pe(y.clone().add(p)),pe(b),pe(y.clone().sub(p)))}function pa(e,o,t,n,s,a,c,i,f,d,u){const m=n.clone().addScaledVector(s,a);q0(e,n,m,.011,.004,4);for(let h=0;h<f;h++){const r=.25+.75*h/Math.max(1,f-1),p=n.clone().lerp(m,r),l=h*2.39996+t()*.55,b=c*P(t,.78,1.22),y=i*P(t,.8,1.2),x=b*P(t,.22,.65),g=b*P(t,.16,.44);Ia(o,p,l,b,y,x,g,P(t,d,u))}}function wn(e,o,t,n,s,a,c,i=18,f){const d=f??l0(s,a),u=n()*Math.PI*2,m=P(n,.18,.52),h=11;let r=i0(s,d-.18,a);for(let b=1;b<=h;b++){const y=b/h,x=Math.sin(y*Math.PI*.78)*m,g=i0(s+Math.cos(u)*x,d-.18+(c+.18)*y,a+Math.sin(u)*x),S=o0(.29,.145,(b-1)/h)*(b===1?1.12:1),z=o0(.29,.145,y)*(1+.05*(b%2*2-1));q0(e,r,g,S,z,7),r=g}const p=r.clone().add(i0(0,.34,0));q0(e,r.clone().add(i0(0,-.18,0)),p,.21,.16,7);for(let b=0;b<6;b++){const y=b/6*Math.PI*2+n()*.3,x=r.clone().add(i0(Math.cos(y)*.14,-.08,Math.sin(y)*.14)),g=r.clone().add(i0(Math.cos(y)*.44,-.68-n()*.28,Math.sin(y)*.44));q0(e,x,g,.036,.012,4)}const l=r.clone().add(i0(0,.18,0));for(let b=0;b<i;b++){const y=b<5?0:b<12?1:2,x=b*2.39996+n()*.28,g=Math.cos(x),S=Math.sin(x),z=-S,w=g,v=(y===0?1.85:y===1?2.55:2.35)*P(n,.88,1.14),M=y===0?1.35:y===1?.72:.12,k=y===0?-.15:y===1?-.85:-1.55,E=5;let G=l.clone();for(let D=1;D<=E;D++){const A=D/E,T=Math.sin(A*Math.PI*.85)*M+A*A*k,I=l.clone().add(i0(g*v*A,T,S*v*A));q0(o,G,I,o0(.028,.008,(D-1)/E),o0(.028,.005,A),4);const R=D===1?1:2;for(let W=0;W<R;W++){const q=(W+.5)/R,_=(D-1+q)/E;if(_<.16)continue;const L=G.clone().lerp(I,q),C=Math.sin(Math.min(1,(_-.12)/.88)*Math.PI),N=(.36+.44*C)*P(n,.88,1.12),F=.055+.03*C,V=P(n,.55,.88);for(const U of[-1,1]){const O=i0(z*U*.76+g*.48,.24-.55*_,w*U*.76+S*.48).normalize(),Y=L.clone().addScaledVector(O,N*.52);Y.y+=.05;const h0=L.clone().addScaledVector(O,N);h0.y-=N*.36;const y0=i0(g*F*.5,.02,S*F*.5);t.seed=V,t.quad(pe(L),pe(Y.clone().add(y0)),pe(h0),pe(Y.clone().sub(y0)))}}G=I}}}function ys(e,o,t,n,s,a,c,i=0){const f=l0(s,a)+i,d=1.05*c,u=i0(s,f-.16-i,a),m=i0(s+P(n,-.06,.06),f+d,a+P(n,-.06,.06));q0(e,u,m,.19*c,.15*c,7);const h=13;for(let r=0;r<h;r++){const p=r*2.39996+n()*.25,l=r<4?.88:r<9?.52:.16,b=(.72+n()*.28)*c,y=Math.cos(p),x=Math.sin(p),g=m.clone().add(i0(y*b*Math.cos(l),Math.sin(l)*b,x*b*Math.cos(l)));q0(o,m,g,.022*c,.014*c,4);const S=(.62+n()*.16)*c;for(let z=-3;z<=3;z++){const w=p+z*.26,v=S*(1-Math.abs(z)*.07),M=(.24-Math.abs(z)*.04)*c,k=(.28+Math.abs(z)*.05)*c;Ia(t,g,w,v,.095*c,M,k,P(n,.42,.78))}}}function w3(e,o,t,n,s,a,c=.16){const i=l0(n,s),f=i+c,d=i0(n,f+.68,s);q0(e,i0(n,i-.15,s),d,.19,.135,8);const u=i0(n,f+a,s);q0(o,d.clone().add(i0(0,-.06,0)),u,.115,.062,6);for(let m=0;m<18;m++){const h=m*2.39996+P(t,-.18,.18),r=m/18,p=i0(n+Math.cos(h)*.05,f+.56+r*.55,s+Math.sin(h)*.05),l=.28+P(t,.14,.62),b=n+Math.cos(h)*l,y=s+Math.sin(h)*l,x=i0(b,p.y+P(t,.16,.34),y),g=f+a*P(t,.62,.98),S=i0(b+Math.cos(h)*.05,g,y+Math.sin(h)*.05);if(q0(o,p,x,.088,.072,6),q0(o,x,S,.074,.042,6),m%2===0){const z=x.clone().lerp(S,.38),w=z.x+Math.cos(h+.35)*.22,v=z.z+Math.sin(h+.35)*.22,M=i0(w,z.y+.16,v),k=i0(w,g-P(t,.12,.36),v);q0(o,z,M,.058,.048,6),q0(o,M,k,.05,.03,6)}}}function Za(e,o,t,n,s,a,c=0){const i=l0(n,s),f=i0(n,i+c+.42*a,s);q0(e,i0(n,i-.14,s),f,.085*a,.065*a,6);for(let d=0;d<20;d++){const u=d/20,m=d*2.39996+t()*.2,h=(.58+.26*(1-Math.abs(u-.5)))*a,r=(.58*u-.06)*a,p=.07*a,l=f.clone().add(i0(0,(u-.5)*.14*a,0));Ia(o,l,m,h,.075*a,r,p,P(t,.32,.65))}}function ma(e,o,t,n,s,a=20,c=1,i=1){const f=s.length;if(f<2)return;const d=[];for(let h=0;h<f;h++){const r=s[Math.max(0,h-1)],p=s[Math.min(f-1,h+1)],l=p[0]-r[0],b=p[1]-r[1],y=Math.hypot(l,b)||1;d.push([b/y,-l/y])}const u=a+1,m=e.vertexCount;for(let h=0;h<f;h++){const[r,p]=s[h],[l,b]=d[h],y=i>1e-6?Math.max(0,Math.min(1,p/i)):0;for(let x=0;x<=a;x++){const g=x/a*Math.PI*2,S=Math.cos(g),z=Math.sin(g),w=x/a*c;e.vertex([o+S*r,t+p,n+z*r],r<1e-5?[0,b>=0?1:-1,0]:[S*l,b,z*l],w,y)}}for(let h=0;h+1<f;h++)for(let r=0;r<a;r++){const p=m+h*u+r,l=m+h*u+r+1,b=m+(h+1)*u+r,y=m+(h+1)*u+r+1;e.tri(l,p,b),e.tri(l,b,y)}}function Ms(e,o,t,n,s,a,c,i=10,f=6){const d=i+1,u=e.vertexCount;for(let m=0;m<=f;m++){const h=-Math.PI*.5+m/f*Math.PI,r=Math.cos(h),p=Math.sin(h);for(let l=0;l<=i;l++){const b=l/i*Math.PI*2,y=Math.cos(b),x=Math.sin(b),g=y*r,S=p,z=x*r;e.vertex([o+g*s,t+S*a,n+z*c],[g,S,z],l/i,m/f)}}for(let m=0;m<f;m++)for(let h=0;h<i;h++){const r=u+m*d+h,p=u+m*d+h+1,l=u+(m+1)*d+h,b=u+(m+1)*d+h+1;e.tri(p,r,l),e.tri(p,l,b)}}function x3(e,o,t=2){let n=e.map(s=>[s[0],s[1]]);for(let s=0;s<t&&!(n.length<3);s++){const a=[];o||a.push(n[0]);const c=o?n.length:n.length-1;for(let i=0;i<c;i++){const f=n[i],d=n[(i+1)%n.length];a.push([f[0]*.75+d[0]*.25,f[1]*.75+d[1]*.25]),a.push([f[0]*.25+d[0]*.75,f[1]*.25+d[1]*.75])}o||a.push(n[n.length-1]),n=a}return n}function Ss(e,o,t,n,s,a,c,i=0,f=.12,d=.38,u=2,m=l0){const h=u>0?x3(n,c,u):[...n],r=h.length;if(r<(c?3:2))return;const l=s*.82*.5,b=a*.93,y=Math.min(.1,b*.2),x=Math.min(.075,l*.28),g=[];for(let v=0;v<r;v++){const M=h[c?(v-1+r)%r:Math.max(0,v-1)],k=h[v],E=h[c?(v+1)%r:Math.min(r-1,v+1)];let G=k[0]-M[0],D=k[1]-M[1];const A=Math.hypot(G,D);A>1e-6&&(G/=A,D/=A);let T=E[0]-k[0],I=E[1]-k[1];const R=Math.hypot(T,I);R>1e-6&&(T/=R,I/=R);let W=A>1e-6&&R>1e-6?G+T:R>1e-6?T:G,q=A>1e-6&&R>1e-6?D+I:R>1e-6?I:D;const _=Math.hypot(W,q)||1;W/=_,q/=_;const L=-q,C=W;let N=1;if(A>1e-6&&R>1e-6){const F=L*-D+C*G;N=F>.4?Math.min(1.35,1/F):1.35}g.push({rx:L,rz:C,scale:N})}const S=h.map(([v,M])=>m(v,M)),z=(v,M,k)=>[h[v][0]+g[v].rx*M*g[v].scale,k,h[v][1]+g[v].rz*M*g[v].scale],w=c?r:r-1;for(let v=0;v<w;v++){const M=(v+1)%r,k=S[v]-.14,E=S[M]-.14,G=S[v]+i+b,D=S[M]+i+b,A=G-y,T=D-y;e.quad(z(v,l,k),z(M,l,E),z(M,l*.96,T),z(v,l*.96,A)),e.quad(z(v,l*.96,A),z(M,l*.96,T),z(M,l-x,D),z(v,l-x,G)),e.quad(z(M,-l,E),z(v,-l,k),z(v,-l*.96,A),z(M,-l*.96,T)),e.quad(z(M,-l*.96,T),z(v,-l*.96,A),z(v,-(l-x),G),z(M,-(l-x),D)),e.quad(z(v,-(l-x),G),z(v,l-x,G),z(M,l-x,D),z(M,-(l-x),D)),e.quad(z(v,l,k),z(v,-l,k),z(M,-l,E),z(M,l,E))}if(!c){const v=S[0]-.14,M=S[0]+i+b;e.quad(z(0,-l,v),z(0,l,v),z(0,l-x,M),z(0,-(l-x),M));const k=r-1,E=S[k]-.14,G=S[k]+i+b;e.quad(z(k,l,E),z(k,-l,E),z(k,-(l-x),G),z(k,l-x,G))}for(let v=0;v<w;v++){const M=h[v],k=h[(v+1)%r],E=k[0]-M[0],G=k[1]-M[1],D=Math.hypot(E,G);if(D<.04)continue;const A=E/D,T=G/D,I=-T,R=A,W=Math.max(1,Math.round(D/.19));for(let q=0;q<W;q++){const _=(q+.5+P(t,-.22,.22))/W,L=M[0]+E*_,C=M[1]+G*_,N=m(L,C)+i,F=a>.9?4:3;for(const V of[-1,1])for(let U=0;U<F;U++){const O=(U+.5+P(t,-.2,.2))/F,Y=N+a*(.08+.84*O),h0=V*l*(U===F-1?.88:.98),y0=i0(L+I*h0,Y,C+R*h0),m0=i0(I*V*P(t,.45,.95)+A*P(t,-.75,.75),P(t,-.22,.62),R*V*P(t,.45,.95)+T*P(t,-.75,.75));qe(o,y0,m0,P(t,.12,.19),P(t,.08,.13),P(t,-1.1,1.1),.02,P(t,f,d))}for(const V of[-.6,0,.6]){const U=V*l+P(t,-.04,.04),O=i0(L+I*U,N+a*P(t,.88,.97),C+R*U),Y=i0(I*P(t,-.65,.65)+A*P(t,-.75,.75),P(t,.28,.8),R*P(t,-.65,.65)+T*P(t,-.75,.75));qe(o,O,Y,P(t,.13,.2),P(t,.09,.14),P(t,-1.2,1.2),.022,P(t,f,d))}}}}function zs(e,o,t,n,s,a,c=0){const i=l0(n,s)+c,f=i0(n,i-.14,s),d=16;for(let u=0;u<d;u++){const m=u<6?0:u<12?1:2,h=u*2.39996+P(t,-.22,.22),r=(m===0?.22:m===1?.52:.76)*a*P(t,.82,1.18),p=(m===0?1.42:m===1?1.12:.78)*a*P(t,.86,1.14),l=Math.cos(h),b=Math.sin(h),y=i0(n+l*r,i+p,s+b*r);q0(e,f,y,.026*a,.015*a,5);const x=(m===0?.78:m===1?.88:.74)*a*P(t,.88,1.14),g=(.28+.08*(1-m*.2))*a*P(t,.88,1.14),S=i0(l*.82,m===0?.72:m===1?.42:.16,b*.82).normalize(),z=y.clone().addScaledVector(S,x*.54),w=i0(l*.94,m===0?.24:m===1?-.14:-.36,b*.94).normalize(),v=P(t,.44,.82);qe(o,y,S,x*.62,g,P(t,-.35,.35),.045*a,v),qe(o,z,w,x*.58,g*.86,P(t,-.45,.45),.035*a,v+.04)}}function N1(e,o,t,n,s,a,c,i,f=0,d=.14,u=.38,m=l0){const h=i?s.length:s.length-1,r=a*.76,p=c*.9;for(let l=0;l<h;l++){const b=s[l],y=s[(l+1)%s.length],x=y[0]-b[0],g=y[1]-b[1],S=Math.hypot(x,g);if(S<.05)continue;const z=x/S,v=-(g/S),M=z,k=Math.max(1,Math.ceil(S/1.2));for(let D=0;D<k;D++){const A=D/k,T=(D+1)/k,I=b[0]+x*A,R=b[1]+g*A,W=b[0]+x*T,q=b[1]+g*T,_=m(I,R),L=m(W,q),C=r*.5,N=[[I-v*C,_-.12,R-M*C],[W-v*C,L-.12,q-M*C],[W+v*C,L-.12,q+M*C],[I+v*C,_-.12,R+M*C]],F=[[I-v*C*.94,_+f+p,R-M*C*.94],[W-v*C*.94,L+f+p,q-M*C*.94],[W+v*C*.94,L+f+p,q+M*C*.94],[I+v*C*.94,_+f+p,R+M*C*.94]];bo(e,N,F)}const G=Math.max(1,Math.round(S/.42));for(let D=0;D<G;D++){const A=(D+.5)/G,T=b[0]+x*A+(n()-.5)*.06,I=b[1]+g*A+(n()-.5)*.06,R=m(T,I),W=R+f,q=i0(T,R-.12,I),_=i0(T,W+c*P(n,.78,.88),I);q0(o,q,_,.018,.008,4),pa(o,t,n,_.clone(),i0((n()-.5)*.4,.92,(n()-.5)*.4).normalize(),.1,.22,.12,5,d,u);for(const L of[-1,1]){const C=W+c*P(n,.36,.72),N=i0(T,C,I),F=i0(v*L,P(n,.08,.45),M*L).normalize();pa(o,t,n,N,F,a*.44,.21,.11,4,d,u)}}}}function Mr(e,o,t,n,s,a,c,i,f=36,d=0,u=.14,m=.4){const r=c*.84*.5,p=i*.94,l=Math.min(.11,p*.18),b=Math.min(.085,r*.24),y=[],x=[],g=[];for(let A=0;A<f;A++){const T=A/f*Math.PI*2,I=Math.cos(T),R=Math.sin(T);y.push(I),x.push(R),g.push(l0(n+I*a,s+R*a))}const S=(A,T,I)=>[n+y[A]*T,I,s+x[A]*T],z=a+r,w=a+r*.98,v=a+r-b,M=Math.max(.2,a-r),k=Math.max(.2,a-r*.98),E=Math.max(.2,a-r+b);for(let A=0;A<f;A++){const T=(A+1)%f,I=g[A]-.12,R=g[T]-.12,W=g[A]+d+p,q=g[T]+d+p,_=W-l,L=q-l;e.quad(S(T,z,R),S(A,z,I),S(A,w,_),S(T,w,L)),e.quad(S(T,w,L),S(A,w,_),S(A,v,W),S(T,v,q)),e.quad(S(A,M,I),S(T,M,R),S(T,k,L),S(A,k,_)),e.quad(S(A,k,_),S(T,k,L),S(T,E,q),S(A,E,W)),e.quad(S(A,E,W),S(T,E,q),S(T,v,q),S(A,v,W)),e.quad(S(T,M,R),S(A,M,I),S(A,z,I),S(T,z,R))}const G=2*Math.PI*a,D=Math.max(f*2,Math.round(G/.21));for(let A=0;A<D;A++){const T=(A+P(t,-.25,.25))/D*Math.PI*2,I=Math.cos(T),R=Math.sin(T),W=-R,q=I,_=l0(n+I*a,s+R*a)+d;for(let L=0;L<3;L++){const C=(L+.5+P(t,-.18,.18))/3,N=_+i*(.14+.78*C),F=a+r*(L===2?.88:.96),V=i0(n+I*F,N,s+R*F);for(let U=0;U<2;U++){const O=P(t,-.85,.85),Y=i0(I*P(t,.45,.95)+W*O,P(t,-.25,.65),R*P(t,.45,.95)+q*O);qe(o,V,Y,P(t,.16,.24),P(t,.11,.16),P(t,-1.1,1.1),P(t,.015,.035),P(t,u,m))}}for(let L=0;L<2;L++){const C=_+i*(.34+.42*L+P(t,-.06,.06)),N=Math.max(.2,a-r*.94),F=i0(n+I*N,C,s+R*N),V=P(t,-.75,.75),U=i0(-I*P(t,.45,.9)+W*V,P(t,-.15,.55),-R*P(t,.45,.9)+q*V);qe(o,F,U,P(t,.16,.23),P(t,.11,.16),P(t,-1,1),.025,P(t,u,m))}for(const L of[-r*.62,0,r*.62]){const C=a+L+P(t,-.05,.05),N=i0(n+I*C,_+i*P(t,.88,.96),s+R*C),F=i0(I*P(t,-.65,.65)+W*P(t,-.75,.75),P(t,.28,.78),R*P(t,-.65,.65)+q*P(t,-.75,.75));qe(o,N,F,P(t,.17,.25),P(t,.12,.17),P(t,-1.2,1.2),.025,P(t,u,m))}}}function xn(e,o,t,n,s,a,c,i,f,d=.24,u=5,m){const h=m??l0(n,s),r=a*P(t,.34,.42),p=i0(n,h-.18,s),l=i0(n+P(t,-.14,.14),h+r*.55,s+P(t,-.14,.14)),b=i0(n+P(t,-.22,.22),h+r,s+P(t,-.22,.22));q0(e,p,l,d*1.15,d*.92,8),q0(e,l,b,d*.92,d*.74,8);for(let y=0;y<u;y++){const x=y/u*Math.PI*2+P(t,-.35,.35),g=c*P(t,.35,.56),S=(a-r)*P(t,.44,.65),z=b.clone().add(i0(Math.cos(x)*g,S,Math.sin(x)*g));q0(e,b,z,d*.52,d*.32,7);for(let w=0;w<3;w++){const v=x+(w-1)*.65+P(t,-.22,.22),M=c*P(t,.32,.55),k=(a-r)*P(t,.18,.46),E=z.clone().add(i0(Math.cos(v)*M,k,Math.sin(v)*M));q0(e,z,E,d*.28,d*.11,5);for(let G=0;G<4;G++){const D=v+(G-1.5)*.85+t()*.3,A=i0(Math.cos(D),P(t,-.15,.58),Math.sin(D)).normalize(),T=z.clone().lerp(E,.55+.45*(G/3));pa(e,o,t,T,A,P(t,.65,1.15),P(t,.42,.68),P(t,.24,.38),7,i,f)}}}}function b3(e,o,t,n,s,a,c,i=.34){const f=l0(n,s),d=a*P(t,.33,.39),u=i0(n,f-.22,s),m=i0(n+P(t,-.12,.12),f+d*.54,s+P(t,-.12,.12)),h=i0(n+P(t,-.18,.18),f+d,s+P(t,-.18,.18));q0(e,u,m,i*1.18,i*.94,8),q0(e,m,h,i*.94,i*.78,8);const r=(b,y,x)=>{for(let g=0;g<x;g++){const S=g*2.39996+t()*.65,z=P(t,-.45,.72),w=y*P(t,.08,.68),v=Math.cos(z),M=i0(Math.cos(S)*v,Math.sin(z),Math.sin(S)*v),k=b.clone().addScaledVector(M,w),E=M.clone().add(i0(P(t,-.35,.35),P(t,-.25,.42),P(t,-.35,.35))),G=P(t,.45,.75),D=G*P(t,.68,.86);qe(o,k,E,G,D,P(t,-1.25,1.25),G*P(t,.08,.18),P(t,1.55,1.98))}},p=7;for(let b=0;b<p;b++){const y=b/p*Math.PI*2+P(t,-.24,.24),x=b%3===0,g=c*P(t,x?.3:.42,x?.5:.64),S=(a-d)*P(t,x?.48:.28,x?.68:.52),z=h.clone().add(i0(Math.cos(y)*g,S,Math.sin(y)*g));q0(e,h,z,i*.54,i*.32,7);for(let w=0;w<4;w++){const v=y+(w-1.5)*.54+P(t,-.18,.18),M=c*P(t,.32,.56),k=(a-d)*P(t,x?.16:.04,x?.44:.34),E=z.clone().add(i0(Math.cos(v)*M,k,Math.sin(v)*M));E.y=Math.max(f+4.35,E.y),q0(e,z,E,i*.28,i*.11,5);const G=z.clone().lerp(E,.58);r(G,.95,10);for(let D=0;D<3;D++){const A=v+(D-1)*.72+P(t,-.22,.22),T=P(t,.85,1.45),I=P(t,-.18,.78),R=z.clone().lerp(E,.7+.3*(D/2)),W=R.clone().add(i0(Math.cos(A)*T,I,Math.sin(A)*T));W.y=Math.max(f+4.15,W.y),q0(e,R,W,.036,.012,4),r(W,1.05,14)}}}const l=f+a*.76;for(let b=0;b<18;b++){const y=b*2.39996+t()*.4,x=c*P(t,.14,.72),g=l+(1-x/(c*.85)*.55)*a*.19+P(t,-.4,.45);r(i0(n+Math.cos(y)*x,g,s+Math.sin(y)*x),1.15,10)}}function ao(e,o,t,n,s=3,a=0,c=0){if(o.length<2)return;const i=[],f=[],d=o.length;for(let v=0;v+1<d;v++){const M=o[Math.max(0,v-1)],k=o[v],E=o[v+1],G=o[Math.min(d-1,v+2)],D=t[Math.max(0,v-1)],A=t[v],T=t[v+1],I=t[Math.min(d-1,v+2)],R=v===d-2?s+1:s;for(let W=0;W<R;W++){const q=W/s,_=q*q,L=_*q,C=(N,F,V,U)=>.5*(2*F+(-N+V)*q+(2*N-5*F+4*V-U)*_+(-N+3*F-3*V+U)*L);i.push(i0(C(M.x,k.x,E.x,G.x),C(M.y,k.y,E.y,G.y),C(M.z,k.z,E.z,G.z))),f.push(Math.max(.004,C(D,A,T,I)))}}const u=i.length,m=n+1,h=[];for(let v=0;v<u;v++){const M=i[Math.max(0,v-1)],k=i[Math.min(u-1,v+1)];h.push(k.clone().sub(M).normalize())}const r=[],p=[],l=h[0],b=Math.abs(l.y)>.92?i0(1,0,0):i0(0,1,0);let y=l.clone().cross(b).normalize();for(let v=0;v<u;v++){const M=h[v],k=y.clone().addScaledVector(M,-y.dot(M));y=k.lengthSq()>1e-8?k.normalize():M.clone().cross(Math.abs(M.y)>.9?i0(1,0,0):i0(0,1,0)).normalize();const E=M.clone().cross(y).normalize();r.push(y.clone()),p.push(E)}const x=[],g=[],S=[0];for(let v=1;v<u;v++)S.push(S[v-1]+i[v].distanceTo(i[v-1]));for(let v=0;v<u;v++){const M=v/Math.max(1,u-1),k=v===0?f[1]-f[0]:v===u-1?f[u-1]-f[u-2]:(f[v+1]-f[v-1])*.5,E=v===0?Math.max(1e-4,S[1]-S[0]):v===u-1?Math.max(1e-4,S[u-1]-S[u-2]):Math.max(1e-4,(S[v+1]-S[v-1])*.5),G=k/E,D=[],A=[];for(let T=0;T<=n;T++){const I=T/n*Math.PI*2,R=Math.cos(I),W=Math.sin(I),q=r[v].clone().multiplyScalar(R).addScaledVector(p[v],W),_=a>0?1+a*(.62*Math.sin(I*5+c+M*4.2)+.38*Math.cos(I*3-c*1.3+M*6.5)):1,L=f[v]*_,C=i[v].clone().addScaledVector(q,L),N=q.clone().addScaledVector(h[v],-G).normalize();D.push(pe(C)),A.push(pe(N))}x.push(D),g.push(A)}const z=e.vertexCount;for(let v=0;v<u;v++){const M=S[v];for(let k=0;k<=n;k++)e.vertex(x[v][k],g[v][k],k/n*(2*Math.PI*f[v]),M)}for(let v=0;v+1<u;v++)for(let M=0;M<n;M++){const k=z+v*m+M,E=z+v*m+M+1,G=z+(v+1)*m+M,D=z+(v+1)*m+M+1;e.tri(k,E,D),e.tri(k,D,G)}const w=(v,M)=>{const k=M?h[v]:h[v].clone().negate(),E=pe(k),G=i[v].clone().addScaledVector(k,M?f[v]*.25:0),D=e.vertex(pe(G),E,0,0),A=e.vertexCount;for(let T=0;T<n;T++)e.vertex(x[v][T],E,0,0);for(let T=0;T<n;T++){const I=(T+1)%n;M?e.tri(D,A+T,A+I):e.tri(D,A+I,A+T)}};w(0,!1),w(u-1,!0)}function t1(e,o,t,n,s,a,c){const i=n.clone().normalize(),f=t.clone(),d=t.clone().addScaledVector(i,.1),u=t.clone().addScaledVector(i,.23),m=t.clone().addScaledVector(i,.34),h=t.clone().addScaledVector(i,.41);ao(e,[f,d,u,m,h],[s,a*.96,a*1.12,a*.88,a*.34],14,2,.1,o()*Math.PI*2);for(let r=0;r<5;r++){const p=r/5*Math.PI*2+P(o,-.28,.28),l=u.clone().add(i0(Math.cos(p)*a*.32,-.03,Math.sin(p)*a*.32)),b=l.clone().add(i0(Math.cos(p)*a*.56,P(o,.02,.09),Math.sin(p)*a*.56)),y=b.clone().add(i0(Math.cos(p)*a*.22,.05,Math.sin(p)*a*.22));ao(e,[l,b,y],[a*.46,a*.4,a*.14],10,2,.08,r)}for(let r=0;r<c;r++){const p=r/c*Math.PI*2+P(o,-.32,.32),l=a*P(o,.22,.68),b=m.clone().add(i0(Math.cos(p)*l,P(o,-.05,.04),Math.sin(p)*l)),y=P(o,.22,.42),x=P(o,.06,.18),g=b.clone().add(i0(Math.cos(p)*x*.68,y*.52,Math.sin(p)*x*.68)),S=g.clone().add(i0(Math.cos(p+P(o,-.3,.3))*x*.36,y*.48,Math.sin(p+P(o,-.3,.3))*x*.36)),z=P(o,.02,.03);if(ao(e,[b,g,S],[z,z*.58,.007],8,2),r%2===0){const w=p+(r%4===0?.65:-.65),v=P(o,.14,.24),M=g.clone().add(i0(Math.cos(w)*v*.55,v*.84,Math.sin(w)*v*.55));ao(e,[g,g.clone().lerp(M,.55),M],[z*.55,z*.35,.006],6,1)}}}function y3(e,o,t,n){const s=l0(t,n),a=(p,l,b)=>i0(t+p,s+l,n+b),c=[a(0,-.2,0),a(.014,.16,-.01),a(.044,.66,-.026),a(.056,1.24,-.016),a(.02,1.76,.016),a(-.02,2.18,.028)];ao(e,c,[.3,.236,.204,.194,.21,.242],16,3,.055,.4);for(let p=0;p<5;p++){const l=p/5*Math.PI*2+P(o,-.22,.22),b=a(Math.cos(l)*.26,-.18,Math.sin(l)*.26),y=a(Math.cos(l)*.18,.12,Math.sin(l)*.18),x=a(Math.cos(l)*.09,.48,Math.sin(l)*.09);ao(e,[b,y,x],[.105,.078,.032],10,2)}const f=c[c.length-1];ao(e,[a(-.08,1.84,.05),a(-.22,1.96,.1),a(-.28,2.02,.12)],[.082,.056,.024],10,2,.08,1.1);const d=[f.clone().add(i0(.04,-.04,-.02)),a(.24,2.66,-.15),a(.42,3.2,-.27),a(.48,3.68,-.34),a(.46,4.04,-.34)];ao(e,d,[.158,.136,.122,.114,.124],12,3,.05,.9),t1(e,o,d[4],i0(.06,1,-.05),.124,.182,8);const u=[d[2].clone(),a(.64,3.38,-.18),a(.79,3.68,-.09)];ao(e,u,[.106,.092,.1],12,2,.06,2.1),t1(e,o,u[2],i0(.26,.95,.14),.1,.154,7);const m=[f.clone().add(i0(-.04,-.04,.02)),a(-.24,2.62,.14),a(-.38,3.16,.25),a(-.44,3.64,.3),a(-.4,3.98,.29)];ao(e,m,[.152,.132,.118,.11,.12],12,3,.05,1.7),t1(e,o,m[4],i0(-.08,1,.06),.12,.176,8);const h=[f.clone().add(i0(-.1,.08,.06)),a(-.46,2.64,.28),a(-.76,3,.45),a(-.84,3.44,.49)];ao(e,h,[.122,.102,.092,.1],12,3,.06,2.8),t1(e,o,h[3],i0(-.18,.98,.12),.1,.152,7);const r=[f.clone().add(i0(-.02,0,-.04)),a(-.08,2.74,-.34),a(-.14,3.28,-.56),a(-.12,3.72,-.62)];ao(e,r,[.132,.112,.1,.108],12,3,.05,3.6),t1(e,o,r[3],i0(-.04,.98,-.18),.108,.156,7)}function M3(e,o,t,n,s,a,c){const i=l0(s,a),f=[i0(s,i-.2,a),i0(s,i+c*.35,a),i0(s,i+c*.72,a),i0(s,i+c,a)];ao(e,f,[.3,.22,.12,.028],12,3);const d=19;for(let m=0;m<d;m++){const h=m/(d-1),r=i+o0(2.4,c-.18,h),p=o0(3.45,.38,Math.pow(h,.9)),l=m<7?8:m<14?7:6,b=m*.68;for(let y=0;y<6;y++){const x=b+y/6*Math.PI*2+P(n,-.18,.18),g=i0(s+Math.cos(x)*.14,r-.04,a+Math.sin(x)*.14),S=i0(Math.cos(x)*.85,.52,Math.sin(x)*.85);qe(t,g,S,o0(.64,.28,h),o0(.24,.13,h),P(n,-.45,.45),.035,P(n,.08,.24))}for(let y=0;y<l;y++){const x=b+y/l*Math.PI*2+P(n,-.07,.07),g=Math.cos(x),S=Math.sin(x),z=-S,w=g,v=i0(s,r,a),M=i0(s+g*p*.56,r-p*.06,a+S*p*.56),k=i0(s+g*p,r+p*.19,a+S*p);q0(e,v,M,o0(.052,.02,h),o0(.032,.012,h),5),q0(o,v.clone().lerp(M,.18),M.clone().add(i0(0,.03,0)),o0(.14,.06,h),o0(.11,.045,h),6),q0(o,M.clone().add(i0(0,.03,0)),k.clone().add(i0(0,.04,0)),o0(.11,.045,h),o0(.042,.018,h),6);const E=Math.max(5,Math.round(p*4.2));for(let G=1;G<=E;G++){const D=G/E,A=D<.56?v.clone().lerp(M,D/.56):M.clone().lerp(k,(D-.56)/.44),T=o0(1,.58,D*.72)*o0(1,.48,h);for(const I of[-1,1]){const R=i0(g*.64+z*I*.74,P(n,.24,.58),S*.64+w*I*.74);qe(t,A,R,P(n,.34,.48)*T,P(n,.14,.2)*T,P(n,-.55,.55),.03,P(n,.08,.3));const W=i0(g*.42+z*I*.46,P(n,.72,1.08),S*.42+w*I*.46);qe(t,A.clone().add(i0(0,.03,0)),W,P(n,.24,.36)*T,P(n,.11,.16)*T,P(n,-.7,.7),.025,P(n,.1,.34))}}for(let G=0;G<4;G++){const D=i0(g*.78+z*(G-1.5)*.36,P(n,.55,.98),S*.78+w*(G-1.5)*.36);qe(t,k,D,o0(.38,.2,h),o0(.15,.09,h),P(n,-.45,.45),.025,P(n,.1,.32))}}}const u=i0(s,i+c-.22,a);q0(o,u,u.clone().add(i0(0,.65,0)),.075,.014,6);for(let m=0;m<10;m++){const h=m*2.39996+n()*.22,r=u.clone().add(i0(Math.cos(h)*.05,m*.06,Math.sin(h)*.05)),p=i0(Math.cos(h)*.32,1,Math.sin(h)*.32);qe(t,r,p,P(n,.26,.38),P(n,.1,.15),P(n,-.45,.45),.02,P(n,.08,.28))}}function S3(e,o,t,n,s,a,c,i,f){const d=l0(n,s),u=P(t,-.07,.07),m=P(t,-.07,.07),h=t()*Math.PI*2,r=10,p=[0,.16,.38,.58,.75,.87,.94],l=[.94,.98,.94,.82,.64,.38,.18],b=[];for(let v=0;v<p.length;v++){const M=p[v],k=v===0?d-.22:d+a*M,E=n+u*M,G=s+m*M,D=c*l[v],A=[];for(let T=0;T<r;T++){const I=T/r*Math.PI*2+h*.25,R=1+.08*Math.sin(I*2+h+M*3.1)+.05*Math.cos(I*3-h*1.4+M*4.5),W=D*R;A.push([E+Math.cos(I)*W,k,G+Math.sin(I)*W])}b.push(A)}for(let v=0;v+1<b.length;v++){const M=b[v],k=b[v+1];for(let E=0;E<r;E++){const G=(E+1)%r;e.quad(M[G],M[E],k[E],k[G])}}const y=[n+u*.97,d+a*.97,s+m*.97],x=b[b.length-1],g=[0,1,0],S=e.vertex(y,g,0,0);for(let v=0;v<r;v++){const M=(v+1)%r,k=e.vertex(x[M],g,0,0),E=e.vertex(x[v],g,0,0);e.tri(S,k,E)}const z=12;for(let v=0;v<z;v++){const M=.06+v/(z-1)*.88,k=d+a*M,E=n+u*M,G=s+m*M,D=M<.36?o0(.95,.98,M/.36):o0(.98,.22,Math.pow((M-.36)/.64,1.25)),A=c*D,T=8;for(let I=0;I<T;I++){const R=h+v*.48+I/T*Math.PI*2+P(t,-.18,.18),W=Math.cos(R),q=Math.sin(R),L=W*i+q*f>-.15?4:1,C=i0(E+W*A*.9,k,G+q*A*.9),N=-q,F=W;for(let V=0;V<L;V++){const U=C.clone().add(i0(N*P(t,-.16,.16)+W*P(t,-.04,.05),P(t,-.2,.22),F*P(t,-.16,.16)+q*P(t,-.04,.05))),O=i0(W*P(t,.36,.72)+N*P(t,-.34,.34),P(t,.65,1.08),q*P(t,.36,.72)+F*P(t,-.34,.34)),Y=o0(.37,.23,M)*P(t,.84,1.18),h0=Y*P(t,.44,.58);qe(o,U,O,Y,h0,P(t,-.75,.75),Y*.09,P(t,.1,.46))}}}const w=i0(n+u*.94,d+a*.92,s+m*.94);for(let v=0;v<12;v++){const M=v*2.39996+t()*.35,k=c*P(t,.06,.24),E=w.clone().add(i0(Math.cos(M)*k,P(t,-.14,.16),Math.sin(M)*k)),G=i0(Math.cos(M)*P(t,.28,.55),P(t,.75,1.05),Math.sin(M)*P(t,.28,.55)),D=P(t,.23,.33);qe(o,E,G,D,D*P(t,.46,.6),P(t,-.8,.8),D*.09,P(t,.12,.44))}}function Sr(e,o,t,n,s,a=0){const c=o(e.base.ironGreen),i=o(e.base.steel),f=o(e.base.ceramicWhite),d=l0(t,n)+a;q0(c,i0(t,d-.18-a,n),i0(t,d+.04,n),.075,.075,8),ke(c,t,n,1,0,-.14,.14,-.14,.14,d-.02,d+.035);for(const p of[-.1,.1])for(const l of[-.1,.1])q0(i,i0(t+p,d+.03,n+l),i0(t+p,d+.055,n+l),.012,.012,6);const u=d+s-.56;q0(c,i0(t,d+.035,n),i0(t,d+.52,n),.095,.068,10),q0(c,i0(t,d+.52,n),i0(t,u,n),.056,.038,10),q0(c,i0(t,d+.49,n),i0(t,d+.55,n),.088,.078,10);const m=u+.09,h=m+.28,r=h+.19;q0(c,i0(t,u,n),i0(t,m,n),.065,.14,6),q0(f,i0(t,m,n),i0(t,h,n),.135,.195,6);for(let p=0;p<6;p++){const l=p/6*Math.PI*2;q0(c,i0(t+Math.cos(l)*.142,m,n+Math.sin(l)*.142),i0(t+Math.cos(l)*.202,h,n+Math.sin(l)*.202),.011,.011,4)}q0(c,i0(t,h,n),i0(t,r,n),.25,.025,6),q0(c,i0(t,r,n),i0(t,r+.08,n),.024,.008,6)}function zr(e,o,t,n,s=.87){const a=o(e.redStripe),c=o(e.base.ironBlack),i=l0(t,n);ma(c,t,i,n,[[.094,-.14],[.092,.015],[.086,.035],[.075,.045]],20,1,.2);const f=.074;ma(a,t,i,n,[[f,.01],[f,s*.34],[f,s*.69],[f,s-.042],[f*.94,s-.022],[f*.72,s-.007],[f*.36,s],[0,s+.004]],20,1,s)}function kr(e,o,t,n,s=0){const a=o(e.base.painted),c=o(e.base.lifeRing),i=o(e.redStripe),f=o(e.base.ironBlack),d=o(e.base.steel),u=n[0]-t[0],m=n[1]-t[1],h=Math.hypot(u,m)||1,r=u/h,p=m/h,l=l0(t[0],t[1]),b=l0(n[0],n[1]);ke(f,t[0],t[1],r,p,-.21,.21,-.19,.19,l-.12,l+.08),ke(a,t[0],t[1],r,p,-.19,.19,-.17,.17,l+.08,l+1.04),ke(c,t[0],t[1],r,p,-.2,.2,-.18,.18,l+1.04,l+1.12),q0(d,i0(t[0]-p*.17,l+.95,t[1]+r*.17),i0(t[0]-p*.25,l+.95,t[1]+r*.25),.075,.068,12);const y=-p,x=r,g=.21,S=i0(t[0]+y*g+r*.05,l+.95,t[1]+x*g+p*.05),z=i0(n[0]+y*g-r*.02,b+.95,n[1]+x*g-p*.02),w=S.distanceTo(z),v=t[0]+y*g,M=l+.95,k=t[1]+x*g,E=s*Math.PI/180,G=Math.cos(E),D=Math.sin(E),A=s>0?0:(b-l)/Math.max(.1,w),T=(h0,y0,m0)=>[v+r*(h0*G-y0*D)+y*m0,M+h0*D+y0*G+h0*A,k+p*(h0*G-y0*D)+x*m0],I=2,R=2+w+.04,W=T(-.04,-.045,-.024),q=T(w,-.045,-.024),_=T(w,-.045,.024),L=T(-.04,-.045,.024),C=T(-.04,.045,-.024),N=T(w,.045,-.024),F=T(w,.045,.024),V=T(-.04,.045,.024);i.quadUV(L,_,F,V,[I,0],[R,0],[R,.09],[I,.09]),i.quadUV(q,W,C,N,[R,0],[I,0],[I,.09],[R,.09]),i.quadUV(V,F,N,C,[I,0],[R,0],[R,.05],[I,.05]),i.quadUV(W,q,_,L,[I,0],[R,0],[R,.05],[I,.05]),i.quadUV(_,q,N,F,[R,0],[R+.05,0],[R+.05,.09],[R,.09]),i.quadUV(W,L,V,C,[I,0],[I+.05,0],[I+.05,.09],[I,.09]);const U=n[0]+y*g,O=n[1]+x*g,Y=l0(U,O);ke(d,U,O,r,p,-.11,.11,-.11,.11,Y-.1,Y+.025),ke(c,U,O,r,p,-.04,.04,-.04,.04,Y+.025,Y+.91),q0(c,i0(U,Y+.9,O),i0(U+y*.075,Y+1.03,O+x*.075),.018,.014,6),q0(c,i0(U,Y+.9,O),i0(U-y*.075,Y+1.03,O-x*.075),.018,.014,6),ke(f,U,O,r,p,-.09,-.04,-.04,.04,Y+.52,Y+.64)}function z3(e,o,t){const n=o(e.carPaint),s=o(e.carGlass),a=o(e.tyre),c=o(e.base.steel),i=o(e.base.ironBlack),f=o(e.base.ceramicWhite),d=o(e.base.lifeRing),u=t.length,m=t.width,h=t.height,r=Math.cos(t.angle),p=Math.sin(t.angle),l=-p,b=r,y=u*.31,x=l0(t.x-r*y,t.z-p*y),g=l0(t.x+r*y,t.z+p*y),S=E0=>o0(x,g,E0/(2*y)+.5),z=(E0,x0,ht)=>[t.x+r*E0+l*ht,S(E0)+x0,t.z+p*E0+b*ht],w=(E0,x0,ht,Y0,W0)=>[z(E0,W0,ht),z(x0,W0,ht),z(x0,W0,Y0),z(E0,W0,Y0)],v=(E0,x0,ht=!0)=>{const Y0=x0.length,W0=x0[0].length,Q0=Array.from({length:Y0},()=>Array.from({length:W0},()=>[0,0,0])),L0=(K,e0,p0)=>{const Z=x0[K+1][e0],d0=x0[K][e0],z0=x0[K+1][p0],g0=d0[0]-Z[0],M0=d0[1]-Z[1],k0=d0[2]-Z[2],$0=z0[0]-Z[0],C0=z0[1]-Z[1],rt=z0[2]-Z[2],ot=M0*rt-k0*C0,V0=k0*$0-g0*rt,et=g0*C0-M0*$0;for(const[wt,xt]of[[K+1,e0],[K,e0],[K,p0],[K+1,p0]])Q0[wt][xt][0]+=ot,Q0[wt][xt][1]+=V0,Q0[wt][xt][2]+=et};for(let K=0;K+1<Y0;K++)for(let e0=0;e0+1<W0;e0++)L0(K,e0,e0+1);const H=E0.vertexCount;for(let K=0;K<Y0;K++)for(let e0=0;e0<W0;e0++){const p0=Q0[K][e0],Z=Math.hypot(p0[0],p0[1],p0[2])||1;E0.vertex(x0[K][e0],[p0[0]/Z,p0[1]/Z,p0[2]/Z],K/Math.max(1,Y0-1),e0/Math.max(1,W0-1))}for(let K=0;K+1<Y0;K++)for(let e0=0;e0+1<W0;e0++){const p0=H+(K+1)*W0+e0,Z=H+K*W0+e0,d0=H+K*W0+(e0+1),z0=H+(K+1)*W0+(e0+1);E0.tri(p0,Z,d0),E0.tri(p0,d0,z0)}if(ht)for(let K=0;K+1<Y0;K++)E0.quad(x0[K+1][W0-1],x0[K][W0-1],x0[K][0],x0[K+1][0]);const X=(K,e0)=>{let p0=0,Z=0,d0=0;for(const $0 of K)p0+=$0[0],Z+=$0[1],d0+=$0[2];const z0=[p0/W0,Z/W0,d0/W0],g0=e0?[r,0,p]:[-r,0,-p],M0=E0.vertex(z0,g0,0,0),k0=E0.vertexCount;for(let $0=0;$0<W0;$0++){const C0=e0?Y0-1:0,rt=Q0[C0][$0],ot=Math.hypot(rt[0],rt[1],rt[2])||1;let V0=g0[0]*.65+rt[0]/ot*.35,et=g0[1]*.65+rt[1]/ot*.35,wt=g0[2]*.65+rt[2]/ot*.35;const xt=Math.hypot(V0,et,wt)||1;E0.vertex(K[$0],[V0/xt,et/xt,wt/xt],0,0)}for(let $0=0;$0<W0;$0++){const C0=($0+1)%W0;e0?E0.tri(M0,k0+$0,k0+C0):E0.tri(M0,k0+C0,k0+$0)}};X(x0[0],!1),X(x0[Y0-1],!0)},M=(E0,x0,ht,Y0,W0,Q0,L0,H,X,K,e0,p0,Z)=>[z(E0,x0,-ht),z(E0,Y0,-W0),z(E0,Q0,-L0),z(E0,H,-X),z(E0,K,-e0),z(E0,p0,-Z),z(E0,p0,Z),z(E0,K,e0),z(E0,H,X),z(E0,Q0,L0),z(E0,Y0,W0),z(E0,x0,ht)],k=h>1.53,E=h<=1.47,G=k?.325:.295,D=.2,A=m*.5,T=u*.5,I=k?.24:.2,R=k?.92:.83,W=k?.86:.76,q=k?.66:.57,_=k?.92:E?.86:.81;for(const E0 of[-1,1]){const x0=E0*y,ht=S(x0)+G;for(const Y0 of[-1,1]){const W0=Y0*(A-.018),Q0=W0-Y0*D,L0=i0(t.x+r*x0+l*Q0,ht,t.z+p*x0+b*Q0),H=i0(t.x+r*x0+l*W0,ht,t.z+p*x0+b*W0);q0(a,L0,H,G,G,18);const X=W0+Y0*.016,K=Q0-Y0*.035;q0(i,i0(t.x+r*x0+l*K,ht+.022,t.z+p*x0+b*K),i0(t.x+r*x0+l*X,ht+.022,t.z+p*x0+b*X),G*1.13,G*1.09,16);const e0=i0(t.x+r*x0+l*(W0-Y0*.006),ht,t.z+p*x0+b*(W0-Y0*.006)),p0=i0(t.x+r*x0+l*(W0+Y0*.015),ht,t.z+p*x0+b*(W0+Y0*.015));q0(c,e0,p0,G*.68,G*.6,16);const Z=i0(t.x+r*x0+l*(W0+Y0*.022),ht,t.z+p*x0+b*(W0+Y0*.022));q0(i,p0,Z,G*.22,G*.16,10)}}bo(i,w(-T+.14,T-.14,-A+.16,A-.16,I-.04),w(-T+.1,T-.1,-A+.1,A-.1,I+.08)),n.seed=t.seed;const L=T*.43,C=E||k?-T+.28:-T*.64,N=o0(L,T-.22,.38),F=o0(L,T-.16,.74),V=[M(-T,I+.1,A*.64,I+.17,A*.76,.52,A*.81,_-.16,A*.78,_-.06,A*.7,_-.03,A*.48),M(-T+.13,I+.03,A*.82,I+.09,A*.93,.55,A*.97,_-.09,A*.94,_-.01,A*.86,_+.02,A*.66),M(C,I,A*.89,I+.06,A*.97,.56,A,R-.08,A*.98,R,A*.91,R+.03,A*.72),M(o0(C,L,.34),I,A*.9,I+.06,A*.98,.55,A,R-.08,A*.98,R,A*.91,R+.025,A*.74),M(o0(C,L,.72),I,A*.9,I+.06,A*.98,.55,A,R-.08,A*.97,R-.01,A*.9,R+.02,A*.72),M(L,I,A*.89,I+.06,A*.97,.54,A,W-.06,A*.96,W+.01,A*.88,W+.055,A*.62),M(N,I+.01,A*.88,I+.07,A*.96,.51,A*.98,o0(W,q,.3)-.05,A*.93,o0(W,q,.28),A*.84,o0(W,q,.24)+.048,A*.56),M(F,I+.02,A*.84,I+.08,A*.92,.47,A*.94,o0(W,q,.74)-.04,A*.88,o0(W,q,.74)+.01,A*.78,o0(W,q,.72)+.045,A*.5),M(T-.13,I+.04,A*.76,I+.1,A*.86,.44,A*.89,q-.02,A*.82,q+.025,A*.72,q+.04,A*.44),M(T,I+.09,A*.58,I+.15,A*.69,.41,A*.74,q-.07,A*.68,q-.03,A*.58,q-.015,A*.34)];v(n,V,!0);const U=T*.06,O=k?-T+.34:E?-T+.42:-T*.44,Y=o0(O,U,.52),h0=k?-T+.14:E?-T+.16:-T*.64,y0=L-.01,m0=A*.88,G0=A*.69,B0=A*.5,N0=h-.06,ct=(E0,x0,ht,Y0,W0,Q0,L0)=>[z(E0,x0,-W0),z(E0,ht,-Q0),z(E0,Y0,-L0),z(E0,Y0,L0),z(E0,ht,Q0),z(E0,x0,W0)],w0=o0(R,N0,.54),st=o0(m0,G0,.46)+.025;v(s,[ct(h0,R-.02,R+.04,R+.08,m0*.82,m0*.78,m0*.7),ct(o0(h0,O,.65),R-.02,o0(R,N0,.48),o0(R,N0,.82),m0*.94,st*.94,G0*.96),ct(O+.06,R-.02,w0,N0-.008,m0,st,G0),ct(Y,R-.02,w0+.01,N0+.006,m0,st+.01,G0+.008),ct(U-.04,R-.02,w0,N0-.01,m0*.98,st*.98,G0*.98),ct(o0(U,y0,.58),R-.02,o0(R,N0,.36),o0(R,N0,.56),m0*.94,m0*.86,G0*.95),ct(y0,R-.02,R+.03,R+.06,m0*.84,m0*.78,m0*.68)],!1);const lt=(E0,x0,ht,Y0,W0)=>[z(E0,x0-.018,-Y0),z(E0,x0,-Y0*.94),z(E0,o0(x0,ht,.68),-o0(Y0,W0,.55)),z(E0,ht,-W0),z(E0,ht,W0),z(E0,o0(x0,ht,.68),o0(Y0,W0,.55)),z(E0,x0,Y0*.94),z(E0,x0-.018,Y0)];v(n,[lt(O-.04,N0-.018,h-.038,G0*.98,B0*.92),lt(O+.18,N0+.002,h-.006,G0+.014,B0+.02),lt(Y,N0+.012,h+.008,G0+.018,B0+.025),lt(U-.16,N0+.004,h-.008,G0+.012,B0+.015),lt(U+.04,N0-.02,h-.044,G0*.97,B0*.9)],!0);for(const E0 of[-1,1]){const x0=E0*(m0*.85),ht=E0*(G0*.96),Y0=E0*(m0*.96),W0=E0*(G0*.98);q0(n,i0(...z(y0,R-.01,x0)),i0(...z(U,N0,ht)),.032,.026,8);const Q0=o0(O,U,.5);q0(i,i0(...z(Q0,R-.01,Y0)),i0(...z(Q0,N0,W0)),.03,.026,8),q0(n,i0(...z(h0+.05,R-.01,Y0)),i0(...z(O+.04,N0,W0)),.052,.042,8);const L0=L-.16,H=i0(...z(L0,R+.01,E0*(A*.91))),X=i0(...z(L0-.03,R+.048,E0*(A+.1)));q0(i,H,X,.016,.014,6);const K=Math.min(E0*(A+.03),E0*(A+.14)),e0=Math.max(E0*(A+.03),E0*(A+.14)),p0=Math.min(E0*(A+.045),E0*(A+.125)),Z=Math.max(E0*(A+.045),E0*(A+.125));bo(n,w(L0-.08,L0+.02,K,e0,R+.018),w(L0-.06,L0+.01,p0,Z,R+.095))}bo(i,w(T-.09,T-.002,-.44,.44,I+.08),w(T-.1,T+.004,-.4,.4,I+.18)),bo(i,w(T-.09,T+.005,-.33,.33,q-.155),w(T-.11,T-.008,-.3,.3,q-.055));for(const E0 of[-1,1]){const x0=E0*.33,ht=E0*(A*.77),Y0=E0*(A*.95),W0=Math.min(x0,ht),Q0=Math.max(x0,ht),L0=q-.135,H=q-.048;bo(i,w(T-.11,T+.002,W0,Q0,L0-.014),w(T-.13,T-.012,W0,Q0,H+.014));const X=E0>0?[z(T+.008,L0,x0),z(T-.045,L0+.01,ht)]:[z(T-.045,L0+.01,ht),z(T+.008,L0,x0)],K=E0>0?[z(T-.012,H,x0),z(T-.07,H+.015,ht)]:[z(T-.07,H+.015,ht),z(T-.012,H,x0)];f.quad(X[1],X[0],K[0],K[1]);const e0=z(T-.045,L0+.01,ht),p0=z(T-.23,L0+.042,Y0),Z=z(T-.07,H+.015,ht),d0=z(T-.26,H+.048,Y0);E0>0?f.quad(p0,e0,Z,d0):f.quad(e0,p0,d0,Z);const z0=E0*(A*.81),g0=E0*(A*.965),M0=_-.21,k0=_-.09,$0=Math.min(x0,z0),C0=Math.max(x0,z0);bo(i,w(-T-.006,-T+.08,$0,C0,M0-.012),w(-T+.006,-T+.095,$0,C0,k0+.012));const rt=z(-T-.01,M0,x0),ot=z(-T+.042,M0+.01,z0),V0=z(-T+.01,k0,x0),et=z(-T+.064,k0+.01,z0);E0>0?d.quad(rt,ot,et,V0):d.quad(ot,rt,V0,et);const wt=z(-T+.23,M0+.025,g0),xt=z(-T+.24,k0+.025,g0);E0>0?d.quad(ot,wt,xt,et):d.quad(wt,ot,et,xt)}bo(i,w(-T-.002,-T+.09,-A*.6,A*.6,I+.08),w(-T+.008,-T+.1,-A*.64,A*.64,I+.17)),bo(f,w(T-.025,T+.01,-.23,.23,I+.16),w(T-.03,T+.008,-.23,.23,I+.255)),bo(f,w(-T-.01,-T+.025,-.23,.23,I+.2),w(-T-.008,-T+.03,-.23,.23,I+.295))}function V1(e,o,t,n,s,a,c,i,f,d,u){const m=t(e),h=t(o.base.ironBlack),r=t(o.tyre),p=-c,l=a,b=u??l0(n,s),y=i*.5,x=f*.5;for(const S of[-1,1])for(const z of[-1,1]){const w=n+a*S*(y-.16)+p*z*(x-.16),v=s+c*S*(y-.16)+l*z*(x-.16);q0(r,i0(w-a*.03,b+.1,v-c*.03),i0(w+a*.03,b+.1,v+c*.03),.1,.1,8)}const g=(S,z,w)=>[n+a*S+p*w,b+z,s+c*S+l*w];bo(m,[g(-y+.07,.18,-x+.07),g(y-.07,.18,-x+.07),g(y-.07,.18,x-.07),g(-y+.07,.18,x-.07)],[g(-y+.02,d-.16,-x+.02),g(y-.02,d-.16,-x+.02),g(y-.02,d-.16,x-.02),g(-y+.02,d-.16,x-.02)]),ke(m,n,s,a,c,-y-.02,y+.02,-x-.02,x+.02,b+d-.16,b+d-.08),bo(m,[g(-y,d-.08,-x),g(y,d-.08,-x),g(y,d-.08,x),g(-y,d-.08,x)],[g(-y+.1,d,-x+.08),g(y-.1,d,-x+.08),g(y-.1,d,x-.08),g(-y+.1,d,x-.08)]);for(const S of[-1,1])q0(h,i0(n+a*S*(y-.02),b+d*.56,s+c*S*(y-.02)),i0(n+a*S*(y+.07),b+d*.56,s+c*S*(y+.07)),.032,.028,6);ke(h,n,s,a,c,-y*.6,y*.6,x+.01,x+.05,b+d-.14,b+d-.1)}function k3(e,o,t,n,s,a){const c=o(e.greenIgloo),i=o(e.base.ironBlack),f=o(e.base.steel),d=l0(t,n);q0(i,i0(t,d-.08,n),i0(t,d+.1,n),.74,.72,12);const u=[[.08,.73],[.62,.71],[1.08,.63],[1.38,.45],[1.56,.24],[1.64,.08]];for(let p=0;p+1<u.length;p++)q0(c,i0(t,d+u[p][0],n),i0(t,d+u[p+1][0],n),u[p][1],u[p+1][1],12);q0(f,i0(t,d+1.63,n),i0(t,d+1.78,n),.06,.04,8);const m=Math.hypot(s,a)||1,h=s/m,r=a/m;q0(i,i0(t+h*.56,d+1.16,n+r*.56),i0(t+h*.69,d+1.2,n+r*.69),.14,.13,10)}function P3(e,o,t,n,s,a){const c=o(e.base.timberBench),i=o(e.base.ironBlack),f=l0(t,n),d=Math.hypot(s,a)||1,u=s/d,h=a/d,r=-u,p=1.55;for(let l=0;l<4;l++){const b=-.15+l*.105;ke(c,t,n,h,r,-p*.5,p*.5,b-.044,b+.044,f+.425,f+.458)}for(let l=0;l<3;l++){const b=-.22-l*.025,y=f+.54+l*.115;ke(c,t,n,h,r,-p*.5,p*.5,b-.016,b+.016,y,y+.088)}for(const l of[-p*.5+.14,p*.5-.14])ke(i,t,n,h,r,l-.024,l+.024,.15,.2,f-.08,f+.44),ke(i,t,n,h,r,l-.024,l+.024,-.25,-.2,f-.08,f+.86),ke(i,t,n,h,r,l-.02,l+.02,-.22,.19,f+.39,f+.43),ke(i,t,n,h,r,l-.022,l+.022,-.22,.18,f+.61,f+.645),ke(i,t,n,h,r,l-.018,l+.018,.14,.18,f+.43,f+.62)}function A3(e,o,t,n,s,a){const c=o(e.base.steel),i=o(e.base.ceramicWhite),f=o(e.base.ironBlack),d=o(e.carGlass),u=l0(t,n),m=Math.hypot(s,a)||1,h=s/m,r=a/m,p=r,l=-h,b=3.25;q0(c,i0(t,u-.15,n),i0(t,u+b,n),.042,.036,10);const y=u+.84,x=u+2.28;ke(c,t,n,p,l,-.37,.37,.04,.072,y-.02,x+.02),ke(i,t,n,p,l,-.34,.34,.072,.08,y,x),ke(i,t,n,p,l,-.34,.34,.032,.04,y,x),ke(f,t,n,p,l,-.055,.055,.02,.14,u+2.7,u+2.79);const g=u+b;q0(f,i0(t,g-.02,n),i0(t+h*.42,g+.13,n+r*.42),.034,.028,6);const S=t+h*.44,z=n+r*.44,w=g+.14,v=(M,k,E)=>[S+p*M+h*E,w+k+E*.3,z+l*M+r*E];bo(f,[v(-.14,-.025,-.34),v(.14,-.025,-.34),v(.14,-.025,.34),v(-.14,-.025,.34)],[v(-.14,.025,-.34),v(.14,.025,-.34),v(.14,.025,.34),v(-.14,.025,.34)]),bo(d,[v(-.12,.025,-.31),v(.12,.025,-.31),v(.12,.025,.31),v(-.12,.025,.31)],[v(-.12,.034,-.31),v(.12,.034,-.31),v(.12,.034,.31),v(-.12,.034,.31)]),bo(i,[v(-.1,-.034,.02),v(.1,-.034,.02),v(.1,-.034,.3),v(-.1,-.034,.3)],[v(-.1,-.024,.02),v(.1,-.024,.02),v(.1,-.024,.3),v(-.1,-.024,.3)])}function T3(e,o,t,n,s,a){const c=o(e.base.steel),i=o(e.disabledBlue),f=o(e.sign("wheelchair")),d=l0(t,n),u=Math.hypot(s,a)||1,m=s/u,h=a/u,r=h,p=-m,l=2.15;q0(c,i0(t,d-.14,n),i0(t,d+l,n),.032,.03,12);const b=.25,y=d+l-.5,x=d+l;ke(c,t,n,r,p,-b,b,.024,.042,y,x),ke(i,t,n,r,p,-.242,b-.008,.042,.05,y+.008,x-.008);const g=(z,w,v)=>[t+r*z+m*v,w,n+p*z+h*v],S=b-.008;f.quadUV(g(-S,y+.008,.052),g(S,y+.008,.052),g(S,x-.008,.052),g(-S,x-.008,.052),[0,0],[1,0],[1,1],[0,1])}function I3(e,o){var d;const t=gt(39601),n=o(e.base.bark),s=o(e.base.palmBark),a=o(e.base.timberGreen),c=o(e.base.foliageCore),i=o(e.leaf),f=ka(t,.55,(u,m,h,r,p)=>q0(n,u,m,h,r,p),(u,m,h,r,p,l,b)=>Ia(i,u,m,h,r,p,l,b));{const[u,m]=ca,h=.16;Mr(c,i,t,u,m,4.45,.85,.78,36,h,.14,.4);const r=yn.island.tallPalm;wn(s,a,i,t,r.x,r.z,r.height,18);const p=yn.island.euphorbia;w3(n,a,t,p.x,p.z,p.height,h);for(const l of yn.island.plants){const[b,y]=l.at;ys(s,a,i,t,b,y,l.scale,h)}for(const[l,b,y]of[[u+1.55,m-1.25,.95],[u-1.35,m+1.85,.85],[u+2,m+.15,.8]])Za(n,i,t,l,b,y,h)}{const u=yn.centreRowPalms.items,m=[9.6,10.6,9.1,11,8.6,10.1];for(let w=0;w<P1.length;w++){const[v,M]=P1[w],k=(d=u[w])==null?void 0:d.at,E=Number.isFinite(v)?v:k?k[0]:-80,G=Number.isFinite(M)?M:k?k[1]:-30;wn(s,a,i,t,E,G,m[w%m.length],16)}Ss(c,i,t,[ce(123,-1.35),ce(126.2,-1.35),ce(129.3,-1.35)],.76,1.24,!1,.56,.16,.44,0),Ss(c,i,t,[ce(129,-1.35),ce(129,-3.1),ce(129,-4.85)],.72,.94,!1,.56,.1,.34,0);const h=fs.junctionLawn,[r,p]=ce(h.pollardedTree.s,h.pollardedTree.o);y3(n,t,r,p);{const[w,v]=ce(129.6,-6.4),M=l0(w,v),k=(T,I,R)=>i0(w+T,M+I,v+R);ao(n,[k(0,-.18,0),k(.05,.55,.04),k(.09,1.25,-.02),k(.02,1.85,-.06)],[.18,.145,.132,.125],12,2,.04,.7);const E=k(.02,1.85,-.06),G=[.2,1.85,3.45,5.05];for(const T of G){const I=P(t,.95,1.35),R=E.clone().add(i0(Math.cos(T)*I*.55,P(t,.45,.72),Math.sin(T)*I*.55)),W=E.clone().add(i0(Math.cos(T)*I,P(t,.95,1.32),Math.sin(T)*I));ao(n,[E,R,W],[.095,.062,.028],8,2),Ms(c,W.x,W.y+.12,W.z,.55,.36,.55,8,5);for(let q=0;q<18;q++){const _=q*2.39996+t()*.4,L=P(t,-.25,.85),C=Math.cos(L),N=i0(Math.cos(_)*C,Math.sin(L),Math.sin(_)*C),F=W.clone().addScaledVector(N,P(t,.12,.58)),V=P(t,.24,.36);qe(i,F,N,V,V*.58,P(t,-1,1),.03,P(t,.38,.78))}}Ms(c,w,M+3.2,v,.92,.42,.92,10,6);for(let T=0;T<26;T++){const I=T*2.39996+t()*.35,R=P(t,.15,1.45),W=i0(w+Math.cos(I)*R,M+P(t,2.85,3.68),v+Math.sin(I)*R),q=i0(Math.cos(I)*.75,P(t,.1,.85),Math.sin(I)*.75),_=P(t,.24,.38);qe(i,W,q,_,_*.56,P(t,-1.1,1.1),.03,P(t,.4,.8))}const[D,A]=ce(129.1,-7.2);zs(a,i,t,D,A,.52)}const[l,b]=ce(h.featheryTree.s,h.featheryTree.o);xn(n,i,t,l,b,4.6,2.1,.34,.74,.18,5);const[y,x]=ce(h.birdOfParadise.s,h.birdOfParadise.o);zs(a,i,t,y,x,.8);const[g,S]=fs.junctionLantern.at,z=Math.max(.14,Xa(g,S)+.055-l0(g,S));Sr(e,o,g,S,fs.junctionLantern.height,z);for(const w of yn.westStripTrees.items){const[v,M]=w.at,k=Xa(v,M);w.kind==="palm"?wn(s,a,i,t,v,M,9.4*w.scale,16,k):xn(n,i,t,v,M,5.8*w.scale,2.5*w.scale,.26,.64,.19,4,k)}for(const[w,v]of[[10,24],[32,46],[54,68],[82,95]])N1(c,n,i,t,[Sn(w,3.65),Sn(v,3.65)],.55,.65,!1,0,.16,.38,Xa)}{const u=o(e.plaster),m=o(e.base.timberDark),h=o(e.base.ironBlack),r=-42.75,p=-41.25,l=7.75,[b,y]=Re(0,0),[x,g]=Re(0,-1),S=Math.hypot(x-b,g-y)||1,z=(x-b)/S,w=(g-y)/S,v=(I,R)=>{const W=Math.abs(R-I),q=[],_=Math.max(2,Math.round(W/4));for(let V=0;V<=_;V++)q.push(Re(o0(I,R,V/_),l));Ss(c,i,t,q,1.04,3.65,!1,0,.1,.42,0);const L=I+.4,C=R-.4;if(C<=L)return;const F=Math.max(2,Math.round((C-L)/1.18)+1);for(let V=0;V<F;V++){const U=F>1?V/(F-1):.5,O=o0(L,C,U),Y=V===0||V===F-1,h0=Y?.04:P(t,0,.16),[y0,m0]=Re(O,l+h0),G0=5.1+.55*Math.sin(O*.14+.5)+.32*Math.cos(O*.33)+P(t,-.28,.34),B0=Math.max(4.35,Math.min(6.1,G0)),N0=Y?.6:P(t,.6,.7);S3(c,i,t,y0,m0,B0,N0,z,w)}};v(-98,r-.38),v(p+.38,-11.2);{const I=Re(r,l),R=Re(p,l),W=R[0]-I[0],q=R[1]-I[1],_=Math.hypot(W,q)||1,L=W/_,C=q/_,N=Re((r+p)*.5,l),F=l0(N[0],N[1]);for(const U of[r-.18,p+.18]){const[O,Y]=Re(U,l-.1),h0=l0(O,Y);ke(u,O,Y,L,C,-.18,.18,-.2,.2,h0-.16,h0+2.28),ke(u,O,Y,L,C,-.22,.22,-.24,.24,h0+2.28,h0+2.36)}const V=9;for(let U=0;U<V;U++){const O=o0(-_*.48,_*.48,U/V),Y=o0(-_*.48,_*.48,(U+.86)/V);ke(m,N[0],N[1],L,C,O,Y,-.028,.028,F+.05,F+2.02)}ke(m,N[0],N[1],L,C,-_*.49,_*.49,-.045,.045,F+.35,F+.47),ke(m,N[0],N[1],L,C,-_*.49,_*.49,-.045,.045,F+1.56,F+1.68),ke(h,N[0],N[1],L,C,_*.34,_*.46,-.06,.06,F+1.02,F+1.12)}const M=[[-36,7.1,11.6,5.1],[-42.7,-4.6,11,4.7],[-51.9,-20.1,10.6,4.5],[-2.2,48.2,12.4,5.4],[1.8,49,11.4,4.9]];for(const[I,R,W,q]of M)b3(n,i,t,I,R,W,q,.34);for(const I of yn.eastRoadTrees.items.slice(0,4)){const[R,W]=I.at;xn(n,i,t,R,W,9.2*I.scale,3.1*I.scale,.22,.52,.24,5)}const[k,E]=[-100.4,-70.6];wn(s,a,i,t,k,E,11.2,18,l0(k,E)+.195);const[G,D]=Re(2.6,-5.6),[A,T]=Re(8.2,-4.4);wn(s,a,i,t,G,D,11.8,18),wn(s,a,i,t,A,T,10.6,16)}{const u=wo.parterre.corners,[m,h,r,p]=u,l=(m[0]+h[0]+r[0]+p[0])/4,b=(m[1]+h[1]+r[1]+p[1])/4,y=h[0]-m[0],x=h[1]-m[1],g=Math.hypot(y,x)||1,S=y/g,z=x/g,w=p[0]-m[0],v=p[1]-m[1],M=Math.hypot(w,v)||1,k=w/M,E=v/M,G=g*.5,D=M*.5,A=(H,X)=>[l+S*H+k*X,b+z*H+E*X],T=wo.parterre.hedge.inset,I=G-T,R=D-T;N1(c,n,i,t,[A(-I,-R),A(I,-R),A(I,R),A(-I,R)],.55,.65,!0,.04,.14,.36);const[W,q]=wo.parterre.fountain.centre;Mr(c,i,t,W,q,wo.parterre.innerRingRadius,.36,.48,28,.04,.14,.36);for(const H of[-1,1])for(const X of[-1,1]){const K=[A(H*(I-1.15),X*(R-1.25)),A(H*.9,X*(R-1.25)),A(H*.9,X*3.8),A(H*(I-1.15),X*1.6)];N1(c,n,i,t,K,.32,.44,!0,.04,.14,.38);const[e0,p0]=A(H*(I-2),X*(R-2.3));f.shrub(i0(e0,l0(e0,p0)-.1,p0),H*2+X,.52,.55,1.68)}const[_,L]=wo.parterre.nwCorner.topiaryAt,C=l0(_,L);q0(n,i0(_,C-.14,L),i0(_,C+.55,L),.13,.1,8),q0(c,i0(_,C+.42,L),i0(_,C+1.38,L),.56,.54,12);for(let H=0;H<18;H++){const X=H/18*Math.PI*2,K=C+.48+H%3*.32;pa(n,i,t,i0(_,K,L),i0(Math.cos(X),.25,Math.sin(X)).normalize(),.52,.22,.12,4,.12,.34)}const[N,F]=wo.parterre.nwCorner.yuccaAt;Za(n,i,t,N,F,.72);const V=.18;Ss(c,i,t,[[-50.95,34.25],[-49.35,32.5],[-46.9,31.12],[-45.6,31.72],[-46.55,33.15],[-48.65,34.38],[-50.5,35.12]],.44,.58,!0,V,.12,.38,2),Ss(c,i,t,[[-58.65,32.25],[-57.38,31.75],[-55.62,33.05],[-54.18,34.95],[-54.72,36.08],[-56.65,35.12],[-58.32,33.7]],.44,.58,!0,V,.12,.38,2);for(const H of yn.southEnd.plants){const[X,K]=H.at;H.kind==="norfolk_pine"?M3(n,c,i,t,X,K,13.5):H.kind==="fan_palm"?ys(s,a,i,t,X,K,H.scale,V):H.kind==="bird_of_paradise"?zs(a,i,t,X,K,H.scale*1.12,V):wn(s,a,i,t,X,K,9.2*H.scale,16,l0(X,K)+V)}zs(a,i,t,-47.4,32.2,1.18,V),zs(a,i,t,-48.6,33.3,1.05,V),ys(s,a,i,t,-49.7,33.6,.88,V),ys(s,a,i,t,-55.4,34.6,.86,V),Za(n,i,t,-47,32.5,.78,V);const Y=wo.courtyard;xn(n,i,t,Y.shadeTree.at[0],Y.shadeTree.at[1],7.4,3.4,.26,.66,.24,5),wn(s,a,i,t,Y.officePalm.at[0],Y.officePalm.at[1],10.6,16);for(const H of Y.southPalms)ys(s,a,i,t,H.at[0],H.at[1],H.scale);const[h0,y0]=Ve.binYard.front,m0=y0[0]-h0[0],G0=y0[1]-h0[1],B0=Math.hypot(m0,G0)||1,N0=m0/B0,ct=G0/B0,w0=-.8547,st=.5191,lt=(H,X)=>[h0[0]+N0*H+w0*X,h0[1]+ct*H+st*X],E0=l0((h0[0]+y0[0])*.5,(h0[1]+y0[1])*.5),x0=E0+2.72;for(const[H,X]of[[3.75,.34],[10.4,-.32]]){const[K,e0]=lt(H,X),[p0,Z]=lt(H+.15,X*.6),[d0,z0]=lt(H+.3,.02),g0=i0(K,l0(K,e0)-.16,e0),M0=i0(p0,E0+1.35,Z),k0=i0(d0,x0+.12,z0);ao(n,[g0,M0,k0],[.09,.068,.05],10,2)}{const[X,K]=lt(.25,.04);let e0=i0(X,x0+.12,K);for(let p0=1;p0<=12;p0++){const Z=o0(.25,13.85,p0/12),[d0,z0]=lt(Z,.05+.08*Math.sin(Z*1.1)),g0=i0(d0,x0+.12+.07*Math.cos(Z*1.4),z0);q0(n,e0,g0,.042,.034,6),e0=g0}}const ht=36;for(let H=0;H<ht;H++){const X=H/(ht-1),K=o0(.28,13.82,X),[e0,p0]=lt(K,.1+.07*Math.sin(K*1.35)),Z=Math.exp(-Math.pow((K-4.8)/2.6,2))*.14,d0=.8+.15*Math.sin(K*.85+.3)+.1*Math.cos(K*1.95-.6)+Z+P(t,-.05,.05),z0=Math.max(.62,Math.min(1.12,d0)),g0=P(t,.44,.62);Ms(c,e0+w0*.06,x0+z0*.36,p0+st*.06,.34,z0*.42,.34,8,5);for(let k0=0;k0<32;k0++){const $0=k0*2.39996+t()*.45,C0=P(t,-.12,.96),rt=Math.cos(C0),ot=i0(Math.cos($0)*rt,Math.sin(C0),Math.sin($0)*rt),V0=P(t,-.34,.34),et=P(t,-.32,g0*.82),wt=P(t,.02,z0*.92),xt=i0(e0+N0*V0+w0*et,x0+wt,p0+ct*V0+st*et),Nt=k0%6===0,It=Nt?P(t,.12,.17):P(t,.14,.2);qe(i,xt,ot,It,It*P(t,.62,.78),P(t,-1.3,1.3),It*.13,Nt?P(t,1.06,1.44):P(t,.22,.62))}const M0=.44+.08*Math.sin(K*1.4+.9)+P(t,-.05,.06);for(let k0=0;k0<16;k0++){const $0=(k0+P(t,.05,.95))/16,C0=-$0*M0,rt=o0(.4,.16,$0)+P(t,-.05,.07),ot=P(t,-.26,.26),V0=i0(e0+N0*ot+w0*rt,x0+.14+C0,p0+ct*ot+st*rt),et=i0(w0*P(t,.32,.78)+N0*P(t,-.45,.45),P(t,-.96,-.22),st*P(t,.32,.78)+ct*P(t,-.45,.45)),wt=k0%6===1,xt=wt?P(t,.11,.16):P(t,.13,.19);qe(i,V0,et,xt,xt*P(t,.6,.76),P(t,-1.1,1.1),xt*.13,wt?P(t,1.06,1.44):P(t,.22,.6))}for(let k0=0;k0<7;k0++){const $0=(k0+.5)/7,C0=i0(e0-w0*P(t,.18,.36)+N0*P(t,-.22,.22),x0+.14-$0*.36,p0-st*P(t,.18,.36)+ct*P(t,-.22,.22)),rt=i0(-w0*.55+N0*P(t,-.35,.35),P(t,-.75,.15),-st*.55+ct*P(t,-.35,.35)),ot=k0===0,V0=P(t,.13,.19);qe(i,C0,rt,V0,V0*.68,P(t,-1,1),V0*.12,ot?P(t,1.08,1.42):P(t,.24,.56))}}const Y0=Ve.binStoreDetails.front.shrub;N1(c,n,i,t,[lt(Y0.from,.48),lt(Y0.to,.48)],Y0.depth,Y0.height,!1,0,.12,.34);const W0=Ve.binStoreDetails.front.planter,[Q0,L0]=lt(W0.t,.375);f.shrub(i0(Q0,E0+.42,L0),9.1,W0.plantHeight,.42,1.24)}{const[u,m]=mo.barriers;kr(e,o,u.pivot,u.restPost,0),u.bollard&&zr(e,o,u.bollard[0],u.bollard[1],.87),kr(e,o,m.pivot,m.restPost,68);const[h,r]=Io.lantern.at;Sr(e,o,h,r,3.55,.05);{const W0=bn.frame.origin,Q0=bn.frame.toward,L0=Jt(W0,[Q0[0]-W0[0],Q0[1]-W0[1]]),H=(X,K)=>r0(L0,X,1.25);Ss(c,i,t,[H(.85),H(3.55),H(6.2)],.54,.72,!1,.58,.14,.38,0)}{const W0=Io.juanGrisMouth.planter,[Q0,L0]=W0.at,H=l0(Q0,L0);f.climber(i0(Q0,H+W0.height-.12,L0),i0(Q0-.15,H+1.05,L0-.1),i0(Q0-.42,H+1.78,L0-.2),1.26);for(let X=0;X<26;X++){const K=X/26,e0=i0(Q0-K*.48+P(t,-.18,.18),H+W0.height+.16+K*1.18,L0-K*.22+P(t,-.12,.18)),p0=i0(P(t,-.6,.6),P(t,-.35,.75),P(t,.2,.9)),Z=X%4===0,d0=Z?P(t,.11,.16):P(t,.12,.18);qe(i,e0,p0,d0,d0*.68,P(t,-1.1,1.1),.02,Z?P(t,1.06,1.44):P(t,.24,.58))}}{xn(n,i,t,-118.4,-59.1,4.6,2.1,.2,.52,.16,5);const W0=[[-121.3,-61.35],[-119.9,-62.28],[-118.4,-63.2],[-117.1,-64.15],[-116,-65.05]],[Q0,L0]=Io.juanGrisMouth.plaque.face;for(let X=0;X+1<W0.length;X++){const K=W0[X],e0=W0[X+1],p0=4;for(let Z=0;Z<p0;Z++){const d0=(Z+.5)/p0,z0=o0(K[0],e0[0],d0)-Q0*.14,g0=o0(K[1],e0[1],d0)-L0*.14,M0=l0(z0,g0)+1.96;Ms(c,z0,M0+.18,g0,.28,.22,.28,7,4);for(let k0=0;k0<19;k0++){const $0=k0%4===0,C0=i0(z0+P(t,-.35,.35)+Q0*P(t,-.22,.28),M0+P(t,-.22,.52),g0+P(t,-.35,.35)+L0*P(t,-.22,.28)),rt=i0(Q0*P(t,-.2,.85)+P(t,-.4,.4),P(t,-.45,.85),L0*P(t,-.2,.85)+P(t,-.4,.4)),ot=$0?P(t,.12,.17):P(t,.13,.2);qe(i,C0,rt,ot,ot*.7,P(t,-1.2,1.2),ot*.12,$0?P(t,1.06,1.44):P(t,.22,.6))}}}const H=[[-122.4,-63.4,8.4],[-120.8,-64.4,7.6],[-119.2,-65.6,9.5],[-117.4,-67,8.9]];for(const[X,K,e0]of H)wn(s,a,i,t,X,K,e0,16);xn(n,i,t,-118.2,-66,4.9,2.2,.22,.56,.18,5),xn(n,i,t,-121.6,-63,4.3,1.9,.24,.58,.16,4)}const p=.195,l=.22;for(const W0 of Io.planting){const[Q0,L0]=W0.at;W0.kind==="bird_of_paradise"?zs(a,i,t,Q0,L0,W0.scale,p):W0.kind==="cycad"?ys(s,a,i,t,Q0,L0,W0.scale*.65,p):W0.kind==="feathery_tree"?xn(n,i,t,Q0,L0,5.4*W0.scale,2.3*W0.scale,.32,.68,.17,4,l0(Q0,L0)+p):W0.kind==="bougainvillea"&&f.shrub(i0(Q0,l0(Q0,L0)+l-.04,L0),Q0,1.2*W0.scale,.85*W0.scale,1.28)}{const W0=Br.surfaces.find(X=>X.id==="picasso-entry-planter"),Q0=(W0==null?void 0:W0.outline)??[],L0=[[-111.24,-62.62,.34],[-111.52,-63.08,.42],[-111.88,-63.52,.4],[-112.22,-64.45,.46],[-112.55,-65.2,.48],[-112.9,-66.15,.46]],H=o(e.base.bark);for(const[X,K,e0]of L0){const p0=l0(X,K)+l;Ms(H,X,p0+.02,K,e0*.92,.075,e0*.92,8,4),Ms(c,X,p0+e0*.32,K,e0*.72,e0*.42,e0*.72,8,5);for(let Z=0;Z<22;Z++){const d0=Z*2.39996+t()*.5,z0=e0*P(t,.1,.95),g0=p0+P(t,.05,e0*.88),M0=i0(X+Math.cos(d0)*z0,g0,K+Math.sin(d0)*z0),k0=i0(Math.cos(d0)*P(t,.35,.95),P(t,.25,.95),Math.sin(d0)*P(t,.35,.95)),$0=Z%5===0,C0=$0?P(t,.09,.14):P(t,.11,.18);qe(i,M0,k0,C0,C0*.72,P(t,-1.1,1.1),.02,$0?P(t,1.08,1.44):P(t,.16,.56))}}for(const[X,K]of Q0){const e0=o0(X,-112,.28),p0=o0(K,-64.3,.28);if(Math.hypot(e0- -111.8,p0- -64.1)<.42)continue;const Z=l0(e0,p0)+l;for(let d0=0;d0<8;d0++){const z0=d0*2.39996+t()*.4,g0=i0(e0+Math.cos(z0)*.14,Z+P(t,.04,.18),p0+Math.sin(z0)*.14),M0=i0(Math.cos(z0)*.7,P(t,.3,.9),Math.sin(z0)*.7),k0=P(t,.1,.16);qe(i,g0,M0,k0,k0*.7,P(t,-1,1),.018,d0===0?P(t,1.1,1.42):P(t,.18,.54))}}}for(const W0 of Qr)z3(e,o,W0);const[b,y]=mo.southRow.points,x=Jt(b,[y[0]-b[0],y[1]-b[1]]),[g,S]=r0(x,6.35,2.05);T3(e,o,g,S,-x.cx,-x.cz);const[z,w]=r0(x,-1.55,1.85);zr(e,o,z,w,.87);const[v,M]=wo.parterre.nwCorner.benchAt;P3(e,o,v,M,-.85,.52);const[k,E]=wo.parterre.nwCorner.signAt;A3(e,o,k,E,-.52,-.85);const[G,D]=Ve.binYard.front,A=D[0]-G[0],T=D[1]-G[1],I=Math.hypot(A,T)||1,R=A/I,W=T/I,q=Ve.frame.east,_=l0((G[0]+D[0])*.5,(G[1]+D[1])*.5)+.02,L=Ve.binStoreDetails.containers,[C,N,F]=L.size;for(let W0=0;W0<L.count;W0++){const Q0=o0(L.from,L.to,W0/Math.max(1,L.count-1)),L0=G[0]+R*Q0+q[0]*L.inward,H=G[1]+W*Q0+q[1]*L.inward;V1(e.yellowBin,e,o,L0,H,R,W,C,N,F,_)}{const W0=o(e.base.ironBlack),Q0=o(e.base.ceramicWhite),L0=Ve.binStoreDetails.inside.lantern,H=-11.5+L0.fromNorthWall,[X,K]=Re(H,-.14),[e0,p0]=Re(H,-.14-L0.out),Z=Math.min(_+L0.y,_+2.35);ke(W0,X,K,R,W,-.05,.05,-.02,.02,Z-.34,Z+.08),q0(W0,i0(X,Z,K),i0(e0,Z,p0),.018,.016,6),q0(W0,i0(X,Z-.3,K),i0(o0(X,e0,.72),Z,o0(K,p0,.72)),.013,.012,5),q0(W0,i0(e0,Z,p0),i0(e0,Z+.08,p0),.04,.1,6),q0(Q0,i0(e0,Z+.08,p0),i0(e0,Z+.32,p0),.1,.15,6),q0(W0,i0(e0,Z+.32,p0),i0(e0,Z+.48,p0),.19,.02,6)}const V=[-34.24,9.81],U=[-5.33,43.75],O=Math.hypot(U[0]-V[0],U[1]-V[1])||1,Y=(U[0]-V[0])/O,h0=(U[1]-V[1])/O,y0=-h0,m0=Y,G0=(W0,Q0)=>[V[0]+Y*W0+y0*Q0,V[1]+h0*W0+m0*Q0];for(const W0 of[17.4,19.3]){const[Q0,L0]=G0(W0,1.05);k3(e,o,Q0,L0,y0,m0)}const[B0,N0]=G0(21.4,1);V1(e.disabledBlue,e,o,B0,N0,Y,h0,1.32,1.04,1.44);const[ct,w0]=G0(23.1,1);V1(e.yellowBin,e,o,ct,w0,Y,h0,1.32,1.04,1.44);const[st,lt,E0]=m1.containers.size,x0=Math.atan2(49.6-48.9,-6.6- -8),ht=Math.cos(x0),Y0=Math.sin(x0);for(const[W0,Q0]of m1.containers.centres)V1(e.greyBin,e,o,W0,Q0,ht,Y0,st,lt,E0);{const[W0,Q0]=ic,L0=l0(W0,Q0),H=o(e.blueBollard),X=o(e.base.ironBlack);ma(X,W0,L0,Q0,[[.152,-.14],[.15,.012],[.144,.03],[.132,.04]],20,1,.2);const K=.78,e0=.136;ma(H,W0,L0,Q0,[[e0,.015],[e0,K*.36],[e0,K*.52],[e0,K*.64],[e0,K*.8],[e0,K-.048],[e0*.94,K-.024],[e0*.72,K-.008],[e0*.36,K],[0,K+.004]],20,1,K);const p0=An.eastTerrace.ring,Z=p0[3],d0=p0[4],z0=d0[0]-Z[0],g0=d0[1]-Z[1],M0=Math.hypot(z0,g0)||1,k0=z0/M0,$0=g0/M0,C0=-$0,rt=k0,ot=(l0(Z[0],Z[1])+l0(d0[0],d0[1]))*.5,V0=ot+3.6,et=[.81,.84,.87,.9,.93,.955,.98];for(let n0=0;n0<et.length;n0++){const b0=et[n0],j0=Z[0]+z0*b0+C0*1.45,Z0=Z[1]+g0*b0+rt*1.45,J0=i0(j0,V0+P(t,.05,.28),Z0),Gt=P(t,.85,1.55),Se=P(t,.25,.82),ze=P(t,-.4,.4),ie=i0(j0+C0*Gt*.52+k0*ze*.5,J0.y-Se*.32,Z0+rt*Gt*.52+$0*ze*.5),Rt=i0(j0+C0*Gt+k0*ze,Math.max(ot+2.65,J0.y-Se),Z0+rt*Gt+$0*ze);ao(n,[J0,ie,Rt],[.016,.01,.005],6,2);for(let Ut=0;Ut<18;Ut++){const re=.16+.84*(Ut/17),de=re<.5?J0.clone().lerp(ie,re*2):ie.clone().lerp(Rt,(re-.5)*2),Pe=Ut%2===0?1:-1,Ee=i0(C0*P(t,.45,.9)+k0*Pe*P(t,.25,.72),P(t,-.75,.15),rt*P(t,.45,.9)+$0*Pe*P(t,.25,.72)),De=P(t,.12,.19);qe(i,de,Ee,De,De*P(t,.24,.34),P(t,-.9,.9),.014,P(t,.34,.68))}}{const n0=Z[0]+z0*.68-C0*2.8,b0=Z[1]+g0*.68-rt*2.8;xn(n,i,t,n0,b0,7.6,2.5,.1,.34,.24,5)}const wt=oc.points,xt=wt[1],Nt=wt[2],It=Nt[0]-xt[0],X0=Nt[1]-xt[1],nt=Math.hypot(It,X0)||1,dt=It/nt,ut=X0/nt,pt=ut,zt=-dt,qt=1.95;for(let n0=0;n0<12;n0++){const b0=o0(.42,.94,n0/11),j0=xt[0]+It*b0-pt*.48,Z0=xt[1]+X0*b0-zt*.48,Gt=l0(j0,Z0)+qt,Se=P(t,.32,.86),ze=i0(j0+pt*.26,Gt+Se*.55,Z0+zt*.26);q0(n,i0(j0,Gt-.5,Z0),ze,.022,.01,5);for(let ie=0;ie<14;ie++){const Rt=ie*2.39996+t()*.5,Ut=i0(j0+dt*P(t,-.35,.35)+pt*P(t,-.05,.42),Gt+P(t,-.04,Se),Z0+ut*P(t,-.35,.35)+zt*P(t,-.05,.42)),re=i0(pt*P(t,.2,.85)+dt*Math.cos(Rt)*.55,P(t,.15,.95),zt*P(t,.2,.85)+ut*Math.cos(Rt)*.55),de=ie===0&&n0%2===0,Pe=P(t,.11,.18);qe(i,Ut,re,Pe,Pe*P(t,.42,.64),P(t,-1,1),.018,de?P(t,1.08,1.42):P(t,.18,.58))}}}}}function E3(e,o){const t=new lo;t.name="X3";const n=v3(e),s=new Map;function a(c){let i=s.get(c);return i||(i=new _t,s.set(c,i)),i}p3(n,a,o),f3(n,a),I3(n,a);for(const[c,i]of s){if(i.vertexCount===0)continue;const f=new $t(i.build(),c);f.receiveShadow=!0,f.castShadow=c!==o&&c!==n.asphalt&&c!==n.asphaltStripe&&c!==n.disabledBlue&&c!==n.laneConcrete&&c!==n.gravel&&c!==n.sea&&c!==n.castIronGrate&&c.name!=="x3-plaster-clean",f.name="X3-"+(c.name||"mesh"),t.add(f)}return t}function D3(e,o){const t=gt(2446),n=o(e.bark),s=o(At({key:"e1-garden",params:{side:_o},translucency:!0,surface:`PS pilotSurface(vec3 wp,vec2 uv,vec3 n){
      PS s=newPS();
      s.albedo=mix(vec3(.018,.068,.012),vec3(.16,.31,.035),vPSeed);
      if(vPSeed>1.)s.albedo=vec3(.73,.038,.185);
      s.trans=.32;s.rough=.64;return s;
    }`})),a=ka(t,.65,(h,r,p,l,b)=>q0(n,h,r,p,l,b),(h,r,p,l,b,y,x)=>{const g=new s0(-Math.sin(r),0,Math.cos(r)).multiplyScalar(l*.5),S=h.clone().add(new s0(Math.cos(r)*p,b-y,Math.sin(r)*p)),z=h.clone().lerp(S,.48);z.y+=y*.26,s.seed=x,s.quad(pe(h),pe(z.clone().add(g)),pe(S),pe(z.sub(g)))}),{pollardedTree:c,floweringShrub:i,lantern:f}=fs.furtherNorthLawn,d=jt(c.s,c.o,oe+1.78);q0(n,jt(c.s,c.o,oe),d,.21,.16,9);for(let h=0;h<7;h++){const r=jt(c.s+.48*Math.cos(h*2.4),c.o+.46*Math.sin(h*2.4),oe+2.25+t()*.44);q0(n,d,r,.11,.064,8),a.shrub(r,h,.42,.21)}a.shrub(jt(i.s,i.o,oe),i.s,i.height,i.radius,1.2);for(const h of[-1,1])a.climber(jt(104.2+h*.83,-4.35,oe),jt(104.2+h*.76,-4.38,1.43),jt(104.2+h*1.63,-4.39,1.83),1.25);const u=o(e.ironGreen);q0(u,jt(f.s,f.o,oe),jt(f.s,f.o,f.height+oe),.048,.033,10),q0(u,jt(f.s,f.o,f.height+oe),jt(f.s,f.o,f.height+oe+.08),.09,.2,8),q0(o(e.ceramicWhite),jt(f.s,f.o,f.height+oe+.08),jt(f.s,f.o,f.height+oe+.35),.15,.21,8),q0(u,jt(f.s,f.o,f.height+oe+.35),jt(f.s,f.o,f.height+oe+.55),.26,.017,8);const m=o(e.timberGreen);for(const h of fs.candelabraCacti.items){const r=jt(h.s,h.o,.88);q0(n,jt(h.s,h.o,-.36),r,h.trunkRadius,h.trunkRadius*.68,9);for(let p=0;p<22;p++){const l=p*2.4,b=(.12+.32*t())*h.spread,y=h.s+Math.cos(l)*b,x=h.o+Math.sin(l)*b*.68,g=jt(y,x,1.5+t()*.61),S=jt(y,x,h.height-.9*t());q0(m,r,g,.105,.086,6),q0(m,g,S,.091,.045,6);const z=jt(y+.19*Math.cos(l),x+.19*Math.sin(l),g.y+.35);q0(m,g,z,.071,.056,6),q0(m,z,jt(y+.19*Math.cos(l),x+.19*Math.sin(l),S.y-.26),.055,.027,6)}}return a}function q3(e,o){const t=new lo;t.name="E1";const n=new Map;function s(p){return n.has(p)||n.set(p,new _t),n.get(p)}function a(p,l,b){const[y,x]=ce(p,l);return[y,b,x]}function c(p,l,b,y,x,g,S,z=S){io(s(p),[a(l,y,S),a(l,x,S),a(b,x,z),a(b,y,z)],0,g)}const i=s(o),f=[[_s,0],[_s+.5,-.012],[90.8,-.012],[93.1,oe-.014],[Vs,oe-.014]];for(let p=1;p<f.length;p++){const[l,b]=f[p-1],[y,x]=f[p];i.quad(a(l,-6,0),a(l,-5,b),a(y,-5,x),a(y,-6,0)),i.quad(a(l,-5,b),a(l,2,b),a(y,2,x),a(y,-5,x)),i.quad(a(l,2,b),a(l,3,0),a(y,3,0),a(y,2,x))}c(e.stucco,97.58,108.64,.856,2.1,-.4,.002);const d=Si();c(d,_s,c1,-.95,.95,-.4,0),c(d,c1,w1,r1,.95,-.4,0,oe);for(const[p,l]of[c1,es[1],es[0]].entries()){const b=[es[1],es[0],w1][p],y=Ts((l+b)/2,-.4);c(e.stucco,l,b,-.95,r1,-.4,y-.032);const x=p===2?b:b-.085;c(d,l,x,-.95,r1,y-.032,y),x<b&&c(e.junctionStone,x,b,-.95,r1,y-.032,y)}c(d,w1,96.6,-.95,.95,-.4,oe),c(d,94.6,96.6,-2,-.95,-.4,oe),c(d,96.6,Vs,-.95,.95,-.4,oe),c(e.lawn,96.6,110.75,-4.8,-.95,-.4,oe);const u=Ga.gardenWall;c(e.stucco,...ks(u.s),-4.76,-4.54,-.4,oe+u.heightStart,oe+u.heightEnd),c(e.stucco,...ks(u.s),-4.23,-4.07,-.4,oe+.15,oe+.38),c(e.stucco,_s,78.2,1.25,1.45,-.4,1.85),c(e.stucco,78.2,93,1.25,1.45,-.4,2.1,2.1+Ts(93,.6));for(const p of[83.5,90]){c(e.timberDark,p-.47,p+.47,1.2,1.26,0,1.89);for(let l=0;l<8;l++)c(e.timber,p-.45+l*.114,p-.344+l*.114,1.18,1.21,.02,1.86)}for(let p=0;p<24;p++){const l=u.door.s-.575+p*.048,b=y=>Math.sqrt(Math.max(0,y*y-(l+.024-u.door.s)**2));c(e.painted,l,l+.048,-4.55,-4.46,oe,oe+1.58+b(.58)),Math.abs(l+.024-u.door.s)<.46&&c(e.timberDark,l,l+.047,-4.47,-4.44,oe,oe+1.49+b(.46))}const m=D3(e,s);for(const p of Cr.planters){const[l,b]=p.s;if(l<71||b>Vs)continue;const[y,x]=[...p.o].sort((z,w)=>z-w),g=z=>Math.max(Ts(z,y),Ts(z,x),Ts(z,.5))+p.height,S=[l,c1,...es.slice().reverse(),b].filter(z=>z>=l&&z<=b);for(let z=1;z<S.length;z++){const w=S[z-1],v=S[z];c(e.painted,w,v,y,x,-.4,g(w),g(v));const M=Math.min(.055,(x-y)*.2);c(e.soil,w+.025,v-.025,y+M,x-M,-.38,g(w)+.006,g(v)+.006);const k=p.height>.3||p.id==="cervantes-alberto-corner-bed";k&&p.coping!=="brick"&&c(e.foliageCore,w+.008,v-.008,y+.074,x-.074,Math.min(g(w),g(v)),g(w)+.89,g(v)+.89);const E=Math.ceil((v-w)/.5);for(let G=0;G<E;G++){const D=(G+.5)/E,A=w+(v-w)*D,T=jt(A,(y+x)/2,g(w)*(1-D)+g(v)*D);m.shrub(T,A,p.coping==="brick"?.36:k?1.16:.44,Math.min(.315,(x-y)*.4),k?0:1.25)}}p.coping==="brick"&&c(e.terracotta,l,b,y-.015,y+.135,g(l),g(l)+.038)}const h=Ga.seatPillar;c(e.stucco,...ks(h.s),-1.8,-.95,-.4,oe+h.seatHeight),c(e.stucco,...ks(h.s),-1.8,-1.37,oe+h.seatHeight,oe+h.pillarHeight),c(e.stucco,118.56,119.29,-1.8,-1.37,oe+h.pillarHeight,oe+h.crestHeight),c(e.painted,119.4,119.426,-1.753,-1.412,oe+.54,oe+1.28),c(e.coping,119.426,119.431,-1.723,-1.442,oe+.57,oe+1.25),c(e.ceramicBlue,118.82,119.03,-1.37,-1.346,oe+1.15,oe+1.36);const r=Ga.brickSteps;for(let p=0;p<r.risers;p++){const l=-.95-p*.28,b=oe+r.totalRise*(p+1)/r.risers;c(e.painted,...ks(r.s),l-.28,l,-.4,b-.036);for(let y=0;y<6;y++){const x=r.s[0]+y*.126;c(e.terracotta,x,x+.124,l-.28,l+.015,b-.036,b)}}c(e.terracotta,...ks(r.s),-2.18,-1.79,-.4,oe+r.totalRise);for(const[p,l]of n){const b=new $t(l.build(),p);b.receiveShadow=!0,b.castShadow=p!==o,b.name="E1-"+p.name,t.add(b)}return t.add(E3(e,o)),t}function ks(e){return[e[0],e[1]]}function G3({x0:e,x1:o,z0:t,z1:n}){const[s,a]=ce(71.7,-6),[c,i]=ce(123,-6),[f,d]=ce(123,3),[u,m]=ce(71.7,3),h=Math.min(n,so.z1),r=new Ln([[e,-n],[e,-t],[-118,-t],[c,-i],[s,-a],[u,-m],[f,-d],[-84,-34],[-84,-h],[o,-h],[o,-n]].map(([p,l])=>new _e(p,l)));return new d2(r).rotateX(-Math.PI/2)}function R3(e){const o=new lo;o.name="D2";const t=At({key:"dali-asphalt",surface:`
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
}`}),n=new Map;function s(x){return n.has(x)||n.set(x,new _t),n.get(x)}function a(x,g,S=Cn(x)){const[z,w]=rs(x,g);return[z,S,w]}const c=[[-70,2],[-2,2],[...Wn(...ce(2,-1.03))],[...Wn(...ce(2,1.03))],[2,6.49],[44,6.49],[...Wn(...pn(0,-1))],[...Wn(...pn(0,1))],[...Wn(...pn(0,3.6))],[51,2],[105,2]];for(let x=1;x<c.length;x++){const[g,S]=c[x-1],[z,w]=c[x];s(t).quadUV(a(g,-2.4),a(z,-2.4),a(z,w),a(g,S),[g,-2.4],[z,-2.4],[z,w],[g,S]),s(e.stucco).quad(a(g,S),a(z,w),a(z,w,0),a(g,S,0))}function i(x,g,S,z,w,v,M){const[k,E]=rs((g+S)/2,(z+w)/2);s(x).obox(k,E,ra.ax,ra.az,S-g,w-z,v,M)}for(let x=-70;x<105;x++){const g=Cn(x);i(e.painted,x,x+1,-2.46,-2.19,0,g+.12),i(e.stucco,x,x+1,-2.65,-2.4,g+.1,g+.42),i(e.foliageCore,x,x+1,-3.8,-2.36+.035*Math.sin(x*2),g+.4,g+1.96+.05*Math.sin(x))}const f=gt(2269),d=new Ac(new Ho(1,1),e.foliageCore,352),u=new u2;for(let x=0;x<16;x++){const g=-64+x*11+f()*3,S=6+f()*5;i(e.bark,g-.17,g+.17,-5.78,-5.44,0,S);for(let z=0;z<22;z++){const w=z*2.4,[v,M]=rs(g+Math.min(2.4,z*.23)*Math.sin(w),-5.6+Math.min(2.4,z*.23)*Math.cos(w));u.position.set(v,S-1.6+f()*3.6,M),u.scale.set(1.1+f(),1.35+f()*1.7,1.1+f()),u.rotation.set(.22*f(),w,.33*f()),u.updateMatrix(),d.setMatrixAt(x*22+z,u.matrix)}}d.name="D2-west-screen",d.castShadow=d.receiveShadow=!0,o.add(d);for(const[x,g]of[[-160,-24],[50,180]])s(e.lawn).quad(a(x,-35,-.12),a(g,-35,-.12),a(g,48,-.12),a(x,48,-.12));for(const[x,g]of[[-70,-2],[51,105]])s(e.lawn).quad(a(x,2),a(g,2),a(g,6.5),a(x,6.5));for(const x of[-69,103])i(e.lawn,x-1,x+1,2,14,0,.78),i(e.foliageCore,x-1,x+1,2,14,.79,2.55);for(let x=2;x<44;x++){const g=Cn(x);if(i(e.painted,x,x+1,6.46,6.58,0,g+.1),x>=3&&x<40){const S=z=>Cn(z)-.23*Ue((35.5-z)/16,0,1);io(s(e.lawn),[a(x,6.58,g+.04),a(x+1,6.58,Cn(x+1)+.04),a(x+1,9.1,S(x+1)),a(x,9.1,S(x))],0,0)}}for(const[x,g]of[[-186.42,86.57],[-178.4,102.68],[-173.2,113.1]]){const[S]=Wn(x,g),z=6.78,w=Cn(S);i(e.stucco,S-.14,S+.14,z-.14,z+.14,w-.04,w+.052);const v=(M,k,E,G)=>i(M,S-k,S+k,z-k,z+k,w+E,w+G);v(e.ironBlack,.1,0,.29),v(e.ironBlack,.049,.27,2.65),v(e.ironBlack,.17,2.65,2.72),v(e.lanternPane,.135,2.72,3.09);for(const M of[-.14,.14])for(const k of[-.14,.14])i(e.ironBlack,S+M-.013,S+M+.013,z+k-.013,z+k+.013,w+2.72,w+3.09);v(e.ironBlack,.2,3.09,3.15),v(e.ironBlack,.13,3.15,3.2)}for(const x of[-1,1]){const g=(k,E,G)=>{const[D,A]=ce(k,E*x);return[D,G,A]},S=x<0?-2:2,z=g(2,1.08,.87),w=g(6.4,1.1,.94),v=a(S,6.49,.89),M=a(S,2,.87);if(x>0){const k=g(6.4,2.22,.938);io(s(e.lawn),[z,v,k,w],0,0)}else io(s(e.lawn),[M,z,w,v],0,0)}const[m,h]=In,r=s(gi());function p(x,g,S=ni(x,g)){const[z,w]=pn(x,g);return[z,S,w]}const l=s(e.painted),b=s(Cc()),y=[1,1.07,1.14,1.21,1.28,1.35,1.42,1.49,1.56,3.6,5.3];for(let x=1;x<y.length;x++){const g=y[x-1],S=y[x],z=ia(g),w=ia(S);if(r.quadUV(p(z,g),p(w,S),p(h,S),p(h,g),[z,g],[w,S],[h,S],[h,g]),S<=3.6){const v=(M,k)=>p(M,k,.88-.001*M);b.quad(v(Xs,g),v(Xs,S),v(w,S),x===1?v(w,S):v(z,g))}for(const[v,M]of[[z-.1,w-.1],[h,h]]){const k=(E,G)=>p(E,G,.93);l.quad(k(v,g),k(M,S),k(M+.1,S),k(v+.1,g)),l.quad(p(v,g,0),p(M,S,0),k(M,S),k(v,g)),l.quad(k(v+.1,g),k(M+.1,S),p(M+.1,S,0),p(v+.1,g,0)),x===1&&l.quad(p(v,g,0),k(v,g),k(v+.1,g),p(v+.1,g,0)),x===y.length-1&&l.quad(k(M,S),p(M,S,0),p(M+.1,S,0),k(M+.1,S))}}io(s(e.lawn),[p(0,5.3,.41),p(0,10,.41),p(2.9,10,.41),p(2.9,5.3,.41)],0,0),io(s(e.lawn),[p(0,3.6,.83),p(0,5.3,.83),p(m-.1,5.3,.83),p(m-.1,3.6,.83)],0,0),s(e.stucco).quad(p(m,5.3),p(m,5.3,0),p(h,5.3,0),p(h,5.3)),b.quad(p(0,3.6,.88),p(0,3.6,0),p(m-.1,3.6,0),p(m-.1,3.6,.88)),b.quad(p(0,1,0),p(0,3.6,0),p(0,3.6,.88),p(0,1,.88));for(const[x,g]of n){const S=new $t(g.build(),x);S.name="D2-"+x.name,S.receiveShadow=!0,S.castShadow=x!==t&&g!==r,o.add(S)}return o}function _3(e,o,t,n){const s=e.outline,a=s.length;function c(x,g){return s.map(([S,z],w)=>{const v=s[(w+a-1)%a],M=s[(w+1)%a],[k,E]=zn(S-x*Math.sign(M[1]-v[1]),z+x*Math.sign(M[0]-v[0]));return[k,g,E]})}const i=e.height,f=e.wall,d=i-.052,u=c(.012,0),m=c(.012,i-.04),h=c(0,i-.04),r=c(0,i),p=c(f,i),l=c(f,d);function b(x,g,S){for(let z=0;z<a;z++){const w=(z+1)%a;x.quad(g[z],S[z],S[w],g[w])}}b(o,u,m),b(t,m,h),b(t,h,r),b(t,r,p),b(o,p,l);function y(x,g,S){const z=g.map(w=>x.vertex(w,[0,S,0],w[0],w[2]));for(const[w,v,M]of Js.triangulateShape(g.map(([k,,E])=>new _e(k,E)),[]))x.tri(z[w],z[S>0?M:v],z[S>0?v:M])}return y(n,l,1),y(o,u,-1),d}function W3(e,o,t,n){const{width:s,bottom:a,height:c,projection:i,bars:f,mid:d,frame:u}=e;function m(l,b,y,x,g,S,z){const w=(v,M)=>{const[k,E]=r0(u,d+v,-M);return[k,z,E]};io(l,[w(b,g),w(b,x),w(y,x),w(y,g)],z-S)}const h=s/2,r=i,p=a+c;m(n,-h-.07,h+.07,0,r+.035,a-.055,a),m(o,-h,h,0,.038,a,p);for(const l of[-h,0,h])m(o,l-.025,l+.025,.038,.073,a,p);for(let l=a+.045;l<p-.05;l+=.088)for(const b of[-1,1]){const y=b*h/2;m(o,y-h/2+.028,y+h/2-.028,.038,.06,l,l+.078)}for(let l=0;l<f;l++){const b=-h+l*s/(f-1);m(t,b-.012,b+.012,r-.012,r+.012,a,p)}for(const l of[-1,1]){const b=l*h;m(t,b-.012,b+.012,r/2-.012,r/2+.012,a,p);for(const y of[a+.04,a+.48,p-.1])m(t,b-.016,b+.016,.065,r-.012,y,y+.03)}for(const l of[a+.04,a+.48,p-.1])m(t,-h-.025,h+.025,r+.012,r+.04,l,l+.03)}function C3(e,o){const t=new lo;t.name="MP2";const n=new Map;function s(u){return n.has(u)||n.set(u,new _t),n.get(u)}const a=new _t,c=s("bark");function i(u,m,h,r,p,l,b){const y=new s0(Math.cos(m),0,Math.sin(m)),x=new s0(-y.z,0,y.x);a.seed=b;const g=(S,z)=>pe(u.clone().addScaledVector(y,h*S).addScaledVector(x,r*z).add(new s0(0,p*S-l*S*S-.26*r*Math.abs(z),0)));for(const S of[-1,1])a.quad(g(0,0),g(.48,0),g(.48,S),g(0,S*.03)),a.quad(g(.48,0),g(1,0),g(1,S*.035),g(.48,S))}for(const u of J2){const m=_3(u,s("stucco"),s("coping"),s("soilMound")),h=u.planting;for(let r=0,p=h.along[0];p<=h.along[1]+1e-6;p+=h.spacing,r++){const l=gt(Xn(u.id+"-"+r)),[b,y]=zn(p,h.across),x=new s0(b,m-.009,y);if(h.kind==="mixed"&&r%2)for(let g=0;g<30;g++)i(x,g*2.4,.09+.16*l(),.012+.015*l(),.34+.37*l(),.075+.22*l(),.35+.35*l());else{const g=ka(l,o,(z,w,v,M,k)=>q0(c,z,w,v,M,k),i),S=h.scale*(u.id==="south-lane-right-far-bed"&&r===0?.42:.68);g.shrub(x,l()*6.28,h.scale*h.heightScale*(.93+.16*l()),S)}}}for(const u of ei)W3(u,s("timberDark"),s("ironBlack"),s("terracotta"));const f=At({key:"MP2-leaf",translucency:!0,surface:`
 PS pilotSurface(vec3 wp,vec2 uv,vec3 wn){
   PS s=newPS();
   float tone=clamp(vPSeed+.17*vnoise(wp*42.),0.,1.);
   s.albedo=mix(vec3(.025,.082,.016),vec3(.27,.405,.062),tone);
   s.trans=.55; s.rough=.67;
   return s;
 }`});f.side=_o;function d(u,m,h){const r=new $t(m.build(),h);r.name="MP2-"+u,r.castShadow=r.receiveShadow=!0,t.add(r)}d("leaves",a,f);for(const[u,m]of n)d(u,m,e[u]);return t.userData.dispose=()=>{t.removeFromParent();for(const u of t.children)u instanceof $t&&u.geometry.dispose();f.dispose()},t}const ki=e=>{const o=$i.surfaces.find(t=>t.id===e);if(!o)throw Error("Missing middle pool surface: "+e);return o},Lc=e=>{const o=ki(e),t=o.outline;return o.hard?t:Yi(t,!0,o.corners??.3,o.corners??.3)},Pr=e=>[...e,e[0]],Ea=ki("middle-pool-north-path"),jc=Ea.lines.map(e=>Vi(e)),Bc=Ea.width/2,L3=Ui(jc.map(e=>Hi(e,Bc)),Ea.joins,.2),j3=nc.difference([Pr(Lc("middle-pool-north-lawn"))],[Pr(_c)]).map(e=>e.map(o=>o.slice(0,-1))),B3=Lc("middle-pool-north-garden"),F3=Lc("middle-pool-north-front-patio"),N3=(e,o)=>jc.some(t=>Fo(e,o,t)<Bc-.12),Kn=Oi.terraces.find(e=>e.id==="middle-pool-north-terrace"),$o={ring:Kn.outline,level:Kn.rise,wall:Kn.outline.slice(0,Kn.planting.edges.length+1),wallHeight:Kn.face.height,wallThickness:Kn.face.thickness};function V3(e,o,t){const n=[];let s=0;return e.forEach((a,c)=>{c&&(s+=Math.hypot(a[0]-e[c-1][0],a[1]-e[c-1][1])),s>=o&&s<=t&&n.push(a)}),n}function Pi(e,o){const t=ta(e,o),n=ta(e,-o);return t[t.length>>1][1]<n[n.length>>1][1]?t:n}const U3=Ea.edges.filter(e=>e.kind==="hedge").map(e=>({line:Pi(V3(jc[e.line],e.span[0],e.span[1]),Bc+e.width/2),height:e.height,depth:e.width})),H3={line:Pi($o.wall,Kn.planting.inset),height:$o.wallHeight+.45,depth:.8},O3=[...U3,H3].flatMap(({line:e,height:o,depth:t})=>{const n=Math.max(1,Math.round(1/Math.hypot(e[1][0]-e[0][0],e[1][1]-e[0][1]))),s=e.filter((a,c)=>c%n===0||c===e.length-1);return s.slice(1).map((a,c)=>{const i=s[c],f=Math.hypot(a[0]-i[0],a[1]-i[1]),d=(a[0]-i[0])/f*.15,u=(a[1]-i[1])/f*.15,m=c===0?0:1,h=c===s.length-2?0:1;return{from:[i[0]-d*m,i[1]-u*m],to:[a[0]+d*h,a[1]+u*h],height:o,depth:t}})}),Fc={sides:[{id:"middle-pool-north-front-patios",name:"Middle pool · front patios of the north row",confidence:"estimated",front:[[-138.19,80.85],[-127.16,74.08]],evidence:["IMG_2193.jpg","IMG_2194.jpg","IMG_2341.jpg","IMG_2505.jpg","IMG_2679.jpg"],trust:"Photographed: tiled patios against the houses with tables, chairs and parasols, a tall hedge between neighbours, lawn in front, two feathery trees just behind the hedge, and a low curving white wall under that hedge. Estimated: patio depth, where each piece stands and the line of the wall (about 1 m), from the photos and the aerial. The floor is drawn level with the doors; the laser survey has this ground 0.3-0.6 m higher.",level:.02,patios:[],lawns:[],walls:[],hedges:[{from:[.5,.5],to:[.5,2.6],height:1.3,depth:.6},{from:[6.1,.5],to:[6.1,3],height:1.5,depth:.75}],trees:[{at:[6.6,4.9],height:6.2,crown:3.4,lean:[.05,-.15]},{at:[8.6,5.7],height:6.6,crown:3.6,lean:[-.1,.5]}],furniture:[{kind:"table",at:[3.3,1.55],turn:.1,chairs:4,wood:!0},{kind:"parasol",at:[3.3,1.55],color:"white"},{kind:"parasol",at:[5.2,.7],color:"white",closed:!0},{kind:"table",at:[8.9,1.6],turn:-.15,chairs:4,wood:!0},{kind:"parasol",at:[8.9,1.6],color:"dark"},{kind:"recliner",at:[10.9,4.3],turn:1.2}]},{id:"middle-pool-west-front-patios",name:"Middle pool · front patios of the west row",confidence:"estimated",front:[[-139.37,101.67],[-146.12,90.6]],evidence:["IMG_2245.jpg","IMG_2246.jpg","IMG_2247.jpg","IMG_2505.jpg","IMG_2679.jpg","IMG_2680.jpg"],trust:"Photographed: raised, stone-paved patios behind the planter, up to the arched doors, with cream and white parasols, a table and grey reclining chairs. Estimated: their edges and where each piece stands (about 1 m). The 0.5 m level is that of the side steps that lead up to them.",level:.515,patios:[{paving:"stone",ring:[[1,-.8],[12.95,-.8],[12.95,0],[17.4,0],[17.4,2.3],[11.8,2.3],[11.8,3.4],[9.8,3.4],[9.5,5.4],[1.1,4.4],[1,3]]}],lawns:[],walls:[],hedges:[{from:[7.6,.5],to:[7.6,3],height:1.2,depth:.6},{from:[12.2,2.75],to:[17.2,2.75],height:.75,depth:.7}],trees:[],furniture:[{kind:"table",at:[5.4,2.4],turn:.2,chairs:4,wood:!0},{kind:"parasol",at:[5.4,2.4],color:"cream"},{kind:"parasol",at:[8.7,1.2],color:"white",closed:!0},{kind:"recliner",at:[2,3.2],turn:1.35},{kind:"recliner",at:[3.5,3.5],turn:1.75}]},{id:"middle-pool-east-front-patio",name:"Middle pool · front patio beside the east gate",confidence:"inferred",front:[[-113.25,84.44],[-108.69,92.14]],evidence:["/map/ground.jpg"],trust:"Seen only on the aerial (Esri World Imagery): pale paving against the houses and green in front, behind the photographed hedge. Its paving and edges are inferred, so no furniture is drawn.",level:.02,patios:[{paving:"terracotta",ring:[[.6,-.2],[8.3,-.2],[8.3,2.8],[.6,2.8]]}],lawns:[[[.6,2.8],[6.5,2.8],[6.5,6.4],[5.7,7],[.4,4.5]]],walls:[],hedges:[],trees:[],furniture:[]},{id:"middle-pool-south-front-gardens",name:"Middle pool · front gardens of the south row",confidence:"inferred",front:[[-116.64,101.87],[-124.08,106.29]],evidence:["/map/ground.jpg"],trust:"Seen only on the aerial, mostly in shade: green between the photographed hedge and the houses, with a narrow paved strip assumed at the doors.",level:.02,patios:[{paving:"terracotta",ring:[[.4,-.2],[7.8,-.2],[7.8,1.7],[.4,1.7]]}],lawns:[[[-1.6,1.8],[7.8,1.8],[7.4,6],[-1.7,6.5]]],walls:[],hedges:[],trees:[],furniture:[]}]};function Nc(e){const[[o,t],[n,s]]=e.front,a=Math.hypot(n-o,s-t),c=(n-o)/a,i=(s-t)/a;return([f,d])=>[o+c*f-i*d,t+i*f+c*d]}const $3=[...O3,...Fc.sides.flatMap(e=>{const o=Nc(e);return e.hedges.map(t=>({from:o(t.from),to:o(t.to),height:t.height+e.level,depth:t.depth}))})],Y3=Fc.sides.flatMap(e=>{const o=Nc(e);return e.trees.map(t=>({...t,at:o(t.at)}))});function X3(e){const o=new lo;o.name="MP1-patios";const t=new _t,n=new _t,s=new _t,a=new _t,c=new _t,i=new _t,f=new _t,d=new _t;for(const[x,...g]of j3)s.horizontal(x,.012,!0,void 0,g);s.horizontal(B3,.012),t.horizontal(F3,.022);for(const[x,...g]of L3)n.horizontal(x,.022,!0,void 0,g);a.horizontal($o.ring,$o.level),$o.ring.forEach(([x,g],S)=>{const[z,w]=$o.ring[(S+1)%$o.ring.length],v=$o.level;c.quad([x,0,g],[x,v,g],[z,v,w],[z,0,w]),c.quad([z,0,w],[z,v,w],[x,v,g],[x,0,g])});const u=$o.wall,m=ta(u,$o.wallThickness),h=ta(u,-$o.wallThickness),r=m[2][1]<h[2][1]?m:h;ws(c,u.map((x,g)=>({left:r===m?r[g]:x,right:r===m?x:r[g],base:0,top:$o.wallHeight})));for(const x of Fc.sides){const g=Nc(x),S=x.level;for(const z of x.patios){const w=z.ring.map(g);(z.paving==="stone"?n:t).horizontal(w,S),S>.1&&w.forEach(([v,M],k)=>{const[E,G]=w[(k+1)%w.length];c.quad([v,0,M],[v,S,M],[E,S,G],[E,0,G]),c.quad([E,0,G],[E,S,G],[v,S,M],[v,0,M])})}for(const z of x.lawns)s.horizontal(z.map(g),S-.008);for(const z of x.walls){const w=z.points.map(g),v=z.thickness/2;ws(c,w.map(([M,k],E)=>{const[G,D]=w[Math.max(0,E-1)],[A,T]=w[Math.min(w.length-1,E+1)],I=Math.hypot(A-G,T-D),R=-(T-D)/I*v,W=(A-G)/I*v;return{left:[M-R,k-W],right:[M+R,k+W],base:0,top:z.height}}))}for(const z of x.furniture){const[w,v]=g(z.at),[M,k]=g([z.at[0]+1,z.at[1]]);p(z,w,S,v,Math.atan2(k-v,M-w)+(z.turn??0))}}function p(x,g,S,z,w){const v=Math.cos(w),M=Math.sin(w),k=(D,A)=>[g+v*D-M*A,z+M*D+v*A],E=(D,A,T)=>{const[I,R]=k(D,A);return new s0(I,S+T,R)},G=(D,A,T,I,R,W,q,_=0)=>D.obox(...k(A,T),Math.cos(w+_),Math.sin(w+_),I,R,S+W,S+q);if(x.kind==="table"){G(d,0,0,1.3,.8,.71,.745);for(const A of[-.57,.57])for(const T of[-.33,.33])G(f,A,T,.05,.05,0,.71);[[-.32,-.72,0],[.32,-.72,0],[-.32,.72,Math.PI],[.32,.72,Math.PI]].slice(0,x.chairs).forEach(([A,T,I])=>{const R=Math.cos(I);G(d,A,T,.45,.42,.42,.45);for(const W of[-.21,.21])G(f,A+W,T+.19*R,.035,.035,0,.42),G(f,A+W,T-.2*R,.035,.035,0,.88),G(f,A+W,T,.045,.42,.62,.65);for(const W of[.58,.7,.8])G(d,A,T-.2*R,.4,.022,W,W+.075)})}else if(x.kind==="recliner"){i.seed=.3;const D=[[-.75,1.08],[-.28,.44],[.24,.42],[.72,.28]];for(let A=1;A<D.length;A++){const[T,I]=D[A-1],[R,W]=D[A],q=[E(T,-.24,I),E(T,.24,I),E(R,.24,W),E(R,-.24,W)].map(_=>[_.x,_.y,_.z]);i.quad(q[0],q[1],q[2],q[3]),i.quad(q[3],q[2],q[1],q[0]);for(const _ of[-.26,.26])q0(f,E(T,_,I),E(R,_,W),.014)}for(const A of[-.28,.28])q0(f,E(-.42,A,.01),E(.3,A,.62),.014),q0(f,E(.4,A,.01),E(-.4,A,.62),.014),q0(f,E(-.42,A,.63),E(.32,A,.63),.02)}else if(x.kind==="parasol"){i.seed=x.color==="dark"?0:x.color==="cream"?.7:1;const D=8,A=2.62;G(f,0,0,.42,.42,0,.07),q0(d,E(0,0,.05),E(0,0,A+.06),.021);const T=(R,W)=>Array.from({length:D+1},(q,_)=>{const L=E(Math.cos(_*2*Math.PI/D)*R,Math.sin(_*2*Math.PI/D)*R,W);return[L.x,L.y,L.z]}),I=x.closed?[T(.03,A),T(.1,2.2),T(.14,1.45),T(.07,1.3)]:[T(.03,A),T(1.4,2.12),T(1.4,1.98)];for(let R=1;R<I.length;R++)for(let W=0;W<D;W++){const[q,_,L,C]=[I[R-1][W],I[R-1][W+1],I[R][W+1],I[R][W]];i.quad(q,_,L,C),i.quad(C,L,_,q)}if(!x.closed)for(let R=0;R<D;R++){const[W,q,_]=I[1][R];q0(d,E(0,0,1.95),new s0(W,q-.02,_).lerp(E(0,0,A-.04),.45),.009)}}}const l=At({key:"patio-stone",surface:`${$r}
PS pilotSurface(vec3 wp,vec2 uv,vec3 wn){
  PS s=newPS();
  float r,h;
  s.albedo=brokenStone(wp.xz,pfwidth(wp.xz),r,h);
  s.rough=r; s.height=h;
  return s;
}`}),b=At({key:"patio-cloth",translucency:!0,surface:`
PS pilotSurface(vec3 wp,vec2 uv,vec3 wn){
  PS s=newPS();
  float weave=vnoise(wp*160.);
  vec3 pale=mix(vec3(.60,.52,.38),vec3(.80,.79,.75),smoothstep(.7,1.,vPSeed));
  s.albedo=mix(vec3(.075,.08,.09),mix(vec3(.24,.24,.24),pale,smoothstep(.3,.7,vPSeed)),smoothstep(0.,.3,vPSeed))*(.92+.1*weave);
  s.trans=.25*smoothstep(.3,.7,vPSeed); s.rough=.9;
  return s;
}`}),y=(x,g,S,z=!0)=>{if(!g.idx.length)return;const w=new $t(g.build(),S);w.name="MP1-patio-"+x,w.castShadow=z,w.receiveShadow=!0,o.add(w)};return y("tiles",t,e.terracotta,!1),y("stone",n,l,!1),y("lawns",s,e.lawn,!1),y("walls",c,e.painted),y("soil",a,Cc(),!1),y("cloth",i,b),y("frames",f,e.lounger),y("wood",d,e.timber),o}const Z3="6265801UF1366N_part5",K3=.515,J3=.17,Q3=[{id:"south-house",corners:[54,52],from:1.78,top:7.5,openings:[{kind:"shutters",opening:[2.02,2.92,4.63,5.72],sag:.12,leaves:2,ajar:!0},{kind:"shutters",opening:[1.95,3.4,.515,2.93],sag:.2,leaves:4,ajar:!0}],panels:[{u:[1.8,3.87],y:[.515,4.52],out:.12,bands:[3.5,4,4.12,4.52]}],windowHood:{u:[1.93,3.03],y:[4.6,6],cornice:6.25,top:6.52},awning:{u:[1.85,3.82],y:3.4,drop:.36,out:.42},lanterns:[[3.63,2.25]]},{id:"twin-windows",corners:[51,50],top:7.15,openings:[{kind:"shutters",opening:[1.1,1.93,4.58,5.75],sag:.16,leaves:2},{kind:"shutters",opening:[2.22,3.07,4.58,5.75],sag:.16,leaves:2},{kind:"shutters",opening:[1.24,3.02,.515,2.95],sag:.2,leaves:4}],column:{u:2.075,y:[4.58,5.55]},sill:{u:[1.05,3.12],y:4.58},doorHoods:[{u:[.97,3.28],y:3.12,rise:.16}],lanterns:[[3.72,2.35]]},{id:"balcony-house",corners:[49,48],top:6.75,flat:!1,openings:[{kind:"shutters",opening:[.62,1.3,3.36,5.52],sag:.14,leaves:2},{kind:"shutters",opening:[1.72,2.4,3.36,5.52],sag:.14,leaves:2},{kind:"shutters",opening:[2.85,3.55,3.36,5.52],sag:.14,leaves:2},{kind:"shutters",opening:[.72,1.6,.515,2.85],sag:.16,leaves:2},{kind:"shutters",opening:[2.5,3.35,.515,2.85],sag:.16,leaves:2}]},{id:"french-window",corners:[47,46],top:7.15,openings:[{kind:"shutters",opening:[1.66,2.36,3.36,5.38],sag:.14,leaves:2},{kind:"shutters",opening:[1.05,2.72,.515,2.8],sag:.18,leaves:4}],railings:[{u:[1.58,2.52],y:[3.32,4.15],out:.26}],doorHoods:[{u:[.85,2.95],y:2.97,rise:.15}],lanterns:[[.5,2.4]]},{id:"return",corners:[45,46],top:7.12,openings:[{kind:"window",opening:[2.6,2.94,4.76,5.38],sag:.07},{kind:"window",opening:[3.92,4.26,4.68,5.28],sag:.07},{kind:"shutters",opening:[.65,1.4,3.42,5.5],sag:.16,leaves:2}],railings:[{u:[.55,1.5],y:[3.38,4.2],out:.24}],cornice:{u:[0,2.05],y:6.35,out:.12},trust:"The two small windows are measured in IMG_2679. The end part with a cornice and a tall shuttered window is seen only in IMG_2680, partly behind a tree: its sizes are estimated."}],th=[{corners:[52,51],top:7.5},{corners:[50,49],top:7.15},{corners:[48,47],top:7.15}],eh={from:[-140.26,100.18],to:[-149.04,105.48],length:4.2,top:7.5},oh={corners:[50,47],u:[.02,3.88],out:.72,deck:[3.18,3.34],rail:4.2,beam:5.5,posts:[.08,1.12,2.2,3.8],braces:[.35,3.45],braceFoot:2.45,roof:{u:[-.28,4.05],eave:[.98,5.68],ridge:6.75}},nh=[{id:"over the twin windows' door",corners:[51,50],path:[[.42,.5],[.5,2.4],[.8,3.7],[1.7,4.15],[2.9,3.62]],leaves:700,spread:.22,pink:.3},{id:"beside the balcony",corners:[51,50],path:[[4.1,.5],[4,1.9],[3.75,2.9],[3.9,3.9]],leaves:1100,spread:.32,pink:0},{id:"bougainvillea by the french window",corners:[47,46],path:[[.86,.5],[.72,1.9],[.3,2.5],[.42,3.6],[.7,4.6]],leaves:2600,spread:.36,pink:0},{id:"its flowering top",corners:[47,46],path:[[.55,4.3],[.4,5.1],[1,5.55]],leaves:900,spread:.32,pink:.75},{id:"climber in the corner",corners:[47,46],path:[[3.5,.5],[3.55,1.6],[3.6,2.7],[3.55,3.75]],leaves:7500,spread:.75,pink:.04},{id:"climber along the return",corners:[45,46],path:[[4.7,1],[4.3,2],[3.6,1.7],[2.7,1.9],[1.9,2.5]],leaves:4200,spread:.45,pink:.05}],dn={building:Z3,patio:K3,recess:J3,fronts:Q3,steps:th,side:eh,balcony:oh,vines:nh},sh=dn.fronts,ah=x1.find(e=>e.id===dn.building).ring,va=e=>ah[e];function J1([e,o]){const[t,n]=va(e),[s,a]=va(o),c=Math.hypot(s-t,a-n),i=(s-t)/c,f=(a-n)/c,d=e<o?1:-1;return{len:c,at:(u,m,h)=>[t+i*u+f*d*h,m,n+f*u-i*d*h]}}const U1=(e,o,t)=>{const[n,s]=va(o),[a,c]=va(t),i=(a-n)**2+(c-s)**2,f=((e[0]-n)*(a-n)+(e[1]-s)*(c-s))/i;return f>-.02&&f<1.02&&Math.hypot(e[0]-n-f*(a-n),e[1]-s-f*(c-s))<.06},ch=[...dn.fronts,...dn.steps].map(e=>e.corners),rh=[[44,45],[53,55]];function Ai(e,o){const t=n=>U1(e,n[0],n[1])&&U1(o,n[0],n[1]);return ch.some(t)?"traced":rh.some(t)||U1(e,54,52)&&!U1(o,54,52)&&Math.hypot(o[0]-e[0],o[1]-e[1])>3?"flat":void 0}const ih=dn.vines.map(e=>{const o=J1(e.corners),[t,,n]=o.at(0,0,0),[s,,a]=o.at(0,0,1);return{...e,path:e.path.map(([c,i])=>o.at(c,i,.06)),out:[s-t,a-n]}});function lh([e,o,,t],n,s=0){const c=(e+o)/2,i=(o-e)/2;return Array.from({length:15},(f,d)=>{const u=1-2*d/14;return[c+(i-s)*u,t-s-n*u*u]})}function hh(e){var z;const o=new lo;o.name="MP1-west-fronts";const t=new _t,n=new _t,s=new _t,a=new _t,c=new _t,i=new _t,f=new _t,d=new _t,u=new _t,m=(w,v,M,k,E,G,D,A)=>{const[T,,I]=v.at((M+k)/2,0,(E+G)/2),[R,,W]=v.at(0,0,0),[q,,_]=v.at(1,0,0);w.obox(T,I,q-R,_-W,k-M,Math.abs(G-E),D,A)},h=(w,v,M,k,E=[])=>{const G=[M,...E].flat(),D=W=>W.map(([q,_])=>new _e(q,_)),A=v.at(0,0,0),T=v.at(0,0,1),I=[T[0]-A[0],0,T[2]-A[2]],R=G.map(([W,q])=>w.vertex(v.at(W,q,k),I,W,q));for(const[W,q,_]of Js.triangulateShape(D(M),E.map(D))){const[L,C,N]=[W,q,_].map(V=>new s0(...v.at(G[V][0],G[V][1],k))),F=C.sub(L).cross(N.sub(L)).dot(new s0(...I))>0;w.tri(R[W],R[F?q:_],R[F?_:q])}},r=(w,v,M)=>{for(let k=1;k<v.length;k++)w.quad(v[k-1],v[k],M[k],M[k-1]),w.quad(M[k-1],M[k],v[k],v[k-1])},p=w=>{const[v,M,k]=w.opening;return[[v,k],[M,k],...lh(w.opening,w.sag)]},l=(w,v,M)=>{const[k,E,G,D]=v.opening,A=(k+E)/2,T=(E-k)/2,I=q=>D-v.sag*((q-A)/T)**2;if(h(a,w,p(v),-M+.005),v.kind==="window"){for(const q of[k,E-.045])m(s,w,q,q+.045,-M,-M+.05,G,I(q+.02));m(s,w,k,E,-M,-M+.05,G,G+.05),m(s,w,k,E,-M,-M+.05,D-v.sag-.02,D-.01),m(f,w,k-.03,E+.03,-M,.03,G-.045,G);return}const R=v.leaves??2,W=(E-k)/R;for(let q=0;q<R;q++){if(v.ajar&&q>0&&q<R-1||v.ajar&&R===2&&q===0)continue;const _=k+q*W+.008,L=_+W-.016,C=-M+.02,N=.04,F=Math.min(I(_),I(L));for(const Y of[_,L-.06])m(s,w,Y,Y+.06,C,C+N,G+.01,Math.min(I(Y),I(Y+.06)));const V=Array.from({length:7},(Y,h0)=>_+(L-_)*h0/6);h(s,w,[[_,F-.1],[L,F-.1],...V.slice().reverse().map(Y=>[Y,I(Y)])],C+N);const U=F-G,O=U>1.6?[.01,U*.42,U-.12]:[.01,U*.5,U-.12];for(const Y of O)m(s,w,_,L,C,C+N,G+Y,G+Y+.08);for(let Y=G+.12;Y<F-.1;Y+=.055)m(s,w,_+.05,L-.05,C+.004,C+N-.01,Y,Y+.037)}},b=(w,v,M,k)=>{const E=(G,D,A)=>Array.from({length:17},(T,I)=>{const R=2*I/16-1;return w.at((v[0]+v[1])/2+R*((v[1]-v[0])/2+A),M+G+k*(1-R*R),D)});for(const[G,D,A]of[[0,.07,.07],[.07,.13,.13],[.13,.17,.09]])r(n,E(G,A,A),E(D,A,A)),r(n,E(G,0,A),E(G,A,A)),r(n,E(D,0,A),E(D,A,A))},y=(w,v,M,k)=>{const E=(D,A,T)=>new s0(...w.at(D,T,A));m(n,w,v[0],v[1],0,k+.03,M[0]-.09,M[0]),m(f,w,v[0]-.01,v[1]+.01,0,k+.04,M[0],M[0]+.02);for(const D of[M[0]+.08,M[1]]){q0(c,E(v[0],k,D),E(v[1],k,D),.011);for(const A of v)q0(c,E(A,0,D),E(A,k,D),.011)}const G=Math.round((v[1]-v[0])/.1);for(let D=0;D<=G;D++){const A=v[0]+(v[1]-v[0])*D/G;q0(c,E(A,k,M[0]+.02),E(A,k,M[1]),.007)}},x=(w,v,M)=>{m(n,w,v-.055,v+.055,0,.03,M-.05,M+.42),m(u,w,v-.06,v+.06,.06,.18,M+.04,M+.28);for(const k of[-.065,.05])for(const E of[.055,.17])m(n,w,v+k,v+k+.015,E,E+.015,M+.02,M+.3);m(n,w,v-.08,v+.08,.03,.2,M+.28,M+.32),m(n,w,v-.045,v+.045,.07,.165,M+.32,M+.38),m(n,w,v-.075,v+.075,.03,.195,M,M+.035)};for(const w of sh){const v=J1(w.corners),M=w.from??0,k=(z=w.panels)==null?void 0:z[0],E=D=>k&&D.opening[3]<k.y[1]?k.out:0,G=w.openings.filter(D=>!E(D));if(t.seed=.4,h(t,v,[[M,-.02],[v.len,-.02],[v.len,w.top],[M,w.top]],0,G.map(p)),m(t,v,M,v.len,-.28,-.005,5.6,w.top-.001),k){const D=w.openings.filter(I=>E(I)>0),[A,T]=k.u;h(t,v,[[A,k.y[0]],[T,k.y[0]],[T,k.y[1]],[A,k.y[1]]],k.out,D.map(p)),r(t,[v.at(T,k.y[0],0),v.at(T,k.y[1],0),v.at(A,k.y[1],0),v.at(A,k.y[0],0)],[v.at(T,k.y[0],k.out),v.at(T,k.y[1],k.out),v.at(A,k.y[1],k.out),v.at(A,k.y[0],k.out)]);for(const I of k.bands)m(n,v,A,T+.05,0,k.out+.05,I,I+.05),m(n,v,A,T+.03,0,k.out+.025,I-.035,I)}for(const D of w.openings){const A=E(D),T=dn.recess,I=[...p(D),p(D)[0]],R=A?A-.012:T;r(t,I.map(([W,q])=>v.at(W,q,A)),I.map(([W,q])=>v.at(W,q,A-R))),l({len:v.len,at:(W,q,_)=>v.at(W,q,_+A)},D,R)}if(w.windowHood){const{u:[D,A],y:T,cornice:I,top:R}=w.windowHood,W=w.openings[0].opening;for(const[L,C]of[[D,W[0]-.03],[W[1]+.03,A]])m(n,v,L,C,0,.06,T[0],T[1]);m(n,v,D,A,0,.06,W[3]+.05,T[1]),m(n,v,D-.04,A+.04,0,.1,T[1],T[1]+.05),m(n,v,D-.03,A+.03,0,.05,T[1]+.05,I),m(n,v,D-.17,A+.17,0,.22,I,I+.05);const q=(L,C)=>v.at(L,I+.05,C),_=(L,C)=>v.at(L,R,C);r(n,[q(D-.13,0),q(D-.13,.18),q(A+.13,.18),q(A+.13,0)],[_(D,0),_(D,.05),_(A,.05),_(A,0)]),m(n,v,D-.02,A+.02,0,.08,R,R+.04)}if(w.awning){const{u:[D,A],y:T,drop:I,out:R}=w.awning,W=(k==null?void 0:k.out)??0;m(n,v,D,A,W,W+.12,T-.02,T+.08);const q=(L,C,N)=>v.at(L,N,C);r(d,[q(D,W+.04,T),q(A,W+.04,T)],[q(D,W+R,T-I*.5),q(A,W+R,T-I*.5)]);const _=Array.from({length:57},(L,C)=>D+(A-D)*C/56);r(d,_.map(L=>q(L,W+R,T-I*.5)),_.map((L,C)=>q(L,W+R,T-I*.82-.07*Math.abs(Math.sin(C*Math.PI/8)))))}if(w.column){const{u:D,y:[A,T]}=w.column,I=R=>new s0(...v.at(D,R,.02));q0(n,I(A),I(T-.1),.085,.075,14);for(const[R,W]of[[0,.1],[T-A-.16,.095],[T-A-.08,.115]])q0(n,I(A+R),I(A+R+.05),W,W,14)}w.sill&&m(f,v,w.sill.u[0],w.sill.u[1],-.1,.05,w.sill.y-.05,w.sill.y);for(const D of w.doorHoods??[]){b(v,D.u,D.y,D.rise);const A=w.openings[w.openings.length-1].opening;for(const[T,I]of[[D.u[0]+.06,A[0]-.04],[A[1]+.04,D.u[1]-.06]])m(n,v,T,I,0,.045,dn.patio,D.y+.02)}for(const D of w.railings??[])y(v,D.u,D.y,D.out);if(w.cornice){const{u:[D,A],y:T,out:I}=w.cornice;for(const[R,W]of[[0,.06],[.06,.12],[.34,.08],[.4,.15]])m(n,v,D,A,0,I+W-.06,T+R,T+R+.06)}for(const[D,A]of w.lanterns??[])x({len:v.len,at:(T,I,R)=>v.at(T,I,R+((k==null?void 0:k.out)??0))},D,A)}for(const w of dn.steps){const v=J1(w.corners);h(t,v,[[0,-.02],[v.len,-.02],[v.len,w.top],[0,w.top]],0);const M=w.corners[0]===50?[0,2.6]:w.corners[0]===48?[-1.9,v.len]:[0,1.2];m(t,v,M[0],M[1],-.26,-.002,5.6,w.top-.002)}{const{from:[w,v],to:[M,k],length:E,top:G}=dn.side,D=Math.hypot(M-w,k-v),A=(M-w)/D,T=(k-v)/D,I=-.13;t.obox(w+A*E/2+T*I,v+T*E/2-A*I,A,T,E,.255,5.6,G-.003)}{const w=dn.balcony,v=J1(w.corners),[M,k]=w.u,E=(F,V,U)=>new s0(...v.at(F,V,U)),G=-.68;m(n,v,M,k,G,w.out+.06,w.deck[0],w.deck[1]),m(n,v,M-.02,k+.02,.02,w.out+.1,w.deck[1]-.06,w.deck[1]-.005);for(const F of w.posts)m(s,v,F-.05,F+.05,w.out-.1,w.out,w.deck[1],w.beam),m(s,v,F-.18,F+.18,w.out-.095,w.out-.005,w.beam-.09,w.beam),m(s,v,F-.11,F+.11,w.out-.095,w.out-.005,w.beam-.17,w.beam-.09);m(s,v,M-.05,k+.05,w.out-.12,w.out+.02,w.beam,w.beam+.13),m(s,v,M,k,w.out-.09,w.out-.01,w.rail-.06,w.rail),m(s,v,M,k,w.out-.08,w.out-.02,w.deck[1]+.07,w.deck[1]+.12);for(let F=M+.13;F<k-.05;F+=.135)m(s,v,F-.02,F+.02,w.out-.07,w.out-.03,w.deck[1]+.1,w.rail-.04);for(const F of[M+.03,k-.03]){m(s,v,F-.03,F+.03,0,w.out-.05,w.rail-.06,w.rail),m(s,v,F-.05,F+.05,G,w.out,w.beam,w.beam+.13);for(let V=.1;V<w.out-.12;V+=.135)m(s,v,F-.02,F+.02,V,V+.04,w.deck[1],w.rail-.04)}for(const F of w.braces)q0(s,E(F,w.braceFoot,G+.03),E(F,w.deck[0]+.02,.1),.05,.05,6);const D=w.roof,[A,T]=D.u,[I,R]=D.eave,W=G-.02,q=Math.hypot(I-W,D.ridge-R),_=(F,V,U)=>v.at(F,U,V),L=.21,C=Math.round((T-A)/L),N=7;for(let F=0;F<C;F++){const V=A+(F+.5)*(T-A)/C;for(let U=0;U<N;U++){const O=U/N,Y=(U+1.12)/N,h0=(y0,m0)=>E(V,R+(D.ridge-R)*y0+m0,I+(W-I)*y0);i.seed=(F*7+U*13)%17/17,q0(i,h0(O,.05),h0(Math.min(1,Y),.02),.088,.07,10)}}i.quadUV(_(A,I,R),_(T,I,R),_(T,W,D.ridge),_(A,W,D.ridge),[0,0],[T-A,0],[T-A,q],[0,q]),i.quadUV(_(T,I,R),_(A,I,R),_(A,W,D.ridge),_(T,W,D.ridge),[0,0],[T-A,0],[T-A,q],[0,q]),r(n,[_(A,I-.04,R-.03),_(T,I-.04,R-.03)],[_(A,G,w.beam+.1),_(T,G,w.beam+.1)]),m(n,v,A,T,I-.08,I-.02,R-.09,R);for(const F of[A,T])r(n,[_(F,I-.02,R-.09),_(F,W,R-.09)],[_(F,I-.02,R),_(F,W,D.ridge)]);q0(i,E(A,D.ridge+.03,W+.04),E(T,D.ridge+.03,W+.04),.1,.1,10)}const g=At({key:"west-awning",translucency:!0,surface:`
PS pilotSurface(vec3 wp,vec2 uv,vec3 wn){
  PS s=newPS();
  s.albedo=vec3(.80,.76,.68)*(.95+.06*vnoise(wp*120.));
  s.trans=.2; s.rough=.9;
  return s;
}`});g.side=_o;const S=(w,v,M,k=!0)=>{if(!v.idx.length)return;const E=new $t(v.build(),M);E.name="MP1-west-"+w,E.castShadow=k,E.receiveShadow=!0,o.add(E)};return S("walls",t,e.stucco),S("mouldings",n,e.painted),S("shutters",s,e.timber),S("glass",a,e.glass,!1),S("iron",c,e.ironBlack),S("tiles",i,e.roof),S("sills",f,e.terracotta),S("awning",d,g),S("lanterns",u,e.lanternPane,!1),o}const wc=.026,Ti=46,Vn=Ti*wc/2;function fh(e,o){const t=document.createElement("canvas");t.width=1536,t.height=192;const n=t.getContext("2d");n.fillStyle="#151814",n.fillRect(0,0,1536,192),n.fillStyle="#fff4db",n.textAlign="center",n.font="156px serif";const s=new I1(t);s.colorSpace=Tc;const a=da(s,new Dt(.95,.94,.89),"W1-letters"),c=[],i=[],f=[];let d=13.21,u=0;for(const r of"CALLE DE MIGUEL"){if(r===" "){d-=.09;continue}n.fillText(r,(u+.5)*116,149,88),o("ironBlack",d-.04,d+.04,.97,.991,1.976,2.15);for(const[l,b]of[[0,1],[1,1],[0,0],[1,0]])c.push(...pe(jt(d+(.5-l)*.079,.968,2.063+(b-.5)*.167))),i.push((u+l)*116/1536,b);const p=u*4;f.push(p,p+2,p+1,p+2,p+3,p+1),d-=.085,u++}const m=new Vo;m.setAttribute("position",new be(c,3)),m.setAttribute("uv",new be(i,2)),m.setAttribute("aSeed",new be(new Array(c.length/3).fill(0),1)),m.setIndex(f),m.computeVertexNormals(),a.side=_o;const h=new $t(m,a);h.name="W1-sign",h.receiveShadow=!0,e.add(h)}function dh(e,o,t,n){const s=t("ironBlack"),a=t("ironGreen");function c(d,u,m,h){const r=h/2;o("lanternPane",d-r*.82,d+r*.82,u-r*.82,u+r*.82,m,m+h*1.32);for(const l of[-1,1])for(const b of[-1,1]){const y=jt(d+l*r*.78,u+b*r*.78,m),x=jt(d+l*r,u+b*r,m+h*1.35);q0(s,y,x,.01),q0(s,x,jt(d,u,m+h*1.87),.018)}o("ironBlack",d-r*.86,d+r*.86,u-r*.86,u+r*.86,m-.014,m+.014),o("ironBlack",d-r*1.15,d+r*1.15,u-r*1.15,u+r*1.15,m+h*1.31,m+h*1.36);const p=(l,b,y)=>pe(jt(d+(l===0||l===3?-b:b),u+(l<2?-b:b),m+h*y));for(let l=0;l<4;l++){const b=(l+1)%4;s.quad(p(b,r*1.15,1.36),p(l,r*1.15,1.36),p(l,.018,1.86),p(b,.018,1.86))}q0(s,jt(d,u,m+h*1.72),jt(d,u,m+h*2.07),.035,.012)}function i(d,u,m,h,r){const p=d-m/2,l=d+m/2;o("painted",p-.055,l+.055,u-.19,u+.08,h-.19,h),o("terracotta",p-.05,l+.05,u-.205,u+.12,h,h+.032),o("painted",p-.07,l+.07,u-.18,u+.08,r,r+.085),o("painted",p-.105,l+.105,u-.21,u+.04,r+.085,r+.14);const b=Math.round(m/.109);for(let y=0;y<=b;y++){const x=p+y*m/b;o("ironGreen",x-.009,x+.009,u-.169,u-.15,h+.03,r)}for(const y of[h+.08,h+.48,h+.56,r-.55,r-.47,r-.04]){o("ironGreen",p-.012,l+.012,u-.178,u-.153,y,y+.021);for(const x of[p,l])o("ironGreen",x-.011,x+.011,u-.16,u+.06,y,y+.021)}}n.forEach(({s:d,face:u,width:m,sill:h,head:r},p)=>{if(p)for(const b of[-1,1]){const y=d+b*m*.25;o("timberBench",y-m*.245,y+m*.245,u+.077,u+.122,h,r);for(const x of[-1,1]){const g=y+x*(m*.25-.032);o("timberDark",g-.029,g+.029,u+.047,u+.079,h,r)}for(let x=h+.09;x<r-.05;x+=.055)o("timberDark",y-m*.25+.061,y+m*.25-.061,u+.064,u+.08,x,x+.043)}if(!p){o("timberBench",d-.405,d+.405,u+.092,u+.122,h,r),o("timber",d-.322,d+.322,u+.07,u+.092,h+.092,r-.1),o("timberBench",d-.295,d+.295,u+.062,u+.07,h+.123,r-.128);for(const y of[-1,1]){const x=d+y*.37;o("timberDark",x-.036,x+.036,u+.035,u+.1,h,r)}for(let y=0;y<48;y++){const x=d-.48+y*.02;o("painted",x,x+.02,u-.064,u+.014,h-.15-.045*Math.sin(Math.PI*(y%12)/12),h)}o("terracotta",d-.5,d+.5,u-.052,u+.119,h-.044,h+.011);for(const y of[-1,1]){const x=d+y*(m/2+.055);o("painted",x-.055,x+.055,u-.047,u+.02,h-.14,r+.043)}const b=[[d-Vn,r]];for(let y=0;y<Ti;y++){const x=y*wc-Vn,g=d+((y+1)*wc-Vn),S=2.59+.122*Math.cos(5.1*x);b.push([d+x,S],[g,S]),o("painted",d+x,g,.804,1.32,S-.006,S+.065),o("coping",d+x,g,.846,.99,S-.043,S-.005)}b.push([d+Vn,r]),mc(t("stucco"),cs,.985,1.26,b);return}o("stucco",d-m/2,d+m/2,u,u+.047,h,h+.49),o("stucco",d-m/2,d+m/2,u,u+.047,r-.23,r),o("terracotta",d-m/2,d+m/2,u-.02,u+.06,h+.49,h+.515),o("stucco",d-m/2-.035,d+m/2+.035,u-.148,u+.005,0,h-.19),o("painted",d-m/2-.05,d+m/2+.05,u-.175,u-.14,0,.756),i(d,u,m,h,r),o("timberDark",d-.48,d+.48,u-.011,u+.025,4.18,5.54),i(d,u,.96,4.18,5.54);const l=d+.99;o("ironBlack",l-.05,l+.05,u-.045,u+.02,2.42,2.86),q0(s,jt(l,u,2.56),jt(l,u-.45,2.56),.017);for(let b=0;b<22;b++){const y=x=>jt(l,u-.22+.17*Math.cos(x),2.44+.12*Math.sin(x));q0(s,y(b*.237),y((b+1)*.237),.008)}for(const b of[.093,.303]){const y=x=>jt(l,u-b+.072*Math.cos(x)*(1-x/10),2.485+.067*Math.sin(x)*(1-x/10));for(let x=0;x<20;x++)q0(s,y(.3*x),y(.3*(x+1)),.006)}c(l,u-.44,2.565,.225)}),fh(e,o);for(const[d,u,m]of[[15.42,19.72,1.13],[19.72,25.65,.97]]){o("painted",d,u,m-.032,m,3.52,3.6),o("stucco",d,u,m-.12,1.93,6.23,6.36),o("coping",d,u,m-.19,m-.12,6.29,6.36);const h=Math.ceil((u-d)/.166);for(let r=0;r<h;r++){const p=d+(r+.5)*(u-d)/h;q0(t("roof"),jt(p,m-.2,6.39),jt(p,1.95,6.54),.083,.071,10)}}q0(t("painted"),jt(19.63,1.046,.59),jt(19.63,1.046,6.28),.044);for(const d of[.84,3.48,5.92])o("ironGreen",19.6,19.66,1.05,1.15,d,d+.029),q0(a,jt(19.63,1.046,d),jt(19.63,1.046,d+.029),.05,.05,10);for(let d=0;d<30;d++){const u=-1.93+d*.031,m=2.02+.14*Math.sin(d*Math.PI/30);o("stucco",8.84,9.16,u,u+.031,1.97,m),o("painted",8.8,9.2,u,u+.031,m-.01,m+.042)}o("painted",9.15,9.39,-1.66,-1.3,1.27,1.73),o("ironGreen",9.16,9.395,-1.665,-1.295,1.73,1.86),o("ironBlack",9.395,9.4,-1.625,-1.335,1.738,1.811),o("ironGreen",9.16,9.44,-1.68,-1.28,1.856,1.89),q0(a,jt(9.58,-1.88,1.05),jt(9.58,-1.88,3.58),.057,.034,10),q0(a,jt(9.58,-1.88,1.05),jt(9.58,-1.88,1.37),.14,.07,10),c(9.58,-1.88,3.57,.29);for(let d=0;d<=30;d++){const u=-.905+d*.0314;o("steel",10.046,10.152,u,u+.006,.577,.581)}for(let d=0;d<3;d++)for(let u=0;u<2;u++)o("ironBlack",10.11+d*.06,10.14+d*.06,-1.26+.11*u,-1.17+.11*u,.578,.581);function f(d,u,m,h,r,p){const l=(x,g)=>pe(jt(x,g,qs(x)+p)),b=[l(u,h),l(u,r),l(m,r),l(m,h)];t(d).quad(b[0],b[1],b[2],b[3]);const y=p<=.005?p+.001:p-.0049;for(let x=0;x<4;x++){const g=b[x],S=b[(x+1)%4];t(d).quad([g[0],g[1]-y,g[2]],[S[0],S[1]-y,S[2]],S,g)}}f("ironBlack",8.51,8.89,-.514,-.124,.003),f("pot",8.52,8.88,-.503,-.137,.005);for(let d=0;d<19;d++)f("terracotta",8.535+.018*d,8.539+.018*d,-.49,-.15,.006);f("ironBlack",8.69,8.71,-.33,-.31,.008);for(const[d,u,m,h]of[[13.35,.36,.41,.41],[28.24,.36,.308,.51],[28.6,.36,.308,.51],[29.14,.36,.19,.36]]){const r=u-h/2,p=u+h/2,l=d-m/2,b=d+m/2;if(f("ironBlack",l,b,r,p,.003),f(d<15?"coping":"ironGreen",l+.012,b-.012,r+.012,p-.012,.005),d>15){for(let y=r+.025;y<p-.018;y+=.016)f("ironBlack",l+.018,b-.018,y,y+.005,.0065);if(d<29)for(let y=l+.025;y<b-.018;y+=.022)f("ironBlack",y,y+.004,r+.018,p-.018,.0075);for(const y of[-.019,.019])f("ironBlack",d-.01,d+.01,u+y-.015,u+y+.015,.009)}else f("ironBlack",d-.013,d+.013,u-.011,u+.011,.007)}}const Ar=[{s:14.25,face:.99,width:.84,sill:1.42,head:2.46},{s:17.48,face:1.13,width:1.33,sill:1.13,head:2.86},{s:22.83,face:.97,width:1.18,sill:1.13,head:2.86}];function uh(e,o){const t=new lo;t.name="W1";const n=new Map;function s(p){return n.has(p)||n.set(p,new _t),n.get(p)}const a=(p,l,b)=>{const[y,x]=p===Ma?Dc(l):ce(p,l);return[y,b,x]},c=(p,l,b,y,x,g,S)=>{if(p==="coping"){io(s(p),[a(l,y,S),a(l,x,S),a(b,x,S),a(b,y,S)],S-g);return}const[z,w]=ce((l+b)/2,(y+x)/2);g>0&&s(p).quad(a(l,y,g),a(b,y,g),a(b,x,g),a(l,x,g)),s(p).obox(z,w,cs.ax,cs.az,b-l,x-y,g,S)};function i(p,l,b,y=!0){const x=new $t(l.build(),b);x.name=p,x.receiveShadow=!0,x.castShadow=y,t.add(x)}const f=new _t;for(let p=1;p<Bs.length;p++){const[l,b]=Bs[p-1],[y,x]=Bs[p],g=p===4?1.12:1.03;f.quad(a(l,-g,b),a(l,g,b),a(y,g,x),a(y,-g,x));for(const S of[-1,1]){if(S<0&&l===10.1)continue;const z=g*S,w=[a(l,z,0),a(y,z,0),a(y,z,x),a(l,z,b)];S<0&&w.reverse(),s("stucco").quad(w[0],w[1],w[2],w[3])}}const d=s("stucco");f.quad(a(10.1,-1.5,.57),a(10.1,-1.03,.57),a(11.5,-1.03,.57),a(11.5,-1.5,.57)),d.quad(a(11.5,-1.5,0),a(10.1,-1.5,0),a(10.1,-1.5,.57),a(11.5,-1.5,.57));function u(p,l,b,y){d.quad(a(p,l,0),a(p,b,0),a(p,b,y),a(p,l,y))}u(2,-1.03,1.03,.85),u(11.5,-1.12,-1.5,.57),u(11.5,1.03,1.12,.57),i("W1-paving",f,o,!1),c("stucco",6.4,10.09,1,1.1,0,.98),c("lawn",6.4,9.99,1.1,2.22,0,.938),c("painted",9.99,10.09,1.1,2.22,0,.98),c("stucco",6.4,9.12,-2.38,-1.01,0,1.05),c("stucco",9.12,10.1,-1.11,-1.01,0,1.055),c("stucco",10,10.1,-2.38,-1.11,0,1.055),c("lawn",9.12,10,-2.38,-1.11,0,1.018),c("coping",9.4,9.76,-2.06,-1.7,1.014,1.054),c("stucco",6.4,9.12,-2.38,-1.01,1.05,1.38),c("soil",6.46,9.04,-2.32,-1.09,1.38,1.391),c("stucco",8.84,9.16,-1.93,-1.01,1.38,1.98),c("stucco",9.12,9.16,-1.93,-1.11,1.017,1.38);for(const p of[-1,1]){const l=p<0?-1.08:.99,b=l+.09,y=s("painted"),x=qs(2)+.023,g=qs(6.4)+.023;y.quad(a(2,l,x),a(2,b,x),a(6.4,b,g),a(6.4,l,g));for(const[S,z,w]of[[2,6.4,b],[6.4,2,l]])y.quad(a(S,w,0),a(z,w,0),a(z,w,qs(z)+.023),a(S,w,qs(S)+.023));y.quad(a(2,l,0),a(2,b,0),a(2,b,x),a(2,l,x)),y.quad(a(6.4,b,0),a(6.4,l,0),a(6.4,l,g),a(6.4,b,g))}c("ironBlack",10.045,10.155,-.91,.045,.565,.578),c("terracotta",10.102,10.29,-1.28,-1.04,.53,.578),c("stucco",11.5,13.5,-2.11,-1.89,0,2.3),c("stucco",11.5,11.7,-3.12,-2.11,0,2.3);const m=(p,l,b,y)=>({left:ce(p,l),right:ce(p,b),base:0,top:y});ws(s("painted"),[m(11.5,-.99,-.91,.707),m(24.95,-.99,-.91,.707),m(25.78,-.878,-.758,.8)]),ws(s("soil"),[m(11.5,-1.9,-.94,.69),m(24.95,-1.9,-.94,.69),m(25.78,-1.9,-.82,.69),m(29.65,-1.9,-.82,.69)]),c("painted",11.49,11.6,-1.89,-.99,0,.707),c("coping",11.46,11.76,-3.15,-1.855,2.3,2.35),c("coping",11.76,13.5,-2.14,-1.855,2.3,2.35),c("coping",11.49,11.75,.96,3.31,2.49,2.535),c("coping",11.75,13.652,.96,1.29,2.49,2.535),c("coping",14.848,15.42,.96,1.29,2.49,2.535);function h(p,l,b,y){const{s:x,face:g,width:S,sill:z,head:w}=Ar[p],v=x-S/2,M=x+S/2,k=p===0?1.26:1.91;p===0?mc(s("stucco"),cs,g,k,[[l,0],[b,0],[b,y],[x+Vn,y],[x+Vn,w],[M,w],[M,z],[v,z],[v,w],[x-Vn,w],[x-Vn,y],[l,y]]):mc(s("stucco"),cs,g,k,[[l,0],[b,0],[b,y],[l,y]],[[[v,z],[M,z],[M,w],[v,w]]]),c("timberDark",v,M,g+.12,g+.18,z,w),p&&c("painted",l,b,g-.05,g,0,.81)}h(0,11.52,15.42,2.49),h(1,15.42,19.72,6.26),h(2,19.72,25.65,6.26),c("stucco",11.52,11.72,1.26,3.28,0,2.49);const r=new $t(new Eo(.48,1.05,Fn.soil,20),e.soilMound);r.name="W1-Musa-bed",r.position.set(Fn.x,Fn.soil/2,Fn.z),r.receiveShadow=!0,t.add(r),dh(t,c,s,Ar),t.userData.dispose=()=>{t.removeFromParent(),t.traverse(p=>{var l;p instanceof $t&&(p.geometry.dispose(),(p.name.startsWith("banana-")||p.name==="W1-sign")&&((l=p.material.map)==null||l.dispose(),p.material.dispose()))})};for(const[p,l]of n)i("W1-"+p,l,e[p]);return t}const Jn=.051;function ph(e){const o=new lo;o.name="Eva-steps",o.position.set(Ro.ox,0,Ro.oz),o.rotation.y=Math.atan2(-Ro.az,Ro.ax);const t=new _t,n=new _t,[s,a]=se.across;se.risers.forEach((f,d)=>{const u=se.risers[d+1]??se.end,m=.5*(d+1)/se.risers.length,h=m-Jn;t.box(f,0,s,u,h,a),n.box(f,h,s,f+Jn,m,a),n.quad([f+Jn,h,s],[f+Jn,m,s],[u,m,s],[u,h,s]),n.quad([u,h,a],[u,m,a],[f+Jn,m,a],[f+Jn,h,a]),n.quad([u,h,s],[u,m,s],[u,m,a],[u,h,a])});function c(f,d,u){const m=(l,b)=>t.vertex([l,b,f],[0,0,u],l,b),h=m(0,0),r=m(d,0),p=m(d,.5*d/se.end);t.tri(h,u>0?r:p,u>0?p:r)}c(-.64,se.end,-1),c(s,se.risers[0],1);for(const[f,d]of[[-1.05,-.64],[a,1.05]])t.quad([se.end,0,f],[se.end,0,d],[se.end,.5,d],[se.end,.5,f]);const i=At({key:"eva-stone",surface:`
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
}`});for(const f of[new $t(t.build(),e.painted),new $t(n.build(),i)])f.name=f.material===i?"Eva-stone":"Eva-risers",f.castShadow=f.receiveShadow=!0,o.add(f);return o}const ga=sc.regions.filter(e=>e.kind==="lawn").map(e=>e.ring),mh="elena-south-lawn-west-wall",Qn=(e,o)=>Jt(e,[o[0]-e[0],o[1]-e[1]]),Q1=(e,o)=>Math.hypot(o[0]-e[0],o[1]-e[1]);function Gn(e){return(o,t,n,s,a,c,i)=>{const[f,d]=r0(e,(t+n)/2,(s+a)/2);o.obox(f,d,e.ax,e.az,Math.abs(n-t),Math.abs(a-s),c,i)}}function Ka(e,o,t,n){for(let s=1;s<o.length;s++){const a=o[s-1],c=o[s];Gn(Qn(a,c))(e,-.012,Q1(a,c)+.012,-t/2,t/2,0,n)}}function Ja(e,o,t,n,s=!1,a=!1,c){const i=t/2,f=Math.min(.02,i*.68),d=o.map(([r,p])=>new _e(r,p)),u=[],m=(r,p,l=0)=>{const b=[];c!==void 0&&(l=Math.max(l,c-n));const y=(x,g,S,z)=>b.push(e.vertex([r.x-p.y*x,g>0?g+l:0,r.y+p.x*x],[-p.y*S,z,p.x*S],x,g));y(-i,0,-1,0);for(const x of[-1,1])for(let g=0;g<=5;g++){const S=(x<0?g:5-g)*Math.PI/10;y(x*(i-f+f*Math.cos(S)),n-f+f*Math.sin(S),x*Math.cos(S),Math.sin(S))}y(i,0,1,0),u.push(b)},h=d.length;d.forEach((r,p)=>{const l=r.clone().sub(d[(p+h-1)%h]).normalize(),b=d[(p+1)%h].clone().sub(r).normalize();if(!s&&(p===0||p===h-1)){if(m(r,p===0?b:l,a&&p===0?Qt:0),a&&p===0){const z=kt(Ot,r.x,r.y)[0],w=b.x*Ot.ax+b.y*Ot.az;m(r.clone().addScaledVector(b,(co-z)/w),b,Qt)}return}const y=Math.atan2(l.cross(b),l.dot(b));if(Math.abs(y)<.001){m(r,b);return}const x=i+.006,g=r.clone().addScaledVector(l,-x*Math.tan(Math.abs(y)/2)),S=g.clone().addScaledVector(new _e(-l.y,l.x),Math.sign(y)*x);for(let z=0;z<=10;z++){const w=y*z/10,v=g.clone().rotateAround(S,w),M=a&&p===1?Qt*kt(Ot,v.x,v.y)[0]/co:0;m(v,new _e(Math.cos(l.angle()+w),Math.sin(l.angle()+w)),M)}}),s&&u.push(u[0]);for(let r=1;r<u.length;r++){const p=u[r-1],l=u[r];for(let b=1;b<p.length;b++)e.tri(p[b-1],p[b],l[b]),e.tri(p[b-1],l[b],l[b-1])}if(!s)for(const r of[u[0].slice().reverse(),u[u.length-1]]){const p=r.map(y=>e.pos.slice(y*3,y*3+3)),l=new s0().subVectors(new s0(...p[1]),new s0(...p[0])).cross(new s0().subVectors(new s0(...p[p.length-1]),new s0(...p[0]))).normalize(),b=p.map(y=>e.vertex(y,[l.x,l.y,l.z],0,y[1]));for(let y=2;y<b.length;y++)e.tri(b[0],b[y-1],b[y])}}function vh(e){const{s:o,o:t}=Bn.lamp,n=(a,c)=>r0(Fe,o+a,t+c),s=(a,c,i=16,f=[0,0])=>{const d=c.map(([m,h])=>Array.from({length:i},(r,p)=>{const l=.081+(m-2.802)*.045/.333,b=(p+.5)*2*Math.PI/i,y=i===4?Math.SQRT2:1,[x,g]=n(h*y*Math.cos(b)+f[0]*l,h*y*Math.sin(b)+f[1]*l);return[x,m,g]})),u=(m,h)=>a.horizontal(d[m].map(([r,,p])=>[r,p]),c[m][0],h);u(0,!1);for(let m=1;m<d.length;m++)for(let h=0;h<i;h++){const r=(h+1)%i;a.quad(d[m-1][h],d[m][h],d[m][r],d[m-1][r])}u(d.length-1,!0)};s(e.ironG,[[.09,.081],[.149,.081],[.158,.074],[.165,.069],[.234,.064],[.25,.072],[.267,.072],[.282,.054],[.421,.047],[.435,.053],[.457,.053],[.473,.037],[2.58,.033],[2.59,.039],[2.61,.039],[2.618,.032],[2.67,.034],[2.69,.055],[2.715,.058],[2.727,.047],[2.741,.05],[2.768,.086]]),s(e.ironB,[[2.765,.072],[2.777,.098],[2.796,.098],[2.803,.089]],4),s(e.glass,[[2.802,.081],[3.135,.126]],4);for(const a of[-1,1])for(const c of[-1,1])s(e.ironB,[[2.797,.008],[3.14,.009]],4,[a,c]);s(e.ironB,[[3.134,.144],[3.147,.15],[3.159,.15],[3.17,.136],[3.183,.117],[3.26,.035],[3.272,.027]],4),s(e.ironB,[[3.269,.025],[3.286,.025],[3.293,.013],[3.305,.021],[3.323,.016],[3.345,.003]],12)}function gh(e,o,t,n,s){const a=new _t;for(const w0 of ga)a.horizontal(w0,.098);const c=new $t(a.build(),o.lawn);c.name="elena-junction-lawns",c.receiveShadow=!0,t.add(c);const i=new _t;for(const w0 of sc.borders){const st=w0.id==="cervantes-elena-lawn-1-curb",lt=st?[ga[0][3],...w0.points]:w0.points;Ja(i,lt,.106,.145,!1,st)}const f=sc.regions.find(w0=>w0.id==="cervantes-lawn-door-path");e.terra.horizontal(f.ring,.006);for(const w0 of ms.planters)Ja(i,w0.ring,w0.wall,w0.height,!0);const d=Jt(We.origin,We.along),u=We.steps[0],[m,h]=kt(Ot,...r0(d,u.width/2+.07,u.back)),r=.235,p=(We.bed.height-r)*co/Qt;Ja(i,[[5.02,.85],[p,.85],[m,.85],[m,h]].map(([w0,st])=>r0(Ot,w0,st)),.14,r,!1,!0,We.bed.height);const b=new $t(i.build(),o.lawnLime);b.name="elena-lawn-lime",b.receiveShadow=b.castShadow=!0,t.add(b);const y=(w0,st,lt,E0,x0)=>{const ht=Gn(w0),Y0=st-lt/2,W0=st+lt/2,Q0=Math.sign(x0);for(let L0=0;L0<10;L0++){const H=Y0+lt*L0/10;ht(e.timberDark,H,H+lt/10-.004,x0,x0+Q0*.033,.07,E0)}for(const L0 of[Y0-.09,W0])ht(e.painted,L0,L0+.09,x0,x0+Q0*.085,0,E0+.12);ht(e.painted,Y0-.1,W0+.1,x0,x0+Q0*.12,E0,E0+.12),ht(e.terra,Y0-.04,W0+.04,x0,x0+Q0*.2,0,.1),ht(e.ironB,W0-.17,W0-.08,x0+Q0*.03,x0+Q0*.094,1,1.046)};for(const w0 of ea.walls.filter(st=>st.id.startsWith("elena-south-")))for(let st=1;st<w0.points.length;st++){const lt=w0.points[st-1],E0=w0.points[st],x0=Qn(lt,E0),ht=Q1(lt,E0),Y0=w0.thickness/2,W0=Gn(x0),Q0=w0.id==="elena-south-mouth-patio-wall"&&st===1,L0=Q0?.765:0,H=Q0?.142:0;if(Q0&&W0(e.painted,0,ht,-Y0,Y0,0,H),W0(e.painted,L0,ht,-Y0,Y0,H,w0.height),W0(e.painted,L0-.025,ht+.025,-Y0-.03,Y0+.03,w0.height,w0.height+.065),Q0){const X=Y0+.03;e.painted.horizontal([r0(x0,L0-.025,-X),r0(x0,ht+.025,-X),r0(x0,ht+.025,X),r0(x0,L0-.025,X)],w0.height,!1)}for(const X of w0.doors){const[K]=kt(x0,X.at[0],X.at[1]);K>0&&K<ht&&y(x0,K,X.width,X.height,-Y0)}for(const X of Bn.climbers.filter(K=>K.wall===w0.id&&K.segment===st-1)){const K=X.side==="west"?1:-1;s.push({p:r0(x0,X.from,K*Y0),q:r0(x0,X.to,K*Y0),n:[K*x0.cx,K*x0.cz],top:X.height+.24,base:X.height*.46})}if(w0.id===mh&&st===1){const X=Bn.sign;[...X.plaques].reverse().forEach((K,e0)=>{const[p0,Z]=r0(x0,X.from+X.plaqueWidth/2+e0*(X.plaqueWidth+X.gap),-Y0);n.push({x:p0,z:Z,y:X.y,nx:-x0.cx,nz:-x0.cz,text:K,w:X.plaqueWidth,h:X.plaqueHeight,darkTiles:!0})})}}for(const w0 of Bn.facade){const st=Gn(Qn(w0.face[0],w0.face[1]));for(const lt of w0.boxes)st(e.painted,lt.along[0],lt.along[1],-lt.out[1],-lt.out[0],lt.y[0],lt.y[1])}const x=ms.planters.find(w0=>w0.id==="elena-south-east-bed-mouth");e.coir.horizontal(x.ring,.108),vh(e);const{wall:g,pergola:S,steps:z}=un,[w,v]=g.points,M=Qn(w,v);Ka(e.painted,g.points,g.thickness,g.height),Ka(e.painted,g.points,g.thickness+.05,.14),y(M,g.door.along,g.door.width,g.door.height,g.thickness/2);const[k,E]=S.points,G=Qn(k,E),D=Q1(k,E),A=Gn(G),T=S.depth/2,I=S.width/2;for(const w0 of[0,D])A(e.ironG,w0-I/2,w0+I/2,-.05,.05,0,S.height),A(e.ironG,w0-I,w0+I,-.08,.08,0,.18),A(e.painted,w0-I,w0+I,-T,T,S.height-.1,S.height+.04);const R=new Ln;R.moveTo(-.1,0),R.quadraticCurveTo(D/2,.36,D+.1,0),R.lineTo(D+.1,.13),R.quadraticCurveTo(D/2,.49,-.1,.13),R.closePath();const W=new ts(R,{depth:.094,bevelEnabled:!1,curveSegments:24});W.rotateY(-Math.atan2(G.az,G.ax));for(const w0 of[-T,0,T-.094]){const st=new $t(W,o.painted),[lt,E0]=r0(G,0,w0);st.position.set(lt,S.height,E0),st.castShadow=st.receiveShadow=!0,t.add(st)}for(let w0=0;w0<=12;w0++){const st=w0/12,lt=S.height+.105+.18*(1-(2*st-1)**2);A(e.timberDark,st*D-.022,st*D+.022,-T-.06,T+.06,lt,lt+.05)}const q=Ds.planter,_=xc;Ka(e.painted,[..._,_[0]],q.wall,q.height),e.coir.horizontal(_,q.height-.025);const L=Gn(D1);L(e.painted,0,z.risers[0],-.41,.41,-.04,.005),z.risers.forEach((w0,st)=>{const lt=z.risers[st+1]??z.end,E0=Mn*(st+1)/z.count;L(e.painted,w0,lt,-.41,.41,0,E0),L(e.terra,w0+.065,lt,-.39,.39,E0,E0+.004)});const C=Gn(Ro),N=vn.gatewayAlong,F=vn.opening/2,V=.51+vn.height;for(const w0 of[-1,1]){C(e.painted,N-.15,N+.15,w0*F,w0*(F+vn.pierWidth),0,V);for(let st=0;st<=9;st++){const lt=N-.95+st*.09;C(e.ironG,lt-.01,lt+.01,w0*.816,w0*.842,.54,V-.08)}for(const st of[.54,.73,1.52,V-.3,V-.1])C(e.ironG,N-.97,N-.12,w0*.807,w0*.85,st,st+.03)}C(e.painted,N-.15,N+.15,-F-vn.pierWidth,F+vn.pierWidth,V,V+vn.headHeight),C(e.painted,N-.2,N+.2,-F-.33,F+.33,V+vn.headHeight,V+vn.headHeight+.07);const U=Ds.gateway,[O,Y]=U.points,h0=Qn(O,Y),y0=Gn(h0),m0=Qn(Ds.lane.from,Ds.lane.to),G0=-kt(m0,...O)[1]/(h0.ax*m0.cx+h0.az*m0.cz),[B0,N0]=U.opening.map(w0=>G0+w0),ct=U.pier;y0(e.painted,0,B0,-.125,.125,0,U.height),y0(e.painted,N0,Q1(O,Y),-.125,.125,0,U.height);for(const w0 of[B0-ct.width,N0])y0(e.painted,w0,w0+ct.width,-.37/2,ct.depth/2,0,ct.height);y0(e.painted,B0,N0,-.125,.125,U.height,ct.height),y0(e.painted,B0-.46,N0+.46,-.23,.23,ct.height,ct.height+.1);for(let w0=0;w0<14;w0++)y0(e.ironB,N0-.042,N0,.11+w0*.106,.126+w0*.106,.05,1.95);for(const w0 of[.05,.88,1.92])y0(e.ironB,N0-.046,N0,.11,1.51,w0,w0+.04)}const xc=[...Ds.planter.ring,...un.cap.ring.slice(1,-1).reverse()];function wh(e){const o=Lt+.3,t=Lt+A1+.12,n=gs/2+.04;for(const{side:s,bays:a}of Zs){const c=(i,f,d,u,m,h,r)=>{const[p,l]=r0(Mt,(f+d)/2,s*(u+m)/2);i.obox(p,l,Mt.ax,Mt.az,d-f,m-u,h,r),h>0&&i.horizontal(xe(Mt,f,d,s*u,s*m),h,!1)};for(const i of a)c(e.stucco,i-n-.005,i+n+.005,o-.005,t+.005,kn-.005,5.8),c(e.stucco,i-n-.005,i+n+.005,t-.06,t+.005,0,kn);c(e.stucco,.003,1.02,o-.005,Lt+1.005,kn-.005,5.76),c(e.painted,-.32,.035,Lt-.115,o+.018,0,.74),c(e.painted,-.33,.048,Lt-.126,o+.028,.74,.776)}}class Ao{constructor(o,t,n=!0){it(this,"mats",[]);it(this,"cols",[]);this.geo=o,this.mat=t,this.cast=n}add(o,t){this.mats.push(o.clone()),this.cols.push(t.clone())}build(o){if(!this.mats.length)return null;const t=new Ac(this.geo,this.mat,this.mats.length);for(let n=0;n<this.mats.length;n++)t.setMatrixAt(n,this.mats[n]),t.setColorAt(n,this.cols[n]);return t.instanceMatrix.needsUpdate=!0,t.instanceColor&&(t.instanceColor.needsUpdate=!0),t.castShadow=this.cast,t.receiveShadow=!0,t.name=o,t.computeBoundingSphere(),t}}function H1(e=.42){const o=[[0,0],[e*.45,.25],[e*.5,.5],[e*.32,.78],[0,1],[-e*.32,.78],[-e*.5,.5],[-e*.45,.25]],t=[],n=[],s=[];for(const[i,f]of o)t.push(i,f,-Math.abs(i)*.35),n.push(i/e+.5,f),s.push(0,0,1);const a=[];for(let i=1;i<o.length-1;i++)a.push(0,i,i+1);const c=new Vo;return c.setAttribute("position",new be(t,3)),c.setAttribute("normal",new be(s,3)),c.setAttribute("uv",new be(n,2)),c.setIndex(a),c.computeVertexNormals(),c}function Qa(e=.16,o=.5){const t=[[0,0],[e*.5,.12],[e*.48,.45],[e*.28,.78],[0,1],[-e*.28,.78],[-e*.48,.45],[-e*.5,.12]],n=[],s=[];for(const[i,f]of t)n.push(i,f,-Math.abs(i)*o-f*f*.12),s.push(i/e+.5,f);const a=[];for(let i=1;i<t.length-1;i++)a.push(0,i,i+1);const c=new Vo;return c.setAttribute("position",new be(n,3)),c.setAttribute("uv",new be(s,2)),c.setIndex(a),c.computeVertexNormals(),c}function tc(e=3){const o=[],t=[],n=[];for(let a=0;a<e;a++){const c=a/e*Math.PI*2,i=o.length/3,f=[[0,0,0]];for(let d=0;d<=6;d++){const u=(d/6-.5)*1.6,m=1-Math.abs(u)*.3,h=c+u*.55;f.push([Math.cos(h)*m,Math.sin(h)*m,.25+Math.abs(u)*.1])}for(const d of f)o.push(d[0],d[2],d[1]),t.push(.5+d[0]*.5,.5+d[1]*.5);for(let d=1;d<f.length-1;d++)n.push(i,i+d,i+d+1)}const s=new Vo;return s.setAttribute("position",new be(o,3)),s.setAttribute("uv",new be(t,2)),s.setIndex(n),s.computeVertexNormals(),s}function xh(e=22,o=.75){const t=[],n=[],s=[],c=t.length/3;t.push(-.012,0,0,.012,0,0,.008,.55,0,-.008,.55,0),n.push(.45,0,.55,0,.55,.3,.45,.3),s.push(c,c+1,c+2,c,c+2,c+3);for(let f=0;f<e;f++){const d=(f/(e-1)-.5)*Math.PI*1.25,u=Math.sin(d),m=Math.cos(d),h=o*(.94+.06*Math.cos(8.4*f)),r=t.length/3,p=b=>-b*b*(.14+.04*Math.sin(4*f))*(.6+Math.abs(d)),l=4;for(let b=0;b<=l;b++){const y=b/l,x=y*h,g=[.003,.021,.018,.014,.004][b],S=u*x,z=.55+m*x,w=p(y)+Math.abs(u)*.05*y;t.push(S-m*g,z+u*g,w,S,z,w+g*.52,S+m*g,z-u*g,w-g*.15),n.push(0,y,.5,y,1,y)}for(let b=0;b<l;b++)for(let y=0;y<2;y++){const x=r+b*3+y;s.push(x,x+1,x+4,x,x+4,x+3)}}const i=new Vo;return i.setAttribute("position",new be(t,3)),i.setAttribute("uv",new be(n,2)),i.setIndex(s),i.computeVertexNormals(),i}function bh(e=2.6,o=34){const t=[],n=[],s=[],a=d=>new s0(0,e*(.42*Math.sin(d*Math.PI*.62)-.3*d*d),-d*e),c=d=>a(Math.min(1,d+.01)).sub(a(Math.max(0,d-.01))).normalize();{const u=t.length/3;for(let m=0;m<=14;m++){const h=m/14,r=a(h),p=.035*(1-h*.8);t.push(r.x-p,r.y+.01,r.z,r.x+p,r.y+.01,r.z),n.push(.45,h,.55,h)}for(let m=0;m<14;m++){const h=u+m*2;s.push(h,h+1,h+3,h,h+3,h+2)}}const i=new s0(0,1,0);for(let d=0;d<o;d++){const u=.1+d/o*.88,m=a(u),h=c(u);for(const r of[-1,1]){const p=(.7*Math.sin(Math.min(1,u*1.05+.08)*Math.PI)+.14)*(.9+.2*((d*7+(r>0?3:0))%5)/5),l=new s0(r*.78,.3-u*.35,0).addScaledVector(h,.5).normalize(),b=t.length/3,y=3;for(let x=0;x<=y;x++){const g=x/y,S=m.clone().addScaledVector(l,p*g).addScaledVector(i,-.22*p*g*g),z=.042*(1-g*.75);t.push(S.x-h.x*z,S.y-h.y*z,S.z-h.z*z,S.x+h.x*z,S.y+h.y*z+.004,S.z+h.z*z),n.push(0,g,1,g)}for(let x=0;x<y;x++){const g=b+x*2;s.push(g,g+1,g+3,g,g+3,g+2)}}}const f=new Vo;return f.setAttribute("position",new be(t,3)),f.setAttribute("uv",new be(n,2)),f.setIndex(s),f.computeVertexNormals(),f}function yh(){const e=[],o=[],t=[],n=c=>new s0(.03*Math.sin(c*5),.1*c-.3*c*c,-.5*c),s=new s0(0,1,0);for(let c=0;c<6;c++){const i=c===5?.12:c%2?1:-1,f=n(.12+c*.176),d=new s0(i*.85,.12,c===5?-1:-.55).normalize(),u=.3-.012*c,m=new s0().crossVectors(d,s).normalize();for(let h=0;h<6;h++){const r=(h+1)/6,p=f.clone().addScaledVector(d,u*r).addScaledVector(s,-.17*r*r),l=.098*(1-.45*Math.abs(r-.45));for(const b of[-1,1]){const y=m.clone().multiplyScalar(b).addScaledVector(d,.35).addScaledVector(s,-.22).normalize(),x=d.clone().multiplyScalar(l*.24),g=e.length/3,S=p.clone().addScaledVector(y,l*.5),z=p.clone().addScaledVector(y,l);for(const w of[p,S.clone().add(x),z,S.clone().sub(x)])e.push(w.x,w.y,w.z);o.push(.5,0,1,.5,.5,1,0,.5),t.push(g,g+1,g+2,g,g+2,g+3)}}}const a=new Vo;return a.setAttribute("position",new be(e,3)),a.setAttribute("uv",new be(o,2)),a.setIndex(t),a.computeVertexNormals(),a}const ns=new Xe,Cs=new Un,Ls=new m2,y1=new s0,ss=new s0;function Ct(e,o,t,n,s,a,c,i,f){Ls.set(s,a,c,"YXZ"),Cs.setFromEuler(Ls),y1.set(o,t,n),ss.set(i,i,i),ns.compose(y1,Cs,ss),e.add(ns,f)}function Ht(e,o=0){return o===1?new Dt(P(e,.04,.075),P(e,.12,.2),P(e,.03,.055)):o===2?new Dt(P(e,.09,.15),P(e,.18,.27),P(e,.045,.08)):new Dt(P(e,.05,.11),P(e,.15,.27),P(e,.03,.065))}function rn(e){return new Dt(P(e,.55,.78),P(e,.015,.05),P(e,.2,.36))}function Mh(e,o,t,n,s=[]){const a=new lo;a.name="foliage";const c=gt(20261212),i=new Ao(H1(),e.leaves),f=new Ao(H1(.55),e.leaves),d=new Ao(H1(.7),e.leaves),u=new Ao(tc(3),e.bracts),m=new Ao(tc(5),e.bracts,!1),h=new Ao(xh(),e.fronds),r=new Ao(bh(),e.fronds),p=new Ao(Qa(.16),e.fronds),l=new Ao(yh(),e.leaves),b=new Ao(Qa(.05,.2),e.leaves,!1),y=[],x=[],g=new Ao(tc(3),e.bracts,!1),S=new Ao(H1(.5),e.bark,!1),z=new Ao(Qa(.035,.15),e.leaves,!0),w=gt(4242),v=new _t,M=[],k=[],E=[],G=[],D=[],A=[],T=Math.max(.3,t),I=(j,B,J,Q,$,a0,t0,c0,P0=M)=>{const f0=Math.hypot(Q-j,$-B,a0-J),D0=new Eo(c0,t0,f0,7,1,!0);D0.translate(0,f0/2,0);const K0=new s0(Q-j,$-B,a0-J).normalize();D0.applyQuaternion(new Un().setFromUnitVectors(new s0(0,1,0),K0)),D0.translate(j,B,J),P0.push(D0)},R=(j,B)=>.055*Math.sin(18*j.x+13*j.y+22*j.z+B),W=(j,B,J,Q,$)=>{const a0=new Ho(Q,Q>.3?2:1),t0=a0.getAttribute("position");for(let c0=0;c0<t0.count;c0++){const P0=new s0().fromBufferAttribute(t0,c0),f0=1+R(P0,j);t0.setXYZ(c0,P0.x*f0,P0.y*f0*$,P0.z*f0)}a0.translate(j,B,J),y.push(a0)},q=(j,B,J,Q,$,a0,t0=i,c0=.09,P0,f0=c)=>{W(j,B,J,Q*.94,.85);const D0=Math.round($*T);for(let K0=0;K0<D0;K0++){const F0=f0()*2-1,S0=f0()*Math.PI*2,u0=Q*(.79+.14*Math.cbrt(f0())),A0=Math.sqrt(1-F0*F0)*Math.cos(S0),R0=Math.sqrt(1-F0*F0)*Math.sin(S0),I0=j+A0*u0,T0=B+F0*u0*.85,_0=J+R0*u0;if(!(T0<.02))if(P0&&f0()<P0.frac)Ct(P0.sc,I0,T0,_0,f0()*6,f0()*6,f0()*6,P0.size*P(f0,.7,1.3),P0.col());else{const O0=Math.atan2(A0,R0);Ct(t0,I0,T0,_0,Math.acos(Math.max(-1,Math.min(1,F0)))+P(f0,-.5,.5),O0+P(f0,-.6,.6),P(f0,-.6,.6),c0*P(f0,.75,1.25),Ht(f0,a0))}}};for(const j of s){const B=j.hall?Jo([i.mats,i.cols,y]):void 0;q(j.x,j.y,j.z,j.r,Math.round(j.n*1.6),1,i,.092,j.flower==="red"?{col:()=>new Dt(.72,P(c,.01,.05),.03),frac:.14,sc:m,size:.032}:void 0),B==null||B()}const _=gt(2520),L=(j,B,J,Q,$,a0,t0,c0)=>{const P0=bt+(Q+J)/2,[f0,D0]=r0(Mt,j,B),K0=bt+J+.04;I(f0,bt+(j===8.25?.43:.28),D0,f0,K0,D0,.029,.019);for(const I0 of[-1,1]){const[T0,_0]=r0(Mt,j+$*I0*.45,B+a0*I0*.4);I(f0,K0,D0,T0,P0,_0,.017,.007)}const F0=new Ho(1,4),S0=F0.getAttribute("position"),u0=I0=>Math.sign(I0)*Math.pow(Math.abs(I0),j===8.25?.72:.51);for(let I0=0;I0<S0.count;I0++){const T0=S0.getX(I0),_0=S0.getY(I0),O0=S0.getZ(I0),mt=Math.sin(T0*7+_0*6+O0*5+j*B),tt=j===8.25?1+.095*mt+.075*Math.cos(10*O0-5*T0+B)+.08*_0:1+.047*mt,[ft,U0]=r0(Mt,j+u0(T0)*$*tt,B+t0*_0+u0(O0)*a0*tt*(.94+.1*_0));S0.setXYZ(I0,ft,P0+(u0(_0)*tt+t0*O0*2)*(Q-J)/2,U0)}F0.computeVertexNormals(),y.push(F0);const A0=new s0,R0=new s0;for(let I0=0;I0<c0*T;I0++){const T0=Math.floor(_()*S0.count/3)*3;A0.fromBufferAttribute(S0,T0).lerp(R0.fromBufferAttribute(S0,T0+1),_()),A0.lerp(R0.fromBufferAttribute(S0,T0+2),_()**2);const _0=Math.atan2(A0.x-f0,A0.z-D0)+P(_,-.85,.85),O0=Math.PI/2-(A0.y-P0)*1.8+P(_,-.7,.7),mt=ee.smoothstep((A0.y-P0)/(Q-J),.11,.46),tt=Ht(_,1).multiplyScalar(P(_,.55,1.22)+(A0.y-P0)*.45);j===8.25&&tt.multiplyScalar(.57+.23*mt),tt.multiply(new Dt(.71+1.85*mt,.77+1.21*mt,.78+.24*mt)),Ct(i,A0.x,A0.y,A0.z,O0,_0,_()*6.28,P(_,.055,I0%9===0?.19:.12),tt)}};L(8.25,-1,.49,1.36,.41,.42,-.065,1450),L(8.25,1,.47,1.16,.42,.47,.087,1450),L(9.55,-.91,.34,1.22,.72,.31,-.02,1300),L(10.08,.92,.35,1.37,.73,.37,.02,1550),L(11.15,-.93,.35,1.36,.73,.3,.015,1300),L(11.55,.94,.35,1.48,.68,.36,-.03,1500);const C=gt(2202),[N,F]=r0(Mt,9.66,-.94),V=bt+1.99,[U,O]=r0(Mt,9.636,-.93);I(U,bt+.28,O,N,V,F,.055,.034);const Y=new Ur(1,1,1,9),h0=Y.getAttribute("position");for(let j=0;j<h0.count;j++){const B=Math.floor(j/2)/9;h0.setXYZ(j,h0.getX(j)*.043*(1-B**3),.26*B-1.06*B*B,.45*(1-(1-B)**2))}Y.computeVertexNormals();const y0=new Ao(Y,e.fronds),m0=gt(2519);for(let j=0;j<86;j++){const B=j%5===0,J=B?P(m0,-1.65,-1.16):P(m0,-.41,.18),Q=j*2.4,$=P(m0,-.42,.42),a0=B?P(m0,.39,.69):P(m0,.7,1.14),c0=-(Mt.cx*Math.sin(Q)+Mt.cz*Math.cos(Q))*(.45*Math.cos(J)-.8*Math.sin(J)),P0=(Ie.hw-.97)/Math.max(.01,c0);Ct(y0,N,V,F,J,Q,$,Math.min(a0,P0),Ht(m0,2).multiplyScalar(P(m0,.32,1.02)))}for(let j=0;j<290;j++)C();for(const j of[-1,1]){const[B,J]=r0(Mt,j<0?11.15:11.55,j*.94),Q=bt+2.44;I(B,bt+.25,J,B,Q,J,.046,.025);for(let $=0;$<8;$++){const a0=$===0,t0=P(C,10,12.8),c0=j*P(C,.23,1),P0=P(C,3.24,3.61),[f0,D0]=a0?r0(Mt,j<0?10.48:11.06,j<0?-.17:.09):r0(Mt,t0,c0),K0=a0?j<0?3.5:3.38:P0;I(B,Q,J,f0,K0,D0,.021,.006),q(f0,K0,D0,P(C,.24,.43),240,2,i,.12,{col:()=>rn(C),frac:.027,sc:u,size:.054},C)}}const G0=gt(2521);for(const j of[-1,1]){const[B,J]=r0(Mt,j<0?11.15:11.55,j*.94),[Q,$]=r0(Mt,j<0?10.35:10.83,j*.17),a0=bt+2.75;I(B,bt+2.44,J,Q,a0,$,.018,.009);for(let t0=0;t0<7;t0++){const c0=.22+.13*t0,P0=[B+(Q-B)*c0,a0-.31*(1-c0),J+($-J)*c0],f0=j<0?10.5:11,[D0,K0]=r0(Mt,f0+P(G0,-.32,.32),j*(.64-.79*c0+P(G0,-.14,.14))),F0=P(G0,2.82,3.13);I(...P0,D0,F0,K0,.008,.002);for(let S0=0;S0<56*T;S0++){const u0=P(G0,.18,1);Ct(i,P0[0]+u0*(D0-P0[0]),P0[1]+u0*(F0-P0[1]),P0[2]+u0*(K0-P0[2]),P(G0,.3,2.95),S0*2.4,G0()*6.28,P(G0,.068,.145),Ht(G0,2).multiplyScalar(P(G0,.7,1.65)))}}}for(const j of[-1,1]){const B=$e.a0+(j<0?1.7:1.1),[J,Q]=r0(Mt,B,j*($e.path+.14)),$=bt+.49;I(J,bt,Q,J,$,Q,.032,.019);for(let a0=0;a0<5;a0++){const[t0,c0]=r0(Mt,B+P(C,-.35,.35),j*P(C,.5,1.02)),P0=$+P(C,.08,j<0?.86:.49);I(J,$,Q,t0,P0,c0,.014,.005),q(t0,P0,c0,P(C,.18,.32),118,2,i,.115,void 0,C)}}const B0=gt(3164),{from:N0,to:ct}=eo.lane,w0=Jt(ct,[ct[0]-N0[0],ct[1]-N0[1]]),st=[[1.98,1.53,.57,.45],[2.43,1.56,1.33,.53],[2.85,1.48,.6,.48],[3.47,1.57,1.26,.57],[4.05,1.47,.49,.47],[4.63,1.58,.71,.54],[5.21,1.49,.54,.49]],lt=[];for(const[j,[B,J,Q,$]]of st.entries()){const[a0,t0]=r0(w0,-B,J),c0=Q+P(B0,-.04,.04);I(a0,0,t0,a0,c0,t0,.078,.055);const P0=j===1||j===3;if(P0){lt.push(new s0(a0,c0,t0));const f0=new p2(.055,7,-Math.PI/2);M.push(f0.rotateX(-Math.PI/2).translate(a0,c0,t0))}for(let f0=0;f0<19;f0++){const D0=(f0<6?.15:.66)+B0()*.61,K0=$*P(B0,.64,1.04),F0=Ht(B0,2);P0&&F0.multiplyScalar(f0<6?.71:.52),Ct(h,a0,c0,t0,-D0,2.4*f0+j,.19*Math.sin(3*j+f0),K0,F0)}}const E0=gt(28002967);for(const{x:j,y:B,z:J}of lt){const Q=E0()*Math.PI*2;for(let $=0;$<24;$++){const a0=$/23,t0=1.07+1.43*a0+P(E0,-.18,.18),c0=Q+2.4*$+P(E0,-.24,.24),P0=P(E0,-.5,.5),f0=P(E0,.33,.435),D0=Ht(E0,2).multiplyScalar(P(E0,.37,.65));D0.r*=1+.37*a0,Ct(h,j,B,J,-t0,c0,P0,f0,D0)}}for(const j of[-1,1])for(const B of[1.3,2.2,4.7,5.6,6.5,7.4]){const[J,Q]=r0(Ne,B,j*.97);for(const $ of[-.23,0,.23])for(let a0=0;a0<32;a0++)Ct(p,J+$*Ne.ax,.313,Q+$*Ne.az,-P(B0,.18,1.35),2.4*a0,0,P(B0,.25,.49),Ht(B0,2).multiplyScalar(a0%4?1:2.4))}const x0=Oc.trees[0],[ht,Y0]=x0.point,W0=Jo([i.mats,i.cols,y]);q(ht,1.65,Y0,.65,820,1,i,.08),W0(),D.push({x:ht,z:Y0,r:.14});const Q0=(j=!1)=>Jo([...[i,f,d,u,m,h,r,p,b,g,S,z].flatMap(B=>[B.mats,B.cols]),...j?[]:[D,A],y,x,M,E,G,v.idx]),L0=Jt(We.origin,We.along),H=o.beds;let X=!1,K=!1;for(let j=0;j<H.length;j++){const B=H[j];if(B.width<.3)continue;const[J,Q]=kt(Fe,B.x,B.z),$=J>.7&&J<2.2&&Q<0&&Q>-1.55,[a0,t0]=kt(Mt,B.x,B.z),c0=B.lane==="elena-north"&&Math.abs(a0+2.86)<.12&&Math.abs(t0)<2.42,[P0,f0]=kt(L0,B.x,B.z),D0=B.lane==="cervantes"&&Math.abs(P0-.72)<.1&&Math.abs(f0+.6)<.1,K0=B.lane==="cervantes"&&Math.abs(P0+1.08)<.1&&Math.abs(f0+.6)<.1,F0=Math.abs(Q+1.643)<.04,S0=B.lane==="cervantes"&&Math.abs(J-1.44)<.04&&(F0||Math.abs(Q+2.243)<.04),[u0,A0]=kt(Ot,B.x,B.z),R0=B.lane==="cervantes"&&u0>-6.71&&u0<-4.59&&Math.abs(A0-1.397)<.01;R0&&(X=!0);const I0=B.lane==="cervantes"&&u0>-7.31&&u0<-3.98&&Math.abs(A0+1.403)<.01;I0&&(K=!0);const T0=R0||I0?Jo([y,i.mats,i.cols,d.mats,d.cols,m.mats,m.cols,p.mats,p.cols]):S0?Jo([y,i.mats,i.cols,m.mats,m.cols]):D0||K0?Jo([y,x,i.mats,i.cols,m.mats,m.cols]):c0?Q0(!0):B.lane==="cervantes"&&($||cc(B.x,B.z))?Q0():void 0,O0=B.lane==="cervantes"&&Math.abs(f0+.6)<.1&&P0>-1.8&&P0<-1.4?Jo([y,x,i.mats,i.cols,m.mats,m.cols]):void 0,mt=H[j-1];mt&&mt.lane===B.lane&&Math.hypot(mt.x-B.x,mt.z-B.z)<.9;const tt=Math.floor(B.s/6.5)+(B.nx>0?100:0),ft=gt(tt*7919+B.lane.length*31)(),U0=B.width;{const H0=Math.min(.42,U0*.55),at=[new Dt(.85,.8,.72),new Dt(.75,.22,.42),new Dt(.45,.3,.75),new Dt(.9,.55,.08)][Math.floor(gt(tt*31+7)()*4)];U0>.8&&j%3===1&&q(B.x,.45,B.z,Math.min(.5,U0*.4),180,0,i,.08),q(B.x,.18,B.z,H0,150,0,i,.07,{col:()=>at.clone().multiplyScalar(P(c,.8,1.1)),frac:.16,sc:m,size:.026})}{const H0=B.lane==="garden"?bt:0,at=-B.nz,yt=B.nx;if(j%2===0&&U0>.35){const Bt=new Z1(1,12,6,0,Math.PI*2,0,Math.PI/2);Bt.scale(Math.min(.6,U0*.6),.2+.06*w(),.45),Bt.rotateY(Math.atan2(B.nx,B.nz)),Bt.translate(B.x,H0+.08,B.z),x.push(Bt);const Tt=gt(j*977+tt)();if(Tt<.5){const Yt=Math.min(.62,U0*.5)*P(w,.85,1.15);if(q(B.x,H0+.14+Yt*.75,B.z,Yt,560,0,i,.095,w()<.35?{col:()=>new Dt(.9,.86,.8),frac:.06,sc:m,size:.02}:void 0,w),B.lane==="elena-north"&&B.nx<0&&Math.abs(B.s-29.25)<.1){const Wt=gt(2461),Xt=new s0(0,1,0);for(let te=0;te<Math.round(560*Math.sqrt(T));te++){const Kt=P(Wt,-.63,1),ne=Wt()*Math.PI*2,he=Math.sqrt(1-Kt*Kt),me=new s0(he*Math.cos(ne),Kt,he*Math.sin(ne)),fe=me.clone().multiplyScalar(.94*Yt);fe.multiplyScalar(.94+R(fe,B.x));const we=new s0(B.x+fe.x,H0+.14+Yt*.75+.85*fe.y,B.z+fe.z);for(let oo=0;oo<4;oo++){const Po=ne+2.4*oo,an=me.clone().add(new s0(.71*Math.cos(Po),P(Wt,-.28,.68),.71*Math.sin(Po))).normalize();Cs.setFromUnitVectors(Xt,an).multiply(new Un().setFromAxisAngle(Xt,Wt()*Math.PI)),ss.setScalar(P(Wt,.082,.132)),f.add(ns.compose(we,Cs,ss),Ht(Wt,1).multiplyScalar(P(Wt,.72,1.62)))}}}}else if(Tt<.72){const Yt=Tt>.56,Wt=Math.round(120*T);for(let Xt=0;Xt<Wt;Xt++){const te=w()*Math.PI*2,Kt=Math.sqrt(w())*Math.min(.32,U0*.4),ne=B.x+Math.cos(te)*Kt,he=B.z+Math.sin(te)*Kt,me=P(w,.5,.9)*(1-Kt*.8),fe=new Dt(P(w,.12,.2),P(w,.2,.28),P(w,.12,.18));Ct(z,ne,H0+.1,he,P(w,-.35,.35)+(Kt>.2?.2:0),w()*6.3,P(w,-.3,.3),me,fe),Yt&&w()<.45&&Ct(m,ne+P(w,-.03,.03),H0+.1+me*.95,he+P(w,-.03,.03),w()*6,w()*6,w()*6,.022,new Dt(P(w,.32,.42),P(w,.2,.26),P(w,.62,.78)))}}else{for(let Wt=0;Wt<16;Wt++){const Xt=Wt/16*Math.PI*2+w()*.3,te=Wt<5?P(w,.15,.4):P(w,.6,1.15),Kt=new Dt(P(w,.17,.22),P(w,.26,.32),P(w,.22,.27));Ct(p,B.x,H0+.16,B.z,-te,Xt,0,P(w,.75,1),Kt)}D.push({x:B.x,z:B.z,r:.3})}}const Et=Math.round(P(w,2,6)*T);for(let Bt=0;Bt<Et;Bt++){const Tt=U0/2+.16+Math.pow(w(),2)*.4,Yt=P(w,-.35,.35),Wt=B.x-B.nx*Tt+at*Yt,Xt=B.z-B.nz*Tt+yt*Yt;w()<.7?Ct(g,Wt,H0+.004,Xt,-Math.PI/2+P(w,-.2,.2),w()*6.3,0,P(w,.025,.04),rn(w)):Ct(S,Wt,H0+.006,Xt,-Math.PI/2+P(w,-.25,.25),w()*6.3,0,P(w,.05,.08),new Dt(P(w,.45,.6),P(w,.3,.4),P(w,.12,.18)))}}if(ft<.2){const H0=.75+.35*gt(tt*13)(),at=new Qo(.62,H0,Math.min(U0,.95)*.9);at.lookAt(new s0(B.nx,0,B.nz)),at.translate(B.x,H0/2,B.z),y.push(at);const yt=340;for(let Et=0;Et<yt*T;Et++){const Bt=c(),Tt=P(c,-.3,.3),Yt=Math.min(U0,.95)*.45,Wt=Bt<.35?P(c,-Yt,Yt):(Bt<.7?-1:1)*(Yt-.002),Xt=B.x-B.nz*Tt+B.nx*Wt,te=B.z+B.nx*Tt+B.nz*Wt,Kt=Bt<.35?H0-.002:P(c,.05,H0);Ct(f,Xt,Kt,te,P(c,-1.5,1.5),c()*6.3,P(c,-1,1),.065*P(c,.8,1.2),Ht(c,1))}}else if(ft<.62){if(j%2===0){const H0=Math.min(.55,U0*.55),at=ft<.52;q(B.x,H0*.95,B.z,H0,160,0,i,.07,at?{col:()=>new Dt(P(c,.3,.4),P(c,.45,.55),P(c,.75,.9)),frac:.22,sc:m,size:.018}:{col:()=>new Dt(.75,P(c,.02,.06),.04),frac:.08,sc:m,size:.025})}}else if(ft<.8){if(j%2===0){const H0=Math.round(16*T);for(let at=0;at<H0;at++){const yt=c()*Math.PI*2,Et=P(c,.3,1.1);Ct(d,B.x+P(c,-.2,.2),P(c,.05,.3),B.z+P(c,-.2,.2),-Et,yt,0,P(c,.22,.38),Ht(c,0))}}}else if(ft<.88&&j%6===0&&U0>.6){for(let H0=0;H0<3;H0++){const at=H0/3*Math.PI*2+c(),yt=P(c,.38,.5);q(B.x+Math.cos(at)*.22,yt*.95+P(c,0,.25),B.z+Math.sin(at)*.22,yt,200,0,i,.075,{col:()=>new Dt(.9,.86,.78),frac:.05,sc:m,size:.02})}D.push({x:B.x,z:B.z,r:.35})}else q(B.x,.18,B.z,.3,90,0,i,.07);if(O0){O0();const H0=gt(25392463),at=gt(24632539),yt=(Kt,ne,he)=>{const[me,fe]=r0(L0,Kt,ne);return new s0(me,he,fe)},Et=new Qo(2,2,2,12,9,6).toNonIndexed(),Bt=Et.getAttribute("position"),Tt=new s0,Yt=new s0;for(let Kt=0;Kt<Bt.count;Kt++){Tt.fromBufferAttribute(Bt,Kt),Yt.copy(Tt).clampScalar(-.73,.73),Tt.sub(Yt).setLength(.27).add(Yt);const{x:ne,y:he,z:me}=Tt,we=.356+(1.125-.071*ne+.029*Math.sin(6*ne+2*me)+.015*Math.sin(13*ne-4*me)-.356)*(.5+.5*he),oo=ee.smoothstep(we,.51,.67),Po=-.872+.153*me+oo*(.061*me-.055+.013*Math.sin(8*ne+5*he)),an=yt(-2.074+.49*ne+.008*Math.sin(5*he+3*me),Po,we);Bt.setXYZ(Kt,an.x,an.y,an.z)}Et.computeVertexNormals(),y.push(Et);const Wt=new cn,Xt=new s0,te=new s0;for(let Kt=0;Kt<Bt.count;Kt+=3){Wt.setFromAttributeAndIndices(Bt,Kt,Kt+1,Kt+2).getNormal(Xt);const he=-(Xt.x*L0.cx+Xt.z*L0.cz)<-.65?530:2450,me=Math.floor(Wt.getArea()*he*Math.sqrt(T)+H0());for(let fe=0;fe<me;fe++){if(te.lerpVectors(Wt.a,Wt.b,H0()).lerp(Wt.c,1-Math.sqrt(H0())),te.y<.54)continue;const we=Ht(H0,1).multiplyScalar(P(H0,.78,1.52)+.43*Xt.y);we.r*=1.45,we.b*=.78;const oo=P(H0,.038,.067)*ee.smoothstep(te.y,.53,.613);Ct(f,te.x,te.y,te.z,P(H0,.25,2.7),H0()*6.28,H0()*6.28,oo,we)}}for(const Kt of[-1.76,-1.974,-2.21,-2.406]){const ne=yt(Kt,-.473,.369),he=yt(Kt-.03,-.527,.908);I(ne.x,ne.y,ne.z,he.x,he.y,he.z,.014,.008);for(let me=0;me<5;me++){const fe=yt(Kt+P(at,-.114,.106),P(at,-.639,-.412),P(at,1.102,1.316));I(he.x,he.y,he.z,fe.x,fe.y,fe.z,.006,.002);for(let we=0;we<40*T;we++)te.lerpVectors(he,fe,Math.sqrt(at())),Ct(i,te.x,te.y,te.z,P(at,.18,2.4),we*2.4,at()*6.28,P(at,.045,.083),Ht(at,2).multiplyScalar(P(at,.73,1.37)));if(me%2===0)for(let we=0;we<5;we++)te.lerpVectors(he,fe,P(at,.91,1)),Ct(m,te.x,te.y,te.z,at()*3,we*2.4,at()*6.28,P(at,.016,.026),new Dt(.39,.51,.92))}}}if(T0==null||T0(),S0){const H0=gt(F0?22652539:25392265),at=new Ho(1,3),yt=at.getAttribute("position"),Et=ne=>Math.sign(ne)*Math.pow(Math.abs(ne),.69);for(let ne=0;ne<yt.count;ne++){const he=Et(yt.getX(ne)),me=Et(yt.getY(ne)),fe=Et(yt.getZ(ne)),we=.013*Math.sin(10*fe+4*he)+.009*Math.cos(9*he-3*fe),oo=(F0?.248-.094*fe:.435-.047*fe)+we,Po=F0?-.122+fe*.198:fe*.368,an=F0?-.012:.096,[Wi,Ci]=r0(Fe,J+he*((F0?.327:.389)+we),Q+Po);yt.setXYZ(ne,Wi,an+(.5+.5*me)*(oo-an),Ci)}at.computeVertexNormals(),y.push(at);const Bt=new cn,Tt=new s0,Yt=new s0,Wt=new s0,Xt=new s0,te=new s0,Kt=new Xe;for(let ne=0;ne<yt.count;ne+=3){Bt.setFromAttributeAndIndices(yt,ne,ne+1,ne+2).getNormal(Tt);const he=-Tt.x*Fe.ax-Tt.z*Fe.az,me=Math.floor(2350*Math.sqrt(T)*Bt.getArea()*Math.max(.12,he,.88*Tt.y)+H0());for(let fe=0;fe<me;fe++){if(Yt.lerpVectors(Bt.a,Bt.b,H0()).lerp(Bt.c,1-Math.sqrt(H0())),Yt.y<(F0?.124:.185))continue;Wt.set(0,1,0),Math.abs(Tt.y)>.94&&Wt.set(1,0,0),Wt.cross(Tt).normalize().applyAxisAngle(Tt,H0()*6.28).addScaledVector(Tt,P(H0,.31,1.03)).normalize(),Xt.crossVectors(Wt,Tt).normalize().applyAxisAngle(Wt,P(H0,-.68,.68)),Kt.makeBasis(Xt,Wt,te.crossVectors(Xt,Wt));const we=Ht(H0,2).multiplyScalar(P(H0,1.05,1.93)+.55*Math.max(0,Tt.y));we.r*=1.38,we.b*=.71;const[,oo]=kt(Fe,Yt.x,Yt.z),Po=Math.min(P(H0,.048,.076),.82*(-1.53-oo));f.add(Kt.scale(te.set(1.18*Po,Po,Po)).setPosition(Yt),we)}}}}if(X){const j=gt(24632539),B=new Qo(2,2,2,22,8,6).toNonIndexed(),J=B.getAttribute("position"),Q=new s0,$=new s0;for(let f0=0;f0<J.count;f0++){Q.fromBufferAttribute(J,f0),$.copy(Q).clampScalar(-.73,.73),Q.sub($).setLength(.27).add($);const{x:D0,y:K0,z:F0}=Q,u0=.36+(1.22-.032*D0+.047*Math.sin(6*D0+1.8*F0)+.026*Math.sin(14*D0-3*F0)-.36)*(.5+.5*K0),A0=ee.smoothstep(u0,.515,.695),R0=1.172+.202*F0+A0*(.043*F0-.036+.018*Math.sin(9*D0+4*K0)),[I0,T0]=r0(Ot,-5.55+1.285*D0,R0);J.setXYZ(f0,I0,u0,T0)}B.computeVertexNormals(),y.push(B);const a0=new cn,t0=new s0;for(let f0=0;f0<J.count;f0+=3){a0.setFromAttributeAndIndices(J,f0,f0+1,f0+2).getNormal(t0);const K0=-t0.x*Ot.cx-t0.z*Ot.cz<-.6?320:1900,F0=Math.floor(K0*a0.getArea()*Math.sqrt(T)+j());for(let S0=0;S0<F0;S0++){if(Q.lerpVectors(a0.a,a0.b,j()).lerp(a0.c,1-Math.sqrt(j())),Q.y<.528)continue;const u0=Ht(j,2).multiplyScalar(P(j,.63,1.31)+.26*t0.y);u0.b*=.76;const A0=P(j,.042,.074)*ee.smoothstep(Q.y,.52,.61);Ct(f,Q.x,Q.y,Q.z,P(j,.24,2.58),j()*6.28,j()*6.28,A0,u0)}}const c0=gt(28002463),P0=gt(24552463);for(const f0 of[-6.57,-6.11,-5.82,-5.39,-4.92,-4.54]){const[D0,K0]=r0(Ot,f0,1.56),[F0,S0]=r0(Ot,f0+.026,1.48);I(D0,.364,K0,F0,1.018,S0,.016,.009);for(let u0=0;u0<5;u0++){const[A0,R0]=r0(Ot,f0+P(c0,-.145,.114),P(c0,1.34,1.56)),I0=P(c0,1.23,1.446);I(F0,1.018,S0,A0,I0,R0,.006,.002);for(let T0=0;T0<Math.round(31*T);T0++){const _0=Math.sqrt(P0());Ct(i,F0+_0*(A0-F0),1.018+_0*(I0-1.018),S0+_0*(R0-S0),P(P0,.2,2.41),T0*2.4,P0()*6,P(P0,.041,.079),Ht(P0,2))}if(u0===1||u0===4)for(let T0=0;T0<4;T0++)Ct(m,A0,I0,R0,c0()*6,T0*2.4,c0()*6,P(c0,.014,.024),new Dt(.37,.49,.85))}}}if(K){const j=gt(24642265),B=gt(25392464),J=new Qo(2,2,2,30,7,6).toNonIndexed(),Q=J.getAttribute("position"),$=new s0,a0=new s0,t0=u0=>.438+.43*Math.exp(-(((u0+6.07)/.684)**2))+.391*Math.exp(-(((u0+4.61)/.505)**2))+.078*Math.sin(5*u0-1.58);for(let u0=0;u0<Q.count;u0++){$.fromBufferAttribute(Q,u0),a0.copy($).clampScalar(-.62,.62),$.sub(a0).setLength(.38).add(a0);const{x:A0,y:R0,z:I0}=$,T0=-5.635+1.96*A0,_0=t0(T0)+.041*Math.sin(8*T0+3*I0)+.019*Math.cos(13*T0-7*I0),O0=-.013+(.5+.5*R0)*(_0+.013),mt=-1.363+.294*I0+.048*Math.sin(4*T0+R0)+.023*Math.sin(10*T0+4*R0)-.04*R0*R0,[tt,ft]=r0(Ot,T0,mt);Q.setXYZ(u0,tt,O0,ft)}J.computeVertexNormals(),y.push(J);const c0=new cn,P0=new s0,f0=new s0,D0=new s0,K0=new s0,F0=new Xe;for(let u0=0;u0<Q.count;u0+=3){c0.setFromAttributeAndIndices(Q,u0,u0+1,u0+2).getNormal(P0);const A0=P0.x*Ot.cx+P0.z*Ot.cz,R0=1730*Math.max(.125,A0,.86*P0.y),I0=Math.floor(c0.getArea()*R0*Math.sqrt(T)+B());for(let T0=0;T0<I0;T0++){if($.lerpVectors(c0.a,c0.b,B()).lerp(c0.c,1-Math.sqrt(B())),$.y<.128)continue;f0.set(0,1,0),Math.abs(P0.y)>.94&&f0.set(1,0,0),f0.cross(P0).normalize().applyAxisAngle(P0,B()*6.28).addScaledVector(P0,P(B,.29,1.19)).normalize(),D0.crossVectors(f0,P0).normalize().applyAxisAngle(f0,P(B,-.68,.68)),F0.makeBasis(D0,f0,K0.crossVectors(D0,f0));const _0=P(B,.056,.092),O0=Ht(B,2).multiplyScalar(P(B,.85,1.57)+.43*P0.y);O0.b*=.81,f.add(F0.scale(K0.set(1.18*_0,_0,_0)).setPosition($),O0)}}const S0=gt(22652464);for(const u0 of[-7.29,-6.14,-5.94,-5.32,-5.11,-4.15,-3.982]){const[A0,R0]=r0(Ot,u0,-1.402),[I0,T0]=r0(Ot,u0+.023,-1.264),_0=.67*t0(u0);I(A0,-.012,R0,I0,_0,T0,.014,.008);for(let O0=0;O0<5;O0++){const mt=u0+P(j,-.17,.16),[tt,ft]=r0(Ot,mt,P(j,-1.325,-1.018)),U0=t0(mt)+P(j,.02,.168);I(I0,_0,T0,tt,U0,ft,.006,.002);for(let H0=0;H0<Math.round(24*T);H0++){const at=Math.sqrt(S0());Ct(i,I0+at*(tt-I0),_0+at*(U0-_0),T0+at*(ft-T0),P(S0,.18,2.24),H0*2.4,S0()*6,P(S0,.046,.085),Ht(S0,2).multiplyScalar(P(S0,.91,1.57)))}if(O0===1||O0===4)for(let H0=0;H0<5;H0++)Ct(m,tt,U0,ft,j()*6,H0*2.4,j()*6,P(j,.014,.025),new Dt(.75,P(j,.059,.153),.034))}}}const e0=(j,B=k)=>{const J=new $s(j.map(([D0,K0,F0])=>{const[S0,u0]=r0(Mt,D0,K0);return new s0(S0,F0,u0)})),Q=J.getLength(),$=j.length*3,a0=10,t0=new S1(J,$,1,a0),c0=t0.getAttribute("position"),P0=t0.getAttribute("normal"),f0=new s0;for(let D0=0;D0<=$;D0++){const K0=D0/$;J.getPointAt(K0,f0);const F0=J.getUtoTmapping(K0,K0*Q)*(j.length-1),S0=Math.min(j.length-2,Math.floor(F0)),u0=ee.lerp(j[S0][3],j[S0+1][3],F0-S0);for(let A0=0;A0<=a0;A0++){const R0=D0*(a0+1)+A0,I0=u0*(1+.075*Math.sin(6*Math.PI*A0/a0+3*K0));c0.setXYZ(R0,f0.x+I0*P0.getX(R0),f0.y+I0*P0.getY(R0),f0.z+I0*P0.getZ(R0))}}return B.push(t0),J},p0=[],Z=j=>e0(j.map(([B,J,Q,$])=>{const[a0,t0]=kt(Mt,ht+B,Y0+J);return[a0,t0,Q,$]}),p0);Z([[0,0,.04,.106],[0,0,.16,.073],[-.014,.013,.39,.057],[.018,.016,.67,.061],[.006,-.005,.75,.069],[.022,-.009,.88,.053],[.012,.018,1.07,.066],[-.017,.038,1.45,.022],[.013,.014,1.83,.009]]);const d0=[],z0=(j,B,J,Q)=>{const $=new Ho(1,1),a0=$.getAttribute("position");for(let t0=0;t0<a0.count;t0++){const c0=a0.getX(t0),P0=a0.getZ(t0),f0=a0.getY(t0),D0=Q*(1+.08*Math.sin(5*c0+3*P0+12*j)+.06*Math.cos(6*P0-4*f0));a0.setXYZ(t0,ht+j+c0*D0,J+f0*D0*1.25,Y0+B+P0*D0)}d0.push($),y.push($)};z0(.013,.014,1.83,.175);const g0=gt(23422540);for(let j=0;j<7;j++){const B=j*2.4,J=Math.sin(B),Q=Math.cos(B);j<3&&Z([[0,.006,.228,.028],[J*.075,Q*.075,.119,.026],[J*.125,Q*.125,.067,.009]]);const $=P(g0,1.42,1.68);Z([[.014,.01,1.01+j*.018,.033],[J*.148,Q*.148,1.18+j*.024,.021],[J*.32,Q*.32,$,.008]]),z0(J*.302,Q*.302,$+.106,.127+.01*Math.cos(3*B))}const M0=new Ho(1,5).getAttribute("position");for(let j=0;j<M0.count;j++){const B=M0.getX(j),J=M0.getY(j),Q=M0.getZ(j),$=.475+.024*Math.sin(10*B+4*Q)+.017*Math.cos(13*Q-7*J)+.03*J;M0.setXYZ(j,ht+B*$,1.71+J*$*.91,Y0+Q*$)}const k0=new cn,$0=new s0,C0=new s0,rt=Math.min(1,Math.sqrt(.5/T)),ot=new s0,V0=new s0;for(let j=0;j<Math.round(650*T);j++){const B=3*Math.floor(g0()*M0.count/3);ot.fromBufferAttribute(M0,B).lerp(V0.fromBufferAttribute(M0,B+1),g0()),ot.lerp(V0.fromBufferAttribute(M0,B+2),1-Math.sqrt(g0()));const J=Math.atan2(ot.x-ht,ot.z-Y0),Q=Math.acos(ee.clamp((ot.y-1.71)/.48,-1,1)),$=ot.clone().add(new s0(ot.x-ht,ot.y-1.71,ot.z-Y0).normalize().multiplyScalar(P(g0,.044,.103)));let a0=1/0;for(const t0 of d0){const c0=t0.getAttribute("position");for(let P0=0;P0<c0.count;P0+=3){k0.setFromAttributeAndIndices(c0,P0,P0+1,P0+2).closestPointToPoint($,$0);const f0=$0.distanceToSquared($);f0<a0&&(a0=f0,C0.copy($0))}}$.sub(C0).clampLength(0,.142).add(C0),I(C0.x,C0.y,C0.z,$.x,$.y,$.z,.0035,.0016,p0);for(let t0=0;t0<4;t0++){V0.lerpVectors(C0,$,(t0+1)/4);const c0=Ht(g0,2).multiplyScalar(P(g0,.61,1.44));c0.r*=1.38,Ct(i,V0.x,V0.y,V0.z,Q*.4+P(g0,-1.02,1.02),J+P(g0,-1.1,1.1),g0()*6.28,P(g0,.056,.091)*rt,c0)}}const et=gt(2538);for(let j=0;j<22;j++){const B=2.45-j*.228,[J,Q]=r0(Mt,-2.49+.01*B,B),$=P(et,.275,.33);I(J,0,Q,J,$,Q,.022,.012,k),q(J,$,Q,.166,91,1,f,.061,void 0,et);const[a0,t0]=r0(Mt,-3.18+.01*B,B);I(a0,0,t0,a0,.145,t0,.014,.007,k),q(a0,P(et,.135,.235),t0,.17,48,1,i,.081,void 0,et)}const wt=gt(22032),[xt,Nt]=r0(Mt,-2.96,.36);for(let j=0;j<8;j++){const B=P(wt,-3.05,-2.82),J=.045+j*.084,[Q,$]=r0(Mt,B,J),a0=P(wt,.68,.85)-.28*Math.abs(J-.38);I(xt,0,Nt,Q,a0,$,.017,.006,k);for(let t0=0;t0<3;t0++){const c0=.33+t0*.23,[P0,f0]=r0(Mt,B+P(wt,-.055,.078),J+P(wt,-.045,.045)),D0=a0*c0+.105;I(xt+(Q-xt)*c0,a0*c0,Nt+($-Nt)*c0,P0,D0,f0,.006,.002,k),q(P0,D0,f0,P(wt,.112,.156),52,t0===2?2:1,i,.084,void 0,et)}}{((Q,$,a0,t0,c0)=>{for(let P0=0;P0<c0*T;P0++){const f0=w()*$,K0=(w()<.5?-1:1)*(a0-.03-Math.pow(w(),3)*.4),F0=Q.ox+Q.ax*f0+Q.cx*K0,S0=Q.oz+Q.az*f0+Q.cz*K0;w()<.62?Ct(g,F0,t0+.006,S0,-Math.PI/2+P(w,-.45,.45),w()*6.3,P(w,-.3,.3),P(w,.04,.065),rn(w).multiplyScalar(P(w,.85,1.25))):Ct(S,F0,t0+.012,S0,-Math.PI/2+P(w,-.6,.6),w()*6.3,P(w,-.6,.6),P(w,.07,.11),new Dt(P(w,.42,.58),P(w,.28,.38),P(w,.1,.16)))}})(je,So,ve,Qt,64);const B=gt(60613);((Q,$,a0,t0,c0,P0)=>{for(let f0=0;f0<P0;f0++){const D0=P(B,$,a0),F0=(f0%2===0?-1:1)*(t0-P(B,.28,.8)),S0=Math.round(P(B,7,15));for(let u0=0;u0<S0;u0++){const A0=Math.pow(B(),.7)*P(B,.16,.32),R0=B()*Math.PI*2,I0=D0+Math.cos(R0)*A0*1.6,T0=Math.max(-t0+.22,Math.min(t0-.22,F0+Math.sin(R0)*A0)),_0=Q.ox+Q.ax*I0+Q.cx*T0,O0=Q.oz+Q.az*I0+Q.cz*T0;if(B()<.72)Ct(g,_0,c0+.006+u0*4e-4,O0,-Math.PI/2+P(B,-.3,.3),B()*6.3,P(B,-.25,.25),P(B,.075,.11),rn(B).multiplyScalar(P(B,1,1.3)));else{const tt=B()<.5?new Dt(P(B,.5,.62),P(B,.33,.42),P(B,.1,.15)):new Dt(P(B,.32,.42),P(B,.2,.26),P(B,.08,.12));Ct(S,_0,c0+.02,O0,-Math.PI/2+P(B,-.7,.7),B()*6.3,P(B,-.9,.9),P(B,.11,.16),tt)}}}})(je,1,So-.3,ve,Qt,3)}for(const j of o.climbers){const B=j.q[0]-j.p[0],J=j.q[1]-j.p[1],Q=Math.hypot(B,J);if(Q<1)continue;const $=B/Q,a0=J/Q,[t0,c0]=Wo(...j.p),P0=t0>29&&t0<29.6&&c0<-1.7&&c0>-2.1,f0=t0>8&&t0<26.1&&Math.abs(c0)<2.3||P0||Ai(j.p,j.q)==="traced"?Q0():void 0,[D0,K0]=kt(Mt,...j.p),F0=Math.hypot(D0+3.384,K0-2.459)<.05&&Math.abs(Q-17.1)<.05&&Math.abs(j.top-1.95)<.01,[S0,u0]=kt(Fe,...j.p),A0=Math.abs(S0-1.205)<.02&&Math.abs(u0+1.261)<.02,R0=Math.max(1,Math.floor(Q/3.2));for(let I0=0;I0<R0;I0++){if(c()>.8&&j.base===void 0)continue;const T0=(I0+.5)*(Q/R0)+(j.base===void 0?P(c,-.6,.6):0),_0=j.base===void 0?P(c,1.4,2.6):Q,O0=j.p[0]+$*(j.stemAt??T0)+j.n[0]*.12,mt=j.p[1]+a0*(j.stemAt??T0)+j.n[1]*.12;if(n(O0,mt,.05))continue;const tt=F0&&I0===0?Q0():void 0,ft=0;I(O0-j.n[0]*.06,ft,mt-j.n[1]*.06,O0-j.n[0]*.04,j.top*.7,mt-j.n[1]*.04,.045,.028);for(let H0=0;H0<2;H0++){const at=P(c,-.5,.5);c(),I(O0-j.n[0]*.04,j.top*.45,mt-j.n[1]*.04,O0+$*at-j.n[0]*.03,j.top-P(c,.3,.6),mt+a0*at-j.n[1]*.03,.018,.01)}const U0=Math.round(_0*62*T);for(let H0=0;H0<U0;H0++){const at=P(c,-.5,.5)*_0,yt=Math.pow(c(),.7),Et=j.top+.2-yt*(j.base===void 0?Math.min(2.4,j.top*.85):j.top-j.base)*(.55+.45*Math.cos(at*1.4));if(Et<.25)continue;const Bt=.08+P(c,0,.3)*(1-yt*.6)+(Et>j.top-.25?P(c,-.35,.05):0),Tt=P(c,.14,.26),Yt=c(),Wt=Math.round(P(c,14,26)),Xt=rn(c);Yt<.25&&Xt.setRGB(P(c,.42,.55),P(c,.01,.03),P(c,.08,.14));for(let te=0;te<Wt+14;te++){const Kt=P(c,-1,1)*Tt,ne=P(c,-1,.6)*Tt,he=P(c,-.4,1)*Tt,me=j.p[0]+$*(T0+at+Kt)+j.n[0]*(Bt+he),fe=Et+ne,we=j.p[1]+a0*(T0+at+Kt)+j.n[1]*(Bt+he);if(fe<.15||n(me,we,-.05)&&fe<2)continue;const oo=A0&&kt(Fe,me,we)[0]<1.99?Jo([i.mats,i.cols,u.mats,u.cols]):void 0;if(te<Wt){const Po=Xt.clone().multiplyScalar(P(c,.8,1.15));Ct(u,me,fe,we,c()*6,c()*6,c()*6,P(c,.045,.07),Po)}else Ct(i,me,fe,we,c()*6,c()*6,c()*6,P(c,.08,.12),Ht(c,1));oo==null||oo()}}for(const H0 of[1.2,2,2.8]){if(j.base!==void 0||H0>j.top-.15||H0<ft+.3)continue;const at=j.p[0]+$*T0+j.n[0]*.035,yt=j.p[1]+a0*T0+j.n[1]*.035;v.obox(at,yt,$,a0,_0+.4,.008,H0-.004,H0+.004)}tt==null||tt(),A.push({x:O0,z:mt,kind:"cicada"})}if(F0){const I0=gt(2203),T0=gt(22033),_0=(O0,mt,tt=!1)=>{const ft=e0(O0.map(([U0,H0],at)=>{const[yt,Et]=kt(Mt,j.p[0]+$*U0+j.n[0]*.094,j.p[1]+a0*U0+j.n[1]*.094);return[yt,Et,H0,mt*.77**at]}));for(let U0=1;U0<O0.length;U0++)if(!(O0[U0][1]<.9))for(let H0=0;H0<4;H0++){const at=ft.getPoint((U0-1+(H0+.85)/4)/(O0.length-1)),yt=(H0%2?-1:1)*P(T0,.065,.19),Et=P(T0,.032,.125),Bt=at.clone().add(new s0($*yt+j.n[0]*Et,P(T0,-.14,.09),a0*yt+j.n[1]*Et));I(at.x,at.y,at.z,Bt.x,Bt.y,Bt.z,.004,.0015,k);for(let Tt=0;Tt<Math.round(17*T);Tt++){const{x:Yt,y:Wt,z:Xt}=at.clone().lerp(Bt,I0());tt&&Tt%5===0&&Ct(u,Yt,Wt,Xt,I0()*6,I0()*6,I0()*6,.063,rn(I0)),Ct(i,Yt,Wt,Xt,P(I0,.2,2.9),I0()*6.28,I0()*6.28,P(I0,.082,.153),Ht(I0,1).multiplyScalar(P(I0,.4,.95)))}}};_0([[1.33,0],[1.26,.54],[1.46,.96],[1.23,1.25],[1.05,1.73],[.65,1.91]],.047),_0([[1.46,.96],[1.79,1.05],[2.02,1.52],[1.91,1.88]],.024),_0([[1.26,.54],[.93,.85],[.89,1.31],[.52,1.64]],.022),_0([[.65,1.91],[.41,1.88],[.18,1.75],[.16,1.46]],.014,!0),_0([[1.05,1.73],[.98,1.87],[1.28,1.92],[1.43,1.72]],.014),_0([[2.02,1.52],[2.24,1.56],[2.42,1.86]],.012),_0([[3.32,0],[3.23,.57],[3.59,.81],[3.23,1.21],[3.29,1.79]],.036),_0([[3.23,1.21],[2.97,1.15],[2.79,1.63],[2.48,1.87]],.019),_0([[1.91,1.88],[1.65,1.79],[1.56,1.51]],.013),_0([[2.79,1.63],[3.07,1.78],[3.33,1.94],[3.49,1.66]],.016),_0([[3.59,.81],[3.72,1.12],[3.58,1.41],[3.61,1.72]],.018)}f0==null||f0()}const It=(j,B,J,Q,$)=>{if(n(j,B,.3))return;const a0=gt(Math.round(j*1009+B*1709)),t0=gt(Math.round(B*1777+j*379)),c0=new s0(j+P(a0,-.14,.14),J*.49,B+P(a0,-.14,.14));I(j,0,B,c0.x,c0.y,c0.z,.16,.11);const P0=$?6:5;for(let f0=0;f0<=P0;f0++){const D0=f0*2*Math.PI/P0+P(a0,-.25,.25),K0=f0===P0?0:Q*P(a0,.36,.52),F0=new s0(j+Math.cos(D0)*K0,J*(f0===P0?.87:P(a0,.65,.78)),B+Math.sin(D0)*K0);I(c0.x,c0.y,c0.z,F0.x,F0.y,F0.z,.084,.043);for(let S0=0;S0<6;S0++){const u0=D0+S0*2.4,A0=Q*P(a0,.11,.27),R0=F0.clone().add(new s0(A0*Math.cos(u0),Q*P(a0,-.025,.21),A0*Math.sin(u0)));I(F0.x,F0.y,F0.z,R0.x,R0.y,R0.z,.034,.012);const I0=Q*P(a0,.14,.21);W(R0.x,R0.y,R0.z,I0*.82,.84);for(let T0=0;T0<18;T0++){const _0=T0*2.4+u0,O0=(T0+.5)/9-1,mt=Math.sqrt(1-O0*O0),tt=new s0(Math.cos(_0)*mt,O0*.84,Math.sin(_0)*mt).multiplyScalar(I0),ft=R0.clone().addScaledVector(tt,.53),U0=R0.clone().add(tt);I(R0.x,R0.y,R0.z,U0.x,U0.y,U0.z,.011,.004);for(let H0=0;H0<Math.ceil(6+6*T);H0++){const at=U0.clone().lerp(ft,t0()*.42);Ct(i,at.x,at.y,at.z,P(t0,.55,2.25),Math.PI/2-_0+P(t0,-1.35,1.35),P(t0,-.75,.75),P(t0,.1,.18),Ht(t0,S0%3===0?2:0))}}}}D.push({x:j,z:B,r:.3}),A.push({x:j,z:B,kind:"cicada"})},X0=(j,B,J,Q,$)=>{const a0=gt(Math.round(j*1009+B*1709)),t0=gt(Math.round(B*1777+j*379)),c0=(S0,u0,A0,R0)=>I(S0.x,S0.y,S0.z,u0.x,u0.y,u0.z,A0,R0,k),P0=new s0(j,0,B),f0=new s0(j+$[0],J*.4,B+$[1]),D0=P0.clone().lerp(f0,.5).add(new s0(-$[0]*.12,0,-$[1]*.12));c0(P0,D0,.17,.145),c0(D0,f0,.145,.125);const K0=(S0,u0,A0,R0,I0)=>{const T0=Ht(t0,I0?0:2).multiplyScalar(1.4);Ct(l,S0.x,S0.y,S0.z,A0,u0,P(t0,-.45,.45),R0*P(t0,.85,1.25),T0)},F0=7;for(let S0=0;S0<F0;S0++){const u0=S0===F0-1,A0=S0*2*Math.PI/(F0-1)+P(a0,-.25,.25),R0=(_0,O0,mt=A0)=>new s0(f0.x+Math.cos(mt)*_0*Q,O0*J,f0.z+Math.sin(mt)*_0*Q),I0=R0(u0?.05:.2,P(a0,.56,.61)),T0=R0(u0?.1:P(a0,.42,.5),P(a0,.72,.8));c0(f0,I0,.082,.056),c0(I0,T0,.056,.032);for(let _0=0;_0<7;_0++){const O0=A0+(u0?_0*.9:(_0-3)*.23)+P(a0,-.1,.1),mt=u0?P(a0,.12,.4):_0%2?P(a0,.52,.72):P(a0,.74,.93),tt=R0(mt,.97-.4*mt*mt+P(a0,-.07,.06),O0),ft=I0.clone().lerp(T0,P(a0,.45,1)),U0=ft.clone().lerp(tt,.55).add(new s0(0,.05*J,0));c0(ft,U0,.024,.015),c0(U0,tt,.015,.006);const H0=Math.ceil(10+8*T);for(let at=0;at<H0;at++){const yt=Math.sqrt((at+.5)/H0),Et=yt<.5?ft.clone().lerp(U0,yt*2):U0.clone().lerp(tt,yt*2-1);K0(Et,-Math.PI/2-O0+P(t0,-1.5,1.5)*(1.25-.6*yt),P(t0,-.55,.3)-.4*yt,1.55,at%3===0)}}}D.push({x:j,z:B,r:.3}),A.push({x:j,z:B,kind:"cicada"})},nt=(j,B,J)=>{const Q=j+P(c,-.4,.4),$=B+P(c,-.4,.4);I(j,0,B,Q,J,$,.26,.2,E),I(Q,J-.6,$,Q,J+.15,$,.3,.34,E);const a0=26;for(let t0=0;t0<a0;t0++){const c0=t0%3===0,P0=c0?P(c,.35,.75):P(c,-.45,.1),f0=t0*2.399+c()*.25;Ct(r,Q,J+(c0?.12:0),$,P0,f0,P(c,-.15,.15),(c0?.75:1)*P(c,.9,1.15),Ht(c,2))}D.push({x:j,z:B,r:.35})},dt=(j,B,J)=>{I(j,0,B,j,J*.3,B,.12,.1);const Q=new Eo(.06,.5,J-.7,10,6),$=Q.getAttribute("position");for(let t0=0;t0<$.count;t0++){const c0=$.getY(t0)/(J-.7)+.5,P0=Math.sin(Math.min(1,(1-c0)*1.25)*Math.PI*.5)*.5+.04,f0=Math.atan2($.getZ(t0),$.getX(t0)),D0=P0*(.9+.15*Math.sin(f0*5+c0*9));$.setXYZ(t0,Math.cos(f0)*D0,$.getY(t0),Math.sin(f0)*D0)}Q.computeVertexNormals(),Q.translate(j,.7+(J-.7)/2,B),y.push(Q);const a0=Math.round(1700*T);for(let t0=0;t0<a0;t0++){const c0=c(),P0=.6+c0*(J-.6),f0=.55*Math.sin(Math.min(1,(1-c0)*1.25)*Math.PI*.5)*(.85+.25*c())+.05,D0=c()*Math.PI*2;Ct(f,j+Math.cos(D0)*f0,P0,B+Math.sin(D0)*f0,P(c,-1.2,0),D0+Math.PI/2,P(c,-.5,.5),P(c,.13,.18),Ht(c,1))}},[ut,pt]=r0(Mt,-2.93,-.24);if(!n(ut,pt,.3)){const j=gt(22031);e0([[-2.93,-.24,0,.154],[-2.92,-.24,.32,.096],[-2.96,-.18,1.14,.107],[-2.91,-.14,1.98,.117],[-2.94,-.07,2.25,.099],[-2.86,.36,2.56,.051],[-2.84,.58,2.95,.018]]),e0([[-2.91,-.14,1.98,.086],[-2.88,-.44,2.16,.076],[-2.86,-.88,2.24,.061],[-2.89,-1.12,2.39,.038],[-2.82,-1.29,2.74,.012]]);const B=gt(22034);for(const J of[-1,1]){const Q=J<0?-.88:.36,$=J<0?2.24:2.56;for(let a0=0;a0<5;a0++){const t0=P(j,-3.05,-2.42),c0=J*(.32+a0*.29),P0=P(j,2.71,3.16),f0=e0([[-2.86,Q,$,.033],[(t0-2.86)/2,Q*.45+c0*.55,$+(P0-$)*.37,.021],[t0,c0,P0,.008]]),[D0,K0]=r0(Mt,t0,c0);q(D0,P0,K0,P(j,.26,.41),162,1,i,.155,void 0,B);const F0=f0.getPoint(.64),[S0,u0]=r0(Mt,t0+.115,c0+J*.09),A0=Math.max(2.45,P0-.28);I(F0.x,F0.y,F0.z,S0,A0,u0,.014,.003,k),q(S0,A0,u0,P(j,.124,.195),59,1,i,.14,void 0,B)}}}It(-149.3,37,4.6,2.6,!0),It(-147.2,42.8,4.2,2.4,!0),It(-168.46,11.7,6,3.4,!1),It(-163,15.9,5.2,3,!1),It(-175.35,7,4.4,3,!0),It(-158.37,62.56,4,2.2,!0),It(-139,47,5,3,!1),It(-166.5,79.7,4.2,2.4,!0);const zt=Q0();nt(-188.4,75.6,9),zt();for(const[j,B,J]of[[-197.6,59.5,12],[-186,31,11.5],[-136,30,12.5],[-171,92,10.5],[-152,90,12],[-190,12,10]])nt(j,B,J);for(const[j,B,J]of[[-187.5,22,9],[-187,18,8.5],[-133.5,56,8],[-178,86,9.5],[-160.5,70.5,8]])dt(j,B,J);const qt=(j,B,J)=>{for(let $=0;$<34;$++){const a0=$/34,t0=.15+a0*1.15,c0=new Dt(P(c,.1,.14),P(c,.2,.25),P(c,.15,.19));Ct(p,j,.04,B,-t0,$*2.399+c()*.2,0,J*(1.05-a0*.45)*P(c,.9,1.1),c0)}D.push({x:j,z:B,r:.35*J+.2})},n0=(j,B,J=1)=>{for(let Q=0;Q<12;Q++){const $=c()*6.3,a0=P(c,.1,.6);I(j,0,B,j+Math.sin($)*Math.sin(a0)*.5*J,Math.cos(a0)*.5*J,B+Math.cos($)*Math.sin(a0)*.5*J,.012*J,.01*J),Ct(p,j+Math.sin($)*Math.sin(a0)*.5*J,Math.cos(a0)*.5*J,B+Math.cos($)*Math.sin(a0)*.5*J,-a0-.2,$,P(c,-.3,.3),P(c,.5,.75)*J,Ht(c,0))}for(let Q=0;Q<4;Q++){const $=j+P(c,-.25,.25),a0=P(c,.85,1.1)*J,t0=B+P(c,-.25,.25);I(j,0,B,$,a0,t0,.009*J,.005*J),Ct(m,$,a0,t0,0,c()*6,1.4,.06,new Dt(.8,.28,.03))}D.push({x:j,z:B,r:.4})};nt(-169.9,11.6,5.4),nt(-169.7,28.4,4.3),n0(-178.87,26.5,2.4),n0(-178.15,26.19,2.1),n0(-172.2,28.4),qt(-178,28.1,.75),qt(-183.1,12.5,.9),qt(-169.4,12.2,.7);const b0=(j,B,J,Q,$,a0,t0=0,c0=0)=>{const P0=Math.hypot(J-j,Q-B),f0=(J-j)/P0,D0=(Q-B)/P0,K0=new Qo(P0-t0,$-.08,a0-.1);if(c0>0){const S0=K0.getAttribute("position");for(let u0=0;u0<S0.count;u0++)S0.getX(u0)<0&&S0.setX(u0,S0.getX(u0)+c0)}K0.rotateY(-Math.atan2(D0,f0)),K0.translate((j+J-t0*f0)/2,($-.08)/2,(B+Q-t0*D0)/2),y.push(K0);const F0=Math.round(P0*a0*260*T);for(let S0=0;S0<F0;S0++){const u0=P(c,0,P0-t0),A0=c();let R0=P(c,-.5,.5)*a0,I0=P(c,.05,$);A0<.4?I0=$+P(c,-.04,.02):R0=(A0<.7?-.5:.5)*a0+P(c,-.03,.03);const T0=u0<c0?Jo([f.mats,f.cols]):void 0;Ct(f,j+f0*u0-D0*R0,I0,B+D0*u0+f0*R0,P(c,-1.5,1.5),c()*6.3,P(c,-1,1),.07*P(c,.8,1.2),Ht(c,1)),T0==null||T0()}for(let S0=.3;S0<P0-t0;S0+=.6)D.push({x:j+f0*S0,z:B+D0*S0,r:a0*.5+.05})};for(const[j,B,J]of[[-.69,.2,.96],[.2,3.1,1.27],[3.1,12,1.54],[12,19,1.42]]){const Q=j<=.2?Q0(!0):void 0,$=j===3.1?4.75-j:0;b0(...r0(Ot,j,1.23),...r0(Ot,B,1.23),J,.59,0,$);for(let a0=j+.28;a0<B;a0+=.47){const[t0,c0]=r0(Ot,a0,1.11),P0=a0<j+$?Q0(!0):void 0;q(t0,J-.1,c0,.24,95,0,i,.072,{col:()=>new Dt(.36,.45,.84),frac:.24,sc:m,size:.043}),P0==null||P0()}Q==null||Q()}{const j=gt(22862540),B=new Qo(2,2,2,27,9,6).toNonIndexed(),J=B.getAttribute("position");for(let O0=0;O0<J.count;O0++){const mt=J.getX(O0),tt=J.getY(O0),ft=J.getZ(O0),U0=ee.smoothstep(tt,.35,1),H0=1-ee.smoothstep(mt,-1,-.74),at=1.63+1.49*mt+H0*(.093*ft*ft+.06*U0),yt=ee.smoothstep(at,2.02,3.1),Et=1.29-.15*H0+.044*Math.sin(at*5+ft)+.024*Math.cos(13*at-ft)-.047*ft*ft,Bt=ee.lerp(Et,1.46,yt),Tt=tt===-1?-.01:.24+(Bt-.24)*(.5+.5*tt),Yt=ee.clamp(.235+.2*at,.425,.835),Wt=1-ee.smoothstep(Tt-Yt,.03,.35),Xt=1.284+ft*(.235-.042*U0-.046*H0)+.013*Math.sin(9*at+tt),te=ee.lerp(Xt,1.23+.245*ft,yt),Kt=ee.lerp(te,.984+.009*Math.sin(13*at),Wt*Math.max(0,-ft)),[ne,he]=r0(Ot,at,Kt);J.setXYZ(O0,ne,Tt,he)}B.computeVertexNormals(),y.push(B);const Q=new s0,$=new s0,a0=new s0,t0=new s0,c0=new s0,P0=new s0,f0=new s0,D0=new Xe,K0=new s0,F0=new s0,S0=gt(25402286),u0=gt(22862541),A0=new cn(Q,$,a0);for(let O0=0;O0<J.count;O0+=3){Q.fromBufferAttribute(J,O0),$.fromBufferAttribute(J,O0+1),a0.fromBufferAttribute(J,O0+2),A0.getNormal(t0);const mt=-t0.x*Ot.cx-t0.z*Ot.cz,tt=-t0.x*Ot.ax-t0.z*Ot.az,ft=Math.max(.08,mt,tt*1.52,t0.y*.55),U0=Math.floor(685*Math.sqrt(T)*A0.getArea()*ft+j());for(let H0=0;H0<U0;H0++){f0.lerpVectors(Q,$,j()).lerp(a0,1-Math.sqrt(j()));const[at,yt]=kt(Ot,f0.x,f0.z);if(f0.y<Math.min(.87,Math.max(.45,.26+.2*at)))continue;P0.set(0,1,0),Math.abs(t0.y)>.94&&P0.set(1,0,0),P0.cross(t0).normalize().applyAxisAngle(t0,S0()*Math.PI);const Et=ee.smoothstep(f0.y,.58,1.37),Bt=ee.smoothstep(at,2.16,3.1),Tt=ee.smoothstep(at,.31,2.95)*(.36+.64*Et),Yt=Ht(S0,S0()<.26+.55*Tt?2:1).multiplyScalar((P(S0,.86,1.51)+.28*Et)*(1+.19*Tt));Yt.r*=1+.28*Et+.21*Tt,Yt.b*=1-.14*Et-.17*Tt;for(const Wt of[-1,1]){c0.copy(P0).multiplyScalar(Wt).addScaledVector(t0,P(S0,.27,.83)),c0.y+=P(S0,-.21,.16)+.25*Et,c0.normalize(),K0.crossVectors(c0,t0).normalize().applyAxisAngle(c0,P(S0,-.62,.62)),D0.makeBasis(K0,c0,F0.crossVectors(K0,c0));const Xt=.89*(yt-.921);D0.scale(F0.setScalar(Math.min(Xt,P(S0,.049-.01*Bt,.09-.025*Bt)))).setPosition(f0),f.add(D0,Yt.clone().multiplyScalar(P(S0,.79,1.18)))}if(f0.y>1.01&&yt<1.26&&u0()<.031){const Wt=new Dt(.35,.48,.91).multiplyScalar(P(u0,.81,1.13));for(let Xt=0;Xt<4;Xt++)Ct(m,f0.x,f0.y,f0.z,u0()*6,Xt*2.4,u0()*6,P(u0,.024,.043),Wt)}}}const R0=new Qo(2,2,2,20,9,5).toNonIndexed(),I0=R0.getAttribute("position");for(let O0=0;O0<I0.count;O0++){const mt=I0.getX(O0),tt=I0.getY(O0),ft=I0.getZ(O0),U0=4.033+.941*mt,H0=ee.smoothstep(U0,3.1,3.44),at=ee.smoothstep(U0,3.77,4.38),yt=at*Math.sin(Math.PI*ee.clamp((U0-3.77)/1.31,0,1)),Et=ft*ft*ee.smoothstep(tt,.48,1),Tt=.588+(1.46+H0*(.029+.019*Math.sin(U0*9+ft)-.043*Et)+yt*(.21-.109*Et+.016*Math.cos(21*U0))-.588)*(.5+.5*tt),Yt=ee.smoothstep(Tt,.845,1.22),Xt=1.23+(.245+H0*(.009*Math.sin(U0*11+tt)-.046*Et)+yt*(.02-.08*tt*tt))*ft+H0*(.042-.018*at)*(1-Yt),[te,Kt]=r0(Ot,U0,Xt);I0.setXYZ(O0,te,Tt,Kt)}R0.computeVertexNormals(),y.push(R0);const T0=gt(22862544),_0=gt(22862555);for(let O0=0;O0<I0.count;O0+=3){A0.setFromAttributeAndIndices(I0,O0,O0+1,O0+2),A0.getNormal(t0);const mt=-t0.x*Ot.cx-t0.z*Ot.cz,tt=Math.max(0,mt,t0.y*.36),ft=Math.floor(1990*Math.sqrt(T)*A0.getArea()*tt+T0());for(let U0=0;U0<ft;U0++){f0.lerpVectors(Q,$,T0()).lerp(a0,1-Math.sqrt(T0()));const[H0,at]=kt(Ot,f0.x,f0.z);if(f0.y<.865)continue;const yt=ee.smoothstep(H0,3.82,4.49),Et=P(T0,.042,.067)+yt*P(T0,.009,.032),Bt=Math.min(Et,.88*(5.02-H0),.88*(at-.922));if(Bt<.029)continue;P0.set(0,1,0),Math.abs(t0.y)>.94&&P0.set(1,0,0),P0.cross(t0).normalize().applyAxisAngle(t0,T0()*6.28),c0.copy(P0).addScaledVector(t0,P(T0,.36,1.12)),c0.y+=P(T0,-.17,.56),c0.normalize(),K0.crossVectors(c0,t0).normalize().applyAxisAngle(c0,P(T0,-.58,.58)),D0.makeBasis(K0,c0,F0.crossVectors(K0,c0)),D0.scale(F0.setScalar(Bt)).setPosition(f0);const Tt=ee.smoothstep(f0.y,.86,1.45),Yt=ee.smoothstep(H0+.055*Math.sin(18*f0.y),4.13,4.97),Wt=Ht(T0,T0()<.81-.19*yt?2:0);Wt.r*=1.31+.19*Tt-.09*yt,Wt.b*=.78-.09*Tt+.12*yt,Wt.multiplyScalar((P(T0,.94,1.82)+Tt*.42)*(.8+.2*Tt)*(1-.35*Yt)),f.add(D0,Wt),mt>.55&&_0()<yt*(.13+.32*Yt)*Tt&&(c0.applyAxisAngle(t0,P(_0,1.45,3.17)),K0.crossVectors(c0,t0).normalize(),D0.makeBasis(K0,c0,F0.crossVectors(K0,c0)),D0.scale(F0.setScalar(Bt*P(_0,.72,.98))).setPosition(f0),f.add(D0,Wt.multiplyScalar(P(_0,1.15,1.45))))}}}for(const j of[-1,1]){const B=r0(Ne,-.3,j*1.6),J=r0(Ne,-3.7,j*1.6);b0(...B,...J,j>0?1.1:.74,.68)}b0(Zt.x0+.6,Zt.z1-.55,Zt.x1-2.2,Zt.z1-.55,.85,.7),b0(Zt.x0+.5,Zt.z0+.8,Zt.x0+.5,Zt.z1-2.6,.95,.7),b0(Zt.x0+1.2,Zt.z0+.5,Zt.x1-3,Zt.z0+.5,.8,.6);{const j=Math.round(9e3*T);for(let B=0;B<j;B++){const J=P(c,Zt.x0+.9,Zt.x1-.3),Q=P(c,Zt.z0+.9,Zt.z1-1);if(fc(J,Q))continue;const $=new Dt(P(c,.05,.1),P(c,.12,.2),P(c,.025,.045));Ct(b,J,0,Q,P(c,-.35,.35),c()*6.3,P(c,-.3,.3),P(c,.06,.11),$)}}for(const j of Oc.trees.slice(1)){const[B,J]=j.point;I(B,0,J,B,j.trunk+.54,J,.065,.04),q(B,j.trunk+j.crownHeight/2,J,j.crown/2,960,1,i,.076),D.push({x:B,z:J,r:.15})}for(const j of Bn.cypresses)dt(j.at[0],j.at[1],j.height);for(const j of ms.planters){const B=j.id===Bn.lamp.bed?Q0(!0):void 0,J=(j.o[0]+j.o[1])/2;b0(...r0(Fe,j.s[0],J),...r0(Fe,j.s[1],J),j.planting.height,.34);for(let Q=j.s[0]+.2;Q<j.s[1];Q+=.37){const[$,a0]=r0(Fe,Q,J),t0=j.id==="elena-south-east-bed-mouth"&&Q<1.8,c0=P(B0,1.14,1.38);q($,t0?c0-.075:c0,a0,t0?.159:.245,126,0,i,.068,{col:()=>new Dt(.85,.15,.025),frac:.12,sc:m,size:.044})}B==null||B()}{const j=gt(23302358),B=gt(23302367),J=new Qo(2,2,2,32,10,4).toNonIndexed(),Q=J.getAttribute("position");for(let U0=0;U0<Q.count;U0++){const H0=Q.getX(U0),at=Q.getY(U0),yt=Q.getZ(U0),Et=1-ee.smoothstep(H0,-1,-.72),Bt=ee.smoothstep(at,.38,1),Tt=3.51+1.64*H0+Et*.07*yt*yt-.035*(1-Et)*Bt,Wt=.097+(1.28-.94*Et+.042*Math.cos(6*Tt+yt)+.026*Math.sin(15*Tt)-.042*yt*yt-.097)*(.5+.5*at),Xt=ee.smoothstep(Wt,.16,.39),te=.012*Math.sin(11*Tt+5*at),Kt=-1.125+.072*yt+Xt*(.041-.014*Bt+te+yt*(.047-.021*Bt-.021*Et)),[ne,he]=r0(Fe,Tt,Kt);Q.setXYZ(U0,ne,Wt,he)}J.computeVertexNormals(),y.push(J);const $=new cn,a0=new s0,t0=new s0;for(let U0=0;U0<Q.count;U0+=3){$.setFromAttributeAndIndices(Q,U0,U0+1,U0+2),$.getNormal(a0);const H0=a0.x*Fe.cx+a0.z*Fe.cz,at=Math.max(H0,Math.abs(a0.x*Fe.ax+a0.z*Fe.az),a0.y,0),yt=Math.floor($.getArea()*at*2130*Math.sqrt(T)+j());for(let Et=0;Et<yt;Et++){t0.lerpVectors($.a,$.b,j()).lerp($.c,1-Math.sqrt(j()));const[,Bt]=kt(Fe,t0.x,t0.z),Tt=Math.min(P(j,.052,.085),.87*(Bt+1.222),.87*(t0.y-.153));if(Tt<.036)continue;const Yt=Ht(j,j()<.24?2:0).multiplyScalar(P(j,.86,1.53)+.32*t0.y);if(Ct(f,t0.x,t0.y,t0.z,P(j,.34,2.57),j()*6.28,j()*6.28,Tt,Yt),t0.y>1.13&&H0>.2&&B()<.012)for(let Wt=0;Wt<4;Wt++)Ct(m,t0.x,t0.y,t0.z,B()*6,Wt*2.4,B()*6,.036,new Dt(.87,.081,.018))}}const c0=gt(23302196),P0=Bn.lamp,f0=p.geo.getAttribute("position");for(const[U0,H0,at]of[[1.076,-1.134,.18],[1.19,-1.108,.27],[1.29,-1.148,.14],[1.71,-1.124,.22],[1.832,-1.123,.32],[1.97,-1.095,.21]])for(let yt=0;yt<46;yt++){const[Et,Bt]=r0(Fe,U0+P(c0,-.036,.036),H0+P(c0,-.018,.018)),Tt=P(c0,.54,1.18)*at;Ls.set(-P(c0,.16,1.08),2.4*yt,P(c0,-.3,.3),"YXZ"),ns.compose(y1.set(Et,.104,Bt),Cs.setFromEuler(Ls),ss.setScalar(Tt));let Yt=!0;for(let Wt=0;Wt<f0.count;Wt++){t0.fromBufferAttribute(f0,Wt).applyMatrix4(ns);const[Xt,te]=kt(Fe,t0.x,t0.z),Kt=.094*Tt*Math.abs(f0.getY(Wt));if(te-Kt<-1.239||te+Kt>-.856||Math.hypot(Xt-P0.s,te-P0.o)<.096+Kt||t0.y-Kt<.168&&(Xt-Kt<.982||te-Kt<-1.218||te+Kt>-1.032)){Yt=!1;break}}Yt&&p.add(ns,Ht(c0,2).multiplyScalar(P(c0,.71,1.85)))}const D0=gt(2265067);for(let U0=0;U0<24;U0++){const[H0,at]=r0(Fe,1.143+P(D0,-.012,.012),-1.541+P(D0,-.012,.012)),yt=P(D0,.19,1.03);Ct(p,H0,-.001,at,-yt,.55+P(D0,-.23,.305),P(D0,-.09,.09),P(D0,.073,.114)+.033*yt,Ht(D0,2).multiplyScalar(P(D0,.82,1.68)))}const K0=(U0,H0,at)=>{const[yt,Et]=r0(Fe,U0,H0);return new s0(yt,at,Et)},F0=gt(22872330),S0=new s0,u0=(U0,H0,at,yt)=>I(U0.x,U0.y,U0.z,H0.x,H0.y,H0.z,at,yt),A0=[1.848,-1.073,1.288];let R0=K0(1.88,-1.146,.096);for(const[U0,H0,at,yt]of[[1.831,-1.114,.39,.12],[1.879,-1.096,.75,.25],[1.809,-1.112,1.013,.19],[...A0,.41],[1.761,-1.031,1.552,.17],[1.923,-1.079,1.758,.26]]){const Et=K0(U0,H0,at);u0(R0,Et,.015,.011),R0=Et;for(let Bt=0;Bt<4;Bt++){const Tt=U0-yt*(1-.45*Bt),Yt=Bt===0?-.963:P(F0,-1.09,-.976),Wt=K0(Tt,Yt,at+P(F0,-.075,.156));u0(Et,Wt,.007,.003);for(let Xt=0;Xt<Math.round(48*T);Xt++)S0.lerpVectors(Et,Wt,F0()),Ct(i,S0.x,S0.y,S0.z,F0()*3,2.4*Xt,F0()*6,P(F0,.038,.081),Ht(F0).multiplyScalar(P(F0,.92,1.64)));if(Bt===0&&(at<.4||at>1.2))for(let Xt=0;Xt<9;Xt++)S0.lerpVectors(Et,Wt,P(F0,.7,1)),Ct(m,S0.x,S0.y,S0.z,2.4*Xt,F0()*6,F0()*6,P(F0,.023,.043),new Dt(.92,P(F0,.035,.14),.012))}}const I0=gt(22872358),T0=(U0,H0,at,yt=1)=>{const Et=new s0,Bt=new s0,Tt=new s0,Yt=new s0,Wt=new s0,Xt=new Xe;let te=I0()*Math.PI;for(const[Kt,ne,he]of H0){const me=K0(Kt,ne,he);u0(U0,me,at,.76*at),at*=.76,Et.subVectors(me,U0).normalize();const fe=.011/(T*U0.distanceTo(me));for(let we=fe*I0();we<1;we+=fe*P(I0,.49,1.69)){S0.lerpVectors(U0,me,we),te+=P(I0,.88,2.18),Bt.set(0,1,0),Math.abs(Et.y)>.93&&Bt.set(1,0,0),Bt.cross(Et).normalize().applyAxisAngle(Et,te);const oo=yt*P(I0,.039,.067)*(.83+Math.min(.25,55*at));for(const Po of[-1,1]){Tt.copy(Bt).multiplyScalar(Po).applyAxisAngle(Et,P(I0,-.35,.35)),Tt.addScaledVector(Et,P(I0,.16,.85)),Tt.y+=P(I0,-.24,.42),Tt.normalize(),Yt.crossVectors(Tt,Et).normalize().applyAxisAngle(Tt,P(I0,-.89,.89)),Xt.makeBasis(Yt,Tt,Wt.crossVectors(Yt,Tt)),Xt.scale(Wt.setScalar(oo*P(I0,.72,1.07))).setPosition(S0);const an=Ht(I0,I0()<.3?2:0).multiplyScalar(P(I0,.79,1.53));i.add(Xt,an)}}U0=me}return U0},_0=T0(K0(...A0),[[1.807,-1.274,1.372],[1.752,-1.483,1.318],[1.672,-1.627,1.263]],.008),O0=T0(_0,[[1.559,-1.551,1.168],[1.561,-1.464,1.029]],.005),mt=T0(_0,[[1.713,-1.636,1.093],[1.672,-1.616,.925]],.003);T0(O0,[[1.511,-1.397,.958],[1.423,-1.367,.892]],.003),T0(O0,[[1.559,-1.566,.907],[1.574,-1.533,.734]],.003);const tt=T0(K0(1.831,-1.114,.39),[[1.697,-1.119,.305],[1.618,-1.235,.352],[1.575,-1.316,.344],[1.479,-1.335,.314]],.006,.68),ft=T0(tt,[[1.323,-1.29,.289],[1.217,-1.283,.34]],.004);T0(tt,[[1.409,-1.422,.364],[1.295,-1.478,.298]],.003),T0(tt,[[1.606,-1.394,.396],[1.571,-1.411,.471]],.003),T0(ft,[[1.113,-1.236,.287],[1.067,-1.141,.277]],.003),T0(ft,[[1.177,-1.403,.337],[1.119,-1.488,.279]],.003),T0(ft,[[1.265,-1.169,.366],[1.319,-1.109,.313]],.003),T0(mt,[[1.686,-1.629,.821],[1.727,-1.606,.666]],.002),T0(mt,[[1.554,-1.54,.793],[1.531,-1.454,.692]],.002)}for(const j of ga){const[B,J,Q,$]=j;for(let a0=0;a0<3800*T;a0++){const t0=c(),c0=c(),P0=A0=>(1-c0)*(B[A0]+(J[A0]-B[A0])*t0)+c0*($[A0]+(Q[A0]-$[A0])*t0),f0=P0(0),D0=P0(1),K0=P(c,-.38,.38),F0=c()*6.28,S0=P(c,.035,.076),u0=Ht(c,2);Math.hypot(f0+154.68,D0-61.42)<.445||Ct(b,f0,.098,D0,K0,F0,0,S0,u0)}}{const j=gt(23422539);for(let B=0;B<3;B++){const J=B*2.4;for(let Q=0;Q<5;Q++){const $=J+P(j,-.35,.39),a0=.094+.016*Q+P(j,-.007,.007),t0=new Ho(1,0);t0.scale(P(j,.013,.027),P(j,.007,.014),P(j,.021,.043)),t0.rotateY($+P(j,-.82,.82)),t0.translate(ht+a0*Math.sin($),.095,Y0+a0*Math.cos($)),x.push(t0)}}for(let B=0;B<37;B++){const J=j()*Math.PI*2,Q=P(j,.137,.257),$=ht+Q*Math.sin(J),a0=Y0+Q*Math.cos(J),t0=j()<.39,c0=Math.floor(P(j,3,8));for(let P0=0;P0<c0;P0++){const f0=t0?new Dt(.29,.19,.058):Ht(j,2),D0=P(j,.022,.047);Ls.set(P(j,.43,1.26),J+P0*2.4,P(j,-.21,.21),"YXZ"),y1.set($+P(j,-.009,.009),.097,a0+P(j,-.009,.009)),ss.set(D0*P(j,1.55,2.65),D0,D0),b.add(ns.compose(y1,Cs.setFromEuler(Ls),ss),f0.multiplyScalar(P(j,.61,1.32)))}}}for(const j of[-1,1]){const[B,J]=r0(Te,-1.55,j*1.34);for(let a0=0;a0<24;a0++)Ct(d,B,Qt+.08,J,-P(B0,.14,.83),a0*2.4,0,P(B0,.65,1.42),Ht(B0,0));const[Q,$]=r0(Te,Mo-1.65,j*.83);v.obox(Q,$,1,0,.013,.013,2.82,3.46),q(Q,2.78,$,.36,325,1,i,.075);for(let a0=0;a0<6;a0++){const t0=a0*2.39;for(let c0=0;c0<11;c0++)Ct(i,Q+Math.cos(t0)*.22,2.73-c0*.05,$+Math.sin(t0)*.22,2.1,t0+c0,0,.135,Ht(B0,0))}}nt(-122.57,81.95,7.1),It(-138.07,82.45,4.3,2.2,!0),It(-142.07,86.45,5.7,3.4,!1),It(-139.07,98.45,5.5,2.6,!1);for(const[j,B]of[[-138.53,90.98],[-138,92.04],[-137.45,93.42]])n0(j,B,2.6);b0(-137.88,92.2,-134.84,98.71,1.44,.8);for(let j=0;j<32;j++){const B=j/32,J=-138.39+B*3.68,Q=90.36+B*8.22;q(J,P(B0,1.27,1.48),Q,P(B0,.21,.32),90,1,i,.085,{col:()=>new Dt(.71,.024,.04),frac:.085,sc:m,size:.057})}b0(-134.96,98.59,-136.61,99.59,1.42,.66);for(let j=0;j<9;j++)q(-134.95-j*.2,1.37,98.66+j*.12,.235,80,1,i,.08,{col:()=>new Dt(.71,.024,.04),frac:.09,sc:m,size:.055});const j0=Q0();b0(-135.95,83.3,-125,82.1,1.15,.65),b0(-124.9,82.1,-118.3,83.5,1.14,.69),j0(),b0(-118.2,86.22,-117.1,93.57,1.04,.85),b0(-118.6,94.7,-127.7,100.67,.87,.62,.74);for(const[j,B]of[[-123.85,81.3],[-121.22,81.9],[-118.35,87.51],[-118.17,88.23]])n0(j,B,2.38);It(-112.4,84.9,5.7,3.3,!1),nt(-111.8,89.3,8.7),dt(-115.2,86.8,5.4);const Z0=gt(23612202);for(const j of[-1,1]){const B=(t0,c0,P0)=>{const[f0,D0]=r0(Mt,$e.a0+t0,j*c0);return[f0,bt+P0,D0]},J=B(.58,1.18,0),Q=B(.26,1.09,1.19),$=B(.205,.99,2.28);I(...J,...Q,.031,.019),I(...Q,...$,.019,.013);const a0=j>0?6:3;for(let t0=0;t0<a0;t0++){const c0=.24+.77*t0/(a0-1),P0=j>0&&(t0===2||t0===4||t0===5),f0=B(.095,c0+.08,2.47+Z0()*.055),D0=B(-.21,c0,P0?2.74+Z0()*.26:2.45+Z0()*.12);I(...$,...f0,.01,.007),I(...f0,...D0,.007,.004);const K0=B(-.25,c0-.08,D0[1]-bt-.16);I(...D0,...K0,.004,.002);for(const[F0,S0]of[[f0,D0],[D0,K0]])for(let u0=0;u0<29*T;u0++){const A0=Z0(),R0=F0[0]+A0*(S0[0]-F0[0]),I0=F0[1]+A0*(S0[1]-F0[1]),T0=F0[2]+A0*(S0[2]-F0[2]);Ct(i,R0,I0,T0,Z0()*3,u0*2.4,Z0()*6,P(Z0,.064,.125),Ht(Z0,1).multiplyScalar(P(Z0,.78,1.68))),P0&&u0%4===0&&Ct(u,R0,I0,T0,Z0()*6,Z0()*6,Z0()*6,.078,rn(Z0))}}}const J0=gt(2361),Gt=(j,B,J=.065)=>{const[Q,$]=r0(Mt,$e.a1-J,j);return[Q,bt+B,$]},Se=Gt(-.74,.65),ze=Gt(-.49,1.06);I(...Gt(-1.09,0,.2),...Se,.026,.018),I(...Se,...ze,.018,.012);for(const j of[-.96,-.69,-.38,-.16,.31,.72,.94]){const B=Gt(j*.78-.13,P(J0,1.43,1.89)),J=Gt(j,P(J0,1.94,2.24),.1);I(...ze,...B,.008,.005),I(...B,...J,.005,.002);for(let Q=0;Q<42*T;Q++){const $=J0(),a0=B[0]+$*(J[0]-B[0]),t0=B[1]+$*(J[1]-B[1]),c0=B[2]+$*(J[2]-B[2]);Ct(i,a0,t0,c0,J0()*3,Q*2.4,J0()*6,P(J0,.055,.098),Ht(J0,1))}}const ie=(j,B,J,Q,$,a0,t0)=>{const c0=B<0||j<0,P0=c0?.138:.385,f0=gt(t0),D0=new Ho(1,3),K0=D0.getAttribute("position"),F0=R0=>Math.sign(R0)*Math.pow(Math.abs(R0),c0?.47:.86),S0=P0+$*.42;for(let R0=0;R0<K0.count;R0++){const I0=K0.getX(R0),T0=K0.getY(R0),_0=K0.getZ(R0),O0=Math.sin(8*I0+4*T0+12*_0+t0),mt=B+Q*F0(_0),[tt,ft]=r0(w0,-j+J*F0(I0)+.0101*mt,mt);K0.setXYZ(R0,tt,S0+$*F0(T0)*(.58+.045*O0),ft)}D0.computeVertexNormals(),y.push(D0);const u0=new s0,A0=new s0;for(let R0=0;R0<a0*T;R0++){const I0=3*Math.floor(f0()*K0.count/3);if(u0.fromBufferAttribute(K0,I0).lerp(A0.fromBufferAttribute(K0,I0+1),f0()),u0.lerp(A0.fromBufferAttribute(K0,I0+2),1-Math.sqrt(f0())),u0.y<(c0?.198:P0+.004))continue;const T0=ee.smoothstep(u0.y,S0,P0+$),_0=Ht(f0,1).multiplyScalar(P(f0,.65,1.28)+.46*T0);c0||_0.multiplyScalar(.68),_0.r*=1.18+.3*T0,Ct(f,u0.x,u0.y,u0.z,P(f0,.25,1.82),R0*2.4,f0()*6.28,P(f0,.036,c0?.063:.074),_0)}};ie(1.128,-1.347,.162,.382,.235,2950,28001),ie(1.38,-1.128,.205,.161,.224,1820,28002),ie(1.17,1.27,.16,.22,.13,400,29671),ie(1.46,1.55,.21,.18,.16,460,29672),ie(1.23,1.91,.19,.22,.19,510,29673);for(const[j,[B,J,Q,$]]of[[-1.33,.28,.121,.214],[-.94,.225,.133,.228],[-.55,.3,.141,.239],[-.09,.29,.117,.217],[.32,.23,.129,.215],[.77,.32,.134,.225],[1.27,.32,.12,.205]].entries())ie(-1.15,B,Q,J,$,610,21970+j);const Rt=gt(2197),Ut=gt(2799),re=[],de=(j,B,J)=>{const[Q,$]=r0(w0,j+.0101*B,B);return new s0(Q,J,$)},Pe=(j,B,J)=>{I(j.x,j.y,j.z,B.x,B.y,B.z,J?.005:.009,.002,J?M:re);const Q=new s0,$=Math.round((J?16:24)*T);for(let a0=0;a0<$;a0++){Q.lerpVectors(j,B,.09+.91*(a0+1)/$);const t0=J?P(Ut,.22,1.44):P(Ut,1.32,2.68),c0=J?P(Ut,.031,.068):P(Ut,.075,.148),P0=Ht(Ut,1).multiplyScalar(P(Ut,.54,1.26));J?P0.multiply(new Dt(1.74,1.11,1.44)):P0.multiply(new Dt(1.48,1.23,1.06)),Ct(J?f:i,Q.x,Q.y,Q.z,t0,2.4*a0,Ut()*6.28,c0,P0)}};for(let j=0;j<28;j++){const B=-1.53+j*.112,J=de(1.15,B,.115),Q=de(P(Rt,1.1,1.19),B,P(Rt,.19,.28));I(J.x,J.y,J.z,Q.x,Q.y,Q.z,.014,.009);for(let $=0;$<6;$++){const a0=de(P(Rt,1.01,1.3),B+P(Rt,-.096,.096),P(Rt,.34,.43)+.027*Math.cos(j*.45));Pe(Q,a0,!0)}}const Ee=j=>e0(j.map(([B,J,Q,$])=>{const a0=de(B,J,Q),[t0,c0]=kt(Mt,a0.x,a0.z);return[t0,c0,Q,$]}),re),De=[Ee([[1.612,-.787,.085,.092],[1.607,-.796,.138,.085],[1.586,-.814,.235,.062],[1.594,-.846,.36,.057],[1.57,-.87,.62,.05],[1.55,-.76,1.07,.056],[1.61,-.89,1.38,.036],[1.64,-1.23,1.57,.021],[1.59,-1.55,1.66,.009]]),Ee([[1.628,-.965,.09,.063],[1.632,-.974,.138,.058],[1.65,-.976,.217,.044],[1.643,-1.002,.33,.041],[1.65,-1.01,.48,.039],[1.62,-.84,.91,.042],[1.59,-.62,1.24,.037],[1.64,-.21,1.42,.028],[1.62,.36,1.29,.019],[1.66,.85,1.59,.014],[1.61,1.29,1.51,.007]])];Ee([[1.58,-.82,.27,.018],[1.529,-.78,.163,.029],[1.45,-.74,.113,.008]]),Ee([[1.59,-.82,.238,.016],[1.627,-.727,.149,.022],[1.66,-.66,.108,.006]]),Ee([[1.65,-.986,.231,.012],[1.594,-1.033,.154,.022],[1.519,-1.062,.108,.007]]),Ee([[1.65,-.977,.207,.014],[1.701,-.948,.15,.019],[1.744,-.92,.106,.006]]);const Ze=gt(21972799);for(const[j,B]of De.entries()){const J=j===0?11:31;for(let Q=0;Q<J;Q++){const $=B.getPointAt((j===0?.59:.38)+(j===0?.41:.62)*Q/(J-1)),[a0,t0]=kt(w0,$.x,$.z),c0=de(P(Rt,1.38,1.66),t0+P(Rt,-.13,.13),$.y+P(Rt,-.33,.26));Pe($,c0,!1);const P0=$.clone().lerp(c0,.64);Pe(P0,de(a0-.0101*t0-.12,t0+P(Rt,-.16,.16),c0.y+.14),!1);const f0=2+Math.floor(4*Ze());for(let D0=0;D0<f0;D0++){const K0=$.clone().lerp(c0,P(Ze,.22,.98)),F0=de(P(Ze,1.26,1.62),t0+P(Ze,-.12,.12),K0.y+P(Ze,-.23,.09));Pe(K0,F0,!1)}}}{const j=ea.walls.find(S0=>S0.id===Bn.sign.wall),[B,J]=j.points,Q=Jt(B,[J[0]-B[0],J[1]-B[1]]),$=(S0,u0,A0)=>{const[R0,I0]=r0(Q,S0,-j.thickness/2-A0);return new s0(R0,u0,I0)},a0=gt(23422286),t0=gt(22862342),c0=(S0,u0,A0,R0,I0)=>{I(S0.x,S0.y,S0.z,u0.x,u0.y,u0.z,A0,R0);const T0=new s0;for(let _0=0;_0<Math.round(I0*T);_0++){T0.lerpVectors(S0,u0,a0());const O0=Ht(a0,1).multiplyScalar(P(a0,.85,1.72));Ct(i,T0.x,T0.y,T0.z,P(a0,.44,2.62),_0*2.4,P(a0,-.8,.8),P(a0,.041,.083),O0)}},P0=$(1.76,.064,.29),f0=$(1.65,.52,.139),D0=$(1.71,.93,.115),K0=$(1.44,1.34,.136);c0(P0,f0,.026,.019,8),c0(f0,D0,.019,.014,16),c0(D0,K0,.014,.009,25);const F0=[[K0,[[1.18,1.42],[.92,1.38],[.66,1.49],[.46,1.51],[.26,1.43]]],[K0,[[1.23,1.24],[.95,1.3],[.62,1.25],[.41,1.18],[.22,1.08]]],[D0,[[1.35,.84],[1.12,.87],[.92,.76],[.58,.69]]],[f0,[[1.42,.62],[1.15,.6],[.94,.52]]]];for(const[S0,u0]of F0){let A0=S0;for(const[R0,[I0,T0]]of u0.entries()){const _0=$(I0,T0,P(a0,.11,.195));c0(A0,_0,.009-.0014*R0,.006-.001*R0,R0===0?19:10);const O0=$(I0+.04,T0+P(a0,-.07,.054),P(a0,.2,.26));c0(_0,O0,.003,.001,12);const mt=T0>1?5:3;for(let tt=0;tt<mt;tt++){const ft=A0.clone().lerp(_0,(tt+.5)/mt),[U0]=kt(Q,ft.x,ft.z),H0=$(U0+P(t0,-.035,.075),Math.min(1.51,ft.y+P(t0,-.108,.072)),P(t0,.206,.312));c0(ft,H0,.003,.001,29)}A0=_0}}for(let S0=0;S0<52;S0++){const u0=$(P(a0,1.42,1.95),.07,P(a0,.255,.36)),A0=$(P(a0,1.16,2.17),P(a0,.24,.56),P(a0,.15,.56));c0(u0,A0,.007,.002,23)}}{const j=gt(228719),B=gt(228759),J=new Ho(1,2),Q=J.getAttribute("position"),$=S0=>Math.sign(S0)*Math.pow(Math.abs(S0),.65);for(let S0=0;S0<Q.count;S0++){const u0=$(Q.getX(S0)),A0=$(Q.getY(S0)),R0=$(Q.getZ(S0)),[I0,T0]=r0(L0,-1.014+.29*u0,-.952+.052*R0),_0=.348-.045*u0+.014*Math.sin(7*u0+3*R0);Q.setXYZ(S0,I0,.052+(.5+.5*A0)*(_0-.052),T0)}J.computeVertexNormals(),y.push(J);for(const[S0,u0]of[[-.756,.304],[-.851,.337],[-1.024,.356],[-1.149,.378],[-1.26,.37]])for(let A0=0;A0<9;A0++){const[R0,I0]=r0(L0,S0+P(j,-.021,.021),P(j,-.974,-.935)),T0=A0%3-1,[_0,O0]=r0(L0,S0+P(j,-.038,.043),-.948+T0*.047+P(j,-.013,.013)),mt=u0+P(j,-.032,.023)-.022*Math.abs(T0);I(R0,0,I0,_0,mt,O0,.003,.001);for(let tt=0;tt<3;tt++)Ct(i,_0,mt,O0,P(j,.46,1.37),A0*1.84+tt*2.14,P(j,-.49,.49),P(j,.029,.048),Ht(j,2))}const a0=new cn,t0=new s0,c0=new s0,P0=new s0,f0=new s0,D0=new s0,K0=new Xe,F0=gt(228764);for(let S0=0;S0<Q.count;S0+=3){a0.setFromAttributeAndIndices(Q,S0,S0+1,S0+2).getNormal(c0);const u0=-c0.x*L0.cx-c0.z*L0.cz,A0=c0.x*L0.ax+c0.z*L0.az,R0=Math.max(.09,u0,-A0,.87*c0.y),I0=Math.floor(5400*Math.sqrt(T)*a0.getArea()*R0+B());for(let T0=0;T0<I0;T0++){t0.lerpVectors(a0.a,a0.b,B()).lerp(a0.c,1-Math.sqrt(B()));const _0=t0.y<.177;if(_0&&(t0.y<.074||u0<.15))continue;const O0=_0?F0:B;P0.set(0,1,0),Math.abs(c0.y)>.95&&P0.set(1,0,0),P0.cross(c0).normalize().applyAxisAngle(c0,O0()*6.28).addScaledVector(c0,P(O0,.29,.96)).normalize(),f0.crossVectors(P0,c0).normalize().applyAxisAngle(P0,P(O0,-.64,.64)),K0.makeBasis(f0,P0,D0.crossVectors(f0,P0));const[mt,tt]=kt(L0,t0.x,t0.z),ft=Math.min(P(O0,.037,.059),.88*(mt+1.356),.88*(-.818-tt)),U0=Ht(O0,2).multiplyScalar(P(O0,.65,1.31)+.48*ee.smoothstep(t0.y,.21,.39));U0.r*=1.23,U0.b*=.63,i.add(K0.scale(D0.setScalar(ft)).setPosition(t0),U0)}}}{const j=gt(23582367),B=gt(21962245),J=(u0,A0,R0)=>{const[I0,T0]=r0(L0,u0,A0);return new s0(I0,R0,T0)},Q=u0=>{e0(u0.map(([T0,_0,O0,mt])=>{const[tt,ft]=kt(Mt,...r0(L0,T0,_0));return[tt,ft,O0,mt]}),re);const[A0,R0,I0]=u0[u0.length-1];return J(A0,R0,I0)},$=(u0,A0,R0,I0)=>I(u0.x,u0.y,u0.z,A0.x,A0.y,A0.z,R0,I0,re);Q([[-1.35,.53,-.035,.072],[-1.354,.54,.18,.052],[-1.39,.49,.85,.043],[-1.36,.56,1.45,.038],[-1.45,.55,2.12,.045]]);const a0=Q([[-1.45,.55,2.12,.036],[-1.33,.56,2.36,.029],[-1.05,.47,2.66,.021]]),t0=Q([[-1.45,.55,2.12,.038],[-1.59,.63,2.43,.03],[-1.82,.65,2.85,.021]]),c0=Q([[-1.45,.55,2.12,.029],[-1.41,.67,2.53,.023],[-1.53,.87,3.08,.016]]),P0=[[a0,-.862,.51,2.72],[a0,-.96,.73,2.98],[a0,-1.18,.64,3.18],[a0,-1.29,.91,2.92],[a0,-1.33,.37,3.14],[c0,-1.13,1.09,3.22],[c0,-1.39,.82,3.435],[c0,-1.63,.51,3.43],[c0,-1.71,1.1,3.16],[c0,-1.89,.81,3.448],[t0,-1.66,.56,2.81],[t0,-1.93,.42,3.15],[t0,-2.18,.59,3.01],[t0,-2.12,.88,3.31],[t0,-2.02,1.09,2.94],[t0,-1.99,.56,2.76],[a0,-1.21,.65,2.635],[c0,-1.66,.69,3.2],[t0,-1.99,.59,3.3]],f0=new s0;for(const[u0,A0,R0,I0]of P0){const T0=J(A0,R0,I0);$(u0,T0,P(j,.009,.015),.006);for(let _0=0;_0<12;_0++){const O0=_0*2.4+P(j,-.44,.44),mt=P(j,.072,.213),tt=u0.clone().lerp(T0,P(j,.26,.98)),ft=I0+P(j,-.12,.186),U0=Math.max(Math.min(ft,tt.y)<2.98?.444:.22,R0+mt*Math.cos(O0)),H0=J(A0+mt*Math.sin(O0),U0,ft);$(tt,H0,.004,.002);const at=ee.smoothstep(ft,2.68,3.49),yt=Math.round(42*T);for(let Et=0;Et<yt;Et++){const Bt=Math.sqrt((Et+B())/yt);f0.lerpVectors(tt,H0,Bt);const Tt=at*Bt,Yt=Ht(B,B()<.39+.61*Tt?2:1).multiplyScalar(P(B,.73,1.48)+Tt*1.17);Yt.r*=1.05+.51*Tt,Ct(i,f0.x,f0.y,f0.z,P(B,.38,2.65)-.29*Tt,O0+2.4*Et,B()*6.28,P(B,.05,.091),Yt)}}}const D0=J(-1.64,.36,3.124),K0=J(-1.48,-.05,3.018),F0=J(-1.454,-.247,2.862);$(c0,D0,.014,.011),$(D0,K0,.011,.009),$(K0,F0,.009,.008);const S0=gt(21962248);for(const[u0,A0,R0,I0]of[[-1.21,-.246,2.775,.159],[-1.336,-.291,2.563,.142],[-1.634,-.258,2.649,.148],[-1.716,-.274,2.761,.142],[-1.153,-.264,2.647,.114],[-1.544,-.234,2.777,.166]]){const T0=J(u0,A0,R0);$(F0,T0,.007,.004);for(let _0=0;_0<7;_0++){const O0=2.4*_0,mt=F0.clone().lerp(T0,P(S0,.31,.98)),tt=J(u0+I0*Math.cos(O0),A0+.038*Math.sin(O0),R0+P(S0,-.107,.073));$(mt,tt,.003,.0015);const ft=Math.round(34*T);for(let U0=0;U0<ft;U0++){f0.lerpVectors(mt,tt,Math.sqrt((U0+S0())/ft));const H0=Ht(S0,S0()<.39?2:1).multiplyScalar(P(S0,.73,1.48));Ct(i,f0.x,f0.y,f0.z,P(S0,.87,2.73),O0+U0*2.4,S0()*6.28,P(S0,.043,.079),H0)}}}}{const j=gt(21962287),B=gt(22872197),J=(F0,S0,u0)=>{const[A0,R0]=r0(L0,F0,-u0);return new s0(A0,S0,R0)},Q=(F0,S0,u0,A0)=>I(F0.x,F0.y,F0.z,S0.x,S0.y,S0.z,u0,A0),$=J(1.13,.31,.34),a0=J(1.19,1.39,.27),t0=J(1.04,1.67,.236),c0=J(.82,2.08,.268);Q($,a0,.032,.022),Q(a0,t0,.022,.016),Q(t0,c0,.016,.011);const P0=[[c0,[[.73,2.39],[.54,2.61],[.31,2.68],[.09,2.63],[-.12,2.73],[-.39,2.67]]],[c0,[[.93,2.33],[1.19,2.46],[1.43,2.52],[1.77,2.41]]],[t0,[[.81,1.92],[.69,1.86],[.65,1.61]]],[a0,[[1.41,1.63],[1.55,1.84],[1.84,1.98]]],[c0,[[.66,2.21],[.565,2.06],[.57,1.9],[.61,1.76]]],[c0,[[.76,2.33],[.62,2.51],[.37,2.58],[.06,2.58],[-.28,2.6],[-.63,2.49]]],[t0,[[1.32,1.84],[1.55,2.04],[1.71,2.16],[1.96,2.07]]]];for(const[F0,S0]of P0){let u0=F0;for(const[A0,[R0,I0]]of S0.entries()){const T0=J(R0,I0,P(j,.295,.359));Q(u0,T0,.011-.0015*A0,.009-.0014*A0);const _0=I0>2.3?10:4;for(let O0=0;O0<_0;O0++){const mt=u0.clone().lerp(T0,(O0+.5)/_0),tt=J(R0+P(j,-.018,.098),I0+P(j,Math.abs(R0)<.46?-.01:-.075,.132),P(j,.326,.459));Q(mt,tt,.004,.0018);const ft=new s0;for(let H0=0;H0<Math.round(9*T);H0++)ft.lerpVectors(mt,tt,B()),Ct(i,ft.x,ft.y,ft.z,P(B,.42,2.41),H0*2.4,B()*6.28,P(B,.048,.103),Ht(B,1));if(O0%4===0)continue;const U0=rn(B);for(let H0=0;H0<Math.round(13*T);H0++)ft.lerpVectors(mt,tt,P(B,.42,1)),Ct(u,ft.x,ft.y,ft.z,B()*6,B()*6,B()*6,P(B,.027,.059),U0.clone().multiplyScalar(P(B,.65,1.34)))}u0=T0}}const f0=gt(228741),D0=gt(219641),K0=[[c0,[[.71,2.27],[.53,2.48],[.29,2.58],[.03,2.63],[-.24,2.57],[-.48,2.55],[-.67,2.61],[-.86,2.49],[-1.03,2.34]]],[c0,[[1.02,2.24],[1.29,2.27],[1.53,2.41],[1.84,2.31]]],[t0,[[1.22,1.88],[1.44,2.11],[1.78,2.18]]],[t0,[[.87,1.78],[1.03,2.02],[1.26,2.16],[1.53,2.12]]],[c0,[[.96,2.31],[.88,2.56],[.69,2.62],[.47,2.65],[.24,2.68],[.014,2.59],[-.18,2.67],[-.42,2.65],[-.65,2.54]]],[c0,[[.61,2.34],[.49,2.52],[.23,2.56],[.04,2.57],[-.21,2.55],[-.43,2.56]]],[c0,[[.71,2.27],[.68,2.44],[.88,2.51],[1.07,2.44]]]];for(const[F0,S0]of K0){let u0=F0;for(const[A0,R0]of S0){const I0=J(A0,R0,P(f0,.355,.452));Q(u0,I0,u0===F0?.016:.01,.007);for(let T0=0;T0<8;T0++){const _0=u0.clone().lerp(I0,(T0+.5)/8),[O0]=kt(L0,_0.x,_0.z),mt=P(f0,-.132,.205),tt=J(O0+P(f0,-.094,.094),Math.max(Math.abs(O0)<.6?2.56:0,_0.y+mt),P(f0,.367,.592));Q(_0,tt,.004,.0015);const ft=new s0;for(let U0=0;U0<Math.round(24*T);U0++)ft.lerpVectors(_0,tt,D0()),Ct(i,ft.x,ft.y,ft.z,P(D0,.32,2.7),U0*2.4,D0()*6,P(D0,.046,.091),Ht(D0).multiplyScalar(P(D0,.86,1.72)));if(f0()<.17)for(let U0=0;U0<6;U0++)ft.lerpVectors(_0,tt,P(D0,.7,1)),Ct(u,ft.x,ft.y,ft.z,D0()*6,D0()*6,D0()*6,P(D0,.026,.051),rn(D0))}u0=I0}}}{const j=gt(22872196),B=new Ho(1,7),J=B.getAttribute("position"),Q=u0=>Math.sign(u0)*Math.pow(Math.abs(u0),.58);for(let u0=0;u0<J.count;u0++){const A0=J.getX(u0),R0=J.getY(u0),I0=J.getZ(u0),T0=.014*Math.sin(13*A0+9*I0+8*R0),_0=Q(R0),O0=.068*Math.sin(5*A0+1.7*I0)+.044*Math.cos(8*I0-3*A0),mt=.86+.545*_0+(.5+.5*_0)*O0,tt=ee.smoothstep(_0,-.96,-.08),ft=ee.smoothstep(mt,.427,.62),U0=ft*ee.smoothstep(A0,-.14,.75),H0=1.145+.125*tt+Q(A0)*(.47+.111*tt+T0-.055*_0*_0)+U0*(.269-.062*_0+.026*Math.cos(8*I0+4*R0)),at=-.56-.04*tt+Q(I0)*(.291+.024*tt+T0-.052*_0*_0)-ft*(.042+.029*Math.max(0,-I0))-.026*U0,[yt,Et]=r0(L0,H0,at);J.setXYZ(u0,yt,mt,Et)}B.computeVertexNormals(),y.push(B);const $=new s0,a0=new s0,t0=u0=>{const A0=3*Math.floor(u0()*J.count/3);$.fromBufferAttribute(J,A0).lerp(a0.fromBufferAttribute(J,A0+1),u0()),$.lerp(a0.fromBufferAttribute(J,A0+2),1-Math.sqrt(u0()))};for(let u0=0;u0<Math.round(4900*T);u0++){if(t0(j),$.y<.522)continue;const A0=ee.smoothstep($.y,.34,1.4),R0=Ht(j,2).multiplyScalar(P(j,.75,1.46)+A0*.69);Ct(i,$.x,$.y,$.z,P(j,.12,2.36),u0*2.4,j()*6.28,P(j,.052,.082),R0)}const c0=gt(22872143);for(let u0=0;u0<38;u0++){const A0=.783+.835*(u0+c0())/38,R0=.303*ee.smoothstep(A0,1.4,1.61),[I0,T0]=r0(L0,A0,P(c0,-.909,-.849)),[_0,O0]=r0(L0,A0+R0+P(c0,-.07,.117),P(c0,-.995,-.944)),mt=P(c0,.524,.736),tt=.471;I(I0,.349,T0,I0,tt,T0,.006,.004),I(I0,tt,T0,_0,mt,O0,.004,.002);for(let ft=0;ft<Math.round(37*T);ft++){const U0=c0(),H0=Ht(c0,c0()<.44?2:0).multiplyScalar(P(c0,.82,1.51));Ct(f,I0+U0*(_0-I0),tt+U0*(mt-tt),T0+U0*(O0-T0),P(c0,.31,2.24),ft*2.4,c0()*6,Math.min(.82*(tt+U0*(mt-tt)-.425),P(c0,.043,.079)),H0)}}const P0=gt(25402196),f0=gt(21962286);for(let u0=0;u0<340;u0++){t0(f0);const[A0,R0]=kt(L0,$.x,$.z);if($.y<.76||A0>.89||R0>-.51)continue;const[I0,T0]=r0(L0,Math.max(.592,A0-P(f0,.08,.175)),R0-.066),_0=$.y+P(f0,-.018,.131);I($.x,$.y,$.z,I0,_0,T0,.005,.002);for(let O0=0;O0<Math.round(15*T);O0++){const mt=f0();Ct(f,$.x+(I0-$.x)*mt,$.y+(_0-$.y)*mt,$.z+(T0-$.z)*mt,P(f0,.27,2.1),O0*2.4,f0()*6,P(f0,.045,.073),Ht(f0,2))}if(u0%2)for(let O0=0;O0<5;O0++)Ct(f,I0,_0,T0,f0()*6,O0*2.4,f0()*6,P(f0,.023,.045),Ht(P0,2))}const D0=gt(21962327);for(let u0=0;u0<192;u0++){t0(D0);const[A0,R0]=kt(L0,$.x,$.z);if($.y<.55||R0>-.77&&$.y<1.25)continue;const[I0,T0]=r0(L0,A0+P(D0,-.024,.024),Math.max(-1.023,R0-(R0<-.77?.044:.016))),_0=$.y+P(D0,.012,.061);I($.x,$.y,$.z,I0,_0,T0,.004,.002);const O0=3+Math.floor(D0()*4),mt=R0<-.83&&A0>.89&&_0>.77&&_0<1.24&&(A0>1.58||u0%2===0),tt=Math.abs(A0-.85)<.035&&_0>1.3&&_0<1.4&&R0>-.86&&R0<-.68||Math.abs(A0-1.71)<.08&&_0>1.37&&R0>-.8&&R0<-.71;for(let ft=0;ft<O0;ft++){const U0=P(D0,.68,1.25),H0=mt?new Dt(.49*U0,.63*U0,.99*U0):Ht(P0,2).multiplyScalar(U0);tt&&H0.setRGB(.42*U0,.56*U0,.95*U0),Ct(mt?m:f,I0,_0,T0,P(D0,.15,2.45),ft*2.4+u0,D0()*6.28,P(D0,.021,.044),H0)}}const K0=gt(22872146),F0=new v2,S0=new cn;F0.direction.set(L0.cx,0,L0.cz);for(const[u0,A0]of[[1.84,.6],[1.79,.7],[1.57,.89],[1.41,1.06],[1.32,1.19],[1.24,.994],[1.15,.814],[1.04,1.117],[.96,1.02],[.891,1.093],[.803,.986],[.776,.575]]){const[R0,I0]=r0(L0,u0+P(K0,-.036,.051),-1.12);F0.origin.set(R0,A0-.052,I0);let T0=1/0;for(let tt=0;tt<J.count;tt+=3)S0.setFromAttributeAndIndices(J,tt,tt+1,tt+2),F0.intersectTriangle(S0.a,S0.b,S0.c,!1,a0)&&(T0=Math.min(T0,a0.distanceTo(F0.origin)));if(!Number.isFinite(T0))continue;F0.at(T0,$);const[_0,O0]=r0(L0,u0,P(K0,-1.026,-1.011));I($.x,$.y,$.z,_0,A0,O0,.0038,.002);for(let tt=0;tt<8;tt++){const ft=(tt+K0())*.096,U0=Ht(K0,2).multiplyScalar(P(K0,.83,1.38));Ct(f,$.x+ft*(_0-$.x),$.y+ft*(A0-$.y),$.z+ft*(O0-$.z),P(K0,.33,2.18),tt*2.4,K0()*6,P(K0,.029,.046),U0)}const mt=4+Math.floor(4*K0());for(let tt=0;tt<mt;tt++){const ft=2.4*tt,U0=.025*Math.sqrt(tt/mt),[H0,at]=r0(L0,u0+U0*Math.cos(ft),-1.036),yt=A0+U0*Math.sin(ft);I(_0,A0,O0,H0,yt,at,.0016,.001);const Et=P(K0,.89,1.38);Ct(m,H0,yt,at,P(K0,.69,1.84),P(K0,-.43,1.44),ft,P(K0,.016,.027),new Dt(.46*Et,.61*Et,1.04*Et))}}}{const j=L0,B=gt(21962287),J=gt(2287591),Q=new Ho(1,4),$=Q.getAttribute("position"),a0=A0=>Math.sign(A0)*Math.pow(Math.abs(A0),.66);for(let A0=0;A0<$.count;A0++){const R0=$.getX(A0),I0=$.getY(A0),T0=$.getZ(A0),_0=.018*Math.sin(7*R0+9*T0+5*I0),O0=1-.24*ee.smoothstep(I0,-.36,.91),[mt,tt]=r0(j,-1-.035*I0+a0(R0)*(.251+_0)*O0,-.43+a0(T0)*(.134+_0)*O0);$.setXYZ(A0,mt,.815+a0(I0)*(.462+_0)-.044*R0+.028*T0,tt)}Q.computeVertexNormals(),y.push(Q);const t0=Q.getAttribute("normal"),c0=new s0,P0=new s0,f0=new s0,D0=new s0,K0=new s0,F0=new s0,S0=new Xe,u0=new cn;for(let A0=0;A0<$.count;A0+=3){u0.setFromAttributeAndIndices($,A0,A0+1,A0+2),f0.fromBufferAttribute(t0,A0);const R0=-f0.x*j.cx-f0.z*j.cz,I0=.18+.82*ee.smoothstep(R0,-.45,.68),T0=Math.floor(u0.getArea()*I0*2950*Math.sqrt(T)+B());for(let _0=0;_0<T0;_0++){if(c0.lerpVectors(u0.a,u0.b,B()).lerp(u0.c,1-Math.sqrt(B())),c0.y<.458)continue;D0.set(0,1,0),Math.abs(f0.y)>.94&&D0.set(1,0,0),D0.cross(f0).normalize().applyAxisAngle(f0,B()*Math.PI);const O0=ee.smoothstep(c0.y+P(B,-.108,.108),.68,1.32),mt=ee.smoothstep(.55*f0.y+.36*R0+P(J,-.42,.42),-.25,.93),tt=Ht(B,2).multiplyScalar(P(B,.58,1.12)+.72*mt+.19*O0);tt.r*=1.08+.34*mt,tt.b*=.61,c0.y>1.17&&B()<.1&&tt.setRGB(.37,.13,.036);for(const ft of[-1,1]){K0.copy(D0).multiplyScalar(ft).applyAxisAngle(f0,P(J,-.51,.51)).addScaledVector(f0,P(B,.26,1.08)),K0.y+=P(B,-.27,.31)+.54*O0,K0.normalize(),F0.crossVectors(K0,f0).normalize().applyAxisAngle(K0,P(B,-.78,.78)),S0.makeBasis(F0,K0,P0.crossVectors(F0,K0));const U0=P(B,.03,.051+.007*O0)*(.93+.18*mt)*ee.smoothstep(c0.y,.39,.49);S0.scale(P0.set(U0*P(J,.68,1.05),U0,U0)).setPosition(c0),f.add(S0,tt.clone().multiplyScalar(P(B,.64,1.26)))}}}}b0(-138.08,90.62,-137.92,92.25,1.44,.8);for(const j of $3)b0(...j.from,...j.to,j.height,j.depth);for(const j of Y3)X0(...j.at,j.height,j.crown,j.lean);const ye=gt(2680);for(const j of ih){const B=new $s(j.path.map($=>new s0(...$)));for(let $=0;$<12;$++){const a0=B.getPoint($/12),t0=B.getPoint(($+1)/12);I(a0.x,a0.y,a0.z,t0.x,t0.y,t0.z,.03-$*.0018,.0282-$*.0018)}const[J,Q]=j.out;for(let $=0;$<j.leaves*T;$++){const a0=Math.pow(ye(),.75),t0=B.getPoint(a0),c0=ye()*Math.PI*2,P0=j.spread*Math.sqrt(ye())*(.65+.35*Math.sin(a0*23)),f0=Math.cos(c0)*P0,D0=ye()*Math.min(.42,j.spread*.7),K0=t0.x-Q*f0+J*D0,F0=t0.y+Math.sin(c0)*P0,S0=t0.z+J*f0+Q*D0;F0<.55||(ye()<j.pink?Ct(u,K0,F0,S0,ye()*6,ye()*6,ye()*6,P(ye,.05,.08),rn(ye)):Ct(i,K0,F0,S0,ye()*6,ye()*6,ye()*6,P(ye,.09,.14),Ht(ye)))}}const vo=[i.build("leaves"),f.build("hedge-leaves"),d.build("big-leaves"),u.build("bougainvillea"),m.build("flowers"),h.build("fan-palms"),r.build("feather-palms"),l.build("feathery-trees"),p.build("blades"),b.build("lawn-tufts"),g.build("fallen-petals"),S.build("dry-leaves"),z.build("herbs"),y0.build("elena-straps")];if(v.vertexCount){const j=new $t(v.build(),e.ironBlack);j.castShadow=!0,j.receiveShadow=!0,a.add(j)}for(const j of vo)j&&a.add(j);const Oe=(j,B,J)=>{if(!j.length)return;const Q=hs(j),$=new $t(Q,B);$.castShadow=!0,$.receiveShadow=!0,$.name=J,a.add($)};return Oe(M,e.bark,"trunks"),k.length&&Oe(k,fa(new Dt(.064,.055,.046),"elena-east-bark"),"elena-east-wood"),re.push(...p0),Oe(re,fa(new Dt(.31,.245,.18),"cervantes-trained-bark"),"cervantes-trained-wood"),Oe(E,e.palmBark,"palm-trunks"),Oe(G,e.foliageCore,"hedge-cores"),Oe(y,e.foliageCore,"foliage-cores"),Oe(x,e.soilMound,"soil-mounds"),{group:a,obstacles:D,emitters:A}}function hs(e){const o=[],t=[],n=[],s=[];for(const c of e){const i=(c.index,c),f=o.length/3,d=i.getAttribute("position"),u=i.getAttribute("normal"),m=i.getAttribute("uv");for(let h=0;h<d.count;h++)o.push(d.getX(h),d.getY(h),d.getZ(h)),u?t.push(u.getX(h),u.getY(h),u.getZ(h)):t.push(0,1,0),m?n.push(m.getX(h),m.getY(h)):n.push(0,0);if(i.index)for(let h=0;h<i.index.count;h++)s.push(i.index.getX(h)+f);else for(let h=0;h<d.count;h++)s.push(f+h);c.dispose()}const a=new Vo;return a.setAttribute("position",new be(o,3)),a.setAttribute("normal",new be(t,3)),a.setAttribute("uv",new be(n,2)),a.setIndex(o.length/3>65535?new Nr(s,1):new Vr(s,1)),a.computeBoundingSphere(),a}let Qe=[],Es=[];function Yo(e,o,t,n,s=28){const a=new Hr(e.map(([c,i])=>new _e(c,i)),s);return a.translate(o,t,n),a}function bc(e,o,t=0){for(const n of Bo)if(On(n,e,o).d<=n.hw+t)return!0;for(const n of ho)if(xo(n,e,o,t))return!0;return e>Zt.x0-t&&e<Zt.x1+t&&o>Zt.z0-t&&o<Zt.z1+t}function Sh(){const e=[];for(const t of Bo)for(const n of r5(t,t.front))e.push([go(n)]);e.push([go(xe(Mt,-2.6,Do+.01,-Lt-.3,Lt+.3))]);for(const{side:t,bays:n}of Zs)for(const s of n)e.push([go(xe(Mt,s-gs/2-.04,s+gs/2+.04,t*(Lt+.25),t*(Lt+A1+.12)))]);e.push([go(xe(Mt,Ie.a0,Ie.a1,-Ie.hw,Ie.hw))]),e.push([go(xe(Mt,$e.a0-.01,$e.a1+.3,-1.7-.32,$e.hw+.32))]),e.push([go(xe(je,-1,So+1.05,-ve-.3,ve+.3))]),e.push([go([[Zt.x0,Zt.z0],[Zt.x1,Zt.z0],[Zt.x1,Zt.z1],[Zt.x0,Zt.z1]])]);for(const t of ga)e.push([go(t)]);e.push([go(_c)]),e.push([go(xe(D1,-.4,4.55,-.6,.6))]),e.push([go(xe(Te,-1.2,Mo+1.3,-1.65,1.65))]);const o=[];for(let t=0;t<20;t++)o.push([-145.08+Math.cos(t/20*Math.PI*2)*3.2,52.69+Math.sin(t/20*Math.PI*2)*3.2]);return e.push([go(o)]),e}function go(e){const o=e.map(s=>[s[0],s[1]]),t=o[0],n=o[o.length-1];return(t[0]!==n[0]||t[1]!==n[1])&&o.push([t[0],t[1]]),o}function Tr(e,o,t){for(const n of e){if(!Ce(o,t,n[0]))continue;let s=!1;for(let a=1;a<n.length;a++)Ce(o,t,n[a])&&(s=!0);if(!s)return!0}return!1}function sn(e){return(o,t,n,s,a,c,i)=>{const f=(t+n)/2,d=(s+a)/2,u=e.p[0]+e.d[0]*f+e.n[0]*d,m=e.p[1]+e.d[1]*f+e.n[1]*d;o.obox(u,m,e.d[0],e.d[1],Math.abs(n-t),Math.abs(a-s),c,i)}}function zh(e,o,t,n,s,a){const c=(r,p)=>[o.p[0]+o.d[0]*r+o.n[0]*p,o.p[1]+o.d[1]*r+o.n[1]*p],i=c(t,.02),f=c(n,.02),d=c(n,a),u=c(t,a),m=s-a*.38;e.awning.quad([i[0],s,i[1]],[u[0],m,u[1]],[d[0],m,d[1]],[f[0],s,f[1]]),e.awning.quad([u[0],m,u[1]],[u[0],m-.2,u[1]],[d[0],m-.2,d[1]],[d[0],m,d[1]]);const h=sn(o);for(const r of[t+.05,n-.05])h(e.ironB,r-.01,r+.01,0,a,m-.02,m)}function kh(e,o,t,n,s){const a=sn(o),c=s/2;Pn(e,a,t,.85,n+.1,n+2.15),a(e.timberDark,t-c,t+c,0,.95,n-.12,n);for(const p of[t-c+.1,t,t+c-.1])a(e.timberDark,p-.05,p+.05,0,.85,n-.3,n-.12);a(e.timber,t-c,t+c,.88,.95,n+.95,n+1);for(let p=t-c+.04;p<=t+c-.03;p+=.12)a(e.ironB,p-.009,p+.009,.9,.92,n,n+.95);for(const p of[-1,1]){a(e.timber,t+p*c-.035,t+p*c+.035,0,.95,n+.95,n+1);for(let l=.08;l<.9;l+=.12)a(e.ironB,t+p*c-.009,t+p*c+.009,l-.009,l+.009,n,n+.95)}const i=(p,l)=>[o.p[0]+o.d[0]*p+o.n[0]*l,o.p[1]+o.d[1]*p+o.n[1]*l],f=n+2.55,d=i(t-c-.15,0),u=i(t+c+.15,0),m=i(t+c+.15,1.15),h=i(t-c-.15,1.15),r=Math.hypot(1.15,.42);e.roof.quadUV([h[0],f-.42,h[1]],[m[0],f-.42,m[1]],[u[0],f,u[1]],[d[0],f,d[1]],[0,0],[s+.3,0],[s+.3,r],[0,r]),e.soffit.quad([d[0],f-.05,d[1]],[u[0],f-.05,u[1]],[m[0],f-.46,m[1]],[h[0],f-.46,h[1]]),a(e.terra,t-c-.15,t+c+.15,1.08,1.15,f-.5,f-.42);for(const p of[-1,1])a(e.timberDark,t+p*(c+.05)-.05,t+p*(c+.05)+.05,0,1.05,f-.5,f-.42),a(e.timberDark,t+p*(c+.05)-.04,t+p*(c+.05)+.04,0,.08,f-1.1,f-.42)}function Ph(){const e=document.createElement("canvas");e.width=e.height=128;const o=e.getContext("2d");o.fillStyle="#eee0c3",o.fillRect(0,0,128,128),o.fillStyle=o.strokeStyle="#142354",o.lineJoin=o.lineCap="round",o.fill(new Path2D("M37 91 Q30 78 43 69 L53 63 Q46 48 58 42 L55 31 L67 33 L74 26 L83 31 L96 31 L95 40 L83 44 L84 54 L74 56 Q65 66 67 76 L57 89 L51 99 L59 100 L61 106 L39 106 L44 88 Z")),o.lineWidth=7,o.stroke(new Path2D("M40 78 C4 67 52 47 30 31 C16 22 11 46 25 43 M68 51 Q81 61 92 53 L104 48 M64 57 Q73 77 87 70 L100 65 M58 79 L72 91 L86 89")),o.lineWidth=4,o.stroke(new Path2D("M98 51 L102 43 M98 66 L103 70 M81 89 L86 84 M23 39 L28 48")),o.fillStyle="#ecdfbd",o.fillRect(77,34,4,3),o.translate(64,64);for(let n=0;n<4;n++)o.rotate(Math.PI/2),o.stroke(new Path2D("M-54 -42 Q-57 -56 -42 -54 M-47 -47 L-44 -44"));const t=new I1(e);return t.colorSpace=Tc,t.anisotropy=4,At({key:"elena-lion",physical:!0,params:{map:t},surface:`PS pilotSurface(vec3 wp,vec2 uv,vec3 wn) {
      PS s=newPS(); s.rough=.38; s.clear=.46; s.ccRough=.19;
      s.height=.00025*vnoise(wp*130.); return s;
    }`})}function ec(e,o,t,n,s=e.pane){const a=n-.51,[c,i]=r0(o,t,0);for(const f of[-.077,.077])for(const d of[-.077,.077])Ft(e.ironB,o,t+f-.006,t+f+.006,d-.006,d+.006,a,a+.245);if(o===Mt){Qe.push(Yo([[0,0],[.017,0],[.019,.007],[.017,.012],[.021,.032],[.021,.043]],c,a+.202,i));for(const[m,h]of[[.252,.132],[.28,.084],[.345,.019]])Qe.push(new as(h,.004,6,24).rotateX(Math.PI/2).translate(c,a+m,i));const f=xe(o,t-.074,t+.074,-.074,.074);for(let m=0;m<f.length;m++){const[h,r]=f[m],[p,l]=f[(m+1)%f.length];s.quad([h,a,r],[p,a,l],[p,a+.244,l],[h,a+.244,r])}e.ironB.horizontal(xe(o,t-.083,t+.083,-.083,.083),a+.244,!1);let d=xe(o,t-.09,t+.09,-.09,.09),u=a-.012;for(const[m,h]of[[.082,.018],[.074,.018],[.069,.026],[.032,.041],[.023,.041]]){const r=xe(o,t-m,t+m,-m,m);for(let p=0;p<4;++p){const l=(p+1)%4;e.ironB.quad([d[p][0],u,d[p][1]],[d[l][0],u,d[l][1]],[r[l][0],a-h,r[l][1]],[r[p][0],a-h,r[p][1]])}d=r,u=a-h}e.ironB.horizontal(d,u,!1)}else Ft(e.pane,o,t-.074,t+.074,-.074,.074,a,a+.245);Ft(e.ironB,o,t-.09,t+.09,-.09,.09,a-.012,a+.01),Qe.push(Yo([[0,0],[.134,0],[.13,.014],[.07,.041],[.02,.095],[.011,.106],[.011,.23],[.054,.245],[.06,.265]],c,a+.245,i)),o===Mt?Qe.push(Yo([[0,0],[.009,.004],[.013,.011],[.009,.019],[.022,.026],[.022,.031]],c,a-.07,i)):Qe.push(Yo([[0,0],[.015,.012],[.013,.032],[.083,.06],[.09,.068]],c,a-.07,i))}function Ir(e,o,t,n,s,a,c,i){const f=[o.d[0]*Math.cos(c)*i+o.n[0]*Math.sin(c),o.d[1]*Math.cos(c)*i+o.n[1]*Math.sin(c)],d=o.p[0]+o.d[0]*t+o.n[0]*.03,u=o.p[1]+o.d[1]*t+o.n[1]*.03,m=d+f[0]*(n/2),h=u+f[1]*(n/2),r=[f[0]*i,f[1]*i];e.timber.obox(m,h,r[0],r[1],n,.035,s,s+.06),e.timber.obox(m,h,r[0],r[1],n,.035,a-.06,a);for(const p of[-1,1])e.timber.obox(m+f[0]*p*(n/2-.025),h+f[1]*p*(n/2-.025),r[0],r[1],.05,.035,s,a);for(let p=s+.08;p<a-.08;p+=.055)e.timber.obox(m,h,r[0],r[1],n-.08,.026,p,p+.035)}function qo(e,o,t,n,s,a,c,i=e.timber){o(i,t,t+.05,c,c+.035,s,a),o(i,n-.05,n,c,c+.035,s,a),o(i,t,n,c,c+.035,s,s+.06),o(i,t,n,c,c+.035,a-.06,a);for(let d=s+.08;d<a-.08;d+=.055)o(i,t+.04,n-.04,c+.005,c+.035-.004,d,d+.035)}function wa(e,o,t,n,s,a,c,i=!1){const f=n/2+.06,d=.016,u=i?-.005:.01;for(let m=t-f+.05;m<=t+f-.04;m+=.105)o(e.ironG,m-d/2,m+d/2,c-d,c,s-.02,a+.02);for(const m of[s+.05,(s+a)/2,a-.05])o(e.ironG,t-f,t+f,c-d*1.4,c+.004,m-.012,m+.012),o(e.ironG,t-f-.01,t-f+.01,u,c,m-.01,m+.01),o(e.ironG,t+f-.01,t+f+.01,u,c,m-.01,m+.01);if(i)for(const m of[t-f,t+f])o(e.ironG,m-.008,m+.008,c-d,c,s-.02,a+.02);else for(let m=s+.2;m<a-.1;m+=.3)o(e.ironG,t-f-.008,t-f+.008,.02,c,m-.008,m+.008),o(e.ironG,t+f-.008,t+f+.008,.02,c,m-.008,m+.008);o(e.painted,t-f-.08,t+f+.08,0,c+.07,a+.03,a+.1),o(e.painted,t-f-.04,t+f+.04,0,c+.04,a+.1,a+.15),o(e.terra,t-f-.05,t+f+.05,0,c+.05,s-.1,s-.03)}function Pn(e,o,t,n,s,a){const c=n/2,i=.17;o(e.glass,t-c,t+c,-.02,.006,s,a),o(e.painted,t-c-.12,t-c,0,i,s-.02,a+.12),o(e.painted,t+c,t+c+.12,0,i,s-.02,a+.12),o(e.painted,t-c-.12,t+c+.12,0,i,a,a+.12),o(e.painted,t-c-.17,t+c+.17,0,i-.03,a+.12,a+.17),o(e.timberDark,t-.02,t+.02,0,.02,s,a),o(e.timberDark,t-c,t+c,0,.02,s+(a-s)*.62,s+(a-s)*.62+.04),o(e.terra,t-c-.14,t+c+.14,0,i+.07,s-.06,s),o(e.painted,t-c-.1,t+c+.1,0,i-.02,s-.11,s-.06)}function Ah(e,o,t,n,s){const a=n/2,c=2.12,i=s()<.7?e.timber:e.timberDark;o(i,t-a,t+a,-.04,0,0,c);const f=n>1.15?2:1,d=n/f;for(let u=0;u<f;u++){const m=t-a+u*d;for(let h=0;h<3;h++){const r=.18+h*.64;o(i,m+.09,m+d-.09,0,.022,r,r+.52)}o(e.ironB,m+d*(u===0?.85:.15)-.015,m+d*(u===0?.85:.15)+.015,0,.06,1,1.06)}o(e.timberDark,t-a-.09,t-a,-.04,.1,0,c+.09),o(e.timberDark,t+a,t+a+.09,-.04,.1,0,c+.09),o(e.timberDark,t-a-.09,t+a+.09,-.04,.1,c,c+.09),o(e.painted,t-a-.24,t-a-.09,0,.2,0,c+.24),o(e.painted,t+a+.09,t+a+.24,0,.2,0,c+.24),o(e.painted,t-a-.24,t+a+.24,0,.2,c+.09,c+.24),o(e.terra,t-a-.05,t+a+.05,0,.34,0,.11),o(e.ceramic,t+a+.32,t+a+.54,0,.015,1.55,1.72),o(e.coir,t-a+.08,t+a-.08,.36,.86,0,.018),o(e.timberDark,t-a+.06,t+a-.06,.34,.36,0,.02),o(e.painted,t-a-.4,t-a-.32,0,.025,1.18,1.28),o(e.painted,t-a-.385,t-a-.335,0,.012,1.28,2.2),s()<.55&&(o(e.ironG,t+a+.3,t+a+.58,0,.1,1,1.32),o(e.ironB,t+a+.34,t+a+.54,.1,.106,1.24,1.26))}function Ii(e,o,t,n){o(e.painted,t-.13,t+.13,0,.03,n-.08,n+.08);for(let s=-2;s<=2;s++)o(e.ironB,t-.1,t+.1,0,.035,n+s*.028-.006,n+s*.028+.006)}function yc(e,o,t,n){o(e.painted,t-.045,t+.045,.04,.13,.12,n-.15);for(let s=.6;s<n-.3;s+=1.2)o(e.ironB,t-.06,t+.06,0,.05,s,s+.03);o(e.painted,t-.05,t+.12,.04,.16,0,.14),o(e.painted,t-.11,t+.11,0,.2,n-.22,n-.12),o(e.painted,t+.16,t+.42,0,.09,.55,.88)}function Ei(e,o){if(Math.hypot(e[0]+158.36,e[1]-52.25)<.001&&Math.hypot(o[0]+161.82,o[1]-54.33)<.001)return"loggia";if(Math.hypot(e[0]+154.24,e[1]-50.96)<.001&&Math.hypot(o[0]+157.84,o[1]-53.13)<.001)return"casements"}function Th(e,o,t){const n=sn(o),s=(r,p,l=0)=>[o.p[0]+r*o.d[0]+l*o.n[0],p,o.p[1]+r*o.d[1]+l*o.n[1]],a=t?3.01:3.45,c=t?5.035:4.62,i=.1,f=-.17,d=t?.84:.76,u=t?.11:.98,m=u+d+(t?.3:.18),h=(r,p,l,b=l,y=o.H)=>{e.stucco.quadUV(s(p,b),s(r,l),s(r,y),s(p,y),[o.len-p,b],[o.len-r,l],[o.len-r,y],[o.len-p,y])};h(0,o.len,-.02,-.02,a),h(0,u,a),h(u+d,m,a),h(m+d,o.len,a);for(const r of[u,m]){const p=r+d;e.stucco.quad(s(r,a,f),s(r,a),s(r,c),s(r,c,f)),e.stucco.quad(s(p,a),s(p,a,f),s(p,c,f),s(p,c)),n(e.painted,r,p,f,.018,a-.036,a),e.painted.quad(s(r,a-.036),s(r,a-.036,.018),s(p,a-.036,.018),s(p,a-.036));const l=g=>c+4*i*g*(1-g);for(let g=0;g<12;g++){const S=r+d*g/12,z=r+d*(g+1)/12,w=l(g/12),v=l((g+1)/12);h(S,z,w,v),e.stucco.quad(s(S,w,f),s(S,w),s(z,v),s(z,v,f)),e.timberDark.quad(s(z,c-.04,f),s(S,c-.04,f),s(S,w,f),s(z,v,f))}e.glass.quad(s(p,a,f),s(r,a,f),s(r,c-.04,f),s(p,c-.04,f)),n(e.timberDark,r,p,f,-.08,c-.055,c-.024),e.timberDark.quad(s(r,c-.055,f),s(r,c-.055,-.08),s(p,c-.055,-.08),s(p,c-.055,f));for(const g of[r,p-.032])n(e.timberDark,g,g+.032,f,-.08,a,c-.055);const b=t?.385:.345,y=a+.014,x=c-.059;for(const g of[!1,!0]){const S=!t&&g&&r===u?80*Math.PI/180:0,z=Math.cos(S),w=Math.sin(S),v=g?p-.033-b*z:r+.033,M=-.073+b*w,k=(q,_,L)=>s(v+q*z+L*w,_,M-q*w+L*z),[E,,G]=k(0,0,0),D=sn({p:[E,G],d:[o.d[0]*z-o.n[0]*w,o.d[1]*z-o.n[1]*w],n:[o.n[0]*z+o.d[0]*w,o.n[1]*z+o.d[1]*w]}),A=g?p-.033:r+.033;for(const q of[y+.12,x-.17])n(e.ironB,A-.011,A+.011,-.092,-.052,q,q+.05);const T=.036,I=(q,_,L,C)=>{D(e.timber,q,_,-.019,.019,L,C),e.timber.quad(k(q,L,-.019),k(q,L,.019),k(_,L,.019),k(_,L,-.019))};I(0,T,y,x),I(b-T,b,y,x);const R=(y+x)/2,W=t?21:11;for(const[q,_]of[[y,y+.05],[R-.03,R+.03],[x-.05,x]])I(T,b-T,q,_);for(const q of[y+.05,R+.03])for(let _=0;_<W;_++){const L=q+.003+_*(t?.0425:.041),C=T,N=b-T;e.timber.quad(k(N,L,.015),k(C,L,.015),k(C,L+.032,-.014),k(N,L+.032,-.014)),e.timberDark.quad(k(C,L,.015),k(N,L,.015),k(N,L+.026,-.014),k(C,L+.026,-.014)),e.timberDark.quad(k(C,L+.026,-.014),k(N,L+.026,-.014),k(N,L+.032,-.014),k(C,L+.032,-.014))}}}}function Ih(e,o){const t=sn(o),n=(x,g,S)=>[o.p[0]+x*o.d[0]+S*o.n[0],g,o.p[1]+x*o.d[1]+S*o.n[1]],s=(x,g,S,z,w,v,M)=>{t(x,g,S,z,w,v,M),x.quad(n(g,v,z),n(g,v,w),n(S,v,w),n(S,v,z))},a=2.96,c=5.16,i=o.len-.095,f=x=>o.len-.126*x,d=(x,g,S)=>{const z=T=>[n(0,T,0),n(o.len,T,0),n(f(.945),T,.945),n(0,T,.945)],[w,v,M,k]=z(g),[E,G,D,A]=z(S);x.quad(w,k,M,v),x.quad(E,G,D,A),x.quad(M,k,A,D),x.quad(k,w,E,A),x.quad(v,M,D,G)};d(e.painted,a-.17,a-.025),d(e.terra,a-.025,a),s(e.timberDark,0,i,.77,.895,c,c+.105),s(e.painted,0,i,.79,.946,c+.105,c+.21),s(e.painted,0,i,.93,.967,c+.116,c+.139);const u=[.19,1.31,2.52,i-.19];for(const x of u){s(e.timber,x-.05,x+.05,.78,.88,a,c-.068);for(const[g,S]of[[-.068,.079],[-.043,.114],[-.018,.15]])s(e.timberDark,x-S,x+S,.763,.895,c+g,c+Math.min(0,g+.025))}const m=(x,g)=>{s(e.timber,x,g,.803,.863,a+.845,a+.89),s(e.timber,x,g,.807,.859,a+.055,a+.09);const S=Math.ceil((g-x)/.115);for(let z=1;z<S;z++){const w=x+(g-x)*z/S;t(e.timberDark,w-.012,w+.012,.818,.848,a+.09,a+.845)}};let h=0;for(const x of u)m(h,x-.05),h=x+.05;m(h,i);const r=.99,p=o.H-.09,l=c+.21,b=x=>n(x*o.len/f(r),p-.085,0),y=x=>n(x,l-.085,r);e.soffit.quad(b(0),y(0),y(f(r)),b(f(r)));for(let x=0;x<17;x++){const g=f(r)/17,S=z=>.038*(1-Math.cos(z*Math.PI/3));for(let z=0;z<6;z++){const w=(x+z/6)*g,v=(x+(z+1)/6)*g,M=S(z),k=S(z+1),E=n(w*o.len/f(r),p+M,0),G=n(v*o.len/f(r),p+k,0),D=n(v,l+k,r),A=n(w,l+M,r);e.eaveClay.quad(E,G,D,A);const T=n(w,l+M-.032,r),I=n(v,l+k-.032,r);e.eaveClay.quad(I,T,A,D),e.painted.quad(y(v),y(w),T,I),!x&&!z&&e.painted.quad(y(w),b(w),E,A),x===16&&z===5&&e.painted.quad(b(v),y(v),D,G)}}}function Eh(e,o,t){const n=sn(o),s=o.len;if(s<2.4)return;const a=Math.max(1,Math.floor((s-.6)/2.7)),c=s/a,i=ei.some(({facade:d})=>[o.p,o.q].every(([u,m])=>d.some(([h,r])=>Math.hypot(u-h,m-r)<.001))),f=o.H>4.5;for(let d=0;d<a;d++){const u=c*(d+.5),m=t(),h=m<.62&&t()<.55;if(!i&&m<.62?(Pn(e,n,u,.8,1,2),h?(qo(e,n,u-.41,u-.01,1.01,1.99,.03,e.shutterG),qo(e,n,u+.01,u+.41,1.01,1.99,.03,e.shutterG)):(qo(e,n,u-.98,u-.56,1.01,1.99,0,e.shutterG),qo(e,n,u+.56,u+.98,1.01,1.99,0,e.shutterG))):!i&&m<.8&&(Pn(e,n,u,.5,1.45,1.95),wa(e,n,u,.5,1.45,1.95,.1)),f&&t()<.85){const r=t()<.5;Ei(o.p,o.q)||(Pn(e,n,u,.8,3.55,4.75),r?(qo(e,n,u-.98,u-.56,3.56,4.74,0,e.shutterG),qo(e,n,u+.56,u+.98,3.56,4.74,0,e.shutterG)):(qo(e,n,u-.41,u-.01,3.56,4.74,.03,e.timber),qo(e,n,u+.01,u+.41,3.56,4.74,.03,e.timber)))}t()<.3&&Ii(e,n,u+.9,.3)}s>3&&t()<.6&&yc(e,n,s-.25,o.H)}function Dh(e,o,t,n,s){e.stucco.obox(o,t,1,0,.6,.48,n,n+s),e.painted.obox(o,t,1,0,.7,.58,n+s,n+s+.06);for(const a of[-1,1])e.painted.obox(o+a*.24,t,1,0,.1,.4,n+s+.06,n+s+.3);e.terra.obox(o,t,1,0,.8,.66,n+s+.3,n+s+.36),e.roof.obox(o,t,1,0,.74,.6,n+s+.36,n+s+.44)}function qh(e,o,t,n){Pn(e,o,t,.85,n+.1,n+2.15),o(e.painted,t-.85,t+.85,0,.55,n-.1,n),o(e.ironB,t-.85,t+.85,.5,.54,n+.92,n+.96);for(let s=t-.82;s<=t+.83;s+=.11)o(e.ironB,s-.007,s+.007,.515,.53,n,n+.93);o(e.ironB,t-.86,t-.84,0,.54,n+.92,n+.96),o(e.ironB,t+.84,t+.86,0,.54,n+.92,n+.96)}function Gh(e,o,t,n,s,a){o(e.ironB,t-.015,t+.015,0,.26,n+.33,n+.36),o(e.ironB,t-.04,t+.04,0,.02,n+.2,n+.42),o(e.lantern,t-.07,t+.07,.17,.31,n,n+.28),o(e.ironB,t-.095,t+.095,.145,.335,n+.28,n+.33),o(e.ironB,t-.05,t+.05,.19,.29,n+.33,n+.38),o(e.ironB,t-.08,t+.08,.16,.32,n-.04,n);const c=a.p[0]+a.d[0]*t+a.n[0]*.24,i=a.p[1]+a.d[1]*t+a.n[1]*.24;s.push({x:c,y:n+.14,z:i,hanging:!1})}function Rh(e,o,t,n,s,a){const{at:c,y:i}=K1.lamp,f=i-.12,d=i+.27,u=sn(o),m=(v,M,k)=>[o.p[0]+o.d[0]*(c+v)+o.n[0]*M,k,o.p[1]+o.d[1]*(c+v)+o.n[1]*M],[h,,r]=m(0,a,f);u(e.ironB,c-.05,c+.05,0,.025,f-.32,f-.035),u(e.ironB,c-.014,c+.014,.022,a+.012,f-.109,f-.085);const p=[[.018,-.29],[a-.16,-.2],[a-.04,-.13],[a,-.16],[a-.025,-.22],[a-.076,-.2],[a-.056,-.17]].map(([v,M])=>new s0(...m(0,v,f+M)));Qe.push(new S1(new $s(p),24,.011,6,!1)),Qe.push(Yo([[.016,0],[.025,.015],[.025,.057],[.044,.079]],h,f-.104,r));const l=new _t,b=(v,M)=>[m(-v,a-v,M),m(v,a-v,M),m(v,a+v,M),m(-v,a+v,M)],y=b(.079,f),x=b(.142,d),g=b(.167,d+.03),S=b(.063,d+.164);for(let v=0;v<4;v++){const M=(v+1)%4;l.quad(y[v],y[M],x[M],x[v]),e.ironB.quad(g[v],g[M],S[M],S[v]);const k=new g2(new s0(...y[v]),new s0(...x[v]));Qe.push(new S1(k,1,.012,6,!1))}for(const[v,M,k]of[[.092,f-.026,f],[.17,d,d+.03],[.066,d+.164,d+.195]])u(e.ironB,c-v,c+v,a-v,a+v,M,k);Qe.push(Yo([[.035,0],[.034,.01],[.013,.026],[0,.04]],h,d+.195,r));const z=new $t(l.build(),At({key:"elena-corner-frost",transparent:!0,params:{transparent:!0,depthWrite:!1,side:_o},surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  float haze = fbm3(wp*29.);
  s.albedo = vec3(.61,.65,.63)*(.73+.42*haze);
  s.alpha = .50+.19*haze;
  s.rough = .31;
  return s;
}`}));z.name="elena-corner-frost",z.receiveShadow=!0;const w=new $t(Yo([[.021,0],[.021,.055],[.044,.101],[.042,.133],[0,.161]],h,f,r,12),n.ceramicWhite);w.name="elena-corner-unlit-globe",t.add(z,w),s.push({x:h,y:f+.11,z:r,hanging:!1})}function _h(e,o,t,n){const s=sn(o),a=o.len;if(a<1.4)return;const c=Math.max(1,Math.floor((a-.6)/2.5)),i=a/c,f=o.H>4.5;for(let d=0;d<c;d++){const u=i*(d+.5),m=t();if(m<.42?(Pn(e,s,u,.95,.85,1.95),t()<.6&&(qo(e,s,u-.46,u-.01,.86,1.94,.008),qo(e,s,u+.01,u+.46,.86,1.94,.008)),wa(e,s,u,.95,.85,1.95,.26),t()<.5&&Ii(e,s,u+.85,.32)):m<.62?Ah(e,s,u,t()<.5?1:1.4,t):m<.78&&(Pn(e,s,u,.6,1.25,1.85),wa(e,s,u,.6,1.25,1.85,.12)),o.kind==="pool"&&m<.78&&t()<.6&&zh(e,o,u-Math.min(1,i*.42),u+Math.min(1,i*.42),2.45,1.15),f&&o.kind==="pool"&&t()<.5)kh(e,o,u,3.3,Math.min(1.9,i*.8));else if(f){const h=t();if(h<.55){Pn(e,s,u,.9,3.55,4.85);const r=Er(t)*1.3+.15,p=Er(t)*1.3+.15;Ir(e,o,u-.58,.46,3.55,4.85,Math.PI-r,1),Ir(e,o,u+.58,.46,3.55,4.85,p,1)}else h<.75?qh(e,s,u,3.3):h<.85&&(Pn(e,s,u,.9,3.55,4.85),qo(e,s,u-.46,u-.01,3.56,4.84,.06),qo(e,s,u+.01,u+.46,3.56,4.84,.06))}d%3===1&&t()<.7&&Gh(e,s,Math.min(a-.3,u+i*.5),2.25,n,o)}a>3&&t()<.75&&yc(e,s,.25,o.H),a>7&&t()<.5&&yc(e,s,a-.25,o.H)}function Er(e){return e()}function Dr(e,o){const t=sn(o);t(e.stucco,-.02,o.len+.02,-.22,0,o.H,o.H+.55),t(e.painted,-.04,o.len+.04,-.25,.04,o.H+.55,o.H+.62)}function e1(e,o,t=1){const s=Math.max(.7,Math.min(2.2,t)),a=(.55+s)*.4,c=o.H-.06,i=(p,l)=>[o.p[0]+o.d[0]*p+o.n[0]*l,o.p[1]+o.d[1]*p+o.n[1]*l],f=i(-.05,.55),d=i(o.len+.05,.55),u=i(o.len+.05,-s),m=i(-.05,-s),h=Math.hypot(.55+s,a);e.roof.quadUV([f[0],c,f[1]],[d[0],c,d[1]],[u[0],c+a,u[1]],[m[0],c+a,m[1]],[0,0],[o.len+.1,0],[o.len+.1,h],[0,h]),e.soffit.quad([d[0],c-.05,d[1]],[f[0],c-.05,f[1]],[m[0],c+a-.05,m[1]],[u[0],c+a-.05,u[1]]),e.soffit.quad([f[0],c-.05,f[1]],[d[0],c-.05,d[1]],[u[0],c+a-.05,u[1]],[m[0],c+a-.05,m[1]]);const r=sn(o);for(let p=.18;p<o.len-.1;p+=.5)r(e.timberDark,p-.04,p+.04,0,.55-.12,c-.13,c-.05);r(e.timberDark,-.05,o.len+.05,.55-.08,.55-.02,c-.12,c-.02),r(e.eaveClay,-.05,o.len+.05,.55-.05,.55+.035,c-.025,c+.06);{const[p,l]=[o.p[0]+o.n[0]*.5800000000000001,o.p[1]+o.n[1]*.5800000000000001];for(let b=.1;b<0;b+=.21){const y=new Eo(.036,.04,.05,12,1,!1);y.rotateX(Math.PI/2),y.rotateY(Math.atan2(o.n[0],o.n[1])),y.translate(p+o.d[0]*b-o.n[0]*.028,c+.018,l+o.d[1]*b-o.n[1]*.028),Es.push(y)}}r(e.stucco,-.05,o.len+.05,-s-.14,-s+.02,o.H-.1,c+a),r(e.terra,-.06,o.len+.06,-s-.12,-s+.1,c+a-.02,c+a+.07),r(e.terra,-.06,o.len+.06,-s-.08,-s+.06,c+a+.07,c+a+.12);for(const p of[-.05,o.len+.05]){const l=i(p,.55),b=i(p,-s);e.stucco.quad([l[0],c-.05,l[1]],[b[0],c-.05,b[1]],[b[0],c+a-.03,b[1]],[l[0],c-.03,l[1]]),e.stucco.quad([l[0],c-.03,l[1]],[b[0],c+a-.03,b[1]],[b[0],c-.05,b[1]],[l[0],c-.05,l[1]])}}function Yn(e,o,t,n,s,a,c,i){const f=new Ln;f.moveTo(-t,n),f.lineTo(-a,n),f.lineTo(-a,c),f.absarc(0,c,a,Math.PI,0,!0),f.lineTo(a,n),f.lineTo(t,n),f.lineTo(t,s),f.lineTo(-t,s),f.lineTo(-t,n);const d=new ts(f,{depth:i,bevelEnabled:!1,curveSegments:28}),[u,m]=r0(e,o,0),h=new Xe().makeBasis(new s0(e.az,0,-e.ax),new s0(0,1,0),new s0(e.ax,0,e.az));return h.setPosition(u,0,m),d.applyMatrix4(h),d}function Ft(e,o,t,n,s,a,c,i){const[f,d]=r0(o,(t+n)/2,(s+a)/2);e.obox(f,d,o.ax,o.az,n-t,a-s,c,i)}function Wh(e){const o=new _t,t=new lo;t.name="architecture";const n=new _t,s={stucco:new _t,painted:new _t,glass:new _t,timber:new _t,timberDark:new _t,ironG:new _t,ironB:new _t,terra:new _t,eaveClay:new _t,roof:new _t,lantern:new _t,ceramic:new _t,rubber:new _t,soffit:new _t,pane:new _t,awning:new _t,shutterG:new _t,coir:new _t,hose:new _t},a=[],c=[],i=[],f=[],d=Jt(We.origin,We.along),u=[];Qe=[],Es=[];const m=Sh();for(const H of ol)m.push([go(H)]);const h=x1.filter(H=>!H.passage||H.passage==="Calle Elena covered walkway").map(H=>[go(H.ring),...H.holes.map(go)]);let r=[];try{r=nc.difference(nc.union(h[0],...h.slice(1)),...m)}catch(H){console.warn("pilot: clipping failed",H),r=h.map(X=>X)}const p=(H,X)=>{for(const K of x1)if(Ce(H,X,K.ring)){const e0=Xn(K.id)/4294967296;return K.floors>=2?5.75+e0*.5:K.floors===1?3.15+e0*.3:2.6}return 5.9};for(const H of r){const X=H[0];if(Math.abs(uo(X))<1.5)continue;let K=0,e0=0;for(const z0 of X)K+=z0[0],e0+=z0[1];K/=X.length,e0/=X.length;let p0=p(K,e0);if(!Ce(K,e0,X)){const z0=X[0],g0=X[1];p0=p((z0[0]+g0[0])/2+.01,(z0[1]+g0[1])/2+.01)}s.stucco.seed=Xn(String(K.toFixed(1)))%997/997;const Z=gt(Xn(K.toFixed(1)+"/"+e0.toFixed(1)))()<.62,d0=H.map((z0,g0)=>{const M0=z0.slice(0,-1),k0=uo(M0);return(g0===0?k0>0:k0<0)?M0:M0.slice().reverse()});for(const z0 of d0)for(let g0=0;g0<z0.length;g0++){const M0=z0[g0],k0=z0[(g0+1)%z0.length],$0=k0[0]-M0[0],C0=k0[1]-M0[1],rt=Math.hypot($0,C0);if(rt<.05)continue;const ot=[$0/rt,C0/rt],V0=[ot[1],-ot[0]],[et,wt]=kt(He,(M0[0]+k0[0])/2,(M0[1]+k0[1])/2),xt=et>-2&&et<32&&Math.abs(wt)<12?n:s.stucco,Nt=Ei(M0,k0),It=Ai(M0,k0);Nt?Th(s,{p:M0,d:ot,n:V0,len:rt,H:p0},Nt==="loggia"):It!=="traced"&&xt.quad([k0[0],-.02,k0[1]],[M0[0],-.02,M0[1]],[M0[0],p0,M0[1]],[k0[0],p0,k0[1]],0,-.02);const X0=(M0[0]+k0[0])/2+V0[0]*.5,nt=(M0[1]+k0[1])/2+V0[1]*.5;if(nl(X0,nt))continue;let dt="back";for(const b0 of Bo)On(b0,X0,nt).d<b0.front+.6&&(dt="lane");X0>Zt.x0&&X0<Zt.x1&&nt>Zt.z0&&nt<Zt.z1&&(dt="pool");{const b0=nt>68?pc:uc,j0=b0[0]-X0,Z0=b0[1]-nt,J0=Math.hypot(j0,Z0);dt==="back"&&J0<30&&(j0*V0[0]+Z0*V0[1])/J0>.55&&rt>2.5&&(dt="pool")}const ut=xo(ho[0],X0,nt,.6)||xo(ho[1],X0,nt,.8)||xo(ho[3],X0,nt,.8);ut&&(dt="back");const zt=_2(X0,nt)||It==="traced"?Jo([...Object.values(s).map(b0=>b0.idx),Qe,Es,c]):void 0,qt={p:M0,q:k0,d:ot,n:V0,len:rt,H:p0,kind:dt};let n0=.2;{const b0=(M0[0]+k0[0])/2,j0=(M0[1]+k0[1])/2;for(;n0<8&&Ce(b0-V0[0]*n0,j0-V0[1]*n0,X);)n0+=.2}if(dt==="back"&&!ut&&z0===d0[0]&&rt>2.4){const b0=(M0[0]+k0[0])/2+V0[0]*1.6,j0=(M0[1]+k0[1])/2+V0[1]*1.6;let J0=b0>l1.x0-12&&b0<l1.x1+12&&j0>l1.z0-12&&j0<l1.z1+12&&!Tr(r,b0,j0);for(const Gt of ho)xo(Gt,b0,j0,.6)&&(J0=!1);J0&&Eh(s,qt,gt(Xn("b"+M0[0].toFixed(2)+","+M0[1].toFixed(2))))}if(dt==="lane"||dt==="pool"){const b0=gt(Xn(M0[0].toFixed(2)+","+M0[1].toFixed(2)));_h(s,qt,b0,c),b0()<.35&&rt>2&&i.push({p:M0,q:k0,n:V0,top:Math.min(p0,3.2)})}g0<0||z0!==d0[0]||(It?Dr(s,qt):Z||dt==="lane"||dt==="pool"?rt>.8&&e1(s,qt,n0/2-.05):Nt==="loggia"?Ih(s,qt):rt>.3&&Dr(s,qt)),zt==null||zt()}if(Z&&Math.abs(uo(X))>28&&Ce(K,e0,X)){const z0=gt(Xn("ch"+K.toFixed(1))),g0=K+(z0()-.5)*1.5,M0=e0+(z0()-.5)*1.5;Ce(g0,M0,X)&&Dh(s,g0,M0,p0-.1,1.7+z0()*.5)}try{s.painted.horizontal(d0[0],p0,!0,void 0,d0.slice(1))}catch{}}const l=Mt,b=6.15,y=Do;s.painted.horizontal(xe(l,0,y,-Lt-.26,Lt+.26),kn,!1),Ft(s.stucco,l,0,y,-Lt-.3,Lt+.3,kn,b);const{risers:x,rampLength:g,rampAcross:S}=to.level,z=(H,X,K,e0)=>{const p0=xe(l,H,X,K,e0);for(let Z=0;Z<4;Z++){const[d0,z0]=p0[Z],[g0,M0]=p0[(Z+1)%4];s.terra.quad([d0,0,z0],[d0,bt,z0],[g0,bt,M0],[g0,0,M0])}s.terra.horizontal(p0,0,!1)};z(x[2]+.04,y,-Lt,S[0]),z(to.level.rampLength,y,S[0],Lt),z(Ie.a0,Ie.a1,-Ie.hw,Ie.hw);const w=bt/x.length;for(let H=0;H<2;H++){const X=x[H];Ft(s.painted,l,X,x[H+1],-Lt,S[0],0,(H+1)*w-.03),Ft(s.terra,l,X+.04,x[H+1],-Lt,S[0],(H+1)*w-.03,(H+1)*w),Ft(s.painted,l,X,X+.04,-Lt,S[0],(H+1)*w-.03,(H+1)*w+.004)}Ft(s.painted,l,x[2],x[2]+.04,-Lt,S[0],0,bt+.004);{const H=S[0],X=Lt,K=r0(l,0,H),e0=r0(l,0,X),p0=r0(l,g,H),Z=r0(l,g,X);s.rubber.quad([K[0],.005,K[1]],[e0[0],.005,e0[1]],[Z[0],bt,Z[1]],[p0[0],bt,p0[1]]),s.painted.quad([K[0],0,K[1]],[p0[0],0,p0[1]],[p0[0],bt,p0[1]],[K[0],.005,K[1]])}const v=[];v.push(Yn(l,-.3,Lt+.3,0,b,Lt-.05,1.72,.3)),v.push(Yn(l,y-.3,Lt+.3,bt-.01,b,1.15,bt+1.42,.32));for(const[H,X]of[[y-.36,y-.3],[y+.02,y+.08]])for(const K of[-1,1]){const e0=K<0?-Lt:1.15,p0=K<0?-1.15:Lt;Ft(s.painted,l,H,X,e0,p0,bt+1.37,bt+1.45),s.painted.horizontal(xe(l,H,X,e0,p0),bt+1.37,!1)}for(const H of[-1,1])Ft(s.painted,l,y-.36,y+.08,H*1.15-.04,H*1.15+.04,bt+1.37,bt+1.45);for(const H of[-1,1])Ft(s.painted,l,-.36,-.28,H*(Lt-.05),H*(Lt+.3),1.67,1.75);const M=Ie;Ft(s.stucco,l,M.a0,M.a1+.3,-M.hw-.3,-M.hw,0,3.4);const k=(H,X,K,e0,p0,Z,d0)=>{const z0=p0>0?Math.min(K,M.a1-.205):K;Ft(H,l,X,z0,M.hw-p0,M.hw-e0,Z,d0),Z>0&&H.horizontal(xe(l,X,z0,M.hw-p0,M.hw-e0),Z,!1)},E=.165;k(s.stucco,M.a0,M.a1+.3,-.3,-E,0,3.4);let G=M.a0;for(const[H,X,K,e0]of[[10.55,.38,2.48,.18],[11.78,.3,2.33,.13]]){const p0=H-X,Z=H+X;k(s.stucco,G,p0,-E,0,0,3.4),k(s.terra,p0,Z,-E,0,0,bt+.04);const d0=new Ln;d0.moveTo(-X,K),d0.quadraticCurveTo(0,K+2*e0,X,K),d0.lineTo(X,3.4),d0.lineTo(-X,3.4),d0.closePath();const z0=new ts(d0,{depth:E,bevelEnabled:!1,curveSegments:16}),[g0,M0]=r0(l,H,M.hw);z0.applyMatrix4(new Xe().makeBasis(new s0(l.ax,0,l.az),new s0(0,1,0),new s0(l.cx,0,l.cz)).setPosition(g0,0,M0)),v.push(z0);for(let k0=0;k0<8;k0++){const $0=1.38+.084*k0;k(s.ceramic,H-.04,H+.04,-E,-E+.012,$0,$0+.081)}G=Z}k(s.painted,11.4,12.16,0,.07,2.52,2.63),k(s.painted,11.36,12.17,0,.1,2.63,2.68),k(s.stucco,G,12.33,-E,0,0,3.4),k(s.stucco,12.71,M.a1+.3,-E,0,0,3.4),k(s.stucco,12.33,12.71,-E,0,0,.82),k(s.stucco,12.33,12.71,-E,0,2.46,3.4),k(s.timberDark,12.33,12.71,-E,-.12,.82,2.46),wa(s,k,12.52,.38,.85,2.43,.095,!0);const D=a1.opening/2+a1.pierWidth/2,A=.075,T=D-a1.pierWidth/2,I=(T+A)/2,R=bt+2,W=R-bt-.06,q=W/2,_=M.a1;for(const H of[-D,0,D]){const X=H===0?A:a1.pierWidth/2;Ft(s.painted,l,_-.13,_+.13,H-X,H+X,bt,R),Ft(s.painted,l,_-.17,_+.17,H-X-.04,H+X+.04,R-.055,R)}const L=(H,X,K,e0,p0,Z)=>{const d0=z0=>{const g0=Math.abs(z0),M0=g0<e0?g0/e0:1+(g0-e0)/(K-e0);return p0+Z*(.74-.26*Math.cos(M0*Math.PI))};for(const z0 of[!1,!0]){const g0=new Ln,M0=z0?.36:.28;g0.moveTo(-K,z0?d0(-K)-.044:p0);for(let rt=1;rt<=24;rt++){const ot=K*(rt/12-1);g0.lineTo(ot,z0?d0(ot)-.044:p0)}for(let rt=24;rt>=0;rt--){const ot=K*(rt/12-1);g0.lineTo(ot,d0(ot)-(z0?0:.044))}g0.closePath();const k0=new ts(g0,{depth:M0,bevelEnabled:!1}),[$0,C0]=r0(l,H-M0/2,X);k0.applyMatrix4(new Xe().makeBasis(new s0(-l.cx,0,-l.cz),new s0(0,1,0),new s0(l.ax,0,l.az)).setPosition($0,0,C0)),v.push(k0)}};L(_,0,M.hw,I,R,.16);for(const H of[-1,1]){const X=H*I,K=(T-A)/2,e0=X-.0425,p0=X+.0425,Z=R+.014;Ft(s.ironB,l,_-.151,_-.138,e0,p0,Z,Z+.08),s.ironB.horizontal(xe(l,_-.151,_-.138,e0,p0),Z,!1);const d0=(M0,k0,$0,C0)=>Ft(s.ironB,l,_-k0,_+k0,X+M0-k0,X+M0+k0,bt+$0,bt+C0);for(const M0 of[-1,1]){d0(M0*(K-.02),.019,.05,W);const k0=M0*(K-.02)*.63;d0(k0,.011,.05,q-.042),d0(k0,.011,q+.042,W);const[$0,C0]=r0(l,_,X+k0),rt=new as(.045,.01,6,16);rt.rotateY(Math.atan2(-l.cz,l.cx)).translate($0,bt+q,C0),Qe.push(rt),d0(M0*(K-.02)*.31,.009,.05,W);for(const ot of[-1,1]){const V0=[[0,0],[.074,.042],[.107,.121],[.081,.153],[.055,.13],[.07,.106],[.089,.12]].map(([et,wt])=>{const[xt,Nt]=r0(l,_,X+M0*et);return new s0(xt,bt+q+ot*wt,Nt)});Qe.push(new S1(new $s(V0),14,.007,5,!1))}}d0(0,.01,.05,W);const z0=X+H*(K-.02),g0=X-H*(K-.055);Ft(s.ironB,l,_-.041,_+.029,g0-.05,g0+.05,bt+q-.15,bt+q+.025);for(const M0 of[.17,W-.405]){Ft(s.ironB,l,_-.031,_+.031,z0-.049,z0+.049,bt+M0,bt+M0+.045);const[k0,$0]=r0(l,_-.028,z0);Qe.push(Yo([[0,0],[.014,0],[.014,.081],[.017,.085],[0,.095]],k0,bt+M0-.02,$0,10))}for(const M0 of[.05,W-.045])Ft(s.ironB,l,_-.034,_+.034,X-K,X+K,bt+M0,bt+M0+.045)}const C=$e,N=bt+2.25;for(const H of[-1,1]){const X=(p0,Z,d0,z0,g0,M0,k0)=>Ft(p0,l,Z,d0,H>0?z0:-g0,H>0?g0:-z0,M0,k0);X(s.stucco,C.a0,C.a1+.3,C.hw,C.hw+.3,0,N),X(s.painted,C.a0,C.a1+.3,C.hw-.04,C.hw+.34,N,N+.07),X(s.painted,C.a0+.3,C.a1-.3,C.path,C.path+.1,bt,bt+.16);const K=r0(l,H>0?C.a0+.4:C.a1-.4,H*C.hw),e0=r0(l,H>0?C.a1-.4:C.a0+.4,H*C.hw);i.push({p:K,q:e0,n:[-l.cx*H,-l.cz*H],top:N+.05});for(let p0=C.a0+.6;p0<C.a1-.4;p0+=.6){const[Z,d0]=r0(l,p0,H*(C.path+C.hw)/2+H*.05);f.push({x:Z,z:d0,nx:l.cx*H,nz:l.cz*H,width:C.hw-C.path-.12,lane:"garden",s:p0})}}for(const H of[-1,1]){const X=(p0,Z,d0,z0,g0,M0,k0)=>Ft(p0,l,Z,d0,H>0?z0:-g0,H>0?g0:-z0,M0,k0);X(s.stucco,M.a0,M.a1+.3,M.hw,M.hw+.3,3.4,6.14),X(s.painted,M.a0,M.a1+.32,M.hw-.025,M.hw+.32,6.14,6.22),X(s.stucco,M.a1+.1,M.a1+.3,M.hw+.3,C.hw,0,6.14),X(s.painted,M.a1+.08,M.a1+.32,M.hw+.32,C.hw,6.14,6.22),X(s.stucco,C.a0,C.a1+.3,C.hw,C.hw+.3,N+.07,6.14),X(s.painted,C.a0,C.a1+.3,C.hw-.025,C.hw+.32,6.14,6.22);const K=M.a1-(H>0?.98:1.38),e0=H>0?3.63:3.82;X(s.timberDark,K-.44,K+.44,M.hw-.055,M.hw,e0,5.25);for(let p0=0;p0<2;p0++){const Z=K-.395+.405*p0;X(s.shutterG,Z,Z+.385,M.hw-.071,M.hw-.055,e0+.04,5.21)}X(s.terra,K-.5,K+.5,M.hw-.2,M.hw,e0-.065,e0),s.painted.horizontal(xe(l,K-.5,K+.5,H*M.hw,H*(M.hw-.2)),e0-.065,!1);for(let p0=-4;p0<=4;p0++)X(s.ironB,K+p0*.11-.009,K+p0*.11+.009,M.hw-.168,M.hw-.15,e0,e0+.88);X(s.ironB,K-.46,K+.46,M.hw-.18,M.hw-.14,e0+.88,e0+.915);for(const p0 of[K-.46,K+.44])X(s.ironB,p0,p0+.02,M.hw-.14,M.hw,e0+.88,e0+.915)}{const K=(e0,p0,Z,d0,z0,g0)=>Ft(e0,l,27.85-d0,27.85+d0,-.52+p0,-.52+Z,z0,g0);for(const e0 of[-1,1]){const p0=e0*.575;K(s.painted,Math.min(.99*e0,1.54*e0),Math.max(.99*e0,1.54*e0),.14,0,2.56);for(let Z=-3;Z<=3;Z++){const d0=p0+Z*.135;K(s.ironB,d0-.013,d0+.013,.017,.04,2.3)}for(const Z of[.04,2.26])K(s.ironB,p0-.415,p0+.415,.021,Z,Z+.04);if(e0<0)for(let Z=0;Z<6;Z++){const d0=p0-.405+Z*.135;Ft(s.timber,l,27.85+.028,27.85+.075,-.52+d0,-.52+d0+.133,0,2.3)}}K(s.painted,-.16,.16,.14,0,2.3),K(s.painted,-.99,.99,.14,2.3,2.56),L(27.85,-.52,1.27,.575,2.56,.16),Ft(s.painted,l,27.85-1.56,27.85-1.43,-.52+.14,-.52+1.01,0,1.34),Ft(s.stucco,l,27.85-1.56,27.85-.14,-.52+1.01,-.52+1.14,0,1.34)}const F=x1.find(H=>H.id==="6265201UF1366N_part2");if(F){const[H,X]=[...F.ring].sort((ot,V0)=>kt(l,...ot)[0]-kt(l,...V0)[0]).slice(0,2).sort((ot,V0)=>kt(l,...ot)[1]-kt(l,...V0)[1]),K=X[0]-H[0],e0=X[1]-H[1],p0=Math.hypot(K,e0),Z=p0/2,d0=Jt([(H[0]+X[0])/2,(H[1]+X[1])/2],[e0,-K]),z0=(ot,V0,et,wt,xt,Nt,It)=>Ft(ot,d0,V0,et,wt,xt,Nt,It),g0=2.17,M0=1.08,k0=4.22,$0=5.7,C0=6.06,rt=2.2;v.push(Yn(d0,0,Z,0,k0,M0,g0,.32)),z0(s.stucco,.32,rt,-Z,Z,g0+M0,C0),s.soffit.horizontal(xe(d0,.32,rt,-M0,M0),g0+M0,!1),z0(s.painted,0,.32,-Z,Z,$0,C0),z0(s.painted,-.035,.32,-.083,.083,k0,$0),z0(s.painted,-.055,0,-Z,Z,$0,$0+.07),z0(s.painted,-.052,0,-Z,Z,k0-.1,k0),z0(s.ironB,-.065,0,-.054,.054,3.55,3.92),z0(s.ironB,-.265,-.065,-.02,.02,3.83,3.87),z0(s.pane,-.342,-.158,-.092,.092,3.51,3.83),z0(s.ironB,-.38,-.12,-.13,.13,3.83,3.89),z0(s.ironB,-.35,-.15,-.1,.1,3.46,3.51);for(const ot of[-.092,.092])z0(s.ironB,-.353,-.329,ot-.012,ot+.012,3.51,3.83);for(const ot of[-1,1]){const V0=(et,wt,xt,Nt,It,X0,nt)=>z0(et,wt,xt,ot>0?Nt:-It,ot>0?It:-Nt,X0,nt);V0(s.stucco,.32,rt,M0,Z,0,g0+M0),V0(s.painted,0,.32,Z-.16,Z,k0,$0),V0(s.timberDark,.12,.32,.083,Z-.16,k0,$0);for(let et=0;et<3;et++){const wt=(Z-.3)/3,xt=.12+et*wt;if(et===2){V0(s.timberDark,.065,.12,xt,xt+wt-.035,k0+.06,$0-.065);for(let Nt=0;Nt<18;Nt++){const It=k0+.092+.074*Nt;V0(s.timber,.043,.065,xt+.023,xt+wt-.058,It,It+.042)}}else V0(s.glass,.1,.12,xt,xt+wt-.035,k0+.06,$0-.065);et<2&&V0(s.timberDark,.085,.1,xt,xt+wt-.035,k0+.67,k0+.703)}}for(const ot of[-1,1]){const V0=ot<0?-Z+.16:.083,et=ot<0?-.083:Z-.16;z0(s.painted,-.075,.12,V0,et,k0,k0+.045),s.painted.horizontal(xe(d0,-.075,0,V0,et),k0,!1)}for(let ot=0;ot<16;ot++){const[V0,et]=r0(d0,-.589,(ot-7.5)*p0/16),wt=new as(.074,.012,5,9,Math.PI);wt.rotateY(Math.atan2(-d0.cz,d0.cx)).translate(V0,C0-.081,et),Es.push(wt)}e1(s,{p:X,d:[-d0.cx,-d0.cz],n:[-d0.ax,-d0.az],len:p0,H:C0},1.7)}Ft(s.painted,l,C.a1-.032,C.a1+.232,-1.7,C.hw,N,N+.055),z(C.a0,C.a1+.3,-1.7,C.hw),Ft(s.painted,l,C.a1,C.a1+.2,-1.7,C.hw,bt,N),i.push({p:r0(l,M.a0+.2,M.hw),q:r0(l,M.a1-.2,M.hw),n:[-l.cx,-l.cz],top:3.4}),i.push({p:r0(l,M.a1-.2,-M.hw),q:r0(l,M.a0+.2,-M.hw),n:[l.cx,l.cz],top:3.4});const V=[],U=[],O=new _t,Y=new _t,h0=(H,X,K,e0)=>{const[p0,Z]=r0(l,H,X),d0=new s0(-Math.sign(X)*l.cx,0,-Math.sign(X)*l.cz),z0=new Un().setFromUnitVectors(new s0(0,1,0),d0),g0=Yo([[.032,0],[.032,.004],[.026,.007],[.012,.01],[.011,.03]],0,0,0,16);V.push(g0.applyQuaternion(z0).translate(p0,bt+K,Z)),V.push(new Z1(e0,14,10).translate(p0+.045*d0.x,bt+K,Z+.045*d0.z))};for(const{side:H,along:X,width:K,height:e0,bays:p0}of Zs){const Z=(C0,rt,ot,V0,et,wt,xt)=>Ft(C0,l,rt,ot,H*Lt-Math.max(H*V0,H*et),H*Lt-Math.min(H*V0,H*et),bt+wt,bt+xt),d0=X-K/2,z0=X+K/2,g0=6.55,M0=gs/2,k0=p0[0]-M0,$0=p0[1]+M0;for(const[C0,rt]of[[0,k0],[p0[0]+M0,d0-.1],[z0+.1,p0[1]-M0],[$0,g0-.44],[g0+.44,y]])Z(s.painted,C0,rt,-A1-.06,0,-bt,2.65);Z(O,k0,$0,-.025,.016,-.04,tn),Z(s.painted,d0-.1,z0+.1,-.3,0,e0+.08,2.65),s.painted.horizontal(xe(l,d0-.1,z0+.1,H*Lt,H*(Lt+.27)),bt+e0+.08,!1),Z(s.terra,d0-.1,z0+.1,-.26,-.025,0,tn);for(const C0 of p0){const rt=C0-M0,ot=C0+M0,V0=A1,et=tn;Z(s.terra,rt,ot,-V0-.04,-.025,0,et);const wt=new Ln;wt.moveTo(-M0,2.1),wt.quadraticCurveTo(0,2.32,M0,2.1),wt.lineTo(M0,2.65),wt.lineTo(-M0,2.65),wt.closePath();const xt=new ts(wt,{depth:V0+.05,bevelEnabled:!1,curveSegments:18}),[Nt,It]=r0(l,C0,H*Lt+Math.min(H,0)*(V0+.05));xt.applyMatrix4(new Xe().makeBasis(new s0(l.ax,0,l.az),new s0(0,1,0),new s0(l.cx,0,l.cz)).setPosition(Nt,bt,It));const X0=new $t(xt,e.painted);X0.castShadow=X0.receiveShadow=!0,t.add(X0);const nt=H>0&&C0===p0[1],dt=nt?s.timberDark:s.timber,ut=(pt,zt,qt,n0,b0,j0,Z0)=>Z(pt,C0+zt,C0+qt,n0-V0,b0-V0,et+j0,et+Z0);ut(s.timberDark,-M0,M0,-.07,-.015,0,2.14),ut(s.timberDark,-.415,.415,-.016,.008,.015,1.99);for(const pt of[-1,1])ut(s.timberDark,pt*.438-.023,pt*.438+.023,-.016,.036,0,2.045),ut(dt,pt*.373-.036,pt*.373+.036,.007,.026,.02,1.98);for(const pt of[.02,.82,1.9])ut(dt,-.34,.34,.007,.026,pt,pt+.08);for(let pt=0;pt<6;pt++){const zt=-.33+pt*.11,qt=dt.seed;for(const[n0,b0]of[[.1,.82],[.9,1.9]])nt&&(dt.seed=-(b0-n0)),ut(dt,zt,zt+.106,.008,.017,n0,b0);dt.seed=qt}ut(s.glass,-.117,.117,.017,.02,1.23,1.49);for(const pt of[-.11,0,.11]){const[zt,qt]=r0(l,C0+pt,H*(Lt+V0-.034));U.push(new Eo(.011,.011,.36,10).translate(zt,bt+et+1.36,qt));for(const Z0 of[1.19,1.53]){const[J0,Gt]=r0(l,C0+pt,H*(Lt+V0-.023));Qe.push(new Z1(.017,10,6).translate(J0,bt+et+Z0,Gt))}const[n0,b0]=r0(l,C0,H*(Lt+V0-.051)),j0=new Un().setFromUnitVectors(new s0(0,1,0),new s0(l.ax,0,l.az));U.push(new Eo(.01,.01,.36,10).applyQuaternion(j0).translate(n0,bt+et+1.36+pt,b0))}if(h0(C0-.32,H*(Lt+V0-.025),et+.86,.03),nt)Z(s.terra,C0-.307,C0+.307,-.82,-.203,et,et+.004);else{Z(s.painted,C0-.37,C0+.37,-.82,-.14,et,et+.004);const pt=(zt,qt)=>{const n0=H*(Lt+qt);Y.horizontal(xe(l,zt-.035,zt+.035,n0-.035,n0+.035),bt+et+.006,!0,(b0,j0)=>{const[Z0,J0]=kt(l,b0,j0);return[.5-H*(Z0-zt)/.07,.5+H*(J0-n0)/.07]})};for(let zt=0;zt<10;zt++)pt(C0+(zt-4.5)*.073,.18);for(const zt of[-1,1])for(let qt=1;qt<=8;qt++)pt(C0+zt*.3285,.18+qt*.073)}Z(s.coir,C0-.29,C0+.29,-.81,-.22,et+.004,et+.019),Z(s.painted,rt,rt+.022,-.46,-.38,1.16,1.25)}Z(s.timberDark,d0-.1,z0+.1,-.25,-.19,tn,e0+.08);for(const C0 of[d0-.1,z0])Z(s.timberDark,C0,C0+.1,-.19,-.135,tn,e0),Z(s.timber,C0+.016,C0+.084,-.135,-.128,tn,e0);Z(s.timberDark,d0-.1,z0+.1,-.19,-.135,e0,e0+.08),Z(s.timber,d0-.084,z0+.084,-.135,-.128,e0,e0+.064);for(const C0 of[d0,X]){const rt=C0+K/2;Z(s.timberDark,C0+.004,rt-.004,-.19,-.16,tn+.004,e0);for(const[ot,V0]of[[.12,.79],[.9,e0-.1]]){const et=(xt,Nt)=>{const It=C0+.06+xt,X0=rt-.06-xt,nt=ot+xt,dt=V0-xt,ut=(zt,qt)=>{const[n0,b0]=r0(l,zt,H*(Lt+Nt));return[n0,bt+qt,b0]},pt=[ut(It,nt),ut(X0,nt),ut(X0,dt),ut(It,dt)];return H===1?pt.reverse():pt};let wt=et(0,.16);for(const[xt,Nt]of[[.011,.137],[.019,.137],[.028,.125],[.037,.125],[.052,.153]]){const It=et(xt,Nt);for(let X0=0;X0<4;++X0){const nt=(X0+1)%4;(xt===.028||xt===.037?s.timber:s.timberDark).quad(wt[X0],wt[nt],It[nt],It[X0])}wt=It}s.timber.quad(wt[0],wt[1],wt[2],wt[3],C0,ot)}}for(const C0 of[-.042,.042])for(const rt of[.24,.85,1.81]){const[ot,V0]=r0(l,X+C0,H*(Lt+.154));V.push(Yo([[0,0],[.011,.004],[.009,.01],[.009,.049],[.011,.055],[0,.059]],ot,bt+rt-.03,V0,10))}h0(X+H*(K/2-.042),H*(Lt+.16),.85,.021),Z(s.painted,g0-.44,g0+.44,-.3,0,0,.97),Z(s.painted,g0-.44,g0+.44,-.3,0,2.08,2.65),s.painted.horizontal(xe(l,g0-.44,g0+.44,H*Lt,H*(Lt+.17)),bt+2.08,!1),Z(s.terra,g0-.46,g0+.46,-.25,.065,.96,1),s.terra.horizontal(xe(l,g0-.46,g0+.46,H*Lt,H*(Lt-.065)),bt+.96,!1),Z(s.timberDark,g0-.44,g0+.44,-.25,-.17,1,2.08),qo(s,Z,g0-.44,g0,1,2.08,-.16,s.timberDark),qo(s,Z,g0,g0+.44,1,2.08,-.16,s.timberDark),Z(s.ironB,5.6,5.88,.001,.004,.196,.426);for(const C0 of[5.575,5.876])Z(s.painted,C0,C0+.029,0,.019,.17,.45);for(const C0 of[.17,.422])Z(s.painted,5.604,5.876,0,.019,C0,C0+.028);for(let C0=0;C0<10;C0++){const rt=.198+.0224*C0;Z(s.painted,5.604,5.876,.004,.014,rt,rt+.019)}}const y0=new $t(hs(U),e.ironGreen);y0.name="elena-door-grilles",y0.castShadow=y0.receiveShadow=!0,t.add(y0);const m0=new $t(hs(V),e.brass);m0.name="elena-brass-knobs",t.add(m0);const G0=to.signs[0],[B0,N0]=r0(l,Math.min(G0.along,g-G0.width/2-.05),Lt);u.push({x:B0,z:N0,y:bt+G0.up,nx:-l.cx,nz:-l.cz,text:G0.text.join(" "),w:G0.width});const ct=to.hatch;Ft(s.painted,l,ct.along-ct.width/2,ct.along+ct.width/2,Lt-.025,Lt,ct.up-ct.height/2,ct.up+ct.height/2);const w0=new _t;ec(s,l,to.lantern.along,kn,w0);const[st,lt]=r0(l,to.lantern.along,0),E0=new $t(Yo([[0,0],[.018,.006],[.03,.021],[.031,.038],[.016,.067],[.014,.082]],st,kn-.386,lt,16),e.ceramicWhite);E0.name="elena-unlit-globe",t.add(E0);{const H=r0(l,-.3,Lt+.3),X=r0(l,-.3,-Lt-.3),K=X[0]-H[0],e0=X[1]-H[1],p0=Math.hypot(K,e0),Z=[K/p0,e0/p0];e1(s,{p:H,d:Z,n:[Z[1],-Z[0]],len:p0,H:b})}{const H=eo.gateway,X=H.opening[1],K=H.thickness/2,e0=new Ln;e0.moveTo(-X-.16,0),e0.lineTo(-X,0),e0.lineTo(-X,H.archSpring),e0.absellipse(0,H.archSpring,X,H.archCrown-H.archSpring,Math.PI,0,!0,0),e0.lineTo(X,0),e0.lineTo(X+.16,0),e0.lineTo(X+.16,H.top-.13),e0.quadraticCurveTo(0,H.top+.13,-X-.16,H.top-.13);const p0=new ts(e0,{depth:H.thickness,bevelEnabled:!1,curveSegments:24});p0.rotateY(Math.atan2(Ne.ax,Ne.az));const[Z,d0]=r0(Ne,-K,0);p0.translate(Z,0,d0),v.push(p0);const z0=new Ln,g0=H.top-.13;z0.moveTo(-.98,g0-.02),z0.quadraticCurveTo(0,g0+.27,.98,g0-.02),z0.lineTo(.98,g0+.065),z0.quadraticCurveTo(0,g0+.355,-.98,g0+.065);const M0=new ts(z0,{depth:.42,bevelEnabled:!1,curveSegments:24}),[k0,$0]=r0(Ne,-.21,0);M0.rotateY(Math.atan2(Ne.ax,Ne.az)).translate(k0,0,$0),v.push(M0);for(const[X0,nt,dt]of[[-1.75,.28,.38],[-2.15,.28,.38],[-2.9,-.55,.32]]){const ut=dt/2;Ft(s.ironB,Ne,X0-ut,X0+ut,nt-ut,nt+ut,0,.004),Ft(s.rubber,Ne,X0-ut+.011,X0+ut-.011,nt-ut+.011,nt+ut-.011,.004,.007),Ft(s.ironB,Ne,X0-.016,X0+.016,nt-.04,nt+.04,.007,.009)}for(const X0 of H.points){const nt=kt(Ne,X0[0],X0[1])[1],dt=Math.sign(nt),ut=(J0,Gt,Se,ze,ie,Rt,Ut)=>Ft(J0,Ne,Gt,Se,Math.min(ze*dt,ie*dt),Math.max(ze*dt,ie*dt),Rt,Ut);ut(s.stucco,-K,K,X+.15,Math.abs(nt),0,H.height),ut(s.painted,-K-.025,K+.025,X+.14,Math.abs(nt),1.99,2.06);for(let J0=0;J0<=8;J0++){const Gt=-.9+.091*J0,Se=J0===0||J0===8?.018:.009;ut(s.ironG,Gt-Se,Gt+Se,X-.044,X-.016,.045,1.99)}for(const J0 of[.045,.26,1.01,1.78,1.96])ut(s.ironG,-.92,-.15,X-.05,X,J0,J0+.032);for(const J0 of[.23,1.54])ut(s.ironB,-.22,-.1,X-.06,X+.04,J0,J0+.07);const pt=dt>0?1.36:1.15;ut(s.painted,.13,8.75,pt,pt+.18,0,dt>0?2.78:1.88),ut(s.painted,.13,8.75,pt-.025,pt+.205,1.87,1.94);const zt=dt>0?2.55:1.02,qt=dt>0?1.62:1.07;ut(s.timberDark,zt,zt+qt,pt-.03,pt,.62,2.02);for(let J0=0;J0<28;J0++)ut(s.timber,zt,zt+qt,pt-.045,pt-.03,.63+J0*.049,.67+J0*.049);ut(s.painted,zt-.065,zt+qt+.065,pt-.22,pt,.51,.6),ut(s.terra,zt-.08,zt+qt+.08,pt-.24,pt,.6,.635);for(let J0=0;J0<=12;J0++){const Gt=zt+qt*J0/12;ut(s.ironG,Gt-.011,Gt+.011,pt-.212,pt-.19,.63,2.07)}for(const J0 of[.7,1.46,2.04]){ut(s.ironG,zt,zt+qt,pt-.22,pt-.18,J0,J0+.028);for(const Gt of[zt,zt+qt])ut(s.ironG,Gt-.012,Gt+.012,pt-.2,pt,J0,J0+.028)}for(const J0 of[1.3,2.2,4.7,5.6,6.5,7.4])ut(s.painted,J0-.4,J0+.4,.79,pt,0,.31),ut(s.coir,J0-.36,J0+.36,.84,pt-.05,.31,.32);const[n0,b0]=r0(Ne,.16,dt*1.01),[j0,Z0]=r0(Ne,.16,dt*2.38);i.push({p:[n0,b0],q:[j0,Z0],n:[-Ne.ax,-Ne.az],top:2.42,base:1.65})}const C0=ea.walls.find(X0=>X0.id==="elena-north-corner-patio-wall");for(let X0=0;X0<2;X0++){const nt=C0.points[X0],dt=C0.points[X0+1],ut=Math.hypot(dt[0]-nt[0],dt[1]-nt[1]),pt=[(dt[0]-nt[0])/ut,(dt[1]-nt[1])/ut],zt=[pt[1],-pt[0]],qt={p:nt,d:pt,n:zt,H:C0.height},n0=sn(qt);n0(s.stucco,X0===1?.012:-.12,ut,-C0.thickness,0,0,C0.height),n0(s.painted,-.14,ut+.14,-C0.thickness-.03,.04,C0.height,C0.height+.065);const b0=(j0,Z0=0)=>[nt[0]+j0*pt[0]+Z0*zt[0],nt[1]+j0*pt[1]+Z0*zt[1]];if(X0)Rh(s,qt,t,e,c,K1.lamp.out+C0.thickness/2);else{const{centre:j0,y:Z0,tileW:J0,words:Gt,gap:Se}=K1.sign,[ze,ie]=b0(j0-.04);u.push({x:ze,z:ie,y:Z0,nx:zt[0],nz:zt[1],text:Gt.join(" "),w:Gt.join("").length*J0+2*Se});const Rt=C0.doors[0],Ut=Math.hypot(Rt.at[0]-nt[0],Rt.at[1]-nt[1]);for(let re=0;re<10;re++){const de=Ut+Rt.width*(re/10-.5);n0(s.timberDark,de,de+Rt.width/10-.003,0,.046,0,Rt.height)}n0(s.ironB,Ut-.07,Ut-.035,.04,.1,1.07,1.14)}for(const j0 of K1.climbers.filter(Z0=>Z0.segment===X0))i.push({p:b0(j0.from),q:b0(j0.to),n:zt,top:j0.base+j0.height-.17,base:j0.base,stemAt:X0===0?.36:void 0})}const rt=We.doorWidth/2;Ft(s.painted,d,-2.5/2,We.wallWidth/2,-.09,.09,0,We.wallHeight+We.rise);const ot=s.painted.seed,V0=s.terra.seed;s.painted.seed=s.terra.seed=-1;for(const X0 of We.steps){Ft(s.painted,d,-X0.width/2,X0.width/2,X0.front,X0.back,0,X0.top-.02),Ft(s.painted,d,-X0.width/2+.001,X0.width/2-.001,X0.front+.002,X0.back-.001,X0.top-.02,X0.top-.003);for(let nt=0;nt<6;nt++){const dt=X0.width*(nt/6-.5);Ft(s.terra,d,dt,dt+X0.width/6-.004,X0.front,X0.back-.004,X0.top-.02,X0.top)}}s.painted.seed=ot,s.terra.seed=V0;{const{height:X0,ring:nt}=We.bed,[dt,ut]=We.steps,[pt,zt]=kt(d,nt[0][0],nt[0][1]),[qt,n0]=kt(d,...r0(Ot,0,.92)),b0=ut.width/2,j0=dt.width/2+.14,Z0=-.18/2,J0=(Rt,Ut)=>r0(d,Rt,Ut),Gt=[J0(b0,Z0),J0(b0,ut.back),J0(b0,dt.back),J0(j0-.003,dt.back),J0(j0-.003,n0-.003),J0(qt,n0-.003),J0(qt,Z0)],Se=(Rt,Ut,re)=>s.painted.quad([Ut[0],re,Ut[1]],[Rt[0],re,Rt[1]],[Rt[0],X0,Rt[1]],[Ut[0],X0,Ut[1]]);Se(Gt[1],Gt[2],ut.top-.02);for(let Rt=2;Rt<Gt.length-1;Rt++)Se(Gt[Rt],Gt[Rt+1],Rt===2?dt.top-.02:-.012);const ze=X0-.06,ie=[J0(j0+.035,zt+.105),J0(j0+.035,dt.back+.035),J0(pt+.014,dt.back+.035),J0(pt+.014,Z0-.11),J0(qt-.06,Z0-.11),J0(qt-.06,zt+.105)];s.painted.horizontal(Gt,X0,!0,void 0,[ie]);for(let Rt=0;Rt<ie.length;Rt++)Se(ie[Rt],ie[(Rt+1)%ie.length],ze);s.coir.horizontal(ie,ze)}{const{ring:X0,height:nt}=We.eastPlanter,[,,[dt],[,ut],[pt]]=X0.map(([Rt,Ut])=>kt(d,Rt,Ut)),[zt,qt,n0]=We.steps,b0=-qt.width/2,j0=-.18/2,Z0=(Rt,Ut)=>r0(d,Rt,Ut),J0=pt+.12,Gt=[Z0(b0,j0),Z0(b0,n0.front),Z0(b0,qt.back-.004),Z0(b0,zt.back),Z0(-zt.width/2,zt.back),Z0(dt,zt.back),Z0(dt,ut+.03),Z0(dt-.009,ut+.009),Z0(dt-.03,ut),Z0(J0,ut),Z0(J0,-1.119),Z0(pt-.018,-1.119),Z0(pt-.018,j0),Z0(-2.5/2,j0)],Se=(Rt,Ut,re)=>{for(let de=0;de<re;de++){const[Pe,Ee]=Rt[de],[De,Ze]=Rt[(de+1)%Rt.length],ye=Ut[de]??-.012;ye>=nt||s.painted.quad([Pe,ye,Ee],[De,ye,Ze],[De,nt,Ze],[Pe,nt,Ee])}};Se(Gt,[n0.top,qt.top-.02,qt.top,zt.top-.02],Gt.length-1);const ze=[Z0(pt+.1,ut+.12),Z0(dt,ut+.12),Z0(dt,j0-.09),Z0(pt+.1,j0-.09)];s.painted.horizontal(Gt,nt,!0,void 0,[ze]);const ie=nt-.065;Se(ze,ze.map(()=>ie),ze.length),s.coir.horizontal(ze,ie)}{const X0=We.rise,nt=X0+We.doorHeight,dt=rt-.054,ut=dt-.077,pt=s.timberDark,zt=pt.seed,qt=(Rt,Ut,re)=>{const[de,Pe]=r0(d,Rt,Ut);return[de,re,Pe]},n0=[[X0+.009,X0+.124],[X0+.67,X0+.819],[nt-.168,nt-.079]];Ft(pt,d,-rt,rt,-.098,-.086,X0,nt);for(const[Rt,Ut]of[[n0[0][1],n0[1][0]],[n0[1][1],n0[2][0]]]){const re=Ut-Rt,de=bt+tn+.1;pt.seed=-re;for(let Pe=0;Pe<4;Pe++){const Ee=ut*(Pe*.5-1),De=Ee+ut*.5,Ze=(vo,Oe)=>[Pe%2?.106-vo:vo,de+(Pe<2?Oe:re-Oe)],ye=(vo,Oe,j,B,J,Q)=>pt.quadUV(qt(vo,Oe,Rt),qt(vo,Oe,Ut),qt(B,J,Ut),qt(B,J,Rt),Ze(j,0),Ze(j,re),Ze(Q,re),Ze(Q,0));ye(Ee,-.098,0,Ee+.005,-.108,.003),ye(Ee+.005,-.108,.003,De-.005,-.108,.103),ye(De-.005,-.108,.103,De,-.098,.106)}}pt.seed=zt;for(const Rt of[-1,1]){const Ut=(re,de,Pe,Ee)=>Ft(pt,d,Rt>0?re:-de,Rt>0?de:-re,Pe,-.097,X0,Ee);Ut(ut,dt,-.13,nt-.079),Ut(dt+.009,rt,-.125,nt-.046),Ut(dt+.017,dt+.032,-.142,nt-.061)}Ft(pt,d,-rt,rt,-.125,-.097,nt-.046,nt),Ft(pt,d,-dt-.032,dt+.032,-.142,-.097,nt-.061,nt-.046),pt.horizontal(xe(d,-dt-.032,dt+.032,-.142,-.098),nt-.061,!1);for(const[Rt,Ut]of n0){const re=(de,Pe,Ee,De)=>pt.quadUV(qt(-ut,Pe,de),qt(-ut,De,Ee),qt(ut,De,Ee),qt(ut,Pe,de),[de,0],[Ee,0],[Ee,2*ut],[de,2*ut]);re(Rt,-.098,Rt,-.124),re(Rt,-.124,Rt+.007,-.13),re(Rt+.007,-.13,Ut-.007,-.13),re(Ut-.007,-.13,Ut,-.124),re(Ut,-.124,Ut,-.098)}const b0=-dt+.041,j0=X0+.81;Ft(s.ironB,d,b0-.017,b0+.017,-.141,-.128,j0-.126,j0+.058),Ft(s.ironB,d,b0-.009,b0+.009,-.18,-.139,j0-.009,j0+.009),Ft(s.ironB,d,b0-.012,b0+.079,-.184,-.17,j0-.009,j0+.009);const[Z0,J0]=r0(d,b0+.049,-.129),Gt=new s0(-d.cx,0,-d.cz),Se=new Un().setFromUnitVectors(new s0(0,1,0),Gt),ze=Yo([[.03,0],[.03,.007],[.014,.014],[.013,.03],[.027,.036],[.032,.053],[.025,.071],[0,.079]],0,0,0,16);Qe.push(ze.applyQuaternion(Se).translate(Z0,j0-.091,J0));for(const Rt of[-rt-We.frame.width,rt])Ft(s.painted,d,Rt,Rt+We.frame.width,-.15,.1,0,2.36);Ft(s.painted,d,-rt,rt,-.15,.1,nt,2.36),s.painted.horizontal(xe(d,-rt,rt,-.15,-.125),nt,!1);const ie=(Rt,Ut,re,de,Pe)=>{const Ee=Ze=>{const ye=Rt*(Ze/8-1),vo=.0275*(1+Math.cos(Math.PI*ye/Rt)),Oe=(j,B)=>{const[J,Q]=r0(d,ye,j);return[J,B+vo,Q]};return[Oe(Ut-.06,de),Oe(-Ut,de),Oe(-Ut,re),Oe(Ut-.06,re)]};let De=Ee(0);s.painted.quad(De[0],De[1],De[2],De[3]);for(let Ze=1;Ze<=16;Ze++){const ye=Ee(Ze);for(let vo=Pe?0:1;vo<4;vo++){const Oe=(vo+1)%4;s.painted.quad(De[vo],ye[vo],ye[Oe],De[Oe])}De=ye}s.painted.quad(De[3],De[2],De[1],De[0])};ie(We.frame.copingHalfWidth-.027,.177,2.3,2.346,!1),ie(We.frame.copingHalfWidth,.205,2.34,2.395,!0)}const et=ea.walls.find(X0=>X0.id==="cervantes-north-garden-wall-west"),[wt,xt]=et.points,Nt=Jt(xt,[wt[0]-xt[0],wt[1]-xt[1]]),It=Math.hypot(wt[0]-xt[0],wt[1]-xt[1]);Ft(s.painted,Nt,0,It,-.11,.11,0,et.height+Qt),Ft(s.painted,Nt,0,It,-.14,.14,et.height+Qt,et.height+Qt+.065);for(const X0 of[.15,2.6,6.2,9.5,13.8,18.3,21.6,25.2,28.7])i.push({p:r0(Nt,X0,-.13),q:r0(Nt,X0+2.12,-.13),n:[-Nt.cx,-Nt.cz],top:2.75,base:1.25});for(const X0 of[-.535,-.175])Ft(s.ironB,Ot,-1.015,-.665,X0-.175,X0+.175,0,.004),Ft(o,Ot,-1.004,-.676,X0-.164,X0+.164,.004,.006);fo.forEach((X0,nt)=>{const dt=Qt*(nt+1)/fo.length,[ut,pt,zt,qt]=xe(Ot,X0,fo[nt+1]??co,.02,.78),n0=(b0,j0,Z0=0)=>s.painted.quad([b0[0],Z0,b0[1]],[j0[0],Z0,j0[1]],[j0[0],dt,j0[1]],[b0[0],dt,b0[1]],0,Z0);n0(pt,ut),n0(qt,zt),n0(ut,qt,Qt*nt/fo.length),nt===fo.length-1&&n0(zt,pt),Ft(o,Ot,X0-.016,X0+.095,.01,.78,dt-.043,dt+.004)})}gh(s,e,t,u,i);const x0=je,ht=6.05;Ft(s.stucco,x0,jo,So,-ve-.3,-ve,0,ht),Ft(s.stucco,x0,jo,So,ve,ve+.3,0,ht),Ft(s.painted,x0,jo,So,-ve,ve,Oo,Oo+.25),Ft(s.stucco,x0,jo,So,-ve-.3,ve+.3,ht-.2,ht),s.soffit.horizontal(xe(x0,jo,So,-ve,ve),Oo,!1),v.push(Yn(x0,jo-.3,ve+.3,0,ht,ve-.1,Qt+1.48,.3)),v.push(Yn(x0,So-.3,ve+.3,0,ht,1.1,Qt+1.73,.3));{const[H,X]=r0(x0,3.4,0);ec(s,x0,3.4,Oo),a.push({x:H,y:Oo-.39,z:X}),c.push({x:H,y:Oo-.39,z:X,hanging:!0});const K=r0(x0,jo-.3,-ve-.3),e0=r0(x0,jo-.3,ve+.3),p0=e0[0]-K[0],Z=e0[1]-K[1],d0=Math.hypot(p0,Z),z0=[p0/d0,Z/d0];e1(s,{p:K,d:z0,n:[-x0.ax,-x0.az],len:d0,H:ht});const g0=r0(x0,1.68,ve-.01);u.push({x:g0[0],y:Qt+1.74,z:g0[1],nx:-x0.cx,nz:-x0.cz,text:"CALLE MIGUEL 1 19",w:1.04});for(const M0 of[-1,1]){const k0=($0,C0,rt,ot,V0,et,wt)=>Ft($0,x0,C0,rt,M0*ve-Math.max(M0*ot,M0*V0),M0*ve-Math.min(M0*ot,M0*V0),Qt+et,Qt+wt);k0(s.painted,jo,7.1,0,.045,0,.14),k0(s.timberDark,2.24,3.96,0,.084,0,2.3),k0(s.painted,2.18,4.02,0,.26,0,.095),k0(s.terra,2.23,3.97,.08,.24,.095,.11);for(const $0 of[2.33,3.11]){k0(s.timber,$0,$0+.76,.084,.11,.11,2.22);for(const[C0,rt]of[[.2,.86],[.97,2.13]])k0(s.timberDark,$0+.08,$0+.68,.11,.132,C0,rt),k0(s.timber,$0+.11,$0+.65,.132,.145,C0+.035,rt-.035)}for(const $0 of[3.02,3.16])k0(s.ironB,$0,$0+.034,.11,.19,.92,.98);k0(s.timberDark,5.13,5.91,0,.035,1,2.08);for(let $0=0;$0<18;$0++)k0(s.timber,5.16,5.88,.035,.056,1.04+.055*$0,1.08+.055*$0);k0(s.terra,5.08,5.96,0,.13,.96,1)}}{const H=Bo.find($0=>$0.id==="miguel-inner"),X=H.pts[H.pts.length-2],K=H.pts[H.pts.length-1],e0=Jt(X,[K[0]-X[0],K[1]-X[1]]),p0=Math.hypot(K[0]-X[0],K[1]-X[1]);v.push(Yn(e0,p0-.6,2.6,0,3.6,.85,Qt+2,.35));for(const $0 of[-1,1]){const C0=(V0,et,wt,xt,Nt,It,X0)=>Ft(V0,Te,et,wt,$0>0?xt:-Nt,$0>0?Nt:-xt,Qt+It,Qt+X0);C0(s.painted,-.36,Mo-.94,1.27,1.55,0,3.4),C0(s.timberDark,1.08,2.58,1.2,1.275,0,2.25);for(const V0 of[1.14,1.85]){for(const[et,wt]of[[.12,.84],[.95,2.15]])C0(s.timber,V0,V0+.65,1.18,1.2,et,wt);C0(s.ironB,V0+.53,V0+.58,1.13,1.19,.89,.95)}C0(s.painted,1.03,2.63,1.03,1.265,0,.08);const rt=r0(Te,Mo-1,$0*.54),ot=r0(Te,Mo-1,$0*1.7);i.push({p:rt,q:ot,n:[-Te.ax,-Te.az],top:3.28,base:2.48})}s.soffit.horizontal(xe(Te,-.35,Mo,-1.27,1.27),Oo,!1),Ft(s.painted,Te,-.35,Mo,-1.4,1.4,Oo,Oo+.24);for(const $0 of[2.55,7.35])ec(s,Te,$0,Oo);for(const $0 of[-1,1]){const C0=1.27*$0,rt=Math.min(C0,C0-$0*.05),ot=Math.max(C0,C0-$0*.05);Ft(s.timberDark,Te,6.35,7.26,rt,ot,Qt,Qt+2.14);for(let V0=0;V0<3;V0++)Ft(s.timber,Te,6.43,7.18,rt-.02,ot+.02,Qt+.16+V0*.63,Qt+.71+V0*.63)}v.push(Yn(Te,Mo-1.18,1.55,0,4,1.05,Qt+1.68,.24));const Z=r0(e0,p0-.6,2.6),d0=r0(e0,p0-.6,-2.6),z0=d0[0]-Z[0],g0=d0[1]-Z[1],M0=Math.hypot(z0,g0),k0=[z0/M0,g0/M0];e1(s,{p:Z,d:k0,n:[k0[1],-k0[0]],len:M0,H:3.6})}const Y0=(H,X)=>{const[K,e0]=kt(Ot,H,X);return K>-.95&&K<4.3&&e0<0},W0=(H,X)=>Tr(r,H,X),Q0=(H,X)=>xo(ho[1],H,X,.35)||xo(ho[2],H,X,.35)||xo(ho[3],H,X,.35)||xo(ho[0],H,X,.1);for(const H of Bo){let X=0;for(let K=0;K+1<H.pts.length;K++){const e0=H.pts[K],p0=H.pts[K+1],Z=Math.hypot(p0[0]-e0[0],p0[1]-e0[1]),d0=[(p0[0]-e0[0])/Z,(p0[1]-e0[1])/Z];for(const z0 of[-1,1]){const g0=[-d0[1]*z0,d0[0]*z0],M0=.3;let k0=null,$0=null;const C0=ot=>{if(k0===null)return;const V0=k0,et=ot,wt=e0[0]+d0[0]*((V0+et)/2)+g0[0]*(H.hw+.06),xt=e0[1]+d0[1]*((V0+et)/2)+g0[1]*(H.hw+.06),Nt=di(wt,xt);if(H.id==="cervantes"&&z0>0&&(K===2||K===1&&V0>Z-1.3)){k0=null;return}if(H.id==="cervantes"&&K===1&&z0<0&&Math.abs(et-12.6)<.01&&V0<11.28){const It=(j0,Z0,J0)=>[e0[0]+d0[0]*j0+g0[0]*Z0,J0,e0[1]+d0[1]*j0+g0[1]*Z0],X0=[[V0,.75,.87,Nt+.2],[11.28,.75,.87,Nt+.2],[12.01,.785,.92,.014],[12.29,.86,.95,.014],[12.34,.911,.946,.014]].map(([j0,Z0,J0,Gt])=>[It(j0,Z0,0),It(j0,J0,0),It(j0,Z0,Gt),It(j0,J0,Gt)]),[nt,dt,ut,pt]=X0[0];s.painted.quad(dt,nt,ut,pt);for(let j0=1;j0<X0.length;j0++){const[Z0,J0,Gt,Se]=X0[j0-1],[ze,ie,Rt,Ut]=X0[j0];s.painted.quad(Z0,ze,Rt,Gt),s.painted.quad(ie,J0,Se,Ut),s.painted.quad(Se,Gt,Rt,Ut)}const[zt,qt,n0,b0]=X0[X0.length-1];s.painted.quad(zt,qt,b0,n0),k0=null;return}if(H.id==="cervantes"&&K===2){const It=(nt,dt,ut)=>[e0[0]+d0[0]*nt+g0[0]*dt,ut,e0[1]+d0[1]*nt+g0[1]*dt],X0=[V0,...V0<co&&et>co?[co]:[],et];for(let nt=1;nt<X0.length;nt++){const dt=X0[nt-1],ut=X0[nt],pt=.18+Qt*Math.min(1,dt/co),zt=.18+Qt*Math.min(1,ut/co),qt=z0>0?.75:.87,n0=1.62-qt;s.painted.quad(It(dt,qt,pt),It(dt,n0,pt),It(ut,n0,zt),It(ut,qt,zt)),s.painted.quad(It(dt,qt,0),It(dt,qt,pt),It(ut,qt,zt),It(ut,qt,0)),s.painted.quad(It(ut,n0,0),It(ut,n0,zt),It(dt,n0,pt),It(dt,n0,0))}k0=null;return}s.painted.obox(wt,xt,d0[0],d0[1],et-V0,.12,0,Nt+.2),k0=null},rt=ot=>{if($0===null)return;const V0=$0,et=ot;if(et-V0>.5){const wt=H.front+.13,xt=e0[0]+d0[0]*((V0+et)/2)+g0[0]*wt,Nt=e0[1]+d0[1]*((V0+et)/2)+g0[1]*wt,It=K===2&&z0<0&&Math.abs(V0-4.2)<.01&&et===Z,X0=H.id==="cervantes"&&(It||cc(xt,Nt))?Jo([s.stucco.idx,s.painted.idx]):void 0,nt=1.85;s.stucco.obox(xt,Nt,d0[0],d0[1],et-V0,.26,-.02,nt),s.painted.obox(xt,Nt,d0[0],d0[1],et-V0+.02,.32,nt,nt+.06),s.painted.obox(xt,Nt,d0[0],d0[1],et-V0,.2,nt+.06,nt+.12),X0==null||X0();const dt=[e0[0]+d0[0]*V0+g0[0]*H.front,e0[1]+d0[1]*V0+g0[1]*H.front],ut=[e0[0]+d0[0]*et+g0[0]*H.front,e0[1]+d0[1]*et+g0[1]*H.front];i.push({p:dt,q:ut,n:[-g0[0],-g0[1]],top:nt+.1})}$0=null};for(let ot=0;ot<Z;ot+=M0){const V0=ot+M0/2,et=e0[0]+d0[0]*V0+g0[0]*(H.hw+.06),wt=e0[1]+d0[1]*V0+g0[1]*(H.hw+.06);let xt=!W0(et,wt)&&!Q0(et,wt);for(const Gt of Bo)Gt!==H&&On(Gt,et,wt).d<Gt.hw+.1&&(xt=!1);for(const Gt of ho)xo(Gt,et,wt,.05)&&(xt=!1);et>Zt.x0&&et<Zt.x1&&wt>Zt.z0&&wt<Zt.z1&&(xt=!1);const Nt=H.id==="pool-link"||H.id==="elena-north"&&V0<ii+8.8,It=H.id==="cervantes"&&z0>0&&Math.abs(kt(d,et,wt)[0])<.72,X0=H===hi||H===la&&(X+V0>27.4||X+V0<(z0>0?18.6:10)),nt=H.id==="cervantes"&&z0<0&&Y0(et,wt);(It||Nt||X0||nt)&&(xt=!1);const dt=H.id==="cervantes"&&cc(et,wt);xt&&!dt&&k0===null&&(k0=ot),(!xt||dt)&&C0(ot);const ut=e0[0]+d0[0]*V0+g0[0]*(H.front+.15),pt=e0[1]+d0[1]*V0+g0[1]*(H.front+.15);let zt=!W0(ut,pt)&&!Q0(ut,pt)&&!bc(ut,pt,.3);for(const Gt of Bo)Gt!==H&&On(Gt,ut,pt).d<Gt.front+.05&&(zt=!1);Math.hypot(ut+145.08,pt-52.69)<3.3&&(zt=!1),(X0||nt||Nt||H.id==="elena-north"&&z0>0&&V0>33||H.id==="cervantes"&&z0>0&&X+V0>12.5)&&(zt=!1),zt&&$0===null&&($0=ot),zt||rt(ot);const qt=(H.hw+.15+H.front)/2,n0=e0[0]+d0[0]*V0+g0[0]*qt,b0=e0[1]+d0[1]*V0+g0[1]*qt,[j0,Z0]=kt(Ot,n0,b0);!(j0>-.8&&j0<4.2&&Z0<-.7&&Z0>-3)&&xt&&!W0(n0,b0)&&!bc(n0,b0,.1)&&Math.round(V0/M0)%2===0&&f.push({x:n0,z:b0,nx:g0[0],nz:g0[1],width:H.front-H.hw-.2,lane:H.id,s:X+V0})}C0(Z),rt(Z)}X+=Z}}s.painted.obox((Zt.x0+Zt.x1)/2,Zt.z1+.1,1,0,Zt.x1-Zt.x0,.2,0,.5),wh(s),O5(s),Y5(t,e);const L0=(H,X,K=!0,e0="")=>{if(!H.vertexCount)return;const p0=new $t(H.build(),X);p0.castShadow=K,p0.receiveShadow=!0,p0.name=e0,t.add(p0)};L0(O,At({key:"elena-sill",surface:`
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
}`}),!0,"elena-whitewash"),L0(w0,At({key:"elena-pendant-glass",transparent:!0,physical:!0,params:{transparent:!0,depthWrite:!1,side:_o},surface:`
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
  vec2 centre = axis*(${to.lantern.along}-uCoverB[0].x);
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
}`}),!1,"elena-pendant-glass"),L0(n,wi(),!0,"eva-whitewash"),L0(s.stucco,e.stucco,!0,"stucco"),L0(s.painted,e.painted,!0,"painted"),L0(s.glass,e.glass,!1,"glass"),L0(s.timber,e.timber,!0,"timber"),L0(s.timberDark,e.timberDark,!0,"timberDark"),L0(s.ironG,e.ironGreen,!0,"ironG"),L0(s.ironB,e.ironBlack,!0,"ironB"),L0(s.terra,e.terracotta,!0,"terra"),L0(s.eaveClay,e.pot,!0,"eave-course"),L0(s.roof,e.roof,!0,"roof"),L0(s.soffit,e.painted,!1,"soffit"),L0(s.lantern,e.lanternPane,!1,"lantern"),L0(s.pane,e.lanternPane,!1,"lantern-panes");{const H=new Z1(.032,12,8);for(const X of a){const K=new $t(H,e.bulb);K.position.set(X.x,X.y,X.z),K.scale.set(1,1.35,1),t.add(K)}}if(Qe.length){const H=new $t(hs(Qe),e.ironBlack);H.castShadow=!0,H.receiveShadow=!0,H.name="lantern-iron",t.add(H)}if(Es.length){const H=new $t(hs(Es),e.terracotta);H.castShadow=!0,H.receiveShadow=!0,H.name="tile-mouths",t.add(H)}L0(o,e.junctionStone,!0,"elena-inserts"),L0(Y,Ph(),!1,"elena-lion-border"),L0(s.ceramic,e.ceramicBlue,!1,"ceramic"),L0(s.awning,e.awning,!0,"awnings"),L0(s.shutterG,e.timberGreen,!0,"shutters-green"),L0(s.coir,e.coir,!1,"doormats"),L0(s.hose,e.hose,!0,"hose"),L0(s.rubber,e.rubber,!1,"rubber");for(const[H,X]of v.entries()){const K=new $t(X,H<2?e.painted:e.stucco);K.castShadow=!0,K.receiveShadow=!0,t.add(K)}return{group:t,masses:r,lanterns:c,climbers:i,beds:f,signs:u,bulbs:a}}function Ch(){return{stucco:dr(),stuccoWarm:dr(new Dt(1,.97,.92),"stuccoWarm"),painted:p5(),glass:x5(),timber:L1(new Dt(.3,.15,.07),"timber"),timberDark:L1(new Dt(.16,.085,.045),"timberDark"),timberBench:L1(new Dt(.11,.07,.045),"timberBench"),ironGreen:vc(new Dt(.035,.085,.055),"ironGreen"),ironBlack:vc(new Dt(.018,.018,.02),"ironBlack"),terracotta:v5(),rubber:g5(),roof:w5(),leaves:Ha("leaves",.72),bracts:Ha("bracts",.6),fronds:Ha("fronds",.5),bark:fa(),palmBark:fa(new Dt(.24,.19,.13),"palmbark"),pot:y5(),ceramicBlue:da(null,new Dt(.55,.62,.78),"ceramicBlue"),ceramicWhite:da(null,new Dt(.8,.8,.76),"ceramicWhite"),coping:M5(),steel:k5(),poolTile:A5(),awning:b5(),lantern:ur(7),lanternPane:T5(),bulb:ur(55),foliageCore:z5(),brass:S5(),lawnLime:At({key:"elena-rim",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float grain = vnoise(wp*185.);
  float mottling = fbm2(wp.xz*13.+wp.y*5.);
  s.albedo = vec3(.89,.87,.83)*(.95+.05*mottling+.03*grain);
  s.rough=.91;
  s.height=.00075*grain+.0011*mottling;
  return s;
}`}),junctionStone:At({key:"elena-aggregate",surface:mi+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  // IMG_2286/2355/2540. Only the three H3 nosings have this worn
  // edge. The two flush lids and E1 aggregate are separate below.
  float footprint = max(length(dFdx(wp)),length(dFdy(wp)));
  vec2 offset = wp.xz - vec2(${Ot.ox},${Ot.oz});
  vec2 axis = vec2(${Ot.ax},${Ot.az});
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
}`}),lawn:At({key:"elena-turf",uniforms:{uPoolPlan:{value:ri()}},surface:`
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
}`}),cushion:bs(new Dt(.72,.68,.6),"cushion"),lounger:bs(new Dt(.75,.74,.72),"loungerframe"),lifeRing:bs(new Dt(.75,.12,.06),"lifering"),lifeRingWhite:bs(new Dt(.8,.8,.78),"liferingw"),soil:bs(new Dt(.12,.08,.05),"soil"),timberGreen:L1(new Dt(.035,.11,.06),"timberGreen"),coir:I5(),hose:bs(new Dt(.03,.22,.06),"hose"),soilMound:E5()}}function Lh(e,o,t){const{water:n,id:s}=o,a=new _t,c=new _t,i=new _t;i.horizontal(n,s5);const f=n.map(([u,m],h)=>{const[r,p]=n[(h+n.length-1)%n.length],[l,b]=n[(h+1)%n.length],y=Math.hypot(b-p,l-r);return(x,g)=>[u+(b-p)*x/y,g,m-(l-r)*x/y]});let d=0;for(let u=0;u<n.length;u++){const m=(u+1)%n.length,h=f[u],r=f[m],p=d+Math.hypot(n[u][0]-n[m][0],n[u][1]-n[m][1]);c.quadUV(h(0,-.4),r(0,-.4),r(0,0),h(0,0),[d,-.4],[p,-.4],[p,0],[d,0]);const l=[[0,-.018],[-.032,-.012],[-.042,.006],[-.034,.023],[-.02,.03],[.06,.002],[.063,0]];for(let b=1;b<l.length;b++){const y=l[b-1],x=l[b];a.quadUV(h(...y),r(...y),r(...x),h(...x),[d,0],[p,0],[p,.03],[d,.03])}d=p}for(const[u,m,h]of[[c,t.poolTile,"mosaic"],[a,t.coping,"coping"],[i,P5(o),"water"]]){const r=new $t(u.build(),m);r.name=s+"-"+h,r.receiveShadow=!0,r.castShadow=h==="coping",e.add(r)}}function jh(e,o){const t=new lo;t.name="pool-gardens";const n=[];for(const h of o)Lh(t,h,e);const s=[],a=(h,r=.022)=>{const p=new $s(h.map(l=>new s0(...l)));s.push(new S1(p,h.length*7,r,10,!1))},c=(h,r)=>{s.push(new Eo(.055,.07,.028,16).translate(h,.014,r))};function i(h,r,p){const[l,b]=p,y=r[0]-h[0],x=r[1]-h[1],g=Math.hypot(y,x);for(const S of[-1,1]){const[z,w]=S<0?h:r,v=l+y*S/2,M=b+x*S/2;c(z,w),a([[z,0,w],[z,.59,w],[(z+v)/2,.79,(w+M)/2],[v,.56,M],[v,-.96,M]]),n.push({x:z,z:w,r:.09})}for(const S of[-.12,-.44,-.76])s.push(new Qo(g,.028,.1).rotateY(-Math.atan2(x,y)).translate(l,S,b))}for(const h of o)for(const r of h.ladders??[])i(...r);for(const{steps:h}of o){if(!h)continue;const{start:[r,p],forward:[l,b]}=h;for(const y of[-.35,.35]){const x=(S,z)=>[r+S*l-y*b,z,p+S*b+y*l],g=x(-.35,0);c(g[0],g[2]),a([g,x(-.35,.68),x(-.21,.86),x(.12,.8),x(.95,.39),x(1.11,.21),x(1.11,-.74)]),n.push({x:g[0],z:g[2],r:.08})}}for(const[h,r]of o.flatMap(p=>p.showers??[]))c(h,r),a([[h,0,r],[h,1.8,r],[h-.03,1.99,r],[h-.19,2.13,r],[h-.33,2.13,r],[h-.36,2.09,r]],.024),s.push(new Eo(.031,.068,.046,20).translate(h-.36,2.07,r)),s.push(new Eo(.027,.03,.07,16).rotateZ(Math.PI/2).translate(h-.041,1.04,r)),n.push({x:h,z:r,r:.07});const f=[],d=[];for(const[h,r]of o.flatMap(p=>p.covers??[]))f.push(new Eo(.14,.14,.008,48).translate(h,.004,r)),d.push(new Eo(.012,.012,.003,12).translate(h+.08,.009,r));for(const[h,r]of o.flatMap(p=>p.drains??[])){const p=new _t;p.box(h-.19,0,r-.19,h+.19,.006,r+.19),f.push(p.build()),d.push(new Eo(.15,.15,.006,48).translate(h,.009,r));for(const l of[.054,.079,.104,.129])s.push(new as(l,.004,6,48).rotateX(Math.PI/2).translate(h,.013,r));for(let l=0;l<4;l++)s.push(new Qo(.27,.005,.008).rotateY(l*Math.PI/4).translate(h,.014,r));s.push(new Eo(.042,.042,.01,24).translate(h,.015,r))}for(const[h,r]of[[f,e.coping],[d,e.ironBlack]]){if(!h.length)continue;const p=new $t(hs(h),r);p.receiveShadow=!0,t.add(p)}const u=[],m=[];for(const{centre:h,rings:r}of o)for(const[p,l]of r??[]){const b=Math.atan2(h[0]-p,h[1]-l);c(p,l),s.push(new Eo(.025,.031,1.23,12).translate(p,.615,l));const y=x=>x.translate(0,0,.104).rotateY(b).translate(p,.92,l);s.push(new Qo(.042,.04,.21).rotateY(b).translate(p+.08*Math.sin(b),1.135,l+.08*Math.cos(b))),u.push(y(new as(.287,.064,14,56)));for(let x=0;x<4;x++)m.push(y(new as(.287,.066,14,6,.32).rotateZ(x*Math.PI/2-.16))),m.push(y(new as(.351,.006,6,16,Math.PI/2).rotateZ(x*Math.PI/2)));n.push({x:p,z:l,r:.13})}for(const[h,r]of[[s,e.steel],[u,e.lifeRing],[m,e.lifeRingWhite]]){if(!h.length)continue;const p=new $t(hs(h),r);p.castShadow=p.receiveShadow=!0,t.add(p)}return{group:t,obstacles:n}}function Bh(e){const{group:o,obstacles:t}=jh(e,[Pa,Aa]),n=new _t,s=new _t;n.box(-.55,0,-.45,.55,.51,.45),n.box(-.575,.51,-.475,.575,.57,.475);for(const a of[-1,1]){const c=a*.265;s.box(c-.235,.048,.45,c+.235,.477,.454);for(let i=0;i<10;i++)n.box(c-.228,.062+.04*i,.454,c+.228,.09+.04*i,.472);s.box(c-.02,.38,.471,c+.02,.42,.485)}for(const[a,c]of[[n,e.painted],[s,e.ironBlack]]){const i=new $t(a.build(),c);i.position.set(-171.28,0,19.6),i.rotation.y=40.1*Math.PI/180,i.castShadow=i.receiveShadow=!0,o.add(i)}return t.push({x:-171.28,z:19.6,r:.72}),{group:o,obstacles:t}}function Fh(e,o,t=!1){const s=Math.max(96,Math.round(512/o*.22)),a=document.createElement("canvas");a.width=512,a.height=s;const c=a.getContext("2d");c.fillStyle="#e9e6dc",c.fillRect(0,0,512,s);const i=Math.max(1,Math.round(o/.15));c.strokeStyle="rgba(120,120,110,0.55)",c.lineWidth=2;for(let d=1;d<i;d++)c.beginPath(),c.moveTo(d/i*512,0),c.lineTo(d/i*512,s),c.stroke();if(c.strokeStyle="#1d3f8f",c.lineWidth=s*.06,c.strokeRect(s*.07,s*.07,512-s*.14,s-s*.14),c.fillStyle="#1d3f8f",c.font="600 "+Math.round(s*.5)+"px Georgia, 'Times New Roman', serif",c.textAlign="center",c.textBaseline="middle",c.fillText(e,512/2,s*.54,512*.86),e==="CALLE ELENA 18 36"){c.clearRect(0,0,512,s);let d=0;for(const u of e.split(" ")){const m=u.length*34;c.fillStyle="#14181e",c.fillRect(d,15,m,66),c.fillStyle="#faf9ed",c.font="bold 44px Georgia, serif",c.fillText(u,d+m/2,50,m-6),d+=m+12}}if(t||e==="CALLE DE ELENA"||e==="CALLE MIGUEL 1 19"){const d=512/e.length;c.clearRect(0,0,512,s),c.font="bold "+Math.round(s*.81)+"px Georgia, serif",[...e].forEach((u,m)=>{u!==" "&&(c.fillStyle="#181923",c.fillRect(m*d+1,0,d-2,s),c.fillStyle="#fffced",c.fillText(u,(m+.5)*d,s*.54,d-5))})}const f=new I1(a);return f.colorSpace=Tc,f.anisotropy=4,f}function o1(e,o=18){return new Hr(e.map(([t,n])=>new _e(t,n)),o)}function Nh(){const e=[[428,-8,180],[430,-6,90],[430,8,90],[425,13,0],[329,13,0],[325,10,-50],[323,4,0],[318,4,0],[315,8,35],[312,9,0],[106,9,0],[102,13,0],[96,13,0],[92,9,0],[69,9,0],[65,13,0],[60,13,0],[56,9,0]],o=new _t,t=64,n=o.vertex([0,-.008,0],[0,-1,0],0,0),s=o.vertex([0,.009,0],[0,1,0],0,0);let a=[];for(const[f,d,u]of e){const m=u*Math.PI/180,h=Array.from({length:t},(r,p)=>{const l=2*Math.PI*p/t,b=Math.cos(l),y=Math.sin(l),x=b*f/1e3,g=y*f/1e3;return o.vertex([x,d/1e3,g],[b*Math.sin(m),Math.cos(m),y*Math.sin(m)],x,g)});for(let r=0;r<t;r++){const p=(r+1)%t;a.length?(o.tri(a[r],h[r],h[p]),o.tri(a[r],h[p],a[p])):o.tri(n,h[r],h[p])}a=h}for(let f=0;f<t;f++)o.tri(s,a[(f+1)%t],a[f]);const c=At({key:"elena-lawn-cover",surface:`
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
}`}),i=new $t(o.build(),c);return i.name="elena-lawn-cover",i.position.set(-154.68,.098,61.42),i.receiveShadow=!0,i}function Vh(e,o){const t=new lo;t.name="props";const n=[],s=[];for(const g of o.signs){const S=g.h??(g.text.length<=3?.18:.22),z=new Ur(g.w,S),w=da(Fh(g.text,g.w,g.darkTiles),new Dt(.8,.8,.76),"sign-"+g.text.replace(/\s/g,"")),v=new $t(z,w);v.position.set(g.x+g.nx*.012,g.y,g.z+g.nz*.012),v.lookAt(g.x+g.nx,g.y,g.z+g.nz),t.add(v)}const a=o1([[0,0],[.17,0],[.2,.05],[.25,.42],[.28,.46],[.29,.5],[.255,.5],[.23,.46],[0,.44]]),c=o1([[0,0],[.11,0],[.13,.04],[.16,.28],[.18,.31],[.15,.31],[0,.29]]),i=o1([[0,0],[.12,0],[.2,.12],[.24,.3],[.2,.48],[.16,.52],[.18,.55],[.14,.55],[0,.5]]),f=o1([[0,0],[.22,0],[.27,.035],[.255,.04],[.2,.012],[0,.012]],24),d=[[0,0],[.17,0],[.18,.023],[.185,.07],[.245,.41],[.265,.417],[.272,.476],[.268,.486],[.249,.486],[.232,.436],[0,.436]],u=o1(d,32),m=u.getIndex().array,h=(d.length-1)*6,r=[],p=[];for(let g=0;g<m.length;g+=h){const S=g+h;r.push(...m.subarray(g,S-6)),p.push(...m.subarray(S-6,S))}u.setIndex(r.concat(p)),u.clearGroups(),u.addGroup(0,r.length,0),u.addGroup(r.length,p.length,1);const l=At({key:"elena-arch-clay",surface:`PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
      PS s = newPS();
      float height = wp.y - ${bt.toFixed(4)};
      float south = 1.0 - step(0.0, dot(wp.xz - vec2(${Mt.ox},${Mt.oz}), vec2(${Mt.cx},${Mt.cz})));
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
    }`}),b=(g,S,z,w,v="none",M=!1,k=0)=>{const E=k?new $t(u,[l,e.soil]):new $t(M?i:w?a:c,M?e.ceramicBlue:e.pot);k&&!w&&E.scale.set(.66,.64,.66),E.position.set(g,S+(k?.012*(w?1:.7):.03),z);const G=new $t(f,k?l:e.pot);G.position.set(g,S,z),G.scale.setScalar(w?1:.7),G.receiveShadow=!0,t.add(G),E.rotation.y=g*3.1,E.castShadow=!0,E.receiveShadow=!0,t.add(E);const D=w?.5:M?.55:.31;n.push({x:g,y:S+D+(k&&w?.47-k*.055:w?.45:.26),z,r:k&&w?.46:w?.48:.28,n:w?520:180,flower:v,hall:!!k}),s.push({x:g,z,r:w?.38:.25})};for(const g of[-1,1]){const[S,z]=r0(Mt,8.25,g);b(S,bt,z,!0,"none",!1,g)}const y=new _t,x=new _t;for(const[g,S]of[[9.55,-.91],[10.08,.92],[11.15,-.93],[11.55,.94]]){const[z,w]=r0(Mt,g,S),v=(M,k,E,G,D,A,T)=>{const[I,R]=r0(Mt,g+k,S+E);M.obox(I,R,Mt.ax,Mt.az,G,D,bt+A,bt+T)};v(y,0,0,.677,.395,0,.255),v(x,0,0,.636,.357,.255,.292);for(const M of[-1,1])v(y,M*.33,0,.04,.42,.255,.314),v(y,0,M*.19,.62,.04,.255,.314);s.push({x:z,z:w,r:.25}),n.push({x:z,y:bt+.57,z:w,r:.28,n:180,flower:"none",hall:!0});for(let M=0;M<3;M++){const[k,E]=r0(Mt,g+.24*M,S);n.push({x:k,y:bt+.81+M*.23+(S>0?.12:0),z:E,r:.34+.03*M,n:235,hall:!0})}}for(const g of[new $t(y.build(),e.painted),new $t(x.build(),e.soil)])g.castShadow=g.receiveShadow=!0,g.name="elena-hedge-bed",t.add(g);for(const[g,S,z]of[[1.78,-ve+.35,!0],[1.68,ve-.35,!0],[5.6,-ve+.3,!1]]){const[w,v]=r0(je,g,S);b(w,Qt,v,z,"none",!z)}for(const g of[-1,1]){const[S,z]=r0(Te,Mo-1.72,g*.86);b(S,Qt,z,!1,"red")}for(const[g,S]of[[-150.6,46.7],[-158.6,26.6],[-146,47.6]])b(g,0,S,!1,"red");{const g=new _t,[S,z]=r0(je,5.75,ve-.28),w=je.ax,v=je.az;for(let k=-2;k<=2;k++)g.obox(S+je.cx*k*.082,z+je.cz*k*.082,w,v,1.5,.074,.42,.46);for(const k of[.55,.67,.79])g.obox(S+je.cx*.17,z+je.cz*.17,w,v,1.5,.045,k,k+.105);for(const k of[-.65,.65])g.obox(S+w*k,z+v*k,w,v,.06,.4,0,.42),g.obox(S+w*k+je.cx*.17,z+v*k+je.cz*.17,w,v,.05,.05,.42,.9);const M=new $t(g.build().translate(0,Qt,0),e.timberBench);M.castShadow=!0,M.receiveShadow=!0,t.add(M),s.push({x:S+w*.5,z:z+v*.5,r:.35},{x:S-w*.5,z:z-v*.5,r:.35})}return t.add(Nh()),{group:t,balls:n,obstacles:s}}const Uh=`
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
}`,Hh=`
layout(location = 1) out highp vec4 gNormal;
uniform vec3 uSunColor; uniform float uGain;
varying float vLit; varying float vFade;
void main(){
  vec2 c = gl_PointCoord - 0.5;
  float a = smoothstep(0.5, 0.1, length(c));
  if (vLit < 0.5 || a < 0.01) discard;
  gl_FragColor = vec4(uSunColor * uGain * a * vFade, 1.0);
  gNormal = vec4(0.0);
}`;function Oh(e){const o=new lo;o.name="motes";const t=[];for(const s of e){const a=new Float32Array(s.n*3),c=new Float32Array(s.n*4);for(let p=0;p<s.n;p++)c[p*4]=Math.random(),c[p*4+1]=Math.random(),c[p*4+2]=Math.random(),c[p*4+3]=Math.random();const i=new Vo;i.setAttribute("position",new Hc(a,3)),i.setAttribute("aSeed",new Hc(c,4));const f=s.a1-s.a0,d=s.c1-s.c0,u=new Pc({vertexShader:Uh,fragmentShader:Hh,uniforms:{uTime:Vt.uTime,uSunColor:Vt.uSunColor,tShadow:{value:null},uShadowMat:{value:new Xe},uBoxMin:{value:new s0(0,s.y0,0)},uBoxSize:{value:new s0(f,s.y1-s.y0,d)},uPx:{value:800},uBias:{value:.001},uGain:{value:1.6}},blending:w2,depthWrite:!1,transparent:!0}),m=new x2(i,u);m.frustumCulled=!1;const[h,r]=r0(s.f,s.a0,s.c0);m.matrixAutoUpdate=!1,m.matrix.makeBasis(new s0(s.f.ax,0,s.f.az),new s0(0,1,0),new s0(s.f.cx,0,s.f.cz)),m.matrix.setPosition(h,0,r),m.renderOrder=20,o.add(m),t.push(u)}return{group:o,bind:(s,a)=>{const c=s.shadow.map;for(const i of t)i.uniforms.tShadow.value=c?c.texture:null,i.uniforms.uShadowMat.value.copy(s.shadow.matrix),i.uniforms.uPx.value=a,i.uniforms.uBias.value=Math.abs(s.shadow.bias)*1.5+3e-4,i.visible=!!c}}}async function $h(e,o,t){const n=new lo;n.name="world";const s=Ch(),a=()=>new Promise(q=>setTimeout(q,0));o(.05,"Laying the terracotta");const c=m5(R5(W5)),i=new $t(G3(yi),c);i.receiveShadow=!0,i.name="ground",n.add(i);{const q=new Vo,_=[[1,Do,-Lt,.12],[to.level.rampLength,Do,.12,Lt],[Do,Ie.a1,-Ie.hw,Ie.hw],[$e.a0,$e.a1+.3,-1.7,$e.hw]],L=[],C=[];for(const[V,U,O,Y]of _){const h0=L.length/3;for(const[y0,m0]of[[V,O],[U,O],[U,Y],[V,Y]]){const[G0,B0]=r0(Mt,y0,m0);L.push(G0,bt,B0)}C.push(h0,h0+2,h0+1,h0,h0+3,h0+2)}if(q.setAttribute("position",new be(L,3)),q.setAttribute("normal",new be(L.map((V,U)=>U%3===1?1:0),3)),q.setAttribute("uv",new be(new Array(L.length/3*2).fill(0),2)),q.setIndex(C),q.computeVertexNormals(),q.getAttribute("normal").getY(0)<0){for(let V=0;V<C.length;V+=3)[C[V+1],C[V+2]]=[C[V+2],C[V+1]];q.setIndex(C),q.computeVertexNormals()}const F=new $t(q,c);F.receiveShadow=!0,n.add(F)}await a();const f=new _t,d=(q,_,L,C,N,F,V=F)=>{const U=(O,Y,h0)=>{const[y0,m0]=r0(q,O,Y);return[y0,h0,m0]};f.quad(U(_,C,F),U(_,N,F),U(L,N,V),U(L,C,V))},u=-1.075;d(Ot,0,co,u,.02,0,Qt);const[m,h]=r0(Ot,0,u),[r,p]=r0(Ot,co,u),l=[-Ot.cx,0,-Ot.cz];f.tri(f.vertex([m,0,h],l,0,0),f.vertex([r,Qt,p],l,co,Qt),f.vertex([r,0,p],l,co,0)),fo.forEach((q,_)=>d(Ot,q,fo[_+1]??co,.02,.78,Qt*(_+1)/fo.length)),n.add(uh(s,c)),n.add(R3(s)),n.add(q3(s,c)),n.add(C3(s,t.foliageDensity)),n.add(X3(s)),n.add(hh(s)),d(Ot,co,Yr,-1.12,1.12,Qt);const b=(q,_=!1)=>{const L=V=>kt(Ot,...r0(je,V,q))[1],C=_?So:(-1.12-L(0))/(L(1)-L(0)),[N,F]=r0(je,C,q);return[N,Qt+(_?.001:0),F]};f.quad(b(-ve),b(ve),b(ve,!0),b(-ve,!0)),d(Ro,0,se.end,-.64,se.across[0],0,.5),se.risers.forEach((q,_)=>d(Ro,q+Jn,se.risers[_+1]??se.end,se.across[0],se.across[1],.5*(_+1)/se.risers.length)),n.add(ph(s));const y=Bo.find(q=>q.id==="miguel-inner");for(let q=1;q<y.pts.length;q++){const[_,L]=y.pts[q-1],[C,N]=y.pts[q],F=Jt([_,L],[C-_,N-L]);d(F,-.07,Math.hypot(C-_,N-L)+.07,-1.15,1.15,Qt+5e-4*q)}const x=(q,_)=>{const[L,C]=r0(Te,-.35,q);if(_)return[L,Qt+.002,C];const F=(-1.5-kt(He,L,C)[1])/(Te.ax*He.cx+Te.az*He.cz);return[L+Te.ax*F,Qt,C+Te.az*F]};f.quad(x(-1.27,!0),x(1.27,!0),x(1.27,!1),x(-1.27,!1)),li.draw(f);const g=new $t(f.build(),c);g.receiveShadow=!0,g.name="cervantes-upper-lane",n.add(g),o(.2,"Raising the walls");const S=Wh(s);S.signs.push(...al),n.add(S.group),n.add(q5(s,t.foliageDensity,!1)),await a(),o(.45,"Filling the pools");const z=Bh(s);n.add(z.group);const w=Vh(s,S);n.add(w.group),await a();const v=[...z.obstacles,...w.obstacles],M=(q,_)=>{if(N5(q,_))return!1;const[L,C]=kt(Mt,q,_);if(L>=Ie.a1-.34&&L<=$e.a1&&Math.abs(C)<$e.hw)return!1;const N=L>Do-.55?1.15:Lt;let F=L>=-1.38&&L<Ie.a1-.34&&Math.abs(C)<N-.22;if(dc(L,C,.22)&&(F=!0),L>=0&&L<Ie.a1&&Math.abs(C)<Lt&&!F)return!1;for(const ct of Bo){const w0=On(ct,q,_);w0.d<=ct.hw-.05&&w0.s>=ct.walk[0]&&w0.s<=ct.walk[1]&&(F=!0)}if(!F)for(const ct of ho)xo(ct,q,_,-.22)&&(F=!0);!F&&q>Zt.x0+.25&&q<Zt.x1&&_>Zt.z0+.25&&_<Zt.z1-.25&&(F=!0),!F&&q>-137.65&&q<-119.7&&_>85.8&&_<99.3&&(F=fc(q,_)||q>-137.58+Math.max(0,_-89.43)*.45&&q<-121&&_>86.3&&_<98),N3(q,_)&&(F=!0);const[V,U]=kt(D1,q,_);V>=-.56&&V<Zn-.22&&Math.abs(U)<.31&&(F=!0);const[O,Y]=kt(Ro,q,_);if(O>=0&&O<se.end&&(Y<-.6||Y>se.across[1])&&Math.abs(Y)<1.4||O>2.4&&O<3.7&&Math.abs(Y)>.61&&Math.abs(Y)<1.4||(F=Z2(q,_)||Yl(q,_)||nr(q,_)||(el(q,_)??F),W2(q,_)||!F&&!R2(q,_))||_>89&&_<101&&q<-134&&q>-140&&(Ce(q,_,xc)||Fo(q,_,xc)<.22))return!1;const[h0,y0]=kt(Te,q,_);if(h0>Mo-1.39&&h0<Mo-.78&&Math.abs(y0)>.8&&Math.abs(y0)<1.8||h0>-.78&&h0<.1&&Math.abs(y0)>.63&&Math.abs(y0)<1.9)return!1;const[m0,G0]=kt(Ne,q,_);if(m0>-1&&m0<.4&&Math.abs(G0)>.51&&Math.abs(G0)<3.9)return!1;const[B0,N0]=kt(je,q,_);if(Math.abs(B0-So+.15)<.36&&Math.abs(N0)>.9&&Math.abs(N0)<ve+.3||B0>jo-.48&&B0<jo+.15&&Math.abs(N0)>1.14&&Math.abs(N0)<1.94||e5(q,_,.38)||t5(q,_,.38))return!1;for(const ct of v)if(Math.hypot(q-ct.x,_-ct.z)<ct.r+.2)return!1;return!0};o(.6,"Training the bougainvillea");const k=Mh(s,S,t.foliageDensity,(q,_,L)=>bc(q,_,L),w.balls);n.add(k.group);const E=C5(k.group,s,t.foliageDensity);for(const q of k.obstacles)v.push(q);await a();const G=[];for(const q of S.lanterns.filter(_=>_.hanging)){const _=new b2(16761993,1.3,6.5,2);_.position.set(q.x,q.y-.9,q.z),_.castShadow=!1,n.add(_),G.push(_)}const D=[];{const[q,_]=r0(Mt,Do/2,0);D.push([q,_,Mt.ax,Mt.az,Do/2,Lt,kn,2.4]);const[L,C]=r0(je,(So+jo)/2,0),[N,F]=r0(Te,Mo/2,0);D.push([N,F,Te.ax,Te.az,Mo/2,1.27,Oo,1.5]),D.push([L,C,je.ax,je.az,(So-jo)/2,ve,Oo,2.2])}Hs("covered passages",D.length,Vt.uCoverA.value.length),D.forEach((q,_)=>{Vt.uCoverA.value[_].set(q[0],q[1],q[2],q[3]),Vt.uCoverB.value[_].set(q[4],q[5],q[6],q[7])});const A=D.map(q=>({cx:q[0],cz:q[1],ax:q[2],az:q[3],halfLen:q[4]+1.2,halfWidth:q[5]+.2,height:q[6]+.2,density:.2}));{const q=Ie.a0,_=$e.a1,[L,C]=r0(Mt,(q+_)/2,0);A.push({cx:L,cz:C,ax:Mt.ax,az:Mt.az,halfLen:(_-q)/2,halfWidth:Ie.hw+.2,height:3.6,density:.18})}Hs("shaft air boxes",A.length,Ge.air);const T=(q,_)=>{for(const L of D){const C=q-L[0],N=_-L[1],F=C*L[2]+N*L[3],V=-C*L[3]+N*L[2];if(Math.abs(F)<L[4]&&Math.abs(V)<L[5]+.1)return Math.min(1,(L[4]-Math.abs(F))/2)}return 0},I=(q,_)=>{for(const N of xi.mats){const F=q-N.x,V=_-N.z,U=Math.cos(N.angle),O=Math.sin(N.angle);if(Math.abs(U*F+O*V)<N.along&&Math.abs(-O*F+U*V)<N.across)return"pebble"}const[L,C]=kt(Mt,q,_);if(dc(L,C)&&Math.abs(C)>Lt)return"tile";if(L>0&&L<1.65&&C>.12&&C<Lt)return"rubber";for(const N of ho)if(xo(N,q,_)&&N.kind===2)return"glaze";if(nr(q,_)&&ti(q,_)[0]>=.15)return"tile";if(fc(q,_)||_>85&&q>-139)return"deck";for(const N of Bo)if(On(N,q,_).d<N.hw&&N.kind===2)return"glaze";return"tile"},R=Oh([{f:Mt,a0:.2,a1:Do,c0:-Lt+.05,c1:Lt-.05,y0:bt+.1,y1:kn-.1,n:1400},{f:Mt,a0:Do,a1:$e.a1,c0:-1.7,c1:$e.hw,y0:bt+.1,y1:3.3,n:1600}]);n.add(R.group),e.add(n),o(1,"Ready");const W=[...k.emitters,{x:pc[0],z:pc[1],kind:"pool"},{x:uc[0],z:uc[1],kind:"pool"}];return{group:n,sections:E,mats:s,arch:S,walkable:M,groundY:di,surfaceAt:I,coverAt:T,airs:A,lights:G,emitters:W,motes:R}}const Yh=2.1,qr=3.8,Xh=.75;class Zh{constructor(o){it(this,"x",0);it(this,"z",0);it(this,"yaw",0);it(this,"pitch",0);it(this,"eye",1.62);it(this,"y",0);it(this,"vx",0);it(this,"vz",0);it(this,"phase",0);it(this,"crouchT",0);it(this,"yawVel",0);it(this,"dip",0);it(this,"lastGround",0);it(this,"onStep",null);it(this,"speed",0);this.env=o}teleport(o,t,n,s,a){this.x=o,this.z=t,this.yaw=n*Math.PI/180,this.pitch=s*Math.PI/180,this.vx=this.vz=0,this.lastGround=this.env.groundY(o,t),this.y=a!==void 0?a-this.eye:this.lastGround}update(o,t,n){var w;this.yaw+=t.lookDX,this.pitch=Math.max(-1.35,Math.min(1.35,this.pitch-t.lookDY)),this.yawVel=this.yawVel*.85+t.lookDX/Math.max(o,.001)*.15;const s=t.crouch?1:0;this.crouchT+=(s-this.crouchT)*Math.min(1,o*8);const a=t.crouch?Xh:t.run?qr:Yh,c=Math.sin(this.yaw),i=-Math.cos(this.yaw),f=Math.cos(this.yaw),d=Math.sin(this.yaw);let u=c*t.move.y+f*t.move.x,m=i*t.move.y+d*t.move.x;const h=Math.hypot(u,m);h>1&&(u/=h,m/=h);const r=u*a,p=m*a,l=h>.01?7:9;this.vx+=(r-this.vx)*Math.min(1,o*l),this.vz+=(p-this.vz)*Math.min(1,o*l);const b=this.x,y=this.z,x=Math.max(1,Math.ceil(Math.hypot(this.vx,this.vz)*o/.08));for(let v=0;v<x;v++){const M=this.vx*o/x,k=this.vz*o/x,E=this.x+M,G=this.z+k;this.env.walkable(E,G)?(this.x=E,this.z=G):this.env.walkable(E,this.z)?(this.x=E,this.vz*=.5):this.env.walkable(this.x,G)?(this.z=G,this.vx*=.5):(this.vx*=.2,this.vz*=.2)}const g=Math.hypot(this.x-b,this.z-y);this.speed=o>0?g/o:0;const S=this.env.groundY(this.x,this.z);Math.abs(S-this.lastGround)>.05&&(this.dip=Math.min(.05,this.dip+.025)),this.lastGround=S,this.y+=(S-this.y)*Math.min(1,o*10),this.dip*=Math.exp(-o*7);const z=this.phase;this.phase+=g*(t.run?2.15:2.6),Math.floor(z/Math.PI)!==Math.floor(this.phase/Math.PI)&&this.speed>.3&&((w=this.onStep)==null||w.call(this,this.speed))}apply(o,t,n){const s=this.eye-(this.eye-1.05)*this.crouchT,a=t,c=Math.min(1,this.speed/qr),i=Math.abs(Math.sin(this.phase))*(.022+.03*c)*a*Math.min(1,this.speed/.6),f=Math.sin(this.phase)*.012*a*Math.min(1,this.speed/.6),d=Math.sin(n*1.6)*.004*a,u=Math.cos(this.yaw),m=Math.sin(this.yaw);o.position.set(this.x+u*f,this.y+s+i+d-this.dip*a,this.z+m*f),o.rotation.order="YXZ";const h=ee.clamp(-this.yawVel*.012,-.05,.05)*a+Math.sin(this.phase*.5)*.004*a*c;o.rotation.set(this.pitch+Math.sin(n*.9)*.002*a,-this.yaw,h)}}function Gr(e,o,t=!1){const n=Math.floor(e.sampleRate*o),s=e.createBuffer(2,n,e.sampleRate);for(let a=0;a<2;a++){const c=s.getChannelData(a);let i=0,f=0,d=0;for(let u=0;u<n;u++){const m=Math.random()*2-1;t?(i=.99765*i+m*.099,f=.963*f+m*.2965,d=.57*d+m*1.0526,c[u]=(i+f+d+m*.1848)*.18):c[u]=m}}return s}function Rr(e,o,t){const n=Math.floor(e.sampleRate*o),s=e.createBuffer(2,n,e.sampleRate);for(let a=0;a<2;a++){const c=s.getChannelData(a);for(let i=0;i<n;i++){const f=i/e.sampleRate;c[i]=(Math.random()*2-1)*Math.pow(1-f/o,3)*.5}for(const i of t){const f=Math.floor((i+a*.0031)*e.sampleRate);f<n&&(c[f]+=.6*(1-i/o))}}return s}class Kh{constructor(o){it(this,"ctx",null);it(this,"master");it(this,"dry");it(this,"wetIn");it(this,"wetOut");it(this,"passageSend");it(this,"courtSend");it(this,"noise");it(this,"pink");it(this,"cicadas",[]);it(this,"pools");it(this,"poolGain");it(this,"poolPanner");it(this,"outside");it(this,"nextSong",0);it(this,"nextVoice",0);it(this,"birds");it(this,"whistle");it(this,"enabled",!0);this.pools=o.filter(t=>t.kind==="pool"),this.birds=o.filter(t=>t.kind==="cicada")}start(){if(!this.enabled)return;if(this.ctx){this.ctx.state!=="running"&&this.ctx.resume();return}const o=window.AudioContext||window.webkitAudioContext;if(!o)return;const t=new o;this.ctx=t,t.resume(),this.noise=Gr(t,3),this.pink=Gr(t,6,!0);const n=t.createBiquadFilter();n.type="highpass",n.frequency.value=36;const s=t.createDynamicsCompressor();s.threshold.value=-18,s.ratio.value=3,this.master=t.createGain(),this.master.gain.value=0,this.master.gain.setTargetAtTime(.9,t.currentTime,.18),this.master.connect(n).connect(s).connect(t.destination),this.dry=t.createGain(),this.dry.connect(this.master),this.outside=t.createGain(),this.outside.connect(this.dry),this.wetIn=t.createGain(),this.wetOut=t.createGain(),this.wetOut.gain.value=.5,this.wetOut.connect(this.master);const a=t.createConvolver();a.buffer=Rr(t,.75,[.009,.018,.027,.041,.055]);const c=t.createConvolver();c.buffer=Rr(t,1.3,[.03,.07]),this.passageSend=t.createGain(),this.courtSend=t.createGain(),this.passageSend.gain.value=0,this.courtSend.gain.value=.25,this.wetIn.connect(this.passageSend).connect(a).connect(this.wetOut),this.wetIn.connect(this.courtSend).connect(c).connect(this.wetOut),t.listener.positionY.value=1.6,this.beds()}setEnabled(o){o&&!this.enabled&&this.ctx&&(this.nextSong=this.ctx.currentTime+.6),this.enabled=o,this.ctx&&this.master.gain.setTargetAtTime(o?.9:0,this.ctx.currentTime,.1)}loop(o,t=1){const n=this.ctx.createBufferSource();return n.buffer=o,n.loop=!0,n.playbackRate.value=t,n.loopStart=Math.random()*.5,n.start(0,Math.random()*o.duration),n}panner(o,t,n,s=3,a=1.2){const c=this.ctx.createPanner();return c.panningModel="HRTF",c.distanceModel="inverse",c.refDistance=s,c.rolloffFactor=a,c.positionX.value=o,c.positionY.value=t,c.positionZ.value=n,c}beds(){const o=this.ctx;{const t=this.loop(this.pink,1),n=o.createBiquadFilter();n.type="bandpass",n.frequency.value=1400,n.Q.value=.4;const s=o.createGain();s.gain.value=.016;const a=o.createOscillator();a.frequency.value=.07;const c=o.createGain();c.gain.value=.009,a.connect(c).connect(s.gain),a.start(),t.connect(n).connect(s).connect(this.outside)}for(const[t,n,s]of[[-214,8.3,.67],[-75,11.8,.84]]){const a=o.createBiquadFilter();a.type="lowpass",a.frequency.value=750,a.Q.value=-3;const c=o.createGain();c.gain.value=.037;const i=o.createOscillator();i.frequency.value=1/n;const f=o.createGain();f.gain.value=.022,i.connect(f).connect(c.gain);const d=o.createGain();d.gain.value=420,i.connect(d).connect(a.frequency),i.start(),this.loop(this.pink,s).connect(a).connect(c).connect(this.panner(t,0,250,85,.35)).connect(this.outside)}this.trees(this.birds);{const t=this.loop(this.noise,.5),n=o.createBiquadFilter();n.type="bandpass",n.frequency.value=600,n.Q.value=3,this.poolGain=o.createGain(),this.poolGain.gain.value=0;const s=o.createOscillator();s.frequency.value=.6;const a=o.createGain();a.gain.value=300,s.connect(a).connect(n.frequency),s.start(),this.poolPanner=this.panner(0,0,0,4.5,1.1),t.connect(n).connect(this.poolGain).connect(this.poolPanner).connect(this.dry)}this.whistle=o.createPeriodicWave([0,0,0,0],[0,1,.085,.025]),this.nextSong=o.currentTime+.65}trees(o){const t=this.ctx,n=[];for(const s of o)n.every(a=>Math.hypot(a.x-s.x,a.z-s.z)>12)&&n.push(s);for(const s of n.slice(0,7)){const a=this.loop(this.noise,1),c=t.createBiquadFilter();c.type="bandpass",c.frequency.value=4200+Math.random()*2500,c.Q.value=6;const i=t.createGain();i.gain.value=0;const f=t.createOscillator();f.type="square",f.frequency.value=55+Math.random()*60;const d=t.createGain();d.gain.value=.5,f.connect(d).connect(i.gain),f.start();const u=t.createGain();u.gain.value=0;const m=this.panner(s.x,3.5,s.z,2.5,1.4);a.connect(c).connect(i).connect(u).connect(m),m.connect(this.dry),m.connect(this.wetIn),this.cicadas.push({g:u,p:m,x:s.x,z:s.z})}}add(o){const t=o.filter(n=>n.kind==="cicada");this.birds.push(...t),this.pools.push(...o.filter(n=>n.kind==="pool")),this.ctx&&this.trees(t)}song(o,t){const n=this.ctx,s=this.nextVoice;this.nextVoice=1-s;const a=this.birds.filter(m=>{const h=Math.hypot(o-m.x,t-m.z);return h>5&&h<17}),c=a[Math.floor(Math.random()*a.length)]??this.birds[0];if(!c){this.nextSong=1/0;return}const i=this.panner(c.x,4.4,c.z,8,.65);i.connect(this.outside);const f=.91+Math.random()*.18;let d=n.currentTime+.04;const u=(m,h,r,p,l)=>{const b=n.createOscillator();b.setPeriodicWave(this.whistle);const y=m*(.9+Math.random()*.2);b.frequency.setValueAtTime(h*f,d),b.frequency.exponentialRampToValueAtTime(r*f,d+y*.32),b.frequency.exponentialRampToValueAtTime(p*f,d+y*.86),b.frequency.exponentialRampToValueAtTime(p*f*.92,d+y);const x=n.createGain();x.gain.setValueAtTime(0,d);const g=l*(2+Math.random()*.5);x.gain.linearRampToValueAtTime(g,d+.012),x.gain.exponentialRampToValueAtTime(g*.65,d+y*.62),x.gain.linearRampToValueAtTime(0,d+y),b.connect(x).connect(i),b.start(d),b.stop(d+y),d+=y+.008+Math.random()*.014};if(!s)u(.19,1740,2310,2100,.021),u(.1,2040,1790,1590,.016),d+=.08+Math.random()*.12,u(.13,1470,1690,2590,.019),Math.random()<.7&&u(.15,2610,2490,1780,.014);else{u(.095,2980,3550,2460,.012),d+=.1;const m=3+Math.floor(Math.random()*4);for(let h=0;h<m;h++){const r=3420-h*95;u(.062,r,r*1.15,r*.75,.012-h*.001)}}this.nextSong=d+2.2+Math.random()*4.8}step(o,t,n){if(!this.ctx||!this.enabled)return;const s=this.ctx,a=s.currentTime,c=s.createBufferSource();c.buffer=this.noise;const i=s.createBiquadFilter(),f=s.createBiquadFilter(),d=s.createGain(),u=(n?.4:1)*(.5+Math.min(.5,t/5))*(.94+Math.random()*.12);let m=.06;switch(o){case"glaze":i.type="bandpass",i.frequency.value=3200,i.Q.value=1.5,m=.09;break;case"pebble":i.type="bandpass",i.frequency.value=2200,i.Q.value=.6,m=.12;break;case"rubber":i.type="lowpass",i.frequency.value=320,i.Q.value=.7,m=.08;break;case"deck":i.type="bandpass",i.frequency.value=1500,i.Q.value=1,m=.05;break;default:i.type="bandpass",i.frequency.value=2400,i.Q.value=1.1,m=.06}if(f.type="peaking",f.frequency.value=350,f.gain.value=8,d.gain.setValueAtTime(0,a),d.gain.linearRampToValueAtTime(.32*u,a+.004),d.gain.exponentialRampToValueAtTime(.001,a+m),c.playbackRate.value=.94+Math.random()*.12,c.connect(i).connect(f).connect(d),d.connect(this.dry),d.connect(this.wetIn),c.start(a,Math.random()*2,m+.02),o==="pebble")for(let h=1;h<3;h++){const r=s.createBufferSource();r.buffer=this.noise;const p=s.createGain();p.gain.setValueAtTime(0,a+h*.025),p.gain.linearRampToValueAtTime(.12*u,a+h*.025+.003),p.gain.exponentialRampToValueAtTime(.001,a+h*.025+.04),r.connect(i),r.connect(p).connect(this.dry),r.start(a+h*.025,Math.random()*2,.05)}}update(o,t,n,s,a,c){if(!this.ctx)return;const i=this.ctx,f=i.listener,d=i.currentTime;f.positionX&&(f.positionX.setTargetAtTime(o,d,.05),f.positionY.setTargetAtTime(t,d,.05),f.positionZ.setTargetAtTime(n,d,.05),f.forwardX.setTargetAtTime(Math.sin(s),d,.05),f.forwardY.value=0,f.forwardZ.setTargetAtTime(-Math.cos(s),d,.05),f.upX.value=0,f.upY.value=1,f.upZ.value=0),this.passageSend.gain.setTargetAtTime(.9*a,d,.3),this.courtSend.gain.setTargetAtTime(.25*(1-a),d,.3),this.cicadas.forEach((h,r)=>{const p=Math.max(0,Math.sin(c*(.09+r*.013)+r*2.1));h.g.gain.setTargetAtTime(.019*p*p*(1-.6*a),d,.5)});let u=1/0,m;for(const h of this.pools){const r=Math.hypot(o-h.x,n-h.z);r<u&&(u=r,m=h)}m&&(this.poolPanner.positionX.value=m.x,this.poolPanner.positionZ.value=m.z),this.poolGain.gain.setTargetAtTime(.08*Math.max(0,1-u/14),d,.4),this.outside.gain.setTargetAtTime(1-a*.59,d,.32),this.enabled&&d>=this.nextSong&&this.song(o,n)}}const Di=Jt([-100.46,74.56],[45.08,-26.42]),Rn=(e,o)=>r0(Di,e,o),yf=(e,o)=>kt(Di,e,o),Jh={x0:-125,x1:-46,z0:38,z1:154};function Ps(e,o,t,n,s,a,c){const[i,f]=Rn(n,s);return{id:e,label:o,photo:"IMG_"+t,x:i,z:f,yaw:a,pitch:c,fov:62,note:"Provisional · separate from pool, Jorge and Picasso"}}const qi=[Ps("E2","Eva · east lawn",2336,-11.96,0,59.6,-11),Ps("E2A","Eva · pool gate",2504,.045,0,239.6,-12),Ps("E2B","Eva · bench",2727,38.4,0,235,-20),Ps("E2C","Teodoro · inland",2493,0,40,329.6,-15),Ps("E2D","Eva · paving",2732,18.8,0,218,-45),Ps("E2E","Teodoro · gardens",2235,0,78,329.6,-12)],[O1,_r]=jr.find(e=>e.id==="jorge").points,Qh=Jt([O1[0],O1[1]],[_r[0]-O1[0],_r[1]-O1[1]]),u1=(e,o)=>r0(Qh,e,o),tf={x0:-140,x1:-15,z0:100,z1:198};function As(e,o,t,n,s,a,c,i){const[f,d]=u1(n,s);return{id:e,label:o,photo:"IMG_"+t,x:f,z:d,yaw:a,pitch:c,fov:62,note:i}}const Gi=[As("J2","Jorge · bench",2182,117,0,240,-12,"Private thresholds opposite the bench"),As("J2A","Jorge · west",2697,1,0,60,-8,"Flagstones and gateway"),As("J2B","Teodoro · turn",2234,97,0,254,-19,"Drain and octagon branch"),As("J2C","Guillermo · inland",2773,136.16,1.6,330,-14,"Squares into octagons"),As("J2D","Guillermo · seaward",2823,136.16,-6,150,-16,"Return to the junction, truncated south of Jorge"),As("J2E","Jorge · planter",2230,111,0,39,-32,"Reverse diagnostic of the first brick sill")],ef=[{id:"L3",label:"South pool · Dalí ramp",photo:"IMG_2294",x:-120.92,z:216.71,yaw:58,pitch:-5},{id:"L3C",label:"Open court",photo:"IMG_2980",x:-107.1,z:208,yaw:58,pitch:-9},{id:"L3R",label:"Return to Dalí",photo:"IMG_2978",x:-94.2,z:200,yaw:238,pitch:-7},{id:"L3D",label:"Clover deck",photo:"IMG_3033",x:-91,z:197,yaw:17,pitch:-9},{id:"L3P",label:"Palm and sea",photo:"IMG_2188",x:-91,z:173,yaw:175,pitch:-6},{id:"L3S",label:"Lawn from Paseo",photo:"IMG_2349",x:-75.69,z:202.94,yaw:316,pitch:-3}].map(e=>({...e,fov:62,ev:.7,time:"midday",note:"Provisional south garden sightline"})),of=[{id:"B3",label:"Barraka · approach",photo:"IMG_2616",x:30.45,z:99.8,yaw:132,pitch:-13,fov:62,ev:.85,note:"Estimated paving join to the green aisle"},{id:"B3A",label:"Barraka · planter",photo:"IMG_2346",x:32.3,z:102.56,yaw:92,pitch:-14,fov:62,ev:.85,note:"Two planted tiers with the cooking boat beyond"},{id:"B3B",label:"Beach · return",photo:"IMG_2615",x:45,z:117.25,yaw:315,pitch:-9,fov:62,ev:.85,note:"Reverse diagnostic from the sand beside the restaurant"},{id:"B3C",label:"Beach · sea",photo:"IMG_2347",x:41.7,z:113.51,yaw:139,pitch:-20,fov:62,ev:.85,note:"Estimated timber end and sea sightline"},{id:"B3D",label:"Barraka · frontage",photo:"IMG_2604",x:11,z:117.39,yaw:59,pitch:-5,fov:62,ev:.85,note:"Paseo, verge and awnings"}],nf={x0:-130,x1:49,z0:90,z1:245},Ri=[{id:"P2",label:"Dalí · inside",photo:"IMG_2297",x:-120.7,z:230,yaw:229,pitch:-6,fov:62,note:"Closed pedestrian gate and mesh return"},{id:"P2A",label:"Dalí · apron",photo:"IMG_2297",x:-125.6,z:234.7,yaw:42,pitch:-10,fov:65,note:"Reverse of the parking view, outside the gate"},{id:"P2B",label:"Paseo · east",photo:"IMG_2350",x:-110.38,z:231.98,yaw:48,pitch:-7,fov:60,note:"Sandstone wall and timber edge toward Guillermo"},{id:"P2C",label:"Paseo · west",photo:"IMG_2352",x:-84.83,z:213.65,yaw:231,pitch:-8,fov:62,note:"Return to the Dalí apron"},{id:"P2D",label:"Guillermo · paseo",photo:"IMG_2766",x:-1.6,z:132.5,yaw:255,pitch:-8,fov:68,note:"Private gate and flush crossing"},{id:"P2E",label:"Guillermo · lawn",photo:"IMG_2602",x:-7.3,z:131.3,yaw:133,pitch:-4,fov:62,note:"Reverse view from inside the closed gate"},{id:"P2F",label:"Picasso · mouth",photo:"IMG_2613",x:28.7,z:97.4,yaw:314,pitch:-27,fov:62,note:"Grate at the lane handoff"},...of,...ef],xa=[{id:"X3A",label:"Cervantes → Car Park",photo:"IMG_2444",x:-88.5,z:19,yaw:59,pitch:-8,fov:62,time:"midday",note:"Approach from E1 s123 east along Cervantes across Calle de Picasso into the main car park"},{id:"X3B",label:"Cervantes east reverse",photo:"IMG_3202",x:-75.2,z:11,yaw:239,pitch:-10,fov:62,time:"midday",note:"Reverse from the car-park opening looking WSW back into Calle Cervantes"},{id:"X3C",label:"Car park north entrance",photo:"IMG_3131",x:-107.8,z:-61.9,yaw:258,pitch:-12,fov:62,time:"midday",note:"North entry barrier, bollard, asphalt apron, brick path and white plinth"},{id:"X3D",label:"Main car park island",photo:"IMG_3100",x:-42.5,z:22,yaw:312,pitch:-8,fov:62,time:"midday",note:"Looking NW from the bin store across the hedged palm & euphorbia island"},{id:"X3E",label:"South bays & garden",photo:"IMG_3098",x:-56,z:21.5,yaw:168,pitch:-12,fov:62,time:"midday",note:"Accessible bays, blue-white azulejo risers onto the terracotta plaza and formal garden"},{id:"X3F",label:"Bin store & hotel",photo:"IMG_3099",x:-48.5,z:20.8,yaw:94,pitch:-6,fov:62,time:"midday",note:"Car-park face of the bin store with overhanging bougainvillea and 4-storey hotel behind"},{id:"X3G",label:"Picasso long wall",photo:"IMG_3125",x:-36.2,z:15.3,yaw:326,pitch:-5,fov:62,time:"midday",note:"Calle Pintor Picasso looking NW along the long white wall and cypress hedge"},{id:"X3H",label:"Bin door & substation",photo:"IMG_3124",x:-25,z:32.5,yaw:308,pitch:-8,fov:62,time:"midday",note:"Service road looking NW past the kerbed footway, substation, recess wall and bin door"},{id:"X3I",label:"Service road to sea",photo:"IMG_3105",x:-31.5,z:26.5,yaw:145,pitch:-6,fov:62,time:"midday",note:"Looking SE down Calle Pintor Picasso past the hotel wing and utility row toward the tower"},{id:"X3J",label:"Picasso forecourt & tower",photo:"IMG_3118",x:4.5,z:70.5,yaw:315,pitch:-5,fov:62,time:"midday",note:"Forecourt looking NW at the white 3-slit tower, 90 MILES block and hotel wing"},{id:"X3K",label:"Beach lane mouth",photo:"IMG_2613",x:27.6,z:98.1,yaw:321,pitch:-11,fov:62,time:"midday",note:"Paseo handoff looking NNW across the drain grate, blue bollard (right), west footway and east eaves"},{id:"X3L",label:"E1–X3 paving seam",photo:"IMG_2444",x:-89.8,z:19.7,y:l0(-89.8,19.7)+.38,yaw:59,pitch:-24,fov:62,time:"midday",note:"Low oblique construction seam check across the E1 s123 paving and level handoff"}];function sf(e){if(!e)return null;const o=e.toUpperCase();return o==="X3"?xa[0]:xa.find(t=>t.id===o)??null}function n1(e,o,t,n,s,a,c=a+.3){const i=Jt(o,[n[0]-o[0],n[1]-o[1]]);return{a:e,b:t,frame:i,strip:a,mouth:c,length:kt(i,...n)[0],cross:kt(i,...s)[0]}}const _i=[n1("elena",Rn(-24.5,0),"eva",Rn(-13,0),Rn(-16.9,0),.5),n1("elena",Rn(56,0),"eva",Rn(47,0),Rn(51.4,0),.36),n1("eva",Rn(0,76),"jorge",u1(93.415,-2),[-60.1,142.8],.34),n1("jorge",u1(39,0),"coast",u1(39,6),u1(39,2.4),4),n1("elena",[23.7,90.4],"coast",[31.5,99.8],[28.5,96.2],1,3)],Wr=.7,af=.4;function cf(e,o,t){return _i.some(n=>{if(e!==n.a&&e!==n.b)return!1;const[s,a]=kt(n.frame,o,t);return Math.abs(a)>n.strip?!1:e===n.a?s>=0&&s<=n.cross+Wr:s>=n.cross-Wr&&s<=n.length})}function rf(e,o,t){for(const n of _i){if(e!==n.a&&e!==n.b)continue;const[s,a]=kt(n.frame,o,t);if(s<0||s>n.length||Math.abs(a)>n.mouth)continue;const c=e===n.a?1:-1;if((s-n.cross)*c<af)continue;const i=Math.max(-n.strip+.05,Math.min(n.strip-.05,a));return{to:c>0?n.b:n.a,spot:r0(n.frame,s,i),back:r0(n.frame,n.cross-c*.8,i)}}return null}const[$1,Y1]=Xi.points,X1=Jt([($1[0]+Y1[0])/2,($1[1]+Y1[1])/2],[Y1[1]-$1[1],$1[0]-Y1[0]]);function lf(e,o,t,n){if(e!=="coast")return null;const[s,a]=kt(X1,o,t),c=Math.sin(n)*X1.ax-Math.cos(n)*X1.az;return Math.abs(s)>.75||Math.abs(a)>.6||c*-Math.sign(s)<.6?null:r0(X1,-Math.sign(s)*1.1,0)}const ue=e=>document.getElementById(e);function s1(e,o){ue("loader-bar").style.width=Math.round(e*100)+"%",ue("loader-text").textContent=o}function Mc(e){const o=ue("fatal");o.hidden=!1,o.innerHTML="<div><h2>The pilot cannot start</h2><p>"+e+"</p></div>",ue("loader").hidden=!0}const hf=()=>new Promise(e=>requestAnimationFrame(()=>e()));function ff(e,o){if(xo(ho[1],e,o)||xo(ho[2],e,o))return"Calle Elena · covered walkway";if(xo(ho[3],e,o))return"Calle Miguel · covered passage";if(e>-139&&e<-118&&o>85.2)return"Middle pool";if(e>Zt.x0&&e<Zt.x1&&o>Zt.z0&&o<Zt.z1)return"North pool";if(e>2&&o>68)return"Picasso beach lane · provisional";if(Ce(e,o,Fs)||Ce(e,o,Ns))return"Main car park · provisional";if(e>-92&&z1(e,o)[1]>.2)return"Calle Pintor Picasso · provisional";if(e>-88&&o>-65&&o<52)return"Calle de Picasso · provisional";let t="",n=9;for(const s of Bo){const a=On(s,e,o).d;a<n&&(n=a,t=s.name)}return t}const Uo={elena:{views:[...qc,...xa],name:"Calle Elena",restart:"Back at the walkway steps"},eva:{views:qi,bounds:Jh,name:"Eva and Teodoro",place:"Eva · Teodoro · provisional",restart:"Back at the Eva lawn"},jorge:{views:Gi,bounds:tf,name:"Calle Jorge",place:"Jorge · provisional",restart:"Back at the Jorge bench"},coast:{views:Ri,bounds:nf,name:"the Paseo",place:"Paseo · provisional",restart:"Back at the Dalí gate"}};async function df(){var qt;Zi(),A2();const e=pl(),o=(qt=e.cam)==null?void 0:qt.toUpperCase();let t=["eva","jorge","coast"].find(n0=>Uo[n0].views.some(b0=>b0.id===o))??"elena";const n=()=>Uo[t].views[0];L5();{const n0=new URLSearchParams(location.search);n0.get("el")&&(Ws.el=Number(n0.get("el"))),n0.get("az")&&(Ws.az=Number(n0.get("az")))}Qs&&document.body.classList.add("touch"),e.hud||document.body.classList.add("nohud");const s=ue("view"),a=new mr(e.time?{time:e.time}:{});e.quality?a.value.quality=e.quality:Qs&&!localStorage.getItem("villacana-pilot-settings-v2")&&(a.value.quality=mr.defaultQuality(!0)),(e.cam||!e.hud)&&(a.value.flashlight=!1);let c;try{c=new _l(s,()=>a.value)}catch(n0){Mc("WebGL 2 is required. "+n0.message);return}if(!c.caps.webgl2||!c.caps.halfFloat){Mc("This browser lacks WebGL 2 with half-float render targets.");return}c.debug=e.debug;const i=c.renderer,f=new kc,d=new y2(62,16/9,.05,400);f.add(d),s1(.05,"Lighting the sky");const u=new Nl(i);f.add(u.dome);const m=new M2(16777215,1);m.castShadow=!0,f.add(m,m.target),c.sun=m;const h=new S2(16773596,0,22,.42,.55,1.6);h.position.set(.12,-.18,0),h.target.position.set(0,-.3,-4),d.add(h,h.target);let r=n().shafts??1,p=n().warm??0,l=0;c.viewEV=n().ev??0;let b=ar(a.value.time);const y=()=>Uo[t].bounds??[void 0,C2,L2][l],x=()=>{j5(m,b.dir,jn[a.value.quality].shadowSize,y()),i.shadowMap.needsUpdate=!0},g=()=>l>0&&a.value.time==="golden"?.85:p,S=()=>{Vt.uSkyWarm.value=g(),b=ar(a.value.time),m.color.copy(b.colour),m.intensity=Vt.uSunIntensity.value,c.sunColor.copy(b.colour).multiplyScalar(Vt.uSunIntensity.value/7),c.shaftGain=(a.value.time==="golden"?3.45:1)*r,c.flare=a.value.time==="midday"?.5:1,x(),u.refreshEnvironment(f);const n0=Math.max(.1,Math.sin(b.sun.elevation*Math.PI/180)),b0=Vt.uSunIntensity.value*Math.pow(n0,.6)*.42*(1+.9*Vt.uSkyWarm.value);Vt.uGroundBounce.value.setRGB(b.colour.r*.4*b0,b.colour.g*.26*b0,b.colour.b*.17*b0)},z=jn[a.value.quality];c.setQuality(z);const w=()=>Math.min(window.devicePixelRatio||1,2),v=()=>e.w&&e.h?[e.w,e.h]:[window.innerWidth,window.innerHeight],M=()=>{const[n0,b0]=v();c.fit(n0,b0,e.w?1:w()),d.aspect=n0/b0,d.fov=n0<b0?78:62,d.updateProjectionMatrix()};M(),S(),s1(.15,"Building "+Uo[t].name),await hf();const E={elena:async()=>{var Z0;const n0=B5().catch(J0=>(console.warn("Miguel banana unavailable",J0),null)),b0=await $h(f,(J0,Gt)=>s1(.15+.7*J0,Gt),jn[a.value.quality]),j0=await n0;return j0&&((Z0=b0.group.getObjectByName("W1"))==null||Z0.add(j0)),b0},eva:async()=>(await qa(async()=>{const{buildEva:n0}=await import("./index-T-KLiUdl.js");return{buildEva:n0}},__vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14]),import.meta.url)).buildEva(f),jorge:async()=>(await qa(async()=>{const{buildJorge:n0}=await import("./index-DOioLD_-.js");return{buildJorge:n0}},__vite__mapDeps([15,1,2,4,5,8,9,6,7,10,11,12,13,14]),import.meta.url)).buildJorge(f),coast:async()=>(await qa(async()=>{const{buildCoast:n0}=await import("./index-D0uW6jiz.js");return{buildCoast:n0}},__vite__mapDeps([16,1,2,8,4,5,9,17,7,10,18,6,11,12,13,14]),import.meta.url)).buildCoast(f)},G={},D=async n0=>{const b0=G[n0];if(b0)return b0;const j0=await E[n0](),Z0=j0.walkable;return j0.walkable=(J0,Gt)=>Z0(J0,Gt)||cf(n0,J0,Gt),G[n0]=j0};let A=await D(t);c.setAirBoxes(A.airs),i.shadowMap.needsUpdate=!0;const T=new Zh({walkable:(n0,b0)=>A.walkable(n0,b0),groundY:(n0,b0)=>A.groundY(n0,b0)});function I(n0=!1){var J0;const b0=t==="elena"&&(l>0?T.x>-103||T.z<-15:T.x>-95||T.z<-25),j0=l===2?T.z>22&&T.x>-48:T.z>28&&T.x>-42,Z0=b0?j0?2:1:0;Z0!==l&&(l=Z0,Vt.uSkyWarm.value!==g()?S():x()),(J0=A.sections)!=null&&J0.update(T.x,T.z,n0)&&(i.shadowMap.needsUpdate=!0)}const R=new Kh(A.emitters);R.setEnabled(a.value.sound);let W=Uo[t].bounds?Uo[t].views.find(n0=>n0.id===o):ul(e.cam)??sf(e.cam)??null;const q=(n0,b0=!0)=>{T.teleport(n0.x,n0.z,n0.yaw,n0.pitch,n0.y),I(!0);const j0=n0.time??"golden";b0&&(c.viewEV=n0.ev??0);const Z0=n0.sunEl??NaN,J0=n0.sunAz??NaN;b0&&(p=n0.warm??0);const Gt=b0?g():Vt.uSkyWarm.value,Se=!(Object.is(Nn.el,Z0)&&Object.is(Nn.az,J0))||Gt!==Vt.uSkyWarm.value;if(Vt.uSkyWarm.value=Gt,b0&&(r=n0.shafts??1,c.shaftGain=(a.value.time==="golden"?3.45:1)*r,Nn.el=Z0,Nn.az=J0),b0&&(!e.time&&a.value.time!==j0||Se)){e.time||(a.value.time=j0),S();const ie=document.getElementById("s-time");ie&&(ie.value=j0)}if(c.glareWorld=null,c.glareAmt=0,b0&&n0.glare){T.apply(d,0,0),d.updateMatrixWorld();const Rt=new s0(n0.glare[0]*2-1,n0.glare[1]*2-1,.5).unproject(d).sub(d.position).normalize();c.glareWorld=d.position.clone().addScaledVector(Rt,11),c.glareAmt=n0.glare[2]}const ze=ue("compare");ze.src="photos-ref/"+n0.photo+".jpg"};q(W??n(),!!W);const _=T2(location.search),L=!!_&&A.walkable(_[0],_[1]);L&&(T.teleport(..._),c.glareWorld=null,c.glareAmt=0,I(!0));for(const n0 of document.querySelectorAll(".to-base")){const b0=()=>{n0.href=$c(T,(W==null?void 0:W.id)??null)};for(const j0 of["pointerdown","contextmenu","focus","click"])n0.addEventListener(j0,b0)}T.apply(d,0,0),s1(.92,"Compiling shaders"),await i.compileAsync(f,d),s1(1,"Ready"),ue("loader").hidden=!0;let C=e.autostart||!e.hud?"play":"title",F=!!W&&(!e.hud||e.autostart)&&!e.hud;const V=new Set,U={move:new _e,run:!1,crouch:!1,lookDX:0,lookDY:0};let O=!1,Y=!1;const h0={id:-1,x:0,y:0,cx:0,cy:0},y0={id:-1,x:0,y:0};let m0=!1,G0=0,B0=0;const N0=.0022,ct=ue("hud"),w0=ue("panel"),st=ue("title"),lt=n0=>{const b0=ue("toast");b0.textContent=n0,b0.classList.add("show"),clearTimeout(lt.h),lt.h=window.setTimeout(()=>b0.classList.remove("show"),1800)};let E0;const x0=n0=>{C=n0,E0==null||E0.setEnabled(n0==="play"&&e.hud),st.hidden=n0!=="title",ct.hidden=n0==="title"||!e.hud,w0.hidden=n0!=="pause",n0!=="play"&&document.pointerLockElement&&document.exitPointerLock()};x0(C),_&&!L&&lt("You can't stand at that spot in Afterlight yet");const ht=()=>{C==="play"&&a.value.sound&&R.start()};window.addEventListener("click",ht),window.addEventListener("pointerdown",ht),window.addEventListener("touchend",ht,{passive:!0});const Y0=()=>{if(!(Qs||!e.hud))try{const n0=s.requestPointerLock();n0&&typeof n0.catch=="function"&&n0.catch(()=>{})}catch{}};ue("explore").addEventListener("click",()=>{F=!1,x0("play"),Y0()});const W0=()=>x0("pause");ue("title-gear").addEventListener("click",W0),ue("btn-pause").addEventListener("click",W0),ue("panel-close").addEventListener("click",()=>x0(st.hidden||C!=="title"?"play":"title")),ue("btn-resume").addEventListener("click",()=>{x0("play"),Y0()}),ue("btn-restart").addEventListener("click",()=>{q(n()),x0("play"),Y0(),lt(Uo[t].restart)}),document.addEventListener("pointerlockchange",()=>{!document.pointerLockElement&&C==="play"&&!Qs&&!(E0!=null&&E0.isBusy())&&x0("pause")}),s.addEventListener("click",()=>{C==="play"&&!document.pointerLockElement&&Y0()}),window.addEventListener("keydown",n0=>{var b0,j0;E0!=null&&E0.isBusy()||(n0.repeat||ht(),V.add(n0.code),n0.code==="Escape"&&(C==="pause"?(x0("play"),Y0()):C==="play"&&x0("pause")),C==="play"&&(n0.code==="KeyF"&&!n0.shiftKey&&(a.set("flashlight",!a.value.flashlight),lt(a.value.flashlight?"Torch on":"Torch off")),n0.code==="KeyF"&&n0.shiftKey&&((j0=(b0=document.documentElement).requestFullscreen)==null||j0.call(b0)),n0.code==="KeyG"&&(a.set("bounce",!a.value.bounce),lt(a.value.bounce?"Bounced light on":"Bounced light off")),n0.code==="KeyC"&&(O=!O),n0.code==="KeyP"&&M0()))}),window.addEventListener("keyup",n0=>V.delete(n0.code)),window.addEventListener("blur",()=>V.clear()),document.addEventListener("mousemove",n0=>{C==="play"&&(document.pointerLockElement===s?(U.lookDX+=n0.movementX*N0,U.lookDY+=n0.movementY*N0):m0&&(U.lookDX+=(n0.clientX-G0)*N0*1.4,U.lookDY+=(n0.clientY-B0)*N0*1.4,G0=n0.clientX,B0=n0.clientY))}),s.addEventListener("mousedown",n0=>{m0=!0,G0=n0.clientX,B0=n0.clientY}),window.addEventListener("mouseup",()=>m0=!1);const Q0=ue("stick"),L0=Q0.querySelector("i");Q0.addEventListener("touchstart",n0=>{const b0=n0.changedTouches[0],j0=Q0.getBoundingClientRect();h0.id=b0.identifier,h0.cx=j0.left+j0.width/2,h0.cy=j0.top+j0.height/2,h0.x=(b0.clientX-h0.cx)/(j0.width/2),h0.y=(b0.clientY-h0.cy)/(j0.height/2),n0.preventDefault()},{passive:!1});const H=n0=>{for(const b0 of Array.from(n0.changedTouches))if(b0.identifier===h0.id){const j0=Q0.getBoundingClientRect();let Z0=(b0.clientX-h0.cx)/(j0.width/2),J0=(b0.clientY-h0.cy)/(j0.height/2);const Gt=Math.hypot(Z0,J0);Gt>1&&(Z0/=Gt,J0/=Gt),h0.x=Z0,h0.y=J0,L0.style.transform="translate("+Z0*34+"px,"+J0*34+"px)"}else b0.identifier===y0.id&&(U.lookDX+=(b0.clientX-y0.x)*.0048,U.lookDY+=(b0.clientY-y0.y)*.0048,y0.x=b0.clientX,y0.y=b0.clientY);n0.preventDefault()},X=n0=>{for(const b0 of Array.from(n0.changedTouches))b0.identifier===h0.id&&(h0.id=-1,h0.x=h0.y=0,L0.style.transform=""),b0.identifier===y0.id&&(y0.id=-1)};s.addEventListener("touchstart",n0=>{if(C!=="play")return;const b0=n0.changedTouches[0];y0.id<0&&(y0.id=b0.identifier,y0.x=b0.clientX,y0.y=b0.clientY),n0.preventDefault()},{passive:!1}),window.addEventListener("touchmove",H,{passive:!1}),window.addEventListener("touchend",X),window.addEventListener("touchcancel",X),ue("btn-crouch").addEventListener("click",()=>O=!O),ue("btn-run").addEventListener("click",()=>{Y=!Y,ue("btn-run").classList.toggle("on",Y)}),ue("btn-torch").addEventListener("click",()=>a.set("flashlight",!a.value.flashlight));const K=[["exposure",n0=>(n0>=0?"+":"")+n0.toFixed(1)+" EV"],["bodycam",n0=>Math.round(n0*100)+"%"],["motion",n0=>Math.round(n0*100)+"%"],["sharpness",n0=>Math.round(n0*100)+"%"]];for(const[n0,b0]of K){const j0=ue("s-"+n0),Z0=ue("o-"+n0);j0.value=String(a.value[n0]),Z0.textContent=b0(Number(j0.value)),j0.addEventListener("input",()=>{a.set(n0,Number(j0.value)),Z0.textContent=b0(Number(j0.value))})}const e0=ue("s-quality"),p0=()=>e0.querySelectorAll("button").forEach(n0=>n0.classList.toggle("on",n0.dataset.q===a.value.quality));p0(),e0.querySelectorAll("button").forEach(n0=>n0.addEventListener("click",()=>{const b0=n0.dataset.q;a.set("quality",b0),c.setQuality(jn[b0]),M(),S(),p0(),lt(jn[b0].label)}));const Z=ue("s-time");Z.value=a.value.time,Z.addEventListener("change",()=>{a.set("time",Z.value),S()});const d0=[["t-bounce","bounce"],["t-shafts","shafts"],["t-reflections","reflections"],["t-flashlight","flashlight"],["t-sound","sound"],["t-grain","grain"]];for(const[n0,b0]of d0){const j0=ue(n0);j0.checked=!!a.value[b0],j0.addEventListener("change",()=>a.set(b0,j0.checked))}a.on((n0,b0)=>{for(const[j0,Z0]of d0)Z0===b0&&(ue(j0).checked=!!n0[Z0]);b0==="sound"&&(R.setEnabled(n0.sound),n0.sound&&R.start())});const z0=ue("photo-views");for(const n0 of[...qc,...xa,...Ri,...Gi,...qi]){const b0=document.createElement("button");b0.innerHTML="<b>"+n0.id+"</b>"+n0.label,b0.title=n0.note+" ("+n0.photo+")",b0.addEventListener("click",()=>{x0("play"),Y0();const j0=Object.keys(Uo).find(Z0=>Uo[Z0].views.includes(n0));j0===t?q(n0):V0(j0,()=>q(n0))}),z0.appendChild(b0)}const g0=ue("t-compare");g0.addEventListener("change",()=>ue("compare").hidden=!g0.checked);const M0=()=>{c.render(f,d,{time:performance.now()/1e3,dt:1/60});const n0=s.toDataURL("image/jpeg",.92),b0=document.createElement("a"),j0=new Date,Z0=J0=>String(J0).padStart(2,"0");b0.download="villacana-"+j0.getFullYear()+"-"+Z0(j0.getMonth()+1)+"-"+Z0(j0.getDate())+"T"+Z0(j0.getHours())+"-"+Z0(j0.getMinutes())+"-"+Z0(j0.getSeconds())+".jpg",b0.href=n0,b0.click(),lt("Still saved")};ue("btn-save").addEventListener("click",M0),e.hud&&(E0=k2({source:"afterlight",scene:f,camera:d,canvas:s,ignoreObject:u.dome,standing:()=>({position:[T.x,T.y,T.z],view:"first"}),links:()=>({openUrl:new URL(I2(T,(W==null?void 0:W.id)??null),location.href).href,inspectUrl:new URL($c(T,(W==null?void 0:W.id)??null),location.href).href}),resetInput:()=>{V.clear(),m0=!1,h0.id=y0.id=-1,h0.x=h0.y=0},draw:()=>c.render(f,d,{time:performance.now()/1e3,dt:1/60}),onBusyChange:n0=>{n0&&document.pointerLockElement&&document.exitPointerLock()}}),E0.setEnabled(C==="play")),window.addEventListener("resize",M);const k0=ue("veil");let $0=!1,C0=0;const rt=n0=>new Promise(b0=>setTimeout(b0,n0)),ot=async(n0,b0)=>{if(!$0){$0=!0,C0=performance.now(),k0.textContent=n0,k0.classList.add("on");try{await rt(200),await b0()}finally{$0=!1,k0.classList.remove("on")}}},V0=(n0,b0,j0)=>ot(G[n0]?"":"Opening "+Uo[n0].name,async()=>{let Z0;try{const J0=!G[n0];Z0=await D(n0),J0&&R.add(Z0.emitters)}catch(J0){console.warn("Could not open "+n0,J0),j0==null||j0(),lt("Could not open "+Uo[n0].name+". Check your connection");return}f.remove(A.group),f.add(Z0.group),A=Z0,t=n0,W=n(),l=0,c.glareWorld=null,c.glareAmt=0,c.setAirBoxes(A.airs),S(),b0(),I(!0),T.apply(d,0,0),await i.compileAsync(f,d),i.shadowMap.needsUpdate=!0}),et=(n0,b0)=>T.teleport(n0,b0,T.yaw*180/Math.PI,T.pitch*180/Math.PI),wt=()=>{if($0)return;const n0=rf(t,T.x,T.z);if(n0){V0(n0.to,()=>et(...n0.spot),()=>et(...n0.back));return}const b0=lf(t,T.x,T.z,T.yaw);b0&&ot("",()=>et(...b0))};let xt=performance.now(),Nt=0,It=0,X0=0,nt=0,dt="",ut=0;const pt={camera:d,pipeline:c,scene:f,store:a,player:T,frames:0,fps:0,openPanel:W0,goHero:q,get world(){return A},get region(){return t},get moving(){return $0},builds:()=>G};window.__pilot=pt;const zt=n0=>{const b0=Math.min(.1,(n0-xt)/1e3);if(xt=n0,$0&&k0.classList.contains("on")&&n0-C0>200){requestAnimationFrame(zt);return}const j0=n0/1e3;Vt.uTime.value=j0;const Z0=a.value;if(Vt.uBounce.value+=((Z0.bounce?1:0)-Vt.uBounce.value)*Math.min(1,b0*6),h.intensity=Z0.flashlight?14:0,$0)T.speed=0;else if(C==="play"&&!F){const J0=Gt=>V.has(Gt)?1:0;U.move.set(J0("KeyD")-J0("KeyA")+h0.x,J0("KeyW")+J0("ArrowUp")-J0("KeyS")-J0("ArrowDown")-h0.y),U.lookDX+=(J0("ArrowRight")-J0("ArrowLeft"))*b0*1.8,U.run=V.has("ShiftLeft")||V.has("ShiftRight")||Y||Math.hypot(h0.x,h0.y)>.95,U.crouch=O,T.update(b0,U,Z0.motion),wt()}else C==="title"&&(U.lookDX=Math.sin(j0*.15)*6e-4,U.lookDY=0,U.move.set(0,0),T.update(b0,U,Z0.motion));if(U.lookDX=0,U.lookDY=0,T.apply(d,F?0:Z0.motion,j0),I(),u.follow(d),R.update(d.position.x,d.position.y,d.position.z,T.yaw,A.coverAt(T.x,T.z),j0),C==="play"&&e.hud){const J0=Uo[t].place??ff(T.x,T.z);J0!==dt&&(dt=J0,ut=j0,ue("place").textContent=J0),ue("place").style.opacity=j0-ut<3.5?"1":"0"}A.motes.group.visible=Z0.shafts,A.motes.bind(m,c.height/(2*Math.tan(d.fov*Math.PI/360))),c.render(f,d,{time:j0,dt:b0}),Nt++,nt++,X0+=b0,X0>1&&(It=nt/X0,nt=0,X0=0),pt.frames=Nt,pt.fps=Math.round(It),requestAnimationFrame(zt)};T.onStep=n0=>R.step(A.surfaceAt(T.x,T.z),n0,U.crouch),requestAnimationFrame(zt)}df().catch(e=>Mc(String(e&&e.message?e.message:e)));export{_t as M,Di as a,Oh as b,Qh as c,u1 as d,si as e,jh as f,Ch as g,Ce as h,Fo as i,yf as l,gt as m,ka as p,q0 as r,kt as t,pe as x};
