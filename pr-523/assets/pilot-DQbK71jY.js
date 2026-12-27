const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./index-wZDfkGt3.js","./materials-kKDq1IPd.js","./asset-DmZE65Zp.js","./RoundedBoxGeometry-lYBnPwx8.js","./play-notes-store-CnoQcDoN.js","./geom-nXPzhRTs.js","./materials-BtXpGdBw.js","./slice-buildings-BQ4ySUjA.js","./main-pool-lawn-BBlp2vcw.js","./silvia-paving-B8xfDYmx.js","./notes-tool-C9hCxi9l.js","./notes-tool-9mmj261b.css","./catalog-BGKkDXas.js","./modulepreload-polyfill-B5Qt9EMX.js","./site-links-BFOZq_-j.js","./index-CPjpeDpc.js","./index-CHQsEml9.js","./ground_plan_main_pool-D-oFdw2b.js","./dali_car_park_details-COhc1XOB.js"])))=>i.map(i=>d[i]);
var rl=Object.defineProperty;var il=(e,o,t)=>o in e?rl(e,o,{enumerable:!0,configurable:!0,writable:!0,value:t}):e[o]=t;var i0=(e,o,t)=>il(e,typeof o!="symbol"?o+"":o,t);import"./modulepreload-polyfill-B5Qt9EMX.js";import{O as zr,P as ce,Q as Mo,R as Ba,S as t2,s as ll,T as Fn,K as da,U as hl,V as Cs,W as Qc,X as dl,Y as cc,Z as fl,$ as Sr,m as oa,a0 as zn,n as ro,a1 as e2,a2 as co,a3 as Ga,a4 as ul,a5 as qo,a6 as He,a7 as Pr,a8 as bc,a9 as Va,aa as tr,ab as Tn,ac as o2,ad as n2,ae as pl,af as s2,ag as er,ah as ml,ai as vl,aj as gl,ak as L1,al as wl,am as or,an as We,ao as F1,ap as In,t as xl,N as bl,_ as yc}from"./play-notes-store-CnoQcDoN.js";import{C as S0,V as To,a as et,D as yl,R as Ir,H as rc,B as Fo,F as ye,O as Ml,S as Ar,M as B0,b as _r,W as a2,L as Qa,c as De,d as Oe,U as nr,e as kl,f as zl,N as Sl,g as Pl,P as Il,h as Al,i as _l,j as Q0,I as Ko,k as Gl,l as Tl,m as El,n as Dl,o as us,p as c2,q as r2,r as ql,s as jl,t as No,G as oo,u as r1,v as Yr,w as Gr,x as ba,Q as as,y as Qn,z as Rl,A as Wl,E as Tr,J as jo,K as Ms,T as rn,X as sr,Y as i2,Z as Cl,_ as Ua,$ as dn,a0 as l2,a1 as Ll,a2 as t1,a3 as Is,a4 as Fl,a5 as Xr,a6 as Nl,a7 as Bl,a8 as Vl,a9 as Ul,aa as Hl,ab as Ol}from"./materials-kKDq1IPd.js";import{c as po,d as En,a as zo,b as ic,t as $l,e as Ds,p as Yl,f as Mc,g as es,l as Zr,h as D1,m as Xl}from"./notes-tool-C9hCxi9l.js";import{a as Zl}from"./asset-DmZE65Zp.js";import{m as Kl,r as Jl,b as Kr,a as Ql}from"./site-links-BFOZq_-j.js";import"./geom-nXPzhRTs.js";function vo(e){let o=0;for(let t=0;t<e.length;t++){const n=e[t],s=e[(t+1)%e.length];o+=n[0]*s[1]-s[0]*n[1]}return o/2}function be(e,o,t){let n=!1;for(let s=0,a=t.length-1;s<t.length;a=s++){const c=t[s][0],h=t[s][1],i=t[a][0],u=t[a][1];h>o!=u>o&&e<(i-c)*(o-h)/(u-h)+c&&(n=!n)}return n}function ds(e,o,t,n,s,a){const c=s-t,h=a-n,i=c*c+h*h;let u=i>0?((e-t)*c+(o-n)*h)/i:0;return u=Math.max(0,Math.min(1,u)),Math.hypot(e-(t+u*c),o-(n+u*h))}function Yo(e,o,t){let n=1/0;for(let s=0;s+1<t.length;s++)n=Math.min(n,ds(e,o,t[s][0],t[s][1],t[s+1][0],t[s+1][1]));return n}function Er(e){let o=1/0,t=1/0,n=-1/0,s=-1/0;for(const a of e)o=Math.min(o,a[0]),t=Math.min(t,a[1]),n=Math.max(n,a[0]),s=Math.max(s,a[1]);return[o,t,n,s]}function Ls(e){let o=0,t=0;for(const n of e)o+=n[0],t+=n[1];return[o/e.length,t/e.length]}function V0(e,o){const t=Math.hypot(o[0],o[1]),n=o[0]/t,s=o[1]/t;return{ox:e[0],oz:e[1],ax:n,az:s,cx:-s,cz:n}}function w0(e,o,t){const n=o-e.ox,s=t-e.oz;return[n*e.ax+s*e.az,n*e.cx+s*e.cz]}function nt(e,o,t){return[e.ox+e.ax*o+e.cx*t,e.oz+e.az*o+e.cz*t]}const Ne=(e,o,t)=>Math.max(o,Math.min(t,e)),it=(e,o,t)=>e+(o-e)*t,An=(e,o,t)=>{const n=Ne((t-e)/(o-e),0,1);return n*n*(3-2*n)},Io={axis:zr.axis,apron:{pitch:.4,crossPhase:.92,edge:1.035},lane:{pitch:.36,crossPhase:.72,edge:.835},slot:10.1,slotHalfBand:.082,crossing:11.5,crossingHalfBand:.056,aggregate:.115,miguelInset:.84},ie={origin:[-167.692,120.859],along:[28.143,-17.024],end:34.56219260415519,clay:{pitch:.43,halfJoint:.014,halfBand:.86,phase:-.08},porch:{pitch:.225,halfJoint:.004,insert:.034},face:{lane:0,porch:1,tread:2},drains:[.45,26.08],drainHalfWidth:.066,blendStart:32,gate:3.45,ramp:{pitch:.42,halfJoint:.0045,crossPhase:.19,end:ce.end,stoneFrom:ce.across[0]}},Jr={along:8*ie.ramp.pitch-ie.gate,across:2*ie.ramp.pitch-(ie.ramp.crossPhase+1.5*ie.ramp.pitch)},g0=e=>Number.isInteger(e)?e.toFixed(1):String(e),{axis:Qr,apron:kc,lane:zc}=Io,h2=`
vec2 cervantesPosition(vec2 p) {
  vec2 axis = normalize(vec2(${Qr.along.map(g0)}));
  vec2 d = p - vec2(${Qr.origin.map(g0)});
  return vec2(dot(d,axis),dot(d,vec2(-axis.y,axis.x)));
}
vec2 cervantesGrid(vec2 w, out float pitch, out float edge) {
  bool apron = w.x < ${g0(Io.crossing)};
  pitch = apron ? ${g0(kc.pitch)} : ${g0(zc.pitch)};
  edge = (apron ? ${g0(kc.edge)} : ${g0(zc.edge)}) - abs(w.y);
  return vec2(w.x - (apron ? ${g0(Io.slot)} : ${g0(Io.crossing)}),
              w.y + (apron ? ${g0(kc.crossPhase)} : ${g0(zc.crossPhase)}));
}
bool cervantesBreak(vec2 w) {
  return abs(w.x-${g0(Io.slot)}) < ${g0(Io.slotHalfBand)}
      || abs(w.x-${g0(Io.crossing)}) < ${g0(Io.crossingHalfBand)}
      || w.x > 44.08 || w.x < 2.10;
}
`,{clay:ti,ramp:t5,porch:ei}=ie,e5=`
vec2 evaGrid(vec2 p, float approach) {
  vec2 lane = p + vec2(${g0(ti.phase)},0.);
  vec2 landing = (p + vec2(${g0(Jr.along)},${g0(Jr.across)}))
                  * (${g0(ti.pitch)}/${g0(t5.pitch)});
  return mix(lane,landing,approach);
}
vec3 porchInsert(vec3 clay, vec2 cell, float fw) {
  vec2 q = ${g0(ei.pitch/2)} - abs(cell);
  float r = max(q.x,q.y);
  if (r >= ${g0(ei.insert)}) return clay;
  float motif = 1.-smoothstep(.002,.003+fw,abs(q.x-q.y));
  float blue = max(motif,step(.022,r)*(1.-step(.027,r)));
  return mix(vec3(.85,.82,.69),vec3(.027,.115,.32),blue);
}
`,Dr=`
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
`,As=V0(Io.axis.origin,Io.axis.along),Bo=(e,o)=>w0(As,e,o),ae=(e,o)=>nt(As,e,o),d2=30,o5=V0(po.foot,[po.toward[0]-po.foot[0],po.toward[1]-po.foot[1]]),qr=e=>nt(o5,d2,-e),lc=Bo(...qr(0))[0],fa=[[2,.85],[6.4,.95],[Io.slot,.57],[Io.crossing,.57],[lc,.6]];function na(e){for(let o=1;o<fa.length;o++){const[t,n]=fa[o-1],[s,a]=fa[o];if(e<=s)return n+(a-n)*Math.max(0,(e-t)/(s-t))}return .6}function n5(e,o){const[t,n]=Bo(e,o);return t>=2&&t<lc&&Math.abs(n)<1.15?na(t):void 0}function s5(e,o){const[t,n]=Bo(e,o);return t>=2.2&&t<lc+.35&&Math.abs(n)<(t<=11.45?.78:.69)}function ar(e,o){const[t,n]=Bo(e,o);return t<25.6&&Math.abs(n)<2.3}function a5(e,o){const[t,n]=Bo(e,o);return t>14&&t<25.7&&n>0&&n<2.25}function c5(e,o){const[t,n]=Bo(e,o);return n>0&&n<1.25&&(Math.abs(t-17.48)<.93&&n>.67||Math.abs(t-22.83)<.86&&n>.54)}function Uo(e){const o=e.map(t=>t.length);return()=>e.forEach((t,n)=>{t.length=o[n]})}const os={x:-170.47,z:63.99,turn:-45,soil:.6},f2=-.54,Co=e=>e+f2,ho={x0:-125,x1:36,z0:-86,z1:103},r5={x0:-124,x1:-14,z0:-84,z1:52},i5={x0:-56,x1:36,z0:4,z1:104},[N1,Ha]=Mo.wall.points,Ta=Math.hypot(Ha[0]-N1[0],Ha[1]-N1[1]),Go=V0(Ha,[Ha[0]-N1[0],Ha[1]-N1[1]]);function Re(e,o){return nt(Go,e,-o)}function e1(e,o){const[t,n]=w0(Go,e,o);return[t,-n]}const Sc=Ba.frame.origin,oi=Ba.frame.toward,fs=V0(Sc,[oi[0]-Sc[0],oi[1]-Sc[1]]);function Rn(e,o){return nt(fs,e,o)}function l5(e,o){return w0(fs,e,o)}const hc=e=>{const o=t2.streets.find(t=>t.id===e);if(!o)throw new Error("Missing street in street_layout.json: "+e);return o.points},ua=t2.mainParkingRing,B1=hc("picasso"),o1=hc("picasso-beach-lane"),cs=hc("picasso-access"),V1=hc("bolivia"),Oa=o1[0],U1=o1[o1.length-1],sa=Math.hypot(U1[0]-Oa[0],U1[1]-Oa[1]),aa=V0(Oa,[U1[0]-Oa[0],U1[1]-Oa[1]]);function hn(e,o){return nt(aa,e,-o)}function u2(e,o){const[t,n]=w0(aa,e,o);return[t,-n]}const pa=[[-116,-61.5],[-114.5,-66.5],[-108.5,-72],[-104,-76.5],[-87.5,-84],[-82,-80],[-82,-62.5],[-90,-64.5],[-111.5,-53.8]],yn=[[-62.5,34.5],[-40.5,22.8],[-34,29],[-45,49.5],[-56.5,50]],H1=Mo.island.centre,p2=Mo.island.radius,ni=Math.atan2(-fs.cz,-fs.cx),si=Math.atan2(-Go.az,-Go.ax),[Pc,ai]=Mo.centreRow.points,cr=V0(Pc,[ai[0]-Pc[0],ai[1]-Pc[1]]),h5=Math.atan2(cr.az,cr.ax),[Ic,ci]=Mo.southRow.points,d5=V0(Ic,[ci[0]-Ic[0],ci[1]-Ic[1]]),m2=[...[8,16,26,36,48,58,68].map((e,o)=>{const[t,n]=Rn(e,.35);return{id:`west-n-${o}`,x:t,z:n,angle:ni,length:4.15,width:1.76,height:1.44+o%3*.08,seed:.12+o*.13}}),...[83,91].map((e,o)=>{const[t,n]=Rn(e,.35);return{id:`west-s-${o}`,x:t,z:n,angle:ni,length:4.2,width:1.78,height:1.5,seed:.31+o*.27}}),...[6.25,16.25,28.75,41.25,53.75,63.75].map((e,o)=>{const t=o%2===0,[n,s]=nt(cr,e,t?-2.4:2.4);return{id:`centre-${o}`,x:n,z:s,angle:h5+(t?Math.PI/2:-Math.PI/2),length:4.2,width:1.78,height:1.45+o%2*.12,seed:.08+o*.17}}),{id:"south-0",x:-46.8,z:25.6,angle:si,length:4.25,width:1.8,height:1.52,seed:.22},{id:"south-1",x:-44.2,z:24.3,angle:si,length:3.9,width:1.72,height:1.46,seed:.78}],n1=En.centreRowPalms.items.map(e=>e.at),f5=[[-36.86,27.53],[-44.13,15.56],[-41.78,14.14],[-34.3,25.97]],u5=[[-102.6,-65.2],[-100.8,-68.6],[-98,-67.1],[-99.8,-63.7]],p5=zo.parterre.corners,rr=Fn.mouth.bollard;function ft(e,o){let t=ll(e,o)+f2;const[n,s]=Bo(e,o);if(n>=122&&n<=130&&Math.abs(s)<=4){const a=Ne((128-n)/5,0,1);t=t+(-.27-t)*a*Ne((4-Math.abs(s))/1.5,0,1)}return t}function m5(e,o){const[t,n]=Bo(e,o);return!!(t>=123&&t<=143&&Math.abs(n)<=5.5||e>=ho.x0&&e<=ho.x1&&o>=ho.z0&&o<=ho.z1&&(be(e,o,ua)||be(e,o,pa)||be(e,o,yn)||Yo(e,o,cs)<=5.5||Yo(e,o,B1)<=7.5||Yo(e,o,o1)<=6.5||Yo(e,o,V1)<=6))}function v5(e,o){if(!m5(e,o))return;let t=ft(e,o);const[n,s]=e1(e,o);if(n>=-.8&&n<=27){const h=n>=2&&n<=10.2?-2.4:0,i=n>=14?2.6:1.65;s>=h&&s<=i&&(t+=.12*Ne((27-n)/2.2,0,1))}const[a,c]=u2(e,o);if(a>=0&&a<=sa&&c>=-2.95&&c<=-1.65&&(t+=.12),be(e,o,yn)){const[,h]=w0(d5,e,o);if(h>=1.95&&h<=3.25)t+=.28*Ne((h-1.95)/1.3,0,1);else if(h>3.25){const i=Ne((h-3.25)/2.4,0,1);t+=.28*(1-i)+.02*i}}return t}function g5(e,o,t=.28){for(const n of m2){const s=e-n.x,a=o-n.z,c=Math.cos(n.angle),h=Math.sin(n.angle),i=s*c+a*h,u=-s*h+a*c;if(Math.abs(i)<n.length*.5+t&&Math.abs(u)<n.width*.5+t)return!0}return!1}function w5(e,o){if(e<ho.x0||e>ho.x1||o<ho.z0||o>ho.z1)return!1;let t=!1;const[n,s]=Bo(e,o);n>=122.3&&n<=141.5&&Math.abs(s)<(n<134?.68:1.55)&&(t=!0),!t&&Yo(e,o,cs)<=.85&&(t=!0),!t&&(be(e,o,ua)||be(e,o,pa))&&(t=!0),!t&&be(e,o,yn)&&(t=!0),!t&&(Yo(e,o,V1)<=2.3||Yo(e,o,B1)<=2.75)&&(t=!0);const[a,c]=u2(e,o);if(!t&&a>=-1.5&&a<=sa+2.5&&c>=-2.7&&c<=1.65&&(t=!0),!t)return!1;const[h,i]=e1(e,o);if(h>=-Ta-.25&&h<=.35&&Math.abs(i)<.45)return!1;const[u,m]=l5(e,o);if(!(u>=74.7&&u<=78.3)&&u>=.5&&u<=105.5&&Math.abs(m-3.2)<.42||Math.hypot(e-H1[0],o-H1[1])<p2+.35)return!1;for(const[d,r]of n1)if(Math.hypot(e-d,o-r)<.85)return!1;if(be(e,o,f5)||be(e,o,u5)||be(e,o,p5)||g5(e,o))return!1;for(const[d,r]of[[-10.1,49.2],[-9.1,50.6]]){const f=e-d,l=o-r,b=f*Go.ax+l*Go.az,g=-f*Go.az+l*Go.ax;if(Math.abs(b)<.78+.28&&Math.abs(g)<.56+.28)return!1}return!(Math.hypot(e-rr[0],o-rr[1])<.48)}const $a=93.6,Ea=$a-ic.end,ne=-.27,Da=-ic.across[0],ks=ic.risers.map(e=>$a-e),ca=71.7,ma=123;function Qs(e,o){return o<Da?ne*ks.filter(t=>e>t).length/ks.length:ne*Ne((e-Ea)/ic.end,0,1)}function x5(e,o){const[t,n]=Bo(e,o);return t>=ca&&t<=ma&&Math.abs(n)<=.95?Qs(t,n):t>=94.6&&t<=96.6&&n>=-2&&n<-.95?ne:v5(e,o)}function b5(e,o){const[t,n]=Bo(e,o);return t>=64&&t<=ma+.25&&Math.abs(n)<(t<71.7?.56:.61)||t>=94.85&&t<=96.35&&n>-1.76&&n<0||w5(e,o)}function Ac(e,o){const[t,n]=ae(e,o);return{x:t,z:n}}const y5=[[26,-.45,1.5],[29.7,-.45,1.5]],Xn=V0(da.center,da.forward),Wn=(e,o)=>nt(Xn,e,o),v2=(e,o)=>w0(Xn,e,o),{beds:M5,openings:k5,doorway:_c,paving:ir}=hl,lr=[...ir.sections,...y5],va=lr.slice(1).flatMap(([e,o,t],n)=>{const[s,a,c]=lr[n];return s<e?[{a:s,b:e,l:a,r:o,t:c,s:t}]:[]});function ri(e,o){if(o<96||o>131||e<-132||e>-110)return!1;const[t,n]=v2(e,o),s=.23;if(t<-7.6||t>lr.at(-1)[0]-s)return!1;if(t<.35)return Math.abs(n)<da.opening/2-s;const a=va.find(h=>t<=h.b),c=(t-a.a)/(a.b-a.a);return n>a.l+(a.r-a.l)*c+s&&n<a.t+(a.s-a.t)*c-s}const g2=k5.map(e=>{const[o,t]=e.facade,n=t[0]-o[0],s=t[1]-o[1],a=V0(o,[n,s]);return{...e,frame:a,mid:Math.hypot(n,s)*e.at}}),$e=V0([...ie.origin],[...ie.along]),Ce=ie.end,qa=[0,10,18,20.78,22.212226,23.61,29.5,Ce],Do=e=>-.88552083*Math.max(0,(e-29.5)/(Ce-29.5)),Sn=(e,o=0)=>nt($e,e,o+Do(e)),Gc=[.81,.8,.61,.6,.6,.6,.55,.5+.1*(ie.gate-ie.ramp.end)/13.2];function ge(e){const o=Math.max(1,qa.findIndex(t=>t>=e));return Gc[o-1]+(Gc[o]-Gc[o-1])*(e-qa[o-1])/(qa[o]-qa[o-1])}function dc(e,o){const[t,n]=w0($e,e,o);return[t,n-Do(t)]}function z5(e,o){const[t,n]=dc(e,o);if(Math.abs(t-22.212226)<.77&&n>=-2.1&&n<-1)return .6;if(t>=-1e-7&&t<=Ce&&Math.abs(n)<=1)return ge(t)}function S5(e,o){const[t,n]=dc(e,o);if(!(t<-.5||t>Ce||Math.abs(n)>1.5))return Math.abs(t-22.212226)<.77&&n<-.74?!0:t>=-1e-7&&Math.abs(n)<(t>Ce-.45?.61:.77)}const P5=[[11.48,34.21,-3.5,.1],[24.2,32.94,.1,3.4]].map(([e,o,t,n])=>[[e,t],[o,t],[o,n],[e,n]].map(([s,a])=>nt($e,s,a)));function I5(e,o){const[t,n]=w0($e,e,o);return t>11&&t<34.6&&n>-4.2&&n<5.4}const A5=[[2706,4.2,59,-13,"Eva gardens"],[2708,21.7,62,-10,"Timber gate"],[2709,28.6,17,-23,"Eva porch"],[2710,31.6,49,-12,"Pool approach"],[2549,21,239,-11,"Toward Dalí"]].map(([e,o,t,n,s])=>{const[a,c]=Sn(Number(o));return{id:"W2-"+e,label:String(s),photo:"IMG_"+e,x:a,z:c,yaw:Number(t),pitch:Number(n),fov:68,ev:.64,note:"Estimated framing on Calle Eva west"}}),_5=[{s:11.45,c:-2.34,y:2.29,nx:-$e.ax,nz:-$e.az},{s:26.68,c:1.04,y:2.03,nx:-$e.cx,nz:-$e.cz}].map(({s:e,c:o,y:t,nx:n,nz:s})=>{const[a,c]=nt($e,e,o);return{x:a,y:t,z:c,nx:n,nz:s,w:.69,text:"CALLE EVA"}}),ja={x0:-186,x1:-117,z0:10,z1:126},G5={x0:-250,x1:-100,z0:-20,z1:140},T5=36.4552,E5=-5.05,[D5,q5]=Wn(-1.45,0),[j5,R5]=Wn(12,.14),jr=[{id:"H1",label:"Calle Elena",photo:"IMG_2520",x:-155.33,z:38.82,yaw:240.29,pitch:-10,fov:65,shafts:.32,ev:.45,note:"Covered walkway from the portal steps, looking west to the arch"},{id:"H2",label:"Portal steps",photo:"IMG_2459",x:-153.56,z:38.15,yaw:240.29,pitch:-21,fov:65,shafts:.32,ev:.45,note:"White-nosed steps and the red ramp at the walkway portal"},{id:"H3",label:"Junction",photo:"IMG_2540",x:-146.3,z:53.25,yaw:239,pitch:0,fov:62,ev:.2,note:"Elena/Cervantes junction, looking west along Cervantes"},{id:"H4",label:"Calle Miguel",photo:"IMG_2541",x:-170.18,z:70.26,yaw:162,pitch:-5,fov:62,ev:.45,note:"Inside the Calle Miguel covered passage"},{id:"H5",label:"Calle Miguel arch",photo:"IMG_2544",x:-168.75,z:74.6,yaw:342,pitch:2,fov:62,sunEl:29,sunAz:12,ev:.25,shafts:2,glare:[.385,.5,.6],note:"Looking back north through the Calle Miguel arch"},{id:"H6",label:"Elena north",photo:"IMG_2974",x:-152.5,z:40.9,yaw:330,pitch:0,fov:62,note:"Calle Elena from the walkway mouth toward the north pool"},{id:"H7",label:"Grille",photo:"IMG_2461",x:-149.75,z:43.65,yaw:238,pitch:-2,fov:62,note:"Green twisted-iron grille and shutters at hand distance"},{id:"H8",label:"North pool",photo:"IMG_2204",x:-183.1,z:24.6,yaw:78,pitch:-7,fov:62,sunEl:15,sunAz:215,warm:.28,ev:-.1,note:"North pool from the west deck: open water, stone coping and sunlit houses beyond"},{id:"H9",label:"Elena doorways",photo:"IMG_2537",x:-158.1,z:42.68,yaw:330.29,pitch:-13,fov:62,shafts:.32,ev:.45,note:"Across the hallway from one recessed entrance to its opposite"},{id:"H10",label:"Pool garden gate",photo:"IMG_3165",x:-157.55,z:31.29,yaw:330,pitch:-7,fov:62,ev:.3,note:"Open iron gates from Calle Elena onto the stone path"},{id:"H11",label:"Cervantes steps",photo:"IMG_2286",x:-151.8,z:56.7,yaw:239,pitch:-11,fov:62,ev:.25,note:"Three risers and the ramp towards Miguel"},{id:"H12",label:"Elena corner",photo:"IMG_2800",x:-145.35,z:52.76,yaw:308,pitch:-4,fov:62,ev:.3,note:"Fan palms and street tiles at the turn into Elena"},{id:"H13",label:"Miguel inner lane",photo:"IMG_2544",x:-168.75,z:74.6,yaw:155,pitch:-6,fov:62,ev:.25,note:"From the passage towards the inner lane"},{id:"H14",label:"Elena south",photo:"IMG_2330",x:-153.55,z:58.01,yaw:148,pitch:-7,fov:62,ev:.24,note:"From the Cervantes junction past the two lawns towards the middle pool"},{id:"H15",label:"Middle pool entrance",photo:"IMG_2331",x:-138.37,z:82.54,yaw:145,pitch:-6,fov:62,ev:.22,note:"Elena through the open pergola onto stone paving"},{id:"H16",label:"Middle pool",photo:"IMG_2195",x:-136.5,z:93,yaw:78,pitch:-11,fov:62,sunEl:26,sunAz:228,note:"From the west path across the water"},{id:"H17",label:"North pool garden",photo:"IMG_2204",x:-170,z:21.5,yaw:278,pitch:-12,fov:62,sunEl:24,sunAz:213,note:"From the lawn looking west over the north pool"},{id:"H18",label:"Miguel turn",photo:"IMG_2469",x:-168.25,z:66.52,yaw:198,pitch:-3,fov:62,ev:.26,note:"Approach to the passage from Cervantes"},{id:"H19",label:"Miguel courtyard",photo:"IMG_2546",x:-156.5,z:95.9,yaw:149,pitch:-4,fov:62,ev:.34,note:"The second arch, estimated from the courtyard outline and photo pins"},{id:"H20",label:"Eva steps",photo:"IMG_2333",x:-133.55,z:99.15,yaw:239,pitch:-11,fov:62,note:"From the middle pool towards the stone steps and open gate"},{id:"H21",label:"Elena lawn corner",photo:"IMG_2342",x:-152.46,z:58.47,yaw:229,pitch:-47,fov:62,ev:.42,time:"midday",note:"Look across the drain towards the rounded lawn rim"},{id:"H22",label:"Elena ramp detail",photo:"IMG_2328",x:-152.11,z:57.02,yaw:239,pitch:-22,fov:65,ev:.42,time:"midday",note:"Tile courses, inspection covers and the three steps"},{id:"W1",label:"Cervantes west",photo:"IMG_2468",x:-169.79521,z:67.423385,yaw:239.2,pitch:-11,fov:62,ev:.25,time:"midday",note:"Estimated view along Cervantes"},{id:"W1E",label:"Cervantes east",photo:"IMG_2274",x:-180.18272,z:73.824325,yaw:59,pitch:-8,fov:62,ev:.25,time:"midday",note:"Estimated view along Cervantes"},{id:"D2",label:"Pintor Dalí south",photo:"IMG_2269",x:-194.62,z:82.22,yaw:153.53,pitch:-8,fov:62,time:"midday",note:"From Cervantes toward Eva, estimated along the aisle"},{id:"D2R",label:"Pintor Dalí north",photo:"IMG_2270",x:-174.072065,z:123.487328,yaw:333.53,pitch:-9,fov:62,time:"midday",note:"From the Eva turn back toward Cervantes"},{id:"D2E",label:"Eva turn",photo:"IMG_2552",x:-171.9,z:123.35,yaw:59,pitch:-16,fov:62,time:"midday",note:"Looking into Eva past the last bay, estimated"},...A5,{id:"E1",label:"Alberto approach",photo:"IMG_2449",...Ac(89,0),yaw:59.2,pitch:-22,fov:62,time:"midday",note:"Reverse approach down Cervantes, estimated"},{id:"E1R",label:"Alberto steps",photo:"IMG_2448",...Ac(97,0),yaw:239.2,pitch:-20,fov:62,time:"midday",note:"Two steps beside the tiled ramp, estimated"},{id:"E1S",label:"Cervantes seat",photo:"IMG_3203",...Ac(122,.48),yaw:259,pitch:-21,fov:62,time:"midday",note:"Private brick steps at the seat pillar, estimated"},{id:"MP1",label:"West planter steps",photo:"IMG_2331",x:-137,z:88.24,yaw:249,pitch:-17,fov:62,time:"midday",note:"Side flight and upper bank, estimated from the fork"},{id:"MP1R",label:"West planter return",photo:"IMG_2331",x:-142.29,z:90.88,yaw:70,pitch:-19,fov:62,time:"midday",note:"Reverse check looking down towards the middle pool"},{id:"MP2",label:"South gate gardens",photo:"IMG_2334",x:D5,z:q5,yaw:148.56,pitch:-12,fov:62,y:1.62,time:"midday",note:"Estimated sightline along the three planted borders"},{id:"MP2R",label:"Garden lane return",photo:"IMG_2334",x:j5,z:R5,yaw:329,pitch:-11,fov:62,y:1.62,time:"midday",note:"Reverse check from the provisional Silvia approach"}];function W5(e){if(!e)return null;const o=e.toUpperCase();return jr.find(t=>t.id===o)??null}const ts={performance:{label:"Performance",maxPixels:975e3,rayScale:.333,steps:25,reflectionScale:.35,msaa:4,shadowSize:2048,gtao:"off",ssr:"off",foliageDensity:.5,giStep:2},balanced:{label:"Balanced",maxPixels:37e5,rayScale:.43,steps:48,reflectionScale:.45,msaa:4,shadowSize:4096,gtao:"half",ssr:"half",foliageDensity:.8,giStep:1},high:{label:"Native",maxPixels:1/0,rayScale:.5,steps:64,reflectionScale:.56,msaa:4,shadowSize:4096,gtao:"half",ssr:"half",foliageDensity:1,giStep:1},ultra:{label:"Ultra",maxPixels:1/0,rayScale:.66,steps:96,reflectionScale:.85,msaa:4,shadowSize:4096,gtao:"full",ssr:"full",foliageDensity:1,giStep:1}},f1={grain:.019,halo:.032,fringe:0,distort:.103},ii={exposure:0,bodycam:1,motion:1,sharpness:.95,quality:"balanced",time:"golden",bounce:!0,shafts:!0,reflections:!0,ao:!0,flashlight:!1,sound:!0,grain:!0,tone:"filmic"};function C5(){const e=new URLSearchParams(location.search),o=e.get("q"),t=e.get("t"),n=s=>{const a=e.get(s);return a?Number(a):null};return{cam:e.get("cam"),hud:e.get("hud")!=="0",quality:o&&o in ts?o:null,time:t==="golden"||t==="afternoon"||t==="midday"?t:null,autostart:e.get("autostart")==="1"||e.has("cam"),w:n("w"),h:n("h"),debug:e.get("debug")}}const Sa=typeof matchMedia<"u"&&matchMedia("(pointer: coarse)").matches;function u1(){const e=new yl(new Uint16Array(4),1,1,1);return e.format=Ir,e.type=rc,e.needsUpdate=!0,e}const H0={uTime:{value:0},uSunDir:{value:new et(0,1,0)},uSunColor:{value:new S0(1,1,1)},uSunIntensity:{value:5},uSkyHorizon:{value:new S0(.8,.6,.4)},uSkyZenith:{value:new S0(.1,.2,.4)},uSkyMid:{value:new S0(.6,.7,.8)},uSkyGain:{value:2.2},uExpTex:{value:null},uSkyGlow:{value:new S0(1,.5,.2)},uSkyGround:{value:new S0(.2,.15,.1)},uBounce:{value:1},uProbeA:{value:u1()},uProbeB:{value:u1()},uProbeC:{value:u1()},uProbeD:{value:u1()},uProbeOrigin:{value:new et(0,0,0)},uProbeSize:{value:new et(1,1,1)},uProbeOn:{value:0},uPcss:{value:new To(100,.02,.0092,14)},uWind:{value:1},uFlash:{value:0},uCoverA:{value:[0,1,2,3].map(()=>new To(0,0,1,0))},uCoverB:{value:[0,1,2,3].map(()=>new To(0,0,-100,1))},uGroundBounce:{value:new S0(.25,.14,.08)},uSkyWarm:{value:0}},Rr=new Fo;Rr.setAttribute("position",new ye([-1,-1,0,3,-1,0,-1,3,0],3));Rr.setAttribute("uv",new ye([0,0,2,0,0,2],2));const L5="varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",i1=`
vec3 octDec(vec2 e){ vec3 n = vec3(e, 1.0 - abs(e.x) - abs(e.y)); if (n.z < 0.0) { n.xy = (1.0 - abs(n.yx)) * vec2(n.x >= 0.0 ? 1.0 : -1.0, n.y >= 0.0 ? 1.0 : -1.0); } return normalize(n); }
float ign(vec2 p){ return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))); }
float luma(vec3 c){ return dot(c, vec3(0.2126, 0.7152, 0.0722)); }
`,F5=new Ml(-1,1,1,-1,0,1),w2=new Ar,Wr=new B0(Rr,void 0);Wr.frustumCulled=!1;w2.add(Wr);function mn(e,o,t={}){return new _r({vertexShader:L5,fragmentShader:e,uniforms:o,defines:t,depthTest:!1,depthWrite:!1,toneMapped:!1})}function vn(e,o,t){Wr.material=o,e.setRenderTarget(t),e.render(w2,F5)}function Pn(e,o,t={}){return new a2(Math.max(1,Math.floor(e)),Math.max(1,Math.floor(o)),{type:rc,format:Ir,minFilter:Qa,magFilter:Qa,depthBuffer:!1,generateMipmaps:!1,...t})}const N5=`
uniform sampler2D tDepth; uniform sampler2D tG; uniform mat4 uProjInv; uniform mat4 uProj; uniform vec2 uRes; uniform float uRadius; uniform float uFrame;
varying vec2 vUv;
${i1}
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
}`,B5=`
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
}`;class V5{constructor(o,t){i0(this,"rt");i0(this,"tmp");i0(this,"gtao");i0(this,"blur");i0(this,"frame",0);this.rt=Pn(o,t,{type:nr}),this.tmp=Pn(o,t,{type:nr}),this.gtao=mn(N5,{tDepth:{value:null},tG:{value:null},uProjInv:{value:new Oe},uProj:{value:new Oe},uRes:{value:new De(o,t)},uRadius:{value:1.1},uFrame:{value:0}}),this.blur=mn(B5,{tAO:{value:null},tDepth:{value:null},uTexel:{value:new De(1/o,1/t)},uProjInv:{value:new Oe}})}resize(o,t){this.rt.setSize(o,t),this.tmp.setSize(o,t),this.gtao.uniforms.uRes.value.set(o,t),this.blur.uniforms.uTexel.value.set(1/o,1/t)}render(o,t,n,s){const a=this.gtao.uniforms;a.tDepth.value=n,a.tG.value=s,a.uProjInv.value.copy(t.projectionMatrixInverse),a.uProj.value.copy(t.projectionMatrix),a.uFrame.value=this.frame++%16,vn(o,this.gtao,this.tmp);const c=this.blur.uniforms;c.tAO.value=this.tmp.texture,c.tDepth.value=n,c.uProjInv.value.copy(t.projectionMatrixInverse),vn(o,this.blur,this.rt)}dispose(){this.rt.dispose(),this.tmp.dispose()}}const U5=`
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
}`,H5=`
uniform sampler2D tLow; uniform sampler2D tHigh; uniform vec2 uTexel; uniform float uMix;
varying vec2 vUv;
void main(){
  vec3 s = vec3(0.0);
  s += texture2D(tLow, vUv + uTexel * vec2(-1, 1)).rgb; s += texture2D(tLow, vUv + uTexel * vec2(0, 1)).rgb * 2.0; s += texture2D(tLow, vUv + uTexel * vec2(1, 1)).rgb;
  s += texture2D(tLow, vUv + uTexel * vec2(-1, 0)).rgb * 2.0; s += texture2D(tLow, vUv).rgb * 4.0; s += texture2D(tLow, vUv + uTexel * vec2(1, 0)).rgb * 2.0;
  s += texture2D(tLow, vUv + uTexel * vec2(-1, -1)).rgb; s += texture2D(tLow, vUv + uTexel * vec2(0, -1)).rgb * 2.0; s += texture2D(tLow, vUv + uTexel * vec2(1, -1)).rgb;
  s /= 16.0;
  gl_FragColor = vec4(texture2D(tHigh, vUv).rgb + s * uMix, 1.0);
}`;class O5{constructor(o,t){i0(this,"down",[]);i0(this,"up",[]);i0(this,"downMat");i0(this,"upMat");i0(this,"levels",5);this.downMat=mn(U5,{tSrc:{value:null},uTexel:{value:new De},uClamp:{value:40}}),this.upMat=mn(H5,{tLow:{value:null},tHigh:{value:null},uTexel:{value:new De},uMix:{value:.9}}),this.build(o,t)}build(o,t){for(const n of[...this.down,...this.up])n.dispose();this.down=[],this.up=[];for(let n=0;n<this.levels;n++){const s=Math.pow(2,n+1);this.down.push(Pn(o/s,t/s)),this.up.push(Pn(o/s,t/s))}}resize(o,t){this.build(o,t)}get output(){return this.up[0].texture}render(o,t,n,s){let a=t,c=n,h=s;for(let w=0;w<this.levels;w++)this.downMat.uniforms.tSrc.value=a,this.downMat.uniforms.uTexel.value.set(1/c,1/h),vn(o,this.downMat,this.down[w]),a=this.down[w].texture,c=this.down[w].width,h=this.down[w].height;let i=this.down[this.levels-1].texture,u=this.down[this.levels-1].width,m=this.down[this.levels-1].height;for(let w=this.levels-1;w>=0;w--)this.upMat.uniforms.tLow.value=i,this.upMat.uniforms.tHigh.value=this.down[w].texture,this.upMat.uniforms.uTexel.value.set(1/u,1/m),this.upMat.uniforms.uMix.value=w===this.levels-1?0:.85,vn(o,this.upMat,this.up[w]),i=this.up[w].texture,u=this.up[w].width,m=this.up[w].height}dispose(){for(const o of[...this.down,...this.up])o.dispose()}}const $5=`
#include <packing>
uniform sampler2D tDepth; uniform vec2 uShaftRes; uniform float uNear; uniform float uFar;
uniform sampler2D tColor; uniform sampler2D tG; uniform sampler2D tAO; uniform sampler2D tShaft; uniform sampler2D tSSR;
uniform float uAO; uniform float uShaft; uniform float uSSR;
uniform vec4 uHazeCol; uniform vec2 uGRes;
varying vec2 vUv;
${i1}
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
}`,Y5=`
uniform sampler2D tHdr; uniform sampler2D tBloom; uniform sampler2D tExp; uniform sampler2D tG;
uniform vec2 uRes; uniform float uEV; uniform float uCourt; uniform float uBodycam; uniform float uSharp; uniform float uGrain; uniform float uTime;
uniform float uTone; uniform float uBloomAmt; uniform float uHalo; uniform float uFringe; uniform float uDistort; uniform float uAutoExp;
uniform vec3 uSunUV; uniform vec3 uSunCol; uniform float uFlare; uniform float uWarm; uniform vec3 uGlare;
varying vec2 vUv;
${i1}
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
}`,X5=`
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
}`;class Z5{constructor(o,t){i0(this,"merged");i0(this,"ldr");i0(this,"fxaa");i0(this,"merge");i0(this,"comp");this.merged=Pn(o,t,{generateMipmaps:!0,minFilter:kl}),this.ldr=Pn(o,t,{type:nr}),this.fxaa=mn(X5,{tSrc:{value:null},uRes:{value:new De(o,t)}}),this.merge=mn($5,{tColor:{value:null},tG:{value:null},tAO:{value:null},tShaft:{value:null},tSSR:{value:null},tDepth:{value:null},uShaftRes:{value:new De(1,1)},uNear:{value:.05},uFar:{value:400},uAO:{value:1},uShaft:{value:1},uSSR:{value:1},uHazeCol:{value:new To(0,0,0,0)},uGRes:{value:new De(o,t)}}),this.comp=mn(Y5,{tHdr:{value:null},tBloom:{value:null},tExp:{value:null},tG:{value:null},uRes:{value:new De(o,t)},uEV:{value:0},uCourt:{value:0},uBodycam:{value:1},uSharp:{value:.95},uGrain:{value:f1.grain},uTime:{value:0},uTone:{value:0},uBloomAmt:{value:.04},uHalo:{value:f1.halo},uFringe:{value:f1.fringe},uDistort:{value:f1.distort},uAutoExp:{value:1},uSunUV:{value:new et},uSunCol:{value:new S0},uFlare:{value:1},uGlare:{value:new et},uWarm:H0.uSkyWarm})}resize(o,t){this.merged.setSize(o,t),this.ldr.setSize(o,t),this.comp.uniforms.uRes.value.set(o,t),this.fxaa.uniforms.uRes.value.set(o,t),this.merge.uniforms.uGRes.value.set(o,t)}setHaze(o,t,n,s){this.merge.uniforms.uHazeCol.value.set(o,t,n,s)}mergeInputs(o,t,n,s,a,c,h,i,u){const m=this.merge.uniforms;m.tDepth.value=h??null,i&&(m.uNear.value=i.near,m.uFar.value=i.far),u&&m.uShaftRes.value.copy(u),m.tColor.value=t,m.tG.value=n,m.tAO.value=s,m.tShaft.value=a,m.tSSR.value=c,m.uAO.value=s?1:0,m.uShaft.value=a?1:0,m.uSSR.value=c?1:0,vn(o,this.merge,this.merged)}finish(o,t,n,s,a){const c=this.comp.uniforms;c.uSunUV.value.copy(a.sunUV),c.uSunCol.value.copy(a.sunCol),c.uFlare.value=a.flare,a.glare?c.uGlare.value.copy(a.glare):c.uGlare.value.set(0,0,0),c.tHdr.value=t,c.tBloom.value=n,c.tExp.value=s,c.tG.value=a.gbuf,c.uCourt.value=a.court,c.uEV.value=a.ev,c.uBodycam.value=a.bodycam,c.uSharp.value=a.sharp,c.uGrain.value=a.grain,c.uTime.value=a.time,c.uTone.value=a.tone,c.uAutoExp.value=a.auto?1:0,vn(o,this.comp,this.ldr),this.fxaa.uniforms.tSrc.value=this.ldr.texture,vn(o,this.fxaa,null)}dispose(){this.merged.dispose(),this.ldr.dispose()}}const K5=`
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
}`;class J5{constructor(){i0(this,"a",Pn(1,1));i0(this,"b",Pn(1,1));i0(this,"mat");i0(this,"first",1);this.mat=mn(K5,{tColor:{value:null},tG:{value:null},tPrev:{value:null},uDt:{value:.016},uFirst:{value:1},uKey:{value:.12},uSize:{value:new De(1,1)}})}get texture(){return this.a.texture}render(o,t,n,s,a,c){const h=this.mat.uniforms;h.tColor.value=t,h.tG.value=c,h.tPrev.value=this.a.texture,h.uDt.value=Math.min(a,.1),h.uFirst.value=this.first,h.uSize.value.set(n,s),this.first=0,vn(o,this.mat,this.b);const i=this.a;this.a=this.b,this.b=i}reset(){this.first=1}dispose(){this.a.dispose(),this.b.dispose()}}const je={segments:24,rectangles:8,mats:4,air:4};function ga(e,o,t){if(o>t)throw new RangeError(`Pilot ${e}: ${o} entries exceed capacity ${t}`)}function Vs(e){return{value:Array.from({length:e},()=>new To(0,0,0,0))}}function p1(e,o){const t=new Map;for(const n of e){if(!n.id||t.has(n.id))throw Error(`Invalid or duplicate ${o} ID: ${n.id}`);t.set(n.id,n)}return t}function Q5(e){const o=p1(e,"section"),t=new Map;let n=0,s=0,a=0;for(const g of o.values()){t.set(g.id,p1(g.lanes,g.id+" lane")),p1(g.rectangles,g.id+" rectangle"),p1(g.mats,g.id+" mat");for(const x of g.lanes){if(x.pts.length<2)throw Error(`Empty lane ${g.id}/${x.id}`);n+=x.pts.length-1}s+=g.rectangles.length,a+=g.mats.length}ga("lane segments",n,je.segments),ga("rectangles",s,je.rectangles),ga("mats",a,je.mats);const c=Vs(je.segments),h=Vs(je.segments),i=Vs(je.rectangles),u=Vs(je.rectangles),m=Vs(je.rectangles),w=Vs(je.mats),d={value:new To(0,0,0,0)};let r=0,f=0,l=0;for(const g of o.values()){const x=t.get(g.id);for(const v of[...x.keys()].sort()){const M=x.get(v);let z=0;for(let k=1;k<M.pts.length;k++){const[p,y]=M.pts[k-1],[S,P]=M.pts[k],T=Math.hypot(S-p,P-y);if(!(T>0&&Number.isFinite(T)&&M.hw>0))throw Error(`Invalid segment ${g.id}/${v}/${k-1}`);c.value[r].set(p,y,S,P),h.value[r++].set(M.hw,M.front,z,M.kind),z+=T}}for(const v of g.rectangles)i.value[f].set(v.f.ox,v.f.oz,v.f.ax,v.f.az),u.value[f].set(v.a0,v.a1,v.c0,v.c1),m.value[f++].set(v.kind,v.y,0,0);for(const v of g.mats)w.value[l].set(v.x,v.z,v.along,v.angle),d.value.setComponent(l++,v.across)}function b(g,x,v){var z,k;const M=(k=(z=t.get(g))==null?void 0:z.get(x))==null?void 0:k.pts;if(!(M!=null&&M[v])||!M[v+1])throw Error(`Missing paving axis ${g}/${x}/${v}`);return{value:new To(...M[v],...M[v+1])}}return{segment:b,uniforms:{uLaneA:c,uLaneB:h,uRectA:i,uRectB:u,uRectC:m,uMatA:w,uMatAcross:d}}}const th=`
#include <packing>
uniform sampler2D tDepth; uniform sampler2D tShadow; uniform mat4 uInvViewProj; uniform mat4 uShadowMat; uniform vec3 uCam;
uniform vec3 uSunDir; uniform vec3 uSunColor; uniform float uFrame; uniform float uGain; uniform float uBias; uniform float uHaze;
uniform vec4 uAirA[${je.air}]; uniform vec4 uAirB[${je.air}]; uniform float uTime; uniform float uNear; uniform float uFar;
varying vec2 vUv;
${i1}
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
  for (int i = 0; i < ${je.air}; i++) {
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
  for (int i = 0; i < ${je.air}; i++) {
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
}`;class eh{constructor(o,t,n,s){i0(this,"rt");i0(this,"mat");i0(this,"frame",0);i0(this,"invVP",new Oe);ga("shaft air boxes",s.length,je.air),this.rt=Pn(o,t);const a=Array.from({length:je.air},()=>new To),c=Array.from({length:je.air},()=>new To);s.forEach((h,i)=>{a[i].set(h.cx,h.cz,h.halfLen,h.halfWidth),c[i].set(h.ax,h.az,h.density,h.height)}),this.mat=mn(th,{tDepth:{value:null},tShadow:{value:null},uInvViewProj:{value:this.invVP},uShadowMat:{value:new Oe},uCam:{value:new et},uSunDir:{value:new et},uSunColor:{value:new S0},uFrame:{value:0},uGain:{value:1},uBias:{value:3e-4},uHaze:{value:15e-5},uTime:{value:0},uNear:{value:.05},uFar:{value:400},uAirA:{value:a},uAirB:{value:c}},{STEPS:String(n)})}setSteps(o){this.mat.defines.STEPS=String(o),this.mat.needsUpdate=!0}resize(o,t){this.rt.setSize(o,t)}render(o,t,n,s,a,c){const h=s.shadow.map;if(!h)return!1;const i=this.mat.uniforms;return this.invVP.copy(t.projectionMatrix).multiply(t.matrixWorldInverse).invert(),i.tDepth.value=n,i.tShadow.value=h.texture,i.uShadowMat.value.copy(s.shadow.matrix),i.uCam.value.copy(t.position),i.uSunDir.value.copy(s.position).sub(s.target.position).normalize(),i.uSunColor.value.copy(a),i.uFrame.value=this.frame++%32,i.uTime.value=performance.now()/1e3,i.uNear.value=t.near,i.uFar.value=t.far,i.uGain.value=c,i.uBias.value=Math.abs(s.shadow.bias)*1.5+2e-4,vn(o,this.mat,this.rt),!0}dispose(){this.rt.dispose()}}const oh=`
uniform sampler2D tColor; uniform sampler2D tDepth; uniform sampler2D tG; uniform mat4 uProj; uniform mat4 uProjInv; uniform float uFrame;
varying vec2 vUv;
${i1}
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
}`;class nh{constructor(o,t,n){i0(this,"rt");i0(this,"mat");i0(this,"frame",0);this.rt=Pn(o,t),this.mat=mn(oh,{tColor:{value:null},tDepth:{value:null},tG:{value:null},uProj:{value:new Oe},uProjInv:{value:new Oe},uFrame:{value:0}},{SSR_STEPS:String(n)})}resize(o,t){this.rt.setSize(o,t)}render(o,t,n,s,a){const c=this.mat.uniforms;c.tColor.value=n,c.tDepth.value=s,c.tG.value=a,c.uProj.value.copy(t.projectionMatrix),c.uProjInv.value.copy(t.projectionMatrixInverse),c.uFrame.value=this.frame++%16,vn(o,this.mat,this.rt)}dispose(){this.rt.dispose()}}const sh=`
uniform sampler2D tSrc; uniform float uMode; uniform float uScale;
varying vec2 vUv;
void main(){
  vec4 c = texture2D(tSrc, vUv);
  if (uMode > 0.5 && uMode < 1.5) c = vec4(vec3(pow(c.r, 0.45)), 1.0);
  if (uMode > 1.5) c = vec4(c.rgb * uScale, 1.0);
  gl_FragColor = vec4(c.rgb, 1.0);
}`;class ah{constructor(o,t){i0(this,"renderer");i0(this,"sceneRT");i0(this,"width",2);i0(this,"height",2);i0(this,"preset",ts.balanced);i0(this,"caps");i0(this,"ao",null);i0(this,"shafts",null);i0(this,"ssr",null);i0(this,"bloom");i0(this,"exposure",new J5);i0(this,"comp");i0(this,"debugMat",mn(sh,{tSrc:{value:null},uMode:{value:0},uScale:{value:1}}));i0(this,"airs",[]);i0(this,"sun",null);i0(this,"sunColor",new S0(1,1,1));i0(this,"shaftGain",1);i0(this,"flare",1);i0(this,"glareWorld",null);i0(this,"glareAmt",0);i0(this,"glareV",new et);i0(this,"hazeDensity",.03);i0(this,"hazeScale",1.1);i0(this,"preRender",[]);i0(this,"debug",null);i0(this,"fixedExposure",null);i0(this,"viewEV",0);i0(this,"sunUV",new et);i0(this,"sunTmp",new et);i0(this,"camera",null);i0(this,"shaftResV",new De(1,1));this.settings=t;const n=new zl({canvas:o,antialias:!1,powerPreference:"high-performance",stencil:!1,alpha:!1,preserveDrawingBuffer:!1});this.renderer=n,n.toneMapping=Sl,n.outputColorSpace=Pl,n.shadowMap.enabled=!0,n.shadowMap.type=Il,n.shadowMap.autoUpdate=!1,n.autoClear=!0,n.setClearColor(0,1);const s=n.getContext(),a=typeof WebGL2RenderingContext<"u"&&s instanceof WebGL2RenderingContext;this.caps={webgl2:a,halfFloat:!!s.getExtension("EXT_color_buffer_half_float")||!!s.getExtension("EXT_color_buffer_float"),msaa:0,maxSamples:a?s.getParameter(s.MAX_SAMPLES):0}}setMergeHaze(){const o=H0.uSkyWarm.value,t=this.hazeScale;this.comp.setHaze(this.sunColor.r*t,this.sunColor.g*t*.8,this.sunColor.b*t*.5,o>0?this.hazeDensity*o:0)}setQuality(o){this.preset=o,this.build()}fit(o,t,n,s=1){let a=o*n,c=t*n;const h=this.preset.maxPixels,i=Math.min(1,Math.sqrt(h/(a*c)))*s;a=Math.max(2,Math.round(a*i)),c=Math.max(2,Math.round(c*i)),!(a===this.width&&c===this.height&&this.sceneRT)&&(this.width=a,this.height=c,this.renderer.setPixelRatio(1),this.renderer.setSize(a,c,!1),this.build())}build(){var u,m,w,d;const o=this.width,t=this.height,n=this.preset,s=Math.min(n.msaa,this.caps.maxSamples);this.caps.msaa=s,(u=this.sceneRT)==null||u.dispose();const a=new Al(o,t);a.type=_l,this.sceneRT=new a2(o,t,{type:rc,format:Ir,count:2,samples:s,minFilter:Qa,magFilter:Qa,depthBuffer:!0,depthTexture:a,generateMipmaps:!1}),this.sceneRT.textures[0].name="hdr",this.sceneRT.textures[1].name="gbuf";const c=r=>[Math.max(2,Math.round(o*r)),Math.max(2,Math.round(t*r))];if((m=this.ao)==null||m.dispose(),this.ao=null,n.gtao!=="off"){const[r,f]=c(n.gtao==="half"?.5:1);this.ao=new V5(r,f)}(w=this.shafts)==null||w.dispose();const[h,i]=c(n.rayScale);if(this.shafts=new eh(h,i,n.steps,this.airs),(d=this.ssr)==null||d.dispose(),this.ssr=null,n.ssr!=="off"){const[r,f]=c(n.ssr==="half"?.5:1);this.ssr=new nh(r,f,n.ssr==="full"?40:28)}this.bloom?this.bloom.resize(o,t):this.bloom=new O5(o,t),this.comp?this.comp.resize(o,t):this.comp=new Z5(o,t),this.exposure.reset()}shaftRes(){return this.shafts&&this.shaftResV.set(this.shafts.rt.width,this.shafts.rt.height),this.shaftResV}setAirBoxes(o){this.airs=o,this.sceneRT&&this.build()}render(o,t,n){const s=this.renderer,a=this.settings();for(const d of this.preRender)d(s,o,t);this.camera=t,H0.uExpTex.value=this.exposure.texture,s.setRenderTarget(this.sceneRT),s.setClearColor(0,1),s.clear(!0,!0,!0),s.render(o,t);const c=this.sceneRT.depthTexture,h=this.sceneRT.textures[0],i=this.sceneRT.textures[1];let u=null;this.ao&&a.ao&&(this.ao.render(s,t,c,i),u=this.ao.rt.texture);let m=null;this.shafts&&a.shafts&&this.sun&&this.shafts.render(s,t,c,this.sun,this.sunColor,this.shaftGain)&&(m=this.shafts.rt.texture);let w=null;this.ssr&&a.reflections&&(this.ssr.render(s,t,h,c,i),w=this.ssr.rt.texture),this.setMergeHaze(),this.comp.mergeInputs(s,h,i,u,m,w,c,t,this.shaftRes()),this.finishFrom(this.comp.merged.texture,n,a),s.setRenderTarget(null)}finishFrom(o,t,n){var h;const s=this.renderer;if(this.bloom.render(s,o,this.width,this.height),this.exposure.render(s,this.comp.merged.texture,this.width,this.height,t.dt,this.sceneRT.textures[1]),this.debug){const i=this.debugMat.uniforms;let u=o;i.uMode.value=0,this.debug==="ao"&&this.ao?(u=this.ao.rt.texture,i.uMode.value=0):this.debug==="shafts"&&this.shafts?(u=this.shafts.rt.texture,i.uMode.value=2,i.uScale.value=1):this.debug==="g"?(u=this.sceneRT.textures[1],i.uMode.value=2,i.uScale.value=1):this.debug==="depth"?(u=this.sceneRT.depthTexture,i.uMode.value=1):this.debug==="ssr"&&this.ssr?(u=this.ssr.rt.texture,i.uMode.value=2):this.debug==="bloom"?(u=this.bloom.output,i.uMode.value=2,i.uScale.value=1):this.debug==="hdr"&&(u=this.sceneRT.textures[0],i.uMode.value=2,i.uScale.value=.3),i.tSrc.value=u,vn(s,this.debugMat,null);return}if(this.sunUV.set(0,0,0),this.sun&&this.camera){const i=this.sunTmp.copy(this.sun.position).sub(this.sun.target.position).normalize(),u=i.clone().multiplyScalar(300).add(this.camera.position).project(this.camera);new et(0,0,-1).applyQuaternion(this.camera.quaternion).dot(i)>0&&Math.abs(u.x)<.98&&Math.abs(u.y)<.98&&this.sunUV.set(u.x*.5+.5,u.y*.5+.5,1)}if(this.glareV.set(0,0,0),this.glareWorld&&this.glareAmt>0&&this.camera){const i=this.glareWorld.clone().project(this.camera),u=this.glareWorld.clone().sub(this.camera.position),m=new et(0,0,-1).applyQuaternion(this.camera.quaternion);u.dot(m)>0&&Math.abs(i.x)<.95&&Math.abs(i.y)<.95&&this.glareV.set(i.x*.5+.5,i.y*.5+.5,this.glareAmt)}const a=(h=this.camera)==null?void 0:h.position,c=a&&n.time==="midday"&&n.tone==="filmic"&&this.fixedExposure===null?1-Q0.smoothstep(Math.hypot(a.x+151.8,a.z-58.4),3.1,7):0;this.comp.finish(s,o,this.bloom.output,this.exposure.texture,{court:c,glare:this.glareV,gbuf:this.sceneRT.textures[1],sunUV:this.sunUV,sunCol:this.sunColor,flare:this.flare,ev:n.exposure+this.viewEV,bodycam:n.bodycam,sharp:n.sharpness,grain:n.grain?.019:0,time:t.time,tone:n.tone==="neutral"?0:1,auto:this.fixedExposure===null})}get mergedTexture(){return this.comp.merged.texture}renderHDR(o,t){const n=this.renderer,s=this.settings();for(const w of this.preRender)w(n,o,t);n.setRenderTarget(this.sceneRT),n.setClearColor(0,1),n.clear(!0,!0,!0),n.render(o,t);const a=this.sceneRT.depthTexture,c=this.sceneRT.textures[0],h=this.sceneRT.textures[1];let i=null;this.ao&&s.ao&&(this.ao.render(n,t,a,h),i=this.ao.rt.texture);let u=null;this.shafts&&s.shafts&&this.sun&&this.shafts.render(n,t,a,this.sun,this.sunColor,this.shaftGain)&&(u=this.shafts.rt.texture);let m=null;return this.ssr&&s.reflections&&(this.ssr.render(n,t,c,a,h),m=this.ssr.rt.texture),this.setMergeHaze(),this.comp.mergeInputs(n,c,h,i,u,m,a,t,this.shaftRes()),this.comp.merged.texture}}const Mn=Math.PI/180;function ch(e,o,t){const s=e.getTime()/864e5+24405875e-1-2451545,a=(280.46+.9856474*s)%360,c=(357.528+.9856003*s)%360*Mn,h=(a+1.915*Math.sin(c)+.02*Math.sin(2*c))*Mn,i=(23.439-4e-7*s)*Mn,u=Math.asin(Math.sin(i)*Math.sin(h)),m=Math.atan2(Math.cos(i)*Math.sin(h),Math.cos(h)),d=((280.46061837+360.98564736629*s)%360+t)*Mn-m,r=o*Mn,f=Math.sin(r)*Math.sin(u)+Math.cos(r)*Math.cos(u)*Math.cos(d),l=Math.asin(f),b=Math.atan2(Math.sin(d),Math.cos(d)*Math.sin(r)-Math.tan(u)*Math.cos(r))+Math.PI;return{elevation:l/Mn,azimuth:(b/Mn%360+360)%360}}function rh(e){const o=e.elevation*Mn,t=e.azimuth*Mn;return[Math.sin(t)*Math.cos(o),Math.sin(o),-Math.cos(t)*Math.cos(o)]}function ih(e){const o=Math.max(e,1.5),t=1/(Math.sin(o*Mn)+.15*Math.pow(o+3.885,-1.253)),s=[.115,.17,.27].map(c=>Math.exp(-c*t)),a=Math.max(...s);return[s[0]/a,s[1]/a,s[2]/a]}const lh={golden:{when:"2026-10-10T17:10:00Z",label:"Golden hour",horizon:[1,.6,.3],mid:[.36,.66,1],zenith:[.05,.3,.92],glow:[1,.52,.2],ground:[.22,.15,.11],sunPower:8.5,el:7.5,az:241},afternoon:{when:"2026-09-20T15:30:00Z",label:"Late afternoon",horizon:[.98,.84,.66],mid:[.6,.74,.95],zenith:[.2,.42,.95],glow:[1,.72,.4],ground:[.3,.24,.18],sunPower:9.5},midday:{when:"2026-10-10T11:00:00Z",label:"Photo light (midday)",horizon:[.72,.84,.98],mid:[.5,.68,.98],zenith:[.2,.4,.88],glow:[1,.92,.78],ground:[.34,.3,.25],sunPower:11}},ra={el:NaN,az:NaN},ns={el:NaN,az:NaN};function li(e){const o=lh[e],t=ch(new Date(o.when),T5,E5);o.el!==void 0&&o.az!==void 0&&(t.elevation=o.el,t.azimuth=o.az),e==="golden"&&Number.isFinite(ns.el)&&Number.isFinite(ns.az)&&(t.elevation=ns.el,t.azimuth=ns.az),Number.isFinite(ra.el)&&(t.elevation=ra.el),Number.isFinite(ra.az)&&(t.azimuth=ra.az);const n=rh(t),s=new et(n[0],n[1],n[2]).normalize(),a=ih(e==="golden"?Math.min(t.elevation,H0.uSkyWarm.value>0?5.5:8.5):t.elevation),c=new S0(a[0],a[1],a[2]);return H0.uSunDir.value.copy(s),H0.uSunColor.value.copy(c),H0.uSunIntensity.value=o.sunPower*(.55+.45*Math.min(1,Math.sin(t.elevation*Math.PI/180)*3)),H0.uSkyHorizon.value.setRGB(...o.horizon),H0.uSkyMid.value.setRGB(...o.mid),H0.uSkyZenith.value.setRGB(...o.zenith),H0.uSkyGlow.value.setRGB(...o.glow),H0.uSkyGround.value.setRGB(...o.ground),{preset:e,sun:t,dir:s,colour:c}}const hh=`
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
}`,dh=`
varying vec3 vDir;
void main(){ vDir = position; vec4 p = modelViewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * vec4(p.xyz, 1.0); gl_Position.z = gl_Position.w * 0.99999; }`,hi=`
layout(location = 1) out highp vec4 gNormal;
varying vec3 vDir;
uniform vec3 uSunColor; uniform float uDisc; uniform float uSkyGain;
#ifdef MRT
uniform sampler2D uExpTex;
#endif
${hh}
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
}`;function di(e,o){const t={};e?t.MRT="1":t.ENVCOOL="1",o&&(t.DISC="1",t.MOUNTAINS="1");const n=e?hi:hi.replace("layout(location = 1) out highp vec4 gNormal;","");return new _r({vertexShader:dh,fragmentShader:n,defines:t,uniforms:{uSunDir:H0.uSunDir,uSunColor:H0.uSunColor,uSkyHorizon:H0.uSkyHorizon,uSkyMid:H0.uSkyMid,uSkyGain:e?H0.uSkyGain:{value:1},uExpTex:H0.uExpTex,uSkyZenith:H0.uSkyZenith,uSkyGlow:H0.uSkyGlow,uSkyGround:H0.uSkyGround,uSkyWarm:H0.uSkyWarm,uDisc:{value:60}},side:Dl,depthWrite:!1,depthTest:!1,toneMapped:!1})}class fh{constructor(o){i0(this,"dome");i0(this,"cubeRT");i0(this,"cubeCam");i0(this,"capScene",new Ar);i0(this,"pmrem");i0(this,"envRT",null);this.renderer=o;const t=new Ko(1,3);this.dome=new B0(t,di(!0,!0)),this.dome.renderOrder=-1e3,this.dome.frustumCulled=!1;const n=new B0(t,di(!1,!1));n.frustumCulled=!1,this.capScene.add(n),this.cubeRT=new Gl(128,{type:rc,generateMipmaps:!1}),this.cubeCam=new Tl(.1,10,this.cubeRT),this.pmrem=new El(o)}refreshEnvironment(o){this.cubeCam.update(this.renderer,this.capScene);const t=this.pmrem.fromCubemap(this.cubeRT.texture);this.envRT&&this.envRT.dispose(),this.envRT=t,o.environment=t.texture}follow(o){this.dome.position.copy(o.position),this.dome.scale.setScalar(100)}}class I0{constructor(){i0(this,"pos",[]);i0(this,"nor",[]);i0(this,"uv",[]);i0(this,"idx",[]);i0(this,"seeds",[]);i0(this,"seed",0);i0(this,"extra",{});i0(this,"extraSize",{})}get vertexCount(){return this.pos.length/3}addAttr(o,t){this.extra[o]||(this.extra[o]=new Array(this.vertexCount*t).fill(0),this.extraSize[o]=t)}vertex(o,t,n,s,a){const c=this.vertexCount;this.pos.push(o[0],o[1],o[2]),this.nor.push(t[0],t[1],t[2]),this.uv.push(n,s),this.seeds.push(this.seed);for(const h of Object.keys(this.extra)){const i=this.extraSize[h],u=a&&a[h]?a[h]:new Array(i).fill(0);for(let m=0;m<i;m++)this.extra[h].push(u[m])}return c}tri(o,t,n){this.idx.push(o,t,n)}quad(o,t,n,s,a=0,c=0,h){const i=ya(o,t,s),u=Math.hypot(t[0]-o[0],t[1]-o[1],t[2]-o[2]),m=Math.hypot(s[0]-o[0],s[1]-o[1],s[2]-o[2]),w=this.vertex(o,i,a,c,h),d=this.vertex(t,i,a+u,c,h),r=this.vertex(n,i,a+u,c+m,h),f=this.vertex(s,i,a,c+m,h);this.tri(w,d,r),this.tri(w,r,f)}quadUV(o,t,n,s,a,c,h,i){const u=ya(o,t,s),m=this.vertex(o,u,a[0],a[1]),w=this.vertex(t,u,c[0],c[1]),d=this.vertex(n,u,h[0],h[1]),r=this.vertex(s,u,i[0],i[1]);this.tri(m,w,d),this.tri(m,d,r)}box(o,t,n,s,a,c){this.quad([o,t,c],[s,t,c],[s,a,c],[o,a,c],o,t),this.quad([s,t,n],[o,t,n],[o,a,n],[s,a,n],-s,t),this.quad([s,t,c],[s,t,n],[s,a,n],[s,a,c],c,t),this.quad([o,t,n],[o,t,c],[o,a,c],[o,a,n],-n,t),this.quad([o,a,c],[s,a,c],[s,a,n],[o,a,n],o,-c),this.quad([o,t,n],[s,t,n],[s,t,c],[o,t,c],o,n)}obox(o,t,n,s,a,c,h,i){const u=-s,m=n,w=a/2,d=c/2,r=(v,M)=>[o+n*v+u*M,t+s*v+m*M],f=r(-w,-d),l=r(w,-d),b=r(w,d),g=r(-w,d),x=(v,M)=>this.quad([v[0],h,v[1]],[M[0],h,M[1]],[M[0],i,M[1]],[v[0],i,v[1]],0,h);x(l,f),x(b,l),x(g,b),x(f,g),this.quad([f[0],i,f[1]],[g[0],i,g[1]],[b[0],i,b[1]],[l[0],i,l[1]],0,0)}horizontal(o,t,n=!0,s,a=[]){const c=[...o];for(const d of a)c.push(...d);const h=o.map(d=>new De(d[0],d[1])),i=a.map(d=>d.map(r=>new De(r[0],r[1]))),u=us.triangulateShape(h,i),m=n?[0,1,0]:[0,-1,0],w=this.vertexCount;for(const d of c){const r=s?s(d[0],d[1]):[d[0],d[1]];this.vertex([d[0],t,d[1]],m,r[0],r[1])}for(const d of u){const r=c[d[0]],f=c[d[1]],l=c[d[2]];(f[0]-r[0])*(l[1]-r[1])-(f[1]-r[1])*(l[0]-r[0])<0===n?this.tri(w+d[0],w+d[1],w+d[2]):this.tri(w+d[0],w+d[2],w+d[1])}}merge(o){const t=this.vertexCount;this.pos.push(...o.pos),this.nor.push(...o.nor),this.uv.push(...o.uv),this.seeds.push(...o.seeds);for(const n of o.idx)this.idx.push(n+t)}build(){const o=new Fo;o.setAttribute("position",new ye(this.pos,3)),o.setAttribute("normal",new ye(this.nor,3)),o.setAttribute("uv",new ye(this.uv,2)),o.setAttribute("aSeed",new ye(this.seeds,1));for(const t of Object.keys(this.extra))o.setAttribute(t,new ye(this.extra[t],this.extraSize[t]));return o.setIndex(this.vertexCount>65535?new c2(this.idx,1):new r2(this.idx,1)),o.computeBoundingSphere(),o.computeBoundingBox(),o}}function ya(e,o,t){const n=o[0]-e[0],s=o[1]-e[1],a=o[2]-e[2],c=t[0]-e[0],h=t[1]-e[1],i=t[2]-e[2];let u=s*i-a*h,m=a*c-n*i,w=n*h-s*c;const d=Math.hypot(u,m,w)||1;return u/=d,m/=d,w/=d,[u,m,w]}const uh=`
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
`,ph=`
varying vec3 vPWorld;
varying vec3 vPNormal;
varying vec2 vPUv;
varying float vPSway;
varying float vPSeed;
attribute float aSeed;
uniform float uTime;
uniform float uWind;
`,mh=`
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
    vec2 footPos = vec2(${po.foot.join(",")});
    vec2 climb = normalize(vec2(${po.toward.join(",")}) - footPos);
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
      vec2 foot = vec2(${po.foot.join(",")});
      vec2 up = normalize(vec2(${po.toward.join(",")}) - foot);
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
`;function P0(e){const o={color:16777215,roughness:1,metalness:0,...e.params??{}},t=e.physical?new ql({...o,clearcoat:1}):new jl(o);return t.shadowSide=No,t.onBeforeCompile=n=>{if(n.uniforms.uTime=H0.uTime,n.uniforms.uWind=H0.uWind,n.uniforms.uSunDir=H0.uSunDir,n.uniforms.uSunColor=H0.uSunColor,n.uniforms.uBounce=H0.uBounce,n.uniforms.uProbeOn=H0.uProbeOn,n.uniforms.uProbeA=H0.uProbeA,n.uniforms.uProbeB=H0.uProbeB,n.uniforms.uProbeC=H0.uProbeC,n.uniforms.uProbeD=H0.uProbeD,n.uniforms.uProbeOrigin=H0.uProbeOrigin,n.uniforms.uProbeSize=H0.uProbeSize,n.uniforms.uPcss=H0.uPcss,n.uniforms.uFlash=H0.uFlash,n.uniforms.uCoverA=H0.uCoverA,n.uniforms.uCoverB=H0.uCoverB,n.uniforms.uGroundBounce=H0.uGroundBounce,n.uniforms.uSkyWarm=H0.uSkyWarm,e.uniforms)for(const u of Object.keys(e.uniforms))n.uniforms[u]=e.uniforms[u];n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
${ph}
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
${uh}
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
      #endif`);const c=e.key==="stucco"||e.key==="stuccoWarm"?"ELENA_LIME":e.key==="painted"?"ELENA_JAMB":e.key==="terracotta"?"ELENA_LANDING":e.key==="timberDark"?"ELENA_RAIL":e.key==="leaves"||e.key==="foliagecore"?"ELENA_UNDERPLANT":e.key==="ground"||e.key==="elena-corner-drain"?"ELENA_CROSSING":"",i=(e.key==="painted"||e.key==="ground"||e.key==="elena-aggregate"?`#define ELENA_RISE
`:"")+mh;s=s.replace("#include <lights_fragment_maps>",c?`#define ${c}
`+i:i),s=s.replace("#include <opaque_fragment>",`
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
       gNormal = vec4(octEnc(normal), material.roughness${e.translucency||e.key==="foliagecore"?" + 2.0":""}, ${e.transparent?"0.0":"g_sunVis"});`),n.fragmentShader=s},t.customProgramCacheKey=()=>e.key,t}function v0(e){let o=e>>>0;return()=>{o=o+1831565813>>>0;let t=o;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}function gs(e){let o=2166136261;for(let t=0;t<e.length;t++)o^=e.charCodeAt(t),o=Math.imul(o,16777619);return o>>>0}function I(e,o,t){return o+(t-o)*e()}function L0(e,o,t){const[n,s]=ae(e,o);return new et(n,t,s)}const ue=e=>[e.x,e.y,e.z];function qt(e,o,t,n,s=n,a=6){const c=t.clone().sub(o).normalize(),h=c.clone().cross(Math.abs(c.y)>.9?new et(1,0,0):new et(0,1,0)).normalize(),i=c.clone().cross(h),u=m=>h.clone().multiplyScalar(Math.cos(m*2*Math.PI/a)).addScaledVector(i,Math.sin(m*2*Math.PI/a));for(let m=0;m<a;m++){const w=u(m),d=u(m+1);if(a>=6&&n>=.01)for(const[r,f,l]of[[o,n,-1],[t,s,1]]){const b=ue(c.clone().multiplyScalar(l)),g=e.vertex(ue(r),b,0,0),x=v=>e.vertex(ue(r.clone().addScaledVector(v,f)),b,v.dot(h)*f,v.dot(i)*f);e.tri(g,x(l>0?w:d),x(l>0?d:w))}e.quad(ue(o.clone().addScaledVector(w,n)),ue(o.clone().addScaledVector(d,n)),ue(t.clone().addScaledVector(d,s)),ue(t.clone().addScaledVector(w,s)))}}const Vn=(e,o,t)=>new et(o*Math.cos(e),t,o*Math.sin(e));function fc(e,o,t,n){function s(i,u,m){t(i,u,.005,.0015,3);const w=e()*.5;for(let d=0;d<11;d++){const r=d*2.4+u.x*.9,f=d%2===0||o>=.75,l=.06+e()*.085,b=.023+e()*.025,g=.035+e()*.086,x=.045+e()*.075,v=w+.18*e();f&&n(i.clone().lerp(u,d/10),r,l,b,g,x,v)}if(m&&e()<.34)for(let d=0;d<6;d++)n(u,d*1.047,.044,.03,.055+e()*.029,.025,m)}function a(i,u,m,w,d=0){for(let r=0;r<8;r++){const f=r*2.4+u,l=i.clone().add(Vn(f,w*.58,m*(.34+e()*.31)));t(i,l,.017,.006,5);for(let b=0;b<5;b++){const g=f+b*.91-1.82,x=l.clone().add(Vn(g,w*(.34+e()*.45),m*(.08+e()*.35)));s(l,x,d)}}}function c(i,u,m,w){t(i,u,.026,.017),t(u,m,.018,.009);for(let d=0;d<8;d++){const r=m.clone().lerp(u,e()**2),f=r.clone().add(Vn(2.4*d,.19+e()*.24,e()*.45-.12));t(r,f,.009,.004,4);for(let l=0;l<4;l++)s(f,f.clone().add(Vn(l*1.57,.12+e()*.15,e()*.43-.22)),w)}}function h(i,u,m){t(i,u,.133,.085,9);for(const w of m)t(u,w,.078,.051,9);for(let w=0;w<13;w++){const d=m[w%m.length],r=d.clone().add(Vn(w*2.4,.23+e()*.23,.04+e()*.2)),f=r.clone().add(Vn(w*2.4+.38,.39+e()*.64,.11+e()*.84));t(d,r,.042,.03),t(r,f,.03,.013);for(let l=0;l<12;l++){const b=f.clone().add(Vn(l*2.4,.52,e()*.83-.31));t(f,b,.014,.004,4);for(let g=0;g<6;g++)s(b,b.clone().add(Vn(g,.28,e()*.55-.26)),0)}}}return{climber:c,shrub:a,tree:h}}const fi=new et(0,1,0),m1=(e,o,t)=>new et(o*Math.cos(e),t,o*Math.sin(e));function vh(e,o){const t=new oo;t.name="W1-planting";let n=v0(3090);const s=new I0,a=new I0,c=new I0;function h(b,g,x,v,M,z,k,p=2){const y=m1(g+Math.PI/2,1,0),S=m1(g,x,M);s.seed=k;const P=y.clone().multiplyScalar(8e-4);let T=[b.clone().sub(P),b,b.clone().add(P)];for(let E=1;E<=p;E++){const A=E/p,_=b.clone().addScaledVector(S,A).addScaledVector(fi,-z*A*A),G=v*(.035+.965*Math.sin(A*Math.PI)**.64),q=_.clone().addScaledVector(fi,-.24*G),R=[q.clone().addScaledVector(y,-G),_,q.clone().addScaledVector(y,G)];for(let D=0;D<2;D++)s.quadUV(ue(T[D]),ue(R[D]),ue(R[D+1]),ue(T[D+1]),[D/2,(E-1)/p],[D/2,A],[(D+1)/2,A],[(D+1)/2,(E-1)/p]);T=R}}const{climber:i,shrub:u,tree:m}=fc(()=>n(),o,(b,g,x,v,M)=>{if(qt(a,b,g,Math.max(x,.007),Math.max(v,.0035),M),M===5&&b.y<.69)for(let z=1;z<=6;z++)h(b.clone().lerp(g,z/7),z*2.4+g.z,.118,.052,.095,.064,.29)},(b,g,x,v,M,z,k)=>{const p=k>.7?.93:b.y>1.55?1.57:1.17;h(b,g,x*p,v*p,M,z*p,k)});for(let b=11.82;b<25.6;b+=.245+n()*.1)u(L0(b,-1.31,.678),b,.59+.19*n(),.22);n=v0(4094428816);for(const[b,g,x]of[[11.96,1.72,.91],[13.3,1.44,.91],[15.5,1.49,.91],[17.7,1.82,.91],[20.7,1.64,.91],[22.43,1.67,.91],[25,1.6,.78]]){const v=L0(b,-1.76,.67);for(let M=-2;M<=2;M++){const z=v.clone().lerp(L0(b+M*.38,-1.68,.69+g),.62),k=L0(b+M*.43,-1.73+n()*.14,.67+g+n()*.37);i(v,z,k,x)}}n=v0(3092);for(let b=-3;b<=3;b++)i(L0(28.25,-1.76,.68),L0(28.25+b*.18,-1.8,1.46),L0(28.25+b*.41,-1.69,1.87+.17*n()),.91);n=v0(3685289768);for(const b of[19.13,23.93,24.33]){const g=L0(b,-1.4,1.43+n()*.35);qt(a,L0(b+.09,-1.39,.67),g,.038,.023);for(let x=0;x<23;x++)h(g,x*2.4,.3+n()*.25,.078,.26+n()*.48,.14+x*.04,.735,8)}n=v0(687629809);const w=L0(7.5,-2.03,2.36);qt(c,L0(7.26,-1.85,1.37),w,.165,.121,9);for(let b=0;b<17;b++){const g=b*2.4,x=w.clone().add(m1(g,.48,.71-b*.056));qt(a,w,x,.026,.015);for(let v=-8;v<=8;v++)h(x,g+v*.123,.69-.003*v*v,.047,.75-b*.044,.25+n()*.31,.33+n()*.29,4)}n=v0(2770714907);for(let b=6.57;b<8.82;b+=.31)u(L0(b,-1.3,1.38),b,.19,.24,.81);n=v0(724199201);const d=L0(11.84,-1.65,1.31);qt(c,L0(11.82,-1.54,.684),d,.14,.109,9);for(let b=0;b<19;b++){const g=b*2.4,x=.63+.15*n(),v=.95-.032*b;let M=d;for(let z=1;z<=20;z++){const k=z/20,p=d.clone().add(m1(g,x*k,v*k-.38*k*k));if(qt(a,M,p,.009,.007,3),z>=3)for(const y of[-1,1])h(p,g+y*1.12,.176*Math.sin(k*2.99),.011,.088,.045,.24);M=p}}n=v0(1164211280);for(const b of[11.68,12.18,12.7,13.27,13.82,15.8,16.48,22.81,24.26])u(L0(b,-1.53,.68),b,(b<14?1.51:.91)+.39*n(),.35,b<13?.81:.91);n=v0(3090);for(const b of[12.03,12.57,13.07,13.62,14.07])u(L0(b,-1.43,.68),b,1.39+n()*.38,.29);n=v0(1925033327);const r=L0(13.43,2.26,2.57);m(L0(13.75,2.33,0),r,[L0(13.04,2.37,3.15),L0(13.79,2.13,2.96),L0(13.39,1.76,3.34)]);const f=P0({key:"W1-garden",translucency:!0,surface:`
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
}`});f.side=No;const l=new B0(s.build(),f);l.name="W1-garden",l.castShadow=l.receiveShadow=!0,t.add(l);for(const[b,g,x]of[["W1-bark",a,e.bark],["W1-palmBark",c,e.palmBark]]){const v=new B0(g.build(),x);v.name=b,v.castShadow=v.receiveShadow=!0,t.add(v)}return t.userData.dispose=()=>{t.removeFromParent();for(const b of t.children)b instanceof B0&&b.geometry.dispose();f.dispose()},t}const O1=V0(ae(0,0),[22.77,45.73]),_s=(e,o=0)=>nt(O1,e,-o);function Zn(e,o){const[t,n]=w0(O1,e,o);return[t,-n]}const Kn=e=>.85-.04*Ne((e-2)/42,0,1),Nn=[1.35,2.8],Ma=Nn[0]-.38,$1=e=>{const o=Ne((1.56-e)/.56,0,1);return Nn[0]-(Nn[0]-Ma)*o*o},x2=(e,o)=>ge(e)-.39*Ne((o-1)/4.3,0,1);function gh(e,o){const[t,n]=Zn(e,o);if(!(t<-2||t>53||n<-2.4||n>10.5)){if(t>44){const[s,a]=dc(e,o);if(s>=$1(a)&&s<=Nn[1]&&a>=1&&a<=5.3)return x2(s,a);if(s<=0&&Math.abs(a)<=1)return Kn(t)}if(n<=1.85||Bo(e,o)[0]<=2&&t<2)return Kn(t)}}function wh(e,o){const[t,n]=Zn(e,o);if(t<-1.45||t>53||n<-1.83||n>10.5)return!1;if(t<47.75&&n<1.72)return!0;if(t<2){const[c,h]=Bo(e,o);return c<2.35&&Math.abs(h)<.77}if(t<44)return!1;const[s,a]=dc(e,o);return s<=.05&&Math.abs(a)<.76||s>$1(a)+.2&&s<Nn[1]-.2&&a>.65&&a<5.05}const wa=[{id:"6165501UF1366N_part1",floors:1,ring:[[-195.13,16.11],[-195.63,15.28],[-192.01,13.19],[-191.57,14.07],[-191.19,14.76],[-193.54,16.05],[-194.78,16.74]],holes:[],passage:null},{id:"6165501UF1366N_part2",floors:2,ring:[[-201.87,39.91],[-201.94,39.79],[-206.47,32.16],[-206.35,32.09],[-206.48,31.87],[-206.18,31.7],[-202.36,29.43],[-198.69,27.24],[-194.93,25],[-194.84,25.17],[-194.47,24.95],[-189.97,32.55],[-189.88,32.67]],holes:[],passage:null},{id:"6165501UF1366N_part3",floors:2,ring:[[-220.13,19.54],[-221.62,16.99],[-220.98,16.62],[-219.88,15.97],[-213.63,11.98],[-211.9,14.84],[-218.11,18.93],[-219.35,19.67],[-219.86,19.98]],holes:[],passage:"North row alley, Dalí end"},{id:"6165501UF1366N_part4",floors:2,ring:[[-220.98,16.62],[-223.53,12.31],[-223.37,12.22],[-223.47,12.05],[-223.26,11.96],[-225.54,8.06],[-221.69,5.8],[-218.08,3.67],[-217.93,3.58],[-217.48,4.41],[-213.98,2.35],[-214.48,1.5],[-214.26,1.38],[-210.45,-.87],[-206.56,-3.16],[-206.11,-2.38],[-202.74,-4.45],[-203.28,-5.34],[-199.45,-7.56],[-199.3,-7.33],[-195.33,-9.57],[-193.34,-6.02],[-193.14,-6.1],[-192.91,-6.24],[-191.26,-3.47],[-190.8,-2.71],[-190.38,-2.01],[-197.58,2.35],[-198.38,2.83],[-199.01,1.77],[-202.24,3.74],[-201.59,4.8],[-207.84,8.58],[-209.46,9.57],[-210.14,8.41],[-213.32,10.38],[-212.69,11.41],[-213.63,11.98],[-219.88,15.97]],holes:[],passage:null},{id:"6165501UF1366N_part5",floors:2,ring:[[-198.73,18.24],[-198.83,18.08],[-202.75,20.43],[-203.01,20.59],[-203.4,19.85],[-206.82,21.88],[-206.32,22.6],[-206.35,22.62],[-207.53,23.31],[-210.14,24.86],[-210.42,25.02],[-210.5,24.91],[-214.22,27.11],[-216.39,23.65],[-216.89,23.94],[-219.35,19.67],[-218.11,18.93],[-211.9,14.84],[-211.18,14.4],[-210.61,15.35],[-207.73,13.65],[-207.25,13.36],[-207.75,12.49],[-207.95,12.16],[-207.76,12.04],[-200.08,7.46],[-199.45,8.53],[-196.22,6.63],[-196.61,5.95],[-188.52,1.11],[-186,5.34],[-186.48,5.63],[-185.74,6.88],[-184.28,9.32],[-187.71,11.38],[-187.62,11.53],[-187.5,11.75],[-189.03,12.63],[-191.57,14.07],[-192.01,13.19],[-195.63,15.28],[-195.13,16.11]],holes:[],passage:null},{id:"6165501UF1366N_part6",floors:2,ring:[[-188.52,1.11],[-195.76,5.43],[-195.96,5.09],[-197.58,2.35],[-190.38,-2.01]],holes:[],passage:"North row alley"},{id:"6264401UF1366S_part2",floors:1,ring:[[-119.99,118.82],[-121.03,119.51],[-122.55,116.73],[-121.64,116.21]],holes:[],passage:null},{id:"6264401UF1366S_part3",floors:2,ring:[[-159.87,139.03],[-162.45,134.66],[-162.14,134.5],[-164.29,130.77],[-160.61,128.69],[-160.76,128.43],[-160.69,128.39],[-157.02,126.14],[-156.85,126.02],[-156.5,126.7],[-152.83,124.5],[-153.13,123.98],[-152.95,123.86],[-149.32,121.69],[-152.18,117.07],[-144.51,112.45],[-146.42,109.2],[-139,104.67],[-136.57,108.71],[-144.11,113.15],[-141.75,117.2],[-137.75,114.73],[-137.46,115.33],[-134.19,113.33],[-134.55,112.67],[-130.71,110.57],[-130.81,110.36],[-126.84,108.03],[-124.52,112.05],[-124.17,111.86],[-121.64,116.21],[-122.55,116.73],[-121.03,119.51],[-119.99,118.82],[-117.45,123.3],[-117.78,123.49],[-115.38,127.35],[-119.22,129.77],[-119.31,129.58],[-123.01,131.81],[-123.14,131.89],[-123.56,131.19],[-126.93,133.2],[-126.49,133.91],[-126.74,134.07],[-130.58,136.36],[-134.29,138.57],[-138.26,140.95],[-141.84,143.09],[-141.93,143.14],[-142.37,142.42],[-145.8,144.47],[-145.3,145.32],[-145.75,145.59],[-149.14,147.62],[-149.39,147.77],[-149.48,147.36],[-153.18,149.62],[-155.33,145.99],[-155.61,146.19],[-158.24,141.78],[-157.23,141.25],[-158.94,138.52]],holes:[[[-131.45,125.65],[-130.92,126.63],[-127.27,124.44],[-127.79,123.57],[-127.01,123.25],[-128.68,120.3],[-129.45,120.73],[-129.93,119.79],[-133.55,121.96],[-132.97,123.01],[-136.95,125.37],[-138.54,122.53],[-146.27,127.16],[-144.53,129.88],[-148.45,132.25],[-149.03,131.18],[-152.57,133.27],[-152.05,134.3],[-152.81,134.67],[-151.15,137.6],[-150.26,137.12],[-149.8,137.96],[-146.32,135.87],[-146.88,134.87]]],passage:null},{id:"6264501UF1366S_part1",floors:2,ring:[[-112.4,125.86],[-124.08,106.29],[-116.64,101.87],[-117.32,100.67],[-115.53,99.62],[-113.21,98.27],[-112.53,99.32],[-105.42,95.06],[-106.08,93.9],[-101.92,91.38],[-101.24,92.53],[-97.85,90.4],[-93.95,87.95],[-88.71,96.87],[-87.45,99.02],[-87.15,99.53],[-82.3,107.7],[-86.19,110.11],[-89.54,112.18],[-88.93,113.23],[-89.16,113.37],[-92.89,115.58],[-93.07,115.69],[-93.61,114.64],[-97.21,116.77],[-100.93,118.97],[-100.3,120.07],[-100.43,120.14],[-104.22,122.38],[-104.43,122.5],[-104.94,121.4],[-108.65,123.62]],holes:[[[-96.71,101.13],[-99.62,102.92],[-99.35,103.36],[-108.04,108.61],[-108.28,108.12],[-111.38,109.98],[-109.74,112.78],[-106.69,110.99],[-107,110.46],[-98.22,105.16],[-97.87,105.71],[-95,103.95]]],passage:null},{id:"6264501UF1366S_part2",floors:2,ring:[[-107.55,91.45],[-108.69,92.14],[-109.47,90.86],[-109.83,91.09],[-111.1,89.06],[-110.6,88.75],[-111.28,87.65],[-111.69,87.91],[-112.91,86],[-112.56,85.77],[-113.25,84.44],[-103.14,78.37],[-102.43,79.57],[-102.03,79.33],[-100.84,81.38],[-101.3,81.65],[-100.99,82.18],[-100.62,82.84],[-100.12,82.56],[-98.98,84.59],[-99.3,84.77],[-98.59,86.02],[-99.88,86.81]],holes:[],passage:null},{id:"6265201UF1366N_part1",floors:1,ring:[[-172.64,36.25],[-173.11,35.51],[-169.89,33.43],[-169.4,34.22],[-169,34.82],[-168.79,35.13],[-172.04,37.22]],holes:[],passage:null},{id:"6265201UF1366N_part2",floors:2,ring:[[-192.99,63.15],[-194.53,60.39],[-193.6,59.81],[-187.27,56.03],[-185.6,58.87],[-191.9,62.63]],holes:[],passage:"Calle Elena, Dalí end"},{id:"6265201UF1366N_part3",floors:2,ring:[[-194.53,60.39],[-197.18,56.09],[-196.83,55.92],[-199.13,52.23],[-195.25,49.93],[-195.38,49.75],[-191.69,47.49],[-191.55,47.41],[-191.15,48.15],[-187.81,46.15],[-188.23,45.4],[-187.94,45.24],[-184.13,43.08],[-187.07,38.36],[-183.22,36.04],[-179.41,33.73],[-177.6,36.7],[-176.51,38.49],[-176.45,38.58],[-172.64,36.25],[-172.04,37.22],[-168.79,35.13],[-169,34.82],[-169.4,34.22],[-169.17,34.08],[-165.46,31.77],[-161.63,29.31],[-159.26,33.27],[-156.58,37.52],[-156.53,37.61],[-157.33,38.12],[-163.54,41.78],[-164.47,42.33],[-165.14,41.21],[-168.39,43.17],[-167.68,44.37],[-171.68,46.73],[-173.32,43.94],[-180.93,48.45],[-179.25,51.31],[-183.18,53.63],[-183.81,52.55],[-187.15,54.55],[-186.53,55.6],[-187.27,56.03],[-193.6,59.81]],holes:[],passage:null},{id:"6265201UF1366N_part4",floors:2,ring:[[-187.93,71.05],[-190.1,67.33],[-190.39,67.52],[-192.99,63.15],[-191.9,62.63],[-185.6,58.87],[-184.94,58.22],[-184.36,59.2],[-181.02,57.26],[-181.61,56.23],[-166.13,47.06],[-165.6,47.98],[-162.3,46.08],[-162.9,45.02],[-161.97,44.48],[-155.58,40.95],[-154.75,40.43],[-152.13,44.6],[-152.47,44.73],[-150.01,48.72],[-153.82,50.96],[-154.09,51.12],[-154.24,50.96],[-157.84,53.13],[-158.36,52.25],[-161.82,54.33],[-161.15,55.18],[-161.31,55.28],[-165.14,57.54],[-165.23,57.59],[-165.4,57.33],[-169.02,59.62],[-172.79,62],[-176.63,64.42],[-176.7,64.46],[-177.18,63.79],[-180.64,65.86],[-180.04,66.68],[-180.26,66.81],[-184.01,69.08],[-184.31,68.73]],holes:[],passage:null},{id:"6265201UF1366N_part5",floors:2,ring:[[-154.75,40.43],[-155.58,40.95],[-161.97,44.48],[-163.54,41.78],[-157.33,38.12],[-156.53,37.61],[-155.79,37.17],[-154.06,40]],holes:[],passage:"Calle Elena covered walkway"},{id:"6265201UF1366N_part6",floors:1,ring:[[-198.92,43.75],[-200.45,41.13],[-192.72,36.51],[-190.4,40.51],[-194.37,42.94],[-198.06,45.2]],holes:[],passage:null},{id:"6265401UF1366N_part1",floors:2,ring:[[-149.83,1.57],[-145.45,8.78],[-148.26,10.52],[-152.6,3.41],[-152.42,3.3]],holes:[],passage:"Walk-through from Isabel de Oyarzábal"},{id:"6265401UF1366N_part2",floors:2,ring:[[-129.62,41.86],[-130.19,40.92],[-134.08,34.22],[-131.27,32.56],[-127.46,39.35],[-126.97,40.16],[-126.58,40.93],[-129.28,42.44]],holes:[],passage:"Walk-through from Cervantes"},{id:"6265401UF1366N_part3",floors:2,ring:[[-155.95,26.52],[-151.46,23.88],[-151.61,23.59],[-153.87,19.79],[-154.74,20.31],[-156.79,16.88],[-156.05,16.44],[-160.67,8.75],[-160.33,8.53],[-156.64,6.31],[-156.86,5.97],[-152.6,3.41],[-148.26,10.52],[-147.74,11.38],[-148.62,11.92],[-148.87,12.01],[-146.88,15.38],[-146.85,15.43],[-145.6,14.67],[-143.29,18.53],[-145.97,20.14],[-141.37,27.89],[-138.75,26.26],[-136.42,30.22],[-137.44,30.77],[-135.57,34.24],[-134.47,33.56],[-134.08,34.22],[-130.19,40.92],[-129.62,41.86],[-134.03,44.46],[-134.28,44.04],[-137.87,46.22],[-140.03,42.67],[-140.39,42.89],[-142.91,38.77],[-141.97,38.22],[-143.96,34.8],[-144.59,35.22],[-147.05,31.37],[-151.55,34.27]],holes:[],passage:null},{id:"6265401UF1366N_part4",floors:2,ring:[[-126.97,40.16],[-127.46,39.35],[-131.27,32.56],[-131.68,31.87],[-130.78,31.34],[-132.73,28],[-133.78,28.62],[-143.05,13.03],[-141.98,12.41],[-143.91,9.16],[-144.87,9.74],[-145.45,8.78],[-149.83,1.57],[-148.06,.58],[-145.41,-.9],[-145.25,-.59],[-141.35,-2.94],[-139.3,.39],[-139.11,.69],[-138.97,.93],[-139.14,1.03],[-137,4.56],[-136.78,4.91],[-137.43,5.32],[-135.52,8.38],[-134.92,8.01],[-134.59,8.58],[-132.52,12.12],[-132.49,12.16],[-132.68,12.27],[-130.4,16.05],[-128.19,19.72],[-128.06,19.92],[-127.88,19.82],[-125.73,23.56],[-125.6,23.78],[-126.22,24.18],[-124.17,27.53],[-123.4,27.04],[-123.34,27.14],[-121.19,30.83],[-121.03,31.1],[-121.24,31.21],[-119.1,34.92],[-122.76,37.05],[-122.57,37.42],[-122.51,37.58]],holes:[],passage:null},{id:"6265501UF1366N_part2",floors:2,ring:[[-132.97,-5.39],[-136.36,-11.13],[-132.7,-13.42],[-134.36,-16.34],[-131.54,-17.88],[-133.19,-20.59],[-140.3,-32.27],[-142.01,-35.19],[-144.84,-33.38],[-146.63,-36.27],[-148.32,-39.21],[-144.18,-41.67],[-142.29,-42.74],[-138.9,-37.11],[-137.37,-38.05],[-133.86,-32.24],[-133.92,-32.2],[-132.35,-29.27],[-132.73,-29.06],[-131.04,-26.14],[-130.5,-26.45],[-127.05,-20.56],[-128.34,-19.74],[-129.68,-18.96],[-126.38,-13.15],[-126.98,-12.78],[-125.37,-9.89]],holes:[],passage:null},{id:"6265601UF1366N_part1",floors:2,ring:[[-145.09,70],[-147.61,65.7],[-147.27,65.52],[-149.7,61.55],[-145.77,59.2],[-145.67,59.35],[-142.18,57.24],[-141.95,57.1],[-141.76,57.55],[-138.13,55.46],[-138.48,54.88],[-138.42,54.85],[-134.68,52.65],[-134.61,52.81],[-130.74,50.47],[-126.97,48.19],[-127.04,48.07],[-123.18,45.76],[-123.07,45.7],[-122.65,46.47],[-122.54,46.4],[-119.28,44.44],[-119.83,43.5],[-119.62,43.38],[-115.88,41.28],[-115.74,41.2],[-115.62,41.36],[-114.83,40.86],[-115.15,40.37],[-113.29,39.26],[-113.1,39.76],[-111.98,39.14],[-109.84,42.91],[-109.49,42.67],[-106.94,47.03],[-107.8,47.54],[-106.22,50.3],[-105.31,49.72],[-102.73,54.14],[-103.01,54.29],[-100.85,57.98],[-101.83,58.54],[-101.51,59.12],[-103.46,60.19],[-103.79,59.65],[-104.53,60.1],[-104.34,60.4],[-104.47,60.47],[-108.29,62.7],[-108.35,62.74],[-108.74,61.91],[-112.26,63.95],[-111.74,64.76],[-112,64.92],[-115.74,67.12],[-113.21,71.25],[-112.95,71.66],[-113.42,71.94],[-113.18,72.36],[-115.25,73.56],[-115.48,73.18],[-118.11,74.79],[-117.91,75.14],[-119.97,76.32],[-120.14,76.02],[-120.6,76.29],[-123.35,71.79],[-127.16,74.08],[-130.65,76.13],[-134.32,78.26],[-134.17,78.5],[-138.19,80.85],[-140.57,76.91],[-140.88,77.08],[-143.41,72.68],[-142.5,72.17],[-144.11,69.4]],holes:[[[-122.73,63.91],[-121.33,63.04],[-121.51,62.74],[-119.68,61.56],[-119.44,61.94],[-118.99,61.66],[-120.65,58.91],[-116.79,56.54],[-116.23,57.47],[-112.75,55.36],[-113.28,54.48],[-112.55,54.04],[-114.16,51.32],[-114.9,51.77],[-115.5,50.77],[-118.86,52.83],[-118.22,53.87],[-133.69,63.23],[-134.43,62.02],[-138,64.32],[-137.43,65.21],[-138.15,65.67],[-136.37,68.51],[-135.63,68.04],[-135.03,68.99],[-131.55,66.81],[-132.1,65.91],[-128.25,63.47],[-126.51,66.24],[-125.95,65.89],[-126.17,65.53],[-124.36,64.38],[-124.13,64.76]]],passage:null},{id:"6265801UF1366N_part1",floors:0,ring:[[-155.42,75.07],[-155.85,75.36],[-157.9,72],[-157.34,71.66],[-156.57,71.21],[-154.62,74.59]],holes:[],passage:null},{id:"6265801UF1366N_part2",floors:1,ring:[[-174.44,86.39],[-175.2,86.86],[-177.27,83.4],[-176.6,83],[-175.59,82.38],[-173.56,85.85]],holes:[],passage:null},{id:"6265801UF1366N_part3",floors:1,ring:[[-162.99,105.49],[-163.85,106.02],[-165.93,102.49],[-165.15,102.08],[-164.33,101.64],[-162.32,105.07]],holes:[],passage:null},{id:"6265801UF1366N_part4",floors:1,ring:[[-170.31,68.49],[-169.68,69.4],[-172.48,71.07],[-172.97,70.18]],holes:[],passage:null},{id:"6265801UF1366N_part5",floors:2,ring:[[-158.63,113.26],[-160.91,109.26],[-160.7,109.13],[-160.74,109.06],[-162.8,105.8],[-162.99,105.49],[-162.32,105.07],[-164.33,101.64],[-165.15,102.08],[-165.28,101.86],[-165.96,100.7],[-167.38,98.31],[-169.75,94.32],[-172,90.51],[-174.35,86.56],[-174.44,86.39],[-173.56,85.85],[-175.59,82.38],[-176.6,83],[-176.7,82.83],[-178.83,79.26],[-178.91,79.11],[-178.53,78.95],[-180.81,75.29],[-177.11,73.1],[-177.34,72.8],[-172.97,70.18],[-172.48,71.07],[-169.68,69.4],[-170.31,68.49],[-165.96,65.93],[-165.77,66.31],[-162.15,64.15],[-159.99,67.85],[-159.69,67.67],[-157.54,71.32],[-157.34,71.66],[-157.9,72],[-155.85,75.36],[-155.42,75.07],[-155.22,75.41],[-153.1,79.02],[-148.99,76.56],[-148.47,76.23],[-146.2,80.04],[-143.9,83.92],[-148.43,86.72],[-146.12,90.6],[-146.7,90.97],[-144.69,94.37],[-144.14,94],[-141.9,97.81],[-141.74,97.69],[-140.28,100.15],[-139.37,101.67],[-143.4,104.02],[-143.21,104.28],[-147.49,106.94],[-150.18,108.52],[-154.55,111.13],[-154.68,110.9]],holes:[[[-153.46,100.43],[-151.86,99.56],[-152.25,98.85],[-151.31,98.32],[-153.25,94.86],[-154.4,95.52],[-156.7,91.48],[-154.02,89.94],[-158.51,82.11],[-161.21,83.81],[-163.61,79.97],[-162.45,79.24],[-164.56,75.84],[-165.51,76.43],[-166.08,75.51],[-168.87,77.26],[-168.4,78.01],[-169.32,78.57],[-167.18,82.08],[-166.24,81.51],[-156.96,97.01],[-157.94,97.59],[-156.27,100.49],[-155.9,101.12],[-154.97,100.58],[-154.67,101.1]]],passage:null},{id:"6266601UF1366N_part2",floors:2,ring:[[-189.36,-3.46],[-191.51,-6.98],[-191.16,-7.2],[-190.91,-7.34],[-190.93,-7.38],[-193.38,-11.25],[-189.39,-13.6],[-185.85,-15.68],[-185.54,-15.87],[-184.95,-14.86],[-181.6,-16.83],[-182.25,-17.86],[-178.25,-20.26],[-178.05,-19.91],[-170.43,-24.51],[-170.61,-24.84],[-166.94,-27.03],[-166.66,-27.2],[-166.22,-26.48],[-162.72,-28.49],[-163.3,-29.51],[-159.52,-31.76],[-159.28,-31.91],[-158.98,-31.49],[-155.61,-33.56],[-153.42,-29.85],[-152.94,-30.13],[-150.42,-25.89],[-151.47,-25.27],[-157.64,-21.46],[-158.58,-20.91],[-159.15,-21.88],[-162.28,-19.98],[-161.56,-18.84],[-177.15,-9.48],[-177.9,-10.68],[-181.14,-8.66],[-180.54,-7.69],[-181.42,-7.15],[-188.81,-2.56]],holes:[],passage:null},{id:"6266601UF1366N_part3",floors:2,ring:[[-186.66,.96],[-188.11,1.67],[-188.37,1.36],[-190.72,-2.57],[-189.36,-3.46],[-188.81,-2.56],[-181.42,-7.15],[-179.65,-4.28],[-187.03,.33]],holes:[],passage:"North row alley"},{id:"6266601UF1366N_part4",floors:2,ring:[[-186.66,.96],[-187.03,.33],[-179.65,-4.28],[-178.91,-4.72],[-178.31,-3.69],[-177.26,-4.32],[-174.93,-5.74],[-175.7,-6.94],[-171.78,-9.41],[-170.03,-6.58],[-162.59,-11.25],[-164.24,-13.89],[-160.17,-16.47],[-159.46,-15.32],[-156.19,-17.25],[-156.69,-18.12],[-155.95,-18.55],[-149.78,-22.53],[-148.82,-23.06],[-146.22,-18.65],[-146.49,-18.5],[-144.41,-14.89],[-144.33,-14.77],[-147.95,-12.66],[-147.77,-12.34],[-151.9,-10.02],[-152.26,-10.71],[-155.54,-8.87],[-155.04,-8.02],[-155.13,-7.97],[-155.35,-7.84],[-159.14,-5.68],[-156.41,-1.14],[-164.15,3.54],[-166.83,-.9],[-170.69,1.45],[-171.27,.53],[-174.66,2.51],[-174.06,3.53],[-181.78,8.14],[-184.11,4.2],[-184.52,4.45],[-185.96,2.1]],holes:[],passage:null},{id:"6266801UF1366N_part1",floors:2,ring:[[-109.77,18.16],[-115.65,21.81],[-118.45,17.28],[-118.05,17.03],[-118.8,15.74],[-116.24,14.23],[-119.57,8.82],[-122.15,10.28],[-122.83,9.1],[-123.1,9.26],[-125.79,4.63],[-120.04,1.16],[-118.33,3.98],[-115.31,2.25],[-113.74,4.95],[-112,7.91],[-110.35,10.73],[-108.59,13.73],[-111.42,15.42]],holes:[],passage:null},{id:"6266801UF1366N_part4",floors:1,ring:[[-120.04,1.16],[-120.71,-0],[-123.41,-4.64],[-118.61,-7.46],[-117.52,-5.54],[-118.26,-5.1],[-117.68,-4.09],[-118.72,-3.52],[-117.11,-.6],[-118.01,-.06]],holes:[],passage:null},{id:"6266801UF1366N_part8",floors:2,ring:[[-117.11,-.6],[-118.72,-3.52],[-117.68,-4.09],[-118.26,-5.1],[-117.52,-5.54],[-116.34,-6.26],[-115.81,-5.35],[-110.35,-8.61],[-110.9,-9.53],[-109.77,-10.21],[-108.86,-10.75],[-108.39,-9.82],[-107.19,-10.44],[-106.11,-8.53],[-105.56,-7.56],[-103.94,-4.71],[-106.78,-2.97],[-109.64,-1.21],[-111.3,-.2],[-112.44,.49],[-115.31,2.25],[-116.79,-.09]],holes:[],passage:null},{id:"6365201UF1366N_part11",floors:1,ring:[[-100.88,27.36],[-99.21,30.13],[-100.14,30.71],[-104.94,33.69],[-103.23,36.46],[-106.83,38.77],[-110.34,32.99]],holes:[],passage:null}],xh=[[-173.33,21.27],[-173.21,21.49],[-173.1,21.69],[-172.99,21.88],[-172.89,22.06],[-172.8,22.23],[-172.74,22.41],[-172.71,22.58],[-172.7,22.75],[-172.74,22.93],[-172.79,23.13],[-172.86,23.35],[-172.96,23.6],[-173.08,23.87],[-173.25,24.13],[-173.48,24.36],[-173.76,24.58],[-174.09,24.79],[-174.4,24.95],[-174.68,25.07],[-174.94,25.15],[-175.17,25.19],[-175.42,25.19],[-175.67,25.14],[-175.94,25.04],[-176.21,24.91],[-176.45,24.77],[-176.65,24.62],[-176.81,24.48],[-176.93,24.33],[-177.02,24.17],[-177.09,23.99],[-177.14,23.81],[-177.15,23.6],[-177.17,23.41],[-177.18,23.21],[-177.19,23.02],[-177.19,22.83],[-177.2,22.69],[-177.2,22.6],[-177.2,22.55],[-177.29,22.55],[-177.46,22.54],[-177.72,22.53],[-178.07,22.52],[-178.34,22.51],[-178.51,22.5],[-178.6,22.5],[-178.61,22.64],[-178.62,22.92],[-178.65,23.33],[-178.68,23.89],[-178.79,24.33],[-178.97,24.66],[-179.23,24.88],[-179.57,24.98],[-179.91,25.03],[-180.27,25.03],[-180.64,24.98],[-181.01,24.87],[-181.35,24.73],[-181.64,24.54],[-181.88,24.32],[-182.08,24.07],[-182.24,23.81],[-182.36,23.55],[-182.44,23.29],[-182.48,23.04],[-182.5,22.78],[-182.49,22.51],[-182.46,22.24],[-182.4,21.98],[-182.29,21.68],[-182.11,21.37],[-181.88,21.03],[-181.58,20.66],[-181.31,20.34],[-181.07,20.07],[-180.85,19.83],[-180.67,19.64],[-180.51,19.47],[-180.4,19.31],[-180.33,19.18],[-180.29,19.06],[-180.27,18.94],[-180.27,18.8],[-180.27,18.65],[-180.3,18.48],[-180.31,18.35],[-180.33,18.24],[-180.34,18.15],[-180.34,18.09],[-180.25,18],[-180.07,17.89],[-179.8,17.74],[-179.44,17.57],[-179.14,17.47],[-178.9,17.43],[-178.74,17.47],[-178.63,17.58],[-178.52,17.67],[-178.41,17.73],[-178.28,17.78],[-178.15,17.8],[-178.03,17.81],[-177.92,17.81],[-177.81,17.78],[-177.72,17.75],[-177.65,17.69],[-177.6,17.62],[-177.56,17.54],[-177.53,17.44],[-177.49,17.31],[-177.42,17.15],[-177.33,16.96],[-177.22,16.75],[-177.11,16.55],[-176.99,16.37],[-176.88,16.22],[-176.77,16.08],[-176.64,15.95],[-176.5,15.82],[-176.34,15.7],[-176.16,15.57],[-175.98,15.46],[-175.79,15.37],[-175.6,15.28],[-175.39,15.21],[-175.18,15.16],[-174.97,15.14],[-174.74,15.14],[-174.51,15.18],[-174.29,15.22],[-174.08,15.27],[-173.88,15.33],[-173.69,15.41],[-173.52,15.48],[-173.38,15.56],[-173.25,15.64],[-173.14,15.71],[-173.03,15.78],[-172.9,15.83],[-172.77,15.88],[-172.63,15.9],[-172.52,15.95],[-172.43,16],[-172.38,16.06],[-172.34,16.14],[-172.32,16.21],[-172.31,16.29],[-172.3,16.36],[-172.31,16.44],[-172.31,16.49],[-172.31,16.53],[-172.31,16.55],[-172.34,16.58],[-172.39,16.63],[-172.48,16.72],[-172.59,16.83],[-172.68,16.92],[-172.73,16.97],[-172.76,17],[-172.87,17.2],[-173.09,17.59],[-173.43,18.17],[-173.87,18.96],[-174.21,19.54],[-174.43,19.93],[-174.54,20.13],[-174.53,20.14],[-174.52,20.17],[-174.5,20.2],[-174.46,20.25],[-174.4,20.3],[-174.31,20.35],[-174.19,20.4],[-174.03,20.45],[-173.9,20.51],[-173.78,20.59],[-173.69,20.68],[-173.62,20.79],[-173.53,20.92],[-173.44,21.08]],Cr=e=>fl.find(o=>o.id===e),Ae=Cr("north-pool-gateway-patio"),on=Cr("north-pool-gateway-planter"),rs=Cr("north-pool-gateway-west-bed"),to=Ae.rise,ui=Ae.face.thickness,Tc=e=>(e.face.height??e.rise)+e.face.coping.height,l1=Qc.surfaces.find(e=>e.id==="north-pool-patio-front-paving").outline,Ra=e=>vo(e.outline)>0?1:-1,h1=(e,o)=>Sr(e,o),nn=dl(Ae)[0],tn=V0(nn.foot,nn.up),qn={r:.14,across:nn.width/2+.14,front:-.06,back:nn.run+.05},Ya=Ae.insetSteps[0],Hn=h1(Ae,Ya.edge),un={...Ya,run:(Ya.risers-1)*Ya.tread,width:Hn.length},q1=V0([(Hn.a[0]+Hn.b[0])/2-Hn.n[0]*un.run,(Hn.a[1]+Hn.b[1])/2-Hn.n[1]*un.run],Hn.n);function b2(e){const o=[];let t=-2;for(const n of[...e.planting.edges].sort((s,a)=>s-a)){const s=h1(e,n);n!==t+1&&o.push([s.a]),o[o.length-1].push(s.b),t=n}return o}function Xa(e,o){const t=n=>{const[s,a]=e[n],[c,h]=e[n+1],i=Math.hypot(c-s,h-a);return[-(h-a)/i,(c-s)/i]};return e.map(([n,s],a)=>{const c=t(Math.max(0,a-1)),h=t(Math.min(e.length-2,a)),i=[c[0]+h[0],c[1]+h[1]],u=o*2/Math.max(i[0]**2+i[1]**2,.8);return[n+i[0]*u,s+i[1]*u]})}const y2=b2(Ae).map(e=>{const{inset:o,depth:t}=Ae.planting,n=Ra(Ae),s=.1,a=(u,m)=>{const w=Math.hypot(m[0]-u[0],m[1]-u[1]);return[u[0]+(m[0]-u[0])*s/w,u[1]+(m[1]-u[1])*s/w]},c=e[e.length-1];Math.hypot(c[0]-rs.outline[0][0],c[1]-rs.outline[0][1])<.002&&(e=[...e,rs.outline[1]]);const h=e.length,i=[a(e[0],e[1]),...e.slice(1,-1),a(e[h-1],e[h-2])];return[...Xa(i,n*(o-t/2)),...Xa(i,n*(o+t/2)).reverse()]}),hr=cc.furniture.filter(e=>e.id.startsWith("station-")),v1=cc.climbers.find(e=>e.id==="gateway-patio-climber"),s1=.14,ia={length:1.8,width:.9},bh=cc.frontDoors.filter(e=>e.id.startsWith("gateway-patio-door")),Y1=$l.walls.filter(e=>e.building==="6265201UF1366N_part3").map(e=>{const o=wa.find(c=>c.id===e.building).ring,t=o[e.edge],n=o[(e.edge+1)%o.length],s=V0(t,[n[0]-t[0],n[1]-t[1]]),a=Math.hypot(n[0]-t[0],n[1]-t[1]);return{p:t,q:n,frame:s,length:a,windows:e.parts.map(c=>({at:c.along,width:c.width??.95})),door:bh.find(c=>{const[h,i]=w0(s,...c.at);return Math.abs(i)<.1&&h>0&&h<a})}}),yh=Ae.edges.flatMap((e,o)=>e.kind==="house"?[h1(Ae,o)]:[]),M2=(e,o)=>yh.some(t=>ds(...e,...t.a,...t.b)<.05&&ds(...o,...t.a,...t.b)<.05),g1=[...Ae.outline,...on.outline,...rs.outline,...l1].reduce((e,[o,t])=>[Math.min(e[0],o),Math.min(e[1],t),Math.max(e[2],o),Math.max(e[3],t)],[1/0,1/0,-1/0,-1/0]),Lr=(e,o)=>e>g1[0]-.5&&e<g1[2]+.5&&o>g1[1]-.5&&o<g1[3]+.5,pi=Math.min(...l1.map(e=>e[0]))-.3,mi=(e,o)=>Lr(e,o)&&(be(e,o,Ae.outline)||be(e,o,on.outline)||be(e,o,rs.outline)||be(e,o,l1)),k2=(e,o)=>{const[t,n]=w0(q1,e,o);return t>=0&&t<un.run&&Math.abs(n)<=un.width/2?t:void 0};function Mh(e,o){if(!Lr(e,o))return;const t=k2(e,o);if(t!==void 0)return to*(Math.floor(t/un.tread)+1)/un.risers;if(!be(e,o,Ae.outline))return;const[n,s]=w0(tn,e,o);if(n>=0&&n<nn.run&&Math.abs(s)<=nn.width/2)return nn.riser*(Math.floor(n/nn.stair.tread+1e-9)+1);for(const{frame:a,door:c}of Y1)if(c!=null&&c.step){const[h,i]=w0(a,e,o),[u]=w0(a,...c.at);if(i>-.36-s1&&Math.abs(h-u)<c.width/2+.1)return to+c.step}return to}const Jn=.2,kh=Ae.edges.flatMap((e,o)=>{if(e.open||o===Ae.openings[0].edge||o===Ya.edge)return[];const{a:t,b:n,n:s}=h1(Ae,o),a=e.kind==="house"?0:ui/2;return[{a:[t[0]+s[0]*a,t[1]+s[1]*a],b:[n[0]+s[0]*a,n[1]+s[1]*a],r:(e.kind==="house"?.14+s1:ui/2)+Jn}]}),zh={a:nt(tn,qn.front+qn.r,qn.across),b:nt(tn,qn.back,qn.across),r:qn.r+Jn},Sh=[...kh,zh],Ec=(e,o,t,n)=>be(e,o,t)||t.some((s,a)=>ds(e,o,...s,...t[(a+1)%t.length])<n);function Ph(e,o){if(!Lr(e,o))return;const t=be(e,o,Ae.outline)||k2(e,o)!==void 0;if(Ec(e,o,rs.outline,Jn)||Ec(e,o,on.outline,Jn)||Sh.some(n=>ds(e,o,...n.a,...n.b)<n.r))return!1;if(!t)return Ih(e,o)?!0:void 0;if(y2.some(n=>Ec(e,o,n,Jn-.05)))return!1;for(const n of hr){const[s,a]=w0(V0(n.at,z2(n.turn??0)),e,o);if(n.kind==="dining-set"){if(Math.abs(s)<ia.length/2+.1+Jn&&Math.abs(a)<ia.width/2+.6+Jn)return!1}else if(Math.hypot(s,a)<.28+Jn)return!1}return!0}const z2=e=>[Math.cos(e*Math.PI/180),-Math.sin(e*Math.PI/180)],vi=h1(on,35),Ih=(e,o)=>be(e,o,l1)&&ds(e,o,...vi.a,...vi.b)>1.2,Dn=.5,ws=6.19;function Ah(e,o){const t=[],n=([G,q],R)=>[G,R,q],s=(G,q,R)=>n(nt(e,G,q),R),a=(G,q,R)=>n(nt(o,G,q),R),c=zn.steps.width/2,h=zn.steps.risers[0],i=zn.steps.end,u=oa.planter.ring,m=u.reduce((G,q,R)=>q[1]>u[G][1]?R:G,0),w=u.slice(m+1).map(G=>n(G,0)),d=w[0],r=w[w.length-1],f=s(h,-c,0),l=s(i,-c,Dn),b=s(ws,-c,Dn),g=s(ws,c,Dn),x=a(ce.end,ce.across[1],Dn),v=a(ce.end,1.05,Dn),M=[-139.4,Dn,99.8],z=[-141.1,0,99.8],k=s(ws+1.6,-c,0),p=(G,q,R,D)=>t.push([G,q,R],[G,R,D]);p(f,l,M,r);for(let G=1;G<w.length;G++)t.push([w[G],M,w[G-1]]);t.push([d,M,v]),p(l,b,z,M),t.push([b,k,z],[z,v,M]);const y=n(Sn(Ce,-1),ge(Ce)),S=34.18,P=n(Sn(S,-1),ge(S)),T=n(Sn(S,-1.45),0);t.push([z,y,v],[z,T,y],[y,T,P]),p(d,v,x,a(.62,ce.across[1],0));const E=s(i,c,Dn),A=s(ws,1.6,0);p(l,E,g,b),p(b,g,s(ws+1.6,c,0),k),p(E,g,A,s(h,c,0)),t.push([g,A,s(ws+1.6,c,0)]);const _=t.map(([G,q,R])=>{const D=q[0]-G[0],j=q[2]-G[2],W=R[0]-G[0],C=R[2]-G[2],B=D*C-j*W,O=q[1]-G[1],F=R[1]-G[1],V=(j*F-O*C)/B,U=(O*W-D*F)/B,$=Math.hypot(V,1,U),H=[V/$,1/$,U/$];return{a:G,b:q,c:R,dx:D,dz:j,ex:W,ez:C,det:B,normal:H}});return{height(G,q){if(!(G<-146||G>-135||q<87||q>102))for(const{a:R,b:D,c:j,dx:W,dz:C,ex:B,ez:O,det:F}of _){const V=((G-R[0])*O-(q-R[2])*B)/F,U=((q-R[2])*W-(G-R[0])*C)/F;if(V>=-1e-8&&U>=-1e-8&&V+U<=1+1e-8)return(1-V-U)*R[1]+V*D[1]+U*j[1]}},draw(G){for(const{a:q,b:R,c:D,det:j,normal:W}of _){const C=B=>G.vertex(B,W,B[0],B[2]);G.tri(C(q),C(j<0?R:D),C(j<0?D:R))}}}}const _h=[[-176.54,13.03],[-176.36,12.97],[-176.17,12.92],[-175.98,12.88],[-175.79,12.84],[-175.6,12.82],[-175.4,12.8],[-175.21,12.79],[-175.01,12.79],[-174.81,12.8],[-174.61,12.81],[-174.42,12.83],[-174.22,12.86],[-174.03,12.9],[-173.83,12.95],[-173.64,13],[-173.45,13.05],[-173.26,13.12],[-173.07,13.18],[-172.88,13.26],[-172.69,13.33],[-172.5,13.41],[-172.31,13.5],[-172.13,13.58],[-171.94,13.68],[-171.76,13.78],[-171.58,13.88],[-171.41,13.99],[-171.24,14.11],[-171.07,14.24],[-170.92,14.38],[-170.77,14.53],[-170.63,14.69],[-170.51,14.85],[-170.39,15.03],[-170.29,15.21],[-170.2,15.4],[-170.12,15.6],[-170.06,15.8],[-170.01,16],[-169.98,16.21],[-169.95,16.43],[-169.94,16.64],[-169.95,16.86],[-169.97,17.08],[-170,17.3],[-170.05,17.51],[-170.1,17.73],[-170.16,17.93],[-170.23,18.14],[-170.29,18.33],[-170.36,18.52],[-170.41,18.7],[-170.46,18.88],[-170.5,19.05],[-170.52,19.21],[-170.55,19.38],[-170.56,19.54],[-170.56,19.69],[-170.56,19.85],[-170.55,20.01],[-170.53,20.16],[-170.51,20.32],[-170.49,20.48],[-170.46,20.65],[-170.43,20.81],[-170.4,20.98],[-170.38,21.15],[-170.35,21.32],[-170.33,21.5],[-170.32,21.67],[-170.31,21.85],[-170.31,22.03],[-170.31,22.21],[-170.33,22.39],[-170.35,22.57],[-170.38,22.75],[-170.41,22.93],[-170.46,23.11],[-170.51,23.28],[-170.57,23.45],[-170.64,23.63],[-170.71,23.79],[-170.79,23.96],[-170.88,24.12],[-170.97,24.28],[-171.07,24.44],[-171.18,24.59],[-171.29,24.73],[-171.41,24.88],[-171.53,25.02],[-171.66,25.15],[-171.8,25.28],[-171.94,25.4],[-172.08,25.52],[-172.23,25.63],[-172.38,25.73],[-172.54,25.83],[-172.7,25.92],[-172.86,26.01],[-173.03,26.09],[-173.2,26.17],[-173.37,26.24],[-173.54,26.3],[-173.71,26.36],[-173.89,26.41],[-174.07,26.45],[-174.25,26.49],[-174.43,26.51],[-174.61,26.53],[-174.79,26.54],[-174.97,26.54],[-175.16,26.53],[-175.34,26.51],[-175.52,26.49],[-175.69,26.45],[-175.87,26.41],[-176.04,26.36],[-176.21,26.31],[-176.38,26.26],[-176.54,26.2],[-176.7,26.15],[-176.86,26.1],[-177.02,26.05],[-177.17,26.01],[-177.33,25.98],[-177.48,25.95],[-177.64,25.94],[-177.8,25.93],[-177.96,25.93],[-178.13,25.94],[-178.31,25.96],[-178.49,25.99],[-178.67,26.02],[-178.87,26.06],[-179.07,26.1],[-179.27,26.14],[-179.48,26.17],[-179.7,26.2],[-179.91,26.21],[-180.13,26.22],[-180.35,26.21],[-180.56,26.19],[-180.77,26.16],[-180.98,26.12],[-181.19,26.07],[-181.4,26],[-181.59,25.92],[-181.79,25.83],[-181.98,25.73],[-182.16,25.62],[-182.33,25.5],[-182.5,25.37],[-182.65,25.23],[-182.8,25.08],[-182.94,24.92],[-183.07,24.75],[-183.19,24.58],[-183.3,24.39],[-183.4,24.21],[-183.49,24.02],[-183.56,23.82],[-183.63,23.62],[-183.68,23.41],[-183.73,23.21],[-183.76,23],[-183.78,22.78],[-183.79,22.57],[-183.78,22.36],[-183.77,22.15],[-183.74,21.94],[-183.71,21.73],[-183.66,21.52],[-183.6,21.31],[-183.53,21.11],[-183.46,20.92],[-183.38,20.73],[-183.29,20.54],[-183.21,20.36],[-183.12,20.18],[-183.03,20.01],[-182.94,19.84],[-182.86,19.68],[-182.78,19.52],[-182.7,19.36],[-182.63,19.2],[-182.57,19.05],[-182.51,18.9],[-182.45,18.75],[-182.4,18.6],[-182.35,18.45],[-182.31,18.3],[-182.27,18.15],[-182.22,17.99],[-182.18,17.84],[-182.14,17.69],[-182.09,17.54],[-182.04,17.39],[-181.98,17.24],[-181.92,17.09],[-181.85,16.94],[-181.78,16.8],[-181.7,16.66],[-181.61,16.53],[-181.51,16.4],[-181.41,16.27],[-181.3,16.15],[-181.19,16.03],[-181.08,15.92],[-180.96,15.82],[-180.83,15.71],[-180.71,15.62],[-180.58,15.52],[-180.45,15.43],[-180.32,15.34],[-180.19,15.26],[-180.05,15.17],[-179.92,15.09],[-179.79,15.01],[-179.65,14.93],[-179.52,14.85],[-179.39,14.76],[-179.26,14.68],[-179.13,14.59],[-178.99,14.5],[-178.86,14.41],[-178.73,14.32],[-178.59,14.22],[-178.46,14.12],[-178.32,14.02],[-178.17,13.92],[-178.03,13.82],[-177.88,13.71],[-177.73,13.61],[-177.57,13.52],[-177.41,13.42],[-177.24,13.33],[-177.07,13.25],[-176.9,13.17],[-176.72,13.1]],Gh=[[-126.24,92.48],[-126.1,92.6],[-125.98,92.71],[-125.89,92.8],[-125.83,92.88],[-125.78,92.93],[-125.74,92.99],[-125.7,93.05],[-125.66,93.11],[-125.62,93.16],[-125.58,93.22],[-125.55,93.28],[-125.52,93.35],[-125.5,93.41],[-125.47,93.48],[-125.45,93.55],[-125.43,93.62],[-125.4,93.69],[-125.38,93.75],[-125.37,93.82],[-125.35,93.89],[-125.34,93.97],[-125.34,94.03],[-125.33,94.1],[-125.33,94.17],[-125.33,94.24],[-125.33,94.32],[-125.34,94.39],[-125.34,94.46],[-125.35,94.53],[-125.36,94.6],[-125.38,94.67],[-125.39,94.74],[-125.42,94.81],[-125.44,94.88],[-125.46,94.94],[-125.49,95.01],[-125.51,95.07],[-125.54,95.14],[-125.57,95.2],[-125.61,95.26],[-125.64,95.32],[-125.68,95.38],[-125.72,95.44],[-125.76,95.49],[-125.81,95.55],[-125.86,95.6],[-125.91,95.66],[-125.97,95.72],[-126.04,95.78],[-126.11,95.84],[-126.18,95.89],[-126.25,95.94],[-126.31,95.98],[-126.39,96.02],[-126.46,96.06],[-126.54,96.1],[-126.62,96.14],[-126.7,96.17],[-126.78,96.2],[-126.87,96.23],[-126.95,96.25],[-127.04,96.27],[-127.12,96.29],[-127.2,96.3],[-127.29,96.31],[-127.37,96.31],[-127.45,96.31],[-127.54,96.31],[-127.63,96.31],[-127.72,96.3],[-127.8,96.29],[-127.89,96.28],[-127.98,96.26],[-128.06,96.24],[-128.15,96.22],[-128.23,96.19],[-128.31,96.17],[-128.39,96.13],[-128.47,96.09],[-128.54,96.05],[-128.62,96.01],[-128.69,95.96],[-128.76,95.91],[-128.83,95.86],[-128.9,95.81],[-128.96,95.75],[-129.03,95.69],[-129.09,95.63],[-129.14,95.57],[-129.21,95.47],[-129.28,95.35],[-129.36,95.21],[-129.45,95.03],[-129.52,94.85],[-129.57,94.66],[-129.61,94.45],[-129.64,94.25],[-129.65,94.07],[-129.67,93.93],[-129.68,93.83],[-129.68,93.76],[-129.79,93.69],[-130.01,93.61],[-130.32,93.53],[-130.75,93.43],[-131.07,93.37],[-131.31,93.33],[-131.45,93.31],[-131.49,93.31],[-131.54,93.32],[-131.58,93.33],[-131.62,93.34],[-131.67,93.34],[-131.71,93.35],[-131.75,93.37],[-131.79,93.38],[-131.84,93.39],[-131.88,93.4],[-131.92,93.41],[-131.96,93.42],[-132,93.43],[-132.04,93.45],[-132.08,93.46],[-132.12,93.48],[-132.16,93.5],[-132.2,93.52],[-132.24,93.54],[-132.28,93.56],[-132.32,93.57],[-132.36,93.59],[-132.4,93.61],[-132.43,93.64],[-132.47,93.66],[-132.5,93.69],[-132.54,93.71],[-132.57,93.74],[-132.61,93.77],[-132.64,93.8],[-132.68,93.82],[-132.71,93.85],[-132.74,93.88],[-132.77,93.91],[-132.8,93.94],[-132.83,93.97],[-132.87,94],[-132.89,94.03],[-132.92,94.06],[-132.95,94.09],[-132.97,94.13],[-133,94.17],[-133.04,94.21],[-133.09,94.25],[-133.14,94.29],[-133.21,94.31],[-133.29,94.31],[-133.38,94.29],[-133.5,94.24],[-133.59,94.19],[-133.68,94.13],[-133.75,94.08],[-133.82,94.01],[-133.88,93.95],[-133.93,93.89],[-133.99,93.82],[-134.03,93.75],[-134.08,93.68],[-134.13,93.61],[-134.18,93.53],[-134.22,93.46],[-134.26,93.38],[-134.31,93.3],[-134.34,93.22],[-134.38,93.14],[-134.41,93.06],[-134.44,92.98],[-134.46,92.89],[-134.48,92.81],[-134.5,92.72],[-134.52,92.64],[-134.53,92.55],[-134.55,92.47],[-134.56,92.38],[-134.57,92.3],[-134.57,92.21],[-134.58,92.12],[-134.58,92.03],[-134.57,91.95],[-134.57,91.86],[-134.56,91.78],[-134.55,91.69],[-134.54,91.61],[-134.52,91.52],[-134.5,91.44],[-134.48,91.35],[-134.45,91.27],[-134.43,91.18],[-134.4,91.1],[-134.37,91.01],[-134.34,90.93],[-134.3,90.85],[-134.27,90.78],[-134.23,90.7],[-134.19,90.63],[-134.14,90.56],[-134.1,90.5],[-134.05,90.43],[-134,90.37],[-133.96,90.31],[-133.91,90.24],[-133.85,90.18],[-133.8,90.12],[-133.74,90.07],[-133.69,90.01],[-133.63,89.96],[-133.57,89.91],[-133.51,89.86],[-133.44,89.82],[-133.38,89.77],[-133.31,89.73],[-133.24,89.69],[-133.17,89.64],[-133.1,89.6],[-133.03,89.57],[-132.96,89.53],[-132.88,89.5],[-132.81,89.48],[-132.73,89.45],[-132.66,89.42],[-132.59,89.4],[-132.51,89.37],[-132.44,89.35],[-132.36,89.33],[-132.29,89.32],[-132.21,89.3],[-132.13,89.29],[-132.05,89.28],[-131.97,89.28],[-131.89,89.27],[-131.81,89.27],[-131.73,89.27],[-131.65,89.28],[-131.57,89.28],[-131.49,89.29],[-131.41,89.3],[-131.33,89.31],[-131.22,89.31],[-131.09,89.3],[-130.92,89.28],[-130.73,89.25],[-130.56,89.21],[-130.42,89.16],[-130.31,89.09],[-130.22,89],[-130.14,88.91],[-130.08,88.8],[-130.03,88.69],[-129.99,88.55],[-129.95,88.41],[-129.9,88.24],[-129.85,88.06],[-129.78,87.87],[-129.71,87.7],[-129.63,87.56],[-129.54,87.45],[-129.45,87.38],[-129.35,87.32],[-129.25,87.29],[-129.15,87.28],[-129.04,87.28],[-128.92,87.31],[-128.77,87.34],[-128.6,87.39],[-128.4,87.45],[-128.19,87.49],[-127.98,87.52],[-127.74,87.52],[-127.5,87.51],[-127.16,87.49],[-126.75,87.46],[-126.24,87.43],[-125.64,87.38],[-125.17,87.35],[-124.83,87.34],[-124.62,87.33],[-124.53,87.34],[-124.44,87.35],[-124.36,87.36],[-124.27,87.38],[-124.18,87.4],[-124.09,87.42],[-124.01,87.45],[-123.92,87.48],[-123.84,87.52],[-123.75,87.56],[-123.67,87.6],[-123.59,87.64],[-123.52,87.69],[-123.44,87.74],[-123.37,87.79],[-123.3,87.85],[-123.23,87.9],[-123.17,87.96],[-123.1,88.03],[-123.04,88.09],[-122.98,88.16],[-122.92,88.23],[-122.87,88.3],[-122.81,88.38],[-122.76,88.45],[-122.72,88.53],[-122.68,88.61],[-122.64,88.69],[-122.61,88.78],[-122.58,88.86],[-122.55,88.95],[-122.52,89.04],[-122.5,89.13],[-122.48,89.22],[-122.46,89.31],[-122.45,89.4],[-122.44,89.49],[-122.44,89.57],[-122.43,89.66],[-122.43,89.75],[-122.44,89.84],[-122.46,89.96],[-122.51,90.1],[-122.59,90.28],[-122.69,90.49],[-122.79,90.67],[-122.91,90.84],[-123.02,90.98],[-123.14,91.1],[-123.24,91.2],[-123.32,91.27],[-123.38,91.32],[-123.42,91.34],[-123.46,91.37],[-123.5,91.39],[-123.54,91.41],[-123.59,91.44],[-123.63,91.46],[-123.67,91.48],[-123.71,91.5],[-123.76,91.51],[-123.8,91.53],[-123.84,91.55],[-123.89,91.56],[-123.93,91.58],[-123.98,91.59],[-124.02,91.6],[-124.07,91.61],[-124.12,91.62],[-124.17,91.63],[-124.21,91.64],[-124.26,91.64],[-124.31,91.65],[-124.36,91.65],[-124.4,91.65],[-124.45,91.65],[-124.49,91.66],[-124.54,91.66],[-124.58,91.66],[-124.63,91.66],[-124.68,91.65],[-124.73,91.65],[-124.77,91.65],[-124.82,91.64],[-124.87,91.64],[-124.92,91.63],[-124.96,91.62],[-125.01,91.61],[-125.05,91.6],[-125.1,91.59],[-125.14,91.57],[-125.18,91.55],[-125.23,91.54],[-125.29,91.51],[-125.37,91.46],[-125.47,91.41],[-125.58,91.34],[-125.72,91.36],[-125.86,91.45],[-126.02,91.63],[-126.19,91.9],[-126.29,92.12],[-126.3,92.32]],Fr=[[-128.57,85.48],[-128.4,85.47],[-128.23,85.47],[-128.06,85.47],[-127.89,85.47],[-127.72,85.47],[-127.55,85.47],[-127.37,85.47],[-127.19,85.46],[-127.01,85.46],[-126.83,85.45],[-126.64,85.44],[-126.45,85.43],[-126.26,85.42],[-126.06,85.41],[-125.86,85.39],[-125.65,85.38],[-125.44,85.38],[-125.22,85.38],[-125,85.38],[-124.78,85.39],[-124.56,85.41],[-124.34,85.44],[-124.12,85.48],[-123.9,85.52],[-123.69,85.58],[-123.47,85.66],[-123.27,85.74],[-123.06,85.83],[-122.86,85.94],[-122.67,86.05],[-122.49,86.18],[-122.31,86.31],[-122.14,86.46],[-121.97,86.61],[-121.82,86.77],[-121.67,86.94],[-121.54,87.12],[-121.41,87.3],[-121.3,87.49],[-121.19,87.69],[-121.09,87.89],[-121.01,88.1],[-120.94,88.31],[-120.88,88.53],[-120.83,88.75],[-120.8,88.97],[-120.78,89.19],[-120.77,89.42],[-120.78,89.64],[-120.8,89.87],[-120.83,90.1],[-120.88,90.32],[-120.95,90.54],[-121.03,90.76],[-121.12,90.97],[-121.22,91.18],[-121.33,91.38],[-121.46,91.58],[-121.59,91.77],[-121.73,91.95],[-121.87,92.13],[-122.02,92.3],[-122.17,92.46],[-122.31,92.61],[-122.45,92.76],[-122.59,92.9],[-122.71,93.04],[-122.82,93.17],[-122.92,93.31],[-123.01,93.44],[-123.1,93.57],[-123.17,93.71],[-123.24,93.84],[-123.29,93.98],[-123.35,94.12],[-123.4,94.26],[-123.44,94.4],[-123.49,94.54],[-123.53,94.69],[-123.57,94.84],[-123.62,94.99],[-123.67,95.14],[-123.72,95.29],[-123.78,95.44],[-123.84,95.58],[-123.91,95.73],[-123.98,95.87],[-124.06,96.01],[-124.15,96.15],[-124.24,96.28],[-124.34,96.41],[-124.45,96.54],[-124.56,96.66],[-124.67,96.77],[-124.79,96.88],[-124.92,96.99],[-125.04,97.09],[-125.18,97.18],[-125.31,97.27],[-125.45,97.35],[-125.6,97.43],[-125.75,97.5],[-125.89,97.57],[-126.05,97.62],[-126.2,97.68],[-126.36,97.72],[-126.52,97.76],[-126.67,97.79],[-126.83,97.82],[-127,97.84],[-127.16,97.85],[-127.32,97.85],[-127.48,97.85],[-127.64,97.84],[-127.8,97.82],[-127.96,97.8],[-128.11,97.77],[-128.27,97.73],[-128.42,97.69],[-128.57,97.63],[-128.72,97.58],[-128.86,97.51],[-129,97.45],[-129.14,97.37],[-129.27,97.29],[-129.4,97.2],[-129.53,97.11],[-129.65,97.02],[-129.76,96.92],[-129.87,96.82],[-129.98,96.71],[-130.08,96.6],[-130.18,96.5],[-130.28,96.39],[-130.37,96.29],[-130.46,96.18],[-130.54,96.09],[-130.63,95.99],[-130.72,95.9],[-130.8,95.82],[-130.89,95.74],[-130.98,95.67],[-131.08,95.6],[-131.18,95.54],[-131.28,95.48],[-131.39,95.44],[-131.51,95.4],[-131.65,95.37],[-131.79,95.35],[-131.96,95.34],[-132.14,95.34],[-132.35,95.36],[-132.58,95.38],[-132.83,95.4],[-133.07,95.41],[-133.31,95.4],[-133.54,95.37],[-133.76,95.32],[-133.96,95.25],[-134.15,95.17],[-134.33,95.08],[-134.5,94.97],[-134.66,94.85],[-134.81,94.73],[-134.95,94.59],[-135.08,94.45],[-135.2,94.3],[-135.31,94.14],[-135.42,93.98],[-135.52,93.81],[-135.61,93.64],[-135.69,93.47],[-135.76,93.28],[-135.82,93.1],[-135.88,92.91],[-135.92,92.73],[-135.96,92.53],[-135.99,92.34],[-136,92.15],[-136.01,91.95],[-136.01,91.76],[-136,91.56],[-135.98,91.37],[-135.96,91.18],[-135.92,90.99],[-135.87,90.8],[-135.82,90.61],[-135.76,90.43],[-135.68,90.25],[-135.61,90.07],[-135.52,89.89],[-135.43,89.73],[-135.32,89.56],[-135.22,89.4],[-135.1,89.25],[-134.98,89.1],[-134.85,88.96],[-134.71,88.82],[-134.57,88.69],[-134.43,88.57],[-134.28,88.45],[-134.13,88.35],[-133.97,88.24],[-133.81,88.15],[-133.65,88.06],[-133.48,87.97],[-133.32,87.9],[-133.16,87.82],[-133,87.75],[-132.84,87.68],[-132.69,87.62],[-132.54,87.55],[-132.39,87.48],[-132.25,87.41],[-132.11,87.34],[-131.98,87.26],[-131.85,87.18],[-131.73,87.09],[-131.61,87],[-131.49,86.9],[-131.37,86.8],[-131.25,86.7],[-131.13,86.59],[-131.01,86.48],[-130.88,86.37],[-130.76,86.26],[-130.62,86.16],[-130.49,86.06],[-130.35,85.96],[-130.2,85.88],[-130.05,85.8],[-129.9,85.73],[-129.74,85.67],[-129.58,85.62],[-129.41,85.57],[-129.25,85.54],[-129.08,85.51],[-128.91,85.5],[-128.74,85.48]],Th=xh;function gi(e){const[o,t,n,s]=Er(e);return(a,c,h=0)=>{if(a<o-h||a>n+h||c<t-h||c>s+h)return!1;if(be(a,c,e))return!0;if(h>0){for(let i=0,u=e.length-1;i<e.length;u=i++)if(ds(a,c,...e[u],...e[i])<h)return!0}return!1}}function S2(e){const o=e.water,t=us.area(o.map(([s,a])=>new De(s,a)));if(!Number.isFinite(t)||!t||o.some(([s,a],c)=>{const[h,i]=o[(c+1)%o.length],[u,m]=o[(c+2)%o.length];return h===s&&i===a||u===s&&m===a}))throw Error("Invalid water outline: "+e.id);const n=t<0?[...o].reverse():o;return{...e,water:n,wet:gi(n),apron:gi(e.deck)}}const qs=S2({id:"north",centre:[-176.66,20.09],water:Th,deck:_h,depths:[1.78,.9],ladders:[[[-178.11,23.3],[-177.61,23.28],[-177.88,22.37]],[[-172.45,17.46],[-172,17.43],[-172.72,16.35]]],steps:{start:[-179.26,17.59],forward:[.44,.898]},rings:[[-181.36,16],[-170.94,16.86],[-178.35,24.68]]}),uc=S2({id:"middle",centre:[-128.57,91.95],water:Gh,deck:Fr,depths:[1.78,.9],ladders:[[[-134.86,92.71],[-134.94,92.21],[-134.17,92.55]]],steps:{start:[-125.17,87.38],forward:[.25,.968],bend:[-124.56,89.45]},showers:[[-121.7,90.21],[-121.7,90.59]],drains:[[-136.5,93]],covers:[[-135.1,93.7]],rings:[[-121.37,89.15],[-135.77,95.35]]}),Eh=qs.wet,Dh=uc.wet;function dr(e,o){return qs.apron(e,o)||uc.apron(e,o)}function P2(e){function o(n,s){e.beginPath();for(const[a,c]of n)e.lineTo(a,c);e.closePath(),e.fillStyle=s,e.fill()}function t(n,s){e.strokeStyle=s,e.lineWidth=n,e.stroke()}return{draw:o,edge:t}}function qh(e,{deck:o,water:t}){e.save();const{draw:n,edge:s}=P2(e);n(o,"#00ff00"),s(.08,"rgba(0,255,115,0.29)"),n(t,"#ffff00"),s(.055,"#00ff00"),e.globalCompositeOperation="lighter";for(let a=0;a<8;a++)s(.72+a*.03,"#00000e");e.restore()}let Dc;const I2=`
uniform sampler2D uPoolPlan;
vec3 readPool(vec2 p, bool middle) {
  vec2 local = (p - (middle ? vec2(-141.0,80.0) : vec2(-189.0,8.0))) / 24.0;
  if (max(abs(local.x-0.5),abs(local.y-0.5)) >= 0.5) return vec3(0.0);
  return texture2D(uPoolPlan,vec2(local.x*0.5+(middle ? 0.5 : 0.0),local.y)).rgb;
}
`;function A2(){if(Dc)return Dc;const e=document.createElement("canvas");e.width=2048,e.height=1024;const o=e.getContext("2d");o.fillStyle="black",o.fillRect(0,0,2048,1024);const t=1024/24,{draw:n,edge:s}=P2(o);for(const[c,h,i,u]of[[0,-189,8,qs],[1024,-141,80,uc]]){if(o.save(),o.beginPath(),o.rect(c,0,1024,1024),o.clip(),o.setTransform(t,0,0,t,c-h*t,-i*t),o.lineJoin="round",!c){const m=Qc.surfaces.find(w=>w.id==="north-pool-lawn");n(m.outline,"#004000");for(const w of Qc.surfaces)if(w.finish==="crazy-paving"){w.outline&&n(w.outline,"#400000");for(const d of w.lines??[]){o.beginPath();for(const[r,f]of d)o.lineTo(r,f);s(w.width,"#400000")}}}qh(o,u),o.restore()}const a=new r1(e);return a.flipY=!1,a.generateMipmaps=!1,a.minFilter=Qa,Dc=a,a}const[qc,wi]=ro.gateway.points,Wa=V0(ro.lane.from,[ro.lane.to[0]-ro.lane.from[0],ro.lane.to[1]-ro.lane.from[1]]),Za=V0(qc,[wi[0]-qc[0],wi[1]-qc[1]]),_2=-w0(Za,Wa.ox,Wa.oz)[1]/(Za.cx*Wa.ax+Za.cz*Wa.az),Le=V0(nt(Wa,_2,0),[Za.cx,Za.cz]),$0=V0(po.foot,[po.toward[0]-po.foot[0],po.toward[1]-po.foot[1]]),te=.6,uo=po.end,bo=po.risers,{foot:jc,toward:xi}=zn.steps,d1=V0(jc,[xi[0]-jc[0],xi[1]-jc[1]]),Ue=V0(Cs.axis.origin,Cs.axis.along),X1={id:"elena-south",name:"Calle Elena (south)",pts:e2.find(e=>e.id==="elena-south").points,hw:.75,front:1.37,walk:[0,99],kind:1},Lo=V0(ce.foot,[ce.toward[0]-ce.foot[0],ce.toward[1]-ce.foot[1]]),G2=Ah(d1,Lo),Nr=15.8,xa=[-154.45,99.4],Z1=nt(Lo,Nr,0),Te=V0(xa,[Z1[0]-xa[0],Z1[1]-xa[1]]),Ao=Math.hypot(Z1[0]-xa[0],Z1[1]-xa[1]),T2={id:"eva-west",name:"Calle Eva",pts:[X1.pts[X1.pts.length-1],ce.foot,nt(Lo,3.45,0)],hw:1,front:1.8,walk:[0,99],kind:1},E2={id:"miguel-inner",name:"Calle Miguel inner walk",pts:[[-168.53,75.51],[-163.6,83.7],xa],hw:.85,front:2.3,walk:[0,99],kind:2},$o=[{id:"pool-link",name:"North pool path",pts:[[-168.6,19.7],[-164.75,18.93]],hw:.8,front:2.2,walk:[0,99],kind:1},{id:"elena-north",name:"Calle Elena",pts:[ro.lane.from,ro.lane.to],hw:.75,front:2,walk:[0,99],kind:1},{id:"cervantes",name:"Calle Miguel de Cervantes",pts:[[-133,45.55],[-142.06,50.89],[-154.127,58.085],[-158.44,60.66],[-162.75,63.22],[-186.03,77.1],[-192,80.7]],hw:.75,front:1.9,walk:[7.5,54.5],kind:1},X1,E2,T2],k0=V0(co.frame.origin,co.frame.along),Ro=co.frame.length,C0=co.frame.halfWidth,M0=co.level.rise,Cn=M0+2.65,fn=.087,a1=.94,Fs=.94,ka=co.doors.map(e=>{const o=Math.max(e.along,co.level.rampLength+Fs+.26+e.width/2),t=e.width/2+.26+Fs/2;return{...e,along:o,bays:[o-t,o+t]}});function fr(e,o,t=0){return Math.abs(o)<=C0+a1-t&&ka.some(n=>n.side*o>0&&n.bays.some(s=>Math.abs(s-e)<Fs/2-t))}const w1=Ga.points.map(([e,o])=>w0(k0,e,o)),Ee={a0:Ro,a1:(w1[0][0]+w1[1][0])/2,hw:Math.abs(w1[0][1]-w1[1][1])/2},jh={a0:-1.6},Ze={a0:Ee.a1,a1:Ee.a1+5,hw:1.7,path:.95},Fe=V0([-170.75,68.45],[.3,.954]),Oo=1.15,_o=7.4,ve=1.45,Jo=te+2.85,ur=[-176.66,20.09],pr=[-128.57,91.95],Rh=-.16,K0={x0:-185,x1:-168.3,z0:10.6,z1:29.4},xo=[{id:"walk-apron",f:k0,a0:jh.a0,a1:.02,c0:-C0,c1:C0,kind:1,y:0},{id:"walkway",f:k0,a0:0,a1:Ro,c0:-C0,c1:C0,kind:2,y:M0},{id:"walk-court",f:k0,a0:Ee.a0,a1:Ee.a1,c0:-Ee.hw,c1:Ee.hw,kind:2,y:M0},{id:"miguel",f:Fe,a0:0,a1:_o,c0:-ve,c1:ve,kind:2,y:te},{id:"junction",f:V0([-145.08,52.69],[.5034,.864]),a0:-1.6,a1:1.6,c0:-1.6,c1:1.6,kind:1,y:0},{id:"walk-garden",f:k0,a0:Ze.a0,a1:Ze.a1-.5,c0:-.95,c1:Ze.path,kind:1,y:M0},{id:"miguel-return",f:Te,a0:-.25,a1:Ao,c0:-1.27,c1:1.27,kind:2,y:te}];function Wh(e,o){if(e<0)return 0;const{rampAcross:t,rampLength:n,risers:s}=co.level;return o>t[0]?Math.min(1,e/n)*M0:M0*s.filter(a=>e>=a).length/s.length}function Ch(e,o){return e<0?0:e>=ce.end?.5+(te-.5)*Math.min(1,(e-ce.end)/(Nr-ce.end)):o>=ce.across[0]&&o<=ce.across[1]?.5*ce.risers.filter(t=>e>=t).length/ce.risers.length:.5*e/ce.end}function Br(e,o){const t=Mh(e,o);if(t!==void 0)return t;const n=x5(e,o);if(n!==void 0)return n;const s=n5(e,o);if(s!==void 0)return s;const a=z5(e,o);if(a!==void 0)return a;const c=gh(e,o);if(c!==void 0)return c;const[h,i]=w0(k0,e,o);if(h>=0&&h<=Ro&&Math.abs(i)<=C0)return Wh(h,i);if(fr(h,i))return M0+fn;if(h>Ro&&h<=Ee.a1&&Math.abs(i)<=Ee.hw||h>Ee.a1&&h<=Ze.a1+.3&&Math.abs(i)<=Ze.hw+.3)return M0;const[u,m]=w0(d1,e,o);if(u>=0&&u<=zn.steps.end&&Math.abs(m)<=zn.steps.width/2)return Dn*zn.steps.risers.filter(M=>u>=M).length/zn.steps.count;const w=G2.height(e,o);if(w!==void 0)return w;const[d,r]=w0($0,e,o);if(d>0&&Math.abs(r)<2.2)return d>=uo?te:r>=po.across[0]?te*bo.filter(M=>d>=M).length/bo.length:te*d/uo;const[f,l]=w0(Lo,e,o);if(f>=0&&f<Nr+1.1&&Math.abs(l)<1.1)return Ch(f,l);const[b,g]=w0(Te,e,o);if(b>-.5&&b<=Ao&&Math.abs(g)<1.4)return te;const[x,v]=w0(Fe,e,o);return x>-1&&x<_o+1&&Math.abs(v)<2||is(E2,e,o).d<2?te:0}function is(e,o,t){let n={d:1/0,s:0,side:0},s=0;for(let a=0;a+1<e.pts.length;a++){const c=e.pts[a],h=e.pts[a+1],i=h[0]-c[0],u=h[1]-c[1],m=Math.hypot(i,u);let w=((o-c[0])*i+(t-c[1])*u)/(m*m);w=Math.max(0,Math.min(1,w));const d=c[0]+i*w,r=c[1]+u*w,f=Math.hypot(o-d,t-r);f<n.d&&(n={d:f,s:s+w*m,side:Math.sign(i*(t-c[1])-u*(o-c[0]))}),s+=m}return n}function So(e,o,t,n=0){const[s,a]=w0(e.f,o,t);return s>=e.a0-n&&s<=e.a1+n&&a>=e.c0-n&&a<=e.c1+n}function Me(e,o,t,n,s){return[nt(e,o,n),nt(e,t,n),nt(e,t,s),nt(e,o,s)]}function Lh(e,o){const t=[];for(let n=0;n+1<e.pts.length;n++){const s=e.pts[n],a=e.pts[n+1],c=a[0]-s[0],h=a[1]-s[1],i=Math.hypot(c,h),u=c/i,m=h/i,w=-m*o,d=u*o,r=.02;if(t.push([[s[0]-u*r+w,s[1]-m*r+d],[a[0]+u*r+w,a[1]+m*r+d],[a[0]+u*r-w,a[1]+m*r-d],[s[0]-u*r-w,s[1]-m*r-d]]),n>0){const f=[];for(let l=0;l<16;l++){const b=l/16*Math.PI*2;f.push([s[0]+Math.cos(b)*o,s[1]+Math.sin(b)*o])}t.push(f)}}return t}function mo(e,o,t,n){const s=o.map(([a,c,h])=>[a,n??c-t,h]);if(s.some((a,c)=>!(a[1]<o[c][1])))throw Error("Slab needs positive thickness");e.quad(...o),e.quad(s[3],s[2],s[1],s[0]);for(let a=0;a<4;a++){const c=(a+1)%4;e.quad(s[a],s[c],o[c],o[a])}}function za(e,o){if(o.length<2)throw Error("Sweep needs at least two sections");const t=o.length-1;for(let w=1;w<=t;w++){const d=o[w-1],r=o[w];for(let f=0;f<4;f++){const l=(f+1)%4;e.quad(d[f],d[l],r[l],r[f])}}const[n,s,a,c]=o[0];e.quad(c,a,s,n);const[h,i,u,m]=o[t];e.quad(h,i,u,m)}function Ns(e,o){za(e,o.map(({left:t,right:n,base:s,top:a})=>{if(!(a>s)||t[0]===n[0]&&t[1]===n[1])throw Error("Wall needs positive height and width");return[[t[0],s,t[1]],[t[0],a,t[1]],[n[0],a,n[1]],[n[0],s,n[1]]]}))}function go(e,o,t,n,s,a=[]){if(!(n>t))throw Error("Wall needs positive thickness");const c=[s,...a].map((w,d)=>{const r=w[0],f=w.at(-1);f&&r[0]===f[0]&&r[1]===f[1]&&(w=w.slice(0,-1));const l=vo(w);if(!l)throw Error("Empty wall contour");return l>0==(d===0)?w:[...w].reverse()}),h=([w,d],r)=>{const[f,l]=nt(o,w,r);return[f,d,l]},i=c.map(w=>w.map(([d,r])=>new De(d,r))),u=us.triangulateShape(i[0],i.slice(1)),m=c.flat();for(const w of[-1,1]){const d=e.vertexCount,r=[o.cx*w,0,o.cz*w];for(const f of m)e.vertex(h(f,w<0?t:n),r,...f);for(const[f,l,b]of u)w>0?e.tri(d+f,d+l,d+b):e.tri(d+f,d+b,d+l)}for(const w of c)w.forEach((d,r)=>{const f=w[(r+1)%w.length];e.quad(h(d,t),h(f,t),h(f,n),h(d,n))})}const Fh=()=>P0({key:"eva-mat",surface:`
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
}`}),Nh=()=>P0({key:"eva-cover",surface:`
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
}`});function D2(e,o,t){const n=v0(2708),s=e(P0({key:"eva-leaf",params:{side:No},translucency:!0,surface:`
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
}`})),a=e(o.bark),c=new et(0,1,0),h=y=>y.toArray();function i(y,S,P,T=P*.65){T=Math.max(T,.0035);const E=S.clone().sub(y).normalize(),A=E.clone().cross(Math.abs(E.y)>.96?new et(1,0,0):c).normalize(),_=E.clone().cross(A),G=P>.036?8:3;let q=y.clone().addScaledVector(A,P),R=S.clone().addScaledVector(A,T);for(let D=1;D<=G;D++){const j=Math.PI*2*D/G,W=A.clone().multiplyScalar(Math.cos(j)).addScaledVector(_,Math.sin(j)),C=y.clone().addScaledVector(W,P),B=S.clone().addScaledVector(W,T);a.quad(h(q),h(C),h(B),h(R)),P>.024&&(a.quad(h(y),h(C),h(C),h(q)),a.quad(h(S),h(R),h(R),h(B))),q=C,R=B}}function u(y,S,P,T,E,A=0,_=n,G=1){if(P<.001)return;const q=Math.cos(S),R=Math.sin(S),D=y.clone().add(new et(q*P,T,R*P*G)),j=y.clone().lerp(D,.49);j.y+=P*.21,s.seed=A+_();for(const W of[-1,1]){const C=j.clone().add(new et(R*E*W,-E*.38,-q*E*W*G)),B=y.clone().lerp(D,.81).add(new et(R*E*W*.66,P*.08,-q*E*W*G*.66));s.quadUV(h(y),h(C),h(B),h(D),[.5,0],[.5+W*.5,.48],[.5+W*.33,.81],[.5,1])}}function m(y,S,P,T=0,E=1){const A=n()*6;for(let _=0;_<P;_++){const G=S*(.51+.6*n());u(y,A+_*2.4,G,G*(n()*1.9-.96),G*(T?.43:.24),T,n,E)}}function w(y,S,P,T,E=0){const A=a.idx.length,_=s.idx.length;for(let G=0;G<T*(.55+t*.45);G++){const q=G*2.4,R=P*Math.sqrt(n()),D=y.clone().add(new et(Math.cos(q)*R,S*(.5+n()*.51),Math.sin(q)*R));i(y,D,.009,.003);for(let j=1;j<=3;j++)m(y.clone().lerp(D,j/3),.089+P*.13,6);E&&n()<.23&&m(D,.048,7,E)}y.x>Ma-P-.12&&y.x<Nn[1]+P+.12&&y.z>1&&(a.idx.length=A,s.idx.length=_)}for(const[y,S]of[[.17,5.8],[7.21,18.76],[20.66,24.06]]){for(let P=y;P<S;P+=.14)w(new et(P,ge(P)+.05,1.31),.35+n()*.059,.137,9);for(let P=y+.51;P<S;P+=1.26+n()*.75)w(new et(P,ge(P)+.05,2.1+n()*.49),.4+n()*.48,.31,18,1)}for(const[y,S]of[[16.42,20.64],[23.73,29.43],[32.12,34.13]])for(let P=y;P<S;P+=.26)w(new et(P,y>32?.66:ge(y)+.26,y>32?-2.067:-1.26),.46+n()*.36,.17,14,n()<.5?2:1);function d(y,S,P,T,E){const A=y.clone().add(new et(Math.cos(S)*P,P*(.31+n()),Math.sin(S)*P));if(y.x<22?(T===3&&(A.y+=.76*P),A.z=Math.max(-1.24,Math.min(A.y<2.98?-.99:.72,A.z))):A.z=Math.max(-3.19,Math.min(-2.28,A.z)),E>.035){const _=y.clone().lerp(A,.43);_.y-=.09*P,_.x+=.11*P*Math.sin(S),i(y,_,E,E*.83),i(_,A,E*.83,E*.64)}else i(y,A,E,E*.64);if(T)for(let _=0;_<3;_++)d(A,S+_*2.1+n(),P*.66,T-1,E*.56);else{const _=y.x<22?.315:.263;for(let G=0;G<4;G++)m(y.clone().lerp(A,.25*(G+1)),_,9)}}const r=new et(31.47,.82,-3.05),f=e(o.pot);for(let y=0;y<20;y++){const S=(P,T,E)=>[r.x+Math.cos(P*Math.PI/10)*T,E,r.z+Math.sin(P*Math.PI/10)*T];f.quad(S(y,.18,.82),S(y,.265,1.24),S(y+1,.265,1.24),S(y+1,.18,.82)),f.quad(S(y,.27,1.19),S(y,.27,1.26),S(y+1,.27,1.26),S(y+1,.27,1.19)),e(o.soil).quad(S(y,0,1.24),S(y+1,.27,1.24),S(y+1,.27,1.24),S(y,.27,1.24))}const l=new et(31.31,2.14,-2.91);i(r,l,.042);for(let y=0;y<8;y++)d(l,y*2.4,.23+.03*y,1,.018);w(new et(31.47,1.21,-3.05),.32,.21,14);const b=new et(17.34,.87,-1.31),g=new et(17.04,2.73,-1.03),x=new et(17.37,1.63,-1.26),v=[[b,.135],[b.clone().lerp(x,.68),.111],[x,.11],[x.clone().lerp(g,.22),.099],[g,.078]];for(let y=0;y<12;y++){let S=function(P,T){const[E,A]=v[P],_=T*Math.PI/6;return h(E.clone().add(new et(Math.cos(_)*A,0,Math.sin(_)*A)))};for(let P=1;P<v.length;P++)a.quad(S(P-1,y),S(P,y),S(P,y+1),S(P-1,y+1));a.quad(h(g),S(4,y+1),S(4,y+1),S(4,y))}for(const y of[-1,1]){const S=x.clone().lerp(g,y<0?.39:.68),P=S.clone().add(new et(y*.24,.32,.055)),T=P.clone().add(new et(y*.46,.43,.19));i(S,P,.069,.054),i(P,T,.057,.039),d(T,y<0?2.7:.31,.58,2,.039)}for(let y=0;y<12;y++)d(g,y*2.4,.32+n()*.2,2,.028);for(let y=0;y<6;y++)d(g,y*1.04,.73+n()*.36,3,.081);for(let y=0;y<5;y++){const S=new et(8.97+n()*.77,.83,-2.98+n()*.5),P=S.clone().add(new et(n()*.48-.24,1.1+n(),n()*.54-.27));i(S,P,.094,.063);for(let T=0;T<9;T++){const E=.5+y*.82+T*Math.PI+.24*n(),A=P.clone().add(new et(Math.cos(E)*n()*.83,.32+n()*.76,Math.sin(E)*n()*.87));i(P,A,.03,.015);const _=.29+n()*.73,G=.53+n()*.91,q=.213+n()*.14;s.seed=.18+n()*.77;const R=Math.cos(E),D=Math.sin(E);for(const j of[-1,1]){let W=A,C=A.clone().add(new et(D*.005*j,0,-R*.005*j));for(let B=1;B<=9;B++){const O=B/9,F=q*Math.pow(Math.sin(Math.PI*O),.56),V=.24*Math.sin(O*Math.PI),U=A.clone().add(new et(R*_*O,G*O+V,D*_*O)),$=U.clone().add(new et(D*F*j,-F*(.35+.27*Math.sin(O*11+y)),-R*F*j)),H=(B-1)/9;if(B===1||B===9||(T+3*y+B*2+j)%13!==0)s.quadUV(h(W),h(U),h($),h(C),[.5,H],[.5,O],[.5+.5*j,O],[.5+.5*j,H]);else{const ct=C.clone().lerp($,.8);s.quadUV(h(W),h(U),h(ct),h(C),[.5,H],[.5,O],[.5+.5*j,O],[.5+.5*j,H])}W=U,C=$}}}}const M=v0(2706);function z(y){let S=y;const P=3+Math.floor(M()*5);for(let T=0;T<P;T++){const E=S.clone().add(new et(M()*.13-.065,-.108,-.027));i(S,E,.008,.006);for(let A=0;A<6;A++){const _=.086+M()*.105;u(E,A*2.4+T,_,_*(M()-.72),_*.32,0,M)}S=E}}function k(y,S,P,T,E=1){const A=(G,q,R,D=0)=>m(G,q,R,D,E),_=y.clone().lerp(S,.68);y.x>33&&_.set(34.25,2.98,-2.12),_.x-=.16,i(y,_,.032),i(_,S,.024);for(let G=0;G<6;G++){const q=.28+.12*G,R=y.clone().lerp(_,q),D=G%2?1:-1,j=R.clone().add(new et((.09+n()*.21)*D,.21+n()*.19,(y.z>0?-.06:.06)*E));for(let W=1;W<=3;W++){const C=R.clone().lerp(j,W/4),B=C.clone().add(new et(D*(.06+.17*n()),n()*.29-.095,(y.z>0?-1:1)*.085*E));i(C,B,.005,.002),A(B,.165,6),T&&G>2&&n()<.42&&A(B,.065,6,T)}i(R,j,.009),A(j,.177,9),A(R,.126,6)}for(const G of[-1,1]){let q=S;for(let R=1;R<=12;R++){const D=S.clone().addScaledVector(P,R*G/12);D.y+=.13*Math.sin(R*.75)+.16*Math.sin(R*.49+y.x)-.095*n(),i(q,D,.014),D.z>3&&D.x>7.45&&D.x<14.2&&R%2===0&&z(D);for(let j=0;j<6;j++){const W=D.clone().add(new et(n()*.38-.19,n()*.66-.36,(n()*.36-.18)*E));i(D,W,.004),A(W,.194,8),A(D.clone().lerp(W,.49),.154,5),T&&n()<.71&&A(W,.099,9,T)}q=D}}}for(const[y,S,P]of[[3.56,3.36,1],[8.46,3.32,2],[12.35,3.32,1],[16.63,4.37,0],[22,4.33,1]])k(new et(y,ge(y),S),new et(y,ge(y)+2.06,S-.04),new et(y===16.63?1.34:y===22?1.02:1.81,0,0),P);k(new et(27.6,.94,.94),new et(27.6,2.78,.935),new et(.78,0,0),1,.165),k(new et(28.87,.86,-1.22),new et(28.68,3.68,-1.19),new et(1.49,0,0),1),k(new et(33.73,.66,-2.05),new et(34.33,3.38,-.89),new et(0,0,1.32),1),k(new et(11.27,.77,-5.43),new et(11.24,2.67,-4.58),new et(0,0,1.68),1),k(new et(24.05,.63,1.69),new et(24.09,2.74,2.16),new et(0,0,.94),1);for(let y=32.2;y<34.1;y+=.13){const S=new et(y,.68,-2.03);for(let P=0;P<13;P++)u(S,P*2.4,.18+n()*.21,.08+n()*.36,.019)}for(let y=16.58;y<20.63;y+=.3){const S=new et(y,ge(16.3)+.295,-1.13);for(let P=0;P<9;P++)u(S,P*2.4,.088+n()*.15,.15+n()*.21,.012)}for(const y of[18.52,20.86]){const S=new et(y,.65,4.1);i(S,S.clone().addScaledVector(c,2.54),.048);for(let P=0;P<10;P++)w(S.clone().addScaledVector(c,.236*P),.36,P>7?.12:.23,13)}const p=new et(17.86,3.17,3.82);i(new et(18,.65,3.82),p,.103,.082);for(let y=0;y<14;y++){const S=y*2.4,P=Math.cos(S),T=Math.sin(S);let E=p;for(let A=1;A<=17;A++){const _=A/17,G=p.clone().add(new et(P*_*1.43,2.37*_-(1.1+y*.128)*_*_,T*_*1.43));i(E,G,.013*(1-_*.8));for(const q of[-1,1])u(G,S+q*1.24,.38*Math.sin(Math.PI*_)+.04,-.215*_,.032);E=G}}for(const y of[16.61,16.93,17.77,18.12,18.51,18.96,19.41,19.86,20.37])w(new et(y,ge(16.3)+.28,-1.25),.57+n()*.32,.146,18);for(const y of[5.81,7.19,18.76,20.64])for(let S=0;S<5;S++)w(new et(y,ge(y)+.05,1.47+S*.125),.25+n()*.13,.092,7)}const Bh=`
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
`,[Vh,x1]=va,Uh=`
  vec2 offsetMP=wp.xz-vec2(${g0(Xn.ox)},${g0(Xn.oz)});
  vec2 mp=vec2(dot(offsetMP,vec2(${g0(Xn.ax)},${g0(Xn.az)})),
               dot(offsetMP,vec2(${g0(Xn.cx)},${g0(Xn.cz)})));
  if (wp.y<.01 && abs(mp.y)<2.6) {
    if(mp.x>=${g0(da.paving.along[0])} && mp.x<${g0(va[0].a)} &&
       mp.y>=${g0(da.paving.across[0])} && mp.y<=${g0(da.paving.across[1])}){
      c=brokenStone(p,g_fw,rough,h);
      glaze=0.;
    }
    vec2 bounds=vec2(1.,-1.);
    ${va.map(({a:e,b:o,l:t,r:n,t:s,s:a})=>`
    if(mp.x>=${g0(e)} && mp.x<${g0(o)}) bounds=mix(vec2(${g0(t)},${g0(s)}),vec2(${g0(n)},${g0(a)}),(mp.x-${g0(e)})/${g0(o-e)});`).join("")}
    bool apron=mp.x>=${g0(_c.along[0])} && mp.x<${g0(_c.along[1])} && mp.y<${g0(_c.across[1])};
    if(mp.y>=bounds.x && (mp.y<=bounds.y || apron)){
      float pitch=${g0(ir.tilePitch)};
      // Cut the edge tile at the coping return. Bring the grid into
      // alignment over the next section without a jump mid-row.
      float right=bounds.y;
      if(mp.x>=${g0(x1.a)} && mp.x<${g0(x1.b)})
        right=mix(${g0(Vh.s)},right,smoothstep(${g0(x1.a)},${g0(x1.b)},mp.x));
      vec2 tile=vec2((mp.y-bounds.x)*${g0(ir.columns)}*pitch/(right-bounds.x),mp.x-${g0(va[0].a)});
      c=terracottaTile(tile,pitch,7.,rough,h)*vec3(1.,1.12,1.22);
      float edge=tileLattice(tile,vec2(pitch),0.).edge;
      float joint=1.-smoothstep(.008,.016+g_fw,edge);
      c=mix(c,vec3(.41,.37,.34)*(.85+.3*vnoise2(p*54.)),joint);
      glaze=0.;
    }
  }`,Hh=new To(k0.ox,k0.oz,k0.ax,k0.az),q2=`
vec2 wallUV(vec3 wp, vec3 wn){ return abs(wn.y) > 0.7 ? wp.xz : vec2(dot(wp.xz, normalize(vec2(-wn.z, wn.x) + 1e-5)), wp.y); }
`;function bi(e=new S0(1,1,1),o="stucco"){return P0({key:o,uniforms:{uTint:{value:e},uWalkF:{value:Hh}},surface:q2+`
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
}`})}const j2=`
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
`;function Oh(){const{risers:e,stepAcross:o}=co.level;return P0({key:"painted",surface:q2+j2+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  float facePixel = max(length(dFdx(wp)),length(dFdy(wp)));
  vec2 uphill = vec2(${g0($0.ax)},${g0($0.az)});
  if (wp.y >= 0. && wp.y < .601 && dot(wn.xz,uphill) < -.999) {
    vec2 delta = wp.xz-vec2(${g0($0.ox)},${g0($0.oz)});
    float crossStep = dot(delta,vec2(-uphill.y,uphill.x));
    float course = floor(wp.y*5.);
    float station = course < .5 ? ${g0(bo[0])} : (course < 1.5 ? ${g0(bo[1])} : ${g0(bo[2])});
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
  vec2 axis = vec2(${g0(k0.ax)},${g0(k0.az)});
  vec2 rel = wp.xz - vec2(${g0(k0.ox)},${g0(k0.oz)});
  float along = dot(rel,axis);
  float across = dot(rel,vec2(-axis.y,axis.x));
  float pitch = ${g0(e[1]-e[0])};
  float rise = ${g0(M0/e.length)};
  float indexStep = floor((along - ${g0(e[0])}) / pitch + .5);
  float lip = along - (${g0(e[0])} + indexStep * pitch);
  float drop = (indexStep + 1.) * rise + .004 - wp.y;
  float detail = 1. - smoothstep(.005,.018,pfwidth(q));
  if (indexStep >= 0. && indexStep < ${g0(e.length)}
      && across > ${g0(o[0])} && across < ${g0(o[1])}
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
}`})}const R2=`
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
`;function $h(e){return P0({key:"ground",physical:!0,uniforms:{...e,uPoolPlan:{value:A2()}},surface:R2+h2+Dr+`
uniform vec4 uLaneA[${je.segments}]; uniform vec4 uLaneB[${je.segments}];
uniform vec4 uGateway, uEva, uSouth, uElenaGrid, uCervantesRise, uMatAcross;
uniform vec4 uRectA[${je.rectangles}]; uniform vec4 uRectB[${je.rectangles}]; uniform vec4 uRectC[${je.rectangles}];
uniform vec4 uMatA[${je.mats}];
${I2}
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
  for (int i = 0; i < ${je.segments}; i++) {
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
  for (int i = 0; i < ${je.rectangles}; i++) {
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
      elenaHall = elena && distance(uRectA[i].xy,vec2(${g0(k0.ox)},${g0(k0.oz)})) < 0.01;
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
    kind=eva.x<${g0(ie.ramp.end)} && eva.y>=${g0(ie.ramp.stoneFrom)} ? 5.0 : 1.0;
  }
  // The limestone landing meets the ramp squarely at its foot.
  if(eva.x<0.0 && eva.x>-3.6 && abs(eva.y)<1.05 && kind==1.0) kind=5.0;
  if(upperEva) {
    grid=eva+vec2(0.0,${g0(ie.ramp.crossPhase)});
  }
  // W1: one grid over the old and new meshes. The transverse path
  // and the Miguel portal trim mark the two changes of paving.
  vec2 w1 = cervantesPosition(p);
  // The inlaid passage only starts past the aggregate strip at the
  // south edge. Keep the full northern margin continuous past the arch.
  bool inlaid=kind==2. && w1.y>${g0(Io.miguelInset)};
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
    float pitch = upperEva ? ${g0(ie.ramp.pitch)} : 0.42;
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
      bool ramp=w1.x<${g0(Io.slot)};
      if(ramp) c=mix(c,vec3(.74,.51,.36),.36+.21*vnoise2(p*4.));
      float jointStrength=mix(.42,1.,resolved(.024));
      c=mix(c,(ramp?vec3(.70,.64,.55):vec3(.48,.45,.405))*(.84+.32*scale),mortar*jointStrength);
      // Aggregate crosses the lane under the drain and separates the
      // two tile modules at the transverse path. No clipped half-joints.
      if(cervantesBreak(w1)) edgeD=0.;
    }
    float margin = west ? ${g0(Io.aggregate)} : 0.115;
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
  for (int i = 0; i < ${je.mats}; i++) {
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
  ${Bh}
  ${Uh}
  s.albedo = c;
  s.rough = clamp(rough, 0.05, 1.0);
  s.height = h;
  s.clear = glaze;
  s.ccRough = 0.14;
  return s;
}`})}function Yh(e="terracotta"){return P0({key:e,surface:R2+`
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
}`})}function Xh(){return P0({key:"rubber",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  vec2 f = fract(wp.xz / 0.03) - 0.5;
  float stud = smoothstep(0.32, 0.22, length(f));
  float dust = fbm2(wp.xz * 6.0);
  s.albedo = mix(vec3(0.5, 0.045, 0.03), vec3(0.45, 0.2, 0.15), (1.0 - stud) * dust * 0.35);
  s.rough = 0.8 - stud * 0.15;
  s.height = stud * 0.0025;
  return s;
}`})}function Zh(){return P0({key:"roof",surface:`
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
}`})}function b1(e=new S0(.28,.14,.07),o="timber"){return P0({key:o,physical:!0,uniforms:{uTone:{value:e}},surface:`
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
    float bottom = ${g0(M0+fn)} + (-vPSeed > .85 ? .90 : .10);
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
}`})}function mr(e,o){return P0({key:o,uniforms:{uIron:{value:e}},surface:`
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
}`})}function Kh(){return P0({key:"glass",physical:!0,surface:`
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
}`})}function Jh(){const e=P0({key:"awning",surface:`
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
}`});return e.side=No,e}function Rc(e="leaves",o=.55){const t=P0({key:e,translucency:!0,uniforms:{uLeafRough:{value:o}},vertexBegin:`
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
}`});return t.side=No,t}function K1(e=new S0(.2,.15,.11),o="bark"){return P0({key:o,uniforms:{uBark:{value:e}},surface:`
uniform vec3 uBark;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float n = fbm3(vec3(wp.x * 9.0, wp.y * 2.0, wp.z * 9.0));
  float f = vnoise(wp * 30.0);
  s.albedo = uBark * (0.65 + 0.6 * n);
  s.rough = 0.9;
  s.height = n * 0.006 + f * 0.0015;
  return s;
}`})}function Qh(){return P0({key:"pot",surface:`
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
}`})}function J1(e=null,o=new S0(.78,.78,.74),t="ceramic"){return P0({key:t,physical:!0,params:e?{map:e}:{},uniforms:{uCer:{value:o}},surface:`
uniform vec3 uCer;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = uCer * (0.95 + 0.08 * fbm3(wp * 5.0));
  s.rough = 0.3;
  s.clear = 0.9; s.ccRough = 0.08;
  return s;
}`})}function t3(){return P0({key:"coping",surface:`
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
}`})}function e3(){return P0({key:"brass",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  s.albedo = vec3(0.62,0.37,0.11);
  s.metal = 0.63;
  s.rough = 0.32 + 0.1 * vnoise(wp * 70.0);
  return s;
}`})}function o3(){return P0({key:"foliagecore",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  float clump = fbm3(wp * 6.0);
  float blade = vnoise(wp * vec3(38.0,65.0,38.0));
  float detail = smoothstep(0.32,0.76,0.65 * blade + 0.35 * clump);
  s.albedo = mix(vec3(0.009,0.024,0.005),vec3(0.074,0.18,0.029),detail);
  s.height = 0.009 * detail + 0.02 * clump;
  s.rough = 0.88;
  return s;
}`})}function n3(){return P0({key:"steel",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = vec3(0.56, 0.57, 0.58);
  s.metal = 1.0;
  s.rough = 0.28 + 0.1 * vnoise(wp * 40.0);
  return s;
}`})}function s3({centre:e,depths:o,steps:t}){return P0({key:"water",uniforms:{uBasin:{value:new To(...e,...o)},uFlight:{value:t?new To(...t.start,...t.forward):new To},uBend:{value:new et(...(t==null?void 0:t.bend)??[0,0],t!=null&&t.bend?2:t?1:0)}},physical:!0,surface:`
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
}`})}function a3(){return P0({key:"pooltile",physical:!0,surface:`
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
}`})}function yi(e=6){return P0({key:"lanternglass",uniforms:{uGlow:{value:e}},surface:`
uniform float uGlow;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = vec3(0.6, 0.5, 0.35);
  s.rough = 0.15;
  s.emissive = vec3(1.0, 0.62, 0.28) * uGlow * (0.94 + 0.06 * sin(uTime * 7.0 + wp.x * 3.0));
  return s;
}`})}function c3(){const e=P0({key:"lanternpane",transparent:!0,surface:`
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
}`});return e.transparent=!0,e.depthWrite=!1,e.side=No,e}function Us(e,o){return P0({key:o,uniforms:{uCloth:{value:e}},surface:`
uniform vec3 uCloth;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float weave = sin(uv.x * 900.0) * sin(uv.y * 900.0);
  s.albedo = uCloth * (0.9 + 0.1 * fbm3(wp * 4.0));
  s.rough = 0.9;
  s.height = weave * 0.0002;
  return s;
}`})}function r3(){return P0({key:"coir",surface:`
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
  vec2 rel = wp.xz - vec2(${g0(k0.ox)},${g0(k0.oz)});
  vec2 axis = vec2(${g0(k0.ax)},${g0(k0.az)});
  float across = dot(rel, vec2(-axis.y,axis.x));
  float mid = across > 0. ? ${g0(ka.find(e=>e.side>0).bays[1])}
                          : ${g0(ka.find(e=>e.side<0).bays[1])};
  vec2 matP = vec2(dot(rel,axis)-mid,abs(across)-${g0(C0+.515)});
  float aa = max(pfwidth(matP),.001);
  if (wn.y > .9 && abs(wp.y - ${g0(M0+fn+.019)}) < .002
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
}`})}function i3(){return P0({key:"soilmound",surface:`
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
}`})}function l3(e,o,t){const n=e.painted,s=e.ironBlack,a=e.timberDark;t(e.ironGreen,33.11,33.44,.203,.41,1.53,1.89),t(s,33.15,33.4,.193,.21,1.76,1.8),t(e.ironGreen,33.09,33.46,.182,.42,1.883,1.92),t(e.brass,33.24,33.29,.193,.21,1.615,1.65),za(o(n),Array.from({length:25},(m,w)=>{const d=-5.22+w*.052,r=2.98-.4*(d+4.6)**2;return[[11.72,2.69,d],[11.72,r,d],[11.36,r,d],[11.36,2.69,d]]}));for(let m=0;m<12;m++){const w=-5.074+m*.079;t(a,11.51,11.55,w,w+.075,.805,2.73)}t(e.brass,11.45,11.53,-4.4,-4.25,1.72,1.756);for(const m of[-5.66,-3.39]){t(n,11.65,11.78,m-.63,m+.63,4,5.92),t(a,11.63,11.66,m-.5,m+.5,4.1,5.72);for(let w=0;w<24;w++)t(a,11.592,11.633,m-.48,m+.48,4.11+w*.066,4.161+w*.066);t(n,11.55,11.79,m-.66,m+.66,5.73,5.85)}function c(m,w,d,r,f,l,b){const g=m-d/2,x=m+d/2,v=(k,p,y,S,P,T,E)=>t(k,p,y,w+(l>0?S:-P),w+(l>0?P:-S),r+T,r+E),M=b==="gate";M||v(e.glass,g,x,0,.035,0,f);for(const k of[g-.06,x])v(n,k,k+.06,-.012,M?.11:.122,-.04,f+.065);if(v(n,g-.09,x+.09,0,.11,f,f+.085),v(e.terracotta,g-.08,x+.08,0,.14,-.04,0),b==="grille"){for(let k=g;k<=x;k+=.106)v(s,k,k+.016,.118,.134,0,f);for(const k of[0,.19,f*.53,f-.18,f-.025])v(s,g,x,.104,.126,k,k+.024);for(const k of[g,x-.032])v(s,k,k+.032,.035,.14,0,f);v(a,m-.024,m+.024,.034,.06,0,f);return}const z=Math.ceil(d/.088);for(let k=0;k<z;k++){const p=g+k*d/z;v(k%5===1?e.timberBench:a,p,p+d/z-.003,.034,.063,.01,f)}for(const k of[g,m-.024,x-.048])v(a,k,k+.048,.06,.081,0,f);if(M){for(const k of[.01,f-.13])v(a,g,x,.064,.085,k,k+.112);v(e.brass,x-.14,x-.084,.064,.108,.89,1.04),v(e.steel,x-.22,x-.085,.106,.135,.96,.985)}else for(let k=.07;k<f-.06;k+=.06)v(a,g+.04,x-.04,.061,.09,k,k+.039)}c(12.43,-1.96,.89,.78,2.1,1,"gate"),c(6.5,3.58,.94,.77,1.92,-1,"gate"),c(19.7,4.54,1.54,.65,2,-1,"gate"),c(25.515,1.14,1,.57,2.1,-1,"gate"),c(29.245,1.92,1.05,.87,2.09,-1,"gate"),c(32.49,.61,.83,.57,2.1,-1,"gate");for(const[m,w,d]of[[14.91,-1.8,1.27],[18.42,-1.5,1.34],[25.37,-1.49,1.56],[28.18,-1.49,1.14],[33,-2.27,1.14]])c(m,w,d,1.58,1.55,1,"grille");for(const[m,w,d]of[[12.63,-1.8,1.07],[15,-1.8,1.26],[19.45,-1.5,.91],[24.9,-1.49,1.3],[28.14,-1.49,1.18],[31.35,-1.8,.97]])c(m,w,d,4.19,1.56,1,"shutter");for(const[m,w]of[[17,4.79],[21.8,4.79],[26,3.14],[30.7,.99]])c(m,w,1.38,4.05,1.63,-1,"shutter");for(const[m,w,d]of[[11.69,16.3,-1.8],[16.3,29.54,-1.49],[29.54,32,-1.8],[32,34.2,-2.27]])t(n,m,w,d-.22,d+.108,6.18,6.36),t(n,m,w,d-.16,d+.045,6.36,6.47);t(n,11.76,13.12,-1.82,-1.36,2.99,3.09);for(const m of[11.87,12.91])t(a,m,m+.078,-1.8,-1.38,2.89,2.99);t(e.awning,14.1,15.68,-1.81,-1.28,3.19,3.235),t(e.awning,14.1,15.68,-1.31,-1.28,3.06,3.2);for(const m of[29.55,31.97]){const w=m<31;t(n,w?m-.03:32,w?29.68:32.18,-1.9,-1.635,.32,1.15),t(n,w?m:32,w?29.68:m+.17,-1.86,-1.67,1.15,3.2),t(n,m-.03,m+.2,-1.9,-1.64,1.57,1.606)}za(o(n),Array.from({length:43},(m,w)=>{const d=Math.cos(Math.PI*(1-w/42)),r=30.845+1.155*d,f=3.12-.63*(1-Math.sqrt(1-d*d));return[[r,f,-2.08],[r,3.15,-2.08],[r,3.15,-1.765],[r,f,-1.765]]})),t(e.soil,27.25,27.94,.875,1.035,.82,.961),t(n,27.19,28,.832,.875,.42,.998);for(const m of[27.19,27.94])t(n,m,m+.06,.875,1.035,.42,.998);for(const[m,w]of[[24.24,25.01],[26.02,28.42],[29.84,32.04]])t(n,m,w,.947,1.08,.41,.91),t(n,m,w,.932,1.08,.91,.938);t(n,31.41,31.91,-3.501,-3.48,1.04,1.42),t(e.steel,31.45,31.87,-3.481,-3.474,1.08,1.385),t(s,31.95,32.02,-1.88,-1.21,2.95,3.006),t(s,31.85,32.09,-1.46,-1.2,2.86,2.95),t(e.lanternPane,31.88,32.06,-1.43,-1.22,2.59,2.86),t(s,31.855,32.08,-1.45,-1.19,2.54,2.59);for(const m of[31.86,32.056])for(const w of[-1.44,-1.226])t(s,m,m+.02,w,w+.02,2.58,2.89);const h=mr(new S0(.19,.082,.054),"eva-oxide");h.name="oxidised-iron";const i=Nh();i.name="cast-lid";const u=o(i);for(let m=0;m<48;m++){let w=function(f,l){const b=29.99+Math.cos(f)*.192;return[b,ge(b)+l,-.63+Math.sin(f)*.192]};const d=m*Math.PI/24,r=(m+1)*Math.PI/24;for(const f of[1,-1]){const l=f>0?.004:-.01,b=[0,f,0],g=u.vertex([29.99,ge(29.99)+l,-.63],b,0,0),x=v=>u.vertex(w(v,l),b,.192*Math.cos(v),.192*Math.sin(v));u.tri(g,x(f>0?r:d),x(f>0?d:r))}u.quad(w(d,-.01),w(d,.004),w(r,.004),w(r,-.01))}for(const[m,w,d]of[[0,9.79,-1.06],[0,Ma,1.06],[Nn[1],5.95,1.06],[7.05,18.9,1.06],[20.5,24.24,1.06]])for(let r=m;r<w;r+=.54){const f=Math.min(w,r+.54);t(n,r,f,d-.06,d+.06,.21,ge(r)+.114),t(n,r,f,d-.049,d+.049,ge(r)+.112,ge(r)+.124)}for(const m of[.45,26.08]){const w=ge(m);for(let d=0;d<57;d++)t(h,m-.055,m+.055,-1+d*.035,-.982+d*.035,w-.004,w+.007);for(const d of[m-.066,m+.055])t(h,d,d+.011,-1,1,w-.008,w+.008)}for(const[m,w,d]of[[2.6,-1.9,.63],[2.2,-2.7,.57],[31.92,.24,.29],[30.7,-.08,.26]]){const r=ge(m)+(m<4?.075:.007);t(h,m-d/2,m+d/2,w-d*.42,w+d*.42,r-.03,r),t(h,m-d*.46,m+d*.46,w-d*.38,w+d*.38,r,r+.004);for(let f=-5;f<=5;f++){const l=m+f*d*.075;t(h,l-.004,l+.004,w-d*.34,w+d*.34,r+.004,r+.006)}}for(const[m,w]of[[9.77,-1.58],[2.2,-3.35],[1.8,-1.76]]){const d=ge(m),r=m===1.8?2.83:.61;if(t(e.ironGreen,m-.065,m+.065,w-.065,w+.065,d,d+r),t(e.lanternPane,m-.11,m+.11,w-.11,w+.11,d+r-.16,d+r+.042),t(s,m-.133,m+.133,w-.133,w+.133,d+r+.04,d+r+.086),r>1){for(let f=0;f<9;f++){const l=.18-.017*f;t(s,m-l,m+l,w-l,w+l,d+r+.086+f*.02,d+r+.106+f*.02)}t(e.steel,m-.16,m+.16,w-.02,w+.086,d+2.28,d+2.39)}}}const W2=()=>P0({key:"eva-pressed-clay",surface:e5+`
PS pilotSurface(vec3 wp,vec2 uv,vec3 n){
  PS s=newPS();
  vec2 p=uv-vec2(${g0(ie.end)},0.);
  float fw=max(.0004,pfwidth(p));
  float face=floor(vPSeed+.5);
  bool porch=face==${g0(ie.face.porch)};
  bool tread=face==${g0(ie.face.tread)};
  float approach=smoothstep(${g0(ie.blendStart)},${g0(ie.end)},uv.x);
  float pitch=(porch||tread)?${g0(ie.porch.pitch)}:${g0(ie.clay.pitch)};
  if(!porch&&!tread) p=evaGrid(p,approach);
  Tile t=tileLattice(p,vec2(pitch),0.);
  float id=hash21(t.id);
  float fine=vnoise2(p*184.);
  float mottle=fbm2(p*4.2+id*12.);
  float joint=(porch||tread)?${g0(ie.porch.halfJoint)}:mix(${g0(ie.clay.halfJoint)},${g0(ie.ramp.halfJoint)},approach);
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
  }else if(!tread && abs(uv.y)>${g0(ie.clay.halfBand)} && (abs(uv.y)<=1. || (uv.x>=29.54 && uv.x<=30.82 && uv.y< -1.))){
    s.albedo=mix(mortar*(.64+.52*fine),s.albedo,approach);s.height=.002*fine;
  }
  s.ao=1.-.38*smoothstep(.84,1.,abs(uv.y))*(1.-step(1.001,abs(uv.y)));
  s.rough=.91-.24*clay+.09*mottle;
  return s;
}`}),C2=()=>P0({key:"eva-lime",surface:`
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
}`}),Vr=()=>P0({key:"eva-earth",surface:`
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
}`});function h3(e,o=1,t=!0){const n=new oo;n.name="W2",n.position.set($e.ox,0,$e.oz),n.rotation.y=Math.atan2(-$e.az,$e.ax);const s=W2(),a=C2(),c=Vr(),h=new Map;function i(p){return h.has(p)||h.set(p,new I0),h.get(p)}function u(p,y,S,P,T,E,A){i(p).box(y,E,P,S,A,T)}function m(p,y,S,P,T,E=0,A=!1){const _=[y,...qa.filter(q=>q>y&&q<S),S];function G(q,R){return[q,ge(q)+E,R+(A?Do(q):0)]}for(let q=1;q<_.length;q++){const R=_[q-1],D=_[q];i(p).quadUV(G(R,P),G(R,T),G(D,T),G(D,P),[R,P],[R,T],[D,T],[D,P])}}let w=0;for(const p of ie.drains)m(s,w,p-ie.drainHalfWidth,-1,1),m(e.ironBlack,p-ie.drainHalfWidth,p+ie.drainHalfWidth,-1,1),w=p+ie.drainHalfWidth;m(s,w,Ce,-1,1,0,!0);const d=p=>{const[y,S]=w0($e,...nt(Lo,ie.ramp.end,-p));return[y,.5,S]};i(s).quadUV([Ce,ge(Ce),Do(Ce)-1],[Ce,ge(Ce),Do(Ce)+1],d(1.05),d(-1.05),[Ce,-1],[Ce,1],[Ce+ie.gate-ie.ramp.end,1.05],[Ce+ie.gate-ie.ramp.end,-1.05]),m(e.lawn,0,9.9,-6,-1,.07);for(const[p,y,S]of[[0,Ma,3.6],[Nn[1],5.95,3.6],[7.05,15.19,3.6],[15.19,18.9,4.63],[20.5,24.24,4.63]])m(c,p,y,1,S,.06);for(const[p,y,S]of[[5.95,7.05,3.6],[18.9,20.5,4.63]]){m(s,p,y,1,S);for(const P of[p-.11,y])u(a,P,P+.11,1.1,S,.25,ge(P)+.115)}m(s,20.78,23.61,-1.5,-1),m(s,11.45,16.3,-1.82,-1),m(s,9.9,11.45,-5.15,-1),u(a,9.79,9.9,-6,-1,.26,ge(9.9)+.12),m(c,9.9,11.45,-6,-5.15,.06),u(a,9.9,11.45,-5.25,-5.15,.26,.918),m(s,24.24,29.5,1,1.24),u(a,24.32,28.55,1.21,3.24,.3,.67);function r(p,y,S,P,T=2){u(a,p,y,S,P,0,ge((p+y)/2)+T)}r(2.9,3.12,3.6,10.1);for(const p of[6.5,10.84,15.19])r(p,p+.19,3.71,10.4,1.86);r(2.9,6.025,3.49,3.71),r(6.975,15.19,3.49,3.71),r(15.19,15.41,3.6,4.72),r(15.19,18.9,4.51,4.73),r(20.5,24.25,4.51,4.73),u(e.timber,6.025,6.975,3.58,3.67,.73,2.69),u(e.timber,18.9,20.5,4.54,4.65,.6,2.68),r(11.66,11.86,-6.35,-1.801,5.7),r(11.45,11.69,-6.2,-5.075),r(11.45,11.69,-4.125,-1.78),u(e.timber,11.54,11.64,-5.075,-4.125,.8,2.75),r(11.69,11.92,-3.52,-1.8,5.68),r(12.94,16.3,-3.52,-1.8,5.68),u(e.timberDark,11.92,12.94,-3.52,-1.96,.72,2.91),u(a,11.92,12.94,-3.52,-1.8,2.91,6.45),u(e.terracotta,11.92,12.94,-2,-1.77,.56,.78),r(16.3,20.78,-3.51,-1.5,5.65),r(23.61,29.54,-3.51,-1.49,5.72),u(a,20.78,23.61,-3.52,-1.49,3.66,6.31);for(const[p,y]of[[16.3,20.78],[23.61,29.54]]){u(e.painted,p,y,-1.5,-1,0,ge(p)+.29);const P=ge(p)+.29;u(c,p+.066,y-.066,-1.5+.01,-1.078,P,P+.022),u(a,p,y,-1.078,-.992,P,P+.067);for(const T of[p,y-.066])u(a,T,T+.066,-1.5,-1.078,P,P+.067)}r(29.54,29.68,-3.51,-1.8,5.77),r(32,34.2,-3.51,-2.27,5.77),u(a,29.68,32,-3.51,-1.8,3.13,6.31);function f(p,y,S,P,T,E,A=ie.face.tread){const _=i(e.terracotta),G=[[p,E,S],[p,E,P],[y,E,P],[y,E,S]],q=G.map(([D,,j])=>[D,T,j]);_.quad(q[3],q[2],q[1],q[0]);for(let D=0;D<4;D++){const j=(D+1)%4;_.quad(q[D],q[j],G[j],G[D])}const R=i(s);R.seed=A,R.quadUV([p,E,S],[p,E,P],[y,E,P],[y,E,S],[p,S],[p,P],[y,P],[y,S]),R.seed=ie.face.lane}f(29.68,32,-3.51,-1.8,.3,.82,ie.face.porch),u(e.painted,29.68,30.82,-1.8,-1.25,.3,.68),u(e.painted,29.68,30.82,-1.8,-1.57,.68,.804),f(29.68,30.82,-1.57,-1.235,.68,.696),f(29.68,30.82,-1.8,-1.56,.804,.82);const l=(p,y)=>[p,ge(p)+y,Do(p)-1],b=(p,y)=>[[30.82,y,-1.8],l(30.82,p),l(32,p),[32,y,-1.8]];mo(i(e.painted),b(0,.805),0,.32);const g=Fh();g.name="porch-mat",mo(i(g),b(.015,.82),.015);for(const[p,y,S]of[[29.54,29.68,-1.81],[29.68,30.82,-1.25]]){const P=(E,A)=>[E,ge(E),A],T=E=>Do(E)-1;i(s).quadUV(P(p,S),P(p,T(p)),P(y,T(y)),P(y,S),[p,S-Do(p)],[p,-1],[y,-1],[y,S-Do(y)])}function x(p,y,S,P,T,E){const A=(_,G)=>[_,ge(_)+T,G];mo(i(E),[A(p,P),A(p,Do(p)-1-S),A(y,Do(y)-1-S),A(y,P)],0,.25)}const v=34.18,M=(p,y)=>[p,ge(p)+.19,y];x(32.08,v-.08,0,-2.27,.17,a),mo(i(c),[M(32.08,-2.27),M(32.08,Do(32.08)-1.081),M(v-.08,Do(v-.08)-1.081),M(v-.08,-2.27)],.02);for(const p of[32,v-.08])x(p,p+.08,0,-2.27,.24,a);const z=(p,y)=>[p,ge(p)+.24,Do(p)-1-y];mo(i(a),[z(32.08,.081),z(32.08,0),z(v-.08,0),z(v-.08,.081)],.07),x(v,Ce,0,-1.96,.17,a),r(34.18,Ce,-2.32,-1.91,2.27);const k=Ce-32.94;i(a).obox(32.94+k/2,.85,.985,-.1724,k*1.024,1,0,2.78),m(s,29.5,Ce,1,1.5,0,!0),r(24.24,25.01,1.04,1.23,2.08),r(26.02,28.65,1.04,1.23,2.08),r(24.24,24.44,1.23,3.43,2.08),r(24.24,28.65,3.14,3.43,5.68),u(e.timberDark,25.01,26.02,1.14,1.24,.5,2.68),za(i(e.painted),Array.from({length:31},(p,y)=>{const S=24.82+y*.047,P=2.91-.31*(S-25.5)**2;return[[S,2.66,.98],[S,P,.98],[S,P,1.32],[S,2.66,1.32]]}));for(const p of[24.9,26.02])u(a,p,p+.11,.986,1.31,.32,2.69);for(const[p,y]of[[24.24,24.9],[26.13,28.42]])u(a,p,y,1.006,1.262,2.61,2.716);u(a,24.207,24.47,1.262,3.19,2.61,2.716),r(29.84,32.04,.99,3.43,5.68),u(a,28.65,29.84,1.04,3.42,3.01,6.26),u(e.timberDark,28.65,29.84,1.92,3.42,.45,3.01),u(e.painted,28.65,29.84,.93,1.96,.45,.71),u(e.painted,28.65,29.84,1.22,1.96,.71,.87),u(a,28.42,28.65,1.04,3.43,.42,6.26),u(e.timberDark,32.04,32.94,.61,3.42,.45,2.7),u(a,32.04,32.94,.46,3.42,2.7,6.26),u(e.terracotta,32.04,32.94,.43,.66,.4,.57),u(a,31.91,32.04,.46,1.02,.31,6.26),u(a,32.94,33.05,.44,1.03,.31,6.26),f(28.65,29.84,.918,1.23,.71,.725),f(28.65,29.84,1.216,1.96,.87,.885),l3(e,i,u),t&&D2(i,e,o);for(const[p,y]of h){const S=new B0(y.build(),p);S.name=p===s?"W2-clay":p===a?"W2-lime":p===c?"W2-earth":"W2-"+(Object.keys(e).find(P=>e[P]===p)??(p.name||"leaves")),S.castShadow=S.receiveShadow=!0,n.add(S)}return n}function d3(e,o){const t=new oo;t.name="W2-planting",t.position.set($e.ox,0,$e.oz),t.rotation.y=Math.atan2(-$e.az,$e.ax);const n=new Map;D2(c=>(n.has(c)||n.set(c,new I0),n.get(c)),e,o);const s=new Set(Object.values(e)),a=Array.from(n,([c,h])=>{const i=new B0(h.build(),c);return i.name="W2-"+(Object.keys(e).find(u=>e[u]===c)??"leaves"),i.castShadow=i.receiveShadow=!0,t.add(i),i});return n.clear(),t.userData.dispose=()=>{t.removeFromParent();for(const c of a)c.geometry.dispose(),s.has(c.material)||c.material.dispose()},t}function Wc(e,o,t,n,s,a=s*.86){const[c,h]=nt(o,t,n);return{id:e,x:c,z:h,angle:Math.atan2(o.az,o.ax),along:s,across:a}}const{along:y1,across:M1}=co.pebbleMat,L2={id:"B0",lanes:$o,rectangles:xo,mats:[Wc("walkway",k0,(y1[0]+y1[1])/2,(M1[0]+M1[1])/2,(y1[1]-y1[0])/2,(M1[1]-M1[0])/2),Wc("inner",Te,4.85,0,.76),Wc("miguel",Fe,4.9,0,.8)]};function Cc(e){return{value:new To(e.ox,e.oz,e.ax,e.az)}}function f3(e){const o=Q5(e);return{...o.uniforms,uElenaGrid:o.segment("B0","elena-north",0),uCervantesRise:o.segment("B0","cervantes",2),uEva:Cc(Lo),uSouth:Cc(Ue),uGateway:Cc(Le),uDeck:{value:new To(K0.x0,K0.x1,K0.z0,K0.z1)}}}function zs(e,o){const t=e.map(s=>s[0]),n=e.map(s=>s[1]);return{x0:Math.min(...t)-o,x1:Math.max(...t)+o,z0:Math.min(...n)-o,z1:Math.max(...n)+o}}function F2(e){return zs(e.flatMap(({x0:o,x1:t,z0:n,z1:s})=>[[o,n],[t,s]]),0)}const On={cervantes:qr(0),west:ae(2,0),eva:Sn(0),east:Sn(Ce),south:Wn(0,0),alberto:ae(ca,0)},Gs=[{id:"B0",bounds:ja,joins:["cervantes","east","south","alberto"],surface:L2},{id:"E1",bounds:zs([On.alberto,ae(ma,0)],6),joins:["alberto"]},{id:"W1",bounds:zs([On.west,On.cervantes,ae(29,-2)],4),joins:["west","cervantes"]},{id:"D2",bounds:zs([_s(-2,-2),_s(-2,10.5),_s(53,-2),_s(53,10.5),On.west,On.eva],3),joins:["west","eva"]},{id:"W2",bounds:zs([On.eva,On.east],4),joins:["eva","east"]},{id:"MP2",bounds:zs(va.flatMap(({a:e,b:o,l:t,r:n,t:s,s:a})=>[Wn(e,t),Wn(e,s),Wn(o,n),Wn(o,a)]),4),joins:["south"]}],Ca=F2(Gs.map(e=>e.bounds)),u3={x0:-245,x1:-75,z0:-35,z1:135},N2=F2([u3,G5,zs([[Ca.x0,Ca.z0],[Ca.x1,Ca.z1]],12)]),p3=Gs.flatMap(e=>e.surface?[e.surface]:[]);function m3(e,o,t){const n=[{id:"W1",build:()=>vh(o,t)},{id:"W2",build:()=>d3(o,t)}],s=new Set(Gs.map(c=>c.id));if(s.size!==Gs.length)throw Error("Duplicate section ID");for(const[c,[h,i]]of Object.entries(On)){const u=Gs.filter(m=>m.joins.includes(c));if(u.length!==2||u.some(({bounds:m})=>h<m.x0||h>m.x1||i<m.z0||i>m.z1))throw Error("Unpaired or uncovered join "+c)}const a=n.map(({id:c,build:h})=>{if(!s.delete(c))throw Error("Unknown or duplicate garden "+c);const i=Gs.find(d=>d.id===c).bounds;let u;function m(){u==null||u.userData.dispose(),u=void 0}function w(d,r,f){const l=Math.hypot(Math.max(0,i.x0-d,d-i.x1),Math.max(0,i.z0-r,r-i.z1));if(!u&&l<=26)u=h(),e.add(u),u.updateWorldMatrix(!0,!0);else if(u&&l>(f?26:32))m();else return!1;return!0}return{update:w,release:m}});return{update(c,h,i=!1){let u=!1;for(const m of a)m.update(c,h,i)&&(u=!0);return u},dispose(){for(const c of a)c.release()}}}function v3(){const e=Yr.shadowmap_pars_fragment;if(e.includes("PILOT_PCSS"))return;const o=`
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
	}`,t)+3;Yr.shadowmap_pars_fragment=e.slice(0,t)+o+e.slice(t+16,n)+`
#endif
`+e.slice(n)}function g3(e,o,t,n){const s=n??Ca,a=n??N2,c=new et((s.x0+s.x1)/2,2,(s.z0+s.z1)/2);e.target.position.copy(c),e.target.updateMatrixWorld();const h=c.clone().addScaledVector(o,200);e.position.copy(h),e.updateMatrixWorld();const i=e.shadow.camera;i.position.copy(h),i.lookAt(c),i.updateMatrixWorld(!0);const u=i.matrixWorldInverse.copy(i.matrixWorld).invert(),m=n?[n]:Gs.map(S=>S.bounds);let w=1/0,d=-1/0,r=1/0,f=-1/0;const l=new et;for(const S of m)for(const P of[S.x0-3,S.x1+3])for(const T of[S.z0-3,S.z1+3])for(const E of[n?-4:-.5,8])l.set(P,E,T).applyMatrix4(u),w=Math.min(w,l.x),d=Math.max(d,l.x),r=Math.min(r,l.y),f=Math.max(f,l.y);let b=1/0,g=-1/0;for(const S of[a.x0,a.x1])for(const P of[a.z0,a.z1])for(const T of[n?-4:-1,14])l.set(S,T,P).applyMatrix4(u),b=Math.min(b,-l.z),g=Math.max(g,-l.z);i.left=w,i.right=d,i.bottom=r,i.top=f,i.near=Math.max(.5,b-5),i.far=g+5,i.updateProjectionMatrix();const x=d-w,v=f-r,M=t/Math.max(x,v),z=Math.min(t,Math.max(256,Math.ceil(x*M/64)*64)),k=Math.min(t,Math.max(256,Math.ceil(v*M/64)*64));e.shadow.mapSize.set(z,k),e.shadow.map&&(e.shadow.map.dispose(),e.shadow.map=null);const p=i.far-i.near,y=Math.max(x,v)/t;return e.shadow.bias=-.05/p,e.shadow.normalBias=y*2.6,e.shadow.radius=1,H0.uPcss.value.set(p,y,2*Math.tan(.265*Math.PI/180),14),{range:p,texelM:y}}const Mi="villacana-pilot-settings-v2";class ki{constructor(o={}){i0(this,"value");i0(this,"listeners",[]);let t={};try{t=JSON.parse(localStorage.getItem(Mi)??"{}")}catch{}this.value={...ii,...t,...o},this.value.quality in ts||(this.value.quality=ii.quality)}set(o,t){if(this.value[o]!==t){this.value[o]=t;try{localStorage.setItem(Mi,JSON.stringify(this.value))}catch{}for(const n of this.listeners)n(this.value,o)}}on(o){this.listeners.push(o)}static defaultQuality(o){return o?"performance":"balanced"}}async function w3(){const{scene:e}=await new ul().loadAsync(Zl("/models/plants/banana.glb"));return e.name="miguel-banana-1",e.position.set(os.x,os.soil-.012,os.z),e.rotation.y=os.turn*Math.PI/180,e.traverse(o=>{var s;if(!(o instanceof B0))return;const t=o.material,n=t.name==="banana-leaf";o.material=P0({key:t.name,params:{side:No,map:t.map,alphaTest:t.alphaTest},translucency:n,alphaTest:t.alphaTest,uniforms:{uAtlas:{value:t.map},uGlow:{value:t.emissiveMap??t.map}},surface:`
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
}`}),o.castShadow=o.receiveShadow=!0,(s=t.normalMap)==null||s.dispose(),o.material.addEventListener("dispose",()=>{var a;return(a=t.emissiveMap)==null?void 0:a.dispose()}),t.dispose()}),e}const La=29.04,js=V0(ro.lane.to,[ro.lane.to[0]-ro.lane.from[0],ro.lane.to[1]-ro.lane.from[1]]),B2=.0101,ln=.742,x3=(e,o)=>nt(js,-e+B2*o,o);function b3(e,o){if(Math.abs(e-js.ox)>2.1||Math.abs(o-js.oz)>2.1)return!1;const[t,n]=w0(js,e,o),s=-t+B2*n;return Math.abs(n)>=1.43||Math.abs(s)>=1.43?!1:s<-.705||s>.705&&Math.abs(n)>.705}function y3(e){const o=(t,n,s,a)=>{const c=a.map(([h,i])=>x3(h,n*i));n<0&&c.reverse(),t.horizontal(c,s);for(let h=0;h<c.length;h++){const[i,u]=c[h],[m,w]=c[(h+1)%c.length];t.quad([i,-.012,u],[m,-.012,w],[m,s,w],[i,s,u])}};for(const t of[1,-1]){const n=t>0,s=n?5.91:1.67,a=n?7.34:1.81,c=ln,h=.886,i=h-.006;o(e.painted,t,n?.5:.208,[[c,c],[s,c],[s,h],[h,h],[h,a],[c,a]]),n?o(e.coir,t,.385,[[i,i],[s,i],[s,2.09],[1.93,2.09],[1.93,a],[i,a]]):o(e.coir,t,.138,[[i,i],[s,i],[s,a],[i,a]])}}function M3(e){const[,o,t]=$o.find(h=>h.id==="cervantes").pts,n=V0(o,[t[0]-o[0],t[1]-o[1]]),s=(h,i,u,m,w,d,r)=>{const[f,l,b,g]=Me(n,i,u,-w,-m),x=([v,M],z)=>[v,z,M];h.quad(x(g,d),x(b,d),x(b,r),x(g,r)),h.quad(x(l,d),x(f,d),x(f,r),x(l,r)),h.horizontal([f,l,b,g],r)};s(e.stucco,.9,6,1.9,2.16,-.02,1.85),s(e.painted,.91,5.99,1.87,2.19,1.85,1.91),Ho(e.painted,n,1.85,.91,5.99,-1.9,-1.87),Ho(e.painted,n,1.85,.91,5.99,-2.19,-2.16),s(e.painted,.9,6,1.93,2.13,1.91,1.97),s(e.painted,1.8,5.1,.75,.87,0,.2);const[a,c]=nt(n,3.45,-1.385);e.coir.obox(a,c,n.ax,n.az,4.55,1.045,-.01,.138)}function k3(e){const o=new I0,t=(a,c,h,i,u,m)=>{const[w,d]=nt(js,-(a+c)/2,(h+i)/2);o.obox(w,d,js.ax,js.az,c-a,i-h,u,m)};o.seed=-1,t(.768,1.205,-ln,ln,-.006,.0015),o.seed=0,t(.9,1.06,-ln,ln,.0015,.003),o.seed=1,t(.9,.914,-ln,ln,.003,.006),t(1.046,1.06,-ln,ln,.003,.006);for(let a=0;a<=49;a++){const c=(a-24.5)*.03;t(.914,1.046,Math.max(-ln,c-.008),Math.min(ln,c+.008),.003,.006)}const n=P0({key:"elena-corner-drain",surface:`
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
}`}),s=new B0(o.build(),n);s.name="elena-corner-drain",s.receiveShadow=!0,e.add(s)}function Ho(e,o,t,n,s,a,c){e.horizontal(Me(o,n,s,a,c),t,!1)}function z3(e){const{from:o,to:t}=ro.lane,n=V0(o,[t[0]-o[0],t[1]-o[1]]),s=(k,p,y,S,P,T,E)=>{const[A,_]=nt(n,(p+y)/2,(S+P)/2);k.obox(A,_,n.ax,n.az,y-p,P-S,T,E)},a=(k,p,y,[S,P,T,E],[A,_,G,q])=>{s(k,S,P,T,E,p,y),S<A&&Ho(k,n,p,S,A,T,E),_<P&&Ho(k,n,p,_,P,T,E),T<G&&Ho(k,n,p,A,_,T,G),q<E&&Ho(k,n,p,A,_,q,E)};s(e.stucco,19.46,19.68,-2.15,-.935,-.02,1.89),a(e.painted,1.89,1.96,[19.43,19.71,-2.19,-.915],[19.46,19.68,-2.15,-.935]);const{sill:c,height:h,width:i}=ro.gardenWindow,u=-1.5-i/2,m=-1.5+i/2,w=c+h;s(e.timberDark,19.675,19.715,u,m,c,w);for(let k=0;k<24;k++){const p=c+k*h/24;s(e.timberDark,19.713,19.73,u+.025,m-.025,p,p+h/24-.007),k>0&&Ho(e.timberDark,n,p,19.715,19.73,u+.025,m-.025)}s(e.painted,19.66,19.84,u-.045,m+.045,c-.075,c-.021),Ho(e.painted,n,c-.075,19.68,19.84,u-.045,m+.045),a(e.terra,c-.021,c+.005,[19.66,19.855,u-.053,m+.053],[19.66,19.84,u-.045,m+.045]);for(let k=0;k<=6;k++){const p=u+.02+k*(i-.04)/6;s(e.ironG,19.782,19.802,p-.009,p+.009,c,w)}for(const k of[c+.05,w-.055]){s(e.ironG,19.798,19.822,u,m,k,k+.023);for(const p of[u+.02,m-.02])s(e.ironG,19.672,19.8,p-.012,p+.012,k,k+.023)}const d=nt(n,18.55,1.16),r=nt(n,19.55,.819),f=r[0]-d[0],l=r[1]-d[1],b=Math.hypot(f,l);e.painted.obox((d[0]+r[0])/2,(d[1]+r[1])/2,f/b,l/b,b,.119,0,.202),s(e.painted,19.985,20.099,.826,1.11,0,.201),s(e.painted,19.95,20.431,1.043,1.43,1.679,1.741),Ho(e.painted,n,1.679,19.95,20.431,1.043,1.43),s(e.ironB,19.73,19.83,1.36,1.406,2.12,2.435),s(e.ironB,19.76,19.8,.947,1.377,2.364,2.395);const g=(k,p,y,S,P)=>s(k,19.78-p,19.78+p,.954-S,.954+S,y,P);g(e.ironB,.081,2.04,.081,2.066),g(e.ironB,.129,2.292,.129,2.316),g(e.ironB,.032,2.36,.032,2.431);const x=(k,p,y,S,P,T)=>{const E=(A,_,G,q=0)=>{const R=A%4<2?1:-1,D=(A+1)%4<2?1:-1,[j,W]=nt(n,19.78+R*_-D*q,.954+D*_+R*q);return[j,G,W]};for(let A=0;A<4;A++)if(k.quad(E(A,y,p),E(A+1,y,p),E(A+1,P,S),E(A,P,S)),T)for(const _ of[A,A+1]){const G=_===A?T:-T,q=E(_,y+.002,p),R=E(_,y+.002,p,G),D=E(_,P+.002,S,G),j=E(_,P+.002,S);G>0?e.ironB.quad(q,R,D,j):e.ironB.quad(R,q,j,D)}};x(e.ceramic,2.065,.072,2.294,.112,.012),x(e.ironB,2.315,.121,2.369,.03,0),e.coir.obox((d[0]+r[0])/2+.15*n.cx,(d[1]+r[1])/2+.15*n.cz,f/b,l/b,b,.18,0,.174),s(e.coir,19.51,19.994,.864,1.34,0,.175),s(e.stucco,10.655,10.855,2.38,2.58,-.02,2.01),a(e.painted,2.01,2.075,[10.625,10.885,2.37,2.58],[10.655,10.855,2.38,2.58]);const v=La,M=(k,p,y,S,P,T,E)=>s(k,v+p,v+y,S,P,T,E);M(e.stucco,-.565,.565,1.925,2.415,1.81,2.565),M(e.painted,-.565,.565,1.925,2.04,.34,1.82),M(e.painted,-.63,.63,1.57,2.02,.055,.37),Ho(e.painted,n,.055,v-.63,v+.63,1.57,2.02),a(e.terra,.37,.405,[v-.657,v+.657,1.546,2.02],[v-.63,v+.63,1.57,2.02]),M(e.terra,-.475,.475,1.805,1.95,1.365,1.404),Ho(e.terra,n,1.365,v-.475,v+.475,1.805,1.925),Ho(e.stucco,n,1.81,v-.565,v+.565,2.04,2.415),a(e.painted,2.485,2.585,[v-.6,v+.6,1.79,2.41],[v-.565,v+.565,1.925,2.41]);for(const k of[.46,1.14,1.98,2.39]){M(e.ironG,-.557,.557,1.606,1.629,k,k+.018);for(const p of[-.548,.548])M(e.ironG,p-.01,p+.01,1.615,1.932,k,k+.018)}const z=(k,p,y)=>{const[S,P]=nt(n,v+k,p);return[S,y,P]};for(let k=0;k<11;k++){const p=(k-5)*.109,y=k%2===1,S=(T,E)=>{const A=y?20:1,_=(G,q)=>{const R=Math.PI*(4*G/A+q/2+.25);return z(p+.013*Math.cos(R),1.608+.013*Math.sin(R),T+(E-T)*G/A)};for(let G=0;G<A;G++)for(let q=0;q<4;q++)e.ironG.quad(_(G,q),_(G+1,q),_(G+1,q+1),_(G,q+1))};if(!y){S(.4,2.409);continue}S(.4,1.526),S(1.654,2.409);const P=(T,E,A)=>{const _=Math.PI*T/8;return z(p+(.045+E)*Math.cos(_),A,1.59+(.069+E)*Math.sin(_))};for(let T=0;T<16;T++){for(const E of[1.598,1.618]){const A=E===1.618?T:T+1,_=2*T+1-A;e.ironG.quad(P(A,.008,E),P(_,.008,E),P(_,-.008,E),P(A,-.008,E))}for(const E of[-.008,.008]){const A=E<0?T:T+1,_=2*T+1-A;e.ironG.quad(P(A,E,1.618),P(_,E,1.618),P(_,E,1.598),P(A,E,1.598))}}}y3(e),M3(e),s(e.stucco,32.965,33.115,2.045,2.335,-.02,1.84),s(e.painted,32.96,33.13,2.025,2.35,1.84,1.945),s(e.stucco,36.54,37.035,-2.695,-2.065,-.02,1.845),s(e.painted,36.53,37.065,-2.71,-2.04,1.845,1.965),s(e.stucco,36.855,37.165,-3.555,-3.45,-.02,1.855),s(e.painted,36.84,37.18,-3.56,-3.445,1.855,1.975)}function S3(e,o){const t=new I0,n=(c,h,i,u,m,w)=>{const[d,r]=nt(o,La+c,(i+u)/2);t.obox(d,r,o.ax,o.az,h,u-i,m,w)};t.seed=-1,n(0,.88,1.896,1.95,1.4,2.425);for(const c of[-.22,.22]){t.seed=0;for(const h of[c-.194,c+.194])n(h,.044,1.853,1.904,1.403,2.43);for(const h of[1.403,1.889,2.377]){n(c,.35,1.852,1.905,h,h+.052);const i=La+c;h>1.404&&Ho(t,o,h,i-.172,i+.172,1.852,1.896)}for(let h=0;h<22;h++){t.seed=1+h+(c>0?22:0);const i=1.456+.039*h+(h>=11?.052:0),u=(w,d,r)=>{const[f,l]=nt(o,La+c+w*.174,1.852+d);return[f,i+r,l]},m=(w,d,r,f)=>t.quad(u(1,w,d),u(-1,w,d),u(-1,r,f),u(1,r,f));m(0,0,0,.007),m(0,.007,.003,.0115),m(.003,.0115,.048,.034),m(.048,.024,0,0)}}const s=P0({key:"elena-grille-shutter",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  vec2 lane = vec2(${o.ax},${o.az});
  vec2 p = wp.xz - vec2(${o.ox},${o.oz});
  float u = dot(p,lane) - ${La};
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
}`}),a=new B0(t.build(),s);a.name="elena-grille-shutter",a.castShadow=a.receiveShadow=!0,e.add(a)}function P3(e,o){const{from:t,to:n}=ro.lane,s=V0(t,[n[0]-t[0],n[1]-t[1]]);S3(e,s),k3(e);const a=(M,z,k)=>{const[p,y]=nt(s,M,z);return new et(p,k,y)},c=v0(2461),h=new I0,i=[],u=[],m=new et(0,1,0),w=(M,z,k,p)=>{const y=z.clone().sub(M).normalize(),S=new et(-s.cx,0,-s.cz).cross(y).normalize(),P=y.clone().cross(S),T=(_,G,q)=>{const R=q*Math.PI/3;return _.clone().addScaledVector(S,G*Math.cos(R)).addScaledVector(P,G*Math.sin(R)).toArray()},E=M.clone().addScaledVector(y,-k*.55),A=z.clone().addScaledVector(y,p*.55);for(let _=0;_<6;_++)h.quad(T(E,k,_),T(E,k,_+1),T(A,p,_+1),T(A,p,_))},d=(M,z)=>{w(M,z,.007,.002);for(let k=0;k<9;k++){const p=M.clone().lerp(z,.2+.1*k),y=k*2.4+c()*.5,S=new et(Math.cos(y),c()-.53,Math.sin(y)).normalize(),P=new as().setFromUnitVectors(m,S);P.multiply(new as().setFromAxisAngle(m,c()*Math.PI));const T=.061+.047*c();i.push(new Oe().compose(p,P,new et(T,T,T))),u.push(new S0(.066,.147,.031).multiplyScalar(.58+c()*.83))}},r=(M,z,k)=>{const p=new ba(M),y=6*(M.length-1),S=p.getPoints(y),P=new et(-s.cx,0,-s.cz),T=S.map((E,A)=>{const _=p.getTangent(A/y),G=P.clone().cross(_).normalize(),q=_.clone().cross(G),R=Q0.lerp(z,k,A/y)*(1+.06*Math.cos(1.2*A));return Array.from({length:10},(D,j)=>{const W=j*Math.PI/5+.016*A,C=R*(1+.09*Math.cos(3*W+.13*A));return E.clone().addScaledVector(G,C*Math.cos(W)).addScaledVector(q,C*Math.sin(W)).toArray()})});for(let E=1;E<T.length;E++){const A=T[E-1],_=T[E];for(let G=0;G<10;G++)h.quad(A[G],A[(G+1)%10],_[(G+1)%10],_[G])}return S},f=a(28.33,1.875,1.015),l=r([a(28.28,1.83,0),a(28.29,1.87,.48),a(28.31,1.89,.82),f,a(28.43,1.84,1.19),a(28.47,1.79,1.36),a(28.46,1.81,1.58),a(28.41,1.84,1.74),a(28.34,1.87,1.88)],.064,.026),b=[r([f,a(28.27,1.89,1.14),a(28.2,1.87,1.23),a(28.03,1.85,1.26),a(27.79,1.82,1.39)],.044,.019),r([l[24],a(28.49,1.77,1.24),a(28.53,1.73,1.37)],.022,.006),r([l[48],a(28.23,1.86,1.93),a(28.06,1.85,2.04),a(27.94,1.82,2.18),a(27.81,1.81,2.42)],.029,.012),r([l[43],a(28.43,1.78,1.96),a(28.39,1.76,2.11),a(28.32,1.79,2.32)],.019,.005),r([l[17],a(28.33,1.78,.99),a(28.24,1.77,1.15)],.015,.005)];for(const M of b)for(let z=0;z<7;z++){const k=M[Math.round((M.length-1)*(.13+.14*z))],p=new et((c()-.5)*.27,c()*.22-.075,(c()-.5)*.27);d(k,k.clone().add(p).addScaledVector(new et(s.cx,0,s.cz),-.105))}for(let M=0;M<13;M++){const z=18.65+.1*M,k=Math.max(1.04,1.32-.341*(z-18.55)),p=a(z,k,.15),y=a(z,k,.35+c()*.09);w(p,y,.016,.011);for(let S=0;S<11;S++){const P=S*2.4+c()*.3,T=a(z+.105*Math.cos(P),k+.15*Math.sin(P),.43+c()*.21);d(p.clone().lerp(y,.35+.065*S),T)}}const g=new Fo;g.setAttribute("position",new ye([0,0,0,-.28,.36,-.075,-.19,.69,-.06,0,1,-.2,.19,.69,-.06,.28,.36,-.075,0,.47,.015],3)),g.setAttribute("uv",new ye([.5,0,0,.36,.16,.69,.5,1,.84,.69,1,.36,.5,.47],2)),g.setIndex([0,1,6,1,2,6,2,3,6,3,4,6,4,5,6,5,0,6]),g.computeVertexNormals();const x=new Gr(g,o.leaves,i.length);i.forEach((M,z)=>{x.setMatrixAt(z,M),x.setColorAt(z,u[z])});const v=new B0(h.build(),o.bark);v.name="elena-grille-cane",x.name="elena-grille-leaves";for(const M of[v,x])M.castShadow=M.receiveShadow=!0,e.add(M)}const I3=new Set(wa.map(e=>e.id)),A3=new Set(["6465301UF1366N_part2","6465301UF1366N_part3","6465301UF1366N_part4","6465801UF1366N_part2","6465801UF1366N_part3"]),y0=(e,o,t)=>[e,o,t],_0=(e,o,t)=>new et(e,o,t);function _3(){const e=P0({key:"x3-plaster-clean",surface:`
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
}`});return e.name="x3-plaster-clean",e}function Xo(e){const o=[];for(const t of e){const n=o[o.length-1];(!n||Math.hypot(t[0]-n[0],t[1]-n[1])>.02)&&o.push([t[0],t[1]])}for(;o.length>1;){const t=o[0],n=o[o.length-1];if(Math.hypot(t[0]-n[0],t[1]-n[1])<=.02)o.pop();else break}return o}function sn(e,o){return vo(e)>0===o?e:[...e].reverse()}function G3(e){if(e.length<3||e.length>10)return!1;let o=0;for(let t=0;t<e.length;t++){const n=e[t],s=e[(t+1)%e.length],a=e[(t+2)%e.length],c=(s[0]-n[0])*(a[1]-s[1])-(s[1]-n[1])*(a[0]-s[0]);if(Math.abs(c)<1e-4)continue;const h=c>0?1:-1;if(o===0)o=h;else if(o!==h)return!1}return o!==0}function pn(e){let o=1/0;for(const[t,n]of e)o=Math.min(o,ft(t,n));return Number.isFinite(o)?o:-1}function xt(e,o,t,n,s,a,c,h,i,u=h){if(a<=1e-4||c<=1e-4||i<=h)return;const m=-s,w=n,d=a*.5,r=c*.5,f=(z,k)=>[o+n*z+m*k,t+s*z+w*k],l=f(-d,-r),b=f(d,-r),g=f(d,r),x=f(-d,r),v=h-u,M=(z,k)=>e.quad(y0(z[0],h,z[1]),y0(k[0],h,k[1]),y0(k[0],i,k[1]),y0(z[0],i,z[1]),0,v);M(b,l),M(g,b),M(x,g),M(l,x),e.quad(y0(l[0],i,l[1]),y0(x[0],i,x[1]),y0(g[0],i,g[1]),y0(b[0],i,b[1])),e.quad(y0(b[0],h,b[1]),y0(g[0],h,g[1]),y0(x[0],h,x[1]),y0(l[0],h,l[1]))}function re(e,o,t,n,s,a,c=s,h=a,i=Math.min(s,c),u=e,m=e){const w=t[0]-o[0],d=t[1]-o[1],r=Math.hypot(w,d);if(r<.01||a<=s||h<=c)return;const f=w/r,b=-(d/r)*n*.5,g=f*n*.5,x=[o[0]-b,o[1]-g],v=[o[0]+b,o[1]+g],M=[t[0]-b,t[1]-g],z=[t[0]+b,t[1]+g],k=s-i,p=c-i;u.quadUV(y0(M[0],c,M[1]),y0(x[0],s,x[1]),y0(x[0],a,x[1]),y0(M[0],h,M[1]),[0,p],[r,k],[r,a-i],[0,h-i]),m.quadUV(y0(v[0],s,v[1]),y0(z[0],c,z[1]),y0(z[0],h,z[1]),y0(v[0],a,v[1]),[0,k],[r,p],[r,h-i],[0,a-i]),e.quadUV(y0(x[0],s,x[1]),y0(v[0],s,v[1]),y0(v[0],a,v[1]),y0(x[0],a,x[1]),[0,k],[n,k],[n,a-i],[0,a-i]),e.quadUV(y0(z[0],c,z[1]),y0(M[0],c,M[1]),y0(M[0],h,M[1]),y0(z[0],h,z[1]),[0,p],[n,p],[n,h-i],[0,h-i]),e.quad(y0(x[0],a,x[1]),y0(v[0],a,v[1]),y0(z[0],h,z[1]),y0(M[0],h,M[1])),e.quad(y0(M[0],c,M[1]),y0(z[0],c,z[1]),y0(v[0],s,v[1]),y0(x[0],s,x[1]))}function Pe(e,o,t,n,s,a=s,c=.08){const h=t[0]-o[0],i=t[1]-o[1],u=Math.hypot(h,i);if(u<.01)return;const m=h/u,w=i/u,d=-w,r=m,f=.02,l=[o[0]-m*f,o[1]-w*f],b=[t[0]+m*f,t[1]+w*f],g=n*.5,x=n*.34,v=c*.42;za(e,[[y0(l[0]-d*g,s,l[1]-r*g),y0(l[0]-d*g,s+v,l[1]-r*g),y0(l[0]+d*g,s+v,l[1]+r*g),y0(l[0]+d*g,s,l[1]+r*g)],[y0(b[0]-d*g,a,b[1]-r*g),y0(b[0]-d*g,a+v,b[1]-r*g),y0(b[0]+d*g,a+v,b[1]+r*g),y0(b[0]+d*g,a,b[1]+r*g)]]),za(e,[[y0(l[0]-d*g,s+v,l[1]-r*g),y0(l[0]-d*x,s+c,l[1]-r*x),y0(l[0]+d*x,s+c,l[1]+r*x),y0(l[0]+d*g,s+v,l[1]+r*g)],[y0(b[0]-d*g,a+v,b[1]-r*g),y0(b[0]-d*x,a+c,b[1]-r*x),y0(b[0]+d*x,a+c,b[1]+r*x),y0(b[0]+d*g,a+v,b[1]+r*g)]])}function yo(e,o,t,n,s,a=[],c=n){const h=Xo(t),i=vo(h);if(h.length<3||Math.abs(i)<.1||s<=n)return;const u=i>0?h:[...h].reverse(),m=a.map(Xo).filter(r=>r.length>=3&&Math.abs(vo(r))>.05).map(r=>vo(r)<0?r:[...r].reverse());o.horizontal(u,s,!0,void 0,m),e.horizontal(u,n,!1,void 0,m);const w=n-c,d=(r,f)=>{const b=vo(r)>0===f?r:[...r].reverse();for(let g=0;g<b.length;g++){const x=b[g],v=b[(g+1)%b.length];Math.hypot(v[0]-x[0],v[1]-x[1])<1e-4||e.quad(y0(v[0],n,v[1]),y0(x[0],n,x[1]),y0(x[0],s,x[1]),y0(v[0],s,v[1]),0,w)}};d(u,!0);for(const r of m)d(r,!1)}function T3(e,o,t,n,s=[]){const a=Xo(t);if(a.length<3||Math.abs(vo(a))<.25)return;const c=sn(a,!0),h=s.map(Xo).filter(i=>i.length>=3&&Math.abs(vo(i))>.1).map(i=>sn(i,!1));for(let i=0;i<c.length;i++){const u=c[i],m=c[(i+1)%c.length],w=m[0]-u[0],d=m[1]-u[1],r=Math.hypot(w,d);if(r<.1)continue;const f=d/r,l=-w/r,b=(u[0]+m[0])*.5+f*.06,g=(u[1]+m[1])*.5+l*.06;xt(o,b,g,w/r,d/r,r+.16,.24,n-.06,n+.14)}if(h.length===0&&G3(c)){const[i,u]=Ls(c),m=n+.12,w=n+.72,d=c.map(([f,l])=>[it(f,i,.34),it(l,u,.34)]),r=c.map(([f,l])=>{const b=f-i,g=l-u,x=Math.hypot(b,g)||1;return[f+b/x*.14,l+g/x*.14]});for(let f=0;f<c.length;f++){const l=(f+1)%c.length;e.quad(y0(r[l][0],m,r[l][1]),y0(r[f][0],m,r[f][1]),y0(d[f][0],w,d[f][1]),y0(d[l][0],w,d[l][1]))}e.horizontal(d,w,!0)}else yo(e,e,c,n+.02,n+.24,h)}function zi(e,o,t,n,s,a,c,h,i,u,m,w=!0){const d=o(e.base.glass),r=o(e.base.timberDark),f=o(e.plaster);xt(d,t+c*.02,n+h*.02,s,a,u,.04,i+.04,i+m-.04),xt(r,t+c*.032,n+h*.032,s,a,u+.06,.05,i,i+.05),xt(r,t+c*.032,n+h*.032,s,a,u+.06,.05,i+m-.05,i+m);for(const l of[-.5,0,.5])xt(r,t+s*(l*u)+c*.035,n+a*(l*u)+h*.035,s,a,.045,.05,i+.04,i+m-.04);if(xt(f,t+c*.055,n+h*.055,s,a,u+.14,.11,i-.05,i+.01),w){const l=u*.44;for(const b of[-1,1]){const g=b*(u*.5+l*.5+.03);xt(r,t+s*g+c*.04,n+a*g+h*.04,s,a,l,.04,i+.02,i+m-.02)}}}function Rs(e,o,t,n,s,a,c,h,i,u,m,w,d=.035){xt(t(e),n+h*(d*.5),s+i*(d*.5),a,c,m+.05,d,u-w*.5-.025,u+w*.5+.025),xt(t(o),n+h*(d+.012),s+i*(d+.012),a,c,m,.024,u-w*.5,u+w*.5)}function Xe(e,o,t,n,s,a,c=s,h=a){const i=t[0]-o[0],u=t[1]-o[1],m=Math.hypot(i,u);if(m<.16)return;const w=a-.08,d=h-.08;if(w<=s+.05||d<=c+.05)return;const r=Math.min(.06,m*.15),f=i/m,l=u/m,b=[o[0]+f*r,o[1]+l*r],g=[t[0]-f*r,t[1]-l*r],x=Math.max(.02,n-.22);re(e,b,g,x,s,w,c,d)}function Si(e,o){const t=Xo(e),n=Math.abs(vo(t));if(t.length<3||n<1)return null;const s=sn(t,!0),a=s.length,c=[];for(let i=0;i<a;i++){const u=s[(i-1+a)%a],m=s[i],w=s[(i+1)%a],d=m[0]-u[0],r=m[1]-u[1],f=Math.hypot(d,r),l=w[0]-m[0],b=w[1]-m[1],g=Math.hypot(l,b);if(f<1e-4||g<1e-4)return null;const x=-r/f,v=d/f,M=-b/g,z=l/g,k=x+M,p=v+z,y=Math.hypot(k,p);if(y<.001)c.push([m[0]+x*o,m[1]+v*o]);else{const S=k/y,P=p/y,T=S*x+P*v,E=Ne(o/Math.max(.35,T),o*.5,o*2.4);c.push([m[0]+S*E,m[1]+P*E])}}if(vo(c)<Math.max(.25,n*.2))return null;for(const i of c)if(!be(i[0],i[1],s))return null;return c}function Ws(e,o,t,n,s=.14){const a=n-.08;if(a<=t+.1)return;const c=Si(o,s)??Si(o,s*.65);if(c){yo(e,e,c,t,a);return}const h=sn(Xo(o),!0);for(let i=0;i<h.length;i++){const u=h[i],m=h[(i+1)%h.length],w=m[0]-u[0],d=m[1]-u[1],r=Math.hypot(w,d);if(r<.6)continue;const f=-d/r,l=w/r,b=w/r,g=d/r,x=[u[0]+b*.2+f*s,u[1]+g*.2+l*s],v=[m[0]-b*.2+f*s,m[1]-g*.2+l*s];be((x[0]+v[0])*.5,(x[1]+v[1])*.5,h)&&re(e,x,v,.04,t,a)}}function E3(e,o,t,n,s,a,c,h){const i=Math.hypot(n,s)||1,u=n/i,w=s/i,d=-u,r=c*.5,f=h*.5,l=y0(o-w*r,a-f,t-d*r),b=y0(o+w*r,a-f,t+d*r),g=y0(o+w*r,a+f,t+d*r),x=y0(o-w*r,a+f,t-d*r);e.quadUV(l,b,g,x,[0,0],[1,0],[1,1],[0,1])}function ls(e,o,t,n,s,a,c,h,i,u,m=.024,w,d=.025){const r=Math.hypot(a,c)||1,f=a/r,l=c/r,b=l,g=-f;if(w){const x=Math.max(.014,m-.004);xt(o(w),n+f*(x*.5+.002),s+l*(x*.5+.002),b,g,i+d*2,x,h-u*.5-d,h+u*.5+d)}E3(o(e.sign(t)),n+f*m,s+l*m,f,l,h,i,u)}function D3(e,o,t,n,s,a,c){const h=Math.hypot(s,a)||1,i=s/h,u=a/h,m=-u,w=i,d=o(e.base.ironBlack),r=o(e.base.timberDark),f=1.65;for(const l of[-.72,.72]){const b=t+m*l,g=n+w*l;xt(d,b+i*.2,g+u*.2,m,w,.055,.06,c-.06,c+.44),xt(d,b-i*.22,g-u*.22,m,w,.055,.06,c-.06,c+.44),xt(d,b-i*.01,g-u*.01,m,w,.05,.48,c+.41,c+.46),xt(d,b+i*.02,g+u*.02,m,w,.045,.42,c+.61,c+.65),xt(d,b+i*.2,g+u*.2,m,w,.045,.045,c+.44,c+.63),qt(d,_0(b-i*.22,c+.42,g-u*.22),_0(b-i*.31,c+.86,g-u*.31),.022,.018,6)}xt(d,t,n,m,w,f-.16,.04,c+.38,c+.42);for(const l of[.18,.06,-.06,-.18])xt(r,t+i*l,n+u*l,m,w,f,.085,c+.44,c+.475);for(const[l,b]of[[-.24,.56],[-.27,.69],[-.3,.82]])xt(r,t+i*l,n+u*l,m,w,f,.045,c+b-.04,c+b+.04)}function Pi(e,o,t,n,s,a,c=1.36,h=1.02,i=1.32){const u=o(e.greyBin),m=o(e.base.ironBlack),w=o(e.base.steel),d=ft(t,n),r=-a,f=s,l=.1;for(const x of[-c*.38,c*.38])for(const v of[-h*.36,h*.36]){const M=t+s*x+r*v,z=n+a*x+f*v;xt(m,M,z,s,a,.18,.08,d-.01,d+l*2)}const b=d+l*1.8,g=d+i-.14;xt(u,t,n,s,a,c,h,b,g,d),xt(u,t,n,s,a,c+.08,h+.08,g-.08,g+.02,d);for(const x of[-c*.28,0,c*.28])xt(u,t+s*x,n+a*x,s,a,.06,h+.05,b+.08,g-.08,d);xt(m,t,n,s,a,c+.04,h+.04,g+.02,g+.12),xt(m,t,n,s,a,c-.08,h-.14,g+.12,d+i);for(const x of[-1,1])xt(w,t+s*(x*(c*.5+.05)),n+a*(x*(c*.5+.05)),s,a,.08,.08,g-.24,g-.16)}function q3(e,o,t,n,s,a,c,h,i,u,m){const w=o(e.plaster),d=o(e.base.glass),r=o(e.base.timberDark),f=o(e.base.ironGreen),l=u*.5,b=i+m-l,g=10;for(let v=0;v<g;v++){const M=-l+u*v/g,z=-l+u*(v+1)/g,k=(M+z)*.5,p=Math.sqrt(Math.max(0,l*l-k*k)),y=z-M+.004;xt(d,t+s*k+c*.02,n+a*k+h*.02,s,a,y,.04,i+.03,b+p);const S=l+.07,P=Math.sqrt(Math.max(0,S*S-k*k));xt(w,t+s*k+c*.04,n+a*k+h*.04,s,a,y+.01,.06,b+p,b+P)}xt(w,t+c*.06,n+h*.06,s,a,u+.2,.12,i-.07,i+.02);for(const v of[-1,1])xt(r,t+s*(v*(l+.02))+c*.03,n+a*(v*(l+.02))+h*.03,s,a,.05,.05,i,b);const x=.065;for(const v of[-.72,-.36,0,.36,.72]){const M=v*l,z=b+Math.sqrt(Math.max(0,l*l-M*M))-.02;qt(f,_0(t+s*M+c*x,i+.01,n+a*M+h*x),_0(t+s*M+c*x,z,n+a*M+h*x),.012,.012,6)}for(const v of[i+.35,b])qt(f,_0(t-s*l+c*x,v,n-a*l+h*x),_0(t+s*l+c*x,v,n+a*l+h*x),.012,.012,6)}function ta(e,o,t,n,s,a,c,h,i,u,m,w=.22){const d=o(e.plaster),r=o(e.base.glass),f=o(e.base.ironBlack),l=o(e.base.timberDark),b=u*.5,g=Math.min(b,m*w),x=i+m-g,v=10;for(let M=0;M<v;M++){const z=-b+u*M/v,k=-b+u*(M+1)/v,p=(z+k)*.5,y=k-z+.004,S=p/b,P=x+g*Math.sqrt(Math.max(0,1-S*S));xt(f,t+s*p+c*.018,n+a*p+h*.018,s,a,y,.036,i+.02,P),xt(r,t+s*p+c*.032,n+a*p+h*.032,s,a,y,.022,i+.05,P-.03);const T=b+.08,E=p/T,A=x+(g+.08)*Math.sqrt(Math.max(0,1-E*E));xt(d,t+s*p+c*.048,n+a*p+h*.048,s,a,y+.012,.08,P,A)}for(const M of[-1,1])xt(d,t+s*(M*(b+.045))+c*.042,n+a*(M*(b+.045))+h*.042,s,a,.09,.075,i,x+.02),xt(l,t+s*(M*(b-.02))+c*.038,n+a*(M*(b-.02))+h*.038,s,a,.036,.035,i+.03,x);xt(l,t+c*.04,n+h*.04,s,a,.036,.035,i+.03,i+m-.04),xt(d,t+c*.06,n+h*.06,s,a,u+.2,.12,i-.055,i+.015),xt(f,t+c*.04,n+h*.04,s,a,u+.14,.04,i-.075,i-.055)}function j3(e,o){const t=zr.planters.find(d=>d.id==="cervantes-east-north-thuja-planter");if(!t)throw new Error("Cervantes thuja planter is missing from data/cervantes_lane_edges.json");const n=o(e.plaster),s=o(e.base.soil),[a,c]=t.s,h=t.wall*.5,i=t.o[0]-h,u=t.o[1]+h,m=(i+u)*.5,w=(d,r,f,l,b)=>{const g=ae(d[0],d[1]),x=ae(r[0],r[1]),v=ft(g[0],g[1]),M=ft(x[0],x[1]);re(f,g,x,l,v-.3,v+b,M-.3,M+b)};w([a,i],[c,i],n,t.wall,t.height),w([a,u],[c,u],n,t.wall,t.height),w([a+h,i-h],[a+h,u+h],n,t.wall,t.height),w([c-h,i-h],[c-h,u+h],n,t.wall,t.height),w([a+h,m],[c-h,m],s,Math.abs(i-u)-t.wall,t.height-.06)}function R3(e,o,t){const n=o(e.base.ironBlack),s=o(e.base.steel),[a,c]=Mo.wall.points,h=Co(Mo.wall.top),i=.26,u=Math.max(1,Math.round(Ta/12)),m=(c[0]-a[0])/Ta,w=(c[1]-a[1])/Ta,d=Array.from({length:u+1},(z,k)=>{const p=k/u,y=it(a[0],c[0],p),S=it(a[1],c[1],p),P=i*.5;return{u:p*Ta,g:ft(y,S),left:[y+w*P,S-m*P],right:[y-w*P,S+m*P]}}),r=(z,k,p,y,S,P)=>t.quadUV(y0(z[0],k-.3,z[1]),y0(y[0],S-.3,y[1]),y0(y[0],h,y[1]),y0(z[0],h,z[1]),[p,-.3],[P,-.3],[P,h-S],[p,h-k]);for(let z=0;z<u;z++){const k=d[z],p=d[z+1];r(p.left,p.g,p.u,k.left,k.g,k.u),r(k.right,k.g,k.u,p.right,p.g,p.u)}const f=d[0],l=d[u];r(f.left,f.g,0,f.right,f.g,i),r(l.right,l.g,0,l.left,l.g,i),Pe(t,a,c,i+.08,h,h,.09);const b=Math.min(...d.map(z=>z.g))-.3;Xe(o(e.plaster),a,c,i,b,h);const g=Go.ax,x=Go.az,v=-Go.cx,M=-Go.cz;for(const z of[-2.5,-3.25,-4,-4.75,-5.5]){const[k,p]=Re(z,i*.5),S=ft(k,p)+.16,P=.24;xt(t,k+v*.01,p+M*.01,g,x,P+.07,.03,S-.035,S+P+.035),xt(n,k+v*.022,p+M*.022,g,x,P,.024,S,S+P);for(const T of[.33,.67])xt(s,k+v*.034,p+M*.034,g,x,P-.02,.014,S+P*T-.01,S+P*T+.01)}}function W3(e,o,t){const n=o(e.plaster),s=o(e.base.terracotta),a=Mo.gatehouse.ring,[c,h]=Ls(a),i=ft(c,h),u=pn(a),m=i+Mo.gatehouse.height;yo(t,t,a,u-.3,m,[],i),Ws(n,a,u-.3,m,.14);const w=sn(Xo(a),!0);for(let d=0;d<w.length;d++){const r=w[d],f=w[(d+1)%w.length],l=f[0]-r[0],b=f[1]-r[1],g=Math.hypot(l,b),x=b/g,v=-l/g;xt(s,(r[0]+f[0])*.5+x*.05,(r[1]+f[1])*.5+v*.05,l/g,b/g,g+.16,.16,m-.14,m-.03),Pe(t,r,f,.3,m,m,.1)}for(const d of qo.windows){const r=a[d.face[0]],f=a[d.face[1]],l=f[0]-r[0],b=f[1]-r[1],g=Math.hypot(l,b),x=l/g,v=b/g;let M=b/g,z=-l/g;const k=it(r[0],f[0],d.along),p=it(r[1],f[1],d.along);(k-c)*M+(p-h)*z<0&&(M=-M,z=-z),q3(e,o,k,p,x,v,M,z,i+d.sill,d.width,d.height)}{const d=qo.plaque,r=a[d.face[0]],f=a[d.face[1]],l=f[0]-r[0],b=f[1]-r[1],g=Math.hypot(l,b),x=l/g,v=b/g;let M=b/g,z=-l/g;const k=it(r[0],f[0],d.along),p=it(r[1],f[1],d.along);(k-c)*M+(p-h)*z<0&&(M=-M,z=-z),Rs(e.base.ceramicWhite,e.base.ceramicBlue,o,k,p,x,v,M,z,i+d.y,d.width,d.height)}for(const d of qo.wings){const r=d.from,f=d.to,l=ft(r[0],r[1]),b=ft(f[0],f[1]);re(t,r,f,d.thickness,l-.3,l+d.heights[0],b-.3,b+d.heights[1],Math.min(l,b)),Pe(t,r,f,d.thickness+.06,l+d.heights[0],b+d.heights[1],.07),Xe(n,r,f,d.thickness,l-.3,l+d.heights[0],b-.3,b+d.heights[1])}{const[d,r]=qo.plinth.at,[f,l]=qo.plinth.face,b=Math.hypot(f,l)||1,g=f/b,x=l/b,v=-x,M=g,z=ft(d,r),k=qo.plinth.width,p=qo.plinth.height,y=qo.plinth.depth;xt(t,d,r,v,M,k,y,z-.3,z+p,z),xt(n,d,r,v,M,k-.16,y-.16,z-.3,z+p-.06,z),xt(t,d,r,v,M,k+.08,y+.08,z+p,z+p+.06,z),ls(e,o,"picasso",d+g*(y*.5),r+x*(y*.5),g,x,z+p-.21,1.14,.24,.02,e.base.ceramicWhite,.012)}{const d=qo.pillar,[r,f]=[-111.8,-64.1],[l,b]=d.face,g=Math.hypot(l,b)||1,x=l/g,v=b/g,M=-v,z=x,k=ft(r,f)+.22,p=.38,y=1.55;xt(n,r,f,M,z,p,p,k-.5,k+y,k),xt(n,r,f,M,z,p+.07,p+.07,k+y,k+y+.055,k);const S=r+x*(p*.5),P=f+v*(p*.5);Rs(e.base.ironBlack,e.base.ceramicWhite,o,S,P,M,z,x,v,k+y*.68,p*.72,.22,.018),Rs(e.base.ceramicWhite,e.disabledBlue,o,S,P,M,z,x,v,k+y*.48,p*.66,.13,.018)}{const d=[[-153,-43],[-138,-52],[-129,-57.1],[-121.6,-61.2],[-119.9,-62.28],[-118.4,-63.2],[-117.1,-64.15],[-115.8,-65.25],[-113.6,-66.3]];for(let E=0;E+1<d.length;E++){const A=d[E],_=d[E+1],G=ft(A[0],A[1]),q=ft(_[0],_[1]),R=G+2.05,D=q+2.05;re(t,A,_,.26,G-.35,R,q-.35,D,Math.min(G,q)),Pe(t,A,_,.32,R,D,.07),Xe(n,A,_,.26,G-.35,R,q-.35,D)}const r=qo.juanGrisMouth,[f,l]=r.plaque.face,b=-l,g=f,[x,v]=r.plaque.at,M=ft(x,v);ls(e,o,"juangris",x+f*.13,v+l*.13,f,l,M+r.plaque.y+.14,r.plaque.width,r.plaque.height,.025,e.base.ceramicWhite,.012);const[z,k]=r.planter.at,p=ft(z,k);xt(t,z,k,b,g,r.planter.width,r.planter.depth,p-.25,p+r.planter.height,p),xt(o(e.base.soil),z,k,b,g,r.planter.width-.14,r.planter.depth-.14,p+r.planter.height-.04,p+r.planter.height+.02);const[y,S]=r.cctv.at,P=ft(y,S),T=o(e.base.steel);qt(T,_0(y,P-.2,S),_0(y,P+r.cctv.poleHeight+.6,S),.025,.022,8),xt(o(e.base.painted),y+f*.1,S+l*.1,b,g,.14,.16,P+r.cctv.poleHeight+.48,P+r.cctv.poleHeight+.6)}{const d=o(e.base.ironBlack),r=o(e.base.glass),f=[-108.34,-73.47],l=.918,b=-.397,g=-.397,x=-.918,v=-g,M=-x,z=(U,$)=>[f[0]+l*U+g*$,f[1]+b*U+x*$],k=z(4,4.4),p=z(30.5,4.4),y=ft(k[0],k[1]),S=ft(p[0],p[1]);re(t,k,p,.26,y-.7,y+1.25,S-.7,S+1.25,Math.min(y,S)),Pe(t,k,p,.32,y+1.25,S+1.25,.06),Xe(n,k,p,.26,y-.7,y+1.25,S-.7,S+1.25);const P=z(17.5,11.05),T=ft(P[0],P[1]),E=24,A=8.5,_=7.4;xt(t,P[0],P[1],l,b,E,A,T-1,T+_,T),xt(n,P[0],P[1],l,b,E-.32,A-.32,T-1,T+_-.1,T);const G=z(17.5-E*.5,6.8),q=z(17.5+E*.5,6.8),R=z(17.5-E*.5,15.3),D=z(17.5+E*.5,15.3),j=T+_+.42;for(const[U,$]of[[G,q],[q,D],[D,R],[R,G]])re(t,U,$,.3,T+_-.05,j),Pe(t,U,$,.38,j,j,.07);const W=z(25.2,11.4),C=_+1.35;xt(t,W[0],W[1],l,b,7.2,7.6,T+_-.2,T+C,T),xt(t,W[0],W[1],l,b,7.46,7.86,T+C,T+C+.08,T);const B=z(22.6,6.8),O=ft(B[0],B[1]);xt(d,B[0]+v*.03,B[1]+M*.03,l,b,2.35,.08,O-.05,O+2.55),xt(t,B[0]+v*.08,B[1]+M*.08,l,b,2.65,.14,O+2.55,O+2.75),xt(d,B[0]+v*.03,B[1]+M*.03,l,b,1.85,.08,O+3.45,O+5.75),xt(r,B[0]+v*.05,B[1]+M*.05,l,b,1.68,.04,O+3.5,O+5.68),xt(t,B[0]+v*.34,B[1]+M*.34,l,b,2.25,.68,O+3.28,O+3.45);const F=[B[0]-l*1.05+v*.62,B[1]-b*1.05+M*.62],V=[B[0]+l*1.05+v*.62,B[1]+b*1.05+M*.62];qt(d,_0(F[0],O+4.42,F[1]),_0(V[0],O+4.42,V[1]),.022,.022,6);for(let U=0;U<=6;U++){const $=U/6,H=it(F[0],V[0],$),ct=it(F[1],V[1],$);qt(d,_0(H,O+3.45,ct),_0(H,O+4.42,ct),.012,.012,5)}for(const U of[10.5,16.5]){const $=z(U,6.8);ta(e,o,$[0],$[1],l,b,v,M,T+4.15,1.25,1.35,.16)}}}function C3(e,o,t){const n=o(e.plaster),s=o(e.binDado),a=o(e.concrete),c=o(e.base.timberGreen),h=o(e.base.ironGreen),i=o(e.base.ironBlack),u=o(e.base.steel),m=o(e.base.lifeRing),w=o(e.base.glass),d=o(e.base.painted),r=He.binYard,f=r.front[0],l=r.front[1],b=r.northEnd[1],g=r.southEnd[1],x=r.roadFace[0],v=r.roadFace[1],M=ft((f[0]+l[0])*.5,(f[1]+l[1])*.5),z=M+2.65,k=r.thickness;yo(a,a,[f,l,b,x,v],M-.3,M+.02,[],M);{const[S,P]=Re(-11,-1.6),[T,E]=Re(-3,-1.6);re(i,[S,P],[T,E],.12,M-.02,M+.03)}const y=(S,P,T)=>{const E=Math.hypot(P[0]-S[0],P[1]-S[1])||1;return[S[0]+(P[0]-S[0])*T/E,S[1]+(P[1]-S[1])*T/E]};{const S=Math.hypot(l[0]-f[0],l[1]-f[1]),P=(l[0]-f[0])/S,T=(l[1]-f[1])/S,E=T,A=-P,_=r.doorway.at-r.doorway.width*.5,G=r.doorway.at+r.doorway.width*.5,q=M+r.doorway.height,R=y(f,l,_),D=y(f,l,G);re(t,f,R,k,M-.3,z,M-.3,z,M,t,s),re(t,D,l,k,M-.3,z,M-.3,z,M,t,s),re(t,R,D,k,q,z,q,z,M,t,s),Pe(t,f,l,k+.06,z,z,.07),Xe(n,f,R,k,M-.3,z),Xe(n,D,l,k,M-.3,z),Xe(n,R,D,k,q,z);const j=y(f,l,r.doorway.at);xt(i,j[0],j[1],P,T,r.doorway.width,.08,M-.05,q);for(const C of[-1,1]){const B=C*(r.doorway.width*.25);xt(c,j[0]+P*B+E*.03,j[1]+T*B+A*.03,P,T,r.doorway.width*.48,.05,M+.02,q-.02),xt(u,j[0]+P*(C*.08)+E*.065,j[1]+T*(C*.08)+A*.065,P,T,.025,.035,M+.95,M+1.15)}const W=(C,B)=>{const[O,F]=y(f,l,C);return[O+E*(k*.5),F+A*(k*.5),M+B]};{const[C,B,O]=W(5.5,1.93);ls(e,o,"rubbish",C,B,E,A,O,.72,.92,.026,e.base.steel,.018)}{const[C,B,O]=W(7.6,1.69);ls(e,o,"moto-p",C,B,E,A,O,.54,.54,.022,e.base.ceramicWhite,.008)}{const[C,B,O]=W(8.9,1.28);xt(m,C+E*.09,B+A*.09,P,T,.37,.18,O-.38,O+.38),xt(w,C+E*.185,B+A*.185,P,T,.16,.02,O+.04,O+.24);const[F,V,U]=W(8.95,2.06);ls(e,o,"extintor",F,V,E,A,U,.26,.34,.022,e.base.ceramicWhite,.008)}for(const C of[6.3,7.35,8.4]){const[B,O]=y(f,l,C),F=ft(B,O),V=.76,U=.16,$=B+E*(k*.5),H=O+A*(k*.5);xt(i,$+E*.009,H+A*.009,P,T,V,.02,F+.005,F+U),xt(t,$+E*.02,H+A*.02,P,T,V+.16,.032,F+U,F+U+.04);for(const ct of[-1,1])xt(t,$+P*(ct*(V*.5+.045))+E*.02,H+T*(ct*(V*.5+.045))+A*.02,P,T,.09,.032,F-.02,F+U+.04)}{const[C,B,O]=W(3.24,1.97);xt(d,C+E*.06,B+A*.06,P,T,.3,.12,O-.23,O+.23),xt(m,C+E*.115,B+A*.115,P,T,.2,.02,O-.15,O+.15)}{const[C,B]=y(f,l,9.1);xt(t,C+E*(k*.5+.25),B+A*(k*.5+.25),P,T,1,.5,M-.25,M+.45,M),xt(o(e.base.soil),C+E*(k*.5+.25),B+A*(k*.5+.25),P,T,.86,.36,M+.41,M+.46)}}{const S=Math.min(ft(l[0],l[1]),ft(b[0],b[1]));re(t,l,b,k,S-.3,z,S-.3,z,M,t,s),Pe(t,l,b,k+.06,z,z,.07),Xe(n,l,b,k,S-.3,z)}{const S=ft(f[0],f[1]),P=ft(g[0],g[1]);re(t,f,g,k,S-.3,z,P-.3,z,M,s,t),Pe(t,f,g,k+.06,z,z,.07),Xe(n,f,g,k,S-.3,z,P-.3,z)}{const S=x[0]-b[0],P=x[1]-b[1],T=Math.hypot(S,P),E=S/T,A=P/T,_=-A,G=E,q=[b[0]+_*.16,b[1]+G*.16],R=[x[0]+_*.16,x[1]+G*.16];re(s,q,R,.06,M-.05,Math.min(z,Co(Mo.wall.top)),M-.05,Math.min(z,Co(Mo.wall.top)),M,s,s);const[D,j]=Re(-.75,-.2);Rs(e.base.ironBlack,e.base.ceramicWhite,o,D,j,E,A,_,G,M+1.45,.7,.68)}{const S=Math.hypot(v[0]-x[0],v[1]-x[1]),P=(v[0]-x[0])/S,T=(v[1]-x[1])/S,E=T,A=-P,_=Math.min(ft(x[0],x[1]),ft(v[0],v[1])),G=r.streetDoor,q=Math.max(.02,G.at-G.width*.5),R=Math.min(S-.02,G.at+G.width*.5),D=y(x,v,q),j=y(x,v,R),W=_+G.height;q>.05&&(re(t,x,D,k,_-.3,z,_-.3,z,M,t,s),Xe(n,x,D,k,_-.3,z)),S-R>.05&&(re(t,j,v,k,_-.3,z,_-.3,z,M,t,s),Xe(n,j,v,k,_-.3,z)),re(t,D,j,k,W,z,W,z,M,t,s),Pe(t,x,v,k+.06,z,z,.07),Xe(n,D,j,k,W,z);const C=y(x,v,G.at);xt(i,C[0],C[1],P,T,G.width,.08,_-.05,W),xt(c,C[0]+E*(k*.5+.04),C[1]+A*(k*.5+.04),P,T,G.width+.1,.06,_+.02,W+.02);for(let V=-3;V<=3;V++){const U=V*(G.width/7);xt(h,C[0]+P*U+E*(k*.5+.075),C[1]+T*U+A*(k*.5+.075),P,T,.03,.018,_+.04,W)}const B=[x[0]-P*1.65+E*(k*.5+.09),x[1]-T*1.65+A*(k*.5+.09)],O=[v[0]-P*.35+E*(k*.5+.09),v[1]-T*.35+A*(k*.5+.09)];re(i,B,O,.14,W+.02,W+.14);for(const V of[-.52,.52])xt(u,C[0]+P*V+E*(k*.5+.08),C[1]+T*V+A*(k*.5+.08),P,T,.09,.08,W-.04,W+.09);const F=y(x,v,1.9);xt(d,F[0]+E*(k*.5+.04),F[1]+A*(k*.5+.04),P,T,.14,.08,_+1.15,_+1.38),xt(i,F[0]+E*(k*.5+.07),F[1]+A*(k*.5+.07),P,T,.16,.14,_+2.38,_+2.52)}{const S=f,P=[-41.6,30.35],T=ft(S[0],S[1]),E=ft(P[0],P[1]),A=2.05,_=1.55;re(t,S,P,.24,T-.3,T+A,E-.3,E+_,Math.min(T,E)),Pe(t,S,P,.3,T+A,E+_,.07),Xe(n,S,P,.24,T-.3,T+A,E-.3,E+_);const G=P[0]-S[0],q=P[1]-S[1],R=Math.hypot(G,q),D=G/R,j=q/R,W=-j,C=D,B=o(e.base.pot),O=o(e.base.soil),F=o(e.leaf);F.seed=.65;for(let V=0;V<5;V++){const U=.14+V*.18,$=it(S[0],P[0],U)+W*.2,H=it(S[1],P[1],U)+C*.2,rt=ft($,H)+1.05+V%2*.26;xt(B,$,H,D,j,.2,.16,rt-.16,rt-.04),xt(B,$,H,D,j,.26,.2,rt-.04,rt+.06),xt(O,$,H,D,j,.21,.15,rt+.04,rt+.08),xt(F,$+W*.02,H+C*.02,D,j,.24,.18,rt+.07,rt+.24)}}}function L3(e,o,t){const n=o(e.plaster),s=o(e.base.roof),a=o(e.maroonMetal),c=o(e.base.ironBlack),h=o(e.base.ironGreen),i=o(e.greyBin),u=o(e.base.steel),m=o(e.base.timberDark),w=o(e.base.timberBench),d=o(e.base.painted),r=He.recess.points,f=Co(He.recess.top);for(let l=0;l+1<r.length;l++){const b=r[l],g=r[l+1],x=ft(b[0],b[1]),v=ft(g[0],g[1]);re(t,b,g,He.recess.thickness,x-.3,f,v-.3,f,Math.min(x,v)),Pe(t,b,g,He.recess.thickness+.06,f,f,.07)}{const l=r[0],b=r[1],g=b[0]-l[0],x=b[1]-l[1],v=Math.hypot(g,x),M=g/v,z=x/v,k=z,p=-M,y=[l[0]+M*.65+k*.34,l[1]+z*.65+p*.34],S=[b[0]-M*.75+k*.34,b[1]-z*.75+p*.34],P=ft(y[0],y[1])+.12,T=ft(S[0],S[1])+.12,E=.44;re(t,y,S,.42,P-.3,P+E,T-.3,T+E,Math.min(P,T)),Pe(t,y,S,.5,P+E,T+E,.07),Xe(n,y,S,.42,P-.3,P+E,T-.3,T+E);for(const A of[.16,.22]){const _=l[0]+M*.155+k*A,G=l[1]+z*.155+p*A;qt(d,_0(_,P-.1,G),_0(_,f-.04,G),.02,.02,8)}}{const l=He.buildings[0],b=l.ring,g=Co(l.top),x=pn(b),[v,M]=Ls(b),z=ft(v,M)+.12;yo(n,n,b,x-.3,g,[],z);const k=sn(Xo(b),!0),p=k.map(([U,$])=>{const H=U-v,ct=$-M,rt=Math.hypot(H,ct)||1;return[U+H/rt*.18,$+ct/rt*.18]}),y=k.map(([U,$])=>[it(U,v,.32),it($,M,.32)]);yo(s,s,p,g-.06,g+.05);for(let U=0;U<p.length;U++){const $=(U+1)%p.length;s.quad(y0(p[$][0],g+.05,p[$][1]),y0(p[U][0],g+.05,p[U][1]),y0(y[U][0],g+.24,y[U][1]),y0(y[$][0],g+.24,y[$][1]))}s.horizontal(y,g+.24,!0);const S=b[3],P=b[2],T=P[0]-S[0],E=P[1]-S[1],A=Math.hypot(T,E),_=T/A,G=E/A,q=G,R=-_,D=Math.min(ft(S[0],S[1]),ft(P[0],P[1]))+.12,j=(U,$,H,ct)=>{const rt=S[0]+_*U,yt=S[1]+G*U,Tt=Math.min(D+H,g-.16);xt(c,rt+q*.02,yt+R*.02,_,G,$+.08,.05,D,Tt+.04,D),xt(a,rt+q*.036,yt+R*.036,_,G,$,.04,D+.02,Tt,D),ct&&xt(c,rt+q*.058,yt+R*.058,_,G,.03,.02,D+.02,Tt),Rs(e.base.ironBlack,e.yellowBin,o,rt+_*($*.26)+q*.055,yt+G*($*.26)+R*.055,_,G,q,R,(D+Tt)*.56,.18,.22,.018)};j(1.42,1.78,2.04,!0),j(3.38,.94,1.88,!1);const W=b[0],C=b[1],B=1.15,O=8,F=[.06,.35,.65,.94],V=[];for(const U of F){const $=[it(S[0],P[0],U),it(S[1],P[1],U)],H=[it(W[0],C[0],U),it(W[1],C[1],U)],ct=[];for(let rt=0;rt<=O;rt++){const yt=rt/O,Tt=g+.1+Math.sin(yt*Math.PI)*B;ct.push(_0(it($[0],H[0],yt),Tt,it($[1],H[1],yt)))}V.push(ct);for(let rt=0;rt<O;rt++)qt(h,ct[rt],ct[rt+1],.018,.018,6)}for(let U=1;U<O;U++)for(let $=0;$+1<V.length;$++)qt(h,V[$][U],V[$+1][U],.01,.01,5)}{const[l,b]=He.serviceGate.points,g=Math.min(ft(l[0],l[1]),ft(b[0],b[1]))+.12,x=g+He.serviceGate.height,v=b[0]-l[0],M=b[1]-l[1],z=Math.hypot(v,M),k=v/z,p=M/z,y=p,S=-k,P=(l[0]+b[0])*.5,T=(l[1]+b[1])*.5;xt(i,P,T,k,p,z,.08,g-.2,x),xt(c,P+y*.045,T+S*.045,k,p,.035,.025,g,x),xt(u,P+y*.045,T+S*.045,k,p,z+.06,.03,x-.05,x+.02)}{const l=He.buildings[1],b=l.ring,g=Co(l.top),x=pn(b),[v,M]=Ls(b),z=ft(v,M)+.12;yo(n,n,b,x-.3,g,[],z);const k=sn(Xo(b),!0);for(let D=0;D<k.length;D++)Pe(n,k[D],k[(D+1)%k.length],.24,g,g,.06);const p=b[3],y=b[2],S=y[0]-p[0],P=y[1]-p[1],T=Math.hypot(S,P),E=S/T,A=P/T,_=A,G=-E,q=(p[0]+y[0])*.5,R=(p[1]+y[1])*.5;xt(c,q+_*.02,R+G*.02,E,A,.86,.04,z+.4,g-.25),xt(i,q+_*.036,R+G*.036,E,A,.78,.03,z+.44,g-.29)}{const[l,b]=He.slattedGate.points,g=ft(l[0],l[1]),x=ft(b[0],b[1]),v=He.slattedGate.height,M=b[0]-l[0],z=b[1]-l[1],k=Math.hypot(M,z),p=M/k,y=z/k,S=y,P=-p;re(m,l,b,.08,g-.3,g+v,x-.3,x+v);const T=4;for(let A=0;A<=T;A++){const _=A/T,G=it(l[0],b[0],_),q=it(l[1],b[1],_),R=it(g,x,_);xt(c,G,q,p,y,.09,.14,R-.3,R+v+.04)}const E=15;for(let A=0;A<E;A++){const _=.12+A/E*(v-.2),G=[l[0]+S*.055,l[1]+P*.055],q=[b[0]+S*.055,b[1]+P*.055];re(w,G,q,.03,g+_,g+_+.09,x+_,x+_+.09)}}}function F3(e,o,t){const n=o(e.plaster),s=o(e.base.roof),a=o(e.base.terracotta),c=o(e.sandstone),h=o(e.concrete),i=o(e.base.ironBlack),u=o(e.base.ironGreen),m=o(e.base.steel),w=o(e.base.glass),d=o(e.base.timberDark),r=o(e.breezeBlock),f=Pr.buildings,l=z=>f.find(k=>k.id===z),b=He.hotelWing.ring,g=Co(He.hotelWing.top),x=pn(b);yo(t,s,b,x-.35,g,[],x),Ws(n,b,x-.35,g,.14);{const z=b[2],k=b[1],p=k[0]-z[0],y=k[1]-z[1],S=Math.hypot(p,y),P=p/S,T=y/S,E=-T,A=P;xt(a,(z[0]+k[0])*.5+E*.08,(z[1]+k[1])*.5+A*.08,P,T,S+.2,.24,g-.14,g+.08);{const R=[z[0]+P*6+E*.14,z[1]+T*6+A*.14],D=[z[0]+P*27+E*.14,z[1]+T*27+A*.14],j=ft(R[0],R[1]),W=ft(D[0],D[1]);re(c,R,D,.26,j-.3,j+.72,W-.3,W+.72,Math.min(j,W)),Pe(h,R,D,.32,j+.72,W+.72,.05)}const _=bc.features.find(R=>R.id==="picasso-stone-plinth");if(_){const[R,D]=_.points,j=ft(R[0],R[1]),W=ft(D[0],D[1]);re(c,R,D,.24,j-.3,j+_.height,W-.3,W+_.height,Math.min(j,W)),Pe(h,R,D,.3,j+_.height,W+_.height,.05)}{const R=bc.ramp.ring,D=pn(R),j=D+bc.ramp.rise,W=R[0],C=R[1],B=R[3],O=4;for(let U=0;U<O;U++){const $=U/O,H=(U+1)/O,ct=it(D+.16,j,H),rt=[it(W[0],C[0],$),it(W[1],C[1],$)],yt=[it(W[0],C[0],H),it(W[1],C[1],H)],Tt=[it(B[0],R[2][0],H),it(B[1],R[2][1],H)],Wt=[it(B[0],R[2][0],$),it(B[1],R[2][1],$)];mo(h,[y0(rt[0],ct,rt[1]),y0(Wt[0],ct,Wt[1]),y0(Tt[0],ct,Tt[1]),y0(yt[0],ct,yt[1])],0,D-.25)}const F=_0(W[0],D+.96,W[1]),V=_0(C[0],j+.96,C[1]);qt(i,F,V,.02,.02,8),qt(i,_0(W[0],D+.52,W[1]),_0(C[0],j+.52,C[1]),.014,.014,6);for(let U=0;U<=3;U++){const $=U/3,H=it(W[0],C[0],$),ct=it(W[1],C[1],$),rt=it(D,j,$);qt(i,_0(H,rt-.1,ct),_0(H,rt+.96,ct),.018,.018,6)}}const G=A,q=-E;for(const R of[10,13.8,17.6,21.4,25.2,29,32.8,36.6]){const D=z[0]+P*R,j=z[1]+T*R,W=g-1.06,C=1.65,B=1.1,O=C*.5,F=B*.5;xt(t,D+E*.032,j+A*.032,P,T,C+.14,.06,W+F,W+F+.055),xt(t,D+E*.032,j+A*.032,P,T,C+.14,.06,W-F-.055,W-F);for(const $ of[-1,1])xt(t,D+P*($*(O+.035))+E*.032,j+T*($*(O+.035))+A*.032,P,T,.07,.06,W-F,W+F);const V=D+E*.024,U=j+A*.024;r.quadUV(y0(V-G*O,W-F,U-q*O),y0(V+G*O,W-F,U+q*O),y0(V+G*O,W+F,U+q*O),y0(V-G*O,W+F,U-q*O),[0,0],[C,0],[C,B],[0,B])}{const j=ft(-18.6,36.2),W=5.25;xt(h,-18.6,36.2,P,T,.34,.34,j-.2,j+.18),qt(u,_0(-18.6,j+.14,36.2),_0(-18.6,j+1.4,36.2),.07,.056,8),qt(m,_0(-18.6,j+1.38,36.2),_0(-18.6,j+W,36.2),.054,.038,8);const C=_0(-18.6+E*.85,j+W+.24,36.2+A*.85);qt(m,_0(-18.6,j+W-.06,36.2),C,.024,.018,6),xt(i,C.x+E*.14,C.z+A*.14,P,T,.22,.36,C.y-.04,C.y+.06),xt(o(e.base.ceramicWhite),C.x+E*.14,C.z+A*.14,P,T,.16,.26,C.y-.06,C.y-.035)}}const v=l("6465301UF1366N_part2");if(v){const z=v.ring,k=pn(z),p=Co(3.15);yo(t,t,z,k-.35,p,[],k),Ws(n,z,k-.35,p,.14);const y=sn(Xo(z),!0),[S,P]=Ls(y),T=y.map(([_,G])=>{const q=_-S,R=G-P,D=Math.hypot(q,R)||1;return[_+q/D*.34,G+R/D*.34]});yo(t,h,T,p-.18,p+.06);const E=z[7],A=z[0];qt(m,_0(E[0],p+.95,E[1]),_0(A[0],p+.95,A[1]),.02,.02,6);for(let _=0;_<=5;_++){const G=_/5,q=it(E[0],A[0],G),R=it(E[1],A[1],G);qt(m,_0(q,p,R),_0(q,p+.95,R),.016,.016,6)}if(y.length>=4){const _=y[2],G=y[3],q=G[0]-_[0],R=G[1]-_[1],D=Math.hypot(q,R)||1,j=q/D,W=R/D,C=R/D,B=-q/D;{const O=it(_[0],G[0],.35),F=it(_[1],G[1],.35),V=ft(O,F),U=1.56,$=2.08;xt(i,O+C*.018,F+B*.018,j,W,U+.08,.036,V-.05,V+$+.04),xt(m,O+C*.032,F+B*.032,j,W,U,.032,V+.01,V+$-.01);const H=11;for(let ct=0;ct<H;ct++){const rt=it(-U*.46,U*.46,ct/(H-1));xt(ct%2===0?o(e.base.painted):m,O+j*rt+C*.052,F+W*rt+B*.052,j,W,.045,.016,V+.03,V+$-.03)}xt(i,O+C*.058,F+B*.058,j,W,.024,.016,V+.02,V+$-.02),xt(i,O+j*.08+C*.068,F+W*.08+B*.068,j,W,.035,.03,V+.96,V+1.12)}{const O=it(_[0],G[0],.78),F=it(_[1],G[1],.78),V=ft(O,F),U=.72,$=.86,H=V+.52;xt(i,O+C*.018,F+B*.018,j,W,U+.05,.034,H-.025,H+$+.025);for(let ct=0;ct<9;ct++){const rt=it(H+.05,H+$-.05,ct/8);xt(m,O+C*.038,F+B*.038,j,W,U-.02,.022,rt-.018,rt+.018)}}}{const _=Go.ax,G=Go.az;Pi(e,o,-10.1,49.2,_,G,1.38,1.04,1.34),Pi(e,o,-9.1,50.6,_,G,1.38,1.04,1.34)}}const M=l("6465301UF1366N_part4");if(M){const z=M.ring,k=pn(z),p=Co(12.8);yo(t,h,z,k-.4,p,[],k),Ws(n,z,k-.4,p,.16);const y=sn(Xo(z),!0);for(let q=0;q<y.length;q++){const R=y[q],D=y[(q+1)%y.length];re(t,R,D,.32,p-.05,p+.55),Pe(a,R,D,.4,p+.55,p+.55,.08)}const S=(q,R,D,j,W,C)=>{const B=R[0]-q[0],O=R[1]-q[1],F=Math.hypot(B,O),V=B/F,U=O/F,$=[Co(4.1),Co(6.95),Co(9.8)],H=(F-1.6)/W;for(const yt of $){const Tt=(q[0]+R[0])*.5+D*(C*.5),Wt=(q[1]+R[1])*.5+j*(C*.5);xt(t,Tt,Wt,V,U,F-.25,C,yt-.24,yt),xt(h,Tt,Wt,V,U,F-.4,C-.08,yt-.27,yt-.235);const t0=yt+.09,mt=yt+1.04,n0=q[0]+V*.3+D*(C-.06),h0=q[1]+U*.3+j*(C-.06),jt=R[0]-V*.3+D*(C-.06),Mt=R[1]-U*.3+j*(C-.06);qt(m,_0(n0,mt,h0),_0(jt,mt,Mt),.024,.024,6),qt(m,_0(n0,t0,h0),_0(jt,t0,Mt),.016,.016,6);const d0=Math.floor((F-.6)/.28);for(let Kt=0;Kt<=d0;Kt++){const Lt=Kt/d0,Qt=it(n0,jt,Lt),Nt=it(h0,Mt,Lt),Y=Kt%12===0?.02:.01;qt(m,_0(Qt,yt,Nt),_0(Qt,mt,Nt),Y,Y,4)}for(let Kt=0;Kt<=W;Kt++){const Lt=.8+Kt*H,Qt=q[0]+V*Lt+D*(C*.48),Nt=q[1]+U*Lt+j*(C*.48);if(xt(t,Qt,Nt,V,U,.2,C*.94,yt,yt+2.68),xt(n,Qt,Nt,V,U,.05,C*.75,yt+.06,yt+2.55),Kt<W){const Y=.8+(Kt+.5)*H,K=q[0]+V*Y,tt=q[1]+U*Y,ot=H*.74;xt(h,K+D*.018,tt+j*.018,V,U,H-.22,.035,yt,yt+2.64),xt(i,K+D*.032,tt+j*.032,V,U,ot+.04,.04,yt+.01,yt+2.24),xt(w,K+D*.056,tt+j*.056,V,U,ot-.04,.025,yt+.04,yt+2.19),xt(d,K+D*.072,tt+j*.072,V,U,ot+.06,.055,yt+2.18,yt+2.25),xt(d,K+D*.072,tt+j*.072,V,U,ot+.06,.055,yt,yt+.05);for(const gt of[-.5,-.16,.16,.5])xt(d,K+V*(gt*ot)+D*.074,tt+U*(gt*ot)+j*.074,V,U,.052,.055,yt+.04,yt+2.2)}}}const ct=(q[0]+R[0])*.5+D*(C*.52),rt=(q[1]+R[1])*.5+j*(C*.52);xt(t,ct,rt,V,U,F-.15,C+.12,p-.26,p),xt(h,ct,rt,V,U,F-.3,C,p-.29,p-.255)},P=[-20.86,10.89],T=[11.55,48.76],E=Math.hypot(T[0]-P[0],T[1]-P[1]);S(P,T,-37.87/E,(T[0]-P[0])/E,11,1.65);const A=[-20,10.16],_=[-9.34,1.2],G=Math.hypot(_[0]-A[0],_[1]-A[1]);S(A,_,(_[1]-A[1])/G,-10.66/G,3,1.35)}}function N3(e,o,t){const n=o(e.plaster),s=o(e.base.terracotta),a=o(e.base.ironBlack),c=o(e.base.steel),h=o(e.base.painted),i=o(e.base.timberDark),u=o(e.base.awning);{const[m,w]=Fn.tower.centre,d=Fn.tower.turn*Math.PI/180,r=Math.cos(d),f=Math.sin(d),l=Co(Fn.tower.top),b=ft(m,w),g=b-.55,x=2.7*.5,v=2.15*.5,M=(G,q,R)=>[m+G*r-q*f,R,w+G*f+q*r],z=[[-1,-1],[1,-1],[1,1],[-1,1]],k=z.map(([G,q])=>M(G*x,q*x,g)),p=z.map(([G,q])=>M(G*v,q*v,l));for(let G=0;G<4;G++){const q=(G+1)%4;t.quadUV(k[q],k[G],p[G],p[q],[0,g-b],[2.7,g-b],[2.42,l-b],[.28,l-b])}t.quad(p[0],p[3],p[2],p[1]),t.quad(k[0],k[1],k[2],k[3]),xt(n,m,w,r,f,1.85,1.85,g,l-.12,b),xt(t,m,w,r,f,2.3,2.3,l-.16,l+.06);const y=l-1.56,S=l-.34,P=((y+S)*.5-g)/(l-g),T=it(x,v,P),E=[{nx:f,nz:-r,tx:r,tz:f},{nx:r,nz:f,tx:-f,tz:r},{nx:-f,nz:r,tx:-r,tz:-f},{nx:-r,nz:-f,tx:f,tz:-r}];for(const G of E)for(const q of[-.36,0,.36]){const R=m+G.nx*(T+.012)+G.tx*q,D=w+G.nz*(T+.012)+G.tz*q;xt(a,R+G.nx*.008,D+G.nz*.008,G.tx,G.tz,.13,.036,y,S);for(const j of[-1,1])xt(t,R+G.tx*(j*.088)+G.nx*.032,D+G.tz*(j*.088)+G.nz*.032,G.tx,G.tz,.048,.075,y-.04,S+.04);xt(t,R+G.nx*.034,D+G.nz*.034,G.tx,G.tz,.224,.078,S,S+.05),xt(t,R+G.nx*.034,D+G.nz*.034,G.tx,G.tz,.224,.078,y-.05,y)}const A=l+2.85;xt(c,m,w,r,f,.24,.24,l+.04,l+.12),qt(c,_0(m,l+.06,w),_0(m,A,w),.032,.018,8);const _=(G,q,R,D,j)=>{const W=-R,C=q;qt(c,_0(m-q*D*.4,G,w-R*D*.4),_0(m+q*D*.6,G,w+R*D*.6),.014,.012,6);for(let B=0;B<j;B++){const O=B/(j-1),F=m+q*it(-D*.38,D*.56,O),V=w+R*it(-D*.38,D*.56,O),U=it(.44,.19,O);qt(c,_0(F-W*U,G,V-C*U),_0(F+W*U,G,V+C*U),.009,.009,5)}};_(l+1.88,r,f,1.35,6),_(l+2.58,-f,r,1.05,5)}{const m=Va.ninetyMiles,w=m.ring,d=Co(m.top),r=pn(w);yo(t,t,w,r-.55,d,[],r),Ws(n,w,r-.55,d,.14);const f=sn(Xo(w),!0);for(let G=0;G<f.length;G++){const q=f[G],R=f[(G+1)%f.length];Pe(t,q,R,.28,d,d,.08)}const l=w[0],b=w[1],g=b[0]-l[0],x=b[1]-l[1],v=Math.hypot(g,x),M=g/v,z=x/v,[k,p]=Ls(w);let y=x/v,S=-g/v;((l[0]+b[0])*.5-k)*y+((l[1]+b[1])*.5-p)*S<0&&(y=-y,S=-S);const P=Va.sign,T=l[0]+M*P.along,E=l[1]+z*P.along;ls(e,o,"90miles",T,E,y,S,d-P.below-P.height*.5,P.width,P.height,.032,e.base.ironBlack,.02);const A=[[-7.33,64.06],[-4.2,68.4],[-.2,72.1],[5.41,78.23]],_=[2.45,2.2,2];for(let G=0;G+1<A.length;G++){const q=A[G],R=A[G+1],D=ft(q[0],q[1]),j=ft(R[0],R[1]),W=_[G];re(t,q,R,.26,D-.55,D+W,j-.55,j+W,Math.min(D,j)),Pe(t,q,R,.32,D+W,j+W,.07),Xe(n,q,R,.26,D-.55,D+W,j-.55,j+W);const C=R[0]-q[0],B=R[1]-q[1],O=Math.hypot(C,B),F=C/O,V=B/O,U=V,$=-F,H=(q[0]+R[0])*.5,ct=(q[1]+R[1])*.5,rt=(D+j)*.5;if(G===0){xt(a,H+U*.132,ct+$*.132,F,V,1.42,.045,rt-.08,rt+2.1);for(const h0 of[-1,1])xt(h,H+F*(h0*.33)+U*.15,ct+V*(h0*.33)+$*.15,F,V,.62,.036,rt-.02,rt+2.04);xt(t,H+U*.165,ct+$*.165,F,V,1.56,.075,rt+2.1,rt+2.2);const yt=1.45,Tt=.98,Wt=[H-F*yt+U*.14,ct-V*yt+$*.14],t0=[H+F*yt+U*.14,ct+V*yt+$*.14],mt=[t0[0]+U*Tt,t0[1]+$*Tt],n0=[Wt[0]+U*Tt,Wt[1]+$*Tt];mo(u,[y0(Wt[0],rt+2.38,Wt[1]),y0(t0[0],rt+2.38,t0[1]),y0(mt[0],rt+2.04,mt[1]),y0(n0[0],rt+2.04,n0[1])],.055),re(u,n0,mt,.035,rt+1.88,rt+2.04),qt(a,_0(n0[0],rt+2,n0[1]),_0(mt[0],rt+2,mt[1]),.018,.018,6);for(const[h0,jt]of[[Wt,n0],[t0,mt]])qt(a,_0(h0[0],rt+2.06,h0[1]),_0(jt[0],rt+2,jt[1]),.014,.014,6),qt(a,_0(h0[0],rt+1.72,h0[1]),_0(jt[0],rt+2,jt[1]),.012,.012,6)}else G===1&&(xt(a,H+U*.132,ct+$*.132,F,V,1.08,.05,rt-.08,rt+1.92),xt(i,H+U*.15,ct+$*.15,F,V,.98,.04,rt-.02,rt+1.88))}}{const m=Va.gardenWall,w=m.points;for(let d=0;d+1<w.length;d++){const r=w[d],f=w[d+1],l=ft(r[0],r[1]),b=ft(f[0],f[1]);re(t,r,f,m.thickness,l-.45,l+m.height,b-.45,b+m.height,Math.min(l,b)),Pe(t,r,f,m.thickness+.06,l+m.height,b+m.height,.07),Xe(n,r,f,m.thickness,l-.45,l+m.height,b-.45,b+m.height)}for(const d of[w[0],w[w.length-1]]){const r=ft(d[0],d[1]);xt(t,d[0],d[1],1,0,.34,.34,r-.45,r+m.height+.12,r),xt(s,d[0],d[1],1,0,.4,.4,r+m.height+.12,r+m.height+.18)}}}function B3(e,o,t){const n=o(e.plaster),s=o(e.base.terracotta),a=o(e.concrete),c=o(e.sandstone),h=o(e.base.ironGreen),i=o(e.base.ironBlack),u=o(e.base.painted);{const w=Fn.eastTerrace,d=w.ring,r=[d[2],d[1],d[0]];for(let D=0;D+1<r.length;D++){const j=r[D],W=r[D+1],C=Math.hypot(W[0]-j[0],W[1]-j[1]),B=Math.max(1,Math.round(C/5));for(let O=0;O<B;O++){const F=[it(j[0],W[0],O/B),it(j[1],W[1],O/B)],V=[it(j[0],W[0],(O+1)/B),it(j[1],W[1],(O+1)/B)],U=ft(F[0],F[1]),$=ft(V[0],V[1]);re(t,F,V,w.wallThickness,U-.35,U+w.wallHeight,$-.35,$+w.wallHeight,Math.min(U,$)),Pe(s,F,V,w.wallThickness+.08,U+w.wallHeight,$+w.wallHeight,.07),Xe(n,F,V,w.wallThickness,U-.35,U+w.wallHeight,$-.35,$+w.wallHeight)}}const f=pn(d);yo(a,a,d,f-.3,f+.14);const l=Pr.buildings.find(D=>D.id==="6465801UF1366N_part3"),b=d[3],g=d[4],v=(ft(b[0],b[1])+ft(g[0],g[1]))*.5+3.6;if(l){const D=pn(l.ring);yo(t,t,l.ring,D-.35,v,[],D),Ws(n,l.ring,D-.35,v,.14)}const M=g[0]-b[0],z=g[1]-b[1],k=Math.hypot(M,z),p=M/k,y=z/k,S=-y,P=p,T=1.8,E=.2,A=[b[0]-p*.2,b[1]-y*.2],_=[g[0]+p*.2,g[1]+y*.2],G=[_[0]+S*T,_[1]+P*T],q=[A[0]+S*T,A[1]+P*T];mo(n,[y0(A[0],v,A[1]),y0(q[0],v,q[1]),y0(G[0],v,G[1]),y0(_[0],v,_[1])],E);const R=v-E;for(let D=.9;D<=k-.5;D+=2.6){const j=[b[0]+p*D-S*.08,b[1]+y*D-P*.08],W=[b[0]+p*D+S*(T-.14),b[1]+y*D+P*(T-.14)];re(n,j,W,.22,R-.34,R+.02,R-.22,R+.02)}}const m=hn(34.65,-2.78);{const w=tr.points,d=[w[0],w[1],m],r=tr.thickness,f=(l,b,g,x,v,M,z)=>{const k=ft(l[0],l[1])+.12,p=l[0]+x*(r*.5),y=l[1]+v*(r*.5);xt(i,p+x*.012,y+v*.012,b,g,M+.08,.03,k-.04,k+z+.04),xt(t,p+x*.04,y+v*.04,b,g,M+.22,.075,k+z+.03,k+z+.13);for(const S of[-1,1]){xt(t,p+b*(S*(M*.5+.065))+x*.038,y+g*(S*(M*.5+.065))+v*.038,b,g,.09,.07,k-.04,k+z+.06);const P=p+b*(S*M*.25)+x*.025,T=y+g*(S*M*.25)+v*.025;xt(u,P,T,b,g,M*.47,.035,k,k+z);for(const[E,A]of[[.14,z*.44],[z*.52,z-.14]])xt(i,P+x*.018,T+v*.018,b,g,M*.34,.012,k+E,k+A),xt(u,P+x*.022,T+v*.022,b,g,M*.3,.014,k+E+.025,k+A-.025)}xt(i,p+x*.044,y+v*.044,b,g,.018,.012,k,k+z)};for(let l=0;l+1<d.length;l++){const b=d[l],g=d[l+1],x=g[0]-b[0],v=g[1]-b[1],M=Math.hypot(x,v),z=x/M,k=v/M,p=k,y=-z,S=Math.max(2,Math.round(M/4.2));for(let P=0;P<S;P++){const T=[it(b[0],g[0],P/S),it(b[1],g[1],P/S)],E=[it(b[0],g[0],(P+1)/S),it(b[1],g[1],(P+1)/S)],A=ft((T[0]+E[0])*.5,(T[1]+E[1])*.5),_=l===1&&P===S-1?2.38:l===1?2.22:2.12,G=A+_,q=Math.min(ft(T[0],T[1]),ft(E[0],E[1]));re(t,T,E,r,q-.45,G,q-.45,G,q),Pe(t,T,E,r+.08,G,G,.08),Xe(n,T,E,r,q-.45,G);const R=ft(T[0],T[1]);xt(t,T[0]+p*.09,T[1]+y*.09,z,k,.38,r+.2,R-.45,G+.1,R),xt(t,T[0]+p*.09,T[1]+y*.09,z,k,.44,r+.26,G+.1,G+.16)}if(l===d.length-2){const P=ft(g[0],g[1]),T=2.46;xt(t,g[0]+p*.08,g[1]+y*.08,z,k,.46,r+.24,P-.45,P+T,P),xt(t,g[0]+p*.08,g[1]+y*.08,z,k,.52,r+.3,P+T,P+T+.08,P);const E=[g[0]-p*4.2,g[1]-y*4.2],A=ft(E[0],E[1]);re(t,g,E,.28,P-.45,P+2.25,A-.45,A+2.25,Math.min(P,A)),Pe(t,g,E,.34,P+2.25,A+2.25,.07),Xe(n,g,E,.28,P-.45,P+2.25,A-.45,A+2.25)}l===1&&(f([it(b[0],g[0],.72),it(b[1],g[1],.72)],z,k,p,y,1.62,1.98),f([it(b[0],g[0],.28),it(b[1],g[1],.28)],z,k,p,y,1.5,1.88))}}{const w=hn(35.65,-2.92),d=[m,w,[23.2,98.8],[18.5,99.6],[11.5,102]],r=.78,f=1.38;for(let l=0;l+1<d.length;l++){const b=d[l],g=d[l+1],x=ft(b[0],b[1]),v=ft(g[0],g[1]),M=Math.min(x,v);re(c,b,g,.34,x-.4,x+r,v-.4,v+r,M),Pe(a,b,g,.4,x+r,v+r,.06);const z=Math.hypot(g[0]-b[0],g[1]-b[1]),k=x+r+.06+f,p=v+r+.06+f,y=x+r+.14,S=v+r+.14;qt(h,_0(b[0],k,b[1]),_0(g[0],p,g[1]),.022,.022,6),qt(h,_0(b[0],y,b[1]),_0(g[0],S,g[1]),.018,.018,6);const P=Math.max(1,Math.round(z/2.2));for(let E=0;E<=P;E++){const A=E/P,_=it(b[0],g[0],A),G=it(b[1],g[1],A),q=it(x+r+.04,v+r+.04,A),R=it(k+.04,p+.04,A);xt(h,_,G,1,0,.055,.055,q,R)}const T=Math.max(2,Math.floor(z/.15));for(let E=1;E<T;E++){const A=E/T,_=it(b[0],g[0],A),G=it(b[1],g[1],A),q=it(y,S,A),R=it(k,p,A);qt(h,_0(_,q,G),_0(_,R,G),.01,.01,4)}}}}function V3(e,o,t){const n=o(e.plaster),s=o(e.base.roof),a=o(e.base.terracotta),c=o(e.concrete),h=o(e.greyBin),i=o(e.base.glass),u=o(e.base.timberDark),m=o(e.base.timber),w=o(e.azulejo),d=o(e.base.ironBlack),r=o(e.base.ironGreen),f=o(e.base.steel),l=o(e.base.lawn),b=Pr.buildings;for(const g of b){if(!g.floors||g.floors<=0||!g.ring||g.ring.length<3||I3.has(g.id)||A3.has(g.id))continue;const x=Xo(g.ring);if(x.length<3||Math.abs(vo(x))<1)continue;const[v,M,z,k]=Er(x),[p,y]=Ls(x),S=p>=-118&&z>=-118,P=p>=-136&&y<=-25;if(!S&&!P||v>44||k<-85||M>106)continue;const T=pn(x),E=ft(p,y),A=g.floors>=5,_=g.id==="6364501UF1366S_part5",G=g.id==="6365201UF1366N_part2",q=g.id==="6265501UF1366N_part4",R=g.id==="6265501UF1366N_part5",D=A?Ne(g.floors,5,11)*3.05:q?3.45:g.floors===1?3.25:6.15,j=E+D,W=_||q||R,C=q||R||_||G||A,B=C?t:n;if(yo(B,A?c:W?B:s,x,T-.45,j,g.holes??[],T),C&&Ws(n,x,T-.45,j,.14),A){const O=sn(x,!0);for(let F=0;F<O.length;F++){const V=O[F],U=O[(F+1)%O.length];re(t,V,U,.34,j-.05,j+.7),Pe(t,V,U,.4,j+.7,j+.7,.07);const $=U[0]-V[0],H=U[1]-V[1],ct=Math.hypot($,H);if(ct<4.5)continue;const rt=$/ct,yt=H/ct,Tt=H/ct,Wt=-$/ct,t0=Math.min(g.floors,10),mt=1.25,n0=Math.max(2,Math.floor((ct-1.2)/3.8)),h0=(ct-1.2)/n0;for(let jt=1;jt<t0;jt++){const Mt=E+jt*3.05;xt(t,(V[0]+U[0])*.5+Tt*(mt*.5),(V[1]+U[1])*.5+Wt*(mt*.5),rt,yt,ct-.5,mt,Mt-.2,Mt+.04),xt(c,(V[0]+U[0])*.5+Tt*(mt*.5),(V[1]+U[1])*.5+Wt*(mt*.5),rt,yt,ct-.65,mt-.08,Mt-.23,Mt-.195);const d0=V[0]+rt*.45+Tt*(mt-.06),Kt=V[1]+yt*.45+Wt*(mt-.06),Lt=U[0]-rt*.45+Tt*(mt-.06),Qt=U[1]-yt*.45+Wt*(mt-.06);qt(f,_0(d0,Mt+1.04,Kt),_0(Lt,Mt+1.04,Qt),.022,.022,5),qt(f,_0(d0,Mt+.12,Kt),_0(Lt,Mt+.12,Qt),.015,.015,5);const Nt=Math.max(4,Math.floor((ct-.9)/.55));for(let Y=0;Y<=Nt;Y++){const K=Y/Nt,tt=it(d0,Lt,K),ot=it(Kt,Qt,K);qt(f,_0(tt,Mt+.04,ot),_0(tt,Mt+1.04,ot),.011,.011,4)}for(let Y=0;Y<=n0;Y++){const K=.6+Y*h0;if(xt(t,V[0]+rt*K+Tt*(mt*.48),V[1]+yt*K+Wt*(mt*.48),rt,yt,.18,mt*.92,Mt+.04,Mt+2.86),Y<n0){const tt=.6+(Y+.5)*h0,ot=V[0]+rt*tt,gt=V[1]+yt*tt,J=h0*.72;xt(c,ot+Tt*.016,gt+Wt*.016,rt,yt,h0-.2,.032,Mt+.04,Mt+2.8),xt(d,ot+Tt*.03,gt+Wt*.03,rt,yt,J,.036,Mt+.06,Mt+2.26),xt(i,ot+Tt*.052,gt+Wt*.052,rt,yt,J-.08,.024,Mt+.1,Mt+2.22),xt(u,ot+Tt*.066,gt+Wt*.066,rt,yt,J+.04,.045,Mt+2.2,Mt+2.27);for(const pt of[-.5,0,.5])xt(u,ot+rt*(pt*J)+Tt*.066,gt+yt*(pt*J)+Wt*.066,rt,yt,.05,.045,Mt+.08,Mt+2.22)}}}}}else{const O=sn(x,!0);if(W)for(let F=0;F<O.length;F++){const V=O[F],U=O[(F+1)%O.length];re(t,V,U,.28,j-.05,j+.34),Pe(t,V,U,.34,j+.34,j+.34,.07)}else T3(s,a,x,j,g.holes??[]);for(let F=0;F<O.length;F++){if(_&&(F===4||F===8||F===19)||G&&(F===0||F===6)||q||R)continue;const V=O[F],U=O[(F+1)%O.length],$=U[0]-V[0],H=U[1]-V[1],ct=Math.hypot($,H);if(ct<3.6)continue;const rt=(V[0]+U[0])*.5,yt=(V[1]+U[1])*.5;if(rt<-122||rt>34||yt<-75||yt>92)continue;const Tt=$/ct,Wt=H/ct,t0=H/ct,mt=-$/ct,n0=ft(rt,yt),h0=Math.min(3,Math.max(1,Math.floor((ct-1.2)/3.4)));for(let jt=0;jt<h0;jt++){const Mt=(jt+.5)/h0,d0=it(V[0],U[0],Mt),Kt=it(V[1],U[1],Mt),Lt=ft(d0,Kt);zi(e,o,d0,Kt,Tt,Wt,t0,mt,Lt+1.05,1.05,1.2,!0),g.floors>=2&&zi(e,o,d0,Kt,Tt,Wt,t0,mt,Lt+3.95,1.05,1.2,!0)}ct>5&&F===0&&Rs(e.base.timberDark,e.base.ceramicWhite,o,V[0]+Tt*.75,V[1]+Wt*.75,Tt,Wt,t0,mt,n0+1.55,.24,.18,.025)}if(q){const F=O[0],V=O[1],U=V[0]-F[0],$=V[1]-F[1],H=Math.hypot(U,$)||1,ct=U/H,rt=$/H,yt=$/H,Tt=-U/H;{const Wt=it(F[0],V[0],.84),t0=it(F[1],V[1],.84),mt=ft(Wt,t0),n0=1.02,h0=2.08;xt(d,Wt+yt*.02,t0+Tt*.02,ct,rt,n0+.08,.04,mt-.05,mt+h0+.04),xt(m,Wt+yt*.036,t0+Tt*.036,ct,rt,n0,.04,mt,mt+h0);for(const jt of[-.46,0,.46])xt(u,Wt+ct*(jt*n0)+yt*.056,t0+rt*(jt*n0)+Tt*.056,ct,rt,.045,.018,mt+.02,mt+h0-.02);xt(f,Wt-ct*.36+yt*.068,t0-rt*.36+Tt*.068,ct,rt,.03,.035,mt+.98,mt+1.12),Rs(e.base.ironBlack,e.base.ceramicWhite,o,Wt-ct*.72,t0-rt*.72,ct,rt,yt,Tt,mt+1.56,.22,.16,.02),xt(d,Wt-ct*.72+yt*.08,t0-rt*.72+Tt*.08,ct,rt,.14,.14,mt+1.78,mt+2.04)}{const Wt=it(F[0],V[0],.48),t0=it(F[1],V[1],.48);ta(e,o,Wt,t0,ct,rt,yt,Tt,ft(Wt,t0)+1.02,1.56,1.16,.16);const mt=it(F[0],V[0],.16),n0=it(F[1],V[1],.16);ta(e,o,mt,n0,ct,rt,yt,Tt,ft(mt,n0)+1.04,.9,1.08,.24)}{const Wt=it(F[0],V[0],.52)-yt*1.4,t0=it(F[1],V[1],.52)-Tt*1.4,mt=2.45;xt(t,Wt,t0,ct,rt,3.6,3.2,j-.1,j+mt,E),xt(n,Wt,t0,ct,rt,3.3,2.9,j-.1,j+mt-.08,E),xt(t,Wt,t0,ct,rt,3.74,3.34,j+mt,j+mt+.07,E),ta(e,o,Wt+yt*1.6,t0+Tt*1.6,ct,rt,yt,Tt,j+.72,.78,1.02,.32)}if(O.length>=8){const Wt=O[7],t0=O[0],mt=t0[0]-Wt[0],n0=t0[1]-Wt[1],h0=Math.hypot(mt,n0)||1,jt=mt/h0,Mt=n0/h0,d0=n0/h0,Kt=-mt/h0,Lt=(Wt[0]+t0[0])*.5,Qt=(Wt[1]+t0[1])*.5;ta(e,o,Lt,Qt,jt,Mt,d0,Kt,ft(Lt,Qt)+1.05,1.15,1.12,.22)}}if(R)for(let F=0;F<O.length;F++){const V=O[F],U=O[(F+1)%O.length],$=U[0]-V[0],H=U[1]-V[1],ct=Math.hypot($,H);if(ct<3)continue;const rt=$/ct,yt=H/ct,Tt=H/ct,Wt=-$/ct;if(Tt<.25&&Wt>-.25)continue;const t0=(V[0]+U[0])*.5,mt=(V[1]+U[1])*.5,n0=ft(t0,mt);ta(e,o,t0,mt,rt,yt,Tt,Wt,n0+3.85,1.05,1.18,.24)}if(G){const F=Ds.southGableWall,[V,U]=F.wallStart,[$,H]=F.wallEnd,ct=$-V,rt=H-U,yt=Math.hypot(ct,rt)||1,Tt=ct/yt,Wt=rt/yt,t0=rt/yt,mt=-ct/yt,n0=-t0,h0=-mt,jt=o(e.base.painted),Mt=F.window,d0=it(V,$,Mt.t),Kt=it(U,H,Mt.t),Lt=ft(d0,Kt),Qt=Mt.width*.5,Nt=Lt+Mt.sillHeight,Y=Lt+Mt.springHeight,K=Mt.archTopHeight-Mt.springHeight,tt=10;for(let J=0;J<tt;J++){const pt=-Qt+Mt.width*J/tt,At=-Qt+Mt.width*(J+1)/tt,bt=(pt+At)*.5,kt=At-pt+.004,_t=bt/Qt,Xt=Y+K*Math.sqrt(Math.max(0,1-_t*_t));xt(i,d0+Tt*bt+t0*.015,Kt+Wt*bt+mt*.015,Tt,Wt,kt,.03,Nt+.01,Xt);const Ft=Qt+.07,a0=bt/Ft,s0=Y+(K+.08)*Math.sqrt(Math.max(0,1-a0*a0));xt(t,d0+Tt*bt+t0*.025,Kt+Wt*bt+mt*.025,Tt,Wt,kt+.012,.05,Xt,s0)}xt(t,d0+t0*.045,Kt+mt*.045,Tt,Wt,Mt.width+.14,.09,Nt-.05,Nt+.01);const ot=Mt.grilleDepth,gt=Y+.04;for(let J=0;J<Mt.verticalBars;J++){const pt=it(-Qt,Qt,J/(Mt.verticalBars-1)),At=d0+Tt*pt+t0*ot,bt=Kt+Wt*pt+mt*ot;qt(d,_0(At,Nt+.01,bt),_0(At,gt,bt),.01,.01,6)}for(let J=0;J<Mt.horizontalBars;J++){const pt=it(Nt+.06,gt-.06,J/(Mt.horizontalBars-1));qt(d,_0(d0-Tt*(Qt+.015)+t0*ot,pt,Kt-Wt*(Qt+.015)+mt*ot),_0(d0+Tt*(Qt+.015)+t0*ot,pt,Kt+Wt*(Qt+.015)+mt*ot),.011,.011,6)}for(const J of[-1,1])for(const pt of[Nt+.12,gt-.1]){const At=d0+Tt*(J*Qt),bt=Kt+Wt*(J*Qt);qt(d,_0(At,pt,bt),_0(At+t0*ot,pt,bt+mt*ot),.009,.009,5)}{const J=it(V,$,.91),pt=it(U,H,.91),At=ft(J,pt),bt=At+.44,kt=At+1.04;xt(jt,J+t0*.011,pt+mt*.011,Tt,Wt,.44,.022,bt-.01,kt+.01),xt(d,J+t0*.014,pt+mt*.014,Tt,Wt,.38,.024,bt+.025,kt-.025),xt(jt,J+t0*.018,pt+mt*.018,Tt,Wt,.35,.028,bt+.038,kt-.038),xt(f,J-Tt*.12+t0*.033,pt-Wt*.12+mt*.033,Tt,Wt,.03,.01,(bt+kt)*.5-.028,(bt+kt)*.5+.028)}{const J=F.downpipe,pt=it(V,$,J.t)+t0*J.offsetFromWall,At=it(U,H,J.t)+mt*J.offsetFromWall,bt=ft(pt,At);qt(jt,_0(pt,bt+J.bottomHeight,At),_0(pt,bt+J.topHeight,At),J.radius,J.radius,10),qt(jt,_0(pt,bt+J.topHeight-.1,At),_0(pt,bt+J.topHeight+.02,At),J.radius*1.15,J.radius*1.55,10);for(const kt of[.14,.52,.88]){const _t=bt+it(J.bottomHeight,J.topHeight,kt);qt(jt,_0(pt,_t-.015,At),_0(pt,_t+.015,At),J.radius*1.18,J.radius*1.18,10)}}for(let pt=0;pt<6;pt++){const At=[it(V,$,pt/6)+t0*.015,it(U,H,pt/6)+mt*.015],bt=[it(V,$,(pt+1)/6)+t0*.015,it(U,H,(pt+1)/6)+mt*.015],kt=ft(At[0],At[1]),_t=ft(bt[0],bt[1]);re(h,At,bt,.03,kt-.06,kt+.14,_t-.06,_t+.14,Math.min(kt,_t))}{const J=[V+n0*.14,U+h0*.14],pt=[$+n0*.14,H+h0*.14];Pe(t,J,pt,.34,j+.06,j+.06,.14);const At=Math.floor((yt-.6)/.22);for(let bt=0;bt<=At;bt++){const kt=.04+.92*(bt/Math.max(1,At)),_t=it(V,$,kt),Xt=it(U,H,kt);qt(a,_0(_t+n0*.24,j+.14,Xt+h0*.24),_0(_t+n0*.95,j+.34,Xt+h0*.95),.085,.08,6)}}{const J=it(V,$,.56)+n0*1.15,pt=it(U,H,.56)+h0*1.15,At=j-.05,bt=j+1.08;xt(t,J,pt,Tt,Wt,1.18,.64,At,bt,E),xt(n,J,pt,Tt,Wt,.9,.36,At,bt-.08,E),xt(t,J,pt,Tt,Wt,1.24,.7,bt-.08,bt+.04,E);const kt=bt+.04,_t=kt+.36,Xt=.44,Ft=.52;xt(d,J,pt,Tt,Wt,Xt*.62,Ft*.78,kt,kt+.22);const a0=6;for(let s0=0;s0<a0;s0++){const Ot=s0/a0,o0=(s0+1)/a0,x0=(Ot+o0)*.5,b0=Xt*(1-x0*.85),U0=it(kt,_t,Ot),T0=it(kt,_t,o0)+.015;for(const e0 of[-1,1]){const u0=e0*(b0*.5);xt(a,J+Tt*u0,pt+Wt*u0,Tt,Wt,.075,Ft,U0,T0)}}qt(a,_0(J-n0*(Ft*.52),_t+.02,pt-h0*(Ft*.52)),_0(J+n0*(Ft*.52),_t+.02,pt+h0*(Ft*.52)),.055,.055,6)}{const J=ae(136.15,-1.9),pt=ae(139.55,-1.9),At=ae(136.15,-4.1),bt=ae(139.55,-4.1),kt=.44,_t=ft(J[0],J[1]),Xt=ft(pt[0],pt[1]),Ft=ft(At[0],At[1]);re(t,J,pt,.28,_t-.35,_t+kt,Xt-.35,Xt+kt,Math.min(_t,Xt)),Pe(t,J,pt,.34,_t+kt,Xt+kt,.055),Xe(n,J,pt,.28,_t-.35,_t+kt,Xt-.35,Xt+kt),re(t,J,At,.28,_t-.35,_t+kt,Ft-.35,Ft+kt,Math.min(_t,Ft)),Pe(t,J,At,.34,_t+kt,Ft+kt,.055),Xe(n,J,At,.28,_t-.35,_t+kt,Ft-.35,Ft+kt);const a0=Math.min(_t,Xt,Ft)+kt-.04;yo(l,l,[J,pt,bt,At],a0-.35,a0);const[s0,Ot]=Ds.junctionLantern.at,o0=ft(s0,Ot);xt(t,s0,Ot,Tt,Wt,.54,.54,o0-.3,o0+kt+.02,o0),xt(r,s0,Ot,Tt,Wt,.28,.28,o0+kt+.01,o0+kt+.06);for(const x0 of[-.1,.1])for(const b0 of[-.1,.1]){const U0=s0+Tt*x0-Wt*b0,T0=Ot+Wt*x0+Tt*b0;qt(f,_0(U0,o0+kt+.05,T0),_0(U0,o0+kt+.085,T0),.013,.013,6)}}}}}{const g=[-62.95,53.61],x=[-49.77,45.71],v=x[0]-g[0],M=x[1]-g[1],z=Math.hypot(v,M),k=v/z,p=M/z,y=p,S=-k,P=it(g[0],x[0],.72),T=it(g[1],x[1],.72),E=ft(P,T),A=2.6,_=.55,G=E+2.05,q=.98;for(const mt of[-1,1]){const n0=P+k*(mt*(q+.24))+y*(_*.5),h0=T+p*(mt*(q+.24))+S*(_*.5);xt(t,n0,h0,k,p,.48,_,E-.3,E+3.2,E)}const R=10;for(let mt=0;mt<R;mt++){const n0=it(-q,q,mt/R),h0=it(-q,q,(mt+1)/R),jt=(n0+h0)*.5,Mt=G+Math.sqrt(Math.max(0,q*q-jt*jt));xt(t,P+k*jt+y*(_*.5),T+p*jt+S*(_*.5),k,p,h0-n0+.02,_,Mt,E+3.2,E)}xt(t,P+y*(_*.52),T+S*(_*.52),k,p,A+.14,_+.1,E+3.18,E+3.3,E),xt(i,P+y*.06,T+S*.06,k,p,1.72,.05,E+.04,E+2.38),xt(u,P+y*.09,T+S*.09,k,p,.07,.06,E+.04,E+2.38),xt(u,P+y*.09,T+S*.09,k,p,1.8,.06,E+2.36,E+2.44);for(const mt of[-1,1])xt(u,P+k*(mt*.88)+y*.09,T+p*(mt*.88)+S*.09,k,p,.07,.06,E+.04,E+2.38);const D=it(g[0],x[0],.48),j=it(g[1],x[1],.48),W=ft(D,j);ls(e,o,"oficinas-board",D,j,y,S,W+2.15,1.35,.92,.032,e.base.timberDark,.035);for(const[mt,n0,h0,jt]of[[.34,1.35,.05,2.22],[.18,1.15,.95,2.15]]){const Mt=it(g[0],x[0],mt),d0=it(g[1],x[1],mt),Kt=ft(Mt,d0);xt(i,Mt+y*.03,d0+S*.03,k,p,n0-.14,.04,Kt+h0+.06,Kt+jt-.06),xt(u,Mt+y*.05,d0+S*.05,k,p,n0,.06,Kt+jt-.08,Kt+jt),xt(u,Mt+y*.05,d0+S*.05,k,p,n0,.06,Kt+h0,Kt+h0+.08);for(const Lt of[-1,1])xt(u,Mt+k*(Lt*(n0*.5-.04))+y*.05,d0+p*(Lt*(n0*.5-.04))+S*.05,k,p,.08,.06,Kt+h0,Kt+jt);xt(t,Mt+y*.16,d0+S*.16,k,p,n0+.36,.26,Kt+jt+.04,Kt+jt+.16,Kt)}const C=[-49.37,46.04],B=[-45.29,43.53],O=B[0]-C[0],F=B[1]-C[1],V=Math.hypot(O,F),U=O/V,$=F/V,H=$,ct=-U,rt=it(C[0],B[0],.5),yt=it(C[1],B[1],.5),Tt=ft(rt,yt);xt(i,rt+H*.04,yt+ct*.04,U,$,1.45,.05,Tt+.05,Tt+2.25),xt(u,rt+H*.06,yt+ct*.06,U,$,1.55,.06,Tt+2.22,Tt+2.3),xt(u,rt+H*.06,yt+ct*.06,U,$,.07,.06,Tt+.05,Tt+2.25),ls(e,o,"comunidad",rt,yt,H,ct,Tt+2.86,2.45,.56,.03,e.base.timberDark,.02);const Wt=-47.6,t0=35.8;D3(e,o,Wt,t0,-.45,-.89,ft(Wt,t0)+.04)}{const g=Tn.frame.origin,x=Tn.frame.toward,v=V0(g,[x[0]-g[0],x[1]-g[1]]),M=(A,_)=>nt(v,A,-_),z=v.ax,k=v.az,p=.62,y=1.05,S=Tn.wall.thickness,P=Tn.wall.pierWidth,T=(A,_)=>{const[G,q]=M(A,_),R=ft(G,q);xt(n,G,q,z,k,P,P,R-.28,R+y,R),xt(n,G,q,z,k,P+.06,P+.06,R+y,R+y+.05)},E=(A,_,G,q,R,D)=>{const j=M(A,_),W=M(G,q);if(Math.hypot(W[0]-j[0],W[1]-j[1])<.15)return;const C=ft(j[0],j[1]),B=ft(W[0],W[1]);re(n,j,W,D,C-.28,C+R,B-.28,B+R,Math.min(C,B)),Pe(n,j,W,D+.05,C+R,B+R,.05)};for(const A of Tn.patios){const _=A.kind==="verge",G=_?Tn.wall.vergeHeight:p,q=_?Tn.wall.vergeThickness:S,R="gate"in A&&Array.isArray(A.gate)?A.gate:null;if(R){const[D,j]=R;D-A.s0>.35&&E(A.s0,A.oFront,D-P*.4,A.oFront,G,q),A.s1-j>.35&&E(j+P*.4,A.oFront,A.s1,A.oFront,G,q),T(D,A.oFront),T(j,A.oFront);const W=M(D+P*.45,A.oFront),C=M(j-P*.45,A.oFront),B=Math.min(ft(W[0],W[1]),ft(C[0],C[1]));if(Math.hypot(C[0]-W[0],C[1]-W[1])>.3){re(u,W,C,.045,B+.22,B+.29),re(u,W,C,.045,B+.78,B+.85);const F=7;for(let V=0;V<F;V++){const U=(V+.5)/F,$=it(W[0],C[0],U),H=it(W[1],C[1],U);xt(m,$,H,z,k,.065,.032,B+.06,B+.96)}}}else E(A.s0,A.oFront,A.s1,A.oFront,G,q);if(_||(T(A.s0,A.oFront),T(A.s1,A.oFront)),A.northWall&&E(A.s0,A.oFront,A.s0,A.oBack,p+.25,S),A.southWall&&E(A.s1,A.oFront,A.s1,A.oBack,p+.25,S),A.bench&&R){const D=R[0]>(A.s0+A.s1)*.5?A.s0+1.35:A.s1-1.35,[j,W]=M(D,A.oFront-.55),C=ft(j,W);xt(n,j,W,z,k,1.15,.42,C-.22,C+.46,C),xt(w,j,W,z,k,1.18,.44,C+.46,C+.5)}}}}function U3(e,o){const t=o(_3());R3(e,o,t),j3(e,o),W3(e,o,t),C3(e,o,t),L3(e,o,t),F3(e,o,t),N3(e,o,t),B3(e,o,t),V3(e,o,t)}const V2=()=>P0({key:"e1-clay",surface:h2+`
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
}`});function Un(e,o,t,n,s){(t[2]-o[2])*(s[0]-o[0])-(t[0]-o[0])*(s[2]-o[2])>=0?e.quad(o,t,n,s):e.quad(o,s,n,t)}function Q1(e,o,t,n,s,a,c,h,i){(t[2]-o[2])*(s[0]-o[0])-(t[0]-o[0])*(s[2]-o[2])>=0?e.quadUV(o,t,n,s,a,c,h,i):e.quadUV(o,s,n,t,a,i,h,c)}function Ts(e,o,t,n,s,a,c,h,i,u){const m=ya(o,t,s);m[0]*u[0]+m[1]*u[1]+m[2]*u[2]>=0?e.quadUV(o,t,n,s,a,c,h,i):e.quadUV(o,s,n,t,a,i,h,c)}function Ge(e,o,t,n){const[s,a,c,h]=o,u=(a[2]-s[2])*(h[0]-s[0])-(a[0]-s[0])*(h[2]-s[2])>=0?[s,a,c,h]:[s,h,c,a],m=Math.min(u[0][1],u[1][1],u[2][1],u[3][1]),w=n!==void 0?Math.min(n,m-.02):void 0;mo(e,u,Math.max(.02,t),w)}function vr(e,o,t,n,s,a,c){const h=(t[2]-o[2])*(n[0]-o[0])-(t[0]-o[0])*(n[2]-o[2]);if(Math.abs(h)<1e-8)return;const[i,u,m,w,d,r]=h>0?[o,t,n,s,a,c]:[o,n,t,s,c,a],f=ya(i,u,m),l=e.vertex(i,f,w[0],w[1]),b=e.vertex(u,f,d[0],d[1]),g=e.vertex(m,f,r[0],r[1]);e.tri(l,b,g)}function k1(e,o,t,n){if(e.length<3)return[];const s=[],a=c=>n?c[o]>=t-1e-9:c[o]<=t+1e-9;for(let c=0;c<e.length;c++){const h=e[c],i=e[(c+e.length-1)%e.length],u=a(h),m=a(i);if(u!==m){const w=h[o]-i[o],d=Math.abs(w)>1e-12?(t-i[o])/w:0,r=o===0?1:0,f=[0,0];f[o]=t,f[r]=i[r]+d*(h[r]-i[r]),s.push(f)}u&&s.push(h)}return s}function so(e,o,t,n,s=[],a=(c,h)=>[c,h]){const c=l=>l.length>1&&l[0][0]===l[l.length-1][0]&&l[0][1]===l[l.length-1][1]?l.slice(0,-1):[...l],h=c(o);if(h.length<3)return;const i=s.map(c).filter(l=>l.length>=3),u=[...h,...i.flat()],m=us.triangulateShape(h.map(([l,b])=>new De(l,b)),i.map(l=>l.map(([b,g])=>new De(b,g)))),[w,d]=Er(h),r=Math.floor(w/t)*t,f=Math.floor(d/t)*t;for(const[l,b,g]of m){const x=[u[l],u[b],u[g]],v=Math.min(x[0][0],x[1][0],x[2][0]),M=Math.max(x[0][0],x[1][0],x[2][0]),z=Math.min(x[0][1],x[1][1],x[2][1]),k=Math.max(x[0][1],x[1][1],x[2][1]),p=Math.floor((v-r)/t),y=Math.floor((M-r)/t),S=Math.floor((z-f)/t),P=Math.floor((k-f)/t);for(let T=p;T<=y;T++){const E=r+T*t,A=E+t;let _=k1(x,0,E,!0);if(_=k1(_,0,A,!1),!(_.length<3))for(let G=S;G<=P;G++){const q=f+G*t,R=q+t;let D=k1(_,1,q,!0);if(D=k1(D,1,R,!1),D.length<3)continue;const j=[D[0][0],n(D[0][0],D[0][1]),D[0][1]],W=a(D[0][0],D[0][1]);for(let C=1;C+1<D.length;C++){const B=D[C],O=D[C+1],F=[B[0],n(B[0],B[1]),B[1]],V=[O[0],n(O[0],O[1]),O[1]];vr(e,j,F,V,W,a(B[0],B[1]),a(O[0],O[1]))}}}}}function ao(e,o,t,n,s,a,c,h,i,u){const m=Math.max(1,Math.ceil(Math.abs(n-t)/c)),w=Math.max(1,Math.ceil(Math.abs(a-s)/h));for(let d=0;d<m;d++){const r=it(t,n,d/m),f=it(t,n,(d+1)/m);for(let l=0;l<w;l++){const b=it(s,a,l/w),g=it(s,a,(l+1)/w),[x,v]=nt(o,r,b),[M,z]=nt(o,r,g),[k,p]=nt(o,f,g),[y,S]=nt(o,f,b),P=[x,i(x,v),v],T=[M,i(M,z),z],E=[k,i(k,p),p],A=[y,i(y,S),S],_=u?u(r,b,x,v):[r,b],G=u?u(r,g,M,z):[r,g],q=u?u(f,g,k,p):[f,g],R=u?u(f,b,y,S):[f,b];Q1(e,P,T,E,A,_,G,q,R)}}}function c1(e,o,t=!1){const n=[],s=t?e.length:e.length-1;let a=0;for(let c=0;c<s;c++){const h=e[c],i=e[(c+1)%e.length],u=Math.hypot(i[0]-h[0],i[1]-h[1]);if(u<1e-5)continue;const m=Math.max(1,Math.ceil(u/o));for(let w=0;w<m;w++){const d=w/m;n.push({p:[it(h[0],i[0],d),it(h[1],i[1],d)],s:a+u*d})}a+=u}return!t&&e.length>0&&n.push({p:e[e.length-1],s:a}),n}function pc(e,o){const t=e.length,n=[];for(let s=0;s<t;s++){const a=e[o?(s-1+t)%t:Math.max(0,s-1)],c=e[s],h=e[o?(s+1)%t:Math.min(t-1,s+1)];let i=c[0]-a[0],u=c[1]-a[1];const m=Math.hypot(i,u);m>1e-6&&(i/=m,u/=m);let w=h[0]-c[0],d=h[1]-c[1];const r=Math.hypot(w,d);r>1e-6&&(w/=r,d/=r);let f=m>1e-6&&r>1e-6?i+w:r>1e-6?w:i,l=m>1e-6&&r>1e-6?u+d:r>1e-6?d:u;const b=Math.hypot(f,l)||1;f/=b,l/=b;const g=-l,x=f;let v=1;if(m>1e-6&&r>1e-6){const M=-u,z=i,k=g*M+x*z;v=k>.35?Ne(1/k,1,1.4):1.4}n.push({nx:g,nz:x,scale:v})}return n}function Ii(e,o,t,n,s,a,c,h=0,i){const u=c1(o,s,!1);if(u.length<2)return;const m=pc(u.map(r=>r.p),!1),w=[];for(let r=0;r<=a;r++)w.push(it(-t,n,r/a));const d=u.map((r,f)=>{const l=m[f];return w.map(b=>{const g=r.p[0]+l.nx*b*l.scale,x=r.p[1]+l.nz*b*l.scale;return[g,c(g,x),x]})});for(let r=0;r+1<d.length;r++){const f=u[r].s,l=u[r+1].s;for(let b=0;b<a;b++){const g=w[b],x=w[b+1];Q1(e,d[r][b],d[r][b+1],d[r+1][b+1],d[r+1][b],[f,g],[f,x],[l,x],[l,g])}if(h>0){const b=i??e,g=d[r][0],x=d[r+1][0],v=m[r],M=[-v.nx,0,-v.nz];Ts(b,[g[0],g[1]-h,g[2]],[x[0],x[1]-h,x[2]],x,g,[f,0],[l,0],[l,h],[f,h],M);const z=d[r][a],k=d[r+1][a],p=[v.nx,0,v.nz];Ts(b,[z[0],z[1]-h,z[2]],[k[0],k[1]-h,k[2]],k,z,[f,0],[l,0],[l,h],[f,h],p)}}}function U2(e,o){const t=o.length;if(t<3)return;const n=o.map(({left:s,right:a,base:c,top:h})=>{const i=Math.max(h,c+.04);return[[s[0],c,s[1]],[s[0],i,s[1]],[a[0],i,a[1]],[a[0],c,a[1]]]});for(let s=0;s<t;s++){const a=n[s],c=n[(s+1)%t];for(let h=0;h<4;h++){const i=(h+1)%4;e.quad(a[h],a[i],c[i],c[h])}}}function Vo(e,o,t,n,s,a,c,h=.85){const i=c1(o,h,c);if(i.length<(c?3:2))return;const u=i.map(r=>r.p),m=pc(u,c),w=t*.5,d=u.map((r,f)=>{const l=m[f],b=l.nx*w*l.scale,g=l.nz*w*l.scale,x=[r[0]-b,r[1]-g],v=[r[0]+b,r[1]+g],M=a(x[0],x[1]),z=a(v[0],v[1]),k=Math.min(M,z)-s,p=Math.max(Math.max(M,z)+n,k+.04);return{left:x,right:v,base:k,top:p}});c?U2(e,d):Ns(e,d)}function Ai(e,o,t,n,s,a){for(let c=0;c<a;c++){const h=c/a*Math.PI*2,i=(c+1)/a*Math.PI*2,u=Math.cos(h),m=Math.sin(h),w=Math.cos(i),d=Math.sin(i);for(let r=0;r+1<s.length;r++){const[f,l]=s[r],[b,g]=s[r+1];if(Math.hypot(b-f,g-l)<1e-5)continue;const x=[o+f*u,t+l,n+f*m],v=[o+b*u,t+g,n+b*m],M=[o+b*w,t+g,n+b*d],z=[o+f*w,t+l,n+f*d];if(f<1e-5&&b>1e-5){const k=ya(x,M,v),p=e.vertex(x,k,0,l),y=e.vertex(M,k,i*b,g),S=e.vertex(v,k,h*b,g);e.tri(p,y,S)}else if(b<1e-5&&f>1e-5){const k=ya(x,v,z),p=e.vertex(x,k,h*f,l),y=e.vertex(v,k,0,g),S=e.vertex(z,k,i*f,l);e.tri(p,y,S)}else e.quadUV(x,v,M,z,[h*f,l],[h*b,g],[i*b,g],[i*f,l])}}}function _i(e,o,t,n,s,a){const c=[0,1,0],h=e.vertex([o,t,n],c,o,n),i=e.vertexCount;for(let u=0;u<a;u++){const m=u/a*Math.PI*2,w=o+Math.cos(m)*s,d=n+Math.sin(m)*s;e.vertex([w,t,d],c,w,d)}for(let u=0;u<a;u++){const m=(u+1)%a;e.tri(h,i+m,i+u)}}function lo(e){const o=o2.surfaces.find(t=>t.id===e);if(!o)throw new Error("Missing surface in ground_plan_picasso.json: "+e);return o.outline}function Lc(e,o){const t=vo(e)<0,n=pc(e,!0),s=t?-1:1;return e.map((a,c)=>[a[0]+n[c].nx*o*s*n[c].scale,a[1]+n[c].nz*o*s*n[c].scale])}function an(e,o,t,n,s){const a=o.length>1&&o[0][0]===o[o.length-1][0]&&o[0][1]===o[o.length-1][1]?o.slice(0,-1):o;if(a.length<3)return;const c=vo(a)<0,h=c1(a,t,!0),i=h.length;for(let u=0;u<i;u++){const m=h[u].p,w=h[(u+1)%i].p,d=w[0]-m[0],r=w[1]-m[1],f=Math.hypot(d,r);if(f<1e-5)continue;const l=c?1:-1,b=[-r/f*l,0,d/f*l],g=n(m[0],m[1]),x=n(w[0],w[1]),v=h[u].s,M=u+1<i?h[u+1].s:v+f;Ts(e,[m[0],g-s,m[1]],[w[0],x-s,w[1]],[w[0],x,w[1]],[m[0],g,m[1]],[v,0],[M,0],[M,s],[v,s],b)}}function H3(e,o,t){if(be(e,o,t))return 0;let n=1/0;const s=t.length;for(let a=0;a<s;a++){const c=t[a],h=t[(a+1)%s];n=Math.min(n,ds(e,o,c[0],c[1],h[0],h[1]))}return n}function O3(e){const[o,t]=Rn(e,0),n=fs.cx,s=fs.cz;for(let a=0;a+1<cs.length;a++){const[c,h]=cs[a],[i,u]=cs[a+1],m=i-c,w=u-h,d=n*w-s*m;if(Math.abs(d)<1e-9)continue;const r=((c-o)*w-(h-t)*m)/d,f=((c-o)*s-(h-t)*n)/d;if(f>=-1e-4&&f<=1+1e-4)return r}return 8}function $3(e,o,t){const n=V2(),s=n1.every(([a,c])=>Number.isFinite(a)&&Number.isFinite(c))?n1:En.centreRowPalms.items.map(a=>a.at);{const a=o(n),c=o(e.base.junctionStone),h=o(e.base.ironBlack),i=o(e.concrete),u=o(e.base.lawn),m=v=>v<=134.58?-.95:v<=135.8?it(-.95,-2.18,An(134.58,135.8,v)):v<=140.1?-2.18:it(-2.18,-2.02,An(140.1,140.5,v)),w=v=>v<=134?.95:v<=135.8?it(.95,2.02,An(134,135.8,v)):v<=140.1?2.02:it(2.02,1.9,An(140.1,140.5,v)),d=v=>it(0,.006,An(123,124.2,v)),r=(v,M,z=0)=>{const[k,p]=ae(v,M);return[k,ft(k,p)+z,p]},f=[],l=(v,M,z)=>{const k=Math.max(1,Math.ceil((M-v)/z));for(let p=0;p<k;p++)f.push(it(v,M,p/k))};l(123,134,.5),l(134,134.58,.3),l(134.58,135.8,.3),l(135.8,140.1,.45),l(140.1,140.5,.25),f.push(140.5);for(let v=0;v+1<f.length;v++){const M=f[v],z=f[v+1],k=m(M),p=w(M),y=m(z),S=w(z),P=d(M),T=d(z),E=[k,k*.5,0,p*.5,p],A=[y,y*.5,0,S*.5,S];for(let D=0;D<4;D++)Un(a,r(M,E[D],P),r(M,E[D+1],P),r(z,A[D+1],T),r(z,A[D],T));const _=r(M,k,P),G=r(z,y,T),q=r(M,p,P),R=r(z,S,T);a.quad([G[0],G[1]-.45,G[2]],[_[0],_[1]-.45,_[2]],_,G),a.quad([q[0],q[1]-.45,q[2]],[R[0],R[1]-.45,R[2]],R,q)}{const M=d(140.5),z=r(140.5,m(140.5),M),k=r(140.5,w(140.5),M);a.quad([k[0],k[1]-.45,k[2]],[z[0],z[1]-.45,z[2]],z,k)}const b=[{s0:134.02,s1:134.28,o0:-.95,o1:.95,segs:2},{s0:135.7,s1:136,o0:-2,o1:1.8,segs:4},{s0:134.32,s1:134.58,o0:-11.45,o1:-.75,segs:12}];for(const v of b)for(let M=0;M<v.segs;M++){const z=it(v.o0,v.o1,M/v.segs),k=it(v.o0,v.o1,(M+1)/v.segs);Ge(c,[r(v.s0,z,.011),r(v.s0,k,.011),r(v.s1,k,.011),r(v.s1,z,.011)],.04)}const g=[{s:135.25,o:.28,ls:.65,lo:.42,kind:"iron"},{s:135.25,o:-.35,ls:.56,lo:.34,kind:"concrete"},{s:132.4,o:-.15,ls:.38,lo:.38,kind:"iron"}];for(const v of g){const M=v.ls*.5,z=v.lo*.5;Ge(h,[r(v.s-M,v.o-z,.012),r(v.s-M,v.o+z,.012),r(v.s+M,v.o+z,.012),r(v.s+M,v.o-z,.012)],.03);const k=M-.035,p=z-.035,y=v.kind==="concrete"?i:h,S=v.kind==="concrete"?.015:.014;Ge(y,[r(v.s-k,v.o-p,S),r(v.s-k,v.o+p,S),r(v.s+k,v.o+p,S),r(v.s+k,v.o-p,S)],.025)}const x=(v,M,z,k,p,y)=>{for(let S=0;S<p;S++){const P=it(v,M,S/p),T=it(v,M,(S+1)/p);for(let E=0;E<y;E++){const A=it(z,k,E/y),_=it(z,k,(E+1)/y);Un(u,r(P,A,.004),r(P,_,.004),r(T,_,.004),r(T,A,.004))}}};x(123,125.95,-4.85,-.95,4,4),x(125.95,134.58,-11.45,-.95,10,10)}{const a=o(n),c=o(e.base.painted),h=o(e.base.junctionStone),i=o(e.base.lawn),u=o(e.plaster);Ii(a,cs,.95,.95,1,2,(x,v)=>ft(x,v)+.003,.45,u);for(const x of Yl.flights){if(x.id==="picasso-path-cervantes-steps")continue;const v=x.foot,M=x.toward,z=V0(v,[M[0]-v[0],M[1]-v[1]]),k=0,p=x.risers,[y,S]=nt(z,k,0),[P,T]=nt(z,x.end,0),E=ft(y,S),A=ft(P,T),_=Math.max(.05,A-E),G=Math.min(E,A)-.25,q=-.95,R=x.across[1],D=(F,V,U)=>{const[$,H]=nt(z,F,V);return[$,U,H]};if(p[0]>k+.02){const F=E+.006;Ge(a,[D(k,q,F),D(k,R,F),D(p[0],R,F),D(p[0],q,F)],.032,F-.032),Ge(c,[D(k,q,F-.032),D(k,R,F-.032),D(p[0],R,F-.032),D(p[0],q,F-.032)],.1,G)}p.forEach((F,V)=>{const U=V+1<p.length?p[V+1]:x.end,[$,H]=nt(z,U,(q+R)*.5),ct=E+_*(V+1)/p.length+.008,rt=V+1===p.length?A+.008:Math.max(ct,ft($,H)+.008),yt=rt-.032;Ge(c,[D(F,q,yt),D(F,R,yt),D(U,R,yt),D(U,q,yt)],.1,G);const Tt=Math.min(F+.085,U);Ge(h,[D(F,q,rt),D(F,R,rt),D(Tt,R,rt),D(Tt,q,rt)],.032,yt),U>Tt+.005&&Ge(a,[D(Tt,q,rt),D(Tt,R,rt),D(U,R,rt),D(U,q,rt)],.032,yt)});const j=R,W=.95,C=8,B=Math.max(.1,x.end-k),O=F=>{const V=Ne((F-k)/B,0,1),[U,$]=nt(z,F,(j+W)*.5),H=it(E,A,V);return V<=.001||V>=.999?H+.006:Math.max(H,ft(U,$))+.008};for(let F=0;F<C;F++){const V=it(k,x.end,F/C),U=it(k,x.end,(F+1)/C),$=O(V),H=O(U);Ge(a,[D(V,j,$),D(V,W,$),D(U,W,H),D(U,j,H)],.038),Ge(c,[D(V,j,$-.038),D(V,W,$-.038),D(U,W,H-.038),D(U,j,H-.038)],.1,G)}}const{offset:m,thickness:w,coping:d,below:r}=Ba.wall,f=Ba.lawnBelowPath;for(const[x,v]of Ba.spans){const M=Math.max(2,Math.ceil((v-x)/1)),z=Array.from({length:M+1},(k,p)=>{const y=it(x,v,p/M),S=O3(y),P=Rn(y,S),T=Rn(y,m),E=Rn(y,m+w),A=Rn(y,Math.max(m+w+.3,S-.95)),_=ft(P[0],P[1])-f,G=ft(T[0],T[1]),q=Math.min(G,_)-r,R=Math.max(_,G+.08)+d;return{outer:T,inner:E,edge:A,lawnY:_,footY:q,wallTopY:R}});Ns(u,z.map(k=>({left:k.outer,right:k.inner,base:k.footY,top:k.wallTopY})));for(let k=0;k+1<z.length;k++){const p=z[k],y=z[k+1],S=[(p.inner[0]+p.edge[0])*.5,(p.inner[1]+p.edge[1])*.5],P=[(y.inner[0]+y.edge[0])*.5,(y.inner[1]+y.edge[1])*.5];Un(i,[p.inner[0],p.lawnY,p.inner[1]],[S[0],p.lawnY,S[1]],[P[0],y.lawnY,P[1]],[y.inner[0],y.lawnY,y.inner[1]]),Un(i,[S[0],p.lawnY,S[1]],[p.edge[0],p.lawnY,p.edge[1]],[y.edge[0],y.lawnY,y.edge[1]],[P[0],y.lawnY,P[1]])}for(const k of[z[0],z[z.length-1]]){const p=c1([k.inner,k.edge],1,!1).map(S=>S.p),y=pc(p,!1);Ns(u,p.map((S,P)=>{const T=y[P].nx*.09,E=y[P].nz*.09,A=Math.min(ft(S[0],S[1]),k.lawnY)-r;return{left:[S[0]-T,S[1]-E],right:[S[0]+T,S[1]+E],base:A,top:Math.max(k.lawnY+d,A+.08)}}))}}const l=lo("picasso-west-lawn-strip");so(i,l,1.5,(x,v)=>ft(x,v)+.04),Vo(u,l,.12,.06,.45,ft,!0,1);const b=lo("picasso-west-brick-path"),g=o(e.base.terracotta);so(g,b,1.5,(x,v)=>ft(x,v)+.012),an(g,b,1.5,(x,v)=>ft(x,v)+.012,.45);{const x=[b[1],b[2],b[3]],v=o(e.concrete),M=o(e.base.pot);Vo(v,x,.18,.018,.22,ft,!1,.8);const z=.09,k=.11,p=.094;for(let y=0;y+1<x.length;y++){const S=x[y],P=x[y+1],T=Math.hypot(P[0]-S[0],P[1]-S[1]);if(T<.05)continue;const E=V0(S,[P[0]-S[0],P[1]-S[1]]),A=Math.max(1,Math.floor(T/k));for(let _=0;_<A;_++){const G=(_+.5)*(T/A)-p*.5,q=G+p,R=(D,j)=>{const[W,C]=nt(E,D,j);return[W,ft(W,C)+.03,C]};Ge(M,[R(G,-z),R(G,z),R(q,z),R(q,-z)],.06)}}}}{const a=o(e.asphalt),c=o(e.asphaltStripe),h=o(e.disabledBlue),i=o(e.concrete),u=o(e.plaster),m=o(e.base.soil),w=o(e.base.lawn),d=o(e.base.terracotta);so(a,ua,2,(T,E)=>ft(T,E)),an(a,ua,2,(T,E)=>ft(T,E),.45),so(a,pa,2,(T,E)=>ft(T,E)-.002),an(a,pa,2,(T,E)=>ft(T,E)-.002,.45);const r=(T,E)=>ft(T,E)+.016,f=.11;for(const[T,E]of[[2,74],[79,97.5]]){ao(c,fs,T,E,2.95-f*.5,2.95+f*.5,1.2,.2,r);const A=Math.round((E-T)/2.5);for(let _=0;_<=A;_++){const G=_===A?E:T+_*2.5;ao(c,fs,G-f*.5,G+f*.5,2.95-4.8,2.95,.2,1.2,r)}}const[l,b]=Mo.centreRow.points,g=Math.hypot(b[0]-l[0],b[1]-l[1]),x=V0(l,[b[0]-l[0],b[1]-l[1]]),v=s.map(([T,E])=>w0(x,T,E)[0]),M=(T,E)=>v.some(A=>Math.abs(T-A)<E),z=Math.ceil(g/1);for(let T=0;T<z;T++){const E=it(0,g,T/z),A=it(0,g,(T+1)/z);M((E+A)*.5,.65)||ao(c,x,E,A,-.06,.06,1,.2,r)}const k=Math.floor(g/2.5);for(let T=0;T<=k;T++){const E=Math.min(g,T*2.5);M(E,.85)||(ao(c,x,E-f*.5,E+f*.5,-4.8,0,.2,1.2,r),ao(c,x,E-f*.5,E+f*.5,0,4.8,.2,1.2,r))}const[p,y]=Mo.southRow.points,S=V0(p,[y[0]-p[0],y[1]-p[1]]),P=[0,3.2,6.4,8.9,11.4,14];ao(c,S,0,14,2.2-f*.5,2.2+f*.5,1,.2,r);for(const T of P)ao(c,S,T-f*.5,T+f*.5,-2.5,2.2,.2,1.2,r);for(const[T,E]of[[0,3.2],[3.2,6.4]]){const A=(T+E)*.5,_=-.25,G=.68;ao(h,S,A-G,A+G,_-G,_+G,G,G,r);const q=(W,C)=>ft(W,C)+.02,R=.09;ao(c,S,A-G-R,A+G+R,_-G-R,_-G,G,.1,q),ao(c,S,A-G-R,A+G+R,_+G,_+G+R,G,.1,q),ao(c,S,A-G-R,A-G,_-G,_+G,.1,G,q),ao(c,S,A+G,A+G+R,_-G,_+G,.1,G,q);const D=(W,C)=>{const[B,O]=nt(S,A-W,_+C);return[B,q(B,O),O]},j=(W,C,B,O)=>{Un(c,D(W,B),D(C,B),D(C,O),D(W,O))};{const F=D(-.1,.34);for(let V=0;V<8;V++){const U=V/8*Math.PI*2,$=(V+1)/8*Math.PI*2,H=D(-.1+Math.cos(U)*.075,.34+Math.sin(U)*.075),ct=D(-.1+Math.cos($)*.075,.34+Math.sin($)*.075);vr(c,F,H,ct,[F[0],F[2]],[H[0],H[2]],[ct[0],ct[2]])}}j(-.14,-.055,-.04,.23),j(-.08,.16,.07,.145),j(-.14,.21,-.06,.02),Un(c,D(.14,-.02),D(.22,-.02),D(.34,-.34),D(.26,-.34)),j(.26,.4,-.34,-.265);{const F=115*Math.PI/180,V=348*Math.PI/180,U=12;for(let $=0;$<U;$++){const H=it(F,V,$/U),ct=it(F,V,($+1)/U),rt=Math.cos(H),yt=Math.sin(H),Tt=Math.cos(ct),Wt=Math.sin(ct);Un(c,D(-.1+rt*.14,-.17+yt*.14),D(-.1+rt*.22,-.17+yt*.22),D(-.1+Tt*.22,-.17+Wt*.22),D(-.1+Tt*.14,-.17+Wt*.14))}}}{const G=B=>-.32*Math.sin(Ne((B-1.5)/7,0,1)*Math.PI),q=B=>{const[O,F]=nt(S,B,1.95),V=ft(O,F)+.008,U=2.38+G(B),$=Math.max(U+.92,3.28),[H,ct]=nt(S,B,U),[rt,yt]=nt(S,B,$),Tt=Math.max(ft(H,ct)+.28,ft(rt,yt)+.16);return{yFoot:V,yTop:Tt}},R=q(2.452),D=q(3.948),j=Math.min(R.yFoot,D.yFoot)-.14,W=(B,O,F,V)=>{const[U,$]=nt(S,B,O);return[U,it(V.yFoot,V.yTop,F),$]},C=4;for(let B=0;B<C;B++){const O=B/C,F=(B+1)/C,V=it(1.95,3.25,O),U=it(1.95,3.25,F);Ge(i,[W(2.452,V,O,R),W(2.452,U,F,R),W(3.948,U,F,D),W(3.948,V,O,D)],.14,j)}}{const[T,E]=He.binYard.front,A=V0(T,[E[0]-T[0],E[1]-T[1]]);ao(c,A,5.2,7.3,-2.35,-2.25,1,.1,r),ao(c,A,7.25,7.35,-2.75,-1.9,.1,.5,r)}{const E=p2,_=E-.24,[G,q]=H1,R=Array.from({length:36},(C,B)=>{const O=B/36*Math.PI*2,F=Math.cos(O),V=Math.sin(O),U=[G+F*E,q+V*E],$=[G+F*_,q+V*_],H=ft(U[0],U[1]),ct=ft($[0],$[1]);return{left:U,right:$,base:Math.min(H,ct)-.12,top:Math.max(H,ct)+.18}});U2(u,R);const D=3,j=(C,B)=>{const O=B/36*Math.PI*2,F=G+Math.cos(O)*C,V=q+Math.sin(O)*C;return[F,ft(F,V)+.14,V]},W=[G,ft(G,q)+.14,q];for(let C=0;C<36;C++){const B=(C+1)%36,O=(_+.02)/D,F=j(O,C),V=j(O,B);vr(m,W,V,F,[G,q],[V[0],V[2]],[F[0],F[2]]);for(let U=1;U<D;U++){const $=(_+.02)*U/D,H=(_+.02)*(U+1)/D;Un(m,j($,C),j(H,C),j(H,B),j($,B))}}}for(const[T,E]of s){const A={ox:T,oz:E,ax:x.ax,az:x.az,cx:x.cx,cz:x.cz},_=.44,G=[nt(A,-_,-_),nt(A,_,-_),nt(A,_,_),nt(A,-_,_)];Vo(u,G,.12,.16,.1,ft,!0,.5);const q=.4,R=ft(T,E)+.13,D=(j,W)=>{const[C,B]=nt(A,j,W);return[C,R,B]};Ge(m,[D(-q,-q),D(-q,q),D(q,q),D(q,-q)],.14)}{const T=lo("picasso-gatehouse-island"),E=lo("picasso-gatehouse-lawn");so(d,T,1.5,(_,G)=>ft(_,G)+.15),Vo(u,T,.18,.165,.12,ft,!0,.8),so(w,E,1.2,(_,G)=>ft(_,G)+.195),Vo(u,E,.14,.215,.08,ft,!0,.8);const A=lo("picasso-entry-planter");so(m,A,1,(_,G)=>ft(_,G)+.22),Vo(u,A,.18,.25,.12,ft,!0,.7)}}{const a=o(e.azulejo),c=o(e.base.terracotta),h=o(e.plaster),i=o(e.base.soil),u=o(e.gravel),m=o(e.base.coping),w=o(e.base.poolTile),[d,r]=Mo.southRow.points,f=V0(d,[r[0]-d[0],r[1]-d[1]]),l=[-f.cx,0,-f.cz],b=-1.2,g=2.45,x=3.95,v=13.4,M=G=>{const q=Ne((G-1.5)/7,0,1);return-.32*Math.sin(q*Math.PI)},z=G=>{const q=2.38+M(G),R=q+.44,D=Math.max(R+.48,3.28),[j,W]=nt(f,G,q),[C,B]=nt(f,G,R),[O,F]=nt(f,G,D),V=ft(j,W),U=Math.max(V+.28,ft(O,F)+.16),$=(V+U)*.5;return{c1:q,c2:R,c3:D,x1:j,z1:W,x2:C,z2:B,x3:O,z3:F,y0:V,y1:$,y2:U}},k=[[b,g,8],[x,v,20]];for(const[G,q,R]of k){for(let D=0;D<R;D++){const j=it(G,q,D/R),W=it(G,q,(D+1)/R),C=z(j),B=z(W);Ts(a,[C.x1,C.y0-.02,C.z1],[B.x1,B.y0-.02,B.z1],[B.x1,B.y1-.025,B.z1],[C.x1,C.y1-.025,C.z1],[j,0],[W,0],[W,.154],[j,.154],l);const[O,F]=nt(f,j,C.c1-.02),[V,U]=nt(f,W,B.c1-.02);Ge(c,[[O,C.y1,F],[C.x2,C.y1,C.z2],[B.x2,B.y1,B.z2],[V,B.y1,U]],.032),Ts(a,[C.x2,C.y1,C.z2],[B.x2,B.y1,B.z2],[B.x2,B.y2-.025,B.z2],[C.x2,C.y2-.025,C.z2],[j,0],[W,0],[W,.154],[j,.154],l);const[$,H]=nt(f,j,C.c2-.02),[ct,rt]=nt(f,W,B.c2-.02);Ge(c,[[$,C.y2,H],[C.x3,C.y2,C.z3],[B.x3,B.y2,B.z3],[ct,B.y2,rt]],.035)}for(const[D,j]of[[G,G+.06],[q-.06,q]]){const W=z(D),C=z(j),B=Math.min(W.y0,C.y0)-.14,O=(F,V,U)=>{const[$,H]=nt(f,F,V);return[$,U,H]};Ge(h,[O(D,W.c1+.004,W.y1-.025),O(D,W.c2+.004,W.y1-.025),O(j,C.c2+.004,C.y1-.025),O(j,C.c1+.004,C.y1-.025)],.12,B),Ge(h,[O(D,W.c2+.004,W.y2-.025),O(D,W.c3,W.y2-.025),O(j,C.c3,C.y2-.025),O(j,C.c2+.004,C.y2-.025)],.14,B)}}const p=zo.parterre.corners,y=lo("picasso-formal-garden-courtyard"),[S]=w0(f,yn[0][0],yn[0][1]),[P]=w0(f,yn[1][0],yn[1][1]),T=[nt(f,S,3.25),nt(f,P,3.25),y[1],y[0],y[10],y[9],yn[3],yn[4]],E=(G,q)=>{const[R,D]=w0(f,G,q),j=ft(G,q);if(R>=b-.5&&R<=v+.5&&D<5.65){const W=z(Ne(R,b,v)),C=Math.max(.02,W.y2-ft(W.x3,W.z3));return j+it(C,.02,An(3.25,5.65,D))}return j+.02};so(c,T,1.8,E),an(c,T,1.8,E,.45),so(c,y,1.8,(G,q)=>ft(G,q)+.02,[p]),an(c,y,1.8,(G,q)=>ft(G,q)+.02,.45);const A=[[-59.2,32],[-57.5,31.3],[-55.3,32.8],[-53.6,35],[-54.4,36.6],[-56.8,35.5],[-58.8,33.8]];Vo(h,A,.2,.24,.12,ft,!0,.7),so(i,Lc(A,.08),1,(G,q)=>ft(G,q)+.18);const _=[[-51.4,34.4],[-49.5,32.2],[-46.8,30.6],[-45,31.5],[-46.2,33.4],[-48.6,34.8],[-50.8,35.6]];Vo(h,_,.2,.24,.12,ft,!0,.7),so(i,Lc(_,.08),1,(G,q)=>ft(G,q)+.18),Vo(h,p,zo.parterre.kerb.width,zo.parterre.kerb.height,.14,ft,!0,.9),so(u,Lc(p,zo.parterre.kerb.width*.45),1.5,(G,q)=>ft(G,q)+.04);{const{centre:G,outerRadius:q,rimHeight:R,tierHeight:D}=zo.parterre.fountain,[j,W]=G,C=ft(j,W)+.04,B=q-.2,O=[[q+.04,-.1],[q,R-.06],[q+.05,R-.05],[q+.05,R],[B-.02,R],[B-.02,R-.06],[B,R-.06],[B,.08]];Ai(m,j,C,W,O,32),_i(w,j,C+R-.08,W,B-.01,32),Ai(m,j,C,W,[[.34,.08],[.32,.24],[.22,.34],[.18,.72],[.28,.8],[.62,.88],[.66,.94],[.58,.95],[.16,.88],[.13,1.16],[.32,1.24],[.34,1.28],[.12,1.25],[.06,D],[0,D]],24),_i(w,j,C+.92,W,.56,24)}}{const a=o(e.asphalt),c=o(e.concrete),h=o(e.laneConcrete),i=o(e.base.junctionStone),u=o(e.base.ironBlack),m=o(e.castIronGrate),w=o(e.base.terracotta),d=[V1[0],...B1];Ii(a,d,3.2,3.2,1.5,4,ft,.45),ao(a,Go,0,24,-12,-3,2,2.25,(v,M)=>ft(v,M)-.005,(v,M,z,k)=>[z,k]);const r=lo("picasso-hotel-apron");so(a,r,2,(v,M)=>ft(v,M)-.004),an(a,r,2,(v,M)=>ft(v,M)-.004,.45);const f=lo("picasso-beach-road-forecourt");so(a,f,2,(v,M)=>ft(v,M)-.004),an(a,f,2,(v,M)=>ft(v,M)-.004,.45);{const v=[[-18,47],[-13.8,57.5],[-8,64.4],[-4.7,68.8],[-.7,72.5],[2,73.2],[3.6,70.6],[-2.5,66.8],[-8,60.5],[-14.5,47.8]],M=(z,k)=>{const[p]=e1(z,k),[y,S]=Re(Ne(p,24,68),7.2);return Math.min(ft(z,k),ft(y,S)+.08)-.007};so(a,v,1.5,M),an(a,v,1.5,M,.55)}const l=lo("picasso-service-pavement");so(c,l,1.2,(v,M)=>ft(v,M)+.12),an(c,l,1.2,(v,M)=>ft(v,M)+.12,.48);const b=[l[0],l[14],l[13],l[12]];Vo(i,b,.14,.125,.45,ft,!1,.8);{const v=[[24.2,3.6,-1.7,.12],[27.5,3.85,-1.8,.085],[33,3.95,-1.2,.08],[36.3,4,-.5,.08],[42.5,3.85,.8,.08],[46.1,3.8,1.6,.08],[49.05,4.3,2.5,.07]],M=[];for(let p=0;p+1<v.length;p++){const[y,S,P,T]=v[p],[E,A,_,G]=v[p+1],q=Math.max(2,Math.ceil((E-y)/1.4));for(let R=0;R<q;R++){const D=R/q,j=(R+1)/q,W=it(y,E,D),C=it(y,E,j),B=it(S,A,D),O=it(S,A,j),F=it(P,_,D),V=it(P,_,j),U=ft(...Re(W,B))+it(T,G,D),$=ft(...Re(C,O))+it(T,G,j),[H,ct]=Re(W,B),[rt,yt]=Re(C,O),[Tt,Wt]=Re(W,F),[t0,mt]=Re(C,V);p===0&&R===0&&M.push([H,ct]),M.push([rt,yt]),Ge(c,[[Tt,U,Wt],[H,U,ct],[rt,$,yt],[t0,$,mt]],.52)}}Vo(i,M,.14,.09,.48,ft,!1,.8);const z=[[-7.33,64.06],[-4.2,68.4],[-.2,72.1],[1.36,72.03]],k=[];for(let p=0;p+1<z.length;p++){const y=z[p],S=z[p+1],P=Math.hypot(S[0]-y[0],S[1]-y[1]);if(P<.05)continue;const T=V0(y,[S[0]-y[0],S[1]-y[1]]),E=Math.max(2,Math.ceil(P/1.4));for(let A=0;A<E;A++){const _=it(0,P,A/E),G=it(0,P,(A+1)/E),[q,R]=nt(T,_,-.78),[D,j]=nt(T,G,-.78),[W,C]=nt(T,_,.3),[B,O]=nt(T,G,.3),F=ft(q,R)+.06,V=ft(D,j)+.06;A===0&&k.push([q,R]),k.push([D,j]),Ge(c,[[W,F,C],[q,F,R],[D,V,j],[B,V,O]],.52)}}Vo(i,k,.14,.07,.48,ft,!1,.8)}{const v=He.binStoreDetails.street.ramp,M=.13,z=M+v.width,k=4,p=(y,S,P)=>{const[T,E]=Re(y,S);return[T,ft(T,E)+P,E]};for(let y=0;y<k;y++){const S=it(v.to,v.from,y/k),P=it(v.to,v.from,(y+1)/k),T=it(.01,v.rise,y/k),E=it(.01,v.rise,(y+1)/k);Ge(c,[p(S,z,T),p(S,M,T),p(P,M,E),p(P,z,E)],.14)}Ge(c,[p(0,z,v.rise),p(0,M,v.rise),p(1.55,M,v.rise),p(1.55,z,v.rise)],.14)}const g=lo("picasso-beach-lane-concrete");so(c,g,1.6,(v,M)=>ft(v,M)-.008),an(c,g,1.6,(v,M)=>ft(v,M)-.008,.45),ao(h,aa,0,sa,-1.7,1.7,1,.85,(v,M)=>ft(v,M)+.004,(v,M)=>[v,-M]);{const v=sa-.55,M=Math.ceil(v/1),z=(k,p,y)=>{const[S,P]=hn(k,p);return[S,ft(S,P)+y,P]};for(let k=0;k<M;k++){const p=it(0,v,k/M),y=it(0,v,(k+1)/M);Ge(c,[z(p,-1.65,.12),z(p,-2.95,.12),z(y,-2.95,.12),z(y,-1.65,.12)],.48)}Vo(i,[hn(0,-1.65),hn(v,-1.65)],.14,.125,.45,ft,!1,1)}const x=(v,M,z,k)=>{const p=z*.5,y=k*.5,S=M-p,P=M+p,T=v-y,E=v+y,A=(V,U)=>ft(...hn(V,U)),[_,G,q,R]=[A(T,S),A(T,P),A(E,S),A(E,P)],D=(V,U,$)=>{const[H,ct]=hn(V,U),rt=(U-S)/(P-S);return[H,it(it(_,G,rt),it(q,R,rt),(V-T)/(E-T))+$,ct]},j=.035,W=Math.max(4,Math.round(z/.5));Ge(u,[D(T,P,.008),D(T,S,.008),D(E,S,.008),D(E,P,.008)],.045),Ge(u,[D(T,P,.015),D(T,S,.015),D(T+j,S,.015),D(T+j,P,.015)],.04),Ge(u,[D(E-j,P,.015),D(E-j,S,.015),D(E,S,.015),D(E,P,.015)],.04),Ge(u,[D(T,S+j,.015),D(T,S,.015),D(E,S,.015),D(E,S+j,.015)],.04),Ge(u,[D(T,P,.015),D(T,P-j,.015),D(E,P-j,.015),D(E,P,.015)],.04);const C=S+j,B=P-j,O=T+j,F=E-j;for(let V=0;V<W;V++){const U=it(C,B,V/W),$=it(C,B,(V+1)/W),H=V/W*z,ct=(V+1)/W*z;Q1(m,D(O,U,.016),D(O,$,.016),D(F,$,.016),D(F,U,.016),[H,0],[ct,0],[ct,.5],[H,.5])}};x(16,0,3.3,.38);{const[v,M]=Fn.mouth.grate.centre,[z,k]=w0(aa,v,M);x(z,-k,Fn.mouth.grate.length,Fn.mouth.grate.width)}ao(w,aa,34.95,sa,-5.5,6.5,.55,.85,(v,M)=>ft(v,M)-.02,(v,M,z,k)=>[z,k]),ao(w,aa,sa,40,-5.5,6.5,.85,.85,(v,M)=>ft(v,M)+.003,(v,M,z,k)=>[z,k]),an(w,[hn(34.95,5.5),hn(34.95,-6.5),hn(40,-6.5),hn(40,5.5)],1.5,(v,M)=>ft(v,M)-.02,.45)}{const a=o(t),c=[V1[0],...B1],h=[ae(123,0),ae(140.5,0)],i=lo("picasso-service-pavement"),u=[ua,pa,yn,lo("picasso-formal-garden-courtyard"),i,lo("picasso-hotel-apron"),lo("picasso-beach-road-forecourt"),lo("picasso-beach-lane-concrete"),lo("picasso-west-lawn-strip"),lo("picasso-west-brick-path")],m=(M,z)=>{let k=Math.min(Math.max(0,Yo(M,z,c)-3.2),Math.max(0,Yo(M,z,cs)-1),Math.max(0,Yo(M,z,o1)-3),Math.max(0,Yo(M,z,h)-2.2));if(k>0){for(const q of u)if(k=Math.min(k,H3(M,z,q)),k===0)break}const p=An(-112,-118,M)*An(-32,-38,z),y=it(.1,.12,p);let S=k<=4?.35:it(.35,y,An(4,8,k)),P=ft(M,z);const[T,E]=e1(M,z),A=M>=-15&&M<=12&&z>=45&&z<=78,_=T>=20&&T<=78&&E>=-4&&E<=8;if((A||_)&&(S=Math.max(S,.45),_||E<=9.5)){const[q,R]=Re(Ne(T,20,74),7.5);P=Math.min(P,ft(q,R))}let G=P-S;return z>=100&&M>=10?G=Math.min(G,-2.65):z>=102.5&&M>=-60&&(G=Math.min(G,-2.05)),G},w=ae(123,-6),d=ae(123,3),r=Math.max(-75,ae(123,0)[0]+18),f=[w,[-118,-35],[-145,-35],[-145,-95],[-115,-95],[-115,ho.z0],[ho.x1,ho.z0],[ho.x1,ho.z1],[-84,ho.z1],[-84,34],d];so(a,f,2,m,[i]);const l=(M,z,k)=>{const p=c1(M,z,!1),y=(S,P,T,E,A,_,G,q,R)=>{const D=Math.max(A,G),j=Math.max(_,q),W=Math.min(A,G)-.04,C=Math.min(_,q)-.04,O=A+_>=G+q?R:[-R[0],0,-R[2]];Ts(a,[S[0],W,S[1]],[P[0],C,P[1]],[P[0],j,P[1]],[S[0],D,S[1]],[T,W],[E,C],[E,j],[T,D],O)};for(let S=0;S+1<p.length;S++){const P=p[S].p,T=p[S+1].p,E=p[S].s,A=p[S+1].s,_=T[0]-P[0],G=T[1]-P[1],q=Math.hypot(_,G);if(q<1e-5)continue;const R=[-G/q,0,_/q],D=m(P[0],P[1]),j=m(T[0],T[1]),W=k(P[0],P[1]),C=k(T[0],T[1]),B=D-W,O=j-C;if(B*O<-1e-6){const F=-B/(O-B),V=[it(P[0],T[0],F),it(P[1],T[1],F)],U=it(E,A,F),$=it(D,j,F);y(P,V,E,U,D,$,W,$,R),y(V,T,U,A,$,j,$,C,R)}else y(P,T,E,A,D,j,W,C,R)}};l([[-145,-35],[-118,-35],w],1,()=>0),l([d,[-84,34],[-84,ho.z1],[r,ho.z1]],1,()=>0);const b=-.27-.014,g=[-6,-5,-4,-3,-2,-1,0,1,2,3],x=g.map(M=>ae(123,M)),v=M=>M<=-5?it(0,b,Ne(M+6,0,1)):M>=2?it(b,0,Ne(M-2,0,1)):b;for(let M=0;M+1<g.length;M++){const z=g[M],k=g[M+1],p=x[M],y=x[M+1],S=y[0]-p[0],P=y[1]-p[1],T=Math.hypot(S,P);if(T<1e-5)continue;const E=[-P/T,0,S/T],A=m(p[0],p[1]),_=m(y[0],y[1]),G=v(z),q=v(k),R=A-G,D=_-q,j=(W,C,B,O,F,V,U,$)=>{const H=Math.max(F,U),ct=Math.max(V,$),rt=Math.min(F,U)-.04,yt=Math.min(V,$)-.04,Tt=F+V>=U+$?E:[-E[0],0,-E[2]];Ts(a,[W[0],rt,W[1]],[C[0],yt,C[1]],[C[0],ct,C[1]],[W[0],H,W[1]],[B,rt],[O,yt],[O,ct],[B,H],Tt)};if(R*D<-1e-6){const W=-R/(D-R),C=[it(p[0],y[0],W),it(p[1],y[1],W)],B=it(z,k,W),O=it(A,_,W);j(p,C,z,B,A,O,G,O),j(C,y,B,k,O,_,O,q)}else j(p,y,z,k,A,_,G,q)}}{const a=o(e.sea),c=-120,h=220,i=106,u=330,m=-2.6,w=1.2,d=12,r=8;for(let f=0;f<d;f++){const l=it(c,h,f/d),b=it(c,h,(f+1)/d);for(let g=0;g<r;g++){const x=it(i,u,g/r),v=it(i,u,(g+1)/r),M=it(m,w,g/r),z=it(m,w,(g+1)/r);Q1(a,[l,M,x],[b,M,x],[b,z,v],[l,z,v],[l,x],[b,x],[b,v],[l,v])}}}}const Ve=`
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
`;function Y3(e){if(typeof document>"u")return P0({key:`x3-sign-${e}-fallback`,surface:"PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){ PS s = newPS(); s.albedo = vec3(0.85); s.rough = 0.55; return s; }"});const o=document.createElement("canvas"),t=e==="picasso"||e==="juangris"||e==="comunidad"||e==="90miles";o.width=t?512:256,o.height=t?128:256;const n=o.getContext("2d");if(n)if(e==="picasso"||e==="juangris"){n.fillStyle="#f2efe8",n.fillRect(0,0,o.width,o.height),n.strokeStyle="#222938",n.lineWidth=6,n.strokeRect(6,6,o.width-12,o.height-12),n.fillStyle="#172235",n.font="bold 46px Georgia, serif",n.textAlign="center",n.textBaseline="middle";const c=e==="picasso"?"CALLE DE PICASSO":"CALLE DE JUAN GRIS";n.fillText(c,o.width/2,o.height/2+2,o.width-36),n.strokeStyle="rgba(80,80,75,0.22)",n.lineWidth=2;for(let h=64;h<o.width;h+=64)n.beginPath(),n.moveTo(h,8),n.lineTo(h,o.height-8),n.stroke()}else e==="moto-p"?(n.fillStyle="#0e4ea3",n.fillRect(0,0,256,256),n.strokeStyle="#f4f6f9",n.lineWidth=10,n.strokeRect(10,10,236,236),n.fillStyle="#ffffff",n.font="bold 150px Arial, sans-serif",n.textAlign="left",n.textBaseline="middle",n.fillText("P",32,118),n.strokeStyle="#ffffff",n.lineWidth=9,n.beginPath(),n.arc(146,198,22,0,Math.PI*2),n.stroke(),n.beginPath(),n.arc(212,198,22,0,Math.PI*2),n.stroke(),n.beginPath(),n.moveTo(146,198),n.lineTo(170,168),n.lineTo(202,168),n.lineTo(212,198),n.moveTo(192,150),n.lineTo(210,150),n.stroke()):e==="extintor"?(n.fillStyle="#c11818",n.fillRect(0,0,256,256),n.strokeStyle="#f5f5f5",n.lineWidth=8,n.strokeRect(8,8,240,240),n.fillStyle="#ffffff",n.fillRect(102,76,52,98),n.fillRect(114,56,28,22),n.beginPath(),n.moveTo(142,62),n.lineTo(180,48),n.lineTo(184,62),n.lineTo(144,72),n.fill(),n.font="bold 36px Arial, sans-serif",n.textAlign="center",n.textBaseline="middle",n.fillText("EXTINTOR",128,214)):e==="rubbish"?(n.fillStyle="#f4f2ec",n.fillRect(0,0,256,256),n.strokeStyle="#8a8a85",n.lineWidth=8,n.strokeRect(4,4,248,248),n.fillStyle="#1c1f24",n.textAlign="center",n.textBaseline="middle",n.font="bold 34px Arial, sans-serif",n.fillText("RUBBISH",128,56),n.font="bold 30px Arial, sans-serif",n.fillText("COLLECTION",128,96),n.fillStyle="#4a4e54",n.fillRect(36,128,184,3),n.fillStyle="#1c1f24",n.font="bold 32px Arial, sans-serif",n.fillText("DEPOSITO",128,168),n.fillText("BASURA",128,208)):e==="comunidad"?(n.fillStyle="#efeae0",n.fillRect(0,0,512,128),n.fillStyle="#1d2833",n.textAlign="center",n.textBaseline="middle",n.font="bold 34px Georgia, serif",n.fillText("COMUNIDAD VILLACANA",256,46),n.font="bold 30px Georgia, serif",n.fillText("OFICINAS",256,92)):e==="oficinas-board"?(n.fillStyle="#f2efe7",n.fillRect(0,0,256,256),n.strokeStyle="#3a424a",n.lineWidth=8,n.strokeRect(8,8,240,240),n.fillStyle="#22303c",n.textAlign="center",n.font="bold 24px Georgia, serif",n.fillText("OFICINAS",128,62),n.fillText("VILLACANA",128,96),n.fillStyle="#5c6770",n.fillRect(42,120,172,3),n.fillRect(52,146,152,8),n.fillRect(62,172,132,8),n.fillRect(58,198,140,8)):e==="90miles"?(n.fillStyle="#141618",n.fillRect(0,0,512,128),n.strokeStyle="#d8d4ca",n.lineWidth=4,n.strokeRect(6,6,500,116),n.fillStyle="#f4f2ec",n.textAlign="center",n.textBaseline="middle",n.font="italic bold 66px Georgia, serif",n.fillText("90 miles",256,66)):e==="wheelchair"&&(n.fillStyle="#0e4ea3",n.fillRect(0,0,256,256),n.strokeStyle="#f4f6f9",n.lineWidth=10,n.strokeRect(10,10,236,236),n.fillStyle="#ffffff",n.strokeStyle="#ffffff",n.lineWidth=16,n.lineCap="round",n.lineJoin="round",n.beginPath(),n.arc(114,62,16,0,Math.PI*2),n.fill(),n.beginPath(),n.moveTo(114,86),n.lineTo(116,148),n.lineTo(172,148),n.lineTo(192,196),n.moveTo(116,118),n.lineTo(158,118),n.stroke(),n.beginPath(),n.arc(114,166,44,.25*Math.PI,1.38*Math.PI),n.stroke());const s=new r1(o);s.anisotropy=4,s.needsUpdate=!0;const a=P0({key:`x3-sign-${e}`,uniforms:{uSign:{value:s}},surface:Ve+`
uniform sampler2D uSign;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  vec3 texC = texture2D(uSign, clamp(uv, 0.0, 1.0)).rgb;
  s.albedo = pow(max(texC, vec3(0.0)), vec3(2.2));
  s.emissive = x3Bounce(s.albedo, wn, 0.92);
  s.rough = 0.50;
  return s;
}`});return a.name=`x3-sign-${e}`,a}function X3(e){const o=new Map,t=P=>{let T=o.get(P);return T||(T=Y3(P),o.set(P,T)),T},n=P0({key:"x3-asphalt",surface:Ve+`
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
}`}),s=P0({key:"x3-stripe",surface:Ve+`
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
}`}),a=P0({key:"x3-blue-paint",surface:Ve+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float grit = vnoise2(wp.xz * 140.0);
  float wear = fbm2(wp.xz * 3.0);
  s.albedo = mix(vec3(0.14, 0.33, 0.56), vec3(0.24, 0.48, 0.74), wear) * (0.88 + 0.20 * grit);
  s.emissive = x3Bounce(s.albedo, wn, 0.64);
  s.rough = 0.82;
  s.height = 0.0011 * grit;
  return s;
}`}),c=P0({key:"x3-concrete",surface:Ve+`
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
}`}),h=P0({key:"x3-lane-concrete",surface:Ve+`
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
}`}),i=P0({key:"x3-azulejo",surface:Ve+`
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
}`}),u=P0({key:"x3-gravel",surface:Ve+`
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
}`}),m=P0({key:"x3-bin-dado",surface:Ve+`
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
}`}),w=P0({key:"x3-plaster",surface:Ve+`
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
}`}),d=P0({key:"x3-sandstone",surface:Ve+`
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
}`}),r=P0({key:"x3-red-stripe",surface:Ve+`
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
}`}),f=P0({key:"x3-blue-bollard",surface:Ve+`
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
}`}),l=P0({key:"x3-car-paint",surface:Ve+`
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
}`}),b=P0({key:"x3-car-glass",surface:Ve+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = vec3(0.035, 0.05, 0.065);
  s.emissive = x3Bounce(vec3(0.14, 0.18, 0.22), wn, 0.35);
  s.rough = 0.05;
  s.metal = 0.22;
  s.clear = 0.96;
  s.ccRough = 0.03;
  return s;
}`}),g=P0({key:"x3-tyre",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = vec3(0.055, 0.055, 0.06) * (0.85 + 0.25 * vnoise(wp * 45.0));
  s.rough = 0.92;
  return s;
}`}),x=P0({key:"x3-yellow-bin",surface:Ve+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float scuff = fbm3(wp * 4.5);
  s.albedo = vec3(0.86, 0.66, 0.05) * (0.86 + 0.20 * scuff);
  s.emissive = x3Bounce(s.albedo, wn, 0.68);
  s.rough = 0.50;
  return s;
}`}),v=P0({key:"x3-green-igloo",surface:Ve+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float scuff = fbm3(wp * 4.0);
  s.albedo = vec3(0.08, 0.38, 0.18) * (0.88 + 0.18 * scuff);
  s.emissive = x3Bounce(s.albedo, wn, 0.65);
  s.rough = 0.42;
  s.clear = 0.22;
  return s;
}`}),M=P0({key:"x3-grey-bin",surface:Ve+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float scuff = fbm3(wp * 4.5);
  s.albedo = vec3(0.30, 0.32, 0.34) * (0.86 + 0.22 * scuff);
  s.emissive = x3Bounce(s.albedo, wn, 0.68);
  s.rough = 0.58;
  return s;
}`}),z=P0({key:"x3-maroon-metal",surface:Ve+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float slat = smoothstep(0.25, 0.75, fract(uv.y * 16.0));
  s.albedo = vec3(0.28, 0.10, 0.08) * (0.78 + 0.28 * slat);
  s.emissive = x3Bounce(s.albedo, wn, 0.68);
  s.metal = 0.32;
  s.rough = 0.52;
  s.height = slat * 0.003;
  return s;
}`}),k=P0({key:"x3-foliage",params:{side:No},translucency:!0,surface:Ve+`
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
}`}),p=P0({key:"x3-sea",surface:`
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
}`}),y=P0({key:"x3-breeze-block",surface:Ve+`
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
}`}),S=P0({key:"x3-cast-grate",surface:Ve+`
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
}`});return{base:e,asphalt:n,asphaltStripe:s,disabledBlue:a,concrete:c,laneConcrete:h,azulejo:i,gravel:u,binDado:m,plaster:w,sandstone:d,redStripe:r,blueBollard:f,carPaint:l,carGlass:b,tyre:g,yellowBin:x,greenIgloo:v,greyBin:M,maroonMetal:z,leaf:k,sea:p,breezeBlock:y,castIronGrate:S,sign:t}}const ut=(e,o,t)=>new et(e,o,t);function Z3(e,o,t){let n=t[0],s=1/0;for(let a=0;a+1<t.length;a++){const[c,h]=t[a],[i,u]=t[a+1],m=i-c,w=u-h,d=m*m+w*w,r=d>1e-9?Math.max(0,Math.min(1,((e-c)*m+(o-h)*w)/d)):0,f=c+m*r,l=h+w*r,b=(e-f)*(e-f)+(o-l)*(o-l);b<s&&(s=b,n=[f,l])}return n}function Fc(e,o){const[t,n]=Z3(e,o,cs);return ft(t,n)-.03}function _e(e,o,t,n,s,a,c,h,i,u,m){const w=-s,d=n,r=(f,l,b)=>[o+n*f+w*b,l,t+s*f+d*b];e.quad(r(a,u,i),r(c,u,i),r(c,m,i),r(a,m,i)),e.quad(r(c,u,h),r(a,u,h),r(a,m,h),r(c,m,h)),e.quad(r(c,u,i),r(c,u,h),r(c,m,h),r(c,m,i)),e.quad(r(a,u,h),r(a,u,i),r(a,m,i),r(a,m,h)),e.quad(r(a,m,i),r(c,m,i),r(c,m,h),r(a,m,h)),e.quad(r(a,u,h),r(c,u,h),r(c,u,i),r(a,u,i))}function Po(e,o,t){const[n,s,a,c]=o,[h,i,u,m]=t;e.quad(c,a,u,m),e.quad(s,n,h,i),e.quad(a,s,i,u),e.quad(n,c,m,h),e.quad(m,u,i,h),e.quad(n,s,a,c)}function mc(e,o,t,n,s,a,c,h){const i=new et(-Math.sin(t),0,Math.cos(t)).multiplyScalar(s*.5),u=o.clone().add(new et(Math.cos(t)*n,a-c,Math.sin(t)*n)),m=o.clone().lerp(u,.48);m.y+=c*.28,e.seed=h,e.quad(ue(o),ue(m.clone().add(i)),ue(u),ue(m.sub(i)))}function qe(e,o,t,n,s,a,c,h){const i=t.clone().normalize(),u=Math.abs(i.y)>.92?ut(1,0,0):ut(0,1,0),m=i.clone().cross(u).normalize(),w=m.clone().cross(i).normalize(),d=Math.cos(a),r=Math.sin(a),f=m.clone().multiplyScalar(d).addScaledVector(w,r).multiplyScalar(s*.5),l=w.clone().multiplyScalar(d).addScaledVector(m,-r),b=o.clone().addScaledVector(i,n),g=o.clone().addScaledVector(i,n*.48).addScaledVector(l,c);e.seed=h,e.quad(ue(o),ue(g.clone().add(f)),ue(b),ue(g.clone().sub(f)))}function tc(e,o,t,n,s,a,c,h,i,u,m){const w=n.clone().addScaledVector(s,a);qt(e,n,w,.011,.004,4);for(let d=0;d<i;d++){const r=.25+.75*d/Math.max(1,i-1),f=n.clone().lerp(w,r),l=d*2.39996+t()*.55,b=c*I(t,.78,1.22),g=h*I(t,.8,1.2),x=b*I(t,.22,.65),v=b*I(t,.16,.44);mc(o,f,l,b,g,x,v,I(t,u,m))}}function _n(e,o,t,n,s,a,c,h=18,i){const u=i??ft(s,a),m=n()*Math.PI*2,w=I(n,.18,.52),d=11;let r=ut(s,u-.18,a);for(let b=1;b<=d;b++){const g=b/d,x=Math.sin(g*Math.PI*.78)*w,v=ut(s+Math.cos(m)*x,u-.18+(c+.18)*g,a+Math.sin(m)*x),M=it(.29,.145,(b-1)/d)*(b===1?1.12:1),z=it(.29,.145,g)*(1+.05*(b%2*2-1));qt(e,r,v,M,z,7),r=v}const f=r.clone().add(ut(0,.34,0));qt(e,r.clone().add(ut(0,-.18,0)),f,.21,.16,7);for(let b=0;b<6;b++){const g=b/6*Math.PI*2+n()*.3,x=r.clone().add(ut(Math.cos(g)*.14,-.08,Math.sin(g)*.14)),v=r.clone().add(ut(Math.cos(g)*.44,-.68-n()*.28,Math.sin(g)*.44));qt(e,x,v,.036,.012,4)}const l=r.clone().add(ut(0,.18,0));for(let b=0;b<h;b++){const g=b<5?0:b<12?1:2,x=b*2.39996+n()*.28,v=Math.cos(x),M=Math.sin(x),z=-M,k=v,p=(g===0?1.85:g===1?2.55:2.35)*I(n,.88,1.14),y=g===0?1.35:g===1?.72:.12,S=g===0?-.15:g===1?-.85:-1.55,P=5;let T=l.clone();for(let E=1;E<=P;E++){const A=E/P,_=Math.sin(A*Math.PI*.85)*y+A*A*S,G=l.clone().add(ut(v*p*A,_,M*p*A));qt(o,T,G,it(.028,.008,(E-1)/P),it(.028,.005,A),4);const q=E===1?1:2;for(let R=0;R<q;R++){const D=(R+.5)/q,j=(E-1+D)/P;if(j<.16)continue;const W=T.clone().lerp(G,D),C=Math.sin(Math.min(1,(j-.12)/.88)*Math.PI),B=(.36+.44*C)*I(n,.88,1.12),O=.055+.03*C,F=I(n,.55,.88);for(const V of[-1,1]){const U=ut(z*V*.76+v*.48,.24-.55*j,k*V*.76+M*.48).normalize(),$=W.clone().addScaledVector(U,B*.52);$.y+=.05;const H=W.clone().addScaledVector(U,B);H.y-=B*.36;const ct=ut(v*O*.5,.02,M*O*.5);t.seed=F,t.quad(ue(W),ue($.clone().add(ct)),ue(H),ue($.clone().sub(ct)))}}T=G}}}function Hs(e,o,t,n,s,a,c,h=0){const i=ft(s,a)+h,u=1.05*c,m=ut(s,i-.16-h,a),w=ut(s+I(n,-.06,.06),i+u,a+I(n,-.06,.06));qt(e,m,w,.19*c,.15*c,7);const d=13;for(let r=0;r<d;r++){const f=r*2.39996+n()*.25,l=r<4?.88:r<9?.52:.16,b=(.72+n()*.28)*c,g=Math.cos(f),x=Math.sin(f),v=w.clone().add(ut(g*b*Math.cos(l),Math.sin(l)*b,x*b*Math.cos(l)));qt(o,w,v,.022*c,.014*c,4);const M=(.62+n()*.16)*c;for(let z=-3;z<=3;z++){const k=f+z*.26,p=M*(1-Math.abs(z)*.07),y=(.24-Math.abs(z)*.04)*c,S=(.28+Math.abs(z)*.05)*c;mc(t,v,k,p,.095*c,y,S,I(n,.42,.78))}}}function K3(e,o,t,n,s,a,c=.16){const h=ft(n,s),i=h+c,u=ut(n,i+.68,s);qt(e,ut(n,h-.15,s),u,.19,.135,8);const m=ut(n,i+a,s);qt(o,u.clone().add(ut(0,-.06,0)),m,.115,.062,6);for(let w=0;w<18;w++){const d=w*2.39996+I(t,-.18,.18),r=w/18,f=ut(n+Math.cos(d)*.05,i+.56+r*.55,s+Math.sin(d)*.05),l=.28+I(t,.14,.62),b=n+Math.cos(d)*l,g=s+Math.sin(d)*l,x=ut(b,f.y+I(t,.16,.34),g),v=i+a*I(t,.62,.98),M=ut(b+Math.cos(d)*.05,v,g+Math.sin(d)*.05);if(qt(o,f,x,.088,.072,6),qt(o,x,M,.074,.042,6),w%2===0){const z=x.clone().lerp(M,.38),k=z.x+Math.cos(d+.35)*.22,p=z.z+Math.sin(d+.35)*.22,y=ut(k,z.y+.16,p),S=ut(k,v-I(t,.12,.36),p);qt(o,z,y,.058,.048,6),qt(o,y,S,.05,.03,6)}}}function Nc(e,o,t,n,s,a,c=0){const h=ft(n,s),i=ut(n,h+c+.42*a,s);qt(e,ut(n,h-.14,s),i,.085*a,.065*a,6);for(let u=0;u<20;u++){const m=u/20,w=u*2.39996+t()*.2,d=(.58+.26*(1-Math.abs(m-.5)))*a,r=(.58*m-.06)*a,f=.07*a,l=i.clone().add(ut(0,(m-.5)*.14*a,0));mc(o,l,w,d,.075*a,r,f,I(t,.32,.65))}}function ec(e,o,t,n,s,a=20,c=1,h=1){const i=s.length;if(i<2)return;const u=[];for(let d=0;d<i;d++){const r=s[Math.max(0,d-1)],f=s[Math.min(i-1,d+1)],l=f[0]-r[0],b=f[1]-r[1],g=Math.hypot(l,b)||1;u.push([b/g,-l/g])}const m=a+1,w=e.vertexCount;for(let d=0;d<i;d++){const[r,f]=s[d],[l,b]=u[d],g=h>1e-6?Math.max(0,Math.min(1,f/h)):0;for(let x=0;x<=a;x++){const v=x/a*Math.PI*2,M=Math.cos(v),z=Math.sin(v),k=x/a*c;e.vertex([o+M*r,t+f,n+z*r],r<1e-5?[0,b>=0?1:-1,0]:[M*l,b,z*l],k,g)}}for(let d=0;d+1<i;d++)for(let r=0;r<a;r++){const f=w+d*m+r,l=w+d*m+r+1,b=w+(d+1)*m+r,g=w+(d+1)*m+r+1;e.tri(l,f,b),e.tri(l,b,g)}}function Os(e,o,t,n,s,a,c,h=10,i=6){const u=h+1,m=e.vertexCount;for(let w=0;w<=i;w++){const d=-Math.PI*.5+w/i*Math.PI,r=Math.cos(d),f=Math.sin(d);for(let l=0;l<=h;l++){const b=l/h*Math.PI*2,g=Math.cos(b),x=Math.sin(b),v=g*r,M=f,z=x*r;e.vertex([o+v*s,t+M*a,n+z*c],[v,M,z],l/h,w/i)}}for(let w=0;w<i;w++)for(let d=0;d<h;d++){const r=m+w*u+d,f=m+w*u+d+1,l=m+(w+1)*u+d,b=m+(w+1)*u+d+1;e.tri(f,r,l),e.tri(f,l,b)}}function J3(e,o,t=2){let n=e.map(s=>[s[0],s[1]]);for(let s=0;s<t&&!(n.length<3);s++){const a=[];o||a.push(n[0]);const c=o?n.length:n.length-1;for(let h=0;h<c;h++){const i=n[h],u=n[(h+1)%n.length];a.push([i[0]*.75+u[0]*.25,i[1]*.75+u[1]*.25]),a.push([i[0]*.25+u[0]*.75,i[1]*.25+u[1]*.75])}o||a.push(n[n.length-1]),n=a}return n}function $s(e,o,t,n,s,a,c,h=0,i=.12,u=.38,m=2,w=ft){const d=m>0?J3(n,c,m):[...n],r=d.length;if(r<(c?3:2))return;const l=s*.82*.5,b=a*.93,g=Math.min(.1,b*.2),x=Math.min(.075,l*.28),v=[];for(let p=0;p<r;p++){const y=d[c?(p-1+r)%r:Math.max(0,p-1)],S=d[p],P=d[c?(p+1)%r:Math.min(r-1,p+1)];let T=S[0]-y[0],E=S[1]-y[1];const A=Math.hypot(T,E);A>1e-6&&(T/=A,E/=A);let _=P[0]-S[0],G=P[1]-S[1];const q=Math.hypot(_,G);q>1e-6&&(_/=q,G/=q);let R=A>1e-6&&q>1e-6?T+_:q>1e-6?_:T,D=A>1e-6&&q>1e-6?E+G:q>1e-6?G:E;const j=Math.hypot(R,D)||1;R/=j,D/=j;const W=-D,C=R;let B=1;if(A>1e-6&&q>1e-6){const O=W*-E+C*T;B=O>.4?Math.min(1.35,1/O):1.35}v.push({rx:W,rz:C,scale:B})}const M=d.map(([p,y])=>w(p,y)),z=(p,y,S)=>[d[p][0]+v[p].rx*y*v[p].scale,S,d[p][1]+v[p].rz*y*v[p].scale],k=c?r:r-1;for(let p=0;p<k;p++){const y=(p+1)%r,S=M[p]-.14,P=M[y]-.14,T=M[p]+h+b,E=M[y]+h+b,A=T-g,_=E-g;e.quad(z(p,l,S),z(y,l,P),z(y,l*.96,_),z(p,l*.96,A)),e.quad(z(p,l*.96,A),z(y,l*.96,_),z(y,l-x,E),z(p,l-x,T)),e.quad(z(y,-l,P),z(p,-l,S),z(p,-l*.96,A),z(y,-l*.96,_)),e.quad(z(y,-l*.96,_),z(p,-l*.96,A),z(p,-(l-x),T),z(y,-(l-x),E)),e.quad(z(p,-(l-x),T),z(p,l-x,T),z(y,l-x,E),z(y,-(l-x),E)),e.quad(z(p,l,S),z(p,-l,S),z(y,-l,P),z(y,l,P))}if(!c){const p=M[0]-.14,y=M[0]+h+b;e.quad(z(0,-l,p),z(0,l,p),z(0,l-x,y),z(0,-(l-x),y));const S=r-1,P=M[S]-.14,T=M[S]+h+b;e.quad(z(S,l,P),z(S,-l,P),z(S,-(l-x),T),z(S,l-x,T))}for(let p=0;p<k;p++){const y=d[p],S=d[(p+1)%r],P=S[0]-y[0],T=S[1]-y[1],E=Math.hypot(P,T);if(E<.04)continue;const A=P/E,_=T/E,G=-_,q=A,R=Math.max(1,Math.round(E/.19));for(let D=0;D<R;D++){const j=(D+.5+I(t,-.22,.22))/R,W=y[0]+P*j,C=y[1]+T*j,B=w(W,C)+h,O=a>.9?4:3;for(const F of[-1,1])for(let V=0;V<O;V++){const U=(V+.5+I(t,-.2,.2))/O,$=B+a*(.08+.84*U),H=F*l*(V===O-1?.88:.98),ct=ut(W+G*H,$,C+q*H),rt=ut(G*F*I(t,.45,.95)+A*I(t,-.75,.75),I(t,-.22,.62),q*F*I(t,.45,.95)+_*I(t,-.75,.75));qe(o,ct,rt,I(t,.12,.19),I(t,.08,.13),I(t,-1.1,1.1),.02,I(t,i,u))}for(const F of[-.6,0,.6]){const V=F*l+I(t,-.04,.04),U=ut(W+G*V,B+a*I(t,.88,.97),C+q*V),$=ut(G*I(t,-.65,.65)+A*I(t,-.75,.75),I(t,.28,.8),q*I(t,-.65,.65)+_*I(t,-.75,.75));qe(o,U,$,I(t,.13,.2),I(t,.09,.14),I(t,-1.2,1.2),.022,I(t,i,u))}}}}function Ys(e,o,t,n,s,a,c=0){const h=ft(n,s)+c,i=ut(n,h-.14,s),u=16;for(let m=0;m<u;m++){const w=m<6?0:m<12?1:2,d=m*2.39996+I(t,-.22,.22),r=(w===0?.22:w===1?.52:.76)*a*I(t,.82,1.18),f=(w===0?1.42:w===1?1.12:.78)*a*I(t,.86,1.14),l=Math.cos(d),b=Math.sin(d),g=ut(n+l*r,h+f,s+b*r);qt(e,i,g,.026*a,.015*a,5);const x=(w===0?.78:w===1?.88:.74)*a*I(t,.88,1.14),v=(.28+.08*(1-w*.2))*a*I(t,.88,1.14),M=ut(l*.82,w===0?.72:w===1?.42:.16,b*.82).normalize(),z=g.clone().addScaledVector(M,x*.54),k=ut(l*.94,w===0?.24:w===1?-.14:-.36,b*.94).normalize(),p=I(t,.44,.82);qe(o,g,M,x*.62,v,I(t,-.35,.35),.045*a,p),qe(o,z,k,x*.58,v*.86,I(t,-.45,.45),.035*a,p+.04)}}function z1(e,o,t,n,s,a,c,h,i=0,u=.14,m=.38,w=ft){const d=h?s.length:s.length-1,r=a*.76,f=c*.9;for(let l=0;l<d;l++){const b=s[l],g=s[(l+1)%s.length],x=g[0]-b[0],v=g[1]-b[1],M=Math.hypot(x,v);if(M<.05)continue;const z=x/M,p=-(v/M),y=z,S=Math.max(1,Math.ceil(M/1.2));for(let E=0;E<S;E++){const A=E/S,_=(E+1)/S,G=b[0]+x*A,q=b[1]+v*A,R=b[0]+x*_,D=b[1]+v*_,j=w(G,q),W=w(R,D),C=r*.5,B=[[G-p*C,j-.12,q-y*C],[R-p*C,W-.12,D-y*C],[R+p*C,W-.12,D+y*C],[G+p*C,j-.12,q+y*C]],O=[[G-p*C*.94,j+i+f,q-y*C*.94],[R-p*C*.94,W+i+f,D-y*C*.94],[R+p*C*.94,W+i+f,D+y*C*.94],[G+p*C*.94,j+i+f,q+y*C*.94]];Po(e,B,O)}const T=Math.max(1,Math.round(M/.42));for(let E=0;E<T;E++){const A=(E+.5)/T,_=b[0]+x*A+(n()-.5)*.06,G=b[1]+v*A+(n()-.5)*.06,q=w(_,G),R=q+i,D=ut(_,q-.12,G),j=ut(_,R+c*I(n,.78,.88),G);qt(o,D,j,.018,.008,4),tc(o,t,n,j.clone(),ut((n()-.5)*.4,.92,(n()-.5)*.4).normalize(),.1,.22,.12,5,u,m);for(const W of[-1,1]){const C=R+c*I(n,.36,.72),B=ut(_,C,G),O=ut(p*W,I(n,.08,.45),y*W).normalize();tc(o,t,n,B,O,a*.44,.21,.11,4,u,m)}}}}function Gi(e,o,t,n,s,a,c,h,i=36,u=0,m=.14,w=.4){const r=c*.84*.5,f=h*.94,l=Math.min(.11,f*.18),b=Math.min(.085,r*.24),g=[],x=[],v=[];for(let A=0;A<i;A++){const _=A/i*Math.PI*2,G=Math.cos(_),q=Math.sin(_);g.push(G),x.push(q),v.push(ft(n+G*a,s+q*a))}const M=(A,_,G)=>[n+g[A]*_,G,s+x[A]*_],z=a+r,k=a+r*.98,p=a+r-b,y=Math.max(.2,a-r),S=Math.max(.2,a-r*.98),P=Math.max(.2,a-r+b);for(let A=0;A<i;A++){const _=(A+1)%i,G=v[A]-.12,q=v[_]-.12,R=v[A]+u+f,D=v[_]+u+f,j=R-l,W=D-l;e.quad(M(_,z,q),M(A,z,G),M(A,k,j),M(_,k,W)),e.quad(M(_,k,W),M(A,k,j),M(A,p,R),M(_,p,D)),e.quad(M(A,y,G),M(_,y,q),M(_,S,W),M(A,S,j)),e.quad(M(A,S,j),M(_,S,W),M(_,P,D),M(A,P,R)),e.quad(M(A,P,R),M(_,P,D),M(_,p,D),M(A,p,R)),e.quad(M(_,y,q),M(A,y,G),M(A,z,G),M(_,z,q))}const T=2*Math.PI*a,E=Math.max(i*2,Math.round(T/.21));for(let A=0;A<E;A++){const _=(A+I(t,-.25,.25))/E*Math.PI*2,G=Math.cos(_),q=Math.sin(_),R=-q,D=G,j=ft(n+G*a,s+q*a)+u;for(let W=0;W<3;W++){const C=(W+.5+I(t,-.18,.18))/3,B=j+h*(.14+.78*C),O=a+r*(W===2?.88:.96),F=ut(n+G*O,B,s+q*O);for(let V=0;V<2;V++){const U=I(t,-.85,.85),$=ut(G*I(t,.45,.95)+R*U,I(t,-.25,.65),q*I(t,.45,.95)+D*U);qe(o,F,$,I(t,.16,.24),I(t,.11,.16),I(t,-1.1,1.1),I(t,.015,.035),I(t,m,w))}}for(let W=0;W<2;W++){const C=j+h*(.34+.42*W+I(t,-.06,.06)),B=Math.max(.2,a-r*.94),O=ut(n+G*B,C,s+q*B),F=I(t,-.75,.75),V=ut(-G*I(t,.45,.9)+R*F,I(t,-.15,.55),-q*I(t,.45,.9)+D*F);qe(o,O,V,I(t,.16,.23),I(t,.11,.16),I(t,-1,1),.025,I(t,m,w))}for(const W of[-r*.62,0,r*.62]){const C=a+W+I(t,-.05,.05),B=ut(n+G*C,j+h*I(t,.88,.96),s+q*C),O=ut(G*I(t,-.65,.65)+R*I(t,-.75,.75),I(t,.28,.78),q*I(t,-.65,.65)+D*I(t,-.75,.75));qe(o,B,O,I(t,.17,.25),I(t,.12,.17),I(t,-1.2,1.2),.025,I(t,m,w))}}}function Gn(e,o,t,n,s,a,c,h,i,u=.24,m=5,w){const d=w??ft(n,s),r=a*I(t,.34,.42),f=ut(n,d-.18,s),l=ut(n+I(t,-.14,.14),d+r*.55,s+I(t,-.14,.14)),b=ut(n+I(t,-.22,.22),d+r,s+I(t,-.22,.22));qt(e,f,l,u*1.15,u*.92,8),qt(e,l,b,u*.92,u*.74,8);for(let g=0;g<m;g++){const x=g/m*Math.PI*2+I(t,-.35,.35),v=c*I(t,.35,.56),M=(a-r)*I(t,.44,.65),z=b.clone().add(ut(Math.cos(x)*v,M,Math.sin(x)*v));qt(e,b,z,u*.52,u*.32,7);for(let k=0;k<3;k++){const p=x+(k-1)*.65+I(t,-.22,.22),y=c*I(t,.32,.55),S=(a-r)*I(t,.18,.46),P=z.clone().add(ut(Math.cos(p)*y,S,Math.sin(p)*y));qt(e,z,P,u*.28,u*.11,5);for(let T=0;T<4;T++){const E=p+(T-1.5)*.85+t()*.3,A=ut(Math.cos(E),I(t,-.15,.58),Math.sin(E)).normalize(),_=z.clone().lerp(P,.55+.45*(T/3));tc(e,o,t,_,A,I(t,.65,1.15),I(t,.42,.68),I(t,.24,.38),7,h,i)}}}}function Q3(e,o,t,n,s,a,c,h=.34){const i=ft(n,s),u=a*I(t,.33,.39),m=ut(n,i-.22,s),w=ut(n+I(t,-.12,.12),i+u*.54,s+I(t,-.12,.12)),d=ut(n+I(t,-.18,.18),i+u,s+I(t,-.18,.18));qt(e,m,w,h*1.18,h*.94,8),qt(e,w,d,h*.94,h*.78,8);const r=(b,g,x)=>{for(let v=0;v<x;v++){const M=v*2.39996+t()*.65,z=I(t,-.45,.72),k=g*I(t,.08,.68),p=Math.cos(z),y=ut(Math.cos(M)*p,Math.sin(z),Math.sin(M)*p),S=b.clone().addScaledVector(y,k),P=y.clone().add(ut(I(t,-.35,.35),I(t,-.25,.42),I(t,-.35,.35))),T=I(t,.45,.75),E=T*I(t,.68,.86);qe(o,S,P,T,E,I(t,-1.25,1.25),T*I(t,.08,.18),I(t,1.55,1.98))}},f=7;for(let b=0;b<f;b++){const g=b/f*Math.PI*2+I(t,-.24,.24),x=b%3===0,v=c*I(t,x?.3:.42,x?.5:.64),M=(a-u)*I(t,x?.48:.28,x?.68:.52),z=d.clone().add(ut(Math.cos(g)*v,M,Math.sin(g)*v));qt(e,d,z,h*.54,h*.32,7);for(let k=0;k<4;k++){const p=g+(k-1.5)*.54+I(t,-.18,.18),y=c*I(t,.32,.56),S=(a-u)*I(t,x?.16:.04,x?.44:.34),P=z.clone().add(ut(Math.cos(p)*y,S,Math.sin(p)*y));P.y=Math.max(i+4.35,P.y),qt(e,z,P,h*.28,h*.11,5);const T=z.clone().lerp(P,.58);r(T,.95,10);for(let E=0;E<3;E++){const A=p+(E-1)*.72+I(t,-.22,.22),_=I(t,.85,1.45),G=I(t,-.18,.78),q=z.clone().lerp(P,.7+.3*(E/2)),R=q.clone().add(ut(Math.cos(A)*_,G,Math.sin(A)*_));R.y=Math.max(i+4.15,R.y),qt(e,q,R,.036,.012,4),r(R,1.05,14)}}}const l=i+a*.76;for(let b=0;b<18;b++){const g=b*2.39996+t()*.4,x=c*I(t,.14,.72),v=l+(1-x/(c*.85)*.55)*a*.19+I(t,-.4,.45);r(ut(n+Math.cos(g)*x,v,s+Math.sin(g)*x),1.15,10)}}function fo(e,o,t,n,s=3,a=0,c=0){if(o.length<2)return;const h=[],i=[],u=o.length;for(let p=0;p+1<u;p++){const y=o[Math.max(0,p-1)],S=o[p],P=o[p+1],T=o[Math.min(u-1,p+2)],E=t[Math.max(0,p-1)],A=t[p],_=t[p+1],G=t[Math.min(u-1,p+2)],q=p===u-2?s+1:s;for(let R=0;R<q;R++){const D=R/s,j=D*D,W=j*D,C=(B,O,F,V)=>.5*(2*O+(-B+F)*D+(2*B-5*O+4*F-V)*j+(-B+3*O-3*F+V)*W);h.push(ut(C(y.x,S.x,P.x,T.x),C(y.y,S.y,P.y,T.y),C(y.z,S.z,P.z,T.z))),i.push(Math.max(.004,C(E,A,_,G)))}}const m=h.length,w=n+1,d=[];for(let p=0;p<m;p++){const y=h[Math.max(0,p-1)],S=h[Math.min(m-1,p+1)];d.push(S.clone().sub(y).normalize())}const r=[],f=[],l=d[0],b=Math.abs(l.y)>.92?ut(1,0,0):ut(0,1,0);let g=l.clone().cross(b).normalize();for(let p=0;p<m;p++){const y=d[p],S=g.clone().addScaledVector(y,-g.dot(y));g=S.lengthSq()>1e-8?S.normalize():y.clone().cross(Math.abs(y.y)>.9?ut(1,0,0):ut(0,1,0)).normalize();const P=y.clone().cross(g).normalize();r.push(g.clone()),f.push(P)}const x=[],v=[],M=[0];for(let p=1;p<m;p++)M.push(M[p-1]+h[p].distanceTo(h[p-1]));for(let p=0;p<m;p++){const y=p/Math.max(1,m-1),S=p===0?i[1]-i[0]:p===m-1?i[m-1]-i[m-2]:(i[p+1]-i[p-1])*.5,P=p===0?Math.max(1e-4,M[1]-M[0]):p===m-1?Math.max(1e-4,M[m-1]-M[m-2]):Math.max(1e-4,(M[p+1]-M[p-1])*.5),T=S/P,E=[],A=[];for(let _=0;_<=n;_++){const G=_/n*Math.PI*2,q=Math.cos(G),R=Math.sin(G),D=r[p].clone().multiplyScalar(q).addScaledVector(f[p],R),j=a>0?1+a*(.62*Math.sin(G*5+c+y*4.2)+.38*Math.cos(G*3-c*1.3+y*6.5)):1,W=i[p]*j,C=h[p].clone().addScaledVector(D,W),B=D.clone().addScaledVector(d[p],-T).normalize();E.push(ue(C)),A.push(ue(B))}x.push(E),v.push(A)}const z=e.vertexCount;for(let p=0;p<m;p++){const y=M[p];for(let S=0;S<=n;S++)e.vertex(x[p][S],v[p][S],S/n*(2*Math.PI*i[p]),y)}for(let p=0;p+1<m;p++)for(let y=0;y<n;y++){const S=z+p*w+y,P=z+p*w+y+1,T=z+(p+1)*w+y,E=z+(p+1)*w+y+1;e.tri(S,P,E),e.tri(S,E,T)}const k=(p,y)=>{const S=y?d[p]:d[p].clone().negate(),P=ue(S),T=h[p].clone().addScaledVector(S,y?i[p]*.25:0),E=e.vertex(ue(T),P,0,0),A=e.vertexCount;for(let _=0;_<n;_++)e.vertex(x[p][_],P,0,0);for(let _=0;_<n;_++){const G=(_+1)%n;y?e.tri(E,A+_,A+G):e.tri(E,A+G,A+_)}};k(0,!1),k(m-1,!0)}function Pa(e,o,t,n,s,a,c){const h=n.clone().normalize(),i=t.clone(),u=t.clone().addScaledVector(h,.1),m=t.clone().addScaledVector(h,.23),w=t.clone().addScaledVector(h,.34),d=t.clone().addScaledVector(h,.41);fo(e,[i,u,m,w,d],[s,a*.96,a*1.12,a*.88,a*.34],14,2,.1,o()*Math.PI*2);for(let r=0;r<5;r++){const f=r/5*Math.PI*2+I(o,-.28,.28),l=m.clone().add(ut(Math.cos(f)*a*.32,-.03,Math.sin(f)*a*.32)),b=l.clone().add(ut(Math.cos(f)*a*.56,I(o,.02,.09),Math.sin(f)*a*.56)),g=b.clone().add(ut(Math.cos(f)*a*.22,.05,Math.sin(f)*a*.22));fo(e,[l,b,g],[a*.46,a*.4,a*.14],10,2,.08,r)}for(let r=0;r<c;r++){const f=r/c*Math.PI*2+I(o,-.32,.32),l=a*I(o,.22,.68),b=w.clone().add(ut(Math.cos(f)*l,I(o,-.05,.04),Math.sin(f)*l)),g=I(o,.22,.42),x=I(o,.06,.18),v=b.clone().add(ut(Math.cos(f)*x*.68,g*.52,Math.sin(f)*x*.68)),M=v.clone().add(ut(Math.cos(f+I(o,-.3,.3))*x*.36,g*.48,Math.sin(f+I(o,-.3,.3))*x*.36)),z=I(o,.02,.03);if(fo(e,[b,v,M],[z,z*.58,.007],8,2),r%2===0){const k=f+(r%4===0?.65:-.65),p=I(o,.14,.24),y=v.clone().add(ut(Math.cos(k)*p*.55,p*.84,Math.sin(k)*p*.55));fo(e,[v,v.clone().lerp(y,.55),y],[z*.55,z*.35,.006],6,1)}}}function td(e,o,t,n){const s=ft(t,n),a=(f,l,b)=>ut(t+f,s+l,n+b),c=[a(0,-.2,0),a(.014,.16,-.01),a(.044,.66,-.026),a(.056,1.24,-.016),a(.02,1.76,.016),a(-.02,2.18,.028)];fo(e,c,[.3,.236,.204,.194,.21,.242],16,3,.055,.4);for(let f=0;f<5;f++){const l=f/5*Math.PI*2+I(o,-.22,.22),b=a(Math.cos(l)*.26,-.18,Math.sin(l)*.26),g=a(Math.cos(l)*.18,.12,Math.sin(l)*.18),x=a(Math.cos(l)*.09,.48,Math.sin(l)*.09);fo(e,[b,g,x],[.105,.078,.032],10,2)}const i=c[c.length-1];fo(e,[a(-.08,1.84,.05),a(-.22,1.96,.1),a(-.28,2.02,.12)],[.082,.056,.024],10,2,.08,1.1);const u=[i.clone().add(ut(.04,-.04,-.02)),a(.24,2.66,-.15),a(.42,3.2,-.27),a(.48,3.68,-.34),a(.46,4.04,-.34)];fo(e,u,[.158,.136,.122,.114,.124],12,3,.05,.9),Pa(e,o,u[4],ut(.06,1,-.05),.124,.182,8);const m=[u[2].clone(),a(.64,3.38,-.18),a(.79,3.68,-.09)];fo(e,m,[.106,.092,.1],12,2,.06,2.1),Pa(e,o,m[2],ut(.26,.95,.14),.1,.154,7);const w=[i.clone().add(ut(-.04,-.04,.02)),a(-.24,2.62,.14),a(-.38,3.16,.25),a(-.44,3.64,.3),a(-.4,3.98,.29)];fo(e,w,[.152,.132,.118,.11,.12],12,3,.05,1.7),Pa(e,o,w[4],ut(-.08,1,.06),.12,.176,8);const d=[i.clone().add(ut(-.1,.08,.06)),a(-.46,2.64,.28),a(-.76,3,.45),a(-.84,3.44,.49)];fo(e,d,[.122,.102,.092,.1],12,3,.06,2.8),Pa(e,o,d[3],ut(-.18,.98,.12),.1,.152,7);const r=[i.clone().add(ut(-.02,0,-.04)),a(-.08,2.74,-.34),a(-.14,3.28,-.56),a(-.12,3.72,-.62)];fo(e,r,[.132,.112,.1,.108],12,3,.05,3.6),Pa(e,o,r[3],ut(-.04,.98,-.18),.108,.156,7)}function ed(e,o,t,n,s,a,c){const h=ft(s,a),i=[ut(s,h-.2,a),ut(s,h+c*.35,a),ut(s,h+c*.72,a),ut(s,h+c,a)];fo(e,i,[.3,.22,.12,.028],12,3);const u=19;for(let w=0;w<u;w++){const d=w/(u-1),r=h+it(2.4,c-.18,d),f=it(3.45,.38,Math.pow(d,.9)),l=w<7?8:w<14?7:6,b=w*.68;for(let g=0;g<6;g++){const x=b+g/6*Math.PI*2+I(n,-.18,.18),v=ut(s+Math.cos(x)*.14,r-.04,a+Math.sin(x)*.14),M=ut(Math.cos(x)*.85,.52,Math.sin(x)*.85);qe(t,v,M,it(.64,.28,d),it(.24,.13,d),I(n,-.45,.45),.035,I(n,.08,.24))}for(let g=0;g<l;g++){const x=b+g/l*Math.PI*2+I(n,-.07,.07),v=Math.cos(x),M=Math.sin(x),z=-M,k=v,p=ut(s,r,a),y=ut(s+v*f*.56,r-f*.06,a+M*f*.56),S=ut(s+v*f,r+f*.19,a+M*f);qt(e,p,y,it(.052,.02,d),it(.032,.012,d),5),qt(o,p.clone().lerp(y,.18),y.clone().add(ut(0,.03,0)),it(.14,.06,d),it(.11,.045,d),6),qt(o,y.clone().add(ut(0,.03,0)),S.clone().add(ut(0,.04,0)),it(.11,.045,d),it(.042,.018,d),6);const P=Math.max(5,Math.round(f*4.2));for(let T=1;T<=P;T++){const E=T/P,A=E<.56?p.clone().lerp(y,E/.56):y.clone().lerp(S,(E-.56)/.44),_=it(1,.58,E*.72)*it(1,.48,d);for(const G of[-1,1]){const q=ut(v*.64+z*G*.74,I(n,.24,.58),M*.64+k*G*.74);qe(t,A,q,I(n,.34,.48)*_,I(n,.14,.2)*_,I(n,-.55,.55),.03,I(n,.08,.3));const R=ut(v*.42+z*G*.46,I(n,.72,1.08),M*.42+k*G*.46);qe(t,A.clone().add(ut(0,.03,0)),R,I(n,.24,.36)*_,I(n,.11,.16)*_,I(n,-.7,.7),.025,I(n,.1,.34))}}for(let T=0;T<4;T++){const E=ut(v*.78+z*(T-1.5)*.36,I(n,.55,.98),M*.78+k*(T-1.5)*.36);qe(t,S,E,it(.38,.2,d),it(.15,.09,d),I(n,-.45,.45),.025,I(n,.1,.32))}}}const m=ut(s,h+c-.22,a);qt(o,m,m.clone().add(ut(0,.65,0)),.075,.014,6);for(let w=0;w<10;w++){const d=w*2.39996+n()*.22,r=m.clone().add(ut(Math.cos(d)*.05,w*.06,Math.sin(d)*.05)),f=ut(Math.cos(d)*.32,1,Math.sin(d)*.32);qe(t,r,f,I(n,.26,.38),I(n,.1,.15),I(n,-.45,.45),.02,I(n,.08,.28))}}function od(e,o,t,n,s,a,c,h,i){const u=ft(n,s),m=I(t,-.07,.07),w=I(t,-.07,.07),d=t()*Math.PI*2,r=10,f=[0,.16,.38,.58,.75,.87,.94],l=[.94,.98,.94,.82,.64,.38,.18],b=[];for(let p=0;p<f.length;p++){const y=f[p],S=p===0?u-.22:u+a*y,P=n+m*y,T=s+w*y,E=c*l[p],A=[];for(let _=0;_<r;_++){const G=_/r*Math.PI*2+d*.25,q=1+.08*Math.sin(G*2+d+y*3.1)+.05*Math.cos(G*3-d*1.4+y*4.5),R=E*q;A.push([P+Math.cos(G)*R,S,T+Math.sin(G)*R])}b.push(A)}for(let p=0;p+1<b.length;p++){const y=b[p],S=b[p+1];for(let P=0;P<r;P++){const T=(P+1)%r;e.quad(y[T],y[P],S[P],S[T])}}const g=[n+m*.97,u+a*.97,s+w*.97],x=b[b.length-1],v=[0,1,0],M=e.vertex(g,v,0,0);for(let p=0;p<r;p++){const y=(p+1)%r,S=e.vertex(x[y],v,0,0),P=e.vertex(x[p],v,0,0);e.tri(M,S,P)}const z=12;for(let p=0;p<z;p++){const y=.06+p/(z-1)*.88,S=u+a*y,P=n+m*y,T=s+w*y,E=y<.36?it(.95,.98,y/.36):it(.98,.22,Math.pow((y-.36)/.64,1.25)),A=c*E,_=8;for(let G=0;G<_;G++){const q=d+p*.48+G/_*Math.PI*2+I(t,-.18,.18),R=Math.cos(q),D=Math.sin(q),W=R*h+D*i>-.15?4:1,C=ut(P+R*A*.9,S,T+D*A*.9),B=-D,O=R;for(let F=0;F<W;F++){const V=C.clone().add(ut(B*I(t,-.16,.16)+R*I(t,-.04,.05),I(t,-.2,.22),O*I(t,-.16,.16)+D*I(t,-.04,.05))),U=ut(R*I(t,.36,.72)+B*I(t,-.34,.34),I(t,.65,1.08),D*I(t,.36,.72)+O*I(t,-.34,.34)),$=it(.37,.23,y)*I(t,.84,1.18),H=$*I(t,.44,.58);qe(o,V,U,$,H,I(t,-.75,.75),$*.09,I(t,.1,.46))}}}const k=ut(n+m*.94,u+a*.92,s+w*.94);for(let p=0;p<12;p++){const y=p*2.39996+t()*.35,S=c*I(t,.06,.24),P=k.clone().add(ut(Math.cos(y)*S,I(t,-.14,.16),Math.sin(y)*S)),T=ut(Math.cos(y)*I(t,.28,.55),I(t,.75,1.05),Math.sin(y)*I(t,.28,.55)),E=I(t,.23,.33);qe(o,P,T,E,E*I(t,.46,.6),I(t,-.8,.8),E*.09,I(t,.12,.44))}}function Ti(e,o,t,n,s,a=0){const c=o(e.base.ironGreen),h=o(e.base.steel),i=o(e.base.ceramicWhite),u=ft(t,n)+a;qt(c,ut(t,u-.18-a,n),ut(t,u+.04,n),.075,.075,8),_e(c,t,n,1,0,-.14,.14,-.14,.14,u-.02,u+.035);for(const f of[-.1,.1])for(const l of[-.1,.1])qt(h,ut(t+f,u+.03,n+l),ut(t+f,u+.055,n+l),.012,.012,6);const m=u+s-.56;qt(c,ut(t,u+.035,n),ut(t,u+.52,n),.095,.068,10),qt(c,ut(t,u+.52,n),ut(t,m,n),.056,.038,10),qt(c,ut(t,u+.49,n),ut(t,u+.55,n),.088,.078,10);const w=m+.09,d=w+.28,r=d+.19;qt(c,ut(t,m,n),ut(t,w,n),.065,.14,6),qt(i,ut(t,w,n),ut(t,d,n),.135,.195,6);for(let f=0;f<6;f++){const l=f/6*Math.PI*2;qt(c,ut(t+Math.cos(l)*.142,w,n+Math.sin(l)*.142),ut(t+Math.cos(l)*.202,d,n+Math.sin(l)*.202),.011,.011,4)}qt(c,ut(t,d,n),ut(t,r,n),.25,.025,6),qt(c,ut(t,r,n),ut(t,r+.08,n),.024,.008,6)}function Ei(e,o,t,n,s=.87){const a=o(e.redStripe),c=o(e.base.ironBlack),h=ft(t,n);ec(c,t,h,n,[[.094,-.14],[.092,.015],[.086,.035],[.075,.045]],20,1,.2);const i=.074;ec(a,t,h,n,[[i,.01],[i,s*.34],[i,s*.69],[i,s-.042],[i*.94,s-.022],[i*.72,s-.007],[i*.36,s],[0,s+.004]],20,1,s)}function Di(e,o,t,n,s=0){const a=o(e.base.painted),c=o(e.base.lifeRing),h=o(e.redStripe),i=o(e.base.ironBlack),u=o(e.base.steel),m=n[0]-t[0],w=n[1]-t[1],d=Math.hypot(m,w)||1,r=m/d,f=w/d,l=ft(t[0],t[1]),b=ft(n[0],n[1]);_e(i,t[0],t[1],r,f,-.21,.21,-.19,.19,l-.12,l+.08),_e(a,t[0],t[1],r,f,-.19,.19,-.17,.17,l+.08,l+1.04),_e(c,t[0],t[1],r,f,-.2,.2,-.18,.18,l+1.04,l+1.12),qt(u,ut(t[0]-f*.17,l+.95,t[1]+r*.17),ut(t[0]-f*.25,l+.95,t[1]+r*.25),.075,.068,12);const g=-f,x=r,v=.21,M=ut(t[0]+g*v+r*.05,l+.95,t[1]+x*v+f*.05),z=ut(n[0]+g*v-r*.02,b+.95,n[1]+x*v-f*.02),k=M.distanceTo(z),p=t[0]+g*v,y=l+.95,S=t[1]+x*v,P=s*Math.PI/180,T=Math.cos(P),E=Math.sin(P),A=s>0?0:(b-l)/Math.max(.1,k),_=(H,ct,rt)=>[p+r*(H*T-ct*E)+g*rt,y+H*E+ct*T+H*A,S+f*(H*T-ct*E)+x*rt],G=2,q=2+k+.04,R=_(-.04,-.045,-.024),D=_(k,-.045,-.024),j=_(k,-.045,.024),W=_(-.04,-.045,.024),C=_(-.04,.045,-.024),B=_(k,.045,-.024),O=_(k,.045,.024),F=_(-.04,.045,.024);h.quadUV(W,j,O,F,[G,0],[q,0],[q,.09],[G,.09]),h.quadUV(D,R,C,B,[q,0],[G,0],[G,.09],[q,.09]),h.quadUV(F,O,B,C,[G,0],[q,0],[q,.05],[G,.05]),h.quadUV(R,D,j,W,[G,0],[q,0],[q,.05],[G,.05]),h.quadUV(j,D,B,O,[q,0],[q+.05,0],[q+.05,.09],[q,.09]),h.quadUV(R,W,F,C,[G,0],[G+.05,0],[G+.05,.09],[G,.09]);const V=n[0]+g*v,U=n[1]+x*v,$=ft(V,U);_e(u,V,U,r,f,-.11,.11,-.11,.11,$-.1,$+.025),_e(c,V,U,r,f,-.04,.04,-.04,.04,$+.025,$+.91),qt(c,ut(V,$+.9,U),ut(V+g*.075,$+1.03,U+x*.075),.018,.014,6),qt(c,ut(V,$+.9,U),ut(V-g*.075,$+1.03,U-x*.075),.018,.014,6),_e(i,V,U,r,f,-.09,-.04,-.04,.04,$+.52,$+.64)}function nd(e,o,t){const n=o(e.carPaint),s=o(e.carGlass),a=o(e.tyre),c=o(e.base.steel),h=o(e.base.ironBlack),i=o(e.base.ceramicWhite),u=o(e.base.lifeRing),m=t.length,w=t.width,d=t.height,r=Math.cos(t.angle),f=Math.sin(t.angle),l=-f,b=r,g=m*.31,x=ft(t.x-r*g,t.z-f*g),v=ft(t.x+r*g,t.z+f*g),M=jt=>it(x,v,jt/(2*g)+.5),z=(jt,Mt,d0)=>[t.x+r*jt+l*d0,M(jt)+Mt,t.z+f*jt+b*d0],k=(jt,Mt,d0,Kt,Lt)=>[z(jt,Lt,d0),z(Mt,Lt,d0),z(Mt,Lt,Kt),z(jt,Lt,Kt)],p=(jt,Mt,d0=!0)=>{const Kt=Mt.length,Lt=Mt[0].length,Qt=Array.from({length:Kt},()=>Array.from({length:Lt},()=>[0,0,0])),Nt=(tt,ot,gt)=>{const J=Mt[tt+1][ot],pt=Mt[tt][ot],At=Mt[tt+1][gt],bt=pt[0]-J[0],kt=pt[1]-J[1],_t=pt[2]-J[2],Xt=At[0]-J[0],Ft=At[1]-J[1],a0=At[2]-J[2],s0=kt*a0-_t*Ft,Ot=_t*Xt-bt*a0,o0=bt*Ft-kt*Xt;for(const[x0,b0]of[[tt+1,ot],[tt,ot],[tt,gt],[tt+1,gt]])Qt[x0][b0][0]+=s0,Qt[x0][b0][1]+=Ot,Qt[x0][b0][2]+=o0};for(let tt=0;tt+1<Kt;tt++)for(let ot=0;ot+1<Lt;ot++)Nt(tt,ot,ot+1);const Y=jt.vertexCount;for(let tt=0;tt<Kt;tt++)for(let ot=0;ot<Lt;ot++){const gt=Qt[tt][ot],J=Math.hypot(gt[0],gt[1],gt[2])||1;jt.vertex(Mt[tt][ot],[gt[0]/J,gt[1]/J,gt[2]/J],tt/Math.max(1,Kt-1),ot/Math.max(1,Lt-1))}for(let tt=0;tt+1<Kt;tt++)for(let ot=0;ot+1<Lt;ot++){const gt=Y+(tt+1)*Lt+ot,J=Y+tt*Lt+ot,pt=Y+tt*Lt+(ot+1),At=Y+(tt+1)*Lt+(ot+1);jt.tri(gt,J,pt),jt.tri(gt,pt,At)}if(d0)for(let tt=0;tt+1<Kt;tt++)jt.quad(Mt[tt+1][Lt-1],Mt[tt][Lt-1],Mt[tt][0],Mt[tt+1][0]);const K=(tt,ot)=>{let gt=0,J=0,pt=0;for(const Xt of tt)gt+=Xt[0],J+=Xt[1],pt+=Xt[2];const At=[gt/Lt,J/Lt,pt/Lt],bt=ot?[r,0,f]:[-r,0,-f],kt=jt.vertex(At,bt,0,0),_t=jt.vertexCount;for(let Xt=0;Xt<Lt;Xt++){const Ft=ot?Kt-1:0,a0=Qt[Ft][Xt],s0=Math.hypot(a0[0],a0[1],a0[2])||1;let Ot=bt[0]*.65+a0[0]/s0*.35,o0=bt[1]*.65+a0[1]/s0*.35,x0=bt[2]*.65+a0[2]/s0*.35;const b0=Math.hypot(Ot,o0,x0)||1;jt.vertex(tt[Xt],[Ot/b0,o0/b0,x0/b0],0,0)}for(let Xt=0;Xt<Lt;Xt++){const Ft=(Xt+1)%Lt;ot?jt.tri(kt,_t+Xt,_t+Ft):jt.tri(kt,_t+Ft,_t+Xt)}};K(Mt[0],!1),K(Mt[Kt-1],!0)},y=(jt,Mt,d0,Kt,Lt,Qt,Nt,Y,K,tt,ot,gt,J)=>[z(jt,Mt,-d0),z(jt,Kt,-Lt),z(jt,Qt,-Nt),z(jt,Y,-K),z(jt,tt,-ot),z(jt,gt,-J),z(jt,gt,J),z(jt,tt,ot),z(jt,Y,K),z(jt,Qt,Nt),z(jt,Kt,Lt),z(jt,Mt,d0)],S=d>1.53,P=d<=1.47,T=S?.325:.295,E=.2,A=w*.5,_=m*.5,G=S?.24:.2,q=S?.92:.83,R=S?.86:.76,D=S?.66:.57,j=S?.92:P?.86:.81;for(const jt of[-1,1]){const Mt=jt*g,d0=M(Mt)+T;for(const Kt of[-1,1]){const Lt=Kt*(A-.018),Qt=Lt-Kt*E,Nt=ut(t.x+r*Mt+l*Qt,d0,t.z+f*Mt+b*Qt),Y=ut(t.x+r*Mt+l*Lt,d0,t.z+f*Mt+b*Lt);qt(a,Nt,Y,T,T,18);const K=Lt+Kt*.016,tt=Qt-Kt*.035;qt(h,ut(t.x+r*Mt+l*tt,d0+.022,t.z+f*Mt+b*tt),ut(t.x+r*Mt+l*K,d0+.022,t.z+f*Mt+b*K),T*1.13,T*1.09,16);const ot=ut(t.x+r*Mt+l*(Lt-Kt*.006),d0,t.z+f*Mt+b*(Lt-Kt*.006)),gt=ut(t.x+r*Mt+l*(Lt+Kt*.015),d0,t.z+f*Mt+b*(Lt+Kt*.015));qt(c,ot,gt,T*.68,T*.6,16);const J=ut(t.x+r*Mt+l*(Lt+Kt*.022),d0,t.z+f*Mt+b*(Lt+Kt*.022));qt(h,gt,J,T*.22,T*.16,10)}}Po(h,k(-_+.14,_-.14,-A+.16,A-.16,G-.04),k(-_+.1,_-.1,-A+.1,A-.1,G+.08)),n.seed=t.seed;const W=_*.43,C=P||S?-_+.28:-_*.64,B=it(W,_-.22,.38),O=it(W,_-.16,.74),F=[y(-_,G+.1,A*.64,G+.17,A*.76,.52,A*.81,j-.16,A*.78,j-.06,A*.7,j-.03,A*.48),y(-_+.13,G+.03,A*.82,G+.09,A*.93,.55,A*.97,j-.09,A*.94,j-.01,A*.86,j+.02,A*.66),y(C,G,A*.89,G+.06,A*.97,.56,A,q-.08,A*.98,q,A*.91,q+.03,A*.72),y(it(C,W,.34),G,A*.9,G+.06,A*.98,.55,A,q-.08,A*.98,q,A*.91,q+.025,A*.74),y(it(C,W,.72),G,A*.9,G+.06,A*.98,.55,A,q-.08,A*.97,q-.01,A*.9,q+.02,A*.72),y(W,G,A*.89,G+.06,A*.97,.54,A,R-.06,A*.96,R+.01,A*.88,R+.055,A*.62),y(B,G+.01,A*.88,G+.07,A*.96,.51,A*.98,it(R,D,.3)-.05,A*.93,it(R,D,.28),A*.84,it(R,D,.24)+.048,A*.56),y(O,G+.02,A*.84,G+.08,A*.92,.47,A*.94,it(R,D,.74)-.04,A*.88,it(R,D,.74)+.01,A*.78,it(R,D,.72)+.045,A*.5),y(_-.13,G+.04,A*.76,G+.1,A*.86,.44,A*.89,D-.02,A*.82,D+.025,A*.72,D+.04,A*.44),y(_,G+.09,A*.58,G+.15,A*.69,.41,A*.74,D-.07,A*.68,D-.03,A*.58,D-.015,A*.34)];p(n,F,!0);const V=_*.06,U=S?-_+.34:P?-_+.42:-_*.44,$=it(U,V,.52),H=S?-_+.14:P?-_+.16:-_*.64,ct=W-.01,rt=A*.88,yt=A*.69,Tt=A*.5,Wt=d-.06,t0=(jt,Mt,d0,Kt,Lt,Qt,Nt)=>[z(jt,Mt,-Lt),z(jt,d0,-Qt),z(jt,Kt,-Nt),z(jt,Kt,Nt),z(jt,d0,Qt),z(jt,Mt,Lt)],mt=it(q,Wt,.54),n0=it(rt,yt,.46)+.025;p(s,[t0(H,q-.02,q+.04,q+.08,rt*.82,rt*.78,rt*.7),t0(it(H,U,.65),q-.02,it(q,Wt,.48),it(q,Wt,.82),rt*.94,n0*.94,yt*.96),t0(U+.06,q-.02,mt,Wt-.008,rt,n0,yt),t0($,q-.02,mt+.01,Wt+.006,rt,n0+.01,yt+.008),t0(V-.04,q-.02,mt,Wt-.01,rt*.98,n0*.98,yt*.98),t0(it(V,ct,.58),q-.02,it(q,Wt,.36),it(q,Wt,.56),rt*.94,rt*.86,yt*.95),t0(ct,q-.02,q+.03,q+.06,rt*.84,rt*.78,rt*.68)],!1);const h0=(jt,Mt,d0,Kt,Lt)=>[z(jt,Mt-.018,-Kt),z(jt,Mt,-Kt*.94),z(jt,it(Mt,d0,.68),-it(Kt,Lt,.55)),z(jt,d0,-Lt),z(jt,d0,Lt),z(jt,it(Mt,d0,.68),it(Kt,Lt,.55)),z(jt,Mt,Kt*.94),z(jt,Mt-.018,Kt)];p(n,[h0(U-.04,Wt-.018,d-.038,yt*.98,Tt*.92),h0(U+.18,Wt+.002,d-.006,yt+.014,Tt+.02),h0($,Wt+.012,d+.008,yt+.018,Tt+.025),h0(V-.16,Wt+.004,d-.008,yt+.012,Tt+.015),h0(V+.04,Wt-.02,d-.044,yt*.97,Tt*.9)],!0);for(const jt of[-1,1]){const Mt=jt*(rt*.85),d0=jt*(yt*.96),Kt=jt*(rt*.96),Lt=jt*(yt*.98);qt(n,ut(...z(ct,q-.01,Mt)),ut(...z(V,Wt,d0)),.032,.026,8);const Qt=it(U,V,.5);qt(h,ut(...z(Qt,q-.01,Kt)),ut(...z(Qt,Wt,Lt)),.03,.026,8),qt(n,ut(...z(H+.05,q-.01,Kt)),ut(...z(U+.04,Wt,Lt)),.052,.042,8);const Nt=W-.16,Y=ut(...z(Nt,q+.01,jt*(A*.91))),K=ut(...z(Nt-.03,q+.048,jt*(A+.1)));qt(h,Y,K,.016,.014,6);const tt=Math.min(jt*(A+.03),jt*(A+.14)),ot=Math.max(jt*(A+.03),jt*(A+.14)),gt=Math.min(jt*(A+.045),jt*(A+.125)),J=Math.max(jt*(A+.045),jt*(A+.125));Po(n,k(Nt-.08,Nt+.02,tt,ot,q+.018),k(Nt-.06,Nt+.01,gt,J,q+.095))}Po(h,k(_-.09,_-.002,-.44,.44,G+.08),k(_-.1,_+.004,-.4,.4,G+.18)),Po(h,k(_-.09,_+.005,-.33,.33,D-.155),k(_-.11,_-.008,-.3,.3,D-.055));for(const jt of[-1,1]){const Mt=jt*.33,d0=jt*(A*.77),Kt=jt*(A*.95),Lt=Math.min(Mt,d0),Qt=Math.max(Mt,d0),Nt=D-.135,Y=D-.048;Po(h,k(_-.11,_+.002,Lt,Qt,Nt-.014),k(_-.13,_-.012,Lt,Qt,Y+.014));const K=jt>0?[z(_+.008,Nt,Mt),z(_-.045,Nt+.01,d0)]:[z(_-.045,Nt+.01,d0),z(_+.008,Nt,Mt)],tt=jt>0?[z(_-.012,Y,Mt),z(_-.07,Y+.015,d0)]:[z(_-.07,Y+.015,d0),z(_-.012,Y,Mt)];i.quad(K[1],K[0],tt[0],tt[1]);const ot=z(_-.045,Nt+.01,d0),gt=z(_-.23,Nt+.042,Kt),J=z(_-.07,Y+.015,d0),pt=z(_-.26,Y+.048,Kt);jt>0?i.quad(gt,ot,J,pt):i.quad(ot,gt,pt,J);const At=jt*(A*.81),bt=jt*(A*.965),kt=j-.21,_t=j-.09,Xt=Math.min(Mt,At),Ft=Math.max(Mt,At);Po(h,k(-_-.006,-_+.08,Xt,Ft,kt-.012),k(-_+.006,-_+.095,Xt,Ft,_t+.012));const a0=z(-_-.01,kt,Mt),s0=z(-_+.042,kt+.01,At),Ot=z(-_+.01,_t,Mt),o0=z(-_+.064,_t+.01,At);jt>0?u.quad(a0,s0,o0,Ot):u.quad(s0,a0,Ot,o0);const x0=z(-_+.23,kt+.025,bt),b0=z(-_+.24,_t+.025,bt);jt>0?u.quad(s0,x0,b0,o0):u.quad(x0,s0,o0,b0)}Po(h,k(-_-.002,-_+.09,-A*.6,A*.6,G+.08),k(-_+.008,-_+.1,-A*.64,A*.64,G+.17)),Po(i,k(_-.025,_+.01,-.23,.23,G+.16),k(_-.03,_+.008,-.23,.23,G+.255)),Po(i,k(-_-.01,-_+.025,-.23,.23,G+.2),k(-_-.008,-_+.03,-.23,.23,G+.295))}function S1(e,o,t,n,s,a,c,h,i,u,m){const w=t(e),d=t(o.base.ironBlack),r=t(o.tyre),f=-c,l=a,b=m??ft(n,s),g=h*.5,x=i*.5;for(const M of[-1,1])for(const z of[-1,1]){const k=n+a*M*(g-.16)+f*z*(x-.16),p=s+c*M*(g-.16)+l*z*(x-.16);qt(r,ut(k-a*.03,b+.1,p-c*.03),ut(k+a*.03,b+.1,p+c*.03),.1,.1,8)}const v=(M,z,k)=>[n+a*M+f*k,b+z,s+c*M+l*k];Po(w,[v(-g+.07,.18,-x+.07),v(g-.07,.18,-x+.07),v(g-.07,.18,x-.07),v(-g+.07,.18,x-.07)],[v(-g+.02,u-.16,-x+.02),v(g-.02,u-.16,-x+.02),v(g-.02,u-.16,x-.02),v(-g+.02,u-.16,x-.02)]),_e(w,n,s,a,c,-g-.02,g+.02,-x-.02,x+.02,b+u-.16,b+u-.08),Po(w,[v(-g,u-.08,-x),v(g,u-.08,-x),v(g,u-.08,x),v(-g,u-.08,x)],[v(-g+.1,u,-x+.08),v(g-.1,u,-x+.08),v(g-.1,u,x-.08),v(-g+.1,u,x-.08)]);for(const M of[-1,1])qt(d,ut(n+a*M*(g-.02),b+u*.56,s+c*M*(g-.02)),ut(n+a*M*(g+.07),b+u*.56,s+c*M*(g+.07)),.032,.028,6);_e(d,n,s,a,c,-g*.6,g*.6,x+.01,x+.05,b+u-.14,b+u-.1)}function sd(e,o,t,n,s,a){const c=o(e.greenIgloo),h=o(e.base.ironBlack),i=o(e.base.steel),u=ft(t,n);qt(h,ut(t,u-.08,n),ut(t,u+.1,n),.74,.72,12);const m=[[.08,.73],[.62,.71],[1.08,.63],[1.38,.45],[1.56,.24],[1.64,.08]];for(let f=0;f+1<m.length;f++)qt(c,ut(t,u+m[f][0],n),ut(t,u+m[f+1][0],n),m[f][1],m[f+1][1],12);qt(i,ut(t,u+1.63,n),ut(t,u+1.78,n),.06,.04,8);const w=Math.hypot(s,a)||1,d=s/w,r=a/w;qt(h,ut(t+d*.56,u+1.16,n+r*.56),ut(t+d*.69,u+1.2,n+r*.69),.14,.13,10)}function ad(e,o,t,n,s,a){const c=o(e.base.timberBench),h=o(e.base.ironBlack),i=ft(t,n),u=Math.hypot(s,a)||1,m=s/u,d=a/u,r=-m,f=1.55;for(let l=0;l<4;l++){const b=-.15+l*.105;_e(c,t,n,d,r,-f*.5,f*.5,b-.044,b+.044,i+.425,i+.458)}for(let l=0;l<3;l++){const b=-.22-l*.025,g=i+.54+l*.115;_e(c,t,n,d,r,-f*.5,f*.5,b-.016,b+.016,g,g+.088)}for(const l of[-f*.5+.14,f*.5-.14])_e(h,t,n,d,r,l-.024,l+.024,.15,.2,i-.08,i+.44),_e(h,t,n,d,r,l-.024,l+.024,-.25,-.2,i-.08,i+.86),_e(h,t,n,d,r,l-.02,l+.02,-.22,.19,i+.39,i+.43),_e(h,t,n,d,r,l-.022,l+.022,-.22,.18,i+.61,i+.645),_e(h,t,n,d,r,l-.018,l+.018,.14,.18,i+.43,i+.62)}function cd(e,o,t,n,s,a){const c=o(e.base.steel),h=o(e.base.ceramicWhite),i=o(e.base.ironBlack),u=o(e.carGlass),m=ft(t,n),w=Math.hypot(s,a)||1,d=s/w,r=a/w,f=r,l=-d,b=3.25;qt(c,ut(t,m-.15,n),ut(t,m+b,n),.042,.036,10);const g=m+.84,x=m+2.28;_e(c,t,n,f,l,-.37,.37,.04,.072,g-.02,x+.02),_e(h,t,n,f,l,-.34,.34,.072,.08,g,x),_e(h,t,n,f,l,-.34,.34,.032,.04,g,x),_e(i,t,n,f,l,-.055,.055,.02,.14,m+2.7,m+2.79);const v=m+b;qt(i,ut(t,v-.02,n),ut(t+d*.42,v+.13,n+r*.42),.034,.028,6);const M=t+d*.44,z=n+r*.44,k=v+.14,p=(y,S,P)=>[M+f*y+d*P,k+S+P*.3,z+l*y+r*P];Po(i,[p(-.14,-.025,-.34),p(.14,-.025,-.34),p(.14,-.025,.34),p(-.14,-.025,.34)],[p(-.14,.025,-.34),p(.14,.025,-.34),p(.14,.025,.34),p(-.14,.025,.34)]),Po(u,[p(-.12,.025,-.31),p(.12,.025,-.31),p(.12,.025,.31),p(-.12,.025,.31)],[p(-.12,.034,-.31),p(.12,.034,-.31),p(.12,.034,.31),p(-.12,.034,.31)]),Po(h,[p(-.1,-.034,.02),p(.1,-.034,.02),p(.1,-.034,.3),p(-.1,-.034,.3)],[p(-.1,-.024,.02),p(.1,-.024,.02),p(.1,-.024,.3),p(-.1,-.024,.3)])}function rd(e,o,t,n,s,a){const c=o(e.base.steel),h=o(e.disabledBlue),i=o(e.sign("wheelchair")),u=ft(t,n),m=Math.hypot(s,a)||1,w=s/m,d=a/m,r=d,f=-w,l=2.15;qt(c,ut(t,u-.14,n),ut(t,u+l,n),.032,.03,12);const b=.25,g=u+l-.5,x=u+l;_e(c,t,n,r,f,-b,b,.024,.042,g,x),_e(h,t,n,r,f,-.242,b-.008,.042,.05,g+.008,x-.008);const v=(z,k,p)=>[t+r*z+w*p,k,n+f*z+d*p],M=b-.008;i.quadUV(v(-M,g+.008,.052),v(M,g+.008,.052),v(M,x-.008,.052),v(-M,x-.008,.052),[0,0],[1,0],[1,1],[0,1])}function id(e,o){var u;const t=v0(39601),n=o(e.base.bark),s=o(e.base.palmBark),a=o(e.base.timberGreen),c=o(e.base.foliageCore),h=o(e.leaf),i=fc(t,.55,(m,w,d,r,f)=>qt(n,m,w,d,r,f),(m,w,d,r,f,l,b)=>mc(h,m,w,d,r,f,l,b));{const[m,w]=H1,d=.16;Gi(c,h,t,m,w,4.45,.85,.78,36,d,.14,.4);const r=En.island.tallPalm;_n(s,a,h,t,r.x,r.z,r.height,18);const f=En.island.euphorbia;K3(n,a,t,f.x,f.z,f.height,d);for(const l of En.island.plants){const[b,g]=l.at;Hs(s,a,h,t,b,g,l.scale,d)}for(const[l,b,g]of[[m+1.55,w-1.25,.95],[m-1.35,w+1.85,.85],[m+2,w+.15,.8]])Nc(n,h,t,l,b,g,d)}{const m=En.centreRowPalms.items,w=[9.6,10.6,9.1,11,8.6,10.1];for(let k=0;k<n1.length;k++){const[p,y]=n1[k],S=(u=m[k])==null?void 0:u.at,P=Number.isFinite(p)?p:S?S[0]:-80,T=Number.isFinite(y)?y:S?S[1]:-30;_n(s,a,h,t,P,T,w[k%w.length],16)}$s(c,h,t,[ae(123,-1.35),ae(126.2,-1.35),ae(129.3,-1.35)],.76,1.24,!1,.56,.16,.44,0),$s(c,h,t,[ae(129,-1.35),ae(129,-3.1),ae(129,-4.85)],.72,.94,!1,.56,.1,.34,0);const d=Ds.junctionLawn,[r,f]=ae(d.pollardedTree.s,d.pollardedTree.o);td(n,t,r,f);{const[k,p]=ae(129.6,-6.4),y=ft(k,p),S=(_,G,q)=>ut(k+_,y+G,p+q);fo(n,[S(0,-.18,0),S(.05,.55,.04),S(.09,1.25,-.02),S(.02,1.85,-.06)],[.18,.145,.132,.125],12,2,.04,.7);const P=S(.02,1.85,-.06),T=[.2,1.85,3.45,5.05];for(const _ of T){const G=I(t,.95,1.35),q=P.clone().add(ut(Math.cos(_)*G*.55,I(t,.45,.72),Math.sin(_)*G*.55)),R=P.clone().add(ut(Math.cos(_)*G,I(t,.95,1.32),Math.sin(_)*G));fo(n,[P,q,R],[.095,.062,.028],8,2),Os(c,R.x,R.y+.12,R.z,.55,.36,.55,8,5);for(let D=0;D<18;D++){const j=D*2.39996+t()*.4,W=I(t,-.25,.85),C=Math.cos(W),B=ut(Math.cos(j)*C,Math.sin(W),Math.sin(j)*C),O=R.clone().addScaledVector(B,I(t,.12,.58)),F=I(t,.24,.36);qe(h,O,B,F,F*.58,I(t,-1,1),.03,I(t,.38,.78))}}Os(c,k,y+3.2,p,.92,.42,.92,10,6);for(let _=0;_<26;_++){const G=_*2.39996+t()*.35,q=I(t,.15,1.45),R=ut(k+Math.cos(G)*q,y+I(t,2.85,3.68),p+Math.sin(G)*q),D=ut(Math.cos(G)*.75,I(t,.1,.85),Math.sin(G)*.75),j=I(t,.24,.38);qe(h,R,D,j,j*.56,I(t,-1.1,1.1),.03,I(t,.4,.8))}const[E,A]=ae(129.1,-7.2);Ys(a,h,t,E,A,.52)}const[l,b]=ae(d.featheryTree.s,d.featheryTree.o);Gn(n,h,t,l,b,4.6,2.1,.34,.74,.18,5);const[g,x]=ae(d.birdOfParadise.s,d.birdOfParadise.o);Ys(a,h,t,g,x,.8);const[v,M]=Ds.junctionLantern.at,z=Math.max(.14,Fc(v,M)+.055-ft(v,M));Ti(e,o,v,M,Ds.junctionLantern.height,z);for(const k of En.westStripTrees.items){const[p,y]=k.at,S=Fc(p,y);k.kind==="palm"?_n(s,a,h,t,p,y,9.4*k.scale,16,S):Gn(n,h,t,p,y,5.8*k.scale,2.5*k.scale,.26,.64,.19,4,S)}for(const[k,p]of[[10,24],[32,46],[54,68],[82,95]])z1(c,n,h,t,[Rn(k,3.65),Rn(p,3.65)],.55,.65,!1,0,.16,.38,Fc)}{const m=o(e.plaster),w=o(e.base.timberDark),d=o(e.base.ironBlack),r=-42.75,f=-41.25,l=7.75,[b,g]=Re(0,0),[x,v]=Re(0,-1),M=Math.hypot(x-b,v-g)||1,z=(x-b)/M,k=(v-g)/M,p=(G,q)=>{const R=Math.abs(q-G),D=[],j=Math.max(2,Math.round(R/4));for(let F=0;F<=j;F++)D.push(Re(it(G,q,F/j),l));$s(c,h,t,D,1.04,3.65,!1,0,.1,.42,0);const W=G+.4,C=q-.4;if(C<=W)return;const O=Math.max(2,Math.round((C-W)/1.18)+1);for(let F=0;F<O;F++){const V=O>1?F/(O-1):.5,U=it(W,C,V),$=F===0||F===O-1,H=$?.04:I(t,0,.16),[ct,rt]=Re(U,l+H),yt=5.1+.55*Math.sin(U*.14+.5)+.32*Math.cos(U*.33)+I(t,-.28,.34),Tt=Math.max(4.35,Math.min(6.1,yt)),Wt=$?.6:I(t,.6,.7);od(c,h,t,ct,rt,Tt,Wt,z,k)}};p(-98,r-.38),p(f+.38,-11.2);{const G=Re(r,l),q=Re(f,l),R=q[0]-G[0],D=q[1]-G[1],j=Math.hypot(R,D)||1,W=R/j,C=D/j,B=Re((r+f)*.5,l),O=ft(B[0],B[1]);for(const V of[r-.18,f+.18]){const[U,$]=Re(V,l-.1),H=ft(U,$);_e(m,U,$,W,C,-.18,.18,-.2,.2,H-.16,H+2.28),_e(m,U,$,W,C,-.22,.22,-.24,.24,H+2.28,H+2.36)}const F=9;for(let V=0;V<F;V++){const U=it(-j*.48,j*.48,V/F),$=it(-j*.48,j*.48,(V+.86)/F);_e(w,B[0],B[1],W,C,U,$,-.028,.028,O+.05,O+2.02)}_e(w,B[0],B[1],W,C,-j*.49,j*.49,-.045,.045,O+.35,O+.47),_e(w,B[0],B[1],W,C,-j*.49,j*.49,-.045,.045,O+1.56,O+1.68),_e(d,B[0],B[1],W,C,j*.34,j*.46,-.06,.06,O+1.02,O+1.12)}const y=[[-36,7.1,11.6,5.1],[-42.7,-4.6,11,4.7],[-51.9,-20.1,10.6,4.5],[-2.2,48.2,12.4,5.4],[1.8,49,11.4,4.9]];for(const[G,q,R,D]of y)Q3(n,h,t,G,q,R,D,.34);for(const G of En.eastRoadTrees.items.slice(0,4)){const[q,R]=G.at;Gn(n,h,t,q,R,9.2*G.scale,3.1*G.scale,.22,.52,.24,5)}const[S,P]=[-100.4,-70.6];_n(s,a,h,t,S,P,11.2,18,ft(S,P)+.195);const[T,E]=Re(2.6,-5.6),[A,_]=Re(8.2,-4.4);_n(s,a,h,t,T,E,11.8,18),_n(s,a,h,t,A,_,10.6,16)}{const m=zo.parterre.corners,[w,d,r,f]=m,l=(w[0]+d[0]+r[0]+f[0])/4,b=(w[1]+d[1]+r[1]+f[1])/4,g=d[0]-w[0],x=d[1]-w[1],v=Math.hypot(g,x)||1,M=g/v,z=x/v,k=f[0]-w[0],p=f[1]-w[1],y=Math.hypot(k,p)||1,S=k/y,P=p/y,T=v*.5,E=y*.5,A=(Y,K)=>[l+M*Y+S*K,b+z*Y+P*K],_=zo.parterre.hedge.inset,G=T-_,q=E-_;z1(c,n,h,t,[A(-G,-q),A(G,-q),A(G,q),A(-G,q)],.55,.65,!0,.04,.14,.36);const[R,D]=zo.parterre.fountain.centre;Gi(c,h,t,R,D,zo.parterre.innerRingRadius,.36,.48,28,.04,.14,.36);for(const Y of[-1,1])for(const K of[-1,1]){const tt=[A(Y*(G-1.15),K*(q-1.25)),A(Y*.9,K*(q-1.25)),A(Y*.9,K*3.8),A(Y*(G-1.15),K*1.6)];z1(c,n,h,t,tt,.32,.44,!0,.04,.14,.38);const[ot,gt]=A(Y*(G-2),K*(q-2.3));i.shrub(ut(ot,ft(ot,gt)-.1,gt),Y*2+K,.52,.55,1.68)}const[j,W]=zo.parterre.nwCorner.topiaryAt,C=ft(j,W);qt(n,ut(j,C-.14,W),ut(j,C+.55,W),.13,.1,8),qt(c,ut(j,C+.42,W),ut(j,C+1.38,W),.56,.54,12);for(let Y=0;Y<18;Y++){const K=Y/18*Math.PI*2,tt=C+.48+Y%3*.32;tc(n,h,t,ut(j,tt,W),ut(Math.cos(K),.25,Math.sin(K)).normalize(),.52,.22,.12,4,.12,.34)}const[B,O]=zo.parterre.nwCorner.yuccaAt;Nc(n,h,t,B,O,.72);const F=.18;$s(c,h,t,[[-50.95,34.25],[-49.35,32.5],[-46.9,31.12],[-45.6,31.72],[-46.55,33.15],[-48.65,34.38],[-50.5,35.12]],.44,.58,!0,F,.12,.38,2),$s(c,h,t,[[-58.65,32.25],[-57.38,31.75],[-55.62,33.05],[-54.18,34.95],[-54.72,36.08],[-56.65,35.12],[-58.32,33.7]],.44,.58,!0,F,.12,.38,2);for(const Y of En.southEnd.plants){const[K,tt]=Y.at;Y.kind==="norfolk_pine"?ed(n,c,h,t,K,tt,13.5):Y.kind==="fan_palm"?Hs(s,a,h,t,K,tt,Y.scale,F):Y.kind==="bird_of_paradise"?Ys(a,h,t,K,tt,Y.scale*1.12,F):_n(s,a,h,t,K,tt,9.2*Y.scale,16,ft(K,tt)+F)}Ys(a,h,t,-47.4,32.2,1.18,F),Ys(a,h,t,-48.6,33.3,1.05,F),Hs(s,a,h,t,-49.7,33.6,.88,F),Hs(s,a,h,t,-55.4,34.6,.86,F),Nc(n,h,t,-47,32.5,.78,F);const $=zo.courtyard;Gn(n,h,t,$.shadeTree.at[0],$.shadeTree.at[1],7.4,3.4,.26,.66,.24,5),_n(s,a,h,t,$.officePalm.at[0],$.officePalm.at[1],10.6,16);for(const Y of $.southPalms)Hs(s,a,h,t,Y.at[0],Y.at[1],Y.scale);const[H,ct]=He.binYard.front,rt=ct[0]-H[0],yt=ct[1]-H[1],Tt=Math.hypot(rt,yt)||1,Wt=rt/Tt,t0=yt/Tt,mt=-.8547,n0=.5191,h0=(Y,K)=>[H[0]+Wt*Y+mt*K,H[1]+t0*Y+n0*K],jt=ft((H[0]+ct[0])*.5,(H[1]+ct[1])*.5),Mt=jt+2.72;for(const[Y,K]of[[3.75,.34],[10.4,-.32]]){const[tt,ot]=h0(Y,K),[gt,J]=h0(Y+.15,K*.6),[pt,At]=h0(Y+.3,.02),bt=ut(tt,ft(tt,ot)-.16,ot),kt=ut(gt,jt+1.35,J),_t=ut(pt,Mt+.12,At);fo(n,[bt,kt,_t],[.09,.068,.05],10,2)}{const[K,tt]=h0(.25,.04);let ot=ut(K,Mt+.12,tt);for(let gt=1;gt<=12;gt++){const J=it(.25,13.85,gt/12),[pt,At]=h0(J,.05+.08*Math.sin(J*1.1)),bt=ut(pt,Mt+.12+.07*Math.cos(J*1.4),At);qt(n,ot,bt,.042,.034,6),ot=bt}}const d0=36;for(let Y=0;Y<d0;Y++){const K=Y/(d0-1),tt=it(.28,13.82,K),[ot,gt]=h0(tt,.1+.07*Math.sin(tt*1.35)),J=Math.exp(-Math.pow((tt-4.8)/2.6,2))*.14,pt=.8+.15*Math.sin(tt*.85+.3)+.1*Math.cos(tt*1.95-.6)+J+I(t,-.05,.05),At=Math.max(.62,Math.min(1.12,pt)),bt=I(t,.44,.62);Os(c,ot+mt*.06,Mt+At*.36,gt+n0*.06,.34,At*.42,.34,8,5);for(let _t=0;_t<32;_t++){const Xt=_t*2.39996+t()*.45,Ft=I(t,-.12,.96),a0=Math.cos(Ft),s0=ut(Math.cos(Xt)*a0,Math.sin(Ft),Math.sin(Xt)*a0),Ot=I(t,-.34,.34),o0=I(t,-.32,bt*.82),x0=I(t,.02,At*.92),b0=ut(ot+Wt*Ot+mt*o0,Mt+x0,gt+t0*Ot+n0*o0),U0=_t%6===0,T0=U0?I(t,.12,.17):I(t,.14,.2);qe(h,b0,s0,T0,T0*I(t,.62,.78),I(t,-1.3,1.3),T0*.13,U0?I(t,1.06,1.44):I(t,.22,.62))}const kt=.44+.08*Math.sin(tt*1.4+.9)+I(t,-.05,.06);for(let _t=0;_t<16;_t++){const Xt=(_t+I(t,.05,.95))/16,Ft=-Xt*kt,a0=it(.4,.16,Xt)+I(t,-.05,.07),s0=I(t,-.26,.26),Ot=ut(ot+Wt*s0+mt*a0,Mt+.14+Ft,gt+t0*s0+n0*a0),o0=ut(mt*I(t,.32,.78)+Wt*I(t,-.45,.45),I(t,-.96,-.22),n0*I(t,.32,.78)+t0*I(t,-.45,.45)),x0=_t%6===1,b0=x0?I(t,.11,.16):I(t,.13,.19);qe(h,Ot,o0,b0,b0*I(t,.6,.76),I(t,-1.1,1.1),b0*.13,x0?I(t,1.06,1.44):I(t,.22,.6))}for(let _t=0;_t<7;_t++){const Xt=(_t+.5)/7,Ft=ut(ot-mt*I(t,.18,.36)+Wt*I(t,-.22,.22),Mt+.14-Xt*.36,gt-n0*I(t,.18,.36)+t0*I(t,-.22,.22)),a0=ut(-mt*.55+Wt*I(t,-.35,.35),I(t,-.75,.15),-n0*.55+t0*I(t,-.35,.35)),s0=_t===0,Ot=I(t,.13,.19);qe(h,Ft,a0,Ot,Ot*.68,I(t,-1,1),Ot*.12,s0?I(t,1.08,1.42):I(t,.24,.56))}}const Kt=He.binStoreDetails.front.shrub;z1(c,n,h,t,[h0(Kt.from,.48),h0(Kt.to,.48)],Kt.depth,Kt.height,!1,0,.12,.34);const Lt=He.binStoreDetails.front.planter,[Qt,Nt]=h0(Lt.t,.375);i.shrub(ut(Qt,jt+.42,Nt),9.1,Lt.plantHeight,.42,1.24)}{const[m,w]=Mo.barriers;Di(e,o,m.pivot,m.restPost,0),m.bollard&&Ei(e,o,m.bollard[0],m.bollard[1],.87),Di(e,o,w.pivot,w.restPost,68);const[d,r]=qo.lantern.at;Ti(e,o,d,r,3.55,.05);{const Lt=Tn.frame.origin,Qt=Tn.frame.toward,Nt=V0(Lt,[Qt[0]-Lt[0],Qt[1]-Lt[1]]),Y=(K,tt)=>nt(Nt,K,1.25);$s(c,h,t,[Y(.85),Y(3.55),Y(6.2)],.54,.72,!1,.58,.14,.38,0)}{const Lt=qo.juanGrisMouth.planter,[Qt,Nt]=Lt.at,Y=ft(Qt,Nt);i.climber(ut(Qt,Y+Lt.height-.12,Nt),ut(Qt-.15,Y+1.05,Nt-.1),ut(Qt-.42,Y+1.78,Nt-.2),1.26);for(let K=0;K<26;K++){const tt=K/26,ot=ut(Qt-tt*.48+I(t,-.18,.18),Y+Lt.height+.16+tt*1.18,Nt-tt*.22+I(t,-.12,.18)),gt=ut(I(t,-.6,.6),I(t,-.35,.75),I(t,.2,.9)),J=K%4===0,pt=J?I(t,.11,.16):I(t,.12,.18);qe(h,ot,gt,pt,pt*.68,I(t,-1.1,1.1),.02,J?I(t,1.06,1.44):I(t,.24,.58))}}{Gn(n,h,t,-118.4,-59.1,4.6,2.1,.2,.52,.16,5);const Lt=[[-121.3,-61.35],[-119.9,-62.28],[-118.4,-63.2],[-117.1,-64.15],[-116,-65.05]],[Qt,Nt]=qo.juanGrisMouth.plaque.face;for(let K=0;K+1<Lt.length;K++){const tt=Lt[K],ot=Lt[K+1],gt=4;for(let J=0;J<gt;J++){const pt=(J+.5)/gt,At=it(tt[0],ot[0],pt)-Qt*.14,bt=it(tt[1],ot[1],pt)-Nt*.14,kt=ft(At,bt)+1.96;Os(c,At,kt+.18,bt,.28,.22,.28,7,4);for(let _t=0;_t<19;_t++){const Xt=_t%4===0,Ft=ut(At+I(t,-.35,.35)+Qt*I(t,-.22,.28),kt+I(t,-.22,.52),bt+I(t,-.35,.35)+Nt*I(t,-.22,.28)),a0=ut(Qt*I(t,-.2,.85)+I(t,-.4,.4),I(t,-.45,.85),Nt*I(t,-.2,.85)+I(t,-.4,.4)),s0=Xt?I(t,.12,.17):I(t,.13,.2);qe(h,Ft,a0,s0,s0*.7,I(t,-1.2,1.2),s0*.12,Xt?I(t,1.06,1.44):I(t,.22,.6))}}}const Y=[[-122.4,-63.4,8.4],[-120.8,-64.4,7.6],[-119.2,-65.6,9.5],[-117.4,-67,8.9]];for(const[K,tt,ot]of Y)_n(s,a,h,t,K,tt,ot,16);Gn(n,h,t,-118.2,-66,4.9,2.2,.22,.56,.18,5),Gn(n,h,t,-121.6,-63,4.3,1.9,.24,.58,.16,4)}const f=.195,l=.22;for(const Lt of qo.planting){const[Qt,Nt]=Lt.at;Lt.kind==="bird_of_paradise"?Ys(a,h,t,Qt,Nt,Lt.scale,f):Lt.kind==="cycad"?Hs(s,a,h,t,Qt,Nt,Lt.scale*.65,f):Lt.kind==="feathery_tree"?Gn(n,h,t,Qt,Nt,5.4*Lt.scale,2.3*Lt.scale,.32,.68,.17,4,ft(Qt,Nt)+f):Lt.kind==="bougainvillea"&&i.shrub(ut(Qt,ft(Qt,Nt)+l-.04,Nt),Qt,1.2*Lt.scale,.85*Lt.scale,1.28)}{const Lt=o2.surfaces.find(K=>K.id==="picasso-entry-planter"),Qt=(Lt==null?void 0:Lt.outline)??[],Nt=[[-111.24,-62.62,.34],[-111.52,-63.08,.42],[-111.88,-63.52,.4],[-112.22,-64.45,.46],[-112.55,-65.2,.48],[-112.9,-66.15,.46]],Y=o(e.base.bark);for(const[K,tt,ot]of Nt){const gt=ft(K,tt)+l;Os(Y,K,gt+.02,tt,ot*.92,.075,ot*.92,8,4),Os(c,K,gt+ot*.32,tt,ot*.72,ot*.42,ot*.72,8,5);for(let J=0;J<22;J++){const pt=J*2.39996+t()*.5,At=ot*I(t,.1,.95),bt=gt+I(t,.05,ot*.88),kt=ut(K+Math.cos(pt)*At,bt,tt+Math.sin(pt)*At),_t=ut(Math.cos(pt)*I(t,.35,.95),I(t,.25,.95),Math.sin(pt)*I(t,.35,.95)),Xt=J%5===0,Ft=Xt?I(t,.09,.14):I(t,.11,.18);qe(h,kt,_t,Ft,Ft*.72,I(t,-1.1,1.1),.02,Xt?I(t,1.08,1.44):I(t,.16,.56))}}for(const[K,tt]of Qt){const ot=it(K,-112,.28),gt=it(tt,-64.3,.28);if(Math.hypot(ot- -111.8,gt- -64.1)<.42)continue;const J=ft(ot,gt)+l;for(let pt=0;pt<8;pt++){const At=pt*2.39996+t()*.4,bt=ut(ot+Math.cos(At)*.14,J+I(t,.04,.18),gt+Math.sin(At)*.14),kt=ut(Math.cos(At)*.7,I(t,.3,.9),Math.sin(At)*.7),_t=I(t,.1,.16);qe(h,bt,kt,_t,_t*.7,I(t,-1,1),.018,pt===0?I(t,1.1,1.42):I(t,.18,.54))}}}for(const Lt of m2)nd(e,o,Lt);const[b,g]=Mo.southRow.points,x=V0(b,[g[0]-b[0],g[1]-b[1]]),[v,M]=nt(x,6.35,2.05);rd(e,o,v,M,-x.cx,-x.cz);const[z,k]=nt(x,-1.55,1.85);Ei(e,o,z,k,.87);const[p,y]=zo.parterre.nwCorner.benchAt;ad(e,o,p,y,-.85,.52);const[S,P]=zo.parterre.nwCorner.signAt;cd(e,o,S,P,-.52,-.85);const[T,E]=He.binYard.front,A=E[0]-T[0],_=E[1]-T[1],G=Math.hypot(A,_)||1,q=A/G,R=_/G,D=He.frame.east,j=ft((T[0]+E[0])*.5,(T[1]+E[1])*.5)+.02,W=He.binStoreDetails.containers,[C,B,O]=W.size;for(let Lt=0;Lt<W.count;Lt++){const Qt=it(W.from,W.to,Lt/Math.max(1,W.count-1)),Nt=T[0]+q*Qt+D[0]*W.inward,Y=T[1]+R*Qt+D[1]*W.inward;S1(e.yellowBin,e,o,Nt,Y,q,R,C,B,O,j)}{const Lt=o(e.base.ironBlack),Qt=o(e.base.ceramicWhite),Nt=He.binStoreDetails.inside.lantern,Y=-11.5+Nt.fromNorthWall,[K,tt]=Re(Y,-.14),[ot,gt]=Re(Y,-.14-Nt.out),J=Math.min(j+Nt.y,j+2.35);_e(Lt,K,tt,q,R,-.05,.05,-.02,.02,J-.34,J+.08),qt(Lt,ut(K,J,tt),ut(ot,J,gt),.018,.016,6),qt(Lt,ut(K,J-.3,tt),ut(it(K,ot,.72),J,it(tt,gt,.72)),.013,.012,5),qt(Lt,ut(ot,J,gt),ut(ot,J+.08,gt),.04,.1,6),qt(Qt,ut(ot,J+.08,gt),ut(ot,J+.32,gt),.1,.15,6),qt(Lt,ut(ot,J+.32,gt),ut(ot,J+.48,gt),.19,.02,6)}const F=[-34.24,9.81],V=[-5.33,43.75],U=Math.hypot(V[0]-F[0],V[1]-F[1])||1,$=(V[0]-F[0])/U,H=(V[1]-F[1])/U,ct=-H,rt=$,yt=(Lt,Qt)=>[F[0]+$*Lt+ct*Qt,F[1]+H*Lt+rt*Qt];for(const Lt of[17.4,19.3]){const[Qt,Nt]=yt(Lt,1.05);sd(e,o,Qt,Nt,ct,rt)}const[Tt,Wt]=yt(21.4,1);S1(e.disabledBlue,e,o,Tt,Wt,$,H,1.32,1.04,1.44);const[t0,mt]=yt(23.1,1);S1(e.yellowBin,e,o,t0,mt,$,H,1.32,1.04,1.44);const[n0,h0,jt]=Va.containers.size,Mt=Math.atan2(49.6-48.9,-6.6- -8),d0=Math.cos(Mt),Kt=Math.sin(Mt);for(const[Lt,Qt]of Va.containers.centres)S1(e.greyBin,e,o,Lt,Qt,d0,Kt,n0,h0,jt);{const[Lt,Qt]=rr,Nt=ft(Lt,Qt),Y=o(e.blueBollard),K=o(e.base.ironBlack);ec(K,Lt,Nt,Qt,[[.152,-.14],[.15,.012],[.144,.03],[.132,.04]],20,1,.2);const tt=.78,ot=.136;ec(Y,Lt,Nt,Qt,[[ot,.015],[ot,tt*.36],[ot,tt*.52],[ot,tt*.64],[ot,tt*.8],[ot,tt-.048],[ot*.94,tt-.024],[ot*.72,tt-.008],[ot*.36,tt],[0,tt+.004]],20,1,tt);const gt=Fn.eastTerrace.ring,J=gt[3],pt=gt[4],At=pt[0]-J[0],bt=pt[1]-J[1],kt=Math.hypot(At,bt)||1,_t=At/kt,Xt=bt/kt,Ft=-Xt,a0=_t,s0=(ft(J[0],J[1])+ft(pt[0],pt[1]))*.5,Ot=s0+3.6,o0=[.81,.84,.87,.9,.93,.955,.98];for(let lt=0;lt<o0.length;lt++){const Et=o0[lt],Bt=J[0]+At*Et+Ft*1.45,Ut=J[1]+bt*Et+a0*1.45,Jt=ut(Bt,Ot+I(t,.05,.28),Ut),D0=I(t,.85,1.55),pe=I(t,.25,.82),ke=I(t,-.4,.4),ee=ut(Bt+Ft*D0*.52+_t*ke*.5,Jt.y-pe*.32,Ut+a0*D0*.52+Xt*ke*.5),j0=ut(Bt+Ft*D0+_t*ke,Math.max(s0+2.65,Jt.y-pe),Ut+a0*D0+Xt*ke);fo(n,[Jt,ee,j0],[.016,.01,.005],6,2);for(let Y0=0;Y0<18;Y0++){const de=.16+.84*(Y0/17),ze=de<.5?Jt.clone().lerp(ee,de*2):ee.clone().lerp(j0,(de-.5)*2),Se=Y0%2===0?1:-1,Ie=ut(Ft*I(t,.45,.9)+_t*Se*I(t,.25,.72),I(t,-.75,.15),a0*I(t,.45,.9)+Xt*Se*I(t,.25,.72)),we=I(t,.12,.19);qe(h,ze,Ie,we,we*I(t,.24,.34),I(t,-.9,.9),.014,I(t,.34,.68))}}{const lt=J[0]+At*.68-Ft*2.8,Et=J[1]+bt*.68-a0*2.8;Gn(n,h,t,lt,Et,7.6,2.5,.1,.34,.24,5)}const x0=tr.points,b0=x0[1],U0=x0[2],T0=U0[0]-b0[0],e0=U0[1]-b0[1],u0=Math.hypot(T0,e0)||1,m0=T0/u0,f0=e0/u0,l0=f0,A0=-m0,W0=1.95;for(let lt=0;lt<12;lt++){const Et=it(.42,.94,lt/11),Bt=b0[0]+T0*Et-l0*.48,Ut=b0[1]+e0*Et-A0*.48,D0=ft(Bt,Ut)+W0,pe=I(t,.32,.86),ke=ut(Bt+l0*.26,D0+pe*.55,Ut+A0*.26);qt(n,ut(Bt,D0-.5,Ut),ke,.022,.01,5);for(let ee=0;ee<14;ee++){const j0=ee*2.39996+t()*.5,Y0=ut(Bt+m0*I(t,-.35,.35)+l0*I(t,-.05,.42),D0+I(t,-.04,pe),Ut+f0*I(t,-.35,.35)+A0*I(t,-.05,.42)),de=ut(l0*I(t,.2,.85)+m0*Math.cos(j0)*.55,I(t,.15,.95),A0*I(t,.2,.85)+f0*Math.cos(j0)*.55),ze=ee===0&&lt%2===0,Se=I(t,.11,.18);qe(h,Y0,de,Se,Se*I(t,.42,.64),I(t,-1,1),.018,ze?I(t,1.08,1.42):I(t,.18,.58))}}}}}function ld(e,o){const t=new oo;t.name="X3";const n=X3(e),s=new Map;function a(c){let h=s.get(c);return h||(h=new I0,s.set(c,h)),h}$3(n,a,o),U3(n,a),id(n,a);for(const[c,h]of s){if(h.vertexCount===0)continue;const i=new B0(h.build(),c);i.receiveShadow=!0,i.castShadow=c!==o&&c!==n.asphalt&&c!==n.asphaltStripe&&c!==n.disabledBlue&&c!==n.laneConcrete&&c!==n.gravel&&c!==n.sea&&c!==n.castIronGrate&&c.name!=="x3-plaster-clean",i.name="X3-"+(c.name||"mesh"),t.add(i)}return t}function hd(e,o){const t=v0(2446),n=o(e.bark),s=o(P0({key:"e1-garden",params:{side:No},translucency:!0,surface:`PS pilotSurface(vec3 wp,vec2 uv,vec3 n){
      PS s=newPS();
      s.albedo=mix(vec3(.018,.068,.012),vec3(.16,.31,.035),vPSeed);
      if(vPSeed>1.)s.albedo=vec3(.73,.038,.185);
      s.trans=.32;s.rough=.64;return s;
    }`})),a=fc(t,.65,(d,r,f,l,b)=>qt(n,d,r,f,l,b),(d,r,f,l,b,g,x)=>{const v=new et(-Math.sin(r),0,Math.cos(r)).multiplyScalar(l*.5),M=d.clone().add(new et(Math.cos(r)*f,b-g,Math.sin(r)*f)),z=d.clone().lerp(M,.48);z.y+=g*.26,s.seed=x,s.quad(ue(d),ue(z.clone().add(v)),ue(M),ue(z.sub(v)))}),{pollardedTree:c,floweringShrub:h,lantern:i}=Ds.furtherNorthLawn,u=L0(c.s,c.o,ne+1.78);qt(n,L0(c.s,c.o,ne),u,.21,.16,9);for(let d=0;d<7;d++){const r=L0(c.s+.48*Math.cos(d*2.4),c.o+.46*Math.sin(d*2.4),ne+2.25+t()*.44);qt(n,u,r,.11,.064,8),a.shrub(r,d,.42,.21)}a.shrub(L0(h.s,h.o,ne),h.s,h.height,h.radius,1.2);for(const d of[-1,1])a.climber(L0(104.2+d*.83,-4.35,ne),L0(104.2+d*.76,-4.38,1.43),L0(104.2+d*1.63,-4.39,1.83),1.25);const m=o(e.ironGreen);qt(m,L0(i.s,i.o,ne),L0(i.s,i.o,i.height+ne),.048,.033,10),qt(m,L0(i.s,i.o,i.height+ne),L0(i.s,i.o,i.height+ne+.08),.09,.2,8),qt(o(e.ceramicWhite),L0(i.s,i.o,i.height+ne+.08),L0(i.s,i.o,i.height+ne+.35),.15,.21,8),qt(m,L0(i.s,i.o,i.height+ne+.35),L0(i.s,i.o,i.height+ne+.55),.26,.017,8);const w=o(e.timberGreen);for(const d of Ds.candelabraCacti.items){const r=L0(d.s,d.o,.88);qt(n,L0(d.s,d.o,-.36),r,d.trunkRadius,d.trunkRadius*.68,9);for(let f=0;f<22;f++){const l=f*2.4,b=(.12+.32*t())*d.spread,g=d.s+Math.cos(l)*b,x=d.o+Math.sin(l)*b*.68,v=L0(g,x,1.5+t()*.61),M=L0(g,x,d.height-.9*t());qt(w,r,v,.105,.086,6),qt(w,v,M,.091,.045,6);const z=L0(g+.19*Math.cos(l),x+.19*Math.sin(l),v.y+.35);qt(w,v,z,.071,.056,6),qt(w,z,L0(g+.19*Math.cos(l),x+.19*Math.sin(l),M.y-.26),.055,.027,6)}}return a}function dd(e,o){const t=new oo;t.name="E1";const n=new Map;function s(f){return n.has(f)||n.set(f,new I0),n.get(f)}function a(f,l,b){const[g,x]=ae(f,l);return[g,b,x]}function c(f,l,b,g,x,v,M,z=M){mo(s(f),[a(l,g,M),a(l,x,M),a(b,x,z),a(b,g,z)],0,v)}const h=s(o),i=[[ca,0],[ca+.5,-.012],[90.8,-.012],[93.1,ne-.014],[ma,ne-.014]];for(let f=1;f<i.length;f++){const[l,b]=i[f-1],[g,x]=i[f];h.quad(a(l,-6,0),a(l,-5,b),a(g,-5,x),a(g,-6,0)),h.quad(a(l,-5,b),a(l,2,b),a(g,2,x),a(g,-5,x)),h.quad(a(l,2,b),a(l,3,0),a(g,3,0),a(g,2,x))}c(e.stucco,97.58,108.64,.856,2.1,-.4,.002);const u=V2();c(u,ca,Ea,-.95,.95,-.4,0),c(u,Ea,$a,Da,.95,-.4,0,ne);for(const[f,l]of[Ea,ks[1],ks[0]].entries()){const b=[ks[1],ks[0],$a][f],g=Qs((l+b)/2,-.4);c(e.stucco,l,b,-.95,Da,-.4,g-.032);const x=f===2?b:b-.085;c(u,l,x,-.95,Da,g-.032,g),x<b&&c(e.junctionStone,x,b,-.95,Da,g-.032,g)}c(u,$a,96.6,-.95,.95,-.4,ne),c(u,94.6,96.6,-2,-.95,-.4,ne),c(u,96.6,ma,-.95,.95,-.4,ne),c(e.lawn,96.6,110.75,-4.8,-.95,-.4,ne);const m=Mc.gardenWall;c(e.stucco,...Xs(m.s),-4.76,-4.54,-.4,ne+m.heightStart,ne+m.heightEnd),c(e.stucco,...Xs(m.s),-4.23,-4.07,-.4,ne+.15,ne+.38),c(e.stucco,ca,78.2,1.25,1.45,-.4,1.85),c(e.stucco,78.2,93,1.25,1.45,-.4,2.1,2.1+Qs(93,.6));for(const f of[83.5,90]){c(e.timberDark,f-.47,f+.47,1.2,1.26,0,1.89);for(let l=0;l<8;l++)c(e.timber,f-.45+l*.114,f-.344+l*.114,1.18,1.21,.02,1.86)}for(let f=0;f<24;f++){const l=m.door.s-.575+f*.048,b=g=>Math.sqrt(Math.max(0,g*g-(l+.024-m.door.s)**2));c(e.painted,l,l+.048,-4.55,-4.46,ne,ne+1.58+b(.58)),Math.abs(l+.024-m.door.s)<.46&&c(e.timberDark,l,l+.047,-4.47,-4.44,ne,ne+1.49+b(.46))}const w=hd(e,s);for(const f of zr.planters){const[l,b]=f.s;if(l<71||b>ma)continue;const[g,x]=[...f.o].sort((z,k)=>z-k),v=z=>Math.max(Qs(z,g),Qs(z,x),Qs(z,.5))+f.height,M=[l,Ea,...ks.slice().reverse(),b].filter(z=>z>=l&&z<=b);for(let z=1;z<M.length;z++){const k=M[z-1],p=M[z];c(e.painted,k,p,g,x,-.4,v(k),v(p));const y=Math.min(.055,(x-g)*.2);c(e.soil,k+.025,p-.025,g+y,x-y,-.38,v(k)+.006,v(p)+.006);const S=f.height>.3||f.id==="cervantes-alberto-corner-bed";S&&f.coping!=="brick"&&c(e.foliageCore,k+.008,p-.008,g+.074,x-.074,Math.min(v(k),v(p)),v(k)+.89,v(p)+.89);const P=Math.ceil((p-k)/.5);for(let T=0;T<P;T++){const E=(T+.5)/P,A=k+(p-k)*E,_=L0(A,(g+x)/2,v(k)*(1-E)+v(p)*E);w.shrub(_,A,f.coping==="brick"?.36:S?1.16:.44,Math.min(.315,(x-g)*.4),S?0:1.25)}}f.coping==="brick"&&c(e.terracotta,l,b,g-.015,g+.135,v(l),v(l)+.038)}const d=Mc.seatPillar;c(e.stucco,...Xs(d.s),-1.8,-.95,-.4,ne+d.seatHeight),c(e.stucco,...Xs(d.s),-1.8,-1.37,ne+d.seatHeight,ne+d.pillarHeight),c(e.stucco,118.56,119.29,-1.8,-1.37,ne+d.pillarHeight,ne+d.crestHeight),c(e.painted,119.4,119.426,-1.753,-1.412,ne+.54,ne+1.28),c(e.coping,119.426,119.431,-1.723,-1.442,ne+.57,ne+1.25),c(e.ceramicBlue,118.82,119.03,-1.37,-1.346,ne+1.15,ne+1.36);const r=Mc.brickSteps;for(let f=0;f<r.risers;f++){const l=-.95-f*.28,b=ne+r.totalRise*(f+1)/r.risers;c(e.painted,...Xs(r.s),l-.28,l,-.4,b-.036);for(let g=0;g<6;g++){const x=r.s[0]+g*.126;c(e.terracotta,x,x+.124,l-.28,l+.015,b-.036,b)}}c(e.terracotta,...Xs(r.s),-2.18,-1.79,-.4,ne+r.totalRise);for(const[f,l]of n){const b=new B0(l.build(),f);b.receiveShadow=!0,b.castShadow=f!==o,b.name="E1-"+f.name,t.add(b)}return t.add(ld(e,o)),t}function Xs(e){return[e[0],e[1]]}function fd({x0:e,x1:o,z0:t,z1:n}){const[s,a]=ae(71.7,-6),[c,h]=ae(123,-6),[i,u]=ae(123,3),[m,w]=ae(71.7,3),d=Math.min(n,ho.z1),r=new Qn([[e,-n],[e,-t],[-118,-t],[c,-h],[s,-a],[m,-w],[i,-u],[-84,-34],[-84,-d],[o,-d],[o,-n]].map(([f,l])=>new De(f,l)));return new Rl(r).rotateX(-Math.PI/2)}function ud(e){const o=new oo;o.name="D2";const t=P0({key:"dali-asphalt",surface:`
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
}`}),n=new Map;function s(x){return n.has(x)||n.set(x,new I0),n.get(x)}function a(x,v,M=Kn(x)){const[z,k]=_s(x,v);return[z,M,k]}const c=[[-70,2],[-2,2],[...Zn(...ae(2,-1.03))],[...Zn(...ae(2,1.03))],[2,6.49],[44,6.49],[...Zn(...Sn(0,-1))],[...Zn(...Sn(0,1))],[...Zn(...Sn(0,3.6))],[51,2],[105,2]];for(let x=1;x<c.length;x++){const[v,M]=c[x-1],[z,k]=c[x];s(t).quadUV(a(v,-2.4),a(z,-2.4),a(z,k),a(v,M),[v,-2.4],[z,-2.4],[z,k],[v,M]),s(e.stucco).quad(a(v,M),a(z,k),a(z,k,0),a(v,M,0))}function h(x,v,M,z,k,p,y){const[S,P]=_s((v+M)/2,(z+k)/2);s(x).obox(S,P,O1.ax,O1.az,M-v,k-z,p,y)}for(let x=-70;x<105;x++){const v=Kn(x);h(e.painted,x,x+1,-2.46,-2.19,0,v+.12),h(e.stucco,x,x+1,-2.65,-2.4,v+.1,v+.42),h(e.foliageCore,x,x+1,-3.8,-2.36+.035*Math.sin(x*2),v+.4,v+1.96+.05*Math.sin(x))}const i=v0(2269),u=new Gr(new Ko(1,1),e.foliageCore,352),m=new Wl;for(let x=0;x<16;x++){const v=-64+x*11+i()*3,M=6+i()*5;h(e.bark,v-.17,v+.17,-5.78,-5.44,0,M);for(let z=0;z<22;z++){const k=z*2.4,[p,y]=_s(v+Math.min(2.4,z*.23)*Math.sin(k),-5.6+Math.min(2.4,z*.23)*Math.cos(k));m.position.set(p,M-1.6+i()*3.6,y),m.scale.set(1.1+i(),1.35+i()*1.7,1.1+i()),m.rotation.set(.22*i(),k,.33*i()),m.updateMatrix(),u.setMatrixAt(x*22+z,m.matrix)}}u.name="D2-west-screen",u.castShadow=u.receiveShadow=!0,o.add(u);for(const[x,v]of[[-160,-24],[50,180]])s(e.lawn).quad(a(x,-35,-.12),a(v,-35,-.12),a(v,48,-.12),a(x,48,-.12));for(const[x,v]of[[-70,-2],[51,105]])s(e.lawn).quad(a(x,2),a(v,2),a(v,6.5),a(x,6.5));for(const x of[-69,103])h(e.lawn,x-1,x+1,2,14,0,.78),h(e.foliageCore,x-1,x+1,2,14,.79,2.55);for(let x=2;x<44;x++){const v=Kn(x);if(h(e.painted,x,x+1,6.46,6.58,0,v+.1),x>=3&&x<40){const M=z=>Kn(z)-.23*Ne((35.5-z)/16,0,1);mo(s(e.lawn),[a(x,6.58,v+.04),a(x+1,6.58,Kn(x+1)+.04),a(x+1,9.1,M(x+1)),a(x,9.1,M(x))],0,0)}}for(const[x,v]of[[-186.42,86.57],[-178.4,102.68],[-173.2,113.1]]){const[M]=Zn(x,v),z=6.78,k=Kn(M);h(e.stucco,M-.14,M+.14,z-.14,z+.14,k-.04,k+.052);const p=(y,S,P,T)=>h(y,M-S,M+S,z-S,z+S,k+P,k+T);p(e.ironBlack,.1,0,.29),p(e.ironBlack,.049,.27,2.65),p(e.ironBlack,.17,2.65,2.72),p(e.lanternPane,.135,2.72,3.09);for(const y of[-.14,.14])for(const S of[-.14,.14])h(e.ironBlack,M+y-.013,M+y+.013,z+S-.013,z+S+.013,k+2.72,k+3.09);p(e.ironBlack,.2,3.09,3.15),p(e.ironBlack,.13,3.15,3.2)}for(const x of[-1,1]){const v=(S,P,T)=>{const[E,A]=ae(S,P*x);return[E,T,A]},M=x<0?-2:2,z=v(2,1.08,.87),k=v(6.4,1.1,.94),p=a(M,6.49,.89),y=a(M,2,.87);if(x>0){const S=v(6.4,2.22,.938);mo(s(e.lawn),[z,p,S,k],0,0)}else mo(s(e.lawn),[y,z,k,p],0,0)}const[w,d]=Nn,r=s(W2());function f(x,v,M=x2(x,v)){const[z,k]=Sn(x,v);return[z,M,k]}const l=s(e.painted),b=s(Vr()),g=[1,1.07,1.14,1.21,1.28,1.35,1.42,1.49,1.56,3.6,5.3];for(let x=1;x<g.length;x++){const v=g[x-1],M=g[x],z=$1(v),k=$1(M);if(r.quadUV(f(z,v),f(k,M),f(d,M),f(d,v),[z,v],[k,M],[d,M],[d,v]),M<=3.6){const p=(y,S)=>f(y,S,.88-.001*y);b.quad(p(Ma,v),p(Ma,M),p(k,M),x===1?p(k,M):p(z,v))}for(const[p,y]of[[z-.1,k-.1],[d,d]]){const S=(P,T)=>f(P,T,.93);l.quad(S(p,v),S(y,M),S(y+.1,M),S(p+.1,v)),l.quad(f(p,v,0),f(y,M,0),S(y,M),S(p,v)),l.quad(S(p+.1,v),S(y+.1,M),f(y+.1,M,0),f(p+.1,v,0)),x===1&&l.quad(f(p,v,0),S(p,v),S(p+.1,v),f(p+.1,v,0)),x===g.length-1&&l.quad(S(y,M),f(y,M,0),f(y+.1,M,0),S(y+.1,M))}}mo(s(e.lawn),[f(0,5.3,.41),f(0,10,.41),f(2.9,10,.41),f(2.9,5.3,.41)],0,0),mo(s(e.lawn),[f(0,3.6,.83),f(0,5.3,.83),f(w-.1,5.3,.83),f(w-.1,3.6,.83)],0,0),s(e.stucco).quad(f(w,5.3),f(w,5.3,0),f(d,5.3,0),f(d,5.3)),b.quad(f(0,3.6,.88),f(0,3.6,0),f(w-.1,3.6,0),f(w-.1,3.6,.88)),b.quad(f(0,1,0),f(0,3.6,0),f(0,3.6,.88),f(0,1,.88));for(const[x,v]of n){const M=new B0(v.build(),x);M.name="D2-"+x.name,M.receiveShadow=!0,M.castShadow=x!==t&&v!==r,o.add(M)}return o}function pd(e,o,t,n){const s=e.outline,a=s.length;function c(x,v){return s.map(([M,z],k)=>{const p=s[(k+a-1)%a],y=s[(k+1)%a],[S,P]=Wn(M-x*Math.sign(y[1]-p[1]),z+x*Math.sign(y[0]-p[0]));return[S,v,P]})}const h=e.height,i=e.wall,u=h-.052,m=c(.012,0),w=c(.012,h-.04),d=c(0,h-.04),r=c(0,h),f=c(i,h),l=c(i,u);function b(x,v,M){for(let z=0;z<a;z++){const k=(z+1)%a;x.quad(v[z],M[z],M[k],v[k])}}b(o,m,w),b(t,w,d),b(t,d,r),b(t,r,f),b(o,f,l);function g(x,v,M){const z=v.map(k=>x.vertex(k,[0,M,0],k[0],k[2]));for(const[k,p,y]of us.triangulateShape(v.map(([S,,P])=>new De(S,P)),[]))x.tri(z[k],z[M>0?y:p],z[M>0?p:y])}return g(n,l,1),g(o,m,-1),u}function md(e,o,t,n){const{width:s,bottom:a,height:c,projection:h,bars:i,mid:u,frame:m}=e;function w(l,b,g,x,v,M,z){const k=(p,y)=>{const[S,P]=nt(m,u+p,-y);return[S,z,P]};mo(l,[k(b,v),k(b,x),k(g,x),k(g,v)],z-M)}const d=s/2,r=h,f=a+c;w(n,-d-.07,d+.07,0,r+.035,a-.055,a),w(o,-d,d,0,.038,a,f);for(const l of[-d,0,d])w(o,l-.025,l+.025,.038,.073,a,f);for(let l=a+.045;l<f-.05;l+=.088)for(const b of[-1,1]){const g=b*d/2;w(o,g-d/2+.028,g+d/2-.028,.038,.06,l,l+.078)}for(let l=0;l<i;l++){const b=-d+l*s/(i-1);w(t,b-.012,b+.012,r-.012,r+.012,a,f)}for(const l of[-1,1]){const b=l*d;w(t,b-.012,b+.012,r/2-.012,r/2+.012,a,f);for(const g of[a+.04,a+.48,f-.1])w(t,b-.016,b+.016,.065,r-.012,g,g+.03)}for(const l of[a+.04,a+.48,f-.1])w(t,-d-.025,d+.025,r+.012,r+.04,l,l+.03)}function vd(e,o){const t=new oo;t.name="MP2";const n=new Map;function s(m){return n.has(m)||n.set(m,new I0),n.get(m)}const a=new I0,c=s("bark");function h(m,w,d,r,f,l,b){const g=new et(Math.cos(w),0,Math.sin(w)),x=new et(-g.z,0,g.x);a.seed=b;const v=(M,z)=>ue(m.clone().addScaledVector(g,d*M).addScaledVector(x,r*z).add(new et(0,f*M-l*M*M-.26*r*Math.abs(z),0)));for(const M of[-1,1])a.quad(v(0,0),v(.48,0),v(.48,M),v(0,M*.03)),a.quad(v(.48,0),v(1,0),v(1,M*.035),v(.48,M))}for(const m of M5){const w=pd(m,s("stucco"),s("coping"),s("soilMound")),d=m.planting;for(let r=0,f=d.along[0];f<=d.along[1]+1e-6;f+=d.spacing,r++){const l=v0(gs(m.id+"-"+r)),[b,g]=Wn(f,d.across),x=new et(b,w-.009,g);if(d.kind==="mixed"&&r%2)for(let v=0;v<30;v++)h(x,v*2.4,.09+.16*l(),.012+.015*l(),.34+.37*l(),.075+.22*l(),.35+.35*l());else{const v=fc(l,o,(z,k,p,y,S)=>qt(c,z,k,p,y,S),h),M=d.scale*(m.id==="south-lane-right-far-bed"&&r===0?.42:.68);v.shrub(x,l()*6.28,d.scale*d.heightScale*(.93+.16*l()),M)}}}for(const m of g2)md(m,s("timberDark"),s("ironBlack"),s("terracotta"));const i=P0({key:"MP2-leaf",translucency:!0,surface:`
 PS pilotSurface(vec3 wp,vec2 uv,vec3 wn){
   PS s=newPS();
   float tone=clamp(vPSeed+.17*vnoise(wp*42.),0.,1.);
   s.albedo=mix(vec3(.025,.082,.016),vec3(.27,.405,.062),tone);
   s.trans=.55; s.rough=.67;
   return s;
 }`});i.side=No;function u(m,w,d){const r=new B0(w.build(),d);r.name="MP2-"+m,r.castShadow=r.receiveShadow=!0,t.add(r)}u("leaves",a,i);for(const[m,w]of n)u(m,w,e[m]);return t.userData.dispose=()=>{t.removeFromParent();for(const m of t.children)m instanceof B0&&m.geometry.dispose();i.dispose()},t}const H2=e=>{const o=vl.surfaces.find(t=>t.id===e);if(!o)throw Error("Missing middle pool surface: "+e);return o},Ur=e=>{const o=H2(e),t=o.outline;return o.hard?t:gl(t,!0,o.corners??.3,o.corners??.3)},qi=e=>[...e,e[0]],vc=H2("middle-pool-north-path"),Hr=vc.lines.map(e=>n2(e)),Or=vc.width/2,gd=pl(Hr.map(e=>s2(e,Or)),vc.joins,.2),wd=er.difference([qi(Ur("middle-pool-north-lawn"))],[qi(Fr)]).map(e=>e.map(o=>o.slice(0,-1))),xd=Ur("middle-pool-north-garden"),bd=Ur("middle-pool-north-front-patio"),yd=(e,o)=>Hr.some(t=>Yo(e,o,t)<Or-.12),xs=ml.terraces.find(e=>e.id==="middle-pool-north-terrace"),Qo={ring:xs.outline,level:xs.rise,wall:xs.outline.slice(0,xs.planting.edges.length+1),wallHeight:xs.face.height,wallThickness:xs.face.thickness};function Md(e,o,t){const n=[];let s=0;return e.forEach((a,c)=>{c&&(s+=Math.hypot(a[0]-e[c-1][0],a[1]-e[c-1][1])),s>=o&&s<=t&&n.push(a)}),n}function O2(e,o){const t=L1(e,o),n=L1(e,-o);return t[t.length>>1][1]<n[n.length>>1][1]?t:n}const kd=vc.edges.filter(e=>e.kind==="hedge").map(e=>({line:O2(Md(Hr[e.line],e.span[0],e.span[1]),Or+e.width/2),height:e.height,depth:e.width})),zd={line:O2(Qo.wall,xs.planting.inset),height:Qo.wallHeight+.45,depth:.8},Sd=[...kd,zd].flatMap(({line:e,height:o,depth:t})=>{const n=Math.max(1,Math.round(1/Math.hypot(e[1][0]-e[0][0],e[1][1]-e[0][1]))),s=e.filter((a,c)=>c%n===0||c===e.length-1);return s.slice(1).map((a,c)=>{const h=s[c],i=Math.hypot(a[0]-h[0],a[1]-h[1]),u=(a[0]-h[0])/i*.15,m=(a[1]-h[1])/i*.15,w=c===0?0:1,d=c===s.length-2?0:1;return{from:[h[0]-u*w,h[1]-m*w],to:[a[0]+u*d,a[1]+m*d],height:o,depth:t}})}),gc={sides:[{id:"middle-pool-north-front-patios",name:"Middle pool · front patios of the north row",confidence:"estimated",front:[[-138.19,80.85],[-127.16,74.08]],evidence:["IMG_2193.jpg","IMG_2194.jpg","IMG_2341.jpg","IMG_2505.jpg","IMG_2679.jpg"],trust:"Photographed: tiled patios against the houses with tables, chairs and parasols, a tall hedge between neighbours, lawn in front, two feathery trees just behind the hedge, and a low curving white wall under that hedge. Estimated: patio depth, where each piece stands and the line of the wall (about 1 m), from the photos and the aerial. The floor is drawn level with the doors; the laser survey has this ground 0.3-0.6 m higher.",level:.02,patios:[],lawns:[],walls:[],hedges:[{from:[.5,.5],to:[.5,2.6],height:1.3,depth:.6},{from:[6.1,.5],to:[6.1,3],height:1.5,depth:.75}],trees:[{at:[6.6,4.9],height:6.2,crown:3.4,lean:[.05,-.15]},{at:[8.6,5.7],height:6.6,crown:3.6,lean:[-.1,.5]}],furniture:[{kind:"table",at:[3.3,1.55],turn:.1,chairs:4,wood:!0},{kind:"parasol",at:[3.3,1.55],color:"white"},{kind:"parasol",at:[5.2,.7],color:"white",closed:!0},{kind:"table",at:[8.9,1.6],turn:-.15,chairs:4,wood:!0},{kind:"parasol",at:[8.9,1.6],color:"dark"},{kind:"recliner",at:[10.9,4.3],turn:1.2}]},{id:"middle-pool-west-front-patios",name:"Middle pool · front patios of the west row",confidence:"estimated",front:[[-139.37,101.67],[-146.12,90.6]],evidence:["IMG_2245.jpg","IMG_2246.jpg","IMG_2247.jpg","IMG_2505.jpg","IMG_2679.jpg","IMG_2680.jpg"],trust:"Photographed: raised, stone-paved patios behind the planter, up to the arched doors, with cream and white parasols, a table and grey reclining chairs. Estimated: their edges and where each piece stands (about 1 m). The 0.5 m level is that of the side steps that lead up to them.",level:.515,patios:[{paving:"stone",ring:[[1,-.8],[12.95,-.8],[12.95,0],[17.4,0],[17.4,2.3],[11.8,2.3],[11.8,3.4],[9.8,3.4],[9.5,5.4],[1.1,4.4],[1,3]]}],lawns:[],walls:[],hedges:[{from:[7.6,.5],to:[7.6,3],height:1.2,depth:.6},{from:[12.2,2.75],to:[17.2,2.75],height:.75,depth:.7}],trees:[],furniture:[{kind:"table",at:[5.4,2.4],turn:.2,chairs:4,wood:!0},{kind:"parasol",at:[5.4,2.4],color:"cream"},{kind:"parasol",at:[8.7,1.2],color:"white",closed:!0},{kind:"recliner",at:[2,3.2],turn:1.35},{kind:"recliner",at:[3.5,3.5],turn:1.75}]},{id:"middle-pool-east-front-patio",name:"Middle pool · front patio beside the east gate",confidence:"estimated",front:[[-113.25,84.44],[-108.69,92.14]],evidence:["IMG_2193.jpg","IMG_2194.jpg","IMG_2195.jpg","/map/ground.jpg"],trust:"Photographed: a clipped hedge in front of the house behind the pool-side one, a dark leaning feathery tree beside the gate, a thick pollarded tree at the south end, and a white meter box with a tiled top at the end of the hedge. An Apple 3D map view (sent by Dave, 26 December 2026) shows terracotta paving against the house, an orange canopy at its south end and lawn outside it. Estimated: their exact places (about 1 m; the pollarded tree about 0.5 m, from the December 2020 upstairs view). Inferred: the paving edges and the table under the canopy.",level:.02,patios:[{paving:"terracotta",ring:[[.3,-.4],[8.6,-.4],[8.6,2.9],[.3,2.9]]}],lawns:[[[.3,2.9],[8.6,2.9],[8.6,4.2],[6.5,6.2],[5.7,7],[.4,4.5]]],walls:[],hedges:[{from:[.5,3.2],to:[6.6,3.2],height:1.15,depth:.6}],trees:[{at:[.6,2.35],height:6.4,crown:3.3,lean:[-.55,.1]},{at:[7.1,8.65],height:4.6,crown:2.6,lean:[0,0],pollard:!0}],furniture:[{kind:"table",at:[7.2,1.5],turn:.1,chairs:4,wood:!0},{kind:"parasol",at:[7.2,1.5],color:"orange"},{kind:"meter-box",at:[-.9,5.35],turn:.15}]},{id:"middle-pool-south-front-gardens",name:"Middle pool · front patios of the south row",confidence:"photographed",front:[[-124.08,106.29],[-105.42,95.2]],evidence:["reference/photos/02-pool-from-upper-floor-2020-12.png","IMG_2193.jpg","IMG_2194.jpg"],trust:"Read off the December 2020 view from an upper window across the pool, through its solved camera (pool edge and house corners fit to a few tenths of a metre): a pale slab with a striped mat, a terracotta patio with a covered barbecue, a grey stone patio with a covered table, then terracotta again, with shrubs and a small pollarded tree between them, a big clipped shrub by the lane gate, two low garden lights, a strip of lawn and the stone path. Inferred: the last patio east of 16.5 m, which is out of the picture. The barbecue and covers are as in 2020.",level:.02,mirror:!0,patios:[{paving:"stone",ring:[[1.5,-.2],[3.8,-.2],[3.75,2.5],[2.5,2.75],[1.5,2.3]]},{paving:"terracotta",ring:[[4.8,-.2],[8.6,-.2],[8.5,2.4],[4.8,2.4]]},{paving:"stone",ring:[[9.6,-.2],[13.4,-.2],[13.1,2.4],[12.6,2.9],[10,2.75]]},{paving:"terracotta",ring:[[14.5,-.2],[21.4,-.2],[21.4,3.2],[14.6,3.2]]}],lawns:[[[-.4,-.2],[21.4,-.2],[21.4,4.4],[15.2,4.8],[11,4.55],[6,4.5],[-.4,4.4]],[[-1.4,5.4],[3.4,5.4],[7.5,5.2],[7.5,6.4],[3.6,7.4],[-1.4,7.6]],[[9.5,4.3],[21.4,4.3],[17.6,6.2],[14.8,10],[12.4,8.6],[10.5,5.6]]],path:[[-127.5,102.05],[-125.27,100.65],[-123.6,99.12],[-121.3,97.75],[-119.5,96.9],[-118,95.65],[-117.75,94.3]],pathWidth:1.05,walls:[],hedges:[{from:[.35,3.3],to:[2,3.55],height:1.2,depth:1.4}],shrubs:[{at:[4.3,.75],radius:.52,height:1.75},{at:[9.1,1.2],radius:.5,height:1.6},{at:[11.3,.4],radius:.36,height:1.35},{at:[.7,.55],radius:.42,height:1.7}],trees:[{at:[9.08,2.25],height:3,crown:1.5,lean:[0,0],pollard:!0}],furniture:[{kind:"mat",at:[2.7,.75],turn:.12},{kind:"covered",at:[6.75,1.4],size:[1.15,.8,.95],color:"green"},{kind:"covered",at:[10.35,1.35],size:[1.25,.95,.76],color:"grey"},{kind:"light",at:[3,3.35]},{kind:"light",at:[9.9,3.8]}]}]};function wc(e){const[[o,t],[n,s]]=e.front,a=Math.hypot(n-o,s-t),c=(n-o)/a,h=(s-t)/a,i="mirror"in e&&e.mirror?-1:1;return([u,m])=>[o+c*u-h*m*i,t+h*u+c*m*i]}const Pd=[...Sd,...gc.sides.flatMap(e=>{const o=wc(e);return e.hedges.map(t=>({from:o(t.from),to:o(t.to),height:t.height+e.level,depth:t.depth}))})],Id=gc.sides.flatMap(e=>{const o=wc(e);return e.trees.map(t=>({...t,at:o(t.at)}))}),Ad=gc.sides.flatMap(e=>{const o=wc(e);return"shrubs"in e?e.shrubs.map(t=>({...t,at:o(t.at)})):[]});function _d(e){const o=new oo;o.name="MP1-patios";const t=new I0,n=new I0,s=new I0,a=new I0,c=new I0,h=new I0,i=new I0,u=new I0;for(const[x,...v]of wd)s.horizontal(x,.012,!0,void 0,v);s.horizontal(xd,.012),t.horizontal(bd,.022);for(const[x,...v]of gd)n.horizontal(x,.022,!0,void 0,v);a.horizontal(Qo.ring,Qo.level),Qo.ring.forEach(([x,v],M)=>{const[z,k]=Qo.ring[(M+1)%Qo.ring.length],p=Qo.level;c.quad([x,0,v],[x,p,v],[z,p,k],[z,0,k]),c.quad([z,0,k],[z,p,k],[x,p,v],[x,0,v])});const m=Qo.wall,w=L1(m,Qo.wallThickness),d=L1(m,-Qo.wallThickness),r=w[2][1]<d[2][1]?w:d;Ns(c,m.map((x,v)=>({left:r===w?r[v]:x,right:r===w?x:r[v],base:0,top:Qo.wallHeight})));for(const x of gc.sides){const v=wc(x),M=x.level;for(const z of x.patios){const k=z.ring.map(v);(z.paving==="stone"?n:t).horizontal(k,M),M>.1&&k.forEach(([p,y],S)=>{const[P,T]=k[(S+1)%k.length];c.quad([p,0,y],[p,M,y],[P,M,T],[P,0,T]),c.quad([P,0,T],[P,M,T],[p,M,y],[p,0,y])})}for(const z of x.lawns)s.horizontal(z.map(v),M-.008);"path"in x&&n.horizontal(s2(n2(x.path),x.pathWidth/2),M+.004);for(const z of x.walls){const k=z.points.map(v),p=z.thickness/2;Ns(c,k.map(([y,S],P)=>{const[T,E]=k[Math.max(0,P-1)],[A,_]=k[Math.min(k.length-1,P+1)],G=Math.hypot(A-T,_-E),q=-(_-E)/G*p,R=(A-T)/G*p;return{left:[y-q,S-R],right:[y+q,S+R],base:0,top:z.height}}))}for(const z of x.furniture){const[k,p]=v(z.at),[y,S]=v([z.at[0]+1,z.at[1]]);f(z,k,M,p,Math.atan2(S-p,y-k)+(z.turn??0))}}function f(x,v,M,z,k){const p=Math.cos(k),y=Math.sin(k),S=(E,A)=>[v+p*E-y*A,z+y*E+p*A],P=(E,A,_)=>{const[G,q]=S(E,A);return new et(G,M+_,q)},T=(E,A,_,G,q,R,D,j=0)=>E.obox(...S(A,_),Math.cos(k+j),Math.sin(k+j),G,q,M+R,M+D);if(x.kind==="table"){T(u,0,0,1.3,.8,.71,.745);for(const A of[-.57,.57])for(const _ of[-.33,.33])T(i,A,_,.05,.05,0,.71);[[-.32,-.72,0],[.32,-.72,0],[-.32,.72,Math.PI],[.32,.72,Math.PI]].slice(0,x.chairs).forEach(([A,_,G])=>{const q=Math.cos(G);T(u,A,_,.45,.42,.42,.45);for(const R of[-.21,.21])T(i,A+R,_+.19*q,.035,.035,0,.42),T(i,A+R,_-.2*q,.035,.035,0,.88),T(i,A+R,_,.045,.42,.62,.65);for(const R of[.58,.7,.8])T(u,A,_-.2*q,.4,.022,R,R+.075)})}else if(x.kind==="recliner"){h.seed=.3;const E=[[-.75,1.08],[-.28,.44],[.24,.42],[.72,.28]];for(let A=1;A<E.length;A++){const[_,G]=E[A-1],[q,R]=E[A],D=[P(_,-.24,G),P(_,.24,G),P(q,.24,R),P(q,-.24,R)].map(j=>[j.x,j.y,j.z]);h.quad(D[0],D[1],D[2],D[3]),h.quad(D[3],D[2],D[1],D[0]);for(const j of[-.26,.26])qt(i,P(_,j,G),P(q,j,R),.014)}for(const A of[-.28,.28])qt(i,P(-.42,A,.01),P(.3,A,.62),.014),qt(i,P(.4,A,.01),P(-.4,A,.62),.014),qt(i,P(-.42,A,.63),P(.32,A,.63),.02)}else if(x.kind==="covered"){const[E,A,_]=x.size,G=h;G.seed=x.color==="green"?2:.3;const q=(j,W)=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([C,B])=>{const O=P(C*E*j/2,B*A*j/2,W);return[O.x,O.y,O.z]}),R=[q(.97,.02),q(1.03,_*.45),q(1,_-.04),q(.9,_)],D=j=>{G.quad(j[0],j[1],j[2],j[3]),G.quad(j[3],j[2],j[1],j[0])};for(let j=1;j<R.length;j++)for(let W=0;W<4;W++)D([R[j-1][W],R[j-1][(W+1)%4],R[j][(W+1)%4],R[j][W]]);D(R[3])}else if(x.kind==="mat")for(let E=0;E<12;E++)h.seed=E%2?1:0,T(h,-.55+E*.1,0,.1,.85,.004,.016);else if(x.kind==="light")T(i,0,0,.11,.11,0,.3),T(c,0,0,.13,.13,.3,.44),T(i,0,0,.17,.17,.44,.475);else if(x.kind==="meter-box")T(c,0,0,.95,.42,0,.98),T(t,0,0,1.05,.52,.98,1.03),T(i,0,.215,.4,.012,.5,.72);else if(x.kind==="parasol"){h.seed=x.color==="orange"?3:x.color==="dark"?0:x.color==="cream"?.7:1;const E=8,A=2.62;T(i,0,0,.42,.42,0,.07),qt(u,P(0,0,.05),P(0,0,A+.06),.021);const _=(q,R)=>Array.from({length:E+1},(D,j)=>{const W=P(Math.cos(j*2*Math.PI/E)*q,Math.sin(j*2*Math.PI/E)*q,R);return[W.x,W.y,W.z]}),G=x.closed?[_(.03,A),_(.1,2.2),_(.14,1.45),_(.07,1.3)]:[_(.03,A),_(1.4,2.12),_(1.4,1.98)];for(let q=1;q<G.length;q++)for(let R=0;R<E;R++){const[D,j,W,C]=[G[q-1][R],G[q-1][R+1],G[q][R+1],G[q][R]];h.quad(D,j,W,C),h.quad(C,W,j,D)}if(!x.closed)for(let q=0;q<E;q++){const[R,D,j]=G[1][q];qt(u,P(0,0,1.95),new et(R,D-.02,j).lerp(P(0,0,A-.04),.45),.009)}}}const l=P0({key:"patio-stone",surface:`${Dr}
PS pilotSurface(vec3 wp,vec2 uv,vec3 wn){
  PS s=newPS();
  float r,h;
  s.albedo=brokenStone(wp.xz,pfwidth(wp.xz),r,h);
  s.rough=r; s.height=h;
  return s;
}`}),b=P0({key:"patio-cloth",translucency:!0,surface:`
PS pilotSurface(vec3 wp,vec2 uv,vec3 wn){
  PS s=newPS();
  float weave=vnoise(wp*160.);
  vec3 pale=mix(vec3(.60,.52,.38),vec3(.80,.79,.75),smoothstep(.7,1.,vPSeed));
  s.albedo=mix(vec3(.075,.08,.09),mix(vec3(.24,.24,.24),pale,smoothstep(.3,.7,vPSeed)),smoothstep(0.,.3,vPSeed))*(.92+.1*weave);
  if(vPSeed>1.5) s.albedo=(vPSeed>2.5 ? vec3(.62,.19,.05) : vec3(.05,.13,.08))*(.92+.1*weave);
  s.trans=.25*smoothstep(.3,.7,vPSeed)*(1.-step(1.5,vPSeed)*step(vPSeed,2.5)); s.rough=.9;
  return s;
}`}),g=(x,v,M,z=!0)=>{if(!v.idx.length)return;const k=new B0(v.build(),M);k.name="MP1-patio-"+x,k.castShadow=z,k.receiveShadow=!0,o.add(k)};return g("tiles",t,e.terracotta,!1),g("stone",n,l,!1),g("lawns",s,e.lawn,!1),g("walls",c,e.painted),g("soil",a,Vr(),!1),g("cloth",h,b),g("frames",i,e.lounger),g("wood",u,e.timber),o}const Gd="6265801UF1366N_part5",Td=.515,Ed=.17,Dd=[{id:"south-house",corners:[54,52],from:.35,top:7.5,openings:[{kind:"shutters",opening:[2.02,2.92,4.63,5.72],sag:.12,leaves:2,ajar:!0},{kind:"shutters",opening:[1.55,3.4,.515,2.93],sag:.2,leaves:4,ajar:!0}],panels:[{u:[1.1,3.87],y:[.515,4.52],out:.12,bands:[3.5,4,4.12,4.52]}],windowHood:{u:[1.93,3.03],y:[4.6,6],cornice:6.25,top:6.52},awning:{u:[1.15,3.82],y:3.4,drop:.36,out:.42},lanterns:[[3.63,2.25]]},{id:"twin-windows",corners:[51,50],top:7.15,openings:[{kind:"shutters",opening:[1.1,1.93,4.58,5.75],sag:.16,leaves:2},{kind:"shutters",opening:[2.22,3.07,4.58,5.75],sag:.16,leaves:2},{kind:"shutters",opening:[1.24,3.02,.515,2.95],sag:.2,leaves:4}],column:{u:2.075,y:[4.58,5.55]},sill:{u:[1.05,3.12],y:4.58},doorHoods:[{u:[.97,3.28],y:3.12,rise:.16}],lanterns:[[3.72,2.35]]},{id:"balcony-house",corners:[49,48],top:6.75,flat:!1,openings:[{kind:"shutters",opening:[.62,1.3,3.36,5.52],sag:.14,leaves:2},{kind:"shutters",opening:[1.72,2.4,3.36,5.52],sag:.14,leaves:2},{kind:"shutters",opening:[2.85,3.55,3.36,5.52],sag:.14,leaves:2},{kind:"shutters",opening:[.72,1.6,.515,2.85],sag:.16,leaves:2},{kind:"shutters",opening:[2.5,3.35,.515,2.85],sag:.16,leaves:2}]},{id:"french-window",corners:[47,46],top:7.15,openings:[{kind:"shutters",opening:[1.66,2.36,3.36,5.38],sag:.14,leaves:2},{kind:"shutters",opening:[1.05,2.72,.515,2.8],sag:.18,leaves:4}],railings:[{u:[1.58,2.52],y:[3.32,4.15],out:.26}],doorHoods:[{u:[.85,2.95],y:2.97,rise:.15}],lanterns:[[.5,2.4]]},{id:"return",corners:[45,46],top:7.12,openings:[{kind:"window",opening:[2.6,2.94,4.76,5.38],sag:.07},{kind:"window",opening:[3.92,4.26,4.68,5.28],sag:.07},{kind:"shutters",opening:[.65,1.4,3.42,5.5],sag:.16,leaves:2}],railings:[{u:[.55,1.5],y:[3.38,4.2],out:.24}],cornice:{u:[0,2.05],y:6.35,out:.12},trust:"The two small windows are measured in IMG_2679. The end part with a cornice and a tall shuttered window is seen only in IMG_2680, partly behind a tree: its sizes are estimated."}],qd=[{corners:[52,51],top:7.5},{corners:[50,49],top:7.15},{corners:[48,47],top:7.15}],jd={u:[.35,1.85],top:7.5,over:{y:6}},Rd={corners:[50,47],u:[-.06,3.5],out:.72,deck:[3.18,3.34],rail:4.2,beam:5.5,posts:[0,1.1,2.22,3.38],braces:[.2,1.72,3.25],braceFoot:2.45,roof:{u:[-.38,3.72],eave:[.98,5.68],ridge:6.75}},Wd=[{id:"over the twin windows' door",corners:[51,50],path:[[.42,.5],[.5,2.4],[.8,3.7],[1.7,4.15],[2.9,3.62]],leaves:700,spread:.22,pink:.3},{id:"beside the balcony",corners:[51,50],path:[[4.1,.5],[4,1.9],[3.75,2.9],[3.9,3.9]],leaves:1100,spread:.32,pink:0},{id:"bougainvillea by the french window",corners:[47,46],path:[[.86,.5],[.72,1.9],[.3,2.5],[.42,3.6],[.7,4.6]],leaves:2600,spread:.36,pink:0},{id:"its flowering top",corners:[47,46],path:[[.55,4.3],[.4,5.1],[1,5.55]],leaves:900,spread:.32,pink:.75},{id:"climber in the corner",corners:[47,46],path:[[3.5,.5],[3.55,1.6],[3.6,2.7],[3.55,3.75]],leaves:15e3,spread:1.05,pink:.04},{id:"climber along the return",corners:[45,46],path:[[4.7,1],[4.3,2],[3.6,1.7],[2.7,1.9],[1.9,2.5]],leaves:8e3,spread:.6,pink:.05}],kn={building:Gd,patio:Td,recess:Ed,fronts:Dd,steps:qd,corner:jd,balcony:Rd,vines:Wd},Cd=kn.fronts,Ld=wa.find(e=>e.id===kn.building).ring,oc=e=>Ld[e];function Fa([e,o]){const[t,n]=oc(e),[s,a]=oc(o),c=Math.hypot(s-t,a-n),h=(s-t)/c,i=(a-n)/c,u=e<o?1:-1;return{len:c,at:(m,w,d)=>[t+h*m+i*u*d,w,n+i*m-h*u*d]}}const P1=(e,o,t)=>{const[n,s]=oc(o),[a,c]=oc(t),h=(a-n)**2+(c-s)**2,i=((e[0]-n)*(a-n)+(e[1]-s)*(c-s))/h;return i>-.02&&i<1.02&&Math.hypot(e[0]-n-i*(a-n),e[1]-s-i*(c-s))<.06},Fd=[...kn.fronts,...kn.steps].map(e=>e.corners),Nd=[[44,45],[53,55]];function $2(e,o){const t=n=>P1(e,n[0],n[1])&&P1(o,n[0],n[1]);return Fd.some(t)?"traced":Nd.some(t)||P1(e,54,52)&&!P1(o,54,52)&&Math.hypot(o[0]-e[0],o[1]-e[1])>3?"flat":void 0}const Bd=kn.vines.map(e=>{const o=Fa(e.corners),[t,,n]=o.at(0,0,0),[s,,a]=o.at(0,0,1);return{...e,path:e.path.map(([c,h])=>o.at(c,h,.06)),out:[s-t,a-n]}});function Vd([e,o,,t],n,s=0){const c=(e+o)/2,h=(o-e)/2;return Array.from({length:15},(i,u)=>{const m=1-2*u/14;return[c+(h-s)*m,t-s-n*m*m]})}function Ud(e){var k;const o=new oo;o.name="MP1-west-fronts";const t=new I0,n=new I0,s=new I0,a=new I0,c=new I0,h=new I0,i=new I0,u=new I0,m=new I0,w=(p,y,S,P,T,E,A,_)=>{const[G,,q]=y.at((S+P)/2,0,(T+E)/2),[R,,D]=y.at(0,0,0),[j,,W]=y.at(1,0,0);p.obox(G,q,j-R,W-D,P-S,Math.abs(E-T),A,_);const C=[[S,T],[P,T],[P,E],[S,E]].map(([U,$])=>y.at(U,A,$)),[B,O,,F]=C;(O[2]-B[2])*(F[0]-B[0])-(O[0]-B[0])*(F[2]-B[2])<0||C.reverse(),p.quad(C[0],C[1],C[2],C[3])},d=(p,y,S,P,T=[])=>{const E=[S,...T].flat(),A=D=>D.map(([j,W])=>new De(j,W)),_=y.at(0,0,0),G=y.at(0,0,1),q=[G[0]-_[0],0,G[2]-_[2]],R=E.map(([D,j])=>p.vertex(y.at(D,j,P),q,D,j));for(const[D,j,W]of us.triangulateShape(A(S),T.map(A))){const[C,B,O]=[D,j,W].map(V=>new et(...y.at(E[V][0],E[V][1],P))),F=B.sub(C).cross(O.sub(C)).dot(new et(...q))>0;p.tri(R[D],R[F?j:W],R[F?W:j])}},r=(p,y,S)=>{for(let P=1;P<y.length;P++)p.quad(y[P-1],y[P],S[P],S[P-1]),p.quad(S[P-1],S[P],y[P],y[P-1])},f=p=>{const[y,S,P]=p.opening;return[[y,P],[S,P],...Vd(p.opening,p.sag)]},l=(p,y,S)=>{const[P,T,E,A]=y.opening,_=(P+T)/2,G=(T-P)/2,q=j=>A-y.sag*((j-_)/G)**2;if(d(a,p,f(y),-S+.005),y.kind==="window"){for(const j of[P,T-.045])w(s,p,j,j+.045,-S,-S+.05,E,q(j+.02));w(s,p,P,T,-S,-S+.05,E,E+.05),w(s,p,P,T,-S,-S+.05,A-y.sag-.02,A-.01),w(i,p,P-.03,T+.03,-S,.03,E-.045,E);return}const R=y.leaves??2,D=(T-P)/R;for(let j=0;j<R;j++){if(y.ajar&&j>0&&j<R-1||y.ajar&&R===2&&j===0)continue;const W=P+j*D+.008,C=W+D-.016,B=-S+.02,O=.04,F=Math.min(q(W),q(C));for(const H of[W,C-.06])w(s,p,H,H+.06,B,B+O,E+.01,Math.min(q(H),q(H+.06)));const V=Array.from({length:7},(H,ct)=>W+(C-W)*ct/6);d(s,p,[[W,F-.1],[C,F-.1],...V.slice().reverse().map(H=>[H,q(H)])],B+O);const U=F-E,$=U>1.6?[.01,U*.42,U-.12]:[.01,U*.5,U-.12];for(const H of $)w(s,p,W,C,B,B+O,E+H,E+H+.08);for(let H=E+.12;H<F-.1;H+=.055)w(s,p,W+.05,C-.05,B+.004,B+O-.01,H,H+.037)}},b=(p,y,S,P)=>{const T=(E,A,_)=>Array.from({length:17},(G,q)=>{const R=2*q/16-1;return p.at((y[0]+y[1])/2+R*((y[1]-y[0])/2+_),S+E+P*(1-R*R),A)});for(const[E,A,_]of[[0,.07,.07],[.07,.13,.13],[.13,.17,.09]])r(n,T(E,_,_),T(A,_,_)),r(n,T(E,0,_),T(E,_,_)),r(n,T(A,0,_),T(A,_,_))},g=(p,y,S,P)=>{const T=(A,_,G)=>new et(...p.at(A,G,_));w(n,p,y[0],y[1],0,P+.03,S[0]-.09,S[0]),w(i,p,y[0]-.01,y[1]+.01,0,P+.04,S[0],S[0]+.02);for(const A of[S[0]+.08,S[1]]){qt(c,T(y[0],P,A),T(y[1],P,A),.011);for(const _ of y)qt(c,T(_,0,A),T(_,P,A),.011)}const E=Math.round((y[1]-y[0])/.1);for(let A=0;A<=E;A++){const _=y[0]+(y[1]-y[0])*A/E;qt(c,T(_,P,S[0]+.02),T(_,P,S[1]),.007)}},x=(p,y,S)=>{w(n,p,y-.055,y+.055,0,.03,S-.05,S+.42),w(m,p,y-.06,y+.06,.06,.18,S+.04,S+.28);for(const P of[-.065,.05])for(const T of[.055,.17])w(n,p,y+P,y+P+.015,T,T+.015,S+.02,S+.3);w(n,p,y-.08,y+.08,.03,.2,S+.28,S+.32),w(n,p,y-.045,y+.045,.07,.165,S+.32,S+.38),w(n,p,y-.075,y+.075,.03,.195,S,S+.035)};for(const p of Cd){const y=Fa(p.corners),S=p.from??0,P=(k=p.panels)==null?void 0:k[0],T=A=>P&&A.opening[3]<P.y[1]?P.out:0,E=p.openings.filter(A=>!T(A));if(t.seed=.4,d(t,y,[[S,-.02],[y.len,-.02],[y.len,p.top],[S,p.top]],0,E.map(f)),w(t,y,S,y.len,-.28,-.005,Math.max(5.6,...p.openings.map(A=>A.opening[3]+.04)),p.top-.001),P){const A=p.openings.filter(q=>T(q)>0),[_,G]=P.u;d(t,y,[[_,P.y[0]],[G,P.y[0]],[G,P.y[1]],[_,P.y[1]]],P.out,A.map(f)),r(t,[y.at(G,P.y[0],0),y.at(G,P.y[1],0),y.at(_,P.y[1],0),y.at(_,P.y[0],0)],[y.at(G,P.y[0],P.out),y.at(G,P.y[1],P.out),y.at(_,P.y[1],P.out),y.at(_,P.y[0],P.out)]);for(const q of P.bands)w(n,y,_,G+.05,0,P.out+.05,q,q+.05),w(n,y,_,G+.03,0,P.out+.025,q-.035,q)}for(const A of p.openings){const _=T(A),G=kn.recess,q=[...f(A),f(A)[0]],R=_?_-.012:G;r(t,q.map(([D,j])=>y.at(D,j,_)),q.map(([D,j])=>y.at(D,j,_-R))),l({len:y.len,at:(D,j,W)=>y.at(D,j,W+_)},A,R)}if(p.windowHood){const{u:[A,_],y:G,cornice:q,top:R}=p.windowHood,D=p.openings[0].opening;for(const[C,B]of[[A,D[0]-.03],[D[1]+.03,_]])w(n,y,C,B,0,.06,G[0],G[1]);w(n,y,A,_,0,.06,D[3]+.05,G[1]),w(n,y,A-.04,_+.04,0,.1,G[1],G[1]+.05),w(n,y,A-.03,_+.03,0,.05,G[1]+.05,q),w(n,y,A-.17,_+.17,0,.22,q,q+.05);const j=(C,B)=>y.at(C,q+.05,B),W=(C,B)=>y.at(C,R,B);r(n,[j(A-.13,0),j(A-.13,.18),j(_+.13,.18),j(_+.13,0)],[W(A,0),W(A,.05),W(_,.05),W(_,0)]),w(n,y,A-.02,_+.02,0,.08,R,R+.04)}if(p.awning){const{u:[A,_],y:G,drop:q,out:R}=p.awning,D=(P==null?void 0:P.out)??0;w(n,y,A,_,D,D+.12,G-.02,G+.08);const j=(C,B,O)=>y.at(C,O,B);r(u,[j(A,D+.04,G),j(_,D+.04,G)],[j(A,D+R,G-q*.5),j(_,D+R,G-q*.5)]);const W=Array.from({length:57},(C,B)=>A+(_-A)*B/56);r(u,W.map(C=>j(C,D+R,G-q*.5)),W.map((C,B)=>j(C,D+R,G-q*.82-.07*Math.abs(Math.sin(B*Math.PI/8)))))}if(p.column){const{u:A,y:[_,G]}=p.column,q=R=>new et(...y.at(A,R,.02));qt(n,q(_),q(G-.1),.085,.075,14);for(const[R,D]of[[0,.1],[G-_-.16,.095],[G-_-.08,.115]])qt(n,q(_+R),q(_+R+.05),D,D,14)}p.sill&&w(i,y,p.sill.u[0],p.sill.u[1],-.1,.05,p.sill.y-.05,p.sill.y);for(const A of p.doorHoods??[]){b(y,A.u,A.y,A.rise);const _=p.openings[p.openings.length-1].opening;for(const[G,q]of[[A.u[0]+.06,_[0]-.04],[_[1]+.04,A.u[1]-.06]])w(n,y,G,q,0,.045,kn.patio,A.y+.02)}for(const A of p.railings??[])g(y,A.u,A.y,A.out);if(p.cornice){const{u:[A,_],y:G,out:q}=p.cornice;for(const[R,D]of[[0,.06],[.06,.12],[.34,.08],[.4,.15]])w(n,y,A,_,0,q+D-.06,G+R,G+R+.06)}for(const[A,_]of p.lanterns??[])x({len:y.len,at:(G,q,R)=>y.at(G,q,R+((P==null?void 0:P.out)??0))},A,_)}for(const p of kn.steps){const y=Fa(p.corners);d(t,y,[[0,-.02],[y.len,-.02],[y.len,p.top],[0,p.top]],0);const S=p.corners[0]===50?[0,2.6]:p.corners[0]===48?[-1.9,y.len]:[0,1.2];w(t,y,S[0],S[1],-.26,-.002,5.6,p.top-.002)}{const{u:[p,y],top:S,over:P}=kn.corner,T=Fa([54,52]);w(t,T,p,y,-2.1,-.004,-.02,S-.002),w(t,T,p,y,-4.2,-2.1,P.y,S-.002)}{const p=kn.balcony,y=Fa(p.corners),[S,P]=p.u,T=(F,V,U)=>new et(...y.at(F,V,U)),E=-.68;w(n,y,S,P,E,p.out+.06,p.deck[0],p.deck[1]),w(n,y,S-.02,P+.02,.02,p.out+.1,p.deck[1]-.06,p.deck[1]-.005);for(const F of p.posts)w(s,y,F-.05,F+.05,p.out-.1,p.out,p.deck[1],p.beam),w(s,y,F-.18,F+.18,p.out-.095,p.out-.005,p.beam-.09,p.beam),w(s,y,F-.11,F+.11,p.out-.095,p.out-.005,p.beam-.17,p.beam-.09);w(s,y,S-.05,P+.05,p.out-.12,p.out+.02,p.beam,p.beam+.13),w(s,y,S,P,p.out-.09,p.out-.01,p.rail-.06,p.rail),w(s,y,S,P,p.out-.08,p.out-.02,p.deck[1]+.07,p.deck[1]+.12);for(let F=S+.13;F<P-.05;F+=.135)w(s,y,F-.02,F+.02,p.out-.07,p.out-.03,p.deck[1]+.1,p.rail-.04);for(const F of[S+.03,P-.03]){w(s,y,F-.03,F+.03,0,p.out-.05,p.rail-.06,p.rail),w(s,y,F-.05,F+.05,E,p.out,p.beam,p.beam+.13);for(let V=.1;V<p.out-.12;V+=.135)w(s,y,F-.02,F+.02,V,V+.04,p.deck[1],p.rail-.04)}for(const F of p.braces)qt(s,T(F,p.braceFoot,E+.03),T(F,p.deck[0]+.02,.1),.05,.05,6);const A=p.roof,[_,G]=A.u,[q,R]=A.eave,D=E-.02,j=Math.hypot(q-D,A.ridge-R),W=(F,V,U)=>y.at(F,U,V),C=.21,B=Math.round((G-_)/C),O=7;for(let F=0;F<B;F++){const V=_+(F+.5)*(G-_)/B;for(let U=0;U<O;U++){const $=U/O,H=(U+1.12)/O,ct=(rt,yt)=>T(V,R+(A.ridge-R)*rt+yt,q+(D-q)*rt);h.seed=(F*7+U*13)%17/17,qt(h,ct($,.05),ct(Math.min(1,H),.02),.088,.07,10)}}h.quadUV(W(_,q,R),W(G,q,R),W(G,D,A.ridge),W(_,D,A.ridge),[0,0],[G-_,0],[G-_,j],[0,j]),h.quadUV(W(G,q,R),W(_,q,R),W(_,D,A.ridge),W(G,D,A.ridge),[0,0],[G-_,0],[G-_,j],[0,j]),r(n,[W(_,q-.04,R-.03),W(G,q-.04,R-.03)],[W(_,E,p.beam+.1),W(G,E,p.beam+.1)]),w(n,y,_,G,q-.08,q-.02,R-.09,R);for(const F of[_,G])r(n,[W(F,q-.02,R-.09),W(F,D,R-.09)],[W(F,q-.02,R),W(F,D,A.ridge)]);qt(h,T(_,A.ridge+.03,D+.04),T(G,A.ridge+.03,D+.04),.1,.1,10)}const v=P0({key:"west-awning",translucency:!0,surface:`
PS pilotSurface(vec3 wp,vec2 uv,vec3 wn){
  PS s=newPS();
  s.albedo=vec3(.80,.76,.68)*(.95+.06*vnoise(wp*120.));
  s.trans=.2; s.rough=.9;
  return s;
}`});v.side=No;const M=P0({key:"west-tiles",surface:`
PS pilotSurface(vec3 wp,vec2 uv,vec3 wn){
  PS s=newPS();
  float patchy=vnoise(wp*7.), grain=vnoise(wp*60.);
  vec3 clay=mix(vec3(.62,.37,.16),vec3(.52,.23,.10),smoothstep(.35,.75,vPSeed));
  clay=mix(clay,vec3(.70,.50,.27),smoothstep(.8,.95,vPSeed));
  s.albedo=mix(clay,vec3(.27,.20,.13),.55*smoothstep(.55,.85,patchy))*(.88+.2*grain);
  s.rough=.92; s.height=grain*.002;
  return s;
}`}),z=(p,y,S,P=!0)=>{if(!y.idx.length)return;const T=new B0(y.build(),S);T.name="MP1-west-"+p,T.castShadow=P,T.receiveShadow=!0,o.add(T)};return z("walls",t,e.stucco),z("mouldings",n,e.painted),z("shutters",s,e.timber),z("glass",a,e.glass,!1),z("iron",c,e.ironBlack),z("tiles",h,M),z("sills",i,e.terracotta),z("awning",u,v),z("lanterns",m,e.glass,!1),o}const ji=new et,Ri=new et,Wi=new et;function hs(e,o,t,n){const s=(c,h)=>h.set(e.pos[c*3],e.pos[c*3+1],e.pos[c*3+2]),a=s(o,new et);s(t,ji).sub(a),s(n,Ri).sub(a),Wi.set(e.nor[o*3]+e.nor[t*3]+e.nor[n*3],e.nor[o*3+1]+e.nor[t*3+1]+e.nor[n*3+1],e.nor[o*3+2]+e.nor[t*3+2]+e.nor[n*3+2]),ji.cross(Ri).dot(Wi)<0?e.tri(o,n,t):e.tri(o,t,n)}function I1(e,[o,t],n,s,a=14,c=0,h=Math.PI*2){const i=e.vertexCount;let u=0;s.forEach(([w,d],r)=>{const[f,l]=s[Math.max(0,r-1)],[b,g]=s[Math.min(s.length-1,r+1)],x=Math.hypot(b-f,g-l)||1,v=(g-l)/x,M=-(b-f)/x;r&&(u+=Math.hypot(w-f,d-l));for(let z=0;z<=a;z++){const k=c+(h-c)*z/a;e.vertex([o+Math.cos(k)*w,n+d,t+Math.sin(k)*w],[Math.cos(k)*v,M,Math.sin(k)*v],(w||.01)*k,u)}});const m=a+1;for(let w=1;w<s.length;w++)for(let d=0;d<a;d++){const r=i+(w-1)*m+d,f=i+w*m+d;s[w-1][0]>0&&hs(e,r,r+1,f),s[w][0]>0&&hs(e,r+1,f+1,f)}}function Ci(e,o,t,n,s,a){const h=[0,1,2,3].map(r=>{const f=r*Math.PI/6;return[.03-Math.cos(f)*.03,s-.03+Math.sin(f)*.03]}),i=[[0,n],...h,...h.map(([r,f])=>[t-r,f]).reverse(),[t,n]],u=o.slice(1).map((r,f)=>{const l=o[f],b=Math.hypot(r[0]-l[0],r[1]-l[1]);return[(r[0]-l[0])/b,(r[1]-l[1])/b]}),m=([r,f])=>[-f*a,r*a];let w=0;const d=[];u.forEach((r,f)=>{const l=Math.hypot(o[f+1][0]-o[f][0],o[f+1][1]-o[f][1]),b=[f,f+1].map((g,x)=>{const v=x?u[f+1]:u[f-1],M=m(r),z=v?m(v):M,k=v&&r[0]*v[0]+r[1]*v[1]>.8,p=[M[0]+z[0],M[1]+z[1]],y=2/Math.max(p[0]**2+p[1]**2,.8),S=[p[0]*y,p[1]*y],P=Math.hypot(...p),T=k?[p[0]/P,p[1]/P]:M;return i.map(([E,A],_)=>{const[G,q]=i[Math.max(0,_-1)],[R,D]=i[Math.min(i.length-1,_+1)],j=Math.hypot(R-G,D-q),W=-(D-q)/j,C=(R-G)/j,B=[o[g][0]+S[0]*E,A,o[g][1]+S[1]*E];return{at:B,id:e.vertex(B,[T[0]*W,C,T[1]*W],w+x*l,A)}})});f||d.push(b[0].map(g=>g.at)),f===u.length-1&&d.push(b[1].map(g=>g.at));for(let g=1;g<i.length;g++){const[x,v,M,z]=[b[0][g-1].id,b[1][g-1].id,b[1][g].id,b[0][g].id];hs(e,x,v,M),hs(e,x,M,z)}w+=l}),d.forEach((r,f)=>{const l=f?u[u.length-1]:[-u[0][0],-u[0][1]],b=r.map(g=>e.vertex(g,[l[0],0,l[1]],0,g[1]));for(let g=1;g<b.length-1;g++)hs(e,b[0],b[g],b[g+1])})}function Hd(e,o,t,n){const s=o.reduce((w,d)=>w+d[0],0)/o.length,a=o.reduce((w,d)=>w+d[1],0)/o.length,c=[[0,t,0],[0,n-.04,0],[.012,n-.012,.7],[.04,n,1]],h=e.vertexCount;for(const[w,d,r]of c)o.forEach(([f,l],b)=>{const[g,x]=o[(b+o.length-1)%o.length],[v,M]=o[(b+1)%o.length];let z=M-x,k=-(v-g);const p=Math.hypot(z,k);z*(f-s)+k*(l-a)<0&&(z=-z,k=-k);const y=Math.sqrt(1-r*r);e.vertex([f-z/p*w,d,l-k/p*w],[z/p*y,r,k/p*y],b*.03,d)});const i=o.length;for(let w=1;w<c.length;w++)for(let d=0;d<i;d++){const r=(d+1)%i,f=h+(w-1)*i,l=h+w*i;hs(e,f+d,f+r,l+d),hs(e,f+r,l+r,l+d)}const u=e.vertex([s,n,a],[0,1,0],0,0),m=h+(c.length-1)*i;for(let w=0;w<i;w++)hs(e,u,m+w,m+(w+1)%i)}function Ye(e,o,t,n,s,a,c,h){e.obox(...nt(o,(t+n)/2,(s+a)/2),o.ax,o.az,n-t,a-s,c,h)}function cn(e,o,t,n,s,a=0){const c=t/2+a,h=o+n+a,i=(c*c+s*s)/(2*s),u=Math.asin(c/i);return[[e-c,o],...Array.from({length:15},(m,w)=>{const d=-u+2*u*w/14;return[e+Math.sin(d)*i,h-i+Math.cos(d)*i]}),[e+c,o]]}function Od(e,o,t,n,s){const a=t/2,c=(a*a+n*n)/(2*n),h=Math.asin(a/c),i=u=>Array.from({length:17},(m,w)=>{const d=-h+2*h*w/16;return[e+Math.sin(d)*u,o-c+Math.cos(d)*u]});return[...i(c),...i(c+s).reverse()]}function Bc(e,o,t,n,s,a,c,h){const u=[[s,s+.1],...h?[[h-.045,h+.045]]:[],[a-.06,a]];for(const[w,d]of[[t,t+.055],[n-.055,n]])Ye(e,o,w,d,c,c+.035,s,a);for(const[w,d]of u)Ye(e,o,t+.055,n-.055,c+.003,c+.035,w,d);const m=(w,d,r)=>{const[f,l]=nt(o,w,d);return[f,r,l]};for(let w=1;w<u.length;w++){const d=u[w-1][1],r=u[w][0],f=Math.round((r-d)/.046),l=(r-d)/f;for(let b=0;b<f;b++){const g=d+b*l,x=t+.055,v=n-.055;e.quad(m(v,c+.006,g),m(x,c+.006,g),m(x,c+.03,g+l*1.05),m(v,c+.03,g+l*1.05)),e.quad(m(v,c+.016,g-.011),m(x,c+.016,g-.011),m(x,c+.006,g),m(v,c+.006,g))}}}const $d=0,Li=1,Yd=2,Xd=3,Vc=4,Uc=5,Fi=6,j1=[];function Zd(e,o,t){return M2(e,o)?(j1.push({p:e,q:o,height:t}),!0):!1}function Hc(e,o,t,n){const s=c=>n*w0(o,...c)[1]-t-.02,a=[];for(let c=0;c<e.length;c++){const h=e[c],i=e[(c+1)%e.length],u=s(h),m=s(i);if(u>=0&&a.push(h),u*m<0){const w=u/(u-m);a.push([h[0]+(i[0]-h[0])*w,h[1]+(i[1]-h[1])*w])}}return a}function Kd(e){const o=new oo;o.name="NP1-gateway-patio";const t=new I0,n=new I0,s=new I0,a=new I0,c=new I0,h=new I0,i=new I0;n.horizontal(l1,.012);for(const g of[Ae,on])n.horizontal(g.outline,.008);n.horizontal(wl(Ae),to),s.horizontal(Hc(on.outline,tn,nn.width/2,-1),on.rise+.012);for(const g of b2(Ae)){const x=Ra(Ae),v=Ae.face.thickness,M=[...Xa(g,x*(v-.02)),...Xa(g,x*1.12).reverse()],z=Hc(M,tn,qn.across,1),k=Math.sign(w0(q1,...g[0])[1]);s.horizontal(Hc(z,q1,un.width/2,k),to+.012)}u(tn,nn.stair.risers,nn.stair.tread,nn.width,0),u(q1,un.risers,un.tread,un.width,.01);for(const g of[Ae,on])for(const x of Jd(g))g===Ae&&Math.hypot(x[0][0]-g.outline[1][0],x[0][1]-g.outline[1][1])<.001&&(x[0]=nt(tn,.025,qn.across)),Ci(t,x,g.face.thickness,-.03,Tc(g),Ra(g));{const{r:g,across:x,front:v,back:M}=qn,z=v+g,k=Tc(Ae),p=(P,T)=>nt(tn,P,x+T),y=t.vertexCount,S=Array.from({length:17},(P,T)=>p(z-g*Math.sin(T*Math.PI/16),-g*Math.cos(T*Math.PI/16)));Hd(t,[...S,p(M,g),p(M,-g)],-.03,k);for(let P=3*y;P<t.pos.length;P+=3){const T=w0(tn,t.pos[P],t.pos[P+2])[0];if(T>=z||t.pos[P+1]<0)continue;const E=Math.min(1,(z-T)/g),A=Math.sqrt(1-E*E);t.pos[P+1]-=g*(1-A);const _=new et(t.nor[P],t.nor[P+1],t.nor[P+2]),G=E/Math.max(A,.01);_.set(_.x-G*_.y*tn.ax,_.y,_.z-G*_.y*tn.az).normalize(),t.nor[P]=_.x,t.nor[P+1]=_.y,t.nor[P+2]=_.z}}{const g=rs,[x,v,M,z]=g.outline,k=g.face.thickness;Ci(t,[x,v],k,-.03,Tc(g),Ra(g));const p=Xa([x,v],Ra(g)*(k-.02)),y=g.rise+.012;s.horizontal([...p,M,z],y);for(const[S,P]of[[p[1],M],[M,z],[z,p[0]]])t.quad([S[0],-.03,S[1]],[P[0],-.03,P[1]],[P[0],y,P[1]],[S[0],y,S[1]])}Ae.edges.forEach((g,x)=>{if(g.kind!=="end"||g.open||x===un.edge)return;const{a:v,b:M,n:z}=Sr(Ae,x),k=Ae.face.thickness;t.obox((v[0]+M[0])/2+z[0]*k/2,(v[1]+M[1])/2+z[1]*k/2,(M[0]-v[0])/Math.hypot(M[0]-v[0],M[1]-v[1]),(M[1]-v[1])/Math.hypot(M[0]-v[0],M[1]-v[1]),Math.hypot(M[0]-v[0],M[1]-v[1]),k,-.03,to-.004)});for(const{p:g,q:x,height:v}of j1)Y1.some(M=>Zs(M,g)&&Zs(M,x))||go(t,V0(g,[x[0]-g[0],x[1]-g[1]]),0,.2,ms(0,Math.hypot(x[0]-g[0],x[1]-g[1])+.15,-.02,v));Y1.forEach(m);for(const g of hr)d(g);function u(g,x,v,M,z){const k=M/2-z,p=to/x,y=(x-1)*v,S=.055;for(let P=0;P<x;P++){const T=P*v,E=p*(P+1),A=P===x-1,_=g===tn&&P===0,G=A?y+.001:T+v+.02,q=Array.from({length:9},(D,j)=>[T-.022-.012*Math.sin(j*2.7+P*1.9)-(j%8?0:-.014),-k+2*k*j/8]);if(_){const D=[[G,-k],[.21,-k-.055],[.105,-k-.12]];for(let W=0;W<=6;W++){const C=Math.PI*W/12;D.push([.068-.085*Math.sin(C),-k-.065-.085*Math.cos(C)])}q.unshift(...D);const j=[...q,[G,k]].map(([W,C])=>nt(g,W+.012,C));for(let W=1;W<j.length;W++){const[C,B]=j[W-1],[O,F]=j[W];t.quad([C,-.03,B],[O,-.03,F],[O,E-S,F],[C,E-S,B])}n.horizontal([[.22,-k],[-.11,-k],[-.11,-k-.28],[.22,-k-.28]].map(([W,C])=>nt(g,W,C)),.014)}else Ye(t,g,T,A?y+.05:y,-k,k,P?p*P-.01:-.03,E-S);const R=[...q,[G,k],..._?[]:[[G,-k]]].map(([D,j])=>nt(g,D,j));n.horizontal(R,E),_&&n.horizontal(R,E-S,!1);for(let D=0;D<(_?q.length:q.length-1);D++){const[j,W]=[R[D],R[D+1]];n.quad([j[0],E-S,j[1]],[W[0],E-S,W[1]],[W[0],E,W[1]],[j[0],E,j[1]]),n.quad([W[0],E-S,W[1]],[j[0],E-S,j[1]],[j[0],E,j[1]],[W[0],E,W[1]])}}}function m(g,x){const{length:v,door:M}=g,{ax:z,az:k,cx:p,cz:y,ox:S,oz:P}=g.frame,T=V0([S-p*s1,P-y*s1],[z,k]),E=j1.find(H=>Zs(g,H.p)&&Zs(g,H.q)),A=Math.max(((E==null?void 0:E.height)??6)+1.45,7.4),_=.34,G=Math.min(0,...j1.filter(H=>Zs(g,H.p)&&Zs(g,H.q)).map(H=>w0(T,...H.p)[0])),q=to+3.88,R=g.windows.map(H=>({...H,height:1.36,rise:.17})),D=R.map(H=>cn(H.at,q,H.width,H.height,H.rise));let j=to,W=0;M&&(W=w0(T,...M.at)[0],j=to+(M.step??0),D.push(cn(W,j,M.width,M.height,M.rise))),go(t,T,0,_,ms(G,v,-.02,A),D),Ye(t,T,G,v,-.03,_+.02,A,A+.05);for(const H of R){const[ct,rt,yt]=[H.at-H.width/2,H.at+H.width/2,q+H.height-H.rise];go(a,T,.11,.16,cn(H.at,q,H.width,H.height,H.rise,.01));for(const[Tt,Wt]of[[ct,H.at-.004],[H.at+.004,rt]])Bc(a,T,Tt,Wt,q+.01,yt+.02,.07,q+.6);i.seed=Li,Ye(i,T,ct-.06,rt+.06,-.03,.1,q-.025,q)}if(R.length===2){const H=(R[0].at+R[1].at)/2,ct=nt(T,H,.015);I1(t,ct,q,[[.075,0],[.075,.05],[.058,.08],[.054,1],[.062,1.03],[.062,1.05]],14),Ye(t,T,H-.085,H+.085,-.075,.03,q+1.05,q+1.11)}if(!M)return;const C=R.length===1,B=C?-.12:0,O=M.lanterns.map(H=>W-H);if(C){const H=Math.min(...O)-.2,ct=Math.max(...O)+.2,rt=R[0];go(t,T,B,0,ms(H,ct,-.02,q-.1),[cn(W,j,M.width,M.height,M.rise)]);for(const[Wt,t0,mt]of[[-.1,-.03,.1],[-.16,-.1,.06],[-.2,-.16,.03],[-.62,-.56,.07],[-.68,-.62,.035]])go(t,T,B-mt,.004,ms(H-mt,ct+mt,q+Wt,q+t0));const yt=rt.width/2,Tt=q+rt.height;go(t,T,-.045,0,ms(rt.at-yt-.13,rt.at+yt+.13,q-.04,Tt+.52),[cn(rt.at,q,rt.width,rt.height,rt.rise)]);for(const[Wt,t0,mt]of[[.1,.15,.05],[.42,.47,.04],[.47,.52,.08],[.52,.57,.12]])go(t,T,-.045-mt,.004,ms(rt.at-yt-.13-mt,rt.at+yt+.13+mt,Tt+Wt,Tt+t0))}M.surround&&go(t,T,-.04,0,cn(W,to,M.width,M.height,M.rise,M.surround),[cn(W,j,M.width,M.height,M.rise)]),M.hood&&[[.05,0],[.09,.05],[.13,.1]].forEach(([H,ct],rt)=>go(t,T,-.04-H,0,Od(W,j+M.height+(M.surround??0)+.1+ct,M.hood+rt*.05,M.rise,rt===2?.045:.052)));const F=W-M.width/2,V=W+M.width/2,U=j+M.height-M.rise,$=.2;if(M.leaves==="louvred"){go(a,T,$,$+.05,cn(W,j,M.width,M.height,M.rise,.01));for(let H=0;H<4;H++)Bc(a,T,F+M.width*H/4+.003,F+M.width*(H+1)/4-.003,j+.015,U+.02,$-.04,j+.96);Ye(a,T,F,V,$-.045,$,U+.02,U+.06)}else{go(h,T,$+.06,$+.1,cn(W,j,M.width,M.height,M.rise,.01)),go(c,T,$,$+.055,cn(W,j,M.width,M.height,M.rise,.01),[ms(F+.08,V-.08,j+.005,U-.05)]);for(const[H,ct]of[[F+.08,W-.004],[W+.004,V-.08]]){for(const[rt,yt]of[[H,H+.085],[ct-.085,ct]])Ye(c,T,rt,yt,$+.012,$+.06,j+.02,U-.05);for(const[rt,yt]of[[j+.02,j+.3],[j+.95,j+1.01],[U-.14,U-.05]])Ye(c,T,H,ct,$+.016,$+.06,rt,yt)}i.seed=Uc;for(const H of[W-.05,W+.05])Ye(i,T,H-.012,H+.012,$-.03,$+.012,j+.98,j+1.1);for(const H of[-1,1]){const ct=nt(T,H<0?F+.045:V-.045,$-.02),rt=nt(T,H<0?F+.19:V-.19,B-.16),yt=V0(H<0?ct:rt,H<0?[rt[0]-ct[0],rt[1]-ct[1]]:[ct[0]-rt[0],ct[1]-rt[1]]),Tt=Math.hypot(rt[0]-ct[0],rt[1]-ct[1]),Wt=V0(nt(yt,Tt,0),[-yt.ax,-yt.az]);for(const t0 of[yt,Wt])Bc(c,t0,0,Tt,j+.015,U-.04,-.04,j+.86);Ye(c,yt,.01,Tt-.01,-.005,.005,j+.015,U-.04)}}if(M.step){const H=M.width/2+.08;Ye(t,T,W-H,W+H,-.34,.02,to-.01,j-.03),i.seed=$d,Ye(i,T,W-H-.01,W+H+.01,-.36,$+.05,j-.03,j+.006)}for(const H of O)w(T,H,C&&H>Math.min(...O)-.2?B:0,to+1.62);x===0&&I1(t,nt(T,v-.03,0),-.02,[[.045,0],[.045,4.3],[.03,4.36],[0,4.38]],10)}function w(g,x,v,M){const z=nt(g,x,v-.115);Ye(t,g,x-.03,x+.03,v-.08,v,M+.06,M+.12),Ye(t,g,x-.045,x+.045,v-.015,v,M-.12,M+.2),I1(t,z,M,[[0,-.33],[.022,-.31],[.012,-.275],[.045,-.23],[.085,-.19],[.085,-.17],[.072,-.165],[.072,.15],[.09,.16],[.09,.18],[.06,.235],[.02,.265],[.018,.3],[0,.31]],16),i.seed=Uc;for(let k=0;k<8;k++){const p=(k+.5)*Math.PI/4;i.obox(z[0]+Math.cos(p)*.0705,z[1]+Math.sin(p)*.0705,-Math.sin(p),Math.cos(p),.024,.008,M-.12,M+.1)}}function d(g){const x=V0(g.at,z2(g.turn??0)),v=to,M=(k,p,y)=>{const[S,P]=nt(x,k,p);return new et(S,v+y,P)},z=(k,p,y,S)=>{const[P,T,E,A]=[k,p,y,S].map(_=>[_.x,_.y,_.z]);i.quad(P,T,E,A),i.quad(A,E,T,P)};if(g.kind==="dining-set"){const k=ia.length/2,p=ia.width/2;i.seed=Xd;for(let S=0;S<7;S++)Ye(i,x,-k,k,-p+ia.width*S/7+.004,-p+ia.width*(S+1)/7-.004,v+.715,v+.74);i.seed=Vc;for(const S of[-p+.09,p-.09])Ye(i,x,-k+.05,k-.05,S-.02,S+.02,v+.66,v+.714);for(const S of[-k+.08,k-.08]){Ye(i,x,S-.02,S+.02,-p+.09,p-.09,v+.66,v+.714);for(const P of[-p+.09,p-.09])Ye(i,x,S-.025,S+.025,P-.025,P+.025,v,v+.714)}const y=(g.seats??6)/2;for(const S of[-1,1])for(let P=0;P<y;P++){const T=(P-(y-1)/2)*.6,E=G=>S*(p+.06+G),A=.24,_=[[0,.43],[.4,.4],[.47,.5],[.56,.95]];for(let G=1;G<_.length;G++){const[q,R]=_[G-1],[D,j]=_[G];i.seed=Fi,z(M(T-A+.02,E(q),R),M(T+A-.02,E(q),R),M(T+A-.02,E(D),j),M(T-A+.02,E(D),j)),i.seed=Vc;for(const W of[-A,A])qt(i,M(T+W,E(q),R),M(T+W,E(D),j),.013)}i.seed=Vc,qt(i,M(T-A,E(.56),.95),M(T+A,E(.56),.95),.013);for(const G of[-A,A])qt(i,M(T+G,E(.02),0),M(T+G,E(.03),.64),.014),qt(i,M(T+G,E(.5),0),M(T+G,E(.4),.42),.014),qt(i,M(T+G,E(0),.64),M(T+G,E(.5),.66),.018)}}else if(g.kind==="wrapped-parasol"){i.seed=Yd,Ye(i,x,-.25,.25,-.25,.25,v,v+.09),Ye(i,x,-.21,.21,-.21,.21,v+.09,v+.14),i.seed=Fi;const k=[[.14,.15],[.3,.155],[.8,.165],[1.3,.15],[1.7,.135],[2.05,.115],[2.2,.095],[2.28,.065],[2.31,.004]],p=18,y=([S,P],T)=>Array.from({length:p+1},(E,A)=>{const _=A*2*Math.PI/p,G=P*(1+.1*Math.sin(_*5+T*.5)+.05*Math.sin(_*3-T));return M(Math.cos(_)*G,Math.sin(_)*G,S)});for(let S=1;S<k.length;S++){const P=y(k[S-1],S-1),T=y(k[S],S);for(let E=0;E<p;E++)z(P[E+1],P[E],T[E],T[E+1])}}else if(g.kind==="chiminea"){const k=g.at;i.seed=Li,I1(i,k,v,[[.05,.2],[.15,.22],[.215,.32],[.235,.43],[.21,.55],[.14,.64],[.09,.69],[.08,.76],[.085,.88],[.12,.93],[.125,.96],[.1,.965],[.07,.93],[.06,.8]],20),i.seed=Uc;for(let T=0;T<3;T++){const E=T*2*Math.PI/3+.4;qt(i,M(Math.cos(E)*.12,Math.sin(E)*.12,.25),M(Math.cos(E)*.24,Math.sin(E)*.24,0),.016)}const p=hr.find(T=>T.kind==="dining-set").at,y=Math.hypot(p[0]-k[0],p[1]-k[1]),S=[(p[0]-k[0])/y,(p[1]-k[1])/y],P=V0([k[0]+S[0]*.205,k[1]+S[1]*.205],[-S[1],S[0]]);go(i,P,-.03,.03,cn(0,v+.3,.2,.22,.09))}}const r=P0({key:"gateway-lime",surface:`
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
}`}),f=P0({key:"gateway-stone",surface:`${Dr}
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
}`}),l=P0({key:"gateway-pieces",surface:`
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
}`}),b=(g,x,v,M=!0)=>{if(!x.idx.length)return;const z=new B0(x.build(),v);z.name="NP1-"+g,z.castShadow=M,z.receiveShadow=!0,o.add(z)};return b("paving",n,f,!1),b("soil",s,e.soilMound,!1),b("white",t,r),b("shutters",a,e.timberDark),b("doors",c,e.timberDark),b("glass",h,e.glass,!1),b("pieces",i,l),o}const ms=(e,o,t,n)=>[[e,t],[o,t],[o,n],[e,n]],Zs=(e,o)=>{const[t,n]=w0(e.frame,...o);return Math.abs(n)<.05&&t>-.4&&t<e.length+.05};function Jd(e){const o=[],t=e.edges.map((c,h)=>c.kind==="face"&&!e.openings.some(i=>i.edge===h)),n=t.length,s=t.findIndex((c,h)=>c&&!t[(h+n-1)%n]);let a=!1;for(let c=0;c<n;c++){const h=(s+c)%n;if(!t[h]){a=!1;continue}const{a:i,b:u}=Sr(e,h);a||o.push([i]),o[o.length-1].push(u),a=!0}return o}const gr=.026,Y2=46,ss=Y2*gr/2;function Qd(e,o){const t=document.createElement("canvas");t.width=1536,t.height=192;const n=t.getContext("2d");n.fillStyle="#151814",n.fillRect(0,0,1536,192),n.fillStyle="#fff4db",n.textAlign="center",n.font="156px serif";const s=new r1(t);s.colorSpace=Tr;const a=J1(s,new S0(.95,.94,.89),"W1-letters"),c=[],h=[],i=[];let u=13.21,m=0;for(const r of"CALLE DE MIGUEL"){if(r===" "){u-=.09;continue}n.fillText(r,(m+.5)*116,149,88),o("ironBlack",u-.04,u+.04,.97,.991,1.976,2.15);for(const[l,b]of[[0,1],[1,1],[0,0],[1,0]])c.push(...ue(L0(u+(.5-l)*.079,.968,2.063+(b-.5)*.167))),h.push((m+l)*116/1536,b);const f=m*4;i.push(f,f+2,f+1,f+2,f+3,f+1),u-=.085,m++}const w=new Fo;w.setAttribute("position",new ye(c,3)),w.setAttribute("uv",new ye(h,2)),w.setAttribute("aSeed",new ye(new Array(c.length/3).fill(0),1)),w.setIndex(i),w.computeVertexNormals(),a.side=No;const d=new B0(w,a);d.name="W1-sign",d.receiveShadow=!0,e.add(d)}function tf(e,o,t,n){const s=t("ironBlack"),a=t("ironGreen");function c(u,m,w,d){const r=d/2;o("lanternPane",u-r*.82,u+r*.82,m-r*.82,m+r*.82,w,w+d*1.32);for(const l of[-1,1])for(const b of[-1,1]){const g=L0(u+l*r*.78,m+b*r*.78,w),x=L0(u+l*r,m+b*r,w+d*1.35);qt(s,g,x,.01),qt(s,x,L0(u,m,w+d*1.87),.018)}o("ironBlack",u-r*.86,u+r*.86,m-r*.86,m+r*.86,w-.014,w+.014),o("ironBlack",u-r*1.15,u+r*1.15,m-r*1.15,m+r*1.15,w+d*1.31,w+d*1.36);const f=(l,b,g)=>ue(L0(u+(l===0||l===3?-b:b),m+(l<2?-b:b),w+d*g));for(let l=0;l<4;l++){const b=(l+1)%4;s.quad(f(b,r*1.15,1.36),f(l,r*1.15,1.36),f(l,.018,1.86),f(b,.018,1.86))}qt(s,L0(u,m,w+d*1.72),L0(u,m,w+d*2.07),.035,.012)}function h(u,m,w,d,r){const f=u-w/2,l=u+w/2;o("painted",f-.055,l+.055,m-.19,m+.08,d-.19,d),o("terracotta",f-.05,l+.05,m-.205,m+.12,d,d+.032),o("painted",f-.07,l+.07,m-.18,m+.08,r,r+.085),o("painted",f-.105,l+.105,m-.21,m+.04,r+.085,r+.14);const b=Math.round(w/.109);for(let g=0;g<=b;g++){const x=f+g*w/b;o("ironGreen",x-.009,x+.009,m-.169,m-.15,d+.03,r)}for(const g of[d+.08,d+.48,d+.56,r-.55,r-.47,r-.04]){o("ironGreen",f-.012,l+.012,m-.178,m-.153,g,g+.021);for(const x of[f,l])o("ironGreen",x-.011,x+.011,m-.16,m+.06,g,g+.021)}}n.forEach(({s:u,face:m,width:w,sill:d,head:r},f)=>{if(f)for(const b of[-1,1]){const g=u+b*w*.25;o("timberBench",g-w*.245,g+w*.245,m+.077,m+.122,d,r);for(const x of[-1,1]){const v=g+x*(w*.25-.032);o("timberDark",v-.029,v+.029,m+.047,m+.079,d,r)}for(let x=d+.09;x<r-.05;x+=.055)o("timberDark",g-w*.25+.061,g+w*.25-.061,m+.064,m+.08,x,x+.043)}if(!f){o("timberBench",u-.405,u+.405,m+.092,m+.122,d,r),o("timber",u-.322,u+.322,m+.07,m+.092,d+.092,r-.1),o("timberBench",u-.295,u+.295,m+.062,m+.07,d+.123,r-.128);for(const g of[-1,1]){const x=u+g*.37;o("timberDark",x-.036,x+.036,m+.035,m+.1,d,r)}for(let g=0;g<48;g++){const x=u-.48+g*.02;o("painted",x,x+.02,m-.064,m+.014,d-.15-.045*Math.sin(Math.PI*(g%12)/12),d)}o("terracotta",u-.5,u+.5,m-.052,m+.119,d-.044,d+.011);for(const g of[-1,1]){const x=u+g*(w/2+.055);o("painted",x-.055,x+.055,m-.047,m+.02,d-.14,r+.043)}const b=[[u-ss,r]];for(let g=0;g<Y2;g++){const x=g*gr-ss,v=u+((g+1)*gr-ss),M=2.59+.122*Math.cos(5.1*x);b.push([u+x,M],[v,M]),o("painted",u+x,v,.804,1.32,M-.006,M+.065),o("coping",u+x,v,.846,.99,M-.043,M-.005)}b.push([u+ss,r]),go(t("stucco"),As,.985,1.26,b);return}o("stucco",u-w/2,u+w/2,m,m+.047,d,d+.49),o("stucco",u-w/2,u+w/2,m,m+.047,r-.23,r),o("terracotta",u-w/2,u+w/2,m-.02,m+.06,d+.49,d+.515),o("stucco",u-w/2-.035,u+w/2+.035,m-.148,m+.005,0,d-.19),o("painted",u-w/2-.05,u+w/2+.05,m-.175,m-.14,0,.756),h(u,m,w,d,r),o("timberDark",u-.48,u+.48,m-.011,m+.025,4.18,5.54),h(u,m,.96,4.18,5.54);const l=u+.99;o("ironBlack",l-.05,l+.05,m-.045,m+.02,2.42,2.86),qt(s,L0(l,m,2.56),L0(l,m-.45,2.56),.017);for(let b=0;b<22;b++){const g=x=>L0(l,m-.22+.17*Math.cos(x),2.44+.12*Math.sin(x));qt(s,g(b*.237),g((b+1)*.237),.008)}for(const b of[.093,.303]){const g=x=>L0(l,m-b+.072*Math.cos(x)*(1-x/10),2.485+.067*Math.sin(x)*(1-x/10));for(let x=0;x<20;x++)qt(s,g(.3*x),g(.3*(x+1)),.006)}c(l,m-.44,2.565,.225)}),Qd(e,o);for(const[u,m,w]of[[15.42,19.72,1.13],[19.72,25.65,.97]]){o("painted",u,m,w-.032,w,3.52,3.6),o("stucco",u,m,w-.12,1.93,6.23,6.36),o("coping",u,m,w-.19,w-.12,6.29,6.36);const d=Math.ceil((m-u)/.166);for(let r=0;r<d;r++){const f=u+(r+.5)*(m-u)/d;qt(t("roof"),L0(f,w-.2,6.39),L0(f,1.95,6.54),.083,.071,10)}}qt(t("painted"),L0(19.63,1.046,.59),L0(19.63,1.046,6.28),.044);for(const u of[.84,3.48,5.92])o("ironGreen",19.6,19.66,1.05,1.15,u,u+.029),qt(a,L0(19.63,1.046,u),L0(19.63,1.046,u+.029),.05,.05,10);for(let u=0;u<30;u++){const m=-1.93+u*.031,w=2.02+.14*Math.sin(u*Math.PI/30);o("stucco",8.84,9.16,m,m+.031,1.97,w),o("painted",8.8,9.2,m,m+.031,w-.01,w+.042)}o("painted",9.15,9.39,-1.66,-1.3,1.27,1.73),o("ironGreen",9.16,9.395,-1.665,-1.295,1.73,1.86),o("ironBlack",9.395,9.4,-1.625,-1.335,1.738,1.811),o("ironGreen",9.16,9.44,-1.68,-1.28,1.856,1.89),qt(a,L0(9.58,-1.88,1.05),L0(9.58,-1.88,3.58),.057,.034,10),qt(a,L0(9.58,-1.88,1.05),L0(9.58,-1.88,1.37),.14,.07,10),c(9.58,-1.88,3.57,.29);for(let u=0;u<=30;u++){const m=-.905+u*.0314;o("steel",10.046,10.152,m,m+.006,.577,.581)}for(let u=0;u<3;u++)for(let m=0;m<2;m++)o("ironBlack",10.11+u*.06,10.14+u*.06,-1.26+.11*m,-1.17+.11*m,.578,.581);function i(u,m,w,d,r,f){const l=(x,v)=>ue(L0(x,v,na(x)+f)),b=[l(m,d),l(m,r),l(w,r),l(w,d)];t(u).quad(b[0],b[1],b[2],b[3]);const g=f<=.005?f+.001:f-.0049;for(let x=0;x<4;x++){const v=b[x],M=b[(x+1)%4];t(u).quad([v[0],v[1]-g,v[2]],[M[0],M[1]-g,M[2]],M,v)}}i("ironBlack",8.51,8.89,-.514,-.124,.003),i("pot",8.52,8.88,-.503,-.137,.005);for(let u=0;u<19;u++)i("terracotta",8.535+.018*u,8.539+.018*u,-.49,-.15,.006);i("ironBlack",8.69,8.71,-.33,-.31,.008);for(const[u,m,w,d]of[[13.35,.36,.41,.41],[28.24,.36,.308,.51],[28.6,.36,.308,.51],[29.14,.36,.19,.36]]){const r=m-d/2,f=m+d/2,l=u-w/2,b=u+w/2;if(i("ironBlack",l,b,r,f,.003),i(u<15?"coping":"ironGreen",l+.012,b-.012,r+.012,f-.012,.005),u>15){for(let g=r+.025;g<f-.018;g+=.016)i("ironBlack",l+.018,b-.018,g,g+.005,.0065);if(u<29)for(let g=l+.025;g<b-.018;g+=.022)i("ironBlack",g,g+.004,r+.018,f-.018,.0075);for(const g of[-.019,.019])i("ironBlack",u-.01,u+.01,m+g-.015,m+g+.015,.009)}else i("ironBlack",u-.013,u+.013,m-.011,m+.011,.007)}}const Ni=[{s:14.25,face:.99,width:.84,sill:1.42,head:2.46},{s:17.48,face:1.13,width:1.33,sill:1.13,head:2.86},{s:22.83,face:.97,width:1.18,sill:1.13,head:2.86}];function ef(e,o){const t=new oo;t.name="W1";const n=new Map;function s(f){return n.has(f)||n.set(f,new I0),n.get(f)}const a=(f,l,b)=>{const[g,x]=f===lc?qr(l):ae(f,l);return[g,b,x]},c=(f,l,b,g,x,v,M)=>{if(f==="coping"){mo(s(f),[a(l,g,M),a(l,x,M),a(b,x,M),a(b,g,M)],M-v);return}const[z,k]=ae((l+b)/2,(g+x)/2);v>0&&s(f).quad(a(l,g,v),a(b,g,v),a(b,x,v),a(l,x,v)),s(f).obox(z,k,As.ax,As.az,b-l,x-g,v,M)};function h(f,l,b,g=!0){const x=new B0(l.build(),b);x.name=f,x.receiveShadow=!0,x.castShadow=g,t.add(x)}const i=new I0;for(let f=1;f<fa.length;f++){const[l,b]=fa[f-1],[g,x]=fa[f],v=f===4?1.12:1.03;i.quad(a(l,-v,b),a(l,v,b),a(g,v,x),a(g,-v,x));for(const M of[-1,1]){if(M<0&&l===10.1)continue;const z=v*M,k=[a(l,z,0),a(g,z,0),a(g,z,x),a(l,z,b)];M<0&&k.reverse(),s("stucco").quad(k[0],k[1],k[2],k[3])}}const u=s("stucco");i.quad(a(10.1,-1.5,.57),a(10.1,-1.03,.57),a(11.5,-1.03,.57),a(11.5,-1.5,.57)),u.quad(a(11.5,-1.5,0),a(10.1,-1.5,0),a(10.1,-1.5,.57),a(11.5,-1.5,.57));function m(f,l,b,g){u.quad(a(f,l,0),a(f,b,0),a(f,b,g),a(f,l,g))}m(2,-1.03,1.03,.85),m(11.5,-1.12,-1.5,.57),m(11.5,1.03,1.12,.57),h("W1-paving",i,o,!1),c("stucco",6.4,10.09,1,1.1,0,.98),c("lawn",6.4,9.99,1.1,2.22,0,.938),c("painted",9.99,10.09,1.1,2.22,0,.98),c("stucco",6.4,9.12,-2.38,-1.01,0,1.05),c("stucco",9.12,10.1,-1.11,-1.01,0,1.055),c("stucco",10,10.1,-2.38,-1.11,0,1.055),c("lawn",9.12,10,-2.38,-1.11,0,1.018),c("coping",9.4,9.76,-2.06,-1.7,1.014,1.054),c("stucco",6.4,9.12,-2.38,-1.01,1.05,1.38),c("soil",6.46,9.04,-2.32,-1.09,1.38,1.391),c("stucco",8.84,9.16,-1.93,-1.01,1.38,1.98),c("stucco",9.12,9.16,-1.93,-1.11,1.017,1.38);for(const f of[-1,1]){const l=f<0?-1.08:.99,b=l+.09,g=s("painted"),x=na(2)+.023,v=na(6.4)+.023;g.quad(a(2,l,x),a(2,b,x),a(6.4,b,v),a(6.4,l,v));for(const[M,z,k]of[[2,6.4,b],[6.4,2,l]])g.quad(a(M,k,0),a(z,k,0),a(z,k,na(z)+.023),a(M,k,na(M)+.023));g.quad(a(2,l,0),a(2,b,0),a(2,b,x),a(2,l,x)),g.quad(a(6.4,b,0),a(6.4,l,0),a(6.4,l,v),a(6.4,b,v))}c("ironBlack",10.045,10.155,-.91,.045,.565,.578),c("terracotta",10.102,10.29,-1.28,-1.04,.53,.578),c("stucco",11.5,13.5,-2.11,-1.89,0,2.3),c("stucco",11.5,11.7,-3.12,-2.11,0,2.3);const w=(f,l,b,g)=>({left:ae(f,l),right:ae(f,b),base:0,top:g});Ns(s("painted"),[w(11.5,-.99,-.91,.707),w(24.95,-.99,-.91,.707),w(25.78,-.878,-.758,.8)]),Ns(s("soil"),[w(11.5,-1.9,-.94,.69),w(24.95,-1.9,-.94,.69),w(25.78,-1.9,-.82,.69),w(29.65,-1.9,-.82,.69)]),c("painted",11.49,11.6,-1.89,-.99,0,.707),c("coping",11.46,11.76,-3.15,-1.855,2.3,2.35),c("coping",11.76,13.5,-2.14,-1.855,2.3,2.35),c("coping",11.49,11.75,.96,3.31,2.49,2.535),c("coping",11.75,13.652,.96,1.29,2.49,2.535),c("coping",14.848,15.42,.96,1.29,2.49,2.535);function d(f,l,b,g){const{s:x,face:v,width:M,sill:z,head:k}=Ni[f],p=x-M/2,y=x+M/2,S=f===0?1.26:1.91;f===0?go(s("stucco"),As,v,S,[[l,0],[b,0],[b,g],[x+ss,g],[x+ss,k],[y,k],[y,z],[p,z],[p,k],[x-ss,k],[x-ss,g],[l,g]]):go(s("stucco"),As,v,S,[[l,0],[b,0],[b,g],[l,g]],[[[p,z],[y,z],[y,k],[p,k]]]),c("timberDark",p,y,v+.12,v+.18,z,k),f&&c("painted",l,b,v-.05,v,0,.81)}d(0,11.52,15.42,2.49),d(1,15.42,19.72,6.26),d(2,19.72,25.65,6.26),c("stucco",11.52,11.72,1.26,3.28,0,2.49);const r=new B0(new jo(.48,1.05,os.soil,20),e.soilMound);r.name="W1-Musa-bed",r.position.set(os.x,os.soil/2,os.z),r.receiveShadow=!0,t.add(r),tf(t,c,s,Ni),t.userData.dispose=()=>{t.removeFromParent(),t.traverse(f=>{var l;f instanceof B0&&(f.geometry.dispose(),(f.name.startsWith("banana-")||f.name==="W1-sign")&&((l=f.material.map)==null||l.dispose(),f.material.dispose()))})};for(const[f,l]of n)h("W1-"+f,l,e[f]);return t}const bs=.051;function of(e){const o=new oo;o.name="Eva-steps",o.position.set(Lo.ox,0,Lo.oz),o.rotation.y=Math.atan2(-Lo.az,Lo.ax);const t=new I0,n=new I0,[s,a]=ce.across;ce.risers.forEach((i,u)=>{const m=ce.risers[u+1]??ce.end,w=.5*(u+1)/ce.risers.length,d=w-bs;t.box(i,0,s,m,d,a),n.box(i,d,s,i+bs,w,a),n.quad([i+bs,d,s],[i+bs,w,s],[m,w,s],[m,d,s]),n.quad([m,d,a],[m,w,a],[i+bs,w,a],[i+bs,d,a]),n.quad([m,d,s],[m,w,s],[m,w,a],[m,d,a])});function c(i,u,m){const w=(l,b)=>t.vertex([l,b,i],[0,0,m],l,b),d=w(0,0),r=w(u,0),f=w(u,.5*u/ce.end);t.tri(d,m>0?r:f,m>0?f:r)}c(-.64,ce.end,-1),c(s,ce.risers[0],1);for(const[i,u]of[[-1.05,-.64],[a,1.05]])t.quad([ce.end,0,i],[ce.end,0,u],[ce.end,.5,u],[ce.end,.5,i]);const h=P0({key:"eva-stone",surface:`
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
}`});for(const i of[new B0(t.build(),e.painted),new B0(n.build(),h)])i.name=i.material===h?"Eva-stone":"Eva-risers",i.castShadow=i.receiveShadow=!0,o.add(i);return o}const nc=or.regions.filter(e=>e.kind==="lawn").map(e=>e.ring),nf="elena-south-lawn-west-wall",ys=(e,o)=>V0(e,[o[0]-e[0],o[1]-e[1]]),R1=(e,o)=>Math.hypot(o[0]-e[0],o[1]-e[1]);function $n(e){return(o,t,n,s,a,c,h)=>{const[i,u]=nt(e,(t+n)/2,(s+a)/2);o.obox(i,u,e.ax,e.az,Math.abs(n-t),Math.abs(a-s),c,h)}}function Oc(e,o,t,n){for(let s=1;s<o.length;s++){const a=o[s-1],c=o[s];$n(ys(a,c))(e,-.012,R1(a,c)+.012,-t/2,t/2,0,n)}}function $c(e,o,t,n,s=!1,a=!1,c){const h=t/2,i=Math.min(.02,h*.68),u=o.map(([r,f])=>new De(r,f)),m=[],w=(r,f,l=0)=>{const b=[];c!==void 0&&(l=Math.max(l,c-n));const g=(x,v,M,z)=>b.push(e.vertex([r.x-f.y*x,v>0?v+l:0,r.y+f.x*x],[-f.y*M,z,f.x*M],x,v));g(-h,0,-1,0);for(const x of[-1,1])for(let v=0;v<=5;v++){const M=(x<0?v:5-v)*Math.PI/10;g(x*(h-i+i*Math.cos(M)),n-i+i*Math.sin(M),x*Math.cos(M),Math.sin(M))}g(h,0,1,0),m.push(b)},d=u.length;u.forEach((r,f)=>{const l=r.clone().sub(u[(f+d-1)%d]).normalize(),b=u[(f+1)%d].clone().sub(r).normalize();if(!s&&(f===0||f===d-1)){if(w(r,f===0?b:l,a&&f===0?te:0),a&&f===0){const z=w0($0,r.x,r.y)[0],k=b.x*$0.ax+b.y*$0.az;w(r.clone().addScaledVector(b,(uo-z)/k),b,te)}return}const g=Math.atan2(l.cross(b),l.dot(b));if(Math.abs(g)<.001){w(r,b);return}const x=h+.006,v=r.clone().addScaledVector(l,-x*Math.tan(Math.abs(g)/2)),M=v.clone().addScaledVector(new De(-l.y,l.x),Math.sign(g)*x);for(let z=0;z<=10;z++){const k=g*z/10,p=v.clone().rotateAround(M,k),y=a&&f===1?te*w0($0,p.x,p.y)[0]/uo:0;w(p,new De(Math.cos(l.angle()+k),Math.sin(l.angle()+k)),y)}}),s&&m.push(m[0]);for(let r=1;r<m.length;r++){const f=m[r-1],l=m[r];for(let b=1;b<f.length;b++)e.tri(f[b-1],f[b],l[b]),e.tri(f[b-1],l[b],l[b-1])}if(!s)for(const r of[m[0].slice().reverse(),m[m.length-1]]){const f=r.map(g=>e.pos.slice(g*3,g*3+3)),l=new et().subVectors(new et(...f[1]),new et(...f[0])).cross(new et().subVectors(new et(...f[f.length-1]),new et(...f[0]))).normalize(),b=f.map(g=>e.vertex(g,[l.x,l.y,l.z],0,g[1]));for(let g=2;g<b.length;g++)e.tri(b[0],b[g-1],b[g])}}function sf(e){const{s:o,o:t}=es.lamp,n=(a,c)=>nt(Ue,o+a,t+c),s=(a,c,h=16,i=[0,0])=>{const u=c.map(([w,d])=>Array.from({length:h},(r,f)=>{const l=.081+(w-2.802)*.045/.333,b=(f+.5)*2*Math.PI/h,g=h===4?Math.SQRT2:1,[x,v]=n(d*g*Math.cos(b)+i[0]*l,d*g*Math.sin(b)+i[1]*l);return[x,w,v]})),m=(w,d)=>a.horizontal(u[w].map(([r,,f])=>[r,f]),c[w][0],d);m(0,!1);for(let w=1;w<u.length;w++)for(let d=0;d<h;d++){const r=(d+1)%h;a.quad(u[w-1][d],u[w][d],u[w][r],u[w-1][r])}m(u.length-1,!0)};s(e.ironG,[[.09,.081],[.149,.081],[.158,.074],[.165,.069],[.234,.064],[.25,.072],[.267,.072],[.282,.054],[.421,.047],[.435,.053],[.457,.053],[.473,.037],[2.58,.033],[2.59,.039],[2.61,.039],[2.618,.032],[2.67,.034],[2.69,.055],[2.715,.058],[2.727,.047],[2.741,.05],[2.768,.086]]),s(e.ironB,[[2.765,.072],[2.777,.098],[2.796,.098],[2.803,.089]],4),s(e.glass,[[2.802,.081],[3.135,.126]],4);for(const a of[-1,1])for(const c of[-1,1])s(e.ironB,[[2.797,.008],[3.14,.009]],4,[a,c]);s(e.ironB,[[3.134,.144],[3.147,.15],[3.159,.15],[3.17,.136],[3.183,.117],[3.26,.035],[3.272,.027]],4),s(e.ironB,[[3.269,.025],[3.286,.025],[3.293,.013],[3.305,.021],[3.323,.016],[3.345,.003]],12)}function af(e,o,t,n,s){const a=new I0;for(const mt of nc)a.horizontal(mt,.098);const c=new B0(a.build(),o.lawn);c.name="elena-junction-lawns",c.receiveShadow=!0,t.add(c);const h=new I0;for(const mt of or.borders){const n0=mt.id==="cervantes-elena-lawn-1-curb",h0=n0?[nc[0][3],...mt.points]:mt.points;$c(h,h0,.106,.145,!1,n0)}const i=or.regions.find(mt=>mt.id==="cervantes-lawn-door-path");e.terra.horizontal(i.ring,.006);for(const mt of Cs.planters)$c(h,mt.ring,mt.wall,mt.height,!0);const u=V0(We.origin,We.along),m=We.steps[0],[w,d]=w0($0,...nt(u,m.width/2+.07,m.back)),r=.235,f=(We.bed.height-r)*uo/te;$c(h,[[5.02,.85],[f,.85],[w,.85],[w,d]].map(([mt,n0])=>nt($0,mt,n0)),.14,r,!1,!0,We.bed.height);const b=new B0(h.build(),o.lawnLime);b.name="elena-lawn-lime",b.receiveShadow=b.castShadow=!0,t.add(b);const g=(mt,n0,h0,jt,Mt)=>{const d0=$n(mt),Kt=n0-h0/2,Lt=n0+h0/2,Qt=Math.sign(Mt);for(let Nt=0;Nt<10;Nt++){const Y=Kt+h0*Nt/10;d0(e.timberDark,Y,Y+h0/10-.004,Mt,Mt+Qt*.033,.07,jt)}for(const Nt of[Kt-.09,Lt])d0(e.painted,Nt,Nt+.09,Mt,Mt+Qt*.085,0,jt+.12);d0(e.painted,Kt-.1,Lt+.1,Mt,Mt+Qt*.12,jt,jt+.12),d0(e.terra,Kt-.04,Lt+.04,Mt,Mt+Qt*.2,0,.1),d0(e.ironB,Lt-.17,Lt-.08,Mt+Qt*.03,Mt+Qt*.094,1,1.046)};for(const mt of F1.walls.filter(n0=>n0.id.startsWith("elena-south-")))for(let n0=1;n0<mt.points.length;n0++){const h0=mt.points[n0-1],jt=mt.points[n0],Mt=ys(h0,jt),d0=R1(h0,jt),Kt=mt.thickness/2,Lt=$n(Mt),Qt=mt.id==="elena-south-mouth-patio-wall"&&n0===1,Nt=Qt?.765:0,Y=Qt?.142:0;if(Qt&&Lt(e.painted,0,d0,-Kt,Kt,0,Y),Lt(e.painted,Nt,d0,-Kt,Kt,Y,mt.height),Lt(e.painted,Nt-.025,d0+.025,-Kt-.03,Kt+.03,mt.height,mt.height+.065),Qt){const K=Kt+.03;e.painted.horizontal([nt(Mt,Nt-.025,-K),nt(Mt,d0+.025,-K),nt(Mt,d0+.025,K),nt(Mt,Nt-.025,K)],mt.height,!1)}for(const K of mt.doors){const[tt]=w0(Mt,K.at[0],K.at[1]);tt>0&&tt<d0&&g(Mt,tt,K.width,K.height,-Kt)}for(const K of es.climbers.filter(tt=>tt.wall===mt.id&&tt.segment===n0-1)){const tt=K.side==="west"?1:-1;s.push({p:nt(Mt,K.from,tt*Kt),q:nt(Mt,K.to,tt*Kt),n:[tt*Mt.cx,tt*Mt.cz],top:K.height+.24,base:K.height*.46})}if(mt.id===nf&&n0===1){const K=es.sign;[...K.plaques].reverse().forEach((tt,ot)=>{const[gt,J]=nt(Mt,K.from+K.plaqueWidth/2+ot*(K.plaqueWidth+K.gap),-Kt);n.push({x:gt,z:J,y:K.y,nx:-Mt.cx,nz:-Mt.cz,text:tt,w:K.plaqueWidth,h:K.plaqueHeight,darkTiles:!0})})}}for(const mt of es.facade){const n0=$n(ys(mt.face[0],mt.face[1]));for(const h0 of mt.boxes)n0(e.painted,h0.along[0],h0.along[1],-h0.out[1],-h0.out[0],h0.y[0],h0.y[1])}const x=Cs.planters.find(mt=>mt.id==="elena-south-east-bed-mouth");e.coir.horizontal(x.ring,.108),sf(e);const{wall:v,pergola:M,steps:z}=zn,[k,p]=v.points,y=ys(k,p);Oc(e.painted,v.points,v.thickness,v.height),Oc(e.painted,v.points,v.thickness+.05,.14),g(y,v.door.along,v.door.width,v.door.height,v.thickness/2);const[S,P]=M.points,T=ys(S,P),E=R1(S,P),A=$n(T),_=M.depth/2,G=M.width/2;for(const mt of[0,E])A(e.ironG,mt-G/2,mt+G/2,-.05,.05,0,M.height),A(e.ironG,mt-G,mt+G,-.08,.08,0,.18),A(e.painted,mt-G,mt+G,-_,_,M.height-.1,M.height+.04);const q=new Qn;q.moveTo(-.1,0),q.quadraticCurveTo(E/2,.36,E+.1,0),q.lineTo(E+.1,.13),q.quadraticCurveTo(E/2,.49,-.1,.13),q.closePath();const R=new Ms(q,{depth:.094,bevelEnabled:!1,curveSegments:24});R.rotateY(-Math.atan2(T.az,T.ax));for(const mt of[-_,0,_-.094]){const n0=new B0(R,o.painted),[h0,jt]=nt(T,0,mt);n0.position.set(h0,M.height,jt),n0.castShadow=n0.receiveShadow=!0,t.add(n0)}for(let mt=0;mt<=12;mt++){const n0=mt/12,h0=M.height+.105+.18*(1-(2*n0-1)**2);A(e.timberDark,n0*E-.022,n0*E+.022,-_-.06,_+.06,h0,h0+.05)}const D=oa.planter,j=wr;Oc(e.painted,[...j,j[0]],D.wall,D.height),e.coir.horizontal(j,D.height-.025);const W=$n(d1);W(e.painted,0,z.risers[0],-.41,.41,-.04,.005),z.risers.forEach((mt,n0)=>{const h0=z.risers[n0+1]??z.end,jt=Dn*(n0+1)/z.count;W(e.painted,mt,h0,-.41,.41,0,jt),W(e.terra,mt+.065,h0,-.39,.39,jt,jt+.004)});const C=$n(Lo),B=In.gatewayAlong,O=In.opening/2,F=.51+In.height;for(const mt of[-1,1]){C(e.painted,B-.15,B+.15,mt*O,mt*(O+In.pierWidth),0,F);for(let n0=0;n0<=9;n0++){const h0=B-.95+n0*.09;C(e.ironG,h0-.01,h0+.01,mt*.816,mt*.842,.54,F-.08)}for(const n0 of[.54,.73,1.52,F-.3,F-.1])C(e.ironG,B-.97,B-.12,mt*.807,mt*.85,n0,n0+.03)}C(e.painted,B-.15,B+.15,-O-In.pierWidth,O+In.pierWidth,F,F+In.headHeight),C(e.painted,B-.2,B+.2,-O-.33,O+.33,F+In.headHeight,F+In.headHeight+.07);const V=oa.gateway,[U,$]=V.points,H=ys(U,$),ct=$n(H),rt=ys(oa.lane.from,oa.lane.to),yt=-w0(rt,...U)[1]/(H.ax*rt.cx+H.az*rt.cz),[Tt,Wt]=V.opening.map(mt=>yt+mt),t0=V.pier;ct(e.painted,0,Tt,-.125,.125,0,V.height),ct(e.painted,Wt,R1(U,$),-.125,.125,0,V.height);for(const mt of[Tt-t0.width,Wt])ct(e.painted,mt,mt+t0.width,-.37/2,t0.depth/2,0,t0.height);ct(e.painted,Tt,Wt,-.125,.125,V.height,t0.height),ct(e.painted,Tt-.46,Wt+.46,-.23,.23,t0.height,t0.height+.1);for(let mt=0;mt<14;mt++)ct(e.ironB,Wt-.042,Wt,.11+mt*.106,.126+mt*.106,.05,1.95);for(const mt of[.05,.88,1.92])ct(e.ironB,Wt-.046,Wt,.11,1.51,mt,mt+.04)}const wr=[...oa.planter.ring,...zn.cap.ring.slice(1,-1).reverse()];function cf(e){const o=C0+.3,t=C0+a1+.12,n=Fs/2+.04;for(const{side:s,bays:a}of ka){const c=(h,i,u,m,w,d,r)=>{const[f,l]=nt(k0,(i+u)/2,s*(m+w)/2);h.obox(f,l,k0.ax,k0.az,u-i,w-m,d,r),d>0&&h.horizontal(Me(k0,i,u,s*m,s*w),d,!1)};for(const h of a)c(e.stucco,h-n-.005,h+n+.005,o-.005,t+.005,Cn-.005,5.8),c(e.stucco,h-n-.005,h+n+.005,t-.06,t+.005,0,Cn);c(e.stucco,.003,1.02,o-.005,C0+1.005,Cn-.005,5.76),c(e.painted,-.32,.035,C0-.115,o+.018,0,.74),c(e.painted,-.33,.048,C0-.126,o+.028,.74,.776)}}const Bi=["reference/photos/02-pool-from-upper-floor-2020-12.png"],Yc=["IMG_2193.jpg","IMG_2194.jpg","IMG_2195.jpg"],rf=[{id:"middle-pool-south-west-fronts",from:[-124.08,106.29],to:[-112.53,99.32],openings:[{u:2.55,width:1.8,y:.06,top:2.3,kind:"shutters"},{u:2.58,width:.9,y:3.95,top:5.35,kind:"shutters"},{u:6.88,width:1.88,y:.06,top:2.33,kind:"door",hood:!0},{u:6.95,width:.94,y:3.85,top:5.25,kind:"window"},{u:10.4,width:.92,y:.06,top:2.25,kind:"shutters"},{u:12.25,width:.92,y:.06,top:2.25,kind:"shutters"},{u:10.7,width:.95,y:3.02,top:5.2,kind:"shutters"},{u:12.05,width:.95,y:3.02,top:5.2,kind:"shutters"}],lamps:[[5.4,1.85],[8.35,1.85]],bay:{from:1.2,to:4.05,top:3.9},balcony:{from:8.85,to:13.4,floor:3,depth:1.38},confidence:"photographed",evidence:Bi},{id:"middle-pool-south-east-front",from:[-112.53,99.32],to:[-105.42,95.06],openings:[{u:2.7,width:1.15,y:.06,top:2.3,kind:"shutters"},{u:2.2,width:1,y:3.8,top:5.15,kind:"shutters"},{u:6.2,width:1.15,y:.06,top:2.3,kind:"shutters"},{u:6.2,width:1,y:3.8,top:5.15,kind:"shutters"}],lamps:[],confidence:"estimated",evidence:Bi},{id:"middle-pool-east-front-gate-bay",from:[-113.25,84.44],to:[-112.56,85.77],openings:[{u:.72,width:.95,y:.06,top:2.2,kind:"door"}],lamps:[],confidence:"estimated",evidence:Yc},{id:"middle-pool-east-front-first-bay",from:[-112.91,86],to:[-111.69,87.91],openings:[{u:1.13,width:1.6,y:.06,top:2.35,kind:"shutters"},{u:1.13,width:1,y:3.2,top:5.1,kind:"shutters",rail:!0}],lamps:[[.14,1.85],[2.13,1.85]],confidence:"estimated",evidence:Yc},{id:"middle-pool-east-front-second-bay",from:[-111.1,89.06],to:[-109.83,91.09],openings:[{u:1.2,width:1.6,y:.06,top:2.35,kind:"shutters"},{u:1.2,width:1,y:3.2,top:5.1,kind:"shutters",rail:!0}],lamps:[[.16,1.85],[2.24,1.85]],confidence:"inferred",evidence:Yc}],lf=[[-116.64,101.87],[-117.36,100.62],[-113.19,98.2],[-112.53,99.32]];function hf(e,o){const t=(n,[s,a])=>{const c=n.to[0]-n.from[0],h=n.to[1]-n.from[1],i=Math.hypot(c,h),u=((s-n.from[0])*c+(a-n.from[1])*h)/i;return u>-.05&&u<i+.05&&Math.abs((s-n.from[0])*h-(a-n.from[1])*c)/i<.12};return rf.find(n=>t(n,e)&&t(n,o))}function df(e,o,t,n){const s=Math.hypot(t.to[0]-t.from[0],t.to[1]-t.from[1]),a=[(t.to[0]-t.from[0])/s,(t.to[1]-t.from[1])/s],c=a[0]*o.d[0]+a[1]*o.d[1]>0,h=(t.from[0]-o.p[0])*o.d[0]+(t.from[1]-o.p[1])*o.d[1],i=f=>h+(c?f:-f),u=(f,l,b)=>[o.p[0]+o.d[0]*f+o.n[0]*l,b,o.p[1]+o.d[1]*f+o.n[1]*l],m=(f,l,b,g,x,v,M)=>{const[z,,k]=u((l+b)/2,(g+x)/2,0);f.obox(z,k,o.d[0],o.d[1],Math.abs(b-l),Math.abs(x-g),v,M)},w=(f,l,b,g=[])=>{const x=f.vertexCount,v=[l,...g].flat(),M=[o.n[0],0,o.n[1]];for(const[k,p]of v)f.vertex(u(k,b,p),M,k,p);const z=k=>k.map(([p,y])=>new De(p,y));for(const[k,p,y]of us.triangulateShape(z(l),g.map(z))){const[S,P,T]=[v[k],v[p],v[y]];(P[0]-S[0])*(T[1]-S[1])-(P[1]-S[1])*(T[0]-S[0])>0?f.tri(x+k,x+y,x+p):f.tri(x+k,x+p,x+y)}},d=f=>Math.min(.24,f*.16),r=(f,l=0)=>{const b=i(f.u),g=f.width/2+l,x=d(f.width),v=[[b-g,f.y],[b+g,f.y]];for(let M=0;M<=14;M++){const z=1-M/7;v.push([b+z*g,f.top+l-x*z*z])}return v};w(e.stucco,[[0,-.02],[o.len,-.02],[o.len,o.H],[0,o.H]],0,t.openings.map(f=>r(f)));for(const f of t.openings){const l=r(f),b=i(f.u),g=f.width/2,x=d(f.width);l.forEach(([z,k],p)=>{const[y,S]=l[(p+1)%l.length],P=[u(z,0,k),u(y,0,S),u(y,-.17,S),u(z,-.17,k)];e.painted.quad(P[0],P[1],P[2],P[3]),e.painted.quad(P[3],P[2],P[1],P[0])}),w(f.kind==="window"?e.glass:e.timberDark,l,-.17+.01);const v=z=>f.top-x*((z-b)/g)**2,M=-.17+.02;if(f.kind==="window"){m(e.timberDark,b-.03,b+.03,M,M+.03,f.y,f.top-.01);for(const z of[.28,.54,.8])m(e.timberDark,b-g,b+g,M,M+.025,f.y+(f.top-f.y)*z,f.y+(f.top-f.y)*z+.03);for(const z of[-1,1])m(e.timberDark,b+z*(g+.02)-.02,b+z*(g+.02)+.02,0,.42,f.y+.02,f.top-x),m(e.timberDark,b+z*(g-.03)-.03,b+z*(g-.03)+.03,M,M+.04,f.y,f.top-x);m(e.timberDark,b-g-.05,b+g+.05,0,.09,f.y-.06,f.y)}else{const z=f.width>1.4?4:2,k=f.width/z;for(let p=0;p<z;p++){const y=b-g+p*k+.012,S=y+k-.024,P=Math.min(v(y),v(S))-.03;for(const[T,E]of[[y,y+.055],[S-.055,S]])m(e.timber,T,E,M,M+.04,f.y+.02,P);for(const T of[f.y+.02,f.y+(P-f.y)*.46,P-.08])m(e.timber,y,S,M,M+.038,T,T+.08);if(f.kind==="door")for(const[T,E]of[[.12,.44],[.55,.94]])m(e.timber,y+.1,S-.1,M,M+.03,f.y+(P-f.y)*T,f.y+(P-f.y)*E);else for(let T=f.y+.13;T<P-.09;T+=.058)m(e.timber,y+.05,S-.05,M+.004,M+.03,T,T+.036)}f.y<.3&&m(e.timberDark,b+.03,b+.06,M+.04,M+.08,1.02,1.12),f.y<.3?m(e.terra,b-g,b+g,-.17,.02,0,f.y+.005):m(e.painted,b-g-.08,b+g+.08,0,.09,f.y-.07,f.y)}if(f.hood){const k=g+.3,p=Array.from({length:17},(y,S)=>{const P=2*S/16-1;return[b+P*k,f.top+.36-x*1.1*P*P]});for(let y=0;y<16;y++)for(const[S,P,T]of[[.06,-.12,-.02],[.11,-.02,.05]]){const[E,A]=p[y],[_,G]=p[y+1],q=R=>{e.painted.quad(R[0],R[1],R[2],R[3]),e.painted.quad(R[3],R[2],R[1],R[0])};q([u(E,S,A+P),u(_,S,G+P),u(_,S,G+T),u(E,S,A+T)]),q([u(E,0,A+T),u(_,0,G+T),u(_,S,G+T),u(E,S,A+T)]),q([u(E,0,A+P),u(_,0,G+P),u(_,S,G+P),u(E,S,A+P)])}}if(f.rail){const z=f.y,k=g+.12;m(e.painted,b-k,b+k,0,.24,z-.09,z),m(e.ironB,b-k,b+k,.2,.23,z+.93,z+.96);for(let p=b-k;p<=b+k+.01;p+=.115)m(e.ironB,p-.007,p+.007,.208,.222,z,z+.93);for(const p of[-1,1])m(e.ironB,b+p*k-.01,b+p*k+.01,0,.23,z+.93,z+.96)}}if(t.bay){const{from:f,to:l,top:b}=t.bay,[g,x]=[i(f),i(l)].sort((k,p)=>k-p),v=t.openings.find(k=>k.y<.3&&k.u>f&&k.u<l),M=[[g,0],[g,b],[x,b],[x,0]],z=r(v,.02).slice(2);w(e.stucco,[...M,[i(v.u)+v.width/2+.02,0],...z,[i(v.u)-v.width/2-.02,0]],.09);for(const k of[g,x])for(const p of[!1,!0]){const y=[u(k,0,0),u(k,.09,0),u(k,.09,b),u(k,0,b)];p&&y.reverse(),e.stucco.quad(y[0],y[1],y[2],y[3])}for(const[k,p,y]of[[.13,-.62,-.56],[.16,-.3,-.2],[.22,-.09,0]])m(e.painted,g-k+.09,x+k-.09,0,k,b+p,b+y)}if(t.balcony){const{from:f,to:l,floor:b,depth:g}=t.balcony,[x,v]=[i(f),i(l)].sort((A,_)=>A-_);m(e.timberDark,x,v,0,g,b-.1,b),m(e.painted,x-.04,v+.04,0,g+.05,b-.2,b-.1);const M=o.H-.42;for(const A of[x+.07,v-.07]){m(e.timberDark,A-.055,A+.055,g-.13,g-.02,b,M),qt(e.timberDark,new et(...u(A,.01,b-.95)),new et(...u(A,g*.62,b-.2)),.05),m(e.timberDark,A-.03,A+.03,0,g-.1,b+.88,b+.94);for(let _=.1;_<g-.15;_+=.125)m(e.timberDark,A-.016,A+.016,_,_+.032,b,b+.88)}m(e.timberDark,x,v,g-.11,g-.04,b+.88,b+.94);for(let A=x+.17;A<v-.12;A+=.125)m(e.timberDark,A-.016,A+.016,g-.09,g-.058,b,b+.88);m(e.timberDark,x,v,g-.14,g,M,M+.14);const z=g+.3,k=M+.16,p=o.H+.02,y=Math.hypot(z,p-k),S=v-x+.3,P=[u(x-.15,z,k),u(v+.15,z,k)],T=[u(v+.15,0,p),u(x-.15,0,p)];e.roof.quadUV(P[1],P[0],T[1],T[0],[S,0],[0,0],[0,y],[S,y]),e.roof.quadUV(P[0],P[1],T[0],T[1],[0,0],[S,0],[S,y],[0,y]);const E=A=>[A[0],A[1]-.05,A[2]];e.soffit.quad(E(P[0]),E(P[1]),E(T[0]),E(T[1])),e.soffit.quad(E(T[1]),E(T[0]),E(P[1]),E(P[0])),m(e.eaveClay,x-.15,v+.15,z-.05,z+.03,k-.07,k+.05)}for(const[f,l]of t.lamps){const b=i(f);m(e.painted,b-.07,b+.07,0,.03,l-.02,l+.34),m(e.lantern,b-.055,b+.055,.04,.15,l+.03,l+.27);for(const v of[-1,1])for(const M of[.035,.145])m(e.painted,b+v*.06-.01,b+v*.06+.01,M,M+.018,l,l+.3);m(e.painted,b-.085,b+.085,.02,.18,l+.29,l+.33),m(e.painted,b-.075,b+.075,.025,.17,l-.02,l+.02);const[g,,x]=u(b,.1,0);n.push({x:g,y:l+.15,z:x,hanging:!1})}}function ff(e){const o=e.place,{trunk:t}=e,n=Math.sqrt(e.density);function s(d,r,f,l){const b=r[0]-d[0],g=r[1]-d[1],x=r[2]-d[2],v=Math.hypot(b,g,x);if(v<1e-4)return;const M=Math.min(.25,f*.55/v),z=Math.min(.25,l*.55/v);t(d[0]-M*b,d[1]-M*g,d[2]-M*x,r[0]+z*b,r[1]+z*g,r[2]+z*x,f,l)}const a=on.planting,c=Ae.planting;w(Xc(Vi(on.outline,-.07),2),on.rise+.09,on.rise+a.height,v0(31701),1),y2.forEach((d,r)=>w(Xc(d,2),to+.13,to+c.height,v0(31690+r),0));const[h,i,u]=e.deckRow,m=[[h,u-.29],[h,u+.29],[i,u+.29],[i,u-.29]];w(Xc(m,2),.09,.82,v0(31671),0,!0);function w(d,r,f,l,b,g=!1){const x=pf(d,.17),v=x.length,M=9,z=.13,k=$=>{if($>M-4){const ct=($-M+4)*Math.PI/6;return[f-z+Math.sin(ct)*z,(1-Math.cos(ct))*z]}const H=$/(M-3);return[r+(f-z-r)*H,(b?.2:.13)*(1-Q0.smoothstep(H,0,.45))]},p=($,H)=>{const[ct,rt]=k($),[yt,Tt]=x[H%v],[Wt,t0]=C1(x,H%v),mt=.024*Math.sin(yt*4.1+ct*3.4)+.02*Math.sin(Tt*6.3-ct*5)+.012*Math.sin((yt+Tt)*13+ct*9);return new et(yt-Wt*(rt+mt),ct+($?mt*.8:0),Tt-t0*(rt+mt))},y=[],S=($,H,ct)=>y.push(...$.toArray(),...H.toArray(),...ct.toArray()),P=W1(x)>0;for(let $=0;$<M-1;$++)for(let H=0;H<v;H++){const[ct,rt,yt,Tt]=[p($,H),p($,H+1),p($+1,H+1),p($+1,H)];P?(S(ct,yt,rt),S(ct,Tt,yt)):(S(ct,rt,yt),S(ct,yt,Tt))}const T=x.map(($,H)=>p(M-1,H));for(const[$,H,ct]of us.triangulateShape(T.map(rt=>new De(rt.x,rt.z)),[]))(T[H].z-T[$].z)*(T[ct].x-T[$].x)-(T[H].x-T[$].x)*(T[ct].z-T[$].z)>0?S(T[$],T[H],T[ct]):S(T[$],T[ct],T[H]);const E=new Fo;E.setAttribute("position",new ye(y,3)),E.computeVertexNormals();const A=E.clone(),_=A.getAttribute("position"),G=A.getAttribute("normal");for(let $=0;$<_.count;$++)_.setXYZ($,_.getX($)-G.getX($)*.03,_.getY($)-G.getY($)*.03,_.getZ($)-G.getZ($)*.03);e.cores.push(A);const q=new rn,R=new et,D=new et,j=new et,W=new et,C=new et,B=new et,O=new Oe,F=new S0;for(let $=0;$<y.length;$+=9){q.a.fromArray(y,$),q.b.fromArray(y,$+3),q.c.fromArray(y,$+6),q.getNormal(R);const H=Math.floor(q.getArea()*(g?180:b?640:720)*n+l());for(let ct=0;ct<H;ct++){D.lerpVectors(q.a,q.b,l()).lerp(q.c,1-Math.sqrt(l())),j.set(0,1,0),Math.abs(R.y)>.9&&j.set(1,0,0),j.cross(R).normalize().applyAxisAngle(R,l()*Math.PI);const rt=Q0.smoothstep(D.y,r+.15,f),yt=l()<.1+.3*rt*(.4+R.y);F.setRGB(I(l,.045,.085),I(l,.13,.215),I(l,.03,.055)).multiplyScalar((.42+.42*rt+.12*b)*(.75+.5*uf(D))),yt&&F.multiply(new S0(1.75,1.4,.95));for(const Tt of[-1,1]){W.copy(j).multiplyScalar(Tt).addScaledVector(R,I(l,.18,.75)),W.y+=I(l,-.45,.2)*(1-Math.abs(R.y)),W.normalize(),C.crossVectors(W,R).normalize().applyAxisAngle(W,I(l,-.6,.6)),O.makeBasis(C,W,B.crossVectors(C,W));const Wt=I(l,.045,.074)+I(l,.008,.032)*b;O.scale(B.set(Wt*1.15,Wt,Wt)).setPosition(D),e.hedge.add(O,F.clone().multiplyScalar(I(l,.8,1.2)))}}}for(let $=0;$<Math.abs(W1(x))*26*n;$++){const H=Math.floor(l()*v),ct=p(M-1,H),[rt,yt]=C1(x,H),Tt=I(l,-.05,.5),Wt=I(l,.03,.11);for(let t0=0;t0<5;t0++)o(e.hedge,ct.x-rt*Tt,ct.y+Wt*t0/5,ct.z-yt*Tt,I(l,-.9,.9),t0*2.4+$,I(l,-.7,.7),I(l,.035,.06),new S0(.1,.2,.05).multiplyScalar(I(l,.6,1.1)))}const V=Vi(x,-.22);for(let $=0;$<v;$+=2){const[H,ct]=V[$],[rt,yt]=x[($+1)%v];t(H+I(l,-.04,.04),r-.12,ct+I(l,-.04,.04),(H+rt)/2,r+I(l,.1,.24),(ct+yt)/2,I(l,.008,.017),.005)}if(g)return;const U=Math.round(W1(x)*(P?1:-1)*1.6);for(let $=0;$<U;$++){const H=Math.floor(l()*v),ct=l()<.6,rt=p(ct?M-1:M-4,H),[yt,Tt]=C1(x,H),Wt=ct?I(l,0,.35):-.03;for(let t0=0;t0<2;t0++)o(e.flower,rt.x-yt*Wt,rt.y+(ct?.035:0),rt.z-Tt*Wt,I(l,-.5,.5)+(ct?-1.2:0),Math.atan2(yt,Tt),l()*6,I(l,.045,.062),new S0(.68,.018,.022))}}{const d=v0(3167),r=Y1.find(v=>{const[M,z]=w0(v.frame,...v1.at);return M>0&&M<v.length&&Math.abs(z)<.6}),[f]=w0(r.frame,...v1.at),l=v1.spread/2,b=(v,M,z)=>{const[k,p]=nt(r.frame,Math.min(v,r.length-.05),-s1-Math.max(.15,M));return[k,z,p]},g=(v,M,z,k,p,y,S)=>{const P=[],T=Math.max(2,Math.round(y/.2));for(let E=0;E<T;E++){const A=k+I(d,-.3,.3),_=y/T;let G=v+Math.sin(A)*_;const q=Math.min(to+v1.height,z+Math.cos(A)*_),R=Q0.clamp(M+I(d,-.035,.035),.16,.32);Math.abs(G-f)>l&&(G=f+Math.sign(G-f)*l);const D=p*(1-.55*(E+1)/T),j=W=>Math.max(.003,W*(S?1.4:1.18));if(s(b(v,M,z),b(G,R,q),j(p*(1-.55*E/T)),j(D)),[v,M,z,k]=[G,R,q,A*.92],P.push([v,M,z]),S<3&&E&&d()<(S?.55:.7)&&g(v,M,z,k+(d()<.5?-1:1)*I(d,.5,1.15),D*.62,y*I(d,.35,.6),S+1),S>0&&z>to+1.7)for(let W=0;W<Math.round((S===3?5:2)*n);W++){const[C,B,O]=b(v+I(d,-.09,.09),M+I(d,0,.09),z+I(d,-.09,.09));o(e.leaf,C,B,O,d()*6,d()*6,d()*6,I(d,.045,.08),new S0(I(d,.06,.12),I(d,.15,.24),I(d,.03,.06)))}if(S>1&&v<f-.25&&z>to+2.2&&d()<.3)for(let W=0;W<7;W++){const[C,B,O]=b(v+I(d,-.09,.09),M+I(d,.02,.12),z+I(d,-.12,.05));o(e.bract,C,B,O,d()*6,d()*6,d()*6,I(d,.04,.06),new S0(I(d,.42,.62),I(d,.012,.03),I(d,.17,.28)))}}return P},x=g(f,.2,to,-.12,.052,1.7,0);g(...x[2],.42,.036,2.3,1),g(...x[4],-.55,.036,2.2,1)}}const uf=({x:e,y:o,z:t})=>.5+.25*Math.sin(e*6.1+o*5.3)+.25*Math.sin(t*7.7-o*6.9+e*2),W1=e=>e.reduce((o,[t,n],s)=>{const[a,c]=e[(s+1)%e.length];return o+t*c-a*n},0)/2;function C1(e,o){const[t,n]=e[(o+e.length-1)%e.length],[s,a]=e[(o+1)%e.length],c=Math.hypot(s-t,a-n)||1,h=W1(e)>0?1:-1;return[(a-n)/c*h,-(s-t)/c*h]}const Vi=(e,o)=>e.map(([t,n],s)=>{const[a,c]=C1(e,s);return[t+a*o,n+c*o]});function Xc(e,o){for(let t=0;t<o;t++)e=e.flatMap(([n,s],a)=>{const[c,h]=e[(a+1)%e.length],i=Math.min(.25,.14/Math.hypot(c-n,h-s));return[[n+(c-n)*i,s+(h-s)*i],[c+(n-c)*i,h+(s-h)*i]]});return e}function pf(e,o){const t=e.map(([i,u],m)=>{const[w,d]=e[(m+1)%e.length];return Math.hypot(w-i,d-u)}),n=t.reduce((i,u)=>i+u,0),s=Math.round(n/o),a=[];let c=0,h=0;for(let i=0;i<s;i++){const u=i*n/s;for(;h+t[c]<u;)h+=t[c++];const m=(u-h)/t[c],[w,d]=e[c],[r,f]=e[(c+1)%e.length];a.push([w+(r-w)*m,d+(f-d)*m])}return a}const X2=JSON.parse(`[{"id":"o1","kind":"pool_steps","x":-179.26,"z":17.59,"evidence":"photo:reference/03-07 (north pool, sent in chat)"},{"id":"o2","kind":"pool_ladder","x":-177.88,"z":22.53,"evidence":"photo:IMG_2205.jpg, IMG_2206.jpg (solved station camera)","note":"Moved 2026-11-15 with the corrected water ring (data/pool_ring_corrections.json): its rails' deck anchors cast through the solved IMG_2205 camera to (-178.11, 23.3) and (-177.61, 23.28), and it descends over the south-west tongue's north edge into the west lobe; it stood on the old rounded nose."},{"id":"o3","kind":"pool_ladder","x":-172.62,"z":16.88,"evidence":"photo:IMG_2205.jpg, IMG_2204.jpg (solved station camera)","note":"Moved 2026-11-15 with the corrected water ring: the east ladder descends into the ladder pocket north of the deck tongue (deck anchors cast through the solved IMG_2205 camera to (-172.45, 17.46) and (-172.0, 17.43)); no ladder stands at the tongue's tip, where it was."},{"id":"o4","kind":"pump_box","x":-171.28,"z":19.6,"evidence":"photo:IMG_2205.jpg, IMG_2204.jpg (solved station camera)","turn":40.1,"note":"Moved 2026-11-15 and refitted after review: the box (model size 1.1 by 0.9 by 0.57 m) fitted jointly to its visible corners in the solved IMG_2205 (base left and front, top left, front and right) and IMG_2204 (top left, front and right) cameras: centre (-171.28, 19.60), turned 40 degrees; corners within 1-10 px, about 0.08 m rms, worst 0.15 m. It stood about 1.4 m west, crowding the corrected deck tongue's coping."},{"id":"o5","kind":"life_ring","x":-181.36,"z":16,"evidence":"photo:IMG_2204.jpg, IMG_2205.jpg (solved station camera)","note":"Refitted 2026-12-03 through solved IMG_2204 and IMG_2205 cameras onto the north deck edge left of the steps."},{"id":"o6","kind":"life_ring","x":-170.94,"z":16.86,"evidence":"photo:IMG_2204.jpg, IMG_2205.jpg (solved station camera)","note":"Moved 2026-12-03: casts through solved IMG_2204 and IMG_2205 cameras (0.37 m agreement) to the north-east deck edge north of the pump box; it previously stood ~4.8 m too far south."},{"id":"np-life-ring-west","kind":"life_ring","x":-178.35,"z":24.68,"evidence":"photo:IMG_2204.jpg, IMG_2206.jpg (solved station camera)","note":"Added 2026-12-03: third life ring on the south-west pool deck beside the Strelitzia clump (0.56 m agreement between IMG_2204 and IMG_2206)."},{"id":"o7","kind":"bird_of_paradise","x":-178.87,"z":26.5,"evidence":"photo:IMG_2204.jpg, IMG_2206.jpg (solved station camera)","note":"Moved 2026-12-03: tall left Strelitzia stem casts through solved IMG_2204 and IMG_2206 cameras (0.57 m agreement) to the lawn right against the south-west deck coping; it previously stood ~7.5 m too far north-west."},{"id":"o8","kind":"bird_of_paradise","x":-178.15,"z":26.19,"evidence":"photo:IMG_2204.jpg, IMG_2206.jpg (solved station camera)","note":"Moved 2026-12-03: right Strelitzia clump casts through solved IMG_2204 and IMG_2206 cameras (0.49 m agreement) right beside o7 against the south-west deck coping."},{"id":"o9","kind":"feathery_tree","x":-168.46,"z":11.7,"evidence":"photo:IMG_2204.jpg, IMG_2205.jpg (solved station camera)","note":"Moved 2026-11-15 with the north side re-trace: its trunk foot casts through the solved IMG_2205 camera to (-168.46, 11.7), on the lawn just south of the north paving. Its canopy overhangs the Calle Isabel route as photographed (canopyOverhangs, Dave 2026-11-16).","canopyOverhangs":true},{"id":"o10","kind":"feathery_tree","x":-163.66,"z":17.09,"evidence":"photo:reference/03-07 (north pool, sent in chat)","canopyOverhangs":true},{"id":"o12","kind":"gnarled_pollard","x":-175.35,"z":7,"turn":25,"evidence":"photo:IMG_2205.jpg, IMG_2204.jpg (solved station camera)","onTerrace":true,"note":"Moved 2026-11-15: both station cameras put the trunk at x -175.35 (IMG_2205 x 507, IMG_2204 x 1185), standing in the north patio in front of the grey awning; depth from the wall follows the photo (the single station fixes depth near the house fronts only to 1-2 m). Switched 2026-12-03 to gnarled_pollard (public/models/trees/gnarled-pollard.glb) to match the bare forked pollarded trunk photographed in IMG_2204 and IMG_2205."},{"id":"np-nw-terrace-tree","kind":"feathery_tree","x":-193.2,"z":20.6,"evidence":"photo:IMG_2204.jpg, IMG_2206.jpg (solved station camera)","onTerrace":true,"canopyOverhangs":true,"note":"Added 2026-12-03: large spreading feathery tree overhanging the north-west raised terrace dining table (IMG_2204 far left, IMG_2206 centre); trunk base cast onto the 1.93 m terrace floor."},{"id":"o13","kind":"yucca","x":-164.2,"z":22.45,"evidence":"photo:IMG_2204.jpg, IMG_2205.jpg (solved station camera)","note":"Moved 2026-11-15: the yucca's trunk base casts through the solved IMG_2205 camera to (-164.2, 22.5), on the lawn at Calle Isabel's edge just behind the white post; it was 6 m away.","canopyOverhangs":true},{"id":"o26","kind":"pool_steps","x":-125.57,"z":89.35,"evidence":"photo:reference/08-12 (middle pool, sent in chat)","steps":{"form":"curved","length":3.4,"wallAt":[-123.45,87.74]},"note":"IMG_2195 (camera not solved): three treads curving round the inside of the lobe end, with the double handrail o27 on the deck at their west end. Drawn curved along the wall from beside o27 into the north-east lobe end (steps.wallAt, read by eye from IMG_2195); the marker itself is unchanged."},{"id":"o27","kind":"pool_ladder","x":-125.17,"z":87.75,"evidence":"photo:reference/08-12 (middle pool, sent in chat)","fitting":"step-rail","note":"IMG_2195: a double handrail sloping down into the water at the west end of the curved steps (o26), not a ladder; drawn as the step handrail."},{"id":"o28","kind":"pool_ladder","x":-134.17,"z":92.55,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o29","kind":"life_ring","x":-121.37,"z":89.15,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o30","kind":"life_ring","x":-135.77,"z":95.35,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o31","kind":"bird_of_paradise","x":-136.77,"z":90.75,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o32","kind":"bird_of_paradise","x":-137.57,"z":92.35,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o33","kind":"bird_of_paradise","x":-136.37,"z":93.35,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o34","kind":"palm","x":-122.57,"z":81.95,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o35","kind":"pollarded_tree","x":-138.07,"z":82.45,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o36","kind":"feathery_tree","x":-142.07,"z":86.45,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o37","kind":"feathery_tree","x":-139.07,"z":98.45,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o38","kind":"feathery_tree","x":-126.07,"z":103.95,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o39","kind":"oleander","x":-141.57,"z":94.95,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o40","kind":"oleander","x":-140.77,"z":95.4,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o41","kind":"oleander","x":-139.97,"z":95.85,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o42","kind":"oleander","x":-139.17,"z":96.3,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o43","kind":"oleander","x":-138.37,"z":96.75,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o46","kind":"parasol","x":-135.07,"z":80.95,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o47","kind":"parasol","x":-118.07,"z":85.95,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"calle-elena-1","kind":"passage","x":-158.8,"z":41.2,"evidence":"photo:IMG_2255.jpg","note":"Covered walkway 'Calle Elena' through the terrace; it is the narrow 3 m x 9 m strip outline running WSW-ENE (axis about 240/060 deg). Round arch at each end, house doors both sides, pendant lantern, pebble mosaic in floor."},{"id":"calle-elena-2","kind":"sign","x":-157,"z":38.4,"evidence":"photo:IMG_2254.jpg","note":"Tile street sign 'CALLE ELENA 18 36' on the north wall of the passage, about 1.5 m in from the east arch, above the 'agua potable' hatch. ('CASA WILKES' house plaque is by the next door west.)"},{"id":"calle-elena-3","kind":"plant_pot","x":-162.58,"z":41.96,"evidence":"photo:IMG_2202.jpg","note":"Large terracotta pot with shrub, inside the passage against the north pillar of the west arch.","scale":0.8,"potOnly":true},{"id":"calle-elena-4","kind":"plant_pot","x":-161.85,"z":43.55,"evidence":"photo:IMG_2202.jpg","note":"Matching terracotta pot with shrub against the south pillar of the west arch.","scale":0.8,"potOnly":true},{"id":"calle-elena-5","kind":"yucca","x":-163.21,"z":44.44,"evidence":"photo:IMG_2202.jpg","note":"Slim dracaena: one trunk, one crown of strap leaves, in the bed on the south (left) side of the small court just west of the passage arch. Drawn by src/elena-walkway.ts.","ownModel":true},{"id":"calle-elena-7","kind":"tree","x":-149.3,"z":37,"evidence":"photo:IMG_2203.jpg","note":"Mature magnolia (round dark crown) in the hedge-edged bed directly opposite the east arch of the passage, about 6 m beyond it, in front of the white patio wall. Also the far tree in IMG_2200."},{"id":"calle-elena-8","kind":"tree","x":-147.2,"z":42.8,"evidence":"photo:IMG_2200.jpg","note":"Second mature magnolia in the same bed, roughly 6 m SSE of the first, same distance from the lane; position along the bed is +/- 3 m."},{"id":"calle-elena-12","kind":"lamp_post","x":-152.5,"z":59.3,"evidence":"photo:IMG_2252.jpg","note":"Tall dark-green lamp post with lantern on the south edge of the E-W lane, at the east side of the mouth of the path that runs SSE, just NW of the corner of the house at the bottom of the patch. Also in IMG_2196 (right foreground) and IMG_2220."},{"id":"calle-elena-14","kind":"bougainvillea","x":-154.6,"z":56.4,"evidence":"photo:IMG_2196.jpg","note":"Magenta bougainvillea over the patio wall on the north side of the E-W lane, left (west) of the brown patio door with two steps; seen from above in IMG_2220."},{"id":"main-pool-1","kind":"palm","x":-29.29,"z":113.31,"evidence":"photo:web-main-pool-2026-10-12","note":"Tall palms beside pool and across seaward lawn; approximate placement from supplied web views, not surveyed"},{"id":"main-pool-6","kind":"bird_of_paradise","x":-4.43,"z":86.72,"evidence":"photo:web-main-pool-2026-10-12","note":"Large banana-like leaves by toddler pool and terrace; approximate placement from supplied web views, not surveyed"},{"id":"main-pool-7","kind":"bird_of_paradise","x":-3.58,"z":90.75,"evidence":"photo:web-main-pool-2026-10-12","note":"Large banana-like leaves by toddler pool and terrace; approximate placement from supplied web views, not surveyed"},{"id":"main-pool-8","kind":"bird_of_paradise","x":4.07,"z":85.91,"evidence":"photo:web-main-pool-2026-10-12","note":"Large banana-like leaves by toddler pool and terrace; approximate placement from supplied web views, not surveyed"},{"id":"main-pool-12","kind":"life_ring","x":-30.06,"z":100.33,"evidence":"photo:web-main-pool-2026-10-12","note":"Life rings on pool deck; approximate placement from supplied web views, not surveyed"},{"id":"main-pool-13","kind":"life_ring","x":-17.34,"z":102.75,"evidence":"photo:web-main-pool-2026-10-12","note":"Life rings on pool deck; approximate placement from supplied web views, not surveyed. 2026-11-19 (Dave: wrong place): it stood on the pink path at (-20.74, 108.03). IMG_2765 shows this ring just beyond the palm, on the pool-edge fence; moved to the deck 0.9 m from the water there."},{"id":"main-pool-14","kind":"life_ring","x":1.73,"z":97.07,"evidence":"photo:web-main-pool-2026-10-12","note":"Life rings on pool deck; approximate placement from supplied web views, not surveyed"},{"id":"main-pool-15","kind":"pool_ladder","x":-27.78,"z":95.88,"evidence":"photo:web-main-pool-2026-10-12","note":"Steel access rails at main-pool edge; approximate placement from supplied web views, not surveyed"},{"id":"main-pool-16","kind":"pool_ladder","x":-6.78,"z":97.88,"evidence":"photo:web-main-pool-2026-10-12","note":"Steel access rails at main-pool edge; approximate placement from supplied web views, not surveyed"},{"id":"main-pool-17","kind":"pool_ladder","x":-26.77,"z":84.26,"evidence":"photo:web-main-pool-2026-10-12","note":"Steel access rails at main-pool edge; approximate placement from supplied web views, not surveyed"},{"id":"main-pool-18","kind":"blue_sun_lounger","x":-20.4,"z":120.1,"evidence":"photo:web-main-pool-2026-10-12","note":"Blue loungers grouped on the lawn; approximate placement from supplied web views, not surveyed 2026-12-03: moved from (-26.73, 125.41), which is on Calle Guillermo or in the walled gardens west of it, into the lawn strip between the lane and the pink path, where the Esri aerial (public/map/ground.jpg) shows the summer loungers as pale blue marks with two round parasols, about x -21 to -14, z 118 to 127. Position good to about 1 m on the aerial; the loungers are seasonal (the November photos IMG_2764, IMG_2765 show the strip empty)."},{"id":"main-pool-19","kind":"blue_sun_lounger","x":-16.8,"z":118.4,"evidence":"photo:web-main-pool-2026-10-12","note":"Blue loungers grouped on the lawn; approximate placement from supplied web views, not surveyed 2026-12-03: moved from (-24.98, 129.0), which is on Calle Guillermo or in the walled gardens west of it, into the lawn strip between the lane and the pink path, where the Esri aerial (public/map/ground.jpg) shows the summer loungers as pale blue marks with two round parasols, about x -21 to -14, z 118 to 127. Position good to about 1 m on the aerial; the loungers are seasonal (the November photos IMG_2764, IMG_2765 show the strip empty)."},{"id":"main-pool-20","kind":"blue_sun_lounger","x":-18.65,"z":123.7,"evidence":"photo:web-main-pool-2026-10-12","note":"Blue loungers grouped on the lawn; approximate placement from supplied web views, not surveyed 2026-12-03: moved from (-23.13, 123.66), which is on Calle Guillermo or in the walled gardens west of it, into the lawn strip between the lane and the pink path, where the Esri aerial (public/map/ground.jpg) shows the summer loungers as pale blue marks with two round parasols, about x -21 to -14, z 118 to 127. Position good to about 1 m on the aerial; the loungers are seasonal (the November photos IMG_2764, IMG_2765 show the strip empty)."},{"id":"main-pool-21","kind":"blue_sun_lounger","x":-15.05,"z":121.95,"evidence":"photo:web-main-pool-2026-10-12","note":"Blue loungers grouped on the lawn; approximate placement from supplied web views, not surveyed 2026-12-03: moved from (-21.38, 127.25), which is on Calle Guillermo or in the walled gardens west of it, into the lawn strip between the lane and the pink path, where the Esri aerial (public/map/ground.jpg) shows the summer loungers as pale blue marks with two round parasols, about x -21 to -14, z 118 to 127. Position good to about 1 m on the aerial; the loungers are seasonal (the November photos IMG_2764, IMG_2765 show the strip empty)."},{"id":"main-pool-22","kind":"blue_sun_lounger","x":-19.54,"z":121.9,"evidence":"photo:web-main-pool-2026-10-12","note":"Blue loungers grouped on the lawn; approximate placement from supplied web views, not surveyed"},{"id":"main-pool-23","kind":"blue_sun_lounger","x":-17.79,"z":125.5,"evidence":"photo:web-main-pool-2026-10-12","note":"Blue loungers grouped on the lawn; approximate placement from supplied web views, not surveyed"},{"id":"main-pool-24","kind":"blue_sun_lounger","x":-15.94,"z":120.15,"evidence":"photo:web-main-pool-2026-10-12","note":"Blue loungers grouped on the lawn; approximate placement from supplied web views, not surveyed"},{"id":"main-pool-25","kind":"blue_sun_lounger","x":-14.19,"z":123.74,"evidence":"photo:web-main-pool-2026-10-12","note":"Blue loungers grouped on the lawn; approximate placement from supplied web views, not surveyed"},{"id":"main-pool-34","kind":"parasol","x":-20.9,"z":121.8,"evidence":"photo:web-main-pool-2026-10-12","note":"Cream parasols among lawn loungers; approximate placement from supplied web views, not surveyed 2026-12-03: moved from (-20.46, 124.58), which is on Calle Guillermo or in the walled gardens west of it, into the lawn strip between the lane and the pink path, where the Esri aerial (public/map/ground.jpg) shows the summer loungers as pale blue marks with two round parasols, about x -21 to -14, z 118 to 127. Position good to about 1 m on the aerial; the loungers are seasonal (the November photos IMG_2764, IMG_2765 show the strip empty)."},{"id":"main-pool-37","kind":"bougainvillea","x":-37.18,"z":97.13,"evidence":"photo:web-main-pool-2026-10-12","note":"Flowering climbers beside white terrace walls; approximate placement from supplied web views, not surveyed"},{"id":"main-pool-38","kind":"bougainvillea","x":-3.42,"z":75.1,"evidence":"photo:web-main-pool-2026-10-12","note":"Flowering climbers beside white terrace walls; approximate placement from supplied web views, not surveyed"},{"id":"south-pool-1","kind":"pool_steps","x":-87.2,"z":185.5,"evidence":"photo:south-pool-01-looking-north-palm.jpg","note":"Steps with two long sloping steel handrails going down into the water from the north-east corner of the deck. Placed in the short straight-sided stub on the north-east of the surveyed pool outline, which is the only part of the outline that matches (the aerial shows a dark curved mark in the same stub). Also the rail at the near-left edge of south-pool-02 and the left-hand pair of rails in IMG_2188."},{"id":"south-pool-2","kind":"pool_ladder","x":-92.5,"z":187.7,"evidence":"photo:south-pool-02-looking-south-east-sea.jpg","note":"Two-hoop steel ladder on the deck tongue that pushes into the pool from the west (the notch in the west side of the surveyed outline), on its south edge about 0.5 m back from the tip. Rays from IMG_2188 (compass 171 deg) and from south-pool-02 both land within 0.5 m of this point; also the far-centre ladder in south-pool-01."},{"id":"south-pool-3","kind":"pool_ladder","x":-88,"z":192.6,"evidence":"photo:south-pool-02-looking-south-east-sea.jpg","note":"Steel ladder at the south end of the straight edge on the east side of the pointed deck tongue that enters the pool from the south (the V notch in the surveyed outline), i.e. the south-west corner of the south-east lobe. Seen far-left in south-pool-02, near-left in south-pool-01 and left of the pump box in IMG_2188; the three rays agree to about 1 m."},{"id":"south-pool-4","kind":"pump_box","x":-89.9,"z":193.5,"evidence":"photo:south-pool-02-looking-south-east-sea.jpg","note":"White louvred box about 1.5 m long with a blue notice on it, standing on the deck at the base of the pointed south tongue, just behind (south of) the V of the pool edge. Position from rays in south-pool-02, south-pool-01 and IMG_2188, which agree to under 1 m; it is on deck, about 1 m outside the water outline."},{"id":"south-pool-5","kind":"life_ring","x":-86.3,"z":183.5,"evidence":"photo:IMG_2188.jpg","note":"Orange life ring on a post at the north-east edge of the deck, beside the frosted screen by the steps. Ray from IMG_2188 (left of the frosted panels) crossed with the deck edge read from the aerial; the ray from south-pool-01 (ring at far right) lands about 1 m east of this."},{"id":"south-pool-6","kind":"life_ring","x":-86.1,"z":195.1,"evidence":"photo:IMG_2188.jpg","note":"Orange life ring on a post at the south-south-east edge of the deck, left of the ladder as seen from the north. Rays from IMG_2188 and south-pool-02 cross the aerial deck edge within 0.5 m of each other here. One of the two tall curved shower posts stands just behind it."},{"id":"south-pool-7","kind":"life_ring","x":-95,"z":188.5,"evidence":"photo:south-pool-02-looking-south-east-sea.jpg","note":"Orange life ring on a post at the west edge of the deck, next to frosted glass panels and just beyond the base of the west ladder tongue. Rays from south-pool-02, south-pool-01 and IMG_2188 spread over about 1.5 m; placed on the deck edge read from the aerial."},{"id":"south-pool-9","kind":"palm","x":-109.4,"z":173.3,"evidence":"photo:south-pool-01-looking-north-palm.jpg","note":"Very large palm with a thick trunk and heavy crown (Canary type), standing beyond the north end of the terrace west of the pool, by the cross path. In south-pool-01 it is about 6 deg right of the far end of that terrace; the two ways of fixing the bearing (pool fittings, and the terrace end) give rays that pass either side of the one big dark crown on the aerial, about 5 m across and centred here after adding 1 m to x. The palm-frond shadow across the foreground lawn of south-pool-03 fits a big palm at this spot."},{"id":"south-pool-10","kind":"hedge","x":-92.2,"z":202.6,"evidence":"photo:IMG_2188.jpg","note":"Clipped green hedge about 1.5 m high along the front of the patios of the terrace west of the pool; this run starts just north of the end pavilion and passes in front of the barred window and the big arched gate (metre 1 of 8, south to north). Along-run position from rays in IMG_2188 and south-pool-02, which agree to about 1 m; the line is set about 3 m out from the surveyed house face, behind the low white wall, since the photos show wall, a strip of lawn, then hedge."},{"id":"south-pool-11","kind":"hedge","x":-92.7,"z":201.7,"evidence":"photo:IMG_2188.jpg","note":"Clipped green hedge about 1.5 m high along the front of the patios of the terrace west of the pool; this run starts just north of the end pavilion and passes in front of the barred window and the big arched gate (metre 2 of 8, south to north). Along-run position from rays in IMG_2188 and south-pool-02, which agree to about 1 m; the line is set about 3 m out from the surveyed house face, behind the low white wall, since the photos show wall, a strip of lawn, then hedge."},{"id":"south-pool-12","kind":"hedge","x":-93.3,"z":200.8,"evidence":"photo:IMG_2188.jpg","note":"Clipped green hedge about 1.5 m high along the front of the patios of the terrace west of the pool; this run starts just north of the end pavilion and passes in front of the barred window and the big arched gate (metre 3 of 8, south to north). Along-run position from rays in IMG_2188 and south-pool-02, which agree to about 1 m; the line is set about 3 m out from the surveyed house face, behind the low white wall, since the photos show wall, a strip of lawn, then hedge."},{"id":"south-pool-13","kind":"hedge","x":-93.8,"z":199.9,"evidence":"photo:IMG_2188.jpg","note":"Clipped green hedge about 1.5 m high along the front of the patios of the terrace west of the pool; this run starts just north of the end pavilion and passes in front of the barred window and the big arched gate (metre 4 of 8, south to north). Along-run position from rays in IMG_2188 and south-pool-02, which agree to about 1 m; the line is set about 3 m out from the surveyed house face, behind the low white wall, since the photos show wall, a strip of lawn, then hedge."},{"id":"south-pool-14","kind":"hedge","x":-94.4,"z":199,"evidence":"photo:IMG_2188.jpg","note":"Clipped green hedge about 1.5 m high along the front of the patios of the terrace west of the pool; this run starts just north of the end pavilion and passes in front of the barred window and the big arched gate (metre 5 of 8, south to north). Along-run position from rays in IMG_2188 and south-pool-02, which agree to about 1 m; the line is set about 3 m out from the surveyed house face, behind the low white wall, since the photos show wall, a strip of lawn, then hedge."},{"id":"south-pool-15","kind":"hedge","x":-94.9,"z":198.1,"evidence":"photo:IMG_2188.jpg","note":"Clipped green hedge about 1.5 m high along the front of the patios of the terrace west of the pool; this run starts just north of the end pavilion and passes in front of the barred window and the big arched gate (metre 6 of 8, south to north). Along-run position from rays in IMG_2188 and south-pool-02, which agree to about 1 m; the line is set about 3 m out from the surveyed house face, behind the low white wall, since the photos show wall, a strip of lawn, then hedge."},{"id":"south-pool-16","kind":"hedge","x":-95.5,"z":197.2,"evidence":"photo:IMG_2188.jpg","note":"Clipped green hedge about 1.5 m high along the front of the patios of the terrace west of the pool; this run starts just north of the end pavilion and passes in front of the barred window and the big arched gate (metre 7 of 8, south to north). Along-run position from rays in IMG_2188 and south-pool-02, which agree to about 1 m; the line is set about 3 m out from the surveyed house face, behind the low white wall, since the photos show wall, a strip of lawn, then hedge."},{"id":"south-pool-17","kind":"hedge","x":-96,"z":196.3,"evidence":"photo:IMG_2188.jpg","note":"Clipped green hedge about 1.5 m high along the front of the patios of the terrace west of the pool; this run starts just north of the end pavilion and passes in front of the barred window and the big arched gate (metre 8 of 8, south to north). Along-run position from rays in IMG_2188 and south-pool-02, which agree to about 1 m; the line is set about 3 m out from the surveyed house face, behind the low white wall, since the photos show wall, a strip of lawn, then hedge."},{"id":"south-pool-18","kind":"hedge","x":-97.3,"z":194,"evidence":"photo:south-pool-02-looking-south-east-sea.jpg","note":"Next block of the same clipped patio hedge, north of a gap for a patio entrance, in front of the three-arch shuttered arcade (metre 1 of 3, south to north). From south-pool-02 only; the gap either side could be 1 to 2 m out along the line."},{"id":"south-pool-19","kind":"hedge","x":-97.8,"z":193.2,"evidence":"photo:south-pool-02-looking-south-east-sea.jpg","note":"Next block of the same clipped patio hedge, north of a gap for a patio entrance, in front of the three-arch shuttered arcade (metre 2 of 3, south to north). From south-pool-02 only; the gap either side could be 1 to 2 m out along the line."},{"id":"south-pool-20","kind":"hedge","x":-98.3,"z":192.3,"evidence":"photo:south-pool-02-looking-south-east-sea.jpg","note":"Next block of the same clipped patio hedge, north of a gap for a patio entrance, in front of the three-arch shuttered arcade (metre 3 of 3, south to north). From south-pool-02 only; the gap either side could be 1 to 2 m out along the line."},{"id":"south-pool-22","kind":"oleander","x":-89.6,"z":173.2,"evidence":"photo:IMG_2188.jpg","note":"Oleander hedge (narrow leaves, one pink flower) filling the foreground of IMG_2188, along the lawn edge of the patio the photo was taken from. Placed 1.5 m in front of the camera, whose position I fixed at about (-90, 171.5) from the pool fittings and then nudged to the patio edge seen on the aerial; good to about 2.5 m."},{"id":"enrique-steps-1","kind":"yucca","x":-29.42,"z":103.24,"evidence":"photo:web photos of the steps to Enrique's, sent by Dave 2026-10-13 (not bundled)","note":"Spiky clump in the planting bed beside the steps; position approximate"},{"id":"enrique-steps-2","kind":"bird_of_paradise","x":-30.02,"z":101.32,"evidence":"photo:web photos of the steps to Enrique's, sent by Dave 2026-10-13 (not bundled)","note":"Broad-leaved clump in the same bed; position approximate"},{"id":"enrique-steps-3","kind":"yucca","x":-31.31,"z":100.05,"evidence":"photo:web photos of the steps to Enrique's, sent by Dave 2026-10-13 (not bundled)","note":"Spiky clump at the top of the bed; position approximate"},{"id":"dali-strelitzia-1","kind":"bird_of_paradise","x":-180.66,"z":89.76,"evidence":"photo:IMG_3083.jpg, IMG_3082.jpg, IMG_3084.jpg","note":"Flowering Strelitzia nicolai clump in the lawn strip about 1 m west of the path kerb, beside the camera of IMG_3082-3084 (IMG_3083 close-up). Placed from IMG_3082-3085 (19 Nov 2026) in the footpath's own frame: the camera station is the GPS pin projected onto the modelled house-side path centreline (data/dali_cervantes_threshold.json), distances read from ground rows under a 1.5 m camera height and the path's vanishing point. Station ±3.5 m along the path (GPS), ±0.7 m across.","canopyOverhangs":true},{"id":"dali-strelitzia-2","kind":"bird_of_paradise","x":-183.71,"z":82.68,"evidence":"photo:IMG_3084.jpg","note":"Two-stem Strelitzia nicolai clump about 8 m north-west along the path, 0.5 m into the lawn from the kerb (IMG_3084). Placed from IMG_3082-3085 (19 Nov 2026) in the footpath's own frame: the camera station is the GPS pin projected onto the modelled house-side path centreline (data/dali_cervantes_threshold.json), distances read from ground rows under a 1.5 m camera height and the path's vanishing point. Station ±3.5 m along the path (GPS), ±0.7 m across.","canopyOverhangs":true},{"id":"dali-strelitzia-3","kind":"bird_of_paradise","x":-175.39,"z":102.21,"evidence":"photo:IMG_3082.jpg","note":"The tall Strelitzia nicolai clump about 13 m south along the path, mid-lawn (IMG_3082; distance from its height, ±3 m). Stands on the lawn strip continued south in data/dali_strip_levels.json. Placed from IMG_3082-3085 (19 Nov 2026) in the footpath's own frame: the camera station is the GPS pin projected onto the modelled house-side path centreline (data/dali_cervantes_threshold.json), distances read from ground rows under a 1.5 m camera height and the path's vanishing point. Station ±3.5 m along the path (GPS), ±0.7 m across.","canopyOverhangs":true},{"id":"dali-strelitzia-4","kind":"bird_of_paradise","x":-171.48,"z":108.08,"evidence":"photo:IMG_3082.jpg","note":"Further Strelitzia nicolai clump about 20 m south, near the kerb (IMG_3082; ±4 m). Placed from IMG_3082-3085 (19 Nov 2026) in the footpath's own frame: the camera station is the GPS pin projected onto the modelled house-side path centreline (data/dali_cervantes_threshold.json), distances read from ground rows under a 1.5 m camera height and the path's vanishing point. Station ±3.5 m along the path (GPS), ±0.7 m across.","canopyOverhangs":true},{"id":"dali-jacaranda-1","kind":"feathery_tree","x":-177.93,"z":99.12,"evidence":"photo:IMG_3082.jpg","note":"Gnarled, leaning jacaranda with fern-like leaves at the west edge of the lawn strip by the parked cars, about 9 m south along the path (IMG_3082); its canopy hangs over the path and the bays. Placed from IMG_3082-3085 (19 Nov 2026) in the footpath's own frame: the camera station is the GPS pin projected onto the modelled house-side path centreline (data/dali_cervantes_threshold.json), distances read from ground rows under a 1.5 m camera height and the path's vanishing point. Station ±3.5 m along the path (GPS), ±0.7 m across.","canopyOverhangs":true},{"id":"dali-loquat-1","kind":"tree","x":-179.02,"z":84.49,"evidence":"photo:IMG_3085.jpg, IMG_3084.jpg","note":"Loquat in the front garden east of the path, overhanging the path above the garden wall (IMG_3085, top right of IMG_3084). Trunk hidden behind the wall: position ±2 m. Placed from IMG_3082-3085 (19 Nov 2026) in the footpath's own frame: the camera station is the GPS pin projected onto the modelled house-side path centreline (data/dali_cervantes_threshold.json), distances read from ground rows under a 1.5 m camera height and the path's vanishing point. Station ±3.5 m along the path (GPS), ±0.7 m across.","canopyOverhangs":true},{"id":"cervantes-apron-fan-palms","kind":"fan_palm","x":-188.4,"z":75.6,"evidence":"photo:IMG_3088.jpg, IMG_3087.jpg","note":"Clump of multi-trunked Mediterranean fan palms in the raised white planter on the north side of the Cervantes apron, at the south tip of the lawn strip (IMG_3087, IMG_3088). They stand in the raised lawn bed, whose apron end is the planter (data/dali_strip_levels.json); src/dali-strip-levels.ts lifts them onto its surface. ±1.5 m.","canopyOverhangs":true},{"id":"dali-north-fan-palms","kind":"fan_palm","x":-197.62,"z":59.46,"evidence":"photo:IMG_3089.jpg, IMG_3086.jpg","note":"Fan palm clump in the parking-side planted bed immediately north of the sloped white wing wall and west of the Dalí footpath (IMG_2477, IMG_2267, IMG_3089, IMG_3086).","canopyOverhangs":true},{"id":"dali-cycad-1","kind":"cycad","x":-185.2,"z":73,"evidence":"photo:IMG_3086.jpg","note":"Sago cycad in the front garden east of the footpath just north of the apron (IMG_3086, right). ±1.5 m."},{"id":"miguel-banana-1","kind":"banana","x":-170.47,"z":63.99,"evidence":"photo:IMG_3092.jpg, IMG_3090.jpg","note":"Banana plant with a fruit bunch and purple bud in a garden north of Calle de Miguel, behind the lane's north garden wall (IMG_3092, IMG_3090). Placed from the lane, not the phone compass: in each photo the lane's vanishing point gives the true heading (the compasses read 3-8 degrees low), and the plant stands 14 degrees left of the lane in IMG_3092 and 9.7 degrees left in IMG_3090. Those two angles put it 20 m along the lane from its Dalí end and 3.3 m north of the lane centre, good to about ±1 m across and ±3 m along. The first estimate (-175.3, 65.6) stood on the lane side of the garden wall in game. turn -45 faces the photographed side of the model (glTF +z) towards the lane to the south-west.","canopyOverhangs":true,"turn":-45}]`);function mf(e,o,t=!1){const s=Math.max(96,Math.round(512/o*.22)),a=document.createElement("canvas");a.width=512,a.height=s;const c=a.getContext("2d");c.fillStyle="#e9e6dc",c.fillRect(0,0,512,s);const h=Math.max(1,Math.round(o/.15));c.strokeStyle="rgba(120,120,110,0.55)",c.lineWidth=2;for(let u=1;u<h;u++)c.beginPath(),c.moveTo(u/h*512,0),c.lineTo(u/h*512,s),c.stroke();if(c.strokeStyle="#1d3f8f",c.lineWidth=s*.06,c.strokeRect(s*.07,s*.07,512-s*.14,s-s*.14),c.fillStyle="#1d3f8f",c.font="600 "+Math.round(s*.5)+"px Georgia, 'Times New Roman', serif",c.textAlign="center",c.textBaseline="middle",c.fillText(e,512/2,s*.54,512*.86),e==="CALLE ELENA 18 36"){c.clearRect(0,0,512,s);let u=0;for(const m of e.split(" ")){const w=m.length*34;c.fillStyle="#14181e",c.fillRect(u,15,w,66),c.fillStyle="#faf9ed",c.font="bold 44px Georgia, serif",c.fillText(m,u+w/2,50,w-6),u+=w+12}}if(t||e==="CALLE DE ELENA"||e==="CALLE MIGUEL 1 19"){const u=512/e.length;c.clearRect(0,0,512,s),c.font="bold "+Math.round(s*.81)+"px Georgia, serif",[...e].forEach((m,w)=>{m!==" "&&(c.fillStyle="#181923",c.fillRect(w*u+1,0,u-2,s),c.fillStyle="#fffced",c.fillText(m,(w+.5)*u,s*.54,u-5))})}const i=new r1(a);return i.colorSpace=Tr,i.anisotropy=4,i}function jn(e,o=18){return new i2(e.map(([t,n])=>new De(t,n)),o)}const xr=[-.57,-.834];function vf(e,o,t){const n=(d,r,f,l,...b)=>{const g=new oo;g.name=d,g.position.set(r,Br(r,f),f);for(const x of b)x.castShadow=x.receiveShadow=!0,g.add(x);o.add(g),t.push({x:r,z:f,r:l})},s=cc.bollards.find(d=>d.id==="np-bollard-east"),a=jn([[.12,-.015],[.12,.025],[.115,.033],[.1,.033],[.096,.052],[.09,.06],[.09,.288],[.093,.292],[.093,.31],[.088,.315],[0,.315]],24),c=jn([[.08,.312],[.08,.465],[.077,.49],[.066,.512],[.048,.528],[.026,.537],[0,.54]],24);n(s.id,s.at[0]+.191,s.at[1],.12,new B0(a,e.ironGreen),new B0(c,e.ceramicWhite));const i=X2.find(d=>d.id==="o13"),u=new I0;for(let d=0;d<27;d++){const r=d*2*Math.PI/27,f=Math.sin(r),l=-Math.cos(r);u.seed=d/27,u.obox(.22*f,.22*l,-l,f,.039,.028,d%9===0?-.015:.16,.747)}const m=jn([[0,.17],[.2,.17],[.207,.18],[.207,.758],[.194,.758],[.194,.198],[0,.198]],36),w=jn([[.203,.745],[.231,.745],[.236,.751],[.236,.773],[.229,.78],[.193,.78],[.188,.775],[.188,.746],[.196,.746]],36);n("o13-bin",i.x+xr[0],i.z+xr[1],.24,new B0(u.build(),e.timberBench),new B0(m,e.ironBlack),new B0(w,e.steel))}function gf(){const e=[[428,-8,180],[430,-6,90],[430,8,90],[425,13,0],[329,13,0],[325,10,-50],[323,4,0],[318,4,0],[315,8,35],[312,9,0],[106,9,0],[102,13,0],[96,13,0],[92,9,0],[69,9,0],[65,13,0],[60,13,0],[56,9,0]],o=new I0,t=64,n=o.vertex([0,-.008,0],[0,-1,0],0,0),s=o.vertex([0,.009,0],[0,1,0],0,0);let a=[];for(const[i,u,m]of e){const w=m*Math.PI/180,d=Array.from({length:t},(r,f)=>{const l=2*Math.PI*f/t,b=Math.cos(l),g=Math.sin(l),x=b*i/1e3,v=g*i/1e3;return o.vertex([x,u/1e3,v],[b*Math.sin(w),Math.cos(w),g*Math.sin(w)],x,v)});for(let r=0;r<t;r++){const f=(r+1)%t;a.length?(o.tri(a[r],d[r],d[f]),o.tri(a[r],d[f],a[f])):o.tri(n,d[r],d[f])}a=d}for(let i=0;i<t;i++)o.tri(s,a[(i+1)%t],a[i]);const c=P0({key:"elena-lawn-cover",surface:`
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
}`}),h=new B0(o.build(),c);return h.name="elena-lawn-cover",h.position.set(-154.68,.098,61.42),h.receiveShadow=!0,h}function wf(e,o){const t=new oo;t.name="props";const n=[],s=[];for(const v of o.signs){const M=v.h??(v.text.length<=3?.18:.22),z=new sr(v.w,M),k=J1(mf(v.text,v.w,v.darkTiles),new S0(.8,.8,.76),"sign-"+v.text.replace(/\s/g,"")),p=new B0(z,k);p.position.set(v.x+v.nx*.012,v.y,v.z+v.nz*.012),p.lookAt(v.x+v.nx,v.y,v.z+v.nz),t.add(p)}const a=jn([[0,0],[.17,0],[.2,.05],[.25,.42],[.28,.46],[.29,.5],[.255,.5],[.23,.46],[0,.44]]),c=jn([[0,0],[.11,0],[.13,.04],[.16,.28],[.18,.31],[.15,.31],[0,.29]]),h=jn([[0,0],[.12,0],[.2,.12],[.24,.3],[.2,.48],[.16,.52],[.18,.55],[.14,.55],[0,.5]]),i=jn([[0,0],[.22,0],[.27,.035],[.255,.04],[.2,.012],[0,.012]],24),u=[[0,0],[.17,0],[.18,.023],[.185,.07],[.245,.41],[.265,.417],[.272,.476],[.268,.486],[.249,.486],[.232,.436],[0,.436]],m=jn(u,32),w=m.getIndex().array,d=(u.length-1)*6,r=[],f=[];for(let v=0;v<w.length;v+=d){const M=v+d;r.push(...w.subarray(v,M-6)),f.push(...w.subarray(M-6,M))}m.setIndex(r.concat(f)),m.clearGroups(),m.addGroup(0,r.length,0),m.addGroup(r.length,f.length,1);const l=P0({key:"elena-arch-clay",surface:`PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
      PS s = newPS();
      float height = wp.y - ${M0.toFixed(4)};
      float south = 1.0 - step(0.0, dot(wp.xz - vec2(${k0.ox},${k0.oz}), vec2(${k0.cx},${k0.cz})));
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
    }`}),b=(v,M,z,k,p="none",y=!1,S=0)=>{const P=S?new B0(m,[l,e.soil]):new B0(y?h:k?a:c,y?e.ceramicBlue:e.pot);S&&!k&&P.scale.set(.66,.64,.66),P.position.set(v,M+(S?.012*(k?1:.7):.03),z);const T=new B0(i,S?l:e.pot);T.position.set(v,M,z),T.scale.setScalar(k?1:.7),T.receiveShadow=!0,t.add(T),P.rotation.y=v*3.1,P.castShadow=!0,P.receiveShadow=!0,t.add(P);const E=k?.5:y?.55:.31;n.push({x:v,y:M+E+(S&&k?.47-S*.055:k?.45:.26),z,r:S&&k?.46:k?.48:.28,n:k?520:180,flower:p,hall:!!S}),s.push({x:v,z,r:k?.38:.25})};for(const v of[-1,1]){const[M,z]=nt(k0,8.25,v);b(M,M0,z,!0,"none",!1,v)}const g=new I0,x=new I0;for(const[v,M]of[[9.55,-.91],[10.08,.92],[11.15,-.93],[11.55,.94]]){const[z,k]=nt(k0,v,M),p=(y,S,P,T,E,A,_)=>{const[G,q]=nt(k0,v+S,M+P);y.obox(G,q,k0.ax,k0.az,T,E,M0+A,M0+_)};p(g,0,0,.677,.395,0,.255),p(x,0,0,.636,.357,.255,.292);for(const y of[-1,1])p(g,y*.33,0,.04,.42,.255,.314),p(g,0,y*.19,.62,.04,.255,.314);s.push({x:z,z:k,r:.25}),n.push({x:z,y:M0+.57,z:k,r:.28,n:180,flower:"none",hall:!0});for(let y=0;y<3;y++){const[S,P]=nt(k0,v+.24*y,M);n.push({x:S,y:M0+.81+y*.23+(M>0?.12:0),z:P,r:.34+.03*y,n:235,hall:!0})}}for(const v of[new B0(g.build(),e.painted),new B0(x.build(),e.soil)])v.castShadow=v.receiveShadow=!0,v.name="elena-hedge-bed",t.add(v);for(const[v,M,z]of[[1.78,-ve+.35,!0],[1.68,ve-.35,!0],[5.6,-ve+.3,!1]]){const[k,p]=nt(Fe,v,M);b(k,te,p,z,"none",!z)}for(const v of[-1,1]){const[M,z]=nt(Te,Ao-1.72,v*.86);b(M,te,z,!1,"red")}for(const[v,M]of[[-150.6,46.7],[-158.6,26.6],[-146,47.6]])b(v,0,M,!1,"red");{const v=new I0,[M,z]=nt(Fe,5.75,ve-.28),k=Fe.ax,p=Fe.az;for(let S=-2;S<=2;S++)v.obox(M+Fe.cx*S*.082,z+Fe.cz*S*.082,k,p,1.5,.074,.42,.46);for(const S of[.55,.67,.79])v.obox(M+Fe.cx*.17,z+Fe.cz*.17,k,p,1.5,.045,S,S+.105);for(const S of[-.65,.65])v.obox(M+k*S,z+p*S,k,p,.06,.4,0,.42),v.obox(M+k*S+Fe.cx*.17,z+p*S+Fe.cz*.17,k,p,.05,.05,.42,.9);const y=new B0(v.build().translate(0,te,0),e.timberBench);y.castShadow=!0,y.receiveShadow=!0,t.add(y),s.push({x:M+k*.5,z:z+p*.5,r:.35},{x:M-k*.5,z:z-p*.5,r:.35})}return t.add(gf()),vf(e,t,s),{group:t,balls:n,obstacles:s}}class ko{constructor(o,t,n=!0){i0(this,"mats",[]);i0(this,"cols",[]);this.geo=o,this.mat=t,this.cast=n}add(o,t){this.mats.push(o.clone()),this.cols.push(t.clone())}build(o){if(!this.mats.length)return null;const t=new Gr(this.geo,this.mat,this.mats.length);for(let n=0;n<this.mats.length;n++)t.setMatrixAt(n,this.mats[n]),t.setColorAt(n,this.cols[n]);return t.instanceMatrix.needsUpdate=!0,t.instanceColor&&(t.instanceColor.needsUpdate=!0),t.castShadow=this.cast,t.receiveShadow=!0,t.name=o,t.computeBoundingSphere(),t}}function A1(e=.42){const o=[[0,0],[e*.45,.25],[e*.5,.5],[e*.32,.78],[0,1],[-e*.32,.78],[-e*.5,.5],[-e*.45,.25]],t=[],n=[],s=[];for(const[h,i]of o)t.push(h,i,-Math.abs(h)*.35),n.push(h/e+.5,i),s.push(0,0,1);const a=[];for(let h=1;h<o.length-1;h++)a.push(0,h,h+1);const c=new Fo;return c.setAttribute("position",new ye(t,3)),c.setAttribute("normal",new ye(s,3)),c.setAttribute("uv",new ye(n,2)),c.setIndex(a),c.computeVertexNormals(),c}function Zc(e=.16,o=.5){const t=[[0,0],[e*.5,.12],[e*.48,.45],[e*.28,.78],[0,1],[-e*.28,.78],[-e*.48,.45],[-e*.5,.12]],n=[],s=[];for(const[h,i]of t)n.push(h,i,-Math.abs(h)*o-i*i*.12),s.push(h/e+.5,i);const a=[];for(let h=1;h<t.length-1;h++)a.push(0,h,h+1);const c=new Fo;return c.setAttribute("position",new ye(n,3)),c.setAttribute("uv",new ye(s,2)),c.setIndex(a),c.computeVertexNormals(),c}function Kc(e=3){const o=[],t=[],n=[];for(let a=0;a<e;a++){const c=a/e*Math.PI*2,h=o.length/3,i=[[0,0,0]];for(let u=0;u<=6;u++){const m=(u/6-.5)*1.6,w=1-Math.abs(m)*.3,d=c+m*.55;i.push([Math.cos(d)*w,Math.sin(d)*w,.25+Math.abs(m)*.1])}for(const u of i)o.push(u[0],u[2],u[1]),t.push(.5+u[0]*.5,.5+u[1]*.5);for(let u=1;u<i.length-1;u++)n.push(h,h+u,h+u+1)}const s=new Fo;return s.setAttribute("position",new ye(o,3)),s.setAttribute("uv",new ye(t,2)),s.setIndex(n),s.computeVertexNormals(),s}function xf(e=22,o=.75){const t=[],n=[],s=[],c=t.length/3;t.push(-.012,0,0,.012,0,0,.008,.55,0,-.008,.55,0),n.push(.45,0,.55,0,.55,.3,.45,.3),s.push(c,c+1,c+2,c,c+2,c+3);for(let i=0;i<e;i++){const u=(i/(e-1)-.5)*Math.PI*1.25,m=Math.sin(u),w=Math.cos(u),d=o*(.94+.06*Math.cos(8.4*i)),r=t.length/3,f=b=>-b*b*(.14+.04*Math.sin(4*i))*(.6+Math.abs(u)),l=4;for(let b=0;b<=l;b++){const g=b/l,x=g*d,v=[.003,.021,.018,.014,.004][b],M=m*x,z=.55+w*x,k=f(g)+Math.abs(m)*.05*g;t.push(M-w*v,z+m*v,k,M,z,k+v*.52,M+w*v,z-m*v,k-v*.15),n.push(0,g,.5,g,1,g)}for(let b=0;b<l;b++)for(let g=0;g<2;g++){const x=r+b*3+g;s.push(x,x+1,x+4,x,x+4,x+3)}}const h=new Fo;return h.setAttribute("position",new ye(t,3)),h.setAttribute("uv",new ye(n,2)),h.setIndex(s),h.computeVertexNormals(),h}function bf(e=2.6,o=34){const t=[],n=[],s=[],a=u=>new et(0,e*(.42*Math.sin(u*Math.PI*.62)-.3*u*u),-u*e),c=u=>a(Math.min(1,u+.01)).sub(a(Math.max(0,u-.01))).normalize();{const m=t.length/3;for(let w=0;w<=14;w++){const d=w/14,r=a(d),f=.035*(1-d*.8);t.push(r.x-f,r.y+.01,r.z,r.x+f,r.y+.01,r.z),n.push(.45,d,.55,d)}for(let w=0;w<14;w++){const d=m+w*2;s.push(d,d+1,d+3,d,d+3,d+2)}}const h=new et(0,1,0);for(let u=0;u<o;u++){const m=.1+u/o*.88,w=a(m),d=c(m);for(const r of[-1,1]){const f=(.7*Math.sin(Math.min(1,m*1.05+.08)*Math.PI)+.14)*(.9+.2*((u*7+(r>0?3:0))%5)/5),l=new et(r*.78,.3-m*.35,0).addScaledVector(d,.5).normalize(),b=t.length/3,g=3;for(let x=0;x<=g;x++){const v=x/g,M=w.clone().addScaledVector(l,f*v).addScaledVector(h,-.22*f*v*v),z=.042*(1-v*.75);t.push(M.x-d.x*z,M.y-d.y*z,M.z-d.z*z,M.x+d.x*z,M.y+d.y*z+.004,M.z+d.z*z),n.push(0,v,1,v)}for(let x=0;x<g;x++){const v=b+x*2;s.push(v,v+1,v+3,v,v+3,v+2)}}}const i=new Fo;return i.setAttribute("position",new ye(t,3)),i.setAttribute("uv",new ye(n,2)),i.setIndex(s),i.computeVertexNormals(),i}function yf(){const e=[],o=[],t=[],n=c=>new et(.03*Math.sin(c*5),.1*c-.3*c*c,-.5*c),s=new et(0,1,0);for(let c=0;c<6;c++){const h=c===5?.12:c%2?1:-1,i=n(.12+c*.176),u=new et(h*.85,.12,c===5?-1:-.55).normalize(),m=.3-.012*c,w=new et().crossVectors(u,s).normalize();for(let d=0;d<6;d++){const r=(d+1)/6,f=i.clone().addScaledVector(u,m*r).addScaledVector(s,-.17*r*r),l=.098*(1-.45*Math.abs(r-.45));for(const b of[-1,1]){const g=w.clone().multiplyScalar(b).addScaledVector(u,.35).addScaledVector(s,-.22).normalize(),x=u.clone().multiplyScalar(l*.24),v=e.length/3,M=f.clone().addScaledVector(g,l*.5),z=f.clone().addScaledVector(g,l);for(const k of[f,M.clone().add(x),z,M.clone().sub(x)])e.push(k.x,k.y,k.z);o.push(.5,0,1,.5,.5,1,0,.5),t.push(v,v+1,v+2,v,v+2,v+3)}}}const a=new Fo;return a.setAttribute("position",new ye(e,3)),a.setAttribute("uv",new ye(o,2)),a.setIndex(t),a.computeVertexNormals(),a}const Ss=new Oe,la=new as,ha=new l2,Ka=new et,Ps=new et;function q0(e,o,t,n,s,a,c,h,i){ha.set(s,a,c,"YXZ"),la.setFromEuler(ha),Ka.set(o,t,n),Ps.set(h,h,h),Ss.compose(Ka,la,Ps),e.add(Ss,i)}function O0(e,o=0){return o===1?new S0(I(e,.04,.075),I(e,.12,.2),I(e,.03,.055)):o===2?new S0(I(e,.09,.15),I(e,.18,.27),I(e,.045,.08)):new S0(I(e,.05,.11),I(e,.15,.27),I(e,.03,.065))}function bn(e){return new S0(I(e,.55,.78),I(e,.015,.05),I(e,.2,.36))}function Mf(e,o,t,n,s=[]){const a=new oo;a.name="foliage";const c=v0(20261212),h=new ko(A1(),e.leaves),i=new ko(A1(.55),e.leaves),u=new ko(A1(.7),e.leaves),m=new ko(Kc(3),e.bracts),w=new ko(Kc(5),e.bracts,!1),d=new ko(xf(),e.fronds),r=new ko(bf(),e.fronds),f=new ko(Zc(.16),e.fronds),l=new ko(yf(),e.leaves),b=new ko(Zc(.05,.2),e.leaves,!1),g=[],x=[],v=new ko(Kc(3),e.bracts,!1),M=new ko(A1(.5),e.bark,!1),z=new ko(Zc(.035,.15),e.leaves,!0),k=v0(4242),p=new I0,y=[],S=[],P=[],T=[],E=[],A=[],_=Math.max(.3,t),G=(L,N,Z,Q,X,st,at,ht,zt=y)=>{const dt=Math.hypot(Q-L,X-N,st-Z),Pt=new jo(ht,at,dt,7,1,!0);Pt.translate(0,dt/2,0);const $t=new et(Q-L,X-N,st-Z).normalize();Pt.applyQuaternion(new as().setFromUnitVectors(new et(0,1,0),$t)),Pt.translate(L,N,Z),zt.push(Pt)},q=(L,N)=>.055*Math.sin(18*L.x+13*L.y+22*L.z+N),R=(L,N,Z,Q,X)=>{const st=new Ko(Q,Q>.3?2:1),at=st.getAttribute("position");for(let ht=0;ht<at.count;ht++){const zt=new et().fromBufferAttribute(at,ht),dt=1+q(zt,L);at.setXYZ(ht,zt.x*dt,zt.y*dt*X,zt.z*dt)}st.translate(L,N,Z),g.push(st)},D=(L,N,Z,Q,X,st,at=h,ht=.09,zt,dt=c)=>{R(L,N,Z,Q*.94,.85);const Pt=Math.round(X*_);for(let $t=0;$t<Pt;$t++){const Ct=dt()*2-1,wt=dt()*Math.PI*2,vt=Q*(.79+.14*Math.cbrt(dt())),St=Math.sqrt(1-Ct*Ct)*Math.cos(wt),Dt=Math.sqrt(1-Ct*Ct)*Math.sin(wt),Gt=L+St*vt,It=N+Ct*vt*.85,Rt=Z+Dt*vt;if(!(It<.02))if(zt&&dt()<zt.frac)q0(zt.sc,Gt,It,Rt,dt()*6,dt()*6,dt()*6,zt.size*I(dt,.7,1.3),zt.col());else{const Vt=Math.atan2(St,Dt);q0(at,Gt,It,Rt,Math.acos(Math.max(-1,Math.min(1,Ct)))+I(dt,-.5,.5),Vt+I(dt,-.6,.6),I(dt,-.6,.6),ht*I(dt,.75,1.25),O0(dt,st))}}};for(const L of s){const N=L.hall?Uo([h.mats,h.cols,g]):void 0;D(L.x,L.y,L.z,L.r,Math.round(L.n*1.6),1,h,.092,L.flower==="red"?{col:()=>new S0(.72,I(c,.01,.05),.03),frac:.14,sc:w,size:.032}:void 0),N==null||N()}const j=v0(2520),W=(L,N,Z,Q,X,st,at,ht)=>{const zt=M0+(Q+Z)/2,[dt,Pt]=nt(k0,L,N),$t=M0+Z+.04;G(dt,M0+(L===8.25?.43:.28),Pt,dt,$t,Pt,.029,.019);for(const Gt of[-1,1]){const[It,Rt]=nt(k0,L+X*Gt*.45,N+st*Gt*.4);G(dt,$t,Pt,It,zt,Rt,.017,.007)}const Ct=new Ko(1,4),wt=Ct.getAttribute("position"),vt=Gt=>Math.sign(Gt)*Math.pow(Math.abs(Gt),L===8.25?.72:.51);for(let Gt=0;Gt<wt.count;Gt++){const It=wt.getX(Gt),Rt=wt.getY(Gt),Vt=wt.getZ(Gt),p0=Math.sin(It*7+Rt*6+Vt*5+L*N),Zt=L===8.25?1+.095*p0+.075*Math.cos(10*Vt-5*It+N)+.08*Rt:1+.047*p0,[c0,Ht]=nt(k0,L+vt(It)*X*Zt,N+at*Rt+vt(Vt)*st*Zt*(.94+.1*Rt));wt.setXYZ(Gt,c0,zt+(vt(Rt)*Zt+at*Vt*2)*(Q-Z)/2,Ht)}Ct.computeVertexNormals(),g.push(Ct);const St=new et,Dt=new et;for(let Gt=0;Gt<ht*_;Gt++){const It=Math.floor(j()*wt.count/3)*3;St.fromBufferAttribute(wt,It).lerp(Dt.fromBufferAttribute(wt,It+1),j()),St.lerp(Dt.fromBufferAttribute(wt,It+2),j()**2);const Rt=Math.atan2(St.x-dt,St.z-Pt)+I(j,-.85,.85),Vt=Math.PI/2-(St.y-zt)*1.8+I(j,-.7,.7),p0=Q0.smoothstep((St.y-zt)/(Q-Z),.11,.46),Zt=O0(j,1).multiplyScalar(I(j,.55,1.22)+(St.y-zt)*.45);L===8.25&&Zt.multiplyScalar(.57+.23*p0),Zt.multiply(new S0(.71+1.85*p0,.77+1.21*p0,.78+.24*p0)),q0(h,St.x,St.y,St.z,Vt,Rt,j()*6.28,I(j,.055,Gt%9===0?.19:.12),Zt)}};W(8.25,-1,.49,1.36,.41,.42,-.065,1450),W(8.25,1,.47,1.16,.42,.47,.087,1450),W(9.55,-.91,.34,1.22,.72,.31,-.02,1300),W(10.08,.92,.35,1.37,.73,.37,.02,1550),W(11.15,-.93,.35,1.36,.73,.3,.015,1300),W(11.55,.94,.35,1.48,.68,.36,-.03,1500);const C=v0(2202),[B,O]=nt(k0,9.66,-.94),F=M0+1.99,[V,U]=nt(k0,9.636,-.93);G(V,M0+.28,U,B,F,O,.055,.034);const $=new sr(1,1,1,9),H=$.getAttribute("position");for(let L=0;L<H.count;L++){const N=Math.floor(L/2)/9;H.setXYZ(L,H.getX(L)*.043*(1-N**3),.26*N-1.06*N*N,.45*(1-(1-N)**2))}$.computeVertexNormals();const ct=new ko($,e.fronds),rt=v0(2519);for(let L=0;L<86;L++){const N=L%5===0,Z=N?I(rt,-1.65,-1.16):I(rt,-.41,.18),Q=L*2.4,X=I(rt,-.42,.42),st=N?I(rt,.39,.69):I(rt,.7,1.14),ht=-(k0.cx*Math.sin(Q)+k0.cz*Math.cos(Q))*(.45*Math.cos(Z)-.8*Math.sin(Z)),zt=(Ee.hw-.97)/Math.max(.01,ht);q0(ct,B,F,O,Z,Q,X,Math.min(st,zt),O0(rt,2).multiplyScalar(I(rt,.32,1.02)))}for(let L=0;L<290;L++)C();for(const L of[-1,1]){const[N,Z]=nt(k0,L<0?11.15:11.55,L*.94),Q=M0+2.44;G(N,M0+.25,Z,N,Q,Z,.046,.025);for(let X=0;X<8;X++){const st=X===0,at=I(C,10,12.8),ht=L*I(C,.23,1),zt=I(C,3.24,3.61),[dt,Pt]=st?nt(k0,L<0?10.48:11.06,L<0?-.17:.09):nt(k0,at,ht),$t=st?L<0?3.5:3.38:zt;G(N,Q,Z,dt,$t,Pt,.021,.006),D(dt,$t,Pt,I(C,.24,.43),240,2,h,.12,{col:()=>bn(C),frac:.027,sc:m,size:.054},C)}}const yt=v0(2521);for(const L of[-1,1]){const[N,Z]=nt(k0,L<0?11.15:11.55,L*.94),[Q,X]=nt(k0,L<0?10.35:10.83,L*.17),st=M0+2.75;G(N,M0+2.44,Z,Q,st,X,.018,.009);for(let at=0;at<7;at++){const ht=.22+.13*at,zt=[N+(Q-N)*ht,st-.31*(1-ht),Z+(X-Z)*ht],dt=L<0?10.5:11,[Pt,$t]=nt(k0,dt+I(yt,-.32,.32),L*(.64-.79*ht+I(yt,-.14,.14))),Ct=I(yt,2.82,3.13);G(...zt,Pt,Ct,$t,.008,.002);for(let wt=0;wt<56*_;wt++){const vt=I(yt,.18,1);q0(h,zt[0]+vt*(Pt-zt[0]),zt[1]+vt*(Ct-zt[1]),zt[2]+vt*($t-zt[2]),I(yt,.3,2.95),wt*2.4,yt()*6.28,I(yt,.068,.145),O0(yt,2).multiplyScalar(I(yt,.7,1.65)))}}}for(const L of[-1,1]){const N=Ze.a0+(L<0?1.7:1.1),[Z,Q]=nt(k0,N,L*(Ze.path+.14)),X=M0+.49;G(Z,M0,Q,Z,X,Q,.032,.019);for(let st=0;st<5;st++){const[at,ht]=nt(k0,N+I(C,-.35,.35),L*I(C,.5,1.02)),zt=X+I(C,.08,L<0?.86:.49);G(Z,X,Q,at,zt,ht,.014,.005),D(at,zt,ht,I(C,.18,.32),118,2,h,.115,void 0,C)}}const Tt=v0(3164),{from:Wt,to:t0}=ro.lane,mt=V0(t0,[t0[0]-Wt[0],t0[1]-Wt[1]]),n0=[[1.98,1.53,.57,.45],[2.43,1.56,1.33,.53],[2.85,1.48,.6,.48],[3.47,1.57,1.26,.57],[4.05,1.47,.49,.47],[4.63,1.58,.71,.54],[5.21,1.49,.54,.49]],h0=[];for(const[L,[N,Z,Q,X]]of n0.entries()){const[st,at]=nt(mt,-N,Z),ht=Q+I(Tt,-.04,.04);G(st,0,at,st,ht,at,.078,.055);const zt=L===1||L===3;if(zt){h0.push(new et(st,ht,at));const dt=new Cl(.055,7,-Math.PI/2);y.push(dt.rotateX(-Math.PI/2).translate(st,ht,at))}for(let dt=0;dt<19;dt++){const Pt=(dt<6?.15:.66)+Tt()*.61,$t=X*I(Tt,.64,1.04),Ct=O0(Tt,2);zt&&Ct.multiplyScalar(dt<6?.71:.52),q0(d,st,ht,at,-Pt,2.4*dt+L,.19*Math.sin(3*L+dt),$t,Ct)}}const jt=v0(28002967);for(const{x:L,y:N,z:Z}of h0){const Q=jt()*Math.PI*2;for(let X=0;X<24;X++){const st=X/23,at=1.07+1.43*st+I(jt,-.18,.18),ht=Q+2.4*X+I(jt,-.24,.24),zt=I(jt,-.5,.5),dt=I(jt,.33,.435),Pt=O0(jt,2).multiplyScalar(I(jt,.37,.65));Pt.r*=1+.37*st,q0(d,L,N,Z,-at,ht,zt,dt,Pt)}}for(const L of[-1,1])for(const N of[1.3,2.2,4.7,5.6,6.5,7.4]){const[Z,Q]=nt(Le,N,L*.97);for(const X of[-.23,0,.23])for(let st=0;st<32;st++)q0(f,Z+X*Le.ax,.313,Q+X*Le.az,-I(Tt,.18,1.35),2.4*st,0,I(Tt,.25,.49),O0(Tt,2).multiplyScalar(st%4?1:2.4))}const Mt=Zr.trees[0],[d0,Kt]=Mt.point,Lt=Uo([h.mats,h.cols,g]);D(d0,1.65,Kt,.65,820,1,h,.08),Lt(),E.push({x:d0,z:Kt,r:.14});const Qt=(L=!1)=>Uo([...[h,i,u,m,w,d,r,f,b,v,M,z].flatMap(N=>[N.mats,N.cols]),...L?[]:[E,A],g,x,y,P,T,p.idx]),Nt=V0(We.origin,We.along),Y=o.beds;let K=!1,tt=!1;for(let L=0;L<Y.length;L++){const N=Y[L];if(N.width<.3)continue;const[Z,Q]=w0(Ue,N.x,N.z),X=Z>.7&&Z<2.2&&Q<0&&Q>-1.55,[st,at]=w0(k0,N.x,N.z),ht=N.lane==="elena-north"&&Math.abs(st+2.86)<.12&&Math.abs(at)<2.42,[zt,dt]=w0(Nt,N.x,N.z),Pt=N.lane==="cervantes"&&Math.abs(zt-.72)<.1&&Math.abs(dt+.6)<.1,$t=N.lane==="cervantes"&&Math.abs(zt+1.08)<.1&&Math.abs(dt+.6)<.1,Ct=Math.abs(Q+1.643)<.04,wt=N.lane==="cervantes"&&Math.abs(Z-1.44)<.04&&(Ct||Math.abs(Q+2.243)<.04),[vt,St]=w0($0,N.x,N.z),Dt=N.lane==="cervantes"&&vt>-6.71&&vt<-4.59&&Math.abs(St-1.397)<.01;Dt&&(K=!0);const Gt=N.lane==="cervantes"&&vt>-7.31&&vt<-3.98&&Math.abs(St+1.403)<.01;Gt&&(tt=!0);const It=Dt||Gt?Uo([g,h.mats,h.cols,u.mats,u.cols,w.mats,w.cols,f.mats,f.cols]):wt?Uo([g,h.mats,h.cols,w.mats,w.cols]):Pt||$t?Uo([g,x,h.mats,h.cols,w.mats,w.cols]):ht?Qt(!0):N.lane==="cervantes"&&(X||ar(N.x,N.z))?Qt():void 0,Vt=N.lane==="cervantes"&&Math.abs(dt+.6)<.1&&zt>-1.8&&zt<-1.4?Uo([g,x,h.mats,h.cols,w.mats,w.cols]):void 0,p0=Y[L-1];p0&&p0.lane===N.lane&&Math.hypot(p0.x-N.x,p0.z-N.z)<.9;const Zt=Math.floor(N.s/6.5)+(N.nx>0?100:0),c0=v0(Zt*7919+N.lane.length*31)(),Ht=N.width;{const Yt=Math.min(.42,Ht*.55),r0=[new S0(.85,.8,.72),new S0(.75,.22,.42),new S0(.45,.3,.75),new S0(.9,.55,.08)][Math.floor(v0(Zt*31+7)()*4)];Ht>.8&&L%3===1&&D(N.x,.45,N.z,Math.min(.5,Ht*.4),180,0,h,.08),D(N.x,.18,N.z,Yt,150,0,h,.07,{col:()=>r0.clone().multiplyScalar(I(c,.8,1.1)),frac:.16,sc:w,size:.026})}{const Yt=N.lane==="garden"?M0:0,r0=-N.nz,z0=N.nx;if(L%2===0&&Ht>.35){const F0=new Ua(1,12,6,0,Math.PI*2,0,Math.PI/2);F0.scale(Math.min(.6,Ht*.6),.2+.06*k(),.45),F0.rotateY(Math.atan2(N.nx,N.nz)),F0.translate(N.x,Yt+.08,N.z),x.push(F0);const G0=v0(L*977+Zt)();if(G0<.5){const X0=Math.min(.62,Ht*.5)*I(k,.85,1.15);if(D(N.x,Yt+.14+X0*.75,N.z,X0,560,0,h,.095,k()<.35?{col:()=>new S0(.9,.86,.8),frac:.06,sc:w,size:.02}:void 0,k),N.lane==="elena-north"&&N.nx<0&&Math.abs(N.s-29.25)<.1){const R0=v0(2461),Z0=new et(0,1,0);for(let oe=0;oe<Math.round(560*Math.sqrt(_));oe++){const J0=I(R0,-.63,1),se=R0()*Math.PI*2,le=Math.sqrt(1-J0*J0),me=new et(le*Math.cos(se),J0,le*Math.sin(se)),he=me.clone().multiplyScalar(.94*X0);he.multiplyScalar(.94+q(he,N.x));const xe=new et(N.x+he.x,Yt+.14+X0*.75+.85*he.y,N.z+he.z);for(let io=0;io<4;io++){const Eo=se+2.4*io,xn=me.clone().add(new et(.71*Math.cos(Eo),I(R0,-.28,.68),.71*Math.sin(Eo))).normalize();la.setFromUnitVectors(Z0,xn).multiply(new as().setFromAxisAngle(Z0,R0()*Math.PI)),Ps.setScalar(I(R0,.082,.132)),i.add(Ss.compose(xe,la,Ps),O0(R0,1).multiplyScalar(I(R0,.72,1.62)))}}}}else if(G0<.72){const X0=G0>.56,R0=Math.round(120*_);for(let Z0=0;Z0<R0;Z0++){const oe=k()*Math.PI*2,J0=Math.sqrt(k())*Math.min(.32,Ht*.4),se=N.x+Math.cos(oe)*J0,le=N.z+Math.sin(oe)*J0,me=I(k,.5,.9)*(1-J0*.8),he=new S0(I(k,.12,.2),I(k,.2,.28),I(k,.12,.18));q0(z,se,Yt+.1,le,I(k,-.35,.35)+(J0>.2?.2:0),k()*6.3,I(k,-.3,.3),me,he),X0&&k()<.45&&q0(w,se+I(k,-.03,.03),Yt+.1+me*.95,le+I(k,-.03,.03),k()*6,k()*6,k()*6,.022,new S0(I(k,.32,.42),I(k,.2,.26),I(k,.62,.78)))}}else{for(let R0=0;R0<16;R0++){const Z0=R0/16*Math.PI*2+k()*.3,oe=R0<5?I(k,.15,.4):I(k,.6,1.15),J0=new S0(I(k,.17,.22),I(k,.26,.32),I(k,.22,.27));q0(f,N.x,Yt+.16,N.z,-oe,Z0,0,I(k,.75,1),J0)}E.push({x:N.x,z:N.z,r:.3})}}const E0=Math.round(I(k,2,6)*_);for(let F0=0;F0<E0;F0++){const G0=Ht/2+.16+Math.pow(k(),2)*.4,X0=I(k,-.35,.35),R0=N.x-N.nx*G0+r0*X0,Z0=N.z-N.nz*G0+z0*X0;k()<.7?q0(v,R0,Yt+.004,Z0,-Math.PI/2+I(k,-.2,.2),k()*6.3,0,I(k,.025,.04),bn(k)):q0(M,R0,Yt+.006,Z0,-Math.PI/2+I(k,-.25,.25),k()*6.3,0,I(k,.05,.08),new S0(I(k,.45,.6),I(k,.3,.4),I(k,.12,.18)))}}if(c0<.2){const Yt=.75+.35*v0(Zt*13)(),r0=new dn(.62,Yt,Math.min(Ht,.95)*.9);r0.lookAt(new et(N.nx,0,N.nz)),r0.translate(N.x,Yt/2,N.z),g.push(r0);const z0=340;for(let E0=0;E0<z0*_;E0++){const F0=c(),G0=I(c,-.3,.3),X0=Math.min(Ht,.95)*.45,R0=F0<.35?I(c,-X0,X0):(F0<.7?-1:1)*(X0-.002),Z0=N.x-N.nz*G0+N.nx*R0,oe=N.z+N.nx*G0+N.nz*R0,J0=F0<.35?Yt-.002:I(c,.05,Yt);q0(i,Z0,J0,oe,I(c,-1.5,1.5),c()*6.3,I(c,-1,1),.065*I(c,.8,1.2),O0(c,1))}}else if(c0<.62){if(L%2===0){const Yt=Math.min(.55,Ht*.55),r0=c0<.52;D(N.x,Yt*.95,N.z,Yt,160,0,h,.07,r0?{col:()=>new S0(I(c,.3,.4),I(c,.45,.55),I(c,.75,.9)),frac:.22,sc:w,size:.018}:{col:()=>new S0(.75,I(c,.02,.06),.04),frac:.08,sc:w,size:.025})}}else if(c0<.8){if(L%2===0){const Yt=Math.round(16*_);for(let r0=0;r0<Yt;r0++){const z0=c()*Math.PI*2,E0=I(c,.3,1.1);q0(u,N.x+I(c,-.2,.2),I(c,.05,.3),N.z+I(c,-.2,.2),-E0,z0,0,I(c,.22,.38),O0(c,0))}}}else if(c0<.88&&L%6===0&&Ht>.6){for(let Yt=0;Yt<3;Yt++){const r0=Yt/3*Math.PI*2+c(),z0=I(c,.38,.5);D(N.x+Math.cos(r0)*.22,z0*.95+I(c,0,.25),N.z+Math.sin(r0)*.22,z0,200,0,h,.075,{col:()=>new S0(.9,.86,.78),frac:.05,sc:w,size:.02})}E.push({x:N.x,z:N.z,r:.35})}else D(N.x,.18,N.z,.3,90,0,h,.07);if(Vt){Vt();const Yt=v0(25392463),r0=v0(24632539),z0=(J0,se,le)=>{const[me,he]=nt(Nt,J0,se);return new et(me,le,he)},E0=new dn(2,2,2,12,9,6).toNonIndexed(),F0=E0.getAttribute("position"),G0=new et,X0=new et;for(let J0=0;J0<F0.count;J0++){G0.fromBufferAttribute(F0,J0),X0.copy(G0).clampScalar(-.73,.73),G0.sub(X0).setLength(.27).add(X0);const{x:se,y:le,z:me}=G0,xe=.356+(1.125-.071*se+.029*Math.sin(6*se+2*me)+.015*Math.sin(13*se-4*me)-.356)*(.5+.5*le),io=Q0.smoothstep(xe,.51,.67),Eo=-.872+.153*me+io*(.061*me-.055+.013*Math.sin(8*se+5*le)),xn=z0(-2.074+.49*se+.008*Math.sin(5*le+3*me),Eo,xe);F0.setXYZ(J0,xn.x,xn.y,xn.z)}E0.computeVertexNormals(),g.push(E0);const R0=new rn,Z0=new et,oe=new et;for(let J0=0;J0<F0.count;J0+=3){R0.setFromAttributeAndIndices(F0,J0,J0+1,J0+2).getNormal(Z0);const le=-(Z0.x*Nt.cx+Z0.z*Nt.cz)<-.65?530:2450,me=Math.floor(R0.getArea()*le*Math.sqrt(_)+Yt());for(let he=0;he<me;he++){if(oe.lerpVectors(R0.a,R0.b,Yt()).lerp(R0.c,1-Math.sqrt(Yt())),oe.y<.54)continue;const xe=O0(Yt,1).multiplyScalar(I(Yt,.78,1.52)+.43*Z0.y);xe.r*=1.45,xe.b*=.78;const io=I(Yt,.038,.067)*Q0.smoothstep(oe.y,.53,.613);q0(i,oe.x,oe.y,oe.z,I(Yt,.25,2.7),Yt()*6.28,Yt()*6.28,io,xe)}}for(const J0 of[-1.76,-1.974,-2.21,-2.406]){const se=z0(J0,-.473,.369),le=z0(J0-.03,-.527,.908);G(se.x,se.y,se.z,le.x,le.y,le.z,.014,.008);for(let me=0;me<5;me++){const he=z0(J0+I(r0,-.114,.106),I(r0,-.639,-.412),I(r0,1.102,1.316));G(le.x,le.y,le.z,he.x,he.y,he.z,.006,.002);for(let xe=0;xe<40*_;xe++)oe.lerpVectors(le,he,Math.sqrt(r0())),q0(h,oe.x,oe.y,oe.z,I(r0,.18,2.4),xe*2.4,r0()*6.28,I(r0,.045,.083),O0(r0,2).multiplyScalar(I(r0,.73,1.37)));if(me%2===0)for(let xe=0;xe<5;xe++)oe.lerpVectors(le,he,I(r0,.91,1)),q0(w,oe.x,oe.y,oe.z,r0()*3,xe*2.4,r0()*6.28,I(r0,.016,.026),new S0(.39,.51,.92))}}}if(It==null||It(),wt){const Yt=v0(Ct?22652539:25392265),r0=new Ko(1,3),z0=r0.getAttribute("position"),E0=se=>Math.sign(se)*Math.pow(Math.abs(se),.69);for(let se=0;se<z0.count;se++){const le=E0(z0.getX(se)),me=E0(z0.getY(se)),he=E0(z0.getZ(se)),xe=.013*Math.sin(10*he+4*le)+.009*Math.cos(9*le-3*he),io=(Ct?.248-.094*he:.435-.047*he)+xe,Eo=Ct?-.122+he*.198:he*.368,xn=Ct?-.012:.096,[al,cl]=nt(Ue,Z+le*((Ct?.327:.389)+xe),Q+Eo);z0.setXYZ(se,al,xn+(.5+.5*me)*(io-xn),cl)}r0.computeVertexNormals(),g.push(r0);const F0=new rn,G0=new et,X0=new et,R0=new et,Z0=new et,oe=new et,J0=new Oe;for(let se=0;se<z0.count;se+=3){F0.setFromAttributeAndIndices(z0,se,se+1,se+2).getNormal(G0);const le=-G0.x*Ue.ax-G0.z*Ue.az,me=Math.floor(2350*Math.sqrt(_)*F0.getArea()*Math.max(.12,le,.88*G0.y)+Yt());for(let he=0;he<me;he++){if(X0.lerpVectors(F0.a,F0.b,Yt()).lerp(F0.c,1-Math.sqrt(Yt())),X0.y<(Ct?.124:.185))continue;R0.set(0,1,0),Math.abs(G0.y)>.94&&R0.set(1,0,0),R0.cross(G0).normalize().applyAxisAngle(G0,Yt()*6.28).addScaledVector(G0,I(Yt,.31,1.03)).normalize(),Z0.crossVectors(R0,G0).normalize().applyAxisAngle(R0,I(Yt,-.68,.68)),J0.makeBasis(Z0,R0,oe.crossVectors(Z0,R0));const xe=O0(Yt,2).multiplyScalar(I(Yt,1.05,1.93)+.55*Math.max(0,G0.y));xe.r*=1.38,xe.b*=.71;const[,io]=w0(Ue,X0.x,X0.z),Eo=Math.min(I(Yt,.048,.076),.82*(-1.53-io));i.add(J0.scale(oe.set(1.18*Eo,Eo,Eo)).setPosition(X0),xe)}}}}if(K){const L=v0(24632539),N=new dn(2,2,2,22,8,6).toNonIndexed(),Z=N.getAttribute("position"),Q=new et,X=new et;for(let dt=0;dt<Z.count;dt++){Q.fromBufferAttribute(Z,dt),X.copy(Q).clampScalar(-.73,.73),Q.sub(X).setLength(.27).add(X);const{x:Pt,y:$t,z:Ct}=Q,vt=.36+(1.22-.032*Pt+.047*Math.sin(6*Pt+1.8*Ct)+.026*Math.sin(14*Pt-3*Ct)-.36)*(.5+.5*$t),St=Q0.smoothstep(vt,.515,.695),Dt=1.172+.202*Ct+St*(.043*Ct-.036+.018*Math.sin(9*Pt+4*$t)),[Gt,It]=nt($0,-5.55+1.285*Pt,Dt);Z.setXYZ(dt,Gt,vt,It)}N.computeVertexNormals(),g.push(N);const st=new rn,at=new et;for(let dt=0;dt<Z.count;dt+=3){st.setFromAttributeAndIndices(Z,dt,dt+1,dt+2).getNormal(at);const $t=-at.x*$0.cx-at.z*$0.cz<-.6?320:1900,Ct=Math.floor($t*st.getArea()*Math.sqrt(_)+L());for(let wt=0;wt<Ct;wt++){if(Q.lerpVectors(st.a,st.b,L()).lerp(st.c,1-Math.sqrt(L())),Q.y<.528)continue;const vt=O0(L,2).multiplyScalar(I(L,.63,1.31)+.26*at.y);vt.b*=.76;const St=I(L,.042,.074)*Q0.smoothstep(Q.y,.52,.61);q0(i,Q.x,Q.y,Q.z,I(L,.24,2.58),L()*6.28,L()*6.28,St,vt)}}const ht=v0(28002463),zt=v0(24552463);for(const dt of[-6.57,-6.11,-5.82,-5.39,-4.92,-4.54]){const[Pt,$t]=nt($0,dt,1.56),[Ct,wt]=nt($0,dt+.026,1.48);G(Pt,.364,$t,Ct,1.018,wt,.016,.009);for(let vt=0;vt<5;vt++){const[St,Dt]=nt($0,dt+I(ht,-.145,.114),I(ht,1.34,1.56)),Gt=I(ht,1.23,1.446);G(Ct,1.018,wt,St,Gt,Dt,.006,.002);for(let It=0;It<Math.round(31*_);It++){const Rt=Math.sqrt(zt());q0(h,Ct+Rt*(St-Ct),1.018+Rt*(Gt-1.018),wt+Rt*(Dt-wt),I(zt,.2,2.41),It*2.4,zt()*6,I(zt,.041,.079),O0(zt,2))}if(vt===1||vt===4)for(let It=0;It<4;It++)q0(w,St,Gt,Dt,ht()*6,It*2.4,ht()*6,I(ht,.014,.024),new S0(.37,.49,.85))}}}if(tt){const L=v0(24642265),N=v0(25392464),Z=new dn(2,2,2,30,7,6).toNonIndexed(),Q=Z.getAttribute("position"),X=new et,st=new et,at=vt=>.438+.43*Math.exp(-(((vt+6.07)/.684)**2))+.391*Math.exp(-(((vt+4.61)/.505)**2))+.078*Math.sin(5*vt-1.58);for(let vt=0;vt<Q.count;vt++){X.fromBufferAttribute(Q,vt),st.copy(X).clampScalar(-.62,.62),X.sub(st).setLength(.38).add(st);const{x:St,y:Dt,z:Gt}=X,It=-5.635+1.96*St,Rt=at(It)+.041*Math.sin(8*It+3*Gt)+.019*Math.cos(13*It-7*Gt),Vt=-.013+(.5+.5*Dt)*(Rt+.013),p0=-1.363+.294*Gt+.048*Math.sin(4*It+Dt)+.023*Math.sin(10*It+4*Dt)-.04*Dt*Dt,[Zt,c0]=nt($0,It,p0);Q.setXYZ(vt,Zt,Vt,c0)}Z.computeVertexNormals(),g.push(Z);const ht=new rn,zt=new et,dt=new et,Pt=new et,$t=new et,Ct=new Oe;for(let vt=0;vt<Q.count;vt+=3){ht.setFromAttributeAndIndices(Q,vt,vt+1,vt+2).getNormal(zt);const St=zt.x*$0.cx+zt.z*$0.cz,Dt=1730*Math.max(.125,St,.86*zt.y),Gt=Math.floor(ht.getArea()*Dt*Math.sqrt(_)+N());for(let It=0;It<Gt;It++){if(X.lerpVectors(ht.a,ht.b,N()).lerp(ht.c,1-Math.sqrt(N())),X.y<.128)continue;dt.set(0,1,0),Math.abs(zt.y)>.94&&dt.set(1,0,0),dt.cross(zt).normalize().applyAxisAngle(zt,N()*6.28).addScaledVector(zt,I(N,.29,1.19)).normalize(),Pt.crossVectors(dt,zt).normalize().applyAxisAngle(dt,I(N,-.68,.68)),Ct.makeBasis(Pt,dt,$t.crossVectors(Pt,dt));const Rt=I(N,.056,.092),Vt=O0(N,2).multiplyScalar(I(N,.85,1.57)+.43*zt.y);Vt.b*=.81,i.add(Ct.scale($t.set(1.18*Rt,Rt,Rt)).setPosition(X),Vt)}}const wt=v0(22652464);for(const vt of[-7.29,-6.14,-5.94,-5.32,-5.11,-4.15,-3.982]){const[St,Dt]=nt($0,vt,-1.402),[Gt,It]=nt($0,vt+.023,-1.264),Rt=.67*at(vt);G(St,-.012,Dt,Gt,Rt,It,.014,.008);for(let Vt=0;Vt<5;Vt++){const p0=vt+I(L,-.17,.16),[Zt,c0]=nt($0,p0,I(L,-1.325,-1.018)),Ht=at(p0)+I(L,.02,.168);G(Gt,Rt,It,Zt,Ht,c0,.006,.002);for(let Yt=0;Yt<Math.round(24*_);Yt++){const r0=Math.sqrt(wt());q0(h,Gt+r0*(Zt-Gt),Rt+r0*(Ht-Rt),It+r0*(c0-It),I(wt,.18,2.24),Yt*2.4,wt()*6,I(wt,.046,.085),O0(wt,2).multiplyScalar(I(wt,.91,1.57)))}if(Vt===1||Vt===4)for(let Yt=0;Yt<5;Yt++)q0(w,Zt,Ht,c0,L()*6,Yt*2.4,L()*6,I(L,.014,.025),new S0(.75,I(L,.059,.153),.034))}}}const ot=(L,N=S)=>{const Z=new ba(L.map(([Pt,$t,Ct])=>{const[wt,vt]=nt(k0,Pt,$t);return new et(wt,Ct,vt)})),Q=Z.getLength(),X=L.length*3,st=10,at=new t1(Z,X,1,st),ht=at.getAttribute("position"),zt=at.getAttribute("normal"),dt=new et;for(let Pt=0;Pt<=X;Pt++){const $t=Pt/X;Z.getPointAt($t,dt);const Ct=Z.getUtoTmapping($t,$t*Q)*(L.length-1),wt=Math.min(L.length-2,Math.floor(Ct)),vt=Q0.lerp(L[wt][3],L[wt+1][3],Ct-wt);for(let St=0;St<=st;St++){const Dt=Pt*(st+1)+St,Gt=vt*(1+.075*Math.sin(6*Math.PI*St/st+3*$t));ht.setXYZ(Dt,dt.x+Gt*zt.getX(Dt),dt.y+Gt*zt.getY(Dt),dt.z+Gt*zt.getZ(Dt))}}return N.push(at),Z},gt=[],J=L=>ot(L.map(([N,Z,Q,X])=>{const[st,at]=w0(k0,d0+N,Kt+Z);return[st,at,Q,X]}),gt);J([[0,0,.04,.106],[0,0,.16,.073],[-.014,.013,.39,.057],[.018,.016,.67,.061],[.006,-.005,.75,.069],[.022,-.009,.88,.053],[.012,.018,1.07,.066],[-.017,.038,1.45,.022],[.013,.014,1.83,.009]]);const pt=[],At=(L,N,Z,Q)=>{const X=new Ko(1,1),st=X.getAttribute("position");for(let at=0;at<st.count;at++){const ht=st.getX(at),zt=st.getZ(at),dt=st.getY(at),Pt=Q*(1+.08*Math.sin(5*ht+3*zt+12*L)+.06*Math.cos(6*zt-4*dt));st.setXYZ(at,d0+L+ht*Pt,Z+dt*Pt*1.25,Kt+N+zt*Pt)}pt.push(X),g.push(X)};At(.013,.014,1.83,.175);const bt=v0(23422540);for(let L=0;L<7;L++){const N=L*2.4,Z=Math.sin(N),Q=Math.cos(N);L<3&&J([[0,.006,.228,.028],[Z*.075,Q*.075,.119,.026],[Z*.125,Q*.125,.067,.009]]);const X=I(bt,1.42,1.68);J([[.014,.01,1.01+L*.018,.033],[Z*.148,Q*.148,1.18+L*.024,.021],[Z*.32,Q*.32,X,.008]]),At(Z*.302,Q*.302,X+.106,.127+.01*Math.cos(3*N))}const kt=new Ko(1,5).getAttribute("position");for(let L=0;L<kt.count;L++){const N=kt.getX(L),Z=kt.getY(L),Q=kt.getZ(L),X=.475+.024*Math.sin(10*N+4*Q)+.017*Math.cos(13*Q-7*Z)+.03*Z;kt.setXYZ(L,d0+N*X,1.71+Z*X*.91,Kt+Q*X)}const _t=new rn,Xt=new et,Ft=new et,a0=Math.min(1,Math.sqrt(.5/_)),s0=new et,Ot=new et;for(let L=0;L<Math.round(650*_);L++){const N=3*Math.floor(bt()*kt.count/3);s0.fromBufferAttribute(kt,N).lerp(Ot.fromBufferAttribute(kt,N+1),bt()),s0.lerp(Ot.fromBufferAttribute(kt,N+2),1-Math.sqrt(bt()));const Z=Math.atan2(s0.x-d0,s0.z-Kt),Q=Math.acos(Q0.clamp((s0.y-1.71)/.48,-1,1)),X=s0.clone().add(new et(s0.x-d0,s0.y-1.71,s0.z-Kt).normalize().multiplyScalar(I(bt,.044,.103)));let st=1/0;for(const at of pt){const ht=at.getAttribute("position");for(let zt=0;zt<ht.count;zt+=3){_t.setFromAttributeAndIndices(ht,zt,zt+1,zt+2).closestPointToPoint(X,Xt);const dt=Xt.distanceToSquared(X);dt<st&&(st=dt,Ft.copy(Xt))}}X.sub(Ft).clampLength(0,.142).add(Ft),G(Ft.x,Ft.y,Ft.z,X.x,X.y,X.z,.0035,.0016,gt);for(let at=0;at<4;at++){Ot.lerpVectors(Ft,X,(at+1)/4);const ht=O0(bt,2).multiplyScalar(I(bt,.61,1.44));ht.r*=1.38,q0(h,Ot.x,Ot.y,Ot.z,Q*.4+I(bt,-1.02,1.02),Z+I(bt,-1.1,1.1),bt()*6.28,I(bt,.056,.091)*a0,ht)}}const o0=v0(2538);for(let L=0;L<22;L++){const N=2.45-L*.228,[Z,Q]=nt(k0,-2.49+.01*N,N),X=I(o0,.275,.33);G(Z,0,Q,Z,X,Q,.022,.012,S),D(Z,X,Q,.166,91,1,i,.061,void 0,o0);const[st,at]=nt(k0,-3.18+.01*N,N);G(st,0,at,st,.145,at,.014,.007,S),D(st,I(o0,.135,.235),at,.17,48,1,h,.081,void 0,o0)}const x0=v0(22032),[b0,U0]=nt(k0,-2.96,.36);for(let L=0;L<8;L++){const N=I(x0,-3.05,-2.82),Z=.045+L*.084,[Q,X]=nt(k0,N,Z),st=I(x0,.68,.85)-.28*Math.abs(Z-.38);G(b0,0,U0,Q,st,X,.017,.006,S);for(let at=0;at<3;at++){const ht=.33+at*.23,[zt,dt]=nt(k0,N+I(x0,-.055,.078),Z+I(x0,-.045,.045)),Pt=st*ht+.105;G(b0+(Q-b0)*ht,st*ht,U0+(X-U0)*ht,zt,Pt,dt,.006,.002,S),D(zt,Pt,dt,I(x0,.112,.156),52,at===2?2:1,h,.084,void 0,o0)}}{((Q,X,st,at,ht)=>{for(let zt=0;zt<ht*_;zt++){const dt=k()*X,$t=(k()<.5?-1:1)*(st-.03-Math.pow(k(),3)*.4),Ct=Q.ox+Q.ax*dt+Q.cx*$t,wt=Q.oz+Q.az*dt+Q.cz*$t;k()<.62?q0(v,Ct,at+.006,wt,-Math.PI/2+I(k,-.45,.45),k()*6.3,I(k,-.3,.3),I(k,.04,.065),bn(k).multiplyScalar(I(k,.85,1.25))):q0(M,Ct,at+.012,wt,-Math.PI/2+I(k,-.6,.6),k()*6.3,I(k,-.6,.6),I(k,.07,.11),new S0(I(k,.42,.58),I(k,.28,.38),I(k,.1,.16)))}})(Fe,_o,ve,te,64);const N=v0(60613);((Q,X,st,at,ht,zt)=>{for(let dt=0;dt<zt;dt++){const Pt=I(N,X,st),Ct=(dt%2===0?-1:1)*(at-I(N,.28,.8)),wt=Math.round(I(N,7,15));for(let vt=0;vt<wt;vt++){const St=Math.pow(N(),.7)*I(N,.16,.32),Dt=N()*Math.PI*2,Gt=Pt+Math.cos(Dt)*St*1.6,It=Math.max(-at+.22,Math.min(at-.22,Ct+Math.sin(Dt)*St)),Rt=Q.ox+Q.ax*Gt+Q.cx*It,Vt=Q.oz+Q.az*Gt+Q.cz*It;if(N()<.72)q0(v,Rt,ht+.006+vt*4e-4,Vt,-Math.PI/2+I(N,-.3,.3),N()*6.3,I(N,-.25,.25),I(N,.075,.11),bn(N).multiplyScalar(I(N,1,1.3)));else{const Zt=N()<.5?new S0(I(N,.5,.62),I(N,.33,.42),I(N,.1,.15)):new S0(I(N,.32,.42),I(N,.2,.26),I(N,.08,.12));q0(M,Rt,ht+.02,Vt,-Math.PI/2+I(N,-.7,.7),N()*6.3,I(N,-.9,.9),I(N,.11,.16),Zt)}}}})(Fe,1,_o-.3,ve,te,3)}for(const L of o.climbers){const N=L.q[0]-L.p[0],Z=L.q[1]-L.p[1],Q=Math.hypot(N,Z);if(Q<1)continue;const X=N/Q,st=Z/Q,[at,ht]=Bo(...L.p),zt=at>29&&at<29.6&&ht<-1.7&&ht>-2.1,dt=at>8&&at<26.1&&Math.abs(ht)<2.3||zt||L.hidden||M2(L.p,L.q)||$2(L.p,L.q)==="traced"?Qt():void 0,[Pt,$t]=w0(k0,...L.p),Ct=Math.hypot(Pt+3.384,$t-2.459)<.05&&Math.abs(Q-17.1)<.05&&Math.abs(L.top-1.95)<.01,[wt,vt]=w0(Ue,...L.p),St=Math.abs(wt-1.205)<.02&&Math.abs(vt+1.261)<.02,Dt=Math.max(1,Math.floor(Q/3.2));for(let Gt=0;Gt<Dt;Gt++){if(c()>.8&&L.base===void 0)continue;const It=(Gt+.5)*(Q/Dt)+(L.base===void 0?I(c,-.6,.6):0),Rt=L.base===void 0?I(c,1.4,2.6):Q,Vt=L.p[0]+X*(L.stemAt??It)+L.n[0]*.12,p0=L.p[1]+st*(L.stemAt??It)+L.n[1]*.12;if(n(Vt,p0,.05))continue;const Zt=Ct&&Gt===0?Qt():void 0,c0=0;G(Vt-L.n[0]*.06,c0,p0-L.n[1]*.06,Vt-L.n[0]*.04,L.top*.7,p0-L.n[1]*.04,.045,.028);for(let Yt=0;Yt<2;Yt++){const r0=I(c,-.5,.5);c(),G(Vt-L.n[0]*.04,L.top*.45,p0-L.n[1]*.04,Vt+X*r0-L.n[0]*.03,L.top-I(c,.3,.6),p0+st*r0-L.n[1]*.03,.018,.01)}const Ht=Math.round(Rt*62*_);for(let Yt=0;Yt<Ht;Yt++){const r0=I(c,-.5,.5)*Rt,z0=Math.pow(c(),.7),E0=L.top+.2-z0*(L.base===void 0?Math.min(2.4,L.top*.85):L.top-L.base)*(.55+.45*Math.cos(r0*1.4));if(E0<.25)continue;const F0=.08+I(c,0,.3)*(1-z0*.6)+(E0>L.top-.25?I(c,-.35,.05):0),G0=I(c,.14,.26),X0=c(),R0=Math.round(I(c,14,26)),Z0=bn(c);X0<.25&&Z0.setRGB(I(c,.42,.55),I(c,.01,.03),I(c,.08,.14));for(let oe=0;oe<R0+14;oe++){const J0=I(c,-1,1)*G0,se=I(c,-1,.6)*G0,le=I(c,-.4,1)*G0,me=L.p[0]+X*(It+r0+J0)+L.n[0]*(F0+le),he=E0+se,xe=L.p[1]+st*(It+r0+J0)+L.n[1]*(F0+le);if(he<.15||n(me,xe,-.05)&&he<2)continue;const io=St&&w0(Ue,me,xe)[0]<1.99?Uo([h.mats,h.cols,m.mats,m.cols]):void 0;if(oe<R0){const Eo=Z0.clone().multiplyScalar(I(c,.8,1.15));q0(m,me,he,xe,c()*6,c()*6,c()*6,I(c,.045,.07),Eo)}else q0(h,me,he,xe,c()*6,c()*6,c()*6,I(c,.08,.12),O0(c,1));io==null||io()}}for(const Yt of[1.2,2,2.8]){if(L.base!==void 0||Yt>L.top-.15||Yt<c0+.3)continue;const r0=L.p[0]+X*It+L.n[0]*.035,z0=L.p[1]+st*It+L.n[1]*.035;p.obox(r0,z0,X,st,Rt+.4,.008,Yt-.004,Yt+.004)}Zt==null||Zt(),A.push({x:Vt,z:p0,kind:"cicada"})}if(Ct){const Gt=v0(2203),It=v0(22033),Rt=(Vt,p0,Zt=!1)=>{const c0=ot(Vt.map(([Ht,Yt],r0)=>{const[z0,E0]=w0(k0,L.p[0]+X*Ht+L.n[0]*.094,L.p[1]+st*Ht+L.n[1]*.094);return[z0,E0,Yt,p0*.77**r0]}));for(let Ht=1;Ht<Vt.length;Ht++)if(!(Vt[Ht][1]<.9))for(let Yt=0;Yt<4;Yt++){const r0=c0.getPoint((Ht-1+(Yt+.85)/4)/(Vt.length-1)),z0=(Yt%2?-1:1)*I(It,.065,.19),E0=I(It,.032,.125),F0=r0.clone().add(new et(X*z0+L.n[0]*E0,I(It,-.14,.09),st*z0+L.n[1]*E0));G(r0.x,r0.y,r0.z,F0.x,F0.y,F0.z,.004,.0015,S);for(let G0=0;G0<Math.round(17*_);G0++){const{x:X0,y:R0,z:Z0}=r0.clone().lerp(F0,Gt());Zt&&G0%5===0&&q0(m,X0,R0,Z0,Gt()*6,Gt()*6,Gt()*6,.063,bn(Gt)),q0(h,X0,R0,Z0,I(Gt,.2,2.9),Gt()*6.28,Gt()*6.28,I(Gt,.082,.153),O0(Gt,1).multiplyScalar(I(Gt,.4,.95)))}}};Rt([[1.33,0],[1.26,.54],[1.46,.96],[1.23,1.25],[1.05,1.73],[.65,1.91]],.047),Rt([[1.46,.96],[1.79,1.05],[2.02,1.52],[1.91,1.88]],.024),Rt([[1.26,.54],[.93,.85],[.89,1.31],[.52,1.64]],.022),Rt([[.65,1.91],[.41,1.88],[.18,1.75],[.16,1.46]],.014,!0),Rt([[1.05,1.73],[.98,1.87],[1.28,1.92],[1.43,1.72]],.014),Rt([[2.02,1.52],[2.24,1.56],[2.42,1.86]],.012),Rt([[3.32,0],[3.23,.57],[3.59,.81],[3.23,1.21],[3.29,1.79]],.036),Rt([[3.23,1.21],[2.97,1.15],[2.79,1.63],[2.48,1.87]],.019),Rt([[1.91,1.88],[1.65,1.79],[1.56,1.51]],.013),Rt([[2.79,1.63],[3.07,1.78],[3.33,1.94],[3.49,1.66]],.016),Rt([[3.59,.81],[3.72,1.12],[3.58,1.41],[3.61,1.72]],.018)}dt==null||dt()}const T0=(L,N,Z,Q,X)=>{if(n(L,N,.3))return;const st=v0(Math.round(L*1009+N*1709)),at=v0(Math.round(N*1777+L*379)),ht=new et(L+I(st,-.14,.14),Z*.49,N+I(st,-.14,.14));G(L,0,N,ht.x,ht.y,ht.z,.16,.11);const zt=X?6:5;for(let dt=0;dt<=zt;dt++){const Pt=dt*2*Math.PI/zt+I(st,-.25,.25),$t=dt===zt?0:Q*I(st,.36,.52),Ct=new et(L+Math.cos(Pt)*$t,Z*(dt===zt?.87:I(st,.65,.78)),N+Math.sin(Pt)*$t);G(ht.x,ht.y,ht.z,Ct.x,Ct.y,Ct.z,.084,.043);for(let wt=0;wt<6;wt++){const vt=Pt+wt*2.4,St=Q*I(st,.11,.27),Dt=Ct.clone().add(new et(St*Math.cos(vt),Q*I(st,-.025,.21),St*Math.sin(vt)));G(Ct.x,Ct.y,Ct.z,Dt.x,Dt.y,Dt.z,.034,.012);const Gt=Q*I(st,.14,.21);R(Dt.x,Dt.y,Dt.z,Gt*.82,.84);for(let It=0;It<18;It++){const Rt=It*2.4+vt,Vt=(It+.5)/9-1,p0=Math.sqrt(1-Vt*Vt),Zt=new et(Math.cos(Rt)*p0,Vt*.84,Math.sin(Rt)*p0).multiplyScalar(Gt),c0=Dt.clone().addScaledVector(Zt,.53),Ht=Dt.clone().add(Zt);G(Dt.x,Dt.y,Dt.z,Ht.x,Ht.y,Ht.z,.011,.004);for(let Yt=0;Yt<Math.ceil(6+6*_);Yt++){const r0=Ht.clone().lerp(c0,at()*.42);q0(h,r0.x,r0.y,r0.z,I(at,.55,2.25),Math.PI/2-Rt+I(at,-1.35,1.35),I(at,-.75,.75),I(at,.1,.18),O0(at,wt%3===0?2:0))}}}}E.push({x:L,z:N,r:.3}),A.push({x:L,z:N,kind:"cicada"})},e0=(L,N,Z,Q,X)=>{const st=v0(Math.round(L*1009+N*1709)),at=v0(Math.round(N*1777+L*379)),ht=(wt,vt,St,Dt)=>G(wt.x,wt.y,wt.z,vt.x,vt.y,vt.z,St,Dt,S),zt=new et(L,0,N),dt=new et(L+X[0],Z*.4,N+X[1]),Pt=zt.clone().lerp(dt,.5).add(new et(-X[0]*.12,0,-X[1]*.12));ht(zt,Pt,.17,.145),ht(Pt,dt,.145,.125);const $t=(wt,vt,St,Dt,Gt)=>{const It=O0(at,Gt?0:2).multiplyScalar(1.4);q0(l,wt.x,wt.y,wt.z,St,vt,I(at,-.45,.45),Dt*I(at,.85,1.25),It)},Ct=7;for(let wt=0;wt<Ct;wt++){const vt=wt===Ct-1,St=wt*2*Math.PI/(Ct-1)+I(st,-.25,.25),Dt=(Rt,Vt,p0=St)=>new et(dt.x+Math.cos(p0)*Rt*Q,Vt*Z,dt.z+Math.sin(p0)*Rt*Q),Gt=Dt(vt?.05:.2,I(st,.56,.61)),It=Dt(vt?.1:I(st,.42,.5),I(st,.72,.8));ht(dt,Gt,.082,.056),ht(Gt,It,.056,.032);for(let Rt=0;Rt<7;Rt++){const Vt=St+(vt?Rt*.9:(Rt-3)*.23)+I(st,-.1,.1),p0=vt?I(st,.12,.4):Rt%2?I(st,.52,.72):I(st,.74,.93),Zt=Dt(p0,.97-.4*p0*p0+I(st,-.07,.06),Vt),c0=Gt.clone().lerp(It,I(st,.45,1)),Ht=c0.clone().lerp(Zt,.55).add(new et(0,.05*Z,0));ht(c0,Ht,.024,.015),ht(Ht,Zt,.015,.006);const Yt=Math.ceil(10+8*_);for(let r0=0;r0<Yt;r0++){const z0=Math.sqrt((r0+.5)/Yt),E0=z0<.5?c0.clone().lerp(Ht,z0*2):Ht.clone().lerp(Zt,z0*2-1);$t(E0,-Math.PI/2-Vt+I(at,-1.5,1.5)*(1.25-.6*z0),I(at,-.55,.3)-.4*z0,1.55,r0%3===0)}}}E.push({x:L,z:N,r:.3}),A.push({x:L,z:N,kind:"cicada"})},u0=(L,N,Z)=>{const Q=L+I(c,-.4,.4),X=N+I(c,-.4,.4);G(L,0,N,Q,Z,X,.26,.2,P),G(Q,Z-.6,X,Q,Z+.15,X,.3,.34,P);const st=26;for(let at=0;at<st;at++){const ht=at%3===0,zt=ht?I(c,.35,.75):I(c,-.45,.1),dt=at*2.399+c()*.25;q0(r,Q,Z+(ht?.12:0),X,zt,dt,I(c,-.15,.15),(ht?.75:1)*I(c,.9,1.15),O0(c,2))}E.push({x:L,z:N,r:.35})},m0=(L,N,Z)=>{G(L,0,N,L,Z*.3,N,.12,.1);const Q=new jo(.06,.5,Z-.7,10,6),X=Q.getAttribute("position");for(let at=0;at<X.count;at++){const ht=X.getY(at)/(Z-.7)+.5,zt=Math.sin(Math.min(1,(1-ht)*1.25)*Math.PI*.5)*.5+.04,dt=Math.atan2(X.getZ(at),X.getX(at)),Pt=zt*(.9+.15*Math.sin(dt*5+ht*9));X.setXYZ(at,Math.cos(dt)*Pt,X.getY(at),Math.sin(dt)*Pt)}Q.computeVertexNormals(),Q.translate(L,.7+(Z-.7)/2,N),g.push(Q);const st=Math.round(1700*_);for(let at=0;at<st;at++){const ht=c(),zt=.6+ht*(Z-.6),dt=.55*Math.sin(Math.min(1,(1-ht)*1.25)*Math.PI*.5)*(.85+.25*c())+.05,Pt=c()*Math.PI*2;q0(i,L+Math.cos(Pt)*dt,zt,N+Math.sin(Pt)*dt,I(c,-1.2,0),Pt+Math.PI/2,I(c,-.5,.5),I(c,.13,.18),O0(c,1))}},[f0,l0]=nt(k0,-2.93,-.24);if(!n(f0,l0,.3)){const L=v0(22031);ot([[-2.93,-.24,0,.154],[-2.92,-.24,.32,.096],[-2.96,-.18,1.14,.107],[-2.91,-.14,1.98,.117],[-2.94,-.07,2.25,.099],[-2.86,.36,2.56,.051],[-2.84,.58,2.95,.018]]),ot([[-2.91,-.14,1.98,.086],[-2.88,-.44,2.16,.076],[-2.86,-.88,2.24,.061],[-2.89,-1.12,2.39,.038],[-2.82,-1.29,2.74,.012]]);const N=v0(22034);for(const Z of[-1,1]){const Q=Z<0?-.88:.36,X=Z<0?2.24:2.56;for(let st=0;st<5;st++){const at=I(L,-3.05,-2.42),ht=Z*(.32+st*.29),zt=I(L,2.71,3.16),dt=ot([[-2.86,Q,X,.033],[(at-2.86)/2,Q*.45+ht*.55,X+(zt-X)*.37,.021],[at,ht,zt,.008]]),[Pt,$t]=nt(k0,at,ht);D(Pt,zt,$t,I(L,.26,.41),162,1,h,.155,void 0,N);const Ct=dt.getPoint(.64),[wt,vt]=nt(k0,at+.115,ht+Z*.09),St=Math.max(2.45,zt-.28);G(Ct.x,Ct.y,Ct.z,wt,St,vt,.014,.003,S),D(wt,St,vt,I(L,.124,.195),59,1,h,.14,void 0,N)}}}T0(-149.3,37,4.6,2.6,!0),T0(-147.2,42.8,4.2,2.4,!0),T0(-168.46,11.7,6,3.4,!1),T0(-163,15.9,5.2,3,!1),T0(-175.35,7,4.4,3,!0),T0(-158.37,62.56,4,2.2,!0),T0(-139,47,5,3,!1),T0(-166.5,79.7,4.2,2.4,!0);const A0=Qt();u0(-188.4,75.6,9),A0();for(const[L,N,Z]of[[-197.6,59.5,12],[-186,31,11.5],[-136,30,12.5],[-171,92,10.5],[-152,90,12],[-190,12,10]])u0(L,N,Z);for(const[L,N,Z]of[[-187.5,22,9],[-187,18,8.5],[-133.5,56,8],[-178,86,9.5],[-160.5,70.5,8]])m0(L,N,Z);const W0=(L,N,Z)=>{for(let X=0;X<34;X++){const st=X/34,at=.15+st*1.15,ht=new S0(I(c,.1,.14),I(c,.2,.25),I(c,.15,.19));q0(f,L,.04,N,-at,X*2.399+c()*.2,0,Z*(1.05-st*.45)*I(c,.9,1.1),ht)}E.push({x:L,z:N,r:.35*Z+.2})},lt=(L,N,Z=1)=>{for(let Q=0;Q<12;Q++){const X=c()*6.3,st=I(c,.1,.6);G(L,0,N,L+Math.sin(X)*Math.sin(st)*.5*Z,Math.cos(st)*.5*Z,N+Math.cos(X)*Math.sin(st)*.5*Z,.012*Z,.01*Z),q0(f,L+Math.sin(X)*Math.sin(st)*.5*Z,Math.cos(st)*.5*Z,N+Math.cos(X)*Math.sin(st)*.5*Z,-st-.2,X,I(c,-.3,.3),I(c,.5,.75)*Z,O0(c,0))}for(let Q=0;Q<4;Q++){const X=L+I(c,-.25,.25),st=I(c,.85,1.1)*Z,at=N+I(c,-.25,.25);G(L,0,N,X,st,at,.009*Z,.005*Z),q0(w,X,st,at,0,c()*6,1.4,.06,new S0(.8,.28,.03))}E.push({x:L,z:N,r:.4})};u0(-169.9,11.6,5.4);const Et=Qt();u0(-169.7,28.4,4.3),Et(),lt(-178.87,26.5,2.4),lt(-178.15,26.19,2.1);const Bt=Qt();lt(-172.2,28.4),Bt(),W0(-178,28.1,.75),W0(-183.1,12.5,.9),W0(-169.4,12.2,.7);const Ut=(L,N,Z,Q,X,st,at=0,ht=0)=>{const zt=Math.hypot(Z-L,Q-N),dt=(Z-L)/zt,Pt=(Q-N)/zt,$t=new dn(zt-at,X-.08,st-.1);if(ht>0){const wt=$t.getAttribute("position");for(let vt=0;vt<wt.count;vt++)wt.getX(vt)<0&&wt.setX(vt,wt.getX(vt)+ht)}$t.rotateY(-Math.atan2(Pt,dt)),$t.translate((L+Z-at*dt)/2,(X-.08)/2,(N+Q-at*Pt)/2),g.push($t);const Ct=Math.round(zt*st*260*_);for(let wt=0;wt<Ct;wt++){const vt=I(c,0,zt-at),St=c();let Dt=I(c,-.5,.5)*st,Gt=I(c,.05,X);St<.4?Gt=X+I(c,-.04,.02):Dt=(St<.7?-.5:.5)*st+I(c,-.03,.03);const It=vt<ht?Uo([i.mats,i.cols]):void 0;q0(i,L+dt*vt-Pt*Dt,Gt,N+Pt*vt+dt*Dt,I(c,-1.5,1.5),c()*6.3,I(c,-1,1),.07*I(c,.8,1.2),O0(c,1)),It==null||It()}for(let wt=.3;wt<zt-at;wt+=.6)E.push({x:L+dt*wt,z:N+Pt*wt,r:st*.5+.05})};for(const[L,N,Z]of[[-.69,.2,.96],[.2,3.1,1.27],[3.1,12,1.54],[12,19,1.42]]){const Q=L<=.2?Qt(!0):void 0,X=L===3.1?4.75-L:0;Ut(...nt($0,L,1.23),...nt($0,N,1.23),Z,.59,0,X);for(let st=L+.28;st<N;st+=.47){const[at,ht]=nt($0,st,1.11),zt=st<L+X?Qt(!0):void 0;D(at,Z-.1,ht,.24,95,0,h,.072,{col:()=>new S0(.36,.45,.84),frac:.24,sc:w,size:.043}),zt==null||zt()}Q==null||Q()}{const L=v0(22862540),N=new dn(2,2,2,27,9,6).toNonIndexed(),Z=N.getAttribute("position");for(let Vt=0;Vt<Z.count;Vt++){const p0=Z.getX(Vt),Zt=Z.getY(Vt),c0=Z.getZ(Vt),Ht=Q0.smoothstep(Zt,.35,1),Yt=1-Q0.smoothstep(p0,-1,-.74),r0=1.63+1.49*p0+Yt*(.093*c0*c0+.06*Ht),z0=Q0.smoothstep(r0,2.02,3.1),E0=1.29-.15*Yt+.044*Math.sin(r0*5+c0)+.024*Math.cos(13*r0-c0)-.047*c0*c0,F0=Q0.lerp(E0,1.46,z0),G0=Zt===-1?-.01:.24+(F0-.24)*(.5+.5*Zt),X0=Q0.clamp(.235+.2*r0,.425,.835),R0=1-Q0.smoothstep(G0-X0,.03,.35),Z0=1.284+c0*(.235-.042*Ht-.046*Yt)+.013*Math.sin(9*r0+Zt),oe=Q0.lerp(Z0,1.23+.245*c0,z0),J0=Q0.lerp(oe,.984+.009*Math.sin(13*r0),R0*Math.max(0,-c0)),[se,le]=nt($0,r0,J0);Z.setXYZ(Vt,se,G0,le)}N.computeVertexNormals(),g.push(N);const Q=new et,X=new et,st=new et,at=new et,ht=new et,zt=new et,dt=new et,Pt=new Oe,$t=new et,Ct=new et,wt=v0(25402286),vt=v0(22862541),St=new rn(Q,X,st);for(let Vt=0;Vt<Z.count;Vt+=3){Q.fromBufferAttribute(Z,Vt),X.fromBufferAttribute(Z,Vt+1),st.fromBufferAttribute(Z,Vt+2),St.getNormal(at);const p0=-at.x*$0.cx-at.z*$0.cz,Zt=-at.x*$0.ax-at.z*$0.az,c0=Math.max(.08,p0,Zt*1.52,at.y*.55),Ht=Math.floor(685*Math.sqrt(_)*St.getArea()*c0+L());for(let Yt=0;Yt<Ht;Yt++){dt.lerpVectors(Q,X,L()).lerp(st,1-Math.sqrt(L()));const[r0,z0]=w0($0,dt.x,dt.z);if(dt.y<Math.min(.87,Math.max(.45,.26+.2*r0)))continue;zt.set(0,1,0),Math.abs(at.y)>.94&&zt.set(1,0,0),zt.cross(at).normalize().applyAxisAngle(at,wt()*Math.PI);const E0=Q0.smoothstep(dt.y,.58,1.37),F0=Q0.smoothstep(r0,2.16,3.1),G0=Q0.smoothstep(r0,.31,2.95)*(.36+.64*E0),X0=O0(wt,wt()<.26+.55*G0?2:1).multiplyScalar((I(wt,.86,1.51)+.28*E0)*(1+.19*G0));X0.r*=1+.28*E0+.21*G0,X0.b*=1-.14*E0-.17*G0;for(const R0 of[-1,1]){ht.copy(zt).multiplyScalar(R0).addScaledVector(at,I(wt,.27,.83)),ht.y+=I(wt,-.21,.16)+.25*E0,ht.normalize(),$t.crossVectors(ht,at).normalize().applyAxisAngle(ht,I(wt,-.62,.62)),Pt.makeBasis($t,ht,Ct.crossVectors($t,ht));const Z0=.89*(z0-.921);Pt.scale(Ct.setScalar(Math.min(Z0,I(wt,.049-.01*F0,.09-.025*F0)))).setPosition(dt),i.add(Pt,X0.clone().multiplyScalar(I(wt,.79,1.18)))}if(dt.y>1.01&&z0<1.26&&vt()<.031){const R0=new S0(.35,.48,.91).multiplyScalar(I(vt,.81,1.13));for(let Z0=0;Z0<4;Z0++)q0(w,dt.x,dt.y,dt.z,vt()*6,Z0*2.4,vt()*6,I(vt,.024,.043),R0)}}}const Dt=new dn(2,2,2,20,9,5).toNonIndexed(),Gt=Dt.getAttribute("position");for(let Vt=0;Vt<Gt.count;Vt++){const p0=Gt.getX(Vt),Zt=Gt.getY(Vt),c0=Gt.getZ(Vt),Ht=4.033+.941*p0,Yt=Q0.smoothstep(Ht,3.1,3.44),r0=Q0.smoothstep(Ht,3.77,4.38),z0=r0*Math.sin(Math.PI*Q0.clamp((Ht-3.77)/1.31,0,1)),E0=c0*c0*Q0.smoothstep(Zt,.48,1),G0=.588+(1.46+Yt*(.029+.019*Math.sin(Ht*9+c0)-.043*E0)+z0*(.21-.109*E0+.016*Math.cos(21*Ht))-.588)*(.5+.5*Zt),X0=Q0.smoothstep(G0,.845,1.22),Z0=1.23+(.245+Yt*(.009*Math.sin(Ht*11+Zt)-.046*E0)+z0*(.02-.08*Zt*Zt))*c0+Yt*(.042-.018*r0)*(1-X0),[oe,J0]=nt($0,Ht,Z0);Gt.setXYZ(Vt,oe,G0,J0)}Dt.computeVertexNormals(),g.push(Dt);const It=v0(22862544),Rt=v0(22862555);for(let Vt=0;Vt<Gt.count;Vt+=3){St.setFromAttributeAndIndices(Gt,Vt,Vt+1,Vt+2),St.getNormal(at);const p0=-at.x*$0.cx-at.z*$0.cz,Zt=Math.max(0,p0,at.y*.36),c0=Math.floor(1990*Math.sqrt(_)*St.getArea()*Zt+It());for(let Ht=0;Ht<c0;Ht++){dt.lerpVectors(Q,X,It()).lerp(st,1-Math.sqrt(It()));const[Yt,r0]=w0($0,dt.x,dt.z);if(dt.y<.865)continue;const z0=Q0.smoothstep(Yt,3.82,4.49),E0=I(It,.042,.067)+z0*I(It,.009,.032),F0=Math.min(E0,.88*(5.02-Yt),.88*(r0-.922));if(F0<.029)continue;zt.set(0,1,0),Math.abs(at.y)>.94&&zt.set(1,0,0),zt.cross(at).normalize().applyAxisAngle(at,It()*6.28),ht.copy(zt).addScaledVector(at,I(It,.36,1.12)),ht.y+=I(It,-.17,.56),ht.normalize(),$t.crossVectors(ht,at).normalize().applyAxisAngle(ht,I(It,-.58,.58)),Pt.makeBasis($t,ht,Ct.crossVectors($t,ht)),Pt.scale(Ct.setScalar(F0)).setPosition(dt);const G0=Q0.smoothstep(dt.y,.86,1.45),X0=Q0.smoothstep(Yt+.055*Math.sin(18*dt.y),4.13,4.97),R0=O0(It,It()<.81-.19*z0?2:0);R0.r*=1.31+.19*G0-.09*z0,R0.b*=.78-.09*G0+.12*z0,R0.multiplyScalar((I(It,.94,1.82)+G0*.42)*(.8+.2*G0)*(1-.35*X0)),i.add(Pt,R0),p0>.55&&Rt()<z0*(.13+.32*X0)*G0&&(ht.applyAxisAngle(at,I(Rt,1.45,3.17)),$t.crossVectors(ht,at).normalize(),Pt.makeBasis($t,ht,Ct.crossVectors($t,ht)),Pt.scale(Ct.setScalar(F0*I(Rt,.72,.98))).setPosition(dt),i.add(Pt,R0.multiplyScalar(I(Rt,1.15,1.45))))}}}for(const L of[-1,1]){const N=nt(Le,-.3,L*1.6),Z=nt(Le,-3.7,L*1.6),Q=mi(...nt(Le,-1.5,L*1.6))?Qt():void 0;Ut(...N,...Z,L>0?1.1:.74,.68),Q==null||Q()}const Jt=Qt(!0);Ut(K0.x0+.6,K0.z1-.55,K0.x1-2.2,K0.z1-.55,.85,.7,K0.x1-2.2-pi),Jt(),Ut(K0.x0+.5,K0.z0+.8,K0.x0+.5,K0.z1-2.6,.95,.7),Ut(K0.x0+1.2,K0.z0+.5,K0.x1-3,K0.z0+.5,.8,.6);{const L=Math.round(9e3*_);for(let N=0;N<L;N++){const Z=I(c,K0.x0+.9,K0.x1-.3),Q=I(c,K0.z0+.9,K0.z1-1);if(dr(Z,Q))continue;const X=new S0(I(c,.05,.1),I(c,.12,.2),I(c,.025,.045)),st=mi(Z,Q)?Uo([b.mats,b.cols]):void 0;q0(b,Z,0,Q,I(c,-.35,.35),c()*6.3,I(c,-.3,.3),I(c,.06,.11),X),st==null||st()}}for(const L of Zr.trees.slice(1)){const[N,Z]=L.point;G(N,0,Z,N,L.trunk+.54,Z,.065,.04),D(N,L.trunk+L.crownHeight/2,Z,L.crown/2,960,1,h,.076),E.push({x:N,z:Z,r:.15})}for(const L of es.cypresses)m0(L.at[0],L.at[1],L.height);for(const L of Cs.planters){const N=L.id===es.lamp.bed?Qt(!0):void 0,Z=(L.o[0]+L.o[1])/2;Ut(...nt(Ue,L.s[0],Z),...nt(Ue,L.s[1],Z),L.planting.height,.34);for(let Q=L.s[0]+.2;Q<L.s[1];Q+=.37){const[X,st]=nt(Ue,Q,Z),at=L.id==="elena-south-east-bed-mouth"&&Q<1.8,ht=I(Tt,1.14,1.38);D(X,at?ht-.075:ht,st,at?.159:.245,126,0,h,.068,{col:()=>new S0(.85,.15,.025),frac:.12,sc:w,size:.044})}N==null||N()}{const L=v0(23302358),N=v0(23302367),Z=new dn(2,2,2,32,10,4).toNonIndexed(),Q=Z.getAttribute("position");for(let Ht=0;Ht<Q.count;Ht++){const Yt=Q.getX(Ht),r0=Q.getY(Ht),z0=Q.getZ(Ht),E0=1-Q0.smoothstep(Yt,-1,-.72),F0=Q0.smoothstep(r0,.38,1),G0=3.51+1.64*Yt+E0*.07*z0*z0-.035*(1-E0)*F0,R0=.097+(1.28-.94*E0+.042*Math.cos(6*G0+z0)+.026*Math.sin(15*G0)-.042*z0*z0-.097)*(.5+.5*r0),Z0=Q0.smoothstep(R0,.16,.39),oe=.012*Math.sin(11*G0+5*r0),J0=-1.125+.072*z0+Z0*(.041-.014*F0+oe+z0*(.047-.021*F0-.021*E0)),[se,le]=nt(Ue,G0,J0);Q.setXYZ(Ht,se,R0,le)}Z.computeVertexNormals(),g.push(Z);const X=new rn,st=new et,at=new et;for(let Ht=0;Ht<Q.count;Ht+=3){X.setFromAttributeAndIndices(Q,Ht,Ht+1,Ht+2),X.getNormal(st);const Yt=st.x*Ue.cx+st.z*Ue.cz,r0=Math.max(Yt,Math.abs(st.x*Ue.ax+st.z*Ue.az),st.y,0),z0=Math.floor(X.getArea()*r0*2130*Math.sqrt(_)+L());for(let E0=0;E0<z0;E0++){at.lerpVectors(X.a,X.b,L()).lerp(X.c,1-Math.sqrt(L()));const[,F0]=w0(Ue,at.x,at.z),G0=Math.min(I(L,.052,.085),.87*(F0+1.222),.87*(at.y-.153));if(G0<.036)continue;const X0=O0(L,L()<.24?2:0).multiplyScalar(I(L,.86,1.53)+.32*at.y);if(q0(i,at.x,at.y,at.z,I(L,.34,2.57),L()*6.28,L()*6.28,G0,X0),at.y>1.13&&Yt>.2&&N()<.012)for(let R0=0;R0<4;R0++)q0(w,at.x,at.y,at.z,N()*6,R0*2.4,N()*6,.036,new S0(.87,.081,.018))}}const ht=v0(23302196),zt=es.lamp,dt=f.geo.getAttribute("position");for(const[Ht,Yt,r0]of[[1.076,-1.134,.18],[1.19,-1.108,.27],[1.29,-1.148,.14],[1.71,-1.124,.22],[1.832,-1.123,.32],[1.97,-1.095,.21]])for(let z0=0;z0<46;z0++){const[E0,F0]=nt(Ue,Ht+I(ht,-.036,.036),Yt+I(ht,-.018,.018)),G0=I(ht,.54,1.18)*r0;ha.set(-I(ht,.16,1.08),2.4*z0,I(ht,-.3,.3),"YXZ"),Ss.compose(Ka.set(E0,.104,F0),la.setFromEuler(ha),Ps.setScalar(G0));let X0=!0;for(let R0=0;R0<dt.count;R0++){at.fromBufferAttribute(dt,R0).applyMatrix4(Ss);const[Z0,oe]=w0(Ue,at.x,at.z),J0=.094*G0*Math.abs(dt.getY(R0));if(oe-J0<-1.239||oe+J0>-.856||Math.hypot(Z0-zt.s,oe-zt.o)<.096+J0||at.y-J0<.168&&(Z0-J0<.982||oe-J0<-1.218||oe+J0>-1.032)){X0=!1;break}}X0&&f.add(Ss,O0(ht,2).multiplyScalar(I(ht,.71,1.85)))}const Pt=v0(2265067);for(let Ht=0;Ht<24;Ht++){const[Yt,r0]=nt(Ue,1.143+I(Pt,-.012,.012),-1.541+I(Pt,-.012,.012)),z0=I(Pt,.19,1.03);q0(f,Yt,-.001,r0,-z0,.55+I(Pt,-.23,.305),I(Pt,-.09,.09),I(Pt,.073,.114)+.033*z0,O0(Pt,2).multiplyScalar(I(Pt,.82,1.68)))}const $t=(Ht,Yt,r0)=>{const[z0,E0]=nt(Ue,Ht,Yt);return new et(z0,r0,E0)},Ct=v0(22872330),wt=new et,vt=(Ht,Yt,r0,z0)=>G(Ht.x,Ht.y,Ht.z,Yt.x,Yt.y,Yt.z,r0,z0),St=[1.848,-1.073,1.288];let Dt=$t(1.88,-1.146,.096);for(const[Ht,Yt,r0,z0]of[[1.831,-1.114,.39,.12],[1.879,-1.096,.75,.25],[1.809,-1.112,1.013,.19],[...St,.41],[1.761,-1.031,1.552,.17],[1.923,-1.079,1.758,.26]]){const E0=$t(Ht,Yt,r0);vt(Dt,E0,.015,.011),Dt=E0;for(let F0=0;F0<4;F0++){const G0=Ht-z0*(1-.45*F0),X0=F0===0?-.963:I(Ct,-1.09,-.976),R0=$t(G0,X0,r0+I(Ct,-.075,.156));vt(E0,R0,.007,.003);for(let Z0=0;Z0<Math.round(48*_);Z0++)wt.lerpVectors(E0,R0,Ct()),q0(h,wt.x,wt.y,wt.z,Ct()*3,2.4*Z0,Ct()*6,I(Ct,.038,.081),O0(Ct).multiplyScalar(I(Ct,.92,1.64)));if(F0===0&&(r0<.4||r0>1.2))for(let Z0=0;Z0<9;Z0++)wt.lerpVectors(E0,R0,I(Ct,.7,1)),q0(w,wt.x,wt.y,wt.z,2.4*Z0,Ct()*6,Ct()*6,I(Ct,.023,.043),new S0(.92,I(Ct,.035,.14),.012))}}const Gt=v0(22872358),It=(Ht,Yt,r0,z0=1)=>{const E0=new et,F0=new et,G0=new et,X0=new et,R0=new et,Z0=new Oe;let oe=Gt()*Math.PI;for(const[J0,se,le]of Yt){const me=$t(J0,se,le);vt(Ht,me,r0,.76*r0),r0*=.76,E0.subVectors(me,Ht).normalize();const he=.011/(_*Ht.distanceTo(me));for(let xe=he*Gt();xe<1;xe+=he*I(Gt,.49,1.69)){wt.lerpVectors(Ht,me,xe),oe+=I(Gt,.88,2.18),F0.set(0,1,0),Math.abs(E0.y)>.93&&F0.set(1,0,0),F0.cross(E0).normalize().applyAxisAngle(E0,oe);const io=z0*I(Gt,.039,.067)*(.83+Math.min(.25,55*r0));for(const Eo of[-1,1]){G0.copy(F0).multiplyScalar(Eo).applyAxisAngle(E0,I(Gt,-.35,.35)),G0.addScaledVector(E0,I(Gt,.16,.85)),G0.y+=I(Gt,-.24,.42),G0.normalize(),X0.crossVectors(G0,E0).normalize().applyAxisAngle(G0,I(Gt,-.89,.89)),Z0.makeBasis(X0,G0,R0.crossVectors(X0,G0)),Z0.scale(R0.setScalar(io*I(Gt,.72,1.07))).setPosition(wt);const xn=O0(Gt,Gt()<.3?2:0).multiplyScalar(I(Gt,.79,1.53));h.add(Z0,xn)}}Ht=me}return Ht},Rt=It($t(...St),[[1.807,-1.274,1.372],[1.752,-1.483,1.318],[1.672,-1.627,1.263]],.008),Vt=It(Rt,[[1.559,-1.551,1.168],[1.561,-1.464,1.029]],.005),p0=It(Rt,[[1.713,-1.636,1.093],[1.672,-1.616,.925]],.003);It(Vt,[[1.511,-1.397,.958],[1.423,-1.367,.892]],.003),It(Vt,[[1.559,-1.566,.907],[1.574,-1.533,.734]],.003);const Zt=It($t(1.831,-1.114,.39),[[1.697,-1.119,.305],[1.618,-1.235,.352],[1.575,-1.316,.344],[1.479,-1.335,.314]],.006,.68),c0=It(Zt,[[1.323,-1.29,.289],[1.217,-1.283,.34]],.004);It(Zt,[[1.409,-1.422,.364],[1.295,-1.478,.298]],.003),It(Zt,[[1.606,-1.394,.396],[1.571,-1.411,.471]],.003),It(c0,[[1.113,-1.236,.287],[1.067,-1.141,.277]],.003),It(c0,[[1.177,-1.403,.337],[1.119,-1.488,.279]],.003),It(c0,[[1.265,-1.169,.366],[1.319,-1.109,.313]],.003),It(p0,[[1.686,-1.629,.821],[1.727,-1.606,.666]],.002),It(p0,[[1.554,-1.54,.793],[1.531,-1.454,.692]],.002)}for(const L of nc){const[N,Z,Q,X]=L;for(let st=0;st<3800*_;st++){const at=c(),ht=c(),zt=St=>(1-ht)*(N[St]+(Z[St]-N[St])*at)+ht*(X[St]+(Q[St]-X[St])*at),dt=zt(0),Pt=zt(1),$t=I(c,-.38,.38),Ct=c()*6.28,wt=I(c,.035,.076),vt=O0(c,2);Math.hypot(dt+154.68,Pt-61.42)<.445||q0(b,dt,.098,Pt,$t,Ct,0,wt,vt)}}{const L=v0(23422539);for(let N=0;N<3;N++){const Z=N*2.4;for(let Q=0;Q<5;Q++){const X=Z+I(L,-.35,.39),st=.094+.016*Q+I(L,-.007,.007),at=new Ko(1,0);at.scale(I(L,.013,.027),I(L,.007,.014),I(L,.021,.043)),at.rotateY(X+I(L,-.82,.82)),at.translate(d0+st*Math.sin(X),.095,Kt+st*Math.cos(X)),x.push(at)}}for(let N=0;N<37;N++){const Z=L()*Math.PI*2,Q=I(L,.137,.257),X=d0+Q*Math.sin(Z),st=Kt+Q*Math.cos(Z),at=L()<.39,ht=Math.floor(I(L,3,8));for(let zt=0;zt<ht;zt++){const dt=at?new S0(.29,.19,.058):O0(L,2),Pt=I(L,.022,.047);ha.set(I(L,.43,1.26),Z+zt*2.4,I(L,-.21,.21),"YXZ"),Ka.set(X+I(L,-.009,.009),.097,st+I(L,-.009,.009)),Ps.set(Pt*I(L,1.55,2.65),Pt,Pt),b.add(Ss.compose(Ka,la.setFromEuler(ha),Ps),dt.multiplyScalar(I(L,.61,1.32)))}}}for(const L of[-1,1]){const[N,Z]=nt(Te,-1.55,L*1.34);for(let st=0;st<24;st++)q0(u,N,te+.08,Z,-I(Tt,.14,.83),st*2.4,0,I(Tt,.65,1.42),O0(Tt,0));const[Q,X]=nt(Te,Ao-1.65,L*.83);p.obox(Q,X,1,0,.013,.013,2.82,3.46),D(Q,2.78,X,.36,325,1,h,.075);for(let st=0;st<6;st++){const at=st*2.39;for(let ht=0;ht<11;ht++)q0(h,Q+Math.cos(at)*.22,2.73-ht*.05,X+Math.sin(at)*.22,2.1,at+ht,0,.135,O0(Tt,0))}}u0(-122.57,81.95,7.1),T0(-138.07,82.45,4.3,2.2,!0),T0(-142.07,86.45,5.7,3.4,!1),T0(-139.07,98.45,5.5,2.6,!1);for(const[L,N]of[[-138.53,90.98],[-138,92.04],[-137.45,93.42]])lt(L,N,2.6);Ut(-137.88,92.2,-134.84,98.71,1.44,.8);for(let L=0;L<32;L++){const N=L/32,Z=-138.39+N*3.68,Q=90.36+N*8.22;D(Z,I(Tt,1.27,1.48),Q,I(Tt,.21,.32),90,1,h,.085,{col:()=>new S0(.71,.024,.04),frac:.085,sc:w,size:.057})}Ut(-134.96,98.59,-136.61,99.59,1.42,.66);for(let L=0;L<9;L++)D(-134.95-L*.2,1.37,98.66+L*.12,.235,80,1,h,.08,{col:()=>new S0(.71,.024,.04),frac:.09,sc:w,size:.055});const D0=Qt();Ut(-135.95,83.3,-125,82.1,1.15,.65),Ut(-124.9,82.1,-118.3,83.5,1.14,.69),D0(),Ut(-118.2,86.22,-117.1,93.57,1.04,.85);const pe=Qt();Ut(-118.6,94.7,-127.7,100.67,.87,.62,.74),pe();for(const[L,N]of[[-123.85,81.3],[-121.22,81.9],[-118.35,87.51],[-118.17,88.23]])lt(L,N,2.38);const ke=Qt();T0(-112.4,84.9,5.7,3.3,!1),u0(-111.8,89.3,8.7),m0(-115.2,86.8,5.4),ke();const ee=v0(23612202);for(const L of[-1,1]){const N=(at,ht,zt)=>{const[dt,Pt]=nt(k0,Ze.a0+at,L*ht);return[dt,M0+zt,Pt]},Z=N(.58,1.18,0),Q=N(.26,1.09,1.19),X=N(.205,.99,2.28);G(...Z,...Q,.031,.019),G(...Q,...X,.019,.013);const st=L>0?6:3;for(let at=0;at<st;at++){const ht=.24+.77*at/(st-1),zt=L>0&&(at===2||at===4||at===5),dt=N(.095,ht+.08,2.47+ee()*.055),Pt=N(-.21,ht,zt?2.74+ee()*.26:2.45+ee()*.12);G(...X,...dt,.01,.007),G(...dt,...Pt,.007,.004);const $t=N(-.25,ht-.08,Pt[1]-M0-.16);G(...Pt,...$t,.004,.002);for(const[Ct,wt]of[[dt,Pt],[Pt,$t]])for(let vt=0;vt<29*_;vt++){const St=ee(),Dt=Ct[0]+St*(wt[0]-Ct[0]),Gt=Ct[1]+St*(wt[1]-Ct[1]),It=Ct[2]+St*(wt[2]-Ct[2]);q0(h,Dt,Gt,It,ee()*3,vt*2.4,ee()*6,I(ee,.064,.125),O0(ee,1).multiplyScalar(I(ee,.78,1.68))),zt&&vt%4===0&&q0(m,Dt,Gt,It,ee()*6,ee()*6,ee()*6,.078,bn(ee))}}}const j0=v0(2361),Y0=(L,N,Z=.065)=>{const[Q,X]=nt(k0,Ze.a1-Z,L);return[Q,M0+N,X]},de=Y0(-.74,.65),ze=Y0(-.49,1.06);G(...Y0(-1.09,0,.2),...de,.026,.018),G(...de,...ze,.018,.012);for(const L of[-.96,-.69,-.38,-.16,.31,.72,.94]){const N=Y0(L*.78-.13,I(j0,1.43,1.89)),Z=Y0(L,I(j0,1.94,2.24),.1);G(...ze,...N,.008,.005),G(...N,...Z,.005,.002);for(let Q=0;Q<42*_;Q++){const X=j0(),st=N[0]+X*(Z[0]-N[0]),at=N[1]+X*(Z[1]-N[1]),ht=N[2]+X*(Z[2]-N[2]);q0(h,st,at,ht,j0()*3,Q*2.4,j0()*6,I(j0,.055,.098),O0(j0,1))}}const Se=(L,N,Z,Q,X,st,at)=>{const ht=N<0||L<0,zt=ht?.138:.385,dt=v0(at),Pt=new Ko(1,3),$t=Pt.getAttribute("position"),Ct=Dt=>Math.sign(Dt)*Math.pow(Math.abs(Dt),ht?.47:.86),wt=zt+X*.42;for(let Dt=0;Dt<$t.count;Dt++){const Gt=$t.getX(Dt),It=$t.getY(Dt),Rt=$t.getZ(Dt),Vt=Math.sin(8*Gt+4*It+12*Rt+at),p0=N+Q*Ct(Rt),[Zt,c0]=nt(mt,-L+Z*Ct(Gt)+.0101*p0,p0);$t.setXYZ(Dt,Zt,wt+X*Ct(It)*(.58+.045*Vt),c0)}Pt.computeVertexNormals(),g.push(Pt);const vt=new et,St=new et;for(let Dt=0;Dt<st*_;Dt++){const Gt=3*Math.floor(dt()*$t.count/3);if(vt.fromBufferAttribute($t,Gt).lerp(St.fromBufferAttribute($t,Gt+1),dt()),vt.lerp(St.fromBufferAttribute($t,Gt+2),1-Math.sqrt(dt())),vt.y<(ht?.198:zt+.004))continue;const It=Q0.smoothstep(vt.y,wt,zt+X),Rt=O0(dt,1).multiplyScalar(I(dt,.65,1.28)+.46*It);ht||Rt.multiplyScalar(.68),Rt.r*=1.18+.3*It,q0(i,vt.x,vt.y,vt.z,I(dt,.25,1.82),Dt*2.4,dt()*6.28,I(dt,.036,ht?.063:.074),Rt)}};Se(1.128,-1.347,.162,.382,.235,2950,28001),Se(1.38,-1.128,.205,.161,.224,1820,28002),Se(1.17,1.27,.16,.22,.13,400,29671),Se(1.46,1.55,.21,.18,.16,460,29672),Se(1.23,1.91,.19,.22,.19,510,29673);for(const[L,[N,Z,Q,X]]of[[-1.33,.28,.121,.214],[-.94,.225,.133,.228],[-.55,.3,.141,.239],[-.09,.29,.117,.217],[.32,.23,.129,.215],[.77,.32,.134,.225],[1.27,.32,.12,.205]].entries())Se(-1.15,N,Q,Z,X,610,21970+L);const Ie=v0(2197),we=v0(2799),Ke=[],Be=(L,N,Z)=>{const[Q,X]=nt(mt,L+.0101*N,N);return new et(Q,Z,X)},no=(L,N,Z)=>{G(L.x,L.y,L.z,N.x,N.y,N.z,Z?.005:.009,.002,Z?y:Ke);const Q=new et,X=Math.round((Z?16:24)*_);for(let st=0;st<X;st++){Q.lerpVectors(L,N,.09+.91*(st+1)/X);const at=Z?I(we,.22,1.44):I(we,1.32,2.68),ht=Z?I(we,.031,.068):I(we,.075,.148),zt=O0(we,1).multiplyScalar(I(we,.54,1.26));Z?zt.multiply(new S0(1.74,1.11,1.44)):zt.multiply(new S0(1.48,1.23,1.06)),q0(Z?i:h,Q.x,Q.y,Q.z,at,2.4*st,we()*6.28,ht,zt)}};for(let L=0;L<28;L++){const N=-1.53+L*.112,Z=Be(1.15,N,.115),Q=Be(I(Ie,1.1,1.19),N,I(Ie,.19,.28));G(Z.x,Z.y,Z.z,Q.x,Q.y,Q.z,.014,.009);for(let X=0;X<6;X++){const st=Be(I(Ie,1.01,1.3),N+I(Ie,-.096,.096),I(Ie,.34,.43)+.027*Math.cos(L*.45));no(Q,st,!0)}}const Je=L=>ot(L.map(([N,Z,Q,X])=>{const st=Be(N,Z,Q),[at,ht]=w0(k0,st.x,st.z);return[at,ht,Q,X]}),Ke),Bs=[Je([[1.612,-.787,.085,.092],[1.607,-.796,.138,.085],[1.586,-.814,.235,.062],[1.594,-.846,.36,.057],[1.57,-.87,.62,.05],[1.55,-.76,1.07,.056],[1.61,-.89,1.38,.036],[1.64,-1.23,1.57,.021],[1.59,-1.55,1.66,.009]]),Je([[1.628,-.965,.09,.063],[1.632,-.974,.138,.058],[1.65,-.976,.217,.044],[1.643,-1.002,.33,.041],[1.65,-1.01,.48,.039],[1.62,-.84,.91,.042],[1.59,-.62,1.24,.037],[1.64,-.21,1.42,.028],[1.62,.36,1.29,.019],[1.66,.85,1.59,.014],[1.61,1.29,1.51,.007]])];Je([[1.58,-.82,.27,.018],[1.529,-.78,.163,.029],[1.45,-.74,.113,.008]]),Je([[1.59,-.82,.238,.016],[1.627,-.727,.149,.022],[1.66,-.66,.108,.006]]),Je([[1.65,-.986,.231,.012],[1.594,-1.033,.154,.022],[1.519,-1.062,.108,.007]]),Je([[1.65,-.977,.207,.014],[1.701,-.948,.15,.019],[1.744,-.92,.106,.006]]);const wn=v0(21972799);for(const[L,N]of Bs.entries()){const Z=L===0?11:31;for(let Q=0;Q<Z;Q++){const X=N.getPointAt((L===0?.59:.38)+(L===0?.41:.62)*Q/(Z-1)),[st,at]=w0(mt,X.x,X.z),ht=Be(I(Ie,1.38,1.66),at+I(Ie,-.13,.13),X.y+I(Ie,-.33,.26));no(X,ht,!1);const zt=X.clone().lerp(ht,.64);no(zt,Be(st-.0101*at-.12,at+I(Ie,-.16,.16),ht.y+.14),!1);const dt=2+Math.floor(4*wn());for(let Pt=0;Pt<dt;Pt++){const $t=X.clone().lerp(ht,I(wn,.22,.98)),Ct=Be(I(wn,1.26,1.62),at+I(wn,-.12,.12),$t.y+I(wn,-.23,.09));no($t,Ct,!1)}}}{const L=F1.walls.find(wt=>wt.id===es.sign.wall),[N,Z]=L.points,Q=V0(N,[Z[0]-N[0],Z[1]-N[1]]),X=(wt,vt,St)=>{const[Dt,Gt]=nt(Q,wt,-L.thickness/2-St);return new et(Dt,vt,Gt)},st=v0(23422286),at=v0(22862342),ht=(wt,vt,St,Dt,Gt)=>{G(wt.x,wt.y,wt.z,vt.x,vt.y,vt.z,St,Dt);const It=new et;for(let Rt=0;Rt<Math.round(Gt*_);Rt++){It.lerpVectors(wt,vt,st());const Vt=O0(st,1).multiplyScalar(I(st,.85,1.72));q0(h,It.x,It.y,It.z,I(st,.44,2.62),Rt*2.4,I(st,-.8,.8),I(st,.041,.083),Vt)}},zt=X(1.76,.064,.29),dt=X(1.65,.52,.139),Pt=X(1.71,.93,.115),$t=X(1.44,1.34,.136);ht(zt,dt,.026,.019,8),ht(dt,Pt,.019,.014,16),ht(Pt,$t,.014,.009,25);const Ct=[[$t,[[1.18,1.42],[.92,1.38],[.66,1.49],[.46,1.51],[.26,1.43]]],[$t,[[1.23,1.24],[.95,1.3],[.62,1.25],[.41,1.18],[.22,1.08]]],[Pt,[[1.35,.84],[1.12,.87],[.92,.76],[.58,.69]]],[dt,[[1.42,.62],[1.15,.6],[.94,.52]]]];for(const[wt,vt]of Ct){let St=wt;for(const[Dt,[Gt,It]]of vt.entries()){const Rt=X(Gt,It,I(st,.11,.195));ht(St,Rt,.009-.0014*Dt,.006-.001*Dt,Dt===0?19:10);const Vt=X(Gt+.04,It+I(st,-.07,.054),I(st,.2,.26));ht(Rt,Vt,.003,.001,12);const p0=It>1?5:3;for(let Zt=0;Zt<p0;Zt++){const c0=St.clone().lerp(Rt,(Zt+.5)/p0),[Ht]=w0(Q,c0.x,c0.z),Yt=X(Ht+I(at,-.035,.075),Math.min(1.51,c0.y+I(at,-.108,.072)),I(at,.206,.312));ht(c0,Yt,.003,.001,29)}St=Rt}}for(let wt=0;wt<52;wt++){const vt=X(I(st,1.42,1.95),.07,I(st,.255,.36)),St=X(I(st,1.16,2.17),I(st,.24,.56),I(st,.15,.56));ht(vt,St,.007,.002,23)}}{const L=v0(228719),N=v0(228759),Z=new Ko(1,2),Q=Z.getAttribute("position"),X=wt=>Math.sign(wt)*Math.pow(Math.abs(wt),.65);for(let wt=0;wt<Q.count;wt++){const vt=X(Q.getX(wt)),St=X(Q.getY(wt)),Dt=X(Q.getZ(wt)),[Gt,It]=nt(Nt,-1.014+.29*vt,-.952+.052*Dt),Rt=.348-.045*vt+.014*Math.sin(7*vt+3*Dt);Q.setXYZ(wt,Gt,.052+(.5+.5*St)*(Rt-.052),It)}Z.computeVertexNormals(),g.push(Z);for(const[wt,vt]of[[-.756,.304],[-.851,.337],[-1.024,.356],[-1.149,.378],[-1.26,.37]])for(let St=0;St<9;St++){const[Dt,Gt]=nt(Nt,wt+I(L,-.021,.021),I(L,-.974,-.935)),It=St%3-1,[Rt,Vt]=nt(Nt,wt+I(L,-.038,.043),-.948+It*.047+I(L,-.013,.013)),p0=vt+I(L,-.032,.023)-.022*Math.abs(It);G(Dt,0,Gt,Rt,p0,Vt,.003,.001);for(let Zt=0;Zt<3;Zt++)q0(h,Rt,p0,Vt,I(L,.46,1.37),St*1.84+Zt*2.14,I(L,-.49,.49),I(L,.029,.048),O0(L,2))}const st=new rn,at=new et,ht=new et,zt=new et,dt=new et,Pt=new et,$t=new Oe,Ct=v0(228764);for(let wt=0;wt<Q.count;wt+=3){st.setFromAttributeAndIndices(Q,wt,wt+1,wt+2).getNormal(ht);const vt=-ht.x*Nt.cx-ht.z*Nt.cz,St=ht.x*Nt.ax+ht.z*Nt.az,Dt=Math.max(.09,vt,-St,.87*ht.y),Gt=Math.floor(5400*Math.sqrt(_)*st.getArea()*Dt+N());for(let It=0;It<Gt;It++){at.lerpVectors(st.a,st.b,N()).lerp(st.c,1-Math.sqrt(N()));const Rt=at.y<.177;if(Rt&&(at.y<.074||vt<.15))continue;const Vt=Rt?Ct:N;zt.set(0,1,0),Math.abs(ht.y)>.95&&zt.set(1,0,0),zt.cross(ht).normalize().applyAxisAngle(ht,Vt()*6.28).addScaledVector(ht,I(Vt,.29,.96)).normalize(),dt.crossVectors(zt,ht).normalize().applyAxisAngle(zt,I(Vt,-.64,.64)),$t.makeBasis(dt,zt,Pt.crossVectors(dt,zt));const[p0,Zt]=w0(Nt,at.x,at.z),c0=Math.min(I(Vt,.037,.059),.88*(p0+1.356),.88*(-.818-Zt)),Ht=O0(Vt,2).multiplyScalar(I(Vt,.65,1.31)+.48*Q0.smoothstep(at.y,.21,.39));Ht.r*=1.23,Ht.b*=.63,h.add($t.scale(Pt.setScalar(c0)).setPosition(at),Ht)}}}{const L=v0(23582367),N=v0(21962245),Z=(vt,St,Dt)=>{const[Gt,It]=nt(Nt,vt,St);return new et(Gt,Dt,It)},Q=vt=>{ot(vt.map(([It,Rt,Vt,p0])=>{const[Zt,c0]=w0(k0,...nt(Nt,It,Rt));return[Zt,c0,Vt,p0]}),Ke);const[St,Dt,Gt]=vt[vt.length-1];return Z(St,Dt,Gt)},X=(vt,St,Dt,Gt)=>G(vt.x,vt.y,vt.z,St.x,St.y,St.z,Dt,Gt,Ke);Q([[-1.35,.53,-.035,.072],[-1.354,.54,.18,.052],[-1.39,.49,.85,.043],[-1.36,.56,1.45,.038],[-1.45,.55,2.12,.045]]);const st=Q([[-1.45,.55,2.12,.036],[-1.33,.56,2.36,.029],[-1.05,.47,2.66,.021]]),at=Q([[-1.45,.55,2.12,.038],[-1.59,.63,2.43,.03],[-1.82,.65,2.85,.021]]),ht=Q([[-1.45,.55,2.12,.029],[-1.41,.67,2.53,.023],[-1.53,.87,3.08,.016]]),zt=[[st,-.862,.51,2.72],[st,-.96,.73,2.98],[st,-1.18,.64,3.18],[st,-1.29,.91,2.92],[st,-1.33,.37,3.14],[ht,-1.13,1.09,3.22],[ht,-1.39,.82,3.435],[ht,-1.63,.51,3.43],[ht,-1.71,1.1,3.16],[ht,-1.89,.81,3.448],[at,-1.66,.56,2.81],[at,-1.93,.42,3.15],[at,-2.18,.59,3.01],[at,-2.12,.88,3.31],[at,-2.02,1.09,2.94],[at,-1.99,.56,2.76],[st,-1.21,.65,2.635],[ht,-1.66,.69,3.2],[at,-1.99,.59,3.3]],dt=new et;for(const[vt,St,Dt,Gt]of zt){const It=Z(St,Dt,Gt);X(vt,It,I(L,.009,.015),.006);for(let Rt=0;Rt<12;Rt++){const Vt=Rt*2.4+I(L,-.44,.44),p0=I(L,.072,.213),Zt=vt.clone().lerp(It,I(L,.26,.98)),c0=Gt+I(L,-.12,.186),Ht=Math.max(Math.min(c0,Zt.y)<2.98?.444:.22,Dt+p0*Math.cos(Vt)),Yt=Z(St+p0*Math.sin(Vt),Ht,c0);X(Zt,Yt,.004,.002);const r0=Q0.smoothstep(c0,2.68,3.49),z0=Math.round(42*_);for(let E0=0;E0<z0;E0++){const F0=Math.sqrt((E0+N())/z0);dt.lerpVectors(Zt,Yt,F0);const G0=r0*F0,X0=O0(N,N()<.39+.61*G0?2:1).multiplyScalar(I(N,.73,1.48)+G0*1.17);X0.r*=1.05+.51*G0,q0(h,dt.x,dt.y,dt.z,I(N,.38,2.65)-.29*G0,Vt+2.4*E0,N()*6.28,I(N,.05,.091),X0)}}}const Pt=Z(-1.64,.36,3.124),$t=Z(-1.48,-.05,3.018),Ct=Z(-1.454,-.247,2.862);X(ht,Pt,.014,.011),X(Pt,$t,.011,.009),X($t,Ct,.009,.008);const wt=v0(21962248);for(const[vt,St,Dt,Gt]of[[-1.21,-.246,2.775,.159],[-1.336,-.291,2.563,.142],[-1.634,-.258,2.649,.148],[-1.716,-.274,2.761,.142],[-1.153,-.264,2.647,.114],[-1.544,-.234,2.777,.166]]){const It=Z(vt,St,Dt);X(Ct,It,.007,.004);for(let Rt=0;Rt<7;Rt++){const Vt=2.4*Rt,p0=Ct.clone().lerp(It,I(wt,.31,.98)),Zt=Z(vt+Gt*Math.cos(Vt),St+.038*Math.sin(Vt),Dt+I(wt,-.107,.073));X(p0,Zt,.003,.0015);const c0=Math.round(34*_);for(let Ht=0;Ht<c0;Ht++){dt.lerpVectors(p0,Zt,Math.sqrt((Ht+wt())/c0));const Yt=O0(wt,wt()<.39?2:1).multiplyScalar(I(wt,.73,1.48));q0(h,dt.x,dt.y,dt.z,I(wt,.87,2.73),Vt+Ht*2.4,wt()*6.28,I(wt,.043,.079),Yt)}}}}{const L=v0(21962287),N=v0(22872197),Z=(Ct,wt,vt)=>{const[St,Dt]=nt(Nt,Ct,-vt);return new et(St,wt,Dt)},Q=(Ct,wt,vt,St)=>G(Ct.x,Ct.y,Ct.z,wt.x,wt.y,wt.z,vt,St),X=Z(1.13,.31,.34),st=Z(1.19,1.39,.27),at=Z(1.04,1.67,.236),ht=Z(.82,2.08,.268);Q(X,st,.032,.022),Q(st,at,.022,.016),Q(at,ht,.016,.011);const zt=[[ht,[[.73,2.39],[.54,2.61],[.31,2.68],[.09,2.63],[-.12,2.73],[-.39,2.67]]],[ht,[[.93,2.33],[1.19,2.46],[1.43,2.52],[1.77,2.41]]],[at,[[.81,1.92],[.69,1.86],[.65,1.61]]],[st,[[1.41,1.63],[1.55,1.84],[1.84,1.98]]],[ht,[[.66,2.21],[.565,2.06],[.57,1.9],[.61,1.76]]],[ht,[[.76,2.33],[.62,2.51],[.37,2.58],[.06,2.58],[-.28,2.6],[-.63,2.49]]],[at,[[1.32,1.84],[1.55,2.04],[1.71,2.16],[1.96,2.07]]]];for(const[Ct,wt]of zt){let vt=Ct;for(const[St,[Dt,Gt]]of wt.entries()){const It=Z(Dt,Gt,I(L,.295,.359));Q(vt,It,.011-.0015*St,.009-.0014*St);const Rt=Gt>2.3?10:4;for(let Vt=0;Vt<Rt;Vt++){const p0=vt.clone().lerp(It,(Vt+.5)/Rt),Zt=Z(Dt+I(L,-.018,.098),Gt+I(L,Math.abs(Dt)<.46?-.01:-.075,.132),I(L,.326,.459));Q(p0,Zt,.004,.0018);const c0=new et;for(let Yt=0;Yt<Math.round(9*_);Yt++)c0.lerpVectors(p0,Zt,N()),q0(h,c0.x,c0.y,c0.z,I(N,.42,2.41),Yt*2.4,N()*6.28,I(N,.048,.103),O0(N,1));if(Vt%4===0)continue;const Ht=bn(N);for(let Yt=0;Yt<Math.round(13*_);Yt++)c0.lerpVectors(p0,Zt,I(N,.42,1)),q0(m,c0.x,c0.y,c0.z,N()*6,N()*6,N()*6,I(N,.027,.059),Ht.clone().multiplyScalar(I(N,.65,1.34)))}vt=It}}const dt=v0(228741),Pt=v0(219641),$t=[[ht,[[.71,2.27],[.53,2.48],[.29,2.58],[.03,2.63],[-.24,2.57],[-.48,2.55],[-.67,2.61],[-.86,2.49],[-1.03,2.34]]],[ht,[[1.02,2.24],[1.29,2.27],[1.53,2.41],[1.84,2.31]]],[at,[[1.22,1.88],[1.44,2.11],[1.78,2.18]]],[at,[[.87,1.78],[1.03,2.02],[1.26,2.16],[1.53,2.12]]],[ht,[[.96,2.31],[.88,2.56],[.69,2.62],[.47,2.65],[.24,2.68],[.014,2.59],[-.18,2.67],[-.42,2.65],[-.65,2.54]]],[ht,[[.61,2.34],[.49,2.52],[.23,2.56],[.04,2.57],[-.21,2.55],[-.43,2.56]]],[ht,[[.71,2.27],[.68,2.44],[.88,2.51],[1.07,2.44]]]];for(const[Ct,wt]of $t){let vt=Ct;for(const[St,Dt]of wt){const Gt=Z(St,Dt,I(dt,.355,.452));Q(vt,Gt,vt===Ct?.016:.01,.007);for(let It=0;It<8;It++){const Rt=vt.clone().lerp(Gt,(It+.5)/8),[Vt]=w0(Nt,Rt.x,Rt.z),p0=I(dt,-.132,.205),Zt=Z(Vt+I(dt,-.094,.094),Math.max(Math.abs(Vt)<.6?2.56:0,Rt.y+p0),I(dt,.367,.592));Q(Rt,Zt,.004,.0015);const c0=new et;for(let Ht=0;Ht<Math.round(24*_);Ht++)c0.lerpVectors(Rt,Zt,Pt()),q0(h,c0.x,c0.y,c0.z,I(Pt,.32,2.7),Ht*2.4,Pt()*6,I(Pt,.046,.091),O0(Pt).multiplyScalar(I(Pt,.86,1.72)));if(dt()<.17)for(let Ht=0;Ht<6;Ht++)c0.lerpVectors(Rt,Zt,I(Pt,.7,1)),q0(m,c0.x,c0.y,c0.z,Pt()*6,Pt()*6,Pt()*6,I(Pt,.026,.051),bn(Pt))}vt=Gt}}}{const L=v0(22872196),N=new Ko(1,7),Z=N.getAttribute("position"),Q=vt=>Math.sign(vt)*Math.pow(Math.abs(vt),.58);for(let vt=0;vt<Z.count;vt++){const St=Z.getX(vt),Dt=Z.getY(vt),Gt=Z.getZ(vt),It=.014*Math.sin(13*St+9*Gt+8*Dt),Rt=Q(Dt),Vt=.068*Math.sin(5*St+1.7*Gt)+.044*Math.cos(8*Gt-3*St),p0=.86+.545*Rt+(.5+.5*Rt)*Vt,Zt=Q0.smoothstep(Rt,-.96,-.08),c0=Q0.smoothstep(p0,.427,.62),Ht=c0*Q0.smoothstep(St,-.14,.75),Yt=1.145+.125*Zt+Q(St)*(.47+.111*Zt+It-.055*Rt*Rt)+Ht*(.269-.062*Rt+.026*Math.cos(8*Gt+4*Dt)),r0=-.56-.04*Zt+Q(Gt)*(.291+.024*Zt+It-.052*Rt*Rt)-c0*(.042+.029*Math.max(0,-Gt))-.026*Ht,[z0,E0]=nt(Nt,Yt,r0);Z.setXYZ(vt,z0,p0,E0)}N.computeVertexNormals(),g.push(N);const X=new et,st=new et,at=vt=>{const St=3*Math.floor(vt()*Z.count/3);X.fromBufferAttribute(Z,St).lerp(st.fromBufferAttribute(Z,St+1),vt()),X.lerp(st.fromBufferAttribute(Z,St+2),1-Math.sqrt(vt()))};for(let vt=0;vt<Math.round(4900*_);vt++){if(at(L),X.y<.522)continue;const St=Q0.smoothstep(X.y,.34,1.4),Dt=O0(L,2).multiplyScalar(I(L,.75,1.46)+St*.69);q0(h,X.x,X.y,X.z,I(L,.12,2.36),vt*2.4,L()*6.28,I(L,.052,.082),Dt)}const ht=v0(22872143);for(let vt=0;vt<38;vt++){const St=.783+.835*(vt+ht())/38,Dt=.303*Q0.smoothstep(St,1.4,1.61),[Gt,It]=nt(Nt,St,I(ht,-.909,-.849)),[Rt,Vt]=nt(Nt,St+Dt+I(ht,-.07,.117),I(ht,-.995,-.944)),p0=I(ht,.524,.736),Zt=.471;G(Gt,.349,It,Gt,Zt,It,.006,.004),G(Gt,Zt,It,Rt,p0,Vt,.004,.002);for(let c0=0;c0<Math.round(37*_);c0++){const Ht=ht(),Yt=O0(ht,ht()<.44?2:0).multiplyScalar(I(ht,.82,1.51));q0(i,Gt+Ht*(Rt-Gt),Zt+Ht*(p0-Zt),It+Ht*(Vt-It),I(ht,.31,2.24),c0*2.4,ht()*6,Math.min(.82*(Zt+Ht*(p0-Zt)-.425),I(ht,.043,.079)),Yt)}}const zt=v0(25402196),dt=v0(21962286);for(let vt=0;vt<340;vt++){at(dt);const[St,Dt]=w0(Nt,X.x,X.z);if(X.y<.76||St>.89||Dt>-.51)continue;const[Gt,It]=nt(Nt,Math.max(.592,St-I(dt,.08,.175)),Dt-.066),Rt=X.y+I(dt,-.018,.131);G(X.x,X.y,X.z,Gt,Rt,It,.005,.002);for(let Vt=0;Vt<Math.round(15*_);Vt++){const p0=dt();q0(i,X.x+(Gt-X.x)*p0,X.y+(Rt-X.y)*p0,X.z+(It-X.z)*p0,I(dt,.27,2.1),Vt*2.4,dt()*6,I(dt,.045,.073),O0(dt,2))}if(vt%2)for(let Vt=0;Vt<5;Vt++)q0(i,Gt,Rt,It,dt()*6,Vt*2.4,dt()*6,I(dt,.023,.045),O0(zt,2))}const Pt=v0(21962327);for(let vt=0;vt<192;vt++){at(Pt);const[St,Dt]=w0(Nt,X.x,X.z);if(X.y<.55||Dt>-.77&&X.y<1.25)continue;const[Gt,It]=nt(Nt,St+I(Pt,-.024,.024),Math.max(-1.023,Dt-(Dt<-.77?.044:.016))),Rt=X.y+I(Pt,.012,.061);G(X.x,X.y,X.z,Gt,Rt,It,.004,.002);const Vt=3+Math.floor(Pt()*4),p0=Dt<-.83&&St>.89&&Rt>.77&&Rt<1.24&&(St>1.58||vt%2===0),Zt=Math.abs(St-.85)<.035&&Rt>1.3&&Rt<1.4&&Dt>-.86&&Dt<-.68||Math.abs(St-1.71)<.08&&Rt>1.37&&Dt>-.8&&Dt<-.71;for(let c0=0;c0<Vt;c0++){const Ht=I(Pt,.68,1.25),Yt=p0?new S0(.49*Ht,.63*Ht,.99*Ht):O0(zt,2).multiplyScalar(Ht);Zt&&Yt.setRGB(.42*Ht,.56*Ht,.95*Ht),q0(p0?w:i,Gt,Rt,It,I(Pt,.15,2.45),c0*2.4+vt,Pt()*6.28,I(Pt,.021,.044),Yt)}}const $t=v0(22872146),Ct=new Ll,wt=new rn;Ct.direction.set(Nt.cx,0,Nt.cz);for(const[vt,St]of[[1.84,.6],[1.79,.7],[1.57,.89],[1.41,1.06],[1.32,1.19],[1.24,.994],[1.15,.814],[1.04,1.117],[.96,1.02],[.891,1.093],[.803,.986],[.776,.575]]){const[Dt,Gt]=nt(Nt,vt+I($t,-.036,.051),-1.12);Ct.origin.set(Dt,St-.052,Gt);let It=1/0;for(let Zt=0;Zt<Z.count;Zt+=3)wt.setFromAttributeAndIndices(Z,Zt,Zt+1,Zt+2),Ct.intersectTriangle(wt.a,wt.b,wt.c,!1,st)&&(It=Math.min(It,st.distanceTo(Ct.origin)));if(!Number.isFinite(It))continue;Ct.at(It,X);const[Rt,Vt]=nt(Nt,vt,I($t,-1.026,-1.011));G(X.x,X.y,X.z,Rt,St,Vt,.0038,.002);for(let Zt=0;Zt<8;Zt++){const c0=(Zt+$t())*.096,Ht=O0($t,2).multiplyScalar(I($t,.83,1.38));q0(i,X.x+c0*(Rt-X.x),X.y+c0*(St-X.y),X.z+c0*(Vt-X.z),I($t,.33,2.18),Zt*2.4,$t()*6,I($t,.029,.046),Ht)}const p0=4+Math.floor(4*$t());for(let Zt=0;Zt<p0;Zt++){const c0=2.4*Zt,Ht=.025*Math.sqrt(Zt/p0),[Yt,r0]=nt(Nt,vt+Ht*Math.cos(c0),-1.036),z0=St+Ht*Math.sin(c0);G(Rt,St,Vt,Yt,z0,r0,.0016,.001);const E0=I($t,.89,1.38);q0(w,Yt,z0,r0,I($t,.69,1.84),I($t,-.43,1.44),c0,I($t,.016,.027),new S0(.46*E0,.61*E0,1.04*E0))}}}{const L=Nt,N=v0(21962287),Z=v0(2287591),Q=new Ko(1,4),X=Q.getAttribute("position"),st=St=>Math.sign(St)*Math.pow(Math.abs(St),.66);for(let St=0;St<X.count;St++){const Dt=X.getX(St),Gt=X.getY(St),It=X.getZ(St),Rt=.018*Math.sin(7*Dt+9*It+5*Gt),Vt=1-.24*Q0.smoothstep(Gt,-.36,.91),[p0,Zt]=nt(L,-1-.035*Gt+st(Dt)*(.251+Rt)*Vt,-.43+st(It)*(.134+Rt)*Vt);X.setXYZ(St,p0,.815+st(Gt)*(.462+Rt)-.044*Dt+.028*It,Zt)}Q.computeVertexNormals(),g.push(Q);const at=Q.getAttribute("normal"),ht=new et,zt=new et,dt=new et,Pt=new et,$t=new et,Ct=new et,wt=new Oe,vt=new rn;for(let St=0;St<X.count;St+=3){vt.setFromAttributeAndIndices(X,St,St+1,St+2),dt.fromBufferAttribute(at,St);const Dt=-dt.x*L.cx-dt.z*L.cz,Gt=.18+.82*Q0.smoothstep(Dt,-.45,.68),It=Math.floor(vt.getArea()*Gt*2950*Math.sqrt(_)+N());for(let Rt=0;Rt<It;Rt++){if(ht.lerpVectors(vt.a,vt.b,N()).lerp(vt.c,1-Math.sqrt(N())),ht.y<.458)continue;Pt.set(0,1,0),Math.abs(dt.y)>.94&&Pt.set(1,0,0),Pt.cross(dt).normalize().applyAxisAngle(dt,N()*Math.PI);const Vt=Q0.smoothstep(ht.y+I(N,-.108,.108),.68,1.32),p0=Q0.smoothstep(.55*dt.y+.36*Dt+I(Z,-.42,.42),-.25,.93),Zt=O0(N,2).multiplyScalar(I(N,.58,1.12)+.72*p0+.19*Vt);Zt.r*=1.08+.34*p0,Zt.b*=.61,ht.y>1.17&&N()<.1&&Zt.setRGB(.37,.13,.036);for(const c0 of[-1,1]){$t.copy(Pt).multiplyScalar(c0).applyAxisAngle(dt,I(Z,-.51,.51)).addScaledVector(dt,I(N,.26,1.08)),$t.y+=I(N,-.27,.31)+.54*Vt,$t.normalize(),Ct.crossVectors($t,dt).normalize().applyAxisAngle($t,I(N,-.78,.78)),wt.makeBasis(Ct,$t,zt.crossVectors(Ct,$t));const Ht=I(N,.03,.051+.007*Vt)*(.93+.18*p0)*Q0.smoothstep(ht.y,.39,.49);wt.scale(zt.set(Ht*I(Z,.68,1.05),Ht,Ht)).setPosition(ht),i.add(wt,Zt.clone().multiplyScalar(I(N,.64,1.26)))}}}}Ut(-138.08,90.62,-137.92,92.25,1.44,.8);for(const L of Pd)Ut(...L.from,...L.to,L.height,L.depth);for(const{at:[L,N],radius:Z,height:Q}of Ad){const X=Math.max(2,Math.round((Q-Z)/(Z*.4)));for(let st=0;st<X;st++)D(L,Z*.8+(Q-Z*1.65)*st/(X-1),N,Z*(.88+.12*Math.sin(Math.PI*(st+.6)/X)),230,0,h,.085);E.push({x:L,z:N,r:Z*.8})}for(const L of Id)L.pollard?T0(...L.at,L.height,L.crown,!0):e0(...L.at,L.height,L.crown,L.lean);const Qe=v0(2680);for(const L of Bd){const N=new ba(L.path.map(X=>new et(...X)));for(let X=0;X<12;X++){const st=N.getPoint(X/12),at=N.getPoint((X+1)/12);G(st.x,st.y,st.z,at.x,at.y,at.z,.03-X*.0018,.0282-X*.0018)}const[Z,Q]=L.out;for(let X=0;X<L.leaves*_;X++){const st=Math.pow(Qe(),.75),at=N.getPoint(st),ht=Qe()*Math.PI*2,zt=L.spread*Math.sqrt(Qe())*(.65+.35*Math.sin(st*23)),dt=Math.cos(ht)*zt,Pt=Qe()*Math.min(.42,L.spread*.7),$t=at.x-Q*dt+Z*Pt,Ct=at.y+Math.sin(ht)*zt,wt=at.z+Z*dt+Q*Pt;Ct<.55||(Qe()<L.pink?q0(m,$t,Ct,wt,Qe()*6,Qe()*6,Qe()*6,I(Qe,.05,.08),bn(Qe)):q0(h,$t,Ct,wt,Qe()*6,Qe()*6,Qe()*6,I(Qe,.1,.16),O0(Qe)))}}const Bn=new sr(1,1,2,6),xc=Bn.getAttribute("position");for(let L=0;L<xc.count;L++){const N=Math.floor(L/3)/6,Z=xc.getX(L)*(.54+.65*Math.sin(Math.PI*N))*(1-.98*N**5);xc.setXYZ(L,Z,N,-.19*N*N+.018*Math.abs(Z))}Bn.computeVertexNormals();const $r=new ko(Bn,e.fronds);{const L=X2.find(zt=>zt.id==="o13"),N=V0([L.x,L.z],[mt.ax,mt.az]),Z=v0(31692205),Q=v0(3170);E.push({x:L.x,z:L.z,r:.3});const X=(zt,dt)=>{const Pt=zt instanceof et,$t=!Pt&&dt<.6,Ct=Pt?34:$t?44:198,wt=Pt?.12*dt:.39*dt/zt.getLength(),vt=Z()*2*Math.PI;for(let St=0;St<Ct;St++){const Dt=St/Ct,Gt=(Pt?1.83:$t?1.18:2.85)*Dt+I(Z,-.07,.1),It=dt*I(Z,.82,1.1)*(.79+.21*Math.sin(Dt*Math.PI)),Rt=new Oe().makeRotationFromEuler(new l2(-Gt,vt+2.4*St+Z()*.15,I(Z,-.19,.19),"YXZ"));Rt.scale(new et(It*(Pt?.34:.091),It,It));const Vt=Pt?zt.clone().setY(zt.y-Dt*wt):zt.getPointAt(1-Dt*wt);Rt.setPosition(Vt);const p0=Pt?new S0(.17,.3,.243):new S0(.111,.195,.047);p0.multiplyScalar(I(Z,.72,1.23)*(1.08-.55*Dt)),$r.add(Rt,p0)}},st=(zt,dt)=>{const Pt=ot(zt.map(([$t,Ct,wt,vt])=>{const[St,Dt]=w0(k0,...nt(N,$t,Ct));return[St,Dt,wt,vt]}),y);X(Pt,dt)};st([[0,0,-.1,.18],[0,.1,.55,.18],[.05,.01,1.52,.15],[.14,-.51,2.68,.12],[.16,-.74,3.65,.084]],1.07),st([[0,.05,.2,.17],[.04,.04,1.4,.145],[.21,-.18,2.35,.11],[.49,-.15,4.21,.072]],1.09),st([[.02,.2,-.12,.25],[-.1,.3,.82,.15],[-.38,.24,2.04,.115],[-.63,.05,3.13,.097],[-.74,.02,4.48,.07]],1.26),st([[.08,.32,-.13,.28],[.18,.55,.72,.17],[.36,1.01,2.05,.115],[.51,1.35,3.24,.09],[.55,1.41,4.38,.078]],1.16),st([[.01,.4,.09,.21],[-.09,.72,.92,.14],[-.26,1.2,2.02,.104],[-.42,1.58,3.57,.086]],1.19),st([[-.27,.33,.05,.18],[-.45,.45,.91,.135],[-.48,.62,1.55,.1]],.44);for(const[zt,dt,Pt,$t]of[[-.91,.89,.4,.56],[-.12,1.8,.33,.48]]){const[Ct,wt]=nt(N,zt,dt);G(Ct,0,wt,Ct,Pt,wt,.086,.06),X(new et(Ct,Pt,wt),$t)}const[at,ht]=xr;for(const[zt,dt,Pt]of[[-.36,.15,.26],[.07,.28,.37],[.55,.33,.39],[.82,.77,.34],[.65,1.22,.37],[.32,1.59,.32],[-.13,1.56,.36],[-.53,1.44,.39],[-.82,1.21,.32],[-.91,.8,.27],[-.7,.56,.27],[.08,.9,.42]]){const[$t,Ct]=nt(N,zt,dt),wt=Pt*.82;R($t,wt,Ct,Pt,.95),x.push(new Ua(1,12,6).scale(Pt,.048,Pt).translate($t,0,Ct));for(let vt=0;vt<4300*Pt*Pt*(.6+.4*_);vt++){const St=I(Q,-.82,1),Dt=Q()*2*Math.PI,Gt=Pt*Math.sqrt(1-St*St),It=$t+Gt*Math.sin(Dt),Rt=Ct+Gt*Math.cos(Dt),Vt=wt+.94*Pt*St;if(Math.hypot(It-L.x-at,Rt-L.z-ht)<.36)continue;const p0=Math.acos(St);if(q0(i,It,Vt,Rt,p0+I(Q,-.64,.64),Dt,Q()*6,I(Q,.053,.098),O0(Q,1)),St<-.22||Q()>.116)continue;const Zt=new et(It,Vt,Rt);Zt.y+=.046,Zt.x+=.045*Math.sin(Dt),Zt.z+=.045*Math.cos(Dt),G($t+.87*(It-$t),wt+.87*(Vt-wt),Ct+.87*(Rt-Ct),Zt.x,Zt.y,Zt.z,.0028,.0016);for(let c0=0;c0<7;c0++){const Ht=c0?.017:0,Yt=new S0(.9,I(Q,.19,.45),I(Q,.61,.85));q0(w,Zt.x+Ht*Math.cos(c0),Zt.y+(c0?0:.007),Zt.z+Ht*Math.sin(c0),p0*.61,Dt,Q()*.47,.014,Yt)}}}}ff({deckRow:[K0.x0+.6,pi,K0.z1-.55],leaf:h,hedge:i,bract:m,flower:w,cores:g,density:_,place:q0,trunk:G});const sl=[h.build("leaves"),i.build("hedge-leaves"),u.build("big-leaves"),m.build("bougainvillea"),w.build("flowers"),d.build("fan-palms"),r.build("feather-palms"),l.build("feathery-trees"),f.build("blades"),b.build("lawn-tufts"),v.build("fallen-petals"),M.build("dry-leaves"),z.build("herbs"),ct.build("elena-straps"),$r.build("north-garden-yucca")];if(p.vertexCount){const L=new B0(p.build(),e.ironBlack);L.castShadow=!0,L.receiveShadow=!0,a.add(L)}for(const L of sl)L&&a.add(L);const ps=(L,N,Z)=>{if(!L.length)return;const Q=Es(L),X=new B0(Q,N);X.castShadow=!0,X.receiveShadow=!0,X.name=Z,a.add(X)};return ps(y,e.bark,"trunks"),S.length&&ps(S,K1(new S0(.064,.055,.046),"elena-east-bark"),"elena-east-wood"),Ke.push(...gt),ps(Ke,K1(new S0(.31,.245,.18),"cervantes-trained-bark"),"cervantes-trained-wood"),ps(P,e.palmBark,"palm-trunks"),ps(T,e.foliageCore,"hedge-cores"),ps(g,e.foliageCore,"foliage-cores"),ps(x,e.soilMound,"soil-mounds"),{group:a,obstacles:E,emitters:A}}function Es(e){const o=[],t=[],n=[],s=[];for(const c of e){const h=(c.index,c),i=o.length/3,u=h.getAttribute("position"),m=h.getAttribute("normal"),w=h.getAttribute("uv");for(let d=0;d<u.count;d++)o.push(u.getX(d),u.getY(d),u.getZ(d)),m?t.push(m.getX(d),m.getY(d),m.getZ(d)):t.push(0,1,0),w?n.push(w.getX(d),w.getY(d)):n.push(0,0);if(h.index)for(let d=0;d<h.index.count;d++)s.push(h.index.getX(d)+i);else for(let d=0;d<u.count;d++)s.push(i+d);c.dispose()}const a=new Fo;return a.setAttribute("position",new ye(o,3)),a.setAttribute("normal",new ye(t,3)),a.setAttribute("uv",new ye(n,2)),a.setIndex(o.length/3>65535?new c2(s,1):new r2(s,1)),a.computeBoundingSphere(),a}let eo=[],ea=[];function en(e,o,t,n,s=28){const a=new i2(e.map(([c,h])=>new De(c,h)),s);return a.translate(o,t,n),a}function br(e,o,t=0){for(const n of $o)if(is(n,e,o).d<=n.hw+t)return!0;for(const n of xo)if(So(n,e,o,t))return!0;return e>K0.x0-t&&e<K0.x1+t&&o>K0.z0-t&&o<K0.z1+t}function kf(){const e=[];for(const t of $o)for(const n of Lh(t,t.front))e.push([wo(n)]);e.push([wo(Me(k0,-2.6,Ro+.01,-C0-.3,C0+.3))]);for(const{side:t,bays:n}of ka)for(const s of n)e.push([wo(Me(k0,s-Fs/2-.04,s+Fs/2+.04,t*(C0+.25),t*(C0+a1+.12)))]);e.push([wo(Me(k0,Ee.a0,Ee.a1,-Ee.hw,Ee.hw))]),e.push([wo(Me(k0,Ze.a0-.01,Ze.a1+.3,-1.7-.32,Ze.hw+.32))]),e.push([wo(Me(Fe,-1,_o+1.05,-ve-.3,ve+.3))]),e.push([wo([[K0.x0,K0.z0],[K0.x1,K0.z0],[K0.x1,K0.z1],[K0.x0,K0.z1]])]);for(const t of nc)e.push([wo(t)]);e.push([wo(Fr)]),e.push([wo(Me(d1,-.4,4.55,-.6,.6))]),e.push([wo(Me(Te,-1.2,Ao+1.3,-1.65,1.65))]);const o=[];for(let t=0;t<20;t++)o.push([-145.08+Math.cos(t/20*Math.PI*2)*3.2,52.69+Math.sin(t/20*Math.PI*2)*3.2]);return e.push([wo(o)]),e}function wo(e){const o=e.map(s=>[s[0],s[1]]),t=o[0],n=o[o.length-1];return(t[0]!==n[0]||t[1]!==n[1])&&o.push([t[0],t[1]]),o}function Ui(e,o,t){for(const n of e){if(!be(o,t,n[0]))continue;let s=!1;for(let a=1;a<n.length;a++)be(o,t,n[a])&&(s=!0);if(!s)return!0}return!1}function gn(e){return(o,t,n,s,a,c,h)=>{const i=(t+n)/2,u=(s+a)/2,m=e.p[0]+e.d[0]*i+e.n[0]*u,w=e.p[1]+e.d[1]*i+e.n[1]*u;o.obox(m,w,e.d[0],e.d[1],Math.abs(n-t),Math.abs(a-s),c,h)}}function zf(e,o,t,n,s,a){const c=(r,f)=>[o.p[0]+o.d[0]*r+o.n[0]*f,o.p[1]+o.d[1]*r+o.n[1]*f],h=c(t,.02),i=c(n,.02),u=c(n,a),m=c(t,a),w=s-a*.38;e.awning.quad([h[0],s,h[1]],[m[0],w,m[1]],[u[0],w,u[1]],[i[0],s,i[1]]),e.awning.quad([m[0],w,m[1]],[m[0],w-.2,m[1]],[u[0],w-.2,u[1]],[u[0],w,u[1]]);const d=gn(o);for(const r of[t+.05,n-.05])d(e.ironB,r-.01,r+.01,0,a,w-.02,w)}function Sf(e,o,t,n,s){const a=gn(o),c=s/2;Ln(e,a,t,.85,n+.1,n+2.15),a(e.timberDark,t-c,t+c,0,.95,n-.12,n);for(const f of[t-c+.1,t,t+c-.1])a(e.timberDark,f-.05,f+.05,0,.85,n-.3,n-.12);a(e.timber,t-c,t+c,.88,.95,n+.95,n+1);for(let f=t-c+.04;f<=t+c-.03;f+=.12)a(e.ironB,f-.009,f+.009,.9,.92,n,n+.95);for(const f of[-1,1]){a(e.timber,t+f*c-.035,t+f*c+.035,0,.95,n+.95,n+1);for(let l=.08;l<.9;l+=.12)a(e.ironB,t+f*c-.009,t+f*c+.009,l-.009,l+.009,n,n+.95)}const h=(f,l)=>[o.p[0]+o.d[0]*f+o.n[0]*l,o.p[1]+o.d[1]*f+o.n[1]*l],i=n+2.55,u=h(t-c-.15,0),m=h(t+c+.15,0),w=h(t+c+.15,1.15),d=h(t-c-.15,1.15),r=Math.hypot(1.15,.42);e.roof.quadUV([d[0],i-.42,d[1]],[w[0],i-.42,w[1]],[m[0],i,m[1]],[u[0],i,u[1]],[0,0],[s+.3,0],[s+.3,r],[0,r]),e.soffit.quad([u[0],i-.05,u[1]],[m[0],i-.05,m[1]],[w[0],i-.46,w[1]],[d[0],i-.46,d[1]]),a(e.terra,t-c-.15,t+c+.15,1.08,1.15,i-.5,i-.42);for(const f of[-1,1])a(e.timberDark,t+f*(c+.05)-.05,t+f*(c+.05)+.05,0,1.05,i-.5,i-.42),a(e.timberDark,t+f*(c+.05)-.04,t+f*(c+.05)+.04,0,.08,i-1.1,i-.42)}function Pf(){const e=document.createElement("canvas");e.width=e.height=128;const o=e.getContext("2d");o.fillStyle="#eee0c3",o.fillRect(0,0,128,128),o.fillStyle=o.strokeStyle="#142354",o.lineJoin=o.lineCap="round",o.fill(new Path2D("M37 91 Q30 78 43 69 L53 63 Q46 48 58 42 L55 31 L67 33 L74 26 L83 31 L96 31 L95 40 L83 44 L84 54 L74 56 Q65 66 67 76 L57 89 L51 99 L59 100 L61 106 L39 106 L44 88 Z")),o.lineWidth=7,o.stroke(new Path2D("M40 78 C4 67 52 47 30 31 C16 22 11 46 25 43 M68 51 Q81 61 92 53 L104 48 M64 57 Q73 77 87 70 L100 65 M58 79 L72 91 L86 89")),o.lineWidth=4,o.stroke(new Path2D("M98 51 L102 43 M98 66 L103 70 M81 89 L86 84 M23 39 L28 48")),o.fillStyle="#ecdfbd",o.fillRect(77,34,4,3),o.translate(64,64);for(let n=0;n<4;n++)o.rotate(Math.PI/2),o.stroke(new Path2D("M-54 -42 Q-57 -56 -42 -54 M-47 -47 L-44 -44"));const t=new r1(e);return t.colorSpace=Tr,t.anisotropy=4,P0({key:"elena-lion",physical:!0,params:{map:t},surface:`PS pilotSurface(vec3 wp,vec2 uv,vec3 wn) {
      PS s=newPS(); s.rough=.38; s.clear=.46; s.ccRough=.19;
      s.height=.00025*vnoise(wp*130.); return s;
    }`})}function Jc(e,o,t,n,s=e.pane){const a=n-.51,[c,h]=nt(o,t,0);for(const i of[-.077,.077])for(const u of[-.077,.077])N0(e.ironB,o,t+i-.006,t+i+.006,u-.006,u+.006,a,a+.245);if(o===k0){eo.push(en([[0,0],[.017,0],[.019,.007],[.017,.012],[.021,.032],[.021,.043]],c,a+.202,h));for(const[w,d]of[[.252,.132],[.28,.084],[.345,.019]])eo.push(new Is(d,.004,6,24).rotateX(Math.PI/2).translate(c,a+w,h));const i=Me(o,t-.074,t+.074,-.074,.074);for(let w=0;w<i.length;w++){const[d,r]=i[w],[f,l]=i[(w+1)%i.length];s.quad([d,a,r],[f,a,l],[f,a+.244,l],[d,a+.244,r])}e.ironB.horizontal(Me(o,t-.083,t+.083,-.083,.083),a+.244,!1);let u=Me(o,t-.09,t+.09,-.09,.09),m=a-.012;for(const[w,d]of[[.082,.018],[.074,.018],[.069,.026],[.032,.041],[.023,.041]]){const r=Me(o,t-w,t+w,-w,w);for(let f=0;f<4;++f){const l=(f+1)%4;e.ironB.quad([u[f][0],m,u[f][1]],[u[l][0],m,u[l][1]],[r[l][0],a-d,r[l][1]],[r[f][0],a-d,r[f][1]])}u=r,m=a-d}e.ironB.horizontal(u,m,!1)}else N0(e.pane,o,t-.074,t+.074,-.074,.074,a,a+.245);N0(e.ironB,o,t-.09,t+.09,-.09,.09,a-.012,a+.01),eo.push(en([[0,0],[.134,0],[.13,.014],[.07,.041],[.02,.095],[.011,.106],[.011,.23],[.054,.245],[.06,.265]],c,a+.245,h)),o===k0?eo.push(en([[0,0],[.009,.004],[.013,.011],[.009,.019],[.022,.026],[.022,.031]],c,a-.07,h)):eo.push(en([[0,0],[.015,.012],[.013,.032],[.083,.06],[.09,.068]],c,a-.07,h))}function Hi(e,o,t,n,s,a,c,h){const i=[o.d[0]*Math.cos(c)*h+o.n[0]*Math.sin(c),o.d[1]*Math.cos(c)*h+o.n[1]*Math.sin(c)],u=o.p[0]+o.d[0]*t+o.n[0]*.03,m=o.p[1]+o.d[1]*t+o.n[1]*.03,w=u+i[0]*(n/2),d=m+i[1]*(n/2),r=[i[0]*h,i[1]*h];e.timber.obox(w,d,r[0],r[1],n,.035,s,s+.06),e.timber.obox(w,d,r[0],r[1],n,.035,a-.06,a);for(const f of[-1,1])e.timber.obox(w+i[0]*f*(n/2-.025),d+i[1]*f*(n/2-.025),r[0],r[1],.05,.035,s,a);for(let f=s+.08;f<a-.08;f+=.055)e.timber.obox(w,d,r[0],r[1],n-.08,.026,f,f+.035)}function Wo(e,o,t,n,s,a,c,h=e.timber){o(h,t,t+.05,c,c+.035,s,a),o(h,n-.05,n,c,c+.035,s,a),o(h,t,n,c,c+.035,s,s+.06),o(h,t,n,c,c+.035,a-.06,a);for(let u=s+.08;u<a-.08;u+=.055)o(h,t+.04,n-.04,c+.005,c+.035-.004,u,u+.035)}function sc(e,o,t,n,s,a,c,h=!1){const i=n/2+.06,u=.016,m=h?-.005:.01;for(let w=t-i+.05;w<=t+i-.04;w+=.105)o(e.ironG,w-u/2,w+u/2,c-u,c,s-.02,a+.02);for(const w of[s+.05,(s+a)/2,a-.05])o(e.ironG,t-i,t+i,c-u*1.4,c+.004,w-.012,w+.012),o(e.ironG,t-i-.01,t-i+.01,m,c,w-.01,w+.01),o(e.ironG,t+i-.01,t+i+.01,m,c,w-.01,w+.01);if(h)for(const w of[t-i,t+i])o(e.ironG,w-.008,w+.008,c-u,c,s-.02,a+.02);else for(let w=s+.2;w<a-.1;w+=.3)o(e.ironG,t-i-.008,t-i+.008,.02,c,w-.008,w+.008),o(e.ironG,t+i-.008,t+i+.008,.02,c,w-.008,w+.008);o(e.painted,t-i-.08,t+i+.08,0,c+.07,a+.03,a+.1),o(e.painted,t-i-.04,t+i+.04,0,c+.04,a+.1,a+.15),o(e.terra,t-i-.05,t+i+.05,0,c+.05,s-.1,s-.03)}function Ln(e,o,t,n,s,a){const c=n/2,h=.17;o(e.glass,t-c,t+c,-.02,.006,s,a),o(e.painted,t-c-.12,t-c,0,h,s-.02,a+.12),o(e.painted,t+c,t+c+.12,0,h,s-.02,a+.12),o(e.painted,t-c-.12,t+c+.12,0,h,a,a+.12),o(e.painted,t-c-.17,t+c+.17,0,h-.03,a+.12,a+.17),o(e.timberDark,t-.02,t+.02,0,.02,s,a),o(e.timberDark,t-c,t+c,0,.02,s+(a-s)*.62,s+(a-s)*.62+.04),o(e.terra,t-c-.14,t+c+.14,0,h+.07,s-.06,s),o(e.painted,t-c-.1,t+c+.1,0,h-.02,s-.11,s-.06)}function If(e,o,t,n,s){const a=n/2,c=2.12,h=s()<.7?e.timber:e.timberDark;o(h,t-a,t+a,-.04,0,0,c);const i=n>1.15?2:1,u=n/i;for(let m=0;m<i;m++){const w=t-a+m*u;for(let d=0;d<3;d++){const r=.18+d*.64;o(h,w+.09,w+u-.09,0,.022,r,r+.52)}o(e.ironB,w+u*(m===0?.85:.15)-.015,w+u*(m===0?.85:.15)+.015,0,.06,1,1.06)}o(e.timberDark,t-a-.09,t-a,-.04,.1,0,c+.09),o(e.timberDark,t+a,t+a+.09,-.04,.1,0,c+.09),o(e.timberDark,t-a-.09,t+a+.09,-.04,.1,c,c+.09),o(e.painted,t-a-.24,t-a-.09,0,.2,0,c+.24),o(e.painted,t+a+.09,t+a+.24,0,.2,0,c+.24),o(e.painted,t-a-.24,t+a+.24,0,.2,c+.09,c+.24),o(e.terra,t-a-.05,t+a+.05,0,.34,0,.11),o(e.ceramic,t+a+.32,t+a+.54,0,.015,1.55,1.72),o(e.coir,t-a+.08,t+a-.08,.36,.86,0,.018),o(e.timberDark,t-a+.06,t+a-.06,.34,.36,0,.02),o(e.painted,t-a-.4,t-a-.32,0,.025,1.18,1.28),o(e.painted,t-a-.385,t-a-.335,0,.012,1.28,2.2),s()<.55&&(o(e.ironG,t+a+.3,t+a+.58,0,.1,1,1.32),o(e.ironB,t+a+.34,t+a+.54,.1,.106,1.24,1.26))}function Z2(e,o,t,n){o(e.painted,t-.13,t+.13,0,.03,n-.08,n+.08);for(let s=-2;s<=2;s++)o(e.ironB,t-.1,t+.1,0,.035,n+s*.028-.006,n+s*.028+.006)}function yr(e,o,t,n){o(e.painted,t-.045,t+.045,.04,.13,.12,n-.15);for(let s=.6;s<n-.3;s+=1.2)o(e.ironB,t-.06,t+.06,0,.05,s,s+.03);o(e.painted,t-.05,t+.12,.04,.16,0,.14),o(e.painted,t-.11,t+.11,0,.2,n-.22,n-.12),o(e.painted,t+.16,t+.42,0,.09,.55,.88)}function K2(e,o){if(Math.hypot(e[0]+158.36,e[1]-52.25)<.001&&Math.hypot(o[0]+161.82,o[1]-54.33)<.001)return"loggia";if(Math.hypot(e[0]+154.24,e[1]-50.96)<.001&&Math.hypot(o[0]+157.84,o[1]-53.13)<.001)return"casements"}function Af(e,o,t){const n=gn(o),s=(r,f,l=0)=>[o.p[0]+r*o.d[0]+l*o.n[0],f,o.p[1]+r*o.d[1]+l*o.n[1]],a=t?3.01:3.45,c=t?5.035:4.62,h=.1,i=-.17,u=t?.84:.76,m=t?.11:.98,w=m+u+(t?.3:.18),d=(r,f,l,b=l,g=o.H)=>{e.stucco.quadUV(s(f,b),s(r,l),s(r,g),s(f,g),[o.len-f,b],[o.len-r,l],[o.len-r,g],[o.len-f,g])};d(0,o.len,-.02,-.02,a),d(0,m,a),d(m+u,w,a),d(w+u,o.len,a);for(const r of[m,w]){const f=r+u;e.stucco.quad(s(r,a,i),s(r,a),s(r,c),s(r,c,i)),e.stucco.quad(s(f,a),s(f,a,i),s(f,c,i),s(f,c)),n(e.painted,r,f,i,.018,a-.036,a),e.painted.quad(s(r,a-.036),s(r,a-.036,.018),s(f,a-.036,.018),s(f,a-.036));const l=v=>c+4*h*v*(1-v);for(let v=0;v<12;v++){const M=r+u*v/12,z=r+u*(v+1)/12,k=l(v/12),p=l((v+1)/12);d(M,z,k,p),e.stucco.quad(s(M,k,i),s(M,k),s(z,p),s(z,p,i)),e.timberDark.quad(s(z,c-.04,i),s(M,c-.04,i),s(M,k,i),s(z,p,i))}e.glass.quad(s(f,a,i),s(r,a,i),s(r,c-.04,i),s(f,c-.04,i)),n(e.timberDark,r,f,i,-.08,c-.055,c-.024),e.timberDark.quad(s(r,c-.055,i),s(r,c-.055,-.08),s(f,c-.055,-.08),s(f,c-.055,i));for(const v of[r,f-.032])n(e.timberDark,v,v+.032,i,-.08,a,c-.055);const b=t?.385:.345,g=a+.014,x=c-.059;for(const v of[!1,!0]){const M=!t&&v&&r===m?80*Math.PI/180:0,z=Math.cos(M),k=Math.sin(M),p=v?f-.033-b*z:r+.033,y=-.073+b*k,S=(D,j,W)=>s(p+D*z+W*k,j,y-D*k+W*z),[P,,T]=S(0,0,0),E=gn({p:[P,T],d:[o.d[0]*z-o.n[0]*k,o.d[1]*z-o.n[1]*k],n:[o.n[0]*z+o.d[0]*k,o.n[1]*z+o.d[1]*k]}),A=v?f-.033:r+.033;for(const D of[g+.12,x-.17])n(e.ironB,A-.011,A+.011,-.092,-.052,D,D+.05);const _=.036,G=(D,j,W,C)=>{E(e.timber,D,j,-.019,.019,W,C),e.timber.quad(S(D,W,-.019),S(D,W,.019),S(j,W,.019),S(j,W,-.019))};G(0,_,g,x),G(b-_,b,g,x);const q=(g+x)/2,R=t?21:11;for(const[D,j]of[[g,g+.05],[q-.03,q+.03],[x-.05,x]])G(_,b-_,D,j);for(const D of[g+.05,q+.03])for(let j=0;j<R;j++){const W=D+.003+j*(t?.0425:.041),C=_,B=b-_;e.timber.quad(S(B,W,.015),S(C,W,.015),S(C,W+.032,-.014),S(B,W+.032,-.014)),e.timberDark.quad(S(C,W,.015),S(B,W,.015),S(B,W+.026,-.014),S(C,W+.026,-.014)),e.timberDark.quad(S(C,W+.026,-.014),S(B,W+.026,-.014),S(B,W+.032,-.014),S(C,W+.032,-.014))}}}}function _f(e,o){const t=gn(o),n=(x,v,M)=>[o.p[0]+x*o.d[0]+M*o.n[0],v,o.p[1]+x*o.d[1]+M*o.n[1]],s=(x,v,M,z,k,p,y)=>{t(x,v,M,z,k,p,y),x.quad(n(v,p,z),n(v,p,k),n(M,p,k),n(M,p,z))},a=2.96,c=5.16,h=o.len-.095,i=x=>o.len-.126*x,u=(x,v,M)=>{const z=_=>[n(0,_,0),n(o.len,_,0),n(i(.945),_,.945),n(0,_,.945)],[k,p,y,S]=z(v),[P,T,E,A]=z(M);x.quad(k,S,y,p),x.quad(P,T,E,A),x.quad(y,S,A,E),x.quad(S,k,P,A),x.quad(p,y,E,T)};u(e.painted,a-.17,a-.025),u(e.terra,a-.025,a),s(e.timberDark,0,h,.77,.895,c,c+.105),s(e.painted,0,h,.79,.946,c+.105,c+.21),s(e.painted,0,h,.93,.967,c+.116,c+.139);const m=[.19,1.31,2.52,h-.19];for(const x of m){s(e.timber,x-.05,x+.05,.78,.88,a,c-.068);for(const[v,M]of[[-.068,.079],[-.043,.114],[-.018,.15]])s(e.timberDark,x-M,x+M,.763,.895,c+v,c+Math.min(0,v+.025))}const w=(x,v)=>{s(e.timber,x,v,.803,.863,a+.845,a+.89),s(e.timber,x,v,.807,.859,a+.055,a+.09);const M=Math.ceil((v-x)/.115);for(let z=1;z<M;z++){const k=x+(v-x)*z/M;t(e.timberDark,k-.012,k+.012,.818,.848,a+.09,a+.845)}};let d=0;for(const x of m)w(d,x-.05),d=x+.05;w(d,h);const r=.99,f=o.H-.09,l=c+.21,b=x=>n(x*o.len/i(r),f-.085,0),g=x=>n(x,l-.085,r);e.soffit.quad(b(0),g(0),g(i(r)),b(i(r)));for(let x=0;x<17;x++){const v=i(r)/17,M=z=>.038*(1-Math.cos(z*Math.PI/3));for(let z=0;z<6;z++){const k=(x+z/6)*v,p=(x+(z+1)/6)*v,y=M(z),S=M(z+1),P=n(k*o.len/i(r),f+y,0),T=n(p*o.len/i(r),f+S,0),E=n(p,l+S,r),A=n(k,l+y,r);e.eaveClay.quad(P,T,E,A);const _=n(k,l+y-.032,r),G=n(p,l+S-.032,r);e.eaveClay.quad(G,_,A,E),e.painted.quad(g(p),g(k),_,G),!x&&!z&&e.painted.quad(g(k),b(k),P,A),x===16&&z===5&&e.painted.quad(b(p),g(p),E,T)}}}function Gf(e,o,t){const n=gn(o),s=o.len;if(s<2.4)return;const a=Math.max(1,Math.floor((s-.6)/2.7)),c=s/a,h=g2.some(({facade:u})=>[o.p,o.q].every(([m,w])=>u.some(([d,r])=>Math.hypot(m-d,w-r)<.001))),i=o.H>4.5;for(let u=0;u<a;u++){const m=c*(u+.5),w=t(),d=w<.62&&t()<.55;if(!h&&w<.62?(Ln(e,n,m,.8,1,2),d?(Wo(e,n,m-.41,m-.01,1.01,1.99,.03,e.shutterG),Wo(e,n,m+.01,m+.41,1.01,1.99,.03,e.shutterG)):(Wo(e,n,m-.98,m-.56,1.01,1.99,0,e.shutterG),Wo(e,n,m+.56,m+.98,1.01,1.99,0,e.shutterG))):!h&&w<.8&&(Ln(e,n,m,.5,1.45,1.95),sc(e,n,m,.5,1.45,1.95,.1)),i&&t()<.85){const r=t()<.5;K2(o.p,o.q)||(Ln(e,n,m,.8,3.55,4.75),r?(Wo(e,n,m-.98,m-.56,3.56,4.74,0,e.shutterG),Wo(e,n,m+.56,m+.98,3.56,4.74,0,e.shutterG)):(Wo(e,n,m-.41,m-.01,3.56,4.74,.03,e.timber),Wo(e,n,m+.01,m+.41,3.56,4.74,.03,e.timber)))}t()<.3&&Z2(e,n,m+.9,.3)}s>3&&t()<.6&&yr(e,n,s-.25,o.H)}function Tf(e,o,t,n,s){e.stucco.obox(o,t,1,0,.6,.48,n,n+s),e.painted.obox(o,t,1,0,.7,.58,n+s,n+s+.06);for(const a of[-1,1])e.painted.obox(o+a*.24,t,1,0,.1,.4,n+s+.06,n+s+.3);e.terra.obox(o,t,1,0,.8,.66,n+s+.3,n+s+.36),e.roof.obox(o,t,1,0,.74,.6,n+s+.36,n+s+.44)}function Ef(e,o,t,n){Ln(e,o,t,.85,n+.1,n+2.15),o(e.painted,t-.85,t+.85,0,.55,n-.1,n),o(e.ironB,t-.85,t+.85,.5,.54,n+.92,n+.96);for(let s=t-.82;s<=t+.83;s+=.11)o(e.ironB,s-.007,s+.007,.515,.53,n,n+.93);o(e.ironB,t-.86,t-.84,0,.54,n+.92,n+.96),o(e.ironB,t+.84,t+.86,0,.54,n+.92,n+.96)}function Df(e,o,t,n,s,a){o(e.ironB,t-.015,t+.015,0,.26,n+.33,n+.36),o(e.ironB,t-.04,t+.04,0,.02,n+.2,n+.42),o(e.lantern,t-.07,t+.07,.17,.31,n,n+.28),o(e.ironB,t-.095,t+.095,.145,.335,n+.28,n+.33),o(e.ironB,t-.05,t+.05,.19,.29,n+.33,n+.38),o(e.ironB,t-.08,t+.08,.16,.32,n-.04,n);const c=a.p[0]+a.d[0]*t+a.n[0]*.24,h=a.p[1]+a.d[1]*t+a.n[1]*.24;s.push({x:c,y:n+.14,z:h,hanging:!1})}function qf(e,o,t,n,s,a){const{at:c,y:h}=D1.lamp,i=h-.12,u=h+.27,m=gn(o),w=(p,y,S)=>[o.p[0]+o.d[0]*(c+p)+o.n[0]*y,S,o.p[1]+o.d[1]*(c+p)+o.n[1]*y],[d,,r]=w(0,a,i);m(e.ironB,c-.05,c+.05,0,.025,i-.32,i-.035),m(e.ironB,c-.014,c+.014,.022,a+.012,i-.109,i-.085);const f=[[.018,-.29],[a-.16,-.2],[a-.04,-.13],[a,-.16],[a-.025,-.22],[a-.076,-.2],[a-.056,-.17]].map(([p,y])=>new et(...w(0,p,i+y)));eo.push(new t1(new ba(f),24,.011,6,!1)),eo.push(en([[.016,0],[.025,.015],[.025,.057],[.044,.079]],d,i-.104,r));const l=new I0,b=(p,y)=>[w(-p,a-p,y),w(p,a-p,y),w(p,a+p,y),w(-p,a+p,y)],g=b(.079,i),x=b(.142,u),v=b(.167,u+.03),M=b(.063,u+.164);for(let p=0;p<4;p++){const y=(p+1)%4;l.quad(g[p],g[y],x[y],x[p]),e.ironB.quad(v[p],v[y],M[y],M[p]);const S=new Fl(new et(...g[p]),new et(...x[p]));eo.push(new t1(S,1,.012,6,!1))}for(const[p,y,S]of[[.092,i-.026,i],[.17,u,u+.03],[.066,u+.164,u+.195]])m(e.ironB,c-p,c+p,a-p,a+p,y,S);eo.push(en([[.035,0],[.034,.01],[.013,.026],[0,.04]],d,u+.195,r));const z=new B0(l.build(),P0({key:"elena-corner-frost",transparent:!0,params:{transparent:!0,depthWrite:!1,side:No},surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  float haze = fbm3(wp*29.);
  s.albedo = vec3(.61,.65,.63)*(.73+.42*haze);
  s.alpha = .50+.19*haze;
  s.rough = .31;
  return s;
}`}));z.name="elena-corner-frost",z.receiveShadow=!0;const k=new B0(en([[.021,0],[.021,.055],[.044,.101],[.042,.133],[0,.161]],d,i,r,12),n.ceramicWhite);k.name="elena-corner-unlit-globe",t.add(z,k),s.push({x:d,y:i+.11,z:r,hanging:!1})}function jf(e,o,t,n){const s=gn(o),a=o.len;if(a<1.4)return;const c=Math.max(1,Math.floor((a-.6)/2.5)),h=a/c,i=o.H>4.5;for(let u=0;u<c;u++){const m=h*(u+.5),w=t();if(w<.42?(Ln(e,s,m,.95,.85,1.95),t()<.6&&(Wo(e,s,m-.46,m-.01,.86,1.94,.008),Wo(e,s,m+.01,m+.46,.86,1.94,.008)),sc(e,s,m,.95,.85,1.95,.26),t()<.5&&Z2(e,s,m+.85,.32)):w<.62?If(e,s,m,t()<.5?1:1.4,t):w<.78&&(Ln(e,s,m,.6,1.25,1.85),sc(e,s,m,.6,1.25,1.85,.12)),o.kind==="pool"&&w<.78&&t()<.6&&zf(e,o,m-Math.min(1,h*.42),m+Math.min(1,h*.42),2.45,1.15),i&&o.kind==="pool"&&t()<.5)Sf(e,o,m,3.3,Math.min(1.9,h*.8));else if(i){const d=t();if(d<.55){Ln(e,s,m,.9,3.55,4.85);const r=Oi(t)*1.3+.15,f=Oi(t)*1.3+.15;Hi(e,o,m-.58,.46,3.55,4.85,Math.PI-r,1),Hi(e,o,m+.58,.46,3.55,4.85,f,1)}else d<.75?Ef(e,s,m,3.3):d<.85&&(Ln(e,s,m,.9,3.55,4.85),Wo(e,s,m-.46,m-.01,3.56,4.84,.06),Wo(e,s,m+.01,m+.46,3.56,4.84,.06))}u%3===1&&t()<.7&&Df(e,s,Math.min(a-.3,m+h*.5),2.25,n,o)}a>3&&t()<.75&&yr(e,s,.25,o.H),a>7&&t()<.5&&yr(e,s,a-.25,o.H)}function Oi(e){return e()}function $i(e,o){const t=gn(o);t(e.stucco,-.02,o.len+.02,-.22,0,o.H,o.H+.55),t(e.painted,-.04,o.len+.04,-.25,.04,o.H+.55,o.H+.62)}function Ia(e,o,t=1){const s=Math.max(.7,Math.min(2.2,t)),a=(.55+s)*.4,c=o.H-.06,h=(f,l)=>[o.p[0]+o.d[0]*f+o.n[0]*l,o.p[1]+o.d[1]*f+o.n[1]*l],i=h(-.05,.55),u=h(o.len+.05,.55),m=h(o.len+.05,-s),w=h(-.05,-s),d=Math.hypot(.55+s,a);e.roof.quadUV([i[0],c,i[1]],[u[0],c,u[1]],[m[0],c+a,m[1]],[w[0],c+a,w[1]],[0,0],[o.len+.1,0],[o.len+.1,d],[0,d]),e.soffit.quad([u[0],c-.05,u[1]],[i[0],c-.05,i[1]],[w[0],c+a-.05,w[1]],[m[0],c+a-.05,m[1]]),e.soffit.quad([i[0],c-.05,i[1]],[u[0],c-.05,u[1]],[m[0],c+a-.05,m[1]],[w[0],c+a-.05,w[1]]);const r=gn(o);for(let f=.18;f<o.len-.1;f+=.5)r(e.timberDark,f-.04,f+.04,0,.55-.12,c-.13,c-.05);r(e.timberDark,-.05,o.len+.05,.55-.08,.55-.02,c-.12,c-.02),r(e.eaveClay,-.05,o.len+.05,.55-.05,.55+.035,c-.025,c+.06);{const[f,l]=[o.p[0]+o.n[0]*.5800000000000001,o.p[1]+o.n[1]*.5800000000000001];for(let b=.1;b<0;b+=.21){const g=new jo(.036,.04,.05,12,1,!1);g.rotateX(Math.PI/2),g.rotateY(Math.atan2(o.n[0],o.n[1])),g.translate(f+o.d[0]*b-o.n[0]*.028,c+.018,l+o.d[1]*b-o.n[1]*.028),ea.push(g)}}r(e.stucco,-.05,o.len+.05,-s-.14,-s+.02,o.H-.1,c+a),r(e.terra,-.06,o.len+.06,-s-.12,-s+.1,c+a-.02,c+a+.07),r(e.terra,-.06,o.len+.06,-s-.08,-s+.06,c+a+.07,c+a+.12);for(const f of[-.05,o.len+.05]){const l=h(f,.55),b=h(f,-s);e.stucco.quad([l[0],c-.05,l[1]],[b[0],c-.05,b[1]],[b[0],c+a-.03,b[1]],[l[0],c-.03,l[1]]),e.stucco.quad([l[0],c-.03,l[1]],[b[0],c+a-.03,b[1]],[b[0],c-.05,b[1]],[l[0],c-.05,l[1]])}}function vs(e,o,t,n,s,a,c,h){const i=new Qn;i.moveTo(-t,n),i.lineTo(-a,n),i.lineTo(-a,c),i.absarc(0,c,a,Math.PI,0,!0),i.lineTo(a,n),i.lineTo(t,n),i.lineTo(t,s),i.lineTo(-t,s),i.lineTo(-t,n);const u=new Ms(i,{depth:h,bevelEnabled:!1,curveSegments:28}),[m,w]=nt(e,o,0),d=new Oe().makeBasis(new et(e.az,0,-e.ax),new et(0,1,0),new et(e.ax,0,e.az));return d.setPosition(m,0,w),u.applyMatrix4(d),u}function N0(e,o,t,n,s,a,c,h){const[i,u]=nt(o,(t+n)/2,(s+a)/2);e.obox(i,u,o.ax,o.az,n-t,a-s,c,h)}function Rf(e){const o=new I0,t=new oo;t.name="architecture";const n=new I0,s={stucco:new I0,painted:new I0,glass:new I0,timber:new I0,timberDark:new I0,ironG:new I0,ironB:new I0,terra:new I0,eaveClay:new I0,roof:new I0,lantern:new I0,ceramic:new I0,rubber:new I0,soffit:new I0,pane:new I0,awning:new I0,shutterG:new I0,coir:new I0,hose:new I0},a=[],c=[],h=[],i=[],u=V0(We.origin,We.along),m=[];eo=[],ea=[];const w=kf();for(const Y of P5)w.push([wo(Y)]);w.push([wo(lf)]);const d=wa.filter(Y=>!Y.passage||Y.passage==="Calle Elena covered walkway").map(Y=>[wo(Y.ring),...Y.holes.map(wo)]);let r=[];try{r=er.difference(er.union(d[0],...d.slice(1)),...w)}catch(Y){console.warn("pilot: clipping failed",Y),r=d.map(K=>K)}const f=(Y,K)=>{for(const tt of wa)if(be(Y,K,tt.ring)){const ot=gs(tt.id)/4294967296;return tt.floors>=2?5.75+ot*.5:tt.floors===1?3.15+ot*.3:2.6}return 5.9};for(const Y of r){const K=Y[0];if(Math.abs(vo(K))<1.5)continue;let tt=0,ot=0;for(const At of K)tt+=At[0],ot+=At[1];tt/=K.length,ot/=K.length;let gt=f(tt,ot);if(!be(tt,ot,K)){const At=K[0],bt=K[1];gt=f((At[0]+bt[0])/2+.01,(At[1]+bt[1])/2+.01)}s.stucco.seed=gs(String(tt.toFixed(1)))%997/997;const J=v0(gs(tt.toFixed(1)+"/"+ot.toFixed(1)))()<.62,pt=Y.map((At,bt)=>{const kt=At.slice(0,-1),_t=vo(kt);return(bt===0?_t>0:_t<0)?kt:kt.slice().reverse()});for(const At of pt)for(let bt=0;bt<At.length;bt++){const kt=At[bt],_t=At[(bt+1)%At.length],Xt=_t[0]-kt[0],Ft=_t[1]-kt[1],a0=Math.hypot(Xt,Ft);if(a0<.05)continue;const s0=[Xt/a0,Ft/a0],Ot=[s0[1],-s0[0]],[o0,x0]=w0($e,(kt[0]+_t[0])/2,(kt[1]+_t[1])/2),b0=o0>-2&&o0<32&&Math.abs(x0)<12?n:s.stucco,U0=K2(kt,_t),T0=Zd(kt,_t,gt),e0=$2(kt,_t),u0=hf(kt,_t);u0?df(s,{p:kt,d:s0,n:Ot,len:a0,H:gt},u0,c):U0?Af(s,{p:kt,d:s0,n:Ot,len:a0,H:gt},U0==="loggia"):!T0&&e0!=="traced"&&b0.quad([_t[0],-.02,_t[1]],[kt[0],-.02,kt[1]],[kt[0],gt,kt[1]],[_t[0],gt,_t[1]],0,-.02);const m0=(kt[0]+_t[0])/2+Ot[0]*.5,f0=(kt[1]+_t[1])/2+Ot[1]*.5;if(I5(m0,f0))continue;let l0="back";for(const Ut of $o)is(Ut,m0,f0).d<Ut.front+.6&&(l0="lane");m0>K0.x0&&m0<K0.x1&&f0>K0.z0&&f0<K0.z1&&(l0="pool");{const Ut=f0>68?pr:ur,Jt=Ut[0]-m0,D0=Ut[1]-f0,pe=Math.hypot(Jt,D0);l0==="back"&&pe<30&&(Jt*Ot[0]+D0*Ot[1])/pe>.55&&a0>2.5&&(l0="pool")}const A0=So(xo[0],m0,f0,.6)||So(xo[1],m0,f0,.8)||So(xo[3],m0,f0,.8);A0&&(l0="back");const lt=a5(m0,f0)||T0||e0==="traced"?Uo([...Object.values(s).map(Ut=>Ut.idx),eo,ea,c]):void 0,Et={p:kt,q:_t,d:s0,n:Ot,len:a0,H:gt,kind:l0};let Bt=.2;{const Ut=(kt[0]+_t[0])/2,Jt=(kt[1]+_t[1])/2;for(;Bt<8&&be(Ut-Ot[0]*Bt,Jt-Ot[1]*Bt,K);)Bt+=.2}if(l0==="back"&&!A0&&At===pt[0]&&a0>2.4){const Ut=(kt[0]+_t[0])/2+Ot[0]*1.6,Jt=(kt[1]+_t[1])/2+Ot[1]*1.6;let pe=Ut>ja.x0-12&&Ut<ja.x1+12&&Jt>ja.z0-12&&Jt<ja.z1+12&&!Ui(r,Ut,Jt);for(const ke of xo)So(ke,Ut,Jt,.6)&&(pe=!1);pe&&Gf(s,Et,v0(gs("b"+kt[0].toFixed(2)+","+kt[1].toFixed(2))))}if(l0==="lane"||l0==="pool"){const Ut=v0(gs(kt[0].toFixed(2)+","+kt[1].toFixed(2))),Jt=u0?Uo([...Object.values(s).map(D0=>D0.idx),eo,c]):void 0;jf(s,Et,Ut,c),Jt==null||Jt(),Ut()<.35&&a0>2&&h.push({p:kt,q:_t,n:Ot,top:Math.min(gt,3.2),hidden:!!u0})}bt<0||At!==pt[0]||(e0?$i(s,Et):J||l0==="lane"||l0==="pool"?a0>.8&&Ia(s,Et,Bt/2-.05):U0==="loggia"?_f(s,Et):a0>.3&&$i(s,Et)),lt==null||lt()}if(J&&Math.abs(vo(K))>28&&be(tt,ot,K)){const At=v0(gs("ch"+tt.toFixed(1))),bt=tt+(At()-.5)*1.5,kt=ot+(At()-.5)*1.5;be(bt,kt,K)&&Tf(s,bt,kt,gt-.1,1.7+At()*.5)}try{s.painted.horizontal(pt[0],gt,!0,void 0,pt.slice(1))}catch{}}const l=k0,b=6.15,g=Ro;s.painted.horizontal(Me(l,0,g,-C0-.26,C0+.26),Cn,!1),N0(s.stucco,l,0,g,-C0-.3,C0+.3,Cn,b);const{risers:x,rampLength:v,rampAcross:M}=co.level,z=(Y,K,tt,ot)=>{const gt=Me(l,Y,K,tt,ot);for(let J=0;J<4;J++){const[pt,At]=gt[J],[bt,kt]=gt[(J+1)%4];s.terra.quad([pt,0,At],[pt,M0,At],[bt,M0,kt],[bt,0,kt])}s.terra.horizontal(gt,0,!1)};z(x[2]+.04,g,-C0,M[0]),z(co.level.rampLength,g,M[0],C0),z(Ee.a0,Ee.a1,-Ee.hw,Ee.hw);const k=M0/x.length;for(let Y=0;Y<2;Y++){const K=x[Y];N0(s.painted,l,K,x[Y+1],-C0,M[0],0,(Y+1)*k-.03),N0(s.terra,l,K+.04,x[Y+1],-C0,M[0],(Y+1)*k-.03,(Y+1)*k),N0(s.painted,l,K,K+.04,-C0,M[0],(Y+1)*k-.03,(Y+1)*k+.004)}N0(s.painted,l,x[2],x[2]+.04,-C0,M[0],0,M0+.004);{const Y=M[0],K=C0,tt=nt(l,0,Y),ot=nt(l,0,K),gt=nt(l,v,Y),J=nt(l,v,K);s.rubber.quad([tt[0],.005,tt[1]],[ot[0],.005,ot[1]],[J[0],M0,J[1]],[gt[0],M0,gt[1]]),s.painted.quad([tt[0],0,tt[1]],[gt[0],0,gt[1]],[gt[0],M0,gt[1]],[tt[0],.005,tt[1]])}const p=[];p.push(vs(l,-.3,C0+.3,0,b,C0-.05,1.72,.3)),p.push(vs(l,g-.3,C0+.3,M0-.01,b,1.15,M0+1.42,.32));for(const[Y,K]of[[g-.36,g-.3],[g+.02,g+.08]])for(const tt of[-1,1]){const ot=tt<0?-C0:1.15,gt=tt<0?-1.15:C0;N0(s.painted,l,Y,K,ot,gt,M0+1.37,M0+1.45),s.painted.horizontal(Me(l,Y,K,ot,gt),M0+1.37,!1)}for(const Y of[-1,1])N0(s.painted,l,g-.36,g+.08,Y*1.15-.04,Y*1.15+.04,M0+1.37,M0+1.45);for(const Y of[-1,1])N0(s.painted,l,-.36,-.28,Y*(C0-.05),Y*(C0+.3),1.67,1.75);const y=Ee;N0(s.stucco,l,y.a0,y.a1+.3,-y.hw-.3,-y.hw,0,3.4);const S=(Y,K,tt,ot,gt,J,pt)=>{const At=gt>0?Math.min(tt,y.a1-.205):tt;N0(Y,l,K,At,y.hw-gt,y.hw-ot,J,pt),J>0&&Y.horizontal(Me(l,K,At,y.hw-gt,y.hw-ot),J,!1)},P=.165;S(s.stucco,y.a0,y.a1+.3,-.3,-P,0,3.4);let T=y.a0;for(const[Y,K,tt,ot]of[[10.55,.38,2.48,.18],[11.78,.3,2.33,.13]]){const gt=Y-K,J=Y+K;S(s.stucco,T,gt,-P,0,0,3.4),S(s.terra,gt,J,-P,0,0,M0+.04);const pt=new Qn;pt.moveTo(-K,tt),pt.quadraticCurveTo(0,tt+2*ot,K,tt),pt.lineTo(K,3.4),pt.lineTo(-K,3.4),pt.closePath();const At=new Ms(pt,{depth:P,bevelEnabled:!1,curveSegments:16}),[bt,kt]=nt(l,Y,y.hw);At.applyMatrix4(new Oe().makeBasis(new et(l.ax,0,l.az),new et(0,1,0),new et(l.cx,0,l.cz)).setPosition(bt,0,kt)),p.push(At);for(let _t=0;_t<8;_t++){const Xt=1.38+.084*_t;S(s.ceramic,Y-.04,Y+.04,-P,-P+.012,Xt,Xt+.081)}T=J}S(s.painted,11.4,12.16,0,.07,2.52,2.63),S(s.painted,11.36,12.17,0,.1,2.63,2.68),S(s.stucco,T,12.33,-P,0,0,3.4),S(s.stucco,12.71,y.a1+.3,-P,0,0,3.4),S(s.stucco,12.33,12.71,-P,0,0,.82),S(s.stucco,12.33,12.71,-P,0,2.46,3.4),S(s.timberDark,12.33,12.71,-P,-.12,.82,2.46),sc(s,S,12.52,.38,.85,2.43,.095,!0);const E=Ga.opening/2+Ga.pierWidth/2,A=.075,_=E-Ga.pierWidth/2,G=(_+A)/2,q=M0+2,R=q-M0-.06,D=R/2,j=y.a1;for(const Y of[-E,0,E]){const K=Y===0?A:Ga.pierWidth/2;N0(s.painted,l,j-.13,j+.13,Y-K,Y+K,M0,q),N0(s.painted,l,j-.17,j+.17,Y-K-.04,Y+K+.04,q-.055,q)}const W=(Y,K,tt,ot,gt,J)=>{const pt=At=>{const bt=Math.abs(At),kt=bt<ot?bt/ot:1+(bt-ot)/(tt-ot);return gt+J*(.74-.26*Math.cos(kt*Math.PI))};for(const At of[!1,!0]){const bt=new Qn,kt=At?.36:.28;bt.moveTo(-tt,At?pt(-tt)-.044:gt);for(let a0=1;a0<=24;a0++){const s0=tt*(a0/12-1);bt.lineTo(s0,At?pt(s0)-.044:gt)}for(let a0=24;a0>=0;a0--){const s0=tt*(a0/12-1);bt.lineTo(s0,pt(s0)-(At?0:.044))}bt.closePath();const _t=new Ms(bt,{depth:kt,bevelEnabled:!1}),[Xt,Ft]=nt(l,Y-kt/2,K);_t.applyMatrix4(new Oe().makeBasis(new et(-l.cx,0,-l.cz),new et(0,1,0),new et(l.ax,0,l.az)).setPosition(Xt,0,Ft)),p.push(_t)}};W(j,0,y.hw,G,q,.16);for(const Y of[-1,1]){const K=Y*G,tt=(_-A)/2,ot=K-.0425,gt=K+.0425,J=q+.014;N0(s.ironB,l,j-.151,j-.138,ot,gt,J,J+.08),s.ironB.horizontal(Me(l,j-.151,j-.138,ot,gt),J,!1);const pt=(kt,_t,Xt,Ft)=>N0(s.ironB,l,j-_t,j+_t,K+kt-_t,K+kt+_t,M0+Xt,M0+Ft);for(const kt of[-1,1]){pt(kt*(tt-.02),.019,.05,R);const _t=kt*(tt-.02)*.63;pt(_t,.011,.05,D-.042),pt(_t,.011,D+.042,R);const[Xt,Ft]=nt(l,j,K+_t),a0=new Is(.045,.01,6,16);a0.rotateY(Math.atan2(-l.cz,l.cx)).translate(Xt,M0+D,Ft),eo.push(a0),pt(kt*(tt-.02)*.31,.009,.05,R);for(const s0 of[-1,1]){const Ot=[[0,0],[.074,.042],[.107,.121],[.081,.153],[.055,.13],[.07,.106],[.089,.12]].map(([o0,x0])=>{const[b0,U0]=nt(l,j,K+kt*o0);return new et(b0,M0+D+s0*x0,U0)});eo.push(new t1(new ba(Ot),14,.007,5,!1))}}pt(0,.01,.05,R);const At=K+Y*(tt-.02),bt=K-Y*(tt-.055);N0(s.ironB,l,j-.041,j+.029,bt-.05,bt+.05,M0+D-.15,M0+D+.025);for(const kt of[.17,R-.405]){N0(s.ironB,l,j-.031,j+.031,At-.049,At+.049,M0+kt,M0+kt+.045);const[_t,Xt]=nt(l,j-.028,At);eo.push(en([[0,0],[.014,0],[.014,.081],[.017,.085],[0,.095]],_t,M0+kt-.02,Xt,10))}for(const kt of[.05,R-.045])N0(s.ironB,l,j-.034,j+.034,K-tt,K+tt,M0+kt,M0+kt+.045)}const C=Ze,B=M0+2.25;for(const Y of[-1,1]){const K=(gt,J,pt,At,bt,kt,_t)=>N0(gt,l,J,pt,Y>0?At:-bt,Y>0?bt:-At,kt,_t);K(s.stucco,C.a0,C.a1+.3,C.hw,C.hw+.3,0,B),K(s.painted,C.a0,C.a1+.3,C.hw-.04,C.hw+.34,B,B+.07),K(s.painted,C.a0+.3,C.a1-.3,C.path,C.path+.1,M0,M0+.16);const tt=nt(l,Y>0?C.a0+.4:C.a1-.4,Y*C.hw),ot=nt(l,Y>0?C.a1-.4:C.a0+.4,Y*C.hw);h.push({p:tt,q:ot,n:[-l.cx*Y,-l.cz*Y],top:B+.05});for(let gt=C.a0+.6;gt<C.a1-.4;gt+=.6){const[J,pt]=nt(l,gt,Y*(C.path+C.hw)/2+Y*.05);i.push({x:J,z:pt,nx:l.cx*Y,nz:l.cz*Y,width:C.hw-C.path-.12,lane:"garden",s:gt})}}for(const Y of[-1,1]){const K=(gt,J,pt,At,bt,kt,_t)=>N0(gt,l,J,pt,Y>0?At:-bt,Y>0?bt:-At,kt,_t);K(s.stucco,y.a0,y.a1+.3,y.hw,y.hw+.3,3.4,6.14),K(s.painted,y.a0,y.a1+.32,y.hw-.025,y.hw+.32,6.14,6.22),K(s.stucco,y.a1+.1,y.a1+.3,y.hw+.3,C.hw,0,6.14),K(s.painted,y.a1+.08,y.a1+.32,y.hw+.32,C.hw,6.14,6.22),K(s.stucco,C.a0,C.a1+.3,C.hw,C.hw+.3,B+.07,6.14),K(s.painted,C.a0,C.a1+.3,C.hw-.025,C.hw+.32,6.14,6.22);const tt=y.a1-(Y>0?.98:1.38),ot=Y>0?3.63:3.82;K(s.timberDark,tt-.44,tt+.44,y.hw-.055,y.hw,ot,5.25);for(let gt=0;gt<2;gt++){const J=tt-.395+.405*gt;K(s.shutterG,J,J+.385,y.hw-.071,y.hw-.055,ot+.04,5.21)}K(s.terra,tt-.5,tt+.5,y.hw-.2,y.hw,ot-.065,ot),s.painted.horizontal(Me(l,tt-.5,tt+.5,Y*y.hw,Y*(y.hw-.2)),ot-.065,!1);for(let gt=-4;gt<=4;gt++)K(s.ironB,tt+gt*.11-.009,tt+gt*.11+.009,y.hw-.168,y.hw-.15,ot,ot+.88);K(s.ironB,tt-.46,tt+.46,y.hw-.18,y.hw-.14,ot+.88,ot+.915);for(const gt of[tt-.46,tt+.44])K(s.ironB,gt,gt+.02,y.hw-.14,y.hw,ot+.88,ot+.915)}{const tt=(ot,gt,J,pt,At,bt)=>N0(ot,l,27.85-pt,27.85+pt,-.52+gt,-.52+J,At,bt);for(const ot of[-1,1]){const gt=ot*.575;tt(s.painted,Math.min(.99*ot,1.54*ot),Math.max(.99*ot,1.54*ot),.14,0,2.56);for(let J=-3;J<=3;J++){const pt=gt+J*.135;tt(s.ironB,pt-.013,pt+.013,.017,.04,2.3)}for(const J of[.04,2.26])tt(s.ironB,gt-.415,gt+.415,.021,J,J+.04);if(ot<0)for(let J=0;J<6;J++){const pt=gt-.405+J*.135;N0(s.timber,l,27.85+.028,27.85+.075,-.52+pt,-.52+pt+.133,0,2.3)}}tt(s.painted,-.16,.16,.14,0,2.3),tt(s.painted,-.99,.99,.14,2.3,2.56),W(27.85,-.52,1.27,.575,2.56,.16),N0(s.painted,l,27.85-1.56,27.85-1.43,-.52+.14,-.52+1.01,0,1.34),N0(s.stucco,l,27.85-1.56,27.85-.14,-.52+1.01,-.52+1.14,0,1.34)}const O=wa.find(Y=>Y.id==="6265201UF1366N_part2");if(O){const[Y,K]=[...O.ring].sort((s0,Ot)=>w0(l,...s0)[0]-w0(l,...Ot)[0]).slice(0,2).sort((s0,Ot)=>w0(l,...s0)[1]-w0(l,...Ot)[1]),tt=K[0]-Y[0],ot=K[1]-Y[1],gt=Math.hypot(tt,ot),J=gt/2,pt=V0([(Y[0]+K[0])/2,(Y[1]+K[1])/2],[ot,-tt]),At=(s0,Ot,o0,x0,b0,U0,T0)=>N0(s0,pt,Ot,o0,x0,b0,U0,T0),bt=2.17,kt=1.08,_t=4.22,Xt=5.7,Ft=6.06,a0=2.2;p.push(vs(pt,0,J,0,_t,kt,bt,.32)),At(s.stucco,.32,a0,-J,J,bt+kt,Ft),s.soffit.horizontal(Me(pt,.32,a0,-kt,kt),bt+kt,!1),At(s.painted,0,.32,-J,J,Xt,Ft),At(s.painted,-.035,.32,-.083,.083,_t,Xt),At(s.painted,-.055,0,-J,J,Xt,Xt+.07),At(s.painted,-.052,0,-J,J,_t-.1,_t),At(s.ironB,-.065,0,-.054,.054,3.55,3.92),At(s.ironB,-.265,-.065,-.02,.02,3.83,3.87),At(s.pane,-.342,-.158,-.092,.092,3.51,3.83),At(s.ironB,-.38,-.12,-.13,.13,3.83,3.89),At(s.ironB,-.35,-.15,-.1,.1,3.46,3.51);for(const s0 of[-.092,.092])At(s.ironB,-.353,-.329,s0-.012,s0+.012,3.51,3.83);for(const s0 of[-1,1]){const Ot=(o0,x0,b0,U0,T0,e0,u0)=>At(o0,x0,b0,s0>0?U0:-T0,s0>0?T0:-U0,e0,u0);Ot(s.stucco,.32,a0,kt,J,0,bt+kt),Ot(s.painted,0,.32,J-.16,J,_t,Xt),Ot(s.timberDark,.12,.32,.083,J-.16,_t,Xt);for(let o0=0;o0<3;o0++){const x0=(J-.3)/3,b0=.12+o0*x0;if(o0===2){Ot(s.timberDark,.065,.12,b0,b0+x0-.035,_t+.06,Xt-.065);for(let U0=0;U0<18;U0++){const T0=_t+.092+.074*U0;Ot(s.timber,.043,.065,b0+.023,b0+x0-.058,T0,T0+.042)}}else Ot(s.glass,.1,.12,b0,b0+x0-.035,_t+.06,Xt-.065);o0<2&&Ot(s.timberDark,.085,.1,b0,b0+x0-.035,_t+.67,_t+.703)}}for(const s0 of[-1,1]){const Ot=s0<0?-J+.16:.083,o0=s0<0?-.083:J-.16;At(s.painted,-.075,.12,Ot,o0,_t,_t+.045),s.painted.horizontal(Me(pt,-.075,0,Ot,o0),_t,!1)}for(let s0=0;s0<16;s0++){const[Ot,o0]=nt(pt,-.589,(s0-7.5)*gt/16),x0=new Is(.074,.012,5,9,Math.PI);x0.rotateY(Math.atan2(-pt.cz,pt.cx)).translate(Ot,Ft-.081,o0),ea.push(x0)}Ia(s,{p:K,d:[-pt.cx,-pt.cz],n:[-pt.ax,-pt.az],len:gt,H:Ft},1.7)}N0(s.painted,l,C.a1-.032,C.a1+.232,-1.7,C.hw,B,B+.055),z(C.a0,C.a1+.3,-1.7,C.hw),N0(s.painted,l,C.a1,C.a1+.2,-1.7,C.hw,M0,B),h.push({p:nt(l,y.a0+.2,y.hw),q:nt(l,y.a1-.2,y.hw),n:[-l.cx,-l.cz],top:3.4}),h.push({p:nt(l,y.a1-.2,-y.hw),q:nt(l,y.a0+.2,-y.hw),n:[l.cx,l.cz],top:3.4});const F=[],V=[],U=new I0,$=new I0,H=(Y,K,tt,ot)=>{const[gt,J]=nt(l,Y,K),pt=new et(-Math.sign(K)*l.cx,0,-Math.sign(K)*l.cz),At=new as().setFromUnitVectors(new et(0,1,0),pt),bt=en([[.032,0],[.032,.004],[.026,.007],[.012,.01],[.011,.03]],0,0,0,16);F.push(bt.applyQuaternion(At).translate(gt,M0+tt,J)),F.push(new Ua(ot,14,10).translate(gt+.045*pt.x,M0+tt,J+.045*pt.z))};for(const{side:Y,along:K,width:tt,height:ot,bays:gt}of ka){const J=(Ft,a0,s0,Ot,o0,x0,b0)=>N0(Ft,l,a0,s0,Y*C0-Math.max(Y*Ot,Y*o0),Y*C0-Math.min(Y*Ot,Y*o0),M0+x0,M0+b0),pt=K-tt/2,At=K+tt/2,bt=6.55,kt=Fs/2,_t=gt[0]-kt,Xt=gt[1]+kt;for(const[Ft,a0]of[[0,_t],[gt[0]+kt,pt-.1],[At+.1,gt[1]-kt],[Xt,bt-.44],[bt+.44,g]])J(s.painted,Ft,a0,-a1-.06,0,-M0,2.65);J(U,_t,Xt,-.025,.016,-.04,fn),J(s.painted,pt-.1,At+.1,-.3,0,ot+.08,2.65),s.painted.horizontal(Me(l,pt-.1,At+.1,Y*C0,Y*(C0+.27)),M0+ot+.08,!1),J(s.terra,pt-.1,At+.1,-.26,-.025,0,fn);for(const Ft of gt){const a0=Ft-kt,s0=Ft+kt,Ot=a1,o0=fn;J(s.terra,a0,s0,-Ot-.04,-.025,0,o0);const x0=new Qn;x0.moveTo(-kt,2.1),x0.quadraticCurveTo(0,2.32,kt,2.1),x0.lineTo(kt,2.65),x0.lineTo(-kt,2.65),x0.closePath();const b0=new Ms(x0,{depth:Ot+.05,bevelEnabled:!1,curveSegments:18}),[U0,T0]=nt(l,Ft,Y*C0+Math.min(Y,0)*(Ot+.05));b0.applyMatrix4(new Oe().makeBasis(new et(l.ax,0,l.az),new et(0,1,0),new et(l.cx,0,l.cz)).setPosition(U0,M0,T0));const e0=new B0(b0,e.painted);e0.castShadow=e0.receiveShadow=!0,t.add(e0);const u0=Y>0&&Ft===gt[1],m0=u0?s.timberDark:s.timber,f0=(l0,A0,W0,lt,Et,Bt,Ut)=>J(l0,Ft+A0,Ft+W0,lt-Ot,Et-Ot,o0+Bt,o0+Ut);f0(s.timberDark,-kt,kt,-.07,-.015,0,2.14),f0(s.timberDark,-.415,.415,-.016,.008,.015,1.99);for(const l0 of[-1,1])f0(s.timberDark,l0*.438-.023,l0*.438+.023,-.016,.036,0,2.045),f0(m0,l0*.373-.036,l0*.373+.036,.007,.026,.02,1.98);for(const l0 of[.02,.82,1.9])f0(m0,-.34,.34,.007,.026,l0,l0+.08);for(let l0=0;l0<6;l0++){const A0=-.33+l0*.11,W0=m0.seed;for(const[lt,Et]of[[.1,.82],[.9,1.9]])u0&&(m0.seed=-(Et-lt)),f0(m0,A0,A0+.106,.008,.017,lt,Et);m0.seed=W0}f0(s.glass,-.117,.117,.017,.02,1.23,1.49);for(const l0 of[-.11,0,.11]){const[A0,W0]=nt(l,Ft+l0,Y*(C0+Ot-.034));V.push(new jo(.011,.011,.36,10).translate(A0,M0+o0+1.36,W0));for(const Ut of[1.19,1.53]){const[Jt,D0]=nt(l,Ft+l0,Y*(C0+Ot-.023));eo.push(new Ua(.017,10,6).translate(Jt,M0+o0+Ut,D0))}const[lt,Et]=nt(l,Ft,Y*(C0+Ot-.051)),Bt=new as().setFromUnitVectors(new et(0,1,0),new et(l.ax,0,l.az));V.push(new jo(.01,.01,.36,10).applyQuaternion(Bt).translate(lt,M0+o0+1.36+l0,Et))}if(H(Ft-.32,Y*(C0+Ot-.025),o0+.86,.03),u0)J(s.terra,Ft-.307,Ft+.307,-.82,-.203,o0,o0+.004);else{J(s.painted,Ft-.37,Ft+.37,-.82,-.14,o0,o0+.004);const l0=(A0,W0)=>{const lt=Y*(C0+W0);$.horizontal(Me(l,A0-.035,A0+.035,lt-.035,lt+.035),M0+o0+.006,!0,(Et,Bt)=>{const[Ut,Jt]=w0(l,Et,Bt);return[.5-Y*(Ut-A0)/.07,.5+Y*(Jt-lt)/.07]})};for(let A0=0;A0<10;A0++)l0(Ft+(A0-4.5)*.073,.18);for(const A0 of[-1,1])for(let W0=1;W0<=8;W0++)l0(Ft+A0*.3285,.18+W0*.073)}J(s.coir,Ft-.29,Ft+.29,-.81,-.22,o0+.004,o0+.019),J(s.painted,a0,a0+.022,-.46,-.38,1.16,1.25)}J(s.timberDark,pt-.1,At+.1,-.25,-.19,fn,ot+.08);for(const Ft of[pt-.1,At])J(s.timberDark,Ft,Ft+.1,-.19,-.135,fn,ot),J(s.timber,Ft+.016,Ft+.084,-.135,-.128,fn,ot);J(s.timberDark,pt-.1,At+.1,-.19,-.135,ot,ot+.08),J(s.timber,pt-.084,At+.084,-.135,-.128,ot,ot+.064);for(const Ft of[pt,K]){const a0=Ft+tt/2;J(s.timberDark,Ft+.004,a0-.004,-.19,-.16,fn+.004,ot);for(const[s0,Ot]of[[.12,.79],[.9,ot-.1]]){const o0=(b0,U0)=>{const T0=Ft+.06+b0,e0=a0-.06-b0,u0=s0+b0,m0=Ot-b0,f0=(A0,W0)=>{const[lt,Et]=nt(l,A0,Y*(C0+U0));return[lt,M0+W0,Et]},l0=[f0(T0,u0),f0(e0,u0),f0(e0,m0),f0(T0,m0)];return Y===1?l0.reverse():l0};let x0=o0(0,.16);for(const[b0,U0]of[[.011,.137],[.019,.137],[.028,.125],[.037,.125],[.052,.153]]){const T0=o0(b0,U0);for(let e0=0;e0<4;++e0){const u0=(e0+1)%4;(b0===.028||b0===.037?s.timber:s.timberDark).quad(x0[e0],x0[u0],T0[u0],T0[e0])}x0=T0}s.timber.quad(x0[0],x0[1],x0[2],x0[3],Ft,s0)}}for(const Ft of[-.042,.042])for(const a0 of[.24,.85,1.81]){const[s0,Ot]=nt(l,K+Ft,Y*(C0+.154));F.push(en([[0,0],[.011,.004],[.009,.01],[.009,.049],[.011,.055],[0,.059]],s0,M0+a0-.03,Ot,10))}H(K+Y*(tt/2-.042),Y*(C0+.16),.85,.021),J(s.painted,bt-.44,bt+.44,-.3,0,0,.97),J(s.painted,bt-.44,bt+.44,-.3,0,2.08,2.65),s.painted.horizontal(Me(l,bt-.44,bt+.44,Y*C0,Y*(C0+.17)),M0+2.08,!1),J(s.terra,bt-.46,bt+.46,-.25,.065,.96,1),s.terra.horizontal(Me(l,bt-.46,bt+.46,Y*C0,Y*(C0-.065)),M0+.96,!1),J(s.timberDark,bt-.44,bt+.44,-.25,-.17,1,2.08),Wo(s,J,bt-.44,bt,1,2.08,-.16,s.timberDark),Wo(s,J,bt,bt+.44,1,2.08,-.16,s.timberDark),J(s.ironB,5.6,5.88,.001,.004,.196,.426);for(const Ft of[5.575,5.876])J(s.painted,Ft,Ft+.029,0,.019,.17,.45);for(const Ft of[.17,.422])J(s.painted,5.604,5.876,0,.019,Ft,Ft+.028);for(let Ft=0;Ft<10;Ft++){const a0=.198+.0224*Ft;J(s.painted,5.604,5.876,.004,.014,a0,a0+.019)}}const ct=new B0(Es(V),e.ironGreen);ct.name="elena-door-grilles",ct.castShadow=ct.receiveShadow=!0,t.add(ct);const rt=new B0(Es(F),e.brass);rt.name="elena-brass-knobs",t.add(rt);const yt=co.signs[0],[Tt,Wt]=nt(l,Math.min(yt.along,v-yt.width/2-.05),C0);m.push({x:Tt,z:Wt,y:M0+yt.up,nx:-l.cx,nz:-l.cz,text:yt.text.join(" "),w:yt.width});const t0=co.hatch;N0(s.painted,l,t0.along-t0.width/2,t0.along+t0.width/2,C0-.025,C0,t0.up-t0.height/2,t0.up+t0.height/2);const mt=new I0;Jc(s,l,co.lantern.along,Cn,mt);const[n0,h0]=nt(l,co.lantern.along,0),jt=new B0(en([[0,0],[.018,.006],[.03,.021],[.031,.038],[.016,.067],[.014,.082]],n0,Cn-.386,h0,16),e.ceramicWhite);jt.name="elena-unlit-globe",t.add(jt);{const Y=nt(l,-.3,C0+.3),K=nt(l,-.3,-C0-.3),tt=K[0]-Y[0],ot=K[1]-Y[1],gt=Math.hypot(tt,ot),J=[tt/gt,ot/gt];Ia(s,{p:Y,d:J,n:[J[1],-J[0]],len:gt,H:b})}{const Y=ro.gateway,K=Y.opening[1],tt=Y.thickness/2,ot=new Qn;ot.moveTo(-K-.16,0),ot.lineTo(-K,0),ot.lineTo(-K,Y.archSpring),ot.absellipse(0,Y.archSpring,K,Y.archCrown-Y.archSpring,Math.PI,0,!0,0),ot.lineTo(K,0),ot.lineTo(K+.16,0),ot.lineTo(K+.16,Y.top-.13),ot.quadraticCurveTo(0,Y.top+.13,-K-.16,Y.top-.13);const gt=new Ms(ot,{depth:Y.thickness,bevelEnabled:!1,curveSegments:24});gt.rotateY(Math.atan2(Le.ax,Le.az));const[J,pt]=nt(Le,-tt,0);gt.translate(J,0,pt),p.push(gt);const At=new Qn,bt=Y.top-.13;At.moveTo(-.98,bt-.02),At.quadraticCurveTo(0,bt+.27,.98,bt-.02),At.lineTo(.98,bt+.065),At.quadraticCurveTo(0,bt+.355,-.98,bt+.065);const kt=new Ms(At,{depth:.42,bevelEnabled:!1,curveSegments:24}),[_t,Xt]=nt(Le,-.21,0);kt.rotateY(Math.atan2(Le.ax,Le.az)).translate(_t,0,Xt),p.push(kt);for(const[e0,u0,m0]of[[-1.75,.28,.38],[-2.15,.28,.38],[-2.9,-.55,.32]]){const f0=m0/2;N0(s.ironB,Le,e0-f0,e0+f0,u0-f0,u0+f0,0,.004),N0(s.rubber,Le,e0-f0+.011,e0+f0-.011,u0-f0+.011,u0+f0-.011,.004,.007),N0(s.ironB,Le,e0-.016,e0+.016,u0-.04,u0+.04,.007,.009)}for(const e0 of Y.points){const u0=w0(Le,e0[0],e0[1])[1],m0=Math.sign(u0),f0=(Jt,D0,pe,ke,ee,j0,Y0)=>N0(Jt,Le,D0,pe,Math.min(ke*m0,ee*m0),Math.max(ke*m0,ee*m0),j0,Y0);f0(s.stucco,-tt,tt,K+.15,Math.abs(u0),0,Y.height),f0(s.painted,-tt-.025,tt+.025,K+.14,Math.abs(u0),1.99,2.06);for(let Jt=0;Jt<=8;Jt++){const D0=-.9+.091*Jt,pe=Jt===0||Jt===8?.018:.009;f0(s.ironG,D0-pe,D0+pe,K-.044,K-.016,.045,1.99)}for(const Jt of[.045,.26,1.01,1.78,1.96])f0(s.ironG,-.92,-.15,K-.05,K,Jt,Jt+.032);for(const Jt of[.23,1.54])f0(s.ironB,-.22,-.1,K-.06,K+.04,Jt,Jt+.07);const l0=m0>0?1.36:1.15;f0(s.painted,.13,8.75,l0,l0+.18,0,m0>0?2.78:1.88),f0(s.painted,.13,8.75,l0-.025,l0+.205,1.87,1.94);const A0=m0>0?2.55:1.02,W0=m0>0?1.62:1.07;f0(s.timberDark,A0,A0+W0,l0-.03,l0,.62,2.02);for(let Jt=0;Jt<28;Jt++)f0(s.timber,A0,A0+W0,l0-.045,l0-.03,.63+Jt*.049,.67+Jt*.049);f0(s.painted,A0-.065,A0+W0+.065,l0-.22,l0,.51,.6),f0(s.terra,A0-.08,A0+W0+.08,l0-.24,l0,.6,.635);for(let Jt=0;Jt<=12;Jt++){const D0=A0+W0*Jt/12;f0(s.ironG,D0-.011,D0+.011,l0-.212,l0-.19,.63,2.07)}for(const Jt of[.7,1.46,2.04]){f0(s.ironG,A0,A0+W0,l0-.22,l0-.18,Jt,Jt+.028);for(const D0 of[A0,A0+W0])f0(s.ironG,D0-.012,D0+.012,l0-.2,l0,Jt,Jt+.028)}for(const Jt of[1.3,2.2,4.7,5.6,6.5,7.4])f0(s.painted,Jt-.4,Jt+.4,.79,l0,0,.31),f0(s.coir,Jt-.36,Jt+.36,.84,l0-.05,.31,.32);const[lt,Et]=nt(Le,.16,m0*1.01),[Bt,Ut]=nt(Le,.16,m0*2.38);h.push({p:[lt,Et],q:[Bt,Ut],n:[-Le.ax,-Le.az],top:2.42,base:1.65})}const Ft=F1.walls.find(e0=>e0.id==="elena-north-corner-patio-wall");for(let e0=0;e0<2;e0++){const u0=Ft.points[e0],m0=Ft.points[e0+1],f0=Math.hypot(m0[0]-u0[0],m0[1]-u0[1]),l0=[(m0[0]-u0[0])/f0,(m0[1]-u0[1])/f0],A0=[l0[1],-l0[0]],W0={p:u0,d:l0,n:A0,H:Ft.height},lt=gn(W0);lt(s.stucco,e0===1?.012:-.12,f0,-Ft.thickness,0,0,Ft.height),lt(s.painted,-.14,f0+.14,-Ft.thickness-.03,.04,Ft.height,Ft.height+.065);const Et=(Bt,Ut=0)=>[u0[0]+Bt*l0[0]+Ut*A0[0],u0[1]+Bt*l0[1]+Ut*A0[1]];if(e0)qf(s,W0,t,e,c,D1.lamp.out+Ft.thickness/2);else{const{centre:Bt,y:Ut,tileW:Jt,words:D0,gap:pe}=D1.sign,[ke,ee]=Et(Bt-.04);m.push({x:ke,z:ee,y:Ut,nx:A0[0],nz:A0[1],text:D0.join(" "),w:D0.join("").length*Jt+2*pe});const j0=Ft.doors[0],Y0=Math.hypot(j0.at[0]-u0[0],j0.at[1]-u0[1]);for(let de=0;de<10;de++){const ze=Y0+j0.width*(de/10-.5);lt(s.timberDark,ze,ze+j0.width/10-.003,0,.046,0,j0.height)}lt(s.ironB,Y0-.07,Y0-.035,.04,.1,1.07,1.14)}for(const Bt of D1.climbers.filter(Ut=>Ut.segment===e0))h.push({p:Et(Bt.from),q:Et(Bt.to),n:A0,top:Bt.base+Bt.height-.17,base:Bt.base,stemAt:e0===0?.36:void 0})}const a0=We.doorWidth/2;N0(s.painted,u,-2.5/2,We.wallWidth/2,-.09,.09,0,We.wallHeight+We.rise);const s0=s.painted.seed,Ot=s.terra.seed;s.painted.seed=s.terra.seed=-1;for(const e0 of We.steps){N0(s.painted,u,-e0.width/2,e0.width/2,e0.front,e0.back,0,e0.top-.02),N0(s.painted,u,-e0.width/2+.001,e0.width/2-.001,e0.front+.002,e0.back-.001,e0.top-.02,e0.top-.003);for(let u0=0;u0<6;u0++){const m0=e0.width*(u0/6-.5);N0(s.terra,u,m0,m0+e0.width/6-.004,e0.front,e0.back-.004,e0.top-.02,e0.top)}}s.painted.seed=s0,s.terra.seed=Ot;{const{height:e0,ring:u0}=We.bed,[m0,f0]=We.steps,[l0,A0]=w0(u,u0[0][0],u0[0][1]),[W0,lt]=w0(u,...nt($0,0,.92)),Et=f0.width/2,Bt=m0.width/2+.14,Ut=-.18/2,Jt=(j0,Y0)=>nt(u,j0,Y0),D0=[Jt(Et,Ut),Jt(Et,f0.back),Jt(Et,m0.back),Jt(Bt-.003,m0.back),Jt(Bt-.003,lt-.003),Jt(W0,lt-.003),Jt(W0,Ut)],pe=(j0,Y0,de)=>s.painted.quad([Y0[0],de,Y0[1]],[j0[0],de,j0[1]],[j0[0],e0,j0[1]],[Y0[0],e0,Y0[1]]);pe(D0[1],D0[2],f0.top-.02);for(let j0=2;j0<D0.length-1;j0++)pe(D0[j0],D0[j0+1],j0===2?m0.top-.02:-.012);const ke=e0-.06,ee=[Jt(Bt+.035,A0+.105),Jt(Bt+.035,m0.back+.035),Jt(l0+.014,m0.back+.035),Jt(l0+.014,Ut-.11),Jt(W0-.06,Ut-.11),Jt(W0-.06,A0+.105)];s.painted.horizontal(D0,e0,!0,void 0,[ee]);for(let j0=0;j0<ee.length;j0++)pe(ee[j0],ee[(j0+1)%ee.length],ke);s.coir.horizontal(ee,ke)}{const{ring:e0,height:u0}=We.eastPlanter,[,,[m0],[,f0],[l0]]=e0.map(([j0,Y0])=>w0(u,j0,Y0)),[A0,W0,lt]=We.steps,Et=-W0.width/2,Bt=-.18/2,Ut=(j0,Y0)=>nt(u,j0,Y0),Jt=l0+.12,D0=[Ut(Et,Bt),Ut(Et,lt.front),Ut(Et,W0.back-.004),Ut(Et,A0.back),Ut(-A0.width/2,A0.back),Ut(m0,A0.back),Ut(m0,f0+.03),Ut(m0-.009,f0+.009),Ut(m0-.03,f0),Ut(Jt,f0),Ut(Jt,-1.119),Ut(l0-.018,-1.119),Ut(l0-.018,Bt),Ut(-2.5/2,Bt)],pe=(j0,Y0,de)=>{for(let ze=0;ze<de;ze++){const[Se,Ie]=j0[ze],[we,Ke]=j0[(ze+1)%j0.length],Be=Y0[ze]??-.012;Be>=u0||s.painted.quad([Se,Be,Ie],[we,Be,Ke],[we,u0,Ke],[Se,u0,Ie])}};pe(D0,[lt.top,W0.top-.02,W0.top,A0.top-.02],D0.length-1);const ke=[Ut(l0+.1,f0+.12),Ut(m0,f0+.12),Ut(m0,Bt-.09),Ut(l0+.1,Bt-.09)];s.painted.horizontal(D0,u0,!0,void 0,[ke]);const ee=u0-.065;pe(ke,ke.map(()=>ee),ke.length),s.coir.horizontal(ke,ee)}{const e0=We.rise,u0=e0+We.doorHeight,m0=a0-.054,f0=m0-.077,l0=s.timberDark,A0=l0.seed,W0=(j0,Y0,de)=>{const[ze,Se]=nt(u,j0,Y0);return[ze,de,Se]},lt=[[e0+.009,e0+.124],[e0+.67,e0+.819],[u0-.168,u0-.079]];N0(l0,u,-a0,a0,-.098,-.086,e0,u0);for(const[j0,Y0]of[[lt[0][1],lt[1][0]],[lt[1][1],lt[2][0]]]){const de=Y0-j0,ze=M0+fn+.1;l0.seed=-de;for(let Se=0;Se<4;Se++){const Ie=f0*(Se*.5-1),we=Ie+f0*.5,Ke=(no,Je)=>[Se%2?.106-no:no,ze+(Se<2?Je:de-Je)],Be=(no,Je,Bs,wn,Qe,Bn)=>l0.quadUV(W0(no,Je,j0),W0(no,Je,Y0),W0(wn,Qe,Y0),W0(wn,Qe,j0),Ke(Bs,0),Ke(Bs,de),Ke(Bn,de),Ke(Bn,0));Be(Ie,-.098,0,Ie+.005,-.108,.003),Be(Ie+.005,-.108,.003,we-.005,-.108,.103),Be(we-.005,-.108,.103,we,-.098,.106)}}l0.seed=A0;for(const j0 of[-1,1]){const Y0=(de,ze,Se,Ie)=>N0(l0,u,j0>0?de:-ze,j0>0?ze:-de,Se,-.097,e0,Ie);Y0(f0,m0,-.13,u0-.079),Y0(m0+.009,a0,-.125,u0-.046),Y0(m0+.017,m0+.032,-.142,u0-.061)}N0(l0,u,-a0,a0,-.125,-.097,u0-.046,u0),N0(l0,u,-m0-.032,m0+.032,-.142,-.097,u0-.061,u0-.046),l0.horizontal(Me(u,-m0-.032,m0+.032,-.142,-.098),u0-.061,!1);for(const[j0,Y0]of lt){const de=(ze,Se,Ie,we)=>l0.quadUV(W0(-f0,Se,ze),W0(-f0,we,Ie),W0(f0,we,Ie),W0(f0,Se,ze),[ze,0],[Ie,0],[Ie,2*f0],[ze,2*f0]);de(j0,-.098,j0,-.124),de(j0,-.124,j0+.007,-.13),de(j0+.007,-.13,Y0-.007,-.13),de(Y0-.007,-.13,Y0,-.124),de(Y0,-.124,Y0,-.098)}const Et=-m0+.041,Bt=e0+.81;N0(s.ironB,u,Et-.017,Et+.017,-.141,-.128,Bt-.126,Bt+.058),N0(s.ironB,u,Et-.009,Et+.009,-.18,-.139,Bt-.009,Bt+.009),N0(s.ironB,u,Et-.012,Et+.079,-.184,-.17,Bt-.009,Bt+.009);const[Ut,Jt]=nt(u,Et+.049,-.129),D0=new et(-u.cx,0,-u.cz),pe=new as().setFromUnitVectors(new et(0,1,0),D0),ke=en([[.03,0],[.03,.007],[.014,.014],[.013,.03],[.027,.036],[.032,.053],[.025,.071],[0,.079]],0,0,0,16);eo.push(ke.applyQuaternion(pe).translate(Ut,Bt-.091,Jt));for(const j0 of[-a0-We.frame.width,a0])N0(s.painted,u,j0,j0+We.frame.width,-.15,.1,0,2.36);N0(s.painted,u,-a0,a0,-.15,.1,u0,2.36),s.painted.horizontal(Me(u,-a0,a0,-.15,-.125),u0,!1);const ee=(j0,Y0,de,ze,Se)=>{const Ie=Ke=>{const Be=j0*(Ke/8-1),no=.0275*(1+Math.cos(Math.PI*Be/j0)),Je=(Bs,wn)=>{const[Qe,Bn]=nt(u,Be,Bs);return[Qe,wn+no,Bn]};return[Je(Y0-.06,ze),Je(-Y0,ze),Je(-Y0,de),Je(Y0-.06,de)]};let we=Ie(0);s.painted.quad(we[0],we[1],we[2],we[3]);for(let Ke=1;Ke<=16;Ke++){const Be=Ie(Ke);for(let no=Se?0:1;no<4;no++){const Je=(no+1)%4;s.painted.quad(we[no],Be[no],Be[Je],we[Je])}we=Be}s.painted.quad(we[3],we[2],we[1],we[0])};ee(We.frame.copingHalfWidth-.027,.177,2.3,2.346,!1),ee(We.frame.copingHalfWidth,.205,2.34,2.395,!0)}const o0=F1.walls.find(e0=>e0.id==="cervantes-north-garden-wall-west"),[x0,b0]=o0.points,U0=V0(b0,[x0[0]-b0[0],x0[1]-b0[1]]),T0=Math.hypot(x0[0]-b0[0],x0[1]-b0[1]);N0(s.painted,U0,0,T0,-.11,.11,0,o0.height+te),N0(s.painted,U0,0,T0,-.14,.14,o0.height+te,o0.height+te+.065);for(const e0 of[.15,2.6,6.2,9.5,13.8,18.3,21.6,25.2,28.7])h.push({p:nt(U0,e0,-.13),q:nt(U0,e0+2.12,-.13),n:[-U0.cx,-U0.cz],top:2.75,base:1.25});for(const e0 of[-.535,-.175])N0(s.ironB,$0,-1.015,-.665,e0-.175,e0+.175,0,.004),N0(o,$0,-1.004,-.676,e0-.164,e0+.164,.004,.006);bo.forEach((e0,u0)=>{const m0=te*(u0+1)/bo.length,[f0,l0,A0,W0]=Me($0,e0,bo[u0+1]??uo,.02,.78),lt=(Et,Bt,Ut=0)=>s.painted.quad([Et[0],Ut,Et[1]],[Bt[0],Ut,Bt[1]],[Bt[0],m0,Bt[1]],[Et[0],m0,Et[1]],0,Ut);lt(l0,f0),lt(W0,A0),lt(f0,W0,te*u0/bo.length),u0===bo.length-1&&lt(A0,l0),N0(o,$0,e0-.016,e0+.095,.01,.78,m0-.043,m0+.004)})}af(s,e,t,m,h);const Mt=Fe,d0=6.05;N0(s.stucco,Mt,Oo,_o,-ve-.3,-ve,0,d0),N0(s.stucco,Mt,Oo,_o,ve,ve+.3,0,d0),N0(s.painted,Mt,Oo,_o,-ve,ve,Jo,Jo+.25),N0(s.stucco,Mt,Oo,_o,-ve-.3,ve+.3,d0-.2,d0),s.soffit.horizontal(Me(Mt,Oo,_o,-ve,ve),Jo,!1),p.push(vs(Mt,Oo-.3,ve+.3,0,d0,ve-.1,te+1.48,.3)),p.push(vs(Mt,_o-.3,ve+.3,0,d0,1.1,te+1.73,.3));{const[Y,K]=nt(Mt,3.4,0);Jc(s,Mt,3.4,Jo),a.push({x:Y,y:Jo-.39,z:K}),c.push({x:Y,y:Jo-.39,z:K,hanging:!0});const tt=nt(Mt,Oo-.3,-ve-.3),ot=nt(Mt,Oo-.3,ve+.3),gt=ot[0]-tt[0],J=ot[1]-tt[1],pt=Math.hypot(gt,J),At=[gt/pt,J/pt];Ia(s,{p:tt,d:At,n:[-Mt.ax,-Mt.az],len:pt,H:d0});const bt=nt(Mt,1.68,ve-.01);m.push({x:bt[0],y:te+1.74,z:bt[1],nx:-Mt.cx,nz:-Mt.cz,text:"CALLE MIGUEL 1 19",w:1.04});for(const kt of[-1,1]){const _t=(Xt,Ft,a0,s0,Ot,o0,x0)=>N0(Xt,Mt,Ft,a0,kt*ve-Math.max(kt*s0,kt*Ot),kt*ve-Math.min(kt*s0,kt*Ot),te+o0,te+x0);_t(s.painted,Oo,7.1,0,.045,0,.14),_t(s.timberDark,2.24,3.96,0,.084,0,2.3),_t(s.painted,2.18,4.02,0,.26,0,.095),_t(s.terra,2.23,3.97,.08,.24,.095,.11);for(const Xt of[2.33,3.11]){_t(s.timber,Xt,Xt+.76,.084,.11,.11,2.22);for(const[Ft,a0]of[[.2,.86],[.97,2.13]])_t(s.timberDark,Xt+.08,Xt+.68,.11,.132,Ft,a0),_t(s.timber,Xt+.11,Xt+.65,.132,.145,Ft+.035,a0-.035)}for(const Xt of[3.02,3.16])_t(s.ironB,Xt,Xt+.034,.11,.19,.92,.98);_t(s.timberDark,5.13,5.91,0,.035,1,2.08);for(let Xt=0;Xt<18;Xt++)_t(s.timber,5.16,5.88,.035,.056,1.04+.055*Xt,1.08+.055*Xt);_t(s.terra,5.08,5.96,0,.13,.96,1)}}{const Y=$o.find(Xt=>Xt.id==="miguel-inner"),K=Y.pts[Y.pts.length-2],tt=Y.pts[Y.pts.length-1],ot=V0(K,[tt[0]-K[0],tt[1]-K[1]]),gt=Math.hypot(tt[0]-K[0],tt[1]-K[1]);p.push(vs(ot,gt-.6,2.6,0,3.6,.85,te+2,.35));for(const Xt of[-1,1]){const Ft=(Ot,o0,x0,b0,U0,T0,e0)=>N0(Ot,Te,o0,x0,Xt>0?b0:-U0,Xt>0?U0:-b0,te+T0,te+e0);Ft(s.painted,-.36,Ao-.94,1.27,1.55,0,3.4),Ft(s.timberDark,1.08,2.58,1.2,1.275,0,2.25);for(const Ot of[1.14,1.85]){for(const[o0,x0]of[[.12,.84],[.95,2.15]])Ft(s.timber,Ot,Ot+.65,1.18,1.2,o0,x0);Ft(s.ironB,Ot+.53,Ot+.58,1.13,1.19,.89,.95)}Ft(s.painted,1.03,2.63,1.03,1.265,0,.08);const a0=nt(Te,Ao-1,Xt*.54),s0=nt(Te,Ao-1,Xt*1.7);h.push({p:a0,q:s0,n:[-Te.ax,-Te.az],top:3.28,base:2.48})}s.soffit.horizontal(Me(Te,-.35,Ao,-1.27,1.27),Jo,!1),N0(s.painted,Te,-.35,Ao,-1.4,1.4,Jo,Jo+.24);for(const Xt of[2.55,7.35])Jc(s,Te,Xt,Jo);for(const Xt of[-1,1]){const Ft=1.27*Xt,a0=Math.min(Ft,Ft-Xt*.05),s0=Math.max(Ft,Ft-Xt*.05);N0(s.timberDark,Te,6.35,7.26,a0,s0,te,te+2.14);for(let Ot=0;Ot<3;Ot++)N0(s.timber,Te,6.43,7.18,a0-.02,s0+.02,te+.16+Ot*.63,te+.71+Ot*.63)}p.push(vs(Te,Ao-1.18,1.55,0,4,1.05,te+1.68,.24));const J=nt(ot,gt-.6,2.6),pt=nt(ot,gt-.6,-2.6),At=pt[0]-J[0],bt=pt[1]-J[1],kt=Math.hypot(At,bt),_t=[At/kt,bt/kt];Ia(s,{p:J,d:_t,n:[_t[1],-_t[0]],len:kt,H:3.6})}const Kt=(Y,K)=>{const[tt,ot]=w0($0,Y,K);return tt>-.95&&tt<4.3&&ot<0},Lt=(Y,K)=>Ui(r,Y,K),Qt=(Y,K)=>So(xo[1],Y,K,.35)||So(xo[2],Y,K,.35)||So(xo[3],Y,K,.35)||So(xo[0],Y,K,.1);for(const Y of $o){let K=0;for(let tt=0;tt+1<Y.pts.length;tt++){const ot=Y.pts[tt],gt=Y.pts[tt+1],J=Math.hypot(gt[0]-ot[0],gt[1]-ot[1]),pt=[(gt[0]-ot[0])/J,(gt[1]-ot[1])/J];for(const At of[-1,1]){const bt=[-pt[1]*At,pt[0]*At],kt=.3;let _t=null,Xt=null;const Ft=s0=>{if(_t===null)return;const Ot=_t,o0=s0,x0=ot[0]+pt[0]*((Ot+o0)/2)+bt[0]*(Y.hw+.06),b0=ot[1]+pt[1]*((Ot+o0)/2)+bt[1]*(Y.hw+.06),U0=Br(x0,b0);if(Y.id==="cervantes"&&At>0&&(tt===2||tt===1&&Ot>J-1.3)){_t=null;return}if(Y.id==="cervantes"&&tt===1&&At<0&&Math.abs(o0-12.6)<.01&&Ot<11.28){const T0=(Bt,Ut,Jt)=>[ot[0]+pt[0]*Bt+bt[0]*Ut,Jt,ot[1]+pt[1]*Bt+bt[1]*Ut],e0=[[Ot,.75,.87,U0+.2],[11.28,.75,.87,U0+.2],[12.01,.785,.92,.014],[12.29,.86,.95,.014],[12.34,.911,.946,.014]].map(([Bt,Ut,Jt,D0])=>[T0(Bt,Ut,0),T0(Bt,Jt,0),T0(Bt,Ut,D0),T0(Bt,Jt,D0)]),[u0,m0,f0,l0]=e0[0];s.painted.quad(m0,u0,f0,l0);for(let Bt=1;Bt<e0.length;Bt++){const[Ut,Jt,D0,pe]=e0[Bt-1],[ke,ee,j0,Y0]=e0[Bt];s.painted.quad(Ut,ke,j0,D0),s.painted.quad(ee,Jt,pe,Y0),s.painted.quad(pe,D0,j0,Y0)}const[A0,W0,lt,Et]=e0[e0.length-1];s.painted.quad(A0,W0,Et,lt),_t=null;return}if(Y.id==="cervantes"&&tt===2){const T0=(u0,m0,f0)=>[ot[0]+pt[0]*u0+bt[0]*m0,f0,ot[1]+pt[1]*u0+bt[1]*m0],e0=[Ot,...Ot<uo&&o0>uo?[uo]:[],o0];for(let u0=1;u0<e0.length;u0++){const m0=e0[u0-1],f0=e0[u0],l0=.18+te*Math.min(1,m0/uo),A0=.18+te*Math.min(1,f0/uo),W0=At>0?.75:.87,lt=1.62-W0;s.painted.quad(T0(m0,W0,l0),T0(m0,lt,l0),T0(f0,lt,A0),T0(f0,W0,A0)),s.painted.quad(T0(m0,W0,0),T0(m0,W0,l0),T0(f0,W0,A0),T0(f0,W0,0)),s.painted.quad(T0(f0,lt,0),T0(f0,lt,A0),T0(m0,lt,l0),T0(m0,lt,0))}_t=null;return}s.painted.obox(x0,b0,pt[0],pt[1],o0-Ot,.12,0,U0+.2),_t=null},a0=s0=>{if(Xt===null)return;const Ot=Xt,o0=s0;if(o0-Ot>.5){const x0=Y.front+.13,b0=ot[0]+pt[0]*((Ot+o0)/2)+bt[0]*x0,U0=ot[1]+pt[1]*((Ot+o0)/2)+bt[1]*x0,T0=tt===2&&At<0&&Math.abs(Ot-4.2)<.01&&o0===J,e0=Y.id==="cervantes"&&(T0||ar(b0,U0))?Uo([s.stucco.idx,s.painted.idx]):void 0,u0=1.85;s.stucco.obox(b0,U0,pt[0],pt[1],o0-Ot,.26,-.02,u0),s.painted.obox(b0,U0,pt[0],pt[1],o0-Ot+.02,.32,u0,u0+.06),s.painted.obox(b0,U0,pt[0],pt[1],o0-Ot,.2,u0+.06,u0+.12),e0==null||e0();const m0=[ot[0]+pt[0]*Ot+bt[0]*Y.front,ot[1]+pt[1]*Ot+bt[1]*Y.front],f0=[ot[0]+pt[0]*o0+bt[0]*Y.front,ot[1]+pt[1]*o0+bt[1]*Y.front];h.push({p:m0,q:f0,n:[-bt[0],-bt[1]],top:u0+.1})}Xt=null};for(let s0=0;s0<J;s0+=kt){const Ot=s0+kt/2,o0=ot[0]+pt[0]*Ot+bt[0]*(Y.hw+.06),x0=ot[1]+pt[1]*Ot+bt[1]*(Y.hw+.06);let b0=!Lt(o0,x0)&&!Qt(o0,x0);for(const D0 of $o)D0!==Y&&is(D0,o0,x0).d<D0.hw+.1&&(b0=!1);for(const D0 of xo)So(D0,o0,x0,.05)&&(b0=!1);o0>K0.x0&&o0<K0.x1&&x0>K0.z0&&x0<K0.z1&&(b0=!1);const U0=Y.id==="pool-link"||Y.id==="elena-north"&&Ot<_2+8.8,T0=Y.id==="cervantes"&&At>0&&Math.abs(w0(u,o0,x0)[0])<.72,e0=Y===T2||Y===X1&&(K+Ot>27.4||K+Ot<(At>0?18.6:10)),u0=Y.id==="cervantes"&&At<0&&Kt(o0,x0);(T0||U0||e0||u0)&&(b0=!1);const m0=Y.id==="cervantes"&&ar(o0,x0);b0&&!m0&&_t===null&&(_t=s0),(!b0||m0)&&Ft(s0);const f0=ot[0]+pt[0]*Ot+bt[0]*(Y.front+.15),l0=ot[1]+pt[1]*Ot+bt[1]*(Y.front+.15);let A0=!Lt(f0,l0)&&!Qt(f0,l0)&&!br(f0,l0,.3);for(const D0 of $o)D0!==Y&&is(D0,f0,l0).d<D0.front+.05&&(A0=!1);Math.hypot(f0+145.08,l0-52.69)<3.3&&(A0=!1),(e0||u0||U0||Y.id==="elena-north"&&At>0&&Ot>33||Y.id==="cervantes"&&At>0&&K+Ot>12.5)&&(A0=!1),A0&&Xt===null&&(Xt=s0),A0||a0(s0);const W0=(Y.hw+.15+Y.front)/2,lt=ot[0]+pt[0]*Ot+bt[0]*W0,Et=ot[1]+pt[1]*Ot+bt[1]*W0,[Bt,Ut]=w0($0,lt,Et);!(Bt>-.8&&Bt<4.2&&Ut<-.7&&Ut>-3)&&b0&&!Lt(lt,Et)&&!br(lt,Et,.1)&&Math.round(Ot/kt)%2===0&&i.push({x:lt,z:Et,nx:bt[0],nz:bt[1],width:Y.front-Y.hw-.2,lane:Y.id,s:K+Ot})}Ft(J),a0(J)}K+=J}}{const[Y,K]=rs.outline,tt=pt=>Y[0]+(pt-Y[1])*(K[0]-Y[0])/(K[1]-Y[1]),ot=K0.z1,gt=ot+.2,J=[[K0.x0,ot],[K0.x0,gt],[tt(gt),gt],[tt(ot),ot]];s.painted.horizontal(J,.5),J.forEach(([pt,At],bt)=>{const[kt,_t]=J[(bt+1)%J.length];s.painted.quad([pt,0,At],[kt,0,_t],[kt,.5,_t],[pt,.5,At])})}cf(s),z3(s),P3(t,e);const Nt=(Y,K,tt=!0,ot="")=>{if(!Y.vertexCount)return;const gt=new B0(Y.build(),K);gt.castShadow=tt,gt.receiveShadow=!0,gt.name=ot,t.add(gt)};Nt(U,P0({key:"elena-sill",surface:`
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
}`}),!0,"elena-whitewash"),Nt(mt,P0({key:"elena-pendant-glass",transparent:!0,physical:!0,params:{transparent:!0,depthWrite:!1,side:No},surface:`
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
  vec2 centre = axis*(${co.lantern.along}-uCoverB[0].x);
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
}`}),!1,"elena-pendant-glass"),Nt(n,C2(),!0,"eva-whitewash"),Nt(s.stucco,e.stucco,!0,"stucco"),Nt(s.painted,e.painted,!0,"painted"),Nt(s.glass,e.glass,!1,"glass"),Nt(s.timber,e.timber,!0,"timber"),Nt(s.timberDark,e.timberDark,!0,"timberDark"),Nt(s.ironG,e.ironGreen,!0,"ironG"),Nt(s.ironB,e.ironBlack,!0,"ironB"),Nt(s.terra,e.terracotta,!0,"terra"),Nt(s.eaveClay,e.pot,!0,"eave-course"),Nt(s.roof,e.roof,!0,"roof"),Nt(s.soffit,e.painted,!1,"soffit"),Nt(s.lantern,e.lanternPane,!1,"lantern"),Nt(s.pane,e.lanternPane,!1,"lantern-panes");{const Y=new Ua(.032,12,8);for(const K of a){const tt=new B0(Y,e.bulb);tt.position.set(K.x,K.y,K.z),tt.scale.set(1,1.35,1),t.add(tt)}}if(eo.length){const Y=new B0(Es(eo),e.ironBlack);Y.castShadow=!0,Y.receiveShadow=!0,Y.name="lantern-iron",t.add(Y)}if(ea.length){const Y=new B0(Es(ea),e.terracotta);Y.castShadow=!0,Y.receiveShadow=!0,Y.name="tile-mouths",t.add(Y)}Nt(o,e.junctionStone,!0,"elena-inserts"),Nt($,Pf(),!1,"elena-lion-border"),Nt(s.ceramic,e.ceramicBlue,!1,"ceramic"),Nt(s.awning,e.awning,!0,"awnings"),Nt(s.shutterG,e.timberGreen,!0,"shutters-green"),Nt(s.coir,e.coir,!1,"doormats"),Nt(s.hose,e.hose,!0,"hose"),Nt(s.rubber,e.rubber,!1,"rubber");for(const[Y,K]of p.entries()){const tt=new B0(K,Y<2?e.painted:e.stucco);tt.castShadow=!0,tt.receiveShadow=!0,t.add(tt)}return{group:t,masses:r,lanterns:c,climbers:h,beds:i,signs:m,bulbs:a}}function Wf(){return{stucco:bi(),stuccoWarm:bi(new S0(1,.97,.92),"stuccoWarm"),painted:Oh(),glass:Kh(),timber:b1(new S0(.3,.15,.07),"timber"),timberDark:b1(new S0(.16,.085,.045),"timberDark"),timberBench:b1(new S0(.11,.07,.045),"timberBench"),ironGreen:mr(new S0(.035,.085,.055),"ironGreen"),ironBlack:mr(new S0(.018,.018,.02),"ironBlack"),terracotta:Yh(),rubber:Xh(),roof:Zh(),leaves:Rc("leaves",.72),bracts:Rc("bracts",.6),fronds:Rc("fronds",.5),bark:K1(),palmBark:K1(new S0(.24,.19,.13),"palmbark"),pot:Qh(),ceramicBlue:J1(null,new S0(.55,.62,.78),"ceramicBlue"),ceramicWhite:J1(null,new S0(.8,.8,.76),"ceramicWhite"),coping:t3(),steel:n3(),poolTile:a3(),awning:Jh(),lantern:yi(7),lanternPane:c3(),bulb:yi(55),foliageCore:o3(),brass:e3(),lawnLime:P0({key:"elena-rim",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float grain = vnoise(wp*185.);
  float mottling = fbm2(wp.xz*13.+wp.y*5.);
  s.albedo = vec3(.89,.87,.83)*(.95+.05*mottling+.03*grain);
  s.rough=.91;
  s.height=.00075*grain+.0011*mottling;
  return s;
}`}),junctionStone:P0({key:"elena-aggregate",surface:j2+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  // IMG_2286/2355/2540. Only the three H3 nosings have this worn
  // edge. The two flush lids and E1 aggregate are separate below.
  float footprint = max(length(dFdx(wp)),length(dFdy(wp)));
  vec2 offset = wp.xz - vec2(${$0.ox},${$0.oz});
  vec2 axis = vec2(${$0.ax},${$0.az});
  float across = dot(offset,vec2(-axis.y,axis.x));
  float course = floor(wp.y*5.+.5);
  float station = course < 1.5 ? ${bo[0]} : (course < 2.5 ? ${bo[1]} : ${bo[2]});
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
}`}),lawn:P0({key:"elena-turf",uniforms:{uPoolPlan:{value:A2()}},surface:`
${I2}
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
}`}),cushion:Us(new S0(.72,.68,.6),"cushion"),lounger:Us(new S0(.75,.74,.72),"loungerframe"),lifeRing:Us(new S0(.75,.12,.06),"lifering"),lifeRingWhite:Us(new S0(.8,.8,.78),"liferingw"),soil:Us(new S0(.12,.08,.05),"soil"),timberGreen:b1(new S0(.035,.11,.06),"timberGreen"),coir:r3(),hose:Us(new S0(.03,.22,.06),"hose"),soilMound:i3()}}const Mr=.104,Ja=.287,J2=.066;function Cf(e,o,t){const{water:n,id:s}=o,a=new I0,c=new I0,h=new I0;h.horizontal(n,Rh);const i=n.map(([m,w],d)=>{const[r,f]=n[(d+n.length-1)%n.length],[l,b]=n[(d+1)%n.length],g=Math.hypot(b-f,l-r);return(x,v)=>[m+(b-f)*x/g,v,w-(l-r)*x/g]});let u=0;for(let m=0;m<n.length;m++){const w=(m+1)%n.length,d=i[m],r=i[w],f=u+Math.hypot(n[m][0]-n[w][0],n[m][1]-n[w][1]);c.quadUV(d(0,-.4),r(0,-.4),r(0,0),d(0,0),[u,-.4],[f,-.4],[f,0],[u,0]);const l=[[0,-.018],[-.032,-.012],[-.042,.006],[-.034,.023],[-.02,.03],[.06,.002],[.063,0]];for(let b=1;b<l.length;b++){const g=l[b-1],x=l[b];a.quadUV(d(...g),r(...g),r(...x),d(...x),[u,0],[f,0],[f,.03],[u,.03])}u=f}for(const[m,w,d]of[[c,t.poolTile,"mosaic"],[a,t.coping,"coping"],[h,s3(o),"water"]]){const r=new B0(m.build(),w);r.name=s+"-"+d,r.receiveShadow=!0,r.castShadow=d==="coping",e.add(r)}}function Lf(e,o){const t=new oo;t.name="pool-gardens";const n=[];for(const d of o)Cf(t,d,e);const s=[],a=(d,r=.022)=>{const f=new ba(d.map(l=>new et(...l)));s.push(new t1(f,d.length*7,r,10,!1))},c=(d,r)=>{s.push(new jo(.055,.07,.028,16).translate(d,.014,r))};function h(d,r,f){const[l,b]=f,g=r[0]-d[0],x=r[1]-d[1],v=Math.hypot(g,x);for(const M of[-1,1]){const[z,k]=M<0?d:r,p=l+g*M/2,y=b+x*M/2;c(z,k),a([[z,0,k],[z,.59,k],[(z+p)/2,.79,(k+y)/2],[p,.56,y],[p,-.96,y]]),n.push({x:z,z:k,r:.09})}for(const M of[-.12,-.44,-.76])s.push(new dn(v,.028,.1).rotateY(-Math.atan2(x,g)).translate(l,M,b))}for(const d of o)for(const r of d.ladders??[])h(...r);for(const{steps:d}of o){if(!d)continue;const{start:[r,f],forward:[l,b]}=d;for(const g of[-.35,.35]){const x=(M,z)=>[r+M*l-g*b,z,f+M*b+g*l],v=x(-.35,0);c(v[0],v[2]),a([v,x(-.35,.68),x(-.21,.86),x(.12,.8),x(.95,.39),x(1.11,.21),x(1.11,-.74)]),n.push({x:v[0],z:v[2],r:.08})}}for(const[d,r]of o.flatMap(f=>f.showers??[]))c(d,r),a([[d,0,r],[d,1.8,r],[d-.03,1.99,r],[d-.19,2.13,r],[d-.33,2.13,r],[d-.36,2.09,r]],.024),s.push(new jo(.031,.068,.046,20).translate(d-.36,2.07,r)),s.push(new jo(.027,.03,.07,16).rotateZ(Math.PI/2).translate(d-.041,1.04,r)),n.push({x:d,z:r,r:.07});const i=[],u=[];for(const[d,r]of o.flatMap(f=>f.covers??[]))i.push(new jo(.14,.14,.008,48).translate(d,.004,r)),u.push(new jo(.012,.012,.003,12).translate(d+.08,.009,r));for(const[d,r]of o.flatMap(f=>f.drains??[])){const f=new I0;f.box(d-.19,0,r-.19,d+.19,.006,r+.19),i.push(f.build()),u.push(new jo(.15,.15,.006,48).translate(d,.009,r));for(const l of[.054,.079,.104,.129])s.push(new Is(l,.004,6,48).rotateX(Math.PI/2).translate(d,.013,r));for(let l=0;l<4;l++)s.push(new dn(.27,.005,.008).rotateY(l*Math.PI/4).translate(d,.014,r));s.push(new jo(.042,.042,.01,24).translate(d,.015,r))}for(const[d,r]of[[i,e.coping],[u,e.ironBlack]]){if(!d.length)continue;const f=new B0(Es(d),r);f.receiveShadow=!0,t.add(f)}const m=[],w=[];for(const{centre:d,rings:r}of o)for(const[f,l]of r??[]){const b=Math.atan2(d[0]-f,d[1]-l);c(f,l),s.push(new jo(.025,.031,1.23,12).translate(f,.615,l));const g=x=>x.translate(0,0,Mr).rotateY(b).translate(f,.92,l);s.push(new dn(.042,.04,.21).rotateY(b).translate(f+.08*Math.sin(b),1.135,l+.08*Math.cos(b))),m.push(g(new Is(Ja,.064,14,56)));for(let x=0;x<4;x++)w.push(g(new Is(Ja,J2,14,6,.32).rotateZ(x*Math.PI/2-.16))),w.push(g(new Is(.351,.006,6,16,Math.PI/2).rotateZ(x*Math.PI/2)));n.push({x:f,z:l,r:.13})}for(const[d,r]of[[s,e.steel],[m,e.lifeRing],[w,e.lifeRingWhite]]){if(!d.length)continue;const f=new B0(Es(d),r);f.castShadow=f.receiveShadow=!0,t.add(f)}return{group:t,obstacles:n}}const Ff=(qs.rings??[]).map(([e,o])=>{const t=Math.atan2(qs.centre[0]-e,qs.centre[1]-o),n=Math.sin(t),s=Math.cos(t);return{x:e+Mr*n,z:o+Mr*s,ax:s,az:-n}});function Yi(e,o){const t=J2+.2;for(const n of Ff){const s=e-n.x,a=o-n.z;if(Math.max(Math.abs(s),Math.abs(a))>=Ja+t)continue;const c=Ne(s*n.ax+a*n.az,-Ja,Ja),h=s-c*n.ax,i=a-c*n.az,u=Math.hypot(h,i);if(u>=t)continue;if(u===0)return[e,o];const m=(t+1e-6)/u-1;return[e+h*m,o+i*m]}}function Nf(e){const{group:o,obstacles:t}=Lf(e,[qs,uc]),n=new I0,s=new I0;n.box(-.55,0,-.45,.55,.51,.45),n.box(-.575,.51,-.475,.575,.57,.475);for(const a of[-1,1]){const c=a*.265;s.box(c-.235,.048,.45,c+.235,.477,.454);for(let h=0;h<10;h++)n.box(c-.228,.062+.04*h,.454,c+.228,.09+.04*h,.472);s.box(c-.02,.38,.471,c+.02,.42,.485)}for(const[a,c]of[[n,e.painted],[s,e.ironBlack]]){const h=new B0(a.build(),c);h.position.set(-171.28,0,19.6),h.rotation.y=40.1*Math.PI/180,h.castShadow=h.receiveShadow=!0,o.add(h)}return t.push({x:-171.28,z:19.6,r:.72}),{group:o,obstacles:t}}const Bf=`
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
}`,Vf=`
layout(location = 1) out highp vec4 gNormal;
uniform vec3 uSunColor; uniform float uGain;
varying float vLit; varying float vFade;
void main(){
  vec2 c = gl_PointCoord - 0.5;
  float a = smoothstep(0.5, 0.1, length(c));
  if (vLit < 0.5 || a < 0.01) discard;
  gl_FragColor = vec4(uSunColor * uGain * a * vFade, 1.0);
  gNormal = vec4(0.0);
}`;function Uf(e){const o=new oo;o.name="motes";const t=[];for(const s of e){const a=new Float32Array(s.n*3),c=new Float32Array(s.n*4);for(let f=0;f<s.n;f++)c[f*4]=Math.random(),c[f*4+1]=Math.random(),c[f*4+2]=Math.random(),c[f*4+3]=Math.random();const h=new Fo;h.setAttribute("position",new Xr(a,3)),h.setAttribute("aSeed",new Xr(c,4));const i=s.a1-s.a0,u=s.c1-s.c0,m=new _r({vertexShader:Bf,fragmentShader:Vf,uniforms:{uTime:H0.uTime,uSunColor:H0.uSunColor,tShadow:{value:null},uShadowMat:{value:new Oe},uBoxMin:{value:new et(0,s.y0,0)},uBoxSize:{value:new et(i,s.y1-s.y0,u)},uPx:{value:800},uBias:{value:.001},uGain:{value:1.6}},blending:Nl,depthWrite:!1,transparent:!0}),w=new Bl(h,m);w.frustumCulled=!1;const[d,r]=nt(s.f,s.a0,s.c0);w.matrixAutoUpdate=!1,w.matrix.makeBasis(new et(s.f.ax,0,s.f.az),new et(0,1,0),new et(s.f.cx,0,s.f.cz)),w.matrix.setPosition(d,0,r),w.renderOrder=20,o.add(w),t.push(m)}return{group:o,bind:(s,a)=>{const c=s.shadow.map;for(const h of t)h.uniforms.tShadow.value=c?c.texture:null,h.uniforms.uShadowMat.value.copy(s.shadow.matrix),h.uniforms.uPx.value=a,h.uniforms.uBias.value=Math.abs(s.shadow.bias)*1.5+3e-4,h.visible=!!c}}}async function Hf(e,o,t){const n=new oo;n.name="world";const s=Wf(),a=()=>new Promise(D=>setTimeout(D,0));o(.05,"Laying the terracotta");const c=$h(f3(p3)),h=new B0(fd(N2),c);h.receiveShadow=!0,h.name="ground",n.add(h);{const D=new Fo,j=[[1,Ro,-C0,.12],[co.level.rampLength,Ro,.12,C0],[Ro,Ee.a1,-Ee.hw,Ee.hw],[Ze.a0,Ze.a1+.3,-1.7,Ze.hw]],W=[],C=[];for(const[F,V,U,$]of j){const H=W.length/3;for(const[ct,rt]of[[F,U],[V,U],[V,$],[F,$]]){const[yt,Tt]=nt(k0,ct,rt);W.push(yt,M0,Tt)}C.push(H,H+2,H+1,H,H+3,H+2)}if(D.setAttribute("position",new ye(W,3)),D.setAttribute("normal",new ye(W.map((F,V)=>V%3===1?1:0),3)),D.setAttribute("uv",new ye(new Array(W.length/3*2).fill(0),2)),D.setIndex(C),D.computeVertexNormals(),D.getAttribute("normal").getY(0)<0){for(let F=0;F<C.length;F+=3)[C[F+1],C[F+2]]=[C[F+2],C[F+1]];D.setIndex(C),D.computeVertexNormals()}const O=new B0(D,c);O.receiveShadow=!0,n.add(O)}await a();const i=new I0,u=(D,j,W,C,B,O,F=O)=>{const V=(U,$,H)=>{const[ct,rt]=nt(D,U,$);return[ct,H,rt]};i.quad(V(j,C,O),V(j,B,O),V(W,B,F),V(W,C,F))},m=-1.075;u($0,0,uo,m,.02,0,te);const[w,d]=nt($0,0,m),[r,f]=nt($0,uo,m),l=[-$0.cx,0,-$0.cz];i.tri(i.vertex([w,0,d],l,0,0),i.vertex([r,te,f],l,uo,te),i.vertex([r,0,f],l,uo,0)),bo.forEach((D,j)=>u($0,D,bo[j+1]??uo,.02,.78,te*(j+1)/bo.length)),n.add(ef(s,c)),n.add(ud(s)),n.add(dd(s,c)),n.add(vd(s,t.foliageDensity)),n.add(_d(s)),n.add(Ud(s)),u($0,uo,d2,-1.12,1.12,te);const b=(D,j=!1)=>{const W=F=>w0($0,...nt(Fe,F,D))[1],C=j?_o:(-1.12-W(0))/(W(1)-W(0)),[B,O]=nt(Fe,C,D);return[B,te+(j?.001:0),O]};i.quad(b(-ve),b(ve),b(ve,!0),b(-ve,!0)),u(Lo,0,ce.end,-.64,ce.across[0],0,.5),ce.risers.forEach((D,j)=>u(Lo,D+bs,ce.risers[j+1]??ce.end,ce.across[0],ce.across[1],.5*(j+1)/ce.risers.length)),n.add(of(s));const g=$o.find(D=>D.id==="miguel-inner");for(let D=1;D<g.pts.length;D++){const[j,W]=g.pts[D-1],[C,B]=g.pts[D],O=V0([j,W],[C-j,B-W]);u(O,-.07,Math.hypot(C-j,B-W)+.07,-1.15,1.15,te+5e-4*D)}const x=(D,j)=>{const[W,C]=nt(Te,-.35,D);if(j)return[W,te+.002,C];const O=(-1.5-w0($e,W,C)[1])/(Te.ax*$e.cx+Te.az*$e.cz);return[W+Te.ax*O,te,C+Te.az*O]};i.quad(x(-1.27,!0),x(1.27,!0),x(1.27,!1),x(-1.27,!1)),G2.draw(i);const v=new B0(i.build(),c);v.receiveShadow=!0,v.name="cervantes-upper-lane",n.add(v),o(.2,"Raising the walls");const M=Rf(s);M.signs.push(..._5),n.add(M.group),n.add(Kd(s)),n.add(h3(s,t.foliageDensity,!1)),await a(),o(.45,"Filling the pools");const z=Nf(s);n.add(z.group);const k=wf(s,M);n.add(k.group),await a();const p=[...z.obstacles,...k.obstacles],y=(D,j)=>{if(b3(D,j))return!1;const W=Ph(D,j);if(W!==void 0)return W;const[C,B]=w0(k0,D,j);if(C>=Ee.a1-.34&&C<=Ze.a1&&Math.abs(B)<Ze.hw)return!1;const O=C>Ro-.55?1.15:C0;let F=C>=-1.38&&C<Ee.a1-.34&&Math.abs(B)<O-.22;if(fr(C,B,.22)&&(F=!0),C>=0&&C<Ee.a1&&Math.abs(B)<C0&&!F)return!1;for(const mt of $o){const n0=is(mt,D,j);n0.d<=mt.hw-.05&&n0.s>=mt.walk[0]&&n0.s<=mt.walk[1]&&(F=!0)}if(!F)for(const mt of xo)So(mt,D,j,-.22)&&(F=!0);!F&&D>K0.x0+.25&&D<K0.x1&&j>K0.z0+.25&&j<K0.z1-.25&&(F=!0),!F&&D>-137.65&&D<-119.7&&j>85.8&&j<99.3&&(F=dr(D,j)||D>-137.58+Math.max(0,j-89.43)*.45&&D<-121&&j>86.3&&j<98),yd(D,j)&&(F=!0);const[V,U]=w0(d1,D,j);V>=-.56&&V<ws-.22&&Math.abs(U)<.31&&(F=!0);const[$,H]=w0(Lo,D,j);if($>=0&&$<ce.end&&(H<-.6||H>ce.across[1])&&Math.abs(H)<1.4||$>2.4&&$<3.7&&Math.abs(H)>.61&&Math.abs(H)<1.4||(F=b5(D,j)||wh(D,j)||ri(D,j)||(S5(D,j)??F),c5(D,j)||!F&&!s5(D,j))||j>89&&j<101&&D<-134&&D>-140&&(be(D,j,wr)||Yo(D,j,wr)<.22))return!1;const[ct,rt]=w0(Te,D,j);if(ct>Ao-1.39&&ct<Ao-.78&&Math.abs(rt)>.8&&Math.abs(rt)<1.8||ct>-.78&&ct<.1&&Math.abs(rt)>.63&&Math.abs(rt)<1.9)return!1;const[yt,Tt]=w0(Le,D,j);if(yt>-1&&yt<.4&&Math.abs(Tt)>.51&&Math.abs(Tt)<3.9)return!1;const[Wt,t0]=w0(Fe,D,j);if(Math.abs(Wt-_o+.15)<.36&&Math.abs(t0)>.9&&Math.abs(t0)<ve+.3||Wt>Oo-.48&&Wt<Oo+.15&&Math.abs(t0)>1.14&&Math.abs(t0)<1.94||Dh(D,j,.38)||Eh(D,j,.38)||Yi(D,j))return!1;for(const mt of p)if(Math.hypot(D-mt.x,j-mt.z)<mt.r+.2)return!1;return!0};o(.6,"Training the bougainvillea");const S=Mf(s,M,t.foliageDensity,(D,j,W)=>br(D,j,W),k.balls);n.add(S.group);const P=m3(S.group,s,t.foliageDensity);for(const D of S.obstacles)p.push(D);await a();const T=[];for(const D of M.lanterns.filter(j=>j.hanging)){const j=new Vl(16761993,1.3,6.5,2);j.position.set(D.x,D.y-.9,D.z),j.castShadow=!1,n.add(j),T.push(j)}const E=[];{const[D,j]=nt(k0,Ro/2,0);E.push([D,j,k0.ax,k0.az,Ro/2,C0,Cn,2.4]);const[W,C]=nt(Fe,(_o+Oo)/2,0),[B,O]=nt(Te,Ao/2,0);E.push([B,O,Te.ax,Te.az,Ao/2,1.27,Jo,1.5]),E.push([W,C,Fe.ax,Fe.az,(_o-Oo)/2,ve,Jo,2.2])}ga("covered passages",E.length,H0.uCoverA.value.length),E.forEach((D,j)=>{H0.uCoverA.value[j].set(D[0],D[1],D[2],D[3]),H0.uCoverB.value[j].set(D[4],D[5],D[6],D[7])});const A=E.map(D=>({cx:D[0],cz:D[1],ax:D[2],az:D[3],halfLen:D[4]+1.2,halfWidth:D[5]+.2,height:D[6]+.2,density:.2}));{const D=Ee.a0,j=Ze.a1,[W,C]=nt(k0,(D+j)/2,0);A.push({cx:W,cz:C,ax:k0.ax,az:k0.az,halfLen:(j-D)/2,halfWidth:Ee.hw+.2,height:3.6,density:.18})}ga("shaft air boxes",A.length,je.air);const _=(D,j)=>{for(const W of E){const C=D-W[0],B=j-W[1],O=C*W[2]+B*W[3],F=-C*W[3]+B*W[2];if(Math.abs(O)<W[4]&&Math.abs(F)<W[5]+.1)return Math.min(1,(W[4]-Math.abs(O))/2)}return 0},G=(D,j)=>{for(const B of L2.mats){const O=D-B.x,F=j-B.z,V=Math.cos(B.angle),U=Math.sin(B.angle);if(Math.abs(V*O+U*F)<B.along&&Math.abs(-U*O+V*F)<B.across)return"pebble"}const[W,C]=w0(k0,D,j);if(fr(W,C)&&Math.abs(C)>C0)return"tile";if(W>0&&W<1.65&&C>.12&&C<C0)return"rubber";for(const B of xo)if(So(B,D,j)&&B.kind===2)return"glaze";if(ri(D,j)&&v2(D,j)[0]>=.15)return"tile";if(dr(D,j)||j>85&&D>-139)return"deck";for(const B of $o)if(is(B,D,j).d<B.hw&&B.kind===2)return"glaze";return"tile"},q=Uf([{f:k0,a0:.2,a1:Ro,c0:-C0+.05,c1:C0-.05,y0:M0+.1,y1:Cn-.1,n:1400},{f:k0,a0:Ro,a1:Ze.a1,c0:-1.7,c1:Ze.hw,y0:M0+.1,y1:3.3,n:1600}]);n.add(q.group),e.add(n),o(1,"Ready");const R=[...S.emitters,{x:pr[0],z:pr[1],kind:"pool"},{x:ur[0],z:ur[1],kind:"pool"}];return{group:n,sections:P,mats:s,arch:M,walkable:y,slide:Yi,groundY:Br,surfaceAt:G,coverAt:_,airs:A,lights:T,emitters:R,motes:q}}const Of=2.1,Xi=3.8,$f=.75;class Yf{constructor(o){i0(this,"x",0);i0(this,"z",0);i0(this,"yaw",0);i0(this,"pitch",0);i0(this,"eye",1.62);i0(this,"y",0);i0(this,"vx",0);i0(this,"vz",0);i0(this,"phase",0);i0(this,"crouchT",0);i0(this,"yawVel",0);i0(this,"dip",0);i0(this,"lastGround",0);i0(this,"onStep",null);i0(this,"speed",0);this.env=o}teleport(o,t,n,s,a){this.x=o,this.z=t,this.yaw=n*Math.PI/180,this.pitch=s*Math.PI/180,this.vx=this.vz=0,this.lastGround=this.env.groundY(o,t),this.y=a!==void 0?a-this.eye:this.lastGround}update(o,t,n){var k,p,y;this.yaw+=t.lookDX,this.pitch=Math.max(-1.35,Math.min(1.35,this.pitch-t.lookDY)),this.yawVel=this.yawVel*.85+t.lookDX/Math.max(o,.001)*.15;const s=t.crouch?1:0;this.crouchT+=(s-this.crouchT)*Math.min(1,o*8);const a=t.crouch?$f:t.run?Xi:Of,c=Math.sin(this.yaw),h=-Math.cos(this.yaw),i=Math.cos(this.yaw),u=Math.sin(this.yaw);let m=c*t.move.y+i*t.move.x,w=h*t.move.y+u*t.move.x;const d=Math.hypot(m,w);d>1&&(m/=d,w/=d);const r=m*a,f=w*a,l=d>.01?7:9;this.vx+=(r-this.vx)*Math.min(1,o*l),this.vz+=(f-this.vz)*Math.min(1,o*l);const b=this.x,g=this.z,x=Math.max(1,Math.ceil(Math.hypot(this.vx,this.vz)*o/.08));for(let S=0;S<x;S++){const P=this.vx*o/x,T=this.vz*o/x,E=this.x+P,A=this.z+T;if(this.env.walkable(E,A)){this.x=E,this.z=A;continue}const _=(p=(k=this.env).slide)==null?void 0:p.call(k,E,A);_&&this.env.walkable(..._)?[this.x,this.z]=_:this.env.walkable(E,this.z)?(this.x=E,this.vz*=.5):this.env.walkable(this.x,A)?(this.z=A,this.vx*=.5):(this.vx*=.2,this.vz*=.2)}const v=Math.hypot(this.x-b,this.z-g);this.speed=o>0?v/o:0;const M=this.env.groundY(this.x,this.z);Math.abs(M-this.lastGround)>.05&&(this.dip=Math.min(.05,this.dip+.025)),this.lastGround=M,this.y+=(M-this.y)*Math.min(1,o*10),this.dip*=Math.exp(-o*7);const z=this.phase;this.phase+=v*(t.run?2.15:2.6),Math.floor(z/Math.PI)!==Math.floor(this.phase/Math.PI)&&this.speed>.3&&((y=this.onStep)==null||y.call(this,this.speed))}apply(o,t,n){const s=this.eye-(this.eye-1.05)*this.crouchT,a=t,c=Math.min(1,this.speed/Xi),h=Math.abs(Math.sin(this.phase))*(.022+.03*c)*a*Math.min(1,this.speed/.6),i=Math.sin(this.phase)*.012*a*Math.min(1,this.speed/.6),u=Math.sin(n*1.6)*.004*a,m=Math.cos(this.yaw),w=Math.sin(this.yaw);o.position.set(this.x+m*i,this.y+s+h+u-this.dip*a,this.z+w*i),o.rotation.order="YXZ";const d=Q0.clamp(-this.yawVel*.012,-.05,.05)*a+Math.sin(this.phase*.5)*.004*a*c;o.rotation.set(this.pitch+Math.sin(n*.9)*.002*a,-this.yaw,d)}}function Zi(e,o,t=!1){const n=Math.floor(e.sampleRate*o),s=e.createBuffer(2,n,e.sampleRate);for(let a=0;a<2;a++){const c=s.getChannelData(a);let h=0,i=0,u=0;for(let m=0;m<n;m++){const w=Math.random()*2-1;t?(h=.99765*h+w*.099,i=.963*i+w*.2965,u=.57*u+w*1.0526,c[m]=(h+i+u+w*.1848)*.18):c[m]=w}}return s}function Ki(e,o,t){const n=Math.floor(e.sampleRate*o),s=e.createBuffer(2,n,e.sampleRate);for(let a=0;a<2;a++){const c=s.getChannelData(a);for(let h=0;h<n;h++){const i=h/e.sampleRate;c[h]=(Math.random()*2-1)*Math.pow(1-i/o,3)*.5}for(const h of t){const i=Math.floor((h+a*.0031)*e.sampleRate);i<n&&(c[i]+=.6*(1-h/o))}}return s}class Xf{constructor(o){i0(this,"ctx",null);i0(this,"master");i0(this,"dry");i0(this,"wetIn");i0(this,"wetOut");i0(this,"passageSend");i0(this,"courtSend");i0(this,"noise");i0(this,"pink");i0(this,"cicadas",[]);i0(this,"pools");i0(this,"poolGain");i0(this,"poolPanner");i0(this,"outside");i0(this,"nextSong",0);i0(this,"nextVoice",0);i0(this,"birds");i0(this,"whistle");i0(this,"enabled",!0);this.pools=o.filter(t=>t.kind==="pool"),this.birds=o.filter(t=>t.kind==="cicada")}start(){if(!this.enabled)return;if(this.ctx){this.ctx.state!=="running"&&this.ctx.resume();return}const o=window.AudioContext||window.webkitAudioContext;if(!o)return;const t=new o;this.ctx=t,t.resume(),this.noise=Zi(t,3),this.pink=Zi(t,6,!0);const n=t.createBiquadFilter();n.type="highpass",n.frequency.value=36;const s=t.createDynamicsCompressor();s.threshold.value=-18,s.ratio.value=3,this.master=t.createGain(),this.master.gain.value=0,this.master.gain.setTargetAtTime(.9,t.currentTime,.18),this.master.connect(n).connect(s).connect(t.destination),this.dry=t.createGain(),this.dry.connect(this.master),this.outside=t.createGain(),this.outside.connect(this.dry),this.wetIn=t.createGain(),this.wetOut=t.createGain(),this.wetOut.gain.value=.5,this.wetOut.connect(this.master);const a=t.createConvolver();a.buffer=Ki(t,.75,[.009,.018,.027,.041,.055]);const c=t.createConvolver();c.buffer=Ki(t,1.3,[.03,.07]),this.passageSend=t.createGain(),this.courtSend=t.createGain(),this.passageSend.gain.value=0,this.courtSend.gain.value=.25,this.wetIn.connect(this.passageSend).connect(a).connect(this.wetOut),this.wetIn.connect(this.courtSend).connect(c).connect(this.wetOut),t.listener.positionY.value=1.6,this.beds()}setEnabled(o){o&&!this.enabled&&this.ctx&&(this.nextSong=this.ctx.currentTime+.6),this.enabled=o,this.ctx&&this.master.gain.setTargetAtTime(o?.9:0,this.ctx.currentTime,.1)}loop(o,t=1){const n=this.ctx.createBufferSource();return n.buffer=o,n.loop=!0,n.playbackRate.value=t,n.loopStart=Math.random()*.5,n.start(0,Math.random()*o.duration),n}panner(o,t,n,s=3,a=1.2){const c=this.ctx.createPanner();return c.panningModel="HRTF",c.distanceModel="inverse",c.refDistance=s,c.rolloffFactor=a,c.positionX.value=o,c.positionY.value=t,c.positionZ.value=n,c}beds(){const o=this.ctx;{const t=this.loop(this.pink,1),n=o.createBiquadFilter();n.type="bandpass",n.frequency.value=1400,n.Q.value=.4;const s=o.createGain();s.gain.value=.016;const a=o.createOscillator();a.frequency.value=.07;const c=o.createGain();c.gain.value=.009,a.connect(c).connect(s.gain),a.start(),t.connect(n).connect(s).connect(this.outside)}for(const[t,n,s]of[[-214,8.3,.67],[-75,11.8,.84]]){const a=o.createBiquadFilter();a.type="lowpass",a.frequency.value=750,a.Q.value=-3;const c=o.createGain();c.gain.value=.037;const h=o.createOscillator();h.frequency.value=1/n;const i=o.createGain();i.gain.value=.022,h.connect(i).connect(c.gain);const u=o.createGain();u.gain.value=420,h.connect(u).connect(a.frequency),h.start(),this.loop(this.pink,s).connect(a).connect(c).connect(this.panner(t,0,250,85,.35)).connect(this.outside)}this.trees(this.birds);{const t=this.loop(this.noise,.5),n=o.createBiquadFilter();n.type="bandpass",n.frequency.value=600,n.Q.value=3,this.poolGain=o.createGain(),this.poolGain.gain.value=0;const s=o.createOscillator();s.frequency.value=.6;const a=o.createGain();a.gain.value=300,s.connect(a).connect(n.frequency),s.start(),this.poolPanner=this.panner(0,0,0,4.5,1.1),t.connect(n).connect(this.poolGain).connect(this.poolPanner).connect(this.dry)}this.whistle=o.createPeriodicWave([0,0,0,0],[0,1,.085,.025]),this.nextSong=o.currentTime+.65}trees(o){const t=this.ctx,n=[];for(const s of o)n.every(a=>Math.hypot(a.x-s.x,a.z-s.z)>12)&&n.push(s);for(const s of n.slice(0,7)){const a=this.loop(this.noise,1),c=t.createBiquadFilter();c.type="bandpass",c.frequency.value=4200+Math.random()*2500,c.Q.value=6;const h=t.createGain();h.gain.value=0;const i=t.createOscillator();i.type="square",i.frequency.value=55+Math.random()*60;const u=t.createGain();u.gain.value=.5,i.connect(u).connect(h.gain),i.start();const m=t.createGain();m.gain.value=0;const w=this.panner(s.x,3.5,s.z,2.5,1.4);a.connect(c).connect(h).connect(m).connect(w),w.connect(this.dry),w.connect(this.wetIn),this.cicadas.push({g:m,p:w,x:s.x,z:s.z})}}add(o){const t=o.filter(n=>n.kind==="cicada");this.birds.push(...t),this.pools.push(...o.filter(n=>n.kind==="pool")),this.ctx&&this.trees(t)}song(o,t){const n=this.ctx,s=this.nextVoice;this.nextVoice=1-s;const a=this.birds.filter(w=>{const d=Math.hypot(o-w.x,t-w.z);return d>5&&d<17}),c=a[Math.floor(Math.random()*a.length)]??this.birds[0];if(!c){this.nextSong=1/0;return}const h=this.panner(c.x,4.4,c.z,8,.65);h.connect(this.outside);const i=.91+Math.random()*.18;let u=n.currentTime+.04;const m=(w,d,r,f,l)=>{const b=n.createOscillator();b.setPeriodicWave(this.whistle);const g=w*(.9+Math.random()*.2);b.frequency.setValueAtTime(d*i,u),b.frequency.exponentialRampToValueAtTime(r*i,u+g*.32),b.frequency.exponentialRampToValueAtTime(f*i,u+g*.86),b.frequency.exponentialRampToValueAtTime(f*i*.92,u+g);const x=n.createGain();x.gain.setValueAtTime(0,u);const v=l*(2+Math.random()*.5);x.gain.linearRampToValueAtTime(v,u+.012),x.gain.exponentialRampToValueAtTime(v*.65,u+g*.62),x.gain.linearRampToValueAtTime(0,u+g),b.connect(x).connect(h),b.start(u),b.stop(u+g),u+=g+.008+Math.random()*.014};if(!s)m(.19,1740,2310,2100,.021),m(.1,2040,1790,1590,.016),u+=.08+Math.random()*.12,m(.13,1470,1690,2590,.019),Math.random()<.7&&m(.15,2610,2490,1780,.014);else{m(.095,2980,3550,2460,.012),u+=.1;const w=3+Math.floor(Math.random()*4);for(let d=0;d<w;d++){const r=3420-d*95;m(.062,r,r*1.15,r*.75,.012-d*.001)}}this.nextSong=u+2.2+Math.random()*4.8}step(o,t,n){if(!this.ctx||!this.enabled)return;const s=this.ctx,a=s.currentTime,c=s.createBufferSource();c.buffer=this.noise;const h=s.createBiquadFilter(),i=s.createBiquadFilter(),u=s.createGain(),m=(n?.4:1)*(.5+Math.min(.5,t/5))*(.94+Math.random()*.12);let w=.06;switch(o){case"glaze":h.type="bandpass",h.frequency.value=3200,h.Q.value=1.5,w=.09;break;case"pebble":h.type="bandpass",h.frequency.value=2200,h.Q.value=.6,w=.12;break;case"rubber":h.type="lowpass",h.frequency.value=320,h.Q.value=.7,w=.08;break;case"deck":h.type="bandpass",h.frequency.value=1500,h.Q.value=1,w=.05;break;default:h.type="bandpass",h.frequency.value=2400,h.Q.value=1.1,w=.06}if(i.type="peaking",i.frequency.value=350,i.gain.value=8,u.gain.setValueAtTime(0,a),u.gain.linearRampToValueAtTime(.32*m,a+.004),u.gain.exponentialRampToValueAtTime(.001,a+w),c.playbackRate.value=.94+Math.random()*.12,c.connect(h).connect(i).connect(u),u.connect(this.dry),u.connect(this.wetIn),c.start(a,Math.random()*2,w+.02),o==="pebble")for(let d=1;d<3;d++){const r=s.createBufferSource();r.buffer=this.noise;const f=s.createGain();f.gain.setValueAtTime(0,a+d*.025),f.gain.linearRampToValueAtTime(.12*m,a+d*.025+.003),f.gain.exponentialRampToValueAtTime(.001,a+d*.025+.04),r.connect(h),r.connect(f).connect(this.dry),r.start(a+d*.025,Math.random()*2,.05)}}update(o,t,n,s,a,c){if(!this.ctx)return;const h=this.ctx,i=h.listener,u=h.currentTime;i.positionX&&(i.positionX.setTargetAtTime(o,u,.05),i.positionY.setTargetAtTime(t,u,.05),i.positionZ.setTargetAtTime(n,u,.05),i.forwardX.setTargetAtTime(Math.sin(s),u,.05),i.forwardY.value=0,i.forwardZ.setTargetAtTime(-Math.cos(s),u,.05),i.upX.value=0,i.upY.value=1,i.upZ.value=0),this.passageSend.gain.setTargetAtTime(.9*a,u,.3),this.courtSend.gain.setTargetAtTime(.25*(1-a),u,.3),this.cicadas.forEach((d,r)=>{const f=Math.max(0,Math.sin(c*(.09+r*.013)+r*2.1));d.g.gain.setTargetAtTime(.019*f*f*(1-.6*a),u,.5)});let m=1/0,w;for(const d of this.pools){const r=Math.hypot(o-d.x,n-d.z);r<m&&(m=r,w=d)}w&&(this.poolPanner.positionX.value=w.x,this.poolPanner.positionZ.value=w.z),this.poolGain.gain.setTargetAtTime(.08*Math.max(0,1-m/14),u,.4),this.outside.gain.setTargetAtTime(1-a*.59,u,.32),this.enabled&&u>=this.nextSong&&this.song(o,n)}}const Q2=V0([-100.46,74.56],[45.08,-26.42]),Yn=(e,o)=>nt(Q2,e,o),wu=(e,o)=>w0(Q2,e,o),Zf={x0:-125,x1:-46,z0:38,z1:154};function Ks(e,o,t,n,s,a,c){const[h,i]=Yn(n,s);return{id:e,label:o,photo:"IMG_"+t,x:h,z:i,yaw:a,pitch:c,fov:62,note:"Provisional · separate from pool, Jorge and Picasso"}}const tl=[Ks("E2","Eva · east lawn",2336,-11.96,0,59.6,-11),Ks("E2A","Eva · pool gate",2504,.045,0,239.6,-12),Ks("E2B","Eva · bench",2727,38.4,0,235,-20),Ks("E2C","Teodoro · inland",2493,0,40,329.6,-15),Ks("E2D","Eva · paving",2732,18.8,0,218,-45),Ks("E2E","Teodoro · gardens",2235,0,78,329.6,-12)],[_1,Ji]=e2.find(e=>e.id==="jorge").points,Kf=V0([_1[0],_1[1]],[Ji[0]-_1[0],Ji[1]-_1[1]]),Na=(e,o)=>nt(Kf,e,o),Jf={x0:-140,x1:-15,z0:100,z1:198};function Js(e,o,t,n,s,a,c,h){const[i,u]=Na(n,s);return{id:e,label:o,photo:"IMG_"+t,x:i,z:u,yaw:a,pitch:c,fov:62,note:h}}const el=[Js("J2","Jorge · bench",2182,117,0,240,-12,"Private thresholds opposite the bench"),Js("J2A","Jorge · west",2697,1,0,60,-8,"Flagstones and gateway"),Js("J2B","Teodoro · turn",2234,97,0,254,-19,"Drain and octagon branch"),Js("J2C","Guillermo · inland",2773,136.16,1.6,330,-14,"Squares into octagons"),Js("J2D","Guillermo · seaward",2823,136.16,-6,150,-16,"Return to the junction, truncated south of Jorge"),Js("J2E","Jorge · planter",2230,111,0,39,-32,"Reverse diagnostic of the first brick sill")],Qf=[{id:"L3",label:"South pool · Dalí ramp",photo:"IMG_2294",x:-120.92,z:216.71,yaw:58,pitch:-5},{id:"L3C",label:"Open court",photo:"IMG_2980",x:-107.1,z:208,yaw:58,pitch:-9},{id:"L3R",label:"Return to Dalí",photo:"IMG_2978",x:-94.2,z:200,yaw:238,pitch:-7},{id:"L3D",label:"Clover deck",photo:"IMG_3033",x:-91,z:197,yaw:17,pitch:-9},{id:"L3P",label:"Palm and sea",photo:"IMG_2188",x:-91,z:173,yaw:175,pitch:-6},{id:"L3S",label:"Lawn from Paseo",photo:"IMG_2349",x:-75.69,z:202.94,yaw:316,pitch:-3}].map(e=>({...e,fov:62,ev:.7,time:"midday",note:"Provisional south garden sightline"})),tu=[{id:"B3",label:"Barraka · approach",photo:"IMG_2616",x:30.45,z:99.8,yaw:132,pitch:-13,fov:62,ev:.85,note:"Estimated paving join to the green aisle"},{id:"B3A",label:"Barraka · planter",photo:"IMG_2346",x:32.3,z:102.56,yaw:92,pitch:-14,fov:62,ev:.85,note:"Two planted tiers with the cooking boat beyond"},{id:"B3B",label:"Beach · return",photo:"IMG_2615",x:45,z:117.25,yaw:315,pitch:-9,fov:62,ev:.85,note:"Reverse diagnostic from the sand beside the restaurant"},{id:"B3C",label:"Beach · sea",photo:"IMG_2347",x:41.7,z:113.51,yaw:139,pitch:-20,fov:62,ev:.85,note:"Estimated timber end and sea sightline"},{id:"B3D",label:"Barraka · frontage",photo:"IMG_2604",x:11,z:117.39,yaw:59,pitch:-5,fov:62,ev:.85,note:"Paseo, verge and awnings"}],eu={x0:-130,x1:49,z0:90,z1:245},ol=[{id:"P2",label:"Dalí · inside",photo:"IMG_2297",x:-120.7,z:230,yaw:229,pitch:-6,fov:62,note:"Closed pedestrian gate and mesh return"},{id:"P2A",label:"Dalí · apron",photo:"IMG_2297",x:-125.6,z:234.7,yaw:42,pitch:-10,fov:65,note:"Reverse of the parking view, outside the gate"},{id:"P2B",label:"Paseo · east",photo:"IMG_2350",x:-110.38,z:231.98,yaw:48,pitch:-7,fov:60,note:"Sandstone wall and timber edge toward Guillermo"},{id:"P2C",label:"Paseo · west",photo:"IMG_2352",x:-84.83,z:213.65,yaw:231,pitch:-8,fov:62,note:"Return to the Dalí apron"},{id:"P2D",label:"Guillermo · paseo",photo:"IMG_2766",x:-1.6,z:132.5,yaw:255,pitch:-8,fov:68,note:"Private gate and flush crossing"},{id:"P2E",label:"Guillermo · lawn",photo:"IMG_2602",x:-7.3,z:131.3,yaw:133,pitch:-4,fov:62,note:"Reverse view from inside the closed gate"},{id:"P2F",label:"Picasso · mouth",photo:"IMG_2613",x:28.7,z:97.4,yaw:314,pitch:-27,fov:62,note:"Grate at the lane handoff"},...tu,...Qf],ac=[{id:"X3A",label:"Cervantes → Car Park",photo:"IMG_2444",x:-88.5,z:19,yaw:59,pitch:-8,fov:62,time:"midday",note:"Approach from E1 s123 east along Cervantes across Calle de Picasso into the main car park"},{id:"X3B",label:"Cervantes east reverse",photo:"IMG_3202",x:-75.2,z:11,yaw:239,pitch:-10,fov:62,time:"midday",note:"Reverse from the car-park opening looking WSW back into Calle Cervantes"},{id:"X3C",label:"Car park north entrance",photo:"IMG_3131",x:-107.8,z:-61.9,yaw:258,pitch:-12,fov:62,time:"midday",note:"North entry barrier, bollard, asphalt apron, brick path and white plinth"},{id:"X3D",label:"Main car park island",photo:"IMG_3100",x:-42.5,z:22,yaw:312,pitch:-8,fov:62,time:"midday",note:"Looking NW from the bin store across the hedged palm & euphorbia island"},{id:"X3E",label:"South bays & garden",photo:"IMG_3098",x:-56,z:21.5,yaw:168,pitch:-12,fov:62,time:"midday",note:"Accessible bays, blue-white azulejo risers onto the terracotta plaza and formal garden"},{id:"X3F",label:"Bin store & hotel",photo:"IMG_3099",x:-48.5,z:20.8,yaw:94,pitch:-6,fov:62,time:"midday",note:"Car-park face of the bin store with overhanging bougainvillea and 4-storey hotel behind"},{id:"X3G",label:"Picasso long wall",photo:"IMG_3125",x:-36.2,z:15.3,yaw:326,pitch:-5,fov:62,time:"midday",note:"Calle Pintor Picasso looking NW along the long white wall and cypress hedge"},{id:"X3H",label:"Bin door & substation",photo:"IMG_3124",x:-25,z:32.5,yaw:308,pitch:-8,fov:62,time:"midday",note:"Service road looking NW past the kerbed footway, substation, recess wall and bin door"},{id:"X3I",label:"Service road to sea",photo:"IMG_3105",x:-31.5,z:26.5,yaw:145,pitch:-6,fov:62,time:"midday",note:"Looking SE down Calle Pintor Picasso past the hotel wing and utility row toward the tower"},{id:"X3J",label:"Picasso forecourt & tower",photo:"IMG_3118",x:4.5,z:70.5,yaw:315,pitch:-5,fov:62,time:"midday",note:"Forecourt looking NW at the white 3-slit tower, 90 MILES block and hotel wing"},{id:"X3K",label:"Beach lane mouth",photo:"IMG_2613",x:27.6,z:98.1,yaw:321,pitch:-11,fov:62,time:"midday",note:"Paseo handoff looking NNW across the drain grate, blue bollard (right), west footway and east eaves"},{id:"X3L",label:"E1–X3 paving seam",photo:"IMG_2444",x:-89.8,z:19.7,y:ft(-89.8,19.7)+.38,yaw:59,pitch:-24,fov:62,time:"midday",note:"Low oblique construction seam check across the E1 s123 paving and level handoff"}];function ou(e){if(!e)return null;const o=e.toUpperCase();return o==="X3"?ac[0]:ac.find(t=>t.id===o)??null}function Aa(e,o,t,n,s,a,c=a+.3){const h=V0(o,[n[0]-o[0],n[1]-o[1]]);return{a:e,b:t,frame:h,strip:a,mouth:c,length:w0(h,...n)[0],cross:w0(h,...s)[0]}}const nl=[Aa("elena",Yn(-24.5,0),"eva",Yn(-13,0),Yn(-16.9,0),.5),Aa("elena",Yn(56,0),"eva",Yn(47,0),Yn(51.4,0),.36),Aa("eva",Yn(0,76),"jorge",Na(93.415,-2),[-60.1,142.8],.34),Aa("jorge",Na(39,0),"coast",Na(39,6),Na(39,2.4),4),Aa("elena",[23.7,90.4],"coast",[31.5,99.8],[28.5,96.2],1,3)],Qi=.7,nu=.4;function su(e,o,t){return nl.some(n=>{if(e!==n.a&&e!==n.b)return!1;const[s,a]=w0(n.frame,o,t);return Math.abs(a)>n.strip?!1:e===n.a?s>=0&&s<=n.cross+Qi:s>=n.cross-Qi&&s<=n.length})}function au(e,o,t){for(const n of nl){if(e!==n.a&&e!==n.b)continue;const[s,a]=w0(n.frame,o,t);if(s<0||s>n.length||Math.abs(a)>n.mouth)continue;const c=e===n.a?1:-1;if((s-n.cross)*c<nu)continue;const h=Math.max(-n.strip+.05,Math.min(n.strip-.05,a));return{to:c>0?n.b:n.a,spot:nt(n.frame,s,h),back:nt(n.frame,n.cross-c*.8,h)}}return null}const[G1,T1]=xl.points,E1=V0([(G1[0]+T1[0])/2,(G1[1]+T1[1])/2],[T1[1]-G1[1],G1[0]-T1[0]]);function cu(e,o,t,n){if(e!=="coast")return null;const[s,a]=w0(E1,o,t),c=Math.sin(n)*E1.ax-Math.cos(n)*E1.az;return Math.abs(s)>.75||Math.abs(a)>.6||c*-Math.sign(s)<.6?null:nt(E1,-Math.sign(s)*1.1,0)}const fe=e=>document.getElementById(e);function _a(e,o){fe("loader-bar").style.width=Math.round(e*100)+"%",fe("loader-text").textContent=o}function kr(e){const o=fe("fatal");o.hidden=!1,o.innerHTML="<div><h2>The pilot cannot start</h2><p>"+e+"</p></div>",fe("loader").hidden=!0}const ru=()=>new Promise(e=>requestAnimationFrame(()=>e()));function iu(e,o){if(So(xo[1],e,o)||So(xo[2],e,o))return"Calle Elena · covered walkway";if(So(xo[3],e,o))return"Calle Miguel · covered passage";if(e>-139&&e<-118&&o>85.2)return"Middle pool";if(e>K0.x0&&e<K0.x1&&o>K0.z0&&o<K0.z1)return"North pool";if(e>2&&o>68)return"Picasso beach lane · provisional";if(be(e,o,ua)||be(e,o,pa))return"Main car park · provisional";if(e>-92&&e1(e,o)[1]>.2)return"Calle Pintor Picasso · provisional";if(e>-88&&o>-65&&o<52)return"Calle de Picasso · provisional";let t="",n=9;for(const s of $o){const a=is(s,e,o).d;a<n&&(n=a,t=s.name)}return t}const Zo={elena:{views:[...jr,...ac],name:"Calle Elena",restart:"Back at the walkway steps"},eva:{views:tl,bounds:Zf,name:"Eva and Teodoro",place:"Eva · Teodoro · provisional",restart:"Back at the Eva lawn"},jorge:{views:el,bounds:Jf,name:"Calle Jorge",place:"Jorge · provisional",restart:"Back at the Jorge bench"},coast:{views:ol,bounds:eu,name:"the Paseo",place:"Paseo · provisional",restart:"Back at the Dalí gate"}};async function lu(){var W0;bl(),Kl();const e=C5(),o=(W0=e.cam)==null?void 0:W0.toUpperCase();let t=["eva","jorge","coast"].find(lt=>Zo[lt].views.some(Et=>Et.id===o))??"elena";const n=()=>Zo[t].views[0];v3();{const lt=new URLSearchParams(location.search);lt.get("el")&&(ra.el=Number(lt.get("el"))),lt.get("az")&&(ra.az=Number(lt.get("az")))}Sa&&document.body.classList.add("touch"),e.hud||document.body.classList.add("nohud");const s=fe("view"),a=new ki(e.time?{time:e.time}:{});e.quality?a.value.quality=e.quality:Sa&&!localStorage.getItem("villacana-pilot-settings-v2")&&(a.value.quality=ki.defaultQuality(!0)),(e.cam||!e.hud)&&(a.value.flashlight=!1);let c;try{c=new ah(s,()=>a.value)}catch(lt){kr("WebGL 2 is required. "+lt.message);return}if(!c.caps.webgl2||!c.caps.halfFloat){kr("This browser lacks WebGL 2 with half-float render targets.");return}c.debug=e.debug;const h=c.renderer,i=new Ar,u=new Ul(62,16/9,.05,400);i.add(u),_a(.05,"Lighting the sky");const m=new fh(h);i.add(m.dome);const w=new Hl(16777215,1);w.castShadow=!0,i.add(w,w.target),c.sun=w;const d=new Ol(16773596,0,22,.42,.55,1.6);d.position.set(.12,-.18,0),d.target.position.set(0,-.3,-4),u.add(d,d.target);let r=n().shafts??1,f=n().warm??0,l=0;c.viewEV=n().ev??0;let b=li(a.value.time);const g=()=>Zo[t].bounds??[void 0,r5,i5][l],x=()=>{g3(w,b.dir,ts[a.value.quality].shadowSize,g()),h.shadowMap.needsUpdate=!0},v=()=>l>0&&a.value.time==="golden"?.85:f,M=()=>{H0.uSkyWarm.value=v(),b=li(a.value.time),w.color.copy(b.colour),w.intensity=H0.uSunIntensity.value,c.sunColor.copy(b.colour).multiplyScalar(H0.uSunIntensity.value/7),c.shaftGain=(a.value.time==="golden"?3.45:1)*r,c.flare=a.value.time==="midday"?.5:1,x(),m.refreshEnvironment(i);const lt=Math.max(.1,Math.sin(b.sun.elevation*Math.PI/180)),Et=H0.uSunIntensity.value*Math.pow(lt,.6)*.42*(1+.9*H0.uSkyWarm.value);H0.uGroundBounce.value.setRGB(b.colour.r*.4*Et,b.colour.g*.26*Et,b.colour.b*.17*Et)},z=ts[a.value.quality];c.setQuality(z);const k=()=>Math.min(window.devicePixelRatio||1,2),p=()=>e.w&&e.h?[e.w,e.h]:[window.innerWidth,window.innerHeight],y=()=>{const[lt,Et]=p();c.fit(lt,Et,e.w?1:k()),u.aspect=lt/Et,u.fov=lt<Et?78:62,u.updateProjectionMatrix()};y(),M(),_a(.15,"Building "+Zo[t].name),await ru();const P={elena:async()=>{var Ut;const lt=w3().catch(Jt=>(console.warn("Miguel banana unavailable",Jt),null)),Et=await Hf(i,(Jt,D0)=>_a(.15+.7*Jt,D0),ts[a.value.quality]),Bt=await lt;return Bt&&((Ut=Et.group.getObjectByName("W1"))==null||Ut.add(Bt)),Et},eva:async()=>(await yc(async()=>{const{buildEva:lt}=await import("./index-wZDfkGt3.js");return{buildEva:lt}},__vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14]),import.meta.url)).buildEva(i),jorge:async()=>(await yc(async()=>{const{buildJorge:lt}=await import("./index-CPjpeDpc.js");return{buildJorge:lt}},__vite__mapDeps([15,1,2,4,5,8,9,6,7,10,11,12,13,14]),import.meta.url)).buildJorge(i),coast:async()=>(await yc(async()=>{const{buildCoast:lt}=await import("./index-CHQsEml9.js");return{buildCoast:lt}},__vite__mapDeps([16,1,2,8,4,5,9,17,7,10,11,12,18,6,13,14]),import.meta.url)).buildCoast(i)},T={},E=async lt=>{const Et=T[lt];if(Et)return Et;const Bt=await P[lt](),Ut=Bt.walkable;return Bt.walkable=(Jt,D0)=>Ut(Jt,D0)||su(lt,Jt,D0),T[lt]=Bt};let A=await E(t);c.setAirBoxes(A.airs),h.shadowMap.needsUpdate=!0;const _=new Yf({walkable:(lt,Et)=>A.walkable(lt,Et),groundY:(lt,Et)=>A.groundY(lt,Et),slide:(lt,Et)=>{var Bt;return(Bt=A.slide)==null?void 0:Bt.call(A,lt,Et)}});function G(lt=!1){var Jt;const Et=t==="elena"&&(l>0?_.x>-103||_.z<-15:_.x>-95||_.z<-25),Bt=l===2?_.z>22&&_.x>-48:_.z>28&&_.x>-42,Ut=Et?Bt?2:1:0;Ut!==l&&(l=Ut,H0.uSkyWarm.value!==v()?M():x()),(Jt=A.sections)!=null&&Jt.update(_.x,_.z,lt)&&(h.shadowMap.needsUpdate=!0)}const q=new Xf(A.emitters);q.setEnabled(a.value.sound);let R=Zo[t].bounds?Zo[t].views.find(lt=>lt.id===o):W5(e.cam)??ou(e.cam)??null;const D=(lt,Et=!0)=>{_.teleport(lt.x,lt.z,lt.yaw,lt.pitch,lt.y),G(!0);const Bt=lt.time??"golden";Et&&(c.viewEV=lt.ev??0);const Ut=lt.sunEl??NaN,Jt=lt.sunAz??NaN;Et&&(f=lt.warm??0);const D0=Et?v():H0.uSkyWarm.value,pe=!(Object.is(ns.el,Ut)&&Object.is(ns.az,Jt))||D0!==H0.uSkyWarm.value;if(H0.uSkyWarm.value=D0,Et&&(r=lt.shafts??1,c.shaftGain=(a.value.time==="golden"?3.45:1)*r,ns.el=Ut,ns.az=Jt),Et&&(!e.time&&a.value.time!==Bt||pe)){e.time||(a.value.time=Bt),M();const ee=document.getElementById("s-time");ee&&(ee.value=Bt)}if(c.glareWorld=null,c.glareAmt=0,Et&&lt.glare){_.apply(u,0,0),u.updateMatrixWorld();const j0=new et(lt.glare[0]*2-1,lt.glare[1]*2-1,.5).unproject(u).sub(u.position).normalize();c.glareWorld=u.position.clone().addScaledVector(j0,11),c.glareAmt=lt.glare[2]}const ke=fe("compare");ke.src="photos-ref/"+lt.photo+".jpg"};D(R??n(),!!R);const j=Jl(location.search),W=!!j&&A.walkable(j[0],j[1]);W&&(_.teleport(...j),c.glareWorld=null,c.glareAmt=0,G(!0));for(const lt of document.querySelectorAll(".to-base")){const Et=()=>{lt.href=Kr(_,(R==null?void 0:R.id)??null)};for(const Bt of["pointerdown","contextmenu","focus","click"])lt.addEventListener(Bt,Et)}_.apply(u,0,0),_a(.92,"Compiling shaders"),await h.compileAsync(i,u),_a(1,"Ready"),fe("loader").hidden=!0;let C=e.autostart||!e.hud?"play":"title",O=!!R&&(!e.hud||e.autostart)&&!e.hud;const F=new Set,V={move:new De,run:!1,crouch:!1,lookDX:0,lookDY:0};let U=!1,$=!1;const H={id:-1,x:0,y:0,cx:0,cy:0},ct={id:-1,x:0,y:0};let rt=!1,yt=0,Tt=0;const Wt=.0022,t0=fe("hud"),mt=fe("panel"),n0=fe("title"),h0=lt=>{const Et=fe("toast");Et.textContent=lt,Et.classList.add("show"),clearTimeout(h0.h),h0.h=window.setTimeout(()=>Et.classList.remove("show"),1800)};let jt;const Mt=lt=>{C=lt,jt==null||jt.setEnabled(lt==="play"&&e.hud),n0.hidden=lt!=="title",t0.hidden=lt==="title"||!e.hud,mt.hidden=lt!=="pause",lt!=="play"&&document.pointerLockElement&&document.exitPointerLock()};Mt(C),j&&!W&&h0("You can't stand at that spot in Afterlight yet");const d0=()=>{C==="play"&&a.value.sound&&q.start()};window.addEventListener("click",d0),window.addEventListener("pointerdown",d0),window.addEventListener("touchend",d0,{passive:!0});const Kt=()=>{if(!(Sa||!e.hud))try{const lt=s.requestPointerLock();lt&&typeof lt.catch=="function"&&lt.catch(()=>{})}catch{}};fe("explore").addEventListener("click",()=>{O=!1,Mt("play"),Kt()});const Lt=()=>Mt("pause");fe("title-gear").addEventListener("click",Lt),fe("btn-pause").addEventListener("click",Lt),fe("panel-close").addEventListener("click",()=>Mt(n0.hidden||C!=="title"?"play":"title")),fe("btn-resume").addEventListener("click",()=>{Mt("play"),Kt()}),fe("btn-restart").addEventListener("click",()=>{D(n()),Mt("play"),Kt(),h0(Zo[t].restart)}),document.addEventListener("pointerlockchange",()=>{!document.pointerLockElement&&C==="play"&&!Sa&&!(jt!=null&&jt.isBusy())&&Mt("pause")}),s.addEventListener("click",()=>{C==="play"&&!document.pointerLockElement&&Kt()}),window.addEventListener("keydown",lt=>{var Et,Bt;jt!=null&&jt.isBusy()||(lt.repeat||d0(),F.add(lt.code),lt.code==="Escape"&&(C==="pause"?(Mt("play"),Kt()):C==="play"&&Mt("pause")),C==="play"&&(lt.code==="KeyF"&&!lt.shiftKey&&(a.set("flashlight",!a.value.flashlight),h0(a.value.flashlight?"Torch on":"Torch off")),lt.code==="KeyF"&&lt.shiftKey&&((Bt=(Et=document.documentElement).requestFullscreen)==null||Bt.call(Et)),lt.code==="KeyG"&&(a.set("bounce",!a.value.bounce),h0(a.value.bounce?"Bounced light on":"Bounced light off")),lt.code==="KeyC"&&(U=!U),lt.code==="KeyP"&&kt()))}),window.addEventListener("keyup",lt=>F.delete(lt.code)),window.addEventListener("blur",()=>F.clear()),document.addEventListener("mousemove",lt=>{C==="play"&&(document.pointerLockElement===s?(V.lookDX+=lt.movementX*Wt,V.lookDY+=lt.movementY*Wt):rt&&(V.lookDX+=(lt.clientX-yt)*Wt*1.4,V.lookDY+=(lt.clientY-Tt)*Wt*1.4,yt=lt.clientX,Tt=lt.clientY))}),s.addEventListener("mousedown",lt=>{rt=!0,yt=lt.clientX,Tt=lt.clientY}),window.addEventListener("mouseup",()=>rt=!1);const Qt=fe("stick"),Nt=Qt.querySelector("i");Qt.addEventListener("touchstart",lt=>{const Et=lt.changedTouches[0],Bt=Qt.getBoundingClientRect();H.id=Et.identifier,H.cx=Bt.left+Bt.width/2,H.cy=Bt.top+Bt.height/2,H.x=(Et.clientX-H.cx)/(Bt.width/2),H.y=(Et.clientY-H.cy)/(Bt.height/2),lt.preventDefault()},{passive:!1});const Y=lt=>{for(const Et of Array.from(lt.changedTouches))if(Et.identifier===H.id){const Bt=Qt.getBoundingClientRect();let Ut=(Et.clientX-H.cx)/(Bt.width/2),Jt=(Et.clientY-H.cy)/(Bt.height/2);const D0=Math.hypot(Ut,Jt);D0>1&&(Ut/=D0,Jt/=D0),H.x=Ut,H.y=Jt,Nt.style.transform="translate("+Ut*34+"px,"+Jt*34+"px)"}else Et.identifier===ct.id&&(V.lookDX+=(Et.clientX-ct.x)*.0048,V.lookDY+=(Et.clientY-ct.y)*.0048,ct.x=Et.clientX,ct.y=Et.clientY);lt.preventDefault()},K=lt=>{for(const Et of Array.from(lt.changedTouches))Et.identifier===H.id&&(H.id=-1,H.x=H.y=0,Nt.style.transform=""),Et.identifier===ct.id&&(ct.id=-1)};s.addEventListener("touchstart",lt=>{if(C!=="play")return;const Et=lt.changedTouches[0];ct.id<0&&(ct.id=Et.identifier,ct.x=Et.clientX,ct.y=Et.clientY),lt.preventDefault()},{passive:!1}),window.addEventListener("touchmove",Y,{passive:!1}),window.addEventListener("touchend",K),window.addEventListener("touchcancel",K),fe("btn-crouch").addEventListener("click",()=>U=!U),fe("btn-run").addEventListener("click",()=>{$=!$,fe("btn-run").classList.toggle("on",$)}),fe("btn-torch").addEventListener("click",()=>a.set("flashlight",!a.value.flashlight));const tt=[["exposure",lt=>(lt>=0?"+":"")+lt.toFixed(1)+" EV"],["bodycam",lt=>Math.round(lt*100)+"%"],["motion",lt=>Math.round(lt*100)+"%"],["sharpness",lt=>Math.round(lt*100)+"%"]];for(const[lt,Et]of tt){const Bt=fe("s-"+lt),Ut=fe("o-"+lt);Bt.value=String(a.value[lt]),Ut.textContent=Et(Number(Bt.value)),Bt.addEventListener("input",()=>{a.set(lt,Number(Bt.value)),Ut.textContent=Et(Number(Bt.value))})}const ot=fe("s-quality"),gt=()=>ot.querySelectorAll("button").forEach(lt=>lt.classList.toggle("on",lt.dataset.q===a.value.quality));gt(),ot.querySelectorAll("button").forEach(lt=>lt.addEventListener("click",()=>{const Et=lt.dataset.q;a.set("quality",Et),c.setQuality(ts[Et]),y(),M(),gt(),h0(ts[Et].label)}));const J=fe("s-time");J.value=a.value.time,J.addEventListener("change",()=>{a.set("time",J.value),M()});const pt=[["t-bounce","bounce"],["t-shafts","shafts"],["t-reflections","reflections"],["t-flashlight","flashlight"],["t-sound","sound"],["t-grain","grain"]];for(const[lt,Et]of pt){const Bt=fe(lt);Bt.checked=!!a.value[Et],Bt.addEventListener("change",()=>a.set(Et,Bt.checked))}a.on((lt,Et)=>{for(const[Bt,Ut]of pt)Ut===Et&&(fe(Bt).checked=!!lt[Ut]);Et==="sound"&&(q.setEnabled(lt.sound),lt.sound&&q.start())});const At=fe("photo-views");for(const lt of[...jr,...ac,...ol,...el,...tl]){const Et=document.createElement("button");Et.innerHTML="<b>"+lt.id+"</b>"+lt.label,Et.title=lt.note+" ("+lt.photo+")",Et.addEventListener("click",()=>{Mt("play"),Kt();const Bt=Object.keys(Zo).find(Ut=>Zo[Ut].views.includes(lt));Bt===t?D(lt):Ot(Bt,()=>D(lt))}),At.appendChild(Et)}const bt=fe("t-compare");bt.addEventListener("change",()=>fe("compare").hidden=!bt.checked);const kt=()=>{c.render(i,u,{time:performance.now()/1e3,dt:1/60});const lt=s.toDataURL("image/jpeg",.92),Et=document.createElement("a"),Bt=new Date,Ut=Jt=>String(Jt).padStart(2,"0");Et.download="villacana-"+Bt.getFullYear()+"-"+Ut(Bt.getMonth()+1)+"-"+Ut(Bt.getDate())+"T"+Ut(Bt.getHours())+"-"+Ut(Bt.getMinutes())+"-"+Ut(Bt.getSeconds())+".jpg",Et.href=lt,Et.click(),h0("Still saved")};fe("btn-save").addEventListener("click",kt),e.hud&&(jt=Xl({source:"afterlight",scene:i,camera:u,canvas:s,ignoreObject:m.dome,standing:()=>({position:[_.x,_.y,_.z],view:"first"}),links:()=>({openUrl:new URL(Ql(_,(R==null?void 0:R.id)??null),location.href).href,inspectUrl:new URL(Kr(_,(R==null?void 0:R.id)??null),location.href).href}),resetInput:()=>{F.clear(),rt=!1,H.id=ct.id=-1,H.x=H.y=0},draw:()=>c.render(i,u,{time:performance.now()/1e3,dt:1/60}),onBusyChange:lt=>{lt&&document.pointerLockElement&&document.exitPointerLock()}}),jt.setEnabled(C==="play")),window.addEventListener("resize",y);const _t=fe("veil");let Xt=!1,Ft=0;const a0=lt=>new Promise(Et=>setTimeout(Et,lt)),s0=async(lt,Et)=>{if(!Xt){Xt=!0,Ft=performance.now(),_t.textContent=lt,_t.classList.add("on");try{await a0(200),await Et()}finally{Xt=!1,_t.classList.remove("on")}}},Ot=(lt,Et,Bt)=>s0(T[lt]?"":"Opening "+Zo[lt].name,async()=>{let Ut;try{const Jt=!T[lt];Ut=await E(lt),Jt&&q.add(Ut.emitters)}catch(Jt){console.warn("Could not open "+lt,Jt),Bt==null||Bt(),h0("Could not open "+Zo[lt].name+". Check your connection");return}i.remove(A.group),i.add(Ut.group),A=Ut,t=lt,R=n(),l=0,c.glareWorld=null,c.glareAmt=0,c.setAirBoxes(A.airs),M(),Et(),G(!0),_.apply(u,0,0),await h.compileAsync(i,u),h.shadowMap.needsUpdate=!0}),o0=(lt,Et)=>_.teleport(lt,Et,_.yaw*180/Math.PI,_.pitch*180/Math.PI),x0=()=>{if(Xt)return;const lt=au(t,_.x,_.z);if(lt){Ot(lt.to,()=>o0(...lt.spot),()=>o0(...lt.back));return}const Et=cu(t,_.x,_.z,_.yaw);Et&&s0("",()=>o0(...Et))};let b0=performance.now(),U0=0,T0=0,e0=0,u0=0,m0="",f0=0;const l0={camera:u,pipeline:c,scene:i,store:a,player:_,frames:0,fps:0,openPanel:Lt,goHero:D,get world(){return A},get region(){return t},get moving(){return Xt},builds:()=>T};window.__pilot=l0;const A0=lt=>{const Et=Math.min(.1,(lt-b0)/1e3);if(b0=lt,Xt&&_t.classList.contains("on")&&lt-Ft>200){requestAnimationFrame(A0);return}const Bt=lt/1e3;H0.uTime.value=Bt;const Ut=a.value;if(H0.uBounce.value+=((Ut.bounce?1:0)-H0.uBounce.value)*Math.min(1,Et*6),d.intensity=Ut.flashlight?14:0,Xt)_.speed=0;else if(C==="play"&&!O){const Jt=D0=>F.has(D0)?1:0;V.move.set(Jt("KeyD")-Jt("KeyA")+H.x,Jt("KeyW")+Jt("ArrowUp")-Jt("KeyS")-Jt("ArrowDown")-H.y),V.lookDX+=(Jt("ArrowRight")-Jt("ArrowLeft"))*Et*1.8,V.run=F.has("ShiftLeft")||F.has("ShiftRight")||$||Math.hypot(H.x,H.y)>.95,V.crouch=U,_.update(Et,V,Ut.motion),x0()}else C==="title"&&(V.lookDX=Math.sin(Bt*.15)*6e-4,V.lookDY=0,V.move.set(0,0),_.update(Et,V,Ut.motion));if(V.lookDX=0,V.lookDY=0,_.apply(u,O?0:Ut.motion,Bt),G(),m.follow(u),q.update(u.position.x,u.position.y,u.position.z,_.yaw,A.coverAt(_.x,_.z),Bt),C==="play"&&e.hud){const Jt=Zo[t].place??iu(_.x,_.z);Jt!==m0&&(m0=Jt,f0=Bt,fe("place").textContent=Jt),fe("place").style.opacity=Bt-f0<3.5?"1":"0"}A.motes.group.visible=Ut.shafts,A.motes.bind(w,c.height/(2*Math.tan(u.fov*Math.PI/360))),c.render(i,u,{time:Bt,dt:Et}),U0++,u0++,e0+=Et,e0>1&&(T0=u0/e0,u0=0,e0=0),l0.frames=U0,l0.fps=Math.round(T0),requestAnimationFrame(A0)};_.onStep=lt=>q.step(A.surfaceAt(_.x,_.z),lt,V.crouch),requestAnimationFrame(A0)}lu().catch(e=>kr(String(e&&e.message?e.message:e)));export{I0 as M,Q2 as a,Uf as b,Kf as c,Na as d,S2 as e,Lf as f,Wf as g,be as h,Yo as i,wu as l,v0 as m,fc as p,qt as r,w0 as t,ue as x};
