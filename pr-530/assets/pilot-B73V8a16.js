const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./index-DgA3NuHn.js","./materials-Dvzf4dmY.js","./asset-DmZE65Zp.js","./RoundedBoxGeometry-DoGbLRsT.js","./play-notes-store-Dtt7WVTn.js","./geom-nXPzhRTs.js","./materials-D5kv4izA.js","./slice-buildings-BobFZP9t.js","./main-pool-lawn-CGpxHyQV.js","./silvia-paving-kmdPpt0Q.js","./catalog-DkuNQWCz.js","./notes-tool-6mYeTOyD.js","./notes-tool-9mmj261b.css","./modulepreload-polyfill-B5Qt9EMX.js","./site-links-BFOZq_-j.js","./index-ByO-VDRZ.js","./index-CKKTa0G7.js","./ground_plan_main_pool-W1BQ2W4-.js","./dali_car_park_details-DQen9Os7.js"])))=>i.map(i=>d[i]);
var O2=Object.defineProperty;var H2=(t,o,e)=>o in t?O2(t,o,{enumerable:!0,configurable:!0,writable:!0,value:e}):t[o]=e;var m0=(t,o,e)=>H2(t,typeof o!="symbol"?o+"":o,e);import"./modulepreload-polyfill-B5Qt9EMX.js";import{M as vc,N as de,O as Po,P as Ra,Q as Wi,s as Y2,R as Fn,I as ca,S as X2,T as Ds,U as oo,V as Ja,m as Qs,W as Mn,X as Ur,n as io,Y as Ri,Z as co,$ as Pa,a0 as Z2,a1 as Lo,a2 as He,a3 as gc,a4 as dr,a5 as Ca,a6 as $r,a7 as Tn,a8 as Ci,a9 as Li,aa as K2,ab as Fi,ac as Br,ad as J2,ae as Q2,af as P1,ag as Or,ah as Ce,ai as I1,aj as In,q as tl,L as el,_ as fr}from"./play-notes-store-Dtt7WVTn.js";import{C as j0,V as Wo,a as tt,D as ol,R as wc,H as X1,B as Ro,F as Se,O as nl,S as xc,M as H0,b as bc,W as Ni,L as Oa,c as Me,d as Ye,U as Hr,e as sl,f as al,N as rl,g as cl,P as il,h as ll,i as hl,j as J0,I as on,k as dl,l as fl,m as ul,n as pl,o as Cs,p as Vi,q as Ui,r as ml,s as vl,t as lo,G as no,u as Qa,v as Fc,w as yc,x as ls,Q as Nn,y as Jn,z as gl,A as wl,E as Mc,J as uo,K as xs,T as _1,X as Z1,Y as Nc,Z as ia,_ as Yo,$ as vn,a0 as Yr,a1 as xl,a2 as hs,a3 as ts,a4 as $i,a5 as Vc,a6 as bl,a7 as yl,a8 as Ml,a9 as kl,aa as zl,ab as Sl}from"./materials-Dvzf4dmY.js";import{c as go,d as En,a as Ao,b as K1,e as As,p as Pl,f as ur,g as es,l as Uc,h as Il,i as k1,m as _l}from"./notes-tool-6mYeTOyD.js";import{a as Al}from"./asset-DmZE65Zp.js";import{m as Gl,r as Tl,b as $c,a as El}from"./site-links-BFOZq_-j.js";import"./geom-nXPzhRTs.js";function zo(t){let o=0;for(let e=0;e<t.length;e++){const n=t[e],s=t[(e+1)%t.length];o+=n[0]*s[1]-s[0]*n[1]}return o/2}function We(t,o,e){let n=!1;for(let s=0,a=e.length-1;s<e.length;a=s++){const r=e[s][0],h=e[s][1],f=e[a][0],p=e[a][1];h>o!=p>o&&t<(f-r)*(o-h)/(p-h)+r&&(n=!n)}return n}function kc(t,o,e,n,s,a){const r=s-e,h=a-n,f=r*r+h*h;let p=f>0?((t-e)*r+(o-n)*h)/f:0;return p=Math.max(0,Math.min(1,p)),Math.hypot(t-(e+p*r),o-(n+p*h))}function $o(t,o,e){let n=1/0;for(let s=0;s+1<e.length;s++)n=Math.min(n,kc(t,o,e[s][0],e[s][1],e[s+1][0],e[s+1][1]));return n}function zc(t){let o=1/0,e=1/0,n=-1/0,s=-1/0;for(const a of t)o=Math.min(o,a[0]),e=Math.min(e,a[1]),n=Math.max(n,a[0]),s=Math.max(s,a[1]);return[o,e,n,s]}function js(t){let o=0,e=0;for(const n of t)o+=n[0],e+=n[1];return[o/t.length,e/t.length]}function ae(t,o){const e=Math.hypot(o[0],o[1]),n=o[0]/e,s=o[1]/e;return{ox:t[0],oz:t[1],ax:n,az:s,cx:-s,cz:n}}function R0(t,o,e){const n=o-t.ox,s=e-t.oz;return[n*t.ax+s*t.az,n*t.cx+s*t.cz]}function pt(t,o,e){return[t.ox+t.ax*o+t.cx*e,t.oz+t.az*o+t.cz*e]}const Ue=(t,o,e)=>Math.max(o,Math.min(e,t)),ct=(t,o,e)=>t+(o-t)*e,_n=(t,o,e)=>{const n=Ue((e-t)/(o-t),0,1);return n*n*(3-2*n)},Eo={axis:vc.axis,apron:{pitch:.4,crossPhase:.92,edge:1.035},lane:{pitch:.36,crossPhase:.72,edge:.835},slot:10.1,slotHalfBand:.082,crossing:11.5,crossingHalfBand:.056,aggregate:.115,miguelInset:.84},pe={origin:[-167.692,120.859],along:[28.143,-17.024],end:34.56219260415519,clay:{pitch:.43,halfJoint:.014,halfBand:.86,phase:-.08},porch:{pitch:.225,halfJoint:.004,insert:.034},face:{lane:0,porch:1,tread:2},drains:[.45,26.08],drainHalfWidth:.066,blendStart:32,gate:3.45,ramp:{pitch:.42,halfJoint:.0045,crossPhase:.19,end:de.end,stoneFrom:de.across[0]}},Bc={along:8*pe.ramp.pitch-pe.gate,across:2*pe.ramp.pitch-(pe.ramp.crossPhase+1.5*pe.ramp.pitch)},f0=t=>Number.isInteger(t)?t.toFixed(1):String(t),{axis:Oc,apron:pr,lane:mr}=Eo,Bi=`
vec2 cervantesPosition(vec2 p) {
  vec2 axis = normalize(vec2(${Oc.along.map(f0)}));
  vec2 d = p - vec2(${Oc.origin.map(f0)});
  return vec2(dot(d,axis),dot(d,vec2(-axis.y,axis.x)));
}
vec2 cervantesGrid(vec2 w, out float pitch, out float edge) {
  bool apron = w.x < ${f0(Eo.crossing)};
  pitch = apron ? ${f0(pr.pitch)} : ${f0(mr.pitch)};
  edge = (apron ? ${f0(pr.edge)} : ${f0(mr.edge)}) - abs(w.y);
  return vec2(w.x - (apron ? ${f0(Eo.slot)} : ${f0(Eo.crossing)}),
              w.y + (apron ? ${f0(pr.crossPhase)} : ${f0(mr.crossPhase)}));
}
bool cervantesBreak(vec2 w) {
  return abs(w.x-${f0(Eo.slot)}) < ${f0(Eo.slotHalfBand)}
      || abs(w.x-${f0(Eo.crossing)}) < ${f0(Eo.crossingHalfBand)}
      || w.x > 44.08 || w.x < 2.10;
}
`,{clay:Hc,ramp:ql,porch:Yc}=pe,Dl=`
vec2 evaGrid(vec2 p, float approach) {
  vec2 lane = p + vec2(${f0(Hc.phase)},0.);
  vec2 landing = (p + vec2(${f0(Bc.along)},${f0(Bc.across)}))
                  * (${f0(Hc.pitch)}/${f0(ql.pitch)});
  return mix(lane,landing,approach);
}
vec3 porchInsert(vec3 clay, vec2 cell, float fw) {
  vec2 q = ${f0(Yc.pitch/2)} - abs(cell);
  float r = max(q.x,q.y);
  if (r >= ${f0(Yc.insert)}) return clay;
  float motif = 1.-smoothstep(.002,.003+fw,abs(q.x-q.y));
  float blue = max(motif,step(.022,r)*(1.-step(.027,r)));
  return mix(vec3(.85,.82,.69),vec3(.027,.115,.32),blue);
}
`,Sc=`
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
`,zs=ae(Eo.axis.origin,Eo.axis.along),Oo=(t,o)=>R0(zs,t,o),he=(t,o)=>pt(zs,t,o),Oi=30,jl=ae(go.foot,[go.toward[0]-go.foot[0],go.toward[1]-go.foot[1]]),Pc=t=>pt(jl,Oi,-t),J1=Oo(...Pc(0))[0],la=[[2,.85],[6.4,.95],[Eo.slot,.57],[Eo.crossing,.57],[J1,.6]];function ta(t){for(let o=1;o<la.length;o++){const[e,n]=la[o-1],[s,a]=la[o];if(t<=s)return n+(a-n)*Math.max(0,(t-e)/(s-e))}return .6}function Wl(t,o){const[e,n]=Oo(t,o);return e>=2&&e<J1&&Math.abs(n)<1.15?ta(e):void 0}function Rl(t,o){const[e,n]=Oo(t,o);return e>=2.2&&e<J1+.35&&Math.abs(n)<(e<=11.45?.78:.69)}function Xr(t,o){const[e,n]=Oo(t,o);return e<25.6&&Math.abs(n)<2.3}function Cl(t,o){const[e,n]=Oo(t,o);return e>14&&e<25.7&&n>0&&n<2.25}function Ll(t,o){const[e,n]=Oo(t,o);return n>0&&n<1.25&&(Math.abs(e-17.48)<.93&&n>.67||Math.abs(e-22.83)<.86&&n>.54)}function Fo(t){const o=t.map(e=>e.length);return()=>t.forEach((e,n)=>{e.length=o[n]})}const os={x:-170.47,z:63.99,turn:-45,soil:.6},Hi=-.54,Uo=t=>t+Hi,po={x0:-125,x1:36,z0:-86,z1:103},Fl={x0:-124,x1:-14,z0:-84,z1:52},Nl={x0:-56,x1:36,z0:4,z1:104},[A1,La]=Po.wall.points,Ia=Math.hypot(La[0]-A1[0],La[1]-A1[1]),jo=ae(La,[La[0]-A1[0],La[1]-A1[1]]);function je(t,o){return pt(jo,t,-o)}function Ha(t,o){const[e,n]=R0(jo,t,o);return[e,-n]}const vr=Ra.frame.origin,Xc=Ra.frame.toward,ds=ae(vr,[Xc[0]-vr[0],Xc[1]-vr[1]]);function Wn(t,o){return pt(ds,t,o)}function Vl(t,o){return R0(ds,t,o)}const Q1=t=>{const o=Wi.streets.find(e=>e.id===t);if(!o)throw new Error("Missing street in street_layout.json: "+t);return o.points},ha=Wi.mainParkingRing,G1=Q1("picasso"),Ya=Q1("picasso-beach-lane"),as=Q1("picasso-access"),T1=Q1("bolivia"),Fa=Ya[0],E1=Ya[Ya.length-1],ea=Math.hypot(E1[0]-Fa[0],E1[1]-Fa[1]),oa=ae(Fa,[E1[0]-Fa[0],E1[1]-Fa[1]]);function dn(t,o){return pt(oa,t,-o)}function Yi(t,o){const[e,n]=R0(oa,t,o);return[e,-n]}const da=[[-116,-61.5],[-114.5,-66.5],[-108.5,-72],[-104,-76.5],[-87.5,-84],[-82,-80],[-82,-62.5],[-90,-64.5],[-111.5,-53.8]],wn=[[-62.5,34.5],[-40.5,22.8],[-34,29],[-45,49.5],[-56.5,50]],q1=Po.island.centre,Xi=Po.island.radius,Zc=Math.atan2(-ds.cz,-ds.cx),Kc=Math.atan2(-jo.az,-jo.ax),[gr,Jc]=Po.centreRow.points,Zr=ae(gr,[Jc[0]-gr[0],Jc[1]-gr[1]]),Ul=Math.atan2(Zr.az,Zr.ax),[wr,Qc]=Po.southRow.points,$l=ae(wr,[Qc[0]-wr[0],Qc[1]-wr[1]]),Zi=[...[8,16,26,36,48,58,68].map((t,o)=>{const[e,n]=Wn(t,.35);return{id:`west-n-${o}`,x:e,z:n,angle:Zc,length:4.15,width:1.76,height:1.44+o%3*.08,seed:.12+o*.13}}),...[83,91].map((t,o)=>{const[e,n]=Wn(t,.35);return{id:`west-s-${o}`,x:e,z:n,angle:Zc,length:4.2,width:1.78,height:1.5,seed:.31+o*.27}}),...[6.25,16.25,28.75,41.25,53.75,63.75].map((t,o)=>{const e=o%2===0,[n,s]=pt(Zr,t,e?-2.4:2.4);return{id:`centre-${o}`,x:n,z:s,angle:Ul+(e?Math.PI/2:-Math.PI/2),length:4.2,width:1.78,height:1.45+o%2*.12,seed:.08+o*.17}}),{id:"south-0",x:-46.8,z:25.6,angle:Kc,length:4.25,width:1.8,height:1.52,seed:.22},{id:"south-1",x:-44.2,z:24.3,angle:Kc,length:3.9,width:1.72,height:1.46,seed:.78}],Xa=En.centreRowPalms.items.map(t=>t.at),Bl=[[-36.86,27.53],[-44.13,15.56],[-41.78,14.14],[-34.3,25.97]],Ol=[[-102.6,-65.2],[-100.8,-68.6],[-98,-67.1],[-99.8,-63.7]],Hl=Ao.parterre.corners,Kr=Fn.mouth.bollard;function gt(t,o){let e=Y2(t,o)+Hi;const[n,s]=Oo(t,o);if(n>=122&&n<=130&&Math.abs(s)<=4){const a=Ue((128-n)/5,0,1);e=e+(-.27-e)*a*Ue((4-Math.abs(s))/1.5,0,1)}return e}function Yl(t,o){const[e,n]=Oo(t,o);return!!(e>=123&&e<=143&&Math.abs(n)<=5.5||t>=po.x0&&t<=po.x1&&o>=po.z0&&o<=po.z1&&(We(t,o,ha)||We(t,o,da)||We(t,o,wn)||$o(t,o,as)<=5.5||$o(t,o,G1)<=7.5||$o(t,o,Ya)<=6.5||$o(t,o,T1)<=6))}function Xl(t,o){if(!Yl(t,o))return;let e=gt(t,o);const[n,s]=Ha(t,o);if(n>=-.8&&n<=27){const h=n>=2&&n<=10.2?-2.4:0,f=n>=14?2.6:1.65;s>=h&&s<=f&&(e+=.12*Ue((27-n)/2.2,0,1))}const[a,r]=Yi(t,o);if(a>=0&&a<=ea&&r>=-2.95&&r<=-1.65&&(e+=.12),We(t,o,wn)){const[,h]=R0($l,t,o);if(h>=1.95&&h<=3.25)e+=.28*Ue((h-1.95)/1.3,0,1);else if(h>3.25){const f=Ue((h-3.25)/2.4,0,1);e+=.28*(1-f)+.02*f}}return e}function Zl(t,o,e=.28){for(const n of Zi){const s=t-n.x,a=o-n.z,r=Math.cos(n.angle),h=Math.sin(n.angle),f=s*r+a*h,p=-s*h+a*r;if(Math.abs(f)<n.length*.5+e&&Math.abs(p)<n.width*.5+e)return!0}return!1}function Kl(t,o){if(t<po.x0||t>po.x1||o<po.z0||o>po.z1)return!1;let e=!1;const[n,s]=Oo(t,o);n>=122.3&&n<=141.5&&Math.abs(s)<(n<134?.68:1.55)&&(e=!0),!e&&$o(t,o,as)<=.85&&(e=!0),!e&&(We(t,o,ha)||We(t,o,da))&&(e=!0),!e&&We(t,o,wn)&&(e=!0),!e&&($o(t,o,T1)<=2.3||$o(t,o,G1)<=2.75)&&(e=!0);const[a,r]=Yi(t,o);if(!e&&a>=-1.5&&a<=ea+2.5&&r>=-2.7&&r<=1.65&&(e=!0),!e)return!1;const[h,f]=Ha(t,o);if(h>=-Ia-.25&&h<=.35&&Math.abs(f)<.45)return!1;const[p,v]=Vl(t,o);if(!(p>=74.7&&p<=78.3)&&p>=.5&&p<=105.5&&Math.abs(v-3.2)<.42||Math.hypot(t-q1[0],o-q1[1])<Xi+.35)return!1;for(const[l,c]of Xa)if(Math.hypot(t-l,o-c)<.85)return!1;if(We(t,o,Bl)||We(t,o,Ol)||We(t,o,Hl)||Zl(t,o))return!1;for(const[l,c]of[[-10.1,49.2],[-9.1,50.6]]){const d=t-l,i=o-c,u=d*jo.ax+i*jo.az,b=-d*jo.az+i*jo.ax;if(Math.abs(u)<.78+.28&&Math.abs(b)<.56+.28)return!1}return!(Math.hypot(t-Kr[0],o-Kr[1])<.48)}const Na=93.6,_a=Na-K1.end,le=-.27,Aa=-K1.across[0],bs=K1.risers.map(t=>Na-t),na=71.7,fa=123;function Zs(t,o){return o<Aa?le*bs.filter(e=>t>e).length/bs.length:le*Ue((t-_a)/K1.end,0,1)}function Jl(t,o){const[e,n]=Oo(t,o);return e>=na&&e<=fa&&Math.abs(n)<=.95?Zs(e,n):e>=94.6&&e<=96.6&&n>=-2&&n<-.95?le:Xl(t,o)}function Ql(t,o){const[e,n]=Oo(t,o);return e>=64&&e<=fa+.25&&Math.abs(n)<(e<71.7?.56:.61)||e>=94.85&&e<=96.35&&n>-1.76&&n<0||Kl(t,o)}function xr(t,o){const[e,n]=he(t,o);return{x:e,z:n}}const th=[[26,-.45,1.5],[29.7,-.45,1.5]],Xn=ae(ca.center,ca.forward),Rn=(t,o)=>pt(Xn,t,o),Ki=(t,o)=>R0(Xn,t,o),{beds:eh,openings:oh,doorway:br,paving:Jr}=X2,Qr=[...Jr.sections,...th],ua=Qr.slice(1).flatMap(([t,o,e],n)=>{const[s,a,r]=Qr[n];return s<t?[{a:s,b:t,l:a,r:o,t:r,s:e}]:[]});function ti(t,o){if(o<96||o>131||t<-132||t>-110)return!1;const[e,n]=Ki(t,o),s=.23;if(e<-7.6||e>Qr.at(-1)[0]-s)return!1;if(e<.35)return Math.abs(n)<ca.opening/2-s;const a=ua.find(h=>e<=h.b),r=(e-a.a)/(a.b-a.a);return n>a.l+(a.r-a.l)*r+s&&n<a.t+(a.s-a.t)*r-s}const Ji=oh.map(t=>{const[o,e]=t.facade,n=e[0]-o[0],s=e[1]-o[1],a=ae(o,[n,s]);return{...t,frame:a,mid:Math.hypot(n,s)*t.at}}),Xe=ae([...pe.origin],[...pe.along]),Ne=pe.end,Ga=[0,10,18,20.78,22.212226,23.61,29.5,Ne],Co=t=>-.88552083*Math.max(0,(t-29.5)/(Ne-29.5)),kn=(t,o=0)=>pt(Xe,t,o+Co(t)),yr=[.81,.8,.61,.6,.6,.6,.55,.5+.1*(pe.gate-pe.ramp.end)/13.2];function be(t){const o=Math.max(1,Ga.findIndex(e=>e>=t));return yr[o-1]+(yr[o]-yr[o-1])*(t-Ga[o-1])/(Ga[o]-Ga[o-1])}function tr(t,o){const[e,n]=R0(Xe,t,o);return[e,n-Co(e)]}function nh(t,o){const[e,n]=tr(t,o);if(Math.abs(e-22.212226)<.77&&n>=-2.1&&n<-1)return .6;if(e>=-1e-7&&e<=Ne&&Math.abs(n)<=1)return be(e)}function sh(t,o){const[e,n]=tr(t,o);if(!(e<-.5||e>Ne||Math.abs(n)>1.5))return Math.abs(e-22.212226)<.77&&n<-.74?!0:e>=-1e-7&&Math.abs(n)<(e>Ne-.45?.61:.77)}const ah=[[11.48,34.21,-3.5,.1],[24.2,32.94,.1,3.4]].map(([t,o,e,n])=>[[t,e],[o,e],[o,n],[t,n]].map(([s,a])=>pt(Xe,s,a)));function rh(t,o){const[e,n]=R0(Xe,t,o);return e>11&&e<34.6&&n>-4.2&&n<5.4}const ch=[[2706,4.2,59,-13,"Eva gardens"],[2708,21.7,62,-10,"Timber gate"],[2709,28.6,17,-23,"Eva porch"],[2710,31.6,49,-12,"Pool approach"],[2549,21,239,-11,"Toward Dalí"]].map(([t,o,e,n,s])=>{const[a,r]=kn(Number(o));return{id:"W2-"+t,label:String(s),photo:"IMG_"+t,x:a,z:r,yaw:Number(e),pitch:Number(n),fov:68,ev:.64,note:"Estimated framing on Calle Eva west"}}),ih=[{s:11.45,c:-2.34,y:2.29,nx:-Xe.ax,nz:-Xe.az},{s:26.68,c:1.04,y:2.03,nx:-Xe.cx,nz:-Xe.cz}].map(({s:t,c:o,y:e,nx:n,nz:s})=>{const[a,r]=pt(Xe,t,o);return{x:a,y:e,z:r,nx:n,nz:s,w:.69,text:"CALLE EVA"}}),Ta={x0:-186,x1:-117,z0:10,z1:126},lh={x0:-250,x1:-100,z0:-20,z1:140},hh=36.4552,dh=-5.05,[fh,uh]=Rn(-1.45,0),[ph,mh]=Rn(12,.14),Ic=[{id:"H1",label:"Calle Elena",photo:"IMG_2520",x:-155.33,z:38.82,yaw:240.29,pitch:-10,fov:65,shafts:.32,ev:.45,note:"Covered walkway from the portal steps, looking west to the arch"},{id:"H2",label:"Portal steps",photo:"IMG_2459",x:-153.56,z:38.15,yaw:240.29,pitch:-21,fov:65,shafts:.32,ev:.45,note:"White-nosed steps and the red ramp at the walkway portal"},{id:"H3",label:"Junction",photo:"IMG_2540",x:-146.3,z:53.25,yaw:239,pitch:0,fov:62,ev:.2,note:"Elena/Cervantes junction, looking west along Cervantes"},{id:"H4",label:"Calle Miguel",photo:"IMG_2541",x:-170.18,z:70.26,yaw:162,pitch:-5,fov:62,ev:.45,note:"Inside the Calle Miguel covered passage"},{id:"H5",label:"Calle Miguel arch",photo:"IMG_2544",x:-168.75,z:74.6,yaw:342,pitch:2,fov:62,sunEl:29,sunAz:12,ev:.25,shafts:2,glare:[.385,.5,.6],note:"Looking back north through the Calle Miguel arch"},{id:"H6",label:"Elena north",photo:"IMG_2974",x:-152.5,z:40.9,yaw:330,pitch:0,fov:62,note:"Calle Elena from the walkway mouth toward the north pool"},{id:"H7",label:"Grille",photo:"IMG_2461",x:-149.75,z:43.65,yaw:238,pitch:-2,fov:62,note:"Green twisted-iron grille and shutters at hand distance"},{id:"H8",label:"North pool",photo:"IMG_2204",x:-183.1,z:24.6,yaw:78,pitch:-7,fov:62,sunEl:15,sunAz:215,warm:.28,ev:-.1,note:"North pool from the west deck: open water, stone coping and sunlit houses beyond"},{id:"H9",label:"Elena doorways",photo:"IMG_2537",x:-158.1,z:42.68,yaw:330.29,pitch:-13,fov:62,shafts:.32,ev:.45,note:"Across the hallway from one recessed entrance to its opposite"},{id:"H10",label:"Pool garden gate",photo:"IMG_3165",x:-157.55,z:31.29,yaw:330,pitch:-7,fov:62,ev:.3,note:"Open iron gates from Calle Elena onto the stone path"},{id:"H11",label:"Cervantes steps",photo:"IMG_2286",x:-151.8,z:56.7,yaw:239,pitch:-11,fov:62,ev:.25,note:"Three risers and the ramp towards Miguel"},{id:"H12",label:"Elena corner",photo:"IMG_2800",x:-145.35,z:52.76,yaw:308,pitch:-4,fov:62,ev:.3,note:"Fan palms and street tiles at the turn into Elena"},{id:"H13",label:"Miguel inner lane",photo:"IMG_2544",x:-168.75,z:74.6,yaw:155,pitch:-6,fov:62,ev:.25,note:"From the passage towards the inner lane"},{id:"H14",label:"Elena south",photo:"IMG_2330",x:-153.55,z:58.01,yaw:148,pitch:-7,fov:62,ev:.24,note:"From the Cervantes junction past the two lawns towards the middle pool"},{id:"H15",label:"Middle pool entrance",photo:"IMG_2331",x:-138.37,z:82.54,yaw:145,pitch:-6,fov:62,ev:.22,note:"Elena through the open pergola onto stone paving"},{id:"H16",label:"Middle pool",photo:"IMG_2195",x:-136.5,z:93,yaw:78,pitch:-11,fov:62,sunEl:26,sunAz:228,note:"From the west path across the water"},{id:"H17",label:"North pool garden",photo:"IMG_2204",x:-170,z:21.5,yaw:278,pitch:-12,fov:62,sunEl:24,sunAz:213,note:"From the lawn looking west over the north pool"},{id:"H18",label:"Miguel turn",photo:"IMG_2469",x:-168.25,z:66.52,yaw:198,pitch:-3,fov:62,ev:.26,note:"Approach to the passage from Cervantes"},{id:"H19",label:"Miguel courtyard",photo:"IMG_2546",x:-156.5,z:95.9,yaw:149,pitch:-4,fov:62,ev:.34,note:"The second arch, estimated from the courtyard outline and photo pins"},{id:"H20",label:"Eva steps",photo:"IMG_2333",x:-133.55,z:99.15,yaw:239,pitch:-11,fov:62,note:"From the middle pool towards the stone steps and open gate"},{id:"H21",label:"Elena lawn corner",photo:"IMG_2342",x:-152.46,z:58.47,yaw:229,pitch:-47,fov:62,ev:.42,time:"midday",note:"Look across the drain towards the rounded lawn rim"},{id:"H22",label:"Elena ramp detail",photo:"IMG_2328",x:-152.11,z:57.02,yaw:239,pitch:-22,fov:65,ev:.42,time:"midday",note:"Tile courses, inspection covers and the three steps"},{id:"W1",label:"Cervantes west",photo:"IMG_2468",x:-169.79521,z:67.423385,yaw:239.2,pitch:-11,fov:62,ev:.25,time:"midday",note:"Estimated view along Cervantes"},{id:"W1E",label:"Cervantes east",photo:"IMG_2274",x:-180.18272,z:73.824325,yaw:59,pitch:-8,fov:62,ev:.25,time:"midday",note:"Estimated view along Cervantes"},{id:"D2",label:"Pintor Dalí south",photo:"IMG_2269",x:-194.62,z:82.22,yaw:153.53,pitch:-8,fov:62,time:"midday",note:"From Cervantes toward Eva, estimated along the aisle"},{id:"D2R",label:"Pintor Dalí north",photo:"IMG_2270",x:-174.072065,z:123.487328,yaw:333.53,pitch:-9,fov:62,time:"midday",note:"From the Eva turn back toward Cervantes"},{id:"D2E",label:"Eva turn",photo:"IMG_2552",x:-171.9,z:123.35,yaw:59,pitch:-16,fov:62,time:"midday",note:"Looking into Eva past the last bay, estimated"},...ch,{id:"E1",label:"Alberto approach",photo:"IMG_2449",...xr(89,0),yaw:59.2,pitch:-22,fov:62,time:"midday",note:"Reverse approach down Cervantes, estimated"},{id:"E1R",label:"Alberto steps",photo:"IMG_2448",...xr(97,0),yaw:239.2,pitch:-20,fov:62,time:"midday",note:"Two steps beside the tiled ramp, estimated"},{id:"E1S",label:"Cervantes seat",photo:"IMG_3203",...xr(122,.48),yaw:259,pitch:-21,fov:62,time:"midday",note:"Private brick steps at the seat pillar, estimated"},{id:"MP1",label:"West planter steps",photo:"IMG_2331",x:-137,z:88.24,yaw:249,pitch:-17,fov:62,time:"midday",note:"Side flight and upper bank, estimated from the fork"},{id:"MP1R",label:"West planter return",photo:"IMG_2331",x:-142.29,z:90.88,yaw:70,pitch:-19,fov:62,time:"midday",note:"Reverse check looking down towards the middle pool"},{id:"MP2",label:"South gate gardens",photo:"IMG_2334",x:fh,z:uh,yaw:148.56,pitch:-12,fov:62,y:1.62,time:"midday",note:"Estimated sightline along the three planted borders"},{id:"MP2R",label:"Garden lane return",photo:"IMG_2334",x:ph,z:mh,yaw:329,pitch:-11,fov:62,y:1.62,time:"midday",note:"Reverse check from the provisional Silvia approach"},{id:"NP1",label:"North patios",photo:"IMG_2205",x:-173.77,y:1.62,z:14.33,yaw:350,pitch:4,fov:62,ev:.3,note:"From the pool apron towards the pollard and the three private patios"},{id:"NP2",label:"West terrace",photo:"IMG_2204",x:-182.98,y:1.62,z:21.72,yaw:343,pitch:6,fov:62,ev:.3,note:"From the return circuit towards the striped shade and raised garden"},{id:"NP3",label:"Patio alley",photo:"IMG_2204",x:-173.77,y:1.62,z:14.33,yaw:316,pitch:5,fov:62,ev:.3,note:"Left from the pollard towards the parasol and alley mouth"},{id:"NP4",label:"West garden stair",photo:"IMG_2204",x:-182.98,y:1.62,z:21.72,yaw:302,pitch:-2,fov:62,ev:.3,note:"The tiled private stair from the public apron"}];function vh(t){if(!t)return null;const o=t.toUpperCase();return Ic.find(e=>e.id===o)??null}const Qn={performance:{label:"Performance",maxPixels:975e3,rayScale:.333,steps:25,reflectionScale:.35,msaa:4,shadowSize:2048,gtao:"off",ssr:"off",foliageDensity:.5,giStep:2},balanced:{label:"Balanced",maxPixels:37e5,rayScale:.43,steps:48,reflectionScale:.45,msaa:4,shadowSize:4096,gtao:"half",ssr:"half",foliageDensity:.8,giStep:1},high:{label:"Native",maxPixels:1/0,rayScale:.5,steps:64,reflectionScale:.56,msaa:4,shadowSize:4096,gtao:"half",ssr:"half",foliageDensity:1,giStep:1},ultra:{label:"Ultra",maxPixels:1/0,rayScale:.66,steps:96,reflectionScale:.85,msaa:4,shadowSize:4096,gtao:"full",ssr:"full",foliageDensity:1,giStep:1}},s1={grain:.019,halo:.032,fringe:0,distort:.103},ei={exposure:0,bodycam:1,motion:1,sharpness:.95,quality:"balanced",time:"golden",bounce:!0,shafts:!0,reflections:!0,ao:!0,flashlight:!1,sound:!0,grain:!0,tone:"filmic"};function gh(){const t=new URLSearchParams(location.search),o=t.get("q"),e=t.get("t"),n=s=>{const a=t.get(s);return a?Number(a):null};return{cam:t.get("cam"),hud:t.get("hud")!=="0",quality:o&&o in Qn?o:null,time:e==="golden"||e==="afternoon"||e==="midday"?e:null,autostart:t.get("autostart")==="1"||t.has("cam"),w:n("w"),h:n("h"),debug:t.get("debug")}}const ya=typeof matchMedia<"u"&&matchMedia("(pointer: coarse)").matches;function a1(){const t=new ol(new Uint16Array(4),1,1,1);return t.format=wc,t.type=X1,t.needsUpdate=!0,t}const K0={uTime:{value:0},uSunDir:{value:new tt(0,1,0)},uSunColor:{value:new j0(1,1,1)},uSunIntensity:{value:5},uSkyHorizon:{value:new j0(.8,.6,.4)},uSkyZenith:{value:new j0(.1,.2,.4)},uSkyMid:{value:new j0(.6,.7,.8)},uSkyGain:{value:2.2},uExpTex:{value:null},uSkyGlow:{value:new j0(1,.5,.2)},uSkyGround:{value:new j0(.2,.15,.1)},uBounce:{value:1},uProbeA:{value:a1()},uProbeB:{value:a1()},uProbeC:{value:a1()},uProbeD:{value:a1()},uProbeOrigin:{value:new tt(0,0,0)},uProbeSize:{value:new tt(1,1,1)},uProbeOn:{value:0},uPcss:{value:new Wo(100,.02,.0092,14)},uWind:{value:1},uFlash:{value:0},uCoverA:{value:[0,1,2,3].map(()=>new Wo(0,0,1,0))},uCoverB:{value:[0,1,2,3].map(()=>new Wo(0,0,-100,1))},uGroundBounce:{value:new j0(.25,.14,.08)},uSkyWarm:{value:0}},_c=new Ro;_c.setAttribute("position",new Se([-1,-1,0,3,-1,0,-1,3,0],3));_c.setAttribute("uv",new Se([0,0,2,0,0,2],2));const wh="varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",t1=`
vec3 octDec(vec2 e){ vec3 n = vec3(e, 1.0 - abs(e.x) - abs(e.y)); if (n.z < 0.0) { n.xy = (1.0 - abs(n.yx)) * vec2(n.x >= 0.0 ? 1.0 : -1.0, n.y >= 0.0 ? 1.0 : -1.0); } return normalize(n); }
float ign(vec2 p){ return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))); }
float luma(vec3 c){ return dot(c, vec3(0.2126, 0.7152, 0.0722)); }
`,xh=new nl(-1,1,1,-1,0,1),Qi=new xc,Ac=new H0(_c,void 0);Ac.frustumCulled=!1;Qi.add(Ac);function pn(t,o,e={}){return new bc({vertexShader:wh,fragmentShader:t,uniforms:o,defines:e,depthTest:!1,depthWrite:!1,toneMapped:!1})}function mn(t,o,e){Ac.material=o,t.setRenderTarget(e),t.render(Qi,xh)}function zn(t,o,e={}){return new Ni(Math.max(1,Math.floor(t)),Math.max(1,Math.floor(o)),{type:X1,format:wc,minFilter:Oa,magFilter:Oa,depthBuffer:!1,generateMipmaps:!1,...e})}const bh=`
uniform sampler2D tDepth; uniform sampler2D tG; uniform mat4 uProjInv; uniform mat4 uProj; uniform vec2 uRes; uniform float uRadius; uniform float uFrame;
varying vec2 vUv;
${t1}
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
}`,yh=`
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
}`;class Mh{constructor(o,e){m0(this,"rt");m0(this,"tmp");m0(this,"gtao");m0(this,"blur");m0(this,"frame",0);this.rt=zn(o,e,{type:Hr}),this.tmp=zn(o,e,{type:Hr}),this.gtao=pn(bh,{tDepth:{value:null},tG:{value:null},uProjInv:{value:new Ye},uProj:{value:new Ye},uRes:{value:new Me(o,e)},uRadius:{value:1.1},uFrame:{value:0}}),this.blur=pn(yh,{tAO:{value:null},tDepth:{value:null},uTexel:{value:new Me(1/o,1/e)},uProjInv:{value:new Ye}})}resize(o,e){this.rt.setSize(o,e),this.tmp.setSize(o,e),this.gtao.uniforms.uRes.value.set(o,e),this.blur.uniforms.uTexel.value.set(1/o,1/e)}render(o,e,n,s){const a=this.gtao.uniforms;a.tDepth.value=n,a.tG.value=s,a.uProjInv.value.copy(e.projectionMatrixInverse),a.uProj.value.copy(e.projectionMatrix),a.uFrame.value=this.frame++%16,mn(o,this.gtao,this.tmp);const r=this.blur.uniforms;r.tAO.value=this.tmp.texture,r.tDepth.value=n,r.uProjInv.value.copy(e.projectionMatrixInverse),mn(o,this.blur,this.rt)}dispose(){this.rt.dispose(),this.tmp.dispose()}}const kh=`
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
}`,zh=`
uniform sampler2D tLow; uniform sampler2D tHigh; uniform vec2 uTexel; uniform float uMix;
varying vec2 vUv;
void main(){
  vec3 s = vec3(0.0);
  s += texture2D(tLow, vUv + uTexel * vec2(-1, 1)).rgb; s += texture2D(tLow, vUv + uTexel * vec2(0, 1)).rgb * 2.0; s += texture2D(tLow, vUv + uTexel * vec2(1, 1)).rgb;
  s += texture2D(tLow, vUv + uTexel * vec2(-1, 0)).rgb * 2.0; s += texture2D(tLow, vUv).rgb * 4.0; s += texture2D(tLow, vUv + uTexel * vec2(1, 0)).rgb * 2.0;
  s += texture2D(tLow, vUv + uTexel * vec2(-1, -1)).rgb; s += texture2D(tLow, vUv + uTexel * vec2(0, -1)).rgb * 2.0; s += texture2D(tLow, vUv + uTexel * vec2(1, -1)).rgb;
  s /= 16.0;
  gl_FragColor = vec4(texture2D(tHigh, vUv).rgb + s * uMix, 1.0);
}`;class Sh{constructor(o,e){m0(this,"down",[]);m0(this,"up",[]);m0(this,"downMat");m0(this,"upMat");m0(this,"levels",5);this.downMat=pn(kh,{tSrc:{value:null},uTexel:{value:new Me},uClamp:{value:40}}),this.upMat=pn(zh,{tLow:{value:null},tHigh:{value:null},uTexel:{value:new Me},uMix:{value:.9}}),this.build(o,e)}build(o,e){for(const n of[...this.down,...this.up])n.dispose();this.down=[],this.up=[];for(let n=0;n<this.levels;n++){const s=Math.pow(2,n+1);this.down.push(zn(o/s,e/s)),this.up.push(zn(o/s,e/s))}}resize(o,e){this.build(o,e)}get output(){return this.up[0].texture}render(o,e,n,s){let a=e,r=n,h=s;for(let w=0;w<this.levels;w++)this.downMat.uniforms.tSrc.value=a,this.downMat.uniforms.uTexel.value.set(1/r,1/h),mn(o,this.downMat,this.down[w]),a=this.down[w].texture,r=this.down[w].width,h=this.down[w].height;let f=this.down[this.levels-1].texture,p=this.down[this.levels-1].width,v=this.down[this.levels-1].height;for(let w=this.levels-1;w>=0;w--)this.upMat.uniforms.tLow.value=f,this.upMat.uniforms.tHigh.value=this.down[w].texture,this.upMat.uniforms.uTexel.value.set(1/p,1/v),this.upMat.uniforms.uMix.value=w===this.levels-1?0:.85,mn(o,this.upMat,this.up[w]),f=this.up[w].texture,p=this.up[w].width,v=this.up[w].height}dispose(){for(const o of[...this.down,...this.up])o.dispose()}}const Ph=`
#include <packing>
uniform sampler2D tDepth; uniform vec2 uShaftRes; uniform float uNear; uniform float uFar;
uniform sampler2D tColor; uniform sampler2D tG; uniform sampler2D tAO; uniform sampler2D tShaft; uniform sampler2D tSSR;
uniform float uAO; uniform float uShaft; uniform float uSSR;
uniform vec4 uHazeCol; uniform vec2 uGRes;
varying vec2 vUv;
${t1}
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
}`,Ih=`
uniform sampler2D tHdr; uniform sampler2D tBloom; uniform sampler2D tExp; uniform sampler2D tG;
uniform vec2 uRes; uniform float uEV; uniform float uCourt; uniform float uBodycam; uniform float uSharp; uniform float uGrain; uniform float uTime;
uniform float uTone; uniform float uBloomAmt; uniform float uHalo; uniform float uFringe; uniform float uDistort; uniform float uAutoExp;
uniform vec3 uSunUV; uniform vec3 uSunCol; uniform float uFlare; uniform float uWarm; uniform vec3 uGlare;
varying vec2 vUv;
${t1}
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
}`,_h=`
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
}`;class Ah{constructor(o,e){m0(this,"merged");m0(this,"ldr");m0(this,"fxaa");m0(this,"merge");m0(this,"comp");this.merged=zn(o,e,{generateMipmaps:!0,minFilter:sl}),this.ldr=zn(o,e,{type:Hr}),this.fxaa=pn(_h,{tSrc:{value:null},uRes:{value:new Me(o,e)}}),this.merge=pn(Ph,{tColor:{value:null},tG:{value:null},tAO:{value:null},tShaft:{value:null},tSSR:{value:null},tDepth:{value:null},uShaftRes:{value:new Me(1,1)},uNear:{value:.05},uFar:{value:400},uAO:{value:1},uShaft:{value:1},uSSR:{value:1},uHazeCol:{value:new Wo(0,0,0,0)},uGRes:{value:new Me(o,e)}}),this.comp=pn(Ih,{tHdr:{value:null},tBloom:{value:null},tExp:{value:null},tG:{value:null},uRes:{value:new Me(o,e)},uEV:{value:0},uCourt:{value:0},uBodycam:{value:1},uSharp:{value:.95},uGrain:{value:s1.grain},uTime:{value:0},uTone:{value:0},uBloomAmt:{value:.04},uHalo:{value:s1.halo},uFringe:{value:s1.fringe},uDistort:{value:s1.distort},uAutoExp:{value:1},uSunUV:{value:new tt},uSunCol:{value:new j0},uFlare:{value:1},uGlare:{value:new tt},uWarm:K0.uSkyWarm})}resize(o,e){this.merged.setSize(o,e),this.ldr.setSize(o,e),this.comp.uniforms.uRes.value.set(o,e),this.fxaa.uniforms.uRes.value.set(o,e),this.merge.uniforms.uGRes.value.set(o,e)}setHaze(o,e,n,s){this.merge.uniforms.uHazeCol.value.set(o,e,n,s)}mergeInputs(o,e,n,s,a,r,h,f,p){const v=this.merge.uniforms;v.tDepth.value=h??null,f&&(v.uNear.value=f.near,v.uFar.value=f.far),p&&v.uShaftRes.value.copy(p),v.tColor.value=e,v.tG.value=n,v.tAO.value=s,v.tShaft.value=a,v.tSSR.value=r,v.uAO.value=s?1:0,v.uShaft.value=a?1:0,v.uSSR.value=r?1:0,mn(o,this.merge,this.merged)}finish(o,e,n,s,a){const r=this.comp.uniforms;r.uSunUV.value.copy(a.sunUV),r.uSunCol.value.copy(a.sunCol),r.uFlare.value=a.flare,a.glare?r.uGlare.value.copy(a.glare):r.uGlare.value.set(0,0,0),r.tHdr.value=e,r.tBloom.value=n,r.tExp.value=s,r.tG.value=a.gbuf,r.uCourt.value=a.court,r.uEV.value=a.ev,r.uBodycam.value=a.bodycam,r.uSharp.value=a.sharp,r.uGrain.value=a.grain,r.uTime.value=a.time,r.uTone.value=a.tone,r.uAutoExp.value=a.auto?1:0,mn(o,this.comp,this.ldr),this.fxaa.uniforms.tSrc.value=this.ldr.texture,mn(o,this.fxaa,null)}dispose(){this.merged.dispose(),this.ldr.dispose()}}const Gh=`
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
}`;class Th{constructor(){m0(this,"a",zn(1,1));m0(this,"b",zn(1,1));m0(this,"mat");m0(this,"first",1);this.mat=pn(Gh,{tColor:{value:null},tG:{value:null},tPrev:{value:null},uDt:{value:.016},uFirst:{value:1},uKey:{value:.12},uSize:{value:new Me(1,1)}})}get texture(){return this.a.texture}render(o,e,n,s,a,r){const h=this.mat.uniforms;h.tColor.value=e,h.tG.value=r,h.tPrev.value=this.a.texture,h.uDt.value=Math.min(a,.1),h.uFirst.value=this.first,h.uSize.value.set(n,s),this.first=0,mn(o,this.mat,this.b);const f=this.a;this.a=this.b,this.b=f}reset(){this.first=1}dispose(){this.a.dispose(),this.b.dispose()}}const qe={segments:24,rectangles:8,mats:4,air:4};function pa(t,o,e){if(o>e)throw new RangeError(`Pilot ${t}: ${o} entries exceed capacity ${e}`)}function Ls(t){return{value:Array.from({length:t},()=>new Wo(0,0,0,0))}}function r1(t,o){const e=new Map;for(const n of t){if(!n.id||e.has(n.id))throw Error(`Invalid or duplicate ${o} ID: ${n.id}`);e.set(n.id,n)}return e}function Eh(t){const o=r1(t,"section"),e=new Map;let n=0,s=0,a=0;for(const b of o.values()){e.set(b.id,r1(b.lanes,b.id+" lane")),r1(b.rectangles,b.id+" rectangle"),r1(b.mats,b.id+" mat");for(const x of b.lanes){if(x.pts.length<2)throw Error(`Empty lane ${b.id}/${x.id}`);n+=x.pts.length-1}s+=b.rectangles.length,a+=b.mats.length}pa("lane segments",n,qe.segments),pa("rectangles",s,qe.rectangles),pa("mats",a,qe.mats);const r=Ls(qe.segments),h=Ls(qe.segments),f=Ls(qe.rectangles),p=Ls(qe.rectangles),v=Ls(qe.rectangles),w=Ls(qe.mats),l={value:new Wo(0,0,0,0)};let c=0,d=0,i=0;for(const b of o.values()){const x=e.get(b.id);for(const g of[...x.keys()].sort()){const M=x.get(g);let z=0;for(let k=1;k<M.pts.length;k++){const[m,y]=M.pts[k-1],[P,I]=M.pts[k],T=Math.hypot(P-m,I-y);if(!(T>0&&Number.isFinite(T)&&M.hw>0))throw Error(`Invalid segment ${b.id}/${g}/${k-1}`);r.value[c].set(m,y,P,I),h.value[c++].set(M.hw,M.front,z,M.kind),z+=T}}for(const g of b.rectangles)f.value[d].set(g.f.ox,g.f.oz,g.f.ax,g.f.az),p.value[d].set(g.a0,g.a1,g.c0,g.c1),v.value[d++].set(g.kind,g.y,0,0);for(const g of b.mats)w.value[i].set(g.x,g.z,g.along,g.angle),l.value.setComponent(i++,g.across)}function u(b,x,g){var z,k;const M=(k=(z=e.get(b))==null?void 0:z.get(x))==null?void 0:k.pts;if(!(M!=null&&M[g])||!M[g+1])throw Error(`Missing paving axis ${b}/${x}/${g}`);return{value:new Wo(...M[g],...M[g+1])}}return{segment:u,uniforms:{uLaneA:r,uLaneB:h,uRectA:f,uRectB:p,uRectC:v,uMatA:w,uMatAcross:l}}}const qh=`
#include <packing>
uniform sampler2D tDepth; uniform sampler2D tShadow; uniform mat4 uInvViewProj; uniform mat4 uShadowMat; uniform vec3 uCam;
uniform vec3 uSunDir; uniform vec3 uSunColor; uniform float uFrame; uniform float uGain; uniform float uBias; uniform float uHaze;
uniform vec4 uAirA[${qe.air}]; uniform vec4 uAirB[${qe.air}]; uniform float uTime; uniform float uNear; uniform float uFar;
varying vec2 vUv;
${t1}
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
}`;class Dh{constructor(o,e,n,s){m0(this,"rt");m0(this,"mat");m0(this,"frame",0);m0(this,"invVP",new Ye);pa("shaft air boxes",s.length,qe.air),this.rt=zn(o,e);const a=Array.from({length:qe.air},()=>new Wo),r=Array.from({length:qe.air},()=>new Wo);s.forEach((h,f)=>{a[f].set(h.cx,h.cz,h.halfLen,h.halfWidth),r[f].set(h.ax,h.az,h.density,h.height)}),this.mat=pn(qh,{tDepth:{value:null},tShadow:{value:null},uInvViewProj:{value:this.invVP},uShadowMat:{value:new Ye},uCam:{value:new tt},uSunDir:{value:new tt},uSunColor:{value:new j0},uFrame:{value:0},uGain:{value:1},uBias:{value:3e-4},uHaze:{value:15e-5},uTime:{value:0},uNear:{value:.05},uFar:{value:400},uAirA:{value:a},uAirB:{value:r}},{STEPS:String(n)})}setSteps(o){this.mat.defines.STEPS=String(o),this.mat.needsUpdate=!0}resize(o,e){this.rt.setSize(o,e)}render(o,e,n,s,a,r){const h=s.shadow.map;if(!h)return!1;const f=this.mat.uniforms;return this.invVP.copy(e.projectionMatrix).multiply(e.matrixWorldInverse).invert(),f.tDepth.value=n,f.tShadow.value=h.texture,f.uShadowMat.value.copy(s.shadow.matrix),f.uCam.value.copy(e.position),f.uSunDir.value.copy(s.position).sub(s.target.position).normalize(),f.uSunColor.value.copy(a),f.uFrame.value=this.frame++%32,f.uTime.value=performance.now()/1e3,f.uNear.value=e.near,f.uFar.value=e.far,f.uGain.value=r,f.uBias.value=Math.abs(s.shadow.bias)*1.5+2e-4,mn(o,this.mat,this.rt),!0}dispose(){this.rt.dispose()}}const jh=`
uniform sampler2D tColor; uniform sampler2D tDepth; uniform sampler2D tG; uniform mat4 uProj; uniform mat4 uProjInv; uniform float uFrame;
varying vec2 vUv;
${t1}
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
}`;class Wh{constructor(o,e,n){m0(this,"rt");m0(this,"mat");m0(this,"frame",0);this.rt=zn(o,e),this.mat=pn(jh,{tColor:{value:null},tDepth:{value:null},tG:{value:null},uProj:{value:new Ye},uProjInv:{value:new Ye},uFrame:{value:0}},{SSR_STEPS:String(n)})}resize(o,e){this.rt.setSize(o,e)}render(o,e,n,s,a){const r=this.mat.uniforms;r.tColor.value=n,r.tDepth.value=s,r.tG.value=a,r.uProj.value.copy(e.projectionMatrix),r.uProjInv.value.copy(e.projectionMatrixInverse),r.uFrame.value=this.frame++%16,mn(o,this.mat,this.rt)}dispose(){this.rt.dispose()}}const Rh=`
uniform sampler2D tSrc; uniform float uMode; uniform float uScale;
varying vec2 vUv;
void main(){
  vec4 c = texture2D(tSrc, vUv);
  if (uMode > 0.5 && uMode < 1.5) c = vec4(vec3(pow(c.r, 0.45)), 1.0);
  if (uMode > 1.5) c = vec4(c.rgb * uScale, 1.0);
  gl_FragColor = vec4(c.rgb, 1.0);
}`;class Ch{constructor(o,e){m0(this,"renderer");m0(this,"sceneRT");m0(this,"width",2);m0(this,"height",2);m0(this,"preset",Qn.balanced);m0(this,"caps");m0(this,"ao",null);m0(this,"shafts",null);m0(this,"ssr",null);m0(this,"bloom");m0(this,"exposure",new Th);m0(this,"comp");m0(this,"debugMat",pn(Rh,{tSrc:{value:null},uMode:{value:0},uScale:{value:1}}));m0(this,"airs",[]);m0(this,"sun",null);m0(this,"sunColor",new j0(1,1,1));m0(this,"shaftGain",1);m0(this,"flare",1);m0(this,"glareWorld",null);m0(this,"glareAmt",0);m0(this,"glareV",new tt);m0(this,"hazeDensity",.03);m0(this,"hazeScale",1.1);m0(this,"preRender",[]);m0(this,"debug",null);m0(this,"fixedExposure",null);m0(this,"viewEV",0);m0(this,"sunUV",new tt);m0(this,"sunTmp",new tt);m0(this,"camera",null);m0(this,"shaftResV",new Me(1,1));this.settings=e;const n=new al({canvas:o,antialias:!1,powerPreference:"high-performance",stencil:!1,alpha:!1,preserveDrawingBuffer:!1});this.renderer=n,n.toneMapping=rl,n.outputColorSpace=cl,n.shadowMap.enabled=!0,n.shadowMap.type=il,n.shadowMap.autoUpdate=!1,n.autoClear=!0,n.setClearColor(0,1);const s=n.getContext(),a=typeof WebGL2RenderingContext<"u"&&s instanceof WebGL2RenderingContext;this.caps={webgl2:a,halfFloat:!!s.getExtension("EXT_color_buffer_half_float")||!!s.getExtension("EXT_color_buffer_float"),msaa:0,maxSamples:a?s.getParameter(s.MAX_SAMPLES):0}}setMergeHaze(){const o=K0.uSkyWarm.value,e=this.hazeScale;this.comp.setHaze(this.sunColor.r*e,this.sunColor.g*e*.8,this.sunColor.b*e*.5,o>0?this.hazeDensity*o:0)}setQuality(o){this.preset=o,this.build()}fit(o,e,n,s=1){let a=o*n,r=e*n;const h=this.preset.maxPixels,f=Math.min(1,Math.sqrt(h/(a*r)))*s;a=Math.max(2,Math.round(a*f)),r=Math.max(2,Math.round(r*f)),!(a===this.width&&r===this.height&&this.sceneRT)&&(this.width=a,this.height=r,this.renderer.setPixelRatio(1),this.renderer.setSize(a,r,!1),this.build())}build(){var p,v,w,l;const o=this.width,e=this.height,n=this.preset,s=Math.min(n.msaa,this.caps.maxSamples);this.caps.msaa=s,(p=this.sceneRT)==null||p.dispose();const a=new ll(o,e);a.type=hl,this.sceneRT=new Ni(o,e,{type:X1,format:wc,count:2,samples:s,minFilter:Oa,magFilter:Oa,depthBuffer:!0,depthTexture:a,generateMipmaps:!1}),this.sceneRT.textures[0].name="hdr",this.sceneRT.textures[1].name="gbuf";const r=c=>[Math.max(2,Math.round(o*c)),Math.max(2,Math.round(e*c))];if((v=this.ao)==null||v.dispose(),this.ao=null,n.gtao!=="off"){const[c,d]=r(n.gtao==="half"?.5:1);this.ao=new Mh(c,d)}(w=this.shafts)==null||w.dispose();const[h,f]=r(n.rayScale);if(this.shafts=new Dh(h,f,n.steps,this.airs),(l=this.ssr)==null||l.dispose(),this.ssr=null,n.ssr!=="off"){const[c,d]=r(n.ssr==="half"?.5:1);this.ssr=new Wh(c,d,n.ssr==="full"?40:28)}this.bloom?this.bloom.resize(o,e):this.bloom=new Sh(o,e),this.comp?this.comp.resize(o,e):this.comp=new Ah(o,e),this.exposure.reset()}shaftRes(){return this.shafts&&this.shaftResV.set(this.shafts.rt.width,this.shafts.rt.height),this.shaftResV}setAirBoxes(o){this.airs=o,this.sceneRT&&this.build()}render(o,e,n){const s=this.renderer,a=this.settings();for(const l of this.preRender)l(s,o,e);this.camera=e,K0.uExpTex.value=this.exposure.texture,s.setRenderTarget(this.sceneRT),s.setClearColor(0,1),s.clear(!0,!0,!0),s.render(o,e);const r=this.sceneRT.depthTexture,h=this.sceneRT.textures[0],f=this.sceneRT.textures[1];let p=null;this.ao&&a.ao&&(this.ao.render(s,e,r,f),p=this.ao.rt.texture);let v=null;this.shafts&&a.shafts&&this.sun&&this.shafts.render(s,e,r,this.sun,this.sunColor,this.shaftGain)&&(v=this.shafts.rt.texture);let w=null;this.ssr&&a.reflections&&(this.ssr.render(s,e,h,r,f),w=this.ssr.rt.texture),this.setMergeHaze(),this.comp.mergeInputs(s,h,f,p,v,w,r,e,this.shaftRes()),this.finishFrom(this.comp.merged.texture,n,a),s.setRenderTarget(null)}finishFrom(o,e,n){var h;const s=this.renderer;if(this.bloom.render(s,o,this.width,this.height),this.exposure.render(s,this.comp.merged.texture,this.width,this.height,e.dt,this.sceneRT.textures[1]),this.debug){const f=this.debugMat.uniforms;let p=o;f.uMode.value=0,this.debug==="ao"&&this.ao?(p=this.ao.rt.texture,f.uMode.value=0):this.debug==="shafts"&&this.shafts?(p=this.shafts.rt.texture,f.uMode.value=2,f.uScale.value=1):this.debug==="g"?(p=this.sceneRT.textures[1],f.uMode.value=2,f.uScale.value=1):this.debug==="depth"?(p=this.sceneRT.depthTexture,f.uMode.value=1):this.debug==="ssr"&&this.ssr?(p=this.ssr.rt.texture,f.uMode.value=2):this.debug==="bloom"?(p=this.bloom.output,f.uMode.value=2,f.uScale.value=1):this.debug==="hdr"&&(p=this.sceneRT.textures[0],f.uMode.value=2,f.uScale.value=.3),f.tSrc.value=p,mn(s,this.debugMat,null);return}if(this.sunUV.set(0,0,0),this.sun&&this.camera){const f=this.sunTmp.copy(this.sun.position).sub(this.sun.target.position).normalize(),p=f.clone().multiplyScalar(300).add(this.camera.position).project(this.camera);new tt(0,0,-1).applyQuaternion(this.camera.quaternion).dot(f)>0&&Math.abs(p.x)<.98&&Math.abs(p.y)<.98&&this.sunUV.set(p.x*.5+.5,p.y*.5+.5,1)}if(this.glareV.set(0,0,0),this.glareWorld&&this.glareAmt>0&&this.camera){const f=this.glareWorld.clone().project(this.camera),p=this.glareWorld.clone().sub(this.camera.position),v=new tt(0,0,-1).applyQuaternion(this.camera.quaternion);p.dot(v)>0&&Math.abs(f.x)<.95&&Math.abs(f.y)<.95&&this.glareV.set(f.x*.5+.5,f.y*.5+.5,this.glareAmt)}const a=(h=this.camera)==null?void 0:h.position,r=a&&n.time==="midday"&&n.tone==="filmic"&&this.fixedExposure===null?1-J0.smoothstep(Math.hypot(a.x+151.8,a.z-58.4),3.1,7):0;this.comp.finish(s,o,this.bloom.output,this.exposure.texture,{court:r,glare:this.glareV,gbuf:this.sceneRT.textures[1],sunUV:this.sunUV,sunCol:this.sunColor,flare:this.flare,ev:n.exposure+this.viewEV,bodycam:n.bodycam,sharp:n.sharpness,grain:n.grain?.019:0,time:e.time,tone:n.tone==="neutral"?0:1,auto:this.fixedExposure===null})}get mergedTexture(){return this.comp.merged.texture}renderHDR(o,e){const n=this.renderer,s=this.settings();for(const w of this.preRender)w(n,o,e);n.setRenderTarget(this.sceneRT),n.setClearColor(0,1),n.clear(!0,!0,!0),n.render(o,e);const a=this.sceneRT.depthTexture,r=this.sceneRT.textures[0],h=this.sceneRT.textures[1];let f=null;this.ao&&s.ao&&(this.ao.render(n,e,a,h),f=this.ao.rt.texture);let p=null;this.shafts&&s.shafts&&this.sun&&this.shafts.render(n,e,a,this.sun,this.sunColor,this.shaftGain)&&(p=this.shafts.rt.texture);let v=null;return this.ssr&&s.reflections&&(this.ssr.render(n,e,r,a,h),v=this.ssr.rt.texture),this.setMergeHaze(),this.comp.mergeInputs(n,r,h,f,p,v,a,e,this.shaftRes()),this.comp.merged.texture}}const xn=Math.PI/180;function Lh(t,o,e){const s=t.getTime()/864e5+24405875e-1-2451545,a=(280.46+.9856474*s)%360,r=(357.528+.9856003*s)%360*xn,h=(a+1.915*Math.sin(r)+.02*Math.sin(2*r))*xn,f=(23.439-4e-7*s)*xn,p=Math.asin(Math.sin(f)*Math.sin(h)),v=Math.atan2(Math.cos(f)*Math.sin(h),Math.cos(h)),l=((280.46061837+360.98564736629*s)%360+e)*xn-v,c=o*xn,d=Math.sin(c)*Math.sin(p)+Math.cos(c)*Math.cos(p)*Math.cos(l),i=Math.asin(d),u=Math.atan2(Math.sin(l),Math.cos(l)*Math.sin(c)-Math.tan(p)*Math.cos(c))+Math.PI;return{elevation:i/xn,azimuth:(u/xn%360+360)%360}}function Fh(t){const o=t.elevation*xn,e=t.azimuth*xn;return[Math.sin(e)*Math.cos(o),Math.sin(o),-Math.cos(e)*Math.cos(o)]}function Nh(t){const o=Math.max(t,1.5),e=1/(Math.sin(o*xn)+.15*Math.pow(o+3.885,-1.253)),s=[.115,.17,.27].map(r=>Math.exp(-r*e)),a=Math.max(...s);return[s[0]/a,s[1]/a,s[2]/a]}const Vh={golden:{when:"2026-10-10T17:10:00Z",label:"Golden hour",horizon:[1,.6,.3],mid:[.36,.66,1],zenith:[.05,.3,.92],glow:[1,.52,.2],ground:[.22,.15,.11],sunPower:8.5,el:7.5,az:241},afternoon:{when:"2026-09-20T15:30:00Z",label:"Late afternoon",horizon:[.98,.84,.66],mid:[.6,.74,.95],zenith:[.2,.42,.95],glow:[1,.72,.4],ground:[.3,.24,.18],sunPower:9.5},midday:{when:"2026-10-10T11:00:00Z",label:"Photo light (midday)",horizon:[.72,.84,.98],mid:[.5,.68,.98],zenith:[.2,.4,.88],glow:[1,.92,.78],ground:[.34,.3,.25],sunPower:11}},sa={el:NaN,az:NaN},ns={el:NaN,az:NaN};function oi(t){const o=Vh[t],e=Lh(new Date(o.when),hh,dh);o.el!==void 0&&o.az!==void 0&&(e.elevation=o.el,e.azimuth=o.az),t==="golden"&&Number.isFinite(ns.el)&&Number.isFinite(ns.az)&&(e.elevation=ns.el,e.azimuth=ns.az),Number.isFinite(sa.el)&&(e.elevation=sa.el),Number.isFinite(sa.az)&&(e.azimuth=sa.az);const n=Fh(e),s=new tt(n[0],n[1],n[2]).normalize(),a=Nh(t==="golden"?Math.min(e.elevation,K0.uSkyWarm.value>0?5.5:8.5):e.elevation),r=new j0(a[0],a[1],a[2]);return K0.uSunDir.value.copy(s),K0.uSunColor.value.copy(r),K0.uSunIntensity.value=o.sunPower*(.55+.45*Math.min(1,Math.sin(e.elevation*Math.PI/180)*3)),K0.uSkyHorizon.value.setRGB(...o.horizon),K0.uSkyMid.value.setRGB(...o.mid),K0.uSkyZenith.value.setRGB(...o.zenith),K0.uSkyGlow.value.setRGB(...o.glow),K0.uSkyGround.value.setRGB(...o.ground),{preset:t,sun:e,dir:s,colour:r}}const Uh=`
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
}`,$h=`
varying vec3 vDir;
void main(){ vDir = position; vec4 p = modelViewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * vec4(p.xyz, 1.0); gl_Position.z = gl_Position.w * 0.99999; }`,ni=`
layout(location = 1) out highp vec4 gNormal;
varying vec3 vDir;
uniform vec3 uSunColor; uniform float uDisc; uniform float uSkyGain;
#ifdef MRT
uniform sampler2D uExpTex;
#endif
${Uh}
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
}`;function si(t,o){const e={};t?e.MRT="1":e.ENVCOOL="1",o&&(e.DISC="1",e.MOUNTAINS="1");const n=t?ni:ni.replace("layout(location = 1) out highp vec4 gNormal;","");return new bc({vertexShader:$h,fragmentShader:n,defines:e,uniforms:{uSunDir:K0.uSunDir,uSunColor:K0.uSunColor,uSkyHorizon:K0.uSkyHorizon,uSkyMid:K0.uSkyMid,uSkyGain:t?K0.uSkyGain:{value:1},uExpTex:K0.uExpTex,uSkyZenith:K0.uSkyZenith,uSkyGlow:K0.uSkyGlow,uSkyGround:K0.uSkyGround,uSkyWarm:K0.uSkyWarm,uDisc:{value:60}},side:pl,depthWrite:!1,depthTest:!1,toneMapped:!1})}class Bh{constructor(o){m0(this,"dome");m0(this,"cubeRT");m0(this,"cubeCam");m0(this,"capScene",new xc);m0(this,"pmrem");m0(this,"envRT",null);this.renderer=o;const e=new on(1,3);this.dome=new H0(e,si(!0,!0)),this.dome.renderOrder=-1e3,this.dome.frustumCulled=!1;const n=new H0(e,si(!1,!1));n.frustumCulled=!1,this.capScene.add(n),this.cubeRT=new dl(128,{type:X1,generateMipmaps:!1}),this.cubeCam=new fl(.1,10,this.cubeRT),this.pmrem=new ul(o)}refreshEnvironment(o){this.cubeCam.update(this.renderer,this.capScene);const e=this.pmrem.fromCubemap(this.cubeRT.texture);this.envRT&&this.envRT.dispose(),this.envRT=e,o.environment=e.texture}follow(o){this.dome.position.copy(o.position),this.dome.scale.setScalar(100)}}class L0{constructor(){m0(this,"pos",[]);m0(this,"nor",[]);m0(this,"uv",[]);m0(this,"idx",[]);m0(this,"seeds",[]);m0(this,"seed",0);m0(this,"extra",{});m0(this,"extraSize",{})}get vertexCount(){return this.pos.length/3}addAttr(o,e){this.extra[o]||(this.extra[o]=new Array(this.vertexCount*e).fill(0),this.extraSize[o]=e)}vertex(o,e,n,s,a){const r=this.vertexCount;this.pos.push(o[0],o[1],o[2]),this.nor.push(e[0],e[1],e[2]),this.uv.push(n,s),this.seeds.push(this.seed);for(const h of Object.keys(this.extra)){const f=this.extraSize[h],p=a&&a[h]?a[h]:new Array(f).fill(0);for(let v=0;v<f;v++)this.extra[h].push(p[v])}return r}tri(o,e,n){this.idx.push(o,e,n)}quad(o,e,n,s,a=0,r=0,h){const f=va(o,e,s),p=Math.hypot(e[0]-o[0],e[1]-o[1],e[2]-o[2]),v=Math.hypot(s[0]-o[0],s[1]-o[1],s[2]-o[2]),w=this.vertex(o,f,a,r,h),l=this.vertex(e,f,a+p,r,h),c=this.vertex(n,f,a+p,r+v,h),d=this.vertex(s,f,a,r+v,h);this.tri(w,l,c),this.tri(w,c,d)}quadUV(o,e,n,s,a,r,h,f){const p=va(o,e,s),v=this.vertex(o,p,a[0],a[1]),w=this.vertex(e,p,r[0],r[1]),l=this.vertex(n,p,h[0],h[1]),c=this.vertex(s,p,f[0],f[1]);this.tri(v,w,l),this.tri(v,l,c)}box(o,e,n,s,a,r){this.quad([o,e,r],[s,e,r],[s,a,r],[o,a,r],o,e),this.quad([s,e,n],[o,e,n],[o,a,n],[s,a,n],-s,e),this.quad([s,e,r],[s,e,n],[s,a,n],[s,a,r],r,e),this.quad([o,e,n],[o,e,r],[o,a,r],[o,a,n],-n,e),this.quad([o,a,r],[s,a,r],[s,a,n],[o,a,n],o,-r),this.quad([o,e,n],[s,e,n],[s,e,r],[o,e,r],o,n)}obox(o,e,n,s,a,r,h,f){const p=-s,v=n,w=a/2,l=r/2,c=(g,M)=>[o+n*g+p*M,e+s*g+v*M],d=c(-w,-l),i=c(w,-l),u=c(w,l),b=c(-w,l),x=(g,M)=>this.quad([g[0],h,g[1]],[M[0],h,M[1]],[M[0],f,M[1]],[g[0],f,g[1]],0,h);x(i,d),x(u,i),x(b,u),x(d,b),this.quad([d[0],f,d[1]],[b[0],f,b[1]],[u[0],f,u[1]],[i[0],f,i[1]],0,0)}horizontal(o,e,n=!0,s,a=[]){const r=[...o];for(const l of a)r.push(...l);const h=o.map(l=>new Me(l[0],l[1])),f=a.map(l=>l.map(c=>new Me(c[0],c[1]))),p=Cs.triangulateShape(h,f),v=n?[0,1,0]:[0,-1,0],w=this.vertexCount;for(const l of r){const c=s?s(l[0],l[1]):[l[0],l[1]];this.vertex([l[0],e,l[1]],v,c[0],c[1])}for(const l of p){const c=r[l[0]],d=r[l[1]],i=r[l[2]];(d[0]-c[0])*(i[1]-c[1])-(d[1]-c[1])*(i[0]-c[0])<0===n?this.tri(w+l[0],w+l[1],w+l[2]):this.tri(w+l[0],w+l[2],w+l[1])}}merge(o){const e=this.vertexCount;this.pos.push(...o.pos),this.nor.push(...o.nor),this.uv.push(...o.uv),this.seeds.push(...o.seeds);for(const n of o.idx)this.idx.push(n+e)}build(){const o=new Ro;o.setAttribute("position",new Se(this.pos,3)),o.setAttribute("normal",new Se(this.nor,3)),o.setAttribute("uv",new Se(this.uv,2)),o.setAttribute("aSeed",new Se(this.seeds,1));for(const e of Object.keys(this.extra))o.setAttribute(e,new Se(this.extra[e],this.extraSize[e]));return o.setIndex(this.vertexCount>65535?new Vi(this.idx,1):new Ui(this.idx,1)),o.computeBoundingSphere(),o.computeBoundingBox(),o}}function va(t,o,e){const n=o[0]-t[0],s=o[1]-t[1],a=o[2]-t[2],r=e[0]-t[0],h=e[1]-t[1],f=e[2]-t[2];let p=s*f-a*h,v=a*r-n*f,w=n*h-s*r;const l=Math.hypot(p,v,w)||1;return p/=l,v/=l,w/=l,[p,v,w]}const Oh=`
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
`,Hh=`
varying vec3 vPWorld;
varying vec3 vPNormal;
varying vec2 vPUv;
varying float vPSway;
varying float vPSeed;
attribute float aSeed;
uniform float uTime;
uniform float uWind;
`;function Gc(t,o=!1){const e=o?"np-awning-white":t?"np-awning-blue-stripes":"np-awning-grey",n=oo.awnings.find(c=>c.id===e),s=Ja.terraces.find(c=>c.id===(t?"north-pool-west-terrace":"north-pool-north-patios")).rise,[a,r]=t?[...n.wall].reverse():n.wall,h=r[0]-a[0],f=r[1]-a[1],p=Math.hypot(h,f),v=s+n.height+n.drop,w=t||o?n.depth:Math.min(1.85,n.depth),l=v-n.drop*w/n.depth;return{start:`vec2(${a.map(f0).join(",")})`,along:`vec2(${f0(h/p)},${f0(f/p)})`,width:f0(p),top:f0(v),reach:f0(w),lip:f0(l)}}const Fs=Gc(!0),Ns=Gc(!1),bn=Gc(!1,!0),Yh=`
// Project an edge of the canopy onto the unit hemisphere about a
// wall fragment. Local axes are along the wall, up and out to the lawn.
float projectedEdge(vec3 a,vec3 b){
  vec3 axis = cross(a,b);
  float len = length(axis);
  return axis.z * atan(len,dot(a,b)) / max(len,1.0e-7);
}
float patioSkyBlocked(vec3 wp,vec3 wn){
  // IMG_2204 and 2205. The wall runs differ slightly and the blue
  // cassette is recorded right to left. Use its patio-facing normal.
  if(wp.z>12. || wp.z<0. || wp.x< -188. || wp.x> -170. ||
     wp.y<0. || wp.y>3.61) return 0.;
  bool west = wp.x < -182.;
  bool porch = wp.z < 3.;
  vec2 start = west ? ${Fs.start} : (porch ? ${bn.start} : ${Ns.start});
  vec2 along = west ? ${Fs.along} : (porch ? ${bn.along} : ${Ns.along});
  vec2 front = vec2(-along.y,along.x);
  vec2 delta = wp.xz-start;
  float x = dot(delta,along), width = west ? ${Fs.width} : (porch ? ${bn.width} : ${Ns.width});
  float offset = dot(delta,front);
  // Include the raised blue jambs. Clip the sheet to the forward
  // hemisphere of the receiver. Keep the neighbouring returns clear.
  // The dining head and sill stand 118 and 135 mm off the grey wall.
  // Include their painted lips only across the screen and its 80 mm ends.
  bool dining = abs(x-.5*width) <= .30*width+.081;
  float limit = porch ? .18 : west ? .23 : (dining ? .140 : .015);
  if(offset<-.015 || offset>limit || dot(wn.xz,front)<.999) return 0.;
  float top = west ? ${Fs.top} : (porch ? ${bn.top} : ${Ns.top});
  float lip = west ? ${Fs.lip} : (porch ? ${bn.lip} : ${Ns.lip});
  float reach = west ? ${Fs.reach} : (porch ? ${bn.reach} : ${Ns.reach});
  float outFromWall = max(0.,offset);
  top -= outFromWall*(top-lip)/reach;
  reach -= outFromWall;
  if(wp.y>=top) return 0.;
  // Clip the sloping sheet to the upper hemisphere. Below the lip,
  // include the vertical return down to the horizon or valance bottom.
  float depth = reach * min(1.,(top-wp.y)/(top-lip));
  float h = top-wp.y, rim = max(0.,lip-.22-wp.y);
  vec3 l = vec3(-x,h,0.), r = vec3(width-x,h,0.);
  vec3 ll = vec3(-x,max(0.,lip-wp.y),depth), rr = vec3(width-x,ll.y,depth);
  vec3 bl = vec3(-x,rim,depth), br = vec3(width-x,rim,depth);
  float integral = projectedEdge(l,r)+projectedEdge(r,rr)+projectedEdge(rr,br)
    + projectedEdge(br,bl)+projectedEdge(bl,ll)+projectedEdge(ll,l);
  // The upper half of the wall-facing hemisphere integrates to pi/2.
  // The spherical polygon sum is twice the projected solid angle.
  return clamp(abs(integral)/3.14159265,0.,1.);
}
`,Xh=`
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
    vec2 footPos = vec2(${go.foot.join(",")});
    vec2 climb = normalize(vec2(${go.toward.join(",")}) - footPos);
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
      vec2 foot = vec2(${go.foot.join(",")});
      vec2 up = normalize(vec2(${go.toward.join(",")}) - foot);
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
      vec2 origin = vec2(${Ds.axis.origin.join(",")});
      vec2 alongBed = normalize(vec2(${Ds.axis.along.join(",")}));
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
  #if defined(ELENA_LIME) || defined(ELENA_JAMB) || defined(ELENA_RAIL)
    // Project the short gallery overhang onto the outward hemisphere
    // below the balcony. Use the stepped annexe's actual front edge
    // and interpolate the projected depth between the two slab ends.
    if (vPWorld.x< -190. && vPWorld.x> -195. && vPWorld.z>14. && vPWorld.z<18. &&
        vPWorld.y>=1. && vPWorld.y<3.26) {
      vec2 axis=normalize(vec2(-2.35,1.29));
      vec2 normalOut=vec2(axis.y,-axis.x);
      vec2 pos=vPWorld.xz-vec2(-191.19,14.76);
      float u=dot(pos,axis), v=dot(pos,normalOut);
      float h=3.26-vPWorld.y, d=mix(.16966,.25885,clamp((u+.03352)/4.13403,0.,1.))-max(0.,v);
      if(v>=-.01 && d>0. && dot(normalOut,vPNormal.xz)>.98){
        vec3 a=vec3(-.03352-u,h,0.),b=vec3(4.10051-u,h,0.);
        vec3 c=vec3(b.x,h,d),e=vec3(a.x,h,d);
        float sky=abs(projectedEdge(a,b)+projectedEdge(b,c)
          +projectedEdge(c,e)+projectedEdge(e,a))/3.14159265;
        ps.ao *= 1.-.56*min(1.,sky);
      }
    }
  #endif
  #ifdef ELENA_RAIL
    // The upper shutters still see the courtyard above the hedge.
    // Estimate the low-sun reflection from the opposing white wall,
    // leaving downward faces and the deep soffit in shadow.
    if (lowSun>0. && vPWorld.x< -182. && vPWorld.z<19.) {
      float bank = smoothstep(-196.,-194.,vPWorld.x)*(1.-smoothstep(-184.,-182.,vPWorld.x))
        *smoothstep(8.,10.,vPWorld.z)*(1.-smoothstep(17.,19.,vPWorld.z))
        *smoothstep(1.1,3.55,vPWorld.y)*(1.-smoothstep(5.7,6.1,vPWorld.y));
      float receiver = max(0.,dot(nWorld.xz,vec2(.6,.8)))*smoothstep(-.4,.2,nWorld.y);
      iblIrradiance += laneSky*bank*lowSun*receiver*(1.-.75*g_sunVis)*3.8;
    }
    // IMG_2205. The three porch lights sit behind the timber rail.
    // Taper the estimated reflection towards the rear and under the hood.
    if (lowSun>0. && vPWorld.y>3.3 && vPWorld.y<5.5 && vPWorld.z<4.) {
      vec2 axis = ${bn.along};
      vec2 front = vec2(-axis.y,axis.x);
      vec2 delta = vPWorld.xz-${bn.start};
      float depth = dot(delta,front);
      float along = dot(delta,axis);
      float porch = smoothstep(-1.12,-.92,along)*(1.-smoothstep(${bn.width},${bn.width}+.10,along))
        *smoothstep(-.06,.02,depth)*(1.-smoothstep(1.16,1.28,depth))
        *smoothstep(3.3,3.48,vPWorld.y)*(1.-smoothstep(4.95,5.5,vPWorld.y));
      float receiver = max(0.,dot(nWorld.xz,front))*smoothstep(-.4,.2,nWorld.y);
      iblIrradiance += laneSky*porch*receiver*lowSun*(1.-.75*g_sunVis)*mix(1.4,3.8,smoothstep(.08,1.,depth));
    }
    // IMG_2205. Both upper banks on greyShadeHost see the opposite
    // limewash above the parasol and cassette. The dining screen below
    // them stays in deep shade. Restrict the estimated low-sun return
    // to the shallow timber relief on registry edge 38.
    if (lowSun>0. && vPWorld.y>3.2 && vPWorld.y<5.1 &&
        vPWorld.x> -182. && vPWorld.x< -173.) {
      vec2 edge = vec2(-7.72,4.61);
      vec2 axis = normalize(edge);
      vec2 outward = vec2(axis.y,-axis.x);
      vec2 pos = vPWorld.xz-vec2(-174.06,3.53);
      float along = dot(pos,axis);
      float bank = smoothstep(0.,.24,along)*smoothstep(0.,.24,length(edge)-along)
        *(1.-smoothstep(.08,.14,abs(dot(pos,outward))))
        *smoothstep(3.2,3.4,vPWorld.y)*(1.-smoothstep(4.86,5.1,vPWorld.y));
      float receiver = max(0.,dot(nWorld.xz,outward))*smoothstep(-.4,.2,nWorld.y);
      iblIrradiance += laneSky*bank*lowSun*receiver*(1.-.75*g_sunVis)*3.8;
    }
  #endif
  // IMG_3169, 3170 and 2205. One estimated sky strip spans the lawn,
  // pool and facing homes. Bound the opening by the courtyard rather
  // than the walking rectangle, which cuts the path before the apron.
  // End the terrace return before the fork, rising patio and gateway.
  // The separate low-sun term on the approach already covers these.
  float offsetFromGate = dot(lanePos,vec2(-northAxis.y,northAxis.x));
  float poolCoverage = (1.-smoothstep(-171.,-168.3,vPWorld.x))
    *(1.-smoothstep(24.,27.,vPWorld.z));
  if (poolCoverage > 0. && station > -23. && station < 13. && offsetFromGate > -13. && offsetFromGate < 30.) {
    vec2 westAxis = vec2(-northAxis.y,northAxis.x);
    float strip = clamp(offsetFromGate,1.5,18.);
    vec2 toOpening = northAxis*(-4.-station)+westAxis*(strip-offsetFromGate);
    vec3 toSky = vec3(toOpening.x,10.-vPWorld.y,toOpening.y);
    float d2 = dot(toSky,toSky);
    float skyArea = 169./(169.+d2);
    float facing = dot(nWorld,toSky)*inversesqrt(max(.01,d2));
    float cosine = max(0.,facing);
    float courtMask = poolCoverage*smoothstep(-23.,-19.6,station)*(1.-smoothstep(11.25,13.,station))
      *smoothstep(-13.,-9.,offsetFromGate)*(1.-smoothstep(24.,30.,offsetFromGate));
    // The gate remains sheltered. Ease the transition toward the south
    // end of the basin, away from the narrow approach between the piers.
    float poolSide = smoothstep(3.,9.,offsetFromGate);
    float openSky = 1.-smoothstep(2.5+4.*poolSide,9.+3.*poolSide,station);
    float reach = openSky*(1.-smoothstep(3.,6.,vPWorld.y));
    float strength = 2.6+1.6*lowSun;
    #if defined(ELENA_LIME) || defined(ELENA_JAMB)
      // Keep the upper plaster and reverse gate. Below the sill retain
      // contact at grade but let scattered light reach the lower wall.
      float vertical = 1.-smoothstep(.12,.6,abs(vPNormal.y));
      // Narrow the light loss to the contact zone on the pool side.
      // The stucco already includes crevice occlusion and splash wear.
      float wall = vertical*mix(.28+.72*smoothstep(.015,.55,vPWorld.y),
        .46+.54*smoothstep(.015,.23,vPWorld.y),openSky);
      // Clip the empty NW corner of the deck lighting mask. In the
      // direction of the west terrace the traced apron ends at 6.04 m,
      // and the retaining face begins beyond 9.73 m (IMG_2204).
      vec2 fromDeck = vPWorld.xz-vec2(-176.65,20.1);
      vec2 offDeck = abs(fromDeck)-vec2(8.35,9.50);
      float west = dot(fromDeck,vec2(-.54,-.84))-8.35;
      float house = smoothstep(.01,1.,max(west,max(offDeck.x,offDeck.y)));
      strength = mix(reach*strength,wall*(14.+4.*lowSun),house);
    #else
      // Shared diffuse term on grass, stone, iron, coping and basin.
      // Leaves scatter through both faces. Hedge cores and trunks see
      // the broad sky even when their normal misses the strip centre.
      float scattered = ps.trans;
      #if defined(ELENA_UNDERPLANT)
        scattered = max(scattered,.55);
      #endif
      float canopy = smoothstep(.015,.32,vPWorld.y)*scattered;
      cosine = mix(cosine,.34+.66*max(facing,-ps.trans*facing),canopy);
      strength *= reach*(1.+1.8*canopy);
    #endif
    #if defined(ELENA_LIME) || defined(ELENA_JAMB)
      // The west and north faces see the opposite two-storey roofline
      // across the court. An infinite facing wall of height h above the
      // receiver intercepts h/sqrt(h*h+d*d) of the upper diffuse field.
      // Provisional 6 m eaves, 30 m span. Keep the reflected wall term
      // below, without also counting the same horizon as open sky.
      vec2 bank = 1.-smoothstep(vec2(-185.,10.),vec2(-181.,12.),vPWorld.xz);
      float terrace = max(bank.x,bank.y)*smoothstep(-196.,-194.,vPWorld.x)
        *(1.-smoothstep(-166.,-164.,vPWorld.x))*(1.-smoothstep(24.6,25.,vPWorld.z))
        *smoothstep(1.,3.,vPWorld.z);
      float h = max(0.,6.-vPWorld.y);
      float skyline = terrace*h*inversesqrt(900.+h*h);
      float blockedSky = patioSkyBlocked(vPWorld,vPNormal);
      strength *= (1.-blockedSky)*(1.-skyline);
    #endif
    iblIrradiance += laneSky*courtMask*cosine*skyArea*strength;
    // IMG_2204/2205, 3169/3170. The strip centre recedes behind the
    // patio leaves. Even there the upper hemisphere sees a broad arc
    // of sky and the opposite limewashed front. Approximate that second
    // diffuse source by a horizontal band fading towards the piers.
    // Weight it towards receivers in shadow, preserving the sun gradient.
    float shaded = 1.-clamp(g_sunVis,0.,1.);
    float band = courtMask*reach*(.16+.84*shaded);
    float horizon = max(0.,.5+.5*nWorld.y);
    float diffuseArc = horizon*(.62+.38*cosine);
    #if defined(ELENA_LIME) || defined(ELENA_JAMB)
      // Restrict the return to lower outward faces. Retain dark soffits.
      diffuseArc *= vertical*smoothstep(.01,.22,vPWorld.y)*max(0.,facing);
    #elif defined(ELENA_UNDERPLANT)
      // The clipped hedge core represents many leaf orientations.
      // Keep the soil line and the self-shadow on downward leaves.
      diffuseArc += smoothstep(.01,.31,vPWorld.y)*(.72+.56*horizon);
    #endif
    #if defined(ELENA_LIME) || defined(ELENA_JAMB)
      // Only the upper half of the broad return sees the sky.
      diffuseArc *= .5+.5*(1.-blockedSky)*(1.-skyline);
    #endif
    vec3 returnTint = mix(vec3(1.,.95,.83),vec3(1.,.91,.80),lowSun);
    iblIrradiance += returnTint*uBounce*band*diffuseArc*(2.45+1.45*lowSun);
  }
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
`;function q0(t){const o={color:16777215,roughness:1,metalness:0,...t.params??{}},e=t.physical?new ml({...o,clearcoat:1}):new vl(o);return e.shadowSide=lo,e.onBeforeCompile=n=>{if(n.uniforms.uTime=K0.uTime,n.uniforms.uWind=K0.uWind,n.uniforms.uSunDir=K0.uSunDir,n.uniforms.uSunColor=K0.uSunColor,n.uniforms.uBounce=K0.uBounce,n.uniforms.uProbeOn=K0.uProbeOn,n.uniforms.uProbeA=K0.uProbeA,n.uniforms.uProbeB=K0.uProbeB,n.uniforms.uProbeC=K0.uProbeC,n.uniforms.uProbeD=K0.uProbeD,n.uniforms.uProbeOrigin=K0.uProbeOrigin,n.uniforms.uProbeSize=K0.uProbeSize,n.uniforms.uPcss=K0.uPcss,n.uniforms.uFlash=K0.uFlash,n.uniforms.uCoverA=K0.uCoverA,n.uniforms.uCoverB=K0.uCoverB,n.uniforms.uGroundBounce=K0.uGroundBounce,n.uniforms.uSkyWarm=K0.uSkyWarm,t.uniforms)for(const v of Object.keys(t.uniforms))n.uniforms[v]=t.uniforms[v];n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
${Hh}
${t.vertexPars??""}`).replace("#include <begin_vertex>",`#include <begin_vertex>
${t.vertexBegin??"vPSway = 0.0;"}`).replace("#include <project_vertex>",`#include <project_vertex>
 { vec4 pw = vec4(transformed, 1.0); vec3 pn = objectNormal;
   #ifdef USE_INSTANCING
     pw = instanceMatrix * pw; pn = mat3(instanceMatrix) * pn;
   #endif
   vPWorld = (modelMatrix * pw).xyz; vPNormal = normalize(mat3(modelMatrix) * pn); }
 vPUv = uv; vPSeed = aSeed;
 #ifdef USE_INSTANCING
   vPSeed = fract(float(gl_InstanceID) * 0.6180339 + aSeed);
 #endif`),(t.key==="painted"||t.key==="terracotta")&&(n.vertexShader=n.vertexShader.replace("#include <shadowmap_pars_vertex>",`#include <shadowmap_pars_vertex>
uniform vec3 uSunDir;`).replace("#include <shadowmap_vertex>",`#include <shadowmap_vertex>
          if (aSeed == -1.) {
            vPSeed = 0.;
            #if defined(USE_SHADOWMAP) && NUM_DIR_LIGHT_SHADOWS > 0
              float front = dot(uSunDir.xz,vec2(.51253667,.85866534));
              float amount = smoothstep(.45,.66,min(front,uSunDir.y));
              vec2 xy = (directionalShadowMatrix[0]*worldPosition).xy;
              vDirectionalShadowCoord[0].xy = mix(vDirectionalShadowCoord[0].xy,xy,amount);
            #endif
          }`));const s=t.key==="stucco"||t.key==="stuccoWarm",a=s||t.key==="painted"||t.key==="timberDark"?Yh:"";let r=n.fragmentShader;r=r.replace("#include <common>",`#include <common>
${Oh}
${a}
${t.surface}`),r=r.replace("#include <map_fragment>",`PS ps = pilotSurface(vPWorld, vPUv, normalize(vPNormal));
       #ifdef USE_MAP
         { vec4 mc = texture2D(map, vMapUv); ps.albedo = mix(ps.albedo, mc.rgb, mc.a); }
       #endif
       diffuseColor.rgb = ps.albedo; diffuseColor.a *= ps.alpha;
       ${t.alphaTest?`if (diffuseColor.a < ${t.alphaTest.toFixed(3)}) discard;`:""}`),r=r.replace("#include <roughnessmap_fragment>","float roughnessFactor = ps.rough;"),r=r.replace("#include <metalnessmap_fragment>","float metalnessFactor = ps.metal;"),r=r.replace("#include <normal_fragment_maps>","normal = pilotBump( normal, ps.height, ps.bump );"),r=r.replace("#include <emissivemap_fragment>","totalEmissiveRadiance += ps.emissive;"),r=r.replace("#include <lights_physical_fragment>",`#include <lights_physical_fragment>
      { vec3 dn = dFdx(normal); vec3 dm = dFdy(normal); float var = 0.25 * (dot(dn, dn) + dot(dm, dm));
        material.roughness = clamp(sqrt(material.roughness * material.roughness + min(2.0 * var, 0.18)), 0.04, 1.0); }
      #ifdef USE_CLEARCOAT
        { vec3 dn2 = dFdx(normal); vec3 dm2 = dFdy(normal); float var2 = 0.25 * (dot(dn2, dn2) + dot(dm2, dm2));
          float nv = clamp(dot(normal, normalize(vViewPosition)), 0.0, 1.0);
          float cr = ps.ccRough + 0.08 * pow(1.0 - nv, 4.0);
          material.clearcoat = ps.clear; material.clearcoatRoughness = clamp(sqrt(cr * cr + min(3.0 * var2, 0.25)), 0.03, 1.0); }
      #endif`);const h=s?"ELENA_LIME":t.key==="painted"?"ELENA_JAMB":t.key==="terracotta"?"ELENA_LANDING":t.key==="timberDark"?"ELENA_RAIL":t.key==="leaves"||t.key==="foliagecore"?"ELENA_UNDERPLANT":t.key==="ground"||t.key==="elena-corner-drain"?"ELENA_CROSSING":"",p=(t.key==="painted"||t.key==="ground"||t.key==="elena-aggregate"?`#define ELENA_RISE
`:"")+Xh;r=r.replace("#include <lights_fragment_maps>",h?`#define ${h}
`+p:p),r=r.replace("#include <opaque_fragment>",`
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
      #include <opaque_fragment>`),r=r.replace("#include <aomap_fragment>",`reflectedLight.indirectDiffuse *= ps.ao;
       reflectedLight.indirectSpecular *= mix(1.0, ps.ao, 0.6);
       ${t.translucency?"reflectedLight.indirectSpecular *= 0.3; reflectedLight.directSpecular *= 0.45;":""}
       ${t.translucency?"{ vec3 sunV = normalize((viewMatrix * vec4(uSunDir, 0.0)).xyz); float back = max(dot(-normalize(vViewPosition), sunV), 0.0); float thru = ps.trans * (0.15 + 0.85 * pow(back, 4.0)) * g_sunVis; vec3 tc = diffuseColor.rgb * diffuseColor.rgb * 2.2; reflectedLight.directDiffuse += tc * uSunColor * 0.75 * thru; }":""}`),r=r.replace("#include <dithering_fragment>",`#include <dithering_fragment>
       gNormal = vec4(octEnc(normal), material.roughness${t.translucency||t.key==="foliagecore"?" + 2.0":""}, ${t.transparent?"0.0":"g_sunVis"});`),n.fragmentShader=r},e.customProgramCacheKey=()=>t.key,e}function h0(t){let o=t>>>0;return()=>{o=o+1831565813>>>0;let e=o;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function Dn(t){let o=2166136261;for(let e=0;e<t.length;e++)o^=t.charCodeAt(e),o=Math.imul(o,16777619);return o>>>0}function S(t,o,e){return o+(e-o)*t()}function O0(t,o,e){const[n,s]=he(t,o);return new tt(n,e,s)}const ge=t=>[t.x,t.y,t.z];function Vt(t,o,e,n,s=n,a=6){const r=e.clone().sub(o).normalize(),h=r.clone().cross(Math.abs(r.y)>.9?new tt(1,0,0):new tt(0,1,0)).normalize(),f=r.clone().cross(h),p=v=>h.clone().multiplyScalar(Math.cos(v*2*Math.PI/a)).addScaledVector(f,Math.sin(v*2*Math.PI/a));for(let v=0;v<a;v++){const w=p(v),l=p(v+1);if(a>=6&&n>=.01)for(const[c,d,i]of[[o,n,-1],[e,s,1]]){const u=ge(r.clone().multiplyScalar(i)),b=t.vertex(ge(c),u,0,0),x=g=>t.vertex(ge(c.clone().addScaledVector(g,d)),u,g.dot(h)*d,g.dot(f)*d);t.tri(b,x(i>0?w:l),x(i>0?l:w))}t.quad(ge(o.clone().addScaledVector(w,n)),ge(o.clone().addScaledVector(l,n)),ge(e.clone().addScaledVector(l,s)),ge(e.clone().addScaledVector(w,s)))}}const $n=(t,o,e)=>new tt(o*Math.cos(t),e,o*Math.sin(t));function er(t,o,e,n){function s(f,p,v){e(f,p,.005,.0015,3);const w=t()*.5;for(let l=0;l<11;l++){const c=l*2.4+p.x*.9,d=l%2===0||o>=.75,i=.06+t()*.085,u=.023+t()*.025,b=.035+t()*.086,x=.045+t()*.075,g=w+.18*t();d&&n(f.clone().lerp(p,l/10),c,i,u,b,x,g)}if(v&&t()<.34)for(let l=0;l<6;l++)n(p,l*1.047,.044,.03,.055+t()*.029,.025,v)}function a(f,p,v,w,l=0){for(let c=0;c<8;c++){const d=c*2.4+p,i=f.clone().add($n(d,w*.58,v*(.34+t()*.31)));e(f,i,.017,.006,5);for(let u=0;u<5;u++){const b=d+u*.91-1.82,x=i.clone().add($n(b,w*(.34+t()*.45),v*(.08+t()*.35)));s(i,x,l)}}}function r(f,p,v,w){e(f,p,.026,.017),e(p,v,.018,.009);for(let l=0;l<8;l++){const c=v.clone().lerp(p,t()**2),d=c.clone().add($n(2.4*l,.19+t()*.24,t()*.45-.12));e(c,d,.009,.004,4);for(let i=0;i<4;i++)s(d,d.clone().add($n(i*1.57,.12+t()*.15,t()*.43-.22)),w)}}function h(f,p,v){e(f,p,.133,.085,9);for(const w of v)e(p,w,.078,.051,9);for(let w=0;w<13;w++){const l=v[w%v.length],c=l.clone().add($n(w*2.4,.23+t()*.23,.04+t()*.2)),d=c.clone().add($n(w*2.4+.38,.39+t()*.64,.11+t()*.84));e(l,c,.042,.03),e(c,d,.03,.013);for(let i=0;i<12;i++){const u=d.clone().add($n(i*2.4,.52,t()*.83-.31));e(d,u,.014,.004,4);for(let b=0;b<6;b++)s(u,u.clone().add($n(b,.28,t()*.55-.26)),0)}}}return{climber:r,shrub:a,tree:h}}const ai=new tt(0,1,0),c1=(t,o,e)=>new tt(o*Math.cos(t),e,o*Math.sin(t));function Zh(t,o){const e=new no;e.name="W1-planting";let n=h0(3090);const s=new L0,a=new L0,r=new L0;function h(u,b,x,g,M,z,k,m=2){const y=c1(b+Math.PI/2,1,0),P=c1(b,x,M);s.seed=k;const I=y.clone().multiplyScalar(8e-4);let T=[u.clone().sub(I),u,u.clone().add(I)];for(let E=1;E<=m;E++){const _=E/m,A=u.clone().addScaledVector(P,_).addScaledVector(ai,-z*_*_),G=g*(.035+.965*Math.sin(_*Math.PI)**.64),D=A.clone().addScaledVector(ai,-.24*G),W=[D.clone().addScaledVector(y,-G),A,D.clone().addScaledVector(y,G)];for(let q=0;q<2;q++)s.quadUV(ge(T[q]),ge(W[q]),ge(W[q+1]),ge(T[q+1]),[q/2,(E-1)/m],[q/2,_],[(q+1)/2,_],[(q+1)/2,(E-1)/m]);T=W}}const{climber:f,shrub:p,tree:v}=er(()=>n(),o,(u,b,x,g,M)=>{if(Vt(a,u,b,Math.max(x,.007),Math.max(g,.0035),M),M===5&&u.y<.69)for(let z=1;z<=6;z++)h(u.clone().lerp(b,z/7),z*2.4+b.z,.118,.052,.095,.064,.29)},(u,b,x,g,M,z,k)=>{const m=k>.7?.93:u.y>1.55?1.57:1.17;h(u,b,x*m,g*m,M,z*m,k)});for(let u=11.82;u<25.6;u+=.245+n()*.1)p(O0(u,-1.31,.678),u,.59+.19*n(),.22);n=h0(4094428816);for(const[u,b,x]of[[11.96,1.72,.91],[13.3,1.44,.91],[15.5,1.49,.91],[17.7,1.82,.91],[20.7,1.64,.91],[22.43,1.67,.91],[25,1.6,.78]]){const g=O0(u,-1.76,.67);for(let M=-2;M<=2;M++){const z=g.clone().lerp(O0(u+M*.38,-1.68,.69+b),.62),k=O0(u+M*.43,-1.73+n()*.14,.67+b+n()*.37);f(g,z,k,x)}}n=h0(3092);for(let u=-3;u<=3;u++)f(O0(28.25,-1.76,.68),O0(28.25+u*.18,-1.8,1.46),O0(28.25+u*.41,-1.69,1.87+.17*n()),.91);n=h0(3685289768);for(const u of[19.13,23.93,24.33]){const b=O0(u,-1.4,1.43+n()*.35);Vt(a,O0(u+.09,-1.39,.67),b,.038,.023);for(let x=0;x<23;x++)h(b,x*2.4,.3+n()*.25,.078,.26+n()*.48,.14+x*.04,.735,8)}n=h0(687629809);const w=O0(7.5,-2.03,2.36);Vt(r,O0(7.26,-1.85,1.37),w,.165,.121,9);for(let u=0;u<17;u++){const b=u*2.4,x=w.clone().add(c1(b,.48,.71-u*.056));Vt(a,w,x,.026,.015);for(let g=-8;g<=8;g++)h(x,b+g*.123,.69-.003*g*g,.047,.75-u*.044,.25+n()*.31,.33+n()*.29,4)}n=h0(2770714907);for(let u=6.57;u<8.82;u+=.31)p(O0(u,-1.3,1.38),u,.19,.24,.81);n=h0(724199201);const l=O0(11.84,-1.65,1.31);Vt(r,O0(11.82,-1.54,.684),l,.14,.109,9);for(let u=0;u<19;u++){const b=u*2.4,x=.63+.15*n(),g=.95-.032*u;let M=l;for(let z=1;z<=20;z++){const k=z/20,m=l.clone().add(c1(b,x*k,g*k-.38*k*k));if(Vt(a,M,m,.009,.007,3),z>=3)for(const y of[-1,1])h(m,b+y*1.12,.176*Math.sin(k*2.99),.011,.088,.045,.24);M=m}}n=h0(1164211280);for(const u of[11.68,12.18,12.7,13.27,13.82,15.8,16.48,22.81,24.26])p(O0(u,-1.53,.68),u,(u<14?1.51:.91)+.39*n(),.35,u<13?.81:.91);n=h0(3090);for(const u of[12.03,12.57,13.07,13.62,14.07])p(O0(u,-1.43,.68),u,1.39+n()*.38,.29);n=h0(1925033327);const c=O0(13.43,2.26,2.57);v(O0(13.75,2.33,0),c,[O0(13.04,2.37,3.15),O0(13.79,2.13,2.96),O0(13.39,1.76,3.34)]);const d=q0({key:"W1-garden",translucency:!0,surface:`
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
}`});d.side=lo;const i=new H0(s.build(),d);i.name="W1-garden",i.castShadow=i.receiveShadow=!0,e.add(i);for(const[u,b,x]of[["W1-bark",a,t.bark],["W1-palmBark",r,t.palmBark]]){const g=new H0(b.build(),x);g.name=u,g.castShadow=g.receiveShadow=!0,e.add(g)}return e.userData.dispose=()=>{e.removeFromParent();for(const u of e.children)u instanceof H0&&u.geometry.dispose();d.dispose()},e}const D1=ae(he(0,0),[22.77,45.73]),Ss=(t,o=0)=>pt(D1,t,-o);function Zn(t,o){const[e,n]=R0(D1,t,o);return[e,-n]}const Kn=t=>.85-.04*Ue((t-2)/42,0,1),Vn=[1.35,2.8],ga=Vn[0]-.38,j1=t=>{const o=Ue((1.56-t)/.56,0,1);return Vn[0]-(Vn[0]-ga)*o*o},t2=(t,o)=>be(t)-.39*Ue((o-1)/4.3,0,1);function Kh(t,o){const[e,n]=Zn(t,o);if(!(e<-2||e>53||n<-2.4||n>10.5)){if(e>44){const[s,a]=tr(t,o);if(s>=j1(a)&&s<=Vn[1]&&a>=1&&a<=5.3)return t2(s,a);if(s<=0&&Math.abs(a)<=1)return Kn(e)}if(n<=1.85||Oo(t,o)[0]<=2&&e<2)return Kn(e)}}function Jh(t,o){const[e,n]=Zn(t,o);if(e<-1.45||e>53||n<-1.83||n>10.5)return!1;if(e<47.75&&n<1.72)return!0;if(e<2){const[r,h]=Oo(t,o);return r<2.35&&Math.abs(h)<.77}if(e<44)return!1;const[s,a]=tr(t,o);return s<=.05&&Math.abs(a)<.76||s>j1(a)+.2&&s<Vn[1]-.2&&a>.65&&a<5.05}const qn=.5,ms=6.19;function Qh(t,o){const e=[],n=([G,D],W)=>[G,W,D],s=(G,D,W)=>n(pt(t,G,D),W),a=(G,D,W)=>n(pt(o,G,D),W),r=Mn.steps.width/2,h=Mn.steps.risers[0],f=Mn.steps.end,p=Qs.planter.ring,v=p.reduce((G,D,W)=>D[1]>p[G][1]?W:G,0),w=p.slice(v+1).map(G=>n(G,0)),l=w[0],c=w[w.length-1],d=s(h,-r,0),i=s(f,-r,qn),u=s(ms,-r,qn),b=s(ms,r,qn),x=a(de.end,de.across[1],qn),g=a(de.end,1.05,qn),M=[-139.4,qn,99.8],z=[-141.1,0,99.8],k=s(ms+1.6,-r,0),m=(G,D,W,q)=>e.push([G,D,W],[G,W,q]);m(d,i,M,c);for(let G=1;G<w.length;G++)e.push([w[G],M,w[G-1]]);e.push([l,M,g]),m(i,u,z,M),e.push([u,k,z],[z,g,M]);const y=n(kn(Ne,-1),be(Ne)),P=34.18,I=n(kn(P,-1),be(P)),T=n(kn(P,-1.45),0);e.push([z,y,g],[z,T,y],[y,T,I]),m(l,g,x,a(.62,de.across[1],0));const E=s(f,r,qn),_=s(ms,1.6,0);m(i,E,b,u),m(u,b,s(ms+1.6,r,0),k),m(E,b,_,s(h,r,0)),e.push([b,_,s(ms+1.6,r,0)]);const A=e.map(([G,D,W])=>{const q=D[0]-G[0],j=D[2]-G[2],L=W[0]-G[0],R=W[2]-G[2],V=q*R-j*L,B=D[1]-G[1],N=W[1]-G[1],U=(j*N-B*R)/V,$=(B*L-q*N)/V,at=Math.hypot(U,1,$),ht=[U/at,1/at,$/at];return{a:G,b:D,c:W,dx:q,dz:j,ex:L,ez:R,det:V,normal:ht}});return{height(G,D){if(!(G<-146||G>-135||D<87||D>102))for(const{a:W,b:q,c:j,dx:L,dz:R,ex:V,ez:B,det:N}of A){const U=((G-W[0])*B-(D-W[2])*V)/N,$=((D-W[2])*L-(G-W[0])*R)/N;if(U>=-1e-8&&$>=-1e-8&&U+$<=1+1e-8)return(1-U-$)*W[1]+U*q[1]+$*j[1]}},draw(G){for(const{a:D,b:W,c:q,det:j,normal:L}of A){const R=V=>G.vertex(V,L,V[0],V[2]);G.tri(R(D),R(j<0?W:q),R(j<0?q:W))}}}}const Gs=[{id:"6165501UF1366N_part1",floors:1,ring:[[-195.13,16.11],[-195.63,15.28],[-192.01,13.19],[-191.57,14.07],[-191.19,14.76],[-193.54,16.05],[-194.78,16.74]],holes:[],passage:null},{id:"6165501UF1366N_part2",floors:2,ring:[[-201.87,39.91],[-201.94,39.79],[-206.47,32.16],[-206.35,32.09],[-206.48,31.87],[-206.18,31.7],[-202.36,29.43],[-198.69,27.24],[-194.93,25],[-194.84,25.17],[-194.47,24.95],[-189.97,32.55],[-189.88,32.67]],holes:[],passage:null},{id:"6165501UF1366N_part3",floors:2,ring:[[-220.13,19.54],[-221.62,16.99],[-220.98,16.62],[-219.88,15.97],[-213.63,11.98],[-211.9,14.84],[-218.11,18.93],[-219.35,19.67],[-219.86,19.98]],holes:[],passage:"North row alley, Dalí end"},{id:"6165501UF1366N_part4",floors:2,ring:[[-220.98,16.62],[-223.53,12.31],[-223.37,12.22],[-223.47,12.05],[-223.26,11.96],[-225.54,8.06],[-221.69,5.8],[-218.08,3.67],[-217.93,3.58],[-217.48,4.41],[-213.98,2.35],[-214.48,1.5],[-214.26,1.38],[-210.45,-.87],[-206.56,-3.16],[-206.11,-2.38],[-202.74,-4.45],[-203.28,-5.34],[-199.45,-7.56],[-199.3,-7.33],[-195.33,-9.57],[-193.34,-6.02],[-193.14,-6.1],[-192.91,-6.24],[-191.26,-3.47],[-190.8,-2.71],[-190.38,-2.01],[-197.58,2.35],[-198.38,2.83],[-199.01,1.77],[-202.24,3.74],[-201.59,4.8],[-207.84,8.58],[-209.46,9.57],[-210.14,8.41],[-213.32,10.38],[-212.69,11.41],[-213.63,11.98],[-219.88,15.97]],holes:[],passage:null},{id:"6165501UF1366N_part5",floors:2,ring:[[-198.73,18.24],[-198.83,18.08],[-202.75,20.43],[-203.01,20.59],[-203.4,19.85],[-206.82,21.88],[-206.32,22.6],[-206.35,22.62],[-207.53,23.31],[-210.14,24.86],[-210.42,25.02],[-210.5,24.91],[-214.22,27.11],[-216.39,23.65],[-216.89,23.94],[-219.35,19.67],[-218.11,18.93],[-211.9,14.84],[-211.18,14.4],[-210.61,15.35],[-207.73,13.65],[-207.25,13.36],[-207.75,12.49],[-207.95,12.16],[-207.76,12.04],[-200.08,7.46],[-199.45,8.53],[-196.22,6.63],[-196.61,5.95],[-188.52,1.11],[-186,5.34],[-186.48,5.63],[-185.74,6.88],[-184.28,9.32],[-187.71,11.38],[-187.62,11.53],[-187.5,11.75],[-189.03,12.63],[-191.57,14.07],[-192.01,13.19],[-195.63,15.28],[-195.13,16.11]],holes:[],passage:null},{id:"6165501UF1366N_part6",floors:2,ring:[[-188.52,1.11],[-195.76,5.43],[-195.96,5.09],[-197.58,2.35],[-190.38,-2.01]],holes:[],passage:"North row alley"},{id:"6264401UF1366S_part2",floors:1,ring:[[-119.99,118.82],[-121.03,119.51],[-122.55,116.73],[-121.64,116.21]],holes:[],passage:null},{id:"6264401UF1366S_part3",floors:2,ring:[[-159.87,139.03],[-162.45,134.66],[-162.14,134.5],[-164.29,130.77],[-160.61,128.69],[-160.76,128.43],[-160.69,128.39],[-157.02,126.14],[-156.85,126.02],[-156.5,126.7],[-152.83,124.5],[-153.13,123.98],[-152.95,123.86],[-149.32,121.69],[-152.18,117.07],[-144.51,112.45],[-146.42,109.2],[-139,104.67],[-136.57,108.71],[-144.11,113.15],[-141.75,117.2],[-137.75,114.73],[-137.46,115.33],[-134.19,113.33],[-134.55,112.67],[-130.71,110.57],[-130.81,110.36],[-126.84,108.03],[-124.52,112.05],[-124.17,111.86],[-121.64,116.21],[-122.55,116.73],[-121.03,119.51],[-119.99,118.82],[-117.45,123.3],[-117.78,123.49],[-115.38,127.35],[-119.22,129.77],[-119.31,129.58],[-123.01,131.81],[-123.14,131.89],[-123.56,131.19],[-126.93,133.2],[-126.49,133.91],[-126.74,134.07],[-130.58,136.36],[-134.29,138.57],[-138.26,140.95],[-141.84,143.09],[-141.93,143.14],[-142.37,142.42],[-145.8,144.47],[-145.3,145.32],[-145.75,145.59],[-149.14,147.62],[-149.39,147.77],[-149.48,147.36],[-153.18,149.62],[-155.33,145.99],[-155.61,146.19],[-158.24,141.78],[-157.23,141.25],[-158.94,138.52]],holes:[[[-131.45,125.65],[-130.92,126.63],[-127.27,124.44],[-127.79,123.57],[-127.01,123.25],[-128.68,120.3],[-129.45,120.73],[-129.93,119.79],[-133.55,121.96],[-132.97,123.01],[-136.95,125.37],[-138.54,122.53],[-146.27,127.16],[-144.53,129.88],[-148.45,132.25],[-149.03,131.18],[-152.57,133.27],[-152.05,134.3],[-152.81,134.67],[-151.15,137.6],[-150.26,137.12],[-149.8,137.96],[-146.32,135.87],[-146.88,134.87]]],passage:null},{id:"6264501UF1366S_part1",floors:2,ring:[[-112.4,125.86],[-124.08,106.29],[-116.64,101.87],[-117.32,100.67],[-115.53,99.62],[-113.21,98.27],[-112.53,99.32],[-105.42,95.06],[-106.08,93.9],[-101.92,91.38],[-101.24,92.53],[-97.85,90.4],[-93.95,87.95],[-88.71,96.87],[-87.45,99.02],[-87.15,99.53],[-82.3,107.7],[-86.19,110.11],[-89.54,112.18],[-88.93,113.23],[-89.16,113.37],[-92.89,115.58],[-93.07,115.69],[-93.61,114.64],[-97.21,116.77],[-100.93,118.97],[-100.3,120.07],[-100.43,120.14],[-104.22,122.38],[-104.43,122.5],[-104.94,121.4],[-108.65,123.62]],holes:[[[-96.71,101.13],[-99.62,102.92],[-99.35,103.36],[-108.04,108.61],[-108.28,108.12],[-111.38,109.98],[-109.74,112.78],[-106.69,110.99],[-107,110.46],[-98.22,105.16],[-97.87,105.71],[-95,103.95]]],passage:null},{id:"6264501UF1366S_part2",floors:2,ring:[[-107.55,91.45],[-108.69,92.14],[-109.47,90.86],[-109.83,91.09],[-111.1,89.06],[-110.6,88.75],[-111.28,87.65],[-111.69,87.91],[-112.91,86],[-112.56,85.77],[-113.25,84.44],[-103.14,78.37],[-102.43,79.57],[-102.03,79.33],[-100.84,81.38],[-101.3,81.65],[-100.99,82.18],[-100.62,82.84],[-100.12,82.56],[-98.98,84.59],[-99.3,84.77],[-98.59,86.02],[-99.88,86.81]],holes:[],passage:null},{id:"6265201UF1366N_part1",floors:1,ring:[[-172.64,36.25],[-173.11,35.51],[-169.89,33.43],[-169.4,34.22],[-169,34.82],[-168.79,35.13],[-172.04,37.22]],holes:[],passage:null},{id:"6265201UF1366N_part2",floors:2,ring:[[-192.99,63.15],[-194.53,60.39],[-193.6,59.81],[-187.27,56.03],[-185.6,58.87],[-191.9,62.63]],holes:[],passage:"Calle Elena, Dalí end"},{id:"6265201UF1366N_part3",floors:2,ring:[[-194.53,60.39],[-197.18,56.09],[-196.83,55.92],[-199.13,52.23],[-195.25,49.93],[-195.38,49.75],[-191.69,47.49],[-191.55,47.41],[-191.15,48.15],[-187.81,46.15],[-188.23,45.4],[-187.94,45.24],[-184.13,43.08],[-187.07,38.36],[-183.22,36.04],[-179.41,33.73],[-177.6,36.7],[-176.51,38.49],[-176.45,38.58],[-172.64,36.25],[-172.04,37.22],[-168.79,35.13],[-169,34.82],[-169.4,34.22],[-169.17,34.08],[-165.46,31.77],[-161.63,29.31],[-159.26,33.27],[-156.58,37.52],[-156.53,37.61],[-157.33,38.12],[-163.54,41.78],[-164.47,42.33],[-165.14,41.21],[-168.39,43.17],[-167.68,44.37],[-171.68,46.73],[-173.32,43.94],[-180.93,48.45],[-179.25,51.31],[-183.18,53.63],[-183.81,52.55],[-187.15,54.55],[-186.53,55.6],[-187.27,56.03],[-193.6,59.81]],holes:[],passage:null},{id:"6265201UF1366N_part4",floors:2,ring:[[-187.93,71.05],[-190.1,67.33],[-190.39,67.52],[-192.99,63.15],[-191.9,62.63],[-185.6,58.87],[-184.94,58.22],[-184.36,59.2],[-181.02,57.26],[-181.61,56.23],[-166.13,47.06],[-165.6,47.98],[-162.3,46.08],[-162.9,45.02],[-161.97,44.48],[-155.58,40.95],[-154.75,40.43],[-152.13,44.6],[-152.47,44.73],[-150.01,48.72],[-153.82,50.96],[-154.09,51.12],[-154.24,50.96],[-157.84,53.13],[-158.36,52.25],[-161.82,54.33],[-161.15,55.18],[-161.31,55.28],[-165.14,57.54],[-165.23,57.59],[-165.4,57.33],[-169.02,59.62],[-172.79,62],[-176.63,64.42],[-176.7,64.46],[-177.18,63.79],[-180.64,65.86],[-180.04,66.68],[-180.26,66.81],[-184.01,69.08],[-184.31,68.73]],holes:[],passage:null},{id:"6265201UF1366N_part5",floors:2,ring:[[-154.75,40.43],[-155.58,40.95],[-161.97,44.48],[-163.54,41.78],[-157.33,38.12],[-156.53,37.61],[-155.79,37.17],[-154.06,40]],holes:[],passage:"Calle Elena covered walkway"},{id:"6265201UF1366N_part6",floors:1,ring:[[-198.92,43.75],[-200.45,41.13],[-192.72,36.51],[-190.4,40.51],[-194.37,42.94],[-198.06,45.2]],holes:[],passage:null},{id:"6265401UF1366N_part1",floors:2,ring:[[-149.83,1.57],[-145.45,8.78],[-148.26,10.52],[-152.6,3.41],[-152.42,3.3]],holes:[],passage:"Walk-through from Isabel de Oyarzábal"},{id:"6265401UF1366N_part2",floors:2,ring:[[-129.62,41.86],[-130.19,40.92],[-134.08,34.22],[-131.27,32.56],[-127.46,39.35],[-126.97,40.16],[-126.58,40.93],[-129.28,42.44]],holes:[],passage:"Walk-through from Cervantes"},{id:"6265401UF1366N_part3",floors:2,ring:[[-155.95,26.52],[-151.46,23.88],[-151.61,23.59],[-153.87,19.79],[-154.74,20.31],[-156.79,16.88],[-156.05,16.44],[-160.67,8.75],[-160.33,8.53],[-156.64,6.31],[-156.86,5.97],[-152.6,3.41],[-148.26,10.52],[-147.74,11.38],[-148.62,11.92],[-148.87,12.01],[-146.88,15.38],[-146.85,15.43],[-145.6,14.67],[-143.29,18.53],[-145.97,20.14],[-141.37,27.89],[-138.75,26.26],[-136.42,30.22],[-137.44,30.77],[-135.57,34.24],[-134.47,33.56],[-134.08,34.22],[-130.19,40.92],[-129.62,41.86],[-134.03,44.46],[-134.28,44.04],[-137.87,46.22],[-140.03,42.67],[-140.39,42.89],[-142.91,38.77],[-141.97,38.22],[-143.96,34.8],[-144.59,35.22],[-147.05,31.37],[-151.55,34.27]],holes:[],passage:null},{id:"6265401UF1366N_part4",floors:2,ring:[[-126.97,40.16],[-127.46,39.35],[-131.27,32.56],[-131.68,31.87],[-130.78,31.34],[-132.73,28],[-133.78,28.62],[-143.05,13.03],[-141.98,12.41],[-143.91,9.16],[-144.87,9.74],[-145.45,8.78],[-149.83,1.57],[-148.06,.58],[-145.41,-.9],[-145.25,-.59],[-141.35,-2.94],[-139.3,.39],[-139.11,.69],[-138.97,.93],[-139.14,1.03],[-137,4.56],[-136.78,4.91],[-137.43,5.32],[-135.52,8.38],[-134.92,8.01],[-134.59,8.58],[-132.52,12.12],[-132.49,12.16],[-132.68,12.27],[-130.4,16.05],[-128.19,19.72],[-128.06,19.92],[-127.88,19.82],[-125.73,23.56],[-125.6,23.78],[-126.22,24.18],[-124.17,27.53],[-123.4,27.04],[-123.34,27.14],[-121.19,30.83],[-121.03,31.1],[-121.24,31.21],[-119.1,34.92],[-122.76,37.05],[-122.57,37.42],[-122.51,37.58]],holes:[],passage:null},{id:"6265501UF1366N_part2",floors:2,ring:[[-132.97,-5.39],[-136.36,-11.13],[-132.7,-13.42],[-134.36,-16.34],[-131.54,-17.88],[-133.19,-20.59],[-140.3,-32.27],[-142.01,-35.19],[-144.84,-33.38],[-146.63,-36.27],[-148.32,-39.21],[-144.18,-41.67],[-142.29,-42.74],[-138.9,-37.11],[-137.37,-38.05],[-133.86,-32.24],[-133.92,-32.2],[-132.35,-29.27],[-132.73,-29.06],[-131.04,-26.14],[-130.5,-26.45],[-127.05,-20.56],[-128.34,-19.74],[-129.68,-18.96],[-126.38,-13.15],[-126.98,-12.78],[-125.37,-9.89]],holes:[],passage:null},{id:"6265601UF1366N_part1",floors:2,ring:[[-145.09,70],[-147.61,65.7],[-147.27,65.52],[-149.7,61.55],[-145.77,59.2],[-145.67,59.35],[-142.18,57.24],[-141.95,57.1],[-141.76,57.55],[-138.13,55.46],[-138.48,54.88],[-138.42,54.85],[-134.68,52.65],[-134.61,52.81],[-130.74,50.47],[-126.97,48.19],[-127.04,48.07],[-123.18,45.76],[-123.07,45.7],[-122.65,46.47],[-122.54,46.4],[-119.28,44.44],[-119.83,43.5],[-119.62,43.38],[-115.88,41.28],[-115.74,41.2],[-115.62,41.36],[-114.83,40.86],[-115.15,40.37],[-113.29,39.26],[-113.1,39.76],[-111.98,39.14],[-109.84,42.91],[-109.49,42.67],[-106.94,47.03],[-107.8,47.54],[-106.22,50.3],[-105.31,49.72],[-102.73,54.14],[-103.01,54.29],[-100.85,57.98],[-101.83,58.54],[-101.51,59.12],[-103.46,60.19],[-103.79,59.65],[-104.53,60.1],[-104.34,60.4],[-104.47,60.47],[-108.29,62.7],[-108.35,62.74],[-108.74,61.91],[-112.26,63.95],[-111.74,64.76],[-112,64.92],[-115.74,67.12],[-113.21,71.25],[-112.95,71.66],[-113.42,71.94],[-113.18,72.36],[-115.25,73.56],[-115.48,73.18],[-118.11,74.79],[-117.91,75.14],[-119.97,76.32],[-120.14,76.02],[-120.6,76.29],[-123.35,71.79],[-127.16,74.08],[-130.65,76.13],[-134.32,78.26],[-134.17,78.5],[-138.19,80.85],[-140.57,76.91],[-140.88,77.08],[-143.41,72.68],[-142.5,72.17],[-144.11,69.4]],holes:[[[-122.73,63.91],[-121.33,63.04],[-121.51,62.74],[-119.68,61.56],[-119.44,61.94],[-118.99,61.66],[-120.65,58.91],[-116.79,56.54],[-116.23,57.47],[-112.75,55.36],[-113.28,54.48],[-112.55,54.04],[-114.16,51.32],[-114.9,51.77],[-115.5,50.77],[-118.86,52.83],[-118.22,53.87],[-133.69,63.23],[-134.43,62.02],[-138,64.32],[-137.43,65.21],[-138.15,65.67],[-136.37,68.51],[-135.63,68.04],[-135.03,68.99],[-131.55,66.81],[-132.1,65.91],[-128.25,63.47],[-126.51,66.24],[-125.95,65.89],[-126.17,65.53],[-124.36,64.38],[-124.13,64.76]]],passage:null},{id:"6265801UF1366N_part1",floors:0,ring:[[-155.42,75.07],[-155.85,75.36],[-157.9,72],[-157.34,71.66],[-156.57,71.21],[-154.62,74.59]],holes:[],passage:null},{id:"6265801UF1366N_part2",floors:1,ring:[[-174.44,86.39],[-175.2,86.86],[-177.27,83.4],[-176.6,83],[-175.59,82.38],[-173.56,85.85]],holes:[],passage:null},{id:"6265801UF1366N_part3",floors:1,ring:[[-162.99,105.49],[-163.85,106.02],[-165.93,102.49],[-165.15,102.08],[-164.33,101.64],[-162.32,105.07]],holes:[],passage:null},{id:"6265801UF1366N_part4",floors:1,ring:[[-170.31,68.49],[-169.68,69.4],[-172.48,71.07],[-172.97,70.18]],holes:[],passage:null},{id:"6265801UF1366N_part5",floors:2,ring:[[-158.63,113.26],[-160.91,109.26],[-160.7,109.13],[-160.74,109.06],[-162.8,105.8],[-162.99,105.49],[-162.32,105.07],[-164.33,101.64],[-165.15,102.08],[-165.28,101.86],[-165.96,100.7],[-167.38,98.31],[-169.75,94.32],[-172,90.51],[-174.35,86.56],[-174.44,86.39],[-173.56,85.85],[-175.59,82.38],[-176.6,83],[-176.7,82.83],[-178.83,79.26],[-178.91,79.11],[-178.53,78.95],[-180.81,75.29],[-177.11,73.1],[-177.34,72.8],[-172.97,70.18],[-172.48,71.07],[-169.68,69.4],[-170.31,68.49],[-165.96,65.93],[-165.77,66.31],[-162.15,64.15],[-159.99,67.85],[-159.69,67.67],[-157.54,71.32],[-157.34,71.66],[-157.9,72],[-155.85,75.36],[-155.42,75.07],[-155.22,75.41],[-153.1,79.02],[-148.99,76.56],[-148.47,76.23],[-146.2,80.04],[-143.9,83.92],[-148.43,86.72],[-146.12,90.6],[-146.7,90.97],[-144.69,94.37],[-144.14,94],[-141.9,97.81],[-141.74,97.69],[-140.28,100.15],[-139.37,101.67],[-143.4,104.02],[-143.21,104.28],[-147.49,106.94],[-150.18,108.52],[-154.55,111.13],[-154.68,110.9]],holes:[[[-153.46,100.43],[-151.86,99.56],[-152.25,98.85],[-151.31,98.32],[-153.25,94.86],[-154.4,95.52],[-156.7,91.48],[-154.02,89.94],[-158.51,82.11],[-161.21,83.81],[-163.61,79.97],[-162.45,79.24],[-164.56,75.84],[-165.51,76.43],[-166.08,75.51],[-168.87,77.26],[-168.4,78.01],[-169.32,78.57],[-167.18,82.08],[-166.24,81.51],[-156.96,97.01],[-157.94,97.59],[-156.27,100.49],[-155.9,101.12],[-154.97,100.58],[-154.67,101.1]]],passage:null},{id:"6266601UF1366N_part2",floors:2,ring:[[-189.36,-3.46],[-191.51,-6.98],[-191.16,-7.2],[-190.91,-7.34],[-190.93,-7.38],[-193.38,-11.25],[-189.39,-13.6],[-185.85,-15.68],[-185.54,-15.87],[-184.95,-14.86],[-181.6,-16.83],[-182.25,-17.86],[-178.25,-20.26],[-178.05,-19.91],[-170.43,-24.51],[-170.61,-24.84],[-166.94,-27.03],[-166.66,-27.2],[-166.22,-26.48],[-162.72,-28.49],[-163.3,-29.51],[-159.52,-31.76],[-159.28,-31.91],[-158.98,-31.49],[-155.61,-33.56],[-153.42,-29.85],[-152.94,-30.13],[-150.42,-25.89],[-151.47,-25.27],[-157.64,-21.46],[-158.58,-20.91],[-159.15,-21.88],[-162.28,-19.98],[-161.56,-18.84],[-177.15,-9.48],[-177.9,-10.68],[-181.14,-8.66],[-180.54,-7.69],[-181.42,-7.15],[-188.81,-2.56]],holes:[],passage:null},{id:"6266601UF1366N_part3",floors:2,ring:[[-186.66,.96],[-188.11,1.67],[-188.37,1.36],[-190.72,-2.57],[-189.36,-3.46],[-188.81,-2.56],[-181.42,-7.15],[-179.65,-4.28],[-187.03,.33]],holes:[],passage:"North row alley"},{id:"6266601UF1366N_part4",floors:2,ring:[[-186.66,.96],[-187.03,.33],[-179.65,-4.28],[-178.91,-4.72],[-178.31,-3.69],[-177.26,-4.32],[-174.93,-5.74],[-175.7,-6.94],[-171.78,-9.41],[-170.03,-6.58],[-162.59,-11.25],[-164.24,-13.89],[-160.17,-16.47],[-159.46,-15.32],[-156.19,-17.25],[-156.69,-18.12],[-155.95,-18.55],[-149.78,-22.53],[-148.82,-23.06],[-146.22,-18.65],[-146.49,-18.5],[-144.41,-14.89],[-144.33,-14.77],[-147.95,-12.66],[-147.77,-12.34],[-151.9,-10.02],[-152.26,-10.71],[-155.54,-8.87],[-155.04,-8.02],[-155.13,-7.97],[-155.35,-7.84],[-159.14,-5.68],[-156.41,-1.14],[-164.15,3.54],[-166.83,-.9],[-170.69,1.45],[-171.27,.53],[-174.66,2.51],[-174.06,3.53],[-181.78,8.14],[-184.11,4.2],[-184.52,4.45],[-185.96,2.1]],holes:[],passage:null},{id:"6266801UF1366N_part1",floors:2,ring:[[-109.77,18.16],[-115.65,21.81],[-118.45,17.28],[-118.05,17.03],[-118.8,15.74],[-116.24,14.23],[-119.57,8.82],[-122.15,10.28],[-122.83,9.1],[-123.1,9.26],[-125.79,4.63],[-120.04,1.16],[-118.33,3.98],[-115.31,2.25],[-113.74,4.95],[-112,7.91],[-110.35,10.73],[-108.59,13.73],[-111.42,15.42]],holes:[],passage:null},{id:"6266801UF1366N_part4",floors:1,ring:[[-120.04,1.16],[-120.71,-0],[-123.41,-4.64],[-118.61,-7.46],[-117.52,-5.54],[-118.26,-5.1],[-117.68,-4.09],[-118.72,-3.52],[-117.11,-.6],[-118.01,-.06]],holes:[],passage:null},{id:"6266801UF1366N_part8",floors:2,ring:[[-117.11,-.6],[-118.72,-3.52],[-117.68,-4.09],[-118.26,-5.1],[-117.52,-5.54],[-116.34,-6.26],[-115.81,-5.35],[-110.35,-8.61],[-110.9,-9.53],[-109.77,-10.21],[-108.86,-10.75],[-108.39,-9.82],[-107.19,-10.44],[-106.11,-8.53],[-105.56,-7.56],[-103.94,-4.71],[-106.78,-2.97],[-109.64,-1.21],[-111.3,-.2],[-112.44,.49],[-115.31,2.25],[-116.79,-.09]],holes:[],passage:null},{id:"6365201UF1366N_part11",floors:1,ring:[[-100.88,27.36],[-99.21,30.13],[-100.14,30.71],[-104.94,33.69],[-103.23,36.46],[-106.83,38.77],[-110.34,32.99]],holes:[],passage:null}],t5=[[-173.33,21.27],[-173.21,21.49],[-173.1,21.69],[-172.99,21.88],[-172.89,22.06],[-172.8,22.23],[-172.74,22.41],[-172.71,22.58],[-172.7,22.75],[-172.74,22.93],[-172.79,23.13],[-172.86,23.35],[-172.96,23.6],[-173.08,23.87],[-173.25,24.13],[-173.48,24.36],[-173.76,24.58],[-174.09,24.79],[-174.4,24.95],[-174.68,25.07],[-174.94,25.15],[-175.17,25.19],[-175.42,25.19],[-175.67,25.14],[-175.94,25.04],[-176.21,24.91],[-176.45,24.77],[-176.65,24.62],[-176.81,24.48],[-176.93,24.33],[-177.02,24.17],[-177.09,23.99],[-177.14,23.81],[-177.15,23.6],[-177.17,23.41],[-177.18,23.21],[-177.19,23.02],[-177.19,22.83],[-177.2,22.69],[-177.2,22.6],[-177.2,22.55],[-177.29,22.55],[-177.46,22.54],[-177.72,22.53],[-178.07,22.52],[-178.34,22.51],[-178.51,22.5],[-178.6,22.5],[-178.61,22.64],[-178.62,22.92],[-178.65,23.33],[-178.68,23.89],[-178.79,24.33],[-178.97,24.66],[-179.23,24.88],[-179.57,24.98],[-179.91,25.03],[-180.27,25.03],[-180.64,24.98],[-181.01,24.87],[-181.35,24.73],[-181.64,24.54],[-181.88,24.32],[-182.08,24.07],[-182.24,23.81],[-182.36,23.55],[-182.44,23.29],[-182.48,23.04],[-182.5,22.78],[-182.49,22.51],[-182.46,22.24],[-182.4,21.98],[-182.29,21.68],[-182.11,21.37],[-181.88,21.03],[-181.58,20.66],[-181.31,20.34],[-181.07,20.07],[-180.85,19.83],[-180.67,19.64],[-180.51,19.47],[-180.4,19.31],[-180.33,19.18],[-180.29,19.06],[-180.27,18.94],[-180.27,18.8],[-180.27,18.65],[-180.3,18.48],[-180.31,18.35],[-180.33,18.24],[-180.34,18.15],[-180.34,18.09],[-180.25,18],[-180.07,17.89],[-179.8,17.74],[-179.44,17.57],[-179.14,17.47],[-178.9,17.43],[-178.74,17.47],[-178.63,17.58],[-178.52,17.67],[-178.41,17.73],[-178.28,17.78],[-178.15,17.8],[-178.03,17.81],[-177.92,17.81],[-177.81,17.78],[-177.72,17.75],[-177.65,17.69],[-177.6,17.62],[-177.56,17.54],[-177.53,17.44],[-177.49,17.31],[-177.42,17.15],[-177.33,16.96],[-177.22,16.75],[-177.11,16.55],[-176.99,16.37],[-176.88,16.22],[-176.77,16.08],[-176.64,15.95],[-176.5,15.82],[-176.34,15.7],[-176.16,15.57],[-175.98,15.46],[-175.79,15.37],[-175.6,15.28],[-175.39,15.21],[-175.18,15.16],[-174.97,15.14],[-174.74,15.14],[-174.51,15.18],[-174.29,15.22],[-174.08,15.27],[-173.88,15.33],[-173.69,15.41],[-173.52,15.48],[-173.38,15.56],[-173.25,15.64],[-173.14,15.71],[-173.03,15.78],[-172.9,15.83],[-172.77,15.88],[-172.63,15.9],[-172.52,15.95],[-172.43,16],[-172.38,16.06],[-172.34,16.14],[-172.32,16.21],[-172.31,16.29],[-172.3,16.36],[-172.31,16.44],[-172.31,16.49],[-172.31,16.53],[-172.31,16.55],[-172.34,16.58],[-172.39,16.63],[-172.48,16.72],[-172.59,16.83],[-172.68,16.92],[-172.73,16.97],[-172.76,17],[-172.87,17.2],[-173.09,17.59],[-173.43,18.17],[-173.87,18.96],[-174.21,19.54],[-174.43,19.93],[-174.54,20.13],[-174.53,20.14],[-174.52,20.17],[-174.5,20.2],[-174.46,20.25],[-174.4,20.3],[-174.31,20.35],[-174.19,20.4],[-174.03,20.45],[-173.9,20.51],[-173.78,20.59],[-173.69,20.68],[-173.62,20.79],[-173.53,20.92],[-173.44,21.08]],e5=[[-176.54,13.03],[-176.36,12.97],[-176.17,12.92],[-175.98,12.88],[-175.79,12.84],[-175.6,12.82],[-175.4,12.8],[-175.21,12.79],[-175.01,12.79],[-174.81,12.8],[-174.61,12.81],[-174.42,12.83],[-174.22,12.86],[-174.03,12.9],[-173.83,12.95],[-173.64,13],[-173.45,13.05],[-173.26,13.12],[-173.07,13.18],[-172.88,13.26],[-172.69,13.33],[-172.5,13.41],[-172.31,13.5],[-172.13,13.58],[-171.94,13.68],[-171.76,13.78],[-171.58,13.88],[-171.41,13.99],[-171.24,14.11],[-171.07,14.24],[-170.92,14.38],[-170.77,14.53],[-170.63,14.69],[-170.51,14.85],[-170.39,15.03],[-170.29,15.21],[-170.2,15.4],[-170.12,15.6],[-170.06,15.8],[-170.01,16],[-169.98,16.21],[-169.95,16.43],[-169.94,16.64],[-169.95,16.86],[-169.97,17.08],[-170,17.3],[-170.05,17.51],[-170.1,17.73],[-170.16,17.93],[-170.23,18.14],[-170.29,18.33],[-170.36,18.52],[-170.41,18.7],[-170.46,18.88],[-170.5,19.05],[-170.52,19.21],[-170.55,19.38],[-170.56,19.54],[-170.56,19.69],[-170.56,19.85],[-170.55,20.01],[-170.53,20.16],[-170.51,20.32],[-170.49,20.48],[-170.46,20.65],[-170.43,20.81],[-170.4,20.98],[-170.38,21.15],[-170.35,21.32],[-170.33,21.5],[-170.32,21.67],[-170.31,21.85],[-170.31,22.03],[-170.31,22.21],[-170.33,22.39],[-170.35,22.57],[-170.38,22.75],[-170.41,22.93],[-170.46,23.11],[-170.51,23.28],[-170.57,23.45],[-170.64,23.63],[-170.71,23.79],[-170.79,23.96],[-170.88,24.12],[-170.97,24.28],[-171.07,24.44],[-171.18,24.59],[-171.29,24.73],[-171.41,24.88],[-171.53,25.02],[-171.66,25.15],[-171.8,25.28],[-171.94,25.4],[-172.08,25.52],[-172.23,25.63],[-172.38,25.73],[-172.54,25.83],[-172.7,25.92],[-172.86,26.01],[-173.03,26.09],[-173.2,26.17],[-173.37,26.24],[-173.54,26.3],[-173.71,26.36],[-173.89,26.41],[-174.07,26.45],[-174.25,26.49],[-174.43,26.51],[-174.61,26.53],[-174.79,26.54],[-174.97,26.54],[-175.16,26.53],[-175.34,26.51],[-175.52,26.49],[-175.69,26.45],[-175.87,26.41],[-176.04,26.36],[-176.21,26.31],[-176.38,26.26],[-176.54,26.2],[-176.7,26.15],[-176.86,26.1],[-177.02,26.05],[-177.17,26.01],[-177.33,25.98],[-177.48,25.95],[-177.64,25.94],[-177.8,25.93],[-177.96,25.93],[-178.13,25.94],[-178.31,25.96],[-178.49,25.99],[-178.67,26.02],[-178.87,26.06],[-179.07,26.1],[-179.27,26.14],[-179.48,26.17],[-179.7,26.2],[-179.91,26.21],[-180.13,26.22],[-180.35,26.21],[-180.56,26.19],[-180.77,26.16],[-180.98,26.12],[-181.19,26.07],[-181.4,26],[-181.59,25.92],[-181.79,25.83],[-181.98,25.73],[-182.16,25.62],[-182.33,25.5],[-182.5,25.37],[-182.65,25.23],[-182.8,25.08],[-182.94,24.92],[-183.07,24.75],[-183.19,24.58],[-183.3,24.39],[-183.4,24.21],[-183.49,24.02],[-183.56,23.82],[-183.63,23.62],[-183.68,23.41],[-183.73,23.21],[-183.76,23],[-183.78,22.78],[-183.79,22.57],[-183.78,22.36],[-183.77,22.15],[-183.74,21.94],[-183.71,21.73],[-183.66,21.52],[-183.6,21.31],[-183.53,21.11],[-183.46,20.92],[-183.38,20.73],[-183.29,20.54],[-183.21,20.36],[-183.12,20.18],[-183.03,20.01],[-182.94,19.84],[-182.86,19.68],[-182.78,19.52],[-182.7,19.36],[-182.63,19.2],[-182.57,19.05],[-182.51,18.9],[-182.45,18.75],[-182.4,18.6],[-182.35,18.45],[-182.31,18.3],[-182.27,18.15],[-182.22,17.99],[-182.18,17.84],[-182.14,17.69],[-182.09,17.54],[-182.04,17.39],[-181.98,17.24],[-181.92,17.09],[-181.85,16.94],[-181.78,16.8],[-181.7,16.66],[-181.61,16.53],[-181.51,16.4],[-181.41,16.27],[-181.3,16.15],[-181.19,16.03],[-181.08,15.92],[-180.96,15.82],[-180.83,15.71],[-180.71,15.62],[-180.58,15.52],[-180.45,15.43],[-180.32,15.34],[-180.19,15.26],[-180.05,15.17],[-179.92,15.09],[-179.79,15.01],[-179.65,14.93],[-179.52,14.85],[-179.39,14.76],[-179.26,14.68],[-179.13,14.59],[-178.99,14.5],[-178.86,14.41],[-178.73,14.32],[-178.59,14.22],[-178.46,14.12],[-178.32,14.02],[-178.17,13.92],[-178.03,13.82],[-177.88,13.71],[-177.73,13.61],[-177.57,13.52],[-177.41,13.42],[-177.24,13.33],[-177.07,13.25],[-176.9,13.17],[-176.72,13.1]],o5=[[-126.24,92.48],[-126.1,92.6],[-125.98,92.71],[-125.89,92.8],[-125.83,92.88],[-125.78,92.93],[-125.74,92.99],[-125.7,93.05],[-125.66,93.11],[-125.62,93.16],[-125.58,93.22],[-125.55,93.28],[-125.52,93.35],[-125.5,93.41],[-125.47,93.48],[-125.45,93.55],[-125.43,93.62],[-125.4,93.69],[-125.38,93.75],[-125.37,93.82],[-125.35,93.89],[-125.34,93.97],[-125.34,94.03],[-125.33,94.1],[-125.33,94.17],[-125.33,94.24],[-125.33,94.32],[-125.34,94.39],[-125.34,94.46],[-125.35,94.53],[-125.36,94.6],[-125.38,94.67],[-125.39,94.74],[-125.42,94.81],[-125.44,94.88],[-125.46,94.94],[-125.49,95.01],[-125.51,95.07],[-125.54,95.14],[-125.57,95.2],[-125.61,95.26],[-125.64,95.32],[-125.68,95.38],[-125.72,95.44],[-125.76,95.49],[-125.81,95.55],[-125.86,95.6],[-125.91,95.66],[-125.97,95.72],[-126.04,95.78],[-126.11,95.84],[-126.18,95.89],[-126.25,95.94],[-126.31,95.98],[-126.39,96.02],[-126.46,96.06],[-126.54,96.1],[-126.62,96.14],[-126.7,96.17],[-126.78,96.2],[-126.87,96.23],[-126.95,96.25],[-127.04,96.27],[-127.12,96.29],[-127.2,96.3],[-127.29,96.31],[-127.37,96.31],[-127.45,96.31],[-127.54,96.31],[-127.63,96.31],[-127.72,96.3],[-127.8,96.29],[-127.89,96.28],[-127.98,96.26],[-128.06,96.24],[-128.15,96.22],[-128.23,96.19],[-128.31,96.17],[-128.39,96.13],[-128.47,96.09],[-128.54,96.05],[-128.62,96.01],[-128.69,95.96],[-128.76,95.91],[-128.83,95.86],[-128.9,95.81],[-128.96,95.75],[-129.03,95.69],[-129.09,95.63],[-129.14,95.57],[-129.21,95.47],[-129.28,95.35],[-129.36,95.21],[-129.45,95.03],[-129.52,94.85],[-129.57,94.66],[-129.61,94.45],[-129.64,94.25],[-129.65,94.07],[-129.67,93.93],[-129.68,93.83],[-129.68,93.76],[-129.79,93.69],[-130.01,93.61],[-130.32,93.53],[-130.75,93.43],[-131.07,93.37],[-131.31,93.33],[-131.45,93.31],[-131.49,93.31],[-131.54,93.32],[-131.58,93.33],[-131.62,93.34],[-131.67,93.34],[-131.71,93.35],[-131.75,93.37],[-131.79,93.38],[-131.84,93.39],[-131.88,93.4],[-131.92,93.41],[-131.96,93.42],[-132,93.43],[-132.04,93.45],[-132.08,93.46],[-132.12,93.48],[-132.16,93.5],[-132.2,93.52],[-132.24,93.54],[-132.28,93.56],[-132.32,93.57],[-132.36,93.59],[-132.4,93.61],[-132.43,93.64],[-132.47,93.66],[-132.5,93.69],[-132.54,93.71],[-132.57,93.74],[-132.61,93.77],[-132.64,93.8],[-132.68,93.82],[-132.71,93.85],[-132.74,93.88],[-132.77,93.91],[-132.8,93.94],[-132.83,93.97],[-132.87,94],[-132.89,94.03],[-132.92,94.06],[-132.95,94.09],[-132.97,94.13],[-133,94.17],[-133.04,94.21],[-133.09,94.25],[-133.14,94.29],[-133.21,94.31],[-133.29,94.31],[-133.38,94.29],[-133.5,94.24],[-133.59,94.19],[-133.68,94.13],[-133.75,94.08],[-133.82,94.01],[-133.88,93.95],[-133.93,93.89],[-133.99,93.82],[-134.03,93.75],[-134.08,93.68],[-134.13,93.61],[-134.18,93.53],[-134.22,93.46],[-134.26,93.38],[-134.31,93.3],[-134.34,93.22],[-134.38,93.14],[-134.41,93.06],[-134.44,92.98],[-134.46,92.89],[-134.48,92.81],[-134.5,92.72],[-134.52,92.64],[-134.53,92.55],[-134.55,92.47],[-134.56,92.38],[-134.57,92.3],[-134.57,92.21],[-134.58,92.12],[-134.58,92.03],[-134.57,91.95],[-134.57,91.86],[-134.56,91.78],[-134.55,91.69],[-134.54,91.61],[-134.52,91.52],[-134.5,91.44],[-134.48,91.35],[-134.45,91.27],[-134.43,91.18],[-134.4,91.1],[-134.37,91.01],[-134.34,90.93],[-134.3,90.85],[-134.27,90.78],[-134.23,90.7],[-134.19,90.63],[-134.14,90.56],[-134.1,90.5],[-134.05,90.43],[-134,90.37],[-133.96,90.31],[-133.91,90.24],[-133.85,90.18],[-133.8,90.12],[-133.74,90.07],[-133.69,90.01],[-133.63,89.96],[-133.57,89.91],[-133.51,89.86],[-133.44,89.82],[-133.38,89.77],[-133.31,89.73],[-133.24,89.69],[-133.17,89.64],[-133.1,89.6],[-133.03,89.57],[-132.96,89.53],[-132.88,89.5],[-132.81,89.48],[-132.73,89.45],[-132.66,89.42],[-132.59,89.4],[-132.51,89.37],[-132.44,89.35],[-132.36,89.33],[-132.29,89.32],[-132.21,89.3],[-132.13,89.29],[-132.05,89.28],[-131.97,89.28],[-131.89,89.27],[-131.81,89.27],[-131.73,89.27],[-131.65,89.28],[-131.57,89.28],[-131.49,89.29],[-131.41,89.3],[-131.33,89.31],[-131.22,89.31],[-131.09,89.3],[-130.92,89.28],[-130.73,89.25],[-130.56,89.21],[-130.42,89.16],[-130.31,89.09],[-130.22,89],[-130.14,88.91],[-130.08,88.8],[-130.03,88.69],[-129.99,88.55],[-129.95,88.41],[-129.9,88.24],[-129.85,88.06],[-129.78,87.87],[-129.71,87.7],[-129.63,87.56],[-129.54,87.45],[-129.45,87.38],[-129.35,87.32],[-129.25,87.29],[-129.15,87.28],[-129.04,87.28],[-128.92,87.31],[-128.77,87.34],[-128.6,87.39],[-128.4,87.45],[-128.19,87.49],[-127.98,87.52],[-127.74,87.52],[-127.5,87.51],[-127.16,87.49],[-126.75,87.46],[-126.24,87.43],[-125.64,87.38],[-125.17,87.35],[-124.83,87.34],[-124.62,87.33],[-124.53,87.34],[-124.44,87.35],[-124.36,87.36],[-124.27,87.38],[-124.18,87.4],[-124.09,87.42],[-124.01,87.45],[-123.92,87.48],[-123.84,87.52],[-123.75,87.56],[-123.67,87.6],[-123.59,87.64],[-123.52,87.69],[-123.44,87.74],[-123.37,87.79],[-123.3,87.85],[-123.23,87.9],[-123.17,87.96],[-123.1,88.03],[-123.04,88.09],[-122.98,88.16],[-122.92,88.23],[-122.87,88.3],[-122.81,88.38],[-122.76,88.45],[-122.72,88.53],[-122.68,88.61],[-122.64,88.69],[-122.61,88.78],[-122.58,88.86],[-122.55,88.95],[-122.52,89.04],[-122.5,89.13],[-122.48,89.22],[-122.46,89.31],[-122.45,89.4],[-122.44,89.49],[-122.44,89.57],[-122.43,89.66],[-122.43,89.75],[-122.44,89.84],[-122.46,89.96],[-122.51,90.1],[-122.59,90.28],[-122.69,90.49],[-122.79,90.67],[-122.91,90.84],[-123.02,90.98],[-123.14,91.1],[-123.24,91.2],[-123.32,91.27],[-123.38,91.32],[-123.42,91.34],[-123.46,91.37],[-123.5,91.39],[-123.54,91.41],[-123.59,91.44],[-123.63,91.46],[-123.67,91.48],[-123.71,91.5],[-123.76,91.51],[-123.8,91.53],[-123.84,91.55],[-123.89,91.56],[-123.93,91.58],[-123.98,91.59],[-124.02,91.6],[-124.07,91.61],[-124.12,91.62],[-124.17,91.63],[-124.21,91.64],[-124.26,91.64],[-124.31,91.65],[-124.36,91.65],[-124.4,91.65],[-124.45,91.65],[-124.49,91.66],[-124.54,91.66],[-124.58,91.66],[-124.63,91.66],[-124.68,91.65],[-124.73,91.65],[-124.77,91.65],[-124.82,91.64],[-124.87,91.64],[-124.92,91.63],[-124.96,91.62],[-125.01,91.61],[-125.05,91.6],[-125.1,91.59],[-125.14,91.57],[-125.18,91.55],[-125.23,91.54],[-125.29,91.51],[-125.37,91.46],[-125.47,91.41],[-125.58,91.34],[-125.72,91.36],[-125.86,91.45],[-126.02,91.63],[-126.19,91.9],[-126.29,92.12],[-126.3,92.32]],Tc=[[-128.57,85.48],[-128.4,85.47],[-128.23,85.47],[-128.06,85.47],[-127.89,85.47],[-127.72,85.47],[-127.55,85.47],[-127.37,85.47],[-127.19,85.46],[-127.01,85.46],[-126.83,85.45],[-126.64,85.44],[-126.45,85.43],[-126.26,85.42],[-126.06,85.41],[-125.86,85.39],[-125.65,85.38],[-125.44,85.38],[-125.22,85.38],[-125,85.38],[-124.78,85.39],[-124.56,85.41],[-124.34,85.44],[-124.12,85.48],[-123.9,85.52],[-123.69,85.58],[-123.47,85.66],[-123.27,85.74],[-123.06,85.83],[-122.86,85.94],[-122.67,86.05],[-122.49,86.18],[-122.31,86.31],[-122.14,86.46],[-121.97,86.61],[-121.82,86.77],[-121.67,86.94],[-121.54,87.12],[-121.41,87.3],[-121.3,87.49],[-121.19,87.69],[-121.09,87.89],[-121.01,88.1],[-120.94,88.31],[-120.88,88.53],[-120.83,88.75],[-120.8,88.97],[-120.78,89.19],[-120.77,89.42],[-120.78,89.64],[-120.8,89.87],[-120.83,90.1],[-120.88,90.32],[-120.95,90.54],[-121.03,90.76],[-121.12,90.97],[-121.22,91.18],[-121.33,91.38],[-121.46,91.58],[-121.59,91.77],[-121.73,91.95],[-121.87,92.13],[-122.02,92.3],[-122.17,92.46],[-122.31,92.61],[-122.45,92.76],[-122.59,92.9],[-122.71,93.04],[-122.82,93.17],[-122.92,93.31],[-123.01,93.44],[-123.1,93.57],[-123.17,93.71],[-123.24,93.84],[-123.29,93.98],[-123.35,94.12],[-123.4,94.26],[-123.44,94.4],[-123.49,94.54],[-123.53,94.69],[-123.57,94.84],[-123.62,94.99],[-123.67,95.14],[-123.72,95.29],[-123.78,95.44],[-123.84,95.58],[-123.91,95.73],[-123.98,95.87],[-124.06,96.01],[-124.15,96.15],[-124.24,96.28],[-124.34,96.41],[-124.45,96.54],[-124.56,96.66],[-124.67,96.77],[-124.79,96.88],[-124.92,96.99],[-125.04,97.09],[-125.18,97.18],[-125.31,97.27],[-125.45,97.35],[-125.6,97.43],[-125.75,97.5],[-125.89,97.57],[-126.05,97.62],[-126.2,97.68],[-126.36,97.72],[-126.52,97.76],[-126.67,97.79],[-126.83,97.82],[-127,97.84],[-127.16,97.85],[-127.32,97.85],[-127.48,97.85],[-127.64,97.84],[-127.8,97.82],[-127.96,97.8],[-128.11,97.77],[-128.27,97.73],[-128.42,97.69],[-128.57,97.63],[-128.72,97.58],[-128.86,97.51],[-129,97.45],[-129.14,97.37],[-129.27,97.29],[-129.4,97.2],[-129.53,97.11],[-129.65,97.02],[-129.76,96.92],[-129.87,96.82],[-129.98,96.71],[-130.08,96.6],[-130.18,96.5],[-130.28,96.39],[-130.37,96.29],[-130.46,96.18],[-130.54,96.09],[-130.63,95.99],[-130.72,95.9],[-130.8,95.82],[-130.89,95.74],[-130.98,95.67],[-131.08,95.6],[-131.18,95.54],[-131.28,95.48],[-131.39,95.44],[-131.51,95.4],[-131.65,95.37],[-131.79,95.35],[-131.96,95.34],[-132.14,95.34],[-132.35,95.36],[-132.58,95.38],[-132.83,95.4],[-133.07,95.41],[-133.31,95.4],[-133.54,95.37],[-133.76,95.32],[-133.96,95.25],[-134.15,95.17],[-134.33,95.08],[-134.5,94.97],[-134.66,94.85],[-134.81,94.73],[-134.95,94.59],[-135.08,94.45],[-135.2,94.3],[-135.31,94.14],[-135.42,93.98],[-135.52,93.81],[-135.61,93.64],[-135.69,93.47],[-135.76,93.28],[-135.82,93.1],[-135.88,92.91],[-135.92,92.73],[-135.96,92.53],[-135.99,92.34],[-136,92.15],[-136.01,91.95],[-136.01,91.76],[-136,91.56],[-135.98,91.37],[-135.96,91.18],[-135.92,90.99],[-135.87,90.8],[-135.82,90.61],[-135.76,90.43],[-135.68,90.25],[-135.61,90.07],[-135.52,89.89],[-135.43,89.73],[-135.32,89.56],[-135.22,89.4],[-135.1,89.25],[-134.98,89.1],[-134.85,88.96],[-134.71,88.82],[-134.57,88.69],[-134.43,88.57],[-134.28,88.45],[-134.13,88.35],[-133.97,88.24],[-133.81,88.15],[-133.65,88.06],[-133.48,87.97],[-133.32,87.9],[-133.16,87.82],[-133,87.75],[-132.84,87.68],[-132.69,87.62],[-132.54,87.55],[-132.39,87.48],[-132.25,87.41],[-132.11,87.34],[-131.98,87.26],[-131.85,87.18],[-131.73,87.09],[-131.61,87],[-131.49,86.9],[-131.37,86.8],[-131.25,86.7],[-131.13,86.59],[-131.01,86.48],[-130.88,86.37],[-130.76,86.26],[-130.62,86.16],[-130.49,86.06],[-130.35,85.96],[-130.2,85.88],[-130.05,85.8],[-129.9,85.73],[-129.74,85.67],[-129.58,85.62],[-129.41,85.57],[-129.25,85.54],[-129.08,85.51],[-128.91,85.5],[-128.74,85.48]],n5=t5;function ri(t){const[o,e,n,s]=zc(t);return(a,r,h=0)=>{if(a<o-h||a>n+h||r<e-h||r>s+h)return!1;if(We(a,r,t))return!0;if(h>0){for(let f=0,p=t.length-1;f<t.length;p=f++)if(kc(a,r,...t[p],...t[f])<h)return!0}return!1}}function e2(t){const o=t.water,e=Cs.area(o.map(([s,a])=>new Me(s,a)));if(!Number.isFinite(e)||!e||o.some(([s,a],r)=>{const[h,f]=o[(r+1)%o.length],[p,v]=o[(r+2)%o.length];return h===s&&f===a||p===s&&v===a}))throw Error("Invalid water outline: "+t.id);const n=e<0?[...o].reverse():o;return{...t,water:n,wet:ri(n),apron:ri(t.deck)}}const rs=e2({id:"north",centre:[-176.66,20.09],water:n5,deck:e5,depths:[1.78,.9],ladders:[[[-178.11,23.3],[-177.61,23.28],[-177.88,22.37]],[[-172.45,17.46],[-172,17.43],[-172.72,16.35]]],steps:{start:[-179.26,17.59],forward:[.44,.898]},rings:[[-181.36,16],[-170.94,16.86],[-178.35,24.68]]}),or=e2({id:"middle",centre:[-128.57,91.95],water:o5,deck:Tc,depths:[1.78,.9],ladders:[[[-134.86,92.71],[-134.94,92.21],[-134.17,92.55]]],steps:{start:[-125.17,87.38],forward:[.25,.968],bend:[-124.56,89.45]},showers:[[-121.7,90.21],[-121.7,90.59]],drains:[[-136.5,93]],covers:[[-135.1,93.7]],rings:[[-121.37,89.15],[-135.77,95.35]]}),s5=rs.wet,a5=or.wet;function W1(t,o){return rs.apron(t,o)||or.apron(t,o)}function o2(t){function o(n,s){t.beginPath();for(const[a,r]of n)t.lineTo(a,r);t.closePath(),t.fillStyle=s,t.fill()}function e(n,s){t.strokeStyle=s,t.lineWidth=n,t.stroke()}return{draw:o,edge:e}}function r5(t,{deck:o,water:e}){t.save();const{draw:n,edge:s}=o2(t);n(o,"#00ff00"),s(.08,"rgba(0,255,115,0.29)"),n(e,"#ffff00"),s(.055,"#00ff00"),t.globalCompositeOperation="lighter";for(let a=0;a<8;a++)s(.72+a*.03,"#00000e");t.restore()}let Mr;const n2=`
uniform sampler2D uPoolPlan;
vec3 readPool(vec2 p, bool middle) {
  vec2 local = (p - (middle ? vec2(-141.0,80.0) : vec2(-189.0,8.0))) / 24.0;
  if (max(abs(local.x-0.5),abs(local.y-0.5)) >= 0.5) return vec3(0.0);
  return texture2D(uPoolPlan,vec2(local.x*0.5+(middle ? 0.5 : 0.0),local.y)).rgb;
}
`;function s2(){if(Mr)return Mr;const t=document.createElement("canvas");t.width=2048,t.height=1024;const o=t.getContext("2d");o.fillStyle="black",o.fillRect(0,0,2048,1024);const e=1024/24,{draw:n,edge:s}=o2(o);for(const[r,h,f,p]of[[0,-189,8,rs],[1024,-141,80,or]]){if(o.save(),o.beginPath(),o.rect(r,0,1024,1024),o.clip(),o.setTransform(e,0,0,e,r-h*e,-f*e),o.lineJoin="round",!r){const v=Ur.surfaces.find(w=>w.id==="north-pool-lawn");n(v.outline,"#004000");for(const w of Ur.surfaces)if(w.finish==="crazy-paving"&&w.id!=="north-pool-patio-front-paving"){w.outline&&n(w.outline,"#400000");for(const l of w.lines??[]){o.beginPath();for(const[c,d]of l)o.lineTo(c,d);s(w.width,"#400000")}}}r5(o,p),o.restore()}const a=new Qa(t);return a.flipY=!1,a.generateMipmaps=!1,a.minFilter=Oa,Mr=a,a}const[kr,ci]=io.gateway.points,Ea=ae(io.lane.from,[io.lane.to[0]-io.lane.from[0],io.lane.to[1]-io.lane.from[1]]),Va=ae(kr,[ci[0]-kr[0],ci[1]-kr[1]]),a2=-R0(Va,Ea.ox,Ea.oz)[1]/(Va.cx*Ea.ax+Va.cz*Ea.az),Oe=ae(pt(Ea,a2,0),[Va.cx,Va.cz]),oe=ae(go.foot,[go.toward[0]-go.foot[0],go.toward[1]-go.foot[1]]),ce=.6,vo=go.end,ko=go.risers,{foot:zr,toward:ii}=Mn.steps,e1=ae(zr,[ii[0]-zr[0],ii[1]-zr[1]]),Be=ae(Ds.axis.origin,Ds.axis.along),R1={id:"elena-south",name:"Calle Elena (south)",pts:Ri.find(t=>t.id==="elena-south").points,hw:.75,front:1.37,walk:[0,99],kind:1},Bo=ae(de.foot,[de.toward[0]-de.foot[0],de.toward[1]-de.foot[1]]),r2=Qh(e1,Bo),Ec=15.8,ma=[-154.45,99.4],C1=pt(Bo,Ec,0),Ge=ae(ma,[C1[0]-ma[0],C1[1]-ma[1]]),qo=Math.hypot(C1[0]-ma[0],C1[1]-ma[1]),c2={id:"eva-west",name:"Calle Eva",pts:[R1.pts[R1.pts.length-1],de.foot,pt(Bo,3.45,0)],hw:1,front:1.8,walk:[0,99],kind:1},i2={id:"miguel-inner",name:"Calle Miguel inner walk",pts:[[-168.53,75.51],[-163.6,83.7],ma],hw:.85,front:2.3,walk:[0,99],kind:2},Ko=[{id:"pool-link",name:"North pool path",pts:[[-168.6,19.7],[-164.75,18.93]],hw:.8,front:2.2,walk:[0,99],kind:1},{id:"elena-north",name:"Calle Elena",pts:[io.lane.from,io.lane.to],hw:.75,front:2,walk:[0,99],kind:1},{id:"cervantes",name:"Calle Miguel de Cervantes",pts:[[-133,45.55],[-142.06,50.89],[-154.127,58.085],[-158.44,60.66],[-162.75,63.22],[-186.03,77.1],[-192,80.7]],hw:.75,front:1.9,walk:[7.5,54.5],kind:1},R1,i2,c2],E0=ae(co.frame.origin,co.frame.along),No=co.frame.length,B0=co.frame.halfWidth,D0=co.level.rise,Cn=D0+2.65,fn=.087,Za=.94,Ws=.94,wa=co.doors.map(t=>{const o=Math.max(t.along,co.level.rampLength+Ws+.26+t.width/2),e=t.width/2+.26+Ws/2;return{...t,along:o,bays:[o-e,o+e]}});function tc(t,o,e=0){return Math.abs(o)<=B0+Za-e&&wa.some(n=>n.side*o>0&&n.bays.some(s=>Math.abs(s-t)<Ws/2-e))}const i1=Pa.points.map(([t,o])=>R0(E0,t,o)),Te={a0:No,a1:(i1[0][0]+i1[1][0])/2,hw:Math.abs(i1[0][1]-i1[1][1])/2},c5={a0:-1.6},Qe={a0:Te.a1,a1:Te.a1+5,hw:1.7,path:.95},Ve=ae([-170.75,68.45],[.3,.954]),Zo=1.15,Do=7.4,xe=1.45,nn=ce+2.85,ec=[-176.66,20.09],oc=[-128.57,91.95],i5=-.16,ne={x0:-185,x1:-168.3,z0:10.6,z1:29.4},Mo=[{id:"walk-apron",f:E0,a0:c5.a0,a1:.02,c0:-B0,c1:B0,kind:1,y:0},{id:"walkway",f:E0,a0:0,a1:No,c0:-B0,c1:B0,kind:2,y:D0},{id:"walk-court",f:E0,a0:Te.a0,a1:Te.a1,c0:-Te.hw,c1:Te.hw,kind:2,y:D0},{id:"miguel",f:Ve,a0:0,a1:Do,c0:-xe,c1:xe,kind:2,y:ce},{id:"junction",f:ae([-145.08,52.69],[.5034,.864]),a0:-1.6,a1:1.6,c0:-1.6,c1:1.6,kind:1,y:0},{id:"walk-garden",f:E0,a0:Qe.a0,a1:Qe.a1-.5,c0:-.95,c1:Qe.path,kind:1,y:D0},{id:"miguel-return",f:Ge,a0:-.25,a1:qo,c0:-1.27,c1:1.27,kind:2,y:ce}];function l5(t,o){if(t<0)return 0;const{rampAcross:e,rampLength:n,risers:s}=co.level;return o>e[0]?Math.min(1,t/n)*D0:D0*s.filter(a=>t>=a).length/s.length}function h5(t,o){return t<0?0:t>=de.end?.5+(ce-.5)*Math.min(1,(t-de.end)/(Ec-de.end)):o>=de.across[0]&&o<=de.across[1]?.5*de.risers.filter(e=>t>=e).length/de.risers.length:.5*t/de.end}function qc(t,o){const e=Jl(t,o);if(e!==void 0)return e;const n=Wl(t,o);if(n!==void 0)return n;const s=nh(t,o);if(s!==void 0)return s;const a=Kh(t,o);if(a!==void 0)return a;const[r,h]=R0(E0,t,o);if(r>=0&&r<=No&&Math.abs(h)<=B0)return l5(r,h);if(tc(r,h))return D0+fn;if(r>No&&r<=Te.a1&&Math.abs(h)<=Te.hw||r>Te.a1&&r<=Qe.a1+.3&&Math.abs(h)<=Qe.hw+.3)return D0;const[f,p]=R0(e1,t,o);if(f>=0&&f<=Mn.steps.end&&Math.abs(p)<=Mn.steps.width/2)return qn*Mn.steps.risers.filter(g=>f>=g).length/Mn.steps.count;const v=r2.height(t,o);if(v!==void 0)return v;const[w,l]=R0(oe,t,o);if(w>0&&Math.abs(l)<2.2)return w>=vo?ce:l>=go.across[0]?ce*ko.filter(g=>w>=g).length/ko.length:ce*w/vo;const[c,d]=R0(Bo,t,o);if(c>=0&&c<Ec+1.1&&Math.abs(d)<1.1)return h5(c,d);const[i,u]=R0(Ge,t,o);if(i>-.5&&i<=qo&&Math.abs(u)<1.4)return ce;const[b,x]=R0(Ve,t,o);return b>-1&&b<Do+1&&Math.abs(x)<2||cs(i2,t,o).d<2?ce:0}function cs(t,o,e){let n={d:1/0,s:0,side:0},s=0;for(let a=0;a+1<t.pts.length;a++){const r=t.pts[a],h=t.pts[a+1],f=h[0]-r[0],p=h[1]-r[1],v=Math.hypot(f,p);let w=((o-r[0])*f+(e-r[1])*p)/(v*v);w=Math.max(0,Math.min(1,w));const l=r[0]+f*w,c=r[1]+p*w,d=Math.hypot(o-l,e-c);d<n.d&&(n={d,s:s+w*v,side:Math.sign(f*(e-r[1])-p*(o-r[0]))}),s+=v}return n}function Go(t,o,e,n=0){const[s,a]=R0(t.f,o,e);return s>=t.a0-n&&s<=t.a1+n&&a>=t.c0-n&&a<=t.c1+n}function ze(t,o,e,n,s){return[pt(t,o,n),pt(t,e,n),pt(t,e,s),pt(t,o,s)]}function d5(t,o){const e=[];for(let n=0;n+1<t.pts.length;n++){const s=t.pts[n],a=t.pts[n+1],r=a[0]-s[0],h=a[1]-s[1],f=Math.hypot(r,h),p=r/f,v=h/f,w=-v*o,l=p*o,c=.02;if(e.push([[s[0]-p*c+w,s[1]-v*c+l],[a[0]+p*c+w,a[1]+v*c+l],[a[0]+p*c-w,a[1]+v*c-l],[s[0]-p*c-w,s[1]-v*c-l]]),n>0){const d=[];for(let i=0;i<16;i++){const u=i/16*Math.PI*2;d.push([s[0]+Math.cos(u)*o,s[1]+Math.sin(u)*o])}e.push(d)}}return e}function wo(t,o,e,n){const s=o.map(([a,r,h])=>[a,n??r-e,h]);if(s.some((a,r)=>!(a[1]<o[r][1])))throw Error("Slab needs positive thickness");t.quad(...o),t.quad(s[3],s[2],s[1],s[0]);for(let a=0;a<4;a++){const r=(a+1)%4;t.quad(s[a],s[r],o[r],o[a])}}function xa(t,o){if(o.length<2)throw Error("Sweep needs at least two sections");const e=o.length-1;for(let w=1;w<=e;w++){const l=o[w-1],c=o[w];for(let d=0;d<4;d++){const i=(d+1)%4;t.quad(l[d],l[i],c[i],c[d])}}const[n,s,a,r]=o[0];t.quad(r,a,s,n);const[h,f,p,v]=o[e];t.quad(h,f,p,v)}function Rs(t,o){xa(t,o.map(({left:e,right:n,base:s,top:a})=>{if(!(a>s)||e[0]===n[0]&&e[1]===n[1])throw Error("Wall needs positive height and width");return[[e[0],s,e[1]],[e[0],a,e[1]],[n[0],a,n[1]],[n[0],s,n[1]]]}))}function nc(t,o,e,n,s,a=[]){if(!(n>e))throw Error("Wall needs positive thickness");const r=[s,...a].map((w,l)=>{const c=w[0],d=w.at(-1);d&&c[0]===d[0]&&c[1]===d[1]&&(w=w.slice(0,-1));const i=zo(w);if(!i)throw Error("Empty wall contour");return i>0==(l===0)?w:[...w].reverse()}),h=([w,l],c)=>{const[d,i]=pt(o,w,c);return[d,l,i]},f=r.map(w=>w.map(([l,c])=>new Me(l,c))),p=Cs.triangulateShape(f[0],f.slice(1)),v=r.flat();for(const w of[-1,1]){const l=t.vertexCount,c=[o.cx*w,0,o.cz*w];for(const d of v)t.vertex(h(d,w<0?e:n),c,...d);for(const[d,i,u]of p)w>0?t.tri(l+d,l+i,l+u):t.tri(l+d,l+u,l+i)}for(const w of r)w.forEach((l,c)=>{const d=w[(c+1)%w.length];t.quad(h(l,e),h(d,e),h(d,n),h(l,n))})}const f5=()=>q0({key:"eva-mat",surface:`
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
}`}),u5=()=>q0({key:"eva-cover",surface:`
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
}`});function l2(t,o,e){const n=h0(2708),s=t(q0({key:"eva-leaf",params:{side:lo},translucency:!0,surface:`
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
}`})),a=t(o.bark),r=new tt(0,1,0),h=y=>y.toArray();function f(y,P,I,T=I*.65){T=Math.max(T,.0035);const E=P.clone().sub(y).normalize(),_=E.clone().cross(Math.abs(E.y)>.96?new tt(1,0,0):r).normalize(),A=E.clone().cross(_),G=I>.036?8:3;let D=y.clone().addScaledVector(_,I),W=P.clone().addScaledVector(_,T);for(let q=1;q<=G;q++){const j=Math.PI*2*q/G,L=_.clone().multiplyScalar(Math.cos(j)).addScaledVector(A,Math.sin(j)),R=y.clone().addScaledVector(L,I),V=P.clone().addScaledVector(L,T);a.quad(h(D),h(R),h(V),h(W)),I>.024&&(a.quad(h(y),h(R),h(R),h(D)),a.quad(h(P),h(W),h(W),h(V))),D=R,W=V}}function p(y,P,I,T,E,_=0,A=n,G=1){if(I<.001)return;const D=Math.cos(P),W=Math.sin(P),q=y.clone().add(new tt(D*I,T,W*I*G)),j=y.clone().lerp(q,.49);j.y+=I*.21,s.seed=_+A();for(const L of[-1,1]){const R=j.clone().add(new tt(W*E*L,-E*.38,-D*E*L*G)),V=y.clone().lerp(q,.81).add(new tt(W*E*L*.66,I*.08,-D*E*L*G*.66));s.quadUV(h(y),h(R),h(V),h(q),[.5,0],[.5+L*.5,.48],[.5+L*.33,.81],[.5,1])}}function v(y,P,I,T=0,E=1){const _=n()*6;for(let A=0;A<I;A++){const G=P*(.51+.6*n());p(y,_+A*2.4,G,G*(n()*1.9-.96),G*(T?.43:.24),T,n,E)}}function w(y,P,I,T,E=0){const _=a.idx.length,A=s.idx.length;for(let G=0;G<T*(.55+e*.45);G++){const D=G*2.4,W=I*Math.sqrt(n()),q=y.clone().add(new tt(Math.cos(D)*W,P*(.5+n()*.51),Math.sin(D)*W));f(y,q,.009,.003);for(let j=1;j<=3;j++)v(y.clone().lerp(q,j/3),.089+I*.13,6);E&&n()<.23&&v(q,.048,7,E)}y.x>ga-I-.12&&y.x<Vn[1]+I+.12&&y.z>1&&(a.idx.length=_,s.idx.length=A)}for(const[y,P]of[[.17,5.8],[7.21,18.76],[20.66,24.06]]){for(let I=y;I<P;I+=.14)w(new tt(I,be(I)+.05,1.31),.35+n()*.059,.137,9);for(let I=y+.51;I<P;I+=1.26+n()*.75)w(new tt(I,be(I)+.05,2.1+n()*.49),.4+n()*.48,.31,18,1)}for(const[y,P]of[[16.42,20.64],[23.73,29.43],[32.12,34.13]])for(let I=y;I<P;I+=.26)w(new tt(I,y>32?.66:be(y)+.26,y>32?-2.067:-1.26),.46+n()*.36,.17,14,n()<.5?2:1);function l(y,P,I,T,E){const _=y.clone().add(new tt(Math.cos(P)*I,I*(.31+n()),Math.sin(P)*I));if(y.x<22?(T===3&&(_.y+=.76*I),_.z=Math.max(-1.24,Math.min(_.y<2.98?-.99:.72,_.z))):_.z=Math.max(-3.19,Math.min(-2.28,_.z)),E>.035){const A=y.clone().lerp(_,.43);A.y-=.09*I,A.x+=.11*I*Math.sin(P),f(y,A,E,E*.83),f(A,_,E*.83,E*.64)}else f(y,_,E,E*.64);if(T)for(let A=0;A<3;A++)l(_,P+A*2.1+n(),I*.66,T-1,E*.56);else{const A=y.x<22?.315:.263;for(let G=0;G<4;G++)v(y.clone().lerp(_,.25*(G+1)),A,9)}}const c=new tt(31.47,.82,-3.05),d=t(o.pot);for(let y=0;y<20;y++){const P=(I,T,E)=>[c.x+Math.cos(I*Math.PI/10)*T,E,c.z+Math.sin(I*Math.PI/10)*T];d.quad(P(y,.18,.82),P(y,.265,1.24),P(y+1,.265,1.24),P(y+1,.18,.82)),d.quad(P(y,.27,1.19),P(y,.27,1.26),P(y+1,.27,1.26),P(y+1,.27,1.19)),t(o.soil).quad(P(y,0,1.24),P(y+1,.27,1.24),P(y+1,.27,1.24),P(y,.27,1.24))}const i=new tt(31.31,2.14,-2.91);f(c,i,.042);for(let y=0;y<8;y++)l(i,y*2.4,.23+.03*y,1,.018);w(new tt(31.47,1.21,-3.05),.32,.21,14);const u=new tt(17.34,.87,-1.31),b=new tt(17.04,2.73,-1.03),x=new tt(17.37,1.63,-1.26),g=[[u,.135],[u.clone().lerp(x,.68),.111],[x,.11],[x.clone().lerp(b,.22),.099],[b,.078]];for(let y=0;y<12;y++){let P=function(I,T){const[E,_]=g[I],A=T*Math.PI/6;return h(E.clone().add(new tt(Math.cos(A)*_,0,Math.sin(A)*_)))};for(let I=1;I<g.length;I++)a.quad(P(I-1,y),P(I,y),P(I,y+1),P(I-1,y+1));a.quad(h(b),P(4,y+1),P(4,y+1),P(4,y))}for(const y of[-1,1]){const P=x.clone().lerp(b,y<0?.39:.68),I=P.clone().add(new tt(y*.24,.32,.055)),T=I.clone().add(new tt(y*.46,.43,.19));f(P,I,.069,.054),f(I,T,.057,.039),l(T,y<0?2.7:.31,.58,2,.039)}for(let y=0;y<12;y++)l(b,y*2.4,.32+n()*.2,2,.028);for(let y=0;y<6;y++)l(b,y*1.04,.73+n()*.36,3,.081);for(let y=0;y<5;y++){const P=new tt(8.97+n()*.77,.83,-2.98+n()*.5),I=P.clone().add(new tt(n()*.48-.24,1.1+n(),n()*.54-.27));f(P,I,.094,.063);for(let T=0;T<9;T++){const E=.5+y*.82+T*Math.PI+.24*n(),_=I.clone().add(new tt(Math.cos(E)*n()*.83,.32+n()*.76,Math.sin(E)*n()*.87));f(I,_,.03,.015);const A=.29+n()*.73,G=.53+n()*.91,D=.213+n()*.14;s.seed=.18+n()*.77;const W=Math.cos(E),q=Math.sin(E);for(const j of[-1,1]){let L=_,R=_.clone().add(new tt(q*.005*j,0,-W*.005*j));for(let V=1;V<=9;V++){const B=V/9,N=D*Math.pow(Math.sin(Math.PI*B),.56),U=.24*Math.sin(B*Math.PI),$=_.clone().add(new tt(W*A*B,G*B+U,q*A*B)),at=$.clone().add(new tt(q*N*j,-N*(.35+.27*Math.sin(B*11+y)),-W*N*j)),ht=(V-1)/9;if(V===1||V===9||(T+3*y+V*2+j)%13!==0)s.quadUV(h(L),h($),h(at),h(R),[.5,ht],[.5,B],[.5+.5*j,B],[.5+.5*j,ht]);else{const _t=R.clone().lerp(at,.8);s.quadUV(h(L),h($),h(_t),h(R),[.5,ht],[.5,B],[.5+.5*j,B],[.5+.5*j,ht])}L=$,R=at}}}}const M=h0(2706);function z(y){let P=y;const I=3+Math.floor(M()*5);for(let T=0;T<I;T++){const E=P.clone().add(new tt(M()*.13-.065,-.108,-.027));f(P,E,.008,.006);for(let _=0;_<6;_++){const A=.086+M()*.105;p(E,_*2.4+T,A,A*(M()-.72),A*.32,0,M)}P=E}}function k(y,P,I,T,E=1){const _=(G,D,W,q=0)=>v(G,D,W,q,E),A=y.clone().lerp(P,.68);y.x>33&&A.set(34.25,2.98,-2.12),A.x-=.16,f(y,A,.032),f(A,P,.024);for(let G=0;G<6;G++){const D=.28+.12*G,W=y.clone().lerp(A,D),q=G%2?1:-1,j=W.clone().add(new tt((.09+n()*.21)*q,.21+n()*.19,(y.z>0?-.06:.06)*E));for(let L=1;L<=3;L++){const R=W.clone().lerp(j,L/4),V=R.clone().add(new tt(q*(.06+.17*n()),n()*.29-.095,(y.z>0?-1:1)*.085*E));f(R,V,.005,.002),_(V,.165,6),T&&G>2&&n()<.42&&_(V,.065,6,T)}f(W,j,.009),_(j,.177,9),_(W,.126,6)}for(const G of[-1,1]){let D=P;for(let W=1;W<=12;W++){const q=P.clone().addScaledVector(I,W*G/12);q.y+=.13*Math.sin(W*.75)+.16*Math.sin(W*.49+y.x)-.095*n(),f(D,q,.014),q.z>3&&q.x>7.45&&q.x<14.2&&W%2===0&&z(q);for(let j=0;j<6;j++){const L=q.clone().add(new tt(n()*.38-.19,n()*.66-.36,(n()*.36-.18)*E));f(q,L,.004),_(L,.194,8),_(q.clone().lerp(L,.49),.154,5),T&&n()<.71&&_(L,.099,9,T)}D=q}}}for(const[y,P,I]of[[3.56,3.36,1],[8.46,3.32,2],[12.35,3.32,1],[16.63,4.37,0],[22,4.33,1]])k(new tt(y,be(y),P),new tt(y,be(y)+2.06,P-.04),new tt(y===16.63?1.34:y===22?1.02:1.81,0,0),I);k(new tt(27.6,.94,.94),new tt(27.6,2.78,.935),new tt(.78,0,0),1,.165),k(new tt(28.87,.86,-1.22),new tt(28.68,3.68,-1.19),new tt(1.49,0,0),1),k(new tt(33.73,.66,-2.05),new tt(34.33,3.38,-.89),new tt(0,0,1.32),1),k(new tt(11.27,.77,-5.43),new tt(11.24,2.67,-4.58),new tt(0,0,1.68),1),k(new tt(24.05,.63,1.69),new tt(24.09,2.74,2.16),new tt(0,0,.94),1);for(let y=32.2;y<34.1;y+=.13){const P=new tt(y,.68,-2.03);for(let I=0;I<13;I++)p(P,I*2.4,.18+n()*.21,.08+n()*.36,.019)}for(let y=16.58;y<20.63;y+=.3){const P=new tt(y,be(16.3)+.295,-1.13);for(let I=0;I<9;I++)p(P,I*2.4,.088+n()*.15,.15+n()*.21,.012)}for(const y of[18.52,20.86]){const P=new tt(y,.65,4.1);f(P,P.clone().addScaledVector(r,2.54),.048);for(let I=0;I<10;I++)w(P.clone().addScaledVector(r,.236*I),.36,I>7?.12:.23,13)}const m=new tt(17.86,3.17,3.82);f(new tt(18,.65,3.82),m,.103,.082);for(let y=0;y<14;y++){const P=y*2.4,I=Math.cos(P),T=Math.sin(P);let E=m;for(let _=1;_<=17;_++){const A=_/17,G=m.clone().add(new tt(I*A*1.43,2.37*A-(1.1+y*.128)*A*A,T*A*1.43));f(E,G,.013*(1-A*.8));for(const D of[-1,1])p(G,P+D*1.24,.38*Math.sin(Math.PI*A)+.04,-.215*A,.032);E=G}}for(const y of[16.61,16.93,17.77,18.12,18.51,18.96,19.41,19.86,20.37])w(new tt(y,be(16.3)+.28,-1.25),.57+n()*.32,.146,18);for(const y of[5.81,7.19,18.76,20.64])for(let P=0;P<5;P++)w(new tt(y,be(y)+.05,1.47+P*.125),.25+n()*.13,.092,7)}const p5=`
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
`,[m5,l1]=ua,v5=`
  vec2 offsetMP=wp.xz-vec2(${f0(Xn.ox)},${f0(Xn.oz)});
  vec2 mp=vec2(dot(offsetMP,vec2(${f0(Xn.ax)},${f0(Xn.az)})),
               dot(offsetMP,vec2(${f0(Xn.cx)},${f0(Xn.cz)})));
  if (wp.y<.01 && abs(mp.y)<2.6) {
    if(mp.x>=${f0(ca.paving.along[0])} && mp.x<${f0(ua[0].a)} &&
       mp.y>=${f0(ca.paving.across[0])} && mp.y<=${f0(ca.paving.across[1])}){
      c=brokenStone(p,g_fw,rough,h);
      glaze=0.;
    }
    vec2 bounds=vec2(1.,-1.);
    ${ua.map(({a:t,b:o,l:e,r:n,t:s,s:a})=>`
    if(mp.x>=${f0(t)} && mp.x<${f0(o)}) bounds=mix(vec2(${f0(e)},${f0(s)}),vec2(${f0(n)},${f0(a)}),(mp.x-${f0(t)})/${f0(o-t)});`).join("")}
    bool apron=mp.x>=${f0(br.along[0])} && mp.x<${f0(br.along[1])} && mp.y<${f0(br.across[1])};
    if(mp.y>=bounds.x && (mp.y<=bounds.y || apron)){
      float pitch=${f0(Jr.tilePitch)};
      // Cut the edge tile at the coping return. Bring the grid into
      // alignment over the next section without a jump mid-row.
      float right=bounds.y;
      if(mp.x>=${f0(l1.a)} && mp.x<${f0(l1.b)})
        right=mix(${f0(m5.s)},right,smoothstep(${f0(l1.a)},${f0(l1.b)},mp.x));
      vec2 tile=vec2((mp.y-bounds.x)*${f0(Jr.columns)}*pitch/(right-bounds.x),mp.x-${f0(ua[0].a)});
      c=terracottaTile(tile,pitch,7.,rough,h)*vec3(1.,1.12,1.22);
      float edge=tileLattice(tile,vec2(pitch),0.).edge;
      float joint=1.-smoothstep(.008,.016+g_fw,edge);
      c=mix(c,vec3(.41,.37,.34)*(.85+.3*vnoise2(p*54.)),joint);
      glaze=0.;
    }
  }`;function Sr(t){return t.slice(1).reduce((o,[e,n],s)=>{const[a,r]=t[s];return`(${o} + ${f0(+(e-a).toFixed(4))} * westRamp(${f0(r)},${f0(n)},p.y))`},f0(t[0][0]))}const Ua=Ja.terraces.find(t=>t.id==="north-pool-west-terrace").outline.slice(0,10),h2=Ur.surfaces.find(t=>t.id==="north-pool-lawn-path"),g5=h2.lines[0].slice(7,17),Pr=Ua.slice(1).map(([t,o],e)=>{const n=t-Ua[e][0],s=o-Ua[e][1],a=Math.hypot(n,s);return[-s/a,n/a]}),w5=Ua.map(([t,o],e)=>{const[n,s]=Pr[Math.max(0,e-1)],[a,r]=Pr[Math.min(e,Pr.length-1)],h=h2.width/(1+n*a+s*r);return[t+h*(n+a),o+h*(s+r)]}),x5=new Wo(E0.ox,E0.oz,E0.ax,E0.az),d2=`
vec2 wallUV(vec3 wp, vec3 wn){ return abs(wn.y) > 0.7 ? wp.xz : vec2(dot(wp.xz, normalize(vec2(-wn.z, wn.x) + 1e-5)), wp.y); }
`;function li(t=new j0(1,1,1),o="stucco"){return q0({key:o,uniforms:{uTint:{value:t},uWalkF:{value:x5}},surface:d2+`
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
}`})}const f2=`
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
`;function b5(){const{risers:t,stepAcross:o}=co.level;return q0({key:"painted",surface:d2+f2+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  float facePixel = max(length(dFdx(wp)),length(dFdy(wp)));
  vec2 uphill = vec2(${f0(oe.ax)},${f0(oe.az)});
  if (wp.y >= 0. && wp.y < .601 && dot(wn.xz,uphill) < -.999) {
    vec2 delta = wp.xz-vec2(${f0(oe.ox)},${f0(oe.oz)});
    float crossStep = dot(delta,vec2(-uphill.y,uphill.x));
    float course = floor(wp.y*5.);
    float station = course < .5 ? ${f0(ko[0])} : (course < 1.5 ? ${f0(ko[1])} : ${f0(ko[2])});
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
  vec2 axis = vec2(${f0(E0.ax)},${f0(E0.az)});
  vec2 rel = wp.xz - vec2(${f0(E0.ox)},${f0(E0.oz)});
  float along = dot(rel,axis);
  float across = dot(rel,vec2(-axis.y,axis.x));
  float pitch = ${f0(t[1]-t[0])};
  float rise = ${f0(D0/t.length)};
  float indexStep = floor((along - ${f0(t[0])}) / pitch + .5);
  float lip = along - (${f0(t[0])} + indexStep * pitch);
  float drop = (indexStep + 1.) * rise + .004 - wp.y;
  float detail = 1. - smoothstep(.005,.018,pfwidth(q));
  if (indexStep >= 0. && indexStep < ${f0(t.length)}
      && across > ${f0(o[0])} && across < ${f0(o[1])}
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
}`})}const u2=`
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
`;function y5(t){const o=oo.hatches.find(a=>a.id==="np-east-deck-hatch"),n=rs.ladders.flatMap(([a,r])=>[a,r]).map(a=>`vec2(${a.map(f0).join(",")})`).join(","),s=J0.degToRad(o.turn);return q0({key:"ground",physical:!0,uniforms:{...t,uPoolPlan:{value:s2()}},surface:u2+Bi+Sc+`
uniform vec4 uLaneA[${qe.segments}]; uniform vec4 uLaneB[${qe.segments}];
uniform vec4 uGateway, uEva, uSouth, uElenaGrid, uCervantesRise, uMatAcross;
uniform vec4 uRectA[${qe.rectangles}]; uniform vec4 uRectB[${qe.rectangles}]; uniform vec4 uRectC[${qe.rectangles}];
uniform vec4 uMatA[${qe.mats}];
${n2}
uniform vec4 uDeck;

float westRamp(float startZ, float endZ, float z){
  return clamp((startZ-z)/(startZ-endZ),0.,1.);
}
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
  vec2 tuftPixel = max(abs(dFdx(p)),abs(dFdy(p)));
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
      elenaHall = elena && distance(uRectA[i].xy,vec2(${f0(E0.ox)},${f0(E0.oz)})) < 0.01;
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
  float westDistance = 10.;
  float westWear = 0.;
  // IMG_2206. Retain the recorded 1.30 m path width perpendicular
  // to the wall. Blend its grass edge back to the atlas at both ends.
  // Only the local finish is estimated, never the navigation surface.
  if (p.x < -179. && p.x > -191. && p.y >= 11.25 && p.y <= 24.6 && abs(wp.y)<.001) {
    float wallX = ${Sr(Ua)};
    float pathX = ${Sr(g5)};
    float vergeX = ${Sr(w5)};
    float blend = smoothstep(11.25,14.5,p.y)*(1.-smoothstep(21.6,24.6,p.y));
    float limit = mix(pathX+1.2,vergeX,blend);
    // Scatter only the outer edge. Keep stone continuous at the riser.
    float nick = .054*(vnoise2(p*8.)-.5)+.023*(vnoise2(p*25.)-.5);
    limit += nick*blend;
    westDistance = p.x-limit;
    westWear = 1.-smoothstep(.53,.64,limit-pathX);
    if (p.x >= wallX-.04 && (p.x <= pathX || kind == 5.)) {
      kind = p.x <= limit ? 5. : 4.;
    }
  }
  // The stone curves back into the southbound trace at the last
  // measured wall corner. Keep the untraced garden beyond it open.
  // Round the end of the infill rather than cutting it off square.
  if (p.y>24.6 && p.y<26.24 && p.x> -190.49 && p.x< -186.65 && abs(wp.y)<.001) {
    float along = clamp((p.x+190.45)/3.05,0.,1.);
    float curve = 24.6+1.52*sqrt(max(0.,along*(2.-along)));
    if (p.y<=curve) kind=5.;
  }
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
    kind=eva.x<${f0(pe.ramp.end)} && eva.y>=${f0(pe.ramp.stoneFrom)} ? 5.0 : 1.0;
  }
  // The limestone landing meets the ramp squarely at its foot.
  if(eva.x<0.0 && eva.x>-3.6 && abs(eva.y)<1.05 && kind==1.0) kind=5.0;
  if(upperEva) {
    grid=eva+vec2(0.0,${f0(pe.ramp.crossPhase)});
  }
  // W1: one grid over the old and new meshes. The transverse path
  // and the Miguel portal trim mark the two changes of paving.
  vec2 w1 = cervantesPosition(p);
  // The inlaid passage only starts past the aggregate strip at the
  // south edge. Keep the full northern margin continuous past the arch.
  bool inlaid=kind==2. && w1.y>${f0(Eo.miguelInset)};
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
    float pitch = upperEva ? ${f0(pe.ramp.pitch)} : 0.42;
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
      bool ramp=w1.x<${f0(Eo.slot)};
      if(ramp) c=mix(c,vec3(.74,.51,.36),.36+.21*vnoise2(p*4.));
      float jointStrength=mix(.42,1.,resolved(.024));
      c=mix(c,(ramp?vec3(.70,.64,.55):vec3(.48,.45,.405))*(.84+.32*scale),mortar*jointStrength);
      // Aggregate crosses the lane under the drain and separates the
      // two tile modules at the transverse path. No clipped half-joints.
      if(cervantesBreak(w1)) edgeD=0.;
    }
    float margin = west ? ${f0(Eo.aggregate)} : 0.115;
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
    // IMG_2204/2205. A broad buff apron with thin, irregular joints.
    // Retain the legacy stagger as a provisional module. Bleaching and
    // splash deposits span slabs, with only occasional dark open seams.
    if (!middle && plan.g > .5) {
      vec2 q = p-vec2(-176.66,20.09);
      Tile slab = tileLattice(p,vec2(.6,.4),.5);
      float stone = hash21(slab.id+17.);
      float cloud = fbm2(mat2(1.2,.37,-.5,1.8)*q);
      float wash = fbm2(mat2(4.,-1.,3.,7.)*q+1.4*cloud);
      float mineral = (vnoise2(q*36.+wash)-.5)*resolved(.032);
      float grain = (vnoise2(q*94.+cloud)-.5)*resolved(.014);
      float stain = smoothstep(.46,.83,.57*cloud+.43*wash+.30*mineral+.15*grain);
      float pit = smoothstep(.23,.48,mineral+.47*grain);
      // Filter narrow mortar to its average coverage at grazing angles.
      float px = max(.001,g_fw);
      float joint = (1.-smoothstep(.0004,.0016+.63*px,slab.edge))*min(1.,.003/px);
      float openJoint = smoothstep(.50,.79,wash+.22*mineral);
      c = mix(vec3(.88,.79,.645),vec3(.646,.501,.338),stain);
      c *= .94+.05*stone+.065*cloud+.098*mineral+.117*grain-.19*pit;
      // Occasional long, fine course lines are legible across the bay
      // in IMG_2205. Estimated pitch follows alternate legacy rows.
      float line = abs(mod(p.y+.40,.80)-.40);
      float seam = (1.-smoothstep(.0008,.002+.60*px,line))*min(1.,.006/px);
      joint = max(joint,seam);
      c *= 1.-joint*(.25+.37*openJoint);
      // Estimated loss of diffuse sky at the ladder flanges and beneath
      // the recessed toe on o4. Direct shadows still use the shadow map.
      vec2 sockets[4] = vec2[4](${n});
      float radius = 1.;
      for (int i=0;i<4;i++) radius = min(radius,length(p-sockets[i]));
      vec2 localPump = p-vec2(-171.28,19.6);
      float turn = radians(40.1);
      vec2 axis = vec2(cos(turn),sin(turn));
      vec2 box = abs(mat2(axis,vec2(-axis.y,axis.x))*localPump)-vec2(.535,.435);
      float toe = length(max(box,vec2(0.)));
      s.ao *= (.61+.39*smoothstep(.064,.109,radius))*(.34+.66*smoothstep(0.,.14,toe));
      rough = .65+.15*stain+.08*pit+.04*joint;
      h = .0015*wash+.00055*grain+.0008*mineral-.0011*pit-.0013*joint;
    } else {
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
    }
  } else if (kind > 4.5) {
    c = brokenStone(p, g_fw, rough, h);
  } else if (kind > 3.5) {
    c = lawn(p, rough, h);
    // IMG_3169 and 2205. The same short lawn surrounds the pump and
    // continues towards the yucca. Blend across the old deck rectangle.
    // Avoid the generic orthogonal blade grid and straight mowing stripes.
    vec2 lawnOffset = abs(p-vec2(-169.,20.));
    float gardenTurf = (1.-smoothstep(10.,14.,lawnOffset.x))*(1.-smoothstep(8.,11.,lawnOffset.y));
    // IMG_2204 and 2206. Continue the same mixed straw and short
    // turf around the western crescent. The old falloff left straight
    // mowing stripes across its narrow strip. This only shades existing
    // lawn pixels. Keep the floor, mulch and path boundaries unchanged.
    float westTurf = smoothstep(-191.,-188.,p.x)*(1.-smoothstep(-179.,-178.,p.x))
      *smoothstep(9.,12.,p.y)*(1.-smoothstep(26.,28.,p.y));
    gardenTurf = max(gardenTurf,westTurf) * (1.-smoothstep(-169.,-167.5,p.x));
    if (gardenTurf>0. && abs(wp.y)<.001) {
      // Rotate the scales independently. Attenuate fine detail in distant
      // or grazing views using the ground footprint computed before branching.
      vec2 field = p-vec2(-169.,20.);
      float dry = fbm2(field*1.36+5.);
      float clump = (vnoise2(mat2(5.,-4.,3.,6.)*field+dry)-.5)
        *(1.-smoothstep(.06,.15,g_fw));
      float shoot = (vnoise2(mat2(19.,12.,-14.,29.)*field+clump)-.5)
        *(1.-smoothstep(.014,.034,g_fw));
      float tip = (vnoise2(mat2(44.,-38.,51.,36.)*field+shoot)-.5)
        *(1.-smoothstep(.006,.016,g_fw));
      // Inverse of the recorded hatch plan rotation. The width of the
      // trampled fringe (roughly 4–13 cm) is provisional, as is the straw.
      vec2 q = p-vec2(${o.at.map(f0).join(",")});
      vec2 cs = vec2(${f0(Math.cos(s))},${f0(Math.sin(s))});
      vec2 d = abs(mat2(cs,vec2(-cs.y,cs.x))*q)-.5*vec2(${o.size.map(f0).join(",")});
      float border = min(length(max(d,vec2(0.))),max(0.,clayEdge-.36));
      float wear = 1.-smoothstep(.005,.09+.09*clump+.05*shoot,border);
      // Keep the straw in small groups. The photographed garden has
      // blades interleaved with dry tips rather than broad bare patches.
      float straw = .56*smoothstep(.29,.82,dry+.16*clump+.31*shoot+.22*tip);
      float fibre = (vnoise2(mat2(109.,-52.,33.,76.)*field+tip)-.5)
        *(1.-smoothstep(.003,.009,g_fw));
      vec3 turf = mix(vec3(.096,.182,.053),vec3(.316,.278,.125),straw);
      turf = mix(turf,vec3(.271,.201,.119),.72*wear);
      turf *= max(.35,1.+.22*clump+.58*shoot+.76*tip+.86*fibre);
      // IMG_3169. Short interleaved straw around the eastern hatch.
      // Use projected blade spacing across each axis so angled views
      // retain fine detail along the nearer axis without distance crawl.
      float pump = 1.-smoothstep(1.6,3.4,length(field));
      float across = (vnoise2(mat2(103.,26.,-38.,48.)*field+shoot)-.5)
        *(1.-smoothstep(.54,1.1,max(103.*tuftPixel.x+38.*tuftPixel.y,26.*tuftPixel.x+48.*tuftPixel.y)));
      float along = (vnoise2(mat2(42.,-59.,27.,115.)*field+shoot)-.5)
        *(1.-smoothstep(.54,1.1,max(42.*tuftPixel.x+27.*tuftPixel.y,59.*tuftPixel.x+115.*tuftPixel.y)));
      float stems = .64*across+.56*along;
      vec3 cut = mix(vec3(.138,.184,.075),vec3(.335,.29,.148),
        clamp(.15+straw+.51*stems+.42*wear,0.,1.));
      cut *= max(.29,1.+.16*clump+.27*shoot+.52*tip+.65*fibre+1.06*stems);
      turf = mix(turf,cut,pump);
      // IMG_2206. Resolve short crossed tufts on the western crescent.
      // Retain broad colour variation at grazing angles.
      if(westTurf>0.) {
        float blade = (vnoise2(mat2(17.,-6.,7.,23.)*field+clump)-.5)
          *(1.-smoothstep(.49,1.11,max(17.*tuftPixel.x+7.*tuftPixel.y,6.*tuftPixel.x+23.*tuftPixel.y)));
        float tuft = (vnoise2(mat2(9.,13.,-11.,7.)*field+.31*blade)-.5)
          *(1.-smoothstep(.50,1.10,max(9.*tuftPixel.x+11.*tuftPixel.y,13.*tuftPixel.x+7.*tuftPixel.y)));
        turf *= max(.45,1.+westTurf*(.66*blade+.53*tuft+.67*stems));
      }
      // Pale, threadbare tufts meet the limestone. Estimated wear
      // remains within a hand span and breaks up in sheltered patches.
      float foot = westWear*(1.-smoothstep(.015,.16+.11*clump,abs(westDistance)));
      turf = mix(turf,vec3(.345,.278,.141)*(.91+.47*shoot+.32*tip),
        foot*smoothstep(.17,.72,dry+.39*clump+.15*shoot));
      c = mix(c,turf,gardenTurf);
      h = mix(h,.002+.003*clump+.003*shoot+.002*tip-.002*wear,gardenTurf);
    }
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
  ${p5}
  ${v5}
  s.albedo = c;
  s.rough = clamp(rough, 0.05, 1.0);
  s.height = h;
  s.clear = glaze;
  s.ccRough = 0.14;
  return s;
}`})}function M5(t="terracotta"){return q0({key:t,surface:u2+`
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
}`})}function k5(){return q0({key:"rubber",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  vec2 f = fract(wp.xz / 0.03) - 0.5;
  float stud = smoothstep(0.32, 0.22, length(f));
  float dust = fbm2(wp.xz * 6.0);
  s.albedo = mix(vec3(0.5, 0.045, 0.03), vec3(0.45, 0.2, 0.15), (1.0 - stud) * dust * 0.35);
  s.rough = 0.8 - stud * 0.15;
  s.height = stud * 0.0025;
  return s;
}`})}function z5(){return q0({key:"roof",surface:`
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
}`})}function h1(t=new j0(.28,.14,.07),o="timber"){return q0({key:o,physical:!0,uniforms:{uTone:{value:t}},surface:`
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
  // IMG_2206. Dark stained west shutters and the shadowed recess
  // glimpsed through each louvre. Preserve the other timber finishes.
  if (vPSeed>9.5 && vPSeed<11.5) {
    s.albedo *= vec3(.48,.42,.44);
    if (vPSeed>10.5) s.ao=.36;
  }
  // Only the north-west Elena inset boards carry a negative height seed.
  // Vertical UVs start at the absolute base height. The channels between
  // boards catch less light than the surrounding stile and rail edges.
  if (vPSeed < 0.) {
    float bottom = ${f0(D0+fn)} + (-vPSeed > .85 ? .90 : .10);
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
}`})}function sc(t,o){return q0({key:o,uniforms:{uIron:{value:t}},surface:`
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
}`})}function S5(){return q0({key:"glass",physical:!0,surface:`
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
}`})}function P5(){const t=q0({key:"awning",surface:`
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
}`});return t.side=lo,t}function Ir(t="leaves",o=.55){const e=q0({key:t,translucency:!0,uniforms:{uLeafRough:{value:o}},vertexBegin:`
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
  ${t==="fronds"?`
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
}`});return e.side=lo,e}function L1(t=new j0(.2,.15,.11),o="bark"){return q0({key:o,uniforms:{uBark:{value:t}},surface:`
uniform vec3 uBark;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float n = fbm3(vec3(wp.x * 9.0, wp.y * 2.0, wp.z * 9.0));
  float f = vnoise(wp * 30.0);
  s.albedo = uBark * (0.65 + 0.6 * n);
  s.rough = 0.9;
  s.height = n * 0.006 + f * 0.0015;
  return s;
}`})}function I5(){return q0({key:"pot",surface:`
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
}`})}function F1(t=null,o=new j0(.78,.78,.74),e="ceramic"){return q0({key:e,physical:!0,params:t?{map:t}:{},uniforms:{uCer:{value:o}},surface:`
uniform vec3 uCer;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = uCer * (0.95 + 0.08 * fbm3(wp * 5.0));
  s.rough = 0.3;
  s.clear = 0.9; s.ccRough = 0.08;
  return s;
}`})}function _5(){return q0({key:"coping",surface:`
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
}`})}function A5(){return q0({key:"brass",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  s.albedo = vec3(0.62,0.37,0.11);
  s.metal = 0.63;
  s.rough = 0.32 + 0.1 * vnoise(wp * 70.0);
  return s;
}`})}function G5(){return q0({key:"foliagecore",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  float clump = fbm3(wp * 6.0);
  float blade = vnoise(wp * vec3(38.0,65.0,38.0));
  float detail = smoothstep(0.32,0.76,0.65 * blade + 0.35 * clump);
  s.albedo = mix(vec3(0.009,0.024,0.005),vec3(0.074,0.18,0.029),detail);
  s.height = 0.009 * detail + 0.02 * clump;
  s.rough = 0.88;
  return s;
}`})}function T5(){return q0({key:"steel",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = vec3(0.56, 0.57, 0.58);
  s.metal = 1.0;
  s.rough = 0.28 + 0.1 * vnoise(wp * 40.0);
  return s;
}`})}function E5({centre:t,depths:o,steps:e}){return q0({key:"water",uniforms:{uBasin:{value:new Wo(...t,...o)},uFlight:{value:e?new Wo(...e.start,...e.forward):new Wo},uBend:{value:new tt(...(e==null?void 0:e.bend)??[0,0],e!=null&&e.bend?2:e?1:0)}},physical:!0,surface:`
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
}`})}function q5(){return q0({key:"pooltile",physical:!0,surface:`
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
}`})}function hi(t=6){return q0({key:"lanternglass",uniforms:{uGlow:{value:t}},surface:`
uniform float uGlow;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = vec3(0.6, 0.5, 0.35);
  s.rough = 0.15;
  s.emissive = vec3(1.0, 0.62, 0.28) * uGlow * (0.94 + 0.06 * sin(uTime * 7.0 + wp.x * 3.0));
  return s;
}`})}function D5(){const t=q0({key:"lanternpane",transparent:!0,surface:`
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
}`});return t.transparent=!0,t.depthWrite=!1,t.side=lo,t}function Vs(t,o){return q0({key:o,uniforms:{uCloth:{value:t}},surface:`
uniform vec3 uCloth;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float weave = sin(uv.x * 900.0) * sin(uv.y * 900.0);
  s.albedo = uCloth * (0.9 + 0.1 * fbm3(wp * 4.0));
  s.rough = 0.9;
  s.height = weave * 0.0002;
  return s;
}`})}function j5(){return q0({key:"coir",surface:`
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
  vec2 rel = wp.xz - vec2(${f0(E0.ox)},${f0(E0.oz)});
  vec2 axis = vec2(${f0(E0.ax)},${f0(E0.az)});
  float across = dot(rel, vec2(-axis.y,axis.x));
  float mid = across > 0. ? ${f0(wa.find(t=>t.side>0).bays[1])}
                          : ${f0(wa.find(t=>t.side<0).bays[1])};
  vec2 matP = vec2(dot(rel,axis)-mid,abs(across)-${f0(B0+.515)});
  float aa = max(pfwidth(matP),.001);
  if (wn.y > .9 && abs(wp.y - ${f0(D0+fn+.019)}) < .002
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
}`})}function W5(){return q0({key:"soilmound",surface:`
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
}`})}function R5(t,o,e){const n=t.painted,s=t.ironBlack,a=t.timberDark;e(t.ironGreen,33.11,33.44,.203,.41,1.53,1.89),e(s,33.15,33.4,.193,.21,1.76,1.8),e(t.ironGreen,33.09,33.46,.182,.42,1.883,1.92),e(t.brass,33.24,33.29,.193,.21,1.615,1.65),xa(o(n),Array.from({length:25},(v,w)=>{const l=-5.22+w*.052,c=2.98-.4*(l+4.6)**2;return[[11.72,2.69,l],[11.72,c,l],[11.36,c,l],[11.36,2.69,l]]}));for(let v=0;v<12;v++){const w=-5.074+v*.079;e(a,11.51,11.55,w,w+.075,.805,2.73)}e(t.brass,11.45,11.53,-4.4,-4.25,1.72,1.756);for(const v of[-5.66,-3.39]){e(n,11.65,11.78,v-.63,v+.63,4,5.92),e(a,11.63,11.66,v-.5,v+.5,4.1,5.72);for(let w=0;w<24;w++)e(a,11.592,11.633,v-.48,v+.48,4.11+w*.066,4.161+w*.066);e(n,11.55,11.79,v-.66,v+.66,5.73,5.85)}function r(v,w,l,c,d,i,u){const b=v-l/2,x=v+l/2,g=(k,m,y,P,I,T,E)=>e(k,m,y,w+(i>0?P:-I),w+(i>0?I:-P),c+T,c+E),M=u==="gate";M||g(t.glass,b,x,0,.035,0,d);for(const k of[b-.06,x])g(n,k,k+.06,-.012,M?.11:.122,-.04,d+.065);if(g(n,b-.09,x+.09,0,.11,d,d+.085),g(t.terracotta,b-.08,x+.08,0,.14,-.04,0),u==="grille"){for(let k=b;k<=x;k+=.106)g(s,k,k+.016,.118,.134,0,d);for(const k of[0,.19,d*.53,d-.18,d-.025])g(s,b,x,.104,.126,k,k+.024);for(const k of[b,x-.032])g(s,k,k+.032,.035,.14,0,d);g(a,v-.024,v+.024,.034,.06,0,d);return}const z=Math.ceil(l/.088);for(let k=0;k<z;k++){const m=b+k*l/z;g(k%5===1?t.timberBench:a,m,m+l/z-.003,.034,.063,.01,d)}for(const k of[b,v-.024,x-.048])g(a,k,k+.048,.06,.081,0,d);if(M){for(const k of[.01,d-.13])g(a,b,x,.064,.085,k,k+.112);g(t.brass,x-.14,x-.084,.064,.108,.89,1.04),g(t.steel,x-.22,x-.085,.106,.135,.96,.985)}else for(let k=.07;k<d-.06;k+=.06)g(a,b+.04,x-.04,.061,.09,k,k+.039)}r(12.43,-1.96,.89,.78,2.1,1,"gate"),r(6.5,3.58,.94,.77,1.92,-1,"gate"),r(19.7,4.54,1.54,.65,2,-1,"gate"),r(25.515,1.14,1,.57,2.1,-1,"gate"),r(29.245,1.92,1.05,.87,2.09,-1,"gate"),r(32.49,.61,.83,.57,2.1,-1,"gate");for(const[v,w,l]of[[14.91,-1.8,1.27],[18.42,-1.5,1.34],[25.37,-1.49,1.56],[28.18,-1.49,1.14],[33,-2.27,1.14]])r(v,w,l,1.58,1.55,1,"grille");for(const[v,w,l]of[[12.63,-1.8,1.07],[15,-1.8,1.26],[19.45,-1.5,.91],[24.9,-1.49,1.3],[28.14,-1.49,1.18],[31.35,-1.8,.97]])r(v,w,l,4.19,1.56,1,"shutter");for(const[v,w]of[[17,4.79],[21.8,4.79],[26,3.14],[30.7,.99]])r(v,w,1.38,4.05,1.63,-1,"shutter");for(const[v,w,l]of[[11.69,16.3,-1.8],[16.3,29.54,-1.49],[29.54,32,-1.8],[32,34.2,-2.27]])e(n,v,w,l-.22,l+.108,6.18,6.36),e(n,v,w,l-.16,l+.045,6.36,6.47);e(n,11.76,13.12,-1.82,-1.36,2.99,3.09);for(const v of[11.87,12.91])e(a,v,v+.078,-1.8,-1.38,2.89,2.99);e(t.awning,14.1,15.68,-1.81,-1.28,3.19,3.235),e(t.awning,14.1,15.68,-1.31,-1.28,3.06,3.2);for(const v of[29.55,31.97]){const w=v<31;e(n,w?v-.03:32,w?29.68:32.18,-1.9,-1.635,.32,1.15),e(n,w?v:32,w?29.68:v+.17,-1.86,-1.67,1.15,3.2),e(n,v-.03,v+.2,-1.9,-1.64,1.57,1.606)}xa(o(n),Array.from({length:43},(v,w)=>{const l=Math.cos(Math.PI*(1-w/42)),c=30.845+1.155*l,d=3.12-.63*(1-Math.sqrt(1-l*l));return[[c,d,-2.08],[c,3.15,-2.08],[c,3.15,-1.765],[c,d,-1.765]]})),e(t.soil,27.25,27.94,.875,1.035,.82,.961),e(n,27.19,28,.832,.875,.42,.998);for(const v of[27.19,27.94])e(n,v,v+.06,.875,1.035,.42,.998);for(const[v,w]of[[24.24,25.01],[26.02,28.42],[29.84,32.04]])e(n,v,w,.947,1.08,.41,.91),e(n,v,w,.932,1.08,.91,.938);e(n,31.41,31.91,-3.501,-3.48,1.04,1.42),e(t.steel,31.45,31.87,-3.481,-3.474,1.08,1.385),e(s,31.95,32.02,-1.88,-1.21,2.95,3.006),e(s,31.85,32.09,-1.46,-1.2,2.86,2.95),e(t.lanternPane,31.88,32.06,-1.43,-1.22,2.59,2.86),e(s,31.855,32.08,-1.45,-1.19,2.54,2.59);for(const v of[31.86,32.056])for(const w of[-1.44,-1.226])e(s,v,v+.02,w,w+.02,2.58,2.89);const h=sc(new j0(.19,.082,.054),"eva-oxide");h.name="oxidised-iron";const f=u5();f.name="cast-lid";const p=o(f);for(let v=0;v<48;v++){let w=function(d,i){const u=29.99+Math.cos(d)*.192;return[u,be(u)+i,-.63+Math.sin(d)*.192]};const l=v*Math.PI/24,c=(v+1)*Math.PI/24;for(const d of[1,-1]){const i=d>0?.004:-.01,u=[0,d,0],b=p.vertex([29.99,be(29.99)+i,-.63],u,0,0),x=g=>p.vertex(w(g,i),u,.192*Math.cos(g),.192*Math.sin(g));p.tri(b,x(d>0?c:l),x(d>0?l:c))}p.quad(w(l,-.01),w(l,.004),w(c,.004),w(c,-.01))}for(const[v,w,l]of[[0,9.79,-1.06],[0,ga,1.06],[Vn[1],5.95,1.06],[7.05,18.9,1.06],[20.5,24.24,1.06]])for(let c=v;c<w;c+=.54){const d=Math.min(w,c+.54);e(n,c,d,l-.06,l+.06,.21,be(c)+.114),e(n,c,d,l-.049,l+.049,be(c)+.112,be(c)+.124)}for(const v of[.45,26.08]){const w=be(v);for(let l=0;l<57;l++)e(h,v-.055,v+.055,-1+l*.035,-.982+l*.035,w-.004,w+.007);for(const l of[v-.066,v+.055])e(h,l,l+.011,-1,1,w-.008,w+.008)}for(const[v,w,l]of[[2.6,-1.9,.63],[2.2,-2.7,.57],[31.92,.24,.29],[30.7,-.08,.26]]){const c=be(v)+(v<4?.075:.007);e(h,v-l/2,v+l/2,w-l*.42,w+l*.42,c-.03,c),e(h,v-l*.46,v+l*.46,w-l*.38,w+l*.38,c,c+.004);for(let d=-5;d<=5;d++){const i=v+d*l*.075;e(h,i-.004,i+.004,w-l*.34,w+l*.34,c+.004,c+.006)}}for(const[v,w]of[[9.77,-1.58],[2.2,-3.35],[1.8,-1.76]]){const l=be(v),c=v===1.8?2.83:.61;if(e(t.ironGreen,v-.065,v+.065,w-.065,w+.065,l,l+c),e(t.lanternPane,v-.11,v+.11,w-.11,w+.11,l+c-.16,l+c+.042),e(s,v-.133,v+.133,w-.133,w+.133,l+c+.04,l+c+.086),c>1){for(let d=0;d<9;d++){const i=.18-.017*d;e(s,v-i,v+i,w-i,w+i,l+c+.086+d*.02,l+c+.106+d*.02)}e(t.steel,v-.16,v+.16,w-.02,w+.086,l+2.28,l+2.39)}}}const p2=()=>q0({key:"eva-pressed-clay",surface:Dl+`
PS pilotSurface(vec3 wp,vec2 uv,vec3 n){
  PS s=newPS();
  vec2 p=uv-vec2(${f0(pe.end)},0.);
  float fw=max(.0004,pfwidth(p));
  float face=floor(vPSeed+.5);
  bool porch=face==${f0(pe.face.porch)};
  bool tread=face==${f0(pe.face.tread)};
  float approach=smoothstep(${f0(pe.blendStart)},${f0(pe.end)},uv.x);
  float pitch=(porch||tread)?${f0(pe.porch.pitch)}:${f0(pe.clay.pitch)};
  if(!porch&&!tread) p=evaGrid(p,approach);
  Tile t=tileLattice(p,vec2(pitch),0.);
  float id=hash21(t.id);
  float fine=vnoise2(p*184.);
  float mottle=fbm2(p*4.2+id*12.);
  float joint=(porch||tread)?${f0(pe.porch.halfJoint)}:mix(${f0(pe.clay.halfJoint)},${f0(pe.ramp.halfJoint)},approach);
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
  }else if(!tread && abs(uv.y)>${f0(pe.clay.halfBand)} && (abs(uv.y)<=1. || (uv.x>=29.54 && uv.x<=30.82 && uv.y< -1.))){
    s.albedo=mix(mortar*(.64+.52*fine),s.albedo,approach);s.height=.002*fine;
  }
  s.ao=1.-.38*smoothstep(.84,1.,abs(uv.y))*(1.-step(1.001,abs(uv.y)));
  s.rough=.91-.24*clay+.09*mottle;
  return s;
}`}),m2=()=>q0({key:"eva-lime",surface:`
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
}`}),Dc=()=>q0({key:"eva-earth",surface:`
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
}`});function C5(t,o=1,e=!0){const n=new no;n.name="W2",n.position.set(Xe.ox,0,Xe.oz),n.rotation.y=Math.atan2(-Xe.az,Xe.ax);const s=p2(),a=m2(),r=Dc(),h=new Map;function f(m){return h.has(m)||h.set(m,new L0),h.get(m)}function p(m,y,P,I,T,E,_){f(m).box(y,E,I,P,_,T)}function v(m,y,P,I,T,E=0,_=!1){const A=[y,...Ga.filter(D=>D>y&&D<P),P];function G(D,W){return[D,be(D)+E,W+(_?Co(D):0)]}for(let D=1;D<A.length;D++){const W=A[D-1],q=A[D];f(m).quadUV(G(W,I),G(W,T),G(q,T),G(q,I),[W,I],[W,T],[q,T],[q,I])}}let w=0;for(const m of pe.drains)v(s,w,m-pe.drainHalfWidth,-1,1),v(t.ironBlack,m-pe.drainHalfWidth,m+pe.drainHalfWidth,-1,1),w=m+pe.drainHalfWidth;v(s,w,Ne,-1,1,0,!0);const l=m=>{const[y,P]=R0(Xe,...pt(Bo,pe.ramp.end,-m));return[y,.5,P]};f(s).quadUV([Ne,be(Ne),Co(Ne)-1],[Ne,be(Ne),Co(Ne)+1],l(1.05),l(-1.05),[Ne,-1],[Ne,1],[Ne+pe.gate-pe.ramp.end,1.05],[Ne+pe.gate-pe.ramp.end,-1.05]),v(t.lawn,0,9.9,-6,-1,.07);for(const[m,y,P]of[[0,ga,3.6],[Vn[1],5.95,3.6],[7.05,15.19,3.6],[15.19,18.9,4.63],[20.5,24.24,4.63]])v(r,m,y,1,P,.06);for(const[m,y,P]of[[5.95,7.05,3.6],[18.9,20.5,4.63]]){v(s,m,y,1,P);for(const I of[m-.11,y])p(a,I,I+.11,1.1,P,.25,be(I)+.115)}v(s,20.78,23.61,-1.5,-1),v(s,11.45,16.3,-1.82,-1),v(s,9.9,11.45,-5.15,-1),p(a,9.79,9.9,-6,-1,.26,be(9.9)+.12),v(r,9.9,11.45,-6,-5.15,.06),p(a,9.9,11.45,-5.25,-5.15,.26,.918),v(s,24.24,29.5,1,1.24),p(a,24.32,28.55,1.21,3.24,.3,.67);function c(m,y,P,I,T=2){p(a,m,y,P,I,0,be((m+y)/2)+T)}c(2.9,3.12,3.6,10.1);for(const m of[6.5,10.84,15.19])c(m,m+.19,3.71,10.4,1.86);c(2.9,6.025,3.49,3.71),c(6.975,15.19,3.49,3.71),c(15.19,15.41,3.6,4.72),c(15.19,18.9,4.51,4.73),c(20.5,24.25,4.51,4.73),p(t.timber,6.025,6.975,3.58,3.67,.73,2.69),p(t.timber,18.9,20.5,4.54,4.65,.6,2.68),c(11.66,11.86,-6.35,-1.801,5.7),c(11.45,11.69,-6.2,-5.075),c(11.45,11.69,-4.125,-1.78),p(t.timber,11.54,11.64,-5.075,-4.125,.8,2.75),c(11.69,11.92,-3.52,-1.8,5.68),c(12.94,16.3,-3.52,-1.8,5.68),p(t.timberDark,11.92,12.94,-3.52,-1.96,.72,2.91),p(a,11.92,12.94,-3.52,-1.8,2.91,6.45),p(t.terracotta,11.92,12.94,-2,-1.77,.56,.78),c(16.3,20.78,-3.51,-1.5,5.65),c(23.61,29.54,-3.51,-1.49,5.72),p(a,20.78,23.61,-3.52,-1.49,3.66,6.31);for(const[m,y]of[[16.3,20.78],[23.61,29.54]]){p(t.painted,m,y,-1.5,-1,0,be(m)+.29);const I=be(m)+.29;p(r,m+.066,y-.066,-1.5+.01,-1.078,I,I+.022),p(a,m,y,-1.078,-.992,I,I+.067);for(const T of[m,y-.066])p(a,T,T+.066,-1.5,-1.078,I,I+.067)}c(29.54,29.68,-3.51,-1.8,5.77),c(32,34.2,-3.51,-2.27,5.77),p(a,29.68,32,-3.51,-1.8,3.13,6.31);function d(m,y,P,I,T,E,_=pe.face.tread){const A=f(t.terracotta),G=[[m,E,P],[m,E,I],[y,E,I],[y,E,P]],D=G.map(([q,,j])=>[q,T,j]);A.quad(D[3],D[2],D[1],D[0]);for(let q=0;q<4;q++){const j=(q+1)%4;A.quad(D[q],D[j],G[j],G[q])}const W=f(s);W.seed=_,W.quadUV([m,E,P],[m,E,I],[y,E,I],[y,E,P],[m,P],[m,I],[y,I],[y,P]),W.seed=pe.face.lane}d(29.68,32,-3.51,-1.8,.3,.82,pe.face.porch),p(t.painted,29.68,30.82,-1.8,-1.25,.3,.68),p(t.painted,29.68,30.82,-1.8,-1.57,.68,.804),d(29.68,30.82,-1.57,-1.235,.68,.696),d(29.68,30.82,-1.8,-1.56,.804,.82);const i=(m,y)=>[m,be(m)+y,Co(m)-1],u=(m,y)=>[[30.82,y,-1.8],i(30.82,m),i(32,m),[32,y,-1.8]];wo(f(t.painted),u(0,.805),0,.32);const b=f5();b.name="porch-mat",wo(f(b),u(.015,.82),.015);for(const[m,y,P]of[[29.54,29.68,-1.81],[29.68,30.82,-1.25]]){const I=(E,_)=>[E,be(E),_],T=E=>Co(E)-1;f(s).quadUV(I(m,P),I(m,T(m)),I(y,T(y)),I(y,P),[m,P-Co(m)],[m,-1],[y,-1],[y,P-Co(y)])}function x(m,y,P,I,T,E){const _=(A,G)=>[A,be(A)+T,G];wo(f(E),[_(m,I),_(m,Co(m)-1-P),_(y,Co(y)-1-P),_(y,I)],0,.25)}const g=34.18,M=(m,y)=>[m,be(m)+.19,y];x(32.08,g-.08,0,-2.27,.17,a),wo(f(r),[M(32.08,-2.27),M(32.08,Co(32.08)-1.081),M(g-.08,Co(g-.08)-1.081),M(g-.08,-2.27)],.02);for(const m of[32,g-.08])x(m,m+.08,0,-2.27,.24,a);const z=(m,y)=>[m,be(m)+.24,Co(m)-1-y];wo(f(a),[z(32.08,.081),z(32.08,0),z(g-.08,0),z(g-.08,.081)],.07),x(g,Ne,0,-1.96,.17,a),c(34.18,Ne,-2.32,-1.91,2.27);const k=Ne-32.94;f(a).obox(32.94+k/2,.85,.985,-.1724,k*1.024,1,0,2.78),v(s,29.5,Ne,1,1.5,0,!0),c(24.24,25.01,1.04,1.23,2.08),c(26.02,28.65,1.04,1.23,2.08),c(24.24,24.44,1.23,3.43,2.08),c(24.24,28.65,3.14,3.43,5.68),p(t.timberDark,25.01,26.02,1.14,1.24,.5,2.68),xa(f(t.painted),Array.from({length:31},(m,y)=>{const P=24.82+y*.047,I=2.91-.31*(P-25.5)**2;return[[P,2.66,.98],[P,I,.98],[P,I,1.32],[P,2.66,1.32]]}));for(const m of[24.9,26.02])p(a,m,m+.11,.986,1.31,.32,2.69);for(const[m,y]of[[24.24,24.9],[26.13,28.42]])p(a,m,y,1.006,1.262,2.61,2.716);p(a,24.207,24.47,1.262,3.19,2.61,2.716),c(29.84,32.04,.99,3.43,5.68),p(a,28.65,29.84,1.04,3.42,3.01,6.26),p(t.timberDark,28.65,29.84,1.92,3.42,.45,3.01),p(t.painted,28.65,29.84,.93,1.96,.45,.71),p(t.painted,28.65,29.84,1.22,1.96,.71,.87),p(a,28.42,28.65,1.04,3.43,.42,6.26),p(t.timberDark,32.04,32.94,.61,3.42,.45,2.7),p(a,32.04,32.94,.46,3.42,2.7,6.26),p(t.terracotta,32.04,32.94,.43,.66,.4,.57),p(a,31.91,32.04,.46,1.02,.31,6.26),p(a,32.94,33.05,.44,1.03,.31,6.26),d(28.65,29.84,.918,1.23,.71,.725),d(28.65,29.84,1.216,1.96,.87,.885),R5(t,f,p),e&&l2(f,t,o);for(const[m,y]of h){const P=new H0(y.build(),m);P.name=m===s?"W2-clay":m===a?"W2-lime":m===r?"W2-earth":"W2-"+(Object.keys(t).find(I=>t[I]===m)??(m.name||"leaves")),P.castShadow=P.receiveShadow=!0,n.add(P)}return n}function L5(t,o){const e=new no;e.name="W2-planting",e.position.set(Xe.ox,0,Xe.oz),e.rotation.y=Math.atan2(-Xe.az,Xe.ax);const n=new Map;l2(r=>(n.has(r)||n.set(r,new L0),n.get(r)),t,o);const s=new Set(Object.values(t)),a=Array.from(n,([r,h])=>{const f=new H0(h.build(),r);return f.name="W2-"+(Object.keys(t).find(p=>t[p]===r)??"leaves"),f.castShadow=f.receiveShadow=!0,e.add(f),f});return n.clear(),e.userData.dispose=()=>{e.removeFromParent();for(const r of a)r.geometry.dispose(),s.has(r.material)||r.material.dispose()},e}function _r(t,o,e,n,s,a=s*.86){const[r,h]=pt(o,e,n);return{id:t,x:r,z:h,angle:Math.atan2(o.az,o.ax),along:s,across:a}}const{along:d1,across:f1}=co.pebbleMat,v2={id:"B0",lanes:Ko,rectangles:Mo,mats:[_r("walkway",E0,(d1[0]+d1[1])/2,(f1[0]+f1[1])/2,(d1[1]-d1[0])/2,(f1[1]-f1[0])/2),_r("inner",Ge,4.85,0,.76),_r("miguel",Ve,4.9,0,.8)]};function Ar(t){return{value:new Wo(t.ox,t.oz,t.ax,t.az)}}function F5(t){const o=Eh(t);return{...o.uniforms,uElenaGrid:o.segment("B0","elena-north",0),uCervantesRise:o.segment("B0","cervantes",2),uEva:Ar(Bo),uSouth:Ar(Be),uGateway:Ar(Oe),uDeck:{value:new Wo(ne.x0,ne.x1,ne.z0,ne.z1)}}}function ys(t,o){const e=t.map(s=>s[0]),n=t.map(s=>s[1]);return{x0:Math.min(...e)-o,x1:Math.max(...e)+o,z0:Math.min(...n)-o,z1:Math.max(...n)+o}}function g2(t){return ys(t.flatMap(({x0:o,x1:e,z0:n,z1:s})=>[[o,n],[e,s]]),0)}const On={cervantes:Pc(0),west:he(2,0),eva:kn(0),east:kn(Ne),south:Rn(0,0),alberto:he(na,0)},Ps=[{id:"B0",bounds:Ta,joins:["cervantes","east","south","alberto"],surface:v2},{id:"E1",bounds:ys([On.alberto,he(fa,0)],6),joins:["alberto"]},{id:"W1",bounds:ys([On.west,On.cervantes,he(29,-2)],4),joins:["west","cervantes"]},{id:"D2",bounds:ys([Ss(-2,-2),Ss(-2,10.5),Ss(53,-2),Ss(53,10.5),On.west,On.eva],3),joins:["west","eva"]},{id:"W2",bounds:ys([On.eva,On.east],4),joins:["eva","east"]},{id:"MP2",bounds:ys(ua.flatMap(({a:t,b:o,l:e,r:n,t:s,s:a})=>[Rn(t,e),Rn(t,s),Rn(o,n),Rn(o,a)]),4),joins:["south"]}],qa=g2(Ps.map(t=>t.bounds)),N5={x0:-245,x1:-75,z0:-35,z1:135},w2=g2([N5,lh,ys([[qa.x0,qa.z0],[qa.x1,qa.z1]],12)]),V5=Ps.flatMap(t=>t.surface?[t.surface]:[]);function U5(t,o,e){const n=[{id:"W1",build:()=>Zh(o,e)},{id:"W2",build:()=>L5(o,e)}],s=new Set(Ps.map(r=>r.id));if(s.size!==Ps.length)throw Error("Duplicate section ID");for(const[r,[h,f]]of Object.entries(On)){const p=Ps.filter(v=>v.joins.includes(r));if(p.length!==2||p.some(({bounds:v})=>h<v.x0||h>v.x1||f<v.z0||f>v.z1))throw Error("Unpaired or uncovered join "+r)}const a=n.map(({id:r,build:h})=>{if(!s.delete(r))throw Error("Unknown or duplicate garden "+r);const f=Ps.find(l=>l.id===r).bounds;let p;function v(){p==null||p.userData.dispose(),p=void 0}function w(l,c,d){const i=Math.hypot(Math.max(0,f.x0-l,l-f.x1),Math.max(0,f.z0-c,c-f.z1));if(!p&&i<=26)p=h(),t.add(p),p.updateWorldMatrix(!0,!0);else if(p&&i>(d?26:32))v();else return!1;return!0}return{update:w,release:v}});return{update(r,h,f=!1){let p=!1;for(const v of a)v.update(r,h,f)&&(p=!0);return p},dispose(){for(const r of a)r.release()}}}function $5(){const t=Fc.shadowmap_pars_fragment;if(t.includes("PILOT_PCSS"))return;const o=`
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
float getShadow(`,e=t.indexOf("float getShadow("),n=t.indexOf(`
	}`,e)+3;Fc.shadowmap_pars_fragment=t.slice(0,e)+o+t.slice(e+16,n)+`
#endif
`+t.slice(n)}function B5(t,o,e,n){const s=n??qa,a=n??w2,r=new tt((s.x0+s.x1)/2,2,(s.z0+s.z1)/2);t.target.position.copy(r),t.target.updateMatrixWorld();const h=r.clone().addScaledVector(o,200);t.position.copy(h),t.updateMatrixWorld();const f=t.shadow.camera;f.position.copy(h),f.lookAt(r),f.updateMatrixWorld(!0);const p=f.matrixWorldInverse.copy(f.matrixWorld).invert(),v=n?[n]:Ps.map(P=>P.bounds);let w=1/0,l=-1/0,c=1/0,d=-1/0;const i=new tt;for(const P of v)for(const I of[P.x0-3,P.x1+3])for(const T of[P.z0-3,P.z1+3])for(const E of[n?-4:-.5,8])i.set(I,E,T).applyMatrix4(p),w=Math.min(w,i.x),l=Math.max(l,i.x),c=Math.min(c,i.y),d=Math.max(d,i.y);let u=1/0,b=-1/0;for(const P of[a.x0,a.x1])for(const I of[a.z0,a.z1])for(const T of[n?-4:-1,14])i.set(P,T,I).applyMatrix4(p),u=Math.min(u,-i.z),b=Math.max(b,-i.z);f.left=w,f.right=l,f.bottom=c,f.top=d,f.near=Math.max(.5,u-5),f.far=b+5,f.updateProjectionMatrix();const x=l-w,g=d-c,M=e/Math.max(x,g),z=Math.min(e,Math.max(256,Math.ceil(x*M/64)*64)),k=Math.min(e,Math.max(256,Math.ceil(g*M/64)*64));t.shadow.mapSize.set(z,k),t.shadow.map&&(t.shadow.map.dispose(),t.shadow.map=null);const m=f.far-f.near,y=Math.max(x,g)/e;return t.shadow.bias=-.05/m,t.shadow.normalBias=y*2.6,t.shadow.radius=1,K0.uPcss.value.set(m,y,2*Math.tan(.265*Math.PI/180),14),{range:m,texelM:y}}const di="villacana-pilot-settings-v2";class fi{constructor(o={}){m0(this,"value");m0(this,"listeners",[]);let e={};try{e=JSON.parse(localStorage.getItem(di)??"{}")}catch{}this.value={...ei,...e,...o},this.value.quality in Qn||(this.value.quality=ei.quality)}set(o,e){if(this.value[o]!==e){this.value[o]=e;try{localStorage.setItem(di,JSON.stringify(this.value))}catch{}for(const n of this.listeners)n(this.value,o)}}on(o){this.listeners.push(o)}static defaultQuality(o){return o?"performance":"balanced"}}async function O5(){const{scene:t}=await new Z2().loadAsync(Al("/models/plants/banana.glb"));return t.name="miguel-banana-1",t.position.set(os.x,os.soil-.012,os.z),t.rotation.y=os.turn*Math.PI/180,t.traverse(o=>{var s;if(!(o instanceof H0))return;const e=o.material,n=e.name==="banana-leaf";o.material=q0({key:e.name,params:{side:lo,map:e.map,alphaTest:e.alphaTest},translucency:n,alphaTest:e.alphaTest,uniforms:{uAtlas:{value:e.map},uGlow:{value:e.emissiveMap??e.map}},surface:`
uniform sampler2D uAtlas;
uniform sampler2D uGlow;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s=newPS();
  vec4 texel=texture2D(uAtlas,uv);
  s.alpha=texel.a;
  s.emissive=texture2D(uGlow,uv).rgb*${(e.emissive.r*8).toFixed(3)};
  s.trans=${n?"0.6":"0.0"};
  s.rough=0.62;
  return s;
}`}),o.castShadow=o.receiveShadow=!0,(s=e.normalMap)==null||s.dispose(),o.material.addEventListener("dispose",()=>{var a;return(a=e.emissiveMap)==null?void 0:a.dispose()}),e.dispose()}),t}const nr=Ja.terraces.find(t=>t.id==="north-pool-north-patios"),o1=Ja.terraces.find(t=>t.id==="north-pool-west-terrace"),to=o1.rise,ui=o1.outline,u1=o1.planting,fs=nr.rise,H5=nr.planting;function x2({outline:t,openings:o,rise:e,edges:n}){return n.map(({kind:s},a)=>{const r=t[a],h=t[(a+1)%t.length],f=Math.hypot(h[0]-r[0],h[1]-r[1]),p=(h[0]-r[0])/f,v=(h[1]-r[1])/f,w=(d,i=0)=>[r[0]+p*d+v*i,r[1]+v*d-p*i],l=o.find(d=>d.edge===a),c=l?[[0,l.at],[l.at+l.width,f]]:[[0,f]];return{kind:s,point:w,dx:p,dz:v,len:f,solid:c,cut:l,rise:e}})}const b2=x2(nr),gn=x2(o1);function Y5(t,o){const e=[],{thickness:n,coping:s}=o1.face;for(const{point:a,kind:r,dx:h,dz:f,len:p,cut:v,rise:w}of gn){const l=(T,E,_,A,G,D,W)=>{const[q,j]=a((E+_)/2,(A+G)/2);T.obox(q,j,h,f,_-E,G-A,D,W)};if(!v){if(e.push(a(0)),r==="house")continue;l(t.stucco,-.04,p+.04,0,n,-.06,w-.005),r==="face"&&l(t.painted,-.04,p+.04,-s.overhang,n,w-.005,w+s.height);continue}const{stair:c,width:d}=v,i=w/c.risers,u=(c.risers-1)*c.tread;e.push(a(0),a(0,u),a(d,u),a(d));for(const T of[-n,d])l(t.stucco,T,T+n,0,u,-.06,w-.005),l(t.painted,T,T+n,0,u,w-.005,w+s.height);const b=(T,E,_)=>{const[A,G]=a(T,E);return[A,_,G]};for(let T=0;T<c.risers;T++){const E=T*c.tread,_=T*i,A=T===c.risers-1;l(t.terra,0,d,E,A?E+.04:u,_,_+i-(A?.004:0));const G=Math.round(d/(i*.8));o.quadUV(b(0,E-.002,_),b(d,E-.002,_),b(d,E-.002,_+i),b(0,E-.002,_+i),[0,0],[G,0],[G,1],[0,1])}const x=d-.08,g=.12,M=u+.35,z=T=>i+.9+(w-i)*(T-g)/(M-g);for(const T of[g,u/2,M]){const E=i*Math.min(c.risers,1+Math.floor(T/c.tread));l(t.ironB,x-.02,x+.02,T-.02,T+.02,E-.004,z(T)),l(t.ironB,x-.049,x+.049,T-.05,T+.05,E-.003,E+.012),l(t.ironB,x-.031,x+.031,T-.031,T+.031,E+.011,E+.037),l(t.ironB,x-.025,x+.025,T-.025,T+.025,z(T)-.067,z(T)-.036)}const k=t.ironB,m=.0225,y=T=>[b(x-m,T,z(T)-m),b(x+m,T,z(T)-m),b(x+m,T,z(T)+m),b(x-m,T,z(T)+m)],P=y(g-m),I=y(M+m);k.quad(...P),k.quad(I[3],I[2],I[1],I[0]);for(let T=0;T<4;T++){const E=(T+1)%4;k.quad(P[T],I[T],I[E],P[E])}}o.horizontal(e,to),K5(t,to,o)}function X5(t){const o=new L0,e=[],{thickness:n,coping:s}=nr.face,a=fs;for(const{kind:r,point:h,dx:f,dz:p,solid:v,cut:w}of b2){const l=(g,M,z,k,m,y,P)=>{const[I,T]=h((M+z)/2,(k+m)/2);g.obox(I,T,f,p,z-M,m-k,y,P)};if(e.push(h(0)),r==="house")continue;for(const[g,M]of v){const z=g===0?g-.02:g,k=w&&g===0?M:M+.02;l(t.stucco,z,k,0,n,-.06,a-.005),r==="face"&&l(t.painted,z,k,-s.overhang,n,a-.005,a+s.height)}if(!w)continue;const{at:c,width:d,stair:i}=w,u=c+d,b=i.tread,x=a/i.risers;e.push(h(c),h(c,b),h(u,b),h(u)),l(t.stucco,c,u,0,b,-.06,x-.004),l(t.stucco,c,u,b,b+.04,x-.006,a-.004),o.horizontal([h(c),h(c,b),h(u,b),h(u)],x);for(const g of[0,b]){const M=g===0?x:a;l(t.painted,c,u,g-.004,g+.052,M-.018,M+.006)}for(const g of[c-n,u])l(t.stucco,g,g+n,n-.002,b,-.06,a-.005),l(t.painted,g,g+n,n,b,a-.005,a+s.height)}return o.horizontal(e,a),Y5(t,o),o}const y2=[0,.2,.7,.7],M2=[.86,.2,1,.9],k2=[0,0,.7,.7];function Gr(t,o,e){const{at:n,turn:s=0}=oo.furniture.find(c=>c.id===t),a=t==="nw-terrace-bistro"?".2,.205":".205,.2",r=s*Math.PI/180,h=Math.cos(r),f=Math.sin(r),[p,v,w,l]=o;return`{
    vec2 q=mat2(${h},${f},${-f},${h})*(wp.xz-vec2(${n.join(",")}));
    if(dot(q,q)<6.25){
      contact*=footprint(q-vec2(${p},${v}),vec2(${w/2-.048},${l/2-.048}),.0205,.755);
      ${e.map(([c,d])=>`contact*=footprint(q-vec2(${c},${d}),vec2(${a}),.015,.455);`).join(`
`)}
    }
  }`}function Tr(t,o){const{at:e,turn:n=0}=oo.furniture.find(h=>h.id===t),s=n*Math.PI/180,a=Math.cos(s),r=Math.sin(s);return`{
    vec2 q=mat2(${a},${r},${-r},${a})*(wp.xz-vec2(${e.join(",")}));
    ${o}
  }`}function Z5(){return q0({key:"north-patio-stone",surface:Sc+`
// Soft sky loss under the top and a short, stronger contact at each
// leg. Only modulate diffuse bounce and reflections. Direct shadows
// remain the responsibility of the light's shadow map.
float footprint(vec2 q,vec2 span,float radius,float height){
  vec2 leg=abs(q)-span;
  float foot=length(max(abs(leg)-radius,vec2(0.)));
  float edge=length(max(leg,vec2(0.)));
  float shade=1.-smoothstep(.0,.52*height,edge);
  return (1.-.31*shade)*(.38+.62*smoothstep(.0,.084,foot));
}
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  s.albedo = brokenStone(wp.xz, length(fwidth(wp.xz)), s.rough, s.height);
  if(wn.y>.99 && abs(wp.y-${fs.toFixed(3)})<.001) {
    float root=length(wp.xz-vec2(-175.35,7.));
    float contact=.38+.62*smoothstep(.19,.38,root);
    ${Tr("np-patio-parasol",`
      float edge=length(max(abs(q)-.21,vec2(0.)));
      contact*=.40+.60*smoothstep(.0,.084,edge);`)}
    ${Tr("np-patio-armchair",`
      contact*=footprint(q,vec2(.21),.015,.46);`)}
    ${Tr("np-patio-dining-a",`
      if(dot(q,q)<3.24) {
        contact*=footprint(q,vec2(.84,.39),.02,.755);
        // Symmetric rows, three seats per side at 0.55 m centres.
        vec2 seat=abs(q)-vec2(.0,.75);
        contact*=footprint(seat,vec2(.21),.015,.46);
        contact*=footprint(seat-vec2(.55,0.),vec2(.21),.015,.46);
      }`)}
    s.ao*=contact;
  }
  if(wn.y>.99 && abs(wp.y-${to.toFixed(3)})<.001) {
    float contact=1.;
    ${Gr("nw-terrace-table",y2,[[0,-.42]])}
    ${Gr("nw-terrace-dining",M2,[[.61,-.55],[1.11,-.55],[.61,.95],[1.11,.95]])}
    ${Gr("nw-terrace-bistro",k2,[[-.62,0],[.62,0]])}
    float base=length(max(abs(wp.xz-vec2(-191.7,15.9))-.215,vec2(0.)));
    s.ao*=contact*(.40+.60*smoothstep(.0,.084,base));
  }
  // Only the six vertical riser faces have tile UVs. IMG_2204 and
  // 2206 show a fine blue/cream lattice under each terracotta edge.
  // Filter it towards its mean beyond the pool to avoid sparkling.
  vec2 tile=uv*vec2(1.,1.25);
  vec2 p=abs(fract(tile)-.5);
  vec2 pixel=fwidth(tile);
  // Only the folded canopy is above the highest landing in this batch.
  // Warm unbleached cloth, with a darker valley down each pleat.
  if(wp.y>1.5) {
    vec2 radial=wp.xz-vec2(-191.7,15.9);
    float fold=dot(normalize(radial),normalize(wn.xz));
    float weave=vnoise2(vec2(wp.y,length(radial))*142.);
    s.albedo=vec3(.79,.72,.61)*(.63+.37*smoothstep(.36,.93,fold))*(.95+.09*weave);
    s.rough=.91;
    s.height=.00035*weave;
  } else if(abs(wn.y)<.5) {
    float w=clamp(.48*length(pixel),.008,.42);
    float lattice=abs(p.x+p.y-.5);
    float line=1.-smoothstep(.10-w,.10+w,lattice);
    float dotMask=1.-smoothstep(.12-w,.12+w,length(p));
    float grout=1.-smoothstep(.018-w,.018+w,.5-max(p.x,p.y));
    vec3 glaze=mix(vec3(.035,.083,.188),vec3(.71,.651,.537),max(line,dotMask));
    glaze=mix(glaze,vec3(.37,.32,.26),grout);
    glaze=mix(glaze,vec3(.308,.313,.327),smoothstep(.22,.60,length(pixel)));
    // Shaded joint below a worn clay edge, both integrated over
    // the pixel footprint even at a grazing viewing angle.
    float f=max(.008,pixel.y);
    float edge=clamp(.5+(tile.y-1.)/f,0.,1.);
    float shadow=clamp(.5+(tile.y-.925)/f,0.,1.)-edge;
    float wear=clamp(.5+(tile.y-1.19)/f,0.,1.);
    vec3 clay=mix(vec3(.40,.133,.092),vec3(.54,.196,.12),
      hash21(vec2(floor(tile.x*.5),floor(wp.y*6.-uv.y+.5))));
    s.albedo=glaze*(1.-edge-.53*shadow)+clay*edge+vec3(.22,.16,.115)*wear;
    s.rough=mix(.53,.81,edge);
    s.height=0.;
  }
  return s;
}`})}function K5(t,o,e){const n=t.painted;function s(d){const{at:i,turn:u=0}=oo.furniture.find(m=>m.id===d),b=u*Math.PI/180,x=Math.cos(b),g=Math.sin(b);function M(m,y,P,I,T,E){const _=i[0]+x*m+g*y,A=i[1]-g*m+x*y;if(n.obox(_,A,x,-g,P,I,o+T,o+E),T>0){const G=(D,W)=>[_+(D*x*P+W*g*I)/2,o+T,A+(W*x*I-D*g*P)/2];n.quad(G(-1,-1),G(1,-1),G(1,1),G(-1,1))}}function z(m,y,P,I){for(const _ of[-1,1]){for(const A of[-1,1])M(m+_*(P/2-.048),y+A*(I/2-.048),.041,.041,0,.728);M(m,y+_*(I/2-.048),P-.112,.032,.667,.725),M(m+_*(P/2-.048),y,.032,I-.112,.667,.725)}const T=8,E=(P-.06)/T;for(const _ of[-1,1])M(m+_*(P/2-.015),y,.03,I,.725,.755),M(m,y+_*(I/2-.015),P-.06,.03,.725,.755);for(let _=0;_<T;_++)M(m+(_-3.5)*E,y,E-.004,I-.06,.726,.754)}function k(m,y,P,I=!1){const T=(E,_,A,G,D,W)=>I?M(m+_*P,y+E,G,A,D,W):M(m+E,y+_*P,A,G,D,W);for(const E of[-1,1])T(E*.205,-.2,.03,.03,0,.42),T(E*.205,.2,.03,.03,0,.865);T(0,0,.46,.46,.42,.455);for(let E=0;E<5;E++){const _=.485+E*.08;T(0,.2,.397,.022,_,_+.057)}}return{table:z,chair:k}}const a=s("nw-terrace-table");a.table(...y2),a.chair(0,-.42,-1);const[r,h]=oo.furniture.find(d=>d.id==="nw-terrace-folded-parasol").at;n.obox(r,h,1,0,.43,.43,o,o+.075),n.obox(r,h,1,0,.042,.042,o+.075,o+2.54),n.obox(r,h,1,0,.076,.076,o+2.51,o+2.56);const f=(d,i,u)=>{const b=d*Math.PI/8;return[r+u*Math.cos(b),o+i,h+u*Math.sin(b)]},p=d=>f(d,d%2?1.17:1.08,d%2?.117:.169),v=d=>f(d,2.2,d%2?.054:.08),w=d=>f(d,2.52,.032);for(let d=0;d<16;d++)e.quad(p(d),p(d+1),f(d+1,1.26,.02),f(d,1.26,.02)),e.quad(p(d),v(d),v(d+1),p(d+1)),e.quad(v(d),w(d),w(d+1),v(d+1));const l=s("nw-terrace-dining");l.table(...M2);for(const d of[-1,1])for(const i of[-.25,.25])l.chair(.86+i,.2+d*.75,d);const c=s("nw-terrace-bistro");c.table(...k2);for(const d of[-1,1])c.chair(.62*d,0,d,!0)}const Da=29.04,Ts=ae(io.lane.to,[io.lane.to[0]-io.lane.from[0],io.lane.to[1]-io.lane.from[1]]),z2=.0101,hn=.742,J5=(t,o)=>pt(Ts,-t+z2*o,o);function Q5(t,o){if(Math.abs(t-Ts.ox)>2.1||Math.abs(o-Ts.oz)>2.1)return!1;const[e,n]=R0(Ts,t,o),s=-e+z2*n;return Math.abs(n)>=1.43||Math.abs(s)>=1.43?!1:s<-.705||s>.705&&Math.abs(n)>.705}function t3(t){const o=(e,n,s,a)=>{const r=a.map(([h,f])=>J5(h,n*f));n<0&&r.reverse(),e.horizontal(r,s);for(let h=0;h<r.length;h++){const[f,p]=r[h],[v,w]=r[(h+1)%r.length];e.quad([f,-.012,p],[v,-.012,w],[v,s,w],[f,s,p])}};for(const e of[1,-1]){const n=e>0,s=n?5.91:1.67,a=n?7.34:1.81,r=hn,h=.886,f=h-.006;o(t.painted,e,n?.5:.208,[[r,r],[s,r],[s,h],[h,h],[h,a],[r,a]]),n?o(t.coir,e,.385,[[f,f],[s,f],[s,2.09],[1.93,2.09],[1.93,a],[f,a]]):o(t.coir,e,.138,[[f,f],[s,f],[s,a],[f,a]])}}function e3(t){const[,o,e]=Ko.find(h=>h.id==="cervantes").pts,n=ae(o,[e[0]-o[0],e[1]-o[1]]),s=(h,f,p,v,w,l,c)=>{const[d,i,u,b]=ze(n,f,p,-w,-v),x=([g,M],z)=>[g,z,M];h.quad(x(b,l),x(u,l),x(u,c),x(b,c)),h.quad(x(i,l),x(d,l),x(d,c),x(i,c)),h.horizontal([d,i,u,b],c)};s(t.stucco,.9,6,1.9,2.16,-.02,1.85),s(t.painted,.91,5.99,1.87,2.19,1.85,1.91),Xo(t.painted,n,1.85,.91,5.99,-1.9,-1.87),Xo(t.painted,n,1.85,.91,5.99,-2.19,-2.16),s(t.painted,.9,6,1.93,2.13,1.91,1.97),s(t.painted,1.8,5.1,.75,.87,0,.2);const[a,r]=pt(n,3.45,-1.385);t.coir.obox(a,r,n.ax,n.az,4.55,1.045,-.01,.138)}function o3(t){const o=new L0,e=(a,r,h,f,p,v)=>{const[w,l]=pt(Ts,-(a+r)/2,(h+f)/2);o.obox(w,l,Ts.ax,Ts.az,r-a,f-h,p,v)};o.seed=-1,e(.768,1.205,-hn,hn,-.006,.0015),o.seed=0,e(.9,1.06,-hn,hn,.0015,.003),o.seed=1,e(.9,.914,-hn,hn,.003,.006),e(1.046,1.06,-hn,hn,.003,.006);for(let a=0;a<=49;a++){const r=(a-24.5)*.03;e(.914,1.046,Math.max(-hn,r-.008),Math.min(hn,r+.008),.003,.006)}const n=q0({key:"elena-corner-drain",surface:`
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
}`}),s=new H0(o.build(),n);s.name="elena-corner-drain",s.receiveShadow=!0,t.add(s)}function Xo(t,o,e,n,s,a,r){t.horizontal(ze(o,n,s,a,r),e,!1)}function n3(t){const{from:o,to:e}=io.lane,n=ae(o,[e[0]-o[0],e[1]-o[1]]),s=(k,m,y,P,I,T,E)=>{const[_,A]=pt(n,(m+y)/2,(P+I)/2);k.obox(_,A,n.ax,n.az,y-m,I-P,T,E)},a=(k,m,y,[P,I,T,E],[_,A,G,D])=>{s(k,P,I,T,E,m,y),P<_&&Xo(k,n,m,P,_,T,E),A<I&&Xo(k,n,m,A,I,T,E),T<G&&Xo(k,n,m,_,A,T,G),D<E&&Xo(k,n,m,_,A,D,E)};s(t.stucco,19.46,19.68,-2.15,-.935,-.02,1.89),a(t.painted,1.89,1.96,[19.43,19.71,-2.19,-.915],[19.46,19.68,-2.15,-.935]);const{sill:r,height:h,width:f}=io.gardenWindow,p=-1.5-f/2,v=-1.5+f/2,w=r+h;s(t.timberDark,19.675,19.715,p,v,r,w);for(let k=0;k<24;k++){const m=r+k*h/24;s(t.timberDark,19.713,19.73,p+.025,v-.025,m,m+h/24-.007),k>0&&Xo(t.timberDark,n,m,19.715,19.73,p+.025,v-.025)}s(t.painted,19.66,19.84,p-.045,v+.045,r-.075,r-.021),Xo(t.painted,n,r-.075,19.68,19.84,p-.045,v+.045),a(t.terra,r-.021,r+.005,[19.66,19.855,p-.053,v+.053],[19.66,19.84,p-.045,v+.045]);for(let k=0;k<=6;k++){const m=p+.02+k*(f-.04)/6;s(t.ironG,19.782,19.802,m-.009,m+.009,r,w)}for(const k of[r+.05,w-.055]){s(t.ironG,19.798,19.822,p,v,k,k+.023);for(const m of[p+.02,v-.02])s(t.ironG,19.672,19.8,m-.012,m+.012,k,k+.023)}const l=pt(n,18.55,1.16),c=pt(n,19.55,.819),d=c[0]-l[0],i=c[1]-l[1],u=Math.hypot(d,i);t.painted.obox((l[0]+c[0])/2,(l[1]+c[1])/2,d/u,i/u,u,.119,0,.202),s(t.painted,19.985,20.099,.826,1.11,0,.201),s(t.painted,19.95,20.431,1.043,1.43,1.679,1.741),Xo(t.painted,n,1.679,19.95,20.431,1.043,1.43),s(t.ironB,19.73,19.83,1.36,1.406,2.12,2.435),s(t.ironB,19.76,19.8,.947,1.377,2.364,2.395);const b=(k,m,y,P,I)=>s(k,19.78-m,19.78+m,.954-P,.954+P,y,I);b(t.ironB,.081,2.04,.081,2.066),b(t.ironB,.129,2.292,.129,2.316),b(t.ironB,.032,2.36,.032,2.431);const x=(k,m,y,P,I,T)=>{const E=(_,A,G,D=0)=>{const W=_%4<2?1:-1,q=(_+1)%4<2?1:-1,[j,L]=pt(n,19.78+W*A-q*D,.954+q*A+W*D);return[j,G,L]};for(let _=0;_<4;_++)if(k.quad(E(_,y,m),E(_+1,y,m),E(_+1,I,P),E(_,I,P)),T)for(const A of[_,_+1]){const G=A===_?T:-T,D=E(A,y+.002,m),W=E(A,y+.002,m,G),q=E(A,I+.002,P,G),j=E(A,I+.002,P);G>0?t.ironB.quad(D,W,q,j):t.ironB.quad(W,D,j,q)}};x(t.ceramic,2.065,.072,2.294,.112,.012),x(t.ironB,2.315,.121,2.369,.03,0),t.coir.obox((l[0]+c[0])/2+.15*n.cx,(l[1]+c[1])/2+.15*n.cz,d/u,i/u,u,.18,0,.174),s(t.coir,19.51,19.994,.864,1.34,0,.175),s(t.stucco,10.655,10.855,2.38,2.58,-.02,2.01),a(t.painted,2.01,2.075,[10.625,10.885,2.37,2.58],[10.655,10.855,2.38,2.58]);const g=Da,M=(k,m,y,P,I,T,E)=>s(k,g+m,g+y,P,I,T,E);M(t.stucco,-.565,.565,1.925,2.415,1.81,2.565),M(t.painted,-.565,.565,1.925,2.04,.34,1.82),M(t.painted,-.63,.63,1.57,2.02,.055,.37),Xo(t.painted,n,.055,g-.63,g+.63,1.57,2.02),a(t.terra,.37,.405,[g-.657,g+.657,1.546,2.02],[g-.63,g+.63,1.57,2.02]),M(t.terra,-.475,.475,1.805,1.95,1.365,1.404),Xo(t.terra,n,1.365,g-.475,g+.475,1.805,1.925),Xo(t.stucco,n,1.81,g-.565,g+.565,2.04,2.415),a(t.painted,2.485,2.585,[g-.6,g+.6,1.79,2.41],[g-.565,g+.565,1.925,2.41]);for(const k of[.46,1.14,1.98,2.39]){M(t.ironG,-.557,.557,1.606,1.629,k,k+.018);for(const m of[-.548,.548])M(t.ironG,m-.01,m+.01,1.615,1.932,k,k+.018)}const z=(k,m,y)=>{const[P,I]=pt(n,g+k,m);return[P,y,I]};for(let k=0;k<11;k++){const m=(k-5)*.109,y=k%2===1,P=(T,E)=>{const _=y?20:1,A=(G,D)=>{const W=Math.PI*(4*G/_+D/2+.25);return z(m+.013*Math.cos(W),1.608+.013*Math.sin(W),T+(E-T)*G/_)};for(let G=0;G<_;G++)for(let D=0;D<4;D++)t.ironG.quad(A(G,D),A(G+1,D),A(G+1,D+1),A(G,D+1))};if(!y){P(.4,2.409);continue}P(.4,1.526),P(1.654,2.409);const I=(T,E,_)=>{const A=Math.PI*T/8;return z(m+(.045+E)*Math.cos(A),_,1.59+(.069+E)*Math.sin(A))};for(let T=0;T<16;T++){for(const E of[1.598,1.618]){const _=E===1.618?T:T+1,A=2*T+1-_;t.ironG.quad(I(_,.008,E),I(A,.008,E),I(A,-.008,E),I(_,-.008,E))}for(const E of[-.008,.008]){const _=E<0?T:T+1,A=2*T+1-_;t.ironG.quad(I(_,E,1.618),I(A,E,1.618),I(A,E,1.598),I(_,E,1.598))}}}t3(t),e3(t),s(t.stucco,32.965,33.115,2.045,2.335,-.02,1.84),s(t.painted,32.96,33.13,2.025,2.35,1.84,1.945),s(t.stucco,36.54,37.035,-2.695,-2.065,-.02,1.845),s(t.painted,36.53,37.065,-2.71,-2.04,1.845,1.965),s(t.stucco,36.855,37.165,-3.555,-3.45,-.02,1.855),s(t.painted,36.84,37.18,-3.56,-3.445,1.855,1.975)}function s3(t,o){const e=new L0,n=(r,h,f,p,v,w)=>{const[l,c]=pt(o,Da+r,(f+p)/2);e.obox(l,c,o.ax,o.az,h,p-f,v,w)};e.seed=-1,n(0,.88,1.896,1.95,1.4,2.425);for(const r of[-.22,.22]){e.seed=0;for(const h of[r-.194,r+.194])n(h,.044,1.853,1.904,1.403,2.43);for(const h of[1.403,1.889,2.377]){n(r,.35,1.852,1.905,h,h+.052);const f=Da+r;h>1.404&&Xo(e,o,h,f-.172,f+.172,1.852,1.896)}for(let h=0;h<22;h++){e.seed=1+h+(r>0?22:0);const f=1.456+.039*h+(h>=11?.052:0),p=(w,l,c)=>{const[d,i]=pt(o,Da+r+w*.174,1.852+l);return[d,f+c,i]},v=(w,l,c,d)=>e.quad(p(1,w,l),p(-1,w,l),p(-1,c,d),p(1,c,d));v(0,0,0,.007),v(0,.007,.003,.0115),v(.003,.0115,.048,.034),v(.048,.024,0,0)}}const s=q0({key:"elena-grille-shutter",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  vec2 lane = vec2(${o.ax},${o.az});
  vec2 p = wp.xz - vec2(${o.ox},${o.oz});
  float u = dot(p,lane) - ${Da};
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
}`}),a=new H0(e.build(),s);a.name="elena-grille-shutter",a.castShadow=a.receiveShadow=!0,t.add(a)}function a3(t,o){const{from:e,to:n}=io.lane,s=ae(e,[n[0]-e[0],n[1]-e[1]]);s3(t,s),o3(t);const a=(M,z,k)=>{const[m,y]=pt(s,M,z);return new tt(m,k,y)},r=h0(2461),h=new L0,f=[],p=[],v=new tt(0,1,0),w=(M,z,k,m)=>{const y=z.clone().sub(M).normalize(),P=new tt(-s.cx,0,-s.cz).cross(y).normalize(),I=y.clone().cross(P),T=(A,G,D)=>{const W=D*Math.PI/3;return A.clone().addScaledVector(P,G*Math.cos(W)).addScaledVector(I,G*Math.sin(W)).toArray()},E=M.clone().addScaledVector(y,-k*.55),_=z.clone().addScaledVector(y,m*.55);for(let A=0;A<6;A++)h.quad(T(E,k,A),T(E,k,A+1),T(_,m,A+1),T(_,m,A))},l=(M,z)=>{w(M,z,.007,.002);for(let k=0;k<9;k++){const m=M.clone().lerp(z,.2+.1*k),y=k*2.4+r()*.5,P=new tt(Math.cos(y),r()-.53,Math.sin(y)).normalize(),I=new Nn().setFromUnitVectors(v,P);I.multiply(new Nn().setFromAxisAngle(v,r()*Math.PI));const T=.061+.047*r();f.push(new Ye().compose(m,I,new tt(T,T,T))),p.push(new j0(.066,.147,.031).multiplyScalar(.58+r()*.83))}},c=(M,z,k)=>{const m=new ls(M),y=6*(M.length-1),P=m.getPoints(y),I=new tt(-s.cx,0,-s.cz),T=P.map((E,_)=>{const A=m.getTangent(_/y),G=I.clone().cross(A).normalize(),D=A.clone().cross(G),W=J0.lerp(z,k,_/y)*(1+.06*Math.cos(1.2*_));return Array.from({length:10},(q,j)=>{const L=j*Math.PI/5+.016*_,R=W*(1+.09*Math.cos(3*L+.13*_));return E.clone().addScaledVector(G,R*Math.cos(L)).addScaledVector(D,R*Math.sin(L)).toArray()})});for(let E=1;E<T.length;E++){const _=T[E-1],A=T[E];for(let G=0;G<10;G++)h.quad(_[G],_[(G+1)%10],A[(G+1)%10],A[G])}return P},d=a(28.33,1.875,1.015),i=c([a(28.28,1.83,0),a(28.29,1.87,.48),a(28.31,1.89,.82),d,a(28.43,1.84,1.19),a(28.47,1.79,1.36),a(28.46,1.81,1.58),a(28.41,1.84,1.74),a(28.34,1.87,1.88)],.064,.026),u=[c([d,a(28.27,1.89,1.14),a(28.2,1.87,1.23),a(28.03,1.85,1.26),a(27.79,1.82,1.39)],.044,.019),c([i[24],a(28.49,1.77,1.24),a(28.53,1.73,1.37)],.022,.006),c([i[48],a(28.23,1.86,1.93),a(28.06,1.85,2.04),a(27.94,1.82,2.18),a(27.81,1.81,2.42)],.029,.012),c([i[43],a(28.43,1.78,1.96),a(28.39,1.76,2.11),a(28.32,1.79,2.32)],.019,.005),c([i[17],a(28.33,1.78,.99),a(28.24,1.77,1.15)],.015,.005)];for(const M of u)for(let z=0;z<7;z++){const k=M[Math.round((M.length-1)*(.13+.14*z))],m=new tt((r()-.5)*.27,r()*.22-.075,(r()-.5)*.27);l(k,k.clone().add(m).addScaledVector(new tt(s.cx,0,s.cz),-.105))}for(let M=0;M<13;M++){const z=18.65+.1*M,k=Math.max(1.04,1.32-.341*(z-18.55)),m=a(z,k,.15),y=a(z,k,.35+r()*.09);w(m,y,.016,.011);for(let P=0;P<11;P++){const I=P*2.4+r()*.3,T=a(z+.105*Math.cos(I),k+.15*Math.sin(I),.43+r()*.21);l(m.clone().lerp(y,.35+.065*P),T)}}const b=new Ro;b.setAttribute("position",new Se([0,0,0,-.28,.36,-.075,-.19,.69,-.06,0,1,-.2,.19,.69,-.06,.28,.36,-.075,0,.47,.015],3)),b.setAttribute("uv",new Se([.5,0,0,.36,.16,.69,.5,1,.84,.69,1,.36,.5,.47],2)),b.setIndex([0,1,6,1,2,6,2,3,6,3,4,6,4,5,6,5,0,6]),b.computeVertexNormals();const x=new yc(b,o.leaves,f.length);f.forEach((M,z)=>{x.setMatrixAt(z,M),x.setColorAt(z,p[z])});const g=new H0(h.build(),o.bark);g.name="elena-grille-cane",x.name="elena-grille-leaves";for(const M of[g,x])M.castShadow=M.receiveShadow=!0,t.add(M)}const r3=new Set(Gs.map(t=>t.id)),c3=new Set(["6465301UF1366N_part2","6465301UF1366N_part3","6465301UF1366N_part4","6465801UF1366N_part2","6465801UF1366N_part3"]),G0=(t,o,e)=>[t,o,e],F0=(t,o,e)=>new tt(t,o,e);function i3(){const t=q0({key:"x3-plaster-clean",surface:`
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
}`});return t.name="x3-plaster-clean",t}function Qo(t){const o=[];for(const e of t){const n=o[o.length-1];(!n||Math.hypot(e[0]-n[0],e[1]-n[1])>.02)&&o.push([e[0],e[1]])}for(;o.length>1;){const e=o[0],n=o[o.length-1];if(Math.hypot(e[0]-n[0],e[1]-n[1])<=.02)o.pop();else break}return o}function an(t,o){return zo(t)>0===o?t:[...t].reverse()}function l3(t){if(t.length<3||t.length>10)return!1;let o=0;for(let e=0;e<t.length;e++){const n=t[e],s=t[(e+1)%t.length],a=t[(e+2)%t.length],r=(s[0]-n[0])*(a[1]-s[1])-(s[1]-n[1])*(a[0]-s[0]);if(Math.abs(r)<1e-4)continue;const h=r>0?1:-1;if(o===0)o=h;else if(o!==h)return!1}return o!==0}function un(t){let o=1/0;for(const[e,n]of t)o=Math.min(o,gt(e,n));return Number.isFinite(o)?o:-1}function It(t,o,e,n,s,a,r,h,f,p=h){if(a<=1e-4||r<=1e-4||f<=h)return;const v=-s,w=n,l=a*.5,c=r*.5,d=(z,k)=>[o+n*z+v*k,e+s*z+w*k],i=d(-l,-c),u=d(l,-c),b=d(l,c),x=d(-l,c),g=h-p,M=(z,k)=>t.quad(G0(z[0],h,z[1]),G0(k[0],h,k[1]),G0(k[0],f,k[1]),G0(z[0],f,z[1]),0,g);M(u,i),M(b,u),M(x,b),M(i,x),t.quad(G0(i[0],f,i[1]),G0(x[0],f,x[1]),G0(b[0],f,b[1]),G0(u[0],f,u[1])),t.quad(G0(u[0],h,u[1]),G0(b[0],h,b[1]),G0(x[0],h,x[1]),G0(i[0],h,i[1]))}function fe(t,o,e,n,s,a,r=s,h=a,f=Math.min(s,r),p=t,v=t){const w=e[0]-o[0],l=e[1]-o[1],c=Math.hypot(w,l);if(c<.01||a<=s||h<=r)return;const d=w/c,u=-(l/c)*n*.5,b=d*n*.5,x=[o[0]-u,o[1]-b],g=[o[0]+u,o[1]+b],M=[e[0]-u,e[1]-b],z=[e[0]+u,e[1]+b],k=s-f,m=r-f;p.quadUV(G0(M[0],r,M[1]),G0(x[0],s,x[1]),G0(x[0],a,x[1]),G0(M[0],h,M[1]),[0,m],[c,k],[c,a-f],[0,h-f]),v.quadUV(G0(g[0],s,g[1]),G0(z[0],r,z[1]),G0(z[0],h,z[1]),G0(g[0],a,g[1]),[0,k],[c,m],[c,h-f],[0,a-f]),t.quadUV(G0(x[0],s,x[1]),G0(g[0],s,g[1]),G0(g[0],a,g[1]),G0(x[0],a,x[1]),[0,k],[n,k],[n,a-f],[0,a-f]),t.quadUV(G0(z[0],r,z[1]),G0(M[0],r,M[1]),G0(M[0],h,M[1]),G0(z[0],h,z[1]),[0,m],[n,m],[n,h-f],[0,h-f]),t.quad(G0(x[0],a,x[1]),G0(g[0],a,g[1]),G0(z[0],h,z[1]),G0(M[0],h,M[1])),t.quad(G0(M[0],r,M[1]),G0(z[0],r,z[1]),G0(g[0],s,g[1]),G0(x[0],s,x[1]))}function Pe(t,o,e,n,s,a=s,r=.08){const h=e[0]-o[0],f=e[1]-o[1],p=Math.hypot(h,f);if(p<.01)return;const v=h/p,w=f/p,l=-w,c=v,d=.02,i=[o[0]-v*d,o[1]-w*d],u=[e[0]+v*d,e[1]+w*d],b=n*.5,x=n*.34,g=r*.42;xa(t,[[G0(i[0]-l*b,s,i[1]-c*b),G0(i[0]-l*b,s+g,i[1]-c*b),G0(i[0]+l*b,s+g,i[1]+c*b),G0(i[0]+l*b,s,i[1]+c*b)],[G0(u[0]-l*b,a,u[1]-c*b),G0(u[0]-l*b,a+g,u[1]-c*b),G0(u[0]+l*b,a+g,u[1]+c*b),G0(u[0]+l*b,a,u[1]+c*b)]]),xa(t,[[G0(i[0]-l*b,s+g,i[1]-c*b),G0(i[0]-l*x,s+r,i[1]-c*x),G0(i[0]+l*x,s+r,i[1]+c*x),G0(i[0]+l*b,s+g,i[1]+c*b)],[G0(u[0]-l*b,a+g,u[1]-c*b),G0(u[0]-l*x,a+r,u[1]-c*x),G0(u[0]+l*x,a+r,u[1]+c*x),G0(u[0]+l*b,a+g,u[1]+c*b)]])}function So(t,o,e,n,s,a=[],r=n){const h=Qo(e),f=zo(h);if(h.length<3||Math.abs(f)<.1||s<=n)return;const p=f>0?h:[...h].reverse(),v=a.map(Qo).filter(c=>c.length>=3&&Math.abs(zo(c))>.05).map(c=>zo(c)<0?c:[...c].reverse());o.horizontal(p,s,!0,void 0,v),t.horizontal(p,n,!1,void 0,v);const w=n-r,l=(c,d)=>{const u=zo(c)>0===d?c:[...c].reverse();for(let b=0;b<u.length;b++){const x=u[b],g=u[(b+1)%u.length];Math.hypot(g[0]-x[0],g[1]-x[1])<1e-4||t.quad(G0(g[0],n,g[1]),G0(x[0],n,x[1]),G0(x[0],s,x[1]),G0(g[0],s,g[1]),0,w)}};l(p,!0);for(const c of v)l(c,!1)}function h3(t,o,e,n,s=[]){const a=Qo(e);if(a.length<3||Math.abs(zo(a))<.25)return;const r=an(a,!0),h=s.map(Qo).filter(f=>f.length>=3&&Math.abs(zo(f))>.1).map(f=>an(f,!1));for(let f=0;f<r.length;f++){const p=r[f],v=r[(f+1)%r.length],w=v[0]-p[0],l=v[1]-p[1],c=Math.hypot(w,l);if(c<.1)continue;const d=l/c,i=-w/c,u=(p[0]+v[0])*.5+d*.06,b=(p[1]+v[1])*.5+i*.06;It(o,u,b,w/c,l/c,c+.16,.24,n-.06,n+.14)}if(h.length===0&&l3(r)){const[f,p]=js(r),v=n+.12,w=n+.72,l=r.map(([d,i])=>[ct(d,f,.34),ct(i,p,.34)]),c=r.map(([d,i])=>{const u=d-f,b=i-p,x=Math.hypot(u,b)||1;return[d+u/x*.14,i+b/x*.14]});for(let d=0;d<r.length;d++){const i=(d+1)%r.length;t.quad(G0(c[i][0],v,c[i][1]),G0(c[d][0],v,c[d][1]),G0(l[d][0],w,l[d][1]),G0(l[i][0],w,l[i][1]))}t.horizontal(l,w,!0)}else So(t,t,r,n+.02,n+.24,h)}function pi(t,o,e,n,s,a,r,h,f,p,v,w=!0){const l=o(t.base.glass),c=o(t.base.timberDark),d=o(t.plaster);It(l,e+r*.02,n+h*.02,s,a,p,.04,f+.04,f+v-.04),It(c,e+r*.032,n+h*.032,s,a,p+.06,.05,f,f+.05),It(c,e+r*.032,n+h*.032,s,a,p+.06,.05,f+v-.05,f+v);for(const i of[-.5,0,.5])It(c,e+s*(i*p)+r*.035,n+a*(i*p)+h*.035,s,a,.045,.05,f+.04,f+v-.04);if(It(d,e+r*.055,n+h*.055,s,a,p+.14,.11,f-.05,f+.01),w){const i=p*.44;for(const u of[-1,1]){const b=u*(p*.5+i*.5+.03);It(c,e+s*b+r*.04,n+a*b+h*.04,s,a,i,.04,f+.02,f+v-.02)}}}function Es(t,o,e,n,s,a,r,h,f,p,v,w,l=.035){It(e(t),n+h*(l*.5),s+f*(l*.5),a,r,v+.05,l,p-w*.5-.025,p+w*.5+.025),It(e(o),n+h*(l+.012),s+f*(l+.012),a,r,v,.024,p-w*.5,p+w*.5)}function Je(t,o,e,n,s,a,r=s,h=a){const f=e[0]-o[0],p=e[1]-o[1],v=Math.hypot(f,p);if(v<.16)return;const w=a-.08,l=h-.08;if(w<=s+.05||l<=r+.05)return;const c=Math.min(.06,v*.15),d=f/v,i=p/v,u=[o[0]+d*c,o[1]+i*c],b=[e[0]-d*c,e[1]-i*c],x=Math.max(.02,n-.22);fe(t,u,b,x,s,w,r,l)}function mi(t,o){const e=Qo(t),n=Math.abs(zo(e));if(e.length<3||n<1)return null;const s=an(e,!0),a=s.length,r=[];for(let f=0;f<a;f++){const p=s[(f-1+a)%a],v=s[f],w=s[(f+1)%a],l=v[0]-p[0],c=v[1]-p[1],d=Math.hypot(l,c),i=w[0]-v[0],u=w[1]-v[1],b=Math.hypot(i,u);if(d<1e-4||b<1e-4)return null;const x=-c/d,g=l/d,M=-u/b,z=i/b,k=x+M,m=g+z,y=Math.hypot(k,m);if(y<.001)r.push([v[0]+x*o,v[1]+g*o]);else{const P=k/y,I=m/y,T=P*x+I*g,E=Ue(o/Math.max(.35,T),o*.5,o*2.4);r.push([v[0]+P*E,v[1]+I*E])}}if(zo(r)<Math.max(.25,n*.2))return null;for(const f of r)if(!We(f[0],f[1],s))return null;return r}function qs(t,o,e,n,s=.14){const a=n-.08;if(a<=e+.1)return;const r=mi(o,s)??mi(o,s*.65);if(r){So(t,t,r,e,a);return}const h=an(Qo(o),!0);for(let f=0;f<h.length;f++){const p=h[f],v=h[(f+1)%h.length],w=v[0]-p[0],l=v[1]-p[1],c=Math.hypot(w,l);if(c<.6)continue;const d=-l/c,i=w/c,u=w/c,b=l/c,x=[p[0]+u*.2+d*s,p[1]+b*.2+i*s],g=[v[0]-u*.2+d*s,v[1]-b*.2+i*s];We((x[0]+g[0])*.5,(x[1]+g[1])*.5,h)&&fe(t,x,g,.04,e,a)}}function d3(t,o,e,n,s,a,r,h){const f=Math.hypot(n,s)||1,p=n/f,w=s/f,l=-p,c=r*.5,d=h*.5,i=G0(o-w*c,a-d,e-l*c),u=G0(o+w*c,a-d,e+l*c),b=G0(o+w*c,a+d,e+l*c),x=G0(o-w*c,a+d,e-l*c);t.quadUV(i,u,b,x,[0,0],[1,0],[1,1],[0,1])}function is(t,o,e,n,s,a,r,h,f,p,v=.024,w,l=.025){const c=Math.hypot(a,r)||1,d=a/c,i=r/c,u=i,b=-d;if(w){const x=Math.max(.014,v-.004);It(o(w),n+d*(x*.5+.002),s+i*(x*.5+.002),u,b,f+l*2,x,h-p*.5-l,h+p*.5+l)}d3(o(t.sign(e)),n+d*v,s+i*v,d,i,h,f,p)}function f3(t,o,e,n,s,a,r){const h=Math.hypot(s,a)||1,f=s/h,p=a/h,v=-p,w=f,l=o(t.base.ironBlack),c=o(t.base.timberDark),d=1.65;for(const i of[-.72,.72]){const u=e+v*i,b=n+w*i;It(l,u+f*.2,b+p*.2,v,w,.055,.06,r-.06,r+.44),It(l,u-f*.22,b-p*.22,v,w,.055,.06,r-.06,r+.44),It(l,u-f*.01,b-p*.01,v,w,.05,.48,r+.41,r+.46),It(l,u+f*.02,b+p*.02,v,w,.045,.42,r+.61,r+.65),It(l,u+f*.2,b+p*.2,v,w,.045,.045,r+.44,r+.63),Vt(l,F0(u-f*.22,r+.42,b-p*.22),F0(u-f*.31,r+.86,b-p*.31),.022,.018,6)}It(l,e,n,v,w,d-.16,.04,r+.38,r+.42);for(const i of[.18,.06,-.06,-.18])It(c,e+f*i,n+p*i,v,w,d,.085,r+.44,r+.475);for(const[i,u]of[[-.24,.56],[-.27,.69],[-.3,.82]])It(c,e+f*i,n+p*i,v,w,d,.045,r+u-.04,r+u+.04)}function vi(t,o,e,n,s,a,r=1.36,h=1.02,f=1.32){const p=o(t.greyBin),v=o(t.base.ironBlack),w=o(t.base.steel),l=gt(e,n),c=-a,d=s,i=.1;for(const x of[-r*.38,r*.38])for(const g of[-h*.36,h*.36]){const M=e+s*x+c*g,z=n+a*x+d*g;It(v,M,z,s,a,.18,.08,l-.01,l+i*2)}const u=l+i*1.8,b=l+f-.14;It(p,e,n,s,a,r,h,u,b,l),It(p,e,n,s,a,r+.08,h+.08,b-.08,b+.02,l);for(const x of[-r*.28,0,r*.28])It(p,e+s*x,n+a*x,s,a,.06,h+.05,u+.08,b-.08,l);It(v,e,n,s,a,r+.04,h+.04,b+.02,b+.12),It(v,e,n,s,a,r-.08,h-.14,b+.12,l+f);for(const x of[-1,1])It(w,e+s*(x*(r*.5+.05)),n+a*(x*(r*.5+.05)),s,a,.08,.08,b-.24,b-.16)}function u3(t,o,e,n,s,a,r,h,f,p,v){const w=o(t.plaster),l=o(t.base.glass),c=o(t.base.timberDark),d=o(t.base.ironGreen),i=p*.5,u=f+v-i,b=10;for(let g=0;g<b;g++){const M=-i+p*g/b,z=-i+p*(g+1)/b,k=(M+z)*.5,m=Math.sqrt(Math.max(0,i*i-k*k)),y=z-M+.004;It(l,e+s*k+r*.02,n+a*k+h*.02,s,a,y,.04,f+.03,u+m);const P=i+.07,I=Math.sqrt(Math.max(0,P*P-k*k));It(w,e+s*k+r*.04,n+a*k+h*.04,s,a,y+.01,.06,u+m,u+I)}It(w,e+r*.06,n+h*.06,s,a,p+.2,.12,f-.07,f+.02);for(const g of[-1,1])It(c,e+s*(g*(i+.02))+r*.03,n+a*(g*(i+.02))+h*.03,s,a,.05,.05,f,u);const x=.065;for(const g of[-.72,-.36,0,.36,.72]){const M=g*i,z=u+Math.sqrt(Math.max(0,i*i-M*M))-.02;Vt(d,F0(e+s*M+r*x,f+.01,n+a*M+h*x),F0(e+s*M+r*x,z,n+a*M+h*x),.012,.012,6)}for(const g of[f+.35,u])Vt(d,F0(e-s*i+r*x,g,n-a*i+h*x),F0(e+s*i+r*x,g,n+a*i+h*x),.012,.012,6)}function Ks(t,o,e,n,s,a,r,h,f,p,v,w=.22){const l=o(t.plaster),c=o(t.base.glass),d=o(t.base.ironBlack),i=o(t.base.timberDark),u=p*.5,b=Math.min(u,v*w),x=f+v-b,g=10;for(let M=0;M<g;M++){const z=-u+p*M/g,k=-u+p*(M+1)/g,m=(z+k)*.5,y=k-z+.004,P=m/u,I=x+b*Math.sqrt(Math.max(0,1-P*P));It(d,e+s*m+r*.018,n+a*m+h*.018,s,a,y,.036,f+.02,I),It(c,e+s*m+r*.032,n+a*m+h*.032,s,a,y,.022,f+.05,I-.03);const T=u+.08,E=m/T,_=x+(b+.08)*Math.sqrt(Math.max(0,1-E*E));It(l,e+s*m+r*.048,n+a*m+h*.048,s,a,y+.012,.08,I,_)}for(const M of[-1,1])It(l,e+s*(M*(u+.045))+r*.042,n+a*(M*(u+.045))+h*.042,s,a,.09,.075,f,x+.02),It(i,e+s*(M*(u-.02))+r*.038,n+a*(M*(u-.02))+h*.038,s,a,.036,.035,f+.03,x);It(i,e+r*.04,n+h*.04,s,a,.036,.035,f+.03,f+v-.04),It(l,e+r*.06,n+h*.06,s,a,p+.2,.12,f-.055,f+.015),It(d,e+r*.04,n+h*.04,s,a,p+.14,.04,f-.075,f-.055)}function p3(t,o){const e=vc.planters.find(l=>l.id==="cervantes-east-north-thuja-planter");if(!e)throw new Error("Cervantes thuja planter is missing from data/cervantes_lane_edges.json");const n=o(t.plaster),s=o(t.base.soil),[a,r]=e.s,h=e.wall*.5,f=e.o[0]-h,p=e.o[1]+h,v=(f+p)*.5,w=(l,c,d,i,u)=>{const b=he(l[0],l[1]),x=he(c[0],c[1]),g=gt(b[0],b[1]),M=gt(x[0],x[1]);fe(d,b,x,i,g-.3,g+u,M-.3,M+u)};w([a,f],[r,f],n,e.wall,e.height),w([a,p],[r,p],n,e.wall,e.height),w([a+h,f-h],[a+h,p+h],n,e.wall,e.height),w([r-h,f-h],[r-h,p+h],n,e.wall,e.height),w([a+h,v],[r-h,v],s,Math.abs(f-p)-e.wall,e.height-.06)}function m3(t,o,e){const n=o(t.base.ironBlack),s=o(t.base.steel),[a,r]=Po.wall.points,h=Uo(Po.wall.top),f=.26,p=Math.max(1,Math.round(Ia/12)),v=(r[0]-a[0])/Ia,w=(r[1]-a[1])/Ia,l=Array.from({length:p+1},(z,k)=>{const m=k/p,y=ct(a[0],r[0],m),P=ct(a[1],r[1],m),I=f*.5;return{u:m*Ia,g:gt(y,P),left:[y+w*I,P-v*I],right:[y-w*I,P+v*I]}}),c=(z,k,m,y,P,I)=>e.quadUV(G0(z[0],k-.3,z[1]),G0(y[0],P-.3,y[1]),G0(y[0],h,y[1]),G0(z[0],h,z[1]),[m,-.3],[I,-.3],[I,h-P],[m,h-k]);for(let z=0;z<p;z++){const k=l[z],m=l[z+1];c(m.left,m.g,m.u,k.left,k.g,k.u),c(k.right,k.g,k.u,m.right,m.g,m.u)}const d=l[0],i=l[p];c(d.left,d.g,0,d.right,d.g,f),c(i.right,i.g,0,i.left,i.g,f),Pe(e,a,r,f+.08,h,h,.09);const u=Math.min(...l.map(z=>z.g))-.3;Je(o(t.plaster),a,r,f,u,h);const b=jo.ax,x=jo.az,g=-jo.cx,M=-jo.cz;for(const z of[-2.5,-3.25,-4,-4.75,-5.5]){const[k,m]=je(z,f*.5),P=gt(k,m)+.16,I=.24;It(e,k+g*.01,m+M*.01,b,x,I+.07,.03,P-.035,P+I+.035),It(n,k+g*.022,m+M*.022,b,x,I,.024,P,P+I);for(const T of[.33,.67])It(s,k+g*.034,m+M*.034,b,x,I-.02,.014,P+I*T-.01,P+I*T+.01)}}function v3(t,o,e){const n=o(t.plaster),s=o(t.base.terracotta),a=Po.gatehouse.ring,[r,h]=js(a),f=gt(r,h),p=un(a),v=f+Po.gatehouse.height;So(e,e,a,p-.3,v,[],f),qs(n,a,p-.3,v,.14);const w=an(Qo(a),!0);for(let l=0;l<w.length;l++){const c=w[l],d=w[(l+1)%w.length],i=d[0]-c[0],u=d[1]-c[1],b=Math.hypot(i,u),x=u/b,g=-i/b;It(s,(c[0]+d[0])*.5+x*.05,(c[1]+d[1])*.5+g*.05,i/b,u/b,b+.16,.16,v-.14,v-.03),Pe(e,c,d,.3,v,v,.1)}for(const l of Lo.windows){const c=a[l.face[0]],d=a[l.face[1]],i=d[0]-c[0],u=d[1]-c[1],b=Math.hypot(i,u),x=i/b,g=u/b;let M=u/b,z=-i/b;const k=ct(c[0],d[0],l.along),m=ct(c[1],d[1],l.along);(k-r)*M+(m-h)*z<0&&(M=-M,z=-z),u3(t,o,k,m,x,g,M,z,f+l.sill,l.width,l.height)}{const l=Lo.plaque,c=a[l.face[0]],d=a[l.face[1]],i=d[0]-c[0],u=d[1]-c[1],b=Math.hypot(i,u),x=i/b,g=u/b;let M=u/b,z=-i/b;const k=ct(c[0],d[0],l.along),m=ct(c[1],d[1],l.along);(k-r)*M+(m-h)*z<0&&(M=-M,z=-z),Es(t.base.ceramicWhite,t.base.ceramicBlue,o,k,m,x,g,M,z,f+l.y,l.width,l.height)}for(const l of Lo.wings){const c=l.from,d=l.to,i=gt(c[0],c[1]),u=gt(d[0],d[1]);fe(e,c,d,l.thickness,i-.3,i+l.heights[0],u-.3,u+l.heights[1],Math.min(i,u)),Pe(e,c,d,l.thickness+.06,i+l.heights[0],u+l.heights[1],.07),Je(n,c,d,l.thickness,i-.3,i+l.heights[0],u-.3,u+l.heights[1])}{const[l,c]=Lo.plinth.at,[d,i]=Lo.plinth.face,u=Math.hypot(d,i)||1,b=d/u,x=i/u,g=-x,M=b,z=gt(l,c),k=Lo.plinth.width,m=Lo.plinth.height,y=Lo.plinth.depth;It(e,l,c,g,M,k,y,z-.3,z+m,z),It(n,l,c,g,M,k-.16,y-.16,z-.3,z+m-.06,z),It(e,l,c,g,M,k+.08,y+.08,z+m,z+m+.06,z),is(t,o,"picasso",l+b*(y*.5),c+x*(y*.5),b,x,z+m-.21,1.14,.24,.02,t.base.ceramicWhite,.012)}{const l=Lo.pillar,[c,d]=[-111.8,-64.1],[i,u]=l.face,b=Math.hypot(i,u)||1,x=i/b,g=u/b,M=-g,z=x,k=gt(c,d)+.22,m=.38,y=1.55;It(n,c,d,M,z,m,m,k-.5,k+y,k),It(n,c,d,M,z,m+.07,m+.07,k+y,k+y+.055,k);const P=c+x*(m*.5),I=d+g*(m*.5);Es(t.base.ironBlack,t.base.ceramicWhite,o,P,I,M,z,x,g,k+y*.68,m*.72,.22,.018),Es(t.base.ceramicWhite,t.disabledBlue,o,P,I,M,z,x,g,k+y*.48,m*.66,.13,.018)}{const l=[[-153,-43],[-138,-52],[-129,-57.1],[-121.6,-61.2],[-119.9,-62.28],[-118.4,-63.2],[-117.1,-64.15],[-115.8,-65.25],[-113.6,-66.3]];for(let E=0;E+1<l.length;E++){const _=l[E],A=l[E+1],G=gt(_[0],_[1]),D=gt(A[0],A[1]),W=G+2.05,q=D+2.05;fe(e,_,A,.26,G-.35,W,D-.35,q,Math.min(G,D)),Pe(e,_,A,.32,W,q,.07),Je(n,_,A,.26,G-.35,W,D-.35,q)}const c=Lo.juanGrisMouth,[d,i]=c.plaque.face,u=-i,b=d,[x,g]=c.plaque.at,M=gt(x,g);is(t,o,"juangris",x+d*.13,g+i*.13,d,i,M+c.plaque.y+.14,c.plaque.width,c.plaque.height,.025,t.base.ceramicWhite,.012);const[z,k]=c.planter.at,m=gt(z,k);It(e,z,k,u,b,c.planter.width,c.planter.depth,m-.25,m+c.planter.height,m),It(o(t.base.soil),z,k,u,b,c.planter.width-.14,c.planter.depth-.14,m+c.planter.height-.04,m+c.planter.height+.02);const[y,P]=c.cctv.at,I=gt(y,P),T=o(t.base.steel);Vt(T,F0(y,I-.2,P),F0(y,I+c.cctv.poleHeight+.6,P),.025,.022,8),It(o(t.base.painted),y+d*.1,P+i*.1,u,b,.14,.16,I+c.cctv.poleHeight+.48,I+c.cctv.poleHeight+.6)}{const l=o(t.base.ironBlack),c=o(t.base.glass),d=[-108.34,-73.47],i=.918,u=-.397,b=-.397,x=-.918,g=-b,M=-x,z=($,at)=>[d[0]+i*$+b*at,d[1]+u*$+x*at],k=z(4,4.4),m=z(30.5,4.4),y=gt(k[0],k[1]),P=gt(m[0],m[1]);fe(e,k,m,.26,y-.7,y+1.25,P-.7,P+1.25,Math.min(y,P)),Pe(e,k,m,.32,y+1.25,P+1.25,.06),Je(n,k,m,.26,y-.7,y+1.25,P-.7,P+1.25);const I=z(17.5,11.05),T=gt(I[0],I[1]),E=24,_=8.5,A=7.4;It(e,I[0],I[1],i,u,E,_,T-1,T+A,T),It(n,I[0],I[1],i,u,E-.32,_-.32,T-1,T+A-.1,T);const G=z(17.5-E*.5,6.8),D=z(17.5+E*.5,6.8),W=z(17.5-E*.5,15.3),q=z(17.5+E*.5,15.3),j=T+A+.42;for(const[$,at]of[[G,D],[D,q],[q,W],[W,G]])fe(e,$,at,.3,T+A-.05,j),Pe(e,$,at,.38,j,j,.07);const L=z(25.2,11.4),R=A+1.35;It(e,L[0],L[1],i,u,7.2,7.6,T+A-.2,T+R,T),It(e,L[0],L[1],i,u,7.46,7.86,T+R,T+R+.08,T);const V=z(22.6,6.8),B=gt(V[0],V[1]);It(l,V[0]+g*.03,V[1]+M*.03,i,u,2.35,.08,B-.05,B+2.55),It(e,V[0]+g*.08,V[1]+M*.08,i,u,2.65,.14,B+2.55,B+2.75),It(l,V[0]+g*.03,V[1]+M*.03,i,u,1.85,.08,B+3.45,B+5.75),It(c,V[0]+g*.05,V[1]+M*.05,i,u,1.68,.04,B+3.5,B+5.68),It(e,V[0]+g*.34,V[1]+M*.34,i,u,2.25,.68,B+3.28,B+3.45);const N=[V[0]-i*1.05+g*.62,V[1]-u*1.05+M*.62],U=[V[0]+i*1.05+g*.62,V[1]+u*1.05+M*.62];Vt(l,F0(N[0],B+4.42,N[1]),F0(U[0],B+4.42,U[1]),.022,.022,6);for(let $=0;$<=6;$++){const at=$/6,ht=ct(N[0],U[0],at),_t=ct(N[1],U[1],at);Vt(l,F0(ht,B+3.45,_t),F0(ht,B+4.42,_t),.012,.012,5)}for(const $ of[10.5,16.5]){const at=z($,6.8);Ks(t,o,at[0],at[1],i,u,g,M,T+4.15,1.25,1.35,.16)}}}function g3(t,o,e){const n=o(t.plaster),s=o(t.binDado),a=o(t.concrete),r=o(t.base.timberGreen),h=o(t.base.ironGreen),f=o(t.base.ironBlack),p=o(t.base.steel),v=o(t.base.lifeRing),w=o(t.base.glass),l=o(t.base.painted),c=He.binYard,d=c.front[0],i=c.front[1],u=c.northEnd[1],b=c.southEnd[1],x=c.roadFace[0],g=c.roadFace[1],M=gt((d[0]+i[0])*.5,(d[1]+i[1])*.5),z=M+2.65,k=c.thickness;So(a,a,[d,i,u,x,g],M-.3,M+.02,[],M);{const[P,I]=je(-11,-1.6),[T,E]=je(-3,-1.6);fe(f,[P,I],[T,E],.12,M-.02,M+.03)}const y=(P,I,T)=>{const E=Math.hypot(I[0]-P[0],I[1]-P[1])||1;return[P[0]+(I[0]-P[0])*T/E,P[1]+(I[1]-P[1])*T/E]};{const P=Math.hypot(i[0]-d[0],i[1]-d[1]),I=(i[0]-d[0])/P,T=(i[1]-d[1])/P,E=T,_=-I,A=c.doorway.at-c.doorway.width*.5,G=c.doorway.at+c.doorway.width*.5,D=M+c.doorway.height,W=y(d,i,A),q=y(d,i,G);fe(e,d,W,k,M-.3,z,M-.3,z,M,e,s),fe(e,q,i,k,M-.3,z,M-.3,z,M,e,s),fe(e,W,q,k,D,z,D,z,M,e,s),Pe(e,d,i,k+.06,z,z,.07),Je(n,d,W,k,M-.3,z),Je(n,q,i,k,M-.3,z),Je(n,W,q,k,D,z);const j=y(d,i,c.doorway.at);It(f,j[0],j[1],I,T,c.doorway.width,.08,M-.05,D);for(const R of[-1,1]){const V=R*(c.doorway.width*.25);It(r,j[0]+I*V+E*.03,j[1]+T*V+_*.03,I,T,c.doorway.width*.48,.05,M+.02,D-.02),It(p,j[0]+I*(R*.08)+E*.065,j[1]+T*(R*.08)+_*.065,I,T,.025,.035,M+.95,M+1.15)}const L=(R,V)=>{const[B,N]=y(d,i,R);return[B+E*(k*.5),N+_*(k*.5),M+V]};{const[R,V,B]=L(5.5,1.93);is(t,o,"rubbish",R,V,E,_,B,.72,.92,.026,t.base.steel,.018)}{const[R,V,B]=L(7.6,1.69);is(t,o,"moto-p",R,V,E,_,B,.54,.54,.022,t.base.ceramicWhite,.008)}{const[R,V,B]=L(8.9,1.28);It(v,R+E*.09,V+_*.09,I,T,.37,.18,B-.38,B+.38),It(w,R+E*.185,V+_*.185,I,T,.16,.02,B+.04,B+.24);const[N,U,$]=L(8.95,2.06);is(t,o,"extintor",N,U,E,_,$,.26,.34,.022,t.base.ceramicWhite,.008)}for(const R of[6.3,7.35,8.4]){const[V,B]=y(d,i,R),N=gt(V,B),U=.76,$=.16,at=V+E*(k*.5),ht=B+_*(k*.5);It(f,at+E*.009,ht+_*.009,I,T,U,.02,N+.005,N+$),It(e,at+E*.02,ht+_*.02,I,T,U+.16,.032,N+$,N+$+.04);for(const _t of[-1,1])It(e,at+I*(_t*(U*.5+.045))+E*.02,ht+T*(_t*(U*.5+.045))+_*.02,I,T,.09,.032,N-.02,N+$+.04)}{const[R,V,B]=L(3.24,1.97);It(l,R+E*.06,V+_*.06,I,T,.3,.12,B-.23,B+.23),It(v,R+E*.115,V+_*.115,I,T,.2,.02,B-.15,B+.15)}{const[R,V]=y(d,i,9.1);It(e,R+E*(k*.5+.25),V+_*(k*.5+.25),I,T,1,.5,M-.25,M+.45,M),It(o(t.base.soil),R+E*(k*.5+.25),V+_*(k*.5+.25),I,T,.86,.36,M+.41,M+.46)}}{const P=Math.min(gt(i[0],i[1]),gt(u[0],u[1]));fe(e,i,u,k,P-.3,z,P-.3,z,M,e,s),Pe(e,i,u,k+.06,z,z,.07),Je(n,i,u,k,P-.3,z)}{const P=gt(d[0],d[1]),I=gt(b[0],b[1]);fe(e,d,b,k,P-.3,z,I-.3,z,M,s,e),Pe(e,d,b,k+.06,z,z,.07),Je(n,d,b,k,P-.3,z,I-.3,z)}{const P=x[0]-u[0],I=x[1]-u[1],T=Math.hypot(P,I),E=P/T,_=I/T,A=-_,G=E,D=[u[0]+A*.16,u[1]+G*.16],W=[x[0]+A*.16,x[1]+G*.16];fe(s,D,W,.06,M-.05,Math.min(z,Uo(Po.wall.top)),M-.05,Math.min(z,Uo(Po.wall.top)),M,s,s);const[q,j]=je(-.75,-.2);Es(t.base.ironBlack,t.base.ceramicWhite,o,q,j,E,_,A,G,M+1.45,.7,.68)}{const P=Math.hypot(g[0]-x[0],g[1]-x[1]),I=(g[0]-x[0])/P,T=(g[1]-x[1])/P,E=T,_=-I,A=Math.min(gt(x[0],x[1]),gt(g[0],g[1])),G=c.streetDoor,D=Math.max(.02,G.at-G.width*.5),W=Math.min(P-.02,G.at+G.width*.5),q=y(x,g,D),j=y(x,g,W),L=A+G.height;D>.05&&(fe(e,x,q,k,A-.3,z,A-.3,z,M,e,s),Je(n,x,q,k,A-.3,z)),P-W>.05&&(fe(e,j,g,k,A-.3,z,A-.3,z,M,e,s),Je(n,j,g,k,A-.3,z)),fe(e,q,j,k,L,z,L,z,M,e,s),Pe(e,x,g,k+.06,z,z,.07),Je(n,q,j,k,L,z);const R=y(x,g,G.at);It(f,R[0],R[1],I,T,G.width,.08,A-.05,L),It(r,R[0]+E*(k*.5+.04),R[1]+_*(k*.5+.04),I,T,G.width+.1,.06,A+.02,L+.02);for(let U=-3;U<=3;U++){const $=U*(G.width/7);It(h,R[0]+I*$+E*(k*.5+.075),R[1]+T*$+_*(k*.5+.075),I,T,.03,.018,A+.04,L)}const V=[x[0]-I*1.65+E*(k*.5+.09),x[1]-T*1.65+_*(k*.5+.09)],B=[g[0]-I*.35+E*(k*.5+.09),g[1]-T*.35+_*(k*.5+.09)];fe(f,V,B,.14,L+.02,L+.14);for(const U of[-.52,.52])It(p,R[0]+I*U+E*(k*.5+.08),R[1]+T*U+_*(k*.5+.08),I,T,.09,.08,L-.04,L+.09);const N=y(x,g,1.9);It(l,N[0]+E*(k*.5+.04),N[1]+_*(k*.5+.04),I,T,.14,.08,A+1.15,A+1.38),It(f,N[0]+E*(k*.5+.07),N[1]+_*(k*.5+.07),I,T,.16,.14,A+2.38,A+2.52)}{const P=d,I=[-41.6,30.35],T=gt(P[0],P[1]),E=gt(I[0],I[1]),_=2.05,A=1.55;fe(e,P,I,.24,T-.3,T+_,E-.3,E+A,Math.min(T,E)),Pe(e,P,I,.3,T+_,E+A,.07),Je(n,P,I,.24,T-.3,T+_,E-.3,E+A);const G=I[0]-P[0],D=I[1]-P[1],W=Math.hypot(G,D),q=G/W,j=D/W,L=-j,R=q,V=o(t.base.pot),B=o(t.base.soil),N=o(t.leaf);N.seed=.65;for(let U=0;U<5;U++){const $=.14+U*.18,at=ct(P[0],I[0],$)+L*.2,ht=ct(P[1],I[1],$)+R*.2,zt=gt(at,ht)+1.05+U%2*.26;It(V,at,ht,q,j,.2,.16,zt-.16,zt-.04),It(V,at,ht,q,j,.26,.2,zt-.04,zt+.06),It(B,at,ht,q,j,.21,.15,zt+.04,zt+.08),It(N,at+L*.02,ht+R*.02,q,j,.24,.18,zt+.07,zt+.24)}}}function w3(t,o,e){const n=o(t.plaster),s=o(t.base.roof),a=o(t.maroonMetal),r=o(t.base.ironBlack),h=o(t.base.ironGreen),f=o(t.greyBin),p=o(t.base.steel),v=o(t.base.timberDark),w=o(t.base.timberBench),l=o(t.base.painted),c=He.recess.points,d=Uo(He.recess.top);for(let i=0;i+1<c.length;i++){const u=c[i],b=c[i+1],x=gt(u[0],u[1]),g=gt(b[0],b[1]);fe(e,u,b,He.recess.thickness,x-.3,d,g-.3,d,Math.min(x,g)),Pe(e,u,b,He.recess.thickness+.06,d,d,.07)}{const i=c[0],u=c[1],b=u[0]-i[0],x=u[1]-i[1],g=Math.hypot(b,x),M=b/g,z=x/g,k=z,m=-M,y=[i[0]+M*.65+k*.34,i[1]+z*.65+m*.34],P=[u[0]-M*.75+k*.34,u[1]-z*.75+m*.34],I=gt(y[0],y[1])+.12,T=gt(P[0],P[1])+.12,E=.44;fe(e,y,P,.42,I-.3,I+E,T-.3,T+E,Math.min(I,T)),Pe(e,y,P,.5,I+E,T+E,.07),Je(n,y,P,.42,I-.3,I+E,T-.3,T+E);for(const _ of[.16,.22]){const A=i[0]+M*.155+k*_,G=i[1]+z*.155+m*_;Vt(l,F0(A,I-.1,G),F0(A,d-.04,G),.02,.02,8)}}{const i=He.buildings[0],u=i.ring,b=Uo(i.top),x=un(u),[g,M]=js(u),z=gt(g,M)+.12;So(n,n,u,x-.3,b,[],z);const k=an(Qo(u),!0),m=k.map(([$,at])=>{const ht=$-g,_t=at-M,zt=Math.hypot(ht,_t)||1;return[$+ht/zt*.18,at+_t/zt*.18]}),y=k.map(([$,at])=>[ct($,g,.32),ct(at,M,.32)]);So(s,s,m,b-.06,b+.05);for(let $=0;$<m.length;$++){const at=($+1)%m.length;s.quad(G0(m[at][0],b+.05,m[at][1]),G0(m[$][0],b+.05,m[$][1]),G0(y[$][0],b+.24,y[$][1]),G0(y[at][0],b+.24,y[at][1]))}s.horizontal(y,b+.24,!0);const P=u[3],I=u[2],T=I[0]-P[0],E=I[1]-P[1],_=Math.hypot(T,E),A=T/_,G=E/_,D=G,W=-A,q=Math.min(gt(P[0],P[1]),gt(I[0],I[1]))+.12,j=($,at,ht,_t)=>{const zt=P[0]+A*$,Ut=P[1]+G*$,Kt=Math.min(q+ht,b-.16);It(r,zt+D*.02,Ut+W*.02,A,G,at+.08,.05,q,Kt+.04,q),It(a,zt+D*.036,Ut+W*.036,A,G,at,.04,q+.02,Kt,q),_t&&It(r,zt+D*.058,Ut+W*.058,A,G,.03,.02,q+.02,Kt),Es(t.base.ironBlack,t.yellowBin,o,zt+A*(at*.26)+D*.055,Ut+G*(at*.26)+W*.055,A,G,D,W,(q+Kt)*.56,.18,.22,.018)};j(1.42,1.78,2.04,!0),j(3.38,.94,1.88,!1);const L=u[0],R=u[1],V=1.15,B=8,N=[.06,.35,.65,.94],U=[];for(const $ of N){const at=[ct(P[0],I[0],$),ct(P[1],I[1],$)],ht=[ct(L[0],R[0],$),ct(L[1],R[1],$)],_t=[];for(let zt=0;zt<=B;zt++){const Ut=zt/B,Kt=b+.1+Math.sin(Ut*Math.PI)*V;_t.push(F0(ct(at[0],ht[0],Ut),Kt,ct(at[1],ht[1],Ut)))}U.push(_t);for(let zt=0;zt<B;zt++)Vt(h,_t[zt],_t[zt+1],.018,.018,6)}for(let $=1;$<B;$++)for(let at=0;at+1<U.length;at++)Vt(h,U[at][$],U[at+1][$],.01,.01,5)}{const[i,u]=He.serviceGate.points,b=Math.min(gt(i[0],i[1]),gt(u[0],u[1]))+.12,x=b+He.serviceGate.height,g=u[0]-i[0],M=u[1]-i[1],z=Math.hypot(g,M),k=g/z,m=M/z,y=m,P=-k,I=(i[0]+u[0])*.5,T=(i[1]+u[1])*.5;It(f,I,T,k,m,z,.08,b-.2,x),It(r,I+y*.045,T+P*.045,k,m,.035,.025,b,x),It(p,I+y*.045,T+P*.045,k,m,z+.06,.03,x-.05,x+.02)}{const i=He.buildings[1],u=i.ring,b=Uo(i.top),x=un(u),[g,M]=js(u),z=gt(g,M)+.12;So(n,n,u,x-.3,b,[],z);const k=an(Qo(u),!0);for(let q=0;q<k.length;q++)Pe(n,k[q],k[(q+1)%k.length],.24,b,b,.06);const m=u[3],y=u[2],P=y[0]-m[0],I=y[1]-m[1],T=Math.hypot(P,I),E=P/T,_=I/T,A=_,G=-E,D=(m[0]+y[0])*.5,W=(m[1]+y[1])*.5;It(r,D+A*.02,W+G*.02,E,_,.86,.04,z+.4,b-.25),It(f,D+A*.036,W+G*.036,E,_,.78,.03,z+.44,b-.29)}{const[i,u]=He.slattedGate.points,b=gt(i[0],i[1]),x=gt(u[0],u[1]),g=He.slattedGate.height,M=u[0]-i[0],z=u[1]-i[1],k=Math.hypot(M,z),m=M/k,y=z/k,P=y,I=-m;fe(v,i,u,.08,b-.3,b+g,x-.3,x+g);const T=4;for(let _=0;_<=T;_++){const A=_/T,G=ct(i[0],u[0],A),D=ct(i[1],u[1],A),W=ct(b,x,A);It(r,G,D,m,y,.09,.14,W-.3,W+g+.04)}const E=15;for(let _=0;_<E;_++){const A=.12+_/E*(g-.2),G=[i[0]+P*.055,i[1]+I*.055],D=[u[0]+P*.055,u[1]+I*.055];fe(w,G,D,.03,b+A,b+A+.09,x+A,x+A+.09)}}}function x3(t,o,e){const n=o(t.plaster),s=o(t.base.roof),a=o(t.base.terracotta),r=o(t.sandstone),h=o(t.concrete),f=o(t.base.ironBlack),p=o(t.base.ironGreen),v=o(t.base.steel),w=o(t.base.glass),l=o(t.base.timberDark),c=o(t.breezeBlock),d=gc.buildings,i=z=>d.find(k=>k.id===z),u=He.hotelWing.ring,b=Uo(He.hotelWing.top),x=un(u);So(e,s,u,x-.35,b,[],x),qs(n,u,x-.35,b,.14);{const z=u[2],k=u[1],m=k[0]-z[0],y=k[1]-z[1],P=Math.hypot(m,y),I=m/P,T=y/P,E=-T,_=I;It(a,(z[0]+k[0])*.5+E*.08,(z[1]+k[1])*.5+_*.08,I,T,P+.2,.24,b-.14,b+.08);{const W=[z[0]+I*6+E*.14,z[1]+T*6+_*.14],q=[z[0]+I*27+E*.14,z[1]+T*27+_*.14],j=gt(W[0],W[1]),L=gt(q[0],q[1]);fe(r,W,q,.26,j-.3,j+.72,L-.3,L+.72,Math.min(j,L)),Pe(h,W,q,.32,j+.72,L+.72,.05)}const A=dr.features.find(W=>W.id==="picasso-stone-plinth");if(A){const[W,q]=A.points,j=gt(W[0],W[1]),L=gt(q[0],q[1]);fe(r,W,q,.24,j-.3,j+A.height,L-.3,L+A.height,Math.min(j,L)),Pe(h,W,q,.3,j+A.height,L+A.height,.05)}{const W=dr.ramp.ring,q=un(W),j=q+dr.ramp.rise,L=W[0],R=W[1],V=W[3],B=4;for(let $=0;$<B;$++){const at=$/B,ht=($+1)/B,_t=ct(q+.16,j,ht),zt=[ct(L[0],R[0],at),ct(L[1],R[1],at)],Ut=[ct(L[0],R[0],ht),ct(L[1],R[1],ht)],Kt=[ct(V[0],W[2][0],ht),ct(V[1],W[2][1],ht)],t0=[ct(V[0],W[2][0],at),ct(V[1],W[2][1],at)];wo(h,[G0(zt[0],_t,zt[1]),G0(t0[0],_t,t0[1]),G0(Kt[0],_t,Kt[1]),G0(Ut[0],_t,Ut[1])],0,q-.25)}const N=F0(L[0],q+.96,L[1]),U=F0(R[0],j+.96,R[1]);Vt(f,N,U,.02,.02,8),Vt(f,F0(L[0],q+.52,L[1]),F0(R[0],j+.52,R[1]),.014,.014,6);for(let $=0;$<=3;$++){const at=$/3,ht=ct(L[0],R[0],at),_t=ct(L[1],R[1],at),zt=ct(q,j,at);Vt(f,F0(ht,zt-.1,_t),F0(ht,zt+.96,_t),.018,.018,6)}}const G=_,D=-E;for(const W of[10,13.8,17.6,21.4,25.2,29,32.8,36.6]){const q=z[0]+I*W,j=z[1]+T*W,L=b-1.06,R=1.65,V=1.1,B=R*.5,N=V*.5;It(e,q+E*.032,j+_*.032,I,T,R+.14,.06,L+N,L+N+.055),It(e,q+E*.032,j+_*.032,I,T,R+.14,.06,L-N-.055,L-N);for(const at of[-1,1])It(e,q+I*(at*(B+.035))+E*.032,j+T*(at*(B+.035))+_*.032,I,T,.07,.06,L-N,L+N);const U=q+E*.024,$=j+_*.024;c.quadUV(G0(U-G*B,L-N,$-D*B),G0(U+G*B,L-N,$+D*B),G0(U+G*B,L+N,$+D*B),G0(U-G*B,L+N,$-D*B),[0,0],[R,0],[R,V],[0,V])}{const j=gt(-18.6,36.2),L=5.25;It(h,-18.6,36.2,I,T,.34,.34,j-.2,j+.18),Vt(p,F0(-18.6,j+.14,36.2),F0(-18.6,j+1.4,36.2),.07,.056,8),Vt(v,F0(-18.6,j+1.38,36.2),F0(-18.6,j+L,36.2),.054,.038,8);const R=F0(-18.6+E*.85,j+L+.24,36.2+_*.85);Vt(v,F0(-18.6,j+L-.06,36.2),R,.024,.018,6),It(f,R.x+E*.14,R.z+_*.14,I,T,.22,.36,R.y-.04,R.y+.06),It(o(t.base.ceramicWhite),R.x+E*.14,R.z+_*.14,I,T,.16,.26,R.y-.06,R.y-.035)}}const g=i("6465301UF1366N_part2");if(g){const z=g.ring,k=un(z),m=Uo(3.15);So(e,e,z,k-.35,m,[],k),qs(n,z,k-.35,m,.14);const y=an(Qo(z),!0),[P,I]=js(y),T=y.map(([A,G])=>{const D=A-P,W=G-I,q=Math.hypot(D,W)||1;return[A+D/q*.34,G+W/q*.34]});So(e,h,T,m-.18,m+.06);const E=z[7],_=z[0];Vt(v,F0(E[0],m+.95,E[1]),F0(_[0],m+.95,_[1]),.02,.02,6);for(let A=0;A<=5;A++){const G=A/5,D=ct(E[0],_[0],G),W=ct(E[1],_[1],G);Vt(v,F0(D,m,W),F0(D,m+.95,W),.016,.016,6)}if(y.length>=4){const A=y[2],G=y[3],D=G[0]-A[0],W=G[1]-A[1],q=Math.hypot(D,W)||1,j=D/q,L=W/q,R=W/q,V=-D/q;{const B=ct(A[0],G[0],.35),N=ct(A[1],G[1],.35),U=gt(B,N),$=1.56,at=2.08;It(f,B+R*.018,N+V*.018,j,L,$+.08,.036,U-.05,U+at+.04),It(v,B+R*.032,N+V*.032,j,L,$,.032,U+.01,U+at-.01);const ht=11;for(let _t=0;_t<ht;_t++){const zt=ct(-$*.46,$*.46,_t/(ht-1));It(_t%2===0?o(t.base.painted):v,B+j*zt+R*.052,N+L*zt+V*.052,j,L,.045,.016,U+.03,U+at-.03)}It(f,B+R*.058,N+V*.058,j,L,.024,.016,U+.02,U+at-.02),It(f,B+j*.08+R*.068,N+L*.08+V*.068,j,L,.035,.03,U+.96,U+1.12)}{const B=ct(A[0],G[0],.78),N=ct(A[1],G[1],.78),U=gt(B,N),$=.72,at=.86,ht=U+.52;It(f,B+R*.018,N+V*.018,j,L,$+.05,.034,ht-.025,ht+at+.025);for(let _t=0;_t<9;_t++){const zt=ct(ht+.05,ht+at-.05,_t/8);It(v,B+R*.038,N+V*.038,j,L,$-.02,.022,zt-.018,zt+.018)}}}{const A=jo.ax,G=jo.az;vi(t,o,-10.1,49.2,A,G,1.38,1.04,1.34),vi(t,o,-9.1,50.6,A,G,1.38,1.04,1.34)}}const M=i("6465301UF1366N_part4");if(M){const z=M.ring,k=un(z),m=Uo(12.8);So(e,h,z,k-.4,m,[],k),qs(n,z,k-.4,m,.16);const y=an(Qo(z),!0);for(let D=0;D<y.length;D++){const W=y[D],q=y[(D+1)%y.length];fe(e,W,q,.32,m-.05,m+.55),Pe(a,W,q,.4,m+.55,m+.55,.08)}const P=(D,W,q,j,L,R)=>{const V=W[0]-D[0],B=W[1]-D[1],N=Math.hypot(V,B),U=V/N,$=B/N,at=[Uo(4.1),Uo(6.95),Uo(9.8)],ht=(N-1.6)/L;for(const Ut of at){const Kt=(D[0]+W[0])*.5+q*(R*.5),t0=(D[1]+W[1])*.5+j*(R*.5);It(e,Kt,t0,U,$,N-.25,R,Ut-.24,Ut),It(h,Kt,t0,U,$,N-.4,R-.08,Ut-.27,Ut-.235);const p0=Ut+.09,At=Ut+1.04,u0=D[0]+U*.3+q*(R-.06),g0=D[1]+$*.3+j*(R-.06),Nt=W[0]-U*.3+q*(R-.06),Gt=W[1]-$*.3+j*(R-.06);Vt(v,F0(u0,At,g0),F0(Nt,At,Gt),.024,.024,6),Vt(v,F0(u0,p0,g0),F0(Nt,p0,Gt),.016,.016,6);const w0=Math.floor((N-.6)/.28);for(let s0=0;s0<=w0;s0++){const Yt=s0/w0,r0=ct(u0,Nt,Yt),Ht=ct(g0,Gt,Yt),O=s0%12===0?.02:.01;Vt(v,F0(r0,Ut,Ht),F0(r0,At,Ht),O,O,4)}for(let s0=0;s0<=L;s0++){const Yt=.8+s0*ht,r0=D[0]+U*Yt+q*(R*.48),Ht=D[1]+$*Yt+j*(R*.48);if(It(e,r0,Ht,U,$,.2,R*.94,Ut,Ut+2.68),It(n,r0,Ht,U,$,.05,R*.75,Ut+.06,Ut+2.55),s0<L){const O=.8+(s0+.5)*ht,ot=D[0]+U*O,st=D[1]+$*O,rt=ht*.74;It(h,ot+q*.018,st+j*.018,U,$,ht-.22,.035,Ut,Ut+2.64),It(f,ot+q*.032,st+j*.032,U,$,rt+.04,.04,Ut+.01,Ut+2.24),It(w,ot+q*.056,st+j*.056,U,$,rt-.04,.025,Ut+.04,Ut+2.19),It(l,ot+q*.072,st+j*.072,U,$,rt+.06,.055,Ut+2.18,Ut+2.25),It(l,ot+q*.072,st+j*.072,U,$,rt+.06,.055,Ut,Ut+.05);for(const kt of[-.5,-.16,.16,.5])It(l,ot+U*(kt*rt)+q*.074,st+$*(kt*rt)+j*.074,U,$,.052,.055,Ut+.04,Ut+2.2)}}}const _t=(D[0]+W[0])*.5+q*(R*.52),zt=(D[1]+W[1])*.5+j*(R*.52);It(e,_t,zt,U,$,N-.15,R+.12,m-.26,m),It(h,_t,zt,U,$,N-.3,R,m-.29,m-.255)},I=[-20.86,10.89],T=[11.55,48.76],E=Math.hypot(T[0]-I[0],T[1]-I[1]);P(I,T,-37.87/E,(T[0]-I[0])/E,11,1.65);const _=[-20,10.16],A=[-9.34,1.2],G=Math.hypot(A[0]-_[0],A[1]-_[1]);P(_,A,(A[1]-_[1])/G,-10.66/G,3,1.35)}}function b3(t,o,e){const n=o(t.plaster),s=o(t.base.terracotta),a=o(t.base.ironBlack),r=o(t.base.steel),h=o(t.base.painted),f=o(t.base.timberDark),p=o(t.base.awning);{const[v,w]=Fn.tower.centre,l=Fn.tower.turn*Math.PI/180,c=Math.cos(l),d=Math.sin(l),i=Uo(Fn.tower.top),u=gt(v,w),b=u-.55,x=2.7*.5,g=2.15*.5,M=(G,D,W)=>[v+G*c-D*d,W,w+G*d+D*c],z=[[-1,-1],[1,-1],[1,1],[-1,1]],k=z.map(([G,D])=>M(G*x,D*x,b)),m=z.map(([G,D])=>M(G*g,D*g,i));for(let G=0;G<4;G++){const D=(G+1)%4;e.quadUV(k[D],k[G],m[G],m[D],[0,b-u],[2.7,b-u],[2.42,i-u],[.28,i-u])}e.quad(m[0],m[3],m[2],m[1]),e.quad(k[0],k[1],k[2],k[3]),It(n,v,w,c,d,1.85,1.85,b,i-.12,u),It(e,v,w,c,d,2.3,2.3,i-.16,i+.06);const y=i-1.56,P=i-.34,I=((y+P)*.5-b)/(i-b),T=ct(x,g,I),E=[{nx:d,nz:-c,tx:c,tz:d},{nx:c,nz:d,tx:-d,tz:c},{nx:-d,nz:c,tx:-c,tz:-d},{nx:-c,nz:-d,tx:d,tz:-c}];for(const G of E)for(const D of[-.36,0,.36]){const W=v+G.nx*(T+.012)+G.tx*D,q=w+G.nz*(T+.012)+G.tz*D;It(a,W+G.nx*.008,q+G.nz*.008,G.tx,G.tz,.13,.036,y,P);for(const j of[-1,1])It(e,W+G.tx*(j*.088)+G.nx*.032,q+G.tz*(j*.088)+G.nz*.032,G.tx,G.tz,.048,.075,y-.04,P+.04);It(e,W+G.nx*.034,q+G.nz*.034,G.tx,G.tz,.224,.078,P,P+.05),It(e,W+G.nx*.034,q+G.nz*.034,G.tx,G.tz,.224,.078,y-.05,y)}const _=i+2.85;It(r,v,w,c,d,.24,.24,i+.04,i+.12),Vt(r,F0(v,i+.06,w),F0(v,_,w),.032,.018,8);const A=(G,D,W,q,j)=>{const L=-W,R=D;Vt(r,F0(v-D*q*.4,G,w-W*q*.4),F0(v+D*q*.6,G,w+W*q*.6),.014,.012,6);for(let V=0;V<j;V++){const B=V/(j-1),N=v+D*ct(-q*.38,q*.56,B),U=w+W*ct(-q*.38,q*.56,B),$=ct(.44,.19,B);Vt(r,F0(N-L*$,G,U-R*$),F0(N+L*$,G,U+R*$),.009,.009,5)}};A(i+1.88,c,d,1.35,6),A(i+2.58,-d,c,1.05,5)}{const v=Ca.ninetyMiles,w=v.ring,l=Uo(v.top),c=un(w);So(e,e,w,c-.55,l,[],c),qs(n,w,c-.55,l,.14);const d=an(Qo(w),!0);for(let G=0;G<d.length;G++){const D=d[G],W=d[(G+1)%d.length];Pe(e,D,W,.28,l,l,.08)}const i=w[0],u=w[1],b=u[0]-i[0],x=u[1]-i[1],g=Math.hypot(b,x),M=b/g,z=x/g,[k,m]=js(w);let y=x/g,P=-b/g;((i[0]+u[0])*.5-k)*y+((i[1]+u[1])*.5-m)*P<0&&(y=-y,P=-P);const I=Ca.sign,T=i[0]+M*I.along,E=i[1]+z*I.along;is(t,o,"90miles",T,E,y,P,l-I.below-I.height*.5,I.width,I.height,.032,t.base.ironBlack,.02);const _=[[-7.33,64.06],[-4.2,68.4],[-.2,72.1],[5.41,78.23]],A=[2.45,2.2,2];for(let G=0;G+1<_.length;G++){const D=_[G],W=_[G+1],q=gt(D[0],D[1]),j=gt(W[0],W[1]),L=A[G];fe(e,D,W,.26,q-.55,q+L,j-.55,j+L,Math.min(q,j)),Pe(e,D,W,.32,q+L,j+L,.07),Je(n,D,W,.26,q-.55,q+L,j-.55,j+L);const R=W[0]-D[0],V=W[1]-D[1],B=Math.hypot(R,V),N=R/B,U=V/B,$=U,at=-N,ht=(D[0]+W[0])*.5,_t=(D[1]+W[1])*.5,zt=(q+j)*.5;if(G===0){It(a,ht+$*.132,_t+at*.132,N,U,1.42,.045,zt-.08,zt+2.1);for(const g0 of[-1,1])It(h,ht+N*(g0*.33)+$*.15,_t+U*(g0*.33)+at*.15,N,U,.62,.036,zt-.02,zt+2.04);It(e,ht+$*.165,_t+at*.165,N,U,1.56,.075,zt+2.1,zt+2.2);const Ut=1.45,Kt=.98,t0=[ht-N*Ut+$*.14,_t-U*Ut+at*.14],p0=[ht+N*Ut+$*.14,_t+U*Ut+at*.14],At=[p0[0]+$*Kt,p0[1]+at*Kt],u0=[t0[0]+$*Kt,t0[1]+at*Kt];wo(p,[G0(t0[0],zt+2.38,t0[1]),G0(p0[0],zt+2.38,p0[1]),G0(At[0],zt+2.04,At[1]),G0(u0[0],zt+2.04,u0[1])],.055),fe(p,u0,At,.035,zt+1.88,zt+2.04),Vt(a,F0(u0[0],zt+2,u0[1]),F0(At[0],zt+2,At[1]),.018,.018,6);for(const[g0,Nt]of[[t0,u0],[p0,At]])Vt(a,F0(g0[0],zt+2.06,g0[1]),F0(Nt[0],zt+2,Nt[1]),.014,.014,6),Vt(a,F0(g0[0],zt+1.72,g0[1]),F0(Nt[0],zt+2,Nt[1]),.012,.012,6)}else G===1&&(It(a,ht+$*.132,_t+at*.132,N,U,1.08,.05,zt-.08,zt+1.92),It(f,ht+$*.15,_t+at*.15,N,U,.98,.04,zt-.02,zt+1.88))}}{const v=Ca.gardenWall,w=v.points;for(let l=0;l+1<w.length;l++){const c=w[l],d=w[l+1],i=gt(c[0],c[1]),u=gt(d[0],d[1]);fe(e,c,d,v.thickness,i-.45,i+v.height,u-.45,u+v.height,Math.min(i,u)),Pe(e,c,d,v.thickness+.06,i+v.height,u+v.height,.07),Je(n,c,d,v.thickness,i-.45,i+v.height,u-.45,u+v.height)}for(const l of[w[0],w[w.length-1]]){const c=gt(l[0],l[1]);It(e,l[0],l[1],1,0,.34,.34,c-.45,c+v.height+.12,c),It(s,l[0],l[1],1,0,.4,.4,c+v.height+.12,c+v.height+.18)}}}function y3(t,o,e){const n=o(t.plaster),s=o(t.base.terracotta),a=o(t.concrete),r=o(t.sandstone),h=o(t.base.ironGreen),f=o(t.base.ironBlack),p=o(t.base.painted);{const w=Fn.eastTerrace,l=w.ring,c=[l[2],l[1],l[0]];for(let q=0;q+1<c.length;q++){const j=c[q],L=c[q+1],R=Math.hypot(L[0]-j[0],L[1]-j[1]),V=Math.max(1,Math.round(R/5));for(let B=0;B<V;B++){const N=[ct(j[0],L[0],B/V),ct(j[1],L[1],B/V)],U=[ct(j[0],L[0],(B+1)/V),ct(j[1],L[1],(B+1)/V)],$=gt(N[0],N[1]),at=gt(U[0],U[1]);fe(e,N,U,w.wallThickness,$-.35,$+w.wallHeight,at-.35,at+w.wallHeight,Math.min($,at)),Pe(s,N,U,w.wallThickness+.08,$+w.wallHeight,at+w.wallHeight,.07),Je(n,N,U,w.wallThickness,$-.35,$+w.wallHeight,at-.35,at+w.wallHeight)}}const d=un(l);So(a,a,l,d-.3,d+.14);const i=gc.buildings.find(q=>q.id==="6465801UF1366N_part3"),u=l[3],b=l[4],g=(gt(u[0],u[1])+gt(b[0],b[1]))*.5+3.6;if(i){const q=un(i.ring);So(e,e,i.ring,q-.35,g,[],q),qs(n,i.ring,q-.35,g,.14)}const M=b[0]-u[0],z=b[1]-u[1],k=Math.hypot(M,z),m=M/k,y=z/k,P=-y,I=m,T=1.8,E=.2,_=[u[0]-m*.2,u[1]-y*.2],A=[b[0]+m*.2,b[1]+y*.2],G=[A[0]+P*T,A[1]+I*T],D=[_[0]+P*T,_[1]+I*T];wo(n,[G0(_[0],g,_[1]),G0(D[0],g,D[1]),G0(G[0],g,G[1]),G0(A[0],g,A[1])],E);const W=g-E;for(let q=.9;q<=k-.5;q+=2.6){const j=[u[0]+m*q-P*.08,u[1]+y*q-I*.08],L=[u[0]+m*q+P*(T-.14),u[1]+y*q+I*(T-.14)];fe(n,j,L,.22,W-.34,W+.02,W-.22,W+.02)}}const v=dn(34.65,-2.78);{const w=$r.points,l=[w[0],w[1],v],c=$r.thickness,d=(i,u,b,x,g,M,z)=>{const k=gt(i[0],i[1])+.12,m=i[0]+x*(c*.5),y=i[1]+g*(c*.5);It(f,m+x*.012,y+g*.012,u,b,M+.08,.03,k-.04,k+z+.04),It(e,m+x*.04,y+g*.04,u,b,M+.22,.075,k+z+.03,k+z+.13);for(const P of[-1,1]){It(e,m+u*(P*(M*.5+.065))+x*.038,y+b*(P*(M*.5+.065))+g*.038,u,b,.09,.07,k-.04,k+z+.06);const I=m+u*(P*M*.25)+x*.025,T=y+b*(P*M*.25)+g*.025;It(p,I,T,u,b,M*.47,.035,k,k+z);for(const[E,_]of[[.14,z*.44],[z*.52,z-.14]])It(f,I+x*.018,T+g*.018,u,b,M*.34,.012,k+E,k+_),It(p,I+x*.022,T+g*.022,u,b,M*.3,.014,k+E+.025,k+_-.025)}It(f,m+x*.044,y+g*.044,u,b,.018,.012,k,k+z)};for(let i=0;i+1<l.length;i++){const u=l[i],b=l[i+1],x=b[0]-u[0],g=b[1]-u[1],M=Math.hypot(x,g),z=x/M,k=g/M,m=k,y=-z,P=Math.max(2,Math.round(M/4.2));for(let I=0;I<P;I++){const T=[ct(u[0],b[0],I/P),ct(u[1],b[1],I/P)],E=[ct(u[0],b[0],(I+1)/P),ct(u[1],b[1],(I+1)/P)],_=gt((T[0]+E[0])*.5,(T[1]+E[1])*.5),A=i===1&&I===P-1?2.38:i===1?2.22:2.12,G=_+A,D=Math.min(gt(T[0],T[1]),gt(E[0],E[1]));fe(e,T,E,c,D-.45,G,D-.45,G,D),Pe(e,T,E,c+.08,G,G,.08),Je(n,T,E,c,D-.45,G);const W=gt(T[0],T[1]);It(e,T[0]+m*.09,T[1]+y*.09,z,k,.38,c+.2,W-.45,G+.1,W),It(e,T[0]+m*.09,T[1]+y*.09,z,k,.44,c+.26,G+.1,G+.16)}if(i===l.length-2){const I=gt(b[0],b[1]),T=2.46;It(e,b[0]+m*.08,b[1]+y*.08,z,k,.46,c+.24,I-.45,I+T,I),It(e,b[0]+m*.08,b[1]+y*.08,z,k,.52,c+.3,I+T,I+T+.08,I);const E=[b[0]-m*4.2,b[1]-y*4.2],_=gt(E[0],E[1]);fe(e,b,E,.28,I-.45,I+2.25,_-.45,_+2.25,Math.min(I,_)),Pe(e,b,E,.34,I+2.25,_+2.25,.07),Je(n,b,E,.28,I-.45,I+2.25,_-.45,_+2.25)}i===1&&(d([ct(u[0],b[0],.72),ct(u[1],b[1],.72)],z,k,m,y,1.62,1.98),d([ct(u[0],b[0],.28),ct(u[1],b[1],.28)],z,k,m,y,1.5,1.88))}}{const w=dn(35.65,-2.92),l=[v,w,[23.2,98.8],[18.5,99.6],[11.5,102]],c=.78,d=1.38;for(let i=0;i+1<l.length;i++){const u=l[i],b=l[i+1],x=gt(u[0],u[1]),g=gt(b[0],b[1]),M=Math.min(x,g);fe(r,u,b,.34,x-.4,x+c,g-.4,g+c,M),Pe(a,u,b,.4,x+c,g+c,.06);const z=Math.hypot(b[0]-u[0],b[1]-u[1]),k=x+c+.06+d,m=g+c+.06+d,y=x+c+.14,P=g+c+.14;Vt(h,F0(u[0],k,u[1]),F0(b[0],m,b[1]),.022,.022,6),Vt(h,F0(u[0],y,u[1]),F0(b[0],P,b[1]),.018,.018,6);const I=Math.max(1,Math.round(z/2.2));for(let E=0;E<=I;E++){const _=E/I,A=ct(u[0],b[0],_),G=ct(u[1],b[1],_),D=ct(x+c+.04,g+c+.04,_),W=ct(k+.04,m+.04,_);It(h,A,G,1,0,.055,.055,D,W)}const T=Math.max(2,Math.floor(z/.15));for(let E=1;E<T;E++){const _=E/T,A=ct(u[0],b[0],_),G=ct(u[1],b[1],_),D=ct(y,P,_),W=ct(k,m,_);Vt(h,F0(A,D,G),F0(A,W,G),.01,.01,4)}}}}function M3(t,o,e){const n=o(t.plaster),s=o(t.base.roof),a=o(t.base.terracotta),r=o(t.concrete),h=o(t.greyBin),f=o(t.base.glass),p=o(t.base.timberDark),v=o(t.base.timber),w=o(t.azulejo),l=o(t.base.ironBlack),c=o(t.base.ironGreen),d=o(t.base.steel),i=o(t.base.lawn),u=gc.buildings;for(const b of u){if(!b.floors||b.floors<=0||!b.ring||b.ring.length<3||r3.has(b.id)||c3.has(b.id))continue;const x=Qo(b.ring);if(x.length<3||Math.abs(zo(x))<1)continue;const[g,M,z,k]=zc(x),[m,y]=js(x),P=m>=-118&&z>=-118,I=m>=-136&&y<=-25;if(!P&&!I||g>44||k<-85||M>106)continue;const T=un(x),E=gt(m,y),_=b.floors>=5,A=b.id==="6364501UF1366S_part5",G=b.id==="6365201UF1366N_part2",D=b.id==="6265501UF1366N_part4",W=b.id==="6265501UF1366N_part5",q=_?Ue(b.floors,5,11)*3.05:D?3.45:b.floors===1?3.25:6.15,j=E+q,L=A||D||W,R=D||W||A||G||_,V=R?e:n;if(So(V,_?r:L?V:s,x,T-.45,j,b.holes??[],T),R&&qs(n,x,T-.45,j,.14),_){const B=an(x,!0);for(let N=0;N<B.length;N++){const U=B[N],$=B[(N+1)%B.length];fe(e,U,$,.34,j-.05,j+.7),Pe(e,U,$,.4,j+.7,j+.7,.07);const at=$[0]-U[0],ht=$[1]-U[1],_t=Math.hypot(at,ht);if(_t<4.5)continue;const zt=at/_t,Ut=ht/_t,Kt=ht/_t,t0=-at/_t,p0=Math.min(b.floors,10),At=1.25,u0=Math.max(2,Math.floor((_t-1.2)/3.8)),g0=(_t-1.2)/u0;for(let Nt=1;Nt<p0;Nt++){const Gt=E+Nt*3.05;It(e,(U[0]+$[0])*.5+Kt*(At*.5),(U[1]+$[1])*.5+t0*(At*.5),zt,Ut,_t-.5,At,Gt-.2,Gt+.04),It(r,(U[0]+$[0])*.5+Kt*(At*.5),(U[1]+$[1])*.5+t0*(At*.5),zt,Ut,_t-.65,At-.08,Gt-.23,Gt-.195);const w0=U[0]+zt*.45+Kt*(At-.06),s0=U[1]+Ut*.45+t0*(At-.06),Yt=$[0]-zt*.45+Kt*(At-.06),r0=$[1]-Ut*.45+t0*(At-.06);Vt(d,F0(w0,Gt+1.04,s0),F0(Yt,Gt+1.04,r0),.022,.022,5),Vt(d,F0(w0,Gt+.12,s0),F0(Yt,Gt+.12,r0),.015,.015,5);const Ht=Math.max(4,Math.floor((_t-.9)/.55));for(let O=0;O<=Ht;O++){const ot=O/Ht,st=ct(w0,Yt,ot),rt=ct(s0,r0,ot);Vt(d,F0(st,Gt+.04,rt),F0(st,Gt+1.04,rt),.011,.011,4)}for(let O=0;O<=u0;O++){const ot=.6+O*g0;if(It(e,U[0]+zt*ot+Kt*(At*.48),U[1]+Ut*ot+t0*(At*.48),zt,Ut,.18,At*.92,Gt+.04,Gt+2.86),O<u0){const st=.6+(O+.5)*g0,rt=U[0]+zt*st,kt=U[1]+Ut*st,nt=g0*.72;It(r,rt+Kt*.016,kt+t0*.016,zt,Ut,g0-.2,.032,Gt+.04,Gt+2.8),It(l,rt+Kt*.03,kt+t0*.03,zt,Ut,nt,.036,Gt+.06,Gt+2.26),It(f,rt+Kt*.052,kt+t0*.052,zt,Ut,nt-.08,.024,Gt+.1,Gt+2.22),It(p,rt+Kt*.066,kt+t0*.066,zt,Ut,nt+.04,.045,Gt+2.2,Gt+2.27);for(const xt of[-.5,0,.5])It(p,rt+zt*(xt*nt)+Kt*.066,kt+Ut*(xt*nt)+t0*.066,zt,Ut,.05,.045,Gt+.08,Gt+2.22)}}}}}else{const B=an(x,!0);if(L)for(let N=0;N<B.length;N++){const U=B[N],$=B[(N+1)%B.length];fe(e,U,$,.28,j-.05,j+.34),Pe(e,U,$,.34,j+.34,j+.34,.07)}else h3(s,a,x,j,b.holes??[]);for(let N=0;N<B.length;N++){if(A&&(N===4||N===8||N===19)||G&&(N===0||N===6)||D||W)continue;const U=B[N],$=B[(N+1)%B.length],at=$[0]-U[0],ht=$[1]-U[1],_t=Math.hypot(at,ht);if(_t<3.6)continue;const zt=(U[0]+$[0])*.5,Ut=(U[1]+$[1])*.5;if(zt<-122||zt>34||Ut<-75||Ut>92)continue;const Kt=at/_t,t0=ht/_t,p0=ht/_t,At=-at/_t,u0=gt(zt,Ut),g0=Math.min(3,Math.max(1,Math.floor((_t-1.2)/3.4)));for(let Nt=0;Nt<g0;Nt++){const Gt=(Nt+.5)/g0,w0=ct(U[0],$[0],Gt),s0=ct(U[1],$[1],Gt),Yt=gt(w0,s0);pi(t,o,w0,s0,Kt,t0,p0,At,Yt+1.05,1.05,1.2,!0),b.floors>=2&&pi(t,o,w0,s0,Kt,t0,p0,At,Yt+3.95,1.05,1.2,!0)}_t>5&&N===0&&Es(t.base.timberDark,t.base.ceramicWhite,o,U[0]+Kt*.75,U[1]+t0*.75,Kt,t0,p0,At,u0+1.55,.24,.18,.025)}if(D){const N=B[0],U=B[1],$=U[0]-N[0],at=U[1]-N[1],ht=Math.hypot($,at)||1,_t=$/ht,zt=at/ht,Ut=at/ht,Kt=-$/ht;{const t0=ct(N[0],U[0],.84),p0=ct(N[1],U[1],.84),At=gt(t0,p0),u0=1.02,g0=2.08;It(l,t0+Ut*.02,p0+Kt*.02,_t,zt,u0+.08,.04,At-.05,At+g0+.04),It(v,t0+Ut*.036,p0+Kt*.036,_t,zt,u0,.04,At,At+g0);for(const Nt of[-.46,0,.46])It(p,t0+_t*(Nt*u0)+Ut*.056,p0+zt*(Nt*u0)+Kt*.056,_t,zt,.045,.018,At+.02,At+g0-.02);It(d,t0-_t*.36+Ut*.068,p0-zt*.36+Kt*.068,_t,zt,.03,.035,At+.98,At+1.12),Es(t.base.ironBlack,t.base.ceramicWhite,o,t0-_t*.72,p0-zt*.72,_t,zt,Ut,Kt,At+1.56,.22,.16,.02),It(l,t0-_t*.72+Ut*.08,p0-zt*.72+Kt*.08,_t,zt,.14,.14,At+1.78,At+2.04)}{const t0=ct(N[0],U[0],.48),p0=ct(N[1],U[1],.48);Ks(t,o,t0,p0,_t,zt,Ut,Kt,gt(t0,p0)+1.02,1.56,1.16,.16);const At=ct(N[0],U[0],.16),u0=ct(N[1],U[1],.16);Ks(t,o,At,u0,_t,zt,Ut,Kt,gt(At,u0)+1.04,.9,1.08,.24)}{const t0=ct(N[0],U[0],.52)-Ut*1.4,p0=ct(N[1],U[1],.52)-Kt*1.4,At=2.45;It(e,t0,p0,_t,zt,3.6,3.2,j-.1,j+At,E),It(n,t0,p0,_t,zt,3.3,2.9,j-.1,j+At-.08,E),It(e,t0,p0,_t,zt,3.74,3.34,j+At,j+At+.07,E),Ks(t,o,t0+Ut*1.6,p0+Kt*1.6,_t,zt,Ut,Kt,j+.72,.78,1.02,.32)}if(B.length>=8){const t0=B[7],p0=B[0],At=p0[0]-t0[0],u0=p0[1]-t0[1],g0=Math.hypot(At,u0)||1,Nt=At/g0,Gt=u0/g0,w0=u0/g0,s0=-At/g0,Yt=(t0[0]+p0[0])*.5,r0=(t0[1]+p0[1])*.5;Ks(t,o,Yt,r0,Nt,Gt,w0,s0,gt(Yt,r0)+1.05,1.15,1.12,.22)}}if(W)for(let N=0;N<B.length;N++){const U=B[N],$=B[(N+1)%B.length],at=$[0]-U[0],ht=$[1]-U[1],_t=Math.hypot(at,ht);if(_t<3)continue;const zt=at/_t,Ut=ht/_t,Kt=ht/_t,t0=-at/_t;if(Kt<.25&&t0>-.25)continue;const p0=(U[0]+$[0])*.5,At=(U[1]+$[1])*.5,u0=gt(p0,At);Ks(t,o,p0,At,zt,Ut,Kt,t0,u0+3.85,1.05,1.18,.24)}if(G){const N=As.southGableWall,[U,$]=N.wallStart,[at,ht]=N.wallEnd,_t=at-U,zt=ht-$,Ut=Math.hypot(_t,zt)||1,Kt=_t/Ut,t0=zt/Ut,p0=zt/Ut,At=-_t/Ut,u0=-p0,g0=-At,Nt=o(t.base.painted),Gt=N.window,w0=ct(U,at,Gt.t),s0=ct($,ht,Gt.t),Yt=gt(w0,s0),r0=Gt.width*.5,Ht=Yt+Gt.sillHeight,O=Yt+Gt.springHeight,ot=Gt.archTopHeight-Gt.springHeight,st=10;for(let nt=0;nt<st;nt++){const xt=-r0+Gt.width*nt/st,Lt=-r0+Gt.width*(nt+1)/st,Dt=(xt+Lt)*.5,$t=Lt-xt+.004,jt=Dt/r0,Xt=O+ot*Math.sqrt(Math.max(0,1-jt*jt));It(f,w0+Kt*Dt+p0*.015,s0+t0*Dt+At*.015,Kt,t0,$t,.03,Ht+.01,Xt);const Bt=r0+.07,x0=Dt/Bt,e0=O+(ot+.08)*Math.sqrt(Math.max(0,1-x0*x0));It(e,w0+Kt*Dt+p0*.025,s0+t0*Dt+At*.025,Kt,t0,$t+.012,.05,Xt,e0)}It(e,w0+p0*.045,s0+At*.045,Kt,t0,Gt.width+.14,.09,Ht-.05,Ht+.01);const rt=Gt.grilleDepth,kt=O+.04;for(let nt=0;nt<Gt.verticalBars;nt++){const xt=ct(-r0,r0,nt/(Gt.verticalBars-1)),Lt=w0+Kt*xt+p0*rt,Dt=s0+t0*xt+At*rt;Vt(l,F0(Lt,Ht+.01,Dt),F0(Lt,kt,Dt),.01,.01,6)}for(let nt=0;nt<Gt.horizontalBars;nt++){const xt=ct(Ht+.06,kt-.06,nt/(Gt.horizontalBars-1));Vt(l,F0(w0-Kt*(r0+.015)+p0*rt,xt,s0-t0*(r0+.015)+At*rt),F0(w0+Kt*(r0+.015)+p0*rt,xt,s0+t0*(r0+.015)+At*rt),.011,.011,6)}for(const nt of[-1,1])for(const xt of[Ht+.12,kt-.1]){const Lt=w0+Kt*(nt*r0),Dt=s0+t0*(nt*r0);Vt(l,F0(Lt,xt,Dt),F0(Lt+p0*rt,xt,Dt+At*rt),.009,.009,5)}{const nt=ct(U,at,.91),xt=ct($,ht,.91),Lt=gt(nt,xt),Dt=Lt+.44,$t=Lt+1.04;It(Nt,nt+p0*.011,xt+At*.011,Kt,t0,.44,.022,Dt-.01,$t+.01),It(l,nt+p0*.014,xt+At*.014,Kt,t0,.38,.024,Dt+.025,$t-.025),It(Nt,nt+p0*.018,xt+At*.018,Kt,t0,.35,.028,Dt+.038,$t-.038),It(d,nt-Kt*.12+p0*.033,xt-t0*.12+At*.033,Kt,t0,.03,.01,(Dt+$t)*.5-.028,(Dt+$t)*.5+.028)}{const nt=N.downpipe,xt=ct(U,at,nt.t)+p0*nt.offsetFromWall,Lt=ct($,ht,nt.t)+At*nt.offsetFromWall,Dt=gt(xt,Lt);Vt(Nt,F0(xt,Dt+nt.bottomHeight,Lt),F0(xt,Dt+nt.topHeight,Lt),nt.radius,nt.radius,10),Vt(Nt,F0(xt,Dt+nt.topHeight-.1,Lt),F0(xt,Dt+nt.topHeight+.02,Lt),nt.radius*1.15,nt.radius*1.55,10);for(const $t of[.14,.52,.88]){const jt=Dt+ct(nt.bottomHeight,nt.topHeight,$t);Vt(Nt,F0(xt,jt-.015,Lt),F0(xt,jt+.015,Lt),nt.radius*1.18,nt.radius*1.18,10)}}for(let xt=0;xt<6;xt++){const Lt=[ct(U,at,xt/6)+p0*.015,ct($,ht,xt/6)+At*.015],Dt=[ct(U,at,(xt+1)/6)+p0*.015,ct($,ht,(xt+1)/6)+At*.015],$t=gt(Lt[0],Lt[1]),jt=gt(Dt[0],Dt[1]);fe(h,Lt,Dt,.03,$t-.06,$t+.14,jt-.06,jt+.14,Math.min($t,jt))}{const nt=[U+u0*.14,$+g0*.14],xt=[at+u0*.14,ht+g0*.14];Pe(e,nt,xt,.34,j+.06,j+.06,.14);const Lt=Math.floor((Ut-.6)/.22);for(let Dt=0;Dt<=Lt;Dt++){const $t=.04+.92*(Dt/Math.max(1,Lt)),jt=ct(U,at,$t),Xt=ct($,ht,$t);Vt(a,F0(jt+u0*.24,j+.14,Xt+g0*.24),F0(jt+u0*.95,j+.34,Xt+g0*.95),.085,.08,6)}}{const nt=ct(U,at,.56)+u0*1.15,xt=ct($,ht,.56)+g0*1.15,Lt=j-.05,Dt=j+1.08;It(e,nt,xt,Kt,t0,1.18,.64,Lt,Dt,E),It(n,nt,xt,Kt,t0,.9,.36,Lt,Dt-.08,E),It(e,nt,xt,Kt,t0,1.24,.7,Dt-.08,Dt+.04,E);const $t=Dt+.04,jt=$t+.36,Xt=.44,Bt=.52;It(l,nt,xt,Kt,t0,Xt*.62,Bt*.78,$t,$t+.22);const x0=6;for(let e0=0;e0<x0;e0++){const Zt=e0/x0,l0=(e0+1)/x0,I0=(Zt+l0)*.5,z0=Xt*(1-I0*.85),X0=ct($t,jt,Zt),N0=ct($t,jt,l0)+.015;for(const o0 of[-1,1]){const S0=o0*(z0*.5);It(a,nt+Kt*S0,xt+t0*S0,Kt,t0,.075,Bt,X0,N0)}}Vt(a,F0(nt-u0*(Bt*.52),jt+.02,xt-g0*(Bt*.52)),F0(nt+u0*(Bt*.52),jt+.02,xt+g0*(Bt*.52)),.055,.055,6)}{const nt=he(136.15,-1.9),xt=he(139.55,-1.9),Lt=he(136.15,-4.1),Dt=he(139.55,-4.1),$t=.44,jt=gt(nt[0],nt[1]),Xt=gt(xt[0],xt[1]),Bt=gt(Lt[0],Lt[1]);fe(e,nt,xt,.28,jt-.35,jt+$t,Xt-.35,Xt+$t,Math.min(jt,Xt)),Pe(e,nt,xt,.34,jt+$t,Xt+$t,.055),Je(n,nt,xt,.28,jt-.35,jt+$t,Xt-.35,Xt+$t),fe(e,nt,Lt,.28,jt-.35,jt+$t,Bt-.35,Bt+$t,Math.min(jt,Bt)),Pe(e,nt,Lt,.34,jt+$t,Bt+$t,.055),Je(n,nt,Lt,.28,jt-.35,jt+$t,Bt-.35,Bt+$t);const x0=Math.min(jt,Xt,Bt)+$t-.04;So(i,i,[nt,xt,Dt,Lt],x0-.35,x0);const[e0,Zt]=As.junctionLantern.at,l0=gt(e0,Zt);It(e,e0,Zt,Kt,t0,.54,.54,l0-.3,l0+$t+.02,l0),It(c,e0,Zt,Kt,t0,.28,.28,l0+$t+.01,l0+$t+.06);for(const I0 of[-.1,.1])for(const z0 of[-.1,.1]){const X0=e0+Kt*I0-t0*z0,N0=Zt+t0*I0+Kt*z0;Vt(d,F0(X0,l0+$t+.05,N0),F0(X0,l0+$t+.085,N0),.013,.013,6)}}}}}{const b=[-62.95,53.61],x=[-49.77,45.71],g=x[0]-b[0],M=x[1]-b[1],z=Math.hypot(g,M),k=g/z,m=M/z,y=m,P=-k,I=ct(b[0],x[0],.72),T=ct(b[1],x[1],.72),E=gt(I,T),_=2.6,A=.55,G=E+2.05,D=.98;for(const At of[-1,1]){const u0=I+k*(At*(D+.24))+y*(A*.5),g0=T+m*(At*(D+.24))+P*(A*.5);It(e,u0,g0,k,m,.48,A,E-.3,E+3.2,E)}const W=10;for(let At=0;At<W;At++){const u0=ct(-D,D,At/W),g0=ct(-D,D,(At+1)/W),Nt=(u0+g0)*.5,Gt=G+Math.sqrt(Math.max(0,D*D-Nt*Nt));It(e,I+k*Nt+y*(A*.5),T+m*Nt+P*(A*.5),k,m,g0-u0+.02,A,Gt,E+3.2,E)}It(e,I+y*(A*.52),T+P*(A*.52),k,m,_+.14,A+.1,E+3.18,E+3.3,E),It(f,I+y*.06,T+P*.06,k,m,1.72,.05,E+.04,E+2.38),It(p,I+y*.09,T+P*.09,k,m,.07,.06,E+.04,E+2.38),It(p,I+y*.09,T+P*.09,k,m,1.8,.06,E+2.36,E+2.44);for(const At of[-1,1])It(p,I+k*(At*.88)+y*.09,T+m*(At*.88)+P*.09,k,m,.07,.06,E+.04,E+2.38);const q=ct(b[0],x[0],.48),j=ct(b[1],x[1],.48),L=gt(q,j);is(t,o,"oficinas-board",q,j,y,P,L+2.15,1.35,.92,.032,t.base.timberDark,.035);for(const[At,u0,g0,Nt]of[[.34,1.35,.05,2.22],[.18,1.15,.95,2.15]]){const Gt=ct(b[0],x[0],At),w0=ct(b[1],x[1],At),s0=gt(Gt,w0);It(f,Gt+y*.03,w0+P*.03,k,m,u0-.14,.04,s0+g0+.06,s0+Nt-.06),It(p,Gt+y*.05,w0+P*.05,k,m,u0,.06,s0+Nt-.08,s0+Nt),It(p,Gt+y*.05,w0+P*.05,k,m,u0,.06,s0+g0,s0+g0+.08);for(const Yt of[-1,1])It(p,Gt+k*(Yt*(u0*.5-.04))+y*.05,w0+m*(Yt*(u0*.5-.04))+P*.05,k,m,.08,.06,s0+g0,s0+Nt);It(e,Gt+y*.16,w0+P*.16,k,m,u0+.36,.26,s0+Nt+.04,s0+Nt+.16,s0)}const R=[-49.37,46.04],V=[-45.29,43.53],B=V[0]-R[0],N=V[1]-R[1],U=Math.hypot(B,N),$=B/U,at=N/U,ht=at,_t=-$,zt=ct(R[0],V[0],.5),Ut=ct(R[1],V[1],.5),Kt=gt(zt,Ut);It(f,zt+ht*.04,Ut+_t*.04,$,at,1.45,.05,Kt+.05,Kt+2.25),It(p,zt+ht*.06,Ut+_t*.06,$,at,1.55,.06,Kt+2.22,Kt+2.3),It(p,zt+ht*.06,Ut+_t*.06,$,at,.07,.06,Kt+.05,Kt+2.25),is(t,o,"comunidad",zt,Ut,ht,_t,Kt+2.86,2.45,.56,.03,t.base.timberDark,.02);const t0=-47.6,p0=35.8;f3(t,o,t0,p0,-.45,-.89,gt(t0,p0)+.04)}{const b=Tn.frame.origin,x=Tn.frame.toward,g=ae(b,[x[0]-b[0],x[1]-b[1]]),M=(_,A)=>pt(g,_,-A),z=g.ax,k=g.az,m=.62,y=1.05,P=Tn.wall.thickness,I=Tn.wall.pierWidth,T=(_,A)=>{const[G,D]=M(_,A),W=gt(G,D);It(n,G,D,z,k,I,I,W-.28,W+y,W),It(n,G,D,z,k,I+.06,I+.06,W+y,W+y+.05)},E=(_,A,G,D,W,q)=>{const j=M(_,A),L=M(G,D);if(Math.hypot(L[0]-j[0],L[1]-j[1])<.15)return;const R=gt(j[0],j[1]),V=gt(L[0],L[1]);fe(n,j,L,q,R-.28,R+W,V-.28,V+W,Math.min(R,V)),Pe(n,j,L,q+.05,R+W,V+W,.05)};for(const _ of Tn.patios){const A=_.kind==="verge",G=A?Tn.wall.vergeHeight:m,D=A?Tn.wall.vergeThickness:P,W="gate"in _&&Array.isArray(_.gate)?_.gate:null;if(W){const[q,j]=W;q-_.s0>.35&&E(_.s0,_.oFront,q-I*.4,_.oFront,G,D),_.s1-j>.35&&E(j+I*.4,_.oFront,_.s1,_.oFront,G,D),T(q,_.oFront),T(j,_.oFront);const L=M(q+I*.45,_.oFront),R=M(j-I*.45,_.oFront),V=Math.min(gt(L[0],L[1]),gt(R[0],R[1]));if(Math.hypot(R[0]-L[0],R[1]-L[1])>.3){fe(p,L,R,.045,V+.22,V+.29),fe(p,L,R,.045,V+.78,V+.85);const N=7;for(let U=0;U<N;U++){const $=(U+.5)/N,at=ct(L[0],R[0],$),ht=ct(L[1],R[1],$);It(v,at,ht,z,k,.065,.032,V+.06,V+.96)}}}else E(_.s0,_.oFront,_.s1,_.oFront,G,D);if(A||(T(_.s0,_.oFront),T(_.s1,_.oFront)),_.northWall&&E(_.s0,_.oFront,_.s0,_.oBack,m+.25,P),_.southWall&&E(_.s1,_.oFront,_.s1,_.oBack,m+.25,P),_.bench&&W){const q=W[0]>(_.s0+_.s1)*.5?_.s0+1.35:_.s1-1.35,[j,L]=M(q,_.oFront-.55),R=gt(j,L);It(n,j,L,z,k,1.15,.42,R-.22,R+.46,R),It(w,j,L,z,k,1.18,.44,R+.46,R+.5)}}}}function k3(t,o){const e=o(i3());m3(t,o,e),p3(t,o),v3(t,o,e),g3(t,o,e),w3(t,o,e),x3(t,o,e),b3(t,o,e),y3(t,o,e),M3(t,o,e)}const S2=()=>q0({key:"e1-clay",surface:Bi+`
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
}`});function Bn(t,o,e,n,s){(e[2]-o[2])*(s[0]-o[0])-(e[0]-o[0])*(s[2]-o[2])>=0?t.quad(o,e,n,s):t.quad(o,s,n,e)}function N1(t,o,e,n,s,a,r,h,f){(e[2]-o[2])*(s[0]-o[0])-(e[0]-o[0])*(s[2]-o[2])>=0?t.quadUV(o,e,n,s,a,r,h,f):t.quadUV(o,s,n,e,a,f,h,r)}function Is(t,o,e,n,s,a,r,h,f,p){const v=va(o,e,s);v[0]*p[0]+v[1]*p[1]+v[2]*p[2]>=0?t.quadUV(o,e,n,s,a,r,h,f):t.quadUV(o,s,n,e,a,f,h,r)}function Ae(t,o,e,n){const[s,a,r,h]=o,p=(a[2]-s[2])*(h[0]-s[0])-(a[0]-s[0])*(h[2]-s[2])>=0?[s,a,r,h]:[s,h,r,a],v=Math.min(p[0][1],p[1][1],p[2][1],p[3][1]),w=n!==void 0?Math.min(n,v-.02):void 0;wo(t,p,Math.max(.02,e),w)}function ac(t,o,e,n,s,a,r){const h=(e[2]-o[2])*(n[0]-o[0])-(e[0]-o[0])*(n[2]-o[2]);if(Math.abs(h)<1e-8)return;const[f,p,v,w,l,c]=h>0?[o,e,n,s,a,r]:[o,n,e,s,r,a],d=va(f,p,v),i=t.vertex(f,d,w[0],w[1]),u=t.vertex(p,d,l[0],l[1]),b=t.vertex(v,d,c[0],c[1]);t.tri(i,u,b)}function p1(t,o,e,n){if(t.length<3)return[];const s=[],a=r=>n?r[o]>=e-1e-9:r[o]<=e+1e-9;for(let r=0;r<t.length;r++){const h=t[r],f=t[(r+t.length-1)%t.length],p=a(h),v=a(f);if(p!==v){const w=h[o]-f[o],l=Math.abs(w)>1e-12?(e-f[o])/w:0,c=o===0?1:0,d=[0,0];d[o]=e,d[c]=f[c]+l*(h[c]-f[c]),s.push(d)}p&&s.push(h)}return s}function ao(t,o,e,n,s=[],a=(r,h)=>[r,h]){const r=i=>i.length>1&&i[0][0]===i[i.length-1][0]&&i[0][1]===i[i.length-1][1]?i.slice(0,-1):[...i],h=r(o);if(h.length<3)return;const f=s.map(r).filter(i=>i.length>=3),p=[...h,...f.flat()],v=Cs.triangulateShape(h.map(([i,u])=>new Me(i,u)),f.map(i=>i.map(([u,b])=>new Me(u,b)))),[w,l]=zc(h),c=Math.floor(w/e)*e,d=Math.floor(l/e)*e;for(const[i,u,b]of v){const x=[p[i],p[u],p[b]],g=Math.min(x[0][0],x[1][0],x[2][0]),M=Math.max(x[0][0],x[1][0],x[2][0]),z=Math.min(x[0][1],x[1][1],x[2][1]),k=Math.max(x[0][1],x[1][1],x[2][1]),m=Math.floor((g-c)/e),y=Math.floor((M-c)/e),P=Math.floor((z-d)/e),I=Math.floor((k-d)/e);for(let T=m;T<=y;T++){const E=c+T*e,_=E+e;let A=p1(x,0,E,!0);if(A=p1(A,0,_,!1),!(A.length<3))for(let G=P;G<=I;G++){const D=d+G*e,W=D+e;let q=p1(A,1,D,!0);if(q=p1(q,1,W,!1),q.length<3)continue;const j=[q[0][0],n(q[0][0],q[0][1]),q[0][1]],L=a(q[0][0],q[0][1]);for(let R=1;R+1<q.length;R++){const V=q[R],B=q[R+1],N=[V[0],n(V[0],V[1]),V[1]],U=[B[0],n(B[0],B[1]),B[1]];ac(t,j,N,U,L,a(V[0],V[1]),a(B[0],B[1]))}}}}}function ro(t,o,e,n,s,a,r,h,f,p){const v=Math.max(1,Math.ceil(Math.abs(n-e)/r)),w=Math.max(1,Math.ceil(Math.abs(a-s)/h));for(let l=0;l<v;l++){const c=ct(e,n,l/v),d=ct(e,n,(l+1)/v);for(let i=0;i<w;i++){const u=ct(s,a,i/w),b=ct(s,a,(i+1)/w),[x,g]=pt(o,c,u),[M,z]=pt(o,c,b),[k,m]=pt(o,d,b),[y,P]=pt(o,d,u),I=[x,f(x,g),g],T=[M,f(M,z),z],E=[k,f(k,m),m],_=[y,f(y,P),P],A=p?p(c,u,x,g):[c,u],G=p?p(c,b,M,z):[c,b],D=p?p(d,b,k,m):[d,b],W=p?p(d,u,y,P):[d,u];N1(t,I,T,E,_,A,G,D,W)}}}function Ka(t,o,e=!1){const n=[],s=e?t.length:t.length-1;let a=0;for(let r=0;r<s;r++){const h=t[r],f=t[(r+1)%t.length],p=Math.hypot(f[0]-h[0],f[1]-h[1]);if(p<1e-5)continue;const v=Math.max(1,Math.ceil(p/o));for(let w=0;w<v;w++){const l=w/v;n.push({p:[ct(h[0],f[0],l),ct(h[1],f[1],l)],s:a+p*l})}a+=p}return!e&&t.length>0&&n.push({p:t[t.length-1],s:a}),n}function sr(t,o){const e=t.length,n=[];for(let s=0;s<e;s++){const a=t[o?(s-1+e)%e:Math.max(0,s-1)],r=t[s],h=t[o?(s+1)%e:Math.min(e-1,s+1)];let f=r[0]-a[0],p=r[1]-a[1];const v=Math.hypot(f,p);v>1e-6&&(f/=v,p/=v);let w=h[0]-r[0],l=h[1]-r[1];const c=Math.hypot(w,l);c>1e-6&&(w/=c,l/=c);let d=v>1e-6&&c>1e-6?f+w:c>1e-6?w:f,i=v>1e-6&&c>1e-6?p+l:c>1e-6?l:p;const u=Math.hypot(d,i)||1;d/=u,i/=u;const b=-i,x=d;let g=1;if(v>1e-6&&c>1e-6){const M=-p,z=f,k=b*M+x*z;g=k>.35?Ue(1/k,1,1.4):1.4}n.push({nx:b,nz:x,scale:g})}return n}function gi(t,o,e,n,s,a,r,h=0,f){const p=Ka(o,s,!1);if(p.length<2)return;const v=sr(p.map(c=>c.p),!1),w=[];for(let c=0;c<=a;c++)w.push(ct(-e,n,c/a));const l=p.map((c,d)=>{const i=v[d];return w.map(u=>{const b=c.p[0]+i.nx*u*i.scale,x=c.p[1]+i.nz*u*i.scale;return[b,r(b,x),x]})});for(let c=0;c+1<l.length;c++){const d=p[c].s,i=p[c+1].s;for(let u=0;u<a;u++){const b=w[u],x=w[u+1];N1(t,l[c][u],l[c][u+1],l[c+1][u+1],l[c+1][u],[d,b],[d,x],[i,x],[i,b])}if(h>0){const u=f??t,b=l[c][0],x=l[c+1][0],g=v[c],M=[-g.nx,0,-g.nz];Is(u,[b[0],b[1]-h,b[2]],[x[0],x[1]-h,x[2]],x,b,[d,0],[i,0],[i,h],[d,h],M);const z=l[c][a],k=l[c+1][a],m=[g.nx,0,g.nz];Is(u,[z[0],z[1]-h,z[2]],[k[0],k[1]-h,k[2]],k,z,[d,0],[i,0],[i,h],[d,h],m)}}}function P2(t,o){const e=o.length;if(e<3)return;const n=o.map(({left:s,right:a,base:r,top:h})=>{const f=Math.max(h,r+.04);return[[s[0],r,s[1]],[s[0],f,s[1]],[a[0],f,a[1]],[a[0],r,a[1]]]});for(let s=0;s<e;s++){const a=n[s],r=n[(s+1)%e];for(let h=0;h<4;h++){const f=(h+1)%4;t.quad(a[h],a[f],r[f],r[h])}}}function Ho(t,o,e,n,s,a,r,h=.85){const f=Ka(o,h,r);if(f.length<(r?3:2))return;const p=f.map(c=>c.p),v=sr(p,r),w=e*.5,l=p.map((c,d)=>{const i=v[d],u=i.nx*w*i.scale,b=i.nz*w*i.scale,x=[c[0]-u,c[1]-b],g=[c[0]+u,c[1]+b],M=a(x[0],x[1]),z=a(g[0],g[1]),k=Math.min(M,z)-s,m=Math.max(Math.max(M,z)+n,k+.04);return{left:x,right:g,base:k,top:m}});r?P2(t,l):Rs(t,l)}function wi(t,o,e,n,s,a){for(let r=0;r<a;r++){const h=r/a*Math.PI*2,f=(r+1)/a*Math.PI*2,p=Math.cos(h),v=Math.sin(h),w=Math.cos(f),l=Math.sin(f);for(let c=0;c+1<s.length;c++){const[d,i]=s[c],[u,b]=s[c+1];if(Math.hypot(u-d,b-i)<1e-5)continue;const x=[o+d*p,e+i,n+d*v],g=[o+u*p,e+b,n+u*v],M=[o+u*w,e+b,n+u*l],z=[o+d*w,e+i,n+d*l];if(d<1e-5&&u>1e-5){const k=va(x,M,g),m=t.vertex(x,k,0,i),y=t.vertex(M,k,f*u,b),P=t.vertex(g,k,h*u,b);t.tri(m,y,P)}else if(u<1e-5&&d>1e-5){const k=va(x,g,z),m=t.vertex(x,k,h*d,i),y=t.vertex(g,k,0,b),P=t.vertex(z,k,f*d,i);t.tri(m,y,P)}else t.quadUV(x,g,M,z,[h*d,i],[h*u,b],[f*u,b],[f*d,i])}}}function xi(t,o,e,n,s,a){const r=[0,1,0],h=t.vertex([o,e,n],r,o,n),f=t.vertexCount;for(let p=0;p<a;p++){const v=p/a*Math.PI*2,w=o+Math.cos(v)*s,l=n+Math.sin(v)*s;t.vertex([w,e,l],r,w,l)}for(let p=0;p<a;p++){const v=(p+1)%a;t.tri(h,f+v,f+p)}}function fo(t){const o=Ci.surfaces.find(e=>e.id===t);if(!o)throw new Error("Missing surface in ground_plan_picasso.json: "+t);return o.outline}function Er(t,o){const e=zo(t)<0,n=sr(t,!0),s=e?-1:1;return t.map((a,r)=>[a[0]+n[r].nx*o*s*n[r].scale,a[1]+n[r].nz*o*s*n[r].scale])}function ln(t,o,e,n,s){const a=o.length>1&&o[0][0]===o[o.length-1][0]&&o[0][1]===o[o.length-1][1]?o.slice(0,-1):o;if(a.length<3)return;const r=zo(a)<0,h=Ka(a,e,!0),f=h.length;for(let p=0;p<f;p++){const v=h[p].p,w=h[(p+1)%f].p,l=w[0]-v[0],c=w[1]-v[1],d=Math.hypot(l,c);if(d<1e-5)continue;const i=r?1:-1,u=[-c/d*i,0,l/d*i],b=n(v[0],v[1]),x=n(w[0],w[1]),g=h[p].s,M=p+1<f?h[p+1].s:g+d;Is(t,[v[0],b-s,v[1]],[w[0],x-s,w[1]],[w[0],x,w[1]],[v[0],b,v[1]],[g,0],[M,0],[M,s],[g,s],u)}}function z3(t,o,e){if(We(t,o,e))return 0;let n=1/0;const s=e.length;for(let a=0;a<s;a++){const r=e[a],h=e[(a+1)%s];n=Math.min(n,kc(t,o,r[0],r[1],h[0],h[1]))}return n}function S3(t){const[o,e]=Wn(t,0),n=ds.cx,s=ds.cz;for(let a=0;a+1<as.length;a++){const[r,h]=as[a],[f,p]=as[a+1],v=f-r,w=p-h,l=n*w-s*v;if(Math.abs(l)<1e-9)continue;const c=((r-o)*w-(h-e)*v)/l,d=((r-o)*s-(h-e)*n)/l;if(d>=-1e-4&&d<=1+1e-4)return c}return 8}function P3(t,o,e){const n=S2(),s=Xa.every(([a,r])=>Number.isFinite(a)&&Number.isFinite(r))?Xa:En.centreRowPalms.items.map(a=>a.at);{const a=o(n),r=o(t.base.junctionStone),h=o(t.base.ironBlack),f=o(t.concrete),p=o(t.base.lawn),v=g=>g<=134.58?-.95:g<=135.8?ct(-.95,-2.18,_n(134.58,135.8,g)):g<=140.1?-2.18:ct(-2.18,-2.02,_n(140.1,140.5,g)),w=g=>g<=134?.95:g<=135.8?ct(.95,2.02,_n(134,135.8,g)):g<=140.1?2.02:ct(2.02,1.9,_n(140.1,140.5,g)),l=g=>ct(0,.006,_n(123,124.2,g)),c=(g,M,z=0)=>{const[k,m]=he(g,M);return[k,gt(k,m)+z,m]},d=[],i=(g,M,z)=>{const k=Math.max(1,Math.ceil((M-g)/z));for(let m=0;m<k;m++)d.push(ct(g,M,m/k))};i(123,134,.5),i(134,134.58,.3),i(134.58,135.8,.3),i(135.8,140.1,.45),i(140.1,140.5,.25),d.push(140.5);for(let g=0;g+1<d.length;g++){const M=d[g],z=d[g+1],k=v(M),m=w(M),y=v(z),P=w(z),I=l(M),T=l(z),E=[k,k*.5,0,m*.5,m],_=[y,y*.5,0,P*.5,P];for(let q=0;q<4;q++)Bn(a,c(M,E[q],I),c(M,E[q+1],I),c(z,_[q+1],T),c(z,_[q],T));const A=c(M,k,I),G=c(z,y,T),D=c(M,m,I),W=c(z,P,T);a.quad([G[0],G[1]-.45,G[2]],[A[0],A[1]-.45,A[2]],A,G),a.quad([D[0],D[1]-.45,D[2]],[W[0],W[1]-.45,W[2]],W,D)}{const M=l(140.5),z=c(140.5,v(140.5),M),k=c(140.5,w(140.5),M);a.quad([k[0],k[1]-.45,k[2]],[z[0],z[1]-.45,z[2]],z,k)}const u=[{s0:134.02,s1:134.28,o0:-.95,o1:.95,segs:2},{s0:135.7,s1:136,o0:-2,o1:1.8,segs:4},{s0:134.32,s1:134.58,o0:-11.45,o1:-.75,segs:12}];for(const g of u)for(let M=0;M<g.segs;M++){const z=ct(g.o0,g.o1,M/g.segs),k=ct(g.o0,g.o1,(M+1)/g.segs);Ae(r,[c(g.s0,z,.011),c(g.s0,k,.011),c(g.s1,k,.011),c(g.s1,z,.011)],.04)}const b=[{s:135.25,o:.28,ls:.65,lo:.42,kind:"iron"},{s:135.25,o:-.35,ls:.56,lo:.34,kind:"concrete"},{s:132.4,o:-.15,ls:.38,lo:.38,kind:"iron"}];for(const g of b){const M=g.ls*.5,z=g.lo*.5;Ae(h,[c(g.s-M,g.o-z,.012),c(g.s-M,g.o+z,.012),c(g.s+M,g.o+z,.012),c(g.s+M,g.o-z,.012)],.03);const k=M-.035,m=z-.035,y=g.kind==="concrete"?f:h,P=g.kind==="concrete"?.015:.014;Ae(y,[c(g.s-k,g.o-m,P),c(g.s-k,g.o+m,P),c(g.s+k,g.o+m,P),c(g.s+k,g.o-m,P)],.025)}const x=(g,M,z,k,m,y)=>{for(let P=0;P<m;P++){const I=ct(g,M,P/m),T=ct(g,M,(P+1)/m);for(let E=0;E<y;E++){const _=ct(z,k,E/y),A=ct(z,k,(E+1)/y);Bn(p,c(I,_,.004),c(I,A,.004),c(T,A,.004),c(T,_,.004))}}};x(123,125.95,-4.85,-.95,4,4),x(125.95,134.58,-11.45,-.95,10,10)}{const a=o(n),r=o(t.base.painted),h=o(t.base.junctionStone),f=o(t.base.lawn),p=o(t.plaster);gi(a,as,.95,.95,1,2,(x,g)=>gt(x,g)+.003,.45,p);for(const x of Pl.flights){if(x.id==="picasso-path-cervantes-steps")continue;const g=x.foot,M=x.toward,z=ae(g,[M[0]-g[0],M[1]-g[1]]),k=0,m=x.risers,[y,P]=pt(z,k,0),[I,T]=pt(z,x.end,0),E=gt(y,P),_=gt(I,T),A=Math.max(.05,_-E),G=Math.min(E,_)-.25,D=-.95,W=x.across[1],q=(N,U,$)=>{const[at,ht]=pt(z,N,U);return[at,$,ht]};if(m[0]>k+.02){const N=E+.006;Ae(a,[q(k,D,N),q(k,W,N),q(m[0],W,N),q(m[0],D,N)],.032,N-.032),Ae(r,[q(k,D,N-.032),q(k,W,N-.032),q(m[0],W,N-.032),q(m[0],D,N-.032)],.1,G)}m.forEach((N,U)=>{const $=U+1<m.length?m[U+1]:x.end,[at,ht]=pt(z,$,(D+W)*.5),_t=E+A*(U+1)/m.length+.008,zt=U+1===m.length?_+.008:Math.max(_t,gt(at,ht)+.008),Ut=zt-.032;Ae(r,[q(N,D,Ut),q(N,W,Ut),q($,W,Ut),q($,D,Ut)],.1,G);const Kt=Math.min(N+.085,$);Ae(h,[q(N,D,zt),q(N,W,zt),q(Kt,W,zt),q(Kt,D,zt)],.032,Ut),$>Kt+.005&&Ae(a,[q(Kt,D,zt),q(Kt,W,zt),q($,W,zt),q($,D,zt)],.032,Ut)});const j=W,L=.95,R=8,V=Math.max(.1,x.end-k),B=N=>{const U=Ue((N-k)/V,0,1),[$,at]=pt(z,N,(j+L)*.5),ht=ct(E,_,U);return U<=.001||U>=.999?ht+.006:Math.max(ht,gt($,at))+.008};for(let N=0;N<R;N++){const U=ct(k,x.end,N/R),$=ct(k,x.end,(N+1)/R),at=B(U),ht=B($);Ae(a,[q(U,j,at),q(U,L,at),q($,L,ht),q($,j,ht)],.038),Ae(r,[q(U,j,at-.038),q(U,L,at-.038),q($,L,ht-.038),q($,j,ht-.038)],.1,G)}}const{offset:v,thickness:w,coping:l,below:c}=Ra.wall,d=Ra.lawnBelowPath;for(const[x,g]of Ra.spans){const M=Math.max(2,Math.ceil((g-x)/1)),z=Array.from({length:M+1},(k,m)=>{const y=ct(x,g,m/M),P=S3(y),I=Wn(y,P),T=Wn(y,v),E=Wn(y,v+w),_=Wn(y,Math.max(v+w+.3,P-.95)),A=gt(I[0],I[1])-d,G=gt(T[0],T[1]),D=Math.min(G,A)-c,W=Math.max(A,G+.08)+l;return{outer:T,inner:E,edge:_,lawnY:A,footY:D,wallTopY:W}});Rs(p,z.map(k=>({left:k.outer,right:k.inner,base:k.footY,top:k.wallTopY})));for(let k=0;k+1<z.length;k++){const m=z[k],y=z[k+1],P=[(m.inner[0]+m.edge[0])*.5,(m.inner[1]+m.edge[1])*.5],I=[(y.inner[0]+y.edge[0])*.5,(y.inner[1]+y.edge[1])*.5];Bn(f,[m.inner[0],m.lawnY,m.inner[1]],[P[0],m.lawnY,P[1]],[I[0],y.lawnY,I[1]],[y.inner[0],y.lawnY,y.inner[1]]),Bn(f,[P[0],m.lawnY,P[1]],[m.edge[0],m.lawnY,m.edge[1]],[y.edge[0],y.lawnY,y.edge[1]],[I[0],y.lawnY,I[1]])}for(const k of[z[0],z[z.length-1]]){const m=Ka([k.inner,k.edge],1,!1).map(P=>P.p),y=sr(m,!1);Rs(p,m.map((P,I)=>{const T=y[I].nx*.09,E=y[I].nz*.09,_=Math.min(gt(P[0],P[1]),k.lawnY)-c;return{left:[P[0]-T,P[1]-E],right:[P[0]+T,P[1]+E],base:_,top:Math.max(k.lawnY+l,_+.08)}}))}}const i=fo("picasso-west-lawn-strip");ao(f,i,1.5,(x,g)=>gt(x,g)+.04),Ho(p,i,.12,.06,.45,gt,!0,1);const u=fo("picasso-west-brick-path"),b=o(t.base.terracotta);ao(b,u,1.5,(x,g)=>gt(x,g)+.012),ln(b,u,1.5,(x,g)=>gt(x,g)+.012,.45);{const x=[u[1],u[2],u[3]],g=o(t.concrete),M=o(t.base.pot);Ho(g,x,.18,.018,.22,gt,!1,.8);const z=.09,k=.11,m=.094;for(let y=0;y+1<x.length;y++){const P=x[y],I=x[y+1],T=Math.hypot(I[0]-P[0],I[1]-P[1]);if(T<.05)continue;const E=ae(P,[I[0]-P[0],I[1]-P[1]]),_=Math.max(1,Math.floor(T/k));for(let A=0;A<_;A++){const G=(A+.5)*(T/_)-m*.5,D=G+m,W=(q,j)=>{const[L,R]=pt(E,q,j);return[L,gt(L,R)+.03,R]};Ae(M,[W(G,-z),W(G,z),W(D,z),W(D,-z)],.06)}}}}{const a=o(t.asphalt),r=o(t.asphaltStripe),h=o(t.disabledBlue),f=o(t.concrete),p=o(t.plaster),v=o(t.base.soil),w=o(t.base.lawn),l=o(t.base.terracotta);ao(a,ha,2,(T,E)=>gt(T,E)),ln(a,ha,2,(T,E)=>gt(T,E),.45),ao(a,da,2,(T,E)=>gt(T,E)-.002),ln(a,da,2,(T,E)=>gt(T,E)-.002,.45);const c=(T,E)=>gt(T,E)+.016,d=.11;for(const[T,E]of[[2,74],[79,97.5]]){ro(r,ds,T,E,2.95-d*.5,2.95+d*.5,1.2,.2,c);const _=Math.round((E-T)/2.5);for(let A=0;A<=_;A++){const G=A===_?E:T+A*2.5;ro(r,ds,G-d*.5,G+d*.5,2.95-4.8,2.95,.2,1.2,c)}}const[i,u]=Po.centreRow.points,b=Math.hypot(u[0]-i[0],u[1]-i[1]),x=ae(i,[u[0]-i[0],u[1]-i[1]]),g=s.map(([T,E])=>R0(x,T,E)[0]),M=(T,E)=>g.some(_=>Math.abs(T-_)<E),z=Math.ceil(b/1);for(let T=0;T<z;T++){const E=ct(0,b,T/z),_=ct(0,b,(T+1)/z);M((E+_)*.5,.65)||ro(r,x,E,_,-.06,.06,1,.2,c)}const k=Math.floor(b/2.5);for(let T=0;T<=k;T++){const E=Math.min(b,T*2.5);M(E,.85)||(ro(r,x,E-d*.5,E+d*.5,-4.8,0,.2,1.2,c),ro(r,x,E-d*.5,E+d*.5,0,4.8,.2,1.2,c))}const[m,y]=Po.southRow.points,P=ae(m,[y[0]-m[0],y[1]-m[1]]),I=[0,3.2,6.4,8.9,11.4,14];ro(r,P,0,14,2.2-d*.5,2.2+d*.5,1,.2,c);for(const T of I)ro(r,P,T-d*.5,T+d*.5,-2.5,2.2,.2,1.2,c);for(const[T,E]of[[0,3.2],[3.2,6.4]]){const _=(T+E)*.5,A=-.25,G=.68;ro(h,P,_-G,_+G,A-G,A+G,G,G,c);const D=(L,R)=>gt(L,R)+.02,W=.09;ro(r,P,_-G-W,_+G+W,A-G-W,A-G,G,.1,D),ro(r,P,_-G-W,_+G+W,A+G,A+G+W,G,.1,D),ro(r,P,_-G-W,_-G,A-G,A+G,.1,G,D),ro(r,P,_+G,_+G+W,A-G,A+G,.1,G,D);const q=(L,R)=>{const[V,B]=pt(P,_-L,A+R);return[V,D(V,B),B]},j=(L,R,V,B)=>{Bn(r,q(L,V),q(R,V),q(R,B),q(L,B))};{const N=q(-.1,.34);for(let U=0;U<8;U++){const $=U/8*Math.PI*2,at=(U+1)/8*Math.PI*2,ht=q(-.1+Math.cos($)*.075,.34+Math.sin($)*.075),_t=q(-.1+Math.cos(at)*.075,.34+Math.sin(at)*.075);ac(r,N,ht,_t,[N[0],N[2]],[ht[0],ht[2]],[_t[0],_t[2]])}}j(-.14,-.055,-.04,.23),j(-.08,.16,.07,.145),j(-.14,.21,-.06,.02),Bn(r,q(.14,-.02),q(.22,-.02),q(.34,-.34),q(.26,-.34)),j(.26,.4,-.34,-.265);{const N=115*Math.PI/180,U=348*Math.PI/180,$=12;for(let at=0;at<$;at++){const ht=ct(N,U,at/$),_t=ct(N,U,(at+1)/$),zt=Math.cos(ht),Ut=Math.sin(ht),Kt=Math.cos(_t),t0=Math.sin(_t);Bn(r,q(-.1+zt*.14,-.17+Ut*.14),q(-.1+zt*.22,-.17+Ut*.22),q(-.1+Kt*.22,-.17+t0*.22),q(-.1+Kt*.14,-.17+t0*.14))}}}{const G=V=>-.32*Math.sin(Ue((V-1.5)/7,0,1)*Math.PI),D=V=>{const[B,N]=pt(P,V,1.95),U=gt(B,N)+.008,$=2.38+G(V),at=Math.max($+.92,3.28),[ht,_t]=pt(P,V,$),[zt,Ut]=pt(P,V,at),Kt=Math.max(gt(ht,_t)+.28,gt(zt,Ut)+.16);return{yFoot:U,yTop:Kt}},W=D(2.452),q=D(3.948),j=Math.min(W.yFoot,q.yFoot)-.14,L=(V,B,N,U)=>{const[$,at]=pt(P,V,B);return[$,ct(U.yFoot,U.yTop,N),at]},R=4;for(let V=0;V<R;V++){const B=V/R,N=(V+1)/R,U=ct(1.95,3.25,B),$=ct(1.95,3.25,N);Ae(f,[L(2.452,U,B,W),L(2.452,$,N,W),L(3.948,$,N,q),L(3.948,U,B,q)],.14,j)}}{const[T,E]=He.binYard.front,_=ae(T,[E[0]-T[0],E[1]-T[1]]);ro(r,_,5.2,7.3,-2.35,-2.25,1,.1,c),ro(r,_,7.25,7.35,-2.75,-1.9,.1,.5,c)}{const E=Xi,A=E-.24,[G,D]=q1,W=Array.from({length:36},(R,V)=>{const B=V/36*Math.PI*2,N=Math.cos(B),U=Math.sin(B),$=[G+N*E,D+U*E],at=[G+N*A,D+U*A],ht=gt($[0],$[1]),_t=gt(at[0],at[1]);return{left:$,right:at,base:Math.min(ht,_t)-.12,top:Math.max(ht,_t)+.18}});P2(p,W);const q=3,j=(R,V)=>{const B=V/36*Math.PI*2,N=G+Math.cos(B)*R,U=D+Math.sin(B)*R;return[N,gt(N,U)+.14,U]},L=[G,gt(G,D)+.14,D];for(let R=0;R<36;R++){const V=(R+1)%36,B=(A+.02)/q,N=j(B,R),U=j(B,V);ac(v,L,U,N,[G,D],[U[0],U[2]],[N[0],N[2]]);for(let $=1;$<q;$++){const at=(A+.02)*$/q,ht=(A+.02)*($+1)/q;Bn(v,j(at,R),j(ht,R),j(ht,V),j(at,V))}}}for(const[T,E]of s){const _={ox:T,oz:E,ax:x.ax,az:x.az,cx:x.cx,cz:x.cz},A=.44,G=[pt(_,-A,-A),pt(_,A,-A),pt(_,A,A),pt(_,-A,A)];Ho(p,G,.12,.16,.1,gt,!0,.5);const D=.4,W=gt(T,E)+.13,q=(j,L)=>{const[R,V]=pt(_,j,L);return[R,W,V]};Ae(v,[q(-D,-D),q(-D,D),q(D,D),q(D,-D)],.14)}{const T=fo("picasso-gatehouse-island"),E=fo("picasso-gatehouse-lawn");ao(l,T,1.5,(A,G)=>gt(A,G)+.15),Ho(p,T,.18,.165,.12,gt,!0,.8),ao(w,E,1.2,(A,G)=>gt(A,G)+.195),Ho(p,E,.14,.215,.08,gt,!0,.8);const _=fo("picasso-entry-planter");ao(v,_,1,(A,G)=>gt(A,G)+.22),Ho(p,_,.18,.25,.12,gt,!0,.7)}}{const a=o(t.azulejo),r=o(t.base.terracotta),h=o(t.plaster),f=o(t.base.soil),p=o(t.gravel),v=o(t.base.coping),w=o(t.base.poolTile),[l,c]=Po.southRow.points,d=ae(l,[c[0]-l[0],c[1]-l[1]]),i=[-d.cx,0,-d.cz],u=-1.2,b=2.45,x=3.95,g=13.4,M=G=>{const D=Ue((G-1.5)/7,0,1);return-.32*Math.sin(D*Math.PI)},z=G=>{const D=2.38+M(G),W=D+.44,q=Math.max(W+.48,3.28),[j,L]=pt(d,G,D),[R,V]=pt(d,G,W),[B,N]=pt(d,G,q),U=gt(j,L),$=Math.max(U+.28,gt(B,N)+.16),at=(U+$)*.5;return{c1:D,c2:W,c3:q,x1:j,z1:L,x2:R,z2:V,x3:B,z3:N,y0:U,y1:at,y2:$}},k=[[u,b,8],[x,g,20]];for(const[G,D,W]of k){for(let q=0;q<W;q++){const j=ct(G,D,q/W),L=ct(G,D,(q+1)/W),R=z(j),V=z(L);Is(a,[R.x1,R.y0-.02,R.z1],[V.x1,V.y0-.02,V.z1],[V.x1,V.y1-.025,V.z1],[R.x1,R.y1-.025,R.z1],[j,0],[L,0],[L,.154],[j,.154],i);const[B,N]=pt(d,j,R.c1-.02),[U,$]=pt(d,L,V.c1-.02);Ae(r,[[B,R.y1,N],[R.x2,R.y1,R.z2],[V.x2,V.y1,V.z2],[U,V.y1,$]],.032),Is(a,[R.x2,R.y1,R.z2],[V.x2,V.y1,V.z2],[V.x2,V.y2-.025,V.z2],[R.x2,R.y2-.025,R.z2],[j,0],[L,0],[L,.154],[j,.154],i);const[at,ht]=pt(d,j,R.c2-.02),[_t,zt]=pt(d,L,V.c2-.02);Ae(r,[[at,R.y2,ht],[R.x3,R.y2,R.z3],[V.x3,V.y2,V.z3],[_t,V.y2,zt]],.035)}for(const[q,j]of[[G,G+.06],[D-.06,D]]){const L=z(q),R=z(j),V=Math.min(L.y0,R.y0)-.14,B=(N,U,$)=>{const[at,ht]=pt(d,N,U);return[at,$,ht]};Ae(h,[B(q,L.c1+.004,L.y1-.025),B(q,L.c2+.004,L.y1-.025),B(j,R.c2+.004,R.y1-.025),B(j,R.c1+.004,R.y1-.025)],.12,V),Ae(h,[B(q,L.c2+.004,L.y2-.025),B(q,L.c3,L.y2-.025),B(j,R.c3,R.y2-.025),B(j,R.c2+.004,R.y2-.025)],.14,V)}}const m=Ao.parterre.corners,y=fo("picasso-formal-garden-courtyard"),[P]=R0(d,wn[0][0],wn[0][1]),[I]=R0(d,wn[1][0],wn[1][1]),T=[pt(d,P,3.25),pt(d,I,3.25),y[1],y[0],y[10],y[9],wn[3],wn[4]],E=(G,D)=>{const[W,q]=R0(d,G,D),j=gt(G,D);if(W>=u-.5&&W<=g+.5&&q<5.65){const L=z(Ue(W,u,g)),R=Math.max(.02,L.y2-gt(L.x3,L.z3));return j+ct(R,.02,_n(3.25,5.65,q))}return j+.02};ao(r,T,1.8,E),ln(r,T,1.8,E,.45),ao(r,y,1.8,(G,D)=>gt(G,D)+.02,[m]),ln(r,y,1.8,(G,D)=>gt(G,D)+.02,.45);const _=[[-59.2,32],[-57.5,31.3],[-55.3,32.8],[-53.6,35],[-54.4,36.6],[-56.8,35.5],[-58.8,33.8]];Ho(h,_,.2,.24,.12,gt,!0,.7),ao(f,Er(_,.08),1,(G,D)=>gt(G,D)+.18);const A=[[-51.4,34.4],[-49.5,32.2],[-46.8,30.6],[-45,31.5],[-46.2,33.4],[-48.6,34.8],[-50.8,35.6]];Ho(h,A,.2,.24,.12,gt,!0,.7),ao(f,Er(A,.08),1,(G,D)=>gt(G,D)+.18),Ho(h,m,Ao.parterre.kerb.width,Ao.parterre.kerb.height,.14,gt,!0,.9),ao(p,Er(m,Ao.parterre.kerb.width*.45),1.5,(G,D)=>gt(G,D)+.04);{const{centre:G,outerRadius:D,rimHeight:W,tierHeight:q}=Ao.parterre.fountain,[j,L]=G,R=gt(j,L)+.04,V=D-.2,B=[[D+.04,-.1],[D,W-.06],[D+.05,W-.05],[D+.05,W],[V-.02,W],[V-.02,W-.06],[V,W-.06],[V,.08]];wi(v,j,R,L,B,32),xi(w,j,R+W-.08,L,V-.01,32),wi(v,j,R,L,[[.34,.08],[.32,.24],[.22,.34],[.18,.72],[.28,.8],[.62,.88],[.66,.94],[.58,.95],[.16,.88],[.13,1.16],[.32,1.24],[.34,1.28],[.12,1.25],[.06,q],[0,q]],24),xi(w,j,R+.92,L,.56,24)}}{const a=o(t.asphalt),r=o(t.concrete),h=o(t.laneConcrete),f=o(t.base.junctionStone),p=o(t.base.ironBlack),v=o(t.castIronGrate),w=o(t.base.terracotta),l=[T1[0],...G1];gi(a,l,3.2,3.2,1.5,4,gt,.45),ro(a,jo,0,24,-12,-3,2,2.25,(g,M)=>gt(g,M)-.005,(g,M,z,k)=>[z,k]);const c=fo("picasso-hotel-apron");ao(a,c,2,(g,M)=>gt(g,M)-.004),ln(a,c,2,(g,M)=>gt(g,M)-.004,.45);const d=fo("picasso-beach-road-forecourt");ao(a,d,2,(g,M)=>gt(g,M)-.004),ln(a,d,2,(g,M)=>gt(g,M)-.004,.45);{const g=[[-18,47],[-13.8,57.5],[-8,64.4],[-4.7,68.8],[-.7,72.5],[2,73.2],[3.6,70.6],[-2.5,66.8],[-8,60.5],[-14.5,47.8]],M=(z,k)=>{const[m]=Ha(z,k),[y,P]=je(Ue(m,24,68),7.2);return Math.min(gt(z,k),gt(y,P)+.08)-.007};ao(a,g,1.5,M),ln(a,g,1.5,M,.55)}const i=fo("picasso-service-pavement");ao(r,i,1.2,(g,M)=>gt(g,M)+.12),ln(r,i,1.2,(g,M)=>gt(g,M)+.12,.48);const u=[i[0],i[14],i[13],i[12]];Ho(f,u,.14,.125,.45,gt,!1,.8);{const g=[[24.2,3.6,-1.7,.12],[27.5,3.85,-1.8,.085],[33,3.95,-1.2,.08],[36.3,4,-.5,.08],[42.5,3.85,.8,.08],[46.1,3.8,1.6,.08],[49.05,4.3,2.5,.07]],M=[];for(let m=0;m+1<g.length;m++){const[y,P,I,T]=g[m],[E,_,A,G]=g[m+1],D=Math.max(2,Math.ceil((E-y)/1.4));for(let W=0;W<D;W++){const q=W/D,j=(W+1)/D,L=ct(y,E,q),R=ct(y,E,j),V=ct(P,_,q),B=ct(P,_,j),N=ct(I,A,q),U=ct(I,A,j),$=gt(...je(L,V))+ct(T,G,q),at=gt(...je(R,B))+ct(T,G,j),[ht,_t]=je(L,V),[zt,Ut]=je(R,B),[Kt,t0]=je(L,N),[p0,At]=je(R,U);m===0&&W===0&&M.push([ht,_t]),M.push([zt,Ut]),Ae(r,[[Kt,$,t0],[ht,$,_t],[zt,at,Ut],[p0,at,At]],.52)}}Ho(f,M,.14,.09,.48,gt,!1,.8);const z=[[-7.33,64.06],[-4.2,68.4],[-.2,72.1],[1.36,72.03]],k=[];for(let m=0;m+1<z.length;m++){const y=z[m],P=z[m+1],I=Math.hypot(P[0]-y[0],P[1]-y[1]);if(I<.05)continue;const T=ae(y,[P[0]-y[0],P[1]-y[1]]),E=Math.max(2,Math.ceil(I/1.4));for(let _=0;_<E;_++){const A=ct(0,I,_/E),G=ct(0,I,(_+1)/E),[D,W]=pt(T,A,-.78),[q,j]=pt(T,G,-.78),[L,R]=pt(T,A,.3),[V,B]=pt(T,G,.3),N=gt(D,W)+.06,U=gt(q,j)+.06;_===0&&k.push([D,W]),k.push([q,j]),Ae(r,[[L,N,R],[D,N,W],[q,U,j],[V,U,B]],.52)}}Ho(f,k,.14,.07,.48,gt,!1,.8)}{const g=He.binStoreDetails.street.ramp,M=.13,z=M+g.width,k=4,m=(y,P,I)=>{const[T,E]=je(y,P);return[T,gt(T,E)+I,E]};for(let y=0;y<k;y++){const P=ct(g.to,g.from,y/k),I=ct(g.to,g.from,(y+1)/k),T=ct(.01,g.rise,y/k),E=ct(.01,g.rise,(y+1)/k);Ae(r,[m(P,z,T),m(P,M,T),m(I,M,E),m(I,z,E)],.14)}Ae(r,[m(0,z,g.rise),m(0,M,g.rise),m(1.55,M,g.rise),m(1.55,z,g.rise)],.14)}const b=fo("picasso-beach-lane-concrete");ao(r,b,1.6,(g,M)=>gt(g,M)-.008),ln(r,b,1.6,(g,M)=>gt(g,M)-.008,.45),ro(h,oa,0,ea,-1.7,1.7,1,.85,(g,M)=>gt(g,M)+.004,(g,M)=>[g,-M]);{const g=ea-.55,M=Math.ceil(g/1),z=(k,m,y)=>{const[P,I]=dn(k,m);return[P,gt(P,I)+y,I]};for(let k=0;k<M;k++){const m=ct(0,g,k/M),y=ct(0,g,(k+1)/M);Ae(r,[z(m,-1.65,.12),z(m,-2.95,.12),z(y,-2.95,.12),z(y,-1.65,.12)],.48)}Ho(f,[dn(0,-1.65),dn(g,-1.65)],.14,.125,.45,gt,!1,1)}const x=(g,M,z,k)=>{const m=z*.5,y=k*.5,P=M-m,I=M+m,T=g-y,E=g+y,_=(U,$)=>gt(...dn(U,$)),[A,G,D,W]=[_(T,P),_(T,I),_(E,P),_(E,I)],q=(U,$,at)=>{const[ht,_t]=dn(U,$),zt=($-P)/(I-P);return[ht,ct(ct(A,G,zt),ct(D,W,zt),(U-T)/(E-T))+at,_t]},j=.035,L=Math.max(4,Math.round(z/.5));Ae(p,[q(T,I,.008),q(T,P,.008),q(E,P,.008),q(E,I,.008)],.045),Ae(p,[q(T,I,.015),q(T,P,.015),q(T+j,P,.015),q(T+j,I,.015)],.04),Ae(p,[q(E-j,I,.015),q(E-j,P,.015),q(E,P,.015),q(E,I,.015)],.04),Ae(p,[q(T,P+j,.015),q(T,P,.015),q(E,P,.015),q(E,P+j,.015)],.04),Ae(p,[q(T,I,.015),q(T,I-j,.015),q(E,I-j,.015),q(E,I,.015)],.04);const R=P+j,V=I-j,B=T+j,N=E-j;for(let U=0;U<L;U++){const $=ct(R,V,U/L),at=ct(R,V,(U+1)/L),ht=U/L*z,_t=(U+1)/L*z;N1(v,q(B,$,.016),q(B,at,.016),q(N,at,.016),q(N,$,.016),[ht,0],[_t,0],[_t,.5],[ht,.5])}};x(16,0,3.3,.38);{const[g,M]=Fn.mouth.grate.centre,[z,k]=R0(oa,g,M);x(z,-k,Fn.mouth.grate.length,Fn.mouth.grate.width)}ro(w,oa,34.95,ea,-5.5,6.5,.55,.85,(g,M)=>gt(g,M)-.02,(g,M,z,k)=>[z,k]),ro(w,oa,ea,40,-5.5,6.5,.85,.85,(g,M)=>gt(g,M)+.003,(g,M,z,k)=>[z,k]),ln(w,[dn(34.95,5.5),dn(34.95,-6.5),dn(40,-6.5),dn(40,5.5)],1.5,(g,M)=>gt(g,M)-.02,.45)}{const a=o(e),r=[T1[0],...G1],h=[he(123,0),he(140.5,0)],f=fo("picasso-service-pavement"),p=[ha,da,wn,fo("picasso-formal-garden-courtyard"),f,fo("picasso-hotel-apron"),fo("picasso-beach-road-forecourt"),fo("picasso-beach-lane-concrete"),fo("picasso-west-lawn-strip"),fo("picasso-west-brick-path")],v=(M,z)=>{let k=Math.min(Math.max(0,$o(M,z,r)-3.2),Math.max(0,$o(M,z,as)-1),Math.max(0,$o(M,z,Ya)-3),Math.max(0,$o(M,z,h)-2.2));if(k>0){for(const D of p)if(k=Math.min(k,z3(M,z,D)),k===0)break}const m=_n(-112,-118,M)*_n(-32,-38,z),y=ct(.1,.12,m);let P=k<=4?.35:ct(.35,y,_n(4,8,k)),I=gt(M,z);const[T,E]=Ha(M,z),_=M>=-15&&M<=12&&z>=45&&z<=78,A=T>=20&&T<=78&&E>=-4&&E<=8;if((_||A)&&(P=Math.max(P,.45),A||E<=9.5)){const[D,W]=je(Ue(T,20,74),7.5);I=Math.min(I,gt(D,W))}let G=I-P;return z>=100&&M>=10?G=Math.min(G,-2.65):z>=102.5&&M>=-60&&(G=Math.min(G,-2.05)),G},w=he(123,-6),l=he(123,3),c=Math.max(-75,he(123,0)[0]+18),d=[w,[-118,-35],[-145,-35],[-145,-95],[-115,-95],[-115,po.z0],[po.x1,po.z0],[po.x1,po.z1],[-84,po.z1],[-84,34],l];ao(a,d,2,v,[f]);const i=(M,z,k)=>{const m=Ka(M,z,!1),y=(P,I,T,E,_,A,G,D,W)=>{const q=Math.max(_,G),j=Math.max(A,D),L=Math.min(_,G)-.04,R=Math.min(A,D)-.04,B=_+A>=G+D?W:[-W[0],0,-W[2]];Is(a,[P[0],L,P[1]],[I[0],R,I[1]],[I[0],j,I[1]],[P[0],q,P[1]],[T,L],[E,R],[E,j],[T,q],B)};for(let P=0;P+1<m.length;P++){const I=m[P].p,T=m[P+1].p,E=m[P].s,_=m[P+1].s,A=T[0]-I[0],G=T[1]-I[1],D=Math.hypot(A,G);if(D<1e-5)continue;const W=[-G/D,0,A/D],q=v(I[0],I[1]),j=v(T[0],T[1]),L=k(I[0],I[1]),R=k(T[0],T[1]),V=q-L,B=j-R;if(V*B<-1e-6){const N=-V/(B-V),U=[ct(I[0],T[0],N),ct(I[1],T[1],N)],$=ct(E,_,N),at=ct(q,j,N);y(I,U,E,$,q,at,L,at,W),y(U,T,$,_,at,j,at,R,W)}else y(I,T,E,_,q,j,L,R,W)}};i([[-145,-35],[-118,-35],w],1,()=>0),i([l,[-84,34],[-84,po.z1],[c,po.z1]],1,()=>0);const u=-.27-.014,b=[-6,-5,-4,-3,-2,-1,0,1,2,3],x=b.map(M=>he(123,M)),g=M=>M<=-5?ct(0,u,Ue(M+6,0,1)):M>=2?ct(u,0,Ue(M-2,0,1)):u;for(let M=0;M+1<b.length;M++){const z=b[M],k=b[M+1],m=x[M],y=x[M+1],P=y[0]-m[0],I=y[1]-m[1],T=Math.hypot(P,I);if(T<1e-5)continue;const E=[-I/T,0,P/T],_=v(m[0],m[1]),A=v(y[0],y[1]),G=g(z),D=g(k),W=_-G,q=A-D,j=(L,R,V,B,N,U,$,at)=>{const ht=Math.max(N,$),_t=Math.max(U,at),zt=Math.min(N,$)-.04,Ut=Math.min(U,at)-.04,Kt=N+U>=$+at?E:[-E[0],0,-E[2]];Is(a,[L[0],zt,L[1]],[R[0],Ut,R[1]],[R[0],_t,R[1]],[L[0],ht,L[1]],[V,zt],[B,Ut],[B,_t],[V,ht],Kt)};if(W*q<-1e-6){const L=-W/(q-W),R=[ct(m[0],y[0],L),ct(m[1],y[1],L)],V=ct(z,k,L),B=ct(_,A,L);j(m,R,z,V,_,B,G,B),j(R,y,V,k,B,A,B,D)}else j(m,y,z,k,_,A,G,D)}}{const a=o(t.sea),r=-120,h=220,f=106,p=330,v=-2.6,w=1.2,l=12,c=8;for(let d=0;d<l;d++){const i=ct(r,h,d/l),u=ct(r,h,(d+1)/l);for(let b=0;b<c;b++){const x=ct(f,p,b/c),g=ct(f,p,(b+1)/c),M=ct(v,w,b/c),z=ct(v,w,(b+1)/c);N1(a,[i,M,x],[u,M,x],[u,z,g],[i,z,g],[i,x],[u,x],[u,g],[i,g])}}}}const $e=`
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
`;function I3(t){if(typeof document>"u")return q0({key:`x3-sign-${t}-fallback`,surface:"PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){ PS s = newPS(); s.albedo = vec3(0.85); s.rough = 0.55; return s; }"});const o=document.createElement("canvas"),e=t==="picasso"||t==="juangris"||t==="comunidad"||t==="90miles";o.width=e?512:256,o.height=e?128:256;const n=o.getContext("2d");if(n)if(t==="picasso"||t==="juangris"){n.fillStyle="#f2efe8",n.fillRect(0,0,o.width,o.height),n.strokeStyle="#222938",n.lineWidth=6,n.strokeRect(6,6,o.width-12,o.height-12),n.fillStyle="#172235",n.font="bold 46px Georgia, serif",n.textAlign="center",n.textBaseline="middle";const r=t==="picasso"?"CALLE DE PICASSO":"CALLE DE JUAN GRIS";n.fillText(r,o.width/2,o.height/2+2,o.width-36),n.strokeStyle="rgba(80,80,75,0.22)",n.lineWidth=2;for(let h=64;h<o.width;h+=64)n.beginPath(),n.moveTo(h,8),n.lineTo(h,o.height-8),n.stroke()}else t==="moto-p"?(n.fillStyle="#0e4ea3",n.fillRect(0,0,256,256),n.strokeStyle="#f4f6f9",n.lineWidth=10,n.strokeRect(10,10,236,236),n.fillStyle="#ffffff",n.font="bold 150px Arial, sans-serif",n.textAlign="left",n.textBaseline="middle",n.fillText("P",32,118),n.strokeStyle="#ffffff",n.lineWidth=9,n.beginPath(),n.arc(146,198,22,0,Math.PI*2),n.stroke(),n.beginPath(),n.arc(212,198,22,0,Math.PI*2),n.stroke(),n.beginPath(),n.moveTo(146,198),n.lineTo(170,168),n.lineTo(202,168),n.lineTo(212,198),n.moveTo(192,150),n.lineTo(210,150),n.stroke()):t==="extintor"?(n.fillStyle="#c11818",n.fillRect(0,0,256,256),n.strokeStyle="#f5f5f5",n.lineWidth=8,n.strokeRect(8,8,240,240),n.fillStyle="#ffffff",n.fillRect(102,76,52,98),n.fillRect(114,56,28,22),n.beginPath(),n.moveTo(142,62),n.lineTo(180,48),n.lineTo(184,62),n.lineTo(144,72),n.fill(),n.font="bold 36px Arial, sans-serif",n.textAlign="center",n.textBaseline="middle",n.fillText("EXTINTOR",128,214)):t==="rubbish"?(n.fillStyle="#f4f2ec",n.fillRect(0,0,256,256),n.strokeStyle="#8a8a85",n.lineWidth=8,n.strokeRect(4,4,248,248),n.fillStyle="#1c1f24",n.textAlign="center",n.textBaseline="middle",n.font="bold 34px Arial, sans-serif",n.fillText("RUBBISH",128,56),n.font="bold 30px Arial, sans-serif",n.fillText("COLLECTION",128,96),n.fillStyle="#4a4e54",n.fillRect(36,128,184,3),n.fillStyle="#1c1f24",n.font="bold 32px Arial, sans-serif",n.fillText("DEPOSITO",128,168),n.fillText("BASURA",128,208)):t==="comunidad"?(n.fillStyle="#efeae0",n.fillRect(0,0,512,128),n.fillStyle="#1d2833",n.textAlign="center",n.textBaseline="middle",n.font="bold 34px Georgia, serif",n.fillText("COMUNIDAD VILLACANA",256,46),n.font="bold 30px Georgia, serif",n.fillText("OFICINAS",256,92)):t==="oficinas-board"?(n.fillStyle="#f2efe7",n.fillRect(0,0,256,256),n.strokeStyle="#3a424a",n.lineWidth=8,n.strokeRect(8,8,240,240),n.fillStyle="#22303c",n.textAlign="center",n.font="bold 24px Georgia, serif",n.fillText("OFICINAS",128,62),n.fillText("VILLACANA",128,96),n.fillStyle="#5c6770",n.fillRect(42,120,172,3),n.fillRect(52,146,152,8),n.fillRect(62,172,132,8),n.fillRect(58,198,140,8)):t==="90miles"?(n.fillStyle="#141618",n.fillRect(0,0,512,128),n.strokeStyle="#d8d4ca",n.lineWidth=4,n.strokeRect(6,6,500,116),n.fillStyle="#f4f2ec",n.textAlign="center",n.textBaseline="middle",n.font="italic bold 66px Georgia, serif",n.fillText("90 miles",256,66)):t==="wheelchair"&&(n.fillStyle="#0e4ea3",n.fillRect(0,0,256,256),n.strokeStyle="#f4f6f9",n.lineWidth=10,n.strokeRect(10,10,236,236),n.fillStyle="#ffffff",n.strokeStyle="#ffffff",n.lineWidth=16,n.lineCap="round",n.lineJoin="round",n.beginPath(),n.arc(114,62,16,0,Math.PI*2),n.fill(),n.beginPath(),n.moveTo(114,86),n.lineTo(116,148),n.lineTo(172,148),n.lineTo(192,196),n.moveTo(116,118),n.lineTo(158,118),n.stroke(),n.beginPath(),n.arc(114,166,44,.25*Math.PI,1.38*Math.PI),n.stroke());const s=new Qa(o);s.anisotropy=4,s.needsUpdate=!0;const a=q0({key:`x3-sign-${t}`,uniforms:{uSign:{value:s}},surface:$e+`
uniform sampler2D uSign;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  vec3 texC = texture2D(uSign, clamp(uv, 0.0, 1.0)).rgb;
  s.albedo = pow(max(texC, vec3(0.0)), vec3(2.2));
  s.emissive = x3Bounce(s.albedo, wn, 0.92);
  s.rough = 0.50;
  return s;
}`});return a.name=`x3-sign-${t}`,a}function _3(t){const o=new Map,e=I=>{let T=o.get(I);return T||(T=I3(I),o.set(I,T)),T},n=q0({key:"x3-asphalt",surface:$e+`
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
}`}),s=q0({key:"x3-stripe",surface:$e+`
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
}`}),a=q0({key:"x3-blue-paint",surface:$e+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float grit = vnoise2(wp.xz * 140.0);
  float wear = fbm2(wp.xz * 3.0);
  s.albedo = mix(vec3(0.14, 0.33, 0.56), vec3(0.24, 0.48, 0.74), wear) * (0.88 + 0.20 * grit);
  s.emissive = x3Bounce(s.albedo, wn, 0.64);
  s.rough = 0.82;
  s.height = 0.0011 * grit;
  return s;
}`}),r=q0({key:"x3-concrete",surface:$e+`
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
}`}),h=q0({key:"x3-lane-concrete",surface:$e+`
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
}`}),f=q0({key:"x3-azulejo",surface:$e+`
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
}`}),p=q0({key:"x3-gravel",surface:$e+`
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
}`}),v=q0({key:"x3-bin-dado",surface:$e+`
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
}`}),w=q0({key:"x3-plaster",surface:$e+`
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
}`}),l=q0({key:"x3-sandstone",surface:$e+`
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
}`}),c=q0({key:"x3-red-stripe",surface:$e+`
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
}`}),d=q0({key:"x3-blue-bollard",surface:$e+`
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
}`}),i=q0({key:"x3-car-paint",surface:$e+`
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
}`}),u=q0({key:"x3-car-glass",surface:$e+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = vec3(0.035, 0.05, 0.065);
  s.emissive = x3Bounce(vec3(0.14, 0.18, 0.22), wn, 0.35);
  s.rough = 0.05;
  s.metal = 0.22;
  s.clear = 0.96;
  s.ccRough = 0.03;
  return s;
}`}),b=q0({key:"x3-tyre",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = vec3(0.055, 0.055, 0.06) * (0.85 + 0.25 * vnoise(wp * 45.0));
  s.rough = 0.92;
  return s;
}`}),x=q0({key:"x3-yellow-bin",surface:$e+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float scuff = fbm3(wp * 4.5);
  s.albedo = vec3(0.86, 0.66, 0.05) * (0.86 + 0.20 * scuff);
  s.emissive = x3Bounce(s.albedo, wn, 0.68);
  s.rough = 0.50;
  return s;
}`}),g=q0({key:"x3-green-igloo",surface:$e+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float scuff = fbm3(wp * 4.0);
  s.albedo = vec3(0.08, 0.38, 0.18) * (0.88 + 0.18 * scuff);
  s.emissive = x3Bounce(s.albedo, wn, 0.65);
  s.rough = 0.42;
  s.clear = 0.22;
  return s;
}`}),M=q0({key:"x3-grey-bin",surface:$e+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float scuff = fbm3(wp * 4.5);
  s.albedo = vec3(0.30, 0.32, 0.34) * (0.86 + 0.22 * scuff);
  s.emissive = x3Bounce(s.albedo, wn, 0.68);
  s.rough = 0.58;
  return s;
}`}),z=q0({key:"x3-maroon-metal",surface:$e+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float slat = smoothstep(0.25, 0.75, fract(uv.y * 16.0));
  s.albedo = vec3(0.28, 0.10, 0.08) * (0.78 + 0.28 * slat);
  s.emissive = x3Bounce(s.albedo, wn, 0.68);
  s.metal = 0.32;
  s.rough = 0.52;
  s.height = slat * 0.003;
  return s;
}`}),k=q0({key:"x3-foliage",params:{side:lo},translucency:!0,surface:$e+`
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
}`}),m=q0({key:"x3-sea",surface:`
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
}`}),y=q0({key:"x3-breeze-block",surface:$e+`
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
}`}),P=q0({key:"x3-cast-grate",surface:$e+`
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
}`});return{base:t,asphalt:n,asphaltStripe:s,disabledBlue:a,concrete:r,laneConcrete:h,azulejo:f,gravel:p,binDado:v,plaster:w,sandstone:l,redStripe:c,blueBollard:d,carPaint:i,carGlass:u,tyre:b,yellowBin:x,greenIgloo:g,greyBin:M,maroonMetal:z,leaf:k,sea:m,breezeBlock:y,castIronGrate:P,sign:e}}const wt=(t,o,e)=>new tt(t,o,e);function A3(t,o,e){let n=e[0],s=1/0;for(let a=0;a+1<e.length;a++){const[r,h]=e[a],[f,p]=e[a+1],v=f-r,w=p-h,l=v*v+w*w,c=l>1e-9?Math.max(0,Math.min(1,((t-r)*v+(o-h)*w)/l)):0,d=r+v*c,i=h+w*c,u=(t-d)*(t-d)+(o-i)*(o-i);u<s&&(s=u,n=[d,i])}return n}function qr(t,o){const[e,n]=A3(t,o,as);return gt(e,n)-.03}function Ie(t,o,e,n,s,a,r,h,f,p,v){const w=-s,l=n,c=(d,i,u)=>[o+n*d+w*u,i,e+s*d+l*u];t.quad(c(a,p,f),c(r,p,f),c(r,v,f),c(a,v,f)),t.quad(c(r,p,h),c(a,p,h),c(a,v,h),c(r,v,h)),t.quad(c(r,p,f),c(r,p,h),c(r,v,h),c(r,v,f)),t.quad(c(a,p,h),c(a,p,f),c(a,v,f),c(a,v,h)),t.quad(c(a,v,f),c(r,v,f),c(r,v,h),c(a,v,h)),t.quad(c(a,p,h),c(r,p,h),c(r,p,f),c(a,p,f))}function To(t,o,e){const[n,s,a,r]=o,[h,f,p,v]=e;t.quad(r,a,p,v),t.quad(s,n,h,f),t.quad(a,s,f,p),t.quad(n,r,v,h),t.quad(v,p,f,h),t.quad(n,s,a,r)}function ar(t,o,e,n,s,a,r,h){const f=new tt(-Math.sin(e),0,Math.cos(e)).multiplyScalar(s*.5),p=o.clone().add(new tt(Math.cos(e)*n,a-r,Math.sin(e)*n)),v=o.clone().lerp(p,.48);v.y+=r*.28,t.seed=h,t.quad(ge(o),ge(v.clone().add(f)),ge(p),ge(v.sub(f)))}function Ee(t,o,e,n,s,a,r,h){const f=e.clone().normalize(),p=Math.abs(f.y)>.92?wt(1,0,0):wt(0,1,0),v=f.clone().cross(p).normalize(),w=v.clone().cross(f).normalize(),l=Math.cos(a),c=Math.sin(a),d=v.clone().multiplyScalar(l).addScaledVector(w,c).multiplyScalar(s*.5),i=w.clone().multiplyScalar(l).addScaledVector(v,-c),u=o.clone().addScaledVector(f,n),b=o.clone().addScaledVector(f,n*.48).addScaledVector(i,r);t.seed=h,t.quad(ge(o),ge(b.clone().add(d)),ge(u),ge(b.clone().sub(d)))}function V1(t,o,e,n,s,a,r,h,f,p,v){const w=n.clone().addScaledVector(s,a);Vt(t,n,w,.011,.004,4);for(let l=0;l<f;l++){const c=.25+.75*l/Math.max(1,f-1),d=n.clone().lerp(w,c),i=l*2.39996+e()*.55,u=r*S(e,.78,1.22),b=h*S(e,.8,1.2),x=u*S(e,.22,.65),g=u*S(e,.16,.44);ar(o,d,i,u,b,x,g,S(e,p,v))}}function An(t,o,e,n,s,a,r,h=18,f){const p=f??gt(s,a),v=n()*Math.PI*2,w=S(n,.18,.52),l=11;let c=wt(s,p-.18,a);for(let u=1;u<=l;u++){const b=u/l,x=Math.sin(b*Math.PI*.78)*w,g=wt(s+Math.cos(v)*x,p-.18+(r+.18)*b,a+Math.sin(v)*x),M=ct(.29,.145,(u-1)/l)*(u===1?1.12:1),z=ct(.29,.145,b)*(1+.05*(u%2*2-1));Vt(t,c,g,M,z,7),c=g}const d=c.clone().add(wt(0,.34,0));Vt(t,c.clone().add(wt(0,-.18,0)),d,.21,.16,7);for(let u=0;u<6;u++){const b=u/6*Math.PI*2+n()*.3,x=c.clone().add(wt(Math.cos(b)*.14,-.08,Math.sin(b)*.14)),g=c.clone().add(wt(Math.cos(b)*.44,-.68-n()*.28,Math.sin(b)*.44));Vt(t,x,g,.036,.012,4)}const i=c.clone().add(wt(0,.18,0));for(let u=0;u<h;u++){const b=u<5?0:u<12?1:2,x=u*2.39996+n()*.28,g=Math.cos(x),M=Math.sin(x),z=-M,k=g,m=(b===0?1.85:b===1?2.55:2.35)*S(n,.88,1.14),y=b===0?1.35:b===1?.72:.12,P=b===0?-.15:b===1?-.85:-1.55,I=5;let T=i.clone();for(let E=1;E<=I;E++){const _=E/I,A=Math.sin(_*Math.PI*.85)*y+_*_*P,G=i.clone().add(wt(g*m*_,A,M*m*_));Vt(o,T,G,ct(.028,.008,(E-1)/I),ct(.028,.005,_),4);const D=E===1?1:2;for(let W=0;W<D;W++){const q=(W+.5)/D,j=(E-1+q)/I;if(j<.16)continue;const L=T.clone().lerp(G,q),R=Math.sin(Math.min(1,(j-.12)/.88)*Math.PI),V=(.36+.44*R)*S(n,.88,1.12),B=.055+.03*R,N=S(n,.55,.88);for(const U of[-1,1]){const $=wt(z*U*.76+g*.48,.24-.55*j,k*U*.76+M*.48).normalize(),at=L.clone().addScaledVector($,V*.52);at.y+=.05;const ht=L.clone().addScaledVector($,V);ht.y-=V*.36;const _t=wt(g*B*.5,.02,M*B*.5);e.seed=N,e.quad(ge(L),ge(at.clone().add(_t)),ge(ht),ge(at.clone().sub(_t)))}}T=G}}}function Us(t,o,e,n,s,a,r,h=0){const f=gt(s,a)+h,p=1.05*r,v=wt(s,f-.16-h,a),w=wt(s+S(n,-.06,.06),f+p,a+S(n,-.06,.06));Vt(t,v,w,.19*r,.15*r,7);const l=13;for(let c=0;c<l;c++){const d=c*2.39996+n()*.25,i=c<4?.88:c<9?.52:.16,u=(.72+n()*.28)*r,b=Math.cos(d),x=Math.sin(d),g=w.clone().add(wt(b*u*Math.cos(i),Math.sin(i)*u,x*u*Math.cos(i)));Vt(o,w,g,.022*r,.014*r,4);const M=(.62+n()*.16)*r;for(let z=-3;z<=3;z++){const k=d+z*.26,m=M*(1-Math.abs(z)*.07),y=(.24-Math.abs(z)*.04)*r,P=(.28+Math.abs(z)*.05)*r;ar(e,g,k,m,.095*r,y,P,S(n,.42,.78))}}}function G3(t,o,e,n,s,a,r=.16){const h=gt(n,s),f=h+r,p=wt(n,f+.68,s);Vt(t,wt(n,h-.15,s),p,.19,.135,8);const v=wt(n,f+a,s);Vt(o,p.clone().add(wt(0,-.06,0)),v,.115,.062,6);for(let w=0;w<18;w++){const l=w*2.39996+S(e,-.18,.18),c=w/18,d=wt(n+Math.cos(l)*.05,f+.56+c*.55,s+Math.sin(l)*.05),i=.28+S(e,.14,.62),u=n+Math.cos(l)*i,b=s+Math.sin(l)*i,x=wt(u,d.y+S(e,.16,.34),b),g=f+a*S(e,.62,.98),M=wt(u+Math.cos(l)*.05,g,b+Math.sin(l)*.05);if(Vt(o,d,x,.088,.072,6),Vt(o,x,M,.074,.042,6),w%2===0){const z=x.clone().lerp(M,.38),k=z.x+Math.cos(l+.35)*.22,m=z.z+Math.sin(l+.35)*.22,y=wt(k,z.y+.16,m),P=wt(k,g-S(e,.12,.36),m);Vt(o,z,y,.058,.048,6),Vt(o,y,P,.05,.03,6)}}}function Dr(t,o,e,n,s,a,r=0){const h=gt(n,s),f=wt(n,h+r+.42*a,s);Vt(t,wt(n,h-.14,s),f,.085*a,.065*a,6);for(let p=0;p<20;p++){const v=p/20,w=p*2.39996+e()*.2,l=(.58+.26*(1-Math.abs(v-.5)))*a,c=(.58*v-.06)*a,d=.07*a,i=f.clone().add(wt(0,(v-.5)*.14*a,0));ar(o,i,w,l,.075*a,c,d,S(e,.32,.65))}}function U1(t,o,e,n,s,a=20,r=1,h=1){const f=s.length;if(f<2)return;const p=[];for(let l=0;l<f;l++){const c=s[Math.max(0,l-1)],d=s[Math.min(f-1,l+1)],i=d[0]-c[0],u=d[1]-c[1],b=Math.hypot(i,u)||1;p.push([u/b,-i/b])}const v=a+1,w=t.vertexCount;for(let l=0;l<f;l++){const[c,d]=s[l],[i,u]=p[l],b=h>1e-6?Math.max(0,Math.min(1,d/h)):0;for(let x=0;x<=a;x++){const g=x/a*Math.PI*2,M=Math.cos(g),z=Math.sin(g),k=x/a*r;t.vertex([o+M*c,e+d,n+z*c],c<1e-5?[0,u>=0?1:-1,0]:[M*i,u,z*i],k,b)}}for(let l=0;l+1<f;l++)for(let c=0;c<a;c++){const d=w+l*v+c,i=w+l*v+c+1,u=w+(l+1)*v+c,b=w+(l+1)*v+c+1;t.tri(i,d,u),t.tri(i,u,b)}}function $s(t,o,e,n,s,a,r,h=10,f=6){const p=h+1,v=t.vertexCount;for(let w=0;w<=f;w++){const l=-Math.PI*.5+w/f*Math.PI,c=Math.cos(l),d=Math.sin(l);for(let i=0;i<=h;i++){const u=i/h*Math.PI*2,b=Math.cos(u),x=Math.sin(u),g=b*c,M=d,z=x*c;t.vertex([o+g*s,e+M*a,n+z*r],[g,M,z],i/h,w/f)}}for(let w=0;w<f;w++)for(let l=0;l<h;l++){const c=v+w*p+l,d=v+w*p+l+1,i=v+(w+1)*p+l,u=v+(w+1)*p+l+1;t.tri(d,c,i),t.tri(d,i,u)}}function T3(t,o,e=2){let n=t.map(s=>[s[0],s[1]]);for(let s=0;s<e&&!(n.length<3);s++){const a=[];o||a.push(n[0]);const r=o?n.length:n.length-1;for(let h=0;h<r;h++){const f=n[h],p=n[(h+1)%n.length];a.push([f[0]*.75+p[0]*.25,f[1]*.75+p[1]*.25]),a.push([f[0]*.25+p[0]*.75,f[1]*.25+p[1]*.75])}o||a.push(n[n.length-1]),n=a}return n}function Bs(t,o,e,n,s,a,r,h=0,f=.12,p=.38,v=2,w=gt){const l=v>0?T3(n,r,v):[...n],c=l.length;if(c<(r?3:2))return;const i=s*.82*.5,u=a*.93,b=Math.min(.1,u*.2),x=Math.min(.075,i*.28),g=[];for(let m=0;m<c;m++){const y=l[r?(m-1+c)%c:Math.max(0,m-1)],P=l[m],I=l[r?(m+1)%c:Math.min(c-1,m+1)];let T=P[0]-y[0],E=P[1]-y[1];const _=Math.hypot(T,E);_>1e-6&&(T/=_,E/=_);let A=I[0]-P[0],G=I[1]-P[1];const D=Math.hypot(A,G);D>1e-6&&(A/=D,G/=D);let W=_>1e-6&&D>1e-6?T+A:D>1e-6?A:T,q=_>1e-6&&D>1e-6?E+G:D>1e-6?G:E;const j=Math.hypot(W,q)||1;W/=j,q/=j;const L=-q,R=W;let V=1;if(_>1e-6&&D>1e-6){const B=L*-E+R*T;V=B>.4?Math.min(1.35,1/B):1.35}g.push({rx:L,rz:R,scale:V})}const M=l.map(([m,y])=>w(m,y)),z=(m,y,P)=>[l[m][0]+g[m].rx*y*g[m].scale,P,l[m][1]+g[m].rz*y*g[m].scale],k=r?c:c-1;for(let m=0;m<k;m++){const y=(m+1)%c,P=M[m]-.14,I=M[y]-.14,T=M[m]+h+u,E=M[y]+h+u,_=T-b,A=E-b;t.quad(z(m,i,P),z(y,i,I),z(y,i*.96,A),z(m,i*.96,_)),t.quad(z(m,i*.96,_),z(y,i*.96,A),z(y,i-x,E),z(m,i-x,T)),t.quad(z(y,-i,I),z(m,-i,P),z(m,-i*.96,_),z(y,-i*.96,A)),t.quad(z(y,-i*.96,A),z(m,-i*.96,_),z(m,-(i-x),T),z(y,-(i-x),E)),t.quad(z(m,-(i-x),T),z(m,i-x,T),z(y,i-x,E),z(y,-(i-x),E)),t.quad(z(m,i,P),z(m,-i,P),z(y,-i,I),z(y,i,I))}if(!r){const m=M[0]-.14,y=M[0]+h+u;t.quad(z(0,-i,m),z(0,i,m),z(0,i-x,y),z(0,-(i-x),y));const P=c-1,I=M[P]-.14,T=M[P]+h+u;t.quad(z(P,i,I),z(P,-i,I),z(P,-(i-x),T),z(P,i-x,T))}for(let m=0;m<k;m++){const y=l[m],P=l[(m+1)%c],I=P[0]-y[0],T=P[1]-y[1],E=Math.hypot(I,T);if(E<.04)continue;const _=I/E,A=T/E,G=-A,D=_,W=Math.max(1,Math.round(E/.19));for(let q=0;q<W;q++){const j=(q+.5+S(e,-.22,.22))/W,L=y[0]+I*j,R=y[1]+T*j,V=w(L,R)+h,B=a>.9?4:3;for(const N of[-1,1])for(let U=0;U<B;U++){const $=(U+.5+S(e,-.2,.2))/B,at=V+a*(.08+.84*$),ht=N*i*(U===B-1?.88:.98),_t=wt(L+G*ht,at,R+D*ht),zt=wt(G*N*S(e,.45,.95)+_*S(e,-.75,.75),S(e,-.22,.62),D*N*S(e,.45,.95)+A*S(e,-.75,.75));Ee(o,_t,zt,S(e,.12,.19),S(e,.08,.13),S(e,-1.1,1.1),.02,S(e,f,p))}for(const N of[-.6,0,.6]){const U=N*i+S(e,-.04,.04),$=wt(L+G*U,V+a*S(e,.88,.97),R+D*U),at=wt(G*S(e,-.65,.65)+_*S(e,-.75,.75),S(e,.28,.8),D*S(e,-.65,.65)+A*S(e,-.75,.75));Ee(o,$,at,S(e,.13,.2),S(e,.09,.14),S(e,-1.2,1.2),.022,S(e,f,p))}}}}function Os(t,o,e,n,s,a,r=0){const h=gt(n,s)+r,f=wt(n,h-.14,s),p=16;for(let v=0;v<p;v++){const w=v<6?0:v<12?1:2,l=v*2.39996+S(e,-.22,.22),c=(w===0?.22:w===1?.52:.76)*a*S(e,.82,1.18),d=(w===0?1.42:w===1?1.12:.78)*a*S(e,.86,1.14),i=Math.cos(l),u=Math.sin(l),b=wt(n+i*c,h+d,s+u*c);Vt(t,f,b,.026*a,.015*a,5);const x=(w===0?.78:w===1?.88:.74)*a*S(e,.88,1.14),g=(.28+.08*(1-w*.2))*a*S(e,.88,1.14),M=wt(i*.82,w===0?.72:w===1?.42:.16,u*.82).normalize(),z=b.clone().addScaledVector(M,x*.54),k=wt(i*.94,w===0?.24:w===1?-.14:-.36,u*.94).normalize(),m=S(e,.44,.82);Ee(o,b,M,x*.62,g,S(e,-.35,.35),.045*a,m),Ee(o,z,k,x*.58,g*.86,S(e,-.45,.45),.035*a,m+.04)}}function m1(t,o,e,n,s,a,r,h,f=0,p=.14,v=.38,w=gt){const l=h?s.length:s.length-1,c=a*.76,d=r*.9;for(let i=0;i<l;i++){const u=s[i],b=s[(i+1)%s.length],x=b[0]-u[0],g=b[1]-u[1],M=Math.hypot(x,g);if(M<.05)continue;const z=x/M,m=-(g/M),y=z,P=Math.max(1,Math.ceil(M/1.2));for(let E=0;E<P;E++){const _=E/P,A=(E+1)/P,G=u[0]+x*_,D=u[1]+g*_,W=u[0]+x*A,q=u[1]+g*A,j=w(G,D),L=w(W,q),R=c*.5,V=[[G-m*R,j-.12,D-y*R],[W-m*R,L-.12,q-y*R],[W+m*R,L-.12,q+y*R],[G+m*R,j-.12,D+y*R]],B=[[G-m*R*.94,j+f+d,D-y*R*.94],[W-m*R*.94,L+f+d,q-y*R*.94],[W+m*R*.94,L+f+d,q+y*R*.94],[G+m*R*.94,j+f+d,D+y*R*.94]];To(t,V,B)}const T=Math.max(1,Math.round(M/.42));for(let E=0;E<T;E++){const _=(E+.5)/T,A=u[0]+x*_+(n()-.5)*.06,G=u[1]+g*_+(n()-.5)*.06,D=w(A,G),W=D+f,q=wt(A,D-.12,G),j=wt(A,W+r*S(n,.78,.88),G);Vt(o,q,j,.018,.008,4),V1(o,e,n,j.clone(),wt((n()-.5)*.4,.92,(n()-.5)*.4).normalize(),.1,.22,.12,5,p,v);for(const L of[-1,1]){const R=W+r*S(n,.36,.72),V=wt(A,R,G),B=wt(m*L,S(n,.08,.45),y*L).normalize();V1(o,e,n,V,B,a*.44,.21,.11,4,p,v)}}}}function bi(t,o,e,n,s,a,r,h,f=36,p=0,v=.14,w=.4){const c=r*.84*.5,d=h*.94,i=Math.min(.11,d*.18),u=Math.min(.085,c*.24),b=[],x=[],g=[];for(let _=0;_<f;_++){const A=_/f*Math.PI*2,G=Math.cos(A),D=Math.sin(A);b.push(G),x.push(D),g.push(gt(n+G*a,s+D*a))}const M=(_,A,G)=>[n+b[_]*A,G,s+x[_]*A],z=a+c,k=a+c*.98,m=a+c-u,y=Math.max(.2,a-c),P=Math.max(.2,a-c*.98),I=Math.max(.2,a-c+u);for(let _=0;_<f;_++){const A=(_+1)%f,G=g[_]-.12,D=g[A]-.12,W=g[_]+p+d,q=g[A]+p+d,j=W-i,L=q-i;t.quad(M(A,z,D),M(_,z,G),M(_,k,j),M(A,k,L)),t.quad(M(A,k,L),M(_,k,j),M(_,m,W),M(A,m,q)),t.quad(M(_,y,G),M(A,y,D),M(A,P,L),M(_,P,j)),t.quad(M(_,P,j),M(A,P,L),M(A,I,q),M(_,I,W)),t.quad(M(_,I,W),M(A,I,q),M(A,m,q),M(_,m,W)),t.quad(M(A,y,D),M(_,y,G),M(_,z,G),M(A,z,D))}const T=2*Math.PI*a,E=Math.max(f*2,Math.round(T/.21));for(let _=0;_<E;_++){const A=(_+S(e,-.25,.25))/E*Math.PI*2,G=Math.cos(A),D=Math.sin(A),W=-D,q=G,j=gt(n+G*a,s+D*a)+p;for(let L=0;L<3;L++){const R=(L+.5+S(e,-.18,.18))/3,V=j+h*(.14+.78*R),B=a+c*(L===2?.88:.96),N=wt(n+G*B,V,s+D*B);for(let U=0;U<2;U++){const $=S(e,-.85,.85),at=wt(G*S(e,.45,.95)+W*$,S(e,-.25,.65),D*S(e,.45,.95)+q*$);Ee(o,N,at,S(e,.16,.24),S(e,.11,.16),S(e,-1.1,1.1),S(e,.015,.035),S(e,v,w))}}for(let L=0;L<2;L++){const R=j+h*(.34+.42*L+S(e,-.06,.06)),V=Math.max(.2,a-c*.94),B=wt(n+G*V,R,s+D*V),N=S(e,-.75,.75),U=wt(-G*S(e,.45,.9)+W*N,S(e,-.15,.55),-D*S(e,.45,.9)+q*N);Ee(o,B,U,S(e,.16,.23),S(e,.11,.16),S(e,-1,1),.025,S(e,v,w))}for(const L of[-c*.62,0,c*.62]){const R=a+L+S(e,-.05,.05),V=wt(n+G*R,j+h*S(e,.88,.96),s+D*R),B=wt(G*S(e,-.65,.65)+W*S(e,-.75,.75),S(e,.28,.78),D*S(e,-.65,.65)+q*S(e,-.75,.75));Ee(o,V,B,S(e,.17,.25),S(e,.12,.17),S(e,-1.2,1.2),.025,S(e,v,w))}}}function Gn(t,o,e,n,s,a,r,h,f,p=.24,v=5,w){const l=w??gt(n,s),c=a*S(e,.34,.42),d=wt(n,l-.18,s),i=wt(n+S(e,-.14,.14),l+c*.55,s+S(e,-.14,.14)),u=wt(n+S(e,-.22,.22),l+c,s+S(e,-.22,.22));Vt(t,d,i,p*1.15,p*.92,8),Vt(t,i,u,p*.92,p*.74,8);for(let b=0;b<v;b++){const x=b/v*Math.PI*2+S(e,-.35,.35),g=r*S(e,.35,.56),M=(a-c)*S(e,.44,.65),z=u.clone().add(wt(Math.cos(x)*g,M,Math.sin(x)*g));Vt(t,u,z,p*.52,p*.32,7);for(let k=0;k<3;k++){const m=x+(k-1)*.65+S(e,-.22,.22),y=r*S(e,.32,.55),P=(a-c)*S(e,.18,.46),I=z.clone().add(wt(Math.cos(m)*y,P,Math.sin(m)*y));Vt(t,z,I,p*.28,p*.11,5);for(let T=0;T<4;T++){const E=m+(T-1.5)*.85+e()*.3,_=wt(Math.cos(E),S(e,-.15,.58),Math.sin(E)).normalize(),A=z.clone().lerp(I,.55+.45*(T/3));V1(t,o,e,A,_,S(e,.65,1.15),S(e,.42,.68),S(e,.24,.38),7,h,f)}}}}function E3(t,o,e,n,s,a,r,h=.34){const f=gt(n,s),p=a*S(e,.33,.39),v=wt(n,f-.22,s),w=wt(n+S(e,-.12,.12),f+p*.54,s+S(e,-.12,.12)),l=wt(n+S(e,-.18,.18),f+p,s+S(e,-.18,.18));Vt(t,v,w,h*1.18,h*.94,8),Vt(t,w,l,h*.94,h*.78,8);const c=(u,b,x)=>{for(let g=0;g<x;g++){const M=g*2.39996+e()*.65,z=S(e,-.45,.72),k=b*S(e,.08,.68),m=Math.cos(z),y=wt(Math.cos(M)*m,Math.sin(z),Math.sin(M)*m),P=u.clone().addScaledVector(y,k),I=y.clone().add(wt(S(e,-.35,.35),S(e,-.25,.42),S(e,-.35,.35))),T=S(e,.45,.75),E=T*S(e,.68,.86);Ee(o,P,I,T,E,S(e,-1.25,1.25),T*S(e,.08,.18),S(e,1.55,1.98))}},d=7;for(let u=0;u<d;u++){const b=u/d*Math.PI*2+S(e,-.24,.24),x=u%3===0,g=r*S(e,x?.3:.42,x?.5:.64),M=(a-p)*S(e,x?.48:.28,x?.68:.52),z=l.clone().add(wt(Math.cos(b)*g,M,Math.sin(b)*g));Vt(t,l,z,h*.54,h*.32,7);for(let k=0;k<4;k++){const m=b+(k-1.5)*.54+S(e,-.18,.18),y=r*S(e,.32,.56),P=(a-p)*S(e,x?.16:.04,x?.44:.34),I=z.clone().add(wt(Math.cos(m)*y,P,Math.sin(m)*y));I.y=Math.max(f+4.35,I.y),Vt(t,z,I,h*.28,h*.11,5);const T=z.clone().lerp(I,.58);c(T,.95,10);for(let E=0;E<3;E++){const _=m+(E-1)*.72+S(e,-.22,.22),A=S(e,.85,1.45),G=S(e,-.18,.78),D=z.clone().lerp(I,.7+.3*(E/2)),W=D.clone().add(wt(Math.cos(_)*A,G,Math.sin(_)*A));W.y=Math.max(f+4.15,W.y),Vt(t,D,W,.036,.012,4),c(W,1.05,14)}}}const i=f+a*.76;for(let u=0;u<18;u++){const b=u*2.39996+e()*.4,x=r*S(e,.14,.72),g=i+(1-x/(r*.85)*.55)*a*.19+S(e,-.4,.45);c(wt(n+Math.cos(b)*x,g,s+Math.sin(b)*x),1.15,10)}}function mo(t,o,e,n,s=3,a=0,r=0){if(o.length<2)return;const h=[],f=[],p=o.length;for(let m=0;m+1<p;m++){const y=o[Math.max(0,m-1)],P=o[m],I=o[m+1],T=o[Math.min(p-1,m+2)],E=e[Math.max(0,m-1)],_=e[m],A=e[m+1],G=e[Math.min(p-1,m+2)],D=m===p-2?s+1:s;for(let W=0;W<D;W++){const q=W/s,j=q*q,L=j*q,R=(V,B,N,U)=>.5*(2*B+(-V+N)*q+(2*V-5*B+4*N-U)*j+(-V+3*B-3*N+U)*L);h.push(wt(R(y.x,P.x,I.x,T.x),R(y.y,P.y,I.y,T.y),R(y.z,P.z,I.z,T.z))),f.push(Math.max(.004,R(E,_,A,G)))}}const v=h.length,w=n+1,l=[];for(let m=0;m<v;m++){const y=h[Math.max(0,m-1)],P=h[Math.min(v-1,m+1)];l.push(P.clone().sub(y).normalize())}const c=[],d=[],i=l[0],u=Math.abs(i.y)>.92?wt(1,0,0):wt(0,1,0);let b=i.clone().cross(u).normalize();for(let m=0;m<v;m++){const y=l[m],P=b.clone().addScaledVector(y,-b.dot(y));b=P.lengthSq()>1e-8?P.normalize():y.clone().cross(Math.abs(y.y)>.9?wt(1,0,0):wt(0,1,0)).normalize();const I=y.clone().cross(b).normalize();c.push(b.clone()),d.push(I)}const x=[],g=[],M=[0];for(let m=1;m<v;m++)M.push(M[m-1]+h[m].distanceTo(h[m-1]));for(let m=0;m<v;m++){const y=m/Math.max(1,v-1),P=m===0?f[1]-f[0]:m===v-1?f[v-1]-f[v-2]:(f[m+1]-f[m-1])*.5,I=m===0?Math.max(1e-4,M[1]-M[0]):m===v-1?Math.max(1e-4,M[v-1]-M[v-2]):Math.max(1e-4,(M[m+1]-M[m-1])*.5),T=P/I,E=[],_=[];for(let A=0;A<=n;A++){const G=A/n*Math.PI*2,D=Math.cos(G),W=Math.sin(G),q=c[m].clone().multiplyScalar(D).addScaledVector(d[m],W),j=a>0?1+a*(.62*Math.sin(G*5+r+y*4.2)+.38*Math.cos(G*3-r*1.3+y*6.5)):1,L=f[m]*j,R=h[m].clone().addScaledVector(q,L),V=q.clone().addScaledVector(l[m],-T).normalize();E.push(ge(R)),_.push(ge(V))}x.push(E),g.push(_)}const z=t.vertexCount;for(let m=0;m<v;m++){const y=M[m];for(let P=0;P<=n;P++)t.vertex(x[m][P],g[m][P],P/n*(2*Math.PI*f[m]),y)}for(let m=0;m+1<v;m++)for(let y=0;y<n;y++){const P=z+m*w+y,I=z+m*w+y+1,T=z+(m+1)*w+y,E=z+(m+1)*w+y+1;t.tri(P,I,E),t.tri(P,E,T)}const k=(m,y)=>{const P=y?l[m]:l[m].clone().negate(),I=ge(P),T=h[m].clone().addScaledVector(P,y?f[m]*.25:0),E=t.vertex(ge(T),I,0,0),_=t.vertexCount;for(let A=0;A<n;A++)t.vertex(x[m][A],I,0,0);for(let A=0;A<n;A++){const G=(A+1)%n;y?t.tri(E,_+A,_+G):t.tri(E,_+G,_+A)}};k(0,!1),k(v-1,!0)}function Ma(t,o,e,n,s,a,r){const h=n.clone().normalize(),f=e.clone(),p=e.clone().addScaledVector(h,.1),v=e.clone().addScaledVector(h,.23),w=e.clone().addScaledVector(h,.34),l=e.clone().addScaledVector(h,.41);mo(t,[f,p,v,w,l],[s,a*.96,a*1.12,a*.88,a*.34],14,2,.1,o()*Math.PI*2);for(let c=0;c<5;c++){const d=c/5*Math.PI*2+S(o,-.28,.28),i=v.clone().add(wt(Math.cos(d)*a*.32,-.03,Math.sin(d)*a*.32)),u=i.clone().add(wt(Math.cos(d)*a*.56,S(o,.02,.09),Math.sin(d)*a*.56)),b=u.clone().add(wt(Math.cos(d)*a*.22,.05,Math.sin(d)*a*.22));mo(t,[i,u,b],[a*.46,a*.4,a*.14],10,2,.08,c)}for(let c=0;c<r;c++){const d=c/r*Math.PI*2+S(o,-.32,.32),i=a*S(o,.22,.68),u=w.clone().add(wt(Math.cos(d)*i,S(o,-.05,.04),Math.sin(d)*i)),b=S(o,.22,.42),x=S(o,.06,.18),g=u.clone().add(wt(Math.cos(d)*x*.68,b*.52,Math.sin(d)*x*.68)),M=g.clone().add(wt(Math.cos(d+S(o,-.3,.3))*x*.36,b*.48,Math.sin(d+S(o,-.3,.3))*x*.36)),z=S(o,.02,.03);if(mo(t,[u,g,M],[z,z*.58,.007],8,2),c%2===0){const k=d+(c%4===0?.65:-.65),m=S(o,.14,.24),y=g.clone().add(wt(Math.cos(k)*m*.55,m*.84,Math.sin(k)*m*.55));mo(t,[g,g.clone().lerp(y,.55),y],[z*.55,z*.35,.006],6,1)}}}function q3(t,o,e,n){const s=gt(e,n),a=(d,i,u)=>wt(e+d,s+i,n+u),r=[a(0,-.2,0),a(.014,.16,-.01),a(.044,.66,-.026),a(.056,1.24,-.016),a(.02,1.76,.016),a(-.02,2.18,.028)];mo(t,r,[.3,.236,.204,.194,.21,.242],16,3,.055,.4);for(let d=0;d<5;d++){const i=d/5*Math.PI*2+S(o,-.22,.22),u=a(Math.cos(i)*.26,-.18,Math.sin(i)*.26),b=a(Math.cos(i)*.18,.12,Math.sin(i)*.18),x=a(Math.cos(i)*.09,.48,Math.sin(i)*.09);mo(t,[u,b,x],[.105,.078,.032],10,2)}const f=r[r.length-1];mo(t,[a(-.08,1.84,.05),a(-.22,1.96,.1),a(-.28,2.02,.12)],[.082,.056,.024],10,2,.08,1.1);const p=[f.clone().add(wt(.04,-.04,-.02)),a(.24,2.66,-.15),a(.42,3.2,-.27),a(.48,3.68,-.34),a(.46,4.04,-.34)];mo(t,p,[.158,.136,.122,.114,.124],12,3,.05,.9),Ma(t,o,p[4],wt(.06,1,-.05),.124,.182,8);const v=[p[2].clone(),a(.64,3.38,-.18),a(.79,3.68,-.09)];mo(t,v,[.106,.092,.1],12,2,.06,2.1),Ma(t,o,v[2],wt(.26,.95,.14),.1,.154,7);const w=[f.clone().add(wt(-.04,-.04,.02)),a(-.24,2.62,.14),a(-.38,3.16,.25),a(-.44,3.64,.3),a(-.4,3.98,.29)];mo(t,w,[.152,.132,.118,.11,.12],12,3,.05,1.7),Ma(t,o,w[4],wt(-.08,1,.06),.12,.176,8);const l=[f.clone().add(wt(-.1,.08,.06)),a(-.46,2.64,.28),a(-.76,3,.45),a(-.84,3.44,.49)];mo(t,l,[.122,.102,.092,.1],12,3,.06,2.8),Ma(t,o,l[3],wt(-.18,.98,.12),.1,.152,7);const c=[f.clone().add(wt(-.02,0,-.04)),a(-.08,2.74,-.34),a(-.14,3.28,-.56),a(-.12,3.72,-.62)];mo(t,c,[.132,.112,.1,.108],12,3,.05,3.6),Ma(t,o,c[3],wt(-.04,.98,-.18),.108,.156,7)}function D3(t,o,e,n,s,a,r){const h=gt(s,a),f=[wt(s,h-.2,a),wt(s,h+r*.35,a),wt(s,h+r*.72,a),wt(s,h+r,a)];mo(t,f,[.3,.22,.12,.028],12,3);const p=19;for(let w=0;w<p;w++){const l=w/(p-1),c=h+ct(2.4,r-.18,l),d=ct(3.45,.38,Math.pow(l,.9)),i=w<7?8:w<14?7:6,u=w*.68;for(let b=0;b<6;b++){const x=u+b/6*Math.PI*2+S(n,-.18,.18),g=wt(s+Math.cos(x)*.14,c-.04,a+Math.sin(x)*.14),M=wt(Math.cos(x)*.85,.52,Math.sin(x)*.85);Ee(e,g,M,ct(.64,.28,l),ct(.24,.13,l),S(n,-.45,.45),.035,S(n,.08,.24))}for(let b=0;b<i;b++){const x=u+b/i*Math.PI*2+S(n,-.07,.07),g=Math.cos(x),M=Math.sin(x),z=-M,k=g,m=wt(s,c,a),y=wt(s+g*d*.56,c-d*.06,a+M*d*.56),P=wt(s+g*d,c+d*.19,a+M*d);Vt(t,m,y,ct(.052,.02,l),ct(.032,.012,l),5),Vt(o,m.clone().lerp(y,.18),y.clone().add(wt(0,.03,0)),ct(.14,.06,l),ct(.11,.045,l),6),Vt(o,y.clone().add(wt(0,.03,0)),P.clone().add(wt(0,.04,0)),ct(.11,.045,l),ct(.042,.018,l),6);const I=Math.max(5,Math.round(d*4.2));for(let T=1;T<=I;T++){const E=T/I,_=E<.56?m.clone().lerp(y,E/.56):y.clone().lerp(P,(E-.56)/.44),A=ct(1,.58,E*.72)*ct(1,.48,l);for(const G of[-1,1]){const D=wt(g*.64+z*G*.74,S(n,.24,.58),M*.64+k*G*.74);Ee(e,_,D,S(n,.34,.48)*A,S(n,.14,.2)*A,S(n,-.55,.55),.03,S(n,.08,.3));const W=wt(g*.42+z*G*.46,S(n,.72,1.08),M*.42+k*G*.46);Ee(e,_.clone().add(wt(0,.03,0)),W,S(n,.24,.36)*A,S(n,.11,.16)*A,S(n,-.7,.7),.025,S(n,.1,.34))}}for(let T=0;T<4;T++){const E=wt(g*.78+z*(T-1.5)*.36,S(n,.55,.98),M*.78+k*(T-1.5)*.36);Ee(e,P,E,ct(.38,.2,l),ct(.15,.09,l),S(n,-.45,.45),.025,S(n,.1,.32))}}}const v=wt(s,h+r-.22,a);Vt(o,v,v.clone().add(wt(0,.65,0)),.075,.014,6);for(let w=0;w<10;w++){const l=w*2.39996+n()*.22,c=v.clone().add(wt(Math.cos(l)*.05,w*.06,Math.sin(l)*.05)),d=wt(Math.cos(l)*.32,1,Math.sin(l)*.32);Ee(e,c,d,S(n,.26,.38),S(n,.1,.15),S(n,-.45,.45),.02,S(n,.08,.28))}}function j3(t,o,e,n,s,a,r,h,f){const p=gt(n,s),v=S(e,-.07,.07),w=S(e,-.07,.07),l=e()*Math.PI*2,c=10,d=[0,.16,.38,.58,.75,.87,.94],i=[.94,.98,.94,.82,.64,.38,.18],u=[];for(let m=0;m<d.length;m++){const y=d[m],P=m===0?p-.22:p+a*y,I=n+v*y,T=s+w*y,E=r*i[m],_=[];for(let A=0;A<c;A++){const G=A/c*Math.PI*2+l*.25,D=1+.08*Math.sin(G*2+l+y*3.1)+.05*Math.cos(G*3-l*1.4+y*4.5),W=E*D;_.push([I+Math.cos(G)*W,P,T+Math.sin(G)*W])}u.push(_)}for(let m=0;m+1<u.length;m++){const y=u[m],P=u[m+1];for(let I=0;I<c;I++){const T=(I+1)%c;t.quad(y[T],y[I],P[I],P[T])}}const b=[n+v*.97,p+a*.97,s+w*.97],x=u[u.length-1],g=[0,1,0],M=t.vertex(b,g,0,0);for(let m=0;m<c;m++){const y=(m+1)%c,P=t.vertex(x[y],g,0,0),I=t.vertex(x[m],g,0,0);t.tri(M,P,I)}const z=12;for(let m=0;m<z;m++){const y=.06+m/(z-1)*.88,P=p+a*y,I=n+v*y,T=s+w*y,E=y<.36?ct(.95,.98,y/.36):ct(.98,.22,Math.pow((y-.36)/.64,1.25)),_=r*E,A=8;for(let G=0;G<A;G++){const D=l+m*.48+G/A*Math.PI*2+S(e,-.18,.18),W=Math.cos(D),q=Math.sin(D),L=W*h+q*f>-.15?4:1,R=wt(I+W*_*.9,P,T+q*_*.9),V=-q,B=W;for(let N=0;N<L;N++){const U=R.clone().add(wt(V*S(e,-.16,.16)+W*S(e,-.04,.05),S(e,-.2,.22),B*S(e,-.16,.16)+q*S(e,-.04,.05))),$=wt(W*S(e,.36,.72)+V*S(e,-.34,.34),S(e,.65,1.08),q*S(e,.36,.72)+B*S(e,-.34,.34)),at=ct(.37,.23,y)*S(e,.84,1.18),ht=at*S(e,.44,.58);Ee(o,U,$,at,ht,S(e,-.75,.75),at*.09,S(e,.1,.46))}}}const k=wt(n+v*.94,p+a*.92,s+w*.94);for(let m=0;m<12;m++){const y=m*2.39996+e()*.35,P=r*S(e,.06,.24),I=k.clone().add(wt(Math.cos(y)*P,S(e,-.14,.16),Math.sin(y)*P)),T=wt(Math.cos(y)*S(e,.28,.55),S(e,.75,1.05),Math.sin(y)*S(e,.28,.55)),E=S(e,.23,.33);Ee(o,I,T,E,E*S(e,.46,.6),S(e,-.8,.8),E*.09,S(e,.12,.44))}}function yi(t,o,e,n,s,a=0){const r=o(t.base.ironGreen),h=o(t.base.steel),f=o(t.base.ceramicWhite),p=gt(e,n)+a;Vt(r,wt(e,p-.18-a,n),wt(e,p+.04,n),.075,.075,8),Ie(r,e,n,1,0,-.14,.14,-.14,.14,p-.02,p+.035);for(const d of[-.1,.1])for(const i of[-.1,.1])Vt(h,wt(e+d,p+.03,n+i),wt(e+d,p+.055,n+i),.012,.012,6);const v=p+s-.56;Vt(r,wt(e,p+.035,n),wt(e,p+.52,n),.095,.068,10),Vt(r,wt(e,p+.52,n),wt(e,v,n),.056,.038,10),Vt(r,wt(e,p+.49,n),wt(e,p+.55,n),.088,.078,10);const w=v+.09,l=w+.28,c=l+.19;Vt(r,wt(e,v,n),wt(e,w,n),.065,.14,6),Vt(f,wt(e,w,n),wt(e,l,n),.135,.195,6);for(let d=0;d<6;d++){const i=d/6*Math.PI*2;Vt(r,wt(e+Math.cos(i)*.142,w,n+Math.sin(i)*.142),wt(e+Math.cos(i)*.202,l,n+Math.sin(i)*.202),.011,.011,4)}Vt(r,wt(e,l,n),wt(e,c,n),.25,.025,6),Vt(r,wt(e,c,n),wt(e,c+.08,n),.024,.008,6)}function Mi(t,o,e,n,s=.87){const a=o(t.redStripe),r=o(t.base.ironBlack),h=gt(e,n);U1(r,e,h,n,[[.094,-.14],[.092,.015],[.086,.035],[.075,.045]],20,1,.2);const f=.074;U1(a,e,h,n,[[f,.01],[f,s*.34],[f,s*.69],[f,s-.042],[f*.94,s-.022],[f*.72,s-.007],[f*.36,s],[0,s+.004]],20,1,s)}function ki(t,o,e,n,s=0){const a=o(t.base.painted),r=o(t.base.lifeRing),h=o(t.redStripe),f=o(t.base.ironBlack),p=o(t.base.steel),v=n[0]-e[0],w=n[1]-e[1],l=Math.hypot(v,w)||1,c=v/l,d=w/l,i=gt(e[0],e[1]),u=gt(n[0],n[1]);Ie(f,e[0],e[1],c,d,-.21,.21,-.19,.19,i-.12,i+.08),Ie(a,e[0],e[1],c,d,-.19,.19,-.17,.17,i+.08,i+1.04),Ie(r,e[0],e[1],c,d,-.2,.2,-.18,.18,i+1.04,i+1.12),Vt(p,wt(e[0]-d*.17,i+.95,e[1]+c*.17),wt(e[0]-d*.25,i+.95,e[1]+c*.25),.075,.068,12);const b=-d,x=c,g=.21,M=wt(e[0]+b*g+c*.05,i+.95,e[1]+x*g+d*.05),z=wt(n[0]+b*g-c*.02,u+.95,n[1]+x*g-d*.02),k=M.distanceTo(z),m=e[0]+b*g,y=i+.95,P=e[1]+x*g,I=s*Math.PI/180,T=Math.cos(I),E=Math.sin(I),_=s>0?0:(u-i)/Math.max(.1,k),A=(ht,_t,zt)=>[m+c*(ht*T-_t*E)+b*zt,y+ht*E+_t*T+ht*_,P+d*(ht*T-_t*E)+x*zt],G=2,D=2+k+.04,W=A(-.04,-.045,-.024),q=A(k,-.045,-.024),j=A(k,-.045,.024),L=A(-.04,-.045,.024),R=A(-.04,.045,-.024),V=A(k,.045,-.024),B=A(k,.045,.024),N=A(-.04,.045,.024);h.quadUV(L,j,B,N,[G,0],[D,0],[D,.09],[G,.09]),h.quadUV(q,W,R,V,[D,0],[G,0],[G,.09],[D,.09]),h.quadUV(N,B,V,R,[G,0],[D,0],[D,.05],[G,.05]),h.quadUV(W,q,j,L,[G,0],[D,0],[D,.05],[G,.05]),h.quadUV(j,q,V,B,[D,0],[D+.05,0],[D+.05,.09],[D,.09]),h.quadUV(W,L,N,R,[G,0],[G+.05,0],[G+.05,.09],[G,.09]);const U=n[0]+b*g,$=n[1]+x*g,at=gt(U,$);Ie(p,U,$,c,d,-.11,.11,-.11,.11,at-.1,at+.025),Ie(r,U,$,c,d,-.04,.04,-.04,.04,at+.025,at+.91),Vt(r,wt(U,at+.9,$),wt(U+b*.075,at+1.03,$+x*.075),.018,.014,6),Vt(r,wt(U,at+.9,$),wt(U-b*.075,at+1.03,$-x*.075),.018,.014,6),Ie(f,U,$,c,d,-.09,-.04,-.04,.04,at+.52,at+.64)}function W3(t,o,e){const n=o(t.carPaint),s=o(t.carGlass),a=o(t.tyre),r=o(t.base.steel),h=o(t.base.ironBlack),f=o(t.base.ceramicWhite),p=o(t.base.lifeRing),v=e.length,w=e.width,l=e.height,c=Math.cos(e.angle),d=Math.sin(e.angle),i=-d,u=c,b=v*.31,x=gt(e.x-c*b,e.z-d*b),g=gt(e.x+c*b,e.z+d*b),M=Nt=>ct(x,g,Nt/(2*b)+.5),z=(Nt,Gt,w0)=>[e.x+c*Nt+i*w0,M(Nt)+Gt,e.z+d*Nt+u*w0],k=(Nt,Gt,w0,s0,Yt)=>[z(Nt,Yt,w0),z(Gt,Yt,w0),z(Gt,Yt,s0),z(Nt,Yt,s0)],m=(Nt,Gt,w0=!0)=>{const s0=Gt.length,Yt=Gt[0].length,r0=Array.from({length:s0},()=>Array.from({length:Yt},()=>[0,0,0])),Ht=(st,rt,kt)=>{const nt=Gt[st+1][rt],xt=Gt[st][rt],Lt=Gt[st+1][kt],Dt=xt[0]-nt[0],$t=xt[1]-nt[1],jt=xt[2]-nt[2],Xt=Lt[0]-nt[0],Bt=Lt[1]-nt[1],x0=Lt[2]-nt[2],e0=$t*x0-jt*Bt,Zt=jt*Xt-Dt*x0,l0=Dt*Bt-$t*Xt;for(const[I0,z0]of[[st+1,rt],[st,rt],[st,kt],[st+1,kt]])r0[I0][z0][0]+=e0,r0[I0][z0][1]+=Zt,r0[I0][z0][2]+=l0};for(let st=0;st+1<s0;st++)for(let rt=0;rt+1<Yt;rt++)Ht(st,rt,rt+1);const O=Nt.vertexCount;for(let st=0;st<s0;st++)for(let rt=0;rt<Yt;rt++){const kt=r0[st][rt],nt=Math.hypot(kt[0],kt[1],kt[2])||1;Nt.vertex(Gt[st][rt],[kt[0]/nt,kt[1]/nt,kt[2]/nt],st/Math.max(1,s0-1),rt/Math.max(1,Yt-1))}for(let st=0;st+1<s0;st++)for(let rt=0;rt+1<Yt;rt++){const kt=O+(st+1)*Yt+rt,nt=O+st*Yt+rt,xt=O+st*Yt+(rt+1),Lt=O+(st+1)*Yt+(rt+1);Nt.tri(kt,nt,xt),Nt.tri(kt,xt,Lt)}if(w0)for(let st=0;st+1<s0;st++)Nt.quad(Gt[st+1][Yt-1],Gt[st][Yt-1],Gt[st][0],Gt[st+1][0]);const ot=(st,rt)=>{let kt=0,nt=0,xt=0;for(const Xt of st)kt+=Xt[0],nt+=Xt[1],xt+=Xt[2];const Lt=[kt/Yt,nt/Yt,xt/Yt],Dt=rt?[c,0,d]:[-c,0,-d],$t=Nt.vertex(Lt,Dt,0,0),jt=Nt.vertexCount;for(let Xt=0;Xt<Yt;Xt++){const Bt=rt?s0-1:0,x0=r0[Bt][Xt],e0=Math.hypot(x0[0],x0[1],x0[2])||1;let Zt=Dt[0]*.65+x0[0]/e0*.35,l0=Dt[1]*.65+x0[1]/e0*.35,I0=Dt[2]*.65+x0[2]/e0*.35;const z0=Math.hypot(Zt,l0,I0)||1;Nt.vertex(st[Xt],[Zt/z0,l0/z0,I0/z0],0,0)}for(let Xt=0;Xt<Yt;Xt++){const Bt=(Xt+1)%Yt;rt?Nt.tri($t,jt+Xt,jt+Bt):Nt.tri($t,jt+Bt,jt+Xt)}};ot(Gt[0],!1),ot(Gt[s0-1],!0)},y=(Nt,Gt,w0,s0,Yt,r0,Ht,O,ot,st,rt,kt,nt)=>[z(Nt,Gt,-w0),z(Nt,s0,-Yt),z(Nt,r0,-Ht),z(Nt,O,-ot),z(Nt,st,-rt),z(Nt,kt,-nt),z(Nt,kt,nt),z(Nt,st,rt),z(Nt,O,ot),z(Nt,r0,Ht),z(Nt,s0,Yt),z(Nt,Gt,w0)],P=l>1.53,I=l<=1.47,T=P?.325:.295,E=.2,_=w*.5,A=v*.5,G=P?.24:.2,D=P?.92:.83,W=P?.86:.76,q=P?.66:.57,j=P?.92:I?.86:.81;for(const Nt of[-1,1]){const Gt=Nt*b,w0=M(Gt)+T;for(const s0 of[-1,1]){const Yt=s0*(_-.018),r0=Yt-s0*E,Ht=wt(e.x+c*Gt+i*r0,w0,e.z+d*Gt+u*r0),O=wt(e.x+c*Gt+i*Yt,w0,e.z+d*Gt+u*Yt);Vt(a,Ht,O,T,T,18);const ot=Yt+s0*.016,st=r0-s0*.035;Vt(h,wt(e.x+c*Gt+i*st,w0+.022,e.z+d*Gt+u*st),wt(e.x+c*Gt+i*ot,w0+.022,e.z+d*Gt+u*ot),T*1.13,T*1.09,16);const rt=wt(e.x+c*Gt+i*(Yt-s0*.006),w0,e.z+d*Gt+u*(Yt-s0*.006)),kt=wt(e.x+c*Gt+i*(Yt+s0*.015),w0,e.z+d*Gt+u*(Yt+s0*.015));Vt(r,rt,kt,T*.68,T*.6,16);const nt=wt(e.x+c*Gt+i*(Yt+s0*.022),w0,e.z+d*Gt+u*(Yt+s0*.022));Vt(h,kt,nt,T*.22,T*.16,10)}}To(h,k(-A+.14,A-.14,-_+.16,_-.16,G-.04),k(-A+.1,A-.1,-_+.1,_-.1,G+.08)),n.seed=e.seed;const L=A*.43,R=I||P?-A+.28:-A*.64,V=ct(L,A-.22,.38),B=ct(L,A-.16,.74),N=[y(-A,G+.1,_*.64,G+.17,_*.76,.52,_*.81,j-.16,_*.78,j-.06,_*.7,j-.03,_*.48),y(-A+.13,G+.03,_*.82,G+.09,_*.93,.55,_*.97,j-.09,_*.94,j-.01,_*.86,j+.02,_*.66),y(R,G,_*.89,G+.06,_*.97,.56,_,D-.08,_*.98,D,_*.91,D+.03,_*.72),y(ct(R,L,.34),G,_*.9,G+.06,_*.98,.55,_,D-.08,_*.98,D,_*.91,D+.025,_*.74),y(ct(R,L,.72),G,_*.9,G+.06,_*.98,.55,_,D-.08,_*.97,D-.01,_*.9,D+.02,_*.72),y(L,G,_*.89,G+.06,_*.97,.54,_,W-.06,_*.96,W+.01,_*.88,W+.055,_*.62),y(V,G+.01,_*.88,G+.07,_*.96,.51,_*.98,ct(W,q,.3)-.05,_*.93,ct(W,q,.28),_*.84,ct(W,q,.24)+.048,_*.56),y(B,G+.02,_*.84,G+.08,_*.92,.47,_*.94,ct(W,q,.74)-.04,_*.88,ct(W,q,.74)+.01,_*.78,ct(W,q,.72)+.045,_*.5),y(A-.13,G+.04,_*.76,G+.1,_*.86,.44,_*.89,q-.02,_*.82,q+.025,_*.72,q+.04,_*.44),y(A,G+.09,_*.58,G+.15,_*.69,.41,_*.74,q-.07,_*.68,q-.03,_*.58,q-.015,_*.34)];m(n,N,!0);const U=A*.06,$=P?-A+.34:I?-A+.42:-A*.44,at=ct($,U,.52),ht=P?-A+.14:I?-A+.16:-A*.64,_t=L-.01,zt=_*.88,Ut=_*.69,Kt=_*.5,t0=l-.06,p0=(Nt,Gt,w0,s0,Yt,r0,Ht)=>[z(Nt,Gt,-Yt),z(Nt,w0,-r0),z(Nt,s0,-Ht),z(Nt,s0,Ht),z(Nt,w0,r0),z(Nt,Gt,Yt)],At=ct(D,t0,.54),u0=ct(zt,Ut,.46)+.025;m(s,[p0(ht,D-.02,D+.04,D+.08,zt*.82,zt*.78,zt*.7),p0(ct(ht,$,.65),D-.02,ct(D,t0,.48),ct(D,t0,.82),zt*.94,u0*.94,Ut*.96),p0($+.06,D-.02,At,t0-.008,zt,u0,Ut),p0(at,D-.02,At+.01,t0+.006,zt,u0+.01,Ut+.008),p0(U-.04,D-.02,At,t0-.01,zt*.98,u0*.98,Ut*.98),p0(ct(U,_t,.58),D-.02,ct(D,t0,.36),ct(D,t0,.56),zt*.94,zt*.86,Ut*.95),p0(_t,D-.02,D+.03,D+.06,zt*.84,zt*.78,zt*.68)],!1);const g0=(Nt,Gt,w0,s0,Yt)=>[z(Nt,Gt-.018,-s0),z(Nt,Gt,-s0*.94),z(Nt,ct(Gt,w0,.68),-ct(s0,Yt,.55)),z(Nt,w0,-Yt),z(Nt,w0,Yt),z(Nt,ct(Gt,w0,.68),ct(s0,Yt,.55)),z(Nt,Gt,s0*.94),z(Nt,Gt-.018,s0)];m(n,[g0($-.04,t0-.018,l-.038,Ut*.98,Kt*.92),g0($+.18,t0+.002,l-.006,Ut+.014,Kt+.02),g0(at,t0+.012,l+.008,Ut+.018,Kt+.025),g0(U-.16,t0+.004,l-.008,Ut+.012,Kt+.015),g0(U+.04,t0-.02,l-.044,Ut*.97,Kt*.9)],!0);for(const Nt of[-1,1]){const Gt=Nt*(zt*.85),w0=Nt*(Ut*.96),s0=Nt*(zt*.96),Yt=Nt*(Ut*.98);Vt(n,wt(...z(_t,D-.01,Gt)),wt(...z(U,t0,w0)),.032,.026,8);const r0=ct($,U,.5);Vt(h,wt(...z(r0,D-.01,s0)),wt(...z(r0,t0,Yt)),.03,.026,8),Vt(n,wt(...z(ht+.05,D-.01,s0)),wt(...z($+.04,t0,Yt)),.052,.042,8);const Ht=L-.16,O=wt(...z(Ht,D+.01,Nt*(_*.91))),ot=wt(...z(Ht-.03,D+.048,Nt*(_+.1)));Vt(h,O,ot,.016,.014,6);const st=Math.min(Nt*(_+.03),Nt*(_+.14)),rt=Math.max(Nt*(_+.03),Nt*(_+.14)),kt=Math.min(Nt*(_+.045),Nt*(_+.125)),nt=Math.max(Nt*(_+.045),Nt*(_+.125));To(n,k(Ht-.08,Ht+.02,st,rt,D+.018),k(Ht-.06,Ht+.01,kt,nt,D+.095))}To(h,k(A-.09,A-.002,-.44,.44,G+.08),k(A-.1,A+.004,-.4,.4,G+.18)),To(h,k(A-.09,A+.005,-.33,.33,q-.155),k(A-.11,A-.008,-.3,.3,q-.055));for(const Nt of[-1,1]){const Gt=Nt*.33,w0=Nt*(_*.77),s0=Nt*(_*.95),Yt=Math.min(Gt,w0),r0=Math.max(Gt,w0),Ht=q-.135,O=q-.048;To(h,k(A-.11,A+.002,Yt,r0,Ht-.014),k(A-.13,A-.012,Yt,r0,O+.014));const ot=Nt>0?[z(A+.008,Ht,Gt),z(A-.045,Ht+.01,w0)]:[z(A-.045,Ht+.01,w0),z(A+.008,Ht,Gt)],st=Nt>0?[z(A-.012,O,Gt),z(A-.07,O+.015,w0)]:[z(A-.07,O+.015,w0),z(A-.012,O,Gt)];f.quad(ot[1],ot[0],st[0],st[1]);const rt=z(A-.045,Ht+.01,w0),kt=z(A-.23,Ht+.042,s0),nt=z(A-.07,O+.015,w0),xt=z(A-.26,O+.048,s0);Nt>0?f.quad(kt,rt,nt,xt):f.quad(rt,kt,xt,nt);const Lt=Nt*(_*.81),Dt=Nt*(_*.965),$t=j-.21,jt=j-.09,Xt=Math.min(Gt,Lt),Bt=Math.max(Gt,Lt);To(h,k(-A-.006,-A+.08,Xt,Bt,$t-.012),k(-A+.006,-A+.095,Xt,Bt,jt+.012));const x0=z(-A-.01,$t,Gt),e0=z(-A+.042,$t+.01,Lt),Zt=z(-A+.01,jt,Gt),l0=z(-A+.064,jt+.01,Lt);Nt>0?p.quad(x0,e0,l0,Zt):p.quad(e0,x0,Zt,l0);const I0=z(-A+.23,$t+.025,Dt),z0=z(-A+.24,jt+.025,Dt);Nt>0?p.quad(e0,I0,z0,l0):p.quad(I0,e0,l0,z0)}To(h,k(-A-.002,-A+.09,-_*.6,_*.6,G+.08),k(-A+.008,-A+.1,-_*.64,_*.64,G+.17)),To(f,k(A-.025,A+.01,-.23,.23,G+.16),k(A-.03,A+.008,-.23,.23,G+.255)),To(f,k(-A-.01,-A+.025,-.23,.23,G+.2),k(-A-.008,-A+.03,-.23,.23,G+.295))}function v1(t,o,e,n,s,a,r,h,f,p,v){const w=e(t),l=e(o.base.ironBlack),c=e(o.tyre),d=-r,i=a,u=v??gt(n,s),b=h*.5,x=f*.5;for(const M of[-1,1])for(const z of[-1,1]){const k=n+a*M*(b-.16)+d*z*(x-.16),m=s+r*M*(b-.16)+i*z*(x-.16);Vt(c,wt(k-a*.03,u+.1,m-r*.03),wt(k+a*.03,u+.1,m+r*.03),.1,.1,8)}const g=(M,z,k)=>[n+a*M+d*k,u+z,s+r*M+i*k];To(w,[g(-b+.07,.18,-x+.07),g(b-.07,.18,-x+.07),g(b-.07,.18,x-.07),g(-b+.07,.18,x-.07)],[g(-b+.02,p-.16,-x+.02),g(b-.02,p-.16,-x+.02),g(b-.02,p-.16,x-.02),g(-b+.02,p-.16,x-.02)]),Ie(w,n,s,a,r,-b-.02,b+.02,-x-.02,x+.02,u+p-.16,u+p-.08),To(w,[g(-b,p-.08,-x),g(b,p-.08,-x),g(b,p-.08,x),g(-b,p-.08,x)],[g(-b+.1,p,-x+.08),g(b-.1,p,-x+.08),g(b-.1,p,x-.08),g(-b+.1,p,x-.08)]);for(const M of[-1,1])Vt(l,wt(n+a*M*(b-.02),u+p*.56,s+r*M*(b-.02)),wt(n+a*M*(b+.07),u+p*.56,s+r*M*(b+.07)),.032,.028,6);Ie(l,n,s,a,r,-b*.6,b*.6,x+.01,x+.05,u+p-.14,u+p-.1)}function R3(t,o,e,n,s,a){const r=o(t.greenIgloo),h=o(t.base.ironBlack),f=o(t.base.steel),p=gt(e,n);Vt(h,wt(e,p-.08,n),wt(e,p+.1,n),.74,.72,12);const v=[[.08,.73],[.62,.71],[1.08,.63],[1.38,.45],[1.56,.24],[1.64,.08]];for(let d=0;d+1<v.length;d++)Vt(r,wt(e,p+v[d][0],n),wt(e,p+v[d+1][0],n),v[d][1],v[d+1][1],12);Vt(f,wt(e,p+1.63,n),wt(e,p+1.78,n),.06,.04,8);const w=Math.hypot(s,a)||1,l=s/w,c=a/w;Vt(h,wt(e+l*.56,p+1.16,n+c*.56),wt(e+l*.69,p+1.2,n+c*.69),.14,.13,10)}function C3(t,o,e,n,s,a){const r=o(t.base.timberBench),h=o(t.base.ironBlack),f=gt(e,n),p=Math.hypot(s,a)||1,v=s/p,l=a/p,c=-v,d=1.55;for(let i=0;i<4;i++){const u=-.15+i*.105;Ie(r,e,n,l,c,-d*.5,d*.5,u-.044,u+.044,f+.425,f+.458)}for(let i=0;i<3;i++){const u=-.22-i*.025,b=f+.54+i*.115;Ie(r,e,n,l,c,-d*.5,d*.5,u-.016,u+.016,b,b+.088)}for(const i of[-d*.5+.14,d*.5-.14])Ie(h,e,n,l,c,i-.024,i+.024,.15,.2,f-.08,f+.44),Ie(h,e,n,l,c,i-.024,i+.024,-.25,-.2,f-.08,f+.86),Ie(h,e,n,l,c,i-.02,i+.02,-.22,.19,f+.39,f+.43),Ie(h,e,n,l,c,i-.022,i+.022,-.22,.18,f+.61,f+.645),Ie(h,e,n,l,c,i-.018,i+.018,.14,.18,f+.43,f+.62)}function L3(t,o,e,n,s,a){const r=o(t.base.steel),h=o(t.base.ceramicWhite),f=o(t.base.ironBlack),p=o(t.carGlass),v=gt(e,n),w=Math.hypot(s,a)||1,l=s/w,c=a/w,d=c,i=-l,u=3.25;Vt(r,wt(e,v-.15,n),wt(e,v+u,n),.042,.036,10);const b=v+.84,x=v+2.28;Ie(r,e,n,d,i,-.37,.37,.04,.072,b-.02,x+.02),Ie(h,e,n,d,i,-.34,.34,.072,.08,b,x),Ie(h,e,n,d,i,-.34,.34,.032,.04,b,x),Ie(f,e,n,d,i,-.055,.055,.02,.14,v+2.7,v+2.79);const g=v+u;Vt(f,wt(e,g-.02,n),wt(e+l*.42,g+.13,n+c*.42),.034,.028,6);const M=e+l*.44,z=n+c*.44,k=g+.14,m=(y,P,I)=>[M+d*y+l*I,k+P+I*.3,z+i*y+c*I];To(f,[m(-.14,-.025,-.34),m(.14,-.025,-.34),m(.14,-.025,.34),m(-.14,-.025,.34)],[m(-.14,.025,-.34),m(.14,.025,-.34),m(.14,.025,.34),m(-.14,.025,.34)]),To(p,[m(-.12,.025,-.31),m(.12,.025,-.31),m(.12,.025,.31),m(-.12,.025,.31)],[m(-.12,.034,-.31),m(.12,.034,-.31),m(.12,.034,.31),m(-.12,.034,.31)]),To(h,[m(-.1,-.034,.02),m(.1,-.034,.02),m(.1,-.034,.3),m(-.1,-.034,.3)],[m(-.1,-.024,.02),m(.1,-.024,.02),m(.1,-.024,.3),m(-.1,-.024,.3)])}function F3(t,o,e,n,s,a){const r=o(t.base.steel),h=o(t.disabledBlue),f=o(t.sign("wheelchair")),p=gt(e,n),v=Math.hypot(s,a)||1,w=s/v,l=a/v,c=l,d=-w,i=2.15;Vt(r,wt(e,p-.14,n),wt(e,p+i,n),.032,.03,12);const u=.25,b=p+i-.5,x=p+i;Ie(r,e,n,c,d,-u,u,.024,.042,b,x),Ie(h,e,n,c,d,-.242,u-.008,.042,.05,b+.008,x-.008);const g=(z,k,m)=>[e+c*z+w*m,k,n+d*z+l*m],M=u-.008;f.quadUV(g(-M,b+.008,.052),g(M,b+.008,.052),g(M,x-.008,.052),g(-M,x-.008,.052),[0,0],[1,0],[1,1],[0,1])}function N3(t,o){var p;const e=h0(39601),n=o(t.base.bark),s=o(t.base.palmBark),a=o(t.base.timberGreen),r=o(t.base.foliageCore),h=o(t.leaf),f=er(e,.55,(v,w,l,c,d)=>Vt(n,v,w,l,c,d),(v,w,l,c,d,i,u)=>ar(h,v,w,l,c,d,i,u));{const[v,w]=q1,l=.16;bi(r,h,e,v,w,4.45,.85,.78,36,l,.14,.4);const c=En.island.tallPalm;An(s,a,h,e,c.x,c.z,c.height,18);const d=En.island.euphorbia;G3(n,a,e,d.x,d.z,d.height,l);for(const i of En.island.plants){const[u,b]=i.at;Us(s,a,h,e,u,b,i.scale,l)}for(const[i,u,b]of[[v+1.55,w-1.25,.95],[v-1.35,w+1.85,.85],[v+2,w+.15,.8]])Dr(n,h,e,i,u,b,l)}{const v=En.centreRowPalms.items,w=[9.6,10.6,9.1,11,8.6,10.1];for(let k=0;k<Xa.length;k++){const[m,y]=Xa[k],P=(p=v[k])==null?void 0:p.at,I=Number.isFinite(m)?m:P?P[0]:-80,T=Number.isFinite(y)?y:P?P[1]:-30;An(s,a,h,e,I,T,w[k%w.length],16)}Bs(r,h,e,[he(123,-1.35),he(126.2,-1.35),he(129.3,-1.35)],.76,1.24,!1,.56,.16,.44,0),Bs(r,h,e,[he(129,-1.35),he(129,-3.1),he(129,-4.85)],.72,.94,!1,.56,.1,.34,0);const l=As.junctionLawn,[c,d]=he(l.pollardedTree.s,l.pollardedTree.o);q3(n,e,c,d);{const[k,m]=he(129.6,-6.4),y=gt(k,m),P=(A,G,D)=>wt(k+A,y+G,m+D);mo(n,[P(0,-.18,0),P(.05,.55,.04),P(.09,1.25,-.02),P(.02,1.85,-.06)],[.18,.145,.132,.125],12,2,.04,.7);const I=P(.02,1.85,-.06),T=[.2,1.85,3.45,5.05];for(const A of T){const G=S(e,.95,1.35),D=I.clone().add(wt(Math.cos(A)*G*.55,S(e,.45,.72),Math.sin(A)*G*.55)),W=I.clone().add(wt(Math.cos(A)*G,S(e,.95,1.32),Math.sin(A)*G));mo(n,[I,D,W],[.095,.062,.028],8,2),$s(r,W.x,W.y+.12,W.z,.55,.36,.55,8,5);for(let q=0;q<18;q++){const j=q*2.39996+e()*.4,L=S(e,-.25,.85),R=Math.cos(L),V=wt(Math.cos(j)*R,Math.sin(L),Math.sin(j)*R),B=W.clone().addScaledVector(V,S(e,.12,.58)),N=S(e,.24,.36);Ee(h,B,V,N,N*.58,S(e,-1,1),.03,S(e,.38,.78))}}$s(r,k,y+3.2,m,.92,.42,.92,10,6);for(let A=0;A<26;A++){const G=A*2.39996+e()*.35,D=S(e,.15,1.45),W=wt(k+Math.cos(G)*D,y+S(e,2.85,3.68),m+Math.sin(G)*D),q=wt(Math.cos(G)*.75,S(e,.1,.85),Math.sin(G)*.75),j=S(e,.24,.38);Ee(h,W,q,j,j*.56,S(e,-1.1,1.1),.03,S(e,.4,.8))}const[E,_]=he(129.1,-7.2);Os(a,h,e,E,_,.52)}const[i,u]=he(l.featheryTree.s,l.featheryTree.o);Gn(n,h,e,i,u,4.6,2.1,.34,.74,.18,5);const[b,x]=he(l.birdOfParadise.s,l.birdOfParadise.o);Os(a,h,e,b,x,.8);const[g,M]=As.junctionLantern.at,z=Math.max(.14,qr(g,M)+.055-gt(g,M));yi(t,o,g,M,As.junctionLantern.height,z);for(const k of En.westStripTrees.items){const[m,y]=k.at,P=qr(m,y);k.kind==="palm"?An(s,a,h,e,m,y,9.4*k.scale,16,P):Gn(n,h,e,m,y,5.8*k.scale,2.5*k.scale,.26,.64,.19,4,P)}for(const[k,m]of[[10,24],[32,46],[54,68],[82,95]])m1(r,n,h,e,[Wn(k,3.65),Wn(m,3.65)],.55,.65,!1,0,.16,.38,qr)}{const v=o(t.plaster),w=o(t.base.timberDark),l=o(t.base.ironBlack),c=-42.75,d=-41.25,i=7.75,[u,b]=je(0,0),[x,g]=je(0,-1),M=Math.hypot(x-u,g-b)||1,z=(x-u)/M,k=(g-b)/M,m=(G,D)=>{const W=Math.abs(D-G),q=[],j=Math.max(2,Math.round(W/4));for(let N=0;N<=j;N++)q.push(je(ct(G,D,N/j),i));Bs(r,h,e,q,1.04,3.65,!1,0,.1,.42,0);const L=G+.4,R=D-.4;if(R<=L)return;const B=Math.max(2,Math.round((R-L)/1.18)+1);for(let N=0;N<B;N++){const U=B>1?N/(B-1):.5,$=ct(L,R,U),at=N===0||N===B-1,ht=at?.04:S(e,0,.16),[_t,zt]=je($,i+ht),Ut=5.1+.55*Math.sin($*.14+.5)+.32*Math.cos($*.33)+S(e,-.28,.34),Kt=Math.max(4.35,Math.min(6.1,Ut)),t0=at?.6:S(e,.6,.7);j3(r,h,e,_t,zt,Kt,t0,z,k)}};m(-98,c-.38),m(d+.38,-11.2);{const G=je(c,i),D=je(d,i),W=D[0]-G[0],q=D[1]-G[1],j=Math.hypot(W,q)||1,L=W/j,R=q/j,V=je((c+d)*.5,i),B=gt(V[0],V[1]);for(const U of[c-.18,d+.18]){const[$,at]=je(U,i-.1),ht=gt($,at);Ie(v,$,at,L,R,-.18,.18,-.2,.2,ht-.16,ht+2.28),Ie(v,$,at,L,R,-.22,.22,-.24,.24,ht+2.28,ht+2.36)}const N=9;for(let U=0;U<N;U++){const $=ct(-j*.48,j*.48,U/N),at=ct(-j*.48,j*.48,(U+.86)/N);Ie(w,V[0],V[1],L,R,$,at,-.028,.028,B+.05,B+2.02)}Ie(w,V[0],V[1],L,R,-j*.49,j*.49,-.045,.045,B+.35,B+.47),Ie(w,V[0],V[1],L,R,-j*.49,j*.49,-.045,.045,B+1.56,B+1.68),Ie(l,V[0],V[1],L,R,j*.34,j*.46,-.06,.06,B+1.02,B+1.12)}const y=[[-36,7.1,11.6,5.1],[-42.7,-4.6,11,4.7],[-51.9,-20.1,10.6,4.5],[-2.2,48.2,12.4,5.4],[1.8,49,11.4,4.9]];for(const[G,D,W,q]of y)E3(n,h,e,G,D,W,q,.34);for(const G of En.eastRoadTrees.items.slice(0,4)){const[D,W]=G.at;Gn(n,h,e,D,W,9.2*G.scale,3.1*G.scale,.22,.52,.24,5)}const[P,I]=[-100.4,-70.6];An(s,a,h,e,P,I,11.2,18,gt(P,I)+.195);const[T,E]=je(2.6,-5.6),[_,A]=je(8.2,-4.4);An(s,a,h,e,T,E,11.8,18),An(s,a,h,e,_,A,10.6,16)}{const v=Ao.parterre.corners,[w,l,c,d]=v,i=(w[0]+l[0]+c[0]+d[0])/4,u=(w[1]+l[1]+c[1]+d[1])/4,b=l[0]-w[0],x=l[1]-w[1],g=Math.hypot(b,x)||1,M=b/g,z=x/g,k=d[0]-w[0],m=d[1]-w[1],y=Math.hypot(k,m)||1,P=k/y,I=m/y,T=g*.5,E=y*.5,_=(O,ot)=>[i+M*O+P*ot,u+z*O+I*ot],A=Ao.parterre.hedge.inset,G=T-A,D=E-A;m1(r,n,h,e,[_(-G,-D),_(G,-D),_(G,D),_(-G,D)],.55,.65,!0,.04,.14,.36);const[W,q]=Ao.parterre.fountain.centre;bi(r,h,e,W,q,Ao.parterre.innerRingRadius,.36,.48,28,.04,.14,.36);for(const O of[-1,1])for(const ot of[-1,1]){const st=[_(O*(G-1.15),ot*(D-1.25)),_(O*.9,ot*(D-1.25)),_(O*.9,ot*3.8),_(O*(G-1.15),ot*1.6)];m1(r,n,h,e,st,.32,.44,!0,.04,.14,.38);const[rt,kt]=_(O*(G-2),ot*(D-2.3));f.shrub(wt(rt,gt(rt,kt)-.1,kt),O*2+ot,.52,.55,1.68)}const[j,L]=Ao.parterre.nwCorner.topiaryAt,R=gt(j,L);Vt(n,wt(j,R-.14,L),wt(j,R+.55,L),.13,.1,8),Vt(r,wt(j,R+.42,L),wt(j,R+1.38,L),.56,.54,12);for(let O=0;O<18;O++){const ot=O/18*Math.PI*2,st=R+.48+O%3*.32;V1(n,h,e,wt(j,st,L),wt(Math.cos(ot),.25,Math.sin(ot)).normalize(),.52,.22,.12,4,.12,.34)}const[V,B]=Ao.parterre.nwCorner.yuccaAt;Dr(n,h,e,V,B,.72);const N=.18;Bs(r,h,e,[[-50.95,34.25],[-49.35,32.5],[-46.9,31.12],[-45.6,31.72],[-46.55,33.15],[-48.65,34.38],[-50.5,35.12]],.44,.58,!0,N,.12,.38,2),Bs(r,h,e,[[-58.65,32.25],[-57.38,31.75],[-55.62,33.05],[-54.18,34.95],[-54.72,36.08],[-56.65,35.12],[-58.32,33.7]],.44,.58,!0,N,.12,.38,2);for(const O of En.southEnd.plants){const[ot,st]=O.at;O.kind==="norfolk_pine"?D3(n,r,h,e,ot,st,13.5):O.kind==="fan_palm"?Us(s,a,h,e,ot,st,O.scale,N):O.kind==="bird_of_paradise"?Os(a,h,e,ot,st,O.scale*1.12,N):An(s,a,h,e,ot,st,9.2*O.scale,16,gt(ot,st)+N)}Os(a,h,e,-47.4,32.2,1.18,N),Os(a,h,e,-48.6,33.3,1.05,N),Us(s,a,h,e,-49.7,33.6,.88,N),Us(s,a,h,e,-55.4,34.6,.86,N),Dr(n,h,e,-47,32.5,.78,N);const at=Ao.courtyard;Gn(n,h,e,at.shadeTree.at[0],at.shadeTree.at[1],7.4,3.4,.26,.66,.24,5),An(s,a,h,e,at.officePalm.at[0],at.officePalm.at[1],10.6,16);for(const O of at.southPalms)Us(s,a,h,e,O.at[0],O.at[1],O.scale);const[ht,_t]=He.binYard.front,zt=_t[0]-ht[0],Ut=_t[1]-ht[1],Kt=Math.hypot(zt,Ut)||1,t0=zt/Kt,p0=Ut/Kt,At=-.8547,u0=.5191,g0=(O,ot)=>[ht[0]+t0*O+At*ot,ht[1]+p0*O+u0*ot],Nt=gt((ht[0]+_t[0])*.5,(ht[1]+_t[1])*.5),Gt=Nt+2.72;for(const[O,ot]of[[3.75,.34],[10.4,-.32]]){const[st,rt]=g0(O,ot),[kt,nt]=g0(O+.15,ot*.6),[xt,Lt]=g0(O+.3,.02),Dt=wt(st,gt(st,rt)-.16,rt),$t=wt(kt,Nt+1.35,nt),jt=wt(xt,Gt+.12,Lt);mo(n,[Dt,$t,jt],[.09,.068,.05],10,2)}{const[ot,st]=g0(.25,.04);let rt=wt(ot,Gt+.12,st);for(let kt=1;kt<=12;kt++){const nt=ct(.25,13.85,kt/12),[xt,Lt]=g0(nt,.05+.08*Math.sin(nt*1.1)),Dt=wt(xt,Gt+.12+.07*Math.cos(nt*1.4),Lt);Vt(n,rt,Dt,.042,.034,6),rt=Dt}}const w0=36;for(let O=0;O<w0;O++){const ot=O/(w0-1),st=ct(.28,13.82,ot),[rt,kt]=g0(st,.1+.07*Math.sin(st*1.35)),nt=Math.exp(-Math.pow((st-4.8)/2.6,2))*.14,xt=.8+.15*Math.sin(st*.85+.3)+.1*Math.cos(st*1.95-.6)+nt+S(e,-.05,.05),Lt=Math.max(.62,Math.min(1.12,xt)),Dt=S(e,.44,.62);$s(r,rt+At*.06,Gt+Lt*.36,kt+u0*.06,.34,Lt*.42,.34,8,5);for(let jt=0;jt<32;jt++){const Xt=jt*2.39996+e()*.45,Bt=S(e,-.12,.96),x0=Math.cos(Bt),e0=wt(Math.cos(Xt)*x0,Math.sin(Bt),Math.sin(Xt)*x0),Zt=S(e,-.34,.34),l0=S(e,-.32,Dt*.82),I0=S(e,.02,Lt*.92),z0=wt(rt+t0*Zt+At*l0,Gt+I0,kt+p0*Zt+u0*l0),X0=jt%6===0,N0=X0?S(e,.12,.17):S(e,.14,.2);Ee(h,z0,e0,N0,N0*S(e,.62,.78),S(e,-1.3,1.3),N0*.13,X0?S(e,1.06,1.44):S(e,.22,.62))}const $t=.44+.08*Math.sin(st*1.4+.9)+S(e,-.05,.06);for(let jt=0;jt<16;jt++){const Xt=(jt+S(e,.05,.95))/16,Bt=-Xt*$t,x0=ct(.4,.16,Xt)+S(e,-.05,.07),e0=S(e,-.26,.26),Zt=wt(rt+t0*e0+At*x0,Gt+.14+Bt,kt+p0*e0+u0*x0),l0=wt(At*S(e,.32,.78)+t0*S(e,-.45,.45),S(e,-.96,-.22),u0*S(e,.32,.78)+p0*S(e,-.45,.45)),I0=jt%6===1,z0=I0?S(e,.11,.16):S(e,.13,.19);Ee(h,Zt,l0,z0,z0*S(e,.6,.76),S(e,-1.1,1.1),z0*.13,I0?S(e,1.06,1.44):S(e,.22,.6))}for(let jt=0;jt<7;jt++){const Xt=(jt+.5)/7,Bt=wt(rt-At*S(e,.18,.36)+t0*S(e,-.22,.22),Gt+.14-Xt*.36,kt-u0*S(e,.18,.36)+p0*S(e,-.22,.22)),x0=wt(-At*.55+t0*S(e,-.35,.35),S(e,-.75,.15),-u0*.55+p0*S(e,-.35,.35)),e0=jt===0,Zt=S(e,.13,.19);Ee(h,Bt,x0,Zt,Zt*.68,S(e,-1,1),Zt*.12,e0?S(e,1.08,1.42):S(e,.24,.56))}}const s0=He.binStoreDetails.front.shrub;m1(r,n,h,e,[g0(s0.from,.48),g0(s0.to,.48)],s0.depth,s0.height,!1,0,.12,.34);const Yt=He.binStoreDetails.front.planter,[r0,Ht]=g0(Yt.t,.375);f.shrub(wt(r0,Nt+.42,Ht),9.1,Yt.plantHeight,.42,1.24)}{const[v,w]=Po.barriers;ki(t,o,v.pivot,v.restPost,0),v.bollard&&Mi(t,o,v.bollard[0],v.bollard[1],.87),ki(t,o,w.pivot,w.restPost,68);const[l,c]=Lo.lantern.at;yi(t,o,l,c,3.55,.05);{const Yt=Tn.frame.origin,r0=Tn.frame.toward,Ht=ae(Yt,[r0[0]-Yt[0],r0[1]-Yt[1]]),O=(ot,st)=>pt(Ht,ot,1.25);Bs(r,h,e,[O(.85),O(3.55),O(6.2)],.54,.72,!1,.58,.14,.38,0)}{const Yt=Lo.juanGrisMouth.planter,[r0,Ht]=Yt.at,O=gt(r0,Ht);f.climber(wt(r0,O+Yt.height-.12,Ht),wt(r0-.15,O+1.05,Ht-.1),wt(r0-.42,O+1.78,Ht-.2),1.26);for(let ot=0;ot<26;ot++){const st=ot/26,rt=wt(r0-st*.48+S(e,-.18,.18),O+Yt.height+.16+st*1.18,Ht-st*.22+S(e,-.12,.18)),kt=wt(S(e,-.6,.6),S(e,-.35,.75),S(e,.2,.9)),nt=ot%4===0,xt=nt?S(e,.11,.16):S(e,.12,.18);Ee(h,rt,kt,xt,xt*.68,S(e,-1.1,1.1),.02,nt?S(e,1.06,1.44):S(e,.24,.58))}}{Gn(n,h,e,-118.4,-59.1,4.6,2.1,.2,.52,.16,5);const Yt=[[-121.3,-61.35],[-119.9,-62.28],[-118.4,-63.2],[-117.1,-64.15],[-116,-65.05]],[r0,Ht]=Lo.juanGrisMouth.plaque.face;for(let ot=0;ot+1<Yt.length;ot++){const st=Yt[ot],rt=Yt[ot+1],kt=4;for(let nt=0;nt<kt;nt++){const xt=(nt+.5)/kt,Lt=ct(st[0],rt[0],xt)-r0*.14,Dt=ct(st[1],rt[1],xt)-Ht*.14,$t=gt(Lt,Dt)+1.96;$s(r,Lt,$t+.18,Dt,.28,.22,.28,7,4);for(let jt=0;jt<19;jt++){const Xt=jt%4===0,Bt=wt(Lt+S(e,-.35,.35)+r0*S(e,-.22,.28),$t+S(e,-.22,.52),Dt+S(e,-.35,.35)+Ht*S(e,-.22,.28)),x0=wt(r0*S(e,-.2,.85)+S(e,-.4,.4),S(e,-.45,.85),Ht*S(e,-.2,.85)+S(e,-.4,.4)),e0=Xt?S(e,.12,.17):S(e,.13,.2);Ee(h,Bt,x0,e0,e0*.7,S(e,-1.2,1.2),e0*.12,Xt?S(e,1.06,1.44):S(e,.22,.6))}}}const O=[[-122.4,-63.4,8.4],[-120.8,-64.4,7.6],[-119.2,-65.6,9.5],[-117.4,-67,8.9]];for(const[ot,st,rt]of O)An(s,a,h,e,ot,st,rt,16);Gn(n,h,e,-118.2,-66,4.9,2.2,.22,.56,.18,5),Gn(n,h,e,-121.6,-63,4.3,1.9,.24,.58,.16,4)}const d=.195,i=.22;for(const Yt of Lo.planting){const[r0,Ht]=Yt.at;Yt.kind==="bird_of_paradise"?Os(a,h,e,r0,Ht,Yt.scale,d):Yt.kind==="cycad"?Us(s,a,h,e,r0,Ht,Yt.scale*.65,d):Yt.kind==="feathery_tree"?Gn(n,h,e,r0,Ht,5.4*Yt.scale,2.3*Yt.scale,.32,.68,.17,4,gt(r0,Ht)+d):Yt.kind==="bougainvillea"&&f.shrub(wt(r0,gt(r0,Ht)+i-.04,Ht),r0,1.2*Yt.scale,.85*Yt.scale,1.28)}{const Yt=Ci.surfaces.find(ot=>ot.id==="picasso-entry-planter"),r0=(Yt==null?void 0:Yt.outline)??[],Ht=[[-111.24,-62.62,.34],[-111.52,-63.08,.42],[-111.88,-63.52,.4],[-112.22,-64.45,.46],[-112.55,-65.2,.48],[-112.9,-66.15,.46]],O=o(t.base.bark);for(const[ot,st,rt]of Ht){const kt=gt(ot,st)+i;$s(O,ot,kt+.02,st,rt*.92,.075,rt*.92,8,4),$s(r,ot,kt+rt*.32,st,rt*.72,rt*.42,rt*.72,8,5);for(let nt=0;nt<22;nt++){const xt=nt*2.39996+e()*.5,Lt=rt*S(e,.1,.95),Dt=kt+S(e,.05,rt*.88),$t=wt(ot+Math.cos(xt)*Lt,Dt,st+Math.sin(xt)*Lt),jt=wt(Math.cos(xt)*S(e,.35,.95),S(e,.25,.95),Math.sin(xt)*S(e,.35,.95)),Xt=nt%5===0,Bt=Xt?S(e,.09,.14):S(e,.11,.18);Ee(h,$t,jt,Bt,Bt*.72,S(e,-1.1,1.1),.02,Xt?S(e,1.08,1.44):S(e,.16,.56))}}for(const[ot,st]of r0){const rt=ct(ot,-112,.28),kt=ct(st,-64.3,.28);if(Math.hypot(rt- -111.8,kt- -64.1)<.42)continue;const nt=gt(rt,kt)+i;for(let xt=0;xt<8;xt++){const Lt=xt*2.39996+e()*.4,Dt=wt(rt+Math.cos(Lt)*.14,nt+S(e,.04,.18),kt+Math.sin(Lt)*.14),$t=wt(Math.cos(Lt)*.7,S(e,.3,.9),Math.sin(Lt)*.7),jt=S(e,.1,.16);Ee(h,Dt,$t,jt,jt*.7,S(e,-1,1),.018,xt===0?S(e,1.1,1.42):S(e,.18,.54))}}}for(const Yt of Zi)W3(t,o,Yt);const[u,b]=Po.southRow.points,x=ae(u,[b[0]-u[0],b[1]-u[1]]),[g,M]=pt(x,6.35,2.05);F3(t,o,g,M,-x.cx,-x.cz);const[z,k]=pt(x,-1.55,1.85);Mi(t,o,z,k,.87);const[m,y]=Ao.parterre.nwCorner.benchAt;C3(t,o,m,y,-.85,.52);const[P,I]=Ao.parterre.nwCorner.signAt;L3(t,o,P,I,-.52,-.85);const[T,E]=He.binYard.front,_=E[0]-T[0],A=E[1]-T[1],G=Math.hypot(_,A)||1,D=_/G,W=A/G,q=He.frame.east,j=gt((T[0]+E[0])*.5,(T[1]+E[1])*.5)+.02,L=He.binStoreDetails.containers,[R,V,B]=L.size;for(let Yt=0;Yt<L.count;Yt++){const r0=ct(L.from,L.to,Yt/Math.max(1,L.count-1)),Ht=T[0]+D*r0+q[0]*L.inward,O=T[1]+W*r0+q[1]*L.inward;v1(t.yellowBin,t,o,Ht,O,D,W,R,V,B,j)}{const Yt=o(t.base.ironBlack),r0=o(t.base.ceramicWhite),Ht=He.binStoreDetails.inside.lantern,O=-11.5+Ht.fromNorthWall,[ot,st]=je(O,-.14),[rt,kt]=je(O,-.14-Ht.out),nt=Math.min(j+Ht.y,j+2.35);Ie(Yt,ot,st,D,W,-.05,.05,-.02,.02,nt-.34,nt+.08),Vt(Yt,wt(ot,nt,st),wt(rt,nt,kt),.018,.016,6),Vt(Yt,wt(ot,nt-.3,st),wt(ct(ot,rt,.72),nt,ct(st,kt,.72)),.013,.012,5),Vt(Yt,wt(rt,nt,kt),wt(rt,nt+.08,kt),.04,.1,6),Vt(r0,wt(rt,nt+.08,kt),wt(rt,nt+.32,kt),.1,.15,6),Vt(Yt,wt(rt,nt+.32,kt),wt(rt,nt+.48,kt),.19,.02,6)}const N=[-34.24,9.81],U=[-5.33,43.75],$=Math.hypot(U[0]-N[0],U[1]-N[1])||1,at=(U[0]-N[0])/$,ht=(U[1]-N[1])/$,_t=-ht,zt=at,Ut=(Yt,r0)=>[N[0]+at*Yt+_t*r0,N[1]+ht*Yt+zt*r0];for(const Yt of[17.4,19.3]){const[r0,Ht]=Ut(Yt,1.05);R3(t,o,r0,Ht,_t,zt)}const[Kt,t0]=Ut(21.4,1);v1(t.disabledBlue,t,o,Kt,t0,at,ht,1.32,1.04,1.44);const[p0,At]=Ut(23.1,1);v1(t.yellowBin,t,o,p0,At,at,ht,1.32,1.04,1.44);const[u0,g0,Nt]=Ca.containers.size,Gt=Math.atan2(49.6-48.9,-6.6- -8),w0=Math.cos(Gt),s0=Math.sin(Gt);for(const[Yt,r0]of Ca.containers.centres)v1(t.greyBin,t,o,Yt,r0,w0,s0,u0,g0,Nt);{const[Yt,r0]=Kr,Ht=gt(Yt,r0),O=o(t.blueBollard),ot=o(t.base.ironBlack);U1(ot,Yt,Ht,r0,[[.152,-.14],[.15,.012],[.144,.03],[.132,.04]],20,1,.2);const st=.78,rt=.136;U1(O,Yt,Ht,r0,[[rt,.015],[rt,st*.36],[rt,st*.52],[rt,st*.64],[rt,st*.8],[rt,st-.048],[rt*.94,st-.024],[rt*.72,st-.008],[rt*.36,st],[0,st+.004]],20,1,st);const kt=Fn.eastTerrace.ring,nt=kt[3],xt=kt[4],Lt=xt[0]-nt[0],Dt=xt[1]-nt[1],$t=Math.hypot(Lt,Dt)||1,jt=Lt/$t,Xt=Dt/$t,Bt=-Xt,x0=jt,e0=(gt(nt[0],nt[1])+gt(xt[0],xt[1]))*.5,Zt=e0+3.6,l0=[.81,.84,.87,.9,.93,.955,.98];for(let it=0;it<l0.length;it++){const Ct=l0[it],Jt=nt[0]+Lt*Ct+Bt*1.45,v0=nt[1]+Dt*Ct+x0*1.45,d0=wt(Jt,Zt+S(e,.05,.28),v0),k0=S(e,.85,1.55),we=S(e,.25,.82),ie=S(e,-.4,.4),re=wt(Jt+Bt*k0*.52+jt*ie*.5,d0.y-we*.32,v0+x0*k0*.52+Xt*ie*.5),U0=wt(Jt+Bt*k0+jt*ie,Math.max(e0+2.65,d0.y-we),v0+x0*k0+Xt*ie);mo(n,[d0,re,U0],[.016,.01,.005],6,2);for(let Q0=0;Q0<18;Q0++){const me=.16+.84*(Q0/17),ue=me<.5?d0.clone().lerp(re,me*2):re.clone().lerp(U0,(me-.5)*2),ke=Q0%2===0?1:-1,De=wt(Bt*S(e,.45,.9)+jt*ke*S(e,.25,.72),S(e,-.75,.15),x0*S(e,.45,.9)+Xt*ke*S(e,.25,.72)),_e=S(e,.12,.19);Ee(h,ue,De,_e,_e*S(e,.24,.34),S(e,-.9,.9),.014,S(e,.34,.68))}}{const it=nt[0]+Lt*.68-Bt*2.8,Ct=nt[1]+Dt*.68-x0*2.8;Gn(n,h,e,it,Ct,7.6,2.5,.1,.34,.24,5)}const I0=$r.points,z0=I0[1],X0=I0[2],N0=X0[0]-z0[0],o0=X0[1]-z0[1],S0=Math.hypot(N0,o0)||1,P0=N0/S0,b0=o0/S0,M0=b0,W0=-P0,V0=1.95;for(let it=0;it<12;it++){const Ct=ct(.42,.94,it/11),Jt=z0[0]+N0*Ct-M0*.48,v0=z0[1]+o0*Ct-W0*.48,k0=gt(Jt,v0)+V0,we=S(e,.32,.86),ie=wt(Jt+M0*.26,k0+we*.55,v0+W0*.26);Vt(n,wt(Jt,k0-.5,v0),ie,.022,.01,5);for(let re=0;re<14;re++){const U0=re*2.39996+e()*.5,Q0=wt(Jt+P0*S(e,-.35,.35)+M0*S(e,-.05,.42),k0+S(e,-.04,we),v0+b0*S(e,-.35,.35)+W0*S(e,-.05,.42)),me=wt(M0*S(e,.2,.85)+P0*Math.cos(U0)*.55,S(e,.15,.95),W0*S(e,.2,.85)+b0*Math.cos(U0)*.55),ue=re===0&&it%2===0,ke=S(e,.11,.18);Ee(h,Q0,me,ke,ke*S(e,.42,.64),S(e,-1,1),.018,ue?S(e,1.08,1.42):S(e,.18,.58))}}}}}function V3(t,o){const e=new no;e.name="X3";const n=_3(t),s=new Map;function a(r){let h=s.get(r);return h||(h=new L0,s.set(r,h)),h}P3(n,a,o),k3(n,a),N3(n,a);for(const[r,h]of s){if(h.vertexCount===0)continue;const f=new H0(h.build(),r);f.receiveShadow=!0,f.castShadow=r!==o&&r!==n.asphalt&&r!==n.asphaltStripe&&r!==n.disabledBlue&&r!==n.laneConcrete&&r!==n.gravel&&r!==n.sea&&r!==n.castIronGrate&&r.name!=="x3-plaster-clean",f.name="X3-"+(r.name||"mesh"),e.add(f)}return e}function U3(t,o){const e=h0(2446),n=o(t.bark),s=o(q0({key:"e1-garden",params:{side:lo},translucency:!0,surface:`PS pilotSurface(vec3 wp,vec2 uv,vec3 n){
      PS s=newPS();
      s.albedo=mix(vec3(.018,.068,.012),vec3(.16,.31,.035),vPSeed);
      if(vPSeed>1.)s.albedo=vec3(.73,.038,.185);
      s.trans=.32;s.rough=.64;return s;
    }`})),a=er(e,.65,(l,c,d,i,u)=>Vt(n,l,c,d,i,u),(l,c,d,i,u,b,x)=>{const g=new tt(-Math.sin(c),0,Math.cos(c)).multiplyScalar(i*.5),M=l.clone().add(new tt(Math.cos(c)*d,u-b,Math.sin(c)*d)),z=l.clone().lerp(M,.48);z.y+=b*.26,s.seed=x,s.quad(ge(l),ge(z.clone().add(g)),ge(M),ge(z.sub(g)))}),{pollardedTree:r,floweringShrub:h,lantern:f}=As.furtherNorthLawn,p=O0(r.s,r.o,le+1.78);Vt(n,O0(r.s,r.o,le),p,.21,.16,9);for(let l=0;l<7;l++){const c=O0(r.s+.48*Math.cos(l*2.4),r.o+.46*Math.sin(l*2.4),le+2.25+e()*.44);Vt(n,p,c,.11,.064,8),a.shrub(c,l,.42,.21)}a.shrub(O0(h.s,h.o,le),h.s,h.height,h.radius,1.2);for(const l of[-1,1])a.climber(O0(104.2+l*.83,-4.35,le),O0(104.2+l*.76,-4.38,1.43),O0(104.2+l*1.63,-4.39,1.83),1.25);const v=o(t.ironGreen);Vt(v,O0(f.s,f.o,le),O0(f.s,f.o,f.height+le),.048,.033,10),Vt(v,O0(f.s,f.o,f.height+le),O0(f.s,f.o,f.height+le+.08),.09,.2,8),Vt(o(t.ceramicWhite),O0(f.s,f.o,f.height+le+.08),O0(f.s,f.o,f.height+le+.35),.15,.21,8),Vt(v,O0(f.s,f.o,f.height+le+.35),O0(f.s,f.o,f.height+le+.55),.26,.017,8);const w=o(t.timberGreen);for(const l of As.candelabraCacti.items){const c=O0(l.s,l.o,.88);Vt(n,O0(l.s,l.o,-.36),c,l.trunkRadius,l.trunkRadius*.68,9);for(let d=0;d<22;d++){const i=d*2.4,u=(.12+.32*e())*l.spread,b=l.s+Math.cos(i)*u,x=l.o+Math.sin(i)*u*.68,g=O0(b,x,1.5+e()*.61),M=O0(b,x,l.height-.9*e());Vt(w,c,g,.105,.086,6),Vt(w,g,M,.091,.045,6);const z=O0(b+.19*Math.cos(i),x+.19*Math.sin(i),g.y+.35);Vt(w,g,z,.071,.056,6),Vt(w,z,O0(b+.19*Math.cos(i),x+.19*Math.sin(i),M.y-.26),.055,.027,6)}}return a}function $3(t,o){const e=new no;e.name="E1";const n=new Map;function s(d){return n.has(d)||n.set(d,new L0),n.get(d)}function a(d,i,u){const[b,x]=he(d,i);return[b,u,x]}function r(d,i,u,b,x,g,M,z=M){wo(s(d),[a(i,b,M),a(i,x,M),a(u,x,z),a(u,b,z)],0,g)}const h=s(o),f=[[na,0],[na+.5,-.012],[90.8,-.012],[93.1,le-.014],[fa,le-.014]];for(let d=1;d<f.length;d++){const[i,u]=f[d-1],[b,x]=f[d];h.quad(a(i,-6,0),a(i,-5,u),a(b,-5,x),a(b,-6,0)),h.quad(a(i,-5,u),a(i,2,u),a(b,2,x),a(b,-5,x)),h.quad(a(i,2,u),a(i,3,0),a(b,3,0),a(b,2,x))}r(t.stucco,97.58,108.64,.856,2.1,-.4,.002);const p=S2();r(p,na,_a,-.95,.95,-.4,0),r(p,_a,Na,Aa,.95,-.4,0,le);for(const[d,i]of[_a,bs[1],bs[0]].entries()){const u=[bs[1],bs[0],Na][d],b=Zs((i+u)/2,-.4);r(t.stucco,i,u,-.95,Aa,-.4,b-.032);const x=d===2?u:u-.085;r(p,i,x,-.95,Aa,b-.032,b),x<u&&r(t.junctionStone,x,u,-.95,Aa,b-.032,b)}r(p,Na,96.6,-.95,.95,-.4,le),r(p,94.6,96.6,-2,-.95,-.4,le),r(p,96.6,fa,-.95,.95,-.4,le),r(t.lawn,96.6,110.75,-4.8,-.95,-.4,le);const v=ur.gardenWall;r(t.stucco,...Hs(v.s),-4.76,-4.54,-.4,le+v.heightStart,le+v.heightEnd),r(t.stucco,...Hs(v.s),-4.23,-4.07,-.4,le+.15,le+.38),r(t.stucco,na,78.2,1.25,1.45,-.4,1.85),r(t.stucco,78.2,93,1.25,1.45,-.4,2.1,2.1+Zs(93,.6));for(const d of[83.5,90]){r(t.timberDark,d-.47,d+.47,1.2,1.26,0,1.89);for(let i=0;i<8;i++)r(t.timber,d-.45+i*.114,d-.344+i*.114,1.18,1.21,.02,1.86)}for(let d=0;d<24;d++){const i=v.door.s-.575+d*.048,u=b=>Math.sqrt(Math.max(0,b*b-(i+.024-v.door.s)**2));r(t.painted,i,i+.048,-4.55,-4.46,le,le+1.58+u(.58)),Math.abs(i+.024-v.door.s)<.46&&r(t.timberDark,i,i+.047,-4.47,-4.44,le,le+1.49+u(.46))}const w=U3(t,s);for(const d of vc.planters){const[i,u]=d.s;if(i<71||u>fa)continue;const[b,x]=[...d.o].sort((z,k)=>z-k),g=z=>Math.max(Zs(z,b),Zs(z,x),Zs(z,.5))+d.height,M=[i,_a,...bs.slice().reverse(),u].filter(z=>z>=i&&z<=u);for(let z=1;z<M.length;z++){const k=M[z-1],m=M[z];r(t.painted,k,m,b,x,-.4,g(k),g(m));const y=Math.min(.055,(x-b)*.2);r(t.soil,k+.025,m-.025,b+y,x-y,-.38,g(k)+.006,g(m)+.006);const P=d.height>.3||d.id==="cervantes-alberto-corner-bed";P&&d.coping!=="brick"&&r(t.foliageCore,k+.008,m-.008,b+.074,x-.074,Math.min(g(k),g(m)),g(k)+.89,g(m)+.89);const I=Math.ceil((m-k)/.5);for(let T=0;T<I;T++){const E=(T+.5)/I,_=k+(m-k)*E,A=O0(_,(b+x)/2,g(k)*(1-E)+g(m)*E);w.shrub(A,_,d.coping==="brick"?.36:P?1.16:.44,Math.min(.315,(x-b)*.4),P?0:1.25)}}d.coping==="brick"&&r(t.terracotta,i,u,b-.015,b+.135,g(i),g(i)+.038)}const l=ur.seatPillar;r(t.stucco,...Hs(l.s),-1.8,-.95,-.4,le+l.seatHeight),r(t.stucco,...Hs(l.s),-1.8,-1.37,le+l.seatHeight,le+l.pillarHeight),r(t.stucco,118.56,119.29,-1.8,-1.37,le+l.pillarHeight,le+l.crestHeight),r(t.painted,119.4,119.426,-1.753,-1.412,le+.54,le+1.28),r(t.coping,119.426,119.431,-1.723,-1.442,le+.57,le+1.25),r(t.ceramicBlue,118.82,119.03,-1.37,-1.346,le+1.15,le+1.36);const c=ur.brickSteps;for(let d=0;d<c.risers;d++){const i=-.95-d*.28,u=le+c.totalRise*(d+1)/c.risers;r(t.painted,...Hs(c.s),i-.28,i,-.4,u-.036);for(let b=0;b<6;b++){const x=c.s[0]+b*.126;r(t.terracotta,x,x+.124,i-.28,i+.015,u-.036,u)}}r(t.terracotta,...Hs(c.s),-2.18,-1.79,-.4,le+c.totalRise);for(const[d,i]of n){const u=new H0(i.build(),d);u.receiveShadow=!0,u.castShadow=d!==o,u.name="E1-"+d.name,e.add(u)}return e.add(V3(t,o)),e}function Hs(t){return[t[0],t[1]]}function B3({x0:t,x1:o,z0:e,z1:n}){const[s,a]=he(71.7,-6),[r,h]=he(123,-6),[f,p]=he(123,3),[v,w]=he(71.7,3),l=Math.min(n,po.z1),c=new Jn([[t,-n],[t,-e],[-118,-e],[r,-h],[s,-a],[v,-w],[f,-p],[-84,-34],[-84,-l],[o,-l],[o,-n]].map(([d,i])=>new Me(d,i)));return new gl(c).rotateX(-Math.PI/2)}function O3(t){const o=new no;o.name="D2";const e=q0({key:"dali-asphalt",surface:`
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
}`}),n=new Map;function s(x){return n.has(x)||n.set(x,new L0),n.get(x)}function a(x,g,M=Kn(x)){const[z,k]=Ss(x,g);return[z,M,k]}const r=[[-70,2],[-2,2],[...Zn(...he(2,-1.03))],[...Zn(...he(2,1.03))],[2,6.49],[44,6.49],[...Zn(...kn(0,-1))],[...Zn(...kn(0,1))],[...Zn(...kn(0,3.6))],[51,2],[105,2]];for(let x=1;x<r.length;x++){const[g,M]=r[x-1],[z,k]=r[x];s(e).quadUV(a(g,-2.4),a(z,-2.4),a(z,k),a(g,M),[g,-2.4],[z,-2.4],[z,k],[g,M]),s(t.stucco).quad(a(g,M),a(z,k),a(z,k,0),a(g,M,0))}function h(x,g,M,z,k,m,y){const[P,I]=Ss((g+M)/2,(z+k)/2);s(x).obox(P,I,D1.ax,D1.az,M-g,k-z,m,y)}for(let x=-70;x<105;x++){const g=Kn(x);h(t.painted,x,x+1,-2.46,-2.19,0,g+.12),h(t.stucco,x,x+1,-2.65,-2.4,g+.1,g+.42),h(t.foliageCore,x,x+1,-3.8,-2.36+.035*Math.sin(x*2),g+.4,g+1.96+.05*Math.sin(x))}const f=h0(2269),p=new yc(new on(1,1),t.foliageCore,352),v=new wl;for(let x=0;x<16;x++){const g=-64+x*11+f()*3,M=6+f()*5;h(t.bark,g-.17,g+.17,-5.78,-5.44,0,M);for(let z=0;z<22;z++){const k=z*2.4,[m,y]=Ss(g+Math.min(2.4,z*.23)*Math.sin(k),-5.6+Math.min(2.4,z*.23)*Math.cos(k));v.position.set(m,M-1.6+f()*3.6,y),v.scale.set(1.1+f(),1.35+f()*1.7,1.1+f()),v.rotation.set(.22*f(),k,.33*f()),v.updateMatrix(),p.setMatrixAt(x*22+z,v.matrix)}}p.name="D2-west-screen",p.castShadow=p.receiveShadow=!0,o.add(p);for(const[x,g]of[[-160,-24],[50,180]])s(t.lawn).quad(a(x,-35,-.12),a(g,-35,-.12),a(g,48,-.12),a(x,48,-.12));for(const[x,g]of[[-70,-2],[51,105]])s(t.lawn).quad(a(x,2),a(g,2),a(g,6.5),a(x,6.5));for(const x of[-69,103])h(t.lawn,x-1,x+1,2,14,0,.78),h(t.foliageCore,x-1,x+1,2,14,.79,2.55);for(let x=2;x<44;x++){const g=Kn(x);if(h(t.painted,x,x+1,6.46,6.58,0,g+.1),x>=3&&x<40){const M=z=>Kn(z)-.23*Ue((35.5-z)/16,0,1);wo(s(t.lawn),[a(x,6.58,g+.04),a(x+1,6.58,Kn(x+1)+.04),a(x+1,9.1,M(x+1)),a(x,9.1,M(x))],0,0)}}for(const[x,g]of[[-186.42,86.57],[-178.4,102.68],[-173.2,113.1]]){const[M]=Zn(x,g),z=6.78,k=Kn(M);h(t.stucco,M-.14,M+.14,z-.14,z+.14,k-.04,k+.052);const m=(y,P,I,T)=>h(y,M-P,M+P,z-P,z+P,k+I,k+T);m(t.ironBlack,.1,0,.29),m(t.ironBlack,.049,.27,2.65),m(t.ironBlack,.17,2.65,2.72),m(t.lanternPane,.135,2.72,3.09);for(const y of[-.14,.14])for(const P of[-.14,.14])h(t.ironBlack,M+y-.013,M+y+.013,z+P-.013,z+P+.013,k+2.72,k+3.09);m(t.ironBlack,.2,3.09,3.15),m(t.ironBlack,.13,3.15,3.2)}for(const x of[-1,1]){const g=(P,I,T)=>{const[E,_]=he(P,I*x);return[E,T,_]},M=x<0?-2:2,z=g(2,1.08,.87),k=g(6.4,1.1,.94),m=a(M,6.49,.89),y=a(M,2,.87);if(x>0){const P=g(6.4,2.22,.938);wo(s(t.lawn),[z,m,P,k],0,0)}else wo(s(t.lawn),[y,z,k,m],0,0)}const[w,l]=Vn,c=s(p2());function d(x,g,M=t2(x,g)){const[z,k]=kn(x,g);return[z,M,k]}const i=s(t.painted),u=s(Dc()),b=[1,1.07,1.14,1.21,1.28,1.35,1.42,1.49,1.56,3.6,5.3];for(let x=1;x<b.length;x++){const g=b[x-1],M=b[x],z=j1(g),k=j1(M);if(c.quadUV(d(z,g),d(k,M),d(l,M),d(l,g),[z,g],[k,M],[l,M],[l,g]),M<=3.6){const m=(y,P)=>d(y,P,.88-.001*y);u.quad(m(ga,g),m(ga,M),m(k,M),x===1?m(k,M):m(z,g))}for(const[m,y]of[[z-.1,k-.1],[l,l]]){const P=(I,T)=>d(I,T,.93);i.quad(P(m,g),P(y,M),P(y+.1,M),P(m+.1,g)),i.quad(d(m,g,0),d(y,M,0),P(y,M),P(m,g)),i.quad(P(m+.1,g),P(y+.1,M),d(y+.1,M,0),d(m+.1,g,0)),x===1&&i.quad(d(m,g,0),P(m,g),P(m+.1,g),d(m+.1,g,0)),x===b.length-1&&i.quad(P(y,M),d(y,M,0),d(y+.1,M,0),P(y+.1,M))}}wo(s(t.lawn),[d(0,5.3,.41),d(0,10,.41),d(2.9,10,.41),d(2.9,5.3,.41)],0,0),wo(s(t.lawn),[d(0,3.6,.83),d(0,5.3,.83),d(w-.1,5.3,.83),d(w-.1,3.6,.83)],0,0),s(t.stucco).quad(d(w,5.3),d(w,5.3,0),d(l,5.3,0),d(l,5.3)),u.quad(d(0,3.6,.88),d(0,3.6,0),d(w-.1,3.6,0),d(w-.1,3.6,.88)),u.quad(d(0,1,0),d(0,3.6,0),d(0,3.6,.88),d(0,1,.88));for(const[x,g]of n){const M=new H0(g.build(),x);M.name="D2-"+x.name,M.receiveShadow=!0,M.castShadow=x!==e&&g!==c,o.add(M)}return o}function H3(t,o,e,n){const s=t.outline,a=s.length;function r(x,g){return s.map(([M,z],k)=>{const m=s[(k+a-1)%a],y=s[(k+1)%a],[P,I]=Rn(M-x*Math.sign(y[1]-m[1]),z+x*Math.sign(y[0]-m[0]));return[P,g,I]})}const h=t.height,f=t.wall,p=h-.052,v=r(.012,0),w=r(.012,h-.04),l=r(0,h-.04),c=r(0,h),d=r(f,h),i=r(f,p);function u(x,g,M){for(let z=0;z<a;z++){const k=(z+1)%a;x.quad(g[z],M[z],M[k],g[k])}}u(o,v,w),u(e,w,l),u(e,l,c),u(e,c,d),u(o,d,i);function b(x,g,M){const z=g.map(k=>x.vertex(k,[0,M,0],k[0],k[2]));for(const[k,m,y]of Cs.triangulateShape(g.map(([P,,I])=>new Me(P,I)),[]))x.tri(z[k],z[M>0?y:m],z[M>0?m:y])}return b(n,i,1),b(o,v,-1),p}function Y3(t,o,e,n){const{width:s,bottom:a,height:r,projection:h,bars:f,mid:p,frame:v}=t;function w(i,u,b,x,g,M,z){const k=(m,y)=>{const[P,I]=pt(v,p+m,-y);return[P,z,I]};wo(i,[k(u,g),k(u,x),k(b,x),k(b,g)],z-M)}const l=s/2,c=h,d=a+r;w(n,-l-.07,l+.07,0,c+.035,a-.055,a),w(o,-l,l,0,.038,a,d);for(const i of[-l,0,l])w(o,i-.025,i+.025,.038,.073,a,d);for(let i=a+.045;i<d-.05;i+=.088)for(const u of[-1,1]){const b=u*l/2;w(o,b-l/2+.028,b+l/2-.028,.038,.06,i,i+.078)}for(let i=0;i<f;i++){const u=-l+i*s/(f-1);w(e,u-.012,u+.012,c-.012,c+.012,a,d)}for(const i of[-1,1]){const u=i*l;w(e,u-.012,u+.012,c/2-.012,c/2+.012,a,d);for(const b of[a+.04,a+.48,d-.1])w(e,u-.016,u+.016,.065,c-.012,b,b+.03)}for(const i of[a+.04,a+.48,d-.1])w(e,-l-.025,l+.025,c+.012,c+.04,i,i+.03)}function X3(t,o){const e=new no;e.name="MP2";const n=new Map;function s(v){return n.has(v)||n.set(v,new L0),n.get(v)}const a=new L0,r=s("bark");function h(v,w,l,c,d,i,u){const b=new tt(Math.cos(w),0,Math.sin(w)),x=new tt(-b.z,0,b.x);a.seed=u;const g=(M,z)=>ge(v.clone().addScaledVector(b,l*M).addScaledVector(x,c*z).add(new tt(0,d*M-i*M*M-.26*c*Math.abs(z),0)));for(const M of[-1,1])a.quad(g(0,0),g(.48,0),g(.48,M),g(0,M*.03)),a.quad(g(.48,0),g(1,0),g(1,M*.035),g(.48,M))}for(const v of eh){const w=H3(v,s("stucco"),s("coping"),s("soilMound")),l=v.planting;for(let c=0,d=l.along[0];d<=l.along[1]+1e-6;d+=l.spacing,c++){const i=h0(Dn(v.id+"-"+c)),[u,b]=Rn(d,l.across),x=new tt(u,w-.009,b);if(l.kind==="mixed"&&c%2)for(let g=0;g<30;g++)h(x,g*2.4,.09+.16*i(),.012+.015*i(),.34+.37*i(),.075+.22*i(),.35+.35*i());else{const g=er(i,o,(z,k,m,y,P)=>Vt(r,z,k,m,y,P),h),M=l.scale*(v.id==="south-lane-right-far-bed"&&c===0?.42:.68);g.shrub(x,i()*6.28,l.scale*l.heightScale*(.93+.16*i()),M)}}}for(const v of Ji)Y3(v,s("timberDark"),s("ironBlack"),s("terracotta"));const f=q0({key:"MP2-leaf",translucency:!0,surface:`
 PS pilotSurface(vec3 wp,vec2 uv,vec3 wn){
   PS s=newPS();
   float tone=clamp(vPSeed+.17*vnoise(wp*42.),0.,1.);
   s.albedo=mix(vec3(.025,.082,.016),vec3(.27,.405,.062),tone);
   s.trans=.55; s.rough=.67;
   return s;
 }`});f.side=lo;function p(v,w,l){const c=new H0(w.build(),l);c.name="MP2-"+v,c.castShadow=c.receiveShadow=!0,e.add(c)}p("leaves",a,f);for(const[v,w]of n)p(v,w,t[v]);return e.userData.dispose=()=>{e.removeFromParent();for(const v of e.children)v instanceof H0&&v.geometry.dispose();f.dispose()},e}const I2=t=>{const o=J2.surfaces.find(e=>e.id===t);if(!o)throw Error("Missing middle pool surface: "+t);return o},jc=t=>{const o=I2(t),e=o.outline;return o.hard?e:Q2(e,!0,o.corners??.3,o.corners??.3)},zi=t=>[...t,t[0]],rr=I2("middle-pool-north-path"),Wc=rr.lines.map(t=>Li(t)),Rc=rr.width/2,Z3=K2(Wc.map(t=>Fi(t,Rc)),rr.joins,.2),K3=Br.difference([zi(jc("middle-pool-north-lawn"))],[zi(Tc)]).map(t=>t.map(o=>o.slice(0,-1))),J3=jc("middle-pool-north-garden"),Q3=jc("middle-pool-north-front-patio"),td=(t,o)=>Wc.some(e=>$o(t,o,e)<Rc-.12),vs=Ja.terraces.find(t=>t.id==="middle-pool-north-terrace"),sn={ring:vs.outline,level:vs.rise,wall:vs.outline.slice(0,vs.planting.edges.length+1),wallHeight:vs.face.height,wallThickness:vs.face.thickness};function ed(t,o,e){const n=[];let s=0;return t.forEach((a,r)=>{r&&(s+=Math.hypot(a[0]-t[r-1][0],a[1]-t[r-1][1])),s>=o&&s<=e&&n.push(a)}),n}function _2(t,o){const e=P1(t,o),n=P1(t,-o);return e[e.length>>1][1]<n[n.length>>1][1]?e:n}const od=rr.edges.filter(t=>t.kind==="hedge").map(t=>({line:_2(ed(Wc[t.line],t.span[0],t.span[1]),Rc+t.width/2),height:t.height,depth:t.width})),nd={line:_2(sn.wall,vs.planting.inset),height:sn.wallHeight+.45,depth:.8},sd=[...od,nd].flatMap(({line:t,height:o,depth:e})=>{const n=Math.max(1,Math.round(1/Math.hypot(t[1][0]-t[0][0],t[1][1]-t[0][1]))),s=t.filter((a,r)=>r%n===0||r===t.length-1);return s.slice(1).map((a,r)=>{const h=s[r],f=Math.hypot(a[0]-h[0],a[1]-h[1]),p=(a[0]-h[0])/f*.15,v=(a[1]-h[1])/f*.15,w=r===0?0:1,l=r===s.length-2?0:1;return{from:[h[0]-p*w,h[1]-v*w],to:[a[0]+p*l,a[1]+v*l],height:o,depth:e}})}),cr={sides:[{id:"middle-pool-north-front-patios",name:"Middle pool · front patios of the north row",confidence:"estimated",front:[[-138.19,80.85],[-127.16,74.08]],evidence:["IMG_2193.jpg","IMG_2194.jpg","IMG_2341.jpg","IMG_2505.jpg","IMG_2679.jpg"],trust:"Photographed: tiled patios against the houses with tables, chairs and parasols, a tall hedge between neighbours, lawn in front, two feathery trees just behind the hedge, and a low curving white wall under that hedge. Estimated: patio depth, where each piece stands and the line of the wall (about 1 m), from the photos and the aerial. The floor is drawn level with the doors; the laser survey has this ground 0.3-0.6 m higher.",level:.02,patios:[],lawns:[],walls:[],hedges:[{from:[.5,.5],to:[.5,2.6],height:1.3,depth:.6},{from:[6.1,.5],to:[6.1,3],height:1.5,depth:.75}],trees:[{at:[6.6,4.9],height:6.2,crown:3.4,lean:[.05,-.15]},{at:[8.6,5.7],height:6.6,crown:3.6,lean:[-.1,.5]}],furniture:[{kind:"table",at:[3.3,1.55],turn:.1,chairs:4,wood:!0},{kind:"parasol",at:[3.3,1.55],color:"white"},{kind:"parasol",at:[5.2,.7],color:"white",closed:!0},{kind:"table",at:[8.9,1.6],turn:-.15,chairs:4,wood:!0},{kind:"parasol",at:[8.9,1.6],color:"dark"},{kind:"recliner",at:[10.9,4.3],turn:1.2}]},{id:"middle-pool-west-front-patios",name:"Middle pool · front patios of the west row",confidence:"estimated",front:[[-139.37,101.67],[-146.12,90.6]],evidence:["IMG_2245.jpg","IMG_2246.jpg","IMG_2247.jpg","IMG_2505.jpg","IMG_2679.jpg","IMG_2680.jpg"],trust:"Photographed: raised, stone-paved patios behind the planter, up to the arched doors, with cream and white parasols, a table and grey reclining chairs. Estimated: their edges and where each piece stands (about 1 m). The 0.5 m level is that of the side steps that lead up to them.",level:.515,patios:[{paving:"stone",ring:[[1,-.8],[12.95,-.8],[12.95,0],[17.4,0],[17.4,2.3],[11.8,2.3],[11.8,3.4],[9.8,3.4],[9.5,5.4],[1.1,4.4],[1,3]]}],lawns:[],walls:[],hedges:[{from:[7.6,.5],to:[7.6,3],height:1.2,depth:.6},{from:[12.2,2.75],to:[17.2,2.75],height:.75,depth:.7}],trees:[],furniture:[{kind:"table",at:[5.4,2.4],turn:.2,chairs:4,wood:!0},{kind:"parasol",at:[5.4,2.4],color:"cream"},{kind:"parasol",at:[8.7,1.2],color:"white",closed:!0},{kind:"recliner",at:[2,3.2],turn:1.35},{kind:"recliner",at:[3.5,3.5],turn:1.75}]},{id:"middle-pool-east-front-patio",name:"Middle pool · front patio beside the east gate",confidence:"estimated",front:[[-113.25,84.44],[-108.69,92.14]],evidence:["IMG_2193.jpg","IMG_2194.jpg","IMG_2195.jpg","/map/ground.jpg"],trust:"Photographed: a clipped hedge in front of the house behind the pool-side one, a dark leaning feathery tree beside the gate, a thick pollarded tree at the south end, and a white meter box with a tiled top at the end of the hedge. An Apple 3D map view (sent by Dave, 26 December 2026) shows terracotta paving against the house, an orange canopy at its south end and lawn outside it. Estimated: their exact places (about 1 m; the pollarded tree about 0.5 m, from the December 2020 upstairs view). Inferred: the paving edges and the table under the canopy.",level:.02,patios:[{paving:"terracotta",ring:[[.3,-.4],[8.6,-.4],[8.6,2.9],[.3,2.9]]}],lawns:[[[.3,2.9],[8.6,2.9],[8.6,4.2],[6.5,6.2],[5.7,7],[.4,4.5]]],walls:[],hedges:[{from:[.5,3.2],to:[6.6,3.2],height:1.15,depth:.6}],trees:[{at:[.6,2.35],height:6.4,crown:3.3,lean:[-.55,.1]},{at:[7.1,8.65],height:4.6,crown:2.6,lean:[0,0],pollard:!0}],furniture:[{kind:"table",at:[7.2,1.5],turn:.1,chairs:4,wood:!0},{kind:"parasol",at:[7.2,1.5],color:"orange"},{kind:"meter-box",at:[-.9,5.35],turn:.15}]},{id:"middle-pool-south-front-gardens",name:"Middle pool · front patios of the south row",confidence:"photographed",front:[[-124.08,106.29],[-105.42,95.2]],evidence:["reference/photos/02-pool-from-upper-floor-2020-12.png","IMG_2193.jpg","IMG_2194.jpg"],trust:"Read off the December 2020 view from an upper window across the pool, through its solved camera (pool edge and house corners fit to a few tenths of a metre): a pale slab with a striped mat, a terracotta patio with a covered barbecue, a grey stone patio with a covered table, then terracotta again, with shrubs and a small pollarded tree between them, a big clipped shrub by the lane gate, two low garden lights, a strip of lawn and the stone path. Inferred: the last patio east of 16.5 m, which is out of the picture. The barbecue and covers are as in 2020.",level:.02,mirror:!0,patios:[{paving:"stone",ring:[[1.5,-.2],[3.8,-.2],[3.75,2.5],[2.5,2.75],[1.5,2.3]]},{paving:"terracotta",ring:[[4.8,-.2],[8.6,-.2],[8.5,2.4],[4.8,2.4]]},{paving:"stone",ring:[[9.6,-.2],[13.4,-.2],[13.1,2.4],[12.6,2.9],[10,2.75]]},{paving:"terracotta",ring:[[14.5,-.2],[21.4,-.2],[21.4,3.2],[14.6,3.2]]}],lawns:[[[-.4,-.2],[21.4,-.2],[21.4,4.4],[15.2,4.8],[11,4.55],[6,4.5],[-.4,4.4]],[[-1.4,5.4],[3.4,5.4],[7.5,5.2],[7.5,6.4],[3.6,7.4],[-1.4,7.6]],[[9.5,4.3],[21.4,4.3],[17.6,6.2],[14.8,10],[12.4,8.6],[10.5,5.6]]],path:[[-127.5,102.05],[-125.27,100.65],[-123.6,99.12],[-121.3,97.75],[-119.5,96.9],[-118,95.65],[-117.75,94.3]],pathWidth:1.05,walls:[],hedges:[{from:[.35,3.3],to:[2,3.55],height:1.2,depth:1.4}],shrubs:[{at:[4.3,.75],radius:.52,height:1.75},{at:[9.1,1.2],radius:.5,height:1.6},{at:[11.3,.4],radius:.36,height:1.35},{at:[.7,.55],radius:.42,height:1.7}],trees:[{at:[9.08,2.25],height:3,crown:1.5,lean:[0,0],pollard:!0}],furniture:[{kind:"mat",at:[2.7,.75],turn:.12},{kind:"covered",at:[6.75,1.4],size:[1.15,.8,.95],color:"green"},{kind:"covered",at:[10.35,1.35],size:[1.25,.95,.76],color:"grey"},{kind:"light",at:[3,3.35]},{kind:"light",at:[9.9,3.8]}]}]};function ir(t){const[[o,e],[n,s]]=t.front,a=Math.hypot(n-o,s-e),r=(n-o)/a,h=(s-e)/a,f="mirror"in t&&t.mirror?-1:1;return([p,v])=>[o+r*p-h*v*f,e+h*p+r*v*f]}const ad=[...sd,...cr.sides.flatMap(t=>{const o=ir(t);return t.hedges.map(e=>({from:o(e.from),to:o(e.to),height:e.height+t.level,depth:e.depth}))})],rd=cr.sides.flatMap(t=>{const o=ir(t);return t.trees.map(e=>({...e,at:o(e.at)}))}),cd=cr.sides.flatMap(t=>{const o=ir(t);return"shrubs"in t?t.shrubs.map(e=>({...e,at:o(e.at)})):[]});function id(t){const o=new no;o.name="MP1-patios";const e=new L0,n=new L0,s=new L0,a=new L0,r=new L0,h=new L0,f=new L0,p=new L0;for(const[x,...g]of K3)s.horizontal(x,.012,!0,void 0,g);s.horizontal(J3,.012),e.horizontal(Q3,.022);for(const[x,...g]of Z3)n.horizontal(x,.022,!0,void 0,g);a.horizontal(sn.ring,sn.level),sn.ring.forEach(([x,g],M)=>{const[z,k]=sn.ring[(M+1)%sn.ring.length],m=sn.level;r.quad([x,0,g],[x,m,g],[z,m,k],[z,0,k]),r.quad([z,0,k],[z,m,k],[x,m,g],[x,0,g])});const v=sn.wall,w=P1(v,sn.wallThickness),l=P1(v,-sn.wallThickness),c=w[2][1]<l[2][1]?w:l;Rs(r,v.map((x,g)=>({left:c===w?c[g]:x,right:c===w?x:c[g],base:0,top:sn.wallHeight})));for(const x of cr.sides){const g=ir(x),M=x.level;for(const z of x.patios){const k=z.ring.map(g);(z.paving==="stone"?n:e).horizontal(k,M),M>.1&&k.forEach(([m,y],P)=>{const[I,T]=k[(P+1)%k.length];r.quad([m,0,y],[m,M,y],[I,M,T],[I,0,T]),r.quad([I,0,T],[I,M,T],[m,M,y],[m,0,y])})}for(const z of x.lawns)s.horizontal(z.map(g),M-.008);"path"in x&&n.horizontal(Fi(Li(x.path),x.pathWidth/2),M+.004);for(const z of x.walls){const k=z.points.map(g),m=z.thickness/2;Rs(r,k.map(([y,P],I)=>{const[T,E]=k[Math.max(0,I-1)],[_,A]=k[Math.min(k.length-1,I+1)],G=Math.hypot(_-T,A-E),D=-(A-E)/G*m,W=(_-T)/G*m;return{left:[y-D,P-W],right:[y+D,P+W],base:0,top:z.height}}))}for(const z of x.furniture){const[k,m]=g(z.at),[y,P]=g([z.at[0]+1,z.at[1]]);d(z,k,M,m,Math.atan2(P-m,y-k)+(z.turn??0))}}function d(x,g,M,z,k){const m=Math.cos(k),y=Math.sin(k),P=(E,_)=>[g+m*E-y*_,z+y*E+m*_],I=(E,_,A)=>{const[G,D]=P(E,_);return new tt(G,M+A,D)},T=(E,_,A,G,D,W,q,j=0)=>E.obox(...P(_,A),Math.cos(k+j),Math.sin(k+j),G,D,M+W,M+q);if(x.kind==="table"){T(p,0,0,1.3,.8,.71,.745);for(const _ of[-.57,.57])for(const A of[-.33,.33])T(f,_,A,.05,.05,0,.71);[[-.32,-.72,0],[.32,-.72,0],[-.32,.72,Math.PI],[.32,.72,Math.PI]].slice(0,x.chairs).forEach(([_,A,G])=>{const D=Math.cos(G);T(p,_,A,.45,.42,.42,.45);for(const W of[-.21,.21])T(f,_+W,A+.19*D,.035,.035,0,.42),T(f,_+W,A-.2*D,.035,.035,0,.88),T(f,_+W,A,.045,.42,.62,.65);for(const W of[.58,.7,.8])T(p,_,A-.2*D,.4,.022,W,W+.075)})}else if(x.kind==="recliner"){h.seed=.3;const E=[[-.75,1.08],[-.28,.44],[.24,.42],[.72,.28]];for(let _=1;_<E.length;_++){const[A,G]=E[_-1],[D,W]=E[_],q=[I(A,-.24,G),I(A,.24,G),I(D,.24,W),I(D,-.24,W)].map(j=>[j.x,j.y,j.z]);h.quad(q[0],q[1],q[2],q[3]),h.quad(q[3],q[2],q[1],q[0]);for(const j of[-.26,.26])Vt(f,I(A,j,G),I(D,j,W),.014)}for(const _ of[-.28,.28])Vt(f,I(-.42,_,.01),I(.3,_,.62),.014),Vt(f,I(.4,_,.01),I(-.4,_,.62),.014),Vt(f,I(-.42,_,.63),I(.32,_,.63),.02)}else if(x.kind==="covered"){const[E,_,A]=x.size,G=h;G.seed=x.color==="green"?2:.3;const D=(j,L)=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([R,V])=>{const B=I(R*E*j/2,V*_*j/2,L);return[B.x,B.y,B.z]}),W=[D(.97,.02),D(1.03,A*.45),D(1,A-.04),D(.9,A)],q=j=>{G.quad(j[0],j[1],j[2],j[3]),G.quad(j[3],j[2],j[1],j[0])};for(let j=1;j<W.length;j++)for(let L=0;L<4;L++)q([W[j-1][L],W[j-1][(L+1)%4],W[j][(L+1)%4],W[j][L]]);q(W[3])}else if(x.kind==="mat")for(let E=0;E<12;E++)h.seed=E%2?1:0,T(h,-.55+E*.1,0,.1,.85,.004,.016);else if(x.kind==="light")T(f,0,0,.11,.11,0,.3),T(r,0,0,.13,.13,.3,.44),T(f,0,0,.17,.17,.44,.475);else if(x.kind==="meter-box")T(r,0,0,.95,.42,0,.98),T(e,0,0,1.05,.52,.98,1.03),T(f,0,.215,.4,.012,.5,.72);else if(x.kind==="parasol"){h.seed=x.color==="orange"?3:x.color==="dark"?0:x.color==="cream"?.7:1;const E=8,_=2.62;T(f,0,0,.42,.42,0,.07),Vt(p,I(0,0,.05),I(0,0,_+.06),.021);const A=(D,W)=>Array.from({length:E+1},(q,j)=>{const L=I(Math.cos(j*2*Math.PI/E)*D,Math.sin(j*2*Math.PI/E)*D,W);return[L.x,L.y,L.z]}),G=x.closed?[A(.03,_),A(.1,2.2),A(.14,1.45),A(.07,1.3)]:[A(.03,_),A(1.4,2.12),A(1.4,1.98)];for(let D=1;D<G.length;D++)for(let W=0;W<E;W++){const[q,j,L,R]=[G[D-1][W],G[D-1][W+1],G[D][W+1],G[D][W]];h.quad(q,j,L,R),h.quad(R,L,j,q)}if(!x.closed)for(let D=0;D<E;D++){const[W,q,j]=G[1][D];Vt(p,I(0,0,1.95),new tt(W,q-.02,j).lerp(I(0,0,_-.04),.45),.009)}}}const i=q0({key:"patio-stone",surface:`${Sc}
PS pilotSurface(vec3 wp,vec2 uv,vec3 wn){
  PS s=newPS();
  float r,h;
  s.albedo=brokenStone(wp.xz,pfwidth(wp.xz),r,h);
  s.rough=r; s.height=h;
  return s;
}`}),u=q0({key:"patio-cloth",translucency:!0,surface:`
PS pilotSurface(vec3 wp,vec2 uv,vec3 wn){
  PS s=newPS();
  float weave=vnoise(wp*160.);
  vec3 pale=mix(vec3(.60,.52,.38),vec3(.80,.79,.75),smoothstep(.7,1.,vPSeed));
  s.albedo=mix(vec3(.075,.08,.09),mix(vec3(.24,.24,.24),pale,smoothstep(.3,.7,vPSeed)),smoothstep(0.,.3,vPSeed))*(.92+.1*weave);
  if(vPSeed>1.5) s.albedo=(vPSeed>2.5 ? vec3(.62,.19,.05) : vec3(.05,.13,.08))*(.92+.1*weave);
  s.trans=.25*smoothstep(.3,.7,vPSeed)*(1.-step(1.5,vPSeed)*step(vPSeed,2.5)); s.rough=.9;
  return s;
}`}),b=(x,g,M,z=!0)=>{if(!g.idx.length)return;const k=new H0(g.build(),M);k.name="MP1-patio-"+x,k.castShadow=z,k.receiveShadow=!0,o.add(k)};return b("tiles",e,t.terracotta,!1),b("stone",n,i,!1),b("lawns",s,t.lawn,!1),b("walls",r,t.painted),b("soil",a,Dc(),!1),b("cloth",h,u),b("frames",f,t.lounger),b("wood",p,t.timber),o}const ld="6265801UF1366N_part5",hd=.515,dd=.17,fd=[{id:"south-house",corners:[54,52],from:.35,top:7.5,openings:[{kind:"shutters",opening:[2.02,2.92,4.63,5.72],sag:.12,leaves:2,ajar:!0},{kind:"shutters",opening:[1.55,3.4,.515,2.93],sag:.2,leaves:4,ajar:!0}],panels:[{u:[1.1,3.87],y:[.515,4.52],out:.12,bands:[3.5,4,4.12,4.52]}],windowHood:{u:[1.93,3.03],y:[4.6,6],cornice:6.25,top:6.52},awning:{u:[1.15,3.82],y:3.4,drop:.36,out:.42},lanterns:[[3.63,2.25]]},{id:"twin-windows",corners:[51,50],top:7.15,openings:[{kind:"shutters",opening:[1.1,1.93,4.58,5.75],sag:.16,leaves:2},{kind:"shutters",opening:[2.22,3.07,4.58,5.75],sag:.16,leaves:2},{kind:"shutters",opening:[1.24,3.02,.515,2.95],sag:.2,leaves:4}],column:{u:2.075,y:[4.58,5.55]},sill:{u:[1.05,3.12],y:4.58},doorHoods:[{u:[.97,3.28],y:3.12,rise:.16}],lanterns:[[3.72,2.35]]},{id:"balcony-house",corners:[49,48],top:6.75,flat:!1,openings:[{kind:"shutters",opening:[.62,1.3,3.36,5.52],sag:.14,leaves:2},{kind:"shutters",opening:[1.72,2.4,3.36,5.52],sag:.14,leaves:2},{kind:"shutters",opening:[2.85,3.55,3.36,5.52],sag:.14,leaves:2},{kind:"shutters",opening:[.72,1.6,.515,2.85],sag:.16,leaves:2},{kind:"shutters",opening:[2.5,3.35,.515,2.85],sag:.16,leaves:2}]},{id:"french-window",corners:[47,46],top:7.15,openings:[{kind:"shutters",opening:[1.66,2.36,3.36,5.38],sag:.14,leaves:2},{kind:"shutters",opening:[1.05,2.72,.515,2.8],sag:.18,leaves:4}],railings:[{u:[1.58,2.52],y:[3.32,4.15],out:.26}],doorHoods:[{u:[.85,2.95],y:2.97,rise:.15}],lanterns:[[.5,2.4]]},{id:"return",corners:[45,46],top:7.12,openings:[{kind:"window",opening:[2.6,2.94,4.76,5.38],sag:.07},{kind:"window",opening:[3.92,4.26,4.68,5.28],sag:.07},{kind:"shutters",opening:[.65,1.4,3.42,5.5],sag:.16,leaves:2}],railings:[{u:[.55,1.5],y:[3.38,4.2],out:.24}],cornice:{u:[0,2.05],y:6.35,out:.12},trust:"The two small windows are measured in IMG_2679. The end part with a cornice and a tall shuttered window is seen only in IMG_2680, partly behind a tree: its sizes are estimated."}],ud=[{corners:[52,51],top:7.5},{corners:[50,49],top:7.15},{corners:[48,47],top:7.15}],pd={u:[.35,1.85],top:7.5,over:{y:6}},md={corners:[50,47],u:[-.06,3.5],out:.72,deck:[3.18,3.34],rail:4.2,beam:5.5,posts:[0,1.1,2.22,3.38],braces:[.2,1.72,3.25],braceFoot:2.45,roof:{u:[-.38,3.72],eave:[.98,5.68],ridge:6.75}},vd=[{id:"over the twin windows' door",corners:[51,50],path:[[.42,.5],[.5,2.4],[.8,3.7],[1.7,4.15],[2.9,3.62]],leaves:700,spread:.22,pink:.3},{id:"beside the balcony",corners:[51,50],path:[[4.1,.5],[4,1.9],[3.75,2.9],[3.9,3.9]],leaves:1100,spread:.32,pink:0},{id:"bougainvillea by the french window",corners:[47,46],path:[[.86,.5],[.72,1.9],[.3,2.5],[.42,3.6],[.7,4.6]],leaves:2600,spread:.36,pink:0},{id:"its flowering top",corners:[47,46],path:[[.55,4.3],[.4,5.1],[1,5.55]],leaves:900,spread:.32,pink:.75},{id:"climber in the corner",corners:[47,46],path:[[3.5,.5],[3.55,1.6],[3.6,2.7],[3.55,3.75]],leaves:15e3,spread:1.05,pink:.04},{id:"climber along the return",corners:[45,46],path:[[4.7,1],[4.3,2],[3.6,1.7],[2.7,1.9],[1.9,2.5]],leaves:8e3,spread:.6,pink:.05}],yn={building:ld,patio:hd,recess:dd,fronts:fd,steps:ud,corner:pd,balcony:md,vines:vd},gd=yn.fronts,wd=Gs.find(t=>t.id===yn.building).ring,$1=t=>wd[t];function ja([t,o]){const[e,n]=$1(t),[s,a]=$1(o),r=Math.hypot(s-e,a-n),h=(s-e)/r,f=(a-n)/r,p=t<o?1:-1;return{len:r,at:(v,w,l)=>[e+h*v+f*p*l,w,n+f*v-h*p*l]}}const g1=(t,o,e)=>{const[n,s]=$1(o),[a,r]=$1(e),h=(a-n)**2+(r-s)**2,f=((t[0]-n)*(a-n)+(t[1]-s)*(r-s))/h;return f>-.02&&f<1.02&&Math.hypot(t[0]-n-f*(a-n),t[1]-s-f*(r-s))<.06},xd=[...yn.fronts,...yn.steps].map(t=>t.corners),bd=[[44,45],[53,55]];function A2(t,o){const e=n=>g1(t,n[0],n[1])&&g1(o,n[0],n[1]);return xd.some(e)?"traced":bd.some(e)||g1(t,54,52)&&!g1(o,54,52)&&Math.hypot(o[0]-t[0],o[1]-t[1])>3?"flat":void 0}const yd=yn.vines.map(t=>{const o=ja(t.corners),[e,,n]=o.at(0,0,0),[s,,a]=o.at(0,0,1);return{...t,path:t.path.map(([r,h])=>o.at(r,h,.06)),out:[s-e,a-n]}});function Md([t,o,,e],n,s=0){const r=(t+o)/2,h=(o-t)/2;return Array.from({length:15},(f,p)=>{const v=1-2*p/14;return[r+(h-s)*v,e-s-n*v*v]})}function kd(t){var k;const o=new no;o.name="MP1-west-fronts";const e=new L0,n=new L0,s=new L0,a=new L0,r=new L0,h=new L0,f=new L0,p=new L0,v=new L0,w=(m,y,P,I,T,E,_,A)=>{const[G,,D]=y.at((P+I)/2,0,(T+E)/2),[W,,q]=y.at(0,0,0),[j,,L]=y.at(1,0,0);m.obox(G,D,j-W,L-q,I-P,Math.abs(E-T),_,A);const R=[[P,T],[I,T],[I,E],[P,E]].map(([$,at])=>y.at($,_,at)),[V,B,,N]=R;(B[2]-V[2])*(N[0]-V[0])-(B[0]-V[0])*(N[2]-V[2])<0||R.reverse(),m.quad(R[0],R[1],R[2],R[3])},l=(m,y,P,I,T=[])=>{const E=[P,...T].flat(),_=q=>q.map(([j,L])=>new Me(j,L)),A=y.at(0,0,0),G=y.at(0,0,1),D=[G[0]-A[0],0,G[2]-A[2]],W=E.map(([q,j])=>m.vertex(y.at(q,j,I),D,q,j));for(const[q,j,L]of Cs.triangulateShape(_(P),T.map(_))){const[R,V,B]=[q,j,L].map(U=>new tt(...y.at(E[U][0],E[U][1],I))),N=V.sub(R).cross(B.sub(R)).dot(new tt(...D))>0;m.tri(W[q],W[N?j:L],W[N?L:j])}},c=(m,y,P)=>{for(let I=1;I<y.length;I++)m.quad(y[I-1],y[I],P[I],P[I-1]),m.quad(P[I-1],P[I],y[I],y[I-1])},d=m=>{const[y,P,I]=m.opening;return[[y,I],[P,I],...Md(m.opening,m.sag)]},i=(m,y,P)=>{const[I,T,E,_]=y.opening,A=(I+T)/2,G=(T-I)/2,D=j=>_-y.sag*((j-A)/G)**2;if(l(a,m,d(y),-P+.005),y.kind==="window"){for(const j of[I,T-.045])w(s,m,j,j+.045,-P,-P+.05,E,D(j+.02));w(s,m,I,T,-P,-P+.05,E,E+.05),w(s,m,I,T,-P,-P+.05,_-y.sag-.02,_-.01),w(f,m,I-.03,T+.03,-P,.03,E-.045,E);return}const W=y.leaves??2,q=(T-I)/W;for(let j=0;j<W;j++){if(y.ajar&&j>0&&j<W-1||y.ajar&&W===2&&j===0)continue;const L=I+j*q+.008,R=L+q-.016,V=-P+.02,B=.04,N=Math.min(D(L),D(R));for(const ht of[L,R-.06])w(s,m,ht,ht+.06,V,V+B,E+.01,Math.min(D(ht),D(ht+.06)));const U=Array.from({length:7},(ht,_t)=>L+(R-L)*_t/6);l(s,m,[[L,N-.1],[R,N-.1],...U.slice().reverse().map(ht=>[ht,D(ht)])],V+B);const $=N-E,at=$>1.6?[.01,$*.42,$-.12]:[.01,$*.5,$-.12];for(const ht of at)w(s,m,L,R,V,V+B,E+ht,E+ht+.08);for(let ht=E+.12;ht<N-.1;ht+=.055)w(s,m,L+.05,R-.05,V+.004,V+B-.01,ht,ht+.037)}},u=(m,y,P,I)=>{const T=(E,_,A)=>Array.from({length:17},(G,D)=>{const W=2*D/16-1;return m.at((y[0]+y[1])/2+W*((y[1]-y[0])/2+A),P+E+I*(1-W*W),_)});for(const[E,_,A]of[[0,.07,.07],[.07,.13,.13],[.13,.17,.09]])c(n,T(E,A,A),T(_,A,A)),c(n,T(E,0,A),T(E,A,A)),c(n,T(_,0,A),T(_,A,A))},b=(m,y,P,I)=>{const T=(_,A,G)=>new tt(...m.at(_,G,A));w(n,m,y[0],y[1],0,I+.03,P[0]-.09,P[0]),w(f,m,y[0]-.01,y[1]+.01,0,I+.04,P[0],P[0]+.02);for(const _ of[P[0]+.08,P[1]]){Vt(r,T(y[0],I,_),T(y[1],I,_),.011);for(const A of y)Vt(r,T(A,0,_),T(A,I,_),.011)}const E=Math.round((y[1]-y[0])/.1);for(let _=0;_<=E;_++){const A=y[0]+(y[1]-y[0])*_/E;Vt(r,T(A,I,P[0]+.02),T(A,I,P[1]),.007)}},x=(m,y,P)=>{w(n,m,y-.055,y+.055,0,.03,P-.05,P+.42),w(v,m,y-.06,y+.06,.06,.18,P+.04,P+.28);for(const I of[-.065,.05])for(const T of[.055,.17])w(n,m,y+I,y+I+.015,T,T+.015,P+.02,P+.3);w(n,m,y-.08,y+.08,.03,.2,P+.28,P+.32),w(n,m,y-.045,y+.045,.07,.165,P+.32,P+.38),w(n,m,y-.075,y+.075,.03,.195,P,P+.035)};for(const m of gd){const y=ja(m.corners),P=m.from??0,I=(k=m.panels)==null?void 0:k[0],T=_=>I&&_.opening[3]<I.y[1]?I.out:0,E=m.openings.filter(_=>!T(_));if(e.seed=.4,l(e,y,[[P,-.02],[y.len,-.02],[y.len,m.top],[P,m.top]],0,E.map(d)),w(e,y,P,y.len,-.28,-.005,Math.max(5.6,...m.openings.map(_=>_.opening[3]+.04)),m.top-.001),I){const _=m.openings.filter(D=>T(D)>0),[A,G]=I.u;l(e,y,[[A,I.y[0]],[G,I.y[0]],[G,I.y[1]],[A,I.y[1]]],I.out,_.map(d)),c(e,[y.at(G,I.y[0],0),y.at(G,I.y[1],0),y.at(A,I.y[1],0),y.at(A,I.y[0],0)],[y.at(G,I.y[0],I.out),y.at(G,I.y[1],I.out),y.at(A,I.y[1],I.out),y.at(A,I.y[0],I.out)]);for(const D of I.bands)w(n,y,A,G+.05,0,I.out+.05,D,D+.05),w(n,y,A,G+.03,0,I.out+.025,D-.035,D)}for(const _ of m.openings){const A=T(_),G=yn.recess,D=[...d(_),d(_)[0]],W=A?A-.012:G;c(e,D.map(([q,j])=>y.at(q,j,A)),D.map(([q,j])=>y.at(q,j,A-W))),i({len:y.len,at:(q,j,L)=>y.at(q,j,L+A)},_,W)}if(m.windowHood){const{u:[_,A],y:G,cornice:D,top:W}=m.windowHood,q=m.openings[0].opening;for(const[R,V]of[[_,q[0]-.03],[q[1]+.03,A]])w(n,y,R,V,0,.06,G[0],G[1]);w(n,y,_,A,0,.06,q[3]+.05,G[1]),w(n,y,_-.04,A+.04,0,.1,G[1],G[1]+.05),w(n,y,_-.03,A+.03,0,.05,G[1]+.05,D),w(n,y,_-.17,A+.17,0,.22,D,D+.05);const j=(R,V)=>y.at(R,D+.05,V),L=(R,V)=>y.at(R,W,V);c(n,[j(_-.13,0),j(_-.13,.18),j(A+.13,.18),j(A+.13,0)],[L(_,0),L(_,.05),L(A,.05),L(A,0)]),w(n,y,_-.02,A+.02,0,.08,W,W+.04)}if(m.awning){const{u:[_,A],y:G,drop:D,out:W}=m.awning,q=(I==null?void 0:I.out)??0;w(n,y,_,A,q,q+.12,G-.02,G+.08);const j=(R,V,B)=>y.at(R,B,V);c(p,[j(_,q+.04,G),j(A,q+.04,G)],[j(_,q+W,G-D*.5),j(A,q+W,G-D*.5)]);const L=Array.from({length:57},(R,V)=>_+(A-_)*V/56);c(p,L.map(R=>j(R,q+W,G-D*.5)),L.map((R,V)=>j(R,q+W,G-D*.82-.07*Math.abs(Math.sin(V*Math.PI/8)))))}if(m.column){const{u:_,y:[A,G]}=m.column,D=W=>new tt(...y.at(_,W,.02));Vt(n,D(A),D(G-.1),.085,.075,14);for(const[W,q]of[[0,.1],[G-A-.16,.095],[G-A-.08,.115]])Vt(n,D(A+W),D(A+W+.05),q,q,14)}m.sill&&w(f,y,m.sill.u[0],m.sill.u[1],-.1,.05,m.sill.y-.05,m.sill.y);for(const _ of m.doorHoods??[]){u(y,_.u,_.y,_.rise);const A=m.openings[m.openings.length-1].opening;for(const[G,D]of[[_.u[0]+.06,A[0]-.04],[A[1]+.04,_.u[1]-.06]])w(n,y,G,D,0,.045,yn.patio,_.y+.02)}for(const _ of m.railings??[])b(y,_.u,_.y,_.out);if(m.cornice){const{u:[_,A],y:G,out:D}=m.cornice;for(const[W,q]of[[0,.06],[.06,.12],[.34,.08],[.4,.15]])w(n,y,_,A,0,D+q-.06,G+W,G+W+.06)}for(const[_,A]of m.lanterns??[])x({len:y.len,at:(G,D,W)=>y.at(G,D,W+((I==null?void 0:I.out)??0))},_,A)}for(const m of yn.steps){const y=ja(m.corners);l(e,y,[[0,-.02],[y.len,-.02],[y.len,m.top],[0,m.top]],0);const P=m.corners[0]===50?[0,2.6]:m.corners[0]===48?[-1.9,y.len]:[0,1.2];w(e,y,P[0],P[1],-.26,-.002,5.6,m.top-.002)}{const{u:[m,y],top:P,over:I}=yn.corner,T=ja([54,52]);w(e,T,m,y,-2.1,-.004,-.02,P-.002),w(e,T,m,y,-4.2,-2.1,I.y,P-.002)}{const m=yn.balcony,y=ja(m.corners),[P,I]=m.u,T=(N,U,$)=>new tt(...y.at(N,U,$)),E=-.68;w(n,y,P,I,E,m.out+.06,m.deck[0],m.deck[1]),w(n,y,P-.02,I+.02,.02,m.out+.1,m.deck[1]-.06,m.deck[1]-.005);for(const N of m.posts)w(s,y,N-.05,N+.05,m.out-.1,m.out,m.deck[1],m.beam),w(s,y,N-.18,N+.18,m.out-.095,m.out-.005,m.beam-.09,m.beam),w(s,y,N-.11,N+.11,m.out-.095,m.out-.005,m.beam-.17,m.beam-.09);w(s,y,P-.05,I+.05,m.out-.12,m.out+.02,m.beam,m.beam+.13),w(s,y,P,I,m.out-.09,m.out-.01,m.rail-.06,m.rail),w(s,y,P,I,m.out-.08,m.out-.02,m.deck[1]+.07,m.deck[1]+.12);for(let N=P+.13;N<I-.05;N+=.135)w(s,y,N-.02,N+.02,m.out-.07,m.out-.03,m.deck[1]+.1,m.rail-.04);for(const N of[P+.03,I-.03]){w(s,y,N-.03,N+.03,0,m.out-.05,m.rail-.06,m.rail),w(s,y,N-.05,N+.05,E,m.out,m.beam,m.beam+.13);for(let U=.1;U<m.out-.12;U+=.135)w(s,y,N-.02,N+.02,U,U+.04,m.deck[1],m.rail-.04)}for(const N of m.braces)Vt(s,T(N,m.braceFoot,E+.03),T(N,m.deck[0]+.02,.1),.05,.05,6);const _=m.roof,[A,G]=_.u,[D,W]=_.eave,q=E-.02,j=Math.hypot(D-q,_.ridge-W),L=(N,U,$)=>y.at(N,$,U),R=.21,V=Math.round((G-A)/R),B=7;for(let N=0;N<V;N++){const U=A+(N+.5)*(G-A)/V;for(let $=0;$<B;$++){const at=$/B,ht=($+1.12)/B,_t=(zt,Ut)=>T(U,W+(_.ridge-W)*zt+Ut,D+(q-D)*zt);h.seed=(N*7+$*13)%17/17,Vt(h,_t(at,.05),_t(Math.min(1,ht),.02),.088,.07,10)}}h.quadUV(L(A,D,W),L(G,D,W),L(G,q,_.ridge),L(A,q,_.ridge),[0,0],[G-A,0],[G-A,j],[0,j]),h.quadUV(L(G,D,W),L(A,D,W),L(A,q,_.ridge),L(G,q,_.ridge),[0,0],[G-A,0],[G-A,j],[0,j]),c(n,[L(A,D-.04,W-.03),L(G,D-.04,W-.03)],[L(A,E,m.beam+.1),L(G,E,m.beam+.1)]),w(n,y,A,G,D-.08,D-.02,W-.09,W);for(const N of[A,G])c(n,[L(N,D-.02,W-.09),L(N,q,W-.09)],[L(N,D-.02,W),L(N,q,_.ridge)]);Vt(h,T(A,_.ridge+.03,q+.04),T(G,_.ridge+.03,q+.04),.1,.1,10)}const g=q0({key:"west-awning",translucency:!0,surface:`
PS pilotSurface(vec3 wp,vec2 uv,vec3 wn){
  PS s=newPS();
  s.albedo=vec3(.80,.76,.68)*(.95+.06*vnoise(wp*120.));
  s.trans=.2; s.rough=.9;
  return s;
}`});g.side=lo;const M=q0({key:"west-tiles",surface:`
PS pilotSurface(vec3 wp,vec2 uv,vec3 wn){
  PS s=newPS();
  float patchy=vnoise(wp*7.), grain=vnoise(wp*60.);
  vec3 clay=mix(vec3(.62,.37,.16),vec3(.52,.23,.10),smoothstep(.35,.75,vPSeed));
  clay=mix(clay,vec3(.70,.50,.27),smoothstep(.8,.95,vPSeed));
  s.albedo=mix(clay,vec3(.27,.20,.13),.55*smoothstep(.55,.85,patchy))*(.88+.2*grain);
  s.rough=.92; s.height=grain*.002;
  return s;
}`}),z=(m,y,P,I=!0)=>{if(!y.idx.length)return;const T=new H0(y.build(),P);T.name="MP1-west-"+m,T.castShadow=I,T.receiveShadow=!0,o.add(T)};return z("walls",e,t.stucco),z("mouldings",n,t.painted),z("shutters",s,t.timber),z("glass",a,t.glass,!1),z("iron",r,t.ironBlack),z("tiles",h,M),z("sills",f,t.terracotta),z("awning",p,g),z("lanterns",v,t.glass,!1),o}const rc=.026,G2=46,ss=G2*rc/2;function zd(t,o){const e=document.createElement("canvas");e.width=1536,e.height=192;const n=e.getContext("2d");n.fillStyle="#151814",n.fillRect(0,0,1536,192),n.fillStyle="#fff4db",n.textAlign="center",n.font="156px serif";const s=new Qa(e);s.colorSpace=Mc;const a=F1(s,new j0(.95,.94,.89),"W1-letters"),r=[],h=[],f=[];let p=13.21,v=0;for(const c of"CALLE DE MIGUEL"){if(c===" "){p-=.09;continue}n.fillText(c,(v+.5)*116,149,88),o("ironBlack",p-.04,p+.04,.97,.991,1.976,2.15);for(const[i,u]of[[0,1],[1,1],[0,0],[1,0]])r.push(...ge(O0(p+(.5-i)*.079,.968,2.063+(u-.5)*.167))),h.push((v+i)*116/1536,u);const d=v*4;f.push(d,d+2,d+1,d+2,d+3,d+1),p-=.085,v++}const w=new Ro;w.setAttribute("position",new Se(r,3)),w.setAttribute("uv",new Se(h,2)),w.setAttribute("aSeed",new Se(new Array(r.length/3).fill(0),1)),w.setIndex(f),w.computeVertexNormals(),a.side=lo;const l=new H0(w,a);l.name="W1-sign",l.receiveShadow=!0,t.add(l)}function Sd(t,o,e,n){const s=e("ironBlack"),a=e("ironGreen");function r(p,v,w,l){const c=l/2;o("lanternPane",p-c*.82,p+c*.82,v-c*.82,v+c*.82,w,w+l*1.32);for(const i of[-1,1])for(const u of[-1,1]){const b=O0(p+i*c*.78,v+u*c*.78,w),x=O0(p+i*c,v+u*c,w+l*1.35);Vt(s,b,x,.01),Vt(s,x,O0(p,v,w+l*1.87),.018)}o("ironBlack",p-c*.86,p+c*.86,v-c*.86,v+c*.86,w-.014,w+.014),o("ironBlack",p-c*1.15,p+c*1.15,v-c*1.15,v+c*1.15,w+l*1.31,w+l*1.36);const d=(i,u,b)=>ge(O0(p+(i===0||i===3?-u:u),v+(i<2?-u:u),w+l*b));for(let i=0;i<4;i++){const u=(i+1)%4;s.quad(d(u,c*1.15,1.36),d(i,c*1.15,1.36),d(i,.018,1.86),d(u,.018,1.86))}Vt(s,O0(p,v,w+l*1.72),O0(p,v,w+l*2.07),.035,.012)}function h(p,v,w,l,c){const d=p-w/2,i=p+w/2;o("painted",d-.055,i+.055,v-.19,v+.08,l-.19,l),o("terracotta",d-.05,i+.05,v-.205,v+.12,l,l+.032),o("painted",d-.07,i+.07,v-.18,v+.08,c,c+.085),o("painted",d-.105,i+.105,v-.21,v+.04,c+.085,c+.14);const u=Math.round(w/.109);for(let b=0;b<=u;b++){const x=d+b*w/u;o("ironGreen",x-.009,x+.009,v-.169,v-.15,l+.03,c)}for(const b of[l+.08,l+.48,l+.56,c-.55,c-.47,c-.04]){o("ironGreen",d-.012,i+.012,v-.178,v-.153,b,b+.021);for(const x of[d,i])o("ironGreen",x-.011,x+.011,v-.16,v+.06,b,b+.021)}}n.forEach(({s:p,face:v,width:w,sill:l,head:c},d)=>{if(d)for(const u of[-1,1]){const b=p+u*w*.25;o("timberBench",b-w*.245,b+w*.245,v+.077,v+.122,l,c);for(const x of[-1,1]){const g=b+x*(w*.25-.032);o("timberDark",g-.029,g+.029,v+.047,v+.079,l,c)}for(let x=l+.09;x<c-.05;x+=.055)o("timberDark",b-w*.25+.061,b+w*.25-.061,v+.064,v+.08,x,x+.043)}if(!d){o("timberBench",p-.405,p+.405,v+.092,v+.122,l,c),o("timber",p-.322,p+.322,v+.07,v+.092,l+.092,c-.1),o("timberBench",p-.295,p+.295,v+.062,v+.07,l+.123,c-.128);for(const b of[-1,1]){const x=p+b*.37;o("timberDark",x-.036,x+.036,v+.035,v+.1,l,c)}for(let b=0;b<48;b++){const x=p-.48+b*.02;o("painted",x,x+.02,v-.064,v+.014,l-.15-.045*Math.sin(Math.PI*(b%12)/12),l)}o("terracotta",p-.5,p+.5,v-.052,v+.119,l-.044,l+.011);for(const b of[-1,1]){const x=p+b*(w/2+.055);o("painted",x-.055,x+.055,v-.047,v+.02,l-.14,c+.043)}const u=[[p-ss,c]];for(let b=0;b<G2;b++){const x=b*rc-ss,g=p+((b+1)*rc-ss),M=2.59+.122*Math.cos(5.1*x);u.push([p+x,M],[g,M]),o("painted",p+x,g,.804,1.32,M-.006,M+.065),o("coping",p+x,g,.846,.99,M-.043,M-.005)}u.push([p+ss,c]),nc(e("stucco"),zs,.985,1.26,u);return}o("stucco",p-w/2,p+w/2,v,v+.047,l,l+.49),o("stucco",p-w/2,p+w/2,v,v+.047,c-.23,c),o("terracotta",p-w/2,p+w/2,v-.02,v+.06,l+.49,l+.515),o("stucco",p-w/2-.035,p+w/2+.035,v-.148,v+.005,0,l-.19),o("painted",p-w/2-.05,p+w/2+.05,v-.175,v-.14,0,.756),h(p,v,w,l,c),o("timberDark",p-.48,p+.48,v-.011,v+.025,4.18,5.54),h(p,v,.96,4.18,5.54);const i=p+.99;o("ironBlack",i-.05,i+.05,v-.045,v+.02,2.42,2.86),Vt(s,O0(i,v,2.56),O0(i,v-.45,2.56),.017);for(let u=0;u<22;u++){const b=x=>O0(i,v-.22+.17*Math.cos(x),2.44+.12*Math.sin(x));Vt(s,b(u*.237),b((u+1)*.237),.008)}for(const u of[.093,.303]){const b=x=>O0(i,v-u+.072*Math.cos(x)*(1-x/10),2.485+.067*Math.sin(x)*(1-x/10));for(let x=0;x<20;x++)Vt(s,b(.3*x),b(.3*(x+1)),.006)}r(i,v-.44,2.565,.225)}),zd(t,o);for(const[p,v,w]of[[15.42,19.72,1.13],[19.72,25.65,.97]]){o("painted",p,v,w-.032,w,3.52,3.6),o("stucco",p,v,w-.12,1.93,6.23,6.36),o("coping",p,v,w-.19,w-.12,6.29,6.36);const l=Math.ceil((v-p)/.166);for(let c=0;c<l;c++){const d=p+(c+.5)*(v-p)/l;Vt(e("roof"),O0(d,w-.2,6.39),O0(d,1.95,6.54),.083,.071,10)}}Vt(e("painted"),O0(19.63,1.046,.59),O0(19.63,1.046,6.28),.044);for(const p of[.84,3.48,5.92])o("ironGreen",19.6,19.66,1.05,1.15,p,p+.029),Vt(a,O0(19.63,1.046,p),O0(19.63,1.046,p+.029),.05,.05,10);for(let p=0;p<30;p++){const v=-1.93+p*.031,w=2.02+.14*Math.sin(p*Math.PI/30);o("stucco",8.84,9.16,v,v+.031,1.97,w),o("painted",8.8,9.2,v,v+.031,w-.01,w+.042)}o("painted",9.15,9.39,-1.66,-1.3,1.27,1.73),o("ironGreen",9.16,9.395,-1.665,-1.295,1.73,1.86),o("ironBlack",9.395,9.4,-1.625,-1.335,1.738,1.811),o("ironGreen",9.16,9.44,-1.68,-1.28,1.856,1.89),Vt(a,O0(9.58,-1.88,1.05),O0(9.58,-1.88,3.58),.057,.034,10),Vt(a,O0(9.58,-1.88,1.05),O0(9.58,-1.88,1.37),.14,.07,10),r(9.58,-1.88,3.57,.29);for(let p=0;p<=30;p++){const v=-.905+p*.0314;o("steel",10.046,10.152,v,v+.006,.577,.581)}for(let p=0;p<3;p++)for(let v=0;v<2;v++)o("ironBlack",10.11+p*.06,10.14+p*.06,-1.26+.11*v,-1.17+.11*v,.578,.581);function f(p,v,w,l,c,d){const i=(x,g)=>ge(O0(x,g,ta(x)+d)),u=[i(v,l),i(v,c),i(w,c),i(w,l)];e(p).quad(u[0],u[1],u[2],u[3]);const b=d<=.005?d+.001:d-.0049;for(let x=0;x<4;x++){const g=u[x],M=u[(x+1)%4];e(p).quad([g[0],g[1]-b,g[2]],[M[0],M[1]-b,M[2]],M,g)}}f("ironBlack",8.51,8.89,-.514,-.124,.003),f("pot",8.52,8.88,-.503,-.137,.005);for(let p=0;p<19;p++)f("terracotta",8.535+.018*p,8.539+.018*p,-.49,-.15,.006);f("ironBlack",8.69,8.71,-.33,-.31,.008);for(const[p,v,w,l]of[[13.35,.36,.41,.41],[28.24,.36,.308,.51],[28.6,.36,.308,.51],[29.14,.36,.19,.36]]){const c=v-l/2,d=v+l/2,i=p-w/2,u=p+w/2;if(f("ironBlack",i,u,c,d,.003),f(p<15?"coping":"ironGreen",i+.012,u-.012,c+.012,d-.012,.005),p>15){for(let b=c+.025;b<d-.018;b+=.016)f("ironBlack",i+.018,u-.018,b,b+.005,.0065);if(p<29)for(let b=i+.025;b<u-.018;b+=.022)f("ironBlack",b,b+.004,c+.018,d-.018,.0075);for(const b of[-.019,.019])f("ironBlack",p-.01,p+.01,v+b-.015,v+b+.015,.009)}else f("ironBlack",p-.013,p+.013,v-.011,v+.011,.007)}}const Si=[{s:14.25,face:.99,width:.84,sill:1.42,head:2.46},{s:17.48,face:1.13,width:1.33,sill:1.13,head:2.86},{s:22.83,face:.97,width:1.18,sill:1.13,head:2.86}];function Pd(t,o){const e=new no;e.name="W1";const n=new Map;function s(d){return n.has(d)||n.set(d,new L0),n.get(d)}const a=(d,i,u)=>{const[b,x]=d===J1?Pc(i):he(d,i);return[b,u,x]},r=(d,i,u,b,x,g,M)=>{if(d==="coping"){wo(s(d),[a(i,b,M),a(i,x,M),a(u,x,M),a(u,b,M)],M-g);return}const[z,k]=he((i+u)/2,(b+x)/2);g>0&&s(d).quad(a(i,b,g),a(u,b,g),a(u,x,g),a(i,x,g)),s(d).obox(z,k,zs.ax,zs.az,u-i,x-b,g,M)};function h(d,i,u,b=!0){const x=new H0(i.build(),u);x.name=d,x.receiveShadow=!0,x.castShadow=b,e.add(x)}const f=new L0;for(let d=1;d<la.length;d++){const[i,u]=la[d-1],[b,x]=la[d],g=d===4?1.12:1.03;f.quad(a(i,-g,u),a(i,g,u),a(b,g,x),a(b,-g,x));for(const M of[-1,1]){if(M<0&&i===10.1)continue;const z=g*M,k=[a(i,z,0),a(b,z,0),a(b,z,x),a(i,z,u)];M<0&&k.reverse(),s("stucco").quad(k[0],k[1],k[2],k[3])}}const p=s("stucco");f.quad(a(10.1,-1.5,.57),a(10.1,-1.03,.57),a(11.5,-1.03,.57),a(11.5,-1.5,.57)),p.quad(a(11.5,-1.5,0),a(10.1,-1.5,0),a(10.1,-1.5,.57),a(11.5,-1.5,.57));function v(d,i,u,b){p.quad(a(d,i,0),a(d,u,0),a(d,u,b),a(d,i,b))}v(2,-1.03,1.03,.85),v(11.5,-1.12,-1.5,.57),v(11.5,1.03,1.12,.57),h("W1-paving",f,o,!1),r("stucco",6.4,10.09,1,1.1,0,.98),r("lawn",6.4,9.99,1.1,2.22,0,.938),r("painted",9.99,10.09,1.1,2.22,0,.98),r("stucco",6.4,9.12,-2.38,-1.01,0,1.05),r("stucco",9.12,10.1,-1.11,-1.01,0,1.055),r("stucco",10,10.1,-2.38,-1.11,0,1.055),r("lawn",9.12,10,-2.38,-1.11,0,1.018),r("coping",9.4,9.76,-2.06,-1.7,1.014,1.054),r("stucco",6.4,9.12,-2.38,-1.01,1.05,1.38),r("soil",6.46,9.04,-2.32,-1.09,1.38,1.391),r("stucco",8.84,9.16,-1.93,-1.01,1.38,1.98),r("stucco",9.12,9.16,-1.93,-1.11,1.017,1.38);for(const d of[-1,1]){const i=d<0?-1.08:.99,u=i+.09,b=s("painted"),x=ta(2)+.023,g=ta(6.4)+.023;b.quad(a(2,i,x),a(2,u,x),a(6.4,u,g),a(6.4,i,g));for(const[M,z,k]of[[2,6.4,u],[6.4,2,i]])b.quad(a(M,k,0),a(z,k,0),a(z,k,ta(z)+.023),a(M,k,ta(M)+.023));b.quad(a(2,i,0),a(2,u,0),a(2,u,x),a(2,i,x)),b.quad(a(6.4,u,0),a(6.4,i,0),a(6.4,i,g),a(6.4,u,g))}r("ironBlack",10.045,10.155,-.91,.045,.565,.578),r("terracotta",10.102,10.29,-1.28,-1.04,.53,.578),r("stucco",11.5,13.5,-2.11,-1.89,0,2.3),r("stucco",11.5,11.7,-3.12,-2.11,0,2.3);const w=(d,i,u,b)=>({left:he(d,i),right:he(d,u),base:0,top:b});Rs(s("painted"),[w(11.5,-.99,-.91,.707),w(24.95,-.99,-.91,.707),w(25.78,-.878,-.758,.8)]),Rs(s("soil"),[w(11.5,-1.9,-.94,.69),w(24.95,-1.9,-.94,.69),w(25.78,-1.9,-.82,.69),w(29.65,-1.9,-.82,.69)]),r("painted",11.49,11.6,-1.89,-.99,0,.707),r("coping",11.46,11.76,-3.15,-1.855,2.3,2.35),r("coping",11.76,13.5,-2.14,-1.855,2.3,2.35),r("coping",11.49,11.75,.96,3.31,2.49,2.535),r("coping",11.75,13.652,.96,1.29,2.49,2.535),r("coping",14.848,15.42,.96,1.29,2.49,2.535);function l(d,i,u,b){const{s:x,face:g,width:M,sill:z,head:k}=Si[d],m=x-M/2,y=x+M/2,P=d===0?1.26:1.91;d===0?nc(s("stucco"),zs,g,P,[[i,0],[u,0],[u,b],[x+ss,b],[x+ss,k],[y,k],[y,z],[m,z],[m,k],[x-ss,k],[x-ss,b],[i,b]]):nc(s("stucco"),zs,g,P,[[i,0],[u,0],[u,b],[i,b]],[[[m,z],[y,z],[y,k],[m,k]]]),r("timberDark",m,y,g+.12,g+.18,z,k),d&&r("painted",i,u,g-.05,g,0,.81)}l(0,11.52,15.42,2.49),l(1,15.42,19.72,6.26),l(2,19.72,25.65,6.26),r("stucco",11.52,11.72,1.26,3.28,0,2.49);const c=new H0(new uo(.48,1.05,os.soil,20),t.soilMound);c.name="W1-Musa-bed",c.position.set(os.x,os.soil/2,os.z),c.receiveShadow=!0,e.add(c),Sd(e,r,s,Si),e.userData.dispose=()=>{e.removeFromParent(),e.traverse(d=>{var i;d instanceof H0&&(d.geometry.dispose(),(d.name.startsWith("banana-")||d.name==="W1-sign")&&((i=d.material.map)==null||i.dispose(),d.material.dispose()))})};for(const[d,i]of n)h("W1-"+d,i,t[d]);return e}const gs=.051;function Id(t){const o=new no;o.name="Eva-steps",o.position.set(Bo.ox,0,Bo.oz),o.rotation.y=Math.atan2(-Bo.az,Bo.ax);const e=new L0,n=new L0,[s,a]=de.across;de.risers.forEach((f,p)=>{const v=de.risers[p+1]??de.end,w=.5*(p+1)/de.risers.length,l=w-gs;e.box(f,0,s,v,l,a),n.box(f,l,s,f+gs,w,a),n.quad([f+gs,l,s],[f+gs,w,s],[v,w,s],[v,l,s]),n.quad([v,l,a],[v,w,a],[f+gs,w,a],[f+gs,l,a]),n.quad([v,l,s],[v,w,s],[v,w,a],[v,l,a])});function r(f,p,v){const w=(i,u)=>e.vertex([i,u,f],[0,0,v],i,u),l=w(0,0),c=w(p,0),d=w(p,.5*p/de.end);e.tri(l,v>0?c:d,v>0?d:c)}r(-.64,de.end,-1),r(s,de.risers[0],1);for(const[f,p]of[[-1.05,-.64],[a,1.05]])e.quad([de.end,0,f],[de.end,0,p],[de.end,.5,p],[de.end,.5,f]);const h=q0({key:"eva-stone",surface:`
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
}`});for(const f of[new H0(e.build(),t.painted),new H0(n.build(),h)])f.name=f.material===h?"Eva-stone":"Eva-risers",f.castShadow=f.receiveShadow=!0,o.add(f);return o}const B1=Or.regions.filter(t=>t.kind==="lawn").map(t=>t.ring),_d="elena-south-lawn-west-wall",ws=(t,o)=>ae(t,[o[0]-t[0],o[1]-t[1]]),z1=(t,o)=>Math.hypot(o[0]-t[0],o[1]-t[1]);function Hn(t){return(o,e,n,s,a,r,h)=>{const[f,p]=pt(t,(e+n)/2,(s+a)/2);o.obox(f,p,t.ax,t.az,Math.abs(n-e),Math.abs(a-s),r,h)}}function jr(t,o,e,n){for(let s=1;s<o.length;s++){const a=o[s-1],r=o[s];Hn(ws(a,r))(t,-.012,z1(a,r)+.012,-e/2,e/2,0,n)}}function Wr(t,o,e,n,s=!1,a=!1,r){const h=e/2,f=Math.min(.02,h*.68),p=o.map(([c,d])=>new Me(c,d)),v=[],w=(c,d,i=0)=>{const u=[];r!==void 0&&(i=Math.max(i,r-n));const b=(x,g,M,z)=>u.push(t.vertex([c.x-d.y*x,g>0?g+i:0,c.y+d.x*x],[-d.y*M,z,d.x*M],x,g));b(-h,0,-1,0);for(const x of[-1,1])for(let g=0;g<=5;g++){const M=(x<0?g:5-g)*Math.PI/10;b(x*(h-f+f*Math.cos(M)),n-f+f*Math.sin(M),x*Math.cos(M),Math.sin(M))}b(h,0,1,0),v.push(u)},l=p.length;p.forEach((c,d)=>{const i=c.clone().sub(p[(d+l-1)%l]).normalize(),u=p[(d+1)%l].clone().sub(c).normalize();if(!s&&(d===0||d===l-1)){if(w(c,d===0?u:i,a&&d===0?ce:0),a&&d===0){const z=R0(oe,c.x,c.y)[0],k=u.x*oe.ax+u.y*oe.az;w(c.clone().addScaledVector(u,(vo-z)/k),u,ce)}return}const b=Math.atan2(i.cross(u),i.dot(u));if(Math.abs(b)<.001){w(c,u);return}const x=h+.006,g=c.clone().addScaledVector(i,-x*Math.tan(Math.abs(b)/2)),M=g.clone().addScaledVector(new Me(-i.y,i.x),Math.sign(b)*x);for(let z=0;z<=10;z++){const k=b*z/10,m=g.clone().rotateAround(M,k),y=a&&d===1?ce*R0(oe,m.x,m.y)[0]/vo:0;w(m,new Me(Math.cos(i.angle()+k),Math.sin(i.angle()+k)),y)}}),s&&v.push(v[0]);for(let c=1;c<v.length;c++){const d=v[c-1],i=v[c];for(let u=1;u<d.length;u++)t.tri(d[u-1],d[u],i[u]),t.tri(d[u-1],i[u],i[u-1])}if(!s)for(const c of[v[0].slice().reverse(),v[v.length-1]]){const d=c.map(b=>t.pos.slice(b*3,b*3+3)),i=new tt().subVectors(new tt(...d[1]),new tt(...d[0])).cross(new tt().subVectors(new tt(...d[d.length-1]),new tt(...d[0]))).normalize(),u=d.map(b=>t.vertex(b,[i.x,i.y,i.z],0,b[1]));for(let b=2;b<u.length;b++)t.tri(u[0],u[b-1],u[b])}}function Ad(t){const{s:o,o:e}=es.lamp,n=(a,r)=>pt(Be,o+a,e+r),s=(a,r,h=16,f=[0,0])=>{const p=r.map(([w,l])=>Array.from({length:h},(c,d)=>{const i=.081+(w-2.802)*.045/.333,u=(d+.5)*2*Math.PI/h,b=h===4?Math.SQRT2:1,[x,g]=n(l*b*Math.cos(u)+f[0]*i,l*b*Math.sin(u)+f[1]*i);return[x,w,g]})),v=(w,l)=>a.horizontal(p[w].map(([c,,d])=>[c,d]),r[w][0],l);v(0,!1);for(let w=1;w<p.length;w++)for(let l=0;l<h;l++){const c=(l+1)%h;a.quad(p[w-1][l],p[w][l],p[w][c],p[w-1][c])}v(p.length-1,!0)};s(t.ironG,[[.09,.081],[.149,.081],[.158,.074],[.165,.069],[.234,.064],[.25,.072],[.267,.072],[.282,.054],[.421,.047],[.435,.053],[.457,.053],[.473,.037],[2.58,.033],[2.59,.039],[2.61,.039],[2.618,.032],[2.67,.034],[2.69,.055],[2.715,.058],[2.727,.047],[2.741,.05],[2.768,.086]]),s(t.ironB,[[2.765,.072],[2.777,.098],[2.796,.098],[2.803,.089]],4),s(t.glass,[[2.802,.081],[3.135,.126]],4);for(const a of[-1,1])for(const r of[-1,1])s(t.ironB,[[2.797,.008],[3.14,.009]],4,[a,r]);s(t.ironB,[[3.134,.144],[3.147,.15],[3.159,.15],[3.17,.136],[3.183,.117],[3.26,.035],[3.272,.027]],4),s(t.ironB,[[3.269,.025],[3.286,.025],[3.293,.013],[3.305,.021],[3.323,.016],[3.345,.003]],12)}function Gd(t,o,e,n,s){const a=new L0;for(const At of B1)a.horizontal(At,.098);const r=new H0(a.build(),o.lawn);r.name="elena-junction-lawns",r.receiveShadow=!0,e.add(r);const h=new L0;for(const At of Or.borders){const u0=At.id==="cervantes-elena-lawn-1-curb",g0=u0?[B1[0][3],...At.points]:At.points;Wr(h,g0,.106,.145,!1,u0)}const f=Or.regions.find(At=>At.id==="cervantes-lawn-door-path");t.terra.horizontal(f.ring,.006);for(const At of Ds.planters)Wr(h,At.ring,At.wall,At.height,!0);const p=ae(Ce.origin,Ce.along),v=Ce.steps[0],[w,l]=R0(oe,...pt(p,v.width/2+.07,v.back)),c=.235,d=(Ce.bed.height-c)*vo/ce;Wr(h,[[5.02,.85],[d,.85],[w,.85],[w,l]].map(([At,u0])=>pt(oe,At,u0)),.14,c,!1,!0,Ce.bed.height);const u=new H0(h.build(),o.lawnLime);u.name="elena-lawn-lime",u.receiveShadow=u.castShadow=!0,e.add(u);const b=(At,u0,g0,Nt,Gt)=>{const w0=Hn(At),s0=u0-g0/2,Yt=u0+g0/2,r0=Math.sign(Gt);for(let Ht=0;Ht<10;Ht++){const O=s0+g0*Ht/10;w0(t.timberDark,O,O+g0/10-.004,Gt,Gt+r0*.033,.07,Nt)}for(const Ht of[s0-.09,Yt])w0(t.painted,Ht,Ht+.09,Gt,Gt+r0*.085,0,Nt+.12);w0(t.painted,s0-.1,Yt+.1,Gt,Gt+r0*.12,Nt,Nt+.12),w0(t.terra,s0-.04,Yt+.04,Gt,Gt+r0*.2,0,.1),w0(t.ironB,Yt-.17,Yt-.08,Gt+r0*.03,Gt+r0*.094,1,1.046)};for(const At of I1.walls.filter(u0=>u0.id.startsWith("elena-south-")))for(let u0=1;u0<At.points.length;u0++){const g0=At.points[u0-1],Nt=At.points[u0],Gt=ws(g0,Nt),w0=z1(g0,Nt),s0=At.thickness/2,Yt=Hn(Gt),r0=At.id==="elena-south-mouth-patio-wall"&&u0===1,Ht=r0?.765:0,O=r0?.142:0;if(r0&&Yt(t.painted,0,w0,-s0,s0,0,O),Yt(t.painted,Ht,w0,-s0,s0,O,At.height),Yt(t.painted,Ht-.025,w0+.025,-s0-.03,s0+.03,At.height,At.height+.065),r0){const ot=s0+.03;t.painted.horizontal([pt(Gt,Ht-.025,-ot),pt(Gt,w0+.025,-ot),pt(Gt,w0+.025,ot),pt(Gt,Ht-.025,ot)],At.height,!1)}for(const ot of At.doors){const[st]=R0(Gt,ot.at[0],ot.at[1]);st>0&&st<w0&&b(Gt,st,ot.width,ot.height,-s0)}for(const ot of es.climbers.filter(st=>st.wall===At.id&&st.segment===u0-1)){const st=ot.side==="west"?1:-1;s.push({p:pt(Gt,ot.from,st*s0),q:pt(Gt,ot.to,st*s0),n:[st*Gt.cx,st*Gt.cz],top:ot.height+.24,base:ot.height*.46})}if(At.id===_d&&u0===1){const ot=es.sign;[...ot.plaques].reverse().forEach((st,rt)=>{const[kt,nt]=pt(Gt,ot.from+ot.plaqueWidth/2+rt*(ot.plaqueWidth+ot.gap),-s0);n.push({x:kt,z:nt,y:ot.y,nx:-Gt.cx,nz:-Gt.cz,text:st,w:ot.plaqueWidth,h:ot.plaqueHeight,darkTiles:!0})})}}for(const At of es.facade){const u0=Hn(ws(At.face[0],At.face[1]));for(const g0 of At.boxes)u0(t.painted,g0.along[0],g0.along[1],-g0.out[1],-g0.out[0],g0.y[0],g0.y[1])}const x=Ds.planters.find(At=>At.id==="elena-south-east-bed-mouth");t.coir.horizontal(x.ring,.108),Ad(t);const{wall:g,pergola:M,steps:z}=Mn,[k,m]=g.points,y=ws(k,m);jr(t.painted,g.points,g.thickness,g.height),jr(t.painted,g.points,g.thickness+.05,.14),b(y,g.door.along,g.door.width,g.door.height,g.thickness/2);const[P,I]=M.points,T=ws(P,I),E=z1(P,I),_=Hn(T),A=M.depth/2,G=M.width/2;for(const At of[0,E])_(t.ironG,At-G/2,At+G/2,-.05,.05,0,M.height),_(t.ironG,At-G,At+G,-.08,.08,0,.18),_(t.painted,At-G,At+G,-A,A,M.height-.1,M.height+.04);const D=new Jn;D.moveTo(-.1,0),D.quadraticCurveTo(E/2,.36,E+.1,0),D.lineTo(E+.1,.13),D.quadraticCurveTo(E/2,.49,-.1,.13),D.closePath();const W=new xs(D,{depth:.094,bevelEnabled:!1,curveSegments:24});W.rotateY(-Math.atan2(T.az,T.ax));for(const At of[-A,0,A-.094]){const u0=new H0(W,o.painted),[g0,Nt]=pt(T,0,At);u0.position.set(g0,M.height,Nt),u0.castShadow=u0.receiveShadow=!0,e.add(u0)}for(let At=0;At<=12;At++){const u0=At/12,g0=M.height+.105+.18*(1-(2*u0-1)**2);_(t.timberDark,u0*E-.022,u0*E+.022,-A-.06,A+.06,g0,g0+.05)}const q=Qs.planter,j=cc;jr(t.painted,[...j,j[0]],q.wall,q.height),t.coir.horizontal(j,q.height-.025);const L=Hn(e1);L(t.painted,0,z.risers[0],-.41,.41,-.04,.005),z.risers.forEach((At,u0)=>{const g0=z.risers[u0+1]??z.end,Nt=qn*(u0+1)/z.count;L(t.painted,At,g0,-.41,.41,0,Nt),L(t.terra,At+.065,g0,-.39,.39,Nt,Nt+.004)});const R=Hn(Bo),V=In.gatewayAlong,B=In.opening/2,N=.51+In.height;for(const At of[-1,1]){R(t.painted,V-.15,V+.15,At*B,At*(B+In.pierWidth),0,N);for(let u0=0;u0<=9;u0++){const g0=V-.95+u0*.09;R(t.ironG,g0-.01,g0+.01,At*.816,At*.842,.54,N-.08)}for(const u0 of[.54,.73,1.52,N-.3,N-.1])R(t.ironG,V-.97,V-.12,At*.807,At*.85,u0,u0+.03)}R(t.painted,V-.15,V+.15,-B-In.pierWidth,B+In.pierWidth,N,N+In.headHeight),R(t.painted,V-.2,V+.2,-B-.33,B+.33,N+In.headHeight,N+In.headHeight+.07);const U=Qs.gateway,[$,at]=U.points,ht=ws($,at),_t=Hn(ht),zt=ws(Qs.lane.from,Qs.lane.to),Ut=-R0(zt,...$)[1]/(ht.ax*zt.cx+ht.az*zt.cz),[Kt,t0]=U.opening.map(At=>Ut+At),p0=U.pier;_t(t.painted,0,Kt,-.125,.125,0,U.height),_t(t.painted,t0,z1($,at),-.125,.125,0,U.height);for(const At of[Kt-p0.width,t0])_t(t.painted,At,At+p0.width,-.37/2,p0.depth/2,0,p0.height);_t(t.painted,Kt,t0,-.125,.125,U.height,p0.height),_t(t.painted,Kt-.46,t0+.46,-.23,.23,p0.height,p0.height+.1);for(let At=0;At<14;At++)_t(t.ironB,t0-.042,t0,.11+At*.106,.126+At*.106,.05,1.95);for(const At of[.05,.88,1.92])_t(t.ironB,t0-.046,t0,.11,1.51,At,At+.04)}const cc=[...Qs.planter.ring,...Mn.cap.ring.slice(1,-1).reverse()];function Td(t){const o=B0+.3,e=B0+Za+.12,n=Ws/2+.04;for(const{side:s,bays:a}of wa){const r=(h,f,p,v,w,l,c)=>{const[d,i]=pt(E0,(f+p)/2,s*(v+w)/2);h.obox(d,i,E0.ax,E0.az,p-f,w-v,l,c),l>0&&h.horizontal(ze(E0,f,p,s*v,s*w),l,!1)};for(const h of a)r(t.stucco,h-n-.005,h+n+.005,o-.005,e+.005,Cn-.005,5.8),r(t.stucco,h-n-.005,h+n+.005,e-.06,e+.005,0,Cn);r(t.stucco,.003,1.02,o-.005,B0+1.005,Cn-.005,5.76),r(t.painted,-.32,.035,B0-.115,o+.018,0,.74),r(t.painted,-.33,.048,B0-.126,o+.028,.74,.776)}}const Pi=["reference/photos/02-pool-from-upper-floor-2020-12.png"],Rr=["IMG_2193.jpg","IMG_2194.jpg","IMG_2195.jpg"],Ed=[{id:"middle-pool-south-west-fronts",from:[-124.08,106.29],to:[-112.53,99.32],openings:[{u:2.55,width:1.8,y:.06,top:2.3,kind:"shutters"},{u:2.58,width:.9,y:3.95,top:5.35,kind:"shutters"},{u:6.88,width:1.88,y:.06,top:2.33,kind:"door",hood:!0},{u:6.95,width:.94,y:3.85,top:5.25,kind:"window"},{u:10.4,width:.92,y:.06,top:2.25,kind:"shutters"},{u:12.25,width:.92,y:.06,top:2.25,kind:"shutters"},{u:10.7,width:.95,y:3.02,top:5.2,kind:"shutters"},{u:12.05,width:.95,y:3.02,top:5.2,kind:"shutters"}],lamps:[[5.4,1.85],[8.35,1.85]],bay:{from:1.2,to:4.05,top:3.9},balcony:{from:8.85,to:13.4,floor:3,depth:1.38},confidence:"photographed",evidence:Pi},{id:"middle-pool-south-east-front",from:[-112.53,99.32],to:[-105.42,95.06],openings:[{u:2.7,width:1.15,y:.06,top:2.3,kind:"shutters"},{u:2.2,width:1,y:3.8,top:5.15,kind:"shutters"},{u:6.2,width:1.15,y:.06,top:2.3,kind:"shutters"},{u:6.2,width:1,y:3.8,top:5.15,kind:"shutters"}],lamps:[],confidence:"estimated",evidence:Pi},{id:"middle-pool-east-front-gate-bay",from:[-113.25,84.44],to:[-112.56,85.77],openings:[{u:.72,width:.95,y:.06,top:2.2,kind:"door"}],lamps:[],confidence:"estimated",evidence:Rr},{id:"middle-pool-east-front-first-bay",from:[-112.91,86],to:[-111.69,87.91],openings:[{u:1.13,width:1.6,y:.06,top:2.35,kind:"shutters"},{u:1.13,width:1,y:3.2,top:5.1,kind:"shutters",rail:!0}],lamps:[[.14,1.85],[2.13,1.85]],confidence:"estimated",evidence:Rr},{id:"middle-pool-east-front-second-bay",from:[-111.1,89.06],to:[-109.83,91.09],openings:[{u:1.2,width:1.6,y:.06,top:2.35,kind:"shutters"},{u:1.2,width:1,y:3.2,top:5.1,kind:"shutters",rail:!0}],lamps:[[.16,1.85],[2.24,1.85]],confidence:"inferred",evidence:Rr}],qd=[[-116.64,101.87],[-117.36,100.62],[-113.19,98.2],[-112.53,99.32]];function Dd(t,o){const e=(n,[s,a])=>{const r=n.to[0]-n.from[0],h=n.to[1]-n.from[1],f=Math.hypot(r,h),p=((s-n.from[0])*r+(a-n.from[1])*h)/f;return p>-.05&&p<f+.05&&Math.abs((s-n.from[0])*h-(a-n.from[1])*r)/f<.12};return Ed.find(n=>e(n,t)&&e(n,o))}function jd(t,o,e,n){const s=Math.hypot(e.to[0]-e.from[0],e.to[1]-e.from[1]),a=[(e.to[0]-e.from[0])/s,(e.to[1]-e.from[1])/s],r=a[0]*o.d[0]+a[1]*o.d[1]>0,h=(e.from[0]-o.p[0])*o.d[0]+(e.from[1]-o.p[1])*o.d[1],f=u=>h+(r?u:-u),p=(u,b,x)=>[o.p[0]+o.d[0]*u+o.n[0]*b,x,o.p[1]+o.d[1]*u+o.n[1]*b],v=(u,b,x,g,M,z,k)=>{const[m,,y]=p((b+x)/2,(g+M)/2,0);u.obox(m,y,o.d[0],o.d[1],Math.abs(x-b),Math.abs(M-g),z,k)},w=(u,b,x,g=[])=>{const M=u.vertexCount,z=[b,...g].flat(),k=[o.n[0],0,o.n[1]];for(const[y,P]of z)u.vertex(p(y,x,P),k,y,P);const m=y=>y.map(([P,I])=>new Me(P,I));for(const[y,P,I]of Cs.triangulateShape(m(b),g.map(m))){const[T,E,_]=[z[y],z[P],z[I]];(E[0]-T[0])*(_[1]-T[1])-(E[1]-T[1])*(_[0]-T[0])>0?u.tri(M+y,M+I,M+P):u.tri(M+y,M+P,M+I)}},l=u=>Math.min(.24,u*.16),c=(u,b=0)=>{const x=f(u.u),g=u.width/2+b,M=l(u.width),z=[[x-g,u.y],[x+g,u.y]];for(let k=0;k<=14;k++){const m=1-k/7;z.push([x+m*g,u.top+b-M*m*m])}return z},d=u=>f(u)>=0&&f(u)<o.len,i=e.openings.filter(u=>f(u.u)-u.width/2>0&&f(u.u)+u.width/2<o.len);w(t.stucco,[[0,-.02],[o.len,-.02],[o.len,o.H],[0,o.H]],0,i.map(u=>c(u)));for(const u of i){const b=c(u),x=f(u.u),g=u.width/2,M=l(u.width);b.forEach(([m,y],P)=>{const[I,T]=b[(P+1)%b.length],E=[p(m,0,y),p(I,0,T),p(I,-.17,T),p(m,-.17,y)];t.painted.quad(E[0],E[1],E[2],E[3]),t.painted.quad(E[3],E[2],E[1],E[0])}),w(u.kind==="window"?t.glass:t.timberDark,b,-.17+.01);const z=m=>u.top-M*((m-x)/g)**2,k=-.17+.02;if(u.kind==="window"){v(t.timberDark,x-.03,x+.03,k,k+.03,u.y,u.top-.01);for(const m of[.28,.54,.8])v(t.timberDark,x-g,x+g,k,k+.025,u.y+(u.top-u.y)*m,u.y+(u.top-u.y)*m+.03);for(const m of[-1,1])v(t.timberDark,x+m*(g+.02)-.02,x+m*(g+.02)+.02,0,.42,u.y+.02,u.top-M),v(t.timberDark,x+m*(g-.03)-.03,x+m*(g-.03)+.03,k,k+.04,u.y,u.top-M);v(t.timberDark,x-g-.05,x+g+.05,0,.09,u.y-.06,u.y)}else{const m=u.width>1.4?4:2,y=u.width/m;for(let P=0;P<m;P++){const I=x-g+P*y+.012,T=I+y-.024,E=Math.min(z(I),z(T))-.03;for(const[_,A]of[[I,I+.055],[T-.055,T]])v(t.timber,_,A,k,k+.04,u.y+.02,E);for(const _ of[u.y+.02,u.y+(E-u.y)*.46,E-.08])v(t.timber,I,T,k,k+.038,_,_+.08);if(u.kind==="door")for(const[_,A]of[[.12,.44],[.55,.94]])v(t.timber,I+.1,T-.1,k,k+.03,u.y+(E-u.y)*_,u.y+(E-u.y)*A);else for(let _=u.y+.13;_<E-.09;_+=.058)v(t.timber,I+.05,T-.05,k+.004,k+.03,_,_+.036)}u.y<.3&&v(t.timberDark,x+.03,x+.06,k+.04,k+.08,1.02,1.12),u.y<.3?v(t.terra,x-g,x+g,-.17,.02,0,u.y+.005):v(t.painted,x-g-.08,x+g+.08,0,.09,u.y-.07,u.y)}if(u.hood){const y=g+.3,P=Array.from({length:17},(I,T)=>{const E=2*T/16-1;return[x+E*y,u.top+.36-M*1.1*E*E]});for(let I=0;I<16;I++)for(const[T,E,_]of[[.06,-.12,-.02],[.11,-.02,.05]]){const[A,G]=P[I],[D,W]=P[I+1],q=j=>{t.painted.quad(j[0],j[1],j[2],j[3]),t.painted.quad(j[3],j[2],j[1],j[0])};q([p(A,T,G+E),p(D,T,W+E),p(D,T,W+_),p(A,T,G+_)]),q([p(A,0,G+_),p(D,0,W+_),p(D,T,W+_),p(A,T,G+_)]),q([p(A,0,G+E),p(D,0,W+E),p(D,T,W+E),p(A,T,G+E)])}}if(u.rail){const m=u.y,y=g+.12;v(t.painted,x-y,x+y,0,.24,m-.09,m),v(t.ironB,x-y,x+y,.2,.23,m+.93,m+.96);for(let P=x-y;P<=x+y+.01;P+=.115)v(t.ironB,P-.007,P+.007,.208,.222,m,m+.93);for(const P of[-1,1])v(t.ironB,x+P*y-.01,x+P*y+.01,0,.23,m+.93,m+.96)}}if(e.bay&&d((e.bay.from+e.bay.to)/2)){const{from:u,to:b,top:x}=e.bay,[g,M]=[f(u),f(b)].sort((y,P)=>y-P),z=e.openings.find(y=>y.y<.3&&y.u>u&&y.u<b),k=[[g,0],[g,x],[M,x],[M,0]],m=c(z,.02).slice(2);w(t.stucco,[...k,[f(z.u)+z.width/2+.02,0],...m,[f(z.u)-z.width/2-.02,0]],.09);for(const y of[g,M])for(const P of[!1,!0]){const I=[p(y,0,0),p(y,.09,0),p(y,.09,x),p(y,0,x)];P&&I.reverse(),t.stucco.quad(I[0],I[1],I[2],I[3])}for(const[y,P,I]of[[.13,-.62,-.56],[.16,-.3,-.2],[.22,-.09,0]])v(t.painted,g-y+.09,M+y-.09,0,y,x+P,x+I)}if(e.balcony&&d((e.balcony.from+e.balcony.to)/2)){const{from:u,to:b,floor:x,depth:g}=e.balcony,[M,z]=[f(u),f(b)].sort((G,D)=>G-D);v(t.timberDark,M,z,0,g,x-.1,x),v(t.painted,M-.04,z+.04,0,g+.05,x-.2,x-.1);const k=o.H-.42;for(const G of[M+.07,z-.07]){v(t.timberDark,G-.055,G+.055,g-.13,g-.02,x,k),Vt(t.timberDark,new tt(...p(G,.01,x-.95)),new tt(...p(G,g*.62,x-.2)),.05),v(t.timberDark,G-.03,G+.03,0,g-.1,x+.88,x+.94);for(let D=.1;D<g-.15;D+=.125)v(t.timberDark,G-.016,G+.016,D,D+.032,x,x+.88)}v(t.timberDark,M,z,g-.11,g-.04,x+.88,x+.94);for(let G=M+.17;G<z-.12;G+=.125)v(t.timberDark,G-.016,G+.016,g-.09,g-.058,x,x+.88);v(t.timberDark,M,z,g-.14,g,k,k+.14);const m=g+.3,y=k+.16,P=o.H+.02,I=Math.hypot(m,P-y),T=z-M+.3,E=[p(M-.15,m,y),p(z+.15,m,y)],_=[p(z+.15,0,P),p(M-.15,0,P)];t.roof.quadUV(E[1],E[0],_[1],_[0],[T,0],[0,0],[0,I],[T,I]),t.roof.quadUV(E[0],E[1],_[0],_[1],[0,0],[T,0],[T,I],[0,I]);const A=G=>[G[0],G[1]-.05,G[2]];t.soffit.quad(A(E[0]),A(E[1]),A(_[0]),A(_[1])),t.soffit.quad(A(_[1]),A(_[0]),A(E[1]),A(E[0])),v(t.eaveClay,M-.15,z+.15,m-.05,m+.03,y-.07,y+.05)}for(const[u,b]of e.lamps){if(!d(u))continue;const x=f(u);v(t.painted,x-.07,x+.07,0,.03,b-.02,b+.34),v(t.lantern,x-.055,x+.055,.04,.15,b+.03,b+.27);for(const z of[-1,1])for(const k of[.035,.145])v(t.painted,x+z*.06-.01,x+z*.06+.01,k,k+.018,b,b+.3);v(t.painted,x-.085,x+.085,.02,.18,b+.29,b+.33),v(t.painted,x-.075,x+.075,.025,.17,b-.02,b+.02);const[g,,M]=p(x,.1,0);n.push({x:g,y:b+.15,z:M,hanging:!1})}}const T2=JSON.parse(`[{"id":"o1","kind":"pool_steps","x":-179.26,"z":17.59,"evidence":"photo:reference/03-07 (north pool, sent in chat)"},{"id":"o2","kind":"pool_ladder","x":-177.88,"z":22.53,"evidence":"photo:IMG_2205.jpg, IMG_2206.jpg (solved station camera)","note":"Moved 2026-11-15 with the corrected water ring (data/pool_ring_corrections.json): its rails' deck anchors cast through the solved IMG_2205 camera to (-178.11, 23.3) and (-177.61, 23.28), and it descends over the south-west tongue's north edge into the west lobe; it stood on the old rounded nose."},{"id":"o3","kind":"pool_ladder","x":-172.62,"z":16.88,"evidence":"photo:IMG_2205.jpg, IMG_2204.jpg (solved station camera)","note":"Moved 2026-11-15 with the corrected water ring: the east ladder descends into the ladder pocket north of the deck tongue (deck anchors cast through the solved IMG_2205 camera to (-172.45, 17.46) and (-172.0, 17.43)); no ladder stands at the tongue's tip, where it was."},{"id":"o4","kind":"pump_box","x":-171.28,"z":19.6,"evidence":"photo:IMG_2205.jpg, IMG_2204.jpg (solved station camera)","turn":40.1,"note":"Moved 2026-11-15 and refitted after review: the box (model size 1.1 by 0.9 by 0.57 m) fitted jointly to its visible corners in the solved IMG_2205 (base left and front, top left, front and right) and IMG_2204 (top left, front and right) cameras: centre (-171.28, 19.60), turned 40 degrees; corners within 1-10 px, about 0.08 m rms, worst 0.15 m. It stood about 1.4 m west, crowding the corrected deck tongue's coping."},{"id":"o5","kind":"life_ring","x":-181.36,"z":16,"evidence":"photo:IMG_2204.jpg, IMG_2205.jpg (solved station camera)","note":"Refitted 2026-12-03 through solved IMG_2204 and IMG_2205 cameras onto the north deck edge left of the steps."},{"id":"o6","kind":"life_ring","x":-170.94,"z":16.86,"evidence":"photo:IMG_2204.jpg, IMG_2205.jpg (solved station camera)","note":"Moved 2026-12-03: casts through solved IMG_2204 and IMG_2205 cameras (0.37 m agreement) to the north-east deck edge north of the pump box; it previously stood ~4.8 m too far south."},{"id":"np-life-ring-west","kind":"life_ring","x":-178.35,"z":24.68,"evidence":"photo:IMG_2204.jpg, IMG_2206.jpg (solved station camera)","note":"Added 2026-12-03: third life ring on the south-west pool deck beside the Strelitzia clump (0.56 m agreement between IMG_2204 and IMG_2206)."},{"id":"o7","kind":"bird_of_paradise","x":-178.87,"z":26.5,"evidence":"photo:IMG_2204.jpg, IMG_2206.jpg (solved station camera)","note":"Moved 2026-12-03: tall left Strelitzia stem casts through solved IMG_2204 and IMG_2206 cameras (0.57 m agreement) to the lawn right against the south-west deck coping; it previously stood ~7.5 m too far north-west."},{"id":"o8","kind":"bird_of_paradise","x":-178.15,"z":26.19,"evidence":"photo:IMG_2204.jpg, IMG_2206.jpg (solved station camera)","note":"Moved 2026-12-03: right Strelitzia clump casts through solved IMG_2204 and IMG_2206 cameras (0.49 m agreement) right beside o7 against the south-west deck coping."},{"id":"o9","kind":"feathery_tree","x":-168.46,"z":11.7,"evidence":"photo:IMG_2204.jpg, IMG_2205.jpg (solved station camera)","note":"Moved 2026-11-15 with the north side re-trace: its trunk foot casts through the solved IMG_2205 camera to (-168.46, 11.7), on the lawn just south of the north paving. Its canopy overhangs the Calle Isabel route as photographed (canopyOverhangs, Dave 2026-11-16).","canopyOverhangs":true},{"id":"o10","kind":"feathery_tree","x":-163.66,"z":17.09,"evidence":"photo:reference/03-07 (north pool, sent in chat)","canopyOverhangs":true},{"id":"o12","kind":"gnarled_pollard","x":-175.35,"z":7,"turn":25,"evidence":"photo:IMG_2205.jpg, IMG_2204.jpg (solved station camera)","onTerrace":true,"note":"Moved 2026-11-15: both station cameras put the trunk at x -175.35 (IMG_2205 x 507, IMG_2204 x 1185), standing in the north patio in front of the grey awning; depth from the wall follows the photo (the single station fixes depth near the house fronts only to 1-2 m). Switched 2026-12-03 to gnarled_pollard (public/models/trees/gnarled-pollard.glb) to match the bare forked pollarded trunk photographed in IMG_2204 and IMG_2205."},{"id":"np-nw-terrace-tree","kind":"feathery_tree","x":-193.2,"z":20.6,"evidence":"photo:IMG_2204.jpg, IMG_2206.jpg (solved station camera)","onTerrace":true,"canopyOverhangs":true,"note":"Added 2026-12-03: large spreading feathery tree overhanging the north-west raised terrace dining table (IMG_2204 far left, IMG_2206 centre); trunk base cast onto the 1.93 m terrace floor."},{"id":"o13","kind":"yucca","x":-164.2,"z":22.45,"evidence":"photo:IMG_2204.jpg, IMG_2205.jpg (solved station camera)","note":"Moved 2026-11-15: the yucca's trunk base casts through the solved IMG_2205 camera to (-164.2, 22.5), on the lawn at Calle Isabel's edge just behind the white post; it was 6 m away.","canopyOverhangs":true},{"id":"o26","kind":"pool_steps","x":-125.57,"z":89.35,"evidence":"photo:reference/08-12 (middle pool, sent in chat)","steps":{"form":"curved","length":3.4,"wallAt":[-123.45,87.74]},"note":"IMG_2195 (camera not solved): three treads curving round the inside of the lobe end, with the double handrail o27 on the deck at their west end. Drawn curved along the wall from beside o27 into the north-east lobe end (steps.wallAt, read by eye from IMG_2195); the marker itself is unchanged."},{"id":"o27","kind":"pool_ladder","x":-125.17,"z":87.75,"evidence":"photo:reference/08-12 (middle pool, sent in chat)","fitting":"step-rail","note":"IMG_2195: a double handrail sloping down into the water at the west end of the curved steps (o26), not a ladder; drawn as the step handrail."},{"id":"o28","kind":"pool_ladder","x":-134.17,"z":92.55,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o29","kind":"life_ring","x":-121.37,"z":89.15,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o30","kind":"life_ring","x":-135.77,"z":95.35,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o31","kind":"bird_of_paradise","x":-136.77,"z":90.75,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o32","kind":"bird_of_paradise","x":-137.57,"z":92.35,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o33","kind":"bird_of_paradise","x":-136.37,"z":93.35,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o34","kind":"palm","x":-122.57,"z":81.95,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o35","kind":"pollarded_tree","x":-138.07,"z":82.45,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o36","kind":"feathery_tree","x":-142.07,"z":86.45,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o37","kind":"feathery_tree","x":-139.07,"z":98.45,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o38","kind":"feathery_tree","x":-126.07,"z":103.95,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o39","kind":"oleander","x":-141.57,"z":94.95,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o40","kind":"oleander","x":-140.77,"z":95.4,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o41","kind":"oleander","x":-139.97,"z":95.85,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o42","kind":"oleander","x":-139.17,"z":96.3,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o43","kind":"oleander","x":-138.37,"z":96.75,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o46","kind":"parasol","x":-135.07,"z":80.95,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o47","kind":"parasol","x":-118.07,"z":85.95,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"calle-elena-1","kind":"passage","x":-158.8,"z":41.2,"evidence":"photo:IMG_2255.jpg","note":"Covered walkway 'Calle Elena' through the terrace; it is the narrow 3 m x 9 m strip outline running WSW-ENE (axis about 240/060 deg). Round arch at each end, house doors both sides, pendant lantern, pebble mosaic in floor."},{"id":"calle-elena-2","kind":"sign","x":-157,"z":38.4,"evidence":"photo:IMG_2254.jpg","note":"Tile street sign 'CALLE ELENA 18 36' on the north wall of the passage, about 1.5 m in from the east arch, above the 'agua potable' hatch. ('CASA WILKES' house plaque is by the next door west.)"},{"id":"calle-elena-3","kind":"plant_pot","x":-162.58,"z":41.96,"evidence":"photo:IMG_2202.jpg","note":"Large terracotta pot with shrub, inside the passage against the north pillar of the west arch.","scale":0.8,"potOnly":true},{"id":"calle-elena-4","kind":"plant_pot","x":-161.85,"z":43.55,"evidence":"photo:IMG_2202.jpg","note":"Matching terracotta pot with shrub against the south pillar of the west arch.","scale":0.8,"potOnly":true},{"id":"calle-elena-5","kind":"yucca","x":-163.21,"z":44.44,"evidence":"photo:IMG_2202.jpg","note":"Slim dracaena: one trunk, one crown of strap leaves, in the bed on the south (left) side of the small court just west of the passage arch. Drawn by src/elena-walkway.ts.","ownModel":true},{"id":"calle-elena-7","kind":"tree","x":-149.3,"z":37,"evidence":"photo:IMG_2203.jpg","note":"Mature magnolia (round dark crown) in the hedge-edged bed directly opposite the east arch of the passage, about 6 m beyond it, in front of the white patio wall. Also the far tree in IMG_2200."},{"id":"calle-elena-8","kind":"tree","x":-147.2,"z":42.8,"evidence":"photo:IMG_2200.jpg","note":"Second mature magnolia in the same bed, roughly 6 m SSE of the first, same distance from the lane; position along the bed is +/- 3 m."},{"id":"calle-elena-12","kind":"lamp_post","x":-152.5,"z":59.3,"evidence":"photo:IMG_2252.jpg","note":"Tall dark-green lamp post with lantern on the south edge of the E-W lane, at the east side of the mouth of the path that runs SSE, just NW of the corner of the house at the bottom of the patch. Also in IMG_2196 (right foreground) and IMG_2220."},{"id":"calle-elena-14","kind":"bougainvillea","x":-154.6,"z":56.4,"evidence":"photo:IMG_2196.jpg","note":"Magenta bougainvillea over the patio wall on the north side of the E-W lane, left (west) of the brown patio door with two steps; seen from above in IMG_2220."},{"id":"main-pool-1","kind":"palm","x":-29.29,"z":113.31,"evidence":"photo:web-main-pool-2026-10-12","note":"Tall palms beside pool and across seaward lawn; approximate placement from supplied web views, not surveyed"},{"id":"main-pool-6","kind":"bird_of_paradise","x":-4.43,"z":86.72,"evidence":"photo:web-main-pool-2026-10-12","note":"Large banana-like leaves by toddler pool and terrace; approximate placement from supplied web views, not surveyed"},{"id":"main-pool-7","kind":"bird_of_paradise","x":-3.58,"z":90.75,"evidence":"photo:web-main-pool-2026-10-12","note":"Large banana-like leaves by toddler pool and terrace; approximate placement from supplied web views, not surveyed"},{"id":"main-pool-8","kind":"bird_of_paradise","x":4.07,"z":85.91,"evidence":"photo:web-main-pool-2026-10-12","note":"Large banana-like leaves by toddler pool and terrace; approximate placement from supplied web views, not surveyed"},{"id":"main-pool-12","kind":"life_ring","x":-30.06,"z":100.33,"evidence":"photo:web-main-pool-2026-10-12","note":"Life rings on pool deck; approximate placement from supplied web views, not surveyed"},{"id":"main-pool-13","kind":"life_ring","x":-17.34,"z":102.75,"evidence":"photo:web-main-pool-2026-10-12","note":"Life rings on pool deck; approximate placement from supplied web views, not surveyed. 2026-11-19 (Dave: wrong place): it stood on the pink path at (-20.74, 108.03). IMG_2765 shows this ring just beyond the palm, on the pool-edge fence; moved to the deck 0.9 m from the water there."},{"id":"main-pool-14","kind":"life_ring","x":1.73,"z":97.07,"evidence":"photo:web-main-pool-2026-10-12","note":"Life rings on pool deck; approximate placement from supplied web views, not surveyed"},{"id":"main-pool-15","kind":"pool_ladder","x":-27.78,"z":95.88,"evidence":"photo:web-main-pool-2026-10-12","note":"Steel access rails at main-pool edge; approximate placement from supplied web views, not surveyed"},{"id":"main-pool-16","kind":"pool_ladder","x":-6.78,"z":97.88,"evidence":"photo:web-main-pool-2026-10-12","note":"Steel access rails at main-pool edge; approximate placement from supplied web views, not surveyed"},{"id":"main-pool-17","kind":"pool_ladder","x":-26.77,"z":84.26,"evidence":"photo:web-main-pool-2026-10-12","note":"Steel access rails at main-pool edge; approximate placement from supplied web views, not surveyed"},{"id":"main-pool-18","kind":"blue_sun_lounger","x":-20.4,"z":120.1,"evidence":"photo:web-main-pool-2026-10-12","note":"Blue loungers grouped on the lawn; approximate placement from supplied web views, not surveyed 2026-12-03: moved from (-26.73, 125.41), which is on Calle Guillermo or in the walled gardens west of it, into the lawn strip between the lane and the pink path, where the Esri aerial (public/map/ground.jpg) shows the summer loungers as pale blue marks with two round parasols, about x -21 to -14, z 118 to 127. Position good to about 1 m on the aerial; the loungers are seasonal (the November photos IMG_2764, IMG_2765 show the strip empty)."},{"id":"main-pool-19","kind":"blue_sun_lounger","x":-16.8,"z":118.4,"evidence":"photo:web-main-pool-2026-10-12","note":"Blue loungers grouped on the lawn; approximate placement from supplied web views, not surveyed 2026-12-03: moved from (-24.98, 129.0), which is on Calle Guillermo or in the walled gardens west of it, into the lawn strip between the lane and the pink path, where the Esri aerial (public/map/ground.jpg) shows the summer loungers as pale blue marks with two round parasols, about x -21 to -14, z 118 to 127. Position good to about 1 m on the aerial; the loungers are seasonal (the November photos IMG_2764, IMG_2765 show the strip empty)."},{"id":"main-pool-20","kind":"blue_sun_lounger","x":-18.65,"z":123.7,"evidence":"photo:web-main-pool-2026-10-12","note":"Blue loungers grouped on the lawn; approximate placement from supplied web views, not surveyed 2026-12-03: moved from (-23.13, 123.66), which is on Calle Guillermo or in the walled gardens west of it, into the lawn strip between the lane and the pink path, where the Esri aerial (public/map/ground.jpg) shows the summer loungers as pale blue marks with two round parasols, about x -21 to -14, z 118 to 127. Position good to about 1 m on the aerial; the loungers are seasonal (the November photos IMG_2764, IMG_2765 show the strip empty)."},{"id":"main-pool-21","kind":"blue_sun_lounger","x":-15.05,"z":121.95,"evidence":"photo:web-main-pool-2026-10-12","note":"Blue loungers grouped on the lawn; approximate placement from supplied web views, not surveyed 2026-12-03: moved from (-21.38, 127.25), which is on Calle Guillermo or in the walled gardens west of it, into the lawn strip between the lane and the pink path, where the Esri aerial (public/map/ground.jpg) shows the summer loungers as pale blue marks with two round parasols, about x -21 to -14, z 118 to 127. Position good to about 1 m on the aerial; the loungers are seasonal (the November photos IMG_2764, IMG_2765 show the strip empty)."},{"id":"main-pool-22","kind":"blue_sun_lounger","x":-19.54,"z":121.9,"evidence":"photo:web-main-pool-2026-10-12","note":"Blue loungers grouped on the lawn; approximate placement from supplied web views, not surveyed"},{"id":"main-pool-23","kind":"blue_sun_lounger","x":-17.79,"z":125.5,"evidence":"photo:web-main-pool-2026-10-12","note":"Blue loungers grouped on the lawn; approximate placement from supplied web views, not surveyed"},{"id":"main-pool-24","kind":"blue_sun_lounger","x":-15.94,"z":120.15,"evidence":"photo:web-main-pool-2026-10-12","note":"Blue loungers grouped on the lawn; approximate placement from supplied web views, not surveyed"},{"id":"main-pool-25","kind":"blue_sun_lounger","x":-14.19,"z":123.74,"evidence":"photo:web-main-pool-2026-10-12","note":"Blue loungers grouped on the lawn; approximate placement from supplied web views, not surveyed"},{"id":"main-pool-34","kind":"parasol","x":-20.9,"z":121.8,"evidence":"photo:web-main-pool-2026-10-12","note":"Cream parasols among lawn loungers; approximate placement from supplied web views, not surveyed 2026-12-03: moved from (-20.46, 124.58), which is on Calle Guillermo or in the walled gardens west of it, into the lawn strip between the lane and the pink path, where the Esri aerial (public/map/ground.jpg) shows the summer loungers as pale blue marks with two round parasols, about x -21 to -14, z 118 to 127. Position good to about 1 m on the aerial; the loungers are seasonal (the November photos IMG_2764, IMG_2765 show the strip empty)."},{"id":"main-pool-37","kind":"bougainvillea","x":-37.18,"z":97.13,"evidence":"photo:web-main-pool-2026-10-12","note":"Flowering climbers beside white terrace walls; approximate placement from supplied web views, not surveyed"},{"id":"main-pool-38","kind":"bougainvillea","x":-3.42,"z":75.1,"evidence":"photo:web-main-pool-2026-10-12","note":"Flowering climbers beside white terrace walls; approximate placement from supplied web views, not surveyed"},{"id":"south-pool-1","kind":"pool_steps","x":-87.2,"z":185.5,"evidence":"photo:south-pool-01-looking-north-palm.jpg","note":"Steps with two long sloping steel handrails going down into the water from the north-east corner of the deck. Placed in the short straight-sided stub on the north-east of the surveyed pool outline, which is the only part of the outline that matches (the aerial shows a dark curved mark in the same stub). Also the rail at the near-left edge of south-pool-02 and the left-hand pair of rails in IMG_2188."},{"id":"south-pool-2","kind":"pool_ladder","x":-92.5,"z":187.7,"evidence":"photo:south-pool-02-looking-south-east-sea.jpg","note":"Two-hoop steel ladder on the deck tongue that pushes into the pool from the west (the notch in the west side of the surveyed outline), on its south edge about 0.5 m back from the tip. Rays from IMG_2188 (compass 171 deg) and from south-pool-02 both land within 0.5 m of this point; also the far-centre ladder in south-pool-01."},{"id":"south-pool-3","kind":"pool_ladder","x":-88,"z":192.6,"evidence":"photo:south-pool-02-looking-south-east-sea.jpg","note":"Steel ladder at the south end of the straight edge on the east side of the pointed deck tongue that enters the pool from the south (the V notch in the surveyed outline), i.e. the south-west corner of the south-east lobe. Seen far-left in south-pool-02, near-left in south-pool-01 and left of the pump box in IMG_2188; the three rays agree to about 1 m."},{"id":"south-pool-4","kind":"pump_box","x":-89.9,"z":193.5,"evidence":"photo:south-pool-02-looking-south-east-sea.jpg","note":"White louvred box about 1.5 m long with a blue notice on it, standing on the deck at the base of the pointed south tongue, just behind (south of) the V of the pool edge. Position from rays in south-pool-02, south-pool-01 and IMG_2188, which agree to under 1 m; it is on deck, about 1 m outside the water outline."},{"id":"south-pool-5","kind":"life_ring","x":-86.3,"z":183.5,"evidence":"photo:IMG_2188.jpg","note":"Orange life ring on a post at the north-east edge of the deck, beside the frosted screen by the steps. Ray from IMG_2188 (left of the frosted panels) crossed with the deck edge read from the aerial; the ray from south-pool-01 (ring at far right) lands about 1 m east of this."},{"id":"south-pool-6","kind":"life_ring","x":-86.1,"z":195.1,"evidence":"photo:IMG_2188.jpg","note":"Orange life ring on a post at the south-south-east edge of the deck, left of the ladder as seen from the north. Rays from IMG_2188 and south-pool-02 cross the aerial deck edge within 0.5 m of each other here. One of the two tall curved shower posts stands just behind it."},{"id":"south-pool-7","kind":"life_ring","x":-95,"z":188.5,"evidence":"photo:south-pool-02-looking-south-east-sea.jpg","note":"Orange life ring on a post at the west edge of the deck, next to frosted glass panels and just beyond the base of the west ladder tongue. Rays from south-pool-02, south-pool-01 and IMG_2188 spread over about 1.5 m; placed on the deck edge read from the aerial."},{"id":"south-pool-9","kind":"palm","x":-109.4,"z":173.3,"evidence":"photo:south-pool-01-looking-north-palm.jpg","note":"Very large palm with a thick trunk and heavy crown (Canary type), standing beyond the north end of the terrace west of the pool, by the cross path. In south-pool-01 it is about 6 deg right of the far end of that terrace; the two ways of fixing the bearing (pool fittings, and the terrace end) give rays that pass either side of the one big dark crown on the aerial, about 5 m across and centred here after adding 1 m to x. The palm-frond shadow across the foreground lawn of south-pool-03 fits a big palm at this spot."},{"id":"south-pool-10","kind":"hedge","x":-92.2,"z":202.6,"evidence":"photo:IMG_2188.jpg","note":"Clipped green hedge about 1.5 m high along the front of the patios of the terrace west of the pool; this run starts just north of the end pavilion and passes in front of the barred window and the big arched gate (metre 1 of 8, south to north). Along-run position from rays in IMG_2188 and south-pool-02, which agree to about 1 m; the line is set about 3 m out from the surveyed house face, behind the low white wall, since the photos show wall, a strip of lawn, then hedge."},{"id":"south-pool-11","kind":"hedge","x":-92.7,"z":201.7,"evidence":"photo:IMG_2188.jpg","note":"Clipped green hedge about 1.5 m high along the front of the patios of the terrace west of the pool; this run starts just north of the end pavilion and passes in front of the barred window and the big arched gate (metre 2 of 8, south to north). Along-run position from rays in IMG_2188 and south-pool-02, which agree to about 1 m; the line is set about 3 m out from the surveyed house face, behind the low white wall, since the photos show wall, a strip of lawn, then hedge."},{"id":"south-pool-12","kind":"hedge","x":-93.3,"z":200.8,"evidence":"photo:IMG_2188.jpg","note":"Clipped green hedge about 1.5 m high along the front of the patios of the terrace west of the pool; this run starts just north of the end pavilion and passes in front of the barred window and the big arched gate (metre 3 of 8, south to north). Along-run position from rays in IMG_2188 and south-pool-02, which agree to about 1 m; the line is set about 3 m out from the surveyed house face, behind the low white wall, since the photos show wall, a strip of lawn, then hedge."},{"id":"south-pool-13","kind":"hedge","x":-93.8,"z":199.9,"evidence":"photo:IMG_2188.jpg","note":"Clipped green hedge about 1.5 m high along the front of the patios of the terrace west of the pool; this run starts just north of the end pavilion and passes in front of the barred window and the big arched gate (metre 4 of 8, south to north). Along-run position from rays in IMG_2188 and south-pool-02, which agree to about 1 m; the line is set about 3 m out from the surveyed house face, behind the low white wall, since the photos show wall, a strip of lawn, then hedge."},{"id":"south-pool-14","kind":"hedge","x":-94.4,"z":199,"evidence":"photo:IMG_2188.jpg","note":"Clipped green hedge about 1.5 m high along the front of the patios of the terrace west of the pool; this run starts just north of the end pavilion and passes in front of the barred window and the big arched gate (metre 5 of 8, south to north). Along-run position from rays in IMG_2188 and south-pool-02, which agree to about 1 m; the line is set about 3 m out from the surveyed house face, behind the low white wall, since the photos show wall, a strip of lawn, then hedge."},{"id":"south-pool-15","kind":"hedge","x":-94.9,"z":198.1,"evidence":"photo:IMG_2188.jpg","note":"Clipped green hedge about 1.5 m high along the front of the patios of the terrace west of the pool; this run starts just north of the end pavilion and passes in front of the barred window and the big arched gate (metre 6 of 8, south to north). Along-run position from rays in IMG_2188 and south-pool-02, which agree to about 1 m; the line is set about 3 m out from the surveyed house face, behind the low white wall, since the photos show wall, a strip of lawn, then hedge."},{"id":"south-pool-16","kind":"hedge","x":-95.5,"z":197.2,"evidence":"photo:IMG_2188.jpg","note":"Clipped green hedge about 1.5 m high along the front of the patios of the terrace west of the pool; this run starts just north of the end pavilion and passes in front of the barred window and the big arched gate (metre 7 of 8, south to north). Along-run position from rays in IMG_2188 and south-pool-02, which agree to about 1 m; the line is set about 3 m out from the surveyed house face, behind the low white wall, since the photos show wall, a strip of lawn, then hedge."},{"id":"south-pool-17","kind":"hedge","x":-96,"z":196.3,"evidence":"photo:IMG_2188.jpg","note":"Clipped green hedge about 1.5 m high along the front of the patios of the terrace west of the pool; this run starts just north of the end pavilion and passes in front of the barred window and the big arched gate (metre 8 of 8, south to north). Along-run position from rays in IMG_2188 and south-pool-02, which agree to about 1 m; the line is set about 3 m out from the surveyed house face, behind the low white wall, since the photos show wall, a strip of lawn, then hedge."},{"id":"south-pool-18","kind":"hedge","x":-97.3,"z":194,"evidence":"photo:south-pool-02-looking-south-east-sea.jpg","note":"Next block of the same clipped patio hedge, north of a gap for a patio entrance, in front of the three-arch shuttered arcade (metre 1 of 3, south to north). From south-pool-02 only; the gap either side could be 1 to 2 m out along the line."},{"id":"south-pool-19","kind":"hedge","x":-97.8,"z":193.2,"evidence":"photo:south-pool-02-looking-south-east-sea.jpg","note":"Next block of the same clipped patio hedge, north of a gap for a patio entrance, in front of the three-arch shuttered arcade (metre 2 of 3, south to north). From south-pool-02 only; the gap either side could be 1 to 2 m out along the line."},{"id":"south-pool-20","kind":"hedge","x":-98.3,"z":192.3,"evidence":"photo:south-pool-02-looking-south-east-sea.jpg","note":"Next block of the same clipped patio hedge, north of a gap for a patio entrance, in front of the three-arch shuttered arcade (metre 3 of 3, south to north). From south-pool-02 only; the gap either side could be 1 to 2 m out along the line."},{"id":"south-pool-22","kind":"oleander","x":-89.6,"z":173.2,"evidence":"photo:IMG_2188.jpg","note":"Oleander hedge (narrow leaves, one pink flower) filling the foreground of IMG_2188, along the lawn edge of the patio the photo was taken from. Placed 1.5 m in front of the camera, whose position I fixed at about (-90, 171.5) from the pool fittings and then nudged to the patio edge seen on the aerial; good to about 2.5 m."},{"id":"enrique-steps-1","kind":"yucca","x":-29.42,"z":103.24,"evidence":"photo:web photos of the steps to Enrique's, sent by Dave 2026-10-13 (not bundled)","note":"Spiky clump in the planting bed beside the steps; position approximate"},{"id":"enrique-steps-2","kind":"bird_of_paradise","x":-30.02,"z":101.32,"evidence":"photo:web photos of the steps to Enrique's, sent by Dave 2026-10-13 (not bundled)","note":"Broad-leaved clump in the same bed; position approximate"},{"id":"enrique-steps-3","kind":"yucca","x":-31.31,"z":100.05,"evidence":"photo:web photos of the steps to Enrique's, sent by Dave 2026-10-13 (not bundled)","note":"Spiky clump at the top of the bed; position approximate"},{"id":"dali-strelitzia-1","kind":"bird_of_paradise","x":-180.66,"z":89.76,"evidence":"photo:IMG_3083.jpg, IMG_3082.jpg, IMG_3084.jpg","note":"Flowering Strelitzia nicolai clump in the lawn strip about 1 m west of the path kerb, beside the camera of IMG_3082-3084 (IMG_3083 close-up). Placed from IMG_3082-3085 (19 Nov 2026) in the footpath's own frame: the camera station is the GPS pin projected onto the modelled house-side path centreline (data/dali_cervantes_threshold.json), distances read from ground rows under a 1.5 m camera height and the path's vanishing point. Station ±3.5 m along the path (GPS), ±0.7 m across.","canopyOverhangs":true},{"id":"dali-strelitzia-2","kind":"bird_of_paradise","x":-183.71,"z":82.68,"evidence":"photo:IMG_3084.jpg","note":"Two-stem Strelitzia nicolai clump about 8 m north-west along the path, 0.5 m into the lawn from the kerb (IMG_3084). Placed from IMG_3082-3085 (19 Nov 2026) in the footpath's own frame: the camera station is the GPS pin projected onto the modelled house-side path centreline (data/dali_cervantes_threshold.json), distances read from ground rows under a 1.5 m camera height and the path's vanishing point. Station ±3.5 m along the path (GPS), ±0.7 m across.","canopyOverhangs":true},{"id":"dali-strelitzia-3","kind":"bird_of_paradise","x":-175.39,"z":102.21,"evidence":"photo:IMG_3082.jpg","note":"The tall Strelitzia nicolai clump about 13 m south along the path, mid-lawn (IMG_3082; distance from its height, ±3 m). Stands on the lawn strip continued south in data/dali_strip_levels.json. Placed from IMG_3082-3085 (19 Nov 2026) in the footpath's own frame: the camera station is the GPS pin projected onto the modelled house-side path centreline (data/dali_cervantes_threshold.json), distances read from ground rows under a 1.5 m camera height and the path's vanishing point. Station ±3.5 m along the path (GPS), ±0.7 m across.","canopyOverhangs":true},{"id":"dali-strelitzia-4","kind":"bird_of_paradise","x":-171.48,"z":108.08,"evidence":"photo:IMG_3082.jpg","note":"Further Strelitzia nicolai clump about 20 m south, near the kerb (IMG_3082; ±4 m). Placed from IMG_3082-3085 (19 Nov 2026) in the footpath's own frame: the camera station is the GPS pin projected onto the modelled house-side path centreline (data/dali_cervantes_threshold.json), distances read from ground rows under a 1.5 m camera height and the path's vanishing point. Station ±3.5 m along the path (GPS), ±0.7 m across.","canopyOverhangs":true},{"id":"dali-jacaranda-1","kind":"feathery_tree","x":-177.93,"z":99.12,"evidence":"photo:IMG_3082.jpg","note":"Gnarled, leaning jacaranda with fern-like leaves at the west edge of the lawn strip by the parked cars, about 9 m south along the path (IMG_3082); its canopy hangs over the path and the bays. Placed from IMG_3082-3085 (19 Nov 2026) in the footpath's own frame: the camera station is the GPS pin projected onto the modelled house-side path centreline (data/dali_cervantes_threshold.json), distances read from ground rows under a 1.5 m camera height and the path's vanishing point. Station ±3.5 m along the path (GPS), ±0.7 m across.","canopyOverhangs":true},{"id":"dali-loquat-1","kind":"tree","x":-179.02,"z":84.49,"evidence":"photo:IMG_3085.jpg, IMG_3084.jpg","note":"Loquat in the front garden east of the path, overhanging the path above the garden wall (IMG_3085, top right of IMG_3084). Trunk hidden behind the wall: position ±2 m. Placed from IMG_3082-3085 (19 Nov 2026) in the footpath's own frame: the camera station is the GPS pin projected onto the modelled house-side path centreline (data/dali_cervantes_threshold.json), distances read from ground rows under a 1.5 m camera height and the path's vanishing point. Station ±3.5 m along the path (GPS), ±0.7 m across.","canopyOverhangs":true},{"id":"cervantes-apron-fan-palms","kind":"fan_palm","x":-188.4,"z":75.6,"evidence":"photo:IMG_3088.jpg, IMG_3087.jpg","note":"Clump of multi-trunked Mediterranean fan palms in the raised white planter on the north side of the Cervantes apron, at the south tip of the lawn strip (IMG_3087, IMG_3088). They stand in the raised lawn bed, whose apron end is the planter (data/dali_strip_levels.json); src/dali-strip-levels.ts lifts them onto its surface. ±1.5 m.","canopyOverhangs":true},{"id":"dali-north-fan-palms","kind":"fan_palm","x":-197.62,"z":59.46,"evidence":"photo:IMG_3089.jpg, IMG_3086.jpg","note":"Fan palm clump in the parking-side planted bed immediately north of the sloped white wing wall and west of the Dalí footpath (IMG_2477, IMG_2267, IMG_3089, IMG_3086).","canopyOverhangs":true},{"id":"dali-cycad-1","kind":"cycad","x":-185.2,"z":73,"evidence":"photo:IMG_3086.jpg","note":"Sago cycad in the front garden east of the footpath just north of the apron (IMG_3086, right). ±1.5 m."},{"id":"miguel-banana-1","kind":"banana","x":-170.47,"z":63.99,"evidence":"photo:IMG_3092.jpg, IMG_3090.jpg","note":"Banana plant with a fruit bunch and purple bud in a garden north of Calle de Miguel, behind the lane's north garden wall (IMG_3092, IMG_3090). Placed from the lane, not the phone compass: in each photo the lane's vanishing point gives the true heading (the compasses read 3-8 degrees low), and the plant stands 14 degrees left of the lane in IMG_3092 and 9.7 degrees left in IMG_3090. Those two angles put it 20 m along the lane from its Dalí end and 3.3 m north of the lane centre, good to about ±1 m across and ±3 m along. The first estimate (-175.3, 65.6) stood on the lane side of the garden wall in game. turn -45 faces the photographed side of the model (glTF +z) towards the lane to the south-west.","canopyOverhangs":true,"turn":-45}]`);function Wd(t,o,e=!1){const s=Math.max(96,Math.round(512/o*.22)),a=document.createElement("canvas");a.width=512,a.height=s;const r=a.getContext("2d");r.fillStyle="#e9e6dc",r.fillRect(0,0,512,s);const h=Math.max(1,Math.round(o/.15));r.strokeStyle="rgba(120,120,110,0.55)",r.lineWidth=2;for(let p=1;p<h;p++)r.beginPath(),r.moveTo(p/h*512,0),r.lineTo(p/h*512,s),r.stroke();if(r.strokeStyle="#1d3f8f",r.lineWidth=s*.06,r.strokeRect(s*.07,s*.07,512-s*.14,s-s*.14),r.fillStyle="#1d3f8f",r.font="600 "+Math.round(s*.5)+"px Georgia, 'Times New Roman', serif",r.textAlign="center",r.textBaseline="middle",r.fillText(t,512/2,s*.54,512*.86),t==="CALLE ELENA 18 36"){r.clearRect(0,0,512,s);let p=0;for(const v of t.split(" ")){const w=v.length*34;r.fillStyle="#14181e",r.fillRect(p,15,w,66),r.fillStyle="#faf9ed",r.font="bold 44px Georgia, serif",r.fillText(v,p+w/2,50,w-6),p+=w+12}}if(e||t==="CALLE DE ELENA"||t==="CALLE MIGUEL 1 19"){const p=512/t.length;r.clearRect(0,0,512,s),r.font="bold "+Math.round(s*.81)+"px Georgia, serif",[...t].forEach((v,w)=>{v!==" "&&(r.fillStyle="#181923",r.fillRect(w*p+1,0,p-2,s),r.fillStyle="#fffced",r.fillText(v,(w+.5)*p,s*.54,p-5))})}const f=new Qa(a);return f.colorSpace=Mc,f.anisotropy=4,f}function jn(t,o=18){return new Z1(t.map(([e,n])=>new Me(e,n)),o)}const ic=[-.57,-.834];function Rd(t,o,e){const n=(l,c,d,i,...u)=>{const b=new no;b.name=l,b.position.set(c,qc(c,d),d);for(const x of u)x.castShadow=x.receiveShadow=!0,b.add(x);o.add(b),e.push({x:c,z:d,r:i})},s=oo.bollards.find(l=>l.id==="np-bollard-east"),a=jn([[.12,-.015],[.12,.025],[.115,.033],[.1,.033],[.096,.052],[.09,.06],[.09,.288],[.093,.292],[.093,.31],[.088,.315],[0,.315]],24),r=jn([[.08,.312],[.08,.465],[.077,.49],[.066,.512],[.048,.528],[.026,.537],[0,.54]],24);n(s.id,s.at[0]+.191,s.at[1],.12,new H0(a,t.ironGreen),new H0(r,t.ceramicWhite));const f=T2.find(l=>l.id==="o13"),p=new L0;for(let l=0;l<27;l++){const c=l*2*Math.PI/27,d=Math.sin(c),i=-Math.cos(c);p.seed=l/27,p.obox(.22*d,.22*i,-i,d,.039,.028,l%9===0?-.015:.16,.747)}const v=jn([[0,.17],[.2,.17],[.207,.18],[.207,.758],[.194,.758],[.194,.198],[0,.198]],36),w=jn([[.203,.745],[.231,.745],[.236,.751],[.236,.773],[.229,.78],[.193,.78],[.188,.775],[.188,.746],[.196,.746]],36);n("o13-bin",f.x+ic[0],f.z+ic[1],.24,new H0(p.build(),t.timberBench),new H0(v,t.ironBlack),new H0(w,t.steel))}function Cd(){const t=[[428,-8,180],[430,-6,90],[430,8,90],[425,13,0],[329,13,0],[325,10,-50],[323,4,0],[318,4,0],[315,8,35],[312,9,0],[106,9,0],[102,13,0],[96,13,0],[92,9,0],[69,9,0],[65,13,0],[60,13,0],[56,9,0]],o=new L0,e=64,n=o.vertex([0,-.008,0],[0,-1,0],0,0),s=o.vertex([0,.009,0],[0,1,0],0,0);let a=[];for(const[f,p,v]of t){const w=v*Math.PI/180,l=Array.from({length:e},(c,d)=>{const i=2*Math.PI*d/e,u=Math.cos(i),b=Math.sin(i),x=u*f/1e3,g=b*f/1e3;return o.vertex([x,p/1e3,g],[u*Math.sin(w),Math.cos(w),b*Math.sin(w)],x,g)});for(let c=0;c<e;c++){const d=(c+1)%e;a.length?(o.tri(a[c],l[c],l[d]),o.tri(a[c],l[d],a[d])):o.tri(n,l[c],l[d])}a=l}for(let f=0;f<e;f++)o.tri(s,a[(f+1)%e],a[f]);const r=q0({key:"elena-lawn-cover",surface:`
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
}`}),h=new H0(o.build(),r);return h.name="elena-lawn-cover",h.position.set(-154.68,.098,61.42),h.receiveShadow=!0,h}function Ld(t,o){const e=(v,w,l=t.painted)=>{const c=oo.furniture.find(i=>i.id===v),d=new H0(w.build(),l);d.name=v+(l===t.painted?"":"-canopy"),d.rotation.y=(c.turn??0)*Math.PI/180,d.position.set(c.at[0],fs,c.at[1]),d.castShadow=d.receiveShadow=!0,o.add(d)};function n(v,w,l,c,d=!1){const i=l+c*.21;for(const u of[w-.21,w+.21]){for(const b of[i,l-c*.21])v.box(u-.015,0,b-.015,u+.015,b===i?.85:d?.62:.42,b+.015);d&&v.box(u-.02,.62,l-.23,u+.02,.66,l+.23)}v.box(w-.23,.42,l-.23,w+.23,.46,l+.23);for(let u=0;u<4;u++){const b=.515+.097*u;v.box(w-.225,b,i-.016,w+.225,b+.072,i+.016)}}const s=new L0,a=new L0;s.box(-.9,.725,-.45,.9,.755,.45);for(const v of[-1,1]){for(const w of[-.84,.84])s.box(w-.02,0,v*.39-.02,w+.02,.725,v*.39+.02);for(const w of[-.55,0,.55])n(s,w,v*.75,v)}n(a,0,0,1,!0),e("np-patio-dining-a",s),e("np-patio-armchair",a);const r=new L0,h=new L0;r.box(-.21,0,-.21,.21,.08,.21),r.box(-.023,.08,-.023,.023,2.76,.023),r.box(-.045,2.76,-.045,.045,2.81,.045);const f=.79;for(let v=0;v<4;v++){const w=v*Math.PI/2,l=Math.cos(w),c=Math.sin(w),d=(i,u,b)=>[i*l-b*c,u,i*c+b*l];h.quad(d(-f,2.33,f),d(f,2.33,f),d(.03,2.77,.03),d(-.03,2.77,.03)),h.quad(d(-f,2.24,f),d(f,2.24,f),d(f,2.33,f),d(-f,2.33,f))}e("np-patio-parasol",r);const p=q0({key:"np-patio-canvas",params:{side:lo},surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  s.albedo = vec3(.337,.366,.397)*(.93+.14*fbm2(uv*6.));
  s.rough = .91;
  return s;
}`});e("np-patio-parasol",h,p)}function Fd(t,o){const e=new no;e.name="props";const n=[],s=[];for(const g of o.signs){const M=g.h??(g.text.length<=3?.18:.22),z=new _1(g.w,M),k=F1(Wd(g.text,g.w,g.darkTiles),new j0(.8,.8,.76),"sign-"+g.text.replace(/\s/g,"")),m=new H0(z,k);m.position.set(g.x+g.nx*.012,g.y,g.z+g.nz*.012),m.lookAt(g.x+g.nx,g.y,g.z+g.nz),e.add(m)}const a=jn([[0,0],[.17,0],[.2,.05],[.25,.42],[.28,.46],[.29,.5],[.255,.5],[.23,.46],[0,.44]]),r=jn([[0,0],[.11,0],[.13,.04],[.16,.28],[.18,.31],[.15,.31],[0,.29]]),h=jn([[0,0],[.12,0],[.2,.12],[.24,.3],[.2,.48],[.16,.52],[.18,.55],[.14,.55],[0,.5]]),f=jn([[0,0],[.22,0],[.27,.035],[.255,.04],[.2,.012],[0,.012]],24),p=[[0,0],[.17,0],[.18,.023],[.185,.07],[.245,.41],[.265,.417],[.272,.476],[.268,.486],[.249,.486],[.232,.436],[0,.436]],v=jn(p,32),w=v.getIndex().array,l=(p.length-1)*6,c=[],d=[];for(let g=0;g<w.length;g+=l){const M=g+l;c.push(...w.subarray(g,M-6)),d.push(...w.subarray(M-6,M))}v.setIndex(c.concat(d)),v.clearGroups(),v.addGroup(0,c.length,0),v.addGroup(c.length,d.length,1);const i=q0({key:"elena-arch-clay",surface:`PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
      PS s = newPS();
      float height = wp.y - ${D0.toFixed(4)};
      float south = 1.0 - step(0.0, dot(wp.xz - vec2(${E0.ox},${E0.oz}), vec2(${E0.cx},${E0.cz})));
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
    }`}),u=(g,M,z,k,m="none",y=!1,P=0)=>{const I=P?new H0(v,[i,t.soil]):new H0(y?h:k?a:r,y?t.ceramicBlue:t.pot);P&&!k&&I.scale.set(.66,.64,.66),I.position.set(g,M+(P?.012*(k?1:.7):.03),z);const T=new H0(f,P?i:t.pot);T.position.set(g,M,z),T.scale.setScalar(k?1:.7),T.receiveShadow=!0,e.add(T),I.rotation.y=g*3.1,I.castShadow=!0,I.receiveShadow=!0,e.add(I);const E=k?.5:y?.55:.31;n.push({x:g,y:M+E+(P&&k?.47-P*.055:k?.45:.26),z,r:P&&k?.46:k?.48:.28,n:k?520:180,flower:m,hall:!!P}),s.push({x:g,z,r:k?.38:.25})};for(const g of[-1,1]){const[M,z]=pt(E0,8.25,g);u(M,D0,z,!0,"none",!1,g)}const b=new L0,x=new L0;for(const[g,M]of[[9.55,-.91],[10.08,.92],[11.15,-.93],[11.55,.94]]){const[z,k]=pt(E0,g,M),m=(y,P,I,T,E,_,A)=>{const[G,D]=pt(E0,g+P,M+I);y.obox(G,D,E0.ax,E0.az,T,E,D0+_,D0+A)};m(b,0,0,.677,.395,0,.255),m(x,0,0,.636,.357,.255,.292);for(const y of[-1,1])m(b,y*.33,0,.04,.42,.255,.314),m(b,0,y*.19,.62,.04,.255,.314);s.push({x:z,z:k,r:.25}),n.push({x:z,y:D0+.57,z:k,r:.28,n:180,flower:"none",hall:!0});for(let y=0;y<3;y++){const[P,I]=pt(E0,g+.24*y,M);n.push({x:P,y:D0+.81+y*.23+(M>0?.12:0),z:I,r:.34+.03*y,n:235,hall:!0})}}for(const g of[new H0(b.build(),t.painted),new H0(x.build(),t.soil)])g.castShadow=g.receiveShadow=!0,g.name="elena-hedge-bed",e.add(g);for(const[g,M,z]of[[1.78,-xe+.35,!0],[1.68,xe-.35,!0],[5.6,-xe+.3,!1]]){const[k,m]=pt(Ve,g,M);u(k,ce,m,z,"none",!z)}for(const g of[-1,1]){const[M,z]=pt(Ge,qo-1.72,g*.86);u(M,ce,z,!1,"red")}for(const[g,M]of[[-150.6,46.7],[-158.6,26.6],[-146,47.6]])u(g,0,M,!1,"red");{const g=new L0,[M,z]=pt(Ve,5.75,xe-.28),k=Ve.ax,m=Ve.az;for(let P=-2;P<=2;P++)g.obox(M+Ve.cx*P*.082,z+Ve.cz*P*.082,k,m,1.5,.074,.42,.46);for(const P of[.55,.67,.79])g.obox(M+Ve.cx*.17,z+Ve.cz*.17,k,m,1.5,.045,P,P+.105);for(const P of[-.65,.65])g.obox(M+k*P,z+m*P,k,m,.06,.4,0,.42),g.obox(M+k*P+Ve.cx*.17,z+m*P+Ve.cz*.17,k,m,.05,.05,.42,.9);const y=new H0(g.build().translate(0,ce,0),t.timberBench);y.castShadow=!0,y.receiveShadow=!0,e.add(y),s.push({x:M+k*.5,z:z+m*.5,r:.35},{x:M-k*.5,z:z-m*.5,r:.35})}return Ld(t,e),e.add(Cd()),Rd(t,e,s),{group:e,balls:n,obstacles:s}}class bo{constructor(o,e,n=!0){m0(this,"mats",[]);m0(this,"cols",[]);this.geo=o,this.mat=e,this.cast=n}add(o,e){this.mats.push(o.clone()),this.cols.push(e.clone())}build(o){if(!this.mats.length)return null;const e=new yc(this.geo,this.mat,this.mats.length);for(let n=0;n<this.mats.length;n++)e.setMatrixAt(n,this.mats[n]),e.setColorAt(n,this.cols[n]);return e.instanceMatrix.needsUpdate=!0,e.instanceColor&&(e.instanceColor.needsUpdate=!0),e.castShadow=this.cast,e.receiveShadow=!0,e.name=o,e.computeBoundingSphere(),e}}function w1(t=.42){const o=[[0,0],[t*.45,.25],[t*.5,.5],[t*.32,.78],[0,1],[-t*.32,.78],[-t*.5,.5],[-t*.45,.25]],e=[],n=[],s=[];for(const[h,f]of o)e.push(h,f,-Math.abs(h)*.35),n.push(h/t+.5,f),s.push(0,0,1);const a=[];for(let h=1;h<o.length-1;h++)a.push(0,h,h+1);const r=new Ro;return r.setAttribute("position",new Se(e,3)),r.setAttribute("normal",new Se(s,3)),r.setAttribute("uv",new Se(n,2)),r.setIndex(a),r.computeVertexNormals(),r}function Cr(t=.16,o=.5){const e=[[0,0],[t*.5,.12],[t*.48,.45],[t*.28,.78],[0,1],[-t*.28,.78],[-t*.48,.45],[-t*.5,.12]],n=[],s=[];for(const[h,f]of e)n.push(h,f,-Math.abs(h)*o-f*f*.12),s.push(h/t+.5,f);const a=[];for(let h=1;h<e.length-1;h++)a.push(0,h,h+1);const r=new Ro;return r.setAttribute("position",new Se(n,3)),r.setAttribute("uv",new Se(s,2)),r.setIndex(a),r.computeVertexNormals(),r}function Lr(t=3){const o=[],e=[],n=[];for(let a=0;a<t;a++){const r=a/t*Math.PI*2,h=o.length/3,f=[[0,0,0]];for(let p=0;p<=6;p++){const v=(p/6-.5)*1.6,w=1-Math.abs(v)*.3,l=r+v*.55;f.push([Math.cos(l)*w,Math.sin(l)*w,.25+Math.abs(v)*.1])}for(const p of f)o.push(p[0],p[2],p[1]),e.push(.5+p[0]*.5,.5+p[1]*.5);for(let p=1;p<f.length-1;p++)n.push(h,h+p,h+p+1)}const s=new Ro;return s.setAttribute("position",new Se(o,3)),s.setAttribute("uv",new Se(e,2)),s.setIndex(n),s.computeVertexNormals(),s}function Nd(t=22,o=.75){const e=[],n=[],s=[],r=e.length/3;e.push(-.012,0,0,.012,0,0,.008,.55,0,-.008,.55,0),n.push(.45,0,.55,0,.55,.3,.45,.3),s.push(r,r+1,r+2,r,r+2,r+3);for(let f=0;f<t;f++){const p=(f/(t-1)-.5)*Math.PI*1.25,v=Math.sin(p),w=Math.cos(p),l=o*(.94+.06*Math.cos(8.4*f)),c=e.length/3,d=u=>-u*u*(.14+.04*Math.sin(4*f))*(.6+Math.abs(p)),i=4;for(let u=0;u<=i;u++){const b=u/i,x=b*l,g=[.003,.021,.018,.014,.004][u],M=v*x,z=.55+w*x,k=d(b)+Math.abs(v)*.05*b;e.push(M-w*g,z+v*g,k,M,z,k+g*.52,M+w*g,z-v*g,k-g*.15),n.push(0,b,.5,b,1,b)}for(let u=0;u<i;u++)for(let b=0;b<2;b++){const x=c+u*3+b;s.push(x,x+1,x+4,x,x+4,x+3)}}const h=new Ro;return h.setAttribute("position",new Se(e,3)),h.setAttribute("uv",new Se(n,2)),h.setIndex(s),h.computeVertexNormals(),h}function Vd(t=2.6,o=34){const e=[],n=[],s=[],a=p=>new tt(0,t*(.42*Math.sin(p*Math.PI*.62)-.3*p*p),-p*t),r=p=>a(Math.min(1,p+.01)).sub(a(Math.max(0,p-.01))).normalize();{const v=e.length/3;for(let w=0;w<=14;w++){const l=w/14,c=a(l),d=.035*(1-l*.8);e.push(c.x-d,c.y+.01,c.z,c.x+d,c.y+.01,c.z),n.push(.45,l,.55,l)}for(let w=0;w<14;w++){const l=v+w*2;s.push(l,l+1,l+3,l,l+3,l+2)}}const h=new tt(0,1,0);for(let p=0;p<o;p++){const v=.1+p/o*.88,w=a(v),l=r(v);for(const c of[-1,1]){const d=(.7*Math.sin(Math.min(1,v*1.05+.08)*Math.PI)+.14)*(.9+.2*((p*7+(c>0?3:0))%5)/5),i=new tt(c*.78,.3-v*.35,0).addScaledVector(l,.5).normalize(),u=e.length/3,b=3;for(let x=0;x<=b;x++){const g=x/b,M=w.clone().addScaledVector(i,d*g).addScaledVector(h,-.22*d*g*g),z=.042*(1-g*.75);e.push(M.x-l.x*z,M.y-l.y*z,M.z-l.z*z,M.x+l.x*z,M.y+l.y*z+.004,M.z+l.z*z),n.push(0,g,1,g)}for(let x=0;x<b;x++){const g=u+x*2;s.push(g,g+1,g+3,g,g+3,g+2)}}}const f=new Ro;return f.setAttribute("position",new Se(e,3)),f.setAttribute("uv",new Se(n,2)),f.setIndex(s),f.computeVertexNormals(),f}function Ud(){const t=[],o=[],e=[],n=r=>new tt(.03*Math.sin(r*5),.1*r-.3*r*r,-.5*r),s=new tt(0,1,0);for(let r=0;r<6;r++){const h=r===5?.12:r%2?1:-1,f=n(.12+r*.176),p=new tt(h*.85,.12,r===5?-1:-.55).normalize(),v=.3-.012*r,w=new tt().crossVectors(p,s).normalize();for(let l=0;l<6;l++){const c=(l+1)/6,d=f.clone().addScaledVector(p,v*c).addScaledVector(s,-.17*c*c),i=.098*(1-.45*Math.abs(c-.45));for(const u of[-1,1]){const b=w.clone().multiplyScalar(u).addScaledVector(p,.35).addScaledVector(s,-.22).normalize(),x=p.clone().multiplyScalar(i*.24),g=t.length/3,M=d.clone().addScaledVector(b,i*.5),z=d.clone().addScaledVector(b,i);for(const k of[d,M.clone().add(x),z,M.clone().sub(x)])t.push(k.x,k.y,k.z);o.push(.5,0,1,.5,.5,1,0,.5),e.push(g,g+1,g+2,g,g+2,g+3)}}}const a=new Ro;return a.setAttribute("position",new Se(t,3)),a.setAttribute("uv",new Se(o,2)),a.setIndex(e),a.computeVertexNormals(),a}const Ms=new Ye,aa=new Nn,ra=new Yr,$a=new tt,ks=new tt;function A0(t,o,e,n,s,a,r,h,f){ra.set(s,a,r,"YXZ"),aa.setFromEuler(ra),$a.set(o,e,n),ks.set(h,h,h),Ms.compose($a,aa,ks),t.add(Ms,f)}function $0(t,o=0){return o===1?new j0(S(t,.04,.075),S(t,.12,.2),S(t,.03,.055)):o===2?new j0(S(t,.09,.15),S(t,.18,.27),S(t,.045,.08)):new j0(S(t,.05,.11),S(t,.15,.27),S(t,.03,.065))}function _o(t){return new j0(S(t,.55,.78),S(t,.015,.05),S(t,.2,.36))}function $d(t,o,e,n,s=[]){const a=new no;a.name="foliage";const r=h0(20261212),h=new bo(w1(),t.leaves),f=new bo(w1(.55),t.leaves),p=new bo(w1(.7),t.leaves),v=new bo(Lr(3),t.bracts),w=new bo(Lr(5),t.bracts,!1),l=new bo(Nd(),t.fronds),c=new bo(Vd(),t.fronds),d=new bo(Cr(.16),t.fronds),i=new bo(Ud(),t.leaves),u=new bo(Cr(.05,.2),t.leaves,!1),b=[],x=[],g=new bo(Lr(3),t.bracts,!1),M=new bo(w1(.5),t.bark,!1),z=new bo(Cr(.035,.15),t.leaves,!0),k=h0(4242),m=new L0,y=[],P=[],I=[],T=[],E=[],_=[],A=Math.max(.3,e),G=(C,F,X,Y,H,Q,K,Z,dt=y)=>{const et=Math.hypot(Y-C,H-F,Q-X),ut=new uo(Z,K,et,7,1,!0);ut.translate(0,et/2,0);const yt=new tt(Y-C,H-F,Q-X).normalize();ut.applyQuaternion(new Nn().setFromUnitVectors(new tt(0,1,0),yt)),ut.translate(C,F,X),dt.push(ut)},D=(C,F)=>.055*Math.sin(18*C.x+13*C.y+22*C.z+F),W=(C,F,X,Y,H)=>{const Q=new on(Y,Y>.3?2:1),K=Q.getAttribute("position");for(let Z=0;Z<K.count;Z++){const dt=new tt().fromBufferAttribute(K,Z),et=1+D(dt,C);K.setXYZ(Z,dt.x*et,dt.y*et*H,dt.z*et)}Q.translate(C,F,X),b.push(Q)},q=(C,F,X,Y,H,Q,K=h,Z=.09,dt,et=r)=>{W(C,F,X,Y*.94,.85);const ut=Math.round(H*A);for(let yt=0;yt<ut;yt++){const bt=et()*2-1,ft=et()*Math.PI*2,J=Y*(.79+.14*Math.cbrt(et())),mt=Math.sqrt(1-bt*bt)*Math.cos(ft),St=Math.sqrt(1-bt*bt)*Math.sin(ft),Mt=C+mt*J,lt=F+bt*J*.85,Pt=X+St*J;if(!(lt<.02))if(dt&&et()<dt.frac)A0(dt.sc,Mt,lt,Pt,et()*6,et()*6,et()*6,dt.size*S(et,.7,1.3),dt.col());else{const qt=Math.atan2(mt,St);A0(K,Mt,lt,Pt,Math.acos(Math.max(-1,Math.min(1,bt)))+S(et,-.5,.5),qt+S(et,-.6,.6),S(et,-.6,.6),Z*S(et,.75,1.25),$0(et,Q))}}};for(const C of s){const F=C.hall?Fo([h.mats,h.cols,b]):void 0;q(C.x,C.y,C.z,C.r,Math.round(C.n*1.6),1,h,.092,C.flower==="red"?{col:()=>new j0(.72,S(r,.01,.05),.03),frac:.14,sc:w,size:.032}:void 0),F==null||F()}const j=h0(2520),L=(C,F,X,Y,H,Q,K,Z)=>{const dt=D0+(Y+X)/2,[et,ut]=pt(E0,C,F),yt=D0+X+.04;G(et,D0+(C===8.25?.43:.28),ut,et,yt,ut,.029,.019);for(const Mt of[-1,1]){const[lt,Pt]=pt(E0,C+H*Mt*.45,F+Q*Mt*.4);G(et,yt,ut,lt,dt,Pt,.017,.007)}const bt=new on(1,4),ft=bt.getAttribute("position"),J=Mt=>Math.sign(Mt)*Math.pow(Math.abs(Mt),C===8.25?.72:.51);for(let Mt=0;Mt<ft.count;Mt++){const lt=ft.getX(Mt),Pt=ft.getY(Mt),qt=ft.getZ(Mt),Ft=Math.sin(lt*7+Pt*6+qt*5+C*F),Tt=C===8.25?1+.095*Ft+.075*Math.cos(10*qt-5*lt+F)+.08*Pt:1+.047*Ft,[Rt,Et]=pt(E0,C+J(lt)*H*Tt,F+K*Pt+J(qt)*Q*Tt*(.94+.1*Pt));ft.setXYZ(Mt,Rt,dt+(J(Pt)*Tt+K*qt*2)*(Y-X)/2,Et)}bt.computeVertexNormals(),b.push(bt);const mt=new tt,St=new tt;for(let Mt=0;Mt<Z*A;Mt++){const lt=Math.floor(j()*ft.count/3)*3;mt.fromBufferAttribute(ft,lt).lerp(St.fromBufferAttribute(ft,lt+1),j()),mt.lerp(St.fromBufferAttribute(ft,lt+2),j()**2);const Pt=Math.atan2(mt.x-et,mt.z-ut)+S(j,-.85,.85),qt=Math.PI/2-(mt.y-dt)*1.8+S(j,-.7,.7),Ft=J0.smoothstep((mt.y-dt)/(Y-X),.11,.46),Tt=$0(j,1).multiplyScalar(S(j,.55,1.22)+(mt.y-dt)*.45);C===8.25&&Tt.multiplyScalar(.57+.23*Ft),Tt.multiply(new j0(.71+1.85*Ft,.77+1.21*Ft,.78+.24*Ft)),A0(h,mt.x,mt.y,mt.z,qt,Pt,j()*6.28,S(j,.055,Mt%9===0?.19:.12),Tt)}};L(8.25,-1,.49,1.36,.41,.42,-.065,1450),L(8.25,1,.47,1.16,.42,.47,.087,1450),L(9.55,-.91,.34,1.22,.72,.31,-.02,1300),L(10.08,.92,.35,1.37,.73,.37,.02,1550),L(11.15,-.93,.35,1.36,.73,.3,.015,1300),L(11.55,.94,.35,1.48,.68,.36,-.03,1500);const R=h0(2202),[V,B]=pt(E0,9.66,-.94),N=D0+1.99,[U,$]=pt(E0,9.636,-.93);G(U,D0+.28,$,V,N,B,.055,.034);const at=new _1(1,1,1,9),ht=at.getAttribute("position");for(let C=0;C<ht.count;C++){const F=Math.floor(C/2)/9;ht.setXYZ(C,ht.getX(C)*.043*(1-F**3),.26*F-1.06*F*F,.45*(1-(1-F)**2))}at.computeVertexNormals();const _t=new bo(at,t.fronds),zt=h0(2519);for(let C=0;C<86;C++){const F=C%5===0,X=F?S(zt,-1.65,-1.16):S(zt,-.41,.18),Y=C*2.4,H=S(zt,-.42,.42),Q=F?S(zt,.39,.69):S(zt,.7,1.14),Z=-(E0.cx*Math.sin(Y)+E0.cz*Math.cos(Y))*(.45*Math.cos(X)-.8*Math.sin(X)),dt=(Te.hw-.97)/Math.max(.01,Z);A0(_t,V,N,B,X,Y,H,Math.min(Q,dt),$0(zt,2).multiplyScalar(S(zt,.32,1.02)))}for(let C=0;C<290;C++)R();for(const C of[-1,1]){const[F,X]=pt(E0,C<0?11.15:11.55,C*.94),Y=D0+2.44;G(F,D0+.25,X,F,Y,X,.046,.025);for(let H=0;H<8;H++){const Q=H===0,K=S(R,10,12.8),Z=C*S(R,.23,1),dt=S(R,3.24,3.61),[et,ut]=Q?pt(E0,C<0?10.48:11.06,C<0?-.17:.09):pt(E0,K,Z),yt=Q?C<0?3.5:3.38:dt;G(F,Y,X,et,yt,ut,.021,.006),q(et,yt,ut,S(R,.24,.43),240,2,h,.12,{col:()=>_o(R),frac:.027,sc:v,size:.054},R)}}const Ut=h0(2521);for(const C of[-1,1]){const[F,X]=pt(E0,C<0?11.15:11.55,C*.94),[Y,H]=pt(E0,C<0?10.35:10.83,C*.17),Q=D0+2.75;G(F,D0+2.44,X,Y,Q,H,.018,.009);for(let K=0;K<7;K++){const Z=.22+.13*K,dt=[F+(Y-F)*Z,Q-.31*(1-Z),X+(H-X)*Z],et=C<0?10.5:11,[ut,yt]=pt(E0,et+S(Ut,-.32,.32),C*(.64-.79*Z+S(Ut,-.14,.14))),bt=S(Ut,2.82,3.13);G(...dt,ut,bt,yt,.008,.002);for(let ft=0;ft<56*A;ft++){const J=S(Ut,.18,1);A0(h,dt[0]+J*(ut-dt[0]),dt[1]+J*(bt-dt[1]),dt[2]+J*(yt-dt[2]),S(Ut,.3,2.95),ft*2.4,Ut()*6.28,S(Ut,.068,.145),$0(Ut,2).multiplyScalar(S(Ut,.7,1.65)))}}}for(const C of[-1,1]){const F=Qe.a0+(C<0?1.7:1.1),[X,Y]=pt(E0,F,C*(Qe.path+.14)),H=D0+.49;G(X,D0,Y,X,H,Y,.032,.019);for(let Q=0;Q<5;Q++){const[K,Z]=pt(E0,F+S(R,-.35,.35),C*S(R,.5,1.02)),dt=H+S(R,.08,C<0?.86:.49);G(X,H,Y,K,dt,Z,.014,.005),q(K,dt,Z,S(R,.18,.32),118,2,h,.115,void 0,R)}}const Kt=h0(3164),{from:t0,to:p0}=io.lane,At=ae(p0,[p0[0]-t0[0],p0[1]-t0[1]]),u0=[[1.98,1.53,.57,.45],[2.43,1.56,1.33,.53],[2.85,1.48,.6,.48],[3.47,1.57,1.26,.57],[4.05,1.47,.49,.47],[4.63,1.58,.71,.54],[5.21,1.49,.54,.49]],g0=[];for(const[C,[F,X,Y,H]]of u0.entries()){const[Q,K]=pt(At,-F,X),Z=Y+S(Kt,-.04,.04);G(Q,0,K,Q,Z,K,.078,.055);const dt=C===1||C===3;if(dt){g0.push(new tt(Q,Z,K));const et=new Nc(.055,7,-Math.PI/2);y.push(et.rotateX(-Math.PI/2).translate(Q,Z,K))}for(let et=0;et<19;et++){const ut=(et<6?.15:.66)+Kt()*.61,yt=H*S(Kt,.64,1.04),bt=$0(Kt,2);dt&&bt.multiplyScalar(et<6?.71:.52),A0(l,Q,Z,K,-ut,2.4*et+C,.19*Math.sin(3*C+et),yt,bt)}}const Nt=h0(28002967);for(const{x:C,y:F,z:X}of g0){const Y=Nt()*Math.PI*2;for(let H=0;H<24;H++){const Q=H/23,K=1.07+1.43*Q+S(Nt,-.18,.18),Z=Y+2.4*H+S(Nt,-.24,.24),dt=S(Nt,-.5,.5),et=S(Nt,.33,.435),ut=$0(Nt,2).multiplyScalar(S(Nt,.37,.65));ut.r*=1+.37*Q,A0(l,C,F,X,-K,Z,dt,et,ut)}}for(const C of[-1,1])for(const F of[1.3,2.2,4.7,5.6,6.5,7.4]){const[X,Y]=pt(Oe,F,C*.97);for(const H of[-.23,0,.23])for(let Q=0;Q<32;Q++)A0(d,X+H*Oe.ax,.313,Y+H*Oe.az,-S(Kt,.18,1.35),2.4*Q,0,S(Kt,.25,.49),$0(Kt,2).multiplyScalar(Q%4?1:2.4))}const Gt=Uc.trees[0],[w0,s0]=Gt.point,Yt=Fo([h.mats,h.cols,b]);q(w0,1.65,s0,.65,820,1,h,.08),Yt(),E.push({x:w0,z:s0,r:.14});const r0=(C=!1)=>Fo([...[h,f,p,v,w,l,c,d,u,g,M,z].flatMap(F=>[F.mats,F.cols]),...C?[]:[E,_],b,x,y,I,T,m.idx]),Ht=ae(Ce.origin,Ce.along),O=o.beds;let ot=!1,st=!1;for(let C=0;C<O.length;C++){const F=O[C];if(F.width<.3)continue;const[X,Y]=R0(Be,F.x,F.z),H=X>.7&&X<2.2&&Y<0&&Y>-1.55,[Q,K]=R0(E0,F.x,F.z),Z=F.lane==="elena-north"&&Math.abs(Q+2.86)<.12&&Math.abs(K)<2.42,[dt,et]=R0(Ht,F.x,F.z),ut=F.lane==="cervantes"&&Math.abs(dt-.72)<.1&&Math.abs(et+.6)<.1,yt=F.lane==="cervantes"&&Math.abs(dt+1.08)<.1&&Math.abs(et+.6)<.1,bt=Math.abs(Y+1.643)<.04,ft=F.lane==="cervantes"&&Math.abs(X-1.44)<.04&&(bt||Math.abs(Y+2.243)<.04),[J,mt]=R0(oe,F.x,F.z),St=F.lane==="cervantes"&&J>-6.71&&J<-4.59&&Math.abs(mt-1.397)<.01;St&&(ot=!0);const Mt=F.lane==="cervantes"&&J>-7.31&&J<-3.98&&Math.abs(mt+1.403)<.01;Mt&&(st=!0);const lt=St||Mt?Fo([b,h.mats,h.cols,p.mats,p.cols,w.mats,w.cols,d.mats,d.cols]):ft?Fo([b,h.mats,h.cols,w.mats,w.cols]):ut||yt?Fo([b,x,h.mats,h.cols,w.mats,w.cols]):Z?r0(!0):F.lane==="cervantes"&&(H||Xr(F.x,F.z))?r0():void 0,qt=F.lane==="cervantes"&&Math.abs(et+.6)<.1&&dt>-1.8&&dt<-1.4?Fo([b,x,h.mats,h.cols,w.mats,w.cols]):void 0,Ft=O[C-1];Ft&&Ft.lane===F.lane&&Math.hypot(Ft.x-F.x,Ft.z-F.z)<.9;const Tt=Math.floor(F.s/6.5)+(F.nx>0?100:0),Rt=h0(Tt*7919+F.lane.length*31)(),Et=F.width;{const vt=Math.min(.42,Et*.55),Wt=[new j0(.85,.8,.72),new j0(.75,.22,.42),new j0(.45,.3,.75),new j0(.9,.55,.08)][Math.floor(h0(Tt*31+7)()*4)];Et>.8&&C%3===1&&q(F.x,.45,F.z,Math.min(.5,Et*.4),180,0,h,.08),q(F.x,.18,F.z,vt,150,0,h,.07,{col:()=>Wt.clone().multiplyScalar(S(r,.8,1.1)),frac:.16,sc:w,size:.026})}{const vt=F.lane==="garden"?D0:0,Wt=-F.nz,Ot=F.nx;if(C%2===0&&Et>.35){const n0=new ia(1,12,6,0,Math.PI*2,0,Math.PI/2);n0.scale(Math.min(.6,Et*.6),.2+.06*k(),.45),n0.rotateY(Math.atan2(F.nx,F.nz)),n0.translate(F.x,vt+.08,F.z),x.push(n0);const Qt=h0(C*977+Tt)();if(Qt<.5){const i0=Math.min(.62,Et*.5)*S(k,.85,1.15);if(q(F.x,vt+.14+i0*.75,F.z,i0,560,0,h,.095,k()<.35?{col:()=>new j0(.9,.86,.8),frac:.06,sc:w,size:.02}:void 0,k),F.lane==="elena-north"&&F.nx<0&&Math.abs(F.s-29.25)<.1){const c0=h0(2461),y0=new tt(0,1,0);for(let T0=0;T0<Math.round(560*Math.sqrt(A));T0++){const _0=S(c0,-.63,1),C0=c0()*Math.PI*2,te=Math.sqrt(1-_0*_0),se=new tt(te*Math.cos(C0),_0,te*Math.sin(C0)),Y0=se.clone().multiplyScalar(.94*i0);Y0.multiplyScalar(.94+D(Y0,F.x));const ee=new tt(F.x+Y0.x,vt+.14+i0*.75+.85*Y0.y,F.z+Y0.z);for(let ye=0;ye<4;ye++){const Re=C0+2.4*ye,so=se.clone().add(new tt(.71*Math.cos(Re),S(c0,-.28,.68),.71*Math.sin(Re))).normalize();aa.setFromUnitVectors(y0,so).multiply(new Nn().setFromAxisAngle(y0,c0()*Math.PI)),ks.setScalar(S(c0,.082,.132)),f.add(Ms.compose(ee,aa,ks),$0(c0,1).multiplyScalar(S(c0,.72,1.62)))}}}}else if(Qt<.72){const i0=Qt>.56,c0=Math.round(120*A);for(let y0=0;y0<c0;y0++){const T0=k()*Math.PI*2,_0=Math.sqrt(k())*Math.min(.32,Et*.4),C0=F.x+Math.cos(T0)*_0,te=F.z+Math.sin(T0)*_0,se=S(k,.5,.9)*(1-_0*.8),Y0=new j0(S(k,.12,.2),S(k,.2,.28),S(k,.12,.18));A0(z,C0,vt+.1,te,S(k,-.35,.35)+(_0>.2?.2:0),k()*6.3,S(k,-.3,.3),se,Y0),i0&&k()<.45&&A0(w,C0+S(k,-.03,.03),vt+.1+se*.95,te+S(k,-.03,.03),k()*6,k()*6,k()*6,.022,new j0(S(k,.32,.42),S(k,.2,.26),S(k,.62,.78)))}}else{for(let c0=0;c0<16;c0++){const y0=c0/16*Math.PI*2+k()*.3,T0=c0<5?S(k,.15,.4):S(k,.6,1.15),_0=new j0(S(k,.17,.22),S(k,.26,.32),S(k,.22,.27));A0(d,F.x,vt+.16,F.z,-T0,y0,0,S(k,.75,1),_0)}E.push({x:F.x,z:F.z,r:.3})}}const a0=Math.round(S(k,2,6)*A);for(let n0=0;n0<a0;n0++){const Qt=Et/2+.16+Math.pow(k(),2)*.4,i0=S(k,-.35,.35),c0=F.x-F.nx*Qt+Wt*i0,y0=F.z-F.nz*Qt+Ot*i0;k()<.7?A0(g,c0,vt+.004,y0,-Math.PI/2+S(k,-.2,.2),k()*6.3,0,S(k,.025,.04),_o(k)):A0(M,c0,vt+.006,y0,-Math.PI/2+S(k,-.25,.25),k()*6.3,0,S(k,.05,.08),new j0(S(k,.45,.6),S(k,.3,.4),S(k,.12,.18)))}}if(Rt<.2){const vt=.75+.35*h0(Tt*13)(),Wt=new Yo(.62,vt,Math.min(Et,.95)*.9);Wt.lookAt(new tt(F.nx,0,F.nz)),Wt.translate(F.x,vt/2,F.z),b.push(Wt);const Ot=340;for(let a0=0;a0<Ot*A;a0++){const n0=r(),Qt=S(r,-.3,.3),i0=Math.min(Et,.95)*.45,c0=n0<.35?S(r,-i0,i0):(n0<.7?-1:1)*(i0-.002),y0=F.x-F.nz*Qt+F.nx*c0,T0=F.z+F.nx*Qt+F.nz*c0,_0=n0<.35?vt-.002:S(r,.05,vt);A0(f,y0,_0,T0,S(r,-1.5,1.5),r()*6.3,S(r,-1,1),.065*S(r,.8,1.2),$0(r,1))}}else if(Rt<.62){if(C%2===0){const vt=Math.min(.55,Et*.55),Wt=Rt<.52;q(F.x,vt*.95,F.z,vt,160,0,h,.07,Wt?{col:()=>new j0(S(r,.3,.4),S(r,.45,.55),S(r,.75,.9)),frac:.22,sc:w,size:.018}:{col:()=>new j0(.75,S(r,.02,.06),.04),frac:.08,sc:w,size:.025})}}else if(Rt<.8){if(C%2===0){const vt=Math.round(16*A);for(let Wt=0;Wt<vt;Wt++){const Ot=r()*Math.PI*2,a0=S(r,.3,1.1);A0(p,F.x+S(r,-.2,.2),S(r,.05,.3),F.z+S(r,-.2,.2),-a0,Ot,0,S(r,.22,.38),$0(r,0))}}}else if(Rt<.88&&C%6===0&&Et>.6){for(let vt=0;vt<3;vt++){const Wt=vt/3*Math.PI*2+r(),Ot=S(r,.38,.5);q(F.x+Math.cos(Wt)*.22,Ot*.95+S(r,0,.25),F.z+Math.sin(Wt)*.22,Ot,200,0,h,.075,{col:()=>new j0(.9,.86,.78),frac:.05,sc:w,size:.02})}E.push({x:F.x,z:F.z,r:.35})}else q(F.x,.18,F.z,.3,90,0,h,.07);if(qt){qt();const vt=h0(25392463),Wt=h0(24632539),Ot=(_0,C0,te)=>{const[se,Y0]=pt(Ht,_0,C0);return new tt(se,te,Y0)},a0=new Yo(2,2,2,12,9,6).toNonIndexed(),n0=a0.getAttribute("position"),Qt=new tt,i0=new tt;for(let _0=0;_0<n0.count;_0++){Qt.fromBufferAttribute(n0,_0),i0.copy(Qt).clampScalar(-.73,.73),Qt.sub(i0).setLength(.27).add(i0);const{x:C0,y:te,z:se}=Qt,ee=.356+(1.125-.071*C0+.029*Math.sin(6*C0+2*se)+.015*Math.sin(13*C0-4*se)-.356)*(.5+.5*te),ye=J0.smoothstep(ee,.51,.67),Re=-.872+.153*se+ye*(.061*se-.055+.013*Math.sin(8*C0+5*te)),so=Ot(-2.074+.49*C0+.008*Math.sin(5*te+3*se),Re,ee);n0.setXYZ(_0,so.x,so.y,so.z)}a0.computeVertexNormals(),b.push(a0);const c0=new vn,y0=new tt,T0=new tt;for(let _0=0;_0<n0.count;_0+=3){c0.setFromAttributeAndIndices(n0,_0,_0+1,_0+2).getNormal(y0);const te=-(y0.x*Ht.cx+y0.z*Ht.cz)<-.65?530:2450,se=Math.floor(c0.getArea()*te*Math.sqrt(A)+vt());for(let Y0=0;Y0<se;Y0++){if(T0.lerpVectors(c0.a,c0.b,vt()).lerp(c0.c,1-Math.sqrt(vt())),T0.y<.54)continue;const ee=$0(vt,1).multiplyScalar(S(vt,.78,1.52)+.43*y0.y);ee.r*=1.45,ee.b*=.78;const ye=S(vt,.038,.067)*J0.smoothstep(T0.y,.53,.613);A0(f,T0.x,T0.y,T0.z,S(vt,.25,2.7),vt()*6.28,vt()*6.28,ye,ee)}}for(const _0 of[-1.76,-1.974,-2.21,-2.406]){const C0=Ot(_0,-.473,.369),te=Ot(_0-.03,-.527,.908);G(C0.x,C0.y,C0.z,te.x,te.y,te.z,.014,.008);for(let se=0;se<5;se++){const Y0=Ot(_0+S(Wt,-.114,.106),S(Wt,-.639,-.412),S(Wt,1.102,1.316));G(te.x,te.y,te.z,Y0.x,Y0.y,Y0.z,.006,.002);for(let ee=0;ee<40*A;ee++)T0.lerpVectors(te,Y0,Math.sqrt(Wt())),A0(h,T0.x,T0.y,T0.z,S(Wt,.18,2.4),ee*2.4,Wt()*6.28,S(Wt,.045,.083),$0(Wt,2).multiplyScalar(S(Wt,.73,1.37)));if(se%2===0)for(let ee=0;ee<5;ee++)T0.lerpVectors(te,Y0,S(Wt,.91,1)),A0(w,T0.x,T0.y,T0.z,Wt()*3,ee*2.4,Wt()*6.28,S(Wt,.016,.026),new j0(.39,.51,.92))}}}if(lt==null||lt(),ft){const vt=h0(bt?22652539:25392265),Wt=new on(1,3),Ot=Wt.getAttribute("position"),a0=C0=>Math.sign(C0)*Math.pow(Math.abs(C0),.69);for(let C0=0;C0<Ot.count;C0++){const te=a0(Ot.getX(C0)),se=a0(Ot.getY(C0)),Y0=a0(Ot.getZ(C0)),ee=.013*Math.sin(10*Y0+4*te)+.009*Math.cos(9*te-3*Y0),ye=(bt?.248-.094*Y0:.435-.047*Y0)+ee,Re=bt?-.122+Y0*.198:Y0*.368,so=bt?-.012:.096,[Un,Pn]=pt(Be,X+te*((bt?.327:.389)+ee),Y+Re);Ot.setXYZ(C0,Un,so+(.5+.5*se)*(ye-so),Pn)}Wt.computeVertexNormals(),b.push(Wt);const n0=new vn,Qt=new tt,i0=new tt,c0=new tt,y0=new tt,T0=new tt,_0=new Ye;for(let C0=0;C0<Ot.count;C0+=3){n0.setFromAttributeAndIndices(Ot,C0,C0+1,C0+2).getNormal(Qt);const te=-Qt.x*Be.ax-Qt.z*Be.az,se=Math.floor(2350*Math.sqrt(A)*n0.getArea()*Math.max(.12,te,.88*Qt.y)+vt());for(let Y0=0;Y0<se;Y0++){if(i0.lerpVectors(n0.a,n0.b,vt()).lerp(n0.c,1-Math.sqrt(vt())),i0.y<(bt?.124:.185))continue;c0.set(0,1,0),Math.abs(Qt.y)>.94&&c0.set(1,0,0),c0.cross(Qt).normalize().applyAxisAngle(Qt,vt()*6.28).addScaledVector(Qt,S(vt,.31,1.03)).normalize(),y0.crossVectors(c0,Qt).normalize().applyAxisAngle(c0,S(vt,-.68,.68)),_0.makeBasis(y0,c0,T0.crossVectors(y0,c0));const ee=$0(vt,2).multiplyScalar(S(vt,1.05,1.93)+.55*Math.max(0,Qt.y));ee.r*=1.38,ee.b*=.71;const[,ye]=R0(Be,i0.x,i0.z),Re=Math.min(S(vt,.048,.076),.82*(-1.53-ye));f.add(_0.scale(T0.set(1.18*Re,Re,Re)).setPosition(i0),ee)}}}}if(ot){const C=h0(24632539),F=new Yo(2,2,2,22,8,6).toNonIndexed(),X=F.getAttribute("position"),Y=new tt,H=new tt;for(let et=0;et<X.count;et++){Y.fromBufferAttribute(X,et),H.copy(Y).clampScalar(-.73,.73),Y.sub(H).setLength(.27).add(H);const{x:ut,y:yt,z:bt}=Y,J=.36+(1.22-.032*ut+.047*Math.sin(6*ut+1.8*bt)+.026*Math.sin(14*ut-3*bt)-.36)*(.5+.5*yt),mt=J0.smoothstep(J,.515,.695),St=1.172+.202*bt+mt*(.043*bt-.036+.018*Math.sin(9*ut+4*yt)),[Mt,lt]=pt(oe,-5.55+1.285*ut,St);X.setXYZ(et,Mt,J,lt)}F.computeVertexNormals(),b.push(F);const Q=new vn,K=new tt;for(let et=0;et<X.count;et+=3){Q.setFromAttributeAndIndices(X,et,et+1,et+2).getNormal(K);const yt=-K.x*oe.cx-K.z*oe.cz<-.6?320:1900,bt=Math.floor(yt*Q.getArea()*Math.sqrt(A)+C());for(let ft=0;ft<bt;ft++){if(Y.lerpVectors(Q.a,Q.b,C()).lerp(Q.c,1-Math.sqrt(C())),Y.y<.528)continue;const J=$0(C,2).multiplyScalar(S(C,.63,1.31)+.26*K.y);J.b*=.76;const mt=S(C,.042,.074)*J0.smoothstep(Y.y,.52,.61);A0(f,Y.x,Y.y,Y.z,S(C,.24,2.58),C()*6.28,C()*6.28,mt,J)}}const Z=h0(28002463),dt=h0(24552463);for(const et of[-6.57,-6.11,-5.82,-5.39,-4.92,-4.54]){const[ut,yt]=pt(oe,et,1.56),[bt,ft]=pt(oe,et+.026,1.48);G(ut,.364,yt,bt,1.018,ft,.016,.009);for(let J=0;J<5;J++){const[mt,St]=pt(oe,et+S(Z,-.145,.114),S(Z,1.34,1.56)),Mt=S(Z,1.23,1.446);G(bt,1.018,ft,mt,Mt,St,.006,.002);for(let lt=0;lt<Math.round(31*A);lt++){const Pt=Math.sqrt(dt());A0(h,bt+Pt*(mt-bt),1.018+Pt*(Mt-1.018),ft+Pt*(St-ft),S(dt,.2,2.41),lt*2.4,dt()*6,S(dt,.041,.079),$0(dt,2))}if(J===1||J===4)for(let lt=0;lt<4;lt++)A0(w,mt,Mt,St,Z()*6,lt*2.4,Z()*6,S(Z,.014,.024),new j0(.37,.49,.85))}}}if(st){const C=h0(24642265),F=h0(25392464),X=new Yo(2,2,2,30,7,6).toNonIndexed(),Y=X.getAttribute("position"),H=new tt,Q=new tt,K=J=>.438+.43*Math.exp(-(((J+6.07)/.684)**2))+.391*Math.exp(-(((J+4.61)/.505)**2))+.078*Math.sin(5*J-1.58);for(let J=0;J<Y.count;J++){H.fromBufferAttribute(Y,J),Q.copy(H).clampScalar(-.62,.62),H.sub(Q).setLength(.38).add(Q);const{x:mt,y:St,z:Mt}=H,lt=-5.635+1.96*mt,Pt=K(lt)+.041*Math.sin(8*lt+3*Mt)+.019*Math.cos(13*lt-7*Mt),qt=-.013+(.5+.5*St)*(Pt+.013),Ft=-1.363+.294*Mt+.048*Math.sin(4*lt+St)+.023*Math.sin(10*lt+4*St)-.04*St*St,[Tt,Rt]=pt(oe,lt,Ft);Y.setXYZ(J,Tt,qt,Rt)}X.computeVertexNormals(),b.push(X);const Z=new vn,dt=new tt,et=new tt,ut=new tt,yt=new tt,bt=new Ye;for(let J=0;J<Y.count;J+=3){Z.setFromAttributeAndIndices(Y,J,J+1,J+2).getNormal(dt);const mt=dt.x*oe.cx+dt.z*oe.cz,St=1730*Math.max(.125,mt,.86*dt.y),Mt=Math.floor(Z.getArea()*St*Math.sqrt(A)+F());for(let lt=0;lt<Mt;lt++){if(H.lerpVectors(Z.a,Z.b,F()).lerp(Z.c,1-Math.sqrt(F())),H.y<.128)continue;et.set(0,1,0),Math.abs(dt.y)>.94&&et.set(1,0,0),et.cross(dt).normalize().applyAxisAngle(dt,F()*6.28).addScaledVector(dt,S(F,.29,1.19)).normalize(),ut.crossVectors(et,dt).normalize().applyAxisAngle(et,S(F,-.68,.68)),bt.makeBasis(ut,et,yt.crossVectors(ut,et));const Pt=S(F,.056,.092),qt=$0(F,2).multiplyScalar(S(F,.85,1.57)+.43*dt.y);qt.b*=.81,f.add(bt.scale(yt.set(1.18*Pt,Pt,Pt)).setPosition(H),qt)}}const ft=h0(22652464);for(const J of[-7.29,-6.14,-5.94,-5.32,-5.11,-4.15,-3.982]){const[mt,St]=pt(oe,J,-1.402),[Mt,lt]=pt(oe,J+.023,-1.264),Pt=.67*K(J);G(mt,-.012,St,Mt,Pt,lt,.014,.008);for(let qt=0;qt<5;qt++){const Ft=J+S(C,-.17,.16),[Tt,Rt]=pt(oe,Ft,S(C,-1.325,-1.018)),Et=K(Ft)+S(C,.02,.168);G(Mt,Pt,lt,Tt,Et,Rt,.006,.002);for(let vt=0;vt<Math.round(24*A);vt++){const Wt=Math.sqrt(ft());A0(h,Mt+Wt*(Tt-Mt),Pt+Wt*(Et-Pt),lt+Wt*(Rt-lt),S(ft,.18,2.24),vt*2.4,ft()*6,S(ft,.046,.085),$0(ft,2).multiplyScalar(S(ft,.91,1.57)))}if(qt===1||qt===4)for(let vt=0;vt<5;vt++)A0(w,Tt,Et,Rt,C()*6,vt*2.4,C()*6,S(C,.014,.025),new j0(.75,S(C,.059,.153),.034))}}}const rt=(C,F=P)=>{const X=new ls(C.map(([ut,yt,bt])=>{const[ft,J]=pt(E0,ut,yt);return new tt(ft,bt,J)})),Y=X.getLength(),H=C.length*3,Q=10,K=new hs(X,H,1,Q),Z=K.getAttribute("position"),dt=K.getAttribute("normal"),et=new tt;for(let ut=0;ut<=H;ut++){const yt=ut/H;X.getPointAt(yt,et);const bt=X.getUtoTmapping(yt,yt*Y)*(C.length-1),ft=Math.min(C.length-2,Math.floor(bt)),J=J0.lerp(C[ft][3],C[ft+1][3],bt-ft);for(let mt=0;mt<=Q;mt++){const St=ut*(Q+1)+mt,Mt=J*(1+.075*Math.sin(6*Math.PI*mt/Q+3*yt));Z.setXYZ(St,et.x+Mt*dt.getX(St),et.y+Mt*dt.getY(St),et.z+Mt*dt.getZ(St))}}return F.push(K),X},kt=[],nt=C=>rt(C.map(([F,X,Y,H])=>{const[Q,K]=R0(E0,w0+F,s0+X);return[Q,K,Y,H]}),kt);nt([[0,0,.04,.106],[0,0,.16,.073],[-.014,.013,.39,.057],[.018,.016,.67,.061],[.006,-.005,.75,.069],[.022,-.009,.88,.053],[.012,.018,1.07,.066],[-.017,.038,1.45,.022],[.013,.014,1.83,.009]]);const xt=[],Lt=(C,F,X,Y)=>{const H=new on(1,1),Q=H.getAttribute("position");for(let K=0;K<Q.count;K++){const Z=Q.getX(K),dt=Q.getZ(K),et=Q.getY(K),ut=Y*(1+.08*Math.sin(5*Z+3*dt+12*C)+.06*Math.cos(6*dt-4*et));Q.setXYZ(K,w0+C+Z*ut,X+et*ut*1.25,s0+F+dt*ut)}xt.push(H),b.push(H)};Lt(.013,.014,1.83,.175);const Dt=h0(23422540);for(let C=0;C<7;C++){const F=C*2.4,X=Math.sin(F),Y=Math.cos(F);C<3&&nt([[0,.006,.228,.028],[X*.075,Y*.075,.119,.026],[X*.125,Y*.125,.067,.009]]);const H=S(Dt,1.42,1.68);nt([[.014,.01,1.01+C*.018,.033],[X*.148,Y*.148,1.18+C*.024,.021],[X*.32,Y*.32,H,.008]]),Lt(X*.302,Y*.302,H+.106,.127+.01*Math.cos(3*F))}const $t=new on(1,5).getAttribute("position");for(let C=0;C<$t.count;C++){const F=$t.getX(C),X=$t.getY(C),Y=$t.getZ(C),H=.475+.024*Math.sin(10*F+4*Y)+.017*Math.cos(13*Y-7*X)+.03*X;$t.setXYZ(C,w0+F*H,1.71+X*H*.91,s0+Y*H)}const jt=new vn,Xt=new tt,Bt=new tt,x0=Math.min(1,Math.sqrt(.5/A)),e0=new tt,Zt=new tt;for(let C=0;C<Math.round(650*A);C++){const F=3*Math.floor(Dt()*$t.count/3);e0.fromBufferAttribute($t,F).lerp(Zt.fromBufferAttribute($t,F+1),Dt()),e0.lerp(Zt.fromBufferAttribute($t,F+2),1-Math.sqrt(Dt()));const X=Math.atan2(e0.x-w0,e0.z-s0),Y=Math.acos(J0.clamp((e0.y-1.71)/.48,-1,1)),H=e0.clone().add(new tt(e0.x-w0,e0.y-1.71,e0.z-s0).normalize().multiplyScalar(S(Dt,.044,.103)));let Q=1/0;for(const K of xt){const Z=K.getAttribute("position");for(let dt=0;dt<Z.count;dt+=3){jt.setFromAttributeAndIndices(Z,dt,dt+1,dt+2).closestPointToPoint(H,Xt);const et=Xt.distanceToSquared(H);et<Q&&(Q=et,Bt.copy(Xt))}}H.sub(Bt).clampLength(0,.142).add(Bt),G(Bt.x,Bt.y,Bt.z,H.x,H.y,H.z,.0035,.0016,kt);for(let K=0;K<4;K++){Zt.lerpVectors(Bt,H,(K+1)/4);const Z=$0(Dt,2).multiplyScalar(S(Dt,.61,1.44));Z.r*=1.38,A0(h,Zt.x,Zt.y,Zt.z,Y*.4+S(Dt,-1.02,1.02),X+S(Dt,-1.1,1.1),Dt()*6.28,S(Dt,.056,.091)*x0,Z)}}const l0=h0(2538);for(let C=0;C<22;C++){const F=2.45-C*.228,[X,Y]=pt(E0,-2.49+.01*F,F),H=S(l0,.275,.33);G(X,0,Y,X,H,Y,.022,.012,P),q(X,H,Y,.166,91,1,f,.061,void 0,l0);const[Q,K]=pt(E0,-3.18+.01*F,F);G(Q,0,K,Q,.145,K,.014,.007,P),q(Q,S(l0,.135,.235),K,.17,48,1,h,.081,void 0,l0)}const I0=h0(22032),[z0,X0]=pt(E0,-2.96,.36);for(let C=0;C<8;C++){const F=S(I0,-3.05,-2.82),X=.045+C*.084,[Y,H]=pt(E0,F,X),Q=S(I0,.68,.85)-.28*Math.abs(X-.38);G(z0,0,X0,Y,Q,H,.017,.006,P);for(let K=0;K<3;K++){const Z=.33+K*.23,[dt,et]=pt(E0,F+S(I0,-.055,.078),X+S(I0,-.045,.045)),ut=Q*Z+.105;G(z0+(Y-z0)*Z,Q*Z,X0+(H-X0)*Z,dt,ut,et,.006,.002,P),q(dt,ut,et,S(I0,.112,.156),52,K===2?2:1,h,.084,void 0,l0)}}{((Y,H,Q,K,Z)=>{for(let dt=0;dt<Z*A;dt++){const et=k()*H,yt=(k()<.5?-1:1)*(Q-.03-Math.pow(k(),3)*.4),bt=Y.ox+Y.ax*et+Y.cx*yt,ft=Y.oz+Y.az*et+Y.cz*yt;k()<.62?A0(g,bt,K+.006,ft,-Math.PI/2+S(k,-.45,.45),k()*6.3,S(k,-.3,.3),S(k,.04,.065),_o(k).multiplyScalar(S(k,.85,1.25))):A0(M,bt,K+.012,ft,-Math.PI/2+S(k,-.6,.6),k()*6.3,S(k,-.6,.6),S(k,.07,.11),new j0(S(k,.42,.58),S(k,.28,.38),S(k,.1,.16)))}})(Ve,Do,xe,ce,64);const F=h0(60613);((Y,H,Q,K,Z,dt)=>{for(let et=0;et<dt;et++){const ut=S(F,H,Q),bt=(et%2===0?-1:1)*(K-S(F,.28,.8)),ft=Math.round(S(F,7,15));for(let J=0;J<ft;J++){const mt=Math.pow(F(),.7)*S(F,.16,.32),St=F()*Math.PI*2,Mt=ut+Math.cos(St)*mt*1.6,lt=Math.max(-K+.22,Math.min(K-.22,bt+Math.sin(St)*mt)),Pt=Y.ox+Y.ax*Mt+Y.cx*lt,qt=Y.oz+Y.az*Mt+Y.cz*lt;if(F()<.72)A0(g,Pt,Z+.006+J*4e-4,qt,-Math.PI/2+S(F,-.3,.3),F()*6.3,S(F,-.25,.25),S(F,.075,.11),_o(F).multiplyScalar(S(F,1,1.3)));else{const Tt=F()<.5?new j0(S(F,.5,.62),S(F,.33,.42),S(F,.1,.15)):new j0(S(F,.32,.42),S(F,.2,.26),S(F,.08,.12));A0(M,Pt,Z+.02,qt,-Math.PI/2+S(F,-.7,.7),F()*6.3,S(F,-.9,.9),S(F,.11,.16),Tt)}}}})(Ve,1,Do-.3,xe,ce,3)}const N0=[];for(const C of o.climbers){const F=C.q[0]-C.p[0],X=C.q[1]-C.p[1],Y=Math.hypot(F,X);if(Y<1)continue;const H=F/Y,Q=X/Y,[K,Z]=Oo(...C.p),dt=K>29&&K<29.6&&Z<-1.7&&Z>-2.1,et=C.p[0]===-184.28&&C.p[1]===9.32&&C.q[0]===-187.71&&C.q[1]===11.38;if(C.shadeHost){const lt=oo.climbers.find(n0=>n0.id==="np-bougainvillea-3"),[Pt,qt]=lt.at,Ft=(n0,Qt,i0)=>new tt(Pt+H*n0+C.n[0]*i0,Qt,qt+Q*n0+C.n[1]*i0),Tt=(n0,Qt,i0)=>G(n0.x,n0.y,n0.z,Qt.x,Qt.y,Qt.z,i0,.8*i0),Rt=h0(42205),Et=h0(42204);let vt=Ft(0,fs-.05,.08);const Wt=Ft(-.04,1.04,.41);Tt(vt,Wt,.039),vt=Wt;const Ot=lt.from,a0=19;for(let n0=0;n0<=a0;n0++){const Qt=n0/a0,i0=Ot+Qt*(lt.height-Ot-.19),c0=Ft(.102*Math.sin(9*Qt),i0,.425+.028*Math.sin(19*Qt));Tt(vt,c0,.037-.027*Qt),vt=c0;for(const y0 of[-1,1]){const T0=J0.smoothstep(i0,3.69,4.15),_0=y0<0?.52:.58,C0=J0.lerp(_0,lt.spread*.5-.11,T0),te=S(Rt,-.12,.18),se=Ft(y0*S(Rt,.04,C0*.57),i0+te,.49);Tt(c0,se,.012);const Y0=i0>3.7?.63:.23;for(let ee=0;ee<7;ee++){const ye=Math.min(.14+T0*.15,lt.height-i0-.03),Re=Ft(y0*S(Rt,.02,C0),i0+S(Rt,-.21,ye),S(Rt,.49,.8));Tt(se,Re,.005);const so=Rt()<Y0;for(let Un=0;Un<Math.ceil(14*A);Un++){const Pn=Un%4===0?c0.clone().lerp(se,Et()):se.clone().lerp(Re,Et());A0(h,Pn.x,Pn.y,Pn.z,Et()*6,Un*2.4,Et()*6,S(Et,.082,.152),$0(Et,1)),so&&Un%2===0&&(Pn.lerp(Re,S(Et,.72,.97)),A0(v,Pn.x,Pn.y,Pn.z,Et()*6,Un*2.4,Et()*6,S(Et,.041,.069),_o(Et)))}}}}}const ut=C.shadeHost||et||K>8&&K<26.1&&Math.abs(Z)<2.3||dt||C.hidden||A2(C.p,C.q)==="traced"?r0():void 0,[yt,bt]=R0(E0,...C.p),ft=Math.hypot(yt+3.384,bt-2.459)<.05&&Math.abs(Y-17.1)<.05&&Math.abs(C.top-1.95)<.01,[J,mt]=R0(Be,...C.p),St=Math.abs(J-1.205)<.02&&Math.abs(mt+1.261)<.02,Mt=Math.max(1,Math.floor(Y/3.2));for(let lt=0;lt<Mt;lt++){if(r()>.8&&C.base===void 0)continue;const Pt=(lt+.5)*(Y/Mt)+(C.base===void 0?S(r,-.6,.6):0),qt=C.base===void 0?S(r,1.4,2.6):Y,Ft=C.p[0]+H*(C.stemAt??Pt)+C.n[0]*.12,Tt=C.p[1]+Q*(C.stemAt??Pt)+C.n[1]*.12;if(n(Ft,Tt,.05))continue;const Rt=ft&&lt===0?r0():void 0,Et=0;G(Ft-C.n[0]*.06,Et,Tt-C.n[1]*.06,Ft-C.n[0]*.04,C.top*.7,Tt-C.n[1]*.04,.045,.028);for(let Wt=0;Wt<2;Wt++){const Ot=S(r,-.5,.5);r(),G(Ft-C.n[0]*.04,C.top*.45,Tt-C.n[1]*.04,Ft+H*Ot-C.n[0]*.03,C.top-S(r,.3,.6),Tt+Q*Ot-C.n[1]*.03,.018,.01)}const vt=Math.round(qt*62*A);for(let Wt=0;Wt<vt;Wt++){const Ot=S(r,-.5,.5)*qt,a0=Math.pow(r(),.7),n0=C.top+.2-a0*(C.base===void 0?Math.min(2.4,C.top*.85):C.top-C.base)*(.55+.45*Math.cos(Ot*1.4));if(n0<.25)continue;const Qt=.08+S(r,0,.3)*(1-a0*.6)+(n0>C.top-.25?S(r,-.35,.05):0),i0=S(r,.14,.26),c0=r(),y0=Math.round(S(r,14,26)),T0=_o(r);c0<.25&&T0.setRGB(S(r,.42,.55),S(r,.01,.03),S(r,.08,.14));for(let _0=0;_0<y0+14;_0++){const C0=S(r,-1,1)*i0,te=S(r,-1,.6)*i0,se=S(r,-.4,1)*i0,Y0=C.p[0]+H*(Pt+Ot+C0)+C.n[0]*(Qt+se),ee=n0+te,ye=C.p[1]+Q*(Pt+Ot+C0)+C.n[1]*(Qt+se);if(ee<.15||n(Y0,ye,-.05)&&ee<2)continue;const Re=St&&R0(Be,Y0,ye)[0]<1.99?Fo([h.mats,h.cols,v.mats,v.cols]):void 0;if(_0<y0){const so=T0.clone().multiplyScalar(S(r,.8,1.15));A0(v,Y0,ee,ye,r()*6,r()*6,r()*6,S(r,.045,.07),so)}else A0(h,Y0,ee,ye,r()*6,r()*6,r()*6,S(r,.08,.12),$0(r,1));Re==null||Re()}}for(const Wt of[1.2,2,2.8]){if(C.base!==void 0||Wt>C.top-.15||Wt<Et+.3)continue;const Ot=C.p[0]+H*Pt+C.n[0]*.035,a0=C.p[1]+Q*Pt+C.n[1]*.035;m.obox(Ot,a0,H,Q,qt+.4,.008,Wt-.004,Wt+.004)}Rt==null||Rt(),_.push({x:Ft,z:Tt,kind:"cicada"})}if(ft){const lt=h0(2203),Pt=h0(22033),qt=(Ft,Tt,Rt=!1)=>{const Et=rt(Ft.map(([vt,Wt],Ot)=>{const[a0,n0]=R0(E0,C.p[0]+H*vt+C.n[0]*.094,C.p[1]+Q*vt+C.n[1]*.094);return[a0,n0,Wt,Tt*.77**Ot]}));for(let vt=1;vt<Ft.length;vt++)if(!(Ft[vt][1]<.9))for(let Wt=0;Wt<4;Wt++){const Ot=Et.getPoint((vt-1+(Wt+.85)/4)/(Ft.length-1)),a0=(Wt%2?-1:1)*S(Pt,.065,.19),n0=S(Pt,.032,.125),Qt=Ot.clone().add(new tt(H*a0+C.n[0]*n0,S(Pt,-.14,.09),Q*a0+C.n[1]*n0));G(Ot.x,Ot.y,Ot.z,Qt.x,Qt.y,Qt.z,.004,.0015,P);for(let i0=0;i0<Math.round(17*A);i0++){const{x:c0,y:y0,z:T0}=Ot.clone().lerp(Qt,lt());Rt&&i0%5===0&&A0(v,c0,y0,T0,lt()*6,lt()*6,lt()*6,.063,_o(lt)),A0(h,c0,y0,T0,S(lt,.2,2.9),lt()*6.28,lt()*6.28,S(lt,.082,.153),$0(lt,1).multiplyScalar(S(lt,.4,.95)))}}};qt([[1.33,0],[1.26,.54],[1.46,.96],[1.23,1.25],[1.05,1.73],[.65,1.91]],.047),qt([[1.46,.96],[1.79,1.05],[2.02,1.52],[1.91,1.88]],.024),qt([[1.26,.54],[.93,.85],[.89,1.31],[.52,1.64]],.022),qt([[.65,1.91],[.41,1.88],[.18,1.75],[.16,1.46]],.014,!0),qt([[1.05,1.73],[.98,1.87],[1.28,1.92],[1.43,1.72]],.014),qt([[2.02,1.52],[2.24,1.56],[2.42,1.86]],.012),qt([[3.32,0],[3.23,.57],[3.59,.81],[3.23,1.21],[3.29,1.79]],.036),qt([[3.23,1.21],[2.97,1.15],[2.79,1.63],[2.48,1.87]],.019),qt([[1.91,1.88],[1.65,1.79],[1.56,1.51]],.013),qt([[2.79,1.63],[3.07,1.78],[3.33,1.94],[3.49,1.66]],.016),qt([[3.59,.81],[3.72,1.12],[3.58,1.41],[3.61,1.72]],.018)}if(ut==null||ut(),et)for(const lt of[1,-1]){const Pt=lt<0,qt=Pt?"np-bougainvillea-1":"np-bougainvillea-2",Ft=oo.climbers.find(Qt=>Qt.id===qt),[Tt,Rt]=Ft.at,Et=h0(Dn(qt)),vt=h0(Dn(qt+"-leaves")),Wt=(Qt,i0,c0)=>new tt(Tt+H*lt*Qt+C.n[0]*c0,i0,Rt+Q*lt*Qt+C.n[1]*c0),Ot=(Qt,i0,c0)=>G(Qt.x,Qt.y,Qt.z,i0.x,i0.y,i0.z,c0,.78*c0);let a0=Wt(0,to-.04,.108);const n0=22;for(let Qt=0;Qt<n0;Qt++){const i0=.58+(Ft.height-.72)*Qt/(n0-1);if(i0<to+.32)continue;const c0=i0>2.67&&i0<3.98,y0=c0?(Pt?.024:-.114)+.018*Math.sin(Qt*1.44):.095+.05*Math.sin(Qt*.81),T0=Wt(y0,i0,.12+.02*Math.cos(Qt));if(Ot(a0,T0,.038-.025*Qt/n0),a0=T0,c0){N0.push({joint:T0,side:lt,node:Wt});continue}const _0=i0>3.98,C0=_0?Pt?.98:.85:.52,te=Wt(S(Et,.08,C0*.67),i0+.05,_0?.35:.28);Ot(T0,te,.011);const se=i0>(Pt?3.9:3.1)||i0>1.7&&Et()<.19;for(let Y0=0;Y0<(_0?28:14);Y0++){const ee=Wt(S(Et,.03,C0),i0+S(Et,-.17,_0?.23:.14),_0?S(Et,.46,.82):S(Et,.32,.67));Ot(te,ee,.004);for(let ye=0;ye<Math.ceil(10*A);ye++){const Re=te.clone().lerp(ee,vt());if(A0(h,Re.x,Re.y,Re.z,vt()*6,vt()*6,vt()*6,S(vt,.075,.124),$0(vt,1)),se&&ye%2===0){const so=te.clone().lerp(ee,S(vt,.72,1));A0(v,so.x,so.y,so.z,vt()*6,vt()*6,vt()*6,S(vt,.044,.061),_o(vt))}}}}}}const o0=(C,F,X,Y,H)=>{const Q=C===-168.46&&F===11.7&&!W1(C,F);if(!Q&&n(C,F,.3))return;const K=h0(Math.round(C*1009+F*1709)),Z=h0(Math.round(F*1777+C*379)),dt=new tt(C+S(K,-.14,.14),X*.49,F+S(K,-.14,.14)),et=C===-193.2&&F===20.6?to-.04:Q?-.02:0;G(C,et,F,dt.x,dt.y,dt.z,.16,.11);const ut=H?6:5;for(let yt=0;yt<=ut;yt++){const bt=yt*2*Math.PI/ut+S(K,-.25,.25),ft=yt===ut?0:Y*S(K,.36,.52),J=new tt(C+Math.cos(bt)*ft,X*(yt===ut?.87:S(K,.65,.78)),F+Math.sin(bt)*ft);Q&&(J.y=4.56+.42*(J.y-4.56)),G(dt.x,dt.y,dt.z,J.x,J.y,J.z,.084,.043);for(let mt=0;mt<6;mt++){const St=bt+mt*2.4,Mt=Y*S(K,.11,.27),lt=J.clone().add(new tt(Mt*Math.cos(St),Y*S(K,-.025,.21),Mt*Math.sin(St)));G(J.x,J.y,J.z,lt.x,lt.y,lt.z,.034,.012);const Pt=Y*S(K,.14,.21);W(lt.x,lt.y,lt.z,Pt*(Q?.68:.82),Q?.71:.84);for(let qt=0;qt<18;qt++){const Ft=qt*2.4+St,Tt=(qt+.5)/9-1,Rt=Math.sqrt(1-Tt*Tt),Et=new tt(Math.cos(Ft)*Rt,Tt*.84,Math.sin(Ft)*Rt).multiplyScalar(Pt),vt=lt.clone().addScaledVector(Et,.53),Wt=lt.clone().add(Et);Q&&(Wt.y-=.19*Rt*Rt),G(lt.x,lt.y,lt.z,Wt.x,Wt.y,Wt.z,.011,.004);for(let Ot=0;Ot<Math.ceil(6+6*A);Ot++){const a0=Wt.clone().lerp(vt,Z()*.42);A0(h,a0.x,a0.y,a0.z,S(Z,.55,2.25),Math.PI/2-Ft+S(Z,-1.35,1.35),S(Z,-.75,.75),S(Z,.1,.18),Q?$0(Z,2).multiplyScalar(1.28):$0(Z,mt%3===0?2:0))}}}}E.push({x:C,z:F,r:.3}),_.push({x:C,z:F,kind:"cicada"})},S0=(C,F,X,Y,H)=>{const Q=h0(Math.round(C*1009+F*1709)),K=h0(Math.round(F*1777+C*379)),Z=(ft,J,mt,St)=>G(ft.x,ft.y,ft.z,J.x,J.y,J.z,mt,St,P),dt=new tt(C,0,F),et=new tt(C+H[0],X*.4,F+H[1]),ut=dt.clone().lerp(et,.5).add(new tt(-H[0]*.12,0,-H[1]*.12));Z(dt,ut,.17,.145),Z(ut,et,.145,.125);const yt=(ft,J,mt,St,Mt)=>{const lt=$0(K,Mt?0:2).multiplyScalar(1.4);A0(i,ft.x,ft.y,ft.z,mt,J,S(K,-.45,.45),St*S(K,.85,1.25),lt)},bt=7;for(let ft=0;ft<bt;ft++){const J=ft===bt-1,mt=ft*2*Math.PI/(bt-1)+S(Q,-.25,.25),St=(Pt,qt,Ft=mt)=>new tt(et.x+Math.cos(Ft)*Pt*Y,qt*X,et.z+Math.sin(Ft)*Pt*Y),Mt=St(J?.05:.2,S(Q,.56,.61)),lt=St(J?.1:S(Q,.42,.5),S(Q,.72,.8));Z(et,Mt,.082,.056),Z(Mt,lt,.056,.032);for(let Pt=0;Pt<7;Pt++){const qt=mt+(J?Pt*.9:(Pt-3)*.23)+S(Q,-.1,.1),Ft=J?S(Q,.12,.4):Pt%2?S(Q,.52,.72):S(Q,.74,.93),Tt=St(Ft,.97-.4*Ft*Ft+S(Q,-.07,.06),qt),Rt=Mt.clone().lerp(lt,S(Q,.45,1)),Et=Rt.clone().lerp(Tt,.55).add(new tt(0,.05*X,0));Z(Rt,Et,.024,.015),Z(Et,Tt,.015,.006);const vt=Math.ceil(10+8*A);for(let Wt=0;Wt<vt;Wt++){const Ot=Math.sqrt((Wt+.5)/vt),a0=Ot<.5?Rt.clone().lerp(Et,Ot*2):Et.clone().lerp(Tt,Ot*2-1);yt(a0,-Math.PI/2-qt+S(K,-1.5,1.5)*(1.25-.6*Ot),S(K,-.55,.3)-.4*Ot,1.55,Wt%3===0)}}}E.push({x:C,z:F,r:.3}),_.push({x:C,z:F,kind:"cicada"})},P0=(C,F,X)=>{const Y=C+S(r,-.4,.4),H=F+S(r,-.4,.4);G(C,0,F,Y,X,H,.26,.2,I),G(Y,X-.6,H,Y,X+.15,H,.3,.34,I);const Q=26;for(let K=0;K<Q;K++){const Z=K%3===0,dt=Z?S(r,.35,.75):S(r,-.45,.1),et=K*2.399+r()*.25;A0(c,Y,X+(Z?.12:0),H,dt,et,S(r,-.15,.15),(Z?.75:1)*S(r,.9,1.15),$0(r,2))}E.push({x:C,z:F,r:.35})},b0=(C,F,X)=>{G(C,0,F,C,X*.3,F,.12,.1);const Y=new uo(.06,.5,X-.7,10,6),H=Y.getAttribute("position");for(let K=0;K<H.count;K++){const Z=H.getY(K)/(X-.7)+.5,dt=Math.sin(Math.min(1,(1-Z)*1.25)*Math.PI*.5)*.5+.04,et=Math.atan2(H.getZ(K),H.getX(K)),ut=dt*(.9+.15*Math.sin(et*5+Z*9));H.setXYZ(K,Math.cos(et)*ut,H.getY(K),Math.sin(et)*ut)}Y.computeVertexNormals(),Y.translate(C,.7+(X-.7)/2,F),b.push(Y);const Q=Math.round(1700*A);for(let K=0;K<Q;K++){const Z=r(),dt=.6+Z*(X-.6),et=.55*Math.sin(Math.min(1,(1-Z)*1.25)*Math.PI*.5)*(.85+.25*r())+.05,ut=r()*Math.PI*2;A0(f,C+Math.cos(ut)*et,dt,F+Math.sin(ut)*et,S(r,-1.2,0),ut+Math.PI/2,S(r,-.5,.5),S(r,.13,.18),$0(r,1))}},[M0,W0]=pt(E0,-2.93,-.24);if(!n(M0,W0,.3)){const C=h0(22031);rt([[-2.93,-.24,0,.154],[-2.92,-.24,.32,.096],[-2.96,-.18,1.14,.107],[-2.91,-.14,1.98,.117],[-2.94,-.07,2.25,.099],[-2.86,.36,2.56,.051],[-2.84,.58,2.95,.018]]),rt([[-2.91,-.14,1.98,.086],[-2.88,-.44,2.16,.076],[-2.86,-.88,2.24,.061],[-2.89,-1.12,2.39,.038],[-2.82,-1.29,2.74,.012]]);const F=h0(22034);for(const X of[-1,1]){const Y=X<0?-.88:.36,H=X<0?2.24:2.56;for(let Q=0;Q<5;Q++){const K=S(C,-3.05,-2.42),Z=X*(.32+Q*.29),dt=S(C,2.71,3.16),et=rt([[-2.86,Y,H,.033],[(K-2.86)/2,Y*.45+Z*.55,H+(dt-H)*.37,.021],[K,Z,dt,.008]]),[ut,yt]=pt(E0,K,Z);q(ut,dt,yt,S(C,.26,.41),162,1,h,.155,void 0,F);const bt=et.getPoint(.64),[ft,J]=pt(E0,K+.115,Z+X*.09),mt=Math.max(2.45,dt-.28);G(bt.x,bt.y,bt.z,ft,mt,J,.014,.003,P),q(ft,mt,J,S(C,.124,.195),59,1,h,.14,void 0,F)}}}o0(-149.3,37,4.6,2.6,!0),o0(-147.2,42.8,4.2,2.4,!0),o0(-168.46,11.7,6,3.4,!1),o0(-163,15.9,5.2,3,!1);{const X=25*Math.PI/180,Y=(K,Z,dt)=>new tt(-175.35+K*Math.cos(X)+dt*Math.sin(X),fs+Z,7-K*Math.sin(X)+dt*Math.cos(X)),H=(K,Z=!1)=>{const dt=K.map(([Ft,Tt,Rt])=>Y(Ft,Tt,Rt)),et=dt.length-1,ut=24,yt=[],bt=[],ft=new tt,J=new tt(0,1,0),mt=(Ft,Tt,Rt,Et,vt=!1)=>{const Wt=new tt(1,0,0).cross(Tt).normalize(),Ot=Tt.clone().cross(Wt),a0=yt.length;for(let n0=0;n0<ut;n0++){const Qt=2*Math.PI*n0/ut,i0=Qt+.24*Et+.09*Math.sin(3*Et);ft.copy(Ot).multiplyScalar(Math.cos(Qt)).addScaledVector(Wt,Math.sin(Qt));const c0=Math.pow(.5+.5*Math.cos(7*i0+Math.sin(3*Qt)),4),y0=Math.hypot(2.65*Math.sin(.5*(Qt-1.25-.42*Math.sin(Et))),4.3*(Et-et*.62)),T0=.16*(1-J0.smoothstep(y0,.05,.59)),_0=.037*Math.sin(3*i0)+.023*Math.sin(5*i0+.8),C0=Z?(1-J0.smoothstep(Et,.12,.97))*(.14+.105*Math.cos(5*i0)):0,te=Z?0:J0.smoothstep(Et,et-.95,et-.1)*(1-J0.smoothstep(Et,et+.22,et+.75))*(.36+.115*Math.sin(4*Qt+dt[et].x)+.08*Math.cos(7*i0))*Math.max(0,1+Math.min(0,ft.z)*3),se=Rt*((vt?1:.935+_0-.128*c0-T0)+C0+te);if(yt.push(Ft.clone().addScaledVector(ft,se)),!a0)continue;const Y0=a0+n0,ee=a0+(n0+1)%ut;bt.push(Y0-ut,Y0,ee,Y0-ut,ee,ee-ut)}};for(let Ft=0;Ft<=et*6;Ft++){const Tt=Ft/6,Rt=Math.min(et-1,Math.floor(Tt)),Et=dt[Rt].clone().lerp(dt[Rt+1],Tt-Rt),vt=dt[Rt+1].clone().sub(dt[Rt]).normalize();Ft===et*6?vt.copy(J):Rt>0&&Ft%6===0&&vt.add(dt[Rt].clone().sub(dt[Rt-1]).normalize()).normalize();const Wt=J0.lerp(K[Rt][3],K[Rt+1][3],Tt-Rt);mt(Et,vt,Wt,Tt)}const St=dt[et],Mt=K[et][3],lt=(Ft,Tt)=>mt(St.clone().addScaledVector(J,Ft*Mt),J,Tt*Mt,et+Ft,!0);Z?(lt(.45,.835),lt(.86,.49)):(lt(.38,.9),lt(.7,.71),lt(.77,.59),lt(.69,.49));const Pt=new Ro().setFromPoints(yt);Pt.setIndex(bt),Pt.computeVertexNormals(),y.push(Pt);const qt=(Ft,Tt)=>{const Rt=new Ro().setFromPoints(Ft),Et=[];for(let vt=1;vt<ut-1;vt++)Et.push(0,Tt?vt:vt+1,Tt?vt+1:vt);return Rt.setIndex(Et),Rt.computeVertexNormals(),Rt};if(y.push(qt(yt.slice(0,ut),!0)),(Z?y:kt).push(qt(yt.slice(-ut),!1)),!Z&&Mt>.12){const Ft=St.x<-175.35,Tt=new tt(Ft?-.62:.37,Ft?.04:.21,1).normalize(),Rt=St.clone().lerp(dt[et-1],Ft?.28:.13),Et=Rt.clone().addScaledVector(Tt,1.59*Mt),vt=Et.clone().addScaledVector(Tt,.13*Mt);G(Rt.x,Rt.y,Rt.z,Et.x,Et.y,Et.z,.86*Mt,.61*Mt),G(Et.x,Et.y,Et.z,vt.x,vt.y,vt.z,.61*Mt,.44*Mt);const Wt=new Nc(.53*Mt,14);Wt.applyQuaternion(new Nn().setFromUnitVectors(new tt(0,0,1),Tt));const Ot=Et.clone().addScaledVector(Tt,.09*Mt);kt.push(Wt.translate(Ot.x,Ot.y,Ot.z))}};H([[0,-.06,0,.24],[.03,.35,.02,.18],[.06,.8,.04,.16],[.04,1.25,.02,.15],[.02,1.65,0,.17]],!0),H([[.02,1.55,0,.14],[-.16,1.95,.04,.125],[-.36,2.4,.08,.11],[-.54,2.85,.1,.12],[-.62,3.05,.11,.135]]),H([[-.3,2.25,.06,.085],[-.48,2.48,-.1,.075],[-.62,2.68,-.18,.09]]),H([[.02,1.55,0,.145],[.18,2,-.02,.13],[.32,2.5,-.05,.115],[.45,2.98,-.04,.125],[.54,3.28,-.02,.14]]),H([[.28,2.38,-.04,.09],[.18,2.75,.14,.08],[.14,3.02,.22,.095]]);const Q=h0(122205);for(const[K,Z,dt,et]of[[-.62,3.05,.11,.135],[.54,3.28,-.02,.14],[.14,3.02,.22,.095]]){const ut=Y(K,Z,dt);for(let yt=0;yt<16;yt++){const bt=yt*2.4;A0(h,ut.x+et*.68*Math.cos(bt),ut.y+et*.68,ut.z+et*.68*Math.sin(bt),S(Q,.2,1.4),bt,0,S(Q,.07,.14),$0(Q,2))}}E.push({x:-175.35,z:7,r:.3}),_.push({x:-175.35,z:7,kind:"cicada"})}o0(-158.37,62.56,4,2.2,!0),o0(-139,47,5,3,!1),o0(-166.5,79.7,4.2,2.4,!0);const V0=r0();P0(-188.4,75.6,9),V0();for(const[C,F,X]of[[-197.6,59.5,12],[-186,31,11.5],[-136,30,12.5],[-171,92,10.5],[-152,90,12]])P0(C,F,X);const it=r0();P0(-190,12,10),b0(-187.5,22,9),b0(-187,18,8.5),it(),o0(-193.2,20.6,5.7,3.6,!1);for(const[C,F,X]of[[-133.5,56,8],[-178,86,9.5],[-160.5,70.5,8]])b0(C,F,X);const Ct=(C,F,X)=>{for(let H=0;H<34;H++){const Q=H/34,K=.15+Q*1.15,Z=new j0(S(r,.1,.14),S(r,.2,.25),S(r,.15,.19));A0(d,C,.04,F,-K,H*2.399+r()*.2,0,X*(1.05-Q*.45)*S(r,.9,1.1),Z)}E.push({x:C,z:F,r:.35*X+.2})},Jt=(C,F,X=1)=>{for(let Y=0;Y<12;Y++){const H=r()*6.3,Q=S(r,.1,.6);G(C,0,F,C+Math.sin(H)*Math.sin(Q)*.5*X,Math.cos(Q)*.5*X,F+Math.cos(H)*Math.sin(Q)*.5*X,.012*X,.01*X),A0(d,C+Math.sin(H)*Math.sin(Q)*.5*X,Math.cos(Q)*.5*X,F+Math.cos(H)*Math.sin(Q)*.5*X,-Q-.2,H,S(r,-.3,.3),S(r,.5,.75)*X,$0(r,0))}for(let Y=0;Y<4;Y++){const H=C+S(r,-.25,.25),Q=S(r,.85,1.1)*X,K=F+S(r,-.25,.25);G(C,0,F,H,Q,K,.009*X,.005*X),A0(w,H,Q,K,0,r()*6,1.4,.06,new j0(.8,.28,.03))}E.push({x:C,z:F,r:.4})},v0=r0();P0(-169.9,11.6,5.4),v0(),P0(-169.7,28.4,4.3),Jt(-178.87,26.5,2.4),Jt(-178.15,26.19,2.1),Jt(-172.2,28.4),Ct(-178,28.1,.75);const d0=r0();Ct(-183.1,12.5,.9),d0(),Ct(-169.4,12.2,.7);const k0=(C,F,X,Y,H,Q,K=0,Z=0)=>{const dt=Math.hypot(X-C,Y-F),et=(X-C)/dt,ut=(Y-F)/dt,yt=new Yo(dt-K,H-.08,Q-.1);if(Z>0){const ft=yt.getAttribute("position");for(let J=0;J<ft.count;J++)ft.getX(J)<0&&ft.setX(J,ft.getX(J)+Z)}yt.rotateY(-Math.atan2(ut,et)),yt.translate((C+X-K*et)/2,(H-.08)/2,(F+Y-K*ut)/2),b.push(yt);const bt=Math.round(dt*Q*260*A);for(let ft=0;ft<bt;ft++){const J=S(r,0,dt-K),mt=r();let St=S(r,-.5,.5)*Q,Mt=S(r,.05,H);mt<.4?Mt=H+S(r,-.04,.02):St=(mt<.7?-.5:.5)*Q+S(r,-.03,.03);const lt=J<Z?Fo([f.mats,f.cols]):void 0;A0(f,C+et*J-ut*St,Mt,F+ut*J+et*St,S(r,-1.5,1.5),r()*6.3,S(r,-1,1),.07*S(r,.8,1.2),$0(r,1)),lt==null||lt()}for(let ft=.3;ft<dt-K;ft+=.6)E.push({x:C+et*ft,z:F+ut*ft,r:Q*.5+.05})};for(const[C,F,X]of[[-.69,.2,.96],[.2,3.1,1.27],[3.1,12,1.54],[12,19,1.42]]){const Y=C<=.2?r0(!0):void 0,H=C===3.1?4.75-C:0;k0(...pt(oe,C,1.23),...pt(oe,F,1.23),X,.59,0,H);for(let Q=C+.28;Q<F;Q+=.47){const[K,Z]=pt(oe,Q,1.11),dt=Q<C+H?r0(!0):void 0;q(K,X-.1,Z,.24,95,0,h,.072,{col:()=>new j0(.36,.45,.84),frac:.24,sc:w,size:.043}),dt==null||dt()}Y==null||Y()}{const C=h0(22862540),F=new Yo(2,2,2,27,9,6).toNonIndexed(),X=F.getAttribute("position");for(let qt=0;qt<X.count;qt++){const Ft=X.getX(qt),Tt=X.getY(qt),Rt=X.getZ(qt),Et=J0.smoothstep(Tt,.35,1),vt=1-J0.smoothstep(Ft,-1,-.74),Wt=1.63+1.49*Ft+vt*(.093*Rt*Rt+.06*Et),Ot=J0.smoothstep(Wt,2.02,3.1),a0=1.29-.15*vt+.044*Math.sin(Wt*5+Rt)+.024*Math.cos(13*Wt-Rt)-.047*Rt*Rt,n0=J0.lerp(a0,1.46,Ot),Qt=Tt===-1?-.01:.24+(n0-.24)*(.5+.5*Tt),i0=J0.clamp(.235+.2*Wt,.425,.835),c0=1-J0.smoothstep(Qt-i0,.03,.35),y0=1.284+Rt*(.235-.042*Et-.046*vt)+.013*Math.sin(9*Wt+Tt),T0=J0.lerp(y0,1.23+.245*Rt,Ot),_0=J0.lerp(T0,.984+.009*Math.sin(13*Wt),c0*Math.max(0,-Rt)),[C0,te]=pt(oe,Wt,_0);X.setXYZ(qt,C0,Qt,te)}F.computeVertexNormals(),b.push(F);const Y=new tt,H=new tt,Q=new tt,K=new tt,Z=new tt,dt=new tt,et=new tt,ut=new Ye,yt=new tt,bt=new tt,ft=h0(25402286),J=h0(22862541),mt=new vn(Y,H,Q);for(let qt=0;qt<X.count;qt+=3){Y.fromBufferAttribute(X,qt),H.fromBufferAttribute(X,qt+1),Q.fromBufferAttribute(X,qt+2),mt.getNormal(K);const Ft=-K.x*oe.cx-K.z*oe.cz,Tt=-K.x*oe.ax-K.z*oe.az,Rt=Math.max(.08,Ft,Tt*1.52,K.y*.55),Et=Math.floor(685*Math.sqrt(A)*mt.getArea()*Rt+C());for(let vt=0;vt<Et;vt++){et.lerpVectors(Y,H,C()).lerp(Q,1-Math.sqrt(C()));const[Wt,Ot]=R0(oe,et.x,et.z);if(et.y<Math.min(.87,Math.max(.45,.26+.2*Wt)))continue;dt.set(0,1,0),Math.abs(K.y)>.94&&dt.set(1,0,0),dt.cross(K).normalize().applyAxisAngle(K,ft()*Math.PI);const a0=J0.smoothstep(et.y,.58,1.37),n0=J0.smoothstep(Wt,2.16,3.1),Qt=J0.smoothstep(Wt,.31,2.95)*(.36+.64*a0),i0=$0(ft,ft()<.26+.55*Qt?2:1).multiplyScalar((S(ft,.86,1.51)+.28*a0)*(1+.19*Qt));i0.r*=1+.28*a0+.21*Qt,i0.b*=1-.14*a0-.17*Qt;for(const c0 of[-1,1]){Z.copy(dt).multiplyScalar(c0).addScaledVector(K,S(ft,.27,.83)),Z.y+=S(ft,-.21,.16)+.25*a0,Z.normalize(),yt.crossVectors(Z,K).normalize().applyAxisAngle(Z,S(ft,-.62,.62)),ut.makeBasis(yt,Z,bt.crossVectors(yt,Z));const y0=.89*(Ot-.921);ut.scale(bt.setScalar(Math.min(y0,S(ft,.049-.01*n0,.09-.025*n0)))).setPosition(et),f.add(ut,i0.clone().multiplyScalar(S(ft,.79,1.18)))}if(et.y>1.01&&Ot<1.26&&J()<.031){const c0=new j0(.35,.48,.91).multiplyScalar(S(J,.81,1.13));for(let y0=0;y0<4;y0++)A0(w,et.x,et.y,et.z,J()*6,y0*2.4,J()*6,S(J,.024,.043),c0)}}}const St=new Yo(2,2,2,20,9,5).toNonIndexed(),Mt=St.getAttribute("position");for(let qt=0;qt<Mt.count;qt++){const Ft=Mt.getX(qt),Tt=Mt.getY(qt),Rt=Mt.getZ(qt),Et=4.033+.941*Ft,vt=J0.smoothstep(Et,3.1,3.44),Wt=J0.smoothstep(Et,3.77,4.38),Ot=Wt*Math.sin(Math.PI*J0.clamp((Et-3.77)/1.31,0,1)),a0=Rt*Rt*J0.smoothstep(Tt,.48,1),Qt=.588+(1.46+vt*(.029+.019*Math.sin(Et*9+Rt)-.043*a0)+Ot*(.21-.109*a0+.016*Math.cos(21*Et))-.588)*(.5+.5*Tt),i0=J0.smoothstep(Qt,.845,1.22),y0=1.23+(.245+vt*(.009*Math.sin(Et*11+Tt)-.046*a0)+Ot*(.02-.08*Tt*Tt))*Rt+vt*(.042-.018*Wt)*(1-i0),[T0,_0]=pt(oe,Et,y0);Mt.setXYZ(qt,T0,Qt,_0)}St.computeVertexNormals(),b.push(St);const lt=h0(22862544),Pt=h0(22862555);for(let qt=0;qt<Mt.count;qt+=3){mt.setFromAttributeAndIndices(Mt,qt,qt+1,qt+2),mt.getNormal(K);const Ft=-K.x*oe.cx-K.z*oe.cz,Tt=Math.max(0,Ft,K.y*.36),Rt=Math.floor(1990*Math.sqrt(A)*mt.getArea()*Tt+lt());for(let Et=0;Et<Rt;Et++){et.lerpVectors(Y,H,lt()).lerp(Q,1-Math.sqrt(lt()));const[vt,Wt]=R0(oe,et.x,et.z);if(et.y<.865)continue;const Ot=J0.smoothstep(vt,3.82,4.49),a0=S(lt,.042,.067)+Ot*S(lt,.009,.032),n0=Math.min(a0,.88*(5.02-vt),.88*(Wt-.922));if(n0<.029)continue;dt.set(0,1,0),Math.abs(K.y)>.94&&dt.set(1,0,0),dt.cross(K).normalize().applyAxisAngle(K,lt()*6.28),Z.copy(dt).addScaledVector(K,S(lt,.36,1.12)),Z.y+=S(lt,-.17,.56),Z.normalize(),yt.crossVectors(Z,K).normalize().applyAxisAngle(Z,S(lt,-.58,.58)),ut.makeBasis(yt,Z,bt.crossVectors(yt,Z)),ut.scale(bt.setScalar(n0)).setPosition(et);const Qt=J0.smoothstep(et.y,.86,1.45),i0=J0.smoothstep(vt+.055*Math.sin(18*et.y),4.13,4.97),c0=$0(lt,lt()<.81-.19*Ot?2:0);c0.r*=1.31+.19*Qt-.09*Ot,c0.b*=.78-.09*Qt+.12*Ot,c0.multiplyScalar((S(lt,.94,1.82)+Qt*.42)*(.8+.2*Qt)*(1-.35*i0)),f.add(ut,c0),Ft>.55&&Pt()<Ot*(.13+.32*i0)*Qt&&(Z.applyAxisAngle(K,S(Pt,1.45,3.17)),yt.crossVectors(Z,K).normalize(),ut.makeBasis(yt,Z,bt.crossVectors(yt,Z)),ut.scale(bt.setScalar(n0*S(Pt,.72,.98))).setPosition(et),f.add(ut,c0.multiplyScalar(S(Pt,1.15,1.45))))}}}for(const C of[-1,1]){const F=pt(Oe,-.3,C*1.6),X=pt(Oe,-3.7,C*1.6);k0(...F,...X,C>0?1.1:.74,.68)}k0(ne.x0+.6,ne.z1-.55,ne.x1-2.2,ne.z1-.55,.85,.7);const we=r0();k0(ne.x0+.5,ne.z0+.8,ne.x0+.5,ne.z1-2.6,.95,.7),we();const ie=r0();k0(ne.x0+1.2,ne.z0+.5,ne.x1-3,ne.z0+.5,.8,.6),ie();const re=(C,F,X)=>{const{point:Y,rise:H,dx:Q,dz:K}=gn[C],{inset:Z,depth:dt=.7,height:et=.9}=u1,ut=X-F,yt=2.31*C,bt=Pt=>{const qt=Pt+yt;return et+.047*Math.sin(4.1*qt)+.039*Math.sin(7.6*qt+yt)+.024*Math.sin(15.1*qt)+(C>=4?.047:0)},ft=(Pt,qt)=>dt*.41+Math.sin(Math.PI*qt)*(.072+.044*Math.sin(5.1*Pt+yt)+.021*Math.cos(12*Pt+3*qt))-.072*qt**6,J=new Yo(ut,1,1,Math.ceil(ut/.14),5,4),mt=J.getAttribute("position");for(let Pt=0;Pt<mt.count;Pt++){const qt=mt.getX(Pt)+ut/2+F,Ft=mt.getY(Pt)+.5,Tt=mt.getZ(Pt)*2,Rt=Tt>0?ft(qt,Ft):dt*.41-.039*Ft**5;mt.setY(Pt,Ft*(bt(qt)-.044-.072*Tt**4)),mt.setZ(Pt,Tt*Rt)}J.computeVertexNormals(),J.rotateY(-Math.atan2(K,Q));const[St,Mt]=Y((F+X)/2,Z);b.push(J.translate(St,H,Mt));const lt=h0(2206e3+C);for(let Pt=0;Pt<ut*650*A;Pt++){const qt=S(lt,F,X),Ft=lt(),Tt=Ft<.32,Rt=Tt?1:S(lt,.14,.98),Et=Tt?S(lt,-1,1):Ft<.86?1:-1,vt=Et*(Et>0?ft(qt,Rt):dt*.41-.039*Rt**5),[Wt,Ot]=Y(qt,Z-vt-S(lt,-.012,.049)),a0=Rt*(bt(qt)-.072*Et**4)+S(lt,-.032,.021),n0=.5+.3*Math.sin(3.8*qt+yt)+.2*Math.sin(10.9*qt+yt),Qt=$0(lt,lt()<.13+.52*n0?2:1);Qt.r*=1.23+.32*n0,Qt.g*=.68+.21*n0,Qt.multiplyScalar((.54+.68*Rt)*(.68+.69*n0)),A0(f,Wt,H+a0,Ot,lt()*6,Pt*2.4,lt()*6,S(lt,.064,.11),Qt)}};for(const[C,F]of[[H5,b2],[u1,gn]]){const X=F===gn,Y=h0(X?22062204:22052204),{inset:H,depth:Q=.7,height:K=.9}=C;for(const Z of C.edges){const{solid:dt,len:et,dx:ut,dz:yt,rise:bt,point:ft}=F[Z];for(const[J,mt]of dt){const St=J+(X&&Z===4?.48:J>0?.12:Z===0?.15:-.08),Mt=mt-(X?Z===2?.48:Z===8?.84:-.08:mt<et||Z===1?.12:Z===6?.15:-.08);if(X){re(Z,St,Mt);continue}const[lt,Pt]=ft((St+Mt)/2,H),qt=new Yo(Mt-St,K-.075,Q-.12);qt.rotateY(-Math.atan2(yt,ut)),b.push(qt.translate(lt,bt+(K-.075)/2,Pt));for(let Ft=0;Ft<(Mt-St)*650*A;Ft++){const Tt=S(Y,St,Mt),Rt=Y(),Et=K+.025*Math.sin(Tt*6)+.013*Math.sin(Tt*11),vt=Rt<.38?Et+S(Y,-.036,.02):S(Y,.09,Et),Wt=Rt<.38?S(Y,-.5,.5):Rt<.82?-.46:.46,[Ot,a0]=ft(Tt,H+Q*Wt+S(Y,-.025,.025)),n0=$0(Y,Y()<.22?2:1).multiplyScalar(.64+.52*vt);A0(f,Ot,bt+vt,a0,Y()*6,Ft*2.4,Y()*6,S(Y,.052,.092),n0)}}}}{const C=20*Math.PI/180,F=Math.cos(C),X=Math.sin(C),Y=Math.round(9e3*A);for(let H=0;H<Y;H++){const Q=S(r,ne.x0+.9,ne.x1-.3),K=S(r,ne.z0+.9,ne.z1-1);if(W1(Q,K))continue;const Z=new j0(S(r,.05,.1),S(r,.12,.2),S(r,.025,.045)),dt=S(r,-.35,.35),et=r()*6.3,ut=S(r,-.3,.3),yt=S(r,.06,.11),bt=Q+169.65,ft=K-18.1;if(Math.abs(F*bt-X*ft)<.59+.06&&Math.abs(X*bt+F*ft)<.42+.06)continue;const J=J0.smoothstep(Math.hypot(Q+169,K-20),1.6,3.4);A0(u,Q,0,K,dt,et,ut,yt*(.36+.64*J),Z)}}for(const C of Uc.trees.slice(1)){const[F,X]=C.point;G(F,0,X,F,C.trunk+.54,X,.065,.04),q(F,C.trunk+C.crownHeight/2,X,C.crown/2,960,1,h,.076),E.push({x:F,z:X,r:.15})}for(const C of es.cypresses)b0(C.at[0],C.at[1],C.height);for(const C of Ds.planters){const F=C.id===es.lamp.bed?r0(!0):void 0,X=(C.o[0]+C.o[1])/2;k0(...pt(Be,C.s[0],X),...pt(Be,C.s[1],X),C.planting.height,.34);for(let Y=C.s[0]+.2;Y<C.s[1];Y+=.37){const[H,Q]=pt(Be,Y,X),K=C.id==="elena-south-east-bed-mouth"&&Y<1.8,Z=S(Kt,1.14,1.38);q(H,K?Z-.075:Z,Q,K?.159:.245,126,0,h,.068,{col:()=>new j0(.85,.15,.025),frac:.12,sc:w,size:.044})}F==null||F()}{const C=h0(23302358),F=h0(23302367),X=new Yo(2,2,2,32,10,4).toNonIndexed(),Y=X.getAttribute("position");for(let Et=0;Et<Y.count;Et++){const vt=Y.getX(Et),Wt=Y.getY(Et),Ot=Y.getZ(Et),a0=1-J0.smoothstep(vt,-1,-.72),n0=J0.smoothstep(Wt,.38,1),Qt=3.51+1.64*vt+a0*.07*Ot*Ot-.035*(1-a0)*n0,c0=.097+(1.28-.94*a0+.042*Math.cos(6*Qt+Ot)+.026*Math.sin(15*Qt)-.042*Ot*Ot-.097)*(.5+.5*Wt),y0=J0.smoothstep(c0,.16,.39),T0=.012*Math.sin(11*Qt+5*Wt),_0=-1.125+.072*Ot+y0*(.041-.014*n0+T0+Ot*(.047-.021*n0-.021*a0)),[C0,te]=pt(Be,Qt,_0);Y.setXYZ(Et,C0,c0,te)}X.computeVertexNormals(),b.push(X);const H=new vn,Q=new tt,K=new tt;for(let Et=0;Et<Y.count;Et+=3){H.setFromAttributeAndIndices(Y,Et,Et+1,Et+2),H.getNormal(Q);const vt=Q.x*Be.cx+Q.z*Be.cz,Wt=Math.max(vt,Math.abs(Q.x*Be.ax+Q.z*Be.az),Q.y,0),Ot=Math.floor(H.getArea()*Wt*2130*Math.sqrt(A)+C());for(let a0=0;a0<Ot;a0++){K.lerpVectors(H.a,H.b,C()).lerp(H.c,1-Math.sqrt(C()));const[,n0]=R0(Be,K.x,K.z),Qt=Math.min(S(C,.052,.085),.87*(n0+1.222),.87*(K.y-.153));if(Qt<.036)continue;const i0=$0(C,C()<.24?2:0).multiplyScalar(S(C,.86,1.53)+.32*K.y);if(A0(f,K.x,K.y,K.z,S(C,.34,2.57),C()*6.28,C()*6.28,Qt,i0),K.y>1.13&&vt>.2&&F()<.012)for(let c0=0;c0<4;c0++)A0(w,K.x,K.y,K.z,F()*6,c0*2.4,F()*6,.036,new j0(.87,.081,.018))}}const Z=h0(23302196),dt=es.lamp,et=d.geo.getAttribute("position");for(const[Et,vt,Wt]of[[1.076,-1.134,.18],[1.19,-1.108,.27],[1.29,-1.148,.14],[1.71,-1.124,.22],[1.832,-1.123,.32],[1.97,-1.095,.21]])for(let Ot=0;Ot<46;Ot++){const[a0,n0]=pt(Be,Et+S(Z,-.036,.036),vt+S(Z,-.018,.018)),Qt=S(Z,.54,1.18)*Wt;ra.set(-S(Z,.16,1.08),2.4*Ot,S(Z,-.3,.3),"YXZ"),Ms.compose($a.set(a0,.104,n0),aa.setFromEuler(ra),ks.setScalar(Qt));let i0=!0;for(let c0=0;c0<et.count;c0++){K.fromBufferAttribute(et,c0).applyMatrix4(Ms);const[y0,T0]=R0(Be,K.x,K.z),_0=.094*Qt*Math.abs(et.getY(c0));if(T0-_0<-1.239||T0+_0>-.856||Math.hypot(y0-dt.s,T0-dt.o)<.096+_0||K.y-_0<.168&&(y0-_0<.982||T0-_0<-1.218||T0+_0>-1.032)){i0=!1;break}}i0&&d.add(Ms,$0(Z,2).multiplyScalar(S(Z,.71,1.85)))}const ut=h0(2265067);for(let Et=0;Et<24;Et++){const[vt,Wt]=pt(Be,1.143+S(ut,-.012,.012),-1.541+S(ut,-.012,.012)),Ot=S(ut,.19,1.03);A0(d,vt,-.001,Wt,-Ot,.55+S(ut,-.23,.305),S(ut,-.09,.09),S(ut,.073,.114)+.033*Ot,$0(ut,2).multiplyScalar(S(ut,.82,1.68)))}const yt=(Et,vt,Wt)=>{const[Ot,a0]=pt(Be,Et,vt);return new tt(Ot,Wt,a0)},bt=h0(22872330),ft=new tt,J=(Et,vt,Wt,Ot)=>G(Et.x,Et.y,Et.z,vt.x,vt.y,vt.z,Wt,Ot),mt=[1.848,-1.073,1.288];let St=yt(1.88,-1.146,.096);for(const[Et,vt,Wt,Ot]of[[1.831,-1.114,.39,.12],[1.879,-1.096,.75,.25],[1.809,-1.112,1.013,.19],[...mt,.41],[1.761,-1.031,1.552,.17],[1.923,-1.079,1.758,.26]]){const a0=yt(Et,vt,Wt);J(St,a0,.015,.011),St=a0;for(let n0=0;n0<4;n0++){const Qt=Et-Ot*(1-.45*n0),i0=n0===0?-.963:S(bt,-1.09,-.976),c0=yt(Qt,i0,Wt+S(bt,-.075,.156));J(a0,c0,.007,.003);for(let y0=0;y0<Math.round(48*A);y0++)ft.lerpVectors(a0,c0,bt()),A0(h,ft.x,ft.y,ft.z,bt()*3,2.4*y0,bt()*6,S(bt,.038,.081),$0(bt).multiplyScalar(S(bt,.92,1.64)));if(n0===0&&(Wt<.4||Wt>1.2))for(let y0=0;y0<9;y0++)ft.lerpVectors(a0,c0,S(bt,.7,1)),A0(w,ft.x,ft.y,ft.z,2.4*y0,bt()*6,bt()*6,S(bt,.023,.043),new j0(.92,S(bt,.035,.14),.012))}}const Mt=h0(22872358),lt=(Et,vt,Wt,Ot=1)=>{const a0=new tt,n0=new tt,Qt=new tt,i0=new tt,c0=new tt,y0=new Ye;let T0=Mt()*Math.PI;for(const[_0,C0,te]of vt){const se=yt(_0,C0,te);J(Et,se,Wt,.76*Wt),Wt*=.76,a0.subVectors(se,Et).normalize();const Y0=.011/(A*Et.distanceTo(se));for(let ee=Y0*Mt();ee<1;ee+=Y0*S(Mt,.49,1.69)){ft.lerpVectors(Et,se,ee),T0+=S(Mt,.88,2.18),n0.set(0,1,0),Math.abs(a0.y)>.93&&n0.set(1,0,0),n0.cross(a0).normalize().applyAxisAngle(a0,T0);const ye=Ot*S(Mt,.039,.067)*(.83+Math.min(.25,55*Wt));for(const Re of[-1,1]){Qt.copy(n0).multiplyScalar(Re).applyAxisAngle(a0,S(Mt,-.35,.35)),Qt.addScaledVector(a0,S(Mt,.16,.85)),Qt.y+=S(Mt,-.24,.42),Qt.normalize(),i0.crossVectors(Qt,a0).normalize().applyAxisAngle(Qt,S(Mt,-.89,.89)),y0.makeBasis(i0,Qt,c0.crossVectors(i0,Qt)),y0.scale(c0.setScalar(ye*S(Mt,.72,1.07))).setPosition(ft);const so=$0(Mt,Mt()<.3?2:0).multiplyScalar(S(Mt,.79,1.53));h.add(y0,so)}}Et=se}return Et},Pt=lt(yt(...mt),[[1.807,-1.274,1.372],[1.752,-1.483,1.318],[1.672,-1.627,1.263]],.008),qt=lt(Pt,[[1.559,-1.551,1.168],[1.561,-1.464,1.029]],.005),Ft=lt(Pt,[[1.713,-1.636,1.093],[1.672,-1.616,.925]],.003);lt(qt,[[1.511,-1.397,.958],[1.423,-1.367,.892]],.003),lt(qt,[[1.559,-1.566,.907],[1.574,-1.533,.734]],.003);const Tt=lt(yt(1.831,-1.114,.39),[[1.697,-1.119,.305],[1.618,-1.235,.352],[1.575,-1.316,.344],[1.479,-1.335,.314]],.006,.68),Rt=lt(Tt,[[1.323,-1.29,.289],[1.217,-1.283,.34]],.004);lt(Tt,[[1.409,-1.422,.364],[1.295,-1.478,.298]],.003),lt(Tt,[[1.606,-1.394,.396],[1.571,-1.411,.471]],.003),lt(Rt,[[1.113,-1.236,.287],[1.067,-1.141,.277]],.003),lt(Rt,[[1.177,-1.403,.337],[1.119,-1.488,.279]],.003),lt(Rt,[[1.265,-1.169,.366],[1.319,-1.109,.313]],.003),lt(Ft,[[1.686,-1.629,.821],[1.727,-1.606,.666]],.002),lt(Ft,[[1.554,-1.54,.793],[1.531,-1.454,.692]],.002)}for(const C of B1){const[F,X,Y,H]=C;for(let Q=0;Q<3800*A;Q++){const K=r(),Z=r(),dt=mt=>(1-Z)*(F[mt]+(X[mt]-F[mt])*K)+Z*(H[mt]+(Y[mt]-H[mt])*K),et=dt(0),ut=dt(1),yt=S(r,-.38,.38),bt=r()*6.28,ft=S(r,.035,.076),J=$0(r,2);Math.hypot(et+154.68,ut-61.42)<.445||A0(u,et,.098,ut,yt,bt,0,ft,J)}}{const C=h0(23422539);for(let F=0;F<3;F++){const X=F*2.4;for(let Y=0;Y<5;Y++){const H=X+S(C,-.35,.39),Q=.094+.016*Y+S(C,-.007,.007),K=new on(1,0);K.scale(S(C,.013,.027),S(C,.007,.014),S(C,.021,.043)),K.rotateY(H+S(C,-.82,.82)),K.translate(w0+Q*Math.sin(H),.095,s0+Q*Math.cos(H)),x.push(K)}}for(let F=0;F<37;F++){const X=C()*Math.PI*2,Y=S(C,.137,.257),H=w0+Y*Math.sin(X),Q=s0+Y*Math.cos(X),K=C()<.39,Z=Math.floor(S(C,3,8));for(let dt=0;dt<Z;dt++){const et=K?new j0(.29,.19,.058):$0(C,2),ut=S(C,.022,.047);ra.set(S(C,.43,1.26),X+dt*2.4,S(C,-.21,.21),"YXZ"),$a.set(H+S(C,-.009,.009),.097,Q+S(C,-.009,.009)),ks.set(ut*S(C,1.55,2.65),ut,ut),u.add(Ms.compose($a,aa.setFromEuler(ra),ks),et.multiplyScalar(S(C,.61,1.32)))}}}for(const C of[-1,1]){const[F,X]=pt(Ge,-1.55,C*1.34);for(let Q=0;Q<24;Q++)A0(p,F,ce+.08,X,-S(Kt,.14,.83),Q*2.4,0,S(Kt,.65,1.42),$0(Kt,0));const[Y,H]=pt(Ge,qo-1.65,C*.83);m.obox(Y,H,1,0,.013,.013,2.82,3.46),q(Y,2.78,H,.36,325,1,h,.075);for(let Q=0;Q<6;Q++){const K=Q*2.39;for(let Z=0;Z<11;Z++)A0(h,Y+Math.cos(K)*.22,2.73-Z*.05,H+Math.sin(K)*.22,2.1,K+Z,0,.135,$0(Kt,0))}}P0(-122.57,81.95,7.1),o0(-138.07,82.45,4.3,2.2,!0),o0(-142.07,86.45,5.7,3.4,!1),o0(-139.07,98.45,5.5,2.6,!1);for(const[C,F]of[[-138.53,90.98],[-138,92.04],[-137.45,93.42]])Jt(C,F,2.6);k0(-137.88,92.2,-134.84,98.71,1.44,.8);for(let C=0;C<32;C++){const F=C/32,X=-138.39+F*3.68,Y=90.36+F*8.22;q(X,S(Kt,1.27,1.48),Y,S(Kt,.21,.32),90,1,h,.085,{col:()=>new j0(.71,.024,.04),frac:.085,sc:w,size:.057})}k0(-134.96,98.59,-136.61,99.59,1.42,.66);for(let C=0;C<9;C++)q(-134.95-C*.2,1.37,98.66+C*.12,.235,80,1,h,.08,{col:()=>new j0(.71,.024,.04),frac:.09,sc:w,size:.055});const U0=r0();k0(-135.95,83.3,-125,82.1,1.15,.65),k0(-124.9,82.1,-118.3,83.5,1.14,.69),U0(),k0(-118.2,86.22,-117.1,93.57,1.04,.85);const Q0=r0();k0(-118.6,94.7,-127.7,100.67,.87,.62,.74),Q0();for(const[C,F]of[[-123.85,81.3],[-121.22,81.9],[-118.35,87.51],[-118.17,88.23]])Jt(C,F,2.38);const me=r0();o0(-112.4,84.9,5.7,3.3,!1),P0(-111.8,89.3,8.7),b0(-115.2,86.8,5.4),me();const ue=h0(23612202);for(const C of[-1,1]){const F=(K,Z,dt)=>{const[et,ut]=pt(E0,Qe.a0+K,C*Z);return[et,D0+dt,ut]},X=F(.58,1.18,0),Y=F(.26,1.09,1.19),H=F(.205,.99,2.28);G(...X,...Y,.031,.019),G(...Y,...H,.019,.013);const Q=C>0?6:3;for(let K=0;K<Q;K++){const Z=.24+.77*K/(Q-1),dt=C>0&&(K===2||K===4||K===5),et=F(.095,Z+.08,2.47+ue()*.055),ut=F(-.21,Z,dt?2.74+ue()*.26:2.45+ue()*.12);G(...H,...et,.01,.007),G(...et,...ut,.007,.004);const yt=F(-.25,Z-.08,ut[1]-D0-.16);G(...ut,...yt,.004,.002);for(const[bt,ft]of[[et,ut],[ut,yt]])for(let J=0;J<29*A;J++){const mt=ue(),St=bt[0]+mt*(ft[0]-bt[0]),Mt=bt[1]+mt*(ft[1]-bt[1]),lt=bt[2]+mt*(ft[2]-bt[2]);A0(h,St,Mt,lt,ue()*3,J*2.4,ue()*6,S(ue,.064,.125),$0(ue,1).multiplyScalar(S(ue,.78,1.68))),dt&&J%4===0&&A0(v,St,Mt,lt,ue()*6,ue()*6,ue()*6,.078,_o(ue))}}}const ke=h0(2361),De=(C,F,X=.065)=>{const[Y,H]=pt(E0,Qe.a1-X,C);return[Y,D0+F,H]},_e=De(-.74,.65),xo=De(-.49,1.06);G(...De(-1.09,0,.2),..._e,.026,.018),G(..._e,...xo,.018,.012);for(const C of[-.96,-.69,-.38,-.16,.31,.72,.94]){const F=De(C*.78-.13,S(ke,1.43,1.89)),X=De(C,S(ke,1.94,2.24),.1);G(...xo,...F,.008,.005),G(...F,...X,.005,.002);for(let Y=0;Y<42*A;Y++){const H=ke(),Q=F[0]+H*(X[0]-F[0]),K=F[1]+H*(X[1]-F[1]),Z=F[2]+H*(X[2]-F[2]);A0(h,Q,K,Z,ke()*3,Y*2.4,ke()*6,S(ke,.055,.098),$0(ke,1))}}const Ze=(C,F,X,Y,H,Q,K)=>{const Z=F<0||C<0,dt=Z?.138:.385,et=h0(K),ut=new on(1,3),yt=ut.getAttribute("position"),bt=St=>Math.sign(St)*Math.pow(Math.abs(St),Z?.47:.86),ft=dt+H*.42;for(let St=0;St<yt.count;St++){const Mt=yt.getX(St),lt=yt.getY(St),Pt=yt.getZ(St),qt=Math.sin(8*Mt+4*lt+12*Pt+K),Ft=F+Y*bt(Pt),[Tt,Rt]=pt(At,-C+X*bt(Mt)+.0101*Ft,Ft);yt.setXYZ(St,Tt,ft+H*bt(lt)*(.58+.045*qt),Rt)}ut.computeVertexNormals(),b.push(ut);const J=new tt,mt=new tt;for(let St=0;St<Q*A;St++){const Mt=3*Math.floor(et()*yt.count/3);if(J.fromBufferAttribute(yt,Mt).lerp(mt.fromBufferAttribute(yt,Mt+1),et()),J.lerp(mt.fromBufferAttribute(yt,Mt+2),1-Math.sqrt(et())),J.y<(Z?.198:dt+.004))continue;const lt=J0.smoothstep(J.y,ft,dt+H),Pt=$0(et,1).multiplyScalar(S(et,.65,1.28)+.46*lt);Z||Pt.multiplyScalar(.68),Pt.r*=1.18+.3*lt,A0(f,J.x,J.y,J.z,S(et,.25,1.82),St*2.4,et()*6.28,S(et,.036,Z?.063:.074),Pt)}};Ze(1.128,-1.347,.162,.382,.235,2950,28001),Ze(1.38,-1.128,.205,.161,.224,1820,28002),Ze(1.17,1.27,.16,.22,.13,400,29671),Ze(1.46,1.55,.21,.18,.16,460,29672),Ze(1.23,1.91,.19,.22,.19,510,29673);for(const[C,[F,X,Y,H]]of[[-1.33,.28,.121,.214],[-.94,.225,.133,.228],[-.55,.3,.141,.239],[-.09,.29,.117,.217],[.32,.23,.129,.215],[.77,.32,.134,.225],[1.27,.32,.12,.205]].entries())Ze(-1.15,F,Y,X,H,610,21970+C);const Fe=h0(2197),Ke=h0(2799),rn=[],tn=(C,F,X)=>{const[Y,H]=pt(At,C+.0101*F,F);return new tt(Y,X,H)},Sn=(C,F,X)=>{G(C.x,C.y,C.z,F.x,F.y,F.z,X?.005:.009,.002,X?y:rn);const Y=new tt,H=Math.round((X?16:24)*A);for(let Q=0;Q<H;Q++){Y.lerpVectors(C,F,.09+.91*(Q+1)/H);const K=X?S(Ke,.22,1.44):S(Ke,1.32,2.68),Z=X?S(Ke,.031,.068):S(Ke,.075,.148),dt=$0(Ke,1).multiplyScalar(S(Ke,.54,1.26));X?dt.multiply(new j0(1.74,1.11,1.44)):dt.multiply(new j0(1.48,1.23,1.06)),A0(X?f:h,Y.x,Y.y,Y.z,K,2.4*Q,Ke()*6.28,Z,dt)}};for(let C=0;C<28;C++){const F=-1.53+C*.112,X=tn(1.15,F,.115),Y=tn(S(Fe,1.1,1.19),F,S(Fe,.19,.28));G(X.x,X.y,X.z,Y.x,Y.y,Y.z,.014,.009);for(let H=0;H<6;H++){const Q=tn(S(Fe,1.01,1.3),F+S(Fe,-.096,.096),S(Fe,.34,.43)+.027*Math.cos(C*.45));Sn(Y,Q,!0)}}const cn=C=>rt(C.map(([F,X,Y,H])=>{const Q=tn(F,X,Y),[K,Z]=R0(E0,Q.x,Q.z);return[K,Z,Y,H]}),rn),$2=[cn([[1.612,-.787,.085,.092],[1.607,-.796,.138,.085],[1.586,-.814,.235,.062],[1.594,-.846,.36,.057],[1.57,-.87,.62,.05],[1.55,-.76,1.07,.056],[1.61,-.89,1.38,.036],[1.64,-1.23,1.57,.021],[1.59,-1.55,1.66,.009]]),cn([[1.628,-.965,.09,.063],[1.632,-.974,.138,.058],[1.65,-.976,.217,.044],[1.643,-1.002,.33,.041],[1.65,-1.01,.48,.039],[1.62,-.84,.91,.042],[1.59,-.62,1.24,.037],[1.64,-.21,1.42,.028],[1.62,.36,1.29,.019],[1.66,.85,1.59,.014],[1.61,1.29,1.51,.007]])];cn([[1.58,-.82,.27,.018],[1.529,-.78,.163,.029],[1.45,-.74,.113,.008]]),cn([[1.59,-.82,.238,.016],[1.627,-.727,.149,.022],[1.66,-.66,.108,.006]]),cn([[1.65,-.986,.231,.012],[1.594,-1.033,.154,.022],[1.519,-1.062,.108,.007]]),cn([[1.65,-.977,.207,.014],[1.701,-.948,.15,.019],[1.744,-.92,.106,.006]]);const ba=h0(21972799);for(const[C,F]of $2.entries()){const X=C===0?11:31;for(let Y=0;Y<X;Y++){const H=F.getPointAt((C===0?.59:.38)+(C===0?.41:.62)*Y/(X-1)),[Q,K]=R0(At,H.x,H.z),Z=tn(S(Fe,1.38,1.66),K+S(Fe,-.13,.13),H.y+S(Fe,-.33,.26));Sn(H,Z,!1);const dt=H.clone().lerp(Z,.64);Sn(dt,tn(Q-.0101*K-.12,K+S(Fe,-.16,.16),Z.y+.14),!1);const et=2+Math.floor(4*ba());for(let ut=0;ut<et;ut++){const yt=H.clone().lerp(Z,S(ba,.22,.98)),bt=tn(S(ba,1.26,1.62),K+S(ba,-.12,.12),yt.y+S(ba,-.23,.09));Sn(yt,bt,!1)}}}{const C=I1.walls.find(ft=>ft.id===es.sign.wall),[F,X]=C.points,Y=ae(F,[X[0]-F[0],X[1]-F[1]]),H=(ft,J,mt)=>{const[St,Mt]=pt(Y,ft,-C.thickness/2-mt);return new tt(St,J,Mt)},Q=h0(23422286),K=h0(22862342),Z=(ft,J,mt,St,Mt)=>{G(ft.x,ft.y,ft.z,J.x,J.y,J.z,mt,St);const lt=new tt;for(let Pt=0;Pt<Math.round(Mt*A);Pt++){lt.lerpVectors(ft,J,Q());const qt=$0(Q,1).multiplyScalar(S(Q,.85,1.72));A0(h,lt.x,lt.y,lt.z,S(Q,.44,2.62),Pt*2.4,S(Q,-.8,.8),S(Q,.041,.083),qt)}},dt=H(1.76,.064,.29),et=H(1.65,.52,.139),ut=H(1.71,.93,.115),yt=H(1.44,1.34,.136);Z(dt,et,.026,.019,8),Z(et,ut,.019,.014,16),Z(ut,yt,.014,.009,25);const bt=[[yt,[[1.18,1.42],[.92,1.38],[.66,1.49],[.46,1.51],[.26,1.43]]],[yt,[[1.23,1.24],[.95,1.3],[.62,1.25],[.41,1.18],[.22,1.08]]],[ut,[[1.35,.84],[1.12,.87],[.92,.76],[.58,.69]]],[et,[[1.42,.62],[1.15,.6],[.94,.52]]]];for(const[ft,J]of bt){let mt=ft;for(const[St,[Mt,lt]]of J.entries()){const Pt=H(Mt,lt,S(Q,.11,.195));Z(mt,Pt,.009-.0014*St,.006-.001*St,St===0?19:10);const qt=H(Mt+.04,lt+S(Q,-.07,.054),S(Q,.2,.26));Z(Pt,qt,.003,.001,12);const Ft=lt>1?5:3;for(let Tt=0;Tt<Ft;Tt++){const Rt=mt.clone().lerp(Pt,(Tt+.5)/Ft),[Et]=R0(Y,Rt.x,Rt.z),vt=H(Et+S(K,-.035,.075),Math.min(1.51,Rt.y+S(K,-.108,.072)),S(K,.206,.312));Z(Rt,vt,.003,.001,29)}mt=Pt}}for(let ft=0;ft<52;ft++){const J=H(S(Q,1.42,1.95),.07,S(Q,.255,.36)),mt=H(S(Q,1.16,2.17),S(Q,.24,.56),S(Q,.15,.56));Z(J,mt,.007,.002,23)}}{const C=h0(228719),F=h0(228759),X=new on(1,2),Y=X.getAttribute("position"),H=ft=>Math.sign(ft)*Math.pow(Math.abs(ft),.65);for(let ft=0;ft<Y.count;ft++){const J=H(Y.getX(ft)),mt=H(Y.getY(ft)),St=H(Y.getZ(ft)),[Mt,lt]=pt(Ht,-1.014+.29*J,-.952+.052*St),Pt=.348-.045*J+.014*Math.sin(7*J+3*St);Y.setXYZ(ft,Mt,.052+(.5+.5*mt)*(Pt-.052),lt)}X.computeVertexNormals(),b.push(X);for(const[ft,J]of[[-.756,.304],[-.851,.337],[-1.024,.356],[-1.149,.378],[-1.26,.37]])for(let mt=0;mt<9;mt++){const[St,Mt]=pt(Ht,ft+S(C,-.021,.021),S(C,-.974,-.935)),lt=mt%3-1,[Pt,qt]=pt(Ht,ft+S(C,-.038,.043),-.948+lt*.047+S(C,-.013,.013)),Ft=J+S(C,-.032,.023)-.022*Math.abs(lt);G(St,0,Mt,Pt,Ft,qt,.003,.001);for(let Tt=0;Tt<3;Tt++)A0(h,Pt,Ft,qt,S(C,.46,1.37),mt*1.84+Tt*2.14,S(C,-.49,.49),S(C,.029,.048),$0(C,2))}const Q=new vn,K=new tt,Z=new tt,dt=new tt,et=new tt,ut=new tt,yt=new Ye,bt=h0(228764);for(let ft=0;ft<Y.count;ft+=3){Q.setFromAttributeAndIndices(Y,ft,ft+1,ft+2).getNormal(Z);const J=-Z.x*Ht.cx-Z.z*Ht.cz,mt=Z.x*Ht.ax+Z.z*Ht.az,St=Math.max(.09,J,-mt,.87*Z.y),Mt=Math.floor(5400*Math.sqrt(A)*Q.getArea()*St+F());for(let lt=0;lt<Mt;lt++){K.lerpVectors(Q.a,Q.b,F()).lerp(Q.c,1-Math.sqrt(F()));const Pt=K.y<.177;if(Pt&&(K.y<.074||J<.15))continue;const qt=Pt?bt:F;dt.set(0,1,0),Math.abs(Z.y)>.95&&dt.set(1,0,0),dt.cross(Z).normalize().applyAxisAngle(Z,qt()*6.28).addScaledVector(Z,S(qt,.29,.96)).normalize(),et.crossVectors(dt,Z).normalize().applyAxisAngle(dt,S(qt,-.64,.64)),yt.makeBasis(et,dt,ut.crossVectors(et,dt));const[Ft,Tt]=R0(Ht,K.x,K.z),Rt=Math.min(S(qt,.037,.059),.88*(Ft+1.356),.88*(-.818-Tt)),Et=$0(qt,2).multiplyScalar(S(qt,.65,1.31)+.48*J0.smoothstep(K.y,.21,.39));Et.r*=1.23,Et.b*=.63,h.add(yt.scale(ut.setScalar(Rt)).setPosition(K),Et)}}}{const C=h0(23582367),F=h0(21962245),X=(J,mt,St)=>{const[Mt,lt]=pt(Ht,J,mt);return new tt(Mt,St,lt)},Y=J=>{rt(J.map(([lt,Pt,qt,Ft])=>{const[Tt,Rt]=R0(E0,...pt(Ht,lt,Pt));return[Tt,Rt,qt,Ft]}),rn);const[mt,St,Mt]=J[J.length-1];return X(mt,St,Mt)},H=(J,mt,St,Mt)=>G(J.x,J.y,J.z,mt.x,mt.y,mt.z,St,Mt,rn);Y([[-1.35,.53,-.035,.072],[-1.354,.54,.18,.052],[-1.39,.49,.85,.043],[-1.36,.56,1.45,.038],[-1.45,.55,2.12,.045]]);const Q=Y([[-1.45,.55,2.12,.036],[-1.33,.56,2.36,.029],[-1.05,.47,2.66,.021]]),K=Y([[-1.45,.55,2.12,.038],[-1.59,.63,2.43,.03],[-1.82,.65,2.85,.021]]),Z=Y([[-1.45,.55,2.12,.029],[-1.41,.67,2.53,.023],[-1.53,.87,3.08,.016]]),dt=[[Q,-.862,.51,2.72],[Q,-.96,.73,2.98],[Q,-1.18,.64,3.18],[Q,-1.29,.91,2.92],[Q,-1.33,.37,3.14],[Z,-1.13,1.09,3.22],[Z,-1.39,.82,3.435],[Z,-1.63,.51,3.43],[Z,-1.71,1.1,3.16],[Z,-1.89,.81,3.448],[K,-1.66,.56,2.81],[K,-1.93,.42,3.15],[K,-2.18,.59,3.01],[K,-2.12,.88,3.31],[K,-2.02,1.09,2.94],[K,-1.99,.56,2.76],[Q,-1.21,.65,2.635],[Z,-1.66,.69,3.2],[K,-1.99,.59,3.3]],et=new tt;for(const[J,mt,St,Mt]of dt){const lt=X(mt,St,Mt);H(J,lt,S(C,.009,.015),.006);for(let Pt=0;Pt<12;Pt++){const qt=Pt*2.4+S(C,-.44,.44),Ft=S(C,.072,.213),Tt=J.clone().lerp(lt,S(C,.26,.98)),Rt=Mt+S(C,-.12,.186),Et=Math.max(Math.min(Rt,Tt.y)<2.98?.444:.22,St+Ft*Math.cos(qt)),vt=X(mt+Ft*Math.sin(qt),Et,Rt);H(Tt,vt,.004,.002);const Wt=J0.smoothstep(Rt,2.68,3.49),Ot=Math.round(42*A);for(let a0=0;a0<Ot;a0++){const n0=Math.sqrt((a0+F())/Ot);et.lerpVectors(Tt,vt,n0);const Qt=Wt*n0,i0=$0(F,F()<.39+.61*Qt?2:1).multiplyScalar(S(F,.73,1.48)+Qt*1.17);i0.r*=1.05+.51*Qt,A0(h,et.x,et.y,et.z,S(F,.38,2.65)-.29*Qt,qt+2.4*a0,F()*6.28,S(F,.05,.091),i0)}}}const ut=X(-1.64,.36,3.124),yt=X(-1.48,-.05,3.018),bt=X(-1.454,-.247,2.862);H(Z,ut,.014,.011),H(ut,yt,.011,.009),H(yt,bt,.009,.008);const ft=h0(21962248);for(const[J,mt,St,Mt]of[[-1.21,-.246,2.775,.159],[-1.336,-.291,2.563,.142],[-1.634,-.258,2.649,.148],[-1.716,-.274,2.761,.142],[-1.153,-.264,2.647,.114],[-1.544,-.234,2.777,.166]]){const lt=X(J,mt,St);H(bt,lt,.007,.004);for(let Pt=0;Pt<7;Pt++){const qt=2.4*Pt,Ft=bt.clone().lerp(lt,S(ft,.31,.98)),Tt=X(J+Mt*Math.cos(qt),mt+.038*Math.sin(qt),St+S(ft,-.107,.073));H(Ft,Tt,.003,.0015);const Rt=Math.round(34*A);for(let Et=0;Et<Rt;Et++){et.lerpVectors(Ft,Tt,Math.sqrt((Et+ft())/Rt));const vt=$0(ft,ft()<.39?2:1).multiplyScalar(S(ft,.73,1.48));A0(h,et.x,et.y,et.z,S(ft,.87,2.73),qt+Et*2.4,ft()*6.28,S(ft,.043,.079),vt)}}}}{const C=h0(21962287),F=h0(22872197),X=(bt,ft,J)=>{const[mt,St]=pt(Ht,bt,-J);return new tt(mt,ft,St)},Y=(bt,ft,J,mt)=>G(bt.x,bt.y,bt.z,ft.x,ft.y,ft.z,J,mt),H=X(1.13,.31,.34),Q=X(1.19,1.39,.27),K=X(1.04,1.67,.236),Z=X(.82,2.08,.268);Y(H,Q,.032,.022),Y(Q,K,.022,.016),Y(K,Z,.016,.011);const dt=[[Z,[[.73,2.39],[.54,2.61],[.31,2.68],[.09,2.63],[-.12,2.73],[-.39,2.67]]],[Z,[[.93,2.33],[1.19,2.46],[1.43,2.52],[1.77,2.41]]],[K,[[.81,1.92],[.69,1.86],[.65,1.61]]],[Q,[[1.41,1.63],[1.55,1.84],[1.84,1.98]]],[Z,[[.66,2.21],[.565,2.06],[.57,1.9],[.61,1.76]]],[Z,[[.76,2.33],[.62,2.51],[.37,2.58],[.06,2.58],[-.28,2.6],[-.63,2.49]]],[K,[[1.32,1.84],[1.55,2.04],[1.71,2.16],[1.96,2.07]]]];for(const[bt,ft]of dt){let J=bt;for(const[mt,[St,Mt]]of ft.entries()){const lt=X(St,Mt,S(C,.295,.359));Y(J,lt,.011-.0015*mt,.009-.0014*mt);const Pt=Mt>2.3?10:4;for(let qt=0;qt<Pt;qt++){const Ft=J.clone().lerp(lt,(qt+.5)/Pt),Tt=X(St+S(C,-.018,.098),Mt+S(C,Math.abs(St)<.46?-.01:-.075,.132),S(C,.326,.459));Y(Ft,Tt,.004,.0018);const Rt=new tt;for(let vt=0;vt<Math.round(9*A);vt++)Rt.lerpVectors(Ft,Tt,F()),A0(h,Rt.x,Rt.y,Rt.z,S(F,.42,2.41),vt*2.4,F()*6.28,S(F,.048,.103),$0(F,1));if(qt%4===0)continue;const Et=_o(F);for(let vt=0;vt<Math.round(13*A);vt++)Rt.lerpVectors(Ft,Tt,S(F,.42,1)),A0(v,Rt.x,Rt.y,Rt.z,F()*6,F()*6,F()*6,S(F,.027,.059),Et.clone().multiplyScalar(S(F,.65,1.34)))}J=lt}}const et=h0(228741),ut=h0(219641),yt=[[Z,[[.71,2.27],[.53,2.48],[.29,2.58],[.03,2.63],[-.24,2.57],[-.48,2.55],[-.67,2.61],[-.86,2.49],[-1.03,2.34]]],[Z,[[1.02,2.24],[1.29,2.27],[1.53,2.41],[1.84,2.31]]],[K,[[1.22,1.88],[1.44,2.11],[1.78,2.18]]],[K,[[.87,1.78],[1.03,2.02],[1.26,2.16],[1.53,2.12]]],[Z,[[.96,2.31],[.88,2.56],[.69,2.62],[.47,2.65],[.24,2.68],[.014,2.59],[-.18,2.67],[-.42,2.65],[-.65,2.54]]],[Z,[[.61,2.34],[.49,2.52],[.23,2.56],[.04,2.57],[-.21,2.55],[-.43,2.56]]],[Z,[[.71,2.27],[.68,2.44],[.88,2.51],[1.07,2.44]]]];for(const[bt,ft]of yt){let J=bt;for(const[mt,St]of ft){const Mt=X(mt,St,S(et,.355,.452));Y(J,Mt,J===bt?.016:.01,.007);for(let lt=0;lt<8;lt++){const Pt=J.clone().lerp(Mt,(lt+.5)/8),[qt]=R0(Ht,Pt.x,Pt.z),Ft=S(et,-.132,.205),Tt=X(qt+S(et,-.094,.094),Math.max(Math.abs(qt)<.6?2.56:0,Pt.y+Ft),S(et,.367,.592));Y(Pt,Tt,.004,.0015);const Rt=new tt;for(let Et=0;Et<Math.round(24*A);Et++)Rt.lerpVectors(Pt,Tt,ut()),A0(h,Rt.x,Rt.y,Rt.z,S(ut,.32,2.7),Et*2.4,ut()*6,S(ut,.046,.091),$0(ut).multiplyScalar(S(ut,.86,1.72)));if(et()<.17)for(let Et=0;Et<6;Et++)Rt.lerpVectors(Pt,Tt,S(ut,.7,1)),A0(v,Rt.x,Rt.y,Rt.z,ut()*6,ut()*6,ut()*6,S(ut,.026,.051),_o(ut))}J=Mt}}}{const C=h0(22872196),F=new on(1,7),X=F.getAttribute("position"),Y=J=>Math.sign(J)*Math.pow(Math.abs(J),.58);for(let J=0;J<X.count;J++){const mt=X.getX(J),St=X.getY(J),Mt=X.getZ(J),lt=.014*Math.sin(13*mt+9*Mt+8*St),Pt=Y(St),qt=.068*Math.sin(5*mt+1.7*Mt)+.044*Math.cos(8*Mt-3*mt),Ft=.86+.545*Pt+(.5+.5*Pt)*qt,Tt=J0.smoothstep(Pt,-.96,-.08),Rt=J0.smoothstep(Ft,.427,.62),Et=Rt*J0.smoothstep(mt,-.14,.75),vt=1.145+.125*Tt+Y(mt)*(.47+.111*Tt+lt-.055*Pt*Pt)+Et*(.269-.062*Pt+.026*Math.cos(8*Mt+4*St)),Wt=-.56-.04*Tt+Y(Mt)*(.291+.024*Tt+lt-.052*Pt*Pt)-Rt*(.042+.029*Math.max(0,-Mt))-.026*Et,[Ot,a0]=pt(Ht,vt,Wt);X.setXYZ(J,Ot,Ft,a0)}F.computeVertexNormals(),b.push(F);const H=new tt,Q=new tt,K=J=>{const mt=3*Math.floor(J()*X.count/3);H.fromBufferAttribute(X,mt).lerp(Q.fromBufferAttribute(X,mt+1),J()),H.lerp(Q.fromBufferAttribute(X,mt+2),1-Math.sqrt(J()))};for(let J=0;J<Math.round(4900*A);J++){if(K(C),H.y<.522)continue;const mt=J0.smoothstep(H.y,.34,1.4),St=$0(C,2).multiplyScalar(S(C,.75,1.46)+mt*.69);A0(h,H.x,H.y,H.z,S(C,.12,2.36),J*2.4,C()*6.28,S(C,.052,.082),St)}const Z=h0(22872143);for(let J=0;J<38;J++){const mt=.783+.835*(J+Z())/38,St=.303*J0.smoothstep(mt,1.4,1.61),[Mt,lt]=pt(Ht,mt,S(Z,-.909,-.849)),[Pt,qt]=pt(Ht,mt+St+S(Z,-.07,.117),S(Z,-.995,-.944)),Ft=S(Z,.524,.736),Tt=.471;G(Mt,.349,lt,Mt,Tt,lt,.006,.004),G(Mt,Tt,lt,Pt,Ft,qt,.004,.002);for(let Rt=0;Rt<Math.round(37*A);Rt++){const Et=Z(),vt=$0(Z,Z()<.44?2:0).multiplyScalar(S(Z,.82,1.51));A0(f,Mt+Et*(Pt-Mt),Tt+Et*(Ft-Tt),lt+Et*(qt-lt),S(Z,.31,2.24),Rt*2.4,Z()*6,Math.min(.82*(Tt+Et*(Ft-Tt)-.425),S(Z,.043,.079)),vt)}}const dt=h0(25402196),et=h0(21962286);for(let J=0;J<340;J++){K(et);const[mt,St]=R0(Ht,H.x,H.z);if(H.y<.76||mt>.89||St>-.51)continue;const[Mt,lt]=pt(Ht,Math.max(.592,mt-S(et,.08,.175)),St-.066),Pt=H.y+S(et,-.018,.131);G(H.x,H.y,H.z,Mt,Pt,lt,.005,.002);for(let qt=0;qt<Math.round(15*A);qt++){const Ft=et();A0(f,H.x+(Mt-H.x)*Ft,H.y+(Pt-H.y)*Ft,H.z+(lt-H.z)*Ft,S(et,.27,2.1),qt*2.4,et()*6,S(et,.045,.073),$0(et,2))}if(J%2)for(let qt=0;qt<5;qt++)A0(f,Mt,Pt,lt,et()*6,qt*2.4,et()*6,S(et,.023,.045),$0(dt,2))}const ut=h0(21962327);for(let J=0;J<192;J++){K(ut);const[mt,St]=R0(Ht,H.x,H.z);if(H.y<.55||St>-.77&&H.y<1.25)continue;const[Mt,lt]=pt(Ht,mt+S(ut,-.024,.024),Math.max(-1.023,St-(St<-.77?.044:.016))),Pt=H.y+S(ut,.012,.061);G(H.x,H.y,H.z,Mt,Pt,lt,.004,.002);const qt=3+Math.floor(ut()*4),Ft=St<-.83&&mt>.89&&Pt>.77&&Pt<1.24&&(mt>1.58||J%2===0),Tt=Math.abs(mt-.85)<.035&&Pt>1.3&&Pt<1.4&&St>-.86&&St<-.68||Math.abs(mt-1.71)<.08&&Pt>1.37&&St>-.8&&St<-.71;for(let Rt=0;Rt<qt;Rt++){const Et=S(ut,.68,1.25),vt=Ft?new j0(.49*Et,.63*Et,.99*Et):$0(dt,2).multiplyScalar(Et);Tt&&vt.setRGB(.42*Et,.56*Et,.95*Et),A0(Ft?w:f,Mt,Pt,lt,S(ut,.15,2.45),Rt*2.4+J,ut()*6.28,S(ut,.021,.044),vt)}}const yt=h0(22872146),bt=new xl,ft=new vn;bt.direction.set(Ht.cx,0,Ht.cz);for(const[J,mt]of[[1.84,.6],[1.79,.7],[1.57,.89],[1.41,1.06],[1.32,1.19],[1.24,.994],[1.15,.814],[1.04,1.117],[.96,1.02],[.891,1.093],[.803,.986],[.776,.575]]){const[St,Mt]=pt(Ht,J+S(yt,-.036,.051),-1.12);bt.origin.set(St,mt-.052,Mt);let lt=1/0;for(let Tt=0;Tt<X.count;Tt+=3)ft.setFromAttributeAndIndices(X,Tt,Tt+1,Tt+2),bt.intersectTriangle(ft.a,ft.b,ft.c,!1,Q)&&(lt=Math.min(lt,Q.distanceTo(bt.origin)));if(!Number.isFinite(lt))continue;bt.at(lt,H);const[Pt,qt]=pt(Ht,J,S(yt,-1.026,-1.011));G(H.x,H.y,H.z,Pt,mt,qt,.0038,.002);for(let Tt=0;Tt<8;Tt++){const Rt=(Tt+yt())*.096,Et=$0(yt,2).multiplyScalar(S(yt,.83,1.38));A0(f,H.x+Rt*(Pt-H.x),H.y+Rt*(mt-H.y),H.z+Rt*(qt-H.z),S(yt,.33,2.18),Tt*2.4,yt()*6,S(yt,.029,.046),Et)}const Ft=4+Math.floor(4*yt());for(let Tt=0;Tt<Ft;Tt++){const Rt=2.4*Tt,Et=.025*Math.sqrt(Tt/Ft),[vt,Wt]=pt(Ht,J+Et*Math.cos(Rt),-1.036),Ot=mt+Et*Math.sin(Rt);G(Pt,mt,qt,vt,Ot,Wt,.0016,.001);const a0=S(yt,.89,1.38);A0(w,vt,Ot,Wt,S(yt,.69,1.84),S(yt,-.43,1.44),Rt,S(yt,.016,.027),new j0(.46*a0,.61*a0,1.04*a0))}}}{const C=Ht,F=h0(21962287),X=h0(2287591),Y=new on(1,4),H=Y.getAttribute("position"),Q=mt=>Math.sign(mt)*Math.pow(Math.abs(mt),.66);for(let mt=0;mt<H.count;mt++){const St=H.getX(mt),Mt=H.getY(mt),lt=H.getZ(mt),Pt=.018*Math.sin(7*St+9*lt+5*Mt),qt=1-.24*J0.smoothstep(Mt,-.36,.91),[Ft,Tt]=pt(C,-1-.035*Mt+Q(St)*(.251+Pt)*qt,-.43+Q(lt)*(.134+Pt)*qt);H.setXYZ(mt,Ft,.815+Q(Mt)*(.462+Pt)-.044*St+.028*lt,Tt)}Y.computeVertexNormals(),b.push(Y);const K=Y.getAttribute("normal"),Z=new tt,dt=new tt,et=new tt,ut=new tt,yt=new tt,bt=new tt,ft=new Ye,J=new vn;for(let mt=0;mt<H.count;mt+=3){J.setFromAttributeAndIndices(H,mt,mt+1,mt+2),et.fromBufferAttribute(K,mt);const St=-et.x*C.cx-et.z*C.cz,Mt=.18+.82*J0.smoothstep(St,-.45,.68),lt=Math.floor(J.getArea()*Mt*2950*Math.sqrt(A)+F());for(let Pt=0;Pt<lt;Pt++){if(Z.lerpVectors(J.a,J.b,F()).lerp(J.c,1-Math.sqrt(F())),Z.y<.458)continue;ut.set(0,1,0),Math.abs(et.y)>.94&&ut.set(1,0,0),ut.cross(et).normalize().applyAxisAngle(et,F()*Math.PI);const qt=J0.smoothstep(Z.y+S(F,-.108,.108),.68,1.32),Ft=J0.smoothstep(.55*et.y+.36*St+S(X,-.42,.42),-.25,.93),Tt=$0(F,2).multiplyScalar(S(F,.58,1.12)+.72*Ft+.19*qt);Tt.r*=1.08+.34*Ft,Tt.b*=.61,Z.y>1.17&&F()<.1&&Tt.setRGB(.37,.13,.036);for(const Rt of[-1,1]){yt.copy(ut).multiplyScalar(Rt).applyAxisAngle(et,S(X,-.51,.51)).addScaledVector(et,S(F,.26,1.08)),yt.y+=S(F,-.27,.31)+.54*qt,yt.normalize(),bt.crossVectors(yt,et).normalize().applyAxisAngle(yt,S(F,-.78,.78)),ft.makeBasis(bt,yt,dt.crossVectors(bt,yt));const Et=S(F,.03,.051+.007*qt)*(.93+.18*Ft)*J0.smoothstep(Z.y,.39,.49);ft.scale(dt.set(Et*S(X,.68,1.05),Et,Et)).setPosition(Z),f.add(ft,Tt.clone().multiplyScalar(S(F,.64,1.26)))}}}}k0(-138.08,90.62,-137.92,92.25,1.44,.8);for(const C of ad)k0(...C.from,...C.to,C.height,C.depth);for(const{at:[C,F],radius:X,height:Y}of cd){const H=Math.max(2,Math.round((Y-X)/(X*.4)));for(let Q=0;Q<H;Q++)q(C,X*.8+(Y-X*1.65)*Q/(H-1),F,X*(.88+.12*Math.sin(Math.PI*(Q+.6)/H)),230,0,h,.085);E.push({x:C,z:F,r:X*.8})}for(const C of rd)C.pollard?o0(...C.at,C.height,C.crown,!0):S0(...C.at,C.height,C.crown,C.lean);const Io=h0(2680);for(const C of yd){const F=new ls(C.path.map(H=>new tt(...H)));for(let H=0;H<12;H++){const Q=F.getPoint(H/12),K=F.getPoint((H+1)/12);G(Q.x,Q.y,Q.z,K.x,K.y,K.z,.03-H*.0018,.0282-H*.0018)}const[X,Y]=C.out;for(let H=0;H<C.leaves*A;H++){const Q=Math.pow(Io(),.75),K=F.getPoint(Q),Z=Io()*Math.PI*2,dt=C.spread*Math.sqrt(Io())*(.65+.35*Math.sin(Q*23)),et=Math.cos(Z)*dt,ut=Io()*Math.min(.42,C.spread*.7),yt=K.x-Y*et+X*ut,bt=K.y+Math.sin(Z)*dt,ft=K.z+X*et+Y*ut;bt<.55||(Io()<C.pink?A0(v,yt,bt,ft,Io()*6,Io()*6,Io()*6,S(Io,.05,.08),_o(Io)):A0(h,yt,bt,ft,Io()*6,Io()*6,Io()*6,S(Io,.1,.16),$0(Io)))}}{const C=h0(220654),F=h0(220454),X=(Z,dt,et)=>(G(Z.x,Z.y,Z.z,dt.x,dt.y,dt.z,et,et*.5),dt),Y=new tt,H=(Z,dt,et=!1,ut=1)=>{X(Z,dt,.004);const yt=F()*Math.PI*2,bt=Math.ceil(5*Math.sqrt(A));for(let ft=0;ft<bt;ft++){Y.lerpVectors(Z,dt,(ft+.55)/bt);for(let J=0;J<3;J++){const mt=$0(F,2).multiplyScalar(ut*S(F,.86,1.48));mt.r*=1.18,A0(h,Y.x,Y.y,Y.z,S(F,.51,1.83),yt+2.094*J+1.04*ft,S(F,-.54,.54),S(F,.075,.138),mt)}}if(et){const ft=new j0(.85,.046,.068);for(let J=0;J<4;J++)Y.lerpVectors(Z,dt,1-.053*J),A0(w,Y.x,Y.y,Y.z,S(F,.4,1.6),yt+2.4*J,.18,S(F,.023,.035),ft.clone().multiplyScalar(S(F,.81,1.25)))}},{inset:Q,height:K=.9}=u1;for(const Z of u1.edges){const{len:dt,point:et}=gn[Z],ut=dt-(Z===2?.7:Z===8?1.06:.18);for(let yt=Z===4?.7:.25;yt<ut;yt+=S(C,.12,.28)){const[bt,ft]=et(yt,Q+S(C,-.16,.16)),J=new tt(bt,to+K-.17,ft),mt=Z===6?dt-yt:Z===7?yt:2,St=.27+.73*J0.smoothstep(mt,.17,.98),Mt=(Z===2&&yt>.52?.26:.15)*C(),lt=X(J,J.clone().add(new tt(.03,(.16+Mt)*St,.01)),.009);for(let Pt=0;Pt<6;Pt++){const qt=Pt*2.4+yt,Ft=Pt%2===0,Tt=Ft?J.clone().lerp(lt,.26+.1*Pt):lt,Rt=Tt.clone().add(new tt(.13*Math.cos(qt),(S(C,.04,.19)+(Ft?.06:0))*St,.13*Math.sin(qt)));H(Tt,Rt,!1,Ft?.66:.93)}}}for(const Z of oo.shrubs){if(Z.kind!=="oleander")continue;const[dt,et]=Z.at,ut=Z.scale,yt=new tt(dt,to-.02,et);for(let bt=0;bt<11;bt++){const ft=bt*2.4,J=ut*S(C,.06,.36),mt=X(yt,new tt(dt+J*Math.cos(ft),to+ut*S(C,.89,1.33),et+J*Math.sin(ft)),.017);W(mt.x,mt.y,mt.z,.16*ut,1.15);for(let St=0;St<12;St++){const Mt=ft+St*2.4,lt=ut*S(C,.09,.27),Pt=mt.clone().add(new tt(lt*Math.cos(Mt),ut*S(C,.05,.3),lt*Math.sin(Mt)));H(mt,Pt,C()<.14)}}}for(const Z of[2,4]){const{point:dt,len:et}=gn[Z],ut=h0(220600+Z),yt=(bt,ft,J)=>{const[mt,St]=dt(Z===2?et-bt:bt,Q+ft);return new tt(mt,to+J,St)};for(let bt=0;bt<15;bt++){const ft=bt*2.4,J=.2+.046*bt,mt=X(yt(.62,0,J-.09),yt(.5,.14*Math.sin(ft),J+.052),.008);for(let St=0;St<6;St++){const Mt=J+S(ut,.08,.23);H(mt,yt(S(ut,.43,.55),S(ut,-.21,.21),Mt))}}}}{const C=h0(22060409),F=h0(22060410),X=(vt,Wt,Ot,a0)=>{const[n0,Qt]=gn[vt].point(Wt,Ot);return new tt(n0,to+a0,Qt)},Y=(vt,Wt,Ot)=>(G(vt.x,vt.y,vt.z,Wt.x,Wt.y,Wt.z,Ot,Ot*.65),Wt),H=new j0(.75,.031,.038),Q=new j0(.51,.57,.96),K=(vt,Wt,Ot,a0,n0)=>{Y(vt,Wt,.0045);const Qt=Math.ceil(5*Math.sqrt(A)),i0=new tt,c0=$0(F,F()<.55?2:1).multiplyScalar(S(F,.79,1.46));c0.r*=1.31,c0.g*=.77;for(let y0=0;y0<Qt;y0++){i0.lerpVectors(vt,Wt,(y0+.7)/Qt);for(const T0 of[-1,1])A0(f,i0.x,i0.y,i0.z,a0+S(F,-.46,.46),Ot+T0*S(F,.31,1.22),S(F,-.55,.55),S(F,.068,.099),c0.clone().multiplyScalar(S(F,.83,1.32)));n0&&y0>=Qt-3&&A0(w,i0.x,i0.y,i0.z,S(F,.64,1.66),Ot+S(F,-1.3,1.3),y0*1.4,S(F,.025,.046),n0)}};for(const[vt,Wt,Ot]of[[0,.49,.07],[0,.65,.04],[1,1.52,.1],[2,.44,.012],[2,.66,.07],[4,.95,.083],[5,.18,.05],[5,.41,.094],[6,.89,.047],[6,1.05,-.019],[6,1.23,.055],[7,1.73,.1],[7,1.96,.041],[8,.38,.135]]){const{dx:a0,dz:n0}=gn[vt],Qt=Math.atan2(-n0,a0),i0=X(vt,Wt,.43,S(C,.27,.51)),c0=Y(i0,X(vt,Wt,.075,S(C,.213,.285)),.011),y0=S(C,-.074,.074),T0=Y(c0,X(vt,Wt+y0,-.104,.182),.008);for(const _0 of[-1,0,1]){const C0=Wt+y0+_0*S(C,.062,.126),te=.06+Ot+(_0===0?0:S(C,.015,.074));K(T0,X(vt,C0,-.15,te),Qt+_0*.75,S(C,1.43,2.46)+(.075-Ot)*4)}}const Z=oo.shrubs.find(vt=>vt.id==="np-terrace-oleander-1"),[dt,et]=Z.at,ut=h0(22061125),yt=new tt(dt,to-.02,et);for(let vt=0;vt<11;vt++){const Wt=vt*2.4,Ot=S(ut,.1,.355),a0=S(ut,1.31,1.87),n0=(y0,T0)=>new tt(dt+y0*Math.cos(Wt),to+T0,et+y0*Math.sin(Wt)),Qt=Y(yt,n0(Ot*.45,.79),.023),i0=Y(Qt,n0(Ot,a0-.3),.015),c0=Y(i0,n0(Ot*.91,a0),.009);for(let y0=0;y0<12;y0++){const T0=i0.clone().lerp(c0,y0/11),_0=Wt+y0*2.4,C0=S(ut,.1,.207),te=T0.clone().add(new tt(C0*Math.cos(_0),S(ut,.033,.208),C0*Math.sin(_0)));K(T0,te,Math.PI/2-_0,S(ut,.46,1.53),y0>5&&ut()<.26?H:void 0)}}const bt=gn[16],ft=Math.atan2(bt.dz,-bt.dx),J=(vt,Wt,Ot=.32)=>X(16,bt.len+vt,Ot,Wt);let mt=J(.37,-.02);const St=h0(22060438);for(let vt=1;vt<=11;vt++){const Wt=1.91*(vt+S(St,-.23,.16))/11,Ot=mt;mt=Y(Ot,J(.37+.063*Math.sin(vt*1.6),Wt),.026-.0014*vt);for(let a0=0;a0<5;a0++){const n0=(vt*5+a0)*2.4,Qt=S(St,.68,1),i0=Ot.clone().lerp(mt,S(St,.08,.97)),c0=.37+.215*Qt*Math.cos(n0),y0=.39+.133*Qt*Math.sin(n0),T0=Math.min(1.95,i0.y-to+S(St,.06,.26)),_0=J(c0,T0,y0);K(i0,_0,ft+n0,.81);for(const C0 of[-1,1]){const te=J(c0+C0*S(St,.036,.084),Math.min(2.04,T0+S(St,-.075,.174)),y0+S(St,-.035,.047));K(_0,te,ft+n0+C0*.83,S(St,.48,1.88),vt>3&&St()<.44?Q:void 0)}}}for(let vt=1;vt<=9;vt++){const Wt=.37-.16*vt;mt=Y(mt,J(Wt,2.025+.024*Math.sin(vt)),.011);for(let Ot=0;Ot<5;Ot++){const a0=J(Wt+S(C,-.11,.08),S(C,1.78,2.04),S(C,.285,.47));K(mt,a0,ft+S(C,-1.51,1.51),2.16,C()<.24?Q:void 0)}}const Mt=h0(22060960),lt=h0(22060961),Pt=J(.54,-.025,.59),qt=new j0(.93,.92,.92);for(const[vt,Wt,Ot,a0]of[[.31,.21,.67,.174],[.73,.31,.71,.22],[.95,.47,.56,.16],[.44,.52,.71,.215],[.88,.72,.58,.18],[.69,.91,.66,.199],[.35,.87,.67,.199],[.19,1.13,.63,.169],[.45,1.23,.64,.196],[.66,1.49,.66,.187],[.78,1.71,.59,.141],[.31,1.75,.61,.167]]){const n0=Y(Pt,J(vt,Wt,Ot),.012+.018*a0);W(n0.x,n0.y,n0.z,a0*.72,1.23);const Qt=S(Mt,-.087,.085);for(let i0=0;i0<17;i0++){const c0=i0*2.4+Wt*7,y0=S(Mt,-.6,1),T0=a0*Math.sqrt(1-y0*y0)*S(Mt,1.04,1.38),_0=J(vt+T0*Math.cos(c0)+Qt*y0,Wt+a0*y0*1.38,Ot+T0*Math.sin(c0)),C0=Wt>.36&&Mt()<(Wt>1?.64:.29);if(K(n0,_0,ft+c0,S(Mt,.48,1.54),C0?Mt()<.35?qt:Q:void 0),C0&&y0>-.35){const te=_0.clone().sub(n0).normalize(),se=lt()<.42?4:2;for(let Y0=0;Y0<se;Y0++){const ee=c0+Y0*2.4,ye=_0.clone().addScaledVector(te,S(lt,.024,.041));ye.x+=.021*Math.cos(ee),ye.z+=.021*Math.sin(ee),ye.y+=S(lt,-.012,.012),Y(_0,ye,.0018),A0(w,ye.x,ye.y,ye.z,S(lt,.62,1.63),ee,S(lt,-.55,.55),S(lt,.028,.042),lt()<.49?qt:Q)}}}}const Ft=h0(22040670);for(const{joint:vt,side:Wt,node:Ot}of N0){const a0=vt.y>3.81,n0=vt.y<2.87,Qt=Wt<0?.024:-.114,i0=Y(vt,Ot(Qt,vt.y+.063,.28),.013);if(a0||n0){const c0=Y(i0,Ot(.16,vt.y+.034,.47),.009),y0=a0?.134:.107;W(c0.x,c0.y,c0.z,y0,.92);for(let T0=0;T0<19;T0++){const _0=T0*2.4,C0=Ot(.21+.162*Math.cos(_0),vt.y+S(Ft,-.034,.144),.52+.172*Math.sin(_0));K(c0,C0,_0,S(Ft,.5,1.79))}}for(let c0=0;c0<12;c0++){const y0=S(Ft,-.052,.207),T0=a0||n0?S(Ft,.064,.42):Qt+S(Ft,-.032,.022),_0=Ot(T0,vt.y+y0,S(Ft,.35,.62));Y(i0,_0,.005);const C0=Math.ceil(8*Math.sqrt(A)),te=(a0||vt.y>3.46||n0)&&Ft()<(a0?.72:.28),se=c0*2.4;for(let Y0=0;Y0<C0;Y0++){const ee=i0.clone().lerp(_0,(Y0+.72)/C0);A0(f,ee.x,ee.y,ee.z,S(F,.48,1.91),se+2.4*Y0,S(F,-.63,.63),S(F,.058,.088),$0(F,1)),Y0%2===0&&A0(f,ee.x,ee.y,ee.z,S(F,.9,2.19),se+2.4*Y0+Math.PI,S(F,-.55,.55),S(F,.059,.087),$0(F,2)),te&&Y0>=C0-3&&A0(v,ee.x,ee.y,ee.z,F()*6,se+2.4*Y0,F()*6,S(F,.04,.059),_o(F))}}}const Tt=h0(22060755),Rt=X(0,.47,.48,-.025),Et=Y(Rt,X(0,.38,.44,.31),.024);for(const[vt,Wt,Ot,a0]of[[-.14,.47,.56,.43],[-.17,.17,.23,.68],[-.11,-.1,-.19,.32],[.06,.12,.86,.57],[.19,-.13,.13,.72],[.37,-.125,-.29,.21],[.58,.13,.53,.63],[.84,-.105,.11,.34],[1.04,-.1,-.05,.14]]){const n0=Y(Et,X(0,Math.max(.09,vt*.82),.22,Math.max(.3,Ot*.83)),.014),Qt=Y(n0,X(0,vt,Wt,.27+Math.max(0,Ot*.66)),.009),i0=Y(Qt,X(0,vt,Wt,Ot),.007);for(let c0=0;c0<12;c0++){const y0=c0<4?n0.clone().lerp(Qt,(c0+1)/4):Qt.clone().lerp(i0,(c0-3)/8),T0=c0*2.4+vt*3,_0=S(Tt,.086,.164),C0=y0.clone().add(new tt(_0*Math.cos(T0),S(Tt,-.095,.17),_0*Math.sin(T0)));if(C0.y<to+.17&&(Wt<0?C0.x=Math.max(C0.x,X(0,vt,-.085,0).x):C0.z=Math.max(C0.z,X(0,-.09,Wt,0).z)),K(y0,C0,T0,S(Tt,.46,2.43)),Tt()<a0){const te=_o(Tt);for(let se=0;se<5;se++){const Y0=y0.clone().lerp(C0,.6+.1*se);A0(v,Y0.x,Y0.y,Y0.z,Tt()*6,se*2.4,Tt()*6,S(Tt,.038,.064),te)}}}}}const n1=new _1(1,1,2,6),hr=n1.getAttribute("position");for(let C=0;C<hr.count;C++){const F=Math.floor(C/3)/6,X=hr.getX(C)*(.54+.65*Math.sin(Math.PI*F))*(1-.98*F**5);hr.setXYZ(C,X,F,-.19*F*F+.018*Math.abs(X))}n1.computeVertexNormals();const Cc=new bo(n1,t.fronds);{const C=T2.find(dt=>dt.id==="o13"),F=ae([C.x,C.z],[At.ax,At.az]),X=h0(31692205),Y=h0(3170);E.push({x:C.x,z:C.z,r:.3});const H=(dt,et)=>{const ut=dt instanceof tt,yt=!ut&&et<.6,bt=ut?34:yt?44:198,ft=ut?.12*et:.39*et/dt.getLength(),J=X()*2*Math.PI;for(let mt=0;mt<bt;mt++){const St=mt/bt,Mt=(ut?1.83:yt?1.18:2.85)*St+S(X,-.07,.1),lt=et*S(X,.82,1.1)*(.79+.21*Math.sin(St*Math.PI)),Pt=new Ye().makeRotationFromEuler(new Yr(-Mt,J+2.4*mt+X()*.15,S(X,-.19,.19),"YXZ"));Pt.scale(new tt(lt*(ut?.34:.091),lt,lt));const qt=ut?dt.clone().setY(dt.y-St*ft):dt.getPointAt(1-St*ft);Pt.setPosition(qt);const Ft=ut?new j0(.17,.3,.243):new j0(.111,.195,.047);Ft.multiplyScalar(S(X,.72,1.23)*(1.08-.55*St)),Cc.add(Pt,Ft)}},Q=(dt,et)=>{const ut=rt(dt.map(([yt,bt,ft,J])=>{const[mt,St]=R0(E0,...pt(F,yt,bt));return[mt,St,ft,J]}),y);H(ut,et)};Q([[0,0,-.1,.18],[0,.1,.55,.18],[.05,.01,1.52,.15],[.14,-.51,2.68,.12],[.16,-.74,3.65,.084]],1.07),Q([[0,.05,.2,.17],[.04,.04,1.4,.145],[.21,-.18,2.35,.11],[.49,-.15,4.21,.072]],1.09),Q([[.02,.2,-.12,.25],[-.1,.3,.82,.15],[-.38,.24,2.04,.115],[-.63,.05,3.13,.097],[-.74,.02,4.48,.07]],1.26),Q([[.08,.32,-.13,.28],[.18,.55,.72,.17],[.36,1.01,2.05,.115],[.51,1.35,3.24,.09],[.55,1.41,4.38,.078]],1.16),Q([[.01,.4,.09,.21],[-.09,.72,.92,.14],[-.26,1.2,2.02,.104],[-.42,1.58,3.57,.086]],1.19),Q([[-.27,.33,.05,.18],[-.45,.45,.91,.135],[-.48,.62,1.55,.1]],.44);for(const[dt,et,ut,yt]of[[-.91,.89,.4,.56],[-.12,1.8,.33,.48]]){const[bt,ft]=pt(F,dt,et);G(bt,0,ft,bt,ut,ft,.086,.06),H(new tt(bt,ut,ft),yt)}const[K,Z]=ic;for(const[dt,et,ut]of[[-.36,.15,.26],[.07,.28,.37],[.55,.33,.39],[.82,.77,.34],[.65,1.22,.37],[.32,1.59,.32],[-.13,1.56,.36],[-.53,1.44,.39],[-.82,1.21,.32],[-.91,.8,.27],[-.7,.56,.27],[.08,.9,.42]]){const[yt,bt]=pt(F,dt,et),ft=ut*.82;W(yt,ft,bt,ut,.95),x.push(new ia(1,12,6).scale(ut,.048,ut).translate(yt,0,bt));for(let J=0;J<4300*ut*ut*(.6+.4*A);J++){const mt=S(Y,-.82,1),St=Y()*2*Math.PI,Mt=ut*Math.sqrt(1-mt*mt),lt=yt+Mt*Math.sin(St),Pt=bt+Mt*Math.cos(St),qt=ft+.94*ut*mt;if(Math.hypot(lt-C.x-K,Pt-C.z-Z)<.36)continue;const Ft=Math.acos(mt);if(A0(f,lt,qt,Pt,Ft+S(Y,-.64,.64),St,Y()*6,S(Y,.053,.098),$0(Y,1)),mt<-.22||Y()>.116)continue;const Tt=new tt(lt,qt,Pt);Tt.y+=.046,Tt.x+=.045*Math.sin(St),Tt.z+=.045*Math.cos(St),G(yt+.87*(lt-yt),ft+.87*(qt-ft),bt+.87*(Pt-bt),Tt.x,Tt.y,Tt.z,.0028,.0016);for(let Rt=0;Rt<7;Rt++){const Et=Rt?.017:0,vt=new j0(.9,S(Y,.19,.45),S(Y,.61,.85));A0(w,Tt.x+Et*Math.cos(Rt),Tt.y+(Rt?0:.007),Tt.z+Et*Math.sin(Rt),Ft*.61,St,Y()*.47,.014,vt)}}}}const Lc=new bo(n1,t.fronds);{const C=h0(22040816),F=(H,Q,K,Z,dt)=>{const et=gn[10],ut=rt([0,.43,1].map(yt=>{const[bt,ft]=et.point(H+dt*yt*yt,Q+.065*yt),[J,mt]=R0(E0,bt,ft);return[J,mt,to-.04+(K+.04)*yt,.049-.022*yt]}),y);for(let yt=0;yt<102;yt++){const bt=yt/102,ft=Z*S(C,.74,1.05)*(.77+.23*Math.sin(bt*Math.PI)),J=new Ye().makeRotationFromEuler(new Yr(-bt*2.68+S(C,-.13,.09),2.4*yt+C()*.19,S(C,-.18,.18),"YXZ"));J.scale(new tt(ft*.082,ft,ft)),J.setPosition(ut.getPointAt(1-.18*bt/K));const mt=new j0(.27,.32,.085).multiplyScalar(S(C,.71,1.26)*(1-.48*bt));Lc.add(J,mt)}};F(3.48,1.66,1.86,.46,.08),F(3.48,1.96,1.27,.51,-.05),F(-.11,1.81,2.2,.51,-.1);const X=h0(22060625),Y=h0(22040813);for(const H of[-1,1]){const Q=N0.filter(J=>J.side===H).pop();if(!Q)continue;const{joint:K,node:Z}=Q,dt=H<0,et=(J,mt,St)=>(G(J.x,J.y,J.z,mt.x,mt.y,mt.z,St,St*.66),mt),ut=et(K,Z(-.08,4.03,.54),.021),yt=new tt,bt=(J,mt,St)=>{let Mt=J;for(const[lt,Pt,qt]of mt){const Ft=et(Mt,Z(lt,Pt,qt),St);St*=.76;const Tt=8+Math.floor(X()*5);for(let Rt=0;Rt<Tt;Rt++){const Et=Mt.clone().lerp(Ft,(Rt+X())/Tt),vt=(Rt%2?1:-1)*S(X,.11,.26),Wt=X()<.35,Ot=Pt+S(X,-.17,.17),a0=S(X,.61,.96),n0=et(Et,Z(lt+vt*.42,Math.max(3.92,Ot),a0),.005),Qt=et(n0,Z(J0.clamp(lt+vt,dt?-1.1:-.74,.65),Math.max(3.85,Ot+(Wt?-.2:.13)),a0+S(X,-.13,.14)),.003),i0=X()<(dt?.73:.49),c0=Math.ceil(9*Math.sqrt(A));for(let y0=0;y0<c0;y0++){const T0=(y0+.83)/c0;T0<.5?yt.lerpVectors(Et,n0,T0*2):yt.lerpVectors(n0,Qt,T0*2-1);const _0=2.4*y0+Rt;for(const C0 of[_0,_0+Math.PI])A0(h,yt.x,yt.y,yt.z,S(Y,.72,2.36),C0,S(Y,-.61,.61),S(Y,.082,.138),$0(Y,y0<c0/2?1:0));i0&&y0>=c0-3&&A0(v,yt.x,yt.y,yt.z,Y()*6,_0,Y()*6,S(Y,.054,.083),_o(Y))}}Mt=Ft}return Mt},ft=bt(ut,[[-.14,4.17,.66],[-.21,4.29,.74]],.016);if(dt){const J=bt(ft,[[-.45,4.32,.72],[-.71,4.23,.82]],.012);bt(J,[[-.92,4.12,.91],[-.97,3.98,.98]],.007),bt(J,[[-.83,4.41,.76],[-.93,4.49,.85]],.006),bt(ft,[[-.31,4.52,.73],[-.43,4.61,.85]],.01),bt(ut,[[.16,4.08,.75],[.34,4.16,.88],[.53,4.04,.98]],.011)}else bt(ft,[[-.39,4.49,.68],[-.49,4.71,.78]],.011),bt(ft,[[-.42,4.22,.82],[-.57,4.04,.92]],.009),bt(ft,[[-.08,4.54,.77],[.03,4.79,.68]],.009),bt(ut,[[.13,4.03,.67],[.28,4.16,.84],[.41,4.31,.94]],.011)}}const B2=[h.build("leaves"),f.build("hedge-leaves"),p.build("big-leaves"),v.build("bougainvillea"),w.build("flowers"),l.build("fan-palms"),c.build("feather-palms"),i.build("feathery-trees"),d.build("blades"),u.build("lawn-tufts"),g.build("fallen-petals"),M.build("dry-leaves"),z.build("herbs"),_t.build("elena-straps"),Cc.build("north-garden-yucca"),Lc.build("north-terrace-yuccas")];if(m.vertexCount){const C=new H0(m.build(),t.ironBlack);C.castShadow=!0,C.receiveShadow=!0,a.add(C)}for(const C of B2)C&&a.add(C);const us=(C,F,X)=>{if(!C.length)return;const Y=Ln(C),H=new H0(Y,F);H.castShadow=!0,H.receiveShadow=!0,H.name=X,a.add(H)};return us(y,t.bark,"trunks"),P.length&&us(P,L1(new j0(.064,.055,.046),"elena-east-bark"),"elena-east-wood"),rn.push(...kt),us(rn,L1(new j0(.31,.245,.18),"cervantes-trained-bark"),"cervantes-trained-wood"),us(I,t.palmBark,"palm-trunks"),us(T,t.foliageCore,"hedge-cores"),us(b,t.foliageCore,"foliage-cores"),us(x,t.soilMound,"soil-mounds"),{group:a,obstacles:E,emitters:_}}function Ln(t){const o=[],e=[],n=[],s=[];for(const r of t){const h=(r.index,r),f=o.length/3,p=h.getAttribute("position"),v=h.getAttribute("normal"),w=h.getAttribute("uv");for(let l=0;l<p.count;l++)o.push(p.getX(l),p.getY(l),p.getZ(l)),v?e.push(v.getX(l),v.getY(l),v.getZ(l)):e.push(0,1,0),w?n.push(w.getX(l),w.getY(l)):n.push(0,0);if(h.index)for(let l=0;l<h.index.count;l++)s.push(h.index.getX(l)+f);else for(let l=0;l<p.count;l++)s.push(f+l);r.dispose()}const a=new Ro;return a.setAttribute("position",new Se(o,3)),a.setAttribute("normal",new Se(e,3)),a.setAttribute("uv",new Se(n,2)),a.setIndex(o.length/3>65535?new Vi(s,1):new Ui(s,1)),a.computeBoundingSphere(),a}let Le=[],Js=[];function Jo(t,o,e,n,s=28){const a=new Z1(t.map(([r,h])=>new Me(r,h)),s);return a.translate(o,e,n),a}function lc(t,o,e=0){for(const n of Ko)if(cs(n,t,o).d<=n.hw+e)return!0;for(const n of Mo)if(Go(n,t,o,e))return!0;return t>ne.x0-e&&t<ne.x1+e&&o>ne.z0-e&&o<ne.z1+e}function Bd(){const t=[];for(const e of Ko)for(const n of d5(e,e.front))t.push([yo(n)]);t.push([yo(ze(E0,-2.6,No+.01,-B0-.3,B0+.3))]);for(const{side:e,bays:n}of wa)for(const s of n)t.push([yo(ze(E0,s-Ws/2-.04,s+Ws/2+.04,e*(B0+.25),e*(B0+Za+.12)))]);t.push([yo(ze(E0,Te.a0,Te.a1,-Te.hw,Te.hw))]),t.push([yo(ze(E0,Qe.a0-.01,Qe.a1+.3,-1.7-.32,Qe.hw+.32))]),t.push([yo(ze(Ve,-1,Do+1.05,-xe-.3,xe+.3))]),t.push([yo([[ne.x0,ne.z0],[ne.x1,ne.z0],[ne.x1,ne.z1],[ne.x0,ne.z1]])]);for(const e of B1)t.push([yo(e)]);t.push([yo(Tc)]),t.push([yo(ze(e1,-.4,4.55,-.6,.6))]),t.push([yo(ze(Ge,-1.2,qo+1.3,-1.65,1.65))]);const o=[];for(let e=0;e<20;e++)o.push([-145.08+Math.cos(e/20*Math.PI*2)*3.2,52.69+Math.sin(e/20*Math.PI*2)*3.2]);return t.push([yo(o)]),t}function yo(t){const o=t.map(s=>[s[0],s[1]]),e=o[0],n=o[o.length-1];return(e[0]!==n[0]||e[1]!==n[1])&&o.push([e[0],e[1]]),o}function Ii(t,o,e){for(const n of t){if(!We(o,e,n[0]))continue;let s=!1;for(let a=1;a<n.length;a++)We(o,e,n[a])&&(s=!0);if(!s)return!0}return!1}function ho(t){return(o,e,n,s,a,r,h)=>{const f=(e+n)/2,p=(s+a)/2,v=t.p[0]+t.d[0]*f+t.n[0]*p,w=t.p[1]+t.d[1]*f+t.n[1]*p;o.obox(v,w,t.d[0],t.d[1],Math.abs(n-e),Math.abs(a-s),r,h)}}function Od(t){const o=oo.roofFixtures.find(l=>l.id==="np-nw-roof-water-tanks"),[e,n]=o.at,s=o.turn*Math.PI/180,a=Math.cos(s),r=Math.sin(s),h=o.height+.963-.82;t.painted.obox(e,n,a,-r,1.98,.96,6.19,h+.14);const f=[[.41,.14],[.43,.16],[.43,.432],[.442,.432],[.442,.468],[.43,.468],[.43,.832],[.442,.832],[.442,.868],[.43,.868],[.43,1.12],[.36,1.19],[.18,1.24],[.16,1.24],[.15,1.29]],p=(l,c)=>new tt(e+a*l+r*c,h+.3,n-r*l+a*c),v=18;for(const l of[-.48,.48]){const c=p(l,0),d=Jo(f,c.x,h,c.z,v),{position:i,normal:u,uv:b}=d.attributes,x=t.painted.vertexCount;for(let M=0;M<i.count;M++)t.painted.vertex([i.getX(M),i.getY(M),i.getZ(M)],[u.getX(M),u.getY(M),u.getZ(M)],b.getX(M),b.getY(M));const g=d.index;for(let M=0;M<g.count;M+=3)t.painted.tri(x+g.getX(M),x+g.getX(M+1),x+g.getX(M+2));d.dispose();for(const[M,z,k]of[[.41,.14,!1],[.15,1.29,!0]]){const m=Array.from({length:v},(y,P)=>{const I=2*Math.PI*P/v;return[c.x+M*Math.sin(I),c.z+M*Math.cos(I)]});t.painted.horizontal(m,h+z,k)}}const w=[p(-.48,.41),p(-.48,.5),p(.48,.5),p(.48,.41)];for(const l of w.slice(1,3))Le.push(new ia(.025,8,6).translate(l.x,l.y,l.z));for(let l=1;l<w.length;l++)Le.push(new hs(new $i(w[l-1],w[l]),1,.022,8,!1))}function Hd(t,o,e,n,s,a){const r=(c,d)=>[o.p[0]+o.d[0]*c+o.n[0]*d,o.p[1]+o.d[1]*c+o.n[1]*d],h=r(e,.02),f=r(n,.02),p=r(n,a),v=r(e,a),w=s-a*.38;t.awning.quad([h[0],s,h[1]],[v[0],w,v[1]],[p[0],w,p[1]],[f[0],s,f[1]]),t.awning.quad([v[0],w,v[1]],[v[0],w-.2,v[1]],[p[0],w-.2,p[1]],[p[0],w,p[1]]);const l=ho(o);for(const c of[e+.05,n-.05])l(t.ironB,c-.01,c+.01,0,a,w-.02,w)}function Yd(t,o,e,n,s){const a=ho(o),r=s/2;Vo(t,a,e,.85,n+.1,n+2.15),a(t.timberDark,e-r,e+r,0,.95,n-.12,n);for(const d of[e-r+.1,e,e+r-.1])a(t.timberDark,d-.05,d+.05,0,.85,n-.3,n-.12);a(t.timber,e-r,e+r,.88,.95,n+.95,n+1);for(let d=e-r+.04;d<=e+r-.03;d+=.12)a(t.ironB,d-.009,d+.009,.9,.92,n,n+.95);for(const d of[-1,1]){a(t.timber,e+d*r-.035,e+d*r+.035,0,.95,n+.95,n+1);for(let i=.08;i<.9;i+=.12)a(t.ironB,e+d*r-.009,e+d*r+.009,i-.009,i+.009,n,n+.95)}if(lr(o))return;const h=(d,i)=>[o.p[0]+o.d[0]*d+o.n[0]*i,o.p[1]+o.d[1]*d+o.n[1]*i],f=n+2.55,p=h(e-r-.15,0),v=h(e+r+.15,0),w=h(e+r+.15,1.15),l=h(e-r-.15,1.15),c=Math.hypot(1.15,.42);t.roof.quadUV([l[0],f-.42,l[1]],[w[0],f-.42,w[1]],[v[0],f,v[1]],[p[0],f,p[1]],[0,0],[s+.3,0],[s+.3,c],[0,c]),t.soffit.quad([p[0],f-.05,p[1]],[v[0],f-.05,v[1]],[w[0],f-.46,w[1]],[l[0],f-.46,l[1]]),a(t.terra,e-r-.15,e+r+.15,1.08,1.15,f-.5,f-.42);for(const d of[-1,1])a(t.timberDark,e+d*(r+.05)-.05,e+d*(r+.05)+.05,0,1.05,f-.5,f-.42),a(t.timberDark,e+d*(r+.05)-.04,e+d*(r+.05)+.04,0,.08,f-1.1,f-.42)}function Xd(){const t=document.createElement("canvas");t.width=t.height=128;const o=t.getContext("2d");o.fillStyle="#eee0c3",o.fillRect(0,0,128,128),o.fillStyle=o.strokeStyle="#142354",o.lineJoin=o.lineCap="round",o.fill(new Path2D("M37 91 Q30 78 43 69 L53 63 Q46 48 58 42 L55 31 L67 33 L74 26 L83 31 L96 31 L95 40 L83 44 L84 54 L74 56 Q65 66 67 76 L57 89 L51 99 L59 100 L61 106 L39 106 L44 88 Z")),o.lineWidth=7,o.stroke(new Path2D("M40 78 C4 67 52 47 30 31 C16 22 11 46 25 43 M68 51 Q81 61 92 53 L104 48 M64 57 Q73 77 87 70 L100 65 M58 79 L72 91 L86 89")),o.lineWidth=4,o.stroke(new Path2D("M98 51 L102 43 M98 66 L103 70 M81 89 L86 84 M23 39 L28 48")),o.fillStyle="#ecdfbd",o.fillRect(77,34,4,3),o.translate(64,64);for(let n=0;n<4;n++)o.rotate(Math.PI/2),o.stroke(new Path2D("M-54 -42 Q-57 -56 -42 -54 M-47 -47 L-44 -44"));const e=new Qa(t);return e.colorSpace=Mc,e.anisotropy=4,q0({key:"elena-lion",physical:!0,params:{map:e},surface:`PS pilotSurface(vec3 wp,vec2 uv,vec3 wn) {
      PS s=newPS(); s.rough=.38; s.clear=.46; s.ccRough=.19;
      s.height=.00025*vnoise(wp*130.); return s;
    }`})}function Fr(t,o,e,n,s=t.pane){const a=n-.51,[r,h]=pt(o,e,0);for(const f of[-.077,.077])for(const p of[-.077,.077])Z0(t.ironB,o,e+f-.006,e+f+.006,p-.006,p+.006,a,a+.245);if(o===E0){Le.push(Jo([[0,0],[.017,0],[.019,.007],[.017,.012],[.021,.032],[.021,.043]],r,a+.202,h));for(const[w,l]of[[.252,.132],[.28,.084],[.345,.019]])Le.push(new ts(l,.004,6,24).rotateX(Math.PI/2).translate(r,a+w,h));const f=ze(o,e-.074,e+.074,-.074,.074);for(let w=0;w<f.length;w++){const[l,c]=f[w],[d,i]=f[(w+1)%f.length];s.quad([l,a,c],[d,a,i],[d,a+.244,i],[l,a+.244,c])}t.ironB.horizontal(ze(o,e-.083,e+.083,-.083,.083),a+.244,!1);let p=ze(o,e-.09,e+.09,-.09,.09),v=a-.012;for(const[w,l]of[[.082,.018],[.074,.018],[.069,.026],[.032,.041],[.023,.041]]){const c=ze(o,e-w,e+w,-w,w);for(let d=0;d<4;++d){const i=(d+1)%4;t.ironB.quad([p[d][0],v,p[d][1]],[p[i][0],v,p[i][1]],[c[i][0],a-l,c[i][1]],[c[d][0],a-l,c[d][1]])}p=c,v=a-l}t.ironB.horizontal(p,v,!1)}else Z0(t.pane,o,e-.074,e+.074,-.074,.074,a,a+.245);Z0(t.ironB,o,e-.09,e+.09,-.09,.09,a-.012,a+.01),Le.push(Jo([[0,0],[.134,0],[.13,.014],[.07,.041],[.02,.095],[.011,.106],[.011,.23],[.054,.245],[.06,.265]],r,a+.245,h)),o===E0?Le.push(Jo([[0,0],[.009,.004],[.013,.011],[.009,.019],[.022,.026],[.022,.031]],r,a-.07,h)):Le.push(Jo([[0,0],[.015,.012],[.013,.032],[.083,.06],[.09,.068]],r,a-.07,h))}function _i(t,o,e,n,s,a,r,h){const f=[o.d[0]*Math.cos(r)*h+o.n[0]*Math.sin(r),o.d[1]*Math.cos(r)*h+o.n[1]*Math.sin(r)],p=o.p[0]+o.d[0]*e+o.n[0]*.03,v=o.p[1]+o.d[1]*e+o.n[1]*.03,w=p+f[0]*(n/2),l=v+f[1]*(n/2),c=[f[0]*h,f[1]*h];t.timber.obox(w,l,c[0],c[1],n,.035,s,s+.06),t.timber.obox(w,l,c[0],c[1],n,.035,a-.06,a);for(const d of[-1,1])t.timber.obox(w+f[0]*d*(n/2-.025),l+f[1]*d*(n/2-.025),c[0],c[1],.05,.035,s,a);for(let d=s+.08;d<a-.08;d+=.055)t.timber.obox(w,l,c[0],c[1],n-.08,.026,d,d+.035)}function eo(t,o,e,n,s,a,r,h=t.timber){o(h,e,e+.05,r,r+.035,s,a),o(h,n-.05,n,r,r+.035,s,a),o(h,e,n,r,r+.035,s,s+.06),o(h,e,n,r,r+.035,a-.06,a);for(let p=s+.08;p<a-.08;p+=.055)o(h,e+.04,n-.04,r+.005,r+.035-.004,p,p+.035)}function O1(t,o,e,n,s,a,r,h=!1){const f=n/2+.06,p=.016,v=h?-.005:.01;for(let w=e-f+.05;w<=e+f-.04;w+=.105)o(t.ironG,w-p/2,w+p/2,r-p,r,s-.02,a+.02);for(const w of[s+.05,(s+a)/2,a-.05])o(t.ironG,e-f,e+f,r-p*1.4,r+.004,w-.012,w+.012),o(t.ironG,e-f-.01,e-f+.01,v,r,w-.01,w+.01),o(t.ironG,e+f-.01,e+f+.01,v,r,w-.01,w+.01);if(h)for(const w of[e-f,e+f])o(t.ironG,w-.008,w+.008,r-p,r,s-.02,a+.02);else for(let w=s+.2;w<a-.1;w+=.3)o(t.ironG,e-f-.008,e-f+.008,.02,r,w-.008,w+.008),o(t.ironG,e+f-.008,e+f+.008,.02,r,w-.008,w+.008);o(t.painted,e-f-.08,e+f+.08,0,r+.07,a+.03,a+.1),o(t.painted,e-f-.04,e+f+.04,0,r+.04,a+.1,a+.15),o(t.terra,e-f-.05,e+f+.05,0,r+.05,s-.1,s-.03)}function Vo(t,o,e,n,s,a){const r=n/2,h=.17;o(t.glass,e-r,e+r,-.02,.006,s,a),o(t.painted,e-r-.12,e-r,0,h,s-.02,a+.12),o(t.painted,e+r,e+r+.12,0,h,s-.02,a+.12),o(t.painted,e-r-.12,e+r+.12,0,h,a,a+.12),o(t.painted,e-r-.17,e+r+.17,0,h-.03,a+.12,a+.17),o(t.timberDark,e-.02,e+.02,0,.02,s,a),o(t.timberDark,e-r,e+r,0,.02,s+(a-s)*.62,s+(a-s)*.62+.04),o(t.terra,e-r-.14,e+r+.14,0,h+.07,s-.06,s),o(t.painted,e-r-.1,e+r+.1,0,h-.02,s-.11,s-.06)}function Zd(t,o,e,n,s){const a=n/2,r=2.12,h=s()<.7?t.timber:t.timberDark;o(h,e-a,e+a,-.04,0,0,r);const f=n>1.15?2:1,p=n/f;for(let v=0;v<f;v++){const w=e-a+v*p;for(let l=0;l<3;l++){const c=.18+l*.64;o(h,w+.09,w+p-.09,0,.022,c,c+.52)}o(t.ironB,w+p*(v===0?.85:.15)-.015,w+p*(v===0?.85:.15)+.015,0,.06,1,1.06)}o(t.timberDark,e-a-.09,e-a,-.04,.1,0,r+.09),o(t.timberDark,e+a,e+a+.09,-.04,.1,0,r+.09),o(t.timberDark,e-a-.09,e+a+.09,-.04,.1,r,r+.09),o(t.painted,e-a-.24,e-a-.09,0,.2,0,r+.24),o(t.painted,e+a+.09,e+a+.24,0,.2,0,r+.24),o(t.painted,e-a-.24,e+a+.24,0,.2,r+.09,r+.24),o(t.terra,e-a-.05,e+a+.05,0,.34,0,.11),o(t.ceramic,e+a+.32,e+a+.54,0,.015,1.55,1.72),o(t.coir,e-a+.08,e+a-.08,.36,.86,0,.018),o(t.timberDark,e-a+.06,e+a-.06,.34,.36,0,.02),o(t.painted,e-a-.4,e-a-.32,0,.025,1.18,1.28),o(t.painted,e-a-.385,e-a-.335,0,.012,1.28,2.2),s()<.55&&(o(t.ironG,e+a+.3,e+a+.58,0,.1,1,1.32),o(t.ironB,e+a+.34,e+a+.54,.1,.106,1.24,1.26))}function E2(t,o,e,n){o(t.painted,e-.13,e+.13,0,.03,n-.08,n+.08);for(let s=-2;s<=2;s++)o(t.ironB,e-.1,e+.1,0,.035,n+s*.028-.006,n+s*.028+.006)}function hc(t,o,e,n){o(t.painted,e-.045,e+.045,.04,.13,.12,n-.15);for(let s=.6;s<n-.3;s+=1.2)o(t.ironB,e-.06,e+.06,0,.05,s,s+.03);o(t.painted,e-.05,e+.12,.04,.16,0,.14),o(t.painted,e-.11,e+.11,0,.2,n-.22,n-.12),o(t.painted,e+.16,e+.42,0,.09,.55,.88)}function q2(t,o){if(Math.hypot(t[0]+158.36,t[1]-52.25)<.001&&Math.hypot(o[0]+161.82,o[1]-54.33)<.001)return"loggia";if(Math.hypot(t[0]+154.24,t[1]-50.96)<.001&&Math.hypot(o[0]+157.84,o[1]-53.13)<.001)return"casements"}function Kd(t,o,e){const n=ho(o),s=(c,d,i=0)=>[o.p[0]+c*o.d[0]+i*o.n[0],d,o.p[1]+c*o.d[1]+i*o.n[1]],a=e?3.01:3.45,r=e?5.035:4.62,h=.1,f=-.17,p=e?.84:.76,v=e?.11:.98,w=v+p+(e?.3:.18),l=(c,d,i,u=i,b=o.H)=>{t.stucco.quadUV(s(d,u),s(c,i),s(c,b),s(d,b),[o.len-d,u],[o.len-c,i],[o.len-c,b],[o.len-d,b])};l(0,o.len,-.02,-.02,a),l(0,v,a),l(v+p,w,a),l(w+p,o.len,a);for(const c of[v,w]){const d=c+p;t.stucco.quad(s(c,a,f),s(c,a),s(c,r),s(c,r,f)),t.stucco.quad(s(d,a),s(d,a,f),s(d,r,f),s(d,r)),n(t.painted,c,d,f,.018,a-.036,a),t.painted.quad(s(c,a-.036),s(c,a-.036,.018),s(d,a-.036,.018),s(d,a-.036));const i=g=>r+4*h*g*(1-g);for(let g=0;g<12;g++){const M=c+p*g/12,z=c+p*(g+1)/12,k=i(g/12),m=i((g+1)/12);l(M,z,k,m),t.stucco.quad(s(M,k,f),s(M,k),s(z,m),s(z,m,f)),t.timberDark.quad(s(z,r-.04,f),s(M,r-.04,f),s(M,k,f),s(z,m,f))}t.glass.quad(s(d,a,f),s(c,a,f),s(c,r-.04,f),s(d,r-.04,f)),n(t.timberDark,c,d,f,-.08,r-.055,r-.024),t.timberDark.quad(s(c,r-.055,f),s(c,r-.055,-.08),s(d,r-.055,-.08),s(d,r-.055,f));for(const g of[c,d-.032])n(t.timberDark,g,g+.032,f,-.08,a,r-.055);const u=e?.385:.345,b=a+.014,x=r-.059;for(const g of[!1,!0]){const M=!e&&g&&c===v?80*Math.PI/180:0,z=Math.cos(M),k=Math.sin(M),m=g?d-.033-u*z:c+.033,y=-.073+u*k,P=(q,j,L)=>s(m+q*z+L*k,j,y-q*k+L*z),[I,,T]=P(0,0,0),E=ho({p:[I,T],d:[o.d[0]*z-o.n[0]*k,o.d[1]*z-o.n[1]*k],n:[o.n[0]*z+o.d[0]*k,o.n[1]*z+o.d[1]*k]}),_=g?d-.033:c+.033;for(const q of[b+.12,x-.17])n(t.ironB,_-.011,_+.011,-.092,-.052,q,q+.05);const A=.036,G=(q,j,L,R)=>{E(t.timber,q,j,-.019,.019,L,R),t.timber.quad(P(q,L,-.019),P(q,L,.019),P(j,L,.019),P(j,L,-.019))};G(0,A,b,x),G(u-A,u,b,x);const D=(b+x)/2,W=e?21:11;for(const[q,j]of[[b,b+.05],[D-.03,D+.03],[x-.05,x]])G(A,u-A,q,j);for(const q of[b+.05,D+.03])for(let j=0;j<W;j++){const L=q+.003+j*(e?.0425:.041),R=A,V=u-A;t.timber.quad(P(V,L,.015),P(R,L,.015),P(R,L+.032,-.014),P(V,L+.032,-.014)),t.timberDark.quad(P(R,L,.015),P(V,L,.015),P(V,L+.026,-.014),P(R,L+.026,-.014)),t.timberDark.quad(P(R,L+.026,-.014),P(V,L+.026,-.014),P(V,L+.032,-.014),P(R,L+.032,-.014))}}}}function Jd(t,o){const e=ho(o),n=(x,g,M)=>[o.p[0]+x*o.d[0]+M*o.n[0],g,o.p[1]+x*o.d[1]+M*o.n[1]],s=(x,g,M,z,k,m,y)=>{e(x,g,M,z,k,m,y),x.quad(n(g,m,z),n(g,m,k),n(M,m,k),n(M,m,z))},a=2.96,r=5.16,h=o.len-.095,f=x=>o.len-.126*x,p=(x,g,M)=>{const z=A=>[n(0,A,0),n(o.len,A,0),n(f(.945),A,.945),n(0,A,.945)],[k,m,y,P]=z(g),[I,T,E,_]=z(M);x.quad(k,P,y,m),x.quad(I,T,E,_),x.quad(y,P,_,E),x.quad(P,k,I,_),x.quad(m,y,E,T)};p(t.painted,a-.17,a-.025),p(t.terra,a-.025,a),s(t.timberDark,0,h,.77,.895,r,r+.105),s(t.painted,0,h,.79,.946,r+.105,r+.21),s(t.painted,0,h,.93,.967,r+.116,r+.139);const v=[.19,1.31,2.52,h-.19];for(const x of v){s(t.timber,x-.05,x+.05,.78,.88,a,r-.068);for(const[g,M]of[[-.068,.079],[-.043,.114],[-.018,.15]])s(t.timberDark,x-M,x+M,.763,.895,r+g,r+Math.min(0,g+.025))}const w=(x,g)=>{s(t.timber,x,g,.803,.863,a+.845,a+.89),s(t.timber,x,g,.807,.859,a+.055,a+.09);const M=Math.ceil((g-x)/.115);for(let z=1;z<M;z++){const k=x+(g-x)*z/M;e(t.timberDark,k-.012,k+.012,.818,.848,a+.09,a+.845)}};let l=0;for(const x of v)w(l,x-.05),l=x+.05;w(l,h);const c=.99,d=o.H-.09,i=r+.21,u=x=>n(x*o.len/f(c),d-.085,0),b=x=>n(x,i-.085,c);t.soffit.quad(u(0),b(0),b(f(c)),u(f(c)));for(let x=0;x<17;x++){const g=f(c)/17,M=z=>.038*(1-Math.cos(z*Math.PI/3));for(let z=0;z<6;z++){const k=(x+z/6)*g,m=(x+(z+1)/6)*g,y=M(z),P=M(z+1),I=n(k*o.len/f(c),d+y,0),T=n(m*o.len/f(c),d+P,0),E=n(m,i+P,c),_=n(k,i+y,c);t.eaveClay.quad(I,T,E,_);const A=n(k,i+y-.032,c),G=n(m,i+P-.032,c);t.eaveClay.quad(G,A,_,E),t.painted.quad(b(m),b(k),A,G),!x&&!z&&t.painted.quad(b(k),u(k),I,_),x===16&&z===5&&t.painted.quad(u(m),b(m),E,T)}}}function Qd(t,o,e){const n=ho(o),s=o.len;if(s<2.4)return;const a=Math.max(1,Math.floor((s-.6)/2.7)),r=s/a,h=Ji.some(({facade:p})=>[o.p,o.q].every(([v,w])=>p.some(([l,c])=>Math.hypot(v-l,w-c)<.001))),f=o.H>4.5;for(let p=0;p<a;p++){const v=r*(p+.5),w=e(),l=w<.62&&e()<.55;if(!h&&w<.62?(Vo(t,n,v,.8,1,2),l?(eo(t,n,v-.41,v-.01,1.01,1.99,.03,t.shutterG),eo(t,n,v+.01,v+.41,1.01,1.99,.03,t.shutterG)):(eo(t,n,v-.98,v-.56,1.01,1.99,0,t.shutterG),eo(t,n,v+.56,v+.98,1.01,1.99,0,t.shutterG))):!h&&w<.8&&(Vo(t,n,v,.5,1.45,1.95),O1(t,n,v,.5,1.45,1.95,.1)),f&&e()<.85){const c=e()<.5;q2(o.p,o.q)||(Vo(t,n,v,.8,3.55,4.75),c?(eo(t,n,v-.98,v-.56,3.56,4.74,0,t.shutterG),eo(t,n,v+.56,v+.98,3.56,4.74,0,t.shutterG)):(eo(t,n,v-.41,v-.01,3.56,4.74,.03,t.timber),eo(t,n,v+.01,v+.41,3.56,4.74,.03,t.timber)))}e()<.3&&E2(t,n,v+.9,.3)}s>3&&e()<.6&&hc(t,n,s-.25,o.H)}function tf(t,o,e,n,s){t.stucco.obox(o,e,1,0,.6,.48,n,n+s),t.painted.obox(o,e,1,0,.7,.58,n+s,n+s+.06);for(const a of[-1,1])t.painted.obox(o+a*.24,e,1,0,.1,.4,n+s+.06,n+s+.3);t.terra.obox(o,e,1,0,.8,.66,n+s+.3,n+s+.36),t.roof.obox(o,e,1,0,.74,.6,n+s+.36,n+s+.44)}function ef(t,o,e,n){Vo(t,o,e,.85,n+.1,n+2.15),o(t.painted,e-.85,e+.85,0,.55,n-.1,n),o(t.ironB,e-.85,e+.85,.5,.54,n+.92,n+.96);for(let s=e-.82;s<=e+.83;s+=.11)o(t.ironB,s-.007,s+.007,.515,.53,n,n+.93);o(t.ironB,e-.86,e-.84,0,.54,n+.92,n+.96),o(t.ironB,e+.84,e+.86,0,.54,n+.92,n+.96)}function of(t,o,e,n,s,a){o(t.ironB,e-.015,e+.015,0,.26,n+.33,n+.36),o(t.ironB,e-.04,e+.04,0,.02,n+.2,n+.42),o(t.lantern,e-.07,e+.07,.17,.31,n,n+.28),o(t.ironB,e-.095,e+.095,.145,.335,n+.28,n+.33),o(t.ironB,e-.05,e+.05,.19,.29,n+.33,n+.38),o(t.ironB,e-.08,e+.08,.16,.32,n-.04,n);const r=a.p[0]+a.d[0]*e+a.n[0]*.24,h=a.p[1]+a.d[1]*e+a.n[1]*.24;s.push({x:r,y:n+.14,z:h,hanging:!1})}function nf(t,o,e,n,s,a){const{at:r,y:h}=k1.lamp,f=h-.12,p=h+.27,v=ho(o),w=(m,y,P)=>[o.p[0]+o.d[0]*(r+m)+o.n[0]*y,P,o.p[1]+o.d[1]*(r+m)+o.n[1]*y],[l,,c]=w(0,a,f);v(t.ironB,r-.05,r+.05,0,.025,f-.32,f-.035),v(t.ironB,r-.014,r+.014,.022,a+.012,f-.109,f-.085);const d=[[.018,-.29],[a-.16,-.2],[a-.04,-.13],[a,-.16],[a-.025,-.22],[a-.076,-.2],[a-.056,-.17]].map(([m,y])=>new tt(...w(0,m,f+y)));Le.push(new hs(new ls(d),24,.011,6,!1)),Le.push(Jo([[.016,0],[.025,.015],[.025,.057],[.044,.079]],l,f-.104,c));const i=new L0,u=(m,y)=>[w(-m,a-m,y),w(m,a-m,y),w(m,a+m,y),w(-m,a+m,y)],b=u(.079,f),x=u(.142,p),g=u(.167,p+.03),M=u(.063,p+.164);for(let m=0;m<4;m++){const y=(m+1)%4;i.quad(b[m],b[y],x[y],x[m]),t.ironB.quad(g[m],g[y],M[y],M[m]);const P=new $i(new tt(...b[m]),new tt(...x[m]));Le.push(new hs(P,1,.012,6,!1))}for(const[m,y,P]of[[.092,f-.026,f],[.17,p,p+.03],[.066,p+.164,p+.195]])v(t.ironB,r-m,r+m,a-m,a+m,y,P);Le.push(Jo([[.035,0],[.034,.01],[.013,.026],[0,.04]],l,p+.195,c));const z=new H0(i.build(),q0({key:"elena-corner-frost",transparent:!0,params:{transparent:!0,depthWrite:!1,side:lo},surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  float haze = fbm3(wp*29.);
  s.albedo = vec3(.61,.65,.63)*(.73+.42*haze);
  s.alpha = .50+.19*haze;
  s.rough = .31;
  return s;
}`}));z.name="elena-corner-frost",z.receiveShadow=!0;const k=new H0(Jo([[.021,0],[.021,.055],[.044,.101],[.042,.133],[0,.161]],l,f,c,12),n.ceramicWhite);k.name="elena-corner-unlit-globe",e.add(z,k),s.push({x:l,y:f+.11,z:c,hanging:!1})}const sf=Il.fronts.filter(t=>t.noPorches&&["north-pool-north-row-recess","north-pool-north-row-return","north-pool-parasol-house"].includes(t.id));function dc({p:t,q:o}){return t[0]===-174.06&&t[1]===3.53&&o[0]===-181.78&&o[1]===8.14}function af(t){return t.p[0]===-184.28&&t.p[1]===9.32&&t.q[0]===-187.71&&t.q[1]===11.38}function D2(t,o,e,n){const s=(a,r)=>new tt(t.p[0]+t.d[0]*(o+a)+t.n[0]*n,e+r,t.p[1]+t.d[1]*(o+a)+t.n[1]*n);for(const a of[-1,1]){const r=s(.049*a,0),h=new ls([s(0,-.094),r,s(0,.094)]);Le.push(new hs(h,2,.008,6,!1))}}function rf(t){return t.p[0]===-191.19&&t.p[1]===14.76&&t.q[0]===-193.54&&t.q[1]===16.05}function cf(t,o,e){const n=to,s=n+2.035,a=.6,r=.495,h=.58,f=(w,l,c)=>[o.p[0]+w*o.d[0]+l*o.n[0],c,o.p[1]+w*o.d[1]+l*o.n[1]],p=(w,l,c,d,i)=>t.painted.quad(f(w,c,i),f(w,d,i),f(l,d,i),f(l,c,i)),v=t.timberDark.seed;for(const w of[.4,2.3]){const l=Math.min(Math.max(w,a),o.len-a);t.timberDark.seed=11,e(t.timberDark,l-r,l+r,-.006,.028,n,s),t.timberDark.seed=10;for(const d of[-1,1]){const i=l+d*r*.5;eo(t,e,i-r*.5+.004,i+r*.5-.004,n+.024,s-.018,.026,t.timberDark),e(t.timberDark,i-.242,i+.242,.058,.069,n+.87,n+.928);const u=l+d*(r+h)*.5;e(t.painted,u-.0425,u+.0425,-.006,.11,n,s+.075)}e(t.painted,l-h,l+h,-.006,.132,n,n+.025);const c=d=>s-.105*((d-l)/r)**2;for(let d=0;d<16;d++){const i=l-r+d*r/8,u=i+r/8,b=c(i),x=c(u);t.painted.quad(f(u,.11,x),f(i,.11,b),f(i,.11,s+.075),f(u,.11,s+.075)),t.painted.quad(f(u,.11,x),f(u,0,x),f(i,0,b),f(i,.11,b))}e(t.painted,l-h,l+h,-.006,.145,s+.075,s+.115),p(l-h,l+h,.11,.145,s+.075)}t.timberDark.seed=v}const fc=Gs.find(t=>t.id==="6165501UF1366N_part5").ring,S1=fc.slice(38,42),_s=Gs.find(t=>t.id==="6165501UF1366N_part1").ring.slice(3),H1=(t,o)=>t[0]===o[0]&&t[1]===o[1];function lf(t){for(let o=32;o<=36;o++)if(H1(t.p,fc[o])&&H1(t.q,fc[o+1]))return!0;return!1}const j2=3.26;function hf(t,o){const e=j2,n=e+.14,s=(u,b)=>{const x=Math.hypot(b[0]-u[0],b[1]-u[1]),g=[(b[0]-u[0])/x,(b[1]-u[1])/x],M=[g[1],-g[0]];return{p:u,q:b,d:g,n:M,len:x,H:o,kind:"pool"}},[a,r,h,f]=S1;for(const u of[s(a,r),s(r,h),s(h,f)])t.stucco.quad([u.q[0],e,u.q[1]],[u.p[0],e,u.p[1]],[u.p[0],o,u.p[1]],[u.q[0],o,u.q[1]]),uc(t,u);const p=s(r,h),v=ho(p),w=(u,b)=>[r[0]+u*p.d[0]+b*p.n[0],r[1]+u*p.d[1]+b*p.n[1]],l=(u,b,x)=>{const[g,M]=w(u,b);return[g,x,M]},c=(u,b,x,g,M,z)=>u.quad(l(b,g,z),l(b,M,z),l(x,M,z),l(x,g,z)),d=[a,r,h,f,w(4.18,1.94),w(.045,1.94)];t.painted.horizontal(d,e,!1),t.terra.horizontal(d,n);for(let u=3;u<d.length;u++){const[b,x]=d[u],[g,M]=d[(u+1)%d.length];t.painted.quad([b,e,x],[g,e,M],[g,n,M],[b,n,x])}const i=(u,b,x,g,M)=>{const z=(I,T,E,_)=>[[I-.036,E],[I+.036,E],[I+.036,_],[I-.036,_]].map(([A,G])=>[u.p[0]+A*u.d[0]+G*u.n[0],T,u.p[1]+A*u.d[1]+G*u.n[1]]),k=z(b,e-.72,g+.021,g+.067),m=z(x,e,M-.021,M),y=t.timberDark,P=z(b,e-.774,g,g+.067);ho(u)(y,b-.036,b+.036,g,g+.067,e-.774,e-.72),y.quad(P[0],P[3],P[2],P[1]),y.quad(k[0],k[3],k[2],k[1]),y.quad(m[0],m[1],m[2],m[3]);for(let I=0;I<4;I++){const T=(I+1)%4;y.quad(k[I],k[T],m[T],m[I])}};i(s(_s[1],_s[2]),.0625,.306,.11,.173),i(s(_s[2],_s[3]),1.24,1.046,0,.203),v(t.eaveClay,.045,4.18,1.936,1.965,n-.024,n+.021),c(t.eaveClay,.045,4.18,1.936,1.965,n-.024);for(const u of[1,2.8]){const b=n+2.04;v(t.timberDark,u-.47,u+.47,-.003,.027,n,b);for(const x of[-1,1]){const g=u+.235*x;eo(t,v,g-.231,g+.231,n+.015,b-.012,.026,t.timberDark),v(t.timberDark,g-.23,g+.23,.059,.072,n+.86,n+.919);const M=u+x*.5;v(t.painted,M-.03,M+.03,0,.081,n,b+.06)}v(t.painted,u-.47,u+.47,0,.081,b,b+.06),c(t.painted,u-.47,u+.47,.027,.081,b)}W2(t,p,n,1.82,.18,[.3,2,3.81])}function W2(t,o,e,n,s,a){const r=ho(o),h=(M,z,k)=>[o.p[0]+M*o.d[0]+z*o.n[0],k,o.p[1]+M*o.d[1]+z*o.n[1]],f=(M,z,k,m,y,P)=>M.quad(h(z,m,P),h(z,y,P),h(k,y,P),h(k,m,P)),p=e+2.08,v=e+2.7,w=e+2.22,l=n+.24,c=M=>v+(w-v)*M/l,d=e+.055,i=e+.83;for(const M of a)r(t.timberDark,M-.053,M+.053,n-.053,n+.053,e,p);const u=(M,z,k,m)=>{for(const y of[d,i])r(t.timberDark,M,z,k,m,y,y+.053),f(t.timberDark,M,z,k,m,y);for(let y=1;y<=9;y++){const P=m-k>z-M?(M+z)/2:M+(z-M)*y/10,I=m-k>z-M?k+(m-k)*y/10:(k+m)/2;r(t.timberDark,P-.019,P+.019,I-.019,I+.019,d+.053,i)}};for(let M=1;M<a.length;M++)u(a[M-1]+.053,a[M]-.053,n-.032,n+.032);for(const M of[a[0],a[2]])u(M-.032,M+.032,0,n-.053);const b=s+18*.21,x=M=>c(M)-.08,g=(M,z,k,m,y,P,I)=>{const T=[[z,m],[k,m],[k,y],[z,y]],E=T.map(([G,D])=>h(G,D,P(D))),_=T.map(([G,D])=>h(G,D,I(D)));M===t.roof&&t.roof.quad(E[0],E[1],E[2],E[3]);const A=M===t.roof?t.painted:M;A.quad(_[0],_[3],_[2],_[1]);for(let G=0;G<4;G++){const D=(G+1)%4;A.quad(_[G],_[D],E[D],E[G])}};g(t.roof,s,b,0,l,c,x),g(t.timberDark,s,b,n-.07,n+.07,x,()=>p);for(let M=0;M<7;M++){const z=a[0]+(a[2]-a[0])*M/6,k=m=>x(m)-.082;g(t.timber,z-.043,z+.043,0,n-.07,x,k),g(t.timber,z-.043,z+.043,n+.07,l-.018,x,k)}for(let M=0;M<18;M++){const z=s+(M+.5)*.21,k=l+.096+.008*Math.sin(4.1*M),m=(y,P,I=0)=>{const T=Math.PI*y/8;return h(z-(.098-I)*Math.cos(T),P,c(P)-.012+(.089-I)*Math.sin(T))};for(let y=0;y<8;y++){const P=m(y,k),I=m(y+1,k),T=m(y,k,.021),E=m(y+1,k,.021),_=l-.25;t.eaveClay.quad(m(y,_),m(y+1,_),I,P),t.eaveClay.quad(T,E,m(y+1,_,.021),m(y,_,.021)),t.eaveClay.quad(P,I,E,T),t.eaveClay.quad(m(y,_,.021),m(y+1,_,.021),m(y+1,_),m(y,_))}for(const y of[0,8]){const P=m(y,k),I=m(y,k,.021),T=m(y,l),E=m(y,l,.021);y===0?t.eaveClay.quad(T,P,I,E):t.eaveClay.quad(E,I,P,T)}}}function Nr(t){const[,o]=oo.awnings.find(e=>e.id==="np-awning-white").wall;return t.p[0]===o[0]&&t.p[1]===o[1]&&t.kind==="pool"&&t.n[1]>.8}function df(t,o){const e=ho(o),n=3.35,s=1.18,a=(o.len-18*.21)/2,r=o.len-a;e(t.painted,a,r,-.01,s,n-.15,n);const h=(f,p)=>[o.p[0]+f*o.d[0]+p*o.n[0],n-.15,o.p[1]+f*o.d[1]+p*o.n[1]];t.painted.quad(h(a,0),h(a,s),h(r,s),h(r,0)),e(t.eaveClay,a,r,s-.01,s+.022,n-.025,n+.018);for(const f of[o.len/2-1.16,o.len/2,o.len/2+1.16]){Vo(t,e,f,.79,n,n+2.05);for(const p of[-1,1]){const v=f+p*.39;e(t.timberDark,v-.032,v+.032,0,.089,n,n+2.06)}e(t.timberDark,f-.02,f+.02,.025,.083,n,n+2.03),e(t.timberDark,f-.38,f+.38,.025,.083,n+.94,n+.98)}W2(t,o,n,s-.1,a,[a+.12,o.len/2,r-.12])}function lr(t){return t.p[0]===-189.03&&t.p[1]===12.63&&t.q[0]===-191.57&&t.q[1]===14.07}function ff(t,o,e,n){const s=to,a=2.91,r=.715,h=.935,f=(l,c,d)=>[o.p[0]+o.d[0]*(n+l)+o.n[0]*c,d,o.p[1]+o.d[1]*(n+l)+o.n[1]*c],p=t.timberDark.seed;t.timberDark.seed=11,e(t.timberDark,n-r,n+r,-.006,.028,s,a),t.timberDark.seed=10;for(let l=0;l<4;l++){const c=n-r+l*r/2;eo(t,e,c+.004,c+r/2-.004,s+.018,a-.004,.026,t.timberDark),e(t.timberDark,c+.004,c+r/2-.004,.059,.069,s+.86,s+.917)}t.timberDark.seed=p;for(const l of[-1,1]){const c=n+l*r,d=n+l*h;e(t.painted,Math.min(c,d),Math.max(c,d),-.006,.345,s,3)}const v=l=>a-.1*(l/r)**2;for(let l=0;l<16;l++){const c=r*(l/8-1),d=r*((l+1)/8-1),i=v(c),u=v(d);t.painted.quad(f(d,.345,u),f(c,.345,i),f(c,.345,3),f(d,.345,3)),t.painted.quad(f(d,.345,u),f(d,0,u),f(c,0,i),f(c,.345,i))}const w=(l,c,d,i)=>{e(t.painted,n-l,n+l,0,c,d,i),t.painted.quad(f(-l,0,d),f(-l,c,d),f(l,c,d),f(l,0,d))};w(1.04,.915,3,3.105),w(1.165,1.018,3.105,3.18)}function uf(t,o,e,n){if(!lr(o))return;const s=3.4,a=5.45;e(t.timberDark,n-.424,n+.424,.016,.039,s,a);for(const l of[-1,1]){const c=n+l*.212;eo(t,e,c-.206,c+.206,s+.008,a-.006,.038,t.timberDark),e(t.timberDark,c-.204,c+.204,.071,.081,s+1.29,s+1.35)}const r=(l,c,d)=>[o.p[0]+o.d[0]*(n+l)+o.n[0]*d,c,o.p[1]+o.d[1]*(n+l)+o.n[1]*d],h=l=>a-.092*(l/.425)**2;for(let l=0;l<13;l++){const c=.85*(l/13-.5),d=.85*((l+1)/13-.5),i=h(c),u=h(d);t.painted.quad(r(d,u,.17),r(c,i,.17),r(c,a,.17),r(d,a,.17)),t.painted.quad(r(d,u,.17),r(d,u,0),r(c,i,0),r(c,i,.17))}const f=(l,c,d,i)=>{e(t.painted,n-l,n+l,0,c,d,i),t.painted.quad(r(-l,d,0),r(-l,d,c),r(l,d,c),r(l,d,0))};f(.61,.25,a+.17,a+.228),f(.533,.182,a+.228,a+.352),f(.688,.32,a+.352,a+.422);const p=(l,c,d)=>[r(-l,d,0),r(l,d,0),r(l,d,c),r(-l,d,c)],v=p(.56,.226,a+.422),w=p(.406,.136,a+.623);for(let l=1;l<4;l++){const c=(l+1)%4;t.painted.quad(v[l],v[c],w[c],w[l])}t.painted.quad(w[0],w[1],w[2],w[3]),e(t.painted,n-.95,n+.95,.938,.982,3.18,3.276);for(let l=1;l<=13;l+=2)D2(o,n-.91+l*.12,3.755,.91)}function pf(t,o){const e=oo.awnings.find(l=>l.id==="np-awning-blue-stripes"),n=ho(o),s=o.len/2,a=o.len*75/328,r=(l,c,d)=>[o.p[0]+o.d[0]*l+o.n[0]*c,d,o.p[1]+o.d[1]*l+o.n[1]*c],h=to,f=h+e.height+e.drop,p=f+.17,v=Math.min(o.H-.35,5.54);for(const[l,c]of[[h,f-.44],[p,v]]){n(t.timberDark,s-a,s+a,-.01,.024,l,c+.105);for(let x=0;x<4;x++){const g=s-a+x*a/2;eo(t,n,g+.005,g+a/2-.005,l,c,.022)}for(const x of[-1,1]){const g=s+x*(a+.105);n(t.painted,g-.105,g+.105,-.01,.155,l,c+.12)}const d=a+.21,i=x=>c+.095*(1-((x-s)/d)**2),u=l===p?.32:.21,b=l===p?.224:.2;for(let x=0;x<16;x++){const g=s-d+x*d/8,M=g+d/8,z=i(g),k=i(M),m=t.painted;m.quad(r(M,.16,k),r(g,.16,z),r(g,.16,z+.15),r(M,.16,k+.15)),m.quad(r(M,.16,k),r(M,0,k),r(g,0,z),r(g,.16,z)),m.quad(r(M,u,k+.15),r(g,u,z+.15),r(g,u,z+b),r(M,u,k+b)),m.quad(r(M,u,k+b),r(g,u,z+b),r(g,0,z+b),r(M,0,k+b)),m.quad(r(M,u,k+.15),r(M,.16,k+.15),r(g,.16,z+.15),r(g,u,z+.15))}for(const x of[-1,1]){const g=s+x*d;if(l===p){const M=(z,k,m)=>{const[y,P]=x>0?[0,z]:[z,0];t.painted.quad(r(g,y,k),r(g,P,k),r(g,P,m),r(g,y,m))};M(.16,c,c+.15),M(u,c+.15,c+b)}else n(t.painted,g-.006,g+.006,0,.21,c,c+.2)}}const w=(l,c,d,i,u,b,x)=>{n(l,c-d,c+d,i,u,b,x),l.quad(r(c-d,i,b),r(c-d,u,b),r(c+d,u,b),r(c+d,i,b))};for(const l of[-1,1]){const c=s+l*(a+.105),d=h+1.69;w(t.painted,c,.045,.15,.182,d-.02,d+.22),w(t.painted,c,.017,.18,.3,d+.18,d+.21),w(t.painted,c,.018,.271,.303,d+.14,d+.19),w(t.painted,c,.087,.202,.372,d+.112,d+.15),w(t.pane,c,.062,.225,.349,d-.107,d+.112);for(const i of[-1,1])for(const u of[-1,1]){const b=.287+u*.063;w(t.painted,c+i*.063,.009,b-.009,b+.009,d-.107,d+.112)}w(t.painted,c,.078,.21,.364,d-.14,d-.107),w(t.painted,c,.024,.263,.311,d-.19,d-.14)}w(t.painted,s,a+.26,-.01,.275,p-.1,p);for(const l of[p+.06,p+.76]){n(t.ironB,s-a-.08,s+a+.08,.215,.242,l,l+.026);for(const c of[-1,1]){const d=s+c*(a+.07);n(t.ironB,d-.012,d+.012,.14,.24,l,l+.026)}}for(let l=-8;l<=8;l++){const c=s+l*a/8;n(t.ironB,c-.009,c+.009,.219,.237,p,p+.78),l%2===0&&Math.abs(l)<8&&D2(o,c,p+.39,.228)}}function mf(t){const o=oo.arches.find(M=>M.id==="np-alley-arch"),[e,n]=o.from,[s,a]=o.to,r=Math.hypot(s-e,a-n),h=r/2,f=o.depth/2,p=(s-e)/r,v=(a-n)/r,w=(h*h+o.rise*o.rise)/(2*o.rise),l=M=>o.height+o.rise-w+Math.sqrt(w*w-M*M),c=(p*(-184.11-s)+v*(4.2-a))/(-v*(-184.11-s)+p*(4.2-a)),d=M=>Math.max(-f,(M-h+.002)/c),i=(M,z,k)=>[e+p*(M+h)-v*z,k,n+v*(M+h)+p*z],u=t.painted,b=M=>[i(M,d(M),l(M)),i(M,f,l(M)),i(M,f,l(M)-.04),i(M,d(M),l(M)-.04)],x=Array.from({length:33},(M,z)=>r*z/32-h);x.push(h-.002-f*c),x.sort((M,z)=>M-z);let g=b(-h);u.quad(g[3],g[2],g[1],g[0]);for(const M of x.slice(1)){const z=b(M);for(let k=0;k<4;k++){const m=(k+1)%4;u.quad(g[k],g[m],z[m],z[k])}g=z}u.quad(g[0],g[1],g[2],g[3]);for(const M of[-1,1]){const z=M*(h-.05),k=.037,m=[[-k,-k],[-k,k],[k,k],[k,-k]],y=m.map(([I,T])=>i(z+I,T,-.03)),P=m.map(([I,T])=>i(z+I,T,l(z+I)-.035));for(let I=0;I<4;I++){const T=(I+1)%4;u.quad(y[I],y[T],P[T],P[I])}u.quad(P[0],P[1],P[2],P[3])}}function Vr(t,o=!1,e=!1){const n=e?"np-awning-white":o?"np-awning-blue-stripes":"np-awning-grey",s=oo.awnings.find(x=>x.id===n),[a,r]=s.wall,h=Math.hypot(r[0]-a[0],r[1]-a[1]),f=[(r[0]-a[0])/h,(r[1]-a[1])/h],p=s.out,v=ho({p:a,d:f,n:p}),w=o||e?s.depth:Math.min(1.85,s.depth),l=(o?to:1.22-.82)+s.height+s.drop,c=l-s.drop*w/s.depth,d=new L0,i=(x,g,M)=>[a[0]+f[0]*x+p[0]*g,M,a[1]+f[1]*x+p[1]*g],u=i(0,w,c),b=i(h,w,c);if(d.quad(u,b,i(h,0,l),i(0,0,l)),o){const g=M=>.205-.015*Math.cos(M*Math.PI/4);for(let M=0;M<120;M++){const z=h*M/120,k=h*(M+1)/120;d.quadUV(i(z,w,c-g(M)),i(k,w,c-g(M+1)),i(k,w,c),i(z,w,c),[z,-g(M)],[k,-g(M+1)],[k,0],[z,0])}}else d.quad(i(0,w,c-.22),i(h,w,c-.22),b,u);v(t.painted,0,h,-.018,.065,l-.055,l+.028),v(t.painted,0,h,w-.072,w+.008,c-.04,c+.02);for(const x of[.06,h-.06])v(t.ironB,x-.014,x+.014,-.01,.046,c-.04,l),v(t.ironB,x-.014,x+.014,.045,w-.06,c-.035,c-.008);return d}function R2(t,o,e,n,s,a,r,h){for(const d of[e,n-.05])o(h,d,d+.05,r,r+.035,s,a);for(const d of[s,a-.06])o(h,e+.05,n-.05,r,r+.035,d,d+.06);const f=t.d[0]*t.n[1]-t.d[1]*t.n[0]>0,p=e+.046,v=n-.046,w=(d,i,u)=>[t.p[0]+d*t.d[0]+(r+i)*t.n[0],u,t.p[1]+d*t.d[1]+(r+i)*t.n[1]],l=Math.round((a-s-.12)/.055),c=(a-s-.12)/l;for(let d=0;d<l;d++){const i=s+.06+d*c,u=[[.033,i],[.011,i+c],[.002,i+c],[.024,i]];for(let b=0;b<4;b++){const[x,g]=u[b],[M,z]=u[(b+1)%4],k=f?p:v,m=f?v:p;h.quad(w(k,x,g),w(m,x,g),w(m,M,z),w(k,M,z))}}}function vf(t,o,e){const[n,s]=oo.awnings.find(p=>p.id==="np-awning-grey").wall,a=((n[0]+s[0])*.5-o.p[0])*o.d[0]+((n[1]+s[1])*.5-o.p[1])*o.d[1],r=Math.hypot(n[0]-s[0],n[1]-s[1])*.3,h=fs,f=h+2.21;e(t.glass,a-r,a+r,-.01,.012,h,f),e(t.timberDark,a-.028,a+.028,.008,.052,h,f),e(t.timberDark,a-r,a+r,.008,.05,h,h+.095),e(t.timberDark,a-r,a+r,.008,.05,f-.074,f),e(t.painted,a-r-.08,a+r+.08,-.008,.135,h,h+.031),e(t.painted,a-r-.08,a+r+.08,-.008,.118,f,f+.093);for(const p of[-1,1]){const v=a+p*r;e(t.timberDark,v-.04,v+.04,-.008,.077,h+.03,f);const w=v-p*.05;e(t.timber,w-.012,w+.012,.01,.038,h+.095,f-.074),e(t.timberDark,w-.009,w+.009,.037,.048,h+.095,f-.074);const l=v+p*.23;e(t.timberDark,l-.184,l+.184,-.008,.023,h+.05,f-.02),R2(o,e,l-.184,l+.184,h+.05,f-.02,.022,t.timber);for(const c of[h+.26,f-.26])e(t.ironB,v-.054,v+.054,.036,.086,c,c+.047)}}function gf(t,o,e,n,s){const a=r=>{const h=r.map(([c,d,i])=>{const u=(b,x)=>[o.p[0]+o.d[0]*(e+b)+o.n[0]*x,c,o.p[1]+o.d[1]*(e+b)+o.n[1]*x];return[u(d,i),u(-d,i),u(-d,-.008),u(d,-.008)]}),f=t.painted,[p,v,w,l]=h[0];f.quad(l,w,v,p);for(let c=1;c<h.length;c++){const d=h[c-1],i=h[c];for(let u=0;u<3;u++)f.quad(d[u],d[u+1],i[u+1],i[u])}f.quad(...h[h.length-1])};a([[n-.45,1.18,.29],[n-.405,1.18,.29],[n-.37,1.105,.18],[n-.27,1.105,.18],[n-.24,1.18,.295],[n-.19,1.18,.295],[n-.16,1.105,.18],[n-.095,1.105,.18],[n-.035,1.21,.335],[n+.009,1.21,.335]]),a([[s+.17,.59,.108],[s+.29,.59,.108],[s+.34,.71,.285],[s+.39,.71,.285],[s+.42,.6,.165],[s+.6,.43,.085]])}function wf(t,o,e,n){const s=ho(o),a=o.len;if(a<1.4)return;const r=(o.p[0]+o.q[0])/2,h=(o.p[1]+o.q[1])/2,f=sf.some(({box:[l,c,d,i],facing:u})=>r>=l&&r<=d&&h>=c&&h<=i&&u[0]*o.n[0]+u[1]*o.n[1]>.5),p=Math.max(1,Math.floor((a-.6)/2.5)),v=a/p,w=o.H>4.5;for(let l=0;l<p;l++){const c=v*(l+.5),d=dc(o),i=l===0&&d?3.62:3.4,u=rf(o),b=o.kind==="pool"&&lr(o),x=d&&l===0||u||b?Fo([...Object.values(t).map(z=>z.idx),Le]):void 0,g=e();if(g<.42?(Vo(t,s,c,.95,.85,1.95),e()<.6&&(eo(t,s,c-.46,c-.01,.86,1.94,.008),eo(t,s,c+.01,c+.46,.86,1.94,.008)),O1(t,s,c,.95,.85,1.95,.26),e()<.5&&E2(t,s,c+.85,.32)):g<.62?Zd(t,s,c,e()<.5?1:1.4,e):g<.78&&(Vo(t,s,c,.6,1.25,1.85),O1(t,s,c,.6,1.25,1.85,.12)),o.kind==="pool"&&g<.78&&e()<.6&&!f&&!u){const z=Math.min(1,v*.42);Hd(t,o,c-z,c+z,2.45,1.15)}x&&(x(),b?ff(t,o,s,c):u?cf(t,o,s):vf(t,o,s));const M=d||u?Fo([...Object.values(t).map(z=>z.idx),Le]):void 0;if(w&&o.kind==="pool"&&e()<.5)f?Vo(t,s,c,.85,i,5.45):Yd(t,o,c,3.3,Math.min(1.9,v*.8));else if(w){const z=e();if(z<.55){Vo(t,s,c,.9,3.55,4.85);const k=Ai(e)*1.3+.15,m=Ai(e)*1.3+.15;_i(t,o,c-.58,.46,3.55,4.85,Math.PI-k,1),_i(t,o,c+.58,.46,3.55,4.85,m,1)}else z<.75?f?Vo(t,s,c,.85,i,5.45):ef(t,s,c,3.3):z<.85&&(Vo(t,s,c,.9,3.55,4.85),eo(t,s,c-.46,c-.01,3.56,4.84,.06),eo(t,s,c+.01,c+.46,3.56,4.84,.06))}if(M==null||M(),w&&d&&l!==1){const z=l===0?a*39/355:.75,k=i+1.24;Vo(t,s,c,z*2,i,k);for(const m of[-1,1])if(l===0){for(const P of[0,1]){const I=c+m*(P*z/2+.006),T=c+m*((P+1)*z/2-.006);R2(o,s,Math.min(I,T),Math.max(I,T),i+.012,k-.005,.026,t.timberDark)}const y=c+m*z;s(t.timberDark,Math.min(c,y),Math.max(c,y),.056,.071,i+.58,i+.64)}else{const y=c+m*(z+.12),P=y+m*.32;s(t.timberDark,Math.min(y,P),Math.max(y,P),-.005,.012,i,k),eo(t,s,Math.min(y,P),Math.max(y,P),i,k,.012,t.timberDark)}l===2&&gf(t,o,c,i,k)}w&&o.kind==="pool"&&uf(t,o,s,c),l%3===1&&e()<.7&&of(t,s,Math.min(a-.3,c+v*.5),2.25,n,o)}a>3&&e()<.75&&hc(t,s,.25,o.H),a>7&&e()<.5&&hc(t,s,a-.25,o.H)}function Ai(t){return t()}function uc(t,o){const e=ho(o);e(t.stucco,-.02,o.len+.02,-.22,0,o.H,o.H+.55),e(t.painted,-.04,o.len+.04,-.25,.04,o.H+.55,o.H+.62)}function ka(t,o,e=1){const s=Math.max(.7,Math.min(2.2,e)),a=(.55+s)*.4,r=o.H-.06,h=(d,i)=>[o.p[0]+o.d[0]*d+o.n[0]*i,o.p[1]+o.d[1]*d+o.n[1]*i],f=h(-.05,.55),p=h(o.len+.05,.55),v=h(o.len+.05,-s),w=h(-.05,-s),l=Math.hypot(.55+s,a);t.roof.quadUV([f[0],r,f[1]],[p[0],r,p[1]],[v[0],r+a,v[1]],[w[0],r+a,w[1]],[0,0],[o.len+.1,0],[o.len+.1,l],[0,l]),t.soffit.quad([p[0],r-.05,p[1]],[f[0],r-.05,f[1]],[w[0],r+a-.05,w[1]],[v[0],r+a-.05,v[1]]),t.soffit.quad([f[0],r-.05,f[1]],[p[0],r-.05,p[1]],[v[0],r+a-.05,v[1]],[w[0],r+a-.05,w[1]]);const c=ho(o);for(let d=.18;d<o.len-.1;d+=.5)c(t.timberDark,d-.04,d+.04,0,.55-.12,r-.13,r-.05);c(t.timberDark,-.05,o.len+.05,.55-.08,.55-.02,r-.12,r-.02),c(t.eaveClay,-.05,o.len+.05,.55-.05,.55+.035,r-.025,r+.06);{const[d,i]=[o.p[0]+o.n[0]*.5800000000000001,o.p[1]+o.n[1]*.5800000000000001];for(let u=.1;u<0;u+=.21){const b=new uo(.036,.04,.05,12,1,!1);b.rotateX(Math.PI/2),b.rotateY(Math.atan2(o.n[0],o.n[1])),b.translate(d+o.d[0]*u-o.n[0]*.028,r+.018,i+o.d[1]*u-o.n[1]*.028),Js.push(b)}}c(t.stucco,-.05,o.len+.05,-s-.14,-s+.02,o.H-.1,r+a),c(t.terra,-.06,o.len+.06,-s-.12,-s+.1,r+a-.02,r+a+.07),c(t.terra,-.06,o.len+.06,-s-.08,-s+.06,r+a+.07,r+a+.12);for(const d of[-.05,o.len+.05]){const i=h(d,.55),u=h(d,-s);t.stucco.quad([i[0],r-.05,i[1]],[u[0],r-.05,u[1]],[u[0],r+a-.03,u[1]],[i[0],r-.03,i[1]]),t.stucco.quad([i[0],r-.03,i[1]],[u[0],r+a-.03,u[1]],[u[0],r-.05,u[1]],[i[0],r-.05,i[1]])}}function ps(t,o,e,n,s,a,r,h){const f=new Jn;f.moveTo(-e,n),f.lineTo(-a,n),f.lineTo(-a,r),f.absarc(0,r,a,Math.PI,0,!0),f.lineTo(a,n),f.lineTo(e,n),f.lineTo(e,s),f.lineTo(-e,s),f.lineTo(-e,n);const p=new xs(f,{depth:h,bevelEnabled:!1,curveSegments:28}),[v,w]=pt(t,o,0),l=new Ye().makeBasis(new tt(t.az,0,-t.ax),new tt(0,1,0),new tt(t.ax,0,t.az));return l.setPosition(v,0,w),p.applyMatrix4(l),p}function Z0(t,o,e,n,s,a,r,h){const[f,p]=pt(o,(e+n)/2,(s+a)/2);t.obox(f,p,o.ax,o.az,n-e,a-s,r,h)}function xf(t){const o=new L0,e=new no;e.name="architecture";const n=new L0,s={stucco:new L0,painted:new L0,glass:new L0,timber:new L0,timberDark:new L0,ironG:new L0,ironB:new L0,terra:new L0,eaveClay:new L0,roof:new L0,lantern:new L0,ceramic:new L0,rubber:new L0,soffit:new L0,pane:new L0,awning:new L0,shutterG:new L0,coir:new L0,hose:new L0},a=[],r=[],h=[],f=[],p=ae(Ce.origin,Ce.along),v=[];Le=[],Js=[];const w=Bd();for(const O of ah)w.push([yo(O)]);w.push([yo(qd)]);const l=Gs.filter(O=>!O.passage||O.passage==="Calle Elena covered walkway").map(O=>[yo(O.ring),...O.holes.map(yo)]);let c=[];try{c=Br.difference(Br.union(l[0],...l.slice(1)),...w)}catch(O){console.warn("pilot: clipping failed",O),c=l.map(ot=>ot)}const d=(O,ot)=>{for(const st of Gs)if(We(O,ot,st.ring)){const rt=Dn(st.id)/4294967296;return st.floors>=2?5.75+rt*.5:st.floors===1?3.15+rt*.3:2.6}return 5.9};for(const O of c){const ot=O[0];if(Math.abs(zo(ot))<1.5)continue;let st=0,rt=0;for(const jt of ot)st+=jt[0],rt+=jt[1];st/=ot.length,rt/=ot.length;let kt=d(st,rt);if(!We(st,rt,ot)){const jt=ot[0],Xt=ot[1];kt=d((jt[0]+Xt[0])/2+.01,(jt[1]+Xt[1])/2+.01)}s.stucco.seed=Dn(String(st.toFixed(1)))%997/997;const nt=h0(Dn(st.toFixed(1)+"/"+rt.toFixed(1)))()<.62,xt=O.map((jt,Xt)=>{const Bt=jt.slice(0,-1),x0=zo(Bt);return(Xt===0?x0>0:x0<0)?Bt:Bt.slice().reverse()}),Lt=xt[0],Dt=Lt.findIndex(jt=>H1(jt,S1[0])),$t=Dt>=0&&[..._s,S1[3]].every((jt,Xt)=>H1(jt,Lt[(Dt+Xt)%Lt.length]));$t&&hf(s,kt);for(const jt of xt)for(let Xt=0;Xt<jt.length;Xt++){const Bt=$t&&jt===Lt&&(Xt-Dt+jt.length)%jt.length<_s.length,x0=Bt?j2:kt,e0=jt[Xt],Zt=jt[(Xt+1)%jt.length],l0=Zt[0]-e0[0],I0=Zt[1]-e0[1],z0=Math.hypot(l0,I0);if(z0<.05)continue;const X0=[l0/z0,I0/z0],N0=[X0[1],-X0[0]],[o0,S0]=R0(Xe,(e0[0]+Zt[0])/2,(e0[1]+Zt[1])/2),P0=o0>-2&&o0<32&&Math.abs(S0)<12?n:s.stucco,b0=q2(e0,Zt),M0=A2(e0,Zt),W0=Dd(e0,Zt);W0?jd(s,{p:e0,d:X0,n:N0,len:z0,H:kt},W0,r):b0?Kd(s,{p:e0,d:X0,n:N0,len:z0,H:kt},b0==="loggia"):M0!=="traced"&&P0.quad([Zt[0],-.02,Zt[1]],[e0[0],-.02,e0[1]],[e0[0],x0,e0[1]],[Zt[0],x0,Zt[1]],0,-.02);const V0=(e0[0]+Zt[0])/2+N0[0]*.5,it=(e0[1]+Zt[1])/2+N0[1]*.5;if(rh(V0,it))continue;let Ct="back";for(const ie of Ko)cs(ie,V0,it).d<ie.front+.6&&(Ct="lane");V0>ne.x0&&V0<ne.x1&&it>ne.z0&&it<ne.z1&&(Ct="pool");{const ie=it>68?oc:ec,re=ie[0]-V0,U0=ie[1]-it,Q0=Math.hypot(re,U0);Ct==="back"&&Q0<30&&(re*N0[0]+U0*N0[1])/Q0>.55&&z0>2.5&&(Ct="pool")}const Jt=Go(Mo[0],V0,it,.6)||Go(Mo[1],V0,it,.8)||Go(Mo[3],V0,it,.8);Jt&&(Ct="back");const d0=Cl(V0,it)||M0==="traced"?Fo([...Object.values(s).map(ie=>ie.idx),Le,Js,r]):void 0,k0={p:e0,q:Zt,d:X0,n:N0,len:z0,H:kt,kind:Ct};let we=.2;{const ie=(e0[0]+Zt[0])/2,re=(e0[1]+Zt[1])/2;for(;we<8&&We(ie-N0[0]*we,re-N0[1]*we,ot);)we+=.2}if(Ct==="back"&&!Jt&&jt===xt[0]&&z0>2.4){const ie=(e0[0]+Zt[0])/2+N0[0]*1.6,re=(e0[1]+Zt[1])/2+N0[1]*1.6;let Q0=ie>Ta.x0-12&&ie<Ta.x1+12&&re>Ta.z0-12&&re<Ta.z1+12&&!Ii(c,ie,re);for(const me of Mo)Go(me,ie,re,.6)&&(Q0=!1);Q0&&Qd(s,k0,h0(Dn("b"+e0[0].toFixed(2)+","+e0[1].toFixed(2))))}if(af(k0))pf(s,k0),h.push({p:e0,q:Zt,n:N0,top:Math.min(kt,3.2)});else if(Ct==="lane"||Ct==="pool"){const ie=h0(Dn(e0[0].toFixed(2)+","+e0[1].toFixed(2))),re=W0||Nr(k0)?Fo([...Object.values(s).map(U0=>U0.idx),Le,r]):void 0;wf(s,k0,ie,r),re==null||re(),Nr(k0)&&(Vo(s,ho(k0),k0.len/2,1.7,fs,fs+2.19),df(s,k0)),ie()<.35&&z0>2&&h.push({p:e0,q:Zt,n:N0,top:Math.min(kt,3.2),hidden:!!W0,shadeHost:dc(k0)})}Bt||jt!==xt[0]||(M0||Nr(k0)||dc(k0)||lf(k0)||lr(k0)?uc(s,k0):nt||Ct==="lane"||Ct==="pool"?z0>.8&&ka(s,k0,we/2-.05):b0==="loggia"?Jd(s,k0):z0>.3&&uc(s,k0)),d0==null||d0()}if(nt&&Math.abs(zo(ot))>28&&We(st,rt,ot)){const jt=h0(Dn("ch"+st.toFixed(1))),Xt=st+(jt()-.5)*1.5,Bt=rt+(jt()-.5)*1.5;We(Xt,Bt,ot)&&tf(s,Xt,Bt,kt-.1,1.7+jt()*.5)}try{const jt=$t?S1.slice(0,3).concat([...Lt.slice(Dt),...Lt.slice(0,Dt)].slice(_s.length)):Lt;s.painted.horizontal(jt,kt,!0,void 0,xt.slice(1))}catch{}}const i=E0,u=6.15,b=No;s.painted.horizontal(ze(i,0,b,-B0-.26,B0+.26),Cn,!1),Z0(s.stucco,i,0,b,-B0-.3,B0+.3,Cn,u);const{risers:x,rampLength:g,rampAcross:M}=co.level,z=(O,ot,st,rt)=>{const kt=ze(i,O,ot,st,rt);for(let nt=0;nt<4;nt++){const[xt,Lt]=kt[nt],[Dt,$t]=kt[(nt+1)%4];s.terra.quad([xt,0,Lt],[xt,D0,Lt],[Dt,D0,$t],[Dt,0,$t])}s.terra.horizontal(kt,0,!1)};z(x[2]+.04,b,-B0,M[0]),z(co.level.rampLength,b,M[0],B0),z(Te.a0,Te.a1,-Te.hw,Te.hw);const k=D0/x.length;for(let O=0;O<2;O++){const ot=x[O];Z0(s.painted,i,ot,x[O+1],-B0,M[0],0,(O+1)*k-.03),Z0(s.terra,i,ot+.04,x[O+1],-B0,M[0],(O+1)*k-.03,(O+1)*k),Z0(s.painted,i,ot,ot+.04,-B0,M[0],(O+1)*k-.03,(O+1)*k+.004)}Z0(s.painted,i,x[2],x[2]+.04,-B0,M[0],0,D0+.004);{const O=M[0],ot=B0,st=pt(i,0,O),rt=pt(i,0,ot),kt=pt(i,g,O),nt=pt(i,g,ot);s.rubber.quad([st[0],.005,st[1]],[rt[0],.005,rt[1]],[nt[0],D0,nt[1]],[kt[0],D0,kt[1]]),s.painted.quad([st[0],0,st[1]],[kt[0],0,kt[1]],[kt[0],D0,kt[1]],[st[0],.005,st[1]])}const m=[];m.push(ps(i,-.3,B0+.3,0,u,B0-.05,1.72,.3)),m.push(ps(i,b-.3,B0+.3,D0-.01,u,1.15,D0+1.42,.32));for(const[O,ot]of[[b-.36,b-.3],[b+.02,b+.08]])for(const st of[-1,1]){const rt=st<0?-B0:1.15,kt=st<0?-1.15:B0;Z0(s.painted,i,O,ot,rt,kt,D0+1.37,D0+1.45),s.painted.horizontal(ze(i,O,ot,rt,kt),D0+1.37,!1)}for(const O of[-1,1])Z0(s.painted,i,b-.36,b+.08,O*1.15-.04,O*1.15+.04,D0+1.37,D0+1.45);for(const O of[-1,1])Z0(s.painted,i,-.36,-.28,O*(B0-.05),O*(B0+.3),1.67,1.75);const y=Te;Z0(s.stucco,i,y.a0,y.a1+.3,-y.hw-.3,-y.hw,0,3.4);const P=(O,ot,st,rt,kt,nt,xt)=>{const Lt=kt>0?Math.min(st,y.a1-.205):st;Z0(O,i,ot,Lt,y.hw-kt,y.hw-rt,nt,xt),nt>0&&O.horizontal(ze(i,ot,Lt,y.hw-kt,y.hw-rt),nt,!1)},I=.165;P(s.stucco,y.a0,y.a1+.3,-.3,-I,0,3.4);let T=y.a0;for(const[O,ot,st,rt]of[[10.55,.38,2.48,.18],[11.78,.3,2.33,.13]]){const kt=O-ot,nt=O+ot;P(s.stucco,T,kt,-I,0,0,3.4),P(s.terra,kt,nt,-I,0,0,D0+.04);const xt=new Jn;xt.moveTo(-ot,st),xt.quadraticCurveTo(0,st+2*rt,ot,st),xt.lineTo(ot,3.4),xt.lineTo(-ot,3.4),xt.closePath();const Lt=new xs(xt,{depth:I,bevelEnabled:!1,curveSegments:16}),[Dt,$t]=pt(i,O,y.hw);Lt.applyMatrix4(new Ye().makeBasis(new tt(i.ax,0,i.az),new tt(0,1,0),new tt(i.cx,0,i.cz)).setPosition(Dt,0,$t)),m.push(Lt);for(let jt=0;jt<8;jt++){const Xt=1.38+.084*jt;P(s.ceramic,O-.04,O+.04,-I,-I+.012,Xt,Xt+.081)}T=nt}P(s.painted,11.4,12.16,0,.07,2.52,2.63),P(s.painted,11.36,12.17,0,.1,2.63,2.68),P(s.stucco,T,12.33,-I,0,0,3.4),P(s.stucco,12.71,y.a1+.3,-I,0,0,3.4),P(s.stucco,12.33,12.71,-I,0,0,.82),P(s.stucco,12.33,12.71,-I,0,2.46,3.4),P(s.timberDark,12.33,12.71,-I,-.12,.82,2.46),O1(s,P,12.52,.38,.85,2.43,.095,!0);const E=Pa.opening/2+Pa.pierWidth/2,_=.075,A=E-Pa.pierWidth/2,G=(A+_)/2,D=D0+2,W=D-D0-.06,q=W/2,j=y.a1;for(const O of[-E,0,E]){const ot=O===0?_:Pa.pierWidth/2;Z0(s.painted,i,j-.13,j+.13,O-ot,O+ot,D0,D),Z0(s.painted,i,j-.17,j+.17,O-ot-.04,O+ot+.04,D-.055,D)}const L=(O,ot,st,rt,kt,nt)=>{const xt=Lt=>{const Dt=Math.abs(Lt),$t=Dt<rt?Dt/rt:1+(Dt-rt)/(st-rt);return kt+nt*(.74-.26*Math.cos($t*Math.PI))};for(const Lt of[!1,!0]){const Dt=new Jn,$t=Lt?.36:.28;Dt.moveTo(-st,Lt?xt(-st)-.044:kt);for(let x0=1;x0<=24;x0++){const e0=st*(x0/12-1);Dt.lineTo(e0,Lt?xt(e0)-.044:kt)}for(let x0=24;x0>=0;x0--){const e0=st*(x0/12-1);Dt.lineTo(e0,xt(e0)-(Lt?0:.044))}Dt.closePath();const jt=new xs(Dt,{depth:$t,bevelEnabled:!1}),[Xt,Bt]=pt(i,O-$t/2,ot);jt.applyMatrix4(new Ye().makeBasis(new tt(-i.cx,0,-i.cz),new tt(0,1,0),new tt(i.ax,0,i.az)).setPosition(Xt,0,Bt)),m.push(jt)}};L(j,0,y.hw,G,D,.16);for(const O of[-1,1]){const ot=O*G,st=(A-_)/2,rt=ot-.0425,kt=ot+.0425,nt=D+.014;Z0(s.ironB,i,j-.151,j-.138,rt,kt,nt,nt+.08),s.ironB.horizontal(ze(i,j-.151,j-.138,rt,kt),nt,!1);const xt=($t,jt,Xt,Bt)=>Z0(s.ironB,i,j-jt,j+jt,ot+$t-jt,ot+$t+jt,D0+Xt,D0+Bt);for(const $t of[-1,1]){xt($t*(st-.02),.019,.05,W);const jt=$t*(st-.02)*.63;xt(jt,.011,.05,q-.042),xt(jt,.011,q+.042,W);const[Xt,Bt]=pt(i,j,ot+jt),x0=new ts(.045,.01,6,16);x0.rotateY(Math.atan2(-i.cz,i.cx)).translate(Xt,D0+q,Bt),Le.push(x0),xt($t*(st-.02)*.31,.009,.05,W);for(const e0 of[-1,1]){const Zt=[[0,0],[.074,.042],[.107,.121],[.081,.153],[.055,.13],[.07,.106],[.089,.12]].map(([l0,I0])=>{const[z0,X0]=pt(i,j,ot+$t*l0);return new tt(z0,D0+q+e0*I0,X0)});Le.push(new hs(new ls(Zt),14,.007,5,!1))}}xt(0,.01,.05,W);const Lt=ot+O*(st-.02),Dt=ot-O*(st-.055);Z0(s.ironB,i,j-.041,j+.029,Dt-.05,Dt+.05,D0+q-.15,D0+q+.025);for(const $t of[.17,W-.405]){Z0(s.ironB,i,j-.031,j+.031,Lt-.049,Lt+.049,D0+$t,D0+$t+.045);const[jt,Xt]=pt(i,j-.028,Lt);Le.push(Jo([[0,0],[.014,0],[.014,.081],[.017,.085],[0,.095]],jt,D0+$t-.02,Xt,10))}for(const $t of[.05,W-.045])Z0(s.ironB,i,j-.034,j+.034,ot-st,ot+st,D0+$t,D0+$t+.045)}const R=Qe,V=D0+2.25;for(const O of[-1,1]){const ot=(kt,nt,xt,Lt,Dt,$t,jt)=>Z0(kt,i,nt,xt,O>0?Lt:-Dt,O>0?Dt:-Lt,$t,jt);ot(s.stucco,R.a0,R.a1+.3,R.hw,R.hw+.3,0,V),ot(s.painted,R.a0,R.a1+.3,R.hw-.04,R.hw+.34,V,V+.07),ot(s.painted,R.a0+.3,R.a1-.3,R.path,R.path+.1,D0,D0+.16);const st=pt(i,O>0?R.a0+.4:R.a1-.4,O*R.hw),rt=pt(i,O>0?R.a1-.4:R.a0+.4,O*R.hw);h.push({p:st,q:rt,n:[-i.cx*O,-i.cz*O],top:V+.05});for(let kt=R.a0+.6;kt<R.a1-.4;kt+=.6){const[nt,xt]=pt(i,kt,O*(R.path+R.hw)/2+O*.05);f.push({x:nt,z:xt,nx:i.cx*O,nz:i.cz*O,width:R.hw-R.path-.12,lane:"garden",s:kt})}}for(const O of[-1,1]){const ot=(kt,nt,xt,Lt,Dt,$t,jt)=>Z0(kt,i,nt,xt,O>0?Lt:-Dt,O>0?Dt:-Lt,$t,jt);ot(s.stucco,y.a0,y.a1+.3,y.hw,y.hw+.3,3.4,6.14),ot(s.painted,y.a0,y.a1+.32,y.hw-.025,y.hw+.32,6.14,6.22),ot(s.stucco,y.a1+.1,y.a1+.3,y.hw+.3,R.hw,0,6.14),ot(s.painted,y.a1+.08,y.a1+.32,y.hw+.32,R.hw,6.14,6.22),ot(s.stucco,R.a0,R.a1+.3,R.hw,R.hw+.3,V+.07,6.14),ot(s.painted,R.a0,R.a1+.3,R.hw-.025,R.hw+.32,6.14,6.22);const st=y.a1-(O>0?.98:1.38),rt=O>0?3.63:3.82;ot(s.timberDark,st-.44,st+.44,y.hw-.055,y.hw,rt,5.25);for(let kt=0;kt<2;kt++){const nt=st-.395+.405*kt;ot(s.shutterG,nt,nt+.385,y.hw-.071,y.hw-.055,rt+.04,5.21)}ot(s.terra,st-.5,st+.5,y.hw-.2,y.hw,rt-.065,rt),s.painted.horizontal(ze(i,st-.5,st+.5,O*y.hw,O*(y.hw-.2)),rt-.065,!1);for(let kt=-4;kt<=4;kt++)ot(s.ironB,st+kt*.11-.009,st+kt*.11+.009,y.hw-.168,y.hw-.15,rt,rt+.88);ot(s.ironB,st-.46,st+.46,y.hw-.18,y.hw-.14,rt+.88,rt+.915);for(const kt of[st-.46,st+.44])ot(s.ironB,kt,kt+.02,y.hw-.14,y.hw,rt+.88,rt+.915)}{const st=(rt,kt,nt,xt,Lt,Dt)=>Z0(rt,i,27.85-xt,27.85+xt,-.52+kt,-.52+nt,Lt,Dt);for(const rt of[-1,1]){const kt=rt*.575;st(s.painted,Math.min(.99*rt,1.54*rt),Math.max(.99*rt,1.54*rt),.14,0,2.56);for(let nt=-3;nt<=3;nt++){const xt=kt+nt*.135;st(s.ironB,xt-.013,xt+.013,.017,.04,2.3)}for(const nt of[.04,2.26])st(s.ironB,kt-.415,kt+.415,.021,nt,nt+.04);if(rt<0)for(let nt=0;nt<6;nt++){const xt=kt-.405+nt*.135;Z0(s.timber,i,27.85+.028,27.85+.075,-.52+xt,-.52+xt+.133,0,2.3)}}st(s.painted,-.16,.16,.14,0,2.3),st(s.painted,-.99,.99,.14,2.3,2.56),L(27.85,-.52,1.27,.575,2.56,.16),Z0(s.painted,i,27.85-1.56,27.85-1.43,-.52+.14,-.52+1.01,0,1.34),Z0(s.stucco,i,27.85-1.56,27.85-.14,-.52+1.01,-.52+1.14,0,1.34)}const B=Gs.find(O=>O.id==="6265201UF1366N_part2");if(B){const[O,ot]=[...B.ring].sort((e0,Zt)=>R0(i,...e0)[0]-R0(i,...Zt)[0]).slice(0,2).sort((e0,Zt)=>R0(i,...e0)[1]-R0(i,...Zt)[1]),st=ot[0]-O[0],rt=ot[1]-O[1],kt=Math.hypot(st,rt),nt=kt/2,xt=ae([(O[0]+ot[0])/2,(O[1]+ot[1])/2],[rt,-st]),Lt=(e0,Zt,l0,I0,z0,X0,N0)=>Z0(e0,xt,Zt,l0,I0,z0,X0,N0),Dt=2.17,$t=1.08,jt=4.22,Xt=5.7,Bt=6.06,x0=2.2;m.push(ps(xt,0,nt,0,jt,$t,Dt,.32)),Lt(s.stucco,.32,x0,-nt,nt,Dt+$t,Bt),s.soffit.horizontal(ze(xt,.32,x0,-$t,$t),Dt+$t,!1),Lt(s.painted,0,.32,-nt,nt,Xt,Bt),Lt(s.painted,-.035,.32,-.083,.083,jt,Xt),Lt(s.painted,-.055,0,-nt,nt,Xt,Xt+.07),Lt(s.painted,-.052,0,-nt,nt,jt-.1,jt),Lt(s.ironB,-.065,0,-.054,.054,3.55,3.92),Lt(s.ironB,-.265,-.065,-.02,.02,3.83,3.87),Lt(s.pane,-.342,-.158,-.092,.092,3.51,3.83),Lt(s.ironB,-.38,-.12,-.13,.13,3.83,3.89),Lt(s.ironB,-.35,-.15,-.1,.1,3.46,3.51);for(const e0 of[-.092,.092])Lt(s.ironB,-.353,-.329,e0-.012,e0+.012,3.51,3.83);for(const e0 of[-1,1]){const Zt=(l0,I0,z0,X0,N0,o0,S0)=>Lt(l0,I0,z0,e0>0?X0:-N0,e0>0?N0:-X0,o0,S0);Zt(s.stucco,.32,x0,$t,nt,0,Dt+$t),Zt(s.painted,0,.32,nt-.16,nt,jt,Xt),Zt(s.timberDark,.12,.32,.083,nt-.16,jt,Xt);for(let l0=0;l0<3;l0++){const I0=(nt-.3)/3,z0=.12+l0*I0;if(l0===2){Zt(s.timberDark,.065,.12,z0,z0+I0-.035,jt+.06,Xt-.065);for(let X0=0;X0<18;X0++){const N0=jt+.092+.074*X0;Zt(s.timber,.043,.065,z0+.023,z0+I0-.058,N0,N0+.042)}}else Zt(s.glass,.1,.12,z0,z0+I0-.035,jt+.06,Xt-.065);l0<2&&Zt(s.timberDark,.085,.1,z0,z0+I0-.035,jt+.67,jt+.703)}}for(const e0 of[-1,1]){const Zt=e0<0?-nt+.16:.083,l0=e0<0?-.083:nt-.16;Lt(s.painted,-.075,.12,Zt,l0,jt,jt+.045),s.painted.horizontal(ze(xt,-.075,0,Zt,l0),jt,!1)}for(let e0=0;e0<16;e0++){const[Zt,l0]=pt(xt,-.589,(e0-7.5)*kt/16),I0=new ts(.074,.012,5,9,Math.PI);I0.rotateY(Math.atan2(-xt.cz,xt.cx)).translate(Zt,Bt-.081,l0),Js.push(I0)}ka(s,{p:ot,d:[-xt.cx,-xt.cz],n:[-xt.ax,-xt.az],len:kt,H:Bt},1.7)}Z0(s.painted,i,R.a1-.032,R.a1+.232,-1.7,R.hw,V,V+.055),z(R.a0,R.a1+.3,-1.7,R.hw),Z0(s.painted,i,R.a1,R.a1+.2,-1.7,R.hw,D0,V),h.push({p:pt(i,y.a0+.2,y.hw),q:pt(i,y.a1-.2,y.hw),n:[-i.cx,-i.cz],top:3.4}),h.push({p:pt(i,y.a1-.2,-y.hw),q:pt(i,y.a0+.2,-y.hw),n:[i.cx,i.cz],top:3.4});const N=[],U=[],$=new L0,at=new L0,ht=(O,ot,st,rt)=>{const[kt,nt]=pt(i,O,ot),xt=new tt(-Math.sign(ot)*i.cx,0,-Math.sign(ot)*i.cz),Lt=new Nn().setFromUnitVectors(new tt(0,1,0),xt),Dt=Jo([[.032,0],[.032,.004],[.026,.007],[.012,.01],[.011,.03]],0,0,0,16);N.push(Dt.applyQuaternion(Lt).translate(kt,D0+st,nt)),N.push(new ia(rt,14,10).translate(kt+.045*xt.x,D0+st,nt+.045*xt.z))};for(const{side:O,along:ot,width:st,height:rt,bays:kt}of wa){const nt=(Bt,x0,e0,Zt,l0,I0,z0)=>Z0(Bt,i,x0,e0,O*B0-Math.max(O*Zt,O*l0),O*B0-Math.min(O*Zt,O*l0),D0+I0,D0+z0),xt=ot-st/2,Lt=ot+st/2,Dt=6.55,$t=Ws/2,jt=kt[0]-$t,Xt=kt[1]+$t;for(const[Bt,x0]of[[0,jt],[kt[0]+$t,xt-.1],[Lt+.1,kt[1]-$t],[Xt,Dt-.44],[Dt+.44,b]])nt(s.painted,Bt,x0,-Za-.06,0,-D0,2.65);nt($,jt,Xt,-.025,.016,-.04,fn),nt(s.painted,xt-.1,Lt+.1,-.3,0,rt+.08,2.65),s.painted.horizontal(ze(i,xt-.1,Lt+.1,O*B0,O*(B0+.27)),D0+rt+.08,!1),nt(s.terra,xt-.1,Lt+.1,-.26,-.025,0,fn);for(const Bt of kt){const x0=Bt-$t,e0=Bt+$t,Zt=Za,l0=fn;nt(s.terra,x0,e0,-Zt-.04,-.025,0,l0);const I0=new Jn;I0.moveTo(-$t,2.1),I0.quadraticCurveTo(0,2.32,$t,2.1),I0.lineTo($t,2.65),I0.lineTo(-$t,2.65),I0.closePath();const z0=new xs(I0,{depth:Zt+.05,bevelEnabled:!1,curveSegments:18}),[X0,N0]=pt(i,Bt,O*B0+Math.min(O,0)*(Zt+.05));z0.applyMatrix4(new Ye().makeBasis(new tt(i.ax,0,i.az),new tt(0,1,0),new tt(i.cx,0,i.cz)).setPosition(X0,D0,N0));const o0=new H0(z0,t.painted);o0.castShadow=o0.receiveShadow=!0,e.add(o0);const S0=O>0&&Bt===kt[1],P0=S0?s.timberDark:s.timber,b0=(M0,W0,V0,it,Ct,Jt,v0)=>nt(M0,Bt+W0,Bt+V0,it-Zt,Ct-Zt,l0+Jt,l0+v0);b0(s.timberDark,-$t,$t,-.07,-.015,0,2.14),b0(s.timberDark,-.415,.415,-.016,.008,.015,1.99);for(const M0 of[-1,1])b0(s.timberDark,M0*.438-.023,M0*.438+.023,-.016,.036,0,2.045),b0(P0,M0*.373-.036,M0*.373+.036,.007,.026,.02,1.98);for(const M0 of[.02,.82,1.9])b0(P0,-.34,.34,.007,.026,M0,M0+.08);for(let M0=0;M0<6;M0++){const W0=-.33+M0*.11,V0=P0.seed;for(const[it,Ct]of[[.1,.82],[.9,1.9]])S0&&(P0.seed=-(Ct-it)),b0(P0,W0,W0+.106,.008,.017,it,Ct);P0.seed=V0}b0(s.glass,-.117,.117,.017,.02,1.23,1.49);for(const M0 of[-.11,0,.11]){const[W0,V0]=pt(i,Bt+M0,O*(B0+Zt-.034));U.push(new uo(.011,.011,.36,10).translate(W0,D0+l0+1.36,V0));for(const v0 of[1.19,1.53]){const[d0,k0]=pt(i,Bt+M0,O*(B0+Zt-.023));Le.push(new ia(.017,10,6).translate(d0,D0+l0+v0,k0))}const[it,Ct]=pt(i,Bt,O*(B0+Zt-.051)),Jt=new Nn().setFromUnitVectors(new tt(0,1,0),new tt(i.ax,0,i.az));U.push(new uo(.01,.01,.36,10).applyQuaternion(Jt).translate(it,D0+l0+1.36+M0,Ct))}if(ht(Bt-.32,O*(B0+Zt-.025),l0+.86,.03),S0)nt(s.terra,Bt-.307,Bt+.307,-.82,-.203,l0,l0+.004);else{nt(s.painted,Bt-.37,Bt+.37,-.82,-.14,l0,l0+.004);const M0=(W0,V0)=>{const it=O*(B0+V0);at.horizontal(ze(i,W0-.035,W0+.035,it-.035,it+.035),D0+l0+.006,!0,(Ct,Jt)=>{const[v0,d0]=R0(i,Ct,Jt);return[.5-O*(v0-W0)/.07,.5+O*(d0-it)/.07]})};for(let W0=0;W0<10;W0++)M0(Bt+(W0-4.5)*.073,.18);for(const W0 of[-1,1])for(let V0=1;V0<=8;V0++)M0(Bt+W0*.3285,.18+V0*.073)}nt(s.coir,Bt-.29,Bt+.29,-.81,-.22,l0+.004,l0+.019),nt(s.painted,x0,x0+.022,-.46,-.38,1.16,1.25)}nt(s.timberDark,xt-.1,Lt+.1,-.25,-.19,fn,rt+.08);for(const Bt of[xt-.1,Lt])nt(s.timberDark,Bt,Bt+.1,-.19,-.135,fn,rt),nt(s.timber,Bt+.016,Bt+.084,-.135,-.128,fn,rt);nt(s.timberDark,xt-.1,Lt+.1,-.19,-.135,rt,rt+.08),nt(s.timber,xt-.084,Lt+.084,-.135,-.128,rt,rt+.064);for(const Bt of[xt,ot]){const x0=Bt+st/2;nt(s.timberDark,Bt+.004,x0-.004,-.19,-.16,fn+.004,rt);for(const[e0,Zt]of[[.12,.79],[.9,rt-.1]]){const l0=(z0,X0)=>{const N0=Bt+.06+z0,o0=x0-.06-z0,S0=e0+z0,P0=Zt-z0,b0=(W0,V0)=>{const[it,Ct]=pt(i,W0,O*(B0+X0));return[it,D0+V0,Ct]},M0=[b0(N0,S0),b0(o0,S0),b0(o0,P0),b0(N0,P0)];return O===1?M0.reverse():M0};let I0=l0(0,.16);for(const[z0,X0]of[[.011,.137],[.019,.137],[.028,.125],[.037,.125],[.052,.153]]){const N0=l0(z0,X0);for(let o0=0;o0<4;++o0){const S0=(o0+1)%4;(z0===.028||z0===.037?s.timber:s.timberDark).quad(I0[o0],I0[S0],N0[S0],N0[o0])}I0=N0}s.timber.quad(I0[0],I0[1],I0[2],I0[3],Bt,e0)}}for(const Bt of[-.042,.042])for(const x0 of[.24,.85,1.81]){const[e0,Zt]=pt(i,ot+Bt,O*(B0+.154));N.push(Jo([[0,0],[.011,.004],[.009,.01],[.009,.049],[.011,.055],[0,.059]],e0,D0+x0-.03,Zt,10))}ht(ot+O*(st/2-.042),O*(B0+.16),.85,.021),nt(s.painted,Dt-.44,Dt+.44,-.3,0,0,.97),nt(s.painted,Dt-.44,Dt+.44,-.3,0,2.08,2.65),s.painted.horizontal(ze(i,Dt-.44,Dt+.44,O*B0,O*(B0+.17)),D0+2.08,!1),nt(s.terra,Dt-.46,Dt+.46,-.25,.065,.96,1),s.terra.horizontal(ze(i,Dt-.46,Dt+.46,O*B0,O*(B0-.065)),D0+.96,!1),nt(s.timberDark,Dt-.44,Dt+.44,-.25,-.17,1,2.08),eo(s,nt,Dt-.44,Dt,1,2.08,-.16,s.timberDark),eo(s,nt,Dt,Dt+.44,1,2.08,-.16,s.timberDark),nt(s.ironB,5.6,5.88,.001,.004,.196,.426);for(const Bt of[5.575,5.876])nt(s.painted,Bt,Bt+.029,0,.019,.17,.45);for(const Bt of[.17,.422])nt(s.painted,5.604,5.876,0,.019,Bt,Bt+.028);for(let Bt=0;Bt<10;Bt++){const x0=.198+.0224*Bt;nt(s.painted,5.604,5.876,.004,.014,x0,x0+.019)}}const _t=new H0(Ln(U),t.ironGreen);_t.name="elena-door-grilles",_t.castShadow=_t.receiveShadow=!0,e.add(_t);const zt=new H0(Ln(N),t.brass);zt.name="elena-brass-knobs",e.add(zt);const Ut=co.signs[0],[Kt,t0]=pt(i,Math.min(Ut.along,g-Ut.width/2-.05),B0);v.push({x:Kt,z:t0,y:D0+Ut.up,nx:-i.cx,nz:-i.cz,text:Ut.text.join(" "),w:Ut.width});const p0=co.hatch;Z0(s.painted,i,p0.along-p0.width/2,p0.along+p0.width/2,B0-.025,B0,p0.up-p0.height/2,p0.up+p0.height/2);const At=new L0;Fr(s,i,co.lantern.along,Cn,At);const[u0,g0]=pt(i,co.lantern.along,0),Nt=new H0(Jo([[0,0],[.018,.006],[.03,.021],[.031,.038],[.016,.067],[.014,.082]],u0,Cn-.386,g0,16),t.ceramicWhite);Nt.name="elena-unlit-globe",e.add(Nt);{const O=pt(i,-.3,B0+.3),ot=pt(i,-.3,-B0-.3),st=ot[0]-O[0],rt=ot[1]-O[1],kt=Math.hypot(st,rt),nt=[st/kt,rt/kt];ka(s,{p:O,d:nt,n:[nt[1],-nt[0]],len:kt,H:u})}{const O=io.gateway,ot=O.opening[1],st=O.thickness/2,rt=new Jn;rt.moveTo(-ot-.16,0),rt.lineTo(-ot,0),rt.lineTo(-ot,O.archSpring),rt.absellipse(0,O.archSpring,ot,O.archCrown-O.archSpring,Math.PI,0,!0,0),rt.lineTo(ot,0),rt.lineTo(ot+.16,0),rt.lineTo(ot+.16,O.top-.13),rt.quadraticCurveTo(0,O.top+.13,-ot-.16,O.top-.13);const kt=new xs(rt,{depth:O.thickness,bevelEnabled:!1,curveSegments:24});kt.rotateY(Math.atan2(Oe.ax,Oe.az));const[nt,xt]=pt(Oe,-st,0);kt.translate(nt,0,xt),m.push(kt);const Lt=new Jn,Dt=O.top-.13;Lt.moveTo(-.98,Dt-.02),Lt.quadraticCurveTo(0,Dt+.27,.98,Dt-.02),Lt.lineTo(.98,Dt+.065),Lt.quadraticCurveTo(0,Dt+.355,-.98,Dt+.065);const $t=new xs(Lt,{depth:.42,bevelEnabled:!1,curveSegments:24}),[jt,Xt]=pt(Oe,-.21,0);$t.rotateY(Math.atan2(Oe.ax,Oe.az)).translate(jt,0,Xt),m.push($t);for(const[o0,S0,P0]of[[-1.75,.28,.38],[-2.15,.28,.38],[-2.9,-.55,.32]]){const b0=P0/2;Z0(s.ironB,Oe,o0-b0,o0+b0,S0-b0,S0+b0,0,.004),Z0(s.rubber,Oe,o0-b0+.011,o0+b0-.011,S0-b0+.011,S0+b0-.011,.004,.007),Z0(s.ironB,Oe,o0-.016,o0+.016,S0-.04,S0+.04,.007,.009)}for(const o0 of O.points){const S0=R0(Oe,o0[0],o0[1])[1],P0=Math.sign(S0),b0=(d0,k0,we,ie,re,U0,Q0)=>Z0(d0,Oe,k0,we,Math.min(ie*P0,re*P0),Math.max(ie*P0,re*P0),U0,Q0);b0(s.stucco,-st,st,ot+.15,Math.abs(S0),0,O.height),b0(s.painted,-st-.025,st+.025,ot+.14,Math.abs(S0),1.99,2.06);for(let d0=0;d0<=8;d0++){const k0=-.9+.091*d0,we=d0===0||d0===8?.018:.009;b0(s.ironG,k0-we,k0+we,ot-.044,ot-.016,.045,1.99)}for(const d0 of[.045,.26,1.01,1.78,1.96])b0(s.ironG,-.92,-.15,ot-.05,ot,d0,d0+.032);for(const d0 of[.23,1.54])b0(s.ironB,-.22,-.1,ot-.06,ot+.04,d0,d0+.07);const M0=P0>0?1.36:1.15;b0(s.painted,.13,8.75,M0,M0+.18,0,P0>0?2.78:1.88),b0(s.painted,.13,8.75,M0-.025,M0+.205,1.87,1.94);const W0=P0>0?2.55:1.02,V0=P0>0?1.62:1.07;b0(s.timberDark,W0,W0+V0,M0-.03,M0,.62,2.02);for(let d0=0;d0<28;d0++)b0(s.timber,W0,W0+V0,M0-.045,M0-.03,.63+d0*.049,.67+d0*.049);b0(s.painted,W0-.065,W0+V0+.065,M0-.22,M0,.51,.6),b0(s.terra,W0-.08,W0+V0+.08,M0-.24,M0,.6,.635);for(let d0=0;d0<=12;d0++){const k0=W0+V0*d0/12;b0(s.ironG,k0-.011,k0+.011,M0-.212,M0-.19,.63,2.07)}for(const d0 of[.7,1.46,2.04]){b0(s.ironG,W0,W0+V0,M0-.22,M0-.18,d0,d0+.028);for(const k0 of[W0,W0+V0])b0(s.ironG,k0-.012,k0+.012,M0-.2,M0,d0,d0+.028)}for(const d0 of[1.3,2.2,4.7,5.6,6.5,7.4])b0(s.painted,d0-.4,d0+.4,.79,M0,0,.31),b0(s.coir,d0-.36,d0+.36,.84,M0-.05,.31,.32);const[it,Ct]=pt(Oe,.16,P0*1.01),[Jt,v0]=pt(Oe,.16,P0*2.38);h.push({p:[it,Ct],q:[Jt,v0],n:[-Oe.ax,-Oe.az],top:2.42,base:1.65})}const Bt=I1.walls.find(o0=>o0.id==="elena-north-corner-patio-wall");for(let o0=0;o0<2;o0++){const S0=Bt.points[o0],P0=Bt.points[o0+1],b0=Math.hypot(P0[0]-S0[0],P0[1]-S0[1]),M0=[(P0[0]-S0[0])/b0,(P0[1]-S0[1])/b0],W0=[M0[1],-M0[0]],V0={p:S0,d:M0,n:W0,H:Bt.height},it=ho(V0);it(s.stucco,o0===1?.012:-.12,b0,-Bt.thickness,0,0,Bt.height),it(s.painted,-.14,b0+.14,-Bt.thickness-.03,.04,Bt.height,Bt.height+.065);const Ct=(Jt,v0=0)=>[S0[0]+Jt*M0[0]+v0*W0[0],S0[1]+Jt*M0[1]+v0*W0[1]];if(o0)nf(s,V0,e,t,r,k1.lamp.out+Bt.thickness/2);else{const{centre:Jt,y:v0,tileW:d0,words:k0,gap:we}=k1.sign,[ie,re]=Ct(Jt-.04);v.push({x:ie,z:re,y:v0,nx:W0[0],nz:W0[1],text:k0.join(" "),w:k0.join("").length*d0+2*we});const U0=Bt.doors[0],Q0=Math.hypot(U0.at[0]-S0[0],U0.at[1]-S0[1]);for(let me=0;me<10;me++){const ue=Q0+U0.width*(me/10-.5);it(s.timberDark,ue,ue+U0.width/10-.003,0,.046,0,U0.height)}it(s.ironB,Q0-.07,Q0-.035,.04,.1,1.07,1.14)}for(const Jt of k1.climbers.filter(v0=>v0.segment===o0))h.push({p:Ct(Jt.from),q:Ct(Jt.to),n:W0,top:Jt.base+Jt.height-.17,base:Jt.base,stemAt:o0===0?.36:void 0})}const x0=Ce.doorWidth/2;Z0(s.painted,p,-2.5/2,Ce.wallWidth/2,-.09,.09,0,Ce.wallHeight+Ce.rise);const e0=s.painted.seed,Zt=s.terra.seed;s.painted.seed=s.terra.seed=-1;for(const o0 of Ce.steps){Z0(s.painted,p,-o0.width/2,o0.width/2,o0.front,o0.back,0,o0.top-.02),Z0(s.painted,p,-o0.width/2+.001,o0.width/2-.001,o0.front+.002,o0.back-.001,o0.top-.02,o0.top-.003);for(let S0=0;S0<6;S0++){const P0=o0.width*(S0/6-.5);Z0(s.terra,p,P0,P0+o0.width/6-.004,o0.front,o0.back-.004,o0.top-.02,o0.top)}}s.painted.seed=e0,s.terra.seed=Zt;{const{height:o0,ring:S0}=Ce.bed,[P0,b0]=Ce.steps,[M0,W0]=R0(p,S0[0][0],S0[0][1]),[V0,it]=R0(p,...pt(oe,0,.92)),Ct=b0.width/2,Jt=P0.width/2+.14,v0=-.18/2,d0=(U0,Q0)=>pt(p,U0,Q0),k0=[d0(Ct,v0),d0(Ct,b0.back),d0(Ct,P0.back),d0(Jt-.003,P0.back),d0(Jt-.003,it-.003),d0(V0,it-.003),d0(V0,v0)],we=(U0,Q0,me)=>s.painted.quad([Q0[0],me,Q0[1]],[U0[0],me,U0[1]],[U0[0],o0,U0[1]],[Q0[0],o0,Q0[1]]);we(k0[1],k0[2],b0.top-.02);for(let U0=2;U0<k0.length-1;U0++)we(k0[U0],k0[U0+1],U0===2?P0.top-.02:-.012);const ie=o0-.06,re=[d0(Jt+.035,W0+.105),d0(Jt+.035,P0.back+.035),d0(M0+.014,P0.back+.035),d0(M0+.014,v0-.11),d0(V0-.06,v0-.11),d0(V0-.06,W0+.105)];s.painted.horizontal(k0,o0,!0,void 0,[re]);for(let U0=0;U0<re.length;U0++)we(re[U0],re[(U0+1)%re.length],ie);s.coir.horizontal(re,ie)}{const{ring:o0,height:S0}=Ce.eastPlanter,[,,[P0],[,b0],[M0]]=o0.map(([U0,Q0])=>R0(p,U0,Q0)),[W0,V0,it]=Ce.steps,Ct=-V0.width/2,Jt=-.18/2,v0=(U0,Q0)=>pt(p,U0,Q0),d0=M0+.12,k0=[v0(Ct,Jt),v0(Ct,it.front),v0(Ct,V0.back-.004),v0(Ct,W0.back),v0(-W0.width/2,W0.back),v0(P0,W0.back),v0(P0,b0+.03),v0(P0-.009,b0+.009),v0(P0-.03,b0),v0(d0,b0),v0(d0,-1.119),v0(M0-.018,-1.119),v0(M0-.018,Jt),v0(-2.5/2,Jt)],we=(U0,Q0,me)=>{for(let ue=0;ue<me;ue++){const[ke,De]=U0[ue],[_e,xo]=U0[(ue+1)%U0.length],Ze=Q0[ue]??-.012;Ze>=S0||s.painted.quad([ke,Ze,De],[_e,Ze,xo],[_e,S0,xo],[ke,S0,De])}};we(k0,[it.top,V0.top-.02,V0.top,W0.top-.02],k0.length-1);const ie=[v0(M0+.1,b0+.12),v0(P0,b0+.12),v0(P0,Jt-.09),v0(M0+.1,Jt-.09)];s.painted.horizontal(k0,S0,!0,void 0,[ie]);const re=S0-.065;we(ie,ie.map(()=>re),ie.length),s.coir.horizontal(ie,re)}{const o0=Ce.rise,S0=o0+Ce.doorHeight,P0=x0-.054,b0=P0-.077,M0=s.timberDark,W0=M0.seed,V0=(U0,Q0,me)=>{const[ue,ke]=pt(p,U0,Q0);return[ue,me,ke]},it=[[o0+.009,o0+.124],[o0+.67,o0+.819],[S0-.168,S0-.079]];Z0(M0,p,-x0,x0,-.098,-.086,o0,S0);for(const[U0,Q0]of[[it[0][1],it[1][0]],[it[1][1],it[2][0]]]){const me=Q0-U0,ue=D0+fn+.1;M0.seed=-me;for(let ke=0;ke<4;ke++){const De=b0*(ke*.5-1),_e=De+b0*.5,xo=(Fe,Ke)=>[ke%2?.106-Fe:Fe,ue+(ke<2?Ke:me-Ke)],Ze=(Fe,Ke,rn,tn,Sn,cn)=>M0.quadUV(V0(Fe,Ke,U0),V0(Fe,Ke,Q0),V0(tn,Sn,Q0),V0(tn,Sn,U0),xo(rn,0),xo(rn,me),xo(cn,me),xo(cn,0));Ze(De,-.098,0,De+.005,-.108,.003),Ze(De+.005,-.108,.003,_e-.005,-.108,.103),Ze(_e-.005,-.108,.103,_e,-.098,.106)}}M0.seed=W0;for(const U0 of[-1,1]){const Q0=(me,ue,ke,De)=>Z0(M0,p,U0>0?me:-ue,U0>0?ue:-me,ke,-.097,o0,De);Q0(b0,P0,-.13,S0-.079),Q0(P0+.009,x0,-.125,S0-.046),Q0(P0+.017,P0+.032,-.142,S0-.061)}Z0(M0,p,-x0,x0,-.125,-.097,S0-.046,S0),Z0(M0,p,-P0-.032,P0+.032,-.142,-.097,S0-.061,S0-.046),M0.horizontal(ze(p,-P0-.032,P0+.032,-.142,-.098),S0-.061,!1);for(const[U0,Q0]of it){const me=(ue,ke,De,_e)=>M0.quadUV(V0(-b0,ke,ue),V0(-b0,_e,De),V0(b0,_e,De),V0(b0,ke,ue),[ue,0],[De,0],[De,2*b0],[ue,2*b0]);me(U0,-.098,U0,-.124),me(U0,-.124,U0+.007,-.13),me(U0+.007,-.13,Q0-.007,-.13),me(Q0-.007,-.13,Q0,-.124),me(Q0,-.124,Q0,-.098)}const Ct=-P0+.041,Jt=o0+.81;Z0(s.ironB,p,Ct-.017,Ct+.017,-.141,-.128,Jt-.126,Jt+.058),Z0(s.ironB,p,Ct-.009,Ct+.009,-.18,-.139,Jt-.009,Jt+.009),Z0(s.ironB,p,Ct-.012,Ct+.079,-.184,-.17,Jt-.009,Jt+.009);const[v0,d0]=pt(p,Ct+.049,-.129),k0=new tt(-p.cx,0,-p.cz),we=new Nn().setFromUnitVectors(new tt(0,1,0),k0),ie=Jo([[.03,0],[.03,.007],[.014,.014],[.013,.03],[.027,.036],[.032,.053],[.025,.071],[0,.079]],0,0,0,16);Le.push(ie.applyQuaternion(we).translate(v0,Jt-.091,d0));for(const U0 of[-x0-Ce.frame.width,x0])Z0(s.painted,p,U0,U0+Ce.frame.width,-.15,.1,0,2.36);Z0(s.painted,p,-x0,x0,-.15,.1,S0,2.36),s.painted.horizontal(ze(p,-x0,x0,-.15,-.125),S0,!1);const re=(U0,Q0,me,ue,ke)=>{const De=xo=>{const Ze=U0*(xo/8-1),Fe=.0275*(1+Math.cos(Math.PI*Ze/U0)),Ke=(rn,tn)=>{const[Sn,cn]=pt(p,Ze,rn);return[Sn,tn+Fe,cn]};return[Ke(Q0-.06,ue),Ke(-Q0,ue),Ke(-Q0,me),Ke(Q0-.06,me)]};let _e=De(0);s.painted.quad(_e[0],_e[1],_e[2],_e[3]);for(let xo=1;xo<=16;xo++){const Ze=De(xo);for(let Fe=ke?0:1;Fe<4;Fe++){const Ke=(Fe+1)%4;s.painted.quad(_e[Fe],Ze[Fe],Ze[Ke],_e[Ke])}_e=Ze}s.painted.quad(_e[3],_e[2],_e[1],_e[0])};re(Ce.frame.copingHalfWidth-.027,.177,2.3,2.346,!1),re(Ce.frame.copingHalfWidth,.205,2.34,2.395,!0)}const l0=I1.walls.find(o0=>o0.id==="cervantes-north-garden-wall-west"),[I0,z0]=l0.points,X0=ae(z0,[I0[0]-z0[0],I0[1]-z0[1]]),N0=Math.hypot(I0[0]-z0[0],I0[1]-z0[1]);Z0(s.painted,X0,0,N0,-.11,.11,0,l0.height+ce),Z0(s.painted,X0,0,N0,-.14,.14,l0.height+ce,l0.height+ce+.065);for(const o0 of[.15,2.6,6.2,9.5,13.8,18.3,21.6,25.2,28.7])h.push({p:pt(X0,o0,-.13),q:pt(X0,o0+2.12,-.13),n:[-X0.cx,-X0.cz],top:2.75,base:1.25});for(const o0 of[-.535,-.175])Z0(s.ironB,oe,-1.015,-.665,o0-.175,o0+.175,0,.004),Z0(o,oe,-1.004,-.676,o0-.164,o0+.164,.004,.006);ko.forEach((o0,S0)=>{const P0=ce*(S0+1)/ko.length,[b0,M0,W0,V0]=ze(oe,o0,ko[S0+1]??vo,.02,.78),it=(Ct,Jt,v0=0)=>s.painted.quad([Ct[0],v0,Ct[1]],[Jt[0],v0,Jt[1]],[Jt[0],P0,Jt[1]],[Ct[0],P0,Ct[1]],0,v0);it(M0,b0),it(V0,W0),it(b0,V0,ce*S0/ko.length),S0===ko.length-1&&it(W0,M0),Z0(o,oe,o0-.016,o0+.095,.01,.78,P0-.043,P0+.004)})}Gd(s,t,e,v,h);const Gt=Ve,w0=6.05;Z0(s.stucco,Gt,Zo,Do,-xe-.3,-xe,0,w0),Z0(s.stucco,Gt,Zo,Do,xe,xe+.3,0,w0),Z0(s.painted,Gt,Zo,Do,-xe,xe,nn,nn+.25),Z0(s.stucco,Gt,Zo,Do,-xe-.3,xe+.3,w0-.2,w0),s.soffit.horizontal(ze(Gt,Zo,Do,-xe,xe),nn,!1),m.push(ps(Gt,Zo-.3,xe+.3,0,w0,xe-.1,ce+1.48,.3)),m.push(ps(Gt,Do-.3,xe+.3,0,w0,1.1,ce+1.73,.3));{const[O,ot]=pt(Gt,3.4,0);Fr(s,Gt,3.4,nn),a.push({x:O,y:nn-.39,z:ot}),r.push({x:O,y:nn-.39,z:ot,hanging:!0});const st=pt(Gt,Zo-.3,-xe-.3),rt=pt(Gt,Zo-.3,xe+.3),kt=rt[0]-st[0],nt=rt[1]-st[1],xt=Math.hypot(kt,nt),Lt=[kt/xt,nt/xt];ka(s,{p:st,d:Lt,n:[-Gt.ax,-Gt.az],len:xt,H:w0});const Dt=pt(Gt,1.68,xe-.01);v.push({x:Dt[0],y:ce+1.74,z:Dt[1],nx:-Gt.cx,nz:-Gt.cz,text:"CALLE MIGUEL 1 19",w:1.04});for(const $t of[-1,1]){const jt=(Xt,Bt,x0,e0,Zt,l0,I0)=>Z0(Xt,Gt,Bt,x0,$t*xe-Math.max($t*e0,$t*Zt),$t*xe-Math.min($t*e0,$t*Zt),ce+l0,ce+I0);jt(s.painted,Zo,7.1,0,.045,0,.14),jt(s.timberDark,2.24,3.96,0,.084,0,2.3),jt(s.painted,2.18,4.02,0,.26,0,.095),jt(s.terra,2.23,3.97,.08,.24,.095,.11);for(const Xt of[2.33,3.11]){jt(s.timber,Xt,Xt+.76,.084,.11,.11,2.22);for(const[Bt,x0]of[[.2,.86],[.97,2.13]])jt(s.timberDark,Xt+.08,Xt+.68,.11,.132,Bt,x0),jt(s.timber,Xt+.11,Xt+.65,.132,.145,Bt+.035,x0-.035)}for(const Xt of[3.02,3.16])jt(s.ironB,Xt,Xt+.034,.11,.19,.92,.98);jt(s.timberDark,5.13,5.91,0,.035,1,2.08);for(let Xt=0;Xt<18;Xt++)jt(s.timber,5.16,5.88,.035,.056,1.04+.055*Xt,1.08+.055*Xt);jt(s.terra,5.08,5.96,0,.13,.96,1)}}{const O=Ko.find(Xt=>Xt.id==="miguel-inner"),ot=O.pts[O.pts.length-2],st=O.pts[O.pts.length-1],rt=ae(ot,[st[0]-ot[0],st[1]-ot[1]]),kt=Math.hypot(st[0]-ot[0],st[1]-ot[1]);m.push(ps(rt,kt-.6,2.6,0,3.6,.85,ce+2,.35));for(const Xt of[-1,1]){const Bt=(Zt,l0,I0,z0,X0,N0,o0)=>Z0(Zt,Ge,l0,I0,Xt>0?z0:-X0,Xt>0?X0:-z0,ce+N0,ce+o0);Bt(s.painted,-.36,qo-.94,1.27,1.55,0,3.4),Bt(s.timberDark,1.08,2.58,1.2,1.275,0,2.25);for(const Zt of[1.14,1.85]){for(const[l0,I0]of[[.12,.84],[.95,2.15]])Bt(s.timber,Zt,Zt+.65,1.18,1.2,l0,I0);Bt(s.ironB,Zt+.53,Zt+.58,1.13,1.19,.89,.95)}Bt(s.painted,1.03,2.63,1.03,1.265,0,.08);const x0=pt(Ge,qo-1,Xt*.54),e0=pt(Ge,qo-1,Xt*1.7);h.push({p:x0,q:e0,n:[-Ge.ax,-Ge.az],top:3.28,base:2.48})}s.soffit.horizontal(ze(Ge,-.35,qo,-1.27,1.27),nn,!1),Z0(s.painted,Ge,-.35,qo,-1.4,1.4,nn,nn+.24);for(const Xt of[2.55,7.35])Fr(s,Ge,Xt,nn);for(const Xt of[-1,1]){const Bt=1.27*Xt,x0=Math.min(Bt,Bt-Xt*.05),e0=Math.max(Bt,Bt-Xt*.05);Z0(s.timberDark,Ge,6.35,7.26,x0,e0,ce,ce+2.14);for(let Zt=0;Zt<3;Zt++)Z0(s.timber,Ge,6.43,7.18,x0-.02,e0+.02,ce+.16+Zt*.63,ce+.71+Zt*.63)}m.push(ps(Ge,qo-1.18,1.55,0,4,1.05,ce+1.68,.24));const nt=pt(rt,kt-.6,2.6),xt=pt(rt,kt-.6,-2.6),Lt=xt[0]-nt[0],Dt=xt[1]-nt[1],$t=Math.hypot(Lt,Dt),jt=[Lt/$t,Dt/$t];ka(s,{p:nt,d:jt,n:[jt[1],-jt[0]],len:$t,H:3.6})}const s0=(O,ot)=>{const[st,rt]=R0(oe,O,ot);return st>-.95&&st<4.3&&rt<0},Yt=(O,ot)=>Ii(c,O,ot),r0=(O,ot)=>Go(Mo[1],O,ot,.35)||Go(Mo[2],O,ot,.35)||Go(Mo[3],O,ot,.35)||Go(Mo[0],O,ot,.1);for(const O of Ko){let ot=0;for(let st=0;st+1<O.pts.length;st++){const rt=O.pts[st],kt=O.pts[st+1],nt=Math.hypot(kt[0]-rt[0],kt[1]-rt[1]),xt=[(kt[0]-rt[0])/nt,(kt[1]-rt[1])/nt];for(const Lt of[-1,1]){const Dt=[-xt[1]*Lt,xt[0]*Lt],$t=.3;let jt=null,Xt=null;const Bt=e0=>{if(jt===null)return;const Zt=jt,l0=e0,I0=rt[0]+xt[0]*((Zt+l0)/2)+Dt[0]*(O.hw+.06),z0=rt[1]+xt[1]*((Zt+l0)/2)+Dt[1]*(O.hw+.06),X0=qc(I0,z0);if(O.id==="cervantes"&&Lt>0&&(st===2||st===1&&Zt>nt-1.3)){jt=null;return}if(O.id==="cervantes"&&st===1&&Lt<0&&Math.abs(l0-12.6)<.01&&Zt<11.28){const N0=(Jt,v0,d0)=>[rt[0]+xt[0]*Jt+Dt[0]*v0,d0,rt[1]+xt[1]*Jt+Dt[1]*v0],o0=[[Zt,.75,.87,X0+.2],[11.28,.75,.87,X0+.2],[12.01,.785,.92,.014],[12.29,.86,.95,.014],[12.34,.911,.946,.014]].map(([Jt,v0,d0,k0])=>[N0(Jt,v0,0),N0(Jt,d0,0),N0(Jt,v0,k0),N0(Jt,d0,k0)]),[S0,P0,b0,M0]=o0[0];s.painted.quad(P0,S0,b0,M0);for(let Jt=1;Jt<o0.length;Jt++){const[v0,d0,k0,we]=o0[Jt-1],[ie,re,U0,Q0]=o0[Jt];s.painted.quad(v0,ie,U0,k0),s.painted.quad(re,d0,we,Q0),s.painted.quad(we,k0,U0,Q0)}const[W0,V0,it,Ct]=o0[o0.length-1];s.painted.quad(W0,V0,Ct,it),jt=null;return}if(O.id==="cervantes"&&st===2){const N0=(S0,P0,b0)=>[rt[0]+xt[0]*S0+Dt[0]*P0,b0,rt[1]+xt[1]*S0+Dt[1]*P0],o0=[Zt,...Zt<vo&&l0>vo?[vo]:[],l0];for(let S0=1;S0<o0.length;S0++){const P0=o0[S0-1],b0=o0[S0],M0=.18+ce*Math.min(1,P0/vo),W0=.18+ce*Math.min(1,b0/vo),V0=Lt>0?.75:.87,it=1.62-V0;s.painted.quad(N0(P0,V0,M0),N0(P0,it,M0),N0(b0,it,W0),N0(b0,V0,W0)),s.painted.quad(N0(P0,V0,0),N0(P0,V0,M0),N0(b0,V0,W0),N0(b0,V0,0)),s.painted.quad(N0(b0,it,0),N0(b0,it,W0),N0(P0,it,M0),N0(P0,it,0))}jt=null;return}s.painted.obox(I0,z0,xt[0],xt[1],l0-Zt,.12,0,X0+.2),jt=null},x0=e0=>{if(Xt===null)return;const Zt=Xt,l0=e0;if(l0-Zt>.5){const I0=O.front+.13,z0=rt[0]+xt[0]*((Zt+l0)/2)+Dt[0]*I0,X0=rt[1]+xt[1]*((Zt+l0)/2)+Dt[1]*I0,N0=st===2&&Lt<0&&Math.abs(Zt-4.2)<.01&&l0===nt,o0=O.id==="cervantes"&&(N0||Xr(z0,X0))?Fo([s.stucco.idx,s.painted.idx]):void 0,S0=1.85;s.stucco.obox(z0,X0,xt[0],xt[1],l0-Zt,.26,-.02,S0),s.painted.obox(z0,X0,xt[0],xt[1],l0-Zt+.02,.32,S0,S0+.06),s.painted.obox(z0,X0,xt[0],xt[1],l0-Zt,.2,S0+.06,S0+.12),o0==null||o0();const P0=[rt[0]+xt[0]*Zt+Dt[0]*O.front,rt[1]+xt[1]*Zt+Dt[1]*O.front],b0=[rt[0]+xt[0]*l0+Dt[0]*O.front,rt[1]+xt[1]*l0+Dt[1]*O.front];h.push({p:P0,q:b0,n:[-Dt[0],-Dt[1]],top:S0+.1})}Xt=null};for(let e0=0;e0<nt;e0+=$t){const Zt=e0+$t/2,l0=rt[0]+xt[0]*Zt+Dt[0]*(O.hw+.06),I0=rt[1]+xt[1]*Zt+Dt[1]*(O.hw+.06);let z0=!Yt(l0,I0)&&!r0(l0,I0);for(const k0 of Ko)k0!==O&&cs(k0,l0,I0).d<k0.hw+.1&&(z0=!1);for(const k0 of Mo)Go(k0,l0,I0,.05)&&(z0=!1);l0>ne.x0&&l0<ne.x1&&I0>ne.z0&&I0<ne.z1&&(z0=!1);const X0=O.id==="pool-link"||O.id==="elena-north"&&Zt<a2+8.8,N0=O.id==="cervantes"&&Lt>0&&Math.abs(R0(p,l0,I0)[0])<.72,o0=O===c2||O===R1&&(ot+Zt>27.4||ot+Zt<(Lt>0?18.6:10)),S0=O.id==="cervantes"&&Lt<0&&s0(l0,I0);(N0||X0||o0||S0)&&(z0=!1);const P0=O.id==="cervantes"&&Xr(l0,I0);z0&&!P0&&jt===null&&(jt=e0),(!z0||P0)&&Bt(e0);const b0=rt[0]+xt[0]*Zt+Dt[0]*(O.front+.15),M0=rt[1]+xt[1]*Zt+Dt[1]*(O.front+.15);let W0=!Yt(b0,M0)&&!r0(b0,M0)&&!lc(b0,M0,.3);for(const k0 of Ko)k0!==O&&cs(k0,b0,M0).d<k0.front+.05&&(W0=!1);Math.hypot(b0+145.08,M0-52.69)<3.3&&(W0=!1),(o0||S0||X0||O.id==="elena-north"&&Lt>0&&Zt>33||O.id==="cervantes"&&Lt>0&&ot+Zt>12.5)&&(W0=!1),W0&&Xt===null&&(Xt=e0),W0||x0(e0);const V0=(O.hw+.15+O.front)/2,it=rt[0]+xt[0]*Zt+Dt[0]*V0,Ct=rt[1]+xt[1]*Zt+Dt[1]*V0,[Jt,v0]=R0(oe,it,Ct);!(Jt>-.8&&Jt<4.2&&v0<-.7&&v0>-3)&&z0&&!Yt(it,Ct)&&!lc(it,Ct,.1)&&Math.round(Zt/$t)%2===0&&f.push({x:it,z:Ct,nx:Dt[0],nz:Dt[1],width:O.front-O.hw-.2,lane:O.id,s:ot+Zt})}Bt(nt),x0(nt)}ot+=nt}}s.painted.obox((ne.x0+ne.x1)/2,ne.z1+.1,1,0,ne.x1-ne.x0,.2,0,.5),Td(s),n3(s),a3(e,t);const Ht=(O,ot,st=!0,rt="")=>{if(!O.vertexCount)return;const kt=new H0(O.build(),ot);kt.castShadow=st,kt.receiveShadow=!0,kt.name=rt,e.add(kt)};Ht($,q0({key:"elena-sill",surface:`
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
}`}),!0,"elena-whitewash"),Ht(At,q0({key:"elena-pendant-glass",transparent:!0,physical:!0,params:{transparent:!0,depthWrite:!1,side:lo},surface:`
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
}`}),!1,"elena-pendant-glass"),Ht(n,m2(),!0,"eva-whitewash"),Od(s),mf(s),Ht(X5(s),Z5(),!0,"north-pool-north-patios"),Ht(Vr(s,!0),q0({key:"np-awning-blue-stripes",params:{side:lo},surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  float t = uv.x/.087;
  float span = max(.001, fwidth(t));
  vec2 edge = t + vec2(-.5,.5)*span;
  vec2 woven = .16*floor(edge) + min(fract(edge),vec2(.16));
  float stripe = mix((woven.y-woven.x)/span,.16,smoothstep(.55,1.,span));
  s.albedo = mix(vec3(.014,.076,.262),vec3(.905,.88,.807),stripe)*(.93+.14*fbm2(uv*4.));
  s.rough = .85;
  return s;
}`}),!0,"np-awning-blue-stripes"),Ht(Vr(s),q0({key:"np-awning-grey",params:{side:lo},surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  // Linear reflectance of the model's #8e8e8a fabric.
  s.albedo = vec3(.270,.270,.254)*(.92+.16*fbm2(uv*4.));
  s.rough = .85;
  return s;
}`}),!0,"np-awning-grey"),Ht(Vr(s,!1,!0),q0({key:"np-awning-white",params:{side:lo},surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  // Linear reflectance of the model's #efece2 fabric.
  s.albedo = vec3(.863,.839,.761)*(.92+.16*fbm2(uv*4.));
  s.rough = .85;
  return s;
}`}),!0,"np-awning-white"),Ht(s.stucco,t.stucco,!0,"stucco"),Ht(s.painted,t.painted,!0,"painted"),Ht(s.glass,t.glass,!1,"glass"),Ht(s.timber,t.timber,!0,"timber"),Ht(s.timberDark,t.timberDark,!0,"timberDark"),Ht(s.ironG,t.ironGreen,!0,"ironG"),Ht(s.ironB,t.ironBlack,!0,"ironB"),Ht(s.terra,t.terracotta,!0,"terra"),Ht(s.eaveClay,t.pot,!0,"eave-course"),Ht(s.roof,t.roof,!0,"roof"),Ht(s.soffit,t.painted,!1,"soffit"),Ht(s.lantern,t.lanternPane,!1,"lantern"),Ht(s.pane,t.lanternPane,!1,"lantern-panes");{const O=new ia(.032,12,8);for(const ot of a){const st=new H0(O,t.bulb);st.position.set(ot.x,ot.y,ot.z),st.scale.set(1,1.35,1),e.add(st)}}if(Le.length){const O=new H0(Ln(Le),t.ironBlack);O.castShadow=!0,O.receiveShadow=!0,O.name="lantern-iron",e.add(O)}if(Js.length){const O=new H0(Ln(Js),t.terracotta);O.castShadow=!0,O.receiveShadow=!0,O.name="tile-mouths",e.add(O)}Ht(o,t.junctionStone,!0,"elena-inserts"),Ht(at,Xd(),!1,"elena-lion-border"),Ht(s.ceramic,t.ceramicBlue,!1,"ceramic"),Ht(s.awning,t.awning,!0,"awnings"),Ht(s.shutterG,t.timberGreen,!0,"shutters-green"),Ht(s.coir,t.coir,!1,"doormats"),Ht(s.hose,t.hose,!0,"hose"),Ht(s.rubber,t.rubber,!1,"rubber");for(const[O,ot]of m.entries()){const st=new H0(ot,O<2?t.painted:t.stucco);st.castShadow=!0,st.receiveShadow=!0,e.add(st)}return{group:e,masses:c,lanterns:r,climbers:h,beds:f,signs:v,bulbs:a}}function bf(){return{stucco:li(),stuccoWarm:li(new j0(1,.97,.92),"stuccoWarm"),painted:b5(),glass:S5(),timber:h1(new j0(.3,.15,.07),"timber"),timberDark:h1(new j0(.16,.085,.045),"timberDark"),timberBench:h1(new j0(.11,.07,.045),"timberBench"),ironGreen:sc(new j0(.035,.085,.055),"ironGreen"),ironBlack:sc(new j0(.018,.018,.02),"ironBlack"),terracotta:M5(),rubber:k5(),roof:z5(),leaves:Ir("leaves",.72),bracts:Ir("bracts",.6),fronds:Ir("fronds",.5),bark:L1(),palmBark:L1(new j0(.24,.19,.13),"palmbark"),pot:I5(),ceramicBlue:F1(null,new j0(.55,.62,.78),"ceramicBlue"),ceramicWhite:F1(null,new j0(.8,.8,.76),"ceramicWhite"),coping:_5(),steel:T5(),poolTile:q5(),awning:P5(),lantern:hi(7),lanternPane:D5(),bulb:hi(55),foliageCore:G5(),brass:A5(),lawnLime:q0({key:"elena-rim",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float grain = vnoise(wp*185.);
  float mottling = fbm2(wp.xz*13.+wp.y*5.);
  s.albedo = vec3(.89,.87,.83)*(.95+.05*mottling+.03*grain);
  s.rough=.91;
  s.height=.00075*grain+.0011*mottling;
  return s;
}`}),junctionStone:q0({key:"elena-aggregate",surface:f2+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  // IMG_2286/2355/2540. Only the three H3 nosings have this worn
  // edge. The two flush lids and E1 aggregate are separate below.
  float footprint = max(length(dFdx(wp)),length(dFdy(wp)));
  vec2 offset = wp.xz - vec2(${oe.ox},${oe.oz});
  vec2 axis = vec2(${oe.ax},${oe.az});
  float across = dot(offset,vec2(-axis.y,axis.x));
  float course = floor(wp.y*5.+.5);
  float station = course < 1.5 ? ${ko[0]} : (course < 2.5 ? ${ko[1]} : ${ko[2]});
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
}`}),lawn:q0({key:"elena-turf",uniforms:{uPoolPlan:{value:s2()}},surface:`
${n2}
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  // D2's sightline skirts sit 4 cm above the water behind the ground.
  // The red mask stops short of the wall to support the bullnose at
  // grade. Below it that 27.5 mm overlap leaves grass inside the basin.
  // Cut the hidden turf back under the North rim only.
  if (abs(wp.y + 0.12) < 0.001) {
    bool middle = wp.z > 82.;
    vec3 plan = readPool(wp.xz, middle);
    if (plan.r > .5 || (!middle && plan.b > .33)) discard;
  }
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
}`}),cushion:Vs(new j0(.72,.68,.6),"cushion"),lounger:Vs(new j0(.75,.74,.72),"loungerframe"),lifeRing:Vs(new j0(.75,.12,.06),"lifering"),lifeRingWhite:Vs(new j0(.8,.8,.78),"liferingw"),soil:Vs(new j0(.12,.08,.05),"soil"),timberGreen:h1(new j0(.035,.11,.06),"timberGreen"),coir:j5(),hose:Vs(new j0(.03,.22,.06),"hose"),soilMound:W5()}}const pc=.104,Ba=.287,C2=.066;function yf(t,o,e){const{water:n,id:s}=o,a=new L0,r=new L0,h=new L0;h.horizontal(n,i5);const f=n.map(([v,w],l)=>{const[c,d]=n[(l+n.length-1)%n.length],[i,u]=n[(l+1)%n.length],b=Math.hypot(u-d,i-c);return(x,g)=>[v+(u-d)*x/b,g,w-(i-c)*x/b]});let p=0;for(let v=0;v<n.length;v++){const w=(v+1)%n.length,l=f[v],c=f[w],d=p+Math.hypot(n[v][0]-n[w][0],n[v][1]-n[w][1]);r.quadUV(l(0,-.4),c(0,-.4),c(0,0),l(0,0),[p,-.4],[d,-.4],[d,0],[p,0]);const i=[[0,-.018],[-.032,-.012],[-.042,.006],[-.034,.023],[-.02,.03],[.06,.002],[.063,0]];for(let u=1;u<i.length;u++){const b=i[u-1],x=i[u];a.quadUV(l(...b),c(...b),c(...x),l(...x),[p,0],[d,0],[d,.03],[p,.03])}p=d}for(const[v,w,l]of[[r,e.poolTile,"mosaic"],[a,e.coping,"coping"],[h,E5(o),"water"]]){const c=new H0(v.build(),w);c.name=s+"-"+l,c.receiveShadow=!0,c.castShadow=l==="coping",t.add(c)}}function Mf(){const t=q0({key:"north-pool-steel",uniforms:{uCourtSkyGain:K0.uSkyGain,uCourtSun:K0.uSunIntensity},surface:`
uniform float uCourtSkyGain;
uniform float uCourtSun;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  s.albedo = vec3(.791,.823,.839);
  s.metal = .88;
  s.rough = .25+.06*vnoise(wp*40.);
  // Dark contact under the rolled edge and at the post seat.
  s.ao = .52+.48*smoothstep(.001,.012,abs(wp.y));
  return s;
}`}),o=t.onBeforeCompile;return t.onBeforeCompile=function(e,n){o.call(this,e,n),e.fragmentShader=e.fragmentShader.replace("#include <lights_fragment_end>",`
#if defined(USE_ENVMAP) && defined(RE_IndirectSpecular)
  {
    vec3 r = inverseTransformDirection(reflect(-geometryViewDir,geometryNormal),viewMatrix);
    float blur = .5*material.roughness;
    // Looking down from the pool edge, the cream apron gives way to
    // darker water toward the centre. Keep the transition broad.
    vec2 inward = normalize(vec2(-176.66,20.09)-vPWorld.xz);
    float basin = smoothstep(.06,.67,dot(inward,r.xz));
    vec3 deck = vec3(.62,.54,.43)*(.87+uSunColor*uCourtSun*max(0.,uSunDir.y)*RECIPROCAL_PI);
    vec3 ground = mix(deck,vec3(.18,.48,.56),basin);
    // Approximate 6 m eaves across a 13 m opening, with hedge below.
    float eave = (6.-vPWorld.y)/13.;
    float plaster = smoothstep(.11-blur,.11+blur,r.y);
    vec3 bank = mix(vec3(.08,.11,.065),vec3(1.65,1.56,1.40),plaster);
    vec3 court = mix(ground,bank,smoothstep(-.08-blur,-.08+blur,r.y));
    float sky = smoothstep(eave-blur,eave+blur,r.y);
    float dry = smoothstep(-.16,-.02,vPWorld.y);
    radiance = mix(radiance,mix(court,radiance*uCourtSkyGain,sky),dry*uBounce);
  }
#endif
#include <lights_fragment_end>`)},t}function kf(t,o,e=t.steel){const n=new no;n.name="pool-gardens";const s=[];for(const i of o)yf(n,i,t);const a=[],r=[],h=i=>i.id==="north"?r:a,f=(i,u,b=.022)=>{const x=new ls(u.map(M=>new tt(...M))),g=new hs(x,u.length*7,b,10,!1);return i.push(g),g},p=(i,u,b)=>{if(i===r){const x=[[.07,0],[.07,.003],[.068,.006],[.066,.007],[.063,.013],[.056,.024],[.05,.027],[.032,.027],[.028,.028],[.018,.028]];i.push(new Z1(x.map(([g,M])=>new Me(g,M)),24).translate(u,0,b));return}i.push(new uo(.055,.07,.028,16).translate(u,.014,b))};function v(i,u,b,x){const[g,M]=x,z=b[0]-u[0],k=b[1]-u[1],m=Math.hypot(z,k);let y=[];for(const I of[-1,1]){const[T,E]=I<0?u:b,_=g+z*I/2,A=M+k*I/2;p(i,T,E);const G=f(i,[[T,0,E],[T,.59,E],[(T+_)/2,.79,(E+A)/2],[_,.56,A],[_,-.96,A]]);i===r&&I<0&&(y=G.parameters.path.getSpacedPoints(G.parameters.tubularSegments)),s.push({x:T,z:E,r:.09})}const P=i===r?[-.22,-.48,-.74]:[-.12,-.44,-.76];for(const I of P){let T=g,E=M;if(i===r){const _=y.findIndex(W=>W.y<=I),A=y[_-1],G=y[_],D=A.clone().lerp(G,(I-A.y)/(G.y-A.y));T=D.x+z/2,E=D.z+k/2}i.push(new Yo(m,.028,.1).rotateY(-Math.atan2(k,z)).translate(T,I,E))}}for(const i of o)for(const u of i.ladders??[])v(h(i),...u);for(const i of o){const{steps:u}=i;if(!u)continue;const{start:[b,x],forward:[g,M]}=u;for(const z of[-.35,.35]){const k=(y,P)=>[b+y*g-z*M,P,x+y*M+z*g],m=k(-.35,0);p(h(i),m[0],m[2]),f(h(i),[m,k(-.35,.68),k(-.21,.86),k(.12,.8),k(.95,.39),k(1.11,.21),k(1.11,-.74)]),s.push({x:m[0],z:m[2],r:.08})}}for(const[i,u]of o.flatMap(b=>b.showers??[]))p(a,i,u),f(a,[[i,0,u],[i,1.8,u],[i-.03,1.99,u],[i-.19,2.13,u],[i-.33,2.13,u],[i-.36,2.09,u]],.024),a.push(new uo(.031,.068,.046,20).translate(i-.36,2.07,u)),a.push(new uo(.027,.03,.07,16).rotateZ(Math.PI/2).translate(i-.041,1.04,u)),s.push({x:i,z:u,r:.07});const w=[],l=[];for(const[i,u]of o.flatMap(b=>b.covers??[]))w.push(new uo(.14,.14,.008,48).translate(i,.004,u)),l.push(new uo(.012,.012,.003,12).translate(i+.08,.009,u));for(const[i,u]of o.flatMap(b=>b.drains??[])){const b=new L0;b.box(i-.19,0,u-.19,i+.19,.006,u+.19),w.push(b.build()),l.push(new uo(.15,.15,.006,48).translate(i,.009,u));for(const x of[.054,.079,.104,.129])a.push(new ts(x,.004,6,48).rotateX(Math.PI/2).translate(i,.013,u));for(let x=0;x<4;x++)a.push(new Yo(.27,.005,.008).rotateY(x*Math.PI/4).translate(i,.014,u));a.push(new uo(.042,.042,.01,24).translate(i,.015,u))}for(const[i,u]of[[w,t.coping],[l,t.ironBlack]]){if(!i.length)continue;const b=new H0(Ln(i),u);b.receiveShadow=!0,n.add(b)}const c=[],d=[];for(const i of o)for(const[u,b]of i.rings??[]){const{centre:x}=i,g=h(i),M=Math.atan2(x[0]-u,x[1]-b);p(g,u,b),g.push(new uo(.025,.031,1.23,12).translate(u,.615,b));const z=k=>k.translate(0,0,pc).rotateY(M).translate(u,.92,b);g.push(new Yo(.042,.04,.21).rotateY(M).translate(u+.08*Math.sin(M),1.135,b+.08*Math.cos(M))),c.push(z(new ts(Ba,.064,14,56)));for(let k=0;k<4;k++)d.push(z(new ts(Ba,C2,14,6,.32).rotateZ(k*Math.PI/2-.16))),d.push(z(new ts(.351,.006,6,16,Math.PI/2).rotateZ(k*Math.PI/2)));s.push({x:u,z:b,r:.13})}for(const[i,u]of[[a,t.steel],[r,e],[c,t.lifeRing],[d,t.lifeRingWhite]]){if(!i.length)continue;const b=new H0(Ln(i),u);b.castShadow=b.receiveShadow=!0,n.add(b)}return{group:n,obstacles:s}}const zf=(rs.rings??[]).map(([t,o])=>{const e=Math.atan2(rs.centre[0]-t,rs.centre[1]-o),n=Math.sin(e),s=Math.cos(e);return{x:t+pc*n,z:o+pc*s,ax:s,az:-n}});function Gi(t,o){const e=C2+.2;for(const n of zf){const s=t-n.x,a=o-n.z;if(Math.max(Math.abs(s),Math.abs(a))>=Ba+e)continue;const r=Ue(s*n.ax+a*n.az,-Ba,Ba),h=s-r*n.ax,f=a-r*n.az,p=Math.hypot(h,f);if(p>=e)continue;if(p===0)return[t,o];const v=(e+1e-6)/p-1;return[t+h*v,o+f*v]}}function Sf(t){const o=Mf(),{group:e,obstacles:n}=kf(t,[rs,or],o);Pf({group:e,obstacles:n},t,o);const s=new L0;s.box(-.535,0,-.435,.535,.046,.435),s.box(-.55,.046,-.45,.55,.51,.402),s.box(-.55,.046,.402,.55,.14,.45),s.box(-.55,.482,.402,.55,.51,.45);for(const v of[-.55,.48])s.box(v,.14,.402,v+.07,.482,.45);s.box(-.575,.51,-.475,.575,.555,.475),s.box(-.56,.555,-.46,.56,.57,.46);const a=Math.cos(.42),r=Math.sin(.42);for(let v=0;v<9;v++){const w=.159+.038*v,l=i=>[[-.007,-.021],[-.007,.021],[.007,.021],[.007,-.021]].map(([u,b])=>[i,w+a*u-r*b,.4275+r*u+a*b]),c=l(-.481),d=l(.481);for(let i=0;i<4;i++){const u=(i+1)%4;s.quad(c[i],d[i],d[u],c[u])}}const h=q0({key:"north-pump",uniforms:{uApronSun:K0.uSunIntensity},surface:`
uniform float uApronSun;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  float px = length(fwidth(wp));
  float grain = (vnoise(wp*145.)-.5)*(1.-smoothstep(.003,.011,px));
  float wash = fbm3(wp*8.);
  float toe = 1.-smoothstep(.015,.086,wp.y+.022*(wash-.5));
  s.albedo = mix(vec3(.85,.838,.81),vec3(.58,.53,.45),toe)
    * (.969+.059*wash+.055*grain);
  s.rough = .41+.13*wash+.08*grain+.14*toe;
  s.height = .00012*grain;
  s.ao = .57+.43*smoothstep(.0,.058,wp.y);
  return s;
}`}),f=h.onBeforeCompile;h.onBeforeCompile=function(v,w){f.call(this,v,w),v.fragmentShader=v.fragmentShader.replace("#include <lights_fragment_end>",`
    {
      vec3 n = inverseTransformDirection(geometryNormal,viewMatrix);
      float coverage = mix(.73,.45,smoothstep(.04,.57,vPWorld.y));
      float lower = .5*(1.-n.y)*coverage;
      vec3 incident = vec3(2.45,2.55,2.75)+.64*uSunColor*uApronSun*max(0.,uSunDir.y);
      vec3 stone = vec3(.81,.73,.60)*incident;
      iblIrradiance += uBounce*lower*max(vec3(0.),stone-.6*uGroundBounce);
    }
    #include <lights_fragment_end>`)};const p=new H0(s.build(),h);return p.position.set(-171.28,0,19.6),p.rotation.y=J0.degToRad(40.1),p.castShadow=p.receiveShadow=!0,e.add(p),n.push({x:-171.28,z:19.6,r:.72}),{group:e,obstacles:n}}function Pf(t,o,e){const n=[],s=(d,i,u,b=0)=>new uo(d,d,u-i,16).translate(0,(i+u)/2,b);n.push(new uo(.075,.085,.018,16).translate(0,.009,0),s(.032,1.04,1.12),new uo(.022,.016,.065,16).rotateX(Math.PI/2).translate(0,1.08,.0525),new hs(new ls([new tt(0,.36,.02),new tt(0,.36,.1),new tt(0,.35,.118),new tt(0,.31,.13)]),10,.012,10,!1));const a=new ts(.19,.024,16,28,Math.PI).rotateY(Math.PI/2).translate(0,2.02,.19),r=new Z1([new Me(.05,1.9),new Me(.058,1.9),new Me(.048,1.94),new Me(.026,1.98),new Me(.024,1.98)],20).translate(0,0,.38),h=Ln([s(.024,.015,2.02),a,s(.024,1.97,2.02,.38),r]),f=s(.052,1.895,1.901,.38);for(const d of oo.showers.filter(i=>i.id.startsWith("np-shower-north-"))){const[i,u]=d.at,b=new no,x=J0.degToRad(d.id==="np-shower-north-w"?-27:27),g=new H0(Ln([...n,h.clone().rotateY(x)]),e),M=new H0(f.clone().rotateY(x),o.ironBlack);for(const z of[g,M])z.castShadow=z.receiveShadow=!0,b.add(z);b.name=d.id,b.position.set(i,0,u),b.rotation.y=J0.degToRad(d.turn),t.group.add(b),t.obstacles.push({x:i,z:u,r:.085})}const p=oo.hatches.find(d=>d.id==="np-east-deck-hatch"),[v,w]=p.size,l=q0({key:"north-hatch",params:{polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2},surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  vec2 q = (uv-.5)*vec2(${v},${w});
  vec2 edge = vec2(${v},${w})*.5-abs(q);
  float rim = min(edge.x,edge.y);
  // The short end strip continues through both corners in IMG_3169.
  bool endStrip = edge.x < .076;
  float along = endStrip ? q.y : q.x;
  float across = endStrip ? edge.x : edge.y;
  float px = max(.0001,length(fwidth(q)));
  // IMG_3169. Small transverse slots run in rows. Average the void
  // fraction once individual slots become smaller than a pixel.
  float gap = abs(fract(along/.024)-.5)*.024;
  float row = abs(fract((across-.008)/.009)-.5)*.009;
  // At an oblique angle the rows can merge while the long bars are
  // still distinct. Integrate each axis independently, including corners.
  vec2 footprint = max(abs(dFdx(q)),abs(dFdy(q)));
  vec2 axes = endStrip ? footprint.yx : footprint;
  float bars = mix(1.-smoothstep(.007,.010,gap),.7083,smoothstep(.005,.014,axes.x));
  float rows = mix(1.-smoothstep(.001,.003,row),.4444,smoothstep(.0018,.005,axes.y));
  float slot = bars*rows;
  slot *= smoothstep(.005,.009,rim)*(1.-smoothstep(.067,.071,across));
  float seam = 1.-smoothstep(.0015,.0015+px,abs(rim-.077));
  float grit = mix(vnoise2(q*140.),.5,smoothstep(.003,.012,px));
  // Pale mortar border around a single piece of banded stone. The
  // grain direction and mineral colours are estimated from the corner.
  vec2 strata = vec2(q.x+.4*q.y,q.y-.4*q.x);
  float band = fbm2(strata*vec2(5.,16.)+.8*fbm2(q*7.));
  float vein = 1.-smoothstep(.006,.025+px,abs(band-.49));
  vec3 stone = mix(vec3(.46,.42,.39),vec3(.77,.75,.72),smoothstep(.18,.80,band));
  stone = mix(stone,vec3(.84,.81,.75),.65*vein);
  float chips = vnoise2(strata*vec2(39.,75.)+band*2.);
  float calcite = smoothstep(.58,.79,chips+.13*grit);
  stone = mix(stone,vec3(.90,.86,.79),.45*calcite*(1.-smoothstep(.009,.027,px)));
  stone = mix(vec3(.68,.56,.40)*(.85+.3*chips),stone,smoothstep(.125,.132,rim+.009*grit));
  s.albedo = mix(vec3(.84,.83,.77),stone,smoothstep(.076,.079,rim))
    *(.91+.17*grit)*(1.-.88*slot)*(1.-.76*seam);
  s.rough = .83;
  s.height = .0007*grit-.002*slot-.002*seam+.0006*vein;
  return s;
}`}),c=new H0(new _1(v,w).rotateX(-Math.PI/2),l);c.name=p.id,c.rotation.y=J0.degToRad(p.turn),c.position.set(p.at[0],0,p.at[1]),c.receiveShadow=!0,t.group.add(c)}const If=`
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
}`,_f=`
layout(location = 1) out highp vec4 gNormal;
uniform vec3 uSunColor; uniform float uGain;
varying float vLit; varying float vFade;
void main(){
  vec2 c = gl_PointCoord - 0.5;
  float a = smoothstep(0.5, 0.1, length(c));
  if (vLit < 0.5 || a < 0.01) discard;
  gl_FragColor = vec4(uSunColor * uGain * a * vFade, 1.0);
  gNormal = vec4(0.0);
}`;function Af(t){const o=new no;o.name="motes";const e=[];for(const s of t){const a=new Float32Array(s.n*3),r=new Float32Array(s.n*4);for(let d=0;d<s.n;d++)r[d*4]=Math.random(),r[d*4+1]=Math.random(),r[d*4+2]=Math.random(),r[d*4+3]=Math.random();const h=new Ro;h.setAttribute("position",new Vc(a,3)),h.setAttribute("aSeed",new Vc(r,4));const f=s.a1-s.a0,p=s.c1-s.c0,v=new bc({vertexShader:If,fragmentShader:_f,uniforms:{uTime:K0.uTime,uSunColor:K0.uSunColor,tShadow:{value:null},uShadowMat:{value:new Ye},uBoxMin:{value:new tt(0,s.y0,0)},uBoxSize:{value:new tt(f,s.y1-s.y0,p)},uPx:{value:800},uBias:{value:.001},uGain:{value:1.6}},blending:bl,depthWrite:!1,transparent:!0}),w=new yl(h,v);w.frustumCulled=!1;const[l,c]=pt(s.f,s.a0,s.c0);w.matrixAutoUpdate=!1,w.matrix.makeBasis(new tt(s.f.ax,0,s.f.az),new tt(0,1,0),new tt(s.f.cx,0,s.f.cz)),w.matrix.setPosition(l,0,c),w.renderOrder=20,o.add(w),e.push(v)}return{group:o,bind:(s,a)=>{const r=s.shadow.map;for(const h of e)h.uniforms.tShadow.value=r?r.texture:null,h.uniforms.uShadowMat.value.copy(s.shadow.matrix),h.uniforms.uPx.value=a,h.uniforms.uBias.value=Math.abs(s.shadow.bias)*1.5+3e-4,h.visible=!!r}}}async function Gf(t,o,e){const n=new no;n.name="world";const s=bf(),a=()=>new Promise(q=>setTimeout(q,0));o(.05,"Laying the terracotta");const r=y5(F5(V5)),h=new H0(B3(w2),r);h.receiveShadow=!0,h.name="ground",n.add(h);{const q=new Ro,j=[[1,No,-B0,.12],[co.level.rampLength,No,.12,B0],[No,Te.a1,-Te.hw,Te.hw],[Qe.a0,Qe.a1+.3,-1.7,Qe.hw]],L=[],R=[];for(const[N,U,$,at]of j){const ht=L.length/3;for(const[_t,zt]of[[N,$],[U,$],[U,at],[N,at]]){const[Ut,Kt]=pt(E0,_t,zt);L.push(Ut,D0,Kt)}R.push(ht,ht+2,ht+1,ht,ht+3,ht+2)}if(q.setAttribute("position",new Se(L,3)),q.setAttribute("normal",new Se(L.map((N,U)=>U%3===1?1:0),3)),q.setAttribute("uv",new Se(new Array(L.length/3*2).fill(0),2)),q.setIndex(R),q.computeVertexNormals(),q.getAttribute("normal").getY(0)<0){for(let N=0;N<R.length;N+=3)[R[N+1],R[N+2]]=[R[N+2],R[N+1]];q.setIndex(R),q.computeVertexNormals()}const B=new H0(q,r);B.receiveShadow=!0,n.add(B)}await a();const f=new L0,p=(q,j,L,R,V,B,N=B)=>{const U=($,at,ht)=>{const[_t,zt]=pt(q,$,at);return[_t,ht,zt]};f.quad(U(j,R,B),U(j,V,B),U(L,V,N),U(L,R,N))},v=-1.075;p(oe,0,vo,v,.02,0,ce);const[w,l]=pt(oe,0,v),[c,d]=pt(oe,vo,v),i=[-oe.cx,0,-oe.cz];f.tri(f.vertex([w,0,l],i,0,0),f.vertex([c,ce,d],i,vo,ce),f.vertex([c,0,d],i,vo,0)),ko.forEach((q,j)=>p(oe,q,ko[j+1]??vo,.02,.78,ce*(j+1)/ko.length)),n.add(Pd(s,r)),n.add(O3(s)),n.add($3(s,r)),n.add(X3(s,e.foliageDensity)),n.add(id(s)),n.add(kd(s)),p(oe,vo,Oi,-1.12,1.12,ce);const u=(q,j=!1)=>{const L=N=>R0(oe,...pt(Ve,N,q))[1],R=j?Do:(-1.12-L(0))/(L(1)-L(0)),[V,B]=pt(Ve,R,q);return[V,ce+(j?.001:0),B]};f.quad(u(-xe),u(xe),u(xe,!0),u(-xe,!0)),p(Bo,0,de.end,-.64,de.across[0],0,.5),de.risers.forEach((q,j)=>p(Bo,q+gs,de.risers[j+1]??de.end,de.across[0],de.across[1],.5*(j+1)/de.risers.length)),n.add(Id(s));const b=Ko.find(q=>q.id==="miguel-inner");for(let q=1;q<b.pts.length;q++){const[j,L]=b.pts[q-1],[R,V]=b.pts[q],B=ae([j,L],[R-j,V-L]);p(B,-.07,Math.hypot(R-j,V-L)+.07,-1.15,1.15,ce+5e-4*q)}const x=(q,j)=>{const[L,R]=pt(Ge,-.35,q);if(j)return[L,ce+.002,R];const B=(-1.5-R0(Xe,L,R)[1])/(Ge.ax*Xe.cx+Ge.az*Xe.cz);return[L+Ge.ax*B,ce,R+Ge.az*B]};f.quad(x(-1.27,!0),x(1.27,!0),x(1.27,!1),x(-1.27,!1)),r2.draw(f);const g=new H0(f.build(),r);g.receiveShadow=!0,g.name="cervantes-upper-lane",n.add(g),o(.2,"Raising the walls");const M=xf(s);M.signs.push(...ih),n.add(M.group),n.add(C5(s,e.foliageDensity,!1)),await a(),o(.45,"Filling the pools");const z=Sf(s);n.add(z.group);const k=Fd(s,M);n.add(k.group),await a();const m=[...z.obstacles,...k.obstacles],y=(q,j)=>{if(Q5(q,j))return!1;const[L,R]=R0(E0,q,j);if(L>=Te.a1-.34&&L<=Qe.a1&&Math.abs(R)<Qe.hw)return!1;const V=L>No-.55?1.15:B0;let B=L>=-1.38&&L<Te.a1-.34&&Math.abs(R)<V-.22;if(tc(L,R,.22)&&(B=!0),L>=0&&L<Te.a1&&Math.abs(R)<B0&&!B)return!1;for(const p0 of Ko){const At=cs(p0,q,j);At.d<=p0.hw-.05&&At.s>=p0.walk[0]&&At.s<=p0.walk[1]&&(B=!0)}if(!B)for(const p0 of Mo)Go(p0,q,j,-.22)&&(B=!0);!B&&q>ne.x0+.25&&q<ne.x1&&j>ne.z0+.25&&j<ne.z1-.25&&(B=!0),!B&&q>-137.65&&q<-119.7&&j>85.8&&j<99.3&&(B=W1(q,j)||q>-137.58+Math.max(0,j-89.43)*.45&&q<-121&&j>86.3&&j<98),td(q,j)&&(B=!0);const[N,U]=R0(e1,q,j);N>=-.56&&N<ms-.22&&Math.abs(U)<.31&&(B=!0);const[$,at]=R0(Bo,q,j);if($>=0&&$<de.end&&(at<-.6||at>de.across[1])&&Math.abs(at)<1.4||$>2.4&&$<3.7&&Math.abs(at)>.61&&Math.abs(at)<1.4||(B=Ql(q,j)||Jh(q,j)||ti(q,j)||(sh(q,j)??B),Ll(q,j)||!B&&!Rl(q,j))||q<-181&&j>9&&j<25.3&&(We(q,j,ui)||$o(q,j,ui)<.25)||j>89&&j<101&&q<-134&&q>-140&&(We(q,j,cc)||$o(q,j,cc)<.22))return!1;const[ht,_t]=R0(Ge,q,j);if(ht>qo-1.39&&ht<qo-.78&&Math.abs(_t)>.8&&Math.abs(_t)<1.8||ht>-.78&&ht<.1&&Math.abs(_t)>.63&&Math.abs(_t)<1.9)return!1;const[zt,Ut]=R0(Oe,q,j);if(zt>-1&&zt<.4&&Math.abs(Ut)>.51&&Math.abs(Ut)<3.9)return!1;const[Kt,t0]=R0(Ve,q,j);if(Math.abs(Kt-Do+.15)<.36&&Math.abs(t0)>.9&&Math.abs(t0)<xe+.3||Kt>Zo-.48&&Kt<Zo+.15&&Math.abs(t0)>1.14&&Math.abs(t0)<1.94||a5(q,j,.38)||s5(q,j,.38)||Gi(q,j))return!1;for(const p0 of m)if(Math.hypot(q-p0.x,j-p0.z)<p0.r+.2)return!1;return!0};o(.6,"Training the bougainvillea");const P=$d(s,M,e.foliageDensity,(q,j,L)=>lc(q,j,L),k.balls);n.add(P.group);const I=U5(P.group,s,e.foliageDensity);for(const q of P.obstacles)m.push(q);await a();const T=[];for(const q of M.lanterns.filter(j=>j.hanging)){const j=new Ml(16761993,1.3,6.5,2);j.position.set(q.x,q.y-.9,q.z),j.castShadow=!1,n.add(j),T.push(j)}const E=[];{const[q,j]=pt(E0,No/2,0);E.push([q,j,E0.ax,E0.az,No/2,B0,Cn,2.4]);const[L,R]=pt(Ve,(Do+Zo)/2,0),[V,B]=pt(Ge,qo/2,0);E.push([V,B,Ge.ax,Ge.az,qo/2,1.27,nn,1.5]),E.push([L,R,Ve.ax,Ve.az,(Do-Zo)/2,xe,nn,2.2])}pa("covered passages",E.length,K0.uCoverA.value.length),E.forEach((q,j)=>{K0.uCoverA.value[j].set(q[0],q[1],q[2],q[3]),K0.uCoverB.value[j].set(q[4],q[5],q[6],q[7])});const _=E.map(q=>({cx:q[0],cz:q[1],ax:q[2],az:q[3],halfLen:q[4]+1.2,halfWidth:q[5]+.2,height:q[6]+.2,density:.2}));{const q=Te.a0,j=Qe.a1,[L,R]=pt(E0,(q+j)/2,0);_.push({cx:L,cz:R,ax:E0.ax,az:E0.az,halfLen:(j-q)/2,halfWidth:Te.hw+.2,height:3.6,density:.18})}pa("shaft air boxes",_.length,qe.air);const A=(q,j)=>{for(const L of E){const R=q-L[0],V=j-L[1],B=R*L[2]+V*L[3],N=-R*L[3]+V*L[2];if(Math.abs(B)<L[4]&&Math.abs(N)<L[5]+.1)return Math.min(1,(L[4]-Math.abs(B))/2)}return 0},G=(q,j)=>{for(const V of v2.mats){const B=q-V.x,N=j-V.z,U=Math.cos(V.angle),$=Math.sin(V.angle);if(Math.abs(U*B+$*N)<V.along&&Math.abs(-$*B+U*N)<V.across)return"pebble"}const[L,R]=R0(E0,q,j);if(tc(L,R)&&Math.abs(R)>B0)return"tile";if(L>0&&L<1.65&&R>.12&&R<B0)return"rubber";for(const V of Mo)if(Go(V,q,j)&&V.kind===2)return"glaze";if(ti(q,j)&&Ki(q,j)[0]>=.15)return"tile";if(W1(q,j)||j>85&&q>-139)return"deck";for(const V of Ko)if(cs(V,q,j).d<V.hw&&V.kind===2)return"glaze";return"tile"},D=Af([{f:E0,a0:.2,a1:No,c0:-B0+.05,c1:B0-.05,y0:D0+.1,y1:Cn-.1,n:1400},{f:E0,a0:No,a1:Qe.a1,c0:-1.7,c1:Qe.hw,y0:D0+.1,y1:3.3,n:1600}]);n.add(D.group),t.add(n),o(1,"Ready");const W=[...P.emitters,{x:oc[0],z:oc[1],kind:"pool"},{x:ec[0],z:ec[1],kind:"pool"}];return{group:n,sections:I,mats:s,arch:M,walkable:y,slide:Gi,groundY:qc,surfaceAt:G,coverAt:A,airs:_,lights:T,emitters:W,motes:D}}const Tf=2.1,Ti=3.8,Ef=.75;class qf{constructor(o){m0(this,"x",0);m0(this,"z",0);m0(this,"yaw",0);m0(this,"pitch",0);m0(this,"eye",1.62);m0(this,"y",0);m0(this,"vx",0);m0(this,"vz",0);m0(this,"phase",0);m0(this,"crouchT",0);m0(this,"yawVel",0);m0(this,"dip",0);m0(this,"lastGround",0);m0(this,"onStep",null);m0(this,"speed",0);this.env=o}teleport(o,e,n,s,a){this.x=o,this.z=e,this.yaw=n*Math.PI/180,this.pitch=s*Math.PI/180,this.vx=this.vz=0,this.lastGround=this.env.groundY(o,e),this.y=a!==void 0?a-this.eye:this.lastGround}update(o,e,n){var k,m,y;this.yaw+=e.lookDX,this.pitch=Math.max(-1.35,Math.min(1.35,this.pitch-e.lookDY)),this.yawVel=this.yawVel*.85+e.lookDX/Math.max(o,.001)*.15;const s=e.crouch?1:0;this.crouchT+=(s-this.crouchT)*Math.min(1,o*8);const a=e.crouch?Ef:e.run?Ti:Tf,r=Math.sin(this.yaw),h=-Math.cos(this.yaw),f=Math.cos(this.yaw),p=Math.sin(this.yaw);let v=r*e.move.y+f*e.move.x,w=h*e.move.y+p*e.move.x;const l=Math.hypot(v,w);l>1&&(v/=l,w/=l);const c=v*a,d=w*a,i=l>.01?7:9;this.vx+=(c-this.vx)*Math.min(1,o*i),this.vz+=(d-this.vz)*Math.min(1,o*i);const u=this.x,b=this.z,x=Math.max(1,Math.ceil(Math.hypot(this.vx,this.vz)*o/.08));for(let P=0;P<x;P++){const I=this.vx*o/x,T=this.vz*o/x,E=this.x+I,_=this.z+T;if(this.env.walkable(E,_)){this.x=E,this.z=_;continue}const A=(m=(k=this.env).slide)==null?void 0:m.call(k,E,_);A&&this.env.walkable(...A)?[this.x,this.z]=A:this.env.walkable(E,this.z)?(this.x=E,this.vz*=.5):this.env.walkable(this.x,_)?(this.z=_,this.vx*=.5):(this.vx*=.2,this.vz*=.2)}const g=Math.hypot(this.x-u,this.z-b);this.speed=o>0?g/o:0;const M=this.env.groundY(this.x,this.z);Math.abs(M-this.lastGround)>.05&&(this.dip=Math.min(.05,this.dip+.025)),this.lastGround=M,this.y+=(M-this.y)*Math.min(1,o*10),this.dip*=Math.exp(-o*7);const z=this.phase;this.phase+=g*(e.run?2.15:2.6),Math.floor(z/Math.PI)!==Math.floor(this.phase/Math.PI)&&this.speed>.3&&((y=this.onStep)==null||y.call(this,this.speed))}apply(o,e,n){const s=this.eye-(this.eye-1.05)*this.crouchT,a=e,r=Math.min(1,this.speed/Ti),h=Math.abs(Math.sin(this.phase))*(.022+.03*r)*a*Math.min(1,this.speed/.6),f=Math.sin(this.phase)*.012*a*Math.min(1,this.speed/.6),p=Math.sin(n*1.6)*.004*a,v=Math.cos(this.yaw),w=Math.sin(this.yaw);o.position.set(this.x+v*f,this.y+s+h+p-this.dip*a,this.z+w*f),o.rotation.order="YXZ";const l=J0.clamp(-this.yawVel*.012,-.05,.05)*a+Math.sin(this.phase*.5)*.004*a*r;o.rotation.set(this.pitch+Math.sin(n*.9)*.002*a,-this.yaw,l)}}function Ei(t,o,e=!1){const n=Math.floor(t.sampleRate*o),s=t.createBuffer(2,n,t.sampleRate);for(let a=0;a<2;a++){const r=s.getChannelData(a);let h=0,f=0,p=0;for(let v=0;v<n;v++){const w=Math.random()*2-1;e?(h=.99765*h+w*.099,f=.963*f+w*.2965,p=.57*p+w*1.0526,r[v]=(h+f+p+w*.1848)*.18):r[v]=w}}return s}function qi(t,o,e){const n=Math.floor(t.sampleRate*o),s=t.createBuffer(2,n,t.sampleRate);for(let a=0;a<2;a++){const r=s.getChannelData(a);for(let h=0;h<n;h++){const f=h/t.sampleRate;r[h]=(Math.random()*2-1)*Math.pow(1-f/o,3)*.5}for(const h of e){const f=Math.floor((h+a*.0031)*t.sampleRate);f<n&&(r[f]+=.6*(1-h/o))}}return s}class Df{constructor(o){m0(this,"ctx",null);m0(this,"master");m0(this,"dry");m0(this,"wetIn");m0(this,"wetOut");m0(this,"passageSend");m0(this,"courtSend");m0(this,"noise");m0(this,"pink");m0(this,"cicadas",[]);m0(this,"pools");m0(this,"poolGain");m0(this,"poolPanner");m0(this,"outside");m0(this,"nextSong",0);m0(this,"nextVoice",0);m0(this,"birds");m0(this,"whistle");m0(this,"enabled",!0);this.pools=o.filter(e=>e.kind==="pool"),this.birds=o.filter(e=>e.kind==="cicada")}start(){if(!this.enabled)return;if(this.ctx){this.ctx.state!=="running"&&this.ctx.resume();return}const o=window.AudioContext||window.webkitAudioContext;if(!o)return;const e=new o;this.ctx=e,e.resume(),this.noise=Ei(e,3),this.pink=Ei(e,6,!0);const n=e.createBiquadFilter();n.type="highpass",n.frequency.value=36;const s=e.createDynamicsCompressor();s.threshold.value=-18,s.ratio.value=3,this.master=e.createGain(),this.master.gain.value=0,this.master.gain.setTargetAtTime(.9,e.currentTime,.18),this.master.connect(n).connect(s).connect(e.destination),this.dry=e.createGain(),this.dry.connect(this.master),this.outside=e.createGain(),this.outside.connect(this.dry),this.wetIn=e.createGain(),this.wetOut=e.createGain(),this.wetOut.gain.value=.5,this.wetOut.connect(this.master);const a=e.createConvolver();a.buffer=qi(e,.75,[.009,.018,.027,.041,.055]);const r=e.createConvolver();r.buffer=qi(e,1.3,[.03,.07]),this.passageSend=e.createGain(),this.courtSend=e.createGain(),this.passageSend.gain.value=0,this.courtSend.gain.value=.25,this.wetIn.connect(this.passageSend).connect(a).connect(this.wetOut),this.wetIn.connect(this.courtSend).connect(r).connect(this.wetOut),e.listener.positionY.value=1.6,this.beds()}setEnabled(o){o&&!this.enabled&&this.ctx&&(this.nextSong=this.ctx.currentTime+.6),this.enabled=o,this.ctx&&this.master.gain.setTargetAtTime(o?.9:0,this.ctx.currentTime,.1)}loop(o,e=1){const n=this.ctx.createBufferSource();return n.buffer=o,n.loop=!0,n.playbackRate.value=e,n.loopStart=Math.random()*.5,n.start(0,Math.random()*o.duration),n}panner(o,e,n,s=3,a=1.2){const r=this.ctx.createPanner();return r.panningModel="HRTF",r.distanceModel="inverse",r.refDistance=s,r.rolloffFactor=a,r.positionX.value=o,r.positionY.value=e,r.positionZ.value=n,r}beds(){const o=this.ctx;{const e=this.loop(this.pink,1),n=o.createBiquadFilter();n.type="bandpass",n.frequency.value=1400,n.Q.value=.4;const s=o.createGain();s.gain.value=.016;const a=o.createOscillator();a.frequency.value=.07;const r=o.createGain();r.gain.value=.009,a.connect(r).connect(s.gain),a.start(),e.connect(n).connect(s).connect(this.outside)}for(const[e,n,s]of[[-214,8.3,.67],[-75,11.8,.84]]){const a=o.createBiquadFilter();a.type="lowpass",a.frequency.value=750,a.Q.value=-3;const r=o.createGain();r.gain.value=.037;const h=o.createOscillator();h.frequency.value=1/n;const f=o.createGain();f.gain.value=.022,h.connect(f).connect(r.gain);const p=o.createGain();p.gain.value=420,h.connect(p).connect(a.frequency),h.start(),this.loop(this.pink,s).connect(a).connect(r).connect(this.panner(e,0,250,85,.35)).connect(this.outside)}this.trees(this.birds);{const e=this.loop(this.noise,.5),n=o.createBiquadFilter();n.type="bandpass",n.frequency.value=600,n.Q.value=3,this.poolGain=o.createGain(),this.poolGain.gain.value=0;const s=o.createOscillator();s.frequency.value=.6;const a=o.createGain();a.gain.value=300,s.connect(a).connect(n.frequency),s.start(),this.poolPanner=this.panner(0,0,0,4.5,1.1),e.connect(n).connect(this.poolGain).connect(this.poolPanner).connect(this.dry)}this.whistle=o.createPeriodicWave([0,0,0,0],[0,1,.085,.025]),this.nextSong=o.currentTime+.65}trees(o){const e=this.ctx,n=[];for(const s of o)n.every(a=>Math.hypot(a.x-s.x,a.z-s.z)>12)&&n.push(s);for(const s of n.slice(0,7)){const a=this.loop(this.noise,1),r=e.createBiquadFilter();r.type="bandpass",r.frequency.value=4200+Math.random()*2500,r.Q.value=6;const h=e.createGain();h.gain.value=0;const f=e.createOscillator();f.type="square",f.frequency.value=55+Math.random()*60;const p=e.createGain();p.gain.value=.5,f.connect(p).connect(h.gain),f.start();const v=e.createGain();v.gain.value=0;const w=this.panner(s.x,3.5,s.z,2.5,1.4);a.connect(r).connect(h).connect(v).connect(w),w.connect(this.dry),w.connect(this.wetIn),this.cicadas.push({g:v,p:w,x:s.x,z:s.z})}}add(o){const e=o.filter(n=>n.kind==="cicada");this.birds.push(...e),this.pools.push(...o.filter(n=>n.kind==="pool")),this.ctx&&this.trees(e)}song(o,e){const n=this.ctx,s=this.nextVoice;this.nextVoice=1-s;const a=this.birds.filter(w=>{const l=Math.hypot(o-w.x,e-w.z);return l>5&&l<17}),r=a[Math.floor(Math.random()*a.length)]??this.birds[0];if(!r){this.nextSong=1/0;return}const h=this.panner(r.x,4.4,r.z,8,.65);h.connect(this.outside);const f=.91+Math.random()*.18;let p=n.currentTime+.04;const v=(w,l,c,d,i)=>{const u=n.createOscillator();u.setPeriodicWave(this.whistle);const b=w*(.9+Math.random()*.2);u.frequency.setValueAtTime(l*f,p),u.frequency.exponentialRampToValueAtTime(c*f,p+b*.32),u.frequency.exponentialRampToValueAtTime(d*f,p+b*.86),u.frequency.exponentialRampToValueAtTime(d*f*.92,p+b);const x=n.createGain();x.gain.setValueAtTime(0,p);const g=i*(2+Math.random()*.5);x.gain.linearRampToValueAtTime(g,p+.012),x.gain.exponentialRampToValueAtTime(g*.65,p+b*.62),x.gain.linearRampToValueAtTime(0,p+b),u.connect(x).connect(h),u.start(p),u.stop(p+b),p+=b+.008+Math.random()*.014};if(!s)v(.19,1740,2310,2100,.021),v(.1,2040,1790,1590,.016),p+=.08+Math.random()*.12,v(.13,1470,1690,2590,.019),Math.random()<.7&&v(.15,2610,2490,1780,.014);else{v(.095,2980,3550,2460,.012),p+=.1;const w=3+Math.floor(Math.random()*4);for(let l=0;l<w;l++){const c=3420-l*95;v(.062,c,c*1.15,c*.75,.012-l*.001)}}this.nextSong=p+2.2+Math.random()*4.8}step(o,e,n){if(!this.ctx||!this.enabled)return;const s=this.ctx,a=s.currentTime,r=s.createBufferSource();r.buffer=this.noise;const h=s.createBiquadFilter(),f=s.createBiquadFilter(),p=s.createGain(),v=(n?.4:1)*(.5+Math.min(.5,e/5))*(.94+Math.random()*.12);let w=.06;switch(o){case"glaze":h.type="bandpass",h.frequency.value=3200,h.Q.value=1.5,w=.09;break;case"pebble":h.type="bandpass",h.frequency.value=2200,h.Q.value=.6,w=.12;break;case"rubber":h.type="lowpass",h.frequency.value=320,h.Q.value=.7,w=.08;break;case"deck":h.type="bandpass",h.frequency.value=1500,h.Q.value=1,w=.05;break;default:h.type="bandpass",h.frequency.value=2400,h.Q.value=1.1,w=.06}if(f.type="peaking",f.frequency.value=350,f.gain.value=8,p.gain.setValueAtTime(0,a),p.gain.linearRampToValueAtTime(.32*v,a+.004),p.gain.exponentialRampToValueAtTime(.001,a+w),r.playbackRate.value=.94+Math.random()*.12,r.connect(h).connect(f).connect(p),p.connect(this.dry),p.connect(this.wetIn),r.start(a,Math.random()*2,w+.02),o==="pebble")for(let l=1;l<3;l++){const c=s.createBufferSource();c.buffer=this.noise;const d=s.createGain();d.gain.setValueAtTime(0,a+l*.025),d.gain.linearRampToValueAtTime(.12*v,a+l*.025+.003),d.gain.exponentialRampToValueAtTime(.001,a+l*.025+.04),c.connect(h),c.connect(d).connect(this.dry),c.start(a+l*.025,Math.random()*2,.05)}}update(o,e,n,s,a,r){if(!this.ctx)return;const h=this.ctx,f=h.listener,p=h.currentTime;f.positionX&&(f.positionX.setTargetAtTime(o,p,.05),f.positionY.setTargetAtTime(e,p,.05),f.positionZ.setTargetAtTime(n,p,.05),f.forwardX.setTargetAtTime(Math.sin(s),p,.05),f.forwardY.value=0,f.forwardZ.setTargetAtTime(-Math.cos(s),p,.05),f.upX.value=0,f.upY.value=1,f.upZ.value=0),this.passageSend.gain.setTargetAtTime(.9*a,p,.3),this.courtSend.gain.setTargetAtTime(.25*(1-a),p,.3),this.cicadas.forEach((l,c)=>{const d=Math.max(0,Math.sin(r*(.09+c*.013)+c*2.1));l.g.gain.setTargetAtTime(.019*d*d*(1-.6*a),p,.5)});let v=1/0,w;for(const l of this.pools){const c=Math.hypot(o-l.x,n-l.z);c<v&&(v=c,w=l)}w&&(this.poolPanner.positionX.value=w.x,this.poolPanner.positionZ.value=w.z),this.poolGain.gain.setTargetAtTime(.08*Math.max(0,1-v/14),p,.4),this.outside.gain.setTargetAtTime(1-a*.59,p,.32),this.enabled&&p>=this.nextSong&&this.song(o,n)}}const L2=ae([-100.46,74.56],[45.08,-26.42]),Yn=(t,o)=>pt(L2,t,o),nu=(t,o)=>R0(L2,t,o),jf={x0:-125,x1:-46,z0:38,z1:154};function Ys(t,o,e,n,s,a,r){const[h,f]=Yn(n,s);return{id:t,label:o,photo:"IMG_"+e,x:h,z:f,yaw:a,pitch:r,fov:62,note:"Provisional · separate from pool, Jorge and Picasso"}}const F2=[Ys("E2","Eva · east lawn",2336,-11.96,0,59.6,-11),Ys("E2A","Eva · pool gate",2504,.045,0,239.6,-12),Ys("E2B","Eva · bench",2727,38.4,0,235,-20),Ys("E2C","Teodoro · inland",2493,0,40,329.6,-15),Ys("E2D","Eva · paving",2732,18.8,0,218,-45),Ys("E2E","Teodoro · gardens",2235,0,78,329.6,-12)],[x1,Di]=Ri.find(t=>t.id==="jorge").points,Wf=ae([x1[0],x1[1]],[Di[0]-x1[0],Di[1]-x1[1]]),Wa=(t,o)=>pt(Wf,t,o),Rf={x0:-140,x1:-15,z0:100,z1:198};function Xs(t,o,e,n,s,a,r,h){const[f,p]=Wa(n,s);return{id:t,label:o,photo:"IMG_"+e,x:f,z:p,yaw:a,pitch:r,fov:62,note:h}}const N2=[Xs("J2","Jorge · bench",2182,117,0,240,-12,"Private thresholds opposite the bench"),Xs("J2A","Jorge · west",2697,1,0,60,-8,"Flagstones and gateway"),Xs("J2B","Teodoro · turn",2234,97,0,254,-19,"Drain and octagon branch"),Xs("J2C","Guillermo · inland",2773,136.16,1.6,330,-14,"Squares into octagons"),Xs("J2D","Guillermo · seaward",2823,136.16,-6,150,-16,"Return to the junction, truncated south of Jorge"),Xs("J2E","Jorge · planter",2230,111,0,39,-32,"Reverse diagnostic of the first brick sill")],Cf=[{id:"L3",label:"South pool · Dalí ramp",photo:"IMG_2294",x:-120.92,z:216.71,yaw:58,pitch:-5},{id:"L3C",label:"Open court",photo:"IMG_2980",x:-107.1,z:208,yaw:58,pitch:-9},{id:"L3R",label:"Return to Dalí",photo:"IMG_2978",x:-94.2,z:200,yaw:238,pitch:-7},{id:"L3D",label:"Clover deck",photo:"IMG_3033",x:-91,z:197,yaw:17,pitch:-9},{id:"L3P",label:"Palm and sea",photo:"IMG_2188",x:-91,z:173,yaw:175,pitch:-6},{id:"L3S",label:"Lawn from Paseo",photo:"IMG_2349",x:-75.69,z:202.94,yaw:316,pitch:-3}].map(t=>({...t,fov:62,ev:.7,time:"midday",note:"Provisional south garden sightline"})),Lf=[{id:"B3",label:"Barraka · approach",photo:"IMG_2616",x:30.45,z:99.8,yaw:132,pitch:-13,fov:62,ev:.85,note:"Estimated paving join to the green aisle"},{id:"B3A",label:"Barraka · planter",photo:"IMG_2346",x:32.3,z:102.56,yaw:92,pitch:-14,fov:62,ev:.85,note:"Two planted tiers with the cooking boat beyond"},{id:"B3B",label:"Beach · return",photo:"IMG_2615",x:45,z:117.25,yaw:315,pitch:-9,fov:62,ev:.85,note:"Reverse diagnostic from the sand beside the restaurant"},{id:"B3C",label:"Beach · sea",photo:"IMG_2347",x:41.7,z:113.51,yaw:139,pitch:-20,fov:62,ev:.85,note:"Estimated timber end and sea sightline"},{id:"B3D",label:"Barraka · frontage",photo:"IMG_2604",x:11,z:117.39,yaw:59,pitch:-5,fov:62,ev:.85,note:"Paseo, verge and awnings"}],Ff={x0:-130,x1:49,z0:90,z1:245},V2=[{id:"P2",label:"Dalí · inside",photo:"IMG_2297",x:-120.7,z:230,yaw:229,pitch:-6,fov:62,note:"Closed pedestrian gate and mesh return"},{id:"P2A",label:"Dalí · apron",photo:"IMG_2297",x:-125.6,z:234.7,yaw:42,pitch:-10,fov:65,note:"Reverse of the parking view, outside the gate"},{id:"P2B",label:"Paseo · east",photo:"IMG_2350",x:-110.38,z:231.98,yaw:48,pitch:-7,fov:60,note:"Sandstone wall and timber edge toward Guillermo"},{id:"P2C",label:"Paseo · west",photo:"IMG_2352",x:-84.83,z:213.65,yaw:231,pitch:-8,fov:62,note:"Return to the Dalí apron"},{id:"P2D",label:"Guillermo · paseo",photo:"IMG_2766",x:-1.6,z:132.5,yaw:255,pitch:-8,fov:68,note:"Private gate and flush crossing"},{id:"P2E",label:"Guillermo · lawn",photo:"IMG_2602",x:-7.3,z:131.3,yaw:133,pitch:-4,fov:62,note:"Reverse view from inside the closed gate"},{id:"P2F",label:"Picasso · mouth",photo:"IMG_2613",x:28.7,z:97.4,yaw:314,pitch:-27,fov:62,note:"Grate at the lane handoff"},...Lf,...Cf],Y1=[{id:"X3A",label:"Cervantes → Car Park",photo:"IMG_2444",x:-88.5,z:19,yaw:59,pitch:-8,fov:62,time:"midday",note:"Approach from E1 s123 east along Cervantes across Calle de Picasso into the main car park"},{id:"X3B",label:"Cervantes east reverse",photo:"IMG_3202",x:-75.2,z:11,yaw:239,pitch:-10,fov:62,time:"midday",note:"Reverse from the car-park opening looking WSW back into Calle Cervantes"},{id:"X3C",label:"Car park north entrance",photo:"IMG_3131",x:-107.8,z:-61.9,yaw:258,pitch:-12,fov:62,time:"midday",note:"North entry barrier, bollard, asphalt apron, brick path and white plinth"},{id:"X3D",label:"Main car park island",photo:"IMG_3100",x:-42.5,z:22,yaw:312,pitch:-8,fov:62,time:"midday",note:"Looking NW from the bin store across the hedged palm & euphorbia island"},{id:"X3E",label:"South bays & garden",photo:"IMG_3098",x:-56,z:21.5,yaw:168,pitch:-12,fov:62,time:"midday",note:"Accessible bays, blue-white azulejo risers onto the terracotta plaza and formal garden"},{id:"X3F",label:"Bin store & hotel",photo:"IMG_3099",x:-48.5,z:20.8,yaw:94,pitch:-6,fov:62,time:"midday",note:"Car-park face of the bin store with overhanging bougainvillea and 4-storey hotel behind"},{id:"X3G",label:"Picasso long wall",photo:"IMG_3125",x:-36.2,z:15.3,yaw:326,pitch:-5,fov:62,time:"midday",note:"Calle Pintor Picasso looking NW along the long white wall and cypress hedge"},{id:"X3H",label:"Bin door & substation",photo:"IMG_3124",x:-25,z:32.5,yaw:308,pitch:-8,fov:62,time:"midday",note:"Service road looking NW past the kerbed footway, substation, recess wall and bin door"},{id:"X3I",label:"Service road to sea",photo:"IMG_3105",x:-31.5,z:26.5,yaw:145,pitch:-6,fov:62,time:"midday",note:"Looking SE down Calle Pintor Picasso past the hotel wing and utility row toward the tower"},{id:"X3J",label:"Picasso forecourt & tower",photo:"IMG_3118",x:4.5,z:70.5,yaw:315,pitch:-5,fov:62,time:"midday",note:"Forecourt looking NW at the white 3-slit tower, 90 MILES block and hotel wing"},{id:"X3K",label:"Beach lane mouth",photo:"IMG_2613",x:27.6,z:98.1,yaw:321,pitch:-11,fov:62,time:"midday",note:"Paseo handoff looking NNW across the drain grate, blue bollard (right), west footway and east eaves"},{id:"X3L",label:"E1–X3 paving seam",photo:"IMG_2444",x:-89.8,z:19.7,y:gt(-89.8,19.7)+.38,yaw:59,pitch:-24,fov:62,time:"midday",note:"Low oblique construction seam check across the E1 s123 paving and level handoff"}];function Nf(t){if(!t)return null;const o=t.toUpperCase();return o==="X3"?Y1[0]:Y1.find(e=>e.id===o)??null}function za(t,o,e,n,s,a,r=a+.3){const h=ae(o,[n[0]-o[0],n[1]-o[1]]);return{a:t,b:e,frame:h,strip:a,mouth:r,length:R0(h,...n)[0],cross:R0(h,...s)[0]}}const U2=[za("elena",Yn(-24.5,0),"eva",Yn(-13,0),Yn(-16.9,0),.5),za("elena",Yn(56,0),"eva",Yn(47,0),Yn(51.4,0),.36),za("eva",Yn(0,76),"jorge",Wa(93.415,-2),[-60.1,142.8],.34),za("jorge",Wa(39,0),"coast",Wa(39,6),Wa(39,2.4),4),za("elena",[23.7,90.4],"coast",[31.5,99.8],[28.5,96.2],1,3)],ji=.7,Vf=.4;function Uf(t,o,e){return U2.some(n=>{if(t!==n.a&&t!==n.b)return!1;const[s,a]=R0(n.frame,o,e);return Math.abs(a)>n.strip?!1:t===n.a?s>=0&&s<=n.cross+ji:s>=n.cross-ji&&s<=n.length})}function $f(t,o,e){for(const n of U2){if(t!==n.a&&t!==n.b)continue;const[s,a]=R0(n.frame,o,e);if(s<0||s>n.length||Math.abs(a)>n.mouth)continue;const r=t===n.a?1:-1;if((s-n.cross)*r<Vf)continue;const h=Math.max(-n.strip+.05,Math.min(n.strip-.05,a));return{to:r>0?n.b:n.a,spot:pt(n.frame,s,h),back:pt(n.frame,n.cross-r*.8,h)}}return null}const[b1,y1]=tl.points,M1=ae([(b1[0]+y1[0])/2,(b1[1]+y1[1])/2],[y1[1]-b1[1],b1[0]-y1[0]]);function Bf(t,o,e,n){if(t!=="coast")return null;const[s,a]=R0(M1,o,e),r=Math.sin(n)*M1.ax-Math.cos(n)*M1.az;return Math.abs(s)>.75||Math.abs(a)>.6||r*-Math.sign(s)<.6?null:pt(M1,-Math.sign(s)*1.1,0)}const ve=t=>document.getElementById(t);function Sa(t,o){ve("loader-bar").style.width=Math.round(t*100)+"%",ve("loader-text").textContent=o}function mc(t){const o=ve("fatal");o.hidden=!1,o.innerHTML="<div><h2>The pilot cannot start</h2><p>"+t+"</p></div>",ve("loader").hidden=!0}const Of=()=>new Promise(t=>requestAnimationFrame(()=>t()));function Hf(t,o){if(Go(Mo[1],t,o)||Go(Mo[2],t,o))return"Calle Elena · covered walkway";if(Go(Mo[3],t,o))return"Calle Miguel · covered passage";if(t>-139&&t<-118&&o>85.2)return"Middle pool";if(t>ne.x0&&t<ne.x1&&o>ne.z0&&o<ne.z1)return"North pool";if(t>2&&o>68)return"Picasso beach lane · provisional";if(We(t,o,ha)||We(t,o,da))return"Main car park · provisional";if(t>-92&&Ha(t,o)[1]>.2)return"Calle Pintor Picasso · provisional";if(t>-88&&o>-65&&o<52)return"Calle de Picasso · provisional";let e="",n=9;for(const s of Ko){const a=cs(s,t,o).d;a<n&&(n=a,e=s.name)}return e}const en={elena:{views:[...Ic,...Y1],name:"Calle Elena",restart:"Back at the walkway steps"},eva:{views:F2,bounds:jf,name:"Eva and Teodoro",place:"Eva · Teodoro · provisional",restart:"Back at the Eva lawn"},jorge:{views:N2,bounds:Rf,name:"Calle Jorge",place:"Jorge · provisional",restart:"Back at the Jorge bench"},coast:{views:V2,bounds:Ff,name:"the Paseo",place:"Paseo · provisional",restart:"Back at the Dalí gate"}};async function Yf(){var V0;el(),Gl();const t=gh(),o=(V0=t.cam)==null?void 0:V0.toUpperCase();let e=["eva","jorge","coast"].find(it=>en[it].views.some(Ct=>Ct.id===o))??"elena";const n=()=>en[e].views[0];$5();{const it=new URLSearchParams(location.search);it.get("el")&&(sa.el=Number(it.get("el"))),it.get("az")&&(sa.az=Number(it.get("az")))}ya&&document.body.classList.add("touch"),t.hud||document.body.classList.add("nohud");const s=ve("view"),a=new fi(t.time?{time:t.time}:{});t.quality?a.value.quality=t.quality:ya&&!localStorage.getItem("villacana-pilot-settings-v2")&&(a.value.quality=fi.defaultQuality(!0)),(t.cam||!t.hud)&&(a.value.flashlight=!1);let r;try{r=new Ch(s,()=>a.value)}catch(it){mc("WebGL 2 is required. "+it.message);return}if(!r.caps.webgl2||!r.caps.halfFloat){mc("This browser lacks WebGL 2 with half-float render targets.");return}r.debug=t.debug;const h=r.renderer,f=new xc,p=new kl(62,16/9,.05,400);f.add(p),Sa(.05,"Lighting the sky");const v=new Bh(h);f.add(v.dome);const w=new zl(16777215,1);w.castShadow=!0,f.add(w,w.target),r.sun=w;const l=new Sl(16773596,0,22,.42,.55,1.6);l.position.set(.12,-.18,0),l.target.position.set(0,-.3,-4),p.add(l,l.target);let c=n().shafts??1,d=n().warm??0,i=0;r.viewEV=n().ev??0;let u=oi(a.value.time);const b=()=>en[e].bounds??[void 0,Fl,Nl][i],x=()=>{B5(w,u.dir,Qn[a.value.quality].shadowSize,b()),h.shadowMap.needsUpdate=!0},g=()=>i>0&&a.value.time==="golden"?.85:d,M=()=>{K0.uSkyWarm.value=g(),u=oi(a.value.time),w.color.copy(u.colour),w.intensity=K0.uSunIntensity.value,r.sunColor.copy(u.colour).multiplyScalar(K0.uSunIntensity.value/7),r.shaftGain=(a.value.time==="golden"?3.45:1)*c,r.flare=a.value.time==="midday"?.5:1,x(),v.refreshEnvironment(f);const it=Math.max(.1,Math.sin(u.sun.elevation*Math.PI/180)),Ct=K0.uSunIntensity.value*Math.pow(it,.6)*.42*(1+.9*K0.uSkyWarm.value);K0.uGroundBounce.value.setRGB(u.colour.r*.4*Ct,u.colour.g*.26*Ct,u.colour.b*.17*Ct)},z=Qn[a.value.quality];r.setQuality(z);const k=()=>Math.min(window.devicePixelRatio||1,2),m=()=>t.w&&t.h?[t.w,t.h]:[window.innerWidth,window.innerHeight],y=()=>{const[it,Ct]=m();r.fit(it,Ct,t.w?1:k()),p.aspect=it/Ct,p.fov=it<Ct?78:62,p.updateProjectionMatrix()};y(),M(),Sa(.15,"Building "+en[e].name),await Of();const I={elena:async()=>{var v0;const it=O5().catch(d0=>(console.warn("Miguel banana unavailable",d0),null)),Ct=await Gf(f,(d0,k0)=>Sa(.15+.7*d0,k0),Qn[a.value.quality]),Jt=await it;return Jt&&((v0=Ct.group.getObjectByName("W1"))==null||v0.add(Jt)),Ct},eva:async()=>(await fr(async()=>{const{buildEva:it}=await import("./index-DgA3NuHn.js");return{buildEva:it}},__vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14]),import.meta.url)).buildEva(f),jorge:async()=>(await fr(async()=>{const{buildJorge:it}=await import("./index-ByO-VDRZ.js");return{buildJorge:it}},__vite__mapDeps([15,1,2,4,5,8,9,6,7,10,11,12,13,14]),import.meta.url)).buildJorge(f),coast:async()=>(await fr(async()=>{const{buildCoast:it}=await import("./index-CKKTa0G7.js");return{buildCoast:it}},__vite__mapDeps([16,1,2,8,4,5,9,17,7,10,11,12,18,6,13,14]),import.meta.url)).buildCoast(f)},T={},E=async it=>{const Ct=T[it];if(Ct)return Ct;const Jt=await I[it](),v0=Jt.walkable;return Jt.walkable=(d0,k0)=>v0(d0,k0)||Uf(it,d0,k0),T[it]=Jt};let _=await E(e);r.setAirBoxes(_.airs),h.shadowMap.needsUpdate=!0;const A=new qf({walkable:(it,Ct)=>_.walkable(it,Ct),groundY:(it,Ct)=>_.groundY(it,Ct),slide:(it,Ct)=>{var Jt;return(Jt=_.slide)==null?void 0:Jt.call(_,it,Ct)}});function G(it=!1){var d0;const Ct=e==="elena"&&(i>0?A.x>-103||A.z<-15:A.x>-95||A.z<-25),Jt=i===2?A.z>22&&A.x>-48:A.z>28&&A.x>-42,v0=Ct?Jt?2:1:0;v0!==i&&(i=v0,K0.uSkyWarm.value!==g()?M():x()),(d0=_.sections)!=null&&d0.update(A.x,A.z,it)&&(h.shadowMap.needsUpdate=!0)}const D=new Df(_.emitters);D.setEnabled(a.value.sound);let W=en[e].bounds?en[e].views.find(it=>it.id===o):vh(t.cam)??Nf(t.cam)??null;const q=(it,Ct=!0)=>{A.teleport(it.x,it.z,it.yaw,it.pitch,it.y),G(!0);const Jt=it.time??"golden";Ct&&(r.viewEV=it.ev??0);const v0=it.sunEl??NaN,d0=it.sunAz??NaN;Ct&&(d=it.warm??0);const k0=Ct?g():K0.uSkyWarm.value,we=!(Object.is(ns.el,v0)&&Object.is(ns.az,d0))||k0!==K0.uSkyWarm.value;if(K0.uSkyWarm.value=k0,Ct&&(c=it.shafts??1,r.shaftGain=(a.value.time==="golden"?3.45:1)*c,ns.el=v0,ns.az=d0),Ct&&(!t.time&&a.value.time!==Jt||we)){t.time||(a.value.time=Jt),M();const re=document.getElementById("s-time");re&&(re.value=Jt)}if(r.glareWorld=null,r.glareAmt=0,Ct&&it.glare){A.apply(p,0,0),p.updateMatrixWorld();const U0=new tt(it.glare[0]*2-1,it.glare[1]*2-1,.5).unproject(p).sub(p.position).normalize();r.glareWorld=p.position.clone().addScaledVector(U0,11),r.glareAmt=it.glare[2]}const ie=ve("compare");ie.src="photos-ref/"+it.photo+".jpg"};q(W??n(),!!W);const j=Tl(location.search),L=!!j&&_.walkable(j[0],j[1]);L&&(A.teleport(...j),r.glareWorld=null,r.glareAmt=0,G(!0));for(const it of document.querySelectorAll(".to-base")){const Ct=()=>{it.href=$c(A,(W==null?void 0:W.id)??null)};for(const Jt of["pointerdown","contextmenu","focus","click"])it.addEventListener(Jt,Ct)}A.apply(p,0,0),Sa(.92,"Compiling shaders"),await h.compileAsync(f,p),Sa(1,"Ready"),ve("loader").hidden=!0;let R=t.autostart||!t.hud?"play":"title",B=!!W&&(!t.hud||t.autostart)&&!t.hud;const N=new Set,U={move:new Me,run:!1,crouch:!1,lookDX:0,lookDY:0};let $=!1,at=!1;const ht={id:-1,x:0,y:0,cx:0,cy:0},_t={id:-1,x:0,y:0};let zt=!1,Ut=0,Kt=0;const t0=.0022,p0=ve("hud"),At=ve("panel"),u0=ve("title"),g0=it=>{const Ct=ve("toast");Ct.textContent=it,Ct.classList.add("show"),clearTimeout(g0.h),g0.h=window.setTimeout(()=>Ct.classList.remove("show"),1800)};let Nt;const Gt=it=>{R=it,Nt==null||Nt.setEnabled(it==="play"&&t.hud),u0.hidden=it!=="title",p0.hidden=it==="title"||!t.hud,At.hidden=it!=="pause",it!=="play"&&document.pointerLockElement&&document.exitPointerLock()};Gt(R),j&&!L&&g0("You can't stand at that spot in Afterlight yet");const w0=()=>{R==="play"&&a.value.sound&&D.start()};window.addEventListener("click",w0),window.addEventListener("pointerdown",w0),window.addEventListener("touchend",w0,{passive:!0});const s0=()=>{if(!(ya||!t.hud))try{const it=s.requestPointerLock();it&&typeof it.catch=="function"&&it.catch(()=>{})}catch{}};ve("explore").addEventListener("click",()=>{B=!1,Gt("play"),s0()});const Yt=()=>Gt("pause");ve("title-gear").addEventListener("click",Yt),ve("btn-pause").addEventListener("click",Yt),ve("panel-close").addEventListener("click",()=>Gt(u0.hidden||R!=="title"?"play":"title")),ve("btn-resume").addEventListener("click",()=>{Gt("play"),s0()}),ve("btn-restart").addEventListener("click",()=>{q(n()),Gt("play"),s0(),g0(en[e].restart)}),document.addEventListener("pointerlockchange",()=>{!document.pointerLockElement&&R==="play"&&!ya&&!(Nt!=null&&Nt.isBusy())&&Gt("pause")}),s.addEventListener("click",()=>{R==="play"&&!document.pointerLockElement&&s0()}),window.addEventListener("keydown",it=>{var Ct,Jt;Nt!=null&&Nt.isBusy()||(it.repeat||w0(),N.add(it.code),it.code==="Escape"&&(R==="pause"?(Gt("play"),s0()):R==="play"&&Gt("pause")),R==="play"&&(it.code==="KeyF"&&!it.shiftKey&&(a.set("flashlight",!a.value.flashlight),g0(a.value.flashlight?"Torch on":"Torch off")),it.code==="KeyF"&&it.shiftKey&&((Jt=(Ct=document.documentElement).requestFullscreen)==null||Jt.call(Ct)),it.code==="KeyG"&&(a.set("bounce",!a.value.bounce),g0(a.value.bounce?"Bounced light on":"Bounced light off")),it.code==="KeyC"&&($=!$),it.code==="KeyP"&&$t()))}),window.addEventListener("keyup",it=>N.delete(it.code)),window.addEventListener("blur",()=>N.clear()),document.addEventListener("mousemove",it=>{R==="play"&&(document.pointerLockElement===s?(U.lookDX+=it.movementX*t0,U.lookDY+=it.movementY*t0):zt&&(U.lookDX+=(it.clientX-Ut)*t0*1.4,U.lookDY+=(it.clientY-Kt)*t0*1.4,Ut=it.clientX,Kt=it.clientY))}),s.addEventListener("mousedown",it=>{zt=!0,Ut=it.clientX,Kt=it.clientY}),window.addEventListener("mouseup",()=>zt=!1);const r0=ve("stick"),Ht=r0.querySelector("i");r0.addEventListener("touchstart",it=>{const Ct=it.changedTouches[0],Jt=r0.getBoundingClientRect();ht.id=Ct.identifier,ht.cx=Jt.left+Jt.width/2,ht.cy=Jt.top+Jt.height/2,ht.x=(Ct.clientX-ht.cx)/(Jt.width/2),ht.y=(Ct.clientY-ht.cy)/(Jt.height/2),it.preventDefault()},{passive:!1});const O=it=>{for(const Ct of Array.from(it.changedTouches))if(Ct.identifier===ht.id){const Jt=r0.getBoundingClientRect();let v0=(Ct.clientX-ht.cx)/(Jt.width/2),d0=(Ct.clientY-ht.cy)/(Jt.height/2);const k0=Math.hypot(v0,d0);k0>1&&(v0/=k0,d0/=k0),ht.x=v0,ht.y=d0,Ht.style.transform="translate("+v0*34+"px,"+d0*34+"px)"}else Ct.identifier===_t.id&&(U.lookDX+=(Ct.clientX-_t.x)*.0048,U.lookDY+=(Ct.clientY-_t.y)*.0048,_t.x=Ct.clientX,_t.y=Ct.clientY);it.preventDefault()},ot=it=>{for(const Ct of Array.from(it.changedTouches))Ct.identifier===ht.id&&(ht.id=-1,ht.x=ht.y=0,Ht.style.transform=""),Ct.identifier===_t.id&&(_t.id=-1)};s.addEventListener("touchstart",it=>{if(R!=="play")return;const Ct=it.changedTouches[0];_t.id<0&&(_t.id=Ct.identifier,_t.x=Ct.clientX,_t.y=Ct.clientY),it.preventDefault()},{passive:!1}),window.addEventListener("touchmove",O,{passive:!1}),window.addEventListener("touchend",ot),window.addEventListener("touchcancel",ot),ve("btn-crouch").addEventListener("click",()=>$=!$),ve("btn-run").addEventListener("click",()=>{at=!at,ve("btn-run").classList.toggle("on",at)}),ve("btn-torch").addEventListener("click",()=>a.set("flashlight",!a.value.flashlight));const st=[["exposure",it=>(it>=0?"+":"")+it.toFixed(1)+" EV"],["bodycam",it=>Math.round(it*100)+"%"],["motion",it=>Math.round(it*100)+"%"],["sharpness",it=>Math.round(it*100)+"%"]];for(const[it,Ct]of st){const Jt=ve("s-"+it),v0=ve("o-"+it);Jt.value=String(a.value[it]),v0.textContent=Ct(Number(Jt.value)),Jt.addEventListener("input",()=>{a.set(it,Number(Jt.value)),v0.textContent=Ct(Number(Jt.value))})}const rt=ve("s-quality"),kt=()=>rt.querySelectorAll("button").forEach(it=>it.classList.toggle("on",it.dataset.q===a.value.quality));kt(),rt.querySelectorAll("button").forEach(it=>it.addEventListener("click",()=>{const Ct=it.dataset.q;a.set("quality",Ct),r.setQuality(Qn[Ct]),y(),M(),kt(),g0(Qn[Ct].label)}));const nt=ve("s-time");nt.value=a.value.time,nt.addEventListener("change",()=>{a.set("time",nt.value),M()});const xt=[["t-bounce","bounce"],["t-shafts","shafts"],["t-reflections","reflections"],["t-flashlight","flashlight"],["t-sound","sound"],["t-grain","grain"]];for(const[it,Ct]of xt){const Jt=ve(it);Jt.checked=!!a.value[Ct],Jt.addEventListener("change",()=>a.set(Ct,Jt.checked))}a.on((it,Ct)=>{for(const[Jt,v0]of xt)v0===Ct&&(ve(Jt).checked=!!it[v0]);Ct==="sound"&&(D.setEnabled(it.sound),it.sound&&D.start())});const Lt=ve("photo-views");for(const it of[...Ic,...Y1,...V2,...N2,...F2]){const Ct=document.createElement("button");Ct.innerHTML="<b>"+it.id+"</b>"+it.label,Ct.title=it.note+" ("+it.photo+")",Ct.addEventListener("click",()=>{Gt("play"),s0();const Jt=Object.keys(en).find(v0=>en[v0].views.includes(it));Jt===e?q(it):Zt(Jt,()=>q(it))}),Lt.appendChild(Ct)}const Dt=ve("t-compare");Dt.addEventListener("change",()=>ve("compare").hidden=!Dt.checked);const $t=()=>{r.render(f,p,{time:performance.now()/1e3,dt:1/60});const it=s.toDataURL("image/jpeg",.92),Ct=document.createElement("a"),Jt=new Date,v0=d0=>String(d0).padStart(2,"0");Ct.download="villacana-"+Jt.getFullYear()+"-"+v0(Jt.getMonth()+1)+"-"+v0(Jt.getDate())+"T"+v0(Jt.getHours())+"-"+v0(Jt.getMinutes())+"-"+v0(Jt.getSeconds())+".jpg",Ct.href=it,Ct.click(),g0("Still saved")};ve("btn-save").addEventListener("click",$t),t.hud&&(Nt=_l({source:"afterlight",scene:f,camera:p,canvas:s,ignoreObject:v.dome,standing:()=>({position:[A.x,A.y,A.z],view:"first"}),links:()=>({openUrl:new URL(El(A,(W==null?void 0:W.id)??null),location.href).href,inspectUrl:new URL($c(A,(W==null?void 0:W.id)??null),location.href).href}),resetInput:()=>{N.clear(),zt=!1,ht.id=_t.id=-1,ht.x=ht.y=0},draw:()=>r.render(f,p,{time:performance.now()/1e3,dt:1/60}),onBusyChange:it=>{it&&document.pointerLockElement&&document.exitPointerLock()}}),Nt.setEnabled(R==="play")),window.addEventListener("resize",y);const jt=ve("veil");let Xt=!1,Bt=0;const x0=it=>new Promise(Ct=>setTimeout(Ct,it)),e0=async(it,Ct)=>{if(!Xt){Xt=!0,Bt=performance.now(),jt.textContent=it,jt.classList.add("on");try{await x0(200),await Ct()}finally{Xt=!1,jt.classList.remove("on")}}},Zt=(it,Ct,Jt)=>e0(T[it]?"":"Opening "+en[it].name,async()=>{let v0;try{const d0=!T[it];v0=await E(it),d0&&D.add(v0.emitters)}catch(d0){console.warn("Could not open "+it,d0),Jt==null||Jt(),g0("Could not open "+en[it].name+". Check your connection");return}f.remove(_.group),f.add(v0.group),_=v0,e=it,W=n(),i=0,r.glareWorld=null,r.glareAmt=0,r.setAirBoxes(_.airs),M(),Ct(),G(!0),A.apply(p,0,0),await h.compileAsync(f,p),h.shadowMap.needsUpdate=!0}),l0=(it,Ct)=>A.teleport(it,Ct,A.yaw*180/Math.PI,A.pitch*180/Math.PI),I0=()=>{if(Xt)return;const it=$f(e,A.x,A.z);if(it){Zt(it.to,()=>l0(...it.spot),()=>l0(...it.back));return}const Ct=Bf(e,A.x,A.z,A.yaw);Ct&&e0("",()=>l0(...Ct))};let z0=performance.now(),X0=0,N0=0,o0=0,S0=0,P0="",b0=0;const M0={camera:p,pipeline:r,scene:f,store:a,player:A,frames:0,fps:0,openPanel:Yt,goHero:q,get world(){return _},get region(){return e},get moving(){return Xt},builds:()=>T};window.__pilot=M0;const W0=it=>{const Ct=Math.min(.1,(it-z0)/1e3);if(z0=it,Xt&&jt.classList.contains("on")&&it-Bt>200){requestAnimationFrame(W0);return}const Jt=it/1e3;K0.uTime.value=Jt;const v0=a.value;if(K0.uBounce.value+=((v0.bounce?1:0)-K0.uBounce.value)*Math.min(1,Ct*6),l.intensity=v0.flashlight?14:0,Xt)A.speed=0;else if(R==="play"&&!B){const d0=k0=>N.has(k0)?1:0;U.move.set(d0("KeyD")-d0("KeyA")+ht.x,d0("KeyW")+d0("ArrowUp")-d0("KeyS")-d0("ArrowDown")-ht.y),U.lookDX+=(d0("ArrowRight")-d0("ArrowLeft"))*Ct*1.8,U.run=N.has("ShiftLeft")||N.has("ShiftRight")||at||Math.hypot(ht.x,ht.y)>.95,U.crouch=$,A.update(Ct,U,v0.motion),I0()}else R==="title"&&(U.lookDX=Math.sin(Jt*.15)*6e-4,U.lookDY=0,U.move.set(0,0),A.update(Ct,U,v0.motion));if(U.lookDX=0,U.lookDY=0,A.apply(p,B?0:v0.motion,Jt),G(),v.follow(p),D.update(p.position.x,p.position.y,p.position.z,A.yaw,_.coverAt(A.x,A.z),Jt),R==="play"&&t.hud){const d0=en[e].place??Hf(A.x,A.z);d0!==P0&&(P0=d0,b0=Jt,ve("place").textContent=d0),ve("place").style.opacity=Jt-b0<3.5?"1":"0"}_.motes.group.visible=v0.shafts,_.motes.bind(w,r.height/(2*Math.tan(p.fov*Math.PI/360))),r.render(f,p,{time:Jt,dt:Ct}),X0++,S0++,o0+=Ct,o0>1&&(N0=S0/o0,S0=0,o0=0),M0.frames=X0,M0.fps=Math.round(N0),requestAnimationFrame(W0)};A.onStep=it=>D.step(_.surfaceAt(A.x,A.z),it,U.crouch),requestAnimationFrame(W0)}Yf().catch(t=>mc(String(t&&t.message?t.message:t)));export{L0 as M,L2 as a,Af as b,Wf as c,Wa as d,e2 as e,kf as f,bf as g,We as h,$o as i,nu as l,h0 as m,er as p,Vt as r,R0 as t,ge as x};
