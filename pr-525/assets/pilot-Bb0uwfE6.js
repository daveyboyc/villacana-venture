const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./index-DDIGtLV1.js","./materials-kKDq1IPd.js","./asset-DmZE65Zp.js","./RoundedBoxGeometry-lYBnPwx8.js","./play-notes-store-CnoQcDoN.js","./geom-nXPzhRTs.js","./materials-CfVe-xfN.js","./slice-buildings-BUsVzi-U.js","./main-pool-lawn-hPgnsPnr.js","./silvia-paving-B8xfDYmx.js","./notes-tool-T3i8wImb.js","./notes-tool-9mmj261b.css","./catalog-D3T-g-q0.js","./modulepreload-polyfill-B5Qt9EMX.js","./site-links-BFOZq_-j.js","./index-Bi6ftmRR.js","./index-ChsBxlnA.js","./ground_plan_main_pool-C1N8cdDI.js","./dali_car_park_details-CTq0PhXH.js"])))=>i.map(i=>d[i]);
var fl=Object.defineProperty;var ul=(e,o,t)=>o in e?fl(e,o,{enumerable:!0,configurable:!0,writable:!0,value:t}):e[o]=t;var i0=(e,o,t)=>ul(e,typeof o!="symbol"?o+"":o,t);import"./modulepreload-polyfill-B5Qt9EMX.js";import{O as Ac,P as re,Q as Mo,R as Va,S as s2,s as pl,T as Fn,K as fa,U as ml,V as Ls,W as nc,X as vl,Y as hr,Z as gl,$ as Gc,m as na,a0 as zn,n as io,a1 as a2,a2 as co,a3 as Ta,a4 as wl,a5 as qo,a6 as Ye,a7 as Tc,a8 as zr,a9 as Ua,aa as sc,ab as Tn,ac as r2,ad as c2,ae as xl,af as i2,ag as ac,ah as bl,ai as yl,aj as Ml,ak as V1,al as kl,am as rc,an as Ce,ao as U1,ap as In,t as zl,N as Sl,_ as Sr}from"./play-notes-store-CnoQcDoN.js";import{C as k0,V as To,a as et,D as Pl,R as Ec,H as dr,B as Fo,F as ye,O as Il,S as Dc,M as V0,b as qc,W as l2,L as e1,c as De,d as Xe,U as cc,e as _l,f as Al,N as Gl,g as Tl,P as El,h as Dl,i as ql,j as Q0,I as Jo,k as jl,l as Rl,m as Wl,n as Cl,o as us,p as h2,q as d2,r as Ll,s as Fl,t as No,G as no,u as h1,v as Qc,w as jc,x as ba,Q as as,y as Qn,z as Nl,A as Bl,E as Rc,J as jo,K as Ms,T as cn,X as ic,Y as f2,Z as Vl,_ as Ha,$ as dn,a0 as u2,a1 as Ul,a2 as o1,a3 as Is,a4 as Hl,a5 as ti,a6 as Ol,a7 as $l,a8 as Yl,a9 as Xl,aa as Zl,ab as Kl}from"./materials-kKDq1IPd.js";import{c as mo,d as En,a as zo,b as fr,t as Jl,e as Ds,p as Ql,f as Pr,g as es,l as ei,h as R1,m as t5}from"./notes-tool-T3i8wImb.js";import{a as e5}from"./asset-DmZE65Zp.js";import{m as o5,r as n5,b as oi,a as s5}from"./site-links-BFOZq_-j.js";import"./geom-nXPzhRTs.js";function go(e){let o=0;for(let t=0;t<e.length;t++){const n=e[t],s=e[(t+1)%e.length];o+=n[0]*s[1]-s[0]*n[1]}return o/2}function be(e,o,t){let n=!1;for(let s=0,a=t.length-1;s<t.length;a=s++){const r=t[s][0],l=t[s][1],c=t[a][0],d=t[a][1];l>o!=d>o&&e<(c-r)*(o-l)/(d-l)+r&&(n=!n)}return n}function ds(e,o,t,n,s,a){const r=s-t,l=a-n,c=r*r+l*l;let d=c>0?((e-t)*r+(o-n)*l)/c:0;return d=Math.max(0,Math.min(1,d)),Math.hypot(e-(t+d*r),o-(n+d*l))}function Xo(e,o,t){let n=1/0;for(let s=0;s+1<t.length;s++)n=Math.min(n,ds(e,o,t[s][0],t[s][1],t[s+1][0],t[s+1][1]));return n}function Wc(e){let o=1/0,t=1/0,n=-1/0,s=-1/0;for(const a of e)o=Math.min(o,a[0]),t=Math.min(t,a[1]),n=Math.max(n,a[0]),s=Math.max(s,a[1]);return[o,t,n,s]}function Fs(e){let o=0,t=0;for(const n of e)o+=n[0],t+=n[1];return[o/e.length,t/e.length]}function N0(e,o){const t=Math.hypot(o[0],o[1]),n=o[0]/t,s=o[1]/t;return{ox:e[0],oz:e[1],ax:n,az:s,cx:-s,cz:n}}function w0(e,o,t){const n=o-e.ox,s=t-e.oz;return[n*e.ax+s*e.az,n*e.cx+s*e.cz]}function ot(e,o,t){return[e.ox+e.ax*o+e.cx*t,e.oz+e.az*o+e.cz*t]}const Ve=(e,o,t)=>Math.max(o,Math.min(t,e)),it=(e,o,t)=>e+(o-e)*t,_n=(e,o,t)=>{const n=Ve((t-e)/(o-e),0,1);return n*n*(3-2*n)},Io={axis:Ac.axis,apron:{pitch:.4,crossPhase:.92,edge:1.035},lane:{pitch:.36,crossPhase:.72,edge:.835},slot:10.1,slotHalfBand:.082,crossing:11.5,crossingHalfBand:.056,aggregate:.115,miguelInset:.84},ie={origin:[-167.692,120.859],along:[28.143,-17.024],end:34.56219260415519,clay:{pitch:.43,halfJoint:.014,halfBand:.86,phase:-.08},porch:{pitch:.225,halfJoint:.004,insert:.034},face:{lane:0,porch:1,tread:2},drains:[.45,26.08],drainHalfWidth:.066,blendStart:32,gate:3.45,ramp:{pitch:.42,halfJoint:.0045,crossPhase:.19,end:re.end,stoneFrom:re.across[0]}},ni={along:8*ie.ramp.pitch-ie.gate,across:2*ie.ramp.pitch-(ie.ramp.crossPhase+1.5*ie.ramp.pitch)},g0=e=>Number.isInteger(e)?e.toFixed(1):String(e),{axis:si,apron:Ir,lane:_r}=Io,p2=`
vec2 cervantesPosition(vec2 p) {
  vec2 axis = normalize(vec2(${si.along.map(g0)}));
  vec2 d = p - vec2(${si.origin.map(g0)});
  return vec2(dot(d,axis),dot(d,vec2(-axis.y,axis.x)));
}
vec2 cervantesGrid(vec2 w, out float pitch, out float edge) {
  bool apron = w.x < ${g0(Io.crossing)};
  pitch = apron ? ${g0(Ir.pitch)} : ${g0(_r.pitch)};
  edge = (apron ? ${g0(Ir.edge)} : ${g0(_r.edge)}) - abs(w.y);
  return vec2(w.x - (apron ? ${g0(Io.slot)} : ${g0(Io.crossing)}),
              w.y + (apron ? ${g0(Ir.crossPhase)} : ${g0(_r.crossPhase)}));
}
bool cervantesBreak(vec2 w) {
  return abs(w.x-${g0(Io.slot)}) < ${g0(Io.slotHalfBand)}
      || abs(w.x-${g0(Io.crossing)}) < ${g0(Io.crossingHalfBand)}
      || w.x > 44.08 || w.x < 2.10;
}
`,{clay:ai,ramp:a5,porch:ri}=ie,r5=`
vec2 evaGrid(vec2 p, float approach) {
  vec2 lane = p + vec2(${g0(ai.phase)},0.);
  vec2 landing = (p + vec2(${g0(ni.along)},${g0(ni.across)}))
                  * (${g0(ai.pitch)}/${g0(a5.pitch)});
  return mix(lane,landing,approach);
}
vec3 porchInsert(vec3 clay, vec2 cell, float fw) {
  vec2 q = ${g0(ri.pitch/2)} - abs(cell);
  float r = max(q.x,q.y);
  if (r >= ${g0(ri.insert)}) return clay;
  float motif = 1.-smoothstep(.002,.003+fw,abs(q.x-q.y));
  float blue = max(motif,step(.022,r)*(1.-step(.027,r)));
  return mix(vec3(.85,.82,.69),vec3(.027,.115,.32),blue);
}
`,Cc=`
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
`,_s=N0(Io.axis.origin,Io.axis.along),Bo=(e,o)=>w0(_s,e,o),ae=(e,o)=>ot(_s,e,o),m2=30,c5=N0(mo.foot,[mo.toward[0]-mo.foot[0],mo.toward[1]-mo.foot[1]]),Lc=e=>ot(c5,m2,-e),ur=Bo(...Lc(0))[0],ua=[[2,.85],[6.4,.95],[Io.slot,.57],[Io.crossing,.57],[ur,.6]];function sa(e){for(let o=1;o<ua.length;o++){const[t,n]=ua[o-1],[s,a]=ua[o];if(e<=s)return n+(a-n)*Math.max(0,(e-t)/(s-t))}return .6}function i5(e,o){const[t,n]=Bo(e,o);return t>=2&&t<ur&&Math.abs(n)<1.15?sa(t):void 0}function l5(e,o){const[t,n]=Bo(e,o);return t>=2.2&&t<ur+.35&&Math.abs(n)<(t<=11.45?.78:.69)}function lc(e,o){const[t,n]=Bo(e,o);return t<25.6&&Math.abs(n)<2.3}function h5(e,o){const[t,n]=Bo(e,o);return t>14&&t<25.7&&n>0&&n<2.25}function d5(e,o){const[t,n]=Bo(e,o);return n>0&&n<1.25&&(Math.abs(t-17.48)<.93&&n>.67||Math.abs(t-22.83)<.86&&n>.54)}function Ho(e){const o=e.map(t=>t.length);return()=>e.forEach((t,n)=>{t.length=o[n]})}const os={x:-170.47,z:63.99,turn:-45,soil:.6},v2=-.54,Co=e=>e+v2,fo={x0:-125,x1:36,z0:-86,z1:103},f5={x0:-124,x1:-14,z0:-84,z1:52},u5={x0:-56,x1:36,z0:4,z1:104},[H1,Oa]=Mo.wall.points,Ea=Math.hypot(Oa[0]-H1[0],Oa[1]-H1[1]),Go=N0(Oa,[Oa[0]-H1[0],Oa[1]-H1[1]]);function We(e,o){return ot(Go,e,-o)}function n1(e,o){const[t,n]=w0(Go,e,o);return[t,-n]}const Ar=Va.frame.origin,ci=Va.frame.toward,fs=N0(Ar,[ci[0]-Ar[0],ci[1]-Ar[1]]);function Rn(e,o){return ot(fs,e,o)}function p5(e,o){return w0(fs,e,o)}const pr=e=>{const o=s2.streets.find(t=>t.id===e);if(!o)throw new Error("Missing street in street_layout.json: "+e);return o.points},pa=s2.mainParkingRing,O1=pr("picasso"),s1=pr("picasso-beach-lane"),rs=pr("picasso-access"),$1=pr("bolivia"),$a=s1[0],Y1=s1[s1.length-1],aa=Math.hypot(Y1[0]-$a[0],Y1[1]-$a[1]),ra=N0($a,[Y1[0]-$a[0],Y1[1]-$a[1]]);function hn(e,o){return ot(ra,e,-o)}function g2(e,o){const[t,n]=w0(ra,e,o);return[t,-n]}const ma=[[-116,-61.5],[-114.5,-66.5],[-108.5,-72],[-104,-76.5],[-87.5,-84],[-82,-80],[-82,-62.5],[-90,-64.5],[-111.5,-53.8]],yn=[[-62.5,34.5],[-40.5,22.8],[-34,29],[-45,49.5],[-56.5,50]],X1=Mo.island.centre,w2=Mo.island.radius,ii=Math.atan2(-fs.cz,-fs.cx),li=Math.atan2(-Go.az,-Go.ax),[Gr,hi]=Mo.centreRow.points,hc=N0(Gr,[hi[0]-Gr[0],hi[1]-Gr[1]]),m5=Math.atan2(hc.az,hc.ax),[Tr,di]=Mo.southRow.points,v5=N0(Tr,[di[0]-Tr[0],di[1]-Tr[1]]),x2=[...[8,16,26,36,48,58,68].map((e,o)=>{const[t,n]=Rn(e,.35);return{id:`west-n-${o}`,x:t,z:n,angle:ii,length:4.15,width:1.76,height:1.44+o%3*.08,seed:.12+o*.13}}),...[83,91].map((e,o)=>{const[t,n]=Rn(e,.35);return{id:`west-s-${o}`,x:t,z:n,angle:ii,length:4.2,width:1.78,height:1.5,seed:.31+o*.27}}),...[6.25,16.25,28.75,41.25,53.75,63.75].map((e,o)=>{const t=o%2===0,[n,s]=ot(hc,e,t?-2.4:2.4);return{id:`centre-${o}`,x:n,z:s,angle:m5+(t?Math.PI/2:-Math.PI/2),length:4.2,width:1.78,height:1.45+o%2*.12,seed:.08+o*.17}}),{id:"south-0",x:-46.8,z:25.6,angle:li,length:4.25,width:1.8,height:1.52,seed:.22},{id:"south-1",x:-44.2,z:24.3,angle:li,length:3.9,width:1.72,height:1.46,seed:.78}],a1=En.centreRowPalms.items.map(e=>e.at),g5=[[-36.86,27.53],[-44.13,15.56],[-41.78,14.14],[-34.3,25.97]],w5=[[-102.6,-65.2],[-100.8,-68.6],[-98,-67.1],[-99.8,-63.7]],x5=zo.parterre.corners,dc=Fn.mouth.bollard;function ft(e,o){let t=pl(e,o)+v2;const[n,s]=Bo(e,o);if(n>=122&&n<=130&&Math.abs(s)<=4){const a=Ve((128-n)/5,0,1);t=t+(-.27-t)*a*Ve((4-Math.abs(s))/1.5,0,1)}return t}function b5(e,o){const[t,n]=Bo(e,o);return!!(t>=123&&t<=143&&Math.abs(n)<=5.5||e>=fo.x0&&e<=fo.x1&&o>=fo.z0&&o<=fo.z1&&(be(e,o,pa)||be(e,o,ma)||be(e,o,yn)||Xo(e,o,rs)<=5.5||Xo(e,o,O1)<=7.5||Xo(e,o,s1)<=6.5||Xo(e,o,$1)<=6))}function y5(e,o){if(!b5(e,o))return;let t=ft(e,o);const[n,s]=n1(e,o);if(n>=-.8&&n<=27){const l=n>=2&&n<=10.2?-2.4:0,c=n>=14?2.6:1.65;s>=l&&s<=c&&(t+=.12*Ve((27-n)/2.2,0,1))}const[a,r]=g2(e,o);if(a>=0&&a<=aa&&r>=-2.95&&r<=-1.65&&(t+=.12),be(e,o,yn)){const[,l]=w0(v5,e,o);if(l>=1.95&&l<=3.25)t+=.28*Ve((l-1.95)/1.3,0,1);else if(l>3.25){const c=Ve((l-3.25)/2.4,0,1);t+=.28*(1-c)+.02*c}}return t}function M5(e,o,t=.28){for(const n of x2){const s=e-n.x,a=o-n.z,r=Math.cos(n.angle),l=Math.sin(n.angle),c=s*r+a*l,d=-s*l+a*r;if(Math.abs(c)<n.length*.5+t&&Math.abs(d)<n.width*.5+t)return!0}return!1}function k5(e,o){if(e<fo.x0||e>fo.x1||o<fo.z0||o>fo.z1)return!1;let t=!1;const[n,s]=Bo(e,o);n>=122.3&&n<=141.5&&Math.abs(s)<(n<134?.68:1.55)&&(t=!0),!t&&Xo(e,o,rs)<=.85&&(t=!0),!t&&(be(e,o,pa)||be(e,o,ma))&&(t=!0),!t&&be(e,o,yn)&&(t=!0),!t&&(Xo(e,o,$1)<=2.3||Xo(e,o,O1)<=2.75)&&(t=!0);const[a,r]=g2(e,o);if(!t&&a>=-1.5&&a<=aa+2.5&&r>=-2.7&&r<=1.65&&(t=!0),!t)return!1;const[l,c]=n1(e,o);if(l>=-Ea-.25&&l<=.35&&Math.abs(c)<.45)return!1;const[d,p]=p5(e,o);if(!(d>=74.7&&d<=78.3)&&d>=.5&&d<=105.5&&Math.abs(p-3.2)<.42||Math.hypot(e-X1[0],o-X1[1])<w2+.35)return!1;for(const[h,i]of a1)if(Math.hypot(e-h,o-i)<.85)return!1;if(be(e,o,g5)||be(e,o,w5)||be(e,o,x5)||M5(e,o))return!1;for(const[h,i]of[[-10.1,49.2],[-9.1,50.6]]){const m=e-h,f=o-i,b=m*Go.ax+f*Go.az,x=-m*Go.az+f*Go.ax;if(Math.abs(b)<.78+.28&&Math.abs(x)<.56+.28)return!1}return!(Math.hypot(e-dc[0],o-dc[1])<.48)}const Ya=93.6,Da=Ya-fr.end,ne=-.27,qa=-fr.across[0],ks=fr.risers.map(e=>Ya-e),ca=71.7,va=123;function ta(e,o){return o<qa?ne*ks.filter(t=>e>t).length/ks.length:ne*Ve((e-Da)/fr.end,0,1)}function z5(e,o){const[t,n]=Bo(e,o);return t>=ca&&t<=va&&Math.abs(n)<=.95?ta(t,n):t>=94.6&&t<=96.6&&n>=-2&&n<-.95?ne:y5(e,o)}function S5(e,o){const[t,n]=Bo(e,o);return t>=64&&t<=va+.25&&Math.abs(n)<(t<71.7?.56:.61)||t>=94.85&&t<=96.35&&n>-1.76&&n<0||k5(e,o)}function Er(e,o){const[t,n]=ae(e,o);return{x:t,z:n}}const P5=[[26,-.45,1.5],[29.7,-.45,1.5]],Xn=N0(fa.center,fa.forward),Wn=(e,o)=>ot(Xn,e,o),b2=(e,o)=>w0(Xn,e,o),{beds:I5,openings:_5,doorway:Dr,paving:fc}=ml,uc=[...fc.sections,...P5],ga=uc.slice(1).flatMap(([e,o,t],n)=>{const[s,a,r]=uc[n];return s<e?[{a:s,b:e,l:a,r:o,t:r,s:t}]:[]});function fi(e,o){if(o<96||o>131||e<-132||e>-110)return!1;const[t,n]=b2(e,o),s=.23;if(t<-7.6||t>uc.at(-1)[0]-s)return!1;if(t<.35)return Math.abs(n)<fa.opening/2-s;const a=ga.find(l=>t<=l.b),r=(t-a.a)/(a.b-a.a);return n>a.l+(a.r-a.l)*r+s&&n<a.t+(a.s-a.t)*r-s}const y2=_5.map(e=>{const[o,t]=e.facade,n=t[0]-o[0],s=t[1]-o[1],a=N0(o,[n,s]);return{...e,frame:a,mid:Math.hypot(n,s)*e.at}}),Ze=N0([...ie.origin],[...ie.along]),Fe=ie.end,ja=[0,10,18,20.78,22.212226,23.61,29.5,Fe],Do=e=>-.88552083*Math.max(0,(e-29.5)/(Fe-29.5)),Sn=(e,o=0)=>ot(Ze,e,o+Do(e)),qr=[.81,.8,.61,.6,.6,.6,.55,.5+.1*(ie.gate-ie.ramp.end)/13.2];function ge(e){const o=Math.max(1,ja.findIndex(t=>t>=e));return qr[o-1]+(qr[o]-qr[o-1])*(e-ja[o-1])/(ja[o]-ja[o-1])}function mr(e,o){const[t,n]=w0(Ze,e,o);return[t,n-Do(t)]}function A5(e,o){const[t,n]=mr(e,o);if(Math.abs(t-22.212226)<.77&&n>=-2.1&&n<-1)return .6;if(t>=-1e-7&&t<=Fe&&Math.abs(n)<=1)return ge(t)}function G5(e,o){const[t,n]=mr(e,o);if(!(t<-.5||t>Fe||Math.abs(n)>1.5))return Math.abs(t-22.212226)<.77&&n<-.74?!0:t>=-1e-7&&Math.abs(n)<(t>Fe-.45?.61:.77)}const T5=[[11.48,34.21,-3.5,.1],[24.2,32.94,.1,3.4]].map(([e,o,t,n])=>[[e,t],[o,t],[o,n],[e,n]].map(([s,a])=>ot(Ze,s,a)));function E5(e,o){const[t,n]=w0(Ze,e,o);return t>11&&t<34.6&&n>-4.2&&n<5.4}const D5=[[2706,4.2,59,-13,"Eva gardens"],[2708,21.7,62,-10,"Timber gate"],[2709,28.6,17,-23,"Eva porch"],[2710,31.6,49,-12,"Pool approach"],[2549,21,239,-11,"Toward Dalí"]].map(([e,o,t,n,s])=>{const[a,r]=Sn(Number(o));return{id:"W2-"+e,label:String(s),photo:"IMG_"+e,x:a,z:r,yaw:Number(t),pitch:Number(n),fov:68,ev:.64,note:"Estimated framing on Calle Eva west"}}),q5=[{s:11.45,c:-2.34,y:2.29,nx:-Ze.ax,nz:-Ze.az},{s:26.68,c:1.04,y:2.03,nx:-Ze.cx,nz:-Ze.cz}].map(({s:e,c:o,y:t,nx:n,nz:s})=>{const[a,r]=ot(Ze,e,o);return{x:a,y:t,z:r,nx:n,nz:s,w:.69,text:"CALLE EVA"}}),Ra={x0:-186,x1:-117,z0:10,z1:126},j5={x0:-250,x1:-100,z0:-20,z1:140},R5=36.4552,W5=-5.05,[C5,L5]=Wn(-1.45,0),[F5,N5]=Wn(12,.14),Fc=[{id:"H1",label:"Calle Elena",photo:"IMG_2520",x:-155.33,z:38.82,yaw:240.29,pitch:-10,fov:65,shafts:.32,ev:.45,note:"Covered walkway from the portal steps, looking west to the arch"},{id:"H2",label:"Portal steps",photo:"IMG_2459",x:-153.56,z:38.15,yaw:240.29,pitch:-21,fov:65,shafts:.32,ev:.45,note:"White-nosed steps and the red ramp at the walkway portal"},{id:"H3",label:"Junction",photo:"IMG_2540",x:-146.3,z:53.25,yaw:239,pitch:0,fov:62,ev:.2,note:"Elena/Cervantes junction, looking west along Cervantes"},{id:"H4",label:"Calle Miguel",photo:"IMG_2541",x:-170.18,z:70.26,yaw:162,pitch:-5,fov:62,ev:.45,note:"Inside the Calle Miguel covered passage"},{id:"H5",label:"Calle Miguel arch",photo:"IMG_2544",x:-168.75,z:74.6,yaw:342,pitch:2,fov:62,sunEl:29,sunAz:12,ev:.25,shafts:2,glare:[.385,.5,.6],note:"Looking back north through the Calle Miguel arch"},{id:"H6",label:"Elena north",photo:"IMG_2974",x:-152.5,z:40.9,yaw:330,pitch:0,fov:62,note:"Calle Elena from the walkway mouth toward the north pool"},{id:"H7",label:"Grille",photo:"IMG_2461",x:-149.75,z:43.65,yaw:238,pitch:-2,fov:62,note:"Green twisted-iron grille and shutters at hand distance"},{id:"H8",label:"North pool",photo:"IMG_2204",x:-183.1,z:24.6,yaw:78,pitch:-7,fov:62,sunEl:15,sunAz:215,warm:.28,ev:-.1,note:"North pool from the west deck: open water, stone coping and sunlit houses beyond"},{id:"H9",label:"Elena doorways",photo:"IMG_2537",x:-158.1,z:42.68,yaw:330.29,pitch:-13,fov:62,shafts:.32,ev:.45,note:"Across the hallway from one recessed entrance to its opposite"},{id:"H10",label:"Pool garden gate",photo:"IMG_3165",x:-157.55,z:31.29,yaw:330,pitch:-7,fov:62,ev:.3,note:"Open iron gates from Calle Elena onto the stone path"},{id:"H11",label:"Cervantes steps",photo:"IMG_2286",x:-151.8,z:56.7,yaw:239,pitch:-11,fov:62,ev:.25,note:"Three risers and the ramp towards Miguel"},{id:"H12",label:"Elena corner",photo:"IMG_2800",x:-145.35,z:52.76,yaw:308,pitch:-4,fov:62,ev:.3,note:"Fan palms and street tiles at the turn into Elena"},{id:"H13",label:"Miguel inner lane",photo:"IMG_2544",x:-168.75,z:74.6,yaw:155,pitch:-6,fov:62,ev:.25,note:"From the passage towards the inner lane"},{id:"H14",label:"Elena south",photo:"IMG_2330",x:-153.55,z:58.01,yaw:148,pitch:-7,fov:62,ev:.24,note:"From the Cervantes junction past the two lawns towards the middle pool"},{id:"H15",label:"Middle pool entrance",photo:"IMG_2331",x:-138.37,z:82.54,yaw:145,pitch:-6,fov:62,ev:.22,note:"Elena through the open pergola onto stone paving"},{id:"H16",label:"Middle pool",photo:"IMG_2195",x:-136.5,z:93,yaw:78,pitch:-11,fov:62,sunEl:26,sunAz:228,note:"From the west path across the water"},{id:"H17",label:"North pool garden",photo:"IMG_2204",x:-170,z:21.5,yaw:278,pitch:-12,fov:62,sunEl:24,sunAz:213,note:"From the lawn looking west over the north pool"},{id:"H18",label:"Miguel turn",photo:"IMG_2469",x:-168.25,z:66.52,yaw:198,pitch:-3,fov:62,ev:.26,note:"Approach to the passage from Cervantes"},{id:"H19",label:"Miguel courtyard",photo:"IMG_2546",x:-156.5,z:95.9,yaw:149,pitch:-4,fov:62,ev:.34,note:"The second arch, estimated from the courtyard outline and photo pins"},{id:"H20",label:"Eva steps",photo:"IMG_2333",x:-133.55,z:99.15,yaw:239,pitch:-11,fov:62,note:"From the middle pool towards the stone steps and open gate"},{id:"H21",label:"Elena lawn corner",photo:"IMG_2342",x:-152.46,z:58.47,yaw:229,pitch:-47,fov:62,ev:.42,time:"midday",note:"Look across the drain towards the rounded lawn rim"},{id:"H22",label:"Elena ramp detail",photo:"IMG_2328",x:-152.11,z:57.02,yaw:239,pitch:-22,fov:65,ev:.42,time:"midday",note:"Tile courses, inspection covers and the three steps"},{id:"W1",label:"Cervantes west",photo:"IMG_2468",x:-169.79521,z:67.423385,yaw:239.2,pitch:-11,fov:62,ev:.25,time:"midday",note:"Estimated view along Cervantes"},{id:"W1E",label:"Cervantes east",photo:"IMG_2274",x:-180.18272,z:73.824325,yaw:59,pitch:-8,fov:62,ev:.25,time:"midday",note:"Estimated view along Cervantes"},{id:"D2",label:"Pintor Dalí south",photo:"IMG_2269",x:-194.62,z:82.22,yaw:153.53,pitch:-8,fov:62,time:"midday",note:"From Cervantes toward Eva, estimated along the aisle"},{id:"D2R",label:"Pintor Dalí north",photo:"IMG_2270",x:-174.072065,z:123.487328,yaw:333.53,pitch:-9,fov:62,time:"midday",note:"From the Eva turn back toward Cervantes"},{id:"D2E",label:"Eva turn",photo:"IMG_2552",x:-171.9,z:123.35,yaw:59,pitch:-16,fov:62,time:"midday",note:"Looking into Eva past the last bay, estimated"},...D5,{id:"E1",label:"Alberto approach",photo:"IMG_2449",...Er(89,0),yaw:59.2,pitch:-22,fov:62,time:"midday",note:"Reverse approach down Cervantes, estimated"},{id:"E1R",label:"Alberto steps",photo:"IMG_2448",...Er(97,0),yaw:239.2,pitch:-20,fov:62,time:"midday",note:"Two steps beside the tiled ramp, estimated"},{id:"E1S",label:"Cervantes seat",photo:"IMG_3203",...Er(122,.48),yaw:259,pitch:-21,fov:62,time:"midday",note:"Private brick steps at the seat pillar, estimated"},{id:"MP1",label:"West planter steps",photo:"IMG_2331",x:-137,z:88.24,yaw:249,pitch:-17,fov:62,time:"midday",note:"Side flight and upper bank, estimated from the fork"},{id:"MP1R",label:"West planter return",photo:"IMG_2331",x:-142.29,z:90.88,yaw:70,pitch:-19,fov:62,time:"midday",note:"Reverse check looking down towards the middle pool"},{id:"MP2",label:"South gate gardens",photo:"IMG_2334",x:C5,z:L5,yaw:148.56,pitch:-12,fov:62,y:1.62,time:"midday",note:"Estimated sightline along the three planted borders"},{id:"MP2R",label:"Garden lane return",photo:"IMG_2334",x:F5,z:N5,yaw:329,pitch:-11,fov:62,y:1.62,time:"midday",note:"Reverse check from the provisional Silvia approach"}];function B5(e){if(!e)return null;const o=e.toUpperCase();return Fc.find(t=>t.id===o)??null}const ts={performance:{label:"Performance",maxPixels:975e3,rayScale:.333,steps:25,reflectionScale:.35,msaa:4,shadowSize:2048,gtao:"off",ssr:"off",foliageDensity:.5,giStep:2},balanced:{label:"Balanced",maxPixels:37e5,rayScale:.43,steps:48,reflectionScale:.45,msaa:4,shadowSize:4096,gtao:"half",ssr:"half",foliageDensity:.8,giStep:1},high:{label:"Native",maxPixels:1/0,rayScale:.5,steps:64,reflectionScale:.56,msaa:4,shadowSize:4096,gtao:"half",ssr:"half",foliageDensity:1,giStep:1},ultra:{label:"Ultra",maxPixels:1/0,rayScale:.66,steps:96,reflectionScale:.85,msaa:4,shadowSize:4096,gtao:"full",ssr:"full",foliageDensity:1,giStep:1}},m1={grain:.019,halo:.032,fringe:0,distort:.103},ui={exposure:0,bodycam:1,motion:1,sharpness:.95,quality:"balanced",time:"golden",bounce:!0,shafts:!0,reflections:!0,ao:!0,flashlight:!1,sound:!0,grain:!0,tone:"filmic"};function V5(){const e=new URLSearchParams(location.search),o=e.get("q"),t=e.get("t"),n=s=>{const a=e.get(s);return a?Number(a):null};return{cam:e.get("cam"),hud:e.get("hud")!=="0",quality:o&&o in ts?o:null,time:t==="golden"||t==="afternoon"||t==="midday"?t:null,autostart:e.get("autostart")==="1"||e.has("cam"),w:n("w"),h:n("h"),debug:e.get("debug")}}const Sa=typeof matchMedia<"u"&&matchMedia("(pointer: coarse)").matches;function v1(){const e=new Pl(new Uint16Array(4),1,1,1);return e.format=Ec,e.type=dr,e.needsUpdate=!0,e}const H0={uTime:{value:0},uSunDir:{value:new et(0,1,0)},uSunColor:{value:new k0(1,1,1)},uSunIntensity:{value:5},uSkyHorizon:{value:new k0(.8,.6,.4)},uSkyZenith:{value:new k0(.1,.2,.4)},uSkyMid:{value:new k0(.6,.7,.8)},uSkyGain:{value:2.2},uExpTex:{value:null},uSkyGlow:{value:new k0(1,.5,.2)},uSkyGround:{value:new k0(.2,.15,.1)},uBounce:{value:1},uProbeA:{value:v1()},uProbeB:{value:v1()},uProbeC:{value:v1()},uProbeD:{value:v1()},uProbeOrigin:{value:new et(0,0,0)},uProbeSize:{value:new et(1,1,1)},uProbeOn:{value:0},uPcss:{value:new To(100,.02,.0092,14)},uWind:{value:1},uFlash:{value:0},uCoverA:{value:[0,1,2,3].map(()=>new To(0,0,1,0))},uCoverB:{value:[0,1,2,3].map(()=>new To(0,0,-100,1))},uGroundBounce:{value:new k0(.25,.14,.08)},uSkyWarm:{value:0}},Nc=new Fo;Nc.setAttribute("position",new ye([-1,-1,0,3,-1,0,-1,3,0],3));Nc.setAttribute("uv",new ye([0,0,2,0,0,2],2));const U5="varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",d1=`
vec3 octDec(vec2 e){ vec3 n = vec3(e, 1.0 - abs(e.x) - abs(e.y)); if (n.z < 0.0) { n.xy = (1.0 - abs(n.yx)) * vec2(n.x >= 0.0 ? 1.0 : -1.0, n.y >= 0.0 ? 1.0 : -1.0); } return normalize(n); }
float ign(vec2 p){ return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))); }
float luma(vec3 c){ return dot(c, vec3(0.2126, 0.7152, 0.0722)); }
`,H5=new Il(-1,1,1,-1,0,1),M2=new Dc,Bc=new V0(Nc,void 0);Bc.frustumCulled=!1;M2.add(Bc);function mn(e,o,t={}){return new qc({vertexShader:U5,fragmentShader:e,uniforms:o,defines:t,depthTest:!1,depthWrite:!1,toneMapped:!1})}function vn(e,o,t){Bc.material=o,e.setRenderTarget(t),e.render(M2,H5)}function Pn(e,o,t={}){return new l2(Math.max(1,Math.floor(e)),Math.max(1,Math.floor(o)),{type:dr,format:Ec,minFilter:e1,magFilter:e1,depthBuffer:!1,generateMipmaps:!1,...t})}const O5=`
uniform sampler2D tDepth; uniform sampler2D tG; uniform mat4 uProjInv; uniform mat4 uProj; uniform vec2 uRes; uniform float uRadius; uniform float uFrame;
varying vec2 vUv;
${d1}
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
}`,$5=`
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
}`;class Y5{constructor(o,t){i0(this,"rt");i0(this,"tmp");i0(this,"gtao");i0(this,"blur");i0(this,"frame",0);this.rt=Pn(o,t,{type:cc}),this.tmp=Pn(o,t,{type:cc}),this.gtao=mn(O5,{tDepth:{value:null},tG:{value:null},uProjInv:{value:new Xe},uProj:{value:new Xe},uRes:{value:new De(o,t)},uRadius:{value:1.1},uFrame:{value:0}}),this.blur=mn($5,{tAO:{value:null},tDepth:{value:null},uTexel:{value:new De(1/o,1/t)},uProjInv:{value:new Xe}})}resize(o,t){this.rt.setSize(o,t),this.tmp.setSize(o,t),this.gtao.uniforms.uRes.value.set(o,t),this.blur.uniforms.uTexel.value.set(1/o,1/t)}render(o,t,n,s){const a=this.gtao.uniforms;a.tDepth.value=n,a.tG.value=s,a.uProjInv.value.copy(t.projectionMatrixInverse),a.uProj.value.copy(t.projectionMatrix),a.uFrame.value=this.frame++%16,vn(o,this.gtao,this.tmp);const r=this.blur.uniforms;r.tAO.value=this.tmp.texture,r.tDepth.value=n,r.uProjInv.value.copy(t.projectionMatrixInverse),vn(o,this.blur,this.rt)}dispose(){this.rt.dispose(),this.tmp.dispose()}}const X5=`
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
}`,Z5=`
uniform sampler2D tLow; uniform sampler2D tHigh; uniform vec2 uTexel; uniform float uMix;
varying vec2 vUv;
void main(){
  vec3 s = vec3(0.0);
  s += texture2D(tLow, vUv + uTexel * vec2(-1, 1)).rgb; s += texture2D(tLow, vUv + uTexel * vec2(0, 1)).rgb * 2.0; s += texture2D(tLow, vUv + uTexel * vec2(1, 1)).rgb;
  s += texture2D(tLow, vUv + uTexel * vec2(-1, 0)).rgb * 2.0; s += texture2D(tLow, vUv).rgb * 4.0; s += texture2D(tLow, vUv + uTexel * vec2(1, 0)).rgb * 2.0;
  s += texture2D(tLow, vUv + uTexel * vec2(-1, -1)).rgb; s += texture2D(tLow, vUv + uTexel * vec2(0, -1)).rgb * 2.0; s += texture2D(tLow, vUv + uTexel * vec2(1, -1)).rgb;
  s /= 16.0;
  gl_FragColor = vec4(texture2D(tHigh, vUv).rgb + s * uMix, 1.0);
}`;class K5{constructor(o,t){i0(this,"down",[]);i0(this,"up",[]);i0(this,"downMat");i0(this,"upMat");i0(this,"levels",5);this.downMat=mn(X5,{tSrc:{value:null},uTexel:{value:new De},uClamp:{value:40}}),this.upMat=mn(Z5,{tLow:{value:null},tHigh:{value:null},uTexel:{value:new De},uMix:{value:.9}}),this.build(o,t)}build(o,t){for(const n of[...this.down,...this.up])n.dispose();this.down=[],this.up=[];for(let n=0;n<this.levels;n++){const s=Math.pow(2,n+1);this.down.push(Pn(o/s,t/s)),this.up.push(Pn(o/s,t/s))}}resize(o,t){this.build(o,t)}get output(){return this.up[0].texture}render(o,t,n,s){let a=t,r=n,l=s;for(let w=0;w<this.levels;w++)this.downMat.uniforms.tSrc.value=a,this.downMat.uniforms.uTexel.value.set(1/r,1/l),vn(o,this.downMat,this.down[w]),a=this.down[w].texture,r=this.down[w].width,l=this.down[w].height;let c=this.down[this.levels-1].texture,d=this.down[this.levels-1].width,p=this.down[this.levels-1].height;for(let w=this.levels-1;w>=0;w--)this.upMat.uniforms.tLow.value=c,this.upMat.uniforms.tHigh.value=this.down[w].texture,this.upMat.uniforms.uTexel.value.set(1/d,1/p),this.upMat.uniforms.uMix.value=w===this.levels-1?0:.85,vn(o,this.upMat,this.up[w]),c=this.up[w].texture,d=this.up[w].width,p=this.up[w].height}dispose(){for(const o of[...this.down,...this.up])o.dispose()}}const J5=`
#include <packing>
uniform sampler2D tDepth; uniform vec2 uShaftRes; uniform float uNear; uniform float uFar;
uniform sampler2D tColor; uniform sampler2D tG; uniform sampler2D tAO; uniform sampler2D tShaft; uniform sampler2D tSSR;
uniform float uAO; uniform float uShaft; uniform float uSSR;
uniform vec4 uHazeCol; uniform vec2 uGRes;
varying vec2 vUv;
${d1}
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
}`,Q5=`
uniform sampler2D tHdr; uniform sampler2D tBloom; uniform sampler2D tExp; uniform sampler2D tG;
uniform vec2 uRes; uniform float uEV; uniform float uCourt; uniform float uBodycam; uniform float uSharp; uniform float uGrain; uniform float uTime;
uniform float uTone; uniform float uBloomAmt; uniform float uHalo; uniform float uFringe; uniform float uDistort; uniform float uAutoExp;
uniform vec3 uSunUV; uniform vec3 uSunCol; uniform float uFlare; uniform float uWarm; uniform vec3 uGlare;
varying vec2 vUv;
${d1}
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
}`,th=`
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
}`;class eh{constructor(o,t){i0(this,"merged");i0(this,"ldr");i0(this,"fxaa");i0(this,"merge");i0(this,"comp");this.merged=Pn(o,t,{generateMipmaps:!0,minFilter:_l}),this.ldr=Pn(o,t,{type:cc}),this.fxaa=mn(th,{tSrc:{value:null},uRes:{value:new De(o,t)}}),this.merge=mn(J5,{tColor:{value:null},tG:{value:null},tAO:{value:null},tShaft:{value:null},tSSR:{value:null},tDepth:{value:null},uShaftRes:{value:new De(1,1)},uNear:{value:.05},uFar:{value:400},uAO:{value:1},uShaft:{value:1},uSSR:{value:1},uHazeCol:{value:new To(0,0,0,0)},uGRes:{value:new De(o,t)}}),this.comp=mn(Q5,{tHdr:{value:null},tBloom:{value:null},tExp:{value:null},tG:{value:null},uRes:{value:new De(o,t)},uEV:{value:0},uCourt:{value:0},uBodycam:{value:1},uSharp:{value:.95},uGrain:{value:m1.grain},uTime:{value:0},uTone:{value:0},uBloomAmt:{value:.04},uHalo:{value:m1.halo},uFringe:{value:m1.fringe},uDistort:{value:m1.distort},uAutoExp:{value:1},uSunUV:{value:new et},uSunCol:{value:new k0},uFlare:{value:1},uGlare:{value:new et},uWarm:H0.uSkyWarm})}resize(o,t){this.merged.setSize(o,t),this.ldr.setSize(o,t),this.comp.uniforms.uRes.value.set(o,t),this.fxaa.uniforms.uRes.value.set(o,t),this.merge.uniforms.uGRes.value.set(o,t)}setHaze(o,t,n,s){this.merge.uniforms.uHazeCol.value.set(o,t,n,s)}mergeInputs(o,t,n,s,a,r,l,c,d){const p=this.merge.uniforms;p.tDepth.value=l??null,c&&(p.uNear.value=c.near,p.uFar.value=c.far),d&&p.uShaftRes.value.copy(d),p.tColor.value=t,p.tG.value=n,p.tAO.value=s,p.tShaft.value=a,p.tSSR.value=r,p.uAO.value=s?1:0,p.uShaft.value=a?1:0,p.uSSR.value=r?1:0,vn(o,this.merge,this.merged)}finish(o,t,n,s,a){const r=this.comp.uniforms;r.uSunUV.value.copy(a.sunUV),r.uSunCol.value.copy(a.sunCol),r.uFlare.value=a.flare,a.glare?r.uGlare.value.copy(a.glare):r.uGlare.value.set(0,0,0),r.tHdr.value=t,r.tBloom.value=n,r.tExp.value=s,r.tG.value=a.gbuf,r.uCourt.value=a.court,r.uEV.value=a.ev,r.uBodycam.value=a.bodycam,r.uSharp.value=a.sharp,r.uGrain.value=a.grain,r.uTime.value=a.time,r.uTone.value=a.tone,r.uAutoExp.value=a.auto?1:0,vn(o,this.comp,this.ldr),this.fxaa.uniforms.tSrc.value=this.ldr.texture,vn(o,this.fxaa,null)}dispose(){this.merged.dispose(),this.ldr.dispose()}}const oh=`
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
}`;class nh{constructor(){i0(this,"a",Pn(1,1));i0(this,"b",Pn(1,1));i0(this,"mat");i0(this,"first",1);this.mat=mn(oh,{tColor:{value:null},tG:{value:null},tPrev:{value:null},uDt:{value:.016},uFirst:{value:1},uKey:{value:.12},uSize:{value:new De(1,1)}})}get texture(){return this.a.texture}render(o,t,n,s,a,r){const l=this.mat.uniforms;l.tColor.value=t,l.tG.value=r,l.tPrev.value=this.a.texture,l.uDt.value=Math.min(a,.1),l.uFirst.value=this.first,l.uSize.value.set(n,s),this.first=0,vn(o,this.mat,this.b);const c=this.a;this.a=this.b,this.b=c}reset(){this.first=1}dispose(){this.a.dispose(),this.b.dispose()}}const Re={segments:24,rectangles:8,mats:4,air:4};function wa(e,o,t){if(o>t)throw new RangeError(`Pilot ${e}: ${o} entries exceed capacity ${t}`)}function Us(e){return{value:Array.from({length:e},()=>new To(0,0,0,0))}}function g1(e,o){const t=new Map;for(const n of e){if(!n.id||t.has(n.id))throw Error(`Invalid or duplicate ${o} ID: ${n.id}`);t.set(n.id,n)}return t}function sh(e){const o=g1(e,"section"),t=new Map;let n=0,s=0,a=0;for(const x of o.values()){t.set(x.id,g1(x.lanes,x.id+" lane")),g1(x.rectangles,x.id+" rectangle"),g1(x.mats,x.id+" mat");for(const g of x.lanes){if(g.pts.length<2)throw Error(`Empty lane ${x.id}/${g.id}`);n+=g.pts.length-1}s+=x.rectangles.length,a+=x.mats.length}wa("lane segments",n,Re.segments),wa("rectangles",s,Re.rectangles),wa("mats",a,Re.mats);const r=Us(Re.segments),l=Us(Re.segments),c=Us(Re.rectangles),d=Us(Re.rectangles),p=Us(Re.rectangles),w=Us(Re.mats),h={value:new To(0,0,0,0)};let i=0,m=0,f=0;for(const x of o.values()){const g=t.get(x.id);for(const v of[...g.keys()].sort()){const k=g.get(v);let z=0;for(let M=1;M<k.pts.length;M++){const[u,y]=k.pts[M-1],[S,P]=k.pts[M],T=Math.hypot(S-u,P-y);if(!(T>0&&Number.isFinite(T)&&k.hw>0))throw Error(`Invalid segment ${x.id}/${v}/${M-1}`);r.value[i].set(u,y,S,P),l.value[i++].set(k.hw,k.front,z,k.kind),z+=T}}for(const v of x.rectangles)c.value[m].set(v.f.ox,v.f.oz,v.f.ax,v.f.az),d.value[m].set(v.a0,v.a1,v.c0,v.c1),p.value[m++].set(v.kind,v.y,0,0);for(const v of x.mats)w.value[f].set(v.x,v.z,v.along,v.angle),h.value.setComponent(f++,v.across)}function b(x,g,v){var z,M;const k=(M=(z=t.get(x))==null?void 0:z.get(g))==null?void 0:M.pts;if(!(k!=null&&k[v])||!k[v+1])throw Error(`Missing paving axis ${x}/${g}/${v}`);return{value:new To(...k[v],...k[v+1])}}return{segment:b,uniforms:{uLaneA:r,uLaneB:l,uRectA:c,uRectB:d,uRectC:p,uMatA:w,uMatAcross:h}}}const ah=`
#include <packing>
uniform sampler2D tDepth; uniform sampler2D tShadow; uniform mat4 uInvViewProj; uniform mat4 uShadowMat; uniform vec3 uCam;
uniform vec3 uSunDir; uniform vec3 uSunColor; uniform float uFrame; uniform float uGain; uniform float uBias; uniform float uHaze;
uniform vec4 uAirA[${Re.air}]; uniform vec4 uAirB[${Re.air}]; uniform float uTime; uniform float uNear; uniform float uFar;
varying vec2 vUv;
${d1}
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
  for (int i = 0; i < ${Re.air}; i++) {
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
  for (int i = 0; i < ${Re.air}; i++) {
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
}`;class rh{constructor(o,t,n,s){i0(this,"rt");i0(this,"mat");i0(this,"frame",0);i0(this,"invVP",new Xe);wa("shaft air boxes",s.length,Re.air),this.rt=Pn(o,t);const a=Array.from({length:Re.air},()=>new To),r=Array.from({length:Re.air},()=>new To);s.forEach((l,c)=>{a[c].set(l.cx,l.cz,l.halfLen,l.halfWidth),r[c].set(l.ax,l.az,l.density,l.height)}),this.mat=mn(ah,{tDepth:{value:null},tShadow:{value:null},uInvViewProj:{value:this.invVP},uShadowMat:{value:new Xe},uCam:{value:new et},uSunDir:{value:new et},uSunColor:{value:new k0},uFrame:{value:0},uGain:{value:1},uBias:{value:3e-4},uHaze:{value:15e-5},uTime:{value:0},uNear:{value:.05},uFar:{value:400},uAirA:{value:a},uAirB:{value:r}},{STEPS:String(n)})}setSteps(o){this.mat.defines.STEPS=String(o),this.mat.needsUpdate=!0}resize(o,t){this.rt.setSize(o,t)}render(o,t,n,s,a,r){const l=s.shadow.map;if(!l)return!1;const c=this.mat.uniforms;return this.invVP.copy(t.projectionMatrix).multiply(t.matrixWorldInverse).invert(),c.tDepth.value=n,c.tShadow.value=l.texture,c.uShadowMat.value.copy(s.shadow.matrix),c.uCam.value.copy(t.position),c.uSunDir.value.copy(s.position).sub(s.target.position).normalize(),c.uSunColor.value.copy(a),c.uFrame.value=this.frame++%32,c.uTime.value=performance.now()/1e3,c.uNear.value=t.near,c.uFar.value=t.far,c.uGain.value=r,c.uBias.value=Math.abs(s.shadow.bias)*1.5+2e-4,vn(o,this.mat,this.rt),!0}dispose(){this.rt.dispose()}}const ch=`
uniform sampler2D tColor; uniform sampler2D tDepth; uniform sampler2D tG; uniform mat4 uProj; uniform mat4 uProjInv; uniform float uFrame;
varying vec2 vUv;
${d1}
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
}`;class ih{constructor(o,t,n){i0(this,"rt");i0(this,"mat");i0(this,"frame",0);this.rt=Pn(o,t),this.mat=mn(ch,{tColor:{value:null},tDepth:{value:null},tG:{value:null},uProj:{value:new Xe},uProjInv:{value:new Xe},uFrame:{value:0}},{SSR_STEPS:String(n)})}resize(o,t){this.rt.setSize(o,t)}render(o,t,n,s,a){const r=this.mat.uniforms;r.tColor.value=n,r.tDepth.value=s,r.tG.value=a,r.uProj.value.copy(t.projectionMatrix),r.uProjInv.value.copy(t.projectionMatrixInverse),r.uFrame.value=this.frame++%16,vn(o,this.mat,this.rt)}dispose(){this.rt.dispose()}}const lh=`
uniform sampler2D tSrc; uniform float uMode; uniform float uScale;
varying vec2 vUv;
void main(){
  vec4 c = texture2D(tSrc, vUv);
  if (uMode > 0.5 && uMode < 1.5) c = vec4(vec3(pow(c.r, 0.45)), 1.0);
  if (uMode > 1.5) c = vec4(c.rgb * uScale, 1.0);
  gl_FragColor = vec4(c.rgb, 1.0);
}`;class hh{constructor(o,t){i0(this,"renderer");i0(this,"sceneRT");i0(this,"width",2);i0(this,"height",2);i0(this,"preset",ts.balanced);i0(this,"caps");i0(this,"ao",null);i0(this,"shafts",null);i0(this,"ssr",null);i0(this,"bloom");i0(this,"exposure",new nh);i0(this,"comp");i0(this,"debugMat",mn(lh,{tSrc:{value:null},uMode:{value:0},uScale:{value:1}}));i0(this,"airs",[]);i0(this,"sun",null);i0(this,"sunColor",new k0(1,1,1));i0(this,"shaftGain",1);i0(this,"flare",1);i0(this,"glareWorld",null);i0(this,"glareAmt",0);i0(this,"glareV",new et);i0(this,"hazeDensity",.03);i0(this,"hazeScale",1.1);i0(this,"preRender",[]);i0(this,"debug",null);i0(this,"fixedExposure",null);i0(this,"viewEV",0);i0(this,"sunUV",new et);i0(this,"sunTmp",new et);i0(this,"camera",null);i0(this,"shaftResV",new De(1,1));this.settings=t;const n=new Al({canvas:o,antialias:!1,powerPreference:"high-performance",stencil:!1,alpha:!1,preserveDrawingBuffer:!1});this.renderer=n,n.toneMapping=Gl,n.outputColorSpace=Tl,n.shadowMap.enabled=!0,n.shadowMap.type=El,n.shadowMap.autoUpdate=!1,n.autoClear=!0,n.setClearColor(0,1);const s=n.getContext(),a=typeof WebGL2RenderingContext<"u"&&s instanceof WebGL2RenderingContext;this.caps={webgl2:a,halfFloat:!!s.getExtension("EXT_color_buffer_half_float")||!!s.getExtension("EXT_color_buffer_float"),msaa:0,maxSamples:a?s.getParameter(s.MAX_SAMPLES):0}}setMergeHaze(){const o=H0.uSkyWarm.value,t=this.hazeScale;this.comp.setHaze(this.sunColor.r*t,this.sunColor.g*t*.8,this.sunColor.b*t*.5,o>0?this.hazeDensity*o:0)}setQuality(o){this.preset=o,this.build()}fit(o,t,n,s=1){let a=o*n,r=t*n;const l=this.preset.maxPixels,c=Math.min(1,Math.sqrt(l/(a*r)))*s;a=Math.max(2,Math.round(a*c)),r=Math.max(2,Math.round(r*c)),!(a===this.width&&r===this.height&&this.sceneRT)&&(this.width=a,this.height=r,this.renderer.setPixelRatio(1),this.renderer.setSize(a,r,!1),this.build())}build(){var d,p,w,h;const o=this.width,t=this.height,n=this.preset,s=Math.min(n.msaa,this.caps.maxSamples);this.caps.msaa=s,(d=this.sceneRT)==null||d.dispose();const a=new Dl(o,t);a.type=ql,this.sceneRT=new l2(o,t,{type:dr,format:Ec,count:2,samples:s,minFilter:e1,magFilter:e1,depthBuffer:!0,depthTexture:a,generateMipmaps:!1}),this.sceneRT.textures[0].name="hdr",this.sceneRT.textures[1].name="gbuf";const r=i=>[Math.max(2,Math.round(o*i)),Math.max(2,Math.round(t*i))];if((p=this.ao)==null||p.dispose(),this.ao=null,n.gtao!=="off"){const[i,m]=r(n.gtao==="half"?.5:1);this.ao=new Y5(i,m)}(w=this.shafts)==null||w.dispose();const[l,c]=r(n.rayScale);if(this.shafts=new rh(l,c,n.steps,this.airs),(h=this.ssr)==null||h.dispose(),this.ssr=null,n.ssr!=="off"){const[i,m]=r(n.ssr==="half"?.5:1);this.ssr=new ih(i,m,n.ssr==="full"?40:28)}this.bloom?this.bloom.resize(o,t):this.bloom=new K5(o,t),this.comp?this.comp.resize(o,t):this.comp=new eh(o,t),this.exposure.reset()}shaftRes(){return this.shafts&&this.shaftResV.set(this.shafts.rt.width,this.shafts.rt.height),this.shaftResV}setAirBoxes(o){this.airs=o,this.sceneRT&&this.build()}render(o,t,n){const s=this.renderer,a=this.settings();for(const h of this.preRender)h(s,o,t);this.camera=t,H0.uExpTex.value=this.exposure.texture,s.setRenderTarget(this.sceneRT),s.setClearColor(0,1),s.clear(!0,!0,!0),s.render(o,t);const r=this.sceneRT.depthTexture,l=this.sceneRT.textures[0],c=this.sceneRT.textures[1];let d=null;this.ao&&a.ao&&(this.ao.render(s,t,r,c),d=this.ao.rt.texture);let p=null;this.shafts&&a.shafts&&this.sun&&this.shafts.render(s,t,r,this.sun,this.sunColor,this.shaftGain)&&(p=this.shafts.rt.texture);let w=null;this.ssr&&a.reflections&&(this.ssr.render(s,t,l,r,c),w=this.ssr.rt.texture),this.setMergeHaze(),this.comp.mergeInputs(s,l,c,d,p,w,r,t,this.shaftRes()),this.finishFrom(this.comp.merged.texture,n,a),s.setRenderTarget(null)}finishFrom(o,t,n){var l;const s=this.renderer;if(this.bloom.render(s,o,this.width,this.height),this.exposure.render(s,this.comp.merged.texture,this.width,this.height,t.dt,this.sceneRT.textures[1]),this.debug){const c=this.debugMat.uniforms;let d=o;c.uMode.value=0,this.debug==="ao"&&this.ao?(d=this.ao.rt.texture,c.uMode.value=0):this.debug==="shafts"&&this.shafts?(d=this.shafts.rt.texture,c.uMode.value=2,c.uScale.value=1):this.debug==="g"?(d=this.sceneRT.textures[1],c.uMode.value=2,c.uScale.value=1):this.debug==="depth"?(d=this.sceneRT.depthTexture,c.uMode.value=1):this.debug==="ssr"&&this.ssr?(d=this.ssr.rt.texture,c.uMode.value=2):this.debug==="bloom"?(d=this.bloom.output,c.uMode.value=2,c.uScale.value=1):this.debug==="hdr"&&(d=this.sceneRT.textures[0],c.uMode.value=2,c.uScale.value=.3),c.tSrc.value=d,vn(s,this.debugMat,null);return}if(this.sunUV.set(0,0,0),this.sun&&this.camera){const c=this.sunTmp.copy(this.sun.position).sub(this.sun.target.position).normalize(),d=c.clone().multiplyScalar(300).add(this.camera.position).project(this.camera);new et(0,0,-1).applyQuaternion(this.camera.quaternion).dot(c)>0&&Math.abs(d.x)<.98&&Math.abs(d.y)<.98&&this.sunUV.set(d.x*.5+.5,d.y*.5+.5,1)}if(this.glareV.set(0,0,0),this.glareWorld&&this.glareAmt>0&&this.camera){const c=this.glareWorld.clone().project(this.camera),d=this.glareWorld.clone().sub(this.camera.position),p=new et(0,0,-1).applyQuaternion(this.camera.quaternion);d.dot(p)>0&&Math.abs(c.x)<.95&&Math.abs(c.y)<.95&&this.glareV.set(c.x*.5+.5,c.y*.5+.5,this.glareAmt)}const a=(l=this.camera)==null?void 0:l.position,r=a&&n.time==="midday"&&n.tone==="filmic"&&this.fixedExposure===null?1-Q0.smoothstep(Math.hypot(a.x+151.8,a.z-58.4),3.1,7):0;this.comp.finish(s,o,this.bloom.output,this.exposure.texture,{court:r,glare:this.glareV,gbuf:this.sceneRT.textures[1],sunUV:this.sunUV,sunCol:this.sunColor,flare:this.flare,ev:n.exposure+this.viewEV,bodycam:n.bodycam,sharp:n.sharpness,grain:n.grain?.019:0,time:t.time,tone:n.tone==="neutral"?0:1,auto:this.fixedExposure===null})}get mergedTexture(){return this.comp.merged.texture}renderHDR(o,t){const n=this.renderer,s=this.settings();for(const w of this.preRender)w(n,o,t);n.setRenderTarget(this.sceneRT),n.setClearColor(0,1),n.clear(!0,!0,!0),n.render(o,t);const a=this.sceneRT.depthTexture,r=this.sceneRT.textures[0],l=this.sceneRT.textures[1];let c=null;this.ao&&s.ao&&(this.ao.render(n,t,a,l),c=this.ao.rt.texture);let d=null;this.shafts&&s.shafts&&this.sun&&this.shafts.render(n,t,a,this.sun,this.sunColor,this.shaftGain)&&(d=this.shafts.rt.texture);let p=null;return this.ssr&&s.reflections&&(this.ssr.render(n,t,r,a,l),p=this.ssr.rt.texture),this.setMergeHaze(),this.comp.mergeInputs(n,r,l,c,d,p,a,t,this.shaftRes()),this.comp.merged.texture}}const Mn=Math.PI/180;function dh(e,o,t){const s=e.getTime()/864e5+24405875e-1-2451545,a=(280.46+.9856474*s)%360,r=(357.528+.9856003*s)%360*Mn,l=(a+1.915*Math.sin(r)+.02*Math.sin(2*r))*Mn,c=(23.439-4e-7*s)*Mn,d=Math.asin(Math.sin(c)*Math.sin(l)),p=Math.atan2(Math.cos(c)*Math.sin(l),Math.cos(l)),h=((280.46061837+360.98564736629*s)%360+t)*Mn-p,i=o*Mn,m=Math.sin(i)*Math.sin(d)+Math.cos(i)*Math.cos(d)*Math.cos(h),f=Math.asin(m),b=Math.atan2(Math.sin(h),Math.cos(h)*Math.sin(i)-Math.tan(d)*Math.cos(i))+Math.PI;return{elevation:f/Mn,azimuth:(b/Mn%360+360)%360}}function fh(e){const o=e.elevation*Mn,t=e.azimuth*Mn;return[Math.sin(t)*Math.cos(o),Math.sin(o),-Math.cos(t)*Math.cos(o)]}function uh(e){const o=Math.max(e,1.5),t=1/(Math.sin(o*Mn)+.15*Math.pow(o+3.885,-1.253)),s=[.115,.17,.27].map(r=>Math.exp(-r*t)),a=Math.max(...s);return[s[0]/a,s[1]/a,s[2]/a]}const ph={golden:{when:"2026-10-10T17:10:00Z",label:"Golden hour",horizon:[1,.6,.3],mid:[.36,.66,1],zenith:[.05,.3,.92],glow:[1,.52,.2],ground:[.22,.15,.11],sunPower:8.5,el:7.5,az:241},afternoon:{when:"2026-09-20T15:30:00Z",label:"Late afternoon",horizon:[.98,.84,.66],mid:[.6,.74,.95],zenith:[.2,.42,.95],glow:[1,.72,.4],ground:[.3,.24,.18],sunPower:9.5},midday:{when:"2026-10-10T11:00:00Z",label:"Photo light (midday)",horizon:[.72,.84,.98],mid:[.5,.68,.98],zenith:[.2,.4,.88],glow:[1,.92,.78],ground:[.34,.3,.25],sunPower:11}},ia={el:NaN,az:NaN},ns={el:NaN,az:NaN};function pi(e){const o=ph[e],t=dh(new Date(o.when),R5,W5);o.el!==void 0&&o.az!==void 0&&(t.elevation=o.el,t.azimuth=o.az),e==="golden"&&Number.isFinite(ns.el)&&Number.isFinite(ns.az)&&(t.elevation=ns.el,t.azimuth=ns.az),Number.isFinite(ia.el)&&(t.elevation=ia.el),Number.isFinite(ia.az)&&(t.azimuth=ia.az);const n=fh(t),s=new et(n[0],n[1],n[2]).normalize(),a=uh(e==="golden"?Math.min(t.elevation,H0.uSkyWarm.value>0?5.5:8.5):t.elevation),r=new k0(a[0],a[1],a[2]);return H0.uSunDir.value.copy(s),H0.uSunColor.value.copy(r),H0.uSunIntensity.value=o.sunPower*(.55+.45*Math.min(1,Math.sin(t.elevation*Math.PI/180)*3)),H0.uSkyHorizon.value.setRGB(...o.horizon),H0.uSkyMid.value.setRGB(...o.mid),H0.uSkyZenith.value.setRGB(...o.zenith),H0.uSkyGlow.value.setRGB(...o.glow),H0.uSkyGround.value.setRGB(...o.ground),{preset:e,sun:t,dir:s,colour:r}}const mh=`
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
}`,vh=`
varying vec3 vDir;
void main(){ vDir = position; vec4 p = modelViewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * vec4(p.xyz, 1.0); gl_Position.z = gl_Position.w * 0.99999; }`,mi=`
layout(location = 1) out highp vec4 gNormal;
varying vec3 vDir;
uniform vec3 uSunColor; uniform float uDisc; uniform float uSkyGain;
#ifdef MRT
uniform sampler2D uExpTex;
#endif
${mh}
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
}`;function vi(e,o){const t={};e?t.MRT="1":t.ENVCOOL="1",o&&(t.DISC="1",t.MOUNTAINS="1");const n=e?mi:mi.replace("layout(location = 1) out highp vec4 gNormal;","");return new qc({vertexShader:vh,fragmentShader:n,defines:t,uniforms:{uSunDir:H0.uSunDir,uSunColor:H0.uSunColor,uSkyHorizon:H0.uSkyHorizon,uSkyMid:H0.uSkyMid,uSkyGain:e?H0.uSkyGain:{value:1},uExpTex:H0.uExpTex,uSkyZenith:H0.uSkyZenith,uSkyGlow:H0.uSkyGlow,uSkyGround:H0.uSkyGround,uSkyWarm:H0.uSkyWarm,uDisc:{value:60}},side:Cl,depthWrite:!1,depthTest:!1,toneMapped:!1})}class gh{constructor(o){i0(this,"dome");i0(this,"cubeRT");i0(this,"cubeCam");i0(this,"capScene",new Dc);i0(this,"pmrem");i0(this,"envRT",null);this.renderer=o;const t=new Jo(1,3);this.dome=new V0(t,vi(!0,!0)),this.dome.renderOrder=-1e3,this.dome.frustumCulled=!1;const n=new V0(t,vi(!1,!1));n.frustumCulled=!1,this.capScene.add(n),this.cubeRT=new jl(128,{type:dr,generateMipmaps:!1}),this.cubeCam=new Rl(.1,10,this.cubeRT),this.pmrem=new Wl(o)}refreshEnvironment(o){this.cubeCam.update(this.renderer,this.capScene);const t=this.pmrem.fromCubemap(this.cubeRT.texture);this.envRT&&this.envRT.dispose(),this.envRT=t,o.environment=t.texture}follow(o){this.dome.position.copy(o.position),this.dome.scale.setScalar(100)}}class I0{constructor(){i0(this,"pos",[]);i0(this,"nor",[]);i0(this,"uv",[]);i0(this,"idx",[]);i0(this,"seeds",[]);i0(this,"seed",0);i0(this,"extra",{});i0(this,"extraSize",{})}get vertexCount(){return this.pos.length/3}addAttr(o,t){this.extra[o]||(this.extra[o]=new Array(this.vertexCount*t).fill(0),this.extraSize[o]=t)}vertex(o,t,n,s,a){const r=this.vertexCount;this.pos.push(o[0],o[1],o[2]),this.nor.push(t[0],t[1],t[2]),this.uv.push(n,s),this.seeds.push(this.seed);for(const l of Object.keys(this.extra)){const c=this.extraSize[l],d=a&&a[l]?a[l]:new Array(c).fill(0);for(let p=0;p<c;p++)this.extra[l].push(d[p])}return r}tri(o,t,n){this.idx.push(o,t,n)}quad(o,t,n,s,a=0,r=0,l){const c=ya(o,t,s),d=Math.hypot(t[0]-o[0],t[1]-o[1],t[2]-o[2]),p=Math.hypot(s[0]-o[0],s[1]-o[1],s[2]-o[2]),w=this.vertex(o,c,a,r,l),h=this.vertex(t,c,a+d,r,l),i=this.vertex(n,c,a+d,r+p,l),m=this.vertex(s,c,a,r+p,l);this.tri(w,h,i),this.tri(w,i,m)}quadUV(o,t,n,s,a,r,l,c){const d=ya(o,t,s),p=this.vertex(o,d,a[0],a[1]),w=this.vertex(t,d,r[0],r[1]),h=this.vertex(n,d,l[0],l[1]),i=this.vertex(s,d,c[0],c[1]);this.tri(p,w,h),this.tri(p,h,i)}box(o,t,n,s,a,r){this.quad([o,t,r],[s,t,r],[s,a,r],[o,a,r],o,t),this.quad([s,t,n],[o,t,n],[o,a,n],[s,a,n],-s,t),this.quad([s,t,r],[s,t,n],[s,a,n],[s,a,r],r,t),this.quad([o,t,n],[o,t,r],[o,a,r],[o,a,n],-n,t),this.quad([o,a,r],[s,a,r],[s,a,n],[o,a,n],o,-r),this.quad([o,t,n],[s,t,n],[s,t,r],[o,t,r],o,n)}obox(o,t,n,s,a,r,l,c){const d=-s,p=n,w=a/2,h=r/2,i=(v,k)=>[o+n*v+d*k,t+s*v+p*k],m=i(-w,-h),f=i(w,-h),b=i(w,h),x=i(-w,h),g=(v,k)=>this.quad([v[0],l,v[1]],[k[0],l,k[1]],[k[0],c,k[1]],[v[0],c,v[1]],0,l);g(f,m),g(b,f),g(x,b),g(m,x),this.quad([m[0],c,m[1]],[x[0],c,x[1]],[b[0],c,b[1]],[f[0],c,f[1]],0,0)}horizontal(o,t,n=!0,s,a=[]){const r=[...o];for(const h of a)r.push(...h);const l=o.map(h=>new De(h[0],h[1])),c=a.map(h=>h.map(i=>new De(i[0],i[1]))),d=us.triangulateShape(l,c),p=n?[0,1,0]:[0,-1,0],w=this.vertexCount;for(const h of r){const i=s?s(h[0],h[1]):[h[0],h[1]];this.vertex([h[0],t,h[1]],p,i[0],i[1])}for(const h of d){const i=r[h[0]],m=r[h[1]],f=r[h[2]];(m[0]-i[0])*(f[1]-i[1])-(m[1]-i[1])*(f[0]-i[0])<0===n?this.tri(w+h[0],w+h[1],w+h[2]):this.tri(w+h[0],w+h[2],w+h[1])}}merge(o){const t=this.vertexCount;this.pos.push(...o.pos),this.nor.push(...o.nor),this.uv.push(...o.uv),this.seeds.push(...o.seeds);for(const n of o.idx)this.idx.push(n+t)}build(){const o=new Fo;o.setAttribute("position",new ye(this.pos,3)),o.setAttribute("normal",new ye(this.nor,3)),o.setAttribute("uv",new ye(this.uv,2)),o.setAttribute("aSeed",new ye(this.seeds,1));for(const t of Object.keys(this.extra))o.setAttribute(t,new ye(this.extra[t],this.extraSize[t]));return o.setIndex(this.vertexCount>65535?new h2(this.idx,1):new d2(this.idx,1)),o.computeBoundingSphere(),o.computeBoundingBox(),o}}function ya(e,o,t){const n=o[0]-e[0],s=o[1]-e[1],a=o[2]-e[2],r=t[0]-e[0],l=t[1]-e[1],c=t[2]-e[2];let d=s*c-a*l,p=a*r-n*c,w=n*l-s*r;const h=Math.hypot(d,p,w)||1;return d/=h,p/=h,w/=h,[d,p,w]}const wh=`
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
`,xh=`
varying vec3 vPWorld;
varying vec3 vPNormal;
varying vec2 vPUv;
varying float vPSway;
varying float vPSeed;
attribute float aSeed;
uniform float uTime;
uniform float uWind;
`,bh=`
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
    vec2 footPos = vec2(${mo.foot.join(",")});
    vec2 climb = normalize(vec2(${mo.toward.join(",")}) - footPos);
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
      vec2 foot = vec2(${mo.foot.join(",")});
      vec2 up = normalize(vec2(${mo.toward.join(",")}) - foot);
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
      vec2 origin = vec2(${Ls.axis.origin.join(",")});
      vec2 alongBed = normalize(vec2(${Ls.axis.along.join(",")}));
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
`;function P0(e){const o={color:16777215,roughness:1,metalness:0,...e.params??{}},t=e.physical?new Ll({...o,clearcoat:1}):new Fl(o);return t.shadowSide=No,t.onBeforeCompile=n=>{if(n.uniforms.uTime=H0.uTime,n.uniforms.uWind=H0.uWind,n.uniforms.uSunDir=H0.uSunDir,n.uniforms.uSunColor=H0.uSunColor,n.uniforms.uBounce=H0.uBounce,n.uniforms.uProbeOn=H0.uProbeOn,n.uniforms.uProbeA=H0.uProbeA,n.uniforms.uProbeB=H0.uProbeB,n.uniforms.uProbeC=H0.uProbeC,n.uniforms.uProbeD=H0.uProbeD,n.uniforms.uProbeOrigin=H0.uProbeOrigin,n.uniforms.uProbeSize=H0.uProbeSize,n.uniforms.uPcss=H0.uPcss,n.uniforms.uFlash=H0.uFlash,n.uniforms.uCoverA=H0.uCoverA,n.uniforms.uCoverB=H0.uCoverB,n.uniforms.uGroundBounce=H0.uGroundBounce,n.uniforms.uSkyWarm=H0.uSkyWarm,e.uniforms)for(const d of Object.keys(e.uniforms))n.uniforms[d]=e.uniforms[d];n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
${xh}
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
${wh}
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
      #endif`);const r=e.key==="stucco"||e.key==="stuccoWarm"?"ELENA_LIME":e.key==="painted"?"ELENA_JAMB":e.key==="terracotta"?"ELENA_LANDING":e.key==="timberDark"?"ELENA_RAIL":e.key==="leaves"||e.key==="foliagecore"?"ELENA_UNDERPLANT":e.key==="ground"||e.key==="elena-corner-drain"?"ELENA_CROSSING":"",c=(e.key==="painted"||e.key==="ground"||e.key==="elena-aggregate"?`#define ELENA_RISE
`:"")+bh;s=s.replace("#include <lights_fragment_maps>",r?`#define ${r}
`+c:c),s=s.replace("#include <opaque_fragment>",`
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
       gNormal = vec4(octEnc(normal), material.roughness${e.translucency||e.key==="foliagecore"?" + 2.0":""}, ${e.transparent?"0.0":"g_sunVis"});`),n.fragmentShader=s},t.customProgramCacheKey=()=>e.key,t}function v0(e){let o=e>>>0;return()=>{o=o+1831565813>>>0;let t=o;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}function gs(e){let o=2166136261;for(let t=0;t<e.length;t++)o^=e.charCodeAt(t),o=Math.imul(o,16777619);return o>>>0}function A(e,o,t){return o+(t-o)*e()}function L0(e,o,t){const[n,s]=ae(e,o);return new et(n,t,s)}const ue=e=>[e.x,e.y,e.z];function qt(e,o,t,n,s=n,a=6){const r=t.clone().sub(o).normalize(),l=r.clone().cross(Math.abs(r.y)>.9?new et(1,0,0):new et(0,1,0)).normalize(),c=r.clone().cross(l),d=p=>l.clone().multiplyScalar(Math.cos(p*2*Math.PI/a)).addScaledVector(c,Math.sin(p*2*Math.PI/a));for(let p=0;p<a;p++){const w=d(p),h=d(p+1);if(a>=6&&n>=.01)for(const[i,m,f]of[[o,n,-1],[t,s,1]]){const b=ue(r.clone().multiplyScalar(f)),x=e.vertex(ue(i),b,0,0),g=v=>e.vertex(ue(i.clone().addScaledVector(v,m)),b,v.dot(l)*m,v.dot(c)*m);e.tri(x,g(f>0?w:h),g(f>0?h:w))}e.quad(ue(o.clone().addScaledVector(w,n)),ue(o.clone().addScaledVector(h,n)),ue(t.clone().addScaledVector(h,s)),ue(t.clone().addScaledVector(w,s)))}}const Vn=(e,o,t)=>new et(o*Math.cos(e),t,o*Math.sin(e));function vr(e,o,t,n){function s(c,d,p){t(c,d,.005,.0015,3);const w=e()*.5;for(let h=0;h<11;h++){const i=h*2.4+d.x*.9,m=h%2===0||o>=.75,f=.06+e()*.085,b=.023+e()*.025,x=.035+e()*.086,g=.045+e()*.075,v=w+.18*e();m&&n(c.clone().lerp(d,h/10),i,f,b,x,g,v)}if(p&&e()<.34)for(let h=0;h<6;h++)n(d,h*1.047,.044,.03,.055+e()*.029,.025,p)}function a(c,d,p,w,h=0){for(let i=0;i<8;i++){const m=i*2.4+d,f=c.clone().add(Vn(m,w*.58,p*(.34+e()*.31)));t(c,f,.017,.006,5);for(let b=0;b<5;b++){const x=m+b*.91-1.82,g=f.clone().add(Vn(x,w*(.34+e()*.45),p*(.08+e()*.35)));s(f,g,h)}}}function r(c,d,p,w){t(c,d,.026,.017),t(d,p,.018,.009);for(let h=0;h<8;h++){const i=p.clone().lerp(d,e()**2),m=i.clone().add(Vn(2.4*h,.19+e()*.24,e()*.45-.12));t(i,m,.009,.004,4);for(let f=0;f<4;f++)s(m,m.clone().add(Vn(f*1.57,.12+e()*.15,e()*.43-.22)),w)}}function l(c,d,p){t(c,d,.133,.085,9);for(const w of p)t(d,w,.078,.051,9);for(let w=0;w<13;w++){const h=p[w%p.length],i=h.clone().add(Vn(w*2.4,.23+e()*.23,.04+e()*.2)),m=i.clone().add(Vn(w*2.4+.38,.39+e()*.64,.11+e()*.84));t(h,i,.042,.03),t(i,m,.03,.013);for(let f=0;f<12;f++){const b=m.clone().add(Vn(f*2.4,.52,e()*.83-.31));t(m,b,.014,.004,4);for(let x=0;x<6;x++)s(b,b.clone().add(Vn(x,.28,e()*.55-.26)),0)}}}return{climber:r,shrub:a,tree:l}}const gi=new et(0,1,0),w1=(e,o,t)=>new et(o*Math.cos(e),t,o*Math.sin(e));function yh(e,o){const t=new no;t.name="W1-planting";let n=v0(3090);const s=new I0,a=new I0,r=new I0;function l(b,x,g,v,k,z,M,u=2){const y=w1(x+Math.PI/2,1,0),S=w1(x,g,k);s.seed=M;const P=y.clone().multiplyScalar(8e-4);let T=[b.clone().sub(P),b,b.clone().add(P)];for(let E=1;E<=u;E++){const _=E/u,I=b.clone().addScaledVector(S,_).addScaledVector(gi,-z*_*_),G=v*(.035+.965*Math.sin(_*Math.PI)**.64),q=I.clone().addScaledVector(gi,-.24*G),R=[q.clone().addScaledVector(y,-G),I,q.clone().addScaledVector(y,G)];for(let D=0;D<2;D++)s.quadUV(ue(T[D]),ue(R[D]),ue(R[D+1]),ue(T[D+1]),[D/2,(E-1)/u],[D/2,_],[(D+1)/2,_],[(D+1)/2,(E-1)/u]);T=R}}const{climber:c,shrub:d,tree:p}=vr(()=>n(),o,(b,x,g,v,k)=>{if(qt(a,b,x,Math.max(g,.007),Math.max(v,.0035),k),k===5&&b.y<.69)for(let z=1;z<=6;z++)l(b.clone().lerp(x,z/7),z*2.4+x.z,.118,.052,.095,.064,.29)},(b,x,g,v,k,z,M)=>{const u=M>.7?.93:b.y>1.55?1.57:1.17;l(b,x,g*u,v*u,k,z*u,M)});for(let b=11.82;b<25.6;b+=.245+n()*.1)d(L0(b,-1.31,.678),b,.59+.19*n(),.22);n=v0(4094428816);for(const[b,x,g]of[[11.96,1.72,.91],[13.3,1.44,.91],[15.5,1.49,.91],[17.7,1.82,.91],[20.7,1.64,.91],[22.43,1.67,.91],[25,1.6,.78]]){const v=L0(b,-1.76,.67);for(let k=-2;k<=2;k++){const z=v.clone().lerp(L0(b+k*.38,-1.68,.69+x),.62),M=L0(b+k*.43,-1.73+n()*.14,.67+x+n()*.37);c(v,z,M,g)}}n=v0(3092);for(let b=-3;b<=3;b++)c(L0(28.25,-1.76,.68),L0(28.25+b*.18,-1.8,1.46),L0(28.25+b*.41,-1.69,1.87+.17*n()),.91);n=v0(3685289768);for(const b of[19.13,23.93,24.33]){const x=L0(b,-1.4,1.43+n()*.35);qt(a,L0(b+.09,-1.39,.67),x,.038,.023);for(let g=0;g<23;g++)l(x,g*2.4,.3+n()*.25,.078,.26+n()*.48,.14+g*.04,.735,8)}n=v0(687629809);const w=L0(7.5,-2.03,2.36);qt(r,L0(7.26,-1.85,1.37),w,.165,.121,9);for(let b=0;b<17;b++){const x=b*2.4,g=w.clone().add(w1(x,.48,.71-b*.056));qt(a,w,g,.026,.015);for(let v=-8;v<=8;v++)l(g,x+v*.123,.69-.003*v*v,.047,.75-b*.044,.25+n()*.31,.33+n()*.29,4)}n=v0(2770714907);for(let b=6.57;b<8.82;b+=.31)d(L0(b,-1.3,1.38),b,.19,.24,.81);n=v0(724199201);const h=L0(11.84,-1.65,1.31);qt(r,L0(11.82,-1.54,.684),h,.14,.109,9);for(let b=0;b<19;b++){const x=b*2.4,g=.63+.15*n(),v=.95-.032*b;let k=h;for(let z=1;z<=20;z++){const M=z/20,u=h.clone().add(w1(x,g*M,v*M-.38*M*M));if(qt(a,k,u,.009,.007,3),z>=3)for(const y of[-1,1])l(u,x+y*1.12,.176*Math.sin(M*2.99),.011,.088,.045,.24);k=u}}n=v0(1164211280);for(const b of[11.68,12.18,12.7,13.27,13.82,15.8,16.48,22.81,24.26])d(L0(b,-1.53,.68),b,(b<14?1.51:.91)+.39*n(),.35,b<13?.81:.91);n=v0(3090);for(const b of[12.03,12.57,13.07,13.62,14.07])d(L0(b,-1.43,.68),b,1.39+n()*.38,.29);n=v0(1925033327);const i=L0(13.43,2.26,2.57);p(L0(13.75,2.33,0),i,[L0(13.04,2.37,3.15),L0(13.79,2.13,2.96),L0(13.39,1.76,3.34)]);const m=P0({key:"W1-garden",translucency:!0,surface:`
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
}`});m.side=No;const f=new V0(s.build(),m);f.name="W1-garden",f.castShadow=f.receiveShadow=!0,t.add(f);for(const[b,x,g]of[["W1-bark",a,e.bark],["W1-palmBark",r,e.palmBark]]){const v=new V0(x.build(),g);v.name=b,v.castShadow=v.receiveShadow=!0,t.add(v)}return t.userData.dispose=()=>{t.removeFromParent();for(const b of t.children)b instanceof V0&&b.geometry.dispose();m.dispose()},t}const Z1=N0(ae(0,0),[22.77,45.73]),As=(e,o=0)=>ot(Z1,e,-o);function Zn(e,o){const[t,n]=w0(Z1,e,o);return[t,-n]}const Kn=e=>.85-.04*Ve((e-2)/42,0,1),Nn=[1.35,2.8],Ma=Nn[0]-.38,K1=e=>{const o=Ve((1.56-e)/.56,0,1);return Nn[0]-(Nn[0]-Ma)*o*o},k2=(e,o)=>ge(e)-.39*Ve((o-1)/4.3,0,1);function Mh(e,o){const[t,n]=Zn(e,o);if(!(t<-2||t>53||n<-2.4||n>10.5)){if(t>44){const[s,a]=mr(e,o);if(s>=K1(a)&&s<=Nn[1]&&a>=1&&a<=5.3)return k2(s,a);if(s<=0&&Math.abs(a)<=1)return Kn(t)}if(n<=1.85||Bo(e,o)[0]<=2&&t<2)return Kn(t)}}function kh(e,o){const[t,n]=Zn(e,o);if(t<-1.45||t>53||n<-1.83||n>10.5)return!1;if(t<47.75&&n<1.72)return!0;if(t<2){const[r,l]=Bo(e,o);return r<2.35&&Math.abs(l)<.77}if(t<44)return!1;const[s,a]=mr(e,o);return s<=.05&&Math.abs(a)<.76||s>K1(a)+.2&&s<Nn[1]-.2&&a>.65&&a<5.05}const qs=[{id:"6165501UF1366N_part1",floors:1,ring:[[-195.13,16.11],[-195.63,15.28],[-192.01,13.19],[-191.57,14.07],[-191.19,14.76],[-193.54,16.05],[-194.78,16.74]],holes:[],passage:null},{id:"6165501UF1366N_part2",floors:2,ring:[[-201.87,39.91],[-201.94,39.79],[-206.47,32.16],[-206.35,32.09],[-206.48,31.87],[-206.18,31.7],[-202.36,29.43],[-198.69,27.24],[-194.93,25],[-194.84,25.17],[-194.47,24.95],[-189.97,32.55],[-189.88,32.67]],holes:[],passage:null},{id:"6165501UF1366N_part3",floors:2,ring:[[-220.13,19.54],[-221.62,16.99],[-220.98,16.62],[-219.88,15.97],[-213.63,11.98],[-211.9,14.84],[-218.11,18.93],[-219.35,19.67],[-219.86,19.98]],holes:[],passage:"North row alley, Dalí end"},{id:"6165501UF1366N_part4",floors:2,ring:[[-220.98,16.62],[-223.53,12.31],[-223.37,12.22],[-223.47,12.05],[-223.26,11.96],[-225.54,8.06],[-221.69,5.8],[-218.08,3.67],[-217.93,3.58],[-217.48,4.41],[-213.98,2.35],[-214.48,1.5],[-214.26,1.38],[-210.45,-.87],[-206.56,-3.16],[-206.11,-2.38],[-202.74,-4.45],[-203.28,-5.34],[-199.45,-7.56],[-199.3,-7.33],[-195.33,-9.57],[-193.34,-6.02],[-193.14,-6.1],[-192.91,-6.24],[-191.26,-3.47],[-190.8,-2.71],[-190.38,-2.01],[-197.58,2.35],[-198.38,2.83],[-199.01,1.77],[-202.24,3.74],[-201.59,4.8],[-207.84,8.58],[-209.46,9.57],[-210.14,8.41],[-213.32,10.38],[-212.69,11.41],[-213.63,11.98],[-219.88,15.97]],holes:[],passage:null},{id:"6165501UF1366N_part5",floors:2,ring:[[-198.73,18.24],[-198.83,18.08],[-202.75,20.43],[-203.01,20.59],[-203.4,19.85],[-206.82,21.88],[-206.32,22.6],[-206.35,22.62],[-207.53,23.31],[-210.14,24.86],[-210.42,25.02],[-210.5,24.91],[-214.22,27.11],[-216.39,23.65],[-216.89,23.94],[-219.35,19.67],[-218.11,18.93],[-211.9,14.84],[-211.18,14.4],[-210.61,15.35],[-207.73,13.65],[-207.25,13.36],[-207.75,12.49],[-207.95,12.16],[-207.76,12.04],[-200.08,7.46],[-199.45,8.53],[-196.22,6.63],[-196.61,5.95],[-188.52,1.11],[-186,5.34],[-186.48,5.63],[-185.74,6.88],[-184.28,9.32],[-187.71,11.38],[-187.62,11.53],[-187.5,11.75],[-189.03,12.63],[-191.57,14.07],[-192.01,13.19],[-195.63,15.28],[-195.13,16.11]],holes:[],passage:null},{id:"6165501UF1366N_part6",floors:2,ring:[[-188.52,1.11],[-195.76,5.43],[-195.96,5.09],[-197.58,2.35],[-190.38,-2.01]],holes:[],passage:"North row alley"},{id:"6264401UF1366S_part2",floors:1,ring:[[-119.99,118.82],[-121.03,119.51],[-122.55,116.73],[-121.64,116.21]],holes:[],passage:null},{id:"6264401UF1366S_part3",floors:2,ring:[[-159.87,139.03],[-162.45,134.66],[-162.14,134.5],[-164.29,130.77],[-160.61,128.69],[-160.76,128.43],[-160.69,128.39],[-157.02,126.14],[-156.85,126.02],[-156.5,126.7],[-152.83,124.5],[-153.13,123.98],[-152.95,123.86],[-149.32,121.69],[-152.18,117.07],[-144.51,112.45],[-146.42,109.2],[-139,104.67],[-136.57,108.71],[-144.11,113.15],[-141.75,117.2],[-137.75,114.73],[-137.46,115.33],[-134.19,113.33],[-134.55,112.67],[-130.71,110.57],[-130.81,110.36],[-126.84,108.03],[-124.52,112.05],[-124.17,111.86],[-121.64,116.21],[-122.55,116.73],[-121.03,119.51],[-119.99,118.82],[-117.45,123.3],[-117.78,123.49],[-115.38,127.35],[-119.22,129.77],[-119.31,129.58],[-123.01,131.81],[-123.14,131.89],[-123.56,131.19],[-126.93,133.2],[-126.49,133.91],[-126.74,134.07],[-130.58,136.36],[-134.29,138.57],[-138.26,140.95],[-141.84,143.09],[-141.93,143.14],[-142.37,142.42],[-145.8,144.47],[-145.3,145.32],[-145.75,145.59],[-149.14,147.62],[-149.39,147.77],[-149.48,147.36],[-153.18,149.62],[-155.33,145.99],[-155.61,146.19],[-158.24,141.78],[-157.23,141.25],[-158.94,138.52]],holes:[[[-131.45,125.65],[-130.92,126.63],[-127.27,124.44],[-127.79,123.57],[-127.01,123.25],[-128.68,120.3],[-129.45,120.73],[-129.93,119.79],[-133.55,121.96],[-132.97,123.01],[-136.95,125.37],[-138.54,122.53],[-146.27,127.16],[-144.53,129.88],[-148.45,132.25],[-149.03,131.18],[-152.57,133.27],[-152.05,134.3],[-152.81,134.67],[-151.15,137.6],[-150.26,137.12],[-149.8,137.96],[-146.32,135.87],[-146.88,134.87]]],passage:null},{id:"6264501UF1366S_part1",floors:2,ring:[[-112.4,125.86],[-124.08,106.29],[-116.64,101.87],[-117.32,100.67],[-115.53,99.62],[-113.21,98.27],[-112.53,99.32],[-105.42,95.06],[-106.08,93.9],[-101.92,91.38],[-101.24,92.53],[-97.85,90.4],[-93.95,87.95],[-88.71,96.87],[-87.45,99.02],[-87.15,99.53],[-82.3,107.7],[-86.19,110.11],[-89.54,112.18],[-88.93,113.23],[-89.16,113.37],[-92.89,115.58],[-93.07,115.69],[-93.61,114.64],[-97.21,116.77],[-100.93,118.97],[-100.3,120.07],[-100.43,120.14],[-104.22,122.38],[-104.43,122.5],[-104.94,121.4],[-108.65,123.62]],holes:[[[-96.71,101.13],[-99.62,102.92],[-99.35,103.36],[-108.04,108.61],[-108.28,108.12],[-111.38,109.98],[-109.74,112.78],[-106.69,110.99],[-107,110.46],[-98.22,105.16],[-97.87,105.71],[-95,103.95]]],passage:null},{id:"6264501UF1366S_part2",floors:2,ring:[[-107.55,91.45],[-108.69,92.14],[-109.47,90.86],[-109.83,91.09],[-111.1,89.06],[-110.6,88.75],[-111.28,87.65],[-111.69,87.91],[-112.91,86],[-112.56,85.77],[-113.25,84.44],[-103.14,78.37],[-102.43,79.57],[-102.03,79.33],[-100.84,81.38],[-101.3,81.65],[-100.99,82.18],[-100.62,82.84],[-100.12,82.56],[-98.98,84.59],[-99.3,84.77],[-98.59,86.02],[-99.88,86.81]],holes:[],passage:null},{id:"6265201UF1366N_part1",floors:1,ring:[[-172.64,36.25],[-173.11,35.51],[-169.89,33.43],[-169.4,34.22],[-169,34.82],[-168.79,35.13],[-172.04,37.22]],holes:[],passage:null},{id:"6265201UF1366N_part2",floors:2,ring:[[-192.99,63.15],[-194.53,60.39],[-193.6,59.81],[-187.27,56.03],[-185.6,58.87],[-191.9,62.63]],holes:[],passage:"Calle Elena, Dalí end"},{id:"6265201UF1366N_part3",floors:2,ring:[[-194.53,60.39],[-197.18,56.09],[-196.83,55.92],[-199.13,52.23],[-195.25,49.93],[-195.38,49.75],[-191.69,47.49],[-191.55,47.41],[-191.15,48.15],[-187.81,46.15],[-188.23,45.4],[-187.94,45.24],[-184.13,43.08],[-187.07,38.36],[-183.22,36.04],[-179.41,33.73],[-177.6,36.7],[-176.51,38.49],[-176.45,38.58],[-172.64,36.25],[-172.04,37.22],[-168.79,35.13],[-169,34.82],[-169.4,34.22],[-169.17,34.08],[-165.46,31.77],[-161.63,29.31],[-159.26,33.27],[-156.58,37.52],[-156.53,37.61],[-157.33,38.12],[-163.54,41.78],[-164.47,42.33],[-165.14,41.21],[-168.39,43.17],[-167.68,44.37],[-171.68,46.73],[-173.32,43.94],[-180.93,48.45],[-179.25,51.31],[-183.18,53.63],[-183.81,52.55],[-187.15,54.55],[-186.53,55.6],[-187.27,56.03],[-193.6,59.81]],holes:[],passage:null},{id:"6265201UF1366N_part4",floors:2,ring:[[-187.93,71.05],[-190.1,67.33],[-190.39,67.52],[-192.99,63.15],[-191.9,62.63],[-185.6,58.87],[-184.94,58.22],[-184.36,59.2],[-181.02,57.26],[-181.61,56.23],[-166.13,47.06],[-165.6,47.98],[-162.3,46.08],[-162.9,45.02],[-161.97,44.48],[-155.58,40.95],[-154.75,40.43],[-152.13,44.6],[-152.47,44.73],[-150.01,48.72],[-153.82,50.96],[-154.09,51.12],[-154.24,50.96],[-157.84,53.13],[-158.36,52.25],[-161.82,54.33],[-161.15,55.18],[-161.31,55.28],[-165.14,57.54],[-165.23,57.59],[-165.4,57.33],[-169.02,59.62],[-172.79,62],[-176.63,64.42],[-176.7,64.46],[-177.18,63.79],[-180.64,65.86],[-180.04,66.68],[-180.26,66.81],[-184.01,69.08],[-184.31,68.73]],holes:[],passage:null},{id:"6265201UF1366N_part5",floors:2,ring:[[-154.75,40.43],[-155.58,40.95],[-161.97,44.48],[-163.54,41.78],[-157.33,38.12],[-156.53,37.61],[-155.79,37.17],[-154.06,40]],holes:[],passage:"Calle Elena covered walkway"},{id:"6265201UF1366N_part6",floors:1,ring:[[-198.92,43.75],[-200.45,41.13],[-192.72,36.51],[-190.4,40.51],[-194.37,42.94],[-198.06,45.2]],holes:[],passage:null},{id:"6265401UF1366N_part1",floors:2,ring:[[-149.83,1.57],[-145.45,8.78],[-148.26,10.52],[-152.6,3.41],[-152.42,3.3]],holes:[],passage:"Walk-through from Isabel de Oyarzábal"},{id:"6265401UF1366N_part2",floors:2,ring:[[-129.62,41.86],[-130.19,40.92],[-134.08,34.22],[-131.27,32.56],[-127.46,39.35],[-126.97,40.16],[-126.58,40.93],[-129.28,42.44]],holes:[],passage:"Walk-through from Cervantes"},{id:"6265401UF1366N_part3",floors:2,ring:[[-155.95,26.52],[-151.46,23.88],[-151.61,23.59],[-153.87,19.79],[-154.74,20.31],[-156.79,16.88],[-156.05,16.44],[-160.67,8.75],[-160.33,8.53],[-156.64,6.31],[-156.86,5.97],[-152.6,3.41],[-148.26,10.52],[-147.74,11.38],[-148.62,11.92],[-148.87,12.01],[-146.88,15.38],[-146.85,15.43],[-145.6,14.67],[-143.29,18.53],[-145.97,20.14],[-141.37,27.89],[-138.75,26.26],[-136.42,30.22],[-137.44,30.77],[-135.57,34.24],[-134.47,33.56],[-134.08,34.22],[-130.19,40.92],[-129.62,41.86],[-134.03,44.46],[-134.28,44.04],[-137.87,46.22],[-140.03,42.67],[-140.39,42.89],[-142.91,38.77],[-141.97,38.22],[-143.96,34.8],[-144.59,35.22],[-147.05,31.37],[-151.55,34.27]],holes:[],passage:null},{id:"6265401UF1366N_part4",floors:2,ring:[[-126.97,40.16],[-127.46,39.35],[-131.27,32.56],[-131.68,31.87],[-130.78,31.34],[-132.73,28],[-133.78,28.62],[-143.05,13.03],[-141.98,12.41],[-143.91,9.16],[-144.87,9.74],[-145.45,8.78],[-149.83,1.57],[-148.06,.58],[-145.41,-.9],[-145.25,-.59],[-141.35,-2.94],[-139.3,.39],[-139.11,.69],[-138.97,.93],[-139.14,1.03],[-137,4.56],[-136.78,4.91],[-137.43,5.32],[-135.52,8.38],[-134.92,8.01],[-134.59,8.58],[-132.52,12.12],[-132.49,12.16],[-132.68,12.27],[-130.4,16.05],[-128.19,19.72],[-128.06,19.92],[-127.88,19.82],[-125.73,23.56],[-125.6,23.78],[-126.22,24.18],[-124.17,27.53],[-123.4,27.04],[-123.34,27.14],[-121.19,30.83],[-121.03,31.1],[-121.24,31.21],[-119.1,34.92],[-122.76,37.05],[-122.57,37.42],[-122.51,37.58]],holes:[],passage:null},{id:"6265501UF1366N_part2",floors:2,ring:[[-132.97,-5.39],[-136.36,-11.13],[-132.7,-13.42],[-134.36,-16.34],[-131.54,-17.88],[-133.19,-20.59],[-140.3,-32.27],[-142.01,-35.19],[-144.84,-33.38],[-146.63,-36.27],[-148.32,-39.21],[-144.18,-41.67],[-142.29,-42.74],[-138.9,-37.11],[-137.37,-38.05],[-133.86,-32.24],[-133.92,-32.2],[-132.35,-29.27],[-132.73,-29.06],[-131.04,-26.14],[-130.5,-26.45],[-127.05,-20.56],[-128.34,-19.74],[-129.68,-18.96],[-126.38,-13.15],[-126.98,-12.78],[-125.37,-9.89]],holes:[],passage:null},{id:"6265601UF1366N_part1",floors:2,ring:[[-145.09,70],[-147.61,65.7],[-147.27,65.52],[-149.7,61.55],[-145.77,59.2],[-145.67,59.35],[-142.18,57.24],[-141.95,57.1],[-141.76,57.55],[-138.13,55.46],[-138.48,54.88],[-138.42,54.85],[-134.68,52.65],[-134.61,52.81],[-130.74,50.47],[-126.97,48.19],[-127.04,48.07],[-123.18,45.76],[-123.07,45.7],[-122.65,46.47],[-122.54,46.4],[-119.28,44.44],[-119.83,43.5],[-119.62,43.38],[-115.88,41.28],[-115.74,41.2],[-115.62,41.36],[-114.83,40.86],[-115.15,40.37],[-113.29,39.26],[-113.1,39.76],[-111.98,39.14],[-109.84,42.91],[-109.49,42.67],[-106.94,47.03],[-107.8,47.54],[-106.22,50.3],[-105.31,49.72],[-102.73,54.14],[-103.01,54.29],[-100.85,57.98],[-101.83,58.54],[-101.51,59.12],[-103.46,60.19],[-103.79,59.65],[-104.53,60.1],[-104.34,60.4],[-104.47,60.47],[-108.29,62.7],[-108.35,62.74],[-108.74,61.91],[-112.26,63.95],[-111.74,64.76],[-112,64.92],[-115.74,67.12],[-113.21,71.25],[-112.95,71.66],[-113.42,71.94],[-113.18,72.36],[-115.25,73.56],[-115.48,73.18],[-118.11,74.79],[-117.91,75.14],[-119.97,76.32],[-120.14,76.02],[-120.6,76.29],[-123.35,71.79],[-127.16,74.08],[-130.65,76.13],[-134.32,78.26],[-134.17,78.5],[-138.19,80.85],[-140.57,76.91],[-140.88,77.08],[-143.41,72.68],[-142.5,72.17],[-144.11,69.4]],holes:[[[-122.73,63.91],[-121.33,63.04],[-121.51,62.74],[-119.68,61.56],[-119.44,61.94],[-118.99,61.66],[-120.65,58.91],[-116.79,56.54],[-116.23,57.47],[-112.75,55.36],[-113.28,54.48],[-112.55,54.04],[-114.16,51.32],[-114.9,51.77],[-115.5,50.77],[-118.86,52.83],[-118.22,53.87],[-133.69,63.23],[-134.43,62.02],[-138,64.32],[-137.43,65.21],[-138.15,65.67],[-136.37,68.51],[-135.63,68.04],[-135.03,68.99],[-131.55,66.81],[-132.1,65.91],[-128.25,63.47],[-126.51,66.24],[-125.95,65.89],[-126.17,65.53],[-124.36,64.38],[-124.13,64.76]]],passage:null},{id:"6265801UF1366N_part1",floors:0,ring:[[-155.42,75.07],[-155.85,75.36],[-157.9,72],[-157.34,71.66],[-156.57,71.21],[-154.62,74.59]],holes:[],passage:null},{id:"6265801UF1366N_part2",floors:1,ring:[[-174.44,86.39],[-175.2,86.86],[-177.27,83.4],[-176.6,83],[-175.59,82.38],[-173.56,85.85]],holes:[],passage:null},{id:"6265801UF1366N_part3",floors:1,ring:[[-162.99,105.49],[-163.85,106.02],[-165.93,102.49],[-165.15,102.08],[-164.33,101.64],[-162.32,105.07]],holes:[],passage:null},{id:"6265801UF1366N_part4",floors:1,ring:[[-170.31,68.49],[-169.68,69.4],[-172.48,71.07],[-172.97,70.18]],holes:[],passage:null},{id:"6265801UF1366N_part5",floors:2,ring:[[-158.63,113.26],[-160.91,109.26],[-160.7,109.13],[-160.74,109.06],[-162.8,105.8],[-162.99,105.49],[-162.32,105.07],[-164.33,101.64],[-165.15,102.08],[-165.28,101.86],[-165.96,100.7],[-167.38,98.31],[-169.75,94.32],[-172,90.51],[-174.35,86.56],[-174.44,86.39],[-173.56,85.85],[-175.59,82.38],[-176.6,83],[-176.7,82.83],[-178.83,79.26],[-178.91,79.11],[-178.53,78.95],[-180.81,75.29],[-177.11,73.1],[-177.34,72.8],[-172.97,70.18],[-172.48,71.07],[-169.68,69.4],[-170.31,68.49],[-165.96,65.93],[-165.77,66.31],[-162.15,64.15],[-159.99,67.85],[-159.69,67.67],[-157.54,71.32],[-157.34,71.66],[-157.9,72],[-155.85,75.36],[-155.42,75.07],[-155.22,75.41],[-153.1,79.02],[-148.99,76.56],[-148.47,76.23],[-146.2,80.04],[-143.9,83.92],[-148.43,86.72],[-146.12,90.6],[-146.7,90.97],[-144.69,94.37],[-144.14,94],[-141.9,97.81],[-141.74,97.69],[-140.28,100.15],[-139.37,101.67],[-143.4,104.02],[-143.21,104.28],[-147.49,106.94],[-150.18,108.52],[-154.55,111.13],[-154.68,110.9]],holes:[[[-153.46,100.43],[-151.86,99.56],[-152.25,98.85],[-151.31,98.32],[-153.25,94.86],[-154.4,95.52],[-156.7,91.48],[-154.02,89.94],[-158.51,82.11],[-161.21,83.81],[-163.61,79.97],[-162.45,79.24],[-164.56,75.84],[-165.51,76.43],[-166.08,75.51],[-168.87,77.26],[-168.4,78.01],[-169.32,78.57],[-167.18,82.08],[-166.24,81.51],[-156.96,97.01],[-157.94,97.59],[-156.27,100.49],[-155.9,101.12],[-154.97,100.58],[-154.67,101.1]]],passage:null},{id:"6266601UF1366N_part2",floors:2,ring:[[-189.36,-3.46],[-191.51,-6.98],[-191.16,-7.2],[-190.91,-7.34],[-190.93,-7.38],[-193.38,-11.25],[-189.39,-13.6],[-185.85,-15.68],[-185.54,-15.87],[-184.95,-14.86],[-181.6,-16.83],[-182.25,-17.86],[-178.25,-20.26],[-178.05,-19.91],[-170.43,-24.51],[-170.61,-24.84],[-166.94,-27.03],[-166.66,-27.2],[-166.22,-26.48],[-162.72,-28.49],[-163.3,-29.51],[-159.52,-31.76],[-159.28,-31.91],[-158.98,-31.49],[-155.61,-33.56],[-153.42,-29.85],[-152.94,-30.13],[-150.42,-25.89],[-151.47,-25.27],[-157.64,-21.46],[-158.58,-20.91],[-159.15,-21.88],[-162.28,-19.98],[-161.56,-18.84],[-177.15,-9.48],[-177.9,-10.68],[-181.14,-8.66],[-180.54,-7.69],[-181.42,-7.15],[-188.81,-2.56]],holes:[],passage:null},{id:"6266601UF1366N_part3",floors:2,ring:[[-186.66,.96],[-188.11,1.67],[-188.37,1.36],[-190.72,-2.57],[-189.36,-3.46],[-188.81,-2.56],[-181.42,-7.15],[-179.65,-4.28],[-187.03,.33]],holes:[],passage:"North row alley"},{id:"6266601UF1366N_part4",floors:2,ring:[[-186.66,.96],[-187.03,.33],[-179.65,-4.28],[-178.91,-4.72],[-178.31,-3.69],[-177.26,-4.32],[-174.93,-5.74],[-175.7,-6.94],[-171.78,-9.41],[-170.03,-6.58],[-162.59,-11.25],[-164.24,-13.89],[-160.17,-16.47],[-159.46,-15.32],[-156.19,-17.25],[-156.69,-18.12],[-155.95,-18.55],[-149.78,-22.53],[-148.82,-23.06],[-146.22,-18.65],[-146.49,-18.5],[-144.41,-14.89],[-144.33,-14.77],[-147.95,-12.66],[-147.77,-12.34],[-151.9,-10.02],[-152.26,-10.71],[-155.54,-8.87],[-155.04,-8.02],[-155.13,-7.97],[-155.35,-7.84],[-159.14,-5.68],[-156.41,-1.14],[-164.15,3.54],[-166.83,-.9],[-170.69,1.45],[-171.27,.53],[-174.66,2.51],[-174.06,3.53],[-181.78,8.14],[-184.11,4.2],[-184.52,4.45],[-185.96,2.1]],holes:[],passage:null},{id:"6266801UF1366N_part1",floors:2,ring:[[-109.77,18.16],[-115.65,21.81],[-118.45,17.28],[-118.05,17.03],[-118.8,15.74],[-116.24,14.23],[-119.57,8.82],[-122.15,10.28],[-122.83,9.1],[-123.1,9.26],[-125.79,4.63],[-120.04,1.16],[-118.33,3.98],[-115.31,2.25],[-113.74,4.95],[-112,7.91],[-110.35,10.73],[-108.59,13.73],[-111.42,15.42]],holes:[],passage:null},{id:"6266801UF1366N_part4",floors:1,ring:[[-120.04,1.16],[-120.71,-0],[-123.41,-4.64],[-118.61,-7.46],[-117.52,-5.54],[-118.26,-5.1],[-117.68,-4.09],[-118.72,-3.52],[-117.11,-.6],[-118.01,-.06]],holes:[],passage:null},{id:"6266801UF1366N_part8",floors:2,ring:[[-117.11,-.6],[-118.72,-3.52],[-117.68,-4.09],[-118.26,-5.1],[-117.52,-5.54],[-116.34,-6.26],[-115.81,-5.35],[-110.35,-8.61],[-110.9,-9.53],[-109.77,-10.21],[-108.86,-10.75],[-108.39,-9.82],[-107.19,-10.44],[-106.11,-8.53],[-105.56,-7.56],[-103.94,-4.71],[-106.78,-2.97],[-109.64,-1.21],[-111.3,-.2],[-112.44,.49],[-115.31,2.25],[-116.79,-.09]],holes:[],passage:null},{id:"6365201UF1366N_part11",floors:1,ring:[[-100.88,27.36],[-99.21,30.13],[-100.14,30.71],[-104.94,33.69],[-103.23,36.46],[-106.83,38.77],[-110.34,32.99]],holes:[],passage:null}],zh=[[-173.33,21.27],[-173.21,21.49],[-173.1,21.69],[-172.99,21.88],[-172.89,22.06],[-172.8,22.23],[-172.74,22.41],[-172.71,22.58],[-172.7,22.75],[-172.74,22.93],[-172.79,23.13],[-172.86,23.35],[-172.96,23.6],[-173.08,23.87],[-173.25,24.13],[-173.48,24.36],[-173.76,24.58],[-174.09,24.79],[-174.4,24.95],[-174.68,25.07],[-174.94,25.15],[-175.17,25.19],[-175.42,25.19],[-175.67,25.14],[-175.94,25.04],[-176.21,24.91],[-176.45,24.77],[-176.65,24.62],[-176.81,24.48],[-176.93,24.33],[-177.02,24.17],[-177.09,23.99],[-177.14,23.81],[-177.15,23.6],[-177.17,23.41],[-177.18,23.21],[-177.19,23.02],[-177.19,22.83],[-177.2,22.69],[-177.2,22.6],[-177.2,22.55],[-177.29,22.55],[-177.46,22.54],[-177.72,22.53],[-178.07,22.52],[-178.34,22.51],[-178.51,22.5],[-178.6,22.5],[-178.61,22.64],[-178.62,22.92],[-178.65,23.33],[-178.68,23.89],[-178.79,24.33],[-178.97,24.66],[-179.23,24.88],[-179.57,24.98],[-179.91,25.03],[-180.27,25.03],[-180.64,24.98],[-181.01,24.87],[-181.35,24.73],[-181.64,24.54],[-181.88,24.32],[-182.08,24.07],[-182.24,23.81],[-182.36,23.55],[-182.44,23.29],[-182.48,23.04],[-182.5,22.78],[-182.49,22.51],[-182.46,22.24],[-182.4,21.98],[-182.29,21.68],[-182.11,21.37],[-181.88,21.03],[-181.58,20.66],[-181.31,20.34],[-181.07,20.07],[-180.85,19.83],[-180.67,19.64],[-180.51,19.47],[-180.4,19.31],[-180.33,19.18],[-180.29,19.06],[-180.27,18.94],[-180.27,18.8],[-180.27,18.65],[-180.3,18.48],[-180.31,18.35],[-180.33,18.24],[-180.34,18.15],[-180.34,18.09],[-180.25,18],[-180.07,17.89],[-179.8,17.74],[-179.44,17.57],[-179.14,17.47],[-178.9,17.43],[-178.74,17.47],[-178.63,17.58],[-178.52,17.67],[-178.41,17.73],[-178.28,17.78],[-178.15,17.8],[-178.03,17.81],[-177.92,17.81],[-177.81,17.78],[-177.72,17.75],[-177.65,17.69],[-177.6,17.62],[-177.56,17.54],[-177.53,17.44],[-177.49,17.31],[-177.42,17.15],[-177.33,16.96],[-177.22,16.75],[-177.11,16.55],[-176.99,16.37],[-176.88,16.22],[-176.77,16.08],[-176.64,15.95],[-176.5,15.82],[-176.34,15.7],[-176.16,15.57],[-175.98,15.46],[-175.79,15.37],[-175.6,15.28],[-175.39,15.21],[-175.18,15.16],[-174.97,15.14],[-174.74,15.14],[-174.51,15.18],[-174.29,15.22],[-174.08,15.27],[-173.88,15.33],[-173.69,15.41],[-173.52,15.48],[-173.38,15.56],[-173.25,15.64],[-173.14,15.71],[-173.03,15.78],[-172.9,15.83],[-172.77,15.88],[-172.63,15.9],[-172.52,15.95],[-172.43,16],[-172.38,16.06],[-172.34,16.14],[-172.32,16.21],[-172.31,16.29],[-172.3,16.36],[-172.31,16.44],[-172.31,16.49],[-172.31,16.53],[-172.31,16.55],[-172.34,16.58],[-172.39,16.63],[-172.48,16.72],[-172.59,16.83],[-172.68,16.92],[-172.73,16.97],[-172.76,17],[-172.87,17.2],[-173.09,17.59],[-173.43,18.17],[-173.87,18.96],[-174.21,19.54],[-174.43,19.93],[-174.54,20.13],[-174.53,20.14],[-174.52,20.17],[-174.5,20.2],[-174.46,20.25],[-174.4,20.3],[-174.31,20.35],[-174.19,20.4],[-174.03,20.45],[-173.9,20.51],[-173.78,20.59],[-173.69,20.68],[-173.62,20.79],[-173.53,20.92],[-173.44,21.08]],Vc=e=>gl.find(o=>o.id===e),_e=Vc("north-pool-gateway-patio"),nn=Vc("north-pool-gateway-planter"),cs=Vc("north-pool-gateway-west-bed"),$e=_e.rise,wi=_e.face.thickness,jr=e=>(e.face.height??e.rise)+e.face.coping.height,f1=nc.surfaces.find(e=>e.id==="north-pool-patio-front-paving").outline,Wa=e=>go(e.outline)>0?1:-1,u1=(e,o)=>Gc(e,o),sn=vl(_e)[0],en=N0(sn.foot,sn.up),qn={r:.14,across:sn.width/2+.14,front:-.06,back:sn.run+.05},Xa=_e.insetSteps[0],Hn=u1(_e,Xa.edge),un={...Xa,run:(Xa.risers-1)*Xa.tread,width:Hn.length},W1=N0([(Hn.a[0]+Hn.b[0])/2-Hn.n[0]*un.run,(Hn.a[1]+Hn.b[1])/2-Hn.n[1]*un.run],Hn.n);function z2(e){const o=[];let t=-2;for(const n of[...e.planting.edges].sort((s,a)=>s-a)){const s=u1(e,n);n!==t+1&&o.push([s.a]),o[o.length-1].push(s.b),t=n}return o}function Za(e,o){const t=n=>{const[s,a]=e[n],[r,l]=e[n+1],c=Math.hypot(r-s,l-a);return[-(l-a)/c,(r-s)/c]};return e.map(([n,s],a)=>{const r=t(Math.max(0,a-1)),l=t(Math.min(e.length-2,a)),c=[r[0]+l[0],r[1]+l[1]],d=o*2/Math.max(c[0]**2+c[1]**2,.8);return[n+c[0]*d,s+c[1]*d]})}const S2=z2(_e).map(e=>{const{inset:o,depth:t}=_e.planting,n=Wa(_e),s=.1,a=(d,p)=>{const w=Math.hypot(p[0]-d[0],p[1]-d[1]);return[d[0]+(p[0]-d[0])*s/w,d[1]+(p[1]-d[1])*s/w]},r=e[e.length-1];Math.hypot(r[0]-cs.outline[0][0],r[1]-cs.outline[0][1])<.002&&(e=[...e,cs.outline[1]]);const l=e.length,c=[a(e[0],e[1]),...e.slice(1,-1),a(e[l-1],e[l-2])];return[...Za(c,n*(o-t/2)),...Za(c,n*(o+t/2)).reverse()]}),pc=hr.furniture.filter(e=>e.id.startsWith("station-")),Pa=hr.climbers.find(e=>e.id==="gateway-patio-climber"),r1=.14,la={length:1.8,width:.9},Sh=hr.frontDoors.filter(e=>e.id.startsWith("gateway-patio-door")),J1=Jl.walls.filter(e=>e.building==="6265201UF1366N_part3").map(e=>{const o=qs.find(r=>r.id===e.building).ring,t=o[e.edge],n=o[(e.edge+1)%o.length],s=N0(t,[n[0]-t[0],n[1]-t[1]]),a=Math.hypot(n[0]-t[0],n[1]-t[1]);return{p:t,q:n,frame:s,length:a,windows:e.parts.map(r=>({at:r.along,width:r.width??.95})),door:Sh.find(r=>{const[l,c]=w0(s,...r.at);return Math.abs(c)<.1&&l>0&&l<a})}}),mc=qs.find(e=>e.id==="6265201UF1366N_part1").ring,[,Ka,c1]=mc,x1=N0(Ka,[c1[0]-Ka[0],c1[1]-Ka[1]]),Ph={frame:x1,width:w0(x1,...c1)[0],depth:(w0(x1,...mc[5])[1]+w0(x1,...mc[6])[1])/2},P2=(e,o)=>Math.hypot(e[0]-Ka[0],e[1]-Ka[1])<.001&&Math.hypot(o[0]-c1[0],o[1]-c1[1])<.001,Ih=_e.edges.flatMap((e,o)=>e.kind==="house"?[u1(_e,o)]:[]),I2=(e,o)=>P2(e,o)||Ih.some(t=>ds(...e,...t.a,...t.b)<.05&&ds(...o,...t.a,...t.b)<.05),b1=[..._e.outline,...nn.outline,...cs.outline,...f1].reduce((e,[o,t])=>[Math.min(e[0],o),Math.min(e[1],t),Math.max(e[2],o),Math.max(e[3],t)],[1/0,1/0,-1/0,-1/0]),Uc=(e,o)=>e>b1[0]-.5&&e<b1[2]+.5&&o>b1[1]-.5&&o<b1[3]+.5,xi=Math.min(...f1.map(e=>e[0]))-.3,bi=(e,o)=>Uc(e,o)&&(be(e,o,_e.outline)||be(e,o,nn.outline)||be(e,o,cs.outline)||be(e,o,f1)),_2=(e,o)=>{const[t,n]=w0(W1,e,o);return t>=0&&t<un.run&&Math.abs(n)<=un.width/2?t:void 0};function _h(e,o){if(!Uc(e,o))return;const t=_2(e,o);if(t!==void 0)return $e*(Math.floor(t/un.tread)+1)/un.risers;if(!be(e,o,_e.outline))return;const[n,s]=w0(en,e,o);if(n>=0&&n<sn.run&&Math.abs(s)<=sn.width/2)return sn.riser*(Math.floor(n/sn.stair.tread+1e-9)+1);for(const{frame:a,door:r}of J1)if(r!=null&&r.step){const[l,c]=w0(a,e,o),[d]=w0(a,...r.at);if(c>-.36-r1&&Math.abs(l-d)<r.width/2+.1)return $e+r.step}return $e}const Jn=.2,Ah=_e.edges.flatMap((e,o)=>{if(e.open||o===_e.openings[0].edge||o===Xa.edge)return[];const{a:t,b:n,n:s}=u1(_e,o),a=e.kind==="house"?0:wi/2;return[{a:[t[0]+s[0]*a,t[1]+s[1]*a],b:[n[0]+s[0]*a,n[1]+s[1]*a],r:(e.kind==="house"?.14+r1:wi/2)+Jn}]}),Gh={a:ot(en,qn.front+qn.r,qn.across),b:ot(en,qn.back,qn.across),r:qn.r+Jn},Th=[...Ah,Gh],Rr=(e,o,t,n)=>be(e,o,t)||t.some((s,a)=>ds(e,o,...s,...t[(a+1)%t.length])<n);function Eh(e,o){if(!Uc(e,o))return;const t=be(e,o,_e.outline)||_2(e,o)!==void 0;if(Rr(e,o,cs.outline,Jn)||Rr(e,o,nn.outline,Jn)||Th.some(n=>ds(e,o,...n.a,...n.b)<n.r))return!1;if(!t)return Dh(e,o)?!0:void 0;if(S2.some(n=>Rr(e,o,n,Jn-.05)))return!1;for(const n of pc){const[s,a]=w0(N0(n.at,A2(n.turn??0)),e,o);if(n.kind==="dining-set"){if(Math.abs(s)<la.length/2+.1+Jn&&Math.abs(a)<la.width/2+.6+Jn)return!1}else if(Math.hypot(s,a)<.28+Jn)return!1}return!0}const A2=e=>[Math.cos(e*Math.PI/180),-Math.sin(e*Math.PI/180)],yi=u1(nn,35),Dh=(e,o)=>be(e,o,f1)&&ds(e,o,...yi.a,...yi.b)>1.2,Dn=.5,ws=6.19;function qh(e,o){const t=[],n=([G,q],R)=>[G,R,q],s=(G,q,R)=>n(ot(e,G,q),R),a=(G,q,R)=>n(ot(o,G,q),R),r=zn.steps.width/2,l=zn.steps.risers[0],c=zn.steps.end,d=na.planter.ring,p=d.reduce((G,q,R)=>q[1]>d[G][1]?R:G,0),w=d.slice(p+1).map(G=>n(G,0)),h=w[0],i=w[w.length-1],m=s(l,-r,0),f=s(c,-r,Dn),b=s(ws,-r,Dn),x=s(ws,r,Dn),g=a(re.end,re.across[1],Dn),v=a(re.end,1.05,Dn),k=[-139.4,Dn,99.8],z=[-141.1,0,99.8],M=s(ws+1.6,-r,0),u=(G,q,R,D)=>t.push([G,q,R],[G,R,D]);u(m,f,k,i);for(let G=1;G<w.length;G++)t.push([w[G],k,w[G-1]]);t.push([h,k,v]),u(f,b,z,k),t.push([b,M,z],[z,v,k]);const y=n(Sn(Fe,-1),ge(Fe)),S=34.18,P=n(Sn(S,-1),ge(S)),T=n(Sn(S,-1.45),0);t.push([z,y,v],[z,T,y],[y,T,P]),u(h,v,g,a(.62,re.across[1],0));const E=s(c,r,Dn),_=s(ws,1.6,0);u(f,E,x,b),u(b,x,s(ws+1.6,r,0),M),u(E,x,_,s(l,r,0)),t.push([x,_,s(ws+1.6,r,0)]);const I=t.map(([G,q,R])=>{const D=q[0]-G[0],j=q[2]-G[2],W=R[0]-G[0],C=R[2]-G[2],B=D*C-j*W,O=q[1]-G[1],F=R[1]-G[1],V=(j*F-O*C)/B,U=(O*W-D*F)/B,$=Math.hypot(V,1,U),H=[V/$,1/$,U/$];return{a:G,b:q,c:R,dx:D,dz:j,ex:W,ez:C,det:B,normal:H}});return{height(G,q){if(!(G<-146||G>-135||q<87||q>102))for(const{a:R,b:D,c:j,dx:W,dz:C,ex:B,ez:O,det:F}of I){const V=((G-R[0])*O-(q-R[2])*B)/F,U=((q-R[2])*W-(G-R[0])*C)/F;if(V>=-1e-8&&U>=-1e-8&&V+U<=1+1e-8)return(1-V-U)*R[1]+V*D[1]+U*j[1]}},draw(G){for(const{a:q,b:R,c:D,det:j,normal:W}of I){const C=B=>G.vertex(B,W,B[0],B[2]);G.tri(C(q),C(j<0?R:D),C(j<0?D:R))}}}}const jh=[[-176.54,13.03],[-176.36,12.97],[-176.17,12.92],[-175.98,12.88],[-175.79,12.84],[-175.6,12.82],[-175.4,12.8],[-175.21,12.79],[-175.01,12.79],[-174.81,12.8],[-174.61,12.81],[-174.42,12.83],[-174.22,12.86],[-174.03,12.9],[-173.83,12.95],[-173.64,13],[-173.45,13.05],[-173.26,13.12],[-173.07,13.18],[-172.88,13.26],[-172.69,13.33],[-172.5,13.41],[-172.31,13.5],[-172.13,13.58],[-171.94,13.68],[-171.76,13.78],[-171.58,13.88],[-171.41,13.99],[-171.24,14.11],[-171.07,14.24],[-170.92,14.38],[-170.77,14.53],[-170.63,14.69],[-170.51,14.85],[-170.39,15.03],[-170.29,15.21],[-170.2,15.4],[-170.12,15.6],[-170.06,15.8],[-170.01,16],[-169.98,16.21],[-169.95,16.43],[-169.94,16.64],[-169.95,16.86],[-169.97,17.08],[-170,17.3],[-170.05,17.51],[-170.1,17.73],[-170.16,17.93],[-170.23,18.14],[-170.29,18.33],[-170.36,18.52],[-170.41,18.7],[-170.46,18.88],[-170.5,19.05],[-170.52,19.21],[-170.55,19.38],[-170.56,19.54],[-170.56,19.69],[-170.56,19.85],[-170.55,20.01],[-170.53,20.16],[-170.51,20.32],[-170.49,20.48],[-170.46,20.65],[-170.43,20.81],[-170.4,20.98],[-170.38,21.15],[-170.35,21.32],[-170.33,21.5],[-170.32,21.67],[-170.31,21.85],[-170.31,22.03],[-170.31,22.21],[-170.33,22.39],[-170.35,22.57],[-170.38,22.75],[-170.41,22.93],[-170.46,23.11],[-170.51,23.28],[-170.57,23.45],[-170.64,23.63],[-170.71,23.79],[-170.79,23.96],[-170.88,24.12],[-170.97,24.28],[-171.07,24.44],[-171.18,24.59],[-171.29,24.73],[-171.41,24.88],[-171.53,25.02],[-171.66,25.15],[-171.8,25.28],[-171.94,25.4],[-172.08,25.52],[-172.23,25.63],[-172.38,25.73],[-172.54,25.83],[-172.7,25.92],[-172.86,26.01],[-173.03,26.09],[-173.2,26.17],[-173.37,26.24],[-173.54,26.3],[-173.71,26.36],[-173.89,26.41],[-174.07,26.45],[-174.25,26.49],[-174.43,26.51],[-174.61,26.53],[-174.79,26.54],[-174.97,26.54],[-175.16,26.53],[-175.34,26.51],[-175.52,26.49],[-175.69,26.45],[-175.87,26.41],[-176.04,26.36],[-176.21,26.31],[-176.38,26.26],[-176.54,26.2],[-176.7,26.15],[-176.86,26.1],[-177.02,26.05],[-177.17,26.01],[-177.33,25.98],[-177.48,25.95],[-177.64,25.94],[-177.8,25.93],[-177.96,25.93],[-178.13,25.94],[-178.31,25.96],[-178.49,25.99],[-178.67,26.02],[-178.87,26.06],[-179.07,26.1],[-179.27,26.14],[-179.48,26.17],[-179.7,26.2],[-179.91,26.21],[-180.13,26.22],[-180.35,26.21],[-180.56,26.19],[-180.77,26.16],[-180.98,26.12],[-181.19,26.07],[-181.4,26],[-181.59,25.92],[-181.79,25.83],[-181.98,25.73],[-182.16,25.62],[-182.33,25.5],[-182.5,25.37],[-182.65,25.23],[-182.8,25.08],[-182.94,24.92],[-183.07,24.75],[-183.19,24.58],[-183.3,24.39],[-183.4,24.21],[-183.49,24.02],[-183.56,23.82],[-183.63,23.62],[-183.68,23.41],[-183.73,23.21],[-183.76,23],[-183.78,22.78],[-183.79,22.57],[-183.78,22.36],[-183.77,22.15],[-183.74,21.94],[-183.71,21.73],[-183.66,21.52],[-183.6,21.31],[-183.53,21.11],[-183.46,20.92],[-183.38,20.73],[-183.29,20.54],[-183.21,20.36],[-183.12,20.18],[-183.03,20.01],[-182.94,19.84],[-182.86,19.68],[-182.78,19.52],[-182.7,19.36],[-182.63,19.2],[-182.57,19.05],[-182.51,18.9],[-182.45,18.75],[-182.4,18.6],[-182.35,18.45],[-182.31,18.3],[-182.27,18.15],[-182.22,17.99],[-182.18,17.84],[-182.14,17.69],[-182.09,17.54],[-182.04,17.39],[-181.98,17.24],[-181.92,17.09],[-181.85,16.94],[-181.78,16.8],[-181.7,16.66],[-181.61,16.53],[-181.51,16.4],[-181.41,16.27],[-181.3,16.15],[-181.19,16.03],[-181.08,15.92],[-180.96,15.82],[-180.83,15.71],[-180.71,15.62],[-180.58,15.52],[-180.45,15.43],[-180.32,15.34],[-180.19,15.26],[-180.05,15.17],[-179.92,15.09],[-179.79,15.01],[-179.65,14.93],[-179.52,14.85],[-179.39,14.76],[-179.26,14.68],[-179.13,14.59],[-178.99,14.5],[-178.86,14.41],[-178.73,14.32],[-178.59,14.22],[-178.46,14.12],[-178.32,14.02],[-178.17,13.92],[-178.03,13.82],[-177.88,13.71],[-177.73,13.61],[-177.57,13.52],[-177.41,13.42],[-177.24,13.33],[-177.07,13.25],[-176.9,13.17],[-176.72,13.1]],Rh=[[-126.24,92.48],[-126.1,92.6],[-125.98,92.71],[-125.89,92.8],[-125.83,92.88],[-125.78,92.93],[-125.74,92.99],[-125.7,93.05],[-125.66,93.11],[-125.62,93.16],[-125.58,93.22],[-125.55,93.28],[-125.52,93.35],[-125.5,93.41],[-125.47,93.48],[-125.45,93.55],[-125.43,93.62],[-125.4,93.69],[-125.38,93.75],[-125.37,93.82],[-125.35,93.89],[-125.34,93.97],[-125.34,94.03],[-125.33,94.1],[-125.33,94.17],[-125.33,94.24],[-125.33,94.32],[-125.34,94.39],[-125.34,94.46],[-125.35,94.53],[-125.36,94.6],[-125.38,94.67],[-125.39,94.74],[-125.42,94.81],[-125.44,94.88],[-125.46,94.94],[-125.49,95.01],[-125.51,95.07],[-125.54,95.14],[-125.57,95.2],[-125.61,95.26],[-125.64,95.32],[-125.68,95.38],[-125.72,95.44],[-125.76,95.49],[-125.81,95.55],[-125.86,95.6],[-125.91,95.66],[-125.97,95.72],[-126.04,95.78],[-126.11,95.84],[-126.18,95.89],[-126.25,95.94],[-126.31,95.98],[-126.39,96.02],[-126.46,96.06],[-126.54,96.1],[-126.62,96.14],[-126.7,96.17],[-126.78,96.2],[-126.87,96.23],[-126.95,96.25],[-127.04,96.27],[-127.12,96.29],[-127.2,96.3],[-127.29,96.31],[-127.37,96.31],[-127.45,96.31],[-127.54,96.31],[-127.63,96.31],[-127.72,96.3],[-127.8,96.29],[-127.89,96.28],[-127.98,96.26],[-128.06,96.24],[-128.15,96.22],[-128.23,96.19],[-128.31,96.17],[-128.39,96.13],[-128.47,96.09],[-128.54,96.05],[-128.62,96.01],[-128.69,95.96],[-128.76,95.91],[-128.83,95.86],[-128.9,95.81],[-128.96,95.75],[-129.03,95.69],[-129.09,95.63],[-129.14,95.57],[-129.21,95.47],[-129.28,95.35],[-129.36,95.21],[-129.45,95.03],[-129.52,94.85],[-129.57,94.66],[-129.61,94.45],[-129.64,94.25],[-129.65,94.07],[-129.67,93.93],[-129.68,93.83],[-129.68,93.76],[-129.79,93.69],[-130.01,93.61],[-130.32,93.53],[-130.75,93.43],[-131.07,93.37],[-131.31,93.33],[-131.45,93.31],[-131.49,93.31],[-131.54,93.32],[-131.58,93.33],[-131.62,93.34],[-131.67,93.34],[-131.71,93.35],[-131.75,93.37],[-131.79,93.38],[-131.84,93.39],[-131.88,93.4],[-131.92,93.41],[-131.96,93.42],[-132,93.43],[-132.04,93.45],[-132.08,93.46],[-132.12,93.48],[-132.16,93.5],[-132.2,93.52],[-132.24,93.54],[-132.28,93.56],[-132.32,93.57],[-132.36,93.59],[-132.4,93.61],[-132.43,93.64],[-132.47,93.66],[-132.5,93.69],[-132.54,93.71],[-132.57,93.74],[-132.61,93.77],[-132.64,93.8],[-132.68,93.82],[-132.71,93.85],[-132.74,93.88],[-132.77,93.91],[-132.8,93.94],[-132.83,93.97],[-132.87,94],[-132.89,94.03],[-132.92,94.06],[-132.95,94.09],[-132.97,94.13],[-133,94.17],[-133.04,94.21],[-133.09,94.25],[-133.14,94.29],[-133.21,94.31],[-133.29,94.31],[-133.38,94.29],[-133.5,94.24],[-133.59,94.19],[-133.68,94.13],[-133.75,94.08],[-133.82,94.01],[-133.88,93.95],[-133.93,93.89],[-133.99,93.82],[-134.03,93.75],[-134.08,93.68],[-134.13,93.61],[-134.18,93.53],[-134.22,93.46],[-134.26,93.38],[-134.31,93.3],[-134.34,93.22],[-134.38,93.14],[-134.41,93.06],[-134.44,92.98],[-134.46,92.89],[-134.48,92.81],[-134.5,92.72],[-134.52,92.64],[-134.53,92.55],[-134.55,92.47],[-134.56,92.38],[-134.57,92.3],[-134.57,92.21],[-134.58,92.12],[-134.58,92.03],[-134.57,91.95],[-134.57,91.86],[-134.56,91.78],[-134.55,91.69],[-134.54,91.61],[-134.52,91.52],[-134.5,91.44],[-134.48,91.35],[-134.45,91.27],[-134.43,91.18],[-134.4,91.1],[-134.37,91.01],[-134.34,90.93],[-134.3,90.85],[-134.27,90.78],[-134.23,90.7],[-134.19,90.63],[-134.14,90.56],[-134.1,90.5],[-134.05,90.43],[-134,90.37],[-133.96,90.31],[-133.91,90.24],[-133.85,90.18],[-133.8,90.12],[-133.74,90.07],[-133.69,90.01],[-133.63,89.96],[-133.57,89.91],[-133.51,89.86],[-133.44,89.82],[-133.38,89.77],[-133.31,89.73],[-133.24,89.69],[-133.17,89.64],[-133.1,89.6],[-133.03,89.57],[-132.96,89.53],[-132.88,89.5],[-132.81,89.48],[-132.73,89.45],[-132.66,89.42],[-132.59,89.4],[-132.51,89.37],[-132.44,89.35],[-132.36,89.33],[-132.29,89.32],[-132.21,89.3],[-132.13,89.29],[-132.05,89.28],[-131.97,89.28],[-131.89,89.27],[-131.81,89.27],[-131.73,89.27],[-131.65,89.28],[-131.57,89.28],[-131.49,89.29],[-131.41,89.3],[-131.33,89.31],[-131.22,89.31],[-131.09,89.3],[-130.92,89.28],[-130.73,89.25],[-130.56,89.21],[-130.42,89.16],[-130.31,89.09],[-130.22,89],[-130.14,88.91],[-130.08,88.8],[-130.03,88.69],[-129.99,88.55],[-129.95,88.41],[-129.9,88.24],[-129.85,88.06],[-129.78,87.87],[-129.71,87.7],[-129.63,87.56],[-129.54,87.45],[-129.45,87.38],[-129.35,87.32],[-129.25,87.29],[-129.15,87.28],[-129.04,87.28],[-128.92,87.31],[-128.77,87.34],[-128.6,87.39],[-128.4,87.45],[-128.19,87.49],[-127.98,87.52],[-127.74,87.52],[-127.5,87.51],[-127.16,87.49],[-126.75,87.46],[-126.24,87.43],[-125.64,87.38],[-125.17,87.35],[-124.83,87.34],[-124.62,87.33],[-124.53,87.34],[-124.44,87.35],[-124.36,87.36],[-124.27,87.38],[-124.18,87.4],[-124.09,87.42],[-124.01,87.45],[-123.92,87.48],[-123.84,87.52],[-123.75,87.56],[-123.67,87.6],[-123.59,87.64],[-123.52,87.69],[-123.44,87.74],[-123.37,87.79],[-123.3,87.85],[-123.23,87.9],[-123.17,87.96],[-123.1,88.03],[-123.04,88.09],[-122.98,88.16],[-122.92,88.23],[-122.87,88.3],[-122.81,88.38],[-122.76,88.45],[-122.72,88.53],[-122.68,88.61],[-122.64,88.69],[-122.61,88.78],[-122.58,88.86],[-122.55,88.95],[-122.52,89.04],[-122.5,89.13],[-122.48,89.22],[-122.46,89.31],[-122.45,89.4],[-122.44,89.49],[-122.44,89.57],[-122.43,89.66],[-122.43,89.75],[-122.44,89.84],[-122.46,89.96],[-122.51,90.1],[-122.59,90.28],[-122.69,90.49],[-122.79,90.67],[-122.91,90.84],[-123.02,90.98],[-123.14,91.1],[-123.24,91.2],[-123.32,91.27],[-123.38,91.32],[-123.42,91.34],[-123.46,91.37],[-123.5,91.39],[-123.54,91.41],[-123.59,91.44],[-123.63,91.46],[-123.67,91.48],[-123.71,91.5],[-123.76,91.51],[-123.8,91.53],[-123.84,91.55],[-123.89,91.56],[-123.93,91.58],[-123.98,91.59],[-124.02,91.6],[-124.07,91.61],[-124.12,91.62],[-124.17,91.63],[-124.21,91.64],[-124.26,91.64],[-124.31,91.65],[-124.36,91.65],[-124.4,91.65],[-124.45,91.65],[-124.49,91.66],[-124.54,91.66],[-124.58,91.66],[-124.63,91.66],[-124.68,91.65],[-124.73,91.65],[-124.77,91.65],[-124.82,91.64],[-124.87,91.64],[-124.92,91.63],[-124.96,91.62],[-125.01,91.61],[-125.05,91.6],[-125.1,91.59],[-125.14,91.57],[-125.18,91.55],[-125.23,91.54],[-125.29,91.51],[-125.37,91.46],[-125.47,91.41],[-125.58,91.34],[-125.72,91.36],[-125.86,91.45],[-126.02,91.63],[-126.19,91.9],[-126.29,92.12],[-126.3,92.32]],Hc=[[-128.57,85.48],[-128.4,85.47],[-128.23,85.47],[-128.06,85.47],[-127.89,85.47],[-127.72,85.47],[-127.55,85.47],[-127.37,85.47],[-127.19,85.46],[-127.01,85.46],[-126.83,85.45],[-126.64,85.44],[-126.45,85.43],[-126.26,85.42],[-126.06,85.41],[-125.86,85.39],[-125.65,85.38],[-125.44,85.38],[-125.22,85.38],[-125,85.38],[-124.78,85.39],[-124.56,85.41],[-124.34,85.44],[-124.12,85.48],[-123.9,85.52],[-123.69,85.58],[-123.47,85.66],[-123.27,85.74],[-123.06,85.83],[-122.86,85.94],[-122.67,86.05],[-122.49,86.18],[-122.31,86.31],[-122.14,86.46],[-121.97,86.61],[-121.82,86.77],[-121.67,86.94],[-121.54,87.12],[-121.41,87.3],[-121.3,87.49],[-121.19,87.69],[-121.09,87.89],[-121.01,88.1],[-120.94,88.31],[-120.88,88.53],[-120.83,88.75],[-120.8,88.97],[-120.78,89.19],[-120.77,89.42],[-120.78,89.64],[-120.8,89.87],[-120.83,90.1],[-120.88,90.32],[-120.95,90.54],[-121.03,90.76],[-121.12,90.97],[-121.22,91.18],[-121.33,91.38],[-121.46,91.58],[-121.59,91.77],[-121.73,91.95],[-121.87,92.13],[-122.02,92.3],[-122.17,92.46],[-122.31,92.61],[-122.45,92.76],[-122.59,92.9],[-122.71,93.04],[-122.82,93.17],[-122.92,93.31],[-123.01,93.44],[-123.1,93.57],[-123.17,93.71],[-123.24,93.84],[-123.29,93.98],[-123.35,94.12],[-123.4,94.26],[-123.44,94.4],[-123.49,94.54],[-123.53,94.69],[-123.57,94.84],[-123.62,94.99],[-123.67,95.14],[-123.72,95.29],[-123.78,95.44],[-123.84,95.58],[-123.91,95.73],[-123.98,95.87],[-124.06,96.01],[-124.15,96.15],[-124.24,96.28],[-124.34,96.41],[-124.45,96.54],[-124.56,96.66],[-124.67,96.77],[-124.79,96.88],[-124.92,96.99],[-125.04,97.09],[-125.18,97.18],[-125.31,97.27],[-125.45,97.35],[-125.6,97.43],[-125.75,97.5],[-125.89,97.57],[-126.05,97.62],[-126.2,97.68],[-126.36,97.72],[-126.52,97.76],[-126.67,97.79],[-126.83,97.82],[-127,97.84],[-127.16,97.85],[-127.32,97.85],[-127.48,97.85],[-127.64,97.84],[-127.8,97.82],[-127.96,97.8],[-128.11,97.77],[-128.27,97.73],[-128.42,97.69],[-128.57,97.63],[-128.72,97.58],[-128.86,97.51],[-129,97.45],[-129.14,97.37],[-129.27,97.29],[-129.4,97.2],[-129.53,97.11],[-129.65,97.02],[-129.76,96.92],[-129.87,96.82],[-129.98,96.71],[-130.08,96.6],[-130.18,96.5],[-130.28,96.39],[-130.37,96.29],[-130.46,96.18],[-130.54,96.09],[-130.63,95.99],[-130.72,95.9],[-130.8,95.82],[-130.89,95.74],[-130.98,95.67],[-131.08,95.6],[-131.18,95.54],[-131.28,95.48],[-131.39,95.44],[-131.51,95.4],[-131.65,95.37],[-131.79,95.35],[-131.96,95.34],[-132.14,95.34],[-132.35,95.36],[-132.58,95.38],[-132.83,95.4],[-133.07,95.41],[-133.31,95.4],[-133.54,95.37],[-133.76,95.32],[-133.96,95.25],[-134.15,95.17],[-134.33,95.08],[-134.5,94.97],[-134.66,94.85],[-134.81,94.73],[-134.95,94.59],[-135.08,94.45],[-135.2,94.3],[-135.31,94.14],[-135.42,93.98],[-135.52,93.81],[-135.61,93.64],[-135.69,93.47],[-135.76,93.28],[-135.82,93.1],[-135.88,92.91],[-135.92,92.73],[-135.96,92.53],[-135.99,92.34],[-136,92.15],[-136.01,91.95],[-136.01,91.76],[-136,91.56],[-135.98,91.37],[-135.96,91.18],[-135.92,90.99],[-135.87,90.8],[-135.82,90.61],[-135.76,90.43],[-135.68,90.25],[-135.61,90.07],[-135.52,89.89],[-135.43,89.73],[-135.32,89.56],[-135.22,89.4],[-135.1,89.25],[-134.98,89.1],[-134.85,88.96],[-134.71,88.82],[-134.57,88.69],[-134.43,88.57],[-134.28,88.45],[-134.13,88.35],[-133.97,88.24],[-133.81,88.15],[-133.65,88.06],[-133.48,87.97],[-133.32,87.9],[-133.16,87.82],[-133,87.75],[-132.84,87.68],[-132.69,87.62],[-132.54,87.55],[-132.39,87.48],[-132.25,87.41],[-132.11,87.34],[-131.98,87.26],[-131.85,87.18],[-131.73,87.09],[-131.61,87],[-131.49,86.9],[-131.37,86.8],[-131.25,86.7],[-131.13,86.59],[-131.01,86.48],[-130.88,86.37],[-130.76,86.26],[-130.62,86.16],[-130.49,86.06],[-130.35,85.96],[-130.2,85.88],[-130.05,85.8],[-129.9,85.73],[-129.74,85.67],[-129.58,85.62],[-129.41,85.57],[-129.25,85.54],[-129.08,85.51],[-128.91,85.5],[-128.74,85.48]],Wh=zh;function Mi(e){const[o,t,n,s]=Wc(e);return(a,r,l=0)=>{if(a<o-l||a>n+l||r<t-l||r>s+l)return!1;if(be(a,r,e))return!0;if(l>0){for(let c=0,d=e.length-1;c<e.length;d=c++)if(ds(a,r,...e[d],...e[c])<l)return!0}return!1}}function G2(e){const o=e.water,t=us.area(o.map(([s,a])=>new De(s,a)));if(!Number.isFinite(t)||!t||o.some(([s,a],r)=>{const[l,c]=o[(r+1)%o.length],[d,p]=o[(r+2)%o.length];return l===s&&c===a||d===s&&p===a}))throw Error("Invalid water outline: "+e.id);const n=t<0?[...o].reverse():o;return{...e,water:n,wet:Mi(n),apron:Mi(e.deck)}}const js=G2({id:"north",centre:[-176.66,20.09],water:Wh,deck:jh,depths:[1.78,.9],ladders:[[[-178.11,23.3],[-177.61,23.28],[-177.88,22.37]],[[-172.45,17.46],[-172,17.43],[-172.72,16.35]]],steps:{start:[-179.26,17.59],forward:[.44,.898]},rings:[[-181.36,16],[-170.94,16.86],[-178.35,24.68]]}),gr=G2({id:"middle",centre:[-128.57,91.95],water:Rh,deck:Hc,depths:[1.78,.9],ladders:[[[-134.86,92.71],[-134.94,92.21],[-134.17,92.55]]],steps:{start:[-125.17,87.38],forward:[.25,.968],bend:[-124.56,89.45]},showers:[[-121.7,90.21],[-121.7,90.59]],drains:[[-136.5,93]],covers:[[-135.1,93.7]],rings:[[-121.37,89.15],[-135.77,95.35]]}),Ch=js.wet,Lh=gr.wet;function vc(e,o){return js.apron(e,o)||gr.apron(e,o)}function T2(e){function o(n,s){e.beginPath();for(const[a,r]of n)e.lineTo(a,r);e.closePath(),e.fillStyle=s,e.fill()}function t(n,s){e.strokeStyle=s,e.lineWidth=n,e.stroke()}return{draw:o,edge:t}}function Fh(e,{deck:o,water:t}){e.save();const{draw:n,edge:s}=T2(e);n(o,"#00ff00"),s(.08,"rgba(0,255,115,0.29)"),n(t,"#ffff00"),s(.055,"#00ff00"),e.globalCompositeOperation="lighter";for(let a=0;a<8;a++)s(.72+a*.03,"#00000e");e.restore()}let Wr;const E2=`
uniform sampler2D uPoolPlan;
vec3 readPool(vec2 p, bool middle) {
  vec2 local = (p - (middle ? vec2(-141.0,80.0) : vec2(-189.0,8.0))) / 24.0;
  if (max(abs(local.x-0.5),abs(local.y-0.5)) >= 0.5) return vec3(0.0);
  return texture2D(uPoolPlan,vec2(local.x*0.5+(middle ? 0.5 : 0.0),local.y)).rgb;
}
`;function D2(){if(Wr)return Wr;const e=document.createElement("canvas");e.width=2048,e.height=1024;const o=e.getContext("2d");o.fillStyle="black",o.fillRect(0,0,2048,1024);const t=1024/24,{draw:n,edge:s}=T2(o);for(const[r,l,c,d]of[[0,-189,8,js],[1024,-141,80,gr]]){if(o.save(),o.beginPath(),o.rect(r,0,1024,1024),o.clip(),o.setTransform(t,0,0,t,r-l*t,-c*t),o.lineJoin="round",!r){const p=nc.surfaces.find(w=>w.id==="north-pool-lawn");n(p.outline,"#004000");for(const w of nc.surfaces)if(w.finish==="crazy-paving"){w.outline&&n(w.outline,"#400000");for(const h of w.lines??[]){o.beginPath();for(const[i,m]of h)o.lineTo(i,m);s(w.width,"#400000")}}}Fh(o,d),o.restore()}const a=new h1(e);return a.flipY=!1,a.generateMipmaps=!1,a.minFilter=e1,Wr=a,a}const[Cr,ki]=io.gateway.points,Ca=N0(io.lane.from,[io.lane.to[0]-io.lane.from[0],io.lane.to[1]-io.lane.from[1]]),Ja=N0(Cr,[ki[0]-Cr[0],ki[1]-Cr[1]]),q2=-w0(Ja,Ca.ox,Ca.oz)[1]/(Ja.cx*Ca.ax+Ja.cz*Ca.az),Ne=N0(ot(Ca,q2,0),[Ja.cx,Ja.cz]),$0=N0(mo.foot,[mo.toward[0]-mo.foot[0],mo.toward[1]-mo.foot[1]]),te=.6,po=mo.end,bo=mo.risers,{foot:Lr,toward:zi}=zn.steps,p1=N0(Lr,[zi[0]-Lr[0],zi[1]-Lr[1]]),Oe=N0(Ls.axis.origin,Ls.axis.along),Q1={id:"elena-south",name:"Calle Elena (south)",pts:a2.find(e=>e.id==="elena-south").points,hw:.75,front:1.37,walk:[0,99],kind:1},Lo=N0(re.foot,[re.toward[0]-re.foot[0],re.toward[1]-re.foot[1]]),j2=qh(p1,Lo),Oc=15.8,xa=[-154.45,99.4],tr=ot(Lo,Oc,0),Te=N0(xa,[tr[0]-xa[0],tr[1]-xa[1]]),_o=Math.hypot(tr[0]-xa[0],tr[1]-xa[1]),R2={id:"eva-west",name:"Calle Eva",pts:[Q1.pts[Q1.pts.length-1],re.foot,ot(Lo,3.45,0)],hw:1,front:1.8,walk:[0,99],kind:1},W2={id:"miguel-inner",name:"Calle Miguel inner walk",pts:[[-168.53,75.51],[-163.6,83.7],xa],hw:.85,front:2.3,walk:[0,99],kind:2},Yo=[{id:"pool-link",name:"North pool path",pts:[[-168.6,19.7],[-164.75,18.93]],hw:.8,front:2.2,walk:[0,99],kind:1},{id:"elena-north",name:"Calle Elena",pts:[io.lane.from,io.lane.to],hw:.75,front:2,walk:[0,99],kind:1},{id:"cervantes",name:"Calle Miguel de Cervantes",pts:[[-133,45.55],[-142.06,50.89],[-154.127,58.085],[-158.44,60.66],[-162.75,63.22],[-186.03,77.1],[-192,80.7]],hw:.75,front:1.9,walk:[7.5,54.5],kind:1},Q1,W2,R2],z0=N0(co.frame.origin,co.frame.along),Ro=co.frame.length,C0=co.frame.halfWidth,M0=co.level.rise,Cn=M0+2.65,fn=.087,i1=.94,Ns=.94,ka=co.doors.map(e=>{const o=Math.max(e.along,co.level.rampLength+Ns+.26+e.width/2),t=e.width/2+.26+Ns/2;return{...e,along:o,bays:[o-t,o+t]}});function gc(e,o,t=0){return Math.abs(o)<=C0+i1-t&&ka.some(n=>n.side*o>0&&n.bays.some(s=>Math.abs(s-e)<Ns/2-t))}const y1=Ta.points.map(([e,o])=>w0(z0,e,o)),Ee={a0:Ro,a1:(y1[0][0]+y1[1][0])/2,hw:Math.abs(y1[0][1]-y1[1][1])/2},Nh={a0:-1.6},Je={a0:Ee.a1,a1:Ee.a1+5,hw:1.7,path:.95},Be=N0([-170.75,68.45],[.3,.954]),$o=1.15,Ao=7.4,ve=1.45,Qo=te+2.85,wc=[-176.66,20.09],xc=[-128.57,91.95],Bh=-.16,K0={x0:-185,x1:-168.3,z0:10.6,z1:29.4},xo=[{id:"walk-apron",f:z0,a0:Nh.a0,a1:.02,c0:-C0,c1:C0,kind:1,y:0},{id:"walkway",f:z0,a0:0,a1:Ro,c0:-C0,c1:C0,kind:2,y:M0},{id:"walk-court",f:z0,a0:Ee.a0,a1:Ee.a1,c0:-Ee.hw,c1:Ee.hw,kind:2,y:M0},{id:"miguel",f:Be,a0:0,a1:Ao,c0:-ve,c1:ve,kind:2,y:te},{id:"junction",f:N0([-145.08,52.69],[.5034,.864]),a0:-1.6,a1:1.6,c0:-1.6,c1:1.6,kind:1,y:0},{id:"walk-garden",f:z0,a0:Je.a0,a1:Je.a1-.5,c0:-.95,c1:Je.path,kind:1,y:M0},{id:"miguel-return",f:Te,a0:-.25,a1:_o,c0:-1.27,c1:1.27,kind:2,y:te}];function Vh(e,o){if(e<0)return 0;const{rampAcross:t,rampLength:n,risers:s}=co.level;return o>t[0]?Math.min(1,e/n)*M0:M0*s.filter(a=>e>=a).length/s.length}function Uh(e,o){return e<0?0:e>=re.end?.5+(te-.5)*Math.min(1,(e-re.end)/(Oc-re.end)):o>=re.across[0]&&o<=re.across[1]?.5*re.risers.filter(t=>e>=t).length/re.risers.length:.5*e/re.end}function $c(e,o){const t=_h(e,o);if(t!==void 0)return t;const n=z5(e,o);if(n!==void 0)return n;const s=i5(e,o);if(s!==void 0)return s;const a=A5(e,o);if(a!==void 0)return a;const r=Mh(e,o);if(r!==void 0)return r;const[l,c]=w0(z0,e,o);if(l>=0&&l<=Ro&&Math.abs(c)<=C0)return Vh(l,c);if(gc(l,c))return M0+fn;if(l>Ro&&l<=Ee.a1&&Math.abs(c)<=Ee.hw||l>Ee.a1&&l<=Je.a1+.3&&Math.abs(c)<=Je.hw+.3)return M0;const[d,p]=w0(p1,e,o);if(d>=0&&d<=zn.steps.end&&Math.abs(p)<=zn.steps.width/2)return Dn*zn.steps.risers.filter(k=>d>=k).length/zn.steps.count;const w=j2.height(e,o);if(w!==void 0)return w;const[h,i]=w0($0,e,o);if(h>0&&Math.abs(i)<2.2)return h>=po?te:i>=mo.across[0]?te*bo.filter(k=>h>=k).length/bo.length:te*h/po;const[m,f]=w0(Lo,e,o);if(m>=0&&m<Oc+1.1&&Math.abs(f)<1.1)return Uh(m,f);const[b,x]=w0(Te,e,o);if(b>-.5&&b<=_o&&Math.abs(x)<1.4)return te;const[g,v]=w0(Be,e,o);return g>-1&&g<Ao+1&&Math.abs(v)<2||is(W2,e,o).d<2?te:0}function is(e,o,t){let n={d:1/0,s:0,side:0},s=0;for(let a=0;a+1<e.pts.length;a++){const r=e.pts[a],l=e.pts[a+1],c=l[0]-r[0],d=l[1]-r[1],p=Math.hypot(c,d);let w=((o-r[0])*c+(t-r[1])*d)/(p*p);w=Math.max(0,Math.min(1,w));const h=r[0]+c*w,i=r[1]+d*w,m=Math.hypot(o-h,t-i);m<n.d&&(n={d:m,s:s+w*p,side:Math.sign(c*(t-r[1])-d*(o-r[0]))}),s+=p}return n}function So(e,o,t,n=0){const[s,a]=w0(e.f,o,t);return s>=e.a0-n&&s<=e.a1+n&&a>=e.c0-n&&a<=e.c1+n}function Me(e,o,t,n,s){return[ot(e,o,n),ot(e,t,n),ot(e,t,s),ot(e,o,s)]}function Hh(e,o){const t=[];for(let n=0;n+1<e.pts.length;n++){const s=e.pts[n],a=e.pts[n+1],r=a[0]-s[0],l=a[1]-s[1],c=Math.hypot(r,l),d=r/c,p=l/c,w=-p*o,h=d*o,i=.02;if(t.push([[s[0]-d*i+w,s[1]-p*i+h],[a[0]+d*i+w,a[1]+p*i+h],[a[0]+d*i-w,a[1]+p*i-h],[s[0]-d*i-w,s[1]-p*i-h]]),n>0){const m=[];for(let f=0;f<16;f++){const b=f/16*Math.PI*2;m.push([s[0]+Math.cos(b)*o,s[1]+Math.sin(b)*o])}t.push(m)}}return t}function vo(e,o,t,n){const s=o.map(([a,r,l])=>[a,n??r-t,l]);if(s.some((a,r)=>!(a[1]<o[r][1])))throw Error("Slab needs positive thickness");e.quad(...o),e.quad(s[3],s[2],s[1],s[0]);for(let a=0;a<4;a++){const r=(a+1)%4;e.quad(s[a],s[r],o[r],o[a])}}function za(e,o){if(o.length<2)throw Error("Sweep needs at least two sections");const t=o.length-1;for(let w=1;w<=t;w++){const h=o[w-1],i=o[w];for(let m=0;m<4;m++){const f=(m+1)%4;e.quad(h[m],h[f],i[f],i[m])}}const[n,s,a,r]=o[0];e.quad(r,a,s,n);const[l,c,d,p]=o[t];e.quad(l,c,d,p)}function Bs(e,o){za(e,o.map(({left:t,right:n,base:s,top:a})=>{if(!(a>s)||t[0]===n[0]&&t[1]===n[1])throw Error("Wall needs positive height and width");return[[t[0],s,t[1]],[t[0],a,t[1]],[n[0],a,n[1]],[n[0],s,n[1]]]}))}function qe(e,o,t,n,s,a=[]){if(!(n>t))throw Error("Wall needs positive thickness");const r=[s,...a].map((w,h)=>{const i=w[0],m=w.at(-1);m&&i[0]===m[0]&&i[1]===m[1]&&(w=w.slice(0,-1));const f=go(w);if(!f)throw Error("Empty wall contour");return f>0==(h===0)?w:[...w].reverse()}),l=([w,h],i)=>{const[m,f]=ot(o,w,i);return[m,h,f]},c=r.map(w=>w.map(([h,i])=>new De(h,i))),d=us.triangulateShape(c[0],c.slice(1)),p=r.flat();for(const w of[-1,1]){const h=e.vertexCount,i=[o.cx*w,0,o.cz*w];for(const m of p)e.vertex(l(m,w<0?t:n),i,...m);for(const[m,f,b]of d)w>0?e.tri(h+m,h+f,h+b):e.tri(h+m,h+b,h+f)}for(const w of r)w.forEach((h,i)=>{const m=w[(i+1)%w.length];e.quad(l(h,t),l(m,t),l(m,n),l(h,n))})}const Oh=()=>P0({key:"eva-mat",surface:`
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
}`}),$h=()=>P0({key:"eva-cover",surface:`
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
}`});function C2(e,o,t){const n=v0(2708),s=e(P0({key:"eva-leaf",params:{side:No},translucency:!0,surface:`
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
}`})),a=e(o.bark),r=new et(0,1,0),l=y=>y.toArray();function c(y,S,P,T=P*.65){T=Math.max(T,.0035);const E=S.clone().sub(y).normalize(),_=E.clone().cross(Math.abs(E.y)>.96?new et(1,0,0):r).normalize(),I=E.clone().cross(_),G=P>.036?8:3;let q=y.clone().addScaledVector(_,P),R=S.clone().addScaledVector(_,T);for(let D=1;D<=G;D++){const j=Math.PI*2*D/G,W=_.clone().multiplyScalar(Math.cos(j)).addScaledVector(I,Math.sin(j)),C=y.clone().addScaledVector(W,P),B=S.clone().addScaledVector(W,T);a.quad(l(q),l(C),l(B),l(R)),P>.024&&(a.quad(l(y),l(C),l(C),l(q)),a.quad(l(S),l(R),l(R),l(B))),q=C,R=B}}function d(y,S,P,T,E,_=0,I=n,G=1){if(P<.001)return;const q=Math.cos(S),R=Math.sin(S),D=y.clone().add(new et(q*P,T,R*P*G)),j=y.clone().lerp(D,.49);j.y+=P*.21,s.seed=_+I();for(const W of[-1,1]){const C=j.clone().add(new et(R*E*W,-E*.38,-q*E*W*G)),B=y.clone().lerp(D,.81).add(new et(R*E*W*.66,P*.08,-q*E*W*G*.66));s.quadUV(l(y),l(C),l(B),l(D),[.5,0],[.5+W*.5,.48],[.5+W*.33,.81],[.5,1])}}function p(y,S,P,T=0,E=1){const _=n()*6;for(let I=0;I<P;I++){const G=S*(.51+.6*n());d(y,_+I*2.4,G,G*(n()*1.9-.96),G*(T?.43:.24),T,n,E)}}function w(y,S,P,T,E=0){const _=a.idx.length,I=s.idx.length;for(let G=0;G<T*(.55+t*.45);G++){const q=G*2.4,R=P*Math.sqrt(n()),D=y.clone().add(new et(Math.cos(q)*R,S*(.5+n()*.51),Math.sin(q)*R));c(y,D,.009,.003);for(let j=1;j<=3;j++)p(y.clone().lerp(D,j/3),.089+P*.13,6);E&&n()<.23&&p(D,.048,7,E)}y.x>Ma-P-.12&&y.x<Nn[1]+P+.12&&y.z>1&&(a.idx.length=_,s.idx.length=I)}for(const[y,S]of[[.17,5.8],[7.21,18.76],[20.66,24.06]]){for(let P=y;P<S;P+=.14)w(new et(P,ge(P)+.05,1.31),.35+n()*.059,.137,9);for(let P=y+.51;P<S;P+=1.26+n()*.75)w(new et(P,ge(P)+.05,2.1+n()*.49),.4+n()*.48,.31,18,1)}for(const[y,S]of[[16.42,20.64],[23.73,29.43],[32.12,34.13]])for(let P=y;P<S;P+=.26)w(new et(P,y>32?.66:ge(y)+.26,y>32?-2.067:-1.26),.46+n()*.36,.17,14,n()<.5?2:1);function h(y,S,P,T,E){const _=y.clone().add(new et(Math.cos(S)*P,P*(.31+n()),Math.sin(S)*P));if(y.x<22?(T===3&&(_.y+=.76*P),_.z=Math.max(-1.24,Math.min(_.y<2.98?-.99:.72,_.z))):_.z=Math.max(-3.19,Math.min(-2.28,_.z)),E>.035){const I=y.clone().lerp(_,.43);I.y-=.09*P,I.x+=.11*P*Math.sin(S),c(y,I,E,E*.83),c(I,_,E*.83,E*.64)}else c(y,_,E,E*.64);if(T)for(let I=0;I<3;I++)h(_,S+I*2.1+n(),P*.66,T-1,E*.56);else{const I=y.x<22?.315:.263;for(let G=0;G<4;G++)p(y.clone().lerp(_,.25*(G+1)),I,9)}}const i=new et(31.47,.82,-3.05),m=e(o.pot);for(let y=0;y<20;y++){const S=(P,T,E)=>[i.x+Math.cos(P*Math.PI/10)*T,E,i.z+Math.sin(P*Math.PI/10)*T];m.quad(S(y,.18,.82),S(y,.265,1.24),S(y+1,.265,1.24),S(y+1,.18,.82)),m.quad(S(y,.27,1.19),S(y,.27,1.26),S(y+1,.27,1.26),S(y+1,.27,1.19)),e(o.soil).quad(S(y,0,1.24),S(y+1,.27,1.24),S(y+1,.27,1.24),S(y,.27,1.24))}const f=new et(31.31,2.14,-2.91);c(i,f,.042);for(let y=0;y<8;y++)h(f,y*2.4,.23+.03*y,1,.018);w(new et(31.47,1.21,-3.05),.32,.21,14);const b=new et(17.34,.87,-1.31),x=new et(17.04,2.73,-1.03),g=new et(17.37,1.63,-1.26),v=[[b,.135],[b.clone().lerp(g,.68),.111],[g,.11],[g.clone().lerp(x,.22),.099],[x,.078]];for(let y=0;y<12;y++){let S=function(P,T){const[E,_]=v[P],I=T*Math.PI/6;return l(E.clone().add(new et(Math.cos(I)*_,0,Math.sin(I)*_)))};for(let P=1;P<v.length;P++)a.quad(S(P-1,y),S(P,y),S(P,y+1),S(P-1,y+1));a.quad(l(x),S(4,y+1),S(4,y+1),S(4,y))}for(const y of[-1,1]){const S=g.clone().lerp(x,y<0?.39:.68),P=S.clone().add(new et(y*.24,.32,.055)),T=P.clone().add(new et(y*.46,.43,.19));c(S,P,.069,.054),c(P,T,.057,.039),h(T,y<0?2.7:.31,.58,2,.039)}for(let y=0;y<12;y++)h(x,y*2.4,.32+n()*.2,2,.028);for(let y=0;y<6;y++)h(x,y*1.04,.73+n()*.36,3,.081);for(let y=0;y<5;y++){const S=new et(8.97+n()*.77,.83,-2.98+n()*.5),P=S.clone().add(new et(n()*.48-.24,1.1+n(),n()*.54-.27));c(S,P,.094,.063);for(let T=0;T<9;T++){const E=.5+y*.82+T*Math.PI+.24*n(),_=P.clone().add(new et(Math.cos(E)*n()*.83,.32+n()*.76,Math.sin(E)*n()*.87));c(P,_,.03,.015);const I=.29+n()*.73,G=.53+n()*.91,q=.213+n()*.14;s.seed=.18+n()*.77;const R=Math.cos(E),D=Math.sin(E);for(const j of[-1,1]){let W=_,C=_.clone().add(new et(D*.005*j,0,-R*.005*j));for(let B=1;B<=9;B++){const O=B/9,F=q*Math.pow(Math.sin(Math.PI*O),.56),V=.24*Math.sin(O*Math.PI),U=_.clone().add(new et(R*I*O,G*O+V,D*I*O)),$=U.clone().add(new et(D*F*j,-F*(.35+.27*Math.sin(O*11+y)),-R*F*j)),H=(B-1)/9;if(B===1||B===9||(T+3*y+B*2+j)%13!==0)s.quadUV(l(W),l(U),l($),l(C),[.5,H],[.5,O],[.5+.5*j,O],[.5+.5*j,H]);else{const at=C.clone().lerp($,.8);s.quadUV(l(W),l(U),l(at),l(C),[.5,H],[.5,O],[.5+.5*j,O],[.5+.5*j,H])}W=U,C=$}}}}const k=v0(2706);function z(y){let S=y;const P=3+Math.floor(k()*5);for(let T=0;T<P;T++){const E=S.clone().add(new et(k()*.13-.065,-.108,-.027));c(S,E,.008,.006);for(let _=0;_<6;_++){const I=.086+k()*.105;d(E,_*2.4+T,I,I*(k()-.72),I*.32,0,k)}S=E}}function M(y,S,P,T,E=1){const _=(G,q,R,D=0)=>p(G,q,R,D,E),I=y.clone().lerp(S,.68);y.x>33&&I.set(34.25,2.98,-2.12),I.x-=.16,c(y,I,.032),c(I,S,.024);for(let G=0;G<6;G++){const q=.28+.12*G,R=y.clone().lerp(I,q),D=G%2?1:-1,j=R.clone().add(new et((.09+n()*.21)*D,.21+n()*.19,(y.z>0?-.06:.06)*E));for(let W=1;W<=3;W++){const C=R.clone().lerp(j,W/4),B=C.clone().add(new et(D*(.06+.17*n()),n()*.29-.095,(y.z>0?-1:1)*.085*E));c(C,B,.005,.002),_(B,.165,6),T&&G>2&&n()<.42&&_(B,.065,6,T)}c(R,j,.009),_(j,.177,9),_(R,.126,6)}for(const G of[-1,1]){let q=S;for(let R=1;R<=12;R++){const D=S.clone().addScaledVector(P,R*G/12);D.y+=.13*Math.sin(R*.75)+.16*Math.sin(R*.49+y.x)-.095*n(),c(q,D,.014),D.z>3&&D.x>7.45&&D.x<14.2&&R%2===0&&z(D);for(let j=0;j<6;j++){const W=D.clone().add(new et(n()*.38-.19,n()*.66-.36,(n()*.36-.18)*E));c(D,W,.004),_(W,.194,8),_(D.clone().lerp(W,.49),.154,5),T&&n()<.71&&_(W,.099,9,T)}q=D}}}for(const[y,S,P]of[[3.56,3.36,1],[8.46,3.32,2],[12.35,3.32,1],[16.63,4.37,0],[22,4.33,1]])M(new et(y,ge(y),S),new et(y,ge(y)+2.06,S-.04),new et(y===16.63?1.34:y===22?1.02:1.81,0,0),P);M(new et(27.6,.94,.94),new et(27.6,2.78,.935),new et(.78,0,0),1,.165),M(new et(28.87,.86,-1.22),new et(28.68,3.68,-1.19),new et(1.49,0,0),1),M(new et(33.73,.66,-2.05),new et(34.33,3.38,-.89),new et(0,0,1.32),1),M(new et(11.27,.77,-5.43),new et(11.24,2.67,-4.58),new et(0,0,1.68),1),M(new et(24.05,.63,1.69),new et(24.09,2.74,2.16),new et(0,0,.94),1);for(let y=32.2;y<34.1;y+=.13){const S=new et(y,.68,-2.03);for(let P=0;P<13;P++)d(S,P*2.4,.18+n()*.21,.08+n()*.36,.019)}for(let y=16.58;y<20.63;y+=.3){const S=new et(y,ge(16.3)+.295,-1.13);for(let P=0;P<9;P++)d(S,P*2.4,.088+n()*.15,.15+n()*.21,.012)}for(const y of[18.52,20.86]){const S=new et(y,.65,4.1);c(S,S.clone().addScaledVector(r,2.54),.048);for(let P=0;P<10;P++)w(S.clone().addScaledVector(r,.236*P),.36,P>7?.12:.23,13)}const u=new et(17.86,3.17,3.82);c(new et(18,.65,3.82),u,.103,.082);for(let y=0;y<14;y++){const S=y*2.4,P=Math.cos(S),T=Math.sin(S);let E=u;for(let _=1;_<=17;_++){const I=_/17,G=u.clone().add(new et(P*I*1.43,2.37*I-(1.1+y*.128)*I*I,T*I*1.43));c(E,G,.013*(1-I*.8));for(const q of[-1,1])d(G,S+q*1.24,.38*Math.sin(Math.PI*I)+.04,-.215*I,.032);E=G}}for(const y of[16.61,16.93,17.77,18.12,18.51,18.96,19.41,19.86,20.37])w(new et(y,ge(16.3)+.28,-1.25),.57+n()*.32,.146,18);for(const y of[5.81,7.19,18.76,20.64])for(let S=0;S<5;S++)w(new et(y,ge(y)+.05,1.47+S*.125),.25+n()*.13,.092,7)}const Yh=`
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
`,[Xh,M1]=ga,Zh=`
  vec2 offsetMP=wp.xz-vec2(${g0(Xn.ox)},${g0(Xn.oz)});
  vec2 mp=vec2(dot(offsetMP,vec2(${g0(Xn.ax)},${g0(Xn.az)})),
               dot(offsetMP,vec2(${g0(Xn.cx)},${g0(Xn.cz)})));
  if (wp.y<.01 && abs(mp.y)<2.6) {
    if(mp.x>=${g0(fa.paving.along[0])} && mp.x<${g0(ga[0].a)} &&
       mp.y>=${g0(fa.paving.across[0])} && mp.y<=${g0(fa.paving.across[1])}){
      c=brokenStone(p,g_fw,rough,h);
      glaze=0.;
    }
    vec2 bounds=vec2(1.,-1.);
    ${ga.map(({a:e,b:o,l:t,r:n,t:s,s:a})=>`
    if(mp.x>=${g0(e)} && mp.x<${g0(o)}) bounds=mix(vec2(${g0(t)},${g0(s)}),vec2(${g0(n)},${g0(a)}),(mp.x-${g0(e)})/${g0(o-e)});`).join("")}
    bool apron=mp.x>=${g0(Dr.along[0])} && mp.x<${g0(Dr.along[1])} && mp.y<${g0(Dr.across[1])};
    if(mp.y>=bounds.x && (mp.y<=bounds.y || apron)){
      float pitch=${g0(fc.tilePitch)};
      // Cut the edge tile at the coping return. Bring the grid into
      // alignment over the next section without a jump mid-row.
      float right=bounds.y;
      if(mp.x>=${g0(M1.a)} && mp.x<${g0(M1.b)})
        right=mix(${g0(Xh.s)},right,smoothstep(${g0(M1.a)},${g0(M1.b)},mp.x));
      vec2 tile=vec2((mp.y-bounds.x)*${g0(fc.columns)}*pitch/(right-bounds.x),mp.x-${g0(ga[0].a)});
      c=terracottaTile(tile,pitch,7.,rough,h)*vec3(1.,1.12,1.22);
      float edge=tileLattice(tile,vec2(pitch),0.).edge;
      float joint=1.-smoothstep(.008,.016+g_fw,edge);
      c=mix(c,vec3(.41,.37,.34)*(.85+.3*vnoise2(p*54.)),joint);
      glaze=0.;
    }
  }`,Kh=new To(z0.ox,z0.oz,z0.ax,z0.az),L2=`
vec2 wallUV(vec3 wp, vec3 wn){ return abs(wn.y) > 0.7 ? wp.xz : vec2(dot(wp.xz, normalize(vec2(-wn.z, wn.x) + 1e-5)), wp.y); }
`;function Si(e=new k0(1,1,1),o="stucco"){return P0({key:o,uniforms:{uTint:{value:e},uWalkF:{value:Kh}},surface:L2+`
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
}`})}const F2=`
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
`;function Jh(){const{risers:e,stepAcross:o}=co.level;return P0({key:"painted",surface:L2+F2+`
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
  vec2 axis = vec2(${g0(z0.ax)},${g0(z0.az)});
  vec2 rel = wp.xz - vec2(${g0(z0.ox)},${g0(z0.oz)});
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
}`})}const N2=`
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
`;function Qh(e){return P0({key:"ground",physical:!0,uniforms:{...e,uPoolPlan:{value:D2()}},surface:N2+p2+Cc+`
uniform vec4 uLaneA[${Re.segments}]; uniform vec4 uLaneB[${Re.segments}];
uniform vec4 uGateway, uEva, uSouth, uElenaGrid, uCervantesRise, uMatAcross;
uniform vec4 uRectA[${Re.rectangles}]; uniform vec4 uRectB[${Re.rectangles}]; uniform vec4 uRectC[${Re.rectangles}];
uniform vec4 uMatA[${Re.mats}];
${E2}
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
  for (int i = 0; i < ${Re.segments}; i++) {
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
  for (int i = 0; i < ${Re.rectangles}; i++) {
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
      elenaHall = elena && distance(uRectA[i].xy,vec2(${g0(z0.ox)},${g0(z0.oz)})) < 0.01;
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
  for (int i = 0; i < ${Re.mats}; i++) {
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
  ${Yh}
  ${Zh}
  s.albedo = c;
  s.rough = clamp(rough, 0.05, 1.0);
  s.height = h;
  s.clear = glaze;
  s.ccRough = 0.14;
  return s;
}`})}function t3(e="terracotta"){return P0({key:e,surface:N2+`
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
}`})}function e3(){return P0({key:"rubber",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  vec2 f = fract(wp.xz / 0.03) - 0.5;
  float stud = smoothstep(0.32, 0.22, length(f));
  float dust = fbm2(wp.xz * 6.0);
  s.albedo = mix(vec3(0.5, 0.045, 0.03), vec3(0.45, 0.2, 0.15), (1.0 - stud) * dust * 0.35);
  s.rough = 0.8 - stud * 0.15;
  s.height = stud * 0.0025;
  return s;
}`})}function o3(){return P0({key:"roof",surface:`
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
}`})}function k1(e=new k0(.28,.14,.07),o="timber"){return P0({key:o,physical:!0,uniforms:{uTone:{value:e}},surface:`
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
}`})}function bc(e,o){return P0({key:o,uniforms:{uIron:{value:e}},surface:`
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
}`})}function n3(){return P0({key:"glass",physical:!0,surface:`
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
}`})}function s3(){const e=P0({key:"awning",surface:`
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
}`});return e.side=No,e}function Fr(e="leaves",o=.55){const t=P0({key:e,translucency:!0,uniforms:{uLeafRough:{value:o}},vertexBegin:`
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
}`});return t.side=No,t}function er(e=new k0(.2,.15,.11),o="bark"){return P0({key:o,uniforms:{uBark:{value:e}},surface:`
uniform vec3 uBark;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float n = fbm3(vec3(wp.x * 9.0, wp.y * 2.0, wp.z * 9.0));
  float f = vnoise(wp * 30.0);
  s.albedo = uBark * (0.65 + 0.6 * n);
  s.rough = 0.9;
  s.height = n * 0.006 + f * 0.0015;
  return s;
}`})}function a3(){return P0({key:"pot",surface:`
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
}`})}function or(e=null,o=new k0(.78,.78,.74),t="ceramic"){return P0({key:t,physical:!0,params:e?{map:e}:{},uniforms:{uCer:{value:o}},surface:`
uniform vec3 uCer;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = uCer * (0.95 + 0.08 * fbm3(wp * 5.0));
  s.rough = 0.3;
  s.clear = 0.9; s.ccRough = 0.08;
  return s;
}`})}function r3(){return P0({key:"coping",surface:`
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
}`})}function c3(){return P0({key:"brass",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  s.albedo = vec3(0.62,0.37,0.11);
  s.metal = 0.63;
  s.rough = 0.32 + 0.1 * vnoise(wp * 70.0);
  return s;
}`})}function i3(){return P0({key:"foliagecore",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  float clump = fbm3(wp * 6.0);
  float blade = vnoise(wp * vec3(38.0,65.0,38.0));
  float detail = smoothstep(0.32,0.76,0.65 * blade + 0.35 * clump);
  s.albedo = mix(vec3(0.009,0.024,0.005),vec3(0.074,0.18,0.029),detail);
  s.height = 0.009 * detail + 0.02 * clump;
  s.rough = 0.88;
  return s;
}`})}function l3(){return P0({key:"steel",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = vec3(0.56, 0.57, 0.58);
  s.metal = 1.0;
  s.rough = 0.28 + 0.1 * vnoise(wp * 40.0);
  return s;
}`})}function h3({centre:e,depths:o,steps:t}){return P0({key:"water",uniforms:{uBasin:{value:new To(...e,...o)},uFlight:{value:t?new To(...t.start,...t.forward):new To},uBend:{value:new et(...(t==null?void 0:t.bend)??[0,0],t!=null&&t.bend?2:t?1:0)}},physical:!0,surface:`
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
}`})}function d3(){return P0({key:"pooltile",physical:!0,surface:`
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
}`})}function Pi(e=6){return P0({key:"lanternglass",uniforms:{uGlow:{value:e}},surface:`
uniform float uGlow;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = vec3(0.6, 0.5, 0.35);
  s.rough = 0.15;
  s.emissive = vec3(1.0, 0.62, 0.28) * uGlow * (0.94 + 0.06 * sin(uTime * 7.0 + wp.x * 3.0));
  return s;
}`})}function f3(){const e=P0({key:"lanternpane",transparent:!0,surface:`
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
}`});return e.transparent=!0,e.depthWrite=!1,e.side=No,e}function Hs(e,o){return P0({key:o,uniforms:{uCloth:{value:e}},surface:`
uniform vec3 uCloth;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float weave = sin(uv.x * 900.0) * sin(uv.y * 900.0);
  s.albedo = uCloth * (0.9 + 0.1 * fbm3(wp * 4.0));
  s.rough = 0.9;
  s.height = weave * 0.0002;
  return s;
}`})}function u3(){return P0({key:"coir",surface:`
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
  vec2 rel = wp.xz - vec2(${g0(z0.ox)},${g0(z0.oz)});
  vec2 axis = vec2(${g0(z0.ax)},${g0(z0.az)});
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
}`})}function p3(){return P0({key:"soilmound",surface:`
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
}`})}function m3(e,o,t){const n=e.painted,s=e.ironBlack,a=e.timberDark;t(e.ironGreen,33.11,33.44,.203,.41,1.53,1.89),t(s,33.15,33.4,.193,.21,1.76,1.8),t(e.ironGreen,33.09,33.46,.182,.42,1.883,1.92),t(e.brass,33.24,33.29,.193,.21,1.615,1.65),za(o(n),Array.from({length:25},(p,w)=>{const h=-5.22+w*.052,i=2.98-.4*(h+4.6)**2;return[[11.72,2.69,h],[11.72,i,h],[11.36,i,h],[11.36,2.69,h]]}));for(let p=0;p<12;p++){const w=-5.074+p*.079;t(a,11.51,11.55,w,w+.075,.805,2.73)}t(e.brass,11.45,11.53,-4.4,-4.25,1.72,1.756);for(const p of[-5.66,-3.39]){t(n,11.65,11.78,p-.63,p+.63,4,5.92),t(a,11.63,11.66,p-.5,p+.5,4.1,5.72);for(let w=0;w<24;w++)t(a,11.592,11.633,p-.48,p+.48,4.11+w*.066,4.161+w*.066);t(n,11.55,11.79,p-.66,p+.66,5.73,5.85)}function r(p,w,h,i,m,f,b){const x=p-h/2,g=p+h/2,v=(M,u,y,S,P,T,E)=>t(M,u,y,w+(f>0?S:-P),w+(f>0?P:-S),i+T,i+E),k=b==="gate";k||v(e.glass,x,g,0,.035,0,m);for(const M of[x-.06,g])v(n,M,M+.06,-.012,k?.11:.122,-.04,m+.065);if(v(n,x-.09,g+.09,0,.11,m,m+.085),v(e.terracotta,x-.08,g+.08,0,.14,-.04,0),b==="grille"){for(let M=x;M<=g;M+=.106)v(s,M,M+.016,.118,.134,0,m);for(const M of[0,.19,m*.53,m-.18,m-.025])v(s,x,g,.104,.126,M,M+.024);for(const M of[x,g-.032])v(s,M,M+.032,.035,.14,0,m);v(a,p-.024,p+.024,.034,.06,0,m);return}const z=Math.ceil(h/.088);for(let M=0;M<z;M++){const u=x+M*h/z;v(M%5===1?e.timberBench:a,u,u+h/z-.003,.034,.063,.01,m)}for(const M of[x,p-.024,g-.048])v(a,M,M+.048,.06,.081,0,m);if(k){for(const M of[.01,m-.13])v(a,x,g,.064,.085,M,M+.112);v(e.brass,g-.14,g-.084,.064,.108,.89,1.04),v(e.steel,g-.22,g-.085,.106,.135,.96,.985)}else for(let M=.07;M<m-.06;M+=.06)v(a,x+.04,g-.04,.061,.09,M,M+.039)}r(12.43,-1.96,.89,.78,2.1,1,"gate"),r(6.5,3.58,.94,.77,1.92,-1,"gate"),r(19.7,4.54,1.54,.65,2,-1,"gate"),r(25.515,1.14,1,.57,2.1,-1,"gate"),r(29.245,1.92,1.05,.87,2.09,-1,"gate"),r(32.49,.61,.83,.57,2.1,-1,"gate");for(const[p,w,h]of[[14.91,-1.8,1.27],[18.42,-1.5,1.34],[25.37,-1.49,1.56],[28.18,-1.49,1.14],[33,-2.27,1.14]])r(p,w,h,1.58,1.55,1,"grille");for(const[p,w,h]of[[12.63,-1.8,1.07],[15,-1.8,1.26],[19.45,-1.5,.91],[24.9,-1.49,1.3],[28.14,-1.49,1.18],[31.35,-1.8,.97]])r(p,w,h,4.19,1.56,1,"shutter");for(const[p,w]of[[17,4.79],[21.8,4.79],[26,3.14],[30.7,.99]])r(p,w,1.38,4.05,1.63,-1,"shutter");for(const[p,w,h]of[[11.69,16.3,-1.8],[16.3,29.54,-1.49],[29.54,32,-1.8],[32,34.2,-2.27]])t(n,p,w,h-.22,h+.108,6.18,6.36),t(n,p,w,h-.16,h+.045,6.36,6.47);t(n,11.76,13.12,-1.82,-1.36,2.99,3.09);for(const p of[11.87,12.91])t(a,p,p+.078,-1.8,-1.38,2.89,2.99);t(e.awning,14.1,15.68,-1.81,-1.28,3.19,3.235),t(e.awning,14.1,15.68,-1.31,-1.28,3.06,3.2);for(const p of[29.55,31.97]){const w=p<31;t(n,w?p-.03:32,w?29.68:32.18,-1.9,-1.635,.32,1.15),t(n,w?p:32,w?29.68:p+.17,-1.86,-1.67,1.15,3.2),t(n,p-.03,p+.2,-1.9,-1.64,1.57,1.606)}za(o(n),Array.from({length:43},(p,w)=>{const h=Math.cos(Math.PI*(1-w/42)),i=30.845+1.155*h,m=3.12-.63*(1-Math.sqrt(1-h*h));return[[i,m,-2.08],[i,3.15,-2.08],[i,3.15,-1.765],[i,m,-1.765]]})),t(e.soil,27.25,27.94,.875,1.035,.82,.961),t(n,27.19,28,.832,.875,.42,.998);for(const p of[27.19,27.94])t(n,p,p+.06,.875,1.035,.42,.998);for(const[p,w]of[[24.24,25.01],[26.02,28.42],[29.84,32.04]])t(n,p,w,.947,1.08,.41,.91),t(n,p,w,.932,1.08,.91,.938);t(n,31.41,31.91,-3.501,-3.48,1.04,1.42),t(e.steel,31.45,31.87,-3.481,-3.474,1.08,1.385),t(s,31.95,32.02,-1.88,-1.21,2.95,3.006),t(s,31.85,32.09,-1.46,-1.2,2.86,2.95),t(e.lanternPane,31.88,32.06,-1.43,-1.22,2.59,2.86),t(s,31.855,32.08,-1.45,-1.19,2.54,2.59);for(const p of[31.86,32.056])for(const w of[-1.44,-1.226])t(s,p,p+.02,w,w+.02,2.58,2.89);const l=bc(new k0(.19,.082,.054),"eva-oxide");l.name="oxidised-iron";const c=$h();c.name="cast-lid";const d=o(c);for(let p=0;p<48;p++){let w=function(m,f){const b=29.99+Math.cos(m)*.192;return[b,ge(b)+f,-.63+Math.sin(m)*.192]};const h=p*Math.PI/24,i=(p+1)*Math.PI/24;for(const m of[1,-1]){const f=m>0?.004:-.01,b=[0,m,0],x=d.vertex([29.99,ge(29.99)+f,-.63],b,0,0),g=v=>d.vertex(w(v,f),b,.192*Math.cos(v),.192*Math.sin(v));d.tri(x,g(m>0?i:h),g(m>0?h:i))}d.quad(w(h,-.01),w(h,.004),w(i,.004),w(i,-.01))}for(const[p,w,h]of[[0,9.79,-1.06],[0,Ma,1.06],[Nn[1],5.95,1.06],[7.05,18.9,1.06],[20.5,24.24,1.06]])for(let i=p;i<w;i+=.54){const m=Math.min(w,i+.54);t(n,i,m,h-.06,h+.06,.21,ge(i)+.114),t(n,i,m,h-.049,h+.049,ge(i)+.112,ge(i)+.124)}for(const p of[.45,26.08]){const w=ge(p);for(let h=0;h<57;h++)t(l,p-.055,p+.055,-1+h*.035,-.982+h*.035,w-.004,w+.007);for(const h of[p-.066,p+.055])t(l,h,h+.011,-1,1,w-.008,w+.008)}for(const[p,w,h]of[[2.6,-1.9,.63],[2.2,-2.7,.57],[31.92,.24,.29],[30.7,-.08,.26]]){const i=ge(p)+(p<4?.075:.007);t(l,p-h/2,p+h/2,w-h*.42,w+h*.42,i-.03,i),t(l,p-h*.46,p+h*.46,w-h*.38,w+h*.38,i,i+.004);for(let m=-5;m<=5;m++){const f=p+m*h*.075;t(l,f-.004,f+.004,w-h*.34,w+h*.34,i+.004,i+.006)}}for(const[p,w]of[[9.77,-1.58],[2.2,-3.35],[1.8,-1.76]]){const h=ge(p),i=p===1.8?2.83:.61;if(t(e.ironGreen,p-.065,p+.065,w-.065,w+.065,h,h+i),t(e.lanternPane,p-.11,p+.11,w-.11,w+.11,h+i-.16,h+i+.042),t(s,p-.133,p+.133,w-.133,w+.133,h+i+.04,h+i+.086),i>1){for(let m=0;m<9;m++){const f=.18-.017*m;t(s,p-f,p+f,w-f,w+f,h+i+.086+m*.02,h+i+.106+m*.02)}t(e.steel,p-.16,p+.16,w-.02,w+.086,h+2.28,h+2.39)}}}const B2=()=>P0({key:"eva-pressed-clay",surface:r5+`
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
}`}),V2=()=>P0({key:"eva-lime",surface:`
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
}`}),Yc=()=>P0({key:"eva-earth",surface:`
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
}`});function v3(e,o=1,t=!0){const n=new no;n.name="W2",n.position.set(Ze.ox,0,Ze.oz),n.rotation.y=Math.atan2(-Ze.az,Ze.ax);const s=B2(),a=V2(),r=Yc(),l=new Map;function c(u){return l.has(u)||l.set(u,new I0),l.get(u)}function d(u,y,S,P,T,E,_){c(u).box(y,E,P,S,_,T)}function p(u,y,S,P,T,E=0,_=!1){const I=[y,...ja.filter(q=>q>y&&q<S),S];function G(q,R){return[q,ge(q)+E,R+(_?Do(q):0)]}for(let q=1;q<I.length;q++){const R=I[q-1],D=I[q];c(u).quadUV(G(R,P),G(R,T),G(D,T),G(D,P),[R,P],[R,T],[D,T],[D,P])}}let w=0;for(const u of ie.drains)p(s,w,u-ie.drainHalfWidth,-1,1),p(e.ironBlack,u-ie.drainHalfWidth,u+ie.drainHalfWidth,-1,1),w=u+ie.drainHalfWidth;p(s,w,Fe,-1,1,0,!0);const h=u=>{const[y,S]=w0(Ze,...ot(Lo,ie.ramp.end,-u));return[y,.5,S]};c(s).quadUV([Fe,ge(Fe),Do(Fe)-1],[Fe,ge(Fe),Do(Fe)+1],h(1.05),h(-1.05),[Fe,-1],[Fe,1],[Fe+ie.gate-ie.ramp.end,1.05],[Fe+ie.gate-ie.ramp.end,-1.05]),p(e.lawn,0,9.9,-6,-1,.07);for(const[u,y,S]of[[0,Ma,3.6],[Nn[1],5.95,3.6],[7.05,15.19,3.6],[15.19,18.9,4.63],[20.5,24.24,4.63]])p(r,u,y,1,S,.06);for(const[u,y,S]of[[5.95,7.05,3.6],[18.9,20.5,4.63]]){p(s,u,y,1,S);for(const P of[u-.11,y])d(a,P,P+.11,1.1,S,.25,ge(P)+.115)}p(s,20.78,23.61,-1.5,-1),p(s,11.45,16.3,-1.82,-1),p(s,9.9,11.45,-5.15,-1),d(a,9.79,9.9,-6,-1,.26,ge(9.9)+.12),p(r,9.9,11.45,-6,-5.15,.06),d(a,9.9,11.45,-5.25,-5.15,.26,.918),p(s,24.24,29.5,1,1.24),d(a,24.32,28.55,1.21,3.24,.3,.67);function i(u,y,S,P,T=2){d(a,u,y,S,P,0,ge((u+y)/2)+T)}i(2.9,3.12,3.6,10.1);for(const u of[6.5,10.84,15.19])i(u,u+.19,3.71,10.4,1.86);i(2.9,6.025,3.49,3.71),i(6.975,15.19,3.49,3.71),i(15.19,15.41,3.6,4.72),i(15.19,18.9,4.51,4.73),i(20.5,24.25,4.51,4.73),d(e.timber,6.025,6.975,3.58,3.67,.73,2.69),d(e.timber,18.9,20.5,4.54,4.65,.6,2.68),i(11.66,11.86,-6.35,-1.801,5.7),i(11.45,11.69,-6.2,-5.075),i(11.45,11.69,-4.125,-1.78),d(e.timber,11.54,11.64,-5.075,-4.125,.8,2.75),i(11.69,11.92,-3.52,-1.8,5.68),i(12.94,16.3,-3.52,-1.8,5.68),d(e.timberDark,11.92,12.94,-3.52,-1.96,.72,2.91),d(a,11.92,12.94,-3.52,-1.8,2.91,6.45),d(e.terracotta,11.92,12.94,-2,-1.77,.56,.78),i(16.3,20.78,-3.51,-1.5,5.65),i(23.61,29.54,-3.51,-1.49,5.72),d(a,20.78,23.61,-3.52,-1.49,3.66,6.31);for(const[u,y]of[[16.3,20.78],[23.61,29.54]]){d(e.painted,u,y,-1.5,-1,0,ge(u)+.29);const P=ge(u)+.29;d(r,u+.066,y-.066,-1.5+.01,-1.078,P,P+.022),d(a,u,y,-1.078,-.992,P,P+.067);for(const T of[u,y-.066])d(a,T,T+.066,-1.5,-1.078,P,P+.067)}i(29.54,29.68,-3.51,-1.8,5.77),i(32,34.2,-3.51,-2.27,5.77),d(a,29.68,32,-3.51,-1.8,3.13,6.31);function m(u,y,S,P,T,E,_=ie.face.tread){const I=c(e.terracotta),G=[[u,E,S],[u,E,P],[y,E,P],[y,E,S]],q=G.map(([D,,j])=>[D,T,j]);I.quad(q[3],q[2],q[1],q[0]);for(let D=0;D<4;D++){const j=(D+1)%4;I.quad(q[D],q[j],G[j],G[D])}const R=c(s);R.seed=_,R.quadUV([u,E,S],[u,E,P],[y,E,P],[y,E,S],[u,S],[u,P],[y,P],[y,S]),R.seed=ie.face.lane}m(29.68,32,-3.51,-1.8,.3,.82,ie.face.porch),d(e.painted,29.68,30.82,-1.8,-1.25,.3,.68),d(e.painted,29.68,30.82,-1.8,-1.57,.68,.804),m(29.68,30.82,-1.57,-1.235,.68,.696),m(29.68,30.82,-1.8,-1.56,.804,.82);const f=(u,y)=>[u,ge(u)+y,Do(u)-1],b=(u,y)=>[[30.82,y,-1.8],f(30.82,u),f(32,u),[32,y,-1.8]];vo(c(e.painted),b(0,.805),0,.32);const x=Oh();x.name="porch-mat",vo(c(x),b(.015,.82),.015);for(const[u,y,S]of[[29.54,29.68,-1.81],[29.68,30.82,-1.25]]){const P=(E,_)=>[E,ge(E),_],T=E=>Do(E)-1;c(s).quadUV(P(u,S),P(u,T(u)),P(y,T(y)),P(y,S),[u,S-Do(u)],[u,-1],[y,-1],[y,S-Do(y)])}function g(u,y,S,P,T,E){const _=(I,G)=>[I,ge(I)+T,G];vo(c(E),[_(u,P),_(u,Do(u)-1-S),_(y,Do(y)-1-S),_(y,P)],0,.25)}const v=34.18,k=(u,y)=>[u,ge(u)+.19,y];g(32.08,v-.08,0,-2.27,.17,a),vo(c(r),[k(32.08,-2.27),k(32.08,Do(32.08)-1.081),k(v-.08,Do(v-.08)-1.081),k(v-.08,-2.27)],.02);for(const u of[32,v-.08])g(u,u+.08,0,-2.27,.24,a);const z=(u,y)=>[u,ge(u)+.24,Do(u)-1-y];vo(c(a),[z(32.08,.081),z(32.08,0),z(v-.08,0),z(v-.08,.081)],.07),g(v,Fe,0,-1.96,.17,a),i(34.18,Fe,-2.32,-1.91,2.27);const M=Fe-32.94;c(a).obox(32.94+M/2,.85,.985,-.1724,M*1.024,1,0,2.78),p(s,29.5,Fe,1,1.5,0,!0),i(24.24,25.01,1.04,1.23,2.08),i(26.02,28.65,1.04,1.23,2.08),i(24.24,24.44,1.23,3.43,2.08),i(24.24,28.65,3.14,3.43,5.68),d(e.timberDark,25.01,26.02,1.14,1.24,.5,2.68),za(c(e.painted),Array.from({length:31},(u,y)=>{const S=24.82+y*.047,P=2.91-.31*(S-25.5)**2;return[[S,2.66,.98],[S,P,.98],[S,P,1.32],[S,2.66,1.32]]}));for(const u of[24.9,26.02])d(a,u,u+.11,.986,1.31,.32,2.69);for(const[u,y]of[[24.24,24.9],[26.13,28.42]])d(a,u,y,1.006,1.262,2.61,2.716);d(a,24.207,24.47,1.262,3.19,2.61,2.716),i(29.84,32.04,.99,3.43,5.68),d(a,28.65,29.84,1.04,3.42,3.01,6.26),d(e.timberDark,28.65,29.84,1.92,3.42,.45,3.01),d(e.painted,28.65,29.84,.93,1.96,.45,.71),d(e.painted,28.65,29.84,1.22,1.96,.71,.87),d(a,28.42,28.65,1.04,3.43,.42,6.26),d(e.timberDark,32.04,32.94,.61,3.42,.45,2.7),d(a,32.04,32.94,.46,3.42,2.7,6.26),d(e.terracotta,32.04,32.94,.43,.66,.4,.57),d(a,31.91,32.04,.46,1.02,.31,6.26),d(a,32.94,33.05,.44,1.03,.31,6.26),m(28.65,29.84,.918,1.23,.71,.725),m(28.65,29.84,1.216,1.96,.87,.885),m3(e,c,d),t&&C2(c,e,o);for(const[u,y]of l){const S=new V0(y.build(),u);S.name=u===s?"W2-clay":u===a?"W2-lime":u===r?"W2-earth":"W2-"+(Object.keys(e).find(P=>e[P]===u)??(u.name||"leaves")),S.castShadow=S.receiveShadow=!0,n.add(S)}return n}function g3(e,o){const t=new no;t.name="W2-planting",t.position.set(Ze.ox,0,Ze.oz),t.rotation.y=Math.atan2(-Ze.az,Ze.ax);const n=new Map;C2(r=>(n.has(r)||n.set(r,new I0),n.get(r)),e,o);const s=new Set(Object.values(e)),a=Array.from(n,([r,l])=>{const c=new V0(l.build(),r);return c.name="W2-"+(Object.keys(e).find(d=>e[d]===r)??"leaves"),c.castShadow=c.receiveShadow=!0,t.add(c),c});return n.clear(),t.userData.dispose=()=>{t.removeFromParent();for(const r of a)r.geometry.dispose(),s.has(r.material)||r.material.dispose()},t}function Nr(e,o,t,n,s,a=s*.86){const[r,l]=ot(o,t,n);return{id:e,x:r,z:l,angle:Math.atan2(o.az,o.ax),along:s,across:a}}const{along:z1,across:S1}=co.pebbleMat,U2={id:"B0",lanes:Yo,rectangles:xo,mats:[Nr("walkway",z0,(z1[0]+z1[1])/2,(S1[0]+S1[1])/2,(z1[1]-z1[0])/2,(S1[1]-S1[0])/2),Nr("inner",Te,4.85,0,.76),Nr("miguel",Be,4.9,0,.8)]};function Br(e){return{value:new To(e.ox,e.oz,e.ax,e.az)}}function w3(e){const o=sh(e);return{...o.uniforms,uElenaGrid:o.segment("B0","elena-north",0),uCervantesRise:o.segment("B0","cervantes",2),uEva:Br(Lo),uSouth:Br(Oe),uGateway:Br(Ne),uDeck:{value:new To(K0.x0,K0.x1,K0.z0,K0.z1)}}}function zs(e,o){const t=e.map(s=>s[0]),n=e.map(s=>s[1]);return{x0:Math.min(...t)-o,x1:Math.max(...t)+o,z0:Math.min(...n)-o,z1:Math.max(...n)+o}}function H2(e){return zs(e.flatMap(({x0:o,x1:t,z0:n,z1:s})=>[[o,n],[t,s]]),0)}const On={cervantes:Lc(0),west:ae(2,0),eva:Sn(0),east:Sn(Fe),south:Wn(0,0),alberto:ae(ca,0)},Gs=[{id:"B0",bounds:Ra,joins:["cervantes","east","south","alberto"],surface:U2},{id:"E1",bounds:zs([On.alberto,ae(va,0)],6),joins:["alberto"]},{id:"W1",bounds:zs([On.west,On.cervantes,ae(29,-2)],4),joins:["west","cervantes"]},{id:"D2",bounds:zs([As(-2,-2),As(-2,10.5),As(53,-2),As(53,10.5),On.west,On.eva],3),joins:["west","eva"]},{id:"W2",bounds:zs([On.eva,On.east],4),joins:["eva","east"]},{id:"MP2",bounds:zs(ga.flatMap(({a:e,b:o,l:t,r:n,t:s,s:a})=>[Wn(e,t),Wn(e,s),Wn(o,n),Wn(o,a)]),4),joins:["south"]}],La=H2(Gs.map(e=>e.bounds)),x3={x0:-245,x1:-75,z0:-35,z1:135},O2=H2([x3,j5,zs([[La.x0,La.z0],[La.x1,La.z1]],12)]),b3=Gs.flatMap(e=>e.surface?[e.surface]:[]);function y3(e,o,t){const n=[{id:"W1",build:()=>yh(o,t)},{id:"W2",build:()=>g3(o,t)}],s=new Set(Gs.map(r=>r.id));if(s.size!==Gs.length)throw Error("Duplicate section ID");for(const[r,[l,c]]of Object.entries(On)){const d=Gs.filter(p=>p.joins.includes(r));if(d.length!==2||d.some(({bounds:p})=>l<p.x0||l>p.x1||c<p.z0||c>p.z1))throw Error("Unpaired or uncovered join "+r)}const a=n.map(({id:r,build:l})=>{if(!s.delete(r))throw Error("Unknown or duplicate garden "+r);const c=Gs.find(h=>h.id===r).bounds;let d;function p(){d==null||d.userData.dispose(),d=void 0}function w(h,i,m){const f=Math.hypot(Math.max(0,c.x0-h,h-c.x1),Math.max(0,c.z0-i,i-c.z1));if(!d&&f<=26)d=l(),e.add(d),d.updateWorldMatrix(!0,!0);else if(d&&f>(m?26:32))p();else return!1;return!0}return{update:w,release:p}});return{update(r,l,c=!1){let d=!1;for(const p of a)p.update(r,l,c)&&(d=!0);return d},dispose(){for(const r of a)r.release()}}}function M3(){const e=Qc.shadowmap_pars_fragment;if(e.includes("PILOT_PCSS"))return;const o=`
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
	}`,t)+3;Qc.shadowmap_pars_fragment=e.slice(0,t)+o+e.slice(t+16,n)+`
#endif
`+e.slice(n)}function k3(e,o,t,n){const s=n??La,a=n??O2,r=new et((s.x0+s.x1)/2,2,(s.z0+s.z1)/2);e.target.position.copy(r),e.target.updateMatrixWorld();const l=r.clone().addScaledVector(o,200);e.position.copy(l),e.updateMatrixWorld();const c=e.shadow.camera;c.position.copy(l),c.lookAt(r),c.updateMatrixWorld(!0);const d=c.matrixWorldInverse.copy(c.matrixWorld).invert(),p=n?[n]:Gs.map(S=>S.bounds);let w=1/0,h=-1/0,i=1/0,m=-1/0;const f=new et;for(const S of p)for(const P of[S.x0-3,S.x1+3])for(const T of[S.z0-3,S.z1+3])for(const E of[n?-4:-.5,8])f.set(P,E,T).applyMatrix4(d),w=Math.min(w,f.x),h=Math.max(h,f.x),i=Math.min(i,f.y),m=Math.max(m,f.y);let b=1/0,x=-1/0;for(const S of[a.x0,a.x1])for(const P of[a.z0,a.z1])for(const T of[n?-4:-1,14])f.set(S,T,P).applyMatrix4(d),b=Math.min(b,-f.z),x=Math.max(x,-f.z);c.left=w,c.right=h,c.bottom=i,c.top=m,c.near=Math.max(.5,b-5),c.far=x+5,c.updateProjectionMatrix();const g=h-w,v=m-i,k=t/Math.max(g,v),z=Math.min(t,Math.max(256,Math.ceil(g*k/64)*64)),M=Math.min(t,Math.max(256,Math.ceil(v*k/64)*64));e.shadow.mapSize.set(z,M),e.shadow.map&&(e.shadow.map.dispose(),e.shadow.map=null);const u=c.far-c.near,y=Math.max(g,v)/t;return e.shadow.bias=-.05/u,e.shadow.normalBias=y*2.6,e.shadow.radius=1,H0.uPcss.value.set(u,y,2*Math.tan(.265*Math.PI/180),14),{range:u,texelM:y}}const Ii="villacana-pilot-settings-v2";class _i{constructor(o={}){i0(this,"value");i0(this,"listeners",[]);let t={};try{t=JSON.parse(localStorage.getItem(Ii)??"{}")}catch{}this.value={...ui,...t,...o},this.value.quality in ts||(this.value.quality=ui.quality)}set(o,t){if(this.value[o]!==t){this.value[o]=t;try{localStorage.setItem(Ii,JSON.stringify(this.value))}catch{}for(const n of this.listeners)n(this.value,o)}}on(o){this.listeners.push(o)}static defaultQuality(o){return o?"performance":"balanced"}}async function z3(){const{scene:e}=await new wl().loadAsync(e5("/models/plants/banana.glb"));return e.name="miguel-banana-1",e.position.set(os.x,os.soil-.012,os.z),e.rotation.y=os.turn*Math.PI/180,e.traverse(o=>{var s;if(!(o instanceof V0))return;const t=o.material,n=t.name==="banana-leaf";o.material=P0({key:t.name,params:{side:No,map:t.map,alphaTest:t.alphaTest},translucency:n,alphaTest:t.alphaTest,uniforms:{uAtlas:{value:t.map},uGlow:{value:t.emissiveMap??t.map}},surface:`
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
}`}),o.castShadow=o.receiveShadow=!0,(s=t.normalMap)==null||s.dispose(),o.material.addEventListener("dispose",()=>{var a;return(a=t.emissiveMap)==null?void 0:a.dispose()}),t.dispose()}),e}const Fa=29.04,Rs=N0(io.lane.to,[io.lane.to[0]-io.lane.from[0],io.lane.to[1]-io.lane.from[1]]),$2=.0101,ln=.742,S3=(e,o)=>ot(Rs,-e+$2*o,o);function P3(e,o){if(Math.abs(e-Rs.ox)>2.1||Math.abs(o-Rs.oz)>2.1)return!1;const[t,n]=w0(Rs,e,o),s=-t+$2*n;return Math.abs(n)>=1.43||Math.abs(s)>=1.43?!1:s<-.705||s>.705&&Math.abs(n)>.705}function I3(e){const o=(t,n,s,a)=>{const r=a.map(([l,c])=>S3(l,n*c));n<0&&r.reverse(),t.horizontal(r,s);for(let l=0;l<r.length;l++){const[c,d]=r[l],[p,w]=r[(l+1)%r.length];t.quad([c,-.012,d],[p,-.012,w],[p,s,w],[c,s,d])}};for(const t of[1,-1]){const n=t>0,s=n?5.91:1.67,a=n?7.34:1.81,r=ln,l=.886,c=l-.006;o(e.painted,t,n?.5:.208,[[r,r],[s,r],[s,l],[l,l],[l,a],[r,a]]),n?o(e.coir,t,.385,[[c,c],[s,c],[s,2.09],[1.93,2.09],[1.93,a],[c,a]]):o(e.coir,t,.138,[[c,c],[s,c],[s,a],[c,a]])}}function _3(e){const[,o,t]=Yo.find(l=>l.id==="cervantes").pts,n=N0(o,[t[0]-o[0],t[1]-o[1]]),s=(l,c,d,p,w,h,i)=>{const[m,f,b,x]=Me(n,c,d,-w,-p),g=([v,k],z)=>[v,z,k];l.quad(g(x,h),g(b,h),g(b,i),g(x,i)),l.quad(g(f,h),g(m,h),g(m,i),g(f,i)),l.horizontal([m,f,b,x],i)};s(e.stucco,.9,6,1.9,2.16,-.02,1.85),s(e.painted,.91,5.99,1.87,2.19,1.85,1.91),Oo(e.painted,n,1.85,.91,5.99,-1.9,-1.87),Oo(e.painted,n,1.85,.91,5.99,-2.19,-2.16),s(e.painted,.9,6,1.93,2.13,1.91,1.97),s(e.painted,1.8,5.1,.75,.87,0,.2);const[a,r]=ot(n,3.45,-1.385);e.coir.obox(a,r,n.ax,n.az,4.55,1.045,-.01,.138)}function A3(e){const o=new I0,t=(a,r,l,c,d,p)=>{const[w,h]=ot(Rs,-(a+r)/2,(l+c)/2);o.obox(w,h,Rs.ax,Rs.az,r-a,c-l,d,p)};o.seed=-1,t(.768,1.205,-ln,ln,-.006,.0015),o.seed=0,t(.9,1.06,-ln,ln,.0015,.003),o.seed=1,t(.9,.914,-ln,ln,.003,.006),t(1.046,1.06,-ln,ln,.003,.006);for(let a=0;a<=49;a++){const r=(a-24.5)*.03;t(.914,1.046,Math.max(-ln,r-.008),Math.min(ln,r+.008),.003,.006)}const n=P0({key:"elena-corner-drain",surface:`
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
}`}),s=new V0(o.build(),n);s.name="elena-corner-drain",s.receiveShadow=!0,e.add(s)}function Oo(e,o,t,n,s,a,r){e.horizontal(Me(o,n,s,a,r),t,!1)}function G3(e){const{from:o,to:t}=io.lane,n=N0(o,[t[0]-o[0],t[1]-o[1]]),s=(M,u,y,S,P,T,E)=>{const[_,I]=ot(n,(u+y)/2,(S+P)/2);M.obox(_,I,n.ax,n.az,y-u,P-S,T,E)},a=(M,u,y,[S,P,T,E],[_,I,G,q])=>{s(M,S,P,T,E,u,y),S<_&&Oo(M,n,u,S,_,T,E),I<P&&Oo(M,n,u,I,P,T,E),T<G&&Oo(M,n,u,_,I,T,G),q<E&&Oo(M,n,u,_,I,q,E)};s(e.stucco,19.46,19.68,-2.15,-.935,-.02,1.89),a(e.painted,1.89,1.96,[19.43,19.71,-2.19,-.915],[19.46,19.68,-2.15,-.935]);const{sill:r,height:l,width:c}=io.gardenWindow,d=-1.5-c/2,p=-1.5+c/2,w=r+l;s(e.timberDark,19.675,19.715,d,p,r,w);for(let M=0;M<24;M++){const u=r+M*l/24;s(e.timberDark,19.713,19.73,d+.025,p-.025,u,u+l/24-.007),M>0&&Oo(e.timberDark,n,u,19.715,19.73,d+.025,p-.025)}s(e.painted,19.66,19.84,d-.045,p+.045,r-.075,r-.021),Oo(e.painted,n,r-.075,19.68,19.84,d-.045,p+.045),a(e.terra,r-.021,r+.005,[19.66,19.855,d-.053,p+.053],[19.66,19.84,d-.045,p+.045]);for(let M=0;M<=6;M++){const u=d+.02+M*(c-.04)/6;s(e.ironG,19.782,19.802,u-.009,u+.009,r,w)}for(const M of[r+.05,w-.055]){s(e.ironG,19.798,19.822,d,p,M,M+.023);for(const u of[d+.02,p-.02])s(e.ironG,19.672,19.8,u-.012,u+.012,M,M+.023)}const h=ot(n,18.55,1.16),i=ot(n,19.55,.819),m=i[0]-h[0],f=i[1]-h[1],b=Math.hypot(m,f);e.painted.obox((h[0]+i[0])/2,(h[1]+i[1])/2,m/b,f/b,b,.119,0,.202),s(e.painted,19.985,20.099,.826,1.11,0,.201),s(e.painted,19.95,20.431,1.043,1.43,1.679,1.741),Oo(e.painted,n,1.679,19.95,20.431,1.043,1.43),s(e.ironB,19.73,19.83,1.36,1.406,2.12,2.435),s(e.ironB,19.76,19.8,.947,1.377,2.364,2.395);const x=(M,u,y,S,P)=>s(M,19.78-u,19.78+u,.954-S,.954+S,y,P);x(e.ironB,.081,2.04,.081,2.066),x(e.ironB,.129,2.292,.129,2.316),x(e.ironB,.032,2.36,.032,2.431);const g=(M,u,y,S,P,T)=>{const E=(_,I,G,q=0)=>{const R=_%4<2?1:-1,D=(_+1)%4<2?1:-1,[j,W]=ot(n,19.78+R*I-D*q,.954+D*I+R*q);return[j,G,W]};for(let _=0;_<4;_++)if(M.quad(E(_,y,u),E(_+1,y,u),E(_+1,P,S),E(_,P,S)),T)for(const I of[_,_+1]){const G=I===_?T:-T,q=E(I,y+.002,u),R=E(I,y+.002,u,G),D=E(I,P+.002,S,G),j=E(I,P+.002,S);G>0?e.ironB.quad(q,R,D,j):e.ironB.quad(R,q,j,D)}};g(e.ceramic,2.065,.072,2.294,.112,.012),g(e.ironB,2.315,.121,2.369,.03,0),e.coir.obox((h[0]+i[0])/2+.15*n.cx,(h[1]+i[1])/2+.15*n.cz,m/b,f/b,b,.18,0,.174),s(e.coir,19.51,19.994,.864,1.34,0,.175),s(e.stucco,10.655,10.855,2.38,2.58,-.02,2.01),a(e.painted,2.01,2.075,[10.625,10.885,2.37,2.58],[10.655,10.855,2.38,2.58]);const v=Fa,k=(M,u,y,S,P,T,E)=>s(M,v+u,v+y,S,P,T,E);k(e.stucco,-.565,.565,1.925,2.415,1.81,2.565),k(e.painted,-.565,.565,1.925,2.04,.34,1.82),k(e.painted,-.63,.63,1.57,2.02,.055,.37),Oo(e.painted,n,.055,v-.63,v+.63,1.57,2.02),a(e.terra,.37,.405,[v-.657,v+.657,1.546,2.02],[v-.63,v+.63,1.57,2.02]),k(e.terra,-.475,.475,1.805,1.95,1.365,1.404),Oo(e.terra,n,1.365,v-.475,v+.475,1.805,1.925),Oo(e.stucco,n,1.81,v-.565,v+.565,2.04,2.415),a(e.painted,2.485,2.585,[v-.6,v+.6,1.79,2.41],[v-.565,v+.565,1.925,2.41]);for(const M of[.46,1.14,1.98,2.39]){k(e.ironG,-.557,.557,1.606,1.629,M,M+.018);for(const u of[-.548,.548])k(e.ironG,u-.01,u+.01,1.615,1.932,M,M+.018)}const z=(M,u,y)=>{const[S,P]=ot(n,v+M,u);return[S,y,P]};for(let M=0;M<11;M++){const u=(M-5)*.109,y=M%2===1,S=(T,E)=>{const _=y?20:1,I=(G,q)=>{const R=Math.PI*(4*G/_+q/2+.25);return z(u+.013*Math.cos(R),1.608+.013*Math.sin(R),T+(E-T)*G/_)};for(let G=0;G<_;G++)for(let q=0;q<4;q++)e.ironG.quad(I(G,q),I(G+1,q),I(G+1,q+1),I(G,q+1))};if(!y){S(.4,2.409);continue}S(.4,1.526),S(1.654,2.409);const P=(T,E,_)=>{const I=Math.PI*T/8;return z(u+(.045+E)*Math.cos(I),_,1.59+(.069+E)*Math.sin(I))};for(let T=0;T<16;T++){for(const E of[1.598,1.618]){const _=E===1.618?T:T+1,I=2*T+1-_;e.ironG.quad(P(_,.008,E),P(I,.008,E),P(I,-.008,E),P(_,-.008,E))}for(const E of[-.008,.008]){const _=E<0?T:T+1,I=2*T+1-_;e.ironG.quad(P(_,E,1.618),P(I,E,1.618),P(I,E,1.598),P(_,E,1.598))}}}I3(e),_3(e),s(e.stucco,32.965,33.115,2.045,2.335,-.02,1.84),s(e.painted,32.96,33.13,2.025,2.35,1.84,1.945),s(e.stucco,36.54,37.035,-2.695,-2.065,-.02,1.845),s(e.painted,36.53,37.065,-2.71,-2.04,1.845,1.965),s(e.stucco,36.855,37.165,-3.555,-3.45,-.02,1.855),s(e.painted,36.84,37.18,-3.56,-3.445,1.855,1.975)}function T3(e,o){const t=new I0,n=(r,l,c,d,p,w)=>{const[h,i]=ot(o,Fa+r,(c+d)/2);t.obox(h,i,o.ax,o.az,l,d-c,p,w)};t.seed=-1,n(0,.88,1.896,1.95,1.4,2.425);for(const r of[-.22,.22]){t.seed=0;for(const l of[r-.194,r+.194])n(l,.044,1.853,1.904,1.403,2.43);for(const l of[1.403,1.889,2.377]){n(r,.35,1.852,1.905,l,l+.052);const c=Fa+r;l>1.404&&Oo(t,o,l,c-.172,c+.172,1.852,1.896)}for(let l=0;l<22;l++){t.seed=1+l+(r>0?22:0);const c=1.456+.039*l+(l>=11?.052:0),d=(w,h,i)=>{const[m,f]=ot(o,Fa+r+w*.174,1.852+h);return[m,c+i,f]},p=(w,h,i,m)=>t.quad(d(1,w,h),d(-1,w,h),d(-1,i,m),d(1,i,m));p(0,0,0,.007),p(0,.007,.003,.0115),p(.003,.0115,.048,.034),p(.048,.024,0,0)}}const s=P0({key:"elena-grille-shutter",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  vec2 lane = vec2(${o.ax},${o.az});
  vec2 p = wp.xz - vec2(${o.ox},${o.oz});
  float u = dot(p,lane) - ${Fa};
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
}`}),a=new V0(t.build(),s);a.name="elena-grille-shutter",a.castShadow=a.receiveShadow=!0,e.add(a)}function E3(e,o){const{from:t,to:n}=io.lane,s=N0(t,[n[0]-t[0],n[1]-t[1]]);T3(e,s),A3(e);const a=(k,z,M)=>{const[u,y]=ot(s,k,z);return new et(u,M,y)},r=v0(2461),l=new I0,c=[],d=[],p=new et(0,1,0),w=(k,z,M,u)=>{const y=z.clone().sub(k).normalize(),S=new et(-s.cx,0,-s.cz).cross(y).normalize(),P=y.clone().cross(S),T=(I,G,q)=>{const R=q*Math.PI/3;return I.clone().addScaledVector(S,G*Math.cos(R)).addScaledVector(P,G*Math.sin(R)).toArray()},E=k.clone().addScaledVector(y,-M*.55),_=z.clone().addScaledVector(y,u*.55);for(let I=0;I<6;I++)l.quad(T(E,M,I),T(E,M,I+1),T(_,u,I+1),T(_,u,I))},h=(k,z)=>{w(k,z,.007,.002);for(let M=0;M<9;M++){const u=k.clone().lerp(z,.2+.1*M),y=M*2.4+r()*.5,S=new et(Math.cos(y),r()-.53,Math.sin(y)).normalize(),P=new as().setFromUnitVectors(p,S);P.multiply(new as().setFromAxisAngle(p,r()*Math.PI));const T=.061+.047*r();c.push(new Xe().compose(u,P,new et(T,T,T))),d.push(new k0(.066,.147,.031).multiplyScalar(.58+r()*.83))}},i=(k,z,M)=>{const u=new ba(k),y=6*(k.length-1),S=u.getPoints(y),P=new et(-s.cx,0,-s.cz),T=S.map((E,_)=>{const I=u.getTangent(_/y),G=P.clone().cross(I).normalize(),q=I.clone().cross(G),R=Q0.lerp(z,M,_/y)*(1+.06*Math.cos(1.2*_));return Array.from({length:10},(D,j)=>{const W=j*Math.PI/5+.016*_,C=R*(1+.09*Math.cos(3*W+.13*_));return E.clone().addScaledVector(G,C*Math.cos(W)).addScaledVector(q,C*Math.sin(W)).toArray()})});for(let E=1;E<T.length;E++){const _=T[E-1],I=T[E];for(let G=0;G<10;G++)l.quad(_[G],_[(G+1)%10],I[(G+1)%10],I[G])}return S},m=a(28.33,1.875,1.015),f=i([a(28.28,1.83,0),a(28.29,1.87,.48),a(28.31,1.89,.82),m,a(28.43,1.84,1.19),a(28.47,1.79,1.36),a(28.46,1.81,1.58),a(28.41,1.84,1.74),a(28.34,1.87,1.88)],.064,.026),b=[i([m,a(28.27,1.89,1.14),a(28.2,1.87,1.23),a(28.03,1.85,1.26),a(27.79,1.82,1.39)],.044,.019),i([f[24],a(28.49,1.77,1.24),a(28.53,1.73,1.37)],.022,.006),i([f[48],a(28.23,1.86,1.93),a(28.06,1.85,2.04),a(27.94,1.82,2.18),a(27.81,1.81,2.42)],.029,.012),i([f[43],a(28.43,1.78,1.96),a(28.39,1.76,2.11),a(28.32,1.79,2.32)],.019,.005),i([f[17],a(28.33,1.78,.99),a(28.24,1.77,1.15)],.015,.005)];for(const k of b)for(let z=0;z<7;z++){const M=k[Math.round((k.length-1)*(.13+.14*z))],u=new et((r()-.5)*.27,r()*.22-.075,(r()-.5)*.27);h(M,M.clone().add(u).addScaledVector(new et(s.cx,0,s.cz),-.105))}for(let k=0;k<13;k++){const z=18.65+.1*k,M=Math.max(1.04,1.32-.341*(z-18.55)),u=a(z,M,.15),y=a(z,M,.35+r()*.09);w(u,y,.016,.011);for(let S=0;S<11;S++){const P=S*2.4+r()*.3,T=a(z+.105*Math.cos(P),M+.15*Math.sin(P),.43+r()*.21);h(u.clone().lerp(y,.35+.065*S),T)}}const x=new Fo;x.setAttribute("position",new ye([0,0,0,-.28,.36,-.075,-.19,.69,-.06,0,1,-.2,.19,.69,-.06,.28,.36,-.075,0,.47,.015],3)),x.setAttribute("uv",new ye([.5,0,0,.36,.16,.69,.5,1,.84,.69,1,.36,.5,.47],2)),x.setIndex([0,1,6,1,2,6,2,3,6,3,4,6,4,5,6,5,0,6]),x.computeVertexNormals();const g=new jc(x,o.leaves,c.length);c.forEach((k,z)=>{g.setMatrixAt(z,k),g.setColorAt(z,d[z])});const v=new V0(l.build(),o.bark);v.name="elena-grille-cane",g.name="elena-grille-leaves";for(const k of[v,g])k.castShadow=k.receiveShadow=!0,e.add(k)}const D3=new Set(qs.map(e=>e.id)),q3=new Set(["6465301UF1366N_part2","6465301UF1366N_part3","6465301UF1366N_part4","6465801UF1366N_part2","6465801UF1366N_part3"]),y0=(e,o,t)=>[e,o,t],A0=(e,o,t)=>new et(e,o,t);function j3(){const e=P0({key:"x3-plaster-clean",surface:`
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
}`});return e.name="x3-plaster-clean",e}function Zo(e){const o=[];for(const t of e){const n=o[o.length-1];(!n||Math.hypot(t[0]-n[0],t[1]-n[1])>.02)&&o.push([t[0],t[1]])}for(;o.length>1;){const t=o[0],n=o[o.length-1];if(Math.hypot(t[0]-n[0],t[1]-n[1])<=.02)o.pop();else break}return o}function an(e,o){return go(e)>0===o?e:[...e].reverse()}function R3(e){if(e.length<3||e.length>10)return!1;let o=0;for(let t=0;t<e.length;t++){const n=e[t],s=e[(t+1)%e.length],a=e[(t+2)%e.length],r=(s[0]-n[0])*(a[1]-s[1])-(s[1]-n[1])*(a[0]-s[0]);if(Math.abs(r)<1e-4)continue;const l=r>0?1:-1;if(o===0)o=l;else if(o!==l)return!1}return o!==0}function pn(e){let o=1/0;for(const[t,n]of e)o=Math.min(o,ft(t,n));return Number.isFinite(o)?o:-1}function bt(e,o,t,n,s,a,r,l,c,d=l){if(a<=1e-4||r<=1e-4||c<=l)return;const p=-s,w=n,h=a*.5,i=r*.5,m=(z,M)=>[o+n*z+p*M,t+s*z+w*M],f=m(-h,-i),b=m(h,-i),x=m(h,i),g=m(-h,i),v=l-d,k=(z,M)=>e.quad(y0(z[0],l,z[1]),y0(M[0],l,M[1]),y0(M[0],c,M[1]),y0(z[0],c,z[1]),0,v);k(b,f),k(x,b),k(g,x),k(f,g),e.quad(y0(f[0],c,f[1]),y0(g[0],c,g[1]),y0(x[0],c,x[1]),y0(b[0],c,b[1])),e.quad(y0(b[0],l,b[1]),y0(x[0],l,x[1]),y0(g[0],l,g[1]),y0(f[0],l,f[1]))}function ce(e,o,t,n,s,a,r=s,l=a,c=Math.min(s,r),d=e,p=e){const w=t[0]-o[0],h=t[1]-o[1],i=Math.hypot(w,h);if(i<.01||a<=s||l<=r)return;const m=w/i,b=-(h/i)*n*.5,x=m*n*.5,g=[o[0]-b,o[1]-x],v=[o[0]+b,o[1]+x],k=[t[0]-b,t[1]-x],z=[t[0]+b,t[1]+x],M=s-c,u=r-c;d.quadUV(y0(k[0],r,k[1]),y0(g[0],s,g[1]),y0(g[0],a,g[1]),y0(k[0],l,k[1]),[0,u],[i,M],[i,a-c],[0,l-c]),p.quadUV(y0(v[0],s,v[1]),y0(z[0],r,z[1]),y0(z[0],l,z[1]),y0(v[0],a,v[1]),[0,M],[i,u],[i,l-c],[0,a-c]),e.quadUV(y0(g[0],s,g[1]),y0(v[0],s,v[1]),y0(v[0],a,v[1]),y0(g[0],a,g[1]),[0,M],[n,M],[n,a-c],[0,a-c]),e.quadUV(y0(z[0],r,z[1]),y0(k[0],r,k[1]),y0(k[0],l,k[1]),y0(z[0],l,z[1]),[0,u],[n,u],[n,l-c],[0,l-c]),e.quad(y0(g[0],a,g[1]),y0(v[0],a,v[1]),y0(z[0],l,z[1]),y0(k[0],l,k[1])),e.quad(y0(k[0],r,k[1]),y0(z[0],r,z[1]),y0(v[0],s,v[1]),y0(g[0],s,g[1]))}function Pe(e,o,t,n,s,a=s,r=.08){const l=t[0]-o[0],c=t[1]-o[1],d=Math.hypot(l,c);if(d<.01)return;const p=l/d,w=c/d,h=-w,i=p,m=.02,f=[o[0]-p*m,o[1]-w*m],b=[t[0]+p*m,t[1]+w*m],x=n*.5,g=n*.34,v=r*.42;za(e,[[y0(f[0]-h*x,s,f[1]-i*x),y0(f[0]-h*x,s+v,f[1]-i*x),y0(f[0]+h*x,s+v,f[1]+i*x),y0(f[0]+h*x,s,f[1]+i*x)],[y0(b[0]-h*x,a,b[1]-i*x),y0(b[0]-h*x,a+v,b[1]-i*x),y0(b[0]+h*x,a+v,b[1]+i*x),y0(b[0]+h*x,a,b[1]+i*x)]]),za(e,[[y0(f[0]-h*x,s+v,f[1]-i*x),y0(f[0]-h*g,s+r,f[1]-i*g),y0(f[0]+h*g,s+r,f[1]+i*g),y0(f[0]+h*x,s+v,f[1]+i*x)],[y0(b[0]-h*x,a+v,b[1]-i*x),y0(b[0]-h*g,a+r,b[1]-i*g),y0(b[0]+h*g,a+r,b[1]+i*g),y0(b[0]+h*x,a+v,b[1]+i*x)]])}function yo(e,o,t,n,s,a=[],r=n){const l=Zo(t),c=go(l);if(l.length<3||Math.abs(c)<.1||s<=n)return;const d=c>0?l:[...l].reverse(),p=a.map(Zo).filter(i=>i.length>=3&&Math.abs(go(i))>.05).map(i=>go(i)<0?i:[...i].reverse());o.horizontal(d,s,!0,void 0,p),e.horizontal(d,n,!1,void 0,p);const w=n-r,h=(i,m)=>{const b=go(i)>0===m?i:[...i].reverse();for(let x=0;x<b.length;x++){const g=b[x],v=b[(x+1)%b.length];Math.hypot(v[0]-g[0],v[1]-g[1])<1e-4||e.quad(y0(v[0],n,v[1]),y0(g[0],n,g[1]),y0(g[0],s,g[1]),y0(v[0],s,v[1]),0,w)}};h(d,!0);for(const i of p)h(i,!1)}function W3(e,o,t,n,s=[]){const a=Zo(t);if(a.length<3||Math.abs(go(a))<.25)return;const r=an(a,!0),l=s.map(Zo).filter(c=>c.length>=3&&Math.abs(go(c))>.1).map(c=>an(c,!1));for(let c=0;c<r.length;c++){const d=r[c],p=r[(c+1)%r.length],w=p[0]-d[0],h=p[1]-d[1],i=Math.hypot(w,h);if(i<.1)continue;const m=h/i,f=-w/i,b=(d[0]+p[0])*.5+m*.06,x=(d[1]+p[1])*.5+f*.06;bt(o,b,x,w/i,h/i,i+.16,.24,n-.06,n+.14)}if(l.length===0&&R3(r)){const[c,d]=Fs(r),p=n+.12,w=n+.72,h=r.map(([m,f])=>[it(m,c,.34),it(f,d,.34)]),i=r.map(([m,f])=>{const b=m-c,x=f-d,g=Math.hypot(b,x)||1;return[m+b/g*.14,f+x/g*.14]});for(let m=0;m<r.length;m++){const f=(m+1)%r.length;e.quad(y0(i[f][0],p,i[f][1]),y0(i[m][0],p,i[m][1]),y0(h[m][0],w,h[m][1]),y0(h[f][0],w,h[f][1]))}e.horizontal(h,w,!0)}else yo(e,e,r,n+.02,n+.24,l)}function Ai(e,o,t,n,s,a,r,l,c,d,p,w=!0){const h=o(e.base.glass),i=o(e.base.timberDark),m=o(e.plaster);bt(h,t+r*.02,n+l*.02,s,a,d,.04,c+.04,c+p-.04),bt(i,t+r*.032,n+l*.032,s,a,d+.06,.05,c,c+.05),bt(i,t+r*.032,n+l*.032,s,a,d+.06,.05,c+p-.05,c+p);for(const f of[-.5,0,.5])bt(i,t+s*(f*d)+r*.035,n+a*(f*d)+l*.035,s,a,.045,.05,c+.04,c+p-.04);if(bt(m,t+r*.055,n+l*.055,s,a,d+.14,.11,c-.05,c+.01),w){const f=d*.44;for(const b of[-1,1]){const x=b*(d*.5+f*.5+.03);bt(i,t+s*x+r*.04,n+a*x+l*.04,s,a,f,.04,c+.02,c+p-.02)}}}function Ws(e,o,t,n,s,a,r,l,c,d,p,w,h=.035){bt(t(e),n+l*(h*.5),s+c*(h*.5),a,r,p+.05,h,d-w*.5-.025,d+w*.5+.025),bt(t(o),n+l*(h+.012),s+c*(h+.012),a,r,p,.024,d-w*.5,d+w*.5)}function Ke(e,o,t,n,s,a,r=s,l=a){const c=t[0]-o[0],d=t[1]-o[1],p=Math.hypot(c,d);if(p<.16)return;const w=a-.08,h=l-.08;if(w<=s+.05||h<=r+.05)return;const i=Math.min(.06,p*.15),m=c/p,f=d/p,b=[o[0]+m*i,o[1]+f*i],x=[t[0]-m*i,t[1]-f*i],g=Math.max(.02,n-.22);ce(e,b,x,g,s,w,r,h)}function Gi(e,o){const t=Zo(e),n=Math.abs(go(t));if(t.length<3||n<1)return null;const s=an(t,!0),a=s.length,r=[];for(let c=0;c<a;c++){const d=s[(c-1+a)%a],p=s[c],w=s[(c+1)%a],h=p[0]-d[0],i=p[1]-d[1],m=Math.hypot(h,i),f=w[0]-p[0],b=w[1]-p[1],x=Math.hypot(f,b);if(m<1e-4||x<1e-4)return null;const g=-i/m,v=h/m,k=-b/x,z=f/x,M=g+k,u=v+z,y=Math.hypot(M,u);if(y<.001)r.push([p[0]+g*o,p[1]+v*o]);else{const S=M/y,P=u/y,T=S*g+P*v,E=Ve(o/Math.max(.35,T),o*.5,o*2.4);r.push([p[0]+S*E,p[1]+P*E])}}if(go(r)<Math.max(.25,n*.2))return null;for(const c of r)if(!be(c[0],c[1],s))return null;return r}function Cs(e,o,t,n,s=.14){const a=n-.08;if(a<=t+.1)return;const r=Gi(o,s)??Gi(o,s*.65);if(r){yo(e,e,r,t,a);return}const l=an(Zo(o),!0);for(let c=0;c<l.length;c++){const d=l[c],p=l[(c+1)%l.length],w=p[0]-d[0],h=p[1]-d[1],i=Math.hypot(w,h);if(i<.6)continue;const m=-h/i,f=w/i,b=w/i,x=h/i,g=[d[0]+b*.2+m*s,d[1]+x*.2+f*s],v=[p[0]-b*.2+m*s,p[1]-x*.2+f*s];be((g[0]+v[0])*.5,(g[1]+v[1])*.5,l)&&ce(e,g,v,.04,t,a)}}function C3(e,o,t,n,s,a,r,l){const c=Math.hypot(n,s)||1,d=n/c,w=s/c,h=-d,i=r*.5,m=l*.5,f=y0(o-w*i,a-m,t-h*i),b=y0(o+w*i,a-m,t+h*i),x=y0(o+w*i,a+m,t+h*i),g=y0(o-w*i,a+m,t-h*i);e.quadUV(f,b,x,g,[0,0],[1,0],[1,1],[0,1])}function ls(e,o,t,n,s,a,r,l,c,d,p=.024,w,h=.025){const i=Math.hypot(a,r)||1,m=a/i,f=r/i,b=f,x=-m;if(w){const g=Math.max(.014,p-.004);bt(o(w),n+m*(g*.5+.002),s+f*(g*.5+.002),b,x,c+h*2,g,l-d*.5-h,l+d*.5+h)}C3(o(e.sign(t)),n+m*p,s+f*p,m,f,l,c,d)}function L3(e,o,t,n,s,a,r){const l=Math.hypot(s,a)||1,c=s/l,d=a/l,p=-d,w=c,h=o(e.base.ironBlack),i=o(e.base.timberDark),m=1.65;for(const f of[-.72,.72]){const b=t+p*f,x=n+w*f;bt(h,b+c*.2,x+d*.2,p,w,.055,.06,r-.06,r+.44),bt(h,b-c*.22,x-d*.22,p,w,.055,.06,r-.06,r+.44),bt(h,b-c*.01,x-d*.01,p,w,.05,.48,r+.41,r+.46),bt(h,b+c*.02,x+d*.02,p,w,.045,.42,r+.61,r+.65),bt(h,b+c*.2,x+d*.2,p,w,.045,.045,r+.44,r+.63),qt(h,A0(b-c*.22,r+.42,x-d*.22),A0(b-c*.31,r+.86,x-d*.31),.022,.018,6)}bt(h,t,n,p,w,m-.16,.04,r+.38,r+.42);for(const f of[.18,.06,-.06,-.18])bt(i,t+c*f,n+d*f,p,w,m,.085,r+.44,r+.475);for(const[f,b]of[[-.24,.56],[-.27,.69],[-.3,.82]])bt(i,t+c*f,n+d*f,p,w,m,.045,r+b-.04,r+b+.04)}function Ti(e,o,t,n,s,a,r=1.36,l=1.02,c=1.32){const d=o(e.greyBin),p=o(e.base.ironBlack),w=o(e.base.steel),h=ft(t,n),i=-a,m=s,f=.1;for(const g of[-r*.38,r*.38])for(const v of[-l*.36,l*.36]){const k=t+s*g+i*v,z=n+a*g+m*v;bt(p,k,z,s,a,.18,.08,h-.01,h+f*2)}const b=h+f*1.8,x=h+c-.14;bt(d,t,n,s,a,r,l,b,x,h),bt(d,t,n,s,a,r+.08,l+.08,x-.08,x+.02,h);for(const g of[-r*.28,0,r*.28])bt(d,t+s*g,n+a*g,s,a,.06,l+.05,b+.08,x-.08,h);bt(p,t,n,s,a,r+.04,l+.04,x+.02,x+.12),bt(p,t,n,s,a,r-.08,l-.14,x+.12,h+c);for(const g of[-1,1])bt(w,t+s*(g*(r*.5+.05)),n+a*(g*(r*.5+.05)),s,a,.08,.08,x-.24,x-.16)}function F3(e,o,t,n,s,a,r,l,c,d,p){const w=o(e.plaster),h=o(e.base.glass),i=o(e.base.timberDark),m=o(e.base.ironGreen),f=d*.5,b=c+p-f,x=10;for(let v=0;v<x;v++){const k=-f+d*v/x,z=-f+d*(v+1)/x,M=(k+z)*.5,u=Math.sqrt(Math.max(0,f*f-M*M)),y=z-k+.004;bt(h,t+s*M+r*.02,n+a*M+l*.02,s,a,y,.04,c+.03,b+u);const S=f+.07,P=Math.sqrt(Math.max(0,S*S-M*M));bt(w,t+s*M+r*.04,n+a*M+l*.04,s,a,y+.01,.06,b+u,b+P)}bt(w,t+r*.06,n+l*.06,s,a,d+.2,.12,c-.07,c+.02);for(const v of[-1,1])bt(i,t+s*(v*(f+.02))+r*.03,n+a*(v*(f+.02))+l*.03,s,a,.05,.05,c,b);const g=.065;for(const v of[-.72,-.36,0,.36,.72]){const k=v*f,z=b+Math.sqrt(Math.max(0,f*f-k*k))-.02;qt(m,A0(t+s*k+r*g,c+.01,n+a*k+l*g),A0(t+s*k+r*g,z,n+a*k+l*g),.012,.012,6)}for(const v of[c+.35,b])qt(m,A0(t-s*f+r*g,v,n-a*f+l*g),A0(t+s*f+r*g,v,n+a*f+l*g),.012,.012,6)}function ea(e,o,t,n,s,a,r,l,c,d,p,w=.22){const h=o(e.plaster),i=o(e.base.glass),m=o(e.base.ironBlack),f=o(e.base.timberDark),b=d*.5,x=Math.min(b,p*w),g=c+p-x,v=10;for(let k=0;k<v;k++){const z=-b+d*k/v,M=-b+d*(k+1)/v,u=(z+M)*.5,y=M-z+.004,S=u/b,P=g+x*Math.sqrt(Math.max(0,1-S*S));bt(m,t+s*u+r*.018,n+a*u+l*.018,s,a,y,.036,c+.02,P),bt(i,t+s*u+r*.032,n+a*u+l*.032,s,a,y,.022,c+.05,P-.03);const T=b+.08,E=u/T,_=g+(x+.08)*Math.sqrt(Math.max(0,1-E*E));bt(h,t+s*u+r*.048,n+a*u+l*.048,s,a,y+.012,.08,P,_)}for(const k of[-1,1])bt(h,t+s*(k*(b+.045))+r*.042,n+a*(k*(b+.045))+l*.042,s,a,.09,.075,c,g+.02),bt(f,t+s*(k*(b-.02))+r*.038,n+a*(k*(b-.02))+l*.038,s,a,.036,.035,c+.03,g);bt(f,t+r*.04,n+l*.04,s,a,.036,.035,c+.03,c+p-.04),bt(h,t+r*.06,n+l*.06,s,a,d+.2,.12,c-.055,c+.015),bt(m,t+r*.04,n+l*.04,s,a,d+.14,.04,c-.075,c-.055)}function N3(e,o){const t=Ac.planters.find(h=>h.id==="cervantes-east-north-thuja-planter");if(!t)throw new Error("Cervantes thuja planter is missing from data/cervantes_lane_edges.json");const n=o(e.plaster),s=o(e.base.soil),[a,r]=t.s,l=t.wall*.5,c=t.o[0]-l,d=t.o[1]+l,p=(c+d)*.5,w=(h,i,m,f,b)=>{const x=ae(h[0],h[1]),g=ae(i[0],i[1]),v=ft(x[0],x[1]),k=ft(g[0],g[1]);ce(m,x,g,f,v-.3,v+b,k-.3,k+b)};w([a,c],[r,c],n,t.wall,t.height),w([a,d],[r,d],n,t.wall,t.height),w([a+l,c-l],[a+l,d+l],n,t.wall,t.height),w([r-l,c-l],[r-l,d+l],n,t.wall,t.height),w([a+l,p],[r-l,p],s,Math.abs(c-d)-t.wall,t.height-.06)}function B3(e,o,t){const n=o(e.base.ironBlack),s=o(e.base.steel),[a,r]=Mo.wall.points,l=Co(Mo.wall.top),c=.26,d=Math.max(1,Math.round(Ea/12)),p=(r[0]-a[0])/Ea,w=(r[1]-a[1])/Ea,h=Array.from({length:d+1},(z,M)=>{const u=M/d,y=it(a[0],r[0],u),S=it(a[1],r[1],u),P=c*.5;return{u:u*Ea,g:ft(y,S),left:[y+w*P,S-p*P],right:[y-w*P,S+p*P]}}),i=(z,M,u,y,S,P)=>t.quadUV(y0(z[0],M-.3,z[1]),y0(y[0],S-.3,y[1]),y0(y[0],l,y[1]),y0(z[0],l,z[1]),[u,-.3],[P,-.3],[P,l-S],[u,l-M]);for(let z=0;z<d;z++){const M=h[z],u=h[z+1];i(u.left,u.g,u.u,M.left,M.g,M.u),i(M.right,M.g,M.u,u.right,u.g,u.u)}const m=h[0],f=h[d];i(m.left,m.g,0,m.right,m.g,c),i(f.right,f.g,0,f.left,f.g,c),Pe(t,a,r,c+.08,l,l,.09);const b=Math.min(...h.map(z=>z.g))-.3;Ke(o(e.plaster),a,r,c,b,l);const x=Go.ax,g=Go.az,v=-Go.cx,k=-Go.cz;for(const z of[-2.5,-3.25,-4,-4.75,-5.5]){const[M,u]=We(z,c*.5),S=ft(M,u)+.16,P=.24;bt(t,M+v*.01,u+k*.01,x,g,P+.07,.03,S-.035,S+P+.035),bt(n,M+v*.022,u+k*.022,x,g,P,.024,S,S+P);for(const T of[.33,.67])bt(s,M+v*.034,u+k*.034,x,g,P-.02,.014,S+P*T-.01,S+P*T+.01)}}function V3(e,o,t){const n=o(e.plaster),s=o(e.base.terracotta),a=Mo.gatehouse.ring,[r,l]=Fs(a),c=ft(r,l),d=pn(a),p=c+Mo.gatehouse.height;yo(t,t,a,d-.3,p,[],c),Cs(n,a,d-.3,p,.14);const w=an(Zo(a),!0);for(let h=0;h<w.length;h++){const i=w[h],m=w[(h+1)%w.length],f=m[0]-i[0],b=m[1]-i[1],x=Math.hypot(f,b),g=b/x,v=-f/x;bt(s,(i[0]+m[0])*.5+g*.05,(i[1]+m[1])*.5+v*.05,f/x,b/x,x+.16,.16,p-.14,p-.03),Pe(t,i,m,.3,p,p,.1)}for(const h of qo.windows){const i=a[h.face[0]],m=a[h.face[1]],f=m[0]-i[0],b=m[1]-i[1],x=Math.hypot(f,b),g=f/x,v=b/x;let k=b/x,z=-f/x;const M=it(i[0],m[0],h.along),u=it(i[1],m[1],h.along);(M-r)*k+(u-l)*z<0&&(k=-k,z=-z),F3(e,o,M,u,g,v,k,z,c+h.sill,h.width,h.height)}{const h=qo.plaque,i=a[h.face[0]],m=a[h.face[1]],f=m[0]-i[0],b=m[1]-i[1],x=Math.hypot(f,b),g=f/x,v=b/x;let k=b/x,z=-f/x;const M=it(i[0],m[0],h.along),u=it(i[1],m[1],h.along);(M-r)*k+(u-l)*z<0&&(k=-k,z=-z),Ws(e.base.ceramicWhite,e.base.ceramicBlue,o,M,u,g,v,k,z,c+h.y,h.width,h.height)}for(const h of qo.wings){const i=h.from,m=h.to,f=ft(i[0],i[1]),b=ft(m[0],m[1]);ce(t,i,m,h.thickness,f-.3,f+h.heights[0],b-.3,b+h.heights[1],Math.min(f,b)),Pe(t,i,m,h.thickness+.06,f+h.heights[0],b+h.heights[1],.07),Ke(n,i,m,h.thickness,f-.3,f+h.heights[0],b-.3,b+h.heights[1])}{const[h,i]=qo.plinth.at,[m,f]=qo.plinth.face,b=Math.hypot(m,f)||1,x=m/b,g=f/b,v=-g,k=x,z=ft(h,i),M=qo.plinth.width,u=qo.plinth.height,y=qo.plinth.depth;bt(t,h,i,v,k,M,y,z-.3,z+u,z),bt(n,h,i,v,k,M-.16,y-.16,z-.3,z+u-.06,z),bt(t,h,i,v,k,M+.08,y+.08,z+u,z+u+.06,z),ls(e,o,"picasso",h+x*(y*.5),i+g*(y*.5),x,g,z+u-.21,1.14,.24,.02,e.base.ceramicWhite,.012)}{const h=qo.pillar,[i,m]=[-111.8,-64.1],[f,b]=h.face,x=Math.hypot(f,b)||1,g=f/x,v=b/x,k=-v,z=g,M=ft(i,m)+.22,u=.38,y=1.55;bt(n,i,m,k,z,u,u,M-.5,M+y,M),bt(n,i,m,k,z,u+.07,u+.07,M+y,M+y+.055,M);const S=i+g*(u*.5),P=m+v*(u*.5);Ws(e.base.ironBlack,e.base.ceramicWhite,o,S,P,k,z,g,v,M+y*.68,u*.72,.22,.018),Ws(e.base.ceramicWhite,e.disabledBlue,o,S,P,k,z,g,v,M+y*.48,u*.66,.13,.018)}{const h=[[-153,-43],[-138,-52],[-129,-57.1],[-121.6,-61.2],[-119.9,-62.28],[-118.4,-63.2],[-117.1,-64.15],[-115.8,-65.25],[-113.6,-66.3]];for(let E=0;E+1<h.length;E++){const _=h[E],I=h[E+1],G=ft(_[0],_[1]),q=ft(I[0],I[1]),R=G+2.05,D=q+2.05;ce(t,_,I,.26,G-.35,R,q-.35,D,Math.min(G,q)),Pe(t,_,I,.32,R,D,.07),Ke(n,_,I,.26,G-.35,R,q-.35,D)}const i=qo.juanGrisMouth,[m,f]=i.plaque.face,b=-f,x=m,[g,v]=i.plaque.at,k=ft(g,v);ls(e,o,"juangris",g+m*.13,v+f*.13,m,f,k+i.plaque.y+.14,i.plaque.width,i.plaque.height,.025,e.base.ceramicWhite,.012);const[z,M]=i.planter.at,u=ft(z,M);bt(t,z,M,b,x,i.planter.width,i.planter.depth,u-.25,u+i.planter.height,u),bt(o(e.base.soil),z,M,b,x,i.planter.width-.14,i.planter.depth-.14,u+i.planter.height-.04,u+i.planter.height+.02);const[y,S]=i.cctv.at,P=ft(y,S),T=o(e.base.steel);qt(T,A0(y,P-.2,S),A0(y,P+i.cctv.poleHeight+.6,S),.025,.022,8),bt(o(e.base.painted),y+m*.1,S+f*.1,b,x,.14,.16,P+i.cctv.poleHeight+.48,P+i.cctv.poleHeight+.6)}{const h=o(e.base.ironBlack),i=o(e.base.glass),m=[-108.34,-73.47],f=.918,b=-.397,x=-.397,g=-.918,v=-x,k=-g,z=(U,$)=>[m[0]+f*U+x*$,m[1]+b*U+g*$],M=z(4,4.4),u=z(30.5,4.4),y=ft(M[0],M[1]),S=ft(u[0],u[1]);ce(t,M,u,.26,y-.7,y+1.25,S-.7,S+1.25,Math.min(y,S)),Pe(t,M,u,.32,y+1.25,S+1.25,.06),Ke(n,M,u,.26,y-.7,y+1.25,S-.7,S+1.25);const P=z(17.5,11.05),T=ft(P[0],P[1]),E=24,_=8.5,I=7.4;bt(t,P[0],P[1],f,b,E,_,T-1,T+I,T),bt(n,P[0],P[1],f,b,E-.32,_-.32,T-1,T+I-.1,T);const G=z(17.5-E*.5,6.8),q=z(17.5+E*.5,6.8),R=z(17.5-E*.5,15.3),D=z(17.5+E*.5,15.3),j=T+I+.42;for(const[U,$]of[[G,q],[q,D],[D,R],[R,G]])ce(t,U,$,.3,T+I-.05,j),Pe(t,U,$,.38,j,j,.07);const W=z(25.2,11.4),C=I+1.35;bt(t,W[0],W[1],f,b,7.2,7.6,T+I-.2,T+C,T),bt(t,W[0],W[1],f,b,7.46,7.86,T+C,T+C+.08,T);const B=z(22.6,6.8),O=ft(B[0],B[1]);bt(h,B[0]+v*.03,B[1]+k*.03,f,b,2.35,.08,O-.05,O+2.55),bt(t,B[0]+v*.08,B[1]+k*.08,f,b,2.65,.14,O+2.55,O+2.75),bt(h,B[0]+v*.03,B[1]+k*.03,f,b,1.85,.08,O+3.45,O+5.75),bt(i,B[0]+v*.05,B[1]+k*.05,f,b,1.68,.04,O+3.5,O+5.68),bt(t,B[0]+v*.34,B[1]+k*.34,f,b,2.25,.68,O+3.28,O+3.45);const F=[B[0]-f*1.05+v*.62,B[1]-b*1.05+k*.62],V=[B[0]+f*1.05+v*.62,B[1]+b*1.05+k*.62];qt(h,A0(F[0],O+4.42,F[1]),A0(V[0],O+4.42,V[1]),.022,.022,6);for(let U=0;U<=6;U++){const $=U/6,H=it(F[0],V[0],$),at=it(F[1],V[1],$);qt(h,A0(H,O+3.45,at),A0(H,O+4.42,at),.012,.012,5)}for(const U of[10.5,16.5]){const $=z(U,6.8);ea(e,o,$[0],$[1],f,b,v,k,T+4.15,1.25,1.35,.16)}}}function U3(e,o,t){const n=o(e.plaster),s=o(e.binDado),a=o(e.concrete),r=o(e.base.timberGreen),l=o(e.base.ironGreen),c=o(e.base.ironBlack),d=o(e.base.steel),p=o(e.base.lifeRing),w=o(e.base.glass),h=o(e.base.painted),i=Ye.binYard,m=i.front[0],f=i.front[1],b=i.northEnd[1],x=i.southEnd[1],g=i.roadFace[0],v=i.roadFace[1],k=ft((m[0]+f[0])*.5,(m[1]+f[1])*.5),z=k+2.65,M=i.thickness;yo(a,a,[m,f,b,g,v],k-.3,k+.02,[],k);{const[S,P]=We(-11,-1.6),[T,E]=We(-3,-1.6);ce(c,[S,P],[T,E],.12,k-.02,k+.03)}const y=(S,P,T)=>{const E=Math.hypot(P[0]-S[0],P[1]-S[1])||1;return[S[0]+(P[0]-S[0])*T/E,S[1]+(P[1]-S[1])*T/E]};{const S=Math.hypot(f[0]-m[0],f[1]-m[1]),P=(f[0]-m[0])/S,T=(f[1]-m[1])/S,E=T,_=-P,I=i.doorway.at-i.doorway.width*.5,G=i.doorway.at+i.doorway.width*.5,q=k+i.doorway.height,R=y(m,f,I),D=y(m,f,G);ce(t,m,R,M,k-.3,z,k-.3,z,k,t,s),ce(t,D,f,M,k-.3,z,k-.3,z,k,t,s),ce(t,R,D,M,q,z,q,z,k,t,s),Pe(t,m,f,M+.06,z,z,.07),Ke(n,m,R,M,k-.3,z),Ke(n,D,f,M,k-.3,z),Ke(n,R,D,M,q,z);const j=y(m,f,i.doorway.at);bt(c,j[0],j[1],P,T,i.doorway.width,.08,k-.05,q);for(const C of[-1,1]){const B=C*(i.doorway.width*.25);bt(r,j[0]+P*B+E*.03,j[1]+T*B+_*.03,P,T,i.doorway.width*.48,.05,k+.02,q-.02),bt(d,j[0]+P*(C*.08)+E*.065,j[1]+T*(C*.08)+_*.065,P,T,.025,.035,k+.95,k+1.15)}const W=(C,B)=>{const[O,F]=y(m,f,C);return[O+E*(M*.5),F+_*(M*.5),k+B]};{const[C,B,O]=W(5.5,1.93);ls(e,o,"rubbish",C,B,E,_,O,.72,.92,.026,e.base.steel,.018)}{const[C,B,O]=W(7.6,1.69);ls(e,o,"moto-p",C,B,E,_,O,.54,.54,.022,e.base.ceramicWhite,.008)}{const[C,B,O]=W(8.9,1.28);bt(p,C+E*.09,B+_*.09,P,T,.37,.18,O-.38,O+.38),bt(w,C+E*.185,B+_*.185,P,T,.16,.02,O+.04,O+.24);const[F,V,U]=W(8.95,2.06);ls(e,o,"extintor",F,V,E,_,U,.26,.34,.022,e.base.ceramicWhite,.008)}for(const C of[6.3,7.35,8.4]){const[B,O]=y(m,f,C),F=ft(B,O),V=.76,U=.16,$=B+E*(M*.5),H=O+_*(M*.5);bt(c,$+E*.009,H+_*.009,P,T,V,.02,F+.005,F+U),bt(t,$+E*.02,H+_*.02,P,T,V+.16,.032,F+U,F+U+.04);for(const at of[-1,1])bt(t,$+P*(at*(V*.5+.045))+E*.02,H+T*(at*(V*.5+.045))+_*.02,P,T,.09,.032,F-.02,F+U+.04)}{const[C,B,O]=W(3.24,1.97);bt(h,C+E*.06,B+_*.06,P,T,.3,.12,O-.23,O+.23),bt(p,C+E*.115,B+_*.115,P,T,.2,.02,O-.15,O+.15)}{const[C,B]=y(m,f,9.1);bt(t,C+E*(M*.5+.25),B+_*(M*.5+.25),P,T,1,.5,k-.25,k+.45,k),bt(o(e.base.soil),C+E*(M*.5+.25),B+_*(M*.5+.25),P,T,.86,.36,k+.41,k+.46)}}{const S=Math.min(ft(f[0],f[1]),ft(b[0],b[1]));ce(t,f,b,M,S-.3,z,S-.3,z,k,t,s),Pe(t,f,b,M+.06,z,z,.07),Ke(n,f,b,M,S-.3,z)}{const S=ft(m[0],m[1]),P=ft(x[0],x[1]);ce(t,m,x,M,S-.3,z,P-.3,z,k,s,t),Pe(t,m,x,M+.06,z,z,.07),Ke(n,m,x,M,S-.3,z,P-.3,z)}{const S=g[0]-b[0],P=g[1]-b[1],T=Math.hypot(S,P),E=S/T,_=P/T,I=-_,G=E,q=[b[0]+I*.16,b[1]+G*.16],R=[g[0]+I*.16,g[1]+G*.16];ce(s,q,R,.06,k-.05,Math.min(z,Co(Mo.wall.top)),k-.05,Math.min(z,Co(Mo.wall.top)),k,s,s);const[D,j]=We(-.75,-.2);Ws(e.base.ironBlack,e.base.ceramicWhite,o,D,j,E,_,I,G,k+1.45,.7,.68)}{const S=Math.hypot(v[0]-g[0],v[1]-g[1]),P=(v[0]-g[0])/S,T=(v[1]-g[1])/S,E=T,_=-P,I=Math.min(ft(g[0],g[1]),ft(v[0],v[1])),G=i.streetDoor,q=Math.max(.02,G.at-G.width*.5),R=Math.min(S-.02,G.at+G.width*.5),D=y(g,v,q),j=y(g,v,R),W=I+G.height;q>.05&&(ce(t,g,D,M,I-.3,z,I-.3,z,k,t,s),Ke(n,g,D,M,I-.3,z)),S-R>.05&&(ce(t,j,v,M,I-.3,z,I-.3,z,k,t,s),Ke(n,j,v,M,I-.3,z)),ce(t,D,j,M,W,z,W,z,k,t,s),Pe(t,g,v,M+.06,z,z,.07),Ke(n,D,j,M,W,z);const C=y(g,v,G.at);bt(c,C[0],C[1],P,T,G.width,.08,I-.05,W),bt(r,C[0]+E*(M*.5+.04),C[1]+_*(M*.5+.04),P,T,G.width+.1,.06,I+.02,W+.02);for(let V=-3;V<=3;V++){const U=V*(G.width/7);bt(l,C[0]+P*U+E*(M*.5+.075),C[1]+T*U+_*(M*.5+.075),P,T,.03,.018,I+.04,W)}const B=[g[0]-P*1.65+E*(M*.5+.09),g[1]-T*1.65+_*(M*.5+.09)],O=[v[0]-P*.35+E*(M*.5+.09),v[1]-T*.35+_*(M*.5+.09)];ce(c,B,O,.14,W+.02,W+.14);for(const V of[-.52,.52])bt(d,C[0]+P*V+E*(M*.5+.08),C[1]+T*V+_*(M*.5+.08),P,T,.09,.08,W-.04,W+.09);const F=y(g,v,1.9);bt(h,F[0]+E*(M*.5+.04),F[1]+_*(M*.5+.04),P,T,.14,.08,I+1.15,I+1.38),bt(c,F[0]+E*(M*.5+.07),F[1]+_*(M*.5+.07),P,T,.16,.14,I+2.38,I+2.52)}{const S=m,P=[-41.6,30.35],T=ft(S[0],S[1]),E=ft(P[0],P[1]),_=2.05,I=1.55;ce(t,S,P,.24,T-.3,T+_,E-.3,E+I,Math.min(T,E)),Pe(t,S,P,.3,T+_,E+I,.07),Ke(n,S,P,.24,T-.3,T+_,E-.3,E+I);const G=P[0]-S[0],q=P[1]-S[1],R=Math.hypot(G,q),D=G/R,j=q/R,W=-j,C=D,B=o(e.base.pot),O=o(e.base.soil),F=o(e.leaf);F.seed=.65;for(let V=0;V<5;V++){const U=.14+V*.18,$=it(S[0],P[0],U)+W*.2,H=it(S[1],P[1],U)+C*.2,rt=ft($,H)+1.05+V%2*.26;bt(B,$,H,D,j,.2,.16,rt-.16,rt-.04),bt(B,$,H,D,j,.26,.2,rt-.04,rt+.06),bt(O,$,H,D,j,.21,.15,rt+.04,rt+.08),bt(F,$+W*.02,H+C*.02,D,j,.24,.18,rt+.07,rt+.24)}}}function H3(e,o,t){const n=o(e.plaster),s=o(e.base.roof),a=o(e.maroonMetal),r=o(e.base.ironBlack),l=o(e.base.ironGreen),c=o(e.greyBin),d=o(e.base.steel),p=o(e.base.timberDark),w=o(e.base.timberBench),h=o(e.base.painted),i=Ye.recess.points,m=Co(Ye.recess.top);for(let f=0;f+1<i.length;f++){const b=i[f],x=i[f+1],g=ft(b[0],b[1]),v=ft(x[0],x[1]);ce(t,b,x,Ye.recess.thickness,g-.3,m,v-.3,m,Math.min(g,v)),Pe(t,b,x,Ye.recess.thickness+.06,m,m,.07)}{const f=i[0],b=i[1],x=b[0]-f[0],g=b[1]-f[1],v=Math.hypot(x,g),k=x/v,z=g/v,M=z,u=-k,y=[f[0]+k*.65+M*.34,f[1]+z*.65+u*.34],S=[b[0]-k*.75+M*.34,b[1]-z*.75+u*.34],P=ft(y[0],y[1])+.12,T=ft(S[0],S[1])+.12,E=.44;ce(t,y,S,.42,P-.3,P+E,T-.3,T+E,Math.min(P,T)),Pe(t,y,S,.5,P+E,T+E,.07),Ke(n,y,S,.42,P-.3,P+E,T-.3,T+E);for(const _ of[.16,.22]){const I=f[0]+k*.155+M*_,G=f[1]+z*.155+u*_;qt(h,A0(I,P-.1,G),A0(I,m-.04,G),.02,.02,8)}}{const f=Ye.buildings[0],b=f.ring,x=Co(f.top),g=pn(b),[v,k]=Fs(b),z=ft(v,k)+.12;yo(n,n,b,g-.3,x,[],z);const M=an(Zo(b),!0),u=M.map(([U,$])=>{const H=U-v,at=$-k,rt=Math.hypot(H,at)||1;return[U+H/rt*.18,$+at/rt*.18]}),y=M.map(([U,$])=>[it(U,v,.32),it($,k,.32)]);yo(s,s,u,x-.06,x+.05);for(let U=0;U<u.length;U++){const $=(U+1)%u.length;s.quad(y0(u[$][0],x+.05,u[$][1]),y0(u[U][0],x+.05,u[U][1]),y0(y[U][0],x+.24,y[U][1]),y0(y[$][0],x+.24,y[$][1]))}s.horizontal(y,x+.24,!0);const S=b[3],P=b[2],T=P[0]-S[0],E=P[1]-S[1],_=Math.hypot(T,E),I=T/_,G=E/_,q=G,R=-I,D=Math.min(ft(S[0],S[1]),ft(P[0],P[1]))+.12,j=(U,$,H,at)=>{const rt=S[0]+I*U,wt=S[1]+G*U,Tt=Math.min(D+H,x-.16);bt(r,rt+q*.02,wt+R*.02,I,G,$+.08,.05,D,Tt+.04,D),bt(a,rt+q*.036,wt+R*.036,I,G,$,.04,D+.02,Tt,D),at&&bt(r,rt+q*.058,wt+R*.058,I,G,.03,.02,D+.02,Tt),Ws(e.base.ironBlack,e.yellowBin,o,rt+I*($*.26)+q*.055,wt+G*($*.26)+R*.055,I,G,q,R,(D+Tt)*.56,.18,.22,.018)};j(1.42,1.78,2.04,!0),j(3.38,.94,1.88,!1);const W=b[0],C=b[1],B=1.15,O=8,F=[.06,.35,.65,.94],V=[];for(const U of F){const $=[it(S[0],P[0],U),it(S[1],P[1],U)],H=[it(W[0],C[0],U),it(W[1],C[1],U)],at=[];for(let rt=0;rt<=O;rt++){const wt=rt/O,Tt=x+.1+Math.sin(wt*Math.PI)*B;at.push(A0(it($[0],H[0],wt),Tt,it($[1],H[1],wt)))}V.push(at);for(let rt=0;rt<O;rt++)qt(l,at[rt],at[rt+1],.018,.018,6)}for(let U=1;U<O;U++)for(let $=0;$+1<V.length;$++)qt(l,V[$][U],V[$+1][U],.01,.01,5)}{const[f,b]=Ye.serviceGate.points,x=Math.min(ft(f[0],f[1]),ft(b[0],b[1]))+.12,g=x+Ye.serviceGate.height,v=b[0]-f[0],k=b[1]-f[1],z=Math.hypot(v,k),M=v/z,u=k/z,y=u,S=-M,P=(f[0]+b[0])*.5,T=(f[1]+b[1])*.5;bt(c,P,T,M,u,z,.08,x-.2,g),bt(r,P+y*.045,T+S*.045,M,u,.035,.025,x,g),bt(d,P+y*.045,T+S*.045,M,u,z+.06,.03,g-.05,g+.02)}{const f=Ye.buildings[1],b=f.ring,x=Co(f.top),g=pn(b),[v,k]=Fs(b),z=ft(v,k)+.12;yo(n,n,b,g-.3,x,[],z);const M=an(Zo(b),!0);for(let D=0;D<M.length;D++)Pe(n,M[D],M[(D+1)%M.length],.24,x,x,.06);const u=b[3],y=b[2],S=y[0]-u[0],P=y[1]-u[1],T=Math.hypot(S,P),E=S/T,_=P/T,I=_,G=-E,q=(u[0]+y[0])*.5,R=(u[1]+y[1])*.5;bt(r,q+I*.02,R+G*.02,E,_,.86,.04,z+.4,x-.25),bt(c,q+I*.036,R+G*.036,E,_,.78,.03,z+.44,x-.29)}{const[f,b]=Ye.slattedGate.points,x=ft(f[0],f[1]),g=ft(b[0],b[1]),v=Ye.slattedGate.height,k=b[0]-f[0],z=b[1]-f[1],M=Math.hypot(k,z),u=k/M,y=z/M,S=y,P=-u;ce(p,f,b,.08,x-.3,x+v,g-.3,g+v);const T=4;for(let _=0;_<=T;_++){const I=_/T,G=it(f[0],b[0],I),q=it(f[1],b[1],I),R=it(x,g,I);bt(r,G,q,u,y,.09,.14,R-.3,R+v+.04)}const E=15;for(let _=0;_<E;_++){const I=.12+_/E*(v-.2),G=[f[0]+S*.055,f[1]+P*.055],q=[b[0]+S*.055,b[1]+P*.055];ce(w,G,q,.03,x+I,x+I+.09,g+I,g+I+.09)}}}function O3(e,o,t){const n=o(e.plaster),s=o(e.base.roof),a=o(e.base.terracotta),r=o(e.sandstone),l=o(e.concrete),c=o(e.base.ironBlack),d=o(e.base.ironGreen),p=o(e.base.steel),w=o(e.base.glass),h=o(e.base.timberDark),i=o(e.breezeBlock),m=Tc.buildings,f=z=>m.find(M=>M.id===z),b=Ye.hotelWing.ring,x=Co(Ye.hotelWing.top),g=pn(b);yo(t,s,b,g-.35,x,[],g),Cs(n,b,g-.35,x,.14);{const z=b[2],M=b[1],u=M[0]-z[0],y=M[1]-z[1],S=Math.hypot(u,y),P=u/S,T=y/S,E=-T,_=P;bt(a,(z[0]+M[0])*.5+E*.08,(z[1]+M[1])*.5+_*.08,P,T,S+.2,.24,x-.14,x+.08);{const R=[z[0]+P*6+E*.14,z[1]+T*6+_*.14],D=[z[0]+P*27+E*.14,z[1]+T*27+_*.14],j=ft(R[0],R[1]),W=ft(D[0],D[1]);ce(r,R,D,.26,j-.3,j+.72,W-.3,W+.72,Math.min(j,W)),Pe(l,R,D,.32,j+.72,W+.72,.05)}const I=zr.features.find(R=>R.id==="picasso-stone-plinth");if(I){const[R,D]=I.points,j=ft(R[0],R[1]),W=ft(D[0],D[1]);ce(r,R,D,.24,j-.3,j+I.height,W-.3,W+I.height,Math.min(j,W)),Pe(l,R,D,.3,j+I.height,W+I.height,.05)}{const R=zr.ramp.ring,D=pn(R),j=D+zr.ramp.rise,W=R[0],C=R[1],B=R[3],O=4;for(let U=0;U<O;U++){const $=U/O,H=(U+1)/O,at=it(D+.16,j,H),rt=[it(W[0],C[0],$),it(W[1],C[1],$)],wt=[it(W[0],C[0],H),it(W[1],C[1],H)],Tt=[it(B[0],R[2][0],H),it(B[1],R[2][1],H)],Rt=[it(B[0],R[2][0],$),it(B[1],R[2][1],$)];vo(l,[y0(rt[0],at,rt[1]),y0(Rt[0],at,Rt[1]),y0(Tt[0],at,Tt[1]),y0(wt[0],at,wt[1])],0,D-.25)}const F=A0(W[0],D+.96,W[1]),V=A0(C[0],j+.96,C[1]);qt(c,F,V,.02,.02,8),qt(c,A0(W[0],D+.52,W[1]),A0(C[0],j+.52,C[1]),.014,.014,6);for(let U=0;U<=3;U++){const $=U/3,H=it(W[0],C[0],$),at=it(W[1],C[1],$),rt=it(D,j,$);qt(c,A0(H,rt-.1,at),A0(H,rt+.96,at),.018,.018,6)}}const G=_,q=-E;for(const R of[10,13.8,17.6,21.4,25.2,29,32.8,36.6]){const D=z[0]+P*R,j=z[1]+T*R,W=x-1.06,C=1.65,B=1.1,O=C*.5,F=B*.5;bt(t,D+E*.032,j+_*.032,P,T,C+.14,.06,W+F,W+F+.055),bt(t,D+E*.032,j+_*.032,P,T,C+.14,.06,W-F-.055,W-F);for(const $ of[-1,1])bt(t,D+P*($*(O+.035))+E*.032,j+T*($*(O+.035))+_*.032,P,T,.07,.06,W-F,W+F);const V=D+E*.024,U=j+_*.024;i.quadUV(y0(V-G*O,W-F,U-q*O),y0(V+G*O,W-F,U+q*O),y0(V+G*O,W+F,U+q*O),y0(V-G*O,W+F,U-q*O),[0,0],[C,0],[C,B],[0,B])}{const j=ft(-18.6,36.2),W=5.25;bt(l,-18.6,36.2,P,T,.34,.34,j-.2,j+.18),qt(d,A0(-18.6,j+.14,36.2),A0(-18.6,j+1.4,36.2),.07,.056,8),qt(p,A0(-18.6,j+1.38,36.2),A0(-18.6,j+W,36.2),.054,.038,8);const C=A0(-18.6+E*.85,j+W+.24,36.2+_*.85);qt(p,A0(-18.6,j+W-.06,36.2),C,.024,.018,6),bt(c,C.x+E*.14,C.z+_*.14,P,T,.22,.36,C.y-.04,C.y+.06),bt(o(e.base.ceramicWhite),C.x+E*.14,C.z+_*.14,P,T,.16,.26,C.y-.06,C.y-.035)}}const v=f("6465301UF1366N_part2");if(v){const z=v.ring,M=pn(z),u=Co(3.15);yo(t,t,z,M-.35,u,[],M),Cs(n,z,M-.35,u,.14);const y=an(Zo(z),!0),[S,P]=Fs(y),T=y.map(([I,G])=>{const q=I-S,R=G-P,D=Math.hypot(q,R)||1;return[I+q/D*.34,G+R/D*.34]});yo(t,l,T,u-.18,u+.06);const E=z[7],_=z[0];qt(p,A0(E[0],u+.95,E[1]),A0(_[0],u+.95,_[1]),.02,.02,6);for(let I=0;I<=5;I++){const G=I/5,q=it(E[0],_[0],G),R=it(E[1],_[1],G);qt(p,A0(q,u,R),A0(q,u+.95,R),.016,.016,6)}if(y.length>=4){const I=y[2],G=y[3],q=G[0]-I[0],R=G[1]-I[1],D=Math.hypot(q,R)||1,j=q/D,W=R/D,C=R/D,B=-q/D;{const O=it(I[0],G[0],.35),F=it(I[1],G[1],.35),V=ft(O,F),U=1.56,$=2.08;bt(c,O+C*.018,F+B*.018,j,W,U+.08,.036,V-.05,V+$+.04),bt(p,O+C*.032,F+B*.032,j,W,U,.032,V+.01,V+$-.01);const H=11;for(let at=0;at<H;at++){const rt=it(-U*.46,U*.46,at/(H-1));bt(at%2===0?o(e.base.painted):p,O+j*rt+C*.052,F+W*rt+B*.052,j,W,.045,.016,V+.03,V+$-.03)}bt(c,O+C*.058,F+B*.058,j,W,.024,.016,V+.02,V+$-.02),bt(c,O+j*.08+C*.068,F+W*.08+B*.068,j,W,.035,.03,V+.96,V+1.12)}{const O=it(I[0],G[0],.78),F=it(I[1],G[1],.78),V=ft(O,F),U=.72,$=.86,H=V+.52;bt(c,O+C*.018,F+B*.018,j,W,U+.05,.034,H-.025,H+$+.025);for(let at=0;at<9;at++){const rt=it(H+.05,H+$-.05,at/8);bt(p,O+C*.038,F+B*.038,j,W,U-.02,.022,rt-.018,rt+.018)}}}{const I=Go.ax,G=Go.az;Ti(e,o,-10.1,49.2,I,G,1.38,1.04,1.34),Ti(e,o,-9.1,50.6,I,G,1.38,1.04,1.34)}}const k=f("6465301UF1366N_part4");if(k){const z=k.ring,M=pn(z),u=Co(12.8);yo(t,l,z,M-.4,u,[],M),Cs(n,z,M-.4,u,.16);const y=an(Zo(z),!0);for(let q=0;q<y.length;q++){const R=y[q],D=y[(q+1)%y.length];ce(t,R,D,.32,u-.05,u+.55),Pe(a,R,D,.4,u+.55,u+.55,.08)}const S=(q,R,D,j,W,C)=>{const B=R[0]-q[0],O=R[1]-q[1],F=Math.hypot(B,O),V=B/F,U=O/F,$=[Co(4.1),Co(6.95),Co(9.8)],H=(F-1.6)/W;for(const wt of $){const Tt=(q[0]+R[0])*.5+D*(C*.5),Rt=(q[1]+R[1])*.5+j*(C*.5);bt(t,Tt,Rt,V,U,F-.25,C,wt-.24,wt),bt(l,Tt,Rt,V,U,F-.4,C-.08,wt-.27,wt-.235);const t0=wt+.09,mt=wt+1.04,n0=q[0]+V*.3+D*(C-.06),h0=q[1]+U*.3+j*(C-.06),jt=R[0]-V*.3+D*(C-.06),Mt=R[1]-U*.3+j*(C-.06);qt(p,A0(n0,mt,h0),A0(jt,mt,Mt),.024,.024,6),qt(p,A0(n0,t0,h0),A0(jt,t0,Mt),.016,.016,6);const d0=Math.floor((F-.6)/.28);for(let Kt=0;Kt<=d0;Kt++){const Lt=Kt/d0,Qt=it(n0,jt,Lt),Nt=it(h0,Mt,Lt),Y=Kt%12===0?.02:.01;qt(p,A0(Qt,wt,Nt),A0(Qt,mt,Nt),Y,Y,4)}for(let Kt=0;Kt<=W;Kt++){const Lt=.8+Kt*H,Qt=q[0]+V*Lt+D*(C*.48),Nt=q[1]+U*Lt+j*(C*.48);if(bt(t,Qt,Nt,V,U,.2,C*.94,wt,wt+2.68),bt(n,Qt,Nt,V,U,.05,C*.75,wt+.06,wt+2.55),Kt<W){const Y=.8+(Kt+.5)*H,K=q[0]+V*Y,tt=q[1]+U*Y,nt=H*.74;bt(l,K+D*.018,tt+j*.018,V,U,H-.22,.035,wt,wt+2.64),bt(c,K+D*.032,tt+j*.032,V,U,nt+.04,.04,wt+.01,wt+2.24),bt(w,K+D*.056,tt+j*.056,V,U,nt-.04,.025,wt+.04,wt+2.19),bt(h,K+D*.072,tt+j*.072,V,U,nt+.06,.055,wt+2.18,wt+2.25),bt(h,K+D*.072,tt+j*.072,V,U,nt+.06,.055,wt,wt+.05);for(const gt of[-.5,-.16,.16,.5])bt(h,K+V*(gt*nt)+D*.074,tt+U*(gt*nt)+j*.074,V,U,.052,.055,wt+.04,wt+2.2)}}}const at=(q[0]+R[0])*.5+D*(C*.52),rt=(q[1]+R[1])*.5+j*(C*.52);bt(t,at,rt,V,U,F-.15,C+.12,u-.26,u),bt(l,at,rt,V,U,F-.3,C,u-.29,u-.255)},P=[-20.86,10.89],T=[11.55,48.76],E=Math.hypot(T[0]-P[0],T[1]-P[1]);S(P,T,-37.87/E,(T[0]-P[0])/E,11,1.65);const _=[-20,10.16],I=[-9.34,1.2],G=Math.hypot(I[0]-_[0],I[1]-_[1]);S(_,I,(I[1]-_[1])/G,-10.66/G,3,1.35)}}function $3(e,o,t){const n=o(e.plaster),s=o(e.base.terracotta),a=o(e.base.ironBlack),r=o(e.base.steel),l=o(e.base.painted),c=o(e.base.timberDark),d=o(e.base.awning);{const[p,w]=Fn.tower.centre,h=Fn.tower.turn*Math.PI/180,i=Math.cos(h),m=Math.sin(h),f=Co(Fn.tower.top),b=ft(p,w),x=b-.55,g=2.7*.5,v=2.15*.5,k=(G,q,R)=>[p+G*i-q*m,R,w+G*m+q*i],z=[[-1,-1],[1,-1],[1,1],[-1,1]],M=z.map(([G,q])=>k(G*g,q*g,x)),u=z.map(([G,q])=>k(G*v,q*v,f));for(let G=0;G<4;G++){const q=(G+1)%4;t.quadUV(M[q],M[G],u[G],u[q],[0,x-b],[2.7,x-b],[2.42,f-b],[.28,f-b])}t.quad(u[0],u[3],u[2],u[1]),t.quad(M[0],M[1],M[2],M[3]),bt(n,p,w,i,m,1.85,1.85,x,f-.12,b),bt(t,p,w,i,m,2.3,2.3,f-.16,f+.06);const y=f-1.56,S=f-.34,P=((y+S)*.5-x)/(f-x),T=it(g,v,P),E=[{nx:m,nz:-i,tx:i,tz:m},{nx:i,nz:m,tx:-m,tz:i},{nx:-m,nz:i,tx:-i,tz:-m},{nx:-i,nz:-m,tx:m,tz:-i}];for(const G of E)for(const q of[-.36,0,.36]){const R=p+G.nx*(T+.012)+G.tx*q,D=w+G.nz*(T+.012)+G.tz*q;bt(a,R+G.nx*.008,D+G.nz*.008,G.tx,G.tz,.13,.036,y,S);for(const j of[-1,1])bt(t,R+G.tx*(j*.088)+G.nx*.032,D+G.tz*(j*.088)+G.nz*.032,G.tx,G.tz,.048,.075,y-.04,S+.04);bt(t,R+G.nx*.034,D+G.nz*.034,G.tx,G.tz,.224,.078,S,S+.05),bt(t,R+G.nx*.034,D+G.nz*.034,G.tx,G.tz,.224,.078,y-.05,y)}const _=f+2.85;bt(r,p,w,i,m,.24,.24,f+.04,f+.12),qt(r,A0(p,f+.06,w),A0(p,_,w),.032,.018,8);const I=(G,q,R,D,j)=>{const W=-R,C=q;qt(r,A0(p-q*D*.4,G,w-R*D*.4),A0(p+q*D*.6,G,w+R*D*.6),.014,.012,6);for(let B=0;B<j;B++){const O=B/(j-1),F=p+q*it(-D*.38,D*.56,O),V=w+R*it(-D*.38,D*.56,O),U=it(.44,.19,O);qt(r,A0(F-W*U,G,V-C*U),A0(F+W*U,G,V+C*U),.009,.009,5)}};I(f+1.88,i,m,1.35,6),I(f+2.58,-m,i,1.05,5)}{const p=Ua.ninetyMiles,w=p.ring,h=Co(p.top),i=pn(w);yo(t,t,w,i-.55,h,[],i),Cs(n,w,i-.55,h,.14);const m=an(Zo(w),!0);for(let G=0;G<m.length;G++){const q=m[G],R=m[(G+1)%m.length];Pe(t,q,R,.28,h,h,.08)}const f=w[0],b=w[1],x=b[0]-f[0],g=b[1]-f[1],v=Math.hypot(x,g),k=x/v,z=g/v,[M,u]=Fs(w);let y=g/v,S=-x/v;((f[0]+b[0])*.5-M)*y+((f[1]+b[1])*.5-u)*S<0&&(y=-y,S=-S);const P=Ua.sign,T=f[0]+k*P.along,E=f[1]+z*P.along;ls(e,o,"90miles",T,E,y,S,h-P.below-P.height*.5,P.width,P.height,.032,e.base.ironBlack,.02);const _=[[-7.33,64.06],[-4.2,68.4],[-.2,72.1],[5.41,78.23]],I=[2.45,2.2,2];for(let G=0;G+1<_.length;G++){const q=_[G],R=_[G+1],D=ft(q[0],q[1]),j=ft(R[0],R[1]),W=I[G];ce(t,q,R,.26,D-.55,D+W,j-.55,j+W,Math.min(D,j)),Pe(t,q,R,.32,D+W,j+W,.07),Ke(n,q,R,.26,D-.55,D+W,j-.55,j+W);const C=R[0]-q[0],B=R[1]-q[1],O=Math.hypot(C,B),F=C/O,V=B/O,U=V,$=-F,H=(q[0]+R[0])*.5,at=(q[1]+R[1])*.5,rt=(D+j)*.5;if(G===0){bt(a,H+U*.132,at+$*.132,F,V,1.42,.045,rt-.08,rt+2.1);for(const h0 of[-1,1])bt(l,H+F*(h0*.33)+U*.15,at+V*(h0*.33)+$*.15,F,V,.62,.036,rt-.02,rt+2.04);bt(t,H+U*.165,at+$*.165,F,V,1.56,.075,rt+2.1,rt+2.2);const wt=1.45,Tt=.98,Rt=[H-F*wt+U*.14,at-V*wt+$*.14],t0=[H+F*wt+U*.14,at+V*wt+$*.14],mt=[t0[0]+U*Tt,t0[1]+$*Tt],n0=[Rt[0]+U*Tt,Rt[1]+$*Tt];vo(d,[y0(Rt[0],rt+2.38,Rt[1]),y0(t0[0],rt+2.38,t0[1]),y0(mt[0],rt+2.04,mt[1]),y0(n0[0],rt+2.04,n0[1])],.055),ce(d,n0,mt,.035,rt+1.88,rt+2.04),qt(a,A0(n0[0],rt+2,n0[1]),A0(mt[0],rt+2,mt[1]),.018,.018,6);for(const[h0,jt]of[[Rt,n0],[t0,mt]])qt(a,A0(h0[0],rt+2.06,h0[1]),A0(jt[0],rt+2,jt[1]),.014,.014,6),qt(a,A0(h0[0],rt+1.72,h0[1]),A0(jt[0],rt+2,jt[1]),.012,.012,6)}else G===1&&(bt(a,H+U*.132,at+$*.132,F,V,1.08,.05,rt-.08,rt+1.92),bt(c,H+U*.15,at+$*.15,F,V,.98,.04,rt-.02,rt+1.88))}}{const p=Ua.gardenWall,w=p.points;for(let h=0;h+1<w.length;h++){const i=w[h],m=w[h+1],f=ft(i[0],i[1]),b=ft(m[0],m[1]);ce(t,i,m,p.thickness,f-.45,f+p.height,b-.45,b+p.height,Math.min(f,b)),Pe(t,i,m,p.thickness+.06,f+p.height,b+p.height,.07),Ke(n,i,m,p.thickness,f-.45,f+p.height,b-.45,b+p.height)}for(const h of[w[0],w[w.length-1]]){const i=ft(h[0],h[1]);bt(t,h[0],h[1],1,0,.34,.34,i-.45,i+p.height+.12,i),bt(s,h[0],h[1],1,0,.4,.4,i+p.height+.12,i+p.height+.18)}}}function Y3(e,o,t){const n=o(e.plaster),s=o(e.base.terracotta),a=o(e.concrete),r=o(e.sandstone),l=o(e.base.ironGreen),c=o(e.base.ironBlack),d=o(e.base.painted);{const w=Fn.eastTerrace,h=w.ring,i=[h[2],h[1],h[0]];for(let D=0;D+1<i.length;D++){const j=i[D],W=i[D+1],C=Math.hypot(W[0]-j[0],W[1]-j[1]),B=Math.max(1,Math.round(C/5));for(let O=0;O<B;O++){const F=[it(j[0],W[0],O/B),it(j[1],W[1],O/B)],V=[it(j[0],W[0],(O+1)/B),it(j[1],W[1],(O+1)/B)],U=ft(F[0],F[1]),$=ft(V[0],V[1]);ce(t,F,V,w.wallThickness,U-.35,U+w.wallHeight,$-.35,$+w.wallHeight,Math.min(U,$)),Pe(s,F,V,w.wallThickness+.08,U+w.wallHeight,$+w.wallHeight,.07),Ke(n,F,V,w.wallThickness,U-.35,U+w.wallHeight,$-.35,$+w.wallHeight)}}const m=pn(h);yo(a,a,h,m-.3,m+.14);const f=Tc.buildings.find(D=>D.id==="6465801UF1366N_part3"),b=h[3],x=h[4],v=(ft(b[0],b[1])+ft(x[0],x[1]))*.5+3.6;if(f){const D=pn(f.ring);yo(t,t,f.ring,D-.35,v,[],D),Cs(n,f.ring,D-.35,v,.14)}const k=x[0]-b[0],z=x[1]-b[1],M=Math.hypot(k,z),u=k/M,y=z/M,S=-y,P=u,T=1.8,E=.2,_=[b[0]-u*.2,b[1]-y*.2],I=[x[0]+u*.2,x[1]+y*.2],G=[I[0]+S*T,I[1]+P*T],q=[_[0]+S*T,_[1]+P*T];vo(n,[y0(_[0],v,_[1]),y0(q[0],v,q[1]),y0(G[0],v,G[1]),y0(I[0],v,I[1])],E);const R=v-E;for(let D=.9;D<=M-.5;D+=2.6){const j=[b[0]+u*D-S*.08,b[1]+y*D-P*.08],W=[b[0]+u*D+S*(T-.14),b[1]+y*D+P*(T-.14)];ce(n,j,W,.22,R-.34,R+.02,R-.22,R+.02)}}const p=hn(34.65,-2.78);{const w=sc.points,h=[w[0],w[1],p],i=sc.thickness,m=(f,b,x,g,v,k,z)=>{const M=ft(f[0],f[1])+.12,u=f[0]+g*(i*.5),y=f[1]+v*(i*.5);bt(c,u+g*.012,y+v*.012,b,x,k+.08,.03,M-.04,M+z+.04),bt(t,u+g*.04,y+v*.04,b,x,k+.22,.075,M+z+.03,M+z+.13);for(const S of[-1,1]){bt(t,u+b*(S*(k*.5+.065))+g*.038,y+x*(S*(k*.5+.065))+v*.038,b,x,.09,.07,M-.04,M+z+.06);const P=u+b*(S*k*.25)+g*.025,T=y+x*(S*k*.25)+v*.025;bt(d,P,T,b,x,k*.47,.035,M,M+z);for(const[E,_]of[[.14,z*.44],[z*.52,z-.14]])bt(c,P+g*.018,T+v*.018,b,x,k*.34,.012,M+E,M+_),bt(d,P+g*.022,T+v*.022,b,x,k*.3,.014,M+E+.025,M+_-.025)}bt(c,u+g*.044,y+v*.044,b,x,.018,.012,M,M+z)};for(let f=0;f+1<h.length;f++){const b=h[f],x=h[f+1],g=x[0]-b[0],v=x[1]-b[1],k=Math.hypot(g,v),z=g/k,M=v/k,u=M,y=-z,S=Math.max(2,Math.round(k/4.2));for(let P=0;P<S;P++){const T=[it(b[0],x[0],P/S),it(b[1],x[1],P/S)],E=[it(b[0],x[0],(P+1)/S),it(b[1],x[1],(P+1)/S)],_=ft((T[0]+E[0])*.5,(T[1]+E[1])*.5),I=f===1&&P===S-1?2.38:f===1?2.22:2.12,G=_+I,q=Math.min(ft(T[0],T[1]),ft(E[0],E[1]));ce(t,T,E,i,q-.45,G,q-.45,G,q),Pe(t,T,E,i+.08,G,G,.08),Ke(n,T,E,i,q-.45,G);const R=ft(T[0],T[1]);bt(t,T[0]+u*.09,T[1]+y*.09,z,M,.38,i+.2,R-.45,G+.1,R),bt(t,T[0]+u*.09,T[1]+y*.09,z,M,.44,i+.26,G+.1,G+.16)}if(f===h.length-2){const P=ft(x[0],x[1]),T=2.46;bt(t,x[0]+u*.08,x[1]+y*.08,z,M,.46,i+.24,P-.45,P+T,P),bt(t,x[0]+u*.08,x[1]+y*.08,z,M,.52,i+.3,P+T,P+T+.08,P);const E=[x[0]-u*4.2,x[1]-y*4.2],_=ft(E[0],E[1]);ce(t,x,E,.28,P-.45,P+2.25,_-.45,_+2.25,Math.min(P,_)),Pe(t,x,E,.34,P+2.25,_+2.25,.07),Ke(n,x,E,.28,P-.45,P+2.25,_-.45,_+2.25)}f===1&&(m([it(b[0],x[0],.72),it(b[1],x[1],.72)],z,M,u,y,1.62,1.98),m([it(b[0],x[0],.28),it(b[1],x[1],.28)],z,M,u,y,1.5,1.88))}}{const w=hn(35.65,-2.92),h=[p,w,[23.2,98.8],[18.5,99.6],[11.5,102]],i=.78,m=1.38;for(let f=0;f+1<h.length;f++){const b=h[f],x=h[f+1],g=ft(b[0],b[1]),v=ft(x[0],x[1]),k=Math.min(g,v);ce(r,b,x,.34,g-.4,g+i,v-.4,v+i,k),Pe(a,b,x,.4,g+i,v+i,.06);const z=Math.hypot(x[0]-b[0],x[1]-b[1]),M=g+i+.06+m,u=v+i+.06+m,y=g+i+.14,S=v+i+.14;qt(l,A0(b[0],M,b[1]),A0(x[0],u,x[1]),.022,.022,6),qt(l,A0(b[0],y,b[1]),A0(x[0],S,x[1]),.018,.018,6);const P=Math.max(1,Math.round(z/2.2));for(let E=0;E<=P;E++){const _=E/P,I=it(b[0],x[0],_),G=it(b[1],x[1],_),q=it(g+i+.04,v+i+.04,_),R=it(M+.04,u+.04,_);bt(l,I,G,1,0,.055,.055,q,R)}const T=Math.max(2,Math.floor(z/.15));for(let E=1;E<T;E++){const _=E/T,I=it(b[0],x[0],_),G=it(b[1],x[1],_),q=it(y,S,_),R=it(M,u,_);qt(l,A0(I,q,G),A0(I,R,G),.01,.01,4)}}}}function X3(e,o,t){const n=o(e.plaster),s=o(e.base.roof),a=o(e.base.terracotta),r=o(e.concrete),l=o(e.greyBin),c=o(e.base.glass),d=o(e.base.timberDark),p=o(e.base.timber),w=o(e.azulejo),h=o(e.base.ironBlack),i=o(e.base.ironGreen),m=o(e.base.steel),f=o(e.base.lawn),b=Tc.buildings;for(const x of b){if(!x.floors||x.floors<=0||!x.ring||x.ring.length<3||D3.has(x.id)||q3.has(x.id))continue;const g=Zo(x.ring);if(g.length<3||Math.abs(go(g))<1)continue;const[v,k,z,M]=Wc(g),[u,y]=Fs(g),S=u>=-118&&z>=-118,P=u>=-136&&y<=-25;if(!S&&!P||v>44||M<-85||k>106)continue;const T=pn(g),E=ft(u,y),_=x.floors>=5,I=x.id==="6364501UF1366S_part5",G=x.id==="6365201UF1366N_part2",q=x.id==="6265501UF1366N_part4",R=x.id==="6265501UF1366N_part5",D=_?Ve(x.floors,5,11)*3.05:q?3.45:x.floors===1?3.25:6.15,j=E+D,W=I||q||R,C=q||R||I||G||_,B=C?t:n;if(yo(B,_?r:W?B:s,g,T-.45,j,x.holes??[],T),C&&Cs(n,g,T-.45,j,.14),_){const O=an(g,!0);for(let F=0;F<O.length;F++){const V=O[F],U=O[(F+1)%O.length];ce(t,V,U,.34,j-.05,j+.7),Pe(t,V,U,.4,j+.7,j+.7,.07);const $=U[0]-V[0],H=U[1]-V[1],at=Math.hypot($,H);if(at<4.5)continue;const rt=$/at,wt=H/at,Tt=H/at,Rt=-$/at,t0=Math.min(x.floors,10),mt=1.25,n0=Math.max(2,Math.floor((at-1.2)/3.8)),h0=(at-1.2)/n0;for(let jt=1;jt<t0;jt++){const Mt=E+jt*3.05;bt(t,(V[0]+U[0])*.5+Tt*(mt*.5),(V[1]+U[1])*.5+Rt*(mt*.5),rt,wt,at-.5,mt,Mt-.2,Mt+.04),bt(r,(V[0]+U[0])*.5+Tt*(mt*.5),(V[1]+U[1])*.5+Rt*(mt*.5),rt,wt,at-.65,mt-.08,Mt-.23,Mt-.195);const d0=V[0]+rt*.45+Tt*(mt-.06),Kt=V[1]+wt*.45+Rt*(mt-.06),Lt=U[0]-rt*.45+Tt*(mt-.06),Qt=U[1]-wt*.45+Rt*(mt-.06);qt(m,A0(d0,Mt+1.04,Kt),A0(Lt,Mt+1.04,Qt),.022,.022,5),qt(m,A0(d0,Mt+.12,Kt),A0(Lt,Mt+.12,Qt),.015,.015,5);const Nt=Math.max(4,Math.floor((at-.9)/.55));for(let Y=0;Y<=Nt;Y++){const K=Y/Nt,tt=it(d0,Lt,K),nt=it(Kt,Qt,K);qt(m,A0(tt,Mt+.04,nt),A0(tt,Mt+1.04,nt),.011,.011,4)}for(let Y=0;Y<=n0;Y++){const K=.6+Y*h0;if(bt(t,V[0]+rt*K+Tt*(mt*.48),V[1]+wt*K+Rt*(mt*.48),rt,wt,.18,mt*.92,Mt+.04,Mt+2.86),Y<n0){const tt=.6+(Y+.5)*h0,nt=V[0]+rt*tt,gt=V[1]+wt*tt,J=h0*.72;bt(r,nt+Tt*.016,gt+Rt*.016,rt,wt,h0-.2,.032,Mt+.04,Mt+2.8),bt(h,nt+Tt*.03,gt+Rt*.03,rt,wt,J,.036,Mt+.06,Mt+2.26),bt(c,nt+Tt*.052,gt+Rt*.052,rt,wt,J-.08,.024,Mt+.1,Mt+2.22),bt(d,nt+Tt*.066,gt+Rt*.066,rt,wt,J+.04,.045,Mt+2.2,Mt+2.27);for(const pt of[-.5,0,.5])bt(d,nt+rt*(pt*J)+Tt*.066,gt+wt*(pt*J)+Rt*.066,rt,wt,.05,.045,Mt+.08,Mt+2.22)}}}}}else{const O=an(g,!0);if(W)for(let F=0;F<O.length;F++){const V=O[F],U=O[(F+1)%O.length];ce(t,V,U,.28,j-.05,j+.34),Pe(t,V,U,.34,j+.34,j+.34,.07)}else W3(s,a,g,j,x.holes??[]);for(let F=0;F<O.length;F++){if(I&&(F===4||F===8||F===19)||G&&(F===0||F===6)||q||R)continue;const V=O[F],U=O[(F+1)%O.length],$=U[0]-V[0],H=U[1]-V[1],at=Math.hypot($,H);if(at<3.6)continue;const rt=(V[0]+U[0])*.5,wt=(V[1]+U[1])*.5;if(rt<-122||rt>34||wt<-75||wt>92)continue;const Tt=$/at,Rt=H/at,t0=H/at,mt=-$/at,n0=ft(rt,wt),h0=Math.min(3,Math.max(1,Math.floor((at-1.2)/3.4)));for(let jt=0;jt<h0;jt++){const Mt=(jt+.5)/h0,d0=it(V[0],U[0],Mt),Kt=it(V[1],U[1],Mt),Lt=ft(d0,Kt);Ai(e,o,d0,Kt,Tt,Rt,t0,mt,Lt+1.05,1.05,1.2,!0),x.floors>=2&&Ai(e,o,d0,Kt,Tt,Rt,t0,mt,Lt+3.95,1.05,1.2,!0)}at>5&&F===0&&Ws(e.base.timberDark,e.base.ceramicWhite,o,V[0]+Tt*.75,V[1]+Rt*.75,Tt,Rt,t0,mt,n0+1.55,.24,.18,.025)}if(q){const F=O[0],V=O[1],U=V[0]-F[0],$=V[1]-F[1],H=Math.hypot(U,$)||1,at=U/H,rt=$/H,wt=$/H,Tt=-U/H;{const Rt=it(F[0],V[0],.84),t0=it(F[1],V[1],.84),mt=ft(Rt,t0),n0=1.02,h0=2.08;bt(h,Rt+wt*.02,t0+Tt*.02,at,rt,n0+.08,.04,mt-.05,mt+h0+.04),bt(p,Rt+wt*.036,t0+Tt*.036,at,rt,n0,.04,mt,mt+h0);for(const jt of[-.46,0,.46])bt(d,Rt+at*(jt*n0)+wt*.056,t0+rt*(jt*n0)+Tt*.056,at,rt,.045,.018,mt+.02,mt+h0-.02);bt(m,Rt-at*.36+wt*.068,t0-rt*.36+Tt*.068,at,rt,.03,.035,mt+.98,mt+1.12),Ws(e.base.ironBlack,e.base.ceramicWhite,o,Rt-at*.72,t0-rt*.72,at,rt,wt,Tt,mt+1.56,.22,.16,.02),bt(h,Rt-at*.72+wt*.08,t0-rt*.72+Tt*.08,at,rt,.14,.14,mt+1.78,mt+2.04)}{const Rt=it(F[0],V[0],.48),t0=it(F[1],V[1],.48);ea(e,o,Rt,t0,at,rt,wt,Tt,ft(Rt,t0)+1.02,1.56,1.16,.16);const mt=it(F[0],V[0],.16),n0=it(F[1],V[1],.16);ea(e,o,mt,n0,at,rt,wt,Tt,ft(mt,n0)+1.04,.9,1.08,.24)}{const Rt=it(F[0],V[0],.52)-wt*1.4,t0=it(F[1],V[1],.52)-Tt*1.4,mt=2.45;bt(t,Rt,t0,at,rt,3.6,3.2,j-.1,j+mt,E),bt(n,Rt,t0,at,rt,3.3,2.9,j-.1,j+mt-.08,E),bt(t,Rt,t0,at,rt,3.74,3.34,j+mt,j+mt+.07,E),ea(e,o,Rt+wt*1.6,t0+Tt*1.6,at,rt,wt,Tt,j+.72,.78,1.02,.32)}if(O.length>=8){const Rt=O[7],t0=O[0],mt=t0[0]-Rt[0],n0=t0[1]-Rt[1],h0=Math.hypot(mt,n0)||1,jt=mt/h0,Mt=n0/h0,d0=n0/h0,Kt=-mt/h0,Lt=(Rt[0]+t0[0])*.5,Qt=(Rt[1]+t0[1])*.5;ea(e,o,Lt,Qt,jt,Mt,d0,Kt,ft(Lt,Qt)+1.05,1.15,1.12,.22)}}if(R)for(let F=0;F<O.length;F++){const V=O[F],U=O[(F+1)%O.length],$=U[0]-V[0],H=U[1]-V[1],at=Math.hypot($,H);if(at<3)continue;const rt=$/at,wt=H/at,Tt=H/at,Rt=-$/at;if(Tt<.25&&Rt>-.25)continue;const t0=(V[0]+U[0])*.5,mt=(V[1]+U[1])*.5,n0=ft(t0,mt);ea(e,o,t0,mt,rt,wt,Tt,Rt,n0+3.85,1.05,1.18,.24)}if(G){const F=Ds.southGableWall,[V,U]=F.wallStart,[$,H]=F.wallEnd,at=$-V,rt=H-U,wt=Math.hypot(at,rt)||1,Tt=at/wt,Rt=rt/wt,t0=rt/wt,mt=-at/wt,n0=-t0,h0=-mt,jt=o(e.base.painted),Mt=F.window,d0=it(V,$,Mt.t),Kt=it(U,H,Mt.t),Lt=ft(d0,Kt),Qt=Mt.width*.5,Nt=Lt+Mt.sillHeight,Y=Lt+Mt.springHeight,K=Mt.archTopHeight-Mt.springHeight,tt=10;for(let J=0;J<tt;J++){const pt=-Qt+Mt.width*J/tt,_t=-Qt+Mt.width*(J+1)/tt,yt=(pt+_t)*.5,kt=_t-pt+.004,At=yt/Qt,Xt=Y+K*Math.sqrt(Math.max(0,1-At*At));bt(c,d0+Tt*yt+t0*.015,Kt+Rt*yt+mt*.015,Tt,Rt,kt,.03,Nt+.01,Xt);const Ft=Qt+.07,a0=yt/Ft,s0=Y+(K+.08)*Math.sqrt(Math.max(0,1-a0*a0));bt(t,d0+Tt*yt+t0*.025,Kt+Rt*yt+mt*.025,Tt,Rt,kt+.012,.05,Xt,s0)}bt(t,d0+t0*.045,Kt+mt*.045,Tt,Rt,Mt.width+.14,.09,Nt-.05,Nt+.01);const nt=Mt.grilleDepth,gt=Y+.04;for(let J=0;J<Mt.verticalBars;J++){const pt=it(-Qt,Qt,J/(Mt.verticalBars-1)),_t=d0+Tt*pt+t0*nt,yt=Kt+Rt*pt+mt*nt;qt(h,A0(_t,Nt+.01,yt),A0(_t,gt,yt),.01,.01,6)}for(let J=0;J<Mt.horizontalBars;J++){const pt=it(Nt+.06,gt-.06,J/(Mt.horizontalBars-1));qt(h,A0(d0-Tt*(Qt+.015)+t0*nt,pt,Kt-Rt*(Qt+.015)+mt*nt),A0(d0+Tt*(Qt+.015)+t0*nt,pt,Kt+Rt*(Qt+.015)+mt*nt),.011,.011,6)}for(const J of[-1,1])for(const pt of[Nt+.12,gt-.1]){const _t=d0+Tt*(J*Qt),yt=Kt+Rt*(J*Qt);qt(h,A0(_t,pt,yt),A0(_t+t0*nt,pt,yt+mt*nt),.009,.009,5)}{const J=it(V,$,.91),pt=it(U,H,.91),_t=ft(J,pt),yt=_t+.44,kt=_t+1.04;bt(jt,J+t0*.011,pt+mt*.011,Tt,Rt,.44,.022,yt-.01,kt+.01),bt(h,J+t0*.014,pt+mt*.014,Tt,Rt,.38,.024,yt+.025,kt-.025),bt(jt,J+t0*.018,pt+mt*.018,Tt,Rt,.35,.028,yt+.038,kt-.038),bt(m,J-Tt*.12+t0*.033,pt-Rt*.12+mt*.033,Tt,Rt,.03,.01,(yt+kt)*.5-.028,(yt+kt)*.5+.028)}{const J=F.downpipe,pt=it(V,$,J.t)+t0*J.offsetFromWall,_t=it(U,H,J.t)+mt*J.offsetFromWall,yt=ft(pt,_t);qt(jt,A0(pt,yt+J.bottomHeight,_t),A0(pt,yt+J.topHeight,_t),J.radius,J.radius,10),qt(jt,A0(pt,yt+J.topHeight-.1,_t),A0(pt,yt+J.topHeight+.02,_t),J.radius*1.15,J.radius*1.55,10);for(const kt of[.14,.52,.88]){const At=yt+it(J.bottomHeight,J.topHeight,kt);qt(jt,A0(pt,At-.015,_t),A0(pt,At+.015,_t),J.radius*1.18,J.radius*1.18,10)}}for(let pt=0;pt<6;pt++){const _t=[it(V,$,pt/6)+t0*.015,it(U,H,pt/6)+mt*.015],yt=[it(V,$,(pt+1)/6)+t0*.015,it(U,H,(pt+1)/6)+mt*.015],kt=ft(_t[0],_t[1]),At=ft(yt[0],yt[1]);ce(l,_t,yt,.03,kt-.06,kt+.14,At-.06,At+.14,Math.min(kt,At))}{const J=[V+n0*.14,U+h0*.14],pt=[$+n0*.14,H+h0*.14];Pe(t,J,pt,.34,j+.06,j+.06,.14);const _t=Math.floor((wt-.6)/.22);for(let yt=0;yt<=_t;yt++){const kt=.04+.92*(yt/Math.max(1,_t)),At=it(V,$,kt),Xt=it(U,H,kt);qt(a,A0(At+n0*.24,j+.14,Xt+h0*.24),A0(At+n0*.95,j+.34,Xt+h0*.95),.085,.08,6)}}{const J=it(V,$,.56)+n0*1.15,pt=it(U,H,.56)+h0*1.15,_t=j-.05,yt=j+1.08;bt(t,J,pt,Tt,Rt,1.18,.64,_t,yt,E),bt(n,J,pt,Tt,Rt,.9,.36,_t,yt-.08,E),bt(t,J,pt,Tt,Rt,1.24,.7,yt-.08,yt+.04,E);const kt=yt+.04,At=kt+.36,Xt=.44,Ft=.52;bt(h,J,pt,Tt,Rt,Xt*.62,Ft*.78,kt,kt+.22);const a0=6;for(let s0=0;s0<a0;s0++){const Ot=s0/a0,o0=(s0+1)/a0,x0=(Ot+o0)*.5,b0=Xt*(1-x0*.85),U0=it(kt,At,Ot),T0=it(kt,At,o0)+.015;for(const e0 of[-1,1]){const u0=e0*(b0*.5);bt(a,J+Tt*u0,pt+Rt*u0,Tt,Rt,.075,Ft,U0,T0)}}qt(a,A0(J-n0*(Ft*.52),At+.02,pt-h0*(Ft*.52)),A0(J+n0*(Ft*.52),At+.02,pt+h0*(Ft*.52)),.055,.055,6)}{const J=ae(136.15,-1.9),pt=ae(139.55,-1.9),_t=ae(136.15,-4.1),yt=ae(139.55,-4.1),kt=.44,At=ft(J[0],J[1]),Xt=ft(pt[0],pt[1]),Ft=ft(_t[0],_t[1]);ce(t,J,pt,.28,At-.35,At+kt,Xt-.35,Xt+kt,Math.min(At,Xt)),Pe(t,J,pt,.34,At+kt,Xt+kt,.055),Ke(n,J,pt,.28,At-.35,At+kt,Xt-.35,Xt+kt),ce(t,J,_t,.28,At-.35,At+kt,Ft-.35,Ft+kt,Math.min(At,Ft)),Pe(t,J,_t,.34,At+kt,Ft+kt,.055),Ke(n,J,_t,.28,At-.35,At+kt,Ft-.35,Ft+kt);const a0=Math.min(At,Xt,Ft)+kt-.04;yo(f,f,[J,pt,yt,_t],a0-.35,a0);const[s0,Ot]=Ds.junctionLantern.at,o0=ft(s0,Ot);bt(t,s0,Ot,Tt,Rt,.54,.54,o0-.3,o0+kt+.02,o0),bt(i,s0,Ot,Tt,Rt,.28,.28,o0+kt+.01,o0+kt+.06);for(const x0 of[-.1,.1])for(const b0 of[-.1,.1]){const U0=s0+Tt*x0-Rt*b0,T0=Ot+Rt*x0+Tt*b0;qt(m,A0(U0,o0+kt+.05,T0),A0(U0,o0+kt+.085,T0),.013,.013,6)}}}}}{const x=[-62.95,53.61],g=[-49.77,45.71],v=g[0]-x[0],k=g[1]-x[1],z=Math.hypot(v,k),M=v/z,u=k/z,y=u,S=-M,P=it(x[0],g[0],.72),T=it(x[1],g[1],.72),E=ft(P,T),_=2.6,I=.55,G=E+2.05,q=.98;for(const mt of[-1,1]){const n0=P+M*(mt*(q+.24))+y*(I*.5),h0=T+u*(mt*(q+.24))+S*(I*.5);bt(t,n0,h0,M,u,.48,I,E-.3,E+3.2,E)}const R=10;for(let mt=0;mt<R;mt++){const n0=it(-q,q,mt/R),h0=it(-q,q,(mt+1)/R),jt=(n0+h0)*.5,Mt=G+Math.sqrt(Math.max(0,q*q-jt*jt));bt(t,P+M*jt+y*(I*.5),T+u*jt+S*(I*.5),M,u,h0-n0+.02,I,Mt,E+3.2,E)}bt(t,P+y*(I*.52),T+S*(I*.52),M,u,_+.14,I+.1,E+3.18,E+3.3,E),bt(c,P+y*.06,T+S*.06,M,u,1.72,.05,E+.04,E+2.38),bt(d,P+y*.09,T+S*.09,M,u,.07,.06,E+.04,E+2.38),bt(d,P+y*.09,T+S*.09,M,u,1.8,.06,E+2.36,E+2.44);for(const mt of[-1,1])bt(d,P+M*(mt*.88)+y*.09,T+u*(mt*.88)+S*.09,M,u,.07,.06,E+.04,E+2.38);const D=it(x[0],g[0],.48),j=it(x[1],g[1],.48),W=ft(D,j);ls(e,o,"oficinas-board",D,j,y,S,W+2.15,1.35,.92,.032,e.base.timberDark,.035);for(const[mt,n0,h0,jt]of[[.34,1.35,.05,2.22],[.18,1.15,.95,2.15]]){const Mt=it(x[0],g[0],mt),d0=it(x[1],g[1],mt),Kt=ft(Mt,d0);bt(c,Mt+y*.03,d0+S*.03,M,u,n0-.14,.04,Kt+h0+.06,Kt+jt-.06),bt(d,Mt+y*.05,d0+S*.05,M,u,n0,.06,Kt+jt-.08,Kt+jt),bt(d,Mt+y*.05,d0+S*.05,M,u,n0,.06,Kt+h0,Kt+h0+.08);for(const Lt of[-1,1])bt(d,Mt+M*(Lt*(n0*.5-.04))+y*.05,d0+u*(Lt*(n0*.5-.04))+S*.05,M,u,.08,.06,Kt+h0,Kt+jt);bt(t,Mt+y*.16,d0+S*.16,M,u,n0+.36,.26,Kt+jt+.04,Kt+jt+.16,Kt)}const C=[-49.37,46.04],B=[-45.29,43.53],O=B[0]-C[0],F=B[1]-C[1],V=Math.hypot(O,F),U=O/V,$=F/V,H=$,at=-U,rt=it(C[0],B[0],.5),wt=it(C[1],B[1],.5),Tt=ft(rt,wt);bt(c,rt+H*.04,wt+at*.04,U,$,1.45,.05,Tt+.05,Tt+2.25),bt(d,rt+H*.06,wt+at*.06,U,$,1.55,.06,Tt+2.22,Tt+2.3),bt(d,rt+H*.06,wt+at*.06,U,$,.07,.06,Tt+.05,Tt+2.25),ls(e,o,"comunidad",rt,wt,H,at,Tt+2.86,2.45,.56,.03,e.base.timberDark,.02);const Rt=-47.6,t0=35.8;L3(e,o,Rt,t0,-.45,-.89,ft(Rt,t0)+.04)}{const x=Tn.frame.origin,g=Tn.frame.toward,v=N0(x,[g[0]-x[0],g[1]-x[1]]),k=(_,I)=>ot(v,_,-I),z=v.ax,M=v.az,u=.62,y=1.05,S=Tn.wall.thickness,P=Tn.wall.pierWidth,T=(_,I)=>{const[G,q]=k(_,I),R=ft(G,q);bt(n,G,q,z,M,P,P,R-.28,R+y,R),bt(n,G,q,z,M,P+.06,P+.06,R+y,R+y+.05)},E=(_,I,G,q,R,D)=>{const j=k(_,I),W=k(G,q);if(Math.hypot(W[0]-j[0],W[1]-j[1])<.15)return;const C=ft(j[0],j[1]),B=ft(W[0],W[1]);ce(n,j,W,D,C-.28,C+R,B-.28,B+R,Math.min(C,B)),Pe(n,j,W,D+.05,C+R,B+R,.05)};for(const _ of Tn.patios){const I=_.kind==="verge",G=I?Tn.wall.vergeHeight:u,q=I?Tn.wall.vergeThickness:S,R="gate"in _&&Array.isArray(_.gate)?_.gate:null;if(R){const[D,j]=R;D-_.s0>.35&&E(_.s0,_.oFront,D-P*.4,_.oFront,G,q),_.s1-j>.35&&E(j+P*.4,_.oFront,_.s1,_.oFront,G,q),T(D,_.oFront),T(j,_.oFront);const W=k(D+P*.45,_.oFront),C=k(j-P*.45,_.oFront),B=Math.min(ft(W[0],W[1]),ft(C[0],C[1]));if(Math.hypot(C[0]-W[0],C[1]-W[1])>.3){ce(d,W,C,.045,B+.22,B+.29),ce(d,W,C,.045,B+.78,B+.85);const F=7;for(let V=0;V<F;V++){const U=(V+.5)/F,$=it(W[0],C[0],U),H=it(W[1],C[1],U);bt(p,$,H,z,M,.065,.032,B+.06,B+.96)}}}else E(_.s0,_.oFront,_.s1,_.oFront,G,q);if(I||(T(_.s0,_.oFront),T(_.s1,_.oFront)),_.northWall&&E(_.s0,_.oFront,_.s0,_.oBack,u+.25,S),_.southWall&&E(_.s1,_.oFront,_.s1,_.oBack,u+.25,S),_.bench&&R){const D=R[0]>(_.s0+_.s1)*.5?_.s0+1.35:_.s1-1.35,[j,W]=k(D,_.oFront-.55),C=ft(j,W);bt(n,j,W,z,M,1.15,.42,C-.22,C+.46,C),bt(w,j,W,z,M,1.18,.44,C+.46,C+.5)}}}}function Z3(e,o){const t=o(j3());B3(e,o,t),N3(e,o),V3(e,o,t),U3(e,o,t),H3(e,o,t),O3(e,o,t),$3(e,o,t),Y3(e,o,t),X3(e,o,t)}const Y2=()=>P0({key:"e1-clay",surface:p2+`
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
}`});function Un(e,o,t,n,s){(t[2]-o[2])*(s[0]-o[0])-(t[0]-o[0])*(s[2]-o[2])>=0?e.quad(o,t,n,s):e.quad(o,s,n,t)}function nr(e,o,t,n,s,a,r,l,c){(t[2]-o[2])*(s[0]-o[0])-(t[0]-o[0])*(s[2]-o[2])>=0?e.quadUV(o,t,n,s,a,r,l,c):e.quadUV(o,s,n,t,a,c,l,r)}function Ts(e,o,t,n,s,a,r,l,c,d){const p=ya(o,t,s);p[0]*d[0]+p[1]*d[1]+p[2]*d[2]>=0?e.quadUV(o,t,n,s,a,r,l,c):e.quadUV(o,s,n,t,a,c,l,r)}function Ge(e,o,t,n){const[s,a,r,l]=o,d=(a[2]-s[2])*(l[0]-s[0])-(a[0]-s[0])*(l[2]-s[2])>=0?[s,a,r,l]:[s,l,r,a],p=Math.min(d[0][1],d[1][1],d[2][1],d[3][1]),w=n!==void 0?Math.min(n,p-.02):void 0;vo(e,d,Math.max(.02,t),w)}function yc(e,o,t,n,s,a,r){const l=(t[2]-o[2])*(n[0]-o[0])-(t[0]-o[0])*(n[2]-o[2]);if(Math.abs(l)<1e-8)return;const[c,d,p,w,h,i]=l>0?[o,t,n,s,a,r]:[o,n,t,s,r,a],m=ya(c,d,p),f=e.vertex(c,m,w[0],w[1]),b=e.vertex(d,m,h[0],h[1]),x=e.vertex(p,m,i[0],i[1]);e.tri(f,b,x)}function P1(e,o,t,n){if(e.length<3)return[];const s=[],a=r=>n?r[o]>=t-1e-9:r[o]<=t+1e-9;for(let r=0;r<e.length;r++){const l=e[r],c=e[(r+e.length-1)%e.length],d=a(l),p=a(c);if(d!==p){const w=l[o]-c[o],h=Math.abs(w)>1e-12?(t-c[o])/w:0,i=o===0?1:0,m=[0,0];m[o]=t,m[i]=c[i]+h*(l[i]-c[i]),s.push(m)}d&&s.push(l)}return s}function ao(e,o,t,n,s=[],a=(r,l)=>[r,l]){const r=f=>f.length>1&&f[0][0]===f[f.length-1][0]&&f[0][1]===f[f.length-1][1]?f.slice(0,-1):[...f],l=r(o);if(l.length<3)return;const c=s.map(r).filter(f=>f.length>=3),d=[...l,...c.flat()],p=us.triangulateShape(l.map(([f,b])=>new De(f,b)),c.map(f=>f.map(([b,x])=>new De(b,x)))),[w,h]=Wc(l),i=Math.floor(w/t)*t,m=Math.floor(h/t)*t;for(const[f,b,x]of p){const g=[d[f],d[b],d[x]],v=Math.min(g[0][0],g[1][0],g[2][0]),k=Math.max(g[0][0],g[1][0],g[2][0]),z=Math.min(g[0][1],g[1][1],g[2][1]),M=Math.max(g[0][1],g[1][1],g[2][1]),u=Math.floor((v-i)/t),y=Math.floor((k-i)/t),S=Math.floor((z-m)/t),P=Math.floor((M-m)/t);for(let T=u;T<=y;T++){const E=i+T*t,_=E+t;let I=P1(g,0,E,!0);if(I=P1(I,0,_,!1),!(I.length<3))for(let G=S;G<=P;G++){const q=m+G*t,R=q+t;let D=P1(I,1,q,!0);if(D=P1(D,1,R,!1),D.length<3)continue;const j=[D[0][0],n(D[0][0],D[0][1]),D[0][1]],W=a(D[0][0],D[0][1]);for(let C=1;C+1<D.length;C++){const B=D[C],O=D[C+1],F=[B[0],n(B[0],B[1]),B[1]],V=[O[0],n(O[0],O[1]),O[1]];yc(e,j,F,V,W,a(B[0],B[1]),a(O[0],O[1]))}}}}}function ro(e,o,t,n,s,a,r,l,c,d){const p=Math.max(1,Math.ceil(Math.abs(n-t)/r)),w=Math.max(1,Math.ceil(Math.abs(a-s)/l));for(let h=0;h<p;h++){const i=it(t,n,h/p),m=it(t,n,(h+1)/p);for(let f=0;f<w;f++){const b=it(s,a,f/w),x=it(s,a,(f+1)/w),[g,v]=ot(o,i,b),[k,z]=ot(o,i,x),[M,u]=ot(o,m,x),[y,S]=ot(o,m,b),P=[g,c(g,v),v],T=[k,c(k,z),z],E=[M,c(M,u),u],_=[y,c(y,S),S],I=d?d(i,b,g,v):[i,b],G=d?d(i,x,k,z):[i,x],q=d?d(m,x,M,u):[m,x],R=d?d(m,b,y,S):[m,b];nr(e,P,T,E,_,I,G,q,R)}}}function l1(e,o,t=!1){const n=[],s=t?e.length:e.length-1;let a=0;for(let r=0;r<s;r++){const l=e[r],c=e[(r+1)%e.length],d=Math.hypot(c[0]-l[0],c[1]-l[1]);if(d<1e-5)continue;const p=Math.max(1,Math.ceil(d/o));for(let w=0;w<p;w++){const h=w/p;n.push({p:[it(l[0],c[0],h),it(l[1],c[1],h)],s:a+d*h})}a+=d}return!t&&e.length>0&&n.push({p:e[e.length-1],s:a}),n}function wr(e,o){const t=e.length,n=[];for(let s=0;s<t;s++){const a=e[o?(s-1+t)%t:Math.max(0,s-1)],r=e[s],l=e[o?(s+1)%t:Math.min(t-1,s+1)];let c=r[0]-a[0],d=r[1]-a[1];const p=Math.hypot(c,d);p>1e-6&&(c/=p,d/=p);let w=l[0]-r[0],h=l[1]-r[1];const i=Math.hypot(w,h);i>1e-6&&(w/=i,h/=i);let m=p>1e-6&&i>1e-6?c+w:i>1e-6?w:c,f=p>1e-6&&i>1e-6?d+h:i>1e-6?h:d;const b=Math.hypot(m,f)||1;m/=b,f/=b;const x=-f,g=m;let v=1;if(p>1e-6&&i>1e-6){const k=-d,z=c,M=x*k+g*z;v=M>.35?Ve(1/M,1,1.4):1.4}n.push({nx:x,nz:g,scale:v})}return n}function Ei(e,o,t,n,s,a,r,l=0,c){const d=l1(o,s,!1);if(d.length<2)return;const p=wr(d.map(i=>i.p),!1),w=[];for(let i=0;i<=a;i++)w.push(it(-t,n,i/a));const h=d.map((i,m)=>{const f=p[m];return w.map(b=>{const x=i.p[0]+f.nx*b*f.scale,g=i.p[1]+f.nz*b*f.scale;return[x,r(x,g),g]})});for(let i=0;i+1<h.length;i++){const m=d[i].s,f=d[i+1].s;for(let b=0;b<a;b++){const x=w[b],g=w[b+1];nr(e,h[i][b],h[i][b+1],h[i+1][b+1],h[i+1][b],[m,x],[m,g],[f,g],[f,x])}if(l>0){const b=c??e,x=h[i][0],g=h[i+1][0],v=p[i],k=[-v.nx,0,-v.nz];Ts(b,[x[0],x[1]-l,x[2]],[g[0],g[1]-l,g[2]],g,x,[m,0],[f,0],[f,l],[m,l],k);const z=h[i][a],M=h[i+1][a],u=[v.nx,0,v.nz];Ts(b,[z[0],z[1]-l,z[2]],[M[0],M[1]-l,M[2]],M,z,[m,0],[f,0],[f,l],[m,l],u)}}}function X2(e,o){const t=o.length;if(t<3)return;const n=o.map(({left:s,right:a,base:r,top:l})=>{const c=Math.max(l,r+.04);return[[s[0],r,s[1]],[s[0],c,s[1]],[a[0],c,a[1]],[a[0],r,a[1]]]});for(let s=0;s<t;s++){const a=n[s],r=n[(s+1)%t];for(let l=0;l<4;l++){const c=(l+1)%4;e.quad(a[l],a[c],r[c],r[l])}}}function Vo(e,o,t,n,s,a,r,l=.85){const c=l1(o,l,r);if(c.length<(r?3:2))return;const d=c.map(i=>i.p),p=wr(d,r),w=t*.5,h=d.map((i,m)=>{const f=p[m],b=f.nx*w*f.scale,x=f.nz*w*f.scale,g=[i[0]-b,i[1]-x],v=[i[0]+b,i[1]+x],k=a(g[0],g[1]),z=a(v[0],v[1]),M=Math.min(k,z)-s,u=Math.max(Math.max(k,z)+n,M+.04);return{left:g,right:v,base:M,top:u}});r?X2(e,h):Bs(e,h)}function Di(e,o,t,n,s,a){for(let r=0;r<a;r++){const l=r/a*Math.PI*2,c=(r+1)/a*Math.PI*2,d=Math.cos(l),p=Math.sin(l),w=Math.cos(c),h=Math.sin(c);for(let i=0;i+1<s.length;i++){const[m,f]=s[i],[b,x]=s[i+1];if(Math.hypot(b-m,x-f)<1e-5)continue;const g=[o+m*d,t+f,n+m*p],v=[o+b*d,t+x,n+b*p],k=[o+b*w,t+x,n+b*h],z=[o+m*w,t+f,n+m*h];if(m<1e-5&&b>1e-5){const M=ya(g,k,v),u=e.vertex(g,M,0,f),y=e.vertex(k,M,c*b,x),S=e.vertex(v,M,l*b,x);e.tri(u,y,S)}else if(b<1e-5&&m>1e-5){const M=ya(g,v,z),u=e.vertex(g,M,l*m,f),y=e.vertex(v,M,0,x),S=e.vertex(z,M,c*m,f);e.tri(u,y,S)}else e.quadUV(g,v,k,z,[l*m,f],[l*b,x],[c*b,x],[c*m,f])}}}function qi(e,o,t,n,s,a){const r=[0,1,0],l=e.vertex([o,t,n],r,o,n),c=e.vertexCount;for(let d=0;d<a;d++){const p=d/a*Math.PI*2,w=o+Math.cos(p)*s,h=n+Math.sin(p)*s;e.vertex([w,t,h],r,w,h)}for(let d=0;d<a;d++){const p=(d+1)%a;e.tri(l,c+p,c+d)}}function ho(e){const o=r2.surfaces.find(t=>t.id===e);if(!o)throw new Error("Missing surface in ground_plan_picasso.json: "+e);return o.outline}function Vr(e,o){const t=go(e)<0,n=wr(e,!0),s=t?-1:1;return e.map((a,r)=>[a[0]+n[r].nx*o*s*n[r].scale,a[1]+n[r].nz*o*s*n[r].scale])}function rn(e,o,t,n,s){const a=o.length>1&&o[0][0]===o[o.length-1][0]&&o[0][1]===o[o.length-1][1]?o.slice(0,-1):o;if(a.length<3)return;const r=go(a)<0,l=l1(a,t,!0),c=l.length;for(let d=0;d<c;d++){const p=l[d].p,w=l[(d+1)%c].p,h=w[0]-p[0],i=w[1]-p[1],m=Math.hypot(h,i);if(m<1e-5)continue;const f=r?1:-1,b=[-i/m*f,0,h/m*f],x=n(p[0],p[1]),g=n(w[0],w[1]),v=l[d].s,k=d+1<c?l[d+1].s:v+m;Ts(e,[p[0],x-s,p[1]],[w[0],g-s,w[1]],[w[0],g,w[1]],[p[0],x,p[1]],[v,0],[k,0],[k,s],[v,s],b)}}function K3(e,o,t){if(be(e,o,t))return 0;let n=1/0;const s=t.length;for(let a=0;a<s;a++){const r=t[a],l=t[(a+1)%s];n=Math.min(n,ds(e,o,r[0],r[1],l[0],l[1]))}return n}function J3(e){const[o,t]=Rn(e,0),n=fs.cx,s=fs.cz;for(let a=0;a+1<rs.length;a++){const[r,l]=rs[a],[c,d]=rs[a+1],p=c-r,w=d-l,h=n*w-s*p;if(Math.abs(h)<1e-9)continue;const i=((r-o)*w-(l-t)*p)/h,m=((r-o)*s-(l-t)*n)/h;if(m>=-1e-4&&m<=1+1e-4)return i}return 8}function Q3(e,o,t){const n=Y2(),s=a1.every(([a,r])=>Number.isFinite(a)&&Number.isFinite(r))?a1:En.centreRowPalms.items.map(a=>a.at);{const a=o(n),r=o(e.base.junctionStone),l=o(e.base.ironBlack),c=o(e.concrete),d=o(e.base.lawn),p=v=>v<=134.58?-.95:v<=135.8?it(-.95,-2.18,_n(134.58,135.8,v)):v<=140.1?-2.18:it(-2.18,-2.02,_n(140.1,140.5,v)),w=v=>v<=134?.95:v<=135.8?it(.95,2.02,_n(134,135.8,v)):v<=140.1?2.02:it(2.02,1.9,_n(140.1,140.5,v)),h=v=>it(0,.006,_n(123,124.2,v)),i=(v,k,z=0)=>{const[M,u]=ae(v,k);return[M,ft(M,u)+z,u]},m=[],f=(v,k,z)=>{const M=Math.max(1,Math.ceil((k-v)/z));for(let u=0;u<M;u++)m.push(it(v,k,u/M))};f(123,134,.5),f(134,134.58,.3),f(134.58,135.8,.3),f(135.8,140.1,.45),f(140.1,140.5,.25),m.push(140.5);for(let v=0;v+1<m.length;v++){const k=m[v],z=m[v+1],M=p(k),u=w(k),y=p(z),S=w(z),P=h(k),T=h(z),E=[M,M*.5,0,u*.5,u],_=[y,y*.5,0,S*.5,S];for(let D=0;D<4;D++)Un(a,i(k,E[D],P),i(k,E[D+1],P),i(z,_[D+1],T),i(z,_[D],T));const I=i(k,M,P),G=i(z,y,T),q=i(k,u,P),R=i(z,S,T);a.quad([G[0],G[1]-.45,G[2]],[I[0],I[1]-.45,I[2]],I,G),a.quad([q[0],q[1]-.45,q[2]],[R[0],R[1]-.45,R[2]],R,q)}{const k=h(140.5),z=i(140.5,p(140.5),k),M=i(140.5,w(140.5),k);a.quad([M[0],M[1]-.45,M[2]],[z[0],z[1]-.45,z[2]],z,M)}const b=[{s0:134.02,s1:134.28,o0:-.95,o1:.95,segs:2},{s0:135.7,s1:136,o0:-2,o1:1.8,segs:4},{s0:134.32,s1:134.58,o0:-11.45,o1:-.75,segs:12}];for(const v of b)for(let k=0;k<v.segs;k++){const z=it(v.o0,v.o1,k/v.segs),M=it(v.o0,v.o1,(k+1)/v.segs);Ge(r,[i(v.s0,z,.011),i(v.s0,M,.011),i(v.s1,M,.011),i(v.s1,z,.011)],.04)}const x=[{s:135.25,o:.28,ls:.65,lo:.42,kind:"iron"},{s:135.25,o:-.35,ls:.56,lo:.34,kind:"concrete"},{s:132.4,o:-.15,ls:.38,lo:.38,kind:"iron"}];for(const v of x){const k=v.ls*.5,z=v.lo*.5;Ge(l,[i(v.s-k,v.o-z,.012),i(v.s-k,v.o+z,.012),i(v.s+k,v.o+z,.012),i(v.s+k,v.o-z,.012)],.03);const M=k-.035,u=z-.035,y=v.kind==="concrete"?c:l,S=v.kind==="concrete"?.015:.014;Ge(y,[i(v.s-M,v.o-u,S),i(v.s-M,v.o+u,S),i(v.s+M,v.o+u,S),i(v.s+M,v.o-u,S)],.025)}const g=(v,k,z,M,u,y)=>{for(let S=0;S<u;S++){const P=it(v,k,S/u),T=it(v,k,(S+1)/u);for(let E=0;E<y;E++){const _=it(z,M,E/y),I=it(z,M,(E+1)/y);Un(d,i(P,_,.004),i(P,I,.004),i(T,I,.004),i(T,_,.004))}}};g(123,125.95,-4.85,-.95,4,4),g(125.95,134.58,-11.45,-.95,10,10)}{const a=o(n),r=o(e.base.painted),l=o(e.base.junctionStone),c=o(e.base.lawn),d=o(e.plaster);Ei(a,rs,.95,.95,1,2,(g,v)=>ft(g,v)+.003,.45,d);for(const g of Ql.flights){if(g.id==="picasso-path-cervantes-steps")continue;const v=g.foot,k=g.toward,z=N0(v,[k[0]-v[0],k[1]-v[1]]),M=0,u=g.risers,[y,S]=ot(z,M,0),[P,T]=ot(z,g.end,0),E=ft(y,S),_=ft(P,T),I=Math.max(.05,_-E),G=Math.min(E,_)-.25,q=-.95,R=g.across[1],D=(F,V,U)=>{const[$,H]=ot(z,F,V);return[$,U,H]};if(u[0]>M+.02){const F=E+.006;Ge(a,[D(M,q,F),D(M,R,F),D(u[0],R,F),D(u[0],q,F)],.032,F-.032),Ge(r,[D(M,q,F-.032),D(M,R,F-.032),D(u[0],R,F-.032),D(u[0],q,F-.032)],.1,G)}u.forEach((F,V)=>{const U=V+1<u.length?u[V+1]:g.end,[$,H]=ot(z,U,(q+R)*.5),at=E+I*(V+1)/u.length+.008,rt=V+1===u.length?_+.008:Math.max(at,ft($,H)+.008),wt=rt-.032;Ge(r,[D(F,q,wt),D(F,R,wt),D(U,R,wt),D(U,q,wt)],.1,G);const Tt=Math.min(F+.085,U);Ge(l,[D(F,q,rt),D(F,R,rt),D(Tt,R,rt),D(Tt,q,rt)],.032,wt),U>Tt+.005&&Ge(a,[D(Tt,q,rt),D(Tt,R,rt),D(U,R,rt),D(U,q,rt)],.032,wt)});const j=R,W=.95,C=8,B=Math.max(.1,g.end-M),O=F=>{const V=Ve((F-M)/B,0,1),[U,$]=ot(z,F,(j+W)*.5),H=it(E,_,V);return V<=.001||V>=.999?H+.006:Math.max(H,ft(U,$))+.008};for(let F=0;F<C;F++){const V=it(M,g.end,F/C),U=it(M,g.end,(F+1)/C),$=O(V),H=O(U);Ge(a,[D(V,j,$),D(V,W,$),D(U,W,H),D(U,j,H)],.038),Ge(r,[D(V,j,$-.038),D(V,W,$-.038),D(U,W,H-.038),D(U,j,H-.038)],.1,G)}}const{offset:p,thickness:w,coping:h,below:i}=Va.wall,m=Va.lawnBelowPath;for(const[g,v]of Va.spans){const k=Math.max(2,Math.ceil((v-g)/1)),z=Array.from({length:k+1},(M,u)=>{const y=it(g,v,u/k),S=J3(y),P=Rn(y,S),T=Rn(y,p),E=Rn(y,p+w),_=Rn(y,Math.max(p+w+.3,S-.95)),I=ft(P[0],P[1])-m,G=ft(T[0],T[1]),q=Math.min(G,I)-i,R=Math.max(I,G+.08)+h;return{outer:T,inner:E,edge:_,lawnY:I,footY:q,wallTopY:R}});Bs(d,z.map(M=>({left:M.outer,right:M.inner,base:M.footY,top:M.wallTopY})));for(let M=0;M+1<z.length;M++){const u=z[M],y=z[M+1],S=[(u.inner[0]+u.edge[0])*.5,(u.inner[1]+u.edge[1])*.5],P=[(y.inner[0]+y.edge[0])*.5,(y.inner[1]+y.edge[1])*.5];Un(c,[u.inner[0],u.lawnY,u.inner[1]],[S[0],u.lawnY,S[1]],[P[0],y.lawnY,P[1]],[y.inner[0],y.lawnY,y.inner[1]]),Un(c,[S[0],u.lawnY,S[1]],[u.edge[0],u.lawnY,u.edge[1]],[y.edge[0],y.lawnY,y.edge[1]],[P[0],y.lawnY,P[1]])}for(const M of[z[0],z[z.length-1]]){const u=l1([M.inner,M.edge],1,!1).map(S=>S.p),y=wr(u,!1);Bs(d,u.map((S,P)=>{const T=y[P].nx*.09,E=y[P].nz*.09,_=Math.min(ft(S[0],S[1]),M.lawnY)-i;return{left:[S[0]-T,S[1]-E],right:[S[0]+T,S[1]+E],base:_,top:Math.max(M.lawnY+h,_+.08)}}))}}const f=ho("picasso-west-lawn-strip");ao(c,f,1.5,(g,v)=>ft(g,v)+.04),Vo(d,f,.12,.06,.45,ft,!0,1);const b=ho("picasso-west-brick-path"),x=o(e.base.terracotta);ao(x,b,1.5,(g,v)=>ft(g,v)+.012),rn(x,b,1.5,(g,v)=>ft(g,v)+.012,.45);{const g=[b[1],b[2],b[3]],v=o(e.concrete),k=o(e.base.pot);Vo(v,g,.18,.018,.22,ft,!1,.8);const z=.09,M=.11,u=.094;for(let y=0;y+1<g.length;y++){const S=g[y],P=g[y+1],T=Math.hypot(P[0]-S[0],P[1]-S[1]);if(T<.05)continue;const E=N0(S,[P[0]-S[0],P[1]-S[1]]),_=Math.max(1,Math.floor(T/M));for(let I=0;I<_;I++){const G=(I+.5)*(T/_)-u*.5,q=G+u,R=(D,j)=>{const[W,C]=ot(E,D,j);return[W,ft(W,C)+.03,C]};Ge(k,[R(G,-z),R(G,z),R(q,z),R(q,-z)],.06)}}}}{const a=o(e.asphalt),r=o(e.asphaltStripe),l=o(e.disabledBlue),c=o(e.concrete),d=o(e.plaster),p=o(e.base.soil),w=o(e.base.lawn),h=o(e.base.terracotta);ao(a,pa,2,(T,E)=>ft(T,E)),rn(a,pa,2,(T,E)=>ft(T,E),.45),ao(a,ma,2,(T,E)=>ft(T,E)-.002),rn(a,ma,2,(T,E)=>ft(T,E)-.002,.45);const i=(T,E)=>ft(T,E)+.016,m=.11;for(const[T,E]of[[2,74],[79,97.5]]){ro(r,fs,T,E,2.95-m*.5,2.95+m*.5,1.2,.2,i);const _=Math.round((E-T)/2.5);for(let I=0;I<=_;I++){const G=I===_?E:T+I*2.5;ro(r,fs,G-m*.5,G+m*.5,2.95-4.8,2.95,.2,1.2,i)}}const[f,b]=Mo.centreRow.points,x=Math.hypot(b[0]-f[0],b[1]-f[1]),g=N0(f,[b[0]-f[0],b[1]-f[1]]),v=s.map(([T,E])=>w0(g,T,E)[0]),k=(T,E)=>v.some(_=>Math.abs(T-_)<E),z=Math.ceil(x/1);for(let T=0;T<z;T++){const E=it(0,x,T/z),_=it(0,x,(T+1)/z);k((E+_)*.5,.65)||ro(r,g,E,_,-.06,.06,1,.2,i)}const M=Math.floor(x/2.5);for(let T=0;T<=M;T++){const E=Math.min(x,T*2.5);k(E,.85)||(ro(r,g,E-m*.5,E+m*.5,-4.8,0,.2,1.2,i),ro(r,g,E-m*.5,E+m*.5,0,4.8,.2,1.2,i))}const[u,y]=Mo.southRow.points,S=N0(u,[y[0]-u[0],y[1]-u[1]]),P=[0,3.2,6.4,8.9,11.4,14];ro(r,S,0,14,2.2-m*.5,2.2+m*.5,1,.2,i);for(const T of P)ro(r,S,T-m*.5,T+m*.5,-2.5,2.2,.2,1.2,i);for(const[T,E]of[[0,3.2],[3.2,6.4]]){const _=(T+E)*.5,I=-.25,G=.68;ro(l,S,_-G,_+G,I-G,I+G,G,G,i);const q=(W,C)=>ft(W,C)+.02,R=.09;ro(r,S,_-G-R,_+G+R,I-G-R,I-G,G,.1,q),ro(r,S,_-G-R,_+G+R,I+G,I+G+R,G,.1,q),ro(r,S,_-G-R,_-G,I-G,I+G,.1,G,q),ro(r,S,_+G,_+G+R,I-G,I+G,.1,G,q);const D=(W,C)=>{const[B,O]=ot(S,_-W,I+C);return[B,q(B,O),O]},j=(W,C,B,O)=>{Un(r,D(W,B),D(C,B),D(C,O),D(W,O))};{const F=D(-.1,.34);for(let V=0;V<8;V++){const U=V/8*Math.PI*2,$=(V+1)/8*Math.PI*2,H=D(-.1+Math.cos(U)*.075,.34+Math.sin(U)*.075),at=D(-.1+Math.cos($)*.075,.34+Math.sin($)*.075);yc(r,F,H,at,[F[0],F[2]],[H[0],H[2]],[at[0],at[2]])}}j(-.14,-.055,-.04,.23),j(-.08,.16,.07,.145),j(-.14,.21,-.06,.02),Un(r,D(.14,-.02),D(.22,-.02),D(.34,-.34),D(.26,-.34)),j(.26,.4,-.34,-.265);{const F=115*Math.PI/180,V=348*Math.PI/180,U=12;for(let $=0;$<U;$++){const H=it(F,V,$/U),at=it(F,V,($+1)/U),rt=Math.cos(H),wt=Math.sin(H),Tt=Math.cos(at),Rt=Math.sin(at);Un(r,D(-.1+rt*.14,-.17+wt*.14),D(-.1+rt*.22,-.17+wt*.22),D(-.1+Tt*.22,-.17+Rt*.22),D(-.1+Tt*.14,-.17+Rt*.14))}}}{const G=B=>-.32*Math.sin(Ve((B-1.5)/7,0,1)*Math.PI),q=B=>{const[O,F]=ot(S,B,1.95),V=ft(O,F)+.008,U=2.38+G(B),$=Math.max(U+.92,3.28),[H,at]=ot(S,B,U),[rt,wt]=ot(S,B,$),Tt=Math.max(ft(H,at)+.28,ft(rt,wt)+.16);return{yFoot:V,yTop:Tt}},R=q(2.452),D=q(3.948),j=Math.min(R.yFoot,D.yFoot)-.14,W=(B,O,F,V)=>{const[U,$]=ot(S,B,O);return[U,it(V.yFoot,V.yTop,F),$]},C=4;for(let B=0;B<C;B++){const O=B/C,F=(B+1)/C,V=it(1.95,3.25,O),U=it(1.95,3.25,F);Ge(c,[W(2.452,V,O,R),W(2.452,U,F,R),W(3.948,U,F,D),W(3.948,V,O,D)],.14,j)}}{const[T,E]=Ye.binYard.front,_=N0(T,[E[0]-T[0],E[1]-T[1]]);ro(r,_,5.2,7.3,-2.35,-2.25,1,.1,i),ro(r,_,7.25,7.35,-2.75,-1.9,.1,.5,i)}{const E=w2,I=E-.24,[G,q]=X1,R=Array.from({length:36},(C,B)=>{const O=B/36*Math.PI*2,F=Math.cos(O),V=Math.sin(O),U=[G+F*E,q+V*E],$=[G+F*I,q+V*I],H=ft(U[0],U[1]),at=ft($[0],$[1]);return{left:U,right:$,base:Math.min(H,at)-.12,top:Math.max(H,at)+.18}});X2(d,R);const D=3,j=(C,B)=>{const O=B/36*Math.PI*2,F=G+Math.cos(O)*C,V=q+Math.sin(O)*C;return[F,ft(F,V)+.14,V]},W=[G,ft(G,q)+.14,q];for(let C=0;C<36;C++){const B=(C+1)%36,O=(I+.02)/D,F=j(O,C),V=j(O,B);yc(p,W,V,F,[G,q],[V[0],V[2]],[F[0],F[2]]);for(let U=1;U<D;U++){const $=(I+.02)*U/D,H=(I+.02)*(U+1)/D;Un(p,j($,C),j(H,C),j(H,B),j($,B))}}}for(const[T,E]of s){const _={ox:T,oz:E,ax:g.ax,az:g.az,cx:g.cx,cz:g.cz},I=.44,G=[ot(_,-I,-I),ot(_,I,-I),ot(_,I,I),ot(_,-I,I)];Vo(d,G,.12,.16,.1,ft,!0,.5);const q=.4,R=ft(T,E)+.13,D=(j,W)=>{const[C,B]=ot(_,j,W);return[C,R,B]};Ge(p,[D(-q,-q),D(-q,q),D(q,q),D(q,-q)],.14)}{const T=ho("picasso-gatehouse-island"),E=ho("picasso-gatehouse-lawn");ao(h,T,1.5,(I,G)=>ft(I,G)+.15),Vo(d,T,.18,.165,.12,ft,!0,.8),ao(w,E,1.2,(I,G)=>ft(I,G)+.195),Vo(d,E,.14,.215,.08,ft,!0,.8);const _=ho("picasso-entry-planter");ao(p,_,1,(I,G)=>ft(I,G)+.22),Vo(d,_,.18,.25,.12,ft,!0,.7)}}{const a=o(e.azulejo),r=o(e.base.terracotta),l=o(e.plaster),c=o(e.base.soil),d=o(e.gravel),p=o(e.base.coping),w=o(e.base.poolTile),[h,i]=Mo.southRow.points,m=N0(h,[i[0]-h[0],i[1]-h[1]]),f=[-m.cx,0,-m.cz],b=-1.2,x=2.45,g=3.95,v=13.4,k=G=>{const q=Ve((G-1.5)/7,0,1);return-.32*Math.sin(q*Math.PI)},z=G=>{const q=2.38+k(G),R=q+.44,D=Math.max(R+.48,3.28),[j,W]=ot(m,G,q),[C,B]=ot(m,G,R),[O,F]=ot(m,G,D),V=ft(j,W),U=Math.max(V+.28,ft(O,F)+.16),$=(V+U)*.5;return{c1:q,c2:R,c3:D,x1:j,z1:W,x2:C,z2:B,x3:O,z3:F,y0:V,y1:$,y2:U}},M=[[b,x,8],[g,v,20]];for(const[G,q,R]of M){for(let D=0;D<R;D++){const j=it(G,q,D/R),W=it(G,q,(D+1)/R),C=z(j),B=z(W);Ts(a,[C.x1,C.y0-.02,C.z1],[B.x1,B.y0-.02,B.z1],[B.x1,B.y1-.025,B.z1],[C.x1,C.y1-.025,C.z1],[j,0],[W,0],[W,.154],[j,.154],f);const[O,F]=ot(m,j,C.c1-.02),[V,U]=ot(m,W,B.c1-.02);Ge(r,[[O,C.y1,F],[C.x2,C.y1,C.z2],[B.x2,B.y1,B.z2],[V,B.y1,U]],.032),Ts(a,[C.x2,C.y1,C.z2],[B.x2,B.y1,B.z2],[B.x2,B.y2-.025,B.z2],[C.x2,C.y2-.025,C.z2],[j,0],[W,0],[W,.154],[j,.154],f);const[$,H]=ot(m,j,C.c2-.02),[at,rt]=ot(m,W,B.c2-.02);Ge(r,[[$,C.y2,H],[C.x3,C.y2,C.z3],[B.x3,B.y2,B.z3],[at,B.y2,rt]],.035)}for(const[D,j]of[[G,G+.06],[q-.06,q]]){const W=z(D),C=z(j),B=Math.min(W.y0,C.y0)-.14,O=(F,V,U)=>{const[$,H]=ot(m,F,V);return[$,U,H]};Ge(l,[O(D,W.c1+.004,W.y1-.025),O(D,W.c2+.004,W.y1-.025),O(j,C.c2+.004,C.y1-.025),O(j,C.c1+.004,C.y1-.025)],.12,B),Ge(l,[O(D,W.c2+.004,W.y2-.025),O(D,W.c3,W.y2-.025),O(j,C.c3,C.y2-.025),O(j,C.c2+.004,C.y2-.025)],.14,B)}}const u=zo.parterre.corners,y=ho("picasso-formal-garden-courtyard"),[S]=w0(m,yn[0][0],yn[0][1]),[P]=w0(m,yn[1][0],yn[1][1]),T=[ot(m,S,3.25),ot(m,P,3.25),y[1],y[0],y[10],y[9],yn[3],yn[4]],E=(G,q)=>{const[R,D]=w0(m,G,q),j=ft(G,q);if(R>=b-.5&&R<=v+.5&&D<5.65){const W=z(Ve(R,b,v)),C=Math.max(.02,W.y2-ft(W.x3,W.z3));return j+it(C,.02,_n(3.25,5.65,D))}return j+.02};ao(r,T,1.8,E),rn(r,T,1.8,E,.45),ao(r,y,1.8,(G,q)=>ft(G,q)+.02,[u]),rn(r,y,1.8,(G,q)=>ft(G,q)+.02,.45);const _=[[-59.2,32],[-57.5,31.3],[-55.3,32.8],[-53.6,35],[-54.4,36.6],[-56.8,35.5],[-58.8,33.8]];Vo(l,_,.2,.24,.12,ft,!0,.7),ao(c,Vr(_,.08),1,(G,q)=>ft(G,q)+.18);const I=[[-51.4,34.4],[-49.5,32.2],[-46.8,30.6],[-45,31.5],[-46.2,33.4],[-48.6,34.8],[-50.8,35.6]];Vo(l,I,.2,.24,.12,ft,!0,.7),ao(c,Vr(I,.08),1,(G,q)=>ft(G,q)+.18),Vo(l,u,zo.parterre.kerb.width,zo.parterre.kerb.height,.14,ft,!0,.9),ao(d,Vr(u,zo.parterre.kerb.width*.45),1.5,(G,q)=>ft(G,q)+.04);{const{centre:G,outerRadius:q,rimHeight:R,tierHeight:D}=zo.parterre.fountain,[j,W]=G,C=ft(j,W)+.04,B=q-.2,O=[[q+.04,-.1],[q,R-.06],[q+.05,R-.05],[q+.05,R],[B-.02,R],[B-.02,R-.06],[B,R-.06],[B,.08]];Di(p,j,C,W,O,32),qi(w,j,C+R-.08,W,B-.01,32),Di(p,j,C,W,[[.34,.08],[.32,.24],[.22,.34],[.18,.72],[.28,.8],[.62,.88],[.66,.94],[.58,.95],[.16,.88],[.13,1.16],[.32,1.24],[.34,1.28],[.12,1.25],[.06,D],[0,D]],24),qi(w,j,C+.92,W,.56,24)}}{const a=o(e.asphalt),r=o(e.concrete),l=o(e.laneConcrete),c=o(e.base.junctionStone),d=o(e.base.ironBlack),p=o(e.castIronGrate),w=o(e.base.terracotta),h=[$1[0],...O1];Ei(a,h,3.2,3.2,1.5,4,ft,.45),ro(a,Go,0,24,-12,-3,2,2.25,(v,k)=>ft(v,k)-.005,(v,k,z,M)=>[z,M]);const i=ho("picasso-hotel-apron");ao(a,i,2,(v,k)=>ft(v,k)-.004),rn(a,i,2,(v,k)=>ft(v,k)-.004,.45);const m=ho("picasso-beach-road-forecourt");ao(a,m,2,(v,k)=>ft(v,k)-.004),rn(a,m,2,(v,k)=>ft(v,k)-.004,.45);{const v=[[-18,47],[-13.8,57.5],[-8,64.4],[-4.7,68.8],[-.7,72.5],[2,73.2],[3.6,70.6],[-2.5,66.8],[-8,60.5],[-14.5,47.8]],k=(z,M)=>{const[u]=n1(z,M),[y,S]=We(Ve(u,24,68),7.2);return Math.min(ft(z,M),ft(y,S)+.08)-.007};ao(a,v,1.5,k),rn(a,v,1.5,k,.55)}const f=ho("picasso-service-pavement");ao(r,f,1.2,(v,k)=>ft(v,k)+.12),rn(r,f,1.2,(v,k)=>ft(v,k)+.12,.48);const b=[f[0],f[14],f[13],f[12]];Vo(c,b,.14,.125,.45,ft,!1,.8);{const v=[[24.2,3.6,-1.7,.12],[27.5,3.85,-1.8,.085],[33,3.95,-1.2,.08],[36.3,4,-.5,.08],[42.5,3.85,.8,.08],[46.1,3.8,1.6,.08],[49.05,4.3,2.5,.07]],k=[];for(let u=0;u+1<v.length;u++){const[y,S,P,T]=v[u],[E,_,I,G]=v[u+1],q=Math.max(2,Math.ceil((E-y)/1.4));for(let R=0;R<q;R++){const D=R/q,j=(R+1)/q,W=it(y,E,D),C=it(y,E,j),B=it(S,_,D),O=it(S,_,j),F=it(P,I,D),V=it(P,I,j),U=ft(...We(W,B))+it(T,G,D),$=ft(...We(C,O))+it(T,G,j),[H,at]=We(W,B),[rt,wt]=We(C,O),[Tt,Rt]=We(W,F),[t0,mt]=We(C,V);u===0&&R===0&&k.push([H,at]),k.push([rt,wt]),Ge(r,[[Tt,U,Rt],[H,U,at],[rt,$,wt],[t0,$,mt]],.52)}}Vo(c,k,.14,.09,.48,ft,!1,.8);const z=[[-7.33,64.06],[-4.2,68.4],[-.2,72.1],[1.36,72.03]],M=[];for(let u=0;u+1<z.length;u++){const y=z[u],S=z[u+1],P=Math.hypot(S[0]-y[0],S[1]-y[1]);if(P<.05)continue;const T=N0(y,[S[0]-y[0],S[1]-y[1]]),E=Math.max(2,Math.ceil(P/1.4));for(let _=0;_<E;_++){const I=it(0,P,_/E),G=it(0,P,(_+1)/E),[q,R]=ot(T,I,-.78),[D,j]=ot(T,G,-.78),[W,C]=ot(T,I,.3),[B,O]=ot(T,G,.3),F=ft(q,R)+.06,V=ft(D,j)+.06;_===0&&M.push([q,R]),M.push([D,j]),Ge(r,[[W,F,C],[q,F,R],[D,V,j],[B,V,O]],.52)}}Vo(c,M,.14,.07,.48,ft,!1,.8)}{const v=Ye.binStoreDetails.street.ramp,k=.13,z=k+v.width,M=4,u=(y,S,P)=>{const[T,E]=We(y,S);return[T,ft(T,E)+P,E]};for(let y=0;y<M;y++){const S=it(v.to,v.from,y/M),P=it(v.to,v.from,(y+1)/M),T=it(.01,v.rise,y/M),E=it(.01,v.rise,(y+1)/M);Ge(r,[u(S,z,T),u(S,k,T),u(P,k,E),u(P,z,E)],.14)}Ge(r,[u(0,z,v.rise),u(0,k,v.rise),u(1.55,k,v.rise),u(1.55,z,v.rise)],.14)}const x=ho("picasso-beach-lane-concrete");ao(r,x,1.6,(v,k)=>ft(v,k)-.008),rn(r,x,1.6,(v,k)=>ft(v,k)-.008,.45),ro(l,ra,0,aa,-1.7,1.7,1,.85,(v,k)=>ft(v,k)+.004,(v,k)=>[v,-k]);{const v=aa-.55,k=Math.ceil(v/1),z=(M,u,y)=>{const[S,P]=hn(M,u);return[S,ft(S,P)+y,P]};for(let M=0;M<k;M++){const u=it(0,v,M/k),y=it(0,v,(M+1)/k);Ge(r,[z(u,-1.65,.12),z(u,-2.95,.12),z(y,-2.95,.12),z(y,-1.65,.12)],.48)}Vo(c,[hn(0,-1.65),hn(v,-1.65)],.14,.125,.45,ft,!1,1)}const g=(v,k,z,M)=>{const u=z*.5,y=M*.5,S=k-u,P=k+u,T=v-y,E=v+y,_=(V,U)=>ft(...hn(V,U)),[I,G,q,R]=[_(T,S),_(T,P),_(E,S),_(E,P)],D=(V,U,$)=>{const[H,at]=hn(V,U),rt=(U-S)/(P-S);return[H,it(it(I,G,rt),it(q,R,rt),(V-T)/(E-T))+$,at]},j=.035,W=Math.max(4,Math.round(z/.5));Ge(d,[D(T,P,.008),D(T,S,.008),D(E,S,.008),D(E,P,.008)],.045),Ge(d,[D(T,P,.015),D(T,S,.015),D(T+j,S,.015),D(T+j,P,.015)],.04),Ge(d,[D(E-j,P,.015),D(E-j,S,.015),D(E,S,.015),D(E,P,.015)],.04),Ge(d,[D(T,S+j,.015),D(T,S,.015),D(E,S,.015),D(E,S+j,.015)],.04),Ge(d,[D(T,P,.015),D(T,P-j,.015),D(E,P-j,.015),D(E,P,.015)],.04);const C=S+j,B=P-j,O=T+j,F=E-j;for(let V=0;V<W;V++){const U=it(C,B,V/W),$=it(C,B,(V+1)/W),H=V/W*z,at=(V+1)/W*z;nr(p,D(O,U,.016),D(O,$,.016),D(F,$,.016),D(F,U,.016),[H,0],[at,0],[at,.5],[H,.5])}};g(16,0,3.3,.38);{const[v,k]=Fn.mouth.grate.centre,[z,M]=w0(ra,v,k);g(z,-M,Fn.mouth.grate.length,Fn.mouth.grate.width)}ro(w,ra,34.95,aa,-5.5,6.5,.55,.85,(v,k)=>ft(v,k)-.02,(v,k,z,M)=>[z,M]),ro(w,ra,aa,40,-5.5,6.5,.85,.85,(v,k)=>ft(v,k)+.003,(v,k,z,M)=>[z,M]),rn(w,[hn(34.95,5.5),hn(34.95,-6.5),hn(40,-6.5),hn(40,5.5)],1.5,(v,k)=>ft(v,k)-.02,.45)}{const a=o(t),r=[$1[0],...O1],l=[ae(123,0),ae(140.5,0)],c=ho("picasso-service-pavement"),d=[pa,ma,yn,ho("picasso-formal-garden-courtyard"),c,ho("picasso-hotel-apron"),ho("picasso-beach-road-forecourt"),ho("picasso-beach-lane-concrete"),ho("picasso-west-lawn-strip"),ho("picasso-west-brick-path")],p=(k,z)=>{let M=Math.min(Math.max(0,Xo(k,z,r)-3.2),Math.max(0,Xo(k,z,rs)-1),Math.max(0,Xo(k,z,s1)-3),Math.max(0,Xo(k,z,l)-2.2));if(M>0){for(const q of d)if(M=Math.min(M,K3(k,z,q)),M===0)break}const u=_n(-112,-118,k)*_n(-32,-38,z),y=it(.1,.12,u);let S=M<=4?.35:it(.35,y,_n(4,8,M)),P=ft(k,z);const[T,E]=n1(k,z),_=k>=-15&&k<=12&&z>=45&&z<=78,I=T>=20&&T<=78&&E>=-4&&E<=8;if((_||I)&&(S=Math.max(S,.45),I||E<=9.5)){const[q,R]=We(Ve(T,20,74),7.5);P=Math.min(P,ft(q,R))}let G=P-S;return z>=100&&k>=10?G=Math.min(G,-2.65):z>=102.5&&k>=-60&&(G=Math.min(G,-2.05)),G},w=ae(123,-6),h=ae(123,3),i=Math.max(-75,ae(123,0)[0]+18),m=[w,[-118,-35],[-145,-35],[-145,-95],[-115,-95],[-115,fo.z0],[fo.x1,fo.z0],[fo.x1,fo.z1],[-84,fo.z1],[-84,34],h];ao(a,m,2,p,[c]);const f=(k,z,M)=>{const u=l1(k,z,!1),y=(S,P,T,E,_,I,G,q,R)=>{const D=Math.max(_,G),j=Math.max(I,q),W=Math.min(_,G)-.04,C=Math.min(I,q)-.04,O=_+I>=G+q?R:[-R[0],0,-R[2]];Ts(a,[S[0],W,S[1]],[P[0],C,P[1]],[P[0],j,P[1]],[S[0],D,S[1]],[T,W],[E,C],[E,j],[T,D],O)};for(let S=0;S+1<u.length;S++){const P=u[S].p,T=u[S+1].p,E=u[S].s,_=u[S+1].s,I=T[0]-P[0],G=T[1]-P[1],q=Math.hypot(I,G);if(q<1e-5)continue;const R=[-G/q,0,I/q],D=p(P[0],P[1]),j=p(T[0],T[1]),W=M(P[0],P[1]),C=M(T[0],T[1]),B=D-W,O=j-C;if(B*O<-1e-6){const F=-B/(O-B),V=[it(P[0],T[0],F),it(P[1],T[1],F)],U=it(E,_,F),$=it(D,j,F);y(P,V,E,U,D,$,W,$,R),y(V,T,U,_,$,j,$,C,R)}else y(P,T,E,_,D,j,W,C,R)}};f([[-145,-35],[-118,-35],w],1,()=>0),f([h,[-84,34],[-84,fo.z1],[i,fo.z1]],1,()=>0);const b=-.27-.014,x=[-6,-5,-4,-3,-2,-1,0,1,2,3],g=x.map(k=>ae(123,k)),v=k=>k<=-5?it(0,b,Ve(k+6,0,1)):k>=2?it(b,0,Ve(k-2,0,1)):b;for(let k=0;k+1<x.length;k++){const z=x[k],M=x[k+1],u=g[k],y=g[k+1],S=y[0]-u[0],P=y[1]-u[1],T=Math.hypot(S,P);if(T<1e-5)continue;const E=[-P/T,0,S/T],_=p(u[0],u[1]),I=p(y[0],y[1]),G=v(z),q=v(M),R=_-G,D=I-q,j=(W,C,B,O,F,V,U,$)=>{const H=Math.max(F,U),at=Math.max(V,$),rt=Math.min(F,U)-.04,wt=Math.min(V,$)-.04,Tt=F+V>=U+$?E:[-E[0],0,-E[2]];Ts(a,[W[0],rt,W[1]],[C[0],wt,C[1]],[C[0],at,C[1]],[W[0],H,W[1]],[B,rt],[O,wt],[O,at],[B,H],Tt)};if(R*D<-1e-6){const W=-R/(D-R),C=[it(u[0],y[0],W),it(u[1],y[1],W)],B=it(z,M,W),O=it(_,I,W);j(u,C,z,B,_,O,G,O),j(C,y,B,M,O,I,O,q)}else j(u,y,z,M,_,I,G,q)}}{const a=o(e.sea),r=-120,l=220,c=106,d=330,p=-2.6,w=1.2,h=12,i=8;for(let m=0;m<h;m++){const f=it(r,l,m/h),b=it(r,l,(m+1)/h);for(let x=0;x<i;x++){const g=it(c,d,x/i),v=it(c,d,(x+1)/i),k=it(p,w,x/i),z=it(p,w,(x+1)/i);nr(a,[f,k,g],[b,k,g],[b,z,v],[f,z,v],[f,g],[b,g],[b,v],[f,v])}}}}const He=`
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
`;function td(e){if(typeof document>"u")return P0({key:`x3-sign-${e}-fallback`,surface:"PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){ PS s = newPS(); s.albedo = vec3(0.85); s.rough = 0.55; return s; }"});const o=document.createElement("canvas"),t=e==="picasso"||e==="juangris"||e==="comunidad"||e==="90miles";o.width=t?512:256,o.height=t?128:256;const n=o.getContext("2d");if(n)if(e==="picasso"||e==="juangris"){n.fillStyle="#f2efe8",n.fillRect(0,0,o.width,o.height),n.strokeStyle="#222938",n.lineWidth=6,n.strokeRect(6,6,o.width-12,o.height-12),n.fillStyle="#172235",n.font="bold 46px Georgia, serif",n.textAlign="center",n.textBaseline="middle";const r=e==="picasso"?"CALLE DE PICASSO":"CALLE DE JUAN GRIS";n.fillText(r,o.width/2,o.height/2+2,o.width-36),n.strokeStyle="rgba(80,80,75,0.22)",n.lineWidth=2;for(let l=64;l<o.width;l+=64)n.beginPath(),n.moveTo(l,8),n.lineTo(l,o.height-8),n.stroke()}else e==="moto-p"?(n.fillStyle="#0e4ea3",n.fillRect(0,0,256,256),n.strokeStyle="#f4f6f9",n.lineWidth=10,n.strokeRect(10,10,236,236),n.fillStyle="#ffffff",n.font="bold 150px Arial, sans-serif",n.textAlign="left",n.textBaseline="middle",n.fillText("P",32,118),n.strokeStyle="#ffffff",n.lineWidth=9,n.beginPath(),n.arc(146,198,22,0,Math.PI*2),n.stroke(),n.beginPath(),n.arc(212,198,22,0,Math.PI*2),n.stroke(),n.beginPath(),n.moveTo(146,198),n.lineTo(170,168),n.lineTo(202,168),n.lineTo(212,198),n.moveTo(192,150),n.lineTo(210,150),n.stroke()):e==="extintor"?(n.fillStyle="#c11818",n.fillRect(0,0,256,256),n.strokeStyle="#f5f5f5",n.lineWidth=8,n.strokeRect(8,8,240,240),n.fillStyle="#ffffff",n.fillRect(102,76,52,98),n.fillRect(114,56,28,22),n.beginPath(),n.moveTo(142,62),n.lineTo(180,48),n.lineTo(184,62),n.lineTo(144,72),n.fill(),n.font="bold 36px Arial, sans-serif",n.textAlign="center",n.textBaseline="middle",n.fillText("EXTINTOR",128,214)):e==="rubbish"?(n.fillStyle="#f4f2ec",n.fillRect(0,0,256,256),n.strokeStyle="#8a8a85",n.lineWidth=8,n.strokeRect(4,4,248,248),n.fillStyle="#1c1f24",n.textAlign="center",n.textBaseline="middle",n.font="bold 34px Arial, sans-serif",n.fillText("RUBBISH",128,56),n.font="bold 30px Arial, sans-serif",n.fillText("COLLECTION",128,96),n.fillStyle="#4a4e54",n.fillRect(36,128,184,3),n.fillStyle="#1c1f24",n.font="bold 32px Arial, sans-serif",n.fillText("DEPOSITO",128,168),n.fillText("BASURA",128,208)):e==="comunidad"?(n.fillStyle="#efeae0",n.fillRect(0,0,512,128),n.fillStyle="#1d2833",n.textAlign="center",n.textBaseline="middle",n.font="bold 34px Georgia, serif",n.fillText("COMUNIDAD VILLACANA",256,46),n.font="bold 30px Georgia, serif",n.fillText("OFICINAS",256,92)):e==="oficinas-board"?(n.fillStyle="#f2efe7",n.fillRect(0,0,256,256),n.strokeStyle="#3a424a",n.lineWidth=8,n.strokeRect(8,8,240,240),n.fillStyle="#22303c",n.textAlign="center",n.font="bold 24px Georgia, serif",n.fillText("OFICINAS",128,62),n.fillText("VILLACANA",128,96),n.fillStyle="#5c6770",n.fillRect(42,120,172,3),n.fillRect(52,146,152,8),n.fillRect(62,172,132,8),n.fillRect(58,198,140,8)):e==="90miles"?(n.fillStyle="#141618",n.fillRect(0,0,512,128),n.strokeStyle="#d8d4ca",n.lineWidth=4,n.strokeRect(6,6,500,116),n.fillStyle="#f4f2ec",n.textAlign="center",n.textBaseline="middle",n.font="italic bold 66px Georgia, serif",n.fillText("90 miles",256,66)):e==="wheelchair"&&(n.fillStyle="#0e4ea3",n.fillRect(0,0,256,256),n.strokeStyle="#f4f6f9",n.lineWidth=10,n.strokeRect(10,10,236,236),n.fillStyle="#ffffff",n.strokeStyle="#ffffff",n.lineWidth=16,n.lineCap="round",n.lineJoin="round",n.beginPath(),n.arc(114,62,16,0,Math.PI*2),n.fill(),n.beginPath(),n.moveTo(114,86),n.lineTo(116,148),n.lineTo(172,148),n.lineTo(192,196),n.moveTo(116,118),n.lineTo(158,118),n.stroke(),n.beginPath(),n.arc(114,166,44,.25*Math.PI,1.38*Math.PI),n.stroke());const s=new h1(o);s.anisotropy=4,s.needsUpdate=!0;const a=P0({key:`x3-sign-${e}`,uniforms:{uSign:{value:s}},surface:He+`
uniform sampler2D uSign;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  vec3 texC = texture2D(uSign, clamp(uv, 0.0, 1.0)).rgb;
  s.albedo = pow(max(texC, vec3(0.0)), vec3(2.2));
  s.emissive = x3Bounce(s.albedo, wn, 0.92);
  s.rough = 0.50;
  return s;
}`});return a.name=`x3-sign-${e}`,a}function ed(e){const o=new Map,t=P=>{let T=o.get(P);return T||(T=td(P),o.set(P,T)),T},n=P0({key:"x3-asphalt",surface:He+`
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
}`}),s=P0({key:"x3-stripe",surface:He+`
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
}`}),a=P0({key:"x3-blue-paint",surface:He+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float grit = vnoise2(wp.xz * 140.0);
  float wear = fbm2(wp.xz * 3.0);
  s.albedo = mix(vec3(0.14, 0.33, 0.56), vec3(0.24, 0.48, 0.74), wear) * (0.88 + 0.20 * grit);
  s.emissive = x3Bounce(s.albedo, wn, 0.64);
  s.rough = 0.82;
  s.height = 0.0011 * grit;
  return s;
}`}),r=P0({key:"x3-concrete",surface:He+`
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
}`}),l=P0({key:"x3-lane-concrete",surface:He+`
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
}`}),c=P0({key:"x3-azulejo",surface:He+`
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
}`}),d=P0({key:"x3-gravel",surface:He+`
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
}`}),p=P0({key:"x3-bin-dado",surface:He+`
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
}`}),w=P0({key:"x3-plaster",surface:He+`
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
}`}),h=P0({key:"x3-sandstone",surface:He+`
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
}`}),i=P0({key:"x3-red-stripe",surface:He+`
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
}`}),m=P0({key:"x3-blue-bollard",surface:He+`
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
}`}),f=P0({key:"x3-car-paint",surface:He+`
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
}`}),b=P0({key:"x3-car-glass",surface:He+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = vec3(0.035, 0.05, 0.065);
  s.emissive = x3Bounce(vec3(0.14, 0.18, 0.22), wn, 0.35);
  s.rough = 0.05;
  s.metal = 0.22;
  s.clear = 0.96;
  s.ccRough = 0.03;
  return s;
}`}),x=P0({key:"x3-tyre",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = vec3(0.055, 0.055, 0.06) * (0.85 + 0.25 * vnoise(wp * 45.0));
  s.rough = 0.92;
  return s;
}`}),g=P0({key:"x3-yellow-bin",surface:He+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float scuff = fbm3(wp * 4.5);
  s.albedo = vec3(0.86, 0.66, 0.05) * (0.86 + 0.20 * scuff);
  s.emissive = x3Bounce(s.albedo, wn, 0.68);
  s.rough = 0.50;
  return s;
}`}),v=P0({key:"x3-green-igloo",surface:He+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float scuff = fbm3(wp * 4.0);
  s.albedo = vec3(0.08, 0.38, 0.18) * (0.88 + 0.18 * scuff);
  s.emissive = x3Bounce(s.albedo, wn, 0.65);
  s.rough = 0.42;
  s.clear = 0.22;
  return s;
}`}),k=P0({key:"x3-grey-bin",surface:He+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float scuff = fbm3(wp * 4.5);
  s.albedo = vec3(0.30, 0.32, 0.34) * (0.86 + 0.22 * scuff);
  s.emissive = x3Bounce(s.albedo, wn, 0.68);
  s.rough = 0.58;
  return s;
}`}),z=P0({key:"x3-maroon-metal",surface:He+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float slat = smoothstep(0.25, 0.75, fract(uv.y * 16.0));
  s.albedo = vec3(0.28, 0.10, 0.08) * (0.78 + 0.28 * slat);
  s.emissive = x3Bounce(s.albedo, wn, 0.68);
  s.metal = 0.32;
  s.rough = 0.52;
  s.height = slat * 0.003;
  return s;
}`}),M=P0({key:"x3-foliage",params:{side:No},translucency:!0,surface:He+`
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
}`}),u=P0({key:"x3-sea",surface:`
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
}`}),y=P0({key:"x3-breeze-block",surface:He+`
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
}`}),S=P0({key:"x3-cast-grate",surface:He+`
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
}`});return{base:e,asphalt:n,asphaltStripe:s,disabledBlue:a,concrete:r,laneConcrete:l,azulejo:c,gravel:d,binDado:p,plaster:w,sandstone:h,redStripe:i,blueBollard:m,carPaint:f,carGlass:b,tyre:x,yellowBin:g,greenIgloo:v,greyBin:k,maroonMetal:z,leaf:M,sea:u,breezeBlock:y,castIronGrate:S,sign:t}}const ut=(e,o,t)=>new et(e,o,t);function od(e,o,t){let n=t[0],s=1/0;for(let a=0;a+1<t.length;a++){const[r,l]=t[a],[c,d]=t[a+1],p=c-r,w=d-l,h=p*p+w*w,i=h>1e-9?Math.max(0,Math.min(1,((e-r)*p+(o-l)*w)/h)):0,m=r+p*i,f=l+w*i,b=(e-m)*(e-m)+(o-f)*(o-f);b<s&&(s=b,n=[m,f])}return n}function Ur(e,o){const[t,n]=od(e,o,rs);return ft(t,n)-.03}function Ae(e,o,t,n,s,a,r,l,c,d,p){const w=-s,h=n,i=(m,f,b)=>[o+n*m+w*b,f,t+s*m+h*b];e.quad(i(a,d,c),i(r,d,c),i(r,p,c),i(a,p,c)),e.quad(i(r,d,l),i(a,d,l),i(a,p,l),i(r,p,l)),e.quad(i(r,d,c),i(r,d,l),i(r,p,l),i(r,p,c)),e.quad(i(a,d,l),i(a,d,c),i(a,p,c),i(a,p,l)),e.quad(i(a,p,c),i(r,p,c),i(r,p,l),i(a,p,l)),e.quad(i(a,d,l),i(r,d,l),i(r,d,c),i(a,d,c))}function Po(e,o,t){const[n,s,a,r]=o,[l,c,d,p]=t;e.quad(r,a,d,p),e.quad(s,n,l,c),e.quad(a,s,c,d),e.quad(n,r,p,l),e.quad(p,d,c,l),e.quad(n,s,a,r)}function xr(e,o,t,n,s,a,r,l){const c=new et(-Math.sin(t),0,Math.cos(t)).multiplyScalar(s*.5),d=o.clone().add(new et(Math.cos(t)*n,a-r,Math.sin(t)*n)),p=o.clone().lerp(d,.48);p.y+=r*.28,e.seed=l,e.quad(ue(o),ue(p.clone().add(c)),ue(d),ue(p.sub(c)))}function je(e,o,t,n,s,a,r,l){const c=t.clone().normalize(),d=Math.abs(c.y)>.92?ut(1,0,0):ut(0,1,0),p=c.clone().cross(d).normalize(),w=p.clone().cross(c).normalize(),h=Math.cos(a),i=Math.sin(a),m=p.clone().multiplyScalar(h).addScaledVector(w,i).multiplyScalar(s*.5),f=w.clone().multiplyScalar(h).addScaledVector(p,-i),b=o.clone().addScaledVector(c,n),x=o.clone().addScaledVector(c,n*.48).addScaledVector(f,r);e.seed=l,e.quad(ue(o),ue(x.clone().add(m)),ue(b),ue(x.clone().sub(m)))}function sr(e,o,t,n,s,a,r,l,c,d,p){const w=n.clone().addScaledVector(s,a);qt(e,n,w,.011,.004,4);for(let h=0;h<c;h++){const i=.25+.75*h/Math.max(1,c-1),m=n.clone().lerp(w,i),f=h*2.39996+t()*.55,b=r*A(t,.78,1.22),x=l*A(t,.8,1.2),g=b*A(t,.22,.65),v=b*A(t,.16,.44);xr(o,m,f,b,x,g,v,A(t,d,p))}}function An(e,o,t,n,s,a,r,l=18,c){const d=c??ft(s,a),p=n()*Math.PI*2,w=A(n,.18,.52),h=11;let i=ut(s,d-.18,a);for(let b=1;b<=h;b++){const x=b/h,g=Math.sin(x*Math.PI*.78)*w,v=ut(s+Math.cos(p)*g,d-.18+(r+.18)*x,a+Math.sin(p)*g),k=it(.29,.145,(b-1)/h)*(b===1?1.12:1),z=it(.29,.145,x)*(1+.05*(b%2*2-1));qt(e,i,v,k,z,7),i=v}const m=i.clone().add(ut(0,.34,0));qt(e,i.clone().add(ut(0,-.18,0)),m,.21,.16,7);for(let b=0;b<6;b++){const x=b/6*Math.PI*2+n()*.3,g=i.clone().add(ut(Math.cos(x)*.14,-.08,Math.sin(x)*.14)),v=i.clone().add(ut(Math.cos(x)*.44,-.68-n()*.28,Math.sin(x)*.44));qt(e,g,v,.036,.012,4)}const f=i.clone().add(ut(0,.18,0));for(let b=0;b<l;b++){const x=b<5?0:b<12?1:2,g=b*2.39996+n()*.28,v=Math.cos(g),k=Math.sin(g),z=-k,M=v,u=(x===0?1.85:x===1?2.55:2.35)*A(n,.88,1.14),y=x===0?1.35:x===1?.72:.12,S=x===0?-.15:x===1?-.85:-1.55,P=5;let T=f.clone();for(let E=1;E<=P;E++){const _=E/P,I=Math.sin(_*Math.PI*.85)*y+_*_*S,G=f.clone().add(ut(v*u*_,I,k*u*_));qt(o,T,G,it(.028,.008,(E-1)/P),it(.028,.005,_),4);const q=E===1?1:2;for(let R=0;R<q;R++){const D=(R+.5)/q,j=(E-1+D)/P;if(j<.16)continue;const W=T.clone().lerp(G,D),C=Math.sin(Math.min(1,(j-.12)/.88)*Math.PI),B=(.36+.44*C)*A(n,.88,1.12),O=.055+.03*C,F=A(n,.55,.88);for(const V of[-1,1]){const U=ut(z*V*.76+v*.48,.24-.55*j,M*V*.76+k*.48).normalize(),$=W.clone().addScaledVector(U,B*.52);$.y+=.05;const H=W.clone().addScaledVector(U,B);H.y-=B*.36;const at=ut(v*O*.5,.02,k*O*.5);t.seed=F,t.quad(ue(W),ue($.clone().add(at)),ue(H),ue($.clone().sub(at)))}}T=G}}}function Os(e,o,t,n,s,a,r,l=0){const c=ft(s,a)+l,d=1.05*r,p=ut(s,c-.16-l,a),w=ut(s+A(n,-.06,.06),c+d,a+A(n,-.06,.06));qt(e,p,w,.19*r,.15*r,7);const h=13;for(let i=0;i<h;i++){const m=i*2.39996+n()*.25,f=i<4?.88:i<9?.52:.16,b=(.72+n()*.28)*r,x=Math.cos(m),g=Math.sin(m),v=w.clone().add(ut(x*b*Math.cos(f),Math.sin(f)*b,g*b*Math.cos(f)));qt(o,w,v,.022*r,.014*r,4);const k=(.62+n()*.16)*r;for(let z=-3;z<=3;z++){const M=m+z*.26,u=k*(1-Math.abs(z)*.07),y=(.24-Math.abs(z)*.04)*r,S=(.28+Math.abs(z)*.05)*r;xr(t,v,M,u,.095*r,y,S,A(n,.42,.78))}}}function nd(e,o,t,n,s,a,r=.16){const l=ft(n,s),c=l+r,d=ut(n,c+.68,s);qt(e,ut(n,l-.15,s),d,.19,.135,8);const p=ut(n,c+a,s);qt(o,d.clone().add(ut(0,-.06,0)),p,.115,.062,6);for(let w=0;w<18;w++){const h=w*2.39996+A(t,-.18,.18),i=w/18,m=ut(n+Math.cos(h)*.05,c+.56+i*.55,s+Math.sin(h)*.05),f=.28+A(t,.14,.62),b=n+Math.cos(h)*f,x=s+Math.sin(h)*f,g=ut(b,m.y+A(t,.16,.34),x),v=c+a*A(t,.62,.98),k=ut(b+Math.cos(h)*.05,v,x+Math.sin(h)*.05);if(qt(o,m,g,.088,.072,6),qt(o,g,k,.074,.042,6),w%2===0){const z=g.clone().lerp(k,.38),M=z.x+Math.cos(h+.35)*.22,u=z.z+Math.sin(h+.35)*.22,y=ut(M,z.y+.16,u),S=ut(M,v-A(t,.12,.36),u);qt(o,z,y,.058,.048,6),qt(o,y,S,.05,.03,6)}}}function Hr(e,o,t,n,s,a,r=0){const l=ft(n,s),c=ut(n,l+r+.42*a,s);qt(e,ut(n,l-.14,s),c,.085*a,.065*a,6);for(let d=0;d<20;d++){const p=d/20,w=d*2.39996+t()*.2,h=(.58+.26*(1-Math.abs(p-.5)))*a,i=(.58*p-.06)*a,m=.07*a,f=c.clone().add(ut(0,(p-.5)*.14*a,0));xr(o,f,w,h,.075*a,i,m,A(t,.32,.65))}}function ar(e,o,t,n,s,a=20,r=1,l=1){const c=s.length;if(c<2)return;const d=[];for(let h=0;h<c;h++){const i=s[Math.max(0,h-1)],m=s[Math.min(c-1,h+1)],f=m[0]-i[0],b=m[1]-i[1],x=Math.hypot(f,b)||1;d.push([b/x,-f/x])}const p=a+1,w=e.vertexCount;for(let h=0;h<c;h++){const[i,m]=s[h],[f,b]=d[h],x=l>1e-6?Math.max(0,Math.min(1,m/l)):0;for(let g=0;g<=a;g++){const v=g/a*Math.PI*2,k=Math.cos(v),z=Math.sin(v),M=g/a*r;e.vertex([o+k*i,t+m,n+z*i],i<1e-5?[0,b>=0?1:-1,0]:[k*f,b,z*f],M,x)}}for(let h=0;h+1<c;h++)for(let i=0;i<a;i++){const m=w+h*p+i,f=w+h*p+i+1,b=w+(h+1)*p+i,x=w+(h+1)*p+i+1;e.tri(f,m,b),e.tri(f,b,x)}}function $s(e,o,t,n,s,a,r,l=10,c=6){const d=l+1,p=e.vertexCount;for(let w=0;w<=c;w++){const h=-Math.PI*.5+w/c*Math.PI,i=Math.cos(h),m=Math.sin(h);for(let f=0;f<=l;f++){const b=f/l*Math.PI*2,x=Math.cos(b),g=Math.sin(b),v=x*i,k=m,z=g*i;e.vertex([o+v*s,t+k*a,n+z*r],[v,k,z],f/l,w/c)}}for(let w=0;w<c;w++)for(let h=0;h<l;h++){const i=p+w*d+h,m=p+w*d+h+1,f=p+(w+1)*d+h,b=p+(w+1)*d+h+1;e.tri(m,i,f),e.tri(m,f,b)}}function sd(e,o,t=2){let n=e.map(s=>[s[0],s[1]]);for(let s=0;s<t&&!(n.length<3);s++){const a=[];o||a.push(n[0]);const r=o?n.length:n.length-1;for(let l=0;l<r;l++){const c=n[l],d=n[(l+1)%n.length];a.push([c[0]*.75+d[0]*.25,c[1]*.75+d[1]*.25]),a.push([c[0]*.25+d[0]*.75,c[1]*.25+d[1]*.75])}o||a.push(n[n.length-1]),n=a}return n}function Ys(e,o,t,n,s,a,r,l=0,c=.12,d=.38,p=2,w=ft){const h=p>0?sd(n,r,p):[...n],i=h.length;if(i<(r?3:2))return;const f=s*.82*.5,b=a*.93,x=Math.min(.1,b*.2),g=Math.min(.075,f*.28),v=[];for(let u=0;u<i;u++){const y=h[r?(u-1+i)%i:Math.max(0,u-1)],S=h[u],P=h[r?(u+1)%i:Math.min(i-1,u+1)];let T=S[0]-y[0],E=S[1]-y[1];const _=Math.hypot(T,E);_>1e-6&&(T/=_,E/=_);let I=P[0]-S[0],G=P[1]-S[1];const q=Math.hypot(I,G);q>1e-6&&(I/=q,G/=q);let R=_>1e-6&&q>1e-6?T+I:q>1e-6?I:T,D=_>1e-6&&q>1e-6?E+G:q>1e-6?G:E;const j=Math.hypot(R,D)||1;R/=j,D/=j;const W=-D,C=R;let B=1;if(_>1e-6&&q>1e-6){const O=W*-E+C*T;B=O>.4?Math.min(1.35,1/O):1.35}v.push({rx:W,rz:C,scale:B})}const k=h.map(([u,y])=>w(u,y)),z=(u,y,S)=>[h[u][0]+v[u].rx*y*v[u].scale,S,h[u][1]+v[u].rz*y*v[u].scale],M=r?i:i-1;for(let u=0;u<M;u++){const y=(u+1)%i,S=k[u]-.14,P=k[y]-.14,T=k[u]+l+b,E=k[y]+l+b,_=T-x,I=E-x;e.quad(z(u,f,S),z(y,f,P),z(y,f*.96,I),z(u,f*.96,_)),e.quad(z(u,f*.96,_),z(y,f*.96,I),z(y,f-g,E),z(u,f-g,T)),e.quad(z(y,-f,P),z(u,-f,S),z(u,-f*.96,_),z(y,-f*.96,I)),e.quad(z(y,-f*.96,I),z(u,-f*.96,_),z(u,-(f-g),T),z(y,-(f-g),E)),e.quad(z(u,-(f-g),T),z(u,f-g,T),z(y,f-g,E),z(y,-(f-g),E)),e.quad(z(u,f,S),z(u,-f,S),z(y,-f,P),z(y,f,P))}if(!r){const u=k[0]-.14,y=k[0]+l+b;e.quad(z(0,-f,u),z(0,f,u),z(0,f-g,y),z(0,-(f-g),y));const S=i-1,P=k[S]-.14,T=k[S]+l+b;e.quad(z(S,f,P),z(S,-f,P),z(S,-(f-g),T),z(S,f-g,T))}for(let u=0;u<M;u++){const y=h[u],S=h[(u+1)%i],P=S[0]-y[0],T=S[1]-y[1],E=Math.hypot(P,T);if(E<.04)continue;const _=P/E,I=T/E,G=-I,q=_,R=Math.max(1,Math.round(E/.19));for(let D=0;D<R;D++){const j=(D+.5+A(t,-.22,.22))/R,W=y[0]+P*j,C=y[1]+T*j,B=w(W,C)+l,O=a>.9?4:3;for(const F of[-1,1])for(let V=0;V<O;V++){const U=(V+.5+A(t,-.2,.2))/O,$=B+a*(.08+.84*U),H=F*f*(V===O-1?.88:.98),at=ut(W+G*H,$,C+q*H),rt=ut(G*F*A(t,.45,.95)+_*A(t,-.75,.75),A(t,-.22,.62),q*F*A(t,.45,.95)+I*A(t,-.75,.75));je(o,at,rt,A(t,.12,.19),A(t,.08,.13),A(t,-1.1,1.1),.02,A(t,c,d))}for(const F of[-.6,0,.6]){const V=F*f+A(t,-.04,.04),U=ut(W+G*V,B+a*A(t,.88,.97),C+q*V),$=ut(G*A(t,-.65,.65)+_*A(t,-.75,.75),A(t,.28,.8),q*A(t,-.65,.65)+I*A(t,-.75,.75));je(o,U,$,A(t,.13,.2),A(t,.09,.14),A(t,-1.2,1.2),.022,A(t,c,d))}}}}function Xs(e,o,t,n,s,a,r=0){const l=ft(n,s)+r,c=ut(n,l-.14,s),d=16;for(let p=0;p<d;p++){const w=p<6?0:p<12?1:2,h=p*2.39996+A(t,-.22,.22),i=(w===0?.22:w===1?.52:.76)*a*A(t,.82,1.18),m=(w===0?1.42:w===1?1.12:.78)*a*A(t,.86,1.14),f=Math.cos(h),b=Math.sin(h),x=ut(n+f*i,l+m,s+b*i);qt(e,c,x,.026*a,.015*a,5);const g=(w===0?.78:w===1?.88:.74)*a*A(t,.88,1.14),v=(.28+.08*(1-w*.2))*a*A(t,.88,1.14),k=ut(f*.82,w===0?.72:w===1?.42:.16,b*.82).normalize(),z=x.clone().addScaledVector(k,g*.54),M=ut(f*.94,w===0?.24:w===1?-.14:-.36,b*.94).normalize(),u=A(t,.44,.82);je(o,x,k,g*.62,v,A(t,-.35,.35),.045*a,u),je(o,z,M,g*.58,v*.86,A(t,-.45,.45),.035*a,u+.04)}}function I1(e,o,t,n,s,a,r,l,c=0,d=.14,p=.38,w=ft){const h=l?s.length:s.length-1,i=a*.76,m=r*.9;for(let f=0;f<h;f++){const b=s[f],x=s[(f+1)%s.length],g=x[0]-b[0],v=x[1]-b[1],k=Math.hypot(g,v);if(k<.05)continue;const z=g/k,u=-(v/k),y=z,S=Math.max(1,Math.ceil(k/1.2));for(let E=0;E<S;E++){const _=E/S,I=(E+1)/S,G=b[0]+g*_,q=b[1]+v*_,R=b[0]+g*I,D=b[1]+v*I,j=w(G,q),W=w(R,D),C=i*.5,B=[[G-u*C,j-.12,q-y*C],[R-u*C,W-.12,D-y*C],[R+u*C,W-.12,D+y*C],[G+u*C,j-.12,q+y*C]],O=[[G-u*C*.94,j+c+m,q-y*C*.94],[R-u*C*.94,W+c+m,D-y*C*.94],[R+u*C*.94,W+c+m,D+y*C*.94],[G+u*C*.94,j+c+m,q+y*C*.94]];Po(e,B,O)}const T=Math.max(1,Math.round(k/.42));for(let E=0;E<T;E++){const _=(E+.5)/T,I=b[0]+g*_+(n()-.5)*.06,G=b[1]+v*_+(n()-.5)*.06,q=w(I,G),R=q+c,D=ut(I,q-.12,G),j=ut(I,R+r*A(n,.78,.88),G);qt(o,D,j,.018,.008,4),sr(o,t,n,j.clone(),ut((n()-.5)*.4,.92,(n()-.5)*.4).normalize(),.1,.22,.12,5,d,p);for(const W of[-1,1]){const C=R+r*A(n,.36,.72),B=ut(I,C,G),O=ut(u*W,A(n,.08,.45),y*W).normalize();sr(o,t,n,B,O,a*.44,.21,.11,4,d,p)}}}}function ji(e,o,t,n,s,a,r,l,c=36,d=0,p=.14,w=.4){const i=r*.84*.5,m=l*.94,f=Math.min(.11,m*.18),b=Math.min(.085,i*.24),x=[],g=[],v=[];for(let _=0;_<c;_++){const I=_/c*Math.PI*2,G=Math.cos(I),q=Math.sin(I);x.push(G),g.push(q),v.push(ft(n+G*a,s+q*a))}const k=(_,I,G)=>[n+x[_]*I,G,s+g[_]*I],z=a+i,M=a+i*.98,u=a+i-b,y=Math.max(.2,a-i),S=Math.max(.2,a-i*.98),P=Math.max(.2,a-i+b);for(let _=0;_<c;_++){const I=(_+1)%c,G=v[_]-.12,q=v[I]-.12,R=v[_]+d+m,D=v[I]+d+m,j=R-f,W=D-f;e.quad(k(I,z,q),k(_,z,G),k(_,M,j),k(I,M,W)),e.quad(k(I,M,W),k(_,M,j),k(_,u,R),k(I,u,D)),e.quad(k(_,y,G),k(I,y,q),k(I,S,W),k(_,S,j)),e.quad(k(_,S,j),k(I,S,W),k(I,P,D),k(_,P,R)),e.quad(k(_,P,R),k(I,P,D),k(I,u,D),k(_,u,R)),e.quad(k(I,y,q),k(_,y,G),k(_,z,G),k(I,z,q))}const T=2*Math.PI*a,E=Math.max(c*2,Math.round(T/.21));for(let _=0;_<E;_++){const I=(_+A(t,-.25,.25))/E*Math.PI*2,G=Math.cos(I),q=Math.sin(I),R=-q,D=G,j=ft(n+G*a,s+q*a)+d;for(let W=0;W<3;W++){const C=(W+.5+A(t,-.18,.18))/3,B=j+l*(.14+.78*C),O=a+i*(W===2?.88:.96),F=ut(n+G*O,B,s+q*O);for(let V=0;V<2;V++){const U=A(t,-.85,.85),$=ut(G*A(t,.45,.95)+R*U,A(t,-.25,.65),q*A(t,.45,.95)+D*U);je(o,F,$,A(t,.16,.24),A(t,.11,.16),A(t,-1.1,1.1),A(t,.015,.035),A(t,p,w))}}for(let W=0;W<2;W++){const C=j+l*(.34+.42*W+A(t,-.06,.06)),B=Math.max(.2,a-i*.94),O=ut(n+G*B,C,s+q*B),F=A(t,-.75,.75),V=ut(-G*A(t,.45,.9)+R*F,A(t,-.15,.55),-q*A(t,.45,.9)+D*F);je(o,O,V,A(t,.16,.23),A(t,.11,.16),A(t,-1,1),.025,A(t,p,w))}for(const W of[-i*.62,0,i*.62]){const C=a+W+A(t,-.05,.05),B=ut(n+G*C,j+l*A(t,.88,.96),s+q*C),O=ut(G*A(t,-.65,.65)+R*A(t,-.75,.75),A(t,.28,.78),q*A(t,-.65,.65)+D*A(t,-.75,.75));je(o,B,O,A(t,.17,.25),A(t,.12,.17),A(t,-1.2,1.2),.025,A(t,p,w))}}}function Gn(e,o,t,n,s,a,r,l,c,d=.24,p=5,w){const h=w??ft(n,s),i=a*A(t,.34,.42),m=ut(n,h-.18,s),f=ut(n+A(t,-.14,.14),h+i*.55,s+A(t,-.14,.14)),b=ut(n+A(t,-.22,.22),h+i,s+A(t,-.22,.22));qt(e,m,f,d*1.15,d*.92,8),qt(e,f,b,d*.92,d*.74,8);for(let x=0;x<p;x++){const g=x/p*Math.PI*2+A(t,-.35,.35),v=r*A(t,.35,.56),k=(a-i)*A(t,.44,.65),z=b.clone().add(ut(Math.cos(g)*v,k,Math.sin(g)*v));qt(e,b,z,d*.52,d*.32,7);for(let M=0;M<3;M++){const u=g+(M-1)*.65+A(t,-.22,.22),y=r*A(t,.32,.55),S=(a-i)*A(t,.18,.46),P=z.clone().add(ut(Math.cos(u)*y,S,Math.sin(u)*y));qt(e,z,P,d*.28,d*.11,5);for(let T=0;T<4;T++){const E=u+(T-1.5)*.85+t()*.3,_=ut(Math.cos(E),A(t,-.15,.58),Math.sin(E)).normalize(),I=z.clone().lerp(P,.55+.45*(T/3));sr(e,o,t,I,_,A(t,.65,1.15),A(t,.42,.68),A(t,.24,.38),7,l,c)}}}}function ad(e,o,t,n,s,a,r,l=.34){const c=ft(n,s),d=a*A(t,.33,.39),p=ut(n,c-.22,s),w=ut(n+A(t,-.12,.12),c+d*.54,s+A(t,-.12,.12)),h=ut(n+A(t,-.18,.18),c+d,s+A(t,-.18,.18));qt(e,p,w,l*1.18,l*.94,8),qt(e,w,h,l*.94,l*.78,8);const i=(b,x,g)=>{for(let v=0;v<g;v++){const k=v*2.39996+t()*.65,z=A(t,-.45,.72),M=x*A(t,.08,.68),u=Math.cos(z),y=ut(Math.cos(k)*u,Math.sin(z),Math.sin(k)*u),S=b.clone().addScaledVector(y,M),P=y.clone().add(ut(A(t,-.35,.35),A(t,-.25,.42),A(t,-.35,.35))),T=A(t,.45,.75),E=T*A(t,.68,.86);je(o,S,P,T,E,A(t,-1.25,1.25),T*A(t,.08,.18),A(t,1.55,1.98))}},m=7;for(let b=0;b<m;b++){const x=b/m*Math.PI*2+A(t,-.24,.24),g=b%3===0,v=r*A(t,g?.3:.42,g?.5:.64),k=(a-d)*A(t,g?.48:.28,g?.68:.52),z=h.clone().add(ut(Math.cos(x)*v,k,Math.sin(x)*v));qt(e,h,z,l*.54,l*.32,7);for(let M=0;M<4;M++){const u=x+(M-1.5)*.54+A(t,-.18,.18),y=r*A(t,.32,.56),S=(a-d)*A(t,g?.16:.04,g?.44:.34),P=z.clone().add(ut(Math.cos(u)*y,S,Math.sin(u)*y));P.y=Math.max(c+4.35,P.y),qt(e,z,P,l*.28,l*.11,5);const T=z.clone().lerp(P,.58);i(T,.95,10);for(let E=0;E<3;E++){const _=u+(E-1)*.72+A(t,-.22,.22),I=A(t,.85,1.45),G=A(t,-.18,.78),q=z.clone().lerp(P,.7+.3*(E/2)),R=q.clone().add(ut(Math.cos(_)*I,G,Math.sin(_)*I));R.y=Math.max(c+4.15,R.y),qt(e,q,R,.036,.012,4),i(R,1.05,14)}}}const f=c+a*.76;for(let b=0;b<18;b++){const x=b*2.39996+t()*.4,g=r*A(t,.14,.72),v=f+(1-g/(r*.85)*.55)*a*.19+A(t,-.4,.45);i(ut(n+Math.cos(x)*g,v,s+Math.sin(x)*g),1.15,10)}}function uo(e,o,t,n,s=3,a=0,r=0){if(o.length<2)return;const l=[],c=[],d=o.length;for(let u=0;u+1<d;u++){const y=o[Math.max(0,u-1)],S=o[u],P=o[u+1],T=o[Math.min(d-1,u+2)],E=t[Math.max(0,u-1)],_=t[u],I=t[u+1],G=t[Math.min(d-1,u+2)],q=u===d-2?s+1:s;for(let R=0;R<q;R++){const D=R/s,j=D*D,W=j*D,C=(B,O,F,V)=>.5*(2*O+(-B+F)*D+(2*B-5*O+4*F-V)*j+(-B+3*O-3*F+V)*W);l.push(ut(C(y.x,S.x,P.x,T.x),C(y.y,S.y,P.y,T.y),C(y.z,S.z,P.z,T.z))),c.push(Math.max(.004,C(E,_,I,G)))}}const p=l.length,w=n+1,h=[];for(let u=0;u<p;u++){const y=l[Math.max(0,u-1)],S=l[Math.min(p-1,u+1)];h.push(S.clone().sub(y).normalize())}const i=[],m=[],f=h[0],b=Math.abs(f.y)>.92?ut(1,0,0):ut(0,1,0);let x=f.clone().cross(b).normalize();for(let u=0;u<p;u++){const y=h[u],S=x.clone().addScaledVector(y,-x.dot(y));x=S.lengthSq()>1e-8?S.normalize():y.clone().cross(Math.abs(y.y)>.9?ut(1,0,0):ut(0,1,0)).normalize();const P=y.clone().cross(x).normalize();i.push(x.clone()),m.push(P)}const g=[],v=[],k=[0];for(let u=1;u<p;u++)k.push(k[u-1]+l[u].distanceTo(l[u-1]));for(let u=0;u<p;u++){const y=u/Math.max(1,p-1),S=u===0?c[1]-c[0]:u===p-1?c[p-1]-c[p-2]:(c[u+1]-c[u-1])*.5,P=u===0?Math.max(1e-4,k[1]-k[0]):u===p-1?Math.max(1e-4,k[p-1]-k[p-2]):Math.max(1e-4,(k[u+1]-k[u-1])*.5),T=S/P,E=[],_=[];for(let I=0;I<=n;I++){const G=I/n*Math.PI*2,q=Math.cos(G),R=Math.sin(G),D=i[u].clone().multiplyScalar(q).addScaledVector(m[u],R),j=a>0?1+a*(.62*Math.sin(G*5+r+y*4.2)+.38*Math.cos(G*3-r*1.3+y*6.5)):1,W=c[u]*j,C=l[u].clone().addScaledVector(D,W),B=D.clone().addScaledVector(h[u],-T).normalize();E.push(ue(C)),_.push(ue(B))}g.push(E),v.push(_)}const z=e.vertexCount;for(let u=0;u<p;u++){const y=k[u];for(let S=0;S<=n;S++)e.vertex(g[u][S],v[u][S],S/n*(2*Math.PI*c[u]),y)}for(let u=0;u+1<p;u++)for(let y=0;y<n;y++){const S=z+u*w+y,P=z+u*w+y+1,T=z+(u+1)*w+y,E=z+(u+1)*w+y+1;e.tri(S,P,E),e.tri(S,E,T)}const M=(u,y)=>{const S=y?h[u]:h[u].clone().negate(),P=ue(S),T=l[u].clone().addScaledVector(S,y?c[u]*.25:0),E=e.vertex(ue(T),P,0,0),_=e.vertexCount;for(let I=0;I<n;I++)e.vertex(g[u][I],P,0,0);for(let I=0;I<n;I++){const G=(I+1)%n;y?e.tri(E,_+I,_+G):e.tri(E,_+G,_+I)}};M(0,!1),M(p-1,!0)}function Ia(e,o,t,n,s,a,r){const l=n.clone().normalize(),c=t.clone(),d=t.clone().addScaledVector(l,.1),p=t.clone().addScaledVector(l,.23),w=t.clone().addScaledVector(l,.34),h=t.clone().addScaledVector(l,.41);uo(e,[c,d,p,w,h],[s,a*.96,a*1.12,a*.88,a*.34],14,2,.1,o()*Math.PI*2);for(let i=0;i<5;i++){const m=i/5*Math.PI*2+A(o,-.28,.28),f=p.clone().add(ut(Math.cos(m)*a*.32,-.03,Math.sin(m)*a*.32)),b=f.clone().add(ut(Math.cos(m)*a*.56,A(o,.02,.09),Math.sin(m)*a*.56)),x=b.clone().add(ut(Math.cos(m)*a*.22,.05,Math.sin(m)*a*.22));uo(e,[f,b,x],[a*.46,a*.4,a*.14],10,2,.08,i)}for(let i=0;i<r;i++){const m=i/r*Math.PI*2+A(o,-.32,.32),f=a*A(o,.22,.68),b=w.clone().add(ut(Math.cos(m)*f,A(o,-.05,.04),Math.sin(m)*f)),x=A(o,.22,.42),g=A(o,.06,.18),v=b.clone().add(ut(Math.cos(m)*g*.68,x*.52,Math.sin(m)*g*.68)),k=v.clone().add(ut(Math.cos(m+A(o,-.3,.3))*g*.36,x*.48,Math.sin(m+A(o,-.3,.3))*g*.36)),z=A(o,.02,.03);if(uo(e,[b,v,k],[z,z*.58,.007],8,2),i%2===0){const M=m+(i%4===0?.65:-.65),u=A(o,.14,.24),y=v.clone().add(ut(Math.cos(M)*u*.55,u*.84,Math.sin(M)*u*.55));uo(e,[v,v.clone().lerp(y,.55),y],[z*.55,z*.35,.006],6,1)}}}function rd(e,o,t,n){const s=ft(t,n),a=(m,f,b)=>ut(t+m,s+f,n+b),r=[a(0,-.2,0),a(.014,.16,-.01),a(.044,.66,-.026),a(.056,1.24,-.016),a(.02,1.76,.016),a(-.02,2.18,.028)];uo(e,r,[.3,.236,.204,.194,.21,.242],16,3,.055,.4);for(let m=0;m<5;m++){const f=m/5*Math.PI*2+A(o,-.22,.22),b=a(Math.cos(f)*.26,-.18,Math.sin(f)*.26),x=a(Math.cos(f)*.18,.12,Math.sin(f)*.18),g=a(Math.cos(f)*.09,.48,Math.sin(f)*.09);uo(e,[b,x,g],[.105,.078,.032],10,2)}const c=r[r.length-1];uo(e,[a(-.08,1.84,.05),a(-.22,1.96,.1),a(-.28,2.02,.12)],[.082,.056,.024],10,2,.08,1.1);const d=[c.clone().add(ut(.04,-.04,-.02)),a(.24,2.66,-.15),a(.42,3.2,-.27),a(.48,3.68,-.34),a(.46,4.04,-.34)];uo(e,d,[.158,.136,.122,.114,.124],12,3,.05,.9),Ia(e,o,d[4],ut(.06,1,-.05),.124,.182,8);const p=[d[2].clone(),a(.64,3.38,-.18),a(.79,3.68,-.09)];uo(e,p,[.106,.092,.1],12,2,.06,2.1),Ia(e,o,p[2],ut(.26,.95,.14),.1,.154,7);const w=[c.clone().add(ut(-.04,-.04,.02)),a(-.24,2.62,.14),a(-.38,3.16,.25),a(-.44,3.64,.3),a(-.4,3.98,.29)];uo(e,w,[.152,.132,.118,.11,.12],12,3,.05,1.7),Ia(e,o,w[4],ut(-.08,1,.06),.12,.176,8);const h=[c.clone().add(ut(-.1,.08,.06)),a(-.46,2.64,.28),a(-.76,3,.45),a(-.84,3.44,.49)];uo(e,h,[.122,.102,.092,.1],12,3,.06,2.8),Ia(e,o,h[3],ut(-.18,.98,.12),.1,.152,7);const i=[c.clone().add(ut(-.02,0,-.04)),a(-.08,2.74,-.34),a(-.14,3.28,-.56),a(-.12,3.72,-.62)];uo(e,i,[.132,.112,.1,.108],12,3,.05,3.6),Ia(e,o,i[3],ut(-.04,.98,-.18),.108,.156,7)}function cd(e,o,t,n,s,a,r){const l=ft(s,a),c=[ut(s,l-.2,a),ut(s,l+r*.35,a),ut(s,l+r*.72,a),ut(s,l+r,a)];uo(e,c,[.3,.22,.12,.028],12,3);const d=19;for(let w=0;w<d;w++){const h=w/(d-1),i=l+it(2.4,r-.18,h),m=it(3.45,.38,Math.pow(h,.9)),f=w<7?8:w<14?7:6,b=w*.68;for(let x=0;x<6;x++){const g=b+x/6*Math.PI*2+A(n,-.18,.18),v=ut(s+Math.cos(g)*.14,i-.04,a+Math.sin(g)*.14),k=ut(Math.cos(g)*.85,.52,Math.sin(g)*.85);je(t,v,k,it(.64,.28,h),it(.24,.13,h),A(n,-.45,.45),.035,A(n,.08,.24))}for(let x=0;x<f;x++){const g=b+x/f*Math.PI*2+A(n,-.07,.07),v=Math.cos(g),k=Math.sin(g),z=-k,M=v,u=ut(s,i,a),y=ut(s+v*m*.56,i-m*.06,a+k*m*.56),S=ut(s+v*m,i+m*.19,a+k*m);qt(e,u,y,it(.052,.02,h),it(.032,.012,h),5),qt(o,u.clone().lerp(y,.18),y.clone().add(ut(0,.03,0)),it(.14,.06,h),it(.11,.045,h),6),qt(o,y.clone().add(ut(0,.03,0)),S.clone().add(ut(0,.04,0)),it(.11,.045,h),it(.042,.018,h),6);const P=Math.max(5,Math.round(m*4.2));for(let T=1;T<=P;T++){const E=T/P,_=E<.56?u.clone().lerp(y,E/.56):y.clone().lerp(S,(E-.56)/.44),I=it(1,.58,E*.72)*it(1,.48,h);for(const G of[-1,1]){const q=ut(v*.64+z*G*.74,A(n,.24,.58),k*.64+M*G*.74);je(t,_,q,A(n,.34,.48)*I,A(n,.14,.2)*I,A(n,-.55,.55),.03,A(n,.08,.3));const R=ut(v*.42+z*G*.46,A(n,.72,1.08),k*.42+M*G*.46);je(t,_.clone().add(ut(0,.03,0)),R,A(n,.24,.36)*I,A(n,.11,.16)*I,A(n,-.7,.7),.025,A(n,.1,.34))}}for(let T=0;T<4;T++){const E=ut(v*.78+z*(T-1.5)*.36,A(n,.55,.98),k*.78+M*(T-1.5)*.36);je(t,S,E,it(.38,.2,h),it(.15,.09,h),A(n,-.45,.45),.025,A(n,.1,.32))}}}const p=ut(s,l+r-.22,a);qt(o,p,p.clone().add(ut(0,.65,0)),.075,.014,6);for(let w=0;w<10;w++){const h=w*2.39996+n()*.22,i=p.clone().add(ut(Math.cos(h)*.05,w*.06,Math.sin(h)*.05)),m=ut(Math.cos(h)*.32,1,Math.sin(h)*.32);je(t,i,m,A(n,.26,.38),A(n,.1,.15),A(n,-.45,.45),.02,A(n,.08,.28))}}function id(e,o,t,n,s,a,r,l,c){const d=ft(n,s),p=A(t,-.07,.07),w=A(t,-.07,.07),h=t()*Math.PI*2,i=10,m=[0,.16,.38,.58,.75,.87,.94],f=[.94,.98,.94,.82,.64,.38,.18],b=[];for(let u=0;u<m.length;u++){const y=m[u],S=u===0?d-.22:d+a*y,P=n+p*y,T=s+w*y,E=r*f[u],_=[];for(let I=0;I<i;I++){const G=I/i*Math.PI*2+h*.25,q=1+.08*Math.sin(G*2+h+y*3.1)+.05*Math.cos(G*3-h*1.4+y*4.5),R=E*q;_.push([P+Math.cos(G)*R,S,T+Math.sin(G)*R])}b.push(_)}for(let u=0;u+1<b.length;u++){const y=b[u],S=b[u+1];for(let P=0;P<i;P++){const T=(P+1)%i;e.quad(y[T],y[P],S[P],S[T])}}const x=[n+p*.97,d+a*.97,s+w*.97],g=b[b.length-1],v=[0,1,0],k=e.vertex(x,v,0,0);for(let u=0;u<i;u++){const y=(u+1)%i,S=e.vertex(g[y],v,0,0),P=e.vertex(g[u],v,0,0);e.tri(k,S,P)}const z=12;for(let u=0;u<z;u++){const y=.06+u/(z-1)*.88,S=d+a*y,P=n+p*y,T=s+w*y,E=y<.36?it(.95,.98,y/.36):it(.98,.22,Math.pow((y-.36)/.64,1.25)),_=r*E,I=8;for(let G=0;G<I;G++){const q=h+u*.48+G/I*Math.PI*2+A(t,-.18,.18),R=Math.cos(q),D=Math.sin(q),W=R*l+D*c>-.15?4:1,C=ut(P+R*_*.9,S,T+D*_*.9),B=-D,O=R;for(let F=0;F<W;F++){const V=C.clone().add(ut(B*A(t,-.16,.16)+R*A(t,-.04,.05),A(t,-.2,.22),O*A(t,-.16,.16)+D*A(t,-.04,.05))),U=ut(R*A(t,.36,.72)+B*A(t,-.34,.34),A(t,.65,1.08),D*A(t,.36,.72)+O*A(t,-.34,.34)),$=it(.37,.23,y)*A(t,.84,1.18),H=$*A(t,.44,.58);je(o,V,U,$,H,A(t,-.75,.75),$*.09,A(t,.1,.46))}}}const M=ut(n+p*.94,d+a*.92,s+w*.94);for(let u=0;u<12;u++){const y=u*2.39996+t()*.35,S=r*A(t,.06,.24),P=M.clone().add(ut(Math.cos(y)*S,A(t,-.14,.16),Math.sin(y)*S)),T=ut(Math.cos(y)*A(t,.28,.55),A(t,.75,1.05),Math.sin(y)*A(t,.28,.55)),E=A(t,.23,.33);je(o,P,T,E,E*A(t,.46,.6),A(t,-.8,.8),E*.09,A(t,.12,.44))}}function Ri(e,o,t,n,s,a=0){const r=o(e.base.ironGreen),l=o(e.base.steel),c=o(e.base.ceramicWhite),d=ft(t,n)+a;qt(r,ut(t,d-.18-a,n),ut(t,d+.04,n),.075,.075,8),Ae(r,t,n,1,0,-.14,.14,-.14,.14,d-.02,d+.035);for(const m of[-.1,.1])for(const f of[-.1,.1])qt(l,ut(t+m,d+.03,n+f),ut(t+m,d+.055,n+f),.012,.012,6);const p=d+s-.56;qt(r,ut(t,d+.035,n),ut(t,d+.52,n),.095,.068,10),qt(r,ut(t,d+.52,n),ut(t,p,n),.056,.038,10),qt(r,ut(t,d+.49,n),ut(t,d+.55,n),.088,.078,10);const w=p+.09,h=w+.28,i=h+.19;qt(r,ut(t,p,n),ut(t,w,n),.065,.14,6),qt(c,ut(t,w,n),ut(t,h,n),.135,.195,6);for(let m=0;m<6;m++){const f=m/6*Math.PI*2;qt(r,ut(t+Math.cos(f)*.142,w,n+Math.sin(f)*.142),ut(t+Math.cos(f)*.202,h,n+Math.sin(f)*.202),.011,.011,4)}qt(r,ut(t,h,n),ut(t,i,n),.25,.025,6),qt(r,ut(t,i,n),ut(t,i+.08,n),.024,.008,6)}function Wi(e,o,t,n,s=.87){const a=o(e.redStripe),r=o(e.base.ironBlack),l=ft(t,n);ar(r,t,l,n,[[.094,-.14],[.092,.015],[.086,.035],[.075,.045]],20,1,.2);const c=.074;ar(a,t,l,n,[[c,.01],[c,s*.34],[c,s*.69],[c,s-.042],[c*.94,s-.022],[c*.72,s-.007],[c*.36,s],[0,s+.004]],20,1,s)}function Ci(e,o,t,n,s=0){const a=o(e.base.painted),r=o(e.base.lifeRing),l=o(e.redStripe),c=o(e.base.ironBlack),d=o(e.base.steel),p=n[0]-t[0],w=n[1]-t[1],h=Math.hypot(p,w)||1,i=p/h,m=w/h,f=ft(t[0],t[1]),b=ft(n[0],n[1]);Ae(c,t[0],t[1],i,m,-.21,.21,-.19,.19,f-.12,f+.08),Ae(a,t[0],t[1],i,m,-.19,.19,-.17,.17,f+.08,f+1.04),Ae(r,t[0],t[1],i,m,-.2,.2,-.18,.18,f+1.04,f+1.12),qt(d,ut(t[0]-m*.17,f+.95,t[1]+i*.17),ut(t[0]-m*.25,f+.95,t[1]+i*.25),.075,.068,12);const x=-m,g=i,v=.21,k=ut(t[0]+x*v+i*.05,f+.95,t[1]+g*v+m*.05),z=ut(n[0]+x*v-i*.02,b+.95,n[1]+g*v-m*.02),M=k.distanceTo(z),u=t[0]+x*v,y=f+.95,S=t[1]+g*v,P=s*Math.PI/180,T=Math.cos(P),E=Math.sin(P),_=s>0?0:(b-f)/Math.max(.1,M),I=(H,at,rt)=>[u+i*(H*T-at*E)+x*rt,y+H*E+at*T+H*_,S+m*(H*T-at*E)+g*rt],G=2,q=2+M+.04,R=I(-.04,-.045,-.024),D=I(M,-.045,-.024),j=I(M,-.045,.024),W=I(-.04,-.045,.024),C=I(-.04,.045,-.024),B=I(M,.045,-.024),O=I(M,.045,.024),F=I(-.04,.045,.024);l.quadUV(W,j,O,F,[G,0],[q,0],[q,.09],[G,.09]),l.quadUV(D,R,C,B,[q,0],[G,0],[G,.09],[q,.09]),l.quadUV(F,O,B,C,[G,0],[q,0],[q,.05],[G,.05]),l.quadUV(R,D,j,W,[G,0],[q,0],[q,.05],[G,.05]),l.quadUV(j,D,B,O,[q,0],[q+.05,0],[q+.05,.09],[q,.09]),l.quadUV(R,W,F,C,[G,0],[G+.05,0],[G+.05,.09],[G,.09]);const V=n[0]+x*v,U=n[1]+g*v,$=ft(V,U);Ae(d,V,U,i,m,-.11,.11,-.11,.11,$-.1,$+.025),Ae(r,V,U,i,m,-.04,.04,-.04,.04,$+.025,$+.91),qt(r,ut(V,$+.9,U),ut(V+x*.075,$+1.03,U+g*.075),.018,.014,6),qt(r,ut(V,$+.9,U),ut(V-x*.075,$+1.03,U-g*.075),.018,.014,6),Ae(c,V,U,i,m,-.09,-.04,-.04,.04,$+.52,$+.64)}function ld(e,o,t){const n=o(e.carPaint),s=o(e.carGlass),a=o(e.tyre),r=o(e.base.steel),l=o(e.base.ironBlack),c=o(e.base.ceramicWhite),d=o(e.base.lifeRing),p=t.length,w=t.width,h=t.height,i=Math.cos(t.angle),m=Math.sin(t.angle),f=-m,b=i,x=p*.31,g=ft(t.x-i*x,t.z-m*x),v=ft(t.x+i*x,t.z+m*x),k=jt=>it(g,v,jt/(2*x)+.5),z=(jt,Mt,d0)=>[t.x+i*jt+f*d0,k(jt)+Mt,t.z+m*jt+b*d0],M=(jt,Mt,d0,Kt,Lt)=>[z(jt,Lt,d0),z(Mt,Lt,d0),z(Mt,Lt,Kt),z(jt,Lt,Kt)],u=(jt,Mt,d0=!0)=>{const Kt=Mt.length,Lt=Mt[0].length,Qt=Array.from({length:Kt},()=>Array.from({length:Lt},()=>[0,0,0])),Nt=(tt,nt,gt)=>{const J=Mt[tt+1][nt],pt=Mt[tt][nt],_t=Mt[tt+1][gt],yt=pt[0]-J[0],kt=pt[1]-J[1],At=pt[2]-J[2],Xt=_t[0]-J[0],Ft=_t[1]-J[1],a0=_t[2]-J[2],s0=kt*a0-At*Ft,Ot=At*Xt-yt*a0,o0=yt*Ft-kt*Xt;for(const[x0,b0]of[[tt+1,nt],[tt,nt],[tt,gt],[tt+1,gt]])Qt[x0][b0][0]+=s0,Qt[x0][b0][1]+=Ot,Qt[x0][b0][2]+=o0};for(let tt=0;tt+1<Kt;tt++)for(let nt=0;nt+1<Lt;nt++)Nt(tt,nt,nt+1);const Y=jt.vertexCount;for(let tt=0;tt<Kt;tt++)for(let nt=0;nt<Lt;nt++){const gt=Qt[tt][nt],J=Math.hypot(gt[0],gt[1],gt[2])||1;jt.vertex(Mt[tt][nt],[gt[0]/J,gt[1]/J,gt[2]/J],tt/Math.max(1,Kt-1),nt/Math.max(1,Lt-1))}for(let tt=0;tt+1<Kt;tt++)for(let nt=0;nt+1<Lt;nt++){const gt=Y+(tt+1)*Lt+nt,J=Y+tt*Lt+nt,pt=Y+tt*Lt+(nt+1),_t=Y+(tt+1)*Lt+(nt+1);jt.tri(gt,J,pt),jt.tri(gt,pt,_t)}if(d0)for(let tt=0;tt+1<Kt;tt++)jt.quad(Mt[tt+1][Lt-1],Mt[tt][Lt-1],Mt[tt][0],Mt[tt+1][0]);const K=(tt,nt)=>{let gt=0,J=0,pt=0;for(const Xt of tt)gt+=Xt[0],J+=Xt[1],pt+=Xt[2];const _t=[gt/Lt,J/Lt,pt/Lt],yt=nt?[i,0,m]:[-i,0,-m],kt=jt.vertex(_t,yt,0,0),At=jt.vertexCount;for(let Xt=0;Xt<Lt;Xt++){const Ft=nt?Kt-1:0,a0=Qt[Ft][Xt],s0=Math.hypot(a0[0],a0[1],a0[2])||1;let Ot=yt[0]*.65+a0[0]/s0*.35,o0=yt[1]*.65+a0[1]/s0*.35,x0=yt[2]*.65+a0[2]/s0*.35;const b0=Math.hypot(Ot,o0,x0)||1;jt.vertex(tt[Xt],[Ot/b0,o0/b0,x0/b0],0,0)}for(let Xt=0;Xt<Lt;Xt++){const Ft=(Xt+1)%Lt;nt?jt.tri(kt,At+Xt,At+Ft):jt.tri(kt,At+Ft,At+Xt)}};K(Mt[0],!1),K(Mt[Kt-1],!0)},y=(jt,Mt,d0,Kt,Lt,Qt,Nt,Y,K,tt,nt,gt,J)=>[z(jt,Mt,-d0),z(jt,Kt,-Lt),z(jt,Qt,-Nt),z(jt,Y,-K),z(jt,tt,-nt),z(jt,gt,-J),z(jt,gt,J),z(jt,tt,nt),z(jt,Y,K),z(jt,Qt,Nt),z(jt,Kt,Lt),z(jt,Mt,d0)],S=h>1.53,P=h<=1.47,T=S?.325:.295,E=.2,_=w*.5,I=p*.5,G=S?.24:.2,q=S?.92:.83,R=S?.86:.76,D=S?.66:.57,j=S?.92:P?.86:.81;for(const jt of[-1,1]){const Mt=jt*x,d0=k(Mt)+T;for(const Kt of[-1,1]){const Lt=Kt*(_-.018),Qt=Lt-Kt*E,Nt=ut(t.x+i*Mt+f*Qt,d0,t.z+m*Mt+b*Qt),Y=ut(t.x+i*Mt+f*Lt,d0,t.z+m*Mt+b*Lt);qt(a,Nt,Y,T,T,18);const K=Lt+Kt*.016,tt=Qt-Kt*.035;qt(l,ut(t.x+i*Mt+f*tt,d0+.022,t.z+m*Mt+b*tt),ut(t.x+i*Mt+f*K,d0+.022,t.z+m*Mt+b*K),T*1.13,T*1.09,16);const nt=ut(t.x+i*Mt+f*(Lt-Kt*.006),d0,t.z+m*Mt+b*(Lt-Kt*.006)),gt=ut(t.x+i*Mt+f*(Lt+Kt*.015),d0,t.z+m*Mt+b*(Lt+Kt*.015));qt(r,nt,gt,T*.68,T*.6,16);const J=ut(t.x+i*Mt+f*(Lt+Kt*.022),d0,t.z+m*Mt+b*(Lt+Kt*.022));qt(l,gt,J,T*.22,T*.16,10)}}Po(l,M(-I+.14,I-.14,-_+.16,_-.16,G-.04),M(-I+.1,I-.1,-_+.1,_-.1,G+.08)),n.seed=t.seed;const W=I*.43,C=P||S?-I+.28:-I*.64,B=it(W,I-.22,.38),O=it(W,I-.16,.74),F=[y(-I,G+.1,_*.64,G+.17,_*.76,.52,_*.81,j-.16,_*.78,j-.06,_*.7,j-.03,_*.48),y(-I+.13,G+.03,_*.82,G+.09,_*.93,.55,_*.97,j-.09,_*.94,j-.01,_*.86,j+.02,_*.66),y(C,G,_*.89,G+.06,_*.97,.56,_,q-.08,_*.98,q,_*.91,q+.03,_*.72),y(it(C,W,.34),G,_*.9,G+.06,_*.98,.55,_,q-.08,_*.98,q,_*.91,q+.025,_*.74),y(it(C,W,.72),G,_*.9,G+.06,_*.98,.55,_,q-.08,_*.97,q-.01,_*.9,q+.02,_*.72),y(W,G,_*.89,G+.06,_*.97,.54,_,R-.06,_*.96,R+.01,_*.88,R+.055,_*.62),y(B,G+.01,_*.88,G+.07,_*.96,.51,_*.98,it(R,D,.3)-.05,_*.93,it(R,D,.28),_*.84,it(R,D,.24)+.048,_*.56),y(O,G+.02,_*.84,G+.08,_*.92,.47,_*.94,it(R,D,.74)-.04,_*.88,it(R,D,.74)+.01,_*.78,it(R,D,.72)+.045,_*.5),y(I-.13,G+.04,_*.76,G+.1,_*.86,.44,_*.89,D-.02,_*.82,D+.025,_*.72,D+.04,_*.44),y(I,G+.09,_*.58,G+.15,_*.69,.41,_*.74,D-.07,_*.68,D-.03,_*.58,D-.015,_*.34)];u(n,F,!0);const V=I*.06,U=S?-I+.34:P?-I+.42:-I*.44,$=it(U,V,.52),H=S?-I+.14:P?-I+.16:-I*.64,at=W-.01,rt=_*.88,wt=_*.69,Tt=_*.5,Rt=h-.06,t0=(jt,Mt,d0,Kt,Lt,Qt,Nt)=>[z(jt,Mt,-Lt),z(jt,d0,-Qt),z(jt,Kt,-Nt),z(jt,Kt,Nt),z(jt,d0,Qt),z(jt,Mt,Lt)],mt=it(q,Rt,.54),n0=it(rt,wt,.46)+.025;u(s,[t0(H,q-.02,q+.04,q+.08,rt*.82,rt*.78,rt*.7),t0(it(H,U,.65),q-.02,it(q,Rt,.48),it(q,Rt,.82),rt*.94,n0*.94,wt*.96),t0(U+.06,q-.02,mt,Rt-.008,rt,n0,wt),t0($,q-.02,mt+.01,Rt+.006,rt,n0+.01,wt+.008),t0(V-.04,q-.02,mt,Rt-.01,rt*.98,n0*.98,wt*.98),t0(it(V,at,.58),q-.02,it(q,Rt,.36),it(q,Rt,.56),rt*.94,rt*.86,wt*.95),t0(at,q-.02,q+.03,q+.06,rt*.84,rt*.78,rt*.68)],!1);const h0=(jt,Mt,d0,Kt,Lt)=>[z(jt,Mt-.018,-Kt),z(jt,Mt,-Kt*.94),z(jt,it(Mt,d0,.68),-it(Kt,Lt,.55)),z(jt,d0,-Lt),z(jt,d0,Lt),z(jt,it(Mt,d0,.68),it(Kt,Lt,.55)),z(jt,Mt,Kt*.94),z(jt,Mt-.018,Kt)];u(n,[h0(U-.04,Rt-.018,h-.038,wt*.98,Tt*.92),h0(U+.18,Rt+.002,h-.006,wt+.014,Tt+.02),h0($,Rt+.012,h+.008,wt+.018,Tt+.025),h0(V-.16,Rt+.004,h-.008,wt+.012,Tt+.015),h0(V+.04,Rt-.02,h-.044,wt*.97,Tt*.9)],!0);for(const jt of[-1,1]){const Mt=jt*(rt*.85),d0=jt*(wt*.96),Kt=jt*(rt*.96),Lt=jt*(wt*.98);qt(n,ut(...z(at,q-.01,Mt)),ut(...z(V,Rt,d0)),.032,.026,8);const Qt=it(U,V,.5);qt(l,ut(...z(Qt,q-.01,Kt)),ut(...z(Qt,Rt,Lt)),.03,.026,8),qt(n,ut(...z(H+.05,q-.01,Kt)),ut(...z(U+.04,Rt,Lt)),.052,.042,8);const Nt=W-.16,Y=ut(...z(Nt,q+.01,jt*(_*.91))),K=ut(...z(Nt-.03,q+.048,jt*(_+.1)));qt(l,Y,K,.016,.014,6);const tt=Math.min(jt*(_+.03),jt*(_+.14)),nt=Math.max(jt*(_+.03),jt*(_+.14)),gt=Math.min(jt*(_+.045),jt*(_+.125)),J=Math.max(jt*(_+.045),jt*(_+.125));Po(n,M(Nt-.08,Nt+.02,tt,nt,q+.018),M(Nt-.06,Nt+.01,gt,J,q+.095))}Po(l,M(I-.09,I-.002,-.44,.44,G+.08),M(I-.1,I+.004,-.4,.4,G+.18)),Po(l,M(I-.09,I+.005,-.33,.33,D-.155),M(I-.11,I-.008,-.3,.3,D-.055));for(const jt of[-1,1]){const Mt=jt*.33,d0=jt*(_*.77),Kt=jt*(_*.95),Lt=Math.min(Mt,d0),Qt=Math.max(Mt,d0),Nt=D-.135,Y=D-.048;Po(l,M(I-.11,I+.002,Lt,Qt,Nt-.014),M(I-.13,I-.012,Lt,Qt,Y+.014));const K=jt>0?[z(I+.008,Nt,Mt),z(I-.045,Nt+.01,d0)]:[z(I-.045,Nt+.01,d0),z(I+.008,Nt,Mt)],tt=jt>0?[z(I-.012,Y,Mt),z(I-.07,Y+.015,d0)]:[z(I-.07,Y+.015,d0),z(I-.012,Y,Mt)];c.quad(K[1],K[0],tt[0],tt[1]);const nt=z(I-.045,Nt+.01,d0),gt=z(I-.23,Nt+.042,Kt),J=z(I-.07,Y+.015,d0),pt=z(I-.26,Y+.048,Kt);jt>0?c.quad(gt,nt,J,pt):c.quad(nt,gt,pt,J);const _t=jt*(_*.81),yt=jt*(_*.965),kt=j-.21,At=j-.09,Xt=Math.min(Mt,_t),Ft=Math.max(Mt,_t);Po(l,M(-I-.006,-I+.08,Xt,Ft,kt-.012),M(-I+.006,-I+.095,Xt,Ft,At+.012));const a0=z(-I-.01,kt,Mt),s0=z(-I+.042,kt+.01,_t),Ot=z(-I+.01,At,Mt),o0=z(-I+.064,At+.01,_t);jt>0?d.quad(a0,s0,o0,Ot):d.quad(s0,a0,Ot,o0);const x0=z(-I+.23,kt+.025,yt),b0=z(-I+.24,At+.025,yt);jt>0?d.quad(s0,x0,b0,o0):d.quad(x0,s0,o0,b0)}Po(l,M(-I-.002,-I+.09,-_*.6,_*.6,G+.08),M(-I+.008,-I+.1,-_*.64,_*.64,G+.17)),Po(c,M(I-.025,I+.01,-.23,.23,G+.16),M(I-.03,I+.008,-.23,.23,G+.255)),Po(c,M(-I-.01,-I+.025,-.23,.23,G+.2),M(-I-.008,-I+.03,-.23,.23,G+.295))}function _1(e,o,t,n,s,a,r,l,c,d,p){const w=t(e),h=t(o.base.ironBlack),i=t(o.tyre),m=-r,f=a,b=p??ft(n,s),x=l*.5,g=c*.5;for(const k of[-1,1])for(const z of[-1,1]){const M=n+a*k*(x-.16)+m*z*(g-.16),u=s+r*k*(x-.16)+f*z*(g-.16);qt(i,ut(M-a*.03,b+.1,u-r*.03),ut(M+a*.03,b+.1,u+r*.03),.1,.1,8)}const v=(k,z,M)=>[n+a*k+m*M,b+z,s+r*k+f*M];Po(w,[v(-x+.07,.18,-g+.07),v(x-.07,.18,-g+.07),v(x-.07,.18,g-.07),v(-x+.07,.18,g-.07)],[v(-x+.02,d-.16,-g+.02),v(x-.02,d-.16,-g+.02),v(x-.02,d-.16,g-.02),v(-x+.02,d-.16,g-.02)]),Ae(w,n,s,a,r,-x-.02,x+.02,-g-.02,g+.02,b+d-.16,b+d-.08),Po(w,[v(-x,d-.08,-g),v(x,d-.08,-g),v(x,d-.08,g),v(-x,d-.08,g)],[v(-x+.1,d,-g+.08),v(x-.1,d,-g+.08),v(x-.1,d,g-.08),v(-x+.1,d,g-.08)]);for(const k of[-1,1])qt(h,ut(n+a*k*(x-.02),b+d*.56,s+r*k*(x-.02)),ut(n+a*k*(x+.07),b+d*.56,s+r*k*(x+.07)),.032,.028,6);Ae(h,n,s,a,r,-x*.6,x*.6,g+.01,g+.05,b+d-.14,b+d-.1)}function hd(e,o,t,n,s,a){const r=o(e.greenIgloo),l=o(e.base.ironBlack),c=o(e.base.steel),d=ft(t,n);qt(l,ut(t,d-.08,n),ut(t,d+.1,n),.74,.72,12);const p=[[.08,.73],[.62,.71],[1.08,.63],[1.38,.45],[1.56,.24],[1.64,.08]];for(let m=0;m+1<p.length;m++)qt(r,ut(t,d+p[m][0],n),ut(t,d+p[m+1][0],n),p[m][1],p[m+1][1],12);qt(c,ut(t,d+1.63,n),ut(t,d+1.78,n),.06,.04,8);const w=Math.hypot(s,a)||1,h=s/w,i=a/w;qt(l,ut(t+h*.56,d+1.16,n+i*.56),ut(t+h*.69,d+1.2,n+i*.69),.14,.13,10)}function dd(e,o,t,n,s,a){const r=o(e.base.timberBench),l=o(e.base.ironBlack),c=ft(t,n),d=Math.hypot(s,a)||1,p=s/d,h=a/d,i=-p,m=1.55;for(let f=0;f<4;f++){const b=-.15+f*.105;Ae(r,t,n,h,i,-m*.5,m*.5,b-.044,b+.044,c+.425,c+.458)}for(let f=0;f<3;f++){const b=-.22-f*.025,x=c+.54+f*.115;Ae(r,t,n,h,i,-m*.5,m*.5,b-.016,b+.016,x,x+.088)}for(const f of[-m*.5+.14,m*.5-.14])Ae(l,t,n,h,i,f-.024,f+.024,.15,.2,c-.08,c+.44),Ae(l,t,n,h,i,f-.024,f+.024,-.25,-.2,c-.08,c+.86),Ae(l,t,n,h,i,f-.02,f+.02,-.22,.19,c+.39,c+.43),Ae(l,t,n,h,i,f-.022,f+.022,-.22,.18,c+.61,c+.645),Ae(l,t,n,h,i,f-.018,f+.018,.14,.18,c+.43,c+.62)}function fd(e,o,t,n,s,a){const r=o(e.base.steel),l=o(e.base.ceramicWhite),c=o(e.base.ironBlack),d=o(e.carGlass),p=ft(t,n),w=Math.hypot(s,a)||1,h=s/w,i=a/w,m=i,f=-h,b=3.25;qt(r,ut(t,p-.15,n),ut(t,p+b,n),.042,.036,10);const x=p+.84,g=p+2.28;Ae(r,t,n,m,f,-.37,.37,.04,.072,x-.02,g+.02),Ae(l,t,n,m,f,-.34,.34,.072,.08,x,g),Ae(l,t,n,m,f,-.34,.34,.032,.04,x,g),Ae(c,t,n,m,f,-.055,.055,.02,.14,p+2.7,p+2.79);const v=p+b;qt(c,ut(t,v-.02,n),ut(t+h*.42,v+.13,n+i*.42),.034,.028,6);const k=t+h*.44,z=n+i*.44,M=v+.14,u=(y,S,P)=>[k+m*y+h*P,M+S+P*.3,z+f*y+i*P];Po(c,[u(-.14,-.025,-.34),u(.14,-.025,-.34),u(.14,-.025,.34),u(-.14,-.025,.34)],[u(-.14,.025,-.34),u(.14,.025,-.34),u(.14,.025,.34),u(-.14,.025,.34)]),Po(d,[u(-.12,.025,-.31),u(.12,.025,-.31),u(.12,.025,.31),u(-.12,.025,.31)],[u(-.12,.034,-.31),u(.12,.034,-.31),u(.12,.034,.31),u(-.12,.034,.31)]),Po(l,[u(-.1,-.034,.02),u(.1,-.034,.02),u(.1,-.034,.3),u(-.1,-.034,.3)],[u(-.1,-.024,.02),u(.1,-.024,.02),u(.1,-.024,.3),u(-.1,-.024,.3)])}function ud(e,o,t,n,s,a){const r=o(e.base.steel),l=o(e.disabledBlue),c=o(e.sign("wheelchair")),d=ft(t,n),p=Math.hypot(s,a)||1,w=s/p,h=a/p,i=h,m=-w,f=2.15;qt(r,ut(t,d-.14,n),ut(t,d+f,n),.032,.03,12);const b=.25,x=d+f-.5,g=d+f;Ae(r,t,n,i,m,-b,b,.024,.042,x,g),Ae(l,t,n,i,m,-.242,b-.008,.042,.05,x+.008,g-.008);const v=(z,M,u)=>[t+i*z+w*u,M,n+m*z+h*u],k=b-.008;c.quadUV(v(-k,x+.008,.052),v(k,x+.008,.052),v(k,g-.008,.052),v(-k,g-.008,.052),[0,0],[1,0],[1,1],[0,1])}function pd(e,o){var d;const t=v0(39601),n=o(e.base.bark),s=o(e.base.palmBark),a=o(e.base.timberGreen),r=o(e.base.foliageCore),l=o(e.leaf),c=vr(t,.55,(p,w,h,i,m)=>qt(n,p,w,h,i,m),(p,w,h,i,m,f,b)=>xr(l,p,w,h,i,m,f,b));{const[p,w]=X1,h=.16;ji(r,l,t,p,w,4.45,.85,.78,36,h,.14,.4);const i=En.island.tallPalm;An(s,a,l,t,i.x,i.z,i.height,18);const m=En.island.euphorbia;nd(n,a,t,m.x,m.z,m.height,h);for(const f of En.island.plants){const[b,x]=f.at;Os(s,a,l,t,b,x,f.scale,h)}for(const[f,b,x]of[[p+1.55,w-1.25,.95],[p-1.35,w+1.85,.85],[p+2,w+.15,.8]])Hr(n,l,t,f,b,x,h)}{const p=En.centreRowPalms.items,w=[9.6,10.6,9.1,11,8.6,10.1];for(let M=0;M<a1.length;M++){const[u,y]=a1[M],S=(d=p[M])==null?void 0:d.at,P=Number.isFinite(u)?u:S?S[0]:-80,T=Number.isFinite(y)?y:S?S[1]:-30;An(s,a,l,t,P,T,w[M%w.length],16)}Ys(r,l,t,[ae(123,-1.35),ae(126.2,-1.35),ae(129.3,-1.35)],.76,1.24,!1,.56,.16,.44,0),Ys(r,l,t,[ae(129,-1.35),ae(129,-3.1),ae(129,-4.85)],.72,.94,!1,.56,.1,.34,0);const h=Ds.junctionLawn,[i,m]=ae(h.pollardedTree.s,h.pollardedTree.o);rd(n,t,i,m);{const[M,u]=ae(129.6,-6.4),y=ft(M,u),S=(I,G,q)=>ut(M+I,y+G,u+q);uo(n,[S(0,-.18,0),S(.05,.55,.04),S(.09,1.25,-.02),S(.02,1.85,-.06)],[.18,.145,.132,.125],12,2,.04,.7);const P=S(.02,1.85,-.06),T=[.2,1.85,3.45,5.05];for(const I of T){const G=A(t,.95,1.35),q=P.clone().add(ut(Math.cos(I)*G*.55,A(t,.45,.72),Math.sin(I)*G*.55)),R=P.clone().add(ut(Math.cos(I)*G,A(t,.95,1.32),Math.sin(I)*G));uo(n,[P,q,R],[.095,.062,.028],8,2),$s(r,R.x,R.y+.12,R.z,.55,.36,.55,8,5);for(let D=0;D<18;D++){const j=D*2.39996+t()*.4,W=A(t,-.25,.85),C=Math.cos(W),B=ut(Math.cos(j)*C,Math.sin(W),Math.sin(j)*C),O=R.clone().addScaledVector(B,A(t,.12,.58)),F=A(t,.24,.36);je(l,O,B,F,F*.58,A(t,-1,1),.03,A(t,.38,.78))}}$s(r,M,y+3.2,u,.92,.42,.92,10,6);for(let I=0;I<26;I++){const G=I*2.39996+t()*.35,q=A(t,.15,1.45),R=ut(M+Math.cos(G)*q,y+A(t,2.85,3.68),u+Math.sin(G)*q),D=ut(Math.cos(G)*.75,A(t,.1,.85),Math.sin(G)*.75),j=A(t,.24,.38);je(l,R,D,j,j*.56,A(t,-1.1,1.1),.03,A(t,.4,.8))}const[E,_]=ae(129.1,-7.2);Xs(a,l,t,E,_,.52)}const[f,b]=ae(h.featheryTree.s,h.featheryTree.o);Gn(n,l,t,f,b,4.6,2.1,.34,.74,.18,5);const[x,g]=ae(h.birdOfParadise.s,h.birdOfParadise.o);Xs(a,l,t,x,g,.8);const[v,k]=Ds.junctionLantern.at,z=Math.max(.14,Ur(v,k)+.055-ft(v,k));Ri(e,o,v,k,Ds.junctionLantern.height,z);for(const M of En.westStripTrees.items){const[u,y]=M.at,S=Ur(u,y);M.kind==="palm"?An(s,a,l,t,u,y,9.4*M.scale,16,S):Gn(n,l,t,u,y,5.8*M.scale,2.5*M.scale,.26,.64,.19,4,S)}for(const[M,u]of[[10,24],[32,46],[54,68],[82,95]])I1(r,n,l,t,[Rn(M,3.65),Rn(u,3.65)],.55,.65,!1,0,.16,.38,Ur)}{const p=o(e.plaster),w=o(e.base.timberDark),h=o(e.base.ironBlack),i=-42.75,m=-41.25,f=7.75,[b,x]=We(0,0),[g,v]=We(0,-1),k=Math.hypot(g-b,v-x)||1,z=(g-b)/k,M=(v-x)/k,u=(G,q)=>{const R=Math.abs(q-G),D=[],j=Math.max(2,Math.round(R/4));for(let F=0;F<=j;F++)D.push(We(it(G,q,F/j),f));Ys(r,l,t,D,1.04,3.65,!1,0,.1,.42,0);const W=G+.4,C=q-.4;if(C<=W)return;const O=Math.max(2,Math.round((C-W)/1.18)+1);for(let F=0;F<O;F++){const V=O>1?F/(O-1):.5,U=it(W,C,V),$=F===0||F===O-1,H=$?.04:A(t,0,.16),[at,rt]=We(U,f+H),wt=5.1+.55*Math.sin(U*.14+.5)+.32*Math.cos(U*.33)+A(t,-.28,.34),Tt=Math.max(4.35,Math.min(6.1,wt)),Rt=$?.6:A(t,.6,.7);id(r,l,t,at,rt,Tt,Rt,z,M)}};u(-98,i-.38),u(m+.38,-11.2);{const G=We(i,f),q=We(m,f),R=q[0]-G[0],D=q[1]-G[1],j=Math.hypot(R,D)||1,W=R/j,C=D/j,B=We((i+m)*.5,f),O=ft(B[0],B[1]);for(const V of[i-.18,m+.18]){const[U,$]=We(V,f-.1),H=ft(U,$);Ae(p,U,$,W,C,-.18,.18,-.2,.2,H-.16,H+2.28),Ae(p,U,$,W,C,-.22,.22,-.24,.24,H+2.28,H+2.36)}const F=9;for(let V=0;V<F;V++){const U=it(-j*.48,j*.48,V/F),$=it(-j*.48,j*.48,(V+.86)/F);Ae(w,B[0],B[1],W,C,U,$,-.028,.028,O+.05,O+2.02)}Ae(w,B[0],B[1],W,C,-j*.49,j*.49,-.045,.045,O+.35,O+.47),Ae(w,B[0],B[1],W,C,-j*.49,j*.49,-.045,.045,O+1.56,O+1.68),Ae(h,B[0],B[1],W,C,j*.34,j*.46,-.06,.06,O+1.02,O+1.12)}const y=[[-36,7.1,11.6,5.1],[-42.7,-4.6,11,4.7],[-51.9,-20.1,10.6,4.5],[-2.2,48.2,12.4,5.4],[1.8,49,11.4,4.9]];for(const[G,q,R,D]of y)ad(n,l,t,G,q,R,D,.34);for(const G of En.eastRoadTrees.items.slice(0,4)){const[q,R]=G.at;Gn(n,l,t,q,R,9.2*G.scale,3.1*G.scale,.22,.52,.24,5)}const[S,P]=[-100.4,-70.6];An(s,a,l,t,S,P,11.2,18,ft(S,P)+.195);const[T,E]=We(2.6,-5.6),[_,I]=We(8.2,-4.4);An(s,a,l,t,T,E,11.8,18),An(s,a,l,t,_,I,10.6,16)}{const p=zo.parterre.corners,[w,h,i,m]=p,f=(w[0]+h[0]+i[0]+m[0])/4,b=(w[1]+h[1]+i[1]+m[1])/4,x=h[0]-w[0],g=h[1]-w[1],v=Math.hypot(x,g)||1,k=x/v,z=g/v,M=m[0]-w[0],u=m[1]-w[1],y=Math.hypot(M,u)||1,S=M/y,P=u/y,T=v*.5,E=y*.5,_=(Y,K)=>[f+k*Y+S*K,b+z*Y+P*K],I=zo.parterre.hedge.inset,G=T-I,q=E-I;I1(r,n,l,t,[_(-G,-q),_(G,-q),_(G,q),_(-G,q)],.55,.65,!0,.04,.14,.36);const[R,D]=zo.parterre.fountain.centre;ji(r,l,t,R,D,zo.parterre.innerRingRadius,.36,.48,28,.04,.14,.36);for(const Y of[-1,1])for(const K of[-1,1]){const tt=[_(Y*(G-1.15),K*(q-1.25)),_(Y*.9,K*(q-1.25)),_(Y*.9,K*3.8),_(Y*(G-1.15),K*1.6)];I1(r,n,l,t,tt,.32,.44,!0,.04,.14,.38);const[nt,gt]=_(Y*(G-2),K*(q-2.3));c.shrub(ut(nt,ft(nt,gt)-.1,gt),Y*2+K,.52,.55,1.68)}const[j,W]=zo.parterre.nwCorner.topiaryAt,C=ft(j,W);qt(n,ut(j,C-.14,W),ut(j,C+.55,W),.13,.1,8),qt(r,ut(j,C+.42,W),ut(j,C+1.38,W),.56,.54,12);for(let Y=0;Y<18;Y++){const K=Y/18*Math.PI*2,tt=C+.48+Y%3*.32;sr(n,l,t,ut(j,tt,W),ut(Math.cos(K),.25,Math.sin(K)).normalize(),.52,.22,.12,4,.12,.34)}const[B,O]=zo.parterre.nwCorner.yuccaAt;Hr(n,l,t,B,O,.72);const F=.18;Ys(r,l,t,[[-50.95,34.25],[-49.35,32.5],[-46.9,31.12],[-45.6,31.72],[-46.55,33.15],[-48.65,34.38],[-50.5,35.12]],.44,.58,!0,F,.12,.38,2),Ys(r,l,t,[[-58.65,32.25],[-57.38,31.75],[-55.62,33.05],[-54.18,34.95],[-54.72,36.08],[-56.65,35.12],[-58.32,33.7]],.44,.58,!0,F,.12,.38,2);for(const Y of En.southEnd.plants){const[K,tt]=Y.at;Y.kind==="norfolk_pine"?cd(n,r,l,t,K,tt,13.5):Y.kind==="fan_palm"?Os(s,a,l,t,K,tt,Y.scale,F):Y.kind==="bird_of_paradise"?Xs(a,l,t,K,tt,Y.scale*1.12,F):An(s,a,l,t,K,tt,9.2*Y.scale,16,ft(K,tt)+F)}Xs(a,l,t,-47.4,32.2,1.18,F),Xs(a,l,t,-48.6,33.3,1.05,F),Os(s,a,l,t,-49.7,33.6,.88,F),Os(s,a,l,t,-55.4,34.6,.86,F),Hr(n,l,t,-47,32.5,.78,F);const $=zo.courtyard;Gn(n,l,t,$.shadeTree.at[0],$.shadeTree.at[1],7.4,3.4,.26,.66,.24,5),An(s,a,l,t,$.officePalm.at[0],$.officePalm.at[1],10.6,16);for(const Y of $.southPalms)Os(s,a,l,t,Y.at[0],Y.at[1],Y.scale);const[H,at]=Ye.binYard.front,rt=at[0]-H[0],wt=at[1]-H[1],Tt=Math.hypot(rt,wt)||1,Rt=rt/Tt,t0=wt/Tt,mt=-.8547,n0=.5191,h0=(Y,K)=>[H[0]+Rt*Y+mt*K,H[1]+t0*Y+n0*K],jt=ft((H[0]+at[0])*.5,(H[1]+at[1])*.5),Mt=jt+2.72;for(const[Y,K]of[[3.75,.34],[10.4,-.32]]){const[tt,nt]=h0(Y,K),[gt,J]=h0(Y+.15,K*.6),[pt,_t]=h0(Y+.3,.02),yt=ut(tt,ft(tt,nt)-.16,nt),kt=ut(gt,jt+1.35,J),At=ut(pt,Mt+.12,_t);uo(n,[yt,kt,At],[.09,.068,.05],10,2)}{const[K,tt]=h0(.25,.04);let nt=ut(K,Mt+.12,tt);for(let gt=1;gt<=12;gt++){const J=it(.25,13.85,gt/12),[pt,_t]=h0(J,.05+.08*Math.sin(J*1.1)),yt=ut(pt,Mt+.12+.07*Math.cos(J*1.4),_t);qt(n,nt,yt,.042,.034,6),nt=yt}}const d0=36;for(let Y=0;Y<d0;Y++){const K=Y/(d0-1),tt=it(.28,13.82,K),[nt,gt]=h0(tt,.1+.07*Math.sin(tt*1.35)),J=Math.exp(-Math.pow((tt-4.8)/2.6,2))*.14,pt=.8+.15*Math.sin(tt*.85+.3)+.1*Math.cos(tt*1.95-.6)+J+A(t,-.05,.05),_t=Math.max(.62,Math.min(1.12,pt)),yt=A(t,.44,.62);$s(r,nt+mt*.06,Mt+_t*.36,gt+n0*.06,.34,_t*.42,.34,8,5);for(let At=0;At<32;At++){const Xt=At*2.39996+t()*.45,Ft=A(t,-.12,.96),a0=Math.cos(Ft),s0=ut(Math.cos(Xt)*a0,Math.sin(Ft),Math.sin(Xt)*a0),Ot=A(t,-.34,.34),o0=A(t,-.32,yt*.82),x0=A(t,.02,_t*.92),b0=ut(nt+Rt*Ot+mt*o0,Mt+x0,gt+t0*Ot+n0*o0),U0=At%6===0,T0=U0?A(t,.12,.17):A(t,.14,.2);je(l,b0,s0,T0,T0*A(t,.62,.78),A(t,-1.3,1.3),T0*.13,U0?A(t,1.06,1.44):A(t,.22,.62))}const kt=.44+.08*Math.sin(tt*1.4+.9)+A(t,-.05,.06);for(let At=0;At<16;At++){const Xt=(At+A(t,.05,.95))/16,Ft=-Xt*kt,a0=it(.4,.16,Xt)+A(t,-.05,.07),s0=A(t,-.26,.26),Ot=ut(nt+Rt*s0+mt*a0,Mt+.14+Ft,gt+t0*s0+n0*a0),o0=ut(mt*A(t,.32,.78)+Rt*A(t,-.45,.45),A(t,-.96,-.22),n0*A(t,.32,.78)+t0*A(t,-.45,.45)),x0=At%6===1,b0=x0?A(t,.11,.16):A(t,.13,.19);je(l,Ot,o0,b0,b0*A(t,.6,.76),A(t,-1.1,1.1),b0*.13,x0?A(t,1.06,1.44):A(t,.22,.6))}for(let At=0;At<7;At++){const Xt=(At+.5)/7,Ft=ut(nt-mt*A(t,.18,.36)+Rt*A(t,-.22,.22),Mt+.14-Xt*.36,gt-n0*A(t,.18,.36)+t0*A(t,-.22,.22)),a0=ut(-mt*.55+Rt*A(t,-.35,.35),A(t,-.75,.15),-n0*.55+t0*A(t,-.35,.35)),s0=At===0,Ot=A(t,.13,.19);je(l,Ft,a0,Ot,Ot*.68,A(t,-1,1),Ot*.12,s0?A(t,1.08,1.42):A(t,.24,.56))}}const Kt=Ye.binStoreDetails.front.shrub;I1(r,n,l,t,[h0(Kt.from,.48),h0(Kt.to,.48)],Kt.depth,Kt.height,!1,0,.12,.34);const Lt=Ye.binStoreDetails.front.planter,[Qt,Nt]=h0(Lt.t,.375);c.shrub(ut(Qt,jt+.42,Nt),9.1,Lt.plantHeight,.42,1.24)}{const[p,w]=Mo.barriers;Ci(e,o,p.pivot,p.restPost,0),p.bollard&&Wi(e,o,p.bollard[0],p.bollard[1],.87),Ci(e,o,w.pivot,w.restPost,68);const[h,i]=qo.lantern.at;Ri(e,o,h,i,3.55,.05);{const Lt=Tn.frame.origin,Qt=Tn.frame.toward,Nt=N0(Lt,[Qt[0]-Lt[0],Qt[1]-Lt[1]]),Y=(K,tt)=>ot(Nt,K,1.25);Ys(r,l,t,[Y(.85),Y(3.55),Y(6.2)],.54,.72,!1,.58,.14,.38,0)}{const Lt=qo.juanGrisMouth.planter,[Qt,Nt]=Lt.at,Y=ft(Qt,Nt);c.climber(ut(Qt,Y+Lt.height-.12,Nt),ut(Qt-.15,Y+1.05,Nt-.1),ut(Qt-.42,Y+1.78,Nt-.2),1.26);for(let K=0;K<26;K++){const tt=K/26,nt=ut(Qt-tt*.48+A(t,-.18,.18),Y+Lt.height+.16+tt*1.18,Nt-tt*.22+A(t,-.12,.18)),gt=ut(A(t,-.6,.6),A(t,-.35,.75),A(t,.2,.9)),J=K%4===0,pt=J?A(t,.11,.16):A(t,.12,.18);je(l,nt,gt,pt,pt*.68,A(t,-1.1,1.1),.02,J?A(t,1.06,1.44):A(t,.24,.58))}}{Gn(n,l,t,-118.4,-59.1,4.6,2.1,.2,.52,.16,5);const Lt=[[-121.3,-61.35],[-119.9,-62.28],[-118.4,-63.2],[-117.1,-64.15],[-116,-65.05]],[Qt,Nt]=qo.juanGrisMouth.plaque.face;for(let K=0;K+1<Lt.length;K++){const tt=Lt[K],nt=Lt[K+1],gt=4;for(let J=0;J<gt;J++){const pt=(J+.5)/gt,_t=it(tt[0],nt[0],pt)-Qt*.14,yt=it(tt[1],nt[1],pt)-Nt*.14,kt=ft(_t,yt)+1.96;$s(r,_t,kt+.18,yt,.28,.22,.28,7,4);for(let At=0;At<19;At++){const Xt=At%4===0,Ft=ut(_t+A(t,-.35,.35)+Qt*A(t,-.22,.28),kt+A(t,-.22,.52),yt+A(t,-.35,.35)+Nt*A(t,-.22,.28)),a0=ut(Qt*A(t,-.2,.85)+A(t,-.4,.4),A(t,-.45,.85),Nt*A(t,-.2,.85)+A(t,-.4,.4)),s0=Xt?A(t,.12,.17):A(t,.13,.2);je(l,Ft,a0,s0,s0*.7,A(t,-1.2,1.2),s0*.12,Xt?A(t,1.06,1.44):A(t,.22,.6))}}}const Y=[[-122.4,-63.4,8.4],[-120.8,-64.4,7.6],[-119.2,-65.6,9.5],[-117.4,-67,8.9]];for(const[K,tt,nt]of Y)An(s,a,l,t,K,tt,nt,16);Gn(n,l,t,-118.2,-66,4.9,2.2,.22,.56,.18,5),Gn(n,l,t,-121.6,-63,4.3,1.9,.24,.58,.16,4)}const m=.195,f=.22;for(const Lt of qo.planting){const[Qt,Nt]=Lt.at;Lt.kind==="bird_of_paradise"?Xs(a,l,t,Qt,Nt,Lt.scale,m):Lt.kind==="cycad"?Os(s,a,l,t,Qt,Nt,Lt.scale*.65,m):Lt.kind==="feathery_tree"?Gn(n,l,t,Qt,Nt,5.4*Lt.scale,2.3*Lt.scale,.32,.68,.17,4,ft(Qt,Nt)+m):Lt.kind==="bougainvillea"&&c.shrub(ut(Qt,ft(Qt,Nt)+f-.04,Nt),Qt,1.2*Lt.scale,.85*Lt.scale,1.28)}{const Lt=r2.surfaces.find(K=>K.id==="picasso-entry-planter"),Qt=(Lt==null?void 0:Lt.outline)??[],Nt=[[-111.24,-62.62,.34],[-111.52,-63.08,.42],[-111.88,-63.52,.4],[-112.22,-64.45,.46],[-112.55,-65.2,.48],[-112.9,-66.15,.46]],Y=o(e.base.bark);for(const[K,tt,nt]of Nt){const gt=ft(K,tt)+f;$s(Y,K,gt+.02,tt,nt*.92,.075,nt*.92,8,4),$s(r,K,gt+nt*.32,tt,nt*.72,nt*.42,nt*.72,8,5);for(let J=0;J<22;J++){const pt=J*2.39996+t()*.5,_t=nt*A(t,.1,.95),yt=gt+A(t,.05,nt*.88),kt=ut(K+Math.cos(pt)*_t,yt,tt+Math.sin(pt)*_t),At=ut(Math.cos(pt)*A(t,.35,.95),A(t,.25,.95),Math.sin(pt)*A(t,.35,.95)),Xt=J%5===0,Ft=Xt?A(t,.09,.14):A(t,.11,.18);je(l,kt,At,Ft,Ft*.72,A(t,-1.1,1.1),.02,Xt?A(t,1.08,1.44):A(t,.16,.56))}}for(const[K,tt]of Qt){const nt=it(K,-112,.28),gt=it(tt,-64.3,.28);if(Math.hypot(nt- -111.8,gt- -64.1)<.42)continue;const J=ft(nt,gt)+f;for(let pt=0;pt<8;pt++){const _t=pt*2.39996+t()*.4,yt=ut(nt+Math.cos(_t)*.14,J+A(t,.04,.18),gt+Math.sin(_t)*.14),kt=ut(Math.cos(_t)*.7,A(t,.3,.9),Math.sin(_t)*.7),At=A(t,.1,.16);je(l,yt,kt,At,At*.7,A(t,-1,1),.018,pt===0?A(t,1.1,1.42):A(t,.18,.54))}}}for(const Lt of x2)ld(e,o,Lt);const[b,x]=Mo.southRow.points,g=N0(b,[x[0]-b[0],x[1]-b[1]]),[v,k]=ot(g,6.35,2.05);ud(e,o,v,k,-g.cx,-g.cz);const[z,M]=ot(g,-1.55,1.85);Wi(e,o,z,M,.87);const[u,y]=zo.parterre.nwCorner.benchAt;dd(e,o,u,y,-.85,.52);const[S,P]=zo.parterre.nwCorner.signAt;fd(e,o,S,P,-.52,-.85);const[T,E]=Ye.binYard.front,_=E[0]-T[0],I=E[1]-T[1],G=Math.hypot(_,I)||1,q=_/G,R=I/G,D=Ye.frame.east,j=ft((T[0]+E[0])*.5,(T[1]+E[1])*.5)+.02,W=Ye.binStoreDetails.containers,[C,B,O]=W.size;for(let Lt=0;Lt<W.count;Lt++){const Qt=it(W.from,W.to,Lt/Math.max(1,W.count-1)),Nt=T[0]+q*Qt+D[0]*W.inward,Y=T[1]+R*Qt+D[1]*W.inward;_1(e.yellowBin,e,o,Nt,Y,q,R,C,B,O,j)}{const Lt=o(e.base.ironBlack),Qt=o(e.base.ceramicWhite),Nt=Ye.binStoreDetails.inside.lantern,Y=-11.5+Nt.fromNorthWall,[K,tt]=We(Y,-.14),[nt,gt]=We(Y,-.14-Nt.out),J=Math.min(j+Nt.y,j+2.35);Ae(Lt,K,tt,q,R,-.05,.05,-.02,.02,J-.34,J+.08),qt(Lt,ut(K,J,tt),ut(nt,J,gt),.018,.016,6),qt(Lt,ut(K,J-.3,tt),ut(it(K,nt,.72),J,it(tt,gt,.72)),.013,.012,5),qt(Lt,ut(nt,J,gt),ut(nt,J+.08,gt),.04,.1,6),qt(Qt,ut(nt,J+.08,gt),ut(nt,J+.32,gt),.1,.15,6),qt(Lt,ut(nt,J+.32,gt),ut(nt,J+.48,gt),.19,.02,6)}const F=[-34.24,9.81],V=[-5.33,43.75],U=Math.hypot(V[0]-F[0],V[1]-F[1])||1,$=(V[0]-F[0])/U,H=(V[1]-F[1])/U,at=-H,rt=$,wt=(Lt,Qt)=>[F[0]+$*Lt+at*Qt,F[1]+H*Lt+rt*Qt];for(const Lt of[17.4,19.3]){const[Qt,Nt]=wt(Lt,1.05);hd(e,o,Qt,Nt,at,rt)}const[Tt,Rt]=wt(21.4,1);_1(e.disabledBlue,e,o,Tt,Rt,$,H,1.32,1.04,1.44);const[t0,mt]=wt(23.1,1);_1(e.yellowBin,e,o,t0,mt,$,H,1.32,1.04,1.44);const[n0,h0,jt]=Ua.containers.size,Mt=Math.atan2(49.6-48.9,-6.6- -8),d0=Math.cos(Mt),Kt=Math.sin(Mt);for(const[Lt,Qt]of Ua.containers.centres)_1(e.greyBin,e,o,Lt,Qt,d0,Kt,n0,h0,jt);{const[Lt,Qt]=dc,Nt=ft(Lt,Qt),Y=o(e.blueBollard),K=o(e.base.ironBlack);ar(K,Lt,Nt,Qt,[[.152,-.14],[.15,.012],[.144,.03],[.132,.04]],20,1,.2);const tt=.78,nt=.136;ar(Y,Lt,Nt,Qt,[[nt,.015],[nt,tt*.36],[nt,tt*.52],[nt,tt*.64],[nt,tt*.8],[nt,tt-.048],[nt*.94,tt-.024],[nt*.72,tt-.008],[nt*.36,tt],[0,tt+.004]],20,1,tt);const gt=Fn.eastTerrace.ring,J=gt[3],pt=gt[4],_t=pt[0]-J[0],yt=pt[1]-J[1],kt=Math.hypot(_t,yt)||1,At=_t/kt,Xt=yt/kt,Ft=-Xt,a0=At,s0=(ft(J[0],J[1])+ft(pt[0],pt[1]))*.5,Ot=s0+3.6,o0=[.81,.84,.87,.9,.93,.955,.98];for(let lt=0;lt<o0.length;lt++){const Et=o0[lt],Bt=J[0]+_t*Et+Ft*1.45,Ut=J[1]+yt*Et+a0*1.45,Jt=ut(Bt,Ot+A(t,.05,.28),Ut),D0=A(t,.85,1.55),pe=A(t,.25,.82),ke=A(t,-.4,.4),ee=ut(Bt+Ft*D0*.52+At*ke*.5,Jt.y-pe*.32,Ut+a0*D0*.52+Xt*ke*.5),j0=ut(Bt+Ft*D0+At*ke,Math.max(s0+2.65,Jt.y-pe),Ut+a0*D0+Xt*ke);uo(n,[Jt,ee,j0],[.016,.01,.005],6,2);for(let Y0=0;Y0<18;Y0++){const de=.16+.84*(Y0/17),ze=de<.5?Jt.clone().lerp(ee,de*2):ee.clone().lerp(j0,(de-.5)*2),Se=Y0%2===0?1:-1,Ie=ut(Ft*A(t,.45,.9)+At*Se*A(t,.25,.72),A(t,-.75,.15),a0*A(t,.45,.9)+Xt*Se*A(t,.25,.72)),we=A(t,.12,.19);je(l,ze,Ie,we,we*A(t,.24,.34),A(t,-.9,.9),.014,A(t,.34,.68))}}{const lt=J[0]+_t*.68-Ft*2.8,Et=J[1]+yt*.68-a0*2.8;Gn(n,l,t,lt,Et,7.6,2.5,.1,.34,.24,5)}const x0=sc.points,b0=x0[1],U0=x0[2],T0=U0[0]-b0[0],e0=U0[1]-b0[1],u0=Math.hypot(T0,e0)||1,m0=T0/u0,f0=e0/u0,l0=f0,_0=-m0,W0=1.95;for(let lt=0;lt<12;lt++){const Et=it(.42,.94,lt/11),Bt=b0[0]+T0*Et-l0*.48,Ut=b0[1]+e0*Et-_0*.48,D0=ft(Bt,Ut)+W0,pe=A(t,.32,.86),ke=ut(Bt+l0*.26,D0+pe*.55,Ut+_0*.26);qt(n,ut(Bt,D0-.5,Ut),ke,.022,.01,5);for(let ee=0;ee<14;ee++){const j0=ee*2.39996+t()*.5,Y0=ut(Bt+m0*A(t,-.35,.35)+l0*A(t,-.05,.42),D0+A(t,-.04,pe),Ut+f0*A(t,-.35,.35)+_0*A(t,-.05,.42)),de=ut(l0*A(t,.2,.85)+m0*Math.cos(j0)*.55,A(t,.15,.95),_0*A(t,.2,.85)+f0*Math.cos(j0)*.55),ze=ee===0&&lt%2===0,Se=A(t,.11,.18);je(l,Y0,de,Se,Se*A(t,.42,.64),A(t,-1,1),.018,ze?A(t,1.08,1.42):A(t,.18,.58))}}}}}function md(e,o){const t=new no;t.name="X3";const n=ed(e),s=new Map;function a(r){let l=s.get(r);return l||(l=new I0,s.set(r,l)),l}Q3(n,a,o),Z3(n,a),pd(n,a);for(const[r,l]of s){if(l.vertexCount===0)continue;const c=new V0(l.build(),r);c.receiveShadow=!0,c.castShadow=r!==o&&r!==n.asphalt&&r!==n.asphaltStripe&&r!==n.disabledBlue&&r!==n.laneConcrete&&r!==n.gravel&&r!==n.sea&&r!==n.castIronGrate&&r.name!=="x3-plaster-clean",c.name="X3-"+(r.name||"mesh"),t.add(c)}return t}function vd(e,o){const t=v0(2446),n=o(e.bark),s=o(P0({key:"e1-garden",params:{side:No},translucency:!0,surface:`PS pilotSurface(vec3 wp,vec2 uv,vec3 n){
      PS s=newPS();
      s.albedo=mix(vec3(.018,.068,.012),vec3(.16,.31,.035),vPSeed);
      if(vPSeed>1.)s.albedo=vec3(.73,.038,.185);
      s.trans=.32;s.rough=.64;return s;
    }`})),a=vr(t,.65,(h,i,m,f,b)=>qt(n,h,i,m,f,b),(h,i,m,f,b,x,g)=>{const v=new et(-Math.sin(i),0,Math.cos(i)).multiplyScalar(f*.5),k=h.clone().add(new et(Math.cos(i)*m,b-x,Math.sin(i)*m)),z=h.clone().lerp(k,.48);z.y+=x*.26,s.seed=g,s.quad(ue(h),ue(z.clone().add(v)),ue(k),ue(z.sub(v)))}),{pollardedTree:r,floweringShrub:l,lantern:c}=Ds.furtherNorthLawn,d=L0(r.s,r.o,ne+1.78);qt(n,L0(r.s,r.o,ne),d,.21,.16,9);for(let h=0;h<7;h++){const i=L0(r.s+.48*Math.cos(h*2.4),r.o+.46*Math.sin(h*2.4),ne+2.25+t()*.44);qt(n,d,i,.11,.064,8),a.shrub(i,h,.42,.21)}a.shrub(L0(l.s,l.o,ne),l.s,l.height,l.radius,1.2);for(const h of[-1,1])a.climber(L0(104.2+h*.83,-4.35,ne),L0(104.2+h*.76,-4.38,1.43),L0(104.2+h*1.63,-4.39,1.83),1.25);const p=o(e.ironGreen);qt(p,L0(c.s,c.o,ne),L0(c.s,c.o,c.height+ne),.048,.033,10),qt(p,L0(c.s,c.o,c.height+ne),L0(c.s,c.o,c.height+ne+.08),.09,.2,8),qt(o(e.ceramicWhite),L0(c.s,c.o,c.height+ne+.08),L0(c.s,c.o,c.height+ne+.35),.15,.21,8),qt(p,L0(c.s,c.o,c.height+ne+.35),L0(c.s,c.o,c.height+ne+.55),.26,.017,8);const w=o(e.timberGreen);for(const h of Ds.candelabraCacti.items){const i=L0(h.s,h.o,.88);qt(n,L0(h.s,h.o,-.36),i,h.trunkRadius,h.trunkRadius*.68,9);for(let m=0;m<22;m++){const f=m*2.4,b=(.12+.32*t())*h.spread,x=h.s+Math.cos(f)*b,g=h.o+Math.sin(f)*b*.68,v=L0(x,g,1.5+t()*.61),k=L0(x,g,h.height-.9*t());qt(w,i,v,.105,.086,6),qt(w,v,k,.091,.045,6);const z=L0(x+.19*Math.cos(f),g+.19*Math.sin(f),v.y+.35);qt(w,v,z,.071,.056,6),qt(w,z,L0(x+.19*Math.cos(f),g+.19*Math.sin(f),k.y-.26),.055,.027,6)}}return a}function gd(e,o){const t=new no;t.name="E1";const n=new Map;function s(m){return n.has(m)||n.set(m,new I0),n.get(m)}function a(m,f,b){const[x,g]=ae(m,f);return[x,b,g]}function r(m,f,b,x,g,v,k,z=k){vo(s(m),[a(f,x,k),a(f,g,k),a(b,g,z),a(b,x,z)],0,v)}const l=s(o),c=[[ca,0],[ca+.5,-.012],[90.8,-.012],[93.1,ne-.014],[va,ne-.014]];for(let m=1;m<c.length;m++){const[f,b]=c[m-1],[x,g]=c[m];l.quad(a(f,-6,0),a(f,-5,b),a(x,-5,g),a(x,-6,0)),l.quad(a(f,-5,b),a(f,2,b),a(x,2,g),a(x,-5,g)),l.quad(a(f,2,b),a(f,3,0),a(x,3,0),a(x,2,g))}r(e.stucco,97.58,108.64,.856,2.1,-.4,.002);const d=Y2();r(d,ca,Da,-.95,.95,-.4,0),r(d,Da,Ya,qa,.95,-.4,0,ne);for(const[m,f]of[Da,ks[1],ks[0]].entries()){const b=[ks[1],ks[0],Ya][m],x=ta((f+b)/2,-.4);r(e.stucco,f,b,-.95,qa,-.4,x-.032);const g=m===2?b:b-.085;r(d,f,g,-.95,qa,x-.032,x),g<b&&r(e.junctionStone,g,b,-.95,qa,x-.032,x)}r(d,Ya,96.6,-.95,.95,-.4,ne),r(d,94.6,96.6,-2,-.95,-.4,ne),r(d,96.6,va,-.95,.95,-.4,ne),r(e.lawn,96.6,110.75,-4.8,-.95,-.4,ne);const p=Pr.gardenWall;r(e.stucco,...Zs(p.s),-4.76,-4.54,-.4,ne+p.heightStart,ne+p.heightEnd),r(e.stucco,...Zs(p.s),-4.23,-4.07,-.4,ne+.15,ne+.38),r(e.stucco,ca,78.2,1.25,1.45,-.4,1.85),r(e.stucco,78.2,93,1.25,1.45,-.4,2.1,2.1+ta(93,.6));for(const m of[83.5,90]){r(e.timberDark,m-.47,m+.47,1.2,1.26,0,1.89);for(let f=0;f<8;f++)r(e.timber,m-.45+f*.114,m-.344+f*.114,1.18,1.21,.02,1.86)}for(let m=0;m<24;m++){const f=p.door.s-.575+m*.048,b=x=>Math.sqrt(Math.max(0,x*x-(f+.024-p.door.s)**2));r(e.painted,f,f+.048,-4.55,-4.46,ne,ne+1.58+b(.58)),Math.abs(f+.024-p.door.s)<.46&&r(e.timberDark,f,f+.047,-4.47,-4.44,ne,ne+1.49+b(.46))}const w=vd(e,s);for(const m of Ac.planters){const[f,b]=m.s;if(f<71||b>va)continue;const[x,g]=[...m.o].sort((z,M)=>z-M),v=z=>Math.max(ta(z,x),ta(z,g),ta(z,.5))+m.height,k=[f,Da,...ks.slice().reverse(),b].filter(z=>z>=f&&z<=b);for(let z=1;z<k.length;z++){const M=k[z-1],u=k[z];r(e.painted,M,u,x,g,-.4,v(M),v(u));const y=Math.min(.055,(g-x)*.2);r(e.soil,M+.025,u-.025,x+y,g-y,-.38,v(M)+.006,v(u)+.006);const S=m.height>.3||m.id==="cervantes-alberto-corner-bed";S&&m.coping!=="brick"&&r(e.foliageCore,M+.008,u-.008,x+.074,g-.074,Math.min(v(M),v(u)),v(M)+.89,v(u)+.89);const P=Math.ceil((u-M)/.5);for(let T=0;T<P;T++){const E=(T+.5)/P,_=M+(u-M)*E,I=L0(_,(x+g)/2,v(M)*(1-E)+v(u)*E);w.shrub(I,_,m.coping==="brick"?.36:S?1.16:.44,Math.min(.315,(g-x)*.4),S?0:1.25)}}m.coping==="brick"&&r(e.terracotta,f,b,x-.015,x+.135,v(f),v(f)+.038)}const h=Pr.seatPillar;r(e.stucco,...Zs(h.s),-1.8,-.95,-.4,ne+h.seatHeight),r(e.stucco,...Zs(h.s),-1.8,-1.37,ne+h.seatHeight,ne+h.pillarHeight),r(e.stucco,118.56,119.29,-1.8,-1.37,ne+h.pillarHeight,ne+h.crestHeight),r(e.painted,119.4,119.426,-1.753,-1.412,ne+.54,ne+1.28),r(e.coping,119.426,119.431,-1.723,-1.442,ne+.57,ne+1.25),r(e.ceramicBlue,118.82,119.03,-1.37,-1.346,ne+1.15,ne+1.36);const i=Pr.brickSteps;for(let m=0;m<i.risers;m++){const f=-.95-m*.28,b=ne+i.totalRise*(m+1)/i.risers;r(e.painted,...Zs(i.s),f-.28,f,-.4,b-.036);for(let x=0;x<6;x++){const g=i.s[0]+x*.126;r(e.terracotta,g,g+.124,f-.28,f+.015,b-.036,b)}}r(e.terracotta,...Zs(i.s),-2.18,-1.79,-.4,ne+i.totalRise);for(const[m,f]of n){const b=new V0(f.build(),m);b.receiveShadow=!0,b.castShadow=m!==o,b.name="E1-"+m.name,t.add(b)}return t.add(md(e,o)),t}function Zs(e){return[e[0],e[1]]}function wd({x0:e,x1:o,z0:t,z1:n}){const[s,a]=ae(71.7,-6),[r,l]=ae(123,-6),[c,d]=ae(123,3),[p,w]=ae(71.7,3),h=Math.min(n,fo.z1),i=new Qn([[e,-n],[e,-t],[-118,-t],[r,-l],[s,-a],[p,-w],[c,-d],[-84,-34],[-84,-h],[o,-h],[o,-n]].map(([m,f])=>new De(m,f)));return new Nl(i).rotateX(-Math.PI/2)}function xd(e){const o=new no;o.name="D2";const t=P0({key:"dali-asphalt",surface:`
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
}`}),n=new Map;function s(g){return n.has(g)||n.set(g,new I0),n.get(g)}function a(g,v,k=Kn(g)){const[z,M]=As(g,v);return[z,k,M]}const r=[[-70,2],[-2,2],[...Zn(...ae(2,-1.03))],[...Zn(...ae(2,1.03))],[2,6.49],[44,6.49],[...Zn(...Sn(0,-1))],[...Zn(...Sn(0,1))],[...Zn(...Sn(0,3.6))],[51,2],[105,2]];for(let g=1;g<r.length;g++){const[v,k]=r[g-1],[z,M]=r[g];s(t).quadUV(a(v,-2.4),a(z,-2.4),a(z,M),a(v,k),[v,-2.4],[z,-2.4],[z,M],[v,k]),s(e.stucco).quad(a(v,k),a(z,M),a(z,M,0),a(v,k,0))}function l(g,v,k,z,M,u,y){const[S,P]=As((v+k)/2,(z+M)/2);s(g).obox(S,P,Z1.ax,Z1.az,k-v,M-z,u,y)}for(let g=-70;g<105;g++){const v=Kn(g);l(e.painted,g,g+1,-2.46,-2.19,0,v+.12),l(e.stucco,g,g+1,-2.65,-2.4,v+.1,v+.42),l(e.foliageCore,g,g+1,-3.8,-2.36+.035*Math.sin(g*2),v+.4,v+1.96+.05*Math.sin(g))}const c=v0(2269),d=new jc(new Jo(1,1),e.foliageCore,352),p=new Bl;for(let g=0;g<16;g++){const v=-64+g*11+c()*3,k=6+c()*5;l(e.bark,v-.17,v+.17,-5.78,-5.44,0,k);for(let z=0;z<22;z++){const M=z*2.4,[u,y]=As(v+Math.min(2.4,z*.23)*Math.sin(M),-5.6+Math.min(2.4,z*.23)*Math.cos(M));p.position.set(u,k-1.6+c()*3.6,y),p.scale.set(1.1+c(),1.35+c()*1.7,1.1+c()),p.rotation.set(.22*c(),M,.33*c()),p.updateMatrix(),d.setMatrixAt(g*22+z,p.matrix)}}d.name="D2-west-screen",d.castShadow=d.receiveShadow=!0,o.add(d);for(const[g,v]of[[-160,-24],[50,180]])s(e.lawn).quad(a(g,-35,-.12),a(v,-35,-.12),a(v,48,-.12),a(g,48,-.12));for(const[g,v]of[[-70,-2],[51,105]])s(e.lawn).quad(a(g,2),a(v,2),a(v,6.5),a(g,6.5));for(const g of[-69,103])l(e.lawn,g-1,g+1,2,14,0,.78),l(e.foliageCore,g-1,g+1,2,14,.79,2.55);for(let g=2;g<44;g++){const v=Kn(g);if(l(e.painted,g,g+1,6.46,6.58,0,v+.1),g>=3&&g<40){const k=z=>Kn(z)-.23*Ve((35.5-z)/16,0,1);vo(s(e.lawn),[a(g,6.58,v+.04),a(g+1,6.58,Kn(g+1)+.04),a(g+1,9.1,k(g+1)),a(g,9.1,k(g))],0,0)}}for(const[g,v]of[[-186.42,86.57],[-178.4,102.68],[-173.2,113.1]]){const[k]=Zn(g,v),z=6.78,M=Kn(k);l(e.stucco,k-.14,k+.14,z-.14,z+.14,M-.04,M+.052);const u=(y,S,P,T)=>l(y,k-S,k+S,z-S,z+S,M+P,M+T);u(e.ironBlack,.1,0,.29),u(e.ironBlack,.049,.27,2.65),u(e.ironBlack,.17,2.65,2.72),u(e.lanternPane,.135,2.72,3.09);for(const y of[-.14,.14])for(const S of[-.14,.14])l(e.ironBlack,k+y-.013,k+y+.013,z+S-.013,z+S+.013,M+2.72,M+3.09);u(e.ironBlack,.2,3.09,3.15),u(e.ironBlack,.13,3.15,3.2)}for(const g of[-1,1]){const v=(S,P,T)=>{const[E,_]=ae(S,P*g);return[E,T,_]},k=g<0?-2:2,z=v(2,1.08,.87),M=v(6.4,1.1,.94),u=a(k,6.49,.89),y=a(k,2,.87);if(g>0){const S=v(6.4,2.22,.938);vo(s(e.lawn),[z,u,S,M],0,0)}else vo(s(e.lawn),[y,z,M,u],0,0)}const[w,h]=Nn,i=s(B2());function m(g,v,k=k2(g,v)){const[z,M]=Sn(g,v);return[z,k,M]}const f=s(e.painted),b=s(Yc()),x=[1,1.07,1.14,1.21,1.28,1.35,1.42,1.49,1.56,3.6,5.3];for(let g=1;g<x.length;g++){const v=x[g-1],k=x[g],z=K1(v),M=K1(k);if(i.quadUV(m(z,v),m(M,k),m(h,k),m(h,v),[z,v],[M,k],[h,k],[h,v]),k<=3.6){const u=(y,S)=>m(y,S,.88-.001*y);b.quad(u(Ma,v),u(Ma,k),u(M,k),g===1?u(M,k):u(z,v))}for(const[u,y]of[[z-.1,M-.1],[h,h]]){const S=(P,T)=>m(P,T,.93);f.quad(S(u,v),S(y,k),S(y+.1,k),S(u+.1,v)),f.quad(m(u,v,0),m(y,k,0),S(y,k),S(u,v)),f.quad(S(u+.1,v),S(y+.1,k),m(y+.1,k,0),m(u+.1,v,0)),g===1&&f.quad(m(u,v,0),S(u,v),S(u+.1,v),m(u+.1,v,0)),g===x.length-1&&f.quad(S(y,k),m(y,k,0),m(y+.1,k,0),S(y+.1,k))}}vo(s(e.lawn),[m(0,5.3,.41),m(0,10,.41),m(2.9,10,.41),m(2.9,5.3,.41)],0,0),vo(s(e.lawn),[m(0,3.6,.83),m(0,5.3,.83),m(w-.1,5.3,.83),m(w-.1,3.6,.83)],0,0),s(e.stucco).quad(m(w,5.3),m(w,5.3,0),m(h,5.3,0),m(h,5.3)),b.quad(m(0,3.6,.88),m(0,3.6,0),m(w-.1,3.6,0),m(w-.1,3.6,.88)),b.quad(m(0,1,0),m(0,3.6,0),m(0,3.6,.88),m(0,1,.88));for(const[g,v]of n){const k=new V0(v.build(),g);k.name="D2-"+g.name,k.receiveShadow=!0,k.castShadow=g!==t&&v!==i,o.add(k)}return o}function bd(e,o,t,n){const s=e.outline,a=s.length;function r(g,v){return s.map(([k,z],M)=>{const u=s[(M+a-1)%a],y=s[(M+1)%a],[S,P]=Wn(k-g*Math.sign(y[1]-u[1]),z+g*Math.sign(y[0]-u[0]));return[S,v,P]})}const l=e.height,c=e.wall,d=l-.052,p=r(.012,0),w=r(.012,l-.04),h=r(0,l-.04),i=r(0,l),m=r(c,l),f=r(c,d);function b(g,v,k){for(let z=0;z<a;z++){const M=(z+1)%a;g.quad(v[z],k[z],k[M],v[M])}}b(o,p,w),b(t,w,h),b(t,h,i),b(t,i,m),b(o,m,f);function x(g,v,k){const z=v.map(M=>g.vertex(M,[0,k,0],M[0],M[2]));for(const[M,u,y]of us.triangulateShape(v.map(([S,,P])=>new De(S,P)),[]))g.tri(z[M],z[k>0?y:u],z[k>0?u:y])}return x(n,f,1),x(o,p,-1),d}function yd(e,o,t,n){const{width:s,bottom:a,height:r,projection:l,bars:c,mid:d,frame:p}=e;function w(f,b,x,g,v,k,z){const M=(u,y)=>{const[S,P]=ot(p,d+u,-y);return[S,z,P]};vo(f,[M(b,v),M(b,g),M(x,g),M(x,v)],z-k)}const h=s/2,i=l,m=a+r;w(n,-h-.07,h+.07,0,i+.035,a-.055,a),w(o,-h,h,0,.038,a,m);for(const f of[-h,0,h])w(o,f-.025,f+.025,.038,.073,a,m);for(let f=a+.045;f<m-.05;f+=.088)for(const b of[-1,1]){const x=b*h/2;w(o,x-h/2+.028,x+h/2-.028,.038,.06,f,f+.078)}for(let f=0;f<c;f++){const b=-h+f*s/(c-1);w(t,b-.012,b+.012,i-.012,i+.012,a,m)}for(const f of[-1,1]){const b=f*h;w(t,b-.012,b+.012,i/2-.012,i/2+.012,a,m);for(const x of[a+.04,a+.48,m-.1])w(t,b-.016,b+.016,.065,i-.012,x,x+.03)}for(const f of[a+.04,a+.48,m-.1])w(t,-h-.025,h+.025,i+.012,i+.04,f,f+.03)}function Md(e,o){const t=new no;t.name="MP2";const n=new Map;function s(p){return n.has(p)||n.set(p,new I0),n.get(p)}const a=new I0,r=s("bark");function l(p,w,h,i,m,f,b){const x=new et(Math.cos(w),0,Math.sin(w)),g=new et(-x.z,0,x.x);a.seed=b;const v=(k,z)=>ue(p.clone().addScaledVector(x,h*k).addScaledVector(g,i*z).add(new et(0,m*k-f*k*k-.26*i*Math.abs(z),0)));for(const k of[-1,1])a.quad(v(0,0),v(.48,0),v(.48,k),v(0,k*.03)),a.quad(v(.48,0),v(1,0),v(1,k*.035),v(.48,k))}for(const p of I5){const w=bd(p,s("stucco"),s("coping"),s("soilMound")),h=p.planting;for(let i=0,m=h.along[0];m<=h.along[1]+1e-6;m+=h.spacing,i++){const f=v0(gs(p.id+"-"+i)),[b,x]=Wn(m,h.across),g=new et(b,w-.009,x);if(h.kind==="mixed"&&i%2)for(let v=0;v<30;v++)l(g,v*2.4,.09+.16*f(),.012+.015*f(),.34+.37*f(),.075+.22*f(),.35+.35*f());else{const v=vr(f,o,(z,M,u,y,S)=>qt(r,z,M,u,y,S),l),k=h.scale*(p.id==="south-lane-right-far-bed"&&i===0?.42:.68);v.shrub(g,f()*6.28,h.scale*h.heightScale*(.93+.16*f()),k)}}}for(const p of y2)yd(p,s("timberDark"),s("ironBlack"),s("terracotta"));const c=P0({key:"MP2-leaf",translucency:!0,surface:`
 PS pilotSurface(vec3 wp,vec2 uv,vec3 wn){
   PS s=newPS();
   float tone=clamp(vPSeed+.17*vnoise(wp*42.),0.,1.);
   s.albedo=mix(vec3(.025,.082,.016),vec3(.27,.405,.062),tone);
   s.trans=.55; s.rough=.67;
   return s;
 }`});c.side=No;function d(p,w,h){const i=new V0(w.build(),h);i.name="MP2-"+p,i.castShadow=i.receiveShadow=!0,t.add(i)}d("leaves",a,c);for(const[p,w]of n)d(p,w,e[p]);return t.userData.dispose=()=>{t.removeFromParent();for(const p of t.children)p instanceof V0&&p.geometry.dispose();c.dispose()},t}const Z2=e=>{const o=yl.surfaces.find(t=>t.id===e);if(!o)throw Error("Missing middle pool surface: "+e);return o},Xc=e=>{const o=Z2(e),t=o.outline;return o.hard?t:Ml(t,!0,o.corners??.3,o.corners??.3)},Li=e=>[...e,e[0]],br=Z2("middle-pool-north-path"),Zc=br.lines.map(e=>c2(e)),Kc=br.width/2,kd=xl(Zc.map(e=>i2(e,Kc)),br.joins,.2),zd=ac.difference([Li(Xc("middle-pool-north-lawn"))],[Li(Hc)]).map(e=>e.map(o=>o.slice(0,-1))),Sd=Xc("middle-pool-north-garden"),Pd=Xc("middle-pool-north-front-patio"),Id=(e,o)=>Zc.some(t=>Xo(e,o,t)<Kc-.12),xs=bl.terraces.find(e=>e.id==="middle-pool-north-terrace"),tn={ring:xs.outline,level:xs.rise,wall:xs.outline.slice(0,xs.planting.edges.length+1),wallHeight:xs.face.height,wallThickness:xs.face.thickness};function _d(e,o,t){const n=[];let s=0;return e.forEach((a,r)=>{r&&(s+=Math.hypot(a[0]-e[r-1][0],a[1]-e[r-1][1])),s>=o&&s<=t&&n.push(a)}),n}function K2(e,o){const t=V1(e,o),n=V1(e,-o);return t[t.length>>1][1]<n[n.length>>1][1]?t:n}const Ad=br.edges.filter(e=>e.kind==="hedge").map(e=>({line:K2(_d(Zc[e.line],e.span[0],e.span[1]),Kc+e.width/2),height:e.height,depth:e.width})),Gd={line:K2(tn.wall,xs.planting.inset),height:tn.wallHeight+.45,depth:.8},Td=[...Ad,Gd].flatMap(({line:e,height:o,depth:t})=>{const n=Math.max(1,Math.round(1/Math.hypot(e[1][0]-e[0][0],e[1][1]-e[0][1]))),s=e.filter((a,r)=>r%n===0||r===e.length-1);return s.slice(1).map((a,r)=>{const l=s[r],c=Math.hypot(a[0]-l[0],a[1]-l[1]),d=(a[0]-l[0])/c*.15,p=(a[1]-l[1])/c*.15,w=r===0?0:1,h=r===s.length-2?0:1;return{from:[l[0]-d*w,l[1]-p*w],to:[a[0]+d*h,a[1]+p*h],height:o,depth:t}})}),yr={sides:[{id:"middle-pool-north-front-patios",name:"Middle pool · front patios of the north row",confidence:"estimated",front:[[-138.19,80.85],[-127.16,74.08]],evidence:["IMG_2193.jpg","IMG_2194.jpg","IMG_2341.jpg","IMG_2505.jpg","IMG_2679.jpg"],trust:"Photographed: tiled patios against the houses with tables, chairs and parasols, a tall hedge between neighbours, lawn in front, two feathery trees just behind the hedge, and a low curving white wall under that hedge. Estimated: patio depth, where each piece stands and the line of the wall (about 1 m), from the photos and the aerial. The floor is drawn level with the doors; the laser survey has this ground 0.3-0.6 m higher.",level:.02,patios:[],lawns:[],walls:[],hedges:[{from:[.5,.5],to:[.5,2.6],height:1.3,depth:.6},{from:[6.1,.5],to:[6.1,3],height:1.5,depth:.75}],trees:[{at:[6.6,4.9],height:6.2,crown:3.4,lean:[.05,-.15]},{at:[8.6,5.7],height:6.6,crown:3.6,lean:[-.1,.5]}],furniture:[{kind:"table",at:[3.3,1.55],turn:.1,chairs:4,wood:!0},{kind:"parasol",at:[3.3,1.55],color:"white"},{kind:"parasol",at:[5.2,.7],color:"white",closed:!0},{kind:"table",at:[8.9,1.6],turn:-.15,chairs:4,wood:!0},{kind:"parasol",at:[8.9,1.6],color:"dark"},{kind:"recliner",at:[10.9,4.3],turn:1.2}]},{id:"middle-pool-west-front-patios",name:"Middle pool · front patios of the west row",confidence:"estimated",front:[[-139.37,101.67],[-146.12,90.6]],evidence:["IMG_2245.jpg","IMG_2246.jpg","IMG_2247.jpg","IMG_2505.jpg","IMG_2679.jpg","IMG_2680.jpg"],trust:"Photographed: raised, stone-paved patios behind the planter, up to the arched doors, with cream and white parasols, a table and grey reclining chairs. Estimated: their edges and where each piece stands (about 1 m). The 0.5 m level is that of the side steps that lead up to them.",level:.515,patios:[{paving:"stone",ring:[[1,-.8],[12.95,-.8],[12.95,0],[17.4,0],[17.4,2.3],[11.8,2.3],[11.8,3.4],[9.8,3.4],[9.5,5.4],[1.1,4.4],[1,3]]}],lawns:[],walls:[],hedges:[{from:[7.6,.5],to:[7.6,3],height:1.2,depth:.6},{from:[12.2,2.75],to:[17.2,2.75],height:.75,depth:.7}],trees:[],furniture:[{kind:"table",at:[5.4,2.4],turn:.2,chairs:4,wood:!0},{kind:"parasol",at:[5.4,2.4],color:"cream"},{kind:"parasol",at:[8.7,1.2],color:"white",closed:!0},{kind:"recliner",at:[2,3.2],turn:1.35},{kind:"recliner",at:[3.5,3.5],turn:1.75}]},{id:"middle-pool-east-front-patio",name:"Middle pool · front patio beside the east gate",confidence:"estimated",front:[[-113.25,84.44],[-108.69,92.14]],evidence:["IMG_2193.jpg","IMG_2194.jpg","IMG_2195.jpg","/map/ground.jpg"],trust:"Photographed: a clipped hedge in front of the house behind the pool-side one, a dark leaning feathery tree beside the gate, a thick pollarded tree at the south end, and a white meter box with a tiled top at the end of the hedge. An Apple 3D map view (sent by Dave, 26 December 2026) shows terracotta paving against the house, an orange canopy at its south end and lawn outside it. Estimated: their exact places (about 1 m; the pollarded tree about 0.5 m, from the December 2020 upstairs view). Inferred: the paving edges and the table under the canopy.",level:.02,patios:[{paving:"terracotta",ring:[[.3,-.4],[8.6,-.4],[8.6,2.9],[.3,2.9]]}],lawns:[[[.3,2.9],[8.6,2.9],[8.6,4.2],[6.5,6.2],[5.7,7],[.4,4.5]]],walls:[],hedges:[{from:[.5,3.2],to:[6.6,3.2],height:1.15,depth:.6}],trees:[{at:[.6,2.35],height:6.4,crown:3.3,lean:[-.55,.1]},{at:[7.1,8.65],height:4.6,crown:2.6,lean:[0,0],pollard:!0}],furniture:[{kind:"table",at:[7.2,1.5],turn:.1,chairs:4,wood:!0},{kind:"parasol",at:[7.2,1.5],color:"orange"},{kind:"meter-box",at:[-.9,5.35],turn:.15}]},{id:"middle-pool-south-front-gardens",name:"Middle pool · front patios of the south row",confidence:"photographed",front:[[-124.08,106.29],[-105.42,95.2]],evidence:["reference/photos/02-pool-from-upper-floor-2020-12.png","IMG_2193.jpg","IMG_2194.jpg"],trust:"Read off the December 2020 view from an upper window across the pool, through its solved camera (pool edge and house corners fit to a few tenths of a metre): a pale slab with a striped mat, a terracotta patio with a covered barbecue, a grey stone patio with a covered table, then terracotta again, with shrubs and a small pollarded tree between them, a big clipped shrub by the lane gate, two low garden lights, a strip of lawn and the stone path. Inferred: the last patio east of 16.5 m, which is out of the picture. The barbecue and covers are as in 2020.",level:.02,mirror:!0,patios:[{paving:"stone",ring:[[1.5,-.2],[3.8,-.2],[3.75,2.5],[2.5,2.75],[1.5,2.3]]},{paving:"terracotta",ring:[[4.8,-.2],[8.6,-.2],[8.5,2.4],[4.8,2.4]]},{paving:"stone",ring:[[9.6,-.2],[13.4,-.2],[13.1,2.4],[12.6,2.9],[10,2.75]]},{paving:"terracotta",ring:[[14.5,-.2],[21.4,-.2],[21.4,3.2],[14.6,3.2]]}],lawns:[[[-.4,-.2],[21.4,-.2],[21.4,4.4],[15.2,4.8],[11,4.55],[6,4.5],[-.4,4.4]],[[-1.4,5.4],[3.4,5.4],[7.5,5.2],[7.5,6.4],[3.6,7.4],[-1.4,7.6]],[[9.5,4.3],[21.4,4.3],[17.6,6.2],[14.8,10],[12.4,8.6],[10.5,5.6]]],path:[[-127.5,102.05],[-125.27,100.65],[-123.6,99.12],[-121.3,97.75],[-119.5,96.9],[-118,95.65],[-117.75,94.3]],pathWidth:1.05,walls:[],hedges:[{from:[.35,3.3],to:[2,3.55],height:1.2,depth:1.4}],shrubs:[{at:[4.3,.75],radius:.52,height:1.75},{at:[9.1,1.2],radius:.5,height:1.6},{at:[11.3,.4],radius:.36,height:1.35},{at:[.7,.55],radius:.42,height:1.7}],trees:[{at:[9.08,2.25],height:3,crown:1.5,lean:[0,0],pollard:!0}],furniture:[{kind:"mat",at:[2.7,.75],turn:.12},{kind:"covered",at:[6.75,1.4],size:[1.15,.8,.95],color:"green"},{kind:"covered",at:[10.35,1.35],size:[1.25,.95,.76],color:"grey"},{kind:"light",at:[3,3.35]},{kind:"light",at:[9.9,3.8]}]}]};function Mr(e){const[[o,t],[n,s]]=e.front,a=Math.hypot(n-o,s-t),r=(n-o)/a,l=(s-t)/a,c="mirror"in e&&e.mirror?-1:1;return([d,p])=>[o+r*d-l*p*c,t+l*d+r*p*c]}const Ed=[...Td,...yr.sides.flatMap(e=>{const o=Mr(e);return e.hedges.map(t=>({from:o(t.from),to:o(t.to),height:t.height+e.level,depth:t.depth}))})],Dd=yr.sides.flatMap(e=>{const o=Mr(e);return e.trees.map(t=>({...t,at:o(t.at)}))}),qd=yr.sides.flatMap(e=>{const o=Mr(e);return"shrubs"in e?e.shrubs.map(t=>({...t,at:o(t.at)})):[]});function jd(e){const o=new no;o.name="MP1-patios";const t=new I0,n=new I0,s=new I0,a=new I0,r=new I0,l=new I0,c=new I0,d=new I0;for(const[g,...v]of zd)s.horizontal(g,.012,!0,void 0,v);s.horizontal(Sd,.012),t.horizontal(Pd,.022);for(const[g,...v]of kd)n.horizontal(g,.022,!0,void 0,v);a.horizontal(tn.ring,tn.level),tn.ring.forEach(([g,v],k)=>{const[z,M]=tn.ring[(k+1)%tn.ring.length],u=tn.level;r.quad([g,0,v],[g,u,v],[z,u,M],[z,0,M]),r.quad([z,0,M],[z,u,M],[g,u,v],[g,0,v])});const p=tn.wall,w=V1(p,tn.wallThickness),h=V1(p,-tn.wallThickness),i=w[2][1]<h[2][1]?w:h;Bs(r,p.map((g,v)=>({left:i===w?i[v]:g,right:i===w?g:i[v],base:0,top:tn.wallHeight})));for(const g of yr.sides){const v=Mr(g),k=g.level;for(const z of g.patios){const M=z.ring.map(v);(z.paving==="stone"?n:t).horizontal(M,k),k>.1&&M.forEach(([u,y],S)=>{const[P,T]=M[(S+1)%M.length];r.quad([u,0,y],[u,k,y],[P,k,T],[P,0,T]),r.quad([P,0,T],[P,k,T],[u,k,y],[u,0,y])})}for(const z of g.lawns)s.horizontal(z.map(v),k-.008);"path"in g&&n.horizontal(i2(c2(g.path),g.pathWidth/2),k+.004);for(const z of g.walls){const M=z.points.map(v),u=z.thickness/2;Bs(r,M.map(([y,S],P)=>{const[T,E]=M[Math.max(0,P-1)],[_,I]=M[Math.min(M.length-1,P+1)],G=Math.hypot(_-T,I-E),q=-(I-E)/G*u,R=(_-T)/G*u;return{left:[y-q,S-R],right:[y+q,S+R],base:0,top:z.height}}))}for(const z of g.furniture){const[M,u]=v(z.at),[y,S]=v([z.at[0]+1,z.at[1]]);m(z,M,k,u,Math.atan2(S-u,y-M)+(z.turn??0))}}function m(g,v,k,z,M){const u=Math.cos(M),y=Math.sin(M),S=(E,_)=>[v+u*E-y*_,z+y*E+u*_],P=(E,_,I)=>{const[G,q]=S(E,_);return new et(G,k+I,q)},T=(E,_,I,G,q,R,D,j=0)=>E.obox(...S(_,I),Math.cos(M+j),Math.sin(M+j),G,q,k+R,k+D);if(g.kind==="table"){T(d,0,0,1.3,.8,.71,.745);for(const _ of[-.57,.57])for(const I of[-.33,.33])T(c,_,I,.05,.05,0,.71);[[-.32,-.72,0],[.32,-.72,0],[-.32,.72,Math.PI],[.32,.72,Math.PI]].slice(0,g.chairs).forEach(([_,I,G])=>{const q=Math.cos(G);T(d,_,I,.45,.42,.42,.45);for(const R of[-.21,.21])T(c,_+R,I+.19*q,.035,.035,0,.42),T(c,_+R,I-.2*q,.035,.035,0,.88),T(c,_+R,I,.045,.42,.62,.65);for(const R of[.58,.7,.8])T(d,_,I-.2*q,.4,.022,R,R+.075)})}else if(g.kind==="recliner"){l.seed=.3;const E=[[-.75,1.08],[-.28,.44],[.24,.42],[.72,.28]];for(let _=1;_<E.length;_++){const[I,G]=E[_-1],[q,R]=E[_],D=[P(I,-.24,G),P(I,.24,G),P(q,.24,R),P(q,-.24,R)].map(j=>[j.x,j.y,j.z]);l.quad(D[0],D[1],D[2],D[3]),l.quad(D[3],D[2],D[1],D[0]);for(const j of[-.26,.26])qt(c,P(I,j,G),P(q,j,R),.014)}for(const _ of[-.28,.28])qt(c,P(-.42,_,.01),P(.3,_,.62),.014),qt(c,P(.4,_,.01),P(-.4,_,.62),.014),qt(c,P(-.42,_,.63),P(.32,_,.63),.02)}else if(g.kind==="covered"){const[E,_,I]=g.size,G=l;G.seed=g.color==="green"?2:.3;const q=(j,W)=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([C,B])=>{const O=P(C*E*j/2,B*_*j/2,W);return[O.x,O.y,O.z]}),R=[q(.97,.02),q(1.03,I*.45),q(1,I-.04),q(.9,I)],D=j=>{G.quad(j[0],j[1],j[2],j[3]),G.quad(j[3],j[2],j[1],j[0])};for(let j=1;j<R.length;j++)for(let W=0;W<4;W++)D([R[j-1][W],R[j-1][(W+1)%4],R[j][(W+1)%4],R[j][W]]);D(R[3])}else if(g.kind==="mat")for(let E=0;E<12;E++)l.seed=E%2?1:0,T(l,-.55+E*.1,0,.1,.85,.004,.016);else if(g.kind==="light")T(c,0,0,.11,.11,0,.3),T(r,0,0,.13,.13,.3,.44),T(c,0,0,.17,.17,.44,.475);else if(g.kind==="meter-box")T(r,0,0,.95,.42,0,.98),T(t,0,0,1.05,.52,.98,1.03),T(c,0,.215,.4,.012,.5,.72);else if(g.kind==="parasol"){l.seed=g.color==="orange"?3:g.color==="dark"?0:g.color==="cream"?.7:1;const E=8,_=2.62;T(c,0,0,.42,.42,0,.07),qt(d,P(0,0,.05),P(0,0,_+.06),.021);const I=(q,R)=>Array.from({length:E+1},(D,j)=>{const W=P(Math.cos(j*2*Math.PI/E)*q,Math.sin(j*2*Math.PI/E)*q,R);return[W.x,W.y,W.z]}),G=g.closed?[I(.03,_),I(.1,2.2),I(.14,1.45),I(.07,1.3)]:[I(.03,_),I(1.4,2.12),I(1.4,1.98)];for(let q=1;q<G.length;q++)for(let R=0;R<E;R++){const[D,j,W,C]=[G[q-1][R],G[q-1][R+1],G[q][R+1],G[q][R]];l.quad(D,j,W,C),l.quad(C,W,j,D)}if(!g.closed)for(let q=0;q<E;q++){const[R,D,j]=G[1][q];qt(d,P(0,0,1.95),new et(R,D-.02,j).lerp(P(0,0,_-.04),.45),.009)}}}const f=P0({key:"patio-stone",surface:`${Cc}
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
}`}),x=(g,v,k,z=!0)=>{if(!v.idx.length)return;const M=new V0(v.build(),k);M.name="MP1-patio-"+g,M.castShadow=z,M.receiveShadow=!0,o.add(M)};return x("tiles",t,e.terracotta,!1),x("stone",n,f,!1),x("lawns",s,e.lawn,!1),x("walls",r,e.painted),x("soil",a,Yc(),!1),x("cloth",l,b),x("frames",c,e.lounger),x("wood",d,e.timber),o}const Rd="6265801UF1366N_part5",Wd=.515,Cd=.17,Ld=[{id:"south-house",corners:[54,52],from:.35,top:7.5,openings:[{kind:"shutters",opening:[2.02,2.92,4.63,5.72],sag:.12,leaves:2,ajar:!0},{kind:"shutters",opening:[1.55,3.4,.515,2.93],sag:.2,leaves:4,ajar:!0}],panels:[{u:[1.1,3.87],y:[.515,4.52],out:.12,bands:[3.5,4,4.12,4.52]}],windowHood:{u:[1.93,3.03],y:[4.6,6],cornice:6.25,top:6.52},awning:{u:[1.15,3.82],y:3.4,drop:.36,out:.42},lanterns:[[3.63,2.25]]},{id:"twin-windows",corners:[51,50],top:7.15,openings:[{kind:"shutters",opening:[1.1,1.93,4.58,5.75],sag:.16,leaves:2},{kind:"shutters",opening:[2.22,3.07,4.58,5.75],sag:.16,leaves:2},{kind:"shutters",opening:[1.24,3.02,.515,2.95],sag:.2,leaves:4}],column:{u:2.075,y:[4.58,5.55]},sill:{u:[1.05,3.12],y:4.58},doorHoods:[{u:[.97,3.28],y:3.12,rise:.16}],lanterns:[[3.72,2.35]]},{id:"balcony-house",corners:[49,48],top:6.75,flat:!1,openings:[{kind:"shutters",opening:[.62,1.3,3.36,5.52],sag:.14,leaves:2},{kind:"shutters",opening:[1.72,2.4,3.36,5.52],sag:.14,leaves:2},{kind:"shutters",opening:[2.85,3.55,3.36,5.52],sag:.14,leaves:2},{kind:"shutters",opening:[.72,1.6,.515,2.85],sag:.16,leaves:2},{kind:"shutters",opening:[2.5,3.35,.515,2.85],sag:.16,leaves:2}]},{id:"french-window",corners:[47,46],top:7.15,openings:[{kind:"shutters",opening:[1.66,2.36,3.36,5.38],sag:.14,leaves:2},{kind:"shutters",opening:[1.05,2.72,.515,2.8],sag:.18,leaves:4}],railings:[{u:[1.58,2.52],y:[3.32,4.15],out:.26}],doorHoods:[{u:[.85,2.95],y:2.97,rise:.15}],lanterns:[[.5,2.4]]},{id:"return",corners:[45,46],top:7.12,openings:[{kind:"window",opening:[2.6,2.94,4.76,5.38],sag:.07},{kind:"window",opening:[3.92,4.26,4.68,5.28],sag:.07},{kind:"shutters",opening:[.65,1.4,3.42,5.5],sag:.16,leaves:2}],railings:[{u:[.55,1.5],y:[3.38,4.2],out:.24}],cornice:{u:[0,2.05],y:6.35,out:.12},trust:"The two small windows are measured in IMG_2679. The end part with a cornice and a tall shuttered window is seen only in IMG_2680, partly behind a tree: its sizes are estimated."}],Fd=[{corners:[52,51],top:7.5},{corners:[50,49],top:7.15},{corners:[48,47],top:7.15}],Nd={u:[.35,1.85],top:7.5,over:{y:6}},Bd={corners:[50,47],u:[-.06,3.5],out:.72,deck:[3.18,3.34],rail:4.2,beam:5.5,posts:[0,1.1,2.22,3.38],braces:[.2,1.72,3.25],braceFoot:2.45,roof:{u:[-.38,3.72],eave:[.98,5.68],ridge:6.75}},Vd=[{id:"over the twin windows' door",corners:[51,50],path:[[.42,.5],[.5,2.4],[.8,3.7],[1.7,4.15],[2.9,3.62]],leaves:700,spread:.22,pink:.3},{id:"beside the balcony",corners:[51,50],path:[[4.1,.5],[4,1.9],[3.75,2.9],[3.9,3.9]],leaves:1100,spread:.32,pink:0},{id:"bougainvillea by the french window",corners:[47,46],path:[[.86,.5],[.72,1.9],[.3,2.5],[.42,3.6],[.7,4.6]],leaves:2600,spread:.36,pink:0},{id:"its flowering top",corners:[47,46],path:[[.55,4.3],[.4,5.1],[1,5.55]],leaves:900,spread:.32,pink:.75},{id:"climber in the corner",corners:[47,46],path:[[3.5,.5],[3.55,1.6],[3.6,2.7],[3.55,3.75]],leaves:15e3,spread:1.05,pink:.04},{id:"climber along the return",corners:[45,46],path:[[4.7,1],[4.3,2],[3.6,1.7],[2.7,1.9],[1.9,2.5]],leaves:8e3,spread:.6,pink:.05}],kn={building:Rd,patio:Wd,recess:Cd,fronts:Ld,steps:Fd,corner:Nd,balcony:Bd,vines:Vd},Ud=kn.fronts,Hd=qs.find(e=>e.id===kn.building).ring,rr=e=>Hd[e];function Na([e,o]){const[t,n]=rr(e),[s,a]=rr(o),r=Math.hypot(s-t,a-n),l=(s-t)/r,c=(a-n)/r,d=e<o?1:-1;return{len:r,at:(p,w,h)=>[t+l*p+c*d*h,w,n+c*p-l*d*h]}}const A1=(e,o,t)=>{const[n,s]=rr(o),[a,r]=rr(t),l=(a-n)**2+(r-s)**2,c=((e[0]-n)*(a-n)+(e[1]-s)*(r-s))/l;return c>-.02&&c<1.02&&Math.hypot(e[0]-n-c*(a-n),e[1]-s-c*(r-s))<.06},Od=[...kn.fronts,...kn.steps].map(e=>e.corners),$d=[[44,45],[53,55]];function J2(e,o){const t=n=>A1(e,n[0],n[1])&&A1(o,n[0],n[1]);return Od.some(t)?"traced":$d.some(t)||A1(e,54,52)&&!A1(o,54,52)&&Math.hypot(o[0]-e[0],o[1]-e[1])>3?"flat":void 0}const Yd=kn.vines.map(e=>{const o=Na(e.corners),[t,,n]=o.at(0,0,0),[s,,a]=o.at(0,0,1);return{...e,path:e.path.map(([r,l])=>o.at(r,l,.06)),out:[s-t,a-n]}});function Xd([e,o,,t],n,s=0){const r=(e+o)/2,l=(o-e)/2;return Array.from({length:15},(c,d)=>{const p=1-2*d/14;return[r+(l-s)*p,t-s-n*p*p]})}function Zd(e){var M;const o=new no;o.name="MP1-west-fronts";const t=new I0,n=new I0,s=new I0,a=new I0,r=new I0,l=new I0,c=new I0,d=new I0,p=new I0,w=(u,y,S,P,T,E,_,I)=>{const[G,,q]=y.at((S+P)/2,0,(T+E)/2),[R,,D]=y.at(0,0,0),[j,,W]=y.at(1,0,0);u.obox(G,q,j-R,W-D,P-S,Math.abs(E-T),_,I);const C=[[S,T],[P,T],[P,E],[S,E]].map(([U,$])=>y.at(U,_,$)),[B,O,,F]=C;(O[2]-B[2])*(F[0]-B[0])-(O[0]-B[0])*(F[2]-B[2])<0||C.reverse(),u.quad(C[0],C[1],C[2],C[3])},h=(u,y,S,P,T=[])=>{const E=[S,...T].flat(),_=D=>D.map(([j,W])=>new De(j,W)),I=y.at(0,0,0),G=y.at(0,0,1),q=[G[0]-I[0],0,G[2]-I[2]],R=E.map(([D,j])=>u.vertex(y.at(D,j,P),q,D,j));for(const[D,j,W]of us.triangulateShape(_(S),T.map(_))){const[C,B,O]=[D,j,W].map(V=>new et(...y.at(E[V][0],E[V][1],P))),F=B.sub(C).cross(O.sub(C)).dot(new et(...q))>0;u.tri(R[D],R[F?j:W],R[F?W:j])}},i=(u,y,S)=>{for(let P=1;P<y.length;P++)u.quad(y[P-1],y[P],S[P],S[P-1]),u.quad(S[P-1],S[P],y[P],y[P-1])},m=u=>{const[y,S,P]=u.opening;return[[y,P],[S,P],...Xd(u.opening,u.sag)]},f=(u,y,S)=>{const[P,T,E,_]=y.opening,I=(P+T)/2,G=(T-P)/2,q=j=>_-y.sag*((j-I)/G)**2;if(h(a,u,m(y),-S+.005),y.kind==="window"){for(const j of[P,T-.045])w(s,u,j,j+.045,-S,-S+.05,E,q(j+.02));w(s,u,P,T,-S,-S+.05,E,E+.05),w(s,u,P,T,-S,-S+.05,_-y.sag-.02,_-.01),w(c,u,P-.03,T+.03,-S,.03,E-.045,E);return}const R=y.leaves??2,D=(T-P)/R;for(let j=0;j<R;j++){if(y.ajar&&j>0&&j<R-1||y.ajar&&R===2&&j===0)continue;const W=P+j*D+.008,C=W+D-.016,B=-S+.02,O=.04,F=Math.min(q(W),q(C));for(const H of[W,C-.06])w(s,u,H,H+.06,B,B+O,E+.01,Math.min(q(H),q(H+.06)));const V=Array.from({length:7},(H,at)=>W+(C-W)*at/6);h(s,u,[[W,F-.1],[C,F-.1],...V.slice().reverse().map(H=>[H,q(H)])],B+O);const U=F-E,$=U>1.6?[.01,U*.42,U-.12]:[.01,U*.5,U-.12];for(const H of $)w(s,u,W,C,B,B+O,E+H,E+H+.08);for(let H=E+.12;H<F-.1;H+=.055)w(s,u,W+.05,C-.05,B+.004,B+O-.01,H,H+.037)}},b=(u,y,S,P)=>{const T=(E,_,I)=>Array.from({length:17},(G,q)=>{const R=2*q/16-1;return u.at((y[0]+y[1])/2+R*((y[1]-y[0])/2+I),S+E+P*(1-R*R),_)});for(const[E,_,I]of[[0,.07,.07],[.07,.13,.13],[.13,.17,.09]])i(n,T(E,I,I),T(_,I,I)),i(n,T(E,0,I),T(E,I,I)),i(n,T(_,0,I),T(_,I,I))},x=(u,y,S,P)=>{const T=(_,I,G)=>new et(...u.at(_,G,I));w(n,u,y[0],y[1],0,P+.03,S[0]-.09,S[0]),w(c,u,y[0]-.01,y[1]+.01,0,P+.04,S[0],S[0]+.02);for(const _ of[S[0]+.08,S[1]]){qt(r,T(y[0],P,_),T(y[1],P,_),.011);for(const I of y)qt(r,T(I,0,_),T(I,P,_),.011)}const E=Math.round((y[1]-y[0])/.1);for(let _=0;_<=E;_++){const I=y[0]+(y[1]-y[0])*_/E;qt(r,T(I,P,S[0]+.02),T(I,P,S[1]),.007)}},g=(u,y,S)=>{w(n,u,y-.055,y+.055,0,.03,S-.05,S+.42),w(p,u,y-.06,y+.06,.06,.18,S+.04,S+.28);for(const P of[-.065,.05])for(const T of[.055,.17])w(n,u,y+P,y+P+.015,T,T+.015,S+.02,S+.3);w(n,u,y-.08,y+.08,.03,.2,S+.28,S+.32),w(n,u,y-.045,y+.045,.07,.165,S+.32,S+.38),w(n,u,y-.075,y+.075,.03,.195,S,S+.035)};for(const u of Ud){const y=Na(u.corners),S=u.from??0,P=(M=u.panels)==null?void 0:M[0],T=_=>P&&_.opening[3]<P.y[1]?P.out:0,E=u.openings.filter(_=>!T(_));if(t.seed=.4,h(t,y,[[S,-.02],[y.len,-.02],[y.len,u.top],[S,u.top]],0,E.map(m)),w(t,y,S,y.len,-.28,-.005,Math.max(5.6,...u.openings.map(_=>_.opening[3]+.04)),u.top-.001),P){const _=u.openings.filter(q=>T(q)>0),[I,G]=P.u;h(t,y,[[I,P.y[0]],[G,P.y[0]],[G,P.y[1]],[I,P.y[1]]],P.out,_.map(m)),i(t,[y.at(G,P.y[0],0),y.at(G,P.y[1],0),y.at(I,P.y[1],0),y.at(I,P.y[0],0)],[y.at(G,P.y[0],P.out),y.at(G,P.y[1],P.out),y.at(I,P.y[1],P.out),y.at(I,P.y[0],P.out)]);for(const q of P.bands)w(n,y,I,G+.05,0,P.out+.05,q,q+.05),w(n,y,I,G+.03,0,P.out+.025,q-.035,q)}for(const _ of u.openings){const I=T(_),G=kn.recess,q=[...m(_),m(_)[0]],R=I?I-.012:G;i(t,q.map(([D,j])=>y.at(D,j,I)),q.map(([D,j])=>y.at(D,j,I-R))),f({len:y.len,at:(D,j,W)=>y.at(D,j,W+I)},_,R)}if(u.windowHood){const{u:[_,I],y:G,cornice:q,top:R}=u.windowHood,D=u.openings[0].opening;for(const[C,B]of[[_,D[0]-.03],[D[1]+.03,I]])w(n,y,C,B,0,.06,G[0],G[1]);w(n,y,_,I,0,.06,D[3]+.05,G[1]),w(n,y,_-.04,I+.04,0,.1,G[1],G[1]+.05),w(n,y,_-.03,I+.03,0,.05,G[1]+.05,q),w(n,y,_-.17,I+.17,0,.22,q,q+.05);const j=(C,B)=>y.at(C,q+.05,B),W=(C,B)=>y.at(C,R,B);i(n,[j(_-.13,0),j(_-.13,.18),j(I+.13,.18),j(I+.13,0)],[W(_,0),W(_,.05),W(I,.05),W(I,0)]),w(n,y,_-.02,I+.02,0,.08,R,R+.04)}if(u.awning){const{u:[_,I],y:G,drop:q,out:R}=u.awning,D=(P==null?void 0:P.out)??0;w(n,y,_,I,D,D+.12,G-.02,G+.08);const j=(C,B,O)=>y.at(C,O,B);i(d,[j(_,D+.04,G),j(I,D+.04,G)],[j(_,D+R,G-q*.5),j(I,D+R,G-q*.5)]);const W=Array.from({length:57},(C,B)=>_+(I-_)*B/56);i(d,W.map(C=>j(C,D+R,G-q*.5)),W.map((C,B)=>j(C,D+R,G-q*.82-.07*Math.abs(Math.sin(B*Math.PI/8)))))}if(u.column){const{u:_,y:[I,G]}=u.column,q=R=>new et(...y.at(_,R,.02));qt(n,q(I),q(G-.1),.085,.075,14);for(const[R,D]of[[0,.1],[G-I-.16,.095],[G-I-.08,.115]])qt(n,q(I+R),q(I+R+.05),D,D,14)}u.sill&&w(c,y,u.sill.u[0],u.sill.u[1],-.1,.05,u.sill.y-.05,u.sill.y);for(const _ of u.doorHoods??[]){b(y,_.u,_.y,_.rise);const I=u.openings[u.openings.length-1].opening;for(const[G,q]of[[_.u[0]+.06,I[0]-.04],[I[1]+.04,_.u[1]-.06]])w(n,y,G,q,0,.045,kn.patio,_.y+.02)}for(const _ of u.railings??[])x(y,_.u,_.y,_.out);if(u.cornice){const{u:[_,I],y:G,out:q}=u.cornice;for(const[R,D]of[[0,.06],[.06,.12],[.34,.08],[.4,.15]])w(n,y,_,I,0,q+D-.06,G+R,G+R+.06)}for(const[_,I]of u.lanterns??[])g({len:y.len,at:(G,q,R)=>y.at(G,q,R+((P==null?void 0:P.out)??0))},_,I)}for(const u of kn.steps){const y=Na(u.corners);h(t,y,[[0,-.02],[y.len,-.02],[y.len,u.top],[0,u.top]],0);const S=u.corners[0]===50?[0,2.6]:u.corners[0]===48?[-1.9,y.len]:[0,1.2];w(t,y,S[0],S[1],-.26,-.002,5.6,u.top-.002)}{const{u:[u,y],top:S,over:P}=kn.corner,T=Na([54,52]);w(t,T,u,y,-2.1,-.004,-.02,S-.002),w(t,T,u,y,-4.2,-2.1,P.y,S-.002)}{const u=kn.balcony,y=Na(u.corners),[S,P]=u.u,T=(F,V,U)=>new et(...y.at(F,V,U)),E=-.68;w(n,y,S,P,E,u.out+.06,u.deck[0],u.deck[1]),w(n,y,S-.02,P+.02,.02,u.out+.1,u.deck[1]-.06,u.deck[1]-.005);for(const F of u.posts)w(s,y,F-.05,F+.05,u.out-.1,u.out,u.deck[1],u.beam),w(s,y,F-.18,F+.18,u.out-.095,u.out-.005,u.beam-.09,u.beam),w(s,y,F-.11,F+.11,u.out-.095,u.out-.005,u.beam-.17,u.beam-.09);w(s,y,S-.05,P+.05,u.out-.12,u.out+.02,u.beam,u.beam+.13),w(s,y,S,P,u.out-.09,u.out-.01,u.rail-.06,u.rail),w(s,y,S,P,u.out-.08,u.out-.02,u.deck[1]+.07,u.deck[1]+.12);for(let F=S+.13;F<P-.05;F+=.135)w(s,y,F-.02,F+.02,u.out-.07,u.out-.03,u.deck[1]+.1,u.rail-.04);for(const F of[S+.03,P-.03]){w(s,y,F-.03,F+.03,0,u.out-.05,u.rail-.06,u.rail),w(s,y,F-.05,F+.05,E,u.out,u.beam,u.beam+.13);for(let V=.1;V<u.out-.12;V+=.135)w(s,y,F-.02,F+.02,V,V+.04,u.deck[1],u.rail-.04)}for(const F of u.braces)qt(s,T(F,u.braceFoot,E+.03),T(F,u.deck[0]+.02,.1),.05,.05,6);const _=u.roof,[I,G]=_.u,[q,R]=_.eave,D=E-.02,j=Math.hypot(q-D,_.ridge-R),W=(F,V,U)=>y.at(F,U,V),C=.21,B=Math.round((G-I)/C),O=7;for(let F=0;F<B;F++){const V=I+(F+.5)*(G-I)/B;for(let U=0;U<O;U++){const $=U/O,H=(U+1.12)/O,at=(rt,wt)=>T(V,R+(_.ridge-R)*rt+wt,q+(D-q)*rt);l.seed=(F*7+U*13)%17/17,qt(l,at($,.05),at(Math.min(1,H),.02),.088,.07,10)}}l.quadUV(W(I,q,R),W(G,q,R),W(G,D,_.ridge),W(I,D,_.ridge),[0,0],[G-I,0],[G-I,j],[0,j]),l.quadUV(W(G,q,R),W(I,q,R),W(I,D,_.ridge),W(G,D,_.ridge),[0,0],[G-I,0],[G-I,j],[0,j]),i(n,[W(I,q-.04,R-.03),W(G,q-.04,R-.03)],[W(I,E,u.beam+.1),W(G,E,u.beam+.1)]),w(n,y,I,G,q-.08,q-.02,R-.09,R);for(const F of[I,G])i(n,[W(F,q-.02,R-.09),W(F,D,R-.09)],[W(F,q-.02,R),W(F,D,_.ridge)]);qt(l,T(I,_.ridge+.03,D+.04),T(G,_.ridge+.03,D+.04),.1,.1,10)}const v=P0({key:"west-awning",translucency:!0,surface:`
PS pilotSurface(vec3 wp,vec2 uv,vec3 wn){
  PS s=newPS();
  s.albedo=vec3(.80,.76,.68)*(.95+.06*vnoise(wp*120.));
  s.trans=.2; s.rough=.9;
  return s;
}`});v.side=No;const k=P0({key:"west-tiles",surface:`
PS pilotSurface(vec3 wp,vec2 uv,vec3 wn){
  PS s=newPS();
  float patchy=vnoise(wp*7.), grain=vnoise(wp*60.);
  vec3 clay=mix(vec3(.62,.37,.16),vec3(.52,.23,.10),smoothstep(.35,.75,vPSeed));
  clay=mix(clay,vec3(.70,.50,.27),smoothstep(.8,.95,vPSeed));
  s.albedo=mix(clay,vec3(.27,.20,.13),.55*smoothstep(.55,.85,patchy))*(.88+.2*grain);
  s.rough=.92; s.height=grain*.002;
  return s;
}`}),z=(u,y,S,P=!0)=>{if(!y.idx.length)return;const T=new V0(y.build(),S);T.name="MP1-west-"+u,T.castShadow=P,T.receiveShadow=!0,o.add(T)};return z("walls",t,e.stucco),z("mouldings",n,e.painted),z("shutters",s,e.timber),z("glass",a,e.glass,!1),z("iron",r,e.ironBlack),z("tiles",l,k),z("sills",c,e.terracotta),z("awning",d,v),z("lanterns",p,e.glass,!1),o}const Fi=new et,Ni=new et,Bi=new et;function hs(e,o,t,n){const s=(r,l)=>l.set(e.pos[r*3],e.pos[r*3+1],e.pos[r*3+2]),a=s(o,new et);s(t,Fi).sub(a),s(n,Ni).sub(a),Bi.set(e.nor[o*3]+e.nor[t*3]+e.nor[n*3],e.nor[o*3+1]+e.nor[t*3+1]+e.nor[n*3+1],e.nor[o*3+2]+e.nor[t*3+2]+e.nor[n*3+2]),Fi.cross(Ni).dot(Bi)<0?e.tri(o,n,t):e.tri(o,t,n)}function G1(e,[o,t],n,s,a=14,r=0,l=Math.PI*2){const c=e.vertexCount;let d=0;s.forEach(([w,h],i)=>{const[m,f]=s[Math.max(0,i-1)],[b,x]=s[Math.min(s.length-1,i+1)],g=Math.hypot(b-m,x-f)||1,v=(x-f)/g,k=-(b-m)/g;i&&(d+=Math.hypot(w-m,h-f));for(let z=0;z<=a;z++){const M=r+(l-r)*z/a;e.vertex([o+Math.cos(M)*w,n+h,t+Math.sin(M)*w],[Math.cos(M)*v,k,Math.sin(M)*v],(w||.01)*M,d)}});const p=a+1;for(let w=1;w<s.length;w++)for(let h=0;h<a;h++){const i=c+(w-1)*p+h,m=c+w*p+h;s[w-1][0]>0&&hs(e,i,i+1,m),s[w][0]>0&&hs(e,i+1,m+1,m)}}function Vi(e,o,t,n,s,a){const l=[0,1,2,3].map(i=>{const m=i*Math.PI/6;return[.03-Math.cos(m)*.03,s-.03+Math.sin(m)*.03]}),c=[[0,n],...l,...l.map(([i,m])=>[t-i,m]).reverse(),[t,n]],d=o.slice(1).map((i,m)=>{const f=o[m],b=Math.hypot(i[0]-f[0],i[1]-f[1]);return[(i[0]-f[0])/b,(i[1]-f[1])/b]}),p=([i,m])=>[-m*a,i*a];let w=0;const h=[];d.forEach((i,m)=>{const f=Math.hypot(o[m+1][0]-o[m][0],o[m+1][1]-o[m][1]),b=[m,m+1].map((x,g)=>{const v=g?d[m+1]:d[m-1],k=p(i),z=v?p(v):k,M=v&&i[0]*v[0]+i[1]*v[1]>.8,u=[k[0]+z[0],k[1]+z[1]],y=2/Math.max(u[0]**2+u[1]**2,.8),S=[u[0]*y,u[1]*y],P=Math.hypot(...u),T=M?[u[0]/P,u[1]/P]:k;return c.map(([E,_],I)=>{const[G,q]=c[Math.max(0,I-1)],[R,D]=c[Math.min(c.length-1,I+1)],j=Math.hypot(R-G,D-q),W=-(D-q)/j,C=(R-G)/j,B=[o[x][0]+S[0]*E,_,o[x][1]+S[1]*E];return{at:B,id:e.vertex(B,[T[0]*W,C,T[1]*W],w+g*f,_)}})});m||h.push(b[0].map(x=>x.at)),m===d.length-1&&h.push(b[1].map(x=>x.at));for(let x=1;x<c.length;x++){const[g,v,k,z]=[b[0][x-1].id,b[1][x-1].id,b[1][x].id,b[0][x].id];hs(e,g,v,k),hs(e,g,k,z)}w+=f}),h.forEach((i,m)=>{const f=m?d[d.length-1]:[-d[0][0],-d[0][1]],b=i.map(x=>e.vertex(x,[f[0],0,f[1]],0,x[1]));for(let x=1;x<b.length-1;x++)hs(e,b[0],b[x],b[x+1])})}function Kd(e,o,t,n){const s=o.reduce((w,h)=>w+h[0],0)/o.length,a=o.reduce((w,h)=>w+h[1],0)/o.length,r=[[0,t,0],[0,n-.04,0],[.012,n-.012,.7],[.04,n,1]],l=e.vertexCount;for(const[w,h,i]of r)o.forEach(([m,f],b)=>{const[x,g]=o[(b+o.length-1)%o.length],[v,k]=o[(b+1)%o.length];let z=k-g,M=-(v-x);const u=Math.hypot(z,M);z*(m-s)+M*(f-a)<0&&(z=-z,M=-M);const y=Math.sqrt(1-i*i);e.vertex([m-z/u*w,h,f-M/u*w],[z/u*y,i,M/u*y],b*.03,h)});const c=o.length;for(let w=1;w<r.length;w++)for(let h=0;h<c;h++){const i=(h+1)%c,m=l+(w-1)*c,f=l+w*c;hs(e,m+h,m+i,f+h),hs(e,m+i,f+i,f+h)}const d=e.vertex([s,n,a],[0,1,0],0,0),p=l+(r.length-1)*c;for(let w=0;w<c;w++)hs(e,d,p+w,p+(w+1)%c)}function Le(e,o,t,n,s,a,r,l){e.obox(...ot(o,(t+n)/2,(s+a)/2),o.ax,o.az,n-t,a-s,r,l)}function Uo(e,o,t,n,s,a=0){const r=t/2+a,l=o+n+a,c=(r*r+s*s)/(2*s),d=Math.asin(r/c);return[[e-r,o],...Array.from({length:15},(p,w)=>{const h=-d+2*d*w/14;return[e+Math.sin(h)*c,l-c+Math.cos(h)*c]}),[e+r,o]]}function Jd(e,o,t,n,s){const a=t/2,r=(a*a+n*n)/(2*n),l=Math.asin(a/r),c=d=>Array.from({length:17},(p,w)=>{const h=-l+2*l*w/16;return[e+Math.sin(h)*d,o-r+Math.cos(h)*d]});return[...c(r),...c(r+s).reverse()]}function C1(e,o,t,n,s,a,r,l){const d=[[s,s+.1],...l?[[l-.045,l+.045]]:[],[a-.06,a]];for(const[w,h]of[[t,t+.055],[n-.055,n]])Le(e,o,w,h,r,r+.035,s,a);for(const[w,h]of d)Le(e,o,t+.055,n-.055,r+.003,r+.035,w,h);const p=(w,h,i)=>{const[m,f]=ot(o,w,h);return[m,i,f]};for(let w=1;w<d.length;w++){const h=d[w-1][1],i=d[w][0],m=Math.round((i-h)/.046),f=(i-h)/m;for(let b=0;b<m;b++){const x=h+b*f,g=t+.055,v=n-.055;e.quad(p(v,r+.006,x),p(g,r+.006,x),p(g,r+.03,x+f*1.05),p(v,r+.03,x+f*1.05)),e.quad(p(v,r+.016,x-.011),p(g,r+.016,x-.011),p(g,r+.006,x),p(v,r+.006,x))}}}function Qd(e,o,t,n){const{frame:s,width:a,depth:r}=Ph,l=$e+2.72,c=.27,d=z=>6.09+.56*z,p=(z,M,u,y)=>[[z,u],[M,u],[M,y],[z,y]],w=(z,M,u)=>{const[y,S]=ot(s,z,M);return[y,u,S]};function h(z,M,u,y,S,P){const _=Array.from({length:z},(G,q)=>a*(q+.5)/z),I=_.map(G=>Uo(G,S,.91,P,.14));qe(e,s,M,M+.26,p(0,a,u,y),I);for(const G of _){qe(o,s,M+.14,M+.19,Uo(G,S,.91,P,.14,.01));for(const[q,R]of[[G-.91/2,G-.005],[G+.005,G+.91/2]])C1(o,s,q,R,S+.01,S+P-.14,M+.1,S+P*.52)}}h(2,0,-.02,l-.18,$e,2.14),h(3,c,l-.02,d(c)-.035,l+.035,2.6),qe(e,s,-.22,r+.12,p(-.025,a+.025,l-.21,l)),qe(e,s,-.265,-.205,p(-.06,a+.06,l-.11,l-.035));const i=N0(ot(s,a,0),[s.cx,s.cz]);for(const z of[0,a-.105])qe(e,i,z,z+.105,[[.02,l],[c+.02,l],[c+.02,d(c)],[.02,d(.02)]]);qe(e,i,-.08,.06,p(c,1.05,l-.02,d(c)-.055));for(const z of[.11,a/2,a-.11])qe(o,i,z-.035,z+.035,[[-.2,l-.21],[0,l-.77],[0,l-.21]]);const m=-.105;for(const z of[l+.09,l+1.01]){qe(o,s,m-.038,m+.038,p(.055,a-.055,z,z+.055));for(const M of[.09,a-.09])Le(o,s,M-.032,M+.032,m,.06,z,z+.055)}for(let z=0;z<=24;z++){const M=.09+(a-.18)*z/24,u=z%8===0,y=u?.043:.022;Le(o,s,M-y,M+y,m-y,m+y,u?l:l+.13,u?d(m)-.12:l+1.02)}const f=-.34,b=(z,M,u,y,S,P)=>qe(o,i,u,y,[[z,d(z)+P-S],[M,d(M)+P-S],[M,d(M)+P],[z,d(z)+P]]);b(f,c+.035,-.09,a+.09,.085,0),b(m-.065,m+.065,.015,a-.015,.12,-.08),qe(e,s,f-.025,f+.02,p(-.1,a+.1,d(f)-.09,d(f)+.01));const x=t.seed;t.seed=n;const g=16,v=2,k=(c-f)/v;for(let z=0;z<g;z++){const M=(a+.18)*(z+.5)/g-.09;for(let u=0;u<v;u++){const y=(S,P,T)=>{const E=Math.PI*P/8,_=(S?.088:.111)-T,I=f+u*k+(S?k+.012:-.053);return w(M-_*Math.cos(E),I,d(I)+.003+_*Math.sin(E))};for(let S=0;S<8;S++)t.quad(y(!1,S,0),y(!0,S,0),y(!0,S+1,0),y(!1,S+1,0)),t.quad(y(!1,S,0),y(!1,S+1,0),y(!1,S+1,.016),y(!1,S,.016)),u===0&&t.quad(y(!1,S,.016),y(!1,S+1,.016),y(!0,S+1,.016),y(!0,S,.016))}}t.seed=x}const tf=0,Or=1,ef=2,of=3,$r=4,Yr=5,Ui=6,L1=[];function nf(e,o,t){return I2(e,o)?(L1.push({p:e,q:o,height:t}),!0):!1}function Xr(e,o,t,n){const s=r=>n*w0(o,...r)[1]-t-.02,a=[];for(let r=0;r<e.length;r++){const l=e[r],c=e[(r+1)%e.length],d=s(l),p=s(c);if(d>=0&&a.push(l),d*p<0){const w=d/(d-p);a.push([l[0]+(c[0]-l[0])*w,l[1]+(c[1]-l[1])*w])}}return a}function sf(e){const o=new no;o.name="NP1-gateway-patio";const t=new I0,n=new I0,s=new I0,a=new I0,r=new I0,l=new I0,c=new I0;n.horizontal(f1,.012);for(const x of[_e,nn])n.horizontal(x.outline,.008);n.horizontal(kl(_e),$e),s.horizontal(Xr(nn.outline,en,sn.width/2,-1),nn.rise+.012);for(const x of z2(_e)){const g=Wa(_e),v=_e.face.thickness,k=[...Za(x,g*(v-.02)),...Za(x,g*1.12).reverse()],z=Xr(k,en,qn.across,1),M=Math.sign(w0(W1,...x[0])[1]);s.horizontal(Xr(z,W1,un.width/2,M),$e+.012)}d(en,sn.stair.risers,sn.stair.tread,sn.width,0),d(W1,un.risers,un.tread,un.width,.01);for(const x of[_e,nn])for(const g of af(x))x===_e&&Math.hypot(g[0][0]-x.outline[1][0],g[0][1]-x.outline[1][1])<.001&&(g[0]=ot(en,.025,qn.across)),Vi(t,g,x.face.thickness,-.03,jr(x),Wa(x));{const{r:x,across:g,front:v,back:k}=qn,z=v+x,M=jr(_e),u=(P,T)=>ot(en,P,g+T),y=t.vertexCount,S=Array.from({length:17},(P,T)=>u(z-x*Math.sin(T*Math.PI/16),-x*Math.cos(T*Math.PI/16)));Kd(t,[...S,u(k,x),u(k,-x)],-.03,M);for(let P=3*y;P<t.pos.length;P+=3){const T=w0(en,t.pos[P],t.pos[P+2])[0];if(T>=z||t.pos[P+1]<0)continue;const E=Math.min(1,(z-T)/x),_=Math.sqrt(1-E*E);t.pos[P+1]-=x*(1-_);const I=new et(t.nor[P],t.nor[P+1],t.nor[P+2]),G=E/Math.max(_,.01);I.set(I.x-G*I.y*en.ax,I.y,I.z-G*I.y*en.az).normalize(),t.nor[P]=I.x,t.nor[P+1]=I.y,t.nor[P+2]=I.z}}{const x=cs,[g,v,k,z]=x.outline,M=x.face.thickness;Vi(t,[g,v],M,-.03,jr(x),Wa(x));const u=Za([g,v],Wa(x)*(M-.02)),y=x.rise+.012;s.horizontal([...u,k,z],y);for(const[S,P]of[[u[1],k],[k,z],[z,u[0]]])t.quad([S[0],-.03,S[1]],[P[0],-.03,P[1]],[P[0],y,P[1]],[S[0],y,S[1]])}_e.edges.forEach((x,g)=>{if(x.kind!=="end"||x.open||g===un.edge)return;const{a:v,b:k,n:z}=Gc(_e,g),M=_e.face.thickness;t.obox((v[0]+k[0])/2+z[0]*M/2,(v[1]+k[1])/2+z[1]*M/2,(k[0]-v[0])/Math.hypot(k[0]-v[0],k[1]-v[1]),(k[1]-v[1])/Math.hypot(k[0]-v[0],k[1]-v[1]),Math.hypot(k[0]-v[0],k[1]-v[1]),M,-.03,$e-.004)});for(const{p:x,q:g,height:v}of L1)!P2(x,g)&&!J1.some(k=>Ks(k,x)&&Ks(k,g))&&qe(t,N0(x,[g[0]-x[0],g[1]-x[1]]),0,.2,ms(0,Math.hypot(g[0]-x[0],g[1]-x[1])+.15,-.02,v));J1.forEach(p),Qd(t,a,c,Or);for(const x of pc)h(x);function d(x,g,v,k,z){const M=k/2-z,u=$e/g,y=(g-1)*v,S=.055;for(let P=0;P<g;P++){const T=P*v,E=u*(P+1),_=P===g-1,I=x===en&&P===0,G=_?y+.001:T+v+.02,q=Array.from({length:9},(D,j)=>[T-.022-.012*Math.sin(j*2.7+P*1.9)-(j%8?0:-.014),-M+2*M*j/8]);if(I){const D=[[G,-M],[.21,-M-.055],[.105,-M-.12]];for(let W=0;W<=6;W++){const C=Math.PI*W/12;D.push([.068-.085*Math.sin(C),-M-.065-.085*Math.cos(C)])}q.unshift(...D);const j=[...q,[G,M]].map(([W,C])=>ot(x,W+.012,C));for(let W=1;W<j.length;W++){const[C,B]=j[W-1],[O,F]=j[W];t.quad([C,-.03,B],[O,-.03,F],[O,E-S,F],[C,E-S,B])}n.horizontal([[.22,-M],[-.11,-M],[-.11,-M-.28],[.22,-M-.28]].map(([W,C])=>ot(x,W,C)),.014)}else Le(t,x,T,_?y+.05:y,-M,M,P?u*P-.01:-.03,E-S);const R=[...q,[G,M],...I?[]:[[G,-M]]].map(([D,j])=>ot(x,D,j));n.horizontal(R,E),I&&n.horizontal(R,E-S,!1);for(let D=0;D<(I?q.length:q.length-1);D++){const[j,W]=[R[D],R[D+1]];n.quad([j[0],E-S,j[1]],[W[0],E-S,W[1]],[W[0],E,W[1]],[j[0],E,j[1]]),n.quad([W[0],E-S,W[1]],[j[0],E-S,j[1]],[j[0],E,j[1]],[W[0],E,W[1]])}}}function p(x,g){const{length:v,door:k}=x,{ax:z,az:M,cx:u,cz:y,ox:S,oz:P}=x.frame,T=N0([S-u*r1,P-y*r1],[z,M]),E=L1.find(H=>Ks(x,H.p)&&Ks(x,H.q)),_=Math.max(((E==null?void 0:E.height)??6)+1.45,7.4),I=.34,G=Math.min(0,...L1.filter(H=>Ks(x,H.p)&&Ks(x,H.q)).map(H=>w0(T,...H.p)[0])),q=$e+3.88,R=x.windows.map(H=>({...H,height:1.36,rise:.17})),D=R.map(H=>Uo(H.at,q,H.width,H.height,H.rise));let j=$e,W=0;k&&(W=w0(T,...k.at)[0],j=$e+(k.step??0),D.push(Uo(W,j,k.width,k.height,k.rise))),qe(t,T,0,I,ms(G,v,-.02,_),D),Le(t,T,G,v,-.03,I+.02,_,_+.05);for(const H of R){const[at,rt,wt]=[H.at-H.width/2,H.at+H.width/2,q+H.height-H.rise];qe(a,T,.11,.16,Uo(H.at,q,H.width,H.height,H.rise,.01));for(const[Tt,Rt]of[[at,H.at-.004],[H.at+.004,rt]])C1(a,T,Tt,Rt,q+.01,wt+.02,.07,q+.6);c.seed=Or,Le(c,T,at-.06,rt+.06,-.03,.1,q-.025,q)}if(R.length===2){const H=(R[0].at+R[1].at)/2,at=ot(T,H,.015);G1(t,at,q,[[.075,0],[.075,.05],[.058,.08],[.054,1],[.062,1.03],[.062,1.05]],14),Le(t,T,H-.085,H+.085,-.075,.03,q+1.05,q+1.11)}if(!k)return;const C=R.length===1,B=C?-.12:0,O=k.lanterns.map(H=>W-H);if(C){const H=Math.min(...O)-.2,at=Math.max(...O)+.2,rt=R[0];qe(t,T,B,0,ms(H,at,-.02,q-.1),[Uo(W,j,k.width,k.height,k.rise)]);for(const[Rt,t0,mt]of[[-.1,-.03,.1],[-.16,-.1,.06],[-.2,-.16,.03],[-.62,-.56,.07],[-.68,-.62,.035]])qe(t,T,B-mt,.004,ms(H-mt,at+mt,q+Rt,q+t0));const wt=rt.width/2,Tt=q+rt.height;qe(t,T,-.045,0,ms(rt.at-wt-.13,rt.at+wt+.13,q-.04,Tt+.52),[Uo(rt.at,q,rt.width,rt.height,rt.rise)]);for(const[Rt,t0,mt]of[[.1,.15,.05],[.42,.47,.04],[.47,.52,.08],[.52,.57,.12]])qe(t,T,-.045-mt,.004,ms(rt.at-wt-.13-mt,rt.at+wt+.13+mt,Tt+Rt,Tt+t0))}k.surround&&qe(t,T,-.04,0,Uo(W,$e,k.width,k.height,k.rise,k.surround),[Uo(W,j,k.width,k.height,k.rise)]),k.hood&&[[.05,0],[.09,.05],[.13,.1]].forEach(([H,at],rt)=>qe(t,T,-.04-H,0,Jd(W,j+k.height+(k.surround??0)+.1+at,k.hood+rt*.05,k.rise,rt===2?.045:.052)));const F=W-k.width/2,V=W+k.width/2,U=j+k.height-k.rise,$=.2;if(k.leaves==="louvred"){qe(a,T,$,$+.05,Uo(W,j,k.width,k.height,k.rise,.01));for(let H=0;H<4;H++)C1(a,T,F+k.width*H/4+.003,F+k.width*(H+1)/4-.003,j+.015,U+.02,$-.04,j+.96);Le(a,T,F,V,$-.045,$,U+.02,U+.06)}else{qe(l,T,$+.06,$+.1,Uo(W,j,k.width,k.height,k.rise,.01)),qe(r,T,$,$+.055,Uo(W,j,k.width,k.height,k.rise,.01),[ms(F+.08,V-.08,j+.005,U-.05)]);for(const[H,at]of[[F+.08,W-.004],[W+.004,V-.08]]){for(const[rt,wt]of[[H,H+.085],[at-.085,at]])Le(r,T,rt,wt,$+.012,$+.06,j+.02,U-.05);for(const[rt,wt]of[[j+.02,j+.3],[j+.95,j+1.01],[U-.14,U-.05]])Le(r,T,H,at,$+.016,$+.06,rt,wt)}c.seed=Yr;for(const H of[W-.05,W+.05])Le(c,T,H-.012,H+.012,$-.03,$+.012,j+.98,j+1.1);for(const H of[-1,1]){const at=ot(T,H<0?F+.045:V-.045,$-.02),rt=ot(T,H<0?F+.19:V-.19,B-.16),wt=N0(H<0?at:rt,H<0?[rt[0]-at[0],rt[1]-at[1]]:[at[0]-rt[0],at[1]-rt[1]]),Tt=Math.hypot(rt[0]-at[0],rt[1]-at[1]),Rt=N0(ot(wt,Tt,0),[-wt.ax,-wt.az]);for(const t0 of[wt,Rt])C1(r,t0,0,Tt,j+.015,U-.04,-.04,j+.86);Le(r,wt,.01,Tt-.01,-.005,.005,j+.015,U-.04)}}if(k.step){const H=k.width/2+.08;Le(t,T,W-H,W+H,-.34,.02,$e-.01,j-.03),c.seed=tf,Le(c,T,W-H-.01,W+H+.01,-.36,$+.05,j-.03,j+.006)}for(const H of O)w(T,H,C&&H>Math.min(...O)-.2?B:0,$e+1.62);g===0&&G1(t,ot(T,v-.03,0),-.02,[[.045,0],[.045,4.3],[.03,4.36],[0,4.38]],10)}function w(x,g,v,k){const z=ot(x,g,v-.115);Le(t,x,g-.03,g+.03,v-.08,v,k+.06,k+.12),Le(t,x,g-.045,g+.045,v-.015,v,k-.12,k+.2),G1(t,z,k,[[0,-.33],[.022,-.31],[.012,-.275],[.045,-.23],[.085,-.19],[.085,-.17],[.072,-.165],[.072,.15],[.09,.16],[.09,.18],[.06,.235],[.02,.265],[.018,.3],[0,.31]],16),c.seed=Yr;for(let M=0;M<8;M++){const u=(M+.5)*Math.PI/4;c.obox(z[0]+Math.cos(u)*.0705,z[1]+Math.sin(u)*.0705,-Math.sin(u),Math.cos(u),.024,.008,k-.12,k+.1)}}function h(x){const g=N0(x.at,A2(x.turn??0)),v=$e,k=(M,u,y)=>{const[S,P]=ot(g,M,u);return new et(S,v+y,P)},z=(M,u,y,S)=>{const[P,T,E,_]=[M,u,y,S].map(I=>[I.x,I.y,I.z]);c.quad(P,T,E,_),c.quad(_,E,T,P)};if(x.kind==="dining-set"){const M=la.length/2,u=la.width/2;for(let S=0;S<7;S++){const P=-u+la.width*S/7+.0025,T=-u+la.width*(S+1)/7-.0025;c.seed=of+S*.05,Le(c,g,-M,M,P,T,v+.713,v+.74);const E=(_,I)=>k(_,I,.713).toArray();c.quad(E(-M,P),E(M,P),E(M,T),E(-M,T))}c.seed=$r;for(const S of[-u+.09,u-.09])Le(c,g,-M+.05,M-.05,S-.02,S+.02,v+.66,v+.714);for(const S of[-M+.08,M-.08]){Le(c,g,S-.02,S+.02,-u+.09,u-.09,v+.66,v+.714);for(const P of[-u+.09,u-.09])Le(c,g,S-.025,S+.025,P-.025,P+.025,v,v+.714)}const y=(x.seats??6)/2;for(const S of[-1,1])for(let P=0;P<y;P++){const T=(P-(y-1)/2)*.6,E=G=>S*(u+.06+G),_=.24,I=[[0,.43],[.4,.4],[.47,.5],[.56,.95]];for(let G=1;G<I.length;G++){const[q,R]=I[G-1],[D,j]=I[G];c.seed=Ui,z(k(T-_+.02,E(q),R),k(T+_-.02,E(q),R),k(T+_-.02,E(D),j),k(T-_+.02,E(D),j)),c.seed=$r;for(const W of[-_,_])qt(c,k(T+W,E(q),R),k(T+W,E(D),j),.013)}c.seed=$r,qt(c,k(T-_,E(.56),.95),k(T+_,E(.56),.95),.013);for(const G of[-_,_])qt(c,k(T+G,E(.02),0),k(T+G,E(.03),.64),.014),qt(c,k(T+G,E(.5),0),k(T+G,E(.4),.42),.014),qt(c,k(T+G,E(0),.64),k(T+G,E(.5),.66),.018)}}else if(x.kind==="wrapped-parasol"){c.seed=ef,Le(c,g,-.25,.25,-.25,.25,v,v+.09),Le(c,g,-.21,.21,-.21,.21,v+.09,v+.14),c.seed=Ui;const M=[[.14,.15],[.3,.155],[.8,.165],[1.3,.15],[1.7,.135],[2.05,.115],[2.2,.095],[2.28,.065],[2.31,.004]],u=18,y=([S,P],T)=>Array.from({length:u+1},(E,_)=>{const I=_*2*Math.PI/u,G=P*(1+.1*Math.sin(I*5+T*.5)+.05*Math.sin(I*3-T));return k(Math.cos(I)*G,Math.sin(I)*G,S)});for(let S=1;S<M.length;S++){const P=y(M[S-1],S-1),T=y(M[S],S);for(let E=0;E<u;E++)z(P[E+1],P[E],T[E],T[E+1])}}else if(x.kind==="chiminea"){const M=x.at;c.seed=Or,G1(c,M,v,[[.05,.2],[.15,.22],[.215,.32],[.235,.43],[.21,.55],[.14,.64],[.09,.69],[.08,.76],[.085,.88],[.12,.93],[.125,.96],[.1,.965],[.07,.93],[.06,.8]],20),c.seed=Yr;for(let T=0;T<3;T++){const E=T*2*Math.PI/3+.4;qt(c,k(Math.cos(E)*.12,Math.sin(E)*.12,.25),k(Math.cos(E)*.24,Math.sin(E)*.24,0),.016)}const u=pc.find(T=>T.kind==="dining-set").at,y=Math.hypot(u[0]-M[0],u[1]-M[1]),S=[(u[0]-M[0])/y,(u[1]-M[1])/y],P=N0([M[0]+S[0]*.205,M[1]+S[1]*.205],[-S[1],S[0]]);qe(c,P,-.03,.03,Uo(0,v+.3,.2,.22,.09))}}const i=P0({key:"gateway-lime",surface:`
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
}`}),m=P0({key:"gateway-stone",surface:`${Cc}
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
}`}),f=P0({key:"gateway-pieces",surface:`
PS pilotSurface(vec3 wp,vec2 uv,vec3 wn){
  PS s=newPS();
  float k=floor(vPSeed+.5), n=fbm3(wp*9.), g=vnoise(wp*150.);
  vec3 c=vec3(.23,.062,.045); float r=.62;
  if(k==1.){ c=vec3(.42,.17,.085); r=.88; }
  else if(k==2.){ c=vec3(.76,.71,.60); r=.86; }
  else if(k==3.){
    // obox runs U across the top and V along it. Swap on the vertical edges.
    vec2 board=abs(wn.y)>.5 ? uv : uv.yx;
    float grain=fbm2(board*vec2(49.,1.9)+vPSeed*113.);
    s.albedo=vec3(.65,.60,.52)*(.88+.24*grain+.04*n);
    s.rough=.81; s.height=.00035*grain;
    return s;
  }
  else if(k==4.){ c=vec3(.83,.83,.81); r=.42; }
  else if(k==5.){ c=vec3(.022,.021,.02); r=.75; }
  else if(k==6.){ c=vec3(.84,.83,.79); r=.88; }
  else if(k==7.){ c=vec3(.03,.055,.045); r=.5; }
  s.albedo=c*(k==4.||k==6. ? .96+.06*n : .82+.32*n+.05*g);
  s.rough=r; s.height=.0004*g;
  return s;
}`}),b=(x,g,v,k=!0)=>{if(!g.idx.length)return;const z=new V0(g.build(),v);z.name="NP1-"+x,z.castShadow=k,z.receiveShadow=!0,o.add(z)};return b("paving",n,m,!1),b("soil",s,e.soilMound,!1),b("white",t,i),b("shutters",a,e.timberDark),b("doors",r,e.timberDark),b("glass",l,e.glass,!1),b("pieces",c,f),o}const ms=(e,o,t,n)=>[[e,t],[o,t],[o,n],[e,n]],Ks=(e,o)=>{const[t,n]=w0(e.frame,...o);return Math.abs(n)<.05&&t>-.4&&t<e.length+.05};function af(e){const o=[],t=e.edges.map((r,l)=>r.kind==="face"&&!e.openings.some(c=>c.edge===l)),n=t.length,s=t.findIndex((r,l)=>r&&!t[(l+n-1)%n]);let a=!1;for(let r=0;r<n;r++){const l=(s+r)%n;if(!t[l]){a=!1;continue}const{a:c,b:d}=Gc(e,l);a||o.push([c]),o[o.length-1].push(d),a=!0}return o}const Mc=.026,Q2=46,ss=Q2*Mc/2;function rf(e,o){const t=document.createElement("canvas");t.width=1536,t.height=192;const n=t.getContext("2d");n.fillStyle="#151814",n.fillRect(0,0,1536,192),n.fillStyle="#fff4db",n.textAlign="center",n.font="156px serif";const s=new h1(t);s.colorSpace=Rc;const a=or(s,new k0(.95,.94,.89),"W1-letters"),r=[],l=[],c=[];let d=13.21,p=0;for(const i of"CALLE DE MIGUEL"){if(i===" "){d-=.09;continue}n.fillText(i,(p+.5)*116,149,88),o("ironBlack",d-.04,d+.04,.97,.991,1.976,2.15);for(const[f,b]of[[0,1],[1,1],[0,0],[1,0]])r.push(...ue(L0(d+(.5-f)*.079,.968,2.063+(b-.5)*.167))),l.push((p+f)*116/1536,b);const m=p*4;c.push(m,m+2,m+1,m+2,m+3,m+1),d-=.085,p++}const w=new Fo;w.setAttribute("position",new ye(r,3)),w.setAttribute("uv",new ye(l,2)),w.setAttribute("aSeed",new ye(new Array(r.length/3).fill(0),1)),w.setIndex(c),w.computeVertexNormals(),a.side=No;const h=new V0(w,a);h.name="W1-sign",h.receiveShadow=!0,e.add(h)}function cf(e,o,t,n){const s=t("ironBlack"),a=t("ironGreen");function r(d,p,w,h){const i=h/2;o("lanternPane",d-i*.82,d+i*.82,p-i*.82,p+i*.82,w,w+h*1.32);for(const f of[-1,1])for(const b of[-1,1]){const x=L0(d+f*i*.78,p+b*i*.78,w),g=L0(d+f*i,p+b*i,w+h*1.35);qt(s,x,g,.01),qt(s,g,L0(d,p,w+h*1.87),.018)}o("ironBlack",d-i*.86,d+i*.86,p-i*.86,p+i*.86,w-.014,w+.014),o("ironBlack",d-i*1.15,d+i*1.15,p-i*1.15,p+i*1.15,w+h*1.31,w+h*1.36);const m=(f,b,x)=>ue(L0(d+(f===0||f===3?-b:b),p+(f<2?-b:b),w+h*x));for(let f=0;f<4;f++){const b=(f+1)%4;s.quad(m(b,i*1.15,1.36),m(f,i*1.15,1.36),m(f,.018,1.86),m(b,.018,1.86))}qt(s,L0(d,p,w+h*1.72),L0(d,p,w+h*2.07),.035,.012)}function l(d,p,w,h,i){const m=d-w/2,f=d+w/2;o("painted",m-.055,f+.055,p-.19,p+.08,h-.19,h),o("terracotta",m-.05,f+.05,p-.205,p+.12,h,h+.032),o("painted",m-.07,f+.07,p-.18,p+.08,i,i+.085),o("painted",m-.105,f+.105,p-.21,p+.04,i+.085,i+.14);const b=Math.round(w/.109);for(let x=0;x<=b;x++){const g=m+x*w/b;o("ironGreen",g-.009,g+.009,p-.169,p-.15,h+.03,i)}for(const x of[h+.08,h+.48,h+.56,i-.55,i-.47,i-.04]){o("ironGreen",m-.012,f+.012,p-.178,p-.153,x,x+.021);for(const g of[m,f])o("ironGreen",g-.011,g+.011,p-.16,p+.06,x,x+.021)}}n.forEach(({s:d,face:p,width:w,sill:h,head:i},m)=>{if(m)for(const b of[-1,1]){const x=d+b*w*.25;o("timberBench",x-w*.245,x+w*.245,p+.077,p+.122,h,i);for(const g of[-1,1]){const v=x+g*(w*.25-.032);o("timberDark",v-.029,v+.029,p+.047,p+.079,h,i)}for(let g=h+.09;g<i-.05;g+=.055)o("timberDark",x-w*.25+.061,x+w*.25-.061,p+.064,p+.08,g,g+.043)}if(!m){o("timberBench",d-.405,d+.405,p+.092,p+.122,h,i),o("timber",d-.322,d+.322,p+.07,p+.092,h+.092,i-.1),o("timberBench",d-.295,d+.295,p+.062,p+.07,h+.123,i-.128);for(const x of[-1,1]){const g=d+x*.37;o("timberDark",g-.036,g+.036,p+.035,p+.1,h,i)}for(let x=0;x<48;x++){const g=d-.48+x*.02;o("painted",g,g+.02,p-.064,p+.014,h-.15-.045*Math.sin(Math.PI*(x%12)/12),h)}o("terracotta",d-.5,d+.5,p-.052,p+.119,h-.044,h+.011);for(const x of[-1,1]){const g=d+x*(w/2+.055);o("painted",g-.055,g+.055,p-.047,p+.02,h-.14,i+.043)}const b=[[d-ss,i]];for(let x=0;x<Q2;x++){const g=x*Mc-ss,v=d+((x+1)*Mc-ss),k=2.59+.122*Math.cos(5.1*g);b.push([d+g,k],[v,k]),o("painted",d+g,v,.804,1.32,k-.006,k+.065),o("coping",d+g,v,.846,.99,k-.043,k-.005)}b.push([d+ss,i]),qe(t("stucco"),_s,.985,1.26,b);return}o("stucco",d-w/2,d+w/2,p,p+.047,h,h+.49),o("stucco",d-w/2,d+w/2,p,p+.047,i-.23,i),o("terracotta",d-w/2,d+w/2,p-.02,p+.06,h+.49,h+.515),o("stucco",d-w/2-.035,d+w/2+.035,p-.148,p+.005,0,h-.19),o("painted",d-w/2-.05,d+w/2+.05,p-.175,p-.14,0,.756),l(d,p,w,h,i),o("timberDark",d-.48,d+.48,p-.011,p+.025,4.18,5.54),l(d,p,.96,4.18,5.54);const f=d+.99;o("ironBlack",f-.05,f+.05,p-.045,p+.02,2.42,2.86),qt(s,L0(f,p,2.56),L0(f,p-.45,2.56),.017);for(let b=0;b<22;b++){const x=g=>L0(f,p-.22+.17*Math.cos(g),2.44+.12*Math.sin(g));qt(s,x(b*.237),x((b+1)*.237),.008)}for(const b of[.093,.303]){const x=g=>L0(f,p-b+.072*Math.cos(g)*(1-g/10),2.485+.067*Math.sin(g)*(1-g/10));for(let g=0;g<20;g++)qt(s,x(.3*g),x(.3*(g+1)),.006)}r(f,p-.44,2.565,.225)}),rf(e,o);for(const[d,p,w]of[[15.42,19.72,1.13],[19.72,25.65,.97]]){o("painted",d,p,w-.032,w,3.52,3.6),o("stucco",d,p,w-.12,1.93,6.23,6.36),o("coping",d,p,w-.19,w-.12,6.29,6.36);const h=Math.ceil((p-d)/.166);for(let i=0;i<h;i++){const m=d+(i+.5)*(p-d)/h;qt(t("roof"),L0(m,w-.2,6.39),L0(m,1.95,6.54),.083,.071,10)}}qt(t("painted"),L0(19.63,1.046,.59),L0(19.63,1.046,6.28),.044);for(const d of[.84,3.48,5.92])o("ironGreen",19.6,19.66,1.05,1.15,d,d+.029),qt(a,L0(19.63,1.046,d),L0(19.63,1.046,d+.029),.05,.05,10);for(let d=0;d<30;d++){const p=-1.93+d*.031,w=2.02+.14*Math.sin(d*Math.PI/30);o("stucco",8.84,9.16,p,p+.031,1.97,w),o("painted",8.8,9.2,p,p+.031,w-.01,w+.042)}o("painted",9.15,9.39,-1.66,-1.3,1.27,1.73),o("ironGreen",9.16,9.395,-1.665,-1.295,1.73,1.86),o("ironBlack",9.395,9.4,-1.625,-1.335,1.738,1.811),o("ironGreen",9.16,9.44,-1.68,-1.28,1.856,1.89),qt(a,L0(9.58,-1.88,1.05),L0(9.58,-1.88,3.58),.057,.034,10),qt(a,L0(9.58,-1.88,1.05),L0(9.58,-1.88,1.37),.14,.07,10),r(9.58,-1.88,3.57,.29);for(let d=0;d<=30;d++){const p=-.905+d*.0314;o("steel",10.046,10.152,p,p+.006,.577,.581)}for(let d=0;d<3;d++)for(let p=0;p<2;p++)o("ironBlack",10.11+d*.06,10.14+d*.06,-1.26+.11*p,-1.17+.11*p,.578,.581);function c(d,p,w,h,i,m){const f=(g,v)=>ue(L0(g,v,sa(g)+m)),b=[f(p,h),f(p,i),f(w,i),f(w,h)];t(d).quad(b[0],b[1],b[2],b[3]);const x=m<=.005?m+.001:m-.0049;for(let g=0;g<4;g++){const v=b[g],k=b[(g+1)%4];t(d).quad([v[0],v[1]-x,v[2]],[k[0],k[1]-x,k[2]],k,v)}}c("ironBlack",8.51,8.89,-.514,-.124,.003),c("pot",8.52,8.88,-.503,-.137,.005);for(let d=0;d<19;d++)c("terracotta",8.535+.018*d,8.539+.018*d,-.49,-.15,.006);c("ironBlack",8.69,8.71,-.33,-.31,.008);for(const[d,p,w,h]of[[13.35,.36,.41,.41],[28.24,.36,.308,.51],[28.6,.36,.308,.51],[29.14,.36,.19,.36]]){const i=p-h/2,m=p+h/2,f=d-w/2,b=d+w/2;if(c("ironBlack",f,b,i,m,.003),c(d<15?"coping":"ironGreen",f+.012,b-.012,i+.012,m-.012,.005),d>15){for(let x=i+.025;x<m-.018;x+=.016)c("ironBlack",f+.018,b-.018,x,x+.005,.0065);if(d<29)for(let x=f+.025;x<b-.018;x+=.022)c("ironBlack",x,x+.004,i+.018,m-.018,.0075);for(const x of[-.019,.019])c("ironBlack",d-.01,d+.01,p+x-.015,p+x+.015,.009)}else c("ironBlack",d-.013,d+.013,p-.011,p+.011,.007)}}const Hi=[{s:14.25,face:.99,width:.84,sill:1.42,head:2.46},{s:17.48,face:1.13,width:1.33,sill:1.13,head:2.86},{s:22.83,face:.97,width:1.18,sill:1.13,head:2.86}];function lf(e,o){const t=new no;t.name="W1";const n=new Map;function s(m){return n.has(m)||n.set(m,new I0),n.get(m)}const a=(m,f,b)=>{const[x,g]=m===ur?Lc(f):ae(m,f);return[x,b,g]},r=(m,f,b,x,g,v,k)=>{if(m==="coping"){vo(s(m),[a(f,x,k),a(f,g,k),a(b,g,k),a(b,x,k)],k-v);return}const[z,M]=ae((f+b)/2,(x+g)/2);v>0&&s(m).quad(a(f,x,v),a(b,x,v),a(b,g,v),a(f,g,v)),s(m).obox(z,M,_s.ax,_s.az,b-f,g-x,v,k)};function l(m,f,b,x=!0){const g=new V0(f.build(),b);g.name=m,g.receiveShadow=!0,g.castShadow=x,t.add(g)}const c=new I0;for(let m=1;m<ua.length;m++){const[f,b]=ua[m-1],[x,g]=ua[m],v=m===4?1.12:1.03;c.quad(a(f,-v,b),a(f,v,b),a(x,v,g),a(x,-v,g));for(const k of[-1,1]){if(k<0&&f===10.1)continue;const z=v*k,M=[a(f,z,0),a(x,z,0),a(x,z,g),a(f,z,b)];k<0&&M.reverse(),s("stucco").quad(M[0],M[1],M[2],M[3])}}const d=s("stucco");c.quad(a(10.1,-1.5,.57),a(10.1,-1.03,.57),a(11.5,-1.03,.57),a(11.5,-1.5,.57)),d.quad(a(11.5,-1.5,0),a(10.1,-1.5,0),a(10.1,-1.5,.57),a(11.5,-1.5,.57));function p(m,f,b,x){d.quad(a(m,f,0),a(m,b,0),a(m,b,x),a(m,f,x))}p(2,-1.03,1.03,.85),p(11.5,-1.12,-1.5,.57),p(11.5,1.03,1.12,.57),l("W1-paving",c,o,!1),r("stucco",6.4,10.09,1,1.1,0,.98),r("lawn",6.4,9.99,1.1,2.22,0,.938),r("painted",9.99,10.09,1.1,2.22,0,.98),r("stucco",6.4,9.12,-2.38,-1.01,0,1.05),r("stucco",9.12,10.1,-1.11,-1.01,0,1.055),r("stucco",10,10.1,-2.38,-1.11,0,1.055),r("lawn",9.12,10,-2.38,-1.11,0,1.018),r("coping",9.4,9.76,-2.06,-1.7,1.014,1.054),r("stucco",6.4,9.12,-2.38,-1.01,1.05,1.38),r("soil",6.46,9.04,-2.32,-1.09,1.38,1.391),r("stucco",8.84,9.16,-1.93,-1.01,1.38,1.98),r("stucco",9.12,9.16,-1.93,-1.11,1.017,1.38);for(const m of[-1,1]){const f=m<0?-1.08:.99,b=f+.09,x=s("painted"),g=sa(2)+.023,v=sa(6.4)+.023;x.quad(a(2,f,g),a(2,b,g),a(6.4,b,v),a(6.4,f,v));for(const[k,z,M]of[[2,6.4,b],[6.4,2,f]])x.quad(a(k,M,0),a(z,M,0),a(z,M,sa(z)+.023),a(k,M,sa(k)+.023));x.quad(a(2,f,0),a(2,b,0),a(2,b,g),a(2,f,g)),x.quad(a(6.4,b,0),a(6.4,f,0),a(6.4,f,v),a(6.4,b,v))}r("ironBlack",10.045,10.155,-.91,.045,.565,.578),r("terracotta",10.102,10.29,-1.28,-1.04,.53,.578),r("stucco",11.5,13.5,-2.11,-1.89,0,2.3),r("stucco",11.5,11.7,-3.12,-2.11,0,2.3);const w=(m,f,b,x)=>({left:ae(m,f),right:ae(m,b),base:0,top:x});Bs(s("painted"),[w(11.5,-.99,-.91,.707),w(24.95,-.99,-.91,.707),w(25.78,-.878,-.758,.8)]),Bs(s("soil"),[w(11.5,-1.9,-.94,.69),w(24.95,-1.9,-.94,.69),w(25.78,-1.9,-.82,.69),w(29.65,-1.9,-.82,.69)]),r("painted",11.49,11.6,-1.89,-.99,0,.707),r("coping",11.46,11.76,-3.15,-1.855,2.3,2.35),r("coping",11.76,13.5,-2.14,-1.855,2.3,2.35),r("coping",11.49,11.75,.96,3.31,2.49,2.535),r("coping",11.75,13.652,.96,1.29,2.49,2.535),r("coping",14.848,15.42,.96,1.29,2.49,2.535);function h(m,f,b,x){const{s:g,face:v,width:k,sill:z,head:M}=Hi[m],u=g-k/2,y=g+k/2,S=m===0?1.26:1.91;m===0?qe(s("stucco"),_s,v,S,[[f,0],[b,0],[b,x],[g+ss,x],[g+ss,M],[y,M],[y,z],[u,z],[u,M],[g-ss,M],[g-ss,x],[f,x]]):qe(s("stucco"),_s,v,S,[[f,0],[b,0],[b,x],[f,x]],[[[u,z],[y,z],[y,M],[u,M]]]),r("timberDark",u,y,v+.12,v+.18,z,M),m&&r("painted",f,b,v-.05,v,0,.81)}h(0,11.52,15.42,2.49),h(1,15.42,19.72,6.26),h(2,19.72,25.65,6.26),r("stucco",11.52,11.72,1.26,3.28,0,2.49);const i=new V0(new jo(.48,1.05,os.soil,20),e.soilMound);i.name="W1-Musa-bed",i.position.set(os.x,os.soil/2,os.z),i.receiveShadow=!0,t.add(i),cf(t,r,s,Hi),t.userData.dispose=()=>{t.removeFromParent(),t.traverse(m=>{var f;m instanceof V0&&(m.geometry.dispose(),(m.name.startsWith("banana-")||m.name==="W1-sign")&&((f=m.material.map)==null||f.dispose(),m.material.dispose()))})};for(const[m,f]of n)l("W1-"+m,f,e[m]);return t}const bs=.051;function hf(e){const o=new no;o.name="Eva-steps",o.position.set(Lo.ox,0,Lo.oz),o.rotation.y=Math.atan2(-Lo.az,Lo.ax);const t=new I0,n=new I0,[s,a]=re.across;re.risers.forEach((c,d)=>{const p=re.risers[d+1]??re.end,w=.5*(d+1)/re.risers.length,h=w-bs;t.box(c,0,s,p,h,a),n.box(c,h,s,c+bs,w,a),n.quad([c+bs,h,s],[c+bs,w,s],[p,w,s],[p,h,s]),n.quad([p,h,a],[p,w,a],[c+bs,w,a],[c+bs,h,a]),n.quad([p,h,s],[p,w,s],[p,w,a],[p,h,a])});function r(c,d,p){const w=(f,b)=>t.vertex([f,b,c],[0,0,p],f,b),h=w(0,0),i=w(d,0),m=w(d,.5*d/re.end);t.tri(h,p>0?i:m,p>0?m:i)}r(-.64,re.end,-1),r(s,re.risers[0],1);for(const[c,d]of[[-1.05,-.64],[a,1.05]])t.quad([re.end,0,c],[re.end,0,d],[re.end,.5,d],[re.end,.5,c]);const l=P0({key:"eva-stone",surface:`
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
}`});for(const c of[new V0(t.build(),e.painted),new V0(n.build(),l)])c.name=c.material===l?"Eva-stone":"Eva-risers",c.castShadow=c.receiveShadow=!0,o.add(c);return o}const cr=rc.regions.filter(e=>e.kind==="lawn").map(e=>e.ring),df="elena-south-lawn-west-wall",ys=(e,o)=>N0(e,[o[0]-e[0],o[1]-e[1]]),F1=(e,o)=>Math.hypot(o[0]-e[0],o[1]-e[1]);function $n(e){return(o,t,n,s,a,r,l)=>{const[c,d]=ot(e,(t+n)/2,(s+a)/2);o.obox(c,d,e.ax,e.az,Math.abs(n-t),Math.abs(a-s),r,l)}}function Zr(e,o,t,n){for(let s=1;s<o.length;s++){const a=o[s-1],r=o[s];$n(ys(a,r))(e,-.012,F1(a,r)+.012,-t/2,t/2,0,n)}}function Kr(e,o,t,n,s=!1,a=!1,r){const l=t/2,c=Math.min(.02,l*.68),d=o.map(([i,m])=>new De(i,m)),p=[],w=(i,m,f=0)=>{const b=[];r!==void 0&&(f=Math.max(f,r-n));const x=(g,v,k,z)=>b.push(e.vertex([i.x-m.y*g,v>0?v+f:0,i.y+m.x*g],[-m.y*k,z,m.x*k],g,v));x(-l,0,-1,0);for(const g of[-1,1])for(let v=0;v<=5;v++){const k=(g<0?v:5-v)*Math.PI/10;x(g*(l-c+c*Math.cos(k)),n-c+c*Math.sin(k),g*Math.cos(k),Math.sin(k))}x(l,0,1,0),p.push(b)},h=d.length;d.forEach((i,m)=>{const f=i.clone().sub(d[(m+h-1)%h]).normalize(),b=d[(m+1)%h].clone().sub(i).normalize();if(!s&&(m===0||m===h-1)){if(w(i,m===0?b:f,a&&m===0?te:0),a&&m===0){const z=w0($0,i.x,i.y)[0],M=b.x*$0.ax+b.y*$0.az;w(i.clone().addScaledVector(b,(po-z)/M),b,te)}return}const x=Math.atan2(f.cross(b),f.dot(b));if(Math.abs(x)<.001){w(i,b);return}const g=l+.006,v=i.clone().addScaledVector(f,-g*Math.tan(Math.abs(x)/2)),k=v.clone().addScaledVector(new De(-f.y,f.x),Math.sign(x)*g);for(let z=0;z<=10;z++){const M=x*z/10,u=v.clone().rotateAround(k,M),y=a&&m===1?te*w0($0,u.x,u.y)[0]/po:0;w(u,new De(Math.cos(f.angle()+M),Math.sin(f.angle()+M)),y)}}),s&&p.push(p[0]);for(let i=1;i<p.length;i++){const m=p[i-1],f=p[i];for(let b=1;b<m.length;b++)e.tri(m[b-1],m[b],f[b]),e.tri(m[b-1],f[b],f[b-1])}if(!s)for(const i of[p[0].slice().reverse(),p[p.length-1]]){const m=i.map(x=>e.pos.slice(x*3,x*3+3)),f=new et().subVectors(new et(...m[1]),new et(...m[0])).cross(new et().subVectors(new et(...m[m.length-1]),new et(...m[0]))).normalize(),b=m.map(x=>e.vertex(x,[f.x,f.y,f.z],0,x[1]));for(let x=2;x<b.length;x++)e.tri(b[0],b[x-1],b[x])}}function ff(e){const{s:o,o:t}=es.lamp,n=(a,r)=>ot(Oe,o+a,t+r),s=(a,r,l=16,c=[0,0])=>{const d=r.map(([w,h])=>Array.from({length:l},(i,m)=>{const f=.081+(w-2.802)*.045/.333,b=(m+.5)*2*Math.PI/l,x=l===4?Math.SQRT2:1,[g,v]=n(h*x*Math.cos(b)+c[0]*f,h*x*Math.sin(b)+c[1]*f);return[g,w,v]})),p=(w,h)=>a.horizontal(d[w].map(([i,,m])=>[i,m]),r[w][0],h);p(0,!1);for(let w=1;w<d.length;w++)for(let h=0;h<l;h++){const i=(h+1)%l;a.quad(d[w-1][h],d[w][h],d[w][i],d[w-1][i])}p(d.length-1,!0)};s(e.ironG,[[.09,.081],[.149,.081],[.158,.074],[.165,.069],[.234,.064],[.25,.072],[.267,.072],[.282,.054],[.421,.047],[.435,.053],[.457,.053],[.473,.037],[2.58,.033],[2.59,.039],[2.61,.039],[2.618,.032],[2.67,.034],[2.69,.055],[2.715,.058],[2.727,.047],[2.741,.05],[2.768,.086]]),s(e.ironB,[[2.765,.072],[2.777,.098],[2.796,.098],[2.803,.089]],4),s(e.glass,[[2.802,.081],[3.135,.126]],4);for(const a of[-1,1])for(const r of[-1,1])s(e.ironB,[[2.797,.008],[3.14,.009]],4,[a,r]);s(e.ironB,[[3.134,.144],[3.147,.15],[3.159,.15],[3.17,.136],[3.183,.117],[3.26,.035],[3.272,.027]],4),s(e.ironB,[[3.269,.025],[3.286,.025],[3.293,.013],[3.305,.021],[3.323,.016],[3.345,.003]],12)}function uf(e,o,t,n,s){const a=new I0;for(const mt of cr)a.horizontal(mt,.098);const r=new V0(a.build(),o.lawn);r.name="elena-junction-lawns",r.receiveShadow=!0,t.add(r);const l=new I0;for(const mt of rc.borders){const n0=mt.id==="cervantes-elena-lawn-1-curb",h0=n0?[cr[0][3],...mt.points]:mt.points;Kr(l,h0,.106,.145,!1,n0)}const c=rc.regions.find(mt=>mt.id==="cervantes-lawn-door-path");e.terra.horizontal(c.ring,.006);for(const mt of Ls.planters)Kr(l,mt.ring,mt.wall,mt.height,!0);const d=N0(Ce.origin,Ce.along),p=Ce.steps[0],[w,h]=w0($0,...ot(d,p.width/2+.07,p.back)),i=.235,m=(Ce.bed.height-i)*po/te;Kr(l,[[5.02,.85],[m,.85],[w,.85],[w,h]].map(([mt,n0])=>ot($0,mt,n0)),.14,i,!1,!0,Ce.bed.height);const b=new V0(l.build(),o.lawnLime);b.name="elena-lawn-lime",b.receiveShadow=b.castShadow=!0,t.add(b);const x=(mt,n0,h0,jt,Mt)=>{const d0=$n(mt),Kt=n0-h0/2,Lt=n0+h0/2,Qt=Math.sign(Mt);for(let Nt=0;Nt<10;Nt++){const Y=Kt+h0*Nt/10;d0(e.timberDark,Y,Y+h0/10-.004,Mt,Mt+Qt*.033,.07,jt)}for(const Nt of[Kt-.09,Lt])d0(e.painted,Nt,Nt+.09,Mt,Mt+Qt*.085,0,jt+.12);d0(e.painted,Kt-.1,Lt+.1,Mt,Mt+Qt*.12,jt,jt+.12),d0(e.terra,Kt-.04,Lt+.04,Mt,Mt+Qt*.2,0,.1),d0(e.ironB,Lt-.17,Lt-.08,Mt+Qt*.03,Mt+Qt*.094,1,1.046)};for(const mt of U1.walls.filter(n0=>n0.id.startsWith("elena-south-")))for(let n0=1;n0<mt.points.length;n0++){const h0=mt.points[n0-1],jt=mt.points[n0],Mt=ys(h0,jt),d0=F1(h0,jt),Kt=mt.thickness/2,Lt=$n(Mt),Qt=mt.id==="elena-south-mouth-patio-wall"&&n0===1,Nt=Qt?.765:0,Y=Qt?.142:0;if(Qt&&Lt(e.painted,0,d0,-Kt,Kt,0,Y),Lt(e.painted,Nt,d0,-Kt,Kt,Y,mt.height),Lt(e.painted,Nt-.025,d0+.025,-Kt-.03,Kt+.03,mt.height,mt.height+.065),Qt){const K=Kt+.03;e.painted.horizontal([ot(Mt,Nt-.025,-K),ot(Mt,d0+.025,-K),ot(Mt,d0+.025,K),ot(Mt,Nt-.025,K)],mt.height,!1)}for(const K of mt.doors){const[tt]=w0(Mt,K.at[0],K.at[1]);tt>0&&tt<d0&&x(Mt,tt,K.width,K.height,-Kt)}for(const K of es.climbers.filter(tt=>tt.wall===mt.id&&tt.segment===n0-1)){const tt=K.side==="west"?1:-1;s.push({p:ot(Mt,K.from,tt*Kt),q:ot(Mt,K.to,tt*Kt),n:[tt*Mt.cx,tt*Mt.cz],top:K.height+.24,base:K.height*.46})}if(mt.id===df&&n0===1){const K=es.sign;[...K.plaques].reverse().forEach((tt,nt)=>{const[gt,J]=ot(Mt,K.from+K.plaqueWidth/2+nt*(K.plaqueWidth+K.gap),-Kt);n.push({x:gt,z:J,y:K.y,nx:-Mt.cx,nz:-Mt.cz,text:tt,w:K.plaqueWidth,h:K.plaqueHeight,darkTiles:!0})})}}for(const mt of es.facade){const n0=$n(ys(mt.face[0],mt.face[1]));for(const h0 of mt.boxes)n0(e.painted,h0.along[0],h0.along[1],-h0.out[1],-h0.out[0],h0.y[0],h0.y[1])}const g=Ls.planters.find(mt=>mt.id==="elena-south-east-bed-mouth");e.coir.horizontal(g.ring,.108),ff(e);const{wall:v,pergola:k,steps:z}=zn,[M,u]=v.points,y=ys(M,u);Zr(e.painted,v.points,v.thickness,v.height),Zr(e.painted,v.points,v.thickness+.05,.14),x(y,v.door.along,v.door.width,v.door.height,v.thickness/2);const[S,P]=k.points,T=ys(S,P),E=F1(S,P),_=$n(T),I=k.depth/2,G=k.width/2;for(const mt of[0,E])_(e.ironG,mt-G/2,mt+G/2,-.05,.05,0,k.height),_(e.ironG,mt-G,mt+G,-.08,.08,0,.18),_(e.painted,mt-G,mt+G,-I,I,k.height-.1,k.height+.04);const q=new Qn;q.moveTo(-.1,0),q.quadraticCurveTo(E/2,.36,E+.1,0),q.lineTo(E+.1,.13),q.quadraticCurveTo(E/2,.49,-.1,.13),q.closePath();const R=new Ms(q,{depth:.094,bevelEnabled:!1,curveSegments:24});R.rotateY(-Math.atan2(T.az,T.ax));for(const mt of[-I,0,I-.094]){const n0=new V0(R,o.painted),[h0,jt]=ot(T,0,mt);n0.position.set(h0,k.height,jt),n0.castShadow=n0.receiveShadow=!0,t.add(n0)}for(let mt=0;mt<=12;mt++){const n0=mt/12,h0=k.height+.105+.18*(1-(2*n0-1)**2);_(e.timberDark,n0*E-.022,n0*E+.022,-I-.06,I+.06,h0,h0+.05)}const D=na.planter,j=kc;Zr(e.painted,[...j,j[0]],D.wall,D.height),e.coir.horizontal(j,D.height-.025);const W=$n(p1);W(e.painted,0,z.risers[0],-.41,.41,-.04,.005),z.risers.forEach((mt,n0)=>{const h0=z.risers[n0+1]??z.end,jt=Dn*(n0+1)/z.count;W(e.painted,mt,h0,-.41,.41,0,jt),W(e.terra,mt+.065,h0,-.39,.39,jt,jt+.004)});const C=$n(Lo),B=In.gatewayAlong,O=In.opening/2,F=.51+In.height;for(const mt of[-1,1]){C(e.painted,B-.15,B+.15,mt*O,mt*(O+In.pierWidth),0,F);for(let n0=0;n0<=9;n0++){const h0=B-.95+n0*.09;C(e.ironG,h0-.01,h0+.01,mt*.816,mt*.842,.54,F-.08)}for(const n0 of[.54,.73,1.52,F-.3,F-.1])C(e.ironG,B-.97,B-.12,mt*.807,mt*.85,n0,n0+.03)}C(e.painted,B-.15,B+.15,-O-In.pierWidth,O+In.pierWidth,F,F+In.headHeight),C(e.painted,B-.2,B+.2,-O-.33,O+.33,F+In.headHeight,F+In.headHeight+.07);const V=na.gateway,[U,$]=V.points,H=ys(U,$),at=$n(H),rt=ys(na.lane.from,na.lane.to),wt=-w0(rt,...U)[1]/(H.ax*rt.cx+H.az*rt.cz),[Tt,Rt]=V.opening.map(mt=>wt+mt),t0=V.pier;at(e.painted,0,Tt,-.125,.125,0,V.height),at(e.painted,Rt,F1(U,$),-.125,.125,0,V.height);for(const mt of[Tt-t0.width,Rt])at(e.painted,mt,mt+t0.width,-.37/2,t0.depth/2,0,t0.height);at(e.painted,Tt,Rt,-.125,.125,V.height,t0.height),at(e.painted,Tt-.46,Rt+.46,-.23,.23,t0.height,t0.height+.1);for(let mt=0;mt<14;mt++)at(e.ironB,Rt-.042,Rt,.11+mt*.106,.126+mt*.106,.05,1.95);for(const mt of[.05,.88,1.92])at(e.ironB,Rt-.046,Rt,.11,1.51,mt,mt+.04)}const kc=[...na.planter.ring,...zn.cap.ring.slice(1,-1).reverse()];function pf(e){const o=C0+.3,t=C0+i1+.12,n=Ns/2+.04;for(const{side:s,bays:a}of ka){const r=(l,c,d,p,w,h,i)=>{const[m,f]=ot(z0,(c+d)/2,s*(p+w)/2);l.obox(m,f,z0.ax,z0.az,d-c,w-p,h,i),h>0&&l.horizontal(Me(z0,c,d,s*p,s*w),h,!1)};for(const l of a)r(e.stucco,l-n-.005,l+n+.005,o-.005,t+.005,Cn-.005,5.8),r(e.stucco,l-n-.005,l+n+.005,t-.06,t+.005,0,Cn);r(e.stucco,.003,1.02,o-.005,C0+1.005,Cn-.005,5.76),r(e.painted,-.32,.035,C0-.115,o+.018,0,.74),r(e.painted,-.33,.048,C0-.126,o+.028,.74,.776)}}const Oi=["reference/photos/02-pool-from-upper-floor-2020-12.png"],Jr=["IMG_2193.jpg","IMG_2194.jpg","IMG_2195.jpg"],mf=[{id:"middle-pool-south-west-fronts",from:[-124.08,106.29],to:[-112.53,99.32],openings:[{u:2.55,width:1.8,y:.06,top:2.3,kind:"shutters"},{u:2.58,width:.9,y:3.95,top:5.35,kind:"shutters"},{u:6.88,width:1.88,y:.06,top:2.33,kind:"door",hood:!0},{u:6.95,width:.94,y:3.85,top:5.25,kind:"window"},{u:10.4,width:.92,y:.06,top:2.25,kind:"shutters"},{u:12.25,width:.92,y:.06,top:2.25,kind:"shutters"},{u:10.7,width:.95,y:3.02,top:5.2,kind:"shutters"},{u:12.05,width:.95,y:3.02,top:5.2,kind:"shutters"}],lamps:[[5.4,1.85],[8.35,1.85]],bay:{from:1.2,to:4.05,top:3.9},balcony:{from:8.85,to:13.4,floor:3,depth:1.38},confidence:"photographed",evidence:Oi},{id:"middle-pool-south-east-front",from:[-112.53,99.32],to:[-105.42,95.06],openings:[{u:2.7,width:1.15,y:.06,top:2.3,kind:"shutters"},{u:2.2,width:1,y:3.8,top:5.15,kind:"shutters"},{u:6.2,width:1.15,y:.06,top:2.3,kind:"shutters"},{u:6.2,width:1,y:3.8,top:5.15,kind:"shutters"}],lamps:[],confidence:"estimated",evidence:Oi},{id:"middle-pool-east-front-gate-bay",from:[-113.25,84.44],to:[-112.56,85.77],openings:[{u:.72,width:.95,y:.06,top:2.2,kind:"door"}],lamps:[],confidence:"estimated",evidence:Jr},{id:"middle-pool-east-front-first-bay",from:[-112.91,86],to:[-111.69,87.91],openings:[{u:1.13,width:1.6,y:.06,top:2.35,kind:"shutters"},{u:1.13,width:1,y:3.2,top:5.1,kind:"shutters",rail:!0}],lamps:[[.14,1.85],[2.13,1.85]],confidence:"estimated",evidence:Jr},{id:"middle-pool-east-front-second-bay",from:[-111.1,89.06],to:[-109.83,91.09],openings:[{u:1.2,width:1.6,y:.06,top:2.35,kind:"shutters"},{u:1.2,width:1,y:3.2,top:5.1,kind:"shutters",rail:!0}],lamps:[[.16,1.85],[2.24,1.85]],confidence:"inferred",evidence:Jr}],vf=[[-116.64,101.87],[-117.36,100.62],[-113.19,98.2],[-112.53,99.32]];function gf(e,o){const t=(n,[s,a])=>{const r=n.to[0]-n.from[0],l=n.to[1]-n.from[1],c=Math.hypot(r,l),d=((s-n.from[0])*r+(a-n.from[1])*l)/c;return d>-.05&&d<c+.05&&Math.abs((s-n.from[0])*l-(a-n.from[1])*r)/c<.12};return mf.find(n=>t(n,e)&&t(n,o))}function wf(e,o,t,n){const s=Math.hypot(t.to[0]-t.from[0],t.to[1]-t.from[1]),a=[(t.to[0]-t.from[0])/s,(t.to[1]-t.from[1])/s],r=a[0]*o.d[0]+a[1]*o.d[1]>0,l=(t.from[0]-o.p[0])*o.d[0]+(t.from[1]-o.p[1])*o.d[1],c=b=>l+(r?b:-b),d=(b,x,g)=>[o.p[0]+o.d[0]*b+o.n[0]*x,g,o.p[1]+o.d[1]*b+o.n[1]*x],p=(b,x,g,v,k,z,M)=>{const[u,,y]=d((x+g)/2,(v+k)/2,0);b.obox(u,y,o.d[0],o.d[1],Math.abs(g-x),Math.abs(k-v),z,M)},w=(b,x,g,v=[])=>{const k=b.vertexCount,z=[x,...v].flat(),M=[o.n[0],0,o.n[1]];for(const[y,S]of z)b.vertex(d(y,g,S),M,y,S);const u=y=>y.map(([S,P])=>new De(S,P));for(const[y,S,P]of us.triangulateShape(u(x),v.map(u))){const[T,E,_]=[z[y],z[S],z[P]];(E[0]-T[0])*(_[1]-T[1])-(E[1]-T[1])*(_[0]-T[0])>0?b.tri(k+y,k+P,k+S):b.tri(k+y,k+S,k+P)}},h=b=>Math.min(.24,b*.16),i=(b,x=0)=>{const g=c(b.u),v=b.width/2+x,k=h(b.width),z=[[g-v,b.y],[g+v,b.y]];for(let M=0;M<=14;M++){const u=1-M/7;z.push([g+u*v,b.top+x-k*u*u])}return z},m=b=>c(b)>=0&&c(b)<o.len,f=t.openings.filter(b=>c(b.u)-b.width/2>0&&c(b.u)+b.width/2<o.len);w(e.stucco,[[0,-.02],[o.len,-.02],[o.len,o.H],[0,o.H]],0,f.map(b=>i(b)));for(const b of f){const x=i(b),g=c(b.u),v=b.width/2,k=h(b.width);x.forEach(([u,y],S)=>{const[P,T]=x[(S+1)%x.length],E=[d(u,0,y),d(P,0,T),d(P,-.17,T),d(u,-.17,y)];e.painted.quad(E[0],E[1],E[2],E[3]),e.painted.quad(E[3],E[2],E[1],E[0])}),w(b.kind==="window"?e.glass:e.timberDark,x,-.17+.01);const z=u=>b.top-k*((u-g)/v)**2,M=-.17+.02;if(b.kind==="window"){p(e.timberDark,g-.03,g+.03,M,M+.03,b.y,b.top-.01);for(const u of[.28,.54,.8])p(e.timberDark,g-v,g+v,M,M+.025,b.y+(b.top-b.y)*u,b.y+(b.top-b.y)*u+.03);for(const u of[-1,1])p(e.timberDark,g+u*(v+.02)-.02,g+u*(v+.02)+.02,0,.42,b.y+.02,b.top-k),p(e.timberDark,g+u*(v-.03)-.03,g+u*(v-.03)+.03,M,M+.04,b.y,b.top-k);p(e.timberDark,g-v-.05,g+v+.05,0,.09,b.y-.06,b.y)}else{const u=b.width>1.4?4:2,y=b.width/u;for(let S=0;S<u;S++){const P=g-v+S*y+.012,T=P+y-.024,E=Math.min(z(P),z(T))-.03;for(const[_,I]of[[P,P+.055],[T-.055,T]])p(e.timber,_,I,M,M+.04,b.y+.02,E);for(const _ of[b.y+.02,b.y+(E-b.y)*.46,E-.08])p(e.timber,P,T,M,M+.038,_,_+.08);if(b.kind==="door")for(const[_,I]of[[.12,.44],[.55,.94]])p(e.timber,P+.1,T-.1,M,M+.03,b.y+(E-b.y)*_,b.y+(E-b.y)*I);else for(let _=b.y+.13;_<E-.09;_+=.058)p(e.timber,P+.05,T-.05,M+.004,M+.03,_,_+.036)}b.y<.3&&p(e.timberDark,g+.03,g+.06,M+.04,M+.08,1.02,1.12),b.y<.3?p(e.terra,g-v,g+v,-.17,.02,0,b.y+.005):p(e.painted,g-v-.08,g+v+.08,0,.09,b.y-.07,b.y)}if(b.hood){const y=v+.3,S=Array.from({length:17},(P,T)=>{const E=2*T/16-1;return[g+E*y,b.top+.36-k*1.1*E*E]});for(let P=0;P<16;P++)for(const[T,E,_]of[[.06,-.12,-.02],[.11,-.02,.05]]){const[I,G]=S[P],[q,R]=S[P+1],D=j=>{e.painted.quad(j[0],j[1],j[2],j[3]),e.painted.quad(j[3],j[2],j[1],j[0])};D([d(I,T,G+E),d(q,T,R+E),d(q,T,R+_),d(I,T,G+_)]),D([d(I,0,G+_),d(q,0,R+_),d(q,T,R+_),d(I,T,G+_)]),D([d(I,0,G+E),d(q,0,R+E),d(q,T,R+E),d(I,T,G+E)])}}if(b.rail){const u=b.y,y=v+.12;p(e.painted,g-y,g+y,0,.24,u-.09,u),p(e.ironB,g-y,g+y,.2,.23,u+.93,u+.96);for(let S=g-y;S<=g+y+.01;S+=.115)p(e.ironB,S-.007,S+.007,.208,.222,u,u+.93);for(const S of[-1,1])p(e.ironB,g+S*y-.01,g+S*y+.01,0,.23,u+.93,u+.96)}}if(t.bay&&m((t.bay.from+t.bay.to)/2)){const{from:b,to:x,top:g}=t.bay,[v,k]=[c(b),c(x)].sort((y,S)=>y-S),z=t.openings.find(y=>y.y<.3&&y.u>b&&y.u<x),M=[[v,0],[v,g],[k,g],[k,0]],u=i(z,.02).slice(2);w(e.stucco,[...M,[c(z.u)+z.width/2+.02,0],...u,[c(z.u)-z.width/2-.02,0]],.09);for(const y of[v,k])for(const S of[!1,!0]){const P=[d(y,0,0),d(y,.09,0),d(y,.09,g),d(y,0,g)];S&&P.reverse(),e.stucco.quad(P[0],P[1],P[2],P[3])}for(const[y,S,P]of[[.13,-.62,-.56],[.16,-.3,-.2],[.22,-.09,0]])p(e.painted,v-y+.09,k+y-.09,0,y,g+S,g+P)}if(t.balcony&&m((t.balcony.from+t.balcony.to)/2)){const{from:b,to:x,floor:g,depth:v}=t.balcony,[k,z]=[c(b),c(x)].sort((G,q)=>G-q);p(e.timberDark,k,z,0,v,g-.1,g),p(e.painted,k-.04,z+.04,0,v+.05,g-.2,g-.1);const M=o.H-.42;for(const G of[k+.07,z-.07]){p(e.timberDark,G-.055,G+.055,v-.13,v-.02,g,M),qt(e.timberDark,new et(...d(G,.01,g-.95)),new et(...d(G,v*.62,g-.2)),.05),p(e.timberDark,G-.03,G+.03,0,v-.1,g+.88,g+.94);for(let q=.1;q<v-.15;q+=.125)p(e.timberDark,G-.016,G+.016,q,q+.032,g,g+.88)}p(e.timberDark,k,z,v-.11,v-.04,g+.88,g+.94);for(let G=k+.17;G<z-.12;G+=.125)p(e.timberDark,G-.016,G+.016,v-.09,v-.058,g,g+.88);p(e.timberDark,k,z,v-.14,v,M,M+.14);const u=v+.3,y=M+.16,S=o.H+.02,P=Math.hypot(u,S-y),T=z-k+.3,E=[d(k-.15,u,y),d(z+.15,u,y)],_=[d(z+.15,0,S),d(k-.15,0,S)];e.roof.quadUV(E[1],E[0],_[1],_[0],[T,0],[0,0],[0,P],[T,P]),e.roof.quadUV(E[0],E[1],_[0],_[1],[0,0],[T,0],[T,P],[0,P]);const I=G=>[G[0],G[1]-.05,G[2]];e.soffit.quad(I(E[0]),I(E[1]),I(_[0]),I(_[1])),e.soffit.quad(I(_[1]),I(_[0]),I(E[1]),I(E[0])),p(e.eaveClay,k-.15,z+.15,u-.05,u+.03,y-.07,y+.05)}for(const[b,x]of t.lamps){if(!m(b))continue;const g=c(b);p(e.painted,g-.07,g+.07,0,.03,x-.02,x+.34),p(e.lantern,g-.055,g+.055,.04,.15,x+.03,x+.27);for(const z of[-1,1])for(const M of[.035,.145])p(e.painted,g+z*.06-.01,g+z*.06+.01,M,M+.018,x,x+.3);p(e.painted,g-.085,g+.085,.02,.18,x+.29,x+.33),p(e.painted,g-.075,g+.075,.025,.17,x-.02,x+.02);const[v,,k]=d(g,.1,0);n.push({x:v,y:x+.15,z:k,hanging:!1})}}function xf(e){const o=e.place,{trunk:t}=e,n=Math.sqrt(e.density);function s(h,i,m,f){const b=i[0]-h[0],x=i[1]-h[1],g=i[2]-h[2],v=Math.hypot(b,x,g);if(v<1e-4)return;const k=Math.min(.25,m*.55/v),z=Math.min(.25,f*.55/v);t(h[0]-k*b,h[1]-k*x,h[2]-k*g,i[0]+z*b,i[1]+z*x,i[2]+z*g,m,f)}const a=nn.planting,r=_e.planting;w(Qr($i(nn.outline,-.07),2),nn.rise+.09,nn.rise+a.height,v0(31701),1),S2.forEach((h,i)=>w(Qr(h,2),$e+.13,$e+r.height,v0(31690+i),0));const[l,c,d]=e.deckRow,p=[[l,d-.29],[l,d+.29],[c,d+.29],[c,d-.29]];w(Qr(p,2),.09,.82,v0(31671),0,!0);function w(h,i,m,f,b,x=!1){const g=yf(h,.17),v=g.length,k=9,z=.13,M=$=>{if($>k-4){const at=($-k+4)*Math.PI/6;return[m-z+Math.sin(at)*z,(1-Math.cos(at))*z]}const H=$/(k-3);return[i+(m-z-i)*H,(b?.2:.13)*(1-Q0.smoothstep(H,0,.45))]},u=($,H)=>{const[at,rt]=M($),[wt,Tt]=g[H%v],[Rt,t0]=B1(g,H%v),mt=.024*Math.sin(wt*4.1+at*3.4)+.02*Math.sin(Tt*6.3-at*5)+.012*Math.sin((wt+Tt)*13+at*9);return new et(wt-Rt*(rt+mt),at+($?mt*.8:0),Tt-t0*(rt+mt))},y=[],S=($,H,at)=>y.push(...$.toArray(),...H.toArray(),...at.toArray()),P=N1(g)>0;for(let $=0;$<k-1;$++)for(let H=0;H<v;H++){const[at,rt,wt,Tt]=[u($,H),u($,H+1),u($+1,H+1),u($+1,H)];P?(S(at,wt,rt),S(at,Tt,wt)):(S(at,rt,wt),S(at,wt,Tt))}const T=g.map(($,H)=>u(k-1,H));for(const[$,H,at]of us.triangulateShape(T.map(rt=>new De(rt.x,rt.z)),[]))(T[H].z-T[$].z)*(T[at].x-T[$].x)-(T[H].x-T[$].x)*(T[at].z-T[$].z)>0?S(T[$],T[H],T[at]):S(T[$],T[at],T[H]);const E=new Fo;E.setAttribute("position",new ye(y,3)),E.computeVertexNormals();const _=E.clone(),I=_.getAttribute("position"),G=_.getAttribute("normal");for(let $=0;$<I.count;$++)I.setXYZ($,I.getX($)-G.getX($)*.03,I.getY($)-G.getY($)*.03,I.getZ($)-G.getZ($)*.03);e.cores.push(_);const q=new cn,R=new et,D=new et,j=new et,W=new et,C=new et,B=new et,O=new Xe,F=new k0;for(let $=0;$<y.length;$+=9){q.a.fromArray(y,$),q.b.fromArray(y,$+3),q.c.fromArray(y,$+6),q.getNormal(R);const H=Math.floor(q.getArea()*(x?180:b?640:720)*n+f());for(let at=0;at<H;at++){D.lerpVectors(q.a,q.b,f()).lerp(q.c,1-Math.sqrt(f())),j.set(0,1,0),Math.abs(R.y)>.9&&j.set(1,0,0),j.cross(R).normalize().applyAxisAngle(R,f()*Math.PI);const rt=Q0.smoothstep(D.y,i+.15,m),wt=f()<.1+.3*rt*(.4+R.y);F.setRGB(A(f,.045,.085),A(f,.13,.215),A(f,.03,.055)).multiplyScalar((.42+.42*rt+.12*b)*(.75+.5*bf(D))),wt&&F.multiply(new k0(1.75,1.4,.95));for(const Tt of[-1,1]){W.copy(j).multiplyScalar(Tt).addScaledVector(R,A(f,.18,.75)),W.y+=A(f,-.45,.2)*(1-Math.abs(R.y)),W.normalize(),C.crossVectors(W,R).normalize().applyAxisAngle(W,A(f,-.6,.6)),O.makeBasis(C,W,B.crossVectors(C,W));const Rt=A(f,.045,.074)+A(f,.008,.032)*b;O.scale(B.set(Rt*1.15,Rt,Rt)).setPosition(D),e.hedge.add(O,F.clone().multiplyScalar(A(f,.8,1.2)))}}}for(let $=0;$<Math.abs(N1(g))*26*n;$++){const H=Math.floor(f()*v),at=u(k-1,H),[rt,wt]=B1(g,H),Tt=A(f,-.05,.5),Rt=A(f,.03,.11);for(let t0=0;t0<5;t0++)o(e.hedge,at.x-rt*Tt,at.y+Rt*t0/5,at.z-wt*Tt,A(f,-.9,.9),t0*2.4+$,A(f,-.7,.7),A(f,.035,.06),new k0(.1,.2,.05).multiplyScalar(A(f,.6,1.1)))}const V=$i(g,-.22);for(let $=0;$<v;$+=2){const[H,at]=V[$],[rt,wt]=g[($+1)%v];t(H+A(f,-.04,.04),i-.12,at+A(f,-.04,.04),(H+rt)/2,i+A(f,.1,.24),(at+wt)/2,A(f,.008,.017),.005)}if(x)return;const U=Math.round(N1(g)*(P?1:-1)*1.6);for(let $=0;$<U;$++){const H=Math.floor(f()*v),at=f()<.6,rt=u(at?k-1:k-4,H),[wt,Tt]=B1(g,H),Rt=at?A(f,0,.35):-.03;for(let t0=0;t0<2;t0++)o(e.flower,rt.x-wt*Rt,rt.y+(at?.035:0),rt.z-Tt*Rt,A(f,-.5,.5)+(at?-1.2:0),Math.atan2(wt,Tt),f()*6,A(f,.045,.062),new k0(.68,.018,.022))}}{const h=v0(3167),i=J1.find(S=>{const[P,T]=w0(S.frame,...Pa.at);return P>0&&P<S.length&&Math.abs(T)<.6}),[m]=w0(i.frame,...Pa.at),f=Pa.spread/2,b=(S,P,T)=>{const[E,_]=ot(i.frame,Math.min(S,i.length-.05),-r1-Math.max(.15,P));return[E,T,_]},x=(S,P,T,E,_,I,G)=>{const q=[],R=Math.max(2,Math.round(I/.2));for(let D=0;D<R;D++){const j=E+A(h,-.3,.3),W=I/R;let C=S+Math.sin(j)*W;const B=Math.min($e+Pa.height,T+Math.cos(j)*W),O=Q0.clamp(P+A(h,-.035,.035),.16,.32);Math.abs(C-m)>f&&(C=m+Math.sign(C-m)*f);const F=_*(1-.55*(D+1)/R),V=U=>Math.max(.003,U*(G?1.4:1.18));if(s(b(S,P,T),b(C,O,B),V(_*(1-.55*D/R)),V(F)),[S,P,T,E]=[C,O,B,j*.92],q.push([S,P,T]),G<3&&D&&h()<(G?.55:.7)&&x(S,P,T,E+(h()<.5?-1:1)*A(h,.5,1.15),F*.62,I*A(h,.35,.6),G+1),G>0&&T>$e+1.7){const U=G===3?5:2;for(let $=0;$<U;$++){const H=b(S+A(h,-.025,.025),P+A(h,0,.025),T+A(h,-.025,.025)),at=h()*6,rt=h()*6,wt=h()*6,Tt=A(h,.055,.09),Rt=new k0(A(h,.06,.12),A(h,.15,.24),A(h,.03,.06));$<Math.round(U*n)&&o(e.leaf,...H,at,rt,wt,Tt,Rt)}}}return q},g=x(m,.2,$e,-.12,.052,1.7,0);x(...g[2],.42,.036,2.3,1);const v=x(...g[4],-.55,.036,2.2,1),k=Pa.spread-(i.length-m),z=(S,P,T)=>b(m-k*S,T,$e+P);let M=b(...v[4]),u=.034;[[.16,2.19],[.29,2.31],[.42,2.34],[.54,2.48],[.63,2.45],[.73,2.61],[.86,2.56],[.95,2.49],[1,2.29]].forEach(([S,P],T)=>{const E=z(S,P,.28+.035*Math.sin(T*2)),_=.031-T*.003;if(s(M,E,u,_),M=E,u=_,T<6){let I=E;for(let G=1;G<=5;G++){const q=z(S+G*.044+A(h,-.036,.036),P+G*(.25-T*.025),A(h,.26,.34));if(s(I,q,.016-G*.002,.014-G*.002),I=q,G>=3)for(let R=0;R<8;R++)o(e.leaf,...I,h()*6,h()*6,h()*6,A(h,.055,.094),new k0(.07,A(h,.13,.22),.045))}}else for(let I=0;I<12;I++){const G=z(S+A(h,-.026,.026),P+A(h,-.038,.038),.3);o(e.bract,...G,h()*6,h()*6,h()*6,A(h,.05,.075),new k0(A(h,.33,.54),.014,.19))}})}}const bf=({x:e,y:o,z:t})=>.5+.25*Math.sin(e*6.1+o*5.3)+.25*Math.sin(t*7.7-o*6.9+e*2),N1=e=>e.reduce((o,[t,n],s)=>{const[a,r]=e[(s+1)%e.length];return o+t*r-a*n},0)/2;function B1(e,o){const[t,n]=e[(o+e.length-1)%e.length],[s,a]=e[(o+1)%e.length],r=Math.hypot(s-t,a-n)||1,l=N1(e)>0?1:-1;return[(a-n)/r*l,-(s-t)/r*l]}const $i=(e,o)=>e.map(([t,n],s)=>{const[a,r]=B1(e,s);return[t+a*o,n+r*o]});function Qr(e,o){for(let t=0;t<o;t++)e=e.flatMap(([n,s],a)=>{const[r,l]=e[(a+1)%e.length],c=Math.min(.25,.14/Math.hypot(r-n,l-s));return[[n+(r-n)*c,s+(l-s)*c],[r+(n-r)*c,l+(s-l)*c]]});return e}function yf(e,o){const t=e.map(([c,d],p)=>{const[w,h]=e[(p+1)%e.length];return Math.hypot(w-c,h-d)}),n=t.reduce((c,d)=>c+d,0),s=Math.round(n/o),a=[];let r=0,l=0;for(let c=0;c<s;c++){const d=c*n/s;for(;l+t[r]<d;)l+=t[r++];const p=(d-l)/t[r],[w,h]=e[r],[i,m]=e[(r+1)%e.length];a.push([w+(i-w)*p,h+(m-h)*p])}return a}const tl=JSON.parse(`[{"id":"o1","kind":"pool_steps","x":-179.26,"z":17.59,"evidence":"photo:reference/03-07 (north pool, sent in chat)"},{"id":"o2","kind":"pool_ladder","x":-177.88,"z":22.53,"evidence":"photo:IMG_2205.jpg, IMG_2206.jpg (solved station camera)","note":"Moved 2026-11-15 with the corrected water ring (data/pool_ring_corrections.json): its rails' deck anchors cast through the solved IMG_2205 camera to (-178.11, 23.3) and (-177.61, 23.28), and it descends over the south-west tongue's north edge into the west lobe; it stood on the old rounded nose."},{"id":"o3","kind":"pool_ladder","x":-172.62,"z":16.88,"evidence":"photo:IMG_2205.jpg, IMG_2204.jpg (solved station camera)","note":"Moved 2026-11-15 with the corrected water ring: the east ladder descends into the ladder pocket north of the deck tongue (deck anchors cast through the solved IMG_2205 camera to (-172.45, 17.46) and (-172.0, 17.43)); no ladder stands at the tongue's tip, where it was."},{"id":"o4","kind":"pump_box","x":-171.28,"z":19.6,"evidence":"photo:IMG_2205.jpg, IMG_2204.jpg (solved station camera)","turn":40.1,"note":"Moved 2026-11-15 and refitted after review: the box (model size 1.1 by 0.9 by 0.57 m) fitted jointly to its visible corners in the solved IMG_2205 (base left and front, top left, front and right) and IMG_2204 (top left, front and right) cameras: centre (-171.28, 19.60), turned 40 degrees; corners within 1-10 px, about 0.08 m rms, worst 0.15 m. It stood about 1.4 m west, crowding the corrected deck tongue's coping."},{"id":"o5","kind":"life_ring","x":-181.36,"z":16,"evidence":"photo:IMG_2204.jpg, IMG_2205.jpg (solved station camera)","note":"Refitted 2026-12-03 through solved IMG_2204 and IMG_2205 cameras onto the north deck edge left of the steps."},{"id":"o6","kind":"life_ring","x":-170.94,"z":16.86,"evidence":"photo:IMG_2204.jpg, IMG_2205.jpg (solved station camera)","note":"Moved 2026-12-03: casts through solved IMG_2204 and IMG_2205 cameras (0.37 m agreement) to the north-east deck edge north of the pump box; it previously stood ~4.8 m too far south."},{"id":"np-life-ring-west","kind":"life_ring","x":-178.35,"z":24.68,"evidence":"photo:IMG_2204.jpg, IMG_2206.jpg (solved station camera)","note":"Added 2026-12-03: third life ring on the south-west pool deck beside the Strelitzia clump (0.56 m agreement between IMG_2204 and IMG_2206)."},{"id":"o7","kind":"bird_of_paradise","x":-178.87,"z":26.5,"evidence":"photo:IMG_2204.jpg, IMG_2206.jpg (solved station camera)","note":"Moved 2026-12-03: tall left Strelitzia stem casts through solved IMG_2204 and IMG_2206 cameras (0.57 m agreement) to the lawn right against the south-west deck coping; it previously stood ~7.5 m too far north-west."},{"id":"o8","kind":"bird_of_paradise","x":-178.15,"z":26.19,"evidence":"photo:IMG_2204.jpg, IMG_2206.jpg (solved station camera)","note":"Moved 2026-12-03: right Strelitzia clump casts through solved IMG_2204 and IMG_2206 cameras (0.49 m agreement) right beside o7 against the south-west deck coping."},{"id":"o9","kind":"feathery_tree","x":-168.46,"z":11.7,"evidence":"photo:IMG_2204.jpg, IMG_2205.jpg (solved station camera)","note":"Moved 2026-11-15 with the north side re-trace: its trunk foot casts through the solved IMG_2205 camera to (-168.46, 11.7), on the lawn just south of the north paving. Its canopy overhangs the Calle Isabel route as photographed (canopyOverhangs, Dave 2026-11-16).","canopyOverhangs":true},{"id":"o10","kind":"feathery_tree","x":-163.66,"z":17.09,"evidence":"photo:reference/03-07 (north pool, sent in chat)","canopyOverhangs":true},{"id":"o12","kind":"gnarled_pollard","x":-175.35,"z":7,"turn":25,"evidence":"photo:IMG_2205.jpg, IMG_2204.jpg (solved station camera)","onTerrace":true,"note":"Moved 2026-11-15: both station cameras put the trunk at x -175.35 (IMG_2205 x 507, IMG_2204 x 1185), standing in the north patio in front of the grey awning; depth from the wall follows the photo (the single station fixes depth near the house fronts only to 1-2 m). Switched 2026-12-03 to gnarled_pollard (public/models/trees/gnarled-pollard.glb) to match the bare forked pollarded trunk photographed in IMG_2204 and IMG_2205."},{"id":"np-nw-terrace-tree","kind":"feathery_tree","x":-193.2,"z":20.6,"evidence":"photo:IMG_2204.jpg, IMG_2206.jpg (solved station camera)","onTerrace":true,"canopyOverhangs":true,"note":"Added 2026-12-03: large spreading feathery tree overhanging the north-west raised terrace dining table (IMG_2204 far left, IMG_2206 centre); trunk base cast onto the 1.93 m terrace floor."},{"id":"o13","kind":"yucca","x":-164.2,"z":22.45,"evidence":"photo:IMG_2204.jpg, IMG_2205.jpg (solved station camera)","note":"Moved 2026-11-15: the yucca's trunk base casts through the solved IMG_2205 camera to (-164.2, 22.5), on the lawn at Calle Isabel's edge just behind the white post; it was 6 m away.","canopyOverhangs":true},{"id":"o26","kind":"pool_steps","x":-125.57,"z":89.35,"evidence":"photo:reference/08-12 (middle pool, sent in chat)","steps":{"form":"curved","length":3.4,"wallAt":[-123.45,87.74]},"note":"IMG_2195 (camera not solved): three treads curving round the inside of the lobe end, with the double handrail o27 on the deck at their west end. Drawn curved along the wall from beside o27 into the north-east lobe end (steps.wallAt, read by eye from IMG_2195); the marker itself is unchanged."},{"id":"o27","kind":"pool_ladder","x":-125.17,"z":87.75,"evidence":"photo:reference/08-12 (middle pool, sent in chat)","fitting":"step-rail","note":"IMG_2195: a double handrail sloping down into the water at the west end of the curved steps (o26), not a ladder; drawn as the step handrail."},{"id":"o28","kind":"pool_ladder","x":-134.17,"z":92.55,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o29","kind":"life_ring","x":-121.37,"z":89.15,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o30","kind":"life_ring","x":-135.77,"z":95.35,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o31","kind":"bird_of_paradise","x":-136.77,"z":90.75,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o32","kind":"bird_of_paradise","x":-137.57,"z":92.35,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o33","kind":"bird_of_paradise","x":-136.37,"z":93.35,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o34","kind":"palm","x":-122.57,"z":81.95,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o35","kind":"pollarded_tree","x":-138.07,"z":82.45,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o36","kind":"feathery_tree","x":-142.07,"z":86.45,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o37","kind":"feathery_tree","x":-139.07,"z":98.45,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o38","kind":"feathery_tree","x":-126.07,"z":103.95,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o39","kind":"oleander","x":-141.57,"z":94.95,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o40","kind":"oleander","x":-140.77,"z":95.4,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o41","kind":"oleander","x":-139.97,"z":95.85,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o42","kind":"oleander","x":-139.17,"z":96.3,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o43","kind":"oleander","x":-138.37,"z":96.75,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o46","kind":"parasol","x":-135.07,"z":80.95,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o47","kind":"parasol","x":-118.07,"z":85.95,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"calle-elena-1","kind":"passage","x":-158.8,"z":41.2,"evidence":"photo:IMG_2255.jpg","note":"Covered walkway 'Calle Elena' through the terrace; it is the narrow 3 m x 9 m strip outline running WSW-ENE (axis about 240/060 deg). Round arch at each end, house doors both sides, pendant lantern, pebble mosaic in floor."},{"id":"calle-elena-2","kind":"sign","x":-157,"z":38.4,"evidence":"photo:IMG_2254.jpg","note":"Tile street sign 'CALLE ELENA 18 36' on the north wall of the passage, about 1.5 m in from the east arch, above the 'agua potable' hatch. ('CASA WILKES' house plaque is by the next door west.)"},{"id":"calle-elena-3","kind":"plant_pot","x":-162.58,"z":41.96,"evidence":"photo:IMG_2202.jpg","note":"Large terracotta pot with shrub, inside the passage against the north pillar of the west arch.","scale":0.8,"potOnly":true},{"id":"calle-elena-4","kind":"plant_pot","x":-161.85,"z":43.55,"evidence":"photo:IMG_2202.jpg","note":"Matching terracotta pot with shrub against the south pillar of the west arch.","scale":0.8,"potOnly":true},{"id":"calle-elena-5","kind":"yucca","x":-163.21,"z":44.44,"evidence":"photo:IMG_2202.jpg","note":"Slim dracaena: one trunk, one crown of strap leaves, in the bed on the south (left) side of the small court just west of the passage arch. Drawn by src/elena-walkway.ts.","ownModel":true},{"id":"calle-elena-7","kind":"tree","x":-149.3,"z":37,"evidence":"photo:IMG_2203.jpg","note":"Mature magnolia (round dark crown) in the hedge-edged bed directly opposite the east arch of the passage, about 6 m beyond it, in front of the white patio wall. Also the far tree in IMG_2200."},{"id":"calle-elena-8","kind":"tree","x":-147.2,"z":42.8,"evidence":"photo:IMG_2200.jpg","note":"Second mature magnolia in the same bed, roughly 6 m SSE of the first, same distance from the lane; position along the bed is +/- 3 m."},{"id":"calle-elena-12","kind":"lamp_post","x":-152.5,"z":59.3,"evidence":"photo:IMG_2252.jpg","note":"Tall dark-green lamp post with lantern on the south edge of the E-W lane, at the east side of the mouth of the path that runs SSE, just NW of the corner of the house at the bottom of the patch. Also in IMG_2196 (right foreground) and IMG_2220."},{"id":"calle-elena-14","kind":"bougainvillea","x":-154.6,"z":56.4,"evidence":"photo:IMG_2196.jpg","note":"Magenta bougainvillea over the patio wall on the north side of the E-W lane, left (west) of the brown patio door with two steps; seen from above in IMG_2220."},{"id":"main-pool-1","kind":"palm","x":-29.29,"z":113.31,"evidence":"photo:web-main-pool-2026-10-12","note":"Tall palms beside pool and across seaward lawn; approximate placement from supplied web views, not surveyed"},{"id":"main-pool-6","kind":"bird_of_paradise","x":-4.43,"z":86.72,"evidence":"photo:web-main-pool-2026-10-12","note":"Large banana-like leaves by toddler pool and terrace; approximate placement from supplied web views, not surveyed"},{"id":"main-pool-7","kind":"bird_of_paradise","x":-3.58,"z":90.75,"evidence":"photo:web-main-pool-2026-10-12","note":"Large banana-like leaves by toddler pool and terrace; approximate placement from supplied web views, not surveyed"},{"id":"main-pool-8","kind":"bird_of_paradise","x":4.07,"z":85.91,"evidence":"photo:web-main-pool-2026-10-12","note":"Large banana-like leaves by toddler pool and terrace; approximate placement from supplied web views, not surveyed"},{"id":"main-pool-12","kind":"life_ring","x":-30.06,"z":100.33,"evidence":"photo:web-main-pool-2026-10-12","note":"Life rings on pool deck; approximate placement from supplied web views, not surveyed"},{"id":"main-pool-13","kind":"life_ring","x":-17.34,"z":102.75,"evidence":"photo:web-main-pool-2026-10-12","note":"Life rings on pool deck; approximate placement from supplied web views, not surveyed. 2026-11-19 (Dave: wrong place): it stood on the pink path at (-20.74, 108.03). IMG_2765 shows this ring just beyond the palm, on the pool-edge fence; moved to the deck 0.9 m from the water there."},{"id":"main-pool-14","kind":"life_ring","x":1.73,"z":97.07,"evidence":"photo:web-main-pool-2026-10-12","note":"Life rings on pool deck; approximate placement from supplied web views, not surveyed"},{"id":"main-pool-15","kind":"pool_ladder","x":-27.78,"z":95.88,"evidence":"photo:web-main-pool-2026-10-12","note":"Steel access rails at main-pool edge; approximate placement from supplied web views, not surveyed"},{"id":"main-pool-16","kind":"pool_ladder","x":-6.78,"z":97.88,"evidence":"photo:web-main-pool-2026-10-12","note":"Steel access rails at main-pool edge; approximate placement from supplied web views, not surveyed"},{"id":"main-pool-17","kind":"pool_ladder","x":-26.77,"z":84.26,"evidence":"photo:web-main-pool-2026-10-12","note":"Steel access rails at main-pool edge; approximate placement from supplied web views, not surveyed"},{"id":"main-pool-18","kind":"blue_sun_lounger","x":-20.4,"z":120.1,"evidence":"photo:web-main-pool-2026-10-12","note":"Blue loungers grouped on the lawn; approximate placement from supplied web views, not surveyed 2026-12-03: moved from (-26.73, 125.41), which is on Calle Guillermo or in the walled gardens west of it, into the lawn strip between the lane and the pink path, where the Esri aerial (public/map/ground.jpg) shows the summer loungers as pale blue marks with two round parasols, about x -21 to -14, z 118 to 127. Position good to about 1 m on the aerial; the loungers are seasonal (the November photos IMG_2764, IMG_2765 show the strip empty)."},{"id":"main-pool-19","kind":"blue_sun_lounger","x":-16.8,"z":118.4,"evidence":"photo:web-main-pool-2026-10-12","note":"Blue loungers grouped on the lawn; approximate placement from supplied web views, not surveyed 2026-12-03: moved from (-24.98, 129.0), which is on Calle Guillermo or in the walled gardens west of it, into the lawn strip between the lane and the pink path, where the Esri aerial (public/map/ground.jpg) shows the summer loungers as pale blue marks with two round parasols, about x -21 to -14, z 118 to 127. Position good to about 1 m on the aerial; the loungers are seasonal (the November photos IMG_2764, IMG_2765 show the strip empty)."},{"id":"main-pool-20","kind":"blue_sun_lounger","x":-18.65,"z":123.7,"evidence":"photo:web-main-pool-2026-10-12","note":"Blue loungers grouped on the lawn; approximate placement from supplied web views, not surveyed 2026-12-03: moved from (-23.13, 123.66), which is on Calle Guillermo or in the walled gardens west of it, into the lawn strip between the lane and the pink path, where the Esri aerial (public/map/ground.jpg) shows the summer loungers as pale blue marks with two round parasols, about x -21 to -14, z 118 to 127. Position good to about 1 m on the aerial; the loungers are seasonal (the November photos IMG_2764, IMG_2765 show the strip empty)."},{"id":"main-pool-21","kind":"blue_sun_lounger","x":-15.05,"z":121.95,"evidence":"photo:web-main-pool-2026-10-12","note":"Blue loungers grouped on the lawn; approximate placement from supplied web views, not surveyed 2026-12-03: moved from (-21.38, 127.25), which is on Calle Guillermo or in the walled gardens west of it, into the lawn strip between the lane and the pink path, where the Esri aerial (public/map/ground.jpg) shows the summer loungers as pale blue marks with two round parasols, about x -21 to -14, z 118 to 127. Position good to about 1 m on the aerial; the loungers are seasonal (the November photos IMG_2764, IMG_2765 show the strip empty)."},{"id":"main-pool-22","kind":"blue_sun_lounger","x":-19.54,"z":121.9,"evidence":"photo:web-main-pool-2026-10-12","note":"Blue loungers grouped on the lawn; approximate placement from supplied web views, not surveyed"},{"id":"main-pool-23","kind":"blue_sun_lounger","x":-17.79,"z":125.5,"evidence":"photo:web-main-pool-2026-10-12","note":"Blue loungers grouped on the lawn; approximate placement from supplied web views, not surveyed"},{"id":"main-pool-24","kind":"blue_sun_lounger","x":-15.94,"z":120.15,"evidence":"photo:web-main-pool-2026-10-12","note":"Blue loungers grouped on the lawn; approximate placement from supplied web views, not surveyed"},{"id":"main-pool-25","kind":"blue_sun_lounger","x":-14.19,"z":123.74,"evidence":"photo:web-main-pool-2026-10-12","note":"Blue loungers grouped on the lawn; approximate placement from supplied web views, not surveyed"},{"id":"main-pool-34","kind":"parasol","x":-20.9,"z":121.8,"evidence":"photo:web-main-pool-2026-10-12","note":"Cream parasols among lawn loungers; approximate placement from supplied web views, not surveyed 2026-12-03: moved from (-20.46, 124.58), which is on Calle Guillermo or in the walled gardens west of it, into the lawn strip between the lane and the pink path, where the Esri aerial (public/map/ground.jpg) shows the summer loungers as pale blue marks with two round parasols, about x -21 to -14, z 118 to 127. Position good to about 1 m on the aerial; the loungers are seasonal (the November photos IMG_2764, IMG_2765 show the strip empty)."},{"id":"main-pool-37","kind":"bougainvillea","x":-37.18,"z":97.13,"evidence":"photo:web-main-pool-2026-10-12","note":"Flowering climbers beside white terrace walls; approximate placement from supplied web views, not surveyed"},{"id":"main-pool-38","kind":"bougainvillea","x":-3.42,"z":75.1,"evidence":"photo:web-main-pool-2026-10-12","note":"Flowering climbers beside white terrace walls; approximate placement from supplied web views, not surveyed"},{"id":"south-pool-1","kind":"pool_steps","x":-87.2,"z":185.5,"evidence":"photo:south-pool-01-looking-north-palm.jpg","note":"Steps with two long sloping steel handrails going down into the water from the north-east corner of the deck. Placed in the short straight-sided stub on the north-east of the surveyed pool outline, which is the only part of the outline that matches (the aerial shows a dark curved mark in the same stub). Also the rail at the near-left edge of south-pool-02 and the left-hand pair of rails in IMG_2188."},{"id":"south-pool-2","kind":"pool_ladder","x":-92.5,"z":187.7,"evidence":"photo:south-pool-02-looking-south-east-sea.jpg","note":"Two-hoop steel ladder on the deck tongue that pushes into the pool from the west (the notch in the west side of the surveyed outline), on its south edge about 0.5 m back from the tip. Rays from IMG_2188 (compass 171 deg) and from south-pool-02 both land within 0.5 m of this point; also the far-centre ladder in south-pool-01."},{"id":"south-pool-3","kind":"pool_ladder","x":-88,"z":192.6,"evidence":"photo:south-pool-02-looking-south-east-sea.jpg","note":"Steel ladder at the south end of the straight edge on the east side of the pointed deck tongue that enters the pool from the south (the V notch in the surveyed outline), i.e. the south-west corner of the south-east lobe. Seen far-left in south-pool-02, near-left in south-pool-01 and left of the pump box in IMG_2188; the three rays agree to about 1 m."},{"id":"south-pool-4","kind":"pump_box","x":-89.9,"z":193.5,"evidence":"photo:south-pool-02-looking-south-east-sea.jpg","note":"White louvred box about 1.5 m long with a blue notice on it, standing on the deck at the base of the pointed south tongue, just behind (south of) the V of the pool edge. Position from rays in south-pool-02, south-pool-01 and IMG_2188, which agree to under 1 m; it is on deck, about 1 m outside the water outline."},{"id":"south-pool-5","kind":"life_ring","x":-86.3,"z":183.5,"evidence":"photo:IMG_2188.jpg","note":"Orange life ring on a post at the north-east edge of the deck, beside the frosted screen by the steps. Ray from IMG_2188 (left of the frosted panels) crossed with the deck edge read from the aerial; the ray from south-pool-01 (ring at far right) lands about 1 m east of this."},{"id":"south-pool-6","kind":"life_ring","x":-86.1,"z":195.1,"evidence":"photo:IMG_2188.jpg","note":"Orange life ring on a post at the south-south-east edge of the deck, left of the ladder as seen from the north. Rays from IMG_2188 and south-pool-02 cross the aerial deck edge within 0.5 m of each other here. One of the two tall curved shower posts stands just behind it."},{"id":"south-pool-7","kind":"life_ring","x":-95,"z":188.5,"evidence":"photo:south-pool-02-looking-south-east-sea.jpg","note":"Orange life ring on a post at the west edge of the deck, next to frosted glass panels and just beyond the base of the west ladder tongue. Rays from south-pool-02, south-pool-01 and IMG_2188 spread over about 1.5 m; placed on the deck edge read from the aerial."},{"id":"south-pool-9","kind":"palm","x":-109.4,"z":173.3,"evidence":"photo:south-pool-01-looking-north-palm.jpg","note":"Very large palm with a thick trunk and heavy crown (Canary type), standing beyond the north end of the terrace west of the pool, by the cross path. In south-pool-01 it is about 6 deg right of the far end of that terrace; the two ways of fixing the bearing (pool fittings, and the terrace end) give rays that pass either side of the one big dark crown on the aerial, about 5 m across and centred here after adding 1 m to x. The palm-frond shadow across the foreground lawn of south-pool-03 fits a big palm at this spot."},{"id":"south-pool-10","kind":"hedge","x":-92.2,"z":202.6,"evidence":"photo:IMG_2188.jpg","note":"Clipped green hedge about 1.5 m high along the front of the patios of the terrace west of the pool; this run starts just north of the end pavilion and passes in front of the barred window and the big arched gate (metre 1 of 8, south to north). Along-run position from rays in IMG_2188 and south-pool-02, which agree to about 1 m; the line is set about 3 m out from the surveyed house face, behind the low white wall, since the photos show wall, a strip of lawn, then hedge."},{"id":"south-pool-11","kind":"hedge","x":-92.7,"z":201.7,"evidence":"photo:IMG_2188.jpg","note":"Clipped green hedge about 1.5 m high along the front of the patios of the terrace west of the pool; this run starts just north of the end pavilion and passes in front of the barred window and the big arched gate (metre 2 of 8, south to north). Along-run position from rays in IMG_2188 and south-pool-02, which agree to about 1 m; the line is set about 3 m out from the surveyed house face, behind the low white wall, since the photos show wall, a strip of lawn, then hedge."},{"id":"south-pool-12","kind":"hedge","x":-93.3,"z":200.8,"evidence":"photo:IMG_2188.jpg","note":"Clipped green hedge about 1.5 m high along the front of the patios of the terrace west of the pool; this run starts just north of the end pavilion and passes in front of the barred window and the big arched gate (metre 3 of 8, south to north). Along-run position from rays in IMG_2188 and south-pool-02, which agree to about 1 m; the line is set about 3 m out from the surveyed house face, behind the low white wall, since the photos show wall, a strip of lawn, then hedge."},{"id":"south-pool-13","kind":"hedge","x":-93.8,"z":199.9,"evidence":"photo:IMG_2188.jpg","note":"Clipped green hedge about 1.5 m high along the front of the patios of the terrace west of the pool; this run starts just north of the end pavilion and passes in front of the barred window and the big arched gate (metre 4 of 8, south to north). Along-run position from rays in IMG_2188 and south-pool-02, which agree to about 1 m; the line is set about 3 m out from the surveyed house face, behind the low white wall, since the photos show wall, a strip of lawn, then hedge."},{"id":"south-pool-14","kind":"hedge","x":-94.4,"z":199,"evidence":"photo:IMG_2188.jpg","note":"Clipped green hedge about 1.5 m high along the front of the patios of the terrace west of the pool; this run starts just north of the end pavilion and passes in front of the barred window and the big arched gate (metre 5 of 8, south to north). Along-run position from rays in IMG_2188 and south-pool-02, which agree to about 1 m; the line is set about 3 m out from the surveyed house face, behind the low white wall, since the photos show wall, a strip of lawn, then hedge."},{"id":"south-pool-15","kind":"hedge","x":-94.9,"z":198.1,"evidence":"photo:IMG_2188.jpg","note":"Clipped green hedge about 1.5 m high along the front of the patios of the terrace west of the pool; this run starts just north of the end pavilion and passes in front of the barred window and the big arched gate (metre 6 of 8, south to north). Along-run position from rays in IMG_2188 and south-pool-02, which agree to about 1 m; the line is set about 3 m out from the surveyed house face, behind the low white wall, since the photos show wall, a strip of lawn, then hedge."},{"id":"south-pool-16","kind":"hedge","x":-95.5,"z":197.2,"evidence":"photo:IMG_2188.jpg","note":"Clipped green hedge about 1.5 m high along the front of the patios of the terrace west of the pool; this run starts just north of the end pavilion and passes in front of the barred window and the big arched gate (metre 7 of 8, south to north). Along-run position from rays in IMG_2188 and south-pool-02, which agree to about 1 m; the line is set about 3 m out from the surveyed house face, behind the low white wall, since the photos show wall, a strip of lawn, then hedge."},{"id":"south-pool-17","kind":"hedge","x":-96,"z":196.3,"evidence":"photo:IMG_2188.jpg","note":"Clipped green hedge about 1.5 m high along the front of the patios of the terrace west of the pool; this run starts just north of the end pavilion and passes in front of the barred window and the big arched gate (metre 8 of 8, south to north). Along-run position from rays in IMG_2188 and south-pool-02, which agree to about 1 m; the line is set about 3 m out from the surveyed house face, behind the low white wall, since the photos show wall, a strip of lawn, then hedge."},{"id":"south-pool-18","kind":"hedge","x":-97.3,"z":194,"evidence":"photo:south-pool-02-looking-south-east-sea.jpg","note":"Next block of the same clipped patio hedge, north of a gap for a patio entrance, in front of the three-arch shuttered arcade (metre 1 of 3, south to north). From south-pool-02 only; the gap either side could be 1 to 2 m out along the line."},{"id":"south-pool-19","kind":"hedge","x":-97.8,"z":193.2,"evidence":"photo:south-pool-02-looking-south-east-sea.jpg","note":"Next block of the same clipped patio hedge, north of a gap for a patio entrance, in front of the three-arch shuttered arcade (metre 2 of 3, south to north). From south-pool-02 only; the gap either side could be 1 to 2 m out along the line."},{"id":"south-pool-20","kind":"hedge","x":-98.3,"z":192.3,"evidence":"photo:south-pool-02-looking-south-east-sea.jpg","note":"Next block of the same clipped patio hedge, north of a gap for a patio entrance, in front of the three-arch shuttered arcade (metre 3 of 3, south to north). From south-pool-02 only; the gap either side could be 1 to 2 m out along the line."},{"id":"south-pool-22","kind":"oleander","x":-89.6,"z":173.2,"evidence":"photo:IMG_2188.jpg","note":"Oleander hedge (narrow leaves, one pink flower) filling the foreground of IMG_2188, along the lawn edge of the patio the photo was taken from. Placed 1.5 m in front of the camera, whose position I fixed at about (-90, 171.5) from the pool fittings and then nudged to the patio edge seen on the aerial; good to about 2.5 m."},{"id":"enrique-steps-1","kind":"yucca","x":-29.42,"z":103.24,"evidence":"photo:web photos of the steps to Enrique's, sent by Dave 2026-10-13 (not bundled)","note":"Spiky clump in the planting bed beside the steps; position approximate"},{"id":"enrique-steps-2","kind":"bird_of_paradise","x":-30.02,"z":101.32,"evidence":"photo:web photos of the steps to Enrique's, sent by Dave 2026-10-13 (not bundled)","note":"Broad-leaved clump in the same bed; position approximate"},{"id":"enrique-steps-3","kind":"yucca","x":-31.31,"z":100.05,"evidence":"photo:web photos of the steps to Enrique's, sent by Dave 2026-10-13 (not bundled)","note":"Spiky clump at the top of the bed; position approximate"},{"id":"dali-strelitzia-1","kind":"bird_of_paradise","x":-180.66,"z":89.76,"evidence":"photo:IMG_3083.jpg, IMG_3082.jpg, IMG_3084.jpg","note":"Flowering Strelitzia nicolai clump in the lawn strip about 1 m west of the path kerb, beside the camera of IMG_3082-3084 (IMG_3083 close-up). Placed from IMG_3082-3085 (19 Nov 2026) in the footpath's own frame: the camera station is the GPS pin projected onto the modelled house-side path centreline (data/dali_cervantes_threshold.json), distances read from ground rows under a 1.5 m camera height and the path's vanishing point. Station ±3.5 m along the path (GPS), ±0.7 m across.","canopyOverhangs":true},{"id":"dali-strelitzia-2","kind":"bird_of_paradise","x":-183.71,"z":82.68,"evidence":"photo:IMG_3084.jpg","note":"Two-stem Strelitzia nicolai clump about 8 m north-west along the path, 0.5 m into the lawn from the kerb (IMG_3084). Placed from IMG_3082-3085 (19 Nov 2026) in the footpath's own frame: the camera station is the GPS pin projected onto the modelled house-side path centreline (data/dali_cervantes_threshold.json), distances read from ground rows under a 1.5 m camera height and the path's vanishing point. Station ±3.5 m along the path (GPS), ±0.7 m across.","canopyOverhangs":true},{"id":"dali-strelitzia-3","kind":"bird_of_paradise","x":-175.39,"z":102.21,"evidence":"photo:IMG_3082.jpg","note":"The tall Strelitzia nicolai clump about 13 m south along the path, mid-lawn (IMG_3082; distance from its height, ±3 m). Stands on the lawn strip continued south in data/dali_strip_levels.json. Placed from IMG_3082-3085 (19 Nov 2026) in the footpath's own frame: the camera station is the GPS pin projected onto the modelled house-side path centreline (data/dali_cervantes_threshold.json), distances read from ground rows under a 1.5 m camera height and the path's vanishing point. Station ±3.5 m along the path (GPS), ±0.7 m across.","canopyOverhangs":true},{"id":"dali-strelitzia-4","kind":"bird_of_paradise","x":-171.48,"z":108.08,"evidence":"photo:IMG_3082.jpg","note":"Further Strelitzia nicolai clump about 20 m south, near the kerb (IMG_3082; ±4 m). Placed from IMG_3082-3085 (19 Nov 2026) in the footpath's own frame: the camera station is the GPS pin projected onto the modelled house-side path centreline (data/dali_cervantes_threshold.json), distances read from ground rows under a 1.5 m camera height and the path's vanishing point. Station ±3.5 m along the path (GPS), ±0.7 m across.","canopyOverhangs":true},{"id":"dali-jacaranda-1","kind":"feathery_tree","x":-177.93,"z":99.12,"evidence":"photo:IMG_3082.jpg","note":"Gnarled, leaning jacaranda with fern-like leaves at the west edge of the lawn strip by the parked cars, about 9 m south along the path (IMG_3082); its canopy hangs over the path and the bays. Placed from IMG_3082-3085 (19 Nov 2026) in the footpath's own frame: the camera station is the GPS pin projected onto the modelled house-side path centreline (data/dali_cervantes_threshold.json), distances read from ground rows under a 1.5 m camera height and the path's vanishing point. Station ±3.5 m along the path (GPS), ±0.7 m across.","canopyOverhangs":true},{"id":"dali-loquat-1","kind":"tree","x":-179.02,"z":84.49,"evidence":"photo:IMG_3085.jpg, IMG_3084.jpg","note":"Loquat in the front garden east of the path, overhanging the path above the garden wall (IMG_3085, top right of IMG_3084). Trunk hidden behind the wall: position ±2 m. Placed from IMG_3082-3085 (19 Nov 2026) in the footpath's own frame: the camera station is the GPS pin projected onto the modelled house-side path centreline (data/dali_cervantes_threshold.json), distances read from ground rows under a 1.5 m camera height and the path's vanishing point. Station ±3.5 m along the path (GPS), ±0.7 m across.","canopyOverhangs":true},{"id":"cervantes-apron-fan-palms","kind":"fan_palm","x":-188.4,"z":75.6,"evidence":"photo:IMG_3088.jpg, IMG_3087.jpg","note":"Clump of multi-trunked Mediterranean fan palms in the raised white planter on the north side of the Cervantes apron, at the south tip of the lawn strip (IMG_3087, IMG_3088). They stand in the raised lawn bed, whose apron end is the planter (data/dali_strip_levels.json); src/dali-strip-levels.ts lifts them onto its surface. ±1.5 m.","canopyOverhangs":true},{"id":"dali-north-fan-palms","kind":"fan_palm","x":-197.62,"z":59.46,"evidence":"photo:IMG_3089.jpg, IMG_3086.jpg","note":"Fan palm clump in the parking-side planted bed immediately north of the sloped white wing wall and west of the Dalí footpath (IMG_2477, IMG_2267, IMG_3089, IMG_3086).","canopyOverhangs":true},{"id":"dali-cycad-1","kind":"cycad","x":-185.2,"z":73,"evidence":"photo:IMG_3086.jpg","note":"Sago cycad in the front garden east of the footpath just north of the apron (IMG_3086, right). ±1.5 m."},{"id":"miguel-banana-1","kind":"banana","x":-170.47,"z":63.99,"evidence":"photo:IMG_3092.jpg, IMG_3090.jpg","note":"Banana plant with a fruit bunch and purple bud in a garden north of Calle de Miguel, behind the lane's north garden wall (IMG_3092, IMG_3090). Placed from the lane, not the phone compass: in each photo the lane's vanishing point gives the true heading (the compasses read 3-8 degrees low), and the plant stands 14 degrees left of the lane in IMG_3092 and 9.7 degrees left in IMG_3090. Those two angles put it 20 m along the lane from its Dalí end and 3.3 m north of the lane centre, good to about ±1 m across and ±3 m along. The first estimate (-175.3, 65.6) stood on the lane side of the garden wall in game. turn -45 faces the photographed side of the model (glTF +z) towards the lane to the south-west.","canopyOverhangs":true,"turn":-45}]`);function Mf(e,o,t=!1){const s=Math.max(96,Math.round(512/o*.22)),a=document.createElement("canvas");a.width=512,a.height=s;const r=a.getContext("2d");r.fillStyle="#e9e6dc",r.fillRect(0,0,512,s);const l=Math.max(1,Math.round(o/.15));r.strokeStyle="rgba(120,120,110,0.55)",r.lineWidth=2;for(let d=1;d<l;d++)r.beginPath(),r.moveTo(d/l*512,0),r.lineTo(d/l*512,s),r.stroke();if(r.strokeStyle="#1d3f8f",r.lineWidth=s*.06,r.strokeRect(s*.07,s*.07,512-s*.14,s-s*.14),r.fillStyle="#1d3f8f",r.font="600 "+Math.round(s*.5)+"px Georgia, 'Times New Roman', serif",r.textAlign="center",r.textBaseline="middle",r.fillText(e,512/2,s*.54,512*.86),e==="CALLE ELENA 18 36"){r.clearRect(0,0,512,s);let d=0;for(const p of e.split(" ")){const w=p.length*34;r.fillStyle="#14181e",r.fillRect(d,15,w,66),r.fillStyle="#faf9ed",r.font="bold 44px Georgia, serif",r.fillText(p,d+w/2,50,w-6),d+=w+12}}if(t||e==="CALLE DE ELENA"||e==="CALLE MIGUEL 1 19"){const d=512/e.length;r.clearRect(0,0,512,s),r.font="bold "+Math.round(s*.81)+"px Georgia, serif",[...e].forEach((p,w)=>{p!==" "&&(r.fillStyle="#181923",r.fillRect(w*d+1,0,d-2,s),r.fillStyle="#fffced",r.fillText(p,(w+.5)*d,s*.54,d-5))})}const c=new h1(a);return c.colorSpace=Rc,c.anisotropy=4,c}function jn(e,o=18){return new f2(e.map(([t,n])=>new De(t,n)),o)}const zc=[-.57,-.834];function kf(e,o,t){const n=(h,i,m,f,...b)=>{const x=new no;x.name=h,x.position.set(i,$c(i,m),m);for(const g of b)g.castShadow=g.receiveShadow=!0,x.add(g);o.add(x),t.push({x:i,z:m,r:f})},s=hr.bollards.find(h=>h.id==="np-bollard-east"),a=jn([[.12,-.015],[.12,.025],[.115,.033],[.1,.033],[.096,.052],[.09,.06],[.09,.288],[.093,.292],[.093,.31],[.088,.315],[0,.315]],24),r=jn([[.08,.312],[.08,.465],[.077,.49],[.066,.512],[.048,.528],[.026,.537],[0,.54]],24);n(s.id,s.at[0]+.191,s.at[1],.12,new V0(a,e.ironGreen),new V0(r,e.ceramicWhite));const c=tl.find(h=>h.id==="o13"),d=new I0;for(let h=0;h<27;h++){const i=h*2*Math.PI/27,m=Math.sin(i),f=-Math.cos(i);d.seed=h/27,d.obox(.22*m,.22*f,-f,m,.039,.028,h%9===0?-.015:.16,.747)}const p=jn([[0,.17],[.2,.17],[.207,.18],[.207,.758],[.194,.758],[.194,.198],[0,.198]],36),w=jn([[.203,.745],[.231,.745],[.236,.751],[.236,.773],[.229,.78],[.193,.78],[.188,.775],[.188,.746],[.196,.746]],36);n("o13-bin",c.x+zc[0],c.z+zc[1],.24,new V0(d.build(),e.timberBench),new V0(p,e.ironBlack),new V0(w,e.steel))}function zf(){const e=[[428,-8,180],[430,-6,90],[430,8,90],[425,13,0],[329,13,0],[325,10,-50],[323,4,0],[318,4,0],[315,8,35],[312,9,0],[106,9,0],[102,13,0],[96,13,0],[92,9,0],[69,9,0],[65,13,0],[60,13,0],[56,9,0]],o=new I0,t=64,n=o.vertex([0,-.008,0],[0,-1,0],0,0),s=o.vertex([0,.009,0],[0,1,0],0,0);let a=[];for(const[c,d,p]of e){const w=p*Math.PI/180,h=Array.from({length:t},(i,m)=>{const f=2*Math.PI*m/t,b=Math.cos(f),x=Math.sin(f),g=b*c/1e3,v=x*c/1e3;return o.vertex([g,d/1e3,v],[b*Math.sin(w),Math.cos(w),x*Math.sin(w)],g,v)});for(let i=0;i<t;i++){const m=(i+1)%t;a.length?(o.tri(a[i],h[i],h[m]),o.tri(a[i],h[m],a[m])):o.tri(n,h[i],h[m])}a=h}for(let c=0;c<t;c++)o.tri(s,a[(c+1)%t],a[c]);const r=P0({key:"elena-lawn-cover",surface:`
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
}`}),l=new V0(o.build(),r);return l.name="elena-lawn-cover",l.position.set(-154.68,.098,61.42),l.receiveShadow=!0,l}function Sf(e,o){const t=new no;t.name="props";const n=[],s=[];for(const v of o.signs){const k=v.h??(v.text.length<=3?.18:.22),z=new ic(v.w,k),M=or(Mf(v.text,v.w,v.darkTiles),new k0(.8,.8,.76),"sign-"+v.text.replace(/\s/g,"")),u=new V0(z,M);u.position.set(v.x+v.nx*.012,v.y,v.z+v.nz*.012),u.lookAt(v.x+v.nx,v.y,v.z+v.nz),t.add(u)}const a=jn([[0,0],[.17,0],[.2,.05],[.25,.42],[.28,.46],[.29,.5],[.255,.5],[.23,.46],[0,.44]]),r=jn([[0,0],[.11,0],[.13,.04],[.16,.28],[.18,.31],[.15,.31],[0,.29]]),l=jn([[0,0],[.12,0],[.2,.12],[.24,.3],[.2,.48],[.16,.52],[.18,.55],[.14,.55],[0,.5]]),c=jn([[0,0],[.22,0],[.27,.035],[.255,.04],[.2,.012],[0,.012]],24),d=[[0,0],[.17,0],[.18,.023],[.185,.07],[.245,.41],[.265,.417],[.272,.476],[.268,.486],[.249,.486],[.232,.436],[0,.436]],p=jn(d,32),w=p.getIndex().array,h=(d.length-1)*6,i=[],m=[];for(let v=0;v<w.length;v+=h){const k=v+h;i.push(...w.subarray(v,k-6)),m.push(...w.subarray(k-6,k))}p.setIndex(i.concat(m)),p.clearGroups(),p.addGroup(0,i.length,0),p.addGroup(i.length,m.length,1);const f=P0({key:"elena-arch-clay",surface:`PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
      PS s = newPS();
      float height = wp.y - ${M0.toFixed(4)};
      float south = 1.0 - step(0.0, dot(wp.xz - vec2(${z0.ox},${z0.oz}), vec2(${z0.cx},${z0.cz})));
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
    }`}),b=(v,k,z,M,u="none",y=!1,S=0)=>{const P=S?new V0(p,[f,e.soil]):new V0(y?l:M?a:r,y?e.ceramicBlue:e.pot);S&&!M&&P.scale.set(.66,.64,.66),P.position.set(v,k+(S?.012*(M?1:.7):.03),z);const T=new V0(c,S?f:e.pot);T.position.set(v,k,z),T.scale.setScalar(M?1:.7),T.receiveShadow=!0,t.add(T),P.rotation.y=v*3.1,P.castShadow=!0,P.receiveShadow=!0,t.add(P);const E=M?.5:y?.55:.31;n.push({x:v,y:k+E+(S&&M?.47-S*.055:M?.45:.26),z,r:S&&M?.46:M?.48:.28,n:M?520:180,flower:u,hall:!!S}),s.push({x:v,z,r:M?.38:.25})};for(const v of[-1,1]){const[k,z]=ot(z0,8.25,v);b(k,M0,z,!0,"none",!1,v)}const x=new I0,g=new I0;for(const[v,k]of[[9.55,-.91],[10.08,.92],[11.15,-.93],[11.55,.94]]){const[z,M]=ot(z0,v,k),u=(y,S,P,T,E,_,I)=>{const[G,q]=ot(z0,v+S,k+P);y.obox(G,q,z0.ax,z0.az,T,E,M0+_,M0+I)};u(x,0,0,.677,.395,0,.255),u(g,0,0,.636,.357,.255,.292);for(const y of[-1,1])u(x,y*.33,0,.04,.42,.255,.314),u(x,0,y*.19,.62,.04,.255,.314);s.push({x:z,z:M,r:.25}),n.push({x:z,y:M0+.57,z:M,r:.28,n:180,flower:"none",hall:!0});for(let y=0;y<3;y++){const[S,P]=ot(z0,v+.24*y,k);n.push({x:S,y:M0+.81+y*.23+(k>0?.12:0),z:P,r:.34+.03*y,n:235,hall:!0})}}for(const v of[new V0(x.build(),e.painted),new V0(g.build(),e.soil)])v.castShadow=v.receiveShadow=!0,v.name="elena-hedge-bed",t.add(v);for(const[v,k,z]of[[1.78,-ve+.35,!0],[1.68,ve-.35,!0],[5.6,-ve+.3,!1]]){const[M,u]=ot(Be,v,k);b(M,te,u,z,"none",!z)}for(const v of[-1,1]){const[k,z]=ot(Te,_o-1.72,v*.86);b(k,te,z,!1,"red")}for(const[v,k]of[[-150.6,46.7],[-158.6,26.6],[-146,47.6]])b(v,0,k,!1,"red");{const v=new I0,[k,z]=ot(Be,5.75,ve-.28),M=Be.ax,u=Be.az;for(let S=-2;S<=2;S++)v.obox(k+Be.cx*S*.082,z+Be.cz*S*.082,M,u,1.5,.074,.42,.46);for(const S of[.55,.67,.79])v.obox(k+Be.cx*.17,z+Be.cz*.17,M,u,1.5,.045,S,S+.105);for(const S of[-.65,.65])v.obox(k+M*S,z+u*S,M,u,.06,.4,0,.42),v.obox(k+M*S+Be.cx*.17,z+u*S+Be.cz*.17,M,u,.05,.05,.42,.9);const y=new V0(v.build().translate(0,te,0),e.timberBench);y.castShadow=!0,y.receiveShadow=!0,t.add(y),s.push({x:k+M*.5,z:z+u*.5,r:.35},{x:k-M*.5,z:z-u*.5,r:.35})}return t.add(zf()),kf(e,t,s),{group:t,balls:n,obstacles:s}}class ko{constructor(o,t,n=!0){i0(this,"mats",[]);i0(this,"cols",[]);this.geo=o,this.mat=t,this.cast=n}add(o,t){this.mats.push(o.clone()),this.cols.push(t.clone())}build(o){if(!this.mats.length)return null;const t=new jc(this.geo,this.mat,this.mats.length);for(let n=0;n<this.mats.length;n++)t.setMatrixAt(n,this.mats[n]),t.setColorAt(n,this.cols[n]);return t.instanceMatrix.needsUpdate=!0,t.instanceColor&&(t.instanceColor.needsUpdate=!0),t.castShadow=this.cast,t.receiveShadow=!0,t.name=o,t.computeBoundingSphere(),t}}function T1(e=.42){const o=[[0,0],[e*.45,.25],[e*.5,.5],[e*.32,.78],[0,1],[-e*.32,.78],[-e*.5,.5],[-e*.45,.25]],t=[],n=[],s=[];for(const[l,c]of o)t.push(l,c,-Math.abs(l)*.35),n.push(l/e+.5,c),s.push(0,0,1);const a=[];for(let l=1;l<o.length-1;l++)a.push(0,l,l+1);const r=new Fo;return r.setAttribute("position",new ye(t,3)),r.setAttribute("normal",new ye(s,3)),r.setAttribute("uv",new ye(n,2)),r.setIndex(a),r.computeVertexNormals(),r}function tc(e=.16,o=.5){const t=[[0,0],[e*.5,.12],[e*.48,.45],[e*.28,.78],[0,1],[-e*.28,.78],[-e*.48,.45],[-e*.5,.12]],n=[],s=[];for(const[l,c]of t)n.push(l,c,-Math.abs(l)*o-c*c*.12),s.push(l/e+.5,c);const a=[];for(let l=1;l<t.length-1;l++)a.push(0,l,l+1);const r=new Fo;return r.setAttribute("position",new ye(n,3)),r.setAttribute("uv",new ye(s,2)),r.setIndex(a),r.computeVertexNormals(),r}function ec(e=3){const o=[],t=[],n=[];for(let a=0;a<e;a++){const r=a/e*Math.PI*2,l=o.length/3,c=[[0,0,0]];for(let d=0;d<=6;d++){const p=(d/6-.5)*1.6,w=1-Math.abs(p)*.3,h=r+p*.55;c.push([Math.cos(h)*w,Math.sin(h)*w,.25+Math.abs(p)*.1])}for(const d of c)o.push(d[0],d[2],d[1]),t.push(.5+d[0]*.5,.5+d[1]*.5);for(let d=1;d<c.length-1;d++)n.push(l,l+d,l+d+1)}const s=new Fo;return s.setAttribute("position",new ye(o,3)),s.setAttribute("uv",new ye(t,2)),s.setIndex(n),s.computeVertexNormals(),s}function Pf(e=22,o=.75){const t=[],n=[],s=[],r=t.length/3;t.push(-.012,0,0,.012,0,0,.008,.55,0,-.008,.55,0),n.push(.45,0,.55,0,.55,.3,.45,.3),s.push(r,r+1,r+2,r,r+2,r+3);for(let c=0;c<e;c++){const d=(c/(e-1)-.5)*Math.PI*1.25,p=Math.sin(d),w=Math.cos(d),h=o*(.94+.06*Math.cos(8.4*c)),i=t.length/3,m=b=>-b*b*(.14+.04*Math.sin(4*c))*(.6+Math.abs(d)),f=4;for(let b=0;b<=f;b++){const x=b/f,g=x*h,v=[.003,.021,.018,.014,.004][b],k=p*g,z=.55+w*g,M=m(x)+Math.abs(p)*.05*x;t.push(k-w*v,z+p*v,M,k,z,M+v*.52,k+w*v,z-p*v,M-v*.15),n.push(0,x,.5,x,1,x)}for(let b=0;b<f;b++)for(let x=0;x<2;x++){const g=i+b*3+x;s.push(g,g+1,g+4,g,g+4,g+3)}}const l=new Fo;return l.setAttribute("position",new ye(t,3)),l.setAttribute("uv",new ye(n,2)),l.setIndex(s),l.computeVertexNormals(),l}function If(e=2.6,o=34){const t=[],n=[],s=[],a=d=>new et(0,e*(.42*Math.sin(d*Math.PI*.62)-.3*d*d),-d*e),r=d=>a(Math.min(1,d+.01)).sub(a(Math.max(0,d-.01))).normalize();{const p=t.length/3;for(let w=0;w<=14;w++){const h=w/14,i=a(h),m=.035*(1-h*.8);t.push(i.x-m,i.y+.01,i.z,i.x+m,i.y+.01,i.z),n.push(.45,h,.55,h)}for(let w=0;w<14;w++){const h=p+w*2;s.push(h,h+1,h+3,h,h+3,h+2)}}const l=new et(0,1,0);for(let d=0;d<o;d++){const p=.1+d/o*.88,w=a(p),h=r(p);for(const i of[-1,1]){const m=(.7*Math.sin(Math.min(1,p*1.05+.08)*Math.PI)+.14)*(.9+.2*((d*7+(i>0?3:0))%5)/5),f=new et(i*.78,.3-p*.35,0).addScaledVector(h,.5).normalize(),b=t.length/3,x=3;for(let g=0;g<=x;g++){const v=g/x,k=w.clone().addScaledVector(f,m*v).addScaledVector(l,-.22*m*v*v),z=.042*(1-v*.75);t.push(k.x-h.x*z,k.y-h.y*z,k.z-h.z*z,k.x+h.x*z,k.y+h.y*z+.004,k.z+h.z*z),n.push(0,v,1,v)}for(let g=0;g<x;g++){const v=b+g*2;s.push(v,v+1,v+3,v,v+3,v+2)}}}const c=new Fo;return c.setAttribute("position",new ye(t,3)),c.setAttribute("uv",new ye(n,2)),c.setIndex(s),c.computeVertexNormals(),c}function _f(){const e=[],o=[],t=[],n=r=>new et(.03*Math.sin(r*5),.1*r-.3*r*r,-.5*r),s=new et(0,1,0);for(let r=0;r<6;r++){const l=r===5?.12:r%2?1:-1,c=n(.12+r*.176),d=new et(l*.85,.12,r===5?-1:-.55).normalize(),p=.3-.012*r,w=new et().crossVectors(d,s).normalize();for(let h=0;h<6;h++){const i=(h+1)/6,m=c.clone().addScaledVector(d,p*i).addScaledVector(s,-.17*i*i),f=.098*(1-.45*Math.abs(i-.45));for(const b of[-1,1]){const x=w.clone().multiplyScalar(b).addScaledVector(d,.35).addScaledVector(s,-.22).normalize(),g=d.clone().multiplyScalar(f*.24),v=e.length/3,k=m.clone().addScaledVector(x,f*.5),z=m.clone().addScaledVector(x,f);for(const M of[m,k.clone().add(g),z,k.clone().sub(g)])e.push(M.x,M.y,M.z);o.push(.5,0,1,.5,.5,1,0,.5),t.push(v,v+1,v+2,v,v+2,v+3)}}}const a=new Fo;return a.setAttribute("position",new ye(e,3)),a.setAttribute("uv",new ye(o,2)),a.setIndex(t),a.computeVertexNormals(),a}const Ss=new Xe,ha=new as,da=new u2,Qa=new et,Ps=new et;function q0(e,o,t,n,s,a,r,l,c){da.set(s,a,r,"YXZ"),ha.setFromEuler(da),Qa.set(o,t,n),Ps.set(l,l,l),Ss.compose(Qa,ha,Ps),e.add(Ss,c)}function O0(e,o=0){return o===1?new k0(A(e,.04,.075),A(e,.12,.2),A(e,.03,.055)):o===2?new k0(A(e,.09,.15),A(e,.18,.27),A(e,.045,.08)):new k0(A(e,.05,.11),A(e,.15,.27),A(e,.03,.065))}function bn(e){return new k0(A(e,.55,.78),A(e,.015,.05),A(e,.2,.36))}function Af(e,o,t,n,s=[]){const a=new no;a.name="foliage";const r=v0(20261212),l=new ko(T1(),e.leaves),c=new ko(T1(.55),e.leaves),d=new ko(T1(.7),e.leaves),p=new ko(ec(3),e.bracts),w=new ko(ec(5),e.bracts,!1),h=new ko(Pf(),e.fronds),i=new ko(If(),e.fronds),m=new ko(tc(.16),e.fronds),f=new ko(_f(),e.leaves),b=new ko(tc(.05,.2),e.leaves,!1),x=[],g=[],v=new ko(ec(3),e.bracts,!1),k=new ko(T1(.5),e.bark,!1),z=new ko(tc(.035,.15),e.leaves,!0),M=v0(4242),u=new I0,y=[],S=[],P=[],T=[],E=[],_=[],I=Math.max(.3,t),G=(L,N,Z,Q,X,st,ct,ht,zt=y)=>{const dt=Math.hypot(Q-L,X-N,st-Z),Pt=new jo(ht,ct,dt,7,1,!0);Pt.translate(0,dt/2,0);const $t=new et(Q-L,X-N,st-Z).normalize();Pt.applyQuaternion(new as().setFromUnitVectors(new et(0,1,0),$t)),Pt.translate(L,N,Z),zt.push(Pt)},q=(L,N)=>.055*Math.sin(18*L.x+13*L.y+22*L.z+N),R=(L,N,Z,Q,X)=>{const st=new Jo(Q,Q>.3?2:1),ct=st.getAttribute("position");for(let ht=0;ht<ct.count;ht++){const zt=new et().fromBufferAttribute(ct,ht),dt=1+q(zt,L);ct.setXYZ(ht,zt.x*dt,zt.y*dt*X,zt.z*dt)}st.translate(L,N,Z),x.push(st)},D=(L,N,Z,Q,X,st,ct=l,ht=.09,zt,dt=r)=>{R(L,N,Z,Q*.94,.85);const Pt=Math.round(X*I);for(let $t=0;$t<Pt;$t++){const Ct=dt()*2-1,xt=dt()*Math.PI*2,vt=Q*(.79+.14*Math.cbrt(dt())),St=Math.sqrt(1-Ct*Ct)*Math.cos(xt),Dt=Math.sqrt(1-Ct*Ct)*Math.sin(xt),Gt=L+St*vt,It=N+Ct*vt*.85,Wt=Z+Dt*vt;if(!(It<.02))if(zt&&dt()<zt.frac)q0(zt.sc,Gt,It,Wt,dt()*6,dt()*6,dt()*6,zt.size*A(dt,.7,1.3),zt.col());else{const Vt=Math.atan2(St,Dt);q0(ct,Gt,It,Wt,Math.acos(Math.max(-1,Math.min(1,Ct)))+A(dt,-.5,.5),Vt+A(dt,-.6,.6),A(dt,-.6,.6),ht*A(dt,.75,1.25),O0(dt,st))}}};for(const L of s){const N=L.hall?Ho([l.mats,l.cols,x]):void 0;D(L.x,L.y,L.z,L.r,Math.round(L.n*1.6),1,l,.092,L.flower==="red"?{col:()=>new k0(.72,A(r,.01,.05),.03),frac:.14,sc:w,size:.032}:void 0),N==null||N()}const j=v0(2520),W=(L,N,Z,Q,X,st,ct,ht)=>{const zt=M0+(Q+Z)/2,[dt,Pt]=ot(z0,L,N),$t=M0+Z+.04;G(dt,M0+(L===8.25?.43:.28),Pt,dt,$t,Pt,.029,.019);for(const Gt of[-1,1]){const[It,Wt]=ot(z0,L+X*Gt*.45,N+st*Gt*.4);G(dt,$t,Pt,It,zt,Wt,.017,.007)}const Ct=new Jo(1,4),xt=Ct.getAttribute("position"),vt=Gt=>Math.sign(Gt)*Math.pow(Math.abs(Gt),L===8.25?.72:.51);for(let Gt=0;Gt<xt.count;Gt++){const It=xt.getX(Gt),Wt=xt.getY(Gt),Vt=xt.getZ(Gt),p0=Math.sin(It*7+Wt*6+Vt*5+L*N),Zt=L===8.25?1+.095*p0+.075*Math.cos(10*Vt-5*It+N)+.08*Wt:1+.047*p0,[r0,Ht]=ot(z0,L+vt(It)*X*Zt,N+ct*Wt+vt(Vt)*st*Zt*(.94+.1*Wt));xt.setXYZ(Gt,r0,zt+(vt(Wt)*Zt+ct*Vt*2)*(Q-Z)/2,Ht)}Ct.computeVertexNormals(),x.push(Ct);const St=new et,Dt=new et;for(let Gt=0;Gt<ht*I;Gt++){const It=Math.floor(j()*xt.count/3)*3;St.fromBufferAttribute(xt,It).lerp(Dt.fromBufferAttribute(xt,It+1),j()),St.lerp(Dt.fromBufferAttribute(xt,It+2),j()**2);const Wt=Math.atan2(St.x-dt,St.z-Pt)+A(j,-.85,.85),Vt=Math.PI/2-(St.y-zt)*1.8+A(j,-.7,.7),p0=Q0.smoothstep((St.y-zt)/(Q-Z),.11,.46),Zt=O0(j,1).multiplyScalar(A(j,.55,1.22)+(St.y-zt)*.45);L===8.25&&Zt.multiplyScalar(.57+.23*p0),Zt.multiply(new k0(.71+1.85*p0,.77+1.21*p0,.78+.24*p0)),q0(l,St.x,St.y,St.z,Vt,Wt,j()*6.28,A(j,.055,Gt%9===0?.19:.12),Zt)}};W(8.25,-1,.49,1.36,.41,.42,-.065,1450),W(8.25,1,.47,1.16,.42,.47,.087,1450),W(9.55,-.91,.34,1.22,.72,.31,-.02,1300),W(10.08,.92,.35,1.37,.73,.37,.02,1550),W(11.15,-.93,.35,1.36,.73,.3,.015,1300),W(11.55,.94,.35,1.48,.68,.36,-.03,1500);const C=v0(2202),[B,O]=ot(z0,9.66,-.94),F=M0+1.99,[V,U]=ot(z0,9.636,-.93);G(V,M0+.28,U,B,F,O,.055,.034);const $=new ic(1,1,1,9),H=$.getAttribute("position");for(let L=0;L<H.count;L++){const N=Math.floor(L/2)/9;H.setXYZ(L,H.getX(L)*.043*(1-N**3),.26*N-1.06*N*N,.45*(1-(1-N)**2))}$.computeVertexNormals();const at=new ko($,e.fronds),rt=v0(2519);for(let L=0;L<86;L++){const N=L%5===0,Z=N?A(rt,-1.65,-1.16):A(rt,-.41,.18),Q=L*2.4,X=A(rt,-.42,.42),st=N?A(rt,.39,.69):A(rt,.7,1.14),ht=-(z0.cx*Math.sin(Q)+z0.cz*Math.cos(Q))*(.45*Math.cos(Z)-.8*Math.sin(Z)),zt=(Ee.hw-.97)/Math.max(.01,ht);q0(at,B,F,O,Z,Q,X,Math.min(st,zt),O0(rt,2).multiplyScalar(A(rt,.32,1.02)))}for(let L=0;L<290;L++)C();for(const L of[-1,1]){const[N,Z]=ot(z0,L<0?11.15:11.55,L*.94),Q=M0+2.44;G(N,M0+.25,Z,N,Q,Z,.046,.025);for(let X=0;X<8;X++){const st=X===0,ct=A(C,10,12.8),ht=L*A(C,.23,1),zt=A(C,3.24,3.61),[dt,Pt]=st?ot(z0,L<0?10.48:11.06,L<0?-.17:.09):ot(z0,ct,ht),$t=st?L<0?3.5:3.38:zt;G(N,Q,Z,dt,$t,Pt,.021,.006),D(dt,$t,Pt,A(C,.24,.43),240,2,l,.12,{col:()=>bn(C),frac:.027,sc:p,size:.054},C)}}const wt=v0(2521);for(const L of[-1,1]){const[N,Z]=ot(z0,L<0?11.15:11.55,L*.94),[Q,X]=ot(z0,L<0?10.35:10.83,L*.17),st=M0+2.75;G(N,M0+2.44,Z,Q,st,X,.018,.009);for(let ct=0;ct<7;ct++){const ht=.22+.13*ct,zt=[N+(Q-N)*ht,st-.31*(1-ht),Z+(X-Z)*ht],dt=L<0?10.5:11,[Pt,$t]=ot(z0,dt+A(wt,-.32,.32),L*(.64-.79*ht+A(wt,-.14,.14))),Ct=A(wt,2.82,3.13);G(...zt,Pt,Ct,$t,.008,.002);for(let xt=0;xt<56*I;xt++){const vt=A(wt,.18,1);q0(l,zt[0]+vt*(Pt-zt[0]),zt[1]+vt*(Ct-zt[1]),zt[2]+vt*($t-zt[2]),A(wt,.3,2.95),xt*2.4,wt()*6.28,A(wt,.068,.145),O0(wt,2).multiplyScalar(A(wt,.7,1.65)))}}}for(const L of[-1,1]){const N=Je.a0+(L<0?1.7:1.1),[Z,Q]=ot(z0,N,L*(Je.path+.14)),X=M0+.49;G(Z,M0,Q,Z,X,Q,.032,.019);for(let st=0;st<5;st++){const[ct,ht]=ot(z0,N+A(C,-.35,.35),L*A(C,.5,1.02)),zt=X+A(C,.08,L<0?.86:.49);G(Z,X,Q,ct,zt,ht,.014,.005),D(ct,zt,ht,A(C,.18,.32),118,2,l,.115,void 0,C)}}const Tt=v0(3164),{from:Rt,to:t0}=io.lane,mt=N0(t0,[t0[0]-Rt[0],t0[1]-Rt[1]]),n0=[[1.98,1.53,.57,.45],[2.43,1.56,1.33,.53],[2.85,1.48,.6,.48],[3.47,1.57,1.26,.57],[4.05,1.47,.49,.47],[4.63,1.58,.71,.54],[5.21,1.49,.54,.49]],h0=[];for(const[L,[N,Z,Q,X]]of n0.entries()){const[st,ct]=ot(mt,-N,Z),ht=Q+A(Tt,-.04,.04);G(st,0,ct,st,ht,ct,.078,.055);const zt=L===1||L===3;if(zt){h0.push(new et(st,ht,ct));const dt=new Vl(.055,7,-Math.PI/2);y.push(dt.rotateX(-Math.PI/2).translate(st,ht,ct))}for(let dt=0;dt<19;dt++){const Pt=(dt<6?.15:.66)+Tt()*.61,$t=X*A(Tt,.64,1.04),Ct=O0(Tt,2);zt&&Ct.multiplyScalar(dt<6?.71:.52),q0(h,st,ht,ct,-Pt,2.4*dt+L,.19*Math.sin(3*L+dt),$t,Ct)}}const jt=v0(28002967);for(const{x:L,y:N,z:Z}of h0){const Q=jt()*Math.PI*2;for(let X=0;X<24;X++){const st=X/23,ct=1.07+1.43*st+A(jt,-.18,.18),ht=Q+2.4*X+A(jt,-.24,.24),zt=A(jt,-.5,.5),dt=A(jt,.33,.435),Pt=O0(jt,2).multiplyScalar(A(jt,.37,.65));Pt.r*=1+.37*st,q0(h,L,N,Z,-ct,ht,zt,dt,Pt)}}for(const L of[-1,1])for(const N of[1.3,2.2,4.7,5.6,6.5,7.4]){const[Z,Q]=ot(Ne,N,L*.97);for(const X of[-.23,0,.23])for(let st=0;st<32;st++)q0(m,Z+X*Ne.ax,.313,Q+X*Ne.az,-A(Tt,.18,1.35),2.4*st,0,A(Tt,.25,.49),O0(Tt,2).multiplyScalar(st%4?1:2.4))}const Mt=ei.trees[0],[d0,Kt]=Mt.point,Lt=Ho([l.mats,l.cols,x]);D(d0,1.65,Kt,.65,820,1,l,.08),Lt(),E.push({x:d0,z:Kt,r:.14});const Qt=(L=!1)=>Ho([...[l,c,d,p,w,h,i,m,b,v,k,z].flatMap(N=>[N.mats,N.cols]),...L?[]:[E,_],x,g,y,P,T,u.idx]),Nt=N0(Ce.origin,Ce.along),Y=o.beds;let K=!1,tt=!1;for(let L=0;L<Y.length;L++){const N=Y[L];if(N.width<.3)continue;const[Z,Q]=w0(Oe,N.x,N.z),X=Z>.7&&Z<2.2&&Q<0&&Q>-1.55,[st,ct]=w0(z0,N.x,N.z),ht=N.lane==="elena-north"&&Math.abs(st+2.86)<.12&&Math.abs(ct)<2.42,[zt,dt]=w0(Nt,N.x,N.z),Pt=N.lane==="cervantes"&&Math.abs(zt-.72)<.1&&Math.abs(dt+.6)<.1,$t=N.lane==="cervantes"&&Math.abs(zt+1.08)<.1&&Math.abs(dt+.6)<.1,Ct=Math.abs(Q+1.643)<.04,xt=N.lane==="cervantes"&&Math.abs(Z-1.44)<.04&&(Ct||Math.abs(Q+2.243)<.04),[vt,St]=w0($0,N.x,N.z),Dt=N.lane==="cervantes"&&vt>-6.71&&vt<-4.59&&Math.abs(St-1.397)<.01;Dt&&(K=!0);const Gt=N.lane==="cervantes"&&vt>-7.31&&vt<-3.98&&Math.abs(St+1.403)<.01;Gt&&(tt=!0);const It=Dt||Gt?Ho([x,l.mats,l.cols,d.mats,d.cols,w.mats,w.cols,m.mats,m.cols]):xt?Ho([x,l.mats,l.cols,w.mats,w.cols]):Pt||$t?Ho([x,g,l.mats,l.cols,w.mats,w.cols]):ht?Qt(!0):N.lane==="cervantes"&&(X||lc(N.x,N.z))?Qt():void 0,Vt=N.lane==="cervantes"&&Math.abs(dt+.6)<.1&&zt>-1.8&&zt<-1.4?Ho([x,g,l.mats,l.cols,w.mats,w.cols]):void 0,p0=Y[L-1];p0&&p0.lane===N.lane&&Math.hypot(p0.x-N.x,p0.z-N.z)<.9;const Zt=Math.floor(N.s/6.5)+(N.nx>0?100:0),r0=v0(Zt*7919+N.lane.length*31)(),Ht=N.width;{const Yt=Math.min(.42,Ht*.55),c0=[new k0(.85,.8,.72),new k0(.75,.22,.42),new k0(.45,.3,.75),new k0(.9,.55,.08)][Math.floor(v0(Zt*31+7)()*4)];Ht>.8&&L%3===1&&D(N.x,.45,N.z,Math.min(.5,Ht*.4),180,0,l,.08),D(N.x,.18,N.z,Yt,150,0,l,.07,{col:()=>c0.clone().multiplyScalar(A(r,.8,1.1)),frac:.16,sc:w,size:.026})}{const Yt=N.lane==="garden"?M0:0,c0=-N.nz,S0=N.nx;if(L%2===0&&Ht>.35){const F0=new Ha(1,12,6,0,Math.PI*2,0,Math.PI/2);F0.scale(Math.min(.6,Ht*.6),.2+.06*M(),.45),F0.rotateY(Math.atan2(N.nx,N.nz)),F0.translate(N.x,Yt+.08,N.z),g.push(F0);const G0=v0(L*977+Zt)();if(G0<.5){const X0=Math.min(.62,Ht*.5)*A(M,.85,1.15);if(D(N.x,Yt+.14+X0*.75,N.z,X0,560,0,l,.095,M()<.35?{col:()=>new k0(.9,.86,.8),frac:.06,sc:w,size:.02}:void 0,M),N.lane==="elena-north"&&N.nx<0&&Math.abs(N.s-29.25)<.1){const R0=v0(2461),Z0=new et(0,1,0);for(let oe=0;oe<Math.round(560*Math.sqrt(I));oe++){const J0=A(R0,-.63,1),se=R0()*Math.PI*2,le=Math.sqrt(1-J0*J0),me=new et(le*Math.cos(se),J0,le*Math.sin(se)),he=me.clone().multiplyScalar(.94*X0);he.multiplyScalar(.94+q(he,N.x));const xe=new et(N.x+he.x,Yt+.14+X0*.75+.85*he.y,N.z+he.z);for(let lo=0;lo<4;lo++){const Eo=se+2.4*lo,xn=me.clone().add(new et(.71*Math.cos(Eo),A(R0,-.28,.68),.71*Math.sin(Eo))).normalize();ha.setFromUnitVectors(Z0,xn).multiply(new as().setFromAxisAngle(Z0,R0()*Math.PI)),Ps.setScalar(A(R0,.082,.132)),c.add(Ss.compose(xe,ha,Ps),O0(R0,1).multiplyScalar(A(R0,.72,1.62)))}}}}else if(G0<.72){const X0=G0>.56,R0=Math.round(120*I);for(let Z0=0;Z0<R0;Z0++){const oe=M()*Math.PI*2,J0=Math.sqrt(M())*Math.min(.32,Ht*.4),se=N.x+Math.cos(oe)*J0,le=N.z+Math.sin(oe)*J0,me=A(M,.5,.9)*(1-J0*.8),he=new k0(A(M,.12,.2),A(M,.2,.28),A(M,.12,.18));q0(z,se,Yt+.1,le,A(M,-.35,.35)+(J0>.2?.2:0),M()*6.3,A(M,-.3,.3),me,he),X0&&M()<.45&&q0(w,se+A(M,-.03,.03),Yt+.1+me*.95,le+A(M,-.03,.03),M()*6,M()*6,M()*6,.022,new k0(A(M,.32,.42),A(M,.2,.26),A(M,.62,.78)))}}else{for(let R0=0;R0<16;R0++){const Z0=R0/16*Math.PI*2+M()*.3,oe=R0<5?A(M,.15,.4):A(M,.6,1.15),J0=new k0(A(M,.17,.22),A(M,.26,.32),A(M,.22,.27));q0(m,N.x,Yt+.16,N.z,-oe,Z0,0,A(M,.75,1),J0)}E.push({x:N.x,z:N.z,r:.3})}}const E0=Math.round(A(M,2,6)*I);for(let F0=0;F0<E0;F0++){const G0=Ht/2+.16+Math.pow(M(),2)*.4,X0=A(M,-.35,.35),R0=N.x-N.nx*G0+c0*X0,Z0=N.z-N.nz*G0+S0*X0;M()<.7?q0(v,R0,Yt+.004,Z0,-Math.PI/2+A(M,-.2,.2),M()*6.3,0,A(M,.025,.04),bn(M)):q0(k,R0,Yt+.006,Z0,-Math.PI/2+A(M,-.25,.25),M()*6.3,0,A(M,.05,.08),new k0(A(M,.45,.6),A(M,.3,.4),A(M,.12,.18)))}}if(r0<.2){const Yt=.75+.35*v0(Zt*13)(),c0=new dn(.62,Yt,Math.min(Ht,.95)*.9);c0.lookAt(new et(N.nx,0,N.nz)),c0.translate(N.x,Yt/2,N.z),x.push(c0);const S0=340;for(let E0=0;E0<S0*I;E0++){const F0=r(),G0=A(r,-.3,.3),X0=Math.min(Ht,.95)*.45,R0=F0<.35?A(r,-X0,X0):(F0<.7?-1:1)*(X0-.002),Z0=N.x-N.nz*G0+N.nx*R0,oe=N.z+N.nx*G0+N.nz*R0,J0=F0<.35?Yt-.002:A(r,.05,Yt);q0(c,Z0,J0,oe,A(r,-1.5,1.5),r()*6.3,A(r,-1,1),.065*A(r,.8,1.2),O0(r,1))}}else if(r0<.62){if(L%2===0){const Yt=Math.min(.55,Ht*.55),c0=r0<.52;D(N.x,Yt*.95,N.z,Yt,160,0,l,.07,c0?{col:()=>new k0(A(r,.3,.4),A(r,.45,.55),A(r,.75,.9)),frac:.22,sc:w,size:.018}:{col:()=>new k0(.75,A(r,.02,.06),.04),frac:.08,sc:w,size:.025})}}else if(r0<.8){if(L%2===0){const Yt=Math.round(16*I);for(let c0=0;c0<Yt;c0++){const S0=r()*Math.PI*2,E0=A(r,.3,1.1);q0(d,N.x+A(r,-.2,.2),A(r,.05,.3),N.z+A(r,-.2,.2),-E0,S0,0,A(r,.22,.38),O0(r,0))}}}else if(r0<.88&&L%6===0&&Ht>.6){for(let Yt=0;Yt<3;Yt++){const c0=Yt/3*Math.PI*2+r(),S0=A(r,.38,.5);D(N.x+Math.cos(c0)*.22,S0*.95+A(r,0,.25),N.z+Math.sin(c0)*.22,S0,200,0,l,.075,{col:()=>new k0(.9,.86,.78),frac:.05,sc:w,size:.02})}E.push({x:N.x,z:N.z,r:.35})}else D(N.x,.18,N.z,.3,90,0,l,.07);if(Vt){Vt();const Yt=v0(25392463),c0=v0(24632539),S0=(J0,se,le)=>{const[me,he]=ot(Nt,J0,se);return new et(me,le,he)},E0=new dn(2,2,2,12,9,6).toNonIndexed(),F0=E0.getAttribute("position"),G0=new et,X0=new et;for(let J0=0;J0<F0.count;J0++){G0.fromBufferAttribute(F0,J0),X0.copy(G0).clampScalar(-.73,.73),G0.sub(X0).setLength(.27).add(X0);const{x:se,y:le,z:me}=G0,xe=.356+(1.125-.071*se+.029*Math.sin(6*se+2*me)+.015*Math.sin(13*se-4*me)-.356)*(.5+.5*le),lo=Q0.smoothstep(xe,.51,.67),Eo=-.872+.153*me+lo*(.061*me-.055+.013*Math.sin(8*se+5*le)),xn=S0(-2.074+.49*se+.008*Math.sin(5*le+3*me),Eo,xe);F0.setXYZ(J0,xn.x,xn.y,xn.z)}E0.computeVertexNormals(),x.push(E0);const R0=new cn,Z0=new et,oe=new et;for(let J0=0;J0<F0.count;J0+=3){R0.setFromAttributeAndIndices(F0,J0,J0+1,J0+2).getNormal(Z0);const le=-(Z0.x*Nt.cx+Z0.z*Nt.cz)<-.65?530:2450,me=Math.floor(R0.getArea()*le*Math.sqrt(I)+Yt());for(let he=0;he<me;he++){if(oe.lerpVectors(R0.a,R0.b,Yt()).lerp(R0.c,1-Math.sqrt(Yt())),oe.y<.54)continue;const xe=O0(Yt,1).multiplyScalar(A(Yt,.78,1.52)+.43*Z0.y);xe.r*=1.45,xe.b*=.78;const lo=A(Yt,.038,.067)*Q0.smoothstep(oe.y,.53,.613);q0(c,oe.x,oe.y,oe.z,A(Yt,.25,2.7),Yt()*6.28,Yt()*6.28,lo,xe)}}for(const J0 of[-1.76,-1.974,-2.21,-2.406]){const se=S0(J0,-.473,.369),le=S0(J0-.03,-.527,.908);G(se.x,se.y,se.z,le.x,le.y,le.z,.014,.008);for(let me=0;me<5;me++){const he=S0(J0+A(c0,-.114,.106),A(c0,-.639,-.412),A(c0,1.102,1.316));G(le.x,le.y,le.z,he.x,he.y,he.z,.006,.002);for(let xe=0;xe<40*I;xe++)oe.lerpVectors(le,he,Math.sqrt(c0())),q0(l,oe.x,oe.y,oe.z,A(c0,.18,2.4),xe*2.4,c0()*6.28,A(c0,.045,.083),O0(c0,2).multiplyScalar(A(c0,.73,1.37)));if(me%2===0)for(let xe=0;xe<5;xe++)oe.lerpVectors(le,he,A(c0,.91,1)),q0(w,oe.x,oe.y,oe.z,c0()*3,xe*2.4,c0()*6.28,A(c0,.016,.026),new k0(.39,.51,.92))}}}if(It==null||It(),xt){const Yt=v0(Ct?22652539:25392265),c0=new Jo(1,3),S0=c0.getAttribute("position"),E0=se=>Math.sign(se)*Math.pow(Math.abs(se),.69);for(let se=0;se<S0.count;se++){const le=E0(S0.getX(se)),me=E0(S0.getY(se)),he=E0(S0.getZ(se)),xe=.013*Math.sin(10*he+4*le)+.009*Math.cos(9*le-3*he),lo=(Ct?.248-.094*he:.435-.047*he)+xe,Eo=Ct?-.122+he*.198:he*.368,xn=Ct?-.012:.096,[hl,dl]=ot(Oe,Z+le*((Ct?.327:.389)+xe),Q+Eo);S0.setXYZ(se,hl,xn+(.5+.5*me)*(lo-xn),dl)}c0.computeVertexNormals(),x.push(c0);const F0=new cn,G0=new et,X0=new et,R0=new et,Z0=new et,oe=new et,J0=new Xe;for(let se=0;se<S0.count;se+=3){F0.setFromAttributeAndIndices(S0,se,se+1,se+2).getNormal(G0);const le=-G0.x*Oe.ax-G0.z*Oe.az,me=Math.floor(2350*Math.sqrt(I)*F0.getArea()*Math.max(.12,le,.88*G0.y)+Yt());for(let he=0;he<me;he++){if(X0.lerpVectors(F0.a,F0.b,Yt()).lerp(F0.c,1-Math.sqrt(Yt())),X0.y<(Ct?.124:.185))continue;R0.set(0,1,0),Math.abs(G0.y)>.94&&R0.set(1,0,0),R0.cross(G0).normalize().applyAxisAngle(G0,Yt()*6.28).addScaledVector(G0,A(Yt,.31,1.03)).normalize(),Z0.crossVectors(R0,G0).normalize().applyAxisAngle(R0,A(Yt,-.68,.68)),J0.makeBasis(Z0,R0,oe.crossVectors(Z0,R0));const xe=O0(Yt,2).multiplyScalar(A(Yt,1.05,1.93)+.55*Math.max(0,G0.y));xe.r*=1.38,xe.b*=.71;const[,lo]=w0(Oe,X0.x,X0.z),Eo=Math.min(A(Yt,.048,.076),.82*(-1.53-lo));c.add(J0.scale(oe.set(1.18*Eo,Eo,Eo)).setPosition(X0),xe)}}}}if(K){const L=v0(24632539),N=new dn(2,2,2,22,8,6).toNonIndexed(),Z=N.getAttribute("position"),Q=new et,X=new et;for(let dt=0;dt<Z.count;dt++){Q.fromBufferAttribute(Z,dt),X.copy(Q).clampScalar(-.73,.73),Q.sub(X).setLength(.27).add(X);const{x:Pt,y:$t,z:Ct}=Q,vt=.36+(1.22-.032*Pt+.047*Math.sin(6*Pt+1.8*Ct)+.026*Math.sin(14*Pt-3*Ct)-.36)*(.5+.5*$t),St=Q0.smoothstep(vt,.515,.695),Dt=1.172+.202*Ct+St*(.043*Ct-.036+.018*Math.sin(9*Pt+4*$t)),[Gt,It]=ot($0,-5.55+1.285*Pt,Dt);Z.setXYZ(dt,Gt,vt,It)}N.computeVertexNormals(),x.push(N);const st=new cn,ct=new et;for(let dt=0;dt<Z.count;dt+=3){st.setFromAttributeAndIndices(Z,dt,dt+1,dt+2).getNormal(ct);const $t=-ct.x*$0.cx-ct.z*$0.cz<-.6?320:1900,Ct=Math.floor($t*st.getArea()*Math.sqrt(I)+L());for(let xt=0;xt<Ct;xt++){if(Q.lerpVectors(st.a,st.b,L()).lerp(st.c,1-Math.sqrt(L())),Q.y<.528)continue;const vt=O0(L,2).multiplyScalar(A(L,.63,1.31)+.26*ct.y);vt.b*=.76;const St=A(L,.042,.074)*Q0.smoothstep(Q.y,.52,.61);q0(c,Q.x,Q.y,Q.z,A(L,.24,2.58),L()*6.28,L()*6.28,St,vt)}}const ht=v0(28002463),zt=v0(24552463);for(const dt of[-6.57,-6.11,-5.82,-5.39,-4.92,-4.54]){const[Pt,$t]=ot($0,dt,1.56),[Ct,xt]=ot($0,dt+.026,1.48);G(Pt,.364,$t,Ct,1.018,xt,.016,.009);for(let vt=0;vt<5;vt++){const[St,Dt]=ot($0,dt+A(ht,-.145,.114),A(ht,1.34,1.56)),Gt=A(ht,1.23,1.446);G(Ct,1.018,xt,St,Gt,Dt,.006,.002);for(let It=0;It<Math.round(31*I);It++){const Wt=Math.sqrt(zt());q0(l,Ct+Wt*(St-Ct),1.018+Wt*(Gt-1.018),xt+Wt*(Dt-xt),A(zt,.2,2.41),It*2.4,zt()*6,A(zt,.041,.079),O0(zt,2))}if(vt===1||vt===4)for(let It=0;It<4;It++)q0(w,St,Gt,Dt,ht()*6,It*2.4,ht()*6,A(ht,.014,.024),new k0(.37,.49,.85))}}}if(tt){const L=v0(24642265),N=v0(25392464),Z=new dn(2,2,2,30,7,6).toNonIndexed(),Q=Z.getAttribute("position"),X=new et,st=new et,ct=vt=>.438+.43*Math.exp(-(((vt+6.07)/.684)**2))+.391*Math.exp(-(((vt+4.61)/.505)**2))+.078*Math.sin(5*vt-1.58);for(let vt=0;vt<Q.count;vt++){X.fromBufferAttribute(Q,vt),st.copy(X).clampScalar(-.62,.62),X.sub(st).setLength(.38).add(st);const{x:St,y:Dt,z:Gt}=X,It=-5.635+1.96*St,Wt=ct(It)+.041*Math.sin(8*It+3*Gt)+.019*Math.cos(13*It-7*Gt),Vt=-.013+(.5+.5*Dt)*(Wt+.013),p0=-1.363+.294*Gt+.048*Math.sin(4*It+Dt)+.023*Math.sin(10*It+4*Dt)-.04*Dt*Dt,[Zt,r0]=ot($0,It,p0);Q.setXYZ(vt,Zt,Vt,r0)}Z.computeVertexNormals(),x.push(Z);const ht=new cn,zt=new et,dt=new et,Pt=new et,$t=new et,Ct=new Xe;for(let vt=0;vt<Q.count;vt+=3){ht.setFromAttributeAndIndices(Q,vt,vt+1,vt+2).getNormal(zt);const St=zt.x*$0.cx+zt.z*$0.cz,Dt=1730*Math.max(.125,St,.86*zt.y),Gt=Math.floor(ht.getArea()*Dt*Math.sqrt(I)+N());for(let It=0;It<Gt;It++){if(X.lerpVectors(ht.a,ht.b,N()).lerp(ht.c,1-Math.sqrt(N())),X.y<.128)continue;dt.set(0,1,0),Math.abs(zt.y)>.94&&dt.set(1,0,0),dt.cross(zt).normalize().applyAxisAngle(zt,N()*6.28).addScaledVector(zt,A(N,.29,1.19)).normalize(),Pt.crossVectors(dt,zt).normalize().applyAxisAngle(dt,A(N,-.68,.68)),Ct.makeBasis(Pt,dt,$t.crossVectors(Pt,dt));const Wt=A(N,.056,.092),Vt=O0(N,2).multiplyScalar(A(N,.85,1.57)+.43*zt.y);Vt.b*=.81,c.add(Ct.scale($t.set(1.18*Wt,Wt,Wt)).setPosition(X),Vt)}}const xt=v0(22652464);for(const vt of[-7.29,-6.14,-5.94,-5.32,-5.11,-4.15,-3.982]){const[St,Dt]=ot($0,vt,-1.402),[Gt,It]=ot($0,vt+.023,-1.264),Wt=.67*ct(vt);G(St,-.012,Dt,Gt,Wt,It,.014,.008);for(let Vt=0;Vt<5;Vt++){const p0=vt+A(L,-.17,.16),[Zt,r0]=ot($0,p0,A(L,-1.325,-1.018)),Ht=ct(p0)+A(L,.02,.168);G(Gt,Wt,It,Zt,Ht,r0,.006,.002);for(let Yt=0;Yt<Math.round(24*I);Yt++){const c0=Math.sqrt(xt());q0(l,Gt+c0*(Zt-Gt),Wt+c0*(Ht-Wt),It+c0*(r0-It),A(xt,.18,2.24),Yt*2.4,xt()*6,A(xt,.046,.085),O0(xt,2).multiplyScalar(A(xt,.91,1.57)))}if(Vt===1||Vt===4)for(let Yt=0;Yt<5;Yt++)q0(w,Zt,Ht,r0,L()*6,Yt*2.4,L()*6,A(L,.014,.025),new k0(.75,A(L,.059,.153),.034))}}}const nt=(L,N=S)=>{const Z=new ba(L.map(([Pt,$t,Ct])=>{const[xt,vt]=ot(z0,Pt,$t);return new et(xt,Ct,vt)})),Q=Z.getLength(),X=L.length*3,st=10,ct=new o1(Z,X,1,st),ht=ct.getAttribute("position"),zt=ct.getAttribute("normal"),dt=new et;for(let Pt=0;Pt<=X;Pt++){const $t=Pt/X;Z.getPointAt($t,dt);const Ct=Z.getUtoTmapping($t,$t*Q)*(L.length-1),xt=Math.min(L.length-2,Math.floor(Ct)),vt=Q0.lerp(L[xt][3],L[xt+1][3],Ct-xt);for(let St=0;St<=st;St++){const Dt=Pt*(st+1)+St,Gt=vt*(1+.075*Math.sin(6*Math.PI*St/st+3*$t));ht.setXYZ(Dt,dt.x+Gt*zt.getX(Dt),dt.y+Gt*zt.getY(Dt),dt.z+Gt*zt.getZ(Dt))}}return N.push(ct),Z},gt=[],J=L=>nt(L.map(([N,Z,Q,X])=>{const[st,ct]=w0(z0,d0+N,Kt+Z);return[st,ct,Q,X]}),gt);J([[0,0,.04,.106],[0,0,.16,.073],[-.014,.013,.39,.057],[.018,.016,.67,.061],[.006,-.005,.75,.069],[.022,-.009,.88,.053],[.012,.018,1.07,.066],[-.017,.038,1.45,.022],[.013,.014,1.83,.009]]);const pt=[],_t=(L,N,Z,Q)=>{const X=new Jo(1,1),st=X.getAttribute("position");for(let ct=0;ct<st.count;ct++){const ht=st.getX(ct),zt=st.getZ(ct),dt=st.getY(ct),Pt=Q*(1+.08*Math.sin(5*ht+3*zt+12*L)+.06*Math.cos(6*zt-4*dt));st.setXYZ(ct,d0+L+ht*Pt,Z+dt*Pt*1.25,Kt+N+zt*Pt)}pt.push(X),x.push(X)};_t(.013,.014,1.83,.175);const yt=v0(23422540);for(let L=0;L<7;L++){const N=L*2.4,Z=Math.sin(N),Q=Math.cos(N);L<3&&J([[0,.006,.228,.028],[Z*.075,Q*.075,.119,.026],[Z*.125,Q*.125,.067,.009]]);const X=A(yt,1.42,1.68);J([[.014,.01,1.01+L*.018,.033],[Z*.148,Q*.148,1.18+L*.024,.021],[Z*.32,Q*.32,X,.008]]),_t(Z*.302,Q*.302,X+.106,.127+.01*Math.cos(3*N))}const kt=new Jo(1,5).getAttribute("position");for(let L=0;L<kt.count;L++){const N=kt.getX(L),Z=kt.getY(L),Q=kt.getZ(L),X=.475+.024*Math.sin(10*N+4*Q)+.017*Math.cos(13*Q-7*Z)+.03*Z;kt.setXYZ(L,d0+N*X,1.71+Z*X*.91,Kt+Q*X)}const At=new cn,Xt=new et,Ft=new et,a0=Math.min(1,Math.sqrt(.5/I)),s0=new et,Ot=new et;for(let L=0;L<Math.round(650*I);L++){const N=3*Math.floor(yt()*kt.count/3);s0.fromBufferAttribute(kt,N).lerp(Ot.fromBufferAttribute(kt,N+1),yt()),s0.lerp(Ot.fromBufferAttribute(kt,N+2),1-Math.sqrt(yt()));const Z=Math.atan2(s0.x-d0,s0.z-Kt),Q=Math.acos(Q0.clamp((s0.y-1.71)/.48,-1,1)),X=s0.clone().add(new et(s0.x-d0,s0.y-1.71,s0.z-Kt).normalize().multiplyScalar(A(yt,.044,.103)));let st=1/0;for(const ct of pt){const ht=ct.getAttribute("position");for(let zt=0;zt<ht.count;zt+=3){At.setFromAttributeAndIndices(ht,zt,zt+1,zt+2).closestPointToPoint(X,Xt);const dt=Xt.distanceToSquared(X);dt<st&&(st=dt,Ft.copy(Xt))}}X.sub(Ft).clampLength(0,.142).add(Ft),G(Ft.x,Ft.y,Ft.z,X.x,X.y,X.z,.0035,.0016,gt);for(let ct=0;ct<4;ct++){Ot.lerpVectors(Ft,X,(ct+1)/4);const ht=O0(yt,2).multiplyScalar(A(yt,.61,1.44));ht.r*=1.38,q0(l,Ot.x,Ot.y,Ot.z,Q*.4+A(yt,-1.02,1.02),Z+A(yt,-1.1,1.1),yt()*6.28,A(yt,.056,.091)*a0,ht)}}const o0=v0(2538);for(let L=0;L<22;L++){const N=2.45-L*.228,[Z,Q]=ot(z0,-2.49+.01*N,N),X=A(o0,.275,.33);G(Z,0,Q,Z,X,Q,.022,.012,S),D(Z,X,Q,.166,91,1,c,.061,void 0,o0);const[st,ct]=ot(z0,-3.18+.01*N,N);G(st,0,ct,st,.145,ct,.014,.007,S),D(st,A(o0,.135,.235),ct,.17,48,1,l,.081,void 0,o0)}const x0=v0(22032),[b0,U0]=ot(z0,-2.96,.36);for(let L=0;L<8;L++){const N=A(x0,-3.05,-2.82),Z=.045+L*.084,[Q,X]=ot(z0,N,Z),st=A(x0,.68,.85)-.28*Math.abs(Z-.38);G(b0,0,U0,Q,st,X,.017,.006,S);for(let ct=0;ct<3;ct++){const ht=.33+ct*.23,[zt,dt]=ot(z0,N+A(x0,-.055,.078),Z+A(x0,-.045,.045)),Pt=st*ht+.105;G(b0+(Q-b0)*ht,st*ht,U0+(X-U0)*ht,zt,Pt,dt,.006,.002,S),D(zt,Pt,dt,A(x0,.112,.156),52,ct===2?2:1,l,.084,void 0,o0)}}{((Q,X,st,ct,ht)=>{for(let zt=0;zt<ht*I;zt++){const dt=M()*X,$t=(M()<.5?-1:1)*(st-.03-Math.pow(M(),3)*.4),Ct=Q.ox+Q.ax*dt+Q.cx*$t,xt=Q.oz+Q.az*dt+Q.cz*$t;M()<.62?q0(v,Ct,ct+.006,xt,-Math.PI/2+A(M,-.45,.45),M()*6.3,A(M,-.3,.3),A(M,.04,.065),bn(M).multiplyScalar(A(M,.85,1.25))):q0(k,Ct,ct+.012,xt,-Math.PI/2+A(M,-.6,.6),M()*6.3,A(M,-.6,.6),A(M,.07,.11),new k0(A(M,.42,.58),A(M,.28,.38),A(M,.1,.16)))}})(Be,Ao,ve,te,64);const N=v0(60613);((Q,X,st,ct,ht,zt)=>{for(let dt=0;dt<zt;dt++){const Pt=A(N,X,st),Ct=(dt%2===0?-1:1)*(ct-A(N,.28,.8)),xt=Math.round(A(N,7,15));for(let vt=0;vt<xt;vt++){const St=Math.pow(N(),.7)*A(N,.16,.32),Dt=N()*Math.PI*2,Gt=Pt+Math.cos(Dt)*St*1.6,It=Math.max(-ct+.22,Math.min(ct-.22,Ct+Math.sin(Dt)*St)),Wt=Q.ox+Q.ax*Gt+Q.cx*It,Vt=Q.oz+Q.az*Gt+Q.cz*It;if(N()<.72)q0(v,Wt,ht+.006+vt*4e-4,Vt,-Math.PI/2+A(N,-.3,.3),N()*6.3,A(N,-.25,.25),A(N,.075,.11),bn(N).multiplyScalar(A(N,1,1.3)));else{const Zt=N()<.5?new k0(A(N,.5,.62),A(N,.33,.42),A(N,.1,.15)):new k0(A(N,.32,.42),A(N,.2,.26),A(N,.08,.12));q0(k,Wt,ht+.02,Vt,-Math.PI/2+A(N,-.7,.7),N()*6.3,A(N,-.9,.9),A(N,.11,.16),Zt)}}}})(Be,1,Ao-.3,ve,te,3)}for(const L of o.climbers){const N=L.q[0]-L.p[0],Z=L.q[1]-L.p[1],Q=Math.hypot(N,Z);if(Q<1)continue;const X=N/Q,st=Z/Q,[ct,ht]=Bo(...L.p),zt=ct>29&&ct<29.6&&ht<-1.7&&ht>-2.1,dt=ct>8&&ct<26.1&&Math.abs(ht)<2.3||zt||L.hidden||I2(L.p,L.q)||J2(L.p,L.q)==="traced"?Qt():void 0,[Pt,$t]=w0(z0,...L.p),Ct=Math.hypot(Pt+3.384,$t-2.459)<.05&&Math.abs(Q-17.1)<.05&&Math.abs(L.top-1.95)<.01,[xt,vt]=w0(Oe,...L.p),St=Math.abs(xt-1.205)<.02&&Math.abs(vt+1.261)<.02,Dt=Math.max(1,Math.floor(Q/3.2));for(let Gt=0;Gt<Dt;Gt++){if(r()>.8&&L.base===void 0)continue;const It=(Gt+.5)*(Q/Dt)+(L.base===void 0?A(r,-.6,.6):0),Wt=L.base===void 0?A(r,1.4,2.6):Q,Vt=L.p[0]+X*(L.stemAt??It)+L.n[0]*.12,p0=L.p[1]+st*(L.stemAt??It)+L.n[1]*.12;if(n(Vt,p0,.05))continue;const Zt=Ct&&Gt===0?Qt():void 0,r0=0;G(Vt-L.n[0]*.06,r0,p0-L.n[1]*.06,Vt-L.n[0]*.04,L.top*.7,p0-L.n[1]*.04,.045,.028);for(let Yt=0;Yt<2;Yt++){const c0=A(r,-.5,.5);r(),G(Vt-L.n[0]*.04,L.top*.45,p0-L.n[1]*.04,Vt+X*c0-L.n[0]*.03,L.top-A(r,.3,.6),p0+st*c0-L.n[1]*.03,.018,.01)}const Ht=Math.round(Wt*62*I);for(let Yt=0;Yt<Ht;Yt++){const c0=A(r,-.5,.5)*Wt,S0=Math.pow(r(),.7),E0=L.top+.2-S0*(L.base===void 0?Math.min(2.4,L.top*.85):L.top-L.base)*(.55+.45*Math.cos(c0*1.4));if(E0<.25)continue;const F0=.08+A(r,0,.3)*(1-S0*.6)+(E0>L.top-.25?A(r,-.35,.05):0),G0=A(r,.14,.26),X0=r(),R0=Math.round(A(r,14,26)),Z0=bn(r);X0<.25&&Z0.setRGB(A(r,.42,.55),A(r,.01,.03),A(r,.08,.14));for(let oe=0;oe<R0+14;oe++){const J0=A(r,-1,1)*G0,se=A(r,-1,.6)*G0,le=A(r,-.4,1)*G0,me=L.p[0]+X*(It+c0+J0)+L.n[0]*(F0+le),he=E0+se,xe=L.p[1]+st*(It+c0+J0)+L.n[1]*(F0+le);if(he<.15||n(me,xe,-.05)&&he<2)continue;const lo=St&&w0(Oe,me,xe)[0]<1.99?Ho([l.mats,l.cols,p.mats,p.cols]):void 0;if(oe<R0){const Eo=Z0.clone().multiplyScalar(A(r,.8,1.15));q0(p,me,he,xe,r()*6,r()*6,r()*6,A(r,.045,.07),Eo)}else q0(l,me,he,xe,r()*6,r()*6,r()*6,A(r,.08,.12),O0(r,1));lo==null||lo()}}for(const Yt of[1.2,2,2.8]){if(L.base!==void 0||Yt>L.top-.15||Yt<r0+.3)continue;const c0=L.p[0]+X*It+L.n[0]*.035,S0=L.p[1]+st*It+L.n[1]*.035;u.obox(c0,S0,X,st,Wt+.4,.008,Yt-.004,Yt+.004)}Zt==null||Zt(),_.push({x:Vt,z:p0,kind:"cicada"})}if(Ct){const Gt=v0(2203),It=v0(22033),Wt=(Vt,p0,Zt=!1)=>{const r0=nt(Vt.map(([Ht,Yt],c0)=>{const[S0,E0]=w0(z0,L.p[0]+X*Ht+L.n[0]*.094,L.p[1]+st*Ht+L.n[1]*.094);return[S0,E0,Yt,p0*.77**c0]}));for(let Ht=1;Ht<Vt.length;Ht++)if(!(Vt[Ht][1]<.9))for(let Yt=0;Yt<4;Yt++){const c0=r0.getPoint((Ht-1+(Yt+.85)/4)/(Vt.length-1)),S0=(Yt%2?-1:1)*A(It,.065,.19),E0=A(It,.032,.125),F0=c0.clone().add(new et(X*S0+L.n[0]*E0,A(It,-.14,.09),st*S0+L.n[1]*E0));G(c0.x,c0.y,c0.z,F0.x,F0.y,F0.z,.004,.0015,S);for(let G0=0;G0<Math.round(17*I);G0++){const{x:X0,y:R0,z:Z0}=c0.clone().lerp(F0,Gt());Zt&&G0%5===0&&q0(p,X0,R0,Z0,Gt()*6,Gt()*6,Gt()*6,.063,bn(Gt)),q0(l,X0,R0,Z0,A(Gt,.2,2.9),Gt()*6.28,Gt()*6.28,A(Gt,.082,.153),O0(Gt,1).multiplyScalar(A(Gt,.4,.95)))}}};Wt([[1.33,0],[1.26,.54],[1.46,.96],[1.23,1.25],[1.05,1.73],[.65,1.91]],.047),Wt([[1.46,.96],[1.79,1.05],[2.02,1.52],[1.91,1.88]],.024),Wt([[1.26,.54],[.93,.85],[.89,1.31],[.52,1.64]],.022),Wt([[.65,1.91],[.41,1.88],[.18,1.75],[.16,1.46]],.014,!0),Wt([[1.05,1.73],[.98,1.87],[1.28,1.92],[1.43,1.72]],.014),Wt([[2.02,1.52],[2.24,1.56],[2.42,1.86]],.012),Wt([[3.32,0],[3.23,.57],[3.59,.81],[3.23,1.21],[3.29,1.79]],.036),Wt([[3.23,1.21],[2.97,1.15],[2.79,1.63],[2.48,1.87]],.019),Wt([[1.91,1.88],[1.65,1.79],[1.56,1.51]],.013),Wt([[2.79,1.63],[3.07,1.78],[3.33,1.94],[3.49,1.66]],.016),Wt([[3.59,.81],[3.72,1.12],[3.58,1.41],[3.61,1.72]],.018)}dt==null||dt()}const T0=(L,N,Z,Q,X)=>{if(n(L,N,.3))return;const st=v0(Math.round(L*1009+N*1709)),ct=v0(Math.round(N*1777+L*379)),ht=new et(L+A(st,-.14,.14),Z*.49,N+A(st,-.14,.14));G(L,0,N,ht.x,ht.y,ht.z,.16,.11);const zt=X?6:5;for(let dt=0;dt<=zt;dt++){const Pt=dt*2*Math.PI/zt+A(st,-.25,.25),$t=dt===zt?0:Q*A(st,.36,.52),Ct=new et(L+Math.cos(Pt)*$t,Z*(dt===zt?.87:A(st,.65,.78)),N+Math.sin(Pt)*$t);G(ht.x,ht.y,ht.z,Ct.x,Ct.y,Ct.z,.084,.043);for(let xt=0;xt<6;xt++){const vt=Pt+xt*2.4,St=Q*A(st,.11,.27),Dt=Ct.clone().add(new et(St*Math.cos(vt),Q*A(st,-.025,.21),St*Math.sin(vt)));G(Ct.x,Ct.y,Ct.z,Dt.x,Dt.y,Dt.z,.034,.012);const Gt=Q*A(st,.14,.21);R(Dt.x,Dt.y,Dt.z,Gt*.82,.84);for(let It=0;It<18;It++){const Wt=It*2.4+vt,Vt=(It+.5)/9-1,p0=Math.sqrt(1-Vt*Vt),Zt=new et(Math.cos(Wt)*p0,Vt*.84,Math.sin(Wt)*p0).multiplyScalar(Gt),r0=Dt.clone().addScaledVector(Zt,.53),Ht=Dt.clone().add(Zt);G(Dt.x,Dt.y,Dt.z,Ht.x,Ht.y,Ht.z,.011,.004);for(let Yt=0;Yt<Math.ceil(6+6*I);Yt++){const c0=Ht.clone().lerp(r0,ct()*.42);q0(l,c0.x,c0.y,c0.z,A(ct,.55,2.25),Math.PI/2-Wt+A(ct,-1.35,1.35),A(ct,-.75,.75),A(ct,.1,.18),O0(ct,xt%3===0?2:0))}}}}E.push({x:L,z:N,r:.3}),_.push({x:L,z:N,kind:"cicada"})},e0=(L,N,Z,Q,X)=>{const st=v0(Math.round(L*1009+N*1709)),ct=v0(Math.round(N*1777+L*379)),ht=(xt,vt,St,Dt)=>G(xt.x,xt.y,xt.z,vt.x,vt.y,vt.z,St,Dt,S),zt=new et(L,0,N),dt=new et(L+X[0],Z*.4,N+X[1]),Pt=zt.clone().lerp(dt,.5).add(new et(-X[0]*.12,0,-X[1]*.12));ht(zt,Pt,.17,.145),ht(Pt,dt,.145,.125);const $t=(xt,vt,St,Dt,Gt)=>{const It=O0(ct,Gt?0:2).multiplyScalar(1.4);q0(f,xt.x,xt.y,xt.z,St,vt,A(ct,-.45,.45),Dt*A(ct,.85,1.25),It)},Ct=7;for(let xt=0;xt<Ct;xt++){const vt=xt===Ct-1,St=xt*2*Math.PI/(Ct-1)+A(st,-.25,.25),Dt=(Wt,Vt,p0=St)=>new et(dt.x+Math.cos(p0)*Wt*Q,Vt*Z,dt.z+Math.sin(p0)*Wt*Q),Gt=Dt(vt?.05:.2,A(st,.56,.61)),It=Dt(vt?.1:A(st,.42,.5),A(st,.72,.8));ht(dt,Gt,.082,.056),ht(Gt,It,.056,.032);for(let Wt=0;Wt<7;Wt++){const Vt=St+(vt?Wt*.9:(Wt-3)*.23)+A(st,-.1,.1),p0=vt?A(st,.12,.4):Wt%2?A(st,.52,.72):A(st,.74,.93),Zt=Dt(p0,.97-.4*p0*p0+A(st,-.07,.06),Vt),r0=Gt.clone().lerp(It,A(st,.45,1)),Ht=r0.clone().lerp(Zt,.55).add(new et(0,.05*Z,0));ht(r0,Ht,.024,.015),ht(Ht,Zt,.015,.006);const Yt=Math.ceil(10+8*I);for(let c0=0;c0<Yt;c0++){const S0=Math.sqrt((c0+.5)/Yt),E0=S0<.5?r0.clone().lerp(Ht,S0*2):Ht.clone().lerp(Zt,S0*2-1);$t(E0,-Math.PI/2-Vt+A(ct,-1.5,1.5)*(1.25-.6*S0),A(ct,-.55,.3)-.4*S0,1.55,c0%3===0)}}}E.push({x:L,z:N,r:.3}),_.push({x:L,z:N,kind:"cicada"})},u0=(L,N,Z)=>{const Q=L+A(r,-.4,.4),X=N+A(r,-.4,.4);G(L,0,N,Q,Z,X,.26,.2,P),G(Q,Z-.6,X,Q,Z+.15,X,.3,.34,P);const st=26;for(let ct=0;ct<st;ct++){const ht=ct%3===0,zt=ht?A(r,.35,.75):A(r,-.45,.1),dt=ct*2.399+r()*.25;q0(i,Q,Z+(ht?.12:0),X,zt,dt,A(r,-.15,.15),(ht?.75:1)*A(r,.9,1.15),O0(r,2))}E.push({x:L,z:N,r:.35})},m0=(L,N,Z)=>{G(L,0,N,L,Z*.3,N,.12,.1);const Q=new jo(.06,.5,Z-.7,10,6),X=Q.getAttribute("position");for(let ct=0;ct<X.count;ct++){const ht=X.getY(ct)/(Z-.7)+.5,zt=Math.sin(Math.min(1,(1-ht)*1.25)*Math.PI*.5)*.5+.04,dt=Math.atan2(X.getZ(ct),X.getX(ct)),Pt=zt*(.9+.15*Math.sin(dt*5+ht*9));X.setXYZ(ct,Math.cos(dt)*Pt,X.getY(ct),Math.sin(dt)*Pt)}Q.computeVertexNormals(),Q.translate(L,.7+(Z-.7)/2,N),x.push(Q);const st=Math.round(1700*I);for(let ct=0;ct<st;ct++){const ht=r(),zt=.6+ht*(Z-.6),dt=.55*Math.sin(Math.min(1,(1-ht)*1.25)*Math.PI*.5)*(.85+.25*r())+.05,Pt=r()*Math.PI*2;q0(c,L+Math.cos(Pt)*dt,zt,N+Math.sin(Pt)*dt,A(r,-1.2,0),Pt+Math.PI/2,A(r,-.5,.5),A(r,.13,.18),O0(r,1))}},[f0,l0]=ot(z0,-2.93,-.24);if(!n(f0,l0,.3)){const L=v0(22031);nt([[-2.93,-.24,0,.154],[-2.92,-.24,.32,.096],[-2.96,-.18,1.14,.107],[-2.91,-.14,1.98,.117],[-2.94,-.07,2.25,.099],[-2.86,.36,2.56,.051],[-2.84,.58,2.95,.018]]),nt([[-2.91,-.14,1.98,.086],[-2.88,-.44,2.16,.076],[-2.86,-.88,2.24,.061],[-2.89,-1.12,2.39,.038],[-2.82,-1.29,2.74,.012]]);const N=v0(22034);for(const Z of[-1,1]){const Q=Z<0?-.88:.36,X=Z<0?2.24:2.56;for(let st=0;st<5;st++){const ct=A(L,-3.05,-2.42),ht=Z*(.32+st*.29),zt=A(L,2.71,3.16),dt=nt([[-2.86,Q,X,.033],[(ct-2.86)/2,Q*.45+ht*.55,X+(zt-X)*.37,.021],[ct,ht,zt,.008]]),[Pt,$t]=ot(z0,ct,ht);D(Pt,zt,$t,A(L,.26,.41),162,1,l,.155,void 0,N);const Ct=dt.getPoint(.64),[xt,vt]=ot(z0,ct+.115,ht+Z*.09),St=Math.max(2.45,zt-.28);G(Ct.x,Ct.y,Ct.z,xt,St,vt,.014,.003,S),D(xt,St,vt,A(L,.124,.195),59,1,l,.14,void 0,N)}}}T0(-149.3,37,4.6,2.6,!0),T0(-147.2,42.8,4.2,2.4,!0),T0(-168.46,11.7,6,3.4,!1),T0(-163,15.9,5.2,3,!1),T0(-175.35,7,4.4,3,!0),T0(-158.37,62.56,4,2.2,!0),T0(-139,47,5,3,!1),T0(-166.5,79.7,4.2,2.4,!0);const _0=Qt();u0(-188.4,75.6,9),_0();for(const[L,N,Z]of[[-197.6,59.5,12],[-186,31,11.5],[-136,30,12.5],[-171,92,10.5],[-152,90,12],[-190,12,10]])u0(L,N,Z);for(const[L,N,Z]of[[-187.5,22,9],[-187,18,8.5],[-133.5,56,8],[-178,86,9.5],[-160.5,70.5,8]])m0(L,N,Z);const W0=(L,N,Z)=>{for(let X=0;X<34;X++){const st=X/34,ct=.15+st*1.15,ht=new k0(A(r,.1,.14),A(r,.2,.25),A(r,.15,.19));q0(m,L,.04,N,-ct,X*2.399+r()*.2,0,Z*(1.05-st*.45)*A(r,.9,1.1),ht)}E.push({x:L,z:N,r:.35*Z+.2})},lt=(L,N,Z=1)=>{for(let Q=0;Q<12;Q++){const X=r()*6.3,st=A(r,.1,.6);G(L,0,N,L+Math.sin(X)*Math.sin(st)*.5*Z,Math.cos(st)*.5*Z,N+Math.cos(X)*Math.sin(st)*.5*Z,.012*Z,.01*Z),q0(m,L+Math.sin(X)*Math.sin(st)*.5*Z,Math.cos(st)*.5*Z,N+Math.cos(X)*Math.sin(st)*.5*Z,-st-.2,X,A(r,-.3,.3),A(r,.5,.75)*Z,O0(r,0))}for(let Q=0;Q<4;Q++){const X=L+A(r,-.25,.25),st=A(r,.85,1.1)*Z,ct=N+A(r,-.25,.25);G(L,0,N,X,st,ct,.009*Z,.005*Z),q0(w,X,st,ct,0,r()*6,1.4,.06,new k0(.8,.28,.03))}E.push({x:L,z:N,r:.4})};u0(-169.9,11.6,5.4);const Et=Qt();u0(-169.7,28.4,4.3),Et(),lt(-178.87,26.5,2.4),lt(-178.15,26.19,2.1);const Bt=Qt();lt(-172.2,28.4),Bt(),W0(-178,28.1,.75),W0(-183.1,12.5,.9),W0(-169.4,12.2,.7);const Ut=(L,N,Z,Q,X,st,ct=0,ht=0)=>{const zt=Math.hypot(Z-L,Q-N),dt=(Z-L)/zt,Pt=(Q-N)/zt,$t=new dn(zt-ct,X-.08,st-.1);if(ht>0){const xt=$t.getAttribute("position");for(let vt=0;vt<xt.count;vt++)xt.getX(vt)<0&&xt.setX(vt,xt.getX(vt)+ht)}$t.rotateY(-Math.atan2(Pt,dt)),$t.translate((L+Z-ct*dt)/2,(X-.08)/2,(N+Q-ct*Pt)/2),x.push($t);const Ct=Math.round(zt*st*260*I);for(let xt=0;xt<Ct;xt++){const vt=A(r,0,zt-ct),St=r();let Dt=A(r,-.5,.5)*st,Gt=A(r,.05,X);St<.4?Gt=X+A(r,-.04,.02):Dt=(St<.7?-.5:.5)*st+A(r,-.03,.03);const It=vt<ht?Ho([c.mats,c.cols]):void 0;q0(c,L+dt*vt-Pt*Dt,Gt,N+Pt*vt+dt*Dt,A(r,-1.5,1.5),r()*6.3,A(r,-1,1),.07*A(r,.8,1.2),O0(r,1)),It==null||It()}for(let xt=.3;xt<zt-ct;xt+=.6)E.push({x:L+dt*xt,z:N+Pt*xt,r:st*.5+.05})};for(const[L,N,Z]of[[-.69,.2,.96],[.2,3.1,1.27],[3.1,12,1.54],[12,19,1.42]]){const Q=L<=.2?Qt(!0):void 0,X=L===3.1?4.75-L:0;Ut(...ot($0,L,1.23),...ot($0,N,1.23),Z,.59,0,X);for(let st=L+.28;st<N;st+=.47){const[ct,ht]=ot($0,st,1.11),zt=st<L+X?Qt(!0):void 0;D(ct,Z-.1,ht,.24,95,0,l,.072,{col:()=>new k0(.36,.45,.84),frac:.24,sc:w,size:.043}),zt==null||zt()}Q==null||Q()}{const L=v0(22862540),N=new dn(2,2,2,27,9,6).toNonIndexed(),Z=N.getAttribute("position");for(let Vt=0;Vt<Z.count;Vt++){const p0=Z.getX(Vt),Zt=Z.getY(Vt),r0=Z.getZ(Vt),Ht=Q0.smoothstep(Zt,.35,1),Yt=1-Q0.smoothstep(p0,-1,-.74),c0=1.63+1.49*p0+Yt*(.093*r0*r0+.06*Ht),S0=Q0.smoothstep(c0,2.02,3.1),E0=1.29-.15*Yt+.044*Math.sin(c0*5+r0)+.024*Math.cos(13*c0-r0)-.047*r0*r0,F0=Q0.lerp(E0,1.46,S0),G0=Zt===-1?-.01:.24+(F0-.24)*(.5+.5*Zt),X0=Q0.clamp(.235+.2*c0,.425,.835),R0=1-Q0.smoothstep(G0-X0,.03,.35),Z0=1.284+r0*(.235-.042*Ht-.046*Yt)+.013*Math.sin(9*c0+Zt),oe=Q0.lerp(Z0,1.23+.245*r0,S0),J0=Q0.lerp(oe,.984+.009*Math.sin(13*c0),R0*Math.max(0,-r0)),[se,le]=ot($0,c0,J0);Z.setXYZ(Vt,se,G0,le)}N.computeVertexNormals(),x.push(N);const Q=new et,X=new et,st=new et,ct=new et,ht=new et,zt=new et,dt=new et,Pt=new Xe,$t=new et,Ct=new et,xt=v0(25402286),vt=v0(22862541),St=new cn(Q,X,st);for(let Vt=0;Vt<Z.count;Vt+=3){Q.fromBufferAttribute(Z,Vt),X.fromBufferAttribute(Z,Vt+1),st.fromBufferAttribute(Z,Vt+2),St.getNormal(ct);const p0=-ct.x*$0.cx-ct.z*$0.cz,Zt=-ct.x*$0.ax-ct.z*$0.az,r0=Math.max(.08,p0,Zt*1.52,ct.y*.55),Ht=Math.floor(685*Math.sqrt(I)*St.getArea()*r0+L());for(let Yt=0;Yt<Ht;Yt++){dt.lerpVectors(Q,X,L()).lerp(st,1-Math.sqrt(L()));const[c0,S0]=w0($0,dt.x,dt.z);if(dt.y<Math.min(.87,Math.max(.45,.26+.2*c0)))continue;zt.set(0,1,0),Math.abs(ct.y)>.94&&zt.set(1,0,0),zt.cross(ct).normalize().applyAxisAngle(ct,xt()*Math.PI);const E0=Q0.smoothstep(dt.y,.58,1.37),F0=Q0.smoothstep(c0,2.16,3.1),G0=Q0.smoothstep(c0,.31,2.95)*(.36+.64*E0),X0=O0(xt,xt()<.26+.55*G0?2:1).multiplyScalar((A(xt,.86,1.51)+.28*E0)*(1+.19*G0));X0.r*=1+.28*E0+.21*G0,X0.b*=1-.14*E0-.17*G0;for(const R0 of[-1,1]){ht.copy(zt).multiplyScalar(R0).addScaledVector(ct,A(xt,.27,.83)),ht.y+=A(xt,-.21,.16)+.25*E0,ht.normalize(),$t.crossVectors(ht,ct).normalize().applyAxisAngle(ht,A(xt,-.62,.62)),Pt.makeBasis($t,ht,Ct.crossVectors($t,ht));const Z0=.89*(S0-.921);Pt.scale(Ct.setScalar(Math.min(Z0,A(xt,.049-.01*F0,.09-.025*F0)))).setPosition(dt),c.add(Pt,X0.clone().multiplyScalar(A(xt,.79,1.18)))}if(dt.y>1.01&&S0<1.26&&vt()<.031){const R0=new k0(.35,.48,.91).multiplyScalar(A(vt,.81,1.13));for(let Z0=0;Z0<4;Z0++)q0(w,dt.x,dt.y,dt.z,vt()*6,Z0*2.4,vt()*6,A(vt,.024,.043),R0)}}}const Dt=new dn(2,2,2,20,9,5).toNonIndexed(),Gt=Dt.getAttribute("position");for(let Vt=0;Vt<Gt.count;Vt++){const p0=Gt.getX(Vt),Zt=Gt.getY(Vt),r0=Gt.getZ(Vt),Ht=4.033+.941*p0,Yt=Q0.smoothstep(Ht,3.1,3.44),c0=Q0.smoothstep(Ht,3.77,4.38),S0=c0*Math.sin(Math.PI*Q0.clamp((Ht-3.77)/1.31,0,1)),E0=r0*r0*Q0.smoothstep(Zt,.48,1),G0=.588+(1.46+Yt*(.029+.019*Math.sin(Ht*9+r0)-.043*E0)+S0*(.21-.109*E0+.016*Math.cos(21*Ht))-.588)*(.5+.5*Zt),X0=Q0.smoothstep(G0,.845,1.22),Z0=1.23+(.245+Yt*(.009*Math.sin(Ht*11+Zt)-.046*E0)+S0*(.02-.08*Zt*Zt))*r0+Yt*(.042-.018*c0)*(1-X0),[oe,J0]=ot($0,Ht,Z0);Gt.setXYZ(Vt,oe,G0,J0)}Dt.computeVertexNormals(),x.push(Dt);const It=v0(22862544),Wt=v0(22862555);for(let Vt=0;Vt<Gt.count;Vt+=3){St.setFromAttributeAndIndices(Gt,Vt,Vt+1,Vt+2),St.getNormal(ct);const p0=-ct.x*$0.cx-ct.z*$0.cz,Zt=Math.max(0,p0,ct.y*.36),r0=Math.floor(1990*Math.sqrt(I)*St.getArea()*Zt+It());for(let Ht=0;Ht<r0;Ht++){dt.lerpVectors(Q,X,It()).lerp(st,1-Math.sqrt(It()));const[Yt,c0]=w0($0,dt.x,dt.z);if(dt.y<.865)continue;const S0=Q0.smoothstep(Yt,3.82,4.49),E0=A(It,.042,.067)+S0*A(It,.009,.032),F0=Math.min(E0,.88*(5.02-Yt),.88*(c0-.922));if(F0<.029)continue;zt.set(0,1,0),Math.abs(ct.y)>.94&&zt.set(1,0,0),zt.cross(ct).normalize().applyAxisAngle(ct,It()*6.28),ht.copy(zt).addScaledVector(ct,A(It,.36,1.12)),ht.y+=A(It,-.17,.56),ht.normalize(),$t.crossVectors(ht,ct).normalize().applyAxisAngle(ht,A(It,-.58,.58)),Pt.makeBasis($t,ht,Ct.crossVectors($t,ht)),Pt.scale(Ct.setScalar(F0)).setPosition(dt);const G0=Q0.smoothstep(dt.y,.86,1.45),X0=Q0.smoothstep(Yt+.055*Math.sin(18*dt.y),4.13,4.97),R0=O0(It,It()<.81-.19*S0?2:0);R0.r*=1.31+.19*G0-.09*S0,R0.b*=.78-.09*G0+.12*S0,R0.multiplyScalar((A(It,.94,1.82)+G0*.42)*(.8+.2*G0)*(1-.35*X0)),c.add(Pt,R0),p0>.55&&Wt()<S0*(.13+.32*X0)*G0&&(ht.applyAxisAngle(ct,A(Wt,1.45,3.17)),$t.crossVectors(ht,ct).normalize(),Pt.makeBasis($t,ht,Ct.crossVectors($t,ht)),Pt.scale(Ct.setScalar(F0*A(Wt,.72,.98))).setPosition(dt),c.add(Pt,R0.multiplyScalar(A(Wt,1.15,1.45))))}}}for(const L of[-1,1]){const N=ot(Ne,-.3,L*1.6),Z=ot(Ne,-3.7,L*1.6),Q=bi(...ot(Ne,-1.5,L*1.6))?Qt():void 0;Ut(...N,...Z,L>0?1.1:.74,.68),Q==null||Q()}const Jt=Qt(!0);Ut(K0.x0+.6,K0.z1-.55,K0.x1-2.2,K0.z1-.55,.85,.7,K0.x1-2.2-xi),Jt(),Ut(K0.x0+.5,K0.z0+.8,K0.x0+.5,K0.z1-2.6,.95,.7),Ut(K0.x0+1.2,K0.z0+.5,K0.x1-3,K0.z0+.5,.8,.6);{const L=Math.round(9e3*I);for(let N=0;N<L;N++){const Z=A(r,K0.x0+.9,K0.x1-.3),Q=A(r,K0.z0+.9,K0.z1-1);if(vc(Z,Q))continue;const X=new k0(A(r,.05,.1),A(r,.12,.2),A(r,.025,.045)),st=bi(Z,Q)?Ho([b.mats,b.cols]):void 0;q0(b,Z,0,Q,A(r,-.35,.35),r()*6.3,A(r,-.3,.3),A(r,.06,.11),X),st==null||st()}}for(const L of ei.trees.slice(1)){const[N,Z]=L.point;G(N,0,Z,N,L.trunk+.54,Z,.065,.04),D(N,L.trunk+L.crownHeight/2,Z,L.crown/2,960,1,l,.076),E.push({x:N,z:Z,r:.15})}for(const L of es.cypresses)m0(L.at[0],L.at[1],L.height);for(const L of Ls.planters){const N=L.id===es.lamp.bed?Qt(!0):void 0,Z=(L.o[0]+L.o[1])/2;Ut(...ot(Oe,L.s[0],Z),...ot(Oe,L.s[1],Z),L.planting.height,.34);for(let Q=L.s[0]+.2;Q<L.s[1];Q+=.37){const[X,st]=ot(Oe,Q,Z),ct=L.id==="elena-south-east-bed-mouth"&&Q<1.8,ht=A(Tt,1.14,1.38);D(X,ct?ht-.075:ht,st,ct?.159:.245,126,0,l,.068,{col:()=>new k0(.85,.15,.025),frac:.12,sc:w,size:.044})}N==null||N()}{const L=v0(23302358),N=v0(23302367),Z=new dn(2,2,2,32,10,4).toNonIndexed(),Q=Z.getAttribute("position");for(let Ht=0;Ht<Q.count;Ht++){const Yt=Q.getX(Ht),c0=Q.getY(Ht),S0=Q.getZ(Ht),E0=1-Q0.smoothstep(Yt,-1,-.72),F0=Q0.smoothstep(c0,.38,1),G0=3.51+1.64*Yt+E0*.07*S0*S0-.035*(1-E0)*F0,R0=.097+(1.28-.94*E0+.042*Math.cos(6*G0+S0)+.026*Math.sin(15*G0)-.042*S0*S0-.097)*(.5+.5*c0),Z0=Q0.smoothstep(R0,.16,.39),oe=.012*Math.sin(11*G0+5*c0),J0=-1.125+.072*S0+Z0*(.041-.014*F0+oe+S0*(.047-.021*F0-.021*E0)),[se,le]=ot(Oe,G0,J0);Q.setXYZ(Ht,se,R0,le)}Z.computeVertexNormals(),x.push(Z);const X=new cn,st=new et,ct=new et;for(let Ht=0;Ht<Q.count;Ht+=3){X.setFromAttributeAndIndices(Q,Ht,Ht+1,Ht+2),X.getNormal(st);const Yt=st.x*Oe.cx+st.z*Oe.cz,c0=Math.max(Yt,Math.abs(st.x*Oe.ax+st.z*Oe.az),st.y,0),S0=Math.floor(X.getArea()*c0*2130*Math.sqrt(I)+L());for(let E0=0;E0<S0;E0++){ct.lerpVectors(X.a,X.b,L()).lerp(X.c,1-Math.sqrt(L()));const[,F0]=w0(Oe,ct.x,ct.z),G0=Math.min(A(L,.052,.085),.87*(F0+1.222),.87*(ct.y-.153));if(G0<.036)continue;const X0=O0(L,L()<.24?2:0).multiplyScalar(A(L,.86,1.53)+.32*ct.y);if(q0(c,ct.x,ct.y,ct.z,A(L,.34,2.57),L()*6.28,L()*6.28,G0,X0),ct.y>1.13&&Yt>.2&&N()<.012)for(let R0=0;R0<4;R0++)q0(w,ct.x,ct.y,ct.z,N()*6,R0*2.4,N()*6,.036,new k0(.87,.081,.018))}}const ht=v0(23302196),zt=es.lamp,dt=m.geo.getAttribute("position");for(const[Ht,Yt,c0]of[[1.076,-1.134,.18],[1.19,-1.108,.27],[1.29,-1.148,.14],[1.71,-1.124,.22],[1.832,-1.123,.32],[1.97,-1.095,.21]])for(let S0=0;S0<46;S0++){const[E0,F0]=ot(Oe,Ht+A(ht,-.036,.036),Yt+A(ht,-.018,.018)),G0=A(ht,.54,1.18)*c0;da.set(-A(ht,.16,1.08),2.4*S0,A(ht,-.3,.3),"YXZ"),Ss.compose(Qa.set(E0,.104,F0),ha.setFromEuler(da),Ps.setScalar(G0));let X0=!0;for(let R0=0;R0<dt.count;R0++){ct.fromBufferAttribute(dt,R0).applyMatrix4(Ss);const[Z0,oe]=w0(Oe,ct.x,ct.z),J0=.094*G0*Math.abs(dt.getY(R0));if(oe-J0<-1.239||oe+J0>-.856||Math.hypot(Z0-zt.s,oe-zt.o)<.096+J0||ct.y-J0<.168&&(Z0-J0<.982||oe-J0<-1.218||oe+J0>-1.032)){X0=!1;break}}X0&&m.add(Ss,O0(ht,2).multiplyScalar(A(ht,.71,1.85)))}const Pt=v0(2265067);for(let Ht=0;Ht<24;Ht++){const[Yt,c0]=ot(Oe,1.143+A(Pt,-.012,.012),-1.541+A(Pt,-.012,.012)),S0=A(Pt,.19,1.03);q0(m,Yt,-.001,c0,-S0,.55+A(Pt,-.23,.305),A(Pt,-.09,.09),A(Pt,.073,.114)+.033*S0,O0(Pt,2).multiplyScalar(A(Pt,.82,1.68)))}const $t=(Ht,Yt,c0)=>{const[S0,E0]=ot(Oe,Ht,Yt);return new et(S0,c0,E0)},Ct=v0(22872330),xt=new et,vt=(Ht,Yt,c0,S0)=>G(Ht.x,Ht.y,Ht.z,Yt.x,Yt.y,Yt.z,c0,S0),St=[1.848,-1.073,1.288];let Dt=$t(1.88,-1.146,.096);for(const[Ht,Yt,c0,S0]of[[1.831,-1.114,.39,.12],[1.879,-1.096,.75,.25],[1.809,-1.112,1.013,.19],[...St,.41],[1.761,-1.031,1.552,.17],[1.923,-1.079,1.758,.26]]){const E0=$t(Ht,Yt,c0);vt(Dt,E0,.015,.011),Dt=E0;for(let F0=0;F0<4;F0++){const G0=Ht-S0*(1-.45*F0),X0=F0===0?-.963:A(Ct,-1.09,-.976),R0=$t(G0,X0,c0+A(Ct,-.075,.156));vt(E0,R0,.007,.003);for(let Z0=0;Z0<Math.round(48*I);Z0++)xt.lerpVectors(E0,R0,Ct()),q0(l,xt.x,xt.y,xt.z,Ct()*3,2.4*Z0,Ct()*6,A(Ct,.038,.081),O0(Ct).multiplyScalar(A(Ct,.92,1.64)));if(F0===0&&(c0<.4||c0>1.2))for(let Z0=0;Z0<9;Z0++)xt.lerpVectors(E0,R0,A(Ct,.7,1)),q0(w,xt.x,xt.y,xt.z,2.4*Z0,Ct()*6,Ct()*6,A(Ct,.023,.043),new k0(.92,A(Ct,.035,.14),.012))}}const Gt=v0(22872358),It=(Ht,Yt,c0,S0=1)=>{const E0=new et,F0=new et,G0=new et,X0=new et,R0=new et,Z0=new Xe;let oe=Gt()*Math.PI;for(const[J0,se,le]of Yt){const me=$t(J0,se,le);vt(Ht,me,c0,.76*c0),c0*=.76,E0.subVectors(me,Ht).normalize();const he=.011/(I*Ht.distanceTo(me));for(let xe=he*Gt();xe<1;xe+=he*A(Gt,.49,1.69)){xt.lerpVectors(Ht,me,xe),oe+=A(Gt,.88,2.18),F0.set(0,1,0),Math.abs(E0.y)>.93&&F0.set(1,0,0),F0.cross(E0).normalize().applyAxisAngle(E0,oe);const lo=S0*A(Gt,.039,.067)*(.83+Math.min(.25,55*c0));for(const Eo of[-1,1]){G0.copy(F0).multiplyScalar(Eo).applyAxisAngle(E0,A(Gt,-.35,.35)),G0.addScaledVector(E0,A(Gt,.16,.85)),G0.y+=A(Gt,-.24,.42),G0.normalize(),X0.crossVectors(G0,E0).normalize().applyAxisAngle(G0,A(Gt,-.89,.89)),Z0.makeBasis(X0,G0,R0.crossVectors(X0,G0)),Z0.scale(R0.setScalar(lo*A(Gt,.72,1.07))).setPosition(xt);const xn=O0(Gt,Gt()<.3?2:0).multiplyScalar(A(Gt,.79,1.53));l.add(Z0,xn)}}Ht=me}return Ht},Wt=It($t(...St),[[1.807,-1.274,1.372],[1.752,-1.483,1.318],[1.672,-1.627,1.263]],.008),Vt=It(Wt,[[1.559,-1.551,1.168],[1.561,-1.464,1.029]],.005),p0=It(Wt,[[1.713,-1.636,1.093],[1.672,-1.616,.925]],.003);It(Vt,[[1.511,-1.397,.958],[1.423,-1.367,.892]],.003),It(Vt,[[1.559,-1.566,.907],[1.574,-1.533,.734]],.003);const Zt=It($t(1.831,-1.114,.39),[[1.697,-1.119,.305],[1.618,-1.235,.352],[1.575,-1.316,.344],[1.479,-1.335,.314]],.006,.68),r0=It(Zt,[[1.323,-1.29,.289],[1.217,-1.283,.34]],.004);It(Zt,[[1.409,-1.422,.364],[1.295,-1.478,.298]],.003),It(Zt,[[1.606,-1.394,.396],[1.571,-1.411,.471]],.003),It(r0,[[1.113,-1.236,.287],[1.067,-1.141,.277]],.003),It(r0,[[1.177,-1.403,.337],[1.119,-1.488,.279]],.003),It(r0,[[1.265,-1.169,.366],[1.319,-1.109,.313]],.003),It(p0,[[1.686,-1.629,.821],[1.727,-1.606,.666]],.002),It(p0,[[1.554,-1.54,.793],[1.531,-1.454,.692]],.002)}for(const L of cr){const[N,Z,Q,X]=L;for(let st=0;st<3800*I;st++){const ct=r(),ht=r(),zt=St=>(1-ht)*(N[St]+(Z[St]-N[St])*ct)+ht*(X[St]+(Q[St]-X[St])*ct),dt=zt(0),Pt=zt(1),$t=A(r,-.38,.38),Ct=r()*6.28,xt=A(r,.035,.076),vt=O0(r,2);Math.hypot(dt+154.68,Pt-61.42)<.445||q0(b,dt,.098,Pt,$t,Ct,0,xt,vt)}}{const L=v0(23422539);for(let N=0;N<3;N++){const Z=N*2.4;for(let Q=0;Q<5;Q++){const X=Z+A(L,-.35,.39),st=.094+.016*Q+A(L,-.007,.007),ct=new Jo(1,0);ct.scale(A(L,.013,.027),A(L,.007,.014),A(L,.021,.043)),ct.rotateY(X+A(L,-.82,.82)),ct.translate(d0+st*Math.sin(X),.095,Kt+st*Math.cos(X)),g.push(ct)}}for(let N=0;N<37;N++){const Z=L()*Math.PI*2,Q=A(L,.137,.257),X=d0+Q*Math.sin(Z),st=Kt+Q*Math.cos(Z),ct=L()<.39,ht=Math.floor(A(L,3,8));for(let zt=0;zt<ht;zt++){const dt=ct?new k0(.29,.19,.058):O0(L,2),Pt=A(L,.022,.047);da.set(A(L,.43,1.26),Z+zt*2.4,A(L,-.21,.21),"YXZ"),Qa.set(X+A(L,-.009,.009),.097,st+A(L,-.009,.009)),Ps.set(Pt*A(L,1.55,2.65),Pt,Pt),b.add(Ss.compose(Qa,ha.setFromEuler(da),Ps),dt.multiplyScalar(A(L,.61,1.32)))}}}for(const L of[-1,1]){const[N,Z]=ot(Te,-1.55,L*1.34);for(let st=0;st<24;st++)q0(d,N,te+.08,Z,-A(Tt,.14,.83),st*2.4,0,A(Tt,.65,1.42),O0(Tt,0));const[Q,X]=ot(Te,_o-1.65,L*.83);u.obox(Q,X,1,0,.013,.013,2.82,3.46),D(Q,2.78,X,.36,325,1,l,.075);for(let st=0;st<6;st++){const ct=st*2.39;for(let ht=0;ht<11;ht++)q0(l,Q+Math.cos(ct)*.22,2.73-ht*.05,X+Math.sin(ct)*.22,2.1,ct+ht,0,.135,O0(Tt,0))}}u0(-122.57,81.95,7.1),T0(-138.07,82.45,4.3,2.2,!0),T0(-142.07,86.45,5.7,3.4,!1),T0(-139.07,98.45,5.5,2.6,!1);for(const[L,N]of[[-138.53,90.98],[-138,92.04],[-137.45,93.42]])lt(L,N,2.6);Ut(-137.88,92.2,-134.84,98.71,1.44,.8);for(let L=0;L<32;L++){const N=L/32,Z=-138.39+N*3.68,Q=90.36+N*8.22;D(Z,A(Tt,1.27,1.48),Q,A(Tt,.21,.32),90,1,l,.085,{col:()=>new k0(.71,.024,.04),frac:.085,sc:w,size:.057})}Ut(-134.96,98.59,-136.61,99.59,1.42,.66);for(let L=0;L<9;L++)D(-134.95-L*.2,1.37,98.66+L*.12,.235,80,1,l,.08,{col:()=>new k0(.71,.024,.04),frac:.09,sc:w,size:.055});const D0=Qt();Ut(-135.95,83.3,-125,82.1,1.15,.65),Ut(-124.9,82.1,-118.3,83.5,1.14,.69),D0(),Ut(-118.2,86.22,-117.1,93.57,1.04,.85);const pe=Qt();Ut(-118.6,94.7,-127.7,100.67,.87,.62,.74),pe();for(const[L,N]of[[-123.85,81.3],[-121.22,81.9],[-118.35,87.51],[-118.17,88.23]])lt(L,N,2.38);const ke=Qt();T0(-112.4,84.9,5.7,3.3,!1),u0(-111.8,89.3,8.7),m0(-115.2,86.8,5.4),ke();const ee=v0(23612202);for(const L of[-1,1]){const N=(ct,ht,zt)=>{const[dt,Pt]=ot(z0,Je.a0+ct,L*ht);return[dt,M0+zt,Pt]},Z=N(.58,1.18,0),Q=N(.26,1.09,1.19),X=N(.205,.99,2.28);G(...Z,...Q,.031,.019),G(...Q,...X,.019,.013);const st=L>0?6:3;for(let ct=0;ct<st;ct++){const ht=.24+.77*ct/(st-1),zt=L>0&&(ct===2||ct===4||ct===5),dt=N(.095,ht+.08,2.47+ee()*.055),Pt=N(-.21,ht,zt?2.74+ee()*.26:2.45+ee()*.12);G(...X,...dt,.01,.007),G(...dt,...Pt,.007,.004);const $t=N(-.25,ht-.08,Pt[1]-M0-.16);G(...Pt,...$t,.004,.002);for(const[Ct,xt]of[[dt,Pt],[Pt,$t]])for(let vt=0;vt<29*I;vt++){const St=ee(),Dt=Ct[0]+St*(xt[0]-Ct[0]),Gt=Ct[1]+St*(xt[1]-Ct[1]),It=Ct[2]+St*(xt[2]-Ct[2]);q0(l,Dt,Gt,It,ee()*3,vt*2.4,ee()*6,A(ee,.064,.125),O0(ee,1).multiplyScalar(A(ee,.78,1.68))),zt&&vt%4===0&&q0(p,Dt,Gt,It,ee()*6,ee()*6,ee()*6,.078,bn(ee))}}}const j0=v0(2361),Y0=(L,N,Z=.065)=>{const[Q,X]=ot(z0,Je.a1-Z,L);return[Q,M0+N,X]},de=Y0(-.74,.65),ze=Y0(-.49,1.06);G(...Y0(-1.09,0,.2),...de,.026,.018),G(...de,...ze,.018,.012);for(const L of[-.96,-.69,-.38,-.16,.31,.72,.94]){const N=Y0(L*.78-.13,A(j0,1.43,1.89)),Z=Y0(L,A(j0,1.94,2.24),.1);G(...ze,...N,.008,.005),G(...N,...Z,.005,.002);for(let Q=0;Q<42*I;Q++){const X=j0(),st=N[0]+X*(Z[0]-N[0]),ct=N[1]+X*(Z[1]-N[1]),ht=N[2]+X*(Z[2]-N[2]);q0(l,st,ct,ht,j0()*3,Q*2.4,j0()*6,A(j0,.055,.098),O0(j0,1))}}const Se=(L,N,Z,Q,X,st,ct)=>{const ht=N<0||L<0,zt=ht?.138:.385,dt=v0(ct),Pt=new Jo(1,3),$t=Pt.getAttribute("position"),Ct=Dt=>Math.sign(Dt)*Math.pow(Math.abs(Dt),ht?.47:.86),xt=zt+X*.42;for(let Dt=0;Dt<$t.count;Dt++){const Gt=$t.getX(Dt),It=$t.getY(Dt),Wt=$t.getZ(Dt),Vt=Math.sin(8*Gt+4*It+12*Wt+ct),p0=N+Q*Ct(Wt),[Zt,r0]=ot(mt,-L+Z*Ct(Gt)+.0101*p0,p0);$t.setXYZ(Dt,Zt,xt+X*Ct(It)*(.58+.045*Vt),r0)}Pt.computeVertexNormals(),x.push(Pt);const vt=new et,St=new et;for(let Dt=0;Dt<st*I;Dt++){const Gt=3*Math.floor(dt()*$t.count/3);if(vt.fromBufferAttribute($t,Gt).lerp(St.fromBufferAttribute($t,Gt+1),dt()),vt.lerp(St.fromBufferAttribute($t,Gt+2),1-Math.sqrt(dt())),vt.y<(ht?.198:zt+.004))continue;const It=Q0.smoothstep(vt.y,xt,zt+X),Wt=O0(dt,1).multiplyScalar(A(dt,.65,1.28)+.46*It);ht||Wt.multiplyScalar(.68),Wt.r*=1.18+.3*It,q0(c,vt.x,vt.y,vt.z,A(dt,.25,1.82),Dt*2.4,dt()*6.28,A(dt,.036,ht?.063:.074),Wt)}};Se(1.128,-1.347,.162,.382,.235,2950,28001),Se(1.38,-1.128,.205,.161,.224,1820,28002),Se(1.17,1.27,.16,.22,.13,400,29671),Se(1.46,1.55,.21,.18,.16,460,29672),Se(1.23,1.91,.19,.22,.19,510,29673);for(const[L,[N,Z,Q,X]]of[[-1.33,.28,.121,.214],[-.94,.225,.133,.228],[-.55,.3,.141,.239],[-.09,.29,.117,.217],[.32,.23,.129,.215],[.77,.32,.134,.225],[1.27,.32,.12,.205]].entries())Se(-1.15,N,Q,Z,X,610,21970+L);const Ie=v0(2197),we=v0(2799),Qe=[],Ue=(L,N,Z)=>{const[Q,X]=ot(mt,L+.0101*N,N);return new et(Q,Z,X)},so=(L,N,Z)=>{G(L.x,L.y,L.z,N.x,N.y,N.z,Z?.005:.009,.002,Z?y:Qe);const Q=new et,X=Math.round((Z?16:24)*I);for(let st=0;st<X;st++){Q.lerpVectors(L,N,.09+.91*(st+1)/X);const ct=Z?A(we,.22,1.44):A(we,1.32,2.68),ht=Z?A(we,.031,.068):A(we,.075,.148),zt=O0(we,1).multiplyScalar(A(we,.54,1.26));Z?zt.multiply(new k0(1.74,1.11,1.44)):zt.multiply(new k0(1.48,1.23,1.06)),q0(Z?c:l,Q.x,Q.y,Q.z,ct,2.4*st,we()*6.28,ht,zt)}};for(let L=0;L<28;L++){const N=-1.53+L*.112,Z=Ue(1.15,N,.115),Q=Ue(A(Ie,1.1,1.19),N,A(Ie,.19,.28));G(Z.x,Z.y,Z.z,Q.x,Q.y,Q.z,.014,.009);for(let X=0;X<6;X++){const st=Ue(A(Ie,1.01,1.3),N+A(Ie,-.096,.096),A(Ie,.34,.43)+.027*Math.cos(L*.45));so(Q,st,!0)}}const to=L=>nt(L.map(([N,Z,Q,X])=>{const st=Ue(N,Z,Q),[ct,ht]=w0(z0,st.x,st.z);return[ct,ht,Q,X]}),Qe),Vs=[to([[1.612,-.787,.085,.092],[1.607,-.796,.138,.085],[1.586,-.814,.235,.062],[1.594,-.846,.36,.057],[1.57,-.87,.62,.05],[1.55,-.76,1.07,.056],[1.61,-.89,1.38,.036],[1.64,-1.23,1.57,.021],[1.59,-1.55,1.66,.009]]),to([[1.628,-.965,.09,.063],[1.632,-.974,.138,.058],[1.65,-.976,.217,.044],[1.643,-1.002,.33,.041],[1.65,-1.01,.48,.039],[1.62,-.84,.91,.042],[1.59,-.62,1.24,.037],[1.64,-.21,1.42,.028],[1.62,.36,1.29,.019],[1.66,.85,1.59,.014],[1.61,1.29,1.51,.007]])];to([[1.58,-.82,.27,.018],[1.529,-.78,.163,.029],[1.45,-.74,.113,.008]]),to([[1.59,-.82,.238,.016],[1.627,-.727,.149,.022],[1.66,-.66,.108,.006]]),to([[1.65,-.986,.231,.012],[1.594,-1.033,.154,.022],[1.519,-1.062,.108,.007]]),to([[1.65,-.977,.207,.014],[1.701,-.948,.15,.019],[1.744,-.92,.106,.006]]);const wn=v0(21972799);for(const[L,N]of Vs.entries()){const Z=L===0?11:31;for(let Q=0;Q<Z;Q++){const X=N.getPointAt((L===0?.59:.38)+(L===0?.41:.62)*Q/(Z-1)),[st,ct]=w0(mt,X.x,X.z),ht=Ue(A(Ie,1.38,1.66),ct+A(Ie,-.13,.13),X.y+A(Ie,-.33,.26));so(X,ht,!1);const zt=X.clone().lerp(ht,.64);so(zt,Ue(st-.0101*ct-.12,ct+A(Ie,-.16,.16),ht.y+.14),!1);const dt=2+Math.floor(4*wn());for(let Pt=0;Pt<dt;Pt++){const $t=X.clone().lerp(ht,A(wn,.22,.98)),Ct=Ue(A(wn,1.26,1.62),ct+A(wn,-.12,.12),$t.y+A(wn,-.23,.09));so($t,Ct,!1)}}}{const L=U1.walls.find(xt=>xt.id===es.sign.wall),[N,Z]=L.points,Q=N0(N,[Z[0]-N[0],Z[1]-N[1]]),X=(xt,vt,St)=>{const[Dt,Gt]=ot(Q,xt,-L.thickness/2-St);return new et(Dt,vt,Gt)},st=v0(23422286),ct=v0(22862342),ht=(xt,vt,St,Dt,Gt)=>{G(xt.x,xt.y,xt.z,vt.x,vt.y,vt.z,St,Dt);const It=new et;for(let Wt=0;Wt<Math.round(Gt*I);Wt++){It.lerpVectors(xt,vt,st());const Vt=O0(st,1).multiplyScalar(A(st,.85,1.72));q0(l,It.x,It.y,It.z,A(st,.44,2.62),Wt*2.4,A(st,-.8,.8),A(st,.041,.083),Vt)}},zt=X(1.76,.064,.29),dt=X(1.65,.52,.139),Pt=X(1.71,.93,.115),$t=X(1.44,1.34,.136);ht(zt,dt,.026,.019,8),ht(dt,Pt,.019,.014,16),ht(Pt,$t,.014,.009,25);const Ct=[[$t,[[1.18,1.42],[.92,1.38],[.66,1.49],[.46,1.51],[.26,1.43]]],[$t,[[1.23,1.24],[.95,1.3],[.62,1.25],[.41,1.18],[.22,1.08]]],[Pt,[[1.35,.84],[1.12,.87],[.92,.76],[.58,.69]]],[dt,[[1.42,.62],[1.15,.6],[.94,.52]]]];for(const[xt,vt]of Ct){let St=xt;for(const[Dt,[Gt,It]]of vt.entries()){const Wt=X(Gt,It,A(st,.11,.195));ht(St,Wt,.009-.0014*Dt,.006-.001*Dt,Dt===0?19:10);const Vt=X(Gt+.04,It+A(st,-.07,.054),A(st,.2,.26));ht(Wt,Vt,.003,.001,12);const p0=It>1?5:3;for(let Zt=0;Zt<p0;Zt++){const r0=St.clone().lerp(Wt,(Zt+.5)/p0),[Ht]=w0(Q,r0.x,r0.z),Yt=X(Ht+A(ct,-.035,.075),Math.min(1.51,r0.y+A(ct,-.108,.072)),A(ct,.206,.312));ht(r0,Yt,.003,.001,29)}St=Wt}}for(let xt=0;xt<52;xt++){const vt=X(A(st,1.42,1.95),.07,A(st,.255,.36)),St=X(A(st,1.16,2.17),A(st,.24,.56),A(st,.15,.56));ht(vt,St,.007,.002,23)}}{const L=v0(228719),N=v0(228759),Z=new Jo(1,2),Q=Z.getAttribute("position"),X=xt=>Math.sign(xt)*Math.pow(Math.abs(xt),.65);for(let xt=0;xt<Q.count;xt++){const vt=X(Q.getX(xt)),St=X(Q.getY(xt)),Dt=X(Q.getZ(xt)),[Gt,It]=ot(Nt,-1.014+.29*vt,-.952+.052*Dt),Wt=.348-.045*vt+.014*Math.sin(7*vt+3*Dt);Q.setXYZ(xt,Gt,.052+(.5+.5*St)*(Wt-.052),It)}Z.computeVertexNormals(),x.push(Z);for(const[xt,vt]of[[-.756,.304],[-.851,.337],[-1.024,.356],[-1.149,.378],[-1.26,.37]])for(let St=0;St<9;St++){const[Dt,Gt]=ot(Nt,xt+A(L,-.021,.021),A(L,-.974,-.935)),It=St%3-1,[Wt,Vt]=ot(Nt,xt+A(L,-.038,.043),-.948+It*.047+A(L,-.013,.013)),p0=vt+A(L,-.032,.023)-.022*Math.abs(It);G(Dt,0,Gt,Wt,p0,Vt,.003,.001);for(let Zt=0;Zt<3;Zt++)q0(l,Wt,p0,Vt,A(L,.46,1.37),St*1.84+Zt*2.14,A(L,-.49,.49),A(L,.029,.048),O0(L,2))}const st=new cn,ct=new et,ht=new et,zt=new et,dt=new et,Pt=new et,$t=new Xe,Ct=v0(228764);for(let xt=0;xt<Q.count;xt+=3){st.setFromAttributeAndIndices(Q,xt,xt+1,xt+2).getNormal(ht);const vt=-ht.x*Nt.cx-ht.z*Nt.cz,St=ht.x*Nt.ax+ht.z*Nt.az,Dt=Math.max(.09,vt,-St,.87*ht.y),Gt=Math.floor(5400*Math.sqrt(I)*st.getArea()*Dt+N());for(let It=0;It<Gt;It++){ct.lerpVectors(st.a,st.b,N()).lerp(st.c,1-Math.sqrt(N()));const Wt=ct.y<.177;if(Wt&&(ct.y<.074||vt<.15))continue;const Vt=Wt?Ct:N;zt.set(0,1,0),Math.abs(ht.y)>.95&&zt.set(1,0,0),zt.cross(ht).normalize().applyAxisAngle(ht,Vt()*6.28).addScaledVector(ht,A(Vt,.29,.96)).normalize(),dt.crossVectors(zt,ht).normalize().applyAxisAngle(zt,A(Vt,-.64,.64)),$t.makeBasis(dt,zt,Pt.crossVectors(dt,zt));const[p0,Zt]=w0(Nt,ct.x,ct.z),r0=Math.min(A(Vt,.037,.059),.88*(p0+1.356),.88*(-.818-Zt)),Ht=O0(Vt,2).multiplyScalar(A(Vt,.65,1.31)+.48*Q0.smoothstep(ct.y,.21,.39));Ht.r*=1.23,Ht.b*=.63,l.add($t.scale(Pt.setScalar(r0)).setPosition(ct),Ht)}}}{const L=v0(23582367),N=v0(21962245),Z=(vt,St,Dt)=>{const[Gt,It]=ot(Nt,vt,St);return new et(Gt,Dt,It)},Q=vt=>{nt(vt.map(([It,Wt,Vt,p0])=>{const[Zt,r0]=w0(z0,...ot(Nt,It,Wt));return[Zt,r0,Vt,p0]}),Qe);const[St,Dt,Gt]=vt[vt.length-1];return Z(St,Dt,Gt)},X=(vt,St,Dt,Gt)=>G(vt.x,vt.y,vt.z,St.x,St.y,St.z,Dt,Gt,Qe);Q([[-1.35,.53,-.035,.072],[-1.354,.54,.18,.052],[-1.39,.49,.85,.043],[-1.36,.56,1.45,.038],[-1.45,.55,2.12,.045]]);const st=Q([[-1.45,.55,2.12,.036],[-1.33,.56,2.36,.029],[-1.05,.47,2.66,.021]]),ct=Q([[-1.45,.55,2.12,.038],[-1.59,.63,2.43,.03],[-1.82,.65,2.85,.021]]),ht=Q([[-1.45,.55,2.12,.029],[-1.41,.67,2.53,.023],[-1.53,.87,3.08,.016]]),zt=[[st,-.862,.51,2.72],[st,-.96,.73,2.98],[st,-1.18,.64,3.18],[st,-1.29,.91,2.92],[st,-1.33,.37,3.14],[ht,-1.13,1.09,3.22],[ht,-1.39,.82,3.435],[ht,-1.63,.51,3.43],[ht,-1.71,1.1,3.16],[ht,-1.89,.81,3.448],[ct,-1.66,.56,2.81],[ct,-1.93,.42,3.15],[ct,-2.18,.59,3.01],[ct,-2.12,.88,3.31],[ct,-2.02,1.09,2.94],[ct,-1.99,.56,2.76],[st,-1.21,.65,2.635],[ht,-1.66,.69,3.2],[ct,-1.99,.59,3.3]],dt=new et;for(const[vt,St,Dt,Gt]of zt){const It=Z(St,Dt,Gt);X(vt,It,A(L,.009,.015),.006);for(let Wt=0;Wt<12;Wt++){const Vt=Wt*2.4+A(L,-.44,.44),p0=A(L,.072,.213),Zt=vt.clone().lerp(It,A(L,.26,.98)),r0=Gt+A(L,-.12,.186),Ht=Math.max(Math.min(r0,Zt.y)<2.98?.444:.22,Dt+p0*Math.cos(Vt)),Yt=Z(St+p0*Math.sin(Vt),Ht,r0);X(Zt,Yt,.004,.002);const c0=Q0.smoothstep(r0,2.68,3.49),S0=Math.round(42*I);for(let E0=0;E0<S0;E0++){const F0=Math.sqrt((E0+N())/S0);dt.lerpVectors(Zt,Yt,F0);const G0=c0*F0,X0=O0(N,N()<.39+.61*G0?2:1).multiplyScalar(A(N,.73,1.48)+G0*1.17);X0.r*=1.05+.51*G0,q0(l,dt.x,dt.y,dt.z,A(N,.38,2.65)-.29*G0,Vt+2.4*E0,N()*6.28,A(N,.05,.091),X0)}}}const Pt=Z(-1.64,.36,3.124),$t=Z(-1.48,-.05,3.018),Ct=Z(-1.454,-.247,2.862);X(ht,Pt,.014,.011),X(Pt,$t,.011,.009),X($t,Ct,.009,.008);const xt=v0(21962248);for(const[vt,St,Dt,Gt]of[[-1.21,-.246,2.775,.159],[-1.336,-.291,2.563,.142],[-1.634,-.258,2.649,.148],[-1.716,-.274,2.761,.142],[-1.153,-.264,2.647,.114],[-1.544,-.234,2.777,.166]]){const It=Z(vt,St,Dt);X(Ct,It,.007,.004);for(let Wt=0;Wt<7;Wt++){const Vt=2.4*Wt,p0=Ct.clone().lerp(It,A(xt,.31,.98)),Zt=Z(vt+Gt*Math.cos(Vt),St+.038*Math.sin(Vt),Dt+A(xt,-.107,.073));X(p0,Zt,.003,.0015);const r0=Math.round(34*I);for(let Ht=0;Ht<r0;Ht++){dt.lerpVectors(p0,Zt,Math.sqrt((Ht+xt())/r0));const Yt=O0(xt,xt()<.39?2:1).multiplyScalar(A(xt,.73,1.48));q0(l,dt.x,dt.y,dt.z,A(xt,.87,2.73),Vt+Ht*2.4,xt()*6.28,A(xt,.043,.079),Yt)}}}}{const L=v0(21962287),N=v0(22872197),Z=(Ct,xt,vt)=>{const[St,Dt]=ot(Nt,Ct,-vt);return new et(St,xt,Dt)},Q=(Ct,xt,vt,St)=>G(Ct.x,Ct.y,Ct.z,xt.x,xt.y,xt.z,vt,St),X=Z(1.13,.31,.34),st=Z(1.19,1.39,.27),ct=Z(1.04,1.67,.236),ht=Z(.82,2.08,.268);Q(X,st,.032,.022),Q(st,ct,.022,.016),Q(ct,ht,.016,.011);const zt=[[ht,[[.73,2.39],[.54,2.61],[.31,2.68],[.09,2.63],[-.12,2.73],[-.39,2.67]]],[ht,[[.93,2.33],[1.19,2.46],[1.43,2.52],[1.77,2.41]]],[ct,[[.81,1.92],[.69,1.86],[.65,1.61]]],[st,[[1.41,1.63],[1.55,1.84],[1.84,1.98]]],[ht,[[.66,2.21],[.565,2.06],[.57,1.9],[.61,1.76]]],[ht,[[.76,2.33],[.62,2.51],[.37,2.58],[.06,2.58],[-.28,2.6],[-.63,2.49]]],[ct,[[1.32,1.84],[1.55,2.04],[1.71,2.16],[1.96,2.07]]]];for(const[Ct,xt]of zt){let vt=Ct;for(const[St,[Dt,Gt]]of xt.entries()){const It=Z(Dt,Gt,A(L,.295,.359));Q(vt,It,.011-.0015*St,.009-.0014*St);const Wt=Gt>2.3?10:4;for(let Vt=0;Vt<Wt;Vt++){const p0=vt.clone().lerp(It,(Vt+.5)/Wt),Zt=Z(Dt+A(L,-.018,.098),Gt+A(L,Math.abs(Dt)<.46?-.01:-.075,.132),A(L,.326,.459));Q(p0,Zt,.004,.0018);const r0=new et;for(let Yt=0;Yt<Math.round(9*I);Yt++)r0.lerpVectors(p0,Zt,N()),q0(l,r0.x,r0.y,r0.z,A(N,.42,2.41),Yt*2.4,N()*6.28,A(N,.048,.103),O0(N,1));if(Vt%4===0)continue;const Ht=bn(N);for(let Yt=0;Yt<Math.round(13*I);Yt++)r0.lerpVectors(p0,Zt,A(N,.42,1)),q0(p,r0.x,r0.y,r0.z,N()*6,N()*6,N()*6,A(N,.027,.059),Ht.clone().multiplyScalar(A(N,.65,1.34)))}vt=It}}const dt=v0(228741),Pt=v0(219641),$t=[[ht,[[.71,2.27],[.53,2.48],[.29,2.58],[.03,2.63],[-.24,2.57],[-.48,2.55],[-.67,2.61],[-.86,2.49],[-1.03,2.34]]],[ht,[[1.02,2.24],[1.29,2.27],[1.53,2.41],[1.84,2.31]]],[ct,[[1.22,1.88],[1.44,2.11],[1.78,2.18]]],[ct,[[.87,1.78],[1.03,2.02],[1.26,2.16],[1.53,2.12]]],[ht,[[.96,2.31],[.88,2.56],[.69,2.62],[.47,2.65],[.24,2.68],[.014,2.59],[-.18,2.67],[-.42,2.65],[-.65,2.54]]],[ht,[[.61,2.34],[.49,2.52],[.23,2.56],[.04,2.57],[-.21,2.55],[-.43,2.56]]],[ht,[[.71,2.27],[.68,2.44],[.88,2.51],[1.07,2.44]]]];for(const[Ct,xt]of $t){let vt=Ct;for(const[St,Dt]of xt){const Gt=Z(St,Dt,A(dt,.355,.452));Q(vt,Gt,vt===Ct?.016:.01,.007);for(let It=0;It<8;It++){const Wt=vt.clone().lerp(Gt,(It+.5)/8),[Vt]=w0(Nt,Wt.x,Wt.z),p0=A(dt,-.132,.205),Zt=Z(Vt+A(dt,-.094,.094),Math.max(Math.abs(Vt)<.6?2.56:0,Wt.y+p0),A(dt,.367,.592));Q(Wt,Zt,.004,.0015);const r0=new et;for(let Ht=0;Ht<Math.round(24*I);Ht++)r0.lerpVectors(Wt,Zt,Pt()),q0(l,r0.x,r0.y,r0.z,A(Pt,.32,2.7),Ht*2.4,Pt()*6,A(Pt,.046,.091),O0(Pt).multiplyScalar(A(Pt,.86,1.72)));if(dt()<.17)for(let Ht=0;Ht<6;Ht++)r0.lerpVectors(Wt,Zt,A(Pt,.7,1)),q0(p,r0.x,r0.y,r0.z,Pt()*6,Pt()*6,Pt()*6,A(Pt,.026,.051),bn(Pt))}vt=Gt}}}{const L=v0(22872196),N=new Jo(1,7),Z=N.getAttribute("position"),Q=vt=>Math.sign(vt)*Math.pow(Math.abs(vt),.58);for(let vt=0;vt<Z.count;vt++){const St=Z.getX(vt),Dt=Z.getY(vt),Gt=Z.getZ(vt),It=.014*Math.sin(13*St+9*Gt+8*Dt),Wt=Q(Dt),Vt=.068*Math.sin(5*St+1.7*Gt)+.044*Math.cos(8*Gt-3*St),p0=.86+.545*Wt+(.5+.5*Wt)*Vt,Zt=Q0.smoothstep(Wt,-.96,-.08),r0=Q0.smoothstep(p0,.427,.62),Ht=r0*Q0.smoothstep(St,-.14,.75),Yt=1.145+.125*Zt+Q(St)*(.47+.111*Zt+It-.055*Wt*Wt)+Ht*(.269-.062*Wt+.026*Math.cos(8*Gt+4*Dt)),c0=-.56-.04*Zt+Q(Gt)*(.291+.024*Zt+It-.052*Wt*Wt)-r0*(.042+.029*Math.max(0,-Gt))-.026*Ht,[S0,E0]=ot(Nt,Yt,c0);Z.setXYZ(vt,S0,p0,E0)}N.computeVertexNormals(),x.push(N);const X=new et,st=new et,ct=vt=>{const St=3*Math.floor(vt()*Z.count/3);X.fromBufferAttribute(Z,St).lerp(st.fromBufferAttribute(Z,St+1),vt()),X.lerp(st.fromBufferAttribute(Z,St+2),1-Math.sqrt(vt()))};for(let vt=0;vt<Math.round(4900*I);vt++){if(ct(L),X.y<.522)continue;const St=Q0.smoothstep(X.y,.34,1.4),Dt=O0(L,2).multiplyScalar(A(L,.75,1.46)+St*.69);q0(l,X.x,X.y,X.z,A(L,.12,2.36),vt*2.4,L()*6.28,A(L,.052,.082),Dt)}const ht=v0(22872143);for(let vt=0;vt<38;vt++){const St=.783+.835*(vt+ht())/38,Dt=.303*Q0.smoothstep(St,1.4,1.61),[Gt,It]=ot(Nt,St,A(ht,-.909,-.849)),[Wt,Vt]=ot(Nt,St+Dt+A(ht,-.07,.117),A(ht,-.995,-.944)),p0=A(ht,.524,.736),Zt=.471;G(Gt,.349,It,Gt,Zt,It,.006,.004),G(Gt,Zt,It,Wt,p0,Vt,.004,.002);for(let r0=0;r0<Math.round(37*I);r0++){const Ht=ht(),Yt=O0(ht,ht()<.44?2:0).multiplyScalar(A(ht,.82,1.51));q0(c,Gt+Ht*(Wt-Gt),Zt+Ht*(p0-Zt),It+Ht*(Vt-It),A(ht,.31,2.24),r0*2.4,ht()*6,Math.min(.82*(Zt+Ht*(p0-Zt)-.425),A(ht,.043,.079)),Yt)}}const zt=v0(25402196),dt=v0(21962286);for(let vt=0;vt<340;vt++){ct(dt);const[St,Dt]=w0(Nt,X.x,X.z);if(X.y<.76||St>.89||Dt>-.51)continue;const[Gt,It]=ot(Nt,Math.max(.592,St-A(dt,.08,.175)),Dt-.066),Wt=X.y+A(dt,-.018,.131);G(X.x,X.y,X.z,Gt,Wt,It,.005,.002);for(let Vt=0;Vt<Math.round(15*I);Vt++){const p0=dt();q0(c,X.x+(Gt-X.x)*p0,X.y+(Wt-X.y)*p0,X.z+(It-X.z)*p0,A(dt,.27,2.1),Vt*2.4,dt()*6,A(dt,.045,.073),O0(dt,2))}if(vt%2)for(let Vt=0;Vt<5;Vt++)q0(c,Gt,Wt,It,dt()*6,Vt*2.4,dt()*6,A(dt,.023,.045),O0(zt,2))}const Pt=v0(21962327);for(let vt=0;vt<192;vt++){ct(Pt);const[St,Dt]=w0(Nt,X.x,X.z);if(X.y<.55||Dt>-.77&&X.y<1.25)continue;const[Gt,It]=ot(Nt,St+A(Pt,-.024,.024),Math.max(-1.023,Dt-(Dt<-.77?.044:.016))),Wt=X.y+A(Pt,.012,.061);G(X.x,X.y,X.z,Gt,Wt,It,.004,.002);const Vt=3+Math.floor(Pt()*4),p0=Dt<-.83&&St>.89&&Wt>.77&&Wt<1.24&&(St>1.58||vt%2===0),Zt=Math.abs(St-.85)<.035&&Wt>1.3&&Wt<1.4&&Dt>-.86&&Dt<-.68||Math.abs(St-1.71)<.08&&Wt>1.37&&Dt>-.8&&Dt<-.71;for(let r0=0;r0<Vt;r0++){const Ht=A(Pt,.68,1.25),Yt=p0?new k0(.49*Ht,.63*Ht,.99*Ht):O0(zt,2).multiplyScalar(Ht);Zt&&Yt.setRGB(.42*Ht,.56*Ht,.95*Ht),q0(p0?w:c,Gt,Wt,It,A(Pt,.15,2.45),r0*2.4+vt,Pt()*6.28,A(Pt,.021,.044),Yt)}}const $t=v0(22872146),Ct=new Ul,xt=new cn;Ct.direction.set(Nt.cx,0,Nt.cz);for(const[vt,St]of[[1.84,.6],[1.79,.7],[1.57,.89],[1.41,1.06],[1.32,1.19],[1.24,.994],[1.15,.814],[1.04,1.117],[.96,1.02],[.891,1.093],[.803,.986],[.776,.575]]){const[Dt,Gt]=ot(Nt,vt+A($t,-.036,.051),-1.12);Ct.origin.set(Dt,St-.052,Gt);let It=1/0;for(let Zt=0;Zt<Z.count;Zt+=3)xt.setFromAttributeAndIndices(Z,Zt,Zt+1,Zt+2),Ct.intersectTriangle(xt.a,xt.b,xt.c,!1,st)&&(It=Math.min(It,st.distanceTo(Ct.origin)));if(!Number.isFinite(It))continue;Ct.at(It,X);const[Wt,Vt]=ot(Nt,vt,A($t,-1.026,-1.011));G(X.x,X.y,X.z,Wt,St,Vt,.0038,.002);for(let Zt=0;Zt<8;Zt++){const r0=(Zt+$t())*.096,Ht=O0($t,2).multiplyScalar(A($t,.83,1.38));q0(c,X.x+r0*(Wt-X.x),X.y+r0*(St-X.y),X.z+r0*(Vt-X.z),A($t,.33,2.18),Zt*2.4,$t()*6,A($t,.029,.046),Ht)}const p0=4+Math.floor(4*$t());for(let Zt=0;Zt<p0;Zt++){const r0=2.4*Zt,Ht=.025*Math.sqrt(Zt/p0),[Yt,c0]=ot(Nt,vt+Ht*Math.cos(r0),-1.036),S0=St+Ht*Math.sin(r0);G(Wt,St,Vt,Yt,S0,c0,.0016,.001);const E0=A($t,.89,1.38);q0(w,Yt,S0,c0,A($t,.69,1.84),A($t,-.43,1.44),r0,A($t,.016,.027),new k0(.46*E0,.61*E0,1.04*E0))}}}{const L=Nt,N=v0(21962287),Z=v0(2287591),Q=new Jo(1,4),X=Q.getAttribute("position"),st=St=>Math.sign(St)*Math.pow(Math.abs(St),.66);for(let St=0;St<X.count;St++){const Dt=X.getX(St),Gt=X.getY(St),It=X.getZ(St),Wt=.018*Math.sin(7*Dt+9*It+5*Gt),Vt=1-.24*Q0.smoothstep(Gt,-.36,.91),[p0,Zt]=ot(L,-1-.035*Gt+st(Dt)*(.251+Wt)*Vt,-.43+st(It)*(.134+Wt)*Vt);X.setXYZ(St,p0,.815+st(Gt)*(.462+Wt)-.044*Dt+.028*It,Zt)}Q.computeVertexNormals(),x.push(Q);const ct=Q.getAttribute("normal"),ht=new et,zt=new et,dt=new et,Pt=new et,$t=new et,Ct=new et,xt=new Xe,vt=new cn;for(let St=0;St<X.count;St+=3){vt.setFromAttributeAndIndices(X,St,St+1,St+2),dt.fromBufferAttribute(ct,St);const Dt=-dt.x*L.cx-dt.z*L.cz,Gt=.18+.82*Q0.smoothstep(Dt,-.45,.68),It=Math.floor(vt.getArea()*Gt*2950*Math.sqrt(I)+N());for(let Wt=0;Wt<It;Wt++){if(ht.lerpVectors(vt.a,vt.b,N()).lerp(vt.c,1-Math.sqrt(N())),ht.y<.458)continue;Pt.set(0,1,0),Math.abs(dt.y)>.94&&Pt.set(1,0,0),Pt.cross(dt).normalize().applyAxisAngle(dt,N()*Math.PI);const Vt=Q0.smoothstep(ht.y+A(N,-.108,.108),.68,1.32),p0=Q0.smoothstep(.55*dt.y+.36*Dt+A(Z,-.42,.42),-.25,.93),Zt=O0(N,2).multiplyScalar(A(N,.58,1.12)+.72*p0+.19*Vt);Zt.r*=1.08+.34*p0,Zt.b*=.61,ht.y>1.17&&N()<.1&&Zt.setRGB(.37,.13,.036);for(const r0 of[-1,1]){$t.copy(Pt).multiplyScalar(r0).applyAxisAngle(dt,A(Z,-.51,.51)).addScaledVector(dt,A(N,.26,1.08)),$t.y+=A(N,-.27,.31)+.54*Vt,$t.normalize(),Ct.crossVectors($t,dt).normalize().applyAxisAngle($t,A(N,-.78,.78)),xt.makeBasis(Ct,$t,zt.crossVectors(Ct,$t));const Ht=A(N,.03,.051+.007*Vt)*(.93+.18*p0)*Q0.smoothstep(ht.y,.39,.49);xt.scale(zt.set(Ht*A(Z,.68,1.05),Ht,Ht)).setPosition(ht),c.add(xt,Zt.clone().multiplyScalar(A(N,.64,1.26)))}}}}Ut(-138.08,90.62,-137.92,92.25,1.44,.8);for(const L of Ed)Ut(...L.from,...L.to,L.height,L.depth);for(const{at:[L,N],radius:Z,height:Q}of qd){const X=Math.max(2,Math.round((Q-Z)/(Z*.4)));for(let st=0;st<X;st++)D(L,Z*.8+(Q-Z*1.65)*st/(X-1),N,Z*(.88+.12*Math.sin(Math.PI*(st+.6)/X)),230,0,l,.085);E.push({x:L,z:N,r:Z*.8})}for(const L of Dd)L.pollard?T0(...L.at,L.height,L.crown,!0):e0(...L.at,L.height,L.crown,L.lean);const eo=v0(2680);for(const L of Yd){const N=new ba(L.path.map(X=>new et(...X)));for(let X=0;X<12;X++){const st=N.getPoint(X/12),ct=N.getPoint((X+1)/12);G(st.x,st.y,st.z,ct.x,ct.y,ct.z,.03-X*.0018,.0282-X*.0018)}const[Z,Q]=L.out;for(let X=0;X<L.leaves*I;X++){const st=Math.pow(eo(),.75),ct=N.getPoint(st),ht=eo()*Math.PI*2,zt=L.spread*Math.sqrt(eo())*(.65+.35*Math.sin(st*23)),dt=Math.cos(ht)*zt,Pt=eo()*Math.min(.42,L.spread*.7),$t=ct.x-Q*dt+Z*Pt,Ct=ct.y+Math.sin(ht)*zt,xt=ct.z+Z*dt+Q*Pt;Ct<.55||(eo()<L.pink?q0(p,$t,Ct,xt,eo()*6,eo()*6,eo()*6,A(eo,.05,.08),bn(eo)):q0(l,$t,Ct,xt,eo()*6,eo()*6,eo()*6,A(eo,.1,.16),O0(eo)))}}const Bn=new ic(1,1,2,6),kr=Bn.getAttribute("position");for(let L=0;L<kr.count;L++){const N=Math.floor(L/3)/6,Z=kr.getX(L)*(.54+.65*Math.sin(Math.PI*N))*(1-.98*N**5);kr.setXYZ(L,Z,N,-.19*N*N+.018*Math.abs(Z))}Bn.computeVertexNormals();const Jc=new ko(Bn,e.fronds);{const L=tl.find(zt=>zt.id==="o13"),N=N0([L.x,L.z],[mt.ax,mt.az]),Z=v0(31692205),Q=v0(3170);E.push({x:L.x,z:L.z,r:.3});const X=(zt,dt)=>{const Pt=zt instanceof et,$t=!Pt&&dt<.6,Ct=Pt?34:$t?44:198,xt=Pt?.12*dt:.39*dt/zt.getLength(),vt=Z()*2*Math.PI;for(let St=0;St<Ct;St++){const Dt=St/Ct,Gt=(Pt?1.83:$t?1.18:2.85)*Dt+A(Z,-.07,.1),It=dt*A(Z,.82,1.1)*(.79+.21*Math.sin(Dt*Math.PI)),Wt=new Xe().makeRotationFromEuler(new u2(-Gt,vt+2.4*St+Z()*.15,A(Z,-.19,.19),"YXZ"));Wt.scale(new et(It*(Pt?.34:.091),It,It));const Vt=Pt?zt.clone().setY(zt.y-Dt*xt):zt.getPointAt(1-Dt*xt);Wt.setPosition(Vt);const p0=Pt?new k0(.17,.3,.243):new k0(.111,.195,.047);p0.multiplyScalar(A(Z,.72,1.23)*(1.08-.55*Dt)),Jc.add(Wt,p0)}},st=(zt,dt)=>{const Pt=nt(zt.map(([$t,Ct,xt,vt])=>{const[St,Dt]=w0(z0,...ot(N,$t,Ct));return[St,Dt,xt,vt]}),y);X(Pt,dt)};st([[0,0,-.1,.18],[0,.1,.55,.18],[.05,.01,1.52,.15],[.14,-.51,2.68,.12],[.16,-.74,3.65,.084]],1.07),st([[0,.05,.2,.17],[.04,.04,1.4,.145],[.21,-.18,2.35,.11],[.49,-.15,4.21,.072]],1.09),st([[.02,.2,-.12,.25],[-.1,.3,.82,.15],[-.38,.24,2.04,.115],[-.63,.05,3.13,.097],[-.74,.02,4.48,.07]],1.26),st([[.08,.32,-.13,.28],[.18,.55,.72,.17],[.36,1.01,2.05,.115],[.51,1.35,3.24,.09],[.55,1.41,4.38,.078]],1.16),st([[.01,.4,.09,.21],[-.09,.72,.92,.14],[-.26,1.2,2.02,.104],[-.42,1.58,3.57,.086]],1.19),st([[-.27,.33,.05,.18],[-.45,.45,.91,.135],[-.48,.62,1.55,.1]],.44);for(const[zt,dt,Pt,$t]of[[-.91,.89,.4,.56],[-.12,1.8,.33,.48]]){const[Ct,xt]=ot(N,zt,dt);G(Ct,0,xt,Ct,Pt,xt,.086,.06),X(new et(Ct,Pt,xt),$t)}const[ct,ht]=zc;for(const[zt,dt,Pt]of[[-.36,.15,.26],[.07,.28,.37],[.55,.33,.39],[.82,.77,.34],[.65,1.22,.37],[.32,1.59,.32],[-.13,1.56,.36],[-.53,1.44,.39],[-.82,1.21,.32],[-.91,.8,.27],[-.7,.56,.27],[.08,.9,.42]]){const[$t,Ct]=ot(N,zt,dt),xt=Pt*.82;R($t,xt,Ct,Pt,.95),g.push(new Ha(1,12,6).scale(Pt,.048,Pt).translate($t,0,Ct));for(let vt=0;vt<4300*Pt*Pt*(.6+.4*I);vt++){const St=A(Q,-.82,1),Dt=Q()*2*Math.PI,Gt=Pt*Math.sqrt(1-St*St),It=$t+Gt*Math.sin(Dt),Wt=Ct+Gt*Math.cos(Dt),Vt=xt+.94*Pt*St;if(Math.hypot(It-L.x-ct,Wt-L.z-ht)<.36)continue;const p0=Math.acos(St);if(q0(c,It,Vt,Wt,p0+A(Q,-.64,.64),Dt,Q()*6,A(Q,.053,.098),O0(Q,1)),St<-.22||Q()>.116)continue;const Zt=new et(It,Vt,Wt);Zt.y+=.046,Zt.x+=.045*Math.sin(Dt),Zt.z+=.045*Math.cos(Dt),G($t+.87*(It-$t),xt+.87*(Vt-xt),Ct+.87*(Wt-Ct),Zt.x,Zt.y,Zt.z,.0028,.0016);for(let r0=0;r0<7;r0++){const Ht=r0?.017:0,Yt=new k0(.9,A(Q,.19,.45),A(Q,.61,.85));q0(w,Zt.x+Ht*Math.cos(r0),Zt.y+(r0?0:.007),Zt.z+Ht*Math.sin(r0),p0*.61,Dt,Q()*.47,.014,Yt)}}}}xf({deckRow:[K0.x0+.6,xi,K0.z1-.55],leaf:l,hedge:c,bract:p,flower:w,cores:x,density:I,place:q0,trunk:G});const ll=[l.build("leaves"),c.build("hedge-leaves"),d.build("big-leaves"),p.build("bougainvillea"),w.build("flowers"),h.build("fan-palms"),i.build("feather-palms"),f.build("feathery-trees"),m.build("blades"),b.build("lawn-tufts"),v.build("fallen-petals"),k.build("dry-leaves"),z.build("herbs"),at.build("elena-straps"),Jc.build("north-garden-yucca")];if(u.vertexCount){const L=new V0(u.build(),e.ironBlack);L.castShadow=!0,L.receiveShadow=!0,a.add(L)}for(const L of ll)L&&a.add(L);const ps=(L,N,Z)=>{if(!L.length)return;const Q=Es(L),X=new V0(Q,N);X.castShadow=!0,X.receiveShadow=!0,X.name=Z,a.add(X)};return ps(y,e.bark,"trunks"),S.length&&ps(S,er(new k0(.064,.055,.046),"elena-east-bark"),"elena-east-wood"),Qe.push(...gt),ps(Qe,er(new k0(.31,.245,.18),"cervantes-trained-bark"),"cervantes-trained-wood"),ps(P,e.palmBark,"palm-trunks"),ps(T,e.foliageCore,"hedge-cores"),ps(x,e.foliageCore,"foliage-cores"),ps(g,e.soilMound,"soil-mounds"),{group:a,obstacles:E,emitters:_}}function Es(e){const o=[],t=[],n=[],s=[];for(const r of e){const l=(r.index,r),c=o.length/3,d=l.getAttribute("position"),p=l.getAttribute("normal"),w=l.getAttribute("uv");for(let h=0;h<d.count;h++)o.push(d.getX(h),d.getY(h),d.getZ(h)),p?t.push(p.getX(h),p.getY(h),p.getZ(h)):t.push(0,1,0),w?n.push(w.getX(h),w.getY(h)):n.push(0,0);if(l.index)for(let h=0;h<l.index.count;h++)s.push(l.index.getX(h)+c);else for(let h=0;h<d.count;h++)s.push(c+h);r.dispose()}const a=new Fo;return a.setAttribute("position",new ye(o,3)),a.setAttribute("normal",new ye(t,3)),a.setAttribute("uv",new ye(n,2)),a.setIndex(o.length/3>65535?new h2(s,1):new d2(s,1)),a.computeBoundingSphere(),a}let oo=[],oa=[];function on(e,o,t,n,s=28){const a=new f2(e.map(([r,l])=>new De(r,l)),s);return a.translate(o,t,n),a}function Sc(e,o,t=0){for(const n of Yo)if(is(n,e,o).d<=n.hw+t)return!0;for(const n of xo)if(So(n,e,o,t))return!0;return e>K0.x0-t&&e<K0.x1+t&&o>K0.z0-t&&o<K0.z1+t}function Gf(){const e=[];for(const t of Yo)for(const n of Hh(t,t.front))e.push([wo(n)]);e.push([wo(Me(z0,-2.6,Ro+.01,-C0-.3,C0+.3))]);for(const{side:t,bays:n}of ka)for(const s of n)e.push([wo(Me(z0,s-Ns/2-.04,s+Ns/2+.04,t*(C0+.25),t*(C0+i1+.12)))]);e.push([wo(Me(z0,Ee.a0,Ee.a1,-Ee.hw,Ee.hw))]),e.push([wo(Me(z0,Je.a0-.01,Je.a1+.3,-1.7-.32,Je.hw+.32))]),e.push([wo(Me(Be,-1,Ao+1.05,-ve-.3,ve+.3))]),e.push([wo([[K0.x0,K0.z0],[K0.x1,K0.z0],[K0.x1,K0.z1],[K0.x0,K0.z1]])]);for(const t of cr)e.push([wo(t)]);e.push([wo(Hc)]),e.push([wo(Me(p1,-.4,4.55,-.6,.6))]),e.push([wo(Me(Te,-1.2,_o+1.3,-1.65,1.65))]);const o=[];for(let t=0;t<20;t++)o.push([-145.08+Math.cos(t/20*Math.PI*2)*3.2,52.69+Math.sin(t/20*Math.PI*2)*3.2]);return e.push([wo(o)]),e}function wo(e){const o=e.map(s=>[s[0],s[1]]),t=o[0],n=o[o.length-1];return(t[0]!==n[0]||t[1]!==n[1])&&o.push([t[0],t[1]]),o}function Yi(e,o,t){for(const n of e){if(!be(o,t,n[0]))continue;let s=!1;for(let a=1;a<n.length;a++)be(o,t,n[a])&&(s=!0);if(!s)return!0}return!1}function gn(e){return(o,t,n,s,a,r,l)=>{const c=(t+n)/2,d=(s+a)/2,p=e.p[0]+e.d[0]*c+e.n[0]*d,w=e.p[1]+e.d[1]*c+e.n[1]*d;o.obox(p,w,e.d[0],e.d[1],Math.abs(n-t),Math.abs(a-s),r,l)}}function Tf(e,o,t,n,s,a){const r=(i,m)=>[o.p[0]+o.d[0]*i+o.n[0]*m,o.p[1]+o.d[1]*i+o.n[1]*m],l=r(t,.02),c=r(n,.02),d=r(n,a),p=r(t,a),w=s-a*.38;e.awning.quad([l[0],s,l[1]],[p[0],w,p[1]],[d[0],w,d[1]],[c[0],s,c[1]]),e.awning.quad([p[0],w,p[1]],[p[0],w-.2,p[1]],[d[0],w-.2,d[1]],[d[0],w,d[1]]);const h=gn(o);for(const i of[t+.05,n-.05])h(e.ironB,i-.01,i+.01,0,a,w-.02,w)}function Ef(e,o,t,n,s){const a=gn(o),r=s/2;Ln(e,a,t,.85,n+.1,n+2.15),a(e.timberDark,t-r,t+r,0,.95,n-.12,n);for(const m of[t-r+.1,t,t+r-.1])a(e.timberDark,m-.05,m+.05,0,.85,n-.3,n-.12);a(e.timber,t-r,t+r,.88,.95,n+.95,n+1);for(let m=t-r+.04;m<=t+r-.03;m+=.12)a(e.ironB,m-.009,m+.009,.9,.92,n,n+.95);for(const m of[-1,1]){a(e.timber,t+m*r-.035,t+m*r+.035,0,.95,n+.95,n+1);for(let f=.08;f<.9;f+=.12)a(e.ironB,t+m*r-.009,t+m*r+.009,f-.009,f+.009,n,n+.95)}const l=(m,f)=>[o.p[0]+o.d[0]*m+o.n[0]*f,o.p[1]+o.d[1]*m+o.n[1]*f],c=n+2.55,d=l(t-r-.15,0),p=l(t+r+.15,0),w=l(t+r+.15,1.15),h=l(t-r-.15,1.15),i=Math.hypot(1.15,.42);e.roof.quadUV([h[0],c-.42,h[1]],[w[0],c-.42,w[1]],[p[0],c,p[1]],[d[0],c,d[1]],[0,0],[s+.3,0],[s+.3,i],[0,i]),e.soffit.quad([d[0],c-.05,d[1]],[p[0],c-.05,p[1]],[w[0],c-.46,w[1]],[h[0],c-.46,h[1]]),a(e.terra,t-r-.15,t+r+.15,1.08,1.15,c-.5,c-.42);for(const m of[-1,1])a(e.timberDark,t+m*(r+.05)-.05,t+m*(r+.05)+.05,0,1.05,c-.5,c-.42),a(e.timberDark,t+m*(r+.05)-.04,t+m*(r+.05)+.04,0,.08,c-1.1,c-.42)}function Df(){const e=document.createElement("canvas");e.width=e.height=128;const o=e.getContext("2d");o.fillStyle="#eee0c3",o.fillRect(0,0,128,128),o.fillStyle=o.strokeStyle="#142354",o.lineJoin=o.lineCap="round",o.fill(new Path2D("M37 91 Q30 78 43 69 L53 63 Q46 48 58 42 L55 31 L67 33 L74 26 L83 31 L96 31 L95 40 L83 44 L84 54 L74 56 Q65 66 67 76 L57 89 L51 99 L59 100 L61 106 L39 106 L44 88 Z")),o.lineWidth=7,o.stroke(new Path2D("M40 78 C4 67 52 47 30 31 C16 22 11 46 25 43 M68 51 Q81 61 92 53 L104 48 M64 57 Q73 77 87 70 L100 65 M58 79 L72 91 L86 89")),o.lineWidth=4,o.stroke(new Path2D("M98 51 L102 43 M98 66 L103 70 M81 89 L86 84 M23 39 L28 48")),o.fillStyle="#ecdfbd",o.fillRect(77,34,4,3),o.translate(64,64);for(let n=0;n<4;n++)o.rotate(Math.PI/2),o.stroke(new Path2D("M-54 -42 Q-57 -56 -42 -54 M-47 -47 L-44 -44"));const t=new h1(e);return t.colorSpace=Rc,t.anisotropy=4,P0({key:"elena-lion",physical:!0,params:{map:t},surface:`PS pilotSurface(vec3 wp,vec2 uv,vec3 wn) {
      PS s=newPS(); s.rough=.38; s.clear=.46; s.ccRough=.19;
      s.height=.00025*vnoise(wp*130.); return s;
    }`})}function oc(e,o,t,n,s=e.pane){const a=n-.51,[r,l]=ot(o,t,0);for(const c of[-.077,.077])for(const d of[-.077,.077])B0(e.ironB,o,t+c-.006,t+c+.006,d-.006,d+.006,a,a+.245);if(o===z0){oo.push(on([[0,0],[.017,0],[.019,.007],[.017,.012],[.021,.032],[.021,.043]],r,a+.202,l));for(const[w,h]of[[.252,.132],[.28,.084],[.345,.019]])oo.push(new Is(h,.004,6,24).rotateX(Math.PI/2).translate(r,a+w,l));const c=Me(o,t-.074,t+.074,-.074,.074);for(let w=0;w<c.length;w++){const[h,i]=c[w],[m,f]=c[(w+1)%c.length];s.quad([h,a,i],[m,a,f],[m,a+.244,f],[h,a+.244,i])}e.ironB.horizontal(Me(o,t-.083,t+.083,-.083,.083),a+.244,!1);let d=Me(o,t-.09,t+.09,-.09,.09),p=a-.012;for(const[w,h]of[[.082,.018],[.074,.018],[.069,.026],[.032,.041],[.023,.041]]){const i=Me(o,t-w,t+w,-w,w);for(let m=0;m<4;++m){const f=(m+1)%4;e.ironB.quad([d[m][0],p,d[m][1]],[d[f][0],p,d[f][1]],[i[f][0],a-h,i[f][1]],[i[m][0],a-h,i[m][1]])}d=i,p=a-h}e.ironB.horizontal(d,p,!1)}else B0(e.pane,o,t-.074,t+.074,-.074,.074,a,a+.245);B0(e.ironB,o,t-.09,t+.09,-.09,.09,a-.012,a+.01),oo.push(on([[0,0],[.134,0],[.13,.014],[.07,.041],[.02,.095],[.011,.106],[.011,.23],[.054,.245],[.06,.265]],r,a+.245,l)),o===z0?oo.push(on([[0,0],[.009,.004],[.013,.011],[.009,.019],[.022,.026],[.022,.031]],r,a-.07,l)):oo.push(on([[0,0],[.015,.012],[.013,.032],[.083,.06],[.09,.068]],r,a-.07,l))}function Xi(e,o,t,n,s,a,r,l){const c=[o.d[0]*Math.cos(r)*l+o.n[0]*Math.sin(r),o.d[1]*Math.cos(r)*l+o.n[1]*Math.sin(r)],d=o.p[0]+o.d[0]*t+o.n[0]*.03,p=o.p[1]+o.d[1]*t+o.n[1]*.03,w=d+c[0]*(n/2),h=p+c[1]*(n/2),i=[c[0]*l,c[1]*l];e.timber.obox(w,h,i[0],i[1],n,.035,s,s+.06),e.timber.obox(w,h,i[0],i[1],n,.035,a-.06,a);for(const m of[-1,1])e.timber.obox(w+c[0]*m*(n/2-.025),h+c[1]*m*(n/2-.025),i[0],i[1],.05,.035,s,a);for(let m=s+.08;m<a-.08;m+=.055)e.timber.obox(w,h,i[0],i[1],n-.08,.026,m,m+.035)}function Wo(e,o,t,n,s,a,r,l=e.timber){o(l,t,t+.05,r,r+.035,s,a),o(l,n-.05,n,r,r+.035,s,a),o(l,t,n,r,r+.035,s,s+.06),o(l,t,n,r,r+.035,a-.06,a);for(let d=s+.08;d<a-.08;d+=.055)o(l,t+.04,n-.04,r+.005,r+.035-.004,d,d+.035)}function ir(e,o,t,n,s,a,r,l=!1){const c=n/2+.06,d=.016,p=l?-.005:.01;for(let w=t-c+.05;w<=t+c-.04;w+=.105)o(e.ironG,w-d/2,w+d/2,r-d,r,s-.02,a+.02);for(const w of[s+.05,(s+a)/2,a-.05])o(e.ironG,t-c,t+c,r-d*1.4,r+.004,w-.012,w+.012),o(e.ironG,t-c-.01,t-c+.01,p,r,w-.01,w+.01),o(e.ironG,t+c-.01,t+c+.01,p,r,w-.01,w+.01);if(l)for(const w of[t-c,t+c])o(e.ironG,w-.008,w+.008,r-d,r,s-.02,a+.02);else for(let w=s+.2;w<a-.1;w+=.3)o(e.ironG,t-c-.008,t-c+.008,.02,r,w-.008,w+.008),o(e.ironG,t+c-.008,t+c+.008,.02,r,w-.008,w+.008);o(e.painted,t-c-.08,t+c+.08,0,r+.07,a+.03,a+.1),o(e.painted,t-c-.04,t+c+.04,0,r+.04,a+.1,a+.15),o(e.terra,t-c-.05,t+c+.05,0,r+.05,s-.1,s-.03)}function Ln(e,o,t,n,s,a){const r=n/2,l=.17;o(e.glass,t-r,t+r,-.02,.006,s,a),o(e.painted,t-r-.12,t-r,0,l,s-.02,a+.12),o(e.painted,t+r,t+r+.12,0,l,s-.02,a+.12),o(e.painted,t-r-.12,t+r+.12,0,l,a,a+.12),o(e.painted,t-r-.17,t+r+.17,0,l-.03,a+.12,a+.17),o(e.timberDark,t-.02,t+.02,0,.02,s,a),o(e.timberDark,t-r,t+r,0,.02,s+(a-s)*.62,s+(a-s)*.62+.04),o(e.terra,t-r-.14,t+r+.14,0,l+.07,s-.06,s),o(e.painted,t-r-.1,t+r+.1,0,l-.02,s-.11,s-.06)}function qf(e,o,t,n,s){const a=n/2,r=2.12,l=s()<.7?e.timber:e.timberDark;o(l,t-a,t+a,-.04,0,0,r);const c=n>1.15?2:1,d=n/c;for(let p=0;p<c;p++){const w=t-a+p*d;for(let h=0;h<3;h++){const i=.18+h*.64;o(l,w+.09,w+d-.09,0,.022,i,i+.52)}o(e.ironB,w+d*(p===0?.85:.15)-.015,w+d*(p===0?.85:.15)+.015,0,.06,1,1.06)}o(e.timberDark,t-a-.09,t-a,-.04,.1,0,r+.09),o(e.timberDark,t+a,t+a+.09,-.04,.1,0,r+.09),o(e.timberDark,t-a-.09,t+a+.09,-.04,.1,r,r+.09),o(e.painted,t-a-.24,t-a-.09,0,.2,0,r+.24),o(e.painted,t+a+.09,t+a+.24,0,.2,0,r+.24),o(e.painted,t-a-.24,t+a+.24,0,.2,r+.09,r+.24),o(e.terra,t-a-.05,t+a+.05,0,.34,0,.11),o(e.ceramic,t+a+.32,t+a+.54,0,.015,1.55,1.72),o(e.coir,t-a+.08,t+a-.08,.36,.86,0,.018),o(e.timberDark,t-a+.06,t+a-.06,.34,.36,0,.02),o(e.painted,t-a-.4,t-a-.32,0,.025,1.18,1.28),o(e.painted,t-a-.385,t-a-.335,0,.012,1.28,2.2),s()<.55&&(o(e.ironG,t+a+.3,t+a+.58,0,.1,1,1.32),o(e.ironB,t+a+.34,t+a+.54,.1,.106,1.24,1.26))}function el(e,o,t,n){o(e.painted,t-.13,t+.13,0,.03,n-.08,n+.08);for(let s=-2;s<=2;s++)o(e.ironB,t-.1,t+.1,0,.035,n+s*.028-.006,n+s*.028+.006)}function Pc(e,o,t,n){o(e.painted,t-.045,t+.045,.04,.13,.12,n-.15);for(let s=.6;s<n-.3;s+=1.2)o(e.ironB,t-.06,t+.06,0,.05,s,s+.03);o(e.painted,t-.05,t+.12,.04,.16,0,.14),o(e.painted,t-.11,t+.11,0,.2,n-.22,n-.12),o(e.painted,t+.16,t+.42,0,.09,.55,.88)}function ol(e,o){if(Math.hypot(e[0]+158.36,e[1]-52.25)<.001&&Math.hypot(o[0]+161.82,o[1]-54.33)<.001)return"loggia";if(Math.hypot(e[0]+154.24,e[1]-50.96)<.001&&Math.hypot(o[0]+157.84,o[1]-53.13)<.001)return"casements"}function jf(e,o,t){const n=gn(o),s=(i,m,f=0)=>[o.p[0]+i*o.d[0]+f*o.n[0],m,o.p[1]+i*o.d[1]+f*o.n[1]],a=t?3.01:3.45,r=t?5.035:4.62,l=.1,c=-.17,d=t?.84:.76,p=t?.11:.98,w=p+d+(t?.3:.18),h=(i,m,f,b=f,x=o.H)=>{e.stucco.quadUV(s(m,b),s(i,f),s(i,x),s(m,x),[o.len-m,b],[o.len-i,f],[o.len-i,x],[o.len-m,x])};h(0,o.len,-.02,-.02,a),h(0,p,a),h(p+d,w,a),h(w+d,o.len,a);for(const i of[p,w]){const m=i+d;e.stucco.quad(s(i,a,c),s(i,a),s(i,r),s(i,r,c)),e.stucco.quad(s(m,a),s(m,a,c),s(m,r,c),s(m,r)),n(e.painted,i,m,c,.018,a-.036,a),e.painted.quad(s(i,a-.036),s(i,a-.036,.018),s(m,a-.036,.018),s(m,a-.036));const f=v=>r+4*l*v*(1-v);for(let v=0;v<12;v++){const k=i+d*v/12,z=i+d*(v+1)/12,M=f(v/12),u=f((v+1)/12);h(k,z,M,u),e.stucco.quad(s(k,M,c),s(k,M),s(z,u),s(z,u,c)),e.timberDark.quad(s(z,r-.04,c),s(k,r-.04,c),s(k,M,c),s(z,u,c))}e.glass.quad(s(m,a,c),s(i,a,c),s(i,r-.04,c),s(m,r-.04,c)),n(e.timberDark,i,m,c,-.08,r-.055,r-.024),e.timberDark.quad(s(i,r-.055,c),s(i,r-.055,-.08),s(m,r-.055,-.08),s(m,r-.055,c));for(const v of[i,m-.032])n(e.timberDark,v,v+.032,c,-.08,a,r-.055);const b=t?.385:.345,x=a+.014,g=r-.059;for(const v of[!1,!0]){const k=!t&&v&&i===p?80*Math.PI/180:0,z=Math.cos(k),M=Math.sin(k),u=v?m-.033-b*z:i+.033,y=-.073+b*M,S=(D,j,W)=>s(u+D*z+W*M,j,y-D*M+W*z),[P,,T]=S(0,0,0),E=gn({p:[P,T],d:[o.d[0]*z-o.n[0]*M,o.d[1]*z-o.n[1]*M],n:[o.n[0]*z+o.d[0]*M,o.n[1]*z+o.d[1]*M]}),_=v?m-.033:i+.033;for(const D of[x+.12,g-.17])n(e.ironB,_-.011,_+.011,-.092,-.052,D,D+.05);const I=.036,G=(D,j,W,C)=>{E(e.timber,D,j,-.019,.019,W,C),e.timber.quad(S(D,W,-.019),S(D,W,.019),S(j,W,.019),S(j,W,-.019))};G(0,I,x,g),G(b-I,b,x,g);const q=(x+g)/2,R=t?21:11;for(const[D,j]of[[x,x+.05],[q-.03,q+.03],[g-.05,g]])G(I,b-I,D,j);for(const D of[x+.05,q+.03])for(let j=0;j<R;j++){const W=D+.003+j*(t?.0425:.041),C=I,B=b-I;e.timber.quad(S(B,W,.015),S(C,W,.015),S(C,W+.032,-.014),S(B,W+.032,-.014)),e.timberDark.quad(S(C,W,.015),S(B,W,.015),S(B,W+.026,-.014),S(C,W+.026,-.014)),e.timberDark.quad(S(C,W+.026,-.014),S(B,W+.026,-.014),S(B,W+.032,-.014),S(C,W+.032,-.014))}}}}function Rf(e,o){const t=gn(o),n=(g,v,k)=>[o.p[0]+g*o.d[0]+k*o.n[0],v,o.p[1]+g*o.d[1]+k*o.n[1]],s=(g,v,k,z,M,u,y)=>{t(g,v,k,z,M,u,y),g.quad(n(v,u,z),n(v,u,M),n(k,u,M),n(k,u,z))},a=2.96,r=5.16,l=o.len-.095,c=g=>o.len-.126*g,d=(g,v,k)=>{const z=I=>[n(0,I,0),n(o.len,I,0),n(c(.945),I,.945),n(0,I,.945)],[M,u,y,S]=z(v),[P,T,E,_]=z(k);g.quad(M,S,y,u),g.quad(P,T,E,_),g.quad(y,S,_,E),g.quad(S,M,P,_),g.quad(u,y,E,T)};d(e.painted,a-.17,a-.025),d(e.terra,a-.025,a),s(e.timberDark,0,l,.77,.895,r,r+.105),s(e.painted,0,l,.79,.946,r+.105,r+.21),s(e.painted,0,l,.93,.967,r+.116,r+.139);const p=[.19,1.31,2.52,l-.19];for(const g of p){s(e.timber,g-.05,g+.05,.78,.88,a,r-.068);for(const[v,k]of[[-.068,.079],[-.043,.114],[-.018,.15]])s(e.timberDark,g-k,g+k,.763,.895,r+v,r+Math.min(0,v+.025))}const w=(g,v)=>{s(e.timber,g,v,.803,.863,a+.845,a+.89),s(e.timber,g,v,.807,.859,a+.055,a+.09);const k=Math.ceil((v-g)/.115);for(let z=1;z<k;z++){const M=g+(v-g)*z/k;t(e.timberDark,M-.012,M+.012,.818,.848,a+.09,a+.845)}};let h=0;for(const g of p)w(h,g-.05),h=g+.05;w(h,l);const i=.99,m=o.H-.09,f=r+.21,b=g=>n(g*o.len/c(i),m-.085,0),x=g=>n(g,f-.085,i);e.soffit.quad(b(0),x(0),x(c(i)),b(c(i)));for(let g=0;g<17;g++){const v=c(i)/17,k=z=>.038*(1-Math.cos(z*Math.PI/3));for(let z=0;z<6;z++){const M=(g+z/6)*v,u=(g+(z+1)/6)*v,y=k(z),S=k(z+1),P=n(M*o.len/c(i),m+y,0),T=n(u*o.len/c(i),m+S,0),E=n(u,f+S,i),_=n(M,f+y,i);e.eaveClay.quad(P,T,E,_);const I=n(M,f+y-.032,i),G=n(u,f+S-.032,i);e.eaveClay.quad(G,I,_,E),e.painted.quad(x(u),x(M),I,G),!g&&!z&&e.painted.quad(x(M),b(M),P,_),g===16&&z===5&&e.painted.quad(b(u),x(u),E,T)}}}function Wf(e,o,t){const n=gn(o),s=o.len;if(s<2.4)return;const a=Math.max(1,Math.floor((s-.6)/2.7)),r=s/a,l=y2.some(({facade:d})=>[o.p,o.q].every(([p,w])=>d.some(([h,i])=>Math.hypot(p-h,w-i)<.001))),c=o.H>4.5;for(let d=0;d<a;d++){const p=r*(d+.5),w=t(),h=w<.62&&t()<.55;if(!l&&w<.62?(Ln(e,n,p,.8,1,2),h?(Wo(e,n,p-.41,p-.01,1.01,1.99,.03,e.shutterG),Wo(e,n,p+.01,p+.41,1.01,1.99,.03,e.shutterG)):(Wo(e,n,p-.98,p-.56,1.01,1.99,0,e.shutterG),Wo(e,n,p+.56,p+.98,1.01,1.99,0,e.shutterG))):!l&&w<.8&&(Ln(e,n,p,.5,1.45,1.95),ir(e,n,p,.5,1.45,1.95,.1)),c&&t()<.85){const i=t()<.5;ol(o.p,o.q)||(Ln(e,n,p,.8,3.55,4.75),i?(Wo(e,n,p-.98,p-.56,3.56,4.74,0,e.shutterG),Wo(e,n,p+.56,p+.98,3.56,4.74,0,e.shutterG)):(Wo(e,n,p-.41,p-.01,3.56,4.74,.03,e.timber),Wo(e,n,p+.01,p+.41,3.56,4.74,.03,e.timber)))}t()<.3&&el(e,n,p+.9,.3)}s>3&&t()<.6&&Pc(e,n,s-.25,o.H)}function Cf(e,o,t,n,s){e.stucco.obox(o,t,1,0,.6,.48,n,n+s),e.painted.obox(o,t,1,0,.7,.58,n+s,n+s+.06);for(const a of[-1,1])e.painted.obox(o+a*.24,t,1,0,.1,.4,n+s+.06,n+s+.3);e.terra.obox(o,t,1,0,.8,.66,n+s+.3,n+s+.36),e.roof.obox(o,t,1,0,.74,.6,n+s+.36,n+s+.44)}function Lf(e,o,t,n){Ln(e,o,t,.85,n+.1,n+2.15),o(e.painted,t-.85,t+.85,0,.55,n-.1,n),o(e.ironB,t-.85,t+.85,.5,.54,n+.92,n+.96);for(let s=t-.82;s<=t+.83;s+=.11)o(e.ironB,s-.007,s+.007,.515,.53,n,n+.93);o(e.ironB,t-.86,t-.84,0,.54,n+.92,n+.96),o(e.ironB,t+.84,t+.86,0,.54,n+.92,n+.96)}function Ff(e,o,t,n,s,a){o(e.ironB,t-.015,t+.015,0,.26,n+.33,n+.36),o(e.ironB,t-.04,t+.04,0,.02,n+.2,n+.42),o(e.lantern,t-.07,t+.07,.17,.31,n,n+.28),o(e.ironB,t-.095,t+.095,.145,.335,n+.28,n+.33),o(e.ironB,t-.05,t+.05,.19,.29,n+.33,n+.38),o(e.ironB,t-.08,t+.08,.16,.32,n-.04,n);const r=a.p[0]+a.d[0]*t+a.n[0]*.24,l=a.p[1]+a.d[1]*t+a.n[1]*.24;s.push({x:r,y:n+.14,z:l,hanging:!1})}function Nf(e,o,t,n,s,a){const{at:r,y:l}=R1.lamp,c=l-.12,d=l+.27,p=gn(o),w=(u,y,S)=>[o.p[0]+o.d[0]*(r+u)+o.n[0]*y,S,o.p[1]+o.d[1]*(r+u)+o.n[1]*y],[h,,i]=w(0,a,c);p(e.ironB,r-.05,r+.05,0,.025,c-.32,c-.035),p(e.ironB,r-.014,r+.014,.022,a+.012,c-.109,c-.085);const m=[[.018,-.29],[a-.16,-.2],[a-.04,-.13],[a,-.16],[a-.025,-.22],[a-.076,-.2],[a-.056,-.17]].map(([u,y])=>new et(...w(0,u,c+y)));oo.push(new o1(new ba(m),24,.011,6,!1)),oo.push(on([[.016,0],[.025,.015],[.025,.057],[.044,.079]],h,c-.104,i));const f=new I0,b=(u,y)=>[w(-u,a-u,y),w(u,a-u,y),w(u,a+u,y),w(-u,a+u,y)],x=b(.079,c),g=b(.142,d),v=b(.167,d+.03),k=b(.063,d+.164);for(let u=0;u<4;u++){const y=(u+1)%4;f.quad(x[u],x[y],g[y],g[u]),e.ironB.quad(v[u],v[y],k[y],k[u]);const S=new Hl(new et(...x[u]),new et(...g[u]));oo.push(new o1(S,1,.012,6,!1))}for(const[u,y,S]of[[.092,c-.026,c],[.17,d,d+.03],[.066,d+.164,d+.195]])p(e.ironB,r-u,r+u,a-u,a+u,y,S);oo.push(on([[.035,0],[.034,.01],[.013,.026],[0,.04]],h,d+.195,i));const z=new V0(f.build(),P0({key:"elena-corner-frost",transparent:!0,params:{transparent:!0,depthWrite:!1,side:No},surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  float haze = fbm3(wp*29.);
  s.albedo = vec3(.61,.65,.63)*(.73+.42*haze);
  s.alpha = .50+.19*haze;
  s.rough = .31;
  return s;
}`}));z.name="elena-corner-frost",z.receiveShadow=!0;const M=new V0(on([[.021,0],[.021,.055],[.044,.101],[.042,.133],[0,.161]],h,c,i,12),n.ceramicWhite);M.name="elena-corner-unlit-globe",t.add(z,M),s.push({x:h,y:c+.11,z:i,hanging:!1})}function Bf(e,o,t,n){const s=gn(o),a=o.len;if(a<1.4)return;const r=Math.max(1,Math.floor((a-.6)/2.5)),l=a/r,c=o.H>4.5;for(let d=0;d<r;d++){const p=l*(d+.5),w=t();if(w<.42?(Ln(e,s,p,.95,.85,1.95),t()<.6&&(Wo(e,s,p-.46,p-.01,.86,1.94,.008),Wo(e,s,p+.01,p+.46,.86,1.94,.008)),ir(e,s,p,.95,.85,1.95,.26),t()<.5&&el(e,s,p+.85,.32)):w<.62?qf(e,s,p,t()<.5?1:1.4,t):w<.78&&(Ln(e,s,p,.6,1.25,1.85),ir(e,s,p,.6,1.25,1.85,.12)),o.kind==="pool"&&w<.78&&t()<.6&&Tf(e,o,p-Math.min(1,l*.42),p+Math.min(1,l*.42),2.45,1.15),c&&o.kind==="pool"&&t()<.5)Ef(e,o,p,3.3,Math.min(1.9,l*.8));else if(c){const h=t();if(h<.55){Ln(e,s,p,.9,3.55,4.85);const i=Zi(t)*1.3+.15,m=Zi(t)*1.3+.15;Xi(e,o,p-.58,.46,3.55,4.85,Math.PI-i,1),Xi(e,o,p+.58,.46,3.55,4.85,m,1)}else h<.75?Lf(e,s,p,3.3):h<.85&&(Ln(e,s,p,.9,3.55,4.85),Wo(e,s,p-.46,p-.01,3.56,4.84,.06),Wo(e,s,p+.01,p+.46,3.56,4.84,.06))}d%3===1&&t()<.7&&Ff(e,s,Math.min(a-.3,p+l*.5),2.25,n,o)}a>3&&t()<.75&&Pc(e,s,.25,o.H),a>7&&t()<.5&&Pc(e,s,a-.25,o.H)}function Zi(e){return e()}function Ki(e,o){const t=gn(o);t(e.stucco,-.02,o.len+.02,-.22,0,o.H,o.H+.55),t(e.painted,-.04,o.len+.04,-.25,.04,o.H+.55,o.H+.62)}function _a(e,o,t=1){const s=Math.max(.7,Math.min(2.2,t)),a=(.55+s)*.4,r=o.H-.06,l=(m,f)=>[o.p[0]+o.d[0]*m+o.n[0]*f,o.p[1]+o.d[1]*m+o.n[1]*f],c=l(-.05,.55),d=l(o.len+.05,.55),p=l(o.len+.05,-s),w=l(-.05,-s),h=Math.hypot(.55+s,a);e.roof.quadUV([c[0],r,c[1]],[d[0],r,d[1]],[p[0],r+a,p[1]],[w[0],r+a,w[1]],[0,0],[o.len+.1,0],[o.len+.1,h],[0,h]),e.soffit.quad([d[0],r-.05,d[1]],[c[0],r-.05,c[1]],[w[0],r+a-.05,w[1]],[p[0],r+a-.05,p[1]]),e.soffit.quad([c[0],r-.05,c[1]],[d[0],r-.05,d[1]],[p[0],r+a-.05,p[1]],[w[0],r+a-.05,w[1]]);const i=gn(o);for(let m=.18;m<o.len-.1;m+=.5)i(e.timberDark,m-.04,m+.04,0,.55-.12,r-.13,r-.05);i(e.timberDark,-.05,o.len+.05,.55-.08,.55-.02,r-.12,r-.02),i(e.eaveClay,-.05,o.len+.05,.55-.05,.55+.035,r-.025,r+.06);{const[m,f]=[o.p[0]+o.n[0]*.5800000000000001,o.p[1]+o.n[1]*.5800000000000001];for(let b=.1;b<0;b+=.21){const x=new jo(.036,.04,.05,12,1,!1);x.rotateX(Math.PI/2),x.rotateY(Math.atan2(o.n[0],o.n[1])),x.translate(m+o.d[0]*b-o.n[0]*.028,r+.018,f+o.d[1]*b-o.n[1]*.028),oa.push(x)}}i(e.stucco,-.05,o.len+.05,-s-.14,-s+.02,o.H-.1,r+a),i(e.terra,-.06,o.len+.06,-s-.12,-s+.1,r+a-.02,r+a+.07),i(e.terra,-.06,o.len+.06,-s-.08,-s+.06,r+a+.07,r+a+.12);for(const m of[-.05,o.len+.05]){const f=l(m,.55),b=l(m,-s);e.stucco.quad([f[0],r-.05,f[1]],[b[0],r-.05,b[1]],[b[0],r+a-.03,b[1]],[f[0],r-.03,f[1]]),e.stucco.quad([f[0],r-.03,f[1]],[b[0],r+a-.03,b[1]],[b[0],r-.05,b[1]],[f[0],r-.05,f[1]])}}function vs(e,o,t,n,s,a,r,l){const c=new Qn;c.moveTo(-t,n),c.lineTo(-a,n),c.lineTo(-a,r),c.absarc(0,r,a,Math.PI,0,!0),c.lineTo(a,n),c.lineTo(t,n),c.lineTo(t,s),c.lineTo(-t,s),c.lineTo(-t,n);const d=new Ms(c,{depth:l,bevelEnabled:!1,curveSegments:28}),[p,w]=ot(e,o,0),h=new Xe().makeBasis(new et(e.az,0,-e.ax),new et(0,1,0),new et(e.ax,0,e.az));return h.setPosition(p,0,w),d.applyMatrix4(h),d}function B0(e,o,t,n,s,a,r,l){const[c,d]=ot(o,(t+n)/2,(s+a)/2);e.obox(c,d,o.ax,o.az,n-t,a-s,r,l)}function Vf(e){const o=new I0,t=new no;t.name="architecture";const n=new I0,s={stucco:new I0,painted:new I0,glass:new I0,timber:new I0,timberDark:new I0,ironG:new I0,ironB:new I0,terra:new I0,eaveClay:new I0,roof:new I0,lantern:new I0,ceramic:new I0,rubber:new I0,soffit:new I0,pane:new I0,awning:new I0,shutterG:new I0,coir:new I0,hose:new I0},a=[],r=[],l=[],c=[],d=N0(Ce.origin,Ce.along),p=[];oo=[],oa=[];const w=Gf();for(const Y of T5)w.push([wo(Y)]);w.push([wo(vf)]);const h=qs.filter(Y=>!Y.passage||Y.passage==="Calle Elena covered walkway").map(Y=>[wo(Y.ring),...Y.holes.map(wo)]);let i=[];try{i=ac.difference(ac.union(h[0],...h.slice(1)),...w)}catch(Y){console.warn("pilot: clipping failed",Y),i=h.map(K=>K)}const m=(Y,K)=>{for(const tt of qs)if(be(Y,K,tt.ring)){const nt=gs(tt.id)/4294967296;return tt.floors>=2?5.75+nt*.5:tt.floors===1?3.15+nt*.3:2.6}return 5.9};for(const Y of i){const K=Y[0];if(Math.abs(go(K))<1.5)continue;let tt=0,nt=0;for(const _t of K)tt+=_t[0],nt+=_t[1];tt/=K.length,nt/=K.length;let gt=m(tt,nt);if(!be(tt,nt,K)){const _t=K[0],yt=K[1];gt=m((_t[0]+yt[0])/2+.01,(_t[1]+yt[1])/2+.01)}s.stucco.seed=gs(String(tt.toFixed(1)))%997/997;const J=v0(gs(tt.toFixed(1)+"/"+nt.toFixed(1)))()<.62,pt=Y.map((_t,yt)=>{const kt=_t.slice(0,-1),At=go(kt);return(yt===0?At>0:At<0)?kt:kt.slice().reverse()});for(const _t of pt)for(let yt=0;yt<_t.length;yt++){const kt=_t[yt],At=_t[(yt+1)%_t.length],Xt=At[0]-kt[0],Ft=At[1]-kt[1],a0=Math.hypot(Xt,Ft);if(a0<.05)continue;const s0=[Xt/a0,Ft/a0],Ot=[s0[1],-s0[0]],[o0,x0]=w0(Ze,(kt[0]+At[0])/2,(kt[1]+At[1])/2),b0=o0>-2&&o0<32&&Math.abs(x0)<12?n:s.stucco,U0=ol(kt,At),T0=nf(kt,At,gt),e0=J2(kt,At),u0=gf(kt,At);u0?wf(s,{p:kt,d:s0,n:Ot,len:a0,H:gt},u0,r):U0?jf(s,{p:kt,d:s0,n:Ot,len:a0,H:gt},U0==="loggia"):!T0&&e0!=="traced"&&b0.quad([At[0],-.02,At[1]],[kt[0],-.02,kt[1]],[kt[0],gt,kt[1]],[At[0],gt,At[1]],0,-.02);const m0=(kt[0]+At[0])/2+Ot[0]*.5,f0=(kt[1]+At[1])/2+Ot[1]*.5;if(E5(m0,f0))continue;let l0="back";for(const Ut of Yo)is(Ut,m0,f0).d<Ut.front+.6&&(l0="lane");m0>K0.x0&&m0<K0.x1&&f0>K0.z0&&f0<K0.z1&&(l0="pool");{const Ut=f0>68?xc:wc,Jt=Ut[0]-m0,D0=Ut[1]-f0,pe=Math.hypot(Jt,D0);l0==="back"&&pe<30&&(Jt*Ot[0]+D0*Ot[1])/pe>.55&&a0>2.5&&(l0="pool")}const _0=So(xo[0],m0,f0,.6)||So(xo[1],m0,f0,.8)||So(xo[3],m0,f0,.8);_0&&(l0="back");const lt=h5(m0,f0)||T0||e0==="traced"?Ho([...Object.values(s).map(Ut=>Ut.idx),oo,oa,r]):void 0,Et={p:kt,q:At,d:s0,n:Ot,len:a0,H:gt,kind:l0};let Bt=.2;{const Ut=(kt[0]+At[0])/2,Jt=(kt[1]+At[1])/2;for(;Bt<8&&be(Ut-Ot[0]*Bt,Jt-Ot[1]*Bt,K);)Bt+=.2}if(l0==="back"&&!_0&&_t===pt[0]&&a0>2.4){const Ut=(kt[0]+At[0])/2+Ot[0]*1.6,Jt=(kt[1]+At[1])/2+Ot[1]*1.6;let pe=Ut>Ra.x0-12&&Ut<Ra.x1+12&&Jt>Ra.z0-12&&Jt<Ra.z1+12&&!Yi(i,Ut,Jt);for(const ke of xo)So(ke,Ut,Jt,.6)&&(pe=!1);pe&&Wf(s,Et,v0(gs("b"+kt[0].toFixed(2)+","+kt[1].toFixed(2))))}if(l0==="lane"||l0==="pool"){const Ut=v0(gs(kt[0].toFixed(2)+","+kt[1].toFixed(2))),Jt=u0?Ho([...Object.values(s).map(D0=>D0.idx),oo,r]):void 0;Bf(s,Et,Ut,r),Jt==null||Jt(),Ut()<.35&&a0>2&&l.push({p:kt,q:At,n:Ot,top:Math.min(gt,3.2),hidden:!!u0})}yt<0||_t!==pt[0]||(e0?Ki(s,Et):J||l0==="lane"||l0==="pool"?a0>.8&&_a(s,Et,Bt/2-.05):U0==="loggia"?Rf(s,Et):a0>.3&&Ki(s,Et)),lt==null||lt()}if(J&&Math.abs(go(K))>28&&be(tt,nt,K)){const _t=v0(gs("ch"+tt.toFixed(1))),yt=tt+(_t()-.5)*1.5,kt=nt+(_t()-.5)*1.5;be(yt,kt,K)&&Cf(s,yt,kt,gt-.1,1.7+_t()*.5)}try{s.painted.horizontal(pt[0],gt,!0,void 0,pt.slice(1))}catch{}}const f=z0,b=6.15,x=Ro;s.painted.horizontal(Me(f,0,x,-C0-.26,C0+.26),Cn,!1),B0(s.stucco,f,0,x,-C0-.3,C0+.3,Cn,b);const{risers:g,rampLength:v,rampAcross:k}=co.level,z=(Y,K,tt,nt)=>{const gt=Me(f,Y,K,tt,nt);for(let J=0;J<4;J++){const[pt,_t]=gt[J],[yt,kt]=gt[(J+1)%4];s.terra.quad([pt,0,_t],[pt,M0,_t],[yt,M0,kt],[yt,0,kt])}s.terra.horizontal(gt,0,!1)};z(g[2]+.04,x,-C0,k[0]),z(co.level.rampLength,x,k[0],C0),z(Ee.a0,Ee.a1,-Ee.hw,Ee.hw);const M=M0/g.length;for(let Y=0;Y<2;Y++){const K=g[Y];B0(s.painted,f,K,g[Y+1],-C0,k[0],0,(Y+1)*M-.03),B0(s.terra,f,K+.04,g[Y+1],-C0,k[0],(Y+1)*M-.03,(Y+1)*M),B0(s.painted,f,K,K+.04,-C0,k[0],(Y+1)*M-.03,(Y+1)*M+.004)}B0(s.painted,f,g[2],g[2]+.04,-C0,k[0],0,M0+.004);{const Y=k[0],K=C0,tt=ot(f,0,Y),nt=ot(f,0,K),gt=ot(f,v,Y),J=ot(f,v,K);s.rubber.quad([tt[0],.005,tt[1]],[nt[0],.005,nt[1]],[J[0],M0,J[1]],[gt[0],M0,gt[1]]),s.painted.quad([tt[0],0,tt[1]],[gt[0],0,gt[1]],[gt[0],M0,gt[1]],[tt[0],.005,tt[1]])}const u=[];u.push(vs(f,-.3,C0+.3,0,b,C0-.05,1.72,.3)),u.push(vs(f,x-.3,C0+.3,M0-.01,b,1.15,M0+1.42,.32));for(const[Y,K]of[[x-.36,x-.3],[x+.02,x+.08]])for(const tt of[-1,1]){const nt=tt<0?-C0:1.15,gt=tt<0?-1.15:C0;B0(s.painted,f,Y,K,nt,gt,M0+1.37,M0+1.45),s.painted.horizontal(Me(f,Y,K,nt,gt),M0+1.37,!1)}for(const Y of[-1,1])B0(s.painted,f,x-.36,x+.08,Y*1.15-.04,Y*1.15+.04,M0+1.37,M0+1.45);for(const Y of[-1,1])B0(s.painted,f,-.36,-.28,Y*(C0-.05),Y*(C0+.3),1.67,1.75);const y=Ee;B0(s.stucco,f,y.a0,y.a1+.3,-y.hw-.3,-y.hw,0,3.4);const S=(Y,K,tt,nt,gt,J,pt)=>{const _t=gt>0?Math.min(tt,y.a1-.205):tt;B0(Y,f,K,_t,y.hw-gt,y.hw-nt,J,pt),J>0&&Y.horizontal(Me(f,K,_t,y.hw-gt,y.hw-nt),J,!1)},P=.165;S(s.stucco,y.a0,y.a1+.3,-.3,-P,0,3.4);let T=y.a0;for(const[Y,K,tt,nt]of[[10.55,.38,2.48,.18],[11.78,.3,2.33,.13]]){const gt=Y-K,J=Y+K;S(s.stucco,T,gt,-P,0,0,3.4),S(s.terra,gt,J,-P,0,0,M0+.04);const pt=new Qn;pt.moveTo(-K,tt),pt.quadraticCurveTo(0,tt+2*nt,K,tt),pt.lineTo(K,3.4),pt.lineTo(-K,3.4),pt.closePath();const _t=new Ms(pt,{depth:P,bevelEnabled:!1,curveSegments:16}),[yt,kt]=ot(f,Y,y.hw);_t.applyMatrix4(new Xe().makeBasis(new et(f.ax,0,f.az),new et(0,1,0),new et(f.cx,0,f.cz)).setPosition(yt,0,kt)),u.push(_t);for(let At=0;At<8;At++){const Xt=1.38+.084*At;S(s.ceramic,Y-.04,Y+.04,-P,-P+.012,Xt,Xt+.081)}T=J}S(s.painted,11.4,12.16,0,.07,2.52,2.63),S(s.painted,11.36,12.17,0,.1,2.63,2.68),S(s.stucco,T,12.33,-P,0,0,3.4),S(s.stucco,12.71,y.a1+.3,-P,0,0,3.4),S(s.stucco,12.33,12.71,-P,0,0,.82),S(s.stucco,12.33,12.71,-P,0,2.46,3.4),S(s.timberDark,12.33,12.71,-P,-.12,.82,2.46),ir(s,S,12.52,.38,.85,2.43,.095,!0);const E=Ta.opening/2+Ta.pierWidth/2,_=.075,I=E-Ta.pierWidth/2,G=(I+_)/2,q=M0+2,R=q-M0-.06,D=R/2,j=y.a1;for(const Y of[-E,0,E]){const K=Y===0?_:Ta.pierWidth/2;B0(s.painted,f,j-.13,j+.13,Y-K,Y+K,M0,q),B0(s.painted,f,j-.17,j+.17,Y-K-.04,Y+K+.04,q-.055,q)}const W=(Y,K,tt,nt,gt,J)=>{const pt=_t=>{const yt=Math.abs(_t),kt=yt<nt?yt/nt:1+(yt-nt)/(tt-nt);return gt+J*(.74-.26*Math.cos(kt*Math.PI))};for(const _t of[!1,!0]){const yt=new Qn,kt=_t?.36:.28;yt.moveTo(-tt,_t?pt(-tt)-.044:gt);for(let a0=1;a0<=24;a0++){const s0=tt*(a0/12-1);yt.lineTo(s0,_t?pt(s0)-.044:gt)}for(let a0=24;a0>=0;a0--){const s0=tt*(a0/12-1);yt.lineTo(s0,pt(s0)-(_t?0:.044))}yt.closePath();const At=new Ms(yt,{depth:kt,bevelEnabled:!1}),[Xt,Ft]=ot(f,Y-kt/2,K);At.applyMatrix4(new Xe().makeBasis(new et(-f.cx,0,-f.cz),new et(0,1,0),new et(f.ax,0,f.az)).setPosition(Xt,0,Ft)),u.push(At)}};W(j,0,y.hw,G,q,.16);for(const Y of[-1,1]){const K=Y*G,tt=(I-_)/2,nt=K-.0425,gt=K+.0425,J=q+.014;B0(s.ironB,f,j-.151,j-.138,nt,gt,J,J+.08),s.ironB.horizontal(Me(f,j-.151,j-.138,nt,gt),J,!1);const pt=(kt,At,Xt,Ft)=>B0(s.ironB,f,j-At,j+At,K+kt-At,K+kt+At,M0+Xt,M0+Ft);for(const kt of[-1,1]){pt(kt*(tt-.02),.019,.05,R);const At=kt*(tt-.02)*.63;pt(At,.011,.05,D-.042),pt(At,.011,D+.042,R);const[Xt,Ft]=ot(f,j,K+At),a0=new Is(.045,.01,6,16);a0.rotateY(Math.atan2(-f.cz,f.cx)).translate(Xt,M0+D,Ft),oo.push(a0),pt(kt*(tt-.02)*.31,.009,.05,R);for(const s0 of[-1,1]){const Ot=[[0,0],[.074,.042],[.107,.121],[.081,.153],[.055,.13],[.07,.106],[.089,.12]].map(([o0,x0])=>{const[b0,U0]=ot(f,j,K+kt*o0);return new et(b0,M0+D+s0*x0,U0)});oo.push(new o1(new ba(Ot),14,.007,5,!1))}}pt(0,.01,.05,R);const _t=K+Y*(tt-.02),yt=K-Y*(tt-.055);B0(s.ironB,f,j-.041,j+.029,yt-.05,yt+.05,M0+D-.15,M0+D+.025);for(const kt of[.17,R-.405]){B0(s.ironB,f,j-.031,j+.031,_t-.049,_t+.049,M0+kt,M0+kt+.045);const[At,Xt]=ot(f,j-.028,_t);oo.push(on([[0,0],[.014,0],[.014,.081],[.017,.085],[0,.095]],At,M0+kt-.02,Xt,10))}for(const kt of[.05,R-.045])B0(s.ironB,f,j-.034,j+.034,K-tt,K+tt,M0+kt,M0+kt+.045)}const C=Je,B=M0+2.25;for(const Y of[-1,1]){const K=(gt,J,pt,_t,yt,kt,At)=>B0(gt,f,J,pt,Y>0?_t:-yt,Y>0?yt:-_t,kt,At);K(s.stucco,C.a0,C.a1+.3,C.hw,C.hw+.3,0,B),K(s.painted,C.a0,C.a1+.3,C.hw-.04,C.hw+.34,B,B+.07),K(s.painted,C.a0+.3,C.a1-.3,C.path,C.path+.1,M0,M0+.16);const tt=ot(f,Y>0?C.a0+.4:C.a1-.4,Y*C.hw),nt=ot(f,Y>0?C.a1-.4:C.a0+.4,Y*C.hw);l.push({p:tt,q:nt,n:[-f.cx*Y,-f.cz*Y],top:B+.05});for(let gt=C.a0+.6;gt<C.a1-.4;gt+=.6){const[J,pt]=ot(f,gt,Y*(C.path+C.hw)/2+Y*.05);c.push({x:J,z:pt,nx:f.cx*Y,nz:f.cz*Y,width:C.hw-C.path-.12,lane:"garden",s:gt})}}for(const Y of[-1,1]){const K=(gt,J,pt,_t,yt,kt,At)=>B0(gt,f,J,pt,Y>0?_t:-yt,Y>0?yt:-_t,kt,At);K(s.stucco,y.a0,y.a1+.3,y.hw,y.hw+.3,3.4,6.14),K(s.painted,y.a0,y.a1+.32,y.hw-.025,y.hw+.32,6.14,6.22),K(s.stucco,y.a1+.1,y.a1+.3,y.hw+.3,C.hw,0,6.14),K(s.painted,y.a1+.08,y.a1+.32,y.hw+.32,C.hw,6.14,6.22),K(s.stucco,C.a0,C.a1+.3,C.hw,C.hw+.3,B+.07,6.14),K(s.painted,C.a0,C.a1+.3,C.hw-.025,C.hw+.32,6.14,6.22);const tt=y.a1-(Y>0?.98:1.38),nt=Y>0?3.63:3.82;K(s.timberDark,tt-.44,tt+.44,y.hw-.055,y.hw,nt,5.25);for(let gt=0;gt<2;gt++){const J=tt-.395+.405*gt;K(s.shutterG,J,J+.385,y.hw-.071,y.hw-.055,nt+.04,5.21)}K(s.terra,tt-.5,tt+.5,y.hw-.2,y.hw,nt-.065,nt),s.painted.horizontal(Me(f,tt-.5,tt+.5,Y*y.hw,Y*(y.hw-.2)),nt-.065,!1);for(let gt=-4;gt<=4;gt++)K(s.ironB,tt+gt*.11-.009,tt+gt*.11+.009,y.hw-.168,y.hw-.15,nt,nt+.88);K(s.ironB,tt-.46,tt+.46,y.hw-.18,y.hw-.14,nt+.88,nt+.915);for(const gt of[tt-.46,tt+.44])K(s.ironB,gt,gt+.02,y.hw-.14,y.hw,nt+.88,nt+.915)}{const tt=(nt,gt,J,pt,_t,yt)=>B0(nt,f,27.85-pt,27.85+pt,-.52+gt,-.52+J,_t,yt);for(const nt of[-1,1]){const gt=nt*.575;tt(s.painted,Math.min(.99*nt,1.54*nt),Math.max(.99*nt,1.54*nt),.14,0,2.56);for(let J=-3;J<=3;J++){const pt=gt+J*.135;tt(s.ironB,pt-.013,pt+.013,.017,.04,2.3)}for(const J of[.04,2.26])tt(s.ironB,gt-.415,gt+.415,.021,J,J+.04);if(nt<0)for(let J=0;J<6;J++){const pt=gt-.405+J*.135;B0(s.timber,f,27.85+.028,27.85+.075,-.52+pt,-.52+pt+.133,0,2.3)}}tt(s.painted,-.16,.16,.14,0,2.3),tt(s.painted,-.99,.99,.14,2.3,2.56),W(27.85,-.52,1.27,.575,2.56,.16),B0(s.painted,f,27.85-1.56,27.85-1.43,-.52+.14,-.52+1.01,0,1.34),B0(s.stucco,f,27.85-1.56,27.85-.14,-.52+1.01,-.52+1.14,0,1.34)}const O=qs.find(Y=>Y.id==="6265201UF1366N_part2");if(O){const[Y,K]=[...O.ring].sort((s0,Ot)=>w0(f,...s0)[0]-w0(f,...Ot)[0]).slice(0,2).sort((s0,Ot)=>w0(f,...s0)[1]-w0(f,...Ot)[1]),tt=K[0]-Y[0],nt=K[1]-Y[1],gt=Math.hypot(tt,nt),J=gt/2,pt=N0([(Y[0]+K[0])/2,(Y[1]+K[1])/2],[nt,-tt]),_t=(s0,Ot,o0,x0,b0,U0,T0)=>B0(s0,pt,Ot,o0,x0,b0,U0,T0),yt=2.17,kt=1.08,At=4.22,Xt=5.7,Ft=6.06,a0=2.2;u.push(vs(pt,0,J,0,At,kt,yt,.32)),_t(s.stucco,.32,a0,-J,J,yt+kt,Ft),s.soffit.horizontal(Me(pt,.32,a0,-kt,kt),yt+kt,!1),_t(s.painted,0,.32,-J,J,Xt,Ft),_t(s.painted,-.035,.32,-.083,.083,At,Xt),_t(s.painted,-.055,0,-J,J,Xt,Xt+.07),_t(s.painted,-.052,0,-J,J,At-.1,At),_t(s.ironB,-.065,0,-.054,.054,3.55,3.92),_t(s.ironB,-.265,-.065,-.02,.02,3.83,3.87),_t(s.pane,-.342,-.158,-.092,.092,3.51,3.83),_t(s.ironB,-.38,-.12,-.13,.13,3.83,3.89),_t(s.ironB,-.35,-.15,-.1,.1,3.46,3.51);for(const s0 of[-.092,.092])_t(s.ironB,-.353,-.329,s0-.012,s0+.012,3.51,3.83);for(const s0 of[-1,1]){const Ot=(o0,x0,b0,U0,T0,e0,u0)=>_t(o0,x0,b0,s0>0?U0:-T0,s0>0?T0:-U0,e0,u0);Ot(s.stucco,.32,a0,kt,J,0,yt+kt),Ot(s.painted,0,.32,J-.16,J,At,Xt),Ot(s.timberDark,.12,.32,.083,J-.16,At,Xt);for(let o0=0;o0<3;o0++){const x0=(J-.3)/3,b0=.12+o0*x0;if(o0===2){Ot(s.timberDark,.065,.12,b0,b0+x0-.035,At+.06,Xt-.065);for(let U0=0;U0<18;U0++){const T0=At+.092+.074*U0;Ot(s.timber,.043,.065,b0+.023,b0+x0-.058,T0,T0+.042)}}else Ot(s.glass,.1,.12,b0,b0+x0-.035,At+.06,Xt-.065);o0<2&&Ot(s.timberDark,.085,.1,b0,b0+x0-.035,At+.67,At+.703)}}for(const s0 of[-1,1]){const Ot=s0<0?-J+.16:.083,o0=s0<0?-.083:J-.16;_t(s.painted,-.075,.12,Ot,o0,At,At+.045),s.painted.horizontal(Me(pt,-.075,0,Ot,o0),At,!1)}for(let s0=0;s0<16;s0++){const[Ot,o0]=ot(pt,-.589,(s0-7.5)*gt/16),x0=new Is(.074,.012,5,9,Math.PI);x0.rotateY(Math.atan2(-pt.cz,pt.cx)).translate(Ot,Ft-.081,o0),oa.push(x0)}_a(s,{p:K,d:[-pt.cx,-pt.cz],n:[-pt.ax,-pt.az],len:gt,H:Ft},1.7)}B0(s.painted,f,C.a1-.032,C.a1+.232,-1.7,C.hw,B,B+.055),z(C.a0,C.a1+.3,-1.7,C.hw),B0(s.painted,f,C.a1,C.a1+.2,-1.7,C.hw,M0,B),l.push({p:ot(f,y.a0+.2,y.hw),q:ot(f,y.a1-.2,y.hw),n:[-f.cx,-f.cz],top:3.4}),l.push({p:ot(f,y.a1-.2,-y.hw),q:ot(f,y.a0+.2,-y.hw),n:[f.cx,f.cz],top:3.4});const F=[],V=[],U=new I0,$=new I0,H=(Y,K,tt,nt)=>{const[gt,J]=ot(f,Y,K),pt=new et(-Math.sign(K)*f.cx,0,-Math.sign(K)*f.cz),_t=new as().setFromUnitVectors(new et(0,1,0),pt),yt=on([[.032,0],[.032,.004],[.026,.007],[.012,.01],[.011,.03]],0,0,0,16);F.push(yt.applyQuaternion(_t).translate(gt,M0+tt,J)),F.push(new Ha(nt,14,10).translate(gt+.045*pt.x,M0+tt,J+.045*pt.z))};for(const{side:Y,along:K,width:tt,height:nt,bays:gt}of ka){const J=(Ft,a0,s0,Ot,o0,x0,b0)=>B0(Ft,f,a0,s0,Y*C0-Math.max(Y*Ot,Y*o0),Y*C0-Math.min(Y*Ot,Y*o0),M0+x0,M0+b0),pt=K-tt/2,_t=K+tt/2,yt=6.55,kt=Ns/2,At=gt[0]-kt,Xt=gt[1]+kt;for(const[Ft,a0]of[[0,At],[gt[0]+kt,pt-.1],[_t+.1,gt[1]-kt],[Xt,yt-.44],[yt+.44,x]])J(s.painted,Ft,a0,-i1-.06,0,-M0,2.65);J(U,At,Xt,-.025,.016,-.04,fn),J(s.painted,pt-.1,_t+.1,-.3,0,nt+.08,2.65),s.painted.horizontal(Me(f,pt-.1,_t+.1,Y*C0,Y*(C0+.27)),M0+nt+.08,!1),J(s.terra,pt-.1,_t+.1,-.26,-.025,0,fn);for(const Ft of gt){const a0=Ft-kt,s0=Ft+kt,Ot=i1,o0=fn;J(s.terra,a0,s0,-Ot-.04,-.025,0,o0);const x0=new Qn;x0.moveTo(-kt,2.1),x0.quadraticCurveTo(0,2.32,kt,2.1),x0.lineTo(kt,2.65),x0.lineTo(-kt,2.65),x0.closePath();const b0=new Ms(x0,{depth:Ot+.05,bevelEnabled:!1,curveSegments:18}),[U0,T0]=ot(f,Ft,Y*C0+Math.min(Y,0)*(Ot+.05));b0.applyMatrix4(new Xe().makeBasis(new et(f.ax,0,f.az),new et(0,1,0),new et(f.cx,0,f.cz)).setPosition(U0,M0,T0));const e0=new V0(b0,e.painted);e0.castShadow=e0.receiveShadow=!0,t.add(e0);const u0=Y>0&&Ft===gt[1],m0=u0?s.timberDark:s.timber,f0=(l0,_0,W0,lt,Et,Bt,Ut)=>J(l0,Ft+_0,Ft+W0,lt-Ot,Et-Ot,o0+Bt,o0+Ut);f0(s.timberDark,-kt,kt,-.07,-.015,0,2.14),f0(s.timberDark,-.415,.415,-.016,.008,.015,1.99);for(const l0 of[-1,1])f0(s.timberDark,l0*.438-.023,l0*.438+.023,-.016,.036,0,2.045),f0(m0,l0*.373-.036,l0*.373+.036,.007,.026,.02,1.98);for(const l0 of[.02,.82,1.9])f0(m0,-.34,.34,.007,.026,l0,l0+.08);for(let l0=0;l0<6;l0++){const _0=-.33+l0*.11,W0=m0.seed;for(const[lt,Et]of[[.1,.82],[.9,1.9]])u0&&(m0.seed=-(Et-lt)),f0(m0,_0,_0+.106,.008,.017,lt,Et);m0.seed=W0}f0(s.glass,-.117,.117,.017,.02,1.23,1.49);for(const l0 of[-.11,0,.11]){const[_0,W0]=ot(f,Ft+l0,Y*(C0+Ot-.034));V.push(new jo(.011,.011,.36,10).translate(_0,M0+o0+1.36,W0));for(const Ut of[1.19,1.53]){const[Jt,D0]=ot(f,Ft+l0,Y*(C0+Ot-.023));oo.push(new Ha(.017,10,6).translate(Jt,M0+o0+Ut,D0))}const[lt,Et]=ot(f,Ft,Y*(C0+Ot-.051)),Bt=new as().setFromUnitVectors(new et(0,1,0),new et(f.ax,0,f.az));V.push(new jo(.01,.01,.36,10).applyQuaternion(Bt).translate(lt,M0+o0+1.36+l0,Et))}if(H(Ft-.32,Y*(C0+Ot-.025),o0+.86,.03),u0)J(s.terra,Ft-.307,Ft+.307,-.82,-.203,o0,o0+.004);else{J(s.painted,Ft-.37,Ft+.37,-.82,-.14,o0,o0+.004);const l0=(_0,W0)=>{const lt=Y*(C0+W0);$.horizontal(Me(f,_0-.035,_0+.035,lt-.035,lt+.035),M0+o0+.006,!0,(Et,Bt)=>{const[Ut,Jt]=w0(f,Et,Bt);return[.5-Y*(Ut-_0)/.07,.5+Y*(Jt-lt)/.07]})};for(let _0=0;_0<10;_0++)l0(Ft+(_0-4.5)*.073,.18);for(const _0 of[-1,1])for(let W0=1;W0<=8;W0++)l0(Ft+_0*.3285,.18+W0*.073)}J(s.coir,Ft-.29,Ft+.29,-.81,-.22,o0+.004,o0+.019),J(s.painted,a0,a0+.022,-.46,-.38,1.16,1.25)}J(s.timberDark,pt-.1,_t+.1,-.25,-.19,fn,nt+.08);for(const Ft of[pt-.1,_t])J(s.timberDark,Ft,Ft+.1,-.19,-.135,fn,nt),J(s.timber,Ft+.016,Ft+.084,-.135,-.128,fn,nt);J(s.timberDark,pt-.1,_t+.1,-.19,-.135,nt,nt+.08),J(s.timber,pt-.084,_t+.084,-.135,-.128,nt,nt+.064);for(const Ft of[pt,K]){const a0=Ft+tt/2;J(s.timberDark,Ft+.004,a0-.004,-.19,-.16,fn+.004,nt);for(const[s0,Ot]of[[.12,.79],[.9,nt-.1]]){const o0=(b0,U0)=>{const T0=Ft+.06+b0,e0=a0-.06-b0,u0=s0+b0,m0=Ot-b0,f0=(_0,W0)=>{const[lt,Et]=ot(f,_0,Y*(C0+U0));return[lt,M0+W0,Et]},l0=[f0(T0,u0),f0(e0,u0),f0(e0,m0),f0(T0,m0)];return Y===1?l0.reverse():l0};let x0=o0(0,.16);for(const[b0,U0]of[[.011,.137],[.019,.137],[.028,.125],[.037,.125],[.052,.153]]){const T0=o0(b0,U0);for(let e0=0;e0<4;++e0){const u0=(e0+1)%4;(b0===.028||b0===.037?s.timber:s.timberDark).quad(x0[e0],x0[u0],T0[u0],T0[e0])}x0=T0}s.timber.quad(x0[0],x0[1],x0[2],x0[3],Ft,s0)}}for(const Ft of[-.042,.042])for(const a0 of[.24,.85,1.81]){const[s0,Ot]=ot(f,K+Ft,Y*(C0+.154));F.push(on([[0,0],[.011,.004],[.009,.01],[.009,.049],[.011,.055],[0,.059]],s0,M0+a0-.03,Ot,10))}H(K+Y*(tt/2-.042),Y*(C0+.16),.85,.021),J(s.painted,yt-.44,yt+.44,-.3,0,0,.97),J(s.painted,yt-.44,yt+.44,-.3,0,2.08,2.65),s.painted.horizontal(Me(f,yt-.44,yt+.44,Y*C0,Y*(C0+.17)),M0+2.08,!1),J(s.terra,yt-.46,yt+.46,-.25,.065,.96,1),s.terra.horizontal(Me(f,yt-.46,yt+.46,Y*C0,Y*(C0-.065)),M0+.96,!1),J(s.timberDark,yt-.44,yt+.44,-.25,-.17,1,2.08),Wo(s,J,yt-.44,yt,1,2.08,-.16,s.timberDark),Wo(s,J,yt,yt+.44,1,2.08,-.16,s.timberDark),J(s.ironB,5.6,5.88,.001,.004,.196,.426);for(const Ft of[5.575,5.876])J(s.painted,Ft,Ft+.029,0,.019,.17,.45);for(const Ft of[.17,.422])J(s.painted,5.604,5.876,0,.019,Ft,Ft+.028);for(let Ft=0;Ft<10;Ft++){const a0=.198+.0224*Ft;J(s.painted,5.604,5.876,.004,.014,a0,a0+.019)}}const at=new V0(Es(V),e.ironGreen);at.name="elena-door-grilles",at.castShadow=at.receiveShadow=!0,t.add(at);const rt=new V0(Es(F),e.brass);rt.name="elena-brass-knobs",t.add(rt);const wt=co.signs[0],[Tt,Rt]=ot(f,Math.min(wt.along,v-wt.width/2-.05),C0);p.push({x:Tt,z:Rt,y:M0+wt.up,nx:-f.cx,nz:-f.cz,text:wt.text.join(" "),w:wt.width});const t0=co.hatch;B0(s.painted,f,t0.along-t0.width/2,t0.along+t0.width/2,C0-.025,C0,t0.up-t0.height/2,t0.up+t0.height/2);const mt=new I0;oc(s,f,co.lantern.along,Cn,mt);const[n0,h0]=ot(f,co.lantern.along,0),jt=new V0(on([[0,0],[.018,.006],[.03,.021],[.031,.038],[.016,.067],[.014,.082]],n0,Cn-.386,h0,16),e.ceramicWhite);jt.name="elena-unlit-globe",t.add(jt);{const Y=ot(f,-.3,C0+.3),K=ot(f,-.3,-C0-.3),tt=K[0]-Y[0],nt=K[1]-Y[1],gt=Math.hypot(tt,nt),J=[tt/gt,nt/gt];_a(s,{p:Y,d:J,n:[J[1],-J[0]],len:gt,H:b})}{const Y=io.gateway,K=Y.opening[1],tt=Y.thickness/2,nt=new Qn;nt.moveTo(-K-.16,0),nt.lineTo(-K,0),nt.lineTo(-K,Y.archSpring),nt.absellipse(0,Y.archSpring,K,Y.archCrown-Y.archSpring,Math.PI,0,!0,0),nt.lineTo(K,0),nt.lineTo(K+.16,0),nt.lineTo(K+.16,Y.top-.13),nt.quadraticCurveTo(0,Y.top+.13,-K-.16,Y.top-.13);const gt=new Ms(nt,{depth:Y.thickness,bevelEnabled:!1,curveSegments:24});gt.rotateY(Math.atan2(Ne.ax,Ne.az));const[J,pt]=ot(Ne,-tt,0);gt.translate(J,0,pt),u.push(gt);const _t=new Qn,yt=Y.top-.13;_t.moveTo(-.98,yt-.02),_t.quadraticCurveTo(0,yt+.27,.98,yt-.02),_t.lineTo(.98,yt+.065),_t.quadraticCurveTo(0,yt+.355,-.98,yt+.065);const kt=new Ms(_t,{depth:.42,bevelEnabled:!1,curveSegments:24}),[At,Xt]=ot(Ne,-.21,0);kt.rotateY(Math.atan2(Ne.ax,Ne.az)).translate(At,0,Xt),u.push(kt);for(const[e0,u0,m0]of[[-1.75,.28,.38],[-2.15,.28,.38],[-2.9,-.55,.32]]){const f0=m0/2;B0(s.ironB,Ne,e0-f0,e0+f0,u0-f0,u0+f0,0,.004),B0(s.rubber,Ne,e0-f0+.011,e0+f0-.011,u0-f0+.011,u0+f0-.011,.004,.007),B0(s.ironB,Ne,e0-.016,e0+.016,u0-.04,u0+.04,.007,.009)}for(const e0 of Y.points){const u0=w0(Ne,e0[0],e0[1])[1],m0=Math.sign(u0),f0=(Jt,D0,pe,ke,ee,j0,Y0)=>B0(Jt,Ne,D0,pe,Math.min(ke*m0,ee*m0),Math.max(ke*m0,ee*m0),j0,Y0);f0(s.stucco,-tt,tt,K+.15,Math.abs(u0),0,Y.height),f0(s.painted,-tt-.025,tt+.025,K+.14,Math.abs(u0),1.99,2.06);for(let Jt=0;Jt<=8;Jt++){const D0=-.9+.091*Jt,pe=Jt===0||Jt===8?.018:.009;f0(s.ironG,D0-pe,D0+pe,K-.044,K-.016,.045,1.99)}for(const Jt of[.045,.26,1.01,1.78,1.96])f0(s.ironG,-.92,-.15,K-.05,K,Jt,Jt+.032);for(const Jt of[.23,1.54])f0(s.ironB,-.22,-.1,K-.06,K+.04,Jt,Jt+.07);const l0=m0>0?1.36:1.15;f0(s.painted,.13,8.75,l0,l0+.18,0,m0>0?2.78:1.88),f0(s.painted,.13,8.75,l0-.025,l0+.205,1.87,1.94);const _0=m0>0?2.55:1.02,W0=m0>0?1.62:1.07;f0(s.timberDark,_0,_0+W0,l0-.03,l0,.62,2.02);for(let Jt=0;Jt<28;Jt++)f0(s.timber,_0,_0+W0,l0-.045,l0-.03,.63+Jt*.049,.67+Jt*.049);f0(s.painted,_0-.065,_0+W0+.065,l0-.22,l0,.51,.6),f0(s.terra,_0-.08,_0+W0+.08,l0-.24,l0,.6,.635);for(let Jt=0;Jt<=12;Jt++){const D0=_0+W0*Jt/12;f0(s.ironG,D0-.011,D0+.011,l0-.212,l0-.19,.63,2.07)}for(const Jt of[.7,1.46,2.04]){f0(s.ironG,_0,_0+W0,l0-.22,l0-.18,Jt,Jt+.028);for(const D0 of[_0,_0+W0])f0(s.ironG,D0-.012,D0+.012,l0-.2,l0,Jt,Jt+.028)}for(const Jt of[1.3,2.2,4.7,5.6,6.5,7.4])f0(s.painted,Jt-.4,Jt+.4,.79,l0,0,.31),f0(s.coir,Jt-.36,Jt+.36,.84,l0-.05,.31,.32);const[lt,Et]=ot(Ne,.16,m0*1.01),[Bt,Ut]=ot(Ne,.16,m0*2.38);l.push({p:[lt,Et],q:[Bt,Ut],n:[-Ne.ax,-Ne.az],top:2.42,base:1.65})}const Ft=U1.walls.find(e0=>e0.id==="elena-north-corner-patio-wall");for(let e0=0;e0<2;e0++){const u0=Ft.points[e0],m0=Ft.points[e0+1],f0=Math.hypot(m0[0]-u0[0],m0[1]-u0[1]),l0=[(m0[0]-u0[0])/f0,(m0[1]-u0[1])/f0],_0=[l0[1],-l0[0]],W0={p:u0,d:l0,n:_0,H:Ft.height},lt=gn(W0);lt(s.stucco,e0===1?.012:-.12,f0,-Ft.thickness,0,0,Ft.height),lt(s.painted,-.14,f0+.14,-Ft.thickness-.03,.04,Ft.height,Ft.height+.065);const Et=(Bt,Ut=0)=>[u0[0]+Bt*l0[0]+Ut*_0[0],u0[1]+Bt*l0[1]+Ut*_0[1]];if(e0)Nf(s,W0,t,e,r,R1.lamp.out+Ft.thickness/2);else{const{centre:Bt,y:Ut,tileW:Jt,words:D0,gap:pe}=R1.sign,[ke,ee]=Et(Bt-.04);p.push({x:ke,z:ee,y:Ut,nx:_0[0],nz:_0[1],text:D0.join(" "),w:D0.join("").length*Jt+2*pe});const j0=Ft.doors[0],Y0=Math.hypot(j0.at[0]-u0[0],j0.at[1]-u0[1]);for(let de=0;de<10;de++){const ze=Y0+j0.width*(de/10-.5);lt(s.timberDark,ze,ze+j0.width/10-.003,0,.046,0,j0.height)}lt(s.ironB,Y0-.07,Y0-.035,.04,.1,1.07,1.14)}for(const Bt of R1.climbers.filter(Ut=>Ut.segment===e0))l.push({p:Et(Bt.from),q:Et(Bt.to),n:_0,top:Bt.base+Bt.height-.17,base:Bt.base,stemAt:e0===0?.36:void 0})}const a0=Ce.doorWidth/2;B0(s.painted,d,-2.5/2,Ce.wallWidth/2,-.09,.09,0,Ce.wallHeight+Ce.rise);const s0=s.painted.seed,Ot=s.terra.seed;s.painted.seed=s.terra.seed=-1;for(const e0 of Ce.steps){B0(s.painted,d,-e0.width/2,e0.width/2,e0.front,e0.back,0,e0.top-.02),B0(s.painted,d,-e0.width/2+.001,e0.width/2-.001,e0.front+.002,e0.back-.001,e0.top-.02,e0.top-.003);for(let u0=0;u0<6;u0++){const m0=e0.width*(u0/6-.5);B0(s.terra,d,m0,m0+e0.width/6-.004,e0.front,e0.back-.004,e0.top-.02,e0.top)}}s.painted.seed=s0,s.terra.seed=Ot;{const{height:e0,ring:u0}=Ce.bed,[m0,f0]=Ce.steps,[l0,_0]=w0(d,u0[0][0],u0[0][1]),[W0,lt]=w0(d,...ot($0,0,.92)),Et=f0.width/2,Bt=m0.width/2+.14,Ut=-.18/2,Jt=(j0,Y0)=>ot(d,j0,Y0),D0=[Jt(Et,Ut),Jt(Et,f0.back),Jt(Et,m0.back),Jt(Bt-.003,m0.back),Jt(Bt-.003,lt-.003),Jt(W0,lt-.003),Jt(W0,Ut)],pe=(j0,Y0,de)=>s.painted.quad([Y0[0],de,Y0[1]],[j0[0],de,j0[1]],[j0[0],e0,j0[1]],[Y0[0],e0,Y0[1]]);pe(D0[1],D0[2],f0.top-.02);for(let j0=2;j0<D0.length-1;j0++)pe(D0[j0],D0[j0+1],j0===2?m0.top-.02:-.012);const ke=e0-.06,ee=[Jt(Bt+.035,_0+.105),Jt(Bt+.035,m0.back+.035),Jt(l0+.014,m0.back+.035),Jt(l0+.014,Ut-.11),Jt(W0-.06,Ut-.11),Jt(W0-.06,_0+.105)];s.painted.horizontal(D0,e0,!0,void 0,[ee]);for(let j0=0;j0<ee.length;j0++)pe(ee[j0],ee[(j0+1)%ee.length],ke);s.coir.horizontal(ee,ke)}{const{ring:e0,height:u0}=Ce.eastPlanter,[,,[m0],[,f0],[l0]]=e0.map(([j0,Y0])=>w0(d,j0,Y0)),[_0,W0,lt]=Ce.steps,Et=-W0.width/2,Bt=-.18/2,Ut=(j0,Y0)=>ot(d,j0,Y0),Jt=l0+.12,D0=[Ut(Et,Bt),Ut(Et,lt.front),Ut(Et,W0.back-.004),Ut(Et,_0.back),Ut(-_0.width/2,_0.back),Ut(m0,_0.back),Ut(m0,f0+.03),Ut(m0-.009,f0+.009),Ut(m0-.03,f0),Ut(Jt,f0),Ut(Jt,-1.119),Ut(l0-.018,-1.119),Ut(l0-.018,Bt),Ut(-2.5/2,Bt)],pe=(j0,Y0,de)=>{for(let ze=0;ze<de;ze++){const[Se,Ie]=j0[ze],[we,Qe]=j0[(ze+1)%j0.length],Ue=Y0[ze]??-.012;Ue>=u0||s.painted.quad([Se,Ue,Ie],[we,Ue,Qe],[we,u0,Qe],[Se,u0,Ie])}};pe(D0,[lt.top,W0.top-.02,W0.top,_0.top-.02],D0.length-1);const ke=[Ut(l0+.1,f0+.12),Ut(m0,f0+.12),Ut(m0,Bt-.09),Ut(l0+.1,Bt-.09)];s.painted.horizontal(D0,u0,!0,void 0,[ke]);const ee=u0-.065;pe(ke,ke.map(()=>ee),ke.length),s.coir.horizontal(ke,ee)}{const e0=Ce.rise,u0=e0+Ce.doorHeight,m0=a0-.054,f0=m0-.077,l0=s.timberDark,_0=l0.seed,W0=(j0,Y0,de)=>{const[ze,Se]=ot(d,j0,Y0);return[ze,de,Se]},lt=[[e0+.009,e0+.124],[e0+.67,e0+.819],[u0-.168,u0-.079]];B0(l0,d,-a0,a0,-.098,-.086,e0,u0);for(const[j0,Y0]of[[lt[0][1],lt[1][0]],[lt[1][1],lt[2][0]]]){const de=Y0-j0,ze=M0+fn+.1;l0.seed=-de;for(let Se=0;Se<4;Se++){const Ie=f0*(Se*.5-1),we=Ie+f0*.5,Qe=(so,to)=>[Se%2?.106-so:so,ze+(Se<2?to:de-to)],Ue=(so,to,Vs,wn,eo,Bn)=>l0.quadUV(W0(so,to,j0),W0(so,to,Y0),W0(wn,eo,Y0),W0(wn,eo,j0),Qe(Vs,0),Qe(Vs,de),Qe(Bn,de),Qe(Bn,0));Ue(Ie,-.098,0,Ie+.005,-.108,.003),Ue(Ie+.005,-.108,.003,we-.005,-.108,.103),Ue(we-.005,-.108,.103,we,-.098,.106)}}l0.seed=_0;for(const j0 of[-1,1]){const Y0=(de,ze,Se,Ie)=>B0(l0,d,j0>0?de:-ze,j0>0?ze:-de,Se,-.097,e0,Ie);Y0(f0,m0,-.13,u0-.079),Y0(m0+.009,a0,-.125,u0-.046),Y0(m0+.017,m0+.032,-.142,u0-.061)}B0(l0,d,-a0,a0,-.125,-.097,u0-.046,u0),B0(l0,d,-m0-.032,m0+.032,-.142,-.097,u0-.061,u0-.046),l0.horizontal(Me(d,-m0-.032,m0+.032,-.142,-.098),u0-.061,!1);for(const[j0,Y0]of lt){const de=(ze,Se,Ie,we)=>l0.quadUV(W0(-f0,Se,ze),W0(-f0,we,Ie),W0(f0,we,Ie),W0(f0,Se,ze),[ze,0],[Ie,0],[Ie,2*f0],[ze,2*f0]);de(j0,-.098,j0,-.124),de(j0,-.124,j0+.007,-.13),de(j0+.007,-.13,Y0-.007,-.13),de(Y0-.007,-.13,Y0,-.124),de(Y0,-.124,Y0,-.098)}const Et=-m0+.041,Bt=e0+.81;B0(s.ironB,d,Et-.017,Et+.017,-.141,-.128,Bt-.126,Bt+.058),B0(s.ironB,d,Et-.009,Et+.009,-.18,-.139,Bt-.009,Bt+.009),B0(s.ironB,d,Et-.012,Et+.079,-.184,-.17,Bt-.009,Bt+.009);const[Ut,Jt]=ot(d,Et+.049,-.129),D0=new et(-d.cx,0,-d.cz),pe=new as().setFromUnitVectors(new et(0,1,0),D0),ke=on([[.03,0],[.03,.007],[.014,.014],[.013,.03],[.027,.036],[.032,.053],[.025,.071],[0,.079]],0,0,0,16);oo.push(ke.applyQuaternion(pe).translate(Ut,Bt-.091,Jt));for(const j0 of[-a0-Ce.frame.width,a0])B0(s.painted,d,j0,j0+Ce.frame.width,-.15,.1,0,2.36);B0(s.painted,d,-a0,a0,-.15,.1,u0,2.36),s.painted.horizontal(Me(d,-a0,a0,-.15,-.125),u0,!1);const ee=(j0,Y0,de,ze,Se)=>{const Ie=Qe=>{const Ue=j0*(Qe/8-1),so=.0275*(1+Math.cos(Math.PI*Ue/j0)),to=(Vs,wn)=>{const[eo,Bn]=ot(d,Ue,Vs);return[eo,wn+so,Bn]};return[to(Y0-.06,ze),to(-Y0,ze),to(-Y0,de),to(Y0-.06,de)]};let we=Ie(0);s.painted.quad(we[0],we[1],we[2],we[3]);for(let Qe=1;Qe<=16;Qe++){const Ue=Ie(Qe);for(let so=Se?0:1;so<4;so++){const to=(so+1)%4;s.painted.quad(we[so],Ue[so],Ue[to],we[to])}we=Ue}s.painted.quad(we[3],we[2],we[1],we[0])};ee(Ce.frame.copingHalfWidth-.027,.177,2.3,2.346,!1),ee(Ce.frame.copingHalfWidth,.205,2.34,2.395,!0)}const o0=U1.walls.find(e0=>e0.id==="cervantes-north-garden-wall-west"),[x0,b0]=o0.points,U0=N0(b0,[x0[0]-b0[0],x0[1]-b0[1]]),T0=Math.hypot(x0[0]-b0[0],x0[1]-b0[1]);B0(s.painted,U0,0,T0,-.11,.11,0,o0.height+te),B0(s.painted,U0,0,T0,-.14,.14,o0.height+te,o0.height+te+.065);for(const e0 of[.15,2.6,6.2,9.5,13.8,18.3,21.6,25.2,28.7])l.push({p:ot(U0,e0,-.13),q:ot(U0,e0+2.12,-.13),n:[-U0.cx,-U0.cz],top:2.75,base:1.25});for(const e0 of[-.535,-.175])B0(s.ironB,$0,-1.015,-.665,e0-.175,e0+.175,0,.004),B0(o,$0,-1.004,-.676,e0-.164,e0+.164,.004,.006);bo.forEach((e0,u0)=>{const m0=te*(u0+1)/bo.length,[f0,l0,_0,W0]=Me($0,e0,bo[u0+1]??po,.02,.78),lt=(Et,Bt,Ut=0)=>s.painted.quad([Et[0],Ut,Et[1]],[Bt[0],Ut,Bt[1]],[Bt[0],m0,Bt[1]],[Et[0],m0,Et[1]],0,Ut);lt(l0,f0),lt(W0,_0),lt(f0,W0,te*u0/bo.length),u0===bo.length-1&&lt(_0,l0),B0(o,$0,e0-.016,e0+.095,.01,.78,m0-.043,m0+.004)})}uf(s,e,t,p,l);const Mt=Be,d0=6.05;B0(s.stucco,Mt,$o,Ao,-ve-.3,-ve,0,d0),B0(s.stucco,Mt,$o,Ao,ve,ve+.3,0,d0),B0(s.painted,Mt,$o,Ao,-ve,ve,Qo,Qo+.25),B0(s.stucco,Mt,$o,Ao,-ve-.3,ve+.3,d0-.2,d0),s.soffit.horizontal(Me(Mt,$o,Ao,-ve,ve),Qo,!1),u.push(vs(Mt,$o-.3,ve+.3,0,d0,ve-.1,te+1.48,.3)),u.push(vs(Mt,Ao-.3,ve+.3,0,d0,1.1,te+1.73,.3));{const[Y,K]=ot(Mt,3.4,0);oc(s,Mt,3.4,Qo),a.push({x:Y,y:Qo-.39,z:K}),r.push({x:Y,y:Qo-.39,z:K,hanging:!0});const tt=ot(Mt,$o-.3,-ve-.3),nt=ot(Mt,$o-.3,ve+.3),gt=nt[0]-tt[0],J=nt[1]-tt[1],pt=Math.hypot(gt,J),_t=[gt/pt,J/pt];_a(s,{p:tt,d:_t,n:[-Mt.ax,-Mt.az],len:pt,H:d0});const yt=ot(Mt,1.68,ve-.01);p.push({x:yt[0],y:te+1.74,z:yt[1],nx:-Mt.cx,nz:-Mt.cz,text:"CALLE MIGUEL 1 19",w:1.04});for(const kt of[-1,1]){const At=(Xt,Ft,a0,s0,Ot,o0,x0)=>B0(Xt,Mt,Ft,a0,kt*ve-Math.max(kt*s0,kt*Ot),kt*ve-Math.min(kt*s0,kt*Ot),te+o0,te+x0);At(s.painted,$o,7.1,0,.045,0,.14),At(s.timberDark,2.24,3.96,0,.084,0,2.3),At(s.painted,2.18,4.02,0,.26,0,.095),At(s.terra,2.23,3.97,.08,.24,.095,.11);for(const Xt of[2.33,3.11]){At(s.timber,Xt,Xt+.76,.084,.11,.11,2.22);for(const[Ft,a0]of[[.2,.86],[.97,2.13]])At(s.timberDark,Xt+.08,Xt+.68,.11,.132,Ft,a0),At(s.timber,Xt+.11,Xt+.65,.132,.145,Ft+.035,a0-.035)}for(const Xt of[3.02,3.16])At(s.ironB,Xt,Xt+.034,.11,.19,.92,.98);At(s.timberDark,5.13,5.91,0,.035,1,2.08);for(let Xt=0;Xt<18;Xt++)At(s.timber,5.16,5.88,.035,.056,1.04+.055*Xt,1.08+.055*Xt);At(s.terra,5.08,5.96,0,.13,.96,1)}}{const Y=Yo.find(Xt=>Xt.id==="miguel-inner"),K=Y.pts[Y.pts.length-2],tt=Y.pts[Y.pts.length-1],nt=N0(K,[tt[0]-K[0],tt[1]-K[1]]),gt=Math.hypot(tt[0]-K[0],tt[1]-K[1]);u.push(vs(nt,gt-.6,2.6,0,3.6,.85,te+2,.35));for(const Xt of[-1,1]){const Ft=(Ot,o0,x0,b0,U0,T0,e0)=>B0(Ot,Te,o0,x0,Xt>0?b0:-U0,Xt>0?U0:-b0,te+T0,te+e0);Ft(s.painted,-.36,_o-.94,1.27,1.55,0,3.4),Ft(s.timberDark,1.08,2.58,1.2,1.275,0,2.25);for(const Ot of[1.14,1.85]){for(const[o0,x0]of[[.12,.84],[.95,2.15]])Ft(s.timber,Ot,Ot+.65,1.18,1.2,o0,x0);Ft(s.ironB,Ot+.53,Ot+.58,1.13,1.19,.89,.95)}Ft(s.painted,1.03,2.63,1.03,1.265,0,.08);const a0=ot(Te,_o-1,Xt*.54),s0=ot(Te,_o-1,Xt*1.7);l.push({p:a0,q:s0,n:[-Te.ax,-Te.az],top:3.28,base:2.48})}s.soffit.horizontal(Me(Te,-.35,_o,-1.27,1.27),Qo,!1),B0(s.painted,Te,-.35,_o,-1.4,1.4,Qo,Qo+.24);for(const Xt of[2.55,7.35])oc(s,Te,Xt,Qo);for(const Xt of[-1,1]){const Ft=1.27*Xt,a0=Math.min(Ft,Ft-Xt*.05),s0=Math.max(Ft,Ft-Xt*.05);B0(s.timberDark,Te,6.35,7.26,a0,s0,te,te+2.14);for(let Ot=0;Ot<3;Ot++)B0(s.timber,Te,6.43,7.18,a0-.02,s0+.02,te+.16+Ot*.63,te+.71+Ot*.63)}u.push(vs(Te,_o-1.18,1.55,0,4,1.05,te+1.68,.24));const J=ot(nt,gt-.6,2.6),pt=ot(nt,gt-.6,-2.6),_t=pt[0]-J[0],yt=pt[1]-J[1],kt=Math.hypot(_t,yt),At=[_t/kt,yt/kt];_a(s,{p:J,d:At,n:[At[1],-At[0]],len:kt,H:3.6})}const Kt=(Y,K)=>{const[tt,nt]=w0($0,Y,K);return tt>-.95&&tt<4.3&&nt<0},Lt=(Y,K)=>Yi(i,Y,K),Qt=(Y,K)=>So(xo[1],Y,K,.35)||So(xo[2],Y,K,.35)||So(xo[3],Y,K,.35)||So(xo[0],Y,K,.1);for(const Y of Yo){let K=0;for(let tt=0;tt+1<Y.pts.length;tt++){const nt=Y.pts[tt],gt=Y.pts[tt+1],J=Math.hypot(gt[0]-nt[0],gt[1]-nt[1]),pt=[(gt[0]-nt[0])/J,(gt[1]-nt[1])/J];for(const _t of[-1,1]){const yt=[-pt[1]*_t,pt[0]*_t],kt=.3;let At=null,Xt=null;const Ft=s0=>{if(At===null)return;const Ot=At,o0=s0,x0=nt[0]+pt[0]*((Ot+o0)/2)+yt[0]*(Y.hw+.06),b0=nt[1]+pt[1]*((Ot+o0)/2)+yt[1]*(Y.hw+.06),U0=$c(x0,b0);if(Y.id==="cervantes"&&_t>0&&(tt===2||tt===1&&Ot>J-1.3)){At=null;return}if(Y.id==="cervantes"&&tt===1&&_t<0&&Math.abs(o0-12.6)<.01&&Ot<11.28){const T0=(Bt,Ut,Jt)=>[nt[0]+pt[0]*Bt+yt[0]*Ut,Jt,nt[1]+pt[1]*Bt+yt[1]*Ut],e0=[[Ot,.75,.87,U0+.2],[11.28,.75,.87,U0+.2],[12.01,.785,.92,.014],[12.29,.86,.95,.014],[12.34,.911,.946,.014]].map(([Bt,Ut,Jt,D0])=>[T0(Bt,Ut,0),T0(Bt,Jt,0),T0(Bt,Ut,D0),T0(Bt,Jt,D0)]),[u0,m0,f0,l0]=e0[0];s.painted.quad(m0,u0,f0,l0);for(let Bt=1;Bt<e0.length;Bt++){const[Ut,Jt,D0,pe]=e0[Bt-1],[ke,ee,j0,Y0]=e0[Bt];s.painted.quad(Ut,ke,j0,D0),s.painted.quad(ee,Jt,pe,Y0),s.painted.quad(pe,D0,j0,Y0)}const[_0,W0,lt,Et]=e0[e0.length-1];s.painted.quad(_0,W0,Et,lt),At=null;return}if(Y.id==="cervantes"&&tt===2){const T0=(u0,m0,f0)=>[nt[0]+pt[0]*u0+yt[0]*m0,f0,nt[1]+pt[1]*u0+yt[1]*m0],e0=[Ot,...Ot<po&&o0>po?[po]:[],o0];for(let u0=1;u0<e0.length;u0++){const m0=e0[u0-1],f0=e0[u0],l0=.18+te*Math.min(1,m0/po),_0=.18+te*Math.min(1,f0/po),W0=_t>0?.75:.87,lt=1.62-W0;s.painted.quad(T0(m0,W0,l0),T0(m0,lt,l0),T0(f0,lt,_0),T0(f0,W0,_0)),s.painted.quad(T0(m0,W0,0),T0(m0,W0,l0),T0(f0,W0,_0),T0(f0,W0,0)),s.painted.quad(T0(f0,lt,0),T0(f0,lt,_0),T0(m0,lt,l0),T0(m0,lt,0))}At=null;return}s.painted.obox(x0,b0,pt[0],pt[1],o0-Ot,.12,0,U0+.2),At=null},a0=s0=>{if(Xt===null)return;const Ot=Xt,o0=s0;if(o0-Ot>.5){const x0=Y.front+.13,b0=nt[0]+pt[0]*((Ot+o0)/2)+yt[0]*x0,U0=nt[1]+pt[1]*((Ot+o0)/2)+yt[1]*x0,T0=tt===2&&_t<0&&Math.abs(Ot-4.2)<.01&&o0===J,e0=Y.id==="cervantes"&&(T0||lc(b0,U0))?Ho([s.stucco.idx,s.painted.idx]):void 0,u0=1.85;s.stucco.obox(b0,U0,pt[0],pt[1],o0-Ot,.26,-.02,u0),s.painted.obox(b0,U0,pt[0],pt[1],o0-Ot+.02,.32,u0,u0+.06),s.painted.obox(b0,U0,pt[0],pt[1],o0-Ot,.2,u0+.06,u0+.12),e0==null||e0();const m0=[nt[0]+pt[0]*Ot+yt[0]*Y.front,nt[1]+pt[1]*Ot+yt[1]*Y.front],f0=[nt[0]+pt[0]*o0+yt[0]*Y.front,nt[1]+pt[1]*o0+yt[1]*Y.front];l.push({p:m0,q:f0,n:[-yt[0],-yt[1]],top:u0+.1})}Xt=null};for(let s0=0;s0<J;s0+=kt){const Ot=s0+kt/2,o0=nt[0]+pt[0]*Ot+yt[0]*(Y.hw+.06),x0=nt[1]+pt[1]*Ot+yt[1]*(Y.hw+.06);let b0=!Lt(o0,x0)&&!Qt(o0,x0);for(const D0 of Yo)D0!==Y&&is(D0,o0,x0).d<D0.hw+.1&&(b0=!1);for(const D0 of xo)So(D0,o0,x0,.05)&&(b0=!1);o0>K0.x0&&o0<K0.x1&&x0>K0.z0&&x0<K0.z1&&(b0=!1);const U0=Y.id==="pool-link"||Y.id==="elena-north"&&Ot<q2+8.8,T0=Y.id==="cervantes"&&_t>0&&Math.abs(w0(d,o0,x0)[0])<.72,e0=Y===R2||Y===Q1&&(K+Ot>27.4||K+Ot<(_t>0?18.6:10)),u0=Y.id==="cervantes"&&_t<0&&Kt(o0,x0);(T0||U0||e0||u0)&&(b0=!1);const m0=Y.id==="cervantes"&&lc(o0,x0);b0&&!m0&&At===null&&(At=s0),(!b0||m0)&&Ft(s0);const f0=nt[0]+pt[0]*Ot+yt[0]*(Y.front+.15),l0=nt[1]+pt[1]*Ot+yt[1]*(Y.front+.15);let _0=!Lt(f0,l0)&&!Qt(f0,l0)&&!Sc(f0,l0,.3);for(const D0 of Yo)D0!==Y&&is(D0,f0,l0).d<D0.front+.05&&(_0=!1);Math.hypot(f0+145.08,l0-52.69)<3.3&&(_0=!1),(e0||u0||U0||Y.id==="elena-north"&&_t>0&&Ot>33||Y.id==="cervantes"&&_t>0&&K+Ot>12.5)&&(_0=!1),_0&&Xt===null&&(Xt=s0),_0||a0(s0);const W0=(Y.hw+.15+Y.front)/2,lt=nt[0]+pt[0]*Ot+yt[0]*W0,Et=nt[1]+pt[1]*Ot+yt[1]*W0,[Bt,Ut]=w0($0,lt,Et);!(Bt>-.8&&Bt<4.2&&Ut<-.7&&Ut>-3)&&b0&&!Lt(lt,Et)&&!Sc(lt,Et,.1)&&Math.round(Ot/kt)%2===0&&c.push({x:lt,z:Et,nx:yt[0],nz:yt[1],width:Y.front-Y.hw-.2,lane:Y.id,s:K+Ot})}Ft(J),a0(J)}K+=J}}{const[Y,K]=cs.outline,tt=pt=>Y[0]+(pt-Y[1])*(K[0]-Y[0])/(K[1]-Y[1]),nt=K0.z1,gt=nt+.2,J=[[K0.x0,nt],[K0.x0,gt],[tt(gt),gt],[tt(nt),nt]];s.painted.horizontal(J,.5),J.forEach(([pt,_t],yt)=>{const[kt,At]=J[(yt+1)%J.length];s.painted.quad([pt,0,_t],[kt,0,At],[kt,.5,At],[pt,.5,_t])})}pf(s),G3(s),E3(t,e);const Nt=(Y,K,tt=!0,nt="")=>{if(!Y.vertexCount)return;const gt=new V0(Y.build(),K);gt.castShadow=tt,gt.receiveShadow=!0,gt.name=nt,t.add(gt)};Nt(U,P0({key:"elena-sill",surface:`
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
}`}),!1,"elena-pendant-glass"),Nt(n,V2(),!0,"eva-whitewash"),Nt(s.stucco,e.stucco,!0,"stucco"),Nt(s.painted,e.painted,!0,"painted"),Nt(s.glass,e.glass,!1,"glass"),Nt(s.timber,e.timber,!0,"timber"),Nt(s.timberDark,e.timberDark,!0,"timberDark"),Nt(s.ironG,e.ironGreen,!0,"ironG"),Nt(s.ironB,e.ironBlack,!0,"ironB"),Nt(s.terra,e.terracotta,!0,"terra"),Nt(s.eaveClay,e.pot,!0,"eave-course"),Nt(s.roof,e.roof,!0,"roof"),Nt(s.soffit,e.painted,!1,"soffit"),Nt(s.lantern,e.lanternPane,!1,"lantern"),Nt(s.pane,e.lanternPane,!1,"lantern-panes");{const Y=new Ha(.032,12,8);for(const K of a){const tt=new V0(Y,e.bulb);tt.position.set(K.x,K.y,K.z),tt.scale.set(1,1.35,1),t.add(tt)}}if(oo.length){const Y=new V0(Es(oo),e.ironBlack);Y.castShadow=!0,Y.receiveShadow=!0,Y.name="lantern-iron",t.add(Y)}if(oa.length){const Y=new V0(Es(oa),e.terracotta);Y.castShadow=!0,Y.receiveShadow=!0,Y.name="tile-mouths",t.add(Y)}Nt(o,e.junctionStone,!0,"elena-inserts"),Nt($,Df(),!1,"elena-lion-border"),Nt(s.ceramic,e.ceramicBlue,!1,"ceramic"),Nt(s.awning,e.awning,!0,"awnings"),Nt(s.shutterG,e.timberGreen,!0,"shutters-green"),Nt(s.coir,e.coir,!1,"doormats"),Nt(s.hose,e.hose,!0,"hose"),Nt(s.rubber,e.rubber,!1,"rubber");for(const[Y,K]of u.entries()){const tt=new V0(K,Y<2?e.painted:e.stucco);tt.castShadow=!0,tt.receiveShadow=!0,t.add(tt)}return{group:t,masses:i,lanterns:r,climbers:l,beds:c,signs:p,bulbs:a}}function Uf(){return{stucco:Si(),stuccoWarm:Si(new k0(1,.97,.92),"stuccoWarm"),painted:Jh(),glass:n3(),timber:k1(new k0(.3,.15,.07),"timber"),timberDark:k1(new k0(.16,.085,.045),"timberDark"),timberBench:k1(new k0(.11,.07,.045),"timberBench"),ironGreen:bc(new k0(.035,.085,.055),"ironGreen"),ironBlack:bc(new k0(.018,.018,.02),"ironBlack"),terracotta:t3(),rubber:e3(),roof:o3(),leaves:Fr("leaves",.72),bracts:Fr("bracts",.6),fronds:Fr("fronds",.5),bark:er(),palmBark:er(new k0(.24,.19,.13),"palmbark"),pot:a3(),ceramicBlue:or(null,new k0(.55,.62,.78),"ceramicBlue"),ceramicWhite:or(null,new k0(.8,.8,.76),"ceramicWhite"),coping:r3(),steel:l3(),poolTile:d3(),awning:s3(),lantern:Pi(7),lanternPane:f3(),bulb:Pi(55),foliageCore:i3(),brass:c3(),lawnLime:P0({key:"elena-rim",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float grain = vnoise(wp*185.);
  float mottling = fbm2(wp.xz*13.+wp.y*5.);
  s.albedo = vec3(.89,.87,.83)*(.95+.05*mottling+.03*grain);
  s.rough=.91;
  s.height=.00075*grain+.0011*mottling;
  return s;
}`}),junctionStone:P0({key:"elena-aggregate",surface:F2+`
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
}`}),lawn:P0({key:"elena-turf",uniforms:{uPoolPlan:{value:D2()}},surface:`
${E2}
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
}`}),cushion:Hs(new k0(.72,.68,.6),"cushion"),lounger:Hs(new k0(.75,.74,.72),"loungerframe"),lifeRing:Hs(new k0(.75,.12,.06),"lifering"),lifeRingWhite:Hs(new k0(.8,.8,.78),"liferingw"),soil:Hs(new k0(.12,.08,.05),"soil"),timberGreen:k1(new k0(.035,.11,.06),"timberGreen"),coir:u3(),hose:Hs(new k0(.03,.22,.06),"hose"),soilMound:p3()}}const Ic=.104,t1=.287,nl=.066;function Hf(e,o,t){const{water:n,id:s}=o,a=new I0,r=new I0,l=new I0;l.horizontal(n,Bh);const c=n.map(([p,w],h)=>{const[i,m]=n[(h+n.length-1)%n.length],[f,b]=n[(h+1)%n.length],x=Math.hypot(b-m,f-i);return(g,v)=>[p+(b-m)*g/x,v,w-(f-i)*g/x]});let d=0;for(let p=0;p<n.length;p++){const w=(p+1)%n.length,h=c[p],i=c[w],m=d+Math.hypot(n[p][0]-n[w][0],n[p][1]-n[w][1]);r.quadUV(h(0,-.4),i(0,-.4),i(0,0),h(0,0),[d,-.4],[m,-.4],[m,0],[d,0]);const f=[[0,-.018],[-.032,-.012],[-.042,.006],[-.034,.023],[-.02,.03],[.06,.002],[.063,0]];for(let b=1;b<f.length;b++){const x=f[b-1],g=f[b];a.quadUV(h(...x),i(...x),i(...g),h(...g),[d,0],[m,0],[m,.03],[d,.03])}d=m}for(const[p,w,h]of[[r,t.poolTile,"mosaic"],[a,t.coping,"coping"],[l,h3(o),"water"]]){const i=new V0(p.build(),w);i.name=s+"-"+h,i.receiveShadow=!0,i.castShadow=h==="coping",e.add(i)}}function Of(e,o){const t=new no;t.name="pool-gardens";const n=[];for(const h of o)Hf(t,h,e);const s=[],a=(h,i=.022)=>{const m=new ba(h.map(f=>new et(...f)));s.push(new o1(m,h.length*7,i,10,!1))},r=(h,i)=>{s.push(new jo(.055,.07,.028,16).translate(h,.014,i))};function l(h,i,m){const[f,b]=m,x=i[0]-h[0],g=i[1]-h[1],v=Math.hypot(x,g);for(const k of[-1,1]){const[z,M]=k<0?h:i,u=f+x*k/2,y=b+g*k/2;r(z,M),a([[z,0,M],[z,.59,M],[(z+u)/2,.79,(M+y)/2],[u,.56,y],[u,-.96,y]]),n.push({x:z,z:M,r:.09})}for(const k of[-.12,-.44,-.76])s.push(new dn(v,.028,.1).rotateY(-Math.atan2(g,x)).translate(f,k,b))}for(const h of o)for(const i of h.ladders??[])l(...i);for(const{steps:h}of o){if(!h)continue;const{start:[i,m],forward:[f,b]}=h;for(const x of[-.35,.35]){const g=(k,z)=>[i+k*f-x*b,z,m+k*b+x*f],v=g(-.35,0);r(v[0],v[2]),a([v,g(-.35,.68),g(-.21,.86),g(.12,.8),g(.95,.39),g(1.11,.21),g(1.11,-.74)]),n.push({x:v[0],z:v[2],r:.08})}}for(const[h,i]of o.flatMap(m=>m.showers??[]))r(h,i),a([[h,0,i],[h,1.8,i],[h-.03,1.99,i],[h-.19,2.13,i],[h-.33,2.13,i],[h-.36,2.09,i]],.024),s.push(new jo(.031,.068,.046,20).translate(h-.36,2.07,i)),s.push(new jo(.027,.03,.07,16).rotateZ(Math.PI/2).translate(h-.041,1.04,i)),n.push({x:h,z:i,r:.07});const c=[],d=[];for(const[h,i]of o.flatMap(m=>m.covers??[]))c.push(new jo(.14,.14,.008,48).translate(h,.004,i)),d.push(new jo(.012,.012,.003,12).translate(h+.08,.009,i));for(const[h,i]of o.flatMap(m=>m.drains??[])){const m=new I0;m.box(h-.19,0,i-.19,h+.19,.006,i+.19),c.push(m.build()),d.push(new jo(.15,.15,.006,48).translate(h,.009,i));for(const f of[.054,.079,.104,.129])s.push(new Is(f,.004,6,48).rotateX(Math.PI/2).translate(h,.013,i));for(let f=0;f<4;f++)s.push(new dn(.27,.005,.008).rotateY(f*Math.PI/4).translate(h,.014,i));s.push(new jo(.042,.042,.01,24).translate(h,.015,i))}for(const[h,i]of[[c,e.coping],[d,e.ironBlack]]){if(!h.length)continue;const m=new V0(Es(h),i);m.receiveShadow=!0,t.add(m)}const p=[],w=[];for(const{centre:h,rings:i}of o)for(const[m,f]of i??[]){const b=Math.atan2(h[0]-m,h[1]-f);r(m,f),s.push(new jo(.025,.031,1.23,12).translate(m,.615,f));const x=g=>g.translate(0,0,Ic).rotateY(b).translate(m,.92,f);s.push(new dn(.042,.04,.21).rotateY(b).translate(m+.08*Math.sin(b),1.135,f+.08*Math.cos(b))),p.push(x(new Is(t1,.064,14,56)));for(let g=0;g<4;g++)w.push(x(new Is(t1,nl,14,6,.32).rotateZ(g*Math.PI/2-.16))),w.push(x(new Is(.351,.006,6,16,Math.PI/2).rotateZ(g*Math.PI/2)));n.push({x:m,z:f,r:.13})}for(const[h,i]of[[s,e.steel],[p,e.lifeRing],[w,e.lifeRingWhite]]){if(!h.length)continue;const m=new V0(Es(h),i);m.castShadow=m.receiveShadow=!0,t.add(m)}return{group:t,obstacles:n}}const $f=(js.rings??[]).map(([e,o])=>{const t=Math.atan2(js.centre[0]-e,js.centre[1]-o),n=Math.sin(t),s=Math.cos(t);return{x:e+Ic*n,z:o+Ic*s,ax:s,az:-n}});function Ji(e,o){const t=nl+.2;for(const n of $f){const s=e-n.x,a=o-n.z;if(Math.max(Math.abs(s),Math.abs(a))>=t1+t)continue;const r=Ve(s*n.ax+a*n.az,-t1,t1),l=s-r*n.ax,c=a-r*n.az,d=Math.hypot(l,c);if(d>=t)continue;if(d===0)return[e,o];const p=(t+1e-6)/d-1;return[e+l*p,o+c*p]}}function Yf(e){const{group:o,obstacles:t}=Of(e,[js,gr]),n=new I0,s=new I0;n.box(-.55,0,-.45,.55,.51,.45),n.box(-.575,.51,-.475,.575,.57,.475);for(const a of[-1,1]){const r=a*.265;s.box(r-.235,.048,.45,r+.235,.477,.454);for(let l=0;l<10;l++)n.box(r-.228,.062+.04*l,.454,r+.228,.09+.04*l,.472);s.box(r-.02,.38,.471,r+.02,.42,.485)}for(const[a,r]of[[n,e.painted],[s,e.ironBlack]]){const l=new V0(a.build(),r);l.position.set(-171.28,0,19.6),l.rotation.y=40.1*Math.PI/180,l.castShadow=l.receiveShadow=!0,o.add(l)}return t.push({x:-171.28,z:19.6,r:.72}),{group:o,obstacles:t}}const Xf=`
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
}`,Zf=`
layout(location = 1) out highp vec4 gNormal;
uniform vec3 uSunColor; uniform float uGain;
varying float vLit; varying float vFade;
void main(){
  vec2 c = gl_PointCoord - 0.5;
  float a = smoothstep(0.5, 0.1, length(c));
  if (vLit < 0.5 || a < 0.01) discard;
  gl_FragColor = vec4(uSunColor * uGain * a * vFade, 1.0);
  gNormal = vec4(0.0);
}`;function Kf(e){const o=new no;o.name="motes";const t=[];for(const s of e){const a=new Float32Array(s.n*3),r=new Float32Array(s.n*4);for(let m=0;m<s.n;m++)r[m*4]=Math.random(),r[m*4+1]=Math.random(),r[m*4+2]=Math.random(),r[m*4+3]=Math.random();const l=new Fo;l.setAttribute("position",new ti(a,3)),l.setAttribute("aSeed",new ti(r,4));const c=s.a1-s.a0,d=s.c1-s.c0,p=new qc({vertexShader:Xf,fragmentShader:Zf,uniforms:{uTime:H0.uTime,uSunColor:H0.uSunColor,tShadow:{value:null},uShadowMat:{value:new Xe},uBoxMin:{value:new et(0,s.y0,0)},uBoxSize:{value:new et(c,s.y1-s.y0,d)},uPx:{value:800},uBias:{value:.001},uGain:{value:1.6}},blending:Ol,depthWrite:!1,transparent:!0}),w=new $l(l,p);w.frustumCulled=!1;const[h,i]=ot(s.f,s.a0,s.c0);w.matrixAutoUpdate=!1,w.matrix.makeBasis(new et(s.f.ax,0,s.f.az),new et(0,1,0),new et(s.f.cx,0,s.f.cz)),w.matrix.setPosition(h,0,i),w.renderOrder=20,o.add(w),t.push(p)}return{group:o,bind:(s,a)=>{const r=s.shadow.map;for(const l of t)l.uniforms.tShadow.value=r?r.texture:null,l.uniforms.uShadowMat.value.copy(s.shadow.matrix),l.uniforms.uPx.value=a,l.uniforms.uBias.value=Math.abs(s.shadow.bias)*1.5+3e-4,l.visible=!!r}}}async function Jf(e,o,t){const n=new no;n.name="world";const s=Uf(),a=()=>new Promise(D=>setTimeout(D,0));o(.05,"Laying the terracotta");const r=Qh(w3(b3)),l=new V0(wd(O2),r);l.receiveShadow=!0,l.name="ground",n.add(l);{const D=new Fo,j=[[1,Ro,-C0,.12],[co.level.rampLength,Ro,.12,C0],[Ro,Ee.a1,-Ee.hw,Ee.hw],[Je.a0,Je.a1+.3,-1.7,Je.hw]],W=[],C=[];for(const[F,V,U,$]of j){const H=W.length/3;for(const[at,rt]of[[F,U],[V,U],[V,$],[F,$]]){const[wt,Tt]=ot(z0,at,rt);W.push(wt,M0,Tt)}C.push(H,H+2,H+1,H,H+3,H+2)}if(D.setAttribute("position",new ye(W,3)),D.setAttribute("normal",new ye(W.map((F,V)=>V%3===1?1:0),3)),D.setAttribute("uv",new ye(new Array(W.length/3*2).fill(0),2)),D.setIndex(C),D.computeVertexNormals(),D.getAttribute("normal").getY(0)<0){for(let F=0;F<C.length;F+=3)[C[F+1],C[F+2]]=[C[F+2],C[F+1]];D.setIndex(C),D.computeVertexNormals()}const O=new V0(D,r);O.receiveShadow=!0,n.add(O)}await a();const c=new I0,d=(D,j,W,C,B,O,F=O)=>{const V=(U,$,H)=>{const[at,rt]=ot(D,U,$);return[at,H,rt]};c.quad(V(j,C,O),V(j,B,O),V(W,B,F),V(W,C,F))},p=-1.075;d($0,0,po,p,.02,0,te);const[w,h]=ot($0,0,p),[i,m]=ot($0,po,p),f=[-$0.cx,0,-$0.cz];c.tri(c.vertex([w,0,h],f,0,0),c.vertex([i,te,m],f,po,te),c.vertex([i,0,m],f,po,0)),bo.forEach((D,j)=>d($0,D,bo[j+1]??po,.02,.78,te*(j+1)/bo.length)),n.add(lf(s,r)),n.add(xd(s)),n.add(gd(s,r)),n.add(Md(s,t.foliageDensity)),n.add(jd(s)),n.add(Zd(s)),d($0,po,m2,-1.12,1.12,te);const b=(D,j=!1)=>{const W=F=>w0($0,...ot(Be,F,D))[1],C=j?Ao:(-1.12-W(0))/(W(1)-W(0)),[B,O]=ot(Be,C,D);return[B,te+(j?.001:0),O]};c.quad(b(-ve),b(ve),b(ve,!0),b(-ve,!0)),d(Lo,0,re.end,-.64,re.across[0],0,.5),re.risers.forEach((D,j)=>d(Lo,D+bs,re.risers[j+1]??re.end,re.across[0],re.across[1],.5*(j+1)/re.risers.length)),n.add(hf(s));const x=Yo.find(D=>D.id==="miguel-inner");for(let D=1;D<x.pts.length;D++){const[j,W]=x.pts[D-1],[C,B]=x.pts[D],O=N0([j,W],[C-j,B-W]);d(O,-.07,Math.hypot(C-j,B-W)+.07,-1.15,1.15,te+5e-4*D)}const g=(D,j)=>{const[W,C]=ot(Te,-.35,D);if(j)return[W,te+.002,C];const O=(-1.5-w0(Ze,W,C)[1])/(Te.ax*Ze.cx+Te.az*Ze.cz);return[W+Te.ax*O,te,C+Te.az*O]};c.quad(g(-1.27,!0),g(1.27,!0),g(1.27,!1),g(-1.27,!1)),j2.draw(c);const v=new V0(c.build(),r);v.receiveShadow=!0,v.name="cervantes-upper-lane",n.add(v),o(.2,"Raising the walls");const k=Vf(s);k.signs.push(...q5),n.add(k.group),n.add(sf(s)),n.add(v3(s,t.foliageDensity,!1)),await a(),o(.45,"Filling the pools");const z=Yf(s);n.add(z.group);const M=Sf(s,k);n.add(M.group),await a();const u=[...z.obstacles,...M.obstacles],y=(D,j)=>{if(P3(D,j))return!1;const W=Eh(D,j);if(W!==void 0)return W;const[C,B]=w0(z0,D,j);if(C>=Ee.a1-.34&&C<=Je.a1&&Math.abs(B)<Je.hw)return!1;const O=C>Ro-.55?1.15:C0;let F=C>=-1.38&&C<Ee.a1-.34&&Math.abs(B)<O-.22;if(gc(C,B,.22)&&(F=!0),C>=0&&C<Ee.a1&&Math.abs(B)<C0&&!F)return!1;for(const mt of Yo){const n0=is(mt,D,j);n0.d<=mt.hw-.05&&n0.s>=mt.walk[0]&&n0.s<=mt.walk[1]&&(F=!0)}if(!F)for(const mt of xo)So(mt,D,j,-.22)&&(F=!0);!F&&D>K0.x0+.25&&D<K0.x1&&j>K0.z0+.25&&j<K0.z1-.25&&(F=!0),!F&&D>-137.65&&D<-119.7&&j>85.8&&j<99.3&&(F=vc(D,j)||D>-137.58+Math.max(0,j-89.43)*.45&&D<-121&&j>86.3&&j<98),Id(D,j)&&(F=!0);const[V,U]=w0(p1,D,j);V>=-.56&&V<ws-.22&&Math.abs(U)<.31&&(F=!0);const[$,H]=w0(Lo,D,j);if($>=0&&$<re.end&&(H<-.6||H>re.across[1])&&Math.abs(H)<1.4||$>2.4&&$<3.7&&Math.abs(H)>.61&&Math.abs(H)<1.4||(F=S5(D,j)||kh(D,j)||fi(D,j)||(G5(D,j)??F),d5(D,j)||!F&&!l5(D,j))||j>89&&j<101&&D<-134&&D>-140&&(be(D,j,kc)||Xo(D,j,kc)<.22))return!1;const[at,rt]=w0(Te,D,j);if(at>_o-1.39&&at<_o-.78&&Math.abs(rt)>.8&&Math.abs(rt)<1.8||at>-.78&&at<.1&&Math.abs(rt)>.63&&Math.abs(rt)<1.9)return!1;const[wt,Tt]=w0(Ne,D,j);if(wt>-1&&wt<.4&&Math.abs(Tt)>.51&&Math.abs(Tt)<3.9)return!1;const[Rt,t0]=w0(Be,D,j);if(Math.abs(Rt-Ao+.15)<.36&&Math.abs(t0)>.9&&Math.abs(t0)<ve+.3||Rt>$o-.48&&Rt<$o+.15&&Math.abs(t0)>1.14&&Math.abs(t0)<1.94||Lh(D,j,.38)||Ch(D,j,.38)||Ji(D,j))return!1;for(const mt of u)if(Math.hypot(D-mt.x,j-mt.z)<mt.r+.2)return!1;return!0};o(.6,"Training the bougainvillea");const S=Af(s,k,t.foliageDensity,(D,j,W)=>Sc(D,j,W),M.balls);n.add(S.group);const P=y3(S.group,s,t.foliageDensity);for(const D of S.obstacles)u.push(D);await a();const T=[];for(const D of k.lanterns.filter(j=>j.hanging)){const j=new Yl(16761993,1.3,6.5,2);j.position.set(D.x,D.y-.9,D.z),j.castShadow=!1,n.add(j),T.push(j)}const E=[];{const[D,j]=ot(z0,Ro/2,0);E.push([D,j,z0.ax,z0.az,Ro/2,C0,Cn,2.4]);const[W,C]=ot(Be,(Ao+$o)/2,0),[B,O]=ot(Te,_o/2,0);E.push([B,O,Te.ax,Te.az,_o/2,1.27,Qo,1.5]),E.push([W,C,Be.ax,Be.az,(Ao-$o)/2,ve,Qo,2.2])}wa("covered passages",E.length,H0.uCoverA.value.length),E.forEach((D,j)=>{H0.uCoverA.value[j].set(D[0],D[1],D[2],D[3]),H0.uCoverB.value[j].set(D[4],D[5],D[6],D[7])});const _=E.map(D=>({cx:D[0],cz:D[1],ax:D[2],az:D[3],halfLen:D[4]+1.2,halfWidth:D[5]+.2,height:D[6]+.2,density:.2}));{const D=Ee.a0,j=Je.a1,[W,C]=ot(z0,(D+j)/2,0);_.push({cx:W,cz:C,ax:z0.ax,az:z0.az,halfLen:(j-D)/2,halfWidth:Ee.hw+.2,height:3.6,density:.18})}wa("shaft air boxes",_.length,Re.air);const I=(D,j)=>{for(const W of E){const C=D-W[0],B=j-W[1],O=C*W[2]+B*W[3],F=-C*W[3]+B*W[2];if(Math.abs(O)<W[4]&&Math.abs(F)<W[5]+.1)return Math.min(1,(W[4]-Math.abs(O))/2)}return 0},G=(D,j)=>{for(const B of U2.mats){const O=D-B.x,F=j-B.z,V=Math.cos(B.angle),U=Math.sin(B.angle);if(Math.abs(V*O+U*F)<B.along&&Math.abs(-U*O+V*F)<B.across)return"pebble"}const[W,C]=w0(z0,D,j);if(gc(W,C)&&Math.abs(C)>C0)return"tile";if(W>0&&W<1.65&&C>.12&&C<C0)return"rubber";for(const B of xo)if(So(B,D,j)&&B.kind===2)return"glaze";if(fi(D,j)&&b2(D,j)[0]>=.15)return"tile";if(vc(D,j)||j>85&&D>-139)return"deck";for(const B of Yo)if(is(B,D,j).d<B.hw&&B.kind===2)return"glaze";return"tile"},q=Kf([{f:z0,a0:.2,a1:Ro,c0:-C0+.05,c1:C0-.05,y0:M0+.1,y1:Cn-.1,n:1400},{f:z0,a0:Ro,a1:Je.a1,c0:-1.7,c1:Je.hw,y0:M0+.1,y1:3.3,n:1600}]);n.add(q.group),e.add(n),o(1,"Ready");const R=[...S.emitters,{x:xc[0],z:xc[1],kind:"pool"},{x:wc[0],z:wc[1],kind:"pool"}];return{group:n,sections:P,mats:s,arch:k,walkable:y,slide:Ji,groundY:$c,surfaceAt:G,coverAt:I,airs:_,lights:T,emitters:R,motes:q}}const Qf=2.1,Qi=3.8,tu=.75;class eu{constructor(o){i0(this,"x",0);i0(this,"z",0);i0(this,"yaw",0);i0(this,"pitch",0);i0(this,"eye",1.62);i0(this,"y",0);i0(this,"vx",0);i0(this,"vz",0);i0(this,"phase",0);i0(this,"crouchT",0);i0(this,"yawVel",0);i0(this,"dip",0);i0(this,"lastGround",0);i0(this,"onStep",null);i0(this,"speed",0);this.env=o}teleport(o,t,n,s,a){this.x=o,this.z=t,this.yaw=n*Math.PI/180,this.pitch=s*Math.PI/180,this.vx=this.vz=0,this.lastGround=this.env.groundY(o,t),this.y=a!==void 0?a-this.eye:this.lastGround}update(o,t,n){var M,u,y;this.yaw+=t.lookDX,this.pitch=Math.max(-1.35,Math.min(1.35,this.pitch-t.lookDY)),this.yawVel=this.yawVel*.85+t.lookDX/Math.max(o,.001)*.15;const s=t.crouch?1:0;this.crouchT+=(s-this.crouchT)*Math.min(1,o*8);const a=t.crouch?tu:t.run?Qi:Qf,r=Math.sin(this.yaw),l=-Math.cos(this.yaw),c=Math.cos(this.yaw),d=Math.sin(this.yaw);let p=r*t.move.y+c*t.move.x,w=l*t.move.y+d*t.move.x;const h=Math.hypot(p,w);h>1&&(p/=h,w/=h);const i=p*a,m=w*a,f=h>.01?7:9;this.vx+=(i-this.vx)*Math.min(1,o*f),this.vz+=(m-this.vz)*Math.min(1,o*f);const b=this.x,x=this.z,g=Math.max(1,Math.ceil(Math.hypot(this.vx,this.vz)*o/.08));for(let S=0;S<g;S++){const P=this.vx*o/g,T=this.vz*o/g,E=this.x+P,_=this.z+T;if(this.env.walkable(E,_)){this.x=E,this.z=_;continue}const I=(u=(M=this.env).slide)==null?void 0:u.call(M,E,_);I&&this.env.walkable(...I)?[this.x,this.z]=I:this.env.walkable(E,this.z)?(this.x=E,this.vz*=.5):this.env.walkable(this.x,_)?(this.z=_,this.vx*=.5):(this.vx*=.2,this.vz*=.2)}const v=Math.hypot(this.x-b,this.z-x);this.speed=o>0?v/o:0;const k=this.env.groundY(this.x,this.z);Math.abs(k-this.lastGround)>.05&&(this.dip=Math.min(.05,this.dip+.025)),this.lastGround=k,this.y+=(k-this.y)*Math.min(1,o*10),this.dip*=Math.exp(-o*7);const z=this.phase;this.phase+=v*(t.run?2.15:2.6),Math.floor(z/Math.PI)!==Math.floor(this.phase/Math.PI)&&this.speed>.3&&((y=this.onStep)==null||y.call(this,this.speed))}apply(o,t,n){const s=this.eye-(this.eye-1.05)*this.crouchT,a=t,r=Math.min(1,this.speed/Qi),l=Math.abs(Math.sin(this.phase))*(.022+.03*r)*a*Math.min(1,this.speed/.6),c=Math.sin(this.phase)*.012*a*Math.min(1,this.speed/.6),d=Math.sin(n*1.6)*.004*a,p=Math.cos(this.yaw),w=Math.sin(this.yaw);o.position.set(this.x+p*c,this.y+s+l+d-this.dip*a,this.z+w*c),o.rotation.order="YXZ";const h=Q0.clamp(-this.yawVel*.012,-.05,.05)*a+Math.sin(this.phase*.5)*.004*a*r;o.rotation.set(this.pitch+Math.sin(n*.9)*.002*a,-this.yaw,h)}}function t2(e,o,t=!1){const n=Math.floor(e.sampleRate*o),s=e.createBuffer(2,n,e.sampleRate);for(let a=0;a<2;a++){const r=s.getChannelData(a);let l=0,c=0,d=0;for(let p=0;p<n;p++){const w=Math.random()*2-1;t?(l=.99765*l+w*.099,c=.963*c+w*.2965,d=.57*d+w*1.0526,r[p]=(l+c+d+w*.1848)*.18):r[p]=w}}return s}function e2(e,o,t){const n=Math.floor(e.sampleRate*o),s=e.createBuffer(2,n,e.sampleRate);for(let a=0;a<2;a++){const r=s.getChannelData(a);for(let l=0;l<n;l++){const c=l/e.sampleRate;r[l]=(Math.random()*2-1)*Math.pow(1-c/o,3)*.5}for(const l of t){const c=Math.floor((l+a*.0031)*e.sampleRate);c<n&&(r[c]+=.6*(1-l/o))}}return s}class ou{constructor(o){i0(this,"ctx",null);i0(this,"master");i0(this,"dry");i0(this,"wetIn");i0(this,"wetOut");i0(this,"passageSend");i0(this,"courtSend");i0(this,"noise");i0(this,"pink");i0(this,"cicadas",[]);i0(this,"pools");i0(this,"poolGain");i0(this,"poolPanner");i0(this,"outside");i0(this,"nextSong",0);i0(this,"nextVoice",0);i0(this,"birds");i0(this,"whistle");i0(this,"enabled",!0);this.pools=o.filter(t=>t.kind==="pool"),this.birds=o.filter(t=>t.kind==="cicada")}start(){if(!this.enabled)return;if(this.ctx){this.ctx.state!=="running"&&this.ctx.resume();return}const o=window.AudioContext||window.webkitAudioContext;if(!o)return;const t=new o;this.ctx=t,t.resume(),this.noise=t2(t,3),this.pink=t2(t,6,!0);const n=t.createBiquadFilter();n.type="highpass",n.frequency.value=36;const s=t.createDynamicsCompressor();s.threshold.value=-18,s.ratio.value=3,this.master=t.createGain(),this.master.gain.value=0,this.master.gain.setTargetAtTime(.9,t.currentTime,.18),this.master.connect(n).connect(s).connect(t.destination),this.dry=t.createGain(),this.dry.connect(this.master),this.outside=t.createGain(),this.outside.connect(this.dry),this.wetIn=t.createGain(),this.wetOut=t.createGain(),this.wetOut.gain.value=.5,this.wetOut.connect(this.master);const a=t.createConvolver();a.buffer=e2(t,.75,[.009,.018,.027,.041,.055]);const r=t.createConvolver();r.buffer=e2(t,1.3,[.03,.07]),this.passageSend=t.createGain(),this.courtSend=t.createGain(),this.passageSend.gain.value=0,this.courtSend.gain.value=.25,this.wetIn.connect(this.passageSend).connect(a).connect(this.wetOut),this.wetIn.connect(this.courtSend).connect(r).connect(this.wetOut),t.listener.positionY.value=1.6,this.beds()}setEnabled(o){o&&!this.enabled&&this.ctx&&(this.nextSong=this.ctx.currentTime+.6),this.enabled=o,this.ctx&&this.master.gain.setTargetAtTime(o?.9:0,this.ctx.currentTime,.1)}loop(o,t=1){const n=this.ctx.createBufferSource();return n.buffer=o,n.loop=!0,n.playbackRate.value=t,n.loopStart=Math.random()*.5,n.start(0,Math.random()*o.duration),n}panner(o,t,n,s=3,a=1.2){const r=this.ctx.createPanner();return r.panningModel="HRTF",r.distanceModel="inverse",r.refDistance=s,r.rolloffFactor=a,r.positionX.value=o,r.positionY.value=t,r.positionZ.value=n,r}beds(){const o=this.ctx;{const t=this.loop(this.pink,1),n=o.createBiquadFilter();n.type="bandpass",n.frequency.value=1400,n.Q.value=.4;const s=o.createGain();s.gain.value=.016;const a=o.createOscillator();a.frequency.value=.07;const r=o.createGain();r.gain.value=.009,a.connect(r).connect(s.gain),a.start(),t.connect(n).connect(s).connect(this.outside)}for(const[t,n,s]of[[-214,8.3,.67],[-75,11.8,.84]]){const a=o.createBiquadFilter();a.type="lowpass",a.frequency.value=750,a.Q.value=-3;const r=o.createGain();r.gain.value=.037;const l=o.createOscillator();l.frequency.value=1/n;const c=o.createGain();c.gain.value=.022,l.connect(c).connect(r.gain);const d=o.createGain();d.gain.value=420,l.connect(d).connect(a.frequency),l.start(),this.loop(this.pink,s).connect(a).connect(r).connect(this.panner(t,0,250,85,.35)).connect(this.outside)}this.trees(this.birds);{const t=this.loop(this.noise,.5),n=o.createBiquadFilter();n.type="bandpass",n.frequency.value=600,n.Q.value=3,this.poolGain=o.createGain(),this.poolGain.gain.value=0;const s=o.createOscillator();s.frequency.value=.6;const a=o.createGain();a.gain.value=300,s.connect(a).connect(n.frequency),s.start(),this.poolPanner=this.panner(0,0,0,4.5,1.1),t.connect(n).connect(this.poolGain).connect(this.poolPanner).connect(this.dry)}this.whistle=o.createPeriodicWave([0,0,0,0],[0,1,.085,.025]),this.nextSong=o.currentTime+.65}trees(o){const t=this.ctx,n=[];for(const s of o)n.every(a=>Math.hypot(a.x-s.x,a.z-s.z)>12)&&n.push(s);for(const s of n.slice(0,7)){const a=this.loop(this.noise,1),r=t.createBiquadFilter();r.type="bandpass",r.frequency.value=4200+Math.random()*2500,r.Q.value=6;const l=t.createGain();l.gain.value=0;const c=t.createOscillator();c.type="square",c.frequency.value=55+Math.random()*60;const d=t.createGain();d.gain.value=.5,c.connect(d).connect(l.gain),c.start();const p=t.createGain();p.gain.value=0;const w=this.panner(s.x,3.5,s.z,2.5,1.4);a.connect(r).connect(l).connect(p).connect(w),w.connect(this.dry),w.connect(this.wetIn),this.cicadas.push({g:p,p:w,x:s.x,z:s.z})}}add(o){const t=o.filter(n=>n.kind==="cicada");this.birds.push(...t),this.pools.push(...o.filter(n=>n.kind==="pool")),this.ctx&&this.trees(t)}song(o,t){const n=this.ctx,s=this.nextVoice;this.nextVoice=1-s;const a=this.birds.filter(w=>{const h=Math.hypot(o-w.x,t-w.z);return h>5&&h<17}),r=a[Math.floor(Math.random()*a.length)]??this.birds[0];if(!r){this.nextSong=1/0;return}const l=this.panner(r.x,4.4,r.z,8,.65);l.connect(this.outside);const c=.91+Math.random()*.18;let d=n.currentTime+.04;const p=(w,h,i,m,f)=>{const b=n.createOscillator();b.setPeriodicWave(this.whistle);const x=w*(.9+Math.random()*.2);b.frequency.setValueAtTime(h*c,d),b.frequency.exponentialRampToValueAtTime(i*c,d+x*.32),b.frequency.exponentialRampToValueAtTime(m*c,d+x*.86),b.frequency.exponentialRampToValueAtTime(m*c*.92,d+x);const g=n.createGain();g.gain.setValueAtTime(0,d);const v=f*(2+Math.random()*.5);g.gain.linearRampToValueAtTime(v,d+.012),g.gain.exponentialRampToValueAtTime(v*.65,d+x*.62),g.gain.linearRampToValueAtTime(0,d+x),b.connect(g).connect(l),b.start(d),b.stop(d+x),d+=x+.008+Math.random()*.014};if(!s)p(.19,1740,2310,2100,.021),p(.1,2040,1790,1590,.016),d+=.08+Math.random()*.12,p(.13,1470,1690,2590,.019),Math.random()<.7&&p(.15,2610,2490,1780,.014);else{p(.095,2980,3550,2460,.012),d+=.1;const w=3+Math.floor(Math.random()*4);for(let h=0;h<w;h++){const i=3420-h*95;p(.062,i,i*1.15,i*.75,.012-h*.001)}}this.nextSong=d+2.2+Math.random()*4.8}step(o,t,n){if(!this.ctx||!this.enabled)return;const s=this.ctx,a=s.currentTime,r=s.createBufferSource();r.buffer=this.noise;const l=s.createBiquadFilter(),c=s.createBiquadFilter(),d=s.createGain(),p=(n?.4:1)*(.5+Math.min(.5,t/5))*(.94+Math.random()*.12);let w=.06;switch(o){case"glaze":l.type="bandpass",l.frequency.value=3200,l.Q.value=1.5,w=.09;break;case"pebble":l.type="bandpass",l.frequency.value=2200,l.Q.value=.6,w=.12;break;case"rubber":l.type="lowpass",l.frequency.value=320,l.Q.value=.7,w=.08;break;case"deck":l.type="bandpass",l.frequency.value=1500,l.Q.value=1,w=.05;break;default:l.type="bandpass",l.frequency.value=2400,l.Q.value=1.1,w=.06}if(c.type="peaking",c.frequency.value=350,c.gain.value=8,d.gain.setValueAtTime(0,a),d.gain.linearRampToValueAtTime(.32*p,a+.004),d.gain.exponentialRampToValueAtTime(.001,a+w),r.playbackRate.value=.94+Math.random()*.12,r.connect(l).connect(c).connect(d),d.connect(this.dry),d.connect(this.wetIn),r.start(a,Math.random()*2,w+.02),o==="pebble")for(let h=1;h<3;h++){const i=s.createBufferSource();i.buffer=this.noise;const m=s.createGain();m.gain.setValueAtTime(0,a+h*.025),m.gain.linearRampToValueAtTime(.12*p,a+h*.025+.003),m.gain.exponentialRampToValueAtTime(.001,a+h*.025+.04),i.connect(l),i.connect(m).connect(this.dry),i.start(a+h*.025,Math.random()*2,.05)}}update(o,t,n,s,a,r){if(!this.ctx)return;const l=this.ctx,c=l.listener,d=l.currentTime;c.positionX&&(c.positionX.setTargetAtTime(o,d,.05),c.positionY.setTargetAtTime(t,d,.05),c.positionZ.setTargetAtTime(n,d,.05),c.forwardX.setTargetAtTime(Math.sin(s),d,.05),c.forwardY.value=0,c.forwardZ.setTargetAtTime(-Math.cos(s),d,.05),c.upX.value=0,c.upY.value=1,c.upZ.value=0),this.passageSend.gain.setTargetAtTime(.9*a,d,.3),this.courtSend.gain.setTargetAtTime(.25*(1-a),d,.3),this.cicadas.forEach((h,i)=>{const m=Math.max(0,Math.sin(r*(.09+i*.013)+i*2.1));h.g.gain.setTargetAtTime(.019*m*m*(1-.6*a),d,.5)});let p=1/0,w;for(const h of this.pools){const i=Math.hypot(o-h.x,n-h.z);i<p&&(p=i,w=h)}w&&(this.poolPanner.positionX.value=w.x,this.poolPanner.positionZ.value=w.z),this.poolGain.gain.setTargetAtTime(.08*Math.max(0,1-p/14),d,.4),this.outside.gain.setTargetAtTime(1-a*.59,d,.32),this.enabled&&d>=this.nextSong&&this.song(o,n)}}const sl=N0([-100.46,74.56],[45.08,-26.42]),Yn=(e,o)=>ot(sl,e,o),Su=(e,o)=>w0(sl,e,o),nu={x0:-125,x1:-46,z0:38,z1:154};function Js(e,o,t,n,s,a,r){const[l,c]=Yn(n,s);return{id:e,label:o,photo:"IMG_"+t,x:l,z:c,yaw:a,pitch:r,fov:62,note:"Provisional · separate from pool, Jorge and Picasso"}}const al=[Js("E2","Eva · east lawn",2336,-11.96,0,59.6,-11),Js("E2A","Eva · pool gate",2504,.045,0,239.6,-12),Js("E2B","Eva · bench",2727,38.4,0,235,-20),Js("E2C","Teodoro · inland",2493,0,40,329.6,-15),Js("E2D","Eva · paving",2732,18.8,0,218,-45),Js("E2E","Teodoro · gardens",2235,0,78,329.6,-12)],[E1,o2]=a2.find(e=>e.id==="jorge").points,su=N0([E1[0],E1[1]],[o2[0]-E1[0],o2[1]-E1[1]]),Ba=(e,o)=>ot(su,e,o),au={x0:-140,x1:-15,z0:100,z1:198};function Qs(e,o,t,n,s,a,r,l){const[c,d]=Ba(n,s);return{id:e,label:o,photo:"IMG_"+t,x:c,z:d,yaw:a,pitch:r,fov:62,note:l}}const rl=[Qs("J2","Jorge · bench",2182,117,0,240,-12,"Private thresholds opposite the bench"),Qs("J2A","Jorge · west",2697,1,0,60,-8,"Flagstones and gateway"),Qs("J2B","Teodoro · turn",2234,97,0,254,-19,"Drain and octagon branch"),Qs("J2C","Guillermo · inland",2773,136.16,1.6,330,-14,"Squares into octagons"),Qs("J2D","Guillermo · seaward",2823,136.16,-6,150,-16,"Return to the junction, truncated south of Jorge"),Qs("J2E","Jorge · planter",2230,111,0,39,-32,"Reverse diagnostic of the first brick sill")],ru=[{id:"L3",label:"South pool · Dalí ramp",photo:"IMG_2294",x:-120.92,z:216.71,yaw:58,pitch:-5},{id:"L3C",label:"Open court",photo:"IMG_2980",x:-107.1,z:208,yaw:58,pitch:-9},{id:"L3R",label:"Return to Dalí",photo:"IMG_2978",x:-94.2,z:200,yaw:238,pitch:-7},{id:"L3D",label:"Clover deck",photo:"IMG_3033",x:-91,z:197,yaw:17,pitch:-9},{id:"L3P",label:"Palm and sea",photo:"IMG_2188",x:-91,z:173,yaw:175,pitch:-6},{id:"L3S",label:"Lawn from Paseo",photo:"IMG_2349",x:-75.69,z:202.94,yaw:316,pitch:-3},{id:"L3W",label:"West row from the lawn",photo:"IMG_2645",x:-77.05,z:200.78,yaw:270.4,pitch:-6.6,y:1.68},{id:"L3E",label:"East row and turret",photo:"IMG_3034",x:-77.9,z:205.43,yaw:10.9,pitch:-3,y:1.68},{id:"L3H",label:"West row from the paseo",photo:"IMG_3033",x:-77.9,z:205.43,yaw:299.5,pitch:-5,y:1.68},{id:"L3G",label:"East row from the arcade gate",photo:"IMG_2642",x:-96.4,z:201.3,yaw:63.8,pitch:-16.5,y:1.95},{id:"L3N",label:"North row",photo:"IMG_2349",x:-80.33,z:205.72,yaw:329.8,pitch:-4.3,y:1}].map(e=>({...e,fov:62,ev:.7,time:"midday",note:"Provisional south garden sightline"})),cu=[{id:"B3",label:"Barraka · approach",photo:"IMG_2616",x:30.45,z:99.8,yaw:132,pitch:-13,fov:62,ev:.85,note:"Estimated paving join to the green aisle"},{id:"B3A",label:"Barraka · planter",photo:"IMG_2346",x:32.3,z:102.56,yaw:92,pitch:-14,fov:62,ev:.85,note:"Two planted tiers with the cooking boat beyond"},{id:"B3B",label:"Beach · return",photo:"IMG_2615",x:45,z:117.25,yaw:315,pitch:-9,fov:62,ev:.85,note:"Reverse diagnostic from the sand beside the restaurant"},{id:"B3C",label:"Beach · sea",photo:"IMG_2347",x:41.7,z:113.51,yaw:139,pitch:-20,fov:62,ev:.85,note:"Estimated timber end and sea sightline"},{id:"B3D",label:"Barraka · frontage",photo:"IMG_2604",x:11,z:117.39,yaw:59,pitch:-5,fov:62,ev:.85,note:"Paseo, verge and awnings"}],iu={x0:-130,x1:49,z0:90,z1:245},cl=[{id:"P2",label:"Dalí · inside",photo:"IMG_2297",x:-120.7,z:230,yaw:229,pitch:-6,fov:62,note:"Closed pedestrian gate and mesh return"},{id:"P2A",label:"Dalí · apron",photo:"IMG_2297",x:-125.6,z:234.7,yaw:42,pitch:-10,fov:65,note:"Reverse of the parking view, outside the gate"},{id:"P2B",label:"Paseo · east",photo:"IMG_2350",x:-110.38,z:231.98,yaw:48,pitch:-7,fov:60,note:"Sandstone wall and timber edge toward Guillermo"},{id:"P2C",label:"Paseo · west",photo:"IMG_2352",x:-84.83,z:213.65,yaw:231,pitch:-8,fov:62,note:"Return to the Dalí apron"},{id:"P2D",label:"Guillermo · paseo",photo:"IMG_2766",x:-1.6,z:132.5,yaw:255,pitch:-8,fov:68,note:"Private gate and flush crossing"},{id:"P2E",label:"Guillermo · lawn",photo:"IMG_2602",x:-7.3,z:131.3,yaw:133,pitch:-4,fov:62,note:"Reverse view from inside the closed gate"},{id:"P2F",label:"Picasso · mouth",photo:"IMG_2613",x:28.7,z:97.4,yaw:314,pitch:-27,fov:62,note:"Grate at the lane handoff"},...cu,...ru],lr=[{id:"X3A",label:"Cervantes → Car Park",photo:"IMG_2444",x:-88.5,z:19,yaw:59,pitch:-8,fov:62,time:"midday",note:"Approach from E1 s123 east along Cervantes across Calle de Picasso into the main car park"},{id:"X3B",label:"Cervantes east reverse",photo:"IMG_3202",x:-75.2,z:11,yaw:239,pitch:-10,fov:62,time:"midday",note:"Reverse from the car-park opening looking WSW back into Calle Cervantes"},{id:"X3C",label:"Car park north entrance",photo:"IMG_3131",x:-107.8,z:-61.9,yaw:258,pitch:-12,fov:62,time:"midday",note:"North entry barrier, bollard, asphalt apron, brick path and white plinth"},{id:"X3D",label:"Main car park island",photo:"IMG_3100",x:-42.5,z:22,yaw:312,pitch:-8,fov:62,time:"midday",note:"Looking NW from the bin store across the hedged palm & euphorbia island"},{id:"X3E",label:"South bays & garden",photo:"IMG_3098",x:-56,z:21.5,yaw:168,pitch:-12,fov:62,time:"midday",note:"Accessible bays, blue-white azulejo risers onto the terracotta plaza and formal garden"},{id:"X3F",label:"Bin store & hotel",photo:"IMG_3099",x:-48.5,z:20.8,yaw:94,pitch:-6,fov:62,time:"midday",note:"Car-park face of the bin store with overhanging bougainvillea and 4-storey hotel behind"},{id:"X3G",label:"Picasso long wall",photo:"IMG_3125",x:-36.2,z:15.3,yaw:326,pitch:-5,fov:62,time:"midday",note:"Calle Pintor Picasso looking NW along the long white wall and cypress hedge"},{id:"X3H",label:"Bin door & substation",photo:"IMG_3124",x:-25,z:32.5,yaw:308,pitch:-8,fov:62,time:"midday",note:"Service road looking NW past the kerbed footway, substation, recess wall and bin door"},{id:"X3I",label:"Service road to sea",photo:"IMG_3105",x:-31.5,z:26.5,yaw:145,pitch:-6,fov:62,time:"midday",note:"Looking SE down Calle Pintor Picasso past the hotel wing and utility row toward the tower"},{id:"X3J",label:"Picasso forecourt & tower",photo:"IMG_3118",x:4.5,z:70.5,yaw:315,pitch:-5,fov:62,time:"midday",note:"Forecourt looking NW at the white 3-slit tower, 90 MILES block and hotel wing"},{id:"X3K",label:"Beach lane mouth",photo:"IMG_2613",x:27.6,z:98.1,yaw:321,pitch:-11,fov:62,time:"midday",note:"Paseo handoff looking NNW across the drain grate, blue bollard (right), west footway and east eaves"},{id:"X3L",label:"E1–X3 paving seam",photo:"IMG_2444",x:-89.8,z:19.7,y:ft(-89.8,19.7)+.38,yaw:59,pitch:-24,fov:62,time:"midday",note:"Low oblique construction seam check across the E1 s123 paving and level handoff"}];function lu(e){if(!e)return null;const o=e.toUpperCase();return o==="X3"?lr[0]:lr.find(t=>t.id===o)??null}function Aa(e,o,t,n,s,a,r=a+.3){const l=N0(o,[n[0]-o[0],n[1]-o[1]]);return{a:e,b:t,frame:l,strip:a,mouth:r,length:w0(l,...n)[0],cross:w0(l,...s)[0]}}const il=[Aa("elena",Yn(-24.5,0),"eva",Yn(-13,0),Yn(-16.9,0),.5),Aa("elena",Yn(56,0),"eva",Yn(47,0),Yn(51.4,0),.36),Aa("eva",Yn(0,76),"jorge",Ba(93.415,-2),[-60.1,142.8],.34),Aa("jorge",Ba(39,0),"coast",Ba(39,6),Ba(39,2.4),4),Aa("elena",[23.7,90.4],"coast",[31.5,99.8],[28.5,96.2],1,3)],n2=.7,hu=.4;function du(e,o,t){return il.some(n=>{if(e!==n.a&&e!==n.b)return!1;const[s,a]=w0(n.frame,o,t);return Math.abs(a)>n.strip?!1:e===n.a?s>=0&&s<=n.cross+n2:s>=n.cross-n2&&s<=n.length})}function fu(e,o,t){for(const n of il){if(e!==n.a&&e!==n.b)continue;const[s,a]=w0(n.frame,o,t);if(s<0||s>n.length||Math.abs(a)>n.mouth)continue;const r=e===n.a?1:-1;if((s-n.cross)*r<hu)continue;const l=Math.max(-n.strip+.05,Math.min(n.strip-.05,a));return{to:r>0?n.b:n.a,spot:ot(n.frame,s,l),back:ot(n.frame,n.cross-r*.8,l)}}return null}const[D1,q1]=zl.points,j1=N0([(D1[0]+q1[0])/2,(D1[1]+q1[1])/2],[q1[1]-D1[1],D1[0]-q1[0]]);function uu(e,o,t,n){if(e!=="coast")return null;const[s,a]=w0(j1,o,t),r=Math.sin(n)*j1.ax-Math.cos(n)*j1.az;return Math.abs(s)>.75||Math.abs(a)>.6||r*-Math.sign(s)<.6?null:ot(j1,-Math.sign(s)*1.1,0)}const fe=e=>document.getElementById(e);function Ga(e,o){fe("loader-bar").style.width=Math.round(e*100)+"%",fe("loader-text").textContent=o}function _c(e){const o=fe("fatal");o.hidden=!1,o.innerHTML="<div><h2>The pilot cannot start</h2><p>"+e+"</p></div>",fe("loader").hidden=!0}const pu=()=>new Promise(e=>requestAnimationFrame(()=>e()));function mu(e,o){if(So(xo[1],e,o)||So(xo[2],e,o))return"Calle Elena · covered walkway";if(So(xo[3],e,o))return"Calle Miguel · covered passage";if(e>-139&&e<-118&&o>85.2)return"Middle pool";if(e>K0.x0&&e<K0.x1&&o>K0.z0&&o<K0.z1)return"North pool";if(e>2&&o>68)return"Picasso beach lane · provisional";if(be(e,o,pa)||be(e,o,ma))return"Main car park · provisional";if(e>-92&&n1(e,o)[1]>.2)return"Calle Pintor Picasso · provisional";if(e>-88&&o>-65&&o<52)return"Calle de Picasso · provisional";let t="",n=9;for(const s of Yo){const a=is(s,e,o).d;a<n&&(n=a,t=s.name)}return t}const Ko={elena:{views:[...Fc,...lr],name:"Calle Elena",restart:"Back at the walkway steps"},eva:{views:al,bounds:nu,name:"Eva and Teodoro",place:"Eva · Teodoro · provisional",restart:"Back at the Eva lawn"},jorge:{views:rl,bounds:au,name:"Calle Jorge",place:"Jorge · provisional",restart:"Back at the Jorge bench"},coast:{views:cl,bounds:iu,name:"the Paseo",place:"Paseo · provisional",restart:"Back at the Dalí gate"}};async function vu(){var W0;Sl(),o5();const e=V5(),o=(W0=e.cam)==null?void 0:W0.toUpperCase();let t=["eva","jorge","coast"].find(lt=>Ko[lt].views.some(Et=>Et.id===o))??"elena";const n=()=>Ko[t].views[0];M3();{const lt=new URLSearchParams(location.search);lt.get("el")&&(ia.el=Number(lt.get("el"))),lt.get("az")&&(ia.az=Number(lt.get("az")))}Sa&&document.body.classList.add("touch"),e.hud||document.body.classList.add("nohud");const s=fe("view"),a=new _i(e.time?{time:e.time}:{});e.quality?a.value.quality=e.quality:Sa&&!localStorage.getItem("villacana-pilot-settings-v2")&&(a.value.quality=_i.defaultQuality(!0)),(e.cam||!e.hud)&&(a.value.flashlight=!1);let r;try{r=new hh(s,()=>a.value)}catch(lt){_c("WebGL 2 is required. "+lt.message);return}if(!r.caps.webgl2||!r.caps.halfFloat){_c("This browser lacks WebGL 2 with half-float render targets.");return}r.debug=e.debug;const l=r.renderer,c=new Dc,d=new Xl(62,16/9,.05,400);c.add(d),Ga(.05,"Lighting the sky");const p=new gh(l);c.add(p.dome);const w=new Zl(16777215,1);w.castShadow=!0,c.add(w,w.target),r.sun=w;const h=new Kl(16773596,0,22,.42,.55,1.6);h.position.set(.12,-.18,0),h.target.position.set(0,-.3,-4),d.add(h,h.target);let i=n().shafts??1,m=n().warm??0,f=0;r.viewEV=n().ev??0;let b=pi(a.value.time);const x=()=>Ko[t].bounds??[void 0,f5,u5][f],g=()=>{k3(w,b.dir,ts[a.value.quality].shadowSize,x()),l.shadowMap.needsUpdate=!0},v=()=>f>0&&a.value.time==="golden"?.85:m,k=()=>{H0.uSkyWarm.value=v(),b=pi(a.value.time),w.color.copy(b.colour),w.intensity=H0.uSunIntensity.value,r.sunColor.copy(b.colour).multiplyScalar(H0.uSunIntensity.value/7),r.shaftGain=(a.value.time==="golden"?3.45:1)*i,r.flare=a.value.time==="midday"?.5:1,g(),p.refreshEnvironment(c);const lt=Math.max(.1,Math.sin(b.sun.elevation*Math.PI/180)),Et=H0.uSunIntensity.value*Math.pow(lt,.6)*.42*(1+.9*H0.uSkyWarm.value);H0.uGroundBounce.value.setRGB(b.colour.r*.4*Et,b.colour.g*.26*Et,b.colour.b*.17*Et)},z=ts[a.value.quality];r.setQuality(z);const M=()=>Math.min(window.devicePixelRatio||1,2),u=()=>e.w&&e.h?[e.w,e.h]:[window.innerWidth,window.innerHeight],y=()=>{const[lt,Et]=u();r.fit(lt,Et,e.w?1:M()),d.aspect=lt/Et,d.fov=lt<Et?78:62,d.updateProjectionMatrix()};y(),k(),Ga(.15,"Building "+Ko[t].name),await pu();const P={elena:async()=>{var Ut;const lt=z3().catch(Jt=>(console.warn("Miguel banana unavailable",Jt),null)),Et=await Jf(c,(Jt,D0)=>Ga(.15+.7*Jt,D0),ts[a.value.quality]),Bt=await lt;return Bt&&((Ut=Et.group.getObjectByName("W1"))==null||Ut.add(Bt)),Et},eva:async()=>(await Sr(async()=>{const{buildEva:lt}=await import("./index-DDIGtLV1.js");return{buildEva:lt}},__vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14]),import.meta.url)).buildEva(c),jorge:async()=>(await Sr(async()=>{const{buildJorge:lt}=await import("./index-Bi6ftmRR.js");return{buildJorge:lt}},__vite__mapDeps([15,1,2,4,5,8,9,6,7,10,11,12,13,14]),import.meta.url)).buildJorge(c),coast:async()=>(await Sr(async()=>{const{buildCoast:lt}=await import("./index-ChsBxlnA.js");return{buildCoast:lt}},__vite__mapDeps([16,1,2,8,4,5,9,6,7,10,11,12,17,18,13,14]),import.meta.url)).buildCoast(c)},T={},E=async lt=>{const Et=T[lt];if(Et)return Et;const Bt=await P[lt](),Ut=Bt.walkable;return Bt.walkable=(Jt,D0)=>Ut(Jt,D0)||du(lt,Jt,D0),T[lt]=Bt};let _=await E(t);r.setAirBoxes(_.airs),l.shadowMap.needsUpdate=!0;const I=new eu({walkable:(lt,Et)=>_.walkable(lt,Et),groundY:(lt,Et)=>_.groundY(lt,Et),slide:(lt,Et)=>{var Bt;return(Bt=_.slide)==null?void 0:Bt.call(_,lt,Et)}});function G(lt=!1){var Jt;const Et=t==="elena"&&(f>0?I.x>-103||I.z<-15:I.x>-95||I.z<-25),Bt=f===2?I.z>22&&I.x>-48:I.z>28&&I.x>-42,Ut=Et?Bt?2:1:0;Ut!==f&&(f=Ut,H0.uSkyWarm.value!==v()?k():g()),(Jt=_.sections)!=null&&Jt.update(I.x,I.z,lt)&&(l.shadowMap.needsUpdate=!0)}const q=new ou(_.emitters);q.setEnabled(a.value.sound);let R=Ko[t].bounds?Ko[t].views.find(lt=>lt.id===o):B5(e.cam)??lu(e.cam)??null;const D=(lt,Et=!0)=>{I.teleport(lt.x,lt.z,lt.yaw,lt.pitch,lt.y),G(!0);const Bt=lt.time??"golden";Et&&(r.viewEV=lt.ev??0);const Ut=lt.sunEl??NaN,Jt=lt.sunAz??NaN;Et&&(m=lt.warm??0);const D0=Et?v():H0.uSkyWarm.value,pe=!(Object.is(ns.el,Ut)&&Object.is(ns.az,Jt))||D0!==H0.uSkyWarm.value;if(H0.uSkyWarm.value=D0,Et&&(i=lt.shafts??1,r.shaftGain=(a.value.time==="golden"?3.45:1)*i,ns.el=Ut,ns.az=Jt),Et&&(!e.time&&a.value.time!==Bt||pe)){e.time||(a.value.time=Bt),k();const ee=document.getElementById("s-time");ee&&(ee.value=Bt)}if(r.glareWorld=null,r.glareAmt=0,Et&&lt.glare){I.apply(d,0,0),d.updateMatrixWorld();const j0=new et(lt.glare[0]*2-1,lt.glare[1]*2-1,.5).unproject(d).sub(d.position).normalize();r.glareWorld=d.position.clone().addScaledVector(j0,11),r.glareAmt=lt.glare[2]}const ke=fe("compare");ke.src="photos-ref/"+lt.photo+".jpg"};D(R??n(),!!R);const j=n5(location.search),W=!!j&&_.walkable(j[0],j[1]);W&&(I.teleport(...j),r.glareWorld=null,r.glareAmt=0,G(!0));for(const lt of document.querySelectorAll(".to-base")){const Et=()=>{lt.href=oi(I,(R==null?void 0:R.id)??null)};for(const Bt of["pointerdown","contextmenu","focus","click"])lt.addEventListener(Bt,Et)}I.apply(d,0,0),Ga(.92,"Compiling shaders"),await l.compileAsync(c,d),Ga(1,"Ready"),fe("loader").hidden=!0;let C=e.autostart||!e.hud?"play":"title",O=!!R&&(!e.hud||e.autostart)&&!e.hud;const F=new Set,V={move:new De,run:!1,crouch:!1,lookDX:0,lookDY:0};let U=!1,$=!1;const H={id:-1,x:0,y:0,cx:0,cy:0},at={id:-1,x:0,y:0};let rt=!1,wt=0,Tt=0;const Rt=.0022,t0=fe("hud"),mt=fe("panel"),n0=fe("title"),h0=lt=>{const Et=fe("toast");Et.textContent=lt,Et.classList.add("show"),clearTimeout(h0.h),h0.h=window.setTimeout(()=>Et.classList.remove("show"),1800)};let jt;const Mt=lt=>{C=lt,jt==null||jt.setEnabled(lt==="play"&&e.hud),n0.hidden=lt!=="title",t0.hidden=lt==="title"||!e.hud,mt.hidden=lt!=="pause",lt!=="play"&&document.pointerLockElement&&document.exitPointerLock()};Mt(C),j&&!W&&h0("You can't stand at that spot in Afterlight yet");const d0=()=>{C==="play"&&a.value.sound&&q.start()};window.addEventListener("click",d0),window.addEventListener("pointerdown",d0),window.addEventListener("touchend",d0,{passive:!0});const Kt=()=>{if(!(Sa||!e.hud))try{const lt=s.requestPointerLock();lt&&typeof lt.catch=="function"&&lt.catch(()=>{})}catch{}};fe("explore").addEventListener("click",()=>{O=!1,Mt("play"),Kt()});const Lt=()=>Mt("pause");fe("title-gear").addEventListener("click",Lt),fe("btn-pause").addEventListener("click",Lt),fe("panel-close").addEventListener("click",()=>Mt(n0.hidden||C!=="title"?"play":"title")),fe("btn-resume").addEventListener("click",()=>{Mt("play"),Kt()}),fe("btn-restart").addEventListener("click",()=>{D(n()),Mt("play"),Kt(),h0(Ko[t].restart)}),document.addEventListener("pointerlockchange",()=>{!document.pointerLockElement&&C==="play"&&!Sa&&!(jt!=null&&jt.isBusy())&&Mt("pause")}),s.addEventListener("click",()=>{C==="play"&&!document.pointerLockElement&&Kt()}),window.addEventListener("keydown",lt=>{var Et,Bt;jt!=null&&jt.isBusy()||(lt.repeat||d0(),F.add(lt.code),lt.code==="Escape"&&(C==="pause"?(Mt("play"),Kt()):C==="play"&&Mt("pause")),C==="play"&&(lt.code==="KeyF"&&!lt.shiftKey&&(a.set("flashlight",!a.value.flashlight),h0(a.value.flashlight?"Torch on":"Torch off")),lt.code==="KeyF"&&lt.shiftKey&&((Bt=(Et=document.documentElement).requestFullscreen)==null||Bt.call(Et)),lt.code==="KeyG"&&(a.set("bounce",!a.value.bounce),h0(a.value.bounce?"Bounced light on":"Bounced light off")),lt.code==="KeyC"&&(U=!U),lt.code==="KeyP"&&kt()))}),window.addEventListener("keyup",lt=>F.delete(lt.code)),window.addEventListener("blur",()=>F.clear()),document.addEventListener("mousemove",lt=>{C==="play"&&(document.pointerLockElement===s?(V.lookDX+=lt.movementX*Rt,V.lookDY+=lt.movementY*Rt):rt&&(V.lookDX+=(lt.clientX-wt)*Rt*1.4,V.lookDY+=(lt.clientY-Tt)*Rt*1.4,wt=lt.clientX,Tt=lt.clientY))}),s.addEventListener("mousedown",lt=>{rt=!0,wt=lt.clientX,Tt=lt.clientY}),window.addEventListener("mouseup",()=>rt=!1);const Qt=fe("stick"),Nt=Qt.querySelector("i");Qt.addEventListener("touchstart",lt=>{const Et=lt.changedTouches[0],Bt=Qt.getBoundingClientRect();H.id=Et.identifier,H.cx=Bt.left+Bt.width/2,H.cy=Bt.top+Bt.height/2,H.x=(Et.clientX-H.cx)/(Bt.width/2),H.y=(Et.clientY-H.cy)/(Bt.height/2),lt.preventDefault()},{passive:!1});const Y=lt=>{for(const Et of Array.from(lt.changedTouches))if(Et.identifier===H.id){const Bt=Qt.getBoundingClientRect();let Ut=(Et.clientX-H.cx)/(Bt.width/2),Jt=(Et.clientY-H.cy)/(Bt.height/2);const D0=Math.hypot(Ut,Jt);D0>1&&(Ut/=D0,Jt/=D0),H.x=Ut,H.y=Jt,Nt.style.transform="translate("+Ut*34+"px,"+Jt*34+"px)"}else Et.identifier===at.id&&(V.lookDX+=(Et.clientX-at.x)*.0048,V.lookDY+=(Et.clientY-at.y)*.0048,at.x=Et.clientX,at.y=Et.clientY);lt.preventDefault()},K=lt=>{for(const Et of Array.from(lt.changedTouches))Et.identifier===H.id&&(H.id=-1,H.x=H.y=0,Nt.style.transform=""),Et.identifier===at.id&&(at.id=-1)};s.addEventListener("touchstart",lt=>{if(C!=="play")return;const Et=lt.changedTouches[0];at.id<0&&(at.id=Et.identifier,at.x=Et.clientX,at.y=Et.clientY),lt.preventDefault()},{passive:!1}),window.addEventListener("touchmove",Y,{passive:!1}),window.addEventListener("touchend",K),window.addEventListener("touchcancel",K),fe("btn-crouch").addEventListener("click",()=>U=!U),fe("btn-run").addEventListener("click",()=>{$=!$,fe("btn-run").classList.toggle("on",$)}),fe("btn-torch").addEventListener("click",()=>a.set("flashlight",!a.value.flashlight));const tt=[["exposure",lt=>(lt>=0?"+":"")+lt.toFixed(1)+" EV"],["bodycam",lt=>Math.round(lt*100)+"%"],["motion",lt=>Math.round(lt*100)+"%"],["sharpness",lt=>Math.round(lt*100)+"%"]];for(const[lt,Et]of tt){const Bt=fe("s-"+lt),Ut=fe("o-"+lt);Bt.value=String(a.value[lt]),Ut.textContent=Et(Number(Bt.value)),Bt.addEventListener("input",()=>{a.set(lt,Number(Bt.value)),Ut.textContent=Et(Number(Bt.value))})}const nt=fe("s-quality"),gt=()=>nt.querySelectorAll("button").forEach(lt=>lt.classList.toggle("on",lt.dataset.q===a.value.quality));gt(),nt.querySelectorAll("button").forEach(lt=>lt.addEventListener("click",()=>{const Et=lt.dataset.q;a.set("quality",Et),r.setQuality(ts[Et]),y(),k(),gt(),h0(ts[Et].label)}));const J=fe("s-time");J.value=a.value.time,J.addEventListener("change",()=>{a.set("time",J.value),k()});const pt=[["t-bounce","bounce"],["t-shafts","shafts"],["t-reflections","reflections"],["t-flashlight","flashlight"],["t-sound","sound"],["t-grain","grain"]];for(const[lt,Et]of pt){const Bt=fe(lt);Bt.checked=!!a.value[Et],Bt.addEventListener("change",()=>a.set(Et,Bt.checked))}a.on((lt,Et)=>{for(const[Bt,Ut]of pt)Ut===Et&&(fe(Bt).checked=!!lt[Ut]);Et==="sound"&&(q.setEnabled(lt.sound),lt.sound&&q.start())});const _t=fe("photo-views");for(const lt of[...Fc,...lr,...cl,...rl,...al]){const Et=document.createElement("button");Et.innerHTML="<b>"+lt.id+"</b>"+lt.label,Et.title=lt.note+" ("+lt.photo+")",Et.addEventListener("click",()=>{Mt("play"),Kt();const Bt=Object.keys(Ko).find(Ut=>Ko[Ut].views.includes(lt));Bt===t?D(lt):Ot(Bt,()=>D(lt))}),_t.appendChild(Et)}const yt=fe("t-compare");yt.addEventListener("change",()=>fe("compare").hidden=!yt.checked);const kt=()=>{r.render(c,d,{time:performance.now()/1e3,dt:1/60});const lt=s.toDataURL("image/jpeg",.92),Et=document.createElement("a"),Bt=new Date,Ut=Jt=>String(Jt).padStart(2,"0");Et.download="villacana-"+Bt.getFullYear()+"-"+Ut(Bt.getMonth()+1)+"-"+Ut(Bt.getDate())+"T"+Ut(Bt.getHours())+"-"+Ut(Bt.getMinutes())+"-"+Ut(Bt.getSeconds())+".jpg",Et.href=lt,Et.click(),h0("Still saved")};fe("btn-save").addEventListener("click",kt),e.hud&&(jt=t5({source:"afterlight",scene:c,camera:d,canvas:s,ignoreObject:p.dome,standing:()=>({position:[I.x,I.y,I.z],view:"first"}),links:()=>({openUrl:new URL(s5(I,(R==null?void 0:R.id)??null),location.href).href,inspectUrl:new URL(oi(I,(R==null?void 0:R.id)??null),location.href).href}),resetInput:()=>{F.clear(),rt=!1,H.id=at.id=-1,H.x=H.y=0},draw:()=>r.render(c,d,{time:performance.now()/1e3,dt:1/60}),onBusyChange:lt=>{lt&&document.pointerLockElement&&document.exitPointerLock()}}),jt.setEnabled(C==="play")),window.addEventListener("resize",y);const At=fe("veil");let Xt=!1,Ft=0;const a0=lt=>new Promise(Et=>setTimeout(Et,lt)),s0=async(lt,Et)=>{if(!Xt){Xt=!0,Ft=performance.now(),At.textContent=lt,At.classList.add("on");try{await a0(200),await Et()}finally{Xt=!1,At.classList.remove("on")}}},Ot=(lt,Et,Bt)=>s0(T[lt]?"":"Opening "+Ko[lt].name,async()=>{let Ut;try{const Jt=!T[lt];Ut=await E(lt),Jt&&q.add(Ut.emitters)}catch(Jt){console.warn("Could not open "+lt,Jt),Bt==null||Bt(),h0("Could not open "+Ko[lt].name+". Check your connection");return}c.remove(_.group),c.add(Ut.group),_=Ut,t=lt,R=n(),f=0,r.glareWorld=null,r.glareAmt=0,r.setAirBoxes(_.airs),k(),Et(),G(!0),I.apply(d,0,0),await l.compileAsync(c,d),l.shadowMap.needsUpdate=!0}),o0=(lt,Et)=>I.teleport(lt,Et,I.yaw*180/Math.PI,I.pitch*180/Math.PI),x0=()=>{if(Xt)return;const lt=fu(t,I.x,I.z);if(lt){Ot(lt.to,()=>o0(...lt.spot),()=>o0(...lt.back));return}const Et=uu(t,I.x,I.z,I.yaw);Et&&s0("",()=>o0(...Et))};let b0=performance.now(),U0=0,T0=0,e0=0,u0=0,m0="",f0=0;const l0={camera:d,pipeline:r,scene:c,store:a,player:I,frames:0,fps:0,openPanel:Lt,goHero:D,get world(){return _},get region(){return t},get moving(){return Xt},builds:()=>T};window.__pilot=l0;const _0=lt=>{const Et=Math.min(.1,(lt-b0)/1e3);if(b0=lt,Xt&&At.classList.contains("on")&&lt-Ft>200){requestAnimationFrame(_0);return}const Bt=lt/1e3;H0.uTime.value=Bt;const Ut=a.value;if(H0.uBounce.value+=((Ut.bounce?1:0)-H0.uBounce.value)*Math.min(1,Et*6),h.intensity=Ut.flashlight?14:0,Xt)I.speed=0;else if(C==="play"&&!O){const Jt=D0=>F.has(D0)?1:0;V.move.set(Jt("KeyD")-Jt("KeyA")+H.x,Jt("KeyW")+Jt("ArrowUp")-Jt("KeyS")-Jt("ArrowDown")-H.y),V.lookDX+=(Jt("ArrowRight")-Jt("ArrowLeft"))*Et*1.8,V.run=F.has("ShiftLeft")||F.has("ShiftRight")||$||Math.hypot(H.x,H.y)>.95,V.crouch=U,I.update(Et,V,Ut.motion),x0()}else C==="title"&&(V.lookDX=Math.sin(Bt*.15)*6e-4,V.lookDY=0,V.move.set(0,0),I.update(Et,V,Ut.motion));if(V.lookDX=0,V.lookDY=0,I.apply(d,O?0:Ut.motion,Bt),G(),p.follow(d),q.update(d.position.x,d.position.y,d.position.z,I.yaw,_.coverAt(I.x,I.z),Bt),C==="play"&&e.hud){const Jt=Ko[t].place??mu(I.x,I.z);Jt!==m0&&(m0=Jt,f0=Bt,fe("place").textContent=Jt),fe("place").style.opacity=Bt-f0<3.5?"1":"0"}_.motes.group.visible=Ut.shafts,_.motes.bind(w,r.height/(2*Math.tan(d.fov*Math.PI/360))),r.render(c,d,{time:Bt,dt:Et}),U0++,u0++,e0+=Et,e0>1&&(T0=u0/e0,u0=0,e0=0),l0.frames=U0,l0.fps=Math.round(T0),requestAnimationFrame(_0)};I.onStep=lt=>q.step(_.surfaceAt(I.x,I.z),lt,V.crouch),requestAnimationFrame(_0)}vu().catch(e=>_c(String(e&&e.message?e.message:e)));export{I0 as M,sl as a,Kf as b,su as c,Ba as d,G2 as e,Of as f,Uf as g,be as h,Xo as i,Su as l,v0 as m,vr as p,qt as r,w0 as t,ue as x};
