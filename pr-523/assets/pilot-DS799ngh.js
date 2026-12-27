const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./index-Dkw4mg-L.js","./materials-BjRgV2Zf.js","./asset-DmZE65Zp.js","./RoundedBoxGeometry-CI8MM4qJ.js","./play-notes-store-BMoV5HWN.js","./geom-nXPzhRTs.js","./materials-CnSFJ7kD.js","./slice-buildings-DG6psVWs.js","./main-pool-lawn-BawWh2t6.js","./silvia-paving-DHlGafKB.js","./notes-tool-BVwipC5D.js","./notes-tool-9mmj261b.css","./catalog-B9EfkDmJ.js","./modulepreload-polyfill-B5Qt9EMX.js","./site-links-BFOZq_-j.js","./index-BxlnAWmD.js","./index-StIcnA8z.js","./ground_plan_main_pool-VjDPhoXY.js","./dali_car_park_details-BbQJLXqs.js"])))=>i.map(i=>d[i]);
var ol=Object.defineProperty;var nl=(e,o,t)=>o in e?ol(e,o,{enumerable:!0,configurable:!0,writable:!0,value:t}):e[o]=t;var rt=(e,o,t)=>nl(e,typeof o!="symbol"?o+"":o,t);import"./modulepreload-polyfill-B5Qt9EMX.js";import{O as br,P as ce,Q as yo,R as B1,S as Zi,s as sl,T as Fn,K as h1,U as al,V as Cs,W as Kc,X as cl,Y as cc,Z as rl,$ as yr,m as e1,a0 as kn,n as ao,a1 as Ki,a2 as so,a3 as E1,a4 as il,a5 as _o,a6 as Ue,a7 as Mr,a8 as xc,a9 as V1,aa as Jc,ab as qn,ac as Ji,ad as Qi,ae as ll,af as t2,ag as Qc,ah as hl,ai as fl,aj as dl,ak as ja,al as ul,am as tr,an as Ce,ao as Fa,ap as In,t as pl,N as ml,_ as bc}from"./play-notes-store-BMoV5HWN.js";import{C as Mt,V as Do,a as n0,D as vl,R as Sr,H as rc,B as Fo,F as Se,O as gl,S as zr,M as Ht,b as kr,W as e2,L as Q1,c as Ge,d as Ze,U as er,e as wl,f as xl,N as bl,g as yl,P as Ml,h as Sl,i as zl,j as Qt,I as Jo,k as kl,l as Pl,m as Al,n as Il,o as ds,p as o2,q as n2,r as Tl,s as El,t as No,G as co,u as ra,v as Br,w as Pr,x as x1,Q as ss,y as Jn,z as Dl,A as ql,E as Ar,J as Po,K as ys,T as ln,X as s2,Y as Gl,Z as qa,_ as dn,$ as Rl,a0 as _l,a1 as ta,a2 as Ps,a3 as a2,a4 as Wl,a5 as Vr,a6 as Cl,a7 as Ll,a8 as jl,a9 as Fl,aa as Nl,ab as Bl}from"./materials-BjRgV2Zf.js";import{c as uo,d as Gn,a as So,b as ic,t as Vl,e as qs,p as Ul,f as yc,g as ts,l as Ur,h as Ga,m as Hl}from"./notes-tool-BVwipC5D.js";import{a as $l}from"./asset-DmZE65Zp.js";import{m as Ol,r as Yl,b as Hr,a as Xl}from"./site-links-BFOZq_-j.js";import"./geom-nXPzhRTs.js";function mo(e){let o=0;for(let t=0;t<e.length;t++){const n=e[t],s=e[(t+1)%e.length];o+=n[0]*s[1]-s[0]*n[1]}return o/2}function Me(e,o,t){let n=!1;for(let s=0,a=t.length-1;s<t.length;a=s++){const c=t[s][0],l=t[s][1],r=t[a][0],d=t[a][1];l>o!=d>o&&e<(r-c)*(o-l)/(d-l)+c&&(n=!n)}return n}function hs(e,o,t,n,s,a){const c=s-t,l=a-n,r=c*c+l*l;let d=r>0?((e-t)*c+(o-n)*l)/r:0;return d=Math.max(0,Math.min(1,d)),Math.hypot(e-(t+d*c),o-(n+d*l))}function Yo(e,o,t){let n=1/0;for(let s=0;s+1<t.length;s++)n=Math.min(n,hs(e,o,t[s][0],t[s][1],t[s+1][0],t[s+1][1]));return n}function Ir(e){let o=1/0,t=1/0,n=-1/0,s=-1/0;for(const a of e)o=Math.min(o,a[0]),t=Math.min(t,a[1]),n=Math.max(n,a[0]),s=Math.max(s,a[1]);return[o,t,n,s]}function Ls(e){let o=0,t=0;for(const n of e)o+=n[0],t+=n[1];return[o/e.length,t/e.length]}function Vt(e,o){const t=Math.hypot(o[0],o[1]),n=o[0]/t,s=o[1]/t;return{ox:e[0],oz:e[1],ax:n,az:s,cx:-s,cz:n}}function wt(e,o,t){const n=o-e.ox,s=t-e.oz;return[n*e.ax+s*e.az,n*e.cx+s*e.cz]}function s0(e,o,t){return[e.ox+e.ax*o+e.cx*t,e.oz+e.az*o+e.cz*t]}const Ne=(e,o,t)=>Math.max(o,Math.min(t,e)),c0=(e,o,t)=>e+(o-e)*t,Tn=(e,o,t)=>{const n=Ne((t-e)/(o-e),0,1);return n*n*(3-2*n)},Ao={axis:br.axis,apron:{pitch:.4,crossPhase:.92,edge:1.035},lane:{pitch:.36,crossPhase:.72,edge:.835},slot:10.1,slotHalfBand:.082,crossing:11.5,crossingHalfBand:.056,aggregate:.115,miguelInset:.84},le={origin:[-167.692,120.859],along:[28.143,-17.024],end:34.56219260415519,clay:{pitch:.43,halfJoint:.014,halfBand:.86,phase:-.08},porch:{pitch:.225,halfJoint:.004,insert:.034},face:{lane:0,porch:1,tread:2},drains:[.45,26.08],drainHalfWidth:.066,blendStart:32,gate:3.45,ramp:{pitch:.42,halfJoint:.0045,crossPhase:.19,end:ce.end,stoneFrom:ce.across[0]}},$r={along:8*le.ramp.pitch-le.gate,across:2*le.ramp.pitch-(le.ramp.crossPhase+1.5*le.ramp.pitch)},gt=e=>Number.isInteger(e)?e.toFixed(1):String(e),{axis:Or,apron:Mc,lane:Sc}=Ao,c2=`
vec2 cervantesPosition(vec2 p) {
  vec2 axis = normalize(vec2(${Or.along.map(gt)}));
  vec2 d = p - vec2(${Or.origin.map(gt)});
  return vec2(dot(d,axis),dot(d,vec2(-axis.y,axis.x)));
}
vec2 cervantesGrid(vec2 w, out float pitch, out float edge) {
  bool apron = w.x < ${gt(Ao.crossing)};
  pitch = apron ? ${gt(Mc.pitch)} : ${gt(Sc.pitch)};
  edge = (apron ? ${gt(Mc.edge)} : ${gt(Sc.edge)}) - abs(w.y);
  return vec2(w.x - (apron ? ${gt(Ao.slot)} : ${gt(Ao.crossing)}),
              w.y + (apron ? ${gt(Mc.crossPhase)} : ${gt(Sc.crossPhase)}));
}
bool cervantesBreak(vec2 w) {
  return abs(w.x-${gt(Ao.slot)}) < ${gt(Ao.slotHalfBand)}
      || abs(w.x-${gt(Ao.crossing)}) < ${gt(Ao.crossingHalfBand)}
      || w.x > 44.08 || w.x < 2.10;
}
`,{clay:Yr,ramp:Zl,porch:Xr}=le,Kl=`
vec2 evaGrid(vec2 p, float approach) {
  vec2 lane = p + vec2(${gt(Yr.phase)},0.);
  vec2 landing = (p + vec2(${gt($r.along)},${gt($r.across)}))
                  * (${gt(Yr.pitch)}/${gt(Zl.pitch)});
  return mix(lane,landing,approach);
}
vec3 porchInsert(vec3 clay, vec2 cell, float fw) {
  vec2 q = ${gt(Xr.pitch/2)} - abs(cell);
  float r = max(q.x,q.y);
  if (r >= ${gt(Xr.insert)}) return clay;
  float motif = 1.-smoothstep(.002,.003+fw,abs(q.x-q.y));
  float blue = max(motif,step(.022,r)*(1.-step(.027,r)));
  return mix(vec3(.85,.82,.69),vec3(.027,.115,.32),blue);
}
`,Tr=`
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
`,As=Vt(Ao.axis.origin,Ao.axis.along),Bo=(e,o)=>wt(As,e,o),se=(e,o)=>s0(As,e,o),r2=30,Jl=Vt(uo.foot,[uo.toward[0]-uo.foot[0],uo.toward[1]-uo.foot[1]]),Er=e=>s0(Jl,r2,-e),lc=Bo(...Er(0))[0],f1=[[2,.85],[6.4,.95],[Ao.slot,.57],[Ao.crossing,.57],[lc,.6]];function o1(e){for(let o=1;o<f1.length;o++){const[t,n]=f1[o-1],[s,a]=f1[o];if(e<=s)return n+(a-n)*Math.max(0,(e-t)/(s-t))}return .6}function Ql(e,o){const[t,n]=Bo(e,o);return t>=2&&t<lc&&Math.abs(n)<1.15?o1(t):void 0}function t5(e,o){const[t,n]=Bo(e,o);return t>=2.2&&t<lc+.35&&Math.abs(n)<(t<=11.45?.78:.69)}function or(e,o){const[t,n]=Bo(e,o);return t<25.6&&Math.abs(n)<2.3}function e5(e,o){const[t,n]=Bo(e,o);return t>14&&t<25.7&&n>0&&n<2.25}function o5(e,o){const[t,n]=Bo(e,o);return n>0&&n<1.25&&(Math.abs(t-17.48)<.93&&n>.67||Math.abs(t-22.83)<.86&&n>.54)}function Uo(e){const o=e.map(t=>t.length);return()=>e.forEach((t,n)=>{t.length=o[n]})}const es={x:-170.47,z:63.99,turn:-45,soil:.6},i2=-.54,Lo=e=>e+i2,lo={x0:-125,x1:36,z0:-86,z1:103},n5={x0:-124,x1:-14,z0:-84,z1:52},s5={x0:-56,x1:36,z0:4,z1:104},[Na,U1]=yo.wall.points,D1=Math.hypot(U1[0]-Na[0],U1[1]-Na[1]),Eo=Vt(U1,[U1[0]-Na[0],U1[1]-Na[1]]);function We(e,o){return s0(Eo,e,-o)}function ea(e,o){const[t,n]=wt(Eo,e,o);return[t,-n]}const zc=B1.frame.origin,Zr=B1.frame.toward,fs=Vt(zc,[Zr[0]-zc[0],Zr[1]-zc[1]]);function Wn(e,o){return s0(fs,e,o)}function a5(e,o){return wt(fs,e,o)}const hc=e=>{const o=Zi.streets.find(t=>t.id===e);if(!o)throw new Error("Missing street in street_layout.json: "+e);return o.points},d1=Zi.mainParkingRing,Ba=hc("picasso"),oa=hc("picasso-beach-lane"),as=hc("picasso-access"),Va=hc("bolivia"),H1=oa[0],Ua=oa[oa.length-1],n1=Math.hypot(Ua[0]-H1[0],Ua[1]-H1[1]),s1=Vt(H1,[Ua[0]-H1[0],Ua[1]-H1[1]]);function fn(e,o){return s0(s1,e,-o)}function l2(e,o){const[t,n]=wt(s1,e,o);return[t,-n]}const u1=[[-116,-61.5],[-114.5,-66.5],[-108.5,-72],[-104,-76.5],[-87.5,-84],[-82,-80],[-82,-62.5],[-90,-64.5],[-111.5,-53.8]],Mn=[[-62.5,34.5],[-40.5,22.8],[-34,29],[-45,49.5],[-56.5,50]],Ha=yo.island.centre,h2=yo.island.radius,Kr=Math.atan2(-fs.cz,-fs.cx),Jr=Math.atan2(-Eo.az,-Eo.ax),[kc,Qr]=yo.centreRow.points,nr=Vt(kc,[Qr[0]-kc[0],Qr[1]-kc[1]]),c5=Math.atan2(nr.az,nr.ax),[Pc,ti]=yo.southRow.points,r5=Vt(Pc,[ti[0]-Pc[0],ti[1]-Pc[1]]),f2=[...[8,16,26,36,48,58,68].map((e,o)=>{const[t,n]=Wn(e,.35);return{id:`west-n-${o}`,x:t,z:n,angle:Kr,length:4.15,width:1.76,height:1.44+o%3*.08,seed:.12+o*.13}}),...[83,91].map((e,o)=>{const[t,n]=Wn(e,.35);return{id:`west-s-${o}`,x:t,z:n,angle:Kr,length:4.2,width:1.78,height:1.5,seed:.31+o*.27}}),...[6.25,16.25,28.75,41.25,53.75,63.75].map((e,o)=>{const t=o%2===0,[n,s]=s0(nr,e,t?-2.4:2.4);return{id:`centre-${o}`,x:n,z:s,angle:c5+(t?Math.PI/2:-Math.PI/2),length:4.2,width:1.78,height:1.45+o%2*.12,seed:.08+o*.17}}),{id:"south-0",x:-46.8,z:25.6,angle:Jr,length:4.25,width:1.8,height:1.52,seed:.22},{id:"south-1",x:-44.2,z:24.3,angle:Jr,length:3.9,width:1.72,height:1.46,seed:.78}],na=Gn.centreRowPalms.items.map(e=>e.at),i5=[[-36.86,27.53],[-44.13,15.56],[-41.78,14.14],[-34.3,25.97]],l5=[[-102.6,-65.2],[-100.8,-68.6],[-98,-67.1],[-99.8,-63.7]],h5=So.parterre.corners,sr=Fn.mouth.bollard;function h0(e,o){let t=sl(e,o)+i2;const[n,s]=Bo(e,o);if(n>=122&&n<=130&&Math.abs(s)<=4){const a=Ne((128-n)/5,0,1);t=t+(-.27-t)*a*Ne((4-Math.abs(s))/1.5,0,1)}return t}function f5(e,o){const[t,n]=Bo(e,o);return!!(t>=123&&t<=143&&Math.abs(n)<=5.5||e>=lo.x0&&e<=lo.x1&&o>=lo.z0&&o<=lo.z1&&(Me(e,o,d1)||Me(e,o,u1)||Me(e,o,Mn)||Yo(e,o,as)<=5.5||Yo(e,o,Ba)<=7.5||Yo(e,o,oa)<=6.5||Yo(e,o,Va)<=6))}function d5(e,o){if(!f5(e,o))return;let t=h0(e,o);const[n,s]=ea(e,o);if(n>=-.8&&n<=27){const l=n>=2&&n<=10.2?-2.4:0,r=n>=14?2.6:1.65;s>=l&&s<=r&&(t+=.12*Ne((27-n)/2.2,0,1))}const[a,c]=l2(e,o);if(a>=0&&a<=n1&&c>=-2.95&&c<=-1.65&&(t+=.12),Me(e,o,Mn)){const[,l]=wt(r5,e,o);if(l>=1.95&&l<=3.25)t+=.28*Ne((l-1.95)/1.3,0,1);else if(l>3.25){const r=Ne((l-3.25)/2.4,0,1);t+=.28*(1-r)+.02*r}}return t}function u5(e,o,t=.28){for(const n of f2){const s=e-n.x,a=o-n.z,c=Math.cos(n.angle),l=Math.sin(n.angle),r=s*c+a*l,d=-s*l+a*c;if(Math.abs(r)<n.length*.5+t&&Math.abs(d)<n.width*.5+t)return!0}return!1}function p5(e,o){if(e<lo.x0||e>lo.x1||o<lo.z0||o>lo.z1)return!1;let t=!1;const[n,s]=Bo(e,o);n>=122.3&&n<=141.5&&Math.abs(s)<(n<134?.68:1.55)&&(t=!0),!t&&Yo(e,o,as)<=.85&&(t=!0),!t&&(Me(e,o,d1)||Me(e,o,u1))&&(t=!0),!t&&Me(e,o,Mn)&&(t=!0),!t&&(Yo(e,o,Va)<=2.3||Yo(e,o,Ba)<=2.75)&&(t=!0);const[a,c]=l2(e,o);if(!t&&a>=-1.5&&a<=n1+2.5&&c>=-2.7&&c<=1.65&&(t=!0),!t)return!1;const[l,r]=ea(e,o);if(l>=-D1-.25&&l<=.35&&Math.abs(r)<.45)return!1;const[d,v]=a5(e,o);if(!(d>=74.7&&d<=78.3)&&d>=.5&&d<=105.5&&Math.abs(v-3.2)<.42||Math.hypot(e-Ha[0],o-Ha[1])<h2+.35)return!1;for(const[u,i]of na)if(Math.hypot(e-u,o-i)<.85)return!1;if(Me(e,o,i5)||Me(e,o,l5)||Me(e,o,h5)||u5(e,o))return!1;for(const[u,i]of[[-10.1,49.2],[-9.1,50.6]]){const f=e-u,h=o-i,x=f*Eo.ax+h*Eo.az,b=-f*Eo.az+h*Eo.ax;if(Math.abs(x)<.78+.28&&Math.abs(b)<.56+.28)return!1}return!(Math.hypot(e-sr[0],o-sr[1])<.48)}const $1=93.6,q1=$1-ic.end,oe=-.27,G1=-ic.across[0],Ms=ic.risers.map(e=>$1-e),a1=71.7,p1=123;function Js(e,o){return o<G1?oe*Ms.filter(t=>e>t).length/Ms.length:oe*Ne((e-q1)/ic.end,0,1)}function m5(e,o){const[t,n]=Bo(e,o);return t>=a1&&t<=p1&&Math.abs(n)<=.95?Js(t,n):t>=94.6&&t<=96.6&&n>=-2&&n<-.95?oe:d5(e,o)}function v5(e,o){const[t,n]=Bo(e,o);return t>=64&&t<=p1+.25&&Math.abs(n)<(t<71.7?.56:.61)||t>=94.85&&t<=96.35&&n>-1.76&&n<0||p5(e,o)}function Ac(e,o){const[t,n]=se(e,o);return{x:t,z:n}}const g5=[[26,-.45,1.5],[29.7,-.45,1.5]],Yn=Vt(h1.center,h1.forward),Cn=(e,o)=>s0(Yn,e,o),d2=(e,o)=>wt(Yn,e,o),{beds:w5,openings:x5,doorway:Ic,paving:ar}=al,cr=[...ar.sections,...g5],m1=cr.slice(1).flatMap(([e,o,t],n)=>{const[s,a,c]=cr[n];return s<e?[{a:s,b:e,l:a,r:o,t:c,s:t}]:[]});function ei(e,o){if(o<96||o>131||e<-132||e>-110)return!1;const[t,n]=d2(e,o),s=.23;if(t<-7.6||t>cr.at(-1)[0]-s)return!1;if(t<.35)return Math.abs(n)<h1.opening/2-s;const a=m1.find(l=>t<=l.b),c=(t-a.a)/(a.b-a.a);return n>a.l+(a.r-a.l)*c+s&&n<a.t+(a.s-a.t)*c-s}const u2=x5.map(e=>{const[o,t]=e.facade,n=t[0]-o[0],s=t[1]-o[1],a=Vt(o,[n,s]);return{...e,frame:a,mid:Math.hypot(n,s)*e.at}}),He=Vt([...le.origin],[...le.along]),Le=le.end,R1=[0,10,18,20.78,22.212226,23.61,29.5,Le],Ro=e=>-.88552083*Math.max(0,(e-29.5)/(Le-29.5)),Pn=(e,o=0)=>s0(He,e,o+Ro(e)),Tc=[.81,.8,.61,.6,.6,.6,.55,.5+.1*(le.gate-le.ramp.end)/13.2];function be(e){const o=Math.max(1,R1.findIndex(t=>t>=e));return Tc[o-1]+(Tc[o]-Tc[o-1])*(e-R1[o-1])/(R1[o]-R1[o-1])}function fc(e,o){const[t,n]=wt(He,e,o);return[t,n-Ro(t)]}function b5(e,o){const[t,n]=fc(e,o);if(Math.abs(t-22.212226)<.77&&n>=-2.1&&n<-1)return .6;if(t>=-1e-7&&t<=Le&&Math.abs(n)<=1)return be(t)}function y5(e,o){const[t,n]=fc(e,o);if(!(t<-.5||t>Le||Math.abs(n)>1.5))return Math.abs(t-22.212226)<.77&&n<-.74?!0:t>=-1e-7&&Math.abs(n)<(t>Le-.45?.61:.77)}const M5=[[11.48,34.21,-3.5,.1],[24.2,32.94,.1,3.4]].map(([e,o,t,n])=>[[e,t],[o,t],[o,n],[e,n]].map(([s,a])=>s0(He,s,a)));function S5(e,o){const[t,n]=wt(He,e,o);return t>11&&t<34.6&&n>-4.2&&n<5.4}const z5=[[2706,4.2,59,-13,"Eva gardens"],[2708,21.7,62,-10,"Timber gate"],[2709,28.6,17,-23,"Eva porch"],[2710,31.6,49,-12,"Pool approach"],[2549,21,239,-11,"Toward Dalí"]].map(([e,o,t,n,s])=>{const[a,c]=Pn(Number(o));return{id:"W2-"+e,label:String(s),photo:"IMG_"+e,x:a,z:c,yaw:Number(t),pitch:Number(n),fov:68,ev:.64,note:"Estimated framing on Calle Eva west"}}),k5=[{s:11.45,c:-2.34,y:2.29,nx:-He.ax,nz:-He.az},{s:26.68,c:1.04,y:2.03,nx:-He.cx,nz:-He.cz}].map(({s:e,c:o,y:t,nx:n,nz:s})=>{const[a,c]=s0(He,e,o);return{x:a,y:t,z:c,nx:n,nz:s,w:.69,text:"CALLE EVA"}}),_1={x0:-186,x1:-117,z0:10,z1:126},P5={x0:-250,x1:-100,z0:-20,z1:140},A5=36.4552,I5=-5.05,[T5,E5]=Cn(-1.45,0),[D5,q5]=Cn(12,.14),Dr=[{id:"H1",label:"Calle Elena",photo:"IMG_2520",x:-155.33,z:38.82,yaw:240.29,pitch:-10,fov:65,shafts:.32,ev:.45,note:"Covered walkway from the portal steps, looking west to the arch"},{id:"H2",label:"Portal steps",photo:"IMG_2459",x:-153.56,z:38.15,yaw:240.29,pitch:-21,fov:65,shafts:.32,ev:.45,note:"White-nosed steps and the red ramp at the walkway portal"},{id:"H3",label:"Junction",photo:"IMG_2540",x:-146.3,z:53.25,yaw:239,pitch:0,fov:62,ev:.2,note:"Elena/Cervantes junction, looking west along Cervantes"},{id:"H4",label:"Calle Miguel",photo:"IMG_2541",x:-170.18,z:70.26,yaw:162,pitch:-5,fov:62,ev:.45,note:"Inside the Calle Miguel covered passage"},{id:"H5",label:"Calle Miguel arch",photo:"IMG_2544",x:-168.75,z:74.6,yaw:342,pitch:2,fov:62,sunEl:29,sunAz:12,ev:.25,shafts:2,glare:[.385,.5,.6],note:"Looking back north through the Calle Miguel arch"},{id:"H6",label:"Elena north",photo:"IMG_2974",x:-152.5,z:40.9,yaw:330,pitch:0,fov:62,note:"Calle Elena from the walkway mouth toward the north pool"},{id:"H7",label:"Grille",photo:"IMG_2461",x:-149.75,z:43.65,yaw:238,pitch:-2,fov:62,note:"Green twisted-iron grille and shutters at hand distance"},{id:"H8",label:"North pool",photo:"IMG_2204",x:-183.1,z:24.6,yaw:78,pitch:-7,fov:62,sunEl:15,sunAz:215,warm:.28,ev:-.1,note:"North pool from the west deck: open water, stone coping and sunlit houses beyond"},{id:"H9",label:"Elena doorways",photo:"IMG_2537",x:-158.1,z:42.68,yaw:330.29,pitch:-13,fov:62,shafts:.32,ev:.45,note:"Across the hallway from one recessed entrance to its opposite"},{id:"H10",label:"Pool garden gate",photo:"IMG_3165",x:-157.55,z:31.29,yaw:330,pitch:-7,fov:62,ev:.3,note:"Open iron gates from Calle Elena onto the stone path"},{id:"H11",label:"Cervantes steps",photo:"IMG_2286",x:-151.8,z:56.7,yaw:239,pitch:-11,fov:62,ev:.25,note:"Three risers and the ramp towards Miguel"},{id:"H12",label:"Elena corner",photo:"IMG_2800",x:-145.35,z:52.76,yaw:308,pitch:-4,fov:62,ev:.3,note:"Fan palms and street tiles at the turn into Elena"},{id:"H13",label:"Miguel inner lane",photo:"IMG_2544",x:-168.75,z:74.6,yaw:155,pitch:-6,fov:62,ev:.25,note:"From the passage towards the inner lane"},{id:"H14",label:"Elena south",photo:"IMG_2330",x:-153.55,z:58.01,yaw:148,pitch:-7,fov:62,ev:.24,note:"From the Cervantes junction past the two lawns towards the middle pool"},{id:"H15",label:"Middle pool entrance",photo:"IMG_2331",x:-138.37,z:82.54,yaw:145,pitch:-6,fov:62,ev:.22,note:"Elena through the open pergola onto stone paving"},{id:"H16",label:"Middle pool",photo:"IMG_2195",x:-136.5,z:93,yaw:78,pitch:-11,fov:62,sunEl:26,sunAz:228,note:"From the west path across the water"},{id:"H17",label:"North pool garden",photo:"IMG_2204",x:-170,z:21.5,yaw:278,pitch:-12,fov:62,sunEl:24,sunAz:213,note:"From the lawn looking west over the north pool"},{id:"H18",label:"Miguel turn",photo:"IMG_2469",x:-168.25,z:66.52,yaw:198,pitch:-3,fov:62,ev:.26,note:"Approach to the passage from Cervantes"},{id:"H19",label:"Miguel courtyard",photo:"IMG_2546",x:-156.5,z:95.9,yaw:149,pitch:-4,fov:62,ev:.34,note:"The second arch, estimated from the courtyard outline and photo pins"},{id:"H20",label:"Eva steps",photo:"IMG_2333",x:-133.55,z:99.15,yaw:239,pitch:-11,fov:62,note:"From the middle pool towards the stone steps and open gate"},{id:"H21",label:"Elena lawn corner",photo:"IMG_2342",x:-152.46,z:58.47,yaw:229,pitch:-47,fov:62,ev:.42,time:"midday",note:"Look across the drain towards the rounded lawn rim"},{id:"H22",label:"Elena ramp detail",photo:"IMG_2328",x:-152.11,z:57.02,yaw:239,pitch:-22,fov:65,ev:.42,time:"midday",note:"Tile courses, inspection covers and the three steps"},{id:"W1",label:"Cervantes west",photo:"IMG_2468",x:-169.79521,z:67.423385,yaw:239.2,pitch:-11,fov:62,ev:.25,time:"midday",note:"Estimated view along Cervantes"},{id:"W1E",label:"Cervantes east",photo:"IMG_2274",x:-180.18272,z:73.824325,yaw:59,pitch:-8,fov:62,ev:.25,time:"midday",note:"Estimated view along Cervantes"},{id:"D2",label:"Pintor Dalí south",photo:"IMG_2269",x:-194.62,z:82.22,yaw:153.53,pitch:-8,fov:62,time:"midday",note:"From Cervantes toward Eva, estimated along the aisle"},{id:"D2R",label:"Pintor Dalí north",photo:"IMG_2270",x:-174.072065,z:123.487328,yaw:333.53,pitch:-9,fov:62,time:"midday",note:"From the Eva turn back toward Cervantes"},{id:"D2E",label:"Eva turn",photo:"IMG_2552",x:-171.9,z:123.35,yaw:59,pitch:-16,fov:62,time:"midday",note:"Looking into Eva past the last bay, estimated"},...z5,{id:"E1",label:"Alberto approach",photo:"IMG_2449",...Ac(89,0),yaw:59.2,pitch:-22,fov:62,time:"midday",note:"Reverse approach down Cervantes, estimated"},{id:"E1R",label:"Alberto steps",photo:"IMG_2448",...Ac(97,0),yaw:239.2,pitch:-20,fov:62,time:"midday",note:"Two steps beside the tiled ramp, estimated"},{id:"E1S",label:"Cervantes seat",photo:"IMG_3203",...Ac(122,.48),yaw:259,pitch:-21,fov:62,time:"midday",note:"Private brick steps at the seat pillar, estimated"},{id:"MP1",label:"West planter steps",photo:"IMG_2331",x:-137,z:88.24,yaw:249,pitch:-17,fov:62,time:"midday",note:"Side flight and upper bank, estimated from the fork"},{id:"MP1R",label:"West planter return",photo:"IMG_2331",x:-142.29,z:90.88,yaw:70,pitch:-19,fov:62,time:"midday",note:"Reverse check looking down towards the middle pool"},{id:"MP2",label:"South gate gardens",photo:"IMG_2334",x:T5,z:E5,yaw:148.56,pitch:-12,fov:62,y:1.62,time:"midday",note:"Estimated sightline along the three planted borders"},{id:"MP2R",label:"Garden lane return",photo:"IMG_2334",x:D5,z:q5,yaw:329,pitch:-11,fov:62,y:1.62,time:"midday",note:"Reverse check from the provisional Silvia approach"}];function G5(e){if(!e)return null;const o=e.toUpperCase();return Dr.find(t=>t.id===o)??null}const Qn={performance:{label:"Performance",maxPixels:975e3,rayScale:.333,steps:25,reflectionScale:.35,msaa:4,shadowSize:2048,gtao:"off",ssr:"off",foliageDensity:.5,giStep:2},balanced:{label:"Balanced",maxPixels:37e5,rayScale:.43,steps:48,reflectionScale:.45,msaa:4,shadowSize:4096,gtao:"half",ssr:"half",foliageDensity:.8,giStep:1},high:{label:"Native",maxPixels:1/0,rayScale:.5,steps:64,reflectionScale:.56,msaa:4,shadowSize:4096,gtao:"half",ssr:"half",foliageDensity:1,giStep:1},ultra:{label:"Ultra",maxPixels:1/0,rayScale:.66,steps:96,reflectionScale:.85,msaa:4,shadowSize:4096,gtao:"full",ssr:"full",foliageDensity:1,giStep:1}},da={grain:.019,halo:.032,fringe:0,distort:.103},oi={exposure:0,bodycam:1,motion:1,sharpness:.95,quality:"balanced",time:"golden",bounce:!0,shafts:!0,reflections:!0,ao:!0,flashlight:!1,sound:!0,grain:!0,tone:"filmic"};function R5(){const e=new URLSearchParams(location.search),o=e.get("q"),t=e.get("t"),n=s=>{const a=e.get(s);return a?Number(a):null};return{cam:e.get("cam"),hud:e.get("hud")!=="0",quality:o&&o in Qn?o:null,time:t==="golden"||t==="afternoon"||t==="midday"?t:null,autostart:e.get("autostart")==="1"||e.has("cam"),w:n("w"),h:n("h"),debug:e.get("debug")}}const z1=typeof matchMedia<"u"&&matchMedia("(pointer: coarse)").matches;function ua(){const e=new vl(new Uint16Array(4),1,1,1);return e.format=Sr,e.type=rc,e.needsUpdate=!0,e}const Ut={uTime:{value:0},uSunDir:{value:new n0(0,1,0)},uSunColor:{value:new Mt(1,1,1)},uSunIntensity:{value:5},uSkyHorizon:{value:new Mt(.8,.6,.4)},uSkyZenith:{value:new Mt(.1,.2,.4)},uSkyMid:{value:new Mt(.6,.7,.8)},uSkyGain:{value:2.2},uExpTex:{value:null},uSkyGlow:{value:new Mt(1,.5,.2)},uSkyGround:{value:new Mt(.2,.15,.1)},uBounce:{value:1},uProbeA:{value:ua()},uProbeB:{value:ua()},uProbeC:{value:ua()},uProbeD:{value:ua()},uProbeOrigin:{value:new n0(0,0,0)},uProbeSize:{value:new n0(1,1,1)},uProbeOn:{value:0},uPcss:{value:new Do(100,.02,.0092,14)},uWind:{value:1},uFlash:{value:0},uCoverA:{value:[0,1,2,3].map(()=>new Do(0,0,1,0))},uCoverB:{value:[0,1,2,3].map(()=>new Do(0,0,-100,1))},uGroundBounce:{value:new Mt(.25,.14,.08)},uSkyWarm:{value:0}},qr=new Fo;qr.setAttribute("position",new Se([-1,-1,0,3,-1,0,-1,3,0],3));qr.setAttribute("uv",new Se([0,0,2,0,0,2],2));const _5="varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",ia=`
vec3 octDec(vec2 e){ vec3 n = vec3(e, 1.0 - abs(e.x) - abs(e.y)); if (n.z < 0.0) { n.xy = (1.0 - abs(n.yx)) * vec2(n.x >= 0.0 ? 1.0 : -1.0, n.y >= 0.0 ? 1.0 : -1.0); } return normalize(n); }
float ign(vec2 p){ return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))); }
float luma(vec3 c){ return dot(c, vec3(0.2126, 0.7152, 0.0722)); }
`,W5=new gl(-1,1,1,-1,0,1),p2=new zr,Gr=new Ht(qr,void 0);Gr.frustumCulled=!1;p2.add(Gr);function vn(e,o,t={}){return new kr({vertexShader:_5,fragmentShader:e,uniforms:o,defines:t,depthTest:!1,depthWrite:!1,toneMapped:!1})}function gn(e,o,t){Gr.material=o,e.setRenderTarget(t),e.render(p2,W5)}function An(e,o,t={}){return new e2(Math.max(1,Math.floor(e)),Math.max(1,Math.floor(o)),{type:rc,format:Sr,minFilter:Q1,magFilter:Q1,depthBuffer:!1,generateMipmaps:!1,...t})}const C5=`
uniform sampler2D tDepth; uniform sampler2D tG; uniform mat4 uProjInv; uniform mat4 uProj; uniform vec2 uRes; uniform float uRadius; uniform float uFrame;
varying vec2 vUv;
${ia}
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
}`,L5=`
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
}`;class j5{constructor(o,t){rt(this,"rt");rt(this,"tmp");rt(this,"gtao");rt(this,"blur");rt(this,"frame",0);this.rt=An(o,t,{type:er}),this.tmp=An(o,t,{type:er}),this.gtao=vn(C5,{tDepth:{value:null},tG:{value:null},uProjInv:{value:new Ze},uProj:{value:new Ze},uRes:{value:new Ge(o,t)},uRadius:{value:1.1},uFrame:{value:0}}),this.blur=vn(L5,{tAO:{value:null},tDepth:{value:null},uTexel:{value:new Ge(1/o,1/t)},uProjInv:{value:new Ze}})}resize(o,t){this.rt.setSize(o,t),this.tmp.setSize(o,t),this.gtao.uniforms.uRes.value.set(o,t),this.blur.uniforms.uTexel.value.set(1/o,1/t)}render(o,t,n,s){const a=this.gtao.uniforms;a.tDepth.value=n,a.tG.value=s,a.uProjInv.value.copy(t.projectionMatrixInverse),a.uProj.value.copy(t.projectionMatrix),a.uFrame.value=this.frame++%16,gn(o,this.gtao,this.tmp);const c=this.blur.uniforms;c.tAO.value=this.tmp.texture,c.tDepth.value=n,c.uProjInv.value.copy(t.projectionMatrixInverse),gn(o,this.blur,this.rt)}dispose(){this.rt.dispose(),this.tmp.dispose()}}const F5=`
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
}`,N5=`
uniform sampler2D tLow; uniform sampler2D tHigh; uniform vec2 uTexel; uniform float uMix;
varying vec2 vUv;
void main(){
  vec3 s = vec3(0.0);
  s += texture2D(tLow, vUv + uTexel * vec2(-1, 1)).rgb; s += texture2D(tLow, vUv + uTexel * vec2(0, 1)).rgb * 2.0; s += texture2D(tLow, vUv + uTexel * vec2(1, 1)).rgb;
  s += texture2D(tLow, vUv + uTexel * vec2(-1, 0)).rgb * 2.0; s += texture2D(tLow, vUv).rgb * 4.0; s += texture2D(tLow, vUv + uTexel * vec2(1, 0)).rgb * 2.0;
  s += texture2D(tLow, vUv + uTexel * vec2(-1, -1)).rgb; s += texture2D(tLow, vUv + uTexel * vec2(0, -1)).rgb * 2.0; s += texture2D(tLow, vUv + uTexel * vec2(1, -1)).rgb;
  s /= 16.0;
  gl_FragColor = vec4(texture2D(tHigh, vUv).rgb + s * uMix, 1.0);
}`;class B5{constructor(o,t){rt(this,"down",[]);rt(this,"up",[]);rt(this,"downMat");rt(this,"upMat");rt(this,"levels",5);this.downMat=vn(F5,{tSrc:{value:null},uTexel:{value:new Ge},uClamp:{value:40}}),this.upMat=vn(N5,{tLow:{value:null},tHigh:{value:null},uTexel:{value:new Ge},uMix:{value:.9}}),this.build(o,t)}build(o,t){for(const n of[...this.down,...this.up])n.dispose();this.down=[],this.up=[];for(let n=0;n<this.levels;n++){const s=Math.pow(2,n+1);this.down.push(An(o/s,t/s)),this.up.push(An(o/s,t/s))}}resize(o,t){this.build(o,t)}get output(){return this.up[0].texture}render(o,t,n,s){let a=t,c=n,l=s;for(let m=0;m<this.levels;m++)this.downMat.uniforms.tSrc.value=a,this.downMat.uniforms.uTexel.value.set(1/c,1/l),gn(o,this.downMat,this.down[m]),a=this.down[m].texture,c=this.down[m].width,l=this.down[m].height;let r=this.down[this.levels-1].texture,d=this.down[this.levels-1].width,v=this.down[this.levels-1].height;for(let m=this.levels-1;m>=0;m--)this.upMat.uniforms.tLow.value=r,this.upMat.uniforms.tHigh.value=this.down[m].texture,this.upMat.uniforms.uTexel.value.set(1/d,1/v),this.upMat.uniforms.uMix.value=m===this.levels-1?0:.85,gn(o,this.upMat,this.up[m]),r=this.up[m].texture,d=this.up[m].width,v=this.up[m].height}dispose(){for(const o of[...this.down,...this.up])o.dispose()}}const V5=`
#include <packing>
uniform sampler2D tDepth; uniform vec2 uShaftRes; uniform float uNear; uniform float uFar;
uniform sampler2D tColor; uniform sampler2D tG; uniform sampler2D tAO; uniform sampler2D tShaft; uniform sampler2D tSSR;
uniform float uAO; uniform float uShaft; uniform float uSSR;
uniform vec4 uHazeCol; uniform vec2 uGRes;
varying vec2 vUv;
${ia}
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
}`,U5=`
uniform sampler2D tHdr; uniform sampler2D tBloom; uniform sampler2D tExp; uniform sampler2D tG;
uniform vec2 uRes; uniform float uEV; uniform float uCourt; uniform float uBodycam; uniform float uSharp; uniform float uGrain; uniform float uTime;
uniform float uTone; uniform float uBloomAmt; uniform float uHalo; uniform float uFringe; uniform float uDistort; uniform float uAutoExp;
uniform vec3 uSunUV; uniform vec3 uSunCol; uniform float uFlare; uniform float uWarm; uniform vec3 uGlare;
varying vec2 vUv;
${ia}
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
}`,H5=`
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
}`;class $5{constructor(o,t){rt(this,"merged");rt(this,"ldr");rt(this,"fxaa");rt(this,"merge");rt(this,"comp");this.merged=An(o,t,{generateMipmaps:!0,minFilter:wl}),this.ldr=An(o,t,{type:er}),this.fxaa=vn(H5,{tSrc:{value:null},uRes:{value:new Ge(o,t)}}),this.merge=vn(V5,{tColor:{value:null},tG:{value:null},tAO:{value:null},tShaft:{value:null},tSSR:{value:null},tDepth:{value:null},uShaftRes:{value:new Ge(1,1)},uNear:{value:.05},uFar:{value:400},uAO:{value:1},uShaft:{value:1},uSSR:{value:1},uHazeCol:{value:new Do(0,0,0,0)},uGRes:{value:new Ge(o,t)}}),this.comp=vn(U5,{tHdr:{value:null},tBloom:{value:null},tExp:{value:null},tG:{value:null},uRes:{value:new Ge(o,t)},uEV:{value:0},uCourt:{value:0},uBodycam:{value:1},uSharp:{value:.95},uGrain:{value:da.grain},uTime:{value:0},uTone:{value:0},uBloomAmt:{value:.04},uHalo:{value:da.halo},uFringe:{value:da.fringe},uDistort:{value:da.distort},uAutoExp:{value:1},uSunUV:{value:new n0},uSunCol:{value:new Mt},uFlare:{value:1},uGlare:{value:new n0},uWarm:Ut.uSkyWarm})}resize(o,t){this.merged.setSize(o,t),this.ldr.setSize(o,t),this.comp.uniforms.uRes.value.set(o,t),this.fxaa.uniforms.uRes.value.set(o,t),this.merge.uniforms.uGRes.value.set(o,t)}setHaze(o,t,n,s){this.merge.uniforms.uHazeCol.value.set(o,t,n,s)}mergeInputs(o,t,n,s,a,c,l,r,d){const v=this.merge.uniforms;v.tDepth.value=l??null,r&&(v.uNear.value=r.near,v.uFar.value=r.far),d&&v.uShaftRes.value.copy(d),v.tColor.value=t,v.tG.value=n,v.tAO.value=s,v.tShaft.value=a,v.tSSR.value=c,v.uAO.value=s?1:0,v.uShaft.value=a?1:0,v.uSSR.value=c?1:0,gn(o,this.merge,this.merged)}finish(o,t,n,s,a){const c=this.comp.uniforms;c.uSunUV.value.copy(a.sunUV),c.uSunCol.value.copy(a.sunCol),c.uFlare.value=a.flare,a.glare?c.uGlare.value.copy(a.glare):c.uGlare.value.set(0,0,0),c.tHdr.value=t,c.tBloom.value=n,c.tExp.value=s,c.tG.value=a.gbuf,c.uCourt.value=a.court,c.uEV.value=a.ev,c.uBodycam.value=a.bodycam,c.uSharp.value=a.sharp,c.uGrain.value=a.grain,c.uTime.value=a.time,c.uTone.value=a.tone,c.uAutoExp.value=a.auto?1:0,gn(o,this.comp,this.ldr),this.fxaa.uniforms.tSrc.value=this.ldr.texture,gn(o,this.fxaa,null)}dispose(){this.merged.dispose(),this.ldr.dispose()}}const O5=`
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
}`;class Y5{constructor(){rt(this,"a",An(1,1));rt(this,"b",An(1,1));rt(this,"mat");rt(this,"first",1);this.mat=vn(O5,{tColor:{value:null},tG:{value:null},tPrev:{value:null},uDt:{value:.016},uFirst:{value:1},uKey:{value:.12},uSize:{value:new Ge(1,1)}})}get texture(){return this.a.texture}render(o,t,n,s,a,c){const l=this.mat.uniforms;l.tColor.value=t,l.tG.value=c,l.tPrev.value=this.a.texture,l.uDt.value=Math.min(a,.1),l.uFirst.value=this.first,l.uSize.value.set(n,s),this.first=0,gn(o,this.mat,this.b);const r=this.a;this.a=this.b,this.b=r}reset(){this.first=1}dispose(){this.a.dispose(),this.b.dispose()}}const _e={segments:24,rectangles:8,mats:4,air:4};function v1(e,o,t){if(o>t)throw new RangeError(`Pilot ${e}: ${o} entries exceed capacity ${t}`)}function Bs(e){return{value:Array.from({length:e},()=>new Do(0,0,0,0))}}function pa(e,o){const t=new Map;for(const n of e){if(!n.id||t.has(n.id))throw Error(`Invalid or duplicate ${o} ID: ${n.id}`);t.set(n.id,n)}return t}function X5(e){const o=pa(e,"section"),t=new Map;let n=0,s=0,a=0;for(const b of o.values()){t.set(b.id,pa(b.lanes,b.id+" lane")),pa(b.rectangles,b.id+" rectangle"),pa(b.mats,b.id+" mat");for(const w of b.lanes){if(w.pts.length<2)throw Error(`Empty lane ${b.id}/${w.id}`);n+=w.pts.length-1}s+=b.rectangles.length,a+=b.mats.length}v1("lane segments",n,_e.segments),v1("rectangles",s,_e.rectangles),v1("mats",a,_e.mats);const c=Bs(_e.segments),l=Bs(_e.segments),r=Bs(_e.rectangles),d=Bs(_e.rectangles),v=Bs(_e.rectangles),m=Bs(_e.mats),u={value:new Do(0,0,0,0)};let i=0,f=0,h=0;for(const b of o.values()){const w=t.get(b.id);for(const g of[...w.keys()].sort()){const z=w.get(g);let M=0;for(let S=1;S<z.pts.length;S++){const[p,y]=z.pts[S-1],[k,P]=z.pts[S],D=Math.hypot(k-p,P-y);if(!(D>0&&Number.isFinite(D)&&z.hw>0))throw Error(`Invalid segment ${b.id}/${g}/${S-1}`);c.value[i].set(p,y,k,P),l.value[i++].set(z.hw,z.front,M,z.kind),M+=D}}for(const g of b.rectangles)r.value[f].set(g.f.ox,g.f.oz,g.f.ax,g.f.az),d.value[f].set(g.a0,g.a1,g.c0,g.c1),v.value[f++].set(g.kind,g.y,0,0);for(const g of b.mats)m.value[h].set(g.x,g.z,g.along,g.angle),u.value.setComponent(h++,g.across)}function x(b,w,g){var M,S;const z=(S=(M=t.get(b))==null?void 0:M.get(w))==null?void 0:S.pts;if(!(z!=null&&z[g])||!z[g+1])throw Error(`Missing paving axis ${b}/${w}/${g}`);return{value:new Do(...z[g],...z[g+1])}}return{segment:x,uniforms:{uLaneA:c,uLaneB:l,uRectA:r,uRectB:d,uRectC:v,uMatA:m,uMatAcross:u}}}const Z5=`
#include <packing>
uniform sampler2D tDepth; uniform sampler2D tShadow; uniform mat4 uInvViewProj; uniform mat4 uShadowMat; uniform vec3 uCam;
uniform vec3 uSunDir; uniform vec3 uSunColor; uniform float uFrame; uniform float uGain; uniform float uBias; uniform float uHaze;
uniform vec4 uAirA[${_e.air}]; uniform vec4 uAirB[${_e.air}]; uniform float uTime; uniform float uNear; uniform float uFar;
varying vec2 vUv;
${ia}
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
  for (int i = 0; i < ${_e.air}; i++) {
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
  for (int i = 0; i < ${_e.air}; i++) {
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
}`;class K5{constructor(o,t,n,s){rt(this,"rt");rt(this,"mat");rt(this,"frame",0);rt(this,"invVP",new Ze);v1("shaft air boxes",s.length,_e.air),this.rt=An(o,t);const a=Array.from({length:_e.air},()=>new Do),c=Array.from({length:_e.air},()=>new Do);s.forEach((l,r)=>{a[r].set(l.cx,l.cz,l.halfLen,l.halfWidth),c[r].set(l.ax,l.az,l.density,l.height)}),this.mat=vn(Z5,{tDepth:{value:null},tShadow:{value:null},uInvViewProj:{value:this.invVP},uShadowMat:{value:new Ze},uCam:{value:new n0},uSunDir:{value:new n0},uSunColor:{value:new Mt},uFrame:{value:0},uGain:{value:1},uBias:{value:3e-4},uHaze:{value:15e-5},uTime:{value:0},uNear:{value:.05},uFar:{value:400},uAirA:{value:a},uAirB:{value:c}},{STEPS:String(n)})}setSteps(o){this.mat.defines.STEPS=String(o),this.mat.needsUpdate=!0}resize(o,t){this.rt.setSize(o,t)}render(o,t,n,s,a,c){const l=s.shadow.map;if(!l)return!1;const r=this.mat.uniforms;return this.invVP.copy(t.projectionMatrix).multiply(t.matrixWorldInverse).invert(),r.tDepth.value=n,r.tShadow.value=l.texture,r.uShadowMat.value.copy(s.shadow.matrix),r.uCam.value.copy(t.position),r.uSunDir.value.copy(s.position).sub(s.target.position).normalize(),r.uSunColor.value.copy(a),r.uFrame.value=this.frame++%32,r.uTime.value=performance.now()/1e3,r.uNear.value=t.near,r.uFar.value=t.far,r.uGain.value=c,r.uBias.value=Math.abs(s.shadow.bias)*1.5+2e-4,gn(o,this.mat,this.rt),!0}dispose(){this.rt.dispose()}}const J5=`
uniform sampler2D tColor; uniform sampler2D tDepth; uniform sampler2D tG; uniform mat4 uProj; uniform mat4 uProjInv; uniform float uFrame;
varying vec2 vUv;
${ia}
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
}`;class Q5{constructor(o,t,n){rt(this,"rt");rt(this,"mat");rt(this,"frame",0);this.rt=An(o,t),this.mat=vn(J5,{tColor:{value:null},tDepth:{value:null},tG:{value:null},uProj:{value:new Ze},uProjInv:{value:new Ze},uFrame:{value:0}},{SSR_STEPS:String(n)})}resize(o,t){this.rt.setSize(o,t)}render(o,t,n,s,a){const c=this.mat.uniforms;c.tColor.value=n,c.tDepth.value=s,c.tG.value=a,c.uProj.value.copy(t.projectionMatrix),c.uProjInv.value.copy(t.projectionMatrixInverse),c.uFrame.value=this.frame++%16,gn(o,this.mat,this.rt)}dispose(){this.rt.dispose()}}const t3=`
uniform sampler2D tSrc; uniform float uMode; uniform float uScale;
varying vec2 vUv;
void main(){
  vec4 c = texture2D(tSrc, vUv);
  if (uMode > 0.5 && uMode < 1.5) c = vec4(vec3(pow(c.r, 0.45)), 1.0);
  if (uMode > 1.5) c = vec4(c.rgb * uScale, 1.0);
  gl_FragColor = vec4(c.rgb, 1.0);
}`;class e3{constructor(o,t){rt(this,"renderer");rt(this,"sceneRT");rt(this,"width",2);rt(this,"height",2);rt(this,"preset",Qn.balanced);rt(this,"caps");rt(this,"ao",null);rt(this,"shafts",null);rt(this,"ssr",null);rt(this,"bloom");rt(this,"exposure",new Y5);rt(this,"comp");rt(this,"debugMat",vn(t3,{tSrc:{value:null},uMode:{value:0},uScale:{value:1}}));rt(this,"airs",[]);rt(this,"sun",null);rt(this,"sunColor",new Mt(1,1,1));rt(this,"shaftGain",1);rt(this,"flare",1);rt(this,"glareWorld",null);rt(this,"glareAmt",0);rt(this,"glareV",new n0);rt(this,"hazeDensity",.03);rt(this,"hazeScale",1.1);rt(this,"preRender",[]);rt(this,"debug",null);rt(this,"fixedExposure",null);rt(this,"viewEV",0);rt(this,"sunUV",new n0);rt(this,"sunTmp",new n0);rt(this,"camera",null);rt(this,"shaftResV",new Ge(1,1));this.settings=t;const n=new xl({canvas:o,antialias:!1,powerPreference:"high-performance",stencil:!1,alpha:!1,preserveDrawingBuffer:!1});this.renderer=n,n.toneMapping=bl,n.outputColorSpace=yl,n.shadowMap.enabled=!0,n.shadowMap.type=Ml,n.shadowMap.autoUpdate=!1,n.autoClear=!0,n.setClearColor(0,1);const s=n.getContext(),a=typeof WebGL2RenderingContext<"u"&&s instanceof WebGL2RenderingContext;this.caps={webgl2:a,halfFloat:!!s.getExtension("EXT_color_buffer_half_float")||!!s.getExtension("EXT_color_buffer_float"),msaa:0,maxSamples:a?s.getParameter(s.MAX_SAMPLES):0}}setMergeHaze(){const o=Ut.uSkyWarm.value,t=this.hazeScale;this.comp.setHaze(this.sunColor.r*t,this.sunColor.g*t*.8,this.sunColor.b*t*.5,o>0?this.hazeDensity*o:0)}setQuality(o){this.preset=o,this.build()}fit(o,t,n,s=1){let a=o*n,c=t*n;const l=this.preset.maxPixels,r=Math.min(1,Math.sqrt(l/(a*c)))*s;a=Math.max(2,Math.round(a*r)),c=Math.max(2,Math.round(c*r)),!(a===this.width&&c===this.height&&this.sceneRT)&&(this.width=a,this.height=c,this.renderer.setPixelRatio(1),this.renderer.setSize(a,c,!1),this.build())}build(){var d,v,m,u;const o=this.width,t=this.height,n=this.preset,s=Math.min(n.msaa,this.caps.maxSamples);this.caps.msaa=s,(d=this.sceneRT)==null||d.dispose();const a=new Sl(o,t);a.type=zl,this.sceneRT=new e2(o,t,{type:rc,format:Sr,count:2,samples:s,minFilter:Q1,magFilter:Q1,depthBuffer:!0,depthTexture:a,generateMipmaps:!1}),this.sceneRT.textures[0].name="hdr",this.sceneRT.textures[1].name="gbuf";const c=i=>[Math.max(2,Math.round(o*i)),Math.max(2,Math.round(t*i))];if((v=this.ao)==null||v.dispose(),this.ao=null,n.gtao!=="off"){const[i,f]=c(n.gtao==="half"?.5:1);this.ao=new j5(i,f)}(m=this.shafts)==null||m.dispose();const[l,r]=c(n.rayScale);if(this.shafts=new K5(l,r,n.steps,this.airs),(u=this.ssr)==null||u.dispose(),this.ssr=null,n.ssr!=="off"){const[i,f]=c(n.ssr==="half"?.5:1);this.ssr=new Q5(i,f,n.ssr==="full"?40:28)}this.bloom?this.bloom.resize(o,t):this.bloom=new B5(o,t),this.comp?this.comp.resize(o,t):this.comp=new $5(o,t),this.exposure.reset()}shaftRes(){return this.shafts&&this.shaftResV.set(this.shafts.rt.width,this.shafts.rt.height),this.shaftResV}setAirBoxes(o){this.airs=o,this.sceneRT&&this.build()}render(o,t,n){const s=this.renderer,a=this.settings();for(const u of this.preRender)u(s,o,t);this.camera=t,Ut.uExpTex.value=this.exposure.texture,s.setRenderTarget(this.sceneRT),s.setClearColor(0,1),s.clear(!0,!0,!0),s.render(o,t);const c=this.sceneRT.depthTexture,l=this.sceneRT.textures[0],r=this.sceneRT.textures[1];let d=null;this.ao&&a.ao&&(this.ao.render(s,t,c,r),d=this.ao.rt.texture);let v=null;this.shafts&&a.shafts&&this.sun&&this.shafts.render(s,t,c,this.sun,this.sunColor,this.shaftGain)&&(v=this.shafts.rt.texture);let m=null;this.ssr&&a.reflections&&(this.ssr.render(s,t,l,c,r),m=this.ssr.rt.texture),this.setMergeHaze(),this.comp.mergeInputs(s,l,r,d,v,m,c,t,this.shaftRes()),this.finishFrom(this.comp.merged.texture,n,a),s.setRenderTarget(null)}finishFrom(o,t,n){var l;const s=this.renderer;if(this.bloom.render(s,o,this.width,this.height),this.exposure.render(s,this.comp.merged.texture,this.width,this.height,t.dt,this.sceneRT.textures[1]),this.debug){const r=this.debugMat.uniforms;let d=o;r.uMode.value=0,this.debug==="ao"&&this.ao?(d=this.ao.rt.texture,r.uMode.value=0):this.debug==="shafts"&&this.shafts?(d=this.shafts.rt.texture,r.uMode.value=2,r.uScale.value=1):this.debug==="g"?(d=this.sceneRT.textures[1],r.uMode.value=2,r.uScale.value=1):this.debug==="depth"?(d=this.sceneRT.depthTexture,r.uMode.value=1):this.debug==="ssr"&&this.ssr?(d=this.ssr.rt.texture,r.uMode.value=2):this.debug==="bloom"?(d=this.bloom.output,r.uMode.value=2,r.uScale.value=1):this.debug==="hdr"&&(d=this.sceneRT.textures[0],r.uMode.value=2,r.uScale.value=.3),r.tSrc.value=d,gn(s,this.debugMat,null);return}if(this.sunUV.set(0,0,0),this.sun&&this.camera){const r=this.sunTmp.copy(this.sun.position).sub(this.sun.target.position).normalize(),d=r.clone().multiplyScalar(300).add(this.camera.position).project(this.camera);new n0(0,0,-1).applyQuaternion(this.camera.quaternion).dot(r)>0&&Math.abs(d.x)<.98&&Math.abs(d.y)<.98&&this.sunUV.set(d.x*.5+.5,d.y*.5+.5,1)}if(this.glareV.set(0,0,0),this.glareWorld&&this.glareAmt>0&&this.camera){const r=this.glareWorld.clone().project(this.camera),d=this.glareWorld.clone().sub(this.camera.position),v=new n0(0,0,-1).applyQuaternion(this.camera.quaternion);d.dot(v)>0&&Math.abs(r.x)<.95&&Math.abs(r.y)<.95&&this.glareV.set(r.x*.5+.5,r.y*.5+.5,this.glareAmt)}const a=(l=this.camera)==null?void 0:l.position,c=a&&n.time==="midday"&&n.tone==="filmic"&&this.fixedExposure===null?1-Qt.smoothstep(Math.hypot(a.x+151.8,a.z-58.4),3.1,7):0;this.comp.finish(s,o,this.bloom.output,this.exposure.texture,{court:c,glare:this.glareV,gbuf:this.sceneRT.textures[1],sunUV:this.sunUV,sunCol:this.sunColor,flare:this.flare,ev:n.exposure+this.viewEV,bodycam:n.bodycam,sharp:n.sharpness,grain:n.grain?.019:0,time:t.time,tone:n.tone==="neutral"?0:1,auto:this.fixedExposure===null})}get mergedTexture(){return this.comp.merged.texture}renderHDR(o,t){const n=this.renderer,s=this.settings();for(const m of this.preRender)m(n,o,t);n.setRenderTarget(this.sceneRT),n.setClearColor(0,1),n.clear(!0,!0,!0),n.render(o,t);const a=this.sceneRT.depthTexture,c=this.sceneRT.textures[0],l=this.sceneRT.textures[1];let r=null;this.ao&&s.ao&&(this.ao.render(n,t,a,l),r=this.ao.rt.texture);let d=null;this.shafts&&s.shafts&&this.sun&&this.shafts.render(n,t,a,this.sun,this.sunColor,this.shaftGain)&&(d=this.shafts.rt.texture);let v=null;return this.ssr&&s.reflections&&(this.ssr.render(n,t,c,a,l),v=this.ssr.rt.texture),this.setMergeHaze(),this.comp.mergeInputs(n,c,l,r,d,v,a,t,this.shaftRes()),this.comp.merged.texture}}const Sn=Math.PI/180;function o3(e,o,t){const s=e.getTime()/864e5+24405875e-1-2451545,a=(280.46+.9856474*s)%360,c=(357.528+.9856003*s)%360*Sn,l=(a+1.915*Math.sin(c)+.02*Math.sin(2*c))*Sn,r=(23.439-4e-7*s)*Sn,d=Math.asin(Math.sin(r)*Math.sin(l)),v=Math.atan2(Math.cos(r)*Math.sin(l),Math.cos(l)),u=((280.46061837+360.98564736629*s)%360+t)*Sn-v,i=o*Sn,f=Math.sin(i)*Math.sin(d)+Math.cos(i)*Math.cos(d)*Math.cos(u),h=Math.asin(f),x=Math.atan2(Math.sin(u),Math.cos(u)*Math.sin(i)-Math.tan(d)*Math.cos(i))+Math.PI;return{elevation:h/Sn,azimuth:(x/Sn%360+360)%360}}function n3(e){const o=e.elevation*Sn,t=e.azimuth*Sn;return[Math.sin(t)*Math.cos(o),Math.sin(o),-Math.cos(t)*Math.cos(o)]}function s3(e){const o=Math.max(e,1.5),t=1/(Math.sin(o*Sn)+.15*Math.pow(o+3.885,-1.253)),s=[.115,.17,.27].map(c=>Math.exp(-c*t)),a=Math.max(...s);return[s[0]/a,s[1]/a,s[2]/a]}const a3={golden:{when:"2026-10-10T17:10:00Z",label:"Golden hour",horizon:[1,.6,.3],mid:[.36,.66,1],zenith:[.05,.3,.92],glow:[1,.52,.2],ground:[.22,.15,.11],sunPower:8.5,el:7.5,az:241},afternoon:{when:"2026-09-20T15:30:00Z",label:"Late afternoon",horizon:[.98,.84,.66],mid:[.6,.74,.95],zenith:[.2,.42,.95],glow:[1,.72,.4],ground:[.3,.24,.18],sunPower:9.5},midday:{when:"2026-10-10T11:00:00Z",label:"Photo light (midday)",horizon:[.72,.84,.98],mid:[.5,.68,.98],zenith:[.2,.4,.88],glow:[1,.92,.78],ground:[.34,.3,.25],sunPower:11}},c1={el:NaN,az:NaN},os={el:NaN,az:NaN};function ni(e){const o=a3[e],t=o3(new Date(o.when),A5,I5);o.el!==void 0&&o.az!==void 0&&(t.elevation=o.el,t.azimuth=o.az),e==="golden"&&Number.isFinite(os.el)&&Number.isFinite(os.az)&&(t.elevation=os.el,t.azimuth=os.az),Number.isFinite(c1.el)&&(t.elevation=c1.el),Number.isFinite(c1.az)&&(t.azimuth=c1.az);const n=n3(t),s=new n0(n[0],n[1],n[2]).normalize(),a=s3(e==="golden"?Math.min(t.elevation,Ut.uSkyWarm.value>0?5.5:8.5):t.elevation),c=new Mt(a[0],a[1],a[2]);return Ut.uSunDir.value.copy(s),Ut.uSunColor.value.copy(c),Ut.uSunIntensity.value=o.sunPower*(.55+.45*Math.min(1,Math.sin(t.elevation*Math.PI/180)*3)),Ut.uSkyHorizon.value.setRGB(...o.horizon),Ut.uSkyMid.value.setRGB(...o.mid),Ut.uSkyZenith.value.setRGB(...o.zenith),Ut.uSkyGlow.value.setRGB(...o.glow),Ut.uSkyGround.value.setRGB(...o.ground),{preset:e,sun:t,dir:s,colour:c}}const c3=`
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
}`,r3=`
varying vec3 vDir;
void main(){ vDir = position; vec4 p = modelViewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * vec4(p.xyz, 1.0); gl_Position.z = gl_Position.w * 0.99999; }`,si=`
layout(location = 1) out highp vec4 gNormal;
varying vec3 vDir;
uniform vec3 uSunColor; uniform float uDisc; uniform float uSkyGain;
#ifdef MRT
uniform sampler2D uExpTex;
#endif
${c3}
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
}`;function ai(e,o){const t={};e?t.MRT="1":t.ENVCOOL="1",o&&(t.DISC="1",t.MOUNTAINS="1");const n=e?si:si.replace("layout(location = 1) out highp vec4 gNormal;","");return new kr({vertexShader:r3,fragmentShader:n,defines:t,uniforms:{uSunDir:Ut.uSunDir,uSunColor:Ut.uSunColor,uSkyHorizon:Ut.uSkyHorizon,uSkyMid:Ut.uSkyMid,uSkyGain:e?Ut.uSkyGain:{value:1},uExpTex:Ut.uExpTex,uSkyZenith:Ut.uSkyZenith,uSkyGlow:Ut.uSkyGlow,uSkyGround:Ut.uSkyGround,uSkyWarm:Ut.uSkyWarm,uDisc:{value:60}},side:Il,depthWrite:!1,depthTest:!1,toneMapped:!1})}class i3{constructor(o){rt(this,"dome");rt(this,"cubeRT");rt(this,"cubeCam");rt(this,"capScene",new zr);rt(this,"pmrem");rt(this,"envRT",null);this.renderer=o;const t=new Jo(1,3);this.dome=new Ht(t,ai(!0,!0)),this.dome.renderOrder=-1e3,this.dome.frustumCulled=!1;const n=new Ht(t,ai(!1,!1));n.frustumCulled=!1,this.capScene.add(n),this.cubeRT=new kl(128,{type:rc,generateMipmaps:!1}),this.cubeCam=new Pl(.1,10,this.cubeRT),this.pmrem=new Al(o)}refreshEnvironment(o){this.cubeCam.update(this.renderer,this.capScene);const t=this.pmrem.fromCubemap(this.cubeRT.texture);this.envRT&&this.envRT.dispose(),this.envRT=t,o.environment=t.texture}follow(o){this.dome.position.copy(o.position),this.dome.scale.setScalar(100)}}class It{constructor(){rt(this,"pos",[]);rt(this,"nor",[]);rt(this,"uv",[]);rt(this,"idx",[]);rt(this,"seeds",[]);rt(this,"seed",0);rt(this,"extra",{});rt(this,"extraSize",{})}get vertexCount(){return this.pos.length/3}addAttr(o,t){this.extra[o]||(this.extra[o]=new Array(this.vertexCount*t).fill(0),this.extraSize[o]=t)}vertex(o,t,n,s,a){const c=this.vertexCount;this.pos.push(o[0],o[1],o[2]),this.nor.push(t[0],t[1],t[2]),this.uv.push(n,s),this.seeds.push(this.seed);for(const l of Object.keys(this.extra)){const r=this.extraSize[l],d=a&&a[l]?a[l]:new Array(r).fill(0);for(let v=0;v<r;v++)this.extra[l].push(d[v])}return c}tri(o,t,n){this.idx.push(o,t,n)}quad(o,t,n,s,a=0,c=0,l){const r=b1(o,t,s),d=Math.hypot(t[0]-o[0],t[1]-o[1],t[2]-o[2]),v=Math.hypot(s[0]-o[0],s[1]-o[1],s[2]-o[2]),m=this.vertex(o,r,a,c,l),u=this.vertex(t,r,a+d,c,l),i=this.vertex(n,r,a+d,c+v,l),f=this.vertex(s,r,a,c+v,l);this.tri(m,u,i),this.tri(m,i,f)}quadUV(o,t,n,s,a,c,l,r){const d=b1(o,t,s),v=this.vertex(o,d,a[0],a[1]),m=this.vertex(t,d,c[0],c[1]),u=this.vertex(n,d,l[0],l[1]),i=this.vertex(s,d,r[0],r[1]);this.tri(v,m,u),this.tri(v,u,i)}box(o,t,n,s,a,c){this.quad([o,t,c],[s,t,c],[s,a,c],[o,a,c],o,t),this.quad([s,t,n],[o,t,n],[o,a,n],[s,a,n],-s,t),this.quad([s,t,c],[s,t,n],[s,a,n],[s,a,c],c,t),this.quad([o,t,n],[o,t,c],[o,a,c],[o,a,n],-n,t),this.quad([o,a,c],[s,a,c],[s,a,n],[o,a,n],o,-c),this.quad([o,t,n],[s,t,n],[s,t,c],[o,t,c],o,n)}obox(o,t,n,s,a,c,l,r){const d=-s,v=n,m=a/2,u=c/2,i=(g,z)=>[o+n*g+d*z,t+s*g+v*z],f=i(-m,-u),h=i(m,-u),x=i(m,u),b=i(-m,u),w=(g,z)=>this.quad([g[0],l,g[1]],[z[0],l,z[1]],[z[0],r,z[1]],[g[0],r,g[1]],0,l);w(h,f),w(x,h),w(b,x),w(f,b),this.quad([f[0],r,f[1]],[b[0],r,b[1]],[x[0],r,x[1]],[h[0],r,h[1]],0,0)}horizontal(o,t,n=!0,s,a=[]){const c=[...o];for(const u of a)c.push(...u);const l=o.map(u=>new Ge(u[0],u[1])),r=a.map(u=>u.map(i=>new Ge(i[0],i[1]))),d=ds.triangulateShape(l,r),v=n?[0,1,0]:[0,-1,0],m=this.vertexCount;for(const u of c){const i=s?s(u[0],u[1]):[u[0],u[1]];this.vertex([u[0],t,u[1]],v,i[0],i[1])}for(const u of d){const i=c[u[0]],f=c[u[1]],h=c[u[2]];(f[0]-i[0])*(h[1]-i[1])-(f[1]-i[1])*(h[0]-i[0])<0===n?this.tri(m+u[0],m+u[1],m+u[2]):this.tri(m+u[0],m+u[2],m+u[1])}}merge(o){const t=this.vertexCount;this.pos.push(...o.pos),this.nor.push(...o.nor),this.uv.push(...o.uv),this.seeds.push(...o.seeds);for(const n of o.idx)this.idx.push(n+t)}build(){const o=new Fo;o.setAttribute("position",new Se(this.pos,3)),o.setAttribute("normal",new Se(this.nor,3)),o.setAttribute("uv",new Se(this.uv,2)),o.setAttribute("aSeed",new Se(this.seeds,1));for(const t of Object.keys(this.extra))o.setAttribute(t,new Se(this.extra[t],this.extraSize[t]));return o.setIndex(this.vertexCount>65535?new o2(this.idx,1):new n2(this.idx,1)),o.computeBoundingSphere(),o.computeBoundingBox(),o}}function b1(e,o,t){const n=o[0]-e[0],s=o[1]-e[1],a=o[2]-e[2],c=t[0]-e[0],l=t[1]-e[1],r=t[2]-e[2];let d=s*r-a*l,v=a*c-n*r,m=n*l-s*c;const u=Math.hypot(d,v,m)||1;return d/=u,v/=u,m/=u,[d,v,m]}const l3=`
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
`,h3=`
varying vec3 vPWorld;
varying vec3 vPNormal;
varying vec2 vPUv;
varying float vPSway;
varying float vPSeed;
attribute float aSeed;
uniform float uTime;
uniform float uWind;
`,f3=`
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
  // IMG_2974 and IMG_3170 show the open approach between fork and gate.
  // At low sun the lane and lawn estimates overlap here. Scale both
  // by the light reaching level ground, allowing for diffuse sky.
  // The sky fraction is estimated. Restore lane lighting past the gate.
  float lowSun = 1.-smoothstep(.14,.48,uSunDir.y);
  float groundReturn = mix(1.,.22+.78*max(0.,uSunDir.y),lowSun);
  // Outside the gate, use distance from the paving for the return
  // across the grass and up the plaster. The narrow lane's straight
  // edges would otherwise project a bright column onto the houses.
  float pastGate = smoothstep(10.84,13.,station);
  float openGate = lowSun*smoothstep(2.25,5.,station)*(1.-pastGate);
  float gateRadius2 = lateral*lateral + vPWorld.y*vPWorld.y;
  float gateSpread = (1.-smoothstep(25.,49.,gateRadius2))/(1.+.22*gateRadius2);
  float lane = smoothstep(6.,10.,station)*(1.-smoothstep(35.,38.,station))
    *mix(1.-smoothstep(2.1,2.85,lateral),gateSpread,openGate)
    *(1.-smoothstep(3.5+1.5*facade,5.+1.3*facade,vPWorld.y));
  lane *= mix(groundReturn,1.,pastGate);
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
    vec2 footPos = vec2(${uo.foot.join(",")});
    vec2 climb = normalize(vec2(${uo.toward.join(",")}) - footPos);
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
      vec2 foot = vec2(${uo.foot.join(",")});
      vec2 up = normalize(vec2(${uo.toward.join(",")}) - foot);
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
      vec2 origin = vec2(${Cs.axis.origin.join(",")});
      vec2 alongBed = normalize(vec2(${Cs.axis.along.join(",")}));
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
  // Spread low-sun bounce across the fork instead of starting mid-path.
  // Stone, flush covers and turf share the ramp. Keep the deck clear.
  float fork = lowSun*smoothstep(-168.25,-166.95,vPWorld.x);
  float lawn = smoothstep(mix(2.8,.81,fork),mix(7.,6.4,fork),station)
    *(1.-smoothstep(9.8,11.2,station))
    *mix(1.-smoothstep(1.8,3.7,lateral),gateSpread,openGate)
    *(1.-smoothstep(2.3,4.4,vPWorld.y));
  iblIrradiance += laneSky*lawn*groundReturn*(8.+17.*max(0.,dot(nWorld,uSunDir)));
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
`;function Pt(e){const o={color:16777215,roughness:1,metalness:0,...e.params??{}},t=e.physical?new Tl({...o,clearcoat:1}):new El(o);return t.shadowSide=No,t.onBeforeCompile=n=>{if(n.uniforms.uTime=Ut.uTime,n.uniforms.uWind=Ut.uWind,n.uniforms.uSunDir=Ut.uSunDir,n.uniforms.uSunColor=Ut.uSunColor,n.uniforms.uBounce=Ut.uBounce,n.uniforms.uProbeOn=Ut.uProbeOn,n.uniforms.uProbeA=Ut.uProbeA,n.uniforms.uProbeB=Ut.uProbeB,n.uniforms.uProbeC=Ut.uProbeC,n.uniforms.uProbeD=Ut.uProbeD,n.uniforms.uProbeOrigin=Ut.uProbeOrigin,n.uniforms.uProbeSize=Ut.uProbeSize,n.uniforms.uPcss=Ut.uPcss,n.uniforms.uFlash=Ut.uFlash,n.uniforms.uCoverA=Ut.uCoverA,n.uniforms.uCoverB=Ut.uCoverB,n.uniforms.uGroundBounce=Ut.uGroundBounce,n.uniforms.uSkyWarm=Ut.uSkyWarm,e.uniforms)for(const d of Object.keys(e.uniforms))n.uniforms[d]=e.uniforms[d];n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
${h3}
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
${l3}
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
      #endif`);const c=e.key==="stucco"||e.key==="stuccoWarm"?"ELENA_LIME":e.key==="painted"?"ELENA_JAMB":e.key==="terracotta"?"ELENA_LANDING":e.key==="timberDark"?"ELENA_RAIL":e.key==="leaves"||e.key==="foliagecore"?"ELENA_UNDERPLANT":e.key==="ground"||e.key==="elena-corner-drain"?"ELENA_CROSSING":"",r=(e.key==="painted"||e.key==="ground"||e.key==="elena-aggregate"?`#define ELENA_RISE
`:"")+f3;s=s.replace("#include <lights_fragment_maps>",c?`#define ${c}
`+r:r),s=s.replace("#include <opaque_fragment>",`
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
       gNormal = vec4(octEnc(normal), material.roughness${e.translucency||e.key==="foliagecore"?" + 2.0":""}, ${e.transparent?"0.0":"g_sunVis"});`),n.fragmentShader=s},t.customProgramCacheKey=()=>e.key,t}function vt(e){let o=e>>>0;return()=>{o=o+1831565813>>>0;let t=o;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}function vs(e){let o=2166136261;for(let t=0;t<e.length;t++)o^=e.charCodeAt(t),o=Math.imul(o,16777619);return o>>>0}function I(e,o,t){return o+(t-o)*e()}function jt(e,o,t){const[n,s]=se(e,o);return new n0(n,t,s)}const pe=e=>[e.x,e.y,e.z];function D0(e,o,t,n,s=n,a=6){const c=t.clone().sub(o).normalize(),l=c.clone().cross(Math.abs(c.y)>.9?new n0(1,0,0):new n0(0,1,0)).normalize(),r=c.clone().cross(l),d=v=>l.clone().multiplyScalar(Math.cos(v*2*Math.PI/a)).addScaledVector(r,Math.sin(v*2*Math.PI/a));for(let v=0;v<a;v++){const m=d(v),u=d(v+1);if(a>=6&&n>=.01)for(const[i,f,h]of[[o,n,-1],[t,s,1]]){const x=pe(c.clone().multiplyScalar(h)),b=e.vertex(pe(i),x,0,0),w=g=>e.vertex(pe(i.clone().addScaledVector(g,f)),x,g.dot(l)*f,g.dot(r)*f);e.tri(b,w(h>0?m:u),w(h>0?u:m))}e.quad(pe(o.clone().addScaledVector(m,n)),pe(o.clone().addScaledVector(u,n)),pe(t.clone().addScaledVector(u,s)),pe(t.clone().addScaledVector(m,s)))}}const Bn=(e,o,t)=>new n0(o*Math.cos(e),t,o*Math.sin(e));function dc(e,o,t,n){function s(r,d,v){t(r,d,.005,.0015,3);const m=e()*.5;for(let u=0;u<11;u++){const i=u*2.4+d.x*.9,f=u%2===0||o>=.75,h=.06+e()*.085,x=.023+e()*.025,b=.035+e()*.086,w=.045+e()*.075,g=m+.18*e();f&&n(r.clone().lerp(d,u/10),i,h,x,b,w,g)}if(v&&e()<.34)for(let u=0;u<6;u++)n(d,u*1.047,.044,.03,.055+e()*.029,.025,v)}function a(r,d,v,m,u=0){for(let i=0;i<8;i++){const f=i*2.4+d,h=r.clone().add(Bn(f,m*.58,v*(.34+e()*.31)));t(r,h,.017,.006,5);for(let x=0;x<5;x++){const b=f+x*.91-1.82,w=h.clone().add(Bn(b,m*(.34+e()*.45),v*(.08+e()*.35)));s(h,w,u)}}}function c(r,d,v,m){t(r,d,.026,.017),t(d,v,.018,.009);for(let u=0;u<8;u++){const i=v.clone().lerp(d,e()**2),f=i.clone().add(Bn(2.4*u,.19+e()*.24,e()*.45-.12));t(i,f,.009,.004,4);for(let h=0;h<4;h++)s(f,f.clone().add(Bn(h*1.57,.12+e()*.15,e()*.43-.22)),m)}}function l(r,d,v){t(r,d,.133,.085,9);for(const m of v)t(d,m,.078,.051,9);for(let m=0;m<13;m++){const u=v[m%v.length],i=u.clone().add(Bn(m*2.4,.23+e()*.23,.04+e()*.2)),f=i.clone().add(Bn(m*2.4+.38,.39+e()*.64,.11+e()*.84));t(u,i,.042,.03),t(i,f,.03,.013);for(let h=0;h<12;h++){const x=f.clone().add(Bn(h*2.4,.52,e()*.83-.31));t(f,x,.014,.004,4);for(let b=0;b<6;b++)s(x,x.clone().add(Bn(b,.28,e()*.55-.26)),0)}}}return{climber:c,shrub:a,tree:l}}const ci=new n0(0,1,0),ma=(e,o,t)=>new n0(o*Math.cos(e),t,o*Math.sin(e));function d3(e,o){const t=new co;t.name="W1-planting";let n=vt(3090);const s=new It,a=new It,c=new It;function l(x,b,w,g,z,M,S,p=2){const y=ma(b+Math.PI/2,1,0),k=ma(b,w,z);s.seed=S;const P=y.clone().multiplyScalar(8e-4);let D=[x.clone().sub(P),x,x.clone().add(P)];for(let q=1;q<=p;q++){const A=q/p,T=x.clone().addScaledVector(k,A).addScaledVector(ci,-M*A*A),E=g*(.035+.965*Math.sin(A*Math.PI)**.64),R=T.clone().addScaledVector(ci,-.24*E),W=[R.clone().addScaledVector(y,-E),T,R.clone().addScaledVector(y,E)];for(let G=0;G<2;G++)s.quadUV(pe(D[G]),pe(W[G]),pe(W[G+1]),pe(D[G+1]),[G/2,(q-1)/p],[G/2,A],[(G+1)/2,A],[(G+1)/2,(q-1)/p]);D=W}}const{climber:r,shrub:d,tree:v}=dc(()=>n(),o,(x,b,w,g,z)=>{if(D0(a,x,b,Math.max(w,.007),Math.max(g,.0035),z),z===5&&x.y<.69)for(let M=1;M<=6;M++)l(x.clone().lerp(b,M/7),M*2.4+b.z,.118,.052,.095,.064,.29)},(x,b,w,g,z,M,S)=>{const p=S>.7?.93:x.y>1.55?1.57:1.17;l(x,b,w*p,g*p,z,M*p,S)});for(let x=11.82;x<25.6;x+=.245+n()*.1)d(jt(x,-1.31,.678),x,.59+.19*n(),.22);n=vt(4094428816);for(const[x,b,w]of[[11.96,1.72,.91],[13.3,1.44,.91],[15.5,1.49,.91],[17.7,1.82,.91],[20.7,1.64,.91],[22.43,1.67,.91],[25,1.6,.78]]){const g=jt(x,-1.76,.67);for(let z=-2;z<=2;z++){const M=g.clone().lerp(jt(x+z*.38,-1.68,.69+b),.62),S=jt(x+z*.43,-1.73+n()*.14,.67+b+n()*.37);r(g,M,S,w)}}n=vt(3092);for(let x=-3;x<=3;x++)r(jt(28.25,-1.76,.68),jt(28.25+x*.18,-1.8,1.46),jt(28.25+x*.41,-1.69,1.87+.17*n()),.91);n=vt(3685289768);for(const x of[19.13,23.93,24.33]){const b=jt(x,-1.4,1.43+n()*.35);D0(a,jt(x+.09,-1.39,.67),b,.038,.023);for(let w=0;w<23;w++)l(b,w*2.4,.3+n()*.25,.078,.26+n()*.48,.14+w*.04,.735,8)}n=vt(687629809);const m=jt(7.5,-2.03,2.36);D0(c,jt(7.26,-1.85,1.37),m,.165,.121,9);for(let x=0;x<17;x++){const b=x*2.4,w=m.clone().add(ma(b,.48,.71-x*.056));D0(a,m,w,.026,.015);for(let g=-8;g<=8;g++)l(w,b+g*.123,.69-.003*g*g,.047,.75-x*.044,.25+n()*.31,.33+n()*.29,4)}n=vt(2770714907);for(let x=6.57;x<8.82;x+=.31)d(jt(x,-1.3,1.38),x,.19,.24,.81);n=vt(724199201);const u=jt(11.84,-1.65,1.31);D0(c,jt(11.82,-1.54,.684),u,.14,.109,9);for(let x=0;x<19;x++){const b=x*2.4,w=.63+.15*n(),g=.95-.032*x;let z=u;for(let M=1;M<=20;M++){const S=M/20,p=u.clone().add(ma(b,w*S,g*S-.38*S*S));if(D0(a,z,p,.009,.007,3),M>=3)for(const y of[-1,1])l(p,b+y*1.12,.176*Math.sin(S*2.99),.011,.088,.045,.24);z=p}}n=vt(1164211280);for(const x of[11.68,12.18,12.7,13.27,13.82,15.8,16.48,22.81,24.26])d(jt(x,-1.53,.68),x,(x<14?1.51:.91)+.39*n(),.35,x<13?.81:.91);n=vt(3090);for(const x of[12.03,12.57,13.07,13.62,14.07])d(jt(x,-1.43,.68),x,1.39+n()*.38,.29);n=vt(1925033327);const i=jt(13.43,2.26,2.57);v(jt(13.75,2.33,0),i,[jt(13.04,2.37,3.15),jt(13.79,2.13,2.96),jt(13.39,1.76,3.34)]);const f=Pt({key:"W1-garden",translucency:!0,surface:`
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
}`});f.side=No;const h=new Ht(s.build(),f);h.name="W1-garden",h.castShadow=h.receiveShadow=!0,t.add(h);for(const[x,b,w]of[["W1-bark",a,e.bark],["W1-palmBark",c,e.palmBark]]){const g=new Ht(b.build(),w);g.name=x,g.castShadow=g.receiveShadow=!0,t.add(g)}return t.userData.dispose=()=>{t.removeFromParent();for(const x of t.children)x instanceof Ht&&x.geometry.dispose();f.dispose()},t}const $a=Vt(se(0,0),[22.77,45.73]),Is=(e,o=0)=>s0($a,e,-o);function Xn(e,o){const[t,n]=wt($a,e,o);return[t,-n]}const Zn=e=>.85-.04*Ne((e-2)/42,0,1),Nn=[1.35,2.8],y1=Nn[0]-.38,Oa=e=>{const o=Ne((1.56-e)/.56,0,1);return Nn[0]-(Nn[0]-y1)*o*o},m2=(e,o)=>be(e)-.39*Ne((o-1)/4.3,0,1);function u3(e,o){const[t,n]=Xn(e,o);if(!(t<-2||t>53||n<-2.4||n>10.5)){if(t>44){const[s,a]=fc(e,o);if(s>=Oa(a)&&s<=Nn[1]&&a>=1&&a<=5.3)return m2(s,a);if(s<=0&&Math.abs(a)<=1)return Zn(t)}if(n<=1.85||Bo(e,o)[0]<=2&&t<2)return Zn(t)}}function p3(e,o){const[t,n]=Xn(e,o);if(t<-1.45||t>53||n<-1.83||n>10.5)return!1;if(t<47.75&&n<1.72)return!0;if(t<2){const[c,l]=Bo(e,o);return c<2.35&&Math.abs(l)<.77}if(t<44)return!1;const[s,a]=fc(e,o);return s<=.05&&Math.abs(a)<.76||s>Oa(a)+.2&&s<Nn[1]-.2&&a>.65&&a<5.05}const g1=[{id:"6165501UF1366N_part1",floors:1,ring:[[-195.13,16.11],[-195.63,15.28],[-192.01,13.19],[-191.57,14.07],[-191.19,14.76],[-193.54,16.05],[-194.78,16.74]],holes:[],passage:null},{id:"6165501UF1366N_part2",floors:2,ring:[[-201.87,39.91],[-201.94,39.79],[-206.47,32.16],[-206.35,32.09],[-206.48,31.87],[-206.18,31.7],[-202.36,29.43],[-198.69,27.24],[-194.93,25],[-194.84,25.17],[-194.47,24.95],[-189.97,32.55],[-189.88,32.67]],holes:[],passage:null},{id:"6165501UF1366N_part3",floors:2,ring:[[-220.13,19.54],[-221.62,16.99],[-220.98,16.62],[-219.88,15.97],[-213.63,11.98],[-211.9,14.84],[-218.11,18.93],[-219.35,19.67],[-219.86,19.98]],holes:[],passage:"North row alley, Dalí end"},{id:"6165501UF1366N_part4",floors:2,ring:[[-220.98,16.62],[-223.53,12.31],[-223.37,12.22],[-223.47,12.05],[-223.26,11.96],[-225.54,8.06],[-221.69,5.8],[-218.08,3.67],[-217.93,3.58],[-217.48,4.41],[-213.98,2.35],[-214.48,1.5],[-214.26,1.38],[-210.45,-.87],[-206.56,-3.16],[-206.11,-2.38],[-202.74,-4.45],[-203.28,-5.34],[-199.45,-7.56],[-199.3,-7.33],[-195.33,-9.57],[-193.34,-6.02],[-193.14,-6.1],[-192.91,-6.24],[-191.26,-3.47],[-190.8,-2.71],[-190.38,-2.01],[-197.58,2.35],[-198.38,2.83],[-199.01,1.77],[-202.24,3.74],[-201.59,4.8],[-207.84,8.58],[-209.46,9.57],[-210.14,8.41],[-213.32,10.38],[-212.69,11.41],[-213.63,11.98],[-219.88,15.97]],holes:[],passage:null},{id:"6165501UF1366N_part5",floors:2,ring:[[-198.73,18.24],[-198.83,18.08],[-202.75,20.43],[-203.01,20.59],[-203.4,19.85],[-206.82,21.88],[-206.32,22.6],[-206.35,22.62],[-207.53,23.31],[-210.14,24.86],[-210.42,25.02],[-210.5,24.91],[-214.22,27.11],[-216.39,23.65],[-216.89,23.94],[-219.35,19.67],[-218.11,18.93],[-211.9,14.84],[-211.18,14.4],[-210.61,15.35],[-207.73,13.65],[-207.25,13.36],[-207.75,12.49],[-207.95,12.16],[-207.76,12.04],[-200.08,7.46],[-199.45,8.53],[-196.22,6.63],[-196.61,5.95],[-188.52,1.11],[-186,5.34],[-186.48,5.63],[-185.74,6.88],[-184.28,9.32],[-187.71,11.38],[-187.62,11.53],[-187.5,11.75],[-189.03,12.63],[-191.57,14.07],[-192.01,13.19],[-195.63,15.28],[-195.13,16.11]],holes:[],passage:null},{id:"6165501UF1366N_part6",floors:2,ring:[[-188.52,1.11],[-195.76,5.43],[-195.96,5.09],[-197.58,2.35],[-190.38,-2.01]],holes:[],passage:"North row alley"},{id:"6264401UF1366S_part2",floors:1,ring:[[-119.99,118.82],[-121.03,119.51],[-122.55,116.73],[-121.64,116.21]],holes:[],passage:null},{id:"6264401UF1366S_part3",floors:2,ring:[[-159.87,139.03],[-162.45,134.66],[-162.14,134.5],[-164.29,130.77],[-160.61,128.69],[-160.76,128.43],[-160.69,128.39],[-157.02,126.14],[-156.85,126.02],[-156.5,126.7],[-152.83,124.5],[-153.13,123.98],[-152.95,123.86],[-149.32,121.69],[-152.18,117.07],[-144.51,112.45],[-146.42,109.2],[-139,104.67],[-136.57,108.71],[-144.11,113.15],[-141.75,117.2],[-137.75,114.73],[-137.46,115.33],[-134.19,113.33],[-134.55,112.67],[-130.71,110.57],[-130.81,110.36],[-126.84,108.03],[-124.52,112.05],[-124.17,111.86],[-121.64,116.21],[-122.55,116.73],[-121.03,119.51],[-119.99,118.82],[-117.45,123.3],[-117.78,123.49],[-115.38,127.35],[-119.22,129.77],[-119.31,129.58],[-123.01,131.81],[-123.14,131.89],[-123.56,131.19],[-126.93,133.2],[-126.49,133.91],[-126.74,134.07],[-130.58,136.36],[-134.29,138.57],[-138.26,140.95],[-141.84,143.09],[-141.93,143.14],[-142.37,142.42],[-145.8,144.47],[-145.3,145.32],[-145.75,145.59],[-149.14,147.62],[-149.39,147.77],[-149.48,147.36],[-153.18,149.62],[-155.33,145.99],[-155.61,146.19],[-158.24,141.78],[-157.23,141.25],[-158.94,138.52]],holes:[[[-131.45,125.65],[-130.92,126.63],[-127.27,124.44],[-127.79,123.57],[-127.01,123.25],[-128.68,120.3],[-129.45,120.73],[-129.93,119.79],[-133.55,121.96],[-132.97,123.01],[-136.95,125.37],[-138.54,122.53],[-146.27,127.16],[-144.53,129.88],[-148.45,132.25],[-149.03,131.18],[-152.57,133.27],[-152.05,134.3],[-152.81,134.67],[-151.15,137.6],[-150.26,137.12],[-149.8,137.96],[-146.32,135.87],[-146.88,134.87]]],passage:null},{id:"6264501UF1366S_part1",floors:2,ring:[[-112.4,125.86],[-124.08,106.29],[-116.64,101.87],[-117.32,100.67],[-115.53,99.62],[-113.21,98.27],[-112.53,99.32],[-105.42,95.06],[-106.08,93.9],[-101.92,91.38],[-101.24,92.53],[-97.85,90.4],[-93.95,87.95],[-88.71,96.87],[-87.45,99.02],[-87.15,99.53],[-82.3,107.7],[-86.19,110.11],[-89.54,112.18],[-88.93,113.23],[-89.16,113.37],[-92.89,115.58],[-93.07,115.69],[-93.61,114.64],[-97.21,116.77],[-100.93,118.97],[-100.3,120.07],[-100.43,120.14],[-104.22,122.38],[-104.43,122.5],[-104.94,121.4],[-108.65,123.62]],holes:[[[-96.71,101.13],[-99.62,102.92],[-99.35,103.36],[-108.04,108.61],[-108.28,108.12],[-111.38,109.98],[-109.74,112.78],[-106.69,110.99],[-107,110.46],[-98.22,105.16],[-97.87,105.71],[-95,103.95]]],passage:null},{id:"6264501UF1366S_part2",floors:2,ring:[[-107.55,91.45],[-108.69,92.14],[-109.47,90.86],[-109.83,91.09],[-111.1,89.06],[-110.6,88.75],[-111.28,87.65],[-111.69,87.91],[-112.91,86],[-112.56,85.77],[-113.25,84.44],[-103.14,78.37],[-102.43,79.57],[-102.03,79.33],[-100.84,81.38],[-101.3,81.65],[-100.99,82.18],[-100.62,82.84],[-100.12,82.56],[-98.98,84.59],[-99.3,84.77],[-98.59,86.02],[-99.88,86.81]],holes:[],passage:null},{id:"6265201UF1366N_part1",floors:1,ring:[[-172.64,36.25],[-173.11,35.51],[-169.89,33.43],[-169.4,34.22],[-169,34.82],[-168.79,35.13],[-172.04,37.22]],holes:[],passage:null},{id:"6265201UF1366N_part2",floors:2,ring:[[-192.99,63.15],[-194.53,60.39],[-193.6,59.81],[-187.27,56.03],[-185.6,58.87],[-191.9,62.63]],holes:[],passage:"Calle Elena, Dalí end"},{id:"6265201UF1366N_part3",floors:2,ring:[[-194.53,60.39],[-197.18,56.09],[-196.83,55.92],[-199.13,52.23],[-195.25,49.93],[-195.38,49.75],[-191.69,47.49],[-191.55,47.41],[-191.15,48.15],[-187.81,46.15],[-188.23,45.4],[-187.94,45.24],[-184.13,43.08],[-187.07,38.36],[-183.22,36.04],[-179.41,33.73],[-177.6,36.7],[-176.51,38.49],[-176.45,38.58],[-172.64,36.25],[-172.04,37.22],[-168.79,35.13],[-169,34.82],[-169.4,34.22],[-169.17,34.08],[-165.46,31.77],[-161.63,29.31],[-159.26,33.27],[-156.58,37.52],[-156.53,37.61],[-157.33,38.12],[-163.54,41.78],[-164.47,42.33],[-165.14,41.21],[-168.39,43.17],[-167.68,44.37],[-171.68,46.73],[-173.32,43.94],[-180.93,48.45],[-179.25,51.31],[-183.18,53.63],[-183.81,52.55],[-187.15,54.55],[-186.53,55.6],[-187.27,56.03],[-193.6,59.81]],holes:[],passage:null},{id:"6265201UF1366N_part4",floors:2,ring:[[-187.93,71.05],[-190.1,67.33],[-190.39,67.52],[-192.99,63.15],[-191.9,62.63],[-185.6,58.87],[-184.94,58.22],[-184.36,59.2],[-181.02,57.26],[-181.61,56.23],[-166.13,47.06],[-165.6,47.98],[-162.3,46.08],[-162.9,45.02],[-161.97,44.48],[-155.58,40.95],[-154.75,40.43],[-152.13,44.6],[-152.47,44.73],[-150.01,48.72],[-153.82,50.96],[-154.09,51.12],[-154.24,50.96],[-157.84,53.13],[-158.36,52.25],[-161.82,54.33],[-161.15,55.18],[-161.31,55.28],[-165.14,57.54],[-165.23,57.59],[-165.4,57.33],[-169.02,59.62],[-172.79,62],[-176.63,64.42],[-176.7,64.46],[-177.18,63.79],[-180.64,65.86],[-180.04,66.68],[-180.26,66.81],[-184.01,69.08],[-184.31,68.73]],holes:[],passage:null},{id:"6265201UF1366N_part5",floors:2,ring:[[-154.75,40.43],[-155.58,40.95],[-161.97,44.48],[-163.54,41.78],[-157.33,38.12],[-156.53,37.61],[-155.79,37.17],[-154.06,40]],holes:[],passage:"Calle Elena covered walkway"},{id:"6265201UF1366N_part6",floors:1,ring:[[-198.92,43.75],[-200.45,41.13],[-192.72,36.51],[-190.4,40.51],[-194.37,42.94],[-198.06,45.2]],holes:[],passage:null},{id:"6265401UF1366N_part1",floors:2,ring:[[-149.83,1.57],[-145.45,8.78],[-148.26,10.52],[-152.6,3.41],[-152.42,3.3]],holes:[],passage:"Walk-through from Isabel de Oyarzábal"},{id:"6265401UF1366N_part2",floors:2,ring:[[-129.62,41.86],[-130.19,40.92],[-134.08,34.22],[-131.27,32.56],[-127.46,39.35],[-126.97,40.16],[-126.58,40.93],[-129.28,42.44]],holes:[],passage:"Walk-through from Cervantes"},{id:"6265401UF1366N_part3",floors:2,ring:[[-155.95,26.52],[-151.46,23.88],[-151.61,23.59],[-153.87,19.79],[-154.74,20.31],[-156.79,16.88],[-156.05,16.44],[-160.67,8.75],[-160.33,8.53],[-156.64,6.31],[-156.86,5.97],[-152.6,3.41],[-148.26,10.52],[-147.74,11.38],[-148.62,11.92],[-148.87,12.01],[-146.88,15.38],[-146.85,15.43],[-145.6,14.67],[-143.29,18.53],[-145.97,20.14],[-141.37,27.89],[-138.75,26.26],[-136.42,30.22],[-137.44,30.77],[-135.57,34.24],[-134.47,33.56],[-134.08,34.22],[-130.19,40.92],[-129.62,41.86],[-134.03,44.46],[-134.28,44.04],[-137.87,46.22],[-140.03,42.67],[-140.39,42.89],[-142.91,38.77],[-141.97,38.22],[-143.96,34.8],[-144.59,35.22],[-147.05,31.37],[-151.55,34.27]],holes:[],passage:null},{id:"6265401UF1366N_part4",floors:2,ring:[[-126.97,40.16],[-127.46,39.35],[-131.27,32.56],[-131.68,31.87],[-130.78,31.34],[-132.73,28],[-133.78,28.62],[-143.05,13.03],[-141.98,12.41],[-143.91,9.16],[-144.87,9.74],[-145.45,8.78],[-149.83,1.57],[-148.06,.58],[-145.41,-.9],[-145.25,-.59],[-141.35,-2.94],[-139.3,.39],[-139.11,.69],[-138.97,.93],[-139.14,1.03],[-137,4.56],[-136.78,4.91],[-137.43,5.32],[-135.52,8.38],[-134.92,8.01],[-134.59,8.58],[-132.52,12.12],[-132.49,12.16],[-132.68,12.27],[-130.4,16.05],[-128.19,19.72],[-128.06,19.92],[-127.88,19.82],[-125.73,23.56],[-125.6,23.78],[-126.22,24.18],[-124.17,27.53],[-123.4,27.04],[-123.34,27.14],[-121.19,30.83],[-121.03,31.1],[-121.24,31.21],[-119.1,34.92],[-122.76,37.05],[-122.57,37.42],[-122.51,37.58]],holes:[],passage:null},{id:"6265501UF1366N_part2",floors:2,ring:[[-132.97,-5.39],[-136.36,-11.13],[-132.7,-13.42],[-134.36,-16.34],[-131.54,-17.88],[-133.19,-20.59],[-140.3,-32.27],[-142.01,-35.19],[-144.84,-33.38],[-146.63,-36.27],[-148.32,-39.21],[-144.18,-41.67],[-142.29,-42.74],[-138.9,-37.11],[-137.37,-38.05],[-133.86,-32.24],[-133.92,-32.2],[-132.35,-29.27],[-132.73,-29.06],[-131.04,-26.14],[-130.5,-26.45],[-127.05,-20.56],[-128.34,-19.74],[-129.68,-18.96],[-126.38,-13.15],[-126.98,-12.78],[-125.37,-9.89]],holes:[],passage:null},{id:"6265601UF1366N_part1",floors:2,ring:[[-145.09,70],[-147.61,65.7],[-147.27,65.52],[-149.7,61.55],[-145.77,59.2],[-145.67,59.35],[-142.18,57.24],[-141.95,57.1],[-141.76,57.55],[-138.13,55.46],[-138.48,54.88],[-138.42,54.85],[-134.68,52.65],[-134.61,52.81],[-130.74,50.47],[-126.97,48.19],[-127.04,48.07],[-123.18,45.76],[-123.07,45.7],[-122.65,46.47],[-122.54,46.4],[-119.28,44.44],[-119.83,43.5],[-119.62,43.38],[-115.88,41.28],[-115.74,41.2],[-115.62,41.36],[-114.83,40.86],[-115.15,40.37],[-113.29,39.26],[-113.1,39.76],[-111.98,39.14],[-109.84,42.91],[-109.49,42.67],[-106.94,47.03],[-107.8,47.54],[-106.22,50.3],[-105.31,49.72],[-102.73,54.14],[-103.01,54.29],[-100.85,57.98],[-101.83,58.54],[-101.51,59.12],[-103.46,60.19],[-103.79,59.65],[-104.53,60.1],[-104.34,60.4],[-104.47,60.47],[-108.29,62.7],[-108.35,62.74],[-108.74,61.91],[-112.26,63.95],[-111.74,64.76],[-112,64.92],[-115.74,67.12],[-113.21,71.25],[-112.95,71.66],[-113.42,71.94],[-113.18,72.36],[-115.25,73.56],[-115.48,73.18],[-118.11,74.79],[-117.91,75.14],[-119.97,76.32],[-120.14,76.02],[-120.6,76.29],[-123.35,71.79],[-127.16,74.08],[-130.65,76.13],[-134.32,78.26],[-134.17,78.5],[-138.19,80.85],[-140.57,76.91],[-140.88,77.08],[-143.41,72.68],[-142.5,72.17],[-144.11,69.4]],holes:[[[-122.73,63.91],[-121.33,63.04],[-121.51,62.74],[-119.68,61.56],[-119.44,61.94],[-118.99,61.66],[-120.65,58.91],[-116.79,56.54],[-116.23,57.47],[-112.75,55.36],[-113.28,54.48],[-112.55,54.04],[-114.16,51.32],[-114.9,51.77],[-115.5,50.77],[-118.86,52.83],[-118.22,53.87],[-133.69,63.23],[-134.43,62.02],[-138,64.32],[-137.43,65.21],[-138.15,65.67],[-136.37,68.51],[-135.63,68.04],[-135.03,68.99],[-131.55,66.81],[-132.1,65.91],[-128.25,63.47],[-126.51,66.24],[-125.95,65.89],[-126.17,65.53],[-124.36,64.38],[-124.13,64.76]]],passage:null},{id:"6265801UF1366N_part1",floors:0,ring:[[-155.42,75.07],[-155.85,75.36],[-157.9,72],[-157.34,71.66],[-156.57,71.21],[-154.62,74.59]],holes:[],passage:null},{id:"6265801UF1366N_part2",floors:1,ring:[[-174.44,86.39],[-175.2,86.86],[-177.27,83.4],[-176.6,83],[-175.59,82.38],[-173.56,85.85]],holes:[],passage:null},{id:"6265801UF1366N_part3",floors:1,ring:[[-162.99,105.49],[-163.85,106.02],[-165.93,102.49],[-165.15,102.08],[-164.33,101.64],[-162.32,105.07]],holes:[],passage:null},{id:"6265801UF1366N_part4",floors:1,ring:[[-170.31,68.49],[-169.68,69.4],[-172.48,71.07],[-172.97,70.18]],holes:[],passage:null},{id:"6265801UF1366N_part5",floors:2,ring:[[-158.63,113.26],[-160.91,109.26],[-160.7,109.13],[-160.74,109.06],[-162.8,105.8],[-162.99,105.49],[-162.32,105.07],[-164.33,101.64],[-165.15,102.08],[-165.28,101.86],[-165.96,100.7],[-167.38,98.31],[-169.75,94.32],[-172,90.51],[-174.35,86.56],[-174.44,86.39],[-173.56,85.85],[-175.59,82.38],[-176.6,83],[-176.7,82.83],[-178.83,79.26],[-178.91,79.11],[-178.53,78.95],[-180.81,75.29],[-177.11,73.1],[-177.34,72.8],[-172.97,70.18],[-172.48,71.07],[-169.68,69.4],[-170.31,68.49],[-165.96,65.93],[-165.77,66.31],[-162.15,64.15],[-159.99,67.85],[-159.69,67.67],[-157.54,71.32],[-157.34,71.66],[-157.9,72],[-155.85,75.36],[-155.42,75.07],[-155.22,75.41],[-153.1,79.02],[-148.99,76.56],[-148.47,76.23],[-146.2,80.04],[-143.9,83.92],[-148.43,86.72],[-146.12,90.6],[-146.7,90.97],[-144.69,94.37],[-144.14,94],[-141.9,97.81],[-141.74,97.69],[-140.28,100.15],[-139.37,101.67],[-143.4,104.02],[-143.21,104.28],[-147.49,106.94],[-150.18,108.52],[-154.55,111.13],[-154.68,110.9]],holes:[[[-153.46,100.43],[-151.86,99.56],[-152.25,98.85],[-151.31,98.32],[-153.25,94.86],[-154.4,95.52],[-156.7,91.48],[-154.02,89.94],[-158.51,82.11],[-161.21,83.81],[-163.61,79.97],[-162.45,79.24],[-164.56,75.84],[-165.51,76.43],[-166.08,75.51],[-168.87,77.26],[-168.4,78.01],[-169.32,78.57],[-167.18,82.08],[-166.24,81.51],[-156.96,97.01],[-157.94,97.59],[-156.27,100.49],[-155.9,101.12],[-154.97,100.58],[-154.67,101.1]]],passage:null},{id:"6266601UF1366N_part2",floors:2,ring:[[-189.36,-3.46],[-191.51,-6.98],[-191.16,-7.2],[-190.91,-7.34],[-190.93,-7.38],[-193.38,-11.25],[-189.39,-13.6],[-185.85,-15.68],[-185.54,-15.87],[-184.95,-14.86],[-181.6,-16.83],[-182.25,-17.86],[-178.25,-20.26],[-178.05,-19.91],[-170.43,-24.51],[-170.61,-24.84],[-166.94,-27.03],[-166.66,-27.2],[-166.22,-26.48],[-162.72,-28.49],[-163.3,-29.51],[-159.52,-31.76],[-159.28,-31.91],[-158.98,-31.49],[-155.61,-33.56],[-153.42,-29.85],[-152.94,-30.13],[-150.42,-25.89],[-151.47,-25.27],[-157.64,-21.46],[-158.58,-20.91],[-159.15,-21.88],[-162.28,-19.98],[-161.56,-18.84],[-177.15,-9.48],[-177.9,-10.68],[-181.14,-8.66],[-180.54,-7.69],[-181.42,-7.15],[-188.81,-2.56]],holes:[],passage:null},{id:"6266601UF1366N_part3",floors:2,ring:[[-186.66,.96],[-188.11,1.67],[-188.37,1.36],[-190.72,-2.57],[-189.36,-3.46],[-188.81,-2.56],[-181.42,-7.15],[-179.65,-4.28],[-187.03,.33]],holes:[],passage:"North row alley"},{id:"6266601UF1366N_part4",floors:2,ring:[[-186.66,.96],[-187.03,.33],[-179.65,-4.28],[-178.91,-4.72],[-178.31,-3.69],[-177.26,-4.32],[-174.93,-5.74],[-175.7,-6.94],[-171.78,-9.41],[-170.03,-6.58],[-162.59,-11.25],[-164.24,-13.89],[-160.17,-16.47],[-159.46,-15.32],[-156.19,-17.25],[-156.69,-18.12],[-155.95,-18.55],[-149.78,-22.53],[-148.82,-23.06],[-146.22,-18.65],[-146.49,-18.5],[-144.41,-14.89],[-144.33,-14.77],[-147.95,-12.66],[-147.77,-12.34],[-151.9,-10.02],[-152.26,-10.71],[-155.54,-8.87],[-155.04,-8.02],[-155.13,-7.97],[-155.35,-7.84],[-159.14,-5.68],[-156.41,-1.14],[-164.15,3.54],[-166.83,-.9],[-170.69,1.45],[-171.27,.53],[-174.66,2.51],[-174.06,3.53],[-181.78,8.14],[-184.11,4.2],[-184.52,4.45],[-185.96,2.1]],holes:[],passage:null},{id:"6266801UF1366N_part1",floors:2,ring:[[-109.77,18.16],[-115.65,21.81],[-118.45,17.28],[-118.05,17.03],[-118.8,15.74],[-116.24,14.23],[-119.57,8.82],[-122.15,10.28],[-122.83,9.1],[-123.1,9.26],[-125.79,4.63],[-120.04,1.16],[-118.33,3.98],[-115.31,2.25],[-113.74,4.95],[-112,7.91],[-110.35,10.73],[-108.59,13.73],[-111.42,15.42]],holes:[],passage:null},{id:"6266801UF1366N_part4",floors:1,ring:[[-120.04,1.16],[-120.71,-0],[-123.41,-4.64],[-118.61,-7.46],[-117.52,-5.54],[-118.26,-5.1],[-117.68,-4.09],[-118.72,-3.52],[-117.11,-.6],[-118.01,-.06]],holes:[],passage:null},{id:"6266801UF1366N_part8",floors:2,ring:[[-117.11,-.6],[-118.72,-3.52],[-117.68,-4.09],[-118.26,-5.1],[-117.52,-5.54],[-116.34,-6.26],[-115.81,-5.35],[-110.35,-8.61],[-110.9,-9.53],[-109.77,-10.21],[-108.86,-10.75],[-108.39,-9.82],[-107.19,-10.44],[-106.11,-8.53],[-105.56,-7.56],[-103.94,-4.71],[-106.78,-2.97],[-109.64,-1.21],[-111.3,-.2],[-112.44,.49],[-115.31,2.25],[-116.79,-.09]],holes:[],passage:null},{id:"6365201UF1366N_part11",floors:1,ring:[[-100.88,27.36],[-99.21,30.13],[-100.14,30.71],[-104.94,33.69],[-103.23,36.46],[-106.83,38.77],[-110.34,32.99]],holes:[],passage:null}],m3=[[-173.33,21.27],[-173.21,21.49],[-173.1,21.69],[-172.99,21.88],[-172.89,22.06],[-172.8,22.23],[-172.74,22.41],[-172.71,22.58],[-172.7,22.75],[-172.74,22.93],[-172.79,23.13],[-172.86,23.35],[-172.96,23.6],[-173.08,23.87],[-173.25,24.13],[-173.48,24.36],[-173.76,24.58],[-174.09,24.79],[-174.4,24.95],[-174.68,25.07],[-174.94,25.15],[-175.17,25.19],[-175.42,25.19],[-175.67,25.14],[-175.94,25.04],[-176.21,24.91],[-176.45,24.77],[-176.65,24.62],[-176.81,24.48],[-176.93,24.33],[-177.02,24.17],[-177.09,23.99],[-177.14,23.81],[-177.15,23.6],[-177.17,23.41],[-177.18,23.21],[-177.19,23.02],[-177.19,22.83],[-177.2,22.69],[-177.2,22.6],[-177.2,22.55],[-177.29,22.55],[-177.46,22.54],[-177.72,22.53],[-178.07,22.52],[-178.34,22.51],[-178.51,22.5],[-178.6,22.5],[-178.61,22.64],[-178.62,22.92],[-178.65,23.33],[-178.68,23.89],[-178.79,24.33],[-178.97,24.66],[-179.23,24.88],[-179.57,24.98],[-179.91,25.03],[-180.27,25.03],[-180.64,24.98],[-181.01,24.87],[-181.35,24.73],[-181.64,24.54],[-181.88,24.32],[-182.08,24.07],[-182.24,23.81],[-182.36,23.55],[-182.44,23.29],[-182.48,23.04],[-182.5,22.78],[-182.49,22.51],[-182.46,22.24],[-182.4,21.98],[-182.29,21.68],[-182.11,21.37],[-181.88,21.03],[-181.58,20.66],[-181.31,20.34],[-181.07,20.07],[-180.85,19.83],[-180.67,19.64],[-180.51,19.47],[-180.4,19.31],[-180.33,19.18],[-180.29,19.06],[-180.27,18.94],[-180.27,18.8],[-180.27,18.65],[-180.3,18.48],[-180.31,18.35],[-180.33,18.24],[-180.34,18.15],[-180.34,18.09],[-180.25,18],[-180.07,17.89],[-179.8,17.74],[-179.44,17.57],[-179.14,17.47],[-178.9,17.43],[-178.74,17.47],[-178.63,17.58],[-178.52,17.67],[-178.41,17.73],[-178.28,17.78],[-178.15,17.8],[-178.03,17.81],[-177.92,17.81],[-177.81,17.78],[-177.72,17.75],[-177.65,17.69],[-177.6,17.62],[-177.56,17.54],[-177.53,17.44],[-177.49,17.31],[-177.42,17.15],[-177.33,16.96],[-177.22,16.75],[-177.11,16.55],[-176.99,16.37],[-176.88,16.22],[-176.77,16.08],[-176.64,15.95],[-176.5,15.82],[-176.34,15.7],[-176.16,15.57],[-175.98,15.46],[-175.79,15.37],[-175.6,15.28],[-175.39,15.21],[-175.18,15.16],[-174.97,15.14],[-174.74,15.14],[-174.51,15.18],[-174.29,15.22],[-174.08,15.27],[-173.88,15.33],[-173.69,15.41],[-173.52,15.48],[-173.38,15.56],[-173.25,15.64],[-173.14,15.71],[-173.03,15.78],[-172.9,15.83],[-172.77,15.88],[-172.63,15.9],[-172.52,15.95],[-172.43,16],[-172.38,16.06],[-172.34,16.14],[-172.32,16.21],[-172.31,16.29],[-172.3,16.36],[-172.31,16.44],[-172.31,16.49],[-172.31,16.53],[-172.31,16.55],[-172.34,16.58],[-172.39,16.63],[-172.48,16.72],[-172.59,16.83],[-172.68,16.92],[-172.73,16.97],[-172.76,17],[-172.87,17.2],[-173.09,17.59],[-173.43,18.17],[-173.87,18.96],[-174.21,19.54],[-174.43,19.93],[-174.54,20.13],[-174.53,20.14],[-174.52,20.17],[-174.5,20.2],[-174.46,20.25],[-174.4,20.3],[-174.31,20.35],[-174.19,20.4],[-174.03,20.45],[-173.9,20.51],[-173.78,20.59],[-173.69,20.68],[-173.62,20.79],[-173.53,20.92],[-173.44,21.08]],Rr=e=>rl.find(o=>o.id===e),Ae=Rr("north-pool-gateway-patio"),nn=Rr("north-pool-gateway-planter"),cs=Rr("north-pool-gateway-west-bed"),Qe=Ae.rise,ri=Ae.face.thickness,Ec=e=>(e.face.height??e.rise)+e.face.coping.height,la=Kc.surfaces.find(e=>e.id==="north-pool-patio-front-paving").outline,W1=e=>mo(e.outline)>0?1:-1,ha=(e,o)=>yr(e,o),sn=cl(Ae)[0],en=Vt(sn.foot,sn.up),_n={r:.14,across:sn.width/2+.14,front:-.06,back:sn.run+.05},O1=Ae.insetSteps[0],Un=ha(Ae,O1.edge),pn={...O1,run:(O1.risers-1)*O1.tread,width:Un.length},Ra=Vt([(Un.a[0]+Un.b[0])/2-Un.n[0]*pn.run,(Un.a[1]+Un.b[1])/2-Un.n[1]*pn.run],Un.n);function v2(e){const o=[];let t=-2;for(const n of[...e.planting.edges].sort((s,a)=>s-a)){const s=ha(e,n);n!==t+1&&o.push([s.a]),o[o.length-1].push(s.b),t=n}return o}function Y1(e,o){const t=n=>{const[s,a]=e[n],[c,l]=e[n+1],r=Math.hypot(c-s,l-a);return[-(l-a)/r,(c-s)/r]};return e.map(([n,s],a)=>{const c=t(Math.max(0,a-1)),l=t(Math.min(e.length-2,a)),r=[c[0]+l[0],c[1]+l[1]],d=o*2/Math.max(r[0]**2+r[1]**2,.8);return[n+r[0]*d,s+r[1]*d]})}const g2=v2(Ae).map(e=>{const{inset:o,depth:t}=Ae.planting,n=W1(Ae),s=.1,a=(d,v)=>{const m=Math.hypot(v[0]-d[0],v[1]-d[1]);return[d[0]+(v[0]-d[0])*s/m,d[1]+(v[1]-d[1])*s/m]},c=e[e.length-1];Math.hypot(c[0]-cs.outline[0][0],c[1]-cs.outline[0][1])<.002&&(e=[...e,cs.outline[1]]);const l=e.length,r=[a(e[0],e[1]),...e.slice(1,-1),a(e[l-1],e[l-2])];return[...Y1(r,n*(o-t/2)),...Y1(r,n*(o+t/2)).reverse()]}),rr=cc.furniture.filter(e=>e.id.startsWith("station-")),va=cc.climbers.find(e=>e.id==="gateway-patio-climber"),v3=cc.bollards.find(e=>e.id==="np-bollard-east"),sa=.14,X1={at:[-164.5,22.55],r:.95},r1={length:1.8,width:.9},g3=cc.frontDoors.filter(e=>e.id.startsWith("gateway-patio-door")),Ya=Vl.walls.filter(e=>e.building==="6265201UF1366N_part3").map(e=>{const o=g1.find(c=>c.id===e.building).ring,t=o[e.edge],n=o[(e.edge+1)%o.length],s=Vt(t,[n[0]-t[0],n[1]-t[1]]),a=Math.hypot(n[0]-t[0],n[1]-t[1]);return{p:t,q:n,frame:s,length:a,windows:e.parts.map(c=>({at:c.along,width:c.width??.95})),door:g3.find(c=>{const[l,r]=wt(s,...c.at);return Math.abs(r)<.1&&l>0&&l<a})}}),w3=Ae.edges.flatMap((e,o)=>e.kind==="house"?[ha(Ae,o)]:[]),w2=(e,o)=>w3.some(t=>hs(...e,...t.a,...t.b)<.05&&hs(...o,...t.a,...t.b)<.05),ga=[...Ae.outline,...nn.outline,...cs.outline,...la].reduce((e,[o,t])=>[Math.min(e[0],o),Math.min(e[1],t),Math.max(e[2],o),Math.max(e[3],t)],[1/0,1/0,-1/0,-1/0]),_r=(e,o)=>e>ga[0]-.5&&e<ga[2]+.5&&o>ga[1]-.5&&o<ga[3]+.5,x3=Math.min(...la.map(e=>e[0]))-.3,ii=(e,o)=>_r(e,o)&&(Me(e,o,Ae.outline)||Me(e,o,nn.outline)||Me(e,o,cs.outline)||Me(e,o,la)),x2=(e,o)=>{const[t,n]=wt(Ra,e,o);return t>=0&&t<pn.run&&Math.abs(n)<=pn.width/2?t:void 0};function b3(e,o){if(!_r(e,o))return;const t=x2(e,o);if(t!==void 0)return Qe*(Math.floor(t/pn.tread)+1)/pn.risers;if(!Me(e,o,Ae.outline))return;const[n,s]=wt(en,e,o);if(n>=0&&n<sn.run&&Math.abs(s)<=sn.width/2)return sn.riser*(Math.floor(n/sn.stair.tread+1e-9)+1);for(const{frame:a,door:c}of Ya)if(c!=null&&c.step){const[l,r]=wt(a,e,o),[d]=wt(a,...c.at);if(r>-.36-sa&&Math.abs(l-d)<c.width/2+.1)return Qe+c.step}return Qe}const Kn=.2,y3=Ae.edges.flatMap((e,o)=>{if(e.open||o===Ae.openings[0].edge||o===O1.edge)return[];const{a:t,b:n,n:s}=ha(Ae,o),a=e.kind==="house"?0:ri/2;return[{a:[t[0]+s[0]*a,t[1]+s[1]*a],b:[n[0]+s[0]*a,n[1]+s[1]*a],r:(e.kind==="house"?.14+sa:ri/2)+Kn}]}),M3={a:s0(en,_n.front+_n.r,_n.across),b:s0(en,_n.back,_n.across),r:_n.r+Kn},S3=[...y3,M3],Dc=(e,o,t,n)=>Me(e,o,t)||t.some((s,a)=>hs(e,o,...s,...t[(a+1)%t.length])<n);function z3(e,o){if(!_r(e,o))return;const t=Me(e,o,Ae.outline)||x2(e,o)!==void 0;if(Math.hypot(e-X1.at[0],o-X1.at[1])<X1.r+.1||Dc(e,o,cs.outline,Kn)||Dc(e,o,nn.outline,Kn)||S3.some(n=>hs(e,o,...n.a,...n.b)<n.r))return!1;if(!t)return k3(e,o)?!0:void 0;if(g2.some(n=>Dc(e,o,n,Kn-.05)))return!1;for(const n of rr){const[s,a]=wt(Vt(n.at,b2(n.turn??0)),e,o);if(n.kind==="dining-set"){if(Math.abs(s)<r1.length/2+.1+Kn&&Math.abs(a)<r1.width/2+.6+Kn)return!1}else if(Math.hypot(s,a)<.28+Kn)return!1}return!0}const b2=e=>[Math.cos(e*Math.PI/180),-Math.sin(e*Math.PI/180)],li=ha(nn,35),k3=(e,o)=>Me(e,o,la)&&hs(e,o,...li.a,...li.b)>1.2,Rn=.5,gs=6.19;function P3(e,o){const t=[],n=([E,R],W)=>[E,W,R],s=(E,R,W)=>n(s0(e,E,R),W),a=(E,R,W)=>n(s0(o,E,R),W),c=kn.steps.width/2,l=kn.steps.risers[0],r=kn.steps.end,d=e1.planter.ring,v=d.reduce((E,R,W)=>R[1]>d[E][1]?W:E,0),m=d.slice(v+1).map(E=>n(E,0)),u=m[0],i=m[m.length-1],f=s(l,-c,0),h=s(r,-c,Rn),x=s(gs,-c,Rn),b=s(gs,c,Rn),w=a(ce.end,ce.across[1],Rn),g=a(ce.end,1.05,Rn),z=[-139.4,Rn,99.8],M=[-141.1,0,99.8],S=s(gs+1.6,-c,0),p=(E,R,W,G)=>t.push([E,R,W],[E,W,G]);p(f,h,z,i);for(let E=1;E<m.length;E++)t.push([m[E],z,m[E-1]]);t.push([u,z,g]),p(h,x,M,z),t.push([x,S,M],[M,g,z]);const y=n(Pn(Le,-1),be(Le)),k=34.18,P=n(Pn(k,-1),be(k)),D=n(Pn(k,-1.45),0);t.push([M,y,g],[M,D,y],[y,D,P]),p(u,g,w,a(.62,ce.across[1],0));const q=s(r,c,Rn),A=s(gs,1.6,0);p(h,q,b,x),p(x,b,s(gs+1.6,c,0),S),p(q,b,A,s(l,c,0)),t.push([b,A,s(gs+1.6,c,0)]);const T=t.map(([E,R,W])=>{const G=R[0]-E[0],_=R[2]-E[2],L=W[0]-E[0],C=W[2]-E[2],j=G*C-_*L,U=R[1]-E[1],N=W[1]-E[1],B=(_*N-U*C)/j,H=(U*L-G*N)/j,Y=Math.hypot(B,1,H),X=[B/Y,1/Y,H/Y];return{a:E,b:R,c:W,dx:G,dz:_,ex:L,ez:C,det:j,normal:X}});return{height(E,R){if(!(E<-146||E>-135||R<87||R>102))for(const{a:W,b:G,c:_,dx:L,dz:C,ex:j,ez:U,det:N}of T){const B=((E-W[0])*U-(R-W[2])*j)/N,H=((R-W[2])*L-(E-W[0])*C)/N;if(B>=-1e-8&&H>=-1e-8&&B+H<=1+1e-8)return(1-B-H)*W[1]+B*G[1]+H*_[1]}},draw(E){for(const{a:R,b:W,c:G,det:_,normal:L}of T){const C=j=>E.vertex(j,L,j[0],j[2]);E.tri(C(R),C(_<0?W:G),C(_<0?G:W))}}}}const A3=[[-176.54,13.03],[-176.36,12.97],[-176.17,12.92],[-175.98,12.88],[-175.79,12.84],[-175.6,12.82],[-175.4,12.8],[-175.21,12.79],[-175.01,12.79],[-174.81,12.8],[-174.61,12.81],[-174.42,12.83],[-174.22,12.86],[-174.03,12.9],[-173.83,12.95],[-173.64,13],[-173.45,13.05],[-173.26,13.12],[-173.07,13.18],[-172.88,13.26],[-172.69,13.33],[-172.5,13.41],[-172.31,13.5],[-172.13,13.58],[-171.94,13.68],[-171.76,13.78],[-171.58,13.88],[-171.41,13.99],[-171.24,14.11],[-171.07,14.24],[-170.92,14.38],[-170.77,14.53],[-170.63,14.69],[-170.51,14.85],[-170.39,15.03],[-170.29,15.21],[-170.2,15.4],[-170.12,15.6],[-170.06,15.8],[-170.01,16],[-169.98,16.21],[-169.95,16.43],[-169.94,16.64],[-169.95,16.86],[-169.97,17.08],[-170,17.3],[-170.05,17.51],[-170.1,17.73],[-170.16,17.93],[-170.23,18.14],[-170.29,18.33],[-170.36,18.52],[-170.41,18.7],[-170.46,18.88],[-170.5,19.05],[-170.52,19.21],[-170.55,19.38],[-170.56,19.54],[-170.56,19.69],[-170.56,19.85],[-170.55,20.01],[-170.53,20.16],[-170.51,20.32],[-170.49,20.48],[-170.46,20.65],[-170.43,20.81],[-170.4,20.98],[-170.38,21.15],[-170.35,21.32],[-170.33,21.5],[-170.32,21.67],[-170.31,21.85],[-170.31,22.03],[-170.31,22.21],[-170.33,22.39],[-170.35,22.57],[-170.38,22.75],[-170.41,22.93],[-170.46,23.11],[-170.51,23.28],[-170.57,23.45],[-170.64,23.63],[-170.71,23.79],[-170.79,23.96],[-170.88,24.12],[-170.97,24.28],[-171.07,24.44],[-171.18,24.59],[-171.29,24.73],[-171.41,24.88],[-171.53,25.02],[-171.66,25.15],[-171.8,25.28],[-171.94,25.4],[-172.08,25.52],[-172.23,25.63],[-172.38,25.73],[-172.54,25.83],[-172.7,25.92],[-172.86,26.01],[-173.03,26.09],[-173.2,26.17],[-173.37,26.24],[-173.54,26.3],[-173.71,26.36],[-173.89,26.41],[-174.07,26.45],[-174.25,26.49],[-174.43,26.51],[-174.61,26.53],[-174.79,26.54],[-174.97,26.54],[-175.16,26.53],[-175.34,26.51],[-175.52,26.49],[-175.69,26.45],[-175.87,26.41],[-176.04,26.36],[-176.21,26.31],[-176.38,26.26],[-176.54,26.2],[-176.7,26.15],[-176.86,26.1],[-177.02,26.05],[-177.17,26.01],[-177.33,25.98],[-177.48,25.95],[-177.64,25.94],[-177.8,25.93],[-177.96,25.93],[-178.13,25.94],[-178.31,25.96],[-178.49,25.99],[-178.67,26.02],[-178.87,26.06],[-179.07,26.1],[-179.27,26.14],[-179.48,26.17],[-179.7,26.2],[-179.91,26.21],[-180.13,26.22],[-180.35,26.21],[-180.56,26.19],[-180.77,26.16],[-180.98,26.12],[-181.19,26.07],[-181.4,26],[-181.59,25.92],[-181.79,25.83],[-181.98,25.73],[-182.16,25.62],[-182.33,25.5],[-182.5,25.37],[-182.65,25.23],[-182.8,25.08],[-182.94,24.92],[-183.07,24.75],[-183.19,24.58],[-183.3,24.39],[-183.4,24.21],[-183.49,24.02],[-183.56,23.82],[-183.63,23.62],[-183.68,23.41],[-183.73,23.21],[-183.76,23],[-183.78,22.78],[-183.79,22.57],[-183.78,22.36],[-183.77,22.15],[-183.74,21.94],[-183.71,21.73],[-183.66,21.52],[-183.6,21.31],[-183.53,21.11],[-183.46,20.92],[-183.38,20.73],[-183.29,20.54],[-183.21,20.36],[-183.12,20.18],[-183.03,20.01],[-182.94,19.84],[-182.86,19.68],[-182.78,19.52],[-182.7,19.36],[-182.63,19.2],[-182.57,19.05],[-182.51,18.9],[-182.45,18.75],[-182.4,18.6],[-182.35,18.45],[-182.31,18.3],[-182.27,18.15],[-182.22,17.99],[-182.18,17.84],[-182.14,17.69],[-182.09,17.54],[-182.04,17.39],[-181.98,17.24],[-181.92,17.09],[-181.85,16.94],[-181.78,16.8],[-181.7,16.66],[-181.61,16.53],[-181.51,16.4],[-181.41,16.27],[-181.3,16.15],[-181.19,16.03],[-181.08,15.92],[-180.96,15.82],[-180.83,15.71],[-180.71,15.62],[-180.58,15.52],[-180.45,15.43],[-180.32,15.34],[-180.19,15.26],[-180.05,15.17],[-179.92,15.09],[-179.79,15.01],[-179.65,14.93],[-179.52,14.85],[-179.39,14.76],[-179.26,14.68],[-179.13,14.59],[-178.99,14.5],[-178.86,14.41],[-178.73,14.32],[-178.59,14.22],[-178.46,14.12],[-178.32,14.02],[-178.17,13.92],[-178.03,13.82],[-177.88,13.71],[-177.73,13.61],[-177.57,13.52],[-177.41,13.42],[-177.24,13.33],[-177.07,13.25],[-176.9,13.17],[-176.72,13.1]],I3=[[-126.24,92.48],[-126.1,92.6],[-125.98,92.71],[-125.89,92.8],[-125.83,92.88],[-125.78,92.93],[-125.74,92.99],[-125.7,93.05],[-125.66,93.11],[-125.62,93.16],[-125.58,93.22],[-125.55,93.28],[-125.52,93.35],[-125.5,93.41],[-125.47,93.48],[-125.45,93.55],[-125.43,93.62],[-125.4,93.69],[-125.38,93.75],[-125.37,93.82],[-125.35,93.89],[-125.34,93.97],[-125.34,94.03],[-125.33,94.1],[-125.33,94.17],[-125.33,94.24],[-125.33,94.32],[-125.34,94.39],[-125.34,94.46],[-125.35,94.53],[-125.36,94.6],[-125.38,94.67],[-125.39,94.74],[-125.42,94.81],[-125.44,94.88],[-125.46,94.94],[-125.49,95.01],[-125.51,95.07],[-125.54,95.14],[-125.57,95.2],[-125.61,95.26],[-125.64,95.32],[-125.68,95.38],[-125.72,95.44],[-125.76,95.49],[-125.81,95.55],[-125.86,95.6],[-125.91,95.66],[-125.97,95.72],[-126.04,95.78],[-126.11,95.84],[-126.18,95.89],[-126.25,95.94],[-126.31,95.98],[-126.39,96.02],[-126.46,96.06],[-126.54,96.1],[-126.62,96.14],[-126.7,96.17],[-126.78,96.2],[-126.87,96.23],[-126.95,96.25],[-127.04,96.27],[-127.12,96.29],[-127.2,96.3],[-127.29,96.31],[-127.37,96.31],[-127.45,96.31],[-127.54,96.31],[-127.63,96.31],[-127.72,96.3],[-127.8,96.29],[-127.89,96.28],[-127.98,96.26],[-128.06,96.24],[-128.15,96.22],[-128.23,96.19],[-128.31,96.17],[-128.39,96.13],[-128.47,96.09],[-128.54,96.05],[-128.62,96.01],[-128.69,95.96],[-128.76,95.91],[-128.83,95.86],[-128.9,95.81],[-128.96,95.75],[-129.03,95.69],[-129.09,95.63],[-129.14,95.57],[-129.21,95.47],[-129.28,95.35],[-129.36,95.21],[-129.45,95.03],[-129.52,94.85],[-129.57,94.66],[-129.61,94.45],[-129.64,94.25],[-129.65,94.07],[-129.67,93.93],[-129.68,93.83],[-129.68,93.76],[-129.79,93.69],[-130.01,93.61],[-130.32,93.53],[-130.75,93.43],[-131.07,93.37],[-131.31,93.33],[-131.45,93.31],[-131.49,93.31],[-131.54,93.32],[-131.58,93.33],[-131.62,93.34],[-131.67,93.34],[-131.71,93.35],[-131.75,93.37],[-131.79,93.38],[-131.84,93.39],[-131.88,93.4],[-131.92,93.41],[-131.96,93.42],[-132,93.43],[-132.04,93.45],[-132.08,93.46],[-132.12,93.48],[-132.16,93.5],[-132.2,93.52],[-132.24,93.54],[-132.28,93.56],[-132.32,93.57],[-132.36,93.59],[-132.4,93.61],[-132.43,93.64],[-132.47,93.66],[-132.5,93.69],[-132.54,93.71],[-132.57,93.74],[-132.61,93.77],[-132.64,93.8],[-132.68,93.82],[-132.71,93.85],[-132.74,93.88],[-132.77,93.91],[-132.8,93.94],[-132.83,93.97],[-132.87,94],[-132.89,94.03],[-132.92,94.06],[-132.95,94.09],[-132.97,94.13],[-133,94.17],[-133.04,94.21],[-133.09,94.25],[-133.14,94.29],[-133.21,94.31],[-133.29,94.31],[-133.38,94.29],[-133.5,94.24],[-133.59,94.19],[-133.68,94.13],[-133.75,94.08],[-133.82,94.01],[-133.88,93.95],[-133.93,93.89],[-133.99,93.82],[-134.03,93.75],[-134.08,93.68],[-134.13,93.61],[-134.18,93.53],[-134.22,93.46],[-134.26,93.38],[-134.31,93.3],[-134.34,93.22],[-134.38,93.14],[-134.41,93.06],[-134.44,92.98],[-134.46,92.89],[-134.48,92.81],[-134.5,92.72],[-134.52,92.64],[-134.53,92.55],[-134.55,92.47],[-134.56,92.38],[-134.57,92.3],[-134.57,92.21],[-134.58,92.12],[-134.58,92.03],[-134.57,91.95],[-134.57,91.86],[-134.56,91.78],[-134.55,91.69],[-134.54,91.61],[-134.52,91.52],[-134.5,91.44],[-134.48,91.35],[-134.45,91.27],[-134.43,91.18],[-134.4,91.1],[-134.37,91.01],[-134.34,90.93],[-134.3,90.85],[-134.27,90.78],[-134.23,90.7],[-134.19,90.63],[-134.14,90.56],[-134.1,90.5],[-134.05,90.43],[-134,90.37],[-133.96,90.31],[-133.91,90.24],[-133.85,90.18],[-133.8,90.12],[-133.74,90.07],[-133.69,90.01],[-133.63,89.96],[-133.57,89.91],[-133.51,89.86],[-133.44,89.82],[-133.38,89.77],[-133.31,89.73],[-133.24,89.69],[-133.17,89.64],[-133.1,89.6],[-133.03,89.57],[-132.96,89.53],[-132.88,89.5],[-132.81,89.48],[-132.73,89.45],[-132.66,89.42],[-132.59,89.4],[-132.51,89.37],[-132.44,89.35],[-132.36,89.33],[-132.29,89.32],[-132.21,89.3],[-132.13,89.29],[-132.05,89.28],[-131.97,89.28],[-131.89,89.27],[-131.81,89.27],[-131.73,89.27],[-131.65,89.28],[-131.57,89.28],[-131.49,89.29],[-131.41,89.3],[-131.33,89.31],[-131.22,89.31],[-131.09,89.3],[-130.92,89.28],[-130.73,89.25],[-130.56,89.21],[-130.42,89.16],[-130.31,89.09],[-130.22,89],[-130.14,88.91],[-130.08,88.8],[-130.03,88.69],[-129.99,88.55],[-129.95,88.41],[-129.9,88.24],[-129.85,88.06],[-129.78,87.87],[-129.71,87.7],[-129.63,87.56],[-129.54,87.45],[-129.45,87.38],[-129.35,87.32],[-129.25,87.29],[-129.15,87.28],[-129.04,87.28],[-128.92,87.31],[-128.77,87.34],[-128.6,87.39],[-128.4,87.45],[-128.19,87.49],[-127.98,87.52],[-127.74,87.52],[-127.5,87.51],[-127.16,87.49],[-126.75,87.46],[-126.24,87.43],[-125.64,87.38],[-125.17,87.35],[-124.83,87.34],[-124.62,87.33],[-124.53,87.34],[-124.44,87.35],[-124.36,87.36],[-124.27,87.38],[-124.18,87.4],[-124.09,87.42],[-124.01,87.45],[-123.92,87.48],[-123.84,87.52],[-123.75,87.56],[-123.67,87.6],[-123.59,87.64],[-123.52,87.69],[-123.44,87.74],[-123.37,87.79],[-123.3,87.85],[-123.23,87.9],[-123.17,87.96],[-123.1,88.03],[-123.04,88.09],[-122.98,88.16],[-122.92,88.23],[-122.87,88.3],[-122.81,88.38],[-122.76,88.45],[-122.72,88.53],[-122.68,88.61],[-122.64,88.69],[-122.61,88.78],[-122.58,88.86],[-122.55,88.95],[-122.52,89.04],[-122.5,89.13],[-122.48,89.22],[-122.46,89.31],[-122.45,89.4],[-122.44,89.49],[-122.44,89.57],[-122.43,89.66],[-122.43,89.75],[-122.44,89.84],[-122.46,89.96],[-122.51,90.1],[-122.59,90.28],[-122.69,90.49],[-122.79,90.67],[-122.91,90.84],[-123.02,90.98],[-123.14,91.1],[-123.24,91.2],[-123.32,91.27],[-123.38,91.32],[-123.42,91.34],[-123.46,91.37],[-123.5,91.39],[-123.54,91.41],[-123.59,91.44],[-123.63,91.46],[-123.67,91.48],[-123.71,91.5],[-123.76,91.51],[-123.8,91.53],[-123.84,91.55],[-123.89,91.56],[-123.93,91.58],[-123.98,91.59],[-124.02,91.6],[-124.07,91.61],[-124.12,91.62],[-124.17,91.63],[-124.21,91.64],[-124.26,91.64],[-124.31,91.65],[-124.36,91.65],[-124.4,91.65],[-124.45,91.65],[-124.49,91.66],[-124.54,91.66],[-124.58,91.66],[-124.63,91.66],[-124.68,91.65],[-124.73,91.65],[-124.77,91.65],[-124.82,91.64],[-124.87,91.64],[-124.92,91.63],[-124.96,91.62],[-125.01,91.61],[-125.05,91.6],[-125.1,91.59],[-125.14,91.57],[-125.18,91.55],[-125.23,91.54],[-125.29,91.51],[-125.37,91.46],[-125.47,91.41],[-125.58,91.34],[-125.72,91.36],[-125.86,91.45],[-126.02,91.63],[-126.19,91.9],[-126.29,92.12],[-126.3,92.32]],Wr=[[-128.57,85.48],[-128.4,85.47],[-128.23,85.47],[-128.06,85.47],[-127.89,85.47],[-127.72,85.47],[-127.55,85.47],[-127.37,85.47],[-127.19,85.46],[-127.01,85.46],[-126.83,85.45],[-126.64,85.44],[-126.45,85.43],[-126.26,85.42],[-126.06,85.41],[-125.86,85.39],[-125.65,85.38],[-125.44,85.38],[-125.22,85.38],[-125,85.38],[-124.78,85.39],[-124.56,85.41],[-124.34,85.44],[-124.12,85.48],[-123.9,85.52],[-123.69,85.58],[-123.47,85.66],[-123.27,85.74],[-123.06,85.83],[-122.86,85.94],[-122.67,86.05],[-122.49,86.18],[-122.31,86.31],[-122.14,86.46],[-121.97,86.61],[-121.82,86.77],[-121.67,86.94],[-121.54,87.12],[-121.41,87.3],[-121.3,87.49],[-121.19,87.69],[-121.09,87.89],[-121.01,88.1],[-120.94,88.31],[-120.88,88.53],[-120.83,88.75],[-120.8,88.97],[-120.78,89.19],[-120.77,89.42],[-120.78,89.64],[-120.8,89.87],[-120.83,90.1],[-120.88,90.32],[-120.95,90.54],[-121.03,90.76],[-121.12,90.97],[-121.22,91.18],[-121.33,91.38],[-121.46,91.58],[-121.59,91.77],[-121.73,91.95],[-121.87,92.13],[-122.02,92.3],[-122.17,92.46],[-122.31,92.61],[-122.45,92.76],[-122.59,92.9],[-122.71,93.04],[-122.82,93.17],[-122.92,93.31],[-123.01,93.44],[-123.1,93.57],[-123.17,93.71],[-123.24,93.84],[-123.29,93.98],[-123.35,94.12],[-123.4,94.26],[-123.44,94.4],[-123.49,94.54],[-123.53,94.69],[-123.57,94.84],[-123.62,94.99],[-123.67,95.14],[-123.72,95.29],[-123.78,95.44],[-123.84,95.58],[-123.91,95.73],[-123.98,95.87],[-124.06,96.01],[-124.15,96.15],[-124.24,96.28],[-124.34,96.41],[-124.45,96.54],[-124.56,96.66],[-124.67,96.77],[-124.79,96.88],[-124.92,96.99],[-125.04,97.09],[-125.18,97.18],[-125.31,97.27],[-125.45,97.35],[-125.6,97.43],[-125.75,97.5],[-125.89,97.57],[-126.05,97.62],[-126.2,97.68],[-126.36,97.72],[-126.52,97.76],[-126.67,97.79],[-126.83,97.82],[-127,97.84],[-127.16,97.85],[-127.32,97.85],[-127.48,97.85],[-127.64,97.84],[-127.8,97.82],[-127.96,97.8],[-128.11,97.77],[-128.27,97.73],[-128.42,97.69],[-128.57,97.63],[-128.72,97.58],[-128.86,97.51],[-129,97.45],[-129.14,97.37],[-129.27,97.29],[-129.4,97.2],[-129.53,97.11],[-129.65,97.02],[-129.76,96.92],[-129.87,96.82],[-129.98,96.71],[-130.08,96.6],[-130.18,96.5],[-130.28,96.39],[-130.37,96.29],[-130.46,96.18],[-130.54,96.09],[-130.63,95.99],[-130.72,95.9],[-130.8,95.82],[-130.89,95.74],[-130.98,95.67],[-131.08,95.6],[-131.18,95.54],[-131.28,95.48],[-131.39,95.44],[-131.51,95.4],[-131.65,95.37],[-131.79,95.35],[-131.96,95.34],[-132.14,95.34],[-132.35,95.36],[-132.58,95.38],[-132.83,95.4],[-133.07,95.41],[-133.31,95.4],[-133.54,95.37],[-133.76,95.32],[-133.96,95.25],[-134.15,95.17],[-134.33,95.08],[-134.5,94.97],[-134.66,94.85],[-134.81,94.73],[-134.95,94.59],[-135.08,94.45],[-135.2,94.3],[-135.31,94.14],[-135.42,93.98],[-135.52,93.81],[-135.61,93.64],[-135.69,93.47],[-135.76,93.28],[-135.82,93.1],[-135.88,92.91],[-135.92,92.73],[-135.96,92.53],[-135.99,92.34],[-136,92.15],[-136.01,91.95],[-136.01,91.76],[-136,91.56],[-135.98,91.37],[-135.96,91.18],[-135.92,90.99],[-135.87,90.8],[-135.82,90.61],[-135.76,90.43],[-135.68,90.25],[-135.61,90.07],[-135.52,89.89],[-135.43,89.73],[-135.32,89.56],[-135.22,89.4],[-135.1,89.25],[-134.98,89.1],[-134.85,88.96],[-134.71,88.82],[-134.57,88.69],[-134.43,88.57],[-134.28,88.45],[-134.13,88.35],[-133.97,88.24],[-133.81,88.15],[-133.65,88.06],[-133.48,87.97],[-133.32,87.9],[-133.16,87.82],[-133,87.75],[-132.84,87.68],[-132.69,87.62],[-132.54,87.55],[-132.39,87.48],[-132.25,87.41],[-132.11,87.34],[-131.98,87.26],[-131.85,87.18],[-131.73,87.09],[-131.61,87],[-131.49,86.9],[-131.37,86.8],[-131.25,86.7],[-131.13,86.59],[-131.01,86.48],[-130.88,86.37],[-130.76,86.26],[-130.62,86.16],[-130.49,86.06],[-130.35,85.96],[-130.2,85.88],[-130.05,85.8],[-129.9,85.73],[-129.74,85.67],[-129.58,85.62],[-129.41,85.57],[-129.25,85.54],[-129.08,85.51],[-128.91,85.5],[-128.74,85.48]],T3=m3;function hi(e){const[o,t,n,s]=Ir(e);return(a,c,l=0)=>{if(a<o-l||a>n+l||c<t-l||c>s+l)return!1;if(Me(a,c,e))return!0;if(l>0){for(let r=0,d=e.length-1;r<e.length;d=r++)if(hs(a,c,...e[d],...e[r])<l)return!0}return!1}}function y2(e){const o=e.water,t=ds.area(o.map(([s,a])=>new Ge(s,a)));if(!Number.isFinite(t)||!t||o.some(([s,a],c)=>{const[l,r]=o[(c+1)%o.length],[d,v]=o[(c+2)%o.length];return l===s&&r===a||d===s&&v===a}))throw Error("Invalid water outline: "+e.id);const n=t<0?[...o].reverse():o;return{...e,water:n,wet:hi(n),apron:hi(e.deck)}}const Gs=y2({id:"north",centre:[-176.66,20.09],water:T3,deck:A3,depths:[1.78,.9],ladders:[[[-178.11,23.3],[-177.61,23.28],[-177.88,22.37]],[[-172.45,17.46],[-172,17.43],[-172.72,16.35]]],steps:{start:[-179.26,17.59],forward:[.44,.898]},rings:[[-181.36,16],[-170.94,16.86],[-178.35,24.68]]}),uc=y2({id:"middle",centre:[-128.57,91.95],water:I3,deck:Wr,depths:[1.78,.9],ladders:[[[-134.86,92.71],[-134.94,92.21],[-134.17,92.55]]],steps:{start:[-125.17,87.38],forward:[.25,.968],bend:[-124.56,89.45]},showers:[[-121.7,90.21],[-121.7,90.59]],drains:[[-136.5,93]],covers:[[-135.1,93.7]],rings:[[-121.37,89.15],[-135.77,95.35]]}),E3=Gs.wet,D3=uc.wet;function ir(e,o){return Gs.apron(e,o)||uc.apron(e,o)}function M2(e){function o(n,s){e.beginPath();for(const[a,c]of n)e.lineTo(a,c);e.closePath(),e.fillStyle=s,e.fill()}function t(n,s){e.strokeStyle=s,e.lineWidth=n,e.stroke()}return{draw:o,edge:t}}function q3(e,{deck:o,water:t}){e.save();const{draw:n,edge:s}=M2(e);n(o,"#00ff00"),s(.08,"rgba(0,255,115,0.29)"),n(t,"#ffff00"),s(.055,"#00ff00"),e.globalCompositeOperation="lighter";for(let a=0;a<8;a++)s(.72+a*.03,"#00000e");e.restore()}let qc;const S2=`
uniform sampler2D uPoolPlan;
vec3 readPool(vec2 p, bool middle) {
  vec2 local = (p - (middle ? vec2(-141.0,80.0) : vec2(-189.0,8.0))) / 24.0;
  if (max(abs(local.x-0.5),abs(local.y-0.5)) >= 0.5) return vec3(0.0);
  return texture2D(uPoolPlan,vec2(local.x*0.5+(middle ? 0.5 : 0.0),local.y)).rgb;
}
`;function z2(){if(qc)return qc;const e=document.createElement("canvas");e.width=2048,e.height=1024;const o=e.getContext("2d");o.fillStyle="black",o.fillRect(0,0,2048,1024);const t=1024/24,{draw:n,edge:s}=M2(o);for(const[c,l,r,d]of[[0,-189,8,Gs],[1024,-141,80,uc]]){if(o.save(),o.beginPath(),o.rect(c,0,1024,1024),o.clip(),o.setTransform(t,0,0,t,c-l*t,-r*t),o.lineJoin="round",!c){const v=Kc.surfaces.find(m=>m.id==="north-pool-lawn");n(v.outline,"#004000");for(const m of Kc.surfaces)if(m.finish==="crazy-paving"){m.outline&&n(m.outline,"#400000");for(const u of m.lines??[]){o.beginPath();for(const[i,f]of u)o.lineTo(i,f);s(m.width,"#400000")}}}q3(o,d),o.restore()}const a=new ra(e);return a.flipY=!1,a.generateMipmaps=!1,a.minFilter=Q1,qc=a,a}const[Gc,fi]=ao.gateway.points,C1=Vt(ao.lane.from,[ao.lane.to[0]-ao.lane.from[0],ao.lane.to[1]-ao.lane.from[1]]),Z1=Vt(Gc,[fi[0]-Gc[0],fi[1]-Gc[1]]),k2=-wt(Z1,C1.ox,C1.oz)[1]/(Z1.cx*C1.ax+Z1.cz*C1.az),je=Vt(s0(C1,k2,0),[Z1.cx,Z1.cz]),Ot=Vt(uo.foot,[uo.toward[0]-uo.foot[0],uo.toward[1]-uo.foot[1]]),te=.6,fo=uo.end,xo=uo.risers,{foot:Rc,toward:di}=kn.steps,fa=Vt(Rc,[di[0]-Rc[0],di[1]-Rc[1]]),Ve=Vt(Cs.axis.origin,Cs.axis.along),Xa={id:"elena-south",name:"Calle Elena (south)",pts:Ki.find(e=>e.id==="elena-south").points,hw:.75,front:1.37,walk:[0,99],kind:1},jo=Vt(ce.foot,[ce.toward[0]-ce.foot[0],ce.toward[1]-ce.foot[1]]),P2=P3(fa,jo),Cr=15.8,w1=[-154.45,99.4],Za=s0(jo,Cr,0),De=Vt(w1,[Za[0]-w1[0],Za[1]-w1[1]]),Io=Math.hypot(Za[0]-w1[0],Za[1]-w1[1]),A2={id:"eva-west",name:"Calle Eva",pts:[Xa.pts[Xa.pts.length-1],ce.foot,s0(jo,3.45,0)],hw:1,front:1.8,walk:[0,99],kind:1},I2={id:"miguel-inner",name:"Calle Miguel inner walk",pts:[[-168.53,75.51],[-163.6,83.7],w1],hw:.85,front:2.3,walk:[0,99],kind:2},Oo=[{id:"pool-link",name:"North pool path",pts:[[-168.6,19.7],[-164.75,18.93]],hw:.8,front:2.2,walk:[0,99],kind:1},{id:"elena-north",name:"Calle Elena",pts:[ao.lane.from,ao.lane.to],hw:.75,front:2,walk:[0,99],kind:1},{id:"cervantes",name:"Calle Miguel de Cervantes",pts:[[-133,45.55],[-142.06,50.89],[-154.127,58.085],[-158.44,60.66],[-162.75,63.22],[-186.03,77.1],[-192,80.7]],hw:.75,front:1.9,walk:[7.5,54.5],kind:1},Xa,I2,A2],kt=Vt(so.frame.origin,so.frame.along),Wo=so.frame.length,Lt=so.frame.halfWidth,St=so.level.rise,Ln=St+2.65,un=.087,aa=.94,js=.94,M1=so.doors.map(e=>{const o=Math.max(e.along,so.level.rampLength+js+.26+e.width/2),t=e.width/2+.26+js/2;return{...e,along:o,bays:[o-t,o+t]}});function lr(e,o,t=0){return Math.abs(o)<=Lt+aa-t&&M1.some(n=>n.side*o>0&&n.bays.some(s=>Math.abs(s-e)<js/2-t))}const wa=E1.points.map(([e,o])=>wt(kt,e,o)),qe={a0:Wo,a1:(wa[0][0]+wa[1][0])/2,hw:Math.abs(wa[0][1]-wa[1][1])/2},G3={a0:-1.6},Xe={a0:qe.a1,a1:qe.a1+5,hw:1.7,path:.95},Fe=Vt([-170.75,68.45],[.3,.954]),$o=1.15,To=7.4,we=1.45,Qo=te+2.85,hr=[-176.66,20.09],fr=[-128.57,91.95],R3=-.16,Kt={x0:-185,x1:-168.3,z0:10.6,z1:29.4},wo=[{id:"walk-apron",f:kt,a0:G3.a0,a1:.02,c0:-Lt,c1:Lt,kind:1,y:0},{id:"walkway",f:kt,a0:0,a1:Wo,c0:-Lt,c1:Lt,kind:2,y:St},{id:"walk-court",f:kt,a0:qe.a0,a1:qe.a1,c0:-qe.hw,c1:qe.hw,kind:2,y:St},{id:"miguel",f:Fe,a0:0,a1:To,c0:-we,c1:we,kind:2,y:te},{id:"junction",f:Vt([-145.08,52.69],[.5034,.864]),a0:-1.6,a1:1.6,c0:-1.6,c1:1.6,kind:1,y:0},{id:"walk-garden",f:kt,a0:Xe.a0,a1:Xe.a1-.5,c0:-.95,c1:Xe.path,kind:1,y:St},{id:"miguel-return",f:De,a0:-.25,a1:Io,c0:-1.27,c1:1.27,kind:2,y:te}];function _3(e,o){if(e<0)return 0;const{rampAcross:t,rampLength:n,risers:s}=so.level;return o>t[0]?Math.min(1,e/n)*St:St*s.filter(a=>e>=a).length/s.length}function W3(e,o){return e<0?0:e>=ce.end?.5+(te-.5)*Math.min(1,(e-ce.end)/(Cr-ce.end)):o>=ce.across[0]&&o<=ce.across[1]?.5*ce.risers.filter(t=>e>=t).length/ce.risers.length:.5*e/ce.end}function T2(e,o){const t=b3(e,o);if(t!==void 0)return t;const n=m5(e,o);if(n!==void 0)return n;const s=Ql(e,o);if(s!==void 0)return s;const a=b5(e,o);if(a!==void 0)return a;const c=u3(e,o);if(c!==void 0)return c;const[l,r]=wt(kt,e,o);if(l>=0&&l<=Wo&&Math.abs(r)<=Lt)return _3(l,r);if(lr(l,r))return St+un;if(l>Wo&&l<=qe.a1&&Math.abs(r)<=qe.hw||l>qe.a1&&l<=Xe.a1+.3&&Math.abs(r)<=Xe.hw+.3)return St;const[d,v]=wt(fa,e,o);if(d>=0&&d<=kn.steps.end&&Math.abs(v)<=kn.steps.width/2)return Rn*kn.steps.risers.filter(z=>d>=z).length/kn.steps.count;const m=P2.height(e,o);if(m!==void 0)return m;const[u,i]=wt(Ot,e,o);if(u>0&&Math.abs(i)<2.2)return u>=fo?te:i>=uo.across[0]?te*xo.filter(z=>u>=z).length/xo.length:te*u/fo;const[f,h]=wt(jo,e,o);if(f>=0&&f<Cr+1.1&&Math.abs(h)<1.1)return W3(f,h);const[x,b]=wt(De,e,o);if(x>-.5&&x<=Io&&Math.abs(b)<1.4)return te;const[w,g]=wt(Fe,e,o);return w>-1&&w<To+1&&Math.abs(g)<2||rs(I2,e,o).d<2?te:0}function rs(e,o,t){let n={d:1/0,s:0,side:0},s=0;for(let a=0;a+1<e.pts.length;a++){const c=e.pts[a],l=e.pts[a+1],r=l[0]-c[0],d=l[1]-c[1],v=Math.hypot(r,d);let m=((o-c[0])*r+(t-c[1])*d)/(v*v);m=Math.max(0,Math.min(1,m));const u=c[0]+r*m,i=c[1]+d*m,f=Math.hypot(o-u,t-i);f<n.d&&(n={d:f,s:s+m*v,side:Math.sign(r*(t-c[1])-d*(o-c[0]))}),s+=v}return n}function zo(e,o,t,n=0){const[s,a]=wt(e.f,o,t);return s>=e.a0-n&&s<=e.a1+n&&a>=e.c0-n&&a<=e.c1+n}function ke(e,o,t,n,s){return[s0(e,o,n),s0(e,t,n),s0(e,t,s),s0(e,o,s)]}function C3(e,o){const t=[];for(let n=0;n+1<e.pts.length;n++){const s=e.pts[n],a=e.pts[n+1],c=a[0]-s[0],l=a[1]-s[1],r=Math.hypot(c,l),d=c/r,v=l/r,m=-v*o,u=d*o,i=.02;if(t.push([[s[0]-d*i+m,s[1]-v*i+u],[a[0]+d*i+m,a[1]+v*i+u],[a[0]+d*i-m,a[1]+v*i-u],[s[0]-d*i-m,s[1]-v*i-u]]),n>0){const f=[];for(let h=0;h<16;h++){const x=h/16*Math.PI*2;f.push([s[0]+Math.cos(x)*o,s[1]+Math.sin(x)*o])}t.push(f)}}return t}function po(e,o,t,n){const s=o.map(([a,c,l])=>[a,n??c-t,l]);if(s.some((a,c)=>!(a[1]<o[c][1])))throw Error("Slab needs positive thickness");e.quad(...o),e.quad(s[3],s[2],s[1],s[0]);for(let a=0;a<4;a++){const c=(a+1)%4;e.quad(s[a],s[c],o[c],o[a])}}function S1(e,o){if(o.length<2)throw Error("Sweep needs at least two sections");const t=o.length-1;for(let m=1;m<=t;m++){const u=o[m-1],i=o[m];for(let f=0;f<4;f++){const h=(f+1)%4;e.quad(u[f],u[h],i[h],i[f])}}const[n,s,a,c]=o[0];e.quad(c,a,s,n);const[l,r,d,v]=o[t];e.quad(l,r,d,v)}function Fs(e,o){S1(e,o.map(({left:t,right:n,base:s,top:a})=>{if(!(a>s)||t[0]===n[0]&&t[1]===n[1])throw Error("Wall needs positive height and width");return[[t[0],s,t[1]],[t[0],a,t[1]],[n[0],a,n[1]],[n[0],s,n[1]]]}))}function vo(e,o,t,n,s,a=[]){if(!(n>t))throw Error("Wall needs positive thickness");const c=[s,...a].map((m,u)=>{const i=m[0],f=m.at(-1);f&&i[0]===f[0]&&i[1]===f[1]&&(m=m.slice(0,-1));const h=mo(m);if(!h)throw Error("Empty wall contour");return h>0==(u===0)?m:[...m].reverse()}),l=([m,u],i)=>{const[f,h]=s0(o,m,i);return[f,u,h]},r=c.map(m=>m.map(([u,i])=>new Ge(u,i))),d=ds.triangulateShape(r[0],r.slice(1)),v=c.flat();for(const m of[-1,1]){const u=e.vertexCount,i=[o.cx*m,0,o.cz*m];for(const f of v)e.vertex(l(f,m<0?t:n),i,...f);for(const[f,h,x]of d)m>0?e.tri(u+f,u+h,u+x):e.tri(u+f,u+x,u+h)}for(const m of c)m.forEach((u,i)=>{const f=m[(i+1)%m.length];e.quad(l(u,t),l(f,t),l(f,n),l(u,n))})}const L3=()=>Pt({key:"eva-mat",surface:`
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
}`}),j3=()=>Pt({key:"eva-cover",surface:`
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
}`});function E2(e,o,t){const n=vt(2708),s=e(Pt({key:"eva-leaf",params:{side:No},translucency:!0,surface:`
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
}`})),a=e(o.bark),c=new n0(0,1,0),l=y=>y.toArray();function r(y,k,P,D=P*.65){D=Math.max(D,.0035);const q=k.clone().sub(y).normalize(),A=q.clone().cross(Math.abs(q.y)>.96?new n0(1,0,0):c).normalize(),T=q.clone().cross(A),E=P>.036?8:3;let R=y.clone().addScaledVector(A,P),W=k.clone().addScaledVector(A,D);for(let G=1;G<=E;G++){const _=Math.PI*2*G/E,L=A.clone().multiplyScalar(Math.cos(_)).addScaledVector(T,Math.sin(_)),C=y.clone().addScaledVector(L,P),j=k.clone().addScaledVector(L,D);a.quad(l(R),l(C),l(j),l(W)),P>.024&&(a.quad(l(y),l(C),l(C),l(R)),a.quad(l(k),l(W),l(W),l(j))),R=C,W=j}}function d(y,k,P,D,q,A=0,T=n,E=1){if(P<.001)return;const R=Math.cos(k),W=Math.sin(k),G=y.clone().add(new n0(R*P,D,W*P*E)),_=y.clone().lerp(G,.49);_.y+=P*.21,s.seed=A+T();for(const L of[-1,1]){const C=_.clone().add(new n0(W*q*L,-q*.38,-R*q*L*E)),j=y.clone().lerp(G,.81).add(new n0(W*q*L*.66,P*.08,-R*q*L*E*.66));s.quadUV(l(y),l(C),l(j),l(G),[.5,0],[.5+L*.5,.48],[.5+L*.33,.81],[.5,1])}}function v(y,k,P,D=0,q=1){const A=n()*6;for(let T=0;T<P;T++){const E=k*(.51+.6*n());d(y,A+T*2.4,E,E*(n()*1.9-.96),E*(D?.43:.24),D,n,q)}}function m(y,k,P,D,q=0){const A=a.idx.length,T=s.idx.length;for(let E=0;E<D*(.55+t*.45);E++){const R=E*2.4,W=P*Math.sqrt(n()),G=y.clone().add(new n0(Math.cos(R)*W,k*(.5+n()*.51),Math.sin(R)*W));r(y,G,.009,.003);for(let _=1;_<=3;_++)v(y.clone().lerp(G,_/3),.089+P*.13,6);q&&n()<.23&&v(G,.048,7,q)}y.x>y1-P-.12&&y.x<Nn[1]+P+.12&&y.z>1&&(a.idx.length=A,s.idx.length=T)}for(const[y,k]of[[.17,5.8],[7.21,18.76],[20.66,24.06]]){for(let P=y;P<k;P+=.14)m(new n0(P,be(P)+.05,1.31),.35+n()*.059,.137,9);for(let P=y+.51;P<k;P+=1.26+n()*.75)m(new n0(P,be(P)+.05,2.1+n()*.49),.4+n()*.48,.31,18,1)}for(const[y,k]of[[16.42,20.64],[23.73,29.43],[32.12,34.13]])for(let P=y;P<k;P+=.26)m(new n0(P,y>32?.66:be(y)+.26,y>32?-2.067:-1.26),.46+n()*.36,.17,14,n()<.5?2:1);function u(y,k,P,D,q){const A=y.clone().add(new n0(Math.cos(k)*P,P*(.31+n()),Math.sin(k)*P));if(y.x<22?(D===3&&(A.y+=.76*P),A.z=Math.max(-1.24,Math.min(A.y<2.98?-.99:.72,A.z))):A.z=Math.max(-3.19,Math.min(-2.28,A.z)),q>.035){const T=y.clone().lerp(A,.43);T.y-=.09*P,T.x+=.11*P*Math.sin(k),r(y,T,q,q*.83),r(T,A,q*.83,q*.64)}else r(y,A,q,q*.64);if(D)for(let T=0;T<3;T++)u(A,k+T*2.1+n(),P*.66,D-1,q*.56);else{const T=y.x<22?.315:.263;for(let E=0;E<4;E++)v(y.clone().lerp(A,.25*(E+1)),T,9)}}const i=new n0(31.47,.82,-3.05),f=e(o.pot);for(let y=0;y<20;y++){const k=(P,D,q)=>[i.x+Math.cos(P*Math.PI/10)*D,q,i.z+Math.sin(P*Math.PI/10)*D];f.quad(k(y,.18,.82),k(y,.265,1.24),k(y+1,.265,1.24),k(y+1,.18,.82)),f.quad(k(y,.27,1.19),k(y,.27,1.26),k(y+1,.27,1.26),k(y+1,.27,1.19)),e(o.soil).quad(k(y,0,1.24),k(y+1,.27,1.24),k(y+1,.27,1.24),k(y,.27,1.24))}const h=new n0(31.31,2.14,-2.91);r(i,h,.042);for(let y=0;y<8;y++)u(h,y*2.4,.23+.03*y,1,.018);m(new n0(31.47,1.21,-3.05),.32,.21,14);const x=new n0(17.34,.87,-1.31),b=new n0(17.04,2.73,-1.03),w=new n0(17.37,1.63,-1.26),g=[[x,.135],[x.clone().lerp(w,.68),.111],[w,.11],[w.clone().lerp(b,.22),.099],[b,.078]];for(let y=0;y<12;y++){let k=function(P,D){const[q,A]=g[P],T=D*Math.PI/6;return l(q.clone().add(new n0(Math.cos(T)*A,0,Math.sin(T)*A)))};for(let P=1;P<g.length;P++)a.quad(k(P-1,y),k(P,y),k(P,y+1),k(P-1,y+1));a.quad(l(b),k(4,y+1),k(4,y+1),k(4,y))}for(const y of[-1,1]){const k=w.clone().lerp(b,y<0?.39:.68),P=k.clone().add(new n0(y*.24,.32,.055)),D=P.clone().add(new n0(y*.46,.43,.19));r(k,P,.069,.054),r(P,D,.057,.039),u(D,y<0?2.7:.31,.58,2,.039)}for(let y=0;y<12;y++)u(b,y*2.4,.32+n()*.2,2,.028);for(let y=0;y<6;y++)u(b,y*1.04,.73+n()*.36,3,.081);for(let y=0;y<5;y++){const k=new n0(8.97+n()*.77,.83,-2.98+n()*.5),P=k.clone().add(new n0(n()*.48-.24,1.1+n(),n()*.54-.27));r(k,P,.094,.063);for(let D=0;D<9;D++){const q=.5+y*.82+D*Math.PI+.24*n(),A=P.clone().add(new n0(Math.cos(q)*n()*.83,.32+n()*.76,Math.sin(q)*n()*.87));r(P,A,.03,.015);const T=.29+n()*.73,E=.53+n()*.91,R=.213+n()*.14;s.seed=.18+n()*.77;const W=Math.cos(q),G=Math.sin(q);for(const _ of[-1,1]){let L=A,C=A.clone().add(new n0(G*.005*_,0,-W*.005*_));for(let j=1;j<=9;j++){const U=j/9,N=R*Math.pow(Math.sin(Math.PI*U),.56),B=.24*Math.sin(U*Math.PI),H=A.clone().add(new n0(W*T*U,E*U+B,G*T*U)),Y=H.clone().add(new n0(G*N*_,-N*(.35+.27*Math.sin(U*11+y)),-W*N*_)),X=(j-1)/9;if(j===1||j===9||(D+3*y+j*2+_)%13!==0)s.quadUV(l(L),l(H),l(Y),l(C),[.5,X],[.5,U],[.5+.5*_,U],[.5+.5*_,X]);else{const J=C.clone().lerp(Y,.8);s.quadUV(l(L),l(H),l(J),l(C),[.5,X],[.5,U],[.5+.5*_,U],[.5+.5*_,X])}L=H,C=Y}}}}const z=vt(2706);function M(y){let k=y;const P=3+Math.floor(z()*5);for(let D=0;D<P;D++){const q=k.clone().add(new n0(z()*.13-.065,-.108,-.027));r(k,q,.008,.006);for(let A=0;A<6;A++){const T=.086+z()*.105;d(q,A*2.4+D,T,T*(z()-.72),T*.32,0,z)}k=q}}function S(y,k,P,D,q=1){const A=(E,R,W,G=0)=>v(E,R,W,G,q),T=y.clone().lerp(k,.68);y.x>33&&T.set(34.25,2.98,-2.12),T.x-=.16,r(y,T,.032),r(T,k,.024);for(let E=0;E<6;E++){const R=.28+.12*E,W=y.clone().lerp(T,R),G=E%2?1:-1,_=W.clone().add(new n0((.09+n()*.21)*G,.21+n()*.19,(y.z>0?-.06:.06)*q));for(let L=1;L<=3;L++){const C=W.clone().lerp(_,L/4),j=C.clone().add(new n0(G*(.06+.17*n()),n()*.29-.095,(y.z>0?-1:1)*.085*q));r(C,j,.005,.002),A(j,.165,6),D&&E>2&&n()<.42&&A(j,.065,6,D)}r(W,_,.009),A(_,.177,9),A(W,.126,6)}for(const E of[-1,1]){let R=k;for(let W=1;W<=12;W++){const G=k.clone().addScaledVector(P,W*E/12);G.y+=.13*Math.sin(W*.75)+.16*Math.sin(W*.49+y.x)-.095*n(),r(R,G,.014),G.z>3&&G.x>7.45&&G.x<14.2&&W%2===0&&M(G);for(let _=0;_<6;_++){const L=G.clone().add(new n0(n()*.38-.19,n()*.66-.36,(n()*.36-.18)*q));r(G,L,.004),A(L,.194,8),A(G.clone().lerp(L,.49),.154,5),D&&n()<.71&&A(L,.099,9,D)}R=G}}}for(const[y,k,P]of[[3.56,3.36,1],[8.46,3.32,2],[12.35,3.32,1],[16.63,4.37,0],[22,4.33,1]])S(new n0(y,be(y),k),new n0(y,be(y)+2.06,k-.04),new n0(y===16.63?1.34:y===22?1.02:1.81,0,0),P);S(new n0(27.6,.94,.94),new n0(27.6,2.78,.935),new n0(.78,0,0),1,.165),S(new n0(28.87,.86,-1.22),new n0(28.68,3.68,-1.19),new n0(1.49,0,0),1),S(new n0(33.73,.66,-2.05),new n0(34.33,3.38,-.89),new n0(0,0,1.32),1),S(new n0(11.27,.77,-5.43),new n0(11.24,2.67,-4.58),new n0(0,0,1.68),1),S(new n0(24.05,.63,1.69),new n0(24.09,2.74,2.16),new n0(0,0,.94),1);for(let y=32.2;y<34.1;y+=.13){const k=new n0(y,.68,-2.03);for(let P=0;P<13;P++)d(k,P*2.4,.18+n()*.21,.08+n()*.36,.019)}for(let y=16.58;y<20.63;y+=.3){const k=new n0(y,be(16.3)+.295,-1.13);for(let P=0;P<9;P++)d(k,P*2.4,.088+n()*.15,.15+n()*.21,.012)}for(const y of[18.52,20.86]){const k=new n0(y,.65,4.1);r(k,k.clone().addScaledVector(c,2.54),.048);for(let P=0;P<10;P++)m(k.clone().addScaledVector(c,.236*P),.36,P>7?.12:.23,13)}const p=new n0(17.86,3.17,3.82);r(new n0(18,.65,3.82),p,.103,.082);for(let y=0;y<14;y++){const k=y*2.4,P=Math.cos(k),D=Math.sin(k);let q=p;for(let A=1;A<=17;A++){const T=A/17,E=p.clone().add(new n0(P*T*1.43,2.37*T-(1.1+y*.128)*T*T,D*T*1.43));r(q,E,.013*(1-T*.8));for(const R of[-1,1])d(E,k+R*1.24,.38*Math.sin(Math.PI*T)+.04,-.215*T,.032);q=E}}for(const y of[16.61,16.93,17.77,18.12,18.51,18.96,19.41,19.86,20.37])m(new n0(y,be(16.3)+.28,-1.25),.57+n()*.32,.146,18);for(const y of[5.81,7.19,18.76,20.64])for(let k=0;k<5;k++)m(new n0(y,be(y)+.05,1.47+k*.125),.25+n()*.13,.092,7)}const F3=`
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
`,[N3,xa]=m1,B3=`
  vec2 offsetMP=wp.xz-vec2(${gt(Yn.ox)},${gt(Yn.oz)});
  vec2 mp=vec2(dot(offsetMP,vec2(${gt(Yn.ax)},${gt(Yn.az)})),
               dot(offsetMP,vec2(${gt(Yn.cx)},${gt(Yn.cz)})));
  if (wp.y<.01 && abs(mp.y)<2.6) {
    if(mp.x>=${gt(h1.paving.along[0])} && mp.x<${gt(m1[0].a)} &&
       mp.y>=${gt(h1.paving.across[0])} && mp.y<=${gt(h1.paving.across[1])}){
      c=brokenStone(p,g_fw,rough,h);
      glaze=0.;
    }
    vec2 bounds=vec2(1.,-1.);
    ${m1.map(({a:e,b:o,l:t,r:n,t:s,s:a})=>`
    if(mp.x>=${gt(e)} && mp.x<${gt(o)}) bounds=mix(vec2(${gt(t)},${gt(s)}),vec2(${gt(n)},${gt(a)}),(mp.x-${gt(e)})/${gt(o-e)});`).join("")}
    bool apron=mp.x>=${gt(Ic.along[0])} && mp.x<${gt(Ic.along[1])} && mp.y<${gt(Ic.across[1])};
    if(mp.y>=bounds.x && (mp.y<=bounds.y || apron)){
      float pitch=${gt(ar.tilePitch)};
      // Cut the edge tile at the coping return. Bring the grid into
      // alignment over the next section without a jump mid-row.
      float right=bounds.y;
      if(mp.x>=${gt(xa.a)} && mp.x<${gt(xa.b)})
        right=mix(${gt(N3.s)},right,smoothstep(${gt(xa.a)},${gt(xa.b)},mp.x));
      vec2 tile=vec2((mp.y-bounds.x)*${gt(ar.columns)}*pitch/(right-bounds.x),mp.x-${gt(m1[0].a)});
      c=terracottaTile(tile,pitch,7.,rough,h)*vec3(1.,1.12,1.22);
      float edge=tileLattice(tile,vec2(pitch),0.).edge;
      float joint=1.-smoothstep(.008,.016+g_fw,edge);
      c=mix(c,vec3(.41,.37,.34)*(.85+.3*vnoise2(p*54.)),joint);
      glaze=0.;
    }
  }`,V3=new Do(kt.ox,kt.oz,kt.ax,kt.az),D2=`
vec2 wallUV(vec3 wp, vec3 wn){ return abs(wn.y) > 0.7 ? wp.xz : vec2(dot(wp.xz, normalize(vec2(-wn.z, wn.x) + 1e-5)), wp.y); }
`;function ui(e=new Mt(1,1,1),o="stucco"){return Pt({key:o,uniforms:{uTint:{value:e},uWalkF:{value:V3}},surface:D2+`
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
}`})}const q2=`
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
`;function U3(){const{risers:e,stepAcross:o}=so.level;return Pt({key:"painted",surface:D2+q2+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  float facePixel = max(length(dFdx(wp)),length(dFdy(wp)));
  vec2 uphill = vec2(${gt(Ot.ax)},${gt(Ot.az)});
  if (wp.y >= 0. && wp.y < .601 && dot(wn.xz,uphill) < -.999) {
    vec2 delta = wp.xz-vec2(${gt(Ot.ox)},${gt(Ot.oz)});
    float crossStep = dot(delta,vec2(-uphill.y,uphill.x));
    float course = floor(wp.y*5.);
    float station = course < .5 ? ${gt(xo[0])} : (course < 1.5 ? ${gt(xo[1])} : ${gt(xo[2])});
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
  vec2 axis = vec2(${gt(kt.ax)},${gt(kt.az)});
  vec2 rel = wp.xz - vec2(${gt(kt.ox)},${gt(kt.oz)});
  float along = dot(rel,axis);
  float across = dot(rel,vec2(-axis.y,axis.x));
  float pitch = ${gt(e[1]-e[0])};
  float rise = ${gt(St/e.length)};
  float indexStep = floor((along - ${gt(e[0])}) / pitch + .5);
  float lip = along - (${gt(e[0])} + indexStep * pitch);
  float drop = (indexStep + 1.) * rise + .004 - wp.y;
  float detail = 1. - smoothstep(.005,.018,pfwidth(q));
  if (indexStep >= 0. && indexStep < ${gt(e.length)}
      && across > ${gt(o[0])} && across < ${gt(o[1])}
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
}`})}const G2=`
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
`;function H3(e){return Pt({key:"ground",physical:!0,uniforms:{...e,uPoolPlan:{value:z2()}},surface:G2+c2+Tr+`
uniform vec4 uLaneA[${_e.segments}]; uniform vec4 uLaneB[${_e.segments}];
uniform vec4 uGateway, uEva, uSouth, uElenaGrid, uCervantesRise, uMatAcross;
uniform vec4 uRectA[${_e.rectangles}]; uniform vec4 uRectB[${_e.rectangles}]; uniform vec4 uRectC[${_e.rectangles}];
uniform vec4 uMatA[${_e.mats}];
${S2}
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
  for (int i = 0; i < ${_e.segments}; i++) {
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
  for (int i = 0; i < ${_e.rectangles}; i++) {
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
      elenaHall = elena && distance(uRectA[i].xy,vec2(${gt(kt.ox)},${gt(kt.oz)})) < 0.01;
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
    kind=eva.x<${gt(le.ramp.end)} && eva.y>=${gt(le.ramp.stoneFrom)} ? 5.0 : 1.0;
  }
  // The limestone landing meets the ramp squarely at its foot.
  if(eva.x<0.0 && eva.x>-3.6 && abs(eva.y)<1.05 && kind==1.0) kind=5.0;
  if(upperEva) {
    grid=eva+vec2(0.0,${gt(le.ramp.crossPhase)});
  }
  // W1: one grid over the old and new meshes. The transverse path
  // and the Miguel portal trim mark the two changes of paving.
  vec2 w1 = cervantesPosition(p);
  // The inlaid passage only starts past the aggregate strip at the
  // south edge. Keep the full northern margin continuous past the arch.
  bool inlaid=kind==2. && w1.y>${gt(Ao.miguelInset)};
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
    float pitch = upperEva ? ${gt(le.ramp.pitch)} : 0.42;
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
      bool ramp=w1.x<${gt(Ao.slot)};
      if(ramp) c=mix(c,vec3(.74,.51,.36),.36+.21*vnoise2(p*4.));
      float jointStrength=mix(.42,1.,resolved(.024));
      c=mix(c,(ramp?vec3(.70,.64,.55):vec3(.48,.45,.405))*(.84+.32*scale),mortar*jointStrength);
      // Aggregate crosses the lane under the drain and separates the
      // two tile modules at the transverse path. No clipped half-joints.
      if(cervantesBreak(w1)) edgeD=0.;
    }
    float margin = west ? ${gt(Ao.aggregate)} : 0.115;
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
  for (int i = 0; i < ${_e.mats}; i++) {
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
  ${F3}
  ${B3}
  s.albedo = c;
  s.rough = clamp(rough, 0.05, 1.0);
  s.height = h;
  s.clear = glaze;
  s.ccRough = 0.14;
  return s;
}`})}function $3(e="terracotta"){return Pt({key:e,surface:G2+`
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
}`})}function O3(){return Pt({key:"rubber",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  vec2 f = fract(wp.xz / 0.03) - 0.5;
  float stud = smoothstep(0.32, 0.22, length(f));
  float dust = fbm2(wp.xz * 6.0);
  s.albedo = mix(vec3(0.5, 0.045, 0.03), vec3(0.45, 0.2, 0.15), (1.0 - stud) * dust * 0.35);
  s.rough = 0.8 - stud * 0.15;
  s.height = stud * 0.0025;
  return s;
}`})}function Y3(){return Pt({key:"roof",surface:`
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
}`})}function ba(e=new Mt(.28,.14,.07),o="timber"){return Pt({key:o,physical:!0,uniforms:{uTone:{value:e}},surface:`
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
    float bottom = ${gt(St+un)} + (-vPSeed > .85 ? .90 : .10);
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
}`})}function dr(e,o){return Pt({key:o,uniforms:{uIron:{value:e}},surface:`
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
}`})}function X3(){return Pt({key:"glass",physical:!0,surface:`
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
}`})}function Z3(){const e=Pt({key:"awning",surface:`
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
}`});return e.side=No,e}function _c(e="leaves",o=.55){const t=Pt({key:e,translucency:!0,uniforms:{uLeafRough:{value:o}},vertexBegin:`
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
}`});return t.side=No,t}function Ka(e=new Mt(.2,.15,.11),o="bark"){return Pt({key:o,uniforms:{uBark:{value:e}},surface:`
uniform vec3 uBark;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float n = fbm3(vec3(wp.x * 9.0, wp.y * 2.0, wp.z * 9.0));
  float f = vnoise(wp * 30.0);
  s.albedo = uBark * (0.65 + 0.6 * n);
  s.rough = 0.9;
  s.height = n * 0.006 + f * 0.0015;
  return s;
}`})}function K3(){return Pt({key:"pot",surface:`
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
}`})}function Ja(e=null,o=new Mt(.78,.78,.74),t="ceramic"){return Pt({key:t,physical:!0,params:e?{map:e}:{},uniforms:{uCer:{value:o}},surface:`
uniform vec3 uCer;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = uCer * (0.95 + 0.08 * fbm3(wp * 5.0));
  s.rough = 0.3;
  s.clear = 0.9; s.ccRough = 0.08;
  return s;
}`})}function J3(){return Pt({key:"coping",surface:`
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
}`})}function Q3(){return Pt({key:"brass",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  s.albedo = vec3(0.62,0.37,0.11);
  s.metal = 0.63;
  s.rough = 0.32 + 0.1 * vnoise(wp * 70.0);
  return s;
}`})}function th(){return Pt({key:"foliagecore",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  float clump = fbm3(wp * 6.0);
  float blade = vnoise(wp * vec3(38.0,65.0,38.0));
  float detail = smoothstep(0.32,0.76,0.65 * blade + 0.35 * clump);
  s.albedo = mix(vec3(0.009,0.024,0.005),vec3(0.074,0.18,0.029),detail);
  s.height = 0.009 * detail + 0.02 * clump;
  s.rough = 0.88;
  return s;
}`})}function eh(){return Pt({key:"steel",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = vec3(0.56, 0.57, 0.58);
  s.metal = 1.0;
  s.rough = 0.28 + 0.1 * vnoise(wp * 40.0);
  return s;
}`})}function oh({centre:e,depths:o,steps:t}){return Pt({key:"water",uniforms:{uBasin:{value:new Do(...e,...o)},uFlight:{value:t?new Do(...t.start,...t.forward):new Do},uBend:{value:new n0(...(t==null?void 0:t.bend)??[0,0],t!=null&&t.bend?2:t?1:0)}},physical:!0,surface:`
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
}`})}function nh(){return Pt({key:"pooltile",physical:!0,surface:`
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
}`})}function pi(e=6){return Pt({key:"lanternglass",uniforms:{uGlow:{value:e}},surface:`
uniform float uGlow;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = vec3(0.6, 0.5, 0.35);
  s.rough = 0.15;
  s.emissive = vec3(1.0, 0.62, 0.28) * uGlow * (0.94 + 0.06 * sin(uTime * 7.0 + wp.x * 3.0));
  return s;
}`})}function sh(){const e=Pt({key:"lanternpane",transparent:!0,surface:`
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
}`});return e.transparent=!0,e.depthWrite=!1,e.side=No,e}function Vs(e,o){return Pt({key:o,uniforms:{uCloth:{value:e}},surface:`
uniform vec3 uCloth;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float weave = sin(uv.x * 900.0) * sin(uv.y * 900.0);
  s.albedo = uCloth * (0.9 + 0.1 * fbm3(wp * 4.0));
  s.rough = 0.9;
  s.height = weave * 0.0002;
  return s;
}`})}function ah(){return Pt({key:"coir",surface:`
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
  vec2 rel = wp.xz - vec2(${gt(kt.ox)},${gt(kt.oz)});
  vec2 axis = vec2(${gt(kt.ax)},${gt(kt.az)});
  float across = dot(rel, vec2(-axis.y,axis.x));
  float mid = across > 0. ? ${gt(M1.find(e=>e.side>0).bays[1])}
                          : ${gt(M1.find(e=>e.side<0).bays[1])};
  vec2 matP = vec2(dot(rel,axis)-mid,abs(across)-${gt(Lt+.515)});
  float aa = max(pfwidth(matP),.001);
  if (wn.y > .9 && abs(wp.y - ${gt(St+un+.019)}) < .002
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
}`})}function ch(){return Pt({key:"soilmound",surface:`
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
}`})}function rh(e,o,t){const n=e.painted,s=e.ironBlack,a=e.timberDark;t(e.ironGreen,33.11,33.44,.203,.41,1.53,1.89),t(s,33.15,33.4,.193,.21,1.76,1.8),t(e.ironGreen,33.09,33.46,.182,.42,1.883,1.92),t(e.brass,33.24,33.29,.193,.21,1.615,1.65),S1(o(n),Array.from({length:25},(v,m)=>{const u=-5.22+m*.052,i=2.98-.4*(u+4.6)**2;return[[11.72,2.69,u],[11.72,i,u],[11.36,i,u],[11.36,2.69,u]]}));for(let v=0;v<12;v++){const m=-5.074+v*.079;t(a,11.51,11.55,m,m+.075,.805,2.73)}t(e.brass,11.45,11.53,-4.4,-4.25,1.72,1.756);for(const v of[-5.66,-3.39]){t(n,11.65,11.78,v-.63,v+.63,4,5.92),t(a,11.63,11.66,v-.5,v+.5,4.1,5.72);for(let m=0;m<24;m++)t(a,11.592,11.633,v-.48,v+.48,4.11+m*.066,4.161+m*.066);t(n,11.55,11.79,v-.66,v+.66,5.73,5.85)}function c(v,m,u,i,f,h,x){const b=v-u/2,w=v+u/2,g=(S,p,y,k,P,D,q)=>t(S,p,y,m+(h>0?k:-P),m+(h>0?P:-k),i+D,i+q),z=x==="gate";z||g(e.glass,b,w,0,.035,0,f);for(const S of[b-.06,w])g(n,S,S+.06,-.012,z?.11:.122,-.04,f+.065);if(g(n,b-.09,w+.09,0,.11,f,f+.085),g(e.terracotta,b-.08,w+.08,0,.14,-.04,0),x==="grille"){for(let S=b;S<=w;S+=.106)g(s,S,S+.016,.118,.134,0,f);for(const S of[0,.19,f*.53,f-.18,f-.025])g(s,b,w,.104,.126,S,S+.024);for(const S of[b,w-.032])g(s,S,S+.032,.035,.14,0,f);g(a,v-.024,v+.024,.034,.06,0,f);return}const M=Math.ceil(u/.088);for(let S=0;S<M;S++){const p=b+S*u/M;g(S%5===1?e.timberBench:a,p,p+u/M-.003,.034,.063,.01,f)}for(const S of[b,v-.024,w-.048])g(a,S,S+.048,.06,.081,0,f);if(z){for(const S of[.01,f-.13])g(a,b,w,.064,.085,S,S+.112);g(e.brass,w-.14,w-.084,.064,.108,.89,1.04),g(e.steel,w-.22,w-.085,.106,.135,.96,.985)}else for(let S=.07;S<f-.06;S+=.06)g(a,b+.04,w-.04,.061,.09,S,S+.039)}c(12.43,-1.96,.89,.78,2.1,1,"gate"),c(6.5,3.58,.94,.77,1.92,-1,"gate"),c(19.7,4.54,1.54,.65,2,-1,"gate"),c(25.515,1.14,1,.57,2.1,-1,"gate"),c(29.245,1.92,1.05,.87,2.09,-1,"gate"),c(32.49,.61,.83,.57,2.1,-1,"gate");for(const[v,m,u]of[[14.91,-1.8,1.27],[18.42,-1.5,1.34],[25.37,-1.49,1.56],[28.18,-1.49,1.14],[33,-2.27,1.14]])c(v,m,u,1.58,1.55,1,"grille");for(const[v,m,u]of[[12.63,-1.8,1.07],[15,-1.8,1.26],[19.45,-1.5,.91],[24.9,-1.49,1.3],[28.14,-1.49,1.18],[31.35,-1.8,.97]])c(v,m,u,4.19,1.56,1,"shutter");for(const[v,m]of[[17,4.79],[21.8,4.79],[26,3.14],[30.7,.99]])c(v,m,1.38,4.05,1.63,-1,"shutter");for(const[v,m,u]of[[11.69,16.3,-1.8],[16.3,29.54,-1.49],[29.54,32,-1.8],[32,34.2,-2.27]])t(n,v,m,u-.22,u+.108,6.18,6.36),t(n,v,m,u-.16,u+.045,6.36,6.47);t(n,11.76,13.12,-1.82,-1.36,2.99,3.09);for(const v of[11.87,12.91])t(a,v,v+.078,-1.8,-1.38,2.89,2.99);t(e.awning,14.1,15.68,-1.81,-1.28,3.19,3.235),t(e.awning,14.1,15.68,-1.31,-1.28,3.06,3.2);for(const v of[29.55,31.97]){const m=v<31;t(n,m?v-.03:32,m?29.68:32.18,-1.9,-1.635,.32,1.15),t(n,m?v:32,m?29.68:v+.17,-1.86,-1.67,1.15,3.2),t(n,v-.03,v+.2,-1.9,-1.64,1.57,1.606)}S1(o(n),Array.from({length:43},(v,m)=>{const u=Math.cos(Math.PI*(1-m/42)),i=30.845+1.155*u,f=3.12-.63*(1-Math.sqrt(1-u*u));return[[i,f,-2.08],[i,3.15,-2.08],[i,3.15,-1.765],[i,f,-1.765]]})),t(e.soil,27.25,27.94,.875,1.035,.82,.961),t(n,27.19,28,.832,.875,.42,.998);for(const v of[27.19,27.94])t(n,v,v+.06,.875,1.035,.42,.998);for(const[v,m]of[[24.24,25.01],[26.02,28.42],[29.84,32.04]])t(n,v,m,.947,1.08,.41,.91),t(n,v,m,.932,1.08,.91,.938);t(n,31.41,31.91,-3.501,-3.48,1.04,1.42),t(e.steel,31.45,31.87,-3.481,-3.474,1.08,1.385),t(s,31.95,32.02,-1.88,-1.21,2.95,3.006),t(s,31.85,32.09,-1.46,-1.2,2.86,2.95),t(e.lanternPane,31.88,32.06,-1.43,-1.22,2.59,2.86),t(s,31.855,32.08,-1.45,-1.19,2.54,2.59);for(const v of[31.86,32.056])for(const m of[-1.44,-1.226])t(s,v,v+.02,m,m+.02,2.58,2.89);const l=dr(new Mt(.19,.082,.054),"eva-oxide");l.name="oxidised-iron";const r=j3();r.name="cast-lid";const d=o(r);for(let v=0;v<48;v++){let m=function(f,h){const x=29.99+Math.cos(f)*.192;return[x,be(x)+h,-.63+Math.sin(f)*.192]};const u=v*Math.PI/24,i=(v+1)*Math.PI/24;for(const f of[1,-1]){const h=f>0?.004:-.01,x=[0,f,0],b=d.vertex([29.99,be(29.99)+h,-.63],x,0,0),w=g=>d.vertex(m(g,h),x,.192*Math.cos(g),.192*Math.sin(g));d.tri(b,w(f>0?i:u),w(f>0?u:i))}d.quad(m(u,-.01),m(u,.004),m(i,.004),m(i,-.01))}for(const[v,m,u]of[[0,9.79,-1.06],[0,y1,1.06],[Nn[1],5.95,1.06],[7.05,18.9,1.06],[20.5,24.24,1.06]])for(let i=v;i<m;i+=.54){const f=Math.min(m,i+.54);t(n,i,f,u-.06,u+.06,.21,be(i)+.114),t(n,i,f,u-.049,u+.049,be(i)+.112,be(i)+.124)}for(const v of[.45,26.08]){const m=be(v);for(let u=0;u<57;u++)t(l,v-.055,v+.055,-1+u*.035,-.982+u*.035,m-.004,m+.007);for(const u of[v-.066,v+.055])t(l,u,u+.011,-1,1,m-.008,m+.008)}for(const[v,m,u]of[[2.6,-1.9,.63],[2.2,-2.7,.57],[31.92,.24,.29],[30.7,-.08,.26]]){const i=be(v)+(v<4?.075:.007);t(l,v-u/2,v+u/2,m-u*.42,m+u*.42,i-.03,i),t(l,v-u*.46,v+u*.46,m-u*.38,m+u*.38,i,i+.004);for(let f=-5;f<=5;f++){const h=v+f*u*.075;t(l,h-.004,h+.004,m-u*.34,m+u*.34,i+.004,i+.006)}}for(const[v,m]of[[9.77,-1.58],[2.2,-3.35],[1.8,-1.76]]){const u=be(v),i=v===1.8?2.83:.61;if(t(e.ironGreen,v-.065,v+.065,m-.065,m+.065,u,u+i),t(e.lanternPane,v-.11,v+.11,m-.11,m+.11,u+i-.16,u+i+.042),t(s,v-.133,v+.133,m-.133,m+.133,u+i+.04,u+i+.086),i>1){for(let f=0;f<9;f++){const h=.18-.017*f;t(s,v-h,v+h,m-h,m+h,u+i+.086+f*.02,u+i+.106+f*.02)}t(e.steel,v-.16,v+.16,m-.02,m+.086,u+2.28,u+2.39)}}}const R2=()=>Pt({key:"eva-pressed-clay",surface:Kl+`
PS pilotSurface(vec3 wp,vec2 uv,vec3 n){
  PS s=newPS();
  vec2 p=uv-vec2(${gt(le.end)},0.);
  float fw=max(.0004,pfwidth(p));
  float face=floor(vPSeed+.5);
  bool porch=face==${gt(le.face.porch)};
  bool tread=face==${gt(le.face.tread)};
  float approach=smoothstep(${gt(le.blendStart)},${gt(le.end)},uv.x);
  float pitch=(porch||tread)?${gt(le.porch.pitch)}:${gt(le.clay.pitch)};
  if(!porch&&!tread) p=evaGrid(p,approach);
  Tile t=tileLattice(p,vec2(pitch),0.);
  float id=hash21(t.id);
  float fine=vnoise2(p*184.);
  float mottle=fbm2(p*4.2+id*12.);
  float joint=(porch||tread)?${gt(le.porch.halfJoint)}:mix(${gt(le.clay.halfJoint)},${gt(le.ramp.halfJoint)},approach);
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
  }else if(!tread && abs(uv.y)>${gt(le.clay.halfBand)} && (abs(uv.y)<=1. || (uv.x>=29.54 && uv.x<=30.82 && uv.y< -1.))){
    s.albedo=mix(mortar*(.64+.52*fine),s.albedo,approach);s.height=.002*fine;
  }
  s.ao=1.-.38*smoothstep(.84,1.,abs(uv.y))*(1.-step(1.001,abs(uv.y)));
  s.rough=.91-.24*clay+.09*mottle;
  return s;
}`}),_2=()=>Pt({key:"eva-lime",surface:`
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
}`}),Lr=()=>Pt({key:"eva-earth",surface:`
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
}`});function ih(e,o=1,t=!0){const n=new co;n.name="W2",n.position.set(He.ox,0,He.oz),n.rotation.y=Math.atan2(-He.az,He.ax);const s=R2(),a=_2(),c=Lr(),l=new Map;function r(p){return l.has(p)||l.set(p,new It),l.get(p)}function d(p,y,k,P,D,q,A){r(p).box(y,q,P,k,A,D)}function v(p,y,k,P,D,q=0,A=!1){const T=[y,...R1.filter(R=>R>y&&R<k),k];function E(R,W){return[R,be(R)+q,W+(A?Ro(R):0)]}for(let R=1;R<T.length;R++){const W=T[R-1],G=T[R];r(p).quadUV(E(W,P),E(W,D),E(G,D),E(G,P),[W,P],[W,D],[G,D],[G,P])}}let m=0;for(const p of le.drains)v(s,m,p-le.drainHalfWidth,-1,1),v(e.ironBlack,p-le.drainHalfWidth,p+le.drainHalfWidth,-1,1),m=p+le.drainHalfWidth;v(s,m,Le,-1,1,0,!0);const u=p=>{const[y,k]=wt(He,...s0(jo,le.ramp.end,-p));return[y,.5,k]};r(s).quadUV([Le,be(Le),Ro(Le)-1],[Le,be(Le),Ro(Le)+1],u(1.05),u(-1.05),[Le,-1],[Le,1],[Le+le.gate-le.ramp.end,1.05],[Le+le.gate-le.ramp.end,-1.05]),v(e.lawn,0,9.9,-6,-1,.07);for(const[p,y,k]of[[0,y1,3.6],[Nn[1],5.95,3.6],[7.05,15.19,3.6],[15.19,18.9,4.63],[20.5,24.24,4.63]])v(c,p,y,1,k,.06);for(const[p,y,k]of[[5.95,7.05,3.6],[18.9,20.5,4.63]]){v(s,p,y,1,k);for(const P of[p-.11,y])d(a,P,P+.11,1.1,k,.25,be(P)+.115)}v(s,20.78,23.61,-1.5,-1),v(s,11.45,16.3,-1.82,-1),v(s,9.9,11.45,-5.15,-1),d(a,9.79,9.9,-6,-1,.26,be(9.9)+.12),v(c,9.9,11.45,-6,-5.15,.06),d(a,9.9,11.45,-5.25,-5.15,.26,.918),v(s,24.24,29.5,1,1.24),d(a,24.32,28.55,1.21,3.24,.3,.67);function i(p,y,k,P,D=2){d(a,p,y,k,P,0,be((p+y)/2)+D)}i(2.9,3.12,3.6,10.1);for(const p of[6.5,10.84,15.19])i(p,p+.19,3.71,10.4,1.86);i(2.9,6.025,3.49,3.71),i(6.975,15.19,3.49,3.71),i(15.19,15.41,3.6,4.72),i(15.19,18.9,4.51,4.73),i(20.5,24.25,4.51,4.73),d(e.timber,6.025,6.975,3.58,3.67,.73,2.69),d(e.timber,18.9,20.5,4.54,4.65,.6,2.68),i(11.66,11.86,-6.35,-1.801,5.7),i(11.45,11.69,-6.2,-5.075),i(11.45,11.69,-4.125,-1.78),d(e.timber,11.54,11.64,-5.075,-4.125,.8,2.75),i(11.69,11.92,-3.52,-1.8,5.68),i(12.94,16.3,-3.52,-1.8,5.68),d(e.timberDark,11.92,12.94,-3.52,-1.96,.72,2.91),d(a,11.92,12.94,-3.52,-1.8,2.91,6.45),d(e.terracotta,11.92,12.94,-2,-1.77,.56,.78),i(16.3,20.78,-3.51,-1.5,5.65),i(23.61,29.54,-3.51,-1.49,5.72),d(a,20.78,23.61,-3.52,-1.49,3.66,6.31);for(const[p,y]of[[16.3,20.78],[23.61,29.54]]){d(e.painted,p,y,-1.5,-1,0,be(p)+.29);const P=be(p)+.29;d(c,p+.066,y-.066,-1.5+.01,-1.078,P,P+.022),d(a,p,y,-1.078,-.992,P,P+.067);for(const D of[p,y-.066])d(a,D,D+.066,-1.5,-1.078,P,P+.067)}i(29.54,29.68,-3.51,-1.8,5.77),i(32,34.2,-3.51,-2.27,5.77),d(a,29.68,32,-3.51,-1.8,3.13,6.31);function f(p,y,k,P,D,q,A=le.face.tread){const T=r(e.terracotta),E=[[p,q,k],[p,q,P],[y,q,P],[y,q,k]],R=E.map(([G,,_])=>[G,D,_]);T.quad(R[3],R[2],R[1],R[0]);for(let G=0;G<4;G++){const _=(G+1)%4;T.quad(R[G],R[_],E[_],E[G])}const W=r(s);W.seed=A,W.quadUV([p,q,k],[p,q,P],[y,q,P],[y,q,k],[p,k],[p,P],[y,P],[y,k]),W.seed=le.face.lane}f(29.68,32,-3.51,-1.8,.3,.82,le.face.porch),d(e.painted,29.68,30.82,-1.8,-1.25,.3,.68),d(e.painted,29.68,30.82,-1.8,-1.57,.68,.804),f(29.68,30.82,-1.57,-1.235,.68,.696),f(29.68,30.82,-1.8,-1.56,.804,.82);const h=(p,y)=>[p,be(p)+y,Ro(p)-1],x=(p,y)=>[[30.82,y,-1.8],h(30.82,p),h(32,p),[32,y,-1.8]];po(r(e.painted),x(0,.805),0,.32);const b=L3();b.name="porch-mat",po(r(b),x(.015,.82),.015);for(const[p,y,k]of[[29.54,29.68,-1.81],[29.68,30.82,-1.25]]){const P=(q,A)=>[q,be(q),A],D=q=>Ro(q)-1;r(s).quadUV(P(p,k),P(p,D(p)),P(y,D(y)),P(y,k),[p,k-Ro(p)],[p,-1],[y,-1],[y,k-Ro(y)])}function w(p,y,k,P,D,q){const A=(T,E)=>[T,be(T)+D,E];po(r(q),[A(p,P),A(p,Ro(p)-1-k),A(y,Ro(y)-1-k),A(y,P)],0,.25)}const g=34.18,z=(p,y)=>[p,be(p)+.19,y];w(32.08,g-.08,0,-2.27,.17,a),po(r(c),[z(32.08,-2.27),z(32.08,Ro(32.08)-1.081),z(g-.08,Ro(g-.08)-1.081),z(g-.08,-2.27)],.02);for(const p of[32,g-.08])w(p,p+.08,0,-2.27,.24,a);const M=(p,y)=>[p,be(p)+.24,Ro(p)-1-y];po(r(a),[M(32.08,.081),M(32.08,0),M(g-.08,0),M(g-.08,.081)],.07),w(g,Le,0,-1.96,.17,a),i(34.18,Le,-2.32,-1.91,2.27);const S=Le-32.94;r(a).obox(32.94+S/2,.85,.985,-.1724,S*1.024,1,0,2.78),v(s,29.5,Le,1,1.5,0,!0),i(24.24,25.01,1.04,1.23,2.08),i(26.02,28.65,1.04,1.23,2.08),i(24.24,24.44,1.23,3.43,2.08),i(24.24,28.65,3.14,3.43,5.68),d(e.timberDark,25.01,26.02,1.14,1.24,.5,2.68),S1(r(e.painted),Array.from({length:31},(p,y)=>{const k=24.82+y*.047,P=2.91-.31*(k-25.5)**2;return[[k,2.66,.98],[k,P,.98],[k,P,1.32],[k,2.66,1.32]]}));for(const p of[24.9,26.02])d(a,p,p+.11,.986,1.31,.32,2.69);for(const[p,y]of[[24.24,24.9],[26.13,28.42]])d(a,p,y,1.006,1.262,2.61,2.716);d(a,24.207,24.47,1.262,3.19,2.61,2.716),i(29.84,32.04,.99,3.43,5.68),d(a,28.65,29.84,1.04,3.42,3.01,6.26),d(e.timberDark,28.65,29.84,1.92,3.42,.45,3.01),d(e.painted,28.65,29.84,.93,1.96,.45,.71),d(e.painted,28.65,29.84,1.22,1.96,.71,.87),d(a,28.42,28.65,1.04,3.43,.42,6.26),d(e.timberDark,32.04,32.94,.61,3.42,.45,2.7),d(a,32.04,32.94,.46,3.42,2.7,6.26),d(e.terracotta,32.04,32.94,.43,.66,.4,.57),d(a,31.91,32.04,.46,1.02,.31,6.26),d(a,32.94,33.05,.44,1.03,.31,6.26),f(28.65,29.84,.918,1.23,.71,.725),f(28.65,29.84,1.216,1.96,.87,.885),rh(e,r,d),t&&E2(r,e,o);for(const[p,y]of l){const k=new Ht(y.build(),p);k.name=p===s?"W2-clay":p===a?"W2-lime":p===c?"W2-earth":"W2-"+(Object.keys(e).find(P=>e[P]===p)??(p.name||"leaves")),k.castShadow=k.receiveShadow=!0,n.add(k)}return n}function lh(e,o){const t=new co;t.name="W2-planting",t.position.set(He.ox,0,He.oz),t.rotation.y=Math.atan2(-He.az,He.ax);const n=new Map;E2(c=>(n.has(c)||n.set(c,new It),n.get(c)),e,o);const s=new Set(Object.values(e)),a=Array.from(n,([c,l])=>{const r=new Ht(l.build(),c);return r.name="W2-"+(Object.keys(e).find(d=>e[d]===c)??"leaves"),r.castShadow=r.receiveShadow=!0,t.add(r),r});return n.clear(),t.userData.dispose=()=>{t.removeFromParent();for(const c of a)c.geometry.dispose(),s.has(c.material)||c.material.dispose()},t}function Wc(e,o,t,n,s,a=s*.86){const[c,l]=s0(o,t,n);return{id:e,x:c,z:l,angle:Math.atan2(o.az,o.ax),along:s,across:a}}const{along:ya,across:Ma}=so.pebbleMat,W2={id:"B0",lanes:Oo,rectangles:wo,mats:[Wc("walkway",kt,(ya[0]+ya[1])/2,(Ma[0]+Ma[1])/2,(ya[1]-ya[0])/2,(Ma[1]-Ma[0])/2),Wc("inner",De,4.85,0,.76),Wc("miguel",Fe,4.9,0,.8)]};function Cc(e){return{value:new Do(e.ox,e.oz,e.ax,e.az)}}function hh(e){const o=X5(e);return{...o.uniforms,uElenaGrid:o.segment("B0","elena-north",0),uCervantesRise:o.segment("B0","cervantes",2),uEva:Cc(jo),uSouth:Cc(Ve),uGateway:Cc(je),uDeck:{value:new Do(Kt.x0,Kt.x1,Kt.z0,Kt.z1)}}}function Ss(e,o){const t=e.map(s=>s[0]),n=e.map(s=>s[1]);return{x0:Math.min(...t)-o,x1:Math.max(...t)+o,z0:Math.min(...n)-o,z1:Math.max(...n)+o}}function C2(e){return Ss(e.flatMap(({x0:o,x1:t,z0:n,z1:s})=>[[o,n],[t,s]]),0)}const Hn={cervantes:Er(0),west:se(2,0),eva:Pn(0),east:Pn(Le),south:Cn(0,0),alberto:se(a1,0)},Ts=[{id:"B0",bounds:_1,joins:["cervantes","east","south","alberto"],surface:W2},{id:"E1",bounds:Ss([Hn.alberto,se(p1,0)],6),joins:["alberto"]},{id:"W1",bounds:Ss([Hn.west,Hn.cervantes,se(29,-2)],4),joins:["west","cervantes"]},{id:"D2",bounds:Ss([Is(-2,-2),Is(-2,10.5),Is(53,-2),Is(53,10.5),Hn.west,Hn.eva],3),joins:["west","eva"]},{id:"W2",bounds:Ss([Hn.eva,Hn.east],4),joins:["eva","east"]},{id:"MP2",bounds:Ss(m1.flatMap(({a:e,b:o,l:t,r:n,t:s,s:a})=>[Cn(e,t),Cn(e,s),Cn(o,n),Cn(o,a)]),4),joins:["south"]}],L1=C2(Ts.map(e=>e.bounds)),fh={x0:-245,x1:-75,z0:-35,z1:135},L2=C2([fh,P5,Ss([[L1.x0,L1.z0],[L1.x1,L1.z1]],12)]),dh=Ts.flatMap(e=>e.surface?[e.surface]:[]);function uh(e,o,t){const n=[{id:"W1",build:()=>d3(o,t)},{id:"W2",build:()=>lh(o,t)}],s=new Set(Ts.map(c=>c.id));if(s.size!==Ts.length)throw Error("Duplicate section ID");for(const[c,[l,r]]of Object.entries(Hn)){const d=Ts.filter(v=>v.joins.includes(c));if(d.length!==2||d.some(({bounds:v})=>l<v.x0||l>v.x1||r<v.z0||r>v.z1))throw Error("Unpaired or uncovered join "+c)}const a=n.map(({id:c,build:l})=>{if(!s.delete(c))throw Error("Unknown or duplicate garden "+c);const r=Ts.find(u=>u.id===c).bounds;let d;function v(){d==null||d.userData.dispose(),d=void 0}function m(u,i,f){const h=Math.hypot(Math.max(0,r.x0-u,u-r.x1),Math.max(0,r.z0-i,i-r.z1));if(!d&&h<=26)d=l(),e.add(d),d.updateWorldMatrix(!0,!0);else if(d&&h>(f?26:32))v();else return!1;return!0}return{update:m,release:v}});return{update(c,l,r=!1){let d=!1;for(const v of a)v.update(c,l,r)&&(d=!0);return d},dispose(){for(const c of a)c.release()}}}function ph(){const e=Br.shadowmap_pars_fragment;if(e.includes("PILOT_PCSS"))return;const o=`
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
	}`,t)+3;Br.shadowmap_pars_fragment=e.slice(0,t)+o+e.slice(t+16,n)+`
#endif
`+e.slice(n)}function mh(e,o,t,n){const s=n??L1,a=n??L2,c=new n0((s.x0+s.x1)/2,2,(s.z0+s.z1)/2);e.target.position.copy(c),e.target.updateMatrixWorld();const l=c.clone().addScaledVector(o,200);e.position.copy(l),e.updateMatrixWorld();const r=e.shadow.camera;r.position.copy(l),r.lookAt(c),r.updateMatrixWorld(!0);const d=r.matrixWorldInverse.copy(r.matrixWorld).invert(),v=n?[n]:Ts.map(k=>k.bounds);let m=1/0,u=-1/0,i=1/0,f=-1/0;const h=new n0;for(const k of v)for(const P of[k.x0-3,k.x1+3])for(const D of[k.z0-3,k.z1+3])for(const q of[n?-4:-.5,8])h.set(P,q,D).applyMatrix4(d),m=Math.min(m,h.x),u=Math.max(u,h.x),i=Math.min(i,h.y),f=Math.max(f,h.y);let x=1/0,b=-1/0;for(const k of[a.x0,a.x1])for(const P of[a.z0,a.z1])for(const D of[n?-4:-1,14])h.set(k,D,P).applyMatrix4(d),x=Math.min(x,-h.z),b=Math.max(b,-h.z);r.left=m,r.right=u,r.bottom=i,r.top=f,r.near=Math.max(.5,x-5),r.far=b+5,r.updateProjectionMatrix();const w=u-m,g=f-i,z=t/Math.max(w,g),M=Math.min(t,Math.max(256,Math.ceil(w*z/64)*64)),S=Math.min(t,Math.max(256,Math.ceil(g*z/64)*64));e.shadow.mapSize.set(M,S),e.shadow.map&&(e.shadow.map.dispose(),e.shadow.map=null);const p=r.far-r.near,y=Math.max(w,g)/t;return e.shadow.bias=-.05/p,e.shadow.normalBias=y*2.6,e.shadow.radius=1,Ut.uPcss.value.set(p,y,2*Math.tan(.265*Math.PI/180),14),{range:p,texelM:y}}const mi="villacana-pilot-settings-v2";class vi{constructor(o={}){rt(this,"value");rt(this,"listeners",[]);let t={};try{t=JSON.parse(localStorage.getItem(mi)??"{}")}catch{}this.value={...oi,...t,...o},this.value.quality in Qn||(this.value.quality=oi.quality)}set(o,t){if(this.value[o]!==t){this.value[o]=t;try{localStorage.setItem(mi,JSON.stringify(this.value))}catch{}for(const n of this.listeners)n(this.value,o)}}on(o){this.listeners.push(o)}static defaultQuality(o){return o?"performance":"balanced"}}async function vh(){const{scene:e}=await new il().loadAsync($l("/models/plants/banana.glb"));return e.name="miguel-banana-1",e.position.set(es.x,es.soil-.012,es.z),e.rotation.y=es.turn*Math.PI/180,e.traverse(o=>{var s;if(!(o instanceof Ht))return;const t=o.material,n=t.name==="banana-leaf";o.material=Pt({key:t.name,params:{side:No,map:t.map,alphaTest:t.alphaTest},translucency:n,alphaTest:t.alphaTest,uniforms:{uAtlas:{value:t.map},uGlow:{value:t.emissiveMap??t.map}},surface:`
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
}`}),o.castShadow=o.receiveShadow=!0,(s=t.normalMap)==null||s.dispose(),o.material.addEventListener("dispose",()=>{var a;return(a=t.emissiveMap)==null?void 0:a.dispose()}),t.dispose()}),e}const j1=29.04,Rs=Vt(ao.lane.to,[ao.lane.to[0]-ao.lane.from[0],ao.lane.to[1]-ao.lane.from[1]]),j2=.0101,hn=.742,gh=(e,o)=>s0(Rs,-e+j2*o,o);function wh(e,o){if(Math.abs(e-Rs.ox)>2.1||Math.abs(o-Rs.oz)>2.1)return!1;const[t,n]=wt(Rs,e,o),s=-t+j2*n;return Math.abs(n)>=1.43||Math.abs(s)>=1.43?!1:s<-.705||s>.705&&Math.abs(n)>.705}function xh(e){const o=(t,n,s,a)=>{const c=a.map(([l,r])=>gh(l,n*r));n<0&&c.reverse(),t.horizontal(c,s);for(let l=0;l<c.length;l++){const[r,d]=c[l],[v,m]=c[(l+1)%c.length];t.quad([r,-.012,d],[v,-.012,m],[v,s,m],[r,s,d])}};for(const t of[1,-1]){const n=t>0,s=n?5.91:1.67,a=n?7.34:1.81,c=hn,l=.886,r=l-.006;o(e.painted,t,n?.5:.208,[[c,c],[s,c],[s,l],[l,l],[l,a],[c,a]]),n?o(e.coir,t,.385,[[r,r],[s,r],[s,2.09],[1.93,2.09],[1.93,a],[r,a]]):o(e.coir,t,.138,[[r,r],[s,r],[s,a],[r,a]])}}function bh(e){const[,o,t]=Oo.find(l=>l.id==="cervantes").pts,n=Vt(o,[t[0]-o[0],t[1]-o[1]]),s=(l,r,d,v,m,u,i)=>{const[f,h,x,b]=ke(n,r,d,-m,-v),w=([g,z],M)=>[g,M,z];l.quad(w(b,u),w(x,u),w(x,i),w(b,i)),l.quad(w(h,u),w(f,u),w(f,i),w(h,i)),l.horizontal([f,h,x,b],i)};s(e.stucco,.9,6,1.9,2.16,-.02,1.85),s(e.painted,.91,5.99,1.87,2.19,1.85,1.91),Ho(e.painted,n,1.85,.91,5.99,-1.9,-1.87),Ho(e.painted,n,1.85,.91,5.99,-2.19,-2.16),s(e.painted,.9,6,1.93,2.13,1.91,1.97),s(e.painted,1.8,5.1,.75,.87,0,.2);const[a,c]=s0(n,3.45,-1.385);e.coir.obox(a,c,n.ax,n.az,4.55,1.045,-.01,.138)}function yh(e){const o=new It,t=(a,c,l,r,d,v)=>{const[m,u]=s0(Rs,-(a+c)/2,(l+r)/2);o.obox(m,u,Rs.ax,Rs.az,c-a,r-l,d,v)};o.seed=-1,t(.768,1.205,-hn,hn,-.006,.0015),o.seed=0,t(.9,1.06,-hn,hn,.0015,.003),o.seed=1,t(.9,.914,-hn,hn,.003,.006),t(1.046,1.06,-hn,hn,.003,.006);for(let a=0;a<=49;a++){const c=(a-24.5)*.03;t(.914,1.046,Math.max(-hn,c-.008),Math.min(hn,c+.008),.003,.006)}const n=Pt({key:"elena-corner-drain",surface:`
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
}`}),s=new Ht(o.build(),n);s.name="elena-corner-drain",s.receiveShadow=!0,e.add(s)}function Ho(e,o,t,n,s,a,c){e.horizontal(ke(o,n,s,a,c),t,!1)}function Mh(e){const{from:o,to:t}=ao.lane,n=Vt(o,[t[0]-o[0],t[1]-o[1]]),s=(S,p,y,k,P,D,q)=>{const[A,T]=s0(n,(p+y)/2,(k+P)/2);S.obox(A,T,n.ax,n.az,y-p,P-k,D,q)},a=(S,p,y,[k,P,D,q],[A,T,E,R])=>{s(S,k,P,D,q,p,y),k<A&&Ho(S,n,p,k,A,D,q),T<P&&Ho(S,n,p,T,P,D,q),D<E&&Ho(S,n,p,A,T,D,E),R<q&&Ho(S,n,p,A,T,R,q)};s(e.stucco,19.46,19.68,-2.15,-.935,-.02,1.89),a(e.painted,1.89,1.96,[19.43,19.71,-2.19,-.915],[19.46,19.68,-2.15,-.935]);const{sill:c,height:l,width:r}=ao.gardenWindow,d=-1.5-r/2,v=-1.5+r/2,m=c+l;s(e.timberDark,19.675,19.715,d,v,c,m);for(let S=0;S<24;S++){const p=c+S*l/24;s(e.timberDark,19.713,19.73,d+.025,v-.025,p,p+l/24-.007),S>0&&Ho(e.timberDark,n,p,19.715,19.73,d+.025,v-.025)}s(e.painted,19.66,19.84,d-.045,v+.045,c-.075,c-.021),Ho(e.painted,n,c-.075,19.68,19.84,d-.045,v+.045),a(e.terra,c-.021,c+.005,[19.66,19.855,d-.053,v+.053],[19.66,19.84,d-.045,v+.045]);for(let S=0;S<=6;S++){const p=d+.02+S*(r-.04)/6;s(e.ironG,19.782,19.802,p-.009,p+.009,c,m)}for(const S of[c+.05,m-.055]){s(e.ironG,19.798,19.822,d,v,S,S+.023);for(const p of[d+.02,v-.02])s(e.ironG,19.672,19.8,p-.012,p+.012,S,S+.023)}const u=s0(n,18.55,1.16),i=s0(n,19.55,.819),f=i[0]-u[0],h=i[1]-u[1],x=Math.hypot(f,h);e.painted.obox((u[0]+i[0])/2,(u[1]+i[1])/2,f/x,h/x,x,.119,0,.202),s(e.painted,19.985,20.099,.826,1.11,0,.201),s(e.painted,19.95,20.431,1.043,1.43,1.679,1.741),Ho(e.painted,n,1.679,19.95,20.431,1.043,1.43),s(e.ironB,19.73,19.83,1.36,1.406,2.12,2.435),s(e.ironB,19.76,19.8,.947,1.377,2.364,2.395);const b=(S,p,y,k,P)=>s(S,19.78-p,19.78+p,.954-k,.954+k,y,P);b(e.ironB,.081,2.04,.081,2.066),b(e.ironB,.129,2.292,.129,2.316),b(e.ironB,.032,2.36,.032,2.431);const w=(S,p,y,k,P,D)=>{const q=(A,T,E,R=0)=>{const W=A%4<2?1:-1,G=(A+1)%4<2?1:-1,[_,L]=s0(n,19.78+W*T-G*R,.954+G*T+W*R);return[_,E,L]};for(let A=0;A<4;A++)if(S.quad(q(A,y,p),q(A+1,y,p),q(A+1,P,k),q(A,P,k)),D)for(const T of[A,A+1]){const E=T===A?D:-D,R=q(T,y+.002,p),W=q(T,y+.002,p,E),G=q(T,P+.002,k,E),_=q(T,P+.002,k);E>0?e.ironB.quad(R,W,G,_):e.ironB.quad(W,R,_,G)}};w(e.ceramic,2.065,.072,2.294,.112,.012),w(e.ironB,2.315,.121,2.369,.03,0),e.coir.obox((u[0]+i[0])/2+.15*n.cx,(u[1]+i[1])/2+.15*n.cz,f/x,h/x,x,.18,0,.174),s(e.coir,19.51,19.994,.864,1.34,0,.175),s(e.stucco,10.655,10.855,2.38,2.58,-.02,2.01),a(e.painted,2.01,2.075,[10.625,10.885,2.37,2.58],[10.655,10.855,2.38,2.58]);const g=j1,z=(S,p,y,k,P,D,q)=>s(S,g+p,g+y,k,P,D,q);z(e.stucco,-.565,.565,1.925,2.415,1.81,2.565),z(e.painted,-.565,.565,1.925,2.04,.34,1.82),z(e.painted,-.63,.63,1.57,2.02,.055,.37),Ho(e.painted,n,.055,g-.63,g+.63,1.57,2.02),a(e.terra,.37,.405,[g-.657,g+.657,1.546,2.02],[g-.63,g+.63,1.57,2.02]),z(e.terra,-.475,.475,1.805,1.95,1.365,1.404),Ho(e.terra,n,1.365,g-.475,g+.475,1.805,1.925),Ho(e.stucco,n,1.81,g-.565,g+.565,2.04,2.415),a(e.painted,2.485,2.585,[g-.6,g+.6,1.79,2.41],[g-.565,g+.565,1.925,2.41]);for(const S of[.46,1.14,1.98,2.39]){z(e.ironG,-.557,.557,1.606,1.629,S,S+.018);for(const p of[-.548,.548])z(e.ironG,p-.01,p+.01,1.615,1.932,S,S+.018)}const M=(S,p,y)=>{const[k,P]=s0(n,g+S,p);return[k,y,P]};for(let S=0;S<11;S++){const p=(S-5)*.109,y=S%2===1,k=(D,q)=>{const A=y?20:1,T=(E,R)=>{const W=Math.PI*(4*E/A+R/2+.25);return M(p+.013*Math.cos(W),1.608+.013*Math.sin(W),D+(q-D)*E/A)};for(let E=0;E<A;E++)for(let R=0;R<4;R++)e.ironG.quad(T(E,R),T(E+1,R),T(E+1,R+1),T(E,R+1))};if(!y){k(.4,2.409);continue}k(.4,1.526),k(1.654,2.409);const P=(D,q,A)=>{const T=Math.PI*D/8;return M(p+(.045+q)*Math.cos(T),A,1.59+(.069+q)*Math.sin(T))};for(let D=0;D<16;D++){for(const q of[1.598,1.618]){const A=q===1.618?D:D+1,T=2*D+1-A;e.ironG.quad(P(A,.008,q),P(T,.008,q),P(T,-.008,q),P(A,-.008,q))}for(const q of[-.008,.008]){const A=q<0?D:D+1,T=2*D+1-A;e.ironG.quad(P(A,q,1.618),P(T,q,1.618),P(T,q,1.598),P(A,q,1.598))}}}xh(e),bh(e),s(e.stucco,32.965,33.115,2.045,2.335,-.02,1.84),s(e.painted,32.96,33.13,2.025,2.35,1.84,1.945),s(e.stucco,36.54,37.035,-2.695,-2.065,-.02,1.845),s(e.painted,36.53,37.065,-2.71,-2.04,1.845,1.965),s(e.stucco,36.855,37.165,-3.555,-3.45,-.02,1.855),s(e.painted,36.84,37.18,-3.56,-3.445,1.855,1.975)}function Sh(e,o){const t=new It,n=(c,l,r,d,v,m)=>{const[u,i]=s0(o,j1+c,(r+d)/2);t.obox(u,i,o.ax,o.az,l,d-r,v,m)};t.seed=-1,n(0,.88,1.896,1.95,1.4,2.425);for(const c of[-.22,.22]){t.seed=0;for(const l of[c-.194,c+.194])n(l,.044,1.853,1.904,1.403,2.43);for(const l of[1.403,1.889,2.377]){n(c,.35,1.852,1.905,l,l+.052);const r=j1+c;l>1.404&&Ho(t,o,l,r-.172,r+.172,1.852,1.896)}for(let l=0;l<22;l++){t.seed=1+l+(c>0?22:0);const r=1.456+.039*l+(l>=11?.052:0),d=(m,u,i)=>{const[f,h]=s0(o,j1+c+m*.174,1.852+u);return[f,r+i,h]},v=(m,u,i,f)=>t.quad(d(1,m,u),d(-1,m,u),d(-1,i,f),d(1,i,f));v(0,0,0,.007),v(0,.007,.003,.0115),v(.003,.0115,.048,.034),v(.048,.024,0,0)}}const s=Pt({key:"elena-grille-shutter",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  vec2 lane = vec2(${o.ax},${o.az});
  vec2 p = wp.xz - vec2(${o.ox},${o.oz});
  float u = dot(p,lane) - ${j1};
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
}`}),a=new Ht(t.build(),s);a.name="elena-grille-shutter",a.castShadow=a.receiveShadow=!0,e.add(a)}function zh(e,o){const{from:t,to:n}=ao.lane,s=Vt(t,[n[0]-t[0],n[1]-t[1]]);Sh(e,s),yh(e);const a=(z,M,S)=>{const[p,y]=s0(s,z,M);return new n0(p,S,y)},c=vt(2461),l=new It,r=[],d=[],v=new n0(0,1,0),m=(z,M,S,p)=>{const y=M.clone().sub(z).normalize(),k=new n0(-s.cx,0,-s.cz).cross(y).normalize(),P=y.clone().cross(k),D=(T,E,R)=>{const W=R*Math.PI/3;return T.clone().addScaledVector(k,E*Math.cos(W)).addScaledVector(P,E*Math.sin(W)).toArray()},q=z.clone().addScaledVector(y,-S*.55),A=M.clone().addScaledVector(y,p*.55);for(let T=0;T<6;T++)l.quad(D(q,S,T),D(q,S,T+1),D(A,p,T+1),D(A,p,T))},u=(z,M)=>{m(z,M,.007,.002);for(let S=0;S<9;S++){const p=z.clone().lerp(M,.2+.1*S),y=S*2.4+c()*.5,k=new n0(Math.cos(y),c()-.53,Math.sin(y)).normalize(),P=new ss().setFromUnitVectors(v,k);P.multiply(new ss().setFromAxisAngle(v,c()*Math.PI));const D=.061+.047*c();r.push(new Ze().compose(p,P,new n0(D,D,D))),d.push(new Mt(.066,.147,.031).multiplyScalar(.58+c()*.83))}},i=(z,M,S)=>{const p=new x1(z),y=6*(z.length-1),k=p.getPoints(y),P=new n0(-s.cx,0,-s.cz),D=k.map((q,A)=>{const T=p.getTangent(A/y),E=P.clone().cross(T).normalize(),R=T.clone().cross(E),W=Qt.lerp(M,S,A/y)*(1+.06*Math.cos(1.2*A));return Array.from({length:10},(G,_)=>{const L=_*Math.PI/5+.016*A,C=W*(1+.09*Math.cos(3*L+.13*A));return q.clone().addScaledVector(E,C*Math.cos(L)).addScaledVector(R,C*Math.sin(L)).toArray()})});for(let q=1;q<D.length;q++){const A=D[q-1],T=D[q];for(let E=0;E<10;E++)l.quad(A[E],A[(E+1)%10],T[(E+1)%10],T[E])}return k},f=a(28.33,1.875,1.015),h=i([a(28.28,1.83,0),a(28.29,1.87,.48),a(28.31,1.89,.82),f,a(28.43,1.84,1.19),a(28.47,1.79,1.36),a(28.46,1.81,1.58),a(28.41,1.84,1.74),a(28.34,1.87,1.88)],.064,.026),x=[i([f,a(28.27,1.89,1.14),a(28.2,1.87,1.23),a(28.03,1.85,1.26),a(27.79,1.82,1.39)],.044,.019),i([h[24],a(28.49,1.77,1.24),a(28.53,1.73,1.37)],.022,.006),i([h[48],a(28.23,1.86,1.93),a(28.06,1.85,2.04),a(27.94,1.82,2.18),a(27.81,1.81,2.42)],.029,.012),i([h[43],a(28.43,1.78,1.96),a(28.39,1.76,2.11),a(28.32,1.79,2.32)],.019,.005),i([h[17],a(28.33,1.78,.99),a(28.24,1.77,1.15)],.015,.005)];for(const z of x)for(let M=0;M<7;M++){const S=z[Math.round((z.length-1)*(.13+.14*M))],p=new n0((c()-.5)*.27,c()*.22-.075,(c()-.5)*.27);u(S,S.clone().add(p).addScaledVector(new n0(s.cx,0,s.cz),-.105))}for(let z=0;z<13;z++){const M=18.65+.1*z,S=Math.max(1.04,1.32-.341*(M-18.55)),p=a(M,S,.15),y=a(M,S,.35+c()*.09);m(p,y,.016,.011);for(let k=0;k<11;k++){const P=k*2.4+c()*.3,D=a(M+.105*Math.cos(P),S+.15*Math.sin(P),.43+c()*.21);u(p.clone().lerp(y,.35+.065*k),D)}}const b=new Fo;b.setAttribute("position",new Se([0,0,0,-.28,.36,-.075,-.19,.69,-.06,0,1,-.2,.19,.69,-.06,.28,.36,-.075,0,.47,.015],3)),b.setAttribute("uv",new Se([.5,0,0,.36,.16,.69,.5,1,.84,.69,1,.36,.5,.47],2)),b.setIndex([0,1,6,1,2,6,2,3,6,3,4,6,4,5,6,5,0,6]),b.computeVertexNormals();const w=new Pr(b,o.leaves,r.length);r.forEach((z,M)=>{w.setMatrixAt(M,z),w.setColorAt(M,d[M])});const g=new Ht(l.build(),o.bark);g.name="elena-grille-cane",w.name="elena-grille-leaves";for(const z of[g,w])z.castShadow=z.receiveShadow=!0,e.add(z)}const kh=new Set(g1.map(e=>e.id)),Ph=new Set(["6465301UF1366N_part2","6465301UF1366N_part3","6465301UF1366N_part4","6465801UF1366N_part2","6465801UF1366N_part3"]),yt=(e,o,t)=>[e,o,t],Tt=(e,o,t)=>new n0(e,o,t);function Ah(){const e=Pt({key:"x3-plaster-clean",surface:`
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
}`});return e.name="x3-plaster-clean",e}function Xo(e){const o=[];for(const t of e){const n=o[o.length-1];(!n||Math.hypot(t[0]-n[0],t[1]-n[1])>.02)&&o.push([t[0],t[1]])}for(;o.length>1;){const t=o[0],n=o[o.length-1];if(Math.hypot(t[0]-n[0],t[1]-n[1])<=.02)o.pop();else break}return o}function an(e,o){return mo(e)>0===o?e:[...e].reverse()}function Ih(e){if(e.length<3||e.length>10)return!1;let o=0;for(let t=0;t<e.length;t++){const n=e[t],s=e[(t+1)%e.length],a=e[(t+2)%e.length],c=(s[0]-n[0])*(a[1]-s[1])-(s[1]-n[1])*(a[0]-s[0]);if(Math.abs(c)<1e-4)continue;const l=c>0?1:-1;if(o===0)o=l;else if(o!==l)return!1}return o!==0}function mn(e){let o=1/0;for(const[t,n]of e)o=Math.min(o,h0(t,n));return Number.isFinite(o)?o:-1}function w0(e,o,t,n,s,a,c,l,r,d=l){if(a<=1e-4||c<=1e-4||r<=l)return;const v=-s,m=n,u=a*.5,i=c*.5,f=(M,S)=>[o+n*M+v*S,t+s*M+m*S],h=f(-u,-i),x=f(u,-i),b=f(u,i),w=f(-u,i),g=l-d,z=(M,S)=>e.quad(yt(M[0],l,M[1]),yt(S[0],l,S[1]),yt(S[0],r,S[1]),yt(M[0],r,M[1]),0,g);z(x,h),z(b,x),z(w,b),z(h,w),e.quad(yt(h[0],r,h[1]),yt(w[0],r,w[1]),yt(b[0],r,b[1]),yt(x[0],r,x[1])),e.quad(yt(x[0],l,x[1]),yt(b[0],l,b[1]),yt(w[0],l,w[1]),yt(h[0],l,h[1]))}function re(e,o,t,n,s,a,c=s,l=a,r=Math.min(s,c),d=e,v=e){const m=t[0]-o[0],u=t[1]-o[1],i=Math.hypot(m,u);if(i<.01||a<=s||l<=c)return;const f=m/i,x=-(u/i)*n*.5,b=f*n*.5,w=[o[0]-x,o[1]-b],g=[o[0]+x,o[1]+b],z=[t[0]-x,t[1]-b],M=[t[0]+x,t[1]+b],S=s-r,p=c-r;d.quadUV(yt(z[0],c,z[1]),yt(w[0],s,w[1]),yt(w[0],a,w[1]),yt(z[0],l,z[1]),[0,p],[i,S],[i,a-r],[0,l-r]),v.quadUV(yt(g[0],s,g[1]),yt(M[0],c,M[1]),yt(M[0],l,M[1]),yt(g[0],a,g[1]),[0,S],[i,p],[i,l-r],[0,a-r]),e.quadUV(yt(w[0],s,w[1]),yt(g[0],s,g[1]),yt(g[0],a,g[1]),yt(w[0],a,w[1]),[0,S],[n,S],[n,a-r],[0,a-r]),e.quadUV(yt(M[0],c,M[1]),yt(z[0],c,z[1]),yt(z[0],l,z[1]),yt(M[0],l,M[1]),[0,p],[n,p],[n,l-r],[0,l-r]),e.quad(yt(w[0],a,w[1]),yt(g[0],a,g[1]),yt(M[0],l,M[1]),yt(z[0],l,z[1])),e.quad(yt(z[0],c,z[1]),yt(M[0],c,M[1]),yt(g[0],s,g[1]),yt(w[0],s,w[1]))}function Pe(e,o,t,n,s,a=s,c=.08){const l=t[0]-o[0],r=t[1]-o[1],d=Math.hypot(l,r);if(d<.01)return;const v=l/d,m=r/d,u=-m,i=v,f=.02,h=[o[0]-v*f,o[1]-m*f],x=[t[0]+v*f,t[1]+m*f],b=n*.5,w=n*.34,g=c*.42;S1(e,[[yt(h[0]-u*b,s,h[1]-i*b),yt(h[0]-u*b,s+g,h[1]-i*b),yt(h[0]+u*b,s+g,h[1]+i*b),yt(h[0]+u*b,s,h[1]+i*b)],[yt(x[0]-u*b,a,x[1]-i*b),yt(x[0]-u*b,a+g,x[1]-i*b),yt(x[0]+u*b,a+g,x[1]+i*b),yt(x[0]+u*b,a,x[1]+i*b)]]),S1(e,[[yt(h[0]-u*b,s+g,h[1]-i*b),yt(h[0]-u*w,s+c,h[1]-i*w),yt(h[0]+u*w,s+c,h[1]+i*w),yt(h[0]+u*b,s+g,h[1]+i*b)],[yt(x[0]-u*b,a+g,x[1]-i*b),yt(x[0]-u*w,a+c,x[1]-i*w),yt(x[0]+u*w,a+c,x[1]+i*w),yt(x[0]+u*b,a+g,x[1]+i*b)]])}function bo(e,o,t,n,s,a=[],c=n){const l=Xo(t),r=mo(l);if(l.length<3||Math.abs(r)<.1||s<=n)return;const d=r>0?l:[...l].reverse(),v=a.map(Xo).filter(i=>i.length>=3&&Math.abs(mo(i))>.05).map(i=>mo(i)<0?i:[...i].reverse());o.horizontal(d,s,!0,void 0,v),e.horizontal(d,n,!1,void 0,v);const m=n-c,u=(i,f)=>{const x=mo(i)>0===f?i:[...i].reverse();for(let b=0;b<x.length;b++){const w=x[b],g=x[(b+1)%x.length];Math.hypot(g[0]-w[0],g[1]-w[1])<1e-4||e.quad(yt(g[0],n,g[1]),yt(w[0],n,w[1]),yt(w[0],s,w[1]),yt(g[0],s,g[1]),0,m)}};u(d,!0);for(const i of v)u(i,!1)}function Th(e,o,t,n,s=[]){const a=Xo(t);if(a.length<3||Math.abs(mo(a))<.25)return;const c=an(a,!0),l=s.map(Xo).filter(r=>r.length>=3&&Math.abs(mo(r))>.1).map(r=>an(r,!1));for(let r=0;r<c.length;r++){const d=c[r],v=c[(r+1)%c.length],m=v[0]-d[0],u=v[1]-d[1],i=Math.hypot(m,u);if(i<.1)continue;const f=u/i,h=-m/i,x=(d[0]+v[0])*.5+f*.06,b=(d[1]+v[1])*.5+h*.06;w0(o,x,b,m/i,u/i,i+.16,.24,n-.06,n+.14)}if(l.length===0&&Ih(c)){const[r,d]=Ls(c),v=n+.12,m=n+.72,u=c.map(([f,h])=>[c0(f,r,.34),c0(h,d,.34)]),i=c.map(([f,h])=>{const x=f-r,b=h-d,w=Math.hypot(x,b)||1;return[f+x/w*.14,h+b/w*.14]});for(let f=0;f<c.length;f++){const h=(f+1)%c.length;e.quad(yt(i[h][0],v,i[h][1]),yt(i[f][0],v,i[f][1]),yt(u[f][0],m,u[f][1]),yt(u[h][0],m,u[h][1]))}e.horizontal(u,m,!0)}else bo(e,e,c,n+.02,n+.24,l)}function gi(e,o,t,n,s,a,c,l,r,d,v,m=!0){const u=o(e.base.glass),i=o(e.base.timberDark),f=o(e.plaster);w0(u,t+c*.02,n+l*.02,s,a,d,.04,r+.04,r+v-.04),w0(i,t+c*.032,n+l*.032,s,a,d+.06,.05,r,r+.05),w0(i,t+c*.032,n+l*.032,s,a,d+.06,.05,r+v-.05,r+v);for(const h of[-.5,0,.5])w0(i,t+s*(h*d)+c*.035,n+a*(h*d)+l*.035,s,a,.045,.05,r+.04,r+v-.04);if(w0(f,t+c*.055,n+l*.055,s,a,d+.14,.11,r-.05,r+.01),m){const h=d*.44;for(const x of[-1,1]){const b=x*(d*.5+h*.5+.03);w0(i,t+s*b+c*.04,n+a*b+l*.04,s,a,h,.04,r+.02,r+v-.02)}}}function _s(e,o,t,n,s,a,c,l,r,d,v,m,u=.035){w0(t(e),n+l*(u*.5),s+r*(u*.5),a,c,v+.05,u,d-m*.5-.025,d+m*.5+.025),w0(t(o),n+l*(u+.012),s+r*(u+.012),a,c,v,.024,d-m*.5,d+m*.5)}function Ye(e,o,t,n,s,a,c=s,l=a){const r=t[0]-o[0],d=t[1]-o[1],v=Math.hypot(r,d);if(v<.16)return;const m=a-.08,u=l-.08;if(m<=s+.05||u<=c+.05)return;const i=Math.min(.06,v*.15),f=r/v,h=d/v,x=[o[0]+f*i,o[1]+h*i],b=[t[0]-f*i,t[1]-h*i],w=Math.max(.02,n-.22);re(e,x,b,w,s,m,c,u)}function wi(e,o){const t=Xo(e),n=Math.abs(mo(t));if(t.length<3||n<1)return null;const s=an(t,!0),a=s.length,c=[];for(let r=0;r<a;r++){const d=s[(r-1+a)%a],v=s[r],m=s[(r+1)%a],u=v[0]-d[0],i=v[1]-d[1],f=Math.hypot(u,i),h=m[0]-v[0],x=m[1]-v[1],b=Math.hypot(h,x);if(f<1e-4||b<1e-4)return null;const w=-i/f,g=u/f,z=-x/b,M=h/b,S=w+z,p=g+M,y=Math.hypot(S,p);if(y<.001)c.push([v[0]+w*o,v[1]+g*o]);else{const k=S/y,P=p/y,D=k*w+P*g,q=Ne(o/Math.max(.35,D),o*.5,o*2.4);c.push([v[0]+k*q,v[1]+P*q])}}if(mo(c)<Math.max(.25,n*.2))return null;for(const r of c)if(!Me(r[0],r[1],s))return null;return c}function Ws(e,o,t,n,s=.14){const a=n-.08;if(a<=t+.1)return;const c=wi(o,s)??wi(o,s*.65);if(c){bo(e,e,c,t,a);return}const l=an(Xo(o),!0);for(let r=0;r<l.length;r++){const d=l[r],v=l[(r+1)%l.length],m=v[0]-d[0],u=v[1]-d[1],i=Math.hypot(m,u);if(i<.6)continue;const f=-u/i,h=m/i,x=m/i,b=u/i,w=[d[0]+x*.2+f*s,d[1]+b*.2+h*s],g=[v[0]-x*.2+f*s,v[1]-b*.2+h*s];Me((w[0]+g[0])*.5,(w[1]+g[1])*.5,l)&&re(e,w,g,.04,t,a)}}function Eh(e,o,t,n,s,a,c,l){const r=Math.hypot(n,s)||1,d=n/r,m=s/r,u=-d,i=c*.5,f=l*.5,h=yt(o-m*i,a-f,t-u*i),x=yt(o+m*i,a-f,t+u*i),b=yt(o+m*i,a+f,t+u*i),w=yt(o-m*i,a+f,t-u*i);e.quadUV(h,x,b,w,[0,0],[1,0],[1,1],[0,1])}function is(e,o,t,n,s,a,c,l,r,d,v=.024,m,u=.025){const i=Math.hypot(a,c)||1,f=a/i,h=c/i,x=h,b=-f;if(m){const w=Math.max(.014,v-.004);w0(o(m),n+f*(w*.5+.002),s+h*(w*.5+.002),x,b,r+u*2,w,l-d*.5-u,l+d*.5+u)}Eh(o(e.sign(t)),n+f*v,s+h*v,f,h,l,r,d)}function Dh(e,o,t,n,s,a,c){const l=Math.hypot(s,a)||1,r=s/l,d=a/l,v=-d,m=r,u=o(e.base.ironBlack),i=o(e.base.timberDark),f=1.65;for(const h of[-.72,.72]){const x=t+v*h,b=n+m*h;w0(u,x+r*.2,b+d*.2,v,m,.055,.06,c-.06,c+.44),w0(u,x-r*.22,b-d*.22,v,m,.055,.06,c-.06,c+.44),w0(u,x-r*.01,b-d*.01,v,m,.05,.48,c+.41,c+.46),w0(u,x+r*.02,b+d*.02,v,m,.045,.42,c+.61,c+.65),w0(u,x+r*.2,b+d*.2,v,m,.045,.045,c+.44,c+.63),D0(u,Tt(x-r*.22,c+.42,b-d*.22),Tt(x-r*.31,c+.86,b-d*.31),.022,.018,6)}w0(u,t,n,v,m,f-.16,.04,c+.38,c+.42);for(const h of[.18,.06,-.06,-.18])w0(i,t+r*h,n+d*h,v,m,f,.085,c+.44,c+.475);for(const[h,x]of[[-.24,.56],[-.27,.69],[-.3,.82]])w0(i,t+r*h,n+d*h,v,m,f,.045,c+x-.04,c+x+.04)}function xi(e,o,t,n,s,a,c=1.36,l=1.02,r=1.32){const d=o(e.greyBin),v=o(e.base.ironBlack),m=o(e.base.steel),u=h0(t,n),i=-a,f=s,h=.1;for(const w of[-c*.38,c*.38])for(const g of[-l*.36,l*.36]){const z=t+s*w+i*g,M=n+a*w+f*g;w0(v,z,M,s,a,.18,.08,u-.01,u+h*2)}const x=u+h*1.8,b=u+r-.14;w0(d,t,n,s,a,c,l,x,b,u),w0(d,t,n,s,a,c+.08,l+.08,b-.08,b+.02,u);for(const w of[-c*.28,0,c*.28])w0(d,t+s*w,n+a*w,s,a,.06,l+.05,x+.08,b-.08,u);w0(v,t,n,s,a,c+.04,l+.04,b+.02,b+.12),w0(v,t,n,s,a,c-.08,l-.14,b+.12,u+r);for(const w of[-1,1])w0(m,t+s*(w*(c*.5+.05)),n+a*(w*(c*.5+.05)),s,a,.08,.08,b-.24,b-.16)}function qh(e,o,t,n,s,a,c,l,r,d,v){const m=o(e.plaster),u=o(e.base.glass),i=o(e.base.timberDark),f=o(e.base.ironGreen),h=d*.5,x=r+v-h,b=10;for(let g=0;g<b;g++){const z=-h+d*g/b,M=-h+d*(g+1)/b,S=(z+M)*.5,p=Math.sqrt(Math.max(0,h*h-S*S)),y=M-z+.004;w0(u,t+s*S+c*.02,n+a*S+l*.02,s,a,y,.04,r+.03,x+p);const k=h+.07,P=Math.sqrt(Math.max(0,k*k-S*S));w0(m,t+s*S+c*.04,n+a*S+l*.04,s,a,y+.01,.06,x+p,x+P)}w0(m,t+c*.06,n+l*.06,s,a,d+.2,.12,r-.07,r+.02);for(const g of[-1,1])w0(i,t+s*(g*(h+.02))+c*.03,n+a*(g*(h+.02))+l*.03,s,a,.05,.05,r,x);const w=.065;for(const g of[-.72,-.36,0,.36,.72]){const z=g*h,M=x+Math.sqrt(Math.max(0,h*h-z*z))-.02;D0(f,Tt(t+s*z+c*w,r+.01,n+a*z+l*w),Tt(t+s*z+c*w,M,n+a*z+l*w),.012,.012,6)}for(const g of[r+.35,x])D0(f,Tt(t-s*h+c*w,g,n-a*h+l*w),Tt(t+s*h+c*w,g,n+a*h+l*w),.012,.012,6)}function Qs(e,o,t,n,s,a,c,l,r,d,v,m=.22){const u=o(e.plaster),i=o(e.base.glass),f=o(e.base.ironBlack),h=o(e.base.timberDark),x=d*.5,b=Math.min(x,v*m),w=r+v-b,g=10;for(let z=0;z<g;z++){const M=-x+d*z/g,S=-x+d*(z+1)/g,p=(M+S)*.5,y=S-M+.004,k=p/x,P=w+b*Math.sqrt(Math.max(0,1-k*k));w0(f,t+s*p+c*.018,n+a*p+l*.018,s,a,y,.036,r+.02,P),w0(i,t+s*p+c*.032,n+a*p+l*.032,s,a,y,.022,r+.05,P-.03);const D=x+.08,q=p/D,A=w+(b+.08)*Math.sqrt(Math.max(0,1-q*q));w0(u,t+s*p+c*.048,n+a*p+l*.048,s,a,y+.012,.08,P,A)}for(const z of[-1,1])w0(u,t+s*(z*(x+.045))+c*.042,n+a*(z*(x+.045))+l*.042,s,a,.09,.075,r,w+.02),w0(h,t+s*(z*(x-.02))+c*.038,n+a*(z*(x-.02))+l*.038,s,a,.036,.035,r+.03,w);w0(h,t+c*.04,n+l*.04,s,a,.036,.035,r+.03,r+v-.04),w0(u,t+c*.06,n+l*.06,s,a,d+.2,.12,r-.055,r+.015),w0(f,t+c*.04,n+l*.04,s,a,d+.14,.04,r-.075,r-.055)}function Gh(e,o){const t=br.planters.find(u=>u.id==="cervantes-east-north-thuja-planter");if(!t)throw new Error("Cervantes thuja planter is missing from data/cervantes_lane_edges.json");const n=o(e.plaster),s=o(e.base.soil),[a,c]=t.s,l=t.wall*.5,r=t.o[0]-l,d=t.o[1]+l,v=(r+d)*.5,m=(u,i,f,h,x)=>{const b=se(u[0],u[1]),w=se(i[0],i[1]),g=h0(b[0],b[1]),z=h0(w[0],w[1]);re(f,b,w,h,g-.3,g+x,z-.3,z+x)};m([a,r],[c,r],n,t.wall,t.height),m([a,d],[c,d],n,t.wall,t.height),m([a+l,r-l],[a+l,d+l],n,t.wall,t.height),m([c-l,r-l],[c-l,d+l],n,t.wall,t.height),m([a+l,v],[c-l,v],s,Math.abs(r-d)-t.wall,t.height-.06)}function Rh(e,o,t){const n=o(e.base.ironBlack),s=o(e.base.steel),[a,c]=yo.wall.points,l=Lo(yo.wall.top),r=.26,d=Math.max(1,Math.round(D1/12)),v=(c[0]-a[0])/D1,m=(c[1]-a[1])/D1,u=Array.from({length:d+1},(M,S)=>{const p=S/d,y=c0(a[0],c[0],p),k=c0(a[1],c[1],p),P=r*.5;return{u:p*D1,g:h0(y,k),left:[y+m*P,k-v*P],right:[y-m*P,k+v*P]}}),i=(M,S,p,y,k,P)=>t.quadUV(yt(M[0],S-.3,M[1]),yt(y[0],k-.3,y[1]),yt(y[0],l,y[1]),yt(M[0],l,M[1]),[p,-.3],[P,-.3],[P,l-k],[p,l-S]);for(let M=0;M<d;M++){const S=u[M],p=u[M+1];i(p.left,p.g,p.u,S.left,S.g,S.u),i(S.right,S.g,S.u,p.right,p.g,p.u)}const f=u[0],h=u[d];i(f.left,f.g,0,f.right,f.g,r),i(h.right,h.g,0,h.left,h.g,r),Pe(t,a,c,r+.08,l,l,.09);const x=Math.min(...u.map(M=>M.g))-.3;Ye(o(e.plaster),a,c,r,x,l);const b=Eo.ax,w=Eo.az,g=-Eo.cx,z=-Eo.cz;for(const M of[-2.5,-3.25,-4,-4.75,-5.5]){const[S,p]=We(M,r*.5),k=h0(S,p)+.16,P=.24;w0(t,S+g*.01,p+z*.01,b,w,P+.07,.03,k-.035,k+P+.035),w0(n,S+g*.022,p+z*.022,b,w,P,.024,k,k+P);for(const D of[.33,.67])w0(s,S+g*.034,p+z*.034,b,w,P-.02,.014,k+P*D-.01,k+P*D+.01)}}function _h(e,o,t){const n=o(e.plaster),s=o(e.base.terracotta),a=yo.gatehouse.ring,[c,l]=Ls(a),r=h0(c,l),d=mn(a),v=r+yo.gatehouse.height;bo(t,t,a,d-.3,v,[],r),Ws(n,a,d-.3,v,.14);const m=an(Xo(a),!0);for(let u=0;u<m.length;u++){const i=m[u],f=m[(u+1)%m.length],h=f[0]-i[0],x=f[1]-i[1],b=Math.hypot(h,x),w=x/b,g=-h/b;w0(s,(i[0]+f[0])*.5+w*.05,(i[1]+f[1])*.5+g*.05,h/b,x/b,b+.16,.16,v-.14,v-.03),Pe(t,i,f,.3,v,v,.1)}for(const u of _o.windows){const i=a[u.face[0]],f=a[u.face[1]],h=f[0]-i[0],x=f[1]-i[1],b=Math.hypot(h,x),w=h/b,g=x/b;let z=x/b,M=-h/b;const S=c0(i[0],f[0],u.along),p=c0(i[1],f[1],u.along);(S-c)*z+(p-l)*M<0&&(z=-z,M=-M),qh(e,o,S,p,w,g,z,M,r+u.sill,u.width,u.height)}{const u=_o.plaque,i=a[u.face[0]],f=a[u.face[1]],h=f[0]-i[0],x=f[1]-i[1],b=Math.hypot(h,x),w=h/b,g=x/b;let z=x/b,M=-h/b;const S=c0(i[0],f[0],u.along),p=c0(i[1],f[1],u.along);(S-c)*z+(p-l)*M<0&&(z=-z,M=-M),_s(e.base.ceramicWhite,e.base.ceramicBlue,o,S,p,w,g,z,M,r+u.y,u.width,u.height)}for(const u of _o.wings){const i=u.from,f=u.to,h=h0(i[0],i[1]),x=h0(f[0],f[1]);re(t,i,f,u.thickness,h-.3,h+u.heights[0],x-.3,x+u.heights[1],Math.min(h,x)),Pe(t,i,f,u.thickness+.06,h+u.heights[0],x+u.heights[1],.07),Ye(n,i,f,u.thickness,h-.3,h+u.heights[0],x-.3,x+u.heights[1])}{const[u,i]=_o.plinth.at,[f,h]=_o.plinth.face,x=Math.hypot(f,h)||1,b=f/x,w=h/x,g=-w,z=b,M=h0(u,i),S=_o.plinth.width,p=_o.plinth.height,y=_o.plinth.depth;w0(t,u,i,g,z,S,y,M-.3,M+p,M),w0(n,u,i,g,z,S-.16,y-.16,M-.3,M+p-.06,M),w0(t,u,i,g,z,S+.08,y+.08,M+p,M+p+.06,M),is(e,o,"picasso",u+b*(y*.5),i+w*(y*.5),b,w,M+p-.21,1.14,.24,.02,e.base.ceramicWhite,.012)}{const u=_o.pillar,[i,f]=[-111.8,-64.1],[h,x]=u.face,b=Math.hypot(h,x)||1,w=h/b,g=x/b,z=-g,M=w,S=h0(i,f)+.22,p=.38,y=1.55;w0(n,i,f,z,M,p,p,S-.5,S+y,S),w0(n,i,f,z,M,p+.07,p+.07,S+y,S+y+.055,S);const k=i+w*(p*.5),P=f+g*(p*.5);_s(e.base.ironBlack,e.base.ceramicWhite,o,k,P,z,M,w,g,S+y*.68,p*.72,.22,.018),_s(e.base.ceramicWhite,e.disabledBlue,o,k,P,z,M,w,g,S+y*.48,p*.66,.13,.018)}{const u=[[-153,-43],[-138,-52],[-129,-57.1],[-121.6,-61.2],[-119.9,-62.28],[-118.4,-63.2],[-117.1,-64.15],[-115.8,-65.25],[-113.6,-66.3]];for(let q=0;q+1<u.length;q++){const A=u[q],T=u[q+1],E=h0(A[0],A[1]),R=h0(T[0],T[1]),W=E+2.05,G=R+2.05;re(t,A,T,.26,E-.35,W,R-.35,G,Math.min(E,R)),Pe(t,A,T,.32,W,G,.07),Ye(n,A,T,.26,E-.35,W,R-.35,G)}const i=_o.juanGrisMouth,[f,h]=i.plaque.face,x=-h,b=f,[w,g]=i.plaque.at,z=h0(w,g);is(e,o,"juangris",w+f*.13,g+h*.13,f,h,z+i.plaque.y+.14,i.plaque.width,i.plaque.height,.025,e.base.ceramicWhite,.012);const[M,S]=i.planter.at,p=h0(M,S);w0(t,M,S,x,b,i.planter.width,i.planter.depth,p-.25,p+i.planter.height,p),w0(o(e.base.soil),M,S,x,b,i.planter.width-.14,i.planter.depth-.14,p+i.planter.height-.04,p+i.planter.height+.02);const[y,k]=i.cctv.at,P=h0(y,k),D=o(e.base.steel);D0(D,Tt(y,P-.2,k),Tt(y,P+i.cctv.poleHeight+.6,k),.025,.022,8),w0(o(e.base.painted),y+f*.1,k+h*.1,x,b,.14,.16,P+i.cctv.poleHeight+.48,P+i.cctv.poleHeight+.6)}{const u=o(e.base.ironBlack),i=o(e.base.glass),f=[-108.34,-73.47],h=.918,x=-.397,b=-.397,w=-.918,g=-b,z=-w,M=(H,Y)=>[f[0]+h*H+b*Y,f[1]+x*H+w*Y],S=M(4,4.4),p=M(30.5,4.4),y=h0(S[0],S[1]),k=h0(p[0],p[1]);re(t,S,p,.26,y-.7,y+1.25,k-.7,k+1.25,Math.min(y,k)),Pe(t,S,p,.32,y+1.25,k+1.25,.06),Ye(n,S,p,.26,y-.7,y+1.25,k-.7,k+1.25);const P=M(17.5,11.05),D=h0(P[0],P[1]),q=24,A=8.5,T=7.4;w0(t,P[0],P[1],h,x,q,A,D-1,D+T,D),w0(n,P[0],P[1],h,x,q-.32,A-.32,D-1,D+T-.1,D);const E=M(17.5-q*.5,6.8),R=M(17.5+q*.5,6.8),W=M(17.5-q*.5,15.3),G=M(17.5+q*.5,15.3),_=D+T+.42;for(const[H,Y]of[[E,R],[R,G],[G,W],[W,E]])re(t,H,Y,.3,D+T-.05,_),Pe(t,H,Y,.38,_,_,.07);const L=M(25.2,11.4),C=T+1.35;w0(t,L[0],L[1],h,x,7.2,7.6,D+T-.2,D+C,D),w0(t,L[0],L[1],h,x,7.46,7.86,D+C,D+C+.08,D);const j=M(22.6,6.8),U=h0(j[0],j[1]);w0(u,j[0]+g*.03,j[1]+z*.03,h,x,2.35,.08,U-.05,U+2.55),w0(t,j[0]+g*.08,j[1]+z*.08,h,x,2.65,.14,U+2.55,U+2.75),w0(u,j[0]+g*.03,j[1]+z*.03,h,x,1.85,.08,U+3.45,U+5.75),w0(i,j[0]+g*.05,j[1]+z*.05,h,x,1.68,.04,U+3.5,U+5.68),w0(t,j[0]+g*.34,j[1]+z*.34,h,x,2.25,.68,U+3.28,U+3.45);const N=[j[0]-h*1.05+g*.62,j[1]-x*1.05+z*.62],B=[j[0]+h*1.05+g*.62,j[1]+x*1.05+z*.62];D0(u,Tt(N[0],U+4.42,N[1]),Tt(B[0],U+4.42,B[1]),.022,.022,6);for(let H=0;H<=6;H++){const Y=H/6,X=c0(N[0],B[0],Y),J=c0(N[1],B[1],Y);D0(u,Tt(X,U+3.45,J),Tt(X,U+4.42,J),.012,.012,5)}for(const H of[10.5,16.5]){const Y=M(H,6.8);Qs(e,o,Y[0],Y[1],h,x,g,z,D+4.15,1.25,1.35,.16)}}}function Wh(e,o,t){const n=o(e.plaster),s=o(e.binDado),a=o(e.concrete),c=o(e.base.timberGreen),l=o(e.base.ironGreen),r=o(e.base.ironBlack),d=o(e.base.steel),v=o(e.base.lifeRing),m=o(e.base.glass),u=o(e.base.painted),i=Ue.binYard,f=i.front[0],h=i.front[1],x=i.northEnd[1],b=i.southEnd[1],w=i.roadFace[0],g=i.roadFace[1],z=h0((f[0]+h[0])*.5,(f[1]+h[1])*.5),M=z+2.65,S=i.thickness;bo(a,a,[f,h,x,w,g],z-.3,z+.02,[],z);{const[k,P]=We(-11,-1.6),[D,q]=We(-3,-1.6);re(r,[k,P],[D,q],.12,z-.02,z+.03)}const y=(k,P,D)=>{const q=Math.hypot(P[0]-k[0],P[1]-k[1])||1;return[k[0]+(P[0]-k[0])*D/q,k[1]+(P[1]-k[1])*D/q]};{const k=Math.hypot(h[0]-f[0],h[1]-f[1]),P=(h[0]-f[0])/k,D=(h[1]-f[1])/k,q=D,A=-P,T=i.doorway.at-i.doorway.width*.5,E=i.doorway.at+i.doorway.width*.5,R=z+i.doorway.height,W=y(f,h,T),G=y(f,h,E);re(t,f,W,S,z-.3,M,z-.3,M,z,t,s),re(t,G,h,S,z-.3,M,z-.3,M,z,t,s),re(t,W,G,S,R,M,R,M,z,t,s),Pe(t,f,h,S+.06,M,M,.07),Ye(n,f,W,S,z-.3,M),Ye(n,G,h,S,z-.3,M),Ye(n,W,G,S,R,M);const _=y(f,h,i.doorway.at);w0(r,_[0],_[1],P,D,i.doorway.width,.08,z-.05,R);for(const C of[-1,1]){const j=C*(i.doorway.width*.25);w0(c,_[0]+P*j+q*.03,_[1]+D*j+A*.03,P,D,i.doorway.width*.48,.05,z+.02,R-.02),w0(d,_[0]+P*(C*.08)+q*.065,_[1]+D*(C*.08)+A*.065,P,D,.025,.035,z+.95,z+1.15)}const L=(C,j)=>{const[U,N]=y(f,h,C);return[U+q*(S*.5),N+A*(S*.5),z+j]};{const[C,j,U]=L(5.5,1.93);is(e,o,"rubbish",C,j,q,A,U,.72,.92,.026,e.base.steel,.018)}{const[C,j,U]=L(7.6,1.69);is(e,o,"moto-p",C,j,q,A,U,.54,.54,.022,e.base.ceramicWhite,.008)}{const[C,j,U]=L(8.9,1.28);w0(v,C+q*.09,j+A*.09,P,D,.37,.18,U-.38,U+.38),w0(m,C+q*.185,j+A*.185,P,D,.16,.02,U+.04,U+.24);const[N,B,H]=L(8.95,2.06);is(e,o,"extintor",N,B,q,A,H,.26,.34,.022,e.base.ceramicWhite,.008)}for(const C of[6.3,7.35,8.4]){const[j,U]=y(f,h,C),N=h0(j,U),B=.76,H=.16,Y=j+q*(S*.5),X=U+A*(S*.5);w0(r,Y+q*.009,X+A*.009,P,D,B,.02,N+.005,N+H),w0(t,Y+q*.02,X+A*.02,P,D,B+.16,.032,N+H,N+H+.04);for(const J of[-1,1])w0(t,Y+P*(J*(B*.5+.045))+q*.02,X+D*(J*(B*.5+.045))+A*.02,P,D,.09,.032,N-.02,N+H+.04)}{const[C,j,U]=L(3.24,1.97);w0(u,C+q*.06,j+A*.06,P,D,.3,.12,U-.23,U+.23),w0(v,C+q*.115,j+A*.115,P,D,.2,.02,U-.15,U+.15)}{const[C,j]=y(f,h,9.1);w0(t,C+q*(S*.5+.25),j+A*(S*.5+.25),P,D,1,.5,z-.25,z+.45,z),w0(o(e.base.soil),C+q*(S*.5+.25),j+A*(S*.5+.25),P,D,.86,.36,z+.41,z+.46)}}{const k=Math.min(h0(h[0],h[1]),h0(x[0],x[1]));re(t,h,x,S,k-.3,M,k-.3,M,z,t,s),Pe(t,h,x,S+.06,M,M,.07),Ye(n,h,x,S,k-.3,M)}{const k=h0(f[0],f[1]),P=h0(b[0],b[1]);re(t,f,b,S,k-.3,M,P-.3,M,z,s,t),Pe(t,f,b,S+.06,M,M,.07),Ye(n,f,b,S,k-.3,M,P-.3,M)}{const k=w[0]-x[0],P=w[1]-x[1],D=Math.hypot(k,P),q=k/D,A=P/D,T=-A,E=q,R=[x[0]+T*.16,x[1]+E*.16],W=[w[0]+T*.16,w[1]+E*.16];re(s,R,W,.06,z-.05,Math.min(M,Lo(yo.wall.top)),z-.05,Math.min(M,Lo(yo.wall.top)),z,s,s);const[G,_]=We(-.75,-.2);_s(e.base.ironBlack,e.base.ceramicWhite,o,G,_,q,A,T,E,z+1.45,.7,.68)}{const k=Math.hypot(g[0]-w[0],g[1]-w[1]),P=(g[0]-w[0])/k,D=(g[1]-w[1])/k,q=D,A=-P,T=Math.min(h0(w[0],w[1]),h0(g[0],g[1])),E=i.streetDoor,R=Math.max(.02,E.at-E.width*.5),W=Math.min(k-.02,E.at+E.width*.5),G=y(w,g,R),_=y(w,g,W),L=T+E.height;R>.05&&(re(t,w,G,S,T-.3,M,T-.3,M,z,t,s),Ye(n,w,G,S,T-.3,M)),k-W>.05&&(re(t,_,g,S,T-.3,M,T-.3,M,z,t,s),Ye(n,_,g,S,T-.3,M)),re(t,G,_,S,L,M,L,M,z,t,s),Pe(t,w,g,S+.06,M,M,.07),Ye(n,G,_,S,L,M);const C=y(w,g,E.at);w0(r,C[0],C[1],P,D,E.width,.08,T-.05,L),w0(c,C[0]+q*(S*.5+.04),C[1]+A*(S*.5+.04),P,D,E.width+.1,.06,T+.02,L+.02);for(let B=-3;B<=3;B++){const H=B*(E.width/7);w0(l,C[0]+P*H+q*(S*.5+.075),C[1]+D*H+A*(S*.5+.075),P,D,.03,.018,T+.04,L)}const j=[w[0]-P*1.65+q*(S*.5+.09),w[1]-D*1.65+A*(S*.5+.09)],U=[g[0]-P*.35+q*(S*.5+.09),g[1]-D*.35+A*(S*.5+.09)];re(r,j,U,.14,L+.02,L+.14);for(const B of[-.52,.52])w0(d,C[0]+P*B+q*(S*.5+.08),C[1]+D*B+A*(S*.5+.08),P,D,.09,.08,L-.04,L+.09);const N=y(w,g,1.9);w0(u,N[0]+q*(S*.5+.04),N[1]+A*(S*.5+.04),P,D,.14,.08,T+1.15,T+1.38),w0(r,N[0]+q*(S*.5+.07),N[1]+A*(S*.5+.07),P,D,.16,.14,T+2.38,T+2.52)}{const k=f,P=[-41.6,30.35],D=h0(k[0],k[1]),q=h0(P[0],P[1]),A=2.05,T=1.55;re(t,k,P,.24,D-.3,D+A,q-.3,q+T,Math.min(D,q)),Pe(t,k,P,.3,D+A,q+T,.07),Ye(n,k,P,.24,D-.3,D+A,q-.3,q+T);const E=P[0]-k[0],R=P[1]-k[1],W=Math.hypot(E,R),G=E/W,_=R/W,L=-_,C=G,j=o(e.base.pot),U=o(e.base.soil),N=o(e.leaf);N.seed=.65;for(let B=0;B<5;B++){const H=.14+B*.18,Y=c0(k[0],P[0],H)+L*.2,X=c0(k[1],P[1],H)+C*.2,d0=h0(Y,X)+1.05+B%2*.26;w0(j,Y,X,G,_,.2,.16,d0-.16,d0-.04),w0(j,Y,X,G,_,.26,.2,d0-.04,d0+.06),w0(U,Y,X,G,_,.21,.15,d0+.04,d0+.08),w0(N,Y+L*.02,X+C*.02,G,_,.24,.18,d0+.07,d0+.24)}}}function Ch(e,o,t){const n=o(e.plaster),s=o(e.base.roof),a=o(e.maroonMetal),c=o(e.base.ironBlack),l=o(e.base.ironGreen),r=o(e.greyBin),d=o(e.base.steel),v=o(e.base.timberDark),m=o(e.base.timberBench),u=o(e.base.painted),i=Ue.recess.points,f=Lo(Ue.recess.top);for(let h=0;h+1<i.length;h++){const x=i[h],b=i[h+1],w=h0(x[0],x[1]),g=h0(b[0],b[1]);re(t,x,b,Ue.recess.thickness,w-.3,f,g-.3,f,Math.min(w,g)),Pe(t,x,b,Ue.recess.thickness+.06,f,f,.07)}{const h=i[0],x=i[1],b=x[0]-h[0],w=x[1]-h[1],g=Math.hypot(b,w),z=b/g,M=w/g,S=M,p=-z,y=[h[0]+z*.65+S*.34,h[1]+M*.65+p*.34],k=[x[0]-z*.75+S*.34,x[1]-M*.75+p*.34],P=h0(y[0],y[1])+.12,D=h0(k[0],k[1])+.12,q=.44;re(t,y,k,.42,P-.3,P+q,D-.3,D+q,Math.min(P,D)),Pe(t,y,k,.5,P+q,D+q,.07),Ye(n,y,k,.42,P-.3,P+q,D-.3,D+q);for(const A of[.16,.22]){const T=h[0]+z*.155+S*A,E=h[1]+M*.155+p*A;D0(u,Tt(T,P-.1,E),Tt(T,f-.04,E),.02,.02,8)}}{const h=Ue.buildings[0],x=h.ring,b=Lo(h.top),w=mn(x),[g,z]=Ls(x),M=h0(g,z)+.12;bo(n,n,x,w-.3,b,[],M);const S=an(Xo(x),!0),p=S.map(([H,Y])=>{const X=H-g,J=Y-z,d0=Math.hypot(X,J)||1;return[H+X/d0*.18,Y+J/d0*.18]}),y=S.map(([H,Y])=>[c0(H,g,.32),c0(Y,z,.32)]);bo(s,s,p,b-.06,b+.05);for(let H=0;H<p.length;H++){const Y=(H+1)%p.length;s.quad(yt(p[Y][0],b+.05,p[Y][1]),yt(p[H][0],b+.05,p[H][1]),yt(y[H][0],b+.24,y[H][1]),yt(y[Y][0],b+.24,y[Y][1]))}s.horizontal(y,b+.24,!0);const k=x[3],P=x[2],D=P[0]-k[0],q=P[1]-k[1],A=Math.hypot(D,q),T=D/A,E=q/A,R=E,W=-T,G=Math.min(h0(k[0],k[1]),h0(P[0],P[1]))+.12,_=(H,Y,X,J)=>{const d0=k[0]+T*H,M0=k[1]+E*H,R0=Math.min(G+X,b-.16);w0(c,d0+R*.02,M0+W*.02,T,E,Y+.08,.05,G,R0+.04,G),w0(a,d0+R*.036,M0+W*.036,T,E,Y,.04,G+.02,R0,G),J&&w0(c,d0+R*.058,M0+W*.058,T,E,.03,.02,G+.02,R0),_s(e.base.ironBlack,e.yellowBin,o,d0+T*(Y*.26)+R*.055,M0+E*(Y*.26)+W*.055,T,E,R,W,(G+R0)*.56,.18,.22,.018)};_(1.42,1.78,2.04,!0),_(3.38,.94,1.88,!1);const L=x[0],C=x[1],j=1.15,U=8,N=[.06,.35,.65,.94],B=[];for(const H of N){const Y=[c0(k[0],P[0],H),c0(k[1],P[1],H)],X=[c0(L[0],C[0],H),c0(L[1],C[1],H)],J=[];for(let d0=0;d0<=U;d0++){const M0=d0/U,R0=b+.1+Math.sin(M0*Math.PI)*j;J.push(Tt(c0(Y[0],X[0],M0),R0,c0(Y[1],X[1],M0)))}B.push(J);for(let d0=0;d0<U;d0++)D0(l,J[d0],J[d0+1],.018,.018,6)}for(let H=1;H<U;H++)for(let Y=0;Y+1<B.length;Y++)D0(l,B[Y][H],B[Y+1][H],.01,.01,5)}{const[h,x]=Ue.serviceGate.points,b=Math.min(h0(h[0],h[1]),h0(x[0],x[1]))+.12,w=b+Ue.serviceGate.height,g=x[0]-h[0],z=x[1]-h[1],M=Math.hypot(g,z),S=g/M,p=z/M,y=p,k=-S,P=(h[0]+x[0])*.5,D=(h[1]+x[1])*.5;w0(r,P,D,S,p,M,.08,b-.2,w),w0(c,P+y*.045,D+k*.045,S,p,.035,.025,b,w),w0(d,P+y*.045,D+k*.045,S,p,M+.06,.03,w-.05,w+.02)}{const h=Ue.buildings[1],x=h.ring,b=Lo(h.top),w=mn(x),[g,z]=Ls(x),M=h0(g,z)+.12;bo(n,n,x,w-.3,b,[],M);const S=an(Xo(x),!0);for(let G=0;G<S.length;G++)Pe(n,S[G],S[(G+1)%S.length],.24,b,b,.06);const p=x[3],y=x[2],k=y[0]-p[0],P=y[1]-p[1],D=Math.hypot(k,P),q=k/D,A=P/D,T=A,E=-q,R=(p[0]+y[0])*.5,W=(p[1]+y[1])*.5;w0(c,R+T*.02,W+E*.02,q,A,.86,.04,M+.4,b-.25),w0(r,R+T*.036,W+E*.036,q,A,.78,.03,M+.44,b-.29)}{const[h,x]=Ue.slattedGate.points,b=h0(h[0],h[1]),w=h0(x[0],x[1]),g=Ue.slattedGate.height,z=x[0]-h[0],M=x[1]-h[1],S=Math.hypot(z,M),p=z/S,y=M/S,k=y,P=-p;re(v,h,x,.08,b-.3,b+g,w-.3,w+g);const D=4;for(let A=0;A<=D;A++){const T=A/D,E=c0(h[0],x[0],T),R=c0(h[1],x[1],T),W=c0(b,w,T);w0(c,E,R,p,y,.09,.14,W-.3,W+g+.04)}const q=15;for(let A=0;A<q;A++){const T=.12+A/q*(g-.2),E=[h[0]+k*.055,h[1]+P*.055],R=[x[0]+k*.055,x[1]+P*.055];re(m,E,R,.03,b+T,b+T+.09,w+T,w+T+.09)}}}function Lh(e,o,t){const n=o(e.plaster),s=o(e.base.roof),a=o(e.base.terracotta),c=o(e.sandstone),l=o(e.concrete),r=o(e.base.ironBlack),d=o(e.base.ironGreen),v=o(e.base.steel),m=o(e.base.glass),u=o(e.base.timberDark),i=o(e.breezeBlock),f=Mr.buildings,h=M=>f.find(S=>S.id===M),x=Ue.hotelWing.ring,b=Lo(Ue.hotelWing.top),w=mn(x);bo(t,s,x,w-.35,b,[],w),Ws(n,x,w-.35,b,.14);{const M=x[2],S=x[1],p=S[0]-M[0],y=S[1]-M[1],k=Math.hypot(p,y),P=p/k,D=y/k,q=-D,A=P;w0(a,(M[0]+S[0])*.5+q*.08,(M[1]+S[1])*.5+A*.08,P,D,k+.2,.24,b-.14,b+.08);{const W=[M[0]+P*6+q*.14,M[1]+D*6+A*.14],G=[M[0]+P*27+q*.14,M[1]+D*27+A*.14],_=h0(W[0],W[1]),L=h0(G[0],G[1]);re(c,W,G,.26,_-.3,_+.72,L-.3,L+.72,Math.min(_,L)),Pe(l,W,G,.32,_+.72,L+.72,.05)}const T=xc.features.find(W=>W.id==="picasso-stone-plinth");if(T){const[W,G]=T.points,_=h0(W[0],W[1]),L=h0(G[0],G[1]);re(c,W,G,.24,_-.3,_+T.height,L-.3,L+T.height,Math.min(_,L)),Pe(l,W,G,.3,_+T.height,L+T.height,.05)}{const W=xc.ramp.ring,G=mn(W),_=G+xc.ramp.rise,L=W[0],C=W[1],j=W[3],U=4;for(let H=0;H<U;H++){const Y=H/U,X=(H+1)/U,J=c0(G+.16,_,X),d0=[c0(L[0],C[0],Y),c0(L[1],C[1],Y)],M0=[c0(L[0],C[0],X),c0(L[1],C[1],X)],R0=[c0(j[0],W[2][0],X),c0(j[1],W[2][1],X)],L0=[c0(j[0],W[2][0],Y),c0(j[1],W[2][1],Y)];po(l,[yt(d0[0],J,d0[1]),yt(L0[0],J,L0[1]),yt(R0[0],J,R0[1]),yt(M0[0],J,M0[1])],0,G-.25)}const N=Tt(L[0],G+.96,L[1]),B=Tt(C[0],_+.96,C[1]);D0(r,N,B,.02,.02,8),D0(r,Tt(L[0],G+.52,L[1]),Tt(C[0],_+.52,C[1]),.014,.014,6);for(let H=0;H<=3;H++){const Y=H/3,X=c0(L[0],C[0],Y),J=c0(L[1],C[1],Y),d0=c0(G,_,Y);D0(r,Tt(X,d0-.1,J),Tt(X,d0+.96,J),.018,.018,6)}}const E=A,R=-q;for(const W of[10,13.8,17.6,21.4,25.2,29,32.8,36.6]){const G=M[0]+P*W,_=M[1]+D*W,L=b-1.06,C=1.65,j=1.1,U=C*.5,N=j*.5;w0(t,G+q*.032,_+A*.032,P,D,C+.14,.06,L+N,L+N+.055),w0(t,G+q*.032,_+A*.032,P,D,C+.14,.06,L-N-.055,L-N);for(const Y of[-1,1])w0(t,G+P*(Y*(U+.035))+q*.032,_+D*(Y*(U+.035))+A*.032,P,D,.07,.06,L-N,L+N);const B=G+q*.024,H=_+A*.024;i.quadUV(yt(B-E*U,L-N,H-R*U),yt(B+E*U,L-N,H+R*U),yt(B+E*U,L+N,H+R*U),yt(B-E*U,L+N,H-R*U),[0,0],[C,0],[C,j],[0,j])}{const _=h0(-18.6,36.2),L=5.25;w0(l,-18.6,36.2,P,D,.34,.34,_-.2,_+.18),D0(d,Tt(-18.6,_+.14,36.2),Tt(-18.6,_+1.4,36.2),.07,.056,8),D0(v,Tt(-18.6,_+1.38,36.2),Tt(-18.6,_+L,36.2),.054,.038,8);const C=Tt(-18.6+q*.85,_+L+.24,36.2+A*.85);D0(v,Tt(-18.6,_+L-.06,36.2),C,.024,.018,6),w0(r,C.x+q*.14,C.z+A*.14,P,D,.22,.36,C.y-.04,C.y+.06),w0(o(e.base.ceramicWhite),C.x+q*.14,C.z+A*.14,P,D,.16,.26,C.y-.06,C.y-.035)}}const g=h("6465301UF1366N_part2");if(g){const M=g.ring,S=mn(M),p=Lo(3.15);bo(t,t,M,S-.35,p,[],S),Ws(n,M,S-.35,p,.14);const y=an(Xo(M),!0),[k,P]=Ls(y),D=y.map(([T,E])=>{const R=T-k,W=E-P,G=Math.hypot(R,W)||1;return[T+R/G*.34,E+W/G*.34]});bo(t,l,D,p-.18,p+.06);const q=M[7],A=M[0];D0(v,Tt(q[0],p+.95,q[1]),Tt(A[0],p+.95,A[1]),.02,.02,6);for(let T=0;T<=5;T++){const E=T/5,R=c0(q[0],A[0],E),W=c0(q[1],A[1],E);D0(v,Tt(R,p,W),Tt(R,p+.95,W),.016,.016,6)}if(y.length>=4){const T=y[2],E=y[3],R=E[0]-T[0],W=E[1]-T[1],G=Math.hypot(R,W)||1,_=R/G,L=W/G,C=W/G,j=-R/G;{const U=c0(T[0],E[0],.35),N=c0(T[1],E[1],.35),B=h0(U,N),H=1.56,Y=2.08;w0(r,U+C*.018,N+j*.018,_,L,H+.08,.036,B-.05,B+Y+.04),w0(v,U+C*.032,N+j*.032,_,L,H,.032,B+.01,B+Y-.01);const X=11;for(let J=0;J<X;J++){const d0=c0(-H*.46,H*.46,J/(X-1));w0(J%2===0?o(e.base.painted):v,U+_*d0+C*.052,N+L*d0+j*.052,_,L,.045,.016,B+.03,B+Y-.03)}w0(r,U+C*.058,N+j*.058,_,L,.024,.016,B+.02,B+Y-.02),w0(r,U+_*.08+C*.068,N+L*.08+j*.068,_,L,.035,.03,B+.96,B+1.12)}{const U=c0(T[0],E[0],.78),N=c0(T[1],E[1],.78),B=h0(U,N),H=.72,Y=.86,X=B+.52;w0(r,U+C*.018,N+j*.018,_,L,H+.05,.034,X-.025,X+Y+.025);for(let J=0;J<9;J++){const d0=c0(X+.05,X+Y-.05,J/8);w0(v,U+C*.038,N+j*.038,_,L,H-.02,.022,d0-.018,d0+.018)}}}{const T=Eo.ax,E=Eo.az;xi(e,o,-10.1,49.2,T,E,1.38,1.04,1.34),xi(e,o,-9.1,50.6,T,E,1.38,1.04,1.34)}}const z=h("6465301UF1366N_part4");if(z){const M=z.ring,S=mn(M),p=Lo(12.8);bo(t,l,M,S-.4,p,[],S),Ws(n,M,S-.4,p,.16);const y=an(Xo(M),!0);for(let R=0;R<y.length;R++){const W=y[R],G=y[(R+1)%y.length];re(t,W,G,.32,p-.05,p+.55),Pe(a,W,G,.4,p+.55,p+.55,.08)}const k=(R,W,G,_,L,C)=>{const j=W[0]-R[0],U=W[1]-R[1],N=Math.hypot(j,U),B=j/N,H=U/N,Y=[Lo(4.1),Lo(6.95),Lo(9.8)],X=(N-1.6)/L;for(const M0 of Y){const R0=(R[0]+W[0])*.5+G*(C*.5),L0=(R[1]+W[1])*.5+_*(C*.5);w0(t,R0,L0,B,H,N-.25,C,M0-.24,M0),w0(l,R0,L0,B,H,N-.4,C-.08,M0-.27,M0-.235);const st=M0+.09,v0=M0+1.04,J0=R[0]+B*.3+G*(C-.06),lt=R[1]+H*.3+_*(C-.06),q0=W[0]-B*.3+G*(C-.06),b0=W[1]-H*.3+_*(C-.06);D0(v,Tt(J0,v0,lt),Tt(q0,v0,b0),.024,.024,6),D0(v,Tt(J0,st,lt),Tt(q0,st,b0),.016,.016,6);const ht=Math.floor((N-.6)/.28);for(let X0=0;X0<=ht;X0++){const C0=X0/ht,Q0=c0(J0,q0,C0),F0=c0(lt,b0,C0),$=X0%12===0?.02:.01;D0(v,Tt(Q0,M0,F0),Tt(Q0,v0,F0),$,$,4)}for(let X0=0;X0<=L;X0++){const C0=.8+X0*X,Q0=R[0]+B*C0+G*(C*.48),F0=R[1]+H*C0+_*(C*.48);if(w0(t,Q0,F0,B,H,.2,C*.94,M0,M0+2.68),w0(n,Q0,F0,B,H,.05,C*.75,M0+.06,M0+2.55),X0<L){const $=.8+(X0+.5)*X,Z=R[0]+B*$,Q=R[1]+H*$,o0=X*.74;w0(l,Z+G*.018,Q+_*.018,B,H,X-.22,.035,M0,M0+2.64),w0(r,Z+G*.032,Q+_*.032,B,H,o0+.04,.04,M0+.01,M0+2.24),w0(m,Z+G*.056,Q+_*.056,B,H,o0-.04,.025,M0+.04,M0+2.19),w0(u,Z+G*.072,Q+_*.072,B,H,o0+.06,.055,M0+2.18,M0+2.25),w0(u,Z+G*.072,Q+_*.072,B,H,o0+.06,.055,M0,M0+.05);for(const g0 of[-.5,-.16,.16,.5])w0(u,Z+B*(g0*o0)+G*.074,Q+H*(g0*o0)+_*.074,B,H,.052,.055,M0+.04,M0+2.2)}}}const J=(R[0]+W[0])*.5+G*(C*.52),d0=(R[1]+W[1])*.5+_*(C*.52);w0(t,J,d0,B,H,N-.15,C+.12,p-.26,p),w0(l,J,d0,B,H,N-.3,C,p-.29,p-.255)},P=[-20.86,10.89],D=[11.55,48.76],q=Math.hypot(D[0]-P[0],D[1]-P[1]);k(P,D,-37.87/q,(D[0]-P[0])/q,11,1.65);const A=[-20,10.16],T=[-9.34,1.2],E=Math.hypot(T[0]-A[0],T[1]-A[1]);k(A,T,(T[1]-A[1])/E,-10.66/E,3,1.35)}}function jh(e,o,t){const n=o(e.plaster),s=o(e.base.terracotta),a=o(e.base.ironBlack),c=o(e.base.steel),l=o(e.base.painted),r=o(e.base.timberDark),d=o(e.base.awning);{const[v,m]=Fn.tower.centre,u=Fn.tower.turn*Math.PI/180,i=Math.cos(u),f=Math.sin(u),h=Lo(Fn.tower.top),x=h0(v,m),b=x-.55,w=2.7*.5,g=2.15*.5,z=(E,R,W)=>[v+E*i-R*f,W,m+E*f+R*i],M=[[-1,-1],[1,-1],[1,1],[-1,1]],S=M.map(([E,R])=>z(E*w,R*w,b)),p=M.map(([E,R])=>z(E*g,R*g,h));for(let E=0;E<4;E++){const R=(E+1)%4;t.quadUV(S[R],S[E],p[E],p[R],[0,b-x],[2.7,b-x],[2.42,h-x],[.28,h-x])}t.quad(p[0],p[3],p[2],p[1]),t.quad(S[0],S[1],S[2],S[3]),w0(n,v,m,i,f,1.85,1.85,b,h-.12,x),w0(t,v,m,i,f,2.3,2.3,h-.16,h+.06);const y=h-1.56,k=h-.34,P=((y+k)*.5-b)/(h-b),D=c0(w,g,P),q=[{nx:f,nz:-i,tx:i,tz:f},{nx:i,nz:f,tx:-f,tz:i},{nx:-f,nz:i,tx:-i,tz:-f},{nx:-i,nz:-f,tx:f,tz:-i}];for(const E of q)for(const R of[-.36,0,.36]){const W=v+E.nx*(D+.012)+E.tx*R,G=m+E.nz*(D+.012)+E.tz*R;w0(a,W+E.nx*.008,G+E.nz*.008,E.tx,E.tz,.13,.036,y,k);for(const _ of[-1,1])w0(t,W+E.tx*(_*.088)+E.nx*.032,G+E.tz*(_*.088)+E.nz*.032,E.tx,E.tz,.048,.075,y-.04,k+.04);w0(t,W+E.nx*.034,G+E.nz*.034,E.tx,E.tz,.224,.078,k,k+.05),w0(t,W+E.nx*.034,G+E.nz*.034,E.tx,E.tz,.224,.078,y-.05,y)}const A=h+2.85;w0(c,v,m,i,f,.24,.24,h+.04,h+.12),D0(c,Tt(v,h+.06,m),Tt(v,A,m),.032,.018,8);const T=(E,R,W,G,_)=>{const L=-W,C=R;D0(c,Tt(v-R*G*.4,E,m-W*G*.4),Tt(v+R*G*.6,E,m+W*G*.6),.014,.012,6);for(let j=0;j<_;j++){const U=j/(_-1),N=v+R*c0(-G*.38,G*.56,U),B=m+W*c0(-G*.38,G*.56,U),H=c0(.44,.19,U);D0(c,Tt(N-L*H,E,B-C*H),Tt(N+L*H,E,B+C*H),.009,.009,5)}};T(h+1.88,i,f,1.35,6),T(h+2.58,-f,i,1.05,5)}{const v=V1.ninetyMiles,m=v.ring,u=Lo(v.top),i=mn(m);bo(t,t,m,i-.55,u,[],i),Ws(n,m,i-.55,u,.14);const f=an(Xo(m),!0);for(let E=0;E<f.length;E++){const R=f[E],W=f[(E+1)%f.length];Pe(t,R,W,.28,u,u,.08)}const h=m[0],x=m[1],b=x[0]-h[0],w=x[1]-h[1],g=Math.hypot(b,w),z=b/g,M=w/g,[S,p]=Ls(m);let y=w/g,k=-b/g;((h[0]+x[0])*.5-S)*y+((h[1]+x[1])*.5-p)*k<0&&(y=-y,k=-k);const P=V1.sign,D=h[0]+z*P.along,q=h[1]+M*P.along;is(e,o,"90miles",D,q,y,k,u-P.below-P.height*.5,P.width,P.height,.032,e.base.ironBlack,.02);const A=[[-7.33,64.06],[-4.2,68.4],[-.2,72.1],[5.41,78.23]],T=[2.45,2.2,2];for(let E=0;E+1<A.length;E++){const R=A[E],W=A[E+1],G=h0(R[0],R[1]),_=h0(W[0],W[1]),L=T[E];re(t,R,W,.26,G-.55,G+L,_-.55,_+L,Math.min(G,_)),Pe(t,R,W,.32,G+L,_+L,.07),Ye(n,R,W,.26,G-.55,G+L,_-.55,_+L);const C=W[0]-R[0],j=W[1]-R[1],U=Math.hypot(C,j),N=C/U,B=j/U,H=B,Y=-N,X=(R[0]+W[0])*.5,J=(R[1]+W[1])*.5,d0=(G+_)*.5;if(E===0){w0(a,X+H*.132,J+Y*.132,N,B,1.42,.045,d0-.08,d0+2.1);for(const lt of[-1,1])w0(l,X+N*(lt*.33)+H*.15,J+B*(lt*.33)+Y*.15,N,B,.62,.036,d0-.02,d0+2.04);w0(t,X+H*.165,J+Y*.165,N,B,1.56,.075,d0+2.1,d0+2.2);const M0=1.45,R0=.98,L0=[X-N*M0+H*.14,J-B*M0+Y*.14],st=[X+N*M0+H*.14,J+B*M0+Y*.14],v0=[st[0]+H*R0,st[1]+Y*R0],J0=[L0[0]+H*R0,L0[1]+Y*R0];po(d,[yt(L0[0],d0+2.38,L0[1]),yt(st[0],d0+2.38,st[1]),yt(v0[0],d0+2.04,v0[1]),yt(J0[0],d0+2.04,J0[1])],.055),re(d,J0,v0,.035,d0+1.88,d0+2.04),D0(a,Tt(J0[0],d0+2,J0[1]),Tt(v0[0],d0+2,v0[1]),.018,.018,6);for(const[lt,q0]of[[L0,J0],[st,v0]])D0(a,Tt(lt[0],d0+2.06,lt[1]),Tt(q0[0],d0+2,q0[1]),.014,.014,6),D0(a,Tt(lt[0],d0+1.72,lt[1]),Tt(q0[0],d0+2,q0[1]),.012,.012,6)}else E===1&&(w0(a,X+H*.132,J+Y*.132,N,B,1.08,.05,d0-.08,d0+1.92),w0(r,X+H*.15,J+Y*.15,N,B,.98,.04,d0-.02,d0+1.88))}}{const v=V1.gardenWall,m=v.points;for(let u=0;u+1<m.length;u++){const i=m[u],f=m[u+1],h=h0(i[0],i[1]),x=h0(f[0],f[1]);re(t,i,f,v.thickness,h-.45,h+v.height,x-.45,x+v.height,Math.min(h,x)),Pe(t,i,f,v.thickness+.06,h+v.height,x+v.height,.07),Ye(n,i,f,v.thickness,h-.45,h+v.height,x-.45,x+v.height)}for(const u of[m[0],m[m.length-1]]){const i=h0(u[0],u[1]);w0(t,u[0],u[1],1,0,.34,.34,i-.45,i+v.height+.12,i),w0(s,u[0],u[1],1,0,.4,.4,i+v.height+.12,i+v.height+.18)}}}function Fh(e,o,t){const n=o(e.plaster),s=o(e.base.terracotta),a=o(e.concrete),c=o(e.sandstone),l=o(e.base.ironGreen),r=o(e.base.ironBlack),d=o(e.base.painted);{const m=Fn.eastTerrace,u=m.ring,i=[u[2],u[1],u[0]];for(let G=0;G+1<i.length;G++){const _=i[G],L=i[G+1],C=Math.hypot(L[0]-_[0],L[1]-_[1]),j=Math.max(1,Math.round(C/5));for(let U=0;U<j;U++){const N=[c0(_[0],L[0],U/j),c0(_[1],L[1],U/j)],B=[c0(_[0],L[0],(U+1)/j),c0(_[1],L[1],(U+1)/j)],H=h0(N[0],N[1]),Y=h0(B[0],B[1]);re(t,N,B,m.wallThickness,H-.35,H+m.wallHeight,Y-.35,Y+m.wallHeight,Math.min(H,Y)),Pe(s,N,B,m.wallThickness+.08,H+m.wallHeight,Y+m.wallHeight,.07),Ye(n,N,B,m.wallThickness,H-.35,H+m.wallHeight,Y-.35,Y+m.wallHeight)}}const f=mn(u);bo(a,a,u,f-.3,f+.14);const h=Mr.buildings.find(G=>G.id==="6465801UF1366N_part3"),x=u[3],b=u[4],g=(h0(x[0],x[1])+h0(b[0],b[1]))*.5+3.6;if(h){const G=mn(h.ring);bo(t,t,h.ring,G-.35,g,[],G),Ws(n,h.ring,G-.35,g,.14)}const z=b[0]-x[0],M=b[1]-x[1],S=Math.hypot(z,M),p=z/S,y=M/S,k=-y,P=p,D=1.8,q=.2,A=[x[0]-p*.2,x[1]-y*.2],T=[b[0]+p*.2,b[1]+y*.2],E=[T[0]+k*D,T[1]+P*D],R=[A[0]+k*D,A[1]+P*D];po(n,[yt(A[0],g,A[1]),yt(R[0],g,R[1]),yt(E[0],g,E[1]),yt(T[0],g,T[1])],q);const W=g-q;for(let G=.9;G<=S-.5;G+=2.6){const _=[x[0]+p*G-k*.08,x[1]+y*G-P*.08],L=[x[0]+p*G+k*(D-.14),x[1]+y*G+P*(D-.14)];re(n,_,L,.22,W-.34,W+.02,W-.22,W+.02)}}const v=fn(34.65,-2.78);{const m=Jc.points,u=[m[0],m[1],v],i=Jc.thickness,f=(h,x,b,w,g,z,M)=>{const S=h0(h[0],h[1])+.12,p=h[0]+w*(i*.5),y=h[1]+g*(i*.5);w0(r,p+w*.012,y+g*.012,x,b,z+.08,.03,S-.04,S+M+.04),w0(t,p+w*.04,y+g*.04,x,b,z+.22,.075,S+M+.03,S+M+.13);for(const k of[-1,1]){w0(t,p+x*(k*(z*.5+.065))+w*.038,y+b*(k*(z*.5+.065))+g*.038,x,b,.09,.07,S-.04,S+M+.06);const P=p+x*(k*z*.25)+w*.025,D=y+b*(k*z*.25)+g*.025;w0(d,P,D,x,b,z*.47,.035,S,S+M);for(const[q,A]of[[.14,M*.44],[M*.52,M-.14]])w0(r,P+w*.018,D+g*.018,x,b,z*.34,.012,S+q,S+A),w0(d,P+w*.022,D+g*.022,x,b,z*.3,.014,S+q+.025,S+A-.025)}w0(r,p+w*.044,y+g*.044,x,b,.018,.012,S,S+M)};for(let h=0;h+1<u.length;h++){const x=u[h],b=u[h+1],w=b[0]-x[0],g=b[1]-x[1],z=Math.hypot(w,g),M=w/z,S=g/z,p=S,y=-M,k=Math.max(2,Math.round(z/4.2));for(let P=0;P<k;P++){const D=[c0(x[0],b[0],P/k),c0(x[1],b[1],P/k)],q=[c0(x[0],b[0],(P+1)/k),c0(x[1],b[1],(P+1)/k)],A=h0((D[0]+q[0])*.5,(D[1]+q[1])*.5),T=h===1&&P===k-1?2.38:h===1?2.22:2.12,E=A+T,R=Math.min(h0(D[0],D[1]),h0(q[0],q[1]));re(t,D,q,i,R-.45,E,R-.45,E,R),Pe(t,D,q,i+.08,E,E,.08),Ye(n,D,q,i,R-.45,E);const W=h0(D[0],D[1]);w0(t,D[0]+p*.09,D[1]+y*.09,M,S,.38,i+.2,W-.45,E+.1,W),w0(t,D[0]+p*.09,D[1]+y*.09,M,S,.44,i+.26,E+.1,E+.16)}if(h===u.length-2){const P=h0(b[0],b[1]),D=2.46;w0(t,b[0]+p*.08,b[1]+y*.08,M,S,.46,i+.24,P-.45,P+D,P),w0(t,b[0]+p*.08,b[1]+y*.08,M,S,.52,i+.3,P+D,P+D+.08,P);const q=[b[0]-p*4.2,b[1]-y*4.2],A=h0(q[0],q[1]);re(t,b,q,.28,P-.45,P+2.25,A-.45,A+2.25,Math.min(P,A)),Pe(t,b,q,.34,P+2.25,A+2.25,.07),Ye(n,b,q,.28,P-.45,P+2.25,A-.45,A+2.25)}h===1&&(f([c0(x[0],b[0],.72),c0(x[1],b[1],.72)],M,S,p,y,1.62,1.98),f([c0(x[0],b[0],.28),c0(x[1],b[1],.28)],M,S,p,y,1.5,1.88))}}{const m=fn(35.65,-2.92),u=[v,m,[23.2,98.8],[18.5,99.6],[11.5,102]],i=.78,f=1.38;for(let h=0;h+1<u.length;h++){const x=u[h],b=u[h+1],w=h0(x[0],x[1]),g=h0(b[0],b[1]),z=Math.min(w,g);re(c,x,b,.34,w-.4,w+i,g-.4,g+i,z),Pe(a,x,b,.4,w+i,g+i,.06);const M=Math.hypot(b[0]-x[0],b[1]-x[1]),S=w+i+.06+f,p=g+i+.06+f,y=w+i+.14,k=g+i+.14;D0(l,Tt(x[0],S,x[1]),Tt(b[0],p,b[1]),.022,.022,6),D0(l,Tt(x[0],y,x[1]),Tt(b[0],k,b[1]),.018,.018,6);const P=Math.max(1,Math.round(M/2.2));for(let q=0;q<=P;q++){const A=q/P,T=c0(x[0],b[0],A),E=c0(x[1],b[1],A),R=c0(w+i+.04,g+i+.04,A),W=c0(S+.04,p+.04,A);w0(l,T,E,1,0,.055,.055,R,W)}const D=Math.max(2,Math.floor(M/.15));for(let q=1;q<D;q++){const A=q/D,T=c0(x[0],b[0],A),E=c0(x[1],b[1],A),R=c0(y,k,A),W=c0(S,p,A);D0(l,Tt(T,R,E),Tt(T,W,E),.01,.01,4)}}}}function Nh(e,o,t){const n=o(e.plaster),s=o(e.base.roof),a=o(e.base.terracotta),c=o(e.concrete),l=o(e.greyBin),r=o(e.base.glass),d=o(e.base.timberDark),v=o(e.base.timber),m=o(e.azulejo),u=o(e.base.ironBlack),i=o(e.base.ironGreen),f=o(e.base.steel),h=o(e.base.lawn),x=Mr.buildings;for(const b of x){if(!b.floors||b.floors<=0||!b.ring||b.ring.length<3||kh.has(b.id)||Ph.has(b.id))continue;const w=Xo(b.ring);if(w.length<3||Math.abs(mo(w))<1)continue;const[g,z,M,S]=Ir(w),[p,y]=Ls(w),k=p>=-118&&M>=-118,P=p>=-136&&y<=-25;if(!k&&!P||g>44||S<-85||z>106)continue;const D=mn(w),q=h0(p,y),A=b.floors>=5,T=b.id==="6364501UF1366S_part5",E=b.id==="6365201UF1366N_part2",R=b.id==="6265501UF1366N_part4",W=b.id==="6265501UF1366N_part5",G=A?Ne(b.floors,5,11)*3.05:R?3.45:b.floors===1?3.25:6.15,_=q+G,L=T||R||W,C=R||W||T||E||A,j=C?t:n;if(bo(j,A?c:L?j:s,w,D-.45,_,b.holes??[],D),C&&Ws(n,w,D-.45,_,.14),A){const U=an(w,!0);for(let N=0;N<U.length;N++){const B=U[N],H=U[(N+1)%U.length];re(t,B,H,.34,_-.05,_+.7),Pe(t,B,H,.4,_+.7,_+.7,.07);const Y=H[0]-B[0],X=H[1]-B[1],J=Math.hypot(Y,X);if(J<4.5)continue;const d0=Y/J,M0=X/J,R0=X/J,L0=-Y/J,st=Math.min(b.floors,10),v0=1.25,J0=Math.max(2,Math.floor((J-1.2)/3.8)),lt=(J-1.2)/J0;for(let q0=1;q0<st;q0++){const b0=q+q0*3.05;w0(t,(B[0]+H[0])*.5+R0*(v0*.5),(B[1]+H[1])*.5+L0*(v0*.5),d0,M0,J-.5,v0,b0-.2,b0+.04),w0(c,(B[0]+H[0])*.5+R0*(v0*.5),(B[1]+H[1])*.5+L0*(v0*.5),d0,M0,J-.65,v0-.08,b0-.23,b0-.195);const ht=B[0]+d0*.45+R0*(v0-.06),X0=B[1]+M0*.45+L0*(v0-.06),C0=H[0]-d0*.45+R0*(v0-.06),Q0=H[1]-M0*.45+L0*(v0-.06);D0(f,Tt(ht,b0+1.04,X0),Tt(C0,b0+1.04,Q0),.022,.022,5),D0(f,Tt(ht,b0+.12,X0),Tt(C0,b0+.12,Q0),.015,.015,5);const F0=Math.max(4,Math.floor((J-.9)/.55));for(let $=0;$<=F0;$++){const Z=$/F0,Q=c0(ht,C0,Z),o0=c0(X0,Q0,Z);D0(f,Tt(Q,b0+.04,o0),Tt(Q,b0+1.04,o0),.011,.011,4)}for(let $=0;$<=J0;$++){const Z=.6+$*lt;if(w0(t,B[0]+d0*Z+R0*(v0*.48),B[1]+M0*Z+L0*(v0*.48),d0,M0,.18,v0*.92,b0+.04,b0+2.86),$<J0){const Q=.6+($+.5)*lt,o0=B[0]+d0*Q,g0=B[1]+M0*Q,K=lt*.72;w0(c,o0+R0*.016,g0+L0*.016,d0,M0,lt-.2,.032,b0+.04,b0+2.8),w0(u,o0+R0*.03,g0+L0*.03,d0,M0,K,.036,b0+.06,b0+2.26),w0(r,o0+R0*.052,g0+L0*.052,d0,M0,K-.08,.024,b0+.1,b0+2.22),w0(d,o0+R0*.066,g0+L0*.066,d0,M0,K+.04,.045,b0+2.2,b0+2.27);for(const p0 of[-.5,0,.5])w0(d,o0+d0*(p0*K)+R0*.066,g0+M0*(p0*K)+L0*.066,d0,M0,.05,.045,b0+.08,b0+2.22)}}}}}else{const U=an(w,!0);if(L)for(let N=0;N<U.length;N++){const B=U[N],H=U[(N+1)%U.length];re(t,B,H,.28,_-.05,_+.34),Pe(t,B,H,.34,_+.34,_+.34,.07)}else Th(s,a,w,_,b.holes??[]);for(let N=0;N<U.length;N++){if(T&&(N===4||N===8||N===19)||E&&(N===0||N===6)||R||W)continue;const B=U[N],H=U[(N+1)%U.length],Y=H[0]-B[0],X=H[1]-B[1],J=Math.hypot(Y,X);if(J<3.6)continue;const d0=(B[0]+H[0])*.5,M0=(B[1]+H[1])*.5;if(d0<-122||d0>34||M0<-75||M0>92)continue;const R0=Y/J,L0=X/J,st=X/J,v0=-Y/J,J0=h0(d0,M0),lt=Math.min(3,Math.max(1,Math.floor((J-1.2)/3.4)));for(let q0=0;q0<lt;q0++){const b0=(q0+.5)/lt,ht=c0(B[0],H[0],b0),X0=c0(B[1],H[1],b0),C0=h0(ht,X0);gi(e,o,ht,X0,R0,L0,st,v0,C0+1.05,1.05,1.2,!0),b.floors>=2&&gi(e,o,ht,X0,R0,L0,st,v0,C0+3.95,1.05,1.2,!0)}J>5&&N===0&&_s(e.base.timberDark,e.base.ceramicWhite,o,B[0]+R0*.75,B[1]+L0*.75,R0,L0,st,v0,J0+1.55,.24,.18,.025)}if(R){const N=U[0],B=U[1],H=B[0]-N[0],Y=B[1]-N[1],X=Math.hypot(H,Y)||1,J=H/X,d0=Y/X,M0=Y/X,R0=-H/X;{const L0=c0(N[0],B[0],.84),st=c0(N[1],B[1],.84),v0=h0(L0,st),J0=1.02,lt=2.08;w0(u,L0+M0*.02,st+R0*.02,J,d0,J0+.08,.04,v0-.05,v0+lt+.04),w0(v,L0+M0*.036,st+R0*.036,J,d0,J0,.04,v0,v0+lt);for(const q0 of[-.46,0,.46])w0(d,L0+J*(q0*J0)+M0*.056,st+d0*(q0*J0)+R0*.056,J,d0,.045,.018,v0+.02,v0+lt-.02);w0(f,L0-J*.36+M0*.068,st-d0*.36+R0*.068,J,d0,.03,.035,v0+.98,v0+1.12),_s(e.base.ironBlack,e.base.ceramicWhite,o,L0-J*.72,st-d0*.72,J,d0,M0,R0,v0+1.56,.22,.16,.02),w0(u,L0-J*.72+M0*.08,st-d0*.72+R0*.08,J,d0,.14,.14,v0+1.78,v0+2.04)}{const L0=c0(N[0],B[0],.48),st=c0(N[1],B[1],.48);Qs(e,o,L0,st,J,d0,M0,R0,h0(L0,st)+1.02,1.56,1.16,.16);const v0=c0(N[0],B[0],.16),J0=c0(N[1],B[1],.16);Qs(e,o,v0,J0,J,d0,M0,R0,h0(v0,J0)+1.04,.9,1.08,.24)}{const L0=c0(N[0],B[0],.52)-M0*1.4,st=c0(N[1],B[1],.52)-R0*1.4,v0=2.45;w0(t,L0,st,J,d0,3.6,3.2,_-.1,_+v0,q),w0(n,L0,st,J,d0,3.3,2.9,_-.1,_+v0-.08,q),w0(t,L0,st,J,d0,3.74,3.34,_+v0,_+v0+.07,q),Qs(e,o,L0+M0*1.6,st+R0*1.6,J,d0,M0,R0,_+.72,.78,1.02,.32)}if(U.length>=8){const L0=U[7],st=U[0],v0=st[0]-L0[0],J0=st[1]-L0[1],lt=Math.hypot(v0,J0)||1,q0=v0/lt,b0=J0/lt,ht=J0/lt,X0=-v0/lt,C0=(L0[0]+st[0])*.5,Q0=(L0[1]+st[1])*.5;Qs(e,o,C0,Q0,q0,b0,ht,X0,h0(C0,Q0)+1.05,1.15,1.12,.22)}}if(W)for(let N=0;N<U.length;N++){const B=U[N],H=U[(N+1)%U.length],Y=H[0]-B[0],X=H[1]-B[1],J=Math.hypot(Y,X);if(J<3)continue;const d0=Y/J,M0=X/J,R0=X/J,L0=-Y/J;if(R0<.25&&L0>-.25)continue;const st=(B[0]+H[0])*.5,v0=(B[1]+H[1])*.5,J0=h0(st,v0);Qs(e,o,st,v0,d0,M0,R0,L0,J0+3.85,1.05,1.18,.24)}if(E){const N=qs.southGableWall,[B,H]=N.wallStart,[Y,X]=N.wallEnd,J=Y-B,d0=X-H,M0=Math.hypot(J,d0)||1,R0=J/M0,L0=d0/M0,st=d0/M0,v0=-J/M0,J0=-st,lt=-v0,q0=o(e.base.painted),b0=N.window,ht=c0(B,Y,b0.t),X0=c0(H,X,b0.t),C0=h0(ht,X0),Q0=b0.width*.5,F0=C0+b0.sillHeight,$=C0+b0.springHeight,Z=b0.archTopHeight-b0.springHeight,Q=10;for(let K=0;K<Q;K++){const p0=-Q0+b0.width*K/Q,S0=-Q0+b0.width*(K+1)/Q,x0=(p0+S0)*.5,y0=S0-p0+.004,k0=x0/Q0,Y0=$+Z*Math.sqrt(Math.max(0,1-k0*k0));w0(r,ht+R0*x0+st*.015,X0+L0*x0+v0*.015,R0,L0,y0,.03,F0+.01,Y0);const j0=Q0+.07,at=x0/j0,nt=$+(Z+.08)*Math.sqrt(Math.max(0,1-at*at));w0(t,ht+R0*x0+st*.025,X0+L0*x0+v0*.025,R0,L0,y0+.012,.05,Y0,nt)}w0(t,ht+st*.045,X0+v0*.045,R0,L0,b0.width+.14,.09,F0-.05,F0+.01);const o0=b0.grilleDepth,g0=$+.04;for(let K=0;K<b0.verticalBars;K++){const p0=c0(-Q0,Q0,K/(b0.verticalBars-1)),S0=ht+R0*p0+st*o0,x0=X0+L0*p0+v0*o0;D0(u,Tt(S0,F0+.01,x0),Tt(S0,g0,x0),.01,.01,6)}for(let K=0;K<b0.horizontalBars;K++){const p0=c0(F0+.06,g0-.06,K/(b0.horizontalBars-1));D0(u,Tt(ht-R0*(Q0+.015)+st*o0,p0,X0-L0*(Q0+.015)+v0*o0),Tt(ht+R0*(Q0+.015)+st*o0,p0,X0+L0*(Q0+.015)+v0*o0),.011,.011,6)}for(const K of[-1,1])for(const p0 of[F0+.12,g0-.1]){const S0=ht+R0*(K*Q0),x0=X0+L0*(K*Q0);D0(u,Tt(S0,p0,x0),Tt(S0+st*o0,p0,x0+v0*o0),.009,.009,5)}{const K=c0(B,Y,.91),p0=c0(H,X,.91),S0=h0(K,p0),x0=S0+.44,y0=S0+1.04;w0(q0,K+st*.011,p0+v0*.011,R0,L0,.44,.022,x0-.01,y0+.01),w0(u,K+st*.014,p0+v0*.014,R0,L0,.38,.024,x0+.025,y0-.025),w0(q0,K+st*.018,p0+v0*.018,R0,L0,.35,.028,x0+.038,y0-.038),w0(f,K-R0*.12+st*.033,p0-L0*.12+v0*.033,R0,L0,.03,.01,(x0+y0)*.5-.028,(x0+y0)*.5+.028)}{const K=N.downpipe,p0=c0(B,Y,K.t)+st*K.offsetFromWall,S0=c0(H,X,K.t)+v0*K.offsetFromWall,x0=h0(p0,S0);D0(q0,Tt(p0,x0+K.bottomHeight,S0),Tt(p0,x0+K.topHeight,S0),K.radius,K.radius,10),D0(q0,Tt(p0,x0+K.topHeight-.1,S0),Tt(p0,x0+K.topHeight+.02,S0),K.radius*1.15,K.radius*1.55,10);for(const y0 of[.14,.52,.88]){const k0=x0+c0(K.bottomHeight,K.topHeight,y0);D0(q0,Tt(p0,k0-.015,S0),Tt(p0,k0+.015,S0),K.radius*1.18,K.radius*1.18,10)}}for(let p0=0;p0<6;p0++){const S0=[c0(B,Y,p0/6)+st*.015,c0(H,X,p0/6)+v0*.015],x0=[c0(B,Y,(p0+1)/6)+st*.015,c0(H,X,(p0+1)/6)+v0*.015],y0=h0(S0[0],S0[1]),k0=h0(x0[0],x0[1]);re(l,S0,x0,.03,y0-.06,y0+.14,k0-.06,k0+.14,Math.min(y0,k0))}{const K=[B+J0*.14,H+lt*.14],p0=[Y+J0*.14,X+lt*.14];Pe(t,K,p0,.34,_+.06,_+.06,.14);const S0=Math.floor((M0-.6)/.22);for(let x0=0;x0<=S0;x0++){const y0=.04+.92*(x0/Math.max(1,S0)),k0=c0(B,Y,y0),Y0=c0(H,X,y0);D0(a,Tt(k0+J0*.24,_+.14,Y0+lt*.24),Tt(k0+J0*.95,_+.34,Y0+lt*.95),.085,.08,6)}}{const K=c0(B,Y,.56)+J0*1.15,p0=c0(H,X,.56)+lt*1.15,S0=_-.05,x0=_+1.08;w0(t,K,p0,R0,L0,1.18,.64,S0,x0,q),w0(n,K,p0,R0,L0,.9,.36,S0,x0-.08,q),w0(t,K,p0,R0,L0,1.24,.7,x0-.08,x0+.04,q);const y0=x0+.04,k0=y0+.36,Y0=.44,j0=.52;w0(u,K,p0,R0,L0,Y0*.62,j0*.78,y0,y0+.22);const at=6;for(let nt=0;nt<at;nt++){const U0=nt/at,ot=(nt+1)/at,xt=(U0+ot)*.5,bt=Y0*(1-xt*.85),Bt=c0(y0,k0,U0),Dt=c0(y0,k0,ot)+.015;for(const tt of[-1,1]){const dt=tt*(bt*.5);w0(a,K+R0*dt,p0+L0*dt,R0,L0,.075,j0,Bt,Dt)}}D0(a,Tt(K-J0*(j0*.52),k0+.02,p0-lt*(j0*.52)),Tt(K+J0*(j0*.52),k0+.02,p0+lt*(j0*.52)),.055,.055,6)}{const K=se(136.15,-1.9),p0=se(139.55,-1.9),S0=se(136.15,-4.1),x0=se(139.55,-4.1),y0=.44,k0=h0(K[0],K[1]),Y0=h0(p0[0],p0[1]),j0=h0(S0[0],S0[1]);re(t,K,p0,.28,k0-.35,k0+y0,Y0-.35,Y0+y0,Math.min(k0,Y0)),Pe(t,K,p0,.34,k0+y0,Y0+y0,.055),Ye(n,K,p0,.28,k0-.35,k0+y0,Y0-.35,Y0+y0),re(t,K,S0,.28,k0-.35,k0+y0,j0-.35,j0+y0,Math.min(k0,j0)),Pe(t,K,S0,.34,k0+y0,j0+y0,.055),Ye(n,K,S0,.28,k0-.35,k0+y0,j0-.35,j0+y0);const at=Math.min(k0,Y0,j0)+y0-.04;bo(h,h,[K,p0,x0,S0],at-.35,at);const[nt,U0]=qs.junctionLantern.at,ot=h0(nt,U0);w0(t,nt,U0,R0,L0,.54,.54,ot-.3,ot+y0+.02,ot),w0(i,nt,U0,R0,L0,.28,.28,ot+y0+.01,ot+y0+.06);for(const xt of[-.1,.1])for(const bt of[-.1,.1]){const Bt=nt+R0*xt-L0*bt,Dt=U0+L0*xt+R0*bt;D0(f,Tt(Bt,ot+y0+.05,Dt),Tt(Bt,ot+y0+.085,Dt),.013,.013,6)}}}}}{const b=[-62.95,53.61],w=[-49.77,45.71],g=w[0]-b[0],z=w[1]-b[1],M=Math.hypot(g,z),S=g/M,p=z/M,y=p,k=-S,P=c0(b[0],w[0],.72),D=c0(b[1],w[1],.72),q=h0(P,D),A=2.6,T=.55,E=q+2.05,R=.98;for(const v0 of[-1,1]){const J0=P+S*(v0*(R+.24))+y*(T*.5),lt=D+p*(v0*(R+.24))+k*(T*.5);w0(t,J0,lt,S,p,.48,T,q-.3,q+3.2,q)}const W=10;for(let v0=0;v0<W;v0++){const J0=c0(-R,R,v0/W),lt=c0(-R,R,(v0+1)/W),q0=(J0+lt)*.5,b0=E+Math.sqrt(Math.max(0,R*R-q0*q0));w0(t,P+S*q0+y*(T*.5),D+p*q0+k*(T*.5),S,p,lt-J0+.02,T,b0,q+3.2,q)}w0(t,P+y*(T*.52),D+k*(T*.52),S,p,A+.14,T+.1,q+3.18,q+3.3,q),w0(r,P+y*.06,D+k*.06,S,p,1.72,.05,q+.04,q+2.38),w0(d,P+y*.09,D+k*.09,S,p,.07,.06,q+.04,q+2.38),w0(d,P+y*.09,D+k*.09,S,p,1.8,.06,q+2.36,q+2.44);for(const v0 of[-1,1])w0(d,P+S*(v0*.88)+y*.09,D+p*(v0*.88)+k*.09,S,p,.07,.06,q+.04,q+2.38);const G=c0(b[0],w[0],.48),_=c0(b[1],w[1],.48),L=h0(G,_);is(e,o,"oficinas-board",G,_,y,k,L+2.15,1.35,.92,.032,e.base.timberDark,.035);for(const[v0,J0,lt,q0]of[[.34,1.35,.05,2.22],[.18,1.15,.95,2.15]]){const b0=c0(b[0],w[0],v0),ht=c0(b[1],w[1],v0),X0=h0(b0,ht);w0(r,b0+y*.03,ht+k*.03,S,p,J0-.14,.04,X0+lt+.06,X0+q0-.06),w0(d,b0+y*.05,ht+k*.05,S,p,J0,.06,X0+q0-.08,X0+q0),w0(d,b0+y*.05,ht+k*.05,S,p,J0,.06,X0+lt,X0+lt+.08);for(const C0 of[-1,1])w0(d,b0+S*(C0*(J0*.5-.04))+y*.05,ht+p*(C0*(J0*.5-.04))+k*.05,S,p,.08,.06,X0+lt,X0+q0);w0(t,b0+y*.16,ht+k*.16,S,p,J0+.36,.26,X0+q0+.04,X0+q0+.16,X0)}const C=[-49.37,46.04],j=[-45.29,43.53],U=j[0]-C[0],N=j[1]-C[1],B=Math.hypot(U,N),H=U/B,Y=N/B,X=Y,J=-H,d0=c0(C[0],j[0],.5),M0=c0(C[1],j[1],.5),R0=h0(d0,M0);w0(r,d0+X*.04,M0+J*.04,H,Y,1.45,.05,R0+.05,R0+2.25),w0(d,d0+X*.06,M0+J*.06,H,Y,1.55,.06,R0+2.22,R0+2.3),w0(d,d0+X*.06,M0+J*.06,H,Y,.07,.06,R0+.05,R0+2.25),is(e,o,"comunidad",d0,M0,X,J,R0+2.86,2.45,.56,.03,e.base.timberDark,.02);const L0=-47.6,st=35.8;Dh(e,o,L0,st,-.45,-.89,h0(L0,st)+.04)}{const b=qn.frame.origin,w=qn.frame.toward,g=Vt(b,[w[0]-b[0],w[1]-b[1]]),z=(A,T)=>s0(g,A,-T),M=g.ax,S=g.az,p=.62,y=1.05,k=qn.wall.thickness,P=qn.wall.pierWidth,D=(A,T)=>{const[E,R]=z(A,T),W=h0(E,R);w0(n,E,R,M,S,P,P,W-.28,W+y,W),w0(n,E,R,M,S,P+.06,P+.06,W+y,W+y+.05)},q=(A,T,E,R,W,G)=>{const _=z(A,T),L=z(E,R);if(Math.hypot(L[0]-_[0],L[1]-_[1])<.15)return;const C=h0(_[0],_[1]),j=h0(L[0],L[1]);re(n,_,L,G,C-.28,C+W,j-.28,j+W,Math.min(C,j)),Pe(n,_,L,G+.05,C+W,j+W,.05)};for(const A of qn.patios){const T=A.kind==="verge",E=T?qn.wall.vergeHeight:p,R=T?qn.wall.vergeThickness:k,W="gate"in A&&Array.isArray(A.gate)?A.gate:null;if(W){const[G,_]=W;G-A.s0>.35&&q(A.s0,A.oFront,G-P*.4,A.oFront,E,R),A.s1-_>.35&&q(_+P*.4,A.oFront,A.s1,A.oFront,E,R),D(G,A.oFront),D(_,A.oFront);const L=z(G+P*.45,A.oFront),C=z(_-P*.45,A.oFront),j=Math.min(h0(L[0],L[1]),h0(C[0],C[1]));if(Math.hypot(C[0]-L[0],C[1]-L[1])>.3){re(d,L,C,.045,j+.22,j+.29),re(d,L,C,.045,j+.78,j+.85);const N=7;for(let B=0;B<N;B++){const H=(B+.5)/N,Y=c0(L[0],C[0],H),X=c0(L[1],C[1],H);w0(v,Y,X,M,S,.065,.032,j+.06,j+.96)}}}else q(A.s0,A.oFront,A.s1,A.oFront,E,R);if(T||(D(A.s0,A.oFront),D(A.s1,A.oFront)),A.northWall&&q(A.s0,A.oFront,A.s0,A.oBack,p+.25,k),A.southWall&&q(A.s1,A.oFront,A.s1,A.oBack,p+.25,k),A.bench&&W){const G=W[0]>(A.s0+A.s1)*.5?A.s0+1.35:A.s1-1.35,[_,L]=z(G,A.oFront-.55),C=h0(_,L);w0(n,_,L,M,S,1.15,.42,C-.22,C+.46,C),w0(m,_,L,M,S,1.18,.44,C+.46,C+.5)}}}}function Bh(e,o){const t=o(Ah());Rh(e,o,t),Gh(e,o),_h(e,o,t),Wh(e,o,t),Ch(e,o,t),Lh(e,o,t),jh(e,o,t),Fh(e,o,t),Nh(e,o,t)}const F2=()=>Pt({key:"e1-clay",surface:c2+`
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
}`});function Vn(e,o,t,n,s){(t[2]-o[2])*(s[0]-o[0])-(t[0]-o[0])*(s[2]-o[2])>=0?e.quad(o,t,n,s):e.quad(o,s,n,t)}function Qa(e,o,t,n,s,a,c,l,r){(t[2]-o[2])*(s[0]-o[0])-(t[0]-o[0])*(s[2]-o[2])>=0?e.quadUV(o,t,n,s,a,c,l,r):e.quadUV(o,s,n,t,a,r,l,c)}function Es(e,o,t,n,s,a,c,l,r,d){const v=b1(o,t,s);v[0]*d[0]+v[1]*d[1]+v[2]*d[2]>=0?e.quadUV(o,t,n,s,a,c,l,r):e.quadUV(o,s,n,t,a,r,l,c)}function Ee(e,o,t,n){const[s,a,c,l]=o,d=(a[2]-s[2])*(l[0]-s[0])-(a[0]-s[0])*(l[2]-s[2])>=0?[s,a,c,l]:[s,l,c,a],v=Math.min(d[0][1],d[1][1],d[2][1],d[3][1]),m=n!==void 0?Math.min(n,v-.02):void 0;po(e,d,Math.max(.02,t),m)}function ur(e,o,t,n,s,a,c){const l=(t[2]-o[2])*(n[0]-o[0])-(t[0]-o[0])*(n[2]-o[2]);if(Math.abs(l)<1e-8)return;const[r,d,v,m,u,i]=l>0?[o,t,n,s,a,c]:[o,n,t,s,c,a],f=b1(r,d,v),h=e.vertex(r,f,m[0],m[1]),x=e.vertex(d,f,u[0],u[1]),b=e.vertex(v,f,i[0],i[1]);e.tri(h,x,b)}function Sa(e,o,t,n){if(e.length<3)return[];const s=[],a=c=>n?c[o]>=t-1e-9:c[o]<=t+1e-9;for(let c=0;c<e.length;c++){const l=e[c],r=e[(c+e.length-1)%e.length],d=a(l),v=a(r);if(d!==v){const m=l[o]-r[o],u=Math.abs(m)>1e-12?(t-r[o])/m:0,i=o===0?1:0,f=[0,0];f[o]=t,f[i]=r[i]+u*(l[i]-r[i]),s.push(f)}d&&s.push(l)}return s}function oo(e,o,t,n,s=[],a=(c,l)=>[c,l]){const c=h=>h.length>1&&h[0][0]===h[h.length-1][0]&&h[0][1]===h[h.length-1][1]?h.slice(0,-1):[...h],l=c(o);if(l.length<3)return;const r=s.map(c).filter(h=>h.length>=3),d=[...l,...r.flat()],v=ds.triangulateShape(l.map(([h,x])=>new Ge(h,x)),r.map(h=>h.map(([x,b])=>new Ge(x,b)))),[m,u]=Ir(l),i=Math.floor(m/t)*t,f=Math.floor(u/t)*t;for(const[h,x,b]of v){const w=[d[h],d[x],d[b]],g=Math.min(w[0][0],w[1][0],w[2][0]),z=Math.max(w[0][0],w[1][0],w[2][0]),M=Math.min(w[0][1],w[1][1],w[2][1]),S=Math.max(w[0][1],w[1][1],w[2][1]),p=Math.floor((g-i)/t),y=Math.floor((z-i)/t),k=Math.floor((M-f)/t),P=Math.floor((S-f)/t);for(let D=p;D<=y;D++){const q=i+D*t,A=q+t;let T=Sa(w,0,q,!0);if(T=Sa(T,0,A,!1),!(T.length<3))for(let E=k;E<=P;E++){const R=f+E*t,W=R+t;let G=Sa(T,1,R,!0);if(G=Sa(G,1,W,!1),G.length<3)continue;const _=[G[0][0],n(G[0][0],G[0][1]),G[0][1]],L=a(G[0][0],G[0][1]);for(let C=1;C+1<G.length;C++){const j=G[C],U=G[C+1],N=[j[0],n(j[0],j[1]),j[1]],B=[U[0],n(U[0],U[1]),U[1]];ur(e,_,N,B,L,a(j[0],j[1]),a(U[0],U[1]))}}}}}function no(e,o,t,n,s,a,c,l,r,d){const v=Math.max(1,Math.ceil(Math.abs(n-t)/c)),m=Math.max(1,Math.ceil(Math.abs(a-s)/l));for(let u=0;u<v;u++){const i=c0(t,n,u/v),f=c0(t,n,(u+1)/v);for(let h=0;h<m;h++){const x=c0(s,a,h/m),b=c0(s,a,(h+1)/m),[w,g]=s0(o,i,x),[z,M]=s0(o,i,b),[S,p]=s0(o,f,b),[y,k]=s0(o,f,x),P=[w,r(w,g),g],D=[z,r(z,M),M],q=[S,r(S,p),p],A=[y,r(y,k),k],T=d?d(i,x,w,g):[i,x],E=d?d(i,b,z,M):[i,b],R=d?d(f,b,S,p):[f,b],W=d?d(f,x,y,k):[f,x];Qa(e,P,D,q,A,T,E,R,W)}}}function ca(e,o,t=!1){const n=[],s=t?e.length:e.length-1;let a=0;for(let c=0;c<s;c++){const l=e[c],r=e[(c+1)%e.length],d=Math.hypot(r[0]-l[0],r[1]-l[1]);if(d<1e-5)continue;const v=Math.max(1,Math.ceil(d/o));for(let m=0;m<v;m++){const u=m/v;n.push({p:[c0(l[0],r[0],u),c0(l[1],r[1],u)],s:a+d*u})}a+=d}return!t&&e.length>0&&n.push({p:e[e.length-1],s:a}),n}function pc(e,o){const t=e.length,n=[];for(let s=0;s<t;s++){const a=e[o?(s-1+t)%t:Math.max(0,s-1)],c=e[s],l=e[o?(s+1)%t:Math.min(t-1,s+1)];let r=c[0]-a[0],d=c[1]-a[1];const v=Math.hypot(r,d);v>1e-6&&(r/=v,d/=v);let m=l[0]-c[0],u=l[1]-c[1];const i=Math.hypot(m,u);i>1e-6&&(m/=i,u/=i);let f=v>1e-6&&i>1e-6?r+m:i>1e-6?m:r,h=v>1e-6&&i>1e-6?d+u:i>1e-6?u:d;const x=Math.hypot(f,h)||1;f/=x,h/=x;const b=-h,w=f;let g=1;if(v>1e-6&&i>1e-6){const z=-d,M=r,S=b*z+w*M;g=S>.35?Ne(1/S,1,1.4):1.4}n.push({nx:b,nz:w,scale:g})}return n}function bi(e,o,t,n,s,a,c,l=0,r){const d=ca(o,s,!1);if(d.length<2)return;const v=pc(d.map(i=>i.p),!1),m=[];for(let i=0;i<=a;i++)m.push(c0(-t,n,i/a));const u=d.map((i,f)=>{const h=v[f];return m.map(x=>{const b=i.p[0]+h.nx*x*h.scale,w=i.p[1]+h.nz*x*h.scale;return[b,c(b,w),w]})});for(let i=0;i+1<u.length;i++){const f=d[i].s,h=d[i+1].s;for(let x=0;x<a;x++){const b=m[x],w=m[x+1];Qa(e,u[i][x],u[i][x+1],u[i+1][x+1],u[i+1][x],[f,b],[f,w],[h,w],[h,b])}if(l>0){const x=r??e,b=u[i][0],w=u[i+1][0],g=v[i],z=[-g.nx,0,-g.nz];Es(x,[b[0],b[1]-l,b[2]],[w[0],w[1]-l,w[2]],w,b,[f,0],[h,0],[h,l],[f,l],z);const M=u[i][a],S=u[i+1][a],p=[g.nx,0,g.nz];Es(x,[M[0],M[1]-l,M[2]],[S[0],S[1]-l,S[2]],S,M,[f,0],[h,0],[h,l],[f,l],p)}}}function N2(e,o){const t=o.length;if(t<3)return;const n=o.map(({left:s,right:a,base:c,top:l})=>{const r=Math.max(l,c+.04);return[[s[0],c,s[1]],[s[0],r,s[1]],[a[0],r,a[1]],[a[0],c,a[1]]]});for(let s=0;s<t;s++){const a=n[s],c=n[(s+1)%t];for(let l=0;l<4;l++){const r=(l+1)%4;e.quad(a[l],a[r],c[r],c[l])}}}function Vo(e,o,t,n,s,a,c,l=.85){const r=ca(o,l,c);if(r.length<(c?3:2))return;const d=r.map(i=>i.p),v=pc(d,c),m=t*.5,u=d.map((i,f)=>{const h=v[f],x=h.nx*m*h.scale,b=h.nz*m*h.scale,w=[i[0]-x,i[1]-b],g=[i[0]+x,i[1]+b],z=a(w[0],w[1]),M=a(g[0],g[1]),S=Math.min(z,M)-s,p=Math.max(Math.max(z,M)+n,S+.04);return{left:w,right:g,base:S,top:p}});c?N2(e,u):Fs(e,u)}function yi(e,o,t,n,s,a){for(let c=0;c<a;c++){const l=c/a*Math.PI*2,r=(c+1)/a*Math.PI*2,d=Math.cos(l),v=Math.sin(l),m=Math.cos(r),u=Math.sin(r);for(let i=0;i+1<s.length;i++){const[f,h]=s[i],[x,b]=s[i+1];if(Math.hypot(x-f,b-h)<1e-5)continue;const w=[o+f*d,t+h,n+f*v],g=[o+x*d,t+b,n+x*v],z=[o+x*m,t+b,n+x*u],M=[o+f*m,t+h,n+f*u];if(f<1e-5&&x>1e-5){const S=b1(w,z,g),p=e.vertex(w,S,0,h),y=e.vertex(z,S,r*x,b),k=e.vertex(g,S,l*x,b);e.tri(p,y,k)}else if(x<1e-5&&f>1e-5){const S=b1(w,g,M),p=e.vertex(w,S,l*f,h),y=e.vertex(g,S,0,b),k=e.vertex(M,S,r*f,h);e.tri(p,y,k)}else e.quadUV(w,g,z,M,[l*f,h],[l*x,b],[r*x,b],[r*f,h])}}}function Mi(e,o,t,n,s,a){const c=[0,1,0],l=e.vertex([o,t,n],c,o,n),r=e.vertexCount;for(let d=0;d<a;d++){const v=d/a*Math.PI*2,m=o+Math.cos(v)*s,u=n+Math.sin(v)*s;e.vertex([m,t,u],c,m,u)}for(let d=0;d<a;d++){const v=(d+1)%a;e.tri(l,r+v,r+d)}}function io(e){const o=Ji.surfaces.find(t=>t.id===e);if(!o)throw new Error("Missing surface in ground_plan_picasso.json: "+e);return o.outline}function Lc(e,o){const t=mo(e)<0,n=pc(e,!0),s=t?-1:1;return e.map((a,c)=>[a[0]+n[c].nx*o*s*n[c].scale,a[1]+n[c].nz*o*s*n[c].scale])}function cn(e,o,t,n,s){const a=o.length>1&&o[0][0]===o[o.length-1][0]&&o[0][1]===o[o.length-1][1]?o.slice(0,-1):o;if(a.length<3)return;const c=mo(a)<0,l=ca(a,t,!0),r=l.length;for(let d=0;d<r;d++){const v=l[d].p,m=l[(d+1)%r].p,u=m[0]-v[0],i=m[1]-v[1],f=Math.hypot(u,i);if(f<1e-5)continue;const h=c?1:-1,x=[-i/f*h,0,u/f*h],b=n(v[0],v[1]),w=n(m[0],m[1]),g=l[d].s,z=d+1<r?l[d+1].s:g+f;Es(e,[v[0],b-s,v[1]],[m[0],w-s,m[1]],[m[0],w,m[1]],[v[0],b,v[1]],[g,0],[z,0],[z,s],[g,s],x)}}function Vh(e,o,t){if(Me(e,o,t))return 0;let n=1/0;const s=t.length;for(let a=0;a<s;a++){const c=t[a],l=t[(a+1)%s];n=Math.min(n,hs(e,o,c[0],c[1],l[0],l[1]))}return n}function Uh(e){const[o,t]=Wn(e,0),n=fs.cx,s=fs.cz;for(let a=0;a+1<as.length;a++){const[c,l]=as[a],[r,d]=as[a+1],v=r-c,m=d-l,u=n*m-s*v;if(Math.abs(u)<1e-9)continue;const i=((c-o)*m-(l-t)*v)/u,f=((c-o)*s-(l-t)*n)/u;if(f>=-1e-4&&f<=1+1e-4)return i}return 8}function Hh(e,o,t){const n=F2(),s=na.every(([a,c])=>Number.isFinite(a)&&Number.isFinite(c))?na:Gn.centreRowPalms.items.map(a=>a.at);{const a=o(n),c=o(e.base.junctionStone),l=o(e.base.ironBlack),r=o(e.concrete),d=o(e.base.lawn),v=g=>g<=134.58?-.95:g<=135.8?c0(-.95,-2.18,Tn(134.58,135.8,g)):g<=140.1?-2.18:c0(-2.18,-2.02,Tn(140.1,140.5,g)),m=g=>g<=134?.95:g<=135.8?c0(.95,2.02,Tn(134,135.8,g)):g<=140.1?2.02:c0(2.02,1.9,Tn(140.1,140.5,g)),u=g=>c0(0,.006,Tn(123,124.2,g)),i=(g,z,M=0)=>{const[S,p]=se(g,z);return[S,h0(S,p)+M,p]},f=[],h=(g,z,M)=>{const S=Math.max(1,Math.ceil((z-g)/M));for(let p=0;p<S;p++)f.push(c0(g,z,p/S))};h(123,134,.5),h(134,134.58,.3),h(134.58,135.8,.3),h(135.8,140.1,.45),h(140.1,140.5,.25),f.push(140.5);for(let g=0;g+1<f.length;g++){const z=f[g],M=f[g+1],S=v(z),p=m(z),y=v(M),k=m(M),P=u(z),D=u(M),q=[S,S*.5,0,p*.5,p],A=[y,y*.5,0,k*.5,k];for(let G=0;G<4;G++)Vn(a,i(z,q[G],P),i(z,q[G+1],P),i(M,A[G+1],D),i(M,A[G],D));const T=i(z,S,P),E=i(M,y,D),R=i(z,p,P),W=i(M,k,D);a.quad([E[0],E[1]-.45,E[2]],[T[0],T[1]-.45,T[2]],T,E),a.quad([R[0],R[1]-.45,R[2]],[W[0],W[1]-.45,W[2]],W,R)}{const z=u(140.5),M=i(140.5,v(140.5),z),S=i(140.5,m(140.5),z);a.quad([S[0],S[1]-.45,S[2]],[M[0],M[1]-.45,M[2]],M,S)}const x=[{s0:134.02,s1:134.28,o0:-.95,o1:.95,segs:2},{s0:135.7,s1:136,o0:-2,o1:1.8,segs:4},{s0:134.32,s1:134.58,o0:-11.45,o1:-.75,segs:12}];for(const g of x)for(let z=0;z<g.segs;z++){const M=c0(g.o0,g.o1,z/g.segs),S=c0(g.o0,g.o1,(z+1)/g.segs);Ee(c,[i(g.s0,M,.011),i(g.s0,S,.011),i(g.s1,S,.011),i(g.s1,M,.011)],.04)}const b=[{s:135.25,o:.28,ls:.65,lo:.42,kind:"iron"},{s:135.25,o:-.35,ls:.56,lo:.34,kind:"concrete"},{s:132.4,o:-.15,ls:.38,lo:.38,kind:"iron"}];for(const g of b){const z=g.ls*.5,M=g.lo*.5;Ee(l,[i(g.s-z,g.o-M,.012),i(g.s-z,g.o+M,.012),i(g.s+z,g.o+M,.012),i(g.s+z,g.o-M,.012)],.03);const S=z-.035,p=M-.035,y=g.kind==="concrete"?r:l,k=g.kind==="concrete"?.015:.014;Ee(y,[i(g.s-S,g.o-p,k),i(g.s-S,g.o+p,k),i(g.s+S,g.o+p,k),i(g.s+S,g.o-p,k)],.025)}const w=(g,z,M,S,p,y)=>{for(let k=0;k<p;k++){const P=c0(g,z,k/p),D=c0(g,z,(k+1)/p);for(let q=0;q<y;q++){const A=c0(M,S,q/y),T=c0(M,S,(q+1)/y);Vn(d,i(P,A,.004),i(P,T,.004),i(D,T,.004),i(D,A,.004))}}};w(123,125.95,-4.85,-.95,4,4),w(125.95,134.58,-11.45,-.95,10,10)}{const a=o(n),c=o(e.base.painted),l=o(e.base.junctionStone),r=o(e.base.lawn),d=o(e.plaster);bi(a,as,.95,.95,1,2,(w,g)=>h0(w,g)+.003,.45,d);for(const w of Ul.flights){if(w.id==="picasso-path-cervantes-steps")continue;const g=w.foot,z=w.toward,M=Vt(g,[z[0]-g[0],z[1]-g[1]]),S=0,p=w.risers,[y,k]=s0(M,S,0),[P,D]=s0(M,w.end,0),q=h0(y,k),A=h0(P,D),T=Math.max(.05,A-q),E=Math.min(q,A)-.25,R=-.95,W=w.across[1],G=(N,B,H)=>{const[Y,X]=s0(M,N,B);return[Y,H,X]};if(p[0]>S+.02){const N=q+.006;Ee(a,[G(S,R,N),G(S,W,N),G(p[0],W,N),G(p[0],R,N)],.032,N-.032),Ee(c,[G(S,R,N-.032),G(S,W,N-.032),G(p[0],W,N-.032),G(p[0],R,N-.032)],.1,E)}p.forEach((N,B)=>{const H=B+1<p.length?p[B+1]:w.end,[Y,X]=s0(M,H,(R+W)*.5),J=q+T*(B+1)/p.length+.008,d0=B+1===p.length?A+.008:Math.max(J,h0(Y,X)+.008),M0=d0-.032;Ee(c,[G(N,R,M0),G(N,W,M0),G(H,W,M0),G(H,R,M0)],.1,E);const R0=Math.min(N+.085,H);Ee(l,[G(N,R,d0),G(N,W,d0),G(R0,W,d0),G(R0,R,d0)],.032,M0),H>R0+.005&&Ee(a,[G(R0,R,d0),G(R0,W,d0),G(H,W,d0),G(H,R,d0)],.032,M0)});const _=W,L=.95,C=8,j=Math.max(.1,w.end-S),U=N=>{const B=Ne((N-S)/j,0,1),[H,Y]=s0(M,N,(_+L)*.5),X=c0(q,A,B);return B<=.001||B>=.999?X+.006:Math.max(X,h0(H,Y))+.008};for(let N=0;N<C;N++){const B=c0(S,w.end,N/C),H=c0(S,w.end,(N+1)/C),Y=U(B),X=U(H);Ee(a,[G(B,_,Y),G(B,L,Y),G(H,L,X),G(H,_,X)],.038),Ee(c,[G(B,_,Y-.038),G(B,L,Y-.038),G(H,L,X-.038),G(H,_,X-.038)],.1,E)}}const{offset:v,thickness:m,coping:u,below:i}=B1.wall,f=B1.lawnBelowPath;for(const[w,g]of B1.spans){const z=Math.max(2,Math.ceil((g-w)/1)),M=Array.from({length:z+1},(S,p)=>{const y=c0(w,g,p/z),k=Uh(y),P=Wn(y,k),D=Wn(y,v),q=Wn(y,v+m),A=Wn(y,Math.max(v+m+.3,k-.95)),T=h0(P[0],P[1])-f,E=h0(D[0],D[1]),R=Math.min(E,T)-i,W=Math.max(T,E+.08)+u;return{outer:D,inner:q,edge:A,lawnY:T,footY:R,wallTopY:W}});Fs(d,M.map(S=>({left:S.outer,right:S.inner,base:S.footY,top:S.wallTopY})));for(let S=0;S+1<M.length;S++){const p=M[S],y=M[S+1],k=[(p.inner[0]+p.edge[0])*.5,(p.inner[1]+p.edge[1])*.5],P=[(y.inner[0]+y.edge[0])*.5,(y.inner[1]+y.edge[1])*.5];Vn(r,[p.inner[0],p.lawnY,p.inner[1]],[k[0],p.lawnY,k[1]],[P[0],y.lawnY,P[1]],[y.inner[0],y.lawnY,y.inner[1]]),Vn(r,[k[0],p.lawnY,k[1]],[p.edge[0],p.lawnY,p.edge[1]],[y.edge[0],y.lawnY,y.edge[1]],[P[0],y.lawnY,P[1]])}for(const S of[M[0],M[M.length-1]]){const p=ca([S.inner,S.edge],1,!1).map(k=>k.p),y=pc(p,!1);Fs(d,p.map((k,P)=>{const D=y[P].nx*.09,q=y[P].nz*.09,A=Math.min(h0(k[0],k[1]),S.lawnY)-i;return{left:[k[0]-D,k[1]-q],right:[k[0]+D,k[1]+q],base:A,top:Math.max(S.lawnY+u,A+.08)}}))}}const h=io("picasso-west-lawn-strip");oo(r,h,1.5,(w,g)=>h0(w,g)+.04),Vo(d,h,.12,.06,.45,h0,!0,1);const x=io("picasso-west-brick-path"),b=o(e.base.terracotta);oo(b,x,1.5,(w,g)=>h0(w,g)+.012),cn(b,x,1.5,(w,g)=>h0(w,g)+.012,.45);{const w=[x[1],x[2],x[3]],g=o(e.concrete),z=o(e.base.pot);Vo(g,w,.18,.018,.22,h0,!1,.8);const M=.09,S=.11,p=.094;for(let y=0;y+1<w.length;y++){const k=w[y],P=w[y+1],D=Math.hypot(P[0]-k[0],P[1]-k[1]);if(D<.05)continue;const q=Vt(k,[P[0]-k[0],P[1]-k[1]]),A=Math.max(1,Math.floor(D/S));for(let T=0;T<A;T++){const E=(T+.5)*(D/A)-p*.5,R=E+p,W=(G,_)=>{const[L,C]=s0(q,G,_);return[L,h0(L,C)+.03,C]};Ee(z,[W(E,-M),W(E,M),W(R,M),W(R,-M)],.06)}}}}{const a=o(e.asphalt),c=o(e.asphaltStripe),l=o(e.disabledBlue),r=o(e.concrete),d=o(e.plaster),v=o(e.base.soil),m=o(e.base.lawn),u=o(e.base.terracotta);oo(a,d1,2,(D,q)=>h0(D,q)),cn(a,d1,2,(D,q)=>h0(D,q),.45),oo(a,u1,2,(D,q)=>h0(D,q)-.002),cn(a,u1,2,(D,q)=>h0(D,q)-.002,.45);const i=(D,q)=>h0(D,q)+.016,f=.11;for(const[D,q]of[[2,74],[79,97.5]]){no(c,fs,D,q,2.95-f*.5,2.95+f*.5,1.2,.2,i);const A=Math.round((q-D)/2.5);for(let T=0;T<=A;T++){const E=T===A?q:D+T*2.5;no(c,fs,E-f*.5,E+f*.5,2.95-4.8,2.95,.2,1.2,i)}}const[h,x]=yo.centreRow.points,b=Math.hypot(x[0]-h[0],x[1]-h[1]),w=Vt(h,[x[0]-h[0],x[1]-h[1]]),g=s.map(([D,q])=>wt(w,D,q)[0]),z=(D,q)=>g.some(A=>Math.abs(D-A)<q),M=Math.ceil(b/1);for(let D=0;D<M;D++){const q=c0(0,b,D/M),A=c0(0,b,(D+1)/M);z((q+A)*.5,.65)||no(c,w,q,A,-.06,.06,1,.2,i)}const S=Math.floor(b/2.5);for(let D=0;D<=S;D++){const q=Math.min(b,D*2.5);z(q,.85)||(no(c,w,q-f*.5,q+f*.5,-4.8,0,.2,1.2,i),no(c,w,q-f*.5,q+f*.5,0,4.8,.2,1.2,i))}const[p,y]=yo.southRow.points,k=Vt(p,[y[0]-p[0],y[1]-p[1]]),P=[0,3.2,6.4,8.9,11.4,14];no(c,k,0,14,2.2-f*.5,2.2+f*.5,1,.2,i);for(const D of P)no(c,k,D-f*.5,D+f*.5,-2.5,2.2,.2,1.2,i);for(const[D,q]of[[0,3.2],[3.2,6.4]]){const A=(D+q)*.5,T=-.25,E=.68;no(l,k,A-E,A+E,T-E,T+E,E,E,i);const R=(L,C)=>h0(L,C)+.02,W=.09;no(c,k,A-E-W,A+E+W,T-E-W,T-E,E,.1,R),no(c,k,A-E-W,A+E+W,T+E,T+E+W,E,.1,R),no(c,k,A-E-W,A-E,T-E,T+E,.1,E,R),no(c,k,A+E,A+E+W,T-E,T+E,.1,E,R);const G=(L,C)=>{const[j,U]=s0(k,A-L,T+C);return[j,R(j,U),U]},_=(L,C,j,U)=>{Vn(c,G(L,j),G(C,j),G(C,U),G(L,U))};{const N=G(-.1,.34);for(let B=0;B<8;B++){const H=B/8*Math.PI*2,Y=(B+1)/8*Math.PI*2,X=G(-.1+Math.cos(H)*.075,.34+Math.sin(H)*.075),J=G(-.1+Math.cos(Y)*.075,.34+Math.sin(Y)*.075);ur(c,N,X,J,[N[0],N[2]],[X[0],X[2]],[J[0],J[2]])}}_(-.14,-.055,-.04,.23),_(-.08,.16,.07,.145),_(-.14,.21,-.06,.02),Vn(c,G(.14,-.02),G(.22,-.02),G(.34,-.34),G(.26,-.34)),_(.26,.4,-.34,-.265);{const N=115*Math.PI/180,B=348*Math.PI/180,H=12;for(let Y=0;Y<H;Y++){const X=c0(N,B,Y/H),J=c0(N,B,(Y+1)/H),d0=Math.cos(X),M0=Math.sin(X),R0=Math.cos(J),L0=Math.sin(J);Vn(c,G(-.1+d0*.14,-.17+M0*.14),G(-.1+d0*.22,-.17+M0*.22),G(-.1+R0*.22,-.17+L0*.22),G(-.1+R0*.14,-.17+L0*.14))}}}{const E=j=>-.32*Math.sin(Ne((j-1.5)/7,0,1)*Math.PI),R=j=>{const[U,N]=s0(k,j,1.95),B=h0(U,N)+.008,H=2.38+E(j),Y=Math.max(H+.92,3.28),[X,J]=s0(k,j,H),[d0,M0]=s0(k,j,Y),R0=Math.max(h0(X,J)+.28,h0(d0,M0)+.16);return{yFoot:B,yTop:R0}},W=R(2.452),G=R(3.948),_=Math.min(W.yFoot,G.yFoot)-.14,L=(j,U,N,B)=>{const[H,Y]=s0(k,j,U);return[H,c0(B.yFoot,B.yTop,N),Y]},C=4;for(let j=0;j<C;j++){const U=j/C,N=(j+1)/C,B=c0(1.95,3.25,U),H=c0(1.95,3.25,N);Ee(r,[L(2.452,B,U,W),L(2.452,H,N,W),L(3.948,H,N,G),L(3.948,B,U,G)],.14,_)}}{const[D,q]=Ue.binYard.front,A=Vt(D,[q[0]-D[0],q[1]-D[1]]);no(c,A,5.2,7.3,-2.35,-2.25,1,.1,i),no(c,A,7.25,7.35,-2.75,-1.9,.1,.5,i)}{const q=h2,T=q-.24,[E,R]=Ha,W=Array.from({length:36},(C,j)=>{const U=j/36*Math.PI*2,N=Math.cos(U),B=Math.sin(U),H=[E+N*q,R+B*q],Y=[E+N*T,R+B*T],X=h0(H[0],H[1]),J=h0(Y[0],Y[1]);return{left:H,right:Y,base:Math.min(X,J)-.12,top:Math.max(X,J)+.18}});N2(d,W);const G=3,_=(C,j)=>{const U=j/36*Math.PI*2,N=E+Math.cos(U)*C,B=R+Math.sin(U)*C;return[N,h0(N,B)+.14,B]},L=[E,h0(E,R)+.14,R];for(let C=0;C<36;C++){const j=(C+1)%36,U=(T+.02)/G,N=_(U,C),B=_(U,j);ur(v,L,B,N,[E,R],[B[0],B[2]],[N[0],N[2]]);for(let H=1;H<G;H++){const Y=(T+.02)*H/G,X=(T+.02)*(H+1)/G;Vn(v,_(Y,C),_(X,C),_(X,j),_(Y,j))}}}for(const[D,q]of s){const A={ox:D,oz:q,ax:w.ax,az:w.az,cx:w.cx,cz:w.cz},T=.44,E=[s0(A,-T,-T),s0(A,T,-T),s0(A,T,T),s0(A,-T,T)];Vo(d,E,.12,.16,.1,h0,!0,.5);const R=.4,W=h0(D,q)+.13,G=(_,L)=>{const[C,j]=s0(A,_,L);return[C,W,j]};Ee(v,[G(-R,-R),G(-R,R),G(R,R),G(R,-R)],.14)}{const D=io("picasso-gatehouse-island"),q=io("picasso-gatehouse-lawn");oo(u,D,1.5,(T,E)=>h0(T,E)+.15),Vo(d,D,.18,.165,.12,h0,!0,.8),oo(m,q,1.2,(T,E)=>h0(T,E)+.195),Vo(d,q,.14,.215,.08,h0,!0,.8);const A=io("picasso-entry-planter");oo(v,A,1,(T,E)=>h0(T,E)+.22),Vo(d,A,.18,.25,.12,h0,!0,.7)}}{const a=o(e.azulejo),c=o(e.base.terracotta),l=o(e.plaster),r=o(e.base.soil),d=o(e.gravel),v=o(e.base.coping),m=o(e.base.poolTile),[u,i]=yo.southRow.points,f=Vt(u,[i[0]-u[0],i[1]-u[1]]),h=[-f.cx,0,-f.cz],x=-1.2,b=2.45,w=3.95,g=13.4,z=E=>{const R=Ne((E-1.5)/7,0,1);return-.32*Math.sin(R*Math.PI)},M=E=>{const R=2.38+z(E),W=R+.44,G=Math.max(W+.48,3.28),[_,L]=s0(f,E,R),[C,j]=s0(f,E,W),[U,N]=s0(f,E,G),B=h0(_,L),H=Math.max(B+.28,h0(U,N)+.16),Y=(B+H)*.5;return{c1:R,c2:W,c3:G,x1:_,z1:L,x2:C,z2:j,x3:U,z3:N,y0:B,y1:Y,y2:H}},S=[[x,b,8],[w,g,20]];for(const[E,R,W]of S){for(let G=0;G<W;G++){const _=c0(E,R,G/W),L=c0(E,R,(G+1)/W),C=M(_),j=M(L);Es(a,[C.x1,C.y0-.02,C.z1],[j.x1,j.y0-.02,j.z1],[j.x1,j.y1-.025,j.z1],[C.x1,C.y1-.025,C.z1],[_,0],[L,0],[L,.154],[_,.154],h);const[U,N]=s0(f,_,C.c1-.02),[B,H]=s0(f,L,j.c1-.02);Ee(c,[[U,C.y1,N],[C.x2,C.y1,C.z2],[j.x2,j.y1,j.z2],[B,j.y1,H]],.032),Es(a,[C.x2,C.y1,C.z2],[j.x2,j.y1,j.z2],[j.x2,j.y2-.025,j.z2],[C.x2,C.y2-.025,C.z2],[_,0],[L,0],[L,.154],[_,.154],h);const[Y,X]=s0(f,_,C.c2-.02),[J,d0]=s0(f,L,j.c2-.02);Ee(c,[[Y,C.y2,X],[C.x3,C.y2,C.z3],[j.x3,j.y2,j.z3],[J,j.y2,d0]],.035)}for(const[G,_]of[[E,E+.06],[R-.06,R]]){const L=M(G),C=M(_),j=Math.min(L.y0,C.y0)-.14,U=(N,B,H)=>{const[Y,X]=s0(f,N,B);return[Y,H,X]};Ee(l,[U(G,L.c1+.004,L.y1-.025),U(G,L.c2+.004,L.y1-.025),U(_,C.c2+.004,C.y1-.025),U(_,C.c1+.004,C.y1-.025)],.12,j),Ee(l,[U(G,L.c2+.004,L.y2-.025),U(G,L.c3,L.y2-.025),U(_,C.c3,C.y2-.025),U(_,C.c2+.004,C.y2-.025)],.14,j)}}const p=So.parterre.corners,y=io("picasso-formal-garden-courtyard"),[k]=wt(f,Mn[0][0],Mn[0][1]),[P]=wt(f,Mn[1][0],Mn[1][1]),D=[s0(f,k,3.25),s0(f,P,3.25),y[1],y[0],y[10],y[9],Mn[3],Mn[4]],q=(E,R)=>{const[W,G]=wt(f,E,R),_=h0(E,R);if(W>=x-.5&&W<=g+.5&&G<5.65){const L=M(Ne(W,x,g)),C=Math.max(.02,L.y2-h0(L.x3,L.z3));return _+c0(C,.02,Tn(3.25,5.65,G))}return _+.02};oo(c,D,1.8,q),cn(c,D,1.8,q,.45),oo(c,y,1.8,(E,R)=>h0(E,R)+.02,[p]),cn(c,y,1.8,(E,R)=>h0(E,R)+.02,.45);const A=[[-59.2,32],[-57.5,31.3],[-55.3,32.8],[-53.6,35],[-54.4,36.6],[-56.8,35.5],[-58.8,33.8]];Vo(l,A,.2,.24,.12,h0,!0,.7),oo(r,Lc(A,.08),1,(E,R)=>h0(E,R)+.18);const T=[[-51.4,34.4],[-49.5,32.2],[-46.8,30.6],[-45,31.5],[-46.2,33.4],[-48.6,34.8],[-50.8,35.6]];Vo(l,T,.2,.24,.12,h0,!0,.7),oo(r,Lc(T,.08),1,(E,R)=>h0(E,R)+.18),Vo(l,p,So.parterre.kerb.width,So.parterre.kerb.height,.14,h0,!0,.9),oo(d,Lc(p,So.parterre.kerb.width*.45),1.5,(E,R)=>h0(E,R)+.04);{const{centre:E,outerRadius:R,rimHeight:W,tierHeight:G}=So.parterre.fountain,[_,L]=E,C=h0(_,L)+.04,j=R-.2,U=[[R+.04,-.1],[R,W-.06],[R+.05,W-.05],[R+.05,W],[j-.02,W],[j-.02,W-.06],[j,W-.06],[j,.08]];yi(v,_,C,L,U,32),Mi(m,_,C+W-.08,L,j-.01,32),yi(v,_,C,L,[[.34,.08],[.32,.24],[.22,.34],[.18,.72],[.28,.8],[.62,.88],[.66,.94],[.58,.95],[.16,.88],[.13,1.16],[.32,1.24],[.34,1.28],[.12,1.25],[.06,G],[0,G]],24),Mi(m,_,C+.92,L,.56,24)}}{const a=o(e.asphalt),c=o(e.concrete),l=o(e.laneConcrete),r=o(e.base.junctionStone),d=o(e.base.ironBlack),v=o(e.castIronGrate),m=o(e.base.terracotta),u=[Va[0],...Ba];bi(a,u,3.2,3.2,1.5,4,h0,.45),no(a,Eo,0,24,-12,-3,2,2.25,(g,z)=>h0(g,z)-.005,(g,z,M,S)=>[M,S]);const i=io("picasso-hotel-apron");oo(a,i,2,(g,z)=>h0(g,z)-.004),cn(a,i,2,(g,z)=>h0(g,z)-.004,.45);const f=io("picasso-beach-road-forecourt");oo(a,f,2,(g,z)=>h0(g,z)-.004),cn(a,f,2,(g,z)=>h0(g,z)-.004,.45);{const g=[[-18,47],[-13.8,57.5],[-8,64.4],[-4.7,68.8],[-.7,72.5],[2,73.2],[3.6,70.6],[-2.5,66.8],[-8,60.5],[-14.5,47.8]],z=(M,S)=>{const[p]=ea(M,S),[y,k]=We(Ne(p,24,68),7.2);return Math.min(h0(M,S),h0(y,k)+.08)-.007};oo(a,g,1.5,z),cn(a,g,1.5,z,.55)}const h=io("picasso-service-pavement");oo(c,h,1.2,(g,z)=>h0(g,z)+.12),cn(c,h,1.2,(g,z)=>h0(g,z)+.12,.48);const x=[h[0],h[14],h[13],h[12]];Vo(r,x,.14,.125,.45,h0,!1,.8);{const g=[[24.2,3.6,-1.7,.12],[27.5,3.85,-1.8,.085],[33,3.95,-1.2,.08],[36.3,4,-.5,.08],[42.5,3.85,.8,.08],[46.1,3.8,1.6,.08],[49.05,4.3,2.5,.07]],z=[];for(let p=0;p+1<g.length;p++){const[y,k,P,D]=g[p],[q,A,T,E]=g[p+1],R=Math.max(2,Math.ceil((q-y)/1.4));for(let W=0;W<R;W++){const G=W/R,_=(W+1)/R,L=c0(y,q,G),C=c0(y,q,_),j=c0(k,A,G),U=c0(k,A,_),N=c0(P,T,G),B=c0(P,T,_),H=h0(...We(L,j))+c0(D,E,G),Y=h0(...We(C,U))+c0(D,E,_),[X,J]=We(L,j),[d0,M0]=We(C,U),[R0,L0]=We(L,N),[st,v0]=We(C,B);p===0&&W===0&&z.push([X,J]),z.push([d0,M0]),Ee(c,[[R0,H,L0],[X,H,J],[d0,Y,M0],[st,Y,v0]],.52)}}Vo(r,z,.14,.09,.48,h0,!1,.8);const M=[[-7.33,64.06],[-4.2,68.4],[-.2,72.1],[1.36,72.03]],S=[];for(let p=0;p+1<M.length;p++){const y=M[p],k=M[p+1],P=Math.hypot(k[0]-y[0],k[1]-y[1]);if(P<.05)continue;const D=Vt(y,[k[0]-y[0],k[1]-y[1]]),q=Math.max(2,Math.ceil(P/1.4));for(let A=0;A<q;A++){const T=c0(0,P,A/q),E=c0(0,P,(A+1)/q),[R,W]=s0(D,T,-.78),[G,_]=s0(D,E,-.78),[L,C]=s0(D,T,.3),[j,U]=s0(D,E,.3),N=h0(R,W)+.06,B=h0(G,_)+.06;A===0&&S.push([R,W]),S.push([G,_]),Ee(c,[[L,N,C],[R,N,W],[G,B,_],[j,B,U]],.52)}}Vo(r,S,.14,.07,.48,h0,!1,.8)}{const g=Ue.binStoreDetails.street.ramp,z=.13,M=z+g.width,S=4,p=(y,k,P)=>{const[D,q]=We(y,k);return[D,h0(D,q)+P,q]};for(let y=0;y<S;y++){const k=c0(g.to,g.from,y/S),P=c0(g.to,g.from,(y+1)/S),D=c0(.01,g.rise,y/S),q=c0(.01,g.rise,(y+1)/S);Ee(c,[p(k,M,D),p(k,z,D),p(P,z,q),p(P,M,q)],.14)}Ee(c,[p(0,M,g.rise),p(0,z,g.rise),p(1.55,z,g.rise),p(1.55,M,g.rise)],.14)}const b=io("picasso-beach-lane-concrete");oo(c,b,1.6,(g,z)=>h0(g,z)-.008),cn(c,b,1.6,(g,z)=>h0(g,z)-.008,.45),no(l,s1,0,n1,-1.7,1.7,1,.85,(g,z)=>h0(g,z)+.004,(g,z)=>[g,-z]);{const g=n1-.55,z=Math.ceil(g/1),M=(S,p,y)=>{const[k,P]=fn(S,p);return[k,h0(k,P)+y,P]};for(let S=0;S<z;S++){const p=c0(0,g,S/z),y=c0(0,g,(S+1)/z);Ee(c,[M(p,-1.65,.12),M(p,-2.95,.12),M(y,-2.95,.12),M(y,-1.65,.12)],.48)}Vo(r,[fn(0,-1.65),fn(g,-1.65)],.14,.125,.45,h0,!1,1)}const w=(g,z,M,S)=>{const p=M*.5,y=S*.5,k=z-p,P=z+p,D=g-y,q=g+y,A=(B,H)=>h0(...fn(B,H)),[T,E,R,W]=[A(D,k),A(D,P),A(q,k),A(q,P)],G=(B,H,Y)=>{const[X,J]=fn(B,H),d0=(H-k)/(P-k);return[X,c0(c0(T,E,d0),c0(R,W,d0),(B-D)/(q-D))+Y,J]},_=.035,L=Math.max(4,Math.round(M/.5));Ee(d,[G(D,P,.008),G(D,k,.008),G(q,k,.008),G(q,P,.008)],.045),Ee(d,[G(D,P,.015),G(D,k,.015),G(D+_,k,.015),G(D+_,P,.015)],.04),Ee(d,[G(q-_,P,.015),G(q-_,k,.015),G(q,k,.015),G(q,P,.015)],.04),Ee(d,[G(D,k+_,.015),G(D,k,.015),G(q,k,.015),G(q,k+_,.015)],.04),Ee(d,[G(D,P,.015),G(D,P-_,.015),G(q,P-_,.015),G(q,P,.015)],.04);const C=k+_,j=P-_,U=D+_,N=q-_;for(let B=0;B<L;B++){const H=c0(C,j,B/L),Y=c0(C,j,(B+1)/L),X=B/L*M,J=(B+1)/L*M;Qa(v,G(U,H,.016),G(U,Y,.016),G(N,Y,.016),G(N,H,.016),[X,0],[J,0],[J,.5],[X,.5])}};w(16,0,3.3,.38);{const[g,z]=Fn.mouth.grate.centre,[M,S]=wt(s1,g,z);w(M,-S,Fn.mouth.grate.length,Fn.mouth.grate.width)}no(m,s1,34.95,n1,-5.5,6.5,.55,.85,(g,z)=>h0(g,z)-.02,(g,z,M,S)=>[M,S]),no(m,s1,n1,40,-5.5,6.5,.85,.85,(g,z)=>h0(g,z)+.003,(g,z,M,S)=>[M,S]),cn(m,[fn(34.95,5.5),fn(34.95,-6.5),fn(40,-6.5),fn(40,5.5)],1.5,(g,z)=>h0(g,z)-.02,.45)}{const a=o(t),c=[Va[0],...Ba],l=[se(123,0),se(140.5,0)],r=io("picasso-service-pavement"),d=[d1,u1,Mn,io("picasso-formal-garden-courtyard"),r,io("picasso-hotel-apron"),io("picasso-beach-road-forecourt"),io("picasso-beach-lane-concrete"),io("picasso-west-lawn-strip"),io("picasso-west-brick-path")],v=(z,M)=>{let S=Math.min(Math.max(0,Yo(z,M,c)-3.2),Math.max(0,Yo(z,M,as)-1),Math.max(0,Yo(z,M,oa)-3),Math.max(0,Yo(z,M,l)-2.2));if(S>0){for(const R of d)if(S=Math.min(S,Vh(z,M,R)),S===0)break}const p=Tn(-112,-118,z)*Tn(-32,-38,M),y=c0(.1,.12,p);let k=S<=4?.35:c0(.35,y,Tn(4,8,S)),P=h0(z,M);const[D,q]=ea(z,M),A=z>=-15&&z<=12&&M>=45&&M<=78,T=D>=20&&D<=78&&q>=-4&&q<=8;if((A||T)&&(k=Math.max(k,.45),T||q<=9.5)){const[R,W]=We(Ne(D,20,74),7.5);P=Math.min(P,h0(R,W))}let E=P-k;return M>=100&&z>=10?E=Math.min(E,-2.65):M>=102.5&&z>=-60&&(E=Math.min(E,-2.05)),E},m=se(123,-6),u=se(123,3),i=Math.max(-75,se(123,0)[0]+18),f=[m,[-118,-35],[-145,-35],[-145,-95],[-115,-95],[-115,lo.z0],[lo.x1,lo.z0],[lo.x1,lo.z1],[-84,lo.z1],[-84,34],u];oo(a,f,2,v,[r]);const h=(z,M,S)=>{const p=ca(z,M,!1),y=(k,P,D,q,A,T,E,R,W)=>{const G=Math.max(A,E),_=Math.max(T,R),L=Math.min(A,E)-.04,C=Math.min(T,R)-.04,U=A+T>=E+R?W:[-W[0],0,-W[2]];Es(a,[k[0],L,k[1]],[P[0],C,P[1]],[P[0],_,P[1]],[k[0],G,k[1]],[D,L],[q,C],[q,_],[D,G],U)};for(let k=0;k+1<p.length;k++){const P=p[k].p,D=p[k+1].p,q=p[k].s,A=p[k+1].s,T=D[0]-P[0],E=D[1]-P[1],R=Math.hypot(T,E);if(R<1e-5)continue;const W=[-E/R,0,T/R],G=v(P[0],P[1]),_=v(D[0],D[1]),L=S(P[0],P[1]),C=S(D[0],D[1]),j=G-L,U=_-C;if(j*U<-1e-6){const N=-j/(U-j),B=[c0(P[0],D[0],N),c0(P[1],D[1],N)],H=c0(q,A,N),Y=c0(G,_,N);y(P,B,q,H,G,Y,L,Y,W),y(B,D,H,A,Y,_,Y,C,W)}else y(P,D,q,A,G,_,L,C,W)}};h([[-145,-35],[-118,-35],m],1,()=>0),h([u,[-84,34],[-84,lo.z1],[i,lo.z1]],1,()=>0);const x=-.27-.014,b=[-6,-5,-4,-3,-2,-1,0,1,2,3],w=b.map(z=>se(123,z)),g=z=>z<=-5?c0(0,x,Ne(z+6,0,1)):z>=2?c0(x,0,Ne(z-2,0,1)):x;for(let z=0;z+1<b.length;z++){const M=b[z],S=b[z+1],p=w[z],y=w[z+1],k=y[0]-p[0],P=y[1]-p[1],D=Math.hypot(k,P);if(D<1e-5)continue;const q=[-P/D,0,k/D],A=v(p[0],p[1]),T=v(y[0],y[1]),E=g(M),R=g(S),W=A-E,G=T-R,_=(L,C,j,U,N,B,H,Y)=>{const X=Math.max(N,H),J=Math.max(B,Y),d0=Math.min(N,H)-.04,M0=Math.min(B,Y)-.04,R0=N+B>=H+Y?q:[-q[0],0,-q[2]];Es(a,[L[0],d0,L[1]],[C[0],M0,C[1]],[C[0],J,C[1]],[L[0],X,L[1]],[j,d0],[U,M0],[U,J],[j,X],R0)};if(W*G<-1e-6){const L=-W/(G-W),C=[c0(p[0],y[0],L),c0(p[1],y[1],L)],j=c0(M,S,L),U=c0(A,T,L);_(p,C,M,j,A,U,E,U),_(C,y,j,S,U,T,U,R)}else _(p,y,M,S,A,T,E,R)}}{const a=o(e.sea),c=-120,l=220,r=106,d=330,v=-2.6,m=1.2,u=12,i=8;for(let f=0;f<u;f++){const h=c0(c,l,f/u),x=c0(c,l,(f+1)/u);for(let b=0;b<i;b++){const w=c0(r,d,b/i),g=c0(r,d,(b+1)/i),z=c0(v,m,b/i),M=c0(v,m,(b+1)/i);Qa(a,[h,z,w],[x,z,w],[x,M,g],[h,M,g],[h,w],[x,w],[x,g],[h,g])}}}}const Be=`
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
`;function $h(e){if(typeof document>"u")return Pt({key:`x3-sign-${e}-fallback`,surface:"PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){ PS s = newPS(); s.albedo = vec3(0.85); s.rough = 0.55; return s; }"});const o=document.createElement("canvas"),t=e==="picasso"||e==="juangris"||e==="comunidad"||e==="90miles";o.width=t?512:256,o.height=t?128:256;const n=o.getContext("2d");if(n)if(e==="picasso"||e==="juangris"){n.fillStyle="#f2efe8",n.fillRect(0,0,o.width,o.height),n.strokeStyle="#222938",n.lineWidth=6,n.strokeRect(6,6,o.width-12,o.height-12),n.fillStyle="#172235",n.font="bold 46px Georgia, serif",n.textAlign="center",n.textBaseline="middle";const c=e==="picasso"?"CALLE DE PICASSO":"CALLE DE JUAN GRIS";n.fillText(c,o.width/2,o.height/2+2,o.width-36),n.strokeStyle="rgba(80,80,75,0.22)",n.lineWidth=2;for(let l=64;l<o.width;l+=64)n.beginPath(),n.moveTo(l,8),n.lineTo(l,o.height-8),n.stroke()}else e==="moto-p"?(n.fillStyle="#0e4ea3",n.fillRect(0,0,256,256),n.strokeStyle="#f4f6f9",n.lineWidth=10,n.strokeRect(10,10,236,236),n.fillStyle="#ffffff",n.font="bold 150px Arial, sans-serif",n.textAlign="left",n.textBaseline="middle",n.fillText("P",32,118),n.strokeStyle="#ffffff",n.lineWidth=9,n.beginPath(),n.arc(146,198,22,0,Math.PI*2),n.stroke(),n.beginPath(),n.arc(212,198,22,0,Math.PI*2),n.stroke(),n.beginPath(),n.moveTo(146,198),n.lineTo(170,168),n.lineTo(202,168),n.lineTo(212,198),n.moveTo(192,150),n.lineTo(210,150),n.stroke()):e==="extintor"?(n.fillStyle="#c11818",n.fillRect(0,0,256,256),n.strokeStyle="#f5f5f5",n.lineWidth=8,n.strokeRect(8,8,240,240),n.fillStyle="#ffffff",n.fillRect(102,76,52,98),n.fillRect(114,56,28,22),n.beginPath(),n.moveTo(142,62),n.lineTo(180,48),n.lineTo(184,62),n.lineTo(144,72),n.fill(),n.font="bold 36px Arial, sans-serif",n.textAlign="center",n.textBaseline="middle",n.fillText("EXTINTOR",128,214)):e==="rubbish"?(n.fillStyle="#f4f2ec",n.fillRect(0,0,256,256),n.strokeStyle="#8a8a85",n.lineWidth=8,n.strokeRect(4,4,248,248),n.fillStyle="#1c1f24",n.textAlign="center",n.textBaseline="middle",n.font="bold 34px Arial, sans-serif",n.fillText("RUBBISH",128,56),n.font="bold 30px Arial, sans-serif",n.fillText("COLLECTION",128,96),n.fillStyle="#4a4e54",n.fillRect(36,128,184,3),n.fillStyle="#1c1f24",n.font="bold 32px Arial, sans-serif",n.fillText("DEPOSITO",128,168),n.fillText("BASURA",128,208)):e==="comunidad"?(n.fillStyle="#efeae0",n.fillRect(0,0,512,128),n.fillStyle="#1d2833",n.textAlign="center",n.textBaseline="middle",n.font="bold 34px Georgia, serif",n.fillText("COMUNIDAD VILLACANA",256,46),n.font="bold 30px Georgia, serif",n.fillText("OFICINAS",256,92)):e==="oficinas-board"?(n.fillStyle="#f2efe7",n.fillRect(0,0,256,256),n.strokeStyle="#3a424a",n.lineWidth=8,n.strokeRect(8,8,240,240),n.fillStyle="#22303c",n.textAlign="center",n.font="bold 24px Georgia, serif",n.fillText("OFICINAS",128,62),n.fillText("VILLACANA",128,96),n.fillStyle="#5c6770",n.fillRect(42,120,172,3),n.fillRect(52,146,152,8),n.fillRect(62,172,132,8),n.fillRect(58,198,140,8)):e==="90miles"?(n.fillStyle="#141618",n.fillRect(0,0,512,128),n.strokeStyle="#d8d4ca",n.lineWidth=4,n.strokeRect(6,6,500,116),n.fillStyle="#f4f2ec",n.textAlign="center",n.textBaseline="middle",n.font="italic bold 66px Georgia, serif",n.fillText("90 miles",256,66)):e==="wheelchair"&&(n.fillStyle="#0e4ea3",n.fillRect(0,0,256,256),n.strokeStyle="#f4f6f9",n.lineWidth=10,n.strokeRect(10,10,236,236),n.fillStyle="#ffffff",n.strokeStyle="#ffffff",n.lineWidth=16,n.lineCap="round",n.lineJoin="round",n.beginPath(),n.arc(114,62,16,0,Math.PI*2),n.fill(),n.beginPath(),n.moveTo(114,86),n.lineTo(116,148),n.lineTo(172,148),n.lineTo(192,196),n.moveTo(116,118),n.lineTo(158,118),n.stroke(),n.beginPath(),n.arc(114,166,44,.25*Math.PI,1.38*Math.PI),n.stroke());const s=new ra(o);s.anisotropy=4,s.needsUpdate=!0;const a=Pt({key:`x3-sign-${e}`,uniforms:{uSign:{value:s}},surface:Be+`
uniform sampler2D uSign;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  vec3 texC = texture2D(uSign, clamp(uv, 0.0, 1.0)).rgb;
  s.albedo = pow(max(texC, vec3(0.0)), vec3(2.2));
  s.emissive = x3Bounce(s.albedo, wn, 0.92);
  s.rough = 0.50;
  return s;
}`});return a.name=`x3-sign-${e}`,a}function Oh(e){const o=new Map,t=P=>{let D=o.get(P);return D||(D=$h(P),o.set(P,D)),D},n=Pt({key:"x3-asphalt",surface:Be+`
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
}`}),s=Pt({key:"x3-stripe",surface:Be+`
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
}`}),a=Pt({key:"x3-blue-paint",surface:Be+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float grit = vnoise2(wp.xz * 140.0);
  float wear = fbm2(wp.xz * 3.0);
  s.albedo = mix(vec3(0.14, 0.33, 0.56), vec3(0.24, 0.48, 0.74), wear) * (0.88 + 0.20 * grit);
  s.emissive = x3Bounce(s.albedo, wn, 0.64);
  s.rough = 0.82;
  s.height = 0.0011 * grit;
  return s;
}`}),c=Pt({key:"x3-concrete",surface:Be+`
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
}`}),l=Pt({key:"x3-lane-concrete",surface:Be+`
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
}`}),r=Pt({key:"x3-azulejo",surface:Be+`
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
}`}),d=Pt({key:"x3-gravel",surface:Be+`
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
}`}),v=Pt({key:"x3-bin-dado",surface:Be+`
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
}`}),m=Pt({key:"x3-plaster",surface:Be+`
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
}`}),u=Pt({key:"x3-sandstone",surface:Be+`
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
}`}),i=Pt({key:"x3-red-stripe",surface:Be+`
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
}`}),f=Pt({key:"x3-blue-bollard",surface:Be+`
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
}`}),h=Pt({key:"x3-car-paint",surface:Be+`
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
}`}),x=Pt({key:"x3-car-glass",surface:Be+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = vec3(0.035, 0.05, 0.065);
  s.emissive = x3Bounce(vec3(0.14, 0.18, 0.22), wn, 0.35);
  s.rough = 0.05;
  s.metal = 0.22;
  s.clear = 0.96;
  s.ccRough = 0.03;
  return s;
}`}),b=Pt({key:"x3-tyre",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = vec3(0.055, 0.055, 0.06) * (0.85 + 0.25 * vnoise(wp * 45.0));
  s.rough = 0.92;
  return s;
}`}),w=Pt({key:"x3-yellow-bin",surface:Be+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float scuff = fbm3(wp * 4.5);
  s.albedo = vec3(0.86, 0.66, 0.05) * (0.86 + 0.20 * scuff);
  s.emissive = x3Bounce(s.albedo, wn, 0.68);
  s.rough = 0.50;
  return s;
}`}),g=Pt({key:"x3-green-igloo",surface:Be+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float scuff = fbm3(wp * 4.0);
  s.albedo = vec3(0.08, 0.38, 0.18) * (0.88 + 0.18 * scuff);
  s.emissive = x3Bounce(s.albedo, wn, 0.65);
  s.rough = 0.42;
  s.clear = 0.22;
  return s;
}`}),z=Pt({key:"x3-grey-bin",surface:Be+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float scuff = fbm3(wp * 4.5);
  s.albedo = vec3(0.30, 0.32, 0.34) * (0.86 + 0.22 * scuff);
  s.emissive = x3Bounce(s.albedo, wn, 0.68);
  s.rough = 0.58;
  return s;
}`}),M=Pt({key:"x3-maroon-metal",surface:Be+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float slat = smoothstep(0.25, 0.75, fract(uv.y * 16.0));
  s.albedo = vec3(0.28, 0.10, 0.08) * (0.78 + 0.28 * slat);
  s.emissive = x3Bounce(s.albedo, wn, 0.68);
  s.metal = 0.32;
  s.rough = 0.52;
  s.height = slat * 0.003;
  return s;
}`}),S=Pt({key:"x3-foliage",params:{side:No},translucency:!0,surface:Be+`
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
}`}),p=Pt({key:"x3-sea",surface:`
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
}`}),y=Pt({key:"x3-breeze-block",surface:Be+`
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
}`}),k=Pt({key:"x3-cast-grate",surface:Be+`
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
}`});return{base:e,asphalt:n,asphaltStripe:s,disabledBlue:a,concrete:c,laneConcrete:l,azulejo:r,gravel:d,binDado:v,plaster:m,sandstone:u,redStripe:i,blueBollard:f,carPaint:h,carGlass:x,tyre:b,yellowBin:w,greenIgloo:g,greyBin:z,maroonMetal:M,leaf:S,sea:p,breezeBlock:y,castIronGrate:k,sign:t}}const f0=(e,o,t)=>new n0(e,o,t);function Yh(e,o,t){let n=t[0],s=1/0;for(let a=0;a+1<t.length;a++){const[c,l]=t[a],[r,d]=t[a+1],v=r-c,m=d-l,u=v*v+m*m,i=u>1e-9?Math.max(0,Math.min(1,((e-c)*v+(o-l)*m)/u)):0,f=c+v*i,h=l+m*i,x=(e-f)*(e-f)+(o-h)*(o-h);x<s&&(s=x,n=[f,h])}return n}function jc(e,o){const[t,n]=Yh(e,o,as);return h0(t,n)-.03}function Ie(e,o,t,n,s,a,c,l,r,d,v){const m=-s,u=n,i=(f,h,x)=>[o+n*f+m*x,h,t+s*f+u*x];e.quad(i(a,d,r),i(c,d,r),i(c,v,r),i(a,v,r)),e.quad(i(c,d,l),i(a,d,l),i(a,v,l),i(c,v,l)),e.quad(i(c,d,r),i(c,d,l),i(c,v,l),i(c,v,r)),e.quad(i(a,d,l),i(a,d,r),i(a,v,r),i(a,v,l)),e.quad(i(a,v,r),i(c,v,r),i(c,v,l),i(a,v,l)),e.quad(i(a,d,l),i(c,d,l),i(c,d,r),i(a,d,r))}function ko(e,o,t){const[n,s,a,c]=o,[l,r,d,v]=t;e.quad(c,a,d,v),e.quad(s,n,l,r),e.quad(a,s,r,d),e.quad(n,c,v,l),e.quad(v,d,r,l),e.quad(n,s,a,c)}function mc(e,o,t,n,s,a,c,l){const r=new n0(-Math.sin(t),0,Math.cos(t)).multiplyScalar(s*.5),d=o.clone().add(new n0(Math.cos(t)*n,a-c,Math.sin(t)*n)),v=o.clone().lerp(d,.48);v.y+=c*.28,e.seed=l,e.quad(pe(o),pe(v.clone().add(r)),pe(d),pe(v.sub(r)))}function Re(e,o,t,n,s,a,c,l){const r=t.clone().normalize(),d=Math.abs(r.y)>.92?f0(1,0,0):f0(0,1,0),v=r.clone().cross(d).normalize(),m=v.clone().cross(r).normalize(),u=Math.cos(a),i=Math.sin(a),f=v.clone().multiplyScalar(u).addScaledVector(m,i).multiplyScalar(s*.5),h=m.clone().multiplyScalar(u).addScaledVector(v,-i),x=o.clone().addScaledVector(r,n),b=o.clone().addScaledVector(r,n*.48).addScaledVector(h,c);e.seed=l,e.quad(pe(o),pe(b.clone().add(f)),pe(x),pe(b.clone().sub(f)))}function tc(e,o,t,n,s,a,c,l,r,d,v){const m=n.clone().addScaledVector(s,a);D0(e,n,m,.011,.004,4);for(let u=0;u<r;u++){const i=.25+.75*u/Math.max(1,r-1),f=n.clone().lerp(m,i),h=u*2.39996+t()*.55,x=c*I(t,.78,1.22),b=l*I(t,.8,1.2),w=x*I(t,.22,.65),g=x*I(t,.16,.44);mc(o,f,h,x,b,w,g,I(t,d,v))}}function En(e,o,t,n,s,a,c,l=18,r){const d=r??h0(s,a),v=n()*Math.PI*2,m=I(n,.18,.52),u=11;let i=f0(s,d-.18,a);for(let x=1;x<=u;x++){const b=x/u,w=Math.sin(b*Math.PI*.78)*m,g=f0(s+Math.cos(v)*w,d-.18+(c+.18)*b,a+Math.sin(v)*w),z=c0(.29,.145,(x-1)/u)*(x===1?1.12:1),M=c0(.29,.145,b)*(1+.05*(x%2*2-1));D0(e,i,g,z,M,7),i=g}const f=i.clone().add(f0(0,.34,0));D0(e,i.clone().add(f0(0,-.18,0)),f,.21,.16,7);for(let x=0;x<6;x++){const b=x/6*Math.PI*2+n()*.3,w=i.clone().add(f0(Math.cos(b)*.14,-.08,Math.sin(b)*.14)),g=i.clone().add(f0(Math.cos(b)*.44,-.68-n()*.28,Math.sin(b)*.44));D0(e,w,g,.036,.012,4)}const h=i.clone().add(f0(0,.18,0));for(let x=0;x<l;x++){const b=x<5?0:x<12?1:2,w=x*2.39996+n()*.28,g=Math.cos(w),z=Math.sin(w),M=-z,S=g,p=(b===0?1.85:b===1?2.55:2.35)*I(n,.88,1.14),y=b===0?1.35:b===1?.72:.12,k=b===0?-.15:b===1?-.85:-1.55,P=5;let D=h.clone();for(let q=1;q<=P;q++){const A=q/P,T=Math.sin(A*Math.PI*.85)*y+A*A*k,E=h.clone().add(f0(g*p*A,T,z*p*A));D0(o,D,E,c0(.028,.008,(q-1)/P),c0(.028,.005,A),4);const R=q===1?1:2;for(let W=0;W<R;W++){const G=(W+.5)/R,_=(q-1+G)/P;if(_<.16)continue;const L=D.clone().lerp(E,G),C=Math.sin(Math.min(1,(_-.12)/.88)*Math.PI),j=(.36+.44*C)*I(n,.88,1.12),U=.055+.03*C,N=I(n,.55,.88);for(const B of[-1,1]){const H=f0(M*B*.76+g*.48,.24-.55*_,S*B*.76+z*.48).normalize(),Y=L.clone().addScaledVector(H,j*.52);Y.y+=.05;const X=L.clone().addScaledVector(H,j);X.y-=j*.36;const J=f0(g*U*.5,.02,z*U*.5);t.seed=N,t.quad(pe(L),pe(Y.clone().add(J)),pe(X),pe(Y.clone().sub(J)))}}D=E}}}function Us(e,o,t,n,s,a,c,l=0){const r=h0(s,a)+l,d=1.05*c,v=f0(s,r-.16-l,a),m=f0(s+I(n,-.06,.06),r+d,a+I(n,-.06,.06));D0(e,v,m,.19*c,.15*c,7);const u=13;for(let i=0;i<u;i++){const f=i*2.39996+n()*.25,h=i<4?.88:i<9?.52:.16,x=(.72+n()*.28)*c,b=Math.cos(f),w=Math.sin(f),g=m.clone().add(f0(b*x*Math.cos(h),Math.sin(h)*x,w*x*Math.cos(h)));D0(o,m,g,.022*c,.014*c,4);const z=(.62+n()*.16)*c;for(let M=-3;M<=3;M++){const S=f+M*.26,p=z*(1-Math.abs(M)*.07),y=(.24-Math.abs(M)*.04)*c,k=(.28+Math.abs(M)*.05)*c;mc(t,g,S,p,.095*c,y,k,I(n,.42,.78))}}}function Xh(e,o,t,n,s,a,c=.16){const l=h0(n,s),r=l+c,d=f0(n,r+.68,s);D0(e,f0(n,l-.15,s),d,.19,.135,8);const v=f0(n,r+a,s);D0(o,d.clone().add(f0(0,-.06,0)),v,.115,.062,6);for(let m=0;m<18;m++){const u=m*2.39996+I(t,-.18,.18),i=m/18,f=f0(n+Math.cos(u)*.05,r+.56+i*.55,s+Math.sin(u)*.05),h=.28+I(t,.14,.62),x=n+Math.cos(u)*h,b=s+Math.sin(u)*h,w=f0(x,f.y+I(t,.16,.34),b),g=r+a*I(t,.62,.98),z=f0(x+Math.cos(u)*.05,g,b+Math.sin(u)*.05);if(D0(o,f,w,.088,.072,6),D0(o,w,z,.074,.042,6),m%2===0){const M=w.clone().lerp(z,.38),S=M.x+Math.cos(u+.35)*.22,p=M.z+Math.sin(u+.35)*.22,y=f0(S,M.y+.16,p),k=f0(S,g-I(t,.12,.36),p);D0(o,M,y,.058,.048,6),D0(o,y,k,.05,.03,6)}}}function Fc(e,o,t,n,s,a,c=0){const l=h0(n,s),r=f0(n,l+c+.42*a,s);D0(e,f0(n,l-.14,s),r,.085*a,.065*a,6);for(let d=0;d<20;d++){const v=d/20,m=d*2.39996+t()*.2,u=(.58+.26*(1-Math.abs(v-.5)))*a,i=(.58*v-.06)*a,f=.07*a,h=r.clone().add(f0(0,(v-.5)*.14*a,0));mc(o,h,m,u,.075*a,i,f,I(t,.32,.65))}}function ec(e,o,t,n,s,a=20,c=1,l=1){const r=s.length;if(r<2)return;const d=[];for(let u=0;u<r;u++){const i=s[Math.max(0,u-1)],f=s[Math.min(r-1,u+1)],h=f[0]-i[0],x=f[1]-i[1],b=Math.hypot(h,x)||1;d.push([x/b,-h/b])}const v=a+1,m=e.vertexCount;for(let u=0;u<r;u++){const[i,f]=s[u],[h,x]=d[u],b=l>1e-6?Math.max(0,Math.min(1,f/l)):0;for(let w=0;w<=a;w++){const g=w/a*Math.PI*2,z=Math.cos(g),M=Math.sin(g),S=w/a*c;e.vertex([o+z*i,t+f,n+M*i],i<1e-5?[0,x>=0?1:-1,0]:[z*h,x,M*h],S,b)}}for(let u=0;u+1<r;u++)for(let i=0;i<a;i++){const f=m+u*v+i,h=m+u*v+i+1,x=m+(u+1)*v+i,b=m+(u+1)*v+i+1;e.tri(h,f,x),e.tri(h,x,b)}}function Hs(e,o,t,n,s,a,c,l=10,r=6){const d=l+1,v=e.vertexCount;for(let m=0;m<=r;m++){const u=-Math.PI*.5+m/r*Math.PI,i=Math.cos(u),f=Math.sin(u);for(let h=0;h<=l;h++){const x=h/l*Math.PI*2,b=Math.cos(x),w=Math.sin(x),g=b*i,z=f,M=w*i;e.vertex([o+g*s,t+z*a,n+M*c],[g,z,M],h/l,m/r)}}for(let m=0;m<r;m++)for(let u=0;u<l;u++){const i=v+m*d+u,f=v+m*d+u+1,h=v+(m+1)*d+u,x=v+(m+1)*d+u+1;e.tri(f,i,h),e.tri(f,h,x)}}function Zh(e,o,t=2){let n=e.map(s=>[s[0],s[1]]);for(let s=0;s<t&&!(n.length<3);s++){const a=[];o||a.push(n[0]);const c=o?n.length:n.length-1;for(let l=0;l<c;l++){const r=n[l],d=n[(l+1)%n.length];a.push([r[0]*.75+d[0]*.25,r[1]*.75+d[1]*.25]),a.push([r[0]*.25+d[0]*.75,r[1]*.25+d[1]*.75])}o||a.push(n[n.length-1]),n=a}return n}function $s(e,o,t,n,s,a,c,l=0,r=.12,d=.38,v=2,m=h0){const u=v>0?Zh(n,c,v):[...n],i=u.length;if(i<(c?3:2))return;const h=s*.82*.5,x=a*.93,b=Math.min(.1,x*.2),w=Math.min(.075,h*.28),g=[];for(let p=0;p<i;p++){const y=u[c?(p-1+i)%i:Math.max(0,p-1)],k=u[p],P=u[c?(p+1)%i:Math.min(i-1,p+1)];let D=k[0]-y[0],q=k[1]-y[1];const A=Math.hypot(D,q);A>1e-6&&(D/=A,q/=A);let T=P[0]-k[0],E=P[1]-k[1];const R=Math.hypot(T,E);R>1e-6&&(T/=R,E/=R);let W=A>1e-6&&R>1e-6?D+T:R>1e-6?T:D,G=A>1e-6&&R>1e-6?q+E:R>1e-6?E:q;const _=Math.hypot(W,G)||1;W/=_,G/=_;const L=-G,C=W;let j=1;if(A>1e-6&&R>1e-6){const U=L*-q+C*D;j=U>.4?Math.min(1.35,1/U):1.35}g.push({rx:L,rz:C,scale:j})}const z=u.map(([p,y])=>m(p,y)),M=(p,y,k)=>[u[p][0]+g[p].rx*y*g[p].scale,k,u[p][1]+g[p].rz*y*g[p].scale],S=c?i:i-1;for(let p=0;p<S;p++){const y=(p+1)%i,k=z[p]-.14,P=z[y]-.14,D=z[p]+l+x,q=z[y]+l+x,A=D-b,T=q-b;e.quad(M(p,h,k),M(y,h,P),M(y,h*.96,T),M(p,h*.96,A)),e.quad(M(p,h*.96,A),M(y,h*.96,T),M(y,h-w,q),M(p,h-w,D)),e.quad(M(y,-h,P),M(p,-h,k),M(p,-h*.96,A),M(y,-h*.96,T)),e.quad(M(y,-h*.96,T),M(p,-h*.96,A),M(p,-(h-w),D),M(y,-(h-w),q)),e.quad(M(p,-(h-w),D),M(p,h-w,D),M(y,h-w,q),M(y,-(h-w),q)),e.quad(M(p,h,k),M(p,-h,k),M(y,-h,P),M(y,h,P))}if(!c){const p=z[0]-.14,y=z[0]+l+x;e.quad(M(0,-h,p),M(0,h,p),M(0,h-w,y),M(0,-(h-w),y));const k=i-1,P=z[k]-.14,D=z[k]+l+x;e.quad(M(k,h,P),M(k,-h,P),M(k,-(h-w),D),M(k,h-w,D))}for(let p=0;p<S;p++){const y=u[p],k=u[(p+1)%i],P=k[0]-y[0],D=k[1]-y[1],q=Math.hypot(P,D);if(q<.04)continue;const A=P/q,T=D/q,E=-T,R=A,W=Math.max(1,Math.round(q/.19));for(let G=0;G<W;G++){const _=(G+.5+I(t,-.22,.22))/W,L=y[0]+P*_,C=y[1]+D*_,j=m(L,C)+l,U=a>.9?4:3;for(const N of[-1,1])for(let B=0;B<U;B++){const H=(B+.5+I(t,-.2,.2))/U,Y=j+a*(.08+.84*H),X=N*h*(B===U-1?.88:.98),J=f0(L+E*X,Y,C+R*X),d0=f0(E*N*I(t,.45,.95)+A*I(t,-.75,.75),I(t,-.22,.62),R*N*I(t,.45,.95)+T*I(t,-.75,.75));Re(o,J,d0,I(t,.12,.19),I(t,.08,.13),I(t,-1.1,1.1),.02,I(t,r,d))}for(const N of[-.6,0,.6]){const B=N*h+I(t,-.04,.04),H=f0(L+E*B,j+a*I(t,.88,.97),C+R*B),Y=f0(E*I(t,-.65,.65)+A*I(t,-.75,.75),I(t,.28,.8),R*I(t,-.65,.65)+T*I(t,-.75,.75));Re(o,H,Y,I(t,.13,.2),I(t,.09,.14),I(t,-1.2,1.2),.022,I(t,r,d))}}}}function Os(e,o,t,n,s,a,c=0){const l=h0(n,s)+c,r=f0(n,l-.14,s),d=16;for(let v=0;v<d;v++){const m=v<6?0:v<12?1:2,u=v*2.39996+I(t,-.22,.22),i=(m===0?.22:m===1?.52:.76)*a*I(t,.82,1.18),f=(m===0?1.42:m===1?1.12:.78)*a*I(t,.86,1.14),h=Math.cos(u),x=Math.sin(u),b=f0(n+h*i,l+f,s+x*i);D0(e,r,b,.026*a,.015*a,5);const w=(m===0?.78:m===1?.88:.74)*a*I(t,.88,1.14),g=(.28+.08*(1-m*.2))*a*I(t,.88,1.14),z=f0(h*.82,m===0?.72:m===1?.42:.16,x*.82).normalize(),M=b.clone().addScaledVector(z,w*.54),S=f0(h*.94,m===0?.24:m===1?-.14:-.36,x*.94).normalize(),p=I(t,.44,.82);Re(o,b,z,w*.62,g,I(t,-.35,.35),.045*a,p),Re(o,M,S,w*.58,g*.86,I(t,-.45,.45),.035*a,p+.04)}}function za(e,o,t,n,s,a,c,l,r=0,d=.14,v=.38,m=h0){const u=l?s.length:s.length-1,i=a*.76,f=c*.9;for(let h=0;h<u;h++){const x=s[h],b=s[(h+1)%s.length],w=b[0]-x[0],g=b[1]-x[1],z=Math.hypot(w,g);if(z<.05)continue;const M=w/z,p=-(g/z),y=M,k=Math.max(1,Math.ceil(z/1.2));for(let q=0;q<k;q++){const A=q/k,T=(q+1)/k,E=x[0]+w*A,R=x[1]+g*A,W=x[0]+w*T,G=x[1]+g*T,_=m(E,R),L=m(W,G),C=i*.5,j=[[E-p*C,_-.12,R-y*C],[W-p*C,L-.12,G-y*C],[W+p*C,L-.12,G+y*C],[E+p*C,_-.12,R+y*C]],U=[[E-p*C*.94,_+r+f,R-y*C*.94],[W-p*C*.94,L+r+f,G-y*C*.94],[W+p*C*.94,L+r+f,G+y*C*.94],[E+p*C*.94,_+r+f,R+y*C*.94]];ko(e,j,U)}const D=Math.max(1,Math.round(z/.42));for(let q=0;q<D;q++){const A=(q+.5)/D,T=x[0]+w*A+(n()-.5)*.06,E=x[1]+g*A+(n()-.5)*.06,R=m(T,E),W=R+r,G=f0(T,R-.12,E),_=f0(T,W+c*I(n,.78,.88),E);D0(o,G,_,.018,.008,4),tc(o,t,n,_.clone(),f0((n()-.5)*.4,.92,(n()-.5)*.4).normalize(),.1,.22,.12,5,d,v);for(const L of[-1,1]){const C=W+c*I(n,.36,.72),j=f0(T,C,E),U=f0(p*L,I(n,.08,.45),y*L).normalize();tc(o,t,n,j,U,a*.44,.21,.11,4,d,v)}}}}function Si(e,o,t,n,s,a,c,l,r=36,d=0,v=.14,m=.4){const i=c*.84*.5,f=l*.94,h=Math.min(.11,f*.18),x=Math.min(.085,i*.24),b=[],w=[],g=[];for(let A=0;A<r;A++){const T=A/r*Math.PI*2,E=Math.cos(T),R=Math.sin(T);b.push(E),w.push(R),g.push(h0(n+E*a,s+R*a))}const z=(A,T,E)=>[n+b[A]*T,E,s+w[A]*T],M=a+i,S=a+i*.98,p=a+i-x,y=Math.max(.2,a-i),k=Math.max(.2,a-i*.98),P=Math.max(.2,a-i+x);for(let A=0;A<r;A++){const T=(A+1)%r,E=g[A]-.12,R=g[T]-.12,W=g[A]+d+f,G=g[T]+d+f,_=W-h,L=G-h;e.quad(z(T,M,R),z(A,M,E),z(A,S,_),z(T,S,L)),e.quad(z(T,S,L),z(A,S,_),z(A,p,W),z(T,p,G)),e.quad(z(A,y,E),z(T,y,R),z(T,k,L),z(A,k,_)),e.quad(z(A,k,_),z(T,k,L),z(T,P,G),z(A,P,W)),e.quad(z(A,P,W),z(T,P,G),z(T,p,G),z(A,p,W)),e.quad(z(T,y,R),z(A,y,E),z(A,M,E),z(T,M,R))}const D=2*Math.PI*a,q=Math.max(r*2,Math.round(D/.21));for(let A=0;A<q;A++){const T=(A+I(t,-.25,.25))/q*Math.PI*2,E=Math.cos(T),R=Math.sin(T),W=-R,G=E,_=h0(n+E*a,s+R*a)+d;for(let L=0;L<3;L++){const C=(L+.5+I(t,-.18,.18))/3,j=_+l*(.14+.78*C),U=a+i*(L===2?.88:.96),N=f0(n+E*U,j,s+R*U);for(let B=0;B<2;B++){const H=I(t,-.85,.85),Y=f0(E*I(t,.45,.95)+W*H,I(t,-.25,.65),R*I(t,.45,.95)+G*H);Re(o,N,Y,I(t,.16,.24),I(t,.11,.16),I(t,-1.1,1.1),I(t,.015,.035),I(t,v,m))}}for(let L=0;L<2;L++){const C=_+l*(.34+.42*L+I(t,-.06,.06)),j=Math.max(.2,a-i*.94),U=f0(n+E*j,C,s+R*j),N=I(t,-.75,.75),B=f0(-E*I(t,.45,.9)+W*N,I(t,-.15,.55),-R*I(t,.45,.9)+G*N);Re(o,U,B,I(t,.16,.23),I(t,.11,.16),I(t,-1,1),.025,I(t,v,m))}for(const L of[-i*.62,0,i*.62]){const C=a+L+I(t,-.05,.05),j=f0(n+E*C,_+l*I(t,.88,.96),s+R*C),U=f0(E*I(t,-.65,.65)+W*I(t,-.75,.75),I(t,.28,.78),R*I(t,-.65,.65)+G*I(t,-.75,.75));Re(o,j,U,I(t,.17,.25),I(t,.12,.17),I(t,-1.2,1.2),.025,I(t,v,m))}}}function Dn(e,o,t,n,s,a,c,l,r,d=.24,v=5,m){const u=m??h0(n,s),i=a*I(t,.34,.42),f=f0(n,u-.18,s),h=f0(n+I(t,-.14,.14),u+i*.55,s+I(t,-.14,.14)),x=f0(n+I(t,-.22,.22),u+i,s+I(t,-.22,.22));D0(e,f,h,d*1.15,d*.92,8),D0(e,h,x,d*.92,d*.74,8);for(let b=0;b<v;b++){const w=b/v*Math.PI*2+I(t,-.35,.35),g=c*I(t,.35,.56),z=(a-i)*I(t,.44,.65),M=x.clone().add(f0(Math.cos(w)*g,z,Math.sin(w)*g));D0(e,x,M,d*.52,d*.32,7);for(let S=0;S<3;S++){const p=w+(S-1)*.65+I(t,-.22,.22),y=c*I(t,.32,.55),k=(a-i)*I(t,.18,.46),P=M.clone().add(f0(Math.cos(p)*y,k,Math.sin(p)*y));D0(e,M,P,d*.28,d*.11,5);for(let D=0;D<4;D++){const q=p+(D-1.5)*.85+t()*.3,A=f0(Math.cos(q),I(t,-.15,.58),Math.sin(q)).normalize(),T=M.clone().lerp(P,.55+.45*(D/3));tc(e,o,t,T,A,I(t,.65,1.15),I(t,.42,.68),I(t,.24,.38),7,l,r)}}}}function Kh(e,o,t,n,s,a,c,l=.34){const r=h0(n,s),d=a*I(t,.33,.39),v=f0(n,r-.22,s),m=f0(n+I(t,-.12,.12),r+d*.54,s+I(t,-.12,.12)),u=f0(n+I(t,-.18,.18),r+d,s+I(t,-.18,.18));D0(e,v,m,l*1.18,l*.94,8),D0(e,m,u,l*.94,l*.78,8);const i=(x,b,w)=>{for(let g=0;g<w;g++){const z=g*2.39996+t()*.65,M=I(t,-.45,.72),S=b*I(t,.08,.68),p=Math.cos(M),y=f0(Math.cos(z)*p,Math.sin(M),Math.sin(z)*p),k=x.clone().addScaledVector(y,S),P=y.clone().add(f0(I(t,-.35,.35),I(t,-.25,.42),I(t,-.35,.35))),D=I(t,.45,.75),q=D*I(t,.68,.86);Re(o,k,P,D,q,I(t,-1.25,1.25),D*I(t,.08,.18),I(t,1.55,1.98))}},f=7;for(let x=0;x<f;x++){const b=x/f*Math.PI*2+I(t,-.24,.24),w=x%3===0,g=c*I(t,w?.3:.42,w?.5:.64),z=(a-d)*I(t,w?.48:.28,w?.68:.52),M=u.clone().add(f0(Math.cos(b)*g,z,Math.sin(b)*g));D0(e,u,M,l*.54,l*.32,7);for(let S=0;S<4;S++){const p=b+(S-1.5)*.54+I(t,-.18,.18),y=c*I(t,.32,.56),k=(a-d)*I(t,w?.16:.04,w?.44:.34),P=M.clone().add(f0(Math.cos(p)*y,k,Math.sin(p)*y));P.y=Math.max(r+4.35,P.y),D0(e,M,P,l*.28,l*.11,5);const D=M.clone().lerp(P,.58);i(D,.95,10);for(let q=0;q<3;q++){const A=p+(q-1)*.72+I(t,-.22,.22),T=I(t,.85,1.45),E=I(t,-.18,.78),R=M.clone().lerp(P,.7+.3*(q/2)),W=R.clone().add(f0(Math.cos(A)*T,E,Math.sin(A)*T));W.y=Math.max(r+4.15,W.y),D0(e,R,W,.036,.012,4),i(W,1.05,14)}}}const h=r+a*.76;for(let x=0;x<18;x++){const b=x*2.39996+t()*.4,w=c*I(t,.14,.72),g=h+(1-w/(c*.85)*.55)*a*.19+I(t,-.4,.45);i(f0(n+Math.cos(b)*w,g,s+Math.sin(b)*w),1.15,10)}}function ho(e,o,t,n,s=3,a=0,c=0){if(o.length<2)return;const l=[],r=[],d=o.length;for(let p=0;p+1<d;p++){const y=o[Math.max(0,p-1)],k=o[p],P=o[p+1],D=o[Math.min(d-1,p+2)],q=t[Math.max(0,p-1)],A=t[p],T=t[p+1],E=t[Math.min(d-1,p+2)],R=p===d-2?s+1:s;for(let W=0;W<R;W++){const G=W/s,_=G*G,L=_*G,C=(j,U,N,B)=>.5*(2*U+(-j+N)*G+(2*j-5*U+4*N-B)*_+(-j+3*U-3*N+B)*L);l.push(f0(C(y.x,k.x,P.x,D.x),C(y.y,k.y,P.y,D.y),C(y.z,k.z,P.z,D.z))),r.push(Math.max(.004,C(q,A,T,E)))}}const v=l.length,m=n+1,u=[];for(let p=0;p<v;p++){const y=l[Math.max(0,p-1)],k=l[Math.min(v-1,p+1)];u.push(k.clone().sub(y).normalize())}const i=[],f=[],h=u[0],x=Math.abs(h.y)>.92?f0(1,0,0):f0(0,1,0);let b=h.clone().cross(x).normalize();for(let p=0;p<v;p++){const y=u[p],k=b.clone().addScaledVector(y,-b.dot(y));b=k.lengthSq()>1e-8?k.normalize():y.clone().cross(Math.abs(y.y)>.9?f0(1,0,0):f0(0,1,0)).normalize();const P=y.clone().cross(b).normalize();i.push(b.clone()),f.push(P)}const w=[],g=[],z=[0];for(let p=1;p<v;p++)z.push(z[p-1]+l[p].distanceTo(l[p-1]));for(let p=0;p<v;p++){const y=p/Math.max(1,v-1),k=p===0?r[1]-r[0]:p===v-1?r[v-1]-r[v-2]:(r[p+1]-r[p-1])*.5,P=p===0?Math.max(1e-4,z[1]-z[0]):p===v-1?Math.max(1e-4,z[v-1]-z[v-2]):Math.max(1e-4,(z[p+1]-z[p-1])*.5),D=k/P,q=[],A=[];for(let T=0;T<=n;T++){const E=T/n*Math.PI*2,R=Math.cos(E),W=Math.sin(E),G=i[p].clone().multiplyScalar(R).addScaledVector(f[p],W),_=a>0?1+a*(.62*Math.sin(E*5+c+y*4.2)+.38*Math.cos(E*3-c*1.3+y*6.5)):1,L=r[p]*_,C=l[p].clone().addScaledVector(G,L),j=G.clone().addScaledVector(u[p],-D).normalize();q.push(pe(C)),A.push(pe(j))}w.push(q),g.push(A)}const M=e.vertexCount;for(let p=0;p<v;p++){const y=z[p];for(let k=0;k<=n;k++)e.vertex(w[p][k],g[p][k],k/n*(2*Math.PI*r[p]),y)}for(let p=0;p+1<v;p++)for(let y=0;y<n;y++){const k=M+p*m+y,P=M+p*m+y+1,D=M+(p+1)*m+y,q=M+(p+1)*m+y+1;e.tri(k,P,q),e.tri(k,q,D)}const S=(p,y)=>{const k=y?u[p]:u[p].clone().negate(),P=pe(k),D=l[p].clone().addScaledVector(k,y?r[p]*.25:0),q=e.vertex(pe(D),P,0,0),A=e.vertexCount;for(let T=0;T<n;T++)e.vertex(w[p][T],P,0,0);for(let T=0;T<n;T++){const E=(T+1)%n;y?e.tri(q,A+T,A+E):e.tri(q,A+E,A+T)}};S(0,!1),S(v-1,!0)}function k1(e,o,t,n,s,a,c){const l=n.clone().normalize(),r=t.clone(),d=t.clone().addScaledVector(l,.1),v=t.clone().addScaledVector(l,.23),m=t.clone().addScaledVector(l,.34),u=t.clone().addScaledVector(l,.41);ho(e,[r,d,v,m,u],[s,a*.96,a*1.12,a*.88,a*.34],14,2,.1,o()*Math.PI*2);for(let i=0;i<5;i++){const f=i/5*Math.PI*2+I(o,-.28,.28),h=v.clone().add(f0(Math.cos(f)*a*.32,-.03,Math.sin(f)*a*.32)),x=h.clone().add(f0(Math.cos(f)*a*.56,I(o,.02,.09),Math.sin(f)*a*.56)),b=x.clone().add(f0(Math.cos(f)*a*.22,.05,Math.sin(f)*a*.22));ho(e,[h,x,b],[a*.46,a*.4,a*.14],10,2,.08,i)}for(let i=0;i<c;i++){const f=i/c*Math.PI*2+I(o,-.32,.32),h=a*I(o,.22,.68),x=m.clone().add(f0(Math.cos(f)*h,I(o,-.05,.04),Math.sin(f)*h)),b=I(o,.22,.42),w=I(o,.06,.18),g=x.clone().add(f0(Math.cos(f)*w*.68,b*.52,Math.sin(f)*w*.68)),z=g.clone().add(f0(Math.cos(f+I(o,-.3,.3))*w*.36,b*.48,Math.sin(f+I(o,-.3,.3))*w*.36)),M=I(o,.02,.03);if(ho(e,[x,g,z],[M,M*.58,.007],8,2),i%2===0){const S=f+(i%4===0?.65:-.65),p=I(o,.14,.24),y=g.clone().add(f0(Math.cos(S)*p*.55,p*.84,Math.sin(S)*p*.55));ho(e,[g,g.clone().lerp(y,.55),y],[M*.55,M*.35,.006],6,1)}}}function Jh(e,o,t,n){const s=h0(t,n),a=(f,h,x)=>f0(t+f,s+h,n+x),c=[a(0,-.2,0),a(.014,.16,-.01),a(.044,.66,-.026),a(.056,1.24,-.016),a(.02,1.76,.016),a(-.02,2.18,.028)];ho(e,c,[.3,.236,.204,.194,.21,.242],16,3,.055,.4);for(let f=0;f<5;f++){const h=f/5*Math.PI*2+I(o,-.22,.22),x=a(Math.cos(h)*.26,-.18,Math.sin(h)*.26),b=a(Math.cos(h)*.18,.12,Math.sin(h)*.18),w=a(Math.cos(h)*.09,.48,Math.sin(h)*.09);ho(e,[x,b,w],[.105,.078,.032],10,2)}const r=c[c.length-1];ho(e,[a(-.08,1.84,.05),a(-.22,1.96,.1),a(-.28,2.02,.12)],[.082,.056,.024],10,2,.08,1.1);const d=[r.clone().add(f0(.04,-.04,-.02)),a(.24,2.66,-.15),a(.42,3.2,-.27),a(.48,3.68,-.34),a(.46,4.04,-.34)];ho(e,d,[.158,.136,.122,.114,.124],12,3,.05,.9),k1(e,o,d[4],f0(.06,1,-.05),.124,.182,8);const v=[d[2].clone(),a(.64,3.38,-.18),a(.79,3.68,-.09)];ho(e,v,[.106,.092,.1],12,2,.06,2.1),k1(e,o,v[2],f0(.26,.95,.14),.1,.154,7);const m=[r.clone().add(f0(-.04,-.04,.02)),a(-.24,2.62,.14),a(-.38,3.16,.25),a(-.44,3.64,.3),a(-.4,3.98,.29)];ho(e,m,[.152,.132,.118,.11,.12],12,3,.05,1.7),k1(e,o,m[4],f0(-.08,1,.06),.12,.176,8);const u=[r.clone().add(f0(-.1,.08,.06)),a(-.46,2.64,.28),a(-.76,3,.45),a(-.84,3.44,.49)];ho(e,u,[.122,.102,.092,.1],12,3,.06,2.8),k1(e,o,u[3],f0(-.18,.98,.12),.1,.152,7);const i=[r.clone().add(f0(-.02,0,-.04)),a(-.08,2.74,-.34),a(-.14,3.28,-.56),a(-.12,3.72,-.62)];ho(e,i,[.132,.112,.1,.108],12,3,.05,3.6),k1(e,o,i[3],f0(-.04,.98,-.18),.108,.156,7)}function Qh(e,o,t,n,s,a,c){const l=h0(s,a),r=[f0(s,l-.2,a),f0(s,l+c*.35,a),f0(s,l+c*.72,a),f0(s,l+c,a)];ho(e,r,[.3,.22,.12,.028],12,3);const d=19;for(let m=0;m<d;m++){const u=m/(d-1),i=l+c0(2.4,c-.18,u),f=c0(3.45,.38,Math.pow(u,.9)),h=m<7?8:m<14?7:6,x=m*.68;for(let b=0;b<6;b++){const w=x+b/6*Math.PI*2+I(n,-.18,.18),g=f0(s+Math.cos(w)*.14,i-.04,a+Math.sin(w)*.14),z=f0(Math.cos(w)*.85,.52,Math.sin(w)*.85);Re(t,g,z,c0(.64,.28,u),c0(.24,.13,u),I(n,-.45,.45),.035,I(n,.08,.24))}for(let b=0;b<h;b++){const w=x+b/h*Math.PI*2+I(n,-.07,.07),g=Math.cos(w),z=Math.sin(w),M=-z,S=g,p=f0(s,i,a),y=f0(s+g*f*.56,i-f*.06,a+z*f*.56),k=f0(s+g*f,i+f*.19,a+z*f);D0(e,p,y,c0(.052,.02,u),c0(.032,.012,u),5),D0(o,p.clone().lerp(y,.18),y.clone().add(f0(0,.03,0)),c0(.14,.06,u),c0(.11,.045,u),6),D0(o,y.clone().add(f0(0,.03,0)),k.clone().add(f0(0,.04,0)),c0(.11,.045,u),c0(.042,.018,u),6);const P=Math.max(5,Math.round(f*4.2));for(let D=1;D<=P;D++){const q=D/P,A=q<.56?p.clone().lerp(y,q/.56):y.clone().lerp(k,(q-.56)/.44),T=c0(1,.58,q*.72)*c0(1,.48,u);for(const E of[-1,1]){const R=f0(g*.64+M*E*.74,I(n,.24,.58),z*.64+S*E*.74);Re(t,A,R,I(n,.34,.48)*T,I(n,.14,.2)*T,I(n,-.55,.55),.03,I(n,.08,.3));const W=f0(g*.42+M*E*.46,I(n,.72,1.08),z*.42+S*E*.46);Re(t,A.clone().add(f0(0,.03,0)),W,I(n,.24,.36)*T,I(n,.11,.16)*T,I(n,-.7,.7),.025,I(n,.1,.34))}}for(let D=0;D<4;D++){const q=f0(g*.78+M*(D-1.5)*.36,I(n,.55,.98),z*.78+S*(D-1.5)*.36);Re(t,k,q,c0(.38,.2,u),c0(.15,.09,u),I(n,-.45,.45),.025,I(n,.1,.32))}}}const v=f0(s,l+c-.22,a);D0(o,v,v.clone().add(f0(0,.65,0)),.075,.014,6);for(let m=0;m<10;m++){const u=m*2.39996+n()*.22,i=v.clone().add(f0(Math.cos(u)*.05,m*.06,Math.sin(u)*.05)),f=f0(Math.cos(u)*.32,1,Math.sin(u)*.32);Re(t,i,f,I(n,.26,.38),I(n,.1,.15),I(n,-.45,.45),.02,I(n,.08,.28))}}function tf(e,o,t,n,s,a,c,l,r){const d=h0(n,s),v=I(t,-.07,.07),m=I(t,-.07,.07),u=t()*Math.PI*2,i=10,f=[0,.16,.38,.58,.75,.87,.94],h=[.94,.98,.94,.82,.64,.38,.18],x=[];for(let p=0;p<f.length;p++){const y=f[p],k=p===0?d-.22:d+a*y,P=n+v*y,D=s+m*y,q=c*h[p],A=[];for(let T=0;T<i;T++){const E=T/i*Math.PI*2+u*.25,R=1+.08*Math.sin(E*2+u+y*3.1)+.05*Math.cos(E*3-u*1.4+y*4.5),W=q*R;A.push([P+Math.cos(E)*W,k,D+Math.sin(E)*W])}x.push(A)}for(let p=0;p+1<x.length;p++){const y=x[p],k=x[p+1];for(let P=0;P<i;P++){const D=(P+1)%i;e.quad(y[D],y[P],k[P],k[D])}}const b=[n+v*.97,d+a*.97,s+m*.97],w=x[x.length-1],g=[0,1,0],z=e.vertex(b,g,0,0);for(let p=0;p<i;p++){const y=(p+1)%i,k=e.vertex(w[y],g,0,0),P=e.vertex(w[p],g,0,0);e.tri(z,k,P)}const M=12;for(let p=0;p<M;p++){const y=.06+p/(M-1)*.88,k=d+a*y,P=n+v*y,D=s+m*y,q=y<.36?c0(.95,.98,y/.36):c0(.98,.22,Math.pow((y-.36)/.64,1.25)),A=c*q,T=8;for(let E=0;E<T;E++){const R=u+p*.48+E/T*Math.PI*2+I(t,-.18,.18),W=Math.cos(R),G=Math.sin(R),L=W*l+G*r>-.15?4:1,C=f0(P+W*A*.9,k,D+G*A*.9),j=-G,U=W;for(let N=0;N<L;N++){const B=C.clone().add(f0(j*I(t,-.16,.16)+W*I(t,-.04,.05),I(t,-.2,.22),U*I(t,-.16,.16)+G*I(t,-.04,.05))),H=f0(W*I(t,.36,.72)+j*I(t,-.34,.34),I(t,.65,1.08),G*I(t,.36,.72)+U*I(t,-.34,.34)),Y=c0(.37,.23,y)*I(t,.84,1.18),X=Y*I(t,.44,.58);Re(o,B,H,Y,X,I(t,-.75,.75),Y*.09,I(t,.1,.46))}}}const S=f0(n+v*.94,d+a*.92,s+m*.94);for(let p=0;p<12;p++){const y=p*2.39996+t()*.35,k=c*I(t,.06,.24),P=S.clone().add(f0(Math.cos(y)*k,I(t,-.14,.16),Math.sin(y)*k)),D=f0(Math.cos(y)*I(t,.28,.55),I(t,.75,1.05),Math.sin(y)*I(t,.28,.55)),q=I(t,.23,.33);Re(o,P,D,q,q*I(t,.46,.6),I(t,-.8,.8),q*.09,I(t,.12,.44))}}function zi(e,o,t,n,s,a=0){const c=o(e.base.ironGreen),l=o(e.base.steel),r=o(e.base.ceramicWhite),d=h0(t,n)+a;D0(c,f0(t,d-.18-a,n),f0(t,d+.04,n),.075,.075,8),Ie(c,t,n,1,0,-.14,.14,-.14,.14,d-.02,d+.035);for(const f of[-.1,.1])for(const h of[-.1,.1])D0(l,f0(t+f,d+.03,n+h),f0(t+f,d+.055,n+h),.012,.012,6);const v=d+s-.56;D0(c,f0(t,d+.035,n),f0(t,d+.52,n),.095,.068,10),D0(c,f0(t,d+.52,n),f0(t,v,n),.056,.038,10),D0(c,f0(t,d+.49,n),f0(t,d+.55,n),.088,.078,10);const m=v+.09,u=m+.28,i=u+.19;D0(c,f0(t,v,n),f0(t,m,n),.065,.14,6),D0(r,f0(t,m,n),f0(t,u,n),.135,.195,6);for(let f=0;f<6;f++){const h=f/6*Math.PI*2;D0(c,f0(t+Math.cos(h)*.142,m,n+Math.sin(h)*.142),f0(t+Math.cos(h)*.202,u,n+Math.sin(h)*.202),.011,.011,4)}D0(c,f0(t,u,n),f0(t,i,n),.25,.025,6),D0(c,f0(t,i,n),f0(t,i+.08,n),.024,.008,6)}function ki(e,o,t,n,s=.87){const a=o(e.redStripe),c=o(e.base.ironBlack),l=h0(t,n);ec(c,t,l,n,[[.094,-.14],[.092,.015],[.086,.035],[.075,.045]],20,1,.2);const r=.074;ec(a,t,l,n,[[r,.01],[r,s*.34],[r,s*.69],[r,s-.042],[r*.94,s-.022],[r*.72,s-.007],[r*.36,s],[0,s+.004]],20,1,s)}function Pi(e,o,t,n,s=0){const a=o(e.base.painted),c=o(e.base.lifeRing),l=o(e.redStripe),r=o(e.base.ironBlack),d=o(e.base.steel),v=n[0]-t[0],m=n[1]-t[1],u=Math.hypot(v,m)||1,i=v/u,f=m/u,h=h0(t[0],t[1]),x=h0(n[0],n[1]);Ie(r,t[0],t[1],i,f,-.21,.21,-.19,.19,h-.12,h+.08),Ie(a,t[0],t[1],i,f,-.19,.19,-.17,.17,h+.08,h+1.04),Ie(c,t[0],t[1],i,f,-.2,.2,-.18,.18,h+1.04,h+1.12),D0(d,f0(t[0]-f*.17,h+.95,t[1]+i*.17),f0(t[0]-f*.25,h+.95,t[1]+i*.25),.075,.068,12);const b=-f,w=i,g=.21,z=f0(t[0]+b*g+i*.05,h+.95,t[1]+w*g+f*.05),M=f0(n[0]+b*g-i*.02,x+.95,n[1]+w*g-f*.02),S=z.distanceTo(M),p=t[0]+b*g,y=h+.95,k=t[1]+w*g,P=s*Math.PI/180,D=Math.cos(P),q=Math.sin(P),A=s>0?0:(x-h)/Math.max(.1,S),T=(X,J,d0)=>[p+i*(X*D-J*q)+b*d0,y+X*q+J*D+X*A,k+f*(X*D-J*q)+w*d0],E=2,R=2+S+.04,W=T(-.04,-.045,-.024),G=T(S,-.045,-.024),_=T(S,-.045,.024),L=T(-.04,-.045,.024),C=T(-.04,.045,-.024),j=T(S,.045,-.024),U=T(S,.045,.024),N=T(-.04,.045,.024);l.quadUV(L,_,U,N,[E,0],[R,0],[R,.09],[E,.09]),l.quadUV(G,W,C,j,[R,0],[E,0],[E,.09],[R,.09]),l.quadUV(N,U,j,C,[E,0],[R,0],[R,.05],[E,.05]),l.quadUV(W,G,_,L,[E,0],[R,0],[R,.05],[E,.05]),l.quadUV(_,G,j,U,[R,0],[R+.05,0],[R+.05,.09],[R,.09]),l.quadUV(W,L,N,C,[E,0],[E+.05,0],[E+.05,.09],[E,.09]);const B=n[0]+b*g,H=n[1]+w*g,Y=h0(B,H);Ie(d,B,H,i,f,-.11,.11,-.11,.11,Y-.1,Y+.025),Ie(c,B,H,i,f,-.04,.04,-.04,.04,Y+.025,Y+.91),D0(c,f0(B,Y+.9,H),f0(B+b*.075,Y+1.03,H+w*.075),.018,.014,6),D0(c,f0(B,Y+.9,H),f0(B-b*.075,Y+1.03,H-w*.075),.018,.014,6),Ie(r,B,H,i,f,-.09,-.04,-.04,.04,Y+.52,Y+.64)}function ef(e,o,t){const n=o(e.carPaint),s=o(e.carGlass),a=o(e.tyre),c=o(e.base.steel),l=o(e.base.ironBlack),r=o(e.base.ceramicWhite),d=o(e.base.lifeRing),v=t.length,m=t.width,u=t.height,i=Math.cos(t.angle),f=Math.sin(t.angle),h=-f,x=i,b=v*.31,w=h0(t.x-i*b,t.z-f*b),g=h0(t.x+i*b,t.z+f*b),z=q0=>c0(w,g,q0/(2*b)+.5),M=(q0,b0,ht)=>[t.x+i*q0+h*ht,z(q0)+b0,t.z+f*q0+x*ht],S=(q0,b0,ht,X0,C0)=>[M(q0,C0,ht),M(b0,C0,ht),M(b0,C0,X0),M(q0,C0,X0)],p=(q0,b0,ht=!0)=>{const X0=b0.length,C0=b0[0].length,Q0=Array.from({length:X0},()=>Array.from({length:C0},()=>[0,0,0])),F0=(Q,o0,g0)=>{const K=b0[Q+1][o0],p0=b0[Q][o0],S0=b0[Q+1][g0],x0=p0[0]-K[0],y0=p0[1]-K[1],k0=p0[2]-K[2],Y0=S0[0]-K[0],j0=S0[1]-K[1],at=S0[2]-K[2],nt=y0*at-k0*j0,U0=k0*Y0-x0*at,ot=x0*j0-y0*Y0;for(const[xt,bt]of[[Q+1,o0],[Q,o0],[Q,g0],[Q+1,g0]])Q0[xt][bt][0]+=nt,Q0[xt][bt][1]+=U0,Q0[xt][bt][2]+=ot};for(let Q=0;Q+1<X0;Q++)for(let o0=0;o0+1<C0;o0++)F0(Q,o0,o0+1);const $=q0.vertexCount;for(let Q=0;Q<X0;Q++)for(let o0=0;o0<C0;o0++){const g0=Q0[Q][o0],K=Math.hypot(g0[0],g0[1],g0[2])||1;q0.vertex(b0[Q][o0],[g0[0]/K,g0[1]/K,g0[2]/K],Q/Math.max(1,X0-1),o0/Math.max(1,C0-1))}for(let Q=0;Q+1<X0;Q++)for(let o0=0;o0+1<C0;o0++){const g0=$+(Q+1)*C0+o0,K=$+Q*C0+o0,p0=$+Q*C0+(o0+1),S0=$+(Q+1)*C0+(o0+1);q0.tri(g0,K,p0),q0.tri(g0,p0,S0)}if(ht)for(let Q=0;Q+1<X0;Q++)q0.quad(b0[Q+1][C0-1],b0[Q][C0-1],b0[Q][0],b0[Q+1][0]);const Z=(Q,o0)=>{let g0=0,K=0,p0=0;for(const Y0 of Q)g0+=Y0[0],K+=Y0[1],p0+=Y0[2];const S0=[g0/C0,K/C0,p0/C0],x0=o0?[i,0,f]:[-i,0,-f],y0=q0.vertex(S0,x0,0,0),k0=q0.vertexCount;for(let Y0=0;Y0<C0;Y0++){const j0=o0?X0-1:0,at=Q0[j0][Y0],nt=Math.hypot(at[0],at[1],at[2])||1;let U0=x0[0]*.65+at[0]/nt*.35,ot=x0[1]*.65+at[1]/nt*.35,xt=x0[2]*.65+at[2]/nt*.35;const bt=Math.hypot(U0,ot,xt)||1;q0.vertex(Q[Y0],[U0/bt,ot/bt,xt/bt],0,0)}for(let Y0=0;Y0<C0;Y0++){const j0=(Y0+1)%C0;o0?q0.tri(y0,k0+Y0,k0+j0):q0.tri(y0,k0+j0,k0+Y0)}};Z(b0[0],!1),Z(b0[X0-1],!0)},y=(q0,b0,ht,X0,C0,Q0,F0,$,Z,Q,o0,g0,K)=>[M(q0,b0,-ht),M(q0,X0,-C0),M(q0,Q0,-F0),M(q0,$,-Z),M(q0,Q,-o0),M(q0,g0,-K),M(q0,g0,K),M(q0,Q,o0),M(q0,$,Z),M(q0,Q0,F0),M(q0,X0,C0),M(q0,b0,ht)],k=u>1.53,P=u<=1.47,D=k?.325:.295,q=.2,A=m*.5,T=v*.5,E=k?.24:.2,R=k?.92:.83,W=k?.86:.76,G=k?.66:.57,_=k?.92:P?.86:.81;for(const q0 of[-1,1]){const b0=q0*b,ht=z(b0)+D;for(const X0 of[-1,1]){const C0=X0*(A-.018),Q0=C0-X0*q,F0=f0(t.x+i*b0+h*Q0,ht,t.z+f*b0+x*Q0),$=f0(t.x+i*b0+h*C0,ht,t.z+f*b0+x*C0);D0(a,F0,$,D,D,18);const Z=C0+X0*.016,Q=Q0-X0*.035;D0(l,f0(t.x+i*b0+h*Q,ht+.022,t.z+f*b0+x*Q),f0(t.x+i*b0+h*Z,ht+.022,t.z+f*b0+x*Z),D*1.13,D*1.09,16);const o0=f0(t.x+i*b0+h*(C0-X0*.006),ht,t.z+f*b0+x*(C0-X0*.006)),g0=f0(t.x+i*b0+h*(C0+X0*.015),ht,t.z+f*b0+x*(C0+X0*.015));D0(c,o0,g0,D*.68,D*.6,16);const K=f0(t.x+i*b0+h*(C0+X0*.022),ht,t.z+f*b0+x*(C0+X0*.022));D0(l,g0,K,D*.22,D*.16,10)}}ko(l,S(-T+.14,T-.14,-A+.16,A-.16,E-.04),S(-T+.1,T-.1,-A+.1,A-.1,E+.08)),n.seed=t.seed;const L=T*.43,C=P||k?-T+.28:-T*.64,j=c0(L,T-.22,.38),U=c0(L,T-.16,.74),N=[y(-T,E+.1,A*.64,E+.17,A*.76,.52,A*.81,_-.16,A*.78,_-.06,A*.7,_-.03,A*.48),y(-T+.13,E+.03,A*.82,E+.09,A*.93,.55,A*.97,_-.09,A*.94,_-.01,A*.86,_+.02,A*.66),y(C,E,A*.89,E+.06,A*.97,.56,A,R-.08,A*.98,R,A*.91,R+.03,A*.72),y(c0(C,L,.34),E,A*.9,E+.06,A*.98,.55,A,R-.08,A*.98,R,A*.91,R+.025,A*.74),y(c0(C,L,.72),E,A*.9,E+.06,A*.98,.55,A,R-.08,A*.97,R-.01,A*.9,R+.02,A*.72),y(L,E,A*.89,E+.06,A*.97,.54,A,W-.06,A*.96,W+.01,A*.88,W+.055,A*.62),y(j,E+.01,A*.88,E+.07,A*.96,.51,A*.98,c0(W,G,.3)-.05,A*.93,c0(W,G,.28),A*.84,c0(W,G,.24)+.048,A*.56),y(U,E+.02,A*.84,E+.08,A*.92,.47,A*.94,c0(W,G,.74)-.04,A*.88,c0(W,G,.74)+.01,A*.78,c0(W,G,.72)+.045,A*.5),y(T-.13,E+.04,A*.76,E+.1,A*.86,.44,A*.89,G-.02,A*.82,G+.025,A*.72,G+.04,A*.44),y(T,E+.09,A*.58,E+.15,A*.69,.41,A*.74,G-.07,A*.68,G-.03,A*.58,G-.015,A*.34)];p(n,N,!0);const B=T*.06,H=k?-T+.34:P?-T+.42:-T*.44,Y=c0(H,B,.52),X=k?-T+.14:P?-T+.16:-T*.64,J=L-.01,d0=A*.88,M0=A*.69,R0=A*.5,L0=u-.06,st=(q0,b0,ht,X0,C0,Q0,F0)=>[M(q0,b0,-C0),M(q0,ht,-Q0),M(q0,X0,-F0),M(q0,X0,F0),M(q0,ht,Q0),M(q0,b0,C0)],v0=c0(R,L0,.54),J0=c0(d0,M0,.46)+.025;p(s,[st(X,R-.02,R+.04,R+.08,d0*.82,d0*.78,d0*.7),st(c0(X,H,.65),R-.02,c0(R,L0,.48),c0(R,L0,.82),d0*.94,J0*.94,M0*.96),st(H+.06,R-.02,v0,L0-.008,d0,J0,M0),st(Y,R-.02,v0+.01,L0+.006,d0,J0+.01,M0+.008),st(B-.04,R-.02,v0,L0-.01,d0*.98,J0*.98,M0*.98),st(c0(B,J,.58),R-.02,c0(R,L0,.36),c0(R,L0,.56),d0*.94,d0*.86,M0*.95),st(J,R-.02,R+.03,R+.06,d0*.84,d0*.78,d0*.68)],!1);const lt=(q0,b0,ht,X0,C0)=>[M(q0,b0-.018,-X0),M(q0,b0,-X0*.94),M(q0,c0(b0,ht,.68),-c0(X0,C0,.55)),M(q0,ht,-C0),M(q0,ht,C0),M(q0,c0(b0,ht,.68),c0(X0,C0,.55)),M(q0,b0,X0*.94),M(q0,b0-.018,X0)];p(n,[lt(H-.04,L0-.018,u-.038,M0*.98,R0*.92),lt(H+.18,L0+.002,u-.006,M0+.014,R0+.02),lt(Y,L0+.012,u+.008,M0+.018,R0+.025),lt(B-.16,L0+.004,u-.008,M0+.012,R0+.015),lt(B+.04,L0-.02,u-.044,M0*.97,R0*.9)],!0);for(const q0 of[-1,1]){const b0=q0*(d0*.85),ht=q0*(M0*.96),X0=q0*(d0*.96),C0=q0*(M0*.98);D0(n,f0(...M(J,R-.01,b0)),f0(...M(B,L0,ht)),.032,.026,8);const Q0=c0(H,B,.5);D0(l,f0(...M(Q0,R-.01,X0)),f0(...M(Q0,L0,C0)),.03,.026,8),D0(n,f0(...M(X+.05,R-.01,X0)),f0(...M(H+.04,L0,C0)),.052,.042,8);const F0=L-.16,$=f0(...M(F0,R+.01,q0*(A*.91))),Z=f0(...M(F0-.03,R+.048,q0*(A+.1)));D0(l,$,Z,.016,.014,6);const Q=Math.min(q0*(A+.03),q0*(A+.14)),o0=Math.max(q0*(A+.03),q0*(A+.14)),g0=Math.min(q0*(A+.045),q0*(A+.125)),K=Math.max(q0*(A+.045),q0*(A+.125));ko(n,S(F0-.08,F0+.02,Q,o0,R+.018),S(F0-.06,F0+.01,g0,K,R+.095))}ko(l,S(T-.09,T-.002,-.44,.44,E+.08),S(T-.1,T+.004,-.4,.4,E+.18)),ko(l,S(T-.09,T+.005,-.33,.33,G-.155),S(T-.11,T-.008,-.3,.3,G-.055));for(const q0 of[-1,1]){const b0=q0*.33,ht=q0*(A*.77),X0=q0*(A*.95),C0=Math.min(b0,ht),Q0=Math.max(b0,ht),F0=G-.135,$=G-.048;ko(l,S(T-.11,T+.002,C0,Q0,F0-.014),S(T-.13,T-.012,C0,Q0,$+.014));const Z=q0>0?[M(T+.008,F0,b0),M(T-.045,F0+.01,ht)]:[M(T-.045,F0+.01,ht),M(T+.008,F0,b0)],Q=q0>0?[M(T-.012,$,b0),M(T-.07,$+.015,ht)]:[M(T-.07,$+.015,ht),M(T-.012,$,b0)];r.quad(Z[1],Z[0],Q[0],Q[1]);const o0=M(T-.045,F0+.01,ht),g0=M(T-.23,F0+.042,X0),K=M(T-.07,$+.015,ht),p0=M(T-.26,$+.048,X0);q0>0?r.quad(g0,o0,K,p0):r.quad(o0,g0,p0,K);const S0=q0*(A*.81),x0=q0*(A*.965),y0=_-.21,k0=_-.09,Y0=Math.min(b0,S0),j0=Math.max(b0,S0);ko(l,S(-T-.006,-T+.08,Y0,j0,y0-.012),S(-T+.006,-T+.095,Y0,j0,k0+.012));const at=M(-T-.01,y0,b0),nt=M(-T+.042,y0+.01,S0),U0=M(-T+.01,k0,b0),ot=M(-T+.064,k0+.01,S0);q0>0?d.quad(at,nt,ot,U0):d.quad(nt,at,U0,ot);const xt=M(-T+.23,y0+.025,x0),bt=M(-T+.24,k0+.025,x0);q0>0?d.quad(nt,xt,bt,ot):d.quad(xt,nt,ot,bt)}ko(l,S(-T-.002,-T+.09,-A*.6,A*.6,E+.08),S(-T+.008,-T+.1,-A*.64,A*.64,E+.17)),ko(r,S(T-.025,T+.01,-.23,.23,E+.16),S(T-.03,T+.008,-.23,.23,E+.255)),ko(r,S(-T-.01,-T+.025,-.23,.23,E+.2),S(-T-.008,-T+.03,-.23,.23,E+.295))}function ka(e,o,t,n,s,a,c,l,r,d,v){const m=t(e),u=t(o.base.ironBlack),i=t(o.tyre),f=-c,h=a,x=v??h0(n,s),b=l*.5,w=r*.5;for(const z of[-1,1])for(const M of[-1,1]){const S=n+a*z*(b-.16)+f*M*(w-.16),p=s+c*z*(b-.16)+h*M*(w-.16);D0(i,f0(S-a*.03,x+.1,p-c*.03),f0(S+a*.03,x+.1,p+c*.03),.1,.1,8)}const g=(z,M,S)=>[n+a*z+f*S,x+M,s+c*z+h*S];ko(m,[g(-b+.07,.18,-w+.07),g(b-.07,.18,-w+.07),g(b-.07,.18,w-.07),g(-b+.07,.18,w-.07)],[g(-b+.02,d-.16,-w+.02),g(b-.02,d-.16,-w+.02),g(b-.02,d-.16,w-.02),g(-b+.02,d-.16,w-.02)]),Ie(m,n,s,a,c,-b-.02,b+.02,-w-.02,w+.02,x+d-.16,x+d-.08),ko(m,[g(-b,d-.08,-w),g(b,d-.08,-w),g(b,d-.08,w),g(-b,d-.08,w)],[g(-b+.1,d,-w+.08),g(b-.1,d,-w+.08),g(b-.1,d,w-.08),g(-b+.1,d,w-.08)]);for(const z of[-1,1])D0(u,f0(n+a*z*(b-.02),x+d*.56,s+c*z*(b-.02)),f0(n+a*z*(b+.07),x+d*.56,s+c*z*(b+.07)),.032,.028,6);Ie(u,n,s,a,c,-b*.6,b*.6,w+.01,w+.05,x+d-.14,x+d-.1)}function of(e,o,t,n,s,a){const c=o(e.greenIgloo),l=o(e.base.ironBlack),r=o(e.base.steel),d=h0(t,n);D0(l,f0(t,d-.08,n),f0(t,d+.1,n),.74,.72,12);const v=[[.08,.73],[.62,.71],[1.08,.63],[1.38,.45],[1.56,.24],[1.64,.08]];for(let f=0;f+1<v.length;f++)D0(c,f0(t,d+v[f][0],n),f0(t,d+v[f+1][0],n),v[f][1],v[f+1][1],12);D0(r,f0(t,d+1.63,n),f0(t,d+1.78,n),.06,.04,8);const m=Math.hypot(s,a)||1,u=s/m,i=a/m;D0(l,f0(t+u*.56,d+1.16,n+i*.56),f0(t+u*.69,d+1.2,n+i*.69),.14,.13,10)}function nf(e,o,t,n,s,a){const c=o(e.base.timberBench),l=o(e.base.ironBlack),r=h0(t,n),d=Math.hypot(s,a)||1,v=s/d,u=a/d,i=-v,f=1.55;for(let h=0;h<4;h++){const x=-.15+h*.105;Ie(c,t,n,u,i,-f*.5,f*.5,x-.044,x+.044,r+.425,r+.458)}for(let h=0;h<3;h++){const x=-.22-h*.025,b=r+.54+h*.115;Ie(c,t,n,u,i,-f*.5,f*.5,x-.016,x+.016,b,b+.088)}for(const h of[-f*.5+.14,f*.5-.14])Ie(l,t,n,u,i,h-.024,h+.024,.15,.2,r-.08,r+.44),Ie(l,t,n,u,i,h-.024,h+.024,-.25,-.2,r-.08,r+.86),Ie(l,t,n,u,i,h-.02,h+.02,-.22,.19,r+.39,r+.43),Ie(l,t,n,u,i,h-.022,h+.022,-.22,.18,r+.61,r+.645),Ie(l,t,n,u,i,h-.018,h+.018,.14,.18,r+.43,r+.62)}function sf(e,o,t,n,s,a){const c=o(e.base.steel),l=o(e.base.ceramicWhite),r=o(e.base.ironBlack),d=o(e.carGlass),v=h0(t,n),m=Math.hypot(s,a)||1,u=s/m,i=a/m,f=i,h=-u,x=3.25;D0(c,f0(t,v-.15,n),f0(t,v+x,n),.042,.036,10);const b=v+.84,w=v+2.28;Ie(c,t,n,f,h,-.37,.37,.04,.072,b-.02,w+.02),Ie(l,t,n,f,h,-.34,.34,.072,.08,b,w),Ie(l,t,n,f,h,-.34,.34,.032,.04,b,w),Ie(r,t,n,f,h,-.055,.055,.02,.14,v+2.7,v+2.79);const g=v+x;D0(r,f0(t,g-.02,n),f0(t+u*.42,g+.13,n+i*.42),.034,.028,6);const z=t+u*.44,M=n+i*.44,S=g+.14,p=(y,k,P)=>[z+f*y+u*P,S+k+P*.3,M+h*y+i*P];ko(r,[p(-.14,-.025,-.34),p(.14,-.025,-.34),p(.14,-.025,.34),p(-.14,-.025,.34)],[p(-.14,.025,-.34),p(.14,.025,-.34),p(.14,.025,.34),p(-.14,.025,.34)]),ko(d,[p(-.12,.025,-.31),p(.12,.025,-.31),p(.12,.025,.31),p(-.12,.025,.31)],[p(-.12,.034,-.31),p(.12,.034,-.31),p(.12,.034,.31),p(-.12,.034,.31)]),ko(l,[p(-.1,-.034,.02),p(.1,-.034,.02),p(.1,-.034,.3),p(-.1,-.034,.3)],[p(-.1,-.024,.02),p(.1,-.024,.02),p(.1,-.024,.3),p(-.1,-.024,.3)])}function af(e,o,t,n,s,a){const c=o(e.base.steel),l=o(e.disabledBlue),r=o(e.sign("wheelchair")),d=h0(t,n),v=Math.hypot(s,a)||1,m=s/v,u=a/v,i=u,f=-m,h=2.15;D0(c,f0(t,d-.14,n),f0(t,d+h,n),.032,.03,12);const x=.25,b=d+h-.5,w=d+h;Ie(c,t,n,i,f,-x,x,.024,.042,b,w),Ie(l,t,n,i,f,-.242,x-.008,.042,.05,b+.008,w-.008);const g=(M,S,p)=>[t+i*M+m*p,S,n+f*M+u*p],z=x-.008;r.quadUV(g(-z,b+.008,.052),g(z,b+.008,.052),g(z,w-.008,.052),g(-z,w-.008,.052),[0,0],[1,0],[1,1],[0,1])}function cf(e,o){var d;const t=vt(39601),n=o(e.base.bark),s=o(e.base.palmBark),a=o(e.base.timberGreen),c=o(e.base.foliageCore),l=o(e.leaf),r=dc(t,.55,(v,m,u,i,f)=>D0(n,v,m,u,i,f),(v,m,u,i,f,h,x)=>mc(l,v,m,u,i,f,h,x));{const[v,m]=Ha,u=.16;Si(c,l,t,v,m,4.45,.85,.78,36,u,.14,.4);const i=Gn.island.tallPalm;En(s,a,l,t,i.x,i.z,i.height,18);const f=Gn.island.euphorbia;Xh(n,a,t,f.x,f.z,f.height,u);for(const h of Gn.island.plants){const[x,b]=h.at;Us(s,a,l,t,x,b,h.scale,u)}for(const[h,x,b]of[[v+1.55,m-1.25,.95],[v-1.35,m+1.85,.85],[v+2,m+.15,.8]])Fc(n,l,t,h,x,b,u)}{const v=Gn.centreRowPalms.items,m=[9.6,10.6,9.1,11,8.6,10.1];for(let S=0;S<na.length;S++){const[p,y]=na[S],k=(d=v[S])==null?void 0:d.at,P=Number.isFinite(p)?p:k?k[0]:-80,D=Number.isFinite(y)?y:k?k[1]:-30;En(s,a,l,t,P,D,m[S%m.length],16)}$s(c,l,t,[se(123,-1.35),se(126.2,-1.35),se(129.3,-1.35)],.76,1.24,!1,.56,.16,.44,0),$s(c,l,t,[se(129,-1.35),se(129,-3.1),se(129,-4.85)],.72,.94,!1,.56,.1,.34,0);const u=qs.junctionLawn,[i,f]=se(u.pollardedTree.s,u.pollardedTree.o);Jh(n,t,i,f);{const[S,p]=se(129.6,-6.4),y=h0(S,p),k=(T,E,R)=>f0(S+T,y+E,p+R);ho(n,[k(0,-.18,0),k(.05,.55,.04),k(.09,1.25,-.02),k(.02,1.85,-.06)],[.18,.145,.132,.125],12,2,.04,.7);const P=k(.02,1.85,-.06),D=[.2,1.85,3.45,5.05];for(const T of D){const E=I(t,.95,1.35),R=P.clone().add(f0(Math.cos(T)*E*.55,I(t,.45,.72),Math.sin(T)*E*.55)),W=P.clone().add(f0(Math.cos(T)*E,I(t,.95,1.32),Math.sin(T)*E));ho(n,[P,R,W],[.095,.062,.028],8,2),Hs(c,W.x,W.y+.12,W.z,.55,.36,.55,8,5);for(let G=0;G<18;G++){const _=G*2.39996+t()*.4,L=I(t,-.25,.85),C=Math.cos(L),j=f0(Math.cos(_)*C,Math.sin(L),Math.sin(_)*C),U=W.clone().addScaledVector(j,I(t,.12,.58)),N=I(t,.24,.36);Re(l,U,j,N,N*.58,I(t,-1,1),.03,I(t,.38,.78))}}Hs(c,S,y+3.2,p,.92,.42,.92,10,6);for(let T=0;T<26;T++){const E=T*2.39996+t()*.35,R=I(t,.15,1.45),W=f0(S+Math.cos(E)*R,y+I(t,2.85,3.68),p+Math.sin(E)*R),G=f0(Math.cos(E)*.75,I(t,.1,.85),Math.sin(E)*.75),_=I(t,.24,.38);Re(l,W,G,_,_*.56,I(t,-1.1,1.1),.03,I(t,.4,.8))}const[q,A]=se(129.1,-7.2);Os(a,l,t,q,A,.52)}const[h,x]=se(u.featheryTree.s,u.featheryTree.o);Dn(n,l,t,h,x,4.6,2.1,.34,.74,.18,5);const[b,w]=se(u.birdOfParadise.s,u.birdOfParadise.o);Os(a,l,t,b,w,.8);const[g,z]=qs.junctionLantern.at,M=Math.max(.14,jc(g,z)+.055-h0(g,z));zi(e,o,g,z,qs.junctionLantern.height,M);for(const S of Gn.westStripTrees.items){const[p,y]=S.at,k=jc(p,y);S.kind==="palm"?En(s,a,l,t,p,y,9.4*S.scale,16,k):Dn(n,l,t,p,y,5.8*S.scale,2.5*S.scale,.26,.64,.19,4,k)}for(const[S,p]of[[10,24],[32,46],[54,68],[82,95]])za(c,n,l,t,[Wn(S,3.65),Wn(p,3.65)],.55,.65,!1,0,.16,.38,jc)}{const v=o(e.plaster),m=o(e.base.timberDark),u=o(e.base.ironBlack),i=-42.75,f=-41.25,h=7.75,[x,b]=We(0,0),[w,g]=We(0,-1),z=Math.hypot(w-x,g-b)||1,M=(w-x)/z,S=(g-b)/z,p=(E,R)=>{const W=Math.abs(R-E),G=[],_=Math.max(2,Math.round(W/4));for(let N=0;N<=_;N++)G.push(We(c0(E,R,N/_),h));$s(c,l,t,G,1.04,3.65,!1,0,.1,.42,0);const L=E+.4,C=R-.4;if(C<=L)return;const U=Math.max(2,Math.round((C-L)/1.18)+1);for(let N=0;N<U;N++){const B=U>1?N/(U-1):.5,H=c0(L,C,B),Y=N===0||N===U-1,X=Y?.04:I(t,0,.16),[J,d0]=We(H,h+X),M0=5.1+.55*Math.sin(H*.14+.5)+.32*Math.cos(H*.33)+I(t,-.28,.34),R0=Math.max(4.35,Math.min(6.1,M0)),L0=Y?.6:I(t,.6,.7);tf(c,l,t,J,d0,R0,L0,M,S)}};p(-98,i-.38),p(f+.38,-11.2);{const E=We(i,h),R=We(f,h),W=R[0]-E[0],G=R[1]-E[1],_=Math.hypot(W,G)||1,L=W/_,C=G/_,j=We((i+f)*.5,h),U=h0(j[0],j[1]);for(const B of[i-.18,f+.18]){const[H,Y]=We(B,h-.1),X=h0(H,Y);Ie(v,H,Y,L,C,-.18,.18,-.2,.2,X-.16,X+2.28),Ie(v,H,Y,L,C,-.22,.22,-.24,.24,X+2.28,X+2.36)}const N=9;for(let B=0;B<N;B++){const H=c0(-_*.48,_*.48,B/N),Y=c0(-_*.48,_*.48,(B+.86)/N);Ie(m,j[0],j[1],L,C,H,Y,-.028,.028,U+.05,U+2.02)}Ie(m,j[0],j[1],L,C,-_*.49,_*.49,-.045,.045,U+.35,U+.47),Ie(m,j[0],j[1],L,C,-_*.49,_*.49,-.045,.045,U+1.56,U+1.68),Ie(u,j[0],j[1],L,C,_*.34,_*.46,-.06,.06,U+1.02,U+1.12)}const y=[[-36,7.1,11.6,5.1],[-42.7,-4.6,11,4.7],[-51.9,-20.1,10.6,4.5],[-2.2,48.2,12.4,5.4],[1.8,49,11.4,4.9]];for(const[E,R,W,G]of y)Kh(n,l,t,E,R,W,G,.34);for(const E of Gn.eastRoadTrees.items.slice(0,4)){const[R,W]=E.at;Dn(n,l,t,R,W,9.2*E.scale,3.1*E.scale,.22,.52,.24,5)}const[k,P]=[-100.4,-70.6];En(s,a,l,t,k,P,11.2,18,h0(k,P)+.195);const[D,q]=We(2.6,-5.6),[A,T]=We(8.2,-4.4);En(s,a,l,t,D,q,11.8,18),En(s,a,l,t,A,T,10.6,16)}{const v=So.parterre.corners,[m,u,i,f]=v,h=(m[0]+u[0]+i[0]+f[0])/4,x=(m[1]+u[1]+i[1]+f[1])/4,b=u[0]-m[0],w=u[1]-m[1],g=Math.hypot(b,w)||1,z=b/g,M=w/g,S=f[0]-m[0],p=f[1]-m[1],y=Math.hypot(S,p)||1,k=S/y,P=p/y,D=g*.5,q=y*.5,A=($,Z)=>[h+z*$+k*Z,x+M*$+P*Z],T=So.parterre.hedge.inset,E=D-T,R=q-T;za(c,n,l,t,[A(-E,-R),A(E,-R),A(E,R),A(-E,R)],.55,.65,!0,.04,.14,.36);const[W,G]=So.parterre.fountain.centre;Si(c,l,t,W,G,So.parterre.innerRingRadius,.36,.48,28,.04,.14,.36);for(const $ of[-1,1])for(const Z of[-1,1]){const Q=[A($*(E-1.15),Z*(R-1.25)),A($*.9,Z*(R-1.25)),A($*.9,Z*3.8),A($*(E-1.15),Z*1.6)];za(c,n,l,t,Q,.32,.44,!0,.04,.14,.38);const[o0,g0]=A($*(E-2),Z*(R-2.3));r.shrub(f0(o0,h0(o0,g0)-.1,g0),$*2+Z,.52,.55,1.68)}const[_,L]=So.parterre.nwCorner.topiaryAt,C=h0(_,L);D0(n,f0(_,C-.14,L),f0(_,C+.55,L),.13,.1,8),D0(c,f0(_,C+.42,L),f0(_,C+1.38,L),.56,.54,12);for(let $=0;$<18;$++){const Z=$/18*Math.PI*2,Q=C+.48+$%3*.32;tc(n,l,t,f0(_,Q,L),f0(Math.cos(Z),.25,Math.sin(Z)).normalize(),.52,.22,.12,4,.12,.34)}const[j,U]=So.parterre.nwCorner.yuccaAt;Fc(n,l,t,j,U,.72);const N=.18;$s(c,l,t,[[-50.95,34.25],[-49.35,32.5],[-46.9,31.12],[-45.6,31.72],[-46.55,33.15],[-48.65,34.38],[-50.5,35.12]],.44,.58,!0,N,.12,.38,2),$s(c,l,t,[[-58.65,32.25],[-57.38,31.75],[-55.62,33.05],[-54.18,34.95],[-54.72,36.08],[-56.65,35.12],[-58.32,33.7]],.44,.58,!0,N,.12,.38,2);for(const $ of Gn.southEnd.plants){const[Z,Q]=$.at;$.kind==="norfolk_pine"?Qh(n,c,l,t,Z,Q,13.5):$.kind==="fan_palm"?Us(s,a,l,t,Z,Q,$.scale,N):$.kind==="bird_of_paradise"?Os(a,l,t,Z,Q,$.scale*1.12,N):En(s,a,l,t,Z,Q,9.2*$.scale,16,h0(Z,Q)+N)}Os(a,l,t,-47.4,32.2,1.18,N),Os(a,l,t,-48.6,33.3,1.05,N),Us(s,a,l,t,-49.7,33.6,.88,N),Us(s,a,l,t,-55.4,34.6,.86,N),Fc(n,l,t,-47,32.5,.78,N);const Y=So.courtyard;Dn(n,l,t,Y.shadeTree.at[0],Y.shadeTree.at[1],7.4,3.4,.26,.66,.24,5),En(s,a,l,t,Y.officePalm.at[0],Y.officePalm.at[1],10.6,16);for(const $ of Y.southPalms)Us(s,a,l,t,$.at[0],$.at[1],$.scale);const[X,J]=Ue.binYard.front,d0=J[0]-X[0],M0=J[1]-X[1],R0=Math.hypot(d0,M0)||1,L0=d0/R0,st=M0/R0,v0=-.8547,J0=.5191,lt=($,Z)=>[X[0]+L0*$+v0*Z,X[1]+st*$+J0*Z],q0=h0((X[0]+J[0])*.5,(X[1]+J[1])*.5),b0=q0+2.72;for(const[$,Z]of[[3.75,.34],[10.4,-.32]]){const[Q,o0]=lt($,Z),[g0,K]=lt($+.15,Z*.6),[p0,S0]=lt($+.3,.02),x0=f0(Q,h0(Q,o0)-.16,o0),y0=f0(g0,q0+1.35,K),k0=f0(p0,b0+.12,S0);ho(n,[x0,y0,k0],[.09,.068,.05],10,2)}{const[Z,Q]=lt(.25,.04);let o0=f0(Z,b0+.12,Q);for(let g0=1;g0<=12;g0++){const K=c0(.25,13.85,g0/12),[p0,S0]=lt(K,.05+.08*Math.sin(K*1.1)),x0=f0(p0,b0+.12+.07*Math.cos(K*1.4),S0);D0(n,o0,x0,.042,.034,6),o0=x0}}const ht=36;for(let $=0;$<ht;$++){const Z=$/(ht-1),Q=c0(.28,13.82,Z),[o0,g0]=lt(Q,.1+.07*Math.sin(Q*1.35)),K=Math.exp(-Math.pow((Q-4.8)/2.6,2))*.14,p0=.8+.15*Math.sin(Q*.85+.3)+.1*Math.cos(Q*1.95-.6)+K+I(t,-.05,.05),S0=Math.max(.62,Math.min(1.12,p0)),x0=I(t,.44,.62);Hs(c,o0+v0*.06,b0+S0*.36,g0+J0*.06,.34,S0*.42,.34,8,5);for(let k0=0;k0<32;k0++){const Y0=k0*2.39996+t()*.45,j0=I(t,-.12,.96),at=Math.cos(j0),nt=f0(Math.cos(Y0)*at,Math.sin(j0),Math.sin(Y0)*at),U0=I(t,-.34,.34),ot=I(t,-.32,x0*.82),xt=I(t,.02,S0*.92),bt=f0(o0+L0*U0+v0*ot,b0+xt,g0+st*U0+J0*ot),Bt=k0%6===0,Dt=Bt?I(t,.12,.17):I(t,.14,.2);Re(l,bt,nt,Dt,Dt*I(t,.62,.78),I(t,-1.3,1.3),Dt*.13,Bt?I(t,1.06,1.44):I(t,.22,.62))}const y0=.44+.08*Math.sin(Q*1.4+.9)+I(t,-.05,.06);for(let k0=0;k0<16;k0++){const Y0=(k0+I(t,.05,.95))/16,j0=-Y0*y0,at=c0(.4,.16,Y0)+I(t,-.05,.07),nt=I(t,-.26,.26),U0=f0(o0+L0*nt+v0*at,b0+.14+j0,g0+st*nt+J0*at),ot=f0(v0*I(t,.32,.78)+L0*I(t,-.45,.45),I(t,-.96,-.22),J0*I(t,.32,.78)+st*I(t,-.45,.45)),xt=k0%6===1,bt=xt?I(t,.11,.16):I(t,.13,.19);Re(l,U0,ot,bt,bt*I(t,.6,.76),I(t,-1.1,1.1),bt*.13,xt?I(t,1.06,1.44):I(t,.22,.6))}for(let k0=0;k0<7;k0++){const Y0=(k0+.5)/7,j0=f0(o0-v0*I(t,.18,.36)+L0*I(t,-.22,.22),b0+.14-Y0*.36,g0-J0*I(t,.18,.36)+st*I(t,-.22,.22)),at=f0(-v0*.55+L0*I(t,-.35,.35),I(t,-.75,.15),-J0*.55+st*I(t,-.35,.35)),nt=k0===0,U0=I(t,.13,.19);Re(l,j0,at,U0,U0*.68,I(t,-1,1),U0*.12,nt?I(t,1.08,1.42):I(t,.24,.56))}}const X0=Ue.binStoreDetails.front.shrub;za(c,n,l,t,[lt(X0.from,.48),lt(X0.to,.48)],X0.depth,X0.height,!1,0,.12,.34);const C0=Ue.binStoreDetails.front.planter,[Q0,F0]=lt(C0.t,.375);r.shrub(f0(Q0,q0+.42,F0),9.1,C0.plantHeight,.42,1.24)}{const[v,m]=yo.barriers;Pi(e,o,v.pivot,v.restPost,0),v.bollard&&ki(e,o,v.bollard[0],v.bollard[1],.87),Pi(e,o,m.pivot,m.restPost,68);const[u,i]=_o.lantern.at;zi(e,o,u,i,3.55,.05);{const C0=qn.frame.origin,Q0=qn.frame.toward,F0=Vt(C0,[Q0[0]-C0[0],Q0[1]-C0[1]]),$=(Z,Q)=>s0(F0,Z,1.25);$s(c,l,t,[$(.85),$(3.55),$(6.2)],.54,.72,!1,.58,.14,.38,0)}{const C0=_o.juanGrisMouth.planter,[Q0,F0]=C0.at,$=h0(Q0,F0);r.climber(f0(Q0,$+C0.height-.12,F0),f0(Q0-.15,$+1.05,F0-.1),f0(Q0-.42,$+1.78,F0-.2),1.26);for(let Z=0;Z<26;Z++){const Q=Z/26,o0=f0(Q0-Q*.48+I(t,-.18,.18),$+C0.height+.16+Q*1.18,F0-Q*.22+I(t,-.12,.18)),g0=f0(I(t,-.6,.6),I(t,-.35,.75),I(t,.2,.9)),K=Z%4===0,p0=K?I(t,.11,.16):I(t,.12,.18);Re(l,o0,g0,p0,p0*.68,I(t,-1.1,1.1),.02,K?I(t,1.06,1.44):I(t,.24,.58))}}{Dn(n,l,t,-118.4,-59.1,4.6,2.1,.2,.52,.16,5);const C0=[[-121.3,-61.35],[-119.9,-62.28],[-118.4,-63.2],[-117.1,-64.15],[-116,-65.05]],[Q0,F0]=_o.juanGrisMouth.plaque.face;for(let Z=0;Z+1<C0.length;Z++){const Q=C0[Z],o0=C0[Z+1],g0=4;for(let K=0;K<g0;K++){const p0=(K+.5)/g0,S0=c0(Q[0],o0[0],p0)-Q0*.14,x0=c0(Q[1],o0[1],p0)-F0*.14,y0=h0(S0,x0)+1.96;Hs(c,S0,y0+.18,x0,.28,.22,.28,7,4);for(let k0=0;k0<19;k0++){const Y0=k0%4===0,j0=f0(S0+I(t,-.35,.35)+Q0*I(t,-.22,.28),y0+I(t,-.22,.52),x0+I(t,-.35,.35)+F0*I(t,-.22,.28)),at=f0(Q0*I(t,-.2,.85)+I(t,-.4,.4),I(t,-.45,.85),F0*I(t,-.2,.85)+I(t,-.4,.4)),nt=Y0?I(t,.12,.17):I(t,.13,.2);Re(l,j0,at,nt,nt*.7,I(t,-1.2,1.2),nt*.12,Y0?I(t,1.06,1.44):I(t,.22,.6))}}}const $=[[-122.4,-63.4,8.4],[-120.8,-64.4,7.6],[-119.2,-65.6,9.5],[-117.4,-67,8.9]];for(const[Z,Q,o0]of $)En(s,a,l,t,Z,Q,o0,16);Dn(n,l,t,-118.2,-66,4.9,2.2,.22,.56,.18,5),Dn(n,l,t,-121.6,-63,4.3,1.9,.24,.58,.16,4)}const f=.195,h=.22;for(const C0 of _o.planting){const[Q0,F0]=C0.at;C0.kind==="bird_of_paradise"?Os(a,l,t,Q0,F0,C0.scale,f):C0.kind==="cycad"?Us(s,a,l,t,Q0,F0,C0.scale*.65,f):C0.kind==="feathery_tree"?Dn(n,l,t,Q0,F0,5.4*C0.scale,2.3*C0.scale,.32,.68,.17,4,h0(Q0,F0)+f):C0.kind==="bougainvillea"&&r.shrub(f0(Q0,h0(Q0,F0)+h-.04,F0),Q0,1.2*C0.scale,.85*C0.scale,1.28)}{const C0=Ji.surfaces.find(Z=>Z.id==="picasso-entry-planter"),Q0=(C0==null?void 0:C0.outline)??[],F0=[[-111.24,-62.62,.34],[-111.52,-63.08,.42],[-111.88,-63.52,.4],[-112.22,-64.45,.46],[-112.55,-65.2,.48],[-112.9,-66.15,.46]],$=o(e.base.bark);for(const[Z,Q,o0]of F0){const g0=h0(Z,Q)+h;Hs($,Z,g0+.02,Q,o0*.92,.075,o0*.92,8,4),Hs(c,Z,g0+o0*.32,Q,o0*.72,o0*.42,o0*.72,8,5);for(let K=0;K<22;K++){const p0=K*2.39996+t()*.5,S0=o0*I(t,.1,.95),x0=g0+I(t,.05,o0*.88),y0=f0(Z+Math.cos(p0)*S0,x0,Q+Math.sin(p0)*S0),k0=f0(Math.cos(p0)*I(t,.35,.95),I(t,.25,.95),Math.sin(p0)*I(t,.35,.95)),Y0=K%5===0,j0=Y0?I(t,.09,.14):I(t,.11,.18);Re(l,y0,k0,j0,j0*.72,I(t,-1.1,1.1),.02,Y0?I(t,1.08,1.44):I(t,.16,.56))}}for(const[Z,Q]of Q0){const o0=c0(Z,-112,.28),g0=c0(Q,-64.3,.28);if(Math.hypot(o0- -111.8,g0- -64.1)<.42)continue;const K=h0(o0,g0)+h;for(let p0=0;p0<8;p0++){const S0=p0*2.39996+t()*.4,x0=f0(o0+Math.cos(S0)*.14,K+I(t,.04,.18),g0+Math.sin(S0)*.14),y0=f0(Math.cos(S0)*.7,I(t,.3,.9),Math.sin(S0)*.7),k0=I(t,.1,.16);Re(l,x0,y0,k0,k0*.7,I(t,-1,1),.018,p0===0?I(t,1.1,1.42):I(t,.18,.54))}}}for(const C0 of f2)ef(e,o,C0);const[x,b]=yo.southRow.points,w=Vt(x,[b[0]-x[0],b[1]-x[1]]),[g,z]=s0(w,6.35,2.05);af(e,o,g,z,-w.cx,-w.cz);const[M,S]=s0(w,-1.55,1.85);ki(e,o,M,S,.87);const[p,y]=So.parterre.nwCorner.benchAt;nf(e,o,p,y,-.85,.52);const[k,P]=So.parterre.nwCorner.signAt;sf(e,o,k,P,-.52,-.85);const[D,q]=Ue.binYard.front,A=q[0]-D[0],T=q[1]-D[1],E=Math.hypot(A,T)||1,R=A/E,W=T/E,G=Ue.frame.east,_=h0((D[0]+q[0])*.5,(D[1]+q[1])*.5)+.02,L=Ue.binStoreDetails.containers,[C,j,U]=L.size;for(let C0=0;C0<L.count;C0++){const Q0=c0(L.from,L.to,C0/Math.max(1,L.count-1)),F0=D[0]+R*Q0+G[0]*L.inward,$=D[1]+W*Q0+G[1]*L.inward;ka(e.yellowBin,e,o,F0,$,R,W,C,j,U,_)}{const C0=o(e.base.ironBlack),Q0=o(e.base.ceramicWhite),F0=Ue.binStoreDetails.inside.lantern,$=-11.5+F0.fromNorthWall,[Z,Q]=We($,-.14),[o0,g0]=We($,-.14-F0.out),K=Math.min(_+F0.y,_+2.35);Ie(C0,Z,Q,R,W,-.05,.05,-.02,.02,K-.34,K+.08),D0(C0,f0(Z,K,Q),f0(o0,K,g0),.018,.016,6),D0(C0,f0(Z,K-.3,Q),f0(c0(Z,o0,.72),K,c0(Q,g0,.72)),.013,.012,5),D0(C0,f0(o0,K,g0),f0(o0,K+.08,g0),.04,.1,6),D0(Q0,f0(o0,K+.08,g0),f0(o0,K+.32,g0),.1,.15,6),D0(C0,f0(o0,K+.32,g0),f0(o0,K+.48,g0),.19,.02,6)}const N=[-34.24,9.81],B=[-5.33,43.75],H=Math.hypot(B[0]-N[0],B[1]-N[1])||1,Y=(B[0]-N[0])/H,X=(B[1]-N[1])/H,J=-X,d0=Y,M0=(C0,Q0)=>[N[0]+Y*C0+J*Q0,N[1]+X*C0+d0*Q0];for(const C0 of[17.4,19.3]){const[Q0,F0]=M0(C0,1.05);of(e,o,Q0,F0,J,d0)}const[R0,L0]=M0(21.4,1);ka(e.disabledBlue,e,o,R0,L0,Y,X,1.32,1.04,1.44);const[st,v0]=M0(23.1,1);ka(e.yellowBin,e,o,st,v0,Y,X,1.32,1.04,1.44);const[J0,lt,q0]=V1.containers.size,b0=Math.atan2(49.6-48.9,-6.6- -8),ht=Math.cos(b0),X0=Math.sin(b0);for(const[C0,Q0]of V1.containers.centres)ka(e.greyBin,e,o,C0,Q0,ht,X0,J0,lt,q0);{const[C0,Q0]=sr,F0=h0(C0,Q0),$=o(e.blueBollard),Z=o(e.base.ironBlack);ec(Z,C0,F0,Q0,[[.152,-.14],[.15,.012],[.144,.03],[.132,.04]],20,1,.2);const Q=.78,o0=.136;ec($,C0,F0,Q0,[[o0,.015],[o0,Q*.36],[o0,Q*.52],[o0,Q*.64],[o0,Q*.8],[o0,Q-.048],[o0*.94,Q-.024],[o0*.72,Q-.008],[o0*.36,Q],[0,Q+.004]],20,1,Q);const g0=Fn.eastTerrace.ring,K=g0[3],p0=g0[4],S0=p0[0]-K[0],x0=p0[1]-K[1],y0=Math.hypot(S0,x0)||1,k0=S0/y0,Y0=x0/y0,j0=-Y0,at=k0,nt=(h0(K[0],K[1])+h0(p0[0],p0[1]))*.5,U0=nt+3.6,ot=[.81,.84,.87,.9,.93,.955,.98];for(let i0=0;i0<ot.length;i0++){const E0=ot[i0],N0=K[0]+S0*E0+j0*1.45,B0=K[1]+x0*E0+at*1.45,Z0=f0(N0,U0+I(t,.05,.28),B0),Gt=I(t,.85,1.55),me=I(t,.25,.82),ae=I(t,-.4,.4),ie=f0(N0+j0*Gt*.52+k0*ae*.5,Z0.y-me*.32,B0+at*Gt*.52+Y0*ae*.5),Wt=f0(N0+j0*Gt+k0*ae,Math.max(nt+2.65,Z0.y-me),B0+at*Gt+Y0*ae);ho(n,[Z0,ie,Wt],[.016,.01,.005],6,2);for(let Zt=0;Zt<18;Zt++){const de=.16+.84*(Zt/17),ve=de<.5?Z0.clone().lerp(ie,de*2):ie.clone().lerp(Wt,(de-.5)*2),xe=Zt%2===0?1:-1,Te=f0(j0*I(t,.45,.9)+k0*xe*I(t,.25,.72),I(t,-.75,.15),at*I(t,.45,.9)+Y0*xe*I(t,.25,.72)),ze=I(t,.12,.19);Re(l,ve,Te,ze,ze*I(t,.24,.34),I(t,-.9,.9),.014,I(t,.34,.68))}}{const i0=K[0]+S0*.68-j0*2.8,E0=K[1]+x0*.68-at*2.8;Dn(n,l,t,i0,E0,7.6,2.5,.1,.34,.24,5)}const xt=Jc.points,bt=xt[1],Bt=xt[2],Dt=Bt[0]-bt[0],tt=Bt[1]-bt[1],dt=Math.hypot(Dt,tt)||1,pt=Dt/dt,ft=tt/dt,it=ft,At=-pt,Ct=1.95;for(let i0=0;i0<12;i0++){const E0=c0(.42,.94,i0/11),N0=bt[0]+Dt*E0-it*.48,B0=bt[1]+tt*E0-At*.48,Gt=h0(N0,B0)+Ct,me=I(t,.32,.86),ae=f0(N0+it*.26,Gt+me*.55,B0+At*.26);D0(n,f0(N0,Gt-.5,B0),ae,.022,.01,5);for(let ie=0;ie<14;ie++){const Wt=ie*2.39996+t()*.5,Zt=f0(N0+pt*I(t,-.35,.35)+it*I(t,-.05,.42),Gt+I(t,-.04,me),B0+ft*I(t,-.35,.35)+At*I(t,-.05,.42)),de=f0(it*I(t,.2,.85)+pt*Math.cos(Wt)*.55,I(t,.15,.95),At*I(t,.2,.85)+ft*Math.cos(Wt)*.55),ve=ie===0&&i0%2===0,xe=I(t,.11,.18);Re(l,Zt,de,xe,xe*I(t,.42,.64),I(t,-1,1),.018,ve?I(t,1.08,1.42):I(t,.18,.58))}}}}}function rf(e,o){const t=new co;t.name="X3";const n=Oh(e),s=new Map;function a(c){let l=s.get(c);return l||(l=new It,s.set(c,l)),l}Hh(n,a,o),Bh(n,a),cf(n,a);for(const[c,l]of s){if(l.vertexCount===0)continue;const r=new Ht(l.build(),c);r.receiveShadow=!0,r.castShadow=c!==o&&c!==n.asphalt&&c!==n.asphaltStripe&&c!==n.disabledBlue&&c!==n.laneConcrete&&c!==n.gravel&&c!==n.sea&&c!==n.castIronGrate&&c.name!=="x3-plaster-clean",r.name="X3-"+(c.name||"mesh"),t.add(r)}return t}function lf(e,o){const t=vt(2446),n=o(e.bark),s=o(Pt({key:"e1-garden",params:{side:No},translucency:!0,surface:`PS pilotSurface(vec3 wp,vec2 uv,vec3 n){
      PS s=newPS();
      s.albedo=mix(vec3(.018,.068,.012),vec3(.16,.31,.035),vPSeed);
      if(vPSeed>1.)s.albedo=vec3(.73,.038,.185);
      s.trans=.32;s.rough=.64;return s;
    }`})),a=dc(t,.65,(u,i,f,h,x)=>D0(n,u,i,f,h,x),(u,i,f,h,x,b,w)=>{const g=new n0(-Math.sin(i),0,Math.cos(i)).multiplyScalar(h*.5),z=u.clone().add(new n0(Math.cos(i)*f,x-b,Math.sin(i)*f)),M=u.clone().lerp(z,.48);M.y+=b*.26,s.seed=w,s.quad(pe(u),pe(M.clone().add(g)),pe(z),pe(M.sub(g)))}),{pollardedTree:c,floweringShrub:l,lantern:r}=qs.furtherNorthLawn,d=jt(c.s,c.o,oe+1.78);D0(n,jt(c.s,c.o,oe),d,.21,.16,9);for(let u=0;u<7;u++){const i=jt(c.s+.48*Math.cos(u*2.4),c.o+.46*Math.sin(u*2.4),oe+2.25+t()*.44);D0(n,d,i,.11,.064,8),a.shrub(i,u,.42,.21)}a.shrub(jt(l.s,l.o,oe),l.s,l.height,l.radius,1.2);for(const u of[-1,1])a.climber(jt(104.2+u*.83,-4.35,oe),jt(104.2+u*.76,-4.38,1.43),jt(104.2+u*1.63,-4.39,1.83),1.25);const v=o(e.ironGreen);D0(v,jt(r.s,r.o,oe),jt(r.s,r.o,r.height+oe),.048,.033,10),D0(v,jt(r.s,r.o,r.height+oe),jt(r.s,r.o,r.height+oe+.08),.09,.2,8),D0(o(e.ceramicWhite),jt(r.s,r.o,r.height+oe+.08),jt(r.s,r.o,r.height+oe+.35),.15,.21,8),D0(v,jt(r.s,r.o,r.height+oe+.35),jt(r.s,r.o,r.height+oe+.55),.26,.017,8);const m=o(e.timberGreen);for(const u of qs.candelabraCacti.items){const i=jt(u.s,u.o,.88);D0(n,jt(u.s,u.o,-.36),i,u.trunkRadius,u.trunkRadius*.68,9);for(let f=0;f<22;f++){const h=f*2.4,x=(.12+.32*t())*u.spread,b=u.s+Math.cos(h)*x,w=u.o+Math.sin(h)*x*.68,g=jt(b,w,1.5+t()*.61),z=jt(b,w,u.height-.9*t());D0(m,i,g,.105,.086,6),D0(m,g,z,.091,.045,6);const M=jt(b+.19*Math.cos(h),w+.19*Math.sin(h),g.y+.35);D0(m,g,M,.071,.056,6),D0(m,M,jt(b+.19*Math.cos(h),w+.19*Math.sin(h),z.y-.26),.055,.027,6)}}return a}function hf(e,o){const t=new co;t.name="E1";const n=new Map;function s(f){return n.has(f)||n.set(f,new It),n.get(f)}function a(f,h,x){const[b,w]=se(f,h);return[b,x,w]}function c(f,h,x,b,w,g,z,M=z){po(s(f),[a(h,b,z),a(h,w,z),a(x,w,M),a(x,b,M)],0,g)}const l=s(o),r=[[a1,0],[a1+.5,-.012],[90.8,-.012],[93.1,oe-.014],[p1,oe-.014]];for(let f=1;f<r.length;f++){const[h,x]=r[f-1],[b,w]=r[f];l.quad(a(h,-6,0),a(h,-5,x),a(b,-5,w),a(b,-6,0)),l.quad(a(h,-5,x),a(h,2,x),a(b,2,w),a(b,-5,w)),l.quad(a(h,2,x),a(h,3,0),a(b,3,0),a(b,2,w))}c(e.stucco,97.58,108.64,.856,2.1,-.4,.002);const d=F2();c(d,a1,q1,-.95,.95,-.4,0),c(d,q1,$1,G1,.95,-.4,0,oe);for(const[f,h]of[q1,Ms[1],Ms[0]].entries()){const x=[Ms[1],Ms[0],$1][f],b=Js((h+x)/2,-.4);c(e.stucco,h,x,-.95,G1,-.4,b-.032);const w=f===2?x:x-.085;c(d,h,w,-.95,G1,b-.032,b),w<x&&c(e.junctionStone,w,x,-.95,G1,b-.032,b)}c(d,$1,96.6,-.95,.95,-.4,oe),c(d,94.6,96.6,-2,-.95,-.4,oe),c(d,96.6,p1,-.95,.95,-.4,oe),c(e.lawn,96.6,110.75,-4.8,-.95,-.4,oe);const v=yc.gardenWall;c(e.stucco,...Ys(v.s),-4.76,-4.54,-.4,oe+v.heightStart,oe+v.heightEnd),c(e.stucco,...Ys(v.s),-4.23,-4.07,-.4,oe+.15,oe+.38),c(e.stucco,a1,78.2,1.25,1.45,-.4,1.85),c(e.stucco,78.2,93,1.25,1.45,-.4,2.1,2.1+Js(93,.6));for(const f of[83.5,90]){c(e.timberDark,f-.47,f+.47,1.2,1.26,0,1.89);for(let h=0;h<8;h++)c(e.timber,f-.45+h*.114,f-.344+h*.114,1.18,1.21,.02,1.86)}for(let f=0;f<24;f++){const h=v.door.s-.575+f*.048,x=b=>Math.sqrt(Math.max(0,b*b-(h+.024-v.door.s)**2));c(e.painted,h,h+.048,-4.55,-4.46,oe,oe+1.58+x(.58)),Math.abs(h+.024-v.door.s)<.46&&c(e.timberDark,h,h+.047,-4.47,-4.44,oe,oe+1.49+x(.46))}const m=lf(e,s);for(const f of br.planters){const[h,x]=f.s;if(h<71||x>p1)continue;const[b,w]=[...f.o].sort((M,S)=>M-S),g=M=>Math.max(Js(M,b),Js(M,w),Js(M,.5))+f.height,z=[h,q1,...Ms.slice().reverse(),x].filter(M=>M>=h&&M<=x);for(let M=1;M<z.length;M++){const S=z[M-1],p=z[M];c(e.painted,S,p,b,w,-.4,g(S),g(p));const y=Math.min(.055,(w-b)*.2);c(e.soil,S+.025,p-.025,b+y,w-y,-.38,g(S)+.006,g(p)+.006);const k=f.height>.3||f.id==="cervantes-alberto-corner-bed";k&&f.coping!=="brick"&&c(e.foliageCore,S+.008,p-.008,b+.074,w-.074,Math.min(g(S),g(p)),g(S)+.89,g(p)+.89);const P=Math.ceil((p-S)/.5);for(let D=0;D<P;D++){const q=(D+.5)/P,A=S+(p-S)*q,T=jt(A,(b+w)/2,g(S)*(1-q)+g(p)*q);m.shrub(T,A,f.coping==="brick"?.36:k?1.16:.44,Math.min(.315,(w-b)*.4),k?0:1.25)}}f.coping==="brick"&&c(e.terracotta,h,x,b-.015,b+.135,g(h),g(h)+.038)}const u=yc.seatPillar;c(e.stucco,...Ys(u.s),-1.8,-.95,-.4,oe+u.seatHeight),c(e.stucco,...Ys(u.s),-1.8,-1.37,oe+u.seatHeight,oe+u.pillarHeight),c(e.stucco,118.56,119.29,-1.8,-1.37,oe+u.pillarHeight,oe+u.crestHeight),c(e.painted,119.4,119.426,-1.753,-1.412,oe+.54,oe+1.28),c(e.coping,119.426,119.431,-1.723,-1.442,oe+.57,oe+1.25),c(e.ceramicBlue,118.82,119.03,-1.37,-1.346,oe+1.15,oe+1.36);const i=yc.brickSteps;for(let f=0;f<i.risers;f++){const h=-.95-f*.28,x=oe+i.totalRise*(f+1)/i.risers;c(e.painted,...Ys(i.s),h-.28,h,-.4,x-.036);for(let b=0;b<6;b++){const w=i.s[0]+b*.126;c(e.terracotta,w,w+.124,h-.28,h+.015,x-.036,x)}}c(e.terracotta,...Ys(i.s),-2.18,-1.79,-.4,oe+i.totalRise);for(const[f,h]of n){const x=new Ht(h.build(),f);x.receiveShadow=!0,x.castShadow=f!==o,x.name="E1-"+f.name,t.add(x)}return t.add(rf(e,o)),t}function Ys(e){return[e[0],e[1]]}function ff({x0:e,x1:o,z0:t,z1:n}){const[s,a]=se(71.7,-6),[c,l]=se(123,-6),[r,d]=se(123,3),[v,m]=se(71.7,3),u=Math.min(n,lo.z1),i=new Jn([[e,-n],[e,-t],[-118,-t],[c,-l],[s,-a],[v,-m],[r,-d],[-84,-34],[-84,-u],[o,-u],[o,-n]].map(([f,h])=>new Ge(f,h)));return new Dl(i).rotateX(-Math.PI/2)}function df(e){const o=new co;o.name="D2";const t=Pt({key:"dali-asphalt",surface:`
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
}`}),n=new Map;function s(w){return n.has(w)||n.set(w,new It),n.get(w)}function a(w,g,z=Zn(w)){const[M,S]=Is(w,g);return[M,z,S]}const c=[[-70,2],[-2,2],[...Xn(...se(2,-1.03))],[...Xn(...se(2,1.03))],[2,6.49],[44,6.49],[...Xn(...Pn(0,-1))],[...Xn(...Pn(0,1))],[...Xn(...Pn(0,3.6))],[51,2],[105,2]];for(let w=1;w<c.length;w++){const[g,z]=c[w-1],[M,S]=c[w];s(t).quadUV(a(g,-2.4),a(M,-2.4),a(M,S),a(g,z),[g,-2.4],[M,-2.4],[M,S],[g,z]),s(e.stucco).quad(a(g,z),a(M,S),a(M,S,0),a(g,z,0))}function l(w,g,z,M,S,p,y){const[k,P]=Is((g+z)/2,(M+S)/2);s(w).obox(k,P,$a.ax,$a.az,z-g,S-M,p,y)}for(let w=-70;w<105;w++){const g=Zn(w);l(e.painted,w,w+1,-2.46,-2.19,0,g+.12),l(e.stucco,w,w+1,-2.65,-2.4,g+.1,g+.42),l(e.foliageCore,w,w+1,-3.8,-2.36+.035*Math.sin(w*2),g+.4,g+1.96+.05*Math.sin(w))}const r=vt(2269),d=new Pr(new Jo(1,1),e.foliageCore,352),v=new ql;for(let w=0;w<16;w++){const g=-64+w*11+r()*3,z=6+r()*5;l(e.bark,g-.17,g+.17,-5.78,-5.44,0,z);for(let M=0;M<22;M++){const S=M*2.4,[p,y]=Is(g+Math.min(2.4,M*.23)*Math.sin(S),-5.6+Math.min(2.4,M*.23)*Math.cos(S));v.position.set(p,z-1.6+r()*3.6,y),v.scale.set(1.1+r(),1.35+r()*1.7,1.1+r()),v.rotation.set(.22*r(),S,.33*r()),v.updateMatrix(),d.setMatrixAt(w*22+M,v.matrix)}}d.name="D2-west-screen",d.castShadow=d.receiveShadow=!0,o.add(d);for(const[w,g]of[[-160,-24],[50,180]])s(e.lawn).quad(a(w,-35,-.12),a(g,-35,-.12),a(g,48,-.12),a(w,48,-.12));for(const[w,g]of[[-70,-2],[51,105]])s(e.lawn).quad(a(w,2),a(g,2),a(g,6.5),a(w,6.5));for(const w of[-69,103])l(e.lawn,w-1,w+1,2,14,0,.78),l(e.foliageCore,w-1,w+1,2,14,.79,2.55);for(let w=2;w<44;w++){const g=Zn(w);if(l(e.painted,w,w+1,6.46,6.58,0,g+.1),w>=3&&w<40){const z=M=>Zn(M)-.23*Ne((35.5-M)/16,0,1);po(s(e.lawn),[a(w,6.58,g+.04),a(w+1,6.58,Zn(w+1)+.04),a(w+1,9.1,z(w+1)),a(w,9.1,z(w))],0,0)}}for(const[w,g]of[[-186.42,86.57],[-178.4,102.68],[-173.2,113.1]]){const[z]=Xn(w,g),M=6.78,S=Zn(z);l(e.stucco,z-.14,z+.14,M-.14,M+.14,S-.04,S+.052);const p=(y,k,P,D)=>l(y,z-k,z+k,M-k,M+k,S+P,S+D);p(e.ironBlack,.1,0,.29),p(e.ironBlack,.049,.27,2.65),p(e.ironBlack,.17,2.65,2.72),p(e.lanternPane,.135,2.72,3.09);for(const y of[-.14,.14])for(const k of[-.14,.14])l(e.ironBlack,z+y-.013,z+y+.013,M+k-.013,M+k+.013,S+2.72,S+3.09);p(e.ironBlack,.2,3.09,3.15),p(e.ironBlack,.13,3.15,3.2)}for(const w of[-1,1]){const g=(k,P,D)=>{const[q,A]=se(k,P*w);return[q,D,A]},z=w<0?-2:2,M=g(2,1.08,.87),S=g(6.4,1.1,.94),p=a(z,6.49,.89),y=a(z,2,.87);if(w>0){const k=g(6.4,2.22,.938);po(s(e.lawn),[M,p,k,S],0,0)}else po(s(e.lawn),[y,M,S,p],0,0)}const[m,u]=Nn,i=s(R2());function f(w,g,z=m2(w,g)){const[M,S]=Pn(w,g);return[M,z,S]}const h=s(e.painted),x=s(Lr()),b=[1,1.07,1.14,1.21,1.28,1.35,1.42,1.49,1.56,3.6,5.3];for(let w=1;w<b.length;w++){const g=b[w-1],z=b[w],M=Oa(g),S=Oa(z);if(i.quadUV(f(M,g),f(S,z),f(u,z),f(u,g),[M,g],[S,z],[u,z],[u,g]),z<=3.6){const p=(y,k)=>f(y,k,.88-.001*y);x.quad(p(y1,g),p(y1,z),p(S,z),w===1?p(S,z):p(M,g))}for(const[p,y]of[[M-.1,S-.1],[u,u]]){const k=(P,D)=>f(P,D,.93);h.quad(k(p,g),k(y,z),k(y+.1,z),k(p+.1,g)),h.quad(f(p,g,0),f(y,z,0),k(y,z),k(p,g)),h.quad(k(p+.1,g),k(y+.1,z),f(y+.1,z,0),f(p+.1,g,0)),w===1&&h.quad(f(p,g,0),k(p,g),k(p+.1,g),f(p+.1,g,0)),w===b.length-1&&h.quad(k(y,z),f(y,z,0),f(y+.1,z,0),k(y+.1,z))}}po(s(e.lawn),[f(0,5.3,.41),f(0,10,.41),f(2.9,10,.41),f(2.9,5.3,.41)],0,0),po(s(e.lawn),[f(0,3.6,.83),f(0,5.3,.83),f(m-.1,5.3,.83),f(m-.1,3.6,.83)],0,0),s(e.stucco).quad(f(m,5.3),f(m,5.3,0),f(u,5.3,0),f(u,5.3)),x.quad(f(0,3.6,.88),f(0,3.6,0),f(m-.1,3.6,0),f(m-.1,3.6,.88)),x.quad(f(0,1,0),f(0,3.6,0),f(0,3.6,.88),f(0,1,.88));for(const[w,g]of n){const z=new Ht(g.build(),w);z.name="D2-"+w.name,z.receiveShadow=!0,z.castShadow=w!==t&&g!==i,o.add(z)}return o}function uf(e,o,t,n){const s=e.outline,a=s.length;function c(w,g){return s.map(([z,M],S)=>{const p=s[(S+a-1)%a],y=s[(S+1)%a],[k,P]=Cn(z-w*Math.sign(y[1]-p[1]),M+w*Math.sign(y[0]-p[0]));return[k,g,P]})}const l=e.height,r=e.wall,d=l-.052,v=c(.012,0),m=c(.012,l-.04),u=c(0,l-.04),i=c(0,l),f=c(r,l),h=c(r,d);function x(w,g,z){for(let M=0;M<a;M++){const S=(M+1)%a;w.quad(g[M],z[M],z[S],g[S])}}x(o,v,m),x(t,m,u),x(t,u,i),x(t,i,f),x(o,f,h);function b(w,g,z){const M=g.map(S=>w.vertex(S,[0,z,0],S[0],S[2]));for(const[S,p,y]of ds.triangulateShape(g.map(([k,,P])=>new Ge(k,P)),[]))w.tri(M[S],M[z>0?y:p],M[z>0?p:y])}return b(n,h,1),b(o,v,-1),d}function pf(e,o,t,n){const{width:s,bottom:a,height:c,projection:l,bars:r,mid:d,frame:v}=e;function m(h,x,b,w,g,z,M){const S=(p,y)=>{const[k,P]=s0(v,d+p,-y);return[k,M,P]};po(h,[S(x,g),S(x,w),S(b,w),S(b,g)],M-z)}const u=s/2,i=l,f=a+c;m(n,-u-.07,u+.07,0,i+.035,a-.055,a),m(o,-u,u,0,.038,a,f);for(const h of[-u,0,u])m(o,h-.025,h+.025,.038,.073,a,f);for(let h=a+.045;h<f-.05;h+=.088)for(const x of[-1,1]){const b=x*u/2;m(o,b-u/2+.028,b+u/2-.028,.038,.06,h,h+.078)}for(let h=0;h<r;h++){const x=-u+h*s/(r-1);m(t,x-.012,x+.012,i-.012,i+.012,a,f)}for(const h of[-1,1]){const x=h*u;m(t,x-.012,x+.012,i/2-.012,i/2+.012,a,f);for(const b of[a+.04,a+.48,f-.1])m(t,x-.016,x+.016,.065,i-.012,b,b+.03)}for(const h of[a+.04,a+.48,f-.1])m(t,-u-.025,u+.025,i+.012,i+.04,h,h+.03)}function mf(e,o){const t=new co;t.name="MP2";const n=new Map;function s(v){return n.has(v)||n.set(v,new It),n.get(v)}const a=new It,c=s("bark");function l(v,m,u,i,f,h,x){const b=new n0(Math.cos(m),0,Math.sin(m)),w=new n0(-b.z,0,b.x);a.seed=x;const g=(z,M)=>pe(v.clone().addScaledVector(b,u*z).addScaledVector(w,i*M).add(new n0(0,f*z-h*z*z-.26*i*Math.abs(M),0)));for(const z of[-1,1])a.quad(g(0,0),g(.48,0),g(.48,z),g(0,z*.03)),a.quad(g(.48,0),g(1,0),g(1,z*.035),g(.48,z))}for(const v of w5){const m=uf(v,s("stucco"),s("coping"),s("soilMound")),u=v.planting;for(let i=0,f=u.along[0];f<=u.along[1]+1e-6;f+=u.spacing,i++){const h=vt(vs(v.id+"-"+i)),[x,b]=Cn(f,u.across),w=new n0(x,m-.009,b);if(u.kind==="mixed"&&i%2)for(let g=0;g<30;g++)l(w,g*2.4,.09+.16*h(),.012+.015*h(),.34+.37*h(),.075+.22*h(),.35+.35*h());else{const g=dc(h,o,(M,S,p,y,k)=>D0(c,M,S,p,y,k),l),z=u.scale*(v.id==="south-lane-right-far-bed"&&i===0?.42:.68);g.shrub(w,h()*6.28,u.scale*u.heightScale*(.93+.16*h()),z)}}}for(const v of u2)pf(v,s("timberDark"),s("ironBlack"),s("terracotta"));const r=Pt({key:"MP2-leaf",translucency:!0,surface:`
 PS pilotSurface(vec3 wp,vec2 uv,vec3 wn){
   PS s=newPS();
   float tone=clamp(vPSeed+.17*vnoise(wp*42.),0.,1.);
   s.albedo=mix(vec3(.025,.082,.016),vec3(.27,.405,.062),tone);
   s.trans=.55; s.rough=.67;
   return s;
 }`});r.side=No;function d(v,m,u){const i=new Ht(m.build(),u);i.name="MP2-"+v,i.castShadow=i.receiveShadow=!0,t.add(i)}d("leaves",a,r);for(const[v,m]of n)d(v,m,e[v]);return t.userData.dispose=()=>{t.removeFromParent();for(const v of t.children)v instanceof Ht&&v.geometry.dispose();r.dispose()},t}const B2=e=>{const o=fl.surfaces.find(t=>t.id===e);if(!o)throw Error("Missing middle pool surface: "+e);return o},jr=e=>{const o=B2(e),t=o.outline;return o.hard?t:dl(t,!0,o.corners??.3,o.corners??.3)},Ai=e=>[...e,e[0]],vc=B2("middle-pool-north-path"),Fr=vc.lines.map(e=>Qi(e)),Nr=vc.width/2,vf=ll(Fr.map(e=>t2(e,Nr)),vc.joins,.2),gf=Qc.difference([Ai(jr("middle-pool-north-lawn"))],[Ai(Wr)]).map(e=>e.map(o=>o.slice(0,-1))),wf=jr("middle-pool-north-garden"),xf=jr("middle-pool-north-front-patio"),bf=(e,o)=>Fr.some(t=>Yo(e,o,t)<Nr-.12),ws=hl.terraces.find(e=>e.id==="middle-pool-north-terrace"),tn={ring:ws.outline,level:ws.rise,wall:ws.outline.slice(0,ws.planting.edges.length+1),wallHeight:ws.face.height,wallThickness:ws.face.thickness};function yf(e,o,t){const n=[];let s=0;return e.forEach((a,c)=>{c&&(s+=Math.hypot(a[0]-e[c-1][0],a[1]-e[c-1][1])),s>=o&&s<=t&&n.push(a)}),n}function V2(e,o){const t=ja(e,o),n=ja(e,-o);return t[t.length>>1][1]<n[n.length>>1][1]?t:n}const Mf=vc.edges.filter(e=>e.kind==="hedge").map(e=>({line:V2(yf(Fr[e.line],e.span[0],e.span[1]),Nr+e.width/2),height:e.height,depth:e.width})),Sf={line:V2(tn.wall,ws.planting.inset),height:tn.wallHeight+.45,depth:.8},zf=[...Mf,Sf].flatMap(({line:e,height:o,depth:t})=>{const n=Math.max(1,Math.round(1/Math.hypot(e[1][0]-e[0][0],e[1][1]-e[0][1]))),s=e.filter((a,c)=>c%n===0||c===e.length-1);return s.slice(1).map((a,c)=>{const l=s[c],r=Math.hypot(a[0]-l[0],a[1]-l[1]),d=(a[0]-l[0])/r*.15,v=(a[1]-l[1])/r*.15,m=c===0?0:1,u=c===s.length-2?0:1;return{from:[l[0]-d*m,l[1]-v*m],to:[a[0]+d*u,a[1]+v*u],height:o,depth:t}})}),gc={sides:[{id:"middle-pool-north-front-patios",name:"Middle pool · front patios of the north row",confidence:"estimated",front:[[-138.19,80.85],[-127.16,74.08]],evidence:["IMG_2193.jpg","IMG_2194.jpg","IMG_2341.jpg","IMG_2505.jpg","IMG_2679.jpg"],trust:"Photographed: tiled patios against the houses with tables, chairs and parasols, a tall hedge between neighbours, lawn in front, two feathery trees just behind the hedge, and a low curving white wall under that hedge. Estimated: patio depth, where each piece stands and the line of the wall (about 1 m), from the photos and the aerial. The floor is drawn level with the doors; the laser survey has this ground 0.3-0.6 m higher.",level:.02,patios:[],lawns:[],walls:[],hedges:[{from:[.5,.5],to:[.5,2.6],height:1.3,depth:.6},{from:[6.1,.5],to:[6.1,3],height:1.5,depth:.75}],trees:[{at:[6.6,4.9],height:6.2,crown:3.4,lean:[.05,-.15]},{at:[8.6,5.7],height:6.6,crown:3.6,lean:[-.1,.5]}],furniture:[{kind:"table",at:[3.3,1.55],turn:.1,chairs:4,wood:!0},{kind:"parasol",at:[3.3,1.55],color:"white"},{kind:"parasol",at:[5.2,.7],color:"white",closed:!0},{kind:"table",at:[8.9,1.6],turn:-.15,chairs:4,wood:!0},{kind:"parasol",at:[8.9,1.6],color:"dark"},{kind:"recliner",at:[10.9,4.3],turn:1.2}]},{id:"middle-pool-west-front-patios",name:"Middle pool · front patios of the west row",confidence:"estimated",front:[[-139.37,101.67],[-146.12,90.6]],evidence:["IMG_2245.jpg","IMG_2246.jpg","IMG_2247.jpg","IMG_2505.jpg","IMG_2679.jpg","IMG_2680.jpg"],trust:"Photographed: raised, stone-paved patios behind the planter, up to the arched doors, with cream and white parasols, a table and grey reclining chairs. Estimated: their edges and where each piece stands (about 1 m). The 0.5 m level is that of the side steps that lead up to them.",level:.515,patios:[{paving:"stone",ring:[[1,-.8],[12.95,-.8],[12.95,0],[17.4,0],[17.4,2.3],[11.8,2.3],[11.8,3.4],[9.8,3.4],[9.5,5.4],[1.1,4.4],[1,3]]}],lawns:[],walls:[],hedges:[{from:[7.6,.5],to:[7.6,3],height:1.2,depth:.6},{from:[12.2,2.75],to:[17.2,2.75],height:.75,depth:.7}],trees:[],furniture:[{kind:"table",at:[5.4,2.4],turn:.2,chairs:4,wood:!0},{kind:"parasol",at:[5.4,2.4],color:"cream"},{kind:"parasol",at:[8.7,1.2],color:"white",closed:!0},{kind:"recliner",at:[2,3.2],turn:1.35},{kind:"recliner",at:[3.5,3.5],turn:1.75}]},{id:"middle-pool-east-front-patio",name:"Middle pool · front patio beside the east gate",confidence:"estimated",front:[[-113.25,84.44],[-108.69,92.14]],evidence:["IMG_2193.jpg","IMG_2194.jpg","IMG_2195.jpg","/map/ground.jpg"],trust:"Photographed: a clipped hedge in front of the house behind the pool-side one, a dark leaning feathery tree beside the gate, a thick pollarded tree at the south end, and a white meter box with a tiled top at the end of the hedge. An Apple 3D map view (sent by Dave, 26 December 2026) shows terracotta paving against the house, an orange canopy at its south end and lawn outside it. Estimated: their exact places (about 1 m; the pollarded tree about 0.5 m, from the December 2020 upstairs view). Inferred: the paving edges and the table under the canopy.",level:.02,patios:[{paving:"terracotta",ring:[[.3,-.4],[8.6,-.4],[8.6,2.9],[.3,2.9]]}],lawns:[[[.3,2.9],[8.6,2.9],[8.6,4.2],[6.5,6.2],[5.7,7],[.4,4.5]]],walls:[],hedges:[{from:[.5,3.2],to:[6.6,3.2],height:1.15,depth:.6}],trees:[{at:[.6,2.35],height:6.4,crown:3.3,lean:[-.55,.1]},{at:[7.1,8.65],height:4.6,crown:2.6,lean:[0,0],pollard:!0}],furniture:[{kind:"table",at:[7.2,1.5],turn:.1,chairs:4,wood:!0},{kind:"parasol",at:[7.2,1.5],color:"orange"},{kind:"meter-box",at:[-.9,5.35],turn:.15}]},{id:"middle-pool-south-front-gardens",name:"Middle pool · front patios of the south row",confidence:"photographed",front:[[-124.08,106.29],[-105.42,95.2]],evidence:["reference/photos/02-pool-from-upper-floor-2020-12.png","IMG_2193.jpg","IMG_2194.jpg"],trust:"Read off the December 2020 view from an upper window across the pool, through its solved camera (pool edge and house corners fit to a few tenths of a metre): a pale slab with a striped mat, a terracotta patio with a covered barbecue, a grey stone patio with a covered table, then terracotta again, with shrubs and a small pollarded tree between them, a big clipped shrub by the lane gate, two low garden lights, a strip of lawn and the stone path. Inferred: the last patio east of 16.5 m, which is out of the picture. The barbecue and covers are as in 2020.",level:.02,mirror:!0,patios:[{paving:"stone",ring:[[1.5,-.2],[3.8,-.2],[3.75,2.5],[2.5,2.75],[1.5,2.3]]},{paving:"terracotta",ring:[[4.8,-.2],[8.6,-.2],[8.5,2.4],[4.8,2.4]]},{paving:"stone",ring:[[9.6,-.2],[13.4,-.2],[13.1,2.4],[12.6,2.9],[10,2.75]]},{paving:"terracotta",ring:[[14.5,-.2],[21.4,-.2],[21.4,3.2],[14.6,3.2]]}],lawns:[[[-.4,-.2],[21.4,-.2],[21.4,4.4],[15.2,4.8],[11,4.55],[6,4.5],[-.4,4.4]],[[-1.4,5.4],[3.4,5.4],[7.5,5.2],[7.5,6.4],[3.6,7.4],[-1.4,7.6]],[[9.5,4.3],[21.4,4.3],[17.6,6.2],[14.8,10],[12.4,8.6],[10.5,5.6]]],path:[[-127.5,102.05],[-125.27,100.65],[-123.6,99.12],[-121.3,97.75],[-119.5,96.9],[-118,95.65],[-117.75,94.3]],pathWidth:1.05,walls:[],hedges:[{from:[.35,3.3],to:[2,3.55],height:1.2,depth:1.4}],shrubs:[{at:[4.3,.75],radius:.52,height:1.75},{at:[9.1,1.2],radius:.5,height:1.6},{at:[11.3,.4],radius:.36,height:1.35},{at:[.7,.55],radius:.42,height:1.7}],trees:[{at:[9.08,2.25],height:3,crown:1.5,lean:[0,0],pollard:!0}],furniture:[{kind:"mat",at:[2.7,.75],turn:.12},{kind:"covered",at:[6.75,1.4],size:[1.15,.8,.95],color:"green"},{kind:"covered",at:[10.35,1.35],size:[1.25,.95,.76],color:"grey"},{kind:"light",at:[3,3.35]},{kind:"light",at:[9.9,3.8]}]}]};function wc(e){const[[o,t],[n,s]]=e.front,a=Math.hypot(n-o,s-t),c=(n-o)/a,l=(s-t)/a,r="mirror"in e&&e.mirror?-1:1;return([d,v])=>[o+c*d-l*v*r,t+l*d+c*v*r]}const kf=[...zf,...gc.sides.flatMap(e=>{const o=wc(e);return e.hedges.map(t=>({from:o(t.from),to:o(t.to),height:t.height+e.level,depth:t.depth}))})],Pf=gc.sides.flatMap(e=>{const o=wc(e);return e.trees.map(t=>({...t,at:o(t.at)}))}),Af=gc.sides.flatMap(e=>{const o=wc(e);return"shrubs"in e?e.shrubs.map(t=>({...t,at:o(t.at)})):[]});function If(e){const o=new co;o.name="MP1-patios";const t=new It,n=new It,s=new It,a=new It,c=new It,l=new It,r=new It,d=new It;for(const[w,...g]of gf)s.horizontal(w,.012,!0,void 0,g);s.horizontal(wf,.012),t.horizontal(xf,.022);for(const[w,...g]of vf)n.horizontal(w,.022,!0,void 0,g);a.horizontal(tn.ring,tn.level),tn.ring.forEach(([w,g],z)=>{const[M,S]=tn.ring[(z+1)%tn.ring.length],p=tn.level;c.quad([w,0,g],[w,p,g],[M,p,S],[M,0,S]),c.quad([M,0,S],[M,p,S],[w,p,g],[w,0,g])});const v=tn.wall,m=ja(v,tn.wallThickness),u=ja(v,-tn.wallThickness),i=m[2][1]<u[2][1]?m:u;Fs(c,v.map((w,g)=>({left:i===m?i[g]:w,right:i===m?w:i[g],base:0,top:tn.wallHeight})));for(const w of gc.sides){const g=wc(w),z=w.level;for(const M of w.patios){const S=M.ring.map(g);(M.paving==="stone"?n:t).horizontal(S,z),z>.1&&S.forEach(([p,y],k)=>{const[P,D]=S[(k+1)%S.length];c.quad([p,0,y],[p,z,y],[P,z,D],[P,0,D]),c.quad([P,0,D],[P,z,D],[p,z,y],[p,0,y])})}for(const M of w.lawns)s.horizontal(M.map(g),z-.008);"path"in w&&n.horizontal(t2(Qi(w.path),w.pathWidth/2),z+.004);for(const M of w.walls){const S=M.points.map(g),p=M.thickness/2;Fs(c,S.map(([y,k],P)=>{const[D,q]=S[Math.max(0,P-1)],[A,T]=S[Math.min(S.length-1,P+1)],E=Math.hypot(A-D,T-q),R=-(T-q)/E*p,W=(A-D)/E*p;return{left:[y-R,k-W],right:[y+R,k+W],base:0,top:M.height}}))}for(const M of w.furniture){const[S,p]=g(M.at),[y,k]=g([M.at[0]+1,M.at[1]]);f(M,S,z,p,Math.atan2(k-p,y-S)+(M.turn??0))}}function f(w,g,z,M,S){const p=Math.cos(S),y=Math.sin(S),k=(q,A)=>[g+p*q-y*A,M+y*q+p*A],P=(q,A,T)=>{const[E,R]=k(q,A);return new n0(E,z+T,R)},D=(q,A,T,E,R,W,G,_=0)=>q.obox(...k(A,T),Math.cos(S+_),Math.sin(S+_),E,R,z+W,z+G);if(w.kind==="table"){D(d,0,0,1.3,.8,.71,.745);for(const A of[-.57,.57])for(const T of[-.33,.33])D(r,A,T,.05,.05,0,.71);[[-.32,-.72,0],[.32,-.72,0],[-.32,.72,Math.PI],[.32,.72,Math.PI]].slice(0,w.chairs).forEach(([A,T,E])=>{const R=Math.cos(E);D(d,A,T,.45,.42,.42,.45);for(const W of[-.21,.21])D(r,A+W,T+.19*R,.035,.035,0,.42),D(r,A+W,T-.2*R,.035,.035,0,.88),D(r,A+W,T,.045,.42,.62,.65);for(const W of[.58,.7,.8])D(d,A,T-.2*R,.4,.022,W,W+.075)})}else if(w.kind==="recliner"){l.seed=.3;const q=[[-.75,1.08],[-.28,.44],[.24,.42],[.72,.28]];for(let A=1;A<q.length;A++){const[T,E]=q[A-1],[R,W]=q[A],G=[P(T,-.24,E),P(T,.24,E),P(R,.24,W),P(R,-.24,W)].map(_=>[_.x,_.y,_.z]);l.quad(G[0],G[1],G[2],G[3]),l.quad(G[3],G[2],G[1],G[0]);for(const _ of[-.26,.26])D0(r,P(T,_,E),P(R,_,W),.014)}for(const A of[-.28,.28])D0(r,P(-.42,A,.01),P(.3,A,.62),.014),D0(r,P(.4,A,.01),P(-.4,A,.62),.014),D0(r,P(-.42,A,.63),P(.32,A,.63),.02)}else if(w.kind==="covered"){const[q,A,T]=w.size,E=l;E.seed=w.color==="green"?2:.3;const R=(_,L)=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([C,j])=>{const U=P(C*q*_/2,j*A*_/2,L);return[U.x,U.y,U.z]}),W=[R(.97,.02),R(1.03,T*.45),R(1,T-.04),R(.9,T)],G=_=>{E.quad(_[0],_[1],_[2],_[3]),E.quad(_[3],_[2],_[1],_[0])};for(let _=1;_<W.length;_++)for(let L=0;L<4;L++)G([W[_-1][L],W[_-1][(L+1)%4],W[_][(L+1)%4],W[_][L]]);G(W[3])}else if(w.kind==="mat")for(let q=0;q<12;q++)l.seed=q%2?1:0,D(l,-.55+q*.1,0,.1,.85,.004,.016);else if(w.kind==="light")D(r,0,0,.11,.11,0,.3),D(c,0,0,.13,.13,.3,.44),D(r,0,0,.17,.17,.44,.475);else if(w.kind==="meter-box")D(c,0,0,.95,.42,0,.98),D(t,0,0,1.05,.52,.98,1.03),D(r,0,.215,.4,.012,.5,.72);else if(w.kind==="parasol"){l.seed=w.color==="orange"?3:w.color==="dark"?0:w.color==="cream"?.7:1;const q=8,A=2.62;D(r,0,0,.42,.42,0,.07),D0(d,P(0,0,.05),P(0,0,A+.06),.021);const T=(R,W)=>Array.from({length:q+1},(G,_)=>{const L=P(Math.cos(_*2*Math.PI/q)*R,Math.sin(_*2*Math.PI/q)*R,W);return[L.x,L.y,L.z]}),E=w.closed?[T(.03,A),T(.1,2.2),T(.14,1.45),T(.07,1.3)]:[T(.03,A),T(1.4,2.12),T(1.4,1.98)];for(let R=1;R<E.length;R++)for(let W=0;W<q;W++){const[G,_,L,C]=[E[R-1][W],E[R-1][W+1],E[R][W+1],E[R][W]];l.quad(G,_,L,C),l.quad(C,L,_,G)}if(!w.closed)for(let R=0;R<q;R++){const[W,G,_]=E[1][R];D0(d,P(0,0,1.95),new n0(W,G-.02,_).lerp(P(0,0,A-.04),.45),.009)}}}const h=Pt({key:"patio-stone",surface:`${Tr}
PS pilotSurface(vec3 wp,vec2 uv,vec3 wn){
  PS s=newPS();
  float r,h;
  s.albedo=brokenStone(wp.xz,pfwidth(wp.xz),r,h);
  s.rough=r; s.height=h;
  return s;
}`}),x=Pt({key:"patio-cloth",translucency:!0,surface:`
PS pilotSurface(vec3 wp,vec2 uv,vec3 wn){
  PS s=newPS();
  float weave=vnoise(wp*160.);
  vec3 pale=mix(vec3(.60,.52,.38),vec3(.80,.79,.75),smoothstep(.7,1.,vPSeed));
  s.albedo=mix(vec3(.075,.08,.09),mix(vec3(.24,.24,.24),pale,smoothstep(.3,.7,vPSeed)),smoothstep(0.,.3,vPSeed))*(.92+.1*weave);
  if(vPSeed>1.5) s.albedo=(vPSeed>2.5 ? vec3(.62,.19,.05) : vec3(.05,.13,.08))*(.92+.1*weave);
  s.trans=.25*smoothstep(.3,.7,vPSeed)*(1.-step(1.5,vPSeed)*step(vPSeed,2.5)); s.rough=.9;
  return s;
}`}),b=(w,g,z,M=!0)=>{if(!g.idx.length)return;const S=new Ht(g.build(),z);S.name="MP1-patio-"+w,S.castShadow=M,S.receiveShadow=!0,o.add(S)};return b("tiles",t,e.terracotta,!1),b("stone",n,h,!1),b("lawns",s,e.lawn,!1),b("walls",c,e.painted),b("soil",a,Lr(),!1),b("cloth",l,x),b("frames",r,e.lounger),b("wood",d,e.timber),o}const Tf="6265801UF1366N_part5",Ef=.515,Df=.17,qf=[{id:"south-house",corners:[54,52],from:.35,top:7.5,openings:[{kind:"shutters",opening:[2.02,2.92,4.63,5.72],sag:.12,leaves:2,ajar:!0},{kind:"shutters",opening:[1.55,3.4,.515,2.93],sag:.2,leaves:4,ajar:!0}],panels:[{u:[1.1,3.87],y:[.515,4.52],out:.12,bands:[3.5,4,4.12,4.52]}],windowHood:{u:[1.93,3.03],y:[4.6,6],cornice:6.25,top:6.52},awning:{u:[1.15,3.82],y:3.4,drop:.36,out:.42},lanterns:[[3.63,2.25]]},{id:"twin-windows",corners:[51,50],top:7.15,openings:[{kind:"shutters",opening:[1.1,1.93,4.58,5.75],sag:.16,leaves:2},{kind:"shutters",opening:[2.22,3.07,4.58,5.75],sag:.16,leaves:2},{kind:"shutters",opening:[1.24,3.02,.515,2.95],sag:.2,leaves:4}],column:{u:2.075,y:[4.58,5.55]},sill:{u:[1.05,3.12],y:4.58},doorHoods:[{u:[.97,3.28],y:3.12,rise:.16}],lanterns:[[3.72,2.35]]},{id:"balcony-house",corners:[49,48],top:6.75,flat:!1,openings:[{kind:"shutters",opening:[.62,1.3,3.36,5.52],sag:.14,leaves:2},{kind:"shutters",opening:[1.72,2.4,3.36,5.52],sag:.14,leaves:2},{kind:"shutters",opening:[2.85,3.55,3.36,5.52],sag:.14,leaves:2},{kind:"shutters",opening:[.72,1.6,.515,2.85],sag:.16,leaves:2},{kind:"shutters",opening:[2.5,3.35,.515,2.85],sag:.16,leaves:2}]},{id:"french-window",corners:[47,46],top:7.15,openings:[{kind:"shutters",opening:[1.66,2.36,3.36,5.38],sag:.14,leaves:2},{kind:"shutters",opening:[1.05,2.72,.515,2.8],sag:.18,leaves:4}],railings:[{u:[1.58,2.52],y:[3.32,4.15],out:.26}],doorHoods:[{u:[.85,2.95],y:2.97,rise:.15}],lanterns:[[.5,2.4]]},{id:"return",corners:[45,46],top:7.12,openings:[{kind:"window",opening:[2.6,2.94,4.76,5.38],sag:.07},{kind:"window",opening:[3.92,4.26,4.68,5.28],sag:.07},{kind:"shutters",opening:[.65,1.4,3.42,5.5],sag:.16,leaves:2}],railings:[{u:[.55,1.5],y:[3.38,4.2],out:.24}],cornice:{u:[0,2.05],y:6.35,out:.12},trust:"The two small windows are measured in IMG_2679. The end part with a cornice and a tall shuttered window is seen only in IMG_2680, partly behind a tree: its sizes are estimated."}],Gf=[{corners:[52,51],top:7.5},{corners:[50,49],top:7.15},{corners:[48,47],top:7.15}],Rf={u:[.35,1.85],top:7.5,over:{y:6}},_f={corners:[50,47],u:[-.06,3.5],out:.72,deck:[3.18,3.34],rail:4.2,beam:5.5,posts:[0,1.1,2.22,3.38],braces:[.2,1.72,3.25],braceFoot:2.45,roof:{u:[-.38,3.72],eave:[.98,5.68],ridge:6.75}},Wf=[{id:"over the twin windows' door",corners:[51,50],path:[[.42,.5],[.5,2.4],[.8,3.7],[1.7,4.15],[2.9,3.62]],leaves:700,spread:.22,pink:.3},{id:"beside the balcony",corners:[51,50],path:[[4.1,.5],[4,1.9],[3.75,2.9],[3.9,3.9]],leaves:1100,spread:.32,pink:0},{id:"bougainvillea by the french window",corners:[47,46],path:[[.86,.5],[.72,1.9],[.3,2.5],[.42,3.6],[.7,4.6]],leaves:2600,spread:.36,pink:0},{id:"its flowering top",corners:[47,46],path:[[.55,4.3],[.4,5.1],[1,5.55]],leaves:900,spread:.32,pink:.75},{id:"climber in the corner",corners:[47,46],path:[[3.5,.5],[3.55,1.6],[3.6,2.7],[3.55,3.75]],leaves:15e3,spread:1.05,pink:.04},{id:"climber along the return",corners:[45,46],path:[[4.7,1],[4.3,2],[3.6,1.7],[2.7,1.9],[1.9,2.5]],leaves:8e3,spread:.6,pink:.05}],zn={building:Tf,patio:Ef,recess:Df,fronts:qf,steps:Gf,corner:Rf,balcony:_f,vines:Wf},Cf=zn.fronts,Lf=g1.find(e=>e.id===zn.building).ring,oc=e=>Lf[e];function F1([e,o]){const[t,n]=oc(e),[s,a]=oc(o),c=Math.hypot(s-t,a-n),l=(s-t)/c,r=(a-n)/c,d=e<o?1:-1;return{len:c,at:(v,m,u)=>[t+l*v+r*d*u,m,n+r*v-l*d*u]}}const Pa=(e,o,t)=>{const[n,s]=oc(o),[a,c]=oc(t),l=(a-n)**2+(c-s)**2,r=((e[0]-n)*(a-n)+(e[1]-s)*(c-s))/l;return r>-.02&&r<1.02&&Math.hypot(e[0]-n-r*(a-n),e[1]-s-r*(c-s))<.06},jf=[...zn.fronts,...zn.steps].map(e=>e.corners),Ff=[[44,45],[53,55]];function U2(e,o){const t=n=>Pa(e,n[0],n[1])&&Pa(o,n[0],n[1]);return jf.some(t)?"traced":Ff.some(t)||Pa(e,54,52)&&!Pa(o,54,52)&&Math.hypot(o[0]-e[0],o[1]-e[1])>3?"flat":void 0}const Nf=zn.vines.map(e=>{const o=F1(e.corners),[t,,n]=o.at(0,0,0),[s,,a]=o.at(0,0,1);return{...e,path:e.path.map(([c,l])=>o.at(c,l,.06)),out:[s-t,a-n]}});function Bf([e,o,,t],n,s=0){const c=(e+o)/2,l=(o-e)/2;return Array.from({length:15},(r,d)=>{const v=1-2*d/14;return[c+(l-s)*v,t-s-n*v*v]})}function Vf(e){var S;const o=new co;o.name="MP1-west-fronts";const t=new It,n=new It,s=new It,a=new It,c=new It,l=new It,r=new It,d=new It,v=new It,m=(p,y,k,P,D,q,A,T)=>{const[E,,R]=y.at((k+P)/2,0,(D+q)/2),[W,,G]=y.at(0,0,0),[_,,L]=y.at(1,0,0);p.obox(E,R,_-W,L-G,P-k,Math.abs(q-D),A,T);const C=[[k,D],[P,D],[P,q],[k,q]].map(([H,Y])=>y.at(H,A,Y)),[j,U,,N]=C;(U[2]-j[2])*(N[0]-j[0])-(U[0]-j[0])*(N[2]-j[2])<0||C.reverse(),p.quad(C[0],C[1],C[2],C[3])},u=(p,y,k,P,D=[])=>{const q=[k,...D].flat(),A=G=>G.map(([_,L])=>new Ge(_,L)),T=y.at(0,0,0),E=y.at(0,0,1),R=[E[0]-T[0],0,E[2]-T[2]],W=q.map(([G,_])=>p.vertex(y.at(G,_,P),R,G,_));for(const[G,_,L]of ds.triangulateShape(A(k),D.map(A))){const[C,j,U]=[G,_,L].map(B=>new n0(...y.at(q[B][0],q[B][1],P))),N=j.sub(C).cross(U.sub(C)).dot(new n0(...R))>0;p.tri(W[G],W[N?_:L],W[N?L:_])}},i=(p,y,k)=>{for(let P=1;P<y.length;P++)p.quad(y[P-1],y[P],k[P],k[P-1]),p.quad(k[P-1],k[P],y[P],y[P-1])},f=p=>{const[y,k,P]=p.opening;return[[y,P],[k,P],...Bf(p.opening,p.sag)]},h=(p,y,k)=>{const[P,D,q,A]=y.opening,T=(P+D)/2,E=(D-P)/2,R=_=>A-y.sag*((_-T)/E)**2;if(u(a,p,f(y),-k+.005),y.kind==="window"){for(const _ of[P,D-.045])m(s,p,_,_+.045,-k,-k+.05,q,R(_+.02));m(s,p,P,D,-k,-k+.05,q,q+.05),m(s,p,P,D,-k,-k+.05,A-y.sag-.02,A-.01),m(r,p,P-.03,D+.03,-k,.03,q-.045,q);return}const W=y.leaves??2,G=(D-P)/W;for(let _=0;_<W;_++){if(y.ajar&&_>0&&_<W-1||y.ajar&&W===2&&_===0)continue;const L=P+_*G+.008,C=L+G-.016,j=-k+.02,U=.04,N=Math.min(R(L),R(C));for(const X of[L,C-.06])m(s,p,X,X+.06,j,j+U,q+.01,Math.min(R(X),R(X+.06)));const B=Array.from({length:7},(X,J)=>L+(C-L)*J/6);u(s,p,[[L,N-.1],[C,N-.1],...B.slice().reverse().map(X=>[X,R(X)])],j+U);const H=N-q,Y=H>1.6?[.01,H*.42,H-.12]:[.01,H*.5,H-.12];for(const X of Y)m(s,p,L,C,j,j+U,q+X,q+X+.08);for(let X=q+.12;X<N-.1;X+=.055)m(s,p,L+.05,C-.05,j+.004,j+U-.01,X,X+.037)}},x=(p,y,k,P)=>{const D=(q,A,T)=>Array.from({length:17},(E,R)=>{const W=2*R/16-1;return p.at((y[0]+y[1])/2+W*((y[1]-y[0])/2+T),k+q+P*(1-W*W),A)});for(const[q,A,T]of[[0,.07,.07],[.07,.13,.13],[.13,.17,.09]])i(n,D(q,T,T),D(A,T,T)),i(n,D(q,0,T),D(q,T,T)),i(n,D(A,0,T),D(A,T,T))},b=(p,y,k,P)=>{const D=(A,T,E)=>new n0(...p.at(A,E,T));m(n,p,y[0],y[1],0,P+.03,k[0]-.09,k[0]),m(r,p,y[0]-.01,y[1]+.01,0,P+.04,k[0],k[0]+.02);for(const A of[k[0]+.08,k[1]]){D0(c,D(y[0],P,A),D(y[1],P,A),.011);for(const T of y)D0(c,D(T,0,A),D(T,P,A),.011)}const q=Math.round((y[1]-y[0])/.1);for(let A=0;A<=q;A++){const T=y[0]+(y[1]-y[0])*A/q;D0(c,D(T,P,k[0]+.02),D(T,P,k[1]),.007)}},w=(p,y,k)=>{m(n,p,y-.055,y+.055,0,.03,k-.05,k+.42),m(v,p,y-.06,y+.06,.06,.18,k+.04,k+.28);for(const P of[-.065,.05])for(const D of[.055,.17])m(n,p,y+P,y+P+.015,D,D+.015,k+.02,k+.3);m(n,p,y-.08,y+.08,.03,.2,k+.28,k+.32),m(n,p,y-.045,y+.045,.07,.165,k+.32,k+.38),m(n,p,y-.075,y+.075,.03,.195,k,k+.035)};for(const p of Cf){const y=F1(p.corners),k=p.from??0,P=(S=p.panels)==null?void 0:S[0],D=A=>P&&A.opening[3]<P.y[1]?P.out:0,q=p.openings.filter(A=>!D(A));if(t.seed=.4,u(t,y,[[k,-.02],[y.len,-.02],[y.len,p.top],[k,p.top]],0,q.map(f)),m(t,y,k,y.len,-.28,-.005,Math.max(5.6,...p.openings.map(A=>A.opening[3]+.04)),p.top-.001),P){const A=p.openings.filter(R=>D(R)>0),[T,E]=P.u;u(t,y,[[T,P.y[0]],[E,P.y[0]],[E,P.y[1]],[T,P.y[1]]],P.out,A.map(f)),i(t,[y.at(E,P.y[0],0),y.at(E,P.y[1],0),y.at(T,P.y[1],0),y.at(T,P.y[0],0)],[y.at(E,P.y[0],P.out),y.at(E,P.y[1],P.out),y.at(T,P.y[1],P.out),y.at(T,P.y[0],P.out)]);for(const R of P.bands)m(n,y,T,E+.05,0,P.out+.05,R,R+.05),m(n,y,T,E+.03,0,P.out+.025,R-.035,R)}for(const A of p.openings){const T=D(A),E=zn.recess,R=[...f(A),f(A)[0]],W=T?T-.012:E;i(t,R.map(([G,_])=>y.at(G,_,T)),R.map(([G,_])=>y.at(G,_,T-W))),h({len:y.len,at:(G,_,L)=>y.at(G,_,L+T)},A,W)}if(p.windowHood){const{u:[A,T],y:E,cornice:R,top:W}=p.windowHood,G=p.openings[0].opening;for(const[C,j]of[[A,G[0]-.03],[G[1]+.03,T]])m(n,y,C,j,0,.06,E[0],E[1]);m(n,y,A,T,0,.06,G[3]+.05,E[1]),m(n,y,A-.04,T+.04,0,.1,E[1],E[1]+.05),m(n,y,A-.03,T+.03,0,.05,E[1]+.05,R),m(n,y,A-.17,T+.17,0,.22,R,R+.05);const _=(C,j)=>y.at(C,R+.05,j),L=(C,j)=>y.at(C,W,j);i(n,[_(A-.13,0),_(A-.13,.18),_(T+.13,.18),_(T+.13,0)],[L(A,0),L(A,.05),L(T,.05),L(T,0)]),m(n,y,A-.02,T+.02,0,.08,W,W+.04)}if(p.awning){const{u:[A,T],y:E,drop:R,out:W}=p.awning,G=(P==null?void 0:P.out)??0;m(n,y,A,T,G,G+.12,E-.02,E+.08);const _=(C,j,U)=>y.at(C,U,j);i(d,[_(A,G+.04,E),_(T,G+.04,E)],[_(A,G+W,E-R*.5),_(T,G+W,E-R*.5)]);const L=Array.from({length:57},(C,j)=>A+(T-A)*j/56);i(d,L.map(C=>_(C,G+W,E-R*.5)),L.map((C,j)=>_(C,G+W,E-R*.82-.07*Math.abs(Math.sin(j*Math.PI/8)))))}if(p.column){const{u:A,y:[T,E]}=p.column,R=W=>new n0(...y.at(A,W,.02));D0(n,R(T),R(E-.1),.085,.075,14);for(const[W,G]of[[0,.1],[E-T-.16,.095],[E-T-.08,.115]])D0(n,R(T+W),R(T+W+.05),G,G,14)}p.sill&&m(r,y,p.sill.u[0],p.sill.u[1],-.1,.05,p.sill.y-.05,p.sill.y);for(const A of p.doorHoods??[]){x(y,A.u,A.y,A.rise);const T=p.openings[p.openings.length-1].opening;for(const[E,R]of[[A.u[0]+.06,T[0]-.04],[T[1]+.04,A.u[1]-.06]])m(n,y,E,R,0,.045,zn.patio,A.y+.02)}for(const A of p.railings??[])b(y,A.u,A.y,A.out);if(p.cornice){const{u:[A,T],y:E,out:R}=p.cornice;for(const[W,G]of[[0,.06],[.06,.12],[.34,.08],[.4,.15]])m(n,y,A,T,0,R+G-.06,E+W,E+W+.06)}for(const[A,T]of p.lanterns??[])w({len:y.len,at:(E,R,W)=>y.at(E,R,W+((P==null?void 0:P.out)??0))},A,T)}for(const p of zn.steps){const y=F1(p.corners);u(t,y,[[0,-.02],[y.len,-.02],[y.len,p.top],[0,p.top]],0);const k=p.corners[0]===50?[0,2.6]:p.corners[0]===48?[-1.9,y.len]:[0,1.2];m(t,y,k[0],k[1],-.26,-.002,5.6,p.top-.002)}{const{u:[p,y],top:k,over:P}=zn.corner,D=F1([54,52]);m(t,D,p,y,-2.1,-.004,-.02,k-.002),m(t,D,p,y,-4.2,-2.1,P.y,k-.002)}{const p=zn.balcony,y=F1(p.corners),[k,P]=p.u,D=(N,B,H)=>new n0(...y.at(N,B,H)),q=-.68;m(n,y,k,P,q,p.out+.06,p.deck[0],p.deck[1]),m(n,y,k-.02,P+.02,.02,p.out+.1,p.deck[1]-.06,p.deck[1]-.005);for(const N of p.posts)m(s,y,N-.05,N+.05,p.out-.1,p.out,p.deck[1],p.beam),m(s,y,N-.18,N+.18,p.out-.095,p.out-.005,p.beam-.09,p.beam),m(s,y,N-.11,N+.11,p.out-.095,p.out-.005,p.beam-.17,p.beam-.09);m(s,y,k-.05,P+.05,p.out-.12,p.out+.02,p.beam,p.beam+.13),m(s,y,k,P,p.out-.09,p.out-.01,p.rail-.06,p.rail),m(s,y,k,P,p.out-.08,p.out-.02,p.deck[1]+.07,p.deck[1]+.12);for(let N=k+.13;N<P-.05;N+=.135)m(s,y,N-.02,N+.02,p.out-.07,p.out-.03,p.deck[1]+.1,p.rail-.04);for(const N of[k+.03,P-.03]){m(s,y,N-.03,N+.03,0,p.out-.05,p.rail-.06,p.rail),m(s,y,N-.05,N+.05,q,p.out,p.beam,p.beam+.13);for(let B=.1;B<p.out-.12;B+=.135)m(s,y,N-.02,N+.02,B,B+.04,p.deck[1],p.rail-.04)}for(const N of p.braces)D0(s,D(N,p.braceFoot,q+.03),D(N,p.deck[0]+.02,.1),.05,.05,6);const A=p.roof,[T,E]=A.u,[R,W]=A.eave,G=q-.02,_=Math.hypot(R-G,A.ridge-W),L=(N,B,H)=>y.at(N,H,B),C=.21,j=Math.round((E-T)/C),U=7;for(let N=0;N<j;N++){const B=T+(N+.5)*(E-T)/j;for(let H=0;H<U;H++){const Y=H/U,X=(H+1.12)/U,J=(d0,M0)=>D(B,W+(A.ridge-W)*d0+M0,R+(G-R)*d0);l.seed=(N*7+H*13)%17/17,D0(l,J(Y,.05),J(Math.min(1,X),.02),.088,.07,10)}}l.quadUV(L(T,R,W),L(E,R,W),L(E,G,A.ridge),L(T,G,A.ridge),[0,0],[E-T,0],[E-T,_],[0,_]),l.quadUV(L(E,R,W),L(T,R,W),L(T,G,A.ridge),L(E,G,A.ridge),[0,0],[E-T,0],[E-T,_],[0,_]),i(n,[L(T,R-.04,W-.03),L(E,R-.04,W-.03)],[L(T,q,p.beam+.1),L(E,q,p.beam+.1)]),m(n,y,T,E,R-.08,R-.02,W-.09,W);for(const N of[T,E])i(n,[L(N,R-.02,W-.09),L(N,G,W-.09)],[L(N,R-.02,W),L(N,G,A.ridge)]);D0(l,D(T,A.ridge+.03,G+.04),D(E,A.ridge+.03,G+.04),.1,.1,10)}const g=Pt({key:"west-awning",translucency:!0,surface:`
PS pilotSurface(vec3 wp,vec2 uv,vec3 wn){
  PS s=newPS();
  s.albedo=vec3(.80,.76,.68)*(.95+.06*vnoise(wp*120.));
  s.trans=.2; s.rough=.9;
  return s;
}`});g.side=No;const z=Pt({key:"west-tiles",surface:`
PS pilotSurface(vec3 wp,vec2 uv,vec3 wn){
  PS s=newPS();
  float patchy=vnoise(wp*7.), grain=vnoise(wp*60.);
  vec3 clay=mix(vec3(.62,.37,.16),vec3(.52,.23,.10),smoothstep(.35,.75,vPSeed));
  clay=mix(clay,vec3(.70,.50,.27),smoothstep(.8,.95,vPSeed));
  s.albedo=mix(clay,vec3(.27,.20,.13),.55*smoothstep(.55,.85,patchy))*(.88+.2*grain);
  s.rough=.92; s.height=grain*.002;
  return s;
}`}),M=(p,y,k,P=!0)=>{if(!y.idx.length)return;const D=new Ht(y.build(),k);D.name="MP1-west-"+p,D.castShadow=P,D.receiveShadow=!0,o.add(D)};return M("walls",t,e.stucco),M("mouldings",n,e.painted),M("shutters",s,e.timber),M("glass",a,e.glass,!1),M("iron",c,e.ironBlack),M("tiles",l,z),M("sills",r,e.terracotta),M("awning",d,g),M("lanterns",v,e.glass,!1),o}const Ii=new n0,Ti=new n0,Ei=new n0;function ls(e,o,t,n){const s=(c,l)=>l.set(e.pos[c*3],e.pos[c*3+1],e.pos[c*3+2]),a=s(o,new n0);s(t,Ii).sub(a),s(n,Ti).sub(a),Ei.set(e.nor[o*3]+e.nor[t*3]+e.nor[n*3],e.nor[o*3+1]+e.nor[t*3+1]+e.nor[n*3+1],e.nor[o*3+2]+e.nor[t*3+2]+e.nor[n*3+2]),Ii.cross(Ti).dot(Ei)<0?e.tri(o,n,t):e.tri(o,t,n)}function us(e,[o,t],n,s,a=14,c=0,l=Math.PI*2){const r=e.vertexCount;let d=0;s.forEach(([m,u],i)=>{const[f,h]=s[Math.max(0,i-1)],[x,b]=s[Math.min(s.length-1,i+1)],w=Math.hypot(x-f,b-h)||1,g=(b-h)/w,z=-(x-f)/w;i&&(d+=Math.hypot(m-f,u-h));for(let M=0;M<=a;M++){const S=c+(l-c)*M/a;e.vertex([o+Math.cos(S)*m,n+u,t+Math.sin(S)*m],[Math.cos(S)*g,z,Math.sin(S)*g],(m||.01)*S,d)}});const v=a+1;for(let m=1;m<s.length;m++)for(let u=0;u<a;u++){const i=r+(m-1)*v+u,f=r+m*v+u;s[m-1][0]>0&&ls(e,i,i+1,f),s[m][0]>0&&ls(e,i+1,f+1,f)}}function Di(e,o,t,n,s,a){const l=[0,1,2,3].map(i=>{const f=i*Math.PI/6;return[.03-Math.cos(f)*.03,s-.03+Math.sin(f)*.03]}),r=[[0,n],...l,...l.map(([i,f])=>[t-i,f]).reverse(),[t,n]],d=o.slice(1).map((i,f)=>{const h=o[f],x=Math.hypot(i[0]-h[0],i[1]-h[1]);return[(i[0]-h[0])/x,(i[1]-h[1])/x]}),v=([i,f])=>[-f*a,i*a];let m=0;const u=[];d.forEach((i,f)=>{const h=Math.hypot(o[f+1][0]-o[f][0],o[f+1][1]-o[f][1]),x=[f,f+1].map((b,w)=>{const g=w?d[f+1]:d[f-1],z=v(i),M=g?v(g):z,S=g&&i[0]*g[0]+i[1]*g[1]>.8,p=[z[0]+M[0],z[1]+M[1]],y=2/Math.max(p[0]**2+p[1]**2,.8),k=[p[0]*y,p[1]*y],P=Math.hypot(...p),D=S?[p[0]/P,p[1]/P]:z;return r.map(([q,A],T)=>{const[E,R]=r[Math.max(0,T-1)],[W,G]=r[Math.min(r.length-1,T+1)],_=Math.hypot(W-E,G-R),L=-(G-R)/_,C=(W-E)/_,j=[o[b][0]+k[0]*q,A,o[b][1]+k[1]*q];return{at:j,id:e.vertex(j,[D[0]*L,C,D[1]*L],m+w*h,A)}})});f||u.push(x[0].map(b=>b.at)),f===d.length-1&&u.push(x[1].map(b=>b.at));for(let b=1;b<r.length;b++){const[w,g,z,M]=[x[0][b-1].id,x[1][b-1].id,x[1][b].id,x[0][b].id];ls(e,w,g,z),ls(e,w,z,M)}m+=h}),u.forEach((i,f)=>{const h=f?d[d.length-1]:[-d[0][0],-d[0][1]],x=i.map(b=>e.vertex(b,[h[0],0,h[1]],0,b[1]));for(let b=1;b<x.length-1;b++)ls(e,x[0],x[b],x[b+1])})}function Uf(e,o,t,n){const s=o.reduce((m,u)=>m+u[0],0)/o.length,a=o.reduce((m,u)=>m+u[1],0)/o.length,c=[[0,t,0],[0,n-.04,0],[.012,n-.012,.7],[.04,n,1]],l=e.vertexCount;for(const[m,u,i]of c)o.forEach(([f,h],x)=>{const[b,w]=o[(x+o.length-1)%o.length],[g,z]=o[(x+1)%o.length];let M=z-w,S=-(g-b);const p=Math.hypot(M,S);M*(f-s)+S*(h-a)<0&&(M=-M,S=-S);const y=Math.sqrt(1-i*i);e.vertex([f-M/p*m,u,h-S/p*m],[M/p*y,i,S/p*y],x*.03,u)});const r=o.length;for(let m=1;m<c.length;m++)for(let u=0;u<r;u++){const i=(u+1)%r,f=l+(m-1)*r,h=l+m*r;ls(e,f+u,f+i,h+u),ls(e,f+i,h+i,h+u)}const d=e.vertex([s,n,a],[0,1,0],0,0),v=l+(c.length-1)*r;for(let m=0;m<r;m++)ls(e,d,v+m,v+(m+1)%r)}function Oe(e,o,t,n,s,a,c,l){e.obox(...s0(o,(t+n)/2,(s+a)/2),o.ax,o.az,n-t,a-s,c,l)}function rn(e,o,t,n,s,a=0){const c=t/2+a,l=o+n+a,r=(c*c+s*s)/(2*s),d=Math.asin(c/r);return[[e-c,o],...Array.from({length:15},(v,m)=>{const u=-d+2*d*m/14;return[e+Math.sin(u)*r,l-r+Math.cos(u)*r]}),[e+c,o]]}function Hf(e,o,t,n,s){const a=t/2,c=(a*a+n*n)/(2*n),l=Math.asin(a/c),r=d=>Array.from({length:17},(v,m)=>{const u=-l+2*l*m/16;return[e+Math.sin(u)*d,o-c+Math.cos(u)*d]});return[...r(c),...r(c+s).reverse()]}function Nc(e,o,t,n,s,a,c,l){const d=[[s,s+.1],...l?[[l-.045,l+.045]]:[],[a-.06,a]];for(const[m,u]of[[t,t+.055],[n-.055,n]])Oe(e,o,m,u,c,c+.035,s,a);for(const[m,u]of d)Oe(e,o,t+.055,n-.055,c+.003,c+.035,m,u);const v=(m,u,i)=>{const[f,h]=s0(o,m,u);return[f,i,h]};for(let m=1;m<d.length;m++){const u=d[m-1][1],i=d[m][0],f=Math.round((i-u)/.046),h=(i-u)/f;for(let x=0;x<f;x++){const b=u+x*h,w=t+.055,g=n-.055;e.quad(v(g,c+.006,b),v(w,c+.006,b),v(w,c+.03,b+h*1.05),v(g,c+.03,b+h*1.05)),e.quad(v(g,c+.016,b-.011),v(w,c+.016,b-.011),v(w,c+.006,b),v(g,c+.006,b))}}}const $f=0,qi=1,Gi=2,Of=3,Bc=4,Vc=5,Ri=6,_i=7,_a=[];function Yf(e,o,t){return w2(e,o)?(_a.push({p:e,q:o,height:t}),!0):!1}function Uc(e,o,t,n){const s=c=>n*wt(o,...c)[1]-t-.02,a=[];for(let c=0;c<e.length;c++){const l=e[c],r=e[(c+1)%e.length],d=s(l),v=s(r);if(d>=0&&a.push(l),d*v<0){const m=d/(d-v);a.push([l[0]+(r[0]-l[0])*m,l[1]+(r[1]-l[1])*m])}}return a}function Xf(e){const o=new co;o.name="NP1-gateway-patio";const t=new It,n=new It,s=new It,a=new It,c=new It,l=new It,r=new It;n.horizontal(la,.012);for(const w of[Ae,nn])n.horizontal(w.outline,.008);n.horizontal(ul(Ae),Qe),s.horizontal(Uc(nn.outline,en,sn.width/2,-1),nn.rise+.012);for(const w of v2(Ae)){const g=W1(Ae),z=Ae.face.thickness,M=[...Y1(w,g*(z-.02)),...Y1(w,g*1.12).reverse()],S=Uc(M,en,_n.across,1),p=Math.sign(wt(Ra,...w[0])[1]);s.horizontal(Uc(S,Ra,pn.width/2,p),Qe+.012)}d(en,sn.stair.risers,sn.stair.tread,sn.width,0),d(Ra,pn.risers,pn.tread,pn.width,.01);for(const w of[Ae,nn])for(const g of Zf(w))w===Ae&&Math.hypot(g[0][0]-w.outline[1][0],g[0][1]-w.outline[1][1])<.001&&(g[0]=s0(en,.025,_n.across)),Di(t,g,w.face.thickness,-.03,Ec(w),W1(w));{const{r:w,across:g,front:z,back:M}=_n,S=z+w,p=Ec(Ae),y=(D,q)=>s0(en,D,g+q),k=t.vertexCount,P=Array.from({length:17},(D,q)=>y(S-w*Math.sin(q*Math.PI/16),-w*Math.cos(q*Math.PI/16)));Uf(t,[...P,y(M,w),y(M,-w)],-.03,p);for(let D=3*k;D<t.pos.length;D+=3){const q=wt(en,t.pos[D],t.pos[D+2])[0];if(q>=S||t.pos[D+1]<0)continue;const A=Math.min(1,(S-q)/w),T=Math.sqrt(1-A*A);t.pos[D+1]-=w*(1-T);const E=new n0(t.nor[D],t.nor[D+1],t.nor[D+2]),R=A/Math.max(T,.01);E.set(E.x-R*E.y*en.ax,E.y,E.z-R*E.y*en.az).normalize(),t.nor[D]=E.x,t.nor[D+1]=E.y,t.nor[D+2]=E.z}}{const w=cs,[g,z,M,S]=w.outline,p=w.face.thickness;Di(t,[g,z],p,-.03,Ec(w),W1(w));const y=Y1([g,z],W1(w)*(p-.02)),k=w.rise+.012;s.horizontal([...y,M,S],k);for(const[P,D]of[[y[1],M],[M,S],[S,y[0]]])t.quad([P[0],-.03,P[1]],[D[0],-.03,D[1]],[D[0],k,D[1]],[P[0],k,P[1]])}Ae.edges.forEach((w,g)=>{if(w.kind!=="end"||w.open||g===pn.edge)return;const{a:z,b:M,n:S}=yr(Ae,g),p=Ae.face.thickness;t.obox((z[0]+M[0])/2+S[0]*p/2,(z[1]+M[1])/2+S[1]*p/2,(M[0]-z[0])/Math.hypot(M[0]-z[0],M[1]-z[1]),(M[1]-z[1])/Math.hypot(M[0]-z[0],M[1]-z[1]),Math.hypot(M[0]-z[0],M[1]-z[1]),p,-.03,Qe-.004)});for(const{p:w,q:g,height:z}of _a)Ya.some(M=>Xs(M,w)&&Xs(M,g))||vo(t,Vt(w,[g[0]-w[0],g[1]-w[1]]),0,.2,ps(0,Math.hypot(g[0]-w[0],g[1]-w[1])+.15,-.02,z));Ya.forEach(v);for(const w of rr)u(w);i(v3.at);function d(w,g,z,M,S){const p=M/2-S,y=Qe/g,k=(g-1)*z,P=.055;for(let D=0;D<g;D++){const q=D*z,A=y*(D+1),T=D===g-1,E=w===en&&D===0,R=T?k+.001:q+z+.02,W=Array.from({length:9},(_,L)=>[q-.022-.012*Math.sin(L*2.7+D*1.9)-(L%8?0:-.014),-p+2*p*L/8]);if(E){const _=[[R,-p],[.21,-p-.055],[.105,-p-.12]];for(let C=0;C<=6;C++){const j=Math.PI*C/12;_.push([.068-.085*Math.sin(j),-p-.065-.085*Math.cos(j)])}W.unshift(..._);const L=[...W,[R,p]].map(([C,j])=>s0(w,C+.012,j));for(let C=1;C<L.length;C++){const[j,U]=L[C-1],[N,B]=L[C];t.quad([j,-.03,U],[N,-.03,B],[N,A-P,B],[j,A-P,U])}n.horizontal([[.22,-p],[-.11,-p],[-.11,-p-.28],[.22,-p-.28]].map(([C,j])=>s0(w,C,j)),.014)}else Oe(t,w,q,T?k+.05:k,-p,p,D?y*D-.01:-.03,A-P);const G=[...W,[R,p],...E?[]:[[R,-p]]].map(([_,L])=>s0(w,_,L));n.horizontal(G,A),E&&n.horizontal(G,A-P,!1);for(let _=0;_<(E?W.length:W.length-1);_++){const[L,C]=[G[_],G[_+1]];n.quad([L[0],A-P,L[1]],[C[0],A-P,C[1]],[C[0],A,C[1]],[L[0],A,L[1]]),n.quad([C[0],A-P,C[1]],[L[0],A-P,L[1]],[L[0],A,L[1]],[C[0],A,C[1]])}}}function v(w,g){const{length:z,door:M}=w,{ax:S,az:p,cx:y,cz:k,ox:P,oz:D}=w.frame,q=Vt([P-y*sa,D-k*sa],[S,p]),A=_a.find(J=>Xs(w,J.p)&&Xs(w,J.q)),T=Math.max(((A==null?void 0:A.height)??6)+1.45,7.4),E=.34,R=Math.min(0,..._a.filter(J=>Xs(w,J.p)&&Xs(w,J.q)).map(J=>wt(q,...J.p)[0])),W=Qe+3.88,G=w.windows.map(J=>({...J,height:1.36,rise:.17})),_=G.map(J=>rn(J.at,W,J.width,J.height,J.rise));let L=Qe,C=0;M&&(C=wt(q,...M.at)[0],L=Qe+(M.step??0),_.push(rn(C,L,M.width,M.height,M.rise))),vo(t,q,0,E,ps(R,z,-.02,T),_),Oe(t,q,R,z,-.03,E+.02,T,T+.05);for(const J of G){const[d0,M0,R0]=[J.at-J.width/2,J.at+J.width/2,W+J.height-J.rise];vo(a,q,.11,.16,rn(J.at,W,J.width,J.height,J.rise,.01));for(const[L0,st]of[[d0,J.at-.004],[J.at+.004,M0]])Nc(a,q,L0,st,W+.01,R0+.02,.07,W+.6);r.seed=qi,Oe(r,q,d0-.06,M0+.06,-.03,.1,W-.025,W)}if(G.length===2){const J=(G[0].at+G[1].at)/2,d0=s0(q,J,.015);us(t,d0,W,[[.075,0],[.075,.05],[.058,.08],[.054,1],[.062,1.03],[.062,1.05]],14),Oe(t,q,J-.085,J+.085,-.075,.03,W+1.05,W+1.11)}if(!M)return;const j=G.length===1,U=j?-.12:0,N=M.lanterns.map(J=>C-J);if(j){const J=Math.min(...N)-.2,d0=Math.max(...N)+.2,M0=G[0];vo(t,q,U,0,ps(J,d0,-.02,W-.1),[rn(C,L,M.width,M.height,M.rise)]);for(const[st,v0,J0]of[[-.1,-.03,.1],[-.16,-.1,.06],[-.2,-.16,.03],[-.62,-.56,.07],[-.68,-.62,.035]])vo(t,q,U-J0,.004,ps(J-J0,d0+J0,W+st,W+v0));const R0=M0.width/2,L0=W+M0.height;vo(t,q,-.045,0,ps(M0.at-R0-.13,M0.at+R0+.13,W-.04,L0+.52),[rn(M0.at,W,M0.width,M0.height,M0.rise)]);for(const[st,v0,J0]of[[.1,.15,.05],[.42,.47,.04],[.47,.52,.08],[.52,.57,.12]])vo(t,q,-.045-J0,.004,ps(M0.at-R0-.13-J0,M0.at+R0+.13+J0,L0+st,L0+v0))}M.surround&&vo(t,q,-.04,0,rn(C,Qe,M.width,M.height,M.rise,M.surround),[rn(C,L,M.width,M.height,M.rise)]),M.hood&&[[.05,0],[.09,.05],[.13,.1]].forEach(([J,d0],M0)=>vo(t,q,-.04-J,0,Hf(C,L+M.height+(M.surround??0)+.1+d0,M.hood+M0*.05,M.rise,M0===2?.045:.052)));const B=C-M.width/2,H=C+M.width/2,Y=L+M.height-M.rise,X=.2;if(M.leaves==="louvred"){vo(a,q,X,X+.05,rn(C,L,M.width,M.height,M.rise,.01));for(let J=0;J<4;J++)Nc(a,q,B+M.width*J/4+.003,B+M.width*(J+1)/4-.003,L+.015,Y+.02,X-.04,L+.96);Oe(a,q,B,H,X-.045,X,Y+.02,Y+.06)}else{vo(l,q,X+.06,X+.1,rn(C,L,M.width,M.height,M.rise,.01)),vo(c,q,X,X+.055,rn(C,L,M.width,M.height,M.rise,.01),[ps(B+.08,H-.08,L+.005,Y-.05)]);for(const[J,d0]of[[B+.08,C-.004],[C+.004,H-.08]]){for(const[M0,R0]of[[J,J+.085],[d0-.085,d0]])Oe(c,q,M0,R0,X+.012,X+.06,L+.02,Y-.05);for(const[M0,R0]of[[L+.02,L+.3],[L+.95,L+1.01],[Y-.14,Y-.05]])Oe(c,q,J,d0,X+.016,X+.06,M0,R0)}r.seed=Vc;for(const J of[C-.05,C+.05])Oe(r,q,J-.012,J+.012,X-.03,X+.012,L+.98,L+1.1);for(const J of[-1,1]){const d0=s0(q,J<0?B+.045:H-.045,X-.02),M0=s0(q,J<0?B+.19:H-.19,U-.16),R0=Vt(J<0?d0:M0,J<0?[M0[0]-d0[0],M0[1]-d0[1]]:[d0[0]-M0[0],d0[1]-M0[1]]),L0=Math.hypot(M0[0]-d0[0],M0[1]-d0[1]),st=Vt(s0(R0,L0,0),[-R0.ax,-R0.az]);for(const v0 of[R0,st])Nc(c,v0,0,L0,L+.015,Y-.04,-.04,L+.86);Oe(c,R0,.01,L0-.01,-.005,.005,L+.015,Y-.04)}}if(M.step){const J=M.width/2+.08;Oe(t,q,C-J,C+J,-.34,.02,Qe-.01,L-.03),r.seed=$f,Oe(r,q,C-J-.01,C+J+.01,-.36,X+.05,L-.03,L+.006)}for(const J of N)m(q,J,j&&J>Math.min(...N)-.2?U:0,Qe+1.62);g===0&&us(t,s0(q,z-.03,0),-.02,[[.045,0],[.045,4.3],[.03,4.36],[0,4.38]],10)}function m(w,g,z,M){const S=s0(w,g,z-.115);Oe(t,w,g-.03,g+.03,z-.08,z,M+.06,M+.12),Oe(t,w,g-.045,g+.045,z-.015,z,M-.12,M+.2),us(t,S,M,[[0,-.33],[.022,-.31],[.012,-.275],[.045,-.23],[.085,-.19],[.085,-.17],[.072,-.165],[.072,.15],[.09,.16],[.09,.18],[.06,.235],[.02,.265],[.018,.3],[0,.31]],16),r.seed=Vc;for(let p=0;p<8;p++){const y=(p+.5)*Math.PI/4;r.obox(S[0]+Math.cos(y)*.0705,S[1]+Math.sin(y)*.0705,-Math.sin(y),Math.cos(y),.024,.008,M-.12,M+.1)}}function u(w){const g=Vt(w.at,b2(w.turn??0)),z=Qe,M=(p,y,k)=>{const[P,D]=s0(g,p,y);return new n0(P,z+k,D)},S=(p,y,k,P)=>{const[D,q,A,T]=[p,y,k,P].map(E=>[E.x,E.y,E.z]);r.quad(D,q,A,T),r.quad(T,A,q,D)};if(w.kind==="dining-set"){const p=r1.length/2,y=r1.width/2;r.seed=Of;for(let P=0;P<7;P++)Oe(r,g,-p,p,-y+r1.width*P/7+.004,-y+r1.width*(P+1)/7-.004,z+.715,z+.74);r.seed=Bc;for(const P of[-y+.09,y-.09])Oe(r,g,-p+.05,p-.05,P-.02,P+.02,z+.66,z+.714);for(const P of[-p+.08,p-.08]){Oe(r,g,P-.02,P+.02,-y+.09,y-.09,z+.66,z+.714);for(const D of[-y+.09,y-.09])Oe(r,g,P-.025,P+.025,D-.025,D+.025,z,z+.714)}const k=(w.seats??6)/2;for(const P of[-1,1])for(let D=0;D<k;D++){const q=(D-(k-1)/2)*.6,A=R=>P*(y+.06+R),T=.24,E=[[0,.43],[.4,.4],[.47,.5],[.56,.95]];for(let R=1;R<E.length;R++){const[W,G]=E[R-1],[_,L]=E[R];r.seed=Ri,S(M(q-T+.02,A(W),G),M(q+T-.02,A(W),G),M(q+T-.02,A(_),L),M(q-T+.02,A(_),L)),r.seed=Bc;for(const C of[-T,T])D0(r,M(q+C,A(W),G),M(q+C,A(_),L),.013)}r.seed=Bc,D0(r,M(q-T,A(.56),.95),M(q+T,A(.56),.95),.013);for(const R of[-T,T])D0(r,M(q+R,A(.02),0),M(q+R,A(.03),.64),.014),D0(r,M(q+R,A(.5),0),M(q+R,A(.4),.42),.014),D0(r,M(q+R,A(0),.64),M(q+R,A(.5),.66),.018)}}else if(w.kind==="wrapped-parasol"){r.seed=Gi,Oe(r,g,-.25,.25,-.25,.25,z,z+.09),Oe(r,g,-.21,.21,-.21,.21,z+.09,z+.14),r.seed=Ri;const p=[[.14,.15],[.3,.155],[.8,.165],[1.3,.15],[1.7,.135],[2.05,.115],[2.2,.095],[2.28,.065],[2.31,.004]],y=18,k=([P,D],q)=>Array.from({length:y+1},(A,T)=>{const E=T*2*Math.PI/y,R=D*(1+.1*Math.sin(E*5+q*.5)+.05*Math.sin(E*3-q));return M(Math.cos(E)*R,Math.sin(E)*R,P)});for(let P=1;P<p.length;P++){const D=k(p[P-1],P-1),q=k(p[P],P);for(let A=0;A<y;A++)S(D[A+1],D[A],q[A],q[A+1])}}else if(w.kind==="chiminea"){const p=w.at;r.seed=qi,us(r,p,z,[[.05,.2],[.15,.22],[.215,.32],[.235,.43],[.21,.55],[.14,.64],[.09,.69],[.08,.76],[.085,.88],[.12,.93],[.125,.96],[.1,.965],[.07,.93],[.06,.8]],20),r.seed=Vc;for(let q=0;q<3;q++){const A=q*2*Math.PI/3+.4;D0(r,M(Math.cos(A)*.12,Math.sin(A)*.12,.25),M(Math.cos(A)*.24,Math.sin(A)*.24,0),.016)}const y=rr.find(q=>q.kind==="dining-set").at,k=Math.hypot(y[0]-p[0],y[1]-p[1]),P=[(y[0]-p[0])/k,(y[1]-p[1])/k],D=Vt([p[0]+P[0]*.205,p[1]+P[1]*.205],[-P[1],P[0]]);vo(r,D,-.03,.03,rn(0,z+.3,.2,.22,.09))}}function i(w){r.seed=_i,us(r,w,0,[[.07,0],[.07,.42],[.075,.44]],12),r.seed=Gi,us(r,w,0,[[.06,.44],[.06,.54]],12),r.seed=_i,us(r,w,0,[[.06,.535],[.105,.54],[.1,.6],[.06,.64],[0,.65]],12)}const f=Pt({key:"gateway-lime",surface:`
PS pilotSurface(vec3 wp,vec2 uv,vec3 wn){
  PS s=newPS();
  // Clean white render: only the trowel's slight waves and the brush. Solid noise, so rounded pieces stay smooth.
  float fade=1.-smoothstep(.003,.012,length(fwidth(wp)));
  float wave=fbm3(wp*2.3), trowel=fbm3(wp*vec3(4.1,6.3,4.1)+7.), grit=vnoise(wp*70.);
  s.albedo=vec3(.885,.88,.86)*(.965+.05*wave+.03*trowel);
  if(wn.y<-.5) s.albedo*=.55; // little light reaches under a moulding or an arch
  s.rough=.9-.07*trowel;
  s.height=wave*.008+trowel*.005+grit*.0006*fade;
  return s;
}`}),h=Pt({key:"gateway-stone",surface:`${Tr}
PS pilotSurface(vec3 wp,vec2 uv,vec3 wn){
  PS s=newPS();
  float r,h;
  s.albedo=brokenStone(wp.xz,pfwidth(wp.xz),r,h);
  if(wn.y<.6){ // the broken edge of a tread
    float split=fbm2(vec2(uv.x*7.,wp.y*60.));
    s.albedo=mix(vec3(.17,.14,.11),vec3(.36,.30,.23),split);
    r=.95; h=split*.006;
  }
  s.rough=r; s.height=h;
  return s;
}`}),x=Pt({key:"gateway-pieces",surface:`
PS pilotSurface(vec3 wp,vec2 uv,vec3 wn){
  PS s=newPS();
  float k=floor(vPSeed+.5), n=fbm3(wp*9.), g=vnoise(wp*150.);
  vec3 c=vec3(.23,.062,.045); float r=.62;
  if(k==1.){ c=vec3(.42,.17,.085); r=.88; }
  else if(k==2.){ c=vec3(.76,.71,.60); r=.86; }
  else if(k==3.){ c=vec3(.50,.485,.45)*(.84+.3*fbm2(vec2(uv.x*2.5,uv.y*46.))); r=.8; }
  else if(k==4.){ c=vec3(.83,.83,.81); r=.42; }
  else if(k==5.){ c=vec3(.022,.021,.02); r=.75; }
  else if(k==6.){ c=vec3(.84,.83,.79); r=.88; }
  else if(k==7.){ c=vec3(.03,.055,.045); r=.5; }
  s.albedo=c*(k==4.||k==6. ? .96+.06*n : .82+.32*n+.05*g);
  s.rough=r; s.height=.0004*g;
  return s;
}`}),b=(w,g,z,M=!0)=>{if(!g.idx.length)return;const S=new Ht(g.build(),z);S.name="NP1-"+w,S.castShadow=M,S.receiveShadow=!0,o.add(S)};return b("paving",n,h,!1),b("soil",s,e.soilMound,!1),b("white",t,f),b("shutters",a,e.timberDark),b("doors",c,e.timberDark),b("glass",l,e.glass,!1),b("pieces",r,x),o}const ps=(e,o,t,n)=>[[e,t],[o,t],[o,n],[e,n]],Xs=(e,o)=>{const[t,n]=wt(e.frame,...o);return Math.abs(n)<.05&&t>-.4&&t<e.length+.05};function Zf(e){const o=[],t=e.edges.map((c,l)=>c.kind==="face"&&!e.openings.some(r=>r.edge===l)),n=t.length,s=t.findIndex((c,l)=>c&&!t[(l+n-1)%n]);let a=!1;for(let c=0;c<n;c++){const l=(s+c)%n;if(!t[l]){a=!1;continue}const{a:r,b:d}=yr(e,l);a||o.push([r]),o[o.length-1].push(d),a=!0}return o}const pr=.026,H2=46,ns=H2*pr/2;function Kf(e,o){const t=document.createElement("canvas");t.width=1536,t.height=192;const n=t.getContext("2d");n.fillStyle="#151814",n.fillRect(0,0,1536,192),n.fillStyle="#fff4db",n.textAlign="center",n.font="156px serif";const s=new ra(t);s.colorSpace=Ar;const a=Ja(s,new Mt(.95,.94,.89),"W1-letters"),c=[],l=[],r=[];let d=13.21,v=0;for(const i of"CALLE DE MIGUEL"){if(i===" "){d-=.09;continue}n.fillText(i,(v+.5)*116,149,88),o("ironBlack",d-.04,d+.04,.97,.991,1.976,2.15);for(const[h,x]of[[0,1],[1,1],[0,0],[1,0]])c.push(...pe(jt(d+(.5-h)*.079,.968,2.063+(x-.5)*.167))),l.push((v+h)*116/1536,x);const f=v*4;r.push(f,f+2,f+1,f+2,f+3,f+1),d-=.085,v++}const m=new Fo;m.setAttribute("position",new Se(c,3)),m.setAttribute("uv",new Se(l,2)),m.setAttribute("aSeed",new Se(new Array(c.length/3).fill(0),1)),m.setIndex(r),m.computeVertexNormals(),a.side=No;const u=new Ht(m,a);u.name="W1-sign",u.receiveShadow=!0,e.add(u)}function Jf(e,o,t,n){const s=t("ironBlack"),a=t("ironGreen");function c(d,v,m,u){const i=u/2;o("lanternPane",d-i*.82,d+i*.82,v-i*.82,v+i*.82,m,m+u*1.32);for(const h of[-1,1])for(const x of[-1,1]){const b=jt(d+h*i*.78,v+x*i*.78,m),w=jt(d+h*i,v+x*i,m+u*1.35);D0(s,b,w,.01),D0(s,w,jt(d,v,m+u*1.87),.018)}o("ironBlack",d-i*.86,d+i*.86,v-i*.86,v+i*.86,m-.014,m+.014),o("ironBlack",d-i*1.15,d+i*1.15,v-i*1.15,v+i*1.15,m+u*1.31,m+u*1.36);const f=(h,x,b)=>pe(jt(d+(h===0||h===3?-x:x),v+(h<2?-x:x),m+u*b));for(let h=0;h<4;h++){const x=(h+1)%4;s.quad(f(x,i*1.15,1.36),f(h,i*1.15,1.36),f(h,.018,1.86),f(x,.018,1.86))}D0(s,jt(d,v,m+u*1.72),jt(d,v,m+u*2.07),.035,.012)}function l(d,v,m,u,i){const f=d-m/2,h=d+m/2;o("painted",f-.055,h+.055,v-.19,v+.08,u-.19,u),o("terracotta",f-.05,h+.05,v-.205,v+.12,u,u+.032),o("painted",f-.07,h+.07,v-.18,v+.08,i,i+.085),o("painted",f-.105,h+.105,v-.21,v+.04,i+.085,i+.14);const x=Math.round(m/.109);for(let b=0;b<=x;b++){const w=f+b*m/x;o("ironGreen",w-.009,w+.009,v-.169,v-.15,u+.03,i)}for(const b of[u+.08,u+.48,u+.56,i-.55,i-.47,i-.04]){o("ironGreen",f-.012,h+.012,v-.178,v-.153,b,b+.021);for(const w of[f,h])o("ironGreen",w-.011,w+.011,v-.16,v+.06,b,b+.021)}}n.forEach(({s:d,face:v,width:m,sill:u,head:i},f)=>{if(f)for(const x of[-1,1]){const b=d+x*m*.25;o("timberBench",b-m*.245,b+m*.245,v+.077,v+.122,u,i);for(const w of[-1,1]){const g=b+w*(m*.25-.032);o("timberDark",g-.029,g+.029,v+.047,v+.079,u,i)}for(let w=u+.09;w<i-.05;w+=.055)o("timberDark",b-m*.25+.061,b+m*.25-.061,v+.064,v+.08,w,w+.043)}if(!f){o("timberBench",d-.405,d+.405,v+.092,v+.122,u,i),o("timber",d-.322,d+.322,v+.07,v+.092,u+.092,i-.1),o("timberBench",d-.295,d+.295,v+.062,v+.07,u+.123,i-.128);for(const b of[-1,1]){const w=d+b*.37;o("timberDark",w-.036,w+.036,v+.035,v+.1,u,i)}for(let b=0;b<48;b++){const w=d-.48+b*.02;o("painted",w,w+.02,v-.064,v+.014,u-.15-.045*Math.sin(Math.PI*(b%12)/12),u)}o("terracotta",d-.5,d+.5,v-.052,v+.119,u-.044,u+.011);for(const b of[-1,1]){const w=d+b*(m/2+.055);o("painted",w-.055,w+.055,v-.047,v+.02,u-.14,i+.043)}const x=[[d-ns,i]];for(let b=0;b<H2;b++){const w=b*pr-ns,g=d+((b+1)*pr-ns),z=2.59+.122*Math.cos(5.1*w);x.push([d+w,z],[g,z]),o("painted",d+w,g,.804,1.32,z-.006,z+.065),o("coping",d+w,g,.846,.99,z-.043,z-.005)}x.push([d+ns,i]),vo(t("stucco"),As,.985,1.26,x);return}o("stucco",d-m/2,d+m/2,v,v+.047,u,u+.49),o("stucco",d-m/2,d+m/2,v,v+.047,i-.23,i),o("terracotta",d-m/2,d+m/2,v-.02,v+.06,u+.49,u+.515),o("stucco",d-m/2-.035,d+m/2+.035,v-.148,v+.005,0,u-.19),o("painted",d-m/2-.05,d+m/2+.05,v-.175,v-.14,0,.756),l(d,v,m,u,i),o("timberDark",d-.48,d+.48,v-.011,v+.025,4.18,5.54),l(d,v,.96,4.18,5.54);const h=d+.99;o("ironBlack",h-.05,h+.05,v-.045,v+.02,2.42,2.86),D0(s,jt(h,v,2.56),jt(h,v-.45,2.56),.017);for(let x=0;x<22;x++){const b=w=>jt(h,v-.22+.17*Math.cos(w),2.44+.12*Math.sin(w));D0(s,b(x*.237),b((x+1)*.237),.008)}for(const x of[.093,.303]){const b=w=>jt(h,v-x+.072*Math.cos(w)*(1-w/10),2.485+.067*Math.sin(w)*(1-w/10));for(let w=0;w<20;w++)D0(s,b(.3*w),b(.3*(w+1)),.006)}c(h,v-.44,2.565,.225)}),Kf(e,o);for(const[d,v,m]of[[15.42,19.72,1.13],[19.72,25.65,.97]]){o("painted",d,v,m-.032,m,3.52,3.6),o("stucco",d,v,m-.12,1.93,6.23,6.36),o("coping",d,v,m-.19,m-.12,6.29,6.36);const u=Math.ceil((v-d)/.166);for(let i=0;i<u;i++){const f=d+(i+.5)*(v-d)/u;D0(t("roof"),jt(f,m-.2,6.39),jt(f,1.95,6.54),.083,.071,10)}}D0(t("painted"),jt(19.63,1.046,.59),jt(19.63,1.046,6.28),.044);for(const d of[.84,3.48,5.92])o("ironGreen",19.6,19.66,1.05,1.15,d,d+.029),D0(a,jt(19.63,1.046,d),jt(19.63,1.046,d+.029),.05,.05,10);for(let d=0;d<30;d++){const v=-1.93+d*.031,m=2.02+.14*Math.sin(d*Math.PI/30);o("stucco",8.84,9.16,v,v+.031,1.97,m),o("painted",8.8,9.2,v,v+.031,m-.01,m+.042)}o("painted",9.15,9.39,-1.66,-1.3,1.27,1.73),o("ironGreen",9.16,9.395,-1.665,-1.295,1.73,1.86),o("ironBlack",9.395,9.4,-1.625,-1.335,1.738,1.811),o("ironGreen",9.16,9.44,-1.68,-1.28,1.856,1.89),D0(a,jt(9.58,-1.88,1.05),jt(9.58,-1.88,3.58),.057,.034,10),D0(a,jt(9.58,-1.88,1.05),jt(9.58,-1.88,1.37),.14,.07,10),c(9.58,-1.88,3.57,.29);for(let d=0;d<=30;d++){const v=-.905+d*.0314;o("steel",10.046,10.152,v,v+.006,.577,.581)}for(let d=0;d<3;d++)for(let v=0;v<2;v++)o("ironBlack",10.11+d*.06,10.14+d*.06,-1.26+.11*v,-1.17+.11*v,.578,.581);function r(d,v,m,u,i,f){const h=(w,g)=>pe(jt(w,g,o1(w)+f)),x=[h(v,u),h(v,i),h(m,i),h(m,u)];t(d).quad(x[0],x[1],x[2],x[3]);const b=f<=.005?f+.001:f-.0049;for(let w=0;w<4;w++){const g=x[w],z=x[(w+1)%4];t(d).quad([g[0],g[1]-b,g[2]],[z[0],z[1]-b,z[2]],z,g)}}r("ironBlack",8.51,8.89,-.514,-.124,.003),r("pot",8.52,8.88,-.503,-.137,.005);for(let d=0;d<19;d++)r("terracotta",8.535+.018*d,8.539+.018*d,-.49,-.15,.006);r("ironBlack",8.69,8.71,-.33,-.31,.008);for(const[d,v,m,u]of[[13.35,.36,.41,.41],[28.24,.36,.308,.51],[28.6,.36,.308,.51],[29.14,.36,.19,.36]]){const i=v-u/2,f=v+u/2,h=d-m/2,x=d+m/2;if(r("ironBlack",h,x,i,f,.003),r(d<15?"coping":"ironGreen",h+.012,x-.012,i+.012,f-.012,.005),d>15){for(let b=i+.025;b<f-.018;b+=.016)r("ironBlack",h+.018,x-.018,b,b+.005,.0065);if(d<29)for(let b=h+.025;b<x-.018;b+=.022)r("ironBlack",b,b+.004,i+.018,f-.018,.0075);for(const b of[-.019,.019])r("ironBlack",d-.01,d+.01,v+b-.015,v+b+.015,.009)}else r("ironBlack",d-.013,d+.013,v-.011,v+.011,.007)}}const Wi=[{s:14.25,face:.99,width:.84,sill:1.42,head:2.46},{s:17.48,face:1.13,width:1.33,sill:1.13,head:2.86},{s:22.83,face:.97,width:1.18,sill:1.13,head:2.86}];function Qf(e,o){const t=new co;t.name="W1";const n=new Map;function s(f){return n.has(f)||n.set(f,new It),n.get(f)}const a=(f,h,x)=>{const[b,w]=f===lc?Er(h):se(f,h);return[b,x,w]},c=(f,h,x,b,w,g,z)=>{if(f==="coping"){po(s(f),[a(h,b,z),a(h,w,z),a(x,w,z),a(x,b,z)],z-g);return}const[M,S]=se((h+x)/2,(b+w)/2);g>0&&s(f).quad(a(h,b,g),a(x,b,g),a(x,w,g),a(h,w,g)),s(f).obox(M,S,As.ax,As.az,x-h,w-b,g,z)};function l(f,h,x,b=!0){const w=new Ht(h.build(),x);w.name=f,w.receiveShadow=!0,w.castShadow=b,t.add(w)}const r=new It;for(let f=1;f<f1.length;f++){const[h,x]=f1[f-1],[b,w]=f1[f],g=f===4?1.12:1.03;r.quad(a(h,-g,x),a(h,g,x),a(b,g,w),a(b,-g,w));for(const z of[-1,1]){if(z<0&&h===10.1)continue;const M=g*z,S=[a(h,M,0),a(b,M,0),a(b,M,w),a(h,M,x)];z<0&&S.reverse(),s("stucco").quad(S[0],S[1],S[2],S[3])}}const d=s("stucco");r.quad(a(10.1,-1.5,.57),a(10.1,-1.03,.57),a(11.5,-1.03,.57),a(11.5,-1.5,.57)),d.quad(a(11.5,-1.5,0),a(10.1,-1.5,0),a(10.1,-1.5,.57),a(11.5,-1.5,.57));function v(f,h,x,b){d.quad(a(f,h,0),a(f,x,0),a(f,x,b),a(f,h,b))}v(2,-1.03,1.03,.85),v(11.5,-1.12,-1.5,.57),v(11.5,1.03,1.12,.57),l("W1-paving",r,o,!1),c("stucco",6.4,10.09,1,1.1,0,.98),c("lawn",6.4,9.99,1.1,2.22,0,.938),c("painted",9.99,10.09,1.1,2.22,0,.98),c("stucco",6.4,9.12,-2.38,-1.01,0,1.05),c("stucco",9.12,10.1,-1.11,-1.01,0,1.055),c("stucco",10,10.1,-2.38,-1.11,0,1.055),c("lawn",9.12,10,-2.38,-1.11,0,1.018),c("coping",9.4,9.76,-2.06,-1.7,1.014,1.054),c("stucco",6.4,9.12,-2.38,-1.01,1.05,1.38),c("soil",6.46,9.04,-2.32,-1.09,1.38,1.391),c("stucco",8.84,9.16,-1.93,-1.01,1.38,1.98),c("stucco",9.12,9.16,-1.93,-1.11,1.017,1.38);for(const f of[-1,1]){const h=f<0?-1.08:.99,x=h+.09,b=s("painted"),w=o1(2)+.023,g=o1(6.4)+.023;b.quad(a(2,h,w),a(2,x,w),a(6.4,x,g),a(6.4,h,g));for(const[z,M,S]of[[2,6.4,x],[6.4,2,h]])b.quad(a(z,S,0),a(M,S,0),a(M,S,o1(M)+.023),a(z,S,o1(z)+.023));b.quad(a(2,h,0),a(2,x,0),a(2,x,w),a(2,h,w)),b.quad(a(6.4,x,0),a(6.4,h,0),a(6.4,h,g),a(6.4,x,g))}c("ironBlack",10.045,10.155,-.91,.045,.565,.578),c("terracotta",10.102,10.29,-1.28,-1.04,.53,.578),c("stucco",11.5,13.5,-2.11,-1.89,0,2.3),c("stucco",11.5,11.7,-3.12,-2.11,0,2.3);const m=(f,h,x,b)=>({left:se(f,h),right:se(f,x),base:0,top:b});Fs(s("painted"),[m(11.5,-.99,-.91,.707),m(24.95,-.99,-.91,.707),m(25.78,-.878,-.758,.8)]),Fs(s("soil"),[m(11.5,-1.9,-.94,.69),m(24.95,-1.9,-.94,.69),m(25.78,-1.9,-.82,.69),m(29.65,-1.9,-.82,.69)]),c("painted",11.49,11.6,-1.89,-.99,0,.707),c("coping",11.46,11.76,-3.15,-1.855,2.3,2.35),c("coping",11.76,13.5,-2.14,-1.855,2.3,2.35),c("coping",11.49,11.75,.96,3.31,2.49,2.535),c("coping",11.75,13.652,.96,1.29,2.49,2.535),c("coping",14.848,15.42,.96,1.29,2.49,2.535);function u(f,h,x,b){const{s:w,face:g,width:z,sill:M,head:S}=Wi[f],p=w-z/2,y=w+z/2,k=f===0?1.26:1.91;f===0?vo(s("stucco"),As,g,k,[[h,0],[x,0],[x,b],[w+ns,b],[w+ns,S],[y,S],[y,M],[p,M],[p,S],[w-ns,S],[w-ns,b],[h,b]]):vo(s("stucco"),As,g,k,[[h,0],[x,0],[x,b],[h,b]],[[[p,M],[y,M],[y,S],[p,S]]]),c("timberDark",p,y,g+.12,g+.18,M,S),f&&c("painted",h,x,g-.05,g,0,.81)}u(0,11.52,15.42,2.49),u(1,15.42,19.72,6.26),u(2,19.72,25.65,6.26),c("stucco",11.52,11.72,1.26,3.28,0,2.49);const i=new Ht(new Po(.48,1.05,es.soil,20),e.soilMound);i.name="W1-Musa-bed",i.position.set(es.x,es.soil/2,es.z),i.receiveShadow=!0,t.add(i),Jf(t,c,s,Wi),t.userData.dispose=()=>{t.removeFromParent(),t.traverse(f=>{var h;f instanceof Ht&&(f.geometry.dispose(),(f.name.startsWith("banana-")||f.name==="W1-sign")&&((h=f.material.map)==null||h.dispose(),f.material.dispose()))})};for(const[f,h]of n)l("W1-"+f,h,e[f]);return t}const xs=.051;function td(e){const o=new co;o.name="Eva-steps",o.position.set(jo.ox,0,jo.oz),o.rotation.y=Math.atan2(-jo.az,jo.ax);const t=new It,n=new It,[s,a]=ce.across;ce.risers.forEach((r,d)=>{const v=ce.risers[d+1]??ce.end,m=.5*(d+1)/ce.risers.length,u=m-xs;t.box(r,0,s,v,u,a),n.box(r,u,s,r+xs,m,a),n.quad([r+xs,u,s],[r+xs,m,s],[v,m,s],[v,u,s]),n.quad([v,u,a],[v,m,a],[r+xs,m,a],[r+xs,u,a]),n.quad([v,u,s],[v,m,s],[v,m,a],[v,u,a])});function c(r,d,v){const m=(h,x)=>t.vertex([h,x,r],[0,0,v],h,x),u=m(0,0),i=m(d,0),f=m(d,.5*d/ce.end);t.tri(u,v>0?i:f,v>0?f:i)}c(-.64,ce.end,-1),c(s,ce.risers[0],1);for(const[r,d]of[[-1.05,-.64],[a,1.05]])t.quad([ce.end,0,r],[ce.end,0,d],[ce.end,.5,d],[ce.end,.5,r]);const l=Pt({key:"eva-stone",surface:`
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
}`});for(const r of[new Ht(t.build(),e.painted),new Ht(n.build(),l)])r.name=r.material===l?"Eva-stone":"Eva-risers",r.castShadow=r.receiveShadow=!0,o.add(r);return o}const nc=tr.regions.filter(e=>e.kind==="lawn").map(e=>e.ring),ed="elena-south-lawn-west-wall",bs=(e,o)=>Vt(e,[o[0]-e[0],o[1]-e[1]]),Wa=(e,o)=>Math.hypot(o[0]-e[0],o[1]-e[1]);function $n(e){return(o,t,n,s,a,c,l)=>{const[r,d]=s0(e,(t+n)/2,(s+a)/2);o.obox(r,d,e.ax,e.az,Math.abs(n-t),Math.abs(a-s),c,l)}}function Hc(e,o,t,n){for(let s=1;s<o.length;s++){const a=o[s-1],c=o[s];$n(bs(a,c))(e,-.012,Wa(a,c)+.012,-t/2,t/2,0,n)}}function $c(e,o,t,n,s=!1,a=!1,c){const l=t/2,r=Math.min(.02,l*.68),d=o.map(([i,f])=>new Ge(i,f)),v=[],m=(i,f,h=0)=>{const x=[];c!==void 0&&(h=Math.max(h,c-n));const b=(w,g,z,M)=>x.push(e.vertex([i.x-f.y*w,g>0?g+h:0,i.y+f.x*w],[-f.y*z,M,f.x*z],w,g));b(-l,0,-1,0);for(const w of[-1,1])for(let g=0;g<=5;g++){const z=(w<0?g:5-g)*Math.PI/10;b(w*(l-r+r*Math.cos(z)),n-r+r*Math.sin(z),w*Math.cos(z),Math.sin(z))}b(l,0,1,0),v.push(x)},u=d.length;d.forEach((i,f)=>{const h=i.clone().sub(d[(f+u-1)%u]).normalize(),x=d[(f+1)%u].clone().sub(i).normalize();if(!s&&(f===0||f===u-1)){if(m(i,f===0?x:h,a&&f===0?te:0),a&&f===0){const M=wt(Ot,i.x,i.y)[0],S=x.x*Ot.ax+x.y*Ot.az;m(i.clone().addScaledVector(x,(fo-M)/S),x,te)}return}const b=Math.atan2(h.cross(x),h.dot(x));if(Math.abs(b)<.001){m(i,x);return}const w=l+.006,g=i.clone().addScaledVector(h,-w*Math.tan(Math.abs(b)/2)),z=g.clone().addScaledVector(new Ge(-h.y,h.x),Math.sign(b)*w);for(let M=0;M<=10;M++){const S=b*M/10,p=g.clone().rotateAround(z,S),y=a&&f===1?te*wt(Ot,p.x,p.y)[0]/fo:0;m(p,new Ge(Math.cos(h.angle()+S),Math.sin(h.angle()+S)),y)}}),s&&v.push(v[0]);for(let i=1;i<v.length;i++){const f=v[i-1],h=v[i];for(let x=1;x<f.length;x++)e.tri(f[x-1],f[x],h[x]),e.tri(f[x-1],h[x],h[x-1])}if(!s)for(const i of[v[0].slice().reverse(),v[v.length-1]]){const f=i.map(b=>e.pos.slice(b*3,b*3+3)),h=new n0().subVectors(new n0(...f[1]),new n0(...f[0])).cross(new n0().subVectors(new n0(...f[f.length-1]),new n0(...f[0]))).normalize(),x=f.map(b=>e.vertex(b,[h.x,h.y,h.z],0,b[1]));for(let b=2;b<x.length;b++)e.tri(x[0],x[b-1],x[b])}}function od(e){const{s:o,o:t}=ts.lamp,n=(a,c)=>s0(Ve,o+a,t+c),s=(a,c,l=16,r=[0,0])=>{const d=c.map(([m,u])=>Array.from({length:l},(i,f)=>{const h=.081+(m-2.802)*.045/.333,x=(f+.5)*2*Math.PI/l,b=l===4?Math.SQRT2:1,[w,g]=n(u*b*Math.cos(x)+r[0]*h,u*b*Math.sin(x)+r[1]*h);return[w,m,g]})),v=(m,u)=>a.horizontal(d[m].map(([i,,f])=>[i,f]),c[m][0],u);v(0,!1);for(let m=1;m<d.length;m++)for(let u=0;u<l;u++){const i=(u+1)%l;a.quad(d[m-1][u],d[m][u],d[m][i],d[m-1][i])}v(d.length-1,!0)};s(e.ironG,[[.09,.081],[.149,.081],[.158,.074],[.165,.069],[.234,.064],[.25,.072],[.267,.072],[.282,.054],[.421,.047],[.435,.053],[.457,.053],[.473,.037],[2.58,.033],[2.59,.039],[2.61,.039],[2.618,.032],[2.67,.034],[2.69,.055],[2.715,.058],[2.727,.047],[2.741,.05],[2.768,.086]]),s(e.ironB,[[2.765,.072],[2.777,.098],[2.796,.098],[2.803,.089]],4),s(e.glass,[[2.802,.081],[3.135,.126]],4);for(const a of[-1,1])for(const c of[-1,1])s(e.ironB,[[2.797,.008],[3.14,.009]],4,[a,c]);s(e.ironB,[[3.134,.144],[3.147,.15],[3.159,.15],[3.17,.136],[3.183,.117],[3.26,.035],[3.272,.027]],4),s(e.ironB,[[3.269,.025],[3.286,.025],[3.293,.013],[3.305,.021],[3.323,.016],[3.345,.003]],12)}function nd(e,o,t,n,s){const a=new It;for(const v0 of nc)a.horizontal(v0,.098);const c=new Ht(a.build(),o.lawn);c.name="elena-junction-lawns",c.receiveShadow=!0,t.add(c);const l=new It;for(const v0 of tr.borders){const J0=v0.id==="cervantes-elena-lawn-1-curb",lt=J0?[nc[0][3],...v0.points]:v0.points;$c(l,lt,.106,.145,!1,J0)}const r=tr.regions.find(v0=>v0.id==="cervantes-lawn-door-path");e.terra.horizontal(r.ring,.006);for(const v0 of Cs.planters)$c(l,v0.ring,v0.wall,v0.height,!0);const d=Vt(Ce.origin,Ce.along),v=Ce.steps[0],[m,u]=wt(Ot,...s0(d,v.width/2+.07,v.back)),i=.235,f=(Ce.bed.height-i)*fo/te;$c(l,[[5.02,.85],[f,.85],[m,.85],[m,u]].map(([v0,J0])=>s0(Ot,v0,J0)),.14,i,!1,!0,Ce.bed.height);const x=new Ht(l.build(),o.lawnLime);x.name="elena-lawn-lime",x.receiveShadow=x.castShadow=!0,t.add(x);const b=(v0,J0,lt,q0,b0)=>{const ht=$n(v0),X0=J0-lt/2,C0=J0+lt/2,Q0=Math.sign(b0);for(let F0=0;F0<10;F0++){const $=X0+lt*F0/10;ht(e.timberDark,$,$+lt/10-.004,b0,b0+Q0*.033,.07,q0)}for(const F0 of[X0-.09,C0])ht(e.painted,F0,F0+.09,b0,b0+Q0*.085,0,q0+.12);ht(e.painted,X0-.1,C0+.1,b0,b0+Q0*.12,q0,q0+.12),ht(e.terra,X0-.04,C0+.04,b0,b0+Q0*.2,0,.1),ht(e.ironB,C0-.17,C0-.08,b0+Q0*.03,b0+Q0*.094,1,1.046)};for(const v0 of Fa.walls.filter(J0=>J0.id.startsWith("elena-south-")))for(let J0=1;J0<v0.points.length;J0++){const lt=v0.points[J0-1],q0=v0.points[J0],b0=bs(lt,q0),ht=Wa(lt,q0),X0=v0.thickness/2,C0=$n(b0),Q0=v0.id==="elena-south-mouth-patio-wall"&&J0===1,F0=Q0?.765:0,$=Q0?.142:0;if(Q0&&C0(e.painted,0,ht,-X0,X0,0,$),C0(e.painted,F0,ht,-X0,X0,$,v0.height),C0(e.painted,F0-.025,ht+.025,-X0-.03,X0+.03,v0.height,v0.height+.065),Q0){const Z=X0+.03;e.painted.horizontal([s0(b0,F0-.025,-Z),s0(b0,ht+.025,-Z),s0(b0,ht+.025,Z),s0(b0,F0-.025,Z)],v0.height,!1)}for(const Z of v0.doors){const[Q]=wt(b0,Z.at[0],Z.at[1]);Q>0&&Q<ht&&b(b0,Q,Z.width,Z.height,-X0)}for(const Z of ts.climbers.filter(Q=>Q.wall===v0.id&&Q.segment===J0-1)){const Q=Z.side==="west"?1:-1;s.push({p:s0(b0,Z.from,Q*X0),q:s0(b0,Z.to,Q*X0),n:[Q*b0.cx,Q*b0.cz],top:Z.height+.24,base:Z.height*.46})}if(v0.id===ed&&J0===1){const Z=ts.sign;[...Z.plaques].reverse().forEach((Q,o0)=>{const[g0,K]=s0(b0,Z.from+Z.plaqueWidth/2+o0*(Z.plaqueWidth+Z.gap),-X0);n.push({x:g0,z:K,y:Z.y,nx:-b0.cx,nz:-b0.cz,text:Q,w:Z.plaqueWidth,h:Z.plaqueHeight,darkTiles:!0})})}}for(const v0 of ts.facade){const J0=$n(bs(v0.face[0],v0.face[1]));for(const lt of v0.boxes)J0(e.painted,lt.along[0],lt.along[1],-lt.out[1],-lt.out[0],lt.y[0],lt.y[1])}const w=Cs.planters.find(v0=>v0.id==="elena-south-east-bed-mouth");e.coir.horizontal(w.ring,.108),od(e);const{wall:g,pergola:z,steps:M}=kn,[S,p]=g.points,y=bs(S,p);Hc(e.painted,g.points,g.thickness,g.height),Hc(e.painted,g.points,g.thickness+.05,.14),b(y,g.door.along,g.door.width,g.door.height,g.thickness/2);const[k,P]=z.points,D=bs(k,P),q=Wa(k,P),A=$n(D),T=z.depth/2,E=z.width/2;for(const v0 of[0,q])A(e.ironG,v0-E/2,v0+E/2,-.05,.05,0,z.height),A(e.ironG,v0-E,v0+E,-.08,.08,0,.18),A(e.painted,v0-E,v0+E,-T,T,z.height-.1,z.height+.04);const R=new Jn;R.moveTo(-.1,0),R.quadraticCurveTo(q/2,.36,q+.1,0),R.lineTo(q+.1,.13),R.quadraticCurveTo(q/2,.49,-.1,.13),R.closePath();const W=new ys(R,{depth:.094,bevelEnabled:!1,curveSegments:24});W.rotateY(-Math.atan2(D.az,D.ax));for(const v0 of[-T,0,T-.094]){const J0=new Ht(W,o.painted),[lt,q0]=s0(D,0,v0);J0.position.set(lt,z.height,q0),J0.castShadow=J0.receiveShadow=!0,t.add(J0)}for(let v0=0;v0<=12;v0++){const J0=v0/12,lt=z.height+.105+.18*(1-(2*J0-1)**2);A(e.timberDark,J0*q-.022,J0*q+.022,-T-.06,T+.06,lt,lt+.05)}const G=e1.planter,_=mr;Hc(e.painted,[..._,_[0]],G.wall,G.height),e.coir.horizontal(_,G.height-.025);const L=$n(fa);L(e.painted,0,M.risers[0],-.41,.41,-.04,.005),M.risers.forEach((v0,J0)=>{const lt=M.risers[J0+1]??M.end,q0=Rn*(J0+1)/M.count;L(e.painted,v0,lt,-.41,.41,0,q0),L(e.terra,v0+.065,lt,-.39,.39,q0,q0+.004)});const C=$n(jo),j=In.gatewayAlong,U=In.opening/2,N=.51+In.height;for(const v0 of[-1,1]){C(e.painted,j-.15,j+.15,v0*U,v0*(U+In.pierWidth),0,N);for(let J0=0;J0<=9;J0++){const lt=j-.95+J0*.09;C(e.ironG,lt-.01,lt+.01,v0*.816,v0*.842,.54,N-.08)}for(const J0 of[.54,.73,1.52,N-.3,N-.1])C(e.ironG,j-.97,j-.12,v0*.807,v0*.85,J0,J0+.03)}C(e.painted,j-.15,j+.15,-U-In.pierWidth,U+In.pierWidth,N,N+In.headHeight),C(e.painted,j-.2,j+.2,-U-.33,U+.33,N+In.headHeight,N+In.headHeight+.07);const B=e1.gateway,[H,Y]=B.points,X=bs(H,Y),J=$n(X),d0=bs(e1.lane.from,e1.lane.to),M0=-wt(d0,...H)[1]/(X.ax*d0.cx+X.az*d0.cz),[R0,L0]=B.opening.map(v0=>M0+v0),st=B.pier;J(e.painted,0,R0,-.125,.125,0,B.height),J(e.painted,L0,Wa(H,Y),-.125,.125,0,B.height);for(const v0 of[R0-st.width,L0])J(e.painted,v0,v0+st.width,-.37/2,st.depth/2,0,st.height);J(e.painted,R0,L0,-.125,.125,B.height,st.height),J(e.painted,R0-.46,L0+.46,-.23,.23,st.height,st.height+.1);for(let v0=0;v0<14;v0++)J(e.ironB,L0-.042,L0,.11+v0*.106,.126+v0*.106,.05,1.95);for(const v0 of[.05,.88,1.92])J(e.ironB,L0-.046,L0,.11,1.51,v0,v0+.04)}const mr=[...e1.planter.ring,...kn.cap.ring.slice(1,-1).reverse()];function sd(e){const o=Lt+.3,t=Lt+aa+.12,n=js/2+.04;for(const{side:s,bays:a}of M1){const c=(l,r,d,v,m,u,i)=>{const[f,h]=s0(kt,(r+d)/2,s*(v+m)/2);l.obox(f,h,kt.ax,kt.az,d-r,m-v,u,i),u>0&&l.horizontal(ke(kt,r,d,s*v,s*m),u,!1)};for(const l of a)c(e.stucco,l-n-.005,l+n+.005,o-.005,t+.005,Ln-.005,5.8),c(e.stucco,l-n-.005,l+n+.005,t-.06,t+.005,0,Ln);c(e.stucco,.003,1.02,o-.005,Lt+1.005,Ln-.005,5.76),c(e.painted,-.32,.035,Lt-.115,o+.018,0,.74),c(e.painted,-.33,.048,Lt-.126,o+.028,.74,.776)}}const Ci=["reference/photos/02-pool-from-upper-floor-2020-12.png"],Oc=["IMG_2193.jpg","IMG_2194.jpg","IMG_2195.jpg"],ad=[{id:"middle-pool-south-west-fronts",from:[-124.08,106.29],to:[-112.53,99.32],openings:[{u:2.55,width:1.8,y:.06,top:2.3,kind:"shutters"},{u:2.58,width:.9,y:3.95,top:5.35,kind:"shutters"},{u:6.88,width:1.88,y:.06,top:2.33,kind:"door",hood:!0},{u:6.95,width:.94,y:3.85,top:5.25,kind:"window"},{u:10.4,width:.92,y:.06,top:2.25,kind:"shutters"},{u:12.25,width:.92,y:.06,top:2.25,kind:"shutters"},{u:10.7,width:.95,y:3.02,top:5.2,kind:"shutters"},{u:12.05,width:.95,y:3.02,top:5.2,kind:"shutters"}],lamps:[[5.4,1.85],[8.35,1.85]],bay:{from:1.2,to:4.05,top:3.9},balcony:{from:8.85,to:13.4,floor:3,depth:1.38},confidence:"photographed",evidence:Ci},{id:"middle-pool-south-east-front",from:[-112.53,99.32],to:[-105.42,95.06],openings:[{u:2.7,width:1.15,y:.06,top:2.3,kind:"shutters"},{u:2.2,width:1,y:3.8,top:5.15,kind:"shutters"},{u:6.2,width:1.15,y:.06,top:2.3,kind:"shutters"},{u:6.2,width:1,y:3.8,top:5.15,kind:"shutters"}],lamps:[],confidence:"estimated",evidence:Ci},{id:"middle-pool-east-front-gate-bay",from:[-113.25,84.44],to:[-112.56,85.77],openings:[{u:.72,width:.95,y:.06,top:2.2,kind:"door"}],lamps:[],confidence:"estimated",evidence:Oc},{id:"middle-pool-east-front-first-bay",from:[-112.91,86],to:[-111.69,87.91],openings:[{u:1.13,width:1.6,y:.06,top:2.35,kind:"shutters"},{u:1.13,width:1,y:3.2,top:5.1,kind:"shutters",rail:!0}],lamps:[[.14,1.85],[2.13,1.85]],confidence:"estimated",evidence:Oc},{id:"middle-pool-east-front-second-bay",from:[-111.1,89.06],to:[-109.83,91.09],openings:[{u:1.2,width:1.6,y:.06,top:2.35,kind:"shutters"},{u:1.2,width:1,y:3.2,top:5.1,kind:"shutters",rail:!0}],lamps:[[.16,1.85],[2.24,1.85]],confidence:"inferred",evidence:Oc}],cd=[[-116.64,101.87],[-117.36,100.62],[-113.19,98.2],[-112.53,99.32]];function rd(e,o){const t=(n,[s,a])=>{const c=n.to[0]-n.from[0],l=n.to[1]-n.from[1],r=Math.hypot(c,l),d=((s-n.from[0])*c+(a-n.from[1])*l)/r;return d>-.05&&d<r+.05&&Math.abs((s-n.from[0])*l-(a-n.from[1])*c)/r<.12};return ad.find(n=>t(n,e)&&t(n,o))}function id(e,o,t,n){const s=Math.hypot(t.to[0]-t.from[0],t.to[1]-t.from[1]),a=[(t.to[0]-t.from[0])/s,(t.to[1]-t.from[1])/s],c=a[0]*o.d[0]+a[1]*o.d[1]>0,l=(t.from[0]-o.p[0])*o.d[0]+(t.from[1]-o.p[1])*o.d[1],r=f=>l+(c?f:-f),d=(f,h,x)=>[o.p[0]+o.d[0]*f+o.n[0]*h,x,o.p[1]+o.d[1]*f+o.n[1]*h],v=(f,h,x,b,w,g,z)=>{const[M,,S]=d((h+x)/2,(b+w)/2,0);f.obox(M,S,o.d[0],o.d[1],Math.abs(x-h),Math.abs(w-b),g,z)},m=(f,h,x,b=[])=>{const w=f.vertexCount,g=[h,...b].flat(),z=[o.n[0],0,o.n[1]];for(const[S,p]of g)f.vertex(d(S,x,p),z,S,p);const M=S=>S.map(([p,y])=>new Ge(p,y));for(const[S,p,y]of ds.triangulateShape(M(h),b.map(M))){const[k,P,D]=[g[S],g[p],g[y]];(P[0]-k[0])*(D[1]-k[1])-(P[1]-k[1])*(D[0]-k[0])>0?f.tri(w+S,w+y,w+p):f.tri(w+S,w+p,w+y)}},u=f=>Math.min(.24,f*.16),i=(f,h=0)=>{const x=r(f.u),b=f.width/2+h,w=u(f.width),g=[[x-b,f.y],[x+b,f.y]];for(let z=0;z<=14;z++){const M=1-z/7;g.push([x+M*b,f.top+h-w*M*M])}return g};m(e.stucco,[[0,-.02],[o.len,-.02],[o.len,o.H],[0,o.H]],0,t.openings.map(f=>i(f)));for(const f of t.openings){const h=i(f),x=r(f.u),b=f.width/2,w=u(f.width);h.forEach(([M,S],p)=>{const[y,k]=h[(p+1)%h.length],P=[d(M,0,S),d(y,0,k),d(y,-.17,k),d(M,-.17,S)];e.painted.quad(P[0],P[1],P[2],P[3]),e.painted.quad(P[3],P[2],P[1],P[0])}),m(f.kind==="window"?e.glass:e.timberDark,h,-.17+.01);const g=M=>f.top-w*((M-x)/b)**2,z=-.17+.02;if(f.kind==="window"){v(e.timberDark,x-.03,x+.03,z,z+.03,f.y,f.top-.01);for(const M of[.28,.54,.8])v(e.timberDark,x-b,x+b,z,z+.025,f.y+(f.top-f.y)*M,f.y+(f.top-f.y)*M+.03);for(const M of[-1,1])v(e.timberDark,x+M*(b+.02)-.02,x+M*(b+.02)+.02,0,.42,f.y+.02,f.top-w),v(e.timberDark,x+M*(b-.03)-.03,x+M*(b-.03)+.03,z,z+.04,f.y,f.top-w);v(e.timberDark,x-b-.05,x+b+.05,0,.09,f.y-.06,f.y)}else{const M=f.width>1.4?4:2,S=f.width/M;for(let p=0;p<M;p++){const y=x-b+p*S+.012,k=y+S-.024,P=Math.min(g(y),g(k))-.03;for(const[D,q]of[[y,y+.055],[k-.055,k]])v(e.timber,D,q,z,z+.04,f.y+.02,P);for(const D of[f.y+.02,f.y+(P-f.y)*.46,P-.08])v(e.timber,y,k,z,z+.038,D,D+.08);if(f.kind==="door")for(const[D,q]of[[.12,.44],[.55,.94]])v(e.timber,y+.1,k-.1,z,z+.03,f.y+(P-f.y)*D,f.y+(P-f.y)*q);else for(let D=f.y+.13;D<P-.09;D+=.058)v(e.timber,y+.05,k-.05,z+.004,z+.03,D,D+.036)}f.y<.3&&v(e.timberDark,x+.03,x+.06,z+.04,z+.08,1.02,1.12),f.y<.3?v(e.terra,x-b,x+b,-.17,.02,0,f.y+.005):v(e.painted,x-b-.08,x+b+.08,0,.09,f.y-.07,f.y)}if(f.hood){const S=b+.3,p=Array.from({length:17},(y,k)=>{const P=2*k/16-1;return[x+P*S,f.top+.36-w*1.1*P*P]});for(let y=0;y<16;y++)for(const[k,P,D]of[[.06,-.12,-.02],[.11,-.02,.05]]){const[q,A]=p[y],[T,E]=p[y+1],R=W=>{e.painted.quad(W[0],W[1],W[2],W[3]),e.painted.quad(W[3],W[2],W[1],W[0])};R([d(q,k,A+P),d(T,k,E+P),d(T,k,E+D),d(q,k,A+D)]),R([d(q,0,A+D),d(T,0,E+D),d(T,k,E+D),d(q,k,A+D)]),R([d(q,0,A+P),d(T,0,E+P),d(T,k,E+P),d(q,k,A+P)])}}if(f.rail){const M=f.y,S=b+.12;v(e.painted,x-S,x+S,0,.24,M-.09,M),v(e.ironB,x-S,x+S,.2,.23,M+.93,M+.96);for(let p=x-S;p<=x+S+.01;p+=.115)v(e.ironB,p-.007,p+.007,.208,.222,M,M+.93);for(const p of[-1,1])v(e.ironB,x+p*S-.01,x+p*S+.01,0,.23,M+.93,M+.96)}}if(t.bay){const{from:f,to:h,top:x}=t.bay,[b,w]=[r(f),r(h)].sort((S,p)=>S-p),g=t.openings.find(S=>S.y<.3&&S.u>f&&S.u<h),z=[[b,0],[b,x],[w,x],[w,0]],M=i(g,.02).slice(2);m(e.stucco,[...z,[r(g.u)+g.width/2+.02,0],...M,[r(g.u)-g.width/2-.02,0]],.09);for(const S of[b,w])for(const p of[!1,!0]){const y=[d(S,0,0),d(S,.09,0),d(S,.09,x),d(S,0,x)];p&&y.reverse(),e.stucco.quad(y[0],y[1],y[2],y[3])}for(const[S,p,y]of[[.13,-.62,-.56],[.16,-.3,-.2],[.22,-.09,0]])v(e.painted,b-S+.09,w+S-.09,0,S,x+p,x+y)}if(t.balcony){const{from:f,to:h,floor:x,depth:b}=t.balcony,[w,g]=[r(f),r(h)].sort((A,T)=>A-T);v(e.timberDark,w,g,0,b,x-.1,x),v(e.painted,w-.04,g+.04,0,b+.05,x-.2,x-.1);const z=o.H-.42;for(const A of[w+.07,g-.07]){v(e.timberDark,A-.055,A+.055,b-.13,b-.02,x,z),D0(e.timberDark,new n0(...d(A,.01,x-.95)),new n0(...d(A,b*.62,x-.2)),.05),v(e.timberDark,A-.03,A+.03,0,b-.1,x+.88,x+.94);for(let T=.1;T<b-.15;T+=.125)v(e.timberDark,A-.016,A+.016,T,T+.032,x,x+.88)}v(e.timberDark,w,g,b-.11,b-.04,x+.88,x+.94);for(let A=w+.17;A<g-.12;A+=.125)v(e.timberDark,A-.016,A+.016,b-.09,b-.058,x,x+.88);v(e.timberDark,w,g,b-.14,b,z,z+.14);const M=b+.3,S=z+.16,p=o.H+.02,y=Math.hypot(M,p-S),k=g-w+.3,P=[d(w-.15,M,S),d(g+.15,M,S)],D=[d(g+.15,0,p),d(w-.15,0,p)];e.roof.quadUV(P[1],P[0],D[1],D[0],[k,0],[0,0],[0,y],[k,y]),e.roof.quadUV(P[0],P[1],D[0],D[1],[0,0],[k,0],[k,y],[0,y]);const q=A=>[A[0],A[1]-.05,A[2]];e.soffit.quad(q(P[0]),q(P[1]),q(D[0]),q(D[1])),e.soffit.quad(q(D[1]),q(D[0]),q(P[1]),q(P[0])),v(e.eaveClay,w-.15,g+.15,M-.05,M+.03,S-.07,S+.05)}for(const[f,h]of t.lamps){const x=r(f);v(e.painted,x-.07,x+.07,0,.03,h-.02,h+.34),v(e.lantern,x-.055,x+.055,.04,.15,h+.03,h+.27);for(const g of[-1,1])for(const z of[.035,.145])v(e.painted,x+g*.06-.01,x+g*.06+.01,z,z+.018,h,h+.3);v(e.painted,x-.085,x+.085,.02,.18,h+.29,h+.33),v(e.painted,x-.075,x+.075,.025,.17,h-.02,h+.02);const[b,,w]=d(x,.1,0);n.push({x:b,y:h+.15,z:w,hanging:!1})}}function ld(e){const o=e.place,{trunk:t}=e,n=Math.sqrt(e.density);function s(r,d,v,m){const u=d[0]-r[0],i=d[1]-r[1],f=d[2]-r[2],h=Math.hypot(u,i,f);if(h<1e-4)return;const x=Math.min(.25,v*.55/h),b=Math.min(.25,m*.55/h);t(r[0]-x*u,r[1]-x*i,r[2]-x*f,d[0]+b*u,d[1]+b*i,d[2]+b*f,v,m)}const a=nn.planting,c=Ae.planting;l(ji(Li(nn.outline,-.07),2),nn.rise+.09,nn.rise+a.height,vt(31701),1),g2.forEach((r,d)=>l(ji(r,2),Qe+.13,Qe+c.height,vt(31690+d),0));function l(r,d,v,m,u){const i=fd(r,.17),f=i.length,h=9,x=.13,b=j=>{if(j>h-4){const N=(j-h+4)*Math.PI/6;return[v-x+Math.sin(N)*x,(1-Math.cos(N))*x]}const U=j/(h-3);return[d+(v-x-d)*U,(u?.2:.13)*(1-Qt.smoothstep(U,0,.45))]},w=(j,U)=>{const[N,B]=b(j),[H,Y]=i[U%f],[X,J]=La(i,U%f),d0=.024*Math.sin(H*4.1+N*3.4)+.02*Math.sin(Y*6.3-N*5)+.012*Math.sin((H+Y)*13+N*9);return new n0(H-X*(B+d0),N+(j?d0*.8:0),Y-J*(B+d0))},g=[],z=(j,U,N)=>g.push(...j.toArray(),...U.toArray(),...N.toArray()),M=Ca(i)>0;for(let j=0;j<h-1;j++)for(let U=0;U<f;U++){const[N,B,H,Y]=[w(j,U),w(j,U+1),w(j+1,U+1),w(j+1,U)];M?(z(N,H,B),z(N,Y,H)):(z(N,B,H),z(N,H,Y))}const S=i.map((j,U)=>w(h-1,U));for(const[j,U,N]of ds.triangulateShape(S.map(B=>new Ge(B.x,B.z)),[]))(S[U].z-S[j].z)*(S[N].x-S[j].x)-(S[U].x-S[j].x)*(S[N].z-S[j].z)>0?z(S[j],S[U],S[N]):z(S[j],S[N],S[U]);const p=new Fo;p.setAttribute("position",new Se(g,3)),p.computeVertexNormals();const y=p.clone(),k=y.getAttribute("position"),P=y.getAttribute("normal");for(let j=0;j<k.count;j++)k.setXYZ(j,k.getX(j)-P.getX(j)*.03,k.getY(j)-P.getY(j)*.03,k.getZ(j)-P.getZ(j)*.03);e.cores.push(y);const D=new ln,q=new n0,A=new n0,T=new n0,E=new n0,R=new n0,W=new n0,G=new Ze,_=new Mt;for(let j=0;j<g.length;j+=9){D.a.fromArray(g,j),D.b.fromArray(g,j+3),D.c.fromArray(g,j+6),D.getNormal(q);const U=Math.floor(D.getArea()*(u?640:720)*n+m());for(let N=0;N<U;N++){A.lerpVectors(D.a,D.b,m()).lerp(D.c,1-Math.sqrt(m())),T.set(0,1,0),Math.abs(q.y)>.9&&T.set(1,0,0),T.cross(q).normalize().applyAxisAngle(q,m()*Math.PI);const B=Qt.smoothstep(A.y,d+.15,v),H=m()<.1+.3*B*(.4+q.y);_.setRGB(I(m,.045,.085),I(m,.13,.215),I(m,.03,.055)).multiplyScalar((.42+.42*B+.12*u)*(.75+.5*hd(A))),H&&_.multiply(new Mt(1.75,1.4,.95));for(const Y of[-1,1]){E.copy(T).multiplyScalar(Y).addScaledVector(q,I(m,.18,.75)),E.y+=I(m,-.45,.2)*(1-Math.abs(q.y)),E.normalize(),R.crossVectors(E,q).normalize().applyAxisAngle(E,I(m,-.6,.6)),G.makeBasis(R,E,W.crossVectors(R,E));const X=I(m,.045,.074)+I(m,.008,.032)*u;G.scale(W.set(X*1.15,X,X)).setPosition(A),e.hedge.add(G,_.clone().multiplyScalar(I(m,.8,1.2)))}}}for(let j=0;j<Math.abs(Ca(i))*26*n;j++){const U=Math.floor(m()*f),N=w(h-1,U),[B,H]=La(i,U),Y=I(m,-.05,.5),X=I(m,.03,.11);for(let J=0;J<5;J++)o(e.hedge,N.x-B*Y,N.y+X*J/5,N.z-H*Y,I(m,-.9,.9),J*2.4+j,I(m,-.7,.7),I(m,.035,.06),new Mt(.1,.2,.05).multiplyScalar(I(m,.6,1.1)))}const L=Li(i,-.22);for(let j=0;j<f;j+=2){const[U,N]=L[j],[B,H]=i[(j+1)%f];t(U+I(m,-.04,.04),d-.12,N+I(m,-.04,.04),(U+B)/2,d+I(m,.1,.24),(N+H)/2,I(m,.008,.017),.005)}const C=Math.round(Ca(i)*(M?1:-1)*1.6);for(let j=0;j<C;j++){const U=Math.floor(m()*f),N=m()<.6,B=w(N?h-1:h-4,U),[H,Y]=La(i,U),X=N?I(m,0,.35):-.03;for(let J=0;J<2;J++)o(e.flower,B.x-H*X,B.y+(N?.035:0),B.z-Y*X,I(m,-.5,.5)+(N?-1.2:0),Math.atan2(H,Y),m()*6,I(m,.045,.062),new Mt(.68,.018,.022))}}{const r=vt(3167),d=Ya.find(h=>{const[x,b]=wt(h.frame,...va.at);return x>0&&x<h.length&&Math.abs(b)<.6}),[v]=wt(d.frame,...va.at),m=va.spread/2,u=(h,x,b)=>{const[w,g]=s0(d.frame,Math.min(h,d.length-.05),-sa-Math.max(.15,x));return[w,b,g]},i=(h,x,b,w,g,z,M)=>{const S=[],p=Math.max(2,Math.round(z/.2));for(let y=0;y<p;y++){const k=w+I(r,-.3,.3),P=z/p;let D=h+Math.sin(k)*P;const q=Math.min(Qe+va.height,b+Math.cos(k)*P),A=Qt.clamp(x+I(r,-.035,.035),.16,.32);Math.abs(D-v)>m&&(D=v+Math.sign(D-v)*m);const T=g*(1-.55*(y+1)/p),E=R=>Math.max(.003,R*(M?1.4:1.18));if(s(u(h,x,b),u(D,A,q),E(g*(1-.55*y/p)),E(T)),[h,x,b,w]=[D,A,q,k*.92],S.push([h,x,b]),M<3&&y&&r()<(M?.55:.7)&&i(h,x,b,w+(r()<.5?-1:1)*I(r,.5,1.15),T*.62,z*I(r,.35,.6),M+1),M>0&&b>Qe+1.7)for(let R=0;R<Math.round((M===3?5:2)*n);R++){const[W,G,_]=u(h+I(r,-.09,.09),x+I(r,0,.09),b+I(r,-.09,.09));o(e.leaf,W,G,_,r()*6,r()*6,r()*6,I(r,.045,.08),new Mt(I(r,.06,.12),I(r,.15,.24),I(r,.03,.06)))}if(M>1&&h<v-.25&&b>Qe+2.2&&r()<.3)for(let R=0;R<7;R++){const[W,G,_]=u(h+I(r,-.09,.09),x+I(r,.02,.12),b+I(r,-.12,.05));o(e.bract,W,G,_,r()*6,r()*6,r()*6,I(r,.04,.06),new Mt(I(r,.42,.62),I(r,.012,.03),I(r,.17,.28)))}}return S},f=i(v,.2,Qe,-.12,.052,1.7,0);i(...f[2],.42,.036,2.3,1),i(...f[4],-.55,.036,2.2,1)}{const r=vt(3169),[d,v]=X1.at,m=X1.r,u=new Po(m*.72,m,.11,26,1).translate(d,.045,v);e.mounds.push(u);const i=[[.35,1,3.3,.16,1],[1.7,.7,2.9,.085,2],[2.9,.95,3,.1,3],[4,.4,3.9,.105,4],[5.2,.85,3.5,.09,5],[4.6,.3,1.5,.05,6]];for(const[f,h,x,b,w]of i){const[g,z]=[d+Math.cos(f)*.2,v+Math.sin(f)*.2],M=[0,.18,.45,.75,1].map(P=>{const D=h*(w===1?P+.11*Math.sin(Math.PI*P):P**1.25);return[g+Math.cos(f)*D,x*P,z+Math.sin(f)*D]});M.slice(1).forEach((P,D)=>s(M[D],P,b*(D?1.05-D*.09:1.75),b*(1.05-(D+1)*.09)));const[S,p,y]=M[M.length-1],k=x>2?1:.6;for(let P=0;P<Math.round(210*k*Math.min(1,n+.2));P++){const D=P/(210*k),q=.15+2.35*D**.8+I(r,-.12,.12),A=D*.6*k,T=D>.9;o(e.blade,S,p+.12-A,y,q,P*2.4+r()*.4,I(r,-.2,.2),I(r,.85,1.12)*k,T?new Mt(.2,.16,.07):new Mt(I(r,.055,.11),I(r,.14,.23),I(r,.035,.06)).multiplyScalar(1.15-.4*D))}}for(let f=0;f<Math.round(4600*n);f++){const h=r()*Math.PI*2,x=m*Math.sqrt(.12+.88*r()),b=x/m,w=.1+.34*Math.sin(Math.min(1,(1.04-b)*2.6)*1.57)*I(r,.35,1),g=d+Math.cos(h)*x,z=v+Math.sin(h)*x;if(o(e.leaf,g,w,z,I(r,-1.3,1.3),r()*6.3,I(r,-1,1),I(r,.03,.055),new Mt(I(r,.045,.09),I(r,.13,.22),I(r,.03,.05))),f%17===0)for(let M=0;M<5;M++)o(e.flower,g+I(r,-.02,.02),w+.045,z+I(r,-.02,.02),-1.57+I(r,-.6,.6),r()*6,r()*6,I(r,.016,.026),new Mt(I(r,.5,.62),I(r,.17,.25),I(r,.6,.72)))}for(const[f,h,x]of[[4.4,.72,.5],[5.3,.78,.42],[3.3,.7,.4]])for(let b=0;b<26;b++)o(e.blade,d+Math.cos(f)*h*m,.16,v+Math.sin(f)*h*m,.2+1.1*(b/26),b*2.4,0,x*I(r,.8,1.05),new Mt(I(r,.1,.14),I(r,.19,.24),I(r,.13,.17)))}}const hd=({x:e,y:o,z:t})=>.5+.25*Math.sin(e*6.1+o*5.3)+.25*Math.sin(t*7.7-o*6.9+e*2),Ca=e=>e.reduce((o,[t,n],s)=>{const[a,c]=e[(s+1)%e.length];return o+t*c-a*n},0)/2;function La(e,o){const[t,n]=e[(o+e.length-1)%e.length],[s,a]=e[(o+1)%e.length],c=Math.hypot(s-t,a-n)||1,l=Ca(e)>0?1:-1;return[(a-n)/c*l,-(s-t)/c*l]}const Li=(e,o)=>e.map(([t,n],s)=>{const[a,c]=La(e,s);return[t+a*o,n+c*o]});function ji(e,o){for(let t=0;t<o;t++)e=e.flatMap(([n,s],a)=>{const[c,l]=e[(a+1)%e.length],r=Math.min(.25,.14/Math.hypot(c-n,l-s));return[[n+(c-n)*r,s+(l-s)*r],[c+(n-c)*r,l+(s-l)*r]]});return e}function fd(e,o){const t=e.map(([r,d],v)=>{const[m,u]=e[(v+1)%e.length];return Math.hypot(m-r,u-d)}),n=t.reduce((r,d)=>r+d,0),s=Math.round(n/o),a=[];let c=0,l=0;for(let r=0;r<s;r++){const d=r*n/s;for(;l+t[c]<d;)l+=t[c++];const v=(d-l)/t[c],[m,u]=e[c],[i,f]=e[(c+1)%e.length];a.push([m+(i-m)*v,u+(f-u)*v])}return a}class Go{constructor(o,t,n=!0){rt(this,"mats",[]);rt(this,"cols",[]);this.geo=o,this.mat=t,this.cast=n}add(o,t){this.mats.push(o.clone()),this.cols.push(t.clone())}build(o){if(!this.mats.length)return null;const t=new Pr(this.geo,this.mat,this.mats.length);for(let n=0;n<this.mats.length;n++)t.setMatrixAt(n,this.mats[n]),t.setColorAt(n,this.cols[n]);return t.instanceMatrix.needsUpdate=!0,t.instanceColor&&(t.instanceColor.needsUpdate=!0),t.castShadow=this.cast,t.receiveShadow=!0,t.name=o,t.computeBoundingSphere(),t}}function Aa(e=.42){const o=[[0,0],[e*.45,.25],[e*.5,.5],[e*.32,.78],[0,1],[-e*.32,.78],[-e*.5,.5],[-e*.45,.25]],t=[],n=[],s=[];for(const[l,r]of o)t.push(l,r,-Math.abs(l)*.35),n.push(l/e+.5,r),s.push(0,0,1);const a=[];for(let l=1;l<o.length-1;l++)a.push(0,l,l+1);const c=new Fo;return c.setAttribute("position",new Se(t,3)),c.setAttribute("normal",new Se(s,3)),c.setAttribute("uv",new Se(n,2)),c.setIndex(a),c.computeVertexNormals(),c}function Yc(e=.16,o=.5){const t=[[0,0],[e*.5,.12],[e*.48,.45],[e*.28,.78],[0,1],[-e*.28,.78],[-e*.48,.45],[-e*.5,.12]],n=[],s=[];for(const[l,r]of t)n.push(l,r,-Math.abs(l)*o-r*r*.12),s.push(l/e+.5,r);const a=[];for(let l=1;l<t.length-1;l++)a.push(0,l,l+1);const c=new Fo;return c.setAttribute("position",new Se(n,3)),c.setAttribute("uv",new Se(s,2)),c.setIndex(a),c.computeVertexNormals(),c}function Xc(e=3){const o=[],t=[],n=[];for(let a=0;a<e;a++){const c=a/e*Math.PI*2,l=o.length/3,r=[[0,0,0]];for(let d=0;d<=6;d++){const v=(d/6-.5)*1.6,m=1-Math.abs(v)*.3,u=c+v*.55;r.push([Math.cos(u)*m,Math.sin(u)*m,.25+Math.abs(v)*.1])}for(const d of r)o.push(d[0],d[2],d[1]),t.push(.5+d[0]*.5,.5+d[1]*.5);for(let d=1;d<r.length-1;d++)n.push(l,l+d,l+d+1)}const s=new Fo;return s.setAttribute("position",new Se(o,3)),s.setAttribute("uv",new Se(t,2)),s.setIndex(n),s.computeVertexNormals(),s}function dd(e=22,o=.75){const t=[],n=[],s=[],c=t.length/3;t.push(-.012,0,0,.012,0,0,.008,.55,0,-.008,.55,0),n.push(.45,0,.55,0,.55,.3,.45,.3),s.push(c,c+1,c+2,c,c+2,c+3);for(let r=0;r<e;r++){const d=(r/(e-1)-.5)*Math.PI*1.25,v=Math.sin(d),m=Math.cos(d),u=o*(.94+.06*Math.cos(8.4*r)),i=t.length/3,f=x=>-x*x*(.14+.04*Math.sin(4*r))*(.6+Math.abs(d)),h=4;for(let x=0;x<=h;x++){const b=x/h,w=b*u,g=[.003,.021,.018,.014,.004][x],z=v*w,M=.55+m*w,S=f(b)+Math.abs(v)*.05*b;t.push(z-m*g,M+v*g,S,z,M,S+g*.52,z+m*g,M-v*g,S-g*.15),n.push(0,b,.5,b,1,b)}for(let x=0;x<h;x++)for(let b=0;b<2;b++){const w=i+x*3+b;s.push(w,w+1,w+4,w,w+4,w+3)}}const l=new Fo;return l.setAttribute("position",new Se(t,3)),l.setAttribute("uv",new Se(n,2)),l.setIndex(s),l.computeVertexNormals(),l}function ud(e=2.6,o=34){const t=[],n=[],s=[],a=d=>new n0(0,e*(.42*Math.sin(d*Math.PI*.62)-.3*d*d),-d*e),c=d=>a(Math.min(1,d+.01)).sub(a(Math.max(0,d-.01))).normalize();{const v=t.length/3;for(let m=0;m<=14;m++){const u=m/14,i=a(u),f=.035*(1-u*.8);t.push(i.x-f,i.y+.01,i.z,i.x+f,i.y+.01,i.z),n.push(.45,u,.55,u)}for(let m=0;m<14;m++){const u=v+m*2;s.push(u,u+1,u+3,u,u+3,u+2)}}const l=new n0(0,1,0);for(let d=0;d<o;d++){const v=.1+d/o*.88,m=a(v),u=c(v);for(const i of[-1,1]){const f=(.7*Math.sin(Math.min(1,v*1.05+.08)*Math.PI)+.14)*(.9+.2*((d*7+(i>0?3:0))%5)/5),h=new n0(i*.78,.3-v*.35,0).addScaledVector(u,.5).normalize(),x=t.length/3,b=3;for(let w=0;w<=b;w++){const g=w/b,z=m.clone().addScaledVector(h,f*g).addScaledVector(l,-.22*f*g*g),M=.042*(1-g*.75);t.push(z.x-u.x*M,z.y-u.y*M,z.z-u.z*M,z.x+u.x*M,z.y+u.y*M+.004,z.z+u.z*M),n.push(0,g,1,g)}for(let w=0;w<b;w++){const g=x+w*2;s.push(g,g+1,g+3,g,g+3,g+2)}}}const r=new Fo;return r.setAttribute("position",new Se(t,3)),r.setAttribute("uv",new Se(n,2)),r.setIndex(s),r.computeVertexNormals(),r}function pd(){const e=[],o=[],t=[],n=c=>new n0(.03*Math.sin(c*5),.1*c-.3*c*c,-.5*c),s=new n0(0,1,0);for(let c=0;c<6;c++){const l=c===5?.12:c%2?1:-1,r=n(.12+c*.176),d=new n0(l*.85,.12,c===5?-1:-.55).normalize(),v=.3-.012*c,m=new n0().crossVectors(d,s).normalize();for(let u=0;u<6;u++){const i=(u+1)/6,f=r.clone().addScaledVector(d,v*i).addScaledVector(s,-.17*i*i),h=.098*(1-.45*Math.abs(i-.45));for(const x of[-1,1]){const b=m.clone().multiplyScalar(x).addScaledVector(d,.35).addScaledVector(s,-.22).normalize(),w=d.clone().multiplyScalar(h*.24),g=e.length/3,z=f.clone().addScaledVector(b,h*.5),M=f.clone().addScaledVector(b,h);for(const S of[f,z.clone().add(w),M,z.clone().sub(w)])e.push(S.x,S.y,S.z);o.push(.5,0,1,.5,.5,1,0,.5),t.push(g,g+1,g+2,g,g+2,g+3)}}}const a=new Fo;return a.setAttribute("position",new Se(e,3)),a.setAttribute("uv",new Se(o,2)),a.setIndex(t),a.computeVertexNormals(),a}const zs=new Ze,i1=new ss,l1=new Rl,K1=new n0,ks=new n0;function Rt(e,o,t,n,s,a,c,l,r){l1.set(s,a,c,"YXZ"),i1.setFromEuler(l1),K1.set(o,t,n),ks.set(l,l,l),zs.compose(K1,i1,ks),e.add(zs,r)}function $t(e,o=0){return o===1?new Mt(I(e,.04,.075),I(e,.12,.2),I(e,.03,.055)):o===2?new Mt(I(e,.09,.15),I(e,.18,.27),I(e,.045,.08)):new Mt(I(e,.05,.11),I(e,.15,.27),I(e,.03,.065))}function yn(e){return new Mt(I(e,.55,.78),I(e,.015,.05),I(e,.2,.36))}function md(e,o,t,n,s=[]){const a=new co;a.name="foliage";const c=vt(20261212),l=new Go(Aa(),e.leaves),r=new Go(Aa(.55),e.leaves),d=new Go(Aa(.7),e.leaves),v=new Go(Xc(3),e.bracts),m=new Go(Xc(5),e.bracts,!1),u=new Go(dd(),e.fronds),i=new Go(ud(),e.fronds),f=new Go(Yc(.16),e.fronds),h=new Go(pd(),e.leaves),x=new Go(Yc(.05,.2),e.leaves,!1),b=[],w=[],g=new Go(Xc(3),e.bracts,!1),z=new Go(Aa(.5),e.bark,!1),M=new Go(Yc(.035,.15),e.leaves,!0),S=vt(4242),p=new It,y=[],k=[],P=[],D=[],q=[],A=[],T=Math.max(.3,t),E=(F,V,t0,e0,O,r0,a0,l0,P0=y)=>{const u0=Math.hypot(e0-F,O-V,r0-t0),G0=new Po(l0,a0,u0,7,1,!0);G0.translate(0,u0/2,0);const K0=new n0(e0-F,O-V,r0-t0).normalize();G0.applyQuaternion(new ss().setFromUnitVectors(new n0(0,1,0),K0)),G0.translate(F,V,t0),P0.push(G0)},R=(F,V)=>.055*Math.sin(18*F.x+13*F.y+22*F.z+V),W=(F,V,t0,e0,O)=>{const r0=new Jo(e0,e0>.3?2:1),a0=r0.getAttribute("position");for(let l0=0;l0<a0.count;l0++){const P0=new n0().fromBufferAttribute(a0,l0),u0=1+R(P0,F);a0.setXYZ(l0,P0.x*u0,P0.y*u0*O,P0.z*u0)}r0.translate(F,V,t0),b.push(r0)},G=(F,V,t0,e0,O,r0,a0=l,l0=.09,P0,u0=c)=>{W(F,V,t0,e0*.94,.85);const G0=Math.round(O*T);for(let K0=0;K0<G0;K0++){const V0=u0()*2-1,z0=u0()*Math.PI*2,m0=e0*(.79+.14*Math.cbrt(u0())),A0=Math.sqrt(1-V0*V0)*Math.cos(z0),_0=Math.sqrt(1-V0*V0)*Math.sin(z0),T0=F+A0*m0,I0=V+V0*m0*.85,W0=t0+_0*m0;if(!(I0<.02))if(P0&&u0()<P0.frac)Rt(P0.sc,T0,I0,W0,u0()*6,u0()*6,u0()*6,P0.size*I(u0,.7,1.3),P0.col());else{const O0=Math.atan2(A0,_0);Rt(a0,T0,I0,W0,Math.acos(Math.max(-1,Math.min(1,V0)))+I(u0,-.5,.5),O0+I(u0,-.6,.6),I(u0,-.6,.6),l0*I(u0,.75,1.25),$t(u0,r0))}}};for(const F of s){const V=F.hall?Uo([l.mats,l.cols,b]):void 0;G(F.x,F.y,F.z,F.r,Math.round(F.n*1.6),1,l,.092,F.flower==="red"?{col:()=>new Mt(.72,I(c,.01,.05),.03),frac:.14,sc:m,size:.032}:void 0),V==null||V()}const _=vt(2520),L=(F,V,t0,e0,O,r0,a0,l0)=>{const P0=St+(e0+t0)/2,[u0,G0]=s0(kt,F,V),K0=St+t0+.04;E(u0,St+(F===8.25?.43:.28),G0,u0,K0,G0,.029,.019);for(const T0 of[-1,1]){const[I0,W0]=s0(kt,F+O*T0*.45,V+r0*T0*.4);E(u0,K0,G0,I0,P0,W0,.017,.007)}const V0=new Jo(1,4),z0=V0.getAttribute("position"),m0=T0=>Math.sign(T0)*Math.pow(Math.abs(T0),F===8.25?.72:.51);for(let T0=0;T0<z0.count;T0++){const I0=z0.getX(T0),W0=z0.getY(T0),O0=z0.getZ(T0),mt=Math.sin(I0*7+W0*6+O0*5+F*V),et=F===8.25?1+.095*mt+.075*Math.cos(10*O0-5*I0+V)+.08*W0:1+.047*mt,[ut,H0]=s0(kt,F+m0(I0)*O*et,V+a0*W0+m0(O0)*r0*et*(.94+.1*W0));z0.setXYZ(T0,ut,P0+(m0(W0)*et+a0*O0*2)*(e0-t0)/2,H0)}V0.computeVertexNormals(),b.push(V0);const A0=new n0,_0=new n0;for(let T0=0;T0<l0*T;T0++){const I0=Math.floor(_()*z0.count/3)*3;A0.fromBufferAttribute(z0,I0).lerp(_0.fromBufferAttribute(z0,I0+1),_()),A0.lerp(_0.fromBufferAttribute(z0,I0+2),_()**2);const W0=Math.atan2(A0.x-u0,A0.z-G0)+I(_,-.85,.85),O0=Math.PI/2-(A0.y-P0)*1.8+I(_,-.7,.7),mt=Qt.smoothstep((A0.y-P0)/(e0-t0),.11,.46),et=$t(_,1).multiplyScalar(I(_,.55,1.22)+(A0.y-P0)*.45);F===8.25&&et.multiplyScalar(.57+.23*mt),et.multiply(new Mt(.71+1.85*mt,.77+1.21*mt,.78+.24*mt)),Rt(l,A0.x,A0.y,A0.z,O0,W0,_()*6.28,I(_,.055,T0%9===0?.19:.12),et)}};L(8.25,-1,.49,1.36,.41,.42,-.065,1450),L(8.25,1,.47,1.16,.42,.47,.087,1450),L(9.55,-.91,.34,1.22,.72,.31,-.02,1300),L(10.08,.92,.35,1.37,.73,.37,.02,1550),L(11.15,-.93,.35,1.36,.73,.3,.015,1300),L(11.55,.94,.35,1.48,.68,.36,-.03,1500);const C=vt(2202),[j,U]=s0(kt,9.66,-.94),N=St+1.99,[B,H]=s0(kt,9.636,-.93);E(B,St+.28,H,j,N,U,.055,.034);const Y=new s2(1,1,1,9),X=Y.getAttribute("position");for(let F=0;F<X.count;F++){const V=Math.floor(F/2)/9;X.setXYZ(F,X.getX(F)*.043*(1-V**3),.26*V-1.06*V*V,.45*(1-(1-V)**2))}Y.computeVertexNormals();const J=new Go(Y,e.fronds),d0=vt(2519);for(let F=0;F<86;F++){const V=F%5===0,t0=V?I(d0,-1.65,-1.16):I(d0,-.41,.18),e0=F*2.4,O=I(d0,-.42,.42),r0=V?I(d0,.39,.69):I(d0,.7,1.14),l0=-(kt.cx*Math.sin(e0)+kt.cz*Math.cos(e0))*(.45*Math.cos(t0)-.8*Math.sin(t0)),P0=(qe.hw-.97)/Math.max(.01,l0);Rt(J,j,N,U,t0,e0,O,Math.min(r0,P0),$t(d0,2).multiplyScalar(I(d0,.32,1.02)))}for(let F=0;F<290;F++)C();for(const F of[-1,1]){const[V,t0]=s0(kt,F<0?11.15:11.55,F*.94),e0=St+2.44;E(V,St+.25,t0,V,e0,t0,.046,.025);for(let O=0;O<8;O++){const r0=O===0,a0=I(C,10,12.8),l0=F*I(C,.23,1),P0=I(C,3.24,3.61),[u0,G0]=r0?s0(kt,F<0?10.48:11.06,F<0?-.17:.09):s0(kt,a0,l0),K0=r0?F<0?3.5:3.38:P0;E(V,e0,t0,u0,K0,G0,.021,.006),G(u0,K0,G0,I(C,.24,.43),240,2,l,.12,{col:()=>yn(C),frac:.027,sc:v,size:.054},C)}}const M0=vt(2521);for(const F of[-1,1]){const[V,t0]=s0(kt,F<0?11.15:11.55,F*.94),[e0,O]=s0(kt,F<0?10.35:10.83,F*.17),r0=St+2.75;E(V,St+2.44,t0,e0,r0,O,.018,.009);for(let a0=0;a0<7;a0++){const l0=.22+.13*a0,P0=[V+(e0-V)*l0,r0-.31*(1-l0),t0+(O-t0)*l0],u0=F<0?10.5:11,[G0,K0]=s0(kt,u0+I(M0,-.32,.32),F*(.64-.79*l0+I(M0,-.14,.14))),V0=I(M0,2.82,3.13);E(...P0,G0,V0,K0,.008,.002);for(let z0=0;z0<56*T;z0++){const m0=I(M0,.18,1);Rt(l,P0[0]+m0*(G0-P0[0]),P0[1]+m0*(V0-P0[1]),P0[2]+m0*(K0-P0[2]),I(M0,.3,2.95),z0*2.4,M0()*6.28,I(M0,.068,.145),$t(M0,2).multiplyScalar(I(M0,.7,1.65)))}}}for(const F of[-1,1]){const V=Xe.a0+(F<0?1.7:1.1),[t0,e0]=s0(kt,V,F*(Xe.path+.14)),O=St+.49;E(t0,St,e0,t0,O,e0,.032,.019);for(let r0=0;r0<5;r0++){const[a0,l0]=s0(kt,V+I(C,-.35,.35),F*I(C,.5,1.02)),P0=O+I(C,.08,F<0?.86:.49);E(t0,O,e0,a0,P0,l0,.014,.005),G(a0,P0,l0,I(C,.18,.32),118,2,l,.115,void 0,C)}}const R0=vt(3164),{from:L0,to:st}=ao.lane,v0=Vt(st,[st[0]-L0[0],st[1]-L0[1]]),J0=[[1.98,1.53,.57,.45],[2.43,1.56,1.33,.53],[2.85,1.48,.6,.48],[3.47,1.57,1.26,.57],[4.05,1.47,.49,.47],[4.63,1.58,.71,.54],[5.21,1.49,.54,.49]],lt=[];for(const[F,[V,t0,e0,O]]of J0.entries()){const[r0,a0]=s0(v0,-V,t0),l0=e0+I(R0,-.04,.04);E(r0,0,a0,r0,l0,a0,.078,.055);const P0=F===1||F===3;if(P0){lt.push(new n0(r0,l0,a0));const u0=new Gl(.055,7,-Math.PI/2);y.push(u0.rotateX(-Math.PI/2).translate(r0,l0,a0))}for(let u0=0;u0<19;u0++){const G0=(u0<6?.15:.66)+R0()*.61,K0=O*I(R0,.64,1.04),V0=$t(R0,2);P0&&V0.multiplyScalar(u0<6?.71:.52),Rt(u,r0,l0,a0,-G0,2.4*u0+F,.19*Math.sin(3*F+u0),K0,V0)}}const q0=vt(28002967);for(const{x:F,y:V,z:t0}of lt){const e0=q0()*Math.PI*2;for(let O=0;O<24;O++){const r0=O/23,a0=1.07+1.43*r0+I(q0,-.18,.18),l0=e0+2.4*O+I(q0,-.24,.24),P0=I(q0,-.5,.5),u0=I(q0,.33,.435),G0=$t(q0,2).multiplyScalar(I(q0,.37,.65));G0.r*=1+.37*r0,Rt(u,F,V,t0,-a0,l0,P0,u0,G0)}}for(const F of[-1,1])for(const V of[1.3,2.2,4.7,5.6,6.5,7.4]){const[t0,e0]=s0(je,V,F*.97);for(const O of[-.23,0,.23])for(let r0=0;r0<32;r0++)Rt(f,t0+O*je.ax,.313,e0+O*je.az,-I(R0,.18,1.35),2.4*r0,0,I(R0,.25,.49),$t(R0,2).multiplyScalar(r0%4?1:2.4))}const b0=Ur.trees[0],[ht,X0]=b0.point,C0=Uo([l.mats,l.cols,b]);G(ht,1.65,X0,.65,820,1,l,.08),C0(),q.push({x:ht,z:X0,r:.14});const Q0=(F=!1)=>Uo([...[l,r,d,v,m,u,i,f,x,g,z,M].flatMap(V=>[V.mats,V.cols]),...F?[]:[q,A],b,w,y,P,D,p.idx]),F0=Vt(Ce.origin,Ce.along),$=o.beds;let Z=!1,Q=!1;for(let F=0;F<$.length;F++){const V=$[F];if(V.width<.3)continue;const[t0,e0]=wt(Ve,V.x,V.z),O=t0>.7&&t0<2.2&&e0<0&&e0>-1.55,[r0,a0]=wt(kt,V.x,V.z),l0=V.lane==="elena-north"&&Math.abs(r0+2.86)<.12&&Math.abs(a0)<2.42,[P0,u0]=wt(F0,V.x,V.z),G0=V.lane==="cervantes"&&Math.abs(P0-.72)<.1&&Math.abs(u0+.6)<.1,K0=V.lane==="cervantes"&&Math.abs(P0+1.08)<.1&&Math.abs(u0+.6)<.1,V0=Math.abs(e0+1.643)<.04,z0=V.lane==="cervantes"&&Math.abs(t0-1.44)<.04&&(V0||Math.abs(e0+2.243)<.04),[m0,A0]=wt(Ot,V.x,V.z),_0=V.lane==="cervantes"&&m0>-6.71&&m0<-4.59&&Math.abs(A0-1.397)<.01;_0&&(Z=!0);const T0=V.lane==="cervantes"&&m0>-7.31&&m0<-3.98&&Math.abs(A0+1.403)<.01;T0&&(Q=!0);const I0=_0||T0?Uo([b,l.mats,l.cols,d.mats,d.cols,m.mats,m.cols,f.mats,f.cols]):z0?Uo([b,l.mats,l.cols,m.mats,m.cols]):G0||K0?Uo([b,w,l.mats,l.cols,m.mats,m.cols]):l0?Q0(!0):V.lane==="cervantes"&&(O||or(V.x,V.z))?Q0():void 0,O0=V.lane==="cervantes"&&Math.abs(u0+.6)<.1&&P0>-1.8&&P0<-1.4?Uo([b,w,l.mats,l.cols,m.mats,m.cols]):void 0,mt=$[F-1];mt&&mt.lane===V.lane&&Math.hypot(mt.x-V.x,mt.z-V.z)<.9;const et=Math.floor(V.s/6.5)+(V.nx>0?100:0),ut=vt(et*7919+V.lane.length*31)(),H0=V.width;{const $0=Math.min(.42,H0*.55),ct=[new Mt(.85,.8,.72),new Mt(.75,.22,.42),new Mt(.45,.3,.75),new Mt(.9,.55,.08)][Math.floor(vt(et*31+7)()*4)];H0>.8&&F%3===1&&G(V.x,.45,V.z,Math.min(.5,H0*.4),180,0,l,.08),G(V.x,.18,V.z,$0,150,0,l,.07,{col:()=>ct.clone().multiplyScalar(I(c,.8,1.1)),frac:.16,sc:m,size:.026})}{const $0=V.lane==="garden"?St:0,ct=-V.nz,zt=V.nx;if(F%2===0&&H0>.35){const Ft=new qa(1,12,6,0,Math.PI*2,0,Math.PI/2);Ft.scale(Math.min(.6,H0*.6),.2+.06*S(),.45),Ft.rotateY(Math.atan2(V.nx,V.nz)),Ft.translate(V.x,$0+.08,V.z),w.push(Ft);const Et=vt(F*977+et)();if(Et<.5){const Yt=Math.min(.62,H0*.5)*I(S,.85,1.15);if(G(V.x,$0+.14+Yt*.75,V.z,Yt,560,0,l,.095,S()<.35?{col:()=>new Mt(.9,.86,.8),frac:.06,sc:m,size:.02}:void 0,S),V.lane==="elena-north"&&V.nx<0&&Math.abs(V.s-29.25)<.1){const _t=vt(2461),Xt=new n0(0,1,0);for(let ee=0;ee<Math.round(560*Math.sqrt(T));ee++){const Jt=I(_t,-.63,1),ne=_t()*Math.PI*2,he=Math.sqrt(1-Jt*Jt),ge=new n0(he*Math.cos(ne),Jt,he*Math.sin(ne)),fe=ge.clone().multiplyScalar(.94*Yt);fe.multiplyScalar(.94+R(fe,V.x));const ye=new n0(V.x+fe.x,$0+.14+Yt*.75+.85*fe.y,V.z+fe.z);for(let ro=0;ro<4;ro++){const qo=ne+2.4*ro,bn=ge.clone().add(new n0(.71*Math.cos(qo),I(_t,-.28,.68),.71*Math.sin(qo))).normalize();i1.setFromUnitVectors(Xt,bn).multiply(new ss().setFromAxisAngle(Xt,_t()*Math.PI)),ks.setScalar(I(_t,.082,.132)),r.add(zs.compose(ye,i1,ks),$t(_t,1).multiplyScalar(I(_t,.72,1.62)))}}}}else if(Et<.72){const Yt=Et>.56,_t=Math.round(120*T);for(let Xt=0;Xt<_t;Xt++){const ee=S()*Math.PI*2,Jt=Math.sqrt(S())*Math.min(.32,H0*.4),ne=V.x+Math.cos(ee)*Jt,he=V.z+Math.sin(ee)*Jt,ge=I(S,.5,.9)*(1-Jt*.8),fe=new Mt(I(S,.12,.2),I(S,.2,.28),I(S,.12,.18));Rt(M,ne,$0+.1,he,I(S,-.35,.35)+(Jt>.2?.2:0),S()*6.3,I(S,-.3,.3),ge,fe),Yt&&S()<.45&&Rt(m,ne+I(S,-.03,.03),$0+.1+ge*.95,he+I(S,-.03,.03),S()*6,S()*6,S()*6,.022,new Mt(I(S,.32,.42),I(S,.2,.26),I(S,.62,.78)))}}else{for(let _t=0;_t<16;_t++){const Xt=_t/16*Math.PI*2+S()*.3,ee=_t<5?I(S,.15,.4):I(S,.6,1.15),Jt=new Mt(I(S,.17,.22),I(S,.26,.32),I(S,.22,.27));Rt(f,V.x,$0+.16,V.z,-ee,Xt,0,I(S,.75,1),Jt)}q.push({x:V.x,z:V.z,r:.3})}}const qt=Math.round(I(S,2,6)*T);for(let Ft=0;Ft<qt;Ft++){const Et=H0/2+.16+Math.pow(S(),2)*.4,Yt=I(S,-.35,.35),_t=V.x-V.nx*Et+ct*Yt,Xt=V.z-V.nz*Et+zt*Yt;S()<.7?Rt(g,_t,$0+.004,Xt,-Math.PI/2+I(S,-.2,.2),S()*6.3,0,I(S,.025,.04),yn(S)):Rt(z,_t,$0+.006,Xt,-Math.PI/2+I(S,-.25,.25),S()*6.3,0,I(S,.05,.08),new Mt(I(S,.45,.6),I(S,.3,.4),I(S,.12,.18)))}}if(ut<.2){const $0=.75+.35*vt(et*13)(),ct=new dn(.62,$0,Math.min(H0,.95)*.9);ct.lookAt(new n0(V.nx,0,V.nz)),ct.translate(V.x,$0/2,V.z),b.push(ct);const zt=340;for(let qt=0;qt<zt*T;qt++){const Ft=c(),Et=I(c,-.3,.3),Yt=Math.min(H0,.95)*.45,_t=Ft<.35?I(c,-Yt,Yt):(Ft<.7?-1:1)*(Yt-.002),Xt=V.x-V.nz*Et+V.nx*_t,ee=V.z+V.nx*Et+V.nz*_t,Jt=Ft<.35?$0-.002:I(c,.05,$0);Rt(r,Xt,Jt,ee,I(c,-1.5,1.5),c()*6.3,I(c,-1,1),.065*I(c,.8,1.2),$t(c,1))}}else if(ut<.62){if(F%2===0){const $0=Math.min(.55,H0*.55),ct=ut<.52;G(V.x,$0*.95,V.z,$0,160,0,l,.07,ct?{col:()=>new Mt(I(c,.3,.4),I(c,.45,.55),I(c,.75,.9)),frac:.22,sc:m,size:.018}:{col:()=>new Mt(.75,I(c,.02,.06),.04),frac:.08,sc:m,size:.025})}}else if(ut<.8){if(F%2===0){const $0=Math.round(16*T);for(let ct=0;ct<$0;ct++){const zt=c()*Math.PI*2,qt=I(c,.3,1.1);Rt(d,V.x+I(c,-.2,.2),I(c,.05,.3),V.z+I(c,-.2,.2),-qt,zt,0,I(c,.22,.38),$t(c,0))}}}else if(ut<.88&&F%6===0&&H0>.6){for(let $0=0;$0<3;$0++){const ct=$0/3*Math.PI*2+c(),zt=I(c,.38,.5);G(V.x+Math.cos(ct)*.22,zt*.95+I(c,0,.25),V.z+Math.sin(ct)*.22,zt,200,0,l,.075,{col:()=>new Mt(.9,.86,.78),frac:.05,sc:m,size:.02})}q.push({x:V.x,z:V.z,r:.35})}else G(V.x,.18,V.z,.3,90,0,l,.07);if(O0){O0();const $0=vt(25392463),ct=vt(24632539),zt=(Jt,ne,he)=>{const[ge,fe]=s0(F0,Jt,ne);return new n0(ge,he,fe)},qt=new dn(2,2,2,12,9,6).toNonIndexed(),Ft=qt.getAttribute("position"),Et=new n0,Yt=new n0;for(let Jt=0;Jt<Ft.count;Jt++){Et.fromBufferAttribute(Ft,Jt),Yt.copy(Et).clampScalar(-.73,.73),Et.sub(Yt).setLength(.27).add(Yt);const{x:ne,y:he,z:ge}=Et,ye=.356+(1.125-.071*ne+.029*Math.sin(6*ne+2*ge)+.015*Math.sin(13*ne-4*ge)-.356)*(.5+.5*he),ro=Qt.smoothstep(ye,.51,.67),qo=-.872+.153*ge+ro*(.061*ge-.055+.013*Math.sin(8*ne+5*he)),bn=zt(-2.074+.49*ne+.008*Math.sin(5*he+3*ge),qo,ye);Ft.setXYZ(Jt,bn.x,bn.y,bn.z)}qt.computeVertexNormals(),b.push(qt);const _t=new ln,Xt=new n0,ee=new n0;for(let Jt=0;Jt<Ft.count;Jt+=3){_t.setFromAttributeAndIndices(Ft,Jt,Jt+1,Jt+2).getNormal(Xt);const he=-(Xt.x*F0.cx+Xt.z*F0.cz)<-.65?530:2450,ge=Math.floor(_t.getArea()*he*Math.sqrt(T)+$0());for(let fe=0;fe<ge;fe++){if(ee.lerpVectors(_t.a,_t.b,$0()).lerp(_t.c,1-Math.sqrt($0())),ee.y<.54)continue;const ye=$t($0,1).multiplyScalar(I($0,.78,1.52)+.43*Xt.y);ye.r*=1.45,ye.b*=.78;const ro=I($0,.038,.067)*Qt.smoothstep(ee.y,.53,.613);Rt(r,ee.x,ee.y,ee.z,I($0,.25,2.7),$0()*6.28,$0()*6.28,ro,ye)}}for(const Jt of[-1.76,-1.974,-2.21,-2.406]){const ne=zt(Jt,-.473,.369),he=zt(Jt-.03,-.527,.908);E(ne.x,ne.y,ne.z,he.x,he.y,he.z,.014,.008);for(let ge=0;ge<5;ge++){const fe=zt(Jt+I(ct,-.114,.106),I(ct,-.639,-.412),I(ct,1.102,1.316));E(he.x,he.y,he.z,fe.x,fe.y,fe.z,.006,.002);for(let ye=0;ye<40*T;ye++)ee.lerpVectors(he,fe,Math.sqrt(ct())),Rt(l,ee.x,ee.y,ee.z,I(ct,.18,2.4),ye*2.4,ct()*6.28,I(ct,.045,.083),$t(ct,2).multiplyScalar(I(ct,.73,1.37)));if(ge%2===0)for(let ye=0;ye<5;ye++)ee.lerpVectors(he,fe,I(ct,.91,1)),Rt(m,ee.x,ee.y,ee.z,ct()*3,ye*2.4,ct()*6.28,I(ct,.016,.026),new Mt(.39,.51,.92))}}}if(I0==null||I0(),z0){const $0=vt(V0?22652539:25392265),ct=new Jo(1,3),zt=ct.getAttribute("position"),qt=ne=>Math.sign(ne)*Math.pow(Math.abs(ne),.69);for(let ne=0;ne<zt.count;ne++){const he=qt(zt.getX(ne)),ge=qt(zt.getY(ne)),fe=qt(zt.getZ(ne)),ye=.013*Math.sin(10*fe+4*he)+.009*Math.cos(9*he-3*fe),ro=(V0?.248-.094*fe:.435-.047*fe)+ye,qo=V0?-.122+fe*.198:fe*.368,bn=V0?-.012:.096,[tl,el]=s0(Ve,t0+he*((V0?.327:.389)+ye),e0+qo);zt.setXYZ(ne,tl,bn+(.5+.5*ge)*(ro-bn),el)}ct.computeVertexNormals(),b.push(ct);const Ft=new ln,Et=new n0,Yt=new n0,_t=new n0,Xt=new n0,ee=new n0,Jt=new Ze;for(let ne=0;ne<zt.count;ne+=3){Ft.setFromAttributeAndIndices(zt,ne,ne+1,ne+2).getNormal(Et);const he=-Et.x*Ve.ax-Et.z*Ve.az,ge=Math.floor(2350*Math.sqrt(T)*Ft.getArea()*Math.max(.12,he,.88*Et.y)+$0());for(let fe=0;fe<ge;fe++){if(Yt.lerpVectors(Ft.a,Ft.b,$0()).lerp(Ft.c,1-Math.sqrt($0())),Yt.y<(V0?.124:.185))continue;_t.set(0,1,0),Math.abs(Et.y)>.94&&_t.set(1,0,0),_t.cross(Et).normalize().applyAxisAngle(Et,$0()*6.28).addScaledVector(Et,I($0,.31,1.03)).normalize(),Xt.crossVectors(_t,Et).normalize().applyAxisAngle(_t,I($0,-.68,.68)),Jt.makeBasis(Xt,_t,ee.crossVectors(Xt,_t));const ye=$t($0,2).multiplyScalar(I($0,1.05,1.93)+.55*Math.max(0,Et.y));ye.r*=1.38,ye.b*=.71;const[,ro]=wt(Ve,Yt.x,Yt.z),qo=Math.min(I($0,.048,.076),.82*(-1.53-ro));r.add(Jt.scale(ee.set(1.18*qo,qo,qo)).setPosition(Yt),ye)}}}}if(Z){const F=vt(24632539),V=new dn(2,2,2,22,8,6).toNonIndexed(),t0=V.getAttribute("position"),e0=new n0,O=new n0;for(let u0=0;u0<t0.count;u0++){e0.fromBufferAttribute(t0,u0),O.copy(e0).clampScalar(-.73,.73),e0.sub(O).setLength(.27).add(O);const{x:G0,y:K0,z:V0}=e0,m0=.36+(1.22-.032*G0+.047*Math.sin(6*G0+1.8*V0)+.026*Math.sin(14*G0-3*V0)-.36)*(.5+.5*K0),A0=Qt.smoothstep(m0,.515,.695),_0=1.172+.202*V0+A0*(.043*V0-.036+.018*Math.sin(9*G0+4*K0)),[T0,I0]=s0(Ot,-5.55+1.285*G0,_0);t0.setXYZ(u0,T0,m0,I0)}V.computeVertexNormals(),b.push(V);const r0=new ln,a0=new n0;for(let u0=0;u0<t0.count;u0+=3){r0.setFromAttributeAndIndices(t0,u0,u0+1,u0+2).getNormal(a0);const K0=-a0.x*Ot.cx-a0.z*Ot.cz<-.6?320:1900,V0=Math.floor(K0*r0.getArea()*Math.sqrt(T)+F());for(let z0=0;z0<V0;z0++){if(e0.lerpVectors(r0.a,r0.b,F()).lerp(r0.c,1-Math.sqrt(F())),e0.y<.528)continue;const m0=$t(F,2).multiplyScalar(I(F,.63,1.31)+.26*a0.y);m0.b*=.76;const A0=I(F,.042,.074)*Qt.smoothstep(e0.y,.52,.61);Rt(r,e0.x,e0.y,e0.z,I(F,.24,2.58),F()*6.28,F()*6.28,A0,m0)}}const l0=vt(28002463),P0=vt(24552463);for(const u0 of[-6.57,-6.11,-5.82,-5.39,-4.92,-4.54]){const[G0,K0]=s0(Ot,u0,1.56),[V0,z0]=s0(Ot,u0+.026,1.48);E(G0,.364,K0,V0,1.018,z0,.016,.009);for(let m0=0;m0<5;m0++){const[A0,_0]=s0(Ot,u0+I(l0,-.145,.114),I(l0,1.34,1.56)),T0=I(l0,1.23,1.446);E(V0,1.018,z0,A0,T0,_0,.006,.002);for(let I0=0;I0<Math.round(31*T);I0++){const W0=Math.sqrt(P0());Rt(l,V0+W0*(A0-V0),1.018+W0*(T0-1.018),z0+W0*(_0-z0),I(P0,.2,2.41),I0*2.4,P0()*6,I(P0,.041,.079),$t(P0,2))}if(m0===1||m0===4)for(let I0=0;I0<4;I0++)Rt(m,A0,T0,_0,l0()*6,I0*2.4,l0()*6,I(l0,.014,.024),new Mt(.37,.49,.85))}}}if(Q){const F=vt(24642265),V=vt(25392464),t0=new dn(2,2,2,30,7,6).toNonIndexed(),e0=t0.getAttribute("position"),O=new n0,r0=new n0,a0=m0=>.438+.43*Math.exp(-(((m0+6.07)/.684)**2))+.391*Math.exp(-(((m0+4.61)/.505)**2))+.078*Math.sin(5*m0-1.58);for(let m0=0;m0<e0.count;m0++){O.fromBufferAttribute(e0,m0),r0.copy(O).clampScalar(-.62,.62),O.sub(r0).setLength(.38).add(r0);const{x:A0,y:_0,z:T0}=O,I0=-5.635+1.96*A0,W0=a0(I0)+.041*Math.sin(8*I0+3*T0)+.019*Math.cos(13*I0-7*T0),O0=-.013+(.5+.5*_0)*(W0+.013),mt=-1.363+.294*T0+.048*Math.sin(4*I0+_0)+.023*Math.sin(10*I0+4*_0)-.04*_0*_0,[et,ut]=s0(Ot,I0,mt);e0.setXYZ(m0,et,O0,ut)}t0.computeVertexNormals(),b.push(t0);const l0=new ln,P0=new n0,u0=new n0,G0=new n0,K0=new n0,V0=new Ze;for(let m0=0;m0<e0.count;m0+=3){l0.setFromAttributeAndIndices(e0,m0,m0+1,m0+2).getNormal(P0);const A0=P0.x*Ot.cx+P0.z*Ot.cz,_0=1730*Math.max(.125,A0,.86*P0.y),T0=Math.floor(l0.getArea()*_0*Math.sqrt(T)+V());for(let I0=0;I0<T0;I0++){if(O.lerpVectors(l0.a,l0.b,V()).lerp(l0.c,1-Math.sqrt(V())),O.y<.128)continue;u0.set(0,1,0),Math.abs(P0.y)>.94&&u0.set(1,0,0),u0.cross(P0).normalize().applyAxisAngle(P0,V()*6.28).addScaledVector(P0,I(V,.29,1.19)).normalize(),G0.crossVectors(u0,P0).normalize().applyAxisAngle(u0,I(V,-.68,.68)),V0.makeBasis(G0,u0,K0.crossVectors(G0,u0));const W0=I(V,.056,.092),O0=$t(V,2).multiplyScalar(I(V,.85,1.57)+.43*P0.y);O0.b*=.81,r.add(V0.scale(K0.set(1.18*W0,W0,W0)).setPosition(O),O0)}}const z0=vt(22652464);for(const m0 of[-7.29,-6.14,-5.94,-5.32,-5.11,-4.15,-3.982]){const[A0,_0]=s0(Ot,m0,-1.402),[T0,I0]=s0(Ot,m0+.023,-1.264),W0=.67*a0(m0);E(A0,-.012,_0,T0,W0,I0,.014,.008);for(let O0=0;O0<5;O0++){const mt=m0+I(F,-.17,.16),[et,ut]=s0(Ot,mt,I(F,-1.325,-1.018)),H0=a0(mt)+I(F,.02,.168);E(T0,W0,I0,et,H0,ut,.006,.002);for(let $0=0;$0<Math.round(24*T);$0++){const ct=Math.sqrt(z0());Rt(l,T0+ct*(et-T0),W0+ct*(H0-W0),I0+ct*(ut-I0),I(z0,.18,2.24),$0*2.4,z0()*6,I(z0,.046,.085),$t(z0,2).multiplyScalar(I(z0,.91,1.57)))}if(O0===1||O0===4)for(let $0=0;$0<5;$0++)Rt(m,et,H0,ut,F()*6,$0*2.4,F()*6,I(F,.014,.025),new Mt(.75,I(F,.059,.153),.034))}}}const o0=(F,V=k)=>{const t0=new x1(F.map(([G0,K0,V0])=>{const[z0,m0]=s0(kt,G0,K0);return new n0(z0,V0,m0)})),e0=t0.getLength(),O=F.length*3,r0=10,a0=new ta(t0,O,1,r0),l0=a0.getAttribute("position"),P0=a0.getAttribute("normal"),u0=new n0;for(let G0=0;G0<=O;G0++){const K0=G0/O;t0.getPointAt(K0,u0);const V0=t0.getUtoTmapping(K0,K0*e0)*(F.length-1),z0=Math.min(F.length-2,Math.floor(V0)),m0=Qt.lerp(F[z0][3],F[z0+1][3],V0-z0);for(let A0=0;A0<=r0;A0++){const _0=G0*(r0+1)+A0,T0=m0*(1+.075*Math.sin(6*Math.PI*A0/r0+3*K0));l0.setXYZ(_0,u0.x+T0*P0.getX(_0),u0.y+T0*P0.getY(_0),u0.z+T0*P0.getZ(_0))}}return V.push(a0),t0},g0=[],K=F=>o0(F.map(([V,t0,e0,O])=>{const[r0,a0]=wt(kt,ht+V,X0+t0);return[r0,a0,e0,O]}),g0);K([[0,0,.04,.106],[0,0,.16,.073],[-.014,.013,.39,.057],[.018,.016,.67,.061],[.006,-.005,.75,.069],[.022,-.009,.88,.053],[.012,.018,1.07,.066],[-.017,.038,1.45,.022],[.013,.014,1.83,.009]]);const p0=[],S0=(F,V,t0,e0)=>{const O=new Jo(1,1),r0=O.getAttribute("position");for(let a0=0;a0<r0.count;a0++){const l0=r0.getX(a0),P0=r0.getZ(a0),u0=r0.getY(a0),G0=e0*(1+.08*Math.sin(5*l0+3*P0+12*F)+.06*Math.cos(6*P0-4*u0));r0.setXYZ(a0,ht+F+l0*G0,t0+u0*G0*1.25,X0+V+P0*G0)}p0.push(O),b.push(O)};S0(.013,.014,1.83,.175);const x0=vt(23422540);for(let F=0;F<7;F++){const V=F*2.4,t0=Math.sin(V),e0=Math.cos(V);F<3&&K([[0,.006,.228,.028],[t0*.075,e0*.075,.119,.026],[t0*.125,e0*.125,.067,.009]]);const O=I(x0,1.42,1.68);K([[.014,.01,1.01+F*.018,.033],[t0*.148,e0*.148,1.18+F*.024,.021],[t0*.32,e0*.32,O,.008]]),S0(t0*.302,e0*.302,O+.106,.127+.01*Math.cos(3*V))}const y0=new Jo(1,5).getAttribute("position");for(let F=0;F<y0.count;F++){const V=y0.getX(F),t0=y0.getY(F),e0=y0.getZ(F),O=.475+.024*Math.sin(10*V+4*e0)+.017*Math.cos(13*e0-7*t0)+.03*t0;y0.setXYZ(F,ht+V*O,1.71+t0*O*.91,X0+e0*O)}const k0=new ln,Y0=new n0,j0=new n0,at=Math.min(1,Math.sqrt(.5/T)),nt=new n0,U0=new n0;for(let F=0;F<Math.round(650*T);F++){const V=3*Math.floor(x0()*y0.count/3);nt.fromBufferAttribute(y0,V).lerp(U0.fromBufferAttribute(y0,V+1),x0()),nt.lerp(U0.fromBufferAttribute(y0,V+2),1-Math.sqrt(x0()));const t0=Math.atan2(nt.x-ht,nt.z-X0),e0=Math.acos(Qt.clamp((nt.y-1.71)/.48,-1,1)),O=nt.clone().add(new n0(nt.x-ht,nt.y-1.71,nt.z-X0).normalize().multiplyScalar(I(x0,.044,.103)));let r0=1/0;for(const a0 of p0){const l0=a0.getAttribute("position");for(let P0=0;P0<l0.count;P0+=3){k0.setFromAttributeAndIndices(l0,P0,P0+1,P0+2).closestPointToPoint(O,Y0);const u0=Y0.distanceToSquared(O);u0<r0&&(r0=u0,j0.copy(Y0))}}O.sub(j0).clampLength(0,.142).add(j0),E(j0.x,j0.y,j0.z,O.x,O.y,O.z,.0035,.0016,g0);for(let a0=0;a0<4;a0++){U0.lerpVectors(j0,O,(a0+1)/4);const l0=$t(x0,2).multiplyScalar(I(x0,.61,1.44));l0.r*=1.38,Rt(l,U0.x,U0.y,U0.z,e0*.4+I(x0,-1.02,1.02),t0+I(x0,-1.1,1.1),x0()*6.28,I(x0,.056,.091)*at,l0)}}const ot=vt(2538);for(let F=0;F<22;F++){const V=2.45-F*.228,[t0,e0]=s0(kt,-2.49+.01*V,V),O=I(ot,.275,.33);E(t0,0,e0,t0,O,e0,.022,.012,k),G(t0,O,e0,.166,91,1,r,.061,void 0,ot);const[r0,a0]=s0(kt,-3.18+.01*V,V);E(r0,0,a0,r0,.145,a0,.014,.007,k),G(r0,I(ot,.135,.235),a0,.17,48,1,l,.081,void 0,ot)}const xt=vt(22032),[bt,Bt]=s0(kt,-2.96,.36);for(let F=0;F<8;F++){const V=I(xt,-3.05,-2.82),t0=.045+F*.084,[e0,O]=s0(kt,V,t0),r0=I(xt,.68,.85)-.28*Math.abs(t0-.38);E(bt,0,Bt,e0,r0,O,.017,.006,k);for(let a0=0;a0<3;a0++){const l0=.33+a0*.23,[P0,u0]=s0(kt,V+I(xt,-.055,.078),t0+I(xt,-.045,.045)),G0=r0*l0+.105;E(bt+(e0-bt)*l0,r0*l0,Bt+(O-Bt)*l0,P0,G0,u0,.006,.002,k),G(P0,G0,u0,I(xt,.112,.156),52,a0===2?2:1,l,.084,void 0,ot)}}{((e0,O,r0,a0,l0)=>{for(let P0=0;P0<l0*T;P0++){const u0=S()*O,K0=(S()<.5?-1:1)*(r0-.03-Math.pow(S(),3)*.4),V0=e0.ox+e0.ax*u0+e0.cx*K0,z0=e0.oz+e0.az*u0+e0.cz*K0;S()<.62?Rt(g,V0,a0+.006,z0,-Math.PI/2+I(S,-.45,.45),S()*6.3,I(S,-.3,.3),I(S,.04,.065),yn(S).multiplyScalar(I(S,.85,1.25))):Rt(z,V0,a0+.012,z0,-Math.PI/2+I(S,-.6,.6),S()*6.3,I(S,-.6,.6),I(S,.07,.11),new Mt(I(S,.42,.58),I(S,.28,.38),I(S,.1,.16)))}})(Fe,To,we,te,64);const V=vt(60613);((e0,O,r0,a0,l0,P0)=>{for(let u0=0;u0<P0;u0++){const G0=I(V,O,r0),V0=(u0%2===0?-1:1)*(a0-I(V,.28,.8)),z0=Math.round(I(V,7,15));for(let m0=0;m0<z0;m0++){const A0=Math.pow(V(),.7)*I(V,.16,.32),_0=V()*Math.PI*2,T0=G0+Math.cos(_0)*A0*1.6,I0=Math.max(-a0+.22,Math.min(a0-.22,V0+Math.sin(_0)*A0)),W0=e0.ox+e0.ax*T0+e0.cx*I0,O0=e0.oz+e0.az*T0+e0.cz*I0;if(V()<.72)Rt(g,W0,l0+.006+m0*4e-4,O0,-Math.PI/2+I(V,-.3,.3),V()*6.3,I(V,-.25,.25),I(V,.075,.11),yn(V).multiplyScalar(I(V,1,1.3)));else{const et=V()<.5?new Mt(I(V,.5,.62),I(V,.33,.42),I(V,.1,.15)):new Mt(I(V,.32,.42),I(V,.2,.26),I(V,.08,.12));Rt(z,W0,l0+.02,O0,-Math.PI/2+I(V,-.7,.7),V()*6.3,I(V,-.9,.9),I(V,.11,.16),et)}}}})(Fe,1,To-.3,we,te,3)}for(const F of o.climbers){const V=F.q[0]-F.p[0],t0=F.q[1]-F.p[1],e0=Math.hypot(V,t0);if(e0<1)continue;const O=V/e0,r0=t0/e0,[a0,l0]=Bo(...F.p),P0=a0>29&&a0<29.6&&l0<-1.7&&l0>-2.1,u0=a0>8&&a0<26.1&&Math.abs(l0)<2.3||P0||F.hidden||w2(F.p,F.q)||U2(F.p,F.q)==="traced"?Q0():void 0,[G0,K0]=wt(kt,...F.p),V0=Math.hypot(G0+3.384,K0-2.459)<.05&&Math.abs(e0-17.1)<.05&&Math.abs(F.top-1.95)<.01,[z0,m0]=wt(Ve,...F.p),A0=Math.abs(z0-1.205)<.02&&Math.abs(m0+1.261)<.02,_0=Math.max(1,Math.floor(e0/3.2));for(let T0=0;T0<_0;T0++){if(c()>.8&&F.base===void 0)continue;const I0=(T0+.5)*(e0/_0)+(F.base===void 0?I(c,-.6,.6):0),W0=F.base===void 0?I(c,1.4,2.6):e0,O0=F.p[0]+O*(F.stemAt??I0)+F.n[0]*.12,mt=F.p[1]+r0*(F.stemAt??I0)+F.n[1]*.12;if(n(O0,mt,.05))continue;const et=V0&&T0===0?Q0():void 0,ut=0;E(O0-F.n[0]*.06,ut,mt-F.n[1]*.06,O0-F.n[0]*.04,F.top*.7,mt-F.n[1]*.04,.045,.028);for(let $0=0;$0<2;$0++){const ct=I(c,-.5,.5);c(),E(O0-F.n[0]*.04,F.top*.45,mt-F.n[1]*.04,O0+O*ct-F.n[0]*.03,F.top-I(c,.3,.6),mt+r0*ct-F.n[1]*.03,.018,.01)}const H0=Math.round(W0*62*T);for(let $0=0;$0<H0;$0++){const ct=I(c,-.5,.5)*W0,zt=Math.pow(c(),.7),qt=F.top+.2-zt*(F.base===void 0?Math.min(2.4,F.top*.85):F.top-F.base)*(.55+.45*Math.cos(ct*1.4));if(qt<.25)continue;const Ft=.08+I(c,0,.3)*(1-zt*.6)+(qt>F.top-.25?I(c,-.35,.05):0),Et=I(c,.14,.26),Yt=c(),_t=Math.round(I(c,14,26)),Xt=yn(c);Yt<.25&&Xt.setRGB(I(c,.42,.55),I(c,.01,.03),I(c,.08,.14));for(let ee=0;ee<_t+14;ee++){const Jt=I(c,-1,1)*Et,ne=I(c,-1,.6)*Et,he=I(c,-.4,1)*Et,ge=F.p[0]+O*(I0+ct+Jt)+F.n[0]*(Ft+he),fe=qt+ne,ye=F.p[1]+r0*(I0+ct+Jt)+F.n[1]*(Ft+he);if(fe<.15||n(ge,ye,-.05)&&fe<2)continue;const ro=A0&&wt(Ve,ge,ye)[0]<1.99?Uo([l.mats,l.cols,v.mats,v.cols]):void 0;if(ee<_t){const qo=Xt.clone().multiplyScalar(I(c,.8,1.15));Rt(v,ge,fe,ye,c()*6,c()*6,c()*6,I(c,.045,.07),qo)}else Rt(l,ge,fe,ye,c()*6,c()*6,c()*6,I(c,.08,.12),$t(c,1));ro==null||ro()}}for(const $0 of[1.2,2,2.8]){if(F.base!==void 0||$0>F.top-.15||$0<ut+.3)continue;const ct=F.p[0]+O*I0+F.n[0]*.035,zt=F.p[1]+r0*I0+F.n[1]*.035;p.obox(ct,zt,O,r0,W0+.4,.008,$0-.004,$0+.004)}et==null||et(),A.push({x:O0,z:mt,kind:"cicada"})}if(V0){const T0=vt(2203),I0=vt(22033),W0=(O0,mt,et=!1)=>{const ut=o0(O0.map(([H0,$0],ct)=>{const[zt,qt]=wt(kt,F.p[0]+O*H0+F.n[0]*.094,F.p[1]+r0*H0+F.n[1]*.094);return[zt,qt,$0,mt*.77**ct]}));for(let H0=1;H0<O0.length;H0++)if(!(O0[H0][1]<.9))for(let $0=0;$0<4;$0++){const ct=ut.getPoint((H0-1+($0+.85)/4)/(O0.length-1)),zt=($0%2?-1:1)*I(I0,.065,.19),qt=I(I0,.032,.125),Ft=ct.clone().add(new n0(O*zt+F.n[0]*qt,I(I0,-.14,.09),r0*zt+F.n[1]*qt));E(ct.x,ct.y,ct.z,Ft.x,Ft.y,Ft.z,.004,.0015,k);for(let Et=0;Et<Math.round(17*T);Et++){const{x:Yt,y:_t,z:Xt}=ct.clone().lerp(Ft,T0());et&&Et%5===0&&Rt(v,Yt,_t,Xt,T0()*6,T0()*6,T0()*6,.063,yn(T0)),Rt(l,Yt,_t,Xt,I(T0,.2,2.9),T0()*6.28,T0()*6.28,I(T0,.082,.153),$t(T0,1).multiplyScalar(I(T0,.4,.95)))}}};W0([[1.33,0],[1.26,.54],[1.46,.96],[1.23,1.25],[1.05,1.73],[.65,1.91]],.047),W0([[1.46,.96],[1.79,1.05],[2.02,1.52],[1.91,1.88]],.024),W0([[1.26,.54],[.93,.85],[.89,1.31],[.52,1.64]],.022),W0([[.65,1.91],[.41,1.88],[.18,1.75],[.16,1.46]],.014,!0),W0([[1.05,1.73],[.98,1.87],[1.28,1.92],[1.43,1.72]],.014),W0([[2.02,1.52],[2.24,1.56],[2.42,1.86]],.012),W0([[3.32,0],[3.23,.57],[3.59,.81],[3.23,1.21],[3.29,1.79]],.036),W0([[3.23,1.21],[2.97,1.15],[2.79,1.63],[2.48,1.87]],.019),W0([[1.91,1.88],[1.65,1.79],[1.56,1.51]],.013),W0([[2.79,1.63],[3.07,1.78],[3.33,1.94],[3.49,1.66]],.016),W0([[3.59,.81],[3.72,1.12],[3.58,1.41],[3.61,1.72]],.018)}u0==null||u0()}const Dt=(F,V,t0,e0,O)=>{if(n(F,V,.3))return;const r0=vt(Math.round(F*1009+V*1709)),a0=vt(Math.round(V*1777+F*379)),l0=new n0(F+I(r0,-.14,.14),t0*.49,V+I(r0,-.14,.14));E(F,0,V,l0.x,l0.y,l0.z,.16,.11);const P0=O?6:5;for(let u0=0;u0<=P0;u0++){const G0=u0*2*Math.PI/P0+I(r0,-.25,.25),K0=u0===P0?0:e0*I(r0,.36,.52),V0=new n0(F+Math.cos(G0)*K0,t0*(u0===P0?.87:I(r0,.65,.78)),V+Math.sin(G0)*K0);E(l0.x,l0.y,l0.z,V0.x,V0.y,V0.z,.084,.043);for(let z0=0;z0<6;z0++){const m0=G0+z0*2.4,A0=e0*I(r0,.11,.27),_0=V0.clone().add(new n0(A0*Math.cos(m0),e0*I(r0,-.025,.21),A0*Math.sin(m0)));E(V0.x,V0.y,V0.z,_0.x,_0.y,_0.z,.034,.012);const T0=e0*I(r0,.14,.21);W(_0.x,_0.y,_0.z,T0*.82,.84);for(let I0=0;I0<18;I0++){const W0=I0*2.4+m0,O0=(I0+.5)/9-1,mt=Math.sqrt(1-O0*O0),et=new n0(Math.cos(W0)*mt,O0*.84,Math.sin(W0)*mt).multiplyScalar(T0),ut=_0.clone().addScaledVector(et,.53),H0=_0.clone().add(et);E(_0.x,_0.y,_0.z,H0.x,H0.y,H0.z,.011,.004);for(let $0=0;$0<Math.ceil(6+6*T);$0++){const ct=H0.clone().lerp(ut,a0()*.42);Rt(l,ct.x,ct.y,ct.z,I(a0,.55,2.25),Math.PI/2-W0+I(a0,-1.35,1.35),I(a0,-.75,.75),I(a0,.1,.18),$t(a0,z0%3===0?2:0))}}}}q.push({x:F,z:V,r:.3}),A.push({x:F,z:V,kind:"cicada"})},tt=(F,V,t0,e0,O)=>{const r0=vt(Math.round(F*1009+V*1709)),a0=vt(Math.round(V*1777+F*379)),l0=(z0,m0,A0,_0)=>E(z0.x,z0.y,z0.z,m0.x,m0.y,m0.z,A0,_0,k),P0=new n0(F,0,V),u0=new n0(F+O[0],t0*.4,V+O[1]),G0=P0.clone().lerp(u0,.5).add(new n0(-O[0]*.12,0,-O[1]*.12));l0(P0,G0,.17,.145),l0(G0,u0,.145,.125);const K0=(z0,m0,A0,_0,T0)=>{const I0=$t(a0,T0?0:2).multiplyScalar(1.4);Rt(h,z0.x,z0.y,z0.z,A0,m0,I(a0,-.45,.45),_0*I(a0,.85,1.25),I0)},V0=7;for(let z0=0;z0<V0;z0++){const m0=z0===V0-1,A0=z0*2*Math.PI/(V0-1)+I(r0,-.25,.25),_0=(W0,O0,mt=A0)=>new n0(u0.x+Math.cos(mt)*W0*e0,O0*t0,u0.z+Math.sin(mt)*W0*e0),T0=_0(m0?.05:.2,I(r0,.56,.61)),I0=_0(m0?.1:I(r0,.42,.5),I(r0,.72,.8));l0(u0,T0,.082,.056),l0(T0,I0,.056,.032);for(let W0=0;W0<7;W0++){const O0=A0+(m0?W0*.9:(W0-3)*.23)+I(r0,-.1,.1),mt=m0?I(r0,.12,.4):W0%2?I(r0,.52,.72):I(r0,.74,.93),et=_0(mt,.97-.4*mt*mt+I(r0,-.07,.06),O0),ut=T0.clone().lerp(I0,I(r0,.45,1)),H0=ut.clone().lerp(et,.55).add(new n0(0,.05*t0,0));l0(ut,H0,.024,.015),l0(H0,et,.015,.006);const $0=Math.ceil(10+8*T);for(let ct=0;ct<$0;ct++){const zt=Math.sqrt((ct+.5)/$0),qt=zt<.5?ut.clone().lerp(H0,zt*2):H0.clone().lerp(et,zt*2-1);K0(qt,-Math.PI/2-O0+I(a0,-1.5,1.5)*(1.25-.6*zt),I(a0,-.55,.3)-.4*zt,1.55,ct%3===0)}}}q.push({x:F,z:V,r:.3}),A.push({x:F,z:V,kind:"cicada"})},dt=(F,V,t0)=>{const e0=F+I(c,-.4,.4),O=V+I(c,-.4,.4);E(F,0,V,e0,t0,O,.26,.2,P),E(e0,t0-.6,O,e0,t0+.15,O,.3,.34,P);const r0=26;for(let a0=0;a0<r0;a0++){const l0=a0%3===0,P0=l0?I(c,.35,.75):I(c,-.45,.1),u0=a0*2.399+c()*.25;Rt(i,e0,t0+(l0?.12:0),O,P0,u0,I(c,-.15,.15),(l0?.75:1)*I(c,.9,1.15),$t(c,2))}q.push({x:F,z:V,r:.35})},pt=(F,V,t0)=>{E(F,0,V,F,t0*.3,V,.12,.1);const e0=new Po(.06,.5,t0-.7,10,6),O=e0.getAttribute("position");for(let a0=0;a0<O.count;a0++){const l0=O.getY(a0)/(t0-.7)+.5,P0=Math.sin(Math.min(1,(1-l0)*1.25)*Math.PI*.5)*.5+.04,u0=Math.atan2(O.getZ(a0),O.getX(a0)),G0=P0*(.9+.15*Math.sin(u0*5+l0*9));O.setXYZ(a0,Math.cos(u0)*G0,O.getY(a0),Math.sin(u0)*G0)}e0.computeVertexNormals(),e0.translate(F,.7+(t0-.7)/2,V),b.push(e0);const r0=Math.round(1700*T);for(let a0=0;a0<r0;a0++){const l0=c(),P0=.6+l0*(t0-.6),u0=.55*Math.sin(Math.min(1,(1-l0)*1.25)*Math.PI*.5)*(.85+.25*c())+.05,G0=c()*Math.PI*2;Rt(r,F+Math.cos(G0)*u0,P0,V+Math.sin(G0)*u0,I(c,-1.2,0),G0+Math.PI/2,I(c,-.5,.5),I(c,.13,.18),$t(c,1))}},[ft,it]=s0(kt,-2.93,-.24);if(!n(ft,it,.3)){const F=vt(22031);o0([[-2.93,-.24,0,.154],[-2.92,-.24,.32,.096],[-2.96,-.18,1.14,.107],[-2.91,-.14,1.98,.117],[-2.94,-.07,2.25,.099],[-2.86,.36,2.56,.051],[-2.84,.58,2.95,.018]]),o0([[-2.91,-.14,1.98,.086],[-2.88,-.44,2.16,.076],[-2.86,-.88,2.24,.061],[-2.89,-1.12,2.39,.038],[-2.82,-1.29,2.74,.012]]);const V=vt(22034);for(const t0 of[-1,1]){const e0=t0<0?-.88:.36,O=t0<0?2.24:2.56;for(let r0=0;r0<5;r0++){const a0=I(F,-3.05,-2.42),l0=t0*(.32+r0*.29),P0=I(F,2.71,3.16),u0=o0([[-2.86,e0,O,.033],[(a0-2.86)/2,e0*.45+l0*.55,O+(P0-O)*.37,.021],[a0,l0,P0,.008]]),[G0,K0]=s0(kt,a0,l0);G(G0,P0,K0,I(F,.26,.41),162,1,l,.155,void 0,V);const V0=u0.getPoint(.64),[z0,m0]=s0(kt,a0+.115,l0+t0*.09),A0=Math.max(2.45,P0-.28);E(V0.x,V0.y,V0.z,z0,A0,m0,.014,.003,k),G(z0,A0,m0,I(F,.124,.195),59,1,l,.14,void 0,V)}}}Dt(-149.3,37,4.6,2.6,!0),Dt(-147.2,42.8,4.2,2.4,!0),Dt(-168.46,11.7,6,3.4,!1),Dt(-163,15.9,5.2,3,!1),Dt(-175.35,7,4.4,3,!0),Dt(-158.37,62.56,4,2.2,!0),Dt(-139,47,5,3,!1),Dt(-166.5,79.7,4.2,2.4,!0);const At=Q0();dt(-188.4,75.6,9),At();for(const[F,V,t0]of[[-197.6,59.5,12],[-186,31,11.5],[-136,30,12.5],[-171,92,10.5],[-152,90,12],[-190,12,10]])dt(F,V,t0);for(const[F,V,t0]of[[-187.5,22,9],[-187,18,8.5],[-133.5,56,8],[-178,86,9.5],[-160.5,70.5,8]])pt(F,V,t0);const Ct=(F,V,t0)=>{for(let O=0;O<34;O++){const r0=O/34,a0=.15+r0*1.15,l0=new Mt(I(c,.1,.14),I(c,.2,.25),I(c,.15,.19));Rt(f,F,.04,V,-a0,O*2.399+c()*.2,0,t0*(1.05-r0*.45)*I(c,.9,1.1),l0)}q.push({x:F,z:V,r:.35*t0+.2})},i0=(F,V,t0=1)=>{for(let e0=0;e0<12;e0++){const O=c()*6.3,r0=I(c,.1,.6);E(F,0,V,F+Math.sin(O)*Math.sin(r0)*.5*t0,Math.cos(r0)*.5*t0,V+Math.cos(O)*Math.sin(r0)*.5*t0,.012*t0,.01*t0),Rt(f,F+Math.sin(O)*Math.sin(r0)*.5*t0,Math.cos(r0)*.5*t0,V+Math.cos(O)*Math.sin(r0)*.5*t0,-r0-.2,O,I(c,-.3,.3),I(c,.5,.75)*t0,$t(c,0))}for(let e0=0;e0<4;e0++){const O=F+I(c,-.25,.25),r0=I(c,.85,1.1)*t0,a0=V+I(c,-.25,.25);E(F,0,V,O,r0,a0,.009*t0,.005*t0),Rt(m,O,r0,a0,0,c()*6,1.4,.06,new Mt(.8,.28,.03))}q.push({x:F,z:V,r:.4})};dt(-169.9,11.6,5.4);const E0=Q0();dt(-169.7,28.4,4.3),E0(),i0(-178.87,26.5,2.4),i0(-178.15,26.19,2.1);const N0=Q0();i0(-172.2,28.4),N0(),Ct(-178,28.1,.75),Ct(-183.1,12.5,.9),Ct(-169.4,12.2,.7);const B0=(F,V,t0,e0,O,r0,a0=0,l0=0)=>{const P0=Math.hypot(t0-F,e0-V),u0=(t0-F)/P0,G0=(e0-V)/P0,K0=new dn(P0-a0,O-.08,r0-.1);if(l0>0){const z0=K0.getAttribute("position");for(let m0=0;m0<z0.count;m0++)z0.getX(m0)<0&&z0.setX(m0,z0.getX(m0)+l0)}K0.rotateY(-Math.atan2(G0,u0)),K0.translate((F+t0-a0*u0)/2,(O-.08)/2,(V+e0-a0*G0)/2),b.push(K0);const V0=Math.round(P0*r0*260*T);for(let z0=0;z0<V0;z0++){const m0=I(c,0,P0-a0),A0=c();let _0=I(c,-.5,.5)*r0,T0=I(c,.05,O);A0<.4?T0=O+I(c,-.04,.02):_0=(A0<.7?-.5:.5)*r0+I(c,-.03,.03);const I0=m0<l0?Uo([r.mats,r.cols]):void 0;Rt(r,F+u0*m0-G0*_0,T0,V+G0*m0+u0*_0,I(c,-1.5,1.5),c()*6.3,I(c,-1,1),.07*I(c,.8,1.2),$t(c,1)),I0==null||I0()}for(let z0=.3;z0<P0-a0;z0+=.6)q.push({x:F+u0*z0,z:V+G0*z0,r:r0*.5+.05})};for(const[F,V,t0]of[[-.69,.2,.96],[.2,3.1,1.27],[3.1,12,1.54],[12,19,1.42]]){const e0=F<=.2?Q0(!0):void 0,O=F===3.1?4.75-F:0;B0(...s0(Ot,F,1.23),...s0(Ot,V,1.23),t0,.59,0,O);for(let r0=F+.28;r0<V;r0+=.47){const[a0,l0]=s0(Ot,r0,1.11),P0=r0<F+O?Q0(!0):void 0;G(a0,t0-.1,l0,.24,95,0,l,.072,{col:()=>new Mt(.36,.45,.84),frac:.24,sc:m,size:.043}),P0==null||P0()}e0==null||e0()}{const F=vt(22862540),V=new dn(2,2,2,27,9,6).toNonIndexed(),t0=V.getAttribute("position");for(let O0=0;O0<t0.count;O0++){const mt=t0.getX(O0),et=t0.getY(O0),ut=t0.getZ(O0),H0=Qt.smoothstep(et,.35,1),$0=1-Qt.smoothstep(mt,-1,-.74),ct=1.63+1.49*mt+$0*(.093*ut*ut+.06*H0),zt=Qt.smoothstep(ct,2.02,3.1),qt=1.29-.15*$0+.044*Math.sin(ct*5+ut)+.024*Math.cos(13*ct-ut)-.047*ut*ut,Ft=Qt.lerp(qt,1.46,zt),Et=et===-1?-.01:.24+(Ft-.24)*(.5+.5*et),Yt=Qt.clamp(.235+.2*ct,.425,.835),_t=1-Qt.smoothstep(Et-Yt,.03,.35),Xt=1.284+ut*(.235-.042*H0-.046*$0)+.013*Math.sin(9*ct+et),ee=Qt.lerp(Xt,1.23+.245*ut,zt),Jt=Qt.lerp(ee,.984+.009*Math.sin(13*ct),_t*Math.max(0,-ut)),[ne,he]=s0(Ot,ct,Jt);t0.setXYZ(O0,ne,Et,he)}V.computeVertexNormals(),b.push(V);const e0=new n0,O=new n0,r0=new n0,a0=new n0,l0=new n0,P0=new n0,u0=new n0,G0=new Ze,K0=new n0,V0=new n0,z0=vt(25402286),m0=vt(22862541),A0=new ln(e0,O,r0);for(let O0=0;O0<t0.count;O0+=3){e0.fromBufferAttribute(t0,O0),O.fromBufferAttribute(t0,O0+1),r0.fromBufferAttribute(t0,O0+2),A0.getNormal(a0);const mt=-a0.x*Ot.cx-a0.z*Ot.cz,et=-a0.x*Ot.ax-a0.z*Ot.az,ut=Math.max(.08,mt,et*1.52,a0.y*.55),H0=Math.floor(685*Math.sqrt(T)*A0.getArea()*ut+F());for(let $0=0;$0<H0;$0++){u0.lerpVectors(e0,O,F()).lerp(r0,1-Math.sqrt(F()));const[ct,zt]=wt(Ot,u0.x,u0.z);if(u0.y<Math.min(.87,Math.max(.45,.26+.2*ct)))continue;P0.set(0,1,0),Math.abs(a0.y)>.94&&P0.set(1,0,0),P0.cross(a0).normalize().applyAxisAngle(a0,z0()*Math.PI);const qt=Qt.smoothstep(u0.y,.58,1.37),Ft=Qt.smoothstep(ct,2.16,3.1),Et=Qt.smoothstep(ct,.31,2.95)*(.36+.64*qt),Yt=$t(z0,z0()<.26+.55*Et?2:1).multiplyScalar((I(z0,.86,1.51)+.28*qt)*(1+.19*Et));Yt.r*=1+.28*qt+.21*Et,Yt.b*=1-.14*qt-.17*Et;for(const _t of[-1,1]){l0.copy(P0).multiplyScalar(_t).addScaledVector(a0,I(z0,.27,.83)),l0.y+=I(z0,-.21,.16)+.25*qt,l0.normalize(),K0.crossVectors(l0,a0).normalize().applyAxisAngle(l0,I(z0,-.62,.62)),G0.makeBasis(K0,l0,V0.crossVectors(K0,l0));const Xt=.89*(zt-.921);G0.scale(V0.setScalar(Math.min(Xt,I(z0,.049-.01*Ft,.09-.025*Ft)))).setPosition(u0),r.add(G0,Yt.clone().multiplyScalar(I(z0,.79,1.18)))}if(u0.y>1.01&&zt<1.26&&m0()<.031){const _t=new Mt(.35,.48,.91).multiplyScalar(I(m0,.81,1.13));for(let Xt=0;Xt<4;Xt++)Rt(m,u0.x,u0.y,u0.z,m0()*6,Xt*2.4,m0()*6,I(m0,.024,.043),_t)}}}const _0=new dn(2,2,2,20,9,5).toNonIndexed(),T0=_0.getAttribute("position");for(let O0=0;O0<T0.count;O0++){const mt=T0.getX(O0),et=T0.getY(O0),ut=T0.getZ(O0),H0=4.033+.941*mt,$0=Qt.smoothstep(H0,3.1,3.44),ct=Qt.smoothstep(H0,3.77,4.38),zt=ct*Math.sin(Math.PI*Qt.clamp((H0-3.77)/1.31,0,1)),qt=ut*ut*Qt.smoothstep(et,.48,1),Et=.588+(1.46+$0*(.029+.019*Math.sin(H0*9+ut)-.043*qt)+zt*(.21-.109*qt+.016*Math.cos(21*H0))-.588)*(.5+.5*et),Yt=Qt.smoothstep(Et,.845,1.22),Xt=1.23+(.245+$0*(.009*Math.sin(H0*11+et)-.046*qt)+zt*(.02-.08*et*et))*ut+$0*(.042-.018*ct)*(1-Yt),[ee,Jt]=s0(Ot,H0,Xt);T0.setXYZ(O0,ee,Et,Jt)}_0.computeVertexNormals(),b.push(_0);const I0=vt(22862544),W0=vt(22862555);for(let O0=0;O0<T0.count;O0+=3){A0.setFromAttributeAndIndices(T0,O0,O0+1,O0+2),A0.getNormal(a0);const mt=-a0.x*Ot.cx-a0.z*Ot.cz,et=Math.max(0,mt,a0.y*.36),ut=Math.floor(1990*Math.sqrt(T)*A0.getArea()*et+I0());for(let H0=0;H0<ut;H0++){u0.lerpVectors(e0,O,I0()).lerp(r0,1-Math.sqrt(I0()));const[$0,ct]=wt(Ot,u0.x,u0.z);if(u0.y<.865)continue;const zt=Qt.smoothstep($0,3.82,4.49),qt=I(I0,.042,.067)+zt*I(I0,.009,.032),Ft=Math.min(qt,.88*(5.02-$0),.88*(ct-.922));if(Ft<.029)continue;P0.set(0,1,0),Math.abs(a0.y)>.94&&P0.set(1,0,0),P0.cross(a0).normalize().applyAxisAngle(a0,I0()*6.28),l0.copy(P0).addScaledVector(a0,I(I0,.36,1.12)),l0.y+=I(I0,-.17,.56),l0.normalize(),K0.crossVectors(l0,a0).normalize().applyAxisAngle(l0,I(I0,-.58,.58)),G0.makeBasis(K0,l0,V0.crossVectors(K0,l0)),G0.scale(V0.setScalar(Ft)).setPosition(u0);const Et=Qt.smoothstep(u0.y,.86,1.45),Yt=Qt.smoothstep($0+.055*Math.sin(18*u0.y),4.13,4.97),_t=$t(I0,I0()<.81-.19*zt?2:0);_t.r*=1.31+.19*Et-.09*zt,_t.b*=.78-.09*Et+.12*zt,_t.multiplyScalar((I(I0,.94,1.82)+Et*.42)*(.8+.2*Et)*(1-.35*Yt)),r.add(G0,_t),mt>.55&&W0()<zt*(.13+.32*Yt)*Et&&(l0.applyAxisAngle(a0,I(W0,1.45,3.17)),K0.crossVectors(l0,a0).normalize(),G0.makeBasis(K0,l0,V0.crossVectors(K0,l0)),G0.scale(V0.setScalar(Ft*I(W0,.72,.98))).setPosition(u0),r.add(G0,_t.multiplyScalar(I(W0,1.15,1.45))))}}}for(const F of[-1,1]){const V=s0(je,-.3,F*1.6),t0=s0(je,-3.7,F*1.6),e0=ii(...s0(je,-1.5,F*1.6))?Q0():void 0;B0(...V,...t0,F>0?1.1:.74,.68),e0==null||e0()}B0(Kt.x0+.6,Kt.z1-.55,Kt.x1-2.2,Kt.z1-.55,.85,.7,Kt.x1-2.2-x3),B0(Kt.x0+.5,Kt.z0+.8,Kt.x0+.5,Kt.z1-2.6,.95,.7),B0(Kt.x0+1.2,Kt.z0+.5,Kt.x1-3,Kt.z0+.5,.8,.6);{const F=Math.round(9e3*T);for(let V=0;V<F;V++){const t0=I(c,Kt.x0+.9,Kt.x1-.3),e0=I(c,Kt.z0+.9,Kt.z1-1);if(ir(t0,e0))continue;const O=new Mt(I(c,.05,.1),I(c,.12,.2),I(c,.025,.045)),r0=ii(t0,e0)?Uo([x.mats,x.cols]):void 0;Rt(x,t0,0,e0,I(c,-.35,.35),c()*6.3,I(c,-.3,.3),I(c,.06,.11),O),r0==null||r0()}}for(const F of Ur.trees.slice(1)){const[V,t0]=F.point;E(V,0,t0,V,F.trunk+.54,t0,.065,.04),G(V,F.trunk+F.crownHeight/2,t0,F.crown/2,960,1,l,.076),q.push({x:V,z:t0,r:.15})}for(const F of ts.cypresses)pt(F.at[0],F.at[1],F.height);for(const F of Cs.planters){const V=F.id===ts.lamp.bed?Q0(!0):void 0,t0=(F.o[0]+F.o[1])/2;B0(...s0(Ve,F.s[0],t0),...s0(Ve,F.s[1],t0),F.planting.height,.34);for(let e0=F.s[0]+.2;e0<F.s[1];e0+=.37){const[O,r0]=s0(Ve,e0,t0),a0=F.id==="elena-south-east-bed-mouth"&&e0<1.8,l0=I(R0,1.14,1.38);G(O,a0?l0-.075:l0,r0,a0?.159:.245,126,0,l,.068,{col:()=>new Mt(.85,.15,.025),frac:.12,sc:m,size:.044})}V==null||V()}{const F=vt(23302358),V=vt(23302367),t0=new dn(2,2,2,32,10,4).toNonIndexed(),e0=t0.getAttribute("position");for(let H0=0;H0<e0.count;H0++){const $0=e0.getX(H0),ct=e0.getY(H0),zt=e0.getZ(H0),qt=1-Qt.smoothstep($0,-1,-.72),Ft=Qt.smoothstep(ct,.38,1),Et=3.51+1.64*$0+qt*.07*zt*zt-.035*(1-qt)*Ft,_t=.097+(1.28-.94*qt+.042*Math.cos(6*Et+zt)+.026*Math.sin(15*Et)-.042*zt*zt-.097)*(.5+.5*ct),Xt=Qt.smoothstep(_t,.16,.39),ee=.012*Math.sin(11*Et+5*ct),Jt=-1.125+.072*zt+Xt*(.041-.014*Ft+ee+zt*(.047-.021*Ft-.021*qt)),[ne,he]=s0(Ve,Et,Jt);e0.setXYZ(H0,ne,_t,he)}t0.computeVertexNormals(),b.push(t0);const O=new ln,r0=new n0,a0=new n0;for(let H0=0;H0<e0.count;H0+=3){O.setFromAttributeAndIndices(e0,H0,H0+1,H0+2),O.getNormal(r0);const $0=r0.x*Ve.cx+r0.z*Ve.cz,ct=Math.max($0,Math.abs(r0.x*Ve.ax+r0.z*Ve.az),r0.y,0),zt=Math.floor(O.getArea()*ct*2130*Math.sqrt(T)+F());for(let qt=0;qt<zt;qt++){a0.lerpVectors(O.a,O.b,F()).lerp(O.c,1-Math.sqrt(F()));const[,Ft]=wt(Ve,a0.x,a0.z),Et=Math.min(I(F,.052,.085),.87*(Ft+1.222),.87*(a0.y-.153));if(Et<.036)continue;const Yt=$t(F,F()<.24?2:0).multiplyScalar(I(F,.86,1.53)+.32*a0.y);if(Rt(r,a0.x,a0.y,a0.z,I(F,.34,2.57),F()*6.28,F()*6.28,Et,Yt),a0.y>1.13&&$0>.2&&V()<.012)for(let _t=0;_t<4;_t++)Rt(m,a0.x,a0.y,a0.z,V()*6,_t*2.4,V()*6,.036,new Mt(.87,.081,.018))}}const l0=vt(23302196),P0=ts.lamp,u0=f.geo.getAttribute("position");for(const[H0,$0,ct]of[[1.076,-1.134,.18],[1.19,-1.108,.27],[1.29,-1.148,.14],[1.71,-1.124,.22],[1.832,-1.123,.32],[1.97,-1.095,.21]])for(let zt=0;zt<46;zt++){const[qt,Ft]=s0(Ve,H0+I(l0,-.036,.036),$0+I(l0,-.018,.018)),Et=I(l0,.54,1.18)*ct;l1.set(-I(l0,.16,1.08),2.4*zt,I(l0,-.3,.3),"YXZ"),zs.compose(K1.set(qt,.104,Ft),i1.setFromEuler(l1),ks.setScalar(Et));let Yt=!0;for(let _t=0;_t<u0.count;_t++){a0.fromBufferAttribute(u0,_t).applyMatrix4(zs);const[Xt,ee]=wt(Ve,a0.x,a0.z),Jt=.094*Et*Math.abs(u0.getY(_t));if(ee-Jt<-1.239||ee+Jt>-.856||Math.hypot(Xt-P0.s,ee-P0.o)<.096+Jt||a0.y-Jt<.168&&(Xt-Jt<.982||ee-Jt<-1.218||ee+Jt>-1.032)){Yt=!1;break}}Yt&&f.add(zs,$t(l0,2).multiplyScalar(I(l0,.71,1.85)))}const G0=vt(2265067);for(let H0=0;H0<24;H0++){const[$0,ct]=s0(Ve,1.143+I(G0,-.012,.012),-1.541+I(G0,-.012,.012)),zt=I(G0,.19,1.03);Rt(f,$0,-.001,ct,-zt,.55+I(G0,-.23,.305),I(G0,-.09,.09),I(G0,.073,.114)+.033*zt,$t(G0,2).multiplyScalar(I(G0,.82,1.68)))}const K0=(H0,$0,ct)=>{const[zt,qt]=s0(Ve,H0,$0);return new n0(zt,ct,qt)},V0=vt(22872330),z0=new n0,m0=(H0,$0,ct,zt)=>E(H0.x,H0.y,H0.z,$0.x,$0.y,$0.z,ct,zt),A0=[1.848,-1.073,1.288];let _0=K0(1.88,-1.146,.096);for(const[H0,$0,ct,zt]of[[1.831,-1.114,.39,.12],[1.879,-1.096,.75,.25],[1.809,-1.112,1.013,.19],[...A0,.41],[1.761,-1.031,1.552,.17],[1.923,-1.079,1.758,.26]]){const qt=K0(H0,$0,ct);m0(_0,qt,.015,.011),_0=qt;for(let Ft=0;Ft<4;Ft++){const Et=H0-zt*(1-.45*Ft),Yt=Ft===0?-.963:I(V0,-1.09,-.976),_t=K0(Et,Yt,ct+I(V0,-.075,.156));m0(qt,_t,.007,.003);for(let Xt=0;Xt<Math.round(48*T);Xt++)z0.lerpVectors(qt,_t,V0()),Rt(l,z0.x,z0.y,z0.z,V0()*3,2.4*Xt,V0()*6,I(V0,.038,.081),$t(V0).multiplyScalar(I(V0,.92,1.64)));if(Ft===0&&(ct<.4||ct>1.2))for(let Xt=0;Xt<9;Xt++)z0.lerpVectors(qt,_t,I(V0,.7,1)),Rt(m,z0.x,z0.y,z0.z,2.4*Xt,V0()*6,V0()*6,I(V0,.023,.043),new Mt(.92,I(V0,.035,.14),.012))}}const T0=vt(22872358),I0=(H0,$0,ct,zt=1)=>{const qt=new n0,Ft=new n0,Et=new n0,Yt=new n0,_t=new n0,Xt=new Ze;let ee=T0()*Math.PI;for(const[Jt,ne,he]of $0){const ge=K0(Jt,ne,he);m0(H0,ge,ct,.76*ct),ct*=.76,qt.subVectors(ge,H0).normalize();const fe=.011/(T*H0.distanceTo(ge));for(let ye=fe*T0();ye<1;ye+=fe*I(T0,.49,1.69)){z0.lerpVectors(H0,ge,ye),ee+=I(T0,.88,2.18),Ft.set(0,1,0),Math.abs(qt.y)>.93&&Ft.set(1,0,0),Ft.cross(qt).normalize().applyAxisAngle(qt,ee);const ro=zt*I(T0,.039,.067)*(.83+Math.min(.25,55*ct));for(const qo of[-1,1]){Et.copy(Ft).multiplyScalar(qo).applyAxisAngle(qt,I(T0,-.35,.35)),Et.addScaledVector(qt,I(T0,.16,.85)),Et.y+=I(T0,-.24,.42),Et.normalize(),Yt.crossVectors(Et,qt).normalize().applyAxisAngle(Et,I(T0,-.89,.89)),Xt.makeBasis(Yt,Et,_t.crossVectors(Yt,Et)),Xt.scale(_t.setScalar(ro*I(T0,.72,1.07))).setPosition(z0);const bn=$t(T0,T0()<.3?2:0).multiplyScalar(I(T0,.79,1.53));l.add(Xt,bn)}}H0=ge}return H0},W0=I0(K0(...A0),[[1.807,-1.274,1.372],[1.752,-1.483,1.318],[1.672,-1.627,1.263]],.008),O0=I0(W0,[[1.559,-1.551,1.168],[1.561,-1.464,1.029]],.005),mt=I0(W0,[[1.713,-1.636,1.093],[1.672,-1.616,.925]],.003);I0(O0,[[1.511,-1.397,.958],[1.423,-1.367,.892]],.003),I0(O0,[[1.559,-1.566,.907],[1.574,-1.533,.734]],.003);const et=I0(K0(1.831,-1.114,.39),[[1.697,-1.119,.305],[1.618,-1.235,.352],[1.575,-1.316,.344],[1.479,-1.335,.314]],.006,.68),ut=I0(et,[[1.323,-1.29,.289],[1.217,-1.283,.34]],.004);I0(et,[[1.409,-1.422,.364],[1.295,-1.478,.298]],.003),I0(et,[[1.606,-1.394,.396],[1.571,-1.411,.471]],.003),I0(ut,[[1.113,-1.236,.287],[1.067,-1.141,.277]],.003),I0(ut,[[1.177,-1.403,.337],[1.119,-1.488,.279]],.003),I0(ut,[[1.265,-1.169,.366],[1.319,-1.109,.313]],.003),I0(mt,[[1.686,-1.629,.821],[1.727,-1.606,.666]],.002),I0(mt,[[1.554,-1.54,.793],[1.531,-1.454,.692]],.002)}for(const F of nc){const[V,t0,e0,O]=F;for(let r0=0;r0<3800*T;r0++){const a0=c(),l0=c(),P0=A0=>(1-l0)*(V[A0]+(t0[A0]-V[A0])*a0)+l0*(O[A0]+(e0[A0]-O[A0])*a0),u0=P0(0),G0=P0(1),K0=I(c,-.38,.38),V0=c()*6.28,z0=I(c,.035,.076),m0=$t(c,2);Math.hypot(u0+154.68,G0-61.42)<.445||Rt(x,u0,.098,G0,K0,V0,0,z0,m0)}}{const F=vt(23422539);for(let V=0;V<3;V++){const t0=V*2.4;for(let e0=0;e0<5;e0++){const O=t0+I(F,-.35,.39),r0=.094+.016*e0+I(F,-.007,.007),a0=new Jo(1,0);a0.scale(I(F,.013,.027),I(F,.007,.014),I(F,.021,.043)),a0.rotateY(O+I(F,-.82,.82)),a0.translate(ht+r0*Math.sin(O),.095,X0+r0*Math.cos(O)),w.push(a0)}}for(let V=0;V<37;V++){const t0=F()*Math.PI*2,e0=I(F,.137,.257),O=ht+e0*Math.sin(t0),r0=X0+e0*Math.cos(t0),a0=F()<.39,l0=Math.floor(I(F,3,8));for(let P0=0;P0<l0;P0++){const u0=a0?new Mt(.29,.19,.058):$t(F,2),G0=I(F,.022,.047);l1.set(I(F,.43,1.26),t0+P0*2.4,I(F,-.21,.21),"YXZ"),K1.set(O+I(F,-.009,.009),.097,r0+I(F,-.009,.009)),ks.set(G0*I(F,1.55,2.65),G0,G0),x.add(zs.compose(K1,i1.setFromEuler(l1),ks),u0.multiplyScalar(I(F,.61,1.32)))}}}for(const F of[-1,1]){const[V,t0]=s0(De,-1.55,F*1.34);for(let r0=0;r0<24;r0++)Rt(d,V,te+.08,t0,-I(R0,.14,.83),r0*2.4,0,I(R0,.65,1.42),$t(R0,0));const[e0,O]=s0(De,Io-1.65,F*.83);p.obox(e0,O,1,0,.013,.013,2.82,3.46),G(e0,2.78,O,.36,325,1,l,.075);for(let r0=0;r0<6;r0++){const a0=r0*2.39;for(let l0=0;l0<11;l0++)Rt(l,e0+Math.cos(a0)*.22,2.73-l0*.05,O+Math.sin(a0)*.22,2.1,a0+l0,0,.135,$t(R0,0))}}dt(-122.57,81.95,7.1),Dt(-138.07,82.45,4.3,2.2,!0),Dt(-142.07,86.45,5.7,3.4,!1),Dt(-139.07,98.45,5.5,2.6,!1);for(const[F,V]of[[-138.53,90.98],[-138,92.04],[-137.45,93.42]])i0(F,V,2.6);B0(-137.88,92.2,-134.84,98.71,1.44,.8);for(let F=0;F<32;F++){const V=F/32,t0=-138.39+V*3.68,e0=90.36+V*8.22;G(t0,I(R0,1.27,1.48),e0,I(R0,.21,.32),90,1,l,.085,{col:()=>new Mt(.71,.024,.04),frac:.085,sc:m,size:.057})}B0(-134.96,98.59,-136.61,99.59,1.42,.66);for(let F=0;F<9;F++)G(-134.95-F*.2,1.37,98.66+F*.12,.235,80,1,l,.08,{col:()=>new Mt(.71,.024,.04),frac:.09,sc:m,size:.055});const Z0=Q0();B0(-135.95,83.3,-125,82.1,1.15,.65),B0(-124.9,82.1,-118.3,83.5,1.14,.69),Z0(),B0(-118.2,86.22,-117.1,93.57,1.04,.85);const Gt=Q0();B0(-118.6,94.7,-127.7,100.67,.87,.62,.74),Gt();for(const[F,V]of[[-123.85,81.3],[-121.22,81.9],[-118.35,87.51],[-118.17,88.23]])i0(F,V,2.38);const me=Q0();Dt(-112.4,84.9,5.7,3.3,!1),dt(-111.8,89.3,8.7),pt(-115.2,86.8,5.4),me();const ae=vt(23612202);for(const F of[-1,1]){const V=(a0,l0,P0)=>{const[u0,G0]=s0(kt,Xe.a0+a0,F*l0);return[u0,St+P0,G0]},t0=V(.58,1.18,0),e0=V(.26,1.09,1.19),O=V(.205,.99,2.28);E(...t0,...e0,.031,.019),E(...e0,...O,.019,.013);const r0=F>0?6:3;for(let a0=0;a0<r0;a0++){const l0=.24+.77*a0/(r0-1),P0=F>0&&(a0===2||a0===4||a0===5),u0=V(.095,l0+.08,2.47+ae()*.055),G0=V(-.21,l0,P0?2.74+ae()*.26:2.45+ae()*.12);E(...O,...u0,.01,.007),E(...u0,...G0,.007,.004);const K0=V(-.25,l0-.08,G0[1]-St-.16);E(...G0,...K0,.004,.002);for(const[V0,z0]of[[u0,G0],[G0,K0]])for(let m0=0;m0<29*T;m0++){const A0=ae(),_0=V0[0]+A0*(z0[0]-V0[0]),T0=V0[1]+A0*(z0[1]-V0[1]),I0=V0[2]+A0*(z0[2]-V0[2]);Rt(l,_0,T0,I0,ae()*3,m0*2.4,ae()*6,I(ae,.064,.125),$t(ae,1).multiplyScalar(I(ae,.78,1.68))),P0&&m0%4===0&&Rt(v,_0,T0,I0,ae()*6,ae()*6,ae()*6,.078,yn(ae))}}}const ie=vt(2361),Wt=(F,V,t0=.065)=>{const[e0,O]=s0(kt,Xe.a1-t0,F);return[e0,St+V,O]},Zt=Wt(-.74,.65),de=Wt(-.49,1.06);E(...Wt(-1.09,0,.2),...Zt,.026,.018),E(...Zt,...de,.018,.012);for(const F of[-.96,-.69,-.38,-.16,.31,.72,.94]){const V=Wt(F*.78-.13,I(ie,1.43,1.89)),t0=Wt(F,I(ie,1.94,2.24),.1);E(...de,...V,.008,.005),E(...V,...t0,.005,.002);for(let e0=0;e0<42*T;e0++){const O=ie(),r0=V[0]+O*(t0[0]-V[0]),a0=V[1]+O*(t0[1]-V[1]),l0=V[2]+O*(t0[2]-V[2]);Rt(l,r0,a0,l0,ie()*3,e0*2.4,ie()*6,I(ie,.055,.098),$t(ie,1))}}const ve=(F,V,t0,e0,O,r0,a0)=>{const l0=V<0||F<0,P0=l0?.138:.385,u0=vt(a0),G0=new Jo(1,3),K0=G0.getAttribute("position"),V0=_0=>Math.sign(_0)*Math.pow(Math.abs(_0),l0?.47:.86),z0=P0+O*.42;for(let _0=0;_0<K0.count;_0++){const T0=K0.getX(_0),I0=K0.getY(_0),W0=K0.getZ(_0),O0=Math.sin(8*T0+4*I0+12*W0+a0),mt=V+e0*V0(W0),[et,ut]=s0(v0,-F+t0*V0(T0)+.0101*mt,mt);K0.setXYZ(_0,et,z0+O*V0(I0)*(.58+.045*O0),ut)}G0.computeVertexNormals(),b.push(G0);const m0=new n0,A0=new n0;for(let _0=0;_0<r0*T;_0++){const T0=3*Math.floor(u0()*K0.count/3);if(m0.fromBufferAttribute(K0,T0).lerp(A0.fromBufferAttribute(K0,T0+1),u0()),m0.lerp(A0.fromBufferAttribute(K0,T0+2),1-Math.sqrt(u0())),m0.y<(l0?.198:P0+.004))continue;const I0=Qt.smoothstep(m0.y,z0,P0+O),W0=$t(u0,1).multiplyScalar(I(u0,.65,1.28)+.46*I0);l0||W0.multiplyScalar(.68),W0.r*=1.18+.3*I0,Rt(r,m0.x,m0.y,m0.z,I(u0,.25,1.82),_0*2.4,u0()*6.28,I(u0,.036,l0?.063:.074),W0)}};ve(1.128,-1.347,.162,.382,.235,2950,28001),ve(1.38,-1.128,.205,.161,.224,1820,28002),ve(1.17,1.27,.16,.22,.13,400,29671),ve(1.46,1.55,.21,.18,.16,460,29672),ve(1.23,1.91,.19,.22,.19,510,29673);for(const[F,[V,t0,e0,O]]of[[-1.33,.28,.121,.214],[-.94,.225,.133,.228],[-.55,.3,.141,.239],[-.09,.29,.117,.217],[.32,.23,.129,.215],[.77,.32,.134,.225],[1.27,.32,.12,.205]].entries())ve(-1.15,V,e0,t0,O,610,21970+F);const xe=vt(2197),Te=vt(2799),ze=[],$e=(F,V,t0)=>{const[e0,O]=s0(v0,F+.0101*V,V);return new n0(e0,t0,O)},to=(F,V,t0)=>{E(F.x,F.y,F.z,V.x,V.y,V.z,t0?.005:.009,.002,t0?y:ze);const e0=new n0,O=Math.round((t0?16:24)*T);for(let r0=0;r0<O;r0++){e0.lerpVectors(F,V,.09+.91*(r0+1)/O);const a0=t0?I(Te,.22,1.44):I(Te,1.32,2.68),l0=t0?I(Te,.031,.068):I(Te,.075,.148),P0=$t(Te,1).multiplyScalar(I(Te,.54,1.26));t0?P0.multiply(new Mt(1.74,1.11,1.44)):P0.multiply(new Mt(1.48,1.23,1.06)),Rt(t0?r:l,e0.x,e0.y,e0.z,a0,2.4*r0,Te()*6.28,l0,P0)}};for(let F=0;F<28;F++){const V=-1.53+F*.112,t0=$e(1.15,V,.115),e0=$e(I(xe,1.1,1.19),V,I(xe,.19,.28));E(t0.x,t0.y,t0.z,e0.x,e0.y,e0.z,.014,.009);for(let O=0;O<6;O++){const r0=$e(I(xe,1.01,1.3),V+I(xe,-.096,.096),I(xe,.34,.43)+.027*Math.cos(F*.45));to(e0,r0,!0)}}const Ke=F=>o0(F.map(([V,t0,e0,O])=>{const r0=$e(V,t0,e0),[a0,l0]=wt(kt,r0.x,r0.z);return[a0,l0,e0,O]}),ze),Mo=[Ke([[1.612,-.787,.085,.092],[1.607,-.796,.138,.085],[1.586,-.814,.235,.062],[1.594,-.846,.36,.057],[1.57,-.87,.62,.05],[1.55,-.76,1.07,.056],[1.61,-.89,1.38,.036],[1.64,-1.23,1.57,.021],[1.59,-1.55,1.66,.009]]),Ke([[1.628,-.965,.09,.063],[1.632,-.974,.138,.058],[1.65,-.976,.217,.044],[1.643,-1.002,.33,.041],[1.65,-1.01,.48,.039],[1.62,-.84,.91,.042],[1.59,-.62,1.24,.037],[1.64,-.21,1.42,.028],[1.62,.36,1.29,.019],[1.66,.85,1.59,.014],[1.61,1.29,1.51,.007]])];Ke([[1.58,-.82,.27,.018],[1.529,-.78,.163,.029],[1.45,-.74,.113,.008]]),Ke([[1.59,-.82,.238,.016],[1.627,-.727,.149,.022],[1.66,-.66,.108,.006]]),Ke([[1.65,-.986,.231,.012],[1.594,-1.033,.154,.022],[1.519,-1.062,.108,.007]]),Ke([[1.65,-.977,.207,.014],[1.701,-.948,.15,.019],[1.744,-.92,.106,.006]]);const xn=vt(21972799);for(const[F,V]of Mo.entries()){const t0=F===0?11:31;for(let e0=0;e0<t0;e0++){const O=V.getPointAt((F===0?.59:.38)+(F===0?.41:.62)*e0/(t0-1)),[r0,a0]=wt(v0,O.x,O.z),l0=$e(I(xe,1.38,1.66),a0+I(xe,-.13,.13),O.y+I(xe,-.33,.26));to(O,l0,!1);const P0=O.clone().lerp(l0,.64);to(P0,$e(r0-.0101*a0-.12,a0+I(xe,-.16,.16),l0.y+.14),!1);const u0=2+Math.floor(4*xn());for(let G0=0;G0<u0;G0++){const K0=O.clone().lerp(l0,I(xn,.22,.98)),V0=$e(I(xn,1.26,1.62),a0+I(xn,-.12,.12),K0.y+I(xn,-.23,.09));to(K0,V0,!1)}}}{const F=Fa.walls.find(z0=>z0.id===ts.sign.wall),[V,t0]=F.points,e0=Vt(V,[t0[0]-V[0],t0[1]-V[1]]),O=(z0,m0,A0)=>{const[_0,T0]=s0(e0,z0,-F.thickness/2-A0);return new n0(_0,m0,T0)},r0=vt(23422286),a0=vt(22862342),l0=(z0,m0,A0,_0,T0)=>{E(z0.x,z0.y,z0.z,m0.x,m0.y,m0.z,A0,_0);const I0=new n0;for(let W0=0;W0<Math.round(T0*T);W0++){I0.lerpVectors(z0,m0,r0());const O0=$t(r0,1).multiplyScalar(I(r0,.85,1.72));Rt(l,I0.x,I0.y,I0.z,I(r0,.44,2.62),W0*2.4,I(r0,-.8,.8),I(r0,.041,.083),O0)}},P0=O(1.76,.064,.29),u0=O(1.65,.52,.139),G0=O(1.71,.93,.115),K0=O(1.44,1.34,.136);l0(P0,u0,.026,.019,8),l0(u0,G0,.019,.014,16),l0(G0,K0,.014,.009,25);const V0=[[K0,[[1.18,1.42],[.92,1.38],[.66,1.49],[.46,1.51],[.26,1.43]]],[K0,[[1.23,1.24],[.95,1.3],[.62,1.25],[.41,1.18],[.22,1.08]]],[G0,[[1.35,.84],[1.12,.87],[.92,.76],[.58,.69]]],[u0,[[1.42,.62],[1.15,.6],[.94,.52]]]];for(const[z0,m0]of V0){let A0=z0;for(const[_0,[T0,I0]]of m0.entries()){const W0=O(T0,I0,I(r0,.11,.195));l0(A0,W0,.009-.0014*_0,.006-.001*_0,_0===0?19:10);const O0=O(T0+.04,I0+I(r0,-.07,.054),I(r0,.2,.26));l0(W0,O0,.003,.001,12);const mt=I0>1?5:3;for(let et=0;et<mt;et++){const ut=A0.clone().lerp(W0,(et+.5)/mt),[H0]=wt(e0,ut.x,ut.z),$0=O(H0+I(a0,-.035,.075),Math.min(1.51,ut.y+I(a0,-.108,.072)),I(a0,.206,.312));l0(ut,$0,.003,.001,29)}A0=W0}}for(let z0=0;z0<52;z0++){const m0=O(I(r0,1.42,1.95),.07,I(r0,.255,.36)),A0=O(I(r0,1.16,2.17),I(r0,.24,.56),I(r0,.15,.56));l0(m0,A0,.007,.002,23)}}{const F=vt(228719),V=vt(228759),t0=new Jo(1,2),e0=t0.getAttribute("position"),O=z0=>Math.sign(z0)*Math.pow(Math.abs(z0),.65);for(let z0=0;z0<e0.count;z0++){const m0=O(e0.getX(z0)),A0=O(e0.getY(z0)),_0=O(e0.getZ(z0)),[T0,I0]=s0(F0,-1.014+.29*m0,-.952+.052*_0),W0=.348-.045*m0+.014*Math.sin(7*m0+3*_0);e0.setXYZ(z0,T0,.052+(.5+.5*A0)*(W0-.052),I0)}t0.computeVertexNormals(),b.push(t0);for(const[z0,m0]of[[-.756,.304],[-.851,.337],[-1.024,.356],[-1.149,.378],[-1.26,.37]])for(let A0=0;A0<9;A0++){const[_0,T0]=s0(F0,z0+I(F,-.021,.021),I(F,-.974,-.935)),I0=A0%3-1,[W0,O0]=s0(F0,z0+I(F,-.038,.043),-.948+I0*.047+I(F,-.013,.013)),mt=m0+I(F,-.032,.023)-.022*Math.abs(I0);E(_0,0,T0,W0,mt,O0,.003,.001);for(let et=0;et<3;et++)Rt(l,W0,mt,O0,I(F,.46,1.37),A0*1.84+et*2.14,I(F,-.49,.49),I(F,.029,.048),$t(F,2))}const r0=new ln,a0=new n0,l0=new n0,P0=new n0,u0=new n0,G0=new n0,K0=new Ze,V0=vt(228764);for(let z0=0;z0<e0.count;z0+=3){r0.setFromAttributeAndIndices(e0,z0,z0+1,z0+2).getNormal(l0);const m0=-l0.x*F0.cx-l0.z*F0.cz,A0=l0.x*F0.ax+l0.z*F0.az,_0=Math.max(.09,m0,-A0,.87*l0.y),T0=Math.floor(5400*Math.sqrt(T)*r0.getArea()*_0+V());for(let I0=0;I0<T0;I0++){a0.lerpVectors(r0.a,r0.b,V()).lerp(r0.c,1-Math.sqrt(V()));const W0=a0.y<.177;if(W0&&(a0.y<.074||m0<.15))continue;const O0=W0?V0:V;P0.set(0,1,0),Math.abs(l0.y)>.95&&P0.set(1,0,0),P0.cross(l0).normalize().applyAxisAngle(l0,O0()*6.28).addScaledVector(l0,I(O0,.29,.96)).normalize(),u0.crossVectors(P0,l0).normalize().applyAxisAngle(P0,I(O0,-.64,.64)),K0.makeBasis(u0,P0,G0.crossVectors(u0,P0));const[mt,et]=wt(F0,a0.x,a0.z),ut=Math.min(I(O0,.037,.059),.88*(mt+1.356),.88*(-.818-et)),H0=$t(O0,2).multiplyScalar(I(O0,.65,1.31)+.48*Qt.smoothstep(a0.y,.21,.39));H0.r*=1.23,H0.b*=.63,l.add(K0.scale(G0.setScalar(ut)).setPosition(a0),H0)}}}{const F=vt(23582367),V=vt(21962245),t0=(m0,A0,_0)=>{const[T0,I0]=s0(F0,m0,A0);return new n0(T0,_0,I0)},e0=m0=>{o0(m0.map(([I0,W0,O0,mt])=>{const[et,ut]=wt(kt,...s0(F0,I0,W0));return[et,ut,O0,mt]}),ze);const[A0,_0,T0]=m0[m0.length-1];return t0(A0,_0,T0)},O=(m0,A0,_0,T0)=>E(m0.x,m0.y,m0.z,A0.x,A0.y,A0.z,_0,T0,ze);e0([[-1.35,.53,-.035,.072],[-1.354,.54,.18,.052],[-1.39,.49,.85,.043],[-1.36,.56,1.45,.038],[-1.45,.55,2.12,.045]]);const r0=e0([[-1.45,.55,2.12,.036],[-1.33,.56,2.36,.029],[-1.05,.47,2.66,.021]]),a0=e0([[-1.45,.55,2.12,.038],[-1.59,.63,2.43,.03],[-1.82,.65,2.85,.021]]),l0=e0([[-1.45,.55,2.12,.029],[-1.41,.67,2.53,.023],[-1.53,.87,3.08,.016]]),P0=[[r0,-.862,.51,2.72],[r0,-.96,.73,2.98],[r0,-1.18,.64,3.18],[r0,-1.29,.91,2.92],[r0,-1.33,.37,3.14],[l0,-1.13,1.09,3.22],[l0,-1.39,.82,3.435],[l0,-1.63,.51,3.43],[l0,-1.71,1.1,3.16],[l0,-1.89,.81,3.448],[a0,-1.66,.56,2.81],[a0,-1.93,.42,3.15],[a0,-2.18,.59,3.01],[a0,-2.12,.88,3.31],[a0,-2.02,1.09,2.94],[a0,-1.99,.56,2.76],[r0,-1.21,.65,2.635],[l0,-1.66,.69,3.2],[a0,-1.99,.59,3.3]],u0=new n0;for(const[m0,A0,_0,T0]of P0){const I0=t0(A0,_0,T0);O(m0,I0,I(F,.009,.015),.006);for(let W0=0;W0<12;W0++){const O0=W0*2.4+I(F,-.44,.44),mt=I(F,.072,.213),et=m0.clone().lerp(I0,I(F,.26,.98)),ut=T0+I(F,-.12,.186),H0=Math.max(Math.min(ut,et.y)<2.98?.444:.22,_0+mt*Math.cos(O0)),$0=t0(A0+mt*Math.sin(O0),H0,ut);O(et,$0,.004,.002);const ct=Qt.smoothstep(ut,2.68,3.49),zt=Math.round(42*T);for(let qt=0;qt<zt;qt++){const Ft=Math.sqrt((qt+V())/zt);u0.lerpVectors(et,$0,Ft);const Et=ct*Ft,Yt=$t(V,V()<.39+.61*Et?2:1).multiplyScalar(I(V,.73,1.48)+Et*1.17);Yt.r*=1.05+.51*Et,Rt(l,u0.x,u0.y,u0.z,I(V,.38,2.65)-.29*Et,O0+2.4*qt,V()*6.28,I(V,.05,.091),Yt)}}}const G0=t0(-1.64,.36,3.124),K0=t0(-1.48,-.05,3.018),V0=t0(-1.454,-.247,2.862);O(l0,G0,.014,.011),O(G0,K0,.011,.009),O(K0,V0,.009,.008);const z0=vt(21962248);for(const[m0,A0,_0,T0]of[[-1.21,-.246,2.775,.159],[-1.336,-.291,2.563,.142],[-1.634,-.258,2.649,.148],[-1.716,-.274,2.761,.142],[-1.153,-.264,2.647,.114],[-1.544,-.234,2.777,.166]]){const I0=t0(m0,A0,_0);O(V0,I0,.007,.004);for(let W0=0;W0<7;W0++){const O0=2.4*W0,mt=V0.clone().lerp(I0,I(z0,.31,.98)),et=t0(m0+T0*Math.cos(O0),A0+.038*Math.sin(O0),_0+I(z0,-.107,.073));O(mt,et,.003,.0015);const ut=Math.round(34*T);for(let H0=0;H0<ut;H0++){u0.lerpVectors(mt,et,Math.sqrt((H0+z0())/ut));const $0=$t(z0,z0()<.39?2:1).multiplyScalar(I(z0,.73,1.48));Rt(l,u0.x,u0.y,u0.z,I(z0,.87,2.73),O0+H0*2.4,z0()*6.28,I(z0,.043,.079),$0)}}}}{const F=vt(21962287),V=vt(22872197),t0=(V0,z0,m0)=>{const[A0,_0]=s0(F0,V0,-m0);return new n0(A0,z0,_0)},e0=(V0,z0,m0,A0)=>E(V0.x,V0.y,V0.z,z0.x,z0.y,z0.z,m0,A0),O=t0(1.13,.31,.34),r0=t0(1.19,1.39,.27),a0=t0(1.04,1.67,.236),l0=t0(.82,2.08,.268);e0(O,r0,.032,.022),e0(r0,a0,.022,.016),e0(a0,l0,.016,.011);const P0=[[l0,[[.73,2.39],[.54,2.61],[.31,2.68],[.09,2.63],[-.12,2.73],[-.39,2.67]]],[l0,[[.93,2.33],[1.19,2.46],[1.43,2.52],[1.77,2.41]]],[a0,[[.81,1.92],[.69,1.86],[.65,1.61]]],[r0,[[1.41,1.63],[1.55,1.84],[1.84,1.98]]],[l0,[[.66,2.21],[.565,2.06],[.57,1.9],[.61,1.76]]],[l0,[[.76,2.33],[.62,2.51],[.37,2.58],[.06,2.58],[-.28,2.6],[-.63,2.49]]],[a0,[[1.32,1.84],[1.55,2.04],[1.71,2.16],[1.96,2.07]]]];for(const[V0,z0]of P0){let m0=V0;for(const[A0,[_0,T0]]of z0.entries()){const I0=t0(_0,T0,I(F,.295,.359));e0(m0,I0,.011-.0015*A0,.009-.0014*A0);const W0=T0>2.3?10:4;for(let O0=0;O0<W0;O0++){const mt=m0.clone().lerp(I0,(O0+.5)/W0),et=t0(_0+I(F,-.018,.098),T0+I(F,Math.abs(_0)<.46?-.01:-.075,.132),I(F,.326,.459));e0(mt,et,.004,.0018);const ut=new n0;for(let $0=0;$0<Math.round(9*T);$0++)ut.lerpVectors(mt,et,V()),Rt(l,ut.x,ut.y,ut.z,I(V,.42,2.41),$0*2.4,V()*6.28,I(V,.048,.103),$t(V,1));if(O0%4===0)continue;const H0=yn(V);for(let $0=0;$0<Math.round(13*T);$0++)ut.lerpVectors(mt,et,I(V,.42,1)),Rt(v,ut.x,ut.y,ut.z,V()*6,V()*6,V()*6,I(V,.027,.059),H0.clone().multiplyScalar(I(V,.65,1.34)))}m0=I0}}const u0=vt(228741),G0=vt(219641),K0=[[l0,[[.71,2.27],[.53,2.48],[.29,2.58],[.03,2.63],[-.24,2.57],[-.48,2.55],[-.67,2.61],[-.86,2.49],[-1.03,2.34]]],[l0,[[1.02,2.24],[1.29,2.27],[1.53,2.41],[1.84,2.31]]],[a0,[[1.22,1.88],[1.44,2.11],[1.78,2.18]]],[a0,[[.87,1.78],[1.03,2.02],[1.26,2.16],[1.53,2.12]]],[l0,[[.96,2.31],[.88,2.56],[.69,2.62],[.47,2.65],[.24,2.68],[.014,2.59],[-.18,2.67],[-.42,2.65],[-.65,2.54]]],[l0,[[.61,2.34],[.49,2.52],[.23,2.56],[.04,2.57],[-.21,2.55],[-.43,2.56]]],[l0,[[.71,2.27],[.68,2.44],[.88,2.51],[1.07,2.44]]]];for(const[V0,z0]of K0){let m0=V0;for(const[A0,_0]of z0){const T0=t0(A0,_0,I(u0,.355,.452));e0(m0,T0,m0===V0?.016:.01,.007);for(let I0=0;I0<8;I0++){const W0=m0.clone().lerp(T0,(I0+.5)/8),[O0]=wt(F0,W0.x,W0.z),mt=I(u0,-.132,.205),et=t0(O0+I(u0,-.094,.094),Math.max(Math.abs(O0)<.6?2.56:0,W0.y+mt),I(u0,.367,.592));e0(W0,et,.004,.0015);const ut=new n0;for(let H0=0;H0<Math.round(24*T);H0++)ut.lerpVectors(W0,et,G0()),Rt(l,ut.x,ut.y,ut.z,I(G0,.32,2.7),H0*2.4,G0()*6,I(G0,.046,.091),$t(G0).multiplyScalar(I(G0,.86,1.72)));if(u0()<.17)for(let H0=0;H0<6;H0++)ut.lerpVectors(W0,et,I(G0,.7,1)),Rt(v,ut.x,ut.y,ut.z,G0()*6,G0()*6,G0()*6,I(G0,.026,.051),yn(G0))}m0=T0}}}{const F=vt(22872196),V=new Jo(1,7),t0=V.getAttribute("position"),e0=m0=>Math.sign(m0)*Math.pow(Math.abs(m0),.58);for(let m0=0;m0<t0.count;m0++){const A0=t0.getX(m0),_0=t0.getY(m0),T0=t0.getZ(m0),I0=.014*Math.sin(13*A0+9*T0+8*_0),W0=e0(_0),O0=.068*Math.sin(5*A0+1.7*T0)+.044*Math.cos(8*T0-3*A0),mt=.86+.545*W0+(.5+.5*W0)*O0,et=Qt.smoothstep(W0,-.96,-.08),ut=Qt.smoothstep(mt,.427,.62),H0=ut*Qt.smoothstep(A0,-.14,.75),$0=1.145+.125*et+e0(A0)*(.47+.111*et+I0-.055*W0*W0)+H0*(.269-.062*W0+.026*Math.cos(8*T0+4*_0)),ct=-.56-.04*et+e0(T0)*(.291+.024*et+I0-.052*W0*W0)-ut*(.042+.029*Math.max(0,-T0))-.026*H0,[zt,qt]=s0(F0,$0,ct);t0.setXYZ(m0,zt,mt,qt)}V.computeVertexNormals(),b.push(V);const O=new n0,r0=new n0,a0=m0=>{const A0=3*Math.floor(m0()*t0.count/3);O.fromBufferAttribute(t0,A0).lerp(r0.fromBufferAttribute(t0,A0+1),m0()),O.lerp(r0.fromBufferAttribute(t0,A0+2),1-Math.sqrt(m0()))};for(let m0=0;m0<Math.round(4900*T);m0++){if(a0(F),O.y<.522)continue;const A0=Qt.smoothstep(O.y,.34,1.4),_0=$t(F,2).multiplyScalar(I(F,.75,1.46)+A0*.69);Rt(l,O.x,O.y,O.z,I(F,.12,2.36),m0*2.4,F()*6.28,I(F,.052,.082),_0)}const l0=vt(22872143);for(let m0=0;m0<38;m0++){const A0=.783+.835*(m0+l0())/38,_0=.303*Qt.smoothstep(A0,1.4,1.61),[T0,I0]=s0(F0,A0,I(l0,-.909,-.849)),[W0,O0]=s0(F0,A0+_0+I(l0,-.07,.117),I(l0,-.995,-.944)),mt=I(l0,.524,.736),et=.471;E(T0,.349,I0,T0,et,I0,.006,.004),E(T0,et,I0,W0,mt,O0,.004,.002);for(let ut=0;ut<Math.round(37*T);ut++){const H0=l0(),$0=$t(l0,l0()<.44?2:0).multiplyScalar(I(l0,.82,1.51));Rt(r,T0+H0*(W0-T0),et+H0*(mt-et),I0+H0*(O0-I0),I(l0,.31,2.24),ut*2.4,l0()*6,Math.min(.82*(et+H0*(mt-et)-.425),I(l0,.043,.079)),$0)}}const P0=vt(25402196),u0=vt(21962286);for(let m0=0;m0<340;m0++){a0(u0);const[A0,_0]=wt(F0,O.x,O.z);if(O.y<.76||A0>.89||_0>-.51)continue;const[T0,I0]=s0(F0,Math.max(.592,A0-I(u0,.08,.175)),_0-.066),W0=O.y+I(u0,-.018,.131);E(O.x,O.y,O.z,T0,W0,I0,.005,.002);for(let O0=0;O0<Math.round(15*T);O0++){const mt=u0();Rt(r,O.x+(T0-O.x)*mt,O.y+(W0-O.y)*mt,O.z+(I0-O.z)*mt,I(u0,.27,2.1),O0*2.4,u0()*6,I(u0,.045,.073),$t(u0,2))}if(m0%2)for(let O0=0;O0<5;O0++)Rt(r,T0,W0,I0,u0()*6,O0*2.4,u0()*6,I(u0,.023,.045),$t(P0,2))}const G0=vt(21962327);for(let m0=0;m0<192;m0++){a0(G0);const[A0,_0]=wt(F0,O.x,O.z);if(O.y<.55||_0>-.77&&O.y<1.25)continue;const[T0,I0]=s0(F0,A0+I(G0,-.024,.024),Math.max(-1.023,_0-(_0<-.77?.044:.016))),W0=O.y+I(G0,.012,.061);E(O.x,O.y,O.z,T0,W0,I0,.004,.002);const O0=3+Math.floor(G0()*4),mt=_0<-.83&&A0>.89&&W0>.77&&W0<1.24&&(A0>1.58||m0%2===0),et=Math.abs(A0-.85)<.035&&W0>1.3&&W0<1.4&&_0>-.86&&_0<-.68||Math.abs(A0-1.71)<.08&&W0>1.37&&_0>-.8&&_0<-.71;for(let ut=0;ut<O0;ut++){const H0=I(G0,.68,1.25),$0=mt?new Mt(.49*H0,.63*H0,.99*H0):$t(P0,2).multiplyScalar(H0);et&&$0.setRGB(.42*H0,.56*H0,.95*H0),Rt(mt?m:r,T0,W0,I0,I(G0,.15,2.45),ut*2.4+m0,G0()*6.28,I(G0,.021,.044),$0)}}const K0=vt(22872146),V0=new _l,z0=new ln;V0.direction.set(F0.cx,0,F0.cz);for(const[m0,A0]of[[1.84,.6],[1.79,.7],[1.57,.89],[1.41,1.06],[1.32,1.19],[1.24,.994],[1.15,.814],[1.04,1.117],[.96,1.02],[.891,1.093],[.803,.986],[.776,.575]]){const[_0,T0]=s0(F0,m0+I(K0,-.036,.051),-1.12);V0.origin.set(_0,A0-.052,T0);let I0=1/0;for(let et=0;et<t0.count;et+=3)z0.setFromAttributeAndIndices(t0,et,et+1,et+2),V0.intersectTriangle(z0.a,z0.b,z0.c,!1,r0)&&(I0=Math.min(I0,r0.distanceTo(V0.origin)));if(!Number.isFinite(I0))continue;V0.at(I0,O);const[W0,O0]=s0(F0,m0,I(K0,-1.026,-1.011));E(O.x,O.y,O.z,W0,A0,O0,.0038,.002);for(let et=0;et<8;et++){const ut=(et+K0())*.096,H0=$t(K0,2).multiplyScalar(I(K0,.83,1.38));Rt(r,O.x+ut*(W0-O.x),O.y+ut*(A0-O.y),O.z+ut*(O0-O.z),I(K0,.33,2.18),et*2.4,K0()*6,I(K0,.029,.046),H0)}const mt=4+Math.floor(4*K0());for(let et=0;et<mt;et++){const ut=2.4*et,H0=.025*Math.sqrt(et/mt),[$0,ct]=s0(F0,m0+H0*Math.cos(ut),-1.036),zt=A0+H0*Math.sin(ut);E(W0,A0,O0,$0,zt,ct,.0016,.001);const qt=I(K0,.89,1.38);Rt(m,$0,zt,ct,I(K0,.69,1.84),I(K0,-.43,1.44),ut,I(K0,.016,.027),new Mt(.46*qt,.61*qt,1.04*qt))}}}{const F=F0,V=vt(21962287),t0=vt(2287591),e0=new Jo(1,4),O=e0.getAttribute("position"),r0=A0=>Math.sign(A0)*Math.pow(Math.abs(A0),.66);for(let A0=0;A0<O.count;A0++){const _0=O.getX(A0),T0=O.getY(A0),I0=O.getZ(A0),W0=.018*Math.sin(7*_0+9*I0+5*T0),O0=1-.24*Qt.smoothstep(T0,-.36,.91),[mt,et]=s0(F,-1-.035*T0+r0(_0)*(.251+W0)*O0,-.43+r0(I0)*(.134+W0)*O0);O.setXYZ(A0,mt,.815+r0(T0)*(.462+W0)-.044*_0+.028*I0,et)}e0.computeVertexNormals(),b.push(e0);const a0=e0.getAttribute("normal"),l0=new n0,P0=new n0,u0=new n0,G0=new n0,K0=new n0,V0=new n0,z0=new Ze,m0=new ln;for(let A0=0;A0<O.count;A0+=3){m0.setFromAttributeAndIndices(O,A0,A0+1,A0+2),u0.fromBufferAttribute(a0,A0);const _0=-u0.x*F.cx-u0.z*F.cz,T0=.18+.82*Qt.smoothstep(_0,-.45,.68),I0=Math.floor(m0.getArea()*T0*2950*Math.sqrt(T)+V());for(let W0=0;W0<I0;W0++){if(l0.lerpVectors(m0.a,m0.b,V()).lerp(m0.c,1-Math.sqrt(V())),l0.y<.458)continue;G0.set(0,1,0),Math.abs(u0.y)>.94&&G0.set(1,0,0),G0.cross(u0).normalize().applyAxisAngle(u0,V()*Math.PI);const O0=Qt.smoothstep(l0.y+I(V,-.108,.108),.68,1.32),mt=Qt.smoothstep(.55*u0.y+.36*_0+I(t0,-.42,.42),-.25,.93),et=$t(V,2).multiplyScalar(I(V,.58,1.12)+.72*mt+.19*O0);et.r*=1.08+.34*mt,et.b*=.61,l0.y>1.17&&V()<.1&&et.setRGB(.37,.13,.036);for(const ut of[-1,1]){K0.copy(G0).multiplyScalar(ut).applyAxisAngle(u0,I(t0,-.51,.51)).addScaledVector(u0,I(V,.26,1.08)),K0.y+=I(V,-.27,.31)+.54*O0,K0.normalize(),V0.crossVectors(K0,u0).normalize().applyAxisAngle(K0,I(V,-.78,.78)),z0.makeBasis(V0,K0,P0.crossVectors(V0,K0));const H0=I(V,.03,.051+.007*O0)*(.93+.18*mt)*Qt.smoothstep(l0.y,.39,.49);z0.scale(P0.set(H0*I(t0,.68,1.05),H0,H0)).setPosition(l0),r.add(z0,et.clone().multiplyScalar(I(V,.64,1.26)))}}}}B0(-138.08,90.62,-137.92,92.25,1.44,.8);for(const F of kf)B0(...F.from,...F.to,F.height,F.depth);for(const{at:[F,V],radius:t0,height:e0}of Af){const O=Math.max(2,Math.round((e0-t0)/(t0*.4)));for(let r0=0;r0<O;r0++)G(F,t0*.8+(e0-t0*1.65)*r0/(O-1),V,t0*(.88+.12*Math.sin(Math.PI*(r0+.6)/O)),230,0,l,.085);q.push({x:F,z:V,r:t0*.8})}for(const F of Pf)F.pollard?Dt(...F.at,F.height,F.crown,!0):tt(...F.at,F.height,F.crown,F.lean);const Je=vt(2680);for(const F of Nf){const V=new x1(F.path.map(O=>new n0(...O)));for(let O=0;O<12;O++){const r0=V.getPoint(O/12),a0=V.getPoint((O+1)/12);E(r0.x,r0.y,r0.z,a0.x,a0.y,a0.z,.03-O*.0018,.0282-O*.0018)}const[t0,e0]=F.out;for(let O=0;O<F.leaves*T;O++){const r0=Math.pow(Je(),.75),a0=V.getPoint(r0),l0=Je()*Math.PI*2,P0=F.spread*Math.sqrt(Je())*(.65+.35*Math.sin(r0*23)),u0=Math.cos(l0)*P0,G0=Je()*Math.min(.42,F.spread*.7),K0=a0.x-e0*u0+t0*G0,V0=a0.y+Math.sin(l0)*P0,z0=a0.z+t0*u0+e0*G0;V0<.55||(Je()<F.pink?Rt(v,K0,V0,z0,Je()*6,Je()*6,Je()*6,I(Je,.05,.08),yn(Je)):Rt(l,K0,V0,z0,Je()*6,Je()*6,Je()*6,I(Je,.1,.16),$t(Je)))}}ld({leaf:l,hedge:r,bract:v,flower:m,blade:f,cores:b,mounds:w,density:T,place:Rt,trunk:E});const Ns=[l.build("leaves"),r.build("hedge-leaves"),d.build("big-leaves"),v.build("bougainvillea"),m.build("flowers"),u.build("fan-palms"),i.build("feather-palms"),h.build("feathery-trees"),f.build("blades"),x.build("lawn-tufts"),g.build("fallen-petals"),z.build("dry-leaves"),M.build("herbs"),J.build("elena-straps")];if(p.vertexCount){const F=new Ht(p.build(),e.ironBlack);F.castShadow=!0,F.receiveShadow=!0,a.add(F)}for(const F of Ns)F&&a.add(F);const Zo=(F,V,t0)=>{if(!F.length)return;const e0=Ds(F),O=new Ht(e0,V);O.castShadow=!0,O.receiveShadow=!0,O.name=t0,a.add(O)};return Zo(y,e.bark,"trunks"),k.length&&Zo(k,Ka(new Mt(.064,.055,.046),"elena-east-bark"),"elena-east-wood"),ze.push(...g0),Zo(ze,Ka(new Mt(.31,.245,.18),"cervantes-trained-bark"),"cervantes-trained-wood"),Zo(P,e.palmBark,"palm-trunks"),Zo(D,e.foliageCore,"hedge-cores"),Zo(b,e.foliageCore,"foliage-cores"),Zo(w,e.soilMound,"soil-mounds"),{group:a,obstacles:q,emitters:A}}function Ds(e){const o=[],t=[],n=[],s=[];for(const c of e){const l=(c.index,c),r=o.length/3,d=l.getAttribute("position"),v=l.getAttribute("normal"),m=l.getAttribute("uv");for(let u=0;u<d.count;u++)o.push(d.getX(u),d.getY(u),d.getZ(u)),v?t.push(v.getX(u),v.getY(u),v.getZ(u)):t.push(0,1,0),m?n.push(m.getX(u),m.getY(u)):n.push(0,0);if(l.index)for(let u=0;u<l.index.count;u++)s.push(l.index.getX(u)+r);else for(let u=0;u<d.count;u++)s.push(r+u);c.dispose()}const a=new Fo;return a.setAttribute("position",new Se(o,3)),a.setAttribute("normal",new Se(t,3)),a.setAttribute("uv",new Se(n,2)),a.setIndex(o.length/3>65535?new o2(s,1):new n2(s,1)),a.computeBoundingSphere(),a}let eo=[],t1=[];function on(e,o,t,n,s=28){const a=new a2(e.map(([c,l])=>new Ge(c,l)),s);return a.translate(o,t,n),a}function vr(e,o,t=0){for(const n of Oo)if(rs(n,e,o).d<=n.hw+t)return!0;for(const n of wo)if(zo(n,e,o,t))return!0;return e>Kt.x0-t&&e<Kt.x1+t&&o>Kt.z0-t&&o<Kt.z1+t}function vd(){const e=[];for(const t of Oo)for(const n of C3(t,t.front))e.push([go(n)]);e.push([go(ke(kt,-2.6,Wo+.01,-Lt-.3,Lt+.3))]);for(const{side:t,bays:n}of M1)for(const s of n)e.push([go(ke(kt,s-js/2-.04,s+js/2+.04,t*(Lt+.25),t*(Lt+aa+.12)))]);e.push([go(ke(kt,qe.a0,qe.a1,-qe.hw,qe.hw))]),e.push([go(ke(kt,Xe.a0-.01,Xe.a1+.3,-1.7-.32,Xe.hw+.32))]),e.push([go(ke(Fe,-1,To+1.05,-we-.3,we+.3))]),e.push([go([[Kt.x0,Kt.z0],[Kt.x1,Kt.z0],[Kt.x1,Kt.z1],[Kt.x0,Kt.z1]])]);for(const t of nc)e.push([go(t)]);e.push([go(Wr)]),e.push([go(ke(fa,-.4,4.55,-.6,.6))]),e.push([go(ke(De,-1.2,Io+1.3,-1.65,1.65))]);const o=[];for(let t=0;t<20;t++)o.push([-145.08+Math.cos(t/20*Math.PI*2)*3.2,52.69+Math.sin(t/20*Math.PI*2)*3.2]);return e.push([go(o)]),e}function go(e){const o=e.map(s=>[s[0],s[1]]),t=o[0],n=o[o.length-1];return(t[0]!==n[0]||t[1]!==n[1])&&o.push([t[0],t[1]]),o}function Fi(e,o,t){for(const n of e){if(!Me(o,t,n[0]))continue;let s=!1;for(let a=1;a<n.length;a++)Me(o,t,n[a])&&(s=!0);if(!s)return!0}return!1}function wn(e){return(o,t,n,s,a,c,l)=>{const r=(t+n)/2,d=(s+a)/2,v=e.p[0]+e.d[0]*r+e.n[0]*d,m=e.p[1]+e.d[1]*r+e.n[1]*d;o.obox(v,m,e.d[0],e.d[1],Math.abs(n-t),Math.abs(a-s),c,l)}}function gd(e,o,t,n,s,a){const c=(i,f)=>[o.p[0]+o.d[0]*i+o.n[0]*f,o.p[1]+o.d[1]*i+o.n[1]*f],l=c(t,.02),r=c(n,.02),d=c(n,a),v=c(t,a),m=s-a*.38;e.awning.quad([l[0],s,l[1]],[v[0],m,v[1]],[d[0],m,d[1]],[r[0],s,r[1]]),e.awning.quad([v[0],m,v[1]],[v[0],m-.2,v[1]],[d[0],m-.2,d[1]],[d[0],m,d[1]]);const u=wn(o);for(const i of[t+.05,n-.05])u(e.ironB,i-.01,i+.01,0,a,m-.02,m)}function wd(e,o,t,n,s){const a=wn(o),c=s/2;jn(e,a,t,.85,n+.1,n+2.15),a(e.timberDark,t-c,t+c,0,.95,n-.12,n);for(const f of[t-c+.1,t,t+c-.1])a(e.timberDark,f-.05,f+.05,0,.85,n-.3,n-.12);a(e.timber,t-c,t+c,.88,.95,n+.95,n+1);for(let f=t-c+.04;f<=t+c-.03;f+=.12)a(e.ironB,f-.009,f+.009,.9,.92,n,n+.95);for(const f of[-1,1]){a(e.timber,t+f*c-.035,t+f*c+.035,0,.95,n+.95,n+1);for(let h=.08;h<.9;h+=.12)a(e.ironB,t+f*c-.009,t+f*c+.009,h-.009,h+.009,n,n+.95)}const l=(f,h)=>[o.p[0]+o.d[0]*f+o.n[0]*h,o.p[1]+o.d[1]*f+o.n[1]*h],r=n+2.55,d=l(t-c-.15,0),v=l(t+c+.15,0),m=l(t+c+.15,1.15),u=l(t-c-.15,1.15),i=Math.hypot(1.15,.42);e.roof.quadUV([u[0],r-.42,u[1]],[m[0],r-.42,m[1]],[v[0],r,v[1]],[d[0],r,d[1]],[0,0],[s+.3,0],[s+.3,i],[0,i]),e.soffit.quad([d[0],r-.05,d[1]],[v[0],r-.05,v[1]],[m[0],r-.46,m[1]],[u[0],r-.46,u[1]]),a(e.terra,t-c-.15,t+c+.15,1.08,1.15,r-.5,r-.42);for(const f of[-1,1])a(e.timberDark,t+f*(c+.05)-.05,t+f*(c+.05)+.05,0,1.05,r-.5,r-.42),a(e.timberDark,t+f*(c+.05)-.04,t+f*(c+.05)+.04,0,.08,r-1.1,r-.42)}function xd(){const e=document.createElement("canvas");e.width=e.height=128;const o=e.getContext("2d");o.fillStyle="#eee0c3",o.fillRect(0,0,128,128),o.fillStyle=o.strokeStyle="#142354",o.lineJoin=o.lineCap="round",o.fill(new Path2D("M37 91 Q30 78 43 69 L53 63 Q46 48 58 42 L55 31 L67 33 L74 26 L83 31 L96 31 L95 40 L83 44 L84 54 L74 56 Q65 66 67 76 L57 89 L51 99 L59 100 L61 106 L39 106 L44 88 Z")),o.lineWidth=7,o.stroke(new Path2D("M40 78 C4 67 52 47 30 31 C16 22 11 46 25 43 M68 51 Q81 61 92 53 L104 48 M64 57 Q73 77 87 70 L100 65 M58 79 L72 91 L86 89")),o.lineWidth=4,o.stroke(new Path2D("M98 51 L102 43 M98 66 L103 70 M81 89 L86 84 M23 39 L28 48")),o.fillStyle="#ecdfbd",o.fillRect(77,34,4,3),o.translate(64,64);for(let n=0;n<4;n++)o.rotate(Math.PI/2),o.stroke(new Path2D("M-54 -42 Q-57 -56 -42 -54 M-47 -47 L-44 -44"));const t=new ra(e);return t.colorSpace=Ar,t.anisotropy=4,Pt({key:"elena-lion",physical:!0,params:{map:t},surface:`PS pilotSurface(vec3 wp,vec2 uv,vec3 wn) {
      PS s=newPS(); s.rough=.38; s.clear=.46; s.ccRough=.19;
      s.height=.00025*vnoise(wp*130.); return s;
    }`})}function Zc(e,o,t,n,s=e.pane){const a=n-.51,[c,l]=s0(o,t,0);for(const r of[-.077,.077])for(const d of[-.077,.077])Nt(e.ironB,o,t+r-.006,t+r+.006,d-.006,d+.006,a,a+.245);if(o===kt){eo.push(on([[0,0],[.017,0],[.019,.007],[.017,.012],[.021,.032],[.021,.043]],c,a+.202,l));for(const[m,u]of[[.252,.132],[.28,.084],[.345,.019]])eo.push(new Ps(u,.004,6,24).rotateX(Math.PI/2).translate(c,a+m,l));const r=ke(o,t-.074,t+.074,-.074,.074);for(let m=0;m<r.length;m++){const[u,i]=r[m],[f,h]=r[(m+1)%r.length];s.quad([u,a,i],[f,a,h],[f,a+.244,h],[u,a+.244,i])}e.ironB.horizontal(ke(o,t-.083,t+.083,-.083,.083),a+.244,!1);let d=ke(o,t-.09,t+.09,-.09,.09),v=a-.012;for(const[m,u]of[[.082,.018],[.074,.018],[.069,.026],[.032,.041],[.023,.041]]){const i=ke(o,t-m,t+m,-m,m);for(let f=0;f<4;++f){const h=(f+1)%4;e.ironB.quad([d[f][0],v,d[f][1]],[d[h][0],v,d[h][1]],[i[h][0],a-u,i[h][1]],[i[f][0],a-u,i[f][1]])}d=i,v=a-u}e.ironB.horizontal(d,v,!1)}else Nt(e.pane,o,t-.074,t+.074,-.074,.074,a,a+.245);Nt(e.ironB,o,t-.09,t+.09,-.09,.09,a-.012,a+.01),eo.push(on([[0,0],[.134,0],[.13,.014],[.07,.041],[.02,.095],[.011,.106],[.011,.23],[.054,.245],[.06,.265]],c,a+.245,l)),o===kt?eo.push(on([[0,0],[.009,.004],[.013,.011],[.009,.019],[.022,.026],[.022,.031]],c,a-.07,l)):eo.push(on([[0,0],[.015,.012],[.013,.032],[.083,.06],[.09,.068]],c,a-.07,l))}function Ni(e,o,t,n,s,a,c,l){const r=[o.d[0]*Math.cos(c)*l+o.n[0]*Math.sin(c),o.d[1]*Math.cos(c)*l+o.n[1]*Math.sin(c)],d=o.p[0]+o.d[0]*t+o.n[0]*.03,v=o.p[1]+o.d[1]*t+o.n[1]*.03,m=d+r[0]*(n/2),u=v+r[1]*(n/2),i=[r[0]*l,r[1]*l];e.timber.obox(m,u,i[0],i[1],n,.035,s,s+.06),e.timber.obox(m,u,i[0],i[1],n,.035,a-.06,a);for(const f of[-1,1])e.timber.obox(m+r[0]*f*(n/2-.025),u+r[1]*f*(n/2-.025),i[0],i[1],.05,.035,s,a);for(let f=s+.08;f<a-.08;f+=.055)e.timber.obox(m,u,i[0],i[1],n-.08,.026,f,f+.035)}function Co(e,o,t,n,s,a,c,l=e.timber){o(l,t,t+.05,c,c+.035,s,a),o(l,n-.05,n,c,c+.035,s,a),o(l,t,n,c,c+.035,s,s+.06),o(l,t,n,c,c+.035,a-.06,a);for(let d=s+.08;d<a-.08;d+=.055)o(l,t+.04,n-.04,c+.005,c+.035-.004,d,d+.035)}function sc(e,o,t,n,s,a,c,l=!1){const r=n/2+.06,d=.016,v=l?-.005:.01;for(let m=t-r+.05;m<=t+r-.04;m+=.105)o(e.ironG,m-d/2,m+d/2,c-d,c,s-.02,a+.02);for(const m of[s+.05,(s+a)/2,a-.05])o(e.ironG,t-r,t+r,c-d*1.4,c+.004,m-.012,m+.012),o(e.ironG,t-r-.01,t-r+.01,v,c,m-.01,m+.01),o(e.ironG,t+r-.01,t+r+.01,v,c,m-.01,m+.01);if(l)for(const m of[t-r,t+r])o(e.ironG,m-.008,m+.008,c-d,c,s-.02,a+.02);else for(let m=s+.2;m<a-.1;m+=.3)o(e.ironG,t-r-.008,t-r+.008,.02,c,m-.008,m+.008),o(e.ironG,t+r-.008,t+r+.008,.02,c,m-.008,m+.008);o(e.painted,t-r-.08,t+r+.08,0,c+.07,a+.03,a+.1),o(e.painted,t-r-.04,t+r+.04,0,c+.04,a+.1,a+.15),o(e.terra,t-r-.05,t+r+.05,0,c+.05,s-.1,s-.03)}function jn(e,o,t,n,s,a){const c=n/2,l=.17;o(e.glass,t-c,t+c,-.02,.006,s,a),o(e.painted,t-c-.12,t-c,0,l,s-.02,a+.12),o(e.painted,t+c,t+c+.12,0,l,s-.02,a+.12),o(e.painted,t-c-.12,t+c+.12,0,l,a,a+.12),o(e.painted,t-c-.17,t+c+.17,0,l-.03,a+.12,a+.17),o(e.timberDark,t-.02,t+.02,0,.02,s,a),o(e.timberDark,t-c,t+c,0,.02,s+(a-s)*.62,s+(a-s)*.62+.04),o(e.terra,t-c-.14,t+c+.14,0,l+.07,s-.06,s),o(e.painted,t-c-.1,t+c+.1,0,l-.02,s-.11,s-.06)}function bd(e,o,t,n,s){const a=n/2,c=2.12,l=s()<.7?e.timber:e.timberDark;o(l,t-a,t+a,-.04,0,0,c);const r=n>1.15?2:1,d=n/r;for(let v=0;v<r;v++){const m=t-a+v*d;for(let u=0;u<3;u++){const i=.18+u*.64;o(l,m+.09,m+d-.09,0,.022,i,i+.52)}o(e.ironB,m+d*(v===0?.85:.15)-.015,m+d*(v===0?.85:.15)+.015,0,.06,1,1.06)}o(e.timberDark,t-a-.09,t-a,-.04,.1,0,c+.09),o(e.timberDark,t+a,t+a+.09,-.04,.1,0,c+.09),o(e.timberDark,t-a-.09,t+a+.09,-.04,.1,c,c+.09),o(e.painted,t-a-.24,t-a-.09,0,.2,0,c+.24),o(e.painted,t+a+.09,t+a+.24,0,.2,0,c+.24),o(e.painted,t-a-.24,t+a+.24,0,.2,c+.09,c+.24),o(e.terra,t-a-.05,t+a+.05,0,.34,0,.11),o(e.ceramic,t+a+.32,t+a+.54,0,.015,1.55,1.72),o(e.coir,t-a+.08,t+a-.08,.36,.86,0,.018),o(e.timberDark,t-a+.06,t+a-.06,.34,.36,0,.02),o(e.painted,t-a-.4,t-a-.32,0,.025,1.18,1.28),o(e.painted,t-a-.385,t-a-.335,0,.012,1.28,2.2),s()<.55&&(o(e.ironG,t+a+.3,t+a+.58,0,.1,1,1.32),o(e.ironB,t+a+.34,t+a+.54,.1,.106,1.24,1.26))}function $2(e,o,t,n){o(e.painted,t-.13,t+.13,0,.03,n-.08,n+.08);for(let s=-2;s<=2;s++)o(e.ironB,t-.1,t+.1,0,.035,n+s*.028-.006,n+s*.028+.006)}function gr(e,o,t,n){o(e.painted,t-.045,t+.045,.04,.13,.12,n-.15);for(let s=.6;s<n-.3;s+=1.2)o(e.ironB,t-.06,t+.06,0,.05,s,s+.03);o(e.painted,t-.05,t+.12,.04,.16,0,.14),o(e.painted,t-.11,t+.11,0,.2,n-.22,n-.12),o(e.painted,t+.16,t+.42,0,.09,.55,.88)}function O2(e,o){if(Math.hypot(e[0]+158.36,e[1]-52.25)<.001&&Math.hypot(o[0]+161.82,o[1]-54.33)<.001)return"loggia";if(Math.hypot(e[0]+154.24,e[1]-50.96)<.001&&Math.hypot(o[0]+157.84,o[1]-53.13)<.001)return"casements"}function yd(e,o,t){const n=wn(o),s=(i,f,h=0)=>[o.p[0]+i*o.d[0]+h*o.n[0],f,o.p[1]+i*o.d[1]+h*o.n[1]],a=t?3.01:3.45,c=t?5.035:4.62,l=.1,r=-.17,d=t?.84:.76,v=t?.11:.98,m=v+d+(t?.3:.18),u=(i,f,h,x=h,b=o.H)=>{e.stucco.quadUV(s(f,x),s(i,h),s(i,b),s(f,b),[o.len-f,x],[o.len-i,h],[o.len-i,b],[o.len-f,b])};u(0,o.len,-.02,-.02,a),u(0,v,a),u(v+d,m,a),u(m+d,o.len,a);for(const i of[v,m]){const f=i+d;e.stucco.quad(s(i,a,r),s(i,a),s(i,c),s(i,c,r)),e.stucco.quad(s(f,a),s(f,a,r),s(f,c,r),s(f,c)),n(e.painted,i,f,r,.018,a-.036,a),e.painted.quad(s(i,a-.036),s(i,a-.036,.018),s(f,a-.036,.018),s(f,a-.036));const h=g=>c+4*l*g*(1-g);for(let g=0;g<12;g++){const z=i+d*g/12,M=i+d*(g+1)/12,S=h(g/12),p=h((g+1)/12);u(z,M,S,p),e.stucco.quad(s(z,S,r),s(z,S),s(M,p),s(M,p,r)),e.timberDark.quad(s(M,c-.04,r),s(z,c-.04,r),s(z,S,r),s(M,p,r))}e.glass.quad(s(f,a,r),s(i,a,r),s(i,c-.04,r),s(f,c-.04,r)),n(e.timberDark,i,f,r,-.08,c-.055,c-.024),e.timberDark.quad(s(i,c-.055,r),s(i,c-.055,-.08),s(f,c-.055,-.08),s(f,c-.055,r));for(const g of[i,f-.032])n(e.timberDark,g,g+.032,r,-.08,a,c-.055);const x=t?.385:.345,b=a+.014,w=c-.059;for(const g of[!1,!0]){const z=!t&&g&&i===v?80*Math.PI/180:0,M=Math.cos(z),S=Math.sin(z),p=g?f-.033-x*M:i+.033,y=-.073+x*S,k=(G,_,L)=>s(p+G*M+L*S,_,y-G*S+L*M),[P,,D]=k(0,0,0),q=wn({p:[P,D],d:[o.d[0]*M-o.n[0]*S,o.d[1]*M-o.n[1]*S],n:[o.n[0]*M+o.d[0]*S,o.n[1]*M+o.d[1]*S]}),A=g?f-.033:i+.033;for(const G of[b+.12,w-.17])n(e.ironB,A-.011,A+.011,-.092,-.052,G,G+.05);const T=.036,E=(G,_,L,C)=>{q(e.timber,G,_,-.019,.019,L,C),e.timber.quad(k(G,L,-.019),k(G,L,.019),k(_,L,.019),k(_,L,-.019))};E(0,T,b,w),E(x-T,x,b,w);const R=(b+w)/2,W=t?21:11;for(const[G,_]of[[b,b+.05],[R-.03,R+.03],[w-.05,w]])E(T,x-T,G,_);for(const G of[b+.05,R+.03])for(let _=0;_<W;_++){const L=G+.003+_*(t?.0425:.041),C=T,j=x-T;e.timber.quad(k(j,L,.015),k(C,L,.015),k(C,L+.032,-.014),k(j,L+.032,-.014)),e.timberDark.quad(k(C,L,.015),k(j,L,.015),k(j,L+.026,-.014),k(C,L+.026,-.014)),e.timberDark.quad(k(C,L+.026,-.014),k(j,L+.026,-.014),k(j,L+.032,-.014),k(C,L+.032,-.014))}}}}function Md(e,o){const t=wn(o),n=(w,g,z)=>[o.p[0]+w*o.d[0]+z*o.n[0],g,o.p[1]+w*o.d[1]+z*o.n[1]],s=(w,g,z,M,S,p,y)=>{t(w,g,z,M,S,p,y),w.quad(n(g,p,M),n(g,p,S),n(z,p,S),n(z,p,M))},a=2.96,c=5.16,l=o.len-.095,r=w=>o.len-.126*w,d=(w,g,z)=>{const M=T=>[n(0,T,0),n(o.len,T,0),n(r(.945),T,.945),n(0,T,.945)],[S,p,y,k]=M(g),[P,D,q,A]=M(z);w.quad(S,k,y,p),w.quad(P,D,q,A),w.quad(y,k,A,q),w.quad(k,S,P,A),w.quad(p,y,q,D)};d(e.painted,a-.17,a-.025),d(e.terra,a-.025,a),s(e.timberDark,0,l,.77,.895,c,c+.105),s(e.painted,0,l,.79,.946,c+.105,c+.21),s(e.painted,0,l,.93,.967,c+.116,c+.139);const v=[.19,1.31,2.52,l-.19];for(const w of v){s(e.timber,w-.05,w+.05,.78,.88,a,c-.068);for(const[g,z]of[[-.068,.079],[-.043,.114],[-.018,.15]])s(e.timberDark,w-z,w+z,.763,.895,c+g,c+Math.min(0,g+.025))}const m=(w,g)=>{s(e.timber,w,g,.803,.863,a+.845,a+.89),s(e.timber,w,g,.807,.859,a+.055,a+.09);const z=Math.ceil((g-w)/.115);for(let M=1;M<z;M++){const S=w+(g-w)*M/z;t(e.timberDark,S-.012,S+.012,.818,.848,a+.09,a+.845)}};let u=0;for(const w of v)m(u,w-.05),u=w+.05;m(u,l);const i=.99,f=o.H-.09,h=c+.21,x=w=>n(w*o.len/r(i),f-.085,0),b=w=>n(w,h-.085,i);e.soffit.quad(x(0),b(0),b(r(i)),x(r(i)));for(let w=0;w<17;w++){const g=r(i)/17,z=M=>.038*(1-Math.cos(M*Math.PI/3));for(let M=0;M<6;M++){const S=(w+M/6)*g,p=(w+(M+1)/6)*g,y=z(M),k=z(M+1),P=n(S*o.len/r(i),f+y,0),D=n(p*o.len/r(i),f+k,0),q=n(p,h+k,i),A=n(S,h+y,i);e.eaveClay.quad(P,D,q,A);const T=n(S,h+y-.032,i),E=n(p,h+k-.032,i);e.eaveClay.quad(E,T,A,q),e.painted.quad(b(p),b(S),T,E),!w&&!M&&e.painted.quad(b(S),x(S),P,A),w===16&&M===5&&e.painted.quad(x(p),b(p),q,D)}}}function Sd(e,o,t){const n=wn(o),s=o.len;if(s<2.4)return;const a=Math.max(1,Math.floor((s-.6)/2.7)),c=s/a,l=u2.some(({facade:d})=>[o.p,o.q].every(([v,m])=>d.some(([u,i])=>Math.hypot(v-u,m-i)<.001))),r=o.H>4.5;for(let d=0;d<a;d++){const v=c*(d+.5),m=t(),u=m<.62&&t()<.55;if(!l&&m<.62?(jn(e,n,v,.8,1,2),u?(Co(e,n,v-.41,v-.01,1.01,1.99,.03,e.shutterG),Co(e,n,v+.01,v+.41,1.01,1.99,.03,e.shutterG)):(Co(e,n,v-.98,v-.56,1.01,1.99,0,e.shutterG),Co(e,n,v+.56,v+.98,1.01,1.99,0,e.shutterG))):!l&&m<.8&&(jn(e,n,v,.5,1.45,1.95),sc(e,n,v,.5,1.45,1.95,.1)),r&&t()<.85){const i=t()<.5;O2(o.p,o.q)||(jn(e,n,v,.8,3.55,4.75),i?(Co(e,n,v-.98,v-.56,3.56,4.74,0,e.shutterG),Co(e,n,v+.56,v+.98,3.56,4.74,0,e.shutterG)):(Co(e,n,v-.41,v-.01,3.56,4.74,.03,e.timber),Co(e,n,v+.01,v+.41,3.56,4.74,.03,e.timber)))}t()<.3&&$2(e,n,v+.9,.3)}s>3&&t()<.6&&gr(e,n,s-.25,o.H)}function zd(e,o,t,n,s){e.stucco.obox(o,t,1,0,.6,.48,n,n+s),e.painted.obox(o,t,1,0,.7,.58,n+s,n+s+.06);for(const a of[-1,1])e.painted.obox(o+a*.24,t,1,0,.1,.4,n+s+.06,n+s+.3);e.terra.obox(o,t,1,0,.8,.66,n+s+.3,n+s+.36),e.roof.obox(o,t,1,0,.74,.6,n+s+.36,n+s+.44)}function kd(e,o,t,n){jn(e,o,t,.85,n+.1,n+2.15),o(e.painted,t-.85,t+.85,0,.55,n-.1,n),o(e.ironB,t-.85,t+.85,.5,.54,n+.92,n+.96);for(let s=t-.82;s<=t+.83;s+=.11)o(e.ironB,s-.007,s+.007,.515,.53,n,n+.93);o(e.ironB,t-.86,t-.84,0,.54,n+.92,n+.96),o(e.ironB,t+.84,t+.86,0,.54,n+.92,n+.96)}function Pd(e,o,t,n,s,a){o(e.ironB,t-.015,t+.015,0,.26,n+.33,n+.36),o(e.ironB,t-.04,t+.04,0,.02,n+.2,n+.42),o(e.lantern,t-.07,t+.07,.17,.31,n,n+.28),o(e.ironB,t-.095,t+.095,.145,.335,n+.28,n+.33),o(e.ironB,t-.05,t+.05,.19,.29,n+.33,n+.38),o(e.ironB,t-.08,t+.08,.16,.32,n-.04,n);const c=a.p[0]+a.d[0]*t+a.n[0]*.24,l=a.p[1]+a.d[1]*t+a.n[1]*.24;s.push({x:c,y:n+.14,z:l,hanging:!1})}function Ad(e,o,t,n,s,a){const{at:c,y:l}=Ga.lamp,r=l-.12,d=l+.27,v=wn(o),m=(p,y,k)=>[o.p[0]+o.d[0]*(c+p)+o.n[0]*y,k,o.p[1]+o.d[1]*(c+p)+o.n[1]*y],[u,,i]=m(0,a,r);v(e.ironB,c-.05,c+.05,0,.025,r-.32,r-.035),v(e.ironB,c-.014,c+.014,.022,a+.012,r-.109,r-.085);const f=[[.018,-.29],[a-.16,-.2],[a-.04,-.13],[a,-.16],[a-.025,-.22],[a-.076,-.2],[a-.056,-.17]].map(([p,y])=>new n0(...m(0,p,r+y)));eo.push(new ta(new x1(f),24,.011,6,!1)),eo.push(on([[.016,0],[.025,.015],[.025,.057],[.044,.079]],u,r-.104,i));const h=new It,x=(p,y)=>[m(-p,a-p,y),m(p,a-p,y),m(p,a+p,y),m(-p,a+p,y)],b=x(.079,r),w=x(.142,d),g=x(.167,d+.03),z=x(.063,d+.164);for(let p=0;p<4;p++){const y=(p+1)%4;h.quad(b[p],b[y],w[y],w[p]),e.ironB.quad(g[p],g[y],z[y],z[p]);const k=new Wl(new n0(...b[p]),new n0(...w[p]));eo.push(new ta(k,1,.012,6,!1))}for(const[p,y,k]of[[.092,r-.026,r],[.17,d,d+.03],[.066,d+.164,d+.195]])v(e.ironB,c-p,c+p,a-p,a+p,y,k);eo.push(on([[.035,0],[.034,.01],[.013,.026],[0,.04]],u,d+.195,i));const M=new Ht(h.build(),Pt({key:"elena-corner-frost",transparent:!0,params:{transparent:!0,depthWrite:!1,side:No},surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  float haze = fbm3(wp*29.);
  s.albedo = vec3(.61,.65,.63)*(.73+.42*haze);
  s.alpha = .50+.19*haze;
  s.rough = .31;
  return s;
}`}));M.name="elena-corner-frost",M.receiveShadow=!0;const S=new Ht(on([[.021,0],[.021,.055],[.044,.101],[.042,.133],[0,.161]],u,r,i,12),n.ceramicWhite);S.name="elena-corner-unlit-globe",t.add(M,S),s.push({x:u,y:r+.11,z:i,hanging:!1})}function Id(e,o,t,n){const s=wn(o),a=o.len;if(a<1.4)return;const c=Math.max(1,Math.floor((a-.6)/2.5)),l=a/c,r=o.H>4.5;for(let d=0;d<c;d++){const v=l*(d+.5),m=t();if(m<.42?(jn(e,s,v,.95,.85,1.95),t()<.6&&(Co(e,s,v-.46,v-.01,.86,1.94,.008),Co(e,s,v+.01,v+.46,.86,1.94,.008)),sc(e,s,v,.95,.85,1.95,.26),t()<.5&&$2(e,s,v+.85,.32)):m<.62?bd(e,s,v,t()<.5?1:1.4,t):m<.78&&(jn(e,s,v,.6,1.25,1.85),sc(e,s,v,.6,1.25,1.85,.12)),o.kind==="pool"&&m<.78&&t()<.6&&gd(e,o,v-Math.min(1,l*.42),v+Math.min(1,l*.42),2.45,1.15),r&&o.kind==="pool"&&t()<.5)wd(e,o,v,3.3,Math.min(1.9,l*.8));else if(r){const u=t();if(u<.55){jn(e,s,v,.9,3.55,4.85);const i=Bi(t)*1.3+.15,f=Bi(t)*1.3+.15;Ni(e,o,v-.58,.46,3.55,4.85,Math.PI-i,1),Ni(e,o,v+.58,.46,3.55,4.85,f,1)}else u<.75?kd(e,s,v,3.3):u<.85&&(jn(e,s,v,.9,3.55,4.85),Co(e,s,v-.46,v-.01,3.56,4.84,.06),Co(e,s,v+.01,v+.46,3.56,4.84,.06))}d%3===1&&t()<.7&&Pd(e,s,Math.min(a-.3,v+l*.5),2.25,n,o)}a>3&&t()<.75&&gr(e,s,.25,o.H),a>7&&t()<.5&&gr(e,s,a-.25,o.H)}function Bi(e){return e()}function Vi(e,o){const t=wn(o);t(e.stucco,-.02,o.len+.02,-.22,0,o.H,o.H+.55),t(e.painted,-.04,o.len+.04,-.25,.04,o.H+.55,o.H+.62)}function P1(e,o,t=1){const s=Math.max(.7,Math.min(2.2,t)),a=(.55+s)*.4,c=o.H-.06,l=(f,h)=>[o.p[0]+o.d[0]*f+o.n[0]*h,o.p[1]+o.d[1]*f+o.n[1]*h],r=l(-.05,.55),d=l(o.len+.05,.55),v=l(o.len+.05,-s),m=l(-.05,-s),u=Math.hypot(.55+s,a);e.roof.quadUV([r[0],c,r[1]],[d[0],c,d[1]],[v[0],c+a,v[1]],[m[0],c+a,m[1]],[0,0],[o.len+.1,0],[o.len+.1,u],[0,u]),e.soffit.quad([d[0],c-.05,d[1]],[r[0],c-.05,r[1]],[m[0],c+a-.05,m[1]],[v[0],c+a-.05,v[1]]),e.soffit.quad([r[0],c-.05,r[1]],[d[0],c-.05,d[1]],[v[0],c+a-.05,v[1]],[m[0],c+a-.05,m[1]]);const i=wn(o);for(let f=.18;f<o.len-.1;f+=.5)i(e.timberDark,f-.04,f+.04,0,.55-.12,c-.13,c-.05);i(e.timberDark,-.05,o.len+.05,.55-.08,.55-.02,c-.12,c-.02),i(e.eaveClay,-.05,o.len+.05,.55-.05,.55+.035,c-.025,c+.06);{const[f,h]=[o.p[0]+o.n[0]*.5800000000000001,o.p[1]+o.n[1]*.5800000000000001];for(let x=.1;x<0;x+=.21){const b=new Po(.036,.04,.05,12,1,!1);b.rotateX(Math.PI/2),b.rotateY(Math.atan2(o.n[0],o.n[1])),b.translate(f+o.d[0]*x-o.n[0]*.028,c+.018,h+o.d[1]*x-o.n[1]*.028),t1.push(b)}}i(e.stucco,-.05,o.len+.05,-s-.14,-s+.02,o.H-.1,c+a),i(e.terra,-.06,o.len+.06,-s-.12,-s+.1,c+a-.02,c+a+.07),i(e.terra,-.06,o.len+.06,-s-.08,-s+.06,c+a+.07,c+a+.12);for(const f of[-.05,o.len+.05]){const h=l(f,.55),x=l(f,-s);e.stucco.quad([h[0],c-.05,h[1]],[x[0],c-.05,x[1]],[x[0],c+a-.03,x[1]],[h[0],c-.03,h[1]]),e.stucco.quad([h[0],c-.03,h[1]],[x[0],c+a-.03,x[1]],[x[0],c-.05,x[1]],[h[0],c-.05,h[1]])}}function ms(e,o,t,n,s,a,c,l){const r=new Jn;r.moveTo(-t,n),r.lineTo(-a,n),r.lineTo(-a,c),r.absarc(0,c,a,Math.PI,0,!0),r.lineTo(a,n),r.lineTo(t,n),r.lineTo(t,s),r.lineTo(-t,s),r.lineTo(-t,n);const d=new ys(r,{depth:l,bevelEnabled:!1,curveSegments:28}),[v,m]=s0(e,o,0),u=new Ze().makeBasis(new n0(e.az,0,-e.ax),new n0(0,1,0),new n0(e.ax,0,e.az));return u.setPosition(v,0,m),d.applyMatrix4(u),d}function Nt(e,o,t,n,s,a,c,l){const[r,d]=s0(o,(t+n)/2,(s+a)/2);e.obox(r,d,o.ax,o.az,n-t,a-s,c,l)}function Td(e){const o=new It,t=new co;t.name="architecture";const n=new It,s={stucco:new It,painted:new It,glass:new It,timber:new It,timberDark:new It,ironG:new It,ironB:new It,terra:new It,eaveClay:new It,roof:new It,lantern:new It,ceramic:new It,rubber:new It,soffit:new It,pane:new It,awning:new It,shutterG:new It,coir:new It,hose:new It},a=[],c=[],l=[],r=[],d=Vt(Ce.origin,Ce.along),v=[];eo=[],t1=[];const m=vd();for(const $ of M5)m.push([go($)]);m.push([go(cd)]);const u=g1.filter($=>!$.passage||$.passage==="Calle Elena covered walkway").map($=>[go($.ring),...$.holes.map(go)]);let i=[];try{i=Qc.difference(Qc.union(u[0],...u.slice(1)),...m)}catch($){console.warn("pilot: clipping failed",$),i=u.map(Z=>Z)}const f=($,Z)=>{for(const Q of g1)if(Me($,Z,Q.ring)){const o0=vs(Q.id)/4294967296;return Q.floors>=2?5.75+o0*.5:Q.floors===1?3.15+o0*.3:2.6}return 5.9};for(const $ of i){const Z=$[0];if(Math.abs(mo(Z))<1.5)continue;let Q=0,o0=0;for(const S0 of Z)Q+=S0[0],o0+=S0[1];Q/=Z.length,o0/=Z.length;let g0=f(Q,o0);if(!Me(Q,o0,Z)){const S0=Z[0],x0=Z[1];g0=f((S0[0]+x0[0])/2+.01,(S0[1]+x0[1])/2+.01)}s.stucco.seed=vs(String(Q.toFixed(1)))%997/997;const K=vt(vs(Q.toFixed(1)+"/"+o0.toFixed(1)))()<.62,p0=$.map((S0,x0)=>{const y0=S0.slice(0,-1),k0=mo(y0);return(x0===0?k0>0:k0<0)?y0:y0.slice().reverse()});for(const S0 of p0)for(let x0=0;x0<S0.length;x0++){const y0=S0[x0],k0=S0[(x0+1)%S0.length],Y0=k0[0]-y0[0],j0=k0[1]-y0[1],at=Math.hypot(Y0,j0);if(at<.05)continue;const nt=[Y0/at,j0/at],U0=[nt[1],-nt[0]],[ot,xt]=wt(He,(y0[0]+k0[0])/2,(y0[1]+k0[1])/2),bt=ot>-2&&ot<32&&Math.abs(xt)<12?n:s.stucco,Bt=O2(y0,k0),Dt=Yf(y0,k0,g0),tt=U2(y0,k0),dt=rd(y0,k0);dt?id(s,{p:y0,d:nt,n:U0,len:at,H:g0},dt,c):Bt?yd(s,{p:y0,d:nt,n:U0,len:at,H:g0},Bt==="loggia"):!Dt&&tt!=="traced"&&bt.quad([k0[0],-.02,k0[1]],[y0[0],-.02,y0[1]],[y0[0],g0,y0[1]],[k0[0],g0,k0[1]],0,-.02);const pt=(y0[0]+k0[0])/2+U0[0]*.5,ft=(y0[1]+k0[1])/2+U0[1]*.5;if(S5(pt,ft))continue;let it="back";for(const B0 of Oo)rs(B0,pt,ft).d<B0.front+.6&&(it="lane");pt>Kt.x0&&pt<Kt.x1&&ft>Kt.z0&&ft<Kt.z1&&(it="pool");{const B0=ft>68?fr:hr,Z0=B0[0]-pt,Gt=B0[1]-ft,me=Math.hypot(Z0,Gt);it==="back"&&me<30&&(Z0*U0[0]+Gt*U0[1])/me>.55&&at>2.5&&(it="pool")}const At=zo(wo[0],pt,ft,.6)||zo(wo[1],pt,ft,.8)||zo(wo[3],pt,ft,.8);At&&(it="back");const i0=e5(pt,ft)||Dt||tt==="traced"?Uo([...Object.values(s).map(B0=>B0.idx),eo,t1,c]):void 0,E0={p:y0,q:k0,d:nt,n:U0,len:at,H:g0,kind:it};let N0=.2;{const B0=(y0[0]+k0[0])/2,Z0=(y0[1]+k0[1])/2;for(;N0<8&&Me(B0-U0[0]*N0,Z0-U0[1]*N0,Z);)N0+=.2}if(it==="back"&&!At&&S0===p0[0]&&at>2.4){const B0=(y0[0]+k0[0])/2+U0[0]*1.6,Z0=(y0[1]+k0[1])/2+U0[1]*1.6;let me=B0>_1.x0-12&&B0<_1.x1+12&&Z0>_1.z0-12&&Z0<_1.z1+12&&!Fi(i,B0,Z0);for(const ae of wo)zo(ae,B0,Z0,.6)&&(me=!1);me&&Sd(s,E0,vt(vs("b"+y0[0].toFixed(2)+","+y0[1].toFixed(2))))}if(it==="lane"||it==="pool"){const B0=vt(vs(y0[0].toFixed(2)+","+y0[1].toFixed(2))),Z0=dt?Uo([...Object.values(s).map(Gt=>Gt.idx),eo,c]):void 0;Id(s,E0,B0,c),Z0==null||Z0(),B0()<.35&&at>2&&l.push({p:y0,q:k0,n:U0,top:Math.min(g0,3.2),hidden:!!dt})}x0<0||S0!==p0[0]||(tt?Vi(s,E0):K||it==="lane"||it==="pool"?at>.8&&P1(s,E0,N0/2-.05):Bt==="loggia"?Md(s,E0):at>.3&&Vi(s,E0)),i0==null||i0()}if(K&&Math.abs(mo(Z))>28&&Me(Q,o0,Z)){const S0=vt(vs("ch"+Q.toFixed(1))),x0=Q+(S0()-.5)*1.5,y0=o0+(S0()-.5)*1.5;Me(x0,y0,Z)&&zd(s,x0,y0,g0-.1,1.7+S0()*.5)}try{s.painted.horizontal(p0[0],g0,!0,void 0,p0.slice(1))}catch{}}const h=kt,x=6.15,b=Wo;s.painted.horizontal(ke(h,0,b,-Lt-.26,Lt+.26),Ln,!1),Nt(s.stucco,h,0,b,-Lt-.3,Lt+.3,Ln,x);const{risers:w,rampLength:g,rampAcross:z}=so.level,M=($,Z,Q,o0)=>{const g0=ke(h,$,Z,Q,o0);for(let K=0;K<4;K++){const[p0,S0]=g0[K],[x0,y0]=g0[(K+1)%4];s.terra.quad([p0,0,S0],[p0,St,S0],[x0,St,y0],[x0,0,y0])}s.terra.horizontal(g0,0,!1)};M(w[2]+.04,b,-Lt,z[0]),M(so.level.rampLength,b,z[0],Lt),M(qe.a0,qe.a1,-qe.hw,qe.hw);const S=St/w.length;for(let $=0;$<2;$++){const Z=w[$];Nt(s.painted,h,Z,w[$+1],-Lt,z[0],0,($+1)*S-.03),Nt(s.terra,h,Z+.04,w[$+1],-Lt,z[0],($+1)*S-.03,($+1)*S),Nt(s.painted,h,Z,Z+.04,-Lt,z[0],($+1)*S-.03,($+1)*S+.004)}Nt(s.painted,h,w[2],w[2]+.04,-Lt,z[0],0,St+.004);{const $=z[0],Z=Lt,Q=s0(h,0,$),o0=s0(h,0,Z),g0=s0(h,g,$),K=s0(h,g,Z);s.rubber.quad([Q[0],.005,Q[1]],[o0[0],.005,o0[1]],[K[0],St,K[1]],[g0[0],St,g0[1]]),s.painted.quad([Q[0],0,Q[1]],[g0[0],0,g0[1]],[g0[0],St,g0[1]],[Q[0],.005,Q[1]])}const p=[];p.push(ms(h,-.3,Lt+.3,0,x,Lt-.05,1.72,.3)),p.push(ms(h,b-.3,Lt+.3,St-.01,x,1.15,St+1.42,.32));for(const[$,Z]of[[b-.36,b-.3],[b+.02,b+.08]])for(const Q of[-1,1]){const o0=Q<0?-Lt:1.15,g0=Q<0?-1.15:Lt;Nt(s.painted,h,$,Z,o0,g0,St+1.37,St+1.45),s.painted.horizontal(ke(h,$,Z,o0,g0),St+1.37,!1)}for(const $ of[-1,1])Nt(s.painted,h,b-.36,b+.08,$*1.15-.04,$*1.15+.04,St+1.37,St+1.45);for(const $ of[-1,1])Nt(s.painted,h,-.36,-.28,$*(Lt-.05),$*(Lt+.3),1.67,1.75);const y=qe;Nt(s.stucco,h,y.a0,y.a1+.3,-y.hw-.3,-y.hw,0,3.4);const k=($,Z,Q,o0,g0,K,p0)=>{const S0=g0>0?Math.min(Q,y.a1-.205):Q;Nt($,h,Z,S0,y.hw-g0,y.hw-o0,K,p0),K>0&&$.horizontal(ke(h,Z,S0,y.hw-g0,y.hw-o0),K,!1)},P=.165;k(s.stucco,y.a0,y.a1+.3,-.3,-P,0,3.4);let D=y.a0;for(const[$,Z,Q,o0]of[[10.55,.38,2.48,.18],[11.78,.3,2.33,.13]]){const g0=$-Z,K=$+Z;k(s.stucco,D,g0,-P,0,0,3.4),k(s.terra,g0,K,-P,0,0,St+.04);const p0=new Jn;p0.moveTo(-Z,Q),p0.quadraticCurveTo(0,Q+2*o0,Z,Q),p0.lineTo(Z,3.4),p0.lineTo(-Z,3.4),p0.closePath();const S0=new ys(p0,{depth:P,bevelEnabled:!1,curveSegments:16}),[x0,y0]=s0(h,$,y.hw);S0.applyMatrix4(new Ze().makeBasis(new n0(h.ax,0,h.az),new n0(0,1,0),new n0(h.cx,0,h.cz)).setPosition(x0,0,y0)),p.push(S0);for(let k0=0;k0<8;k0++){const Y0=1.38+.084*k0;k(s.ceramic,$-.04,$+.04,-P,-P+.012,Y0,Y0+.081)}D=K}k(s.painted,11.4,12.16,0,.07,2.52,2.63),k(s.painted,11.36,12.17,0,.1,2.63,2.68),k(s.stucco,D,12.33,-P,0,0,3.4),k(s.stucco,12.71,y.a1+.3,-P,0,0,3.4),k(s.stucco,12.33,12.71,-P,0,0,.82),k(s.stucco,12.33,12.71,-P,0,2.46,3.4),k(s.timberDark,12.33,12.71,-P,-.12,.82,2.46),sc(s,k,12.52,.38,.85,2.43,.095,!0);const q=E1.opening/2+E1.pierWidth/2,A=.075,T=q-E1.pierWidth/2,E=(T+A)/2,R=St+2,W=R-St-.06,G=W/2,_=y.a1;for(const $ of[-q,0,q]){const Z=$===0?A:E1.pierWidth/2;Nt(s.painted,h,_-.13,_+.13,$-Z,$+Z,St,R),Nt(s.painted,h,_-.17,_+.17,$-Z-.04,$+Z+.04,R-.055,R)}const L=($,Z,Q,o0,g0,K)=>{const p0=S0=>{const x0=Math.abs(S0),y0=x0<o0?x0/o0:1+(x0-o0)/(Q-o0);return g0+K*(.74-.26*Math.cos(y0*Math.PI))};for(const S0 of[!1,!0]){const x0=new Jn,y0=S0?.36:.28;x0.moveTo(-Q,S0?p0(-Q)-.044:g0);for(let at=1;at<=24;at++){const nt=Q*(at/12-1);x0.lineTo(nt,S0?p0(nt)-.044:g0)}for(let at=24;at>=0;at--){const nt=Q*(at/12-1);x0.lineTo(nt,p0(nt)-(S0?0:.044))}x0.closePath();const k0=new ys(x0,{depth:y0,bevelEnabled:!1}),[Y0,j0]=s0(h,$-y0/2,Z);k0.applyMatrix4(new Ze().makeBasis(new n0(-h.cx,0,-h.cz),new n0(0,1,0),new n0(h.ax,0,h.az)).setPosition(Y0,0,j0)),p.push(k0)}};L(_,0,y.hw,E,R,.16);for(const $ of[-1,1]){const Z=$*E,Q=(T-A)/2,o0=Z-.0425,g0=Z+.0425,K=R+.014;Nt(s.ironB,h,_-.151,_-.138,o0,g0,K,K+.08),s.ironB.horizontal(ke(h,_-.151,_-.138,o0,g0),K,!1);const p0=(y0,k0,Y0,j0)=>Nt(s.ironB,h,_-k0,_+k0,Z+y0-k0,Z+y0+k0,St+Y0,St+j0);for(const y0 of[-1,1]){p0(y0*(Q-.02),.019,.05,W);const k0=y0*(Q-.02)*.63;p0(k0,.011,.05,G-.042),p0(k0,.011,G+.042,W);const[Y0,j0]=s0(h,_,Z+k0),at=new Ps(.045,.01,6,16);at.rotateY(Math.atan2(-h.cz,h.cx)).translate(Y0,St+G,j0),eo.push(at),p0(y0*(Q-.02)*.31,.009,.05,W);for(const nt of[-1,1]){const U0=[[0,0],[.074,.042],[.107,.121],[.081,.153],[.055,.13],[.07,.106],[.089,.12]].map(([ot,xt])=>{const[bt,Bt]=s0(h,_,Z+y0*ot);return new n0(bt,St+G+nt*xt,Bt)});eo.push(new ta(new x1(U0),14,.007,5,!1))}}p0(0,.01,.05,W);const S0=Z+$*(Q-.02),x0=Z-$*(Q-.055);Nt(s.ironB,h,_-.041,_+.029,x0-.05,x0+.05,St+G-.15,St+G+.025);for(const y0 of[.17,W-.405]){Nt(s.ironB,h,_-.031,_+.031,S0-.049,S0+.049,St+y0,St+y0+.045);const[k0,Y0]=s0(h,_-.028,S0);eo.push(on([[0,0],[.014,0],[.014,.081],[.017,.085],[0,.095]],k0,St+y0-.02,Y0,10))}for(const y0 of[.05,W-.045])Nt(s.ironB,h,_-.034,_+.034,Z-Q,Z+Q,St+y0,St+y0+.045)}const C=Xe,j=St+2.25;for(const $ of[-1,1]){const Z=(g0,K,p0,S0,x0,y0,k0)=>Nt(g0,h,K,p0,$>0?S0:-x0,$>0?x0:-S0,y0,k0);Z(s.stucco,C.a0,C.a1+.3,C.hw,C.hw+.3,0,j),Z(s.painted,C.a0,C.a1+.3,C.hw-.04,C.hw+.34,j,j+.07),Z(s.painted,C.a0+.3,C.a1-.3,C.path,C.path+.1,St,St+.16);const Q=s0(h,$>0?C.a0+.4:C.a1-.4,$*C.hw),o0=s0(h,$>0?C.a1-.4:C.a0+.4,$*C.hw);l.push({p:Q,q:o0,n:[-h.cx*$,-h.cz*$],top:j+.05});for(let g0=C.a0+.6;g0<C.a1-.4;g0+=.6){const[K,p0]=s0(h,g0,$*(C.path+C.hw)/2+$*.05);r.push({x:K,z:p0,nx:h.cx*$,nz:h.cz*$,width:C.hw-C.path-.12,lane:"garden",s:g0})}}for(const $ of[-1,1]){const Z=(g0,K,p0,S0,x0,y0,k0)=>Nt(g0,h,K,p0,$>0?S0:-x0,$>0?x0:-S0,y0,k0);Z(s.stucco,y.a0,y.a1+.3,y.hw,y.hw+.3,3.4,6.14),Z(s.painted,y.a0,y.a1+.32,y.hw-.025,y.hw+.32,6.14,6.22),Z(s.stucco,y.a1+.1,y.a1+.3,y.hw+.3,C.hw,0,6.14),Z(s.painted,y.a1+.08,y.a1+.32,y.hw+.32,C.hw,6.14,6.22),Z(s.stucco,C.a0,C.a1+.3,C.hw,C.hw+.3,j+.07,6.14),Z(s.painted,C.a0,C.a1+.3,C.hw-.025,C.hw+.32,6.14,6.22);const Q=y.a1-($>0?.98:1.38),o0=$>0?3.63:3.82;Z(s.timberDark,Q-.44,Q+.44,y.hw-.055,y.hw,o0,5.25);for(let g0=0;g0<2;g0++){const K=Q-.395+.405*g0;Z(s.shutterG,K,K+.385,y.hw-.071,y.hw-.055,o0+.04,5.21)}Z(s.terra,Q-.5,Q+.5,y.hw-.2,y.hw,o0-.065,o0),s.painted.horizontal(ke(h,Q-.5,Q+.5,$*y.hw,$*(y.hw-.2)),o0-.065,!1);for(let g0=-4;g0<=4;g0++)Z(s.ironB,Q+g0*.11-.009,Q+g0*.11+.009,y.hw-.168,y.hw-.15,o0,o0+.88);Z(s.ironB,Q-.46,Q+.46,y.hw-.18,y.hw-.14,o0+.88,o0+.915);for(const g0 of[Q-.46,Q+.44])Z(s.ironB,g0,g0+.02,y.hw-.14,y.hw,o0+.88,o0+.915)}{const Q=(o0,g0,K,p0,S0,x0)=>Nt(o0,h,27.85-p0,27.85+p0,-.52+g0,-.52+K,S0,x0);for(const o0 of[-1,1]){const g0=o0*.575;Q(s.painted,Math.min(.99*o0,1.54*o0),Math.max(.99*o0,1.54*o0),.14,0,2.56);for(let K=-3;K<=3;K++){const p0=g0+K*.135;Q(s.ironB,p0-.013,p0+.013,.017,.04,2.3)}for(const K of[.04,2.26])Q(s.ironB,g0-.415,g0+.415,.021,K,K+.04);if(o0<0)for(let K=0;K<6;K++){const p0=g0-.405+K*.135;Nt(s.timber,h,27.85+.028,27.85+.075,-.52+p0,-.52+p0+.133,0,2.3)}}Q(s.painted,-.16,.16,.14,0,2.3),Q(s.painted,-.99,.99,.14,2.3,2.56),L(27.85,-.52,1.27,.575,2.56,.16),Nt(s.painted,h,27.85-1.56,27.85-1.43,-.52+.14,-.52+1.01,0,1.34),Nt(s.stucco,h,27.85-1.56,27.85-.14,-.52+1.01,-.52+1.14,0,1.34)}const U=g1.find($=>$.id==="6265201UF1366N_part2");if(U){const[$,Z]=[...U.ring].sort((nt,U0)=>wt(h,...nt)[0]-wt(h,...U0)[0]).slice(0,2).sort((nt,U0)=>wt(h,...nt)[1]-wt(h,...U0)[1]),Q=Z[0]-$[0],o0=Z[1]-$[1],g0=Math.hypot(Q,o0),K=g0/2,p0=Vt([($[0]+Z[0])/2,($[1]+Z[1])/2],[o0,-Q]),S0=(nt,U0,ot,xt,bt,Bt,Dt)=>Nt(nt,p0,U0,ot,xt,bt,Bt,Dt),x0=2.17,y0=1.08,k0=4.22,Y0=5.7,j0=6.06,at=2.2;p.push(ms(p0,0,K,0,k0,y0,x0,.32)),S0(s.stucco,.32,at,-K,K,x0+y0,j0),s.soffit.horizontal(ke(p0,.32,at,-y0,y0),x0+y0,!1),S0(s.painted,0,.32,-K,K,Y0,j0),S0(s.painted,-.035,.32,-.083,.083,k0,Y0),S0(s.painted,-.055,0,-K,K,Y0,Y0+.07),S0(s.painted,-.052,0,-K,K,k0-.1,k0),S0(s.ironB,-.065,0,-.054,.054,3.55,3.92),S0(s.ironB,-.265,-.065,-.02,.02,3.83,3.87),S0(s.pane,-.342,-.158,-.092,.092,3.51,3.83),S0(s.ironB,-.38,-.12,-.13,.13,3.83,3.89),S0(s.ironB,-.35,-.15,-.1,.1,3.46,3.51);for(const nt of[-.092,.092])S0(s.ironB,-.353,-.329,nt-.012,nt+.012,3.51,3.83);for(const nt of[-1,1]){const U0=(ot,xt,bt,Bt,Dt,tt,dt)=>S0(ot,xt,bt,nt>0?Bt:-Dt,nt>0?Dt:-Bt,tt,dt);U0(s.stucco,.32,at,y0,K,0,x0+y0),U0(s.painted,0,.32,K-.16,K,k0,Y0),U0(s.timberDark,.12,.32,.083,K-.16,k0,Y0);for(let ot=0;ot<3;ot++){const xt=(K-.3)/3,bt=.12+ot*xt;if(ot===2){U0(s.timberDark,.065,.12,bt,bt+xt-.035,k0+.06,Y0-.065);for(let Bt=0;Bt<18;Bt++){const Dt=k0+.092+.074*Bt;U0(s.timber,.043,.065,bt+.023,bt+xt-.058,Dt,Dt+.042)}}else U0(s.glass,.1,.12,bt,bt+xt-.035,k0+.06,Y0-.065);ot<2&&U0(s.timberDark,.085,.1,bt,bt+xt-.035,k0+.67,k0+.703)}}for(const nt of[-1,1]){const U0=nt<0?-K+.16:.083,ot=nt<0?-.083:K-.16;S0(s.painted,-.075,.12,U0,ot,k0,k0+.045),s.painted.horizontal(ke(p0,-.075,0,U0,ot),k0,!1)}for(let nt=0;nt<16;nt++){const[U0,ot]=s0(p0,-.589,(nt-7.5)*g0/16),xt=new Ps(.074,.012,5,9,Math.PI);xt.rotateY(Math.atan2(-p0.cz,p0.cx)).translate(U0,j0-.081,ot),t1.push(xt)}P1(s,{p:Z,d:[-p0.cx,-p0.cz],n:[-p0.ax,-p0.az],len:g0,H:j0},1.7)}Nt(s.painted,h,C.a1-.032,C.a1+.232,-1.7,C.hw,j,j+.055),M(C.a0,C.a1+.3,-1.7,C.hw),Nt(s.painted,h,C.a1,C.a1+.2,-1.7,C.hw,St,j),l.push({p:s0(h,y.a0+.2,y.hw),q:s0(h,y.a1-.2,y.hw),n:[-h.cx,-h.cz],top:3.4}),l.push({p:s0(h,y.a1-.2,-y.hw),q:s0(h,y.a0+.2,-y.hw),n:[h.cx,h.cz],top:3.4});const N=[],B=[],H=new It,Y=new It,X=($,Z,Q,o0)=>{const[g0,K]=s0(h,$,Z),p0=new n0(-Math.sign(Z)*h.cx,0,-Math.sign(Z)*h.cz),S0=new ss().setFromUnitVectors(new n0(0,1,0),p0),x0=on([[.032,0],[.032,.004],[.026,.007],[.012,.01],[.011,.03]],0,0,0,16);N.push(x0.applyQuaternion(S0).translate(g0,St+Q,K)),N.push(new qa(o0,14,10).translate(g0+.045*p0.x,St+Q,K+.045*p0.z))};for(const{side:$,along:Z,width:Q,height:o0,bays:g0}of M1){const K=(j0,at,nt,U0,ot,xt,bt)=>Nt(j0,h,at,nt,$*Lt-Math.max($*U0,$*ot),$*Lt-Math.min($*U0,$*ot),St+xt,St+bt),p0=Z-Q/2,S0=Z+Q/2,x0=6.55,y0=js/2,k0=g0[0]-y0,Y0=g0[1]+y0;for(const[j0,at]of[[0,k0],[g0[0]+y0,p0-.1],[S0+.1,g0[1]-y0],[Y0,x0-.44],[x0+.44,b]])K(s.painted,j0,at,-aa-.06,0,-St,2.65);K(H,k0,Y0,-.025,.016,-.04,un),K(s.painted,p0-.1,S0+.1,-.3,0,o0+.08,2.65),s.painted.horizontal(ke(h,p0-.1,S0+.1,$*Lt,$*(Lt+.27)),St+o0+.08,!1),K(s.terra,p0-.1,S0+.1,-.26,-.025,0,un);for(const j0 of g0){const at=j0-y0,nt=j0+y0,U0=aa,ot=un;K(s.terra,at,nt,-U0-.04,-.025,0,ot);const xt=new Jn;xt.moveTo(-y0,2.1),xt.quadraticCurveTo(0,2.32,y0,2.1),xt.lineTo(y0,2.65),xt.lineTo(-y0,2.65),xt.closePath();const bt=new ys(xt,{depth:U0+.05,bevelEnabled:!1,curveSegments:18}),[Bt,Dt]=s0(h,j0,$*Lt+Math.min($,0)*(U0+.05));bt.applyMatrix4(new Ze().makeBasis(new n0(h.ax,0,h.az),new n0(0,1,0),new n0(h.cx,0,h.cz)).setPosition(Bt,St,Dt));const tt=new Ht(bt,e.painted);tt.castShadow=tt.receiveShadow=!0,t.add(tt);const dt=$>0&&j0===g0[1],pt=dt?s.timberDark:s.timber,ft=(it,At,Ct,i0,E0,N0,B0)=>K(it,j0+At,j0+Ct,i0-U0,E0-U0,ot+N0,ot+B0);ft(s.timberDark,-y0,y0,-.07,-.015,0,2.14),ft(s.timberDark,-.415,.415,-.016,.008,.015,1.99);for(const it of[-1,1])ft(s.timberDark,it*.438-.023,it*.438+.023,-.016,.036,0,2.045),ft(pt,it*.373-.036,it*.373+.036,.007,.026,.02,1.98);for(const it of[.02,.82,1.9])ft(pt,-.34,.34,.007,.026,it,it+.08);for(let it=0;it<6;it++){const At=-.33+it*.11,Ct=pt.seed;for(const[i0,E0]of[[.1,.82],[.9,1.9]])dt&&(pt.seed=-(E0-i0)),ft(pt,At,At+.106,.008,.017,i0,E0);pt.seed=Ct}ft(s.glass,-.117,.117,.017,.02,1.23,1.49);for(const it of[-.11,0,.11]){const[At,Ct]=s0(h,j0+it,$*(Lt+U0-.034));B.push(new Po(.011,.011,.36,10).translate(At,St+ot+1.36,Ct));for(const B0 of[1.19,1.53]){const[Z0,Gt]=s0(h,j0+it,$*(Lt+U0-.023));eo.push(new qa(.017,10,6).translate(Z0,St+ot+B0,Gt))}const[i0,E0]=s0(h,j0,$*(Lt+U0-.051)),N0=new ss().setFromUnitVectors(new n0(0,1,0),new n0(h.ax,0,h.az));B.push(new Po(.01,.01,.36,10).applyQuaternion(N0).translate(i0,St+ot+1.36+it,E0))}if(X(j0-.32,$*(Lt+U0-.025),ot+.86,.03),dt)K(s.terra,j0-.307,j0+.307,-.82,-.203,ot,ot+.004);else{K(s.painted,j0-.37,j0+.37,-.82,-.14,ot,ot+.004);const it=(At,Ct)=>{const i0=$*(Lt+Ct);Y.horizontal(ke(h,At-.035,At+.035,i0-.035,i0+.035),St+ot+.006,!0,(E0,N0)=>{const[B0,Z0]=wt(h,E0,N0);return[.5-$*(B0-At)/.07,.5+$*(Z0-i0)/.07]})};for(let At=0;At<10;At++)it(j0+(At-4.5)*.073,.18);for(const At of[-1,1])for(let Ct=1;Ct<=8;Ct++)it(j0+At*.3285,.18+Ct*.073)}K(s.coir,j0-.29,j0+.29,-.81,-.22,ot+.004,ot+.019),K(s.painted,at,at+.022,-.46,-.38,1.16,1.25)}K(s.timberDark,p0-.1,S0+.1,-.25,-.19,un,o0+.08);for(const j0 of[p0-.1,S0])K(s.timberDark,j0,j0+.1,-.19,-.135,un,o0),K(s.timber,j0+.016,j0+.084,-.135,-.128,un,o0);K(s.timberDark,p0-.1,S0+.1,-.19,-.135,o0,o0+.08),K(s.timber,p0-.084,S0+.084,-.135,-.128,o0,o0+.064);for(const j0 of[p0,Z]){const at=j0+Q/2;K(s.timberDark,j0+.004,at-.004,-.19,-.16,un+.004,o0);for(const[nt,U0]of[[.12,.79],[.9,o0-.1]]){const ot=(bt,Bt)=>{const Dt=j0+.06+bt,tt=at-.06-bt,dt=nt+bt,pt=U0-bt,ft=(At,Ct)=>{const[i0,E0]=s0(h,At,$*(Lt+Bt));return[i0,St+Ct,E0]},it=[ft(Dt,dt),ft(tt,dt),ft(tt,pt),ft(Dt,pt)];return $===1?it.reverse():it};let xt=ot(0,.16);for(const[bt,Bt]of[[.011,.137],[.019,.137],[.028,.125],[.037,.125],[.052,.153]]){const Dt=ot(bt,Bt);for(let tt=0;tt<4;++tt){const dt=(tt+1)%4;(bt===.028||bt===.037?s.timber:s.timberDark).quad(xt[tt],xt[dt],Dt[dt],Dt[tt])}xt=Dt}s.timber.quad(xt[0],xt[1],xt[2],xt[3],j0,nt)}}for(const j0 of[-.042,.042])for(const at of[.24,.85,1.81]){const[nt,U0]=s0(h,Z+j0,$*(Lt+.154));N.push(on([[0,0],[.011,.004],[.009,.01],[.009,.049],[.011,.055],[0,.059]],nt,St+at-.03,U0,10))}X(Z+$*(Q/2-.042),$*(Lt+.16),.85,.021),K(s.painted,x0-.44,x0+.44,-.3,0,0,.97),K(s.painted,x0-.44,x0+.44,-.3,0,2.08,2.65),s.painted.horizontal(ke(h,x0-.44,x0+.44,$*Lt,$*(Lt+.17)),St+2.08,!1),K(s.terra,x0-.46,x0+.46,-.25,.065,.96,1),s.terra.horizontal(ke(h,x0-.46,x0+.46,$*Lt,$*(Lt-.065)),St+.96,!1),K(s.timberDark,x0-.44,x0+.44,-.25,-.17,1,2.08),Co(s,K,x0-.44,x0,1,2.08,-.16,s.timberDark),Co(s,K,x0,x0+.44,1,2.08,-.16,s.timberDark),K(s.ironB,5.6,5.88,.001,.004,.196,.426);for(const j0 of[5.575,5.876])K(s.painted,j0,j0+.029,0,.019,.17,.45);for(const j0 of[.17,.422])K(s.painted,5.604,5.876,0,.019,j0,j0+.028);for(let j0=0;j0<10;j0++){const at=.198+.0224*j0;K(s.painted,5.604,5.876,.004,.014,at,at+.019)}}const J=new Ht(Ds(B),e.ironGreen);J.name="elena-door-grilles",J.castShadow=J.receiveShadow=!0,t.add(J);const d0=new Ht(Ds(N),e.brass);d0.name="elena-brass-knobs",t.add(d0);const M0=so.signs[0],[R0,L0]=s0(h,Math.min(M0.along,g-M0.width/2-.05),Lt);v.push({x:R0,z:L0,y:St+M0.up,nx:-h.cx,nz:-h.cz,text:M0.text.join(" "),w:M0.width});const st=so.hatch;Nt(s.painted,h,st.along-st.width/2,st.along+st.width/2,Lt-.025,Lt,st.up-st.height/2,st.up+st.height/2);const v0=new It;Zc(s,h,so.lantern.along,Ln,v0);const[J0,lt]=s0(h,so.lantern.along,0),q0=new Ht(on([[0,0],[.018,.006],[.03,.021],[.031,.038],[.016,.067],[.014,.082]],J0,Ln-.386,lt,16),e.ceramicWhite);q0.name="elena-unlit-globe",t.add(q0);{const $=s0(h,-.3,Lt+.3),Z=s0(h,-.3,-Lt-.3),Q=Z[0]-$[0],o0=Z[1]-$[1],g0=Math.hypot(Q,o0),K=[Q/g0,o0/g0];P1(s,{p:$,d:K,n:[K[1],-K[0]],len:g0,H:x})}{const $=ao.gateway,Z=$.opening[1],Q=$.thickness/2,o0=new Jn;o0.moveTo(-Z-.16,0),o0.lineTo(-Z,0),o0.lineTo(-Z,$.archSpring),o0.absellipse(0,$.archSpring,Z,$.archCrown-$.archSpring,Math.PI,0,!0,0),o0.lineTo(Z,0),o0.lineTo(Z+.16,0),o0.lineTo(Z+.16,$.top-.13),o0.quadraticCurveTo(0,$.top+.13,-Z-.16,$.top-.13);const g0=new ys(o0,{depth:$.thickness,bevelEnabled:!1,curveSegments:24});g0.rotateY(Math.atan2(je.ax,je.az));const[K,p0]=s0(je,-Q,0);g0.translate(K,0,p0),p.push(g0);const S0=new Jn,x0=$.top-.13;S0.moveTo(-.98,x0-.02),S0.quadraticCurveTo(0,x0+.27,.98,x0-.02),S0.lineTo(.98,x0+.065),S0.quadraticCurveTo(0,x0+.355,-.98,x0+.065);const y0=new ys(S0,{depth:.42,bevelEnabled:!1,curveSegments:24}),[k0,Y0]=s0(je,-.21,0);y0.rotateY(Math.atan2(je.ax,je.az)).translate(k0,0,Y0),p.push(y0);for(const[tt,dt,pt]of[[-1.75,.28,.38],[-2.15,.28,.38],[-2.9,-.55,.32]]){const ft=pt/2;Nt(s.ironB,je,tt-ft,tt+ft,dt-ft,dt+ft,0,.004),Nt(s.rubber,je,tt-ft+.011,tt+ft-.011,dt-ft+.011,dt+ft-.011,.004,.007),Nt(s.ironB,je,tt-.016,tt+.016,dt-.04,dt+.04,.007,.009)}for(const tt of $.points){const dt=wt(je,tt[0],tt[1])[1],pt=Math.sign(dt),ft=(Z0,Gt,me,ae,ie,Wt,Zt)=>Nt(Z0,je,Gt,me,Math.min(ae*pt,ie*pt),Math.max(ae*pt,ie*pt),Wt,Zt);ft(s.stucco,-Q,Q,Z+.15,Math.abs(dt),0,$.height),ft(s.painted,-Q-.025,Q+.025,Z+.14,Math.abs(dt),1.99,2.06);for(let Z0=0;Z0<=8;Z0++){const Gt=-.9+.091*Z0,me=Z0===0||Z0===8?.018:.009;ft(s.ironG,Gt-me,Gt+me,Z-.044,Z-.016,.045,1.99)}for(const Z0 of[.045,.26,1.01,1.78,1.96])ft(s.ironG,-.92,-.15,Z-.05,Z,Z0,Z0+.032);for(const Z0 of[.23,1.54])ft(s.ironB,-.22,-.1,Z-.06,Z+.04,Z0,Z0+.07);const it=pt>0?1.36:1.15;ft(s.painted,.13,8.75,it,it+.18,0,pt>0?2.78:1.88),ft(s.painted,.13,8.75,it-.025,it+.205,1.87,1.94);const At=pt>0?2.55:1.02,Ct=pt>0?1.62:1.07;ft(s.timberDark,At,At+Ct,it-.03,it,.62,2.02);for(let Z0=0;Z0<28;Z0++)ft(s.timber,At,At+Ct,it-.045,it-.03,.63+Z0*.049,.67+Z0*.049);ft(s.painted,At-.065,At+Ct+.065,it-.22,it,.51,.6),ft(s.terra,At-.08,At+Ct+.08,it-.24,it,.6,.635);for(let Z0=0;Z0<=12;Z0++){const Gt=At+Ct*Z0/12;ft(s.ironG,Gt-.011,Gt+.011,it-.212,it-.19,.63,2.07)}for(const Z0 of[.7,1.46,2.04]){ft(s.ironG,At,At+Ct,it-.22,it-.18,Z0,Z0+.028);for(const Gt of[At,At+Ct])ft(s.ironG,Gt-.012,Gt+.012,it-.2,it,Z0,Z0+.028)}for(const Z0 of[1.3,2.2,4.7,5.6,6.5,7.4])ft(s.painted,Z0-.4,Z0+.4,.79,it,0,.31),ft(s.coir,Z0-.36,Z0+.36,.84,it-.05,.31,.32);const[i0,E0]=s0(je,.16,pt*1.01),[N0,B0]=s0(je,.16,pt*2.38);l.push({p:[i0,E0],q:[N0,B0],n:[-je.ax,-je.az],top:2.42,base:1.65})}const j0=Fa.walls.find(tt=>tt.id==="elena-north-corner-patio-wall");for(let tt=0;tt<2;tt++){const dt=j0.points[tt],pt=j0.points[tt+1],ft=Math.hypot(pt[0]-dt[0],pt[1]-dt[1]),it=[(pt[0]-dt[0])/ft,(pt[1]-dt[1])/ft],At=[it[1],-it[0]],Ct={p:dt,d:it,n:At,H:j0.height},i0=wn(Ct);i0(s.stucco,tt===1?.012:-.12,ft,-j0.thickness,0,0,j0.height),i0(s.painted,-.14,ft+.14,-j0.thickness-.03,.04,j0.height,j0.height+.065);const E0=(N0,B0=0)=>[dt[0]+N0*it[0]+B0*At[0],dt[1]+N0*it[1]+B0*At[1]];if(tt)Ad(s,Ct,t,e,c,Ga.lamp.out+j0.thickness/2);else{const{centre:N0,y:B0,tileW:Z0,words:Gt,gap:me}=Ga.sign,[ae,ie]=E0(N0-.04);v.push({x:ae,z:ie,y:B0,nx:At[0],nz:At[1],text:Gt.join(" "),w:Gt.join("").length*Z0+2*me});const Wt=j0.doors[0],Zt=Math.hypot(Wt.at[0]-dt[0],Wt.at[1]-dt[1]);for(let de=0;de<10;de++){const ve=Zt+Wt.width*(de/10-.5);i0(s.timberDark,ve,ve+Wt.width/10-.003,0,.046,0,Wt.height)}i0(s.ironB,Zt-.07,Zt-.035,.04,.1,1.07,1.14)}for(const N0 of Ga.climbers.filter(B0=>B0.segment===tt))l.push({p:E0(N0.from),q:E0(N0.to),n:At,top:N0.base+N0.height-.17,base:N0.base,stemAt:tt===0?.36:void 0})}const at=Ce.doorWidth/2;Nt(s.painted,d,-2.5/2,Ce.wallWidth/2,-.09,.09,0,Ce.wallHeight+Ce.rise);const nt=s.painted.seed,U0=s.terra.seed;s.painted.seed=s.terra.seed=-1;for(const tt of Ce.steps){Nt(s.painted,d,-tt.width/2,tt.width/2,tt.front,tt.back,0,tt.top-.02),Nt(s.painted,d,-tt.width/2+.001,tt.width/2-.001,tt.front+.002,tt.back-.001,tt.top-.02,tt.top-.003);for(let dt=0;dt<6;dt++){const pt=tt.width*(dt/6-.5);Nt(s.terra,d,pt,pt+tt.width/6-.004,tt.front,tt.back-.004,tt.top-.02,tt.top)}}s.painted.seed=nt,s.terra.seed=U0;{const{height:tt,ring:dt}=Ce.bed,[pt,ft]=Ce.steps,[it,At]=wt(d,dt[0][0],dt[0][1]),[Ct,i0]=wt(d,...s0(Ot,0,.92)),E0=ft.width/2,N0=pt.width/2+.14,B0=-.18/2,Z0=(Wt,Zt)=>s0(d,Wt,Zt),Gt=[Z0(E0,B0),Z0(E0,ft.back),Z0(E0,pt.back),Z0(N0-.003,pt.back),Z0(N0-.003,i0-.003),Z0(Ct,i0-.003),Z0(Ct,B0)],me=(Wt,Zt,de)=>s.painted.quad([Zt[0],de,Zt[1]],[Wt[0],de,Wt[1]],[Wt[0],tt,Wt[1]],[Zt[0],tt,Zt[1]]);me(Gt[1],Gt[2],ft.top-.02);for(let Wt=2;Wt<Gt.length-1;Wt++)me(Gt[Wt],Gt[Wt+1],Wt===2?pt.top-.02:-.012);const ae=tt-.06,ie=[Z0(N0+.035,At+.105),Z0(N0+.035,pt.back+.035),Z0(it+.014,pt.back+.035),Z0(it+.014,B0-.11),Z0(Ct-.06,B0-.11),Z0(Ct-.06,At+.105)];s.painted.horizontal(Gt,tt,!0,void 0,[ie]);for(let Wt=0;Wt<ie.length;Wt++)me(ie[Wt],ie[(Wt+1)%ie.length],ae);s.coir.horizontal(ie,ae)}{const{ring:tt,height:dt}=Ce.eastPlanter,[,,[pt],[,ft],[it]]=tt.map(([Wt,Zt])=>wt(d,Wt,Zt)),[At,Ct,i0]=Ce.steps,E0=-Ct.width/2,N0=-.18/2,B0=(Wt,Zt)=>s0(d,Wt,Zt),Z0=it+.12,Gt=[B0(E0,N0),B0(E0,i0.front),B0(E0,Ct.back-.004),B0(E0,At.back),B0(-At.width/2,At.back),B0(pt,At.back),B0(pt,ft+.03),B0(pt-.009,ft+.009),B0(pt-.03,ft),B0(Z0,ft),B0(Z0,-1.119),B0(it-.018,-1.119),B0(it-.018,N0),B0(-2.5/2,N0)],me=(Wt,Zt,de)=>{for(let ve=0;ve<de;ve++){const[xe,Te]=Wt[ve],[ze,$e]=Wt[(ve+1)%Wt.length],to=Zt[ve]??-.012;to>=dt||s.painted.quad([xe,to,Te],[ze,to,$e],[ze,dt,$e],[xe,dt,Te])}};me(Gt,[i0.top,Ct.top-.02,Ct.top,At.top-.02],Gt.length-1);const ae=[B0(it+.1,ft+.12),B0(pt,ft+.12),B0(pt,N0-.09),B0(it+.1,N0-.09)];s.painted.horizontal(Gt,dt,!0,void 0,[ae]);const ie=dt-.065;me(ae,ae.map(()=>ie),ae.length),s.coir.horizontal(ae,ie)}{const tt=Ce.rise,dt=tt+Ce.doorHeight,pt=at-.054,ft=pt-.077,it=s.timberDark,At=it.seed,Ct=(Wt,Zt,de)=>{const[ve,xe]=s0(d,Wt,Zt);return[ve,de,xe]},i0=[[tt+.009,tt+.124],[tt+.67,tt+.819],[dt-.168,dt-.079]];Nt(it,d,-at,at,-.098,-.086,tt,dt);for(const[Wt,Zt]of[[i0[0][1],i0[1][0]],[i0[1][1],i0[2][0]]]){const de=Zt-Wt,ve=St+un+.1;it.seed=-de;for(let xe=0;xe<4;xe++){const Te=ft*(xe*.5-1),ze=Te+ft*.5,$e=(Ke,Mo)=>[xe%2?.106-Ke:Ke,ve+(xe<2?Mo:de-Mo)],to=(Ke,Mo,xn,Je,Ns,Zo)=>it.quadUV(Ct(Ke,Mo,Wt),Ct(Ke,Mo,Zt),Ct(Je,Ns,Zt),Ct(Je,Ns,Wt),$e(xn,0),$e(xn,de),$e(Zo,de),$e(Zo,0));to(Te,-.098,0,Te+.005,-.108,.003),to(Te+.005,-.108,.003,ze-.005,-.108,.103),to(ze-.005,-.108,.103,ze,-.098,.106)}}it.seed=At;for(const Wt of[-1,1]){const Zt=(de,ve,xe,Te)=>Nt(it,d,Wt>0?de:-ve,Wt>0?ve:-de,xe,-.097,tt,Te);Zt(ft,pt,-.13,dt-.079),Zt(pt+.009,at,-.125,dt-.046),Zt(pt+.017,pt+.032,-.142,dt-.061)}Nt(it,d,-at,at,-.125,-.097,dt-.046,dt),Nt(it,d,-pt-.032,pt+.032,-.142,-.097,dt-.061,dt-.046),it.horizontal(ke(d,-pt-.032,pt+.032,-.142,-.098),dt-.061,!1);for(const[Wt,Zt]of i0){const de=(ve,xe,Te,ze)=>it.quadUV(Ct(-ft,xe,ve),Ct(-ft,ze,Te),Ct(ft,ze,Te),Ct(ft,xe,ve),[ve,0],[Te,0],[Te,2*ft],[ve,2*ft]);de(Wt,-.098,Wt,-.124),de(Wt,-.124,Wt+.007,-.13),de(Wt+.007,-.13,Zt-.007,-.13),de(Zt-.007,-.13,Zt,-.124),de(Zt,-.124,Zt,-.098)}const E0=-pt+.041,N0=tt+.81;Nt(s.ironB,d,E0-.017,E0+.017,-.141,-.128,N0-.126,N0+.058),Nt(s.ironB,d,E0-.009,E0+.009,-.18,-.139,N0-.009,N0+.009),Nt(s.ironB,d,E0-.012,E0+.079,-.184,-.17,N0-.009,N0+.009);const[B0,Z0]=s0(d,E0+.049,-.129),Gt=new n0(-d.cx,0,-d.cz),me=new ss().setFromUnitVectors(new n0(0,1,0),Gt),ae=on([[.03,0],[.03,.007],[.014,.014],[.013,.03],[.027,.036],[.032,.053],[.025,.071],[0,.079]],0,0,0,16);eo.push(ae.applyQuaternion(me).translate(B0,N0-.091,Z0));for(const Wt of[-at-Ce.frame.width,at])Nt(s.painted,d,Wt,Wt+Ce.frame.width,-.15,.1,0,2.36);Nt(s.painted,d,-at,at,-.15,.1,dt,2.36),s.painted.horizontal(ke(d,-at,at,-.15,-.125),dt,!1);const ie=(Wt,Zt,de,ve,xe)=>{const Te=$e=>{const to=Wt*($e/8-1),Ke=.0275*(1+Math.cos(Math.PI*to/Wt)),Mo=(xn,Je)=>{const[Ns,Zo]=s0(d,to,xn);return[Ns,Je+Ke,Zo]};return[Mo(Zt-.06,ve),Mo(-Zt,ve),Mo(-Zt,de),Mo(Zt-.06,de)]};let ze=Te(0);s.painted.quad(ze[0],ze[1],ze[2],ze[3]);for(let $e=1;$e<=16;$e++){const to=Te($e);for(let Ke=xe?0:1;Ke<4;Ke++){const Mo=(Ke+1)%4;s.painted.quad(ze[Ke],to[Ke],to[Mo],ze[Mo])}ze=to}s.painted.quad(ze[3],ze[2],ze[1],ze[0])};ie(Ce.frame.copingHalfWidth-.027,.177,2.3,2.346,!1),ie(Ce.frame.copingHalfWidth,.205,2.34,2.395,!0)}const ot=Fa.walls.find(tt=>tt.id==="cervantes-north-garden-wall-west"),[xt,bt]=ot.points,Bt=Vt(bt,[xt[0]-bt[0],xt[1]-bt[1]]),Dt=Math.hypot(xt[0]-bt[0],xt[1]-bt[1]);Nt(s.painted,Bt,0,Dt,-.11,.11,0,ot.height+te),Nt(s.painted,Bt,0,Dt,-.14,.14,ot.height+te,ot.height+te+.065);for(const tt of[.15,2.6,6.2,9.5,13.8,18.3,21.6,25.2,28.7])l.push({p:s0(Bt,tt,-.13),q:s0(Bt,tt+2.12,-.13),n:[-Bt.cx,-Bt.cz],top:2.75,base:1.25});for(const tt of[-.535,-.175])Nt(s.ironB,Ot,-1.015,-.665,tt-.175,tt+.175,0,.004),Nt(o,Ot,-1.004,-.676,tt-.164,tt+.164,.004,.006);xo.forEach((tt,dt)=>{const pt=te*(dt+1)/xo.length,[ft,it,At,Ct]=ke(Ot,tt,xo[dt+1]??fo,.02,.78),i0=(E0,N0,B0=0)=>s.painted.quad([E0[0],B0,E0[1]],[N0[0],B0,N0[1]],[N0[0],pt,N0[1]],[E0[0],pt,E0[1]],0,B0);i0(it,ft),i0(Ct,At),i0(ft,Ct,te*dt/xo.length),dt===xo.length-1&&i0(At,it),Nt(o,Ot,tt-.016,tt+.095,.01,.78,pt-.043,pt+.004)})}nd(s,e,t,v,l);const b0=Fe,ht=6.05;Nt(s.stucco,b0,$o,To,-we-.3,-we,0,ht),Nt(s.stucco,b0,$o,To,we,we+.3,0,ht),Nt(s.painted,b0,$o,To,-we,we,Qo,Qo+.25),Nt(s.stucco,b0,$o,To,-we-.3,we+.3,ht-.2,ht),s.soffit.horizontal(ke(b0,$o,To,-we,we),Qo,!1),p.push(ms(b0,$o-.3,we+.3,0,ht,we-.1,te+1.48,.3)),p.push(ms(b0,To-.3,we+.3,0,ht,1.1,te+1.73,.3));{const[$,Z]=s0(b0,3.4,0);Zc(s,b0,3.4,Qo),a.push({x:$,y:Qo-.39,z:Z}),c.push({x:$,y:Qo-.39,z:Z,hanging:!0});const Q=s0(b0,$o-.3,-we-.3),o0=s0(b0,$o-.3,we+.3),g0=o0[0]-Q[0],K=o0[1]-Q[1],p0=Math.hypot(g0,K),S0=[g0/p0,K/p0];P1(s,{p:Q,d:S0,n:[-b0.ax,-b0.az],len:p0,H:ht});const x0=s0(b0,1.68,we-.01);v.push({x:x0[0],y:te+1.74,z:x0[1],nx:-b0.cx,nz:-b0.cz,text:"CALLE MIGUEL 1 19",w:1.04});for(const y0 of[-1,1]){const k0=(Y0,j0,at,nt,U0,ot,xt)=>Nt(Y0,b0,j0,at,y0*we-Math.max(y0*nt,y0*U0),y0*we-Math.min(y0*nt,y0*U0),te+ot,te+xt);k0(s.painted,$o,7.1,0,.045,0,.14),k0(s.timberDark,2.24,3.96,0,.084,0,2.3),k0(s.painted,2.18,4.02,0,.26,0,.095),k0(s.terra,2.23,3.97,.08,.24,.095,.11);for(const Y0 of[2.33,3.11]){k0(s.timber,Y0,Y0+.76,.084,.11,.11,2.22);for(const[j0,at]of[[.2,.86],[.97,2.13]])k0(s.timberDark,Y0+.08,Y0+.68,.11,.132,j0,at),k0(s.timber,Y0+.11,Y0+.65,.132,.145,j0+.035,at-.035)}for(const Y0 of[3.02,3.16])k0(s.ironB,Y0,Y0+.034,.11,.19,.92,.98);k0(s.timberDark,5.13,5.91,0,.035,1,2.08);for(let Y0=0;Y0<18;Y0++)k0(s.timber,5.16,5.88,.035,.056,1.04+.055*Y0,1.08+.055*Y0);k0(s.terra,5.08,5.96,0,.13,.96,1)}}{const $=Oo.find(Y0=>Y0.id==="miguel-inner"),Z=$.pts[$.pts.length-2],Q=$.pts[$.pts.length-1],o0=Vt(Z,[Q[0]-Z[0],Q[1]-Z[1]]),g0=Math.hypot(Q[0]-Z[0],Q[1]-Z[1]);p.push(ms(o0,g0-.6,2.6,0,3.6,.85,te+2,.35));for(const Y0 of[-1,1]){const j0=(U0,ot,xt,bt,Bt,Dt,tt)=>Nt(U0,De,ot,xt,Y0>0?bt:-Bt,Y0>0?Bt:-bt,te+Dt,te+tt);j0(s.painted,-.36,Io-.94,1.27,1.55,0,3.4),j0(s.timberDark,1.08,2.58,1.2,1.275,0,2.25);for(const U0 of[1.14,1.85]){for(const[ot,xt]of[[.12,.84],[.95,2.15]])j0(s.timber,U0,U0+.65,1.18,1.2,ot,xt);j0(s.ironB,U0+.53,U0+.58,1.13,1.19,.89,.95)}j0(s.painted,1.03,2.63,1.03,1.265,0,.08);const at=s0(De,Io-1,Y0*.54),nt=s0(De,Io-1,Y0*1.7);l.push({p:at,q:nt,n:[-De.ax,-De.az],top:3.28,base:2.48})}s.soffit.horizontal(ke(De,-.35,Io,-1.27,1.27),Qo,!1),Nt(s.painted,De,-.35,Io,-1.4,1.4,Qo,Qo+.24);for(const Y0 of[2.55,7.35])Zc(s,De,Y0,Qo);for(const Y0 of[-1,1]){const j0=1.27*Y0,at=Math.min(j0,j0-Y0*.05),nt=Math.max(j0,j0-Y0*.05);Nt(s.timberDark,De,6.35,7.26,at,nt,te,te+2.14);for(let U0=0;U0<3;U0++)Nt(s.timber,De,6.43,7.18,at-.02,nt+.02,te+.16+U0*.63,te+.71+U0*.63)}p.push(ms(De,Io-1.18,1.55,0,4,1.05,te+1.68,.24));const K=s0(o0,g0-.6,2.6),p0=s0(o0,g0-.6,-2.6),S0=p0[0]-K[0],x0=p0[1]-K[1],y0=Math.hypot(S0,x0),k0=[S0/y0,x0/y0];P1(s,{p:K,d:k0,n:[k0[1],-k0[0]],len:y0,H:3.6})}const X0=($,Z)=>{const[Q,o0]=wt(Ot,$,Z);return Q>-.95&&Q<4.3&&o0<0},C0=($,Z)=>Fi(i,$,Z),Q0=($,Z)=>zo(wo[1],$,Z,.35)||zo(wo[2],$,Z,.35)||zo(wo[3],$,Z,.35)||zo(wo[0],$,Z,.1);for(const $ of Oo){let Z=0;for(let Q=0;Q+1<$.pts.length;Q++){const o0=$.pts[Q],g0=$.pts[Q+1],K=Math.hypot(g0[0]-o0[0],g0[1]-o0[1]),p0=[(g0[0]-o0[0])/K,(g0[1]-o0[1])/K];for(const S0 of[-1,1]){const x0=[-p0[1]*S0,p0[0]*S0],y0=.3;let k0=null,Y0=null;const j0=nt=>{if(k0===null)return;const U0=k0,ot=nt,xt=o0[0]+p0[0]*((U0+ot)/2)+x0[0]*($.hw+.06),bt=o0[1]+p0[1]*((U0+ot)/2)+x0[1]*($.hw+.06),Bt=T2(xt,bt);if($.id==="cervantes"&&S0>0&&(Q===2||Q===1&&U0>K-1.3)){k0=null;return}if($.id==="cervantes"&&Q===1&&S0<0&&Math.abs(ot-12.6)<.01&&U0<11.28){const Dt=(N0,B0,Z0)=>[o0[0]+p0[0]*N0+x0[0]*B0,Z0,o0[1]+p0[1]*N0+x0[1]*B0],tt=[[U0,.75,.87,Bt+.2],[11.28,.75,.87,Bt+.2],[12.01,.785,.92,.014],[12.29,.86,.95,.014],[12.34,.911,.946,.014]].map(([N0,B0,Z0,Gt])=>[Dt(N0,B0,0),Dt(N0,Z0,0),Dt(N0,B0,Gt),Dt(N0,Z0,Gt)]),[dt,pt,ft,it]=tt[0];s.painted.quad(pt,dt,ft,it);for(let N0=1;N0<tt.length;N0++){const[B0,Z0,Gt,me]=tt[N0-1],[ae,ie,Wt,Zt]=tt[N0];s.painted.quad(B0,ae,Wt,Gt),s.painted.quad(ie,Z0,me,Zt),s.painted.quad(me,Gt,Wt,Zt)}const[At,Ct,i0,E0]=tt[tt.length-1];s.painted.quad(At,Ct,E0,i0),k0=null;return}if($.id==="cervantes"&&Q===2){const Dt=(dt,pt,ft)=>[o0[0]+p0[0]*dt+x0[0]*pt,ft,o0[1]+p0[1]*dt+x0[1]*pt],tt=[U0,...U0<fo&&ot>fo?[fo]:[],ot];for(let dt=1;dt<tt.length;dt++){const pt=tt[dt-1],ft=tt[dt],it=.18+te*Math.min(1,pt/fo),At=.18+te*Math.min(1,ft/fo),Ct=S0>0?.75:.87,i0=1.62-Ct;s.painted.quad(Dt(pt,Ct,it),Dt(pt,i0,it),Dt(ft,i0,At),Dt(ft,Ct,At)),s.painted.quad(Dt(pt,Ct,0),Dt(pt,Ct,it),Dt(ft,Ct,At),Dt(ft,Ct,0)),s.painted.quad(Dt(ft,i0,0),Dt(ft,i0,At),Dt(pt,i0,it),Dt(pt,i0,0))}k0=null;return}s.painted.obox(xt,bt,p0[0],p0[1],ot-U0,.12,0,Bt+.2),k0=null},at=nt=>{if(Y0===null)return;const U0=Y0,ot=nt;if(ot-U0>.5){const xt=$.front+.13,bt=o0[0]+p0[0]*((U0+ot)/2)+x0[0]*xt,Bt=o0[1]+p0[1]*((U0+ot)/2)+x0[1]*xt,Dt=Q===2&&S0<0&&Math.abs(U0-4.2)<.01&&ot===K,tt=$.id==="cervantes"&&(Dt||or(bt,Bt))?Uo([s.stucco.idx,s.painted.idx]):void 0,dt=1.85;s.stucco.obox(bt,Bt,p0[0],p0[1],ot-U0,.26,-.02,dt),s.painted.obox(bt,Bt,p0[0],p0[1],ot-U0+.02,.32,dt,dt+.06),s.painted.obox(bt,Bt,p0[0],p0[1],ot-U0,.2,dt+.06,dt+.12),tt==null||tt();const pt=[o0[0]+p0[0]*U0+x0[0]*$.front,o0[1]+p0[1]*U0+x0[1]*$.front],ft=[o0[0]+p0[0]*ot+x0[0]*$.front,o0[1]+p0[1]*ot+x0[1]*$.front];l.push({p:pt,q:ft,n:[-x0[0],-x0[1]],top:dt+.1})}Y0=null};for(let nt=0;nt<K;nt+=y0){const U0=nt+y0/2,ot=o0[0]+p0[0]*U0+x0[0]*($.hw+.06),xt=o0[1]+p0[1]*U0+x0[1]*($.hw+.06);let bt=!C0(ot,xt)&&!Q0(ot,xt);for(const Gt of Oo)Gt!==$&&rs(Gt,ot,xt).d<Gt.hw+.1&&(bt=!1);for(const Gt of wo)zo(Gt,ot,xt,.05)&&(bt=!1);ot>Kt.x0&&ot<Kt.x1&&xt>Kt.z0&&xt<Kt.z1&&(bt=!1);const Bt=$.id==="pool-link"||$.id==="elena-north"&&U0<k2+8.8,Dt=$.id==="cervantes"&&S0>0&&Math.abs(wt(d,ot,xt)[0])<.72,tt=$===A2||$===Xa&&(Z+U0>27.4||Z+U0<(S0>0?18.6:10)),dt=$.id==="cervantes"&&S0<0&&X0(ot,xt);(Dt||Bt||tt||dt)&&(bt=!1);const pt=$.id==="cervantes"&&or(ot,xt);bt&&!pt&&k0===null&&(k0=nt),(!bt||pt)&&j0(nt);const ft=o0[0]+p0[0]*U0+x0[0]*($.front+.15),it=o0[1]+p0[1]*U0+x0[1]*($.front+.15);let At=!C0(ft,it)&&!Q0(ft,it)&&!vr(ft,it,.3);for(const Gt of Oo)Gt!==$&&rs(Gt,ft,it).d<Gt.front+.05&&(At=!1);Math.hypot(ft+145.08,it-52.69)<3.3&&(At=!1),(tt||dt||Bt||$.id==="elena-north"&&S0>0&&U0>33||$.id==="cervantes"&&S0>0&&Z+U0>12.5)&&(At=!1),At&&Y0===null&&(Y0=nt),At||at(nt);const Ct=($.hw+.15+$.front)/2,i0=o0[0]+p0[0]*U0+x0[0]*Ct,E0=o0[1]+p0[1]*U0+x0[1]*Ct,[N0,B0]=wt(Ot,i0,E0);!(N0>-.8&&N0<4.2&&B0<-.7&&B0>-3)&&bt&&!C0(i0,E0)&&!vr(i0,E0,.1)&&Math.round(U0/y0)%2===0&&r.push({x:i0,z:E0,nx:x0[0],nz:x0[1],width:$.front-$.hw-.2,lane:$.id,s:Z+U0})}j0(K),at(K)}Z+=K}}{const[$,Z]=cs.outline,Q=p0=>$[0]+(p0-$[1])*(Z[0]-$[0])/(Z[1]-$[1]),o0=Kt.z1,g0=o0+.2,K=[[Kt.x0,o0],[Kt.x0,g0],[Q(g0),g0],[Q(o0),o0]];s.painted.horizontal(K,.5),K.forEach(([p0,S0],x0)=>{const[y0,k0]=K[(x0+1)%K.length];s.painted.quad([p0,0,S0],[y0,0,k0],[y0,.5,k0],[p0,.5,S0])})}sd(s),Mh(s),zh(t,e);const F0=($,Z,Q=!0,o0="")=>{if(!$.vertexCount)return;const g0=new Ht($.build(),Z);g0.castShadow=Q,g0.receiveShadow=!0,g0.name=o0,t.add(g0)};F0(H,Pt({key:"elena-sill",surface:`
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
}`}),!0,"elena-whitewash"),F0(v0,Pt({key:"elena-pendant-glass",transparent:!0,physical:!0,params:{transparent:!0,depthWrite:!1,side:No},surface:`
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
  vec2 centre = axis*(${so.lantern.along}-uCoverB[0].x);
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
}`}),!1,"elena-pendant-glass"),F0(n,_2(),!0,"eva-whitewash"),F0(s.stucco,e.stucco,!0,"stucco"),F0(s.painted,e.painted,!0,"painted"),F0(s.glass,e.glass,!1,"glass"),F0(s.timber,e.timber,!0,"timber"),F0(s.timberDark,e.timberDark,!0,"timberDark"),F0(s.ironG,e.ironGreen,!0,"ironG"),F0(s.ironB,e.ironBlack,!0,"ironB"),F0(s.terra,e.terracotta,!0,"terra"),F0(s.eaveClay,e.pot,!0,"eave-course"),F0(s.roof,e.roof,!0,"roof"),F0(s.soffit,e.painted,!1,"soffit"),F0(s.lantern,e.lanternPane,!1,"lantern"),F0(s.pane,e.lanternPane,!1,"lantern-panes");{const $=new qa(.032,12,8);for(const Z of a){const Q=new Ht($,e.bulb);Q.position.set(Z.x,Z.y,Z.z),Q.scale.set(1,1.35,1),t.add(Q)}}if(eo.length){const $=new Ht(Ds(eo),e.ironBlack);$.castShadow=!0,$.receiveShadow=!0,$.name="lantern-iron",t.add($)}if(t1.length){const $=new Ht(Ds(t1),e.terracotta);$.castShadow=!0,$.receiveShadow=!0,$.name="tile-mouths",t.add($)}F0(o,e.junctionStone,!0,"elena-inserts"),F0(Y,xd(),!1,"elena-lion-border"),F0(s.ceramic,e.ceramicBlue,!1,"ceramic"),F0(s.awning,e.awning,!0,"awnings"),F0(s.shutterG,e.timberGreen,!0,"shutters-green"),F0(s.coir,e.coir,!1,"doormats"),F0(s.hose,e.hose,!0,"hose"),F0(s.rubber,e.rubber,!1,"rubber");for(const[$,Z]of p.entries()){const Q=new Ht(Z,$<2?e.painted:e.stucco);Q.castShadow=!0,Q.receiveShadow=!0,t.add(Q)}return{group:t,masses:i,lanterns:c,climbers:l,beds:r,signs:v,bulbs:a}}function Ed(){return{stucco:ui(),stuccoWarm:ui(new Mt(1,.97,.92),"stuccoWarm"),painted:U3(),glass:X3(),timber:ba(new Mt(.3,.15,.07),"timber"),timberDark:ba(new Mt(.16,.085,.045),"timberDark"),timberBench:ba(new Mt(.11,.07,.045),"timberBench"),ironGreen:dr(new Mt(.035,.085,.055),"ironGreen"),ironBlack:dr(new Mt(.018,.018,.02),"ironBlack"),terracotta:$3(),rubber:O3(),roof:Y3(),leaves:_c("leaves",.72),bracts:_c("bracts",.6),fronds:_c("fronds",.5),bark:Ka(),palmBark:Ka(new Mt(.24,.19,.13),"palmbark"),pot:K3(),ceramicBlue:Ja(null,new Mt(.55,.62,.78),"ceramicBlue"),ceramicWhite:Ja(null,new Mt(.8,.8,.76),"ceramicWhite"),coping:J3(),steel:eh(),poolTile:nh(),awning:Z3(),lantern:pi(7),lanternPane:sh(),bulb:pi(55),foliageCore:th(),brass:Q3(),lawnLime:Pt({key:"elena-rim",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float grain = vnoise(wp*185.);
  float mottling = fbm2(wp.xz*13.+wp.y*5.);
  s.albedo = vec3(.89,.87,.83)*(.95+.05*mottling+.03*grain);
  s.rough=.91;
  s.height=.00075*grain+.0011*mottling;
  return s;
}`}),junctionStone:Pt({key:"elena-aggregate",surface:q2+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  // IMG_2286/2355/2540. Only the three H3 nosings have this worn
  // edge. The two flush lids and E1 aggregate are separate below.
  float footprint = max(length(dFdx(wp)),length(dFdy(wp)));
  vec2 offset = wp.xz - vec2(${Ot.ox},${Ot.oz});
  vec2 axis = vec2(${Ot.ax},${Ot.az});
  float across = dot(offset,vec2(-axis.y,axis.x));
  float course = floor(wp.y*5.+.5);
  float station = course < 1.5 ? ${xo[0]} : (course < 2.5 ? ${xo[1]} : ${xo[2]});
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
}`}),lawn:Pt({key:"elena-turf",uniforms:{uPoolPlan:{value:z2()}},surface:`
${S2}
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
}`}),cushion:Vs(new Mt(.72,.68,.6),"cushion"),lounger:Vs(new Mt(.75,.74,.72),"loungerframe"),lifeRing:Vs(new Mt(.75,.12,.06),"lifering"),lifeRingWhite:Vs(new Mt(.8,.8,.78),"liferingw"),soil:Vs(new Mt(.12,.08,.05),"soil"),timberGreen:ba(new Mt(.035,.11,.06),"timberGreen"),coir:ah(),hose:Vs(new Mt(.03,.22,.06),"hose"),soilMound:ch()}}const wr=.104,J1=.287,Y2=.066;function Dd(e,o,t){const{water:n,id:s}=o,a=new It,c=new It,l=new It;l.horizontal(n,R3);const r=n.map(([v,m],u)=>{const[i,f]=n[(u+n.length-1)%n.length],[h,x]=n[(u+1)%n.length],b=Math.hypot(x-f,h-i);return(w,g)=>[v+(x-f)*w/b,g,m-(h-i)*w/b]});let d=0;for(let v=0;v<n.length;v++){const m=(v+1)%n.length,u=r[v],i=r[m],f=d+Math.hypot(n[v][0]-n[m][0],n[v][1]-n[m][1]);c.quadUV(u(0,-.4),i(0,-.4),i(0,0),u(0,0),[d,-.4],[f,-.4],[f,0],[d,0]);const h=[[0,-.018],[-.032,-.012],[-.042,.006],[-.034,.023],[-.02,.03],[.06,.002],[.063,0]];for(let x=1;x<h.length;x++){const b=h[x-1],w=h[x];a.quadUV(u(...b),i(...b),i(...w),u(...w),[d,0],[f,0],[f,.03],[d,.03])}d=f}for(const[v,m,u]of[[c,t.poolTile,"mosaic"],[a,t.coping,"coping"],[l,oh(o),"water"]]){const i=new Ht(v.build(),m);i.name=s+"-"+u,i.receiveShadow=!0,i.castShadow=u==="coping",e.add(i)}}function qd(e,o){const t=new co;t.name="pool-gardens";const n=[];for(const u of o)Dd(t,u,e);const s=[],a=(u,i=.022)=>{const f=new x1(u.map(h=>new n0(...h)));s.push(new ta(f,u.length*7,i,10,!1))},c=(u,i)=>{s.push(new Po(.055,.07,.028,16).translate(u,.014,i))};function l(u,i,f){const[h,x]=f,b=i[0]-u[0],w=i[1]-u[1],g=Math.hypot(b,w);for(const z of[-1,1]){const[M,S]=z<0?u:i,p=h+b*z/2,y=x+w*z/2;c(M,S),a([[M,0,S],[M,.59,S],[(M+p)/2,.79,(S+y)/2],[p,.56,y],[p,-.96,y]]),n.push({x:M,z:S,r:.09})}for(const z of[-.12,-.44,-.76])s.push(new dn(g,.028,.1).rotateY(-Math.atan2(w,b)).translate(h,z,x))}for(const u of o)for(const i of u.ladders??[])l(...i);for(const{steps:u}of o){if(!u)continue;const{start:[i,f],forward:[h,x]}=u;for(const b of[-.35,.35]){const w=(z,M)=>[i+z*h-b*x,M,f+z*x+b*h],g=w(-.35,0);c(g[0],g[2]),a([g,w(-.35,.68),w(-.21,.86),w(.12,.8),w(.95,.39),w(1.11,.21),w(1.11,-.74)]),n.push({x:g[0],z:g[2],r:.08})}}for(const[u,i]of o.flatMap(f=>f.showers??[]))c(u,i),a([[u,0,i],[u,1.8,i],[u-.03,1.99,i],[u-.19,2.13,i],[u-.33,2.13,i],[u-.36,2.09,i]],.024),s.push(new Po(.031,.068,.046,20).translate(u-.36,2.07,i)),s.push(new Po(.027,.03,.07,16).rotateZ(Math.PI/2).translate(u-.041,1.04,i)),n.push({x:u,z:i,r:.07});const r=[],d=[];for(const[u,i]of o.flatMap(f=>f.covers??[]))r.push(new Po(.14,.14,.008,48).translate(u,.004,i)),d.push(new Po(.012,.012,.003,12).translate(u+.08,.009,i));for(const[u,i]of o.flatMap(f=>f.drains??[])){const f=new It;f.box(u-.19,0,i-.19,u+.19,.006,i+.19),r.push(f.build()),d.push(new Po(.15,.15,.006,48).translate(u,.009,i));for(const h of[.054,.079,.104,.129])s.push(new Ps(h,.004,6,48).rotateX(Math.PI/2).translate(u,.013,i));for(let h=0;h<4;h++)s.push(new dn(.27,.005,.008).rotateY(h*Math.PI/4).translate(u,.014,i));s.push(new Po(.042,.042,.01,24).translate(u,.015,i))}for(const[u,i]of[[r,e.coping],[d,e.ironBlack]]){if(!u.length)continue;const f=new Ht(Ds(u),i);f.receiveShadow=!0,t.add(f)}const v=[],m=[];for(const{centre:u,rings:i}of o)for(const[f,h]of i??[]){const x=Math.atan2(u[0]-f,u[1]-h);c(f,h),s.push(new Po(.025,.031,1.23,12).translate(f,.615,h));const b=w=>w.translate(0,0,wr).rotateY(x).translate(f,.92,h);s.push(new dn(.042,.04,.21).rotateY(x).translate(f+.08*Math.sin(x),1.135,h+.08*Math.cos(x))),v.push(b(new Ps(J1,.064,14,56)));for(let w=0;w<4;w++)m.push(b(new Ps(J1,Y2,14,6,.32).rotateZ(w*Math.PI/2-.16))),m.push(b(new Ps(.351,.006,6,16,Math.PI/2).rotateZ(w*Math.PI/2)));n.push({x:f,z:h,r:.13})}for(const[u,i]of[[s,e.steel],[v,e.lifeRing],[m,e.lifeRingWhite]]){if(!u.length)continue;const f=new Ht(Ds(u),i);f.castShadow=f.receiveShadow=!0,t.add(f)}return{group:t,obstacles:n}}const Gd=(Gs.rings??[]).map(([e,o])=>{const t=Math.atan2(Gs.centre[0]-e,Gs.centre[1]-o),n=Math.sin(t),s=Math.cos(t);return{x:e+wr*n,z:o+wr*s,ax:s,az:-n}});function Ui(e,o){const t=Y2+.2;for(const n of Gd){const s=e-n.x,a=o-n.z;if(Math.max(Math.abs(s),Math.abs(a))>=J1+t)continue;const c=Ne(s*n.ax+a*n.az,-J1,J1),l=s-c*n.ax,r=a-c*n.az,d=Math.hypot(l,r);if(d>=t)continue;if(d===0)return[e,o];const v=(t+1e-6)/d-1;return[e+l*v,o+r*v]}}function Rd(e){const{group:o,obstacles:t}=qd(e,[Gs,uc]),n=new It,s=new It;n.box(-.55,0,-.45,.55,.51,.45),n.box(-.575,.51,-.475,.575,.57,.475);for(const a of[-1,1]){const c=a*.265;s.box(c-.235,.048,.45,c+.235,.477,.454);for(let l=0;l<10;l++)n.box(c-.228,.062+.04*l,.454,c+.228,.09+.04*l,.472);s.box(c-.02,.38,.471,c+.02,.42,.485)}for(const[a,c]of[[n,e.painted],[s,e.ironBlack]]){const l=new Ht(a.build(),c);l.position.set(-171.28,0,19.6),l.rotation.y=40.1*Math.PI/180,l.castShadow=l.receiveShadow=!0,o.add(l)}return t.push({x:-171.28,z:19.6,r:.72}),{group:o,obstacles:t}}function _d(e,o,t=!1){const s=Math.max(96,Math.round(512/o*.22)),a=document.createElement("canvas");a.width=512,a.height=s;const c=a.getContext("2d");c.fillStyle="#e9e6dc",c.fillRect(0,0,512,s);const l=Math.max(1,Math.round(o/.15));c.strokeStyle="rgba(120,120,110,0.55)",c.lineWidth=2;for(let d=1;d<l;d++)c.beginPath(),c.moveTo(d/l*512,0),c.lineTo(d/l*512,s),c.stroke();if(c.strokeStyle="#1d3f8f",c.lineWidth=s*.06,c.strokeRect(s*.07,s*.07,512-s*.14,s-s*.14),c.fillStyle="#1d3f8f",c.font="600 "+Math.round(s*.5)+"px Georgia, 'Times New Roman', serif",c.textAlign="center",c.textBaseline="middle",c.fillText(e,512/2,s*.54,512*.86),e==="CALLE ELENA 18 36"){c.clearRect(0,0,512,s);let d=0;for(const v of e.split(" ")){const m=v.length*34;c.fillStyle="#14181e",c.fillRect(d,15,m,66),c.fillStyle="#faf9ed",c.font="bold 44px Georgia, serif",c.fillText(v,d+m/2,50,m-6),d+=m+12}}if(t||e==="CALLE DE ELENA"||e==="CALLE MIGUEL 1 19"){const d=512/e.length;c.clearRect(0,0,512,s),c.font="bold "+Math.round(s*.81)+"px Georgia, serif",[...e].forEach((v,m)=>{v!==" "&&(c.fillStyle="#181923",c.fillRect(m*d+1,0,d-2,s),c.fillStyle="#fffced",c.fillText(v,(m+.5)*d,s*.54,d-5))})}const r=new ra(a);return r.colorSpace=Ar,r.anisotropy=4,r}function A1(e,o=18){return new a2(e.map(([t,n])=>new Ge(t,n)),o)}function Wd(){const e=[[428,-8,180],[430,-6,90],[430,8,90],[425,13,0],[329,13,0],[325,10,-50],[323,4,0],[318,4,0],[315,8,35],[312,9,0],[106,9,0],[102,13,0],[96,13,0],[92,9,0],[69,9,0],[65,13,0],[60,13,0],[56,9,0]],o=new It,t=64,n=o.vertex([0,-.008,0],[0,-1,0],0,0),s=o.vertex([0,.009,0],[0,1,0],0,0);let a=[];for(const[r,d,v]of e){const m=v*Math.PI/180,u=Array.from({length:t},(i,f)=>{const h=2*Math.PI*f/t,x=Math.cos(h),b=Math.sin(h),w=x*r/1e3,g=b*r/1e3;return o.vertex([w,d/1e3,g],[x*Math.sin(m),Math.cos(m),b*Math.sin(m)],w,g)});for(let i=0;i<t;i++){const f=(i+1)%t;a.length?(o.tri(a[i],u[i],u[f]),o.tri(a[i],u[f],a[f])):o.tri(n,u[i],u[f])}a=u}for(let r=0;r<t;r++)o.tri(s,a[(r+1)%t],a[r]);const c=Pt({key:"elena-lawn-cover",surface:`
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
}`}),l=new Ht(o.build(),c);return l.name="elena-lawn-cover",l.position.set(-154.68,.098,61.42),l.receiveShadow=!0,l}function Cd(e,o){const t=new co;t.name="props";const n=[],s=[];for(const g of o.signs){const z=g.h??(g.text.length<=3?.18:.22),M=new s2(g.w,z),S=Ja(_d(g.text,g.w,g.darkTiles),new Mt(.8,.8,.76),"sign-"+g.text.replace(/\s/g,"")),p=new Ht(M,S);p.position.set(g.x+g.nx*.012,g.y,g.z+g.nz*.012),p.lookAt(g.x+g.nx,g.y,g.z+g.nz),t.add(p)}const a=A1([[0,0],[.17,0],[.2,.05],[.25,.42],[.28,.46],[.29,.5],[.255,.5],[.23,.46],[0,.44]]),c=A1([[0,0],[.11,0],[.13,.04],[.16,.28],[.18,.31],[.15,.31],[0,.29]]),l=A1([[0,0],[.12,0],[.2,.12],[.24,.3],[.2,.48],[.16,.52],[.18,.55],[.14,.55],[0,.5]]),r=A1([[0,0],[.22,0],[.27,.035],[.255,.04],[.2,.012],[0,.012]],24),d=[[0,0],[.17,0],[.18,.023],[.185,.07],[.245,.41],[.265,.417],[.272,.476],[.268,.486],[.249,.486],[.232,.436],[0,.436]],v=A1(d,32),m=v.getIndex().array,u=(d.length-1)*6,i=[],f=[];for(let g=0;g<m.length;g+=u){const z=g+u;i.push(...m.subarray(g,z-6)),f.push(...m.subarray(z-6,z))}v.setIndex(i.concat(f)),v.clearGroups(),v.addGroup(0,i.length,0),v.addGroup(i.length,f.length,1);const h=Pt({key:"elena-arch-clay",surface:`PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
      PS s = newPS();
      float height = wp.y - ${St.toFixed(4)};
      float south = 1.0 - step(0.0, dot(wp.xz - vec2(${kt.ox},${kt.oz}), vec2(${kt.cx},${kt.cz})));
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
    }`}),x=(g,z,M,S,p="none",y=!1,k=0)=>{const P=k?new Ht(v,[h,e.soil]):new Ht(y?l:S?a:c,y?e.ceramicBlue:e.pot);k&&!S&&P.scale.set(.66,.64,.66),P.position.set(g,z+(k?.012*(S?1:.7):.03),M);const D=new Ht(r,k?h:e.pot);D.position.set(g,z,M),D.scale.setScalar(S?1:.7),D.receiveShadow=!0,t.add(D),P.rotation.y=g*3.1,P.castShadow=!0,P.receiveShadow=!0,t.add(P);const q=S?.5:y?.55:.31;n.push({x:g,y:z+q+(k&&S?.47-k*.055:S?.45:.26),z:M,r:k&&S?.46:S?.48:.28,n:S?520:180,flower:p,hall:!!k}),s.push({x:g,z:M,r:S?.38:.25})};for(const g of[-1,1]){const[z,M]=s0(kt,8.25,g);x(z,St,M,!0,"none",!1,g)}const b=new It,w=new It;for(const[g,z]of[[9.55,-.91],[10.08,.92],[11.15,-.93],[11.55,.94]]){const[M,S]=s0(kt,g,z),p=(y,k,P,D,q,A,T)=>{const[E,R]=s0(kt,g+k,z+P);y.obox(E,R,kt.ax,kt.az,D,q,St+A,St+T)};p(b,0,0,.677,.395,0,.255),p(w,0,0,.636,.357,.255,.292);for(const y of[-1,1])p(b,y*.33,0,.04,.42,.255,.314),p(b,0,y*.19,.62,.04,.255,.314);s.push({x:M,z:S,r:.25}),n.push({x:M,y:St+.57,z:S,r:.28,n:180,flower:"none",hall:!0});for(let y=0;y<3;y++){const[k,P]=s0(kt,g+.24*y,z);n.push({x:k,y:St+.81+y*.23+(z>0?.12:0),z:P,r:.34+.03*y,n:235,hall:!0})}}for(const g of[new Ht(b.build(),e.painted),new Ht(w.build(),e.soil)])g.castShadow=g.receiveShadow=!0,g.name="elena-hedge-bed",t.add(g);for(const[g,z,M]of[[1.78,-we+.35,!0],[1.68,we-.35,!0],[5.6,-we+.3,!1]]){const[S,p]=s0(Fe,g,z);x(S,te,p,M,"none",!M)}for(const g of[-1,1]){const[z,M]=s0(De,Io-1.72,g*.86);x(z,te,M,!1,"red")}for(const[g,z]of[[-150.6,46.7],[-158.6,26.6],[-146,47.6]])x(g,0,z,!1,"red");{const g=new It,[z,M]=s0(Fe,5.75,we-.28),S=Fe.ax,p=Fe.az;for(let k=-2;k<=2;k++)g.obox(z+Fe.cx*k*.082,M+Fe.cz*k*.082,S,p,1.5,.074,.42,.46);for(const k of[.55,.67,.79])g.obox(z+Fe.cx*.17,M+Fe.cz*.17,S,p,1.5,.045,k,k+.105);for(const k of[-.65,.65])g.obox(z+S*k,M+p*k,S,p,.06,.4,0,.42),g.obox(z+S*k+Fe.cx*.17,M+p*k+Fe.cz*.17,S,p,.05,.05,.42,.9);const y=new Ht(g.build().translate(0,te,0),e.timberBench);y.castShadow=!0,y.receiveShadow=!0,t.add(y),s.push({x:z+S*.5,z:M+p*.5,r:.35},{x:z-S*.5,z:M-p*.5,r:.35})}return t.add(Wd()),{group:t,balls:n,obstacles:s}}const Ld=`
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
}`,jd=`
layout(location = 1) out highp vec4 gNormal;
uniform vec3 uSunColor; uniform float uGain;
varying float vLit; varying float vFade;
void main(){
  vec2 c = gl_PointCoord - 0.5;
  float a = smoothstep(0.5, 0.1, length(c));
  if (vLit < 0.5 || a < 0.01) discard;
  gl_FragColor = vec4(uSunColor * uGain * a * vFade, 1.0);
  gNormal = vec4(0.0);
}`;function Fd(e){const o=new co;o.name="motes";const t=[];for(const s of e){const a=new Float32Array(s.n*3),c=new Float32Array(s.n*4);for(let f=0;f<s.n;f++)c[f*4]=Math.random(),c[f*4+1]=Math.random(),c[f*4+2]=Math.random(),c[f*4+3]=Math.random();const l=new Fo;l.setAttribute("position",new Vr(a,3)),l.setAttribute("aSeed",new Vr(c,4));const r=s.a1-s.a0,d=s.c1-s.c0,v=new kr({vertexShader:Ld,fragmentShader:jd,uniforms:{uTime:Ut.uTime,uSunColor:Ut.uSunColor,tShadow:{value:null},uShadowMat:{value:new Ze},uBoxMin:{value:new n0(0,s.y0,0)},uBoxSize:{value:new n0(r,s.y1-s.y0,d)},uPx:{value:800},uBias:{value:.001},uGain:{value:1.6}},blending:Cl,depthWrite:!1,transparent:!0}),m=new Ll(l,v);m.frustumCulled=!1;const[u,i]=s0(s.f,s.a0,s.c0);m.matrixAutoUpdate=!1,m.matrix.makeBasis(new n0(s.f.ax,0,s.f.az),new n0(0,1,0),new n0(s.f.cx,0,s.f.cz)),m.matrix.setPosition(u,0,i),m.renderOrder=20,o.add(m),t.push(v)}return{group:o,bind:(s,a)=>{const c=s.shadow.map;for(const l of t)l.uniforms.tShadow.value=c?c.texture:null,l.uniforms.uShadowMat.value.copy(s.shadow.matrix),l.uniforms.uPx.value=a,l.uniforms.uBias.value=Math.abs(s.shadow.bias)*1.5+3e-4,l.visible=!!c}}}async function Nd(e,o,t){const n=new co;n.name="world";const s=Ed(),a=()=>new Promise(G=>setTimeout(G,0));o(.05,"Laying the terracotta");const c=H3(hh(dh)),l=new Ht(ff(L2),c);l.receiveShadow=!0,l.name="ground",n.add(l);{const G=new Fo,_=[[1,Wo,-Lt,.12],[so.level.rampLength,Wo,.12,Lt],[Wo,qe.a1,-qe.hw,qe.hw],[Xe.a0,Xe.a1+.3,-1.7,Xe.hw]],L=[],C=[];for(const[N,B,H,Y]of _){const X=L.length/3;for(const[J,d0]of[[N,H],[B,H],[B,Y],[N,Y]]){const[M0,R0]=s0(kt,J,d0);L.push(M0,St,R0)}C.push(X,X+2,X+1,X,X+3,X+2)}if(G.setAttribute("position",new Se(L,3)),G.setAttribute("normal",new Se(L.map((N,B)=>B%3===1?1:0),3)),G.setAttribute("uv",new Se(new Array(L.length/3*2).fill(0),2)),G.setIndex(C),G.computeVertexNormals(),G.getAttribute("normal").getY(0)<0){for(let N=0;N<C.length;N+=3)[C[N+1],C[N+2]]=[C[N+2],C[N+1]];G.setIndex(C),G.computeVertexNormals()}const U=new Ht(G,c);U.receiveShadow=!0,n.add(U)}await a();const r=new It,d=(G,_,L,C,j,U,N=U)=>{const B=(H,Y,X)=>{const[J,d0]=s0(G,H,Y);return[J,X,d0]};r.quad(B(_,C,U),B(_,j,U),B(L,j,N),B(L,C,N))},v=-1.075;d(Ot,0,fo,v,.02,0,te);const[m,u]=s0(Ot,0,v),[i,f]=s0(Ot,fo,v),h=[-Ot.cx,0,-Ot.cz];r.tri(r.vertex([m,0,u],h,0,0),r.vertex([i,te,f],h,fo,te),r.vertex([i,0,f],h,fo,0)),xo.forEach((G,_)=>d(Ot,G,xo[_+1]??fo,.02,.78,te*(_+1)/xo.length)),n.add(Qf(s,c)),n.add(df(s)),n.add(hf(s,c)),n.add(mf(s,t.foliageDensity)),n.add(If(s)),n.add(Vf(s)),d(Ot,fo,r2,-1.12,1.12,te);const x=(G,_=!1)=>{const L=N=>wt(Ot,...s0(Fe,N,G))[1],C=_?To:(-1.12-L(0))/(L(1)-L(0)),[j,U]=s0(Fe,C,G);return[j,te+(_?.001:0),U]};r.quad(x(-we),x(we),x(we,!0),x(-we,!0)),d(jo,0,ce.end,-.64,ce.across[0],0,.5),ce.risers.forEach((G,_)=>d(jo,G+xs,ce.risers[_+1]??ce.end,ce.across[0],ce.across[1],.5*(_+1)/ce.risers.length)),n.add(td(s));const b=Oo.find(G=>G.id==="miguel-inner");for(let G=1;G<b.pts.length;G++){const[_,L]=b.pts[G-1],[C,j]=b.pts[G],U=Vt([_,L],[C-_,j-L]);d(U,-.07,Math.hypot(C-_,j-L)+.07,-1.15,1.15,te+5e-4*G)}const w=(G,_)=>{const[L,C]=s0(De,-.35,G);if(_)return[L,te+.002,C];const U=(-1.5-wt(He,L,C)[1])/(De.ax*He.cx+De.az*He.cz);return[L+De.ax*U,te,C+De.az*U]};r.quad(w(-1.27,!0),w(1.27,!0),w(1.27,!1),w(-1.27,!1)),P2.draw(r);const g=new Ht(r.build(),c);g.receiveShadow=!0,g.name="cervantes-upper-lane",n.add(g),o(.2,"Raising the walls");const z=Td(s);z.signs.push(...k5),n.add(z.group),n.add(Xf(s)),n.add(ih(s,t.foliageDensity,!1)),await a(),o(.45,"Filling the pools");const M=Rd(s);n.add(M.group);const S=Cd(s,z);n.add(S.group),await a();const p=[...M.obstacles,...S.obstacles],y=(G,_)=>{if(wh(G,_))return!1;const L=z3(G,_);if(L!==void 0)return L;const[C,j]=wt(kt,G,_);if(C>=qe.a1-.34&&C<=Xe.a1&&Math.abs(j)<Xe.hw)return!1;const U=C>Wo-.55?1.15:Lt;let N=C>=-1.38&&C<qe.a1-.34&&Math.abs(j)<U-.22;if(lr(C,j,.22)&&(N=!0),C>=0&&C<qe.a1&&Math.abs(j)<Lt&&!N)return!1;for(const v0 of Oo){const J0=rs(v0,G,_);J0.d<=v0.hw-.05&&J0.s>=v0.walk[0]&&J0.s<=v0.walk[1]&&(N=!0)}if(!N)for(const v0 of wo)zo(v0,G,_,-.22)&&(N=!0);!N&&G>Kt.x0+.25&&G<Kt.x1&&_>Kt.z0+.25&&_<Kt.z1-.25&&(N=!0),!N&&G>-137.65&&G<-119.7&&_>85.8&&_<99.3&&(N=ir(G,_)||G>-137.58+Math.max(0,_-89.43)*.45&&G<-121&&_>86.3&&_<98),bf(G,_)&&(N=!0);const[B,H]=wt(fa,G,_);B>=-.56&&B<gs-.22&&Math.abs(H)<.31&&(N=!0);const[Y,X]=wt(jo,G,_);if(Y>=0&&Y<ce.end&&(X<-.6||X>ce.across[1])&&Math.abs(X)<1.4||Y>2.4&&Y<3.7&&Math.abs(X)>.61&&Math.abs(X)<1.4||(N=v5(G,_)||p3(G,_)||ei(G,_)||(y5(G,_)??N),o5(G,_)||!N&&!t5(G,_))||_>89&&_<101&&G<-134&&G>-140&&(Me(G,_,mr)||Yo(G,_,mr)<.22))return!1;const[J,d0]=wt(De,G,_);if(J>Io-1.39&&J<Io-.78&&Math.abs(d0)>.8&&Math.abs(d0)<1.8||J>-.78&&J<.1&&Math.abs(d0)>.63&&Math.abs(d0)<1.9)return!1;const[M0,R0]=wt(je,G,_);if(M0>-1&&M0<.4&&Math.abs(R0)>.51&&Math.abs(R0)<3.9)return!1;const[L0,st]=wt(Fe,G,_);if(Math.abs(L0-To+.15)<.36&&Math.abs(st)>.9&&Math.abs(st)<we+.3||L0>$o-.48&&L0<$o+.15&&Math.abs(st)>1.14&&Math.abs(st)<1.94||D3(G,_,.38)||E3(G,_,.38)||Ui(G,_))return!1;for(const v0 of p)if(Math.hypot(G-v0.x,_-v0.z)<v0.r+.2)return!1;return!0};o(.6,"Training the bougainvillea");const k=md(s,z,t.foliageDensity,(G,_,L)=>vr(G,_,L),S.balls);n.add(k.group);const P=uh(k.group,s,t.foliageDensity);for(const G of k.obstacles)p.push(G);await a();const D=[];for(const G of z.lanterns.filter(_=>_.hanging)){const _=new jl(16761993,1.3,6.5,2);_.position.set(G.x,G.y-.9,G.z),_.castShadow=!1,n.add(_),D.push(_)}const q=[];{const[G,_]=s0(kt,Wo/2,0);q.push([G,_,kt.ax,kt.az,Wo/2,Lt,Ln,2.4]);const[L,C]=s0(Fe,(To+$o)/2,0),[j,U]=s0(De,Io/2,0);q.push([j,U,De.ax,De.az,Io/2,1.27,Qo,1.5]),q.push([L,C,Fe.ax,Fe.az,(To-$o)/2,we,Qo,2.2])}v1("covered passages",q.length,Ut.uCoverA.value.length),q.forEach((G,_)=>{Ut.uCoverA.value[_].set(G[0],G[1],G[2],G[3]),Ut.uCoverB.value[_].set(G[4],G[5],G[6],G[7])});const A=q.map(G=>({cx:G[0],cz:G[1],ax:G[2],az:G[3],halfLen:G[4]+1.2,halfWidth:G[5]+.2,height:G[6]+.2,density:.2}));{const G=qe.a0,_=Xe.a1,[L,C]=s0(kt,(G+_)/2,0);A.push({cx:L,cz:C,ax:kt.ax,az:kt.az,halfLen:(_-G)/2,halfWidth:qe.hw+.2,height:3.6,density:.18})}v1("shaft air boxes",A.length,_e.air);const T=(G,_)=>{for(const L of q){const C=G-L[0],j=_-L[1],U=C*L[2]+j*L[3],N=-C*L[3]+j*L[2];if(Math.abs(U)<L[4]&&Math.abs(N)<L[5]+.1)return Math.min(1,(L[4]-Math.abs(U))/2)}return 0},E=(G,_)=>{for(const j of W2.mats){const U=G-j.x,N=_-j.z,B=Math.cos(j.angle),H=Math.sin(j.angle);if(Math.abs(B*U+H*N)<j.along&&Math.abs(-H*U+B*N)<j.across)return"pebble"}const[L,C]=wt(kt,G,_);if(lr(L,C)&&Math.abs(C)>Lt)return"tile";if(L>0&&L<1.65&&C>.12&&C<Lt)return"rubber";for(const j of wo)if(zo(j,G,_)&&j.kind===2)return"glaze";if(ei(G,_)&&d2(G,_)[0]>=.15)return"tile";if(ir(G,_)||_>85&&G>-139)return"deck";for(const j of Oo)if(rs(j,G,_).d<j.hw&&j.kind===2)return"glaze";return"tile"},R=Fd([{f:kt,a0:.2,a1:Wo,c0:-Lt+.05,c1:Lt-.05,y0:St+.1,y1:Ln-.1,n:1400},{f:kt,a0:Wo,a1:Xe.a1,c0:-1.7,c1:Xe.hw,y0:St+.1,y1:3.3,n:1600}]);n.add(R.group),e.add(n),o(1,"Ready");const W=[...k.emitters,{x:fr[0],z:fr[1],kind:"pool"},{x:hr[0],z:hr[1],kind:"pool"}];return{group:n,sections:P,mats:s,arch:z,walkable:y,slide:Ui,groundY:T2,surfaceAt:E,coverAt:T,airs:A,lights:D,emitters:W,motes:R}}const Bd=2.1,Hi=3.8,Vd=.75;class Ud{constructor(o){rt(this,"x",0);rt(this,"z",0);rt(this,"yaw",0);rt(this,"pitch",0);rt(this,"eye",1.62);rt(this,"y",0);rt(this,"vx",0);rt(this,"vz",0);rt(this,"phase",0);rt(this,"crouchT",0);rt(this,"yawVel",0);rt(this,"dip",0);rt(this,"lastGround",0);rt(this,"onStep",null);rt(this,"speed",0);this.env=o}teleport(o,t,n,s,a){this.x=o,this.z=t,this.yaw=n*Math.PI/180,this.pitch=s*Math.PI/180,this.vx=this.vz=0,this.lastGround=this.env.groundY(o,t),this.y=a!==void 0?a-this.eye:this.lastGround}update(o,t,n){var S,p,y;this.yaw+=t.lookDX,this.pitch=Math.max(-1.35,Math.min(1.35,this.pitch-t.lookDY)),this.yawVel=this.yawVel*.85+t.lookDX/Math.max(o,.001)*.15;const s=t.crouch?1:0;this.crouchT+=(s-this.crouchT)*Math.min(1,o*8);const a=t.crouch?Vd:t.run?Hi:Bd,c=Math.sin(this.yaw),l=-Math.cos(this.yaw),r=Math.cos(this.yaw),d=Math.sin(this.yaw);let v=c*t.move.y+r*t.move.x,m=l*t.move.y+d*t.move.x;const u=Math.hypot(v,m);u>1&&(v/=u,m/=u);const i=v*a,f=m*a,h=u>.01?7:9;this.vx+=(i-this.vx)*Math.min(1,o*h),this.vz+=(f-this.vz)*Math.min(1,o*h);const x=this.x,b=this.z,w=Math.max(1,Math.ceil(Math.hypot(this.vx,this.vz)*o/.08));for(let k=0;k<w;k++){const P=this.vx*o/w,D=this.vz*o/w,q=this.x+P,A=this.z+D;if(this.env.walkable(q,A)){this.x=q,this.z=A;continue}const T=(p=(S=this.env).slide)==null?void 0:p.call(S,q,A);T&&this.env.walkable(...T)?[this.x,this.z]=T:this.env.walkable(q,this.z)?(this.x=q,this.vz*=.5):this.env.walkable(this.x,A)?(this.z=A,this.vx*=.5):(this.vx*=.2,this.vz*=.2)}const g=Math.hypot(this.x-x,this.z-b);this.speed=o>0?g/o:0;const z=this.env.groundY(this.x,this.z);Math.abs(z-this.lastGround)>.05&&(this.dip=Math.min(.05,this.dip+.025)),this.lastGround=z,this.y+=(z-this.y)*Math.min(1,o*10),this.dip*=Math.exp(-o*7);const M=this.phase;this.phase+=g*(t.run?2.15:2.6),Math.floor(M/Math.PI)!==Math.floor(this.phase/Math.PI)&&this.speed>.3&&((y=this.onStep)==null||y.call(this,this.speed))}apply(o,t,n){const s=this.eye-(this.eye-1.05)*this.crouchT,a=t,c=Math.min(1,this.speed/Hi),l=Math.abs(Math.sin(this.phase))*(.022+.03*c)*a*Math.min(1,this.speed/.6),r=Math.sin(this.phase)*.012*a*Math.min(1,this.speed/.6),d=Math.sin(n*1.6)*.004*a,v=Math.cos(this.yaw),m=Math.sin(this.yaw);o.position.set(this.x+v*r,this.y+s+l+d-this.dip*a,this.z+m*r),o.rotation.order="YXZ";const u=Qt.clamp(-this.yawVel*.012,-.05,.05)*a+Math.sin(this.phase*.5)*.004*a*c;o.rotation.set(this.pitch+Math.sin(n*.9)*.002*a,-this.yaw,u)}}function $i(e,o,t=!1){const n=Math.floor(e.sampleRate*o),s=e.createBuffer(2,n,e.sampleRate);for(let a=0;a<2;a++){const c=s.getChannelData(a);let l=0,r=0,d=0;for(let v=0;v<n;v++){const m=Math.random()*2-1;t?(l=.99765*l+m*.099,r=.963*r+m*.2965,d=.57*d+m*1.0526,c[v]=(l+r+d+m*.1848)*.18):c[v]=m}}return s}function Oi(e,o,t){const n=Math.floor(e.sampleRate*o),s=e.createBuffer(2,n,e.sampleRate);for(let a=0;a<2;a++){const c=s.getChannelData(a);for(let l=0;l<n;l++){const r=l/e.sampleRate;c[l]=(Math.random()*2-1)*Math.pow(1-r/o,3)*.5}for(const l of t){const r=Math.floor((l+a*.0031)*e.sampleRate);r<n&&(c[r]+=.6*(1-l/o))}}return s}class Hd{constructor(o){rt(this,"ctx",null);rt(this,"master");rt(this,"dry");rt(this,"wetIn");rt(this,"wetOut");rt(this,"passageSend");rt(this,"courtSend");rt(this,"noise");rt(this,"pink");rt(this,"cicadas",[]);rt(this,"pools");rt(this,"poolGain");rt(this,"poolPanner");rt(this,"outside");rt(this,"nextSong",0);rt(this,"nextVoice",0);rt(this,"birds");rt(this,"whistle");rt(this,"enabled",!0);this.pools=o.filter(t=>t.kind==="pool"),this.birds=o.filter(t=>t.kind==="cicada")}start(){if(!this.enabled)return;if(this.ctx){this.ctx.state!=="running"&&this.ctx.resume();return}const o=window.AudioContext||window.webkitAudioContext;if(!o)return;const t=new o;this.ctx=t,t.resume(),this.noise=$i(t,3),this.pink=$i(t,6,!0);const n=t.createBiquadFilter();n.type="highpass",n.frequency.value=36;const s=t.createDynamicsCompressor();s.threshold.value=-18,s.ratio.value=3,this.master=t.createGain(),this.master.gain.value=0,this.master.gain.setTargetAtTime(.9,t.currentTime,.18),this.master.connect(n).connect(s).connect(t.destination),this.dry=t.createGain(),this.dry.connect(this.master),this.outside=t.createGain(),this.outside.connect(this.dry),this.wetIn=t.createGain(),this.wetOut=t.createGain(),this.wetOut.gain.value=.5,this.wetOut.connect(this.master);const a=t.createConvolver();a.buffer=Oi(t,.75,[.009,.018,.027,.041,.055]);const c=t.createConvolver();c.buffer=Oi(t,1.3,[.03,.07]),this.passageSend=t.createGain(),this.courtSend=t.createGain(),this.passageSend.gain.value=0,this.courtSend.gain.value=.25,this.wetIn.connect(this.passageSend).connect(a).connect(this.wetOut),this.wetIn.connect(this.courtSend).connect(c).connect(this.wetOut),t.listener.positionY.value=1.6,this.beds()}setEnabled(o){o&&!this.enabled&&this.ctx&&(this.nextSong=this.ctx.currentTime+.6),this.enabled=o,this.ctx&&this.master.gain.setTargetAtTime(o?.9:0,this.ctx.currentTime,.1)}loop(o,t=1){const n=this.ctx.createBufferSource();return n.buffer=o,n.loop=!0,n.playbackRate.value=t,n.loopStart=Math.random()*.5,n.start(0,Math.random()*o.duration),n}panner(o,t,n,s=3,a=1.2){const c=this.ctx.createPanner();return c.panningModel="HRTF",c.distanceModel="inverse",c.refDistance=s,c.rolloffFactor=a,c.positionX.value=o,c.positionY.value=t,c.positionZ.value=n,c}beds(){const o=this.ctx;{const t=this.loop(this.pink,1),n=o.createBiquadFilter();n.type="bandpass",n.frequency.value=1400,n.Q.value=.4;const s=o.createGain();s.gain.value=.016;const a=o.createOscillator();a.frequency.value=.07;const c=o.createGain();c.gain.value=.009,a.connect(c).connect(s.gain),a.start(),t.connect(n).connect(s).connect(this.outside)}for(const[t,n,s]of[[-214,8.3,.67],[-75,11.8,.84]]){const a=o.createBiquadFilter();a.type="lowpass",a.frequency.value=750,a.Q.value=-3;const c=o.createGain();c.gain.value=.037;const l=o.createOscillator();l.frequency.value=1/n;const r=o.createGain();r.gain.value=.022,l.connect(r).connect(c.gain);const d=o.createGain();d.gain.value=420,l.connect(d).connect(a.frequency),l.start(),this.loop(this.pink,s).connect(a).connect(c).connect(this.panner(t,0,250,85,.35)).connect(this.outside)}this.trees(this.birds);{const t=this.loop(this.noise,.5),n=o.createBiquadFilter();n.type="bandpass",n.frequency.value=600,n.Q.value=3,this.poolGain=o.createGain(),this.poolGain.gain.value=0;const s=o.createOscillator();s.frequency.value=.6;const a=o.createGain();a.gain.value=300,s.connect(a).connect(n.frequency),s.start(),this.poolPanner=this.panner(0,0,0,4.5,1.1),t.connect(n).connect(this.poolGain).connect(this.poolPanner).connect(this.dry)}this.whistle=o.createPeriodicWave([0,0,0,0],[0,1,.085,.025]),this.nextSong=o.currentTime+.65}trees(o){const t=this.ctx,n=[];for(const s of o)n.every(a=>Math.hypot(a.x-s.x,a.z-s.z)>12)&&n.push(s);for(const s of n.slice(0,7)){const a=this.loop(this.noise,1),c=t.createBiquadFilter();c.type="bandpass",c.frequency.value=4200+Math.random()*2500,c.Q.value=6;const l=t.createGain();l.gain.value=0;const r=t.createOscillator();r.type="square",r.frequency.value=55+Math.random()*60;const d=t.createGain();d.gain.value=.5,r.connect(d).connect(l.gain),r.start();const v=t.createGain();v.gain.value=0;const m=this.panner(s.x,3.5,s.z,2.5,1.4);a.connect(c).connect(l).connect(v).connect(m),m.connect(this.dry),m.connect(this.wetIn),this.cicadas.push({g:v,p:m,x:s.x,z:s.z})}}add(o){const t=o.filter(n=>n.kind==="cicada");this.birds.push(...t),this.pools.push(...o.filter(n=>n.kind==="pool")),this.ctx&&this.trees(t)}song(o,t){const n=this.ctx,s=this.nextVoice;this.nextVoice=1-s;const a=this.birds.filter(m=>{const u=Math.hypot(o-m.x,t-m.z);return u>5&&u<17}),c=a[Math.floor(Math.random()*a.length)]??this.birds[0];if(!c){this.nextSong=1/0;return}const l=this.panner(c.x,4.4,c.z,8,.65);l.connect(this.outside);const r=.91+Math.random()*.18;let d=n.currentTime+.04;const v=(m,u,i,f,h)=>{const x=n.createOscillator();x.setPeriodicWave(this.whistle);const b=m*(.9+Math.random()*.2);x.frequency.setValueAtTime(u*r,d),x.frequency.exponentialRampToValueAtTime(i*r,d+b*.32),x.frequency.exponentialRampToValueAtTime(f*r,d+b*.86),x.frequency.exponentialRampToValueAtTime(f*r*.92,d+b);const w=n.createGain();w.gain.setValueAtTime(0,d);const g=h*(2+Math.random()*.5);w.gain.linearRampToValueAtTime(g,d+.012),w.gain.exponentialRampToValueAtTime(g*.65,d+b*.62),w.gain.linearRampToValueAtTime(0,d+b),x.connect(w).connect(l),x.start(d),x.stop(d+b),d+=b+.008+Math.random()*.014};if(!s)v(.19,1740,2310,2100,.021),v(.1,2040,1790,1590,.016),d+=.08+Math.random()*.12,v(.13,1470,1690,2590,.019),Math.random()<.7&&v(.15,2610,2490,1780,.014);else{v(.095,2980,3550,2460,.012),d+=.1;const m=3+Math.floor(Math.random()*4);for(let u=0;u<m;u++){const i=3420-u*95;v(.062,i,i*1.15,i*.75,.012-u*.001)}}this.nextSong=d+2.2+Math.random()*4.8}step(o,t,n){if(!this.ctx||!this.enabled)return;const s=this.ctx,a=s.currentTime,c=s.createBufferSource();c.buffer=this.noise;const l=s.createBiquadFilter(),r=s.createBiquadFilter(),d=s.createGain(),v=(n?.4:1)*(.5+Math.min(.5,t/5))*(.94+Math.random()*.12);let m=.06;switch(o){case"glaze":l.type="bandpass",l.frequency.value=3200,l.Q.value=1.5,m=.09;break;case"pebble":l.type="bandpass",l.frequency.value=2200,l.Q.value=.6,m=.12;break;case"rubber":l.type="lowpass",l.frequency.value=320,l.Q.value=.7,m=.08;break;case"deck":l.type="bandpass",l.frequency.value=1500,l.Q.value=1,m=.05;break;default:l.type="bandpass",l.frequency.value=2400,l.Q.value=1.1,m=.06}if(r.type="peaking",r.frequency.value=350,r.gain.value=8,d.gain.setValueAtTime(0,a),d.gain.linearRampToValueAtTime(.32*v,a+.004),d.gain.exponentialRampToValueAtTime(.001,a+m),c.playbackRate.value=.94+Math.random()*.12,c.connect(l).connect(r).connect(d),d.connect(this.dry),d.connect(this.wetIn),c.start(a,Math.random()*2,m+.02),o==="pebble")for(let u=1;u<3;u++){const i=s.createBufferSource();i.buffer=this.noise;const f=s.createGain();f.gain.setValueAtTime(0,a+u*.025),f.gain.linearRampToValueAtTime(.12*v,a+u*.025+.003),f.gain.exponentialRampToValueAtTime(.001,a+u*.025+.04),i.connect(l),i.connect(f).connect(this.dry),i.start(a+u*.025,Math.random()*2,.05)}}update(o,t,n,s,a,c){if(!this.ctx)return;const l=this.ctx,r=l.listener,d=l.currentTime;r.positionX&&(r.positionX.setTargetAtTime(o,d,.05),r.positionY.setTargetAtTime(t,d,.05),r.positionZ.setTargetAtTime(n,d,.05),r.forwardX.setTargetAtTime(Math.sin(s),d,.05),r.forwardY.value=0,r.forwardZ.setTargetAtTime(-Math.cos(s),d,.05),r.upX.value=0,r.upY.value=1,r.upZ.value=0),this.passageSend.gain.setTargetAtTime(.9*a,d,.3),this.courtSend.gain.setTargetAtTime(.25*(1-a),d,.3),this.cicadas.forEach((u,i)=>{const f=Math.max(0,Math.sin(c*(.09+i*.013)+i*2.1));u.g.gain.setTargetAtTime(.019*f*f*(1-.6*a),d,.5)});let v=1/0,m;for(const u of this.pools){const i=Math.hypot(o-u.x,n-u.z);i<v&&(v=i,m=u)}m&&(this.poolPanner.positionX.value=m.x,this.poolPanner.positionZ.value=m.z),this.poolGain.gain.setTargetAtTime(.08*Math.max(0,1-v/14),d,.4),this.outside.gain.setTargetAtTime(1-a*.59,d,.32),this.enabled&&d>=this.nextSong&&this.song(o,n)}}const X2=Vt([-100.46,74.56],[45.08,-26.42]),On=(e,o)=>s0(X2,e,o),pu=(e,o)=>wt(X2,e,o),$d={x0:-125,x1:-46,z0:38,z1:154};function Zs(e,o,t,n,s,a,c){const[l,r]=On(n,s);return{id:e,label:o,photo:"IMG_"+t,x:l,z:r,yaw:a,pitch:c,fov:62,note:"Provisional · separate from pool, Jorge and Picasso"}}const Z2=[Zs("E2","Eva · east lawn",2336,-11.96,0,59.6,-11),Zs("E2A","Eva · pool gate",2504,.045,0,239.6,-12),Zs("E2B","Eva · bench",2727,38.4,0,235,-20),Zs("E2C","Teodoro · inland",2493,0,40,329.6,-15),Zs("E2D","Eva · paving",2732,18.8,0,218,-45),Zs("E2E","Teodoro · gardens",2235,0,78,329.6,-12)],[Ia,Yi]=Ki.find(e=>e.id==="jorge").points,Od=Vt([Ia[0],Ia[1]],[Yi[0]-Ia[0],Yi[1]-Ia[1]]),N1=(e,o)=>s0(Od,e,o),Yd={x0:-140,x1:-15,z0:100,z1:198};function Ks(e,o,t,n,s,a,c,l){const[r,d]=N1(n,s);return{id:e,label:o,photo:"IMG_"+t,x:r,z:d,yaw:a,pitch:c,fov:62,note:l}}const K2=[Ks("J2","Jorge · bench",2182,117,0,240,-12,"Private thresholds opposite the bench"),Ks("J2A","Jorge · west",2697,1,0,60,-8,"Flagstones and gateway"),Ks("J2B","Teodoro · turn",2234,97,0,254,-19,"Drain and octagon branch"),Ks("J2C","Guillermo · inland",2773,136.16,1.6,330,-14,"Squares into octagons"),Ks("J2D","Guillermo · seaward",2823,136.16,-6,150,-16,"Return to the junction, truncated south of Jorge"),Ks("J2E","Jorge · planter",2230,111,0,39,-32,"Reverse diagnostic of the first brick sill")],Xd=[{id:"L3",label:"South pool · Dalí ramp",photo:"IMG_2294",x:-120.92,z:216.71,yaw:58,pitch:-5},{id:"L3C",label:"Open court",photo:"IMG_2980",x:-107.1,z:208,yaw:58,pitch:-9},{id:"L3R",label:"Return to Dalí",photo:"IMG_2978",x:-94.2,z:200,yaw:238,pitch:-7},{id:"L3D",label:"Clover deck",photo:"IMG_3033",x:-91,z:197,yaw:17,pitch:-9},{id:"L3P",label:"Palm and sea",photo:"IMG_2188",x:-91,z:173,yaw:175,pitch:-6},{id:"L3S",label:"Lawn from Paseo",photo:"IMG_2349",x:-75.69,z:202.94,yaw:316,pitch:-3}].map(e=>({...e,fov:62,ev:.7,time:"midday",note:"Provisional south garden sightline"})),Zd=[{id:"B3",label:"Barraka · approach",photo:"IMG_2616",x:30.45,z:99.8,yaw:132,pitch:-13,fov:62,ev:.85,note:"Estimated paving join to the green aisle"},{id:"B3A",label:"Barraka · planter",photo:"IMG_2346",x:32.3,z:102.56,yaw:92,pitch:-14,fov:62,ev:.85,note:"Two planted tiers with the cooking boat beyond"},{id:"B3B",label:"Beach · return",photo:"IMG_2615",x:45,z:117.25,yaw:315,pitch:-9,fov:62,ev:.85,note:"Reverse diagnostic from the sand beside the restaurant"},{id:"B3C",label:"Beach · sea",photo:"IMG_2347",x:41.7,z:113.51,yaw:139,pitch:-20,fov:62,ev:.85,note:"Estimated timber end and sea sightline"},{id:"B3D",label:"Barraka · frontage",photo:"IMG_2604",x:11,z:117.39,yaw:59,pitch:-5,fov:62,ev:.85,note:"Paseo, verge and awnings"}],Kd={x0:-130,x1:49,z0:90,z1:245},J2=[{id:"P2",label:"Dalí · inside",photo:"IMG_2297",x:-120.7,z:230,yaw:229,pitch:-6,fov:62,note:"Closed pedestrian gate and mesh return"},{id:"P2A",label:"Dalí · apron",photo:"IMG_2297",x:-125.6,z:234.7,yaw:42,pitch:-10,fov:65,note:"Reverse of the parking view, outside the gate"},{id:"P2B",label:"Paseo · east",photo:"IMG_2350",x:-110.38,z:231.98,yaw:48,pitch:-7,fov:60,note:"Sandstone wall and timber edge toward Guillermo"},{id:"P2C",label:"Paseo · west",photo:"IMG_2352",x:-84.83,z:213.65,yaw:231,pitch:-8,fov:62,note:"Return to the Dalí apron"},{id:"P2D",label:"Guillermo · paseo",photo:"IMG_2766",x:-1.6,z:132.5,yaw:255,pitch:-8,fov:68,note:"Private gate and flush crossing"},{id:"P2E",label:"Guillermo · lawn",photo:"IMG_2602",x:-7.3,z:131.3,yaw:133,pitch:-4,fov:62,note:"Reverse view from inside the closed gate"},{id:"P2F",label:"Picasso · mouth",photo:"IMG_2613",x:28.7,z:97.4,yaw:314,pitch:-27,fov:62,note:"Grate at the lane handoff"},...Zd,...Xd],ac=[{id:"X3A",label:"Cervantes → Car Park",photo:"IMG_2444",x:-88.5,z:19,yaw:59,pitch:-8,fov:62,time:"midday",note:"Approach from E1 s123 east along Cervantes across Calle de Picasso into the main car park"},{id:"X3B",label:"Cervantes east reverse",photo:"IMG_3202",x:-75.2,z:11,yaw:239,pitch:-10,fov:62,time:"midday",note:"Reverse from the car-park opening looking WSW back into Calle Cervantes"},{id:"X3C",label:"Car park north entrance",photo:"IMG_3131",x:-107.8,z:-61.9,yaw:258,pitch:-12,fov:62,time:"midday",note:"North entry barrier, bollard, asphalt apron, brick path and white plinth"},{id:"X3D",label:"Main car park island",photo:"IMG_3100",x:-42.5,z:22,yaw:312,pitch:-8,fov:62,time:"midday",note:"Looking NW from the bin store across the hedged palm & euphorbia island"},{id:"X3E",label:"South bays & garden",photo:"IMG_3098",x:-56,z:21.5,yaw:168,pitch:-12,fov:62,time:"midday",note:"Accessible bays, blue-white azulejo risers onto the terracotta plaza and formal garden"},{id:"X3F",label:"Bin store & hotel",photo:"IMG_3099",x:-48.5,z:20.8,yaw:94,pitch:-6,fov:62,time:"midday",note:"Car-park face of the bin store with overhanging bougainvillea and 4-storey hotel behind"},{id:"X3G",label:"Picasso long wall",photo:"IMG_3125",x:-36.2,z:15.3,yaw:326,pitch:-5,fov:62,time:"midday",note:"Calle Pintor Picasso looking NW along the long white wall and cypress hedge"},{id:"X3H",label:"Bin door & substation",photo:"IMG_3124",x:-25,z:32.5,yaw:308,pitch:-8,fov:62,time:"midday",note:"Service road looking NW past the kerbed footway, substation, recess wall and bin door"},{id:"X3I",label:"Service road to sea",photo:"IMG_3105",x:-31.5,z:26.5,yaw:145,pitch:-6,fov:62,time:"midday",note:"Looking SE down Calle Pintor Picasso past the hotel wing and utility row toward the tower"},{id:"X3J",label:"Picasso forecourt & tower",photo:"IMG_3118",x:4.5,z:70.5,yaw:315,pitch:-5,fov:62,time:"midday",note:"Forecourt looking NW at the white 3-slit tower, 90 MILES block and hotel wing"},{id:"X3K",label:"Beach lane mouth",photo:"IMG_2613",x:27.6,z:98.1,yaw:321,pitch:-11,fov:62,time:"midday",note:"Paseo handoff looking NNW across the drain grate, blue bollard (right), west footway and east eaves"},{id:"X3L",label:"E1–X3 paving seam",photo:"IMG_2444",x:-89.8,z:19.7,y:h0(-89.8,19.7)+.38,yaw:59,pitch:-24,fov:62,time:"midday",note:"Low oblique construction seam check across the E1 s123 paving and level handoff"}];function Jd(e){if(!e)return null;const o=e.toUpperCase();return o==="X3"?ac[0]:ac.find(t=>t.id===o)??null}function I1(e,o,t,n,s,a,c=a+.3){const l=Vt(o,[n[0]-o[0],n[1]-o[1]]);return{a:e,b:t,frame:l,strip:a,mouth:c,length:wt(l,...n)[0],cross:wt(l,...s)[0]}}const Q2=[I1("elena",On(-24.5,0),"eva",On(-13,0),On(-16.9,0),.5),I1("elena",On(56,0),"eva",On(47,0),On(51.4,0),.36),I1("eva",On(0,76),"jorge",N1(93.415,-2),[-60.1,142.8],.34),I1("jorge",N1(39,0),"coast",N1(39,6),N1(39,2.4),4),I1("elena",[23.7,90.4],"coast",[31.5,99.8],[28.5,96.2],1,3)],Xi=.7,Qd=.4;function tu(e,o,t){return Q2.some(n=>{if(e!==n.a&&e!==n.b)return!1;const[s,a]=wt(n.frame,o,t);return Math.abs(a)>n.strip?!1:e===n.a?s>=0&&s<=n.cross+Xi:s>=n.cross-Xi&&s<=n.length})}function eu(e,o,t){for(const n of Q2){if(e!==n.a&&e!==n.b)continue;const[s,a]=wt(n.frame,o,t);if(s<0||s>n.length||Math.abs(a)>n.mouth)continue;const c=e===n.a?1:-1;if((s-n.cross)*c<Qd)continue;const l=Math.max(-n.strip+.05,Math.min(n.strip-.05,a));return{to:c>0?n.b:n.a,spot:s0(n.frame,s,l),back:s0(n.frame,n.cross-c*.8,l)}}return null}const[Ta,Ea]=pl.points,Da=Vt([(Ta[0]+Ea[0])/2,(Ta[1]+Ea[1])/2],[Ea[1]-Ta[1],Ta[0]-Ea[0]]);function ou(e,o,t,n){if(e!=="coast")return null;const[s,a]=wt(Da,o,t),c=Math.sin(n)*Da.ax-Math.cos(n)*Da.az;return Math.abs(s)>.75||Math.abs(a)>.6||c*-Math.sign(s)<.6?null:s0(Da,-Math.sign(s)*1.1,0)}const ue=e=>document.getElementById(e);function T1(e,o){ue("loader-bar").style.width=Math.round(e*100)+"%",ue("loader-text").textContent=o}function xr(e){const o=ue("fatal");o.hidden=!1,o.innerHTML="<div><h2>The pilot cannot start</h2><p>"+e+"</p></div>",ue("loader").hidden=!0}const nu=()=>new Promise(e=>requestAnimationFrame(()=>e()));function su(e,o){if(zo(wo[1],e,o)||zo(wo[2],e,o))return"Calle Elena · covered walkway";if(zo(wo[3],e,o))return"Calle Miguel · covered passage";if(e>-139&&e<-118&&o>85.2)return"Middle pool";if(e>Kt.x0&&e<Kt.x1&&o>Kt.z0&&o<Kt.z1)return"North pool";if(e>2&&o>68)return"Picasso beach lane · provisional";if(Me(e,o,d1)||Me(e,o,u1))return"Main car park · provisional";if(e>-92&&ea(e,o)[1]>.2)return"Calle Pintor Picasso · provisional";if(e>-88&&o>-65&&o<52)return"Calle de Picasso · provisional";let t="",n=9;for(const s of Oo){const a=rs(s,e,o).d;a<n&&(n=a,t=s.name)}return t}const Ko={elena:{views:[...Dr,...ac],name:"Calle Elena",restart:"Back at the walkway steps"},eva:{views:Z2,bounds:$d,name:"Eva and Teodoro",place:"Eva · Teodoro · provisional",restart:"Back at the Eva lawn"},jorge:{views:K2,bounds:Yd,name:"Calle Jorge",place:"Jorge · provisional",restart:"Back at the Jorge bench"},coast:{views:J2,bounds:Kd,name:"the Paseo",place:"Paseo · provisional",restart:"Back at the Dalí gate"}};async function au(){var Ct;ml(),Ol();const e=R5(),o=(Ct=e.cam)==null?void 0:Ct.toUpperCase();let t=["eva","jorge","coast"].find(i0=>Ko[i0].views.some(E0=>E0.id===o))??"elena";const n=()=>Ko[t].views[0];ph();{const i0=new URLSearchParams(location.search);i0.get("el")&&(c1.el=Number(i0.get("el"))),i0.get("az")&&(c1.az=Number(i0.get("az")))}z1&&document.body.classList.add("touch"),e.hud||document.body.classList.add("nohud");const s=ue("view"),a=new vi(e.time?{time:e.time}:{});e.quality?a.value.quality=e.quality:z1&&!localStorage.getItem("villacana-pilot-settings-v2")&&(a.value.quality=vi.defaultQuality(!0)),(e.cam||!e.hud)&&(a.value.flashlight=!1);let c;try{c=new e3(s,()=>a.value)}catch(i0){xr("WebGL 2 is required. "+i0.message);return}if(!c.caps.webgl2||!c.caps.halfFloat){xr("This browser lacks WebGL 2 with half-float render targets.");return}c.debug=e.debug;const l=c.renderer,r=new zr,d=new Fl(62,16/9,.05,400);r.add(d),T1(.05,"Lighting the sky");const v=new i3(l);r.add(v.dome);const m=new Nl(16777215,1);m.castShadow=!0,r.add(m,m.target),c.sun=m;const u=new Bl(16773596,0,22,.42,.55,1.6);u.position.set(.12,-.18,0),u.target.position.set(0,-.3,-4),d.add(u,u.target);let i=n().shafts??1,f=n().warm??0,h=0;c.viewEV=n().ev??0;let x=ni(a.value.time);const b=()=>Ko[t].bounds??[void 0,n5,s5][h],w=()=>{mh(m,x.dir,Qn[a.value.quality].shadowSize,b()),l.shadowMap.needsUpdate=!0},g=()=>h>0&&a.value.time==="golden"?.85:f,z=()=>{Ut.uSkyWarm.value=g(),x=ni(a.value.time),m.color.copy(x.colour),m.intensity=Ut.uSunIntensity.value,c.sunColor.copy(x.colour).multiplyScalar(Ut.uSunIntensity.value/7),c.shaftGain=(a.value.time==="golden"?3.45:1)*i,c.flare=a.value.time==="midday"?.5:1,w(),v.refreshEnvironment(r);const i0=Math.max(.1,Math.sin(x.sun.elevation*Math.PI/180)),E0=Ut.uSunIntensity.value*Math.pow(i0,.6)*.42*(1+.9*Ut.uSkyWarm.value);Ut.uGroundBounce.value.setRGB(x.colour.r*.4*E0,x.colour.g*.26*E0,x.colour.b*.17*E0)},M=Qn[a.value.quality];c.setQuality(M);const S=()=>Math.min(window.devicePixelRatio||1,2),p=()=>e.w&&e.h?[e.w,e.h]:[window.innerWidth,window.innerHeight],y=()=>{const[i0,E0]=p();c.fit(i0,E0,e.w?1:S()),d.aspect=i0/E0,d.fov=i0<E0?78:62,d.updateProjectionMatrix()};y(),z(),T1(.15,"Building "+Ko[t].name),await nu();const P={elena:async()=>{var B0;const i0=vh().catch(Z0=>(console.warn("Miguel banana unavailable",Z0),null)),E0=await Nd(r,(Z0,Gt)=>T1(.15+.7*Z0,Gt),Qn[a.value.quality]),N0=await i0;return N0&&((B0=E0.group.getObjectByName("W1"))==null||B0.add(N0)),E0},eva:async()=>(await bc(async()=>{const{buildEva:i0}=await import("./index-Dkw4mg-L.js");return{buildEva:i0}},__vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14]),import.meta.url)).buildEva(r),jorge:async()=>(await bc(async()=>{const{buildJorge:i0}=await import("./index-BxlnAWmD.js");return{buildJorge:i0}},__vite__mapDeps([15,1,2,4,5,8,9,6,7,10,11,12,13,14]),import.meta.url)).buildJorge(r),coast:async()=>(await bc(async()=>{const{buildCoast:i0}=await import("./index-StIcnA8z.js");return{buildCoast:i0}},__vite__mapDeps([16,1,2,8,4,5,9,17,7,10,11,12,18,6,13,14]),import.meta.url)).buildCoast(r)},D={},q=async i0=>{const E0=D[i0];if(E0)return E0;const N0=await P[i0](),B0=N0.walkable;return N0.walkable=(Z0,Gt)=>B0(Z0,Gt)||tu(i0,Z0,Gt),D[i0]=N0};let A=await q(t);c.setAirBoxes(A.airs),l.shadowMap.needsUpdate=!0;const T=new Ud({walkable:(i0,E0)=>A.walkable(i0,E0),groundY:(i0,E0)=>A.groundY(i0,E0),slide:(i0,E0)=>{var N0;return(N0=A.slide)==null?void 0:N0.call(A,i0,E0)}});function E(i0=!1){var Z0;const E0=t==="elena"&&(h>0?T.x>-103||T.z<-15:T.x>-95||T.z<-25),N0=h===2?T.z>22&&T.x>-48:T.z>28&&T.x>-42,B0=E0?N0?2:1:0;B0!==h&&(h=B0,Ut.uSkyWarm.value!==g()?z():w()),(Z0=A.sections)!=null&&Z0.update(T.x,T.z,i0)&&(l.shadowMap.needsUpdate=!0)}const R=new Hd(A.emitters);R.setEnabled(a.value.sound);let W=Ko[t].bounds?Ko[t].views.find(i0=>i0.id===o):G5(e.cam)??Jd(e.cam)??null;const G=(i0,E0=!0)=>{T.teleport(i0.x,i0.z,i0.yaw,i0.pitch,i0.y),E(!0);const N0=i0.time??"golden";E0&&(c.viewEV=i0.ev??0);const B0=i0.sunEl??NaN,Z0=i0.sunAz??NaN;E0&&(f=i0.warm??0);const Gt=E0?g():Ut.uSkyWarm.value,me=!(Object.is(os.el,B0)&&Object.is(os.az,Z0))||Gt!==Ut.uSkyWarm.value;if(Ut.uSkyWarm.value=Gt,E0&&(i=i0.shafts??1,c.shaftGain=(a.value.time==="golden"?3.45:1)*i,os.el=B0,os.az=Z0),E0&&(!e.time&&a.value.time!==N0||me)){e.time||(a.value.time=N0),z();const ie=document.getElementById("s-time");ie&&(ie.value=N0)}if(c.glareWorld=null,c.glareAmt=0,E0&&i0.glare){T.apply(d,0,0),d.updateMatrixWorld();const Wt=new n0(i0.glare[0]*2-1,i0.glare[1]*2-1,.5).unproject(d).sub(d.position).normalize();c.glareWorld=d.position.clone().addScaledVector(Wt,11),c.glareAmt=i0.glare[2]}const ae=ue("compare");ae.src="photos-ref/"+i0.photo+".jpg"};G(W??n(),!!W);const _=Yl(location.search),L=!!_&&A.walkable(_[0],_[1]);L&&(T.teleport(..._),c.glareWorld=null,c.glareAmt=0,E(!0));for(const i0 of document.querySelectorAll(".to-base")){const E0=()=>{i0.href=Hr(T,(W==null?void 0:W.id)??null)};for(const N0 of["pointerdown","contextmenu","focus","click"])i0.addEventListener(N0,E0)}T.apply(d,0,0),T1(.92,"Compiling shaders"),await l.compileAsync(r,d),T1(1,"Ready"),ue("loader").hidden=!0;let C=e.autostart||!e.hud?"play":"title",U=!!W&&(!e.hud||e.autostart)&&!e.hud;const N=new Set,B={move:new Ge,run:!1,crouch:!1,lookDX:0,lookDY:0};let H=!1,Y=!1;const X={id:-1,x:0,y:0,cx:0,cy:0},J={id:-1,x:0,y:0};let d0=!1,M0=0,R0=0;const L0=.0022,st=ue("hud"),v0=ue("panel"),J0=ue("title"),lt=i0=>{const E0=ue("toast");E0.textContent=i0,E0.classList.add("show"),clearTimeout(lt.h),lt.h=window.setTimeout(()=>E0.classList.remove("show"),1800)};let q0;const b0=i0=>{C=i0,q0==null||q0.setEnabled(i0==="play"&&e.hud),J0.hidden=i0!=="title",st.hidden=i0==="title"||!e.hud,v0.hidden=i0!=="pause",i0!=="play"&&document.pointerLockElement&&document.exitPointerLock()};b0(C),_&&!L&&lt("You can't stand at that spot in Afterlight yet");const ht=()=>{C==="play"&&a.value.sound&&R.start()};window.addEventListener("click",ht),window.addEventListener("pointerdown",ht),window.addEventListener("touchend",ht,{passive:!0});const X0=()=>{if(!(z1||!e.hud))try{const i0=s.requestPointerLock();i0&&typeof i0.catch=="function"&&i0.catch(()=>{})}catch{}};ue("explore").addEventListener("click",()=>{U=!1,b0("play"),X0()});const C0=()=>b0("pause");ue("title-gear").addEventListener("click",C0),ue("btn-pause").addEventListener("click",C0),ue("panel-close").addEventListener("click",()=>b0(J0.hidden||C!=="title"?"play":"title")),ue("btn-resume").addEventListener("click",()=>{b0("play"),X0()}),ue("btn-restart").addEventListener("click",()=>{G(n()),b0("play"),X0(),lt(Ko[t].restart)}),document.addEventListener("pointerlockchange",()=>{!document.pointerLockElement&&C==="play"&&!z1&&!(q0!=null&&q0.isBusy())&&b0("pause")}),s.addEventListener("click",()=>{C==="play"&&!document.pointerLockElement&&X0()}),window.addEventListener("keydown",i0=>{var E0,N0;q0!=null&&q0.isBusy()||(i0.repeat||ht(),N.add(i0.code),i0.code==="Escape"&&(C==="pause"?(b0("play"),X0()):C==="play"&&b0("pause")),C==="play"&&(i0.code==="KeyF"&&!i0.shiftKey&&(a.set("flashlight",!a.value.flashlight),lt(a.value.flashlight?"Torch on":"Torch off")),i0.code==="KeyF"&&i0.shiftKey&&((N0=(E0=document.documentElement).requestFullscreen)==null||N0.call(E0)),i0.code==="KeyG"&&(a.set("bounce",!a.value.bounce),lt(a.value.bounce?"Bounced light on":"Bounced light off")),i0.code==="KeyC"&&(H=!H),i0.code==="KeyP"&&y0()))}),window.addEventListener("keyup",i0=>N.delete(i0.code)),window.addEventListener("blur",()=>N.clear()),document.addEventListener("mousemove",i0=>{C==="play"&&(document.pointerLockElement===s?(B.lookDX+=i0.movementX*L0,B.lookDY+=i0.movementY*L0):d0&&(B.lookDX+=(i0.clientX-M0)*L0*1.4,B.lookDY+=(i0.clientY-R0)*L0*1.4,M0=i0.clientX,R0=i0.clientY))}),s.addEventListener("mousedown",i0=>{d0=!0,M0=i0.clientX,R0=i0.clientY}),window.addEventListener("mouseup",()=>d0=!1);const Q0=ue("stick"),F0=Q0.querySelector("i");Q0.addEventListener("touchstart",i0=>{const E0=i0.changedTouches[0],N0=Q0.getBoundingClientRect();X.id=E0.identifier,X.cx=N0.left+N0.width/2,X.cy=N0.top+N0.height/2,X.x=(E0.clientX-X.cx)/(N0.width/2),X.y=(E0.clientY-X.cy)/(N0.height/2),i0.preventDefault()},{passive:!1});const $=i0=>{for(const E0 of Array.from(i0.changedTouches))if(E0.identifier===X.id){const N0=Q0.getBoundingClientRect();let B0=(E0.clientX-X.cx)/(N0.width/2),Z0=(E0.clientY-X.cy)/(N0.height/2);const Gt=Math.hypot(B0,Z0);Gt>1&&(B0/=Gt,Z0/=Gt),X.x=B0,X.y=Z0,F0.style.transform="translate("+B0*34+"px,"+Z0*34+"px)"}else E0.identifier===J.id&&(B.lookDX+=(E0.clientX-J.x)*.0048,B.lookDY+=(E0.clientY-J.y)*.0048,J.x=E0.clientX,J.y=E0.clientY);i0.preventDefault()},Z=i0=>{for(const E0 of Array.from(i0.changedTouches))E0.identifier===X.id&&(X.id=-1,X.x=X.y=0,F0.style.transform=""),E0.identifier===J.id&&(J.id=-1)};s.addEventListener("touchstart",i0=>{if(C!=="play")return;const E0=i0.changedTouches[0];J.id<0&&(J.id=E0.identifier,J.x=E0.clientX,J.y=E0.clientY),i0.preventDefault()},{passive:!1}),window.addEventListener("touchmove",$,{passive:!1}),window.addEventListener("touchend",Z),window.addEventListener("touchcancel",Z),ue("btn-crouch").addEventListener("click",()=>H=!H),ue("btn-run").addEventListener("click",()=>{Y=!Y,ue("btn-run").classList.toggle("on",Y)}),ue("btn-torch").addEventListener("click",()=>a.set("flashlight",!a.value.flashlight));const Q=[["exposure",i0=>(i0>=0?"+":"")+i0.toFixed(1)+" EV"],["bodycam",i0=>Math.round(i0*100)+"%"],["motion",i0=>Math.round(i0*100)+"%"],["sharpness",i0=>Math.round(i0*100)+"%"]];for(const[i0,E0]of Q){const N0=ue("s-"+i0),B0=ue("o-"+i0);N0.value=String(a.value[i0]),B0.textContent=E0(Number(N0.value)),N0.addEventListener("input",()=>{a.set(i0,Number(N0.value)),B0.textContent=E0(Number(N0.value))})}const o0=ue("s-quality"),g0=()=>o0.querySelectorAll("button").forEach(i0=>i0.classList.toggle("on",i0.dataset.q===a.value.quality));g0(),o0.querySelectorAll("button").forEach(i0=>i0.addEventListener("click",()=>{const E0=i0.dataset.q;a.set("quality",E0),c.setQuality(Qn[E0]),y(),z(),g0(),lt(Qn[E0].label)}));const K=ue("s-time");K.value=a.value.time,K.addEventListener("change",()=>{a.set("time",K.value),z()});const p0=[["t-bounce","bounce"],["t-shafts","shafts"],["t-reflections","reflections"],["t-flashlight","flashlight"],["t-sound","sound"],["t-grain","grain"]];for(const[i0,E0]of p0){const N0=ue(i0);N0.checked=!!a.value[E0],N0.addEventListener("change",()=>a.set(E0,N0.checked))}a.on((i0,E0)=>{for(const[N0,B0]of p0)B0===E0&&(ue(N0).checked=!!i0[B0]);E0==="sound"&&(R.setEnabled(i0.sound),i0.sound&&R.start())});const S0=ue("photo-views");for(const i0 of[...Dr,...ac,...J2,...K2,...Z2]){const E0=document.createElement("button");E0.innerHTML="<b>"+i0.id+"</b>"+i0.label,E0.title=i0.note+" ("+i0.photo+")",E0.addEventListener("click",()=>{b0("play"),X0();const N0=Object.keys(Ko).find(B0=>Ko[B0].views.includes(i0));N0===t?G(i0):U0(N0,()=>G(i0))}),S0.appendChild(E0)}const x0=ue("t-compare");x0.addEventListener("change",()=>ue("compare").hidden=!x0.checked);const y0=()=>{c.render(r,d,{time:performance.now()/1e3,dt:1/60});const i0=s.toDataURL("image/jpeg",.92),E0=document.createElement("a"),N0=new Date,B0=Z0=>String(Z0).padStart(2,"0");E0.download="villacana-"+N0.getFullYear()+"-"+B0(N0.getMonth()+1)+"-"+B0(N0.getDate())+"T"+B0(N0.getHours())+"-"+B0(N0.getMinutes())+"-"+B0(N0.getSeconds())+".jpg",E0.href=i0,E0.click(),lt("Still saved")};ue("btn-save").addEventListener("click",y0),e.hud&&(q0=Hl({source:"afterlight",scene:r,camera:d,canvas:s,ignoreObject:v.dome,standing:()=>({position:[T.x,T.y,T.z],view:"first"}),links:()=>({openUrl:new URL(Xl(T,(W==null?void 0:W.id)??null),location.href).href,inspectUrl:new URL(Hr(T,(W==null?void 0:W.id)??null),location.href).href}),resetInput:()=>{N.clear(),d0=!1,X.id=J.id=-1,X.x=X.y=0},draw:()=>c.render(r,d,{time:performance.now()/1e3,dt:1/60}),onBusyChange:i0=>{i0&&document.pointerLockElement&&document.exitPointerLock()}}),q0.setEnabled(C==="play")),window.addEventListener("resize",y);const k0=ue("veil");let Y0=!1,j0=0;const at=i0=>new Promise(E0=>setTimeout(E0,i0)),nt=async(i0,E0)=>{if(!Y0){Y0=!0,j0=performance.now(),k0.textContent=i0,k0.classList.add("on");try{await at(200),await E0()}finally{Y0=!1,k0.classList.remove("on")}}},U0=(i0,E0,N0)=>nt(D[i0]?"":"Opening "+Ko[i0].name,async()=>{let B0;try{const Z0=!D[i0];B0=await q(i0),Z0&&R.add(B0.emitters)}catch(Z0){console.warn("Could not open "+i0,Z0),N0==null||N0(),lt("Could not open "+Ko[i0].name+". Check your connection");return}r.remove(A.group),r.add(B0.group),A=B0,t=i0,W=n(),h=0,c.glareWorld=null,c.glareAmt=0,c.setAirBoxes(A.airs),z(),E0(),E(!0),T.apply(d,0,0),await l.compileAsync(r,d),l.shadowMap.needsUpdate=!0}),ot=(i0,E0)=>T.teleport(i0,E0,T.yaw*180/Math.PI,T.pitch*180/Math.PI),xt=()=>{if(Y0)return;const i0=eu(t,T.x,T.z);if(i0){U0(i0.to,()=>ot(...i0.spot),()=>ot(...i0.back));return}const E0=ou(t,T.x,T.z,T.yaw);E0&&nt("",()=>ot(...E0))};let bt=performance.now(),Bt=0,Dt=0,tt=0,dt=0,pt="",ft=0;const it={camera:d,pipeline:c,scene:r,store:a,player:T,frames:0,fps:0,openPanel:C0,goHero:G,get world(){return A},get region(){return t},get moving(){return Y0},builds:()=>D};window.__pilot=it;const At=i0=>{const E0=Math.min(.1,(i0-bt)/1e3);if(bt=i0,Y0&&k0.classList.contains("on")&&i0-j0>200){requestAnimationFrame(At);return}const N0=i0/1e3;Ut.uTime.value=N0;const B0=a.value;if(Ut.uBounce.value+=((B0.bounce?1:0)-Ut.uBounce.value)*Math.min(1,E0*6),u.intensity=B0.flashlight?14:0,Y0)T.speed=0;else if(C==="play"&&!U){const Z0=Gt=>N.has(Gt)?1:0;B.move.set(Z0("KeyD")-Z0("KeyA")+X.x,Z0("KeyW")+Z0("ArrowUp")-Z0("KeyS")-Z0("ArrowDown")-X.y),B.lookDX+=(Z0("ArrowRight")-Z0("ArrowLeft"))*E0*1.8,B.run=N.has("ShiftLeft")||N.has("ShiftRight")||Y||Math.hypot(X.x,X.y)>.95,B.crouch=H,T.update(E0,B,B0.motion),xt()}else C==="title"&&(B.lookDX=Math.sin(N0*.15)*6e-4,B.lookDY=0,B.move.set(0,0),T.update(E0,B,B0.motion));if(B.lookDX=0,B.lookDY=0,T.apply(d,U?0:B0.motion,N0),E(),v.follow(d),R.update(d.position.x,d.position.y,d.position.z,T.yaw,A.coverAt(T.x,T.z),N0),C==="play"&&e.hud){const Z0=Ko[t].place??su(T.x,T.z);Z0!==pt&&(pt=Z0,ft=N0,ue("place").textContent=Z0),ue("place").style.opacity=N0-ft<3.5?"1":"0"}A.motes.group.visible=B0.shafts,A.motes.bind(m,c.height/(2*Math.tan(d.fov*Math.PI/360))),c.render(r,d,{time:N0,dt:E0}),Bt++,dt++,tt+=E0,tt>1&&(Dt=dt/tt,dt=0,tt=0),it.frames=Bt,it.fps=Math.round(Dt),requestAnimationFrame(At)};T.onStep=i0=>R.step(A.surfaceAt(T.x,T.z),i0,B.crouch),requestAnimationFrame(At)}au().catch(e=>xr(String(e&&e.message?e.message:e)));export{It as M,X2 as a,Fd as b,Od as c,N1 as d,y2 as e,qd as f,Ed as g,Me as h,Yo as i,pu as l,vt as m,dc as p,D0 as r,wt as t,pe as x};
